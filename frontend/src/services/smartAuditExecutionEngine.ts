// src/services/smartAuditExecutionEngine.ts
// Patent-Grade Smart Audit Execution Engine: Automated 5C Workpapers, Evidence Vault, AI Testing, Voice-to-Text & Saudi Smart Checklists

export interface WorkpaperSignOff {
  level: 1 | 2 | 3;
  roleNameAr: "إعداد المدقق (Senior Auditor)" | "مراجعة المشرف (Audit Manager)" | "اعتماد وقفل الإدارة (CAE Approval)";
  assigneeName: string;
  status: "معتمد وموقع" | "قيد المراجعة" | "في انتظار الإجراء";
  timestamp?: string;
  signatureDigest?: string;
  notes?: string;
}

export interface EvidenceQualityPillars {
  sufficient: number; // 0-100% كفاية الأدلة (Sufficient)
  reliable: number;   // 0-100% موثوقية المصدر (Reliable)
  relevant: number;   // 0-100% وثاقة الصلة بالهدف (Relevant)
  useful: number;     // 0-100% الفائدة والقيمة المضافة (Useful)
  overallGrade: "ممتاز (AAA)" | "جيد جداً (AA)" | "مقبول (A)" | "يحتاج تدعيم";
}

export interface Workpaper5C {
  id: string;
  code: string; // e.g. WP-2026-004
  title: string;
  auditMissionId: string;
  auditMissionTitle: string;
  department: string;
  preparedBy: string;
  reviewedBy: string;
  datePrepared: string;
  status: "معتمد" | "قيد المراجعة" | "مسودة";
  objective: string;
  scope: string;
  // The 5C Formula (IIA Standard)
  criteria: string; // 1. المعيار
  condition: string; // 2. الواقع الفعلي
  cause: string; // 3. السبب الجذري
  consequence: string; // 4. الأثر والمخاطر
  correctiveAction: string; // 5. التوصية التصحيحية
  financialExposureSAR: number;
  riskRating: "حرج" | "مرتفع" | "متوسط" | "منخفض";
  evidenceIds: string[];
  saudiStandardRef: string;
  // Professional Governance & Quality Additions (GIAS Standard 14.1 & 14.4)
  signOffTrail?: WorkpaperSignOff[];
  evidenceQuality?: EvidenceQualityPillars;
  isLocked?: boolean;
  lockTimestamp?: string;
  promotedToFinding?: boolean;
}

export interface DigitalEvidenceItem {
  id: string;
  title: string;
  fileName: string;
  fileType: "PDF" | "CSV" | "JSON" | "XML" | "IMAGE";
  fileSizeBytes: number;
  sha256Hash: string;
  collectedAt: string;
  sourceSystem: "ZATCA Fatoora" | "ERP SAP/Oracle" | "SAMA Bank Statement" | "Etimad Portal" | "GOSI" | "Manual Upload";
  verifiedIntegrity: boolean;
  collectedBy: string;
  workpaperCode: string;
  notes: string;
  qualityPillars?: EvidenceQualityPillars;
}

export interface SamplingCalculationResult {
  populationCount: number;
  totalPopulationValueSAR: number;
  confidenceLevel: number; // e.g. 95%
  tolerableMisstatementSAR: number;
  recommendedSampleSize: number;
  samplingIntervalSAR: number;
  highValueItemsCount: number;
  highValueThresholdSAR: number;
  samplingMethod: "Monetary Unit Sampling (MUS)" | "Stratified Random Sampling" | "100% Comprehensive Scan";
  methodologyNote: string;
}

export interface SaudiRegulatoryChecklistItem {
  id: string;
  regulator: "CMA" | "ZATCA" | "SDAIA_PDPL" | "EXPRO" | "NAZAHA" | "SOCPA";
  regulationNameAr: string;
  clauseReference: string;
  requirementAr: string;
  mandatoryEvidence: string;
  complianceStatus: "ممتثل بالكامل" | "ممتثل جزئياً" | "غير ممتثل" | "غير منطبق";
  auditorNotes: string;
  penaltyRiskSummary: string;
}

