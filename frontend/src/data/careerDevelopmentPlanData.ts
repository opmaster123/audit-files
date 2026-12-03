// src/data/careerDevelopmentPlanData.ts
// Comprehensive Data Architecture for Career Development & Annual Growth Plan Platform

export type CareerExperienceLevel = "graduate" | "junior" | "mid" | "senior_lead";

export type SpecializationId = 
  | "internal_audit"
  | "governance_grc"
  | "risk_management"
  | "financial_accounting"
  | "cyber_it_audit"
  | "compliance_reg";

export type CertificationId = 
  | "CIA"
  | "CRMA"
  | "CISA"
  | "SOCPA"
  | "CMA"
  | "ACCA"
  | "CFA"
  | "CFE";

export type SkillCategory = "technical" | "soft_leadership" | "tech_digital";

export type PlanQuarter = "Q1" | "Q2" | "Q3" | "Q4" | "Sprint_90d";

export type GoalStatus = "not_started" | "in_progress" | "completed";

export type GoalPriority = "high" | "medium" | "low";

export interface SpecializationInfo {
  id: SpecializationId;
  titleAr: string;
  titleEn: string;
  badge: string;
  description: string;
  targetRole: string;
  iconName: string;
  recommendedCertifications: CertificationId[];
}

export interface CertificationInfo {
  id: CertificationId;
  nameAr: string;
  nameEn: string;
  issuingBody: string;
  levelTarget: string;
  summary: string;
  badgeColor: string;
}

export interface SkillItem {
  id: string;
  category: SkillCategory;
  nameAr: string;
  nameEn: string;
  description: string;
  currentProficiency: number; // 1 to 5
  targetProficiency: number;  // 1 to 5
  standardRef: string;
  relatedSpecializations: SpecializationId[];
  linkedToolTab: string;
  learningOutputs: string[];
}

export interface SmartGoal {
  id: string;
  quarter: PlanQuarter;
  monthTarget: string;
  title: string;
  description: string;
  category: SkillCategory;
  priority: GoalPriority;
  status: GoalStatus;
  progressPercent: number;
  kpiMetric: string;
  linkedToolTab: string;
  linkedToolName: string;
  coveredSkillIds: string[];
  deliverableName: string;
  linkedMapStage?: number;
}

export interface WeeklyActionTask {
  id: string;
  title: string;
  quarter: PlanQuarter;
  duePeriod: string;
  completed: boolean;
  priority: GoalPriority;
  category: SkillCategory;
  directTabLink: string;
  directActionLabel: string;
}

export interface CareerDevelopmentPlan {
  id: string;
  candidateName: string;
  targetJobTitle: string;
  experienceLevel: CareerExperienceLevel;
  selectedSpecializations: SpecializationId[];
  selectedCertifications: CertificationId[];
  planType: "annual" | "90days";
  createdAt: string;
  lastUpdated: string;
  overallProgress: number;
  activeQuarter: PlanQuarter;
  goals: SmartGoal[];
  skills: SkillItem[];
  weeklyTasks: WeeklyActionTask[];
  nextBestAction: {
    title: string;
    description: string;
    targetTab: string;
    buttonLabel: string;
    reason: string;
  };
  notes: string;
}

// --- SPECIALIZATIONS REPOSITORY ---
export const SPECIALIZATIONS_DB: SpecializationInfo[] = [
  {
    id: "internal_audit",
    titleAr: "المراجعة الداخلية وتوكيد الجودة الرقابية",
    titleEn: "Internal Audit & QAIP",
    badge: "معايير IIA GIAS 2024 • أوراق العمل • 5 C's",
    description: "إتقان مهام المراجعة الداخلية المستندة للمخاطر، وتصميم برامج الفحص وأوراق العمل وصياغة الملاحظات بالأركان الخمسة ومتابعة خطط المعالجة CAP.",
    targetRole: "مراجع داخلي / رئيس فريق مراجعة / مدير مراجعة داخلية (CAE)",
    iconName: "ShieldCheck",
    recommendedCertifications: ["CIA", "CRMA", "SOCPA"]
  },
  {
    id: "governance_grc",
    titleAr: "الحوكمة المؤسسية والالتزام (GRC)",
    titleEn: "Corporate Governance & Compliance",
    badge: "حوكمة هيئة السوق CMA • لجان المجلس • مصفوفة DOA",
    description: "بناء وتفعيل أطر الحوكمة، ومصفوفات تفويض الصلاحيات، وإدارة اجتماعات لجنة المراجعة ومجلس الإدارة، وضمان الامتثال للأنظمة واللوائح.",
    targetRole: "أخصائي حوكمة / أمين سر لجان / مدير عام الحوكمة والالتزام",
    iconName: "Scale",
    recommendedCertifications: ["CRMA", "CIA"]
  },
  {
    id: "risk_management",
    titleAr: "إدارة المخاطر المؤسسية (ERM)",
    titleEn: "Enterprise Risk Management",
    badge: "إطار COSO ERM • شهية المخاطر • مؤشرات KRI",
    description: "تحديد وتقييم المخاطر المؤسسية المتأصلة والمتبقية، وتصميم مؤشرات الإنذار المبكر KRI، واختبارات الإجهاد وتحليل السيناريوهات.",
    targetRole: "محلل مخاطر / مدير إدارة المخاطر / الرئيس التنفيذي للمخاطر (CRO)",
    iconName: "AlertTriangle",
    recommendedCertifications: ["CRMA", "CFA"]
  },
  {
    id: "financial_accounting",
    titleAr: "المحاسبة والرقابة المالية المؤسسية",
    titleEn: "Corporate Finance & ICFR",
    badge: "معايير IFRS • زكاة وضريبة ZATCA • الرقابة المالية",
    description: "إعداد القوائم المالية المجمعة، ومعالجة المعايير الدولية IFRS، وإدارة تسويات الزكاة والضريبة، وضوابط الرقابة الداخلية على التقارير المالية (ICFR).",
    targetRole: "محاسب أول / مراقب مالي / مدير مالي تنفيذي (CFO)",
    iconName: "FileSpreadsheet",
    recommendedCertifications: ["SOCPA", "CMA", "ACCA", "CFA"]
  },
  {
    id: "cyber_it_audit",
    titleAr: "الأمن السيبراني ومراجعة نظم المعلومات",
    titleEn: "Cybersecurity & IT Audit",
    badge: "ضوابط الهيئة الوطنية NCA • ضوابط ITGC • إطار COBIT",
    description: "فحص أمن البنى التحتية، والامتثال لضوابط الأمن السيبراني الأساسية (ECC)، وفحص ضوابط التطبيقات العامة ITGC، وحماية البيانات الشخصية.",
    targetRole: "مراجع نظم معلومات / أخصائي أمن سيبراني / رئيس قطاع IT Audit",
    iconName: "Cpu",
    recommendedCertifications: ["CISA", "CIA"]
  },
  {
    id: "compliance_reg",
    titleAr: "الامتثال والرقابة النظامية ومكافحة الاحتيال",
    titleEn: "Regulatory Compliance & Fraud Prevention",
    badge: "مكافحة غسل الأموال AML • مكافحة الاحتيال CFE • نظام PDPL",
    description: "إدارة سياسات تجنب تضارب المصالح، ومكافحة الرشوة والاحتيال المالي، وضمان الامتثال للجهات التشريعية والرقابية وحماية الخصوصية.",
    targetRole: "مسؤول امتثال / فاحص احتيال معتمد / مدير شؤون الامتثال والرقابة",
    iconName: "ShieldAlert",
    recommendedCertifications: ["CFE", "CRMA"]
  }
];

