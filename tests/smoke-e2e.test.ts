import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { once } from "node:events";
import { resolve } from "node:path";
import { fileTypeFromBuffer } from "file-type";
import test from "node:test";

const smokeScript = resolve(process.cwd(), "scripts", "smoke-e2e.mjs");

test("HTTP smoke script runs the full fake-data flow with separate cookie jars", async () => {
  const messages: Array<{ text: string; senderRole: string }> = [];
  const server = createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://localhost");
    const cookie = req.headers.cookie || "";
    const session = /(?:^|;\s*)access_token=([^;]+)/.exec(cookie)?.[1];
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(Buffer.from(chunk));
    const body = chunks.length
      ? JSON.parse(Buffer.concat(chunks).toString("utf8"))
      : undefined;
    const respond = (
      status: number,
      responseBody: unknown,
      role?: string,
    ) => {
      res.statusCode = status;
      res.setHeader("content-type", "application/json");
      if (role) {
        res.setHeader("set-cookie", [
          `access_token=${role}-session; Path=/; HttpOnly; SameSite=Lax`,
          `refresh_token=${role}-refresh; Path=/; HttpOnly; SameSite=Lax`,
        ]);
      }
      res.end(JSON.stringify(responseBody));
    };

    if (url.pathname === "/api/auth/register" && req.method === "POST") {
      const isPatient = body.role === "patient";
      const role = isPatient ? "patient" : "doctor";
      respond(
        201,
        {
          user: {
            id: isPatient ? "patient-smoke" : "doctor-smoke",
            role,
            verificationStatus: isPatient ? undefined : "pending",
          },
        },
        role,
      );
      return;
    }
    if (url.pathname === "/api/auth/login" && req.method === "POST") {
      const role = body.email === "admin@example.test" ? "admin" : "doctor";
      respond(200, {
        user: { id: `${role}-smoke`, role, verificationStatus: "approved" },
      }, role);
      return;
    }
    if (
      url.pathname === "/api/admin/doctors/doctor-smoke/status" &&
      session === "admin-session"
    ) {
      respond(200, { id: "doctor-smoke", verificationStatus: "approved" });
      return;
    }
    if (url.pathname === "/api/consent" && session === "patient-session") {
      respond(200, { granted: body.granted });
      return;
    }
    if (
      url.pathname === "/api/patients/patient-smoke/doctor-selection" &&
      session === "patient-session"
    ) {
      respond(200, { assignedDoctorIds: ["doctor-smoke"] });
      return;
    }
    if (url.pathname === "/api/diagnose" && session === "patient-session") {
      const imageData = Buffer.from(body.imageUrl.split(",")[1], "base64");
      const fileType = await fileTypeFromBuffer(imageData);
      if (fileType?.mime !== "image/png") {
        respond(400, { error: "invalid synthetic image" });
        return;
      }
      respond(201, {
        id: "scan-smoke",
        result: {
          diagnosis: "تقييم اختباري",
          confidence: 50,
          normalConfidence: 50,
          reportArabic: "تقرير اختباري اصطناعي.",
          findings: ["ملاحظة اختبارية"],
          recommendedSpecialty: "أمراض الصدر والرئة",
          severity: "Mild",
          recommendations: ["مراجعة الطبيب"],
        },
      });
      return;
    }
    if (
      url.pathname === "/api/scans/scan-smoke/diagnosis" &&
      session === "doctor-session"
    ) {
      respond(200, { id: "scan-smoke" });
      return;
    }
    if (url.pathname === "/api/notifications" && session === "patient-session") {
      respond(200, {
        items: [{ type: "approval", scanId: "scan-smoke" }],
      });
      return;
    }
    if (url.pathname === "/api/conversations/patient-smoke/messages") {
      if (req.method === "POST" && session === "patient-session") {
        messages.push({ text: body.text, senderRole: "patient" });
        respond(201, { text: body.text });
        return;
      }
      if (req.method === "POST" && session === "doctor-session") {
        messages.push({ text: body.text, senderRole: "doctor" });
        respond(201, { text: body.text });
        return;
      }
      if (req.method === "GET" && session === "doctor-session") {
        respond(200, messages);
        return;
      }
    }
    if (url.pathname === "/api/auth/logout" && session) {
      respond(200, { message: "تم تسجيل الخروج" });
      return;
    }
    respond(404, { error: "not found" });
  });

  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");

  let stdout = "";
  let stderr = "";
  const child = spawn(process.execPath, [smokeScript], {
    env: {
      ...process.env,
      BASE_URL: `http://127.0.0.1:${address.port}`,
      ADMIN_EMAIL: "admin@example.test",
      ADMIN_PASSWORD: "fake-smoke-password",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout.setEncoding("utf8").on("data", (chunk: string) => {
    stdout += chunk;
  });
  child.stderr.setEncoding("utf8").on("data", (chunk: string) => {
    stderr += chunk;
  });

  const exitCode = await new Promise<number>((resolveExit, reject) => {
    child.once("error", reject);
    child.once("close", (code) => resolveExit(code ?? 1));
  });
  await new Promise<void>((resolveClose, reject) => {
    server.close((error) => (error ? reject(error) : resolveClose()));
  });

  assert.equal(exitCode, 0, `${stdout}\n${stderr}`);
  assert.match(stdout, /PASS patient uploads sample and requests diagnosis \(HTTP 201\)/);
  assert.match(stdout, /PASS patient receives review notification \(HTTP 200\)/);
  assert.match(stdout, /PASS verify patient and doctor messages \(HTTP 200\)/);
  assert.equal((stdout.match(/^PASS /gm) || []).length, 16);
  assert.doesNotMatch(stdout + stderr, /fake-smoke-password/);
});