// ---------------------------------------------------------------------------
// 1. DEFAULT 5C WORKPAPERS DATASET
// ---------------------------------------------------------------------------
export const DEFAULT_WORKPAPERS: Workpaper5C[] = [
  {
    id: "WP-001",
    code: "WP-2026-001",
    title: "فحص الامتثال لضوابط الفوترة الإلكترونية المرحلة الثانية (زاتكا)",
    auditMissionId: "AUD-2026-TAX",
    auditMissionTitle: "تدقيق النظم المالية والضريبية",
    department: "المالية والضرائب",
    preparedBy: "أحمد الشريف، CIA",
    reviewedBy: "د. عمر الصالح، SOCPA",
    datePrepared: "2026-03-01",
    status: "معتمد",
    objective: "التحقق من سلامة الربط اللحظي وتوليد رمز الاستجابة السريعة المشفر للفواتير الضريبية.",
    scope: "فحص كافة الفواتير المصدرة من نظام ERP خلال الربع الأول لعام 2026 (12,450 فاتورة).",
    criteria: "لائحة الفوترة الإلكترونية الصادرة عن هيئة الزكاة والضريبة والجمارك (المرحلة الثانية - الربط والتكامل).",
    condition: "تبين وجود 38 فاتورة ضريبية تم تصديرها بدون ختم التشفير المشفر (Cryptographic Stamp) بسبب انقطاع خدمة الربط الشبكي.",
    cause: "عدم تفعيل بروتوكول إعادة الإرسال الآلي (Auto-Retry Queue) في بوابة الربط مع منصة فاتورة.",
    consequence: "تعرض المنشأة لغرامات مالية بموجب المادة 53 من نظام ضريبة القيمة المضافة وتعليق تسوية المستحقات.",
    correctiveAction: "تحديث برمجيات وسيط الربط (Middleware) لفرض قائمة انتظار مشفرة وتنبيه فوري لمدير الضرائب عند أي فشل إرسال.",
    financialExposureSAR: 150000,
    riskRating: "مرتفع",
    evidenceIds: ["EVD-ZATCA-01", "EVD-ERP-02"],
    saudiStandardRef: "لائحة الفوترة الإلكترونية زاتكا المادة 7",
    isLocked: true,
    lockTimestamp: "2026-03-03 09:00:22 GMT+3",
    promotedToFinding: true,
    evidenceQuality: {
      sufficient: 95,
      reliable: 98,
      relevant: 100,
      useful: 92,
      overallGrade: "ممتاز (AAA)"
    },
    signOffTrail: [
      {
        level: 1,
        roleNameAr: "إعداد المدقق (Senior Auditor)",
        assigneeName: "أحمد الشريف، CIA",
        status: "معتمد وموقع",
        timestamp: "2026-03-01 10:15",
        signatureDigest: "SIG-AS-8f4b2b3a9c7d",
        notes: "تم استكمال فحص العينة بالكامل وتوثيق الواقع الفعلي مقابل المعيار."
      },
      {
        level: 2,
        roleNameAr: "مراجعة المشرف (Audit Manager)",
        assigneeName: "د. عمر الصالح، SOCPA",
        status: "معتمد وموقع",
        timestamp: "2026-03-02 14:30",
        signatureDigest: "SIG-OS-1a2b3c4d5e6f",
        notes: "تمت مراجعة كفاية وموثوقية أدلة زاتكا وصحة احتساب الأثر المالي."
      },
      {
        level: 3,
        roleNameAr: "اعتماد وقفل الإدارة (CAE Approval)",
        assigneeName: "رئيس التدقيق الداخلي (CAE)",
        status: "معتمد وموقع",
        timestamp: "2026-03-03 09:00",
        signatureDigest: "LOCK-CAE-9a8b7c6d5e4f",
        notes: "تم إقفال ورقة العمل وقفل التعديل بختم رقمي رسمي وفق المعيار 14.4."
      }
    ]
  },
  {
    id: "WP-002",
    code: "WP-2026-002",
    title: "مراجعة إجراءات حفظ ومعالجة البيانات الشخصية للموظفين والعملاء",
    auditMissionId: "AUD-2026-IT",
    auditMissionTitle: "تدقيق الأمن السيبراني وخصوصية البيانات",
    department: "تقنية المعلومات والموارد البشرية",
    preparedBy: "سارة القحطاني، CISA",
    reviewedBy: "د. عمر الصالح، SOCPA",
    datePrepared: "2026-03-04",
    status: "قيد المراجعة",
    objective: "التحقق من تطبيق متطلبات نظام حماية البيانات الشخصية السعودي (PDPL).",
    scope: "فحص قواعد بيانات أنظمة الموارد البشرية ومنصة التوظيف وسجلات الدخول.",
    criteria: "المرسوم الملكي رقم (م/19) لنظام حماية البيانات الشخصية ولوائحه التنفيذية الصادرة عن سدايا.",
    condition: "يتم تخزين نسخ احتياطية لبيانات الهويات الوطنية وأرقام الحسابات البنكية للمرشحين دون تشفير في خوادم التطوير.",
    cause: "غياب سياسة واضحة لتقنيات إخفاء الهوية وتشفير البيانات في بيئات الاختبار والتطوير (Data Masking).",
    consequence: "احتمالية تسريب بيانات شخصية حساسة والتعرض لعقوبات نظام PDPL الجنائية والغرامات المالية.",
    correctiveAction: "تطبيق التشفير الشامل AES-256 على كافة بيئات التطوير وعزل البيانات الشخصية وتعيين DPO معتمد.",
    financialExposureSAR: 500000,
    riskRating: "حرج",
    evidenceIds: ["EVD-PDPL-01"],
    saudiStandardRef: "نظام حماية البيانات الشخصية السعودي المادة 19",
    isLocked: false,
    promotedToFinding: false,
    evidenceQuality: {
      sufficient: 90,
      reliable: 95,
      relevant: 95,
      useful: 88,
      overallGrade: "جيد جداً (AA)"
    },
    signOffTrail: [
      {
        level: 1,
        roleNameAr: "إعداد المدقق (Senior Auditor)",
        assigneeName: "سارة القحطاني، CISA",
        status: "معتمد وموقع",
        timestamp: "2026-03-04 15:45",
        signatureDigest: "SIG-SQ-4b3c2d1e0f9a",
        notes: "تم توثيق اختبار بيئات التطوير وسجلات الصلاحيات بنجاح."
      },
      {
        level: 2,
        roleNameAr: "مراجعة المشرف (Audit Manager)",
        assigneeName: "د. عمر الصالح، SOCPA",
        status: "قيد المراجعة",
        notes: "جارٍ التحقق من تطابق الأثر المالي مع الغرامات القصوى لنظام PDPL."
      },
      {
        level: 3,
        roleNameAr: "اعتماد وقفل الإدارة (CAE Approval)",
        assigneeName: "رئيس التدقيق الداخلي (CAE)",
        status: "في انتظار الإجراء"
      }
    ]
  }
];