// --- CERTIFICATIONS REPOSITORY ---
export const CERTIFICATIONS_DB: CertificationInfo[] = [
  {
    id: "CIA",
    nameAr: "المراجع الداخلي المعتمد (CIA)",
    nameEn: "Certified Internal Auditor",
    issuingBody: "The Institute of Internal Auditors (IIA Global)",
    levelTarget: "كافة المستويات من الخريج حتى رئيس المراجعة",
    summary: "الشهادة المهنية العالمية الأولى المعترف بها دولياً في التدقيق والرقابة الداخلية وإدارة المهمات وفق معايير 2024.",
    badgeColor: "bg-emerald-500/20 text-emerald-800 border-emerald-500/40"
  },
  {
    id: "CRMA",
    nameAr: "شهادة توكيد إدارة المخاطر (CRMA)",
    nameEn: "Certification in Risk Management Assurance",
    issuingBody: "The Institute of Internal Auditors (IIA Global)",
    levelTarget: "المراجعون ذوو الخبرة ومسؤولو المخاطر والحوكمة",
    summary: "الشهادة التخصصية لإثبات القدرة على تقديم توكيد استراتيجي حول حوكمة وإدارة المخاطر المؤسسية ERM.",
    badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/40"
  },
  {
    id: "CISA",
    nameAr: "مراجع نظم المعلومات المعتمد (CISA)",
    nameEn: "Certified Information Systems Auditor",
    issuingBody: "ISACA",
    levelTarget: "مراجعي تقنية المعلومات والأمن السيبراني",
    summary: "المعيار الذهبي العالمي في تدقيق وتأمين وحوكمة نظم المعلومات السحابية وقواعد البيانات.",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
  },
  {
    id: "SOCPA",
    nameAr: "زمالة الهيئة السعودية للمراجعين والمحاسبين",
    nameEn: "Saudi Organization for Certified Public Accountants",
    issuingBody: "هيئة المحاسبين والمراجعين السعودية (SOCPA)",
    levelTarget: "المحاسبون والمراجعون في المملكة العربية السعودية",
    summary: "الاعتماد المهني الوطني المرموق لقيادة مكاتب المراجعة والإدارات المالية وحوكمة الشركات بالمملكة.",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/40"
  },
  {
    id: "CMA",
    nameAr: "المحاسب الإداري المعتمد (CMA)",
    nameEn: "Certified Management Accountant",
    issuingBody: "Institute of Management Accountants (IMA)",
    levelTarget: "المحللون الماليون ومدراء المحاسبة الإدارية والـ CFO",
    summary: "إتقان التخطيط المالي، وتحليل الموازنات، وإدارة الأداء، وصنع القرارات المالية الاستراتيجية.",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/40"
  },
  {
    id: "ACCA",
    nameAr: "شهادة المحاسبين القانونيين المعتمدين (ACCA)",
    nameEn: "Association of Chartered Certified Accountants",
    issuingBody: "ACCA Global (UK)",
    levelTarget: "المحاسبون القانونيون والمستشارون الماليون",
    summary: "اعتماد مالي دولي شامل يغطي المعايير المحاسبية الدولية IFRS والضرائب المتقدمة وإدارة الأعمال.",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40"
  },
  {
    id: "CFA",
    nameAr: "المحلل المالي المعتمد (CFA)",
    nameEn: "Chartered Financial Analyst",
    issuingBody: "CFA Institute (USA)",
    levelTarget: "المحللون الماليون ومسؤولو الاستثمار وإدارة الأصول",
    summary: "الاعتماد الأرقى عالمياً في إدارة المحافظ الاستثمارية، وتقييم الأوراق المالية، وتحليل الأسواق.",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/40"
  },
  {
    id: "CFE",
    nameAr: "فاحص الاحتيال المعتمد (CFE)",
    nameEn: "Certified Fraud Examiner",
    issuingBody: "Association of Certified Fraud Examiners (ACFE)",
    levelTarget: "المراجعون الجنائيون ومسؤولو الامتثال والتحقيقات",
    summary: "المرجعية الدولية في التحقيق المالي الجنائي، وفهم دوافع الاحتيال (مثلث الاحتيال)، وجمع الأدلة القانونية.",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/40"
  }
];

