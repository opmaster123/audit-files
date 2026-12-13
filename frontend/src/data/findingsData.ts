// Finding structure based on IIA Global Practice Guide
export type RiskLevel = "حرج" | "عالي" | "متوسط" | "منخفض";
export type FindingStatus = "مسودة" | "قيد المراجعة" | "معتمد" | "منشور" | "مغلق";
export type ActionPlanStatus = "قيد التنفيذ" | "معلق" | "مكتمل" | "متأخر";

export interface ActionPlan {
  id: string;
  action: string;
  owner: string;
  dueDate: string;
  status: ActionPlanStatus;
  completionDate?: string;
  comments: string;
  kpiLinked?: string;
}

export interface Finding {
  id: string;
  // 5-element structure (IIA)
  currentState: string;      // الوضع الحالي
  criteria: string;          // المعيار
  rootCause: string;         // السبب الجذري
  impact: string;            // الأثر
  recommendation: string;    // التوصية
  // Metadata
  title: string;
  department: string;
  auditor: string;
  auditRef: string;
  createdDate: string;
  lastUpdated: string;
  dueDate: string;
  // Risk assessment
  impactScore: number;       // 1-5
  likelihoodScore: number;   // 1-5
  riskLevel: RiskLevel;
  riskScore: number;
  // Workflow
  status: FindingStatus;
  managementResponse?: string;
  actionPlans: ActionPlan[];
  // Evidence
  evidenceCount: number;
  // Fast track
  isFastTrack: boolean;
  cosoComponent?: string;
  category?: FindingCategory;
  rootCauseCategory?: RootCauseCategory;
  escalatedToCommittee?: boolean;
}

export type FindingCategory = "حوكمة مؤسسية" | "إدارة مخاطر" | "أنشطة رقابية" | "امتثال نظامي" | "أمن سيبراني" | "احتيال مالي";
export type RootCauseCategory = "سياسات وإجراءات غير كافية" | "قصور أنظمة وأتمتة" | "نقص كوادر وكفاءات" | "ضعف إشراف ومتابعة" | "تغيرات تشغيلية وتنظيمية";

export const findingCategories: FindingCategory[] = [
  "حوكمة مؤسسية",
  "إدارة مخاطر",
  "أنشطة رقابية",
  "امتثال نظامي",
  "أمن سيبراني",
  "احتيال مالي",
];

export const rootCauseCategories: RootCauseCategory[] = [
  "سياسات وإجراءات غير كافية",
  "قصور أنظمة وأتمتة",
  "نقص كوادر وكفاءات",
  "ضعف إشراف ومتابعة",
  "تغيرات تشغيلية وتنظيمية",
];

export const calculateRiskLevel = (impact: number, likelihood: number): { level: RiskLevel; score: number } => {
  const score = impact * likelihood;
  if (score >= 20) return { level: "حرج", score };
  if (score >= 12) return { level: "عالي", score };
  if (score >= 6) return { level: "متوسط", score };
  return { level: "منخفض", score };
};

export const getAgingDays = (dateStr: string): number => {
  const created = new Date(dateStr);
  const now = new Date();
  return Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
};

export const getAgingColor = (days: number): string => {
  if (days > 90) return "text-destructive";
  if (days > 60) return "text-warning";
  if (days > 30) return "text-muted-foreground";
  return "text-success";
};

export const getAgingBadge = (days: number): string => {
  if (days > 90) return "bg-destructive/20 text-destructive";
  if (days > 60) return "bg-warning/20 text-warning";
  if (days > 30) return "bg-muted text-muted-foreground";
  return "bg-success/20 text-success";
};

export const statusColors: Record<FindingStatus, string> = {
  "مسودة": "bg-muted text-muted-foreground",
  "قيد المراجعة": "bg-info/20 text-info",
  "معتمد": "bg-primary/20 text-primary",
  "منشور": "bg-success/20 text-success",
  "مغلق": "bg-secondary text-secondary-foreground",
};

export const actionStatusColors: Record<ActionPlanStatus, string> = {
  "قيد التنفيذ": "bg-info/20 text-info",
  "معلق": "bg-warning/20 text-warning",
  "مكتمل": "bg-success/20 text-success",
  "متأخر": "bg-destructive/20 text-destructive",
};

export const riskLevelColors: Record<RiskLevel, string> = {
  "حرج": "bg-destructive/20 text-destructive",
  "عالي": "bg-destructive/10 text-destructive",
  "متوسط": "bg-warning/20 text-warning",
  "منخفض": "bg-success/20 text-success",
};

