/**
 * Unified specialty mapping for the medical system
 * Maps specialty keys to their Arabic and English labels
 */

export const SPECIALTY_KEYS = [
  "cardiology",
  "pulmonology",
  "orthopedics",
  "neurology",
  "dermatology",
  "radiology",
  "ophthalmology",
  "gastroenterology",
  "general",
] as const;

export type SpecialtyKey = typeof SPECIALTY_KEYS[number];

export interface SpecialtyMapping {
  key: SpecialtyKey;
  labelAr: string;
  labelEn: string;
}

export const SPECIALTY_MAP: Record<SpecialtyKey, SpecialtyMapping> = {
  cardiology: {
    key: "cardiology",
    labelAr: "القلب والأوعية الدموية",
    labelEn: "Cardiology",
  },
  pulmonology: {
    key: "pulmonology",
    labelAr: "الصدر والرئة",
    labelEn: "Pulmonology",
  },
  orthopedics: {
    key: "orthopedics",
    labelAr: "العظام",
    labelEn: "Orthopedics",
  },
  neurology: {
    key: "neurology",
    labelAr: "المخ والأعصاب",
    labelEn: "Neurology",
  },
  dermatology: {
    key: "dermatology",
    labelAr: "الجلدية",
    labelEn: "Dermatology",
  },
  radiology: {
    key: "radiology",
    labelAr: "الأشعة",
    labelEn: "Radiology",
  },
  ophthalmology: {
    key: "ophthalmology",
    labelAr: "العيون",
    labelEn: "Ophthalmology",
  },
  gastroenterology: {
    key: "gastroenterology",
    labelAr: "الجهاز الهضمي",
    labelEn: "Gastroenterology",
  },
  general: {
    key: "general",
    labelAr: "الباطنة العامة",
    labelEn: "General Medicine",
  },
};

/**
 * Check if a specialty key is valid
 */
export function isValidSpecialtyKey(key: string): key is SpecialtyKey {
  return (SPECIALTY_KEYS as readonly string[]).includes(key);
}

/**
 * Get specialty info by key
 */
export function getSpecialtyByKey(key: string): SpecialtyMapping | null {
  if (!isValidSpecialtyKey(key)) return null;
  return SPECIALTY_MAP[key];
}

/**
 * Compare two specialty keys for matching
 */
export function matchesSpecialty(
  scanSpecialty: string | undefined,
  doctorSpecialty: string | undefined
): boolean {
  if (!scanSpecialty || !doctorSpecialty) return false;
  
  // Direct key match
  if (scanSpecialty === doctorSpecialty) return true;
  
  // Normalize and check if both are valid keys
  const scanKey = scanSpecialty.trim().toLowerCase();
  const doctorKey = doctorSpecialty.trim().toLowerCase();
  
  return scanKey === doctorKey && isValidSpecialtyKey(scanKey);
}
