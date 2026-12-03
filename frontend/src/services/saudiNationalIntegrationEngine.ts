// src/services/saudiNationalIntegrationEngine.ts
// Patent-Grade Saudi National Government Integrations Engine (NSSO, Absher Business, Qiwa, GASTAT, DGA, Commerce, ZATCA)

export interface SaudiGovernmentConnector {
  id: string;
  code: "NSSO" | "ABSHER" | "QIWA" | "GASTAT" | "DGA" | "MOC_WATHQ" | "ZATCA";
  nameAr: string;
  nameEn: string;
  authorityAr: string;
  descriptionAr: string;
  apiEndpoint: string;
  protocol: "OAuth2 / SAML 2.0" | "RESTful API / JSON" | "GSB (Government Service Bus)" | "Mutual TLS (mTLS)";
  status: "متصل ولحظي (Active)" | "قيد المزامنة (Syncing)" | "جاهز للاختبار (Ready)" | "تحديث دوري (Periodic)";
  latencyMs: number;
  uptimePercentage: number;
  lastSyncTimestamp: string;
  totalCallsToday: number;
  badgeColor: string;
}

export interface NafathAuthSession {
  transId: string;
  nationalId: string;
  randomCode: number; // 2-digit verification code e.g. 74
  status: "waiting_approval" | "approved" | "rejected" | "expired";
  createdAt: string;
  expiresInSeconds: number;
  userProfile?: {
    nationalId: string;
    fullNameAr: string;
    fullNameEn: string;
    dobHijri: string;
    gender: "ذكر" | "أنثى";
    idExpirationDate: string;
    digitalIdVerified: boolean;
  };
}

export interface AbsherBusinessVerification {
  nationalId: string;
  crNumber: string;
  establishmentNameAr: string;
  authorizedRole: string; // e.g. "مدير تنفيذي مفوض" | "رئيس لجنة المراجعة" | "مدقق معتمد"
  powerOfAttorneyNumber: string;
  authorizationStatus: "ساري وموثق" | "منتهي الصلاحية" | "معلق";
  expiryDate: string;
  verifiedAt: string;
}

export interface QiwaWorkforceData {
  crNumber: string;
  establishmentNameAr: string;
  economicActivity: string;
  totalEmployees: number;
  saudiEmployees: number;
  expatEmployees: number;
  saudizationRate: number; // e.g. 42.5%
  nitaqatTier: "نطاق بلاتيني" | "نطاق أخضر مرتفع" | "نطاق أخضر متوسط" | "نطاق أصفر" | "نطاق أحمر";
  digitallyDocumentedContractsRate: number; // e.g. 98%
  wageProtectionComplianceScore: number; // WPS e.g. 100%
  femaleEmployeesCount: number;
  averageWageSaudiSar: number;
  lastSyncDate: string;
}

export interface DgaGovernmentData {
  entityId: string;
  entityNameAr: string;
  gsbConnectionStatus: "متصل عبر قناة التكامل الحكومي GSB" | "مفعل جزئياً" | "غير متصل";
  qiyasIndexScore: number; // e.g. 88.5%
  digitalIdentityReadiness: "ممتثل بالكامل" | "قيد المراجعة";
  openDataComplianceScore: number; // e.g. 92%
  sharedServicesIntegrated: string[];
  lastAuditDate: string;
}

export interface WathqCompanyProfile {
  crNumber: string;
  companyNameAr: string;
  companyNameEn: string;
  legalTypeAr: string;
  crStatus: "ساري" | "مشطوب" | "تحت التصفية";
  issueDateHijri: string;
  expiryDateHijri: string;
  capitalSar: number;
  headOfficeCity: string;
  authorizedSignatories: {
    nameAr: string;
    roleAr: string;
    powersAr: string;
  }[];
  mainActivities: string[];
  chamberOfCommerceNumber: string;
}

