import {
  AssistantFunctionKey,
  AccessibleEngagementContext,
  AccessibleDocumentContext,
  AiChatMessage,
  AiGovernanceComplianceSnapshot,
} from "./smart-audit-ai-assistant-types";

// ============================================================================
// 1. METADATA FOR ALL 16 SPECIALIZED ASSISTANT FUNCTIONS
// ============================================================================
export interface AssistantFunctionMeta {
  key: AssistantFunctionKey;
  titleAr: string;
  titleEn: string;
  category: "PLANNING_SETUP" | "EXECUTION_ANALYTICS" | "REPORTING_GOVERNANCE";
  categoryLabelAr: string;
  categoryLabelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  suggestedPromptAr: string;
  suggestedPromptEn: string;
  iconName: string;
}

export const ASSISTANT_FUNCTIONS_LIST: AssistantFunctionMeta[] = [
  {
    key: "GREENFIELD_SETUP",
    titleAr: "مساعد تأسيس إدارة المراجعة الداخلية",
    titleEn: "Internal Audit Department Greenfield Setup",
    category: "PLANNING_SETUP",
    categoryLabelAr: "التأسيس والتخطيط الاستراتيجي",
    categoryLabelEn: "Setup & Strategic Planning",
    descriptionAr: "صياغة ميثاق المراجعة، تحديد التبعية المزدوجة، تقدير حجم الفريق، وبناء الأدلة التشغيلية وفق معايير GIAS 2024.",
    descriptionEn: "Drafting internal audit charter, defining dual reporting lines, sizing audit team, and establishing manuals per GIAS 2024.",
    suggestedPromptAr: "اقترح هيكلاً تنظيمياً وخطة عمل لتأسيس إدارة المراجعة الداخلية لشركة مساهمة وفق متطلبات هيئة السوق المالية ومعايير GIAS 2024.",
    suggestedPromptEn: "Recommend an organizational structure and roadmap to set up an internal audit function for a public entity adhering to CMA and GIAS 2024.",
    iconName: "Building2",
  },
  {
    key: "RISK_ASSESSMENT",
    titleAr: "مساعد تقييم المخاطر",
    titleEn: "Risk Assessment & Scoring Assistant",
    category: "PLANNING_SETUP",
    categoryLabelAr: "التأسيس والتخطيط الاستراتيجي",
    categoryLabelEn: "Setup & Strategic Planning",
    descriptionAr: "احتساب درجات الخطر الكامن والمتبقي (مصفوفة 5×5)، ربط مؤشرات الإنذار المبكر (KRI)، وتحليل سرعة الخطر.",
    descriptionEn: "Calculate inherent and residual risk scores (5x5 matrix), map Key Risk Indicators (KRIs), and analyze risk velocity.",
    suggestedPromptAr: "حلل المخاطر التشغيلية والمالية في دورة المشتريات وقدم تصنيفاً للخطر الكامن والمتبقي مع مؤشرات الإنذار المبكر المقترحة.",
    suggestedPromptEn: "Analyze operational and financial risks in the procurement cycle and provide inherent and residual scores with recommended KRIs.",
    iconName: "ShieldAlert",
  },
  {
    key: "ANNUAL_PLAN",
    titleAr: "مساعد بناء الخطة السنوية",
    titleEn: "Annual Risk-Based Audit Plan Builder",
    category: "PLANNING_SETUP",
    categoryLabelAr: "التأسيس والتخطيط الاستراتيجي",
    categoryLabelEn: "Setup & Strategic Planning",
    descriptionAr: "تحديد نطاق مجتمع المراجعة (Audit Universe)، موازنة ساعات العمل والموارد، ودورية الفحص المبنية على المخاطر.",
    descriptionEn: "Define audit universe boundaries, balance working hours and personnel budget, and schedule multi-year audit frequencies.",
    suggestedPromptAr: "قم ببناء مسودة خطة مراجعة سنوية لـ 8 إدارات مع توزيع 1200 ساعة عمل معتمدة وتحديد دورية الفحص استناداً لدرجة الخطر.",
    suggestedPromptEn: "Generate an annual risk-based audit plan draft for 8 departments allocating 1,200 audit hours based on risk scores.",
    iconName: "Calendar",
  },
  {
    key: "AUDIT_PROGRAM",
    titleAr: "مساعد إعداد برنامج المراجعة",
    titleEn: "Audit Work Program Formulation",
    category: "PLANNING_SETUP",
    categoryLabelAr: "التأسيس والتخطيط الاستراتيجي",
    categoryLabelEn: "Setup & Strategic Planning",
    descriptionAr: "صياغة أهداف الفحص، حدود النطاق، خطوات المراجعة الميدانية المتسلسلة، وأحجام العينات المقترحة.",
    descriptionEn: "Formulate engagement objectives, scoping boundaries, sequential fieldwork test steps, and recommended sample sizes.",
    suggestedPromptAr: "أعد برنامج مراجعة تفصيلياً لفحص ضوابط صرف المستحقات والتحويلات المالية في إدارة الخزينة يتضمن 6 خطوات اختبار.",
    suggestedPromptEn: "Develop a detailed audit work program for testing treasury payment controls and funds transfers containing 6 sequential steps.",
    iconName: "ListChecks",
  },
  {
    key: "TEST_PROCEDURES",
    titleAr: "مساعد اقتراح إجراءات الاختبار",
    titleEn: "Audit Test Procedures Suggestion",
    category: "EXECUTION_ANALYTICS",
    categoryLabelAr: "التنفيذ والتحليلات الميدانية",
    categoryLabelEn: "Execution & Field Analytics",
    descriptionAr: "اقتراح اختبارات ملاءمة التصميم (TOD) واختبارات الفاعلية التشغيلية (TOE) بناءً على وصف الضابط الرقابي.",
    descriptionEn: "Suggest Test of Design (TOD) and Test of Operating Effectiveness (TOE) procedures tailored to control descriptions.",
    suggestedPromptAr: "اقترح إجراءات اختبار فاعلية تشغيلية (TOE) لضابط المطابقة الثلاثية في نظام ERP مع تحديد حجم العينة وفق مستوى ثقة 95%.",
    suggestedPromptEn: "Recommend Test of Operating Effectiveness (TOE) procedures for ERP 3-way matching control with 95% confidence sample sizing.",
    iconName: "FileCheck2",
  },
  {
    key: "DATA_ANALYTICS",
    titleAr: "مساعد تحليل البيانات وكشف الشذوذ",
    titleEn: "Data Analytics & Anomaly Detection",
    category: "EXECUTION_ANALYTICS",
    categoryLabelAr: "التنفيذ والتحليلات الميدانية",
    categoryLabelEn: "Execution & Field Analytics",
    descriptionAr: "تطبيق قانون بنفورد (Benford's Law)، كشف تجزئة أوامر الشراء، وفحص الدفعات المكررة في مجتمع العمليات كاملاً.",
    descriptionEn: "Run Benford's Law distribution analysis, detect split purchase orders, and uncover duplicate vendor payments across 100% data.",
    suggestedPromptAr: "طبق تحليل قانون بنفورد على سجل مدفوعات الموردين البالغ 1,540 عملية، وحدد الأرقام التي تشير إلى شذوذ إحصائي محتمل.",
    suggestedPromptEn: "Run Benford's Law analysis on the 1,540 vendor payment dataset and identify digits indicating potential statistical anomalies.",
    iconName: "TrendingUp",
  },
  {
    key: "DOCUMENT_SUMMARY",
    titleAr: "مساعد تلخيص المستندات الرقابية",
    titleEn: "Regulatory & Audit Document Summarizer",
    category: "EXECUTION_ANALYTICS",
    categoryLabelAr: "التنفيذ والتحليلات الميدانية",
    categoryLabelEn: "Execution & Field Analytics",
    descriptionAr: "استخلاص الملخص التنفيذي، التزامات الحوكمة، ومخاطر العقود واللوائح التنظيمية مع بيان أرقام الصفحات والبنود.",
    descriptionEn: "Extract executive summaries, governance obligations, and key risk exposures from complex contracts and regulatory bylaws.",
    suggestedPromptAr: "لخص اتفاقية الخدمات الاستشارية البالغة 45 صفحة واستخرج التزامات المخرجات وشروط السداد وغرامات التأخير بدقة.",
    suggestedPromptEn: "Summarize the 45-page master consulting agreement highlighting deliverable milestones, payment terms, and delay penalties.",
    iconName: "FileText",
  },
  {
    key: "POLICY_ANALYSIS",
    titleAr: "مساعد تحليل السياسات والإجراءات",
    titleEn: "Policy & SOP Governance Analyzer",
    category: "EXECUTION_ANALYTICS",
    categoryLabelAr: "التنفيذ والتحليلات الميدانية",
    categoryLabelEn: "Execution & Field Analytics",
    descriptionAr: "تقييم شمولية السياسة، وضوح الصلاحيات، الفصل بين المهام (SoD)، والتوافق مع متطلبات الجهات الرقابية.",
    descriptionEn: "Assess policy completeness, enforceability, Segregation of Duties (SoD), and alignment with regulatory frameworks.",
    suggestedPromptAr: "حلل سياسة المشتريات المعمول بها حالياً وحدد ما إذا كانت تتوافق مع نظام المنافسات الحكومية وتكفل الفصل التام بين المهام.",
    suggestedPromptEn: "Analyze the current corporate procurement policy and assess alignment with public tender laws and strict Segregation of Duties.",
    iconName: "Scale",
  },
  {
    key: "CROSS_DOC_CONTRADICTION",
    titleAr: "مساعد تحديد التناقضات بين الوثائق",
    titleEn: "Cross-Document Inconsistency Detector",
    category: "EXECUTION_ANALYTICS",
    categoryLabelAr: "التنفيذ والتحليلات الميدانية",
    categoryLabelEn: "Execution & Field Analytics",
    descriptionAr: "مضاهاة العقد بأمر الشراء، أو مقارنة اللائحة الداخلية بمصفوفة الصلاحيات لكشف التعارضات والتجاوزات الإدارية.",
    descriptionEn: "Cross-compare contracts vs purchase orders, or bylaws vs delegation matrices to uncover conflicts and authority breaches.",
    suggestedPromptAr: "قارن بين مصفوفة الصلاحيات المالية (DoA) ولائحة المشتريات واكتشف أي تضارب في حدود صلاحيات التعميد المباشر.",
    suggestedPromptEn: "Cross-examine Delegation of Authority (DoA) against procurement policy to identify conflicting approval spending limits.",
    iconName: "AlertTriangle",
  },
  {
    key: "FINDING_CATEGORIZATION",
    titleAr: "مساعد تصنيف الملاحظات الرقابية",
    titleEn: "Audit Finding Risk Rating & Categorization",
    category: "REPORTING_GOVERNANCE",
    categoryLabelAr: "التقارير والحوكمة والجودة",
    categoryLabelEn: "Reporting & Governance",
    descriptionAr: "تقييم درجة الأهمية (حرجة، عالية، متوسطة، منخفضة) بناءً على الأثر المالي، الامتثال النظامي، والتعرض للسمعة.",
    descriptionEn: "Grade observations (Critical, High, Medium, Low) based on quantifiable financial loss, compliance fines, and reputation impact.",
    suggestedPromptAr: "لدينا ملاحظة تتعلق بعدم إلغاء حسابات 12 موظفاً مستقيلاً في نظام ERP الرئيسي. كيف يُصنف مستوى خطورتها ولماذا؟",
    suggestedPromptEn: "We noted failure to revoke active ERP accounts for 12 terminated employees. What risk grade should be assigned and why?",
    iconName: "Award",
  },
  {
    key: "ROOT_CAUSE_ANALYSIS",
    titleAr: "مساعد تحليل الأسباب الجذرية",
    titleEn: "Root Cause Analysis (5-Whys / Fishbone)",
    category: "REPORTING_GOVERNANCE",
    categoryLabelAr: "التقارير والحوكمة والجودة",
    categoryLabelEn: "Reporting & Governance",
    descriptionAr: "تطبيق منهجية الأسئلة الخمسة (5-Whys) ومخطط إيشيكاوا للتمييز بين الأعراض السطحية والخلل المؤسسي العميق.",
    descriptionEn: "Execute 5-Whys and Ishikawa fishbone techniques to distinguish superficial symptoms from systemic organizational failures.",
    suggestedPromptAr: "طبق منهجية 5-Whys للوصول للسبب الجذري لملاحظة: تكرار فروقات الجرد في مستودع المواد الكيميائية بقيمة 600 ألف ريال.",
    suggestedPromptEn: "Apply 5-Whys methodology to determine root cause for recurring inventory variances of 600,000 SAR in the chemicals warehouse.",
    iconName: "GitCommit",
  },
  {
    key: "RECOMMENDATIONS_DRAFTING",
    titleAr: "مساعد صياغة التوصيات الذكية (SMART)",
    titleEn: "SMART Actionable Recommendation Drafter",
    category: "REPORTING_GOVERNANCE",
    categoryLabelAr: "التقارير والحوكمة والجودة",
    categoryLabelEn: "Reporting & Governance",
    descriptionAr: "صياغة توصيات محددة، قابلة للقياس، واقعية، ذات صلة بالسبب الجذري، ومحددة بإطار زمني ومسؤول واضح.",
    descriptionEn: "Draft specific, measurable, achievable, relevant, and time-bound recommendations directly addressing root causes.",
    suggestedPromptAr: "صغ توصية تصحيحية ذكية SMART لمعالجة ثغرة غياب المصادقة الثنائية في بوابات التحويلات البنكية الخارجية.",
    suggestedPromptEn: "Formulate a SMART corrective recommendation to address the lack of dual-authorization on external banking transfer portals.",
    iconName: "Lightbulb",
  },
  {
    key: "EXECUTIVE_REPORTING",
    titleAr: "مساعد إعداد التقارير التنفيذية (5Cs)",
    titleEn: "Executive Audit Report Generator (5Cs Model)",
    category: "REPORTING_GOVERNANCE",
    categoryLabelAr: "التقارير والحوكمة والجودة",
    categoryLabelEn: "Reporting & Governance",
    descriptionAr: "توليد مصفوفة الملاحظة المتكاملة: الحالة (Condition)، المعيار (Criteria)، السبب (Cause)، الأثر (Consequence)، والتوصية (Action).",
    descriptionEn: "Generate structured 5Cs audit findings: Condition, Criteria, Cause, Consequence, and Corrective Action.",
    suggestedPromptAr: "صغ تقريراً تنفيذياً لملاحظة ترسية عقد توريد بدون منافسة لمورد غير معتمد وفق نموذج العناصر الخمسة 5Cs.",
    suggestedPromptEn: "Draft an executive finding report for an uncompetitive single-source contract award using the standardized 5Cs structure.",
    iconName: "FileOutput",
  },
  {
    key: "REMEDIATION_TRACKING",
    titleAr: "مساعد متابعة خطط المعالجة والتأخيرات",
    titleEn: "Remediation & Corrective Action Tracker",
    category: "REPORTING_GOVERNANCE",
    categoryLabelAr: "التقارير والحوكمة والجودة",
    categoryLabelEn: "Reporting & Governance",
    descriptionAr: "تحليل أعمار التوصيات المتأخرة، كشف تعثر المعالجة، والتحقق من كفاية أدلة الإغلاق قبل الاعتماد النهائي.",
    descriptionEn: "Analyze aging of overdue actions, identify stalled remediation, and evaluate adequacy of closure evidence.",
    suggestedPromptAr: "حلل سجل الملاحظات المتأخرة وصنفها حسب أيام التأخير واقترح مسار التصعيد للجنة المراجعة وفق معايير الحوكمة.",
    suggestedPromptEn: "Analyze the overdue remediation register, categorize by delay days, and recommend an audit committee escalation roadmap.",
    iconName: "Clock",
  },
  {
    key: "QUALITY_QAIP",
    titleAr: "مساعد تقييم الجودة وبرنامج QAIP",
    titleEn: "Quality Assurance & Conformance (QAIP)",
    category: "REPORTING_GOVERNANCE",
    categoryLabelAr: "التقارير والحوكمة والجودة",
    categoryLabelEn: "Reporting & Governance",
    descriptionAr: "فحص مدى مطابقة المهمة لمعايير GIAS 2024، تقييم تثليث الأدلة، ومنع منح مطابقة كاملة بدون أدلة موضوعية كافية.",
    descriptionEn: "Assess engagement compliance with GIAS 2024, test evidence triangulation, and block full conformance without objective evidence.",
    suggestedPromptAr: "قيم مدى جاهزية أوراق عمل مهمة المراجعة للتقييم الخارجي المستقل للجودة (EQA) وحدد الفجوات التوثيقية المحتملة.",
    suggestedPromptEn: "Evaluate readiness of audit engagement workpapers for External Quality Assessment (EQA) and identify documentation gaps.",
    iconName: "ShieldCheck",
  },
  {
    key: "AUDIT_COMMITTEE_PACK",
    titleAr: "مساعد إعداد حزم اجتماعات لجنة المراجعة",
    titleEn: "Audit Committee Meeting Pack Builder",
    category: "REPORTING_GOVERNANCE",
    categoryLabelAr: "التقارير والحوكمة والجودة",
    categoryLabelEn: "Reporting & Governance",
    descriptionAr: "إعداد الملخص التنفيذي، لوحة الملاحظات الحرجة، رادار المخاطر الناشئة، ومسودة جدول الأعمال الرسمي للجلسة.",
    descriptionEn: "Compile executive brief, critical findings matrix, emerging risk radar, and official meeting agenda draft for the Audit Committee.",
    suggestedPromptAr: "أعد مسودة حزمة الاجتماع الفصلي للجنة المراجعة (Q1 2026) تتضمن ملخص الرأي الرقابي، التوصيات المتأخرة، والمخاطر السيبرانية.",
    suggestedPromptEn: "Prepare a draft quarterly Audit Committee pack (Q1 2026) summarizing audit opinion, overdue actions, and emerging cyber risks.",
    iconName: "Landmark",
  },
];