// ---------------------------------------------------------------------------
// 2. REAL-TIME DIGITAL EVIDENCE VAULT DATASET
// ---------------------------------------------------------------------------
export const DEFAULT_EVIDENCE_ITEMS: DigitalEvidenceItem[] = [
  {
    id: "EVD-ZATCA-01",
    title: "تقرير مطابقة فواتير منصة زاتكا Fatoora XML",
    fileName: "zatca_reconciliation_batch_2026q1.xml",
    fileType: "XML",
    fileSizeBytes: 420850,
    sha256Hash: "8f4b2b3a9c7d1e5f8a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f",
    collectedAt: "2026-03-01 09:30:15",
    sourceSystem: "ZATCA Fatoora",
    verifiedIntegrity: true,
    collectedBy: "أحمد الشريف، CIA",
    workpaperCode: "WP-2026-001",
    notes: "تم سحب السجلات لحظياً عبر واجهة برمجة التطبيقات API ومطابقة البصمة الرقمية.",
    qualityPillars: {
      sufficient: 95,
      reliable: 99,
      relevant: 100,
      useful: 94,
      overallGrade: "ممتاز (AAA)"
    }
  },
  {
    id: "EVD-ERP-02",
    title: "مستخرج سجل حركات أوامر الدفع والتحويلات البنكية",
    fileName: "erp_banking_disbursements_log.csv",
    fileType: "CSV",
    fileSizeBytes: 1854200,
    sha256Hash: "1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
    collectedAt: "2026-03-01 11:15:00",
    sourceSystem: "ERP SAP/Oracle",
    verifiedIntegrity: true,
    collectedBy: "أحمد الشريف، CIA",
    workpaperCode: "WP-2026-001",
    notes: "ملف مشفر يحتوي على كافة التحويلات البنكية الصادرة مطابقة مع كشوفات SAMA.",
    qualityPillars: {
      sufficient: 92,
      reliable: 97,
      relevant: 95,
      useful: 90,
      overallGrade: "ممتاز (AAA)"
    }
  },
  {
    id: "EVD-PDPL-01",
    title: "تقرير فحص صلاحيات الوصول لقواعد بيانات الموارد البشرية",
    fileName: "hr_database_access_control_audit.pdf",
    fileType: "PDF",
    fileSizeBytes: 954000,
    sha256Hash: "9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b",
    collectedAt: "2026-03-04 14:20:45",
    sourceSystem: "ERP SAP/Oracle",
    verifiedIntegrity: true,
    collectedBy: "سارة القحطاني، CISA",
    workpaperCode: "WP-2026-002",
    notes: "سجل الوصول يوضح دخول مستخدمين غير مصرح لهم إلى جدول الهويات الشخصية.",
    qualityPillars: {
      sufficient: 88,
      reliable: 92,
      relevant: 96,
      useful: 85,
      overallGrade: "جيد جداً (AA)"
    }
  }
];