export interface ZatcaIntegrationData {
  tinNumber: string;
  companyNameAr: string;
  fatooraPhase2Status: "معتمد ومربوط لحظياً (Live Clearance)" | "قيد الاختبار (Onboarding)" | "غير مفعل";
  totalInvoicesClearedToday: number;
  cryptographicValidationRate: number; // e.g. 100%
  vatCertificateStatus: "شهادة سارية" | "مستحقات معلقة";
  zakatDeclarationStatus: "مقر ومسدد" | "قيد المراجعة";
  qrHashCompliance: boolean;
  lastIntegrationPing: string;
}

// ---------------- DATASETS ----------------

export const SAUDI_GOVERNMENT_CONNECTORS: SaudiGovernmentConnector[] = [
  {
    id: "CONN-NSSO",
    code: "NSSO",
    nameAr: "النفاذ الوطني الموحد (نفاذ - NSSO)",
    nameEn: "National Single Sign-On (Nafath)",
    authorityAr: "مركز المعلومات الوطني - سدايا",
    descriptionAr: "المصادقة الرقمية الحيوية عبر تطبيق نفاذ والتحقق من الهوية الوطنية والمقيمين بدون كلمات مرور.",
    apiEndpoint: "https://api.nafath.gov.sa/v1/auth/request",
    protocol: "OAuth2 / SAML 2.0",
    status: "متصل ولحظي (Active)",
    latencyMs: 142,
    uptimePercentage: 99.98,
    lastSyncTimestamp: "لحظي (Real-time)",
    totalCallsToday: 1840,
    badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30"
  },
  {
    id: "CONN-ABSHER",
    code: "ABSHER",
    nameAr: "منصة أبشر أعمال (Absher Business API)",
    nameEn: "Absher Business API",
    authorityAr: "وزارة الداخلية - الأحوال المدنية والجوازات",
    descriptionAr: "التحقق من المفوضين القانونيين، الوكالات التجارية، وصلاحيات التوقيع للمنشآت والشركات.",
    apiEndpoint: "https://business.absher.sa/api/v2/verify-delegation",
    protocol: "RESTful API / JSON",
    status: "متصل ولحظي (Active)",
    latencyMs: 185,
    uptimePercentage: 99.94,
    lastSyncTimestamp: "منذ 4 دقائق",
    totalCallsToday: 950,
    badgeColor: "bg-teal-500/15 text-teal-600 border-teal-500/30"
  },
  {
    id: "CONN-QIWA",
    code: "QIWA",
    nameAr: "منصة قوى (Qiwa Workforce Platform)",
    nameEn: "Qiwa Platform",
    authorityAr: "وزارة الموارد البشرية والتنمية الاجتماعية",
    descriptionAr: "سحب بيانات القوى العاملة، نسب التوطين ونطاقات، توثيق العقود الرقمية ومؤشرات حماية الأجور.",
    apiEndpoint: "https://api.qiwa.sa/v1/enterprises/workforce",
    protocol: "RESTful API / JSON",
    status: "متصل ولحظي (Active)",
    latencyMs: 210,
    uptimePercentage: 99.85,
    lastSyncTimestamp: "اليوم 06:00 ص",
    totalCallsToday: 420,
    badgeColor: "bg-sky-500/15 text-sky-600 border-sky-500/30"
  },
  {
    id: "CONN-GASTAT",
    code: "GASTAT",
    nameAr: "منصة الهيئة العامة للإحصاء (GASTAT)",
    nameEn: "GASTAT Economic Platform",
    authorityAr: "الهيئة العامة للإحصاء",
    descriptionAr: "التغذية اللحظية بالمؤشرات الاقتصادية، معدلات التضخم، ونمو الأنشطة غير النفطية لتغذية نماذج التدقيق.",
    apiEndpoint: "https://api.stats.gov.sa/v1/economic-indicators",
    protocol: "RESTful API / JSON",
    status: "متصل ولحظي (Active)",
    latencyMs: 95,
    uptimePercentage: 99.99,
    lastSyncTimestamp: "اليوم 01:00 ص",
    totalCallsToday: 630,
    badgeColor: "bg-amber-500/15 text-amber-600 border-amber-500/30"
  },
  {
    id: "CONN-DGA",
    code: "DGA",
    nameAr: "هيئة الحكومة الرقمية (DGA Hub)",
    nameEn: "Digital Government Authority APIs",
    authorityAr: "هيئة الحكومة الرقمية",
    descriptionAr: "الربط مع قناة التكامل الحكومي (GSB)، مؤشر قياس للتحول الرقمي، ومطابقة معايير المنصات الرقمية.",
    apiEndpoint: "https://gsb.gov.sa/api/v3/digital-services",
    protocol: "GSB (Government Service Bus)",
    status: "متصل ولحظي (Active)",
    latencyMs: 160,
    uptimePercentage: 99.92,
    lastSyncTimestamp: "منذ 15 دقيقة",
    totalCallsToday: 1120,
    badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30"
  },
  {
    id: "CONN-MOC",
    code: "MOC_WATHQ",
    nameAr: "وزارة التجارة - منصة واثق (Wathq APIs)",
    nameEn: "Ministry of Commerce Wathq APIs",
    authorityAr: "وزارة التجارة",
    descriptionAr: "التحقق اللحظي من السجلات التجارية، أعضاء مجالس الإدارة، الصلاحيات، والتراخيص التجارية المعتمدة.",
    apiEndpoint: "https://api.wathq.sa/v2/commercial-registration",
    protocol: "RESTful API / JSON",
    status: "متصل ولحظي (Active)",
    latencyMs: 130,
    uptimePercentage: 99.96,
    lastSyncTimestamp: "منذ دقيقتين",
    totalCallsToday: 2450,
    badgeColor: "bg-purple-500/15 text-purple-600 border-purple-500/30"
  },
  {
    id: "CONN-ZATCA",
    code: "ZATCA",
    nameAr: "هيئة الزكاة والضريبة والجمارك (ZATCA Fatoora)",
    nameEn: "ZATCA Fatoora & Tax APIs",
    authorityAr: "هيئة الزكاة والضريبة والجمارك",
    descriptionAr: "التحقق من الفوترة الإلكترونية المرحلة الثانية، الاعتماد اللحظي، الشهادات الضريبية، وحالة الزكاة.",
    apiEndpoint: "https://gw-fatoora.zatca.gov.sa/e-invoicing/core",
    protocol: "Mutual TLS (mTLS)",
    status: "متصل ولحظي (Active)",
    latencyMs: 115,
    uptimePercentage: 99.99,
    lastSyncTimestamp: "لحظي (Real-time)",
    totalCallsToday: 3890,
    badgeColor: "bg-rose-500/15 text-rose-600 border-rose-500/30"
  }
];

