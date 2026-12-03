// frontend/src/lib/clientDiagnosticEngine.ts
// =========================================================================
// محرك التحليل والتشخيص الذكي لطلبات عملاء منصة خُطى للاستشارات
// - يدعم العربية الفصحى واللهجات (الخليجية / المصرية / الشامية)
// - يحافظ على بيانات العميل الأصلية دون أي تحريف أو اختلاق
// - يربط المشكلات بخدمات خُطى الفعلية (16 خدمة + 11 وحدة تقنية)
// - يفصل بوضوح بين: بيانات العميل / الفرضيات التحليلية / ملاحظات الإدارة
// =========================================================================

import { ALL_CONSULTING_SERVICES } from "@/data/consultingServicesDirectoryData";
import { IT_CONSULTING_UNITS } from "@/data/itServicesDirectoryData";
import { CLIENT_PROBLEM_SCENARIOS } from "@/data/clientProblemSolverData";
import {
  DIAGNOSTIC_DOMAIN_META,
  DEFAULT_PRIORITY_SCORING_WEIGHTS,
  type CrmLead,
  type DiagnosticDomainId,
  type FollowUpPriorityLevel,
  type PriorityScoringWeights
} from "@/data/khutaAdminCrmStore";
import { deriveSilentInterests } from "@/lib/clientJourneyTracker";

export type DiagnosticSeverity = "مرتفع" | "متوسط" | "منخفض" | "غير محدد";

export interface SelectedProblemSummaryItem {
  id: string;
  title: string;
  domainId: DiagnosticDomainId;
  domainLabel: string;
  originalDescription: string;
  source: "selected_problem" | "requested_service" | "auto_prefix";
  importance: string;
}

export interface ExtractedManualProblem {
  id: string;
  originalClause: string;
  detectedDomainId: DiagnosticDomainId;
  effectiveDomainId: DiagnosticDomainId;
  effectiveDomainLabel: string;
  isOverriddenByAdmin: boolean;
  isNewUnlisted: boolean;
  matchedScenarioTitle?: string;
  relatedSelectedTitles: string[];
  clarificationQuestions: string[];
  confidenceLabel: "عالي" | "متوسط" | "مراجعة يدوية";
}

export interface CorrelatedProblemGroup {
  id: string;
  title: string;
  involvedProblems: string[];
  explanation: string;
  recommendedActionAxis: string;
}

export interface PossibleCauseHypothesis {
  problem: string;
  hypotheses: string[];
  verificationNote: string;
}

export interface ImpactAssessmentRow {
  dimension:
    | "الربحية"
    | "التدفقات النقدية"
    | "كفاءة التشغيل"
    | "الرقابة الداخلية"
    | "اتخاذ القرارات"
    | "الاستدامة المؤسسية";
  level: DiagnosticSeverity;
  rationale: string;
}

export interface DiagnosticRiskItem {
  id: string;
  category:
    | "مخاطر مالية"
    | "مخاطر تشغيلية"
    | "مخاطر إدارية"
    | "مخاطر حوكمة والتزام"
    | "مخاطر تقنية ومعلومات"
    | "مخاطر استراتيجية";
  domainId: DiagnosticDomainId;
  priority: "مرتفع" | "متوسط" | "منخفض" | "غير محدد لعدم كفاية البيانات";
  reason: string;
  linkedProblems: string[];
  disclaimer: string;
}

export interface ServiceRecommendationRow {
  id: string;
  problem: string;
  serviceId: string;
  serviceTitle: string;
  serviceTrack: string;
  goal: string;
  priority: "مرتفعة" | "متوسطة" | "منخفضة";
  isNewServiceSuggestion: boolean;
  decisionStatus?: "accepted" | "rejected" | "pending";
}

export interface PreCallPreparationDossier {
  quickSummary: string;
  topThreeIssues: string[];
  discoveryQuestions: string[];
  documentsToRequest: string[];
  servicesToPresent: string[];
  silentInterestServices: string[];
  estimatorHighlights: string[];
  doNotAssumeList: string[];
  preliminaryScopeOutline: string;
}

export interface DomainDistributionItem {
  domainId: DiagnosticDomainId;
  label: string;
  shortLabel: string;
  selectedCount: number;
  manualCount: number;
  totalCount: number;
  color: string;
}

export interface PriorityBreakdownItem {
  label: string;
  weight: number;
  earned: number;
  reason: string;
}

export interface ClientDiagnosticAnalysis {
  generatedAt: string;
  engineVersion: string;
  rawManualText: string;
  rawAutoPrefix: string;
  selectedProblems: SelectedProblemSummaryItem[];
  manualProblems: ExtractedManualProblem[];
  primaryProblems: string[];
  correlatedGroups: CorrelatedProblemGroup[];
  possibleCauses: PossibleCauseHypothesis[];
  impactMatrix: ImpactAssessmentRow[];
  missingInformation: string[];
  riskMap: DiagnosticRiskItem[];
  recommendations: ServiceRecommendationRow[];
  preCallDossier: PreCallPreparationDossier;
  totalProblemsCount: number;
  selectedCount: number;
  manualCount: number;
  manualRatioPct: number;
  domainDistribution: DomainDistributionItem[];
  riskPriorityDistribution: Array<{ label: string; count: number; color: string }>;
  topInterventionDomains: Array<{ domainId: DiagnosticDomainId; label: string; count: number }>;
  topLinkedServices: Array<{ title: string; count: number; isNew: boolean }>;
  dataCompletenessPct: number;
  completenessMissingFields: string[];
  priorityScore: number;
  priorityLevel: FollowUpPriorityLevel;
  priorityBreakdown: PriorityBreakdownItem[];
}

