import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import bcrypt from "bcryptjs";
import { io as createSocketClient, type Socket } from "socket.io-client";

type ApiResponse = { status: number; body: any };

async function request(baseUrl: string, route: string, token: string, method = "GET", body?: unknown): Promise<ApiResponse> {
  const response = await fetch(`${baseUrl}${route}`, {
    method,
    headers: {
      ...(token.startsWith("access_token=")
        ? { Cookie: token }
        : { Authorization: `Bearer ${token}` }),
      ...(body === undefined ? {} : { "Content-Type": "application/json" })
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

async function login(baseUrl: string, route: string, body: unknown): Promise<any> {
  const response = await fetch(`${baseUrl}${route}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const headers = response.headers as Headers & { getSetCookie?: () => string[] };
  const setCookies = headers.getSetCookie?.() || [response.headers.get("set-cookie") || ""];
  const accessCookie = setCookies
    .map((cookie) => cookie.split(";")[0])
    .find((cookie) => cookie.startsWith("access_token="));
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.ok(accessCookie, "login should set the httpOnly access cookie");
  return { ...result, token: accessCookie };
}

async function waitForServer(baseUrl: string, child: ChildProcess): Promise<void> {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`Test server exited with code ${child.exitCode}.`);
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }
  throw new Error("Test server did not become ready.");
}

function connectSocket(baseUrl: string, token?: string): Promise<Socket> {
  const isCookie = Boolean(token?.startsWith("access_token="));
  const socket = createSocketClient(baseUrl, {
    auth: token && !isCookie ? { token } : {},
    extraHeaders: token && isCookie ? { Cookie: token } : {},
    reconnection: false,
    timeout: 5_000
  });
  return new Promise((resolve, reject) => {
    socket.once("connect", () => resolve(socket));
    socket.once("connect_error", error => {
      socket.close();
      reject(error);
    });
  });
}

function onceSocketEvent(socket: Socket, event: string): Promise<any> {
  return new Promise(resolve => socket.once(event, resolve));
}

test("doctor APIs enforce assigned-patient and call ownership authorization", async t => {
  const root = process.cwd();
  const dataDir = await mkdtemp(path.join(os.tmpdir(), "ai-doctor-auth-test-"));
  const port = 40_000 + Math.floor(Math.random() * 20_000);
  const baseUrl = `http://127.0.0.1:${port}`;
  const doctorTwoHash = await bcrypt.hash("test-only-password", 4);
  const sockets: Socket[] = [];

  await mkdir(dataDir, { recursive: true });
  await writeFile(path.join(dataDir, "users.json"), JSON.stringify([{
    id: "doctor-2",
    email: "doctor-2@test.invalid",
    name: "Test Doctor Two",
    role: "doctor",
    specialty: "أخصائي أمراض الصدر والرئة",
    verificationStatus: "verified",
    passwordHash: doctorTwoHash
  }]));
  await writeFile(path.join(dataDir, "scans.json"), JSON.stringify([{
    id: "scan-patient-1",
    patientId: "pat-1",
    patientName: "Test Patient",
    scanType: "X-Ray",
    uploadedAt: new Date().toISOString(),
    imageUrl: "data:image/png;base64,dGVzdA==",
    status: "completed",
    result: { diagnosis: "test", recommendedSpecialty: "أخصائي أمراض الصدر والرئة" }
  }]));
  await writeFile(path.join(dataDir, "calls.json"), JSON.stringify([{
    id: "call-private",
    patientId: "pat-3",
    doctorId: "doc-1",
    date: new Date().toISOString(),
    transcription: "test",
    summary: "test"
  }]));
  await writeFile(path.join(dataDir, "notifications.json"), JSON.stringify([
    {
      id: "patient-notification",
      recipientId: "pending-doctor",
      type: "assignment",
      title: "Patient update",
      message: "private patient notification",
      createdAt: new Date().toISOString(),
      read: false
    },
    {
      id: "verification-notification",
      recipientId: "pending-doctor",
      type: "verification",
      title: "Verification update",
      message: "private verification notification",
      createdAt: new Date().toISOString(),
      read: false
    }
  ]));
  const pendingDoctorHash = await bcrypt.hash("test-only-password", 4);
  await writeFile(path.join(dataDir, "pending-doctor.json"), JSON.stringify({
    id: "pending-doctor",
    email: "pending-doctor@test.invalid",
    name: "Pending Doctor",
    role: "doctor",
    specialty: "cardiology",
    verificationStatus: "pending",
    passwordHash: pendingDoctorHash
  }));
  const initialUsers = JSON.parse(await readFile(path.join(dataDir, "users.json"), "utf8"));
  initialUsers.push(JSON.parse(await readFile(path.join(dataDir, "pending-doctor.json"), "utf8")));
  await writeFile(path.join(dataDir, "users.json"), JSON.stringify(initialUsers));
  await rm(path.join(dataDir, "pending-doctor.json"));

  const startServer = () => spawn(process.execPath, ["--import", "tsx", "server.ts"], {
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
      JWT_SECRET: "test-only-secret-with-at-least-32-characters"
    },
    stdio: "ignore"
  });
  let child = startServer();

  const stopServer = async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, "exit");
      child.kill();
      await Promise.race([exited, new Promise(resolve => setTimeout(resolve, 5_000))]);
    }
  };

  t.after(async () => {
    sockets.forEach(socket => socket.close());
    await stopServer();
    await rm(dataDir, { recursive: true, force: true });
  });

  await waitForServer(baseUrl, child);
  assert.equal((await fetch(`${baseUrl}/healthz`)).status, 200);
  assert.equal((await fetch(`${baseUrl}/readyz`)).status, 200);
  assert.equal((await fetch(`${baseUrl}/api/auth/logout`, {
    method: "POST",
    headers: { Origin: "https://untrusted.example" },
  })).status, 403);

  const adminLogin = await login(baseUrl, "/api/auth/demo", { role: "admin" });
  const doctorOneLogin = await login(baseUrl, "/api/auth/demo", { role: "doctor" });
  const doctorTwoLogin = await login(baseUrl, "/api/auth/login", {
    email: "doctor-2@test.invalid",
    password: "test-only-password",
  });
  const pendingDoctorLogin = await login(baseUrl, "/api/auth/login", {
    email: "pending-doctor@test.invalid",
    password: "test-only-password",
  });
  const patientLogin = await login(baseUrl, "/api/auth/login", {
    email: "patient@medical.ai",
    password: "123456",
  });
  const patientThreeLogin = await login(baseUrl, "/api/auth/login", {
    email: "ali@medical.ai",
    password: "123456",
  });

  assert.ok(adminLogin.token);
  assert.ok(doctorOneLogin.token);
  assert.ok(doctorTwoLogin.token);
  assert.ok(pendingDoctorLogin.token);
  assert.ok(patientLogin.token);
  assert.ok(patientThreeLogin.token);

  const legacyDoctorProfile = await request(baseUrl, "/api/auth/me", doctorTwoLogin.token);
  assert.equal(legacyDoctorProfile.status, 200);
  assert.equal(legacyDoctorProfile.body.verificationStatus, "pending");
  assert.equal((await request(baseUrl, "/api/patients", doctorTwoLogin.token)).status, 403);
  const migratedUsers = JSON.parse(await readFile(path.join(dataDir, "users.json"), "utf8"));
  assert.equal(migratedUsers.find((user: any) => user.id === "doctor-2").verificationStatus, "pending");
  assert.ok(migratedUsers.find((user: any) => user.id === "doctor-2").passwordHash);

  const pendingProfile = await request(baseUrl, "/api/auth/me", pendingDoctorLogin.token);
  assert.equal(pendingProfile.status, 200);
  assert.equal(pendingProfile.body.verificationStatus, "pending");
  assert.equal((await request(baseUrl, "/api/doctor-verifications/me", pendingDoctorLogin.token)).status, 200);

  const assignedToDoctorOne = await request(baseUrl, "/api/patients/pat-1/assignments", adminLogin.token, "PATCH", {
    assignedDoctorIds: ["doc-1"]
  });
  const assignedToDoctorTwo = await request(baseUrl, "/api/patients/pat-3/assignments", adminLogin.token, "PATCH", {
    assignedDoctorIds: ["doctor-2"]
  });
  assert.equal(assignedToDoctorOne.status, 200);
  assert.equal(assignedToDoctorTwo.status, 200);
  assert.equal((await request(baseUrl, "/api/patients/pat-3/assignments", adminLogin.token, "PATCH", {
    assignedDoctorIds: ["doctor-2", "pending-doctor"]
  })).status, 200);
  assert.equal((await request(baseUrl, "/api/patients", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/doctors", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/specialties", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/dashboard/stats", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/scans?patientId=pat-3", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/patient-summary", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/calls/pat-3", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/calls", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", pendingDoctorLogin.token, "POST", {
    text: "unauthorized",
    senderId: "pending-doctor",
    senderRole: "doctor"
  })).status, 403);
  const pendingNotifications = await request(baseUrl, "/api/notifications", pendingDoctorLogin.token);
  assert.equal(pendingNotifications.status, 200);
  assert.deepEqual(pendingNotifications.body.map((notification: any) => notification.id), ["verification-notification"]);
  assert.equal((await request(
    baseUrl,
    "/api/notifications/patient-notification/read",
    pendingDoctorLogin.token,
    "POST"
  )).status, 403);
  assert.equal((await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    doctorTwoLogin.token,
    "POST",
    { status: "approved" }
  )).status, 403);
  const approvedLegacyDoctor = await request(
    baseUrl,
    "/api/admin/doctors/doctor-2/status",
    adminLogin.token,
    "POST",
    { status: "approved" }
  );
  assert.equal(approvedLegacyDoctor.status, 200);
  assert.equal(approvedLegacyDoctor.body.verificationStatus, "approved");
  assert.equal(approvedLegacyDoctor.body.reviewedBy, "admin-1");
  assert.ok(approvedLegacyDoctor.body.approvedAt);
  assert.equal((await request(
    baseUrl,
    "/api/admin/doctors/doc-1/status",
    doctorTwoLogin.token,
    "POST",
    { status: "approved" }
  )).status, 403);
  const approvedDemoDoctor = await request(
    baseUrl,
    "/api/admin/doctors/doc-1/status",
    adminLogin.token,
    "POST",
    { status: "approved" }
  );
  assert.equal(approvedDemoDoctor.status, 200);
  assert.equal(approvedDemoDoctor.body.verificationStatus, "approved");
  assert.equal((await request(baseUrl, "/api/auth/me", patientLogin.token)).body.role, "patient");

  const pendingCallSocket = await connectSocket(baseUrl, pendingDoctorLogin.token);
  sockets.push(pendingCallSocket);
  const pendingCallDenied = onceSocketEvent(pendingCallSocket, "call:error");
  pendingCallSocket.emit("call:invite", { toUserId: "pat-3", callType: "audio" });
  assert.ok((await pendingCallDenied).message);

  const approvedPendingDoctor = await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    adminLogin.token,
    "POST",
    { status: "approved" }
  );
  assert.equal(approvedPendingDoctor.status, 200);
  assert.equal(approvedPendingDoctor.body.verificationStatus, "approved");
  assert.equal(approvedPendingDoctor.body.reviewedBy, "admin-1");
  assert.ok(approvedPendingDoctor.body.approvedAt);
  const approvedPatients = await request(baseUrl, "/api/patients", pendingDoctorLogin.token);
  assert.equal(approvedPatients.status, 200);
  assert.deepEqual(approvedPatients.body.map((patient: any) => patient.id), ["pat-3"]);
  assert.equal((await request(baseUrl, "/api/scans?patientId=pat-1", pendingDoctorLogin.token)).status, 403);
  // Step 1.1: Server ignores client-sent senderId/senderRole, derives from token
  // doctor-2 IS assigned to pat-3, so this succeeds (sent as doctor-2, not spoofed doc-1)
  const spoofAttempt = await request(baseUrl, "/api/conversations/pat-3/messages", doctorTwoLogin.token, "POST", {
    text: "spoofed sender",
    senderId: "doc-1",
    senderRole: "doctor"
  });
  assert.equal(spoofAttempt.status, 201); // succeeds because doctor-2 can message pat-3
  assert.equal(spoofAttempt.body.senderId, "doctor-2"); // server used token identity, not client senderId
  
  // Step 1.1: Real impersonation attempt - doctor-2 trying to message pat-1 (not assigned)
  const realImpersonation = await request(baseUrl, "/api/conversations/pat-1/messages", doctorTwoLogin.token, "POST", {
    text: "trying to access unassigned patient",
    senderId: "doc-1", // even if they claim to be doc-1
    senderRole: "doctor"
  });
  assert.equal(realImpersonation.status, 403); // blocked by hasPatientAccess check
  const patientMessageForDoctorTwo = await request(
    baseUrl,
    "/api/conversations/pat-3/messages",
    patientThreeLogin.token,
    "POST",
    { text: "Message for doctor two", senderId: "pat-3", senderRole: "patient", recipientDoctorId: "doctor-2" }
  );
  const patientMessageForPendingDoctor = await request(
    baseUrl,
    "/api/conversations/pat-3/messages",
    patientThreeLogin.token,
    "POST",
    { text: "Message for pending doctor", senderId: "pat-3", senderRole: "patient", recipientDoctorId: "pending-doctor" }
  );
  assert.equal(patientMessageForDoctorTwo.status, 201);
  assert.equal(patientMessageForPendingDoctor.status, 201);
  const doctorTwoMessages = await request(baseUrl, "/api/conversations/pat-3/messages", doctorTwoLogin.token);
  // Step 1.1: doctor-2 now sees both: the spoofed attempt (which succeeded as doctor-2) and the patient message
  assert.equal(doctorTwoMessages.body.length, 2);
  assert.ok(doctorTwoMessages.body.some((m: any) => m.id === spoofAttempt.body.id));
  assert.ok(doctorTwoMessages.body.some((m: any) => m.id === patientMessageForDoctorTwo.body.id));
  const pendingDoctorMessages = await request(baseUrl, "/api/conversations/pat-3/messages", pendingDoctorLogin.token);
  assert.equal(pendingDoctorMessages.status, 200);
  assert.deepEqual(pendingDoctorMessages.body.map((message: any) => message.id), [patientMessageForPendingDoctor.body.id]);
  assert.equal((await request(
    baseUrl,
    "/api/conversations/pat-3/patient-summary?doctorId=pending-doctor",
    doctorTwoLogin.token
  )).status, 403);
  assert.equal((await request(baseUrl, "/api/admin/doctors?status=pending", adminLogin.token)).body
    .some((doctor: any) => doctor.id === "pending-doctor"), false);
  const rejectedDoctor = await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    adminLogin.token,
    "POST",
    { status: "rejected", reason: "License verification failed." }
  );
  assert.equal(rejectedDoctor.body.verificationStatus, "rejected");
  assert.equal(rejectedDoctor.body.rejectionReason, "License verification failed.");
  assert.ok(rejectedDoctor.body.rejectedAt);
  assert.equal((await request(baseUrl, "/api/patients", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/scans?patientId=pat-3", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", pendingDoctorLogin.token)).status, 403);
  const suspendedDoctor = await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    adminLogin.token,
    "POST",
    { status: "suspended" }
  );
  assert.equal(suspendedDoctor.body.verificationStatus, "suspended");
  assert.equal((await request(baseUrl, "/api/patients", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/calls", pendingDoctorLogin.token)).status, 403);
  const reactivatedDoctor = await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    adminLogin.token,
    "POST",
    { status: "approved" }
  );
  assert.equal(reactivatedDoctor.body.verificationStatus, "approved");
  const adminAuditLogs = await request(baseUrl, "/api/audit-logs", adminLogin.token);
  assert.equal(adminAuditLogs.status, 200);
  assert.ok(adminAuditLogs.body.some((log: any) => log.action === "patient.assignments.update"));
  assert.equal((await request(baseUrl, "/api/audit-logs", doctorOneLogin.token)).status, 403);

  await assert.rejects(connectSocket(baseUrl));
  const doctorOneSocket = await connectSocket(baseUrl, doctorOneLogin.token);
  const doctorTwoSocket = await connectSocket(baseUrl, doctorTwoLogin.token);
  const patientSocket = await connectSocket(baseUrl, patientLogin.token);
  sockets.push(doctorOneSocket, doctorTwoSocket, patientSocket);

  const deniedInvite = onceSocketEvent(doctorTwoSocket, "call:error");
  doctorTwoSocket.emit("call:invite", {
    toUserId: "pat-1",
    fromUserId: "doc-1",
    callType: "audio"
  });
  assert.ok((await deniedInvite).message);

  const incomingCall = onceSocketEvent(patientSocket, "call:incoming");
  doctorOneSocket.emit("call:invite", {
    toUserId: "pat-1",
    fromUserId: "doctor-2",
    fromName: "Spoofed Doctor",
    callType: "video"
  });
  const incomingPayload = await incomingCall;
  assert.equal(incomingPayload.fromUserId, "doc-1");
  assert.notEqual(incomingPayload.fromName, "Spoofed Doctor");

  const acceptedCall = onceSocketEvent(doctorOneSocket, "call:accepted");
  patientSocket.emit("call:accept", { toUserId: "doc-1", fromUserId: "doctor-2" });
  assert.equal((await acceptedCall).fromUserId, "pat-1");

  const receivedOffer = onceSocketEvent(patientSocket, "call:offer");
  doctorOneSocket.emit("call:offer", {
    toUserId: "pat-1",
    fromUserId: "doctor-2",
    sdp: { type: "offer", sdp: "test-sdp" }
  });
  const offerPayload = await receivedOffer;
  assert.equal(offerPayload.fromUserId, "doc-1");
  assert.equal(offerPayload.sdp.sdp, "test-sdp");

  const doctorTwoPatients = await request(baseUrl, "/api/patients", doctorTwoLogin.token);
  assert.deepEqual(doctorTwoPatients.body.map((patient: any) => patient.id), ["pat-3"]);
  assert.equal((await request(baseUrl, "/api/patients/pat-1", doctorTwoLogin.token, "PATCH", { name: "Changed" })).status, 403);
  assert.equal((await request(baseUrl, "/api/patients/pat-1/assignments", doctorTwoLogin.token, "PATCH", {
    assignedDoctorIds: ["doctor-2"]
  })).status, 403);

  assert.equal((await request(baseUrl, "/api/scans?patientId=pat-1", doctorTwoLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/scans/scan-patient-1/diagnosis", doctorTwoLogin.token, "PUT", {
    diagnosis: "unauthorized"
  })).status, 403);
  assert.equal((await request(baseUrl, "/api/scans/scan-patient-1", doctorTwoLogin.token, "DELETE")).status, 403);

  assert.deepEqual((await request(baseUrl, "/api/calls", doctorTwoLogin.token)).body, []);
  assert.deepEqual((await request(baseUrl, "/api/calls/pat-3", doctorTwoLogin.token)).body, []);
  assert.equal((await request(baseUrl, "/api/calls/call-private", doctorTwoLogin.token, "PUT", { summary: "changed" })).status, 403);
  assert.equal((await request(baseUrl, "/api/calls/call-private", doctorTwoLogin.token, "DELETE")).status, 403);

  assert.equal((await request(baseUrl, "/api/conversations/pat-1/messages", doctorTwoLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", patientLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", doctorTwoLogin.token)).status, 200);

  const doctorOneScans = await request(baseUrl, "/api/scans?patientId=pat-1", doctorOneLogin.token);
  assert.equal(doctorOneScans.status, 200);
  assert.ok(doctorOneScans.body.some((scan: any) => scan.id === "scan-patient-1"));

  const consent = await request(baseUrl, "/api/consent", patientLogin.token, "POST", {
    consentType: "ai_analysis",
    granted: true,
  });
  assert.equal(consent.status, 200);

  const patientScansBeforeUnavailableAnalysis = await request(baseUrl, "/api/scans?patientId=pat-1", patientLogin.token);
  const analysisUnavailable = await request(baseUrl, "/api/diagnose", patientLogin.token, "POST", {
    patientId: "pat-1",
    scanType: "X-Ray",
    specialty: "general",
    imageUrl: "data:image/png;base64,dGVzdA=="
  });
  assert.equal(analysisUnavailable.status, 503);
  assert.match(analysisUnavailable.body.error, /Gemini/);
  const patientScansAfterUnavailableAnalysis = await request(baseUrl, "/api/scans?patientId=pat-1", patientLogin.token);
  assert.deepEqual(
    patientScansAfterUnavailableAnalysis.body.map((scan: any) => scan.id),
    patientScansBeforeUnavailableAnalysis.body.map((scan: any) => scan.id)
  );
  assert.equal((await request(baseUrl, "/api/chat", patientLogin.token, "POST", { messages: [] })).status, 503);
  const patientCallsBeforeUnavailableAnalysis = await request(baseUrl, "/api/calls/pat-1", patientLogin.token);
  assert.equal((await request(baseUrl, "/api/calls", patientLogin.token, "POST", {
    patientId: "pat-1",
    doctorId: "doc-1",
    audioData: "data:audio/webm;base64,dGVzdA=="
  })).status, 503);
  const patientCallsAfterUnavailableAnalysis = await request(baseUrl, "/api/calls/pat-1", patientLogin.token);
  assert.deepEqual(patientCallsAfterUnavailableAnalysis.body, patientCallsBeforeUnavailableAnalysis.body);

  const review = {
    diagnosis: "Doctor-reviewed assessment",
    confidence: 80,
    normalConfidence: 20,
    reportArabic: "Physician review",
    findings: ["reviewed finding"],
    recommendedSpecialty: "Cardiology",
    severity: "Mild",
    recommendations: ["reviewed recommendation"]
  };
  assert.equal((await request(
    baseUrl,
    "/api/scans/scan-patient-1/diagnosis",
    adminLogin.token,
    "PUT",
    review
  )).status, 403);

  const approvedReview = await request(
    baseUrl,
    "/api/scans/scan-patient-1/diagnosis",
    doctorOneLogin.token,
    "PUT",
    review
  );
  assert.equal(approvedReview.status, 200);
  assert.equal(approvedReview.body.result.diagnosis, "test");
  assert.equal(approvedReview.body.approvalStatus, "approved");
  assert.equal(approvedReview.body.latestReview.result.diagnosis, review.diagnosis);
  assert.equal(approvedReview.body.latestReview.reviewerId, "doc-1");
  assert.ok(approvedReview.body.latestReview.reviewedAt);

  const rejectedReview = await request(
    baseUrl,
    "/api/scans/scan-patient-1/diagnosis",
    doctorOneLogin.token,
    "PUT",
    { ...review, approvalStatus: "rejected" }
  );
  assert.equal(rejectedReview.status, 200);
  assert.equal(rejectedReview.body.approvalStatus, "rejected");
  assert.equal(rejectedReview.body.result.diagnosis, "test");
  assert.equal(rejectedReview.body.diagnosisReviews.length, 2);

  const savedScans = JSON.parse(await readFile(path.join(dataDir, "scans.json"), "utf8"));
  const savedReviews = JSON.parse(await readFile(path.join(dataDir, "diagnosis-reviews.json"), "utf8"));
  const savedNotifications = JSON.parse(await readFile(path.join(dataDir, "notifications.json"), "utf8"));
  const savedAuditLogs = JSON.parse(await readFile(path.join(dataDir, "audit-logs.json"), "utf8"));
  assert.equal(savedScans.find((scan: any) => scan.id === "scan-patient-1").result.diagnosis, "test");
  assert.equal(savedReviews.length, 2);
  assert.ok(savedNotifications.filter((notification: any) => notification.dedupeKey).length >= 2);
  assert.equal(savedAuditLogs.filter((log: any) => log.action === "diagnosis.review").length, 2);

  const patientNotifications = savedNotifications.filter((notification: any) => notification.recipientId === "pat-1");
  assert.equal(patientNotifications.length, 2);
  const notificationRead = await request(
    baseUrl,
    `/api/notifications/${patientNotifications[0].id}/read`,
    patientLogin.token,
    "POST"
  );
  assert.equal(notificationRead.status, 200);
  const notificationsAfterRead = JSON.parse(await readFile(path.join(dataDir, "notifications.json"), "utf8"));
  assert.equal(notificationsAfterRead.find((notification: any) => notification.id === patientNotifications[0].id).read, true);

  await stopServer();
  child = startServer();
  await waitForServer(baseUrl, child);
  const reloadedNotifications = await request(baseUrl, "/api/notifications", patientLogin.token);
  assert.equal(reloadedNotifications.status, 200);
  assert.equal(reloadedNotifications.body.length, 2);
  assert.equal(
    reloadedNotifications.body.find((notification: any) => notification.id === patientNotifications[0].id).read,
    true
  );
  const reloadedAuditLogs = await request(baseUrl, "/api/audit-logs", adminLogin.token);
  assert.equal(reloadedAuditLogs.status, 200);
  assert.ok(reloadedAuditLogs.body.some((log: any) => log.action === "diagnosis.review"));
});
