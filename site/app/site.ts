// Shared facts and links for csglobals.com. One place to change them.
// PENDING values must be filled before the site is published (scripts/check.mjs refuses to build with them).
export const PENDING = "PENDING";

export const COMPANY = {
  nameAr: "سي إس جلوبال للخدمات الحكومية",
  nameEn: "CS Global Government Services",
  licenceAr: "مرخّص من وزارة الاتصالات وتكنولوجيا المعلومات · ترخيص رقم 1539 لسنة 2026",
  licenceEn: "Licensed by the Ministry of Communications and Information Technology · Licence No. 1539 of 2026",
  addressAr: "جمهورية مصر العربية",
  addressEn: "Arab Republic of Egypt",
  email: PENDING,   // contact, complaints and data requests
  phone: PENDING,
  // The platform technology is provided by:
  providerAr: "ماجيك بوت لاستشارات تقنية المعلومات (أبوظبي، الإمارات)",
  providerEn: "Magic Bot Information Technology Consultancy (Abu Dhabi, UAE)",
};

export const LINKS = {
  email: `mailto:${COMPANY.email}`,
  telegram: "https://t.me/CsGlobals_Bot",
  centerSignup: "https://ops.csglobals.com/signup/?country=EG",
  centerLogin: "https://ops.csglobals.com/staff/login",
};

export const UPDATED_AR = "٢٩ ديسمبر ٢٠٢٦";
export const UPDATED_EN = "29 December 2026";
