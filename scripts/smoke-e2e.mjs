import { randomBytes } from "node:crypto";
import { deflateSync } from "node:zlib";

class SmokeFailure extends Error {}

const crcTable = new Uint32Array(256);
for (let index = 0; index < crcTable.length; index += 1) {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  crcTable[index] = value >>> 0;
}

function crc32(buffer) {
  let checksum = 0xffffffff;
  for (const byte of buffer) {
    checksum = crcTable[(checksum ^ byte) & 0xff] ^ (checksum >>> 8);
  }
  return (checksum ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBytes = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBytes, data])));
  return Buffer.concat([length, typeBytes, data, checksum]);
}

function createSyntheticImageDataUrl() {
  const width = 128;
  const height = 128;
  const rowLength = width * 3 + 1;
  const pixels = Buffer.alloc(height * rowLength);

  for (let y = 0; y < height; y += 1) {
    const rowOffset = y * rowLength;
    pixels[rowOffset] = 0;
    for (let x = 0; x < width; x += 1) {
      const horizontal = (x - (width - 1) / 2) / (width / 2);
      const vertical = (y - (height - 1) / 2) / (height / 2);
      const bodyRadius = (horizontal / 0.82) ** 2 + (vertical / 0.94) ** 2;
      let shade = 12 + ((x * 7 + y * 11) % 7);

      if (bodyRadius < 1) shade = 43;
      if (Math.abs(bodyRadius - 1) < 0.025) shade = 155;
      for (const side of [-1, 1]) {
        const lungRadius =
          ((horizontal - side * 0.31) / 0.25) ** 2 +
          (vertical / 0.61) ** 2;
        if (lungRadius < 1) shade = 22;

        const outward = side * horizontal;
        const ribPosition = (outward - 0.06) / 0.7;
        if (ribPosition >= 0 && ribPosition <= 1) {
          for (let rib = 0; rib < 7; rib += 1) {
            const ribHeight =
              -0.55 + rib * 0.17 + 0.19 * Math.sin(ribPosition * Math.PI);
            if (Math.abs(vertical - ribHeight) < 0.018) shade = 132;
          }
        }
      }
      if (Math.abs(horizontal) < 0.055 && Math.abs(vertical) < 0.76) {
        shade = 178;
      }
      const pixelOffset = rowOffset + 1 + x * 3;
      pixels[pixelOffset] = shade;
      pixels[pixelOffset + 1] = shade;
      pixels[pixelOffset + 2] = shade;
    }
  }

  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(pixels)),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
  return `data:image/png;base64,${png.toString("base64")}`;
}

class CookieJar {
  cookies = new Map();

  store(headers) {
    const setCookies =
      typeof headers.getSetCookie === "function"
        ? headers.getSetCookie()
        : (headers.get("set-cookie") || "").split(/,(?=\s*[^;,=]+\s*=)/);
    for (const setCookie of setCookies) {
      const [pair, ...attributes] = setCookie.split(";");
      const separator = pair.indexOf("=");
      if (separator <= 0) continue;
      const name = pair.slice(0, separator).trim();
      const value = pair.slice(separator + 1).trim();
      const expired = attributes.some((attribute) =>
        /^\s*max-age\s*=\s*0\s*$/i.test(attribute),
      );
      if (expired || !value) this.cookies.delete(name);
      else this.cookies.set(name, value);
    }
  }

  header() {
    return [...this.cookies]
      .map(([name, value]) => `${name}=${value}`)
      .join("; ");
  }
}

function configuration() {
  const baseUrlValue = process.env.BASE_URL?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!baseUrlValue || !adminEmail || !adminPassword) {
    console.error("FAIL smoke configuration (BASE_URL, ADMIN_EMAIL, and ADMIN_PASSWORD are required).");
    throw new SmokeFailure();
  }

  let baseUrl;
  try {
    baseUrl = new URL(baseUrlValue);
  } catch {
    console.error("FAIL smoke configuration (BASE_URL is invalid).");
    throw new SmokeFailure();
  }
  const localHost = ["localhost", "127.0.0.1", "::1"].includes(baseUrl.hostname);
  if (
    (baseUrl.protocol !== "https:" && !(localHost && baseUrl.protocol === "http:")) ||
    baseUrl.pathname !== "/" ||
    baseUrl.search ||
    baseUrl.hash
  ) {
    console.error("FAIL smoke configuration (use an HTTPS service origin or a local HTTP origin).");
    throw new SmokeFailure();
  }

  return { baseUrl, adminEmail, adminPassword };
}

async function request(baseUrl, jar, path, method, body) {
  const headers = { accept: "application/json" };
  const cookie = jar.header();
  if (cookie) headers.cookie = cookie;
  if (body !== undefined) headers["content-type"] = "application/json";

  const response = await fetch(new URL(path, baseUrl), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(120_000),
  });
  jar.store(response.headers);
  const responseText = await response.text();
  let responseBody;
  if (responseText) {
    try {
      responseBody = JSON.parse(responseText);
    } catch {
      responseBody = undefined;
    }
  }
  return { status: response.status, body: responseBody };
}

async function step(baseUrl, name, jar, path, method, body, validate, expectedStatus = 200) {
  let result;
  try {
    result = await request(baseUrl, jar, path, method, body);
  } catch {
    console.error(`FAIL ${name} (network error).`);
    throw new SmokeFailure();
  }
  if (result.status !== expectedStatus || !validate(result.body)) {
    console.error(`FAIL ${name} (HTTP ${result.status}).`);
    throw new SmokeFailure();
  }
  console.log(`PASS ${name} (HTTP ${result.status}).`);
  return result.body;
}

