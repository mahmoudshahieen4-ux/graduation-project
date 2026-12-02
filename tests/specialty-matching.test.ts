import { test } from "node:test";
import assert from "node:assert/strict";
import { matchesSpecialty, isValidSpecialtyKey, SPECIALTY_KEYS } from "../src/shared/specialties";

test("T2.4 - Specialty key validation", () => {
  // Valid specialty keys
  assert.equal(isValidSpecialtyKey("pulmonology"), true, "pulmonology should be valid");
  assert.equal(isValidSpecialtyKey("cardiology"), true, "cardiology should be valid");
  assert.equal(isValidSpecialtyKey("neurology"), true, "neurology should be valid");
  
  // Invalid specialty keys
  assert.equal(isValidSpecialtyKey("invalid"), false, "invalid should not be valid");
  assert.equal(isValidSpecialtyKey(""), false, "empty string should not be valid");
  assert.equal(isValidSpecialtyKey("PULMONOLOGY"), false, "uppercase should not be valid (keys are lowercase)");
});

test("T2.4 - Specialty matching uses key comparison", () => {
  // Exact key match
  assert.equal(
    matchesSpecialty("pulmonology", "pulmonology"),
    true,
    "Same specialty keys should match"
  );
  
  assert.equal(
    matchesSpecialty("cardiology", "cardiology"),
    true,
    "Same cardiology keys should match"
  );
  
  // Different keys don't match
  assert.equal(
    matchesSpecialty("pulmonology", "cardiology"),
    false,
    "Different specialty keys should not match"
  );
  
  // Undefined/empty handling
  assert.equal(
    matchesSpecialty(undefined, "pulmonology"),
    false,
    "Undefined scan specialty should not match"
  );
  
  assert.equal(
    matchesSpecialty("pulmonology", undefined),
    false,
    "Undefined doctor specialty should not match"
  );
  
  assert.equal(
    matchesSpecialty("", "pulmonology"),
    false,
    "Empty scan specialty should not match"
  );
});

test("T2.4 - Doctor receives notification for matching specialty", () => {
  // Scenario: Doctor with pulmonology specialty should receive notification
  // for a scan with pulmonology specialty
  
  const doctorSpecialty = "pulmonology";
  const scanSpecialty = "pulmonology";
  
  const shouldNotify = matchesSpecialty(scanSpecialty, doctorSpecialty);
  
  assert.equal(
    shouldNotify,
    true,
    "Doctor with pulmonology specialty should receive notification for pulmonology scan"
  );
});

test("T2.4 - Doctor does NOT receive notification for non-matching specialty", () => {
  // Scenario: Doctor with cardiology specialty should NOT receive notification
  // for a scan with pulmonology specialty
  
  const doctorSpecialty = "cardiology";
  const scanSpecialty = "pulmonology";
  
  const shouldNotify = matchesSpecialty(scanSpecialty, doctorSpecialty);
  
  assert.equal(
    shouldNotify,
    false,
    "Doctor with cardiology specialty should NOT receive notification for pulmonology scan"
  );
});

test("T2.4 - All specialty keys are defined", () => {
  const expectedKeys = [
    "cardiology",
    "pulmonology",
    "orthopedics",
    "neurology",
    "dermatology",
    "radiology",
    "ophthalmology",
    "gastroenterology",
    "general",
  ];
  
  assert.deepEqual(
    [...SPECIALTY_KEYS],
    expectedKeys,
    "All specialty keys should be defined"
  );
});