// --- MASTER SKILLS REPOSITORY (17 COMPREHENSIVE SKILLS) ---
export const MASTER_SKILLS_DB: SkillItem[] = [
  // 1. Technical Skills
  {
    id: "sk_iia_gias_2024",
    category: "technical",
    nameAr: "المعايير الدولية للمراجعة الداخلية (IIA GIAS 2024)",
    nameEn: "Global Internal Audit Standards 2024",
    description: "استيعاب المجالات الخمسة والمبادئ الـ 15 الجديدة، وتطبيق معايير الممارسة الإلزامية والإرشادية.",
    currentProficiency: 3,
    targetProficiency: 5,
    standardRef: "IIA GIAS 2024 (Domains 1 to 5)",
    relatedSpecializations: ["internal_audit", "governance_grc"],
    linkedToolTab: "audit_guide_bank",
    learningOutputs: ["فهم هيكل المجالات الخمسة", "إعداد خطة المواءمة المعيارية", "اجتياز أسئلة المعايير في المقابلات"]
  },
  {
    id: "sk_coso_ic_erm",
    category: "technical",
    nameAr: "أطر الرقابة الداخلية وإدارة المخاطر (COSO IC & ERM)",
    nameEn: "COSO Internal Control & ERM Frameworks",
    description: "تشريح مكونات COSO الخمسة والمبادئ الـ 17، وحساب الخطر المتأصل والمتبقي وتصميم الضوابط الوقائية والكاشفة.",
    currentProficiency: 3,
    targetProficiency: 5,
    standardRef: "COSO Internal Control 2013 & COSO ERM 2017",
    relatedSpecializations: ["internal_audit", "risk_management", "governance_grc"],
    linkedToolTab: "standards",
    learningOutputs: ["بناء مصفوفة تقييم ضوابط COSO", "احتساب الخطر المتبقي بدقة", "تصميم بيئة الرقابة الفعالة"]
  },
  {
    id: "sk_three_lines_iso37000",
    category: "technical",
    nameAr: "نموذج خطوط الدفاع الثلاثة وحوكمة المنظمات (ISO 37000)",
    nameEn: "Three Lines Model & Corporate Governance (ISO 37000)",
    description: "تحديد أدوار الإدارة التنفيذية، وإدارة المخاطر والالتزام، والمراجعة المستقلة ومسؤوليتها أمام لجنة المراجعة.",
    currentProficiency: 3,
    targetProficiency: 4,
    standardRef: "IIA Three Lines Model & ISO 37000:2021",
    relatedSpecializations: ["governance_grc", "internal_audit"],
    linkedToolTab: "cae_mindset",
    learningOutputs: ["رسم مصفوفة تكامل خطوط الدفاع", "تثبيت استقلالية المراجعة الداخلية", "توثيق التبعية المزدوجة للـ CAE"]
  },
  {
    id: "sk_cma_governance_doa",
    category: "technical",
    nameAr: "لوائح حوكمة الشركات وهيئة السوق ومصفوفة الصلاحيات (CMA & DOA)",
    nameEn: "CMA Governance Regulations & Delegation of Authority",
    description: "تطبيق لوائح حوكمة الشركات السعودية، وضوابط الفصل بين المهام (SOD)، ومصفوفة تفويض الصلاحيات المالية والإدارية.",
    currentProficiency: 2,
    targetProficiency: 4,
    standardRef: "CMA Corporate Governance Regulations & Companies Law",
    relatedSpecializations: ["governance_grc", "compliance_reg", "financial_accounting"],
    linkedToolTab: "standards",
    learningOutputs: ["صياغة لائحة عمل لجنة المراجعة", "فحص مصفوفات الصلاحيات DOA", "كشف ثغرات الفصل بين المهام"]
  },
  {
    id: "sk_cyber_nca_ecc",
    category: "technical",
    nameAr: "ضوابط الأمن السيبراني ورقابة IT (NCA ECC & ITGC)",
    nameEn: "Cybersecurity & IT General Controls (NCA ECC)",
    description: "فحص ضوابط الأمن السيبراني الأساسية (ECC-1:2018)، ومراجعة الوصول المنطقي، واستمرارية الأعمال، وتدقيق قواعد البيانات.",
    currentProficiency: 2,
    targetProficiency: 4,
    standardRef: "NCA ECC-1:2018 & COBIT 2019",
    relatedSpecializations: ["cyber_it_audit", "internal_audit"],
    linkedToolTab: "tracks",
    learningOutputs: ["مراجعة صلاحيات الوصول المنطقي", "فحص خطة استعادة الكوارث DRP", "تقييم التوافق مع ضوابط NCA"]
  },
  {
    id: "sk_financial_analysis_ifrs",
    category: "technical",
    nameAr: "التحليل المالي والمعايير المحاسبية (IFRS & Fast-Close)",
    nameEn: "Financial Statement Analysis & IFRS Standards",
    description: "قراءة القوائم المالية، وفحص قيود التسوية، والتحقق من سلامة الاعتراف بالإيرادات (IFRS 15) وعقود الإيجار (IFRS 16).",
    currentProficiency: 3,
    targetProficiency: 4,
    standardRef: "IFRS Standards & SOCPA Framework",
    relatedSpecializations: ["financial_accounting", "internal_audit"],
    linkedToolTab: "case_studies",
    learningOutputs: ["تحليل المؤشرات المالية والسيولة", "فحص قيود التسوية اليدوية", "التحقق من ضوابط ICFR المالية"]
  },
  {
    id: "sk_fraud_forensics_pdpl",
    category: "technical",
    nameAr: "مكافحة الاحتيال المالي وحماية البيانات الشخصية (CFE & PDPL)",
    nameEn: "Forensic Audit, Fraud Detection & Privacy (PDPL)",
    description: "كشف مؤشرات الاحتيال الحمراء (Red Flags)، وتطبيق تقنيات الفحص الجنائي، والامتثال لنظام حماية البيانات الشخصية السعودي.",
    currentProficiency: 2,
    targetProficiency: 4,
    standardRef: "ACFE Standards & Saudi PDPL Law",
    relatedSpecializations: ["compliance_reg", "internal_audit"],
    linkedToolTab: "case_studies",
    learningOutputs: ["رصد سيناريوهات التلاعب والمحسوبية", "فحص مؤشرات مثلث الاحتيال", "مراجعة ضوابط معالجة البيانات الشخصية"]
  },

  // 2. Soft & Leadership Skills
  {
    id: "sk_star_method_interview",
    category: "soft_leadership",
    nameAr: "تقنية STAR في الإقناع وعرض الإنجازات المهنية",
    nameEn: "STAR Method & Executive Persuasion",
    description: "هيكلة الإجابات في المقابلات واجتماعات الإدارة عبر (الموقف، المهمة، الإجراء، النتيجة بالأرقام الملموسة).",
    currentProficiency: 3,
    targetProficiency: 5,
    standardRef: "Executive Communication & Behavioral Interviewing",
    relatedSpecializations: ["internal_audit", "governance_grc", "risk_management", "financial_accounting", "cyber_it_audit", "compliance_reg"],
    linkedToolTab: "questions",
    learningOutputs: ["صياغة 10 نماذج STAR متقنة", "التحدث بلغة الأعمال والأثر المالي", "تجاوز المقابلات السلوكية الصعبة"]
  },
  {
    id: "sk_critical_thinking_skepticism",
    category: "soft_leadership",
    nameAr: "التفكير النقدي والشك المهني الموضوعي (5 Whys)",
    nameEn: "Critical Thinking, Root Cause & Skepticism",
    description: "عدم تصديق المزاعم دون أدلة موثوقة، واستخدام تقنية الأسباب الخمسة (5 Whys) للوصول للجذور الحقيقية للأخطاء.",
    currentProficiency: 3,
    targetProficiency: 5,
    standardRef: "GIAS 2024 Principle 4 (Professional Skepticism)",
    relatedSpecializations: ["internal_audit", "risk_management"],
    linkedToolTab: "cae_mindset",
    learningOutputs: ["تطبيق منهجية 5 Whys في التحليل", "فصل الحقائق عن الافتراضات", "صياغة أسباب الملاحظات بدقة"]
  },
  {
    id: "sk_executive_presence_board",
    category: "soft_leadership",
    nameAr: "التواصل التنفيذي وتقديم التقارير للقيادة ولجنة المراجعة",
    nameEn: "Executive Reporting & Audit Committee Presentation",
    description: "فن إيجاز التقارير الرقابية، وبناء الملخصات التنفيذية ذات القيمة المضافة، وإدارة الحوار مع أعضاء مجلس الإدارة.",
    currentProficiency: 2,
    targetProficiency: 4,
    standardRef: "GIAS 2024 Domain 3 (Board Relationships)",
    relatedSpecializations: ["internal_audit", "governance_grc", "risk_management"],
    linkedToolTab: "simulation",
    learningOutputs: ["إعداد حزمة العرض الفصلي Board Pack", "التفاوض على التوصيات الحساسة", "الرد الدبلوماسي الحاسم على الاعتراضات"]
  },
  {
    id: "sk_negotiation_conflict_resolution",
    category: "soft_leadership",
    nameAr: "التفاوض وإدارة النزاعات وحل الملاحظات الرقابية",
    nameEn: "Negotiation & Management Agreement on Findings",
    description: "إقناع الإدارات التنفيذية بصحة الملاحظات، وتحويل النقاش من دفاعي إلى تعاوني للاتفاق على خطة معالجة CAP واقعية.",
    currentProficiency: 2,
    targetProficiency: 4,
    standardRef: "Professional Consulting & Influence Skills",
    relatedSpecializations: ["internal_audit", "compliance_reg"],
    linkedToolTab: "simulation",
    learningOutputs: ["تحويل الاعتراضات إلى خطط عمل", "بناء تحالفات مهنية مع مدراء الإدارات", "إغلاق الملاحظات المعلقة بتراضٍ كامل"]
  },
  {
    id: "sk_time_stress_management",
    category: "soft_leadership",
    nameAr: "إدارة الوقت والأولويات والعمل تحت الضغوط التنظيمية",
    nameEn: "Time Management & Resilience under Pressure",
    description: "موازنة ساعات المهمات الرقابية، والالتزام بجدول الخطة السنوية، والتعامل المهني مع متطلبات التدقيق العاجلة.",
    currentProficiency: 3,
    targetProficiency: 4,
    standardRef: "Professional Practice Management",
    relatedSpecializations: ["internal_audit", "financial_accounting"],
    linkedToolTab: "prep_tools_suite",
    learningOutputs: ["توزيع ساعات الفحص الميداني", "إدارة أعباء العمل المتزامنة", "الحفاظ على جودة الأداء تحت الضغط"]
  },
  {
    id: "sk_team_leadership_mentorship",
    category: "soft_leadership",
    nameAr: "القيادة المهنية وتوجيه وتدريب فرق العمل الرقابية",
    nameEn: "Leadership, Team Coaching & Mentorship",
    description: "توجيه المراجعين المبتدئين، ومراجعة أوراق العمل إشرافياً، وترسيخ بيئة التحسين المستمر والتعليم المستمر (CPE).",
    currentProficiency: 2,
    targetProficiency: 4,
    standardRef: "GIAS 2024 Domain 4 (Managing the Function)",
    relatedSpecializations: ["internal_audit", "financial_accounting", "risk_management"],
    linkedToolTab: "cae_mindset",
    learningOutputs: ["إجراء المراجعة الإشرافية لأوراق العمل", "تقديم التغذية الراجعة البناءة", "تحفيز وتطوير كفاءات الفريق"]
  },

  // 3. Technical & Digital Skills
  {
    id: "sk_advanced_excel_modeling",
    category: "tech_digital",
    nameAr: "Microsoft Excel المتقدم والنمذجة ومطابقة البيانات",
    nameEn: "Advanced Excel, PivotTables & Audit Modeling",
    description: "إتقان دوال XLOOKUP، والجداول المحورية (Pivot Tables)، وتوليد العينات العشوائية ومطابقة آلاف العمليات المالية.",
    currentProficiency: 3,
    targetProficiency: 5,
    standardRef: "Data Analysis & Financial Modeling Tools",
    relatedSpecializations: ["financial_accounting", "internal_audit", "risk_management"],
    linkedToolTab: "prep_tools_suite",
    learningOutputs: ["بناء نماذج مطابقة المعاملات", "استخراج الحركات المكررة والمشبوهة", "تصميم شيتات أوراق العمل التفاعلية"]
  },
  {
    id: "sk_powerbi_dashboards",
    category: "tech_digital",
    nameAr: "ذكاء الأعمال ولوحات القيادة (Power BI & Visualization)",
    nameEn: "Power BI, DAX & Executive Visual Dashboards",
    description: "تحويل البيانات الرقابية والمالية إلى لوحات مؤشرات تفاعلية KRI / KPI تعرض نتائج الفحص الميداني بوضوح مرئي مبهر.",
    currentProficiency: 2,
    targetProficiency: 4,
    standardRef: "Business Intelligence & Continuous Monitoring",
    relatedSpecializations: ["risk_management", "internal_audit", "financial_accounting"],
    linkedToolTab: "prep_tools_suite",
    learningOutputs: ["بناء لوحة تتبع خطط المعالجة CAP", "تصميم خريطة حرارة للمخاطر Heatmap", "عرض مؤشرات الأداء للقيادة"]
  },
  {
    id: "sk_audit_data_analytics",
    category: "tech_digital",
    nameAr: "تحليلات البيانات الكبيرة وفحص المجتمعات الكاملة (100% Audit)",
    nameEn: "Audit Data Analytics & Full-Population Testing",
    description: "الانتقال من العينات التقليدية إلى فحص كامل المعاملات (Full Population)، ورصد الانحرافات والتجاوزات غير المعتادة.",
    currentProficiency: 2,
    targetProficiency: 4,
    standardRef: "Continuous Auditing & CAATs",
    relatedSpecializations: ["internal_audit", "cyber_it_audit", "risk_management"],
    linkedToolTab: "case_studies",
    learningOutputs: ["فحص مجتمعات الفواتير بنسبة 100%", "رصد التباينات الزمنية والمالية", "تطبيق قانون بنفورد (Benford's Law)"]
  },
  {
    id: "sk_ai_prompt_engineering_audit",
    category: "tech_digital",
    nameAr: "الذكاء الاصطناعي التوليدي وهندسة الأوامر في التدقيق والمالية",
    nameEn: "GenAI Prompt Engineering in Internal Audit & Finance",
    description: "استخدام أدوات الذكاء الاصطناعي لتسريع صياغة برامج المراجعة، تلخيص اللوائح المعقدة، وتحسين كتابة الملاحظات الرقابية.",
    currentProficiency: 3,
    targetProficiency: 5,
    standardRef: "AI in Internal Audit & Emerging Tech",
    relatedSpecializations: ["internal_audit", "cyber_it_audit", "governance_grc"],
    linkedToolTab: "simulation",
    learningOutputs: ["صياغة برومبتات رقابية فائقة الدقة", "توليد مسودات برامج الفحص الذكية", "تحليل السيناريوهات المحايدة والموضوعية"]
  }
];