async function main() {
  const { baseUrl, adminEmail, adminPassword } = configuration();
  const suffix = randomBytes(6).toString("hex");
  const accountPassword = `Smoke-${randomBytes(12).toString("base64url")}-9!`;
  const patientJar = new CookieJar();
  const doctorJar = new CookieJar();
  const adminJar = new CookieJar();
  const patient = await step(
    baseUrl,
    "register patient",
    patientJar,
    "/api/auth/register",
    "POST",
    {
      name: "مريض اختبار staging",
      email: `smoke-patient-${suffix}@example.test`,
      password: accountPassword,
      role: "patient",
      age: 35,
      gender: "ذكر",
    },
    (body) => typeof body?.user?.id === "string",
    201,
  );
  const doctor = await step(
    baseUrl,
    "register pending doctor",
    doctorJar,
    "/api/auth/register",
    "POST",
    {
      name: "طبيب اختبار staging",
      email: `smoke-doctor-${suffix}@example.test`,
      password: accountPassword,
      role: "doctor",
      specialtyLabel: "الصدر والرئة",
    },
    (body) =>
      typeof body?.user?.id === "string" &&
      body.user.verificationStatus === "pending",
    201,
  );
  await step(
    baseUrl,
    "admin login",
    adminJar,
    "/api/auth/login",
    "POST",
    { email: adminEmail, password: adminPassword },
    (body) => body?.user?.role === "admin",
  );
  await step(
    baseUrl,
    "approve doctor",
    adminJar,
    `/api/admin/doctors/${encodeURIComponent(doctor.user.id)}/status`,
    "POST",
    { status: "approved" },
    (body) =>
      body?.id === doctor.user.id &&
      body.verificationStatus === "approved",
  );
  await step(
    baseUrl,
    "patient grants AI consent",
    patientJar,
    "/api/consent",
    "POST",
    { consentType: "ai_analysis", granted: true },
    (body) => body?.granted === true,
  );
  await step(
    baseUrl,
    "patient assigns approved doctor",
    patientJar,
    `/api/patients/${encodeURIComponent(patient.user.id)}/doctor-selection`,
    "POST",
    { doctorId: doctor.user.id },
    (body) =>
      Array.isArray(body?.assignedDoctorIds) &&
      body.assignedDoctorIds.includes(doctor.user.id),
  );

  const diagnosis = await step(
    baseUrl,
    "patient uploads sample and requests diagnosis",
    patientJar,
    "/api/diagnose",
    "POST",
    {
      patientId: patient.user.id,
      scanType: "X-Ray",
      specialty: "pulmonology",
      imageUrl: createSyntheticImageDataUrl(),
    },
    (body) =>
      typeof body?.id === "string" &&
      typeof body?.result?.diagnosis === "string" &&
      Array.isArray(body.result.findings) &&
      Array.isArray(body.result.recommendations),
    201,
  );
  await step(
    baseUrl,
    "doctor login",
    doctorJar,
    "/api/auth/login",
    "POST",
    {
      email: `smoke-doctor-${suffix}@example.test`,
      password: accountPassword,
    },
    (body) =>
      body?.user?.id === doctor.user.id &&
      body.user.verificationStatus === "approved",
  );

  const result = diagnosis.result;
  await step(
    baseUrl,
    "doctor reviews diagnosis",
    doctorJar,
    `/api/scans/${encodeURIComponent(diagnosis.id)}/diagnosis`,
    "PUT",
    {
      ...result,
      approvalStatus: "approved",
      doctorNotes: "مراجعة اختبارية ببيانات اصطناعية.",
    },
    (body) => body?.id === diagnosis.id,
  );
  await step(
    baseUrl,
    "patient receives review notification",
    patientJar,
    "/api/notifications?limit=100",
    "GET",
    undefined,
    (body) => {
      const notifications = Array.isArray(body) ? body : body?.items;
      return (
        Array.isArray(notifications) &&
        notifications.some(
          (notification) =>
            notification.type === "approval" &&
            (notification.scanId === diagnosis.id ||
              notification.relatedId === diagnosis.id),
        )
      );
    },
  );

  const conversationPath = `/api/conversations/${encodeURIComponent(patient.user.id)}/messages`;
  const patientMessageText = `رسالة اختبار staging ${suffix}`;
  const doctorMessageText = `رد اختبار staging ${suffix}`;
  await step(
    baseUrl,
    "patient sends chat message",
    patientJar,
    conversationPath,
    "POST",
    { text: patientMessageText, recipientDoctorId: doctor.user.id },
    (body) => body?.text === patientMessageText,
    201,
  );
  await step(
    baseUrl,
    "doctor replies in chat",
    doctorJar,
    conversationPath,
    "POST",
    { text: doctorMessageText },
    (body) => body?.text === doctorMessageText,
    201,
  );
  await step(
    baseUrl,
    "verify patient and doctor messages",
    doctorJar,
    conversationPath,
    "GET",
    undefined,
    (body) =>
      Array.isArray(body) &&
      body.some((message) => message.text === patientMessageText) &&
      body.some((message) => message.text === doctorMessageText),
  );

  await step(
    baseUrl,
    "patient logout",
    patientJar,
    "/api/auth/logout",
    "POST",
    {},
    (body) => typeof body?.message === "string",
  );
  await step(
    baseUrl,
    "doctor logout",
    doctorJar,
    "/api/auth/logout",
    "POST",
    {},
    (body) => typeof body?.message === "string",
  );
  await step(
    baseUrl,
    "admin logout",
    adminJar,
    "/api/auth/logout",
    "POST",
    {},
    (body) => typeof body?.message === "string",
  );
}

main().catch((error) => {
  if (!(error instanceof SmokeFailure)) {
    console.error("FAIL smoke test (unexpected error).");
  }
  process.exitCode = 1;
});
