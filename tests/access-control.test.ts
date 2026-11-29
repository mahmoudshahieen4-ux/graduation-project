import assert from "node:assert/strict";
import test from "node:test";
import { canAccessCall, canAccessPatient } from "../src/security/access-control.ts";

const assignedPatient = { id: "patient-1", assignedDoctorIds: ["doctor-1"] };
const doctor = { id: "doctor-1", role: "doctor", specialty: "Cardiology" };
const otherDoctor = { id: "doctor-2", role: "doctor", specialty: "Cardiology" };

test("doctor patient access requires an explicit assignment, not a matching specialty", () => {
  assert.equal(canAccessPatient(doctor, assignedPatient), true);
  assert.equal(canAccessPatient(otherDoctor, assignedPatient), false);
});

test("patients can access only their own record and admins can access assigned records", () => {
  assert.equal(canAccessPatient({ id: "patient-1", role: "patient" }, assignedPatient), true);
  assert.equal(canAccessPatient({ id: "patient-2", role: "patient" }, assignedPatient), false);
  assert.equal(canAccessPatient({ id: "admin-1", role: "admin" }, assignedPatient), true);
});

test("doctors cannot access another doctor's call, even when assigned to the patient", () => {
  const otherDoctorCall = { patientId: "patient-1", doctorId: "doctor-2" };
  assert.equal(canAccessCall(doctor, otherDoctorCall, assignedPatient), false);
  assert.equal(
    canAccessCall(doctor, { patientId: "patient-1", doctorId: "doctor-1" }, assignedPatient),
    true
  );
});
