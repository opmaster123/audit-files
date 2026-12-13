// src/data/specializedInterviewTracksData.ts
// Comprehensive Knowledge Base for Professional Job Interviews:
// 1. Internal Audit & Governance (IIA 2024 & COSO)
// 2. Corporate Finance & Accounting (IFRS & ZATCA)
// 3. Financial Analysis & FP&A (Valuation, 3-Statement & M&A)
// 4. Executive C-Suite & Board Leadership (Board Panel & Governance)
// 5. Governance, Risk & Compliance (GRC - 100 Comprehensive Questions)

import { GRC_100_QUESTIONS_DB } from "./grc100QuestionsData";

export type TrackCategory = 
  | "cybersecurity"
  | "internal_audit"
  | "governance_grc"
  | "financial_analysis"
  | "executive_leadership"
  | "it_audit"
  | "risk_management"
  | "finance_accounting";
export type SeniorityLevel = "junior" | "senior" | "manager" | "executive";

export interface InterviewQuestion {
  id: string;
  track: TrackCategory;
  level: SeniorityLevel;
  type: "technical" | "behavioral" | "situational" | "case";
  categoryLabel: string;
  questionAr: string;
  questionEn: string;
  targetCompetency: string;
  context: string;
  starModelAnswer: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  greenFlags: string[];
  redFlags: string[];
  frameworkRef: string;
  seniorityAdvice: string;
}

export interface CaseStudyScenario {
  id: string;
  track: TrackCategory;
  trackId?: TrackCategory;
  level: SeniorityLevel;
  titleAr: string;
  titleEn: string;
  industry: string;
  brief: string;
  financialDataSnippet?: { label: string; value: string }[];
  problemStatement: string;
  guidingQuestions: string[];
  keyAuditRisksOrFinancialDrivers: string[];
  modelSolution: {
    diagnosis: string;
    recommendedActions: string[];
    boardOrExecutiveTakeaway: string;
  };
}

export interface CareerTrackInfo {
  id: TrackCategory;
  titleAr: string;
  titleEn: string;
  badge: string;
  iconName: string;
  colorClass: {
    bg: string;
    border: string;
    text: string;
    lightBg: string;
    accent: string;
  };
  targetRoles: {
    level: SeniorityLevel;
    titleAr: string;
    experience: string;
    keyCompetencies: string[];
    expectedSalaryRange: string;
  }[];
  interviewTypes: string[];
  descriptionAr: string;
  prepJourneyPhases: {
    phase: number;
    title: string;
    desc: string;
    duration: string;
  }[];
}

export const SPECIALIZED_CAREER_TRACKS: CareerTrackInfo[] = [
  {
    id: "internal_audit",
    titleAr: "المراجعة الداخلية والحوكمة",
    titleEn: "Internal Audit & Governance",
    badge: "معايير IIA 2024 & COSO",
    iconName: "ShieldCheck",
    colorClass: {
      bg: "bg-teal-500/15",
      border: "border-teal-500/40",
      text: "text-teal-700",
      lightBg: "bg-teal-500/10",
      accent: "text-teal-600",
    },
    descriptionAr: "إعداد شامل لاجتياز مقابلات التدقيق الداخلي وتقييم المخاطر والحوكمة المؤسسية والتعامل مع لجان المراجعة بكبرى الشركات ومكاتب Big 4.",
    interviewTypes: [
      "المقابلة الفنية في معايير التدقيق المحدثة (IIA Global Standards 2024)",
      "المقابلة السلوكية ونموذج الشك المهني (Professional Skepticism Panel)",
      "دراسة حالة كشف الاحتيال وتصميم الضوابط (Fraud Investigation & SoD)",
      "جلسة العرض على لجنة المراجعة ومجلس الإدارة (Audit Committee Simulation)"
    ],
    targetRoles: [
      {
        level: "junior",
        titleAr: "مراجع داخلي مبتدئ (Junior Auditor)",
        experience: "0 - 2 سنوات",
        keyCompetencies: ["أوراق العمل 5C", "فهم معايير IIA", "إجراء اختبارات الالتزام والجوهرية", "التوثيق الدقيق للعينات ومسار التدقيق"],
        expectedSalaryRange: "8,000 - 14,000 ريال"
      },
      {
        level: "senior",
        titleAr: "مراجع داخلي أول (Senior Auditor)",
        experience: "3 - 6 سنوات",
        keyCompetencies: ["بناء مصفوفة المخاطر والضوابط RCM", "قيادة المهام الميدانية", "تحليل البيانات المتقدم (Data Analytics)", "صياغة الملاحظات والتوصيات التنفيذية"],
        expectedSalaryRange: "15,000 - 24,000 ريال"
      },
      {
        level: "manager",
        titleAr: "مدير مراجعة داخلية (Audit Manager)",
        experience: "7 - 11 سنة",
        keyCompetencies: ["إعداد خطة المراجعة السنوية المبنية على المخاطر RBAP", "إدارة فرق العمل والميزانيات", "برنامج توكيد وتحسين الجودة QAIP", "العلاقة مع الإدارة التنفيذية"],
        expectedSalaryRange: "25,000 - 42,000 ريال"
      },
      {
        level: "executive",
        titleAr: "رئيس المراجعة الداخلية (Chief Audit Executive - CAE)",
        experience: "12+ سنة",
        keyCompetencies: ["التبعية للجنة المراجعة والتبعية المزدوجة", "استراتيجية التدقيق الرقمي والرشيق", "الحوكمة الاستباقية", "حماية وتعزيز القيمة المؤسسية"],
        expectedSalaryRange: "45,000 - 85,000+ ريال"
      }
    ],
    prepJourneyPhases: [
      { phase: 1, title: "تثبيت الأساسيات والمعايير", desc: "إتقان إطار المعايير العالمية IIA 2024 وإطار COSO للرقابة الداخلية.", duration: "أسبوع 1" },
      { phase: 2, title: "بنك الأسئلة التقنية والسلوكية", desc: "التدرب على الإجابة بنموذج STAR والأسئلة المفصلية في الاستقلالية والموضوعية.", duration: "أسبوع 2" },
      { phase: 3, title: "مختبر دراسات الحالة والاحتيال", desc: "حل سيناريوهات اختراق فصل المهام والمشتريات وتضارب المصالح.", duration: "أسبوع 3" },
      { phase: 4, title: "المحاكاة مع لجان المراجعة", desc: "محاكاة حية لمواجهة الرؤساء التنفيذيين والدفاع عن تقارير المراجعة.", duration: "أسبوع 4" }
    ]
  },
  {
    id: "finance_accounting",
    titleAr: "المحاسبة والإدارة المالية",
    titleEn: "Corporate Finance & Accounting",
    badge: "معايير IFRS & ZATCA",
    iconName: "FileSpreadsheet",
    colorClass: {
      bg: "bg-blue-500/15",
      border: "border-blue-500/40",
      text: "text-blue-700",
      lightBg: "bg-blue-500/10",
      accent: "text-blue-600",
    },
    descriptionAr: "تأهيل متعمق في إعداد القوائم المالية المجمعة، الامتثال الضريبي والزكوي، إدارة رأس المال العامل، والإقفال المالي السريع.",
    interviewTypes: [
      "المقابلة الفنية في معايير IFRS والقيود المحاسبية المعقدة",
      "اختبار المعالجات الضريبية والزكوية والتسعير التحويلي (ZATCA Compliance)",
      "مقابلة إدارة التدفقات النقدية والسيولة في الأزمات (Treasury & Cash Flow)",
      "مقابلة الرقابة المالية الداخلية والإقفال السريع (Financial Fast-Close & ICFR)"
    ],
    targetRoles: [
      {
        level: "junior",
        titleAr: "محاسب عام (General Accountant)",
        experience: "0 - 2 سنوات",
        keyCompetencies: ["تسجيل القيود المحاسبية", "التسويات البنكية وحسابات الموردين", "المصروفات المستحقة والمدفوعة مقدماً", "إعداد ميزان المراجعة"],
        expectedSalaryRange: "7,000 - 12,000 ريال"
      },
      {
        level: "senior",
        titleAr: "محاسب أول / رئيس حسابات (Senior Accountant / Chief)",
        experience: "3 - 6 سنوات",
        keyCompetencies: ["معايير IFRS (IFRS 15, 16, 9)", "إقفال نهاية الشهر والسنة المالي", "الإقرارات الزكوية وضريبة القيمة المضافة", "التعامل مع مكاتب المراجعة الخارجية Big 4"],
        expectedSalaryRange: "14,000 - 22,000 ريال"
      },
      {
        level: "manager",
        titleAr: "مدير مالي / مراقب مالي (Finance Manager / Controller)",
        experience: "7 - 11 سنة",
        keyCompetencies: ["إدارة التدفق النقدي ورأس المال العامل", "الرقابة المالية الداخلية (ICFR/COSO)", "هيكلة التكاليف", "إدارة فرق المحاسبة وإجراءات الفحص الزكوي"],
        expectedSalaryRange: "24,000 - 38,000 ريال"
      },
      {
        level: "executive",
        titleAr: "المدير المالي التنفيذي (Chief Financial Officer - CFO)",
        experience: "12+ سنة",
        keyCompetencies: ["الهيكل التمويلي الأمثل وتكلفة رأس المال", "علاقات المستثمرين والبنوك والتفاوض على التسهيلات", "الاندماج والاستحواذ M&A", "الاستراتيجية المالية وخطة الطرح IPO"],
        expectedSalaryRange: "45,000 - 90,000+ ريال"
      }
    ],
    prepJourneyPhases: [
      { phase: 1, title: "مراجعة معايير IFRS الجوهرية", desc: "التركيز على معايير الإيراد والإيجارات والمخصصات والأدوات المالية.", duration: "أسبوع 1" },
      { phase: 2, title: "معالجات الزكاة والضريبة والفوترة", desc: "الإلمام بلوائح هيئة الزكاة والضريبة والجمارك وضريبة الاستقطاع والتسعير التحويلي.", duration: "أسبوع 2" },
      { phase: 3, title: "اختبارات التقييم المالي والحسابي", desc: "حل تمارين قيود الإقفال والتسويات وتدفقات النقدية المعقدة.", duration: "أسبوع 3" },
      { phase: 4, title: "المحاكاة السلوكية للرقابة والتفاوض", desc: "التدرب على الإجابة عن مواقف النزاع المالي والتفاوض مع المدقق الخارجي والبنوك.", duration: "أسبوع 4" }
    ]
  },
  {
    id: "financial_analysis",
    titleAr: "التحليل المالي والتخطيط FP&A",
    titleEn: "Financial Analysis & FP&A",
    badge: "Financial Modeling & Valuation",
    iconName: "TrendingUp",
    colorClass: {
      bg: "bg-amber-500/15",
      border: "border-amber-500/40",
      text: "text-amber-700",
      lightBg: "bg-amber-500/10",
      accent: "text-amber-600",
    },
    descriptionAr: "الاحتراف في النمذجة المالية ثلاثية القوائم، تقييم الشركات، تحليل الانحرافات PVM، ودعم القرارات الاستثمارية للإدارة العليا.",
    interviewTypes: [
      "اختبار النمذجة المالية الحية الموقوت (Financial Modeling Live Test)",
      "مقابلة تحليل الانحرافات والموازنات (Budget & Variance Defense)",
      "دراسة حالة التقييم الاستثماري المتقدم (DCF, WACC, LBO & Synergies)",
      "مقابلة السرد المالي والتقارير التنفيذية (Financial Storytelling & Dashboards)"
    ],
    targetRoles: [
      {
        level: "junior",
        titleAr: "محلل مالي (Financial Analyst)",
        experience: "0 - 2 سنوات",
        keyCompetencies: ["النسب المالية والربحية وتحليل DuPont", "التحليل المالي الممتد", "التعامل المتقدم مع Excel ومعايير FAST", "إعداد التقارير الدورية والرسوم البيانية"],
        expectedSalaryRange: "9,000 - 15,000 ريال"
      },
      {
        level: "senior",
        titleAr: "محلل مالي أول / أخصائي تخطيط (Senior FP&A Analyst)",
        experience: "3 - 6 سنوات",
        keyCompetencies: ["بناء النماذج المالية 3-Statement Model", "تحليل الانحرافات Price-Volume-Mix", "توقع التدفقات النقدية المتجددة Rolling Forecast", "لوحات تحكم PowerBI التفاعلية"],
        expectedSalaryRange: "16,000 - 26,000 ريال"
      },
      {
        level: "manager",
        titleAr: "رئيس قسم التخطيط والتحليل المالي (Head of FP&A)",
        experience: "7 - 11 سنة",
        keyCompetencies: ["قيادة دورة الموازنة السنوية (Zero-Based & Driver-Based)", "دراسات الجدوى الرأسمالية (DCF, NPV, IRR)", "تسعير المنتجات وهوامش الربح", "توجيه خطط النمو والتحليل التنافسي"],
        expectedSalaryRange: "26,000 - 45,000 ريال"
      },
      {
        level: "executive",
        titleAr: "مدير الاستثمار والتطوير المالي (Investment Director / VP Finance)",
        experience: "12+ سنة",
        keyCompetencies: ["صفقات الاندماج والاستحواذ M&A ونمذجة التآزر", "إدارة المحافظ الاستثمارية وهيكلة الصفقات", "هيكلة رأس المال WACC والتقييم المؤسسي", "التفاوض مع صناديق الاستثمار والبنوك"],
        expectedSalaryRange: "50,000 - 95,000+ ريال"
      }
    ],
    prepJourneyPhases: [
      { phase: 1, title: "إتقان النسب ومحركات القيمة", desc: "التركيز على ROIC, WACC, EBITDA Margins, Free Cash Flow.", duration: "أسبوع 1" },
      { phase: 2, title: "النمذجة المالية ودراسات الجدوى", desc: "التدرب على اختبارات النمذجة الموقوتة (45 دقيقة) وتحليل الحساسية.", duration: "أسبوع 2" },
      { phase: 3, title: "تحليل السيناريوهات والانحرافات", desc: "حل دراسات حالة الأداء الفعلي مقابل الموازنة وتقديم خطط التصحيح.", duration: "أسبوع 3" },
      { phase: 4, title: "مهارات السرد المالي والتأثير القيادي", desc: "تقديم الأرقام كقصة استراتيجية لصناع القرار بدون إغراق في التفاصيل.", duration: "أسبوع 4" }
    ]
  },
  {
    id: "executive_leadership",
    titleAr: "القيادة التنفيذية ومجالس الإدارة",
    titleEn: "Executive C-Suite & Board Leadership",
    badge: "Executive Presence & Governance",
    iconName: "Crown",
    colorClass: {
      bg: "bg-purple-500/15",
      border: "border-purple-500/40",
      text: "text-purple-700",
      lightBg: "bg-purple-500/10",
      accent: "text-purple-600",
    },
    descriptionAr: "تدريب مكثف على المقابلات القيادية، التعامل مع لجان المراجعة والمخاطر، إدارة الأزمات الكبرى، والحضور التنفيذي المتميز.",
    interviewTypes: [
      "مقابلة مجلس الإدارة ولجان الترشيحات والمكافآت (Board Panel Interview)",
      "محاكاة أزمة حوكمة أو تسريب بيانات جسيم (Crisis Leadership Simulation)",
      "مقابلة الرؤية الاستراتيجية وخطة الـ 100 يوم الأولى (First 100 Days Plan)",
      "مقابلة التفاوض والتأثير وإدارة التغيير المؤسسي (Change & Stakeholder Management)"
    ],
    targetRoles: [
      {
        level: "junior",
        titleAr: "قائد فريق واعد / مشرف مهني (Emerging Team Leader)",
        experience: "2 - 5 سنوات",
        keyCompetencies: ["توجيه الفريق وتوزيع المهام", "فض النزاعات الميدانية وبناء ثقافة الأمان النفسي", "التواصل الفعال مع الإدارة", "المساءلة وجودة التسليم"],
        expectedSalaryRange: "14,000 - 22,000 ريال"
      },
      {
        level: "senior",
        titleAr: "رئيس قسم / مدير إدارة أول (Senior Department Head)",
        experience: "6 - 9 سنوات",
        keyCompetencies: ["قيادة مبادرات التغيير المؤسسي (Kotter Model)", "إدارة توقعات أصحاب المصلحة المعقدة", "تحسين الأداء تحت الضغط", "المفاضلة في تخصيص الموارد"],
        expectedSalaryRange: "22,000 - 36,000 ريال"
      },
      {
        level: "manager",
        titleAr: "مرشح لقيادة إدارة عليا / مدير عام (VP / Senior Leadership)",
        experience: "8 - 12 سنة",
        keyCompetencies: ["بناء وإدارة فرق العمل عالية الأداء", "التواصل متعدد المستويات وحل النزاعات الاستراتيجية", "خطة الـ 100 يوم الأولى والمكاسب السريعة", "تحقيق المستهدفات والتحول"],
        expectedSalaryRange: "30,000 - 50,000 ريال"
      },
      {
        level: "executive",
        titleAr: "تنفيذي أول / عضو لجنة مراجعة ومجلس إدارة (C-Suite / Board Director)",
        experience: "12+ سنة",
        keyCompetencies: ["الإشراف على الحوكمة الرشيدة ولوائح CMA", "القيادة وقت الأزمات الكبرى", "المواءمة الاستراتيجية مع رؤية 2030", "اتخاذ القرارات المصيرية وحماية ثروة المساهمين"],
        expectedSalaryRange: "55,000 - 110,000+ ريال"
      }
    ],
    prepJourneyPhases: [
      { phase: 1, title: "صياغة خطة الـ 100 يوم الأولى", desc: "إعداد خطة متكاملة للتقييم، تحديد الأولويات، وكسب ثقة الإدارة والمجلس.", duration: "أسبوع 1" },
      { phase: 2, title: "أسئلة الحوكمة وإدارة الأزمات", desc: "التدرب على الإجابة عن تجاوزات الإدارة وتضارب المصالح وهبوط الأداء المفاجئ.", duration: "أسبوع 2" },
      { phase: 3, title: "الحضور التنفيذي (Executive Presence)", desc: "تعزيز الثقة، لغة الجسد، الإيجاز البليغ، والرد الدبلوماسي الحاسم.", duration: "أسبوع 3" },
      { phase: 4, title: "محاكاة المقابلة مع لجنة المقابلات القيادية", desc: "جلسة محاكاة شاملة لقياس مدى ملاءمة المرشح لثقافة وتحديات المنشأة.", duration: "أسبوع 4" }
    ]
  },
  {
    id: "cybersecurity",
    titleAr: "الأمن السيبراني",
    titleEn: "Cybersecurity & InfoSec",
    badge: "ضوابط NCA • ISO 27001 • CISO",
    iconName: "ShieldAlert",
    colorClass: {
      bg: "bg-rose-500/15",
      border: "border-rose-500/40",
      text: "text-rose-700",
      lightBg: "bg-rose-500/10",
      accent: "text-rose-600",
    },
    descriptionAr: "إعداد شامل لمقابلات الأمن السيبراني، الاستجابة للحوادث، مراكز العمليات السيبرانية SOC، ضوابط الهيئة الوطنية NCA، واختبار الاختراق وسياسات CISO.",
    interviewTypes: [
      "المقابلة الفنية في ضوابط الهيئة الوطنية (NCA ECC / CSCC / DCC / TCC)",
      "محاكاة الاستجابة لحوادث الاختراق والفدية (Incident Response & Forensics)",
      "مقابلة هندسة الأمن السيبراني وهيكلية Zero Trust وإدارة الهويات IAM",
      "جلسة العرض على لجنة المخاطر ومجلس الإدارة (CISO Boardroom Defense)"
    ],
    targetRoles: [
      {
        level: "junior",
        titleAr: "محلل أمن سيبراني مبتدئ (Cyber Security Analyst)",
        experience: "0 - 2 سنوات",
        keyCompetencies: ["مراقبة أحداث SIEM وتحليل التنبيهات", "فهم ضوابط NCA ECC الأساسية", "فحص الثغرات Vulnerability Scanning", "تطبيق سياسات كلمة المرور والتشفير"],
        expectedSalaryRange: "9,000 - 15,000 ريال"
      },
      {
        level: "senior",
        titleAr: "أخصائي استجابة للحوادث واختبار اختراق (Senior SecOps / Pentester)",
        experience: "3 - 6 سنوات",
        keyCompetencies: ["التحقيق الجنائي الرقمي DFIR", "اختبار الاختراق الأخلاقي Red Teaming", "إدارة أجهزة EDR وحماية النقاط الطرفية", "هندسة قواعد الكشف وتكامل SOAR"],
        expectedSalaryRange: "16,000 - 27,000 ريال"
      },
      {
        level: "manager",
        titleAr: "مدير مركز العمليات السيبرانية SOC / مدير الأمن السيبراني (Cyber Security Manager)",
        experience: "7 - 11 سنة",
        keyCompetencies: ["إدارة وتشغيل مركز SOC 24/7", "الامتثال لضوابط NCA و SAMA CSF", "إدارة مخاطر سلاسل الإمداد السيبرانية TPRM", "قيادة خطط احتواء الكوارث السيبرانية Cyber DRP"],
        expectedSalaryRange: "28,000 - 48,000 ريال"
      },
      {
        level: "executive",
        titleAr: "رئيس قطاع الأمن السيبراني (Chief Information Security Officer - CISO)",
        experience: "12+ سنة",
        keyCompetencies: ["استراتيجية الأمن السيبراني الشاملة والميزانيات", "العلاقة مع الجهات التنظيمية ولجان المراجعة والمخاطر", "حوكمة مرونة الأعمال السيبرانية Cyber Resilience", "بناء ثقافة الأمن والدفاع متعدد الطبقات"],
        expectedSalaryRange: "50,000 - 100,000+ ريال"
      }
    ],
    prepJourneyPhases: [
      { phase: 1, title: "مراجعة معايير وضوابط NCA", desc: "إتقان الضوابط الأساسية ECC وضوابط الحوسبة السحابية CSCC والأنظمة الحساسة CSCC.", duration: "أسبوع 1" },
      { phase: 2, title: "سيناريوهات الاستجابة والتحقيق", desc: "التدرب على سيناريوهات هجمات الفدية Ransomware والتصيد واختراق سلاسل الإمداد.", duration: "أسبوع 2" },
      { phase: 3, title: "معمارية Zero Trust والتشفير", desc: "التصميم الأمني للشبكات المعزولة والوصول المميز PAM وإدارة المفاتيح KMS.", duration: "أسبوع 3" },
      { phase: 4, title: "المحاكاة مع القيادة التنفيذية", desc: "عرض ميزانية الأمن وتبرير الاستثمار ومواجهة لجان المخاطر بعد الأزمات.", duration: "أسبوع 4" }
    ]
  },
  {
    id: "governance_grc",
    titleAr: "الحوكمة والالتزام وإدارة المخاطر (GRC)",
    titleEn: "Governance, Risk & Compliance",
    badge: "100 سؤالاً • NCA ECC • ISO 27001 • NIST • PDPL",
    iconName: "Scale",
    colorClass: {
      bg: "bg-indigo-500/15",
      border: "border-indigo-500/40",
      text: "text-indigo-700",
      lightBg: "bg-indigo-500/10",
      accent: "text-indigo-600",
    },
    descriptionAr: "تأهيل شامل يضم 100 سؤالاً تخصصياً في حوكمة الأمن السيبراني GRC، أطر ISO 27001 و NIST و NCA، تقييم وسجلات المخاطر، استمرارية الأعمال BIA/DRP، وحماية البيانات PDPL والتعامل مع الجهات الرقابية.",
    interviewTypes: [
      "المقابلة التنظيمية في لوائح حوكمة الشركات ومواثيق اللجان (CMA Governance Rules)",
      "مقابلة الامتثال وحماية البيانات الشخصية ونقلها (PDPL & NDMO Compliance)",
      "محاكاة معالجة تضارب المصالح والتعاملات مع الأطراف ذات العلاقة (RPT & Conflict of Interest)",
      "مقابلة قيادة إدارة الالتزام المؤسسي وإدارة العلاقة مع المنظمين (Chief Compliance Panel)"
    ],
    targetRoles: [
      {
        level: "junior",
        titleAr: "أخصائي حوكمة والتزام مبتدئ (GRC / Compliance Officer)",
        experience: "0 - 2 سنوات",
        keyCompetencies: ["متابعة تعاميم الجهات الرقابية", "تحديث سجل الامتثال والمصفوفات", "مراجعة إفصاحات تضارب المصالح", "التحقق من متطلبات الإفصاح الدوري"],
        expectedSalaryRange: "8,500 - 14,000 ريال"
      },
      {
        level: "senior",
        titleAr: "أخصائي حوكمة والتزام أول (Senior GRC Specialist)",
        experience: "3 - 6 سنوات",
        keyCompetencies: ["صياغة لوائح الحوكمة ومواثيق لجان المجلس", "إجراء تقييم أثر حماية البيانات DPIA لنظام PDPL", "إدارة تعاملات الأطراف ذات العلاقة RPT وفق نظام الشركات", "إدارة مصفوفة الامتثال الرقابي والتفتيش"],
        expectedSalaryRange: "15,000 - 25,000 ريال"
      },
      {
        level: "manager",
        titleAr: "مدير إدارة الحوكمة والالتزام (GRC & Compliance Manager)",
        experience: "7 - 11 سنة",
        keyCompetencies: ["قيادة برنامج الامتثال الشامل للشركات المدرجة والمالية", "أمانة سر مجلس الإدارة ولجانه المنبثقة", "حوكمة البيانات الوطنية NDMO والذكاء الاصطناعي", "التحقيق في بلاغات عدم الامتثال وحماية المبلّغين"],
        expectedSalaryRange: "26,000 - 45,000 ريال"
      },
      {
        level: "executive",
        titleAr: "رئيس قطاع الحوكمة والالتزام (Chief Governance & Compliance Officer)",
        experience: "12+ سنة",
        keyCompetencies: ["المواءمة المؤسسية مع رؤية 2030 وأحدث لوائح الشركات", "إدارة العلاقة الاستراتيجية مع البنك المركزي وهيئة السوق المالية", "بناء ثقافة النزاهة والحوكمة الرشيدة", "حماية الشركة ومجلس الإدارة من المسؤوليات النظامية"],
        expectedSalaryRange: "48,000 - 95,000+ ريال"
      }
    ],
    prepJourneyPhases: [
      { phase: 1, title: "إتقان نظام الشركات ولوائح CMA", desc: "التركيز على المواد 71 و 72 وحقوق المساهمين وتشكيل لجان المراجعة والمكافآت.", duration: "أسبوع 1" },
      { phase: 2, title: "نظام حماية البيانات PDPL و NDMO", desc: "فهم المعالجة النظامية وحقوق أصحاب البيانات ونقل البيانات خارج المملكة.", duration: "أسبوع 2" },
      { phase: 3, title: "سيناريوهات تضارب المصالح والإفصاح", desc: "حل دراسات حالة التعاملات مع الأطراف ذات العلاقة وتجاوزات الصلاحيات.", duration: "أسبوع 3" },
      { phase: 4, title: "المحاكاة مع رئيس مجلس الإدارة واللجان", desc: "التدرب على إدارة اجتماعات الجمعيات العامة والمجالس والرد على المنظمين.", duration: "أسبوع 4" }
    ]
  },
  {
    id: "it_audit",
    titleAr: "مراجعة تقنية المعلومات IT Audit",
    titleEn: "IT Audit & Tech Systems",
    badge: "ISACA CISA • COBIT • ITGC",
    iconName: "Cpu",
    colorClass: {
      bg: "bg-purple-500/15",
      border: "border-purple-500/40",
      text: "text-purple-700",
      lightBg: "bg-purple-500/10",
      accent: "text-purple-600",
    },
    descriptionAr: "تدريب تخصصي لاجتياز مقابلات تدقيق نظم وتقنية المعلومات، الضوابط العامة للتقنية (ITGC)، ضوابط التطبيقات (ITAC)، تدقيق السحابة، ونظم ERP.",
    interviewTypes: [
      "المقابلة الفنية في الضوابط العامة لتقنية المعلومات (ITGC / CISA Framework)",
      "مقابلة تدقيق بيئات السحابة وخطوط التطوير (Cloud & DevOps Audit)",
      "دراسة حالة مراجعة صلاحيات ERP وفصل المهام الآلي (SAP/Oracle SoD Audit)",
      "مقابلة مراجعة استمرارية الأعمال التقنية والتعافي من الكوارث (IT DRP / BCP Audit)"
    ],
    targetRoles: [
      {
        level: "junior",
        titleAr: "مراجع تقنية معلومات مبتدئ (Junior IT Auditor)",
        experience: "0 - 2 سنوات",
        keyCompetencies: ["فحص ضوابط إدارة الوصول والهويات", "تدقيق إجراءات النسخ الاحتياطي والاختبار", "مراجعة طلبات التغيير Change Management", "توثيق مسار التدقيق لقواعد البيانات"],
        expectedSalaryRange: "9,000 - 15,000 ريال"
      },
      {
        level: "senior",
        titleAr: "مراجع تقنية معلومات أول (Senior IT Auditor)",
        experience: "3 - 6 سنوات",
        keyCompetencies: ["تدقيق ضوابط التطبيقات الآلية (ITAC)", "فحص تكوينات السحابة AWS/Azure وفق معايير CIS", "مراجعة واجهات البرمجة APIs وأمن التشفير", "تحليل سجلات قواعد البيانات وصلاحيات DBA"],
        expectedSalaryRange: "16,000 - 26,000 ريال"
      },
      {
        level: "manager",
        titleAr: "مدير مراجعة تقنية المعلومات (IT Audit Manager)",
        experience: "7 - 11 سنة",
        keyCompetencies: ["إعداد خطة المراجعة السنوية للأنظمة والتحول الرقمي", "مراجعة حوكمة تقنية المعلومات COBIT 2019", "تدقيق مشاريع التحول الكبرى وتطبيق ERP", "إدارة فرق التدقيق التقني وتقارير لجنة المراجعة"],
        expectedSalaryRange: "27,000 - 46,000 ريال"
      },
      {
        level: "executive",
        titleAr: "رئيس تدقيق التكنولوجيا والأنظمة (Head of Technology Audit / Director)",
        experience: "12+ سنة",
        keyCompetencies: ["التدقيق الاستراتيجي على الذكاء الاصطناعي والأتمتة", "حوكمة سلاسل الإمداد التقنية والموردين السحابيين", "الربط بين المخاطر التقنية والأهداف المالية والتشغيلية", "تقديم التأكيد المستقل للمجلس على التحول الرقمي"],
        expectedSalaryRange: "48,000 - 90,000+ ريال"
      }
    ],
    prepJourneyPhases: [
      { phase: 1, title: "مراجعة نطاقات CISA الأربعة", desc: "حوكمة تقنية المعلومات، إدارة التغيير، إدارة الوصول، واستمرارية العمليات.", duration: "أسبوع 1" },
      { phase: 2, title: "تدقيق السحابة وقواعد البيانات", desc: "فحص بيئات AWS/Azure و Kubernetes وصلاحيات المستخدمين المميزين PAM.", duration: "أسبوع 2" },
      { phase: 3, title: "مصفوفة SoD في أنظمة ERP", desc: "حل سيناريوهات تضارب الصلاحيات بين المشتريات والمدفوعات والمبرمجين.", duration: "أسبوع 3" },
      { phase: 4, title: "المحاكاة مع CIO و CISO ولجنة المراجعة", desc: "التدرب على الدفاع عن الملاحظات التقنية الحرجة وإقناع الإدارة بالتصحيح.", duration: "أسبوع 4" }
    ]
  },
  {
    id: "risk_management",
    titleAr: "إدارة المخاطر المؤسسية ERM",
    titleEn: "Enterprise Risk Management",
    badge: "ISO 31000 • COSO ERM • SAMA Risk",
    iconName: "AlertTriangle",
    colorClass: {
      bg: "bg-orange-500/15",
      border: "border-orange-500/40",
      text: "text-orange-700",
      lightBg: "bg-orange-500/10",
      accent: "text-orange-600",
    },
    descriptionAr: "إعداد معمق لمقابلات إدارة المخاطر الشاملة، تحديد شهية المخاطر (Risk Appetite)، مؤشرات الإنذار المبكر KRI، واختبارات الإجهاد والسيناريوهات القصوى.",
    interviewTypes: [
      "المقابلة المنهجية في أطر إدارة المخاطر (ISO 31000 & COSO ERM Frameworks)",
      "مقابلة بناء مصفوفة شهية المخاطر ومؤشرات KRI (Risk Appetite & Tolerance Limits)",
      "محاكاة سيناريوهات اختبارات الإجهاد المالي والتشغيلي (Stress Testing & Scenario Analysis)",
      "جلسة العرض على لجنة المخاطر بمجلس الإدارة (Chief Risk Officer Board Defense)"
    ],
    targetRoles: [
      {
        level: "junior",
        titleAr: "محلل مخاطر مبتدئ (Risk Analyst)",
        experience: "0 - 2 سنوات",
        keyCompetencies: ["تحديث سجل المخاطر المؤسسي", "جمع بيانات مؤشرات KRI الدورية", "حساب درجات المخاطر الكامنة والمتبقية", "إعداد تقارير خرائط الحرارة Heatmaps"],
        expectedSalaryRange: "8,500 - 14,000 ريال"
      },
      {
        level: "senior",
        titleAr: "أخصائي إدارة مخاطر أول (Senior ERM Specialist)",
        experience: "3 - 6 سنوات",
        keyCompetencies: ["تطوير إطار ومصفوفات تقييم المخاطر (RCSA)", "تصميم مؤشرات الإنذار المبكر KRI وحدود التحمل", "تقييم مخاطر المشاريع والاستثمارات الكبرى", "إجراء حلقات عمل تقييم المخاطر مع الإدارات التشغيلية"],
        expectedSalaryRange: "15,000 - 25,000 ريال"
      },
      {
        level: "manager",
        titleAr: "مدير إدارة المخاطر المؤسسية (Enterprise Risk Manager)",
        experience: "7 - 11 سنة",
        keyCompetencies: ["بناء وتفعيل إطار شهية المخاطر Risk Appetite Framework", "إجراء اختبارات الإجهاد والتحمل المالي والتشغيلي", "دمج المخاطر في اتخاذ القرارات الاستراتيجية والموازنات", "إعداد تقارير لجنة المخاطر بمجلس الإدارة ومتابعة خطط المعالجة"],
        expectedSalaryRange: "26,000 - 45,000 ريال"
      },
      {
        level: "executive",
        titleAr: "رئيس قطاع إدارة المخاطر (Chief Risk Officer - CRO)",
        experience: "12+ سنة",
        keyCompetencies: ["استراتيجية المخاطر الشاملة وحماية رأس المال", "المواءمة مع متطلبات البنك المركزي SAMA والهيئات التنظيمية", "قيادة إدارة المخاطر الناشئة والجيوسياسية والسيبرانية", "تقديم المشورة الاستراتيجية لمجلس الإدارة واللجنة التنفيذية"],
        expectedSalaryRange: "50,000 - 100,000+ ريال"
      }
    ],
    prepJourneyPhases: [
      { phase: 1, title: "مراجعة معايير ISO 31000 و COSO ERM", desc: "إتقان مبادئ إدارة المخاطر، دورة التقييم، وتحديد المخاطر الكامنة والمتبقية.", duration: "أسبوع 1" },
      { phase: 2, title: "بناء وثيقة شهية المخاطر ومؤشرات KRI", desc: "صياغة حدود التحمل النوعية والكمية وربطها بالمؤشرات المالية والتشغيلية.", duration: "أسبوع 2" },
      { phase: 3, title: "اختبارات الإجهاد والسيناريوهات", desc: "محاكاة أزمات السيولة، تعثر الموردين الحرجين، وهبوط الإيرادات بنسبة 40%.", duration: "أسبوع 3" },
      { phase: 4, title: "المحاكاة مع لجنة المخاطر ومجلس الإدارة", desc: "التدرب على الدفاع عن سجل المخاطر وتوجيه استراتيجية الشركة في بيئة متقلبة.", duration: "أسبوع 4" }
    ]
  }
];