export const workflowSteps: FindingStatus[] = ["مسودة", "قيد المراجعة", "معتمد", "منشور", "مغلق"];

export const departments = [
  "المالية", "تقنية المعلومات", "المشتريات", "الموارد البشرية",
  "العمليات", "القانونية", "التسويق", "خدمة العملاء",
];

export const cosoComponents = [
  "بيئة الرقابة", "تقييم المخاطر", "أنشطة الرقابة", "المعلومات والاتصال", "المراقبة",
];

export const impactLabels = ["ضئيل", "طفيف", "معتدل", "كبير", "كارثي"];
export const likelihoodLabels = ["نادر", "غير محتمل", "ممكن", "محتمل", "شبه مؤكد"];

export const sampleFindings: Finding[] = [
  {
    id: "F-2024-001",
    title: "عدم وجود فصل مهام في عملية الدفع",
    currentState: "يقوم نفس الموظف بإعداد أوامر الدفع واعتمادها ومراجعتها دون إشراف مستقل، مما يُضعف الرقابة المالية.",
    criteria: "معيار GIAS 9.4 - أنشطة الرقابة: يجب وجود فصل واضح بين المهام في العمليات المالية الحساسة لمنع الاحتيال والأخطاء.",
    rootCause: "نقص في عدد الموظفين المؤهلين في قسم المالية، وغياب سياسة مكتوبة لفصل المهام، وعدم وجود نظام إلكتروني يفرض مستويات الاعتماد.",
    impact: "مخاطر احتيال مالي تقدر بـ 2.5 مليون ريال سنوياً، مع احتمال عدم اكتشاف أخطاء في الدفعات لفترات طويلة وتأثير سلبي على سمعة المؤسسة.",
    recommendation: "تطبيق مبدأ الفصل بين المهام بحيث لا يقوم نفس الشخص بإعداد واعتماد الدفعات، مع تفعيل نظام إلكتروني لمستويات الصلاحيات.",
    department: "المالية",
    auditor: "أحمد العمري",
    auditRef: "AUD-2024-Q1-003",
    createdDate: "2024-01-15",
    lastUpdated: "2024-03-20",
    dueDate: "2024-04-15",
    impactScore: 5,
    likelihoodScore: 4,
    riskLevel: "حرج",
    riskScore: 20,
    status: "منشور",
    managementResponse: "نوافق على التوصية. سيتم تعيين موظف إضافي وتفعيل نظام الاعتماد الإلكتروني خلال 60 يوماً.",
    actionPlans: [
      { id: "AP-001", action: "تعيين موظف مالي إضافي لفصل المهام", owner: "مدير الموارد البشرية", dueDate: "2024-05-01", status: "مكتمل", completionDate: "2024-04-28", comments: "تم التعيين", kpiLinked: "نسبة فصل المهام" },
      { id: "AP-002", action: "تفعيل نظام الاعتماد الإلكتروني متعدد المستويات", owner: "مدير تقنية المعلومات", dueDate: "2024-06-01", status: "قيد التنفيذ", comments: "قيد التطوير - 70% إنجاز", kpiLinked: "نسبة الأتمتة" },
    ],
    evidenceCount: 5,
    isFastTrack: true,
    cosoComponent: "أنشطة الرقابة",
  },
  {
    id: "F-2024-002",
    title: "صلاحيات وصول مفرطة لمسؤولي النظام",
    currentState: "يمتلك 12 مستخدماً صلاحيات مسؤول نظام كاملة (Super Admin) دون مبرر وظيفي واضح، مع غياب مراجعة دورية للصلاحيات.",
    criteria: "معيار GIAS 11.1 - أمن المعلومات: تطبيق مبدأ الحد الأدنى من الصلاحيات (Least Privilege) مع مراجعة دورية كل 90 يوماً.",
    rootCause: "غياب سياسة إدارة الهوية والوصول (IAM)، وعدم وجود نظام مركزي لإدارة الصلاحيات، وضعف الوعي الأمني لدى الإدارة.",
    impact: "تسرب بيانات حساسة لـ 50,000+ عميل، غرامات تنظيمية تصل إلى 5 مليون ريال، وتوقف أنظمة حرجة.",
    recommendation: "تطبيق مبدأ الحد الأدنى من الصلاحيات وإجراء مراجعة دورية ربع سنوية مع تفعيل نظام IAM مركزي.",
    department: "تقنية المعلومات",
    auditor: "فهد القحطاني",
    auditRef: "AUD-2024-Q1-005",
    createdDate: "2024-02-10",
    lastUpdated: "2024-03-15",
    dueDate: "2024-05-10",
    impactScore: 5,
    likelihoodScore: 5,
    riskLevel: "حرج",
    riskScore: 25,
    status: "قيد المراجعة",
    managementResponse: "جاري العمل على تطبيق نظام IAM مع شركة متخصصة.",
    actionPlans: [
      { id: "AP-003", action: "تطبيق نظام IAM مركزي", owner: "مدير أمن المعلومات", dueDate: "2024-07-01", status: "قيد التنفيذ", comments: "تم اختيار المورد وبدأ التنفيذ" },
      { id: "AP-004", action: "مراجعة وتقليص صلاحيات المستخدمين الحاليين", owner: "مدير تقنية المعلومات", dueDate: "2024-04-15", status: "متأخر", comments: "تأخر بسبب اعتراض بعض الإدارات" },
    ],
    evidenceCount: 8,
    isFastTrack: true,
    cosoComponent: "أنشطة الرقابة",
  },
  {
    id: "F-2024-003",
    title: "ضعف توثيق عقود الموردين",
    currentState: "35% من عقود الموردين النشطة غير موثقة بالكامل في النظام المركزي، مع وجود 15 عقداً منتهية الصلاحية لا تزال سارية.",
    criteria: "معيار GIAS 9.5 - إدارة العقود: توثيق جميع العقود إلكترونياً مع نظام تنبيهات للتجديد قبل 90 يوماً من الانتهاء.",
    rootCause: "عدم وجود نظام إدارة عقود إلكتروني مركزي، واعتماد على التوثيق الورقي، وغياب مسؤول مخصص لمتابعة العقود.",
    impact: "التزامات مالية غير مراقبة بقيمة 8 مليون ريال، ومخاطر قانونية من عقود منتهية، وضعف القدرة التفاوضية.",
    recommendation: "إنشاء قاعدة بيانات مركزية للعقود مع نظام تنبيهات آلي وتعيين مسؤول عقود في كل إدارة.",
    department: "المشتريات",
    auditor: "محمد الحربي",
    auditRef: "AUD-2024-Q1-008",
    createdDate: "2024-02-28",
    lastUpdated: "2024-03-25",
    dueDate: "2024-06-28",
    impactScore: 4,
    likelihoodScore: 3,
    riskLevel: "عالي",
    riskScore: 12,
    status: "معتمد",
    managementResponse: "تم تطبيق نظام إدارة العقود الإلكتروني وجاري ترحيل البيانات.",
    actionPlans: [
      { id: "AP-005", action: "تطبيق نظام إدارة العقود الإلكتروني", owner: "مدير المشتريات", dueDate: "2024-05-15", status: "مكتمل", completionDate: "2024-05-10", comments: "تم بنجاح" },
      { id: "AP-006", action: "ترحيل جميع العقود الورقية للنظام الإلكتروني", owner: "منسق العقود", dueDate: "2024-06-30", status: "قيد التنفيذ", comments: "تم ترحيل 60% حتى الآن" },
    ],
    evidenceCount: 3,
    isFastTrack: false,
    cosoComponent: "المعلومات والاتصال",
  },
  {
    id: "F-2024-004",
    title: "غياب خطة استمرارية أعمال محدثة",
    currentState: "خطة استمرارية الأعمال الحالية تعود لعام 2021 ولم يتم تحديثها أو اختبارها خلال السنتين الماضيتين.",
    criteria: "معيار GIAS 13.1 - استمرارية الأعمال: تحديث الخطة سنوياً وإجراء تمرين محاكاة كامل مرة واحدة على الأقل سنوياً.",
    rootCause: "غياب مالك واضح لعملية استمرارية الأعمال، وعدم تخصيص ميزانية كافية للاختبارات الدورية.",
    impact: "توقف العمليات لمدة تزيد عن 72 ساعة في حالة الكوارث، مع خسائر تقدر بـ 1.5 مليون ريال يومياً.",
    recommendation: "تحديث خطة استمرارية الأعمال فوراً وإجراء تمرين محاكاة شامل خلال 90 يوماً.",
    department: "العمليات",
    auditor: "سلطان الزهراني",
    auditRef: "AUD-2024-Q1-012",
    createdDate: "2024-03-01",
    lastUpdated: "2024-03-20",
    dueDate: "2024-06-01",
    impactScore: 5,
    likelihoodScore: 3,
    riskLevel: "عالي",
    riskScore: 15,
    status: "مسودة",
    actionPlans: [],
    evidenceCount: 2,
    isFastTrack: false,
    cosoComponent: "تقييم المخاطر",
  },
  {
    id: "F-2024-005",
    title: "عدم الامتثال لسياسة الإجازات السنوية",
    currentState: "28% من الموظفين لديهم أرصدة إجازات متراكمة تتجاوز 60 يوماً بالمخالفة لسياسة المؤسسة.",
    criteria: "سياسة الموارد البشرية المعتمدة: الحد الأقصى لتراكم الإجازات 45 يوماً مع إلزامية أخذ 10 أيام متصلة سنوياً.",
    rootCause: "ضعف تطبيق السياسة من قبل المديرين المباشرين، وغياب نظام تنبيهات آلي، وثقافة تنظيمية لا تشجع على أخذ الإجازات.",
    impact: "التزامات مالية متراكمة بقيمة 3.2 مليون ريال، ومخاطر إرهاق الموظفين وانخفاض الإنتاجية، ومخالفة أنظمة العمل.",
    recommendation: "تفعيل نظام آلي لمتابعة أرصدة الإجازات مع تنبيهات للمديرين وإلزام بالحد الأقصى.",
    department: "الموارد البشرية",
    auditor: "منى العتيبي",
    auditRef: "AUD-2024-Q1-015",
    createdDate: "2024-02-20",
    lastUpdated: "2024-03-18",
    dueDate: "2024-07-20",
    impactScore: 2,
    likelihoodScore: 4,
    riskLevel: "متوسط",
    riskScore: 8,
    status: "منشور",
    managementResponse: "تم التنسيق مع تقنية المعلومات لتفعيل نظام التنبيهات الآلي.",
    actionPlans: [
      { id: "AP-007", action: "تفعيل نظام التنبيهات الآلي لأرصدة الإجازات", owner: "مدير الموارد البشرية", dueDate: "2024-05-01", status: "مكتمل", completionDate: "2024-04-25", comments: "تم التفعيل" },
      { id: "AP-008", action: "إرسال تعميم لجميع المديرين بضرورة الالتزام", owner: "نائب الرئيس للموارد البشرية", dueDate: "2024-04-01", status: "مكتمل", completionDate: "2024-03-28", comments: "تم الإرسال" },
    ],
    evidenceCount: 4,
    isFastTrack: false,
    cosoComponent: "بيئة الرقابة",
  },
  {
    id: "F-2024-006",
    title: "فروقات جرد غير مبررة في المستودعات",
    currentState: "وجود فروقات جرد بنسبة 4.2% من إجمالي قيمة المخزون دون تفسير أو تسوية خلال الربع الأول.",
    criteria: "سياسة الجرد المعتمدة: الحد المقبول للفروقات 1% مع إلزامية التسوية خلال 15 يوم عمل من اكتشاف الفرق.",
    rootCause: "ضعف نظام الجرد الدوري، عدم تركيب كاميرات مراقبة كافية، وغياب إجراءات استلام وتسليم موثقة.",
    impact: "خسائر مالية مباشرة تقدر بـ 1.8 مليون ريال، واحتمال وجود سرقات أو تلاعب غير مكتشف.",
    recommendation: "تطبيق نظام جرد دوري أسبوعي وتركيب كاميرات مراقبة إضافية وتوثيق إجراءات الاستلام والتسليم.",
    department: "العمليات",
    auditor: "عبدالله الغامدي",
    auditRef: "AUD-2024-Q1-018",
    createdDate: "2024-01-30",
    lastUpdated: "2024-03-10",
    dueDate: "2024-03-30",
    impactScore: 4,
    likelihoodScore: 4,
    riskLevel: "عالي",
    riskScore: 16,
    status: "منشور",
    managementResponse: "نوافق على جميع التوصيات وسيتم البدء بالتنفيذ فوراً.",
    actionPlans: [
      { id: "AP-009", action: "تطبيق نظام جرد دوري أسبوعي", owner: "مدير المستودعات", dueDate: "2024-03-15", status: "متأخر", comments: "تأخر بسبب نقص الموظفين" },
      { id: "AP-010", action: "تركيب كاميرات مراقبة إضافية", owner: "مدير الأمن", dueDate: "2024-04-30", status: "معلق", comments: "بانتظار اعتماد الميزانية" },
    ],
    evidenceCount: 6,
    isFastTrack: true,
    cosoComponent: "المراقبة",
  },
];
