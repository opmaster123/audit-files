// src/services/advancedAnalyticsEngine.ts
// Patent-Grade Advanced Analytics Engine: Real-time Dashboards, Advanced User Analytics & Audit Intelligence

export interface PlatformUsageMetrics {
  dau: number; // Daily Active Users
  wau: number; // Weekly Active Users
  mau: number; // Monthly Active Users
  avgSessionDurationMinutes: number;
  totalApiRequestsToday: number;
  activeConcurrentSessions: number;
  systemHealthScore: number;
  deviceBreakdown: { name: string; percentage: number }[];
  hourlyActivity: { hour: string; activeUsers: number; requests: number }[];
}

export interface LearningAndCpeMetrics {
  totalCpeHoursEarned: number;
  activeLearnersCount: number;
  avgCompletionRate: number;
  certifiedAuditorsCount: number;
  monthlyCpeTrend: { month: string; hoursEarned: number; newCertificates: number }[];
  cpeCategoryDistribution: { category: string; hours: number; percentage: number }[];
}

export interface RevenueAndSubscriptionMetrics {
  mrrSar: number; // Monthly Recurring Revenue
  arrSar: number; // Annual Recurring Revenue
  arpuSar: number; // Avg Revenue Per User
  activeSubscriptionsCount: number;
  subscriptionGrowthRate: number;
  tierDistribution: { tier: string; subscribers: number; revenueSar: number }[];
  revenueMonthlyTrend: { month: string; revenueSar: number; targetSar: number }[];
}

export interface ChurnPredictionItem {
  id: string;
  userName: string;
  organizationName: string;
  role: string;
  churnRiskScore: number; // 0-100%
  riskLevel: "حرج" | "مرتفع" | "متوسط" | "منخفض";
  primaryRiskFactor: string;
  lastActiveDaysAgo: number;
  retentionRecommendationAr: string;
}

export interface CohortAnalysisRow {
  cohortMonth: string;
  initialUsers: number;
  retentionByMonth: number[]; // e.g. [100, 88, 82, 78, 75, 72]
}

export interface ConversionFunnelStep {
  stepIndex: number;
  stepNameAr: string;
  usersCount: number;
  conversionRatePercentage: number;
  dropOffRatePercentage: number;
}

export interface FeedbackSentimentAnalysis {
  overallSentimentScore: number; // 0-100 (e.g. 88% positive)
  totalFeedbackCount: number;
  sentimentBreakdown: { sentiment: "إيجابي (Positive)" | "محايد (Neutral)" | "سلبي (Negative)"; count: number; percentage: number; color: string }[];
  topFeedbackThemes: { themeAr: string; mentionCount: number; sentimentScore: number }[];
  recentFeedbackSamples: {
    id: string;
    auditorName: string;
    organization: string;
    organizationName?: string;
    commentAr: string;
    sentiment: "إيجابي" | "محايد" | "سلبي";
    confidenceScore: number;
    extractedKeywords: string[];
    date: string;
  }[];
}

export interface CommunityNetworkNode {
  id: string;
  labelAr: string;
  category: "لجنة مراجعة" | "فريق تدقيق" | "خبير معتمد" | "جهة تنظيمية";
  connectionsCount: number;
  influenceScore: number;
}

export interface AuditCycleTimeStage {
  stageNameAr: string;
  avgDurationDays: number;
  targetBenchmarkDays: number;
  efficiencyVarianceDays: number;
  completionRate: number;
}

export interface FindingTrendCategory {
  categoryNameAr: string;
  currentYearCount: number;
  previousYearCount: number;
  changeRate: number;
  repeatFindingsCount: number;
  avgResolutionDays: number;
}

// ---------------- DATASETS ----------------