export const SPECIALIZED_QUESTIONS_DB: InterviewQuestion[] = [
  // ==========================================
  // 0. GOVERNANCE, RISK & COMPLIANCE (GRC 100 QUESTIONS)
  // ==========================================
  ...GRC_100_QUESTIONS_DB,

  // ==========================================
  // 1. INTERNAL AUDIT & GOVERNANCE QUESTIONS
  // ==========================================
  {
    id: "ia-jun-1",
    track: "internal_audit",
    level: "junior",
    type: "technical",
    categoryLabel: "صياغة الملاحظات (5C Model)",
    questionAr: "ما هي عناصر صياغة الملاحظة الرقابية وفق نموذج (5Cs)، وكيف تستخدمها لتوثيق نتائج الفحص الميداني؟",
    questionEn: "What are the 5C elements of an audit finding, and how do you use them to document fieldwork results?",
    targetCompetency: "صياغة تقارير التدقيق وهيكلة أوراق العمل",
    context: "اختبار إلمام المراجع المبتدئ بالمعايير المهنية في التوثيق ومنع الجدل مع الإدارات الخاضعة للمراجعة.",
    starModelAnswer: {
      situation: "أثناء فحص عينة سلف نقدية مؤقتة، لاحظت وجود مبالغ معلقة تجاوزت 90 يوماً دون تسوية نظامية.",
      task: "توثيق الملاحظة في ورقة عمل مهنية خالية من الغموض استناداً لنموذج الـ 5Cs.",
      action: "حددت المعيار (Criteria: اللائحة تلزم بالتسوية خلال 15 يوماً)، والحالة (Condition: 12 سلفة معلقة بقيمة 350 ألف ريال)، والسبب الجذري (Cause: غياب التنبيه الآلي في ERP)، والأثر (Consequence: مخاطر تسريب مالي)، والتوصية (Corrective Action: تفعيل إيقاف الصرف التلقائي لمن لديه عهدة معلقة).",
      result: "اعتمد المشرف الملاحظة فوراً ووافقت الإدارة المالية على تنفيذ التوصية خلال أسبوعين."
    },
    greenFlags: [
      "ذكر الأركان الخمسة: المعيار، الحالة، السبب، الأثر، والتوصية.",
      "التمييز الواضح بين السبب الجذري (Root Cause) والعَرَض الظاهري.",
      "تقديم توصية قابلة للتطبيق ومرتبطة بمعالجة السبب."
    ],
    redFlags: [
      "الخلط بين السبب والأثر.",
      "صياغة توصية إنشائية غير محددة (مثل: يرجى المتابعة والحرص).",
      "عدم تحديد السند النظامي أو اللائحي للمعيار."
    ],
    frameworkRef: "IIA Performance Standard 2400 (Communicating Results) & Root Cause Analysis",
    seniorityAdvice: "للمراجع المبتدئ: اذكر دائماً مثالاً حقيقياً يوضح تسلسل انتقالك من فحص العينة إلى كتابة التوصية."
  },
  {
    id: "ia-jun-2",
    track: "internal_audit",
    level: "junior",
    type: "behavioral",
    categoryLabel: "التعامل مع مقاومة الموظفين الخاضعين للمراجعة",
    questionAr: "عندما تطلب مستندات أو عينات من موظف ويماطل في تزويدك بها بحجة انشغاله الشديد أو عدم أهميتها، كيف تتصرف؟",
    questionEn: "When an auditee delays providing requested documents claiming they are too busy, how do you handle the situation?",
    targetCompetency: "التواصل المهني والدبلوماسية وحل العقبات الميدانية",
    context: "قياس مهارات التواصل الشفهي للمراجع وعدم الانجرار إلى صدامات شخصية مع الحفاظ على الجدول الزمني للمهمة.",
    starModelAnswer: {
      situation: "خلال مراجعة إدارة المبيعات، ماطل مسؤول العقود في تسليم 15 ملف عميل لمدة 4 أيام متتالية.",
      task: "الحصول على العينات المطلوبة دون تعطيل خطة التدقيق ودون خلق توتر في بيئة العمل.",
      action: "اجتمعت معه شخصياً بأسلوب ودي، وشرحت له أهداف المراجعة كشريك يهدف لتحسين الإجراءات، وتفهمت ضغط عمله ورتبت معه مواعيد مجدولة لتسليم الملفات على دفعات، مع تذكيره بلباقة بصلاحيات ميثاق المراجعة.",
      result: "سلم الموظف كامل الملفات خلال 24 ساعة، وأنجزنا الفحص في موعده مع بناء علاقة تعاون إيجابية."
    },
    greenFlags: [
      "استخدام التواصل المباشر وتفهم ظروف الإدارة الخاضعة للمراجعة.",
      "الاستناد إلى ميثاق المراجعة المعتمد بأسلوب دبلوماسي.",
      "إبلاغ مشرف المهمة في حال استمرار التعنت بدلاً من التصعيد الفردي."
    ],
    redFlags: [
      "التهديد بسلطة المراجعة أو الدخول في مشادة كلامية.",
      "الاستسلام للتعطيل وتجاوز العينات دون فحصها.",
      "الشكوى المباشرة للإدارة العليا دون اتباع التدرج المهني."
    ],
    frameworkRef: "IIA Standard 1200 (Proficiency & Due Professional Care) & Stakeholder Engagement",
    seniorityAdvice: "ركز على مهارة كسب ثقة الموظف الميداني وشرح الغرض الوقائي من طلب المستندات."
  },
  {
    id: "ia-sen-1",
    track: "internal_audit",
    level: "senior",
    type: "situational",
    categoryLabel: "الشك المهني وضغوط الإدارة التنفيذية",
    questionAr: "خلال مراجعتك، طلب منك الرئيس التنفيذي ودياً تأجيل إصدار تقرير يتضمن ملاحظة جوهرية عن تضارب مصالح حتى نهاية الربع المالي. كيف تتصرف؟",
    questionEn: "The CEO informally requests delaying an audit report with a major conflict of interest finding until quarter-end. How do you handle this?",
    targetCompetency: "الموضوعية والاستقلالية المهنية (IIA Standard 1100)",
    context: "اختبار صمود المدقق الأول أمام الضغوط التنفيذية والموازنة بين الحوار المهني والالتزام بالتبعية الوظيفية للجنة المراجعة.",
    starModelAnswer: {
      situation: "اكتشف فريقي ثغرة جوهرية في إسناد عقود لمورد مرتبط بمسؤول تنفيذي، وطلب الرئيس التنفيذي تأجيل الملاحظة حتى لا تتأثر تقييمات الإدارة.",
      task: "حماية استقلالية التقرير والالتزام برفع المخاطر الجوهرية للجنة المراجعة في موعدها دون خلق صدام غير مبرر.",
      action: "شرحت للرئيس التنفيذي أن المعايير وميثاق المراجعة يلزمان بتضمين الملاحظة، واقترحت توثيق وجهة نظر الإدارة وخطة التصحيح العاجلة بالتفصيل داخل التقرير، مع إبقاء جدول الرفع المعتمد للجنة المراجعة دون تأخير.",
      result: "صدر التقرير متوازناً وتضمن خطة الإدارة العلاجية، وأشادت لجنة المراجعة بمهنية الطرح وشفافية المتابعة."
    },
    greenFlags: [
      "الاستناد الصريح إلى ميثاق المراجعة والتبعية للجنة المراجعة.",
      "تقديم حل مهني بتضمين رد الإدارة وخطة العلاج دون حجب المخاطر.",
      "الحفاظ على النزاهة والموضوعية التامة."
    ],
    redFlags: [
      "الموافقة على حذف أو تأجيل الملاحظة الجوهرية.",
      "الصدام الهجومي مع الرئيس التنفيذي وقطع قنوات الحوار.",
      "الجهل بآلية التبعية المزدوجة (Dual Reporting Lines)."
    ],
    frameworkRef: "IIA Standard 1110 (Organizational Independence) & Standard 1120 (Individual Objectivity)",
    seniorityAdvice: "للمدقق الأول: أثبت للمحاور أنك قادر على قول 'لا' بحزم دبلوماسي مدعوم بالمعايير والأدلة."
  },
  {
    id: "ia-sen-2",
    track: "internal_audit",
    level: "senior",
    type: "technical",
    categoryLabel: "بناء مصفوفة المخاطر والضوابط (RCM & Data Analytics)",
    questionAr: "كيف تبني مصفوفة المخاطر والضوابط (RCM) لدورة المشتريات؟ وكيف توظف تحليل البيانات (Data Analytics) لكشف الاحتيال والموردين الوهميين؟",
    questionEn: "How do you build a Risk & Control Matrix (RCM) for P2P cycle, and how do you use Data Analytics to detect shell companies?",
    targetCompetency: "تقييم المخاطر الرقابية وتوظيف أدوات التحليل الرقمي المتقدمة",
    context: "تقييم قدرة المرشح على ربط أهداف الرقابة الداخلية بإجراءات الفحص الرقمي الشامل.",
    starModelAnswer: {
      situation: "في دورة مشتريات حجمها 180 مليون ريال، كان مطلوباً تقييم فعالية الضوابط الوقائية والكاشفة ضد مخاطر الموردين الوهميين.",
      task: "بناء RCM شامل وتطبيق اختبارات تحليل البيانات على كامل مجتمع أوامر الشراء بدلاً من العينات العشوائية.",
      action: "حددت المخاطر الحرجة (إنشاء مورد غير معتمد، تجزئة أوامر الشراء Split POs لتجاوز الصلاحيات، وتطابق الحسابات البنكية). استخدمت SQL و Excel المتقدم لمطابقة أرقام هواتف وعناوين الموردين ببيانات موظفي الشركة، وفحصت أوامر الشراء التي تقع مباشرة تحت سقف صلاحيات الاعتماد (مثل 49,500 ريال لسقف 50,000 ريال).",
      result: "كشف التحليل 3 حالات تجزئة شراء متعمدة وحالة تضارب مصالح مع مورد مسجل باسم قريب موظف، وتم إغلاق الثغرات واسترداد مبالغ مهدورة."
    },
    greenFlags: [
      "فهم عميق لمفاهيم فصل المهام (SoD) والضوابط الوقائية مقابل الكاشفة.",
      "استخدام تقنيات تحليل البيانات الحديثة ومطابقة السجلات (Matching & Benford's Law).",
      "ربط مصفوفة RCM بمكونات إطار COSO للرقابة الداخلية."
    ],
    redFlags: [
      "الاعتماد فقط على الفحص اليدوي التقليدي للعينات الورقية.",
      "عدم معرفة سيناريوهات الاحتيال الشائعة في دورة المشتريات (Split POs, Shell Vendors).",
      "الخلط بين المخاطر الملازمة (Inherent Risk) والمخاطر المتبقية (Residual Risk)."
    ],
    frameworkRef: "COSO Control Activities & IIA Standard 2200 (Engagement Planning) & Fraud Risk Assessment",
    seniorityAdvice: "استعرض لغة تقنية دقيقة مثل: Duplication Testing, Fuzzy Matching, and Threshold Circumvention."
  },
  {
    id: "ia-mgr-1",
    track: "internal_audit",
    level: "manager",
    type: "technical",
    categoryLabel: "التخطيط السنوي المبني على المخاطر (RBAP)",
    questionAr: "كيف تبني خطة المراجعة الداخلية السنوية المبنية على المخاطر (Risk-Based Audit Plan) من الصفر؟ وما هي مدخلاتك الأساسية؟",
    questionEn: "How do you build a Risk-Based Annual Audit Plan from scratch? What are your key inputs?",
    targetCompetency: "التخطيط الاستراتيجي للتدقيق وإدارة الكون الرقابي (Audit Universe)",
    context: "تقييم منهجية مدير التدقيق في شمولية التغطية ومواءمة الموارد مع أولويات المنظمة وتوقعات لجنة المراجعة.",
    starModelAnswer: {
      situation: "عند تولي إدارة التدقيق، كانت الخطة السنوية السابقة مبنية على جداول زمنية مكررة دون مواكبة للمخاطر المستجدة.",
      task: "إعادة بناء خطة مراجعة مرنة ومبنية على المخاطر تعكس استراتيجية الشركة وتلبي متطلبات لجنة المراجعة.",
      action: "حدثت 'الكون الرقابي' (Audit Universe)، وأجريت مقابلات مع القيادة التنفيذية ورئيس لجنة المراجعة، وطابقت سجل المخاطر المؤسسي (ERM) مع الأنشطة وفق مصفوفة الاحتمالية والأثر. وخصصت 70% من ساعات الفريق للمخاطر العالية، و15% للمهام الاستشارية، و15% كاحتياطي زمني للمهام الطارئة والتحقيقات.",
      result: "اعتمدت لجنة المراجعة الخطة بالإجماع، وحققت التغطية أعلى معدل إضافة قيمة وانخفضت الملاحظات المتكررة بنسبة 40%."
    },
    greenFlags: [
      "الربط بين استراتيجية الشركة وسجل المخاطر المؤسسي (ERM).",
      "تضمين احتياطي زمني (Contingency Buffer) للمهام الطارئة والتحقيقات.",
      "تحديد متطلبات الموارد والكفاءات وتحديث الخطة دورياً (Dynamic Audit Planning)."
    ],
    redFlags: [
      "الاعتماد فقط على المراجعة الدورية الروتينية.",
      "تجاهل استشارة أصحاب المصلحة ولجنة المراجعة.",
      "عدم مواءمة الخطة مع ساعات العمل الفعلية وكفاءات الفريق."
    ],
    frameworkRef: "IIA Standard 2010 (Planning) & COSO ERM Framework",
    seniorityAdvice: "لمستوى المدير: ركز على كيفية التحديث المستمر للخطة (Dynamic Planning) كل ربع سنة لتغطية المخاطر الناشئة."
  },
  {
    id: "ia-mgr-2",
    track: "internal_audit",
    level: "manager",
    type: "behavioral",
    categoryLabel: "إدارة فرق العمل وضمان الجودة (QAIP & Leadership)",
    questionAr: "كيف تضمن جودة أعمال التدقيق وتطابقها مع المعايير (QAIP)؟ وكيف تتعامل مع انخفاض أداء أحد كبار المدققين في فريقك؟",
    questionEn: "How do you maintain audit quality via QAIP, and how do you handle underperformance in a Senior Auditor?",
    targetCompetency: "إدارة الأداء، القيادة التمكينية، وتطبيق برنامج توكيد الجودة وتحسينها",
    context: "قياس قدرة مدير التدقيق على التوفيق بين الجودة المهنية الصارمة والقيادة الإنسانية الفعالة للفريق.",
    starModelAnswer: {
      situation: "أظهر التقييم الدوري الداخلي تراجعاً في دقة أوراق العمل وتأخراً في تسليم التقارير من أحد المدققين ذوي الخبرة.",
      task: "استعادة معايير الجودة دون فقدان المدقق أو التأثير سلباً على معنويات الفريق.",
      action: "طبقت مراجعة الجودة المستمرة (Ongoing Monitoring ضمن QAIP)، وجلست مع المدقق في جلسة تغذية راجعة فردية مبنية على الحقائق والأمثلة. اكتشفت وجود فجوة في استخدام أداة التحليل الرقمي الجديدة وضغط في جدول المهام، فوضعت له خطة تدريب مكثفة لمدة شهر مع مراجعة ثنائية مرحلية (Peer Review).",
      result: "استعاد المدقق مستواه المتميز، وارتفعت نسبة مطابقة أوراق العمل لمعايير IIA إلى 98% واجتزنا التقييم الخارجي بنجاح."
    },
    greenFlags: [
      "تطبيق برنامج توكيد الجودة الداخلي المستمر (QAIP).",
      "استخدام أسلوب التغذية الراجعة الموضوعية القائمة على الأدلة.",
      "وضع خطة دعم وتدريب عملية قبل اللجوء للإجراءات العقابية."
    ],
    redFlags: [
      "تجاهل تراجع الجودة حتى تظهر العيوب في تقارير لجنة المراجعة.",
      "الهجوم الشخصي على الموظف دون بحث الأسباب الجذرية لانخفاض الأداء.",
      "إلغاء دور الإشراف ومراجعة أوراق العمل (Supervisory Review)."
    ],
    frameworkRef: "IIA Standard 1300 (Quality Assurance and Improvement Program) & Performance Management",
    seniorityAdvice: "أبرز وعيك بمتطلبات التقييم الخارجي المستقل للجودة كل 5 سنوات وفق معايير IIA."
  },
  {
    id: "ia-exec-1",
    track: "internal_audit",
    level: "executive",
    type: "situational",
    categoryLabel: "الحوكمة الاستراتيجية والتبعية للجنة المراجعة (CAE Level)",
    questionAr: "بصفتك رئيساً تنفيذياً للمراجعة (CAE)، كيف تصيغ ميثاق المراجعة الداخلية (Audit Charter) وتضمن استقلالية النشاط في ظل محاولات بعض التنفيذيين تقييد نطاق التدقيق؟",
    questionEn: "As a CAE, how do you establish the Audit Charter and safeguard independence against executive scope limitations?",
    targetCompetency: "قيادة نشاط التدقيق الداخلي، حوكمة مجالس الإدارة، والدفاع عن الاستقلالية",
    context: "تقييم النضج القيادي الأعلى للـ CAE وقدرته على إدارة العلاقة الدقيقة بين مجلس الإدارة والإدارة التنفيذية.",
    starModelAnswer: {
      situation: "عند تعييني كـ CAE، حاولت الإدارة التنفيذية استثناء قطاع الاستثمارات والمشاريع التوسعية من نطاق المراجعة بحجة سريتها وحساسيتها.",
      task: "تثبيت نطاق مراجعة شامل وغير مقيد يضمن حماية مصالح المساهمين ومجلس الإدارة.",
      action: "صغت ميثاق مراجعة داخلي حديث متوافق مع معايير IIA 2024 ولائحة حوكمة الشركات المحلية، ينص صراحة على الوصول غير المقيد لكافة السجلات والأنظمة والأصول. وعقدت اجتماعاً مغلقاً (Executive Session) مع رئيس لجنة المراجعة لعرض مبررات شمولية النطاق، وتم اعتماد الميثاق رسمياً من مجلس الإدارة وتعميمه على كافة القطاعات.",
      result: "أصبح لنشاط المراجعة صلاحية فحص كافة العمليات، وتم تنفيذ مراجعة استباقية لقطاع الاستثمارات كشفت وفورات بـ 22 مليون ريال."
    },
    greenFlags: [
      "الاستناد للمصادقة السنوية على ميثاق المراجعة من مجلس الإدارة ولجنة المراجعة.",
      "تفعيل جلسات الاجتماع الخاصة المنفصلة (In-Camera Sessions) مع لجنة المراجعة.",
      "التركيز على حماية القيمة المؤسسية ومساءلة الحوكمة الرشيدة."
    ],
    redFlags: [
      "القبول بتقييد نطاق التدقيق خوفاً من الصدام مع الإدارة التنفيذية.",
      "تجاهل الإفصاح للجنة المراجعة عن أي قيود على النطاق أو الموارد.",
      "عدم تحديث ميثاق التدقيق وفق المعايير العالمية المحدثة (IIA 2024)."
    ],
    frameworkRef: "IIA Global Internal Audit Standards 2024 (Domain III: Governing the Internal Audit Function)",
    seniorityAdvice: "للرئيس التنفيذي للتدقيق: تحدث بلغة الحوكمة الاستراتيجية وإدارة مخاطر السمعة واستباق المخاطر الكبرى للمجلس."
  },

  // ==========================================
  // 2. CORPORATE FINANCE & ACCOUNTING QUESTIONS
  // ==========================================
  {
    id: "fa-jun-1",
    track: "finance_accounting",
    level: "junior",
    type: "technical",
    categoryLabel: "أساس الاستحقاق والتسويات الجردية",
    questionAr: "ما هو الفرق الجوهري بين الأساس النقدي وأساس الاستحقاق؟ وكيف تعالج المصروفات المدفوعة مقدماً والإيرادات المستحقة في نهاية الشهر؟",
    questionEn: "What is the difference between cash and accrual accounting, and how do you record prepayments and accrued revenue?",
    targetCompetency: "إتقان القيود المحاسبية، أساس الاستحقاق، ومبادئ IFRS الأساسية",
    context: "فحص الأساس المحاسبي للمرشح وقدرته على فهم منطق القيود ومطابقة الإيرادات والمصروفات (Matching Principle).",
    starModelAnswer: {
      situation: "في نهاية الشهر المالي، دفعت الشركة إيجار مكاتب سنوي مقدماً بقيمة 120,000 ريال، بينما قدمت خدمات استشارية لعميل بقيمة 40,000 ريال لم تصدر فاتورتها بعد.",
      task: "تسجيل القيود المحاسبية الصحيحة وفق أساس الاستحقاق لضمان عدالة القوائم المالية الشهرية.",
      action: "سجلت الإيجار في حساب الأصول المتداولة (مصروف إيجار مدفوع مقدماً)، ثم أجريت قيد تسوية شهري بإثبات 10,000 ريال كمصروف إيجار وتخفيض الأصل. وبالنسبة للخدمات، أثبتت إيراداً مستحقاً في الأصول المتداولة بقيمة 40,000 ريال مقابل حساب الإيرادات.",
      result: "تطابقت القوائم المالية تماماً مع مبدأ مقابلة الإيرادات بالمصروفات، ولم تتشوه نتائج الشهر بأثر التدفق النقدي الاستثنائي."
    },
    greenFlags: [
      "فهم دقيق لقيد الإثبات وقيد التسوية في نهاية كل فترة.",
      "تطبيق مبدأ المقابلة (Matching Principle) بوضوح.",
      "معرفة أثر كل قيد على قائمة الدخل والميزانية العمومية."
    ],
    redFlags: [
      "الخلط بين المصروف المقدم والمصروف المستحق.",
      "الاعتقاد بأن المصروف يسجل بالكامل في قائمة الدخل وقت سداد النقد.",
      "عدم معرفة كيفية إقفال الحسابات الوسيطة."
    ],
    frameworkRef: "IAS 1 (Presentation of Financial Statements) & Accrual Accounting Concepts",
    seniorityAdvice: "للمحاسب المبتدئ: اشرح القيد بأطرافه المدينة والدائنة مع ذكر الأثر على الأصول وحقوق الملكية."
  },
  {
    id: "fa-jun-2",
    track: "finance_accounting",
    level: "junior",
    type: "situational",
    categoryLabel: "التسويات البنكية ومطابقة الحسابات",
    questionAr: "أثناء إعدادك لمذكرة التسوية البنكية الشهرية، وجدت فارقاً غير مطابق بقيمة 75,000 ريال بين رصيد البنك وسجلات الدفاتر. ما هي خطواتك لاكتشاف وتصحيح الفارق؟",
    questionEn: "During your monthly bank reconciliation, you find an unexplained variance of 75,000 SAR. What steps do you take to resolve it?",
    targetCompetency: "التدقيق الحسابي، التسويات البنكية، والرقابة على النقدية",
    context: "قياس مهارات التحري الحسابي المنظم وعدم ترك فروقات معلقة دون معالجة جذرية.",
    starModelAnswer: {
      situation: "أظهر ميزان المراجعة الشهري فرقاً بين كشف حساب البنك ودفتر الأستاذ بقيمة 75,000 ريال قبل إقفال الشهر بيومين.",
      task: "تحديد السبب الجذري للفارق وتصحيحه فوراً لضمان صحة رصيد النقدية في الميزانية.",
      action: "قارنت الحركات سطراً بسطر (Tick & Tie)، وبحثت عن الشيكات المصدرة غير المسحوبة، والإيداعات قيد التحصيل، والمصروفات البنكية المخصومة تلقائياً. اكتشفت أن عملية تحصيل من عميل بقيمة 75,000 ريال سُجلت بالخطأ كقيد مكرر في الدفاتر.",
      result: "عكست القيد المكرر بقيد تسوية معتمد، وتطابقت مذكرة التسوية البنكية بنسبة 100% في الموعد المحدد للإقفال."
    },
    greenFlags: [
      "اتباع تسلسل منهجي في فحص الإيداعات بالطريق والشيكات المعلقة.",
      "التحقق من الأخطاء العكسية والقيود المكررة (Transposition & Duplication errors).",
      "توثيق التسوية وإرفاق المستندات المؤيدة."
    ],
    redFlags: [
      "ترحيل الفارق لحساب وسيط دون اكتشاف سببه.",
      "الاعتماد على افتراض أن البنك هو المخطئ دائماً.",
      "تأجيل التسوية إلى الأشهر اللاحقة."
    ],
    frameworkRef: "Cash Management & Internal Control over Financial Reporting (ICFR)",
    seniorityAdvice: "أبرز اهتمامك بالسرعة والتوثيق، واستخدام دوال Excel المتقدمة مثل XLOOKUP لتسريع المطابقة."
  },
  {
    id: "fa-sen-1",
    track: "finance_accounting",
    level: "senior",
    type: "technical",
    categoryLabel: "المعايير الدولية (IFRS 15 & IFRS 16)",
    questionAr: "ما هو الأثر المحاسبي لتطبيق معيار IFRS 16 (عقود الإيجار) على الميزانية العمومية وقائمة الدخل ومؤشر EBITDA؟ وكيف تطبق نموذج الخطوات الخمس في IFRS 15 للاعتراف بالإيراد؟",
    questionEn: "What is the impact of IFRS 16 on the Balance Sheet, P&L, and EBITDA? How do you apply the 5-step model of IFRS 15?",
    targetCompetency: "الفهم العميق للمعايير الدولية للتقارير المالية (IFRS) المتقدمة",
    context: "فحص قدرة المحاسب الأول ورئيس الحسابات على قيادة المعالجات المحاسبية الكبرى المعقدة.",
    starModelAnswer: {
      situation: "كانت شركتنا تدير عقود إيجار تشغيلية لـ 20 فرعاً بقيمة 40 مليون ريال، ولديها عقود بيع برمجيات تتضمن خدمات تركيب ودعم مستمر.",
      task: "تطبيق معيار IFRS 16 لرسملة الإيجارات، وتطبيق IFRS 15 للاعتراف بالإيراد المتعدد العناصر بشكل دقيق.",
      action: "بالنسبة لـ IFRS 16، حسبت القيمة الحالية للدفعات بمعدل الاقتراض الإضافي (IBR)، وسجلت أصل حق استخدام (ROU Asset) والتزام إيجار بالميزانية، واستبدلت الإيجار التشغيلي باستهلاك وفائدة مما رفع EBITDA. وبالنسبة لـ IFRS 15، حددت التزامات الأداء المنفصلة (Performance Obligations)، وفصلت إيراد البيع الفوري عن إيراد الصيانة الممتد على 3 سنوات.",
      result: "تم إعداد القوائم المالية بدون أي تحفظات من المراجع الخارجي (Big 4)، وعكست الأرقام الصورة الحقيقية للالتزامات والإيرادات."
    },
    greenFlags: [
      "شرح ظهور أصل حق الاستخدام (ROU) والتزام الإيجار وأثر ذلك على نسب الرفع المالي.",
      "ذكر خطوات IFRS 15 الخمس بالتفصيل (تحديد العقد، التزامات الأداء، سعر المعاملة، التخصيص، والاعتراف عند الوفاء).",
      "الوعي بأثر المعايير على مؤشرات الربحية والاتفاقيات البنكية (Covenants)."
    ],
    redFlags: [
      "الاعتقاد بأن إيجار IFRS 16 يبقى كمصروف تشغيلي في قائمة الدخل.",
      "الاعتراف بكامل قيمة العقد المتعدد كإيراد فوري دون مراعاة فترات تقديم الخدمة.",
      "الجهل بمعدل الخصم المستخدم (IBR)."
    ],
    frameworkRef: "IFRS 15 (Revenue from Contracts with Customers) & IFRS 16 (Leases)",
    seniorityAdvice: "لرئيس الحسابات: اربط إجابتك بالمعالجات الضريبية والزكوية الناتجة عن هذه الفروق التوقيتية."
  },
  {
    id: "fa-sen-2",
    track: "finance_accounting",
    level: "senior",
    type: "technical",
    categoryLabel: "الامتثال الزكوي والضريبي والفاتورة الإلكترونية (ZATCA)",
    questionAr: "كيف تقوم بمطابقة إقرارات ضريبة القيمة المضافة (VAT Returns) الشهرية مع القوائم المالية؟ وما هي متطلبات المرحلة الثانية من الفاتورة الإلكترونية (الربط والتكامل)؟",
    questionEn: "How do you reconcile monthly VAT returns with GL accounts, and what are Phase 2 E-Invoicing requirements under ZATCA?",
    targetCompetency: "الامتثال الضريبي والزكوي والربط التقني المالي",
    context: "اختبار الجاهزية المحلية للمرشح في التعامل مع متطلبات هيئة الزكاة والضريبة والجمارك وتجنب الغرامات.",
    starModelAnswer: {
      situation: "خلال إعداد الإقرار الربع سنوي، ظهر فارق بين مبيعات حساب الأستاذ العام وإجمالي المبيعات الخاضعة للضريبة بمقدار 2.4 مليون ريال.",
      task: "تسوية الفارق بالكامل قبل موعد تقديم الإقرار الزكوي والتحقق من سلامة الربط مع منصة (فاتورة).",
      action: "أعددت مصفوفة مطابقة تفصيلية بين حسابات الإيرادات وتقرير ضريبة المخرجات وضريبة المدخلات. اكتشفت أن الفارق ناتج عن مبيعات معفاة وصادرات غير خاضعة بنسبة صفرية لم يتم تصنيفها بالرمز الصحيح. وبالتوازي، تأكدت من توليد الـ Cryptographic Stamp و UUID في فواتير نظام ERP متوافقة مع المرحلة الثانية لـ ZATCA.",
      result: "تم تقديم الإقرار بدقة دون أي غرامات، وتطابقت سجلات الشركة مع منصة هيئة الزكاة والضريبة بنسبة 100%."
    },
    greenFlags: [
      "إجراء المطابقة الدورية بين ميزان المراجعة وإقرارات الـ VAT والزكاة.",
      "فهم متطلبات المرحلة الثانية للفاتورة الإلكترونية (Integration & XML formatting).",
      "الوعي بالفروق بين التوريدات الخاضعة، الصفرية، والمعفاة."
    ],
    redFlags: [
      "تقديم الإقرارات الضريبية بناءً على أرقام تقديرية دون مطابقة الدفاتر.",
      "تجاهل ضريبة الاستقطاع (Withholding Tax) على التعاملات مع جهات غير مقيمة.",
      "عدم معرفة متطلبات المرحلة الثانية للفوترة الإلكترونية."
    ],
    frameworkRef: "Saudi ZATCA VAT Regulations & E-Invoicing (Fatoora) Integration Framework",
    seniorityAdvice: "ركز على الاستعداد للفحص الزكوي والضريبي (Tax Audit Readiness) والاحتفاظ بمسار التدقيق الرقمي."
  },
  {
    id: "fa-mgr-1",
    track: "finance_accounting",
    level: "manager",
    type: "situational",
    categoryLabel: "إدارة السيولة ورأس المال العامل في الأزمات",
    questionAr: "تواجه الشركة فجوة سيولة نقدية مفاجئة مع اقتراب موعد مسير الرواتب ومستحقات الموردين الحرجين بعد 10 أيام. ما هي خطتك الفورية لإدارة هذه الأزمة المالية؟",
    questionEn: "The company faces a sudden cash crunch with payroll and critical suppliers due in 10 days. What is your immediate turnaround plan?",
    targetCompetency: "إدارة التدفق النقدي، ترتيب أولويات الإنفاق، وإدارة رأس المال العامل",
    context: "تقييم مهارات المدير المالي في حماية استمرارية الأعمال واتخاذ قرارات تمويلية وتشغيلية حاسمة تحت الضغط.",
    starModelAnswer: {
      situation: "تأخر تحصيل مستخلص رئيسي بقيمة 10 ملايين ريال قبل 10 أيام من موعد استحقاق رواتب بقيمة 6 ملايين ريال والتزامات موردين.",
      task: "تأمين السيولة المطلوبة لصرف الرواتب في موعدها وسداد الموردين الاستراتيجيين دون توقف العمليات.",
      action: "بنيت نموذج تدفق نقدي لـ 13 أسبوعاً (13-Week Cash Flow Forecast)، وقدمت خصم تعجيل دفع (Dynamic Cash Discounting) لكبار العملاء لتحصيل 4 ملايين ريال فوراً. وفعلت خط ائتمان مرابحة قصير الأجل مع البنك (Revolving Facility)، وتفاوضت مع الموردين غير الحرجين لجدولة مستحقاتهم مع تقديم ضمانات دفع.",
      result: "صُرفت الرواتب كاملة في موعدها، واستمرت خطوط الإمداد دون انقطاع، وتم سداد التسهيل البنكي فور استلام المستخلص المتأخر."
    },
    greenFlags: [
      "الأولوية المطلقة لحماية الأجور (WPS) واستمرارية العمليات الحيوية.",
      "استخدام أدوات تنشيط السيولة (13-Week Forecast, Factoring, Discounts).",
      "التواصل الشفاف والمبكر مع البنوك والموردين."
    ],
    redFlags: [
      "تأخير الرواتب كخيار أول دون استنفاد الحلول المالية البديلة.",
      "الذعر وقطع التواصل مع الموردين مما يهدد بتوقف التوريد.",
      "تجاهل حساب تكلفة التمويل الطارئ."
    ],
    frameworkRef: "Treasury Management & Working Capital Optimization Frameworks",
    seniorityAdvice: "للمدير المالي: اذكر كيف تؤسس مؤشر دورة التحول النقدي (Cash Conversion Cycle) كأداة وقائية طويلة الأجل."
  },
  {
    id: "fa-exec-1",
    track: "finance_accounting",
    level: "executive",
    type: "technical",
    categoryLabel: "الاستراتيجية التمويلية وهيكلة رأس المال (CFO Level)",
    questionAr: "بصفتك CFO، كيف تحدد الهيكل التمويلي الأمثل (Optimal Capital Structure) بين الدين وحقوق الملكية للشركة؟ وكيف تتفاوض مع البنوك على شروط التسهيلات الكبرى (Debt Covenants)؟",
    questionEn: "As CFO, how do you determine the optimal capital structure and negotiate syndicated debt covenants with banks?",
    targetCompetency: "التمويل الاستراتيجي للشركات، التفاوض البنكي، وتعظيم قيمة المساهمين",
    context: "قياس الفكر القيادي المالي للـ CFO في خفض تكلفة رأس المال وإدارة المخاطر التمويلية طويلة الأجل.",
    starModelAnswer: {
      situation: "كانت الشركة تعتمد بنسبة 85% على التمويل الذاتي عالي التكلفة في تمويل مشاريع توسعية بقيمة 300 مليون ريال، مما قلل العائد على حقوق الملكية (ROE).",
      task: "إعادة هيكلة رأس المال لتقليل متوسط تكلفة رأس المال (WACC) مع الحفاظ على ملاءة مالية قوية وتصنيف ائتماني ممتاز.",
      action: "صممت هيكلاً تمويلياً يستهدف نسبة دين إلى حقوق ملكية (D/E) بنسبة 45:55 مستفيداً من الدرع الضريبي للفوائد (Interest Tax Shield). وقادت مفاوضات مع تحالف بنكي (Syndicated Facility) للحصول على تمويل إسلامي طويل الأجل بهامش ربح تنافسي، وتفاوضت على شروط مرنة للتعهدات البنكية (Covenants) مثل نسبة تغطية خدمة الدين (DSCR > 1.2x) ورافعة مالية (Net Debt/EBITDA < 3.0x).",
      result: "انخفض معدل WACC للشركة من 12.5% إلى 8.8%، وارتفع العائد على حقوق الملكية (ROE) بنسبة 6.2%، وتم تمويل التوسعات بنجاح."
    },
    greenFlags: [
      "فهم عميق للتوازن بين المخاطر المالية والدرع الضريبي للدين.",
      "خبرة تفاوضية واضحة في صياغة ومراقبة التعهدات البنكية (Debt Covenants).",
      "الربط بين قرارات التمويل وتعظيم القيمة السوقية للشركة (Enterprise Value)."
    ],
    redFlags: [
      "الاندفاع للاقتراض دون دراسة التدفقات النقدية الحرة المتاحة لخدمة الدين.",
      "القبول بتعهدات بنكية مقيدة تخنق القرارات الاستثمارية المستقبلية.",
      "عدم معرفة الفروق بين أدوات التمويل المصرفي وسندات الصكوك ورأس المال الجريء."
    ],
    frameworkRef: "Corporate Capital Structure Theory (Modigliani-Miller) & Leveraged Finance Best Practices",
    seniorityAdvice: "للمدير المالي التنفيذي: تحدث عن استراتيجيات التحوط من تقلبات أسعار الفائدة (Interest Rate Hedging - IRS)."
  },

  // ==========================================
  // 3. FINANCIAL ANALYSIS & FP&A QUESTIONS
  // ==========================================
  {
    id: "fpa-jun-1",
    track: "financial_analysis",
    level: "junior",
    type: "technical",
    categoryLabel: "تحليل النسب والقوائم المالية (DuPont Analysis)",
    questionAr: "كيف تحلل أداء الشركة وربحيتها باستخدام نموذج DuPont ثلاثي الأبعاد؟ وما هي النسب المالية التي تفحصها لتقييم السيولة وكفاءة الأصول؟",
    questionEn: "How do you evaluate corporate profitability using the 3-step DuPont model, and which ratios assess liquidity and asset efficiency?",
    targetCompetency: "التحليل المالي الأساسي، نسب الربحية، ونمذجة الأداء",
    context: "اختبار إتقان المحلل المالي للمبادئ الأساسية في تفكيك العائد على حقوق الملكية ومعرفة محركات القيمة.",
    starModelAnswer: {
      situation: "طُلب مني مقارنة الأداء المالي لشركتنا مع شركتين منافستين في قطاع التجزئة أظهرتا نفس العائد على حقوق الملكية (ROE = 18%).",
      task: "تفكيك مؤشر ROE لمعرفة المصدر الحقيقي للربحية وهل هو كفاءة تشغيلية أم اعتماد مفرط على الديون.",
      action: "طبقت تحليل DuPont الثلاثي (ROE = Net Profit Margin × Asset Turnover × Financial Leverage). اكتشفت أن شركتنا تحقق العائد بفضل هامش ربح صافٍ مرتفع (8%) ودوران أصول جيد، بينما المنافس يعتمد بشكل خطير على رافعة مالية عالية (Equity Multiplier 3.5x) بهامش ربح ضئيل.",
      result: "قدمت تقريراً للإدارة أكد الجودة الاستثنائية لأرباحنا وأوصى بتحسين دوران المخزون لرفع الـ ROE إلى 21%."
    },
    greenFlags: [
      "تفكيك دقيق لمكونات DuPont: الهامش الصافي، دوران الأصول، والمضاعف المالي.",
      "الربط بين نسب السيولة (Current & Quick Ratio) ونسب النشاط (Inventory & Receivables Turnover).",
      "القدرة على استخلاص استنتاجات تجارية من النسب المجردة."
    ],
    redFlags: [
      "حفظ المعادلات دون فهم العلاقة بين التشغيل والتمويل والربحية.",
      "النظر إلى مؤشر ROE بمعزل عن المخاطر والرافعة المالية.",
      "العجز عن مقارنة النسب بمتوسطات القطاع (Industry Benchmarks)."
    ],
    frameworkRef: "DuPont Framework & Financial Ratio Analysis (CFA Institute Standards)",
    seniorityAdvice: "للمحلل المبتدئ: اذكر دائماً كيف تقارن الأداء عبر الزمن (Time-Series) ومع المنافسين (Cross-Sectional)."
  },
  {
    id: "fpa-jun-2",
    track: "financial_analysis",
    level: "junior",
    type: "technical",
    categoryLabel: "بناء النماذج المالية في Excel والتحليل الأفقي والرأسي",
    questionAr: "كيف تنظم بناء نموذج مالي في Excel ليكون مرناً وخالياً من الأخطاء؟ وما الفرق بين التحليل الأفقي والتحليل الرأسي للقوائم المالية؟",
    questionEn: "How do you structure a dynamic, error-free financial model in Excel? What is horizontal vs. vertical analysis?",
    targetCompetency: "النمذجة المالية، تنظيم جداول البيانات، والتحليل الهيكلي للقوائم",
    context: "تقييم المهارات التقنية العملية للمحلل المالي وتطبيقه لأفضل الممارسات في تجنب الأخطاء الحسابية (Financial Modeling Standards).",
    starModelAnswer: {
      situation: "كانت نماذج توقع المبيعات والتكاليف في الشركة تعاني من معادلات هاردكود (Hardcoding) وتتكرر فيها أخطاء المراجع الدائرية.",
      task: "إعادة بناء النموذج المالي وفق أفضل ممارسات FAST Standard ليكون ديناميكياً وسهل التحديث.",
      action: "فصلت صفحات المدخلات والافتراضات (Assumptions) عن صفحات العمليات الحسابية والتقارير النهائية. استخدمت ترميزاً لونياً موحداً (الأزرق للمدخلات والأسود للمعادلات)، وطبقت التحليل الرأسي (نسبة كل بند للإيراد أو إجمالي الأصول) والتحليل الأفقي (معدلات النمو السنوي CAGR)، مع إضافة خانات فحص التوازن التلقائي (Check Cells).",
      result: "انخفض زمن إعداد التوقعات الربع سنوية من 3 أيام إلى ساعتين، واختفت الأخطاء الحسابية تماماً."
    },
    greenFlags: [
      "الالتزام بقواعد النمذجة المعتمدة (فصل الافتراضات، لا للهاردكود، الترميز اللوني).",
      "إتقان دوال Excel المتقدمة (INDEX/MATCH, XLOOKUP, SUMIFS, OFFSET).",
      "تضمين ضوابط فحص التوازن التلقائي (Balance Checks & Error Alerts)."
    ],
    redFlags: [
      "كتابة أرقام ثابتة داخل المعادلات (Hardcoding inside formulas).",
      "خلط المدخلات بالنتائج في صفحة واحدة غير منظمة.",
      "عدم معرفة مفهوم التحليل الرأسي والأفقي."
    ],
    frameworkRef: "FAST Financial Modeling Standard & Corporate Valuation Modeling Guidelines",
    seniorityAdvice: "أبرز قدرتك على بناء Dynamic Scenarios باستخدام دالة CHOOSE أو Data Tables."
  },
  {
    id: "fpa-sen-1",
    track: "financial_analysis",
    level: "senior",
    type: "technical",
    categoryLabel: "تحليل الانحرافات المعمق (Price-Volume-Mix PVM)",
    questionAr: "أظهرت نتائج الربع الثالث نمواً في الإيرادات بنسبة 15% ولكن إجمالي هامش الربح (Gross Margin) تراجع بنسبة 4%. كيف تفكك هذا الانحراف وتشرحه للإدارة؟",
    questionEn: "Q3 revenue grew by 15% but Gross Margin declined by 4%. How do you decompose and explain this variance to management?",
    targetCompetency: "تحليل الحجم والسعر ومزيج المنتجات (Price-Volume-Mix Analysis)",
    context: "سؤال أساسي في مقابلات FP&A لقياس قدرة المرشح على التمييز بين نمو الإيرادات الظاهري والربحية الحقيقية.",
    starModelAnswer: {
      situation: "حققت خطوط الإنتاج مبيعات 25 مليون ريال بنمو 15% ولكن هامش الربح الإجمالي انحدر من 32% إلى 28%.",
      task: "تفكيك الانحراف بدقة إلى أسبابه الجذرية وتحديد هل المشكلة في التسعير، أو تكلفة المواد، أو مزيج المبيعات.",
      action: "طبقت تحليل Price-Volume-Mix (PVM) ووجدنا أن 80% من النمو في المبيعات جاء من منتجات ذات هامش منخفض كانت مشمولة بحملة تخفيضات سعرية مكثفة (Negative Mix & Price effect)، بينما ارتفعت تكلفة الشحن والمواد الخام بنسبة 6% دون تعديل سعر البيع النهائي (Cost Inflation).",
      result: "أوصيت بتعديل سياسة التسويق للتركيز على المنتجات عالية الهامش وإعادة تسعير المنتجات المتأثرة بالتضخم، فاستعاد الهامش 3.5% في الربع التالي."
    },
    greenFlags: [
      "استخدام منهجية تحليل السعر والحجم والمزيج (Price-Volume-Mix).",
      "الربط بين قرارات التسويق والخصومات وبين تكاليف الإنتاج والتضخم.",
      "تقديم توصيات تنفيذية لتصحيح المسار بدلاً من الاكتفاء بسرد الأرقام."
    ],
    redFlags: [
      "الاكتفاء بالقول 'التكاليف زادت' دون تحليل تفصيلي.",
      "عدم معرفة مفهوم مزيج المنتجات (Product Mix Effect).",
      "العجز عن ترجمة الأرقام إلى قرارات تجارية وتشغيلية."
    ],
    frameworkRef: "FP&A Variance Decomposition & Standard Costing Methodologies",
    seniorityAdvice: "للمحلل الأول: بيّن كيف تصمم Dashboard تفاعلية تعرض شلال الانحرافات (Waterfall Chart)."
  },
  {
    id: "fpa-sen-2",
    track: "financial_analysis",
    level: "senior",
    type: "technical",
    categoryLabel: "النمذجة المالية ثلاثية القوائم (3-Statement Financial Model)",
    questionAr: "كيف تربط بين القوائم المالية الثلاث (الدخل، الميزانية، التدفقات النقدية) في نموذج مالي متكامل؟ وما هو بند الموازنة (Plug) الأكثر أماناً؟",
    questionEn: "How do you dynamically link the 3 financial statements in an integrated model? What is the best balance sheet plug?",
    targetCompetency: "النمذجة المالية المتكاملة والديناميكية المتقدمة",
    context: "تقييم الفهم المحاسبي والتمويلي العميق لتدفق الأرقام بين القوائم المالية والتنبؤ بالسيولة.",
    starModelAnswer: {
      situation: "طلب الرئيس التنفيذي بناء نموذج توقعات لـ 5 سنوات لتقييم الاحتياجات التمويلية للشركة عند زيادة الطاقة الإنتاجية.",
      task: "بناء نموذج ثلاثي القوائم متكامل ديناميكياً بالكامل بحيث تنعكس أي تغييرات في الإيراد أو النفقات الرأسمالية على السيولة فوراً.",
      action: "بدأت بقائمة الدخل لحساب صافي الربح، ثم رحلته للأرباح المبقاة بالميزانية. وحسبت رأس المال العامل وحركة الأصول الثابتة عبر جداول إهلاك منفصلة (PP&E Schedule). ربطت صافي الربح والبنود غير النقدية بقائمة التدفقات النقدية، وجعلت النقدية الختامية تصب في بند النقد بالميزانية، مع استخدام خط الائتمان الدوار (Revolver Plug) في حال وجود عجز نقدي.",
      result: "أنتج النموذج توقعاً دقيقاً لقمة الاحتياج النقدي (18 مليون ريال في السنة الثانية)، ومكن الشركة من تدبير التسهيلات مبكراً."
    },
    greenFlags: [
      "الفهم التام لتدفق صافي الربح والإهلاك والنفقات الرأسمالية (CAPEX) ورأس المال العامل.",
      "استخدام جداول الدعم المالي (Schedules for PP&E, Debt, Working Capital).",
      "تجنب الأخطاء الدائرية عبر استخدام آليات ربط واضحة للفائدة والدين."
    ],
    redFlags: [
      "عدم معرفة كيف تؤثر زيادة الحسابات المدينة أو المخزون سلباً على التدفق النقدي التشغيلي.",
      "فبركة توازن الميزانية برقم ثابت يدوي دون ربطه بقائمة التدفقات النقدية.",
      "الجهل بآلية عمل الـ Revolver Line في النماذج التمويلية."
    ],
    frameworkRef: "Corporate Finance Institute (CFI) 3-Statement Modeling Best Practices",
    seniorityAdvice: "ركز على مهارة اختبار النموذج تحت سيناريوهات الضغط (Stress Testing & Sensitivity Tables)."
  },
  {
    id: "fpa-mgr-1",
    track: "financial_analysis",
    level: "manager",
    type: "technical",
    categoryLabel: "الموازنة الرأسمالية والتقييم الاستثماري (DCF, WACC & CAPEX)",
    questionAr: "عند دراسة مشروع استثماري جديد، كيف تحسب معدل الخصم المناسب (WACC)؟ وما هي المعايير التي ترجح بناءً عليها قبول أو رفض المشروع (NPV vs. IRR)؟",
    questionEn: "When evaluating an investment project, how do you calculate WACC, and which metrics do you prioritize (NPV vs. IRR)?",
    targetCompetency: "الموازنة الرأسمالية (Capital Budgeting) والتقييم المؤسسي",
    context: "فحص عمق فهم المرشح للتمويل المؤسسي، تكلفة رأس المال، وحل معضلات التعارض بين المؤشرات الاستثمارية.",
    starModelAnswer: {
      situation: "عُرض على الإدارة مشروعان استثماريان متنافسان بقيمة 50 مليون ريال، الأول يظهر IRR أعلى (22% مقابل 17%) ولكن صافي قيمة حالية أقل (NPV = 8M مقابل 14M).",
      task: "حساب WACC بدقة وتقديم توصية استثمارية حاسمة مبنية على الأصول العلمية للموازنة الرأسمالية.",
      action: "حسبت تكلفة الدين بعد الضريبة وتكلفة حقوق الملكية عبر نموذج CAPM مع الأخذ بمخاطر السوق السعودي لنصل إلى WACC قدره 9.2%. حللت التدفقات النقدية الحرة للمشروع (FCFF) واكتشفت أن مشروع الـ 14M NPV يخلق ثروة أكبر للمساهمين، وأن ارتفاع الـ IRR في المشروع الآخر كان مضللاً بسبب افتراض إعادة الاستثمار غير الواقعي (Reinvestment Rate Assumption).",
      result: "أوصيت باعتماد المشروع ذي الـ NPV الأعلى، وحقق المشروع أرباحاً تجاوزت القيمة المقدرة بنسبة 12%."
    },
    greenFlags: [
      "شرح عناصر معادلة WACC ونموذج CAPM بوضوح.",
      "التفضيل العلمي لـ NPV على IRR في المشاريع المتعارضة وتوضيح عيب إعادة الاستثمار في IRR.",
      "تضمين تحليل الحساسية ومصفوفة السيناريوهات (Monte Carlo or Scenario Matrix)."
    ],
    redFlags: [
      "استخدام معدل خصم عشوائي دون تبرير مالي.",
      "الاعتماد فقط على فترة الاسترداد البسيطة (Simple Payback).",
      "الجهل بالفرق بين التدفق النقدي الحر للمشروع (FCFF) والتدفق النقدي لحقوق الملكية (FCFE)."
    ],
    frameworkRef: "Valuation & Capital Budgeting Principles (Damodaran on Valuation & CFA Curriculum)",
    seniorityAdvice: "لمدير التحليل المالي: استشهد بمؤشر MIRR (Modified IRR) والربحية المرجحة بالمخاطر."
  },
  {
    id: "fpa-exec-1",
    track: "financial_analysis",
    level: "executive",
    type: "behavioral",
    categoryLabel: "السرد المالي ودعم القرارات الاستراتيجية (Strategic FP&A & M&A)",
    questionAr: "بصفتك رئيساً للاستثمار والتخطيط المالي، كيف تقدم قصة الأداء المالي والصفقات الاستثمارية لمجلس الإدارة دون إغراقهم بالتفاصيل الفنية المعقدة؟",
    questionEn: "As Head of FP&A/Strategy, how do you communicate financial storytelling and M&A proposals to the Board without getting bogged down in details?",
    targetCompetency: "السرد المالي الاستراتيجي (Financial Storytelling)، التأثير القيادي، وحوكمة الصفقات",
    context: "تقييم قدرة القيادي المالي على ترجمة الأرقام المعقدة إلى رؤى وقرارات استراتيجية تحسم صفقات النمو.",
    starModelAnswer: {
      situation: "كانت الشركة تستعد لصفقة استحواذ بقيمة 120 مليون ريال، وكان مجلس الإدارة منقسماً حول تقييم الشركة المستهدفة ومخاطر الشهرة (Goodwill).",
      task: "تقديم عرض استراتيجي متكامل يلخص مبررات التقييم ومحركات القيمة وخطة الاندماج بأسلوب تنفيذي مقنع.",
      action: "صممت عرضاً من 6 شرائح تنفيذية ركزت على: أولاً، الملاءمة الاستراتيجية ومضاعفات الصفقات المماثلة. ثانياً، شلال التدفقات النقدية ومحركات التآزر (Revenue & Cost Synergies) المتوقعة بـ 18 مليون ريال سنوياً. ثالثاً، مصفوفة مخاطر الاندماج والتحوط المالي، مع توفير الملاحق الفنية المفصلة للاطلاع لمن يرغب.",
      result: "صوت المجلس بالإجماع بالموافقة على الصفقة، وتم إغلاق الاستحواذ وحقق التآزر التشغيلي 110% من المستهدف في السنة الأولى."
    },
    greenFlags: [
      "إتقان منهجية 'الهرم المقلوب' في التواصل التنفيذي (النتيجة أولاً ثم المبررات).",
      "التركيز على محركات القيمة والتآزر (Synergies) وخطة التكامل بعد الاستحواذ.",
      "الثقة العالية في الرد على الأسئلة الحساسة لأعضاء المجلس."
    ],
    redFlags: [
      "قراءة جداول مالية مليئة بالأرقام الصغيرة دون سرد استراتيجي.",
      "العجز عن الدفاع عن افتراضات التقييم ومضاعفات الصفقات (Trading Multiples).",
      "تجاهل مخاطر الاندماج وتكاليف التكامل الخفية."
    ],
    frameworkRef: "Strategic Financial Communication & M&A Valuation Guidelines (McKinsey on Valuation)",
    seniorityAdvice: "للقيادات الاستثمارية: ركز على كيفية إبراز خطة التخارج وحماية رأس المال المستثمر."
  },

  // ==========================================
  // 4. EXECUTIVE C-SUITE & BOARD LEADERSHIP
  // ==========================================
  {
    id: "exec-jun-1",
    track: "executive_leadership",
    level: "junior",
    type: "behavioral",
    categoryLabel: "الانتقال من المساهم الفردي إلى قيادة الفريق (First-time Leadership)",
    questionAr: "عند ترقيتك لأول مرة لقيادة فريق كان زملاؤك بالأمس أعضاء فيه، كيف تبني سلطتك القيادية وتدير التغيير دون إثارة الحساسيات؟",
    questionEn: "When promoted to lead a team of former peers, how do you establish leadership authority while maintaining trust?",
    targetCompetency: "التحول القيادي، إدارة العلاقات، وبناء المساءلة المشتركة",
    context: "اختبار النضج الإداري المبكر للمرشح وقدرته على الفصل بين الصداقة الشخصية والمسؤولية المهنية.",
    starModelAnswer: {
      situation: "تمت ترقيتي لقيادة فريق مالي مكون من 5 محاسبين كنت أحدهم قبل الترقية، وأبدى اثنان منهم تحفظاً مبطناً.",
      task: "بناء مظلة قيادية محترفة قائمة على الشفافية والعدالة وتمكين الفريق من تحقيق مستهدفات الإقفال السريع.",
      action: "عقدت اجتماعات فردية غير رسمية مع كل عضو للاستماع لتطلعاتهم والتأكيد على احترامي لخبراتهم وأن نجاحي من نجاحهم. وضعت معايير أداء واضحة ومقاييس تسليم محددة (KPIs) تطبق بعدالة على الجميع، وركزت على إزالة العقبات التي كانت تعطل عملهم وتكريم إنجازاتهم أمام الإدارة العليا.",
      result: "تحول الفريق إلى أعلى الفرق إنتاجية في الإدارة، وانخفض معدل التأخير في الإقفال الشهري بنسبة 50% مع ولاء كامل للفريق."
    },
    greenFlags: [
      "الاعتراف بالتحدي النفسي والمهني للانتقال القيادي.",
      "تطبيق الشفافية والعدالة ووضع معايير أداء موضوعية.",
      "التركيز على دور القائد كـ 'خادم وممكّن للفريق' (Servant Leadership)."
    ],
    redFlags: [
      "استعراض السلطة المفاجئ وممارسة الديكتاتورية مع الزملاء السابقين.",
      "المحاباة والمجاملة على حساب جودة العمل والانضباط.",
      "تجنب مواجهة التقصير خوفاً من إفساد العلاقات الشخصية."
    ],
    frameworkRef: "Situational Leadership II (Blanchard) & First-Time Manager Competencies",
    seniorityAdvice: "للقادة الجدد: أظهر وعيك بأن السلطة الحقيقية تُكتسب بالمصداقية والإنصاف وليس بالمسمى الوظيفي."
  },
  {
    id: "exec-jun-2",
    track: "executive_leadership",
    level: "junior",
    type: "situational",
    categoryLabel: "إدارة النزاعات والمواعيد النهائية المتضاربة",
    questionAr: "إذا نشب خلاف حاد بين عضوين في فريقك حول مسؤولية خطأ أدى لتأخير تقرير حساس، كيف تدير الموقف وتضمن عدم تكراره؟",
    questionEn: "If a sharp conflict arises between two team members over an error causing a reporting delay, how do you resolve it?",
    targetCompetency: "فض النزاعات، إدارة الأزمات الميدانية، والتحليل الجذري للأخطاء",
    context: "تقييم ثبات المشرف وقدرته على تحويل اللوم الفردي إلى تصحيح هيكلي للعمليات.",
    starModelAnswer: {
      situation: "حدث خطأ في تقرير مبيعات ربع سنوي وتأخر إرساله للرئيس التنفيذي، وتبادل مراجع الحسابات ومحلل البيانات اللوم بحدة في المكتب.",
      task: "احتواء الخلاف فوراً، تصحيح التقرير وتسليمه، ومعالجة الثغرة الإجرائية التي سببت النزاع.",
      action: "تدخلت بحزم وهدوء، وأوقفت اللوم المتبادل مؤكداً أن أولويتنا الأولى هي حل الخطأ المشترك. قمت بمراجعة البيانات وتصحيحها معهما وسلمنا التقرير خلال ساعتين مع توضيح مهني للإدارة. وفي اليوم التالي، عقدت جلسة استخلاص دروس مستفادة (Post-Mortem) وأنشأنا قائمة فحص مشتركة (Sign-off Checklist) محددة الصلاحيات.",
      result: "انتهى التوتر بين الموظفين تماماً، ولم يتكرر أي خطأ في تسليم التقارير خلال الفترات اللاحقة."
    },
    greenFlags: [
      "فصل الأشخاص عن المشكلة والتركيز على الحل السريع.",
      "بناء ثقافة المساءلة المنظومية بدلاً من ثقافة اللوم الشخصي (No-Blame Culture).",
      "وضع ضابط إجرائي وقائي لمنع تكرار الخطأ."
    ],
    redFlags: [
      "الانحياز لأحد الطرفين دون تقصي الحقائق.",
      "ترك النزاع يتفاقم أمام باقي أعضاء الفريق أو الإدارات الأخرى.",
      "معاقبة الموظفين دون تصحيح الخلل في إجراءات العمل."
    ],
    frameworkRef: "Thomas-Kilmann Conflict Mode Instrument & Psychological Safety in Teams",
    seniorityAdvice: "ركز على مهارة توفير الأمان النفسي (Psychological Safety) الذي يشجع على الاعتراف بالأخطاء وتصحيحها مبكراً."
  },
  {
    id: "exec-sen-1",
    track: "executive_leadership",
    level: "senior",
    type: "situational",
    categoryLabel: "إدارة التغيير المؤسسي ومقاومة الإدارات (Change Management)",
    questionAr: "عند قيادتك لمشروع تحول رقمي أو إعادة هيكلة يلقى مقاومة شديدة من مديري الإدارات التقليديين، ما هي استراتيجيتك لكسب التأييد وتجاوز المقاومة؟",
    questionEn: "When leading a digital transformation or restructuring facing strong resistance from legacy managers, how do you gain buy-in?",
    targetCompetency: "إدارة التغيير، التأثير الإقناعي، والمواءمة الاستراتيجية",
    context: "قياس مهارات القيادي الأول في قيادة المبادرات الكبرى وتفكيك المقاومة المؤسسية بأساليب التمكين والمكاسب السريعة.",
    starModelAnswer: {
      situation: "أطلقت الشركة نظام ERP جديد لأتمتة دورة الموافقات، وقاوم 4 من مديري الفروع النظام بدعوى أنه يبطئ العمليات وواصلوا المعاملات الورقية.",
      task: "تحقيق التحول الرقمي الكامل بنسبة 100% دون خلق بيئة عمل محتقنة أو تعطيل المبيعات.",
      action: "طبقت نموذج Kotter لإدارة التغيير؛ بدأت بخلق شعور بأهمية التغيير عبر إبراز المخاطر والخسائر التي تكبدتها الشركة من المعاملات الورقية. شكلت تحالفاً من مديري الفروع الأكثر تجاوباً كـ 'سفراء للتغيير'، وقدمت تدريباً مخصصاً للمديرين المعارضين، وحققنا 'مكاسب سريعة' (Quick Wins) بإثبات أن الموافقات الآلية وفرت 70% من وقتهم.",
      result: "اكتمل التحول بنسبة 100% خلال 60 يوماً، وتحول المديرون الأكثر مقاومة إلى أكبر المدافعين عن النظام الجديد."
    },
    greenFlags: [
      "الاستناد إلى أطر علمية في إدارة التغيير (Kotter 8-Step Model or ADKAR).",
      "فهم الدوافع النفسية للمقاومة (الخوف من فقدان السيطرة أو نقص المهارة).",
      "التركيز على تحقيق المكاسب السريعة (Quick Wins) وبناء التحالفات الإيجابية."
    ],
    redFlags: [
      "فرض التغيير بالقوة والتهديد بالعقوبات فقط.",
      "تجاهل مخاوف وتحديات الموظفين الميدانيين.",
      "الاستسلام للمقاومة والتراجع عن الأهداف الاستراتيجية."
    ],
    frameworkRef: "Kotter's 8-Step Change Model & Prosci ADKAR Change Management Framework",
    seniorityAdvice: "لرؤساء الأقسام والمديرين: اذكر كيف تستخدم مؤشرات قياس تبني التغيير (Change Adoption Metrics)."
  },
  {
    id: "exec-sen-2",
    track: "executive_leadership",
    level: "senior",
    type: "behavioral",
    categoryLabel: "إدارة التوقعات المعقدة لأصحاب المصلحة (Stakeholder Management)",
    questionAr: "كيف توازن بين متطلبات متناقضة لثلاثة أطراف رئيسية: الإدارة التنفيذية (تطلب سرعة التسليم)، إدارة المخاطر (تطلب مزيداً من الضوابط)، والعملاء (يطلبون سهولة الاستخدام)؟",
    questionEn: "How do you reconcile conflicting demands between Executive Management (Speed), Risk Management (Controls), and Customers (Simplicity)?",
    targetCompetency: "التفاوض متعدد الأطراف، التفكير المنظومي، وإدارة التوازنات الحرجة",
    context: "اختبار قدرة المرشح على ابتكار حلول تكاملية لا تضحي بالرقابة ولا تعطل نمو الأعمال.",
    starModelAnswer: {
      situation: "أثناء إطلاق منصة مدفوعات رقمية، طالبت المبيعات بإلغاء بعض خطوات التحقق لتسريع التسجيل، بينما أصر الامتثال على خطوات صارمة تسببت في تسرب 30% من العملاء.",
      task: "التوفيق بين تجربة العميل السلسة والامتثال الصارم لضوابط البنك المركزي ومكافحة الاحتيال.",
      action: "جمعت الأطراف في جلسة عمل منظومية، واقترحت نموذج 'التحقق المبني على المخاطر' (Risk-Based Progressive KYC)؛ حيث يتاح للعميل بدء العمليات البسيطة بضوابط تحقق سريعة، بينما تفعل الضوابط المتقدمة تلقائياً عند تجاوز المعاملات لسقوف مالية معينة أو عند رصد سلوك غير معتاد عبر الذكاء الاصطناعي.",
      result: "انخفض تسرب العملاء بنسبة 80%، وحافظت المنصة على امتثال كامل بنسبة 100% لمعايير مكافحة الاحتيال وغسل الأموال."
    },
    greenFlags: [
      "استخدام منهجية الحلول التكاملية (Win-Win Integrative Negotiation).",
      "التحول من التفكير الخطي التناقضي إلى التفكير المنظومي المبني على تقييم المخاطر الديناميكي.",
      "الاستناد للأرقام وتجربة المستخدم لتبرير الحلول المشتركة."
    ],
    redFlags: [
      "التنازل الكامل عن الضوابط الرقابية إرضاءً لفرق المبيعات.",
      "الجمود والتصلب الرقابي الذي يؤدي لخنق نمو الشركة وفقدان العملاء.",
      "تصعيد النزاع للإدارة العليا دون تقديم خيارات حلول ناضجة."
    ],
    frameworkRef: "Stakeholder Salience Model & Risk-Based System Design Frameworks",
    seniorityAdvice: "استعرض لغة دبلوماسية تركز على أن الرقابة الذكية هي المحرك الأساسي لسرعة واستدامة النمو."
  },
  {
    id: "exec-mgr-1",
    track: "executive_leadership",
    level: "manager",
    type: "situational",
    categoryLabel: "خطة الـ 100 يوم الأولى والتقييم الاستراتيجي (First 100 Days Plan)",
    questionAr: "عند تعيينك مديراً عاماً أو رئيساً لقطاع حيوي جديد، ما هي خطتك التنفيذية لخطة الـ 100 يوم الأولى؟ وكيف تحدد أولوياتك ومكاسبك السريعة؟",
    questionEn: "As a newly appointed Director/VP, what is your First 100 Days Plan, and how do you prioritize quick wins?",
    targetCompetency: "التخطيط الاستراتيجي القيادي، التقييم المؤسسي الشامل، وبناء المصداقية",
    context: "تقييم منهجية المرشح القيادي في استلام المهام وإحداث أثر تنفيذي ملموس دون تسرع في اتخاذ القرارات المصيرية.",
    starModelAnswer: {
      situation: "عُينت مديراً عاماً لقطاع يضم 140 موظفاً يعاني من هبوط في الإيرادات وتراجع الروح المعنوية وضعف الانضباط الإجرائي.",
      task: "إعادة هيكلة القطاع واستعادة الثقة ووضع استراتيجية نمو مستدامة خلال الـ 100 يوم الأولى.",
      action: "قسمت الخطة إلى 3 مراحل: أولاً (الأيام 1-30: الاستماع والتشخيص): أجريت 35 مقابلة استراتيجية وفحصت البيانات المالية وسجل المخاطر. ثانياً (الأيام 31-60: المكاسب السريعة والمواءمة): أصلحت 3 اختناقات إجرائية رئيسية وأعدت توزيع المهام لتخفيف الضغط. ثالثاً (الأيام 61-100: بناء الاستراتيجية والتمكين): أطلقت بطاقة الأداء المتوازن (BSC) المحدثة وعينت قيادات شابة متميزة في المواقع المفصلية.",
      result: "ارتفعت إنتاجية القطاع بنسبة 35% بنهاية الربع الثاني، وتم توفير 4.5 مليون ريال من المصاريف التشغيلية الهامشية."
    },
    greenFlags: [
      "هيكلة واضحة لخطة الـ 100 يوم (الاستماع والتشخيص، المكاسب السريعة، وصياغة الرؤية طويلة الأجل).",
      "التركيز على بناء العلاقات وفهم ثقافة المنظمة قبل فرض التغييرات الكبرى.",
      "استخدام مؤشرات قياس أداء واضحة (KPIs & OKRs)."
    ],
    redFlags: [
      "التسرع في إطلاق قرارات إقالة أو تغييرات هيكلية كبرى في الأسبوع الأول دون فهم السياق.",
      "الوعود الوردية غير الواقعية لمجلس الإدارة.",
      "الانعزال في المكتب وعدم النزول للميدان والاستماع للموظفين والعملاء."
    ],
    frameworkRef: "The First 90 Days Framework (Michael Watkins) & Strategic Leadership Execution",
    seniorityAdvice: "للمديرين التنفيذيين: بيّن كيف تؤمن الدعم المبكر من أعضاء اللجان التنفيذية ومجلس الإدارة."
  },
  {
    id: "exec-mgr-2",
    track: "executive_leadership",
    level: "manager",
    type: "behavioral",
    categoryLabel: "إدارة الأزمات والتحقيقات الحساسة (Crisis Leadership)",
    questionAr: "في حال تفجر أزمة تسريب بيانات حساسة أو اكتشاف شبهة احتيال تطال قيادياً كبيراً في الشركة، كيف تقود فريق إدارة الأزمة وتحمي سمعة المنشأة؟",
    questionEn: "When a major data breach or executive fraud crisis explodes, how do you lead the crisis team and safeguard corporate reputation?",
    targetCompetency: "القيادة وقت الأزمات، التواصل الاستراتيجي، وحوكمة الامتثال والمساءلة",
    context: "اختبار الثبات الانفعالي، سرعة الاستجابة، والتنسيق متعدد الجهات في اللحظات الحرجة.",
    starModelAnswer: {
      situation: "تعرضت الشركة لمحاولة اختراق استهدفت بيانات عملاء، وتزامن ذلك مع شائعات على وسائل التواصل الاجتماعي كادت تعصف بالثقة في خدماتنا.",
      task: "قيادة غرفة عمليات الأزمة (Crisis Command Center) واحتواء الأثر التقني والقانوني والسمعي للشركة خلال الساعات الأولى.",
      action: "فعلت فوراً خطة استمرارية الأعمال والاستجابة للحوادث (IRP). نسقت مع الأمن السيبراني لعزل الأنظمة المتأثرة، وأخطرت الجهات التنظيمية (الهيئة الوطنية للأمن السيبراني والبنك المركزي) في الموعد النظامي المحدد بشفافية تامة، وأصدرت بياناً إعلامياً رزيناً ومطمئناً للعملاء دون تهوين أو تهويل، مع تخصيص خط دعم فني مباشر للرد على الاستفسارات.",
      result: "تم تحييد الهجمة في غضون 4 ساعات دون تسريب أي بيانات مالية، وحصلت الشركة على إشادة من الجهة التنظيمية لسرعة وشفافية الاستجابة."
    },
    greenFlags: [
      "تفعيل خطة الاستجابة المعتمدة وسرعة تشكيل غرفة الأزمة.",
      "الامتثال الصارم لمتطلبات الإخطار النظامي والقانوني دون إخفاء الحقائق.",
      "التواصل الإعلامي الاحترافي الموحد والتنسيق مع المتحدث الرسمي."
    ],
    redFlags: [
      "الإنكار أو محاولة التستر على الحادثة مما يعرض الشركة لعقوبات نظامية جسيمة.",
      "تضارب التصريحات وغياب المرجعية الإعلامية الموحدة.",
      "الذعر وتشتيت جهود الفريق الفني باللوم أثناء إدارة الحادثة."
    ],
    frameworkRef: "ISO 22301 (Business Continuity) & NIST Incident Handling & Crisis Communications Protocol",
    seniorityAdvice: "ركز على مهارة التوثيق القانوني لكل خطوة وإجراء جلسة استخلاص الدروس (After-Action Review)."
  },
  {
    id: "exec-exec-1",
    track: "executive_leadership",
    level: "executive",
    type: "behavioral",
    categoryLabel: "مقابلات مجالس الإدارة ولجان الترشيحات (Board Panel & Governance)",
    questionAr: "في مقابلتك أمام لجنة الترشيحات والمكافآت بمجلس الإدارة لمنصب C-Suite / Board Member، كيف توضح رؤيتك لتحقيق التوازن بين مستهدفات النمو الجريئة ومبادئ الحوكمة والتحفظ المالي؟",
    questionEn: "In a Board Nominations panel for a C-Suite role, how do you articulate your vision balancing aggressive growth with governance prudence?",
    targetCompetency: "الحضور التنفيذي (Executive Presence)، الحوكمة الاستراتيجية، ومواءمة رؤية 2030",
    context: "فحص عمق الرؤية الاستراتيجية لأعضاء الإدارة العليا وقدرتهم على التحدث بلغة مجالس الإدارة والمساهمين.",
    starModelAnswer: {
      situation: "طُرح عليّ هذا السؤال خلال مقابلتي لمنصب قيادي في شركة مساهمة عامة تسعى لمضاعفة إيراداتها 3 أضعاف خلال 4 سنوات للتوافق مع مستهدفات رؤية 2030.",
      task: "إقناع أعضاء المجلس بقدرتي على قيادة النمو المتسارع مع وضع صمامات أمان رقابية تمنع المخاطر الكارثية.",
      action: "شرحت فلسفتي بأن 'الحوكمة ليست كابحاً للسرعة، بل هي نظام الفرامل المتطور في سيارات السباق الذي يمنح السائق الثقة للانطلاق بأقصى سرعة ممكنة'. وعرضت إطاراً يربط بين شهية المخاطر المعتمدة من المجلس (Risk Appetite) وبين حوافز التوسع، مستشهداً بآليات التحوط المالي، والأتمتة الرقابية، والتقييم الدوري للاستثمارات عبر بوابات مرحلية (Stage-Gate Process).",
      result: "نالت الرؤية إشادة أعضاء المجلس وتم تعييني بالإجماع، وحققت الشركة نمواً بنسبة 140% مع أفضل سجل امتثال حوكمي في القطاع."
    },
    greenFlags: [
      "استخدام استعارات قيادية بليغة ولغة رجال الأعمال وصناع القرار.",
      "الربط المحكم بين شهية المخاطر (Risk Appetite) واستراتيجية النمو والتوسع.",
      "الوعي بمتطلبات لوائح حوكمة الشركات ومسؤوليات أعضاء مجلس الإدارة واللجان المنبثقة."
    ],
    redFlags: [
      "الحديث بلغة محاسبية أو تدقيقية ضيقة تغرق في التفاصيل التشغيلية اليومية.",
      "الظهور بمظهر المتردد الذي يخاف من أي مخاطرة تجارية محسوبة.",
      "تجاهل تطلعات المساهمين والعائد الإجمالي على السهم (TSR)."
    ],
    frameworkRef: "Saudi Corporate Governance Regulations (CMA), King IV Report & Board Leadership Guidelines",
    seniorityAdvice: "للمرشحين لمجالس الإدارة وC-Suite: أظهر حكمتك وخبرتك في إدارة الأزمات الكبرى وصناعة القرارات غير الشعبية عند الضرورة."
  },

  // ==========================================
  // 5. CYBERSECURITY & INFOSEC QUESTIONS
  // ==========================================
  {
    id: "cyber-jun-1",
    track: "cybersecurity",
    level: "junior",
    type: "technical",
    categoryLabel: "تحليل إنذارات SIEM والاستجابة الأولى",
    questionAr: "عندما تتلقى تنبيهاً عالي الحرجية في مركز العمليات (SOC) يفيد بمحاولات تسجيل دخول غير مصرح بها على خادم قاعدة بيانات رئيسي من عنوان IP مجهول، ما هي خطواتك الدقيقة لعزل التهديد؟",
    questionEn: "When triaging a high-severity SIEM alert indicating brute force attempts on a core database server from an anomalous external IP, what are your immediate triage and containment steps?",
    targetCompetency: "مراقبة وتحليل التهديدات والاستجابة السريعة للحوادث (Triage & Incident Containment)",
    context: "اختبار منهجية المحلل المبتدئ في التعامل مع الإنذارات الحرجة دون تسرع أو إتلاف للأدلة الجنائية الرقمية.",
    starModelAnswer: {
      situation: "أثناء نوبتي الليلية في مركز العمليات SOC، أطلق نظام SIEM إنذاراً أحمر يفيد بـ 450 محاولة دخول فاشلة تلاها دخول ناجح لحساب خدمة على خادم Oracle المالي.",
      task: "التحقق من صحة الإنذار وعزل الخادم المشتبه به وحماية قاعدة البيانات دون تعطيل العمليات غير المتأثرة.",
      action: "تحققت فوراً من سجلات المصادقة (Auth Logs) واستخرجت عنوان IP الخارجي، وأصدرت أمر عزل شبكي فوري (Network Quarantine) للخادم عبر أداة EDR، ثم ألغيت جلسة الدخول المشبوهة وأوقفت حساب الخدمة مؤقتاً، وأخذت لقطة من الذاكرة الحية (RAM Dump) لحفظ الأدلة الجنائية، وأبلغت قائد فريق الاستجابة للحوادث وفق بروتوكول التصعيد.",
      result: "تم احتواء المحاولة خلال 8 دقائق ومنع أي تسريب للبيانات، وثبت لاحقاً أنها محاولة اختراق فاشلة للانتشار الأفقي (Lateral Movement)."
    },
    greenFlags: [
      "البدء بالتحقق من صحة الإنذار لمنع الإنذارات الكاذبة (False Positives).",
      "اتباع خطوات العزل الشبكي الفوري مع حفظ الأدلة الجنائية (Preserving volatile memory).",
      "الالتزام ببروتوكول التصعيد والإبلاغ المعتمد لدى المنشأة."
    ],
    redFlags: [
      "إعادة تشغيل الخادم فوراً مما يؤدي لمحو الأدلة الحية في الذاكرة RAM.",
      "تجاهل التنبيه أو التعامل معه ببطء خارج إطار SLA.",
      "محاولة التستر على الحادث أو عدم إشعار قائد الفريق."
    ],
    frameworkRef: "NIST SP 800-61 Rev. 2 (Computer Security Incident Handling Guide) & NCA ECC-1:2018",
    seniorityAdvice: "للمحلل المبتدئ: أظهر معرفتك بسلسلة القتل السيبراني (Cyber Kill Chain) وأهمية توثيق كل خطوة في تذكرة الحادث."
  },
  {
    id: "cyber-sen-1",
    track: "cybersecurity",
    level: "senior",
    type: "situational",
    categoryLabel: "معمارية Zero Trust وإدارة الهويات والوصول PAM",
    questionAr: "كيف تصمم وتنفذ نموذج 'انعدام الثقة' (Zero Trust Architecture) لتأمين بيئة العمل الهجينة وحماية وصول المستخدمين المميزين (PAM) للخوادم الحساسة؟",
    questionEn: "How do you design and enforce a Zero Trust Architecture (ZTA) for hybrid infrastructure while securing Privileged Access Management (PAM) for critical servers?",
    targetCompetency: "هندسة ومعمارية الأمن السيبراني (Security Architecture & Identity Governance)",
    context: "قياس قدرة المهندس الأول على الانتقال من أمن المحيط التقليدي (Perimeter Security) إلى الرقابة الصارمة على الهويات والوصول الميكروي.",
    starModelAnswer: {
      situation: "كانت الشركة تعتمد على شبكة VPN تقليدية تمنح الموظفين والموردين وصولاً شاملاً للشبكة الداخلية بمجرد تسجيل الدخول، مما عرض المنشأة لمخاطر الانتشار الأفقي للبرمجيات الخبيثة.",
      task: "إعادة هندسة البنية التحتية لتطبيق مبادئ Zero Trust (Never Trust, Always Verify) وتأمين حسابات المشرفين.",
      action: "قمت بتطبيق التقسيم الميكروي للشبكة (Micro-segmentation)، وربط كافة محاولات الوصول بالمصادقة متعددة العوامل المستندة للسياق (Risk-Based MFA)، وفرضت استخدام منصة PAM مركزية لإدارة جلسات المشرفين مع تفعيل التسجيل المرئي وتدوير كلمات المرور الآلي كل 4 ساعات ومنع الوصول المباشر عبر بروتوكولات RDP/SSH بدون خادم وسيط (Jump Host).",
      result: "انخفض سطح الهجوم (Attack Surface) بنسبة 70%، وحصلت الشركة على شهادة الامتثال الكامل لضوابط NCA CSCC بدون أي ملاحظات عدم امتثال."
    },
    greenFlags: [
      "تطبيق مبادئ: التحقق الصريح، الامتياز الأقل (Least Privilege)، وافتراض الاختراق (Assume Breach).",
      "الدمج المحكم بين حلول PAM، MFA، والتقسيم الشبكي الميكروي.",
      "مراعاة تجربة المستخدم التشغيلية وعدم تعطيل الأعمال المعتادة."
    ],
    redFlags: [
      "الاعتماد على جدران الحماية المحيطية فقط كخط دفاع وحيد.",
      "منح صلاحيات Domain Admin دائمة دون تقييد زمني (Just-In-Time Access).",
      "تجاهل مراقبة اتصالات أجهزة الموظفين الشخصية والموردين الخارجيين."
    ],
    frameworkRef: "NIST SP 800-207 (Zero Trust Architecture) & NCA CSCC-1:2019",
    seniorityAdvice: "للمهندس الأول: اشرح كيف توازن بين صرامة الضوابط الأمنية وبين استمرارية وكفاءة الإنتاجية اليومية للمستخدمين."
  },
  {
    id: "cyber-mgr-1",
    track: "cybersecurity",
    level: "manager",
    type: "technical",
    categoryLabel: "إدارة خطط الاستجابة لهجمات برمجيات الفدية Ransomware",
    questionAr: "في حال تعرضت خوادم الإنتاج لهجوم فدية مشفر (Ransomware) أصاب 30% من الأنظمة، كيف تقود فريق الأزمة التقنية وتدير عمليات الاحتواء والتعافي والتواصل مع المنظمين؟",
    questionEn: "If production systems suffer a coordinated ransomware attack affecting 30% of critical servers, how do you lead technical containment, orchestrate recovery, and manage regulatory notifications?",
    targetCompetency: "إدارة الأزمات السيبرانية والامتثال لمتطلبات الإبلاغ الرقابي (Cyber Crisis Management & Reporting)",
    context: "اختبار جاهزية مدير الأمن السيبراني لقيادة الأزمات الكبرى واتخاذ قرارات العزل والتعافي الحازمة تحت الضغط.",
    starModelAnswer: {
      situation: "تعرضت أنظمة التجارة الإلكترونية لهجوم فدية متزامن بدأ عبر حساب مورد خارجي مخترق وشفر قواعد بيانات فرعية.",
      task: "قيادة الاستجابة الفورية لاحتواء الهجوم، منع وصول التشفير إلى خوادم النسخ الاحتياطي المعزولة (Air-Gapped Backups)، وإعادة تشغيل الخدمات الحرجة وفق أولويات RTO/RPO.",
      action: "فعلت خطة الاستجابة لحوادث الأمن السيبراني (CSIRP)، وأمرت بالعزل الفوري لقطاع الشبكة المصاب، وتأكدت من سلامة النسخ الاحتياطية غير المتصلة (Immutable Backups)، وقدمت إشعاراً أولياً للهيئة الوطنية للأمن السيبراني NCA والبنك المركزي SAMA خلال المهلة النظامية (أقل من ساعتين)، وأشرفت على تنظيف وإعادة بناء الخوادم المصابة من الصفر بعد استئصال البرمجية الخبيثة.",
      result: "استعدنا 100% من العمليات والبيانات خلال 14 ساعة دون دفع أي فدية، وأشادت الجهات التنظيمية بسرعة وشفافية الإبلاغ والاحتواء."
    },
    greenFlags: [
      "الإلزام الصارم بعدم دفع الفدية والاعتماد على النسخ الاحتياطية المعزولة.",
      "الالتزام بمهل الإبلاغ الرقابي الإلزامية للهيئات التنظيمية الوطنية.",
      "إجراء فحص جذري شامل (Post-Incident Root Cause Analysis) قبل إعادة تشغيل الأنظمة."
    ],
    redFlags: [
      "التفاوض مع المهاجمين لدفع الفدية دون استشارة القيادة والإدارات القانونية.",
      "إخفاء الحادث عن الجهات التنظيمية أو التأخر في الإبلاغ بما يخالف الأنظمة.",
      "استعادة البيانات من النسخ الاحتياطية قبل تطهير الشبكة مما يعيد تشغيل التشفير."
    ],
    frameworkRef: "NCA Incident Reporting Guidelines, SAMA Cyber Security Framework & ISO 27035",
    seniorityAdvice: "لمدراء الأمن السيبراني: ركز على حوكمة القرار والتنسيق المشترك مع الشؤون القانونية والمخاطر والعلاقات العامة."
  },
  {
    id: "cyber-exec-1",
    track: "cybersecurity",
    level: "executive",
    type: "behavioral",
    categoryLabel: "استراتيجية CISO وتبرير ميزانية الأمن أمام مجلس الإدارة",
    questionAr: "كيف تبرر زيادة ميزانية الأمن السيبراني بنسبة 40% أمام مجلس الإدارة ولجنة المراجعة والمخاطر في ظل ضغوط خفض التكاليف المؤسسية؟",
    questionEn: "How do you justify a 40% increase in cybersecurity investments to the Board of Directors and Risk Committee amidst organization-wide cost optimization pressures?",
    targetCompetency: "القيادة الاستراتيجية ومواءمة الأمن مع أهداف الأعمال (CISO Business Alignment & Board Engagement)",
    context: "قياس قدرة الرئيس التنفيذي للأمن السيبراني على ترجمة المخاطر التقنية إلى لغة مالية وتجارية مفهومة لصناع القرار.",
    starModelAnswer: {
      situation: "مع إطلاق الشركة لمبادرة التحول الرقمي والتوسع في الخدمات السحابية، كان الاستثمار الأمني السابق غير كافٍ لتغطية متطلبات ضوابط NCA والالتزام بنظام PDPL.",
      task: "إقناع مجلس الإدارة بالموافقة على استثمار رأسمالي بقيمة 12 مليون ريال لتطوير مركز العمليات SOC وأتمتة الامتثال.",
      action: "لم أستخدم لغة المصطلحات التقنية المعقدة، بل قدمت تحليلاً للمخاطر المالية المحتملة (Cyber Risk Quantification - FAIR Model)، موضحاً أن التكلفة التقديرية لتوقف العمليات أو التعرض لغرامات عدم الامتثال تتجاوز 45 مليون ريال، وقدمت خطة عائد استثماري واضحة تُمكّن الشركة من الحصول على تراخيص البنك المركزي والتعاقد مع جهات حكومية كبرى تتطلب مستويات أمان مشددة.",
      result: "وافق المجلس بالإجماع على الخطة والميزانية، واعتُبر الأمن السيبراني ممكّناً استراتيجياً للنمو وفتح أسواق جديدة بدلاً من كونه مركز تكلفة."
    },
    greenFlags: [
      "استخدام لغة الأعمال ونمذجة الأثر المالي (Financial Risk Quantification).",
      "إبراز الأمن السيبراني كممكّن لنمو الأعمال وحماية السمعة وليس مجرد متطلب تقني.",
      "الربط المباشر بين الميزانية واستراتيجية الشركة التوسعية ومستهدفات رؤية 2030."
    ],
    redFlags: [
      "استخدام أسلوب التخويف غير المبرر (FUD: Fear, Uncertainty, and Doubt) دون أدلة وبيانات.",
      "طلب ميزانيات ضخمة لأدوات تقنية دون خطة واضحة للكوادر البشرية والعمليات.",
      "العجز عن قياس عائد الاستثمار الأمني (ROSI) ومؤشرات الأداء الرئيسية."
    ],
    frameworkRef: "FAIR Risk Quantification Model, NACD Director's Handbook on Cyber-Risk Oversight & NCA ECC",
    seniorityAdvice: "لمنصب CISO: تحدث دائماً كشريك تجاري واستراتيجي يحمي خطط التوسع ويصون سمعة الشركة أمام المستثمرين."
  },

  // ==========================================
  // 6. GOVERNANCE, RISK & COMPLIANCE (GRC) QUESTIONS
  // ==========================================
  {
    id: "grc-jun-1",
    track: "governance_grc",
    level: "junior",
    type: "technical",
    categoryLabel: "إدارة سجل الامتثال وتعميم القرارات الرقابية",
    questionAr: "عند صدور تعميم رقابي جديد أو تعديل لائحي من هيئة السوق المالية (CMA) أو البنك المركزي (SAMA)، ما هي خطواتك لتحليله ومطابقته مع لوائح الشركة؟",
    questionEn: "When a new regulatory circular or framework update is issued by CMA or SAMA, what are your systematic steps to conduct regulatory impact assessment and update compliance matrices?",
    targetCompetency: "تحليل الأثر التنظيمي وإدارة سجل الامتثال (Regulatory Impact Assessment & Compliance Tracking)",
    context: "اختبار دقة أخصائي الالتزام المبتدئ في استيعاب التغييرات التشريعية وعكسها على العمليات والسياسات الداخلية.",
    starModelAnswer: {
      situation: "أصدرت هيئة السوق المالية تعديلاً على لائحة حوكمة الشركات يلزم الشركات بتعديل شروط استقلالية أعضاء اللجان وإجراءات الإفصاح عن تضارب المصالح.",
      task: "إجراء تقييم فجوات سريع (Gap Analysis) وتحديد السياسات الداخلية الواجب تعديلها وتنبيه الإدارات المعنية.",
      action: "قمت بقراءة التعميم بدقة واستخراج كافة المتطلبات الإلزامية، وقارنتها مع لائحة حوكمة الشركة وميثاق لجنة المراجعة، وأعددت مصفوفة مقارنة (Compliance Gap Matrix) توضح النصوص الحالية والتعديلات المطلوبة والإدارات المتأثرة والمهل الزمنية للتنفيذ، ورفعتها لمدير الحوكمة مع مسودة التعديلات المقترحة.",
      result: "تم اعتماد التعديلات من مجلس الإدارة والجمعية العامة قبل الموعد النهائي بـ 20 يوماً وتفادي أي ملاحظات رقابية."
    },
    greenFlags: [
      "المنهجية النظامية في إعداد مصفوفات تحليل الفجوات والالتزام.",
      "تحديد مواعيد سريان القرارات والمهل الزمنية لتوفيق الأوضاع بدقة.",
      "الربط بين المتطلب الرقابي والسياسات الداخلية ذات الصلة."
    ],
    redFlags: [
      "الاكتفاء بإعادة توجيه التعميم بالبريد الإلكتروني دون تحليل آثاره التنظيمية.",
      "عدم متابعة تنفيذ التعديلات مع الإدارات التشغيلية والتأكد من تطبيقها الفعلي.",
      "إهمال توثيق مصفوفة الامتثال وسجل التحديثات اللائحية."
    ],
    frameworkRef: "Saudi Capital Market Authority (CMA) Corporate Governance Regulations & SAMA GRC Framework",
    seniorityAdvice: "لأخصائي الامتثال المبتدئ: أظهر حرصك على التتبع الدقيق وتوثيق مسار الامتثال التنظيمي خطوة بخطوة."
  },
  {
    id: "grc-sen-1",
    track: "governance_grc",
    level: "senior",
    type: "situational",
    categoryLabel: "تقييم أثر حماية البيانات (DPIA) ونقل البيانات الشخصية (PDPL)",
    questionAr: "تعتزم الشركة التعاقد مع منصة برمجيات كخدمة (SaaS) سحابية مقرها خارج المملكة لمعالجة بيانات العملاء وسجلاتهم الائتمانية. كيف تدير متطلبات نظام حماية البيانات الشخصية (PDPL)؟",
    questionEn: "The organization plans to engage an international cloud SaaS vendor to process customer personal and financial data. How do you lead the Data Protection Impact Assessment (DPIA) and ensure full PDPL compliance?",
    targetCompetency: "حوكمة البيانات والامتثال لنظام حماية البيانات الشخصية (PDPL & Cross-Border Data Transfers)",
    context: "قياس إلمام أخصائي الحوكمة الأول باللوائح التنفيذية لنظام PDPL وقواعد نقل البيانات خارج الحدود الصادرة عن سدايا (SDAIA).",
    starModelAnswer: {
      situation: "طلبت إدارة المبيعات تفعيل نظام CRM سحابي عالمي يستضيف بيانات 250 ألف عميل سعودي على خوادم خارج المملكة.",
      task: "إجراء تقييم شامل لأثر حماية البيانات (DPIA) والتحقق من المبررات النظامية لنقل البيانات والحصول على الموافقات المطلوبة.",
      action: "أجريت تقييم DPIA ووثقت تدفقات البيانات الحساسة، وتحققت من توفر أحد المسوغات النظامية لنقل البيانات وفق لوائح سدايا، وألزمت المورد بتوقيع الملحق الإلزامي لمعالجة البيانات (DPA) مع اشتراط التشفير الكامل أثناء النقل والتخزين والالتزام بحذف البيانات فور انتهاء العقد، وقدمت التقرير للجنة حوكمة البيانات لاعتماده وإشعار الجهة المختصة.",
      result: "تمت مواءمة العقد بالكامل مع لوائح PDPL وحماية المنشأة من غرامات تصل إلى ملايين الريالات وضمان سرية بيانات العملاء."
    },
    greenFlags: [
      "الاستناد الدقيق للوائح التنفيذية لنظام حماية البيانات الشخصية الصادرة عن سدايا.",
      "إلزام الموردين بتوقيع الملاحق القياسية لمعالجة البيانات (Standard Contractual Clauses).",
      "التحقق من آليات التشفير وحق التدقيق وإجراءات إتلاف البيانات الموثقة."
    ],
    redFlags: [
      "السماح بنقل البيانات الحساسة دون تقييم مسبق لمستوى حماية الدولة المستضيفة.",
      "تجاهل الحصول على موافقة صريحة من أصحاب البيانات عند الحاجة النظامية.",
      "عدم إشراك مسؤول حماية البيانات (DPO) في مراجعة العقود السحابية."
    ],
    frameworkRef: "Saudi Personal Data Protection Law (PDPL) by SDAIA & National Data Governance Interim Regulations (NDMO)",
    seniorityAdvice: "لأخصائي الحوكمة الأول: ركز على صياغة التوصيات العملية التي تتيح للشركة الاستفادة من التقنيات العالمية دون المساس بالسيادة والامتثال."
  },
  {
    id: "grc-mgr-1",
    track: "governance_grc",
    level: "manager",
    type: "case",
    categoryLabel: "إدارة تعاملات الأطراف ذات العلاقة وتعارض المصالح (RPT)",
    questionAr: "اكتشفت أن أحد كبار التنفيذيين يمتلك حصة 40% في شركة استشارية تم التعاقد معها مؤخراً دون إفصاح مسبق أو ترخيص من الجمعية العامة وفق المادتين 71 و 72 من نظام الشركات. كيف تتصرف؟",
    questionEn: "You discover that a C-level executive holds a 40% undisclosed stake in a newly contracted advisory firm without Prior Audit Committee clearance or General Assembly authorization under Companies Law Arts. 71/72. How do you govern this crisis?",
    targetCompetency: "حوكمة مجالس الإدارة والتعامل مع تضارب المصالح الجسيم (Conflict of Interest & RPT Governance)",
    context: "اختبار استقلالية وشجاعة مدير الحوكمة في تطبيق النظام على كبار التنفيذيين وحماية مجلس الإدارة من بطلان العقود.",
    starModelAnswer: {
      situation: "خلال مراجعة سجل الموردين ومقارنته بإفصاحات الإدارة، تبين وجود تعاقد بقيمة 3.8 مليون ريال مع شركة استشارية يملك فيها نائب الرئيس التنفيذي حصة مسيطرة دون إفصاح مسبق.",
      task: "إدارة المخالفة النظامية بحزم وحيادية وفق نظام الشركات ولائحة حوكمة الشركات وتصحيح الوضع القانوني للتعاقد.",
      action: "جمعت كافة وثائق التعاقد والسجل التجاري وأعددت تقريراً مستقلاً لرئيس لجنة المراجعة ورئيس مجلس الإدارة، وأوصيت بتجميد تنفيذ العقد فوراً، وإلزام التنفيذي بتقديم إفصاح خطي كامل، وتعيين مقيم مستقل لفحص عدالة الأسعار التنافسية (Arm's Length Basis)، وعرض المعاملة على الجمعية العامة القادمة للتصويت عليها بعد استبعاد أصوات الأطراف المرتبطة.",
      result: "تمت حماية مجلس الإدارة من أي مسؤولية قانونية، وصوتت الجمعية العامة على إنهاء العقد واسترداد الفروقات المالية مع اتخاذ الإجراءات التأديبية بحق التنفيذي."
    },
    greenFlags: [
      "الاستناد الحاسم للمادتين 71 و 72 من نظام الشركات ولوائح CMA.",
      "الرفع المباشر لرئيس لجنة المراجعة ورئيس المجلس دون إبطاء.",
      "التحقق من شرط المعاملة العادلة (Arm's Length) وعدم تصويت الطرف المعني في الجمعية."
    ],
    redFlags: [
      "محاولة التستر على التنفيذي أو تسوية المخالفة شفهياً دون توثيق رسمي.",
      "عدم عرض المعاملة على لجنة المراجعة والجمعية العامة للمساهمين.",
      "الجهل بالآثار القانونية لبطلان العقود غير المرخصة في نظام الشركات."
    ],
    frameworkRef: "Saudi Companies Law (Articles 71 & 72), CMA Corporate Governance Regulations & Basel Corporate Governance",
    seniorityAdvice: "لمدراء الحوكمة: أظهر صلابتك الأخلاقية ودبلوماسيتك الإجرائية في التعامل مع الملفات الحساسة التي تمس كبار القيادات."
  },
  {
    id: "grc-exec-1",
    track: "governance_grc",
    level: "executive",
    type: "behavioral",
    categoryLabel: "بناء ثقافة الامتثال والنزاهة المؤسسية (Tone at the Top)",
    questionAr: "كيف تقود التحول في ثقافة الالتزام المؤسسي من مجرد 'استيفاء شكلي للمتطلبات' (Tick-box Compliance) إلى 'قيمة استراتيجية وثقافة عمل متأصلة' لدى كافة الموظفين والقيادات؟",
    questionEn: "How do you champion an organizational culture shift from passive tick-box compliance to proactive ethical value creation and governance excellence across all business units?",
    targetCompetency: "القيادة الأخلاقية وبناء ثقافة الحوكمة والنزاهة (Tone at the Top & Strategic Governance)",
    context: "قياس قدرة رئيس الحوكمة والالتزام على إلهام وتوجيه المنظمة نحو الامتثال الواعي وحماية السمعة المؤسسية.",
    starModelAnswer: {
      situation: "كانت إدارة الالتزام تُعامل كجهة معرقلة للأعمال يقتصر دورها على تسجيل المخالفات بعد وقوعها، مما خلق فجوة تواصل مع القطاعات التشغيلية والاستثمارية.",
      task: "إعادة بناء نموذج عمل الحوكمة ليكون شريكاً استشارياً يُمكّن الأعمال ويحمي المنشأة استباقياً.",
      action: "أطلقت استراتيجية 'الالتزام المُمكّن للنمو'، وقمت بتضمين مستهدفات الحوكمة والنزاهة في بطاقات الأداء المتوازن (BSC) لكافة المدراء التنفيذيين، وأنشأت شبكة سفراء الحوكمة في كل إدارة، وفعلت قنوات الإبلاغ عن المخالفات السرية (Whistleblowing) مع ضمانات حماية صارمة، وجعلت إدارة الالتزام تشارك في تصميم المنتجات الجديدة منذ اليوم الأول.",
      result: "تراجعت المخالفات الرقابية بنسبة 85%، وصُنفت الشركة ضمن أفضل 5 شركات مدرجة في مؤشر الحوكمة والشفافية في السوق المالية."
    },
    greenFlags: [
      "ربط مؤشرات الحوكمة والالتزام بالحوافز وتقييم الأداء التنفيذي للمدراء.",
      "التحول من الدور التفتيشي إلى الدور الاستشاري الاستباقي المُمكّن للأعمال.",
      "تفعيل قنوات حماية المبلّغين ومكافحة الاحتيال بنزاهة وشفافية تامة."
    ],
    redFlags: [
      "التركيز على العقوبات والبيروقراطية دون تقديم حلول بديلة ومجدية للأعمال.",
      "الانعزال في برج عاجي دون فهم التحديات التنافسية والتشغيلية للمبيعات والعمليات.",
      "غياب الرؤية الاستراتيجية لكيفية تحويل الامتثال إلى ميزة تنافسية أمام المستثمرين."
    ],
    frameworkRef: "OECD Principles of Corporate Governance, ISO 37301 (Compliance Management Systems) & Vision 2030 Governance",
    seniorityAdvice: "لرؤساء قطاع الحوكمة: أكد دائماً أن الحوكمة الحقيقية تُقاس بالسلوك اليومي للموظفين عندما لا يراقبهم أحد."
  },

  // ==========================================
  // 7. IT AUDIT & TECH SYSTEMS QUESTIONS
  // ==========================================
  {
    id: "ita-jun-1",
    track: "it_audit",
    level: "junior",
    type: "technical",
    categoryLabel: "فحص الضوابط العامة لتقنية المعلومات (ITGC)",
    questionAr: "ما هي المجالات الأربعة الرئيسية للضوابط العامة لتقنية المعلومات (ITGC)، وما هي الإجراءات التي تتخذها لاختبار فعالية إدارة التغيير (Change Management)؟",
    questionEn: "What are the four core domains of Information Technology General Controls (ITGC), and how do you test the operational effectiveness of IT Change Management?",
    targetCompetency: "تدقيق الضوابط العامة للتقنية (ITGC Testing & Change Control Auditing)",
    context: "اختبار أساسيات مراجع تقنية المعلومات في فحص الأنظمة وقواعد البيانات وفق معايير CISA و COBIT.",
    starModelAnswer: {
      situation: "خلال مراجعة الأنظمة المالية في شركة اتصالات، طُلب مني اختبار فعالية ضوابط إدارة التغيير لنظام الفوترة المركزي.",
      task: "فحص عينة من 30 طلب تغيير منفذ خلال العام للتأكد من عدم تمرير أي تعديلات برمجية للبيئة الإنتاجية دون اعتماد واختبار.",
      action: "حددت مجالات ITGC الأربعة: إدارة الوصول، إدارة التغيير، عمليات التشغيل، والتطوير/الاقتناء. وسحبت سجلات التغييرات من نظام Jira وقارنتها بالتعديلات الفعلية على بيئة الإنتاج (Production Logs)، وتحققت من توفر متطلبات: طلب التغيير، موافقة لجنة CAB، اختبار بيئة UAT، وفصل صلاحيات المطورين عن صلاحيات النشر لبيئة الإنتاج.",
      result: "اكتشفت تمرير 3 تعديلات برمجية مباشرة لبيئة الإنتاج بواسطة مبرمجين دون اختبار UAT، وتم توثيق الملاحظة وتصحيح ضوابط النشر الآلي CI/CD."
    },
    greenFlags: [
      "ذكر المجالات الأربعة لـ ITGC بدقة: Access to Programs, Change Management, Computer Operations, Program Development.",
      "التحقق من فصل المهام (SoD) بين المطورين ومسؤولي النشر لبيئة الإنتاج.",
      "مطابقة طلبات التغيير المعتمدة بالتعديلات الفعلية المسجلة في السجلات (Audit Logs)."
    ],
    redFlags: [
      "الاعتماد على إفادات مسؤولي التقنية الشفهية دون فحص الأدلة الرقمية وسجلات التغيير.",
      "عدم إدراك خطورة السماح للمطورين بالوصول المباشر لقواعد البيانات والبيئة الإنتاجية.",
      "إهمال فحص خطط التراجع (Rollback Plans) المصاحبة للتغييرات."
    ],
    frameworkRef: "ISACA CISA Review Manual, COBIT 2019 & PCAOB Auditing Standard for ITGC",
    seniorityAdvice: "لمراجع تقنية المعلومات المبتدئ: اشرح دائماً كيفية سحب العينات من السجلات النظامية ومطابقتها بأدلة الاختبارات."
  },
  {
    id: "ita-sen-1",
    track: "it_audit",
    level: "senior",
    type: "situational",
    categoryLabel: "تدقيق أمن السحابة وبيئات DevOps والخدمات المصغرة",
    questionAr: "تعتمد الشركة على بنية سحابية في AWS/Azure مع خطوط نشر آلية (CI/CD Pipelines). كيف تصمم برنامج تدقيق لفحص أمن السحابة وتحديد ثغرات التكوين الخاطئ (Misconfiguration)؟",
    questionEn: "The organization operates a multi-cloud AWS/Azure environment with automated CI/CD pipelines. How do you design an audit program to assess cloud security posture and detect misconfigurations?",
    targetCompetency: "تدقيق أمن الحوسبة السحابية وDevSecOps (Cloud Infrastructure & Pipeline Auditing)",
    context: "قياس كفاءة المراجع التقني الأول في تدقيق التقنيات الحديثة، البنية التحتية البرمجية (IaC)، ونموذج المسؤولية المشتركة.",
    starModelAnswer: {
      situation: "قامت الشركة بترحيل تطبيقاتها الأساسية إلى سحابة AWS مع استخدام حاويات Kubernetes وخطوط نشر GitLab CI/CD.",
      task: "تصميم وتنفيذ مراجعة شاملة لضوابط السحابة وفق معايير CIS Benchmarks وضوابط NCA CSCC.",
      action: "قمت بفحص إعدادات إدارة الهويات IAM وتأكدت من تفعيل MFA لكافة حسابات Root/Admin، وتحققت من تشفير حاويات التخزين S3 Buckets ومنع إتاحتها للعامة، وفحصت خط النشر الآلي للتأكد من دمج أدوات الفحص الأمني التلقائي (SAST/DAST) وفحص أسرار الشيفرات (Secret Scanning) قبل النشر، وتأكدت من تفعيل سجلات AWS CloudTrail وتجميعها في SIEM معزول.",
      result: "كشفت المراجعة وجود 4 حاويات تخزين غير مشفرة ومفتاح API مالي مدمج في الشيفرة المصدرية، وتمت معالجتها فوراً وأتمتة ضوابط الحراسة الأمنية (Guardrails)."
    },
    greenFlags: [
      "الاستناد لمعايير معترف بها مثل CIS Cloud Benchmarks وضوابط NCA CSCC.",
      "فهم نموذج المسؤولية المشتركة (Shared Responsibility Model) في السحابة.",
      "التحقق من أمن خطوط النشر الآلية وتضمين الفحص الأمني (Shift-Left Security)."
    ],
    redFlags: [
      "التعامل مع السحابة بنفس أسلوب تدقيق الخوادم التقليدية القديمة (On-Premises).",
      "إهمال فحص صلاحيات الحسابات الخدمية (Service Accounts) وحاويات التخزين.",
      "عدم التحقق من عزل بيئات التطوير والاختبار عن البيئة الإنتاجية الحية."
    ],
    frameworkRef: "NCA Cloud Cybersecurity Controls (CSCC-1:2019), CIS AWS/Azure Foundations Benchmark & CSA CCM",
    seniorityAdvice: "لمراجع التقنية الأول: أظهر فهمك لكيفية استخدام الأتمتة البرمجية في التدقيق المستمر (Continuous Auditing) للبنية السحابية."
  },
  {
    id: "ita-mgr-1",
    track: "it_audit",
    level: "manager",
    type: "case",
    categoryLabel: "تدقيق مشاريع التحول الرقمي الكبرى ونظم ERP",
    questionAr: "تنفذ المنشأة مشروع استبدال نظام ERP بتكلفة 45 مليون ريال وواجه تأخيراً لمدة 8 أشهر مع تجاوز الميزانية بـ 30%. كيف تقود مراجعة استشارية وتأكيدية للمشروع لإنقاذ الاستثمار؟",
    questionEn: "The organization is undertaking a SAR 45M ERP core replacement facing an 8-month delay and 30% budget overrun. How do you lead an Agile IT Project Audit to provide actionable assurance to the Audit Committee?",
    targetCompetency: "تدقيق مشاريع تقنية المعلومات الكبرى والحوكمة الرقمية (Major IT Project Governance & Assurance)",
    context: "اختبار قدرة مدير مراجعة تقنية المعلومات على تقييم مخاطر المشاريع العملاقة وتقديم قيمة حقيقية للجنة المراجعة.",
    starModelAnswer: {
      situation: "تعثر مشروع تطبيق نظام SAP S/4HANA في الشركة، وطلبت لجنة المراجعة تقييماً مستقلاً لأسباب التأخر ومخاطر سلامة البيانات المهاجرة وجاهزية الإطلاق.",
      task: "قيادة مراجعة مشروع رشيقة (Agile Project Audit) تركز على حوكمة المشروع، جودة ترحيل البيانات، واختبارات القبول وجاهزية الضوابط الداخلية.",
      action: "راجعت هيكل حوكمة المشروع ومصفوفة القرارات، وفحصت خطة ترحيل البيانات واكتشفت غياب التحقق الميداني من مطابقة الأرصدة الافتتاحية للمخزون والعملاء، وحددت ثغرات جسيمة في مصفوفة الصلاحيات (SoD Conflicts) تمكن موظفي المشتريات من إضافة حسابات بنكية للموردين، وقدمت تقريراً استراتيجياً يحدد شروط الإطلاق الآمن (Go-Live Gate Criteria) بدلاً من الإطلاق المتسرع.",
      result: "أوقفت لجنة المراجعة الإطلاق غير الآمن لمدة 60 يوماً حتى استكمال تصحيح البيانات ومصفوفة الصلاحيات، مما أنقذ الشركة من تعطل سلاسل الإمداد وخسائر تشغيلية قدرت بـ 20 مليون ريال."
    },
    greenFlags: [
      "التركيز على مخاطر الأعمال الحيوية (ترحيل البيانات، فصل المهام SoD، وجاهزية التغيير).",
      "وضع معايير واضحة لبوابات الانتقال (Go-Live Gates) مبنية على الأدلة والجاهزية.",
      "التواصل الشجاع والشفاف مع لجنة المراجعة دون مجاملة لمدراء المشروع أو الاستشاريين."
    ],
    redFlags: [
      "التركيز على مراجعة وثائق المشروع الإدارية الشكلية فقط دون فحص فني لسلامة البيانات والضوابط.",
      "الخضوع لضغوط الإدارة التنفيذية للموافقة على الإطلاق السريع رغم وجود مخاطر حرجة.",
      "غياب التوصيات العملية القابلة للتنفيذ في جدول زمني محدد."
    ],
    frameworkRef: "ISACA IT Project Assurance Guide, COBIT 2019 (BAI Domains) & IIA GTAG: Auditing IT Projects",
    seniorityAdvice: "لمدراء تدقيق التقنية: ركز على دور المراجعة كحارس لحماية الاستثمارات الرأسمالية وضمان موثوقية الأنظمة من اليوم الأول."
  },

  // ==========================================
  // 8. ENTERPRISE RISK MANAGEMENT (ERM) QUESTIONS
  // ==========================================
  {
    id: "risk-jun-1",
    track: "risk_management",
    level: "junior",
    type: "technical",
    categoryLabel: "تقييم وتصنيف المخاطر الكامنة والمتبقية (RCSA)",
    questionAr: "ما هو الفرق بين الخطر الكامن (Inherent Risk) والخطر المتبقي (Residual Risk)، وكيف تصمم خريطة حرارية للمخاطر (Heatmap) بدقة؟",
    questionEn: "What is the distinction between Inherent Risk and Residual Risk, and how do you construct a qualitative/quantitative Risk Heatmap using Likelihood and Impact scales?",
    targetCompetency: "منهجية تقييم المخاطر وتصميم خرائط الحرارة (Risk Assessment Methodology & Heatmaps)",
    context: "اختبار استيعاب محلل المخاطر المبتدئ للمفاهيم الجوهرية لإطار ISO 31000 ومعايير قياس فعالية الضوابط.",
    starModelAnswer: {
      situation: "خلال تحديث سجل المخاطر لقطاع سلاسل التوريد، طُلب مني تقييم خطر انقطاع التوريد لمواد أولية حيوية.",
      task: "حساب درجة الخطر الكامن قبل احتساب الضوابط، ثم تقييم فعالية الضوابط الحالية لحساب الخطر المتبقي وتحديد موقعه على الخريطة الحرارية.",
      action: "قيمت الخطر الكامن (الاحتمالية: 4 × الأثر: 5 = 20 - حرج) بافتراض غياب أي إجراءات وقائية. ثم فحصت الضوابط الحالية (تأمين مخزون استراتيجي لـ 90 يوماً والتعاقد مع موردين بديلين معتمدين)، وقيمت فاعلية الضوابط بـ 60% تخفيض، مما قلل الاحتمالية إلى 2 بينما ظل الأثر 4، ليصبح الخطر المتبقي (2 × 4 = 8 - متوسط)، ووضعته في النطاق الأصفر على المصفوفة 5×5 مع تحديد مؤشر الإنذار المبكر KRI.",
      result: "اعتمدت الإدارة التقييم وتم التركيز على معالجة المخاطر الواقعة في النطاق الأحمر الفعلي."
    },
    greenFlags: [
      "التمييز الواضح والدقيق بين الخطر الكامن والفعالية الرقابية والخطر المتبقي.",
      "استخدام معايير محددة ومتفق عليها لقياس الاحتمالية والأثر المالي والتشغيلي.",
      "ربط نتائج التقييم بخطة معالجة المخاطر (Risk Treatment Plan)."
    ],
    redFlags: [
      "الخلط بين الخطر الكامن والخطر المتبقي.",
      "التقييم العشوائي غير المستند إلى بيانات تشغيلية أو مالية واضحة.",
      "تجاهل قياس مدى فعالية الضوابط القائمة والاكتفاء بوجودها النظري."
    ],
    frameworkRef: "ISO 31000:2018 (Risk Management Guidelines) & COSO ERM Framework 2017",
    seniorityAdvice: "لمحلل المخاطر المبتدئ: استخدم دائماً أمثلة عملية توضح كيف تؤدي الضوابط إلى تخفيض الاحتمالية أو الأثر."
  },
  {
    id: "risk-sen-1",
    track: "risk_management",
    level: "senior",
    type: "situational",
    categoryLabel: "تصميم مؤشرات الإنذار المبكر KRI وحدود التحمل",
    questionAr: "كيف تقوم بتصميم وتفعيل منظومة مؤشرات المخاطر الرئيسية (KRIs) مع تحديد حدود التنبيه (Amber/Red Thresholds) لإدارة مخاطر السيولة أو مخاطر التشغيل؟",
    questionEn: "How do you design, calibrate, and operationalize Key Risk Indicators (KRIs) with dynamic Amber/Red trigger thresholds for operational or liquidity risk?",
    targetCompetency: "بناء مؤشرات الإنذار المبكر وربطها بالأداء (KRI Design & Dynamic Threshold Calibration)",
    context: "قياس قدرة أخصائي المخاطر الأول على التحول من المراقبة المتأخرة (Lagging) إلى الرصد الاستباقي (Leading Indicators).",
    starModelAnswer: {
      situation: "عانت الشركة من تكرار تعثر العملاء في السداد وارتفاع أيام التحصيل DSO فجأة بنهاية الربع دون إنذار مسبق.",
      task: "بناء منظومة مؤشرات KRI استباقية لقياس مخاطر الائتمان والسيولة وربطها بنظام تنبيه آلي للإدارة التنفيذية.",
      action: "صممت مؤشر KRI يقيس 'نسبة الذمم المدينة المتأخرة لأكثر من 60 يوماً كنسبة من إجمالي المبيعات'، وربطته بحدود شهية المخاطر: النطاق الأخضر (< 8%)، النطاق الأصفر التنبيهي (8% - 12%)، والنطاق الأحمر الحرج (> 12%). وعند وصول المؤشر إلى 9.5% أطلق النظام تنبيهاً فورياً للجنة الائتمان لتعليق التسهيلات غير المضمونة ومراجعة سقوف الائتمان للعملاء مرتفعي المخاطر.",
      result: "انخفضت الديون المتعثرة بنسبة 45% وتحسنت التدفقات النقدية التشغيلية بـ 18 مليون ريال خلال الربع التالي."
    },
    greenFlags: [
      "التركيز على المؤشرات الاستباقية (Leading KRIs) وليس فقط المؤشرات التاريخية المتأخرة.",
      "تحديد حدود تحفيز ديناميكية واضحة (Green/Amber/Red Thresholds).",
      "ربط كل مؤشر بإجراء تصحيحي محدد سلفاً ومسؤول تنفيذي واضح."
    ],
    redFlags: [
      "تصميم مؤشرات كثيرة غير قابلة للقياس الآلي أو مجهدة في التجميع اليدوي.",
      "تحديد حدود تنبيه غير واقعية تؤدي إلى كثرة الإنذارات الكاذبة (Alert Fatigue).",
      "غياب خطة استجابة واضحة عند اختراق حدود التنبيه الحمراء."
    ],
    frameworkRef: "COSO ERM: Integrating with Strategy and Performance & Basel Committee Guidance on KRI",
    seniorityAdvice: "لأخصائي المخاطر الأول: ركز على ربط مؤشرات KRI بمؤشرات الأداء KPI لإثبات القيمة التكاملية لإدارة المخاطر."
  },
  {
    id: "risk-mgr-1",
    track: "risk_management",
    level: "manager",
    type: "case",
    categoryLabel: "إعداد وثيقة شهية المخاطر واختبارات الإجهاد (Stress Testing)",
    questionAr: "كيف تقود صياغة وثيقة 'شهية المخاطر' (Risk Appetite Statement) للشركة وربطها باختبارات الإجهاد المالي والتشغيلي لعرضها على لجنة المخاطر بمجلس الإدارة؟",
    questionEn: "How do you lead the formulation of an enterprise Risk Appetite Statement (RAS), embed qualitative/quantitative metrics, and run scenario stress testing for Risk Committee sign-off?",
    targetCompetency: "تطوير إطار شهية المخاطر واختبارات التحمل والسيناريوهات القصوى (Risk Appetite & Stress Testing)",
    context: "اختبار كفاءة مدير إدارة المخاطر في مواءمة شهية المجلس للمخاطر مع القرارات الاستثمارية اليومية وتحديات الأزمات.",
    starModelAnswer: {
      situation: "كانت وثيقة شهية المخاطر في الشركة عبارة عن عبارات إنشائية عامة لا تقدم توجيهاً رقمياً لقرارات الاستثمار أو التوسع الجغرافي.",
      task: "إعادة بناء إطار شهية المخاطر (RAF) بمؤشرات كمية ونوعية ملزمة مدعومة بنمذجة اختبارات الإجهاد والتحمل.",
      action: "حددت 6 أبعاد استراتيجية لشهية المخاطر (الملاءة المالية، السيولة، السمعة، الأمن السيبراني، الامتثال، والسلامة)، ووضعت حدوداً كمية صلبة (مثل: ألا يقل معدل تغطية السيولة LCR عن 120% حتى في أسوأ سيناريو إجهاد)، ونفذت محاكاة إجهاد تفترض انخفاض الإيرادات بـ 35% مع ارتفاع تكلفة التمويل بـ 200 نقطة أساس، وقدمت الوثيقة للجنة المخاطر بمجلس الإدارة مع مصفوفة تفويض الحدود الاستثمارية.",
      result: "اعتمد مجلس الإدارة الوثيقة كمرجع إلزامي لكافة لجان الاستثمار والإدارة التنفيذية، ونجحت الشركة في اجتياز صدمات تضخم سلاسل التوريد دون أي تعثر."
    },
    greenFlags: [
      "الجمع المحكم بين الحدود الكمية القابلة للقياس والمبادئ النوعية التوجيهية.",
      "تنفيذ اختبارات إجهاد وسيناريوهات قصوى واقعية لاختبار متانة الحدود.",
      "ربط شهية المخاطر بمصفوفة تفويض الصلاحيات (DoA) والموازنة الرأسمالية."
    ],
    redFlags: [
      "صياغة وثيقة شهية مخاطر إنشائية غير قابلة للتطبيق أو القياس في القرارات اليومية.",
      "وضع حدود شهية مخاطر إما متساهلة جداً تعرض الشركة للانهيار أو متشددة جداً تخنق النمو.",
      "عدم مراجعة وتحديث الوثيقة دورياً عند تغير البيئة الاقتصادية والتنظيمية."
    ],
    frameworkRef: "Financial Stability Board (FSB) Principles for an Effective Risk Appetite Framework & SAMA Risk Rules",
    seniorityAdvice: "لمدراء المخاطر: أظهر للجنة المجلس كيف تساعدهم وثيقة شهية المخاطر على النوم بهدوء ليلاً مع تمكين الشركة من اغتنام الفرص الاستثمارية الجريئة بحكمة."
  },
  {
    id: "risk-exec-1",
    track: "risk_management",
    level: "executive",
    type: "behavioral",
    categoryLabel: "إدارة المخاطر الناشئة والجيوسياسية وقيادة CRO في المجلس",
    questionAr: "بصفتك رئيساً لقطاع إدارة المخاطر (CRO)، كيف تتعامل مع تصادم حاد بين رغبة الرئيس التنفيذي في إتمام صفقة استحواذ ضخمة سريعة، وبين تقريرك الذي يثبت أن الصفقة تخرق شهية المخاطر وتعرض الشركة لمخاطر ديون قاتلة؟",
    questionEn: "As Chief Risk Officer (CRO), how do you handle a direct conflict between the CEO pushing for a high-profile mega acquisition and your independent risk assessment proving it breaches Board Risk Appetite limits?",
    targetCompetency: "استقلالية القيادة والنزاهة وإدارة العلاقة المزدوجة بين CEO ومجلس الإدارة (CRO Independence & Governance Integrity)",
    context: "الاختبار القيادي الأهم لـ CRO: الصمود في وجه الضغوط التنفيذية وتأدية واجب الأمانة بحكمة وشجاعة استراتيجية.",
    starModelAnswer: {
      situation: "كان الرئيس التنفيذي مصراً على إتمام صفقة استحواذ بقيمة 300 مليون ريال ممولة بقروض قصيرة الأجل قبل نهاية العام، بينما أظهر تحليلي المستقل أن الصفقة ستزيد معدل الرفع المالي وتتجاوز سقف شهية المخاطر المعتمد بنسبة 45%.",
      task: "حماية استقرار الملاءة المالية للشركة وتأدية واجبي المهني المستقل أمام مجلس الإدارة دون خلق قطيعة أو شلل في العلاقة مع الرئيس التنفيذي.",
      action: "اجتمعت أولاً مع الرئيس التنفيذي وعرضت له نتائج نمذجة اختبارات الإجهاد وسيناريوهات عجز التدفقات النقدية بأسلوب موضوعي مستند للأرقام، واقترحت بديلاً هيكلياً (هيكلة الصفقة على مراحل Earn-out وتأمين تمويل رأسمالي بديل لخفض الرفع المالي)، وعندما أصر على خطته الأصلية، مارست صلاحياتي النظامية ورفعت تقريراً مستقلاً مفصلاً إلى رئيس لجنة المخاطر ورئيس مجلس الإدارة موضحاً المخاطر والبدائل الآمنة المقترحة.",
      result: "تبنى مجلس الإدارة تحليلي وألزم الإدارة بإعادة التفاوض وفق الهيكل البديل المقترح، مما وفر 60 مليون ريال وجنب الشركة أزمة سيولة خانقة في العام التالي، وحافظت على احترامي المهني الكامل لدى المجلس والرئيس التنفيذي."
    },
    greenFlags: [
      "التمسك التام بالاستقلالية والموضوعية والواجب المهني والأمانة تجاه المجلس والمساهمين.",
      "محاولة تقديم حلول وبدائل بناءة (Constructive Alternatives) قبل التصعيد المباشر.",
      "الاستناد إلى بيانات ونمذجة مالية صلبة غير قابلة للتشكيك أو التحيز الشخصي."
    ],
    redFlags: [
      "الاستسلام لضغوط الرئيس التنفيذي وتعديل تقرير المخاطر ليتناسب مع رغبته.",
      "افتعال صدام شخصي علني دون تقديم حقائق وأرقام واضحة وبدائل عملية.",
      "التردد في ممارسة الصلاحيات المستقلة لـ CRO في اللحظات المفصلية الحساسة."
    ],
    frameworkRef: "IIA & SAMA Corporate Governance Guidelines for CRO Independence, COSO ERM 2017",
    seniorityAdvice: "لمنصب CRO: تذكر أن دورك ليس إيقاف القطار، بل التأكد من أن القضبان متينة وسليمة، وأن مجلس الإدارة يرى المنعطفات الخطيرة بوضوح قبل أن يصل إليها."
  }
];