// --- SMART GOALS GENERATOR ---
export function generateDefaultPlanGoals(
  level: CareerExperienceLevel,
  specializations: SpecializationId[],
  planType: "annual" | "90days"
): SmartGoal[] {
  if (planType === "90days") {
    return [
      {
        id: "goal_90d_1",
        quarter: "Sprint_90d",
        monthTarget: "الشهر 1: التأسيس والتجهيز",
        title: "ترسيخ المعايير الجديدة IIA 2024 وأطر COSO وبناء السيرة المعيارية",
        description: "إتقان المجالات الخمسة لمعايير التدقيق 2024، وفهم مكعب COSO للرقابة، وإعداد صيغ الإجابات وفق منهجية STAR.",
        category: "technical",
        priority: "high",
        status: "in_progress",
        progressPercent: 45,
        kpiMetric: "اجتياز 20 سؤالاً معيارياً من بنك أسئلة 2026 بنسبة لا تقل عن 85%",
        linkedToolTab: "audit_guide_bank",
        linkedToolName: "دليل وبنك أسئلة المراجعة 2026",
        coveredSkillIds: ["sk_iia_gias_2024", "sk_coso_ic_erm", "sk_star_method_interview"],
        deliverableName: "سجل مواءمة المعايير وبطاقة الاستعداد السلوكي STAR"
      },
      {
        id: "goal_90d_2",
        quarter: "Sprint_90d",
        monthTarget: "الشهر 2: المحاكاة الميدانية المكثفة",
        title: "خوض 5 جلسات محاكاة تفاعلية (AI Role-play) مع شخصيات القيادة",
        description: "محاكاة مقابلات مع شخصيات رئيس المراجعة التنفيذي (CAE)، ورئيس لجنة المراجعة، ورئيس إدارة المخاطر واختبار سرعة البديهة.",
        category: "soft_leadership",
        priority: "high",
        status: "not_started",
        progressPercent: 15,
        kpiMetric: "تحقيق درجة تقييم 90+ في 5 جلسات محاكاة بمستوى Senior",
        linkedToolTab: "simulation",
        linkedToolName: "المحاكي التفاعلي (AI Role-play)",
        coveredSkillIds: ["sk_star_method_interview", "sk_critical_thinking_skepticism", "sk_executive_presence_board"],
        deliverableName: "تقرير أداء المحاكاة التفاعلية وسجل التغذية الراجعة"
      },
      {
        id: "goal_90d_3",
        quarter: "Sprint_90d",
        monthTarget: "الشهر 3: الاعتماد والجاهزية القصوى",
        title: "حل 3 دراسات حالة معمقة والوصول لنسبة جاهزية 95% على الرادار",
        description: "تحليل دراسات حالة الفحص الميداني، رصد ثغرات الفصل بين المهام، وتطبيق الأدوات الـ 12 المتقدمة للتحضير.",
        category: "tech_digital",
        priority: "high",
        status: "not_started",
        progressPercent: 0,
        kpiMetric: "إكمال دراسات الحالة الثلاث بنجاح واستحقاق شارة الجاهزية التامة 360°",
        linkedToolTab: "case_studies",
        linkedToolName: "مختبر دراسات الحالة المعمقة",
        coveredSkillIds: ["sk_cma_governance_doa", "sk_fraud_forensics_pdpl", "sk_advanced_excel_modeling"],
        deliverableName: "ملف حلول دراسات الحالة وتقرير الجاهزية المهنية المعتمد"
      }
    ];
  }

  // Full Annual Plan (Q1 to Q4)
  return [
    // Q1: Foundation & Core Standards
    {
      id: "goal_q1_1",
      quarter: "Q1",
      monthTarget: "يناير - مارس",
      title: "إتقان المعايير العالمية IIA GIAS 2024 وأطر الحوكمة وخطوط الدفاع الثلاثة",
      description: "دراسة المجالات الخمسة والمبادئ الـ 15 بتعمق، وفهم نموذج خطوط الدفاع الثلاثة وتطبيقه على حوكمة الشركات السعودية.",
      category: "technical",
      priority: "high",
      status: "in_progress",
      progressPercent: 65,
      kpiMetric: "اجتياز كامل أسئلة بنك المراجعة 2026 بنسبة 90%+، وتوثيق بطاقات المعايير الخمسة",
      linkedToolTab: "audit_guide_bank",
      linkedToolName: "دليل وبنك أسئلة المراجعة 2026",
      coveredSkillIds: ["sk_iia_gias_2024", "sk_three_lines_iso37000"],
      deliverableName: "ملف مواءمة معايير 2024 وسجل حوكمة خطوط الدفاع"
    },
    {
      id: "goal_q1_2",
      quarter: "Q1",
      monthTarget: "فبراير - مارس",
      title: "صياغة 12 نموذجاً واقعياً لإجابات المقابلات وفق هيكلية STAR",
      description: "بناء مكتبة إجابات شخصية تغطي سيناريوهات حل النزاعات، والتعامل مع الإدارة التنفيذية، وكشف التجاوزات الحساسة.",
      category: "soft_leadership",
      priority: "high",
      status: "in_progress",
      progressPercent: 50,
      kpiMetric: "12 إجابة STAR مكتوبة ومقيمة بدرجة 'امتياز' من المحاكي الذكي",
      linkedToolTab: "questions",
      linkedToolName: "بنك الأسئلة السلوكية (STAR)",
      coveredSkillIds: ["sk_star_method_interview", "sk_critical_thinking_skepticism"],
      deliverableName: "الحقيبة الشخصية لإجابات STAR النموذجية"
    },

    // Q2: Technical Execution & Advanced Tools
    {
      id: "goal_q2_1",
      quarter: "Q2",
      monthTarget: "أبريل - يونيو",
      title: "احتراف بناء مصفوفات المخاطر والرقابة RCM وأدوات Excel والتحليل المتقدم",
      description: "تصميم مصفوفات RCM من الصفر لـ 3 دورات عمل رئيسية (المشتريات، المخازن، الرواتب)، واستخدام دوال Excel لتحليل 100% من البيانات.",
      category: "tech_digital",
      priority: "high",
      status: "not_started",
      progressPercent: 20,
      kpiMetric: "بناء 3 مصفوفات RCM متكاملة واختبار عينات حقيقية عبر حاسبة العينات الإحصائية",
      linkedToolTab: "prep_tools_suite",
      linkedToolName: "حقيبة أدوات التحضير (12 أداة)",
      coveredSkillIds: ["sk_advanced_excel_modeling", "sk_audit_data_analytics", "sk_coso_ic_erm"],
      deliverableName: "نماذج RCM المعتمدة وشيتات العينات الإحصائية"
    },
    {
      id: "goal_q2_2",
      quarter: "Q2",
      monthTarget: "مايو - يونيو",
      title: "استيعاب ضوابط الأمن السيبراني NCA ECC وفحص ضوابط تقنية المعلومات ITGC",
      description: "دراسة متطلبات الهيئة الوطنية للأمن السيبراني، وفحص ضوابط إدارة الهوية والوصول، وإجراءات النسخ الاحتياطي واستعادة البيانات.",
      category: "technical",
      priority: "medium",
      status: "not_started",
      progressPercent: 10,
      kpiMetric: "إتمام مسار مراجعة تقنية المعلومات واجتياز اختبار التقييم التخصصي",
      linkedToolTab: "tracks",
      linkedToolName: "مسار مراجعة تقنية المعلومات والأمن السيبراني",
      coveredSkillIds: ["sk_cyber_nca_ecc", "sk_cma_governance_doa"],
      deliverableName: "قائمة تحقق فحص ضوابط الأمن السيبراني NCA"
    },

    // Q3: High-Level Simulation & Executive Presence
    {
      id: "goal_q3_1",
      quarter: "Q3",
      monthTarget: "يوليو - سبتمبر",
      title: "خوض 8 سيناريوهات محاكاة حية لمقابلات مجالس الإدارة ولجان المراجعة",
      description: "التدريب على سيناريوهات الاعتراض على تقارير المراجعة، ومواجهة محاولات تقييد النطاق، والدفاع عن استقلالية رئيس المراجعة.",
      category: "soft_leadership",
      priority: "high",
      status: "not_started",
      progressPercent: 0,
      kpiMetric: "تحقيق متوسط أداء 92%+ مع شخصيات CAE و رئيس لجنة المراجعة و CFO",
      linkedToolTab: "simulation",
      linkedToolName: "المحاكي التفاعلي (AI Role-play)",
      coveredSkillIds: ["sk_executive_presence_board", "sk_negotiation_conflict_resolution", "sk_team_leadership_mentorship"],
      deliverableName: "سجل جلسات المحاكاة التنفيذية وشهادة الكفاءة القيادية"
    },
    {
      id: "goal_q3_2",
      quarter: "Q3",
      monthTarget: "أغسطس - سبتمبر",
      title: "حل وتحليل 5 دراسات حالة معقدة في الاحتيال وسلاسل الإمداد والـ Fast-Close",
      description: "كشف التلاعب بالقوائم المالية، وفحص مؤشرات الرشوة والتحايل، وتطبيق منهجية 5 C's في صياغة التقارير النهائية.",
      category: "technical",
      priority: "high",
      status: "not_started",
      progressPercent: 0,
      kpiMetric: "إنهاء دراسات الحالة الخمس بصيغة الأركان الخمسة المعتمدة",
      linkedToolTab: "case_studies",
      linkedToolName: "مختبر دراسات الحالة المعمقة",
      coveredSkillIds: ["sk_fraud_forensics_pdpl", "sk_financial_analysis_ifrs"],
      deliverableName: "تقارير حل دراسات الحالة بالأركان الخمسة (5 C's)"
    },

    // Q4: Certification Readiness & Career Milestone
    {
      id: "goal_q4_1",
      quarter: "Q4",
      monthTarget: "أكتوبر - ديسمبر",
      title: "الاستعداد النهائي لاجتياز اختبار الشهادة المهنية المستهدفة (CIA / CRMA / SOCPA)",
      description: "مراجعة بنوك الأسئلة متعددة الخيارات، وخوض اختبارات تجريبية شاملة تحاكي بيئة الاختبار الدولي الرسمية.",
      category: "technical",
      priority: "high",
      status: "not_started",
      progressPercent: 0,
      kpiMetric: "تحقيق 85%+ في 3 اختبارات تجريبية شاملة وحجز موعد الامتحان الرسمي",
      linkedToolTab: "cia_quiz",
      linkedToolName: "اختبارات الرقابة والحوكمة (CIA Mock)",
      coveredSkillIds: ["sk_iia_gias_2024", "sk_coso_ic_erm", "sk_cma_governance_doa"],
      deliverableName: "تقرير درجات الاختبارات التجريبية وبطاقة التسجيل للاختبار الدولي"
    },
    {
      id: "goal_q4_2",
      quarter: "Q4",
      monthTarget: "نوفمبر - ديسمبر",
      title: "توليد وتصدير ملف التقييم المهني الشامل ونيل شارة الجاهزية 360°",
      description: "استعراض رادار الجاهزية، ومطابقة الكفاءات السبع، وتصدير خطة التطوير السنوية المكتملة بصيغة PDF لتقديمها للقيادة.",
      category: "soft_leadership",
      priority: "medium",
      status: "not_started",
      progressPercent: 0,
      kpiMetric: "إغلاق جميع محاور رادار الجاهزية بدرجة تفوق 90% واستخراج التقرير التنفيذي",
      linkedToolTab: "readiness",
      linkedToolName: "رادار ومقياس الجاهزية 360°",
      coveredSkillIds: ["sk_executive_presence_board", "sk_ai_prompt_engineering_audit"],
      deliverableName: "التقرير التنفيذي السنوي للتطوير المهني (Annual Career Portfolio)"
    }
  ];
}