export const PLATFORM_USAGE_METRICS: PlatformUsageMetrics = {
  dau: 1840,
  wau: 6920,
  mau: 21500,
  avgSessionDurationMinutes: 38.5,
  totalApiRequestsToday: 142800,
  activeConcurrentSessions: 342,
  systemHealthScore: 99.4,
  deviceBreakdown: [
    { name: "سطح المكتب (Desktop)", percentage: 74 },
    { name: "الأجهزة اللوحية (Tablet)", percentage: 18 },
    { name: "الهواتف الذكية (Mobile)", percentage: 8 }
  ],
  hourlyActivity: [
    { hour: "08:00", activeUsers: 420, requests: 12500 },
    { hour: "10:00", activeUsers: 1250, requests: 38400 },
    { hour: "12:00", activeUsers: 1680, requests: 51200 },
    { hour: "14:00", activeUsers: 1420, requests: 44000 },
    { hour: "16:00", activeUsers: 890, requests: 26000 },
    { hour: "18:00", activeUsers: 340, requests: 11000 }
  ]
};

export const LEARNING_AND_CPE_METRICS: LearningAndCpeMetrics = {
  totalCpeHoursEarned: 4850,
  activeLearnersCount: 890,
  avgCompletionRate: 84.5,
  certifiedAuditorsCount: 312,
  monthlyCpeTrend: [
    { month: "أبريل", hoursEarned: 620, newCertificates: 38 },
    { month: "مايو", hoursEarned: 840, newCertificates: 54 },
    { month: "يونيو", hoursEarned: 790, newCertificates: 48 },
    { month: "يوليو", hoursEarned: 950, newCertificates: 62 },
    { month: "أغسطس", hoursEarned: 1120, newCertificates: 75 },
    { month: "سبتمبر", hoursEarned: 530, newCertificates: 35 }
  ],
  cpeCategoryDistribution: [
    { category: "المعايير الدولية وأخلاقيات المهنة (IIA 2024)", hours: 1640, percentage: 33.8 },
    { category: "حماية البيانات والأمن السيبراني (PDPL & NCA)", hours: 1280, percentage: 26.4 },
    { category: "الرقابة الداخلية وإدارة المخاطر (COSO)", hours: 1050, percentage: 21.6 },
    { category: "الذكاء الاصطناعي والتحليلات المتقدمة (AI)", hours: 880, percentage: 18.2 }
  ]
};

export const REVENUE_AND_SUBSCRIPTION_METRICS: RevenueAndSubscriptionMetrics = {
  mrrSar: 485000,
  arrSar: 5820000,
  arpuSar: 2255,
  activeSubscriptionsCount: 215,
  subscriptionGrowthRate: 18.4,
  tierDistribution: [
    { tier: "الجهات الحكومية والسيادية (Enterprise Gov)", subscribers: 48, revenueSar: 240000 },
    { tier: "البنوك والشركات المدرجة (Enterprise CMA)", subscribers: 72, revenueSar: 180000 },
    { tier: "الشركات المتوسطة والقطاع الثالث (Pro / NGO)", subscribers: 95, revenueSar: 65000 }
  ],
  revenueMonthlyTrend: [
    { month: "أبريل", revenueSar: 380000, targetSar: 350000 },
    { month: "مايو", revenueSar: 410000, targetSar: 390000 },
    { month: "يونيو", revenueSar: 435000, targetSar: 420000 },
    { month: "يوليو", revenueSar: 460000, targetSar: 450000 },
    { month: "أغسطس", revenueSar: 485000, targetSar: 470000 },
    { month: "سبتمبر (توقعات)", revenueSar: 520000, targetSar: 500000 }
  ]
};

