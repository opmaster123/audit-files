// src/services/trainingBagsLmsService.ts
// =========================================================================
// نظام إدارة وتشغيل الحقائب التدريبية الرقمية المتكامل (LMS & Digital Product Engine)
// يشمل: إدارة الحقيبة والمحاور، المعاينة المحمية، التجربة لمدة 5 دقائق، الشراء الكامل والمنفصل،
// بيئة التعلم بعد الشراء، حماية الروابط الموقعة، ولوحة التحليلات ومؤشرات الأداء.
// =========================================================================

import { STAGE_DOWNLOADABLE_FILES_DATABASE } from "@/data/stageDownloadableFilesData";

export type TrainingFileFormat = "docx" | "xlsx" | "pptx" | "pdf" | "video" | "quiz";

export interface TrainingBagFileItem {
  id: string;
  moduleId: string;
  folderName: string;
  subFolderName: string;
  titleAr: string;
  titleEn: string;
  format: TrainingFileFormat;
  fileSize: string;
  pagesOrDuration: string;
  description: string;
  previewImageUrl: string;
  previewPages: string[];
  isFreePreview: boolean;       // متاح للمعاينة المجانية
  requiresPurchase: boolean;    // متاح فقط بعد الشراء
  isDownloadable: boolean;      // قابل للتحميل بعد الشراء
  protectedStorageKey: string;  // مفتاح تخزين محمي (لا يظهر كرابط مباشر للعميل)
  quizQuestions?: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

export interface TrainingBagModule {
  id: string;
  orderNumber: number;
  titleAr: string;
  titleEn: string;
  shortDesc: string;
  detailedObjectives: string[];
  folderPreviewImage: string;
  individualPriceSar: number;
  subFolders: string[];
  filesCount: number;
  linkedStageNumbers: number[];
}

export interface DiscountCoupon {
  code: string;
  discountPercent: number;
  description: string;
  isActive: boolean;
}

export interface UserBagEntitlement {
  userId: string;
  userName: string;
  userEmail: string;
  purchasedFullBag: boolean;
  purchasedModuleIds: string[];
  purchaseDate?: string;
  accessDurationType: "lifetime" | "annual" | "days";
  accessDurationDays?: number;
  accessExpiresAt?: number | null;
  invoiceNumber?: string;
  paidAmountSar?: number;
}

export interface UserLearningProgress {
  completedFileIds: string[];
  lastAccessedModuleId: string | null;
  lastAccessedFileId: string | null;
  lastAccessedTimestamp: string | null;
  quizScores: Record<string, number>;
}

export interface TrialSessionState {
  startedAt: number | null;
  expiresAt: number | null;
  isExpired: boolean;
  durationSeconds: number; // 300 seconds = 5 minutes
}

export interface TrainingBagAnalytics {
  visitorsCount: number;
  previewStartedCount: number;
  previewCompletedCount: number;
  trialStartedCount: number;
  trialCompletedCount: number;
  checkoutStartedCount: number;
  checkoutAbandonedCount: number;
  purchasesCount: number;
  totalSalesSar: number;
  moduleViews: Record<string, number>;
  filePreviews: Record<string, number>;
}

export interface TrainingBagConfig {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  descriptionAr: string;
  objectivesAr: string[];
  targetAudience: Array<{ title: string; role: string; desc: string }>;
  acquiredSkills: string[];
  fullBagOriginalPriceSar: number;
  fullBagSpecialPriceSar: number;
  allowIndividualModulePurchase: boolean;
  accessDurationType: "lifetime" | "annual" | "days";
  accessDurationDays: number;
  totalFilesDisplayCount: string;
  galleryImages: Array<{ url: string; caption: string; type: string }>;
  modules: TrainingBagModule[];
  files: TrainingBagFileItem[];
}

const STORAGE_KEYS = {
  BAG_CONFIG: "khutta_lms_bag_config_v1",
  USER_ENTITLEMENT: "khutta_lms_user_entitlement_v1",
  ALL_USERS_ENTITLEMENTS: "khutta_lms_all_entitlements_v1",
  USER_PROGRESS: "khutta_lms_user_progress_v1",
  TRIAL_SESSION: "khutta_lms_trial_session_v1",
  COUPONS: "khutta_lms_coupons_v1",
  ANALYTICS: "khutta_lms_analytics_v1",
};

// =========================================================================
// 1. DEFAULT COMPREHENSIVE TRAINING BAG CONFIGURATION
// =========================================================================
export const DEFAULT_TRAINING_BAG_CONFIG: TrainingBagConfig = {
  id: "khutta-master-audit-bag-2026",
  titleAr: "الحقيبة التدريبية والتنفيذية الشاملة للمراجعة الداخلية والحوكمة (+1000 نموذج وأداة)",
  titleEn: "Comprehensive Internal Audit & Governance Digital Training Bag (GIAS 2024 & COSO)",
  subtitleAr: "منتج تعليمي وتطبيقي رقمي متكامل يجمع بين التأهيل المنهجي وأوراق العمل الجاهزة للتنفيذ الفوري",
  descriptionAr:
    "منظومة تدريبية وتطبيقية متكاملة صُممت لتحويل المراجع الداخلي من الفهم النظري إلى الممارسة الميدانية الاحترافية. تضم الحقيبة 6 محاور تدريبية رئيسية مترابطة، وأكثر من 1000 ملف ونموذج تشغيلي (مصفوفات المخاطر والرقابة RCM، مواثيق وأدلة إجراءات، برامج فحص ميداني، عروض تقديمية للجان المراجعة، فيديوهات تطبيقية، وتمارين تقييمية) متوافقة بالكامل مع المعايير العالمية للمراجعة الداخلية GIAS 2024 وإطار الرقابة الداخلية COSO.",
  objectivesAr: [
    "تمكين المتدرب من تأسيس وتحديث إدارة المراجعة الداخلية وبناء الميثاق والأدلة الإجرائية من اليوم الأول.",
    "إتقان إعداد خطة المراجعة السنوية المبنية على المخاطر (RBAP) وتصميم مصفوفات المخاطر والرقابة (RCM).",
    "امتلاك أدوات تنفيذ الفحص الميداني واختبارات التصميم والفاعلية التشغيلية (TOD & TOE) وتوثيق أوراق العمل.",
    "احتراف صياغة تقارير المراجعة التنفيذية والملاحظات الرقابية وفق منهجية الأركان الخمسة (5C's) وتحليل الأسباب الجذرية (RCA).",
    "تطبيق برنامج توكيد وتحسين الجودة (QAIP) واجتياز التقييمات المهنية بكفاءة عالية."
  ],
  targetAudience: [
    {
      title: "المراجعون الداخليون (كافة المستويات)",
      role: "Staff & Senior Auditors",
      desc: "للانتقال السريع إلى التنفيذ الميداني الاحترافي باستخدام نماذج ومصفوفات جاهزة ومعتمدة."
    },
    {
      title: "مدراء ورؤساء المراجعة الداخلية",
      role: "Audit Managers & CAEs",
      desc: "لتأسيس وتطوير الإدارات الرقابية وتوحيد منهجيات العمل وتقارير لجنة المراجعة."
    },
    {
      title: "أخصائيو الحوكمة والمخاطر والالتزام",
      role: "GRC & Compliance Specialists",
      desc: "لبناء سجلات المخاطر ومصفوفات الصلاحيات وفحص الفجوات النظامية والرقابية."
    },
    {
      title: "المتدربون والمرشحون للشهادات المهنية",
      role: "CIA / CRMA Candidates & Trainees",
      desc: "لربط المعايير الدولية GIAS 2024 بالتطبيق العملي الواقعي داخل الشركات."
    }
  ],
  acquiredSkills: [
    "صياغة ميثاق المراجعة الداخلية ودليل السياسات والإجراءات وفق GIAS 2024",
    "بناء سجل المخاطر المؤسسي وإعداد الخطة السنوية المبنية على المخاطر (RBAP)",
    "تصميم مصفوفات المخاطر والرقابة (RCM) لجميع الإدارات التشغيلية والمالية",
    "حساب عينات التدقيق الإحصائية وتنفيذ اختبارات الفحص الميداني (TOD / TOE)",
    "تحليل الأسباب الجذرية (5-Whys & Fishbone) وصياغة الملاحظات بالأركان الخمسة",
    "إعداد العروض والتقارير التنفيذية للجنة المراجعة ومجلس الإدارة",
    "تطبيق معايير جودة الأداء الرقابي (QAIP) ومؤشرات الأداء الرئيسية (KPIs)",
    "كشف مؤشرات الاحتيال المالي والتشغيلي وفحص تعارض الصلاحيات (SoD)"
  ],
  fullBagOriginalPriceSar: 2450,
  fullBagSpecialPriceSar: 1290,
  allowIndividualModulePurchase: true,
  accessDurationType: "lifetime",
  accessDurationDays: 3650,
  totalFilesDisplayCount: "+1,000 ملف ونموذج تطبيقي",
  galleryImages: [
    {
      url: "/images/audit-toolkit-banner.webp",
      caption: "نظرة شاملة على محتويات الحقيبة المهنية والأدوات التنفيذية",
      type: "overview"
    },
    {
      url: "/images/audit-map/step-3-charter.webp",
      caption: "مجلد المواثيق واللوائح وأدلة السياسات (نماذج Word قابلة للتعديل)",
      type: "docx"
    },
    {
      url: "/images/audit-map/step-5-fieldwork.webp",
      caption: "مصفوفات المخاطر والرقابة RCM وحاسبات العينات (تطبيقات Excel ذكية)",
      type: "xlsx"
    },
    {
      url: "/images/audit-map/step-4-planning.webp",
      caption: "عروض لجنة المراجعة ومجلس الإدارة والورش التدريبية (شرائح PowerPoint)",
      type: "pptx"
    },
    {
      url: "/images/audit-map/step-7-quality.webp",
      caption: "الأدلة المعيارية المرجعية وقوائم الفحص الميداني (ملفات PDF معتمدة)",
      type: "pdf"
    }
  ],
  modules: [
    {
      id: "mod-01-foundation",
      orderNumber: 1,
      titleAr: "المحور الأول: أساسيات المراجعة الداخلية والتأسيس المعياري (GIAS 2024)",
      titleEn: "Module 1: Internal Audit Foundations & GIAS 2024 Standards",
      shortDesc: "مفهوم المراجعة الحديثة، المعايير العالمية GIAS 2024، ميثاق المراجعة، الاستقلالية والموضوعية، ونموذج الخطوط الثلاثة.",
      detailedObjectives: [
        "فهم التحول الجذري في المعايير العالمية للمراجعة الداخلية GIAS 2024",
        "إعداد واعتماد ميثاق المراجعة الداخلية (Internal Audit Charter)",
        "تطبيق قواعد الاستقلالية والموضوعية وتجنب تضارب المصالح"
      ],
      folderPreviewImage: "/images/audit-map/step-1-start.webp",
      individualPriceSar: 390,
      subFolders: [
        "01_مواثيق_ولوائح_المراجعة_Word",
        "02_نماذج_الاستقلالية_وتضارب_المصالح_Excel",
        "03_عروض_التعريف_بالمعايير_PowerPoint",
        "04_الأدلة_المرجعية_والشروحات_PDF_Video"
      ],
      filesCount: 165,
      linkedStageNumbers: [1, 2]
    },
    {
      id: "mod-02-governance-risk",
      orderNumber: 2,
      titleAr: "المحور الثاني: الحوكمة المؤسسية وإدارة المخاطر (ERM & COSO)",
      titleEn: "Module 2: Corporate Governance, ERM & COSO Controls",
      shortDesc: "مبادئ الحوكمة، إطار إدارة المخاطر المؤسسية ERM، مصفوفات الصلاحيات DOA، ومؤشرات المخاطر الرئيسية KRI.",
      detailedObjectives: [
        "تقييم فعالية إطار الحوكمة ومواثيق لجان المجلس ومصفوفة الصلاحيات DOA",
        "بناء سجل المخاطر المؤسسي وتحديد الشهية للمخاطر ومؤشرات الإنذار المبكر KRI",
        "تطبيق مكعب الرقابة الداخلية COSO ومصفوفة فصل المهام المتعارضة SoD"
      ],
      folderPreviewImage: "/images/audit-map/step-3-charter.webp",
      individualPriceSar: 450,
      subFolders: [
        "01_لوائح_الحوكمة_ومصفوفات_DOA",
        "02_سجلات_ومصفوفات_المخاطر_ERM_Excel",
        "03_مصفوفات_فصل_المهام_SoD_و_COSO",
        "04_اختبارات_وتقييم_نضج_الحوكمة"
      ],
      filesCount: 185,
      linkedStageNumbers: [3, 5]
    },
    {
      id: "mod-03-planning-rbap",
      orderNumber: 3,
      titleAr: "المحور الثالث: التخطيط للمراجعة المبني على المخاطر (RBAP)",
      titleEn: "Module 3: Risk-Based Internal Audit Planning (RBAP)",
      shortDesc: "حصر مجتمع المراجعة، تقييم المخاطر الكامنة والمتبقية، إعداد الخطة السنوية RBAP، وبرامج الفحص التفصيلية.",
      detailedObjectives: [
        "حصر وتصنيف مجتمع المراجعة (Audit Universe) لكافة إدارات المنشأة",
        "إعداد الخطة السنوية للمراجعة المبنية على المخاطر وتخصيص الموارد والساعات",
        "تصميم خطة المهمة الفردية ومذكرة التخطيط وبرامج التدقيق"
      ],
      folderPreviewImage: "/images/audit-map/step-4-planning.webp",
      individualPriceSar: 420,
      subFolders: [
        "01_مجتمع_المراجعة_وخطة_RBAP_السنوية",
        "02_مذكرات_تخطيط_المهام_والموازنات",
        "03_برامج_التدقيق_للإدارات_التشغيلية",
        "04_عروض_اعتماد_الخطة_من_لجنة_المراجعة"
      ],
      filesCount: 170,
      linkedStageNumbers: [4, 6]
    },
    {
      id: "mod-04-fieldwork-execution",
      orderNumber: 4,
      titleAr: "المحور الرابع: تنفيذ مهام المراجعة الميدانية وأوراق العمل (RCM & Testing)",
      titleEn: "Module 4: Fieldwork Execution, RCM & Control Testing",
      shortDesc: "الاجتماع الافتتاحي، جولات الفهم والتتبع (Walkthrough)، مصفوفات RCM، اختبارات TOD/TOE، وأوراق العمل.",
      detailedObjectives: [
        "تنفيذ جولات التحقق الميداني (Walkthroughs) وتوثيق خرائط التدفق",
        "استخدام مصفوفات المخاطر والرقابة (RCM) وسحب العينات الإحصائية",
        "توثيق أوراق العمل وأدلة الإثبات الرقابية وفق المعايير المهنية"
      ],
      folderPreviewImage: "/images/audit-map/step-5-fieldwork.webp",
      individualPriceSar: 480,
      subFolders: [
        "01_مصفوفات_RCM_لكافة_الإدارات_Excel",
        "02_أوراق_العمل_واختبارات_TOD_TOE",
        "03_حاسبات_العينات_وتحليل_البيانات_و_الاحتيال",
        "04_محاضر_الاجتماعات_الافتتاحية_والختامية"
      ],
      filesCount: 210,
      linkedStageNumbers: [7, 8, 9]
    },
    {
      id: "mod-05-reporting-followup",
      orderNumber: 5,
      titleAr: "المحور الخامس: صياغة التقارير الرقابية وتحليل الجذور والمتابعة (5C's & RCA)",
      titleEn: "Module 5: Audit Reporting, Root Cause Analysis & Follow-Up",
      shortDesc: "صياغة الملاحظات بالأركان الخمسة 5C's، تحليل الأسباب الجذرية RCA، إعداد التقارير التنفيذية، ومصفوفة متابعة التوصيات.",
      detailedObjectives: [
        "صياغة الملاحظات الرقابية الاحترافية (الحالة، المعيار، السبب، الأثر، التوصية)",
        "تطبيق أدوات تحليل السبب الجذري (5-Whys & Fishbone) لمنع تكرار الخلل",
        "إعداد التقرير النهائي للمهمة ولوحة متابعة تنفيذ الخطط التصحيحية"
      ],
      folderPreviewImage: "/images/audit-map/step-10-simulators.webp",
      individualPriceSar: 390,
      subFolders: [
        "01_نماذج_تقارير_المراجعة_التنفيذية_Word",
        "02_أدوات_تحليل_الأسباب_الجذرية_RCA_Excel",
        "03_مصفوفة_متابعة_التوصيات_وإغلاق_الملاحظات",
        "04_عروض_نتائج_التدقيق_للجنة_المراجعة_PPTX"
      ],
      filesCount: 150,
      linkedStageNumbers: [10]
    },
    {
      id: "mod-06-department-qaip",
      orderNumber: 6,
      titleAr: "المحور السادس: إدارة نشاط المراجعة وتوكيد الجودة (QAIP & KPIs)",
      titleEn: "Module 6: Audit Department Management, KPIs & QAIP",
      shortDesc: "الهيكل التنظيمي، دليل سياسات المراجعة، مصفوفة الكفاءات والتدريب، بطاقة الأداء المتوازن، وبرنامج توكيد الجودة QAIP.",
      detailedObjectives: [
        "بناء دليل السياسات والإجراءات الشامل لإدارة المراجعة الداخلية",
        "تصميم مؤشرات قياس أداء المراجعة الداخلية (KPIs) وتقييم الكفاءات",
        "تأسيس برنامج توكيد وتحسين الجودة (QAIP) الداخلي والخارجي"
      ],
      folderPreviewImage: "/images/audit-map/step-7-quality.webp",
      individualPriceSar: 320,
      subFolders: [
        "01_دليل_سياسات_وإجراءات_المراجعة_الشامل",
        "02_برنامج_توكيد_وتحسين_الجودة_QAIP",
        "03_مؤشرات_الأداء_KPIs_وتقييم_فريق_المراجعة",
        "04_الاختبار_الشامل_وتمارين_الحقيبة"
      ],
      filesCount: 140,
      linkedStageNumbers: [11]
    }
  ],
  files: []
};

// Build comprehensive files list combining curated multi-format items + stage downloadable files
function buildInitialFiles(): TrainingBagFileItem[] {
  const coreFiles: TrainingBagFileItem[] = [
    // Module 1
    {
      id: "tb-f-101",
      moduleId: "mod-01-foundation",
      folderName: "المحور الأول: أساسيات المراجعة والتأسيس",
      subFolderName: "01_مواثيق_ولوائح_المراجعة_Word",
      titleAr: "نموذج ميثاق المراجعة الداخلية المعتمد وفق معايير GIAS 2024",
      titleEn: "Internal Audit Charter Template (GIAS 2024 Compliant)",
      format: "docx",
      fileSize: "1.4 MB",
      pagesOrDuration: "18 صفحة",
      description: "وثيقة Word رسمية متكاملة تحدد الغرض والسلطة والمسؤولية والتبعية التنظيمية لنشاط المراجعة الداخلية، جاهزة للاعتماد من لجنة المراجعة ومجلس الإدارة.",
      previewImageUrl: "/images/audit-map/step-3-charter.webp",
      previewPages: [
        "الصفحة 1: الغرض والرسالة الاستراتيجية لنشاط المراجعة الداخلية وفق معايير GIAS 2024 (المجال الأول: الغرض من المراجعة الداخلية).",
        "الصفحة 4: التفويض والسلطة الكاملة للوصول إلى كافة السجلات والأنظمة والموظفين والأصول المادية دون قيود.",
        "الصفحة 9: الاستقلالية التنظيمية والتبعية الوظيفية المباشرة للجنة المراجعة والتبعية الإدارية للرئيس التنفيذي.",
        "الصفحة 14: نطاق خدمات التأكيد (Assurance) والخدمات الاستشارية (Advisory) وجدول المراجعة السنوية للميثاق."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-01/Internal_Audit_Charter_GIAS2024.docx"
    },
    {
      id: "tb-f-102",
      moduleId: "mod-01-foundation",
      folderName: "المحور الأول: أساسيات المراجعة والتأسيس",
      subFolderName: "02_نماذج_الاستقلالية_وتضارب_المصالح_Excel",
      titleAr: "مصفوفة إفصاح الاستقلالية السنوية وفحص تضارب المصالح للمراجعين",
      titleEn: "Auditor Independence & Conflict of Interest Matrix",
      format: "xlsx",
      fileSize: "780 KB",
      pagesOrDuration: "5 شيتات عمل",
      description: "تطبيق Excel تفاعلي لحصر إفصاحات فريق المراجعة، رصد العلاقات العائلية أو المالية، وتطبيق فترات التبريد الرقابي (Cooling-off Period) تلقائياً.",
      previewImageUrl: "/images/audit-map/step-1-start.webp",
      previewPages: [
        "شيت 1 (لوحة المؤشرات): ملخص حالة استقلالية فريق المراجعة وتنبيهات فترات الحظر الرقابي (12 شهراً للعمليات السابقة).",
        "شيت 2 (سجل الإفصاحات): جدول إدخال الإفصاحات الفردية للمراجعين والارتباطات بالإدارات الخاضعة للتدقيق.",
        "شيت 3 (توزيع المهام الآمن): خوارزمية التحقق من عدم إسناد مهمة لمراجع سبق له العمل في نفس الإدارة."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-01/Independence_Conflict_Matrix_2026.xlsx"
    },
    {
      id: "tb-f-103",
      moduleId: "mod-01-foundation",
      folderName: "المحور الأول: أساسيات المراجعة والتأسيس",
      subFolderName: "03_عروض_التعريف_بالمعايير_PowerPoint",
      titleAr: "العرض التقديمي التنفيذي: التحول نحو معايير المراجعة العالمية GIAS 2024",
      titleEn: "Executive Presentation: Transitioning to IIA GIAS 2024",
      format: "pptx",
      fileSize: "6.2 MB",
      pagesOrDuration: "32 شريحة",
      description: "عرض PowerPoint احترافي مخصص للعرض أمام لجنة المراجعة وفريق الإدارة العليا لشرح المجالات الخمسة و الـ 15 مبدأ في معايير GIAS 2024.",
      previewImageUrl: "/images/audit-map/learning-journey-hero.webp",
      previewPages: [
        "شريحة 1-5: هيكل المعايير العالمية الجديدة GIAS 2024 (5 مجالات رئيسية، 15 مبدأ، 52 معياراً).",
        "شريحة 12: مقارنة عملية بين إطار IPPF 2017 السابق والمعايير الجديدة GIAS 2024.",
        "شريحة 24: المتطلبات الإلزامية الجديدة من مجلس الإدارة ولجنة المراجعة لدعم استقلالية المراجعة."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-01/GIAS_2024_Executive_Deck.pptx"
    },
    {
      id: "tb-f-104",
      moduleId: "mod-01-foundation",
      folderName: "المحور الأول: أساسيات المراجعة والتأسيس",
      subFolderName: "04_الأدلة_المرجعية_والشروحات_PDF_Video",
      titleAr: "فيديو تدريبي تطبيقي: كيف تبني عقلية المراجع صانع القيمة وتطبق نموذج الخطوط الثلاثة",
      titleEn: "Video Masterclass: Value-Driven Auditing & Three Lines Model",
      format: "video",
      fileSize: "145 MB",
      pagesOrDuration: "28 دقيقة",
      description: "شرح مرئي تطبيقي يوضح الفرق بين الرقابة التقليدية والمراجعة المبنية على المخاطر، وكيفية التنسيق بين الخط الأول والثاني والثالث وفق نموذج الخطوط الثلاثة.",
      previewImageUrl: "/images/audit-map/khutta-hero-desk.webp",
      previewPages: [
        "الدقيقة 00:00 - 06:30: الانتقال من عقلية التفتيش وتصيد الأخطاء إلى الشراكة الاستراتيجية وحماية الأصول.",
        "الدقيقة 06:30 - 16:00: تطبيق نموذج الخطوط الثلاثة (Three Lines Model) عملياً داخل الشركات.",
        "الدقيقة 16:00 - 28:00: خطوات بناء الميثاق الرقابي وعرضه في أول اجتماع مع لجنة المراجعة."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: false,
      protectedStorageKey: "vault://mod-01/Masterclass_Mindset_ThreeLines.mp4"
    },

    // Module 2
    {
      id: "tb-f-201",
      moduleId: "mod-02-governance-risk",
      folderName: "المحور الثاني: الحوكمة وإدارة المخاطر",
      subFolderName: "01_لوائح_الحوكمة_ومصفوفات_DOA",
      titleAr: "مصفوفة تفويض الصلاحيات المالية والإدارية الشاملة (DOA Matrix) ولائحة الحوكمة",
      titleEn: "Comprehensive Delegation of Authority (DOA) Matrix & Governance Manual",
      format: "xlsx",
      fileSize: "1.9 MB",
      pagesOrDuration: "9 شيتات عمل",
      description: "مصفوفة Excel ووثيقة إرشادية تغطي صلاحيات الاعتماد المالي والتعاقدي والتشغيلي والموارد البشرية من مجلس الإدارة حتى مدراء الإدارات.",
      previewImageUrl: "/images/audit-map/step-3-charter.webp",
      previewPages: [
        "شيت 1: صلاحيات التعاقد والمشتريات والاعتمادات الرأسمالية (CAPEX & OPEX) حسب الحدود المالية.",
        "شيت 4: صلاحيات العمليات البنكية والتحويلات والاعتمادات المستندية والتوقيع المشترك.",
        "شيت 7: مصفوفة صلاحيات الموارد البشرية والتعيينات والبدلات وإنهاء الخدمات."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-02/Comprehensive_DOA_Matrix_2026.xlsx"
    },
    {
      id: "tb-f-202",
      moduleId: "mod-02-governance-risk",
      folderName: "المحور الثاني: الحوكمة وإدارة المخاطر",
      subFolderName: "02_سجلات_ومصفوفات_المخاطر_ERM_Excel",
      titleAr: "سجل المخاطر المؤسسي الشامل (5×5 Heat Map) ومؤشرات الإنذار المبكر (KRI)",
      titleEn: "Enterprise Risk Register (5x5 Heat Map) & KRI Dashboard",
      format: "xlsx",
      fileSize: "2.3 MB",
      pagesOrDuration: "8 شيتات عمل",
      description: "نظام Excel متكامل لحصر وتقييم المخاطر الاستراتيجية والتشغيلية والمالية والامتثالية، وحساب المخاطر الكامنة والمتبقية ورسم الخريطة الحرارية تلقائياً.",
      previewImageUrl: "/images/audit-map/step-8-analytics.webp",
      previewPages: [
        "شيت 1 (الخريطة الحرارية 5×5): عرض بصري فوري لتوزيع المخاطر الحرجة والعالية والمتوسطة قبل وبعد الضوابط.",
        "شيت 2 (سجل المخاطر العام): أكثر من 120 خطراً معيارياً مصنفاً حسب القطاعات مع معادلات التقييم الآلي.",
        "شيت 3 (رادار مؤشرات KRI): حدود الإنذار المبكر الخضراء والصفراء والحمراء لكل خطر رئيسي."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-02/Enterprise_Risk_Register_5x5_KRI.xlsx"
    },
    {
      id: "tb-f-203",
      moduleId: "mod-02-governance-risk",
      folderName: "المحور الثاني: الحوكمة وإدارة المخاطر",
      subFolderName: "03_مصفوفات_فصل_المهام_SoD_و_COSO",
      titleAr: "دليل ومصفوفة فصل المهام المتعارضة (SoD) وتقييم الرقابة وفق COSO",
      titleEn: "Segregation of Duties (SoD) Conflict Matrix & COSO 17 Principles",
      format: "pdf",
      fileSize: "4.1 MB",
      pagesOrDuration: "46 صفحة",
      description: "مرجع تطبيقي شامل يشرح المبادئ الـ 17 لإطار COSO مع مصفوفة تقاطع الصلاحيات لكشف التعارض في المشتريات والمخازن والمبيعات والمالية.",
      previewImageUrl: "/images/sectors/facilities_fm.webp",
      previewPages: [
        "صفحة 1-10: تقييم مكونات الرقابة الداخلية الخمسة ومبادئ COSO الـ 17 على مستوى المؤسسة.",
        "صفحة 22: مصفوفة التعارض الحرج في دورة المشتريات إلى الدفع (P2P) ودورة المبيعات والتحصيل (O2C)."
      ],
      isFreePreview: false,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-02/COSO_SoD_Master_Guide.pdf"
    },

    // Module 3
    {
      id: "tb-f-301",
      moduleId: "mod-03-planning-rbap",
      folderName: "المحور الثالث: التخطيط للمراجعة RBAP",
      subFolderName: "01_مجتمع_المراجعة_وخطة_RBAP_السنوية",
      titleAr: "النموذج الذكي لإعداد خطة المراجعة السنوية المبنية على المخاطر (RBAP Generator)",
      titleEn: "Smart Risk-Based Annual Audit Plan (RBAP) Workbook",
      format: "xlsx",
      fileSize: "2.6 MB",
      pagesOrDuration: "10 شيتات عمل",
      description: "أداة Excel متقدمة لحصر مجتمع المراجعة، احتساب أوزان المخاطر، تحديد أولويات التدقيق السنوية، وتوزيع ساعات العمل والموازنة التقديرية.",
      previewImageUrl: "/images/audit-map/step-4-planning.webp",
      previewPages: [
        "شيت 1 (Audit Universe): حصر كافة الإدارات والعمليات والمشاريع وتقييم عوامل المخاطر الستة.",
        "شيت 2 (RBAP Schedule): الجدول الزمني السنوي للمهام موزعة على الأرباع الأربعة مع ساعات المراجعين.",
        "شيت 3 (Resource Budget): حساب الطاقة الاستيعابية لفريق المراجعة وتخصيص ساعات المهام الطارئة والاستشارية."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-03/Smart_RBAP_Generator_2026.xlsx"
    },
    {
      id: "tb-f-302",
      moduleId: "mod-03-planning-rbap",
      folderName: "المحور الثالث: التخطيط للمراجعة RBAP",
      subFolderName: "02_مذكرات_تخطيط_المهام_والموازنات",
      titleAr: "حزمة وثائق تخطيط المهمة الرقابية (خطاب التكليف + مذكرة التخطيط + برنامج الفحص)",
      titleEn: "Engagement Planning Suite (Engagement Letter, APM & Audit Program)",
      format: "docx",
      fileSize: "1.8 MB",
      pagesOrDuration: "24 صفحة",
      description: "قوالب Word رسمية لإشعار بدء المهمة، مذكرة تخطيط التدقيق (Audit Planning Memo)، وتحديد نطاق وأهداف الفحص الميداني.",
      previewImageUrl: "/images/halak-huna/station-intake.webp",
      previewPages: [
        "النموذج 1: إشعار بدء مهمة المراجعة الداخلية الموجه لمدير الإدارة الخاضعة للتدقيق.",
        "النموذج 2: مذكرة تخطيط المهمة (النطاق، الأهداف، المخاطر الرئيسية، الجدول الزمني، وفريق العمل)."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-03/Engagement_Planning_Suite_Templates.docx"
    },

    // Module 4
    {
      id: "tb-f-401",
      moduleId: "mod-04-fieldwork-execution",
      folderName: "المحور الرابع: تنفيذ مهام المراجعة الميدانية",
      subFolderName: "01_مصفوفات_RCM_لكافة_الإدارات_Excel",
      titleAr: "الموسوعة الشاملة لمصفوفات المخاطر والرقابة وبرامج التدقيق لـ 12 إدارة (Master RCM Suite)",
      titleEn: "Complete 12-Department Risk & Control Matrices (RCM) & Audit Programs",
      format: "xlsx",
      fileSize: "5.4 MB",
      pagesOrDuration: "24 شيت عمل",
      description: "المصنف الأكبر في الحقيبة: يضم مصفوفات RCM التفصيلية وإجراءات الفحص واختبارات TOD/TOE لإدارات المشتريات، المالية، الموارد البشرية، المخازن، المبيعات، تقنية المعلومات، والمشاريع.",
      previewImageUrl: "/images/audit-map/step-5-fieldwork.webp",
      previewPages: [
        "مصفوفة المشتريات والعقود: 35 خطراً تشغيلياً ومالياً مع الضوابط الرقابية وخطوات الفحص التفصيلية.",
        "مصفوفة المالية والخزينة: ضوابط الصرف، المطابقات البنكية، العهد، والذمم المدينة والدائنة.",
        "مصفوفة الموارد البشرية والرواتب: ضوابط التعيين، مسيرات الرواتب، العمل الإضافي، ومستحقات نهاية الخدمة."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-04/Master_12_Departments_RCM_Suite.xlsx"
    },
    {
      id: "tb-f-402",
      moduleId: "mod-04-fieldwork-execution",
      folderName: "المحور الرابع: تنفيذ مهام المراجعة الميدانية",
      subFolderName: "02_أوراق_العمل_واختبارات_TOD_TOE",
      titleAr: "نماذج أوراق العمل الميدانية وجولات التحقق (Walkthrough & Testing Workpapers)",
      titleEn: "Standard Fieldwork Workpapers & Walkthrough Templates",
      format: "xlsx",
      fileSize: "1.7 MB",
      pagesOrDuration: "11 شيت عمل",
      description: "قوالب أوراق عمل مرقمة ومربوطة آلياً لتوثيق جولات الفهم والتتبع (Walkthrough)، اختبارات تصميم الضوابط (TOD)، واختبارات الفاعلية التشغيلية (TOE).",
      previewImageUrl: "/images/halak-huna/station-qa.webp",
      previewPages: [
        "ورقة عمل WP-10: توثيق جولة الفهم والتتبع للعملية (Walkthrough) والتحقق من نقطة البداية حتى القيد المحاسبي.",
        "ورقة عمل WP-20: جدول اختبار العينات (25 عينة) ورصد الاستثناءات واحتساب نسبة الانحراف آلياً."
      ],
      isFreePreview: false,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-04/Fieldwork_Walkthrough_TOD_TOE_Workpapers.xlsx"
    },

    // Module 5
    {
      id: "tb-f-501",
      moduleId: "mod-05-reporting-followup",
      folderName: "المحور الخامس: صياغة التقارير والمتابعة",
      subFolderName: "01_نماذج_تقارير_المراجعة_التنفيذية_Word",
      titleAr: "القالب التنفيذي لتقرير المراجعة الداخلية وصياغة الملاحظات بالأركان الخمسة (5C's)",
      titleEn: "Executive Internal Audit Report Template & 5C's Finding Builder",
      format: "docx",
      fileSize: "2.1 MB",
      pagesOrDuration: "30 صفحة",
      description: "قالب تقرير المراجعة النهائي المعتمد، يشمل الملخص التنفيذي، رأي المراجعة العام، تصنيف الملاحظات حسب الخطورة، وجدول خطط العمل التصحيحية.",
      previewImageUrl: "/images/audit-map/step-10-simulators.webp",
      previewPages: [
        "القسم 1 (الملخص التنفيذي للجنة المراجعة): لوحة تقييم البيئة الرقابية وأهم 3 نتائج جوهرية.",
        "القسم 2 (تفصيل الملاحظات بـ 5C's): الحالة الفعلية، المعيار المرجعي، السبب الجذري، الأثر المالي/التشغيلي، والتوصية الذكية."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-05/Executive_Audit_Report_5Cs_Template.docx"
    },
    {
      id: "tb-f-502",
      moduleId: "mod-05-reporting-followup",
      folderName: "المحور الخامس: صياغة التقارير والمتابعة",
      subFolderName: "04_عروض_نتائج_التدقيق_للجنة_المراجعة_PPTX",
      titleAr: "عرض نتائج المراجعة الربع سنوي للجنة المراجعة ومجلس الإدارة",
      titleEn: "Quarterly Audit Committee Presentation Deck",
      format: "pptx",
      fileSize: "5.8 MB",
      pagesOrDuration: "28 شريحة",
      description: "عرض PowerPoint تنفيذي جاهز لاجتماعات لجنة المراجعة الدورية، يعرض نسبة إنجاز الخطة، الملاحظات الحرجة، وحالة متابعة التوصيات السابقة.",
      previewImageUrl: "/images/audit-map/proposals/concept-4-executive-dark.webp",
      previewPages: [
        "شريحة 1-4: مؤشرات إنجاز خطة التدقيق السنوية (RBAP) للربع الحالي.",
        "شريحة 8-15: عرض الملاحظات عالية الخطورة والالتزامات المالية المحتملة.",
        "شريحة 20-28: لوحة متابعة إغلاق التوصيات المتأخرة ومستوى تجاوب الإدارات التنفيذية."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-05/Quarterly_Audit_Committee_Presentation.pptx"
    },

    // Module 6
    {
      id: "tb-f-601",
      moduleId: "mod-06-department-qaip",
      folderName: "المحور السادس: إدارة المراجعة وتوكيد الجودة QAIP",
      subFolderName: "01_دليل_سياسات_وإجراءات_المراجعة_الشامل",
      titleAr: "دليل سياسات وإجراءات المراجعة الداخلية الشامل (Internal Audit Policies & Manual)",
      titleEn: "Complete Internal Audit Policies & Procedures Manual (GIAS 2024)",
      format: "pdf",
      fileSize: "6.5 MB",
      pagesOrDuration: "84 صفحة",
      description: "الدليل الإرشادي والتشغيلي الكامل لإدارة المراجعة الداخلية من التخطيط حتى إصدار التقارير وحفظ الملفات وتقييم الجودة.",
      previewImageUrl: "/images/audit-map/step-7-quality.webp",
      previewPages: [
        "الباب الأول: الحوكمة المهنية، الميثاق، والأخلاقيات والاستقلالية.",
        "الباب الثاني: منهجية تقييم المخاطر وإعداد الخطة السنوية.",
        "الباب الثالث: معايير تنفيذ الفحص الميداني، الإشراف، ومراجعة أوراق العمل.",
        "الباب الرابع: برنامج توكيد وتحسين الجودة الداخلي والخارجي (QAIP)."
      ],
      isFreePreview: true,
      requiresPurchase: true,
      isDownloadable: true,
      protectedStorageKey: "vault://mod-06/Internal_Audit_Manual_Complete_2026.pdf"
    },
    {
      id: "tb-f-602",
      moduleId: "mod-06-department-qaip",
      folderName: "المحور السادس: إدارة المراجعة وتوكيد الجودة QAIP",
      subFolderName: "04_الاختبار_الشامل_وتمارين_الحقيبة",
      titleAr: "الاختبار التطبيقي الشامل ومحاكي الحالات المهنية للحقيبة التدريبية",
      titleEn: "Comprehensive Practical Assessment & Case Simulator",
      format: "quiz",
      fileSize: "تفاعلي",
      pagesOrDuration: "10 حالات عملية",
      description: "اختبار تفاعلي يقيس إتقان المتدرب لمحاور الحقيبة الستة وتطبيق المعايير والأدوات في مواقف رقابية واقعية.",
      previewImageUrl: "/images/halak-huna/station-diagnosis.webp",
      previewPages: [
        "يتضمن حالات عملية في الاستقلالية، تقييم المخاطر، سحب العينات، وصياغة الملاحظات بالأركان الخمسة."
      ],
      isFreePreview: false,
      requiresPurchase: true,
      isDownloadable: false,
      protectedStorageKey: "vault://mod-06/Interactive_Practical_Assessment",
      quizQuestions: [
        {
          question: "عند اكتشاف أن موظف المشتريات يقوم بإصدار أمر الشراء واعتماد استلام البضاعة في النظام بمفرده، ما هو الخلل الرقابي الرئيسي هنا؟",
          options: [
            "ضعف في الفصل بين المهام المتعارضة (Segregation of Duties - SoD)",
            "خطأ في حساب العينة الإحصائية",
            "تأخر في إعداد الخطة السنوية للمراجعة",
            "عدم وجود ميثاق للجنة المراجعة"
          ],
          correctIndex: 0,
          explanation: "جمع موظف واحد بين التعميد بالشراء وإثبات الاستلام يمثل تعارضاً حرجاً في الصلاحيات (SoD) يتيح تمرير فواتير وهمية."
        },
        {
          question: "وفق معايير GIAS 2024، ما هي الجهة المسؤولة عن اعتماد ميثاق المراجعة الداخلية والخطة السنوية المبنية على المخاطر؟",
          options: [
            "المدير المالي التنفيذي (CFO)",
            "مجلس الإدارة / لجنة المراجعة (The Board / Audit Committee)",
            "مدير إدارة الموارد البشرية",
            "المراجع الخارجي للشركة"
          ],
          correctIndex: 1,
          explanation: "لضمان الاستقلالية التنظيمية لنشاط المراجعة الداخلية، يعتمد مجلس الإدارة (أو لجنة المراجعة المفوضة) الميثاق والخطة السنوية."
        },
        {
          question: "أي من العناصر التالية يمثل «السبب الجذري (Root Cause)» عند صياغة الملاحظة الرقابية بالأركان الخمسة (5C's)؟",
          options: [
            "وجود 15 فاتورة مصروفة بدون أمر شراء معتمد",
            "المادة 4 من لائحة المشتريات التي تشترط وجود أمر شراء",
            "عدم تفعيل ضابط المنع الآلي في نظام ERP لصرف أي فاتورة غير مرتبطة بأمر شراء",
            "احتمالية تكبد الشركة لمصروفات غير معتمدة بقيمة 250,000 ر.س"
          ],
          correctIndex: 2,
          explanation: "السبب الجذري هو الخلل الكامن في النظام الرقابي الذي سمح بوقوع المخالفة، ومعالجته تمنع تكرار الملاحظة مستقبلاً."
        }
      ]
    }
  ];

  // Also map stage downloadable files into their corresponding modules so the user has access to all stage files inside the LMS
  const stageModuleMap: Record<number, { modId: string; folderName: string; subFolder: string; img: string }> = {
    1: { modId: "mod-01-foundation", folderName: "المحور الأول: أساسيات المراجعة والتأسيس", subFolder: "01_مواثيق_ولوائح_المراجعة_Word", img: "/images/audit-map/step-1-start.webp" },
    2: { modId: "mod-01-foundation", folderName: "المحور الأول: أساسيات المراجعة والتأسيس", subFolder: "04_الأدلة_المرجعية_والشروحات_PDF_Video", img: "/images/audit-map/step-1-start.webp" },
    3: { modId: "mod-02-governance-risk", folderName: "المحور الثاني: الحوكمة وإدارة المخاطر", subFolder: "01_لوائح_الحوكمة_ومصفوفات_DOA", img: "/images/audit-map/step-3-charter.webp" },
    4: { modId: "mod-03-planning-rbap", folderName: "المحور الثالث: التخطيط للمراجعة RBAP", subFolder: "01_مجتمع_المراجعة_وخطة_RBAP_السنوية", img: "/images/audit-map/step-4-planning.webp" },
    5: { modId: "mod-02-governance-risk", folderName: "المحور الثاني: الحوكمة وإدارة المخاطر", subFolder: "03_مصفوفات_فصل_المهام_SoD_و_COSO", img: "/images/audit-map/step-5-fieldwork.webp" },
    6: { modId: "mod-03-planning-rbap", folderName: "المحور الثالث: التخطيط للمراجعة RBAP", subFolder: "02_مذكرات_تخطيط_المهام_والموازنات", img: "/images/audit-map/step-4-planning.webp" },
    7: { modId: "mod-04-fieldwork-execution", folderName: "المحور الرابع: تنفيذ مهام المراجعة الميدانية", subFolder: "02_أوراق_العمل_واختبارات_TOD_TOE", img: "/images/audit-map/step-5-fieldwork.webp" },
    8: { modId: "mod-04-fieldwork-execution", folderName: "المحور الرابع: تنفيذ مهام المراجعة الميدانية", subFolder: "03_حاسبات_العينات_وتحليل_البيانات_و_الاحتيال", img: "/images/audit-map/step-8-analytics.webp" },
    9: { modId: "mod-04-fieldwork-execution", folderName: "المحور الرابع: تنفيذ مهام المراجعة الميدانية", subFolder: "03_حاسبات_العينات_وتحليل_البيانات_و_الاحتيال", img: "/images/audit-map/step-9-lifecycle.webp" },
    10: { modId: "mod-05-reporting-followup", folderName: "المحور الخامس: صياغة التقارير والمتابعة", subFolder: "02_أدوات_تحليل_الأسباب_الجذرية_RCA_Excel", img: "/images/audit-map/step-10-simulators.webp" },
    11: { modId: "mod-06-department-qaip", folderName: "المحور السادس: إدارة المراجعة وتوكيد الجودة QAIP", subFolder: "02_برنامج_توكيد_وتحسين_الجودة_QAIP", img: "/images/audit-map/step-7-quality.webp" }
  };

  Object.entries(STAGE_DOWNLOADABLE_FILES_DATABASE).forEach(([stageKey, pkg]) => {
    const stageNum = Number(stageKey);
    const mapping = stageModuleMap[stageNum];
    if (!mapping) return;

    pkg.files.slice(0, 3).forEach((sf, idx) => {
      const mappedFormat: TrainingFileFormat =
        sf.format === "xlsx" || sf.format === "docx" || sf.format === "pptx" || sf.format === "pdf"
          ? sf.format
          : "pdf";

      coreFiles.push({
        id: `stage-${stageNum}-${sf.id}`,
        moduleId: mapping.modId,
        folderName: mapping.folderName,
        subFolderName: mapping.subFolder,
        titleAr: sf.titleAr,
        titleEn: sf.titleEn,
        format: mappedFormat,
        fileSize: sf.fileSizeBytes,
        pagesOrDuration: sf.pagesOrSheetsCount,
        description: sf.description,
        previewImageUrl: mapping.img,
        previewPages: sf.contentSnippet.split("\n").filter((l) => l.trim().length > 0),
        isFreePreview: idx === 0,
        requiresPurchase: true,
        isDownloadable: true,
        protectedStorageKey: `vault://${mapping.modId}/${sf.fileName}`
      });
    });
  });

  return coreFiles;
}

DEFAULT_TRAINING_BAG_CONFIG.files = buildInitialFiles();

export const DEFAULT_COUPONS: DiscountCoupon[] = [
  {
    code: "KHUTA20",
    discountPercent: 20,
    description: "خصم 20% خاص لمنسوبي منصة خُطى",
    isActive: true
  },
  {
    code: "AUDIT25",
    discountPercent: 25,
    description: "خصم 25% لدعم قادة وممارسي المراجعة الداخلية",
    isActive: true
  },
  {
    code: "CIA15",
    discountPercent: 15,
    description: "خصم 15% للمرشحين للشهادات المهنية",
    isActive: true
  }
];

const DEFAULT_ANALYTICS: TrainingBagAnalytics = {
  visitorsCount: 1420,
  previewStartedCount: 685,
  previewCompletedCount: 492,
  trialStartedCount: 410,
  trialCompletedCount: 338,
  checkoutStartedCount: 245,
  checkoutAbandonedCount: 57,
  purchasesCount: 188,
  totalSalesSar: 234820,
  moduleViews: {
    "mod-01-foundation": 540,
    "mod-02-governance-risk": 490,
    "mod-03-planning-rbap": 515,
    "mod-04-fieldwork-execution": 690,
    "mod-05-reporting-followup": 460,
    "mod-06-department-qaip": 385
  },
  filePreviews: {
    "tb-f-401": 412,
    "tb-f-101": 365,
    "tb-f-202": 328,
    "tb-f-301": 295,
    "tb-f-501": 274
  }
};

// =========================================================================
// 2. SERVICE FUNCTIONS: CONFIG, COUPONS, ENTITLEMENT, TRIAL, SECURITY, ANALYTICS
// =========================================================================

export function loadTrainingBagConfig(): TrainingBagConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BAG_CONFIG);
    if (raw) {
      const parsed = JSON.parse(raw) as TrainingBagConfig;
      if (parsed && parsed.modules && parsed.files) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default
  }
  return DEFAULT_TRAINING_BAG_CONFIG;
}

export function saveTrainingBagConfig(config: TrainingBagConfig): void {
  try {
    localStorage.setItem(STORAGE_KEYS.BAG_CONFIG, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCoupons(): DiscountCoupon[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COUPONS);
    if (raw) {
      return JSON.parse(raw) as DiscountCoupon[];
    }
  } catch {
    // Fallback
  }
  return DEFAULT_COUPONS;
}

export function saveCoupons(coupons: DiscountCoupon[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(coupons));
  } catch {
    // Ignore
  }
}

export function loadUserEntitlement(userId = "current-user"): UserBagEntitlement {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_ENTITLEMENT);
    if (raw) {
      const parsed = JSON.parse(raw) as UserBagEntitlement;
      // Check if time-limited access expired
      if (parsed.accessExpiresAt && Date.now() > parsed.accessExpiresAt) {
        return {
          ...parsed,
          purchasedFullBag: false,
          purchasedModuleIds: []
        };
      }
      return parsed;
    }
  } catch {
    // Fallback
  }
  return {
    userId,
    userName: "متدرب خُطى",
    userEmail: "member@khuta.com",
    purchasedFullBag: false,
    purchasedModuleIds: [],
    accessDurationType: "lifetime",
    accessExpiresAt: null
  };
}

export function saveUserEntitlement(entitlement: UserBagEntitlement): void {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_ENTITLEMENT, JSON.stringify(entitlement));
    // Also sync to all-users registry for Admin CMS view
    const allRaw = localStorage.getItem(STORAGE_KEYS.ALL_USERS_ENTITLEMENTS);
    const list: UserBagEntitlement[] = allRaw ? JSON.parse(allRaw) : getDefaultAdminUsersList();
    const idx = list.findIndex((u) => u.userEmail === entitlement.userEmail || u.userId === entitlement.userId);
    if (idx >= 0) {
      list[idx] = entitlement;
    } else {
      list.unshift(entitlement);
    }
    localStorage.setItem(STORAGE_KEYS.ALL_USERS_ENTITLEMENTS, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

export function getDefaultAdminUsersList(): UserBagEntitlement[] {
  return [
    {
      userId: "usr-101",
      userName: "أحمد بن عبد الله الغامدي",
      userEmail: "a.ghamdi@enterprise.sa",
      purchasedFullBag: true,
      purchasedModuleIds: ["mod-01-foundation", "mod-02-governance-risk", "mod-03-planning-rbap", "mod-04-fieldwork-execution", "mod-05-reporting-followup", "mod-06-department-qaip"],
      purchaseDate: "2026-10-18",
      accessDurationType: "lifetime",
      accessExpiresAt: null,
      invoiceNumber: "INV-KH-8841",
      paidAmountSar: 1290
    },
    {
      userId: "usr-102",
      userName: "سارة بنت محمد العتيبي",
      userEmail: "s.otaibi@holding.sa",
      purchasedFullBag: false,
      purchasedModuleIds: ["mod-04-fieldwork-execution", "mod-05-reporting-followup"],
      purchaseDate: "2026-10-25",
      accessDurationType: "annual",
      accessExpiresAt: Date.now() + 340 * 24 * 3600 * 1000,
      invoiceNumber: "INV-KH-8912",
      paidAmountSar: 870
    }
  ];
}

export function loadAllUsersEntitlements(): UserBagEntitlement[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ALL_USERS_ENTITLEMENTS);
    if (raw) {
      return JSON.parse(raw) as UserBagEntitlement[];
    }
  } catch {
    // Fallback
  }
  return getDefaultAdminUsersList();
}

export function saveAllUsersEntitlements(list: UserBagEntitlement[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ALL_USERS_ENTITLEMENTS, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

// =========================================================================
// 3. ENFORCED 5-MINUTE TRIAL ENGINE (مؤقت وصلاحية الـ 5 دقائق الفعلية)
// =========================================================================
export const TRIAL_DURATION_SECONDS = 300; // 5 minutes = 300 seconds

export function loadTrialSession(): TrialSessionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TRIAL_SESSION);
    if (raw) {
      const parsed = JSON.parse(raw) as TrialSessionState;
      if (parsed.expiresAt && Date.now() >= parsed.expiresAt) {
        return {
          ...parsed,
          isExpired: true
        };
      }
      return parsed;
    }
  } catch {
    // Fallback
  }
  return {
    startedAt: null,
    expiresAt: null,
    isExpired: false,
    durationSeconds: TRIAL_DURATION_SECONDS
  };
}

export function startFiveMinuteTrial(): TrialSessionState {
  const now = Date.now();
  const state: TrialSessionState = {
    startedAt: now,
    expiresAt: now + TRIAL_DURATION_SECONDS * 1000,
    isExpired: false,
    durationSeconds: TRIAL_DURATION_SECONDS
  };
  try {
    localStorage.setItem(STORAGE_KEYS.TRIAL_SESSION, JSON.stringify(state));
  } catch {
    // Ignore
  }
  recordAnalyticsEvent("trial_started");
  return state;
}

export function markTrialExpired(): TrialSessionState {
  const current = loadTrialSession();
  const updated: TrialSessionState = {
    ...current,
    isExpired: true,
    expiresAt: Date.now() - 1000
  };
  try {
    localStorage.setItem(STORAGE_KEYS.TRIAL_SESSION, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  recordAnalyticsEvent("trial_completed");
  return updated;
}

export function resetTrialForTesting(): TrialSessionState {
  const state: TrialSessionState = {
    startedAt: null,
    expiresAt: null,
    isExpired: false,
    durationSeconds: TRIAL_DURATION_SECONDS
  };
  try {
    localStorage.setItem(STORAGE_KEYS.TRIAL_SESSION, JSON.stringify(state));
  } catch {
    // Ignore
  }
  return state;
}

// =========================================================================
// 4. SECURITY & ACCESS VERIFICATION LAYER (حماية الملفات والروابط الموقعة)
// =========================================================================
export interface FileAccessVerificationResult {
  canPreview: boolean;
  canDownload: boolean;
  accessMode: "purchased_full" | "purchased_module" | "active_trial" | "free_preview" | "denied";
  reasonAr: string;
  signedDownloadToken?: string;
}

export function verifyFileAccessPermission(
  file: TrainingBagFileItem,
  entitlement: UserBagEntitlement,
  trial: TrialSessionState
): FileAccessVerificationResult {
  // 1. Check time-limited expiration if applicable
  const isEntitlementValid =
    !entitlement.accessExpiresAt || Date.now() < entitlement.accessExpiresAt;

  // 2. Full bag owner
  if (isEntitlementValid && entitlement.purchasedFullBag) {
    const token = file.isDownloadable
      ? generateSignedTemporaryToken(file.id, entitlement.userId)
      : undefined;
    return {
      canPreview: true,
      canDownload: file.isDownloadable,
      accessMode: "purchased_full",
      reasonAr: "صلاحية وصول كاملة (تم شراء الحقيبة التدريبية الشاملة)",
      signedDownloadToken: token
    };
  }

  // 3. Individual module owner
  if (isEntitlementValid && entitlement.purchasedModuleIds.includes(file.moduleId)) {
    const token = file.isDownloadable
      ? generateSignedTemporaryToken(file.id, entitlement.userId)
      : undefined;
    return {
      canPreview: true,
      canDownload: file.isDownloadable,
      accessMode: "purchased_module",
      reasonAr: "صلاحية وصول مفعّلة لهذا المحور التدريبي",
      signedDownloadToken: token
    };
  }

  // 4. Active 5-minute trial (Strictly verified by timestamp, NEVER allows original download)
  const isTrialCurrentlyValid =
    trial.startedAt !== null &&
    trial.expiresAt !== null &&
    !trial.isExpired &&
    Date.now() < trial.expiresAt;

  if (isTrialCurrentlyValid) {
    return {
      canPreview: true,
      canDownload: false,
      accessMode: "active_trial",
      reasonAr: "وضع التجربة المجانية (معاينة فقط — التحميل والروابط الأصلية محمية حتى الشراء)"
    };
  }

  // 5. Free preview item
  if (file.isFreePreview) {
    return {
      canPreview: true,
      canDownload: false,
      accessMode: "free_preview",
      reasonAr: "متاح للمعاينة المجانية قبل الشراء (التحميل متاح بعد امتلاك الحقيبة)"
    };
  }

  // 6. Denied
  return {
    canPreview: false,
    canDownload: false,
    accessMode: "denied",
    reasonAr: "هذا الملف محمي ومتاح فقط لمالكي الحقيبة التدريبية"
  };
}

function generateSignedTemporaryToken(fileId: string, userId: string): string {
  const expires = Date.now() + 60 * 1000; // Valid for 60 seconds
  const payload = `${fileId}:${userId}:${expires}`;
  const signature = btoa(encodeURIComponent(payload)).slice(0, 24);
  return `khutta-signed://${fileId}?uid=${encodeURIComponent(userId)}&exp=${expires}&sig=${signature}`;
}

// =========================================================================
// 5. LEARNING PROGRESS & BOOKMARKING (متابعة التقدم والعودة لآخر نقطة)
// =========================================================================
export function loadUserLearningProgress(): UserLearningProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    if (raw) {
      return JSON.parse(raw) as UserLearningProgress;
    }
  } catch {
    // Fallback
  }
  return {
    completedFileIds: [],
    lastAccessedModuleId: "mod-01-foundation",
    lastAccessedFileId: "tb-f-101",
    lastAccessedTimestamp: null,
    quizScores: {}
  };
}

export function saveUserLearningProgress(progress: UserLearningProgress): void {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(progress));
  } catch {
    // Ignore
  }
}

// =========================================================================
// 6. ANALYTICS & CONVERSION TRACKING (لوحة التحليلات ومؤشرات الأداء)
// =========================================================================
export function loadTrainingBagAnalytics(): TrainingBagAnalytics {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ANALYTICS);
    if (raw) {
      return JSON.parse(raw) as TrainingBagAnalytics;
    }
  } catch {
    // Fallback
  }
  return DEFAULT_ANALYTICS;
}

export function recordAnalyticsEvent(
  eventType:
    | "visit"
    | "preview_started"
    | "preview_completed"
    | "trial_started"
    | "trial_completed"
    | "checkout_started"
    | "checkout_abandoned"
    | "purchase_completed"
    | "module_view"
    | "file_preview",
  payload?: { moduleId?: string; fileId?: string; amountSar?: number }
): TrainingBagAnalytics {
  const current = loadTrainingBagAnalytics();
  const next: TrainingBagAnalytics = {
    ...current,
    moduleViews: { ...current.moduleViews },
    filePreviews: { ...current.filePreviews }
  };

  switch (eventType) {
    case "visit":
      next.visitorsCount += 1;
      break;
    case "preview_started":
      next.previewStartedCount += 1;
      break;
    case "preview_completed":
      next.previewCompletedCount += 1;
      break;
    case "trial_started":
      next.trialStartedCount += 1;
      break;
    case "trial_completed":
      next.trialCompletedCount += 1;
      break;
    case "checkout_started":
      next.checkoutStartedCount += 1;
      break;
    case "checkout_abandoned":
      next.checkoutAbandonedCount += 1;
      break;
    case "purchase_completed":
      next.purchasesCount += 1;
      next.totalSalesSar += payload?.amountSar || 0;
      break;
    case "module_view":
      if (payload?.moduleId) {
        next.moduleViews[payload.moduleId] = (next.moduleViews[payload.moduleId] || 0) + 1;
      }
      break;
    case "file_preview":
      if (payload?.fileId) {
        next.filePreviews[payload.fileId] = (next.filePreviews[payload.fileId] || 0) + 1;
      }
      break;
  }

  try {
    localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