// ---------------------------------------------------------------------------
// 3. SAUDI REGULATORY SMART CHECKLISTS BANK
// ---------------------------------------------------------------------------
export const SAUDI_REGULATORY_CHECKLISTS: SaudiRegulatoryChecklistItem[] = [
  {
    id: "CHK-CMA-01",
    regulator: "CMA",
    regulationNameAr: "لائحة حوكمة الشركات هيئة السوق المالية",
    clauseReference: "المادة (54) - ميثاق واستقلالية التدقيق الداخلي",
    requirementAr: "وجوب تبعية إدارة التدقيق الداخلي للجنة المراجعة ورفع تقاريرها مباشرة للجنة دون أي وصاية تنفيذية.",
    mandatoryEvidence: "ميثاق التدقيق الداخلي المعتمد من مجلس الإدارة + محاضر اجتماعات لجنة المراجعة الدورية.",
    complianceStatus: "ممتثل بالكامل",
    auditorNotes: "تم التحقق من اعتماد الميثاق في اجتماع مجلس الإدارة رقم (4) لعام 2025.",
    penaltyRiskSummary: "مخالفة قواعد التسجيل والإدراج وغرامات تصل إلى 5 ملايين ريال."
  },
  {
    id: "CHK-ZATCA-01",
    regulator: "ZATCA",
    regulationNameAr: "لائحة الفوترة الإلكترونية المرحلة الثانية (فاتورة)",
    clauseReference: "المادة (4) - المتطلبات التقنية للربط المشفر وتوليد QR",
    requirementAr: "إلزامية إصدار الفواتير بصيغة XML/PDF A-3 مع ختم التشفير ورمز الاستجابة السريعة متوافقاً مع مواصفات زاتكا.",
    mandatoryEvidence: "شهادات الامتثال الرقمية (CSID) وسجلات التحقق اللحظي عبر بوابة فاتورة.",
    complianceStatus: "ممتثل جزئياً",
    auditorNotes: "يوجد انقطاع متقطع في فواتير أحد الفروع الفرعية جارٍ معالجته.",
    penaltyRiskSummary: "غرامات مالية تبدأ من 10,000 ريال وتتصاعد بحسب تكرار المخالفة وإغلاق المنشأة."
  },
  {
    id: "CHK-PDPL-01",
    regulator: "SDAIA_PDPL",
    regulationNameAr: "نظام حماية البيانات الشخصية (المرسوم الملكي م/19)",
    clauseReference: "المادة (24) - إشعار جهة الرقابة بحوادث التسريب خلال 72 ساعة",
    requirementAr: "وضع آلية موثقة ومعتمدة للتعامل مع أي حادث أمني يمس البيانات الشخصية وإشعار سدايا خلال 72 ساعة.",
    mandatoryEvidence: "سياسة الاستجابة للحوادث السيبرانية المعتمدة + سجل البلاغات والتجارب الوهمية.",
    complianceStatus: "ممتثل بالكامل",
    auditorNotes: "تم إجراء تجربة محاكاة ناجحة في الربع الرابع 2025 وتم اعتماد النموذج القياسي.",
    penaltyRiskSummary: "عقوبات بالسجن وغرامات تصل إلى 3 ملايين ريال."
  },
  {
    id: "CHK-EXPRO-01",
    regulator: "EXPRO",
    regulationNameAr: "معايير هيئة كفاءة الإنفاق والمشروعات الحكومية",
    clauseReference: "المعيار (3.2) - دراسات الجدوى والقيمة مقابل التكلفة (VFM)",
    requirementAr: "إلزامية توفر دراسة جدوى اقتصادية مفصلة ومقارنة عروض الأسعار لكافة المشاريع التي تتجاوز قيمتها 5 ملايين ريال.",
    mandatoryEvidence: "نماذج إكسبرو المعتمدة لدراسة القيمة مقابل التكلفة والموافقات المالية المسبقة.",
    complianceStatus: "ممتثل بالكامل",
    auditorNotes: "كافة المشاريع الرأسمالية مفحوصة ومطابقة لسقف الميزانية التقديرية.",
    penaltyRiskSummary: "إيقاف صرف المستخلصات وتجميد الاعتمادات المالية من وزارة المالية."
  },
  {
    id: "CHK-NAZAHA-01",
    regulator: "NAZAHA",
    regulationNameAr: "الاستراتيجية الوطنية لحماية النزاهة ومكافحة الفساد",
    clauseReference: "البند (6) - حماية المبلغين وفصل الصلاحيات (SOD)",
    requirementAr: "توفير قناة سرية مشفرة لرفع بلاغات التجاوزات المالية والإدارية وحظر التواطؤ في المشتريات.",
    mandatoryEvidence: "سجل البلاغات المشفر في البوابة + مصفوفة فصل الصلاحيات لنظام ERP.",
    complianceStatus: "ممتثل بالكامل",
    auditorNotes: "القناة مفعلة وترتبط مباشرة مع رئيس لجنة المراجعة.",
    penaltyRiskSummary: "المساءلة الجنائية والإحالة لهيئة الرقابة ومكافحة الفساد."
  }
];

