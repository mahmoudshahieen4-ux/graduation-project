export interface AccessActor {
  id: string;
  role: string;
}

export interface PatientAccessRecord {
  id: string;
  assignedDoctorIds?: readonly string[];
}

export interface CallAccessRecord {
  patientId: string;
  doctorId: string;
}

export function canAccessPatient(actor: AccessActor, patient: PatientAccessRecord): boolean {
  if (actor.role === "admin") return true;
  if (actor.role === "patient") return actor.id === patient.id;
  return actor.role === "doctor" && (patient.assignedDoctorIds || []).includes(actor.id);
}

export function canAccessCall(
  actor: AccessActor,
  call: CallAccessRecord,
  patient: PatientAccessRecord
): boolean {
  if (actor.role === "admin") return true;
  if (actor.role === "patient") return actor.id === call.patientId && actor.id === patient.id;
  return actor.role === "doctor" &&
    call.doctorId === actor.id &&
    canAccessPatient(actor, patient);
}