export const CHURN_PREDICTION_DATA: ChurnPredictionItem[] = [
  {
    id: "CHURN-01",
    userName: "م. فهد القحطاني",
    organizationName: "شركة الرواد للتجارة والتوزيع",
    role: "رئيس قسم التدقيق الميداني",
    churnRiskScore: 78,
    riskLevel: "حرج",
    primaryRiskFactor: "انخفاض معدل تسجيل الدخول بنسبة 65% في آخر 20 يوماً وعدم إنشاء أوراق عمل جديدة.",
    lastActiveDaysAgo: 18,
    retentionRecommendationAr: "جدولة جلسة دعم فني استشارية وتقديم ورشة عمل مخصصة حول أتمتة اختبارات الـ 5C."
  },
  {
    id: "CHURN-02",
    userName: "أ. منى الدوسري",
    organizationName: "مجموعة البناء القابضة",
    role: "أخصائي حوكمة وامتثال",
    churnRiskScore: 54,
    riskLevel: "مرتفع",
    primaryRiskFactor: "استخدام وحدة التقارير فقط دون تفعيل الربط التلقائي بقاعدة البيانات التشريعية.",
    lastActiveDaysAgo: 8,
    retentionRecommendationAr: "إرسال دليل استرشادي حول ميزة المطابقة الدلالية الذكية للضوابط وتفعيل تنبيهات أم القرى."
  },
  {
    id: "CHURN-03",
    userName: "د. خالد السبيعي",
    organizationName: "مؤسسة الأفق للرعاية الصحية",
    role: "مدير المخاطر المؤسسية",
    churnRiskScore: 28,
    riskLevel: "متوسط",
    primaryRiskFactor: "انتهاء دورة التدقيق السنوية مع بقاء 3 تراخيص غير مستخدمة من إجمالي 10.",
    lastActiveDaysAgo: 3,
    retentionRecommendationAr: "تقديم خطة توسع لإشراك أعضاء لجان المراجعة في لوحة القيادة الاستشرافية للمجلس."
  }
];

export const COHORT_RETENTION_DATA: CohortAnalysisRow[] = [
  { cohortMonth: "يناير 2026", initialUsers: 140, retentionByMonth: [100, 92, 88, 85, 82, 80] },
  { cohortMonth: "فبراير 2026", initialUsers: 165, retentionByMonth: [100, 94, 89, 86, 84, 0] },
  { cohortMonth: "مارس 2026", initialUsers: 190, retentionByMonth: [100, 95, 91, 88, 0, 0] },
  { cohortMonth: "أبريل 2026", initialUsers: 210, retentionByMonth: [100, 96, 93, 0, 0, 0] },
  { cohortMonth: "مايو 2026", initialUsers: 250, retentionByMonth: [100, 97, 0, 0, 0, 0] },
  { cohortMonth: "يونيو 2026", initialUsers: 285, retentionByMonth: [100, 0, 0, 0, 0, 0] }
];

export const CONVERSION_FUNNEL_STEPS: ConversionFunnelStep[] = [
  { stepIndex: 1, stepNameAr: "زيارة المنصة واستعراض الحلول (Landing Page)", usersCount: 12500, conversionRatePercentage: 100, dropOffRatePercentage: 0 },
  { stepIndex: 2, stepNameAr: "التسجيل أو الدخول عبر النفاذ الوطني (Sign up / NSSO)", usersCount: 4200, conversionRatePercentage: 33.6, dropOffRatePercentage: 66.4 },
  { stepIndex: 3, stepNameAr: "إنشاء أول خطة تدقيق وربط الكونية (First Audit Plan)", usersCount: 2850, conversionRatePercentage: 67.8, dropOffRatePercentage: 32.2 },
  { stepIndex: 4, stepNameAr: "إكمال ورقة عمل 5C وإصدار تقرير بالذكاء الاصطناعي (Active Engagement)", usersCount: 1980, conversionRatePercentage: 69.4, dropOffRatePercentage: 30.6 },
  { stepIndex: 5, stepNameAr: "الترقية للباقة المؤسسية والربط الحكومي (Enterprise Conversion)", usersCount: 620, conversionRatePercentage: 31.3, dropOffRatePercentage: 68.7 }
];