// --- DEFAULT WEEKLY ACTION TASKS ---
export const DEFAULT_WEEKLY_TASKS: WeeklyActionTask[] = [
  {
    id: "task_w1",
    title: "مراجعة الدليل الشامل لمعايير IIA GIAS 2024 وحفظ المجالات الخمسة",
    quarter: "Q1",
    duePeriod: "الأسبوع الحالي",
    completed: true,
    priority: "high",
    category: "technical",
    directTabLink: "audit_guide_bank",
    directActionLabel: "فتح دليل المعايير 2026"
  },
  {
    id: "task_w2",
    title: "صياغة إجابة STAR لسؤال: 'صف موقفاً واجهت فيه ضغطاً من الإدارة لتخفيف ملاحظة'",
    quarter: "Q1",
    duePeriod: "الأسبوع الحالي",
    completed: true,
    priority: "high",
    category: "soft_leadership",
    directTabLink: "questions",
    directActionLabel: "فتح بنك أسئلة STAR"
  },
  {
    id: "task_w3",
    title: "إجراء جلسة محاكاة مقابلة أولى مع شخصية 'رئيس لجنة المراجعة' بمستوى متقدم",
    quarter: "Q1",
    duePeriod: "هذا الشهر",
    completed: false,
    priority: "high",
    category: "soft_leadership",
    directTabLink: "simulation",
    directActionLabel: "تشغيل المحاكي التفاعلي"
  },
  {
    id: "task_w4",
    title: "حل دراسة حالة فحص الدورة الشرائية وكشف ثغرة تركز الصلاحيات SOD",
    quarter: "Q1",
    duePeriod: "هذا الشهر",
    completed: false,
    priority: "medium",
    category: "technical",
    directTabLink: "case_studies",
    directActionLabel: "فتح دراسة الحالة"
  },
  {
    id: "task_w5",
    title: "اختبار مهارات حساب حجم العينة الإحصائية عبر حاسبة العينات في حقيبة الأدوات",
    quarter: "Q2",
    duePeriod: "الشهر القادم",
    completed: false,
    priority: "medium",
    category: "tech_digital",
    directTabLink: "prep_tools_suite",
    directActionLabel: "تشغيل حاسبة العينات"
  }
];