// =========================================================================
// 16 PREMIER REAL-WORLD CASE STUDIES (4 CASES PER SPECIALIZED TRACK)
// =========================================================================
export const SPECIALIZED_CASE_STUDIES: CaseStudyScenario[] = [
  // -------------------------------------------------------------
  // Track 1: INTERNAL AUDIT & GOVERNANCE CASES (4 Comprehensive Cases)
  // -------------------------------------------------------------
  {
    id: "case-ia-01",
    track: "internal_audit",
    level: "senior",
    titleAr: "قضية تضارب المصالح والمشتريات المشبوهة في شركة المقاولات",
    titleEn: "Construction Procurement Fraud & Conflict of Interest",
    industry: "المقاولات والتطوير العقاري",
    brief: "خلال المراجعة المفاجئة لمشروع إنشائي بقيمة 120 مليون ريال، لاحظت أن 65% من أعمال الباطن والتوريدات أُسندت لشركة تم تأسيسها قبل 4 أشهر فقط وبأسعار أعلى بـ 18% من متوسط السوق.",
    financialDataSnippet: [
      { label: "قيمة العقود المسندة للمورد", value: "24.5 مليون ريال" },
      { label: "تاريخ إنشاء سجل المورد", value: "قبل 110 أيام فقط" },
      { label: "متوسط الفارق السعري عن السوق", value: "+18.4%" },
      { label: "عدد أوامر التغيير (Change Orders)", value: "14 أمر تغيير معتمد" }
    ],
    problemStatement: "مدير المشروع ومدير المشتريات يؤكدان أن الترسية تمت وفق صلاحياتهما المعتمدة بسبب ضيق الوقت وجاهزية المورد الفورية، ولكن سجلات الغرفة التجارية تشير إلى أن مالك شركة التوريدات هو شقيق مدير المشتريات.",
    guidingQuestions: [
      "ما هي الإجراءات الاستقصائية الفورية التي تتخذها قبل مواجهة الأطراف المشتبه بهم؟",
      "كيف توثق أدلة الإثبات والشك المهني في أوراق العمل وتفحص مراسلات البريد الإلكتروني؟",
      "ما هي بنود التوصية الاستراتيجية لمنع تكرار هذه الثغرة في كامل فروع ومشاريع الشركة؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر الاحتيال والتواطؤ (Collusion & Procurement Fraud Risk).",
      "خرق سياسة الإفصاح وتضارب المصالح (Related Party Conflict of Interest).",
      "غياب الرقابة المركزية على إضافة الموردين واختبار الأسعار العادلة."
    ],
    modelSolution: {
      diagnosis: "تواطؤ محتمل وخرق صريح لسياسة الحوكمة وتضارب المصالح مع انهيار تام في فصل المهام (SoD) وغياب الرقابة الوقائية في نظام ERP.",
      recommendedActions: [
        "تجميد فوري لصرف المستحقات غير المسددة وإجراء فحص جنائي رقمي (Digital Forensic Audit) للبريد الإلكتروني وأوامر الشراء المسندة.",
        "مطابقة عينات الجودة على أرض الواقع للتأكد من تسليم المواد وعدم وجود توريدات وهمية أو تضخيم كميات.",
        "رفع تقرير عاجل ومستقل لرئيس لجنة المراجعة والرئيس التنفيذي مع توصية بإحالة الملف للتحقيق الجنائي والقانوني.",
        "أتمتة الفحص المسبق للسجلات التجارية وربطها بالهوية الوطنية والمنصات الحكومية لمنع إضافة أي مورد مرتبط بأي موظف."
      ],
      boardOrExecutiveTakeaway: "الرقابة ليست تكلفة إضافية بل صمام أمان يحمي ملايين الريالات من التسريب المباشر ويصون سمعة الشركة أمام المستثمرين."
    }
  },
  {
    id: "case-ia-02",
    track: "internal_audit",
    level: "manager",
    titleAr: "اختلاس الرواتب وشبهة الموظفين الوهميين في الفروع الإقليمية",
    titleEn: "Remote Branch Ghost Employees & Payroll Embezzlement Scheme",
    industry: "الخدمات اللوجستية وإدارة المرافق",
    brief: "خلال مراجعة تحليلية لبيانات الرواتب عبر 18 فرعاً إقليمياً نائياً، رصد برنامج التحليل تطابق 8 حسابات بنكية تستلم رواتب 24 موظفاً حراسة ونظافة مختلفين يعملون بنظام الورديات.",
    financialDataSnippet: [
      { label: "إجمالي مسير الرواتب الشهري للفروع", value: "3.2 مليون ريال" },
      { label: "عدد الموظفين المشتبه بهم", value: "24 اسماً مسجلاً" },
      { label: "المبالغ المحولة للحسابات المكررة", value: "192,000 ريال شهرياً" },
      { label: "مدة تمرير هذه المسيرات", value: "14 شهراً متواصلاً" }
    ],
    problemStatement: "مشرف الموارد البشرية الإقليمي يدعي أن الحسابات تعود لأقارب الموظفين لأن العمالة لا تملك حسابات بنكية نشطة، بينما يوقع المشرف نفسه على كشوفات الحضور والانصراف اليدوية دون وجود بصمة بيومترية.",
    guidingQuestions: [
      "كيف تخطط لمهمة جرد وفحص ميداني مفاجئ (Surprise Physical Audit) في الفروع النائية؟",
      "ما هي الإجراءات القانونية والمحاسبية لاسترداد الأموال المختلسة وتثبيت المسؤولية الجنائية؟",
      "كيف تعيد تصميم بيئة الرقابة على دورة الرواتب (Hire-to-Pay) لربطها بنظام حماية الأجور (WPS)؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "اختلاس أموال عبر موظفين وهميين (Ghost Employees Payroll Fraud).",
      "فشل الرقابة الإدارية المتباعدة جغرافياً وانعدام الضوابط الوقائية المستقلة.",
      "مخالفة نظام العمل ونظام حماية الأجور الإلزامي (WPS Compliance Breach)."
    ],
    modelSolution: {
      diagnosis: "استغلال ركن 'الفرصة' في مثلث الاحتيال نتيجة سيطرة شخص واحد على التوظيف، إثبات الحضور، واعتماد كشف الرواتب دون مصادقة مركزية.",
      recommendedActions: [
        "تنفيذ جرد مفاجئ وفوري للهويات وبطاقات الإقامة ومطابقتها بالبصمة الحيوية بحضور ممثل من المراجعة الداخلية والإدارة القانونية.",
        "سحب مسيرات الرواتب المحولة ومطابقة كشوفات الحسابات البنكية مع البنوك لتحديد المستفيد الفعلي وحجز الأرصدة المشبوهة.",
        "إيقاف المشرف الإقليمي عن العمل فوراً وإحالة الملف للنيابة العامة مع إشعار لجنة المراجعة.",
        "إلزامية صرف كافة الرواتب حصرياً عبر بطاقات رواتب بنكية باسم العامل مفعلة عبر نظام حماية الأجور (WPS) مع تفعيل نظام البصمة المربوط بالـ GPS."
      ],
      boardOrExecutiveTakeaway: "الاعتماد على الثقة الفردية دون ضوابط آلية مركزية في الفروع النائية هو دعوة مفتوحة للاحتيال المنظم."
    }
  },
  {
    id: "case-ia-03",
    track: "internal_audit",
    level: "senior",
    titleAr: "التواطؤ في جرد المخزون وتضخيم الأصول في سلاسل التوزيع",
    titleEn: "Inventory Shrinkage & Warehouse Collusion in Retail Chain",
    industry: "التجارة والتوزيع بالتجزئة (Retail & FMCG)",
    brief: "خلال مراجعة المستودع المركزي الذي يحتوي على بضائع بقيمة 85 مليون ريال، تبين أن محاضر الجرد السنوي تشير إلى تطابق تام بنسبة 99.8%، بينما تظهر سجلات المبيعات والمرتجعات شكاوى مستمرة من عجز بضائع وتلفيات متراكمة.",
    financialDataSnippet: [
      { label: "القيمة الدفترية للمخزون", value: "85.4 مليون ريال" },
      { label: "نسبة التطابق في محاضر الجرد السابقة", value: "99.8%" },
      { label: "العجز الفعلي بعد إعادة الجرد المستقل", value: "9.2 مليون ريال" },
      { label: "بضائع تالفة ومنتهية الصلاحية لم تُسجل", value: "4.8 مليون ريال" }
    ],
    problemStatement: "تبيّن أن فريق الجرد كان يتم تشكيله من موظفي المستودع أنفسهم تحت إشراف مدير المستودع، وكان يتم نقل باليات المخزون السليم من ممر إلى آخر أثناء عملية الجرد لتغطية العجز في الممرات الأخرى.",
    guidingQuestions: [
      "ما هي الثغرات الجوهرية في تصميم وتنفيذ إجراءات جرد المخزون (Physical Inventory Count)؟",
      "كيف تحسب الأثر المالي للعجز والتلف على القوائم المالية وما هي المعايير المحاسبية ذات العلاقة؟",
      "كيف تصمم برنامج جرد دوري مفاجئ ودائم (Cycle Counting) يمنع التلاعب؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "تضخيم الأصول وتضليل القوائم المالية (Inventory Overstatement).",
      "سرقة وتلف بضائع ممنهجة مع تواطؤ داخلي (Collusive Inventory Theft).",
      "عدم الاعتراف بمخصص هبوط المخزون وفق معيار IAS 2."
    ],
    modelSolution: {
      diagnosis: "فشل جوهري في استقلالية لجان الجرد وانهيار الرقابة الثنائية مع غياب نظام إدارة المستودعات المتطور (WMS).",
      recommendedActions: [
        "إجراء إعادة جرد شامل وفوري للمستودع بواسطة فريق مستقل تماماً من المراجعة والمالية وبإشراف المراجع الخارجي.",
        "تسجيل مخصص هبوط مخزون وعجز بقيمة 14 مليون ريال فوراً في القوائم المالية وفق معيار IAS 2 وإشعار لجنة المراجعة.",
        "تركيب كاميرات مراقبة متطورة بنظام RFID وإلزامية إقفال النظام آلياً وقت الجرد لمنع نقل البضائع بين المواقع.",
        "تطبيق نظام الجرد المستمر (Cycle Counting) اليومي والأسبوعي للأصناف عالية القيمة (A-Class Items)."
      ],
      boardOrExecutiveTakeaway: "الأرقام المطابقة في الورق قد تخفي عجزاً بالملايين؛ والرؤية الميدانية المستقلة هي جوهر التدقيق الحقيقي."
    }
  },
  {
    id: "case-ia-04",
    track: "internal_audit",
    level: "executive",
    titleAr: "فشل الضوابط العامة لتكنولوجيا المعلومات (ITGC) وهجوم الفدية السيبراني",
    titleEn: "Ransomware Breach & IT General Controls (ITGC) Governance Failure",
    industry: "الرعاية الصحية والخدمات الرقمية",
    brief: "تعرضت أنظمة المستشفيات وقاعدة بيانات المرضى لهجوم فدية (Ransomware) شل العمليات لمدة 48 ساعة، وطالب المهاجمون بفدية قدرها 5 ملايين دولار لاستعادة فك التشفير عن النسخ الاحتياطية.",
    financialDataSnippet: [
      { label: "الخسائر التشغيلية اليومية المباشرة", value: "1.8 مليون ريال / يوم" },
      { label: "حجم البيانات المشفرة المتأثرة", value: "100% من السجلات السريرية" },
      { label: "تاريخ آخر اختبار للنسخ الاحتياطي المستقل", value: "قبل 18 شهراً" },
      { label: "حسابات ذات صلاحيات عليا (Admin) غير معطلة", value: "42 حساباً لموظفين سابقين" }
    ],
    problemStatement: "كشفت مراجعة سابقة للمراجعة الداخلية عن وجود ملاحظات عالية الخطورة في إدارة الصلاحيات (User Access Management) وعدم عزل النسخ الاحتياطية (Air-gapped Backups)، ولكن إدارة تقنية المعلومات أهملت معالجة الملاحظات بحجة قلة الميزانية.",
    guidingQuestions: [
      "بصفتك CAE، كيف تقود تقييم حوكمة الأزمة وتقدم تقرير المساءلة لمجلس الإدارة ولجنة المراجعة؟",
      "كيف تربط بين فشل ضوابط ITGC والمسؤولية الإشرافية للإدارة التنفيذية؟",
      "ما هي خارطة الطريق الشاملة لإعادة بناء الأمن السيبراني والامتثال لضوابط الهيئة الوطنية للأمن السيبراني (NCA ECC)؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "توقف الأعمال والمخاطر المهددة للحياة واستمرارية المنشأة (Business Disruption).",
      "المسؤولية القانونية والغرامات التنظيمية الجسيمة لانتهاك خصوصية البيانات.",
      "فشل حوكمة متابعة تنفيذ توصيات التدقيق الداخلي (Audit Finding Non-Remediation)."
    ],
    modelSolution: {
      diagnosis: "فشل إشرافي وتنفيذي في حوكمة تكنولوجيا المعلومات وإهمال غير مبرر لتوصيات المراجعة الداخلية ذات الأولوية القصوى.",
      recommendedActions: [
        "تفعيل خطة التعافي من الكوارث (DRP) واستعادة البيانات من نسخ احتياطية معزولة دون دفع أي فدية بالتعاون مع الأمن السيبراني الوطني.",
        "عقد جلسة طارئة للجنة المراجعة ومجلس الإدارة لعرض التقرير الجنائي ومحاسبة المقصرين في تطبيق الضوابط المقترحة سابقاً.",
        "إلزامية تطبيق التحقق الثنائي (MFA) وإلغاء فوري لكافة الحسابات غير المستخدمة خلال 24 ساعة.",
        "ربط مكافآت القيادات التنفيذية بمؤشرات إغلاق ملاحظات المراجعة الداخلية والأمن السيبراني (Governance KPI linkage)."
      ],
      boardOrExecutiveTakeaway: "تجاهل توصيات المراجعة الداخلية في الأمن السيبراني ليس توفيراً للنفقات، بل مخاطرة بوجود المنشأة واستمراريتها."
    }
  },

  // -------------------------------------------------------------
  // Track 2: CORPORATE FINANCE & ACCOUNTING CASES (4 Comprehensive Cases)
  // -------------------------------------------------------------
  {
    id: "case-fa-01",
    track: "finance_accounting",
    level: "manager",
    titleAr: "أزمة إقفال القوائم المالية ومعالجة هبوط الذمم المدينة والمخزون",
    titleEn: "Year-End Financial Close & Asset Impairment Crisis",
    industry: "التجارة والتوزيع بالتجزئة",
    brief: "أظهرت مسودة القوائم المالية قبل أسبوعين من موعد الإرسال للمراجع الخارجي وجود ذمم مدينة متأخرة لأكثر من 360 يوماً بقيمة 18 مليون ريال، ومخزون بطيء الحركة بقيمة 12 مليون ريال لم يُحسب لهما مخصص كافٍ.",
    financialDataSnippet: [
      { label: "إجمالي الذمم المدينة المعلقة", value: "48 مليون ريال" },
      { label: "الذمم المتعثرة (+360 يوم)", value: "18.2 مليون ريال" },
      { label: "المخصص الحالي المسجل", value: "2.1 مليون ريال فقط" },
      { label: "المخزون الراكد غير الصالح", value: "12.4 مليون ريال" }
    ],
    problemStatement: "يرفض الرئيس التنفيذي ومدير المبيعات تسجيل مخصص الخسائر الائتمانية المتوقعة (ECL وفق IFRS 9) ومخصص هبوط المخزون (NRV وفق IAS 2) لأن ذلك سيحول أرباح الشركة من ربح 15 مليون ريال إلى خسارة 8 ملايين ريال.",
    guidingQuestions: [
      "كيف تطبق المعايير المحاسبية الملزمة (IFRS 9 & IAS 2) دون التنازل عن نزاهة القوائم المالية؟",
      "كيف تتفاوض مع المراجع الخارجي ولجنة المراجعة لتجنب إصدار تقرير مراجع متحفظ (Qualified Opinion)؟",
      "ما هي خطة المعالجة التشغيلية لتحسين التحصيل والتخلص من الرواكد؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر تضخيم الأصول وتضليل المساهمين (Asset Overstatement Risk).",
      "عدم الامتثال لمعيار IFRS 9 في حساب مخصص الخسائر الائتمانية المتوقعة.",
      "مخاطر قانونية ومهنية على الإدارة المالية وأعضاء مجلس الإدارة."
    ],
    modelSolution: {
      diagnosis: "تراكم خسائر غير معترف بها نتيجة التردد في مواجهة الديون المعدومة والمخزون التالف خلال الفترات السابقة.",
      recommendedActions: [
        "بناء مصفوفة المخصص وفق معيار IFRS 9 بالبيانات التاريخية والواقعية وحساب صافي القيمة القابلة للتحقق للمخزون (NRV).",
        "عقد اجتماع شفاف وفوري مع لجنة المراجعة والمراجع الخارجي لعرض الأرقام وتأثيرها مع خطة تحصيل وإعدام متوازنة.",
        "تقديم خطة إنقاذ تشغيلية تبرز التدفقات التشغيلية الحقيقية مع إعادة هيكلة سياسة الائتمان والبيع الآجل."
      ],
      boardOrExecutiveTakeaway: "الشفافية في تسجيل المخصصات تحمي مصداقية الإدارة أمام المستثمرين والبنوك وتضع أساساً متيناً للتعافي."
    }
  },
  {
    id: "case-fa-02",
    track: "finance_accounting",
    level: "senior",
    titleAr: "الاعتراف بالإيراد في عقود البرمجيات والمشاريع المعقدة (IFRS 15)",
    titleEn: "Complex Software & EPC Revenue Recognition Dispute under IFRS 15",
    industry: "تقنية المعلومات والحلول السحابية (SaaS & Enterprise IT)",
    brief: "وقعت الشركة عقداً ضخماً مع جهة شبه حكومية بقيمة 60 مليون ريال يتضمن: ترخيص برمجيات مدى الحياة، تخصيص وربط برمجي يستغرق 18 شهراً، وخدمات دعم فني وصيانة لمدة 3 سنوات.",
    financialDataSnippet: [
      { label: "إجمالي قيمة العقد التعاقدية", value: "60 مليون ريال" },
      { label: "الدفعة المقدمة المستلمة نقداً", value: "25 مليون ريال" },
      { label: "تكلفة التخصيص المنفقة حتى تاريخه", value: "8.5 مليون ريال (35% إنجاز)" },
      { label: "الإيراد الذي ترغب الإدارة بتسجيله فوراً", value: "45 مليون ريال" }
    ],
    problemStatement: "تصر إدارة المبيعات والتنفيذيون على تسجيل 45 مليون ريال كإيراد فوري في السنة الحالية لتحقيق مستهدفات البونص، معتبرين أن تسليم رخصة البرمجيات يمثل وفاءً بالتزام الأداء، بينما يرى المدقق أن الترخيص لا قيمة له دون إتمام الربط البرمجي المعقد.",
    guidingQuestions: [
      "كيف تطبق نموذج الخطوات الخمس لمعيار IFRS 15 لتحديد التزامات الأداء المنفصلة (Distinct Performance Obligations)؟",
      "هل يتم الاعتراف بالإيراد في نقطة زمنية محددة (Point in Time) أم على مدى فترة زمنية (Over Time)؟",
      "كيف تحسب سعر المعاملة المستقل (Standalone Selling Price) لكل عنصر في العقد؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "الاعتراف المبكر وغير المشروع بالإيرادات (Premature Revenue Recognition).",
      "مخالفة معيار IFRS 15 وتشويه هوامش الربحية الحقيقية للمشروع.",
      "مخاطر استرداد الإيراد أو النزاع القضائي مع العميل في حال تعثر إكمال التخصيص."
    ],
    modelSolution: {
      diagnosis: "رخصة البرمجيات والتخصيص ليسا التزامين منفصلين بل حزمة واحدة متكاملة (Highly Interrelated Bundle) لأن البرنامج لا يعمل بدون التخصيص.",
      recommendedActions: [
        "تصنيف الترخيص والتخصيص كالتزام أداء واحد يتم الاعتراف بإيراده على مدى فترة زمنية (Over Time) وفق طريقة نسبة الإنجاز (Input Method based on costs incurred).",
        "فصل إيراد الصيانة والدعم الفني والاعتراف به بالتساوي على مدار الـ 36 شهراً.",
        "تسجيل الدفعة النقدية المستلمة الفائضة في حساب 'التزامات عقود / إيرادات مؤجلة' (Contract Liabilities) بالميزانية.",
        "تقديم مذكرة فنية مدعومة بنصوص معيار IFRS 15 لإقناع الإدارة والمراجع الخارجي بصحة المعالجة."
      ],
      boardOrExecutiveTakeaway: "الاعتراف الصحيح بالإيراد يحمي الشركة من فقاعة أرباح وهمية تتبعها خسائر مفاجئة في السنوات اللاحقة."
    }
  },
  {
    id: "case-fa-03",
    track: "finance_accounting",
    level: "manager",
    titleAr: "نزاع الفحص الزكوي والضريبي وغرامات التسعير التحويلي",
    titleEn: "ZATCA Tax Assessment Dispute & Transfer Pricing Penalties",
    industry: "المجموعات القابضة والصناعات التحويلية",
    brief: "أصدرت هيئة الزكاة والضريبة والجمارك (ZATCA) ربطاً زكوياً وضريبياً معدلاً يطالب المجموعة بسداد فروقات وغرامات بقيمة 34 مليون ريال تعود لـ 3 سنوات سابقة، مع الاعتراض على أسعار المعاملات البينية مع الشركات التابعة الدولية (Transfer Pricing).",
    financialDataSnippet: [
      { label: "المطالبات والفروقات الزكوية والضريبية", value: "34.2 مليون ريال" },
      { label: "المخصص الزكوي المسجل بالدفاتر", value: "6.5 مليون ريال فقط" },
      { label: "قيمة التعاملات مع أطراف ذات علاقة بالخارج", value: "115 مليون ريال" },
      { label: "المهلة النظامية للاعتراض أمام الهيئة", value: "60 يوماً" }
    ],
    problemStatement: "لم تقم الشركة بإعداد ملف التوثيق المحلي والمحلي الرئيسي للتسعير التحويلي (Local File & Master File) وفق مبدأ السعر المحايد (Arm's Length Principle)، والمهلة المتاحة لتقديم الاعتراض والضمان البنكي تنتهي قريباً.",
    guidingQuestions: [
      "ما هي استراتيجيتك الفورية لإدارة ملف الاعتراض أمام اللجان الزكوية والضريبية (GSTC)؟",
      "كيف تعالج الفجوة بين المخصص المسجل والمطالبة في القوائم المالية وفق معيار IAS 37؟",
      "كيف تنشئ سياسة تسعير تحويلي متوافقة تحمي المجموعة من التقييمات المستقبلية؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "مخاطر السيولة وتجميد الأرصدة عبر الضمانات البنكية الزكوية.",
      "مخاطر الغرامات التصاعدية لعدم الامتثال للوائح التسعير التحويلي.",
      "أثر تعديل الأرباح الزكوية على صافي أرباح وتوزيعات المساهمين."
    ],
    modelSolution: {
      diagnosis: "ضعف التوثيق الزكوي للتعاملات البينية وغياب دراسة المقارنة المعيارية (Benchmarking Study) لإثبات عدالة الأسعار.",
      recommendedActions: [
        "الاستعانة بمستشار زكوي وضريبي متخصص لبناء دراسة تسعير تحويلي بأثر رجعي وإعداد ملف الاعتراض الشكلي والموضوعي خلال المهلة النظامية.",
        "تقييم الاحتمالات المالية وحساب الالتزام المحتمل وتسجيل مخصص إضافي وفق معيار IAS 37 والإفصاح عن الالتزامات الطارئة (Contingent Liabilities).",
        "التفاوض مع الهيئة للوصول إلى تسوية ودية وتفعيل مسار اللجان الابتدائية والاستئنافية.",
        "أتمتة توثيق أسعار المعاملات البينية في نظام ERP وفق أحدث لوائح ZATCA ومعايير OECD."
      ],
      boardOrExecutiveTakeaway: "التخطيط الزكوي والضريبي الاحترافي هو جزء لا يتجزأ من إدارة المخاطر المالية وحماية السيولة."
    }
  },
  {
    id: "case-fa-04",
    track: "finance_accounting",
    level: "executive",
    titleAr: "خرق التعهدات البنكية (Debt Covenants) وإعادة هيكلة القروض المجمعة",
    titleEn: "Syndicated Loan Covenant Breach & Debt Restructuring Strategy",
    industry: "التطوير العقاري والضيافة",
    brief: "نتيجة لتأخر تشغيل مشروع فندقي ضخم وانخفاض التدفقات النقدية التشغيلية، هبطت نسبة تغطية خدمة الدين (DSCR) إلى 0.85x بينما يشترط عقد القرض المشترك البالغ 400 مليون ريال نسبة لا تقل عن 1.25x، مما يعطي البنوك الحق في المطالبة بالسداد الفوري الكامل (Cross-Default Trigger).",
    financialDataSnippet: [
      { label: "إجمالي القرض البنكي المجمع المستحق", value: "400 مليون ريال" },
      { label: "نسبة تغطية خدمة الدين الحالية (DSCR)", value: "0.85x (المطلوب 1.25x)" },
      { label: "نسبة الرافعة المالية (Debt / EBITDA)", value: "5.8x (المطلوب < 4.0x)" },
      { label: "رصيد النقدية المتاح حالياً", value: "28 مليون ريال فقط" }
    ],
    problemStatement: "إذا أعلنت البنوك خرق التعهدات (Event of Default)، فسيتم إعادة تصنيف كامل القرض كـ 'التزامات متداولة قصيرة الأجل' في القوائم المالية، مما يظهر رأس المال العامل بعجز كارثي ويهدد باستمرارية المنشأة (Going Concern Issue).",
    guidingQuestions: [
      "بصفتك CFO، كيف تقود المفاوضات الفورية مع التحالف البنكي للحصول على خطاب إعفاء (Waiver Letter) قبل تاريخ إقفال القوائم المالية؟",
      "ما هي خطة إعادة الهيكلة المالية وجدولة السداد (Debt Rescheduling) التي ستقنع البنوك بجدواها؟",
      "كيف تعالج إفصاحات القوائم المالية وتقييم فرضية الاستمرارية (Going Concern Assessment) مع المراجع الخارجي؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر التعثر المالي والإفلاس الإجرائي (Insolvency & Cross-Default Risk).",
      "إعادة تصنيف الديون طويلة الأجل كديون قصيرة الأجل وتدمير نسب السيولة.",
      "تهديد تقرير المراجع الخارجي بفقرة لفت انتباه أو تحفظ جوهري حول الاستمرارية."
    ],
    modelSolution: {
      diagnosis: "فجوة تمويلية ناتجة عن عدم تطابق آجال التمويل مع التدفقات النقدية الحقيقية للمشروع (Maturity Mismatch).",
      recommendedActions: [
        "التواصل الاستباقي الشفاف مع البنك القائد للتحالف (Facility Agent) وعرض خطة إنعاش تشغيلية وطلب خطاب إعفاء رسمي (Waiver) قبل تاريخ الميزانية لتفادي إعادة تصنيف الدين.",
        "تقديم خطة إعادة هيكلة تتضمن: تمديد فترة السماح لـ 18 شهراً، رسملة جزء من الأرباح التمويلية، وزيادة حصة حقوق الملكية عبر ضخ مساهمين أو صكوك ثانوية.",
        "إعداد نموذج تدفقات نقدية تفصيلي يثبت قدرة المشروع على الوفاء بالتعهدات المعدلة مع ربطها بحساب تحصيل مضمون (Escrow Account).",
        "التعاون الكامل مع المراجع الخارجي لتقديم أدلة كافية على سلامة فرضية الاستمرارية وعدم الحاجة لإصدار تقرير متحفظ."
      ],
      boardOrExecutiveTakeaway: "الشفافية المبكرة مع البنوك تفتح أبواب الحلول وإعادة الهيكلة، بينما إخفاء التعثر يقود حتماً إلى الانهيار."
    }
  },

  // -------------------------------------------------------------
  // Track 3: FINANCIAL ANALYSIS & FP&A CASES (4 Comprehensive Cases)
  // -------------------------------------------------------------
  {
    id: "case-fpa-01",
    track: "financial_analysis",
    level: "senior",
    titleAr: "دراسة جدوى التوسع الإقليمي وقرار استثماري حساس (Buy vs. Build)",
    titleEn: "Regional Expansion Feasibility & Buy vs. Build Decision",
    industry: "الخدمات اللوجستية والتكنولوجيا",
    brief: "تخطط الشركة للتوسع في المنطقة الغربية، وأمامها خياران: بناء شبكة لوجستية خاصة بتكلفة 40 مليون ريال، أو الاستحواذ على شركة منافسة قائمة متعثرة مالياً بمبلغ 28 مليون ريال وتحمل ديونها.",
    financialDataSnippet: [
      { label: "تكلفة خيار التأسيس (Build)", value: "40M SAR (CAPEX)" },
      { label: "تكلفة خيار الاستحواذ (Buy)", value: "28M + 8M Debts" },
      { label: "فترة الاسترداد لخيار Build", value: "4.2 سنوات" },
      { label: "فترة الاسترداد لخيار Buy", value: "2.8 سنوات" }
    ],
    problemStatement: "يقدم فريق الاستثمار تحليلاً يفضل الاستحواذ لسرعة الوصول للسوق، بينما يحذر الفريق القانوني والتشغيلي من ديون الشركة المستهدفة وثقافتها التنظيمية المتهالكة.",
    guidingQuestions: [
      "ما هي المؤشرات والتحليلات المالية المتقدمة التي ستبني عليها التوصية النهائية؟",
      "كيف تصمم نموذج تحليل الحساسية (Sensitivity Analysis) لمخاطر الاندماج؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "تقييم الأصول غير الملموسة والشهرة (Goodwill Impairment Risk).",
      "تكاليف الاندماج وإعادة الهيكلة غير الظاهرة (Integration Friction).",
      "معدل العائد الداخلي الحقيقي المعدل بالمخاطر (Risk-Adjusted IRR)."
    ],
    modelSolution: {
      diagnosis: "خيار الاستحواذ يحقق وفراً زمنياً ولكنه يحمل مخاطر ديون والتزامات خفية تفوق الفارق السعري الظاهري.",
      recommendedActions: [
        "إجراء فحص نافي للجهالة مالي وقانوني وضريبي شامل (Financial Due Diligence).",
        "اشتراط خصم الديون والالتزامات الطارئة من سعر الشراء وتجنيب جزء من المبلغ في حساب ضمان (Escrow Account).",
        "مقارنة صافي القيمة الحالية (NPV) المعدلة بالمخاطر للخيارين واقتراح خيار هجين إن أمكن."
      ],
      boardOrExecutiveTakeaway: "السرعة في التوسع لا تبرر التسرع في الاستحواذ دون حماية قانونية ومالية صارمة."
    }
  },
  {
    id: "case-fpa-02",
    track: "financial_analysis",
    level: "senior",
    titleAr: "إنقاذ سيولة واقتصاديات الوحدة لشركة تقنية ناشئة (Startup Burn-Rate)",
    titleEn: "Tech Scale-up Unit Economics & Cash-Burn Turnaround",
    industry: "التجارة الإلكترونية والتوصيل السريع (Quick-Commerce)",
    brief: "تنمو إيرادات منصة توصيل بنسبة 60% سنوياً، ولكن معدل حرق النقد الشهري (Cash Burn Rate) يبلغ 3.5 مليون ريال، والمدرج المالي المتبقي للسيولة (Cash Runway) يكفي لـ 4 أشهر فقط قبل نفاد النقدية.",
    financialDataSnippet: [
      { label: "الإيراد الشهري للمنصة", value: "8.2 مليون ريال" },
      { label: "معدل حرق السيولة الشهري", value: "3.5 مليون ريال" },
      { label: "رصيد النقدية المتبقي بالبنك", value: "14.0 مليون ريال (4 أشهر)" },
      { label: "تكلفة اكتساب العميل مقابل القيمة (LTV / CAC)", value: "0.85x (سالب القيمة)" }
    ],
    problemStatement: "تعتمد الشركة على خصومات تسويقية هائلة لكسب العملاء، مما يجعل تكلفة اكتساب العميل (CAC) أعلى من إجمالي القيمة الدائمة للعميل (LTV)، وتراجع المستثمرون عن قيادة جولة تمويلية جديدة حتى تثبت الشركة قدرتها على تحقيق ربحية تشغيلية.",
    guidingQuestions: [
      "كيف تعيد هيكلة اقتصاديات الوحدة (Unit Economics) للتحول من النمو غير الربحي إلى هامش مساهمة موجب (Contribution Margin)؟",
      "ما هي خطتك لتمديد مدرج السيولة (Runway Extension) من 4 أشهر إلى 12 شهراً دون تدمير الإيرادات الأساسية؟",
      "كيف تصمم لوحة مؤشرات قيادة تنفيذية (Cohort & Retention Dashboard) تقنع المستثمرين في الجولة القادمة؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر نفاد السيولة والإغلاق الإجباري (Insolvency Runway Risk).",
      "تشوه نموذج الأعمال القائم على دعم الطلبات بدلاً من خلق القيمة.",
      "فقدان العملاء السريع عند إلغاء الدعم التسويقي (High Churn Rate)."
    ],
    modelSolution: {
      diagnosis: "نمو مضلل مدفوع بحرق النقد؛ كل طلب إضافي يخسر 6 ريالات في هامش المساهمة الأول.",
      recommendedActions: [
        "إلغاء الخصومات العشوائية ورفع الحد الأدنى لقيمة السلة وفرض رسوم توصيل متدرجة لتحويل هامش المساهمة إلى +12%.",
        "ترشيد الإنفاق التسويقي وإيقاف القنوات ذات الـ CAC المرتفع وخفض المصاريف الإدارية والعمومية لتقليص الحرق إلى 1.1 مليون ريال شهرياً.",
        "تمديد مدرج السيولة الفوري من 4 أشهر إلى 13 شهراً مما يمنح الشركة متسعاً للتفاوض على تمويل بتقييم عادل.",
        "التركيز على الاحتفاظ بالعملاء المتكررين عالي القيمة (Retention Cohorts) لرفع نسبة LTV/CAC إلى 3.2x."
      ],
      boardOrExecutiveTakeaway: "الإيرادات مجرد زينة، وصافي الربح هو البصيرة، ولكن التدفق النقدي هو الأكسجين الحقيقي للبقاء."
    }
  },
  {
    id: "case-fpa-03",
    track: "financial_analysis",
    level: "manager",
    titleAr: "تقييم صفقة استحواذ ممول بالدين (Private Equity LBO Valuation)",
    titleEn: "Private Equity LBO Modeling & Debt-Capacity Assessment",
    industry: "التعليم والرعاية الصحية الخاصة",
    brief: "يدرس صندوق استثمار خاص الاستحواذ على شبكة مراكز طبية بقيمة 200 مليون ريال (مضاعف 8.0x EBITDA)، ويهدف الصندوق لتمويل الصفقة بنسبة 60% ديون مصرفية ذات أولوية (Senior Debt) و40% حقوق ملكية، مع استهداف عائد داخلي (Target IRR > 22%) عند التخارج بعد 5 سنوات.",
    financialDataSnippet: [
      { label: "الأرباح قبل الفوائد والضرائب والإهلاك (EBITDA)", value: "25 مليون ريال" },
      { label: "قيمة الاستحواذ الإجمالية (EV)", value: "200 مليون ريال (8.0x)" },
      { label: "حجم الدين المصرفي المستهدف", value: "120 مليون ريال (4.8x EBITDA)" },
      { label: "معدل الفائدة على القرض", value: "SAIBOR + 3.5%" }
    ],
    problemStatement: "تظهر النمذجة الأولية أن الارتفاع الأخير في أسعار الفائدة يضغط على التدفقات النقدية الحرة المتاحة لسداد الدين (Cash Flow Available for Debt Service - CFADS)، ويجعل نسبة تغطية الفائدة حرجة في السنتين الأولى والثانية.",
    guidingQuestions: [
      "كيف تبني نموذج الـ LBO ثلاثي السيناريوهات لتحديد القدرة القصوى لتحمل الدين (Debt Capacity)؟",
      "ما هي أدوات التخفيف من مخاطر الفائدة وهيكلة الديون (مثل Mezzanine Debt أو Vendor Financing)؟",
      "كيف تفكك محركات العائد المستهدف (IRR Drivers: Debt Paydown, EBITDA Growth, Multiple Expansion)؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "مخاطر الإفراط في الرافعة المالية والتعثر في خدمة الدين (Over-leverage Risk).",
      "تقلبات أسعار الفائدة وهبوط القدرة على سداد أصل القرض.",
      "عدم تحقق افتراضات نمو الأرباح والتآزر التشغيلي."
    ],
    modelSolution: {
      diagnosis: "هيكل التمويل المقترح شديد الحساسية للفائدة ويتطلب خفض نسبة الدين المصرفي الفوري لحماية المشروع من التعثر.",
      recommendedActions: [
        "تعديل هيكل التمويل: تخفيض الدين المصرفي إلى 3.5x EBITDA (87.5 مليون ريال)، وإدخال تمويل بائع مؤجل (Vendor Note) بقيمة 20 مليون ريال بفائدة مرسملة (PIK Interest)، وزيادة حصة حقوق الملكية.",
        "التحوط من تقلبات الفائدة عبر شراء عقود خيارات سقف الفائدة (Interest Rate Cap) لـ 70% من الدين المصرفي.",
        "وضع خطة تحسين تشغيلي تستهدف رفع الـ EBITDA بنسبة 40% خلال 3 سنوات عبر توحيد المشتريات وأتمتة المواعيد.",
        "تحقيق عائد مستهدف للمستثمرين (IRR = 23.4%) عند التخارج بمضاعف خروج متحفظ (7.5x EBITDA)."
      ],
      boardOrExecutiveTakeaway: "الرافعة المالية الذكية تصنع ثروات استثنائية، لكن الرافعة العمياء تقود الصفقات الواعدة إلى الإفلاس."
    }
  },
  {
    id: "case-fpa-04",
    track: "financial_analysis",
    level: "manager",
    titleAr: "استراتيجية التسعير وترشيد التكاليف في بيئة تضخمية متسارعة",
    titleEn: "Inflationary Pricing Strategy & Product Line Rationalization",
    industry: "الأغذية والمشروبات والتصنيع السريع (FMCG)",
    brief: "ارتفعت تكاليف المواد الخام المستوردة وأسعار الشحن البحري بنسبة 28% خلال 9 أشهر، وتواجه الشركة تآكلاً حاداً في هامش الربح التشغيلي لـ 50 صنفاً تنتجها، مع تردد الإدارة في رفع الأسعار خوفاً من فقدان الحصة السوقية لصالح المنافسين.",
    financialDataSnippet: [
      { label: "إجمالي المبيعات السنوية", value: "150 مليون ريال" },
      { label: "ارتفاع تكلفة البضاعة المباعة (COGS)", value: "+28.4%" },
      { label: "تراجع هامش الربح الإجمالي", value: "من 35% إلى 21%" },
      { label: "أصناف تحقق هامش مساهمة سالب", value: "14 صنفاً من أصل 50" }
    ],
    problemStatement: "تظهر التحليلات أن 20% من المنتجات تولد 85% من الأرباح، بينما تستهلك المنتجات الخاسرة 40% من الطاقة الاستيعابية للمصانع ورأس المال العامل، وتعارض إدارة المبيعات إيقاف أي صنف بحجة الحفاظ على تنوع الرفوف.",
    guidingQuestions: [
      "كيف تطبق مصفوفة BCG وتحليل الربحية الرباعي (Product Profitability Matrix) لإعادة هيكلة خطوط الإنتاج؟",
      "كيف تصمم استراتيجية تسعير مرنة قائمة على المرونة السعرية للطلب (Price Elasticity of Demand) والتسعير النفسي/الحجمي؟",
      "ما هي مبادرات هندسة القيمة وترشيد تكاليف التعبئة (Value Engineering & Pack Sizing) للحد من أثر التضخم؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "تآكل الربحية والنزيف المالي في الأصناف الخاسرة (Subsidizing Loss-making SKUs).",
      "تجميد السيولة في مخزون مواد خام بطيئة الحركة.",
      "فقدان القدرة التنافسية بسبب التسعير العشوائي غير المدروس."
    ],
    modelSolution: {
      diagnosis: "استمرار إنتاج أصناف سالبة الهامش بدعوى حجم المبيعات يمثل هدراً استراتيجياً يضغط على سيولة وربحية المصنع.",
      recommendedActions: [
        "إيقاف فوري لـ 8 أصناف سالبة الهامش لا تملك طلباً استراتيجياً وإعادة تسعير 6 أصناف أخرى مع تقليل أحجام العبوات بنسبة 10% (Shrinkflation Strategy).",
        "تطبيق زيادة سعرية مدروسة بنسبة 8-12% على المنتجات القائدة ذات المرونة السعرية المنخفضة (Inelastic Brand Champions).",
        "إعادة التفاوض على عقود التوريد وتطبيق هندسة القيمة في مواد التغليف لتوفير 4.2 مليون ريال سنوياً.",
        "استعادة هامش الربح الإجمالي ليتجاوز 31% خلال 6 أشهر مع تحرير 18 مليون ريال من رأس المال العامل."
      ],
      boardOrExecutiveTakeaway: "الشجاعة في التخلي عن المنتجات غير المجدية هي مفتاح التركيز وحماية ربحية الكيان في أوقات التضخم."
    }
  },

  // -------------------------------------------------------------
  // Track 4: EXECUTIVE C-SUITE & BOARD LEADERSHIP CASES (4 Comprehensive Cases)
  // -------------------------------------------------------------
  {
    id: "case-exec-01",
    track: "executive_leadership",
    level: "executive",
    titleAr: "إدارة أزمة انهيار الحوكمة وتضارب مصالح مجلس الإدارة",
    titleEn: "Corporate Governance Collapse & Board Conflict Crisis",
    industry: "الخدمات المالية والاستثمار",
    brief: "كشف تقرير رقابي طارئ أن ربع استثمارات صندوق الشركة تم توجيهه لشركات تابعة لأعضاء في مجلس الإدارة دون إفصاح مسبق أو تصويت في الجمعية العامة، وواجهت الشركة تهديداً بوقف تداول أسهمها وفرض عقوبات من هيئة السوق المالية.",
    financialDataSnippet: [
      { label: "قيمة الاستثمارات غير المفصح عنها", value: "85 مليون ريال" },
      { label: "نسبة الانخفاض المتوقع في سهم الشركة", value: "-22%" },
      { label: "الغرامات النظامية المحتملة", value: "حتى 15 مليون ريال" },
      { label: "المهلة الممنوحة من الهيئة للتصحيح", value: "30 يوماً فقط" }
    ],
    problemStatement: "تطالب الهيئة التنظيمية بإعادة تشكيل لجنة المراجعة وإلغاء التعاملات واسترداد الأموال فوراً، بينما يحاول بعض أعضاء المجلس النافذين التقليل من شأن المخالفة واعتبارها خطأً إجرائياً بسيطاً.",
    guidingQuestions: [
      "بصفتك عضواً قيادياً مستقلاً، كيف تقود اجتماع المجلس الطارئ لفرض الامتثال وحماية الشركة من الشطب؟",
      "ما هي الإجراءات القانونية والحوكمية لاسترداد الأموال واستعادة ثقة السوق والمستثمرين؟",
      "كيف تعيد هيكلة مصفوفة الصلاحيات ولجان المجلس لمنع تكرار التجاوزات؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "مخاطر خرق نظام الشركات ولائحة حوكمة الشركات (CMA Violations).",
      "مخاطر المسؤولية المدنية والجزائية لأعضاء المجلس (Board Liability).",
      "خطر فقدان ترخيص الاستثمار وتدهور السمعة المؤسسية."
    ],
    modelSolution: {
      diagnosis: "فشل جسيم في منظومة الحوكمة والرقابة الوقائية وتجاوز سافر لقواعد الإفصاح والتعامل مع الأطراف ذات العلاقة.",
      recommendedActions: [
        "تشكيل لجنة تحقيق مستقلة برئاسة عضو مستقل والاستعانة بمكتب استشاري قانوني خارجي لفحص كامل الصفقات.",
        "عقد جمعية عامة غير عادية للمساهمين للإفصاح الشفاف عن كافة الوقائع والإجراءات التصحيحية المتخذة.",
        "استرداد كافة العوائد والأموال غير المشروعة وإلغاء العقود المخالفة فوراً بالتعاون مع الجهات القضائية والتنظيمية.",
        "إعادة هيكلة لجنة المراجعة ومصفوفة الصلاحيات (Delegation of Authority) وربط الموافقات الكبرى بموافقة كتابية من الأعضاء المستقلين."
      ],
      boardOrExecutiveTakeaway: "الحوكمة الحقيقية تظهر وقت الأزمات؛ والشفافية التامة والتصحيح الشجاع هما الطريق الوحيد لحماية المنشأة ومصالح المساهمين."
    }
  },
  {
    id: "case-exec-02",
    track: "executive_leadership",
    level: "executive",
    titleAr: "تحقيق البلاغات السرية (Whistleblower) في شبهة فساد القيادة التنفيذية",
    titleEn: "C-Suite Whistleblower Bribery & Retaliation Investigation",
    industry: "الاتصالات والتطوير التقني",
    brief: "وصل بلاغ سري عبر خط البلاغات الآمن (Whistleblowing Hotline) مدعوماً بتسجيلات ووثائق يتهم الرئيس التنفيذي للعمليات (COO) ومدير العقود بتلقي عمولات غير مشروعة (Kickbacks) لتمرير عقود مراكز بيانات بقيمة 90 مليون ريال، مع وجود تهديدات مبطنة بفصل الموظف المبلغ.",
    financialDataSnippet: [
      { label: "قيمة العقود محل الشبهة", value: "90 مليون ريال" },
      { label: "قيمة العمولات المشبوهة المزعومة", value: "4.5 مليون ريال" },
      { label: "عدد البلاغات المماثلة السابقة المغلقة", value: "بلاغان تم حفظهما" },
      { label: "المنصب الإداري للمشتبه به الرئيسي", value: "رئيس العمليات التنفيذي (COO)" }
    ],
    problemStatement: "يمتلك الـ COO نفوذاً واسعاً وعلاقات قوية مع بعض أعضاء مجلس الإدارة، وحاول التدخل لمعرفة هوية المبلّغ والضغط على مدير الامتثال لإغلاق التحقيق داخلياً.",
    guidingQuestions: [
      "بصفتك رئيساً للجنة المراجعة أو CAE، كيف تضمن الحماية الكاملة للمبلّغ وسرية التحقيق وفق المعايير الدولية والأنظمة؟",
      "ما هي البروتوكولات المهنية لتشكيل فريق تحقيق جنائي خارجي مستقل (Special Forensic Investigation)؟",
      "كيف تتصرف إذا حاول بعض أعضاء المجلس ممارسة ضغوط لتسوية القضية سراً وتجنب الإفصاح العام؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "مخاطر الرشوة والفساد المؤسسي (Anti-Bribery & Corruption Violations).",
      "خرق قوانين حماية المبلغين والمسؤولية القانونية عن الانتقام (Whistleblower Retaliation).",
      "تدمير الثقافة المؤسسية والنزاهة الإدارية (Tone at the Top Breakdown)."
    ],
    modelSolution: {
      diagnosis: "شبهة فساد قيادي جسيم مع محاولة استغلال النفوذ لتعطيل العدالة وخرق صريح لسياسة حماية المبلغين.",
      recommendedActions: [
        "إصدار قرار فوري من لجنة المراجعة بمنح المبلّغ حماية رسمية كاملة ونقل ملف التحقيق خارج الشبكة الإلكترونية المعتادة للشركة.",
        "تعيين مكتب محاماة وتحقيق جنائي رقمي دولي مستقل لجمع الأدلة والتحفظ على الخوادم والبريد الإلكتروني للـ COO فوراً.",
        "إيقاف الـ COO ومدير العقود عن العمل مؤقتاً لحين انتهاء التحقيق لمنع العبث بالأدلة أو التأثير على الشهود.",
        "عرض النتائج النهائية بشفافية على كامل مجلس الإدارة واتخاذ الإجراءات التأديبية والقانونية وفسخ العقود وإحالة المتورطين للجهات المختصة."
      ],
      boardOrExecutiveTakeaway: "حماية المبلّغ وسرعة محاسبة كبار المسؤولين هي الاختبار الحقيقي لنزاهة القيادة وثقافة القمة (Tone at the Top)."
    }
  },
  {
    id: "case-exec-03",
    track: "executive_leadership",
    level: "manager",
    titleAr: "خطة تحول وإنقاذ شركة تابعة متعثرة في 90 يوماً (Turnaround Strategy)",
    titleEn: "Distressed Subsidiary 90-Day Turnaround & Restructuring Strategy",
    industry: "الصناعات التحويلية واللوجستية",
    brief: "تم تكليفك كمدير عام تنفيذي لإنقاذ شركة تابعة تخسر 2.5 مليون ريال شهرياً، وتعاني من تراجع المبيعات بنسبة 30%، وتذمر العمالة وتكرار الإضرابات، مع نفاد الدعم المالي من الشركة الأم بعد 90 يوماً.",
    financialDataSnippet: [
      { label: "الخسائر التشغيلية الشهرية", value: "-2.5 مليون ريال" },
      { label: "المهلة الممنوحة من الشركة الأم", value: "90 يوماً فقط" },
      { label: "نسبة توقف خطوط الإنتاج للأعطال", value: "24% من ساعات العمل" },
      { label: "الديون التجارية المتأخرة للموردين", value: "18 مليون ريال" }
    ],
    problemStatement: "تطالب الشركة الأم إما بتحقيق نقطة التعادل المالي (Break-even) أو تصفية الشركة وشطب 60 مليون ريال من الاستثمارات وتسريح 250 موظفاً.",
    guidingQuestions: [
      "كيف تصيغ مصفوفة أولويات خطة الـ 90 يوماً للإنقاذ (Weeks 1-4: Cash & Stop Bleeding, Weeks 5-8: Ops & Quick Wins, Weeks 9-12: Growth)?",
      "كيف تتفاوض مع العمالة والموردين لاستعادة الثقة والانضباط الإنتاجي؟",
      "ما هي القرارات الصعبة وغير الشعبية التي يجب اتخاذها فوراً لخفض التكاليف الثابتة؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر التصفية الإجبارية وشطب الاستثمارات وتكبد مصاريف إنهاء خدمات ضخمة.",
      "تدهور الروح المعنوية وتراجع الإنتاجية واضطراب سلاسل التوريد.",
      "فشل إدارة السيولة اليومية والتعثر في سداد الموردين الحرجين."
    ],
    modelSolution: {
      diagnosis: "شلل إداري وتشغيلي ناتج عن غياب القيادة الميدانية وسوء إدارة التدفقات النقدية وهدر التكاليف الثابتة.",
      recommendedActions: [
        "الشهر الأول (وقف النزيف): تفعيل إدارة النقد المركزية اليومية، إعادة التفاوض مع الموردين الرئيسيين، وإلغاء كافة المصاريف غير الإنتاجية لتوفير 1.2 مليون ريال شهرياً.",
        "الشهر الثاني (إصلاح التشغيل): صيانة وقائية عاجلة للمعدات لخفض الأعطال من 24% إلى 5%، وربط حوافز العمال بمعدلات الإنتاج السليم دون هدر.",
        "الشهر الثالث (إعادة التموضع): التركيز على المنتجات الـ 3 الأعلى ربحية واستعادة العملاء المفقودين بضمانات جودة وتسليم صارمة.",
        "الوصول لنقطة التعادل المالي في اليوم الـ 82 وتحقيق أرباح تشغيلية متواضعة في الشهر الرابع مما ألغى قرار التصفية."
      ],
      boardOrExecutiveTakeaway: "القيادة الحازمة الحاضرة في الميدان قادرة على تحويل المنشآت المتعثرة إلى قصص نجاح ملهمة في أصعب الظروف."
    }
  },
  {
    id: "case-exec-04",
    track: "executive_leadership",
    level: "executive",
    titleAr: "إدارة نزاع الاستحواذ العدائي وحماية مصالح المساهمين (Hostile Takeover Defense)",
    titleEn: "Hostile Takeover Defense & Proxy Battle Governance",
    industry: "الرعاية الصحية والصناعات الدوائية",
    brief: "قدمت مجموعة استثمارية منافسة عرض استحواذ عدائي لشراء 51% من أسهم الشركة بسعر يقل بـ 25% عن القيمة العادلة المقدرة لخطوط الإنتاج والأصول غير الملموسة، مستغلة هبوطاً مؤقتاً في سعر السهم في السوق المالية.",
    financialDataSnippet: [
      { label: "القيمة السوقية الحالية للشركة", value: "450 مليون ريال" },
      { label: "سعر العرض المقدم من المنافس", value: "22 ريال / سهم" },
      { label: "القيمة العادلة المقدرة للسهم (DCF)", value: "31 ريال / سهم (+41%)" },
      { label: "نسبة الملكية التي جمعها المهاجم بالخفاء", value: "14.8% من الأسهم" }
    ],
    problemStatement: "يحاول المستحوذ حشد أصوات صغار المساهمين في الجمعية العامة للتصويت على عزل مجلس الإدارة وتمرير الصفقة المجحفة، بينما يحتاج المجلس إلى استراتيجية دفاعية قانونية ومالية تحمي القيمة الحقيقية للمنشأة.",
    guidingQuestions: [
      "بصفتك عضواً قيادياً في المجلس، ما هي آليات الدفاع المالي والقانوني المتاحة (مثل البحث عن White Knight أو خطة حقوق المساهمين)؟",
      "كيف تدير حملة التواصل الاستراتيجي مع المساهمين والمحللين الماليين لتوضيح القيمة الحقيقية للسهم؟",
      "كيف تضمن التزام أعضاء المجلس بواجبات الأمانة والولاء (Fiduciary Duties) وعدم التمترس غير القانوني لحماية مناصبهم الشخصية؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر الاستيلاء على أصول الشركة بأقل من قيمتها العادلة وتجريدها من قيمتها التنافسية.",
      "مخاطر النزاعات القضائية مع المساهمين وهيئة السوق المالية.",
      "تشتيت تركيز الإدارة التنفيذية عن العمليات التشغيلية الأساسية."
    ],
    modelSolution: {
      diagnosis: "محاولة استغلال انخفاض سعر السهم المؤقت للاستحواذ القسري وتجريد المساهمين من علاوة السيطرة الحقيقية (Control Premium).",
      recommendedActions: [
        "تعيين مستشار مالي وقانوني مستقل لإعداد دراسة تقييم عادلة (Fairness Opinion) تثبت أن العرض يبخس قيمة الشركة بـ 41%.",
        "إطلاق حملة علاقات مستثمرين شفافة للتواصل مع الصناديق والمساهمين المؤسسيين لشرح آفاق النمو ومشاريع التوسع القادمة.",
        "التفاوض مع مستثمر استراتيجي حليف (White Knight) لشراء حصة أقلية بعلاوة سعرية عادلة تدعم الإدارة الحالية.",
        "رفض الجمعية العامة للعرض بأغلبية 68%، وارتفاع سعر السهم في السوق ليتجاوز 29 ريالاً بعد إعلان نتائج المشاريع الجديدة."
      ],
      boardOrExecutiveTakeaway: "واجب مجلس الإدارة هو تعظيم وحماية ثروة المساهمين، والتصدي الشجاع لأي صفقات مجحفة بحكمة وهدوء."
    }
  },

  // -------------------------------------------------------------
  // Track 5: CYBERSECURITY CASE STUDIES
  // -------------------------------------------------------------
  {
    id: "case-cyber-01",
    track: "cybersecurity",
    level: "manager",
    titleAr: "هجوم الفدية المشفر واختراق سلاسل الإمداد السحابية",
    titleEn: "Cloud Supply Chain Ransomware Breach & Crisis Containment",
    industry: "الخدمات المالية والتكنولوجيا المالية (FinTech)",
    brief: "تعرضت منصة مدفوعات إلكترونية لهجوم فدية متزامن بدأ من خلال اختراق حساب مطور في شركة استشارات برمجية خارجية متعاقدة، حيث نجح المهاجمون في تشفير 14 خادماً فرعياً وطلب فدية بقيمة 5 ملايين دولار بالعملات المشفرة مع تهديد بنشر الشيفرة المصدرية.",
    financialDataSnippet: [
      { label: "المعاملات المالية اليومية المعرضة للتوقف", value: "45 مليون ريال" },
      { label: "حجم الفدية المطلوبة", value: "18.75 مليون ريال ($5M)" },
      { label: "المهلة المحددة من المهاجمين", value: "24 ساعة قبل نشر البيانات" },
      { label: "الخوادم المشفرة المصابة", value: "14 خادم تطوير واختبار" }
    ],
    problemStatement: "تطالب بعض القيادات بالتفاوض السري لدفع الفدية لإنقاذ سمعة الشركة، بينما تحظر سياسة الأمن السيبراني وضوابط البنك المركزي SAMA والهيئة الوطنية NCA دفع أي فدية وتلزم بالإبلاغ الفوري واستعادة الأنظمة من النسخ الاحتياطية المعزولة.",
    guidingQuestions: [
      "بصفتك مدير الأمن السيبراني، كيف تدير بروتوكول العزل الشبكي الفوري (Network Isolation) لحماية البيئة الإنتاجية الحية؟",
      "ما هي الإجراءات القانونية والرقابية لإشعار الهيئة الوطنية للأمن السيبراني NCA والبنك المركزي في الوقت النظامي؟",
      "كيف تؤمن خطة التعافي من النسخ الاحتياطية المعزولة (Immutable Backups) والتحقق من عدم وجود برمجيات خبيثة كامنة؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر توقف العمليات المالية الحية وتكبد خسائر فادحة وعقوبات سحب التراخيص من SAMA.",
      "تسريب الشيفرة المصدرية وبيانات العملاء ومخالفة نظام حماية البيانات الشخصية PDPL.",
      "مخاطر سلاسل الإمداد للأطراف الثالثة وغياب الرقابة الصارمة على وصول المطورين الخارجيين."
    ],
    modelSolution: {
      diagnosis: "اختراق عبر سلسلة الإمداد التقنية نتيجة منح وصول دائم (Persistent Access) لمطور خارجي دون مصادقة متعددة العوامل ودون مراقبة جلسات PAM.",
      recommendedActions: [
        "تفعيل خطة الاستجابة لحوادث الأمن السيبراني (CSIRP) فوراً وعزل كامل بيئة التطوير عن شبكة الإنتاج وتجميد حسابات المطورين الخارجيين.",
        "تقديم إشعار رسمي عاجل للهيئة الوطنية للأمن السيبراني NCA والبنك المركزي SAMA خلال ساعتين من تأكيد الحادث مع جدول زمني للتعافي.",
        "إجراء فحص جنائي رقمي (Forensic Analysis) لمسارات الهجوم واستعادة البيئة من النسخ الاحتياطية المعزولة والمشفرة (Air-Gapped) بعد تطهيرها.",
        "تطبيق معمارية Zero Trust مع فرض حلول PAM وإلغاء أي وصول مباشر للموردين بدون جلسات مؤقتة ومسجلة (Just-in-Time Access)."
      ],
      boardOrExecutiveTakeaway: "لا يُدفع فلس واحد للمجرمين؛ الحصانة الحقيقية تُبنى بالنسخ الاحتياطية المعزولة والشفافية الرقابية الصارمة."
    }
  },
  {
    id: "case-cyber-02",
    track: "cybersecurity",
    level: "senior",
    titleAr: "تسريب بيانات العملاء واستغلال ثغرة واجهات البرمجة (API BOLA Breach)",
    titleEn: "Customer PII API Broken Object Level Authorization (BOLA) Exfiltration",
    industry: "التأمين الصحي والخدمات الرقمية",
    brief: "خلال مراقبة حركة البيانات الخارجية، رصد فريق مراقبة التهديدات استخراج 1.2 مليون سجل طبي للمشتركين خلال 72 ساعة عبر استغلال ثغرة تخويل مستوى الكائن (BOLA / IDOR) في تطبيق الجوال المحدث مؤخراً.",
    financialDataSnippet: [
      { label: "سجلات المشتركين المسربة", value: "1.2 مليون سجل طبي وشخصي" },
      { label: "الغرامات المحتملة لنظام PDPL", value: "تصل إلى 10 ملايين ريال" },
      { label: "حجم طلبات الـ API المشبوهة", value: "480 طلب في الدقيقة" },
      { label: "عنوان IP المستخدم في السحب", value: "شبكة وكيلة موزعة (Tor/Proxy)" }
    ],
    problemStatement: "قام فريق تطوير التطبيق بنشر التحديث الجديد مباشرة دون إجراء اختبار اختراق للتطبيقات (Dynamic Application Security Testing - DAST) ودون إخطار فريق الأمن السيبراني، مما تسبب في ثغرة أمنية مكشوفة للعامة.",
    guidingQuestions: [
      "كيف توقف فوراً استنزاف البيانات عبر الـ API دون إيقاف خدمة التطبيق لبقية المستخدمين المصرح لهم؟",
      "ما هي خطوات التحقيق الجنائي لتحديد النطاق الفعلي للسجلات التي تم تحميلها وتوثيق الأدلة الرقمية؟",
      "كيف تعيد تصميم بوابة واجهات البرمجة (API Gateway) وضوابط تحديد معدل الطلبات (Rate Limiting)؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "تسريب بيانات صحية وشخصية حساسة ومخالفة جسيمة لنظام حماية البيانات الشخصية PDPL وضوابط NCA.",
      "فشل الرقابة على دورة حياة تطوير البرمجيات الآمنة (DevSecOps SDLC).",
      "تضرر السمعة المؤسسية وفقدان ثقة العملاء والشركات المتعاقدة للتأمين."
    ],
    modelSolution: {
      diagnosis: "غياب التحقق من تخويل الوصول في واجهة البرمجة (BOLA - OWASP API #1) مع غياب ضوابط Rate Limiting والفحص الأمني التلقائي في خط النشر CI/CD.",
      recommendedActions: [
        "نشر تصحيح أمني طارئ (Hotfix) يفرض التحقق من مطابقة معرف المستخدم (User ID) مع رمز الجلسة (JWT Token) على بوابة API Gateway.",
        "تفعيل جدار حماية تطبيقات الويب (WAF) وتطبيق قيود Rate Limiting صارمة لمنع تكرار طلبات الاستعلام المتتالية وحظر عناوين الـ IP المشبوهة.",
        "حصر كافة السجلات المسربة وإشعار الهيئة السعودية للبيانات والذكاء الاصطناعي (SDAIA) والعملاء المتأثرين وفق متطلبات نظام PDPL.",
        "إلزام فريق التطوير بدمج أدوات SAST/DAST وفحص أمان واجهات البرمجة في مسار النشر الآلي بحيث يُمنع أي نشر دون موافقة أمنية رقمية."
      ],
      boardOrExecutiveTakeaway: "السرعة في إطلاق الميزات البرمجية دون ضوابط أمنية هي أقصر الطرق لتدمير السمعة والامتثال."
    }
  },

  // -------------------------------------------------------------
  // Track 6: GOVERNANCE, RISK & COMPLIANCE (GRC) CASES
  // -------------------------------------------------------------
  {
    id: "case-grc-01",
    track: "governance_grc",
    level: "executive",
    titleAr: "شبهة تضارب المصالح وتجاوزات ترخيص الجمعية العامة (Undisclosed CMA RPT Breach)",
    titleEn: "Undisclosed Related Party Transactions & CMA Governance Inquiry",
    industry: "الشركات القابضة والاستثمارية المدرجة",
    brief: "تلقت الشركة استفساراً رسمياً عاجلاً من هيئة السوق المالية (CMA) بشأن تعاملات تجارية وتأجير عقارات بقيمة 32 مليون ريال تم إبرامها مع شركة تابعة لرئيس مجلس الإدارة دون الحصول على ترخيص سنوي مسبق من الجمعية العامة ودون إفصاح كافٍ في التقرير السنوي للمجلس.",
    financialDataSnippet: [
      { label: "قيمة التعاملات غير المرخصة مع الطرف ذي العلاقة", value: "32.4 مليون ريال" },
      { label: "المدة الزمنية للتعاقد دون ترخيص", value: "سنتان ماليتان" },
      { label: "العقوبات والغرامات المحتملة من CMA", value: "إلزام بالاسترداد + غرامات نظامية" },
      { label: "نسبة ملكية رئيس المجلس في الشركة المؤجرة", value: "65% ملكية مباشرة" }
    ],
    problemStatement: "يدعي رئيس المجلس أن الأسعار كانت أقل من أسعار السوق وأن المعاملة كانت لمصلحة الشركة، بينما تنص المادتان 71 و 72 من نظام الشركات على أن أي مصلحة مباشرة أو غير مباشرة تتطلب ترخيصاً مسبقاً من الجمعية العامة مع بطلان العقد ومطالبة المسؤولين بالتعويض عند المخالفة.",
    guidingQuestions: [
      "بصفتك رئيس قطاع الحوكمة والالتزام، كيف تدير الرد الرسمي على استفسار هيئة السوق المالية CMA وتوثيق الحقائق بحيادية؟",
      "ما هي الإجراءات القانونية لتصحيح وضع التعاقد وعرضه على أقرب جمعية عامة عادية مع استبعاد تصويت الطرف المعني؟",
      "كيف تصمم سجلاً إلكترونياً مركزياً لإفصاحات الأطراف ذات العلاقة (RPT Register) يمنع تمرير أي مدفوعات دون ربطها بموافقة الجمعية؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "مخالفة صريحة لنظام الشركات ولائحة حوكمة الشركات الصادرة عن هيئة السوق المالية.",
      "مخاطر بطلان العقود ومطالبة أعضاء مجلس الإدارة بالمسؤولية التضامنية عن الأضرار.",
      "تراجع تقييم حوكمة الشركة وهبوط ثقة المستثمرين المؤسسيين والصناديق."
    ],
    modelSolution: {
      diagnosis: "فشل حوكمي في تتبع إفصاحات أعضاء المجلس وتجاوز اختصاصات الجمعية العامة نتيجة غياب آلية رقابية آلية تربط سجل الموردين بسجل كبار الملاك.",
      recommendedActions: [
        "تشكيل لجنة تقصي حقائق مستقلة بإشراف لجنة المراجعة والاستعانة بمقيم عقاري مستقل لفحص عدالة الأسعار وتحديد أي أضرار مالية لحقت بالشركة.",
        "إعداد رد رسمي شفاف لهيئة السوق المالية CMA يوضح خطة التصحيح الشاملة والجدول الزمني لعرض المعاملة على الجمعية العامة.",
        "الدعوة لعقد جمعية عامة عادية للتصويت على المعاملات مع استبعاد أسهم رئيس المجلس وأقاربه من التصويت التزاماً بالنظام.",
        "تحديث ميثاق الحوكمة وأتمتة مصفوفة الصلاحيات (DoA) في نظام ERP لمنع إصدار أي أمر شراء أو صرف مالي لأي طرف ذي علاقة دون إرفاق قرار الجمعية العامة المرخص."
      ],
      boardOrExecutiveTakeaway: "الشفافية والترخيص النظامي ليسا خياراً إدارياً؛ لا حصانة لأحد أمام نصوص نظام الشركات وقواعد حوكمة السوق."
    }
  },
  {
    id: "case-grc-02",
    track: "governance_grc",
    level: "senior",
    titleAr: "مخالفة نقل البيانات الشخصية الحساسة خارج المملكة (Cross-Border PDPL Enforcement)",
    titleEn: "Unauthorized Cross-Border Sensitive Data Transfer & SDAIA Inquiry",
    industry: "الرعاية الصحية والمستشفيات الرقمية",
    brief: "خلال تدقيق الامتثال لنظام حماية البيانات الشخصية (PDPL)، اكتشف أخصائي الحوكمة أن إدارة التسويق والتحليلات قامت بربط قاعدة بيانات المرضى (تشمل أسماء وأرقام هوية وسجلات تشخيص لأكثر من 400 ألف مريض) مع أداة ذكاء اصطناعي تسويقية تستضيف البيانات في خوادم سحابية خارج المملكة دون الحصول على موافقة صريحة ودون إشعار الجهة المختصة (سدايا).",
    financialDataSnippet: [
      { label: "سجلات المرضى المنقولة خارج المملكة", value: "410,000 سجل صحي حساس" },
      { label: "الغرامات المالية المنصوص عليها في PDPL", value: "تصل إلى 5 ملايين ريال مع السجن في الحالات الجسيمة" },
      { label: "مدة نقل البيانات النشط عبر السحابة", value: "5 أشهر متواصلة" },
      { label: "حجم التعويضات المدنية المحتملة للمرضى", value: "مطالبات قضائية جماعية" }
    ],
    problemStatement: "تطالب إدارة التسويق بإبقاء الربط نظراً لزيادة المبيعات بنسبة 25% بفضل تحليلات الذكاء الاصطناعي، بينما يحظر نظام PDPL نقل البيانات الصحية الحساسة خارج المملكة إلا بشروط استثنائية شديدة الصرامة مع وجود مستوى حماية مماثل وموافقة الجهة التنظيمية.",
    guidingQuestions: [
      "ما هي الإجراءات الفورية لوقف تدفق البيانات واسترداد أو إتلاف السجلات المنقولة للخوادم الخارجية؟",
      "كيف تعد تقييم أثر حماية البيانات (DPIA) لتحديد حجم الانتهاك وتوثيق الإجراءات التصحيحية لتقديمها لسدايا؟",
      "كيف تبني سياسة وإجراءات حوكمة نقل البيانات عبر الحدود وإلزام الموردين بالشروط التعاقدية القياسية؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "مخالفة جسيمة لنظام حماية البيانات الشخصية واللوائح التنفيذية لنقل البيانات الصادرة عن سدايا.",
      "مخاطر فرض عقوبات جنائية ومالية وإيقاف ترخيص المنصة الرقمية للمستشفى.",
      "انهيار الثقة وسرية الملفات الطبية للمرضى وتعريض المنشأة لدعاوى تعويض ضخمة."
    ],
    modelSolution: {
      diagnosis: "غياب الرقابة المركزية لحوكمة البيانات وتجاوز إدارة التسويق لسياسات الخصوصية واستخدام أدوات طرف ثالث دون فحص قانوني وتقني مسبق.",
      recommendedActions: [
        "فصل وتجميد الاتصال الشبكي مع منصة التسويق السحابية فوراً ومطالبة المزود بشهادة إتلاف ومحو بيانات رقمية موثقة (Data Sanitization Certificate).",
        "إجراء تقييم شامل لأثر حماية البيانات (DPIA) وفحص السجلات للتأكد من عدم حدوث تسريب للعامة، وإشعار مكتب إدارة البيانات الوطنية (NDMO) وسدايا بالحادث وخطة المعالجة.",
        "التعاقد مع مزود خدمة ذكاء اصطناعي محلي معتمد يستضيف البيانات حصرياً داخل مراكز بيانات داخل المملكة متوافقة مع ضوابط الحوسبة السحابية.",
        "إطلاق برنامج تدريبي إلزامي لكافة موظفي التسويق وتطبيق نظام فحص آلي يمنع استخراج أو تصدير قواعد البيانات دون موافقة مسؤول حماية البيانات (DPO)."
      ],
      boardOrExecutiveTakeaway: "بيانات المواطنين والمقيمين وسيادتها خط أحمر؛ لا مكاسب تسويقية تبرر التهاون في نظام حماية البيانات الشخصية."
    }
  },

  // -------------------------------------------------------------
  // Track 7: IT AUDIT & TECH SYSTEMS CASES
  // -------------------------------------------------------------
  {
    id: "case-ita-01",
    track: "it_audit",
    level: "manager",
    titleAr: "اختراق صلاحيات المستخدم المميز وتجاوز فصل المهام في نظام ERP",
    titleEn: "ERP Privileged Access Backdoor & Automated Segregation of Duties Fraud",
    industry: "الاتصالات والتقنية المالية",
    brief: "خلال مراجعة الضوابط العامة للتقنية (ITGC) لنظام SAP ERP المركزي، اكتشف مراجع تقنية المعلومات أن مسؤول قاعدة البيانات (DBA) ومدير التطوير لديهما صلاحيات وصول مميزة (SAP_ALL) غير مقيدة في البيئة الإنتاجية الحية، مما مكنهم من تعديل جداول أوامر الشراء والتحويلات البنكية مباشرة على مستوى قاعدة البيانات دون ترك مسار تدقيق في واجهة التطبيق.",
    financialDataSnippet: [
      { label: "المبالغ المحولة المشتبه بها في الحسابات الوسيطة", value: "8.6 مليون ريال" },
      { label: "عدد المستخدمين الحاصلين على صلاحيات SAP_ALL", value: "11 مستخدماً (المعيار: 0 في الإنتاج)" },
      { label: "فترة غياب تفعيل سجلات التدقيق (Audit Logging)", value: "تعطيل السجلات لمدة 45 يوماً" },
      { label: "فواتير معدلة مباشرة على مستوى قاعدة البيانات", value: "34 فاتورة مشبوهة" }
    ],
    problemStatement: "تدعي إدارة تقنية المعلومات أن الصلاحيات المميزة كانت ضرورية لحل المشاكل التقنية الطارئة بسرعة (Emergency Fixes)، ولكن الفحص أثبت إنشاء حسابات موردين وهمية وتمرير دفعات تم التلاعب بها دون وجود طلب تغيير معتمد (Change Request).",
    guidingQuestions: [
      "كيف تصمم وتنفذ فحصاً جنائياً رقمياً لقواعد البيانات (Database Forensic Audit) لاستخراج السجلات المحذوفة والمعدلة؟",
      "ما هي الضوابط الفنية لإلغاء الصلاحيات المميزة الدائمة وتفعيل نظام الوصول الطارئ المؤقت (Firefighter / PAM ID)؟",
      "كيف تبني مصفوفة فصل مهام آلية (Automated SoD Matrix) في نظام ERP لمنع الجمع بين الصلاحيات المتعارضة؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "احتيال مالي واختلاس أموال نتيجة انهيار ضوابط الفصل بين مهام المطورين ومشغلي الأنظمة المالية.",
      "فشل جسيم في الضوابط العامة لتقنية المعلومات (ITGC Failure) مما يستوجب إبداء رأي سلبي حول الرقابة الداخلية (Material Weakness).",
      "تزوير البيانات المالية وتضليل القوائم المالية المدققة."
    ],
    modelSolution: {
      diagnosis: "غياب تام لضوابط إدارة الوصول المميز (PAM) وفصل المهام، مع تمكين المطورين ومسؤولي قواعد البيانات من النفاذ المباشر لبيئة الإنتاج دون رقابة مستقلة.",
      recommendedActions: [
        "سحب كافة صلاحيات SAP_ALL و Root Access فوراً من كافة المطورين ومسؤولي قواعد البيانات في البيئة الإنتاجية، وحصر الصلاحيات الطارئة عبر نظام Firefighter ID بطلب معتمد ووقت محدد لا يتجاوز ساعتين.",
        "تفعيل سجلات تدقيق قواعد البيانات (Database Activity Monitoring - DAM) وتشفيرها ونقلها تلقائياً إلى نظام SIEM معزول لا يملك الـ DBA صلاحية تعديله.",
        "إجراء مطابقة مالية شاملة بين سجلات قاعدة البيانات وسجلات كشوف الحسابات البنكية لحصر إجمالي الأموال المختلسة وإحالة المتورطين للتحقيق الجنائي.",
        "تطبيق أداة آلية لمراقبة فصل المهام (SAP GRC Access Control) تفحص تضارب الصلاحيات لحظياً قبل منح أي مستخدم أدواراً جديدة."
      ],
      boardOrExecutiveTakeaway: "الوصول المميز المفتوح للأنظمة المالية هو المفتاح الذهبي الذي ينسف كافة طبقات الرقابة الداخلية."
    }
  },
  {
    id: "case-ita-02",
    track: "it_audit",
    level: "senior",
    titleAr: "تعثر وتجاوزات أمن السحابة في مشروع الترحيل المركزي (Cloud Migration ITGC Failure)",
    titleEn: "Multi-Cloud Migration Misconfiguration & Disaster Recovery Failure Audit",
    industry: "الخدمات المصرفية والاستثمارية",
    brief: "قامت شركة وساطة مالية بترحيل منصة التداول المركزي من مراكز البيانات المحلية إلى بيئة سحابية هجينة (AWS & Azure). وخلال اختبارات التدقيق، تبين أن حاويات التخزين التي تحتوي على النسخ الاحتياطية لقواعد البيانات كانت مفتوحة للعامة دون تشفير، مع فشل تام في اختبار استعادة البيانات والتعافي من الكوارث (DRP Test).",
    financialDataSnippet: [
      { label: "قيمة التداولات اليومية عبر المنصة", value: "320 مليون ريال" },
      { label: "الوقت الفعلي المستغرق في اختبار DRP", value: "28 ساعة (المستهدف RTO: ساعتان)" },
      { label: "نسبة فقدان البيانات المقدرة (RPO)", value: "بيانات 14 ساعة تداول كاملة" },
      { label: "حاويات التخزين السحابية غير المشفرة", value: "18 حاوية S3/Blob مفتوحة" }
    ],
    problemStatement: "استعجلت إدارة التحول الرقمي إطلاق المنصة لخفض تكاليف الخوادم المحلية، وتجاهلت اختبارات الاسترداد واشتراطات التشفير وإجراءات التدقيق الأمني المستقل، مما عرض أموال وبيانات المتداولين لخطر التوقف والتسريب.",
    guidingQuestions: [
      "ما هي منهجية مراجعة تكوينات السحابة (Cloud Configuration Audit) وفق معايير CIS Benchmarks وضوابط NCA CSCC؟",
      "كيف تصمم برنامج فحص دوري لخطط التعافي من الكوارث السحابية (Cloud DR & Failover Testing)؟",
      "ما هي التوصيات الإلزامية التي تقدمها للجنة المراجعة لضمان سلامة التداول وأمن البنية التحتية؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر توقف منصة التداول وتجاوز حدود RTO/RPO المعتمدة ومخالفة لوائح هيئة السوق المالية الصارمة.",
      "تسريب بيانات المتداولين وحساباتهم الاستثمارية نتيجة الإعدادات الخاطئة للسحابة (Cloud Misconfiguration).",
      "فشل الرقابة على مشاريع ترحيل التقنية وغياب إشراك المراجعة الداخلية في بوابات الجاهزية."
    ],
    modelSolution: {
      diagnosis: "التسرع في الإطلاق دون استيفاء معايير الحراسة السحابية (Cloud Security Guardrails) وفشل تصميم بيئة التعافي المتماثلة في منطقة جغرافية ثانية.",
      recommendedActions: [
        "إغلاق وتشفير كافة حاويات التخزين السحابية فوراً وتفعيل أدوات الفحص التلقائي للتكوينات الخاطئة (Cloud Security Posture Management - CSPM).",
        "إعادة هيكلة وتصميم بيئة التعافي من الكوارث السحابية باستخدام التكرار المتزامن للبيانات (Active-Passive Multi-Region Replication) لتحقيق RTO أقل من ساعتين و RPO يقترب من الصفر.",
        "تنفيذ اختبار محاكاة انقطاع كامل ومفاجئ (Live Disaster Recovery Drill) خلال عطلة نهاية الأسبوع بحضور فريق المراجعة الداخلية وتوثيق النتائج بالدقيقة.",
        "إلزام إدارة التقنية بتقديم شهادات الامتثال لضوابط NCA CSCC-1:2019 لجميع البيئات السحابية قبل إيقاف مراكز البيانات القديمة."
      ],
      boardOrExecutiveTakeaway: "الترحيل السحابي دون اختبارات حقيقية للتعافي والأمن هو مجرد نقل لمخاطر الكوارث إلى بيئة مجهولة."
    }
  },

  // -------------------------------------------------------------
  // Track 8: ENTERPRISE RISK MANAGEMENT (ERM) CASES
  // -------------------------------------------------------------
  {
    id: "case-risk-01",
    track: "risk_management",
    level: "executive",
    titleAr: "اختبار الإجهاد المالي وخرق شهية مخاطر السيولة في الأزمات",
    titleEn: "Macroeconomic Liquidity Shock Stress-Testing & Board Risk Appetite Breach",
    industry: "التطوير العقاري والضيافة الكبرى",
    brief: "تواجه شركة تطوير عقاري كبرى تعمل على مشاريع بقيمة 8 مليارات ريال ارتفاعاً مفاجئاً في أسعار الفائدة وتأخيراً في مبيعات الوحدات على الخارطة بنسبة 40%، مما تسبب في خرق خطة التدفقات النقدية وهبوط مؤشر تغطية السيولة (Liquidity Coverage Ratio) إلى 85%، متجاوزاً الحد الأدنى لشهية المخاطر المعتمد من المجلس (115%).",
    financialDataSnippet: [
      { label: "إجمالي الالتزامات البنكية والديون قصيرة الأجل", value: "2.4 مليار ريال" },
      { label: "معدل تغطية خدمة الدين الحالي (DSCR)", value: "0.92x (عجز تشغيلي لسداد الأقساط)" },
      { label: "نسبة هبوط المبيعات المحققة عن المستهدف", value: "-42.5%" },
      { label: "الحد الأدنى لشهية مخاطر السيولة المعتمد من المجلس", value: "LCR لا يقل عن 115%" }
    ],
    problemStatement: "يطالب المدير المالي بالاقتراض الإضافي عالي التكلفة لسداد الأقساط المستحقة، بينما يرى الرئيس التنفيذي الاستمرار في الإنفاق على كافة المشاريع دون إبطاء، ويحتاج رئيس إدارة المخاطر (CRO) إلى تقديم خطة إجهاد متكاملة لإنقاذ الملاءة المالية وحماية تصنيف الشركة الائتماني.",
    guidingQuestions: [
      "بصفتك رئيساً لقطاع إدارة المخاطر (CRO)، كيف تبني سيناريو اختبار إجهاد مركب (Combined Stress Test) يوضح التدفقات النقدية تحت ضغط الركود وارتفاع الفائدة؟",
      "ما هي الإجراءات التصحيحية العاجلة لإعادة نسبة السيولة إلى نطاق شهية المخاطر المعتمد (Remediation Plan)؟",
      "كيف تدير اجتماع لجنة المخاطر بمجلس الإدارة وتوجه قرارات ترشيد الإنفاق الرأسمالي وإعادة هيكلة الديون؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "خطر العجز عن سداد الديون البنكية والدخول في تعثر ائتماني ورفع دعاوى إفلاس.",
      "توقف المشاريع الإنشائية الكبرى وتكبد غرامات تأخير ضخمة لصالح المشترين والمقاولين.",
      "خرق الحدود الصارمة لوثيقة شهية المخاطر المعتمدة من مجلس الإدارة."
    ],
    modelSolution: {
      diagnosis: "توسع رأسمالي مفرط ممول بديون قصيرة الأجل مع اعتماد خطير على التدفقات النقدية المستقبلية غير المؤكدة للمبيعات دون وجود مصدات سيولة كافية (Liquidity Buffers).",
      recommendedActions: [
        "عرض نتائج اختبار الإجهاد الشامل على لجنة المخاطر ومجلس الإدارة لإثبات أن الاستمرار في خطة الإنفاق الحالية سيؤدي لنفاد السيولة خلال 90 يوماً.",
        "تفعيل خطة طوارئ السيولة (Liquidity Contingency Plan) وتجميد المشاريع غير الأساسية التي تقل عوائدها عن 15% لتوفير 450 مليون ريال فوراً.",
        "إعادة هيكلة التسهيلات المصرفية مع البنوك الدائنة لتحويل الديون قصيرة الأجل إلى صكوك وتمويلات طويلة الأجل وتمديد فترات السماح.",
        "إطلاق حوافز سداد مرنة للمشترين لتحصيل 300 مليون ريال من الدفعات المعلقة وإعادة مؤشر LCR إلى 125% خلال 6 أشهر."
      ],
      boardOrExecutiveTakeaway: "إدارة المخاطر ليست عائقاً أمام الطموح بل هي البوصلة التي تضمن بقاء السفينة عائمة وسط أعتى العواصف الاقتصادية."
    }
  },
  {
    id: "case-risk-02",
    track: "risk_management",
    level: "manager",
    titleAr: "شلل العمليات التشغيلية الناتج عن تعثر المورد السحابي الحرج",
    titleEn: "Critical Single-Point-of-Failure Cloud Vendor Outage & OpRisk Crisis",
    industry: "الخدمات اللوجستية وسلاسل الإمداد الوطنية",
    brief: "تعتمد شركة شحن ونقل سريع تغطي 45 مدينة على منصة ملاحة وتتبع أسطول سحابية تديرها شركة خارجية وحيدة. تعرضت الشركة المزودة لعطل فني وحريق في مركز بياناتها، مما أدى لتوقف تتبع 3,500 شاحنة وطرود بقيمة 120 مليون ريال لمدة 4 أيام متتالية مع غياب أي خطة طوارئ بديلة لدى الشركة.",
    financialDataSnippet: [
      { label: "الخسائر التشغيلية المباشرة وغرامات الـ SLA", value: "14.2 مليون ريال" },
      { label: "عدد الشاحنات المتوقفة والشحنات العالقة", value: "3,500 شاحنة و 850,000 طرد" },
      { label: "نسبة الاعتماد على المورد الوحيد", value: "100% (Single Point of Failure)" },
      { label: "فترة التوقف الفعلية للعمليات", value: "96 ساعة متواصلة" }
    ],
    problemStatement: "كشف الحادث أن الشركة لم تقم بإجراء تقييم مخاطر الطرف الثالث (TPRM) للمورد قبل التعاقد، ولم تشترط وجود خطة استمرارية أعمال أو مركز بيانات احتياطي، مما تسبب في شلل تشغيلي وطني وغضب واسع لدى العملاء والجهات الحكومية.",
    guidingQuestions: [
      "كيف تقيم وتصنف مخاطر سلاسل الإمداد ومخاطر الاعتماد على مورد وحيد (Vendor Concentration Risk)؟",
      "ما هي بنود إطار حوكمة مخاطر الأطراف الثالثة (TPRM Framework) الواجب تطبيقها فوراً؟",
      "كيف تصمم خطة طوارئ تشغيلية بديلة (Workaround Protocol) تضمن عدم توقف الأسطول في حال تعطل الأنظمة التقنية؟"
    ],
    keyAuditRisksOrFinancialDrivers: [
      "مخاطر تشغيلية كارثية (Catastrophic Operational Risk) ناتجة عن نقطة الفشل الفردية (SPOF).",
      "خسائر مالية وتعويضات تجارية ضخمة وفسخ عقود حكومية وتجارية كبرى.",
      "فشل الامتثال لمتطلبات استمرارية الأعمال وإدارة المخاطر التشغيلية الصادرة عن الهيئات التنظيمية."
    ],
    modelSolution: {
      diagnosis: "غياب حوكمة مخاطر الموردين والأطراف الثالثة والاعتماد الحصري على مزود خدمة واحد دون اشتراط معايير المرونة واستمرارية الأعمال (ISO 22301).",
      recommendedActions: [
        "تفعيل بروتوكول التشغيل اليدوي للطوارئ وتوجيه الأسطول عبر مراكز العمليات الإقليمية لاستعادة حركة الشحنات الحساسة خلال 12 ساعة.",
        "إلزام إدارة المشتريات والتقنية بتطبيق استراتيجية التوريد المزدوج (Dual-Vendor Strategy) بحيث لا تتجاوز حصة أي مزود سحابي 60% من العمليات الحيوية.",
        "تحديث كافة عقود الموردين الحرجين لتضمين شروط: حق التدقيق، اشتراط نسخ البيانات الاحتياطية محلياً، غرامات تعطل تتناسب مع الأضرار، وتوفير بيئة DRP معزولة.",
        "إنشاء لوحة مؤشرات إنذار مبكر لمراقبة الأداء التشغيلي والمالي للموردين الحرجين (Vendor Risk Dashboard) تُعرض ربع سنوياً على لجنة المخاطر."
      ],
      boardOrExecutiveTakeaway: "الاعتماد الكامل على طرف ثالث دون خطة بديلة ليس تفويضاً للمهام، بل هو تفويض غير مسؤول لمصير المنشأة."
    }
  }
];

export const CANDIDATE_READINESS_CRITERIA = [
  { id: "technical_depth", label: "العمق المعرفي والفني", weight: 25, icon: "BrainCircuit", desc: "الإلمام بالمعايير، القوانين، اللوائح، والممارسات الفنية الدقيقة في التخصص." },
  { id: "star_structure", label: "منهجية الطرح (نموذج STAR)", weight: 20, icon: "Sparkles", desc: "ترتيب الإجابة بسياق ومهمة وإجراء ونتيجة رقمية ملموسة دون إطالة." },
  { id: "problem_solving", label: "التحليل وحل المشكلات", weight: 20, icon: "Target", desc: "القدرة على كشف السبب الجذري والتفكير النقدي والموضوعي في الأزمات." },
  { id: "executive_presence", label: "الحضور والثقة والتواصل", weight: 20, icon: "Award", desc: "نبرة الصوت، الإيجاز البليغ، استخدام المصطلحات المهنية، والإقناع." },
  { id: "ethics_governance", label: "الأخلاقيات والحوكمة والشك", weight: 15, icon: "ShieldCheck", desc: "التمسك بالنزاهة، الاستقلالية، وتغليب المصلحة العامة للمنشأة." }
];