export const FEEDBACK_SENTIMENT_DATA: FeedbackSentimentAnalysis = {
  overallSentimentScore: 89.2,
  totalFeedbackCount: 1420,
  sentimentBreakdown: [
    { sentiment: "إيجابي (Positive)", count: 1210, percentage: 85.2, color: "#10b981" },
    { sentiment: "محايد (Neutral)", count: 155, percentage: 10.9, color: "#64748b" },
    { sentiment: "سلبي (Negative)", count: 55, percentage: 3.9, color: "#f43f5e" }
  ],
  topFeedbackThemes: [
    { themeAr: "دقة صياغة الملاحظات بلغة عربية فصحى (AI 5C)", mentionCount: 480, sentimentScore: 96 },
    { themeAr: "سرعة استخراج قيود الـ ERP وكشف الشذوذ", mentionCount: 390, sentimentScore: 92 },
    { themeAr: "المزامنة اللحظية مع نفاذ وبوابات الأنظمة السعودية", mentionCount: 310, sentimentScore: 94 },
    { themeAr: "سهولة احتساب وتتبع ساعات الـ CPE المعتمدة", mentionCount: 240, sentimentScore: 90 }
  ],
  recentFeedbackSamples: [
    {
      id: "FDB-01",
      auditorName: "د. عمر الشريف",
      organization: "مصرف الإنماء",
      organizationName: "مصرف الإنماء",
      commentAr: "توليد تقارير لجان المراجعة باللغة العربية الفصحى اختصر علينا ما لا يقل عن 60% من وقت الصياغة اليدوية، والربط مع معايير IIA 2024 دقيق جداً.",
      sentiment: "إيجابي",
      confidenceScore: 98,
      extractedKeywords: ["تقارير لجان المراجعة", "اختصار 60% من الوقت", "IIA 2024"],
      date: "اليوم 06:30 ص"
    },
    {
      id: "FDB-02",
      auditorName: "أ. سارة المنصور",
      organization: "صندوق الاستثمارات العامة",
      organizationName: "صندوق الاستثمارات العامة",
      commentAr: "المصادقة عبر النفاذ الوطني سريعة ومريحة، وخزنة الأدلة ببصمة SHA-256 تمنح الثقة الكاملة في سلامة ملفات الفحص.",
      sentiment: "إيجابي",
      confidenceScore: 95,
      extractedKeywords: ["النفاذ الوطني", "خزنة الأدلة", "SHA-256"],
      date: "اليوم 05:15 ص"
    },
    {
      id: "FDB-03",
      auditorName: "م. خالد الحربي",
      organization: "شركة التعدين العربية",
      organizationName: "شركة التعدين العربية",
      commentAr: "نحتاج إلى إضافة المزيد من موصلات قواعد البيانات القديمة إلى جانب SAP و Oracle.",
      sentiment: "محايد",
      confidenceScore: 78,
      extractedKeywords: ["موصلات قواعد البيانات", "SAP", "Oracle"],
      date: "أمس 04:00 م"
    }
  ]
};

export const COMMUNITY_NETWORK_NODES: CommunityNetworkNode[] = [
  { id: "NODE-CMA", labelAr: "لجان المراجعة بالشركات المدرجة (CMA Clusters)", category: "لجنة مراجعة", connectionsCount: 142, influenceScore: 94 },
  { id: "NODE-SAIA", labelAr: "الجمعية السعودية للمراجعين الداخليين (SAIA Hub)", category: "جهة تنظيمية", connectionsCount: 280, influenceScore: 98 },
  { id: "NODE-BIG4", labelAr: "مكاتب المراجعة الكبرى والمستشارون المعتمدون", category: "خبير معتمد", connectionsCount: 195, influenceScore: 90 },
  { id: "NODE-GOV", labelAr: "إدارات المراجعة بالقطاع الحكومي وإكسبرو", category: "فريق تدقيق", connectionsCount: 220, influenceScore: 92 },
  { id: "NODE-NGO", labelAr: "حوكمة القطاع الثالث والجمعيات الأهلية", category: "فريق تدقيق", connectionsCount: 110, influenceScore: 82 }
];