// --- LOCAL STORAGE HELPERS ---
const STORAGE_KEY = "audit_annual_career_plan_v1";

export function loadStoredCareerPlan(): CareerDevelopmentPlan {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.goals && parsed.goals.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error("Failed to parse stored career plan", e);
  }

  // Fallback initial realistic plan
  const defaultGoals = generateDefaultPlanGoals("senior_lead", ["internal_audit", "governance_grc"], "annual");
  return {
    id: "plan_default_initial",
    candidateName: "المهني المتميز",
    targetJobTitle: "رئيس فريق مراجعة داخلية / مدير حوكمة ومخاطر",
    experienceLevel: "senior_lead",
    selectedSpecializations: ["internal_audit", "governance_grc", "risk_management"],
    selectedCertifications: ["CIA", "CRMA"],
    planType: "annual",
    createdAt: new Date().toISOString().split("T")[0],
    lastUpdated: new Date().toISOString().split("T")[0],
    overallProgress: 38,
    activeQuarter: "Q1",
    goals: defaultGoals,
    skills: MASTER_SKILLS_DB,
    weeklyTasks: DEFAULT_WEEKLY_TASKS,
    nextBestAction: {
      title: "إجراء أول جلسة محاكاة مع شخصية CAE",
      description: "لديك هدف غير مكتمل في الربع الأول يتطلب خوض جلسة محاكاة تفاعلية وتطبيق صيغة STAR في الإقناع.",
      targetTab: "simulation",
      buttonLabel: "الانتقال للمحاكي التفاعلي 🎯",
      reason: "رفع نسبة إنجاز الربع الأول من 58% إلى 75%"
    },
    notes: "خطة طموحة تستهدف الانتقال إلى مستوى قيادي ونيل اعتماد CIA الدولي خلال العام الحالي."
  };
}

export function saveStoredCareerPlan(plan: CareerDevelopmentPlan): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  } catch (e) {
    console.error("Failed to save career plan to localStorage", e);
  }
}