// ---------------------------------------------------------------------------
// 4. SAMPLING & AI TESTING PROCEDURES ENGINE
// ---------------------------------------------------------------------------

/**
 * Patent-Grade Monetary Unit Sampling (MUS) & Statistical Calculator
 */
export function calculateAuditSampling(params: {
  populationCount: number;
  totalPopulationValueSAR: number;
  confidenceLevel: 90 | 95 | 99;
  tolerableMisstatementPercent: number; // e.g. 5%
}): SamplingCalculationResult {
  const tolerableSAR = Math.round(params.totalPopulationValueSAR * (params.tolerableMisstatementPercent / 100));
  
  // Confidence factor (IIA / AICPA standards)
  const confidenceFactor = params.confidenceLevel === 99 ? 4.61 : params.confidenceLevel === 95 ? 3.00 : 2.31;
  
  const samplingInterval = Math.round(tolerableSAR / confidenceFactor);
  const sampleSize = Math.min(params.populationCount, Math.max(15, Math.round(params.totalPopulationValueSAR / (samplingInterval || 1))));
  const highValueThreshold = samplingInterval;
  const highValueCount = Math.round(params.populationCount * 0.05); // Estimated high value outliers

  let method: "Monetary Unit Sampling (MUS)" | "Stratified Random Sampling" | "100% Comprehensive Scan" = "Monetary Unit Sampling (MUS)";
  if (params.populationCount <= 50) {
    method = "100% Comprehensive Scan";
  }

  return {
    populationCount: params.populationCount,
    totalPopulationValueSAR: params.totalPopulationValueSAR,
    confidenceLevel: params.confidenceLevel,
    tolerableMisstatementSAR: tolerableSAR,
    recommendedSampleSize: method === "100% Comprehensive Scan" ? params.populationCount : sampleSize,
    samplingIntervalSAR: samplingInterval,
    highValueItemsCount: highValueCount,
    highValueThresholdSAR: highValueThreshold,
    samplingMethod: method,
    methodologyNote: `تم حساب العينة وفق معايير IIA بنسبة ثقة ${params.confidenceLevel}% مع اختبار 100% للبنود التي تتجاوز ${highValueThreshold.toLocaleString()} ريال.`
  };
}