export const AUDIT_CYCLE_TIME_STAGES: AuditCycleTimeStage[] = [
  { stageNameAr: "1. التخطيط الذكي وتحديد النطاق (Planning)", avgDurationDays: 2.4, targetBenchmarkDays: 5.0, efficiencyVarianceDays: -2.6, completionRate: 98 },
  { stageNameAr: "2. الفحص الميداني واستخراج العينات (Fieldwork & MUS)", avgDurationDays: 4.8, targetBenchmarkDays: 10.0, efficiencyVarianceDays: -5.2, completionRate: 94 },
  { stageNameAr: "3. توثيق أوراق العمل 5C والأدلة المشفرة (Workpapers)", avgDurationDays: 2.1, targetBenchmarkDays: 6.0, efficiencyVarianceDays: -3.9, completionRate: 96 },
  { stageNameAr: "4. صياغة التقرير العربي ومراجعة الجودة (Reporting & QA)", avgDurationDays: 1.8, targetBenchmarkDays: 4.5, efficiencyVarianceDays: -2.7, completionRate: 92 },
  { stageNameAr: "5. اعتماد لجنة المراجعة ومتابعة التوصيات (Executive Sign-off)", avgDurationDays: 3.1, targetBenchmarkDays: 7.0, efficiencyVarianceDays: -3.9, completionRate: 90 }
];

export const FINDING_TRENDS_DATA: FindingTrendCategory[] = [
  { categoryNameAr: "الأمن السيبراني وحماية البيانات (PDPL/NCA)", currentYearCount: 42, previousYearCount: 68, changeRate: -38.2, repeatFindingsCount: 3, avgResolutionDays: 18 },
  { categoryNameAr: "المشتريات والعقود الحكومية (اعتماد وإكسبرو)", currentYearCount: 31, previousYearCount: 45, changeRate: -31.1, repeatFindingsCount: 2, avgResolutionDays: 24 },
  { categoryNameAr: "الامتثال الزكوي والضريبي والفوترة (ZATCA)", currentYearCount: 19, previousYearCount: 38, changeRate: -50.0, repeatFindingsCount: 1, avgResolutionDays: 12 },
  { categoryNameAr: "فصل المهام والصلاحيات في الـ ERP (SOD Matrix)", currentYearCount: 26, previousYearCount: 34, changeRate: -23.5, repeatFindingsCount: 4, avgResolutionDays: 15 },
  { categoryNameAr: "حوكمة لجان المراجعة وإفصاحات السوق (CMA)", currentYearCount: 14, previousYearCount: 22, changeRate: -36.4, repeatFindingsCount: 0, avgResolutionDays: 9 }
];

// ---------------- ALGORITHMIC HELPERS ----------------

/**
 * Calculates real-time total average audit cycle time in days
 */
export function calculateAverageAuditCycleTime(): { totalDays: number; benchmarkDays: number; totalSavingsDays: number; efficiencyGainPercentage: number } {
  const totalDays = AUDIT_CYCLE_TIME_STAGES.reduce((acc, s) => acc + s.avgDurationDays, 0);
  const benchmarkDays = AUDIT_CYCLE_TIME_STAGES.reduce((acc, s) => acc + s.targetBenchmarkDays, 0);
  const totalSavingsDays = benchmarkDays - totalDays;
  const efficiencyGainPercentage = Math.round((totalSavingsDays / benchmarkDays) * 100);

  return {
    totalDays: parseFloat(totalDays.toFixed(1)),
    benchmarkDays: parseFloat(benchmarkDays.toFixed(1)),
    totalSavingsDays: parseFloat(totalSavingsDays.toFixed(1)),
    efficiencyGainPercentage
  };
}