// =========================================================================
// 1. تطبيع النصوص العربية ودعم اللهجات المتعددة
// =========================================================================
export function normalizeArabicText(input: string): string {
  return String(input || "")
    .replace(/[\u064B-\u065F\u0670]/g, "") // إزالة التشكيل
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ـ/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

const DOMAIN_KEYWORDS: Record<DiagnosticDomainId, string[]> = {
  finance_control: [
    "سيوله", "كاش", "فلوس", "مصاري", "نقد", "ارباح", "ربح", "خساره", "عجز", "هدر مالي",
    "مصروف", "مصاريف", "تكلفه", "تكاليف", "تحصيل", "ديون", "متاخر", "ذمم", "فواتير",
    "ضريب", "زكاه", "قوائم", "محاسب", "تدقيق", "مراجعه", "رقابه", "تسيب", "اختلاس",
    "سرقه", "ثغره مالي", "اقفال", "ميزان", "تقارير مالي", "تدفق نقدي", "هامش", "تسويات",
    "فوتره", "موازنه", "تمويل", "قرض", "صرف"
  ],
  ops_supply: [
    "تشغيل", "فروع", "فرع", "مخزون", "مخزن", "مستودع", "بضاعه", "راكد", "تالف", "هدر",
    "خامات", "مشتريات", "مورد", "توريد", "شحن", "نقل", "لوجست", "مبرد", "سلاسل امداد",
    "اجراءات", "دليل عمل", "فوضي", "اعتماد علي المالك", "غياب المالك", "جوده", "خط انتاج",
    "مصنع", "صيانه", "نقاط بيع", "كاشير", "مطبخ", "جرد", "توزيع"
  ],
  sales_people: [
    "مبيعات", "بيع", "صفقات", "عملاء", "عميل", "رضا", "شكاوي", "تقييم", "خرائط جوجل",
    "جوجل", "سمعه", "موظف", "موظفين", "استقال", "دوران", "رواتب", "توظيف", "موارد بشريه",
    "تقييم اداء", "فريق", "تدريب", "خصومات", "تسعير", "عميل خفي", "تسويق", "سله متروكه",
    "مرتجع", "حجوزات", "خدمه عملاء", "بيمشوا", "مش متابعين"
  ],
  gov_contracts: [
    "حوكمه", "مجلس اداره", "لجنه", "صلاحيات", "تفويض", "تداخل", "شركاء", "ورثه", "عائلي",
    "عائليه", "ميثاق", "دستور", "عقود", "عقد", "مناقصات", "منافسات", "امتثال", "التزام",
    "غرامات", "تراخيص", "نزاع", "تنظيم اداري", "هيكل تنظيمي", "مخاطر", "استمراريه",
    "ازمه", "ابلاغ", "احتيال", "تضارب مصالح", "اوقاف", "جمعيه", "غير ربحي", "طرح",
    "ادراج", "استثمار", "جوله استثماريه", "قانون"
  ],
  it_tech: [
    "تقنيه", "سيستم", "برنامج", "انظمه", "نظام", "اتمته", "ربط", "ذكاء اصطناعي", "موقع",
    "تطبيق", "متجر", "سيرفر", "خادم", "استضافه", "دومين", "نطاق", "شبكه", "انترنت",
    "اختراق", "امن سيبراني", "نسخ احتياطي", "فديه", "تصيد", "بريد", "سحابه", "تحليلات",
    "لوحه مؤشرات", "دعم فني", "تذاكر", "برمجه", "قاعده بيانات", "اكسل", "يدوي"
  ],
  other: []
};

function mapRawCategoryToDomain(raw: string): DiagnosticDomainId {
  const n = normalizeArabicText(raw);
  if (
    n.includes("finance") ||
    n.includes("مال") ||
    n.includes("ارباح") ||
    n.includes("مراجعه") ||
    n.includes("زكاه") ||
    n.includes("رقابه")
  ) {
    return "finance_control";
  }
  if (
    n.includes("ops") ||
    n.includes("تشغيل") ||
    n.includes("مخزون") ||
    n.includes("فروع") ||
    n.includes("مشتريات")
  ) {
    return "ops_supply";
  }
  if (
    n.includes("sales") ||
    n.includes("مبيعات") ||
    n.includes("موظف") ||
    n.includes("موارد بشريه") ||
    n.includes("عملاء")
  ) {
    return "sales_people";
  }
  if (
    n.includes("gov") ||
    n.includes("حوكمه") ||
    n.includes("عقود") ||
    n.includes("امتثال") ||
    n.includes("مخاطر") ||
    n.includes("مجالس")
  ) {
    return "gov_contracts";
  }
  if (
    n.includes("it_tech") ||
    n.includes("تقني") ||
    n.includes("ذكاء") ||
    n.includes("سيبراني") ||
    n.includes("سحاب") ||
    n.includes("انظمه")
  ) {
    return "it_tech";
  }
  return "other";
}

function classifyClauseDomain(clause: string): {
  domainId: DiagnosticDomainId;
  confidence: "عالي" | "متوسط" | "مراجعة يدوية";
} {
  const norm = normalizeArabicText(clause);
  let bestDomain: DiagnosticDomainId = "other";
  let bestScore = 0;

  (Object.keys(DOMAIN_KEYWORDS) as DiagnosticDomainId[]).forEach((domainId) => {
    if (domainId === "other") return;
    let score = 0;
    for (const kw of DOMAIN_KEYWORDS[domainId]) {
      const nkw = normalizeArabicText(kw);
      if (nkw && norm.includes(nkw)) {
        score += nkw.includes(" ") ? 2.2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestDomain = domainId;
    }
  });

  if (bestScore >= 2) return { domainId: bestDomain, confidence: "عالي" };
  if (bestScore >= 1) return { domainId: bestDomain, confidence: "متوسط" };
  return { domainId: "other", confidence: "مراجعة يدوية" };
}

function matchExistingScenario(clause: string): { matched: boolean; title?: string } {
  const norm = normalizeArabicText(clause);
  // الكلمات الدالة على موضوعات جديدة عادةً غير مغطاة كسيناريو جاهز (مثل الشحن المبرد أو التصدير)
  const novelHints = ["مبرد", "تبريد", "تصدير", "جمارك", "شهادات منشا", "مواصفات غذاء", "مصادقه خاصه"];
  if (novelHints.some((h) => norm.includes(normalizeArabicText(h)))) {
    return { matched: false };
  }

  let bestScore = 0;
  let bestTitle: string | undefined;
  for (const sc of CLIENT_PROBLEM_SCENARIOS) {
    if (sc.isDirectIntake) continue;
    let score = 0;
    for (const kw of sc.keywords || []) {
      const nkw = normalizeArabicText(kw);
      if (nkw.length >= 3 && norm.includes(nkw)) score += 1;
    }
    const titleWords = normalizeArabicText(sc.title)
      .split(" ")
      .filter((w) => w.length >= 4);
    for (const tw of titleWords) {
      if (norm.includes(tw)) score += 0.6;
    }
    if (score > bestScore) {
      bestScore = score;
      bestTitle = sc.title;
    }
  }

  if (bestScore >= 2.2 && bestTitle) {
    return { matched: true, title: bestTitle };
  }
  return { matched: false };
}

export function extractManualTextFromLead(lead: CrmLead): {
  rawAutoPrefix: string;
  rawManualText: string;
} {
  const fullDesc = String(lead.problemDescription || "").trim();
  const extra = String(lead.additionalDetails || "").trim();
  let rawAutoPrefix = "";
  let remainder = fullDesc;

  if (fullDesc.startsWith("التحديات المختارة:")) {
    const firstNewline = fullDesc.indexOf("\n");
    const firstPeriod = fullDesc.indexOf(".");
    if (firstNewline > 0) {
      rawAutoPrefix = fullDesc.slice(0, firstNewline).trim();
      remainder = fullDesc.slice(firstNewline + 1).trim();
    } else if (firstPeriod > 0) {
      rawAutoPrefix = fullDesc.slice(0, firstPeriod).trim();
      remainder = fullDesc.slice(firstPeriod + 1).trim();
    } else {
      rawAutoPrefix = fullDesc;
      remainder = "";
    }
  }

  const parts = [remainder, extra].filter(Boolean);
  // منع تكرار النص الإضافي إن كان مطابقاً لملاحظات البوابة
  const combined = Array.from(new Set(parts)).join("\n").trim();
  return {
    rawAutoPrefix,
    rawManualText: combined
  };
}

export function splitManualClauses(text: string): string[] {
  const cleaned = String(text || "").trim();
  if (!cleaned) return [];

  // تقسيم أولي عند الفواصل والسطور الجديدة والترقيم
  const stage1 = cleaned
    .replace(/\r/g, "\n")
    .split(/(?:\n+|؛|;|\.|•|\-\s+|،\s*(?=(?:وكذلك|بالاضافه|بالإضافة|كما ان|كما أن|وايضا|وأيضاً|ومشكله|ومشكلة|مع وجود|وعدم|وضعف|وتاخ|وتأخ|وارتفاع|وانخفاض|وتكرار|ونقص|وقله|وقلة|وسوء|وتداخل)))/g)
    .map((s) => s.trim())
    .filter((s) => s.length >= 6);

  // تقسيم ثانوي عند أدوات العطف القوية للمشكلات المركّبة في سطر واحد
  const stage2: string[] = [];
  for (const part of stage1) {
    const subParts = part
      .split(/\s+(?:بالإضافة إلى|بالاضافة الى|وكذلك لدينا|وكذلك|كما أن هناك|كما أن|وأيضاً|وايضا|مع ضعف|مع وجود|وعدم وجود|ومشكلة)\s+/g)
      .map((s) => s.replace(/^[,،\s\-]+|[,،\s\-]+$/g, "").trim())
      .filter((s) => s.length >= 6);

    if (subParts.length > 1) {
      subParts.forEach((sp, i) => {
        // الحفاظ على الوضوح الدلالي للجمل المقتطعة بعد "وعدم وجود" أو "ومشكلة"
        if (i > 0 && part.includes(`وعدم وجود ${sp}`)) {
          stage2.push(`عدم وجود ${sp}`);
        } else if (i > 0 && part.includes(`مع ضعف ${sp}`)) {
          stage2.push(`ضعف ${sp}`);
        } else {
          stage2.push(sp);
        }
      });
    } else {
      stage2.push(part);
    }
  }

  return Array.from(new Set(stage2));
}

function buildClarificationQuestionsForClause(
  domainId: DiagnosticDomainId,
  clause: string
): string[] {
  const norm = normalizeArabicText(clause);
  const questions: string[] = [];

  if (domainId === "finance_control") {
    if (norm.includes("سيوله") || norm.includes("تحصيل") || norm.includes("ديون")) {
      questions.push("ما متوسط أعمار الذمم المتأخرة حالياً ونسبتها من إجمالي المبيعات الآجلة؟");
    }
    if (norm.includes("مصروف") || norm.includes("ربح") || norm.includes("هدر") || norm.includes("تكلفه")) {
      questions.push("هل توجد مراكز تكلفة أو تقارير ربحية منفصلة لكل فرع أو خط نشاط؟");
    }
    if (questions.length === 0) {
      questions.push("متى يتم إقفال الحسابات الشهرية فعلياً وما هي أبرز الفروقات المالية المتكررة؟");
    }
  } else if (domainId === "ops_supply") {
    if (norm.includes("شحن") || norm.includes("مبرد") || norm.includes("نقل")) {
      questions.push("ما حجم الشحنات الشهرية وهل النقل داخلي أم عبر موردين خارجيين وما طبيعة العقود؟");
    } else if (norm.includes("مخزون") || norm.includes("مستودع")) {
      questions.push("كم مرة يُجرى الجرد الفعلي وما نسبة العجز أو الأصناف الراكدة المسجلة؟");
    } else {
      questions.push("هل توجد أدلة إجراءات موثقة ومشرفون مفوّضون لإدارة العمل اليومي؟");
    }
  } else if (domainId === "sales_people") {
    questions.push("كم يبلغ معدل دوران الموظفين أو خسارة الفرص البيعية خلال آخر 6 أشهر؟");
  } else if (domainId === "gov_contracts") {
    questions.push("هل توجد لائحة صلاحيات معتمدة وعقود موثقة تحدد الأدوار والحدود المالية؟");
  } else if (domainId === "it_tech") {
    questions.push("ما هي الأنظمة المستخدمة حالياً وهل يتم اختبار النسخ الاحتياطي وصلاحيات الوصول دورياً؟");
  } else {
    questions.push("هل يمكنك توضيح الأثر المباشر لهذه المشكلة وتكرارها خلال آخر 3 أشهر؟");
  }

  return questions;
}

function findRealServiceById(id: string): { id: string; title: string; track: string; goal: string } | null {
  const srv = ALL_CONSULTING_SERVICES.find((s) => s.id === id);
  if (srv) {
    return {
      id: srv.id,
      title: srv.shortTitle || srv.titleAr,
      track: srv.trackTitle,
      goal: srv.tagline
    };
  }
  const it = IT_CONSULTING_UNITS.find((u) => u.id === id);
  if (it) {
    return {
      id: it.id,
      title: it.titleAr,
      track: "المسار التقني والذكاء الاصطناعي",
      goal: it.solutionSummary
    };
  }
  return null;
}

function mapProblemToService(
  domainId: DiagnosticDomainId,
  problemText: string,
  isNewUnlisted: boolean
): Omit<ServiceRecommendationRow, "id" | "problem" | "decisionStatus"> {
  const norm = normalizeArabicText(problemText);

  // ربط مباشر ودقيق بالخدمات الفعلية الموجودة في منصة خُطى
  if (norm.includes("اختراق") || norm.includes("امن سيبراني") || norm.includes("فديه") || norm.includes("تصيد")) {
    const u = findRealServiceById("it-08-cybersecurity");
    if (u) return { serviceId: u.id, serviceTitle: u.title, serviceTrack: u.track, goal: "تحصين الأنظمة وإغلاق الثغرات وحماية البيانات", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("نسخ احتياطي") || norm.includes("سيرفر") || norm.includes("سحابه") || norm.includes("خادم")) {
    const u = findRealServiceById("it-07-cloud-infra");
    if (u) return { serviceId: u.id, serviceTitle: u.title, serviceTrack: u.track, goal: "تأمين البنية التحتية والنسخ الاحتياطي والتعافي", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("اتمته") || norm.includes("ربط") || norm.includes("تكامل") || norm.includes("يدوي")) {
    const u = findRealServiceById("it-05-automation");
    if (u) return { serviceId: u.id, serviceTitle: u.title, serviceTrack: u.track, goal: "ربط الأنظمة وأتمتة المهام والاعتمادات", priority: "متوسطة", isNewServiceSuggestion: false };
  }
  if (norm.includes("ذكاء اصطناعي") || norm.includes("مساعد ذكي")) {
    const u = findRealServiceById("it-02-ai");
    if (u) return { serviceId: u.id, serviceTitle: u.title, serviceTrack: u.track, goal: "توظيف الذكاء الاصطناعي لرفع الإنتاجية", priority: "متوسطة", isNewServiceSuggestion: false };
  }
  if (norm.includes("تقارير مالي") || norm.includes("لوحه") || norm.includes("مؤشرات") || norm.includes("بيانات")) {
    const u = findRealServiceById("it-06-bi-analytics");
    if (u) return { serviceId: u.id, serviceTitle: u.title, serviceTrack: u.track, goal: "بناء تقارير ولوحات مؤشرات أداء لحظية", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("شحن") || norm.includes("مبرد") || norm.includes("تصدير")) {
    return {
      serviceId: "suggested-custom-logistics",
      serviceTitle: "مراجعة وتحسين تكاليف سلاسل الإمداد والشحن (خدمة مقترحة تحت المراجعة الإدارية)",
      serviceTrack: "مقترح تطوير خدمات جديدة",
      goal: "دراسة عقود الشحن والتبريد واقتراح بدائل لخفض التكلفة اللوجستية",
      priority: "متوسطة",
      isNewServiceSuggestion: true
    };
  }
  if (norm.includes("مراجعه داخليه") || norm.includes("اقفال") || norm.includes("تدقيق")) {
    const s = findRealServiceById("srv-06-ia-setup-qaip");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "تأسيس أو تطوير نشاط المراجعة الداخلية وضمان الجودة", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("رقابه") || norm.includes("مصروف") || norm.includes("هدر") || norm.includes("تسيب")) {
    const s = findRealServiceById("srv-11-internal-controls-sod");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "تحسين الضبط المالي وفصل المهام والرقابة الداخلية", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("احتيال") || norm.includes("اختلاس") || norm.includes("ابلاغ")) {
    const s = findRealServiceById("srv-10-fraud-whistleblowing");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "بناء منظومة مكافحة الاحتيال وقنوات الإبلاغ الآمنة", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("سيوله") || norm.includes("تسعير") || norm.includes("هامش") || norm.includes("تدفق نقدي") || norm.includes("تحصيل") || norm.includes("ديون")) {
    const s = findRealServiceById("srv-15-sme-cashflow-pricing");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "إدارة السيولة وهندسة التسعير وحماية هوامش الربح وتسريع التحصيل", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("مبيعات") || norm.includes("صفقات") || norm.includes("عملاء") || norm.includes("تسويق") || norm.includes("تحويل") || norm.includes("شكاوي") || norm.includes("سمعه")) {
    const s = findRealServiceById("srv-16-sme-sales-growth");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "تطوير منظومة المبيعات وقنوات النمو وتجربة العميل ورفع التحويل", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("موظف") || norm.includes("رواتب") || norm.includes("حوافز") || norm.includes("دوران") || norm.includes("هيكل وظيفي") || norm.includes("تقييم اداء") || norm.includes("موارد بشريه")) {
    const s = findRealServiceById("srv-17-sme-org-kpis");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "بناء الهيكل الوظيفي ومؤشرات الأداء ونظام الحوافز والرواتب", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("توسع") || norm.includes("جدوي") || norm.includes("نموذج عمل") || norm.includes("فرع جديد") || norm.includes("استثمار توسعي")) {
    const s = findRealServiceById("srv-18-sme-expansion-model");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "تطوير نموذج العمل ودراسة جدوى التوسع وتجهيز الفروع للنمو", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("ربح") || norm.includes("كاش") || norm.includes("فروع")) {
    const s = findRealServiceById("srv-01-gov-enterprise");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "حماية الأرباح والسيولة وتنظيم التشغيل والفروع", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("مخاطر") || norm.includes("استثماريه")) {
    const s = findRealServiceById("srv-04-erm-framework");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "بناء سجل المخاطر المؤسسية ومؤشرات الإنذار المبكر", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("استمراريه") || norm.includes("ازمه") || norm.includes("تعافي")) {
    const s = findRealServiceById("srv-05-bcp-resilience");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "إعداد خطط استمرارية الأعمال والتعافي", priority: "متوسطة", isNewServiceSuggestion: false };
  }
  if (norm.includes("صلاحيات") || norm.includes("حوكمه") || norm.includes("مجلس") || norm.includes("تداخل")) {
    const s = findRealServiceById("srv-02-board-doa");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "تحديد المسؤوليات وبناء مصفوفة تفويض الصلاحيات", priority: "متوسطة", isNewServiceSuggestion: false };
  }
  if (norm.includes("عائلي") || norm.includes("ورثه") || norm.includes("شركاء")) {
    const s = findRealServiceById("srv-03-family-governance");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "صياغة ميثاق العائلة وحوكمة الملكية والإدارة", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("امتثال") || norm.includes("غرامات") || norm.includes("تنظيم")) {
    const s = findRealServiceById("srv-09-compliance-universe");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "حصر الالتزامات التنظيمية وسد فجوات الامتثال", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (norm.includes("زكاه") || norm.includes("ضريب") || norm.includes("فحص مالي")) {
    const s = findRealServiceById("srv-13-financial-fdd");
    if (s) return { serviceId: s.id, serviceTitle: s.title, serviceTrack: s.track, goal: "فحص الموقف المالي والضريبي والزكوي وكشف الفروقات", priority: "مرتفعة", isNewServiceSuggestion: false };
  }

  // Fallback by domain to real Khuta services
  if (domainId === "finance_control") {
    const s = findRealServiceById("srv-11-internal-controls-sod") || ALL_CONSULTING_SERVICES[0];
    return { serviceId: s.id, serviceTitle: "تطوير الرقابة الداخلية والحوكمة المالية", serviceTrack: "المسار التشغيلي للمنشآت الصغيرة", goal: "تحسين الضبط المالي وتقليص الفاقد", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (domainId === "ops_supply") {
    return { serviceId: "srv-01-gov-enterprise", serviceTitle: "تطوير الأداء التشغيلي وتنظيم الفروع والمنشآت", serviceTrack: "المسار التشغيلي للمنشآت الصغيرة", goal: "رفع كفاءة التشغيل وضبط التكاليف والمخزون", priority: "مرتفعة", isNewServiceSuggestion: false };
  }
  if (domainId === "gov_contracts") {
    return { serviceId: "srv-02-board-doa", serviceTitle: "الحوكمة ومصفوفة تفويض الصلاحيات", serviceTrack: "المسار الاستراتيجي والقيادي", goal: "فصل المسؤوليات وحماية القرارات", priority: "متوسطة", isNewServiceSuggestion: false };
  }
  if (domainId === "it_tech") {
    return { serviceId: "it-04-erp", serviceTitle: "البرامج والأنظمة الإدارية المتكاملة", serviceTrack: "المسار التقني والذكاء الاصطناعي", goal: "توحيد الأنظمة المالية والتشغيلية", priority: "متوسطة", isNewServiceSuggestion: false };
  }
  if (domainId === "sales_people") {
    const s = findRealServiceById("srv-16-sme-sales-growth");
    return {
      serviceId: s?.id || "srv-16-sme-sales-growth",
      serviceTitle: s?.title || "تطوير المبيعات وقنوات النمو",
      serviceTrack: s?.track || "المسار التشغيلي للمنشآت الصغيرة",
      goal: "تطوير منظومة المبيعات وقنوات النمو وتجربة العميل ورفع التحويل",
      priority: "متوسطة",
      isNewServiceSuggestion: false
    };
  }

  return {
    serviceId: "suggested-custom-review",
    serviceTitle: isNewUnlisted
      ? "دراسة احتياج خاص غير مدرج (تحت المراجعة الإدارية)"
      : "جلسة تشخيص استشاري شامل",
    serviceTrack: isNewUnlisted ? "مقترح تطوير خدمات جديدة" : "البوابة الاستشارية الموحدة",
    goal: "تقييم الحالة وتصميم نطاق عمل مخصص بالتنسيق مع فريق خُطى",
    priority: "متوسطة",
    isNewServiceSuggestion: isNewUnlisted
  };
}

// =========================================================================
// 2. المحرك الرئيسي لإنتاج التقرير التشخيصي المتكامل
// =========================================================================
export function runClientDiagnosticAnalysis(
  lead: CrmLead,
  customWeights?: PriorityScoringWeights,
  manualOverrides?: Record<string, DiagnosticDomainId>,
  recommendationDecisions?: Record<string, "accepted" | "rejected" | "pending">
): ClientDiagnosticAnalysis {
  const weights: PriorityScoringWeights = {
    ...DEFAULT_PRIORITY_SCORING_WEIGHTS,
    ...(customWeights || {})
  };
  const overrides = manualOverrides || lead.diagnosticRecord?.manualProblemOverrides || {};
  const recDecisions =
    recommendationDecisions || lead.diagnosticRecord?.recommendationDecisions || {};

  // --- المحور 2: المشكلات المختارة (من بيانات العميل الفعلية فقط) ---
  const selectedProblems: SelectedProblemSummaryItem[] = [];
  const seenSelected = new Set<string>();

  if (Array.isArray(lead.selectedProblems)) {
    for (const sp of lead.selectedProblems) {
      const key = normalizeArabicText(sp.title);
      if (!key || seenSelected.has(key)) continue;
      seenSelected.add(key);
      const domainId = mapRawCategoryToDomain(sp.categoryId || sp.categoryLabel || "");
      selectedProblems.push({
        id: sp.id || `sel-${selectedProblems.length + 1}`,
        title: sp.title,
        domainId,
        domainLabel: DIAGNOSTIC_DOMAIN_META[domainId].label,
        originalDescription: sp.originalDescription || sp.title,
        source: "selected_problem",
        importance: sp.importance || "محددة من العميل"
      });
    }
  }

  // استخلاص أي تحديات مذكورة في بادئة "التحديات المختارة:" إن لم تُسجل كمصفوفة مستقلة
  const { rawAutoPrefix, rawManualText } = extractManualTextFromLead(lead);
  if (rawAutoPrefix && selectedProblems.length === 0) {
    const titles = rawAutoPrefix
      .replace(/^التحديات المختارة:\s*/, "")
      .split("•")
      .map((t) => t.trim())
      .filter(Boolean);
    titles.forEach((title, idx) => {
      const key = normalizeArabicText(title);
      if (seenSelected.has(key)) return;
      seenSelected.add(key);
      const classified = classifyClauseDomain(title);
      selectedProblems.push({
        id: `auto-sel-${idx + 1}`,
        title,
        domainId: classified.domainId,
        domainLabel: DIAGNOSTIC_DOMAIN_META[classified.domainId].label,
        originalDescription: `مشكلة اختارها العميل من قائمة التحديات (${title}).`,
        source: "auto_prefix",
        importance: "محددة من العميل"
      });
    });
  }

  // ربط الخدمات المطلوبة كاحتياجات مختارة فقط إذا لم تغطِّها قائمة المشكلات
  if (selectedProblems.length === 0 && Array.isArray(lead.requestedServiceItems)) {
    lead.requestedServiceItems.forEach((item, idx) => {
      const key = normalizeArabicText(item.title);
      if (!key || seenSelected.has(key)) return;
      seenSelected.add(key);
      const domainId = mapRawCategoryToDomain(item.department || item.title);
      selectedProblems.push({
        id: `srv-sel-${idx + 1}`,
        title: item.title,
        domainId,
        domainLabel: DIAGNOSTIC_DOMAIN_META[domainId].label,
        originalDescription: item.scopeSummary || item.title,
        source: "requested_service",
        importance: "خدمة مطلوبة"
      });
    });
  }

  // --- المحور 3: تحليل المشكلات المكتوبة يدوياً ---
  const clauses = splitManualClauses(rawManualText);
  const manualProblems: ExtractedManualProblem[] = clauses.map((clause, idx) => {
    const stableId = `man-${idx + 1}`;
    const autoClass = classifyClauseDomain(clause);
    const overrideDomain = overrides[stableId];
    const effectiveDomainId = overrideDomain || autoClass.domainId;
    const scenarioMatch = matchExistingScenario(clause);
    const relatedSelectedTitles = selectedProblems
      .filter(
        (sp) =>
          sp.domainId === effectiveDomainId ||
          normalizeArabicText(sp.title)
            .split(" ")
            .some((w) => w.length >= 4 && normalizeArabicText(clause).includes(w))
      )
      .map((sp) => sp.title);

    return {
      id: stableId,
      originalClause: clause,
      detectedDomainId: autoClass.domainId,
      effectiveDomainId,
      effectiveDomainLabel: DIAGNOSTIC_DOMAIN_META[effectiveDomainId].label,
      isOverriddenByAdmin: Boolean(overrideDomain),
      isNewUnlisted: !scenarioMatch.matched,
      matchedScenarioTitle: scenarioMatch.title,
      relatedSelectedTitles: Array.from(new Set(relatedSelectedTitles)),
      clarificationQuestions: buildClarificationQuestionsForClause(effectiveDomainId, clause),
      confidenceLabel: autoClass.confidence
    };
  });

  // --- تجميع النص الكامل لاكتشاف الأنماط المترابطة (دون اختلاق) ---
  const allProblemTexts = [
    ...selectedProblems.map((p) => p.title),
    ...manualProblems.map((m) => m.originalClause)
  ];
  const combinedNorm = normalizeArabicText(allProblemTexts.join(" "));

  // توزيع المجالات
  const domainOrder: DiagnosticDomainId[] = [
    "finance_control",
    "ops_supply",
    "sales_people",
    "gov_contracts",
    "it_tech",
    "other"
  ];
  const domainDistribution: DomainDistributionItem[] = domainOrder
    .map((domainId) => {
      const sCount = selectedProblems.filter((p) => p.domainId === domainId).length;
      const mCount = manualProblems.filter((m) => m.effectiveDomainId === domainId).length;
      return {
        domainId,
        label: DIAGNOSTIC_DOMAIN_META[domainId].label,
        shortLabel: DIAGNOSTIC_DOMAIN_META[domainId].shortLabel,
        selectedCount: sCount,
        manualCount: mCount,
        totalCount: sCount + mCount,
        color: DIAGNOSTIC_DOMAIN_META[domainId].color
      };
    })
    .filter((d) => d.totalCount > 0);

  // --- المحور 4: التحليل المتكامل ---
  const primaryProblems = Array.from(
    new Set([
      ...selectedProblems.map((p) => p.title),
      ...manualProblems
        .filter((m) => m.effectiveDomainId !== "other" || manualProblems.length <= 3)
        .map((m) => m.originalClause)
    ])
  ).slice(0, 5);

  const correlatedGroups: CorrelatedProblemGroup[] = [];
  const hasAny = (list: string[]) => list.some((k) => combinedNorm.includes(normalizeArabicText(k)));
  const countMatches = (list: string[]) =>
    list.filter((k) => combinedNorm.includes(normalizeArabicText(k))).length;

  const cashPatternKeys = ["سيوله", "تحصيل", "مصروف", "تقارير مالي", "ديون", "اقفال", "ربح"];
  if (countMatches(cashPatternKeys) >= 2) {
    correlatedGroups.push({
      id: "corr-cash-flow",
      title: "ارتباط محتمل بين التدفقات النقدية والتحصيل والرقابة المالية ونظام التقارير",
      involvedProblems: allProblemTexts.filter((t) =>
        cashPatternKeys.some((k) => normalizeArabicText(t).includes(normalizeArabicText(k)))
      ),
      explanation:
        "تشير المعطيات المدخلة إلى احتمال تداخل بين تأخر تحصيل الذمم، وضعف ضبط المصروفات، وتأخر الرؤية المالية الشهرية؛ مما قد يضغط على السيولة التشغيلية.",
      recommendedActionAxis: "فحص دورة التحصيل والمصروفات معاً وبناء لوحة تدفق نقدي شهرية موحدة."
    });
  }

  const branchPatternKeys = ["فروع", "المالك", "اجراءات", "مخزون", "هدر", "فوضي"];
  if (countMatches(branchPatternKeys) >= 2) {
    correlatedGroups.push({
      id: "corr-ops-branch",
      title: "ارتباط محتمل بين توسع الفروع والاعتماد على المالك وتوحيد إجراءات التشغيل",
      involvedProblems: allProblemTexts.filter((t) =>
        branchPatternKeys.some((k) => normalizeArabicText(t).includes(normalizeArabicText(k)))
      ),
      explanation:
        "تعدد الإشارات التشغيلية يرجّح الحاجة إلى توثيق أدلة عمل قياسية ومصفوفة تفويض للمشرفين لتقليل التفاوت بين الفروع والهدر اليومي.",
      recommendedActionAxis: "توحيد إجراءات التشغيل اليومية وضبط صلاحيات مديري الفروع والمخازن."
    });
  }

  const govPatternKeys = ["صلاحيات", "حوكمه", "مراجعه", "رقابه", "تداخل", "شركاء", "مخاطر"];
  if (countMatches(govPatternKeys) >= 2) {
    correlatedGroups.push({
      id: "corr-gov-control",
      title: "ارتباط محتمل بين الحوكمة وتداخل الصلاحيات ومنظومة الرقابة الداخلية",
      involvedProblems: allProblemTexts.filter((t) =>
        govPatternKeys.some((k) => normalizeArabicText(t).includes(normalizeArabicText(k)))
      ),
      explanation:
        "اجتماع ملاحظات الصلاحيات مع ضعف الرقابة أو غياب المراجعة الداخلية يشير عادةً إلى فجوة في فصل المهام المتعارضة وإطار المساءلة.",
      recommendedActionAxis: "إعداد مصفوفة تفويض الصلاحيات وتأسيس ضوابط رقابية وميثاق مراجعة داخلية."
    });
  }

  const itPatternKeys = ["تقنيه", "انظمه", "اختراق", "نسخ احتياطي", "ربط", "سيرفر", "صلاحيات"];
  if (countMatches(itPatternKeys) >= 2) {
    correlatedGroups.push({
      id: "corr-it-security",
      title: "ارتباط محتمل بين جاهزية الأنظمة التقنية وأمن البيانات واستمرارية الأعمال",
      involvedProblems: allProblemTexts.filter((t) =>
        itPatternKeys.some((k) => normalizeArabicText(t).includes(normalizeArabicText(k)))
      ),
      explanation:
        "ذكر مشكلات صلاحيات الأنظمة أو غياب النسخ الاحتياطي المختبر مع تحديات تشغيلية يعكس احتمال وجود مخاطر توقف أو فقدان بيانات.",
      recommendedActionAxis: "فحص صلاحيات الأنظمة واختبار خطة النسخ الاحتياطي والاستمرارية."
    });
  }

  // فرضيات الأسباب المحتملة (مصرّح بأنها تحتاج للتحقق)
  const possibleCauses: PossibleCauseHypothesis[] = primaryProblems.slice(0, 5).map((problem) => {
    const norm = normalizeArabicText(problem);
    const hypotheses: string[] = [];
    if (hasAny(["سيوله", "تحصيل", "ديون"]) && (norm.includes("سيوله") || norm.includes("تحصيل") || norm.includes("ديون"))) {
      hypotheses.push("غياب سياسة ائتمان واضحة أو جدول متابعة أسبوعي للذمم المتأخرة.");
      hypotheses.push("فجوة زمنية بين مواعيد سداد الموردين وتحصيل فواتير العملاء.");
    } else if (norm.includes("ربح") || norm.includes("مصروف") || norm.includes("هدر")) {
      hypotheses.push("ضعف ضبط التكاليف المعيارية أو غياب مراجعة مقارنة لعروض أسعار المشتريات.");
      hypotheses.push("تفاوت الرقابة اليومية على الصندوق أو الخصومات والمرتجعات.");
    } else if (norm.includes("صلاحيات") || norm.includes("حوكمه") || norm.includes("مراجعه")) {
      hypotheses.push("نمو المنشأة بسرعة دون تحديث الهيكل التنظيمي ومصفوفة تفويض الصلاحيات.");
      hypotheses.push("عدم فصل المهام المتعارضة في الدورات المالية والمشتريات.");
    } else if (norm.includes("نسخ احتياطي") || norm.includes("اختراق") || norm.includes("نظام")) {
      hypotheses.push("غياب مسؤولية واضحة عن الصيانة الوقائية وتحديثات الأمان ومراجعة الحسابات.");
      hypotheses.push("اعتماد إجراءات تقنية غير مختبرة في ظروف الطوارئ.");
    } else if (norm.includes("فروع") || norm.includes("مخزون") || norm.includes("شحن")) {
      hypotheses.push("غياب معايير تشغيل موحدة أو مؤشرات متابعة دورية لكل فرع ومسار توريد.");
    } else {
      hypotheses.push("احتمال غياب إجراءات موثقة أو مؤشرات قياس واضحة لمتابعة هذه النقطة.");
    }

    return {
      problem,
      hypotheses,
      verificationNote: "فرضية أولية استناداً لمدخلات العميل — تحتاج للتحقق خلال الجلسة الاستشارية."
    };
  });

  // جدول الآثار على المحاور الـ 6
  const hasFinance = domainDistribution.some((d) => d.domainId === "finance_control");
  const hasOps = domainDistribution.some((d) => d.domainId === "ops_supply");
  const hasSales = domainDistribution.some((d) => d.domainId === "sales_people");
  const hasGov = domainDistribution.some((d) => d.domainId === "gov_contracts");
  const hasIt = domainDistribution.some((d) => d.domainId === "it_tech");

  const impactMatrix: ImpactAssessmentRow[] = [
    {
      dimension: "الربحية",
      level: hasFinance || hasAny(["هامش", "هدر", "مصروف", "شحن", "تكلفه"]) ? "مرتفع" : hasOps ? "متوسط" : "غير محدد",
      rationale: hasFinance || hasOps ? "بناءً على مؤشرات التكاليف والهدر أو ضعف وضوح الهوامش في وصف العميل." : "لم ترد بيانات كافية لتقييم أثر الربحية بدقة."
    },
    {
      dimension: "التدفقات النقدية",
      level: hasAny(["سيوله", "تحصيل", "ديون", "كاش", "عجز"]) ? "مرتفع" : hasFinance ? "متوسط" : "غير محدد",
      rationale: hasAny(["سيوله", "تحصيل", "ديون", "كاش"]) ? "وجود إشارات مباشرة حول السيولة أو التحصيل يستدعي مراجعة عاجلة للتدفقات." : "يُستكشف وضع السيولة أثناء المكالمة التشخيصية."
    },
    {
      dimension: "كفاءة التشغيل",
      level: hasOps ? "مرتفع" : hasIt || hasSales ? "متوسط" : "منخفض",
      rationale: hasOps ? "تأثر مباشر على سرعة وجودة العمل في الفروع أو المخازن أو الإمداد." : "أثر تشغيلي غير مباشر يحتاج لتأكيد ميداني."
    },
    {
      dimension: "الرقابة الداخلية",
      level: hasAny(["رقابه", "صلاحيات", "مراجعه", "تسيب", "اختلاس"]) ? "مرتفع" : hasGov || hasFinance ? "متوسط" : "غير محدد",
      rationale: hasGov || hasFinance ? "تشير المدخلات لاحتمال وجود فجوات في الضبط أو فصل المهام." : "تحتاج لاطلاع أولي على الدورة المستندية قبل التقييم."
    },
    {
      dimension: "اتخاذ القرارات",
      level: hasAny(["تقارير", "اقفال", "وضوح", "مؤشرات", "بيانات"]) ? "مرتفع" : allProblemTexts.length >= 2 ? "متوسط" : "غير محدد",
      rationale: hasAny(["تقارير", "اقفال", "وضوح", "بيانات"]) ? "تأخر أو غياب التقارير الشهرية يحدّ من سرعة ودقة قرارات الإدارة." : "مرتبط بتكامل البيانات وتوفر مؤشرات أداء دورية."
    },
    {
      dimension: "الاستدامة المؤسسية",
      level: hasGov || hasAny(["المالك", "عائلي", "استمراريه", "استثماريه"]) ? "مرتفع" : allProblemTexts.length >= 3 ? "متوسط" : "منخفض",
      rationale: hasGov || hasAny(["المالك", "عائلي", "استمراريه"]) ? "الاعتماد على الأفراد أو فجوات الحوكمة يؤثر مباشرةً على استمرارية المنشأة." : "يُراجَع ضمن خطة التطوير المؤسسي طويلة المدى."
    }
  ];

  // المعلومات الناقصة
  const missingInformation: string[] = [];
  if (!lead.branchesCount) missingInformation.push("عدد الفروع أو المواقع التشغيلية الفعلية للمنشأة.");
  if (!lead.email || lead.email === "-") missingInformation.push("البريد الإلكتروني الرسمي لإرسال العرض والتقارير.");
  if (!lead.selectedPackage) missingInformation.push("تحديد الباقة المفضلة أو نموذج التعاقد (تشخيص / تأسيس / مرافقة شهرية).");
  if (!lead.preferredAppointment) missingInformation.push("الموعد المفضل لإجراء المكالمة التشخيصية.");
  if (!lead.departmentStatus) missingInformation.push("حالة الإدارات الحالية (قائمة وتحتاج تطوير أم تأسيس من الصفر).");
  if (!lead.optionalAttachmentName) missingInformation.push("لا توجد مرفقات أولية (يُقترح طلب الهيكل التنظيمي أو آخر تقارير مالية إن توفرت).");
  if (rawManualText.length < 25) missingInformation.push("وصف تفصيلي إضافي للأعراض اليومية وحجم الأثر المالي أو التشغيلي.");

  // --- المحور 5: خريطة المخاطر (6 فئات) ---
  const riskDisclaimer = "تقدير أولي مبني على مدخلات العميل فقط، ولا يُعد دليلاً على تحقق الخطر قبل الفحص الفعلي.";
  const riskMap: DiagnosticRiskItem[] = [
    {
      id: "risk-fin",
      category: "مخاطر مالية",
      domainId: "finance_control",
      priority: hasAny(["سيوله", "تحصيل", "عجز", "ديون", "هدر مالي"]) ? "مرتفع" : hasFinance ? "متوسط" : "غير محدد لعدم كفاية البيانات",
      reason: hasFinance
        ? "استناداً لما ذكره العميل حول الأرباح أو السيولة أو التحصيل أو المصروفات."
        : "لم يذكر العميل مؤشرات مالية كافية لتقييم هذا الخطر حالياً.",
      linkedProblems: allProblemTexts.filter((t) => classifyClauseDomain(t).domainId === "finance_control").slice(0, 3),
      disclaimer: riskDisclaimer
    },
    {
      id: "risk-ops",
      category: "مخاطر تشغيلية",
      domainId: "ops_supply",
      priority: hasAny(["فوضي", "هدر", "تالف", "شحن", "تعطل", "المالك"]) ? "مرتفع" : hasOps ? "متوسط" : "غير محدد لعدم كفاية البيانات",
      reason: hasOps
        ? "ارتباط مباشر بتشغيل الفروع أو المخزون أو سلاسل الإمداد أو الاعتماد على الأفراد."
        : "لا توجد تفاصيل تشغيلية كافية لتحديد شدة الخطر.",
      linkedProblems: allProblemTexts.filter((t) => classifyClauseDomain(t).domainId === "ops_supply").slice(0, 3),
      disclaimer: riskDisclaimer
    },
    {
      id: "risk-adm",
      category: "مخاطر إدارية",
      domainId: "sales_people",
      priority: hasAny(["استقال", "دوران", "تداخل", "غياب المالك"]) ? "مرتفع" : hasSales ? "متوسط" : "غير محدد لعدم كفاية البيانات",
      reason: hasSales
        ? "تحديات متعلقة باستقرار الفريق أو كفاءة المبيعات أو رضا العملاء."
        : "لم تُقدّم معطيات كافية حول الموارد البشرية أو المبيعات.",
      linkedProblems: allProblemTexts.filter((t) => classifyClauseDomain(t).domainId === "sales_people").slice(0, 3),
      disclaimer: riskDisclaimer
    },
    {
      id: "risk-gov",
      category: "مخاطر حوكمة والتزام",
      domainId: "gov_contracts",
      priority: hasAny(["غرامات", "امتثال", "صلاحيات", "احتيال", "مراجعه", "جوله استثماريه"]) ? "مرتفع" : hasGov ? "متوسط" : "غير محدد لعدم كفاية البيانات",
      reason: hasGov
        ? "إشارات مباشرة لتنظيم الصلاحيات أو الحوكمة أو الامتثال أو الاستعداد الاستثماري."
        : "يُراجَع مدى الالتزام النظامي واللوائح عند بدء الجلسة التشخيصية.",
      linkedProblems: allProblemTexts.filter((t) => classifyClauseDomain(t).domainId === "gov_contracts").slice(0, 3),
      disclaimer: riskDisclaimer
    },
    {
      id: "risk-it",
      category: "مخاطر تقنية ومعلومات",
      domainId: "it_tech",
      priority: hasAny(["اختراق", "نسخ احتياطي", "فديه", "صلاحيات الانظمه", "سيرفر"]) ? "مرتفع" : hasIt ? "متوسط" : "غير محدد لعدم كفاية البيانات",
      reason: hasIt
        ? "ورود تحديات مرتبطة بالأنظمة أو أمن المعلومات أو النسخ الاحتياطي أو الربط."
        : "لم تُذكر تفاصيل تقنية كافية للحكم على المخاطر السيبرانية.",
      linkedProblems: allProblemTexts.filter((t) => classifyClauseDomain(t).domainId === "it_tech").slice(0, 3),
      disclaimer: riskDisclaimer
    },
    {
      id: "risk-str",
      category: "مخاطر استراتيجية",
      domainId: "other",
      priority: hasAny(["توسع", "جوله استثماريه", "طرح", "عائلي", "استمراريه", "ادراج"])
        ? "مرتفع"
        : allProblemTexts.length >= 3
        ? "متوسط"
        : "منخفض",
      reason: hasAny(["توسع", "جوله استثماريه", "طرح", "عائلي", "استمراريه"])
        ? "تأثير محتمل على قرارات النمو والشراكات وجاهزية المنشأة للمرحلة المقبلة."
        : "أولوية استراتيجية متابعة حسب نتائج معالجة المشكلات المباشرة.",
      linkedProblems: primaryProblems.slice(0, 2),
      disclaimer: riskDisclaimer
    }
  ];

  const riskPriorityDistribution = [
    { label: "مرتفع", count: riskMap.filter((r) => r.priority === "مرتفع").length, color: "#DC2626" },
    { label: "متوسط", count: riskMap.filter((r) => r.priority === "متوسط").length, color: "#D97706" },
    { label: "منخفض", count: riskMap.filter((r) => r.priority === "منخفض").length, color: "#0284C7" },
    {
      label: "غير محدد",
      count: riskMap.filter((r) => r.priority === "غير محدد لعدم كفاية البيانات").length,
      color: "#94A3B8"
    }
  ];

  // --- المحور 6: التوصيات والخدمات الاستشارية المقترحة ---
  const recommendations: ServiceRecommendationRow[] = [];
  const recSeen = new Set<string>();

  const pushRec = (problem: string, domainId: DiagnosticDomainId, isNewUnlisted: boolean) => {
    const mapped = mapProblemToService(domainId, problem, isNewUnlisted);
    const dedupKey = `${mapped.serviceId}::${normalizeArabicText(problem).slice(0, 24)}`;
    if (recSeen.has(dedupKey)) return;
    recSeen.add(dedupKey);
    const recId = `rec-${recommendations.length + 1}-${mapped.serviceId}`;
    recommendations.push({
      id: recId,
      problem,
      ...mapped,
      decisionStatus: recDecisions[recId] || "pending"
    });
  };

  selectedProblems.forEach((sp) => pushRec(sp.title, sp.domainId, false));
  manualProblems.forEach((mp) => pushRec(mp.originalClause, mp.effectiveDomainId, mp.isNewUnlisted));

  // ضمان عرض خدمة واحدة على الأقل إذا كان الطلب مقتصراً على الخدمة المطلوبة
  if (recommendations.length === 0 && lead.requestedServiceLabels.length > 0) {
    lead.requestedServiceLabels.forEach((lbl) => {
      pushRec(lbl, mapRawCategoryToDomain(lbl), false);
    });
  }

  // --- المحور 7: ملف تحضيري للاتصال بالعميل ---
  const topDomains = [...domainDistribution].sort((a, b) => b.totalCount - a.totalCount);
  const topInterventionDomains = topDomains.slice(0, 3).map((d) => ({
    domainId: d.domainId,
    label: d.label,
    count: d.totalCount
  }));

  const serviceFreq = new Map<string, { count: number; isNew: boolean }>();
  recommendations.forEach((r) => {
    const prev = serviceFreq.get(r.serviceTitle) || { count: 0, isNew: r.isNewServiceSuggestion };
    serviceFreq.set(r.serviceTitle, { count: prev.count + 1, isNew: prev.isNew || r.isNewServiceSuggestion });
  });
  const topLinkedServices = Array.from(serviceFreq.entries())
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 5)
    .map(([title, meta]) => ({ title, count: meta.count, isNew: meta.isNew }));

  const totalProblemsCount = selectedProblems.length + manualProblems.length;
  const selectedCount = selectedProblems.length;
  const manualCount = manualProblems.length;
  const manualRatioPct =
    totalProblemsCount > 0 ? Math.round((manualCount / totalProblemsCount) * 100) : 0;

  // استبعاد الأسئلة التي أجاب عليها العميل بالفعل
  const discoveryQuestions: string[] = [];
  if (manualProblems.some((m) => m.clarificationQuestions.length > 0)) {
    manualProblems.forEach((m) => {
      m.clarificationQuestions.forEach((q) => {
        if (!discoveryQuestions.includes(q)) discoveryQuestions.push(q);
      });
    });
  }
  if (!lead.branchesCount) {
    discoveryQuestions.push("كم عدد الفروع أو المواقع الفعلية للمنشأة وحجم الفريق تقريباً؟");
  }
  discoveryQuestions.push("ما هو التحدي الذي تودون معالجته أولاً خلال الـ 30 يوماً القادمة؟");
  discoveryQuestions.push("من هي الجهة أو الشخص المعني باعتماد المخرجات ومراجعة نطاق العمل؟");

  const documentsToRequest: string[] = [];
  if (hasFinance) documentsToRequest.push("ميزان المراجعة أو ملخص الإيرادات والمصروفات لآخر 3 أشهر (بعد توقيع السرية).");
  if (hasAny(["تحصيل", "ديون"])) documentsToRequest.push("تقرير أعمار الذمم المدينة للعملاء.");
  if (hasOps || hasGov) documentsToRequest.push("الهيكل التنظيمي الحالي وأي لوائح أو أدلة إجراءات معمول بها.");
  if (hasIt) documentsToRequest.push("قائمة الأنظمة والبرامج المستخدمة حالياً وآخر تاريخ لاختبار النسخ الاحتياطي.");
  if (documentsToRequest.length === 0) documentsToRequest.push("نبذة مختصرة عن المنشأة وأهم التحديات الحالية أو أي تقارير سابقة.");

  const silentInterests = deriveSilentInterests(
    lead.clientJourney,
    lead.requestedServiceLabels || []
  );
  const estimatorHighlights = (lead.clientJourney?.estimatorSnapshots || []).map((est) => {
    const toolLabel =
      est.tool === "savings_comparator"
        ? "مقارنة الوفورات"
        : est.tool === "scope_estimator"
        ? "محاكي النطاق"
        : "حاسبة السعر";
    return [toolLabel, est.serviceTitle, est.tierLabel, est.companySize, est.branches, est.estimatedRange]
      .filter(Boolean)
      .join(" — ");
  });
  const journeyEventsCount = lead.clientJourney?.totalEventsCount || 0;

  if (silentInterests.allItems.length > 0) {
    discoveryQuestions.unshift(
      `لاحظنا تصفح العميل لمواضيع إضافية لم يدرجها صراحةً في طلبه (${silentInterests.allItems.slice(0, 2).join("، ")}) — اسأله هل يرغب في دمجها ضمن نطاق المرحلة الأولى.`
    );
  }
  if (estimatorHighlights.length > 0) {
    discoveryQuestions.unshift(
      "استخدم العميل حاسبة التسعير أو الوفورات بنفسه؛ ناقش معه دقة حجم المنشأة وعدد الفروع التي أدخلها لتأكيد التقدير الأنسب."
    );
  }

  const appointmentPhrase = lead.preferredAppointment
    ? ` (موعد المكالمة المفضل: ${lead.preferredAppointment})`
    : "";
  const journeyPhrase =
    journeyEventsCount > 0
      ? ` ورُصد له ${journeyEventsCount} تفاعل/نقرة في المنصة${
          silentInterests.allItems.length > 0
            ? ` منها اهتمام صامت بـ (${silentInterests.allItems.slice(0, 2).join("، ")})`
            : ""
        }.`
      : ".";

  const quickSummary = `تقدمت «${lead.orgName}» (${lead.sector} — ${lead.city}) بطلب يتضمن ${selectedCount} مشكلة/احتياج مختار و${manualCount} بند مستخرج من النص اليدوي للعميل${appointmentPhrase}${
    topInterventionDomains.length > 0
      ? `، وتركزت أبرز المجالات في: ${topInterventionDomains.map((d) => d.label).join("، ")}`
      : ""
  }${journeyPhrase}`;

  const servicesToPresentCombined = Array.from(
    new Set([
      ...topLinkedServices.filter((s) => !s.isNew).slice(0, 4).map((s) => s.title),
      ...silentInterests.allItems.slice(0, 3)
    ])
  );

  const preCallDossier: PreCallPreparationDossier = {
    quickSummary,
    topThreeIssues: primaryProblems.slice(0, 3),
    discoveryQuestions: discoveryQuestions.slice(0, 8),
    documentsToRequest,
    servicesToPresent: servicesToPresentCombined,
    silentInterestServices: silentInterests.allItems,
    estimatorHighlights,
    doNotAssumeList: [
      "لا تفترض أن اختيار العميل لمشكلة يعني تحقق خسارة مالية فعلية قبل الاطلاع على الأرقام.",
      "لا تعِد سؤال العميل عن بيانات أدخلها بالفعل في النموذج (المذكورة في المحور الأول).",
      "لا تقدّم عرض سعر نهائي قبل التحقق من عدد الفروع وحجم البيانات وحالة الإدارات القائمة."
    ],
    preliminaryScopeOutline:
      topLinkedServices.length > 0
        ? `مقترح مبدئي: البدء بجلسة تشخيص مركزة تغطي (${topInterventionDomains
            .map((d) => d.label)
            .join(" + ") || "الأولويات المحددة"})، ثم طرح نطاق تأسيس أو تطوير يشمل: ${servicesToPresentCombined
            .slice(0, 3)
            .join("، ")}.`
        : "مقترح مبدئي: جلسة تشخيصية استكشافية لتحديد النطاق الأنسب."
  };

  // --- اكتمال البيانات ---
  const completenessChecks = [
    { label: "اسم المنشأة", ok: Boolean(lead.orgName && lead.orgName !== "استشارة مهنية") },
    { label: "القطاع والنشاط", ok: Boolean(lead.sector && lead.sector !== "غير محدد") },
    { label: "المدينة", ok: Boolean(lead.city && lead.city !== "غير محددة" && lead.city !== "غير محدد") },
    { label: "عدد الفروع", ok: Boolean(lead.branchesCount) },
    { label: "اسم المسؤول والمسمى", ok: Boolean(lead.contactName && lead.jobTitle) },
    { label: "رقم الجوال", ok: Boolean(lead.phone && lead.phone.length >= 8) },
    { label: "البريد الإلكتروني", ok: Boolean(lead.email && lead.email !== "-") },
    { label: "وصف المشكلة", ok: Boolean(lead.problemDescription && lead.problemDescription.length >= 15) },
    { label: "الخدمات أو التحديات المختارة", ok: Boolean(lead.requestedServiceLabels.length > 0 || selectedProblems.length > 0) },
    { label: "موعد التواصل أو الباقة", ok: Boolean(lead.preferredAppointment || lead.selectedPackage) }
  ];
  const passedChecks = completenessChecks.filter((c) => c.ok).length;
  const dataCompletenessPct = Math.round((passedChecks / completenessChecks.length) * 100);
  const completenessMissingFields = completenessChecks.filter((c) => !c.ok).map((c) => c.label);

  // --- نظام تقييم وأولوية المتابعة (تشغيلي فقط وليس تقييماً ائتمانياً) ---
  const totalW =
    weights.problemCountDiversity +
    weights.problemCriticality +
    weights.clarityOfNeed +
    weights.khutaServiceFit +
    weights.dataCompleteness +
    weights.appointmentUrgency || 100;

  const diversityRatio = Math.min(1, (totalProblemsCount * 0.16) + (domainDistribution.length * 0.14));
  const highRiskCount = riskMap.filter((r) => r.priority === "مرتفع").length;
  const criticalityRatio = Math.min(1, highRiskCount / 3);
  const clarityRatio = Math.min(
    1,
    (rawManualText.length >= 60 ? 0.95 : rawManualText.length >= 25 ? 0.72 : rawManualText.length > 0 ? 0.45 : 0.25) +
      (estimatorHighlights.length > 0 ? 0.15 : 0) +
      (journeyEventsCount >= 5 ? 0.1 : 0)
  );
  const realServiceMatches = recommendations.filter((r) => !r.isNewServiceSuggestion).length;
  const fitRatio = Math.min(1, realServiceMatches / 2.5);
  const completenessRatio = dataCompletenessPct / 100;
  const urgencyRatio = lead.preferredAppointment
    ? lead.preferredAppointment.includes("48") || lead.preferredAppointment.includes("اليوم") || lead.preferredAppointment.includes("غداً")
      ? 1
      : 0.75
    : lead.status === "new"
    ? 0.55
    : 0.3;

  const priorityBreakdown: PriorityBreakdownItem[] = [
    {
      label: "عدد المشكلات وتنوعها",
      weight: weights.problemCountDiversity,
      earned: Math.round(((diversityRatio * weights.problemCountDiversity) / totalW) * 100 * 10) / 10,
      reason: `${totalProblemsCount} مشكلة عبر ${domainDistribution.length} مجالات`
    },
    {
      label: "طبيعة المشكلات وأهميتها",
      weight: weights.problemCriticality,
      earned: Math.round(((criticalityRatio * weights.problemCriticality) / totalW) * 100 * 10) / 10,
      reason: `${highRiskCount} محاور خطر بأولوية مرتفعة`
    },
    {
      label: "وضوح احتياج العميل",
      weight: weights.clarityOfNeed,
      earned: Math.round(((clarityRatio * weights.clarityOfNeed) / totalW) * 100 * 10) / 10,
      reason: rawManualText.length >= 60 ? "وصف يدوي واضح ومفصل" : rawManualText.length > 0 ? "وصف متوسط يحتاج لاستيضاح" : "مقتصر على اختيارات عامة"
    },
    {
      label: "التوافق مع خدمات خُطى",
      weight: weights.khutaServiceFit,
      earned: Math.round(((fitRatio * weights.khutaServiceFit) / totalW) * 100 * 10) / 10,
      reason: `${realServiceMatches} خدمة فعلية مرتبطة بالاحتياج`
    },
    {
      label: "اكتمال البيانات",
      weight: weights.dataCompleteness,
      earned: Math.round(((completenessRatio * weights.dataCompleteness) / totalW) * 100 * 10) / 10,
      reason: `اكتمال ${dataCompletenessPct}% من الحقول الأساسية`
    },
    {
      label: "إلحاح موعد التواصل",
      weight: weights.appointmentUrgency,
      earned: Math.round(((urgencyRatio * weights.appointmentUrgency) / totalW) * 100 * 10) / 10,
      reason: lead.preferredAppointment ? `الموعد: ${lead.preferredAppointment}` : "لم يُحدد موعد مفضل"
    }
  ];

  const priorityScore = Math.min(
    100,
    Math.round(priorityBreakdown.reduce((sum, item) => sum + item.earned, 0))
  );

  let priorityLevel: FollowUpPriorityLevel;
  if (dataCompletenessPct < 45 || totalProblemsCount === 0) {
    priorityLevel = "needs_data";
  } else if (priorityScore >= 72) {
    priorityLevel = "urgent";
  } else if (priorityScore >= 52) {
    priorityLevel = "high";
  } else {
    priorityLevel = "normal";
  }

  return {
    generatedAt: new Date().toISOString().replace("T", " ").slice(0, 19),
    engineVersion: "1.0",
    rawManualText,
    rawAutoPrefix,
    selectedProblems,
    manualProblems,
    primaryProblems,
    correlatedGroups,
    possibleCauses,
    impactMatrix,
    missingInformation,
    riskMap,
    recommendations,
    preCallDossier,
    totalProblemsCount,
    selectedCount,
    manualCount,
    manualRatioPct,
    domainDistribution,
    riskPriorityDistribution,
    topInterventionDomains,
    topLinkedServices,
    dataCompletenessPct,
    completenessMissingFields,
    priorityScore,
    priorityLevel,
    priorityBreakdown
  };
}