// ---------------------------------------------------------------------------
// 5. VOICE-TO-TEXT DICTATION & FINDING SYNTHESIS (ARABIC FIRST)
// ---------------------------------------------------------------------------

/**
 * Patent-Grade Voice Transcription & Finding Structurer
 * Translates spoken Arabic dictation into structured 5C audit observations
 */
export function synthesizeVoiceDictationToFinding(spokenArabicText: string): {
  structuredTitle: string;
  synthesizedCondition: string;
  inferredCause: string;
  inferredConsequence: string;
  suggestedRecommendation: string;
  detectedKeywords: string[];
  suggestedRiskLevel: "حرج" | "مرتفع" | "متوسط" | "منخفض";
} {
  const text = spokenArabicText.trim();
  const keywords: string[] = [];

  if (text.includes("مشتريات") || text.includes("شراء") || text.includes("تجزئة")) keywords.push("المشتريات والعقود");
  if (text.includes("صرف") || text.includes("تحويل") || text.includes("بنك") || text.includes("مطابقة")) keywords.push("العمليات البنكية والسيولة");
  if (text.includes("زاتكا") || text.includes("فاتورة") || text.includes("ضريبة")) keywords.push("الامتثال الضريبي ZATCA");
  if (text.includes("بيانات") || text.includes("خصوصية") || text.includes("سدايا")) keywords.push("حماية البيانات PDPL");
  if (text.includes("صلاحيات") || text.includes("اعتماد") || text.includes("توقيع")) keywords.push("فصل الصلاحيات والحوكمة");

  let suggestedRiskLevel: "حرج" | "مرتفع" | "متوسط" | "منخفض" = "متوسط";
  if (text.includes("احتيال") || text.includes("تلاعب") || text.includes("تسريب") || text.includes("بدون موافقة")) {
    suggestedRiskLevel = "حرج";
  } else if (text.includes("تأخر") || text.includes("نقص") || text.includes("فروقات") || text.includes("تجاوز")) {
    suggestedRiskLevel = "مرتفع";
  }

  return {
    structuredTitle: `ملاحظة رقابية مستخلصة: ${keywords.join(" • ") || "فحص العمليات التشغيلية"}`,
    synthesizedCondition: `بناءً على التوثيق الميداني الصوتي: "${text}"، لوحظ عدم الالتزام التام بالإجراءات القياسية المعتمدة.`,
    inferredCause: "ضعف آليات الرقابة الوقائية الآلية وغياب المراجعة الدورية المزدوجة من المستوى الإشرافي.",
    inferredConsequence: `تعرض المنشأة لمخاطر تشغيلية ونظامية مع احتمالية وقوع خسائر مالية (${suggestedRiskLevel === "حرج" ? "عالية الخطورة" : "متوسطة التأثير"}).`,
    suggestedRecommendation: "تحديث مصفوفة الصلاحيات فورياً وإلزام التوقيع الإلكتروني وتفعيل ضوابط المراقبة اللحظية في نظام ERP.",
    detectedKeywords: keywords.length > 0 ? keywords : ["تدقيق عام", "رقابة داخلية"],
    suggestedRiskLevel
  };
}