// ============================================================================
// 2. ACTIVE ENGAGEMENT CONTEXTS & RBAC DATA
// ============================================================================
export const INITIAL_ENGAGEMENTS_CONTEXTS: AccessibleEngagementContext[] = [
  {
    id: "ENG-2026-001",
    code: "ENG-PROC-26-01",
    titleAr: "مراجعة دورة المشتريات والعقود وسلاسل الإمداد (Q1 2026)",
    titleEn: "Procure-to-Pay & Supply Chain Audit (Q1 2026)",
    department: "إدارة المشتريات والعقود",
    auditorRole: "مدقق رئيسي معتمد (Lead Auditor)",
    clearanceLevel: "CONFIDENTIAL",
    authorizedDocumentIds: ["DOC-POL-PROC-01", "DOC-DOA-2026", "DOC-CONT-SAMPLE-44", "DOC-ERP-LOGS-Q1"],
  },
  {
    id: "ENG-2026-002",
    code: "ENG-TRSY-26-02",
    titleAr: "تدقيق عمليات إدارة الخزينة والسيولة والتحويلات المصرفية",
    titleEn: "Treasury Operations & Bank Transfers Audit",
    department: "الإدارة المالية والخزينة",
    auditorRole: "أخصائي تدقيق مالي أول (Senior Financial Auditor)",
    clearanceLevel: "HIGHLY_CONFIDENTIAL",
    authorizedDocumentIds: ["DOC-POL-TRSY-02", "DOC-BANK-RECON-JAN", "DOC-SWIFT-TRANSFERS"],
  },
  {
    id: "ENG-2026-003",
    code: "ENG-CYBR-26-03",
    titleAr: "فحص ضوابط الأمن السيبراني والنسخ الاحتياطي وحماية البيانات",
    titleEn: "Cybersecurity Controls & Disaster Recovery Audit",
    department: "تقنية المعلومات والأمن السيبراني",
    auditorRole: "مدقق نظم معلومات CISA (IT Audit Specialist)",
    clearanceLevel: "RESTRICTED",
    authorizedDocumentIds: ["DOC-ITGC-POLICY-03", "DOC-NCA-ECC-MATRIX", "DOC-BACKUP-LOGS"],
  },
];