export const MOCK_QIWA_WORKFORCE_DATA: QiwaWorkforceData = {
  crNumber: "1010894521",
  establishmentNameAr: "شركة آفاق التدقيق والاستشارات الرقمية",
  economicActivity: "الأنشطة المهنية والعلمية والتقنية والاستشارات الإدارية",
  totalEmployees: 240,
  saudiEmployees: 156,
  expatEmployees: 84,
  saudizationRate: 65.0,
  nitaqatTier: "نطاق بلاتيني",
  digitallyDocumentedContractsRate: 98.8,
  wageProtectionComplianceScore: 100,
  femaleEmployeesCount: 78,
  averageWageSaudiSar: 14500,
  lastSyncDate: "2026-09-06"
};

export const MOCK_DGA_DATA: DgaGovernmentData = {
  entityId: "DGA-ENT-2026",
  entityNameAr: "منظومة التدقيق الداخلي والحوكمة المؤسسية",
  gsbConnectionStatus: "متصل عبر قناة التكامل الحكومي GSB",
  qiyasIndexScore: 91.4,
  digitalIdentityReadiness: "ممتثل بالكامل",
  openDataComplianceScore: 94.0,
  sharedServicesIntegrated: [
    "بوابة النفاذ الوطني الموحد (نفاذ)",
    "قناة التكامل الحكومي (GSB)",
    "بوابة اعتماد للخدمات المالية",
    "منصة بلدي للموافقات البلدية",
    "بوابة سدايا للبيانات الوطنية"
  ],
  lastAuditDate: "2026-08-15"
};

