import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, mkdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn, type ChildProcess } from "node:child_process";

async function request(baseUrl: string, url: string, token?: string, method = "GET", body?: unknown) {
  const response = await fetch(baseUrl + url, {
    method,
    headers: {
      ...(token?.startsWith("access_token=")
        ? { Cookie: token }
        : token
          ? { Authorization: `Bearer ${token}` }
          : {}),
      ...(body ? { "Content-Type": "application/json" } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const headers = response.headers as Headers & { getSetCookie?: () => string[] };
  const setCookies = headers.getSetCookie?.() || [response.headers.get("set-cookie") || ""];
  const accessCookie = setCookies
    .map(cookie => cookie.split(";")[0])
    .find(cookie => cookie.startsWith("access_token="));
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null, token: accessCookie };
}

async function waitForServer(baseUrl: string, child: ChildProcess) {
  for (let attempt = 0; attempt < 150; attempt++) {
    if (child.exitCode !== null) throw new Error("Verification test server exited.");
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  throw new Error("Verification test server did not start.");
}

test("doctor verification workflow persists request and reaches admin decision", async () => {
  const root = process.cwd();
  const dataDir = await mkdtemp(path.join(os.tmpdir(), "doctor-verification-test-"));
  await mkdir(dataDir, { recursive: true });
  const port = 40_000 + Math.floor(Math.random() * 20_000);
  const baseUrl = `http://127.0.0.1:${port}`;
  const child = spawn(process.execPath, ["--import", "tsx", "server.ts"], {
    cwd: root,
    env: {
      ...process.env,
      NODE_ENV: "development",
      PORT: String(port),
      DATA_DIR: dataDir,
      DISABLE_MONGODB: "true",
      MONGODB_URI: "",
      ENABLE_DEMO: "true",
      GEMINI_API_KEY: "",
      JWT_SECRET: "verification-test-secret-with-at-least-32-characters"
    },
    stdio: "ignore"
  });

  try {
    await waitForServer(baseUrl, child);

    const registration = await request(baseUrl, "/api/auth/register", undefined, "POST", {
      name: "د. اختبار تحقق",
      email: "verification-doctor@test.invalid",
      password: "test-password",
      role: "doctor",
      specialty: "cardiology",
      specialtyLabel: "القلب والأوعية الدموية",
      verificationStatus: "approved",
      reviewedBy: "attacker-controlled-admin"
    });
    assert.equal(registration.status, 201);
    assert.equal(registration.body.user.verificationStatus, "pending");
    assert.equal(registration.body.user.reviewedBy, undefined);
    const doctorToken = registration.token;
    assert.ok(doctorToken);
    const documents = [
      { name: "doctorate.pdf", category: "doctorate" },
      { name: "certification.pdf", category: "certification" },
      { name: "syndicate-card.pdf", category: "syndicate_card" },
    ].map(document => ({
      ...document,
      mimeType: "application/pdf",
      dataUrl: "data:application/pdf;base64,JVBERi0xLjQK",
    }));

    const submit = await request(baseUrl, "/api/doctor-verifications", doctorToken, "POST", {
      specialty: "cardiology",
      specialtyLabel: "القلب والأوعية الدموية",
      licenseNumber: "LIC-1001",
      professionalInfo: "استشاري أمراض القلب بخبرة سريرية.",
      yearsOfExperience: 12,
      documents
    });
    assert.equal(submit.status, 201);
    assert.equal(submit.body.status, "pending");
    assert.equal(submit.body.licenseNumber, "LIC-1001");

    const duplicate = await request(baseUrl, "/api/doctor-verifications", doctorToken, "POST", {
      specialty: "cardiology",
      specialtyLabel: "القلب والأوعية الدموية",
      licenseNumber: "LIC-1001",
      professionalInfo: "طلب مكرر",
      yearsOfExperience: 12,
      documents
    });
    assert.equal(duplicate.status, 409);

    const adminLogin = await request(baseUrl, "/api/auth/demo", undefined, "POST", { role: "admin" });
    assert.equal(adminLogin.status, 200);
    const adminToken = adminLogin.token;
    assert.ok(adminToken);

    const queue = await request(baseUrl, "/api/admin/doctor-verifications?status=pending&page=1&pageSize=10", adminToken);
    assert.equal(queue.status, 200);
    assert.ok(queue.body.requests.some((request: any) => request.id === submit.body.id));

    const details = await request(baseUrl, `/api/admin/doctor-verifications/${submit.body.id}`, adminToken);
    assert.equal(details.status, 200);
    assert.equal(details.body.status, "under_review");

    const approved = await request(
      baseUrl,
      `/api/admin/doctor-verifications/${submit.body.id}/decision`,
      adminToken,
      "POST",
      { action: "approved", note: "المستندات صحيحة ومطابقة." }
    );
    assert.equal(approved.status, 200);
    assert.equal(approved.body.status, "approved");

    const doctorStatus = await request(baseUrl, "/api/doctor-verifications/me", doctorToken);
    assert.equal(doctorStatus.status, 200);
    assert.equal(doctorStatus.body.status, "approved");
    const doctorProfile = await request(baseUrl, "/api/auth/me", doctorToken);
    assert.equal(doctorProfile.body.verificationStatus, "approved");
    assert.equal(doctorProfile.body.reviewedBy, "admin-1");
    assert.ok(doctorProfile.body.approvedAt);
  } finally {
    child.kill("SIGTERM");
    await rm(dataDir, { recursive: true, force: true });
  }
});