export const INITIAL_ACCESSIBLE_DOCUMENTS: AccessibleDocumentContext[] = [
  {
    id: "DOC-POL-PROC-01",
    code: "POL-PROC-2024",
    titleAr: "لائحة وسياسة المشتريات والعقود المعتمدة",
    titleEn: "Approved Procurement & Contracts Policy",
    category: "سياسات معتمدة",
    approvedDate: "2024-03-15",
    version: "v3.2",
    isAccessible: true,
  },
  {
    id: "DOC-DOA-2026",
    code: "DOA-FIN-2026",
    titleAr: "مصفوفة تفويض الصلاحيات المالية والإدارية (DoA)",
    titleEn: "Delegation of Authority Matrix (DoA)",
    category: "حوكمة وصلاحيات",
    approvedDate: "2025-12-20",
    version: "v4.0",
    isAccessible: true,
  },
  {
    id: "DOC-CONT-SAMPLE-44",
    code: "CNT-2025-089",
    titleAr: "عقد توريد الخدمات السحابية والاستشارية (مشروع التحول)",
    titleEn: "Cloud & Consulting Master Services Agreement",
    category: "عقود تجارية",
    approvedDate: "2025-06-10",
    version: "v1.0",
    isAccessible: true,
  },
  {
    id: "DOC-ERP-LOGS-Q1",
    code: "LOG-SAP-P2P",
    titleAr: "سجل حركات وأوامر الشراء المستخرج من SAP (Q1 2026)",
    titleEn: "SAP Purchase Orders & Matching Extract Logs",
    category: "سجلات نظام آلي",
    approvedDate: "2026-02-01",
    version: "v1.0",
    isAccessible: true,
  },
  {
    id: "DOC-SECRET-BOARD-RES",
    code: "BOD-CONF-2026",
    titleAr: "قرارات مجلس الإدارة السرية بشأن الاندماج والاستحواذ",
    titleEn: "Confidential Board Resolutions on M&A Targets",
    category: "سري للغاية ومقيد",
    approvedDate: "2026-01-05",
    version: "v1.0",
    isAccessible: false,
    restrictionReason: "يتطلب تصريحاً أمنياً من رئيس لجنة المراجعة حصراً (خارج نطاق المهمة النشطة).",
  },
];