export const MOCK_WATHQ_COMPANY_PROFILE: WathqCompanyProfile = {
  crNumber: "1010894521",
  companyNameAr: "شركة آفاق التدقيق والاستشارات الرقمية (مقفلة)",
  companyNameEn: "Afaq Digital Audit & Consulting Co.",
  legalTypeAr: "شركة مساهمة مقفلة",
  crStatus: "ساري",
  issueDateHijri: "1440/04/12",
  expiryDateHijri: "1450/04/11",
  capitalSar: 15000000,
  headOfficeCity: "الرياض",
  authorizedSignatories: [
    {
      nameAr: "د. عمر إبراهيم الصالح",
      roleAr: "رئيس مجلس الإدارة",
      powersAr: "كافة الصلاحيات الإدارية والمالية وتمثيل الشركة أمام الجهات القضائية والحكومية."
    },
    {
      nameAr: "أ. سارة عبدالعزيز القحطاني",
      roleAr: "الرئيس التنفيذي للتدقيق (CAE)",
      powersAr: "إدارة منظومة التدقيق الداخلي ورفع التقارير المباشرة للجنة المراجعة ومجلس الإدارة."
    },
    {
      nameAr: "أ. أحمد محمد الشريف",
      roleAr: "المدير المالي التنفيذي (CFO)",
      powersAr: "إدارة الحسابات البنكية، سداد الالتزامات الزكوية والضريبية وإبرام عقود التوريد."
    }
  ],
  mainActivities: [
    "تقديم خدمات التدقيق والمراجعة الداخلية",
    "استشارات الحوكمة والمخاطر والالتزام (GRC)",
    "تطوير البرمجيات والمنصات الذكية وأنظمة الذكاء الاصطناعي",
    "دراسات الجدوى والاستشارات المالية والإدارية"
  ],
  chamberOfCommerceNumber: "COC-RYD-884920"
};

export const MOCK_ZATCA_INTEGRATION_DATA: ZatcaIntegrationData = {
  tinNumber: "300892415000003",
  companyNameAr: "شركة آفاق التدقيق والاستشارات الرقمية",
  fatooraPhase2Status: "معتمد ومربوط لحظياً (Live Clearance)",
  totalInvoicesClearedToday: 142,
  cryptographicValidationRate: 100,
  vatCertificateStatus: "شهادة سارية",
  zakatDeclarationStatus: "مقر ومسدد",
  qrHashCompliance: true,
  lastIntegrationPing: "منذ 12 ثانية"
};

// ---------------- LIVE SIMULATION HELPERS ----------------

/**
 * Initiates an NSSO Nafath authentication session
 */
export function initiateNafathAuthSession(nationalId: string): NafathAuthSession {
  const randomCode = Math.floor(Math.random() * 89) + 10; // e.g. 42
  const transId = `NFTH-${Date.now()}-${Math.floor(Math.random() * 900) + 100}`;

  return {
    transId,
    nationalId,
    randomCode,
    status: "waiting_approval",
    createdAt: new Date().toISOString(),
    expiresInSeconds: 120,
    userProfile: {
      nationalId,
      fullNameAr: "عبدالله بن فهد المنصور",
      fullNameEn: "Abdullah Fahad Al-Mansour",
      dobHijri: "1412/08/14",
      gender: "ذكر",
      idExpirationDate: "1452/01/01",
      digitalIdVerified: true
    }
  };
}

/**
 * Simulates Absher Business verification of an auditor / executive
 */
export function verifyAbsherBusinessDelegation(
  nationalId: string,
  crNumber: string
): AbsherBusinessVerification {
  return {
    nationalId,
    crNumber,
    establishmentNameAr: "شركة آفاق التدقيق والاستشارات الرقمية",
    authorizedRole: "رئيس لجنة المراجعة والمفوض النظامي",
    powerOfAttorneyNumber: `POA-${Math.floor(Math.random() * 900000) + 100000}`,
    authorizationStatus: "ساري وموثق",
    expiryDate: "1449/12/30",
    verifiedAt: new Date().toISOString()
  };
}
