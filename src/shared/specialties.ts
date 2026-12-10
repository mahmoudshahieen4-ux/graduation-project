/**
 * Unified specialty mapping for the medical diagnosis system
 * Maps specialty keys to Arabic labels and alternative names
 */

export const SPECIALTY_MAP = {
  general: {
    key: "general",
    label: "طب عام",
    alternatives: ["General Medicine", "طب عام", "عام"],
  },
  cardiology: {
    key: "cardiology",
    label: "أمراض القلب",
    alternatives: ["Cardiology", "قلب", "أمراض القلب والأوعية الدموية"],
  },
  pulmonology: {
    key: "pulmonology",
    label: "أمراض الصدر والرئة",
    alternatives: ["Pulmonology", "صدر", "رئة", "أمراض الصدر", "الصدر والرئة", "أخصائي أمراض الصدر والرئة"],
  },
  neurology: {
    key: "neurology",
    label: "الأمراض العصبية",
    alternatives: ["Neurology", "مخ وأعصاب", "أعصاب", "الأمراض العصبية"],
  },
  orthopedics: {
    key: "orthopedics",
    label: "جراحة العظام",
    alternatives: ["Orthopedics", "عظام", "جراحة العظام"],
  },
  radiology: {
    key: "radiology",
    label: "الأشعة",
    alternatives: ["Radiology", "أشعة", "الأشعة التشخيصية"],
  },
  oncology: {
    key: "oncology",
    label: "الأورام",
    alternatives: ["Oncology", "أورام", "علاج الأورام"],
  },
  gastroenterology: {
    key: "gastroenterology",
    label: "الجهاز الهضمي",
    alternatives: ["Gastroenterology", "جهاز هضمي", "باطنة"],
  },
  nephrology: {
    key: "nephrology",
    label: "أمراض الكلى",
    alternatives: ["Nephrology", "كلى", "أمراض الكلى"],
  },
  endocrinology: {
    key: "endocrinology",
    label: "الغدد الصماء والسكري",
    alternatives: ["Endocrinology", "غدد صماء", "سكر", "السكري"],
  },
  hematology: {
    key: "hematology",
    label: "أمراض الدم",
    alternatives: ["Hematology", "دم", "أمراض الدم"],
  },
  rheumatology: {
    key: "rheumatology",
    label: "الروماتيزم والمفاصل",
    alternatives: ["Rheumatology", "روماتيزم", "مفاصل"],
  },
  dermatology: {
    key: "dermatology",
    label: "الأمراض الجلدية",
    alternatives: ["Dermatology", "جلدية", "الجلد"],
  },
  urology: {
    key: "urology",
    label: "المسالك البولية",
    alternatives: ["Urology", "مسالك", "المسالك البولية"],
  },
  pediatrics: {
    key: "pediatrics",
    label: "طب الأطفال",
    alternatives: ["Pediatrics", "أطفال", "طب الأطفال"],
  },
  ophthalmology: {
    key: "ophthalmology",
    label: "طب وجراحة العيون",
    alternatives: ["Ophthalmology", "عيون", "طب العيون", "رمد"],
  },
  "internal-medicine": {
    key: "internal-medicine",
    label: "الباطنة العامة",
    alternatives: ["Internal Medicine", "باطنة", "الباطنة العامة"],
  },
  "general-surgery": {
    key: "general-surgery",
    label: "الجراحة العامة",
    alternatives: ["General Surgery", "جراحة عامة", "الجراحة العامة"],
  },
  psychiatry: {
    key: "psychiatry",
    label: "الطب النفسي",
    alternatives: ["Psychiatry", "نفسي", "الطب النفسي"],
  },
  dentistry: {
    key: "dentistry",
    label: "طب الأسنان",
    alternatives: ["Dentistry", "أسنان", "طب الأسنان"],
  },
  ent: {
    key: "ent",
    label: "الأنف والأذن والحنجرة",
    alternatives: ["ENT", "أنف وأذن", "الأنف والأذن والحنجرة"],
  },
  gynecology: {
    key: "gynecology",
    label: "النساء والتوليد",
    alternatives: ["Gynecology", "نساء وتوليد", "النساء والتوليد"],
  },
  emergency: {
    key: "emergency",
    label: "طب الطوارئ",
    alternatives: ["Emergency Medicine", "طوارئ", "طب الطوارئ"],
  },
  "family-medicine": {
    key: "family-medicine",
    label: "طب الأسرة",
    alternatives: ["Family Medicine", "طب الأسرة"],
  },
  "infectious-diseases": {
    key: "infectious-diseases",
    label: "الأمراض المعدية",
    alternatives: ["Infectious Diseases", "أمراض معدية", "الأمراض المعدية"],
  },
} as const;

export type SpecialtyKey = keyof typeof SPECIALTY_MAP;

/**
 * Array of all specialty keys for validation
 */
export const SPECIALTY_KEYS = Object.keys(SPECIALTY_MAP) as SpecialtyKey[];

/**
 * Convert a specialty label (Arabic or English) to its key
 * Returns the key if already a key, or finds matching key by label/alternatives
 */
export function toSpecialtyKey(value: string): SpecialtyKey | null {
  if (!value) return null;
  
  const normalized = value.trim();
  
  // Check if it's already a valid key
  if (normalized in SPECIALTY_MAP) {
    return normalized as SpecialtyKey;
  }
  
  // Search in labels and alternatives (case-insensitive)
  const lowerValue = normalized.toLowerCase();
  for (const [key, spec] of Object.entries(SPECIALTY_MAP)) {
    if (spec.label.toLowerCase() === lowerValue) {
      return key as SpecialtyKey;
    }
    if (spec.alternatives.some(alt => alt.toLowerCase() === lowerValue)) {
      return key as SpecialtyKey;
    }
  }
  
  return null;
}

/**
 * Get the Arabic label for a specialty key
 */
export function getSpecialtyLabel(key: string): string {
  const spec = SPECIALTY_MAP[key as SpecialtyKey];
  return spec ? spec.label : key;
}

/**
 * Check if a specialty matches another (by key after normalization)
 */
export function specialtiesMatch(a: string, b: string): boolean {
  const keyA = toSpecialtyKey(a);
  const keyB = toSpecialtyKey(b);
  return keyA !== null && keyB !== null && keyA === keyB;
}

/**
 * Alias for specialtiesMatch (used in server.ts)
 */
export const matchesSpecialty = specialtiesMatch;