export const INITIAL_AI_GOVERNANCE_SNAPSHOT: AiGovernanceComplianceSnapshot = {
  roleBasedAccessEnforced: true,
  sourceCitationEnforced: true,
  cognitiveTripartiteTaggingActive: true,
  antiHallucinationValidationActive: true,
  autonomousApprovalBlocked: true,
  humanInTheLoopMandatory: true,
  zeroTrainingOnClientData: true,
  secureInternalGatewayOnly: true,
  dataRetentionCompliant: true,
  autonomousAccusationBlocked: true,
  auditTrailLoggedCount: 142,
};

// ============================================================================
// 3. SEED RESPONSES BUILDER FOR ALL 16 FUNCTIONS
// ============================================================================
export function getKnowledgeAssistedResponse(
  functionKey: AssistantFunctionKey,
  engagementContext: AccessibleEngagementContext,
  userQuery: string,
  isEnglish: boolean
): AiChatMessage {
  const now = new Date().toISOString().replace("T", " ").slice(0, 16);

  // Default Fallback
  let textAr = "";
  let textEn = "";
  let dataVisualizationType: "BAR_BENFORD" | "RISK_HEATMAP" | "5CS_FINDING" | "ROOT_CAUSE_TREE" | "NONE" = "NONE";
  let visualizationPayload: Record<string, unknown> = {};

  const citations = [
    {
      id: "CIT-01",
      documentTitleAr: "لائحة وسياسة المشتريات والعقود المعتمدة",
      documentTitleEn: "Approved Procurement & Contracts Policy",
      documentRefCode: "POL-PROC-2024 (v3.2)",
      pageOrClause: "المادة 14 - الفقرة 3 (ص 28)",
      excerptTextAr: "يحظر تجزئة أوامر الشراء لنفس العملية تفادياً للالتفاف على صلاحيات الاعتماد المقررة في مصفوفة الصلاحيات.",
      excerptTextEn: "Splitting purchase orders for the same transaction to circumvent authorized limits is strictly prohibited.",
      sha256VerificationHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      isAccessibleToUser: true,
    },
    {
      id: "CIT-02",
      documentTitleAr: "مصفوفة تفويض الصلاحيات المالية (DoA)",
      documentTitleEn: "Delegation of Authority Matrix (DoA)",
      documentRefCode: "DOA-FIN-2026 (v4.0)",
      pageOrClause: "الجدول 4 - حدود الشراء المباشر (ص 12)",
      excerptTextAr: "الحد الأقصى للشراء المباشر بتوقيع مدير الإدارة هو 100,000 ريال، وما زاد يتطلب موافقة لجنة الشراء والرئيس التنفيذي.",
      excerptTextEn: "Direct purchasing ceiling by department manager is 100k SAR; amounts exceeding require Tender Committee and CEO approval.",
      sha256VerificationHash: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
      isAccessibleToUser: true,
    },
    {
      id: "CIT-03",
      documentTitleAr: "معايير المراجعة الداخلية العالمية (GIAS 2024)",
      documentTitleEn: "Global Internal Audit Standards (GIAS 2024)",
      documentRefCode: "IIA GIAS Standard 14.1 & 15.1",
      pageOrClause: "المجال الخامس - المبادئ 14 و 15",
      excerptTextAr: "يجب على المدققين الداخليين جمع معلومات كافية وموثوقة وذات صلة ومفيدة لتحقيق أهداف المهمة وربط كل ملاحظة بسبها الجذري.",
      excerptTextEn: "Internal auditors must gather sufficient, reliable, relevant, and useful information to achieve engagement objectives and tie findings to root causes.",
      sha256VerificationHash: "ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb",
      isAccessibleToUser: true,
    },
  ];

  const cognitiveStatements = [
    {
      id: "ST-01",
      statementAr: "سجلات نظام SAP تُظهر إصدار 4 أوامر شراء متتالية لنفس المورد خلال 72 ساعة بقيمة 98,500 ريال لكل أمر (إجمالي 394,000 ريال).",
      statementEn: "SAP ERP records show 4 consecutive POs issued to the same vendor within 72 hours at 98,500 SAR each (Total 394,000 SAR).",
      tagType: "RECORDED_FACT" as const,
      linkedCitationId: "CIT-01",
      confidenceScore: 99,
    },
    {
      id: "ST-02",
      statementAr: "توقيت وقيم الأوامر الأربعة يُرجح افتراضاً تحليلياً بوجود تجزئة متعمدة لتفادي عرض العملية على لجنة الشراء المعتمدة لمبالغ فوق 100 ألف ريال.",
      statementEn: "The timing and values strongly support an analytical hypothesis of intentional splitting to bypass Tender Committee thresholds exceeding 100k SAR.",
      tagType: "ANALYTICAL_HYPOTHESIS" as const,
      linkedCitationId: "CIT-02",
      confidenceScore: 88,
    },
    {
      id: "ST-03",
      statementAr: "يُقترح مهنياً توسيع العينة لتشمل كافة مدفوعات المورد خلال آخر 12 شهراً ومطابقة ملكيته بسجل موظفي الشركة للتحقق من انتفاء شبهة تعارض المصالح.",
      statementEn: "We professionally recommend expanding sample scope across the vendor's 12-month billing and cross-checking corporate registry against employee lists.",
      tagType: "PROFESSIONAL_ADVICE" as const,
      linkedCitationId: "CIT-03",
      confidenceScore: 94,
    },
  ];

  // Specific Payload customization by functionKey
  switch (functionKey) {
    case "GREENFIELD_SETUP":
      textAr = `بناءً على وثائق الحوكمة المعتمدة ومعايير GIAS 2024:
1. **التبعية المزدوجة المقترحة:** تبعية وظيفية مباشرة للجنة المراجعة (اعتماد الميثاق، الخطة، الميزانية، وتعيين/تقييم CAE) وتبعية إدارية للرئيس التنفيذي للتنسيق التشغيلي.
2. **حجم الفريق المقترح:** 5 مدققين بدوام كامل لتغطية 24 كياناً في مجتمع المراجعة، مقسمين (مدقق رئيسي، مدققان ماليان وتشغيليان، مدقق نظم معلومات CISA، وأخصائي جودة).
3. **الأدلة الإجرائية الأولوية:** ميثاق المراجعة، دليل المنهجية، مصفوفة الصلاحيات، وإجراءات العمل الميداني SOPs.`;
      textEn = `Based on approved governance bylaws and GIAS 2024 standards:
1. **Recommended Dual Reporting:** Direct functional reporting to Audit Committee (approving charter, plan, budget, CAE evaluation) and administrative reporting to CEO.
2. **Team Sizing:** 5 full-time professional auditors to cover 24 auditable entities in the Universe (Lead, 2 Financial/Ops, 1 CISA IT Auditor, 1 QAIP Officer).
3. **Priority Foundational Manuals:** Internal Audit Charter, Audit Methodology Manual, DOA matrix, and Fieldwork SOPs.`;
      break;

    case "RISK_ASSESSMENT":
      dataVisualizationType = "RISK_HEATMAP";
      visualizationPayload = {
        inherentScore: 20, // 4 x 5
        residualScore: 12, // 3 x 4
        trend: "INCREASING",
        kriMetrics: ["عدد طلبات الشراء العاجل > 15%", "تأخر تسليم الموردين > 20 يوماً"],
      };
      textAr = `تحليل تقييم المخاطر لنشاط المشتريات والعقود:
- **درجة الخطر الكامن (Inherent Risk):** 20/25 (أثر حرج 4 × احتمالية عالية 5) نتيجة الحجم المالي للتعاقدات وحساسية سلاسل الإمداد.
- **فاعلية الضوابط الحالية:** متوسطة (3/5) لوجود رقابة في نظام ERP مع ثغرات في متابعة أوامر الشراء الاستثنائية.
- **درجة الخطر المتبقي (Residual Risk):** 12/25 (تصنيف متوسط - عالي يستوجب الفحص الدوري السنوي).`;
      textEn = `Risk assessment diagnostic for the Procurement cycle:
- **Inherent Risk Score:** 20/25 (Critical Impact 4 x High Likelihood 5) due to high transaction values and supply chain volatility.
- **Operating Controls Effectiveness:** Moderate (3/5) with automated ERP approvals undermined by emergency single-source exceptions.
- **Residual Risk Score:** 12/25 (Medium-High rating warranting annual audit coverage).`;
      break;

    case "DATA_ANALYTICS":
      dataVisualizationType = "BAR_BENFORD";
      visualizationPayload = {
        sampleCount: 1540,
        anomalousDigits: [7, 8, 9],
        zScore: 3.42,
        nonCompliantTransactionsCount: 28,
        potentialSpitSumSar: 2758000,
      };
      textAr = `نتائج التحليل الإحصائي الرقمي المتقدم (قانون بنفورد وكشف التجزئة):
1. **انحراف قانون بنفورد:** تبين وجود تركز شاذ وغير طبيعي في المفردات التي تبدأ بالرقمين (8) و (9) بمعدل انحراف Z-Score = 3.42 عن التوزيع الطبيعي.
2. **كشف التجزئة (Split Purchases):** تم تحديد 28 أمر شراء بقيم تتراوح بين 95,000 و 99,500 ريال، صدرت لنفس الموردين بفواصل زمنية قصيرة دون مبرر تشغيلي.`;
      textEn = `Advanced Data Analytics Diagnostic (Benford's Law & Split PO Detection):
1. **Benford Distribution Anomaly:** Statistically significant spike noted on leading digits (8) and (9) with Z-Score = 3.42 exceeding normal distribution bounds.
2. **Split PO Patterns:** 28 purchase orders identified between 95,000 and 99,500 SAR issued to identical vendors within short intervals without business justification.`;
      break;

    case "ROOT_CAUSE_ANALYSIS":
      dataVisualizationType = "ROOT_CAUSE_TREE";
      visualizationPayload = {
        symptom: "تكرار تجزئة أوامر الشراء دون المرور بلجنة المناقصات",
        whySteps: [
          "لماذا؟ لتجنب الدخول في إجراءات المناقصة المطولة.",
          "لماذا؟ لأن الإدارة الطالبة لم تخطط لاحتياجاتها السنوية مسبقاً وتطلب التوريد العاجل.",
          "لماذا؟ لعدم وجود ربط آلي بين خطة الاحتياجات السنوية وموازنة المشتريات في ERP.",
          "لماذا؟ لأن إعداد الموازنة يتم في ملفات إكسل منفصلة دون رقابة مانعة في النظام.",
          "السبب الجذري الحقيقي: غياب التكامل الرقمي لضوابط التخطيط المبكر وعدم تفعيل حظر التجزئة التلقائي في نظام تخطيط الموارد.",
        ],
      };
      textAr = `تحليل الأسباب الجذرية (منهجية 5-Whys):
- **العَرَض السطحي:** إصدار أوامر شراء مجزأة دون حد المناقصة.
- **المستوى الثالث:** طلبات توريد عاجلة ناجمة عن غياب التخطيط التقديري السنوي للاحتياجات.
- **السبب الجذري الحقيقي (Root Cause):** عدم وجود ضابط آلي مانع (System Hard-Stop) في نظام ERP يجمع المبالغ السنوية للمورد الواحد ويحظر إصدار أوامر إضافية عند بلوغ سقف الشراء المباشر.`;
      textEn = `Root Cause Analysis (5-Whys Framework):
- **Superficial Symptom:** Split POs issued below tender threshold.
- **Third Layer:** Urgent requisitioning driven by lack of annual demand forecasting.
- **True Systemic Root Cause:** Absence of an automated hard-stop control in the ERP grouping annualized vendor spend to prevent direct orders exceeding regulatory caps.`;
      break;

    case "EXECUTIVE_REPORTING":
      dataVisualizationType = "5CS_FINDING";
      visualizationPayload = {
        condition: "إصدار 28 أمر شراء مجزأ بقيمة إجمالية 2.75 مليون ريال لتفادي العرض على لجنة الشراء.",
        criteria: "المادة 14 من لائحة المشتريات والجدول 4 من مصفوفة الصلاحيات تحظر التجزئة وتشترط موافقة اللجنة لما فوق 100 ألف ريال.",
        cause: "غياب الضابط الآلي المانع في ERP وضعف التخطيط السنوي للاحتياجات لدى الإدارات الطالبة.",
        consequence: "حرمان المنشأة من وفورات الحجم والأسعار التنافسية، ومخاطر حوكمة وامتثال عالية.",
        correctiveAction: "تفعيل ضابط التجميع الآلي في نظام ERP، وتحديث سجل الموردين المعتمدين والمصادقة على خطط التوريد السنوية.",
      };
      textAr = `مسودة تقرير الملاحظة الرقابية وفق نموذج العناصر الخمسة (5Cs):
- **1. الحالة (Condition):** رصد إصدار أوامر شراء مجزأة بإجمالي 2.75 مليون ريال دون منافسة.
- **2. المعيار (Criteria):** المادة 14 من اللائحة وجدول الصلاحيات يحظران التجزئة.
- **3. السبب الجذري (Cause):** غياب الضابط الآلي الحاسم في نظام ERP.
- **4. الأثر المحتمل (Consequence):** ضياع وفورات الحجم التنافسية ومخاطر تفرد الموردين.
- **5. التوصية التصحيحية (Action):** تفعيل حظر النظام الآلي فورياً وربط طلبات الشراء بالخطة السنوية المعتمدة.`;
      textEn = `Draft Executive Finding according to the 5Cs Framework:
- **1. Condition:** 28 split POs totaling 2.75M SAR issued to bypass committee scrutiny.
- **2. Criteria:** Procurement Policy Article 14 and DOA Table 4 explicitly forbid threshold splitting.
- **3. Cause:** Lack of an automated system hard-stop in ERP and absence of annualized procurement planning.
- **4. Consequence:** Loss of volume economies, non-competitive pricing, and governance breaches.
- **5. Corrective Action:** Activate automated ERP aggregation hard-stop and align requisitions with approved annual plans.`;
      break;

    default:
      textAr = `بناءً على وثائق المهمة النشطة (${engagementContext.titleAr}) ومصفوفة الصلاحيات المعتمدة:
تمت معالجة استفسارك وفق المعايير المهنية ذات الصلة، مع التحقق من عدم اختلاق أي معايير أو نصوص غير موثقة في المستودع المعتمد. يمكنك مراجعة وتعديل المسودة واعتمادها بشرياً لنقلها إلى ورقة العمل.`;
      textEn = `Based on accessible active engagement documents (${engagementContext.titleEn}) and authorized bylaws:
Your request was processed adhering strictly to governing audit standards with zero hallucination guardrails. You may inspect source citations, modify cognitive statements, and sign off as a certified human auditor.`;
      break;
  }

  const message: AiChatMessage = {
    id: `MSG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    sender: "AI_ASSISTANT",
    timestamp: now,
    functionKey,
    textAr,
    textEn,
    cognitiveStatements,
    citations,
    humanReview: {
      isApprovedByHuman: false,
      status: "DRAFT_PENDING_REVIEW",
    },
    dataVisualizationType,
    visualizationPayload,
    safetyDisclaimerAr:
      "تنبيه رقابي: هذا المخرج مسودة تحليلية استرشادية مولدة بالذكاء الاصطناعي وتتطلب مراجعة واعتماد بشري مستقل من المدقق المسؤول، ولا يُعتد بها كإدانة أو اتهام بالاحتيال أو إجراء تأديبي منفرد.",
    safetyDisclaimerEn:
      "Governance Disclaimer: This output is an AI-generated advisory draft requiring independent human auditor review and sign-off. It cannot serve autonomously as a fraud accusation or disciplinary decree.",
  };

  return message;
}
