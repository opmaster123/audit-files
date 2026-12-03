// frontend/src/data/serviceDecisionTypes.ts
// =========================================================================
// أنواع بيانات قالب عرض الخدمة والتسعير واتخاذ القرار (16 خدمة استشارية)
// عربية صافية • بيانات واقعية • صفر اختصارات إنجليزية
// =========================================================================

export type ServiceDecisionTierId = "diagnostic" | "full_setup" | "retainer";

export interface ServiceDecisionCorePain {
  title: string;
  desc: string;
}

export interface ServiceDecisionAudienceFit {
  id: string;
  title: string;
  range: string;
  badge: string;
  tone: "emerald" | "sky" | "amber";
  summary: string;
}

export interface ServiceDecisionSectorCase {
  id: string;
  title: string;
  pains: string[];
  fixes: string[];
  expectedImpact: string;
}

export interface ServiceDecisionWorkstream {
  num: string;
  title: string;
  action: string;
  impact: string;
}

export interface ServiceDecisionDeliverable {
  title: string;
  format: string;
  desc: string;
}

export interface ServiceSampleTableTab {
  id: string;
  label: string;
  kind: "table";
  headers: string[];
  rows: string[][];
}

export interface ServiceSampleKpiTab {
  id: string;
  label: string;
  kind: "kpi";
  items: Array<{
    label: string;
    value: string;
    target: string;
    tone: "emerald" | "sky" | "amber" | "violet";
  }>;
}

export type ServiceDecisionSampleTab = ServiceSampleTableTab | ServiceSampleKpiTab;

export interface ServiceDecisionTimelineWeek {
  week: string;
  title: string;
  desc: string;
}

export interface ServiceDecisionTier {
  id: ServiceDecisionTierId;
  title: string;
  subtitle: string;
  badge?: string;
  priceHeadline: string;
  durationBase: string;
  features: string[];
  paymentSummary: string;
  upgradeNote?: string;
  baseMin: number;
  baseMax: number;
  isMonthly?: boolean;
}

export interface ServiceDecisionTeamRole {
  name: string;
  role: string;
  bio: string;
}

export interface ServiceDecisionGuarantee {
  title: string;
  desc: string;
}

export interface ServiceDecisionProfile {
  serviceId: string;
  orderNumber: string;
  trackBadge: string;
  titleAr: string;
  heroSubtitle: string;
  heroPriceLine1: string;
  heroPriceLine2: string;
  heroDurationLine1: string;
  heroDurationLine2: string;
  heroDeliverablesLine1: string;
  heroDeliverablesLine2: string;
  whatIsIt: string;
  whatIsItFootnote: string;
  corePains: ServiceDecisionCorePain[];
  audienceFits: ServiceDecisionAudienceFit[];
  whenNotNeeded: string;
  sectorCases: ServiceDecisionSectorCase[];
  workstreams: ServiceDecisionWorkstream[];
  deliverables: ServiceDecisionDeliverable[];
  sampleTabs: ServiceDecisionSampleTab[];
  timelineWeeks: ServiceDecisionTimelineWeek[];
  timelineStartRule: string;
  timelineDelayFactors: string;
  tiers: ServiceDecisionTier[];
  retainerSetupBase: number;
  priceFactors: string[];
  teamRoles: ServiceDecisionTeamRole[];
  guarantees: ServiceDecisionGuarantee[];
}

export const SHARED_SERVICE_GUARANTEES: ServiceDecisionGuarantee[] = [
  {
    title: "جولتا تعديل مجانيتان على كل مخرج",
    desc: "نراجع معك كل وثيقة ونعدّلها وفق ملاحظات فريقك حتى تكون جاهزة للتطبيق الفعلي دون رسوم إضافية."
  },
  {
    title: "30 يوماً دعم متابعة بعد التسليم",
    desc: "في خيار التأسيس المتكامل، نرافق فريقك شهراً كاملاً للإجابة عن استفسارات التطبيق وتثبيت الإجراءات."
  },
  {
    title: "دفعات مرتبطة باعتماد المخرجات",
    desc: "لا تُسدَّد الدفعة الأخيرة إلا بعد تسليم واعتماد كافة المخرجات المتفق عليها في نطاق العمل."
  },
  {
    title: "مرونة التعديل أو الإيقاف بدون تعقيد",
    desc: "في المرافقة الشهرية يمكنك التعديل أو الإيقاف بإشعار مسبق مدته 30 يوماً دون شروط جزائية."
  },
  {
    title: "سرية تامة واتفاقية مكتوبة",
    desc: "لا يُشترط إرسال أي ملفات حساسة قبل توقيع اتفاقية سرية وعدم إفصاح مكتوبة تحمي بيانات منشأتك."
  }
];
