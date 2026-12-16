import http from "k6/http";
import { check, group } from "k6";
import { Trend } from "k6/metrics";

const scanListDuration = new Trend("scan_list_duration", true);
const baseUrl = (__ENV.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const seedPassword = __ENV.SEED_PASSWORD || "DevOnlySeedPass-2026!";

export const options = {
  vus: 1,
  iterations: 5,
  thresholds: {
    scan_list_duration: ["p(95)<500"],
  },
};

function login(email) {
  const isDemoRole = ["patient", "doctor"].includes(email);
  if (isDemoRole) {
    const response = http.post(
      `${baseUrl}/api/auth/demo`,
      JSON.stringify({ role: email }),
      { headers: { "Content-Type": "application/json" } },
    );
    check(response, { "demo login succeeds": (res) => res.status === 200 });
    const accessToken = response.cookies.access_token?.[0]?.value;
    const refreshToken = response.cookies.refresh_token?.[0]?.value;
    if (!accessToken || !refreshToken) {
      throw new Error("Demo login response did not contain auth cookies.");
    }
    return {
      cookies: `access_token=${accessToken}; refresh_token=${refreshToken}`,
      user: response.json("user"),
    };
  }
  const response = http.post(
    `${baseUrl}/api/auth/login`,
    JSON.stringify({ email, password: seedPassword }),
    { headers: { "Content-Type": "application/json" } },
  );
  check(response, {
    "login succeeds": (res) => res.status === 200,
  });
  const accessToken = response.cookies.access_token?.[0]?.value;
  const refreshToken = response.cookies.refresh_token?.[0]?.value;
  if (!accessToken || !refreshToken) {
    throw new Error("Login response did not contain the expected auth cookies.");
  }
  return {
    cookies: `access_token=${accessToken}; refresh_token=${refreshToken}`,
    user: response.json("user"),
  };
}

export function setup() {
  const patient = login(__ENV.SEED_PATIENT_EMAIL || "patient");
  const doctor = login(__ENV.SEED_DOCTOR_EMAIL || "doctor");
  if (!patient.user?.id || !doctor.user?.id) {
    throw new Error("Login response is missing user IDs.");
  }
  if (__ENV.SEED_PATIENT_EMAIL && __ENV.SEED_DOCTOR_EMAIL &&
      !(patient.user.assignedDoctorIds || []).includes(doctor.user.id)) {
    throw new Error("The selected seed doctor is not assigned to the seed patient.");
  }
  return { patient, doctor };
}

export default function ({ patient, doctor }) {
  group("paginated scan list", () => {
    const startedAt = Date.now();
    const response = http.get(`${baseUrl}/api/scans?limit=20`, {
      headers: { Cookie: doctor.cookies },
    });
    scanListDuration.add(Date.now() - startedAt);
    check(response, {
      "scan page responds successfully": (res) => res.status === 200,
      "scan page is paginated": (res) => Array.isArray(res.json("items")),
      "scan page has at most 20 items": (res) => (res.json("items") || []).length <= 20,
    });

    const scan = response.json("items")?.[0];
    if (!scan?.id || !scan.result) return;

    group("doctor edits a diagnosis", () => {
      const body = {
        ...scan.result,
        diagnosis: `${scan.result.diagnosis} - مراجعة اختبار`,
        approvalStatus: "approved",
        version: scan.version || 1,
      };
      const editResponse = http.put(
        `${baseUrl}/api/scans/${encodeURIComponent(scan.id)}/diagnosis`,
        JSON.stringify(body),
        {
          headers: {
            Cookie: doctor.cookies,
            "Content-Type": "application/json",
          },
        },
      );
      check(editResponse, {
        "doctor diagnosis edit succeeds": (res) => res.status === 200,
      });
    });
  });

  if (__ENV.SEED_PATIENT_EMAIL && __ENV.SEED_DOCTOR_EMAIL) {
    group("patient sends a message", () => {
      const response = http.post(
        `${baseUrl}/api/conversations/${encodeURIComponent(patient.user.id)}/messages`,
        JSON.stringify({
          recipientDoctorId: doctor.user.id,
          text: "رسالة اختبار ضغط اصطناعية.",
        }),
        {
          headers: {
            Cookie: patient.cookies,
            "Content-Type": "application/json",
          },
        },
      );
      check(response, {
        "patient message sends successfully": (res) =>
          res.status === 201 || res.status === 200,
      });
    });
  }
}
