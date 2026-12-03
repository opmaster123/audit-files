// src/data/stageDownloadableFilesData.ts
// Comprehensive downloadable files, templates, models, and charters for all 15 stages of the Internal Audit Roadmap (/map)

export interface StageDownloadableFile {
  id: string;
  titleAr: string;
  titleEn: string;
  category: string;
  description: string;
  format: "xlsx" | "docx" | "pdf" | "pptx" | "zip";
  fileName: string;
  fileSizeBytes: string;
  pagesOrSheetsCount: string;
  isFeatured?: boolean;
  contentSnippet: string;
}

export interface StageFilesPackage {
  stageNumber: number;
  stageTitle: string;
  stageShortTitle: string;
  tagline: string;
  packageZipName: string;
  packageTotalSize: string;
  totalFilesCount: number;
  files: StageDownloadableFile[];
}

export const STAGE_DOWNLOADABLE_FILES_DATABASE: Record<number, StageFilesPackage> = {
  // =========================================================================
  // STAGE 1: ابدأ رحلتك - التعريف بالمنصة وتحديد الأهداف
  // =========================================================================
  1: {
    stageNumber: 1,
    stageTitle: "المرحلة 1: التأسيس المعرفي وبناء العقلية المهنية | Foundational Knowledge & Mindset",
    stageShortTitle: "1. التأسيس المعرفي وبناء العقلية",
    tagline: "حزمة وثائق التأسيس وبناء العقلية المهنية ونماذج وقوالب العمل المهنية الـ 44 المعتمدة وشهادة الإتقان الرقمية.",
    packageZipName: "Stage_1_Foundation_and_Master_Templates_Vault.zip",
    packageTotalSize: "32.8 MB",
    totalFilesCount: 7,
    files: [
      {
        id: "f-s1-1",
        titleAr: "وثيقة خطة تطوير إدارة المراجعة ونموذج النضج المؤسسي",
        titleEn: "Internal Audit Department Development Plan & Maturity Model",
        category: "تطوير الإدارة",
        description: "خطة استراتيجية مؤسسية لتطوير نشاط المراجعة وتحديث العمليات الرقابية ورفع كفاءة الفريق.",
        format: "docx",
        fileName: "Internal_Audit_Department_Development_Plan_2026.docx",
        fileSizeBytes: "1.2 MB",
        pagesOrSheetsCount: "14 صفحة",
        isFeatured: true,
        contentSnippet: `وثيقة خطة تطوير إدارة المراجعة ونموذج النضج المؤسسي (GIAS 2024)
المؤسسة: شركة مساهمة سعودية • التاريخ: 2026
الهدف: رفع كفاءة نشاط المراجعة من مستوى الامتثال التقليدي إلى الشريك الاستراتيجي ومستشار القيمة (Value Driver).
المحاور:
1. تحديث الهيكل التنظيمي والميثاق الرقابي.
2. بناء مصفوفة الرقابة الداخلية المبنية على المخاطر (RCM).
3. تطبيق أتمتة الفحص والتحليل المستمر للبيانات.
4. قياس رضا لجنة المراجعة ومجلس الإدارة بصفة دورية.`,
      },
      {
        id: "f-s1-2",
        titleAr: "استمارة التقييم التشخيصي الذاتي للكفاءات الرقابية",
        titleEn: "Self-Diagnostic Audit Competencies Assessment Sheet",
        category: "التقييم الذاتي",
        description: "مصفوفة فحص الكفاءات في المعايير والحوكمة وإدارة المخاطر وأساليب الفحص الميداني.",
        format: "xlsx",
        fileName: "Self_Diagnostic_Assessment_Sheet.xlsx",
        fileSizeBytes: "520 KB",
        pagesOrSheetsCount: "4 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة قياس الفجوة المعرفية للمراجع الداخلي
محاور التقييم:
- معايير IIA GIAS 2024 الجديدة: [مستوى الفهم: 85%]
- إطار الرقابة الداخلية COSO: [مستوى الفهم: 90%]
- فحص العينات الإحصائية الرقابية: [مستوى الفهم: 75%]
- صياغة الملاحظات بالأركان الخمسة: [مستوى الفهم: 95%]`,
      },
      {
        id: "f-s1-3",
        titleAr: "دليل الاستخدام والتنقل في منصة خُطى للمراجعة الداخلية",
        titleEn: "Khuta Internal Audit Platform Complete User Navigation Guide",
        category: "أدلة إرشادية",
        description: "دليل شامل يشرح كيفية استكشاف الأدوات، تشغيل المحاكيات، وتوليد التقارير والمصفوفات.",
        format: "pdf",
        fileName: "Khuta_Platform_User_Guide.pdf",
        fileSizeBytes: "3.8 MB",
        pagesOrSheetsCount: "28 صفحة",
        contentSnippet: `دليل استخدام منصة خُطى للتدريب والاستشارات الرقابية
المحتويات:
1. جولة في واجهة المستخدم وقمرة القيادة.
2. محطات المسار الـ 11 وكيفية التنقل الحر وتتبع نسب الإنجاز.
3. تشغيل مصفوفات المخاطر والرقابة RCM وحاسبات العينات.
4. آليات تصدير التقارير وأوراق العمل المعتمدة.`,
      },
      {
        id: "f-s1-4",
        titleAr: "سجل تحديد أهداف التعلم وجدول ساعات التطوير المهني المستمر (CPE)",
        titleEn: "Learning Objectives Log & CPE Continuous Professional Development Schedule",
        category: "التطوير المهني",
        description: "جدول زمني لاحتساب ساعات التدريب المستمر وربطها بالشهادات المهنية (CIA, CISA, CRMA).",
        format: "xlsx",
        fileName: "CPE_Hours_Learning_Objectives.xlsx",
        fileSizeBytes: "640 KB",
        pagesOrSheetsCount: "3 شيتات عمل",
        contentSnippet: `سجل ساعات التطوير المهني المستمر CPE:
المسار الأول: معايير GIAS 2024 (12 ساعة)
المسار الثاني: فحص الدورات التشغيلية ومصفوفات RCM (24 ساعة)
المسار الثالث: كشف الاحتيال المالي واختبارات JET (18 ساعة)
المجموع المحقق: 54 ساعة معتمدة.`,
      },
      {
        id: "f-s1-5",
        titleAr: "خارطة طريق التأهيل المهني والترقي الوظيفي لمهنة المراجع الداخلي",
        titleEn: "Internal Audit Career Progression & Professional Pathways Roadmap",
        category: "مسارات مهنية",
        description: "مخطط بصري للمسار الوظيفي من مراجع مبتدئ إلى رئيس قطاع المراجعة الداخلية (CAE).",
        format: "pdf",
        fileName: "Internal_Audit_Career_Roadmap.pdf",
        fileSizeBytes: "2.1 MB",
        pagesOrSheetsCount: "12 صفحة",
        contentSnippet: `خارطة المسار المهني للمدقق الداخلي:
المستوى 1: مساعد مراجع (Staff Auditor)
المستوى 2: مراجع أول (Senior Auditor)
المستوى 3: مدير مهمة ومراجع رئيسي (Audit Manager / Lead)
المستوى 4: رئيس تنفيذي للمراجعة الداخلية (Chief Audit Executive - CAE)`,
      },
      {
        id: "f-s1-6",
        titleAr: "حزمة أدوات الانطلاق السريع والتعريف بالاختصاص الرقابي",
        titleEn: "Internal Audit Quick-Start Toolkit & Orientation Package",
        category: "حزم شاملة",
        description: "مجموعة نماذج إرشادية وتعاريف مصطلحات جاهزة للاستخدام في اليوم الأول للمراجع الجديد.",
        format: "zip",
        fileName: "Audit_Quick_Start_Toolkit.zip",
        fileSizeBytes: "7.2 MB",
        pagesOrSheetsCount: "حزمة ملفات",
        contentSnippet: `حزمة أدوات الانطلاق السريع للمراجع الداخلي:
- معجم المصطلحات الرقابية الأساسية.
- إقرار السرية والامتثال المهني.
- نموذج مقابلة التعارف مع مدراء الإدارات.
- قائمة الفحص المبدئي للبيئة الرقابية.`,
      },
      {
        id: "f-s1-7",
        titleAr: "حقيبة الـ 44 قالباً مهنياً ومستودع أوراق العمل الميدانية الكاملة (Master 44 Templates Suite)",
        titleEn: "Complete 44 Master Templates Suite & Operational Workpapers Vault",
        category: "حقيبة النماذج الشاملة",
        description: "الحقيبة التنفيذية الرقمية الكاملة التي تضم كافة النماذج الـ 44 المعتمدة لمراحل التأسيس والتخطيط والفحص الميداني والتقارير التنفيذية.",
        format: "zip",
        fileName: "Master_44_Internal_Audit_Templates_Suite.zip",
        fileSizeBytes: "14.8 MB",
        pagesOrSheetsCount: "44 قالباً معتمداً",
        isFeatured: true,
        contentSnippet: `حقيبة النماذج المهنية المعتمدة (+44 قالباً):
- نماذج التأسيس: ميثاق المراجعة، لائحة لجنة المراجعة، مصفوفة الصلاحيات DOA، إقرار الاستقلالية السنوي.
- نماذج التخطيط: سجل حصر الكون الرقابي، خريطة الحرارة، وثيقة الخطة السنوية RBAAP، موازنة الساعات.
- نماذج الفحص: إشعار المهمة، مصفوفات RCM القطاعية، ورقة العمل الميدانية القياسية WP-101، استمارة الفحص التتبعي.
- نماذج التقارير: التقرير التنفيذي للجنة المراجعة، مذكرات 5 C's، سجل خطة المعالجة CAP، ودليل الجودة QAIP.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 2: المعرفة المهنية والمعايير الدولية (GIAS 2024 & COSO)
  // =========================================================================
  2: {
    stageNumber: 2,
    stageTitle: "المرحلة 2: عقلية المراجع الداخلي والشك المهني",
    stageShortTitle: "2. عقلية المراجع والشك المهني",
    tagline: "حزمة أدوات التفكير النقدي والتحليلي، مصفوفة الشك المهني، ميثاق النزاهة والموضوعية، وقوائم مهارات التحقق وتثليث الأدلة.",
    packageZipName: "Stage_2_Professional_Knowledge_Standards_Package.zip",
    packageTotalSize: "21.6 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s2-1",
        titleAr: "المعايير العالمية للمراجعة الداخلية (IIA GIAS 2024) - الدليل الكامل",
        titleEn: "Global Internal Audit Standards (GIAS 2024) Complete Arabic Edition",
        category: "معايير دولية",
        description: "المجالات الخمسة والمبادئ الـ 15 والمعايير التفصيلية المعتمدة من معهد المدققين الداخليين IIA.",
        format: "pdf",
        fileName: "IIA_GIAS_2024_Complete_Standards.pdf",
        fileSizeBytes: "5.4 MB",
        pagesOrSheetsCount: "112 صفحة",
        isFeatured: true,
        contentSnippet: `المعايير العالمية للمراجعة الداخلية GIAS 2024:
المجال الأول: الغرض من المراجعة الداخلية (Purpose of Internal Auditing).
المجال الثاني: الأخلاقيات والمهنية (Ethics and Professionalism).
المجال الثالث: حوكمة نشاط المراجعة (Governing the Internal Audit Function).
المجال الرابع: إدارة نشاط المراجعة (Managing the Internal Audit Function).
المجال الخامس: أداء خدمات المراجعة الداخلية (Performing Internal Audit Services).`,
      },
      {
        id: "f-s2-2",
        titleAr: "مصفوفة مواءمة المعايير العالمية الجديدة 2024 وخطة التحول",
        titleEn: "GIAS 2024 Standards Alignment & Transition Action Matrix",
        category: "مصفوفات التحول",
        description: "مصفوفة فحص التوافق بين الممارسات الحالية ومتطلبات معايير 2024 وتحديد فجوات التطبيق.",
        format: "xlsx",
        fileName: "GIAS_2024_Alignment_Matrix.xlsx",
        fileSizeBytes: "1.8 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة مواءمة معايير 2024:
- المبدأ 1: إظهار النزاهة -> الإجراء: تحديث مدونة السلوك [مكتمل]
- المبدأ 2: الحفاظ على الموضوعية -> الإجراء: سياسة تعارض المصالح [مكتمل]
- المبدأ 6: تفويض مجلس الإدارة -> الإجراء: ميثاق المراجعة الجديد [قيد التحديث]
- المبدأ 9: تخطيط الموارد -> الإجراء: مصفوفة كفاءات الفريق [مكتمل]`,
      },
      {
        id: "f-s2-3",
        titleAr: "دليل تطبيق نموذج خطوط الدفاع الثلاثة في الحوكمة وإدارة المخاطر",
        titleEn: "IIA Three Lines Model Operational Implementation Guide",
        category: "أدلة الحوكمة",
        description: "شرح تفصيلي لتوزيع الأدوار بين الإدارة التنفيذية، وإدارة المخاطر والالتزام، والمراجعة الداخلية.",
        format: "docx",
        fileName: "Three_Lines_Model_Implementation_Guide.docx",
        fileSizeBytes: "1.1 MB",
        pagesOrSheetsCount: "18 صفحة",
        contentSnippet: `نموذج خطوط الدفاع الثلاثة IIA Three Lines Model:
- الخط الأول: إدارة العمليات التشغيلية (تطبيق الضوابط اليومية).
- الخط الثاني: إدارات المخاطر، الالتزام، والأمن السيبراني (الإشراف والدعم والتوجيه).
- الخط الثالث: المراجعة الداخلية المستقلة (تقديم التأكيد الموضوعي لمجلس الإدارة).`,
      },
      {
        id: "f-s2-4",
        titleAr: "إطار الرقابة الداخلية المتكامل COSO 2013 والمبادئ الـ 17",
        titleEn: "COSO Internal Control Integrated Framework & 17 Principles Handbook",
        category: "أطر الرقابة",
        description: "الدليل التطبيقي للمكونات الخمسة للرقابة الداخلية وكيفية ربطها ببيئة الأعمال السعودية.",
        format: "pdf",
        fileName: "COSO_Internal_Control_Framework_Manual.pdf",
        fileSizeBytes: "4.2 MB",
        pagesOrSheetsCount: "44 صفحة",
        contentSnippet: `مكونات إطار COSO الخمسة:
1. بيئة الرقابة (Control Environment) - المبادئ 1 إلى 5
2. تقييم المخاطر (Risk Assessment) - المبادئ 6 إلى 9
3. الأنشطة الرقابية (Control Activities) - المبادئ 10 إلى 12
4. المعلومات والاتصالات (Information & Communication) - المبادئ 13 إلى 15
5. أنشطة المراقبة (Monitoring Activities) - المبادئ 16 و17`,
      },
      {
        id: "f-s2-5",
        titleAr: "ميثاق وقواعد السلوك الأخلاقي والشك المهني المستقل",
        titleEn: "Internal Auditor Code of Ethics & Professional Skepticism Charter",
        category: "مواثيق الأخلاقيات",
        description: "وثيقة السلوك المهني الإلزامية التي يوقع عليها مراجعو الحسابات لضمان النزاهة والموضوعية.",
        format: "docx",
        fileName: "Audit_Ethics_and_Professional_Skepticism_Charter.docx",
        fileSizeBytes: "780 KB",
        pagesOrSheetsCount: "8 صفحات",
        contentSnippet: `مبادئ السلوك الأخلاقي والشك المهني:
1. النزاهة (Integrity): الصدق والأمانة وتجنب أي ممارسات تخل بالثقة العامة.
2. الموضوعية (Objectivity): الحياد التام وعدم الخضوع لأي ضغوط إدارية.
3. السرية (Confidentiality): حظر إفشاء معلومات المنشأة لأي طرف ثالث دون سند نظامي.
4. الكفاءة (Competency): مواصلة التعلم والتدريب المستمر وإتقان المعايير.`,
      },
      {
        id: "f-s2-6",
        titleAr: "دليل المقارنة التحليلية بين معايير 2017 ومعايير 2024 الجديدة",
        titleEn: "Comparative Analysis: 2017 IPPF vs. 2024 GIAS Standards",
        category: "أدلة مقارنة",
        description: "جدول تفصيلي يوضح كافة التغييرات الجوهرية والبنود الملغاة والمضافة في المعايير العالمية.",
        format: "pdf",
        fileName: "GIAS_2017_vs_2024_Comparison_Summary.pdf",
        fileSizeBytes: "2.6 MB",
        pagesOrSheetsCount: "22 صفحة",
        contentSnippet: `أبرز الفروقات الجوهرية بين معايير 2017 و2024:
- دمج المعايير التوجيهية والإلزامية في هيكل موحد خماسي المجالات.
- استحداث متطلبات تفصيلية صريحة لتعامل مجلس الإدارة مع المراجعة الداخلية.
- إلزامية مواءمة خطة المراجعة مع أهداف المنشأة الاستراتيجية ومخاطرها.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 3: التأسيس وبناء نشاط المراجعة الداخلية
  // =========================================================================
  3: {
    stageNumber: 3,
    stageTitle: "المرحلة 3: الحوكمة وإدارة المخاطر والرقابة الداخلية",
    stageShortTitle: "3. الحوكمة والمخاطر والرقابة",
    tagline: "حزمة أدوات الحوكمة المؤسسية، خطوط الدفاع الثلاثة، مكعب COSO، مصفوفات الرقابة (RCM)، وقوائم فحص كفاية التصميم وفاعلية التشغيل.",
    packageZipName: "Stage_3_Establishment_Charters_Package.zip",
    packageTotalSize: "19.8 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s3-1",
        titleAr: "ميثاق المراجعة الداخلية المعتمد وفق معايير GIAS 2024 ولائحة الشركات",
        titleEn: "Internal Audit Charter (Mandatory Template - Board Approved)",
        category: "مواثيق معتمدة",
        description: "الميثاق الأساسي الذي يحدد الغرض والصلاحيات والمسؤوليات والتبعية المزدوجة لنشاط المراجعة.",
        format: "docx",
        fileName: "Internal_Audit_Charter_Mandatory_Template.docx",
        fileSizeBytes: "980 KB",
        pagesOrSheetsCount: "16 صفحة",
        isFeatured: true,
        contentSnippet: `ميثاق المراجعة الداخلية المعتمد (Internal Audit Charter):
الباب الأول: الغرض والرسالة الرقابية المستقلة.
الباب الثاني: التبعية التنظيمية (التبعية الوظيفية لمجلس الإدارة / لجنة المراجعة، والإدارية للرئيس التنفيذي).
الباب الثالث: صلاحيات الوصول غير المقيد للوثائق والأنظمة والسجلات والموظفين.
الباب الرابع: نطاق خدمات التأكيد والاستشارات.
الباب الخامس: متطلبات توكيد الجودة والامتثال للمعايير.`,
      },
      {
        id: "f-s3-2",
        titleAr: "لائحة عمل وميثاق لجنة المراجعة المنبثقة عن مجلس الإدارة (أطر الحوكمة و IIA)",
        titleEn: "Audit Committee Charter & Governance Regulations (IIA & Governance Standards)",
        category: "لوائح حوكمة",
        description: "لائحة حوكمة معتمدة تنظم تشكيل واختصاصات وصلاحيات واجتماعات لجنة المراجعة.",
        format: "docx",
        fileName: "Audit_Committee_Charter_Governance_Framework.docx",
        fileSizeBytes: "1.3 MB",
        pagesOrSheetsCount: "20 صفحة",
        isFeatured: true,
        contentSnippet: `لائحة عمل لجنة المراجعة (Audit Committee Charter):
- تشكيل اللجنة واستقلال أعضائها وخبراتهم المالية والمحاسبية.
- مسؤوليات اللجنة تجاه القوائم المالية والتقارير المحاسبية.
- الإشراف المباشر على إدارة المراجعة الداخلية وتعيين وتقييم رئيس المراجعة.
- التوصية بتعيين مراجع الحسابات الخارجي ومتابعة تقاريره.`,
      },
      {
        id: "f-s3-3",
        titleAr: "دليل سياسات وإجراءات المراجعة الداخلية الموحد (Manual SOPs)",
        titleEn: "Comprehensive Internal Audit Policies & Procedures Manual",
        category: "أدلة تشغيلية",
        description: "دليل تشغيلي متكامل يضم كافة الإجراءات ونماذج العمل المعتمدة لإدارة المراجعة الداخلية.",
        format: "docx",
        fileName: "Internal_Audit_Policies_and_Procedures_Manual.docx",
        fileSizeBytes: "3.2 MB",
        pagesOrSheetsCount: "68 صفحة",
        contentSnippet: `دليل سياسات وإجراءات المراجعة الداخلية:
القسم 1: سياسات التخطيط وإعداد الخطة السنوية.
القسم 2: إجراءات تنفيذ المهام الميدانية وأوراق العمل.
القسم 3: ضوابط إعداد وتداول وتوزيع التقارير.
القسم 4: سياسة متابعة إغلاق التوصيات وتصعيد التأخير.
القسم 5: برنامج إدارة وتوكيد جودة أعمال المراجعة.`,
      },
      {
        id: "f-s3-4",
        titleAr: "مصفوفة الصلاحيات وتفويض المسؤوليات DOA للتدقيق والرقابة",
        titleEn: "Internal Audit Delegation of Authority (DOA) Matrix",
        category: "مصفوفات صلاحيات",
        description: "مصفوفة تحدد مستويات الاعتماد لإصدار التقارير، تعيين الموظفين، والميزانيات الرقابية.",
        format: "xlsx",
        fileName: "Audit_Delegation_of_Authority_Matrix.xlsx",
        fileSizeBytes: "890 KB",
        pagesOrSheetsCount: "4 شيتات عمل",
        contentSnippet: `مصفوفة تفويض الصلاحيات (DOA):
- اعتماد الخطة السنوية: مجلس الإدارة بتوصية لجنة المراجعة.
- اعتماد تقرير المهمة الميدانية: رئيس قطاع المراجعة الداخلية (CAE).
- صرف ميزانية التدريب والاستشارات: الرئيس التنفيذي ولجنة المراجعة.
- تعيين كبار مراجعي الفريق: رئيس المراجعة بالتنسيق مع الموارد البشرية.`,
      },
      {
        id: "f-s3-5",
        titleAr: "نموذج إقرار سرية المعلومات واستقلالية المراجع وتعارض المصالح السنوي",
        titleEn: "Annual Conflict of Interest & Independence Declaration Form",
        category: "إقرارات سنوية",
        description: "نموذج قانوني إلزامي يوقعه كافة أعضاء فريق المراجعة سنوياً للإفصاح عن أي تعارض مصالح.",
        format: "docx",
        fileName: "Conflict_of_Interest_Independence_Declaration.docx",
        fileSizeBytes: "540 KB",
        pagesOrSheetsCount: "5 صفحات",
        contentSnippet: `إقرار الاستقلالية وعدم تعارض المصالح السنوي:
أقر أنا الموقع أدناه، مراجع داخلي بالمنشأة، بأنني:
1. لا أملك أي مصالح مالية أو تجارية أو صلات قرابة تعيق موضوعيتي.
2. لم أشارك في إدارة أو تشغيل أي إدارة خضعت لمراجعتي خلال الـ 12 شهراً الماضية.
3. ألتزم بحماية سرية البيانات والوثائق والمعلومات التي اطلعت عليها بحكم وظيفتي.`,
      },
      {
        id: "f-s3-6",
        titleAr: "استبيان التقييم السنوي لأداء وفاعلية لجنة المراجعة المستقلة",
        titleEn: "Annual Audit Committee Performance & Effectiveness Self-Evaluation Questionnaire",
        category: "نماذج تقييم",
        description: "استمارة تقييم نضج وفاعلية اجتماعات وقرارات لجنة المراجعة وفق معايير الحوكمة الدولية.",
        format: "xlsx",
        fileName: "Audit_Committee_Effectiveness_Evaluation.xlsx",
        fileSizeBytes: "720 KB",
        pagesOrSheetsCount: "3 شيتات عمل",
        contentSnippet: `استبيان تقييم أداء لجنة المراجعة:
- فاعلية دراسة القوائم المالية والملاحظات المحاسبية: 4.8 / 5
- كفاية الدعم المقدم لنشاط المراجعة الداخلية: 4.9 / 5
- مراقبة كفاءة مراجع الحسابات الخارجي: 4.7 / 5
- الالتزام بنظام الشركات ولوائح هيئة السوق المالية: 5.0 / 5`,
      },
    ],
  },

  // =========================================================================
  // STAGE 4: التخطيط المبني على المخاطر وإعداد الخطة السنوية
  // =========================================================================
  4: {
    stageNumber: 4,
    stageTitle: "المرحلة 4: فهم العمليات ورسم تدفق العمل وتشغيل الإدارات الـ 16 | Process Understanding, 16 Depts & SOD",
    stageShortTitle: "4. فهم العمليات وتشغيل الإدارات الـ 16",
    tagline: "حزمة قوالب خرائط العمليات (BPMN)، مصفوفة SIPOC، الدليل التشغيلي للإدارات الـ 16، مصفوفة الفصل بين المهام (SOD)، وبنك الثغرات والاحتيال التشغيلي.",
    packageZipName: "Stage_4_Process_Mapping_16Departments_SOD_Package.zip",
    packageTotalSize: "32.5 MB",
    totalFilesCount: 7,
    files: [
      {
        id: "f-s4-1",
        titleAr: "حقيبة قوالب رسم خرائط العمليات ومسارات السباحة (Flowcharts & Swimlanes Kit)",
        titleEn: "Process Flowcharts & Swimlanes Standard Templates (Visio / PPTX)",
        category: "خرائط التدفق",
        description: "مكتبة رموز قياسية متكاملة وقوالب جاهزة لرسم مسارات العمليات وبوابات اتخاذ القرار.",
        format: "pptx",
        fileName: "Process_Flowchart_Swimlane_Master_Templates.pptx",
        fileSizeBytes: "4.2 MB",
        pagesOrSheetsCount: "18 شريحة تفاعلية",
        isFeatured: true,
        contentSnippet: `مكتبة رموز وإطارات تدفق العمليات:
- مسارات السباحة (Swimlanes) لربط المشتريات والمالية والمستودعات.
- بوابات القرار ومعايير التحقق الآلي واليدوي.
- نقاط توثيق المدخلات والمخرجات وأرقام المستندات.`,
      },
      {
        id: "f-s4-2",
        titleAr: "مصفوفة SIPOC الشاملة لتشريح العمليات الكبرى (SIPOC Matrix Master)",
        titleEn: "End-to-End SIPOC Process Anatomy Master Workbook",
        category: "تشريح العمليات",
        description: "شيت إكسيل احترافي لحصر الموردين، المدخلات، خطوات العملية، المخرجات، والعملاء لكافة القطاعات.",
        format: "xlsx",
        fileName: "SIPOC_Process_Analysis_Matrix.xlsx",
        fileSizeBytes: "1.9 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة SIPOC لدورات الأعمال:
1. دورة المشتريات حتى السداد (Procure-to-Pay).
2. دورة المبيعات والتحصيل (Order-to-Cash).
3. دورة التوظيف والرواتب (Hire-to-Retire).
4. دورة القيود والتقارير المالية (Record-to-Report).`,
      },
      {
        id: "f-s4-3",
        titleAr: "الدليل التشغيلي المرجعي لـ 16 إدارة مؤسسية كبرى (16 Enterprise Departments Operational & SOD Guide)",
        titleEn: "Comprehensive Operational, SOD & Audit Manual for 16 Enterprise Departments",
        category: "أدلة الإدارات",
        description: "دليل مرجعي شامل يوضح دورات العمل، المخاطر الشائعة، مصفوفة الفصل بين المهام (SOD)، ونقاط الفحص الرقابي في 16 إدارة حيوية.",
        format: "docx",
        fileName: "16_Departments_Operations_SOD_and_Audit_Guide.docx",
        fileSizeBytes: "6.8 MB",
        pagesOrSheetsCount: "64 صفحة",
        isFeatured: true,
        contentSnippet: `الدليل التشغيلي لإدارات المنشأة الـ 16:
- سلاسل الإمداد، الخزينة، الموارد البشرية، المبيعات والائتمان، المستودعات، الأمن السيبراني.
- تقنية المعلومات، إدارة المشاريع، الحوكمة والمخاطر، الشؤون القانونية، علاقات المستثمرين، الجودة، المرافق.
- التحول الرقمي والأتمتة، تجربة العملاء، البحث والتطوير والابتكار، الاستدامة والحوكمة البيئية والاجتماعية (ESG).
- مصفوفة الفصل بين المهام (SOD) والأدوار الأربعة (الاعتماد، الحيازة، التسجيل، المطابقة).`,
      },
      {
        id: "f-s4-4",
        titleAr: "دليل إجراء المقابلات الاستكشافية واختبار السير في الإجراء (Walkthrough Test Protocol)",
        titleEn: "Process Walkthrough Field Interview Guide & Testing Template",
        category: "المقابلات الميدانية",
        description: "استمارة أسئلة المقابلات الميدانية وبروتوكول تتبع المعاملة الواحدة خطوة بخطوة من البداية للنهاية.",
        format: "docx",
        fileName: "Walkthrough_Interview_Guide_and_Testing_Sheet.docx",
        fileSizeBytes: "2.1 MB",
        pagesOrSheetsCount: "16 صفحة",
        contentSnippet: `بروتوكول اختبار السير في الإجراء (Walkthrough):
- أسئلة المقابلة مع مديري الإدارات ورؤساء الأقسام.
- فحص العينة الميدانية ومطابقة الشرح الشفهي مع الواقع وسجلات النظام.
- توثيق الاختناقات وفجوات فصل المهام.`,
      },
      {
        id: "f-s4-5",
        titleAr: "مصفوفة بوابات اتخاذ القرار وجدول تفويض الصلاحيات (Decision Gates & DOA Matrix)",
        titleEn: "Process Decision Gates & Delegation of Authority Framework",
        category: "بوابات القرار",
        description: "مصفوفة معتمدة لتحديد السقوف المالية وحدود التوقيع والاعتماد لكل عملية تشغيلية بالمنشأة.",
        format: "xlsx",
        fileName: "Decision_Gates_and_DOA_Matrix.xlsx",
        fileSizeBytes: "1.4 MB",
        pagesOrSheetsCount: "5 شيتات عمل",
        contentSnippet: `مصفوفة الصلاحيات وبوابات القرار:
- الصلاحيات المالية: مدير الإدارة حتى 20,000 ريال، الرئيس التنفيذي حتى 200,000 ريال.
- بوابات العقود: إلزام مراجعة الإدارة القانونية لأي عقد يتجاوز مدته 12 شهراً.
- بوابات الائتمان: عدم منح ائتمان آجل بدون دراسة ملاءة معتمدة من لجنة الائتمان.`,
      },
      {
        id: "f-s4-6",
        titleAr: "نموذج خريطة تدفق المستندات والبيانات والمطابقة الثلاثية (Document Flow & 3-Way Match)",
        titleEn: "Document & Data Flow Diagram (DFD) & 3-Way Match Audit Program",
        category: "تدفق المستندات",
        description: "نموذج تتبع دورة المستندات الورقية والرقمية وفحص شروط المطابقة الثلاثية في نظام ERP.",
        format: "xlsx",
        fileName: "Document_Flow_and_3Way_Match_Audit_Program.xlsx",
        fileSizeBytes: "1.2 MB",
        pagesOrSheetsCount: "4 شيتات عمل",
        contentSnippet: `برنامج فحص تدفق المستندات:
- التحقق من المطابقة الآلية بين أمر الشراء (PO) وسند الاستلام (GRN) وفاتورة المورد.
- تتبع مسار المراجعة الرقمي (Audit Trail) وكشف التعديلات اليدوية بأثر رجعي.
- كشف ومنع تكرار سداد الفواتير المسددة مسبقاً.`,
      },
      {
        id: "f-s4-7",
        titleAr: "مصفوفة التعارض وتضارب المصالح للفصل بين المهام وبنك الثغرات (SOD Conflict Matrix & Operational Vulnerabilities Bank)",
        titleEn: "Segregation of Duties (SOD) Conflict Matrix & Operational Fraud Vulnerabilities Bank",
        category: "الفصل بين المهام والثغرات",
        description: "مصفوفة كشف التعارضات السامة بين الصلاحيات (Authorization, Custody, Recording, Reconciliation) وبنك يضم +60 ثغرة تشغيلية واحتيالية ومؤشرات الخطر الحمر.",
        format: "xlsx",
        fileName: "SOD_Conflict_Matrix_and_Operational_Vulnerabilities_Bank.xlsx",
        fileSizeBytes: "3.1 MB",
        pagesOrSheetsCount: "7 شيتات عمل تفاعلية",
        isFeatured: true,
        contentSnippet: `مصفوفة الفصل بين المهام (SOD) وبنك الثغرات التشغيلية:
- حصر التوليفات السامة (Toxic Combinations): اعتماد الشراء مع استلام البضاعة، إدخال الموردين مع سداد الفواتير، تعديل الرواتب مع كشوف الحسابات.
- بنك الثغرات: كشف المورد الوهمي (Ghost Vendor)، التلاعب في أوامر التغيير، تضخيم أرصدة المخزون، وتحويلات الخزينة غير المطابقة.
- إجراءات الفحص الميداني: مطابقة العناوين الوطنية وأرقام الحسابات البنكية للموردين مع سجلات موظفي المشتريات.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 5: فحص وتقييم أنظمة الرقابة الداخلية
  // =========================================================================
  5: {
    stageNumber: 5,
    stageTitle: "المرحلة 5: فحص وتقييم أنظمة الرقابة الداخلية وبناء مصفوفة RCM",
    stageShortTitle: "5. فحص الرقابة ومصفوفة RCM",
    tagline: "حزمة قوالب مصفوفة RCM، اختبارات كفاية التصميم ToD وفاعلية التشغيل ToE، مصفوفة فصل المهام SoD، وفحص الصلاحيات والضوابط الآلية.",
    packageZipName: "Stage_5_Controls_Evaluation_RCM_Package.zip",
    packageTotalSize: "26.8 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s5-1",
        titleAr: "مصفوفة المخاطر والضوابط الرقابية الشاملة (Enterprise RCM Master)",
        titleEn: "Enterprise Risk & Control Matrix (RCM) Master Framework (12 Departments)",
        category: "مصفوفات RCM",
        description: "القالب الاحترافي الكامل لهندسة مصفوفة RCM بربط الأهداف والمخاطر والضوابط وإجراءات الاختبار.",
        format: "xlsx",
        fileName: "Enterprise_Risk_and_Control_Matrix_Master.xlsx",
        fileSizeBytes: "3.8 MB",
        pagesOrSheetsCount: "12 شيت عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة RCM المؤسسية المتكاملة:
- تعريف الخطر والهدف الرقابي والضابط المسؤول.
- تصنيف الضابط: وقائي/كاشف • يدوي/آلي • دورية التطبيق.
- إجراءات اختبار كفاية التصميم (ToD) واختبار فاعلية التشغيل (ToE).`,
      },
      {
        id: "f-s5-2",
        titleAr: "برنامج وأوراق عمل اختبار كفاية التصميم الرقابي (Test of Design - ToD Protocol)",
        titleEn: "Test of Control Design (ToD) Evaluation Protocol & Working Papers",
        category: "كفاية التصميم",
        description: "دليل فحص ومقارنة الضوابط المكتوبة بالسياسات والإجراءات للتأكد من قدرتها المنطقية على منع الخطر.",
        format: "docx",
        fileName: "Test_of_Design_ToD_Evaluation_Protocol.docx",
        fileSizeBytes: "1.8 MB",
        pagesOrSheetsCount: "14 صفحة",
        isFeatured: true,
        contentSnippet: `بروتوكول اختبار كفاية التصميم (ToD):
1. هل الضابط موجود ومكتوب بوضوح في السياسة والإجراءات؟
2. هل يحدد الضابط بدقة: من ينفذ، متى، كيف، وأين؟
3. هل يوفر الضابط وسيلة إثبات موثقة يمكن فحصها لاحقاً؟`,
      },
      {
        id: "f-s5-3",
        titleAr: "سجل اختبار فاعلية التشغيل الميداني وحساب العينات (Test of Operating Effectiveness - ToE)",
        titleEn: "Test of Operating Effectiveness (ToE) Matrix & Sampling Execution Log",
        category: "فاعلية التشغيل",
        description: "شيت إكسيل لتسجيل نتائج فحص العينات الميدانية ومطابقة استمرارية تطبيق الضابط طوال فترة التدقيق.",
        format: "xlsx",
        fileName: "Test_of_Operating_Effectiveness_ToE_Log.xlsx",
        fileSizeBytes: "2.4 MB",
        pagesOrSheetsCount: "8 شيتات عمل",
        isFeatured: true,
        contentSnippet: `سجل فحص فاعلية التشغيل (ToE):
- حجم المجتمع: 2,400 معاملة • حجم العينة المختارة: 45 معاملة.
- عدد الانحرافات المرصودة: 2 استثناء بدون توقيع مفوض.
- النتيجة الرقابية: الضابط غير فعال تشغيلياً (Operating Deficiency).`,
      },
      {
        id: "f-s5-4",
        titleAr: "مصفوفة تعارض الصلاحيات وفصل المهام في أنظمة ERP (SoD Conflict Matrix)",
        titleEn: "Segregation of Duties (SoD) Conflict Rules Matrix for Enterprise Systems",
        category: "فصل المهام SoD",
        description: "قاعدة بيانات الصلاحيات المتعارضة في أنظمة ERP (SAP, Oracle, Odoo) لمنع الجمع بين وظائف حرجة.",
        format: "xlsx",
        fileName: "ERP_Segregation_of_Duties_SoD_Conflict_Matrix.xlsx",
        fileSizeBytes: "2.1 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        contentSnippet: `مصفوفة تعارض الصلاحيات SoD:
- تعارض حرج: الجمع بين إنشاء مورد جديد واعتماد أمر الشراء.
- تعارض حرج: الجمع بين إنشاء قيد الصرف واعتماد التحويل البنكي.
- تعارض تشغيلي: الجمع بين استلام المخزون وإجراء التعديلات الجردية.`,
      },
      {
        id: "f-s5-5",
        titleAr: "برنامج تدقيق مصفوفة تفويض الصلاحيات والحسابات الممتازة (DOA & Superuser Audit)",
        titleEn: "Delegation of Authority (DOA) & IT Privileged Access Rights Audit Program",
        category: "فحص الصلاحيات",
        description: "برنامج فحص مطابقة حدود التوقيع على أرض الواقع مع الصلاحيات الممنوحة لحسابات الأدمن والنظام.",
        format: "docx",
        fileName: "DOA_and_Superuser_Access_Audit_Program.docx",
        fileSizeBytes: "1.5 MB",
        pagesOrSheetsCount: "12 صفحة",
        contentSnippet: `برنامج فحص الصلاحيات والاعتمادات:
- مطابقة حدود التوقيع المالي المنفذ بالنظام مع مصفوفة DOA المعتمدة.
- حصر ومراجعة حسابات السوبر أدمن والوصول المباشر لقواعد البيانات.
- التحقق من إلغاء حسابات الموظفين المستقيلين خلال 24 ساعة.`,
      },
      {
        id: "f-s5-6",
        titleAr: "دليل تصنيف الثغرات وأوجه القصور الرقابية (Control Deficiencies Severity Framework)",
        titleEn: "Control Deficiencies Classification Framework (Deficiency, Significant, Material Weakness)",
        category: "تصنيف الثغرات",
        description: "دليل معياري لتصنيف الملاحظات الرقابية وفق معايير COSO و SOX و GIAS وتحديد مستوى التصعيد.",
        format: "docx",
        fileName: "Control_Deficiencies_Severity_Classification_Guide.docx",
        fileSizeBytes: "1.3 MB",
        pagesOrSheetsCount: "10 صفحات",
        contentSnippet: `تصنيف الثغرات وأوجه القصور الرقابية:
- قصور رقابي بسيط (Deficiency): لا يهدد الأهداف الجوهرية.
- قصور جوهري (Significant Deficiency): يستحق اهتمام لجنة المراجعة.
- ضعف مادي حرج (Material Weakness): احتمال جوهري لحدوث تحريف مالي دون كشفه.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 6: التقارير والتوصيات والمتابعة
  // =========================================================================
  6: {
    stageNumber: 6,
    stageTitle: "المرحلة 6: التخطيط المبني على المخاطر وإعداد الخطة السنوية وبرامج الفحص",
    stageShortTitle: "6. التخطيط بالمخاطر",
    tagline: "حزمة قوالب الخطة السنوية المبنية على المخاطر، سجل مجتمع المراجعة، مذكرة تخطيط المهمة EPM، برنامج المراجعة الميداني، وحاسبة الموارد والساعات.",
    packageZipName: "Stage_6_Risk_Based_Planning_Package.zip",
    packageTotalSize: "27.4 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s6-1",
        titleAr: "وثيقة خطة المراجعة السنوية المبنية على المخاطر المعتمدة (Risk-Based Annual Audit Plan - RBAAP)",
        titleEn: "Risk-Based Annual Internal Audit Plan (RBAAP) Charter & Strategy Document",
        category: "الخطة السنوية",
        description: "النموذج الرسمي الشامل للخطة السنوية المقدمة للاعتماد من لجنة المراجعة ومجلس الإدارة.",
        format: "docx",
        fileName: "Risk_Based_Annual_Audit_Plan_RBAAP_Master.docx",
        fileSizeBytes: "3.2 MB",
        pagesOrSheetsCount: "28 صفحة",
        isFeatured: true,
        contentSnippet: `خطة المراجعة السنوية المبنية على المخاطر RBAAP:
1. المنهجية المتبعة في حصر مجتمع المراجعة ومواءمة شهية المخاطر.
2. جدول المهام الرقابية الموزعة على الفصول الأربعة (Q1, Q2, Q3, Q4).
3. تحليل ساعات العمل والميزانية التقديرية ومتطلبات الاستعانة بالخبراء.
4. آليات التخطيط الديناميكي المتدحرج والتحديث ربع السنوي.`,
      },
      {
        id: "f-s6-2",
        titleAr: "سجل مجتمع المراجعة ومصفوفة تقييم وخريطة الحرارة 5x5 (Audit Universe & Heat Map)",
        titleEn: "Enterprise Audit Universe & 5x5 Inherent/Residual Risk Heatmap Engine",
        category: "مجتمع المراجعة",
        description: "شيت إكسيل تفاعلي لحصر الكيانات القابلة للتدقيق واحتساب درجات الخطر وتوليد خريطة الحرارة.",
        format: "xlsx",
        fileName: "Audit_Universe_and_5x5_Heatmap_Engine.xlsx",
        fileSizeBytes: "2.6 MB",
        pagesOrSheetsCount: "8 شيتات عمل",
        isFeatured: true,
        contentSnippet: `سجل مجتمع المراجعة الشامل (Audit Universe):
- حصر 85 كياناً تشغيلياً وتقنياً ومالياً وفروعاً وسلاسل إمداد.
- معادلة الخطر: الخطر المتأصل (الأثر x الاحتمالية) مقابل فاعلية الضوابط = الخطر المتبقي.
- دورات الفحص المعتمدة: الخطر الحرج (سنوي)، العالي (كل سنتين)، المتوسط (كل 3 سنوات).`,
      },
      {
        id: "f-s6-3",
        titleAr: "مذكرة تخطيط المهمة الفردية وتحديد النطاق (Engagement Planning Memo - EPM)",
        titleEn: "Engagement Planning Memorandum (EPM) & Scope Boundary Document",
        category: "تخطيط المهمة",
        description: "وثيقة تخطيط المهمة التفصيلية لتحديد الأهداف، النطاق (In/Out of Scope)، والمعايير المرجعية.",
        format: "docx",
        fileName: "Engagement_Planning_Memorandum_EPM.docx",
        fileSizeBytes: "1.9 MB",
        pagesOrSheetsCount: "14 صفحة",
        isFeatured: true,
        contentSnippet: `مذكرة تخطيط المهمة الفردية (EPM):
- اسم المهمة: مراجعة دورة المشتريات والتعاقدات للربع الثاني.
- أهداف المهمة: تقديم تأكيد معقول حول كفاية الضوابط وسلامة الترسيات.
- نطاق المهمة: المعاملات المنفذة بين 1 يناير و 30 يونيو 2026.
- الحدود المستبعدة (Out of Scope): مشتريات الأصول الرأسمالية الضخمة (>5 ملايين).`,
      },
      {
        id: "f-s6-4",
        titleAr: "برنامج المراجعة الميداني التفصيلي وإجراءات الاختبار (Detailed Audit Program)",
        titleEn: "Detailed Fieldwork Audit Program & Step-by-Step Testing Procedures",
        category: "برامج المراجعة",
        description: "برنامج تدقيق إجرائي يربط أهداف ومخاطر المهمة بخطوات الاختبار وأساليب الفحص والساعات المقدرة.",
        format: "xlsx",
        fileName: "Detailed_Fieldwork_Audit_Program.xlsx",
        fileSizeBytes: "2.1 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        contentSnippet: `برنامج المراجعة الميداني:
- الخطوة 1: فحص عينة من 30 أمر شراء للتأكد من وجود 3 عروض أسعار [الأسلوب: فحص مستندي].
- الخطوة 2: اختبار إعدادات نظام ERP لمنع تعديل أوامر الشراء بعد الاعتماد [الأسلوب: إعادة أداء].
- الخطوة 3: مطابقة سندات الاستلام المخزني مع فواتير الموردين [الأسلوب: مطابقة آلية].`,
      },
      {
        id: "f-s6-5",
        titleAr: "نموذج حساب الطاقة الاستيعابية وتوزيع الساعات والموارد (Audit Capacity Planning)",
        titleEn: "Internal Audit Resource Capacity Planning & Skills Allocation Model",
        category: "حساب الموارد",
        description: "أداة إكسيل متقدمة لحساب صافي الساعات الرقابية المتاحة للفريق ومطابقتها مع ساعات الخطة.",
        format: "xlsx",
        fileName: "Audit_Team_Capacity_and_Resource_Allocation.xlsx",
        fileSizeBytes: "1.4 MB",
        pagesOrSheetsCount: "5 شيتات عمل",
        contentSnippet: `حساب الطاقة الاستيعابية لفريق التدقيق (5 مراجعين):
- إجمالي الساعات السنوية المتاحة: 9,600 ساعة عمل.
- ساعات الإجازات، التدريب، والشؤون الإدارية: 2,100 ساعة.
- صافي ساعات التدقيق المباشر المتاحة: 7,500 ساعة.
- الساعات المخصصة لمهام الخطة: 7,150 ساعة [هامش طوارئ واحتياطي: 350 ساعة].`,
      },
      {
        id: "f-s6-6",
        titleAr: "دليل تحديد معايير التقييم والمقارنة المرجعية (Evaluation Criteria & Benchmarking)",
        titleEn: "Audit Evaluation Criteria Identification & Benchmarking Reference Manual",
        category: "معايير التقييم",
        description: "دليل مهني لتحديد المعايير المرجعية الصالحة للحكم على العمليات والاتفاق المسبق عليها مع الإدارة.",
        format: "docx",
        fileName: "Audit_Evaluation_Criteria_and_Benchmarking_Guide.docx",
        fileSizeBytes: "1.1 MB",
        pagesOrSheetsCount: "9 صفحات",
        contentSnippet: `معايير التقييم والحكم الرقابي المعتمدة:
1. اللوائح والسياسات الداخلية المعتمدة للمنشأة.
2. القوانين والتشريعات الإلزامية (نظام العمل، هيئة الزكاة ZATCA، البنك المركزي).
3. المعايير الدولية المهنية (COSO, ISO 9001, GIAS 2024).
4. الممارسات القياسية الرائدة في الصناعة (Best Practices).`,
      },
    ],
  },

  // =========================================================================
  // STAGE 7: تقييم وتوكيد الجودة والتحسين المستمر (QAIP)
  // =========================================================================
  7: {
    stageNumber: 7,
    stageTitle: "المرحلة 7: تنفيذ المهمات الميدانية - برامج المراجعة، أوراق العمل، الاختبارات، والأدلة وصياغة (5 C's)",
    stageShortTitle: "7. تنفيذ المهمات الميدانية",
    tagline: "حزمة خطاب التكليف، أوراق العمل 5Cs، حاسبة العينات، سجل الأدلة، ومصفوفة RCM التفصيلية.",
    packageZipName: "Stage_7_Fieldwork_Execution_Workpapers_Package.zip",
    packageTotalSize: "23.4 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s5-1",
        titleAr: "إخطار بدء مهمة المراجعة الداخلية الميدانية (Engagement Letter)",
        titleEn: "Internal Audit Engagement Letter & Official Announcement Notice",
        category: "خطابات تكليف",
        description: "الخطاب الرسمي المرسل للإدارة الخاضعة للمراجعة لتحديد الأهداف والنطاق وجدول الزيارة.",
        format: "docx",
        fileName: "Engagement_Letter_and_Audit_Announcement.docx",
        fileSizeBytes: "680 KB",
        pagesOrSheetsCount: "6 صفحات",
        isFeatured: true,
        contentSnippet: `إخطار بدء مهمة المراجعة الداخلية الميدانية:
إلى: مدير عام الإدارة المالية • التاريخ: 2026
الموضوع: بدء مهمة مراجعة دورة المدفوعات والخزينة لعام 2025/2026.
فريق العمل المكلف: فيصل الشمري (رئيس المهمة)، سارة القحطاني (مراجع أول).
تاريخ الاجتماع الافتتاحي: يوم الأحد القادم في قاعة الاجتماعات الرئيسية.`,
      },
      {
        id: "f-s5-2",
        titleAr: "محضر الاجتماع الافتتاحي وتحديد نطاق ومسؤوليات الفحص الميداني",
        titleEn: "Audit Kickoff Opening Meeting Minutes & Scope Confirmation Protocol",
        category: "محاضر اجتماعات",
        description: "نموذج توثيق الاجتماع الافتتاحي والتوافق على آليات توفير المستندات وضباط الاتصال.",
        format: "docx",
        fileName: "Audit_Kickoff_Meeting_Minutes_Template.docx",
        fileSizeBytes: "550 KB",
        pagesOrSheetsCount: "5 صفحات",
        contentSnippet: `محضر الاجتماع الافتتاحي (Opening Meeting Minutes):
الحاضرون: فريق المراجعة وممثلو الإدارة المعنية.
النقاط المتفق عليها:
1. تقديم البيانات الإلكترونية خلال 3 أيام عمل من تاريخ الطلب.
2. تعيين منسق رسمي لتسهيل المقابلات وجولات الفحص الميداني.
3. التزام فريق المراجعة بعدم تعطيل سير الأعمال التشغيلية اليومية.`,
      },
      {
        id: "f-s5-3",
        titleAr: "حزمة أوراق العمل الموحدة بأركان الملاحظة الخمسة (5Cs Workpapers Suite)",
        titleEn: "Standardized Audit Workpapers Suite (Condition, Criteria, Cause, Consequence, Corrective Action)",
        category: "أوراق العمل",
        description: "قوالب أوراق العمل المعتمدة لتوثيق إجراءات الفحص، العينات، والنتائج بأركان 5Cs.",
        format: "xlsx",
        fileName: "5Cs_Audit_Workpapers_Suite.xlsx",
        fileSizeBytes: "3.1 MB",
        pagesOrSheetsCount: "10 شيتات عمل",
        isFeatured: true,
        contentSnippet: `هيكل أوراق العمل الموحدة 5Cs:
- الواقع المشاهد (Condition): ما تم رصده في العينة المسحوبة.
- المعيار المعتمد (Criteria): السياسة أو اللائحة أو النظام الواجب تطبيقه.
- السبب الجذري (Cause): لماذا حدث هذا الانحراف؟
- الأثر المترتب (Consequence): الخسارة المالية أو التعطل التشغيلي المحتمل.
- الإجراء التصحيحي (Corrective Action): التوصية العملية لمعالجة الخلل.`,
      },
      {
        id: "f-s5-4",
        titleAr: "حاسبة تحديد حجم العينات الإحصائية الرقابية ومستوى الثقة",
        titleEn: "Internal Audit Statistical Sampling Size Calculator & Confidence Intervals",
        category: "حاسبات العينات",
        description: "نموذج لحساب حجم العينة الإحصائية بناءً على حجم المجتمع ونسبة الخطأ المقبولة ومستوى الثقة.",
        format: "xlsx",
        fileName: "Audit_Statistical_Sampling_Calculator.xlsx",
        fileSizeBytes: "1.4 MB",
        pagesOrSheetsCount: "4 شيتات عمل",
        contentSnippet: `حاسبة العينات الإحصائية الرقابية:
حجم المجتمع (Population Size): 12,500 قيد محاسبي
مستوى الثقة المستهدف (Confidence Level): 95%
هامش الخطأ المقبول (Margin of Error): 5%
حجم العينة الإحصائية المحسوبة: 373 قيداً محاسبياً عشوائياً.`,
      },
      {
        id: "f-s5-5",
        titleAr: "سجل تتبع الأدلة والقرائن الإلكترونية والمستندية (Evidence Vault Log)",
        titleEn: "Audit Evidence Traceability Vault & Working Papers Archive Log",
        category: "سجلات الأدلة",
        description: "سجل لتوثيق وترقيم المستندات المؤيدة لكل فحص وربطها برقم ورقة العمل ورقم الملاحظة.",
        format: "xlsx",
        fileName: "Audit_Evidence_Vault_Traceability_Log.xlsx",
        fileSizeBytes: "920 KB",
        pagesOrSheetsCount: "3 شيتات عمل",
        contentSnippet: `سجل الأدلة والإثباتات الرقابية:
- الدليل WP-01-A: كشف حساب بنكي ومطابقة التسويات [المرجع: ورقة فحص البنك]
- الدليل WP-02-B: صورة أمر شراء غير معتمد بقيمة 120,000 ريال [المرجع: ملاحظة 1]
- الدليل WP-03-C: سجل تسجيل الدخول الإلكتروني وصلاحيات المستخدمين [المرجع: ورقة فحص IT]`,
      },
      {
        id: "f-s5-6",
        titleAr: "مصفوفة المخاطر والرقابة التفصيلية للمهمة (Engagement RCM)",
        titleEn: "Detailed Engagement Risk & Control Matrix (RCM) Template",
        category: "مصفوفات RCM",
        description: "مصفوفة الفحص الشاملة التي تربط أهداف العملية بالمخاطر والضوابط واختبارات التصميم والتشغيل.",
        format: "xlsx",
        fileName: "Engagement_Risk_and_Control_Matrix.xlsx",
        fileSizeBytes: "1.9 MB",
        pagesOrSheetsCount: "5 شيتات عمل",
        contentSnippet: `مصفوفة RCM التفصيلية للمهمة:
الهدف: التأكد من صحة سداد فواتير الموردين المعتمدة فقط.
الخطر: سداد فاتورة وهمية أو مكررة دون استلام البضاعة.
الضابط الرقابي: المطابقة الثلاثية الآلية (3-Way Match) في نظام ERP.
اختبار التصميم (ToD): فحص إعدادات النظام للتأكد من حظر التجاوز.
اختبار الفاعلية التشغيلية (ToE): فحص عينة من 45 عملية سداد فعلية.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 6: التقارير والتوصيات والمتابعة
  // =========================================================================
  8: {
    stageNumber: 8,
    stageTitle: "المرحلة 8: التقارير والمتابعة - صياغة النتائج، التقرير التنفيذي، متابعة خطط المعالجة (CAP)، وتقارير القيادة",
    stageShortTitle: "8. التقارير والمتابعة",
    tagline: "حزمة تقرير المراجعة التنفيذي، عروض المجلس، سجل متابعة التوصيات CAP، واستبيان رضا الإدارة.",
    packageZipName: "Stage_8_Reporting_Followup_Package.zip",
    packageTotalSize: "22.5 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s6-1",
        titleAr: "نموذج تقرير المراجعة الداخلية التنفيذي الكامل (Executive Audit Report)",
        titleEn: "Full Executive Internal Audit Report Template (Board Standard)",
        category: "تقارير معتمدة",
        description: "النموذج الرسمي الشامل للتقرير الرقابي الموجه للإدارة التنفيذية ولجنة المراجعة.",
        format: "docx",
        fileName: "Executive_Internal_Audit_Report_Template.docx",
        fileSizeBytes: "2.8 MB",
        pagesOrSheetsCount: "26 صفحة",
        isFeatured: true,
        contentSnippet: `تقرير المراجعة الداخلية التنفيذي:
1. الملخص التنفيذي ومستوى التأكيد العام (مرضٍ، يحتاج تحسين، غير مرضٍ).
2. ملخص الملاحظات المصنفة حسب درجات الخطورة (حرجة، عالية، متوسطة).
3. تفاصيل الملاحظات وفق أركان 5Cs مع ردود الإدارة والتواريخ المستهدفة.
4. إشادة بالضوابط الرقابية الفعالة والممارسات الإيجابية المرصودة.`,
      },
      {
        id: "f-s6-2",
        titleAr: "ملخص التقرير الموجه لمجلس الإدارة ولجنة المراجعة (Audit Deck)",
        titleEn: "Audit Committee Executive Dashboard & Findings Summary Deck",
        category: "عروض تقديمية",
        description: "شرائح تقديمية تلخص أهم النتائج والمخاطر ومستوى تفاعل الإدارة التنفيذية.",
        format: "pptx",
        fileName: "Board_Audit_Committee_Executive_Summary.pptx",
        fileSizeBytes: "3.9 MB",
        pagesOrSheetsCount: "20 شريحة",
        isFeatured: true,
        contentSnippet: `عرض نتائج المراجعة أمام لجنة المراجعة:
- الرأي الرقابي الشامل لنتائج المهمة.
- مصفوفة تصنيف الملاحظات وأولويات المعالجة الفورية.
- خطط العمل المتفق عليها مع الإدارة التنفيذية ومسؤولو التنفيذ.
- التوصيات الاستراتيجية لتحصين بيئة الرقابة.`,
      },
      {
        id: "f-s6-3",
        titleAr: "سجل تتبع الملاحظات وخطة العمل التصحيحية (CAP Remediation Log)",
        titleEn: "Audit Findings Tracking & Corrective Action Plan (CAP) Master Log",
        category: "سجلات المتابعة",
        description: "سجل متكامل لتسجيل الملاحظات، مسؤولي المعالجة، تواريخ الاستحقاق، وحالة الإغلاق.",
        format: "xlsx",
        fileName: "Findings_Followup_and_Corrective_Action_Log.xlsx",
        fileSizeBytes: "1.7 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        contentSnippet: `سجل تتبع خطة العمل التصحيحية CAP:
- الملاحظة 1: تفعيل المطابقة الثلاثية في المشتريات [المسؤول: مدير IT • الحالة: تم الإغلاق]
- الملاحظة 2: تحديث صلاحيات الخزينة في البنوك [المسؤول: مدير المالية • الحالة: قيد التنفيذ]
- الملاحظة 3: اعتماد مصفوفة تفويض الصلاحيات [المسؤول: الرئيس التنفيذي • الحالة: مكتمل]`,
      },
      {
        id: "f-s6-4",
        titleAr: "بروتوكول تصعيد الملاحظات المتأخرة والحرجة إلى لجنة المراجعة",
        titleEn: "Critical & Overdue Findings Formal Escalation Protocol",
        category: "سياسات التصعيد",
        description: "سياسة معتمدة تحدد الإجراءات الصارمة عند تقاعس الإدارة عن إغلاق الملاحظات في موعدها.",
        format: "docx",
        fileName: "Audit_Findings_Escalation_Protocol.docx",
        fileSizeBytes: "620 KB",
        pagesOrSheetsCount: "7 صفحات",
        contentSnippet: `مستويات تصعيد الملاحظات المتأخرة:
المستوى 1: إشعار تذكيري لمدير الإدارة بعد مضي 7 أيام من تاريخ الاستحقاق.
المستوى 2: إشعار الرئيس التنفيذي عند تجاوز مهلة 15 يوماً دون رد مبرر.
المستوى 3: إدراج الملاحظة المتأخرة رسمياً في جدول أعمال لجنة المراجعة القادم.`,
      },
      {
        id: "f-s6-5",
        titleAr: "استبيان رضا الإدارة التنفيذية والعميل الداخلي عن أداء المهمة (CSAT)",
        titleEn: "Post-Audit Client Satisfaction & Professional Feedback Survey (CSAT)",
        category: "استبيانات الرضا",
        description: "استمارة تقييم موضوعية لقياس مهنية وسلوك وقيمة التقرير من وجهة نظر الإدارة المفحوصة.",
        format: "docx",
        fileName: "Post_Audit_Client_Satisfaction_Survey.docx",
        fileSizeBytes: "480 KB",
        pagesOrSheetsCount: "4 صفحات",
        contentSnippet: `استبيان قياس رضا العميل الداخلي عن المهمة:
- مهنية ولباقة فريق المراجعة أثناء الفحص: [ ] ممتاز [ ] جيد جداً [ ] مقبول
- وضوح وعدالة الملاحظات والتوصيات المقترحة: [ ] ممتاز [ ] جيد جداً [ ] مقبول
- إضافة التقرير لقيمة حقيقية تسهم في تحسين العمل: [ ] ممتاز [ ] جيد جداً [ ] مقبول`,
      },
      {
        id: "f-s6-6",
        titleAr: "لوحة مؤشرات إغلاق الملاحظات ونسبة الإنجاز الرقابي (Remediation Dashboard)",
        titleEn: "Audit Findings Remediation Status & Performance KPI Dashboard",
        category: "لوحات مؤشرات",
        description: "قالب تفاعلي يولد رسوماً بيانية توضح نسب إغلاق الملاحظات والملاحظات المفتوحة والمتأخرة.",
        format: "xlsx",
        fileName: "Findings_Remediation_Dashboard_Template.xlsx",
        fileSizeBytes: "1.3 MB",
        pagesOrSheetsCount: "4 شيتات عمل",
        contentSnippet: `مؤشرات إغلاق الملاحظات:
إجمالي الملاحظات الصادرة: 48 ملاحظة
الملاحظات المغلقة والمتحقق منها: 41 ملاحظة (85.4%)
الملاحظات قيد التنفيذ ضمن المهلة: 5 ملاحظات (10.4%)
الملاحظات المتأخرة عن الموعد: ملاحظتان (4.2%)`,
      },
    ],
  },

  // =========================================================================
  // STAGE 7: تقييم وتوكيد الجودة والتحسين المستمر (QAIP)
  // =========================================================================
  9: {
    stageNumber: 9,
    stageTitle: "المرحلة 9: تقييم الجودة والاعتماد المهني - برنامج ضمان وتحسين الجودة (QAIP) والتقييم الخارجي (EQA)",
    stageShortTitle: "9. تقييم الجودة والاعتماد",
    tagline: "حزمة ميثاق QAIP، قائمة الفحص الدوري، بطاقة الأداء BSC، ودليل الجاهزية للتقييم الخارجي EQA.",
    packageZipName: "Stage_9_Quality_Assurance_QAIP_Package.zip",
    packageTotalSize: "20.1 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s7-1",
        titleAr: "ميثاق برنامج توكيد وتحسين الجودة الشامل (QAIP Manual)",
        titleEn: "Quality Assurance & Improvement Program (QAIP) Comprehensive Manual",
        category: "مواثيق الجودة",
        description: "الدليل المعتمد لتقييم الجودة الداخلية المستمرة والتقييمات الدورية السنوية والخارجية.",
        format: "docx",
        fileName: "Quality_Assurance_and_Improvement_Program_Manual.docx",
        fileSizeBytes: "2.2 MB",
        pagesOrSheetsCount: "28 صفحة",
        isFeatured: true,
        contentSnippet: `ميثاق برنامج توكيد الجودة والتحسين المستمر QAIP:
- التقييمات الداخلية المستمرة: الإشراف ومراجعة أوراق العمل لكل مهمة.
- التقييمات الداخلية الدورية: مراجعة سنوية لملفات عشوائية من أعمال الفريق.
- التقييمات الخارجية المستقلة: مراجعة مستقلة كل خمس سنوات وفق المعايير.`,
      },
      {
        id: "f-s7-2",
        titleAr: "استمارة التقييم الذاتي الدوري للمهمات الرقابية المنجزة",
        titleEn: "Internal Audit Engagement Periodic Quality Review Checklist",
        category: "قوائم فحص الجودة",
        description: "قائمة فحص تفصيلية لمراجعة جودة ملفات المهمات المنجزة والتحقق من اكتمال التوثيق.",
        format: "xlsx",
        fileName: "Internal_Audit_Engagement_QA_Review_Checklist.xlsx",
        fileSizeBytes: "1.1 MB",
        pagesOrSheetsCount: "5 شيتات عمل",
        isFeatured: true,
        contentSnippet: `قائمة فحص جودة ملف المهمة الرقابية:
[✓] وجود إخطار تكليف ومحضر اجتماع افتتاحي معتمد.
[✓] اكتمال توثيق أوراق العمل بالأركان الخمسة 5Cs.
[✓] ربط كافة الملاحظات بأدلة مؤيدة ومفحوصة.
[✓] توقيع المشرف على مراجعة ملف أوراق العمل قبل إرسال التقرير.`,
      },
      {
        id: "f-s7-3",
        titleAr: "بطاقة قياس الأداء المتوازن لإدارة المراجعة الداخلية (Audit Balanced Scorecard)",
        titleEn: "Internal Audit Function Balanced Scorecard (BSC) & Strategic KPIs",
        category: "بطاقات الأداء",
        description: "مصفوفة متكاملة تضم مؤشرات الأداء الاستراتيجية لنشاط المراجعة عبر 4 أبعاد رئيسية.",
        format: "xlsx",
        fileName: "Internal_Audit_Balanced_Scorecard_KPIs.xlsx",
        fileSizeBytes: "890 KB",
        pagesOrSheetsCount: "4 شيتات عمل",
        contentSnippet: `بطاقة الأداء المتوازن للمراجعة الداخلية:
1. المنظور الرقابي: نسبة إنجاز الخطة السنوية (المستهدف >= 90%).
2. منظور العميل الداخلي: رضا لجنة المراجعة والإدارة التنفيذية (المستهدف >= 4.5/5).
3. منظور العمليات الداخلية: متوسط أيام إصدار التقرير النهائي (المستهدف <= 10 أيام).
4. منظور التعلم والنمو: متوسط ساعات التدريب للمراجع (المستهدف >= 40 ساعة).`,
      },
      {
        id: "f-s7-4",
        titleAr: "دليل الاستعداد للتقييم الخارجي المستقل لجودة نشاط المراجعة (EQA Kit)",
        titleEn: "External Quality Assessment (EQA) 5-Year Readiness & Audit Kit",
        category: "أدلة التقييم الخارجي",
        description: "حزمة إرشادات ونماذج للتحضير للتقييم الخارجي المستقل المطلوب كل 5 سنوات بموجب المعايير.",
        format: "pdf",
        fileName: "External_Quality_Assessment_EQA_Readiness_Kit.pdf",
        fileSizeBytes: "3.4 MB",
        pagesOrSheetsCount: "38 صفحة",
        contentSnippet: `دليل الاستعداد للتقييم الخارجي EQA:
- تجهيز وثائق الميثاق واللوائح وأدلة السياسات المعتمدة.
- إعداد عينة عشوائية من ملفات أوراق العمل وتقارير السنوات السابقة.
- استطلاعات الرأي لأعضاء لجنة المراجعة والرئيس التنفيذي.
- تحقيق شهادة التوافق العام مع المعايير (Generally Conforms).`,
      },
      {
        id: "f-s7-5",
        titleAr: "نموذج التقرير السنوي بنتائج برنامج الجودة الموجه للجنة المراجعة",
        titleEn: "Annual QAIP Results & Continuous Improvement Report to Audit Committee",
        category: "تقارير سنوية",
        description: "تقرير سنوي رسمي يعرض نتائج تقييمات الجودة ونقاط القوة والفرص التطويرية للجنة.",
        format: "docx",
        fileName: "Annual_QAIP_Results_Report_to_AC.docx",
        fileSizeBytes: "1.5 MB",
        pagesOrSheetsCount: "16 صفحة",
        contentSnippet: `تقرير نتائج برنامج توكيد الجودة السنوي لعام 2026:
- ملخص نتائج التقييمات الذاتية للمهمات المنجزة خلال العام.
- نسبة الالتزام بمعايير IIA GIAS 2024 وأدلة المنشأة.
- خطة المبادرات التطويرية المقترحة للعام القادم.`,
      },
      {
        id: "f-s7-6",
        titleAr: "خطة التطوير والتدريب المهني المستمر لأعضاء فريق المراجعة",
        titleEn: "Audit Team Professional Development & Continuous Learning Plan",
        category: "خطط تدريب",
        description: "خطة تدريبية تفصيلية لتطوير كفاءات الفريق في التحليل المالي، الأمن السيبراني، ومكافحة الاحتيال.",
        format: "xlsx",
        fileName: "Audit_Team_CPE_Continuous_Development_Plan.xlsx",
        fileSizeBytes: "670 KB",
        pagesOrSheetsCount: "3 شيتات عمل",
        contentSnippet: `خطة التدريب والتطوير لفريق المراجعة:
- دورة متقدمة في فحص القيود اليومية وتحليلات البيانات JET.
- برنامج تأهيل شهادة المراجع الداخلي المعتمد CIA.
- ورشة عمل في معايير الأمن السيبراني NCA ECC.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 8: فحص الدورات التشغيلية الـ 16 في المنشأة
  // =========================================================================
  10: {
    stageNumber: 10,
    stageTitle: "المرحلة 10: فحص الـ 16 إدارة تشغيلية - الدورات التشغيلية، مصفوفة الفصل بين المهام (SOD)، وبنك الثغرات والاحتيال",
    stageShortTitle: "10. فحص الـ 16 دورة تشغيلية",
    tagline: "حزمة مصفوفات RCM وبرامج التدقيق لدورات المشتريات، المبيعات، الرواتب، الخزينة، والأصول.",
    packageZipName: "Stage_10_16_Operational_Cycles_RCM_Package.zip",
    packageTotalSize: "28.9 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s8-1",
        titleAr: "مصفوفة فحص دورة المشتريات والتعاقدات وسلاسل الإمداد الكاملة (P2P RCM)",
        titleEn: "Procure-to-Pay (P2P) Comprehensive RCM & Detailed Audit Program",
        category: "مصفوفات RCM",
        description: "مصفوفة فحص دورة الشراء من طلب الشراء، المناقصات، أوامر الشراء، الفحص والاستلام، وسداد الفواتير.",
        format: "xlsx",
        fileName: "Procure_to_Pay_RCM_and_Audit_Program.xlsx",
        fileSizeBytes: "2.5 MB",
        pagesOrSheetsCount: "8 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة فحص دورة المشتريات وسلاسل الإمداد (P2P):
- نقطة الرقابة 1: فحص المناقصات والمقارنات المالية بين الموردين.
- نقطة الرقابة 2: التحقق من وجود مبررات معتمدة للشراء المباشر.
- نقطة الرقابة 3: فحص المطابقة الثلاثية قبل إصدار أمر الصرف المالي.
- نقطة الرقابة 4: التأكد من تقييم أداء الموردين المعتمدين سنوياً.`,
      },
      {
        id: "f-s8-2",
        titleAr: "مصفوفة فحص دورة المبيعات والتحصيل والائتمان والإيرادات (O2C RCM)",
        titleEn: "Order-to-Cash (O2C) Revenue & Accounts Receivable Audit Program",
        category: "مصفوفات RCM",
        description: "مصفوفة فحص طلبات العملاء، حدود الائتمان، إصدار الفواتير الإلكترونية ZATCA، والتحصيل.",
        format: "xlsx",
        fileName: "Order_to_Cash_RCM_and_Audit_Program.xlsx",
        fileSizeBytes: "2.3 MB",
        pagesOrSheetsCount: "7 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة فحص دورة المبيعات والإيرادات (O2C):
- التحقق من الالتزام بسقوف وحدود الائتمان المعتمدة لكل عميل.
- فحص صحة وتطابق الفواتير مع بوابات الفوترة الإلكترونية ZATCA.
- مراجعة أعمار الديون ومخصص الخسائر الائتمانية المتوقعة (ECL).`,
      },
      {
        id: "f-s8-3",
        titleAr: "مصفوفة فحص دورة الرواتب والموارد البشرية وقوى ومدد ونظام العمل السعودي",
        titleEn: "Payroll, HR Compliance, Qiwa & Mudad Regulatory Audit Program",
        category: "مصفوفات RCM",
        description: "مصفوفة فحص مسيرات الرواتب، اشتراكات التأمينات، حماية الأجور WPS، ونهاية الخدمة.",
        format: "xlsx",
        fileName: "Payroll_and_HR_Compliance_RCM.xlsx",
        fileSizeBytes: "2.1 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة فحص دورة الرواتب والموارد البشرية:
- مطابقة مسيرات الرواتب الشهرية مع سجلات الحضور والانصراف والبصمة.
- التحقق من دقة التوثيق عبر منصة قوى والالتزام بحماية الأجور في منصة مدد.
- مراجعة صحة احتساب مكافأة نهاية الخدمة وفق مواد نظام العمل السعودي.`,
      },
      {
        id: "f-s8-4",
        titleAr: "مصفوفة فحص دورة الخزينة وإدارة السيولة النقدية والمصارف (Treasury RCM)",
        titleEn: "Treasury Operations, Cash Management & Bank Reconciliations RCM",
        category: "مصفوفات RCM",
        description: "مصفوفة فحص التسويات البنكية، خطابات الضمان، تفويضات التحويل، والاستثمارات القصيرة.",
        format: "xlsx",
        fileName: "Treasury_and_Cash_Management_RCM.xlsx",
        fileSizeBytes: "1.8 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        contentSnippet: `مصفوفة فحص الخزينة والسيولة النقدية:
- التحقق من إجراء التسويات البنكية شهرياً ومتابعة القيود المعلقة.
- فحص تطبيق مبدأ التوقيع المزدوج المعتمد لكافة الحوالات والشيكات.
- مراجعة إدارة خطابات الضمان المصرفية وصلاحياتها وتجديدها.`,
      },
      {
        id: "f-s8-5",
        titleAr: "مصفوفة فحص دورة الأصول الثابتة والإهلاك والجرد المادي (Fixed Assets RCM)",
        titleEn: "Fixed Assets Lifecycle, Depreciation & Physical Inventory Audit Program",
        category: "مصفوفات RCM",
        description: "مصفوفة فحص شراء ورسملة الأصول، نسب الإهلاك، الجرد الفعلي السنوي، واستبعاد الأصول.",
        format: "xlsx",
        fileName: "Fixed_Assets_Lifecycle_and_Inventory_RCM.xlsx",
        fileSizeBytes: "1.9 MB",
        pagesOrSheetsCount: "5 شيتات عمل",
        contentSnippet: `مصفوفة فحص الأصول الثابتة:
- التأكد من تثبيت لوحات الباركود على كافة الأصول ومطابقتها بالسجل.
- فحص إجراءات الجرد المادي السنوي ومعالجة فروقات الجرد محاسبياً.
- مراجعة سياسة رسملة الأصول الرأسمالية والتمييز بينها وبين المصروفات.`,
      },
      {
        id: "f-s8-6",
        titleAr: "الدليل الشامل لفحص ومراجعة كافة الدورات التشغيلية الـ 16 للمؤسسات",
        titleEn: "Comprehensive Audit Guide for All 16 Enterprise Operational Cycles",
        category: "أدلة مرجعية",
        description: "مرجع موسوعي يضم تفاصيل 16 دورة تشغيلية تغطي قطاعات المطاعم، المقاولات، التجزئة، والخدمات.",
        format: "pdf",
        fileName: "Comprehensive_16_Business_Cycles_Audit_Guide.pdf",
        fileSizeBytes: "6.2 MB",
        pagesOrSheetsCount: "96 صفحة",
        contentSnippet: `فهرس الدورات التشغيلية الـ 16 المغطاة:
1. المشتريات وسلاسل الإمداد • 2. المبيعات والتوزيع • 3. الخزينة والسيولة
4. الرواتب والموارد البشرية • 5. الأصول الثابتة • 6. إدارة المخازن والمستودعات
7. تقنية المعلومات وأمن المعلومات • 8. الامتثال القانوني واللوائح ... إلخ.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 9: دورة حياة مهمة التدقيق الشاملة (End-to-End Audit Lifecycle)
  // =========================================================================
  11: {
    stageNumber: 11,
    stageTitle: "المرحلة 11: دورة حياة مهمة المراجعة - بوابات الحوكمة السبع (Stage-Gates)، مذكرة التخطيط، والاجتماعات الرسمية",
    stageShortTitle: "11. دورة حياة التدقيق",
    tagline: "حزمة المخطط المعماري لدورة المهمة، قوائم إغلاق الملفات، سياسة الاحتفاظ، وحزم الحوكمة الإجرائية.",
    packageZipName: "Stage_11_Audit_Lifecycle_Workflow_Package.zip",
    packageTotalSize: "21.3 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s9-1",
        titleAr: "المخطط المعماري لدورة حياة المهمة التدقيقية الشاملة (Lifecycle Map)",
        titleEn: "End-to-End Internal Audit Lifecycle Visual Architecture & Process Map",
        category: "مخططات سير العمل",
        description: "مخطط انسيابي تفصيلي يوضح كل مرحلة من مراحل المهمة والمدخلات والمخرجات ونقاط المراقبة.",
        format: "pdf",
        fileName: "End_to_End_Audit_Lifecycle_Workflow_Map.pdf",
        fileSizeBytes: "3.1 MB",
        pagesOrSheetsCount: "16 صفحة",
        isFeatured: true,
        contentSnippet: `مراحل دورة حياة المهمة التدقيقية:
1. مرحلة التخطيط المبدئي والدراسة الاستطلاعية.
2. مرحلة تقييم المخاطر وتصميم برنامج العمل.
3. مرحلة العمل الميداني واختبار الضوابط الرقابية.
4. مرحلة صياغة النتائج والاجتماع الختامي.
5. مرحلة التقرير النهائي والمتابعة اللاحقة.`,
      },
      {
        id: "f-s9-2",
        titleAr: "قائمة التحقق الإلزامية لإغلاق ملف المراجعة وأرشفة الأدلة (Closing Checklist)",
        titleEn: "Audit File Closing, Supervisory Sign-Off & Archival Compliance Checklist",
        category: "قوائم إغلاق",
        description: "قائمة تحقق للتأكد من استكمال كافة التوقيعات والأدلة قبل أرشفة الملف إلكترونياً.",
        format: "docx",
        fileName: "Audit_File_Closing_and_Archival_Checklist.docx",
        fileSizeBytes: "790 KB",
        pagesOrSheetsCount: "6 صفحات",
        contentSnippet: `قائمة فحص إغلاق الملف الرقابي:
- اعتماد كافة أوراق العمل من المشرف المباشر.
- اكتمال ردود الإدارة المكتوبة على الملاحظات.
- توثيق نسخة التقرير النهائي الموقعة في الخزانة الرقمية.
- إدراج التوصيات المفتوحة في سجل المتابعة الدوري.`,
      },
      {
        id: "f-s9-3",
        titleAr: "نموذج سياسة أرشفة الأدلة والاحتفاظ بملفات المراجعة لعشر سنوات",
        titleEn: "Internal Audit Documentation Retention & Destruction Policy (10-Year)",
        category: "سياسات الحفظ",
        description: "سياسة رسمية تحدد ضوابط حفظ وتشفير وأرشفة أوراق العمل والملفات الورقية والرقمية.",
        format: "docx",
        fileName: "Audit_Documentation_Retention_Policy.docx",
        fileSizeBytes: "840 KB",
        pagesOrSheetsCount: "9 صفحات",
        contentSnippet: `سياسة حفظ وأرشفة ملفات المراجعة الداخلية:
- مدة الاحتفاظ الإلزامية بملفات المراجعة: 10 سنوات ميلادية.
- ضوابط التشفير الإلكتروني والنسخ الاحتياطي في سحابة وطنية معتمدة.
- حظر إتلاف أو حذف أي أوراق عمل إلا بعد موافقة خطية من لجنة المراجعة.`,
      },
      {
        id: "f-s9-4",
        titleAr: "دليل التكامل المنهجي بين مراحل التخطيط والميدان والتقرير النهائي",
        titleEn: "Integrated Audit Methodology Handbook (Planning to Reporting)",
        category: "أدلة منهجية",
        description: "دليل يشرح الترابط المنطقي بين المخاطر المحددة في التخطيط وأوراق الفحص وصياغة التقرير.",
        format: "pdf",
        fileName: "Integrated_Audit_Methodology_Handbook.pdf",
        fileSizeBytes: "4.5 MB",
        pagesOrSheetsCount: "42 صفحة",
        contentSnippet: `سلسلة القيمة المترابطة في مهمة التدقيق:
تقييم الخطر -> تصميم الضابط الرقابي -> اختبار الفاعلية -> صياغة الملاحظة 5Cs -> التوصية الوقائية.`,
      },
      {
        id: "f-s9-5",
        titleAr: "نموذج مراجعة الأقران وتوقيع المشرف الفني على جودة أوراق العمل",
        titleEn: "Supervisory Review Signoff & Peer Quality Check Sheet",
        category: "نماذج توقيع",
        description: "استمارة فحص وتوقيع يعتمد فيها مدير المهمة صحة النتائج المستخلصة ومطابقتها للأدلة.",
        format: "xlsx",
        fileName: "Supervisory_Review_Signoff_Sheet.xlsx",
        fileSizeBytes: "650 KB",
        pagesOrSheetsCount: "3 شيتات عمل",
        contentSnippet: `استمارة اعتماد المشرف الفني:
أشهد أنا مشرف المهمة بأنني قمت بمراجعة كافة أوراق العمل المرفقة وتأكدت من:
- كفاية الأدلة المؤيدة لكل نتيجة.
- صحة المراجع والارتباطات التشعبية.
- موضوعية النبرة والحياد في صياغة الملاحظة.`,
      },
      {
        id: "f-s9-6",
        titleAr: "حزمة قوالب الحوكمة الإجرائية لدورة حياة التدقيق الشاملة",
        titleEn: "Audit Lifecycle Procedural & Governance Complete Templates Pack",
        category: "حزم شاملة",
        description: "حزمة مدمجة تضم النماذج التنفيذية لإدارة كل مرحلة من مراحل مهمة المراجعة الداخلية.",
        format: "zip",
        fileName: "Audit_Lifecycle_Procedural_Templates.zip",
        fileSizeBytes: "9.4 MB",
        pagesOrSheetsCount: "حزمة ملفات",
        contentSnippet: `محتويات حزمة الحوكمة الإجرائية:
- نموذج طلب معلومات مبدئي (PBC List).
- نموذج محضر الاجتماع الختامي (Exit Conference).
- نموذج خطة عمل المعالجة التصحيحية.
- استمارة إشعار اكتمال المهمة.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 10: مختبر المحاكاة وكشف الاحتيال الذكي (Forensics & AI Simulation)
  // =========================================================================
  12: {
    stageNumber: 12,
    stageTitle: "المرحلة 12: مختبر المحاكاة التفاعلية والأدوات الميدانية - بناء RCM، حاسبة العينات، محاكي المقابلات، والتحقيق الجنائي",
    stageShortTitle: "12. مختبر المحاكاة",
    tagline: "حزمة مؤشرات الاحتيال Red Flags، بروتوكولات التحقيق، نصوص اختبار القيود JET، وسياسة التبليغ.",
    packageZipName: "Stage_12_Forensics_Fraud_Simulation_Package.zip",
    packageTotalSize: "25.7 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s10-1",
        titleAr: "مصفوفة المؤشرات الحمراء لكشف الاحتيال المالي (Fraud Red Flags Matrix)",
        titleEn: "Financial Fraud Red Flags & Behavioral Indicators Detection Matrix",
        category: "مؤشرات احتيال",
        description: "مصفوفة تضم أكثر من 100 مؤشر خطر سلوكي ومحاسبي يكشف احتمالات التلاعب والاختلاس.",
        format: "xlsx",
        fileName: "Fraud_Red_Flags_and_Forensics_Matrix.xlsx",
        fileSizeBytes: "2.2 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة المؤشرات الحمراء للاحتيال (Red Flags):
- تكرار قيود محاسبية يدوية في عطلات نهاية الأسبوع أو خارج ساعات العمل.
- تطابق عناوين أو أرقام حسابات الموردين مع حسابات موظفين في الشركة.
- تجاوز حدود الصلاحيات عبر تجزئة أوامر الشراء (Purchase Splitting).
- تعديلات متكررة على أوامر الدفع بعد اعتمادها من أصحاب الصلاحية.`,
      },
      {
        id: "f-s10-2",
        titleAr: "سيناريوهات وبروتوكولات المقابلات التحقيقية في وقائع التلاعب (Interview Protocols)",
        titleEn: "Forensic Investigation Interview Protocols & Questioning Frameworks",
        category: "بروتوكولات تحقيق",
        description: "دليل عملي لطرح الأسئلة التحقيقية، تحليل لغة الجسد، وكتابة إفادات الشهود والمشتبه بهم.",
        format: "docx",
        fileName: "Forensic_Investigation_Interview_Protocols.docx",
        fileSizeBytes: "1.6 MB",
        pagesOrSheetsCount: "22 صفحة",
        isFeatured: true,
        contentSnippet: `بروتوكول المقابلات التحقيقية في شبهات التلاعب:
1. الإعداد المسبق للأدلة والوثائق الدامغة.
2. التدرج من الأسئلة المفتوحة العامة إلى الأسئلة المحددة الموجهة.
3. توثيق إفادات المشتبه به والتوقيع على كل صفحة.
4. الحفاظ على السرية وحقوق المشتبه بهم وفق الأنظمة المرعية.`,
      },
      {
        id: "f-s10-3",
        titleAr: "نصوص واختبارات فحص القيود المحاسبية اليومية (Journal Entry Testing - JET Scripts)",
        titleEn: "Journal Entry Testing (JET) Automated Analytical Scripts & Scenarios",
        category: "اختبارات بيانات",
        description: "أوراق عمل إكسيل ومعادلات متقدمة لفحص آلاف القيود المحاسبية واكتشاف القيود الشاذة آلياً.",
        format: "xlsx",
        fileName: "Journal_Entry_Testing_JET_Data_Scripts.xlsx",
        fileSizeBytes: "3.5 MB",
        pagesOrSheetsCount: "8 شيتات عمل",
        contentSnippet: `اختبارات فحص القيود اليومية JET:
- فحص قيود المبالغ الدائرية المقربة (Round Dollar Amounts).
- فحص القيود المرحلة في تواريخ سابقة أو لاحقة (Backdated Entries).
- فحص القيود المدينة لحسابات المصروفات مقابل أرصدة نقدية مشبوهة.
- اختبار قانون بنفورد (Benford's Law) للأرقام الأولى في المعاملات.`,
      },
      {
        id: "f-s10-4",
        titleAr: "دليل سياسة التبليغ عن المخالفات وحماية المبلغين (Whistleblowing Policy)",
        titleEn: "Whistleblowing Policy, Safe Reporting Channels & Investigator Handbook",
        category: "سياسات البلاغات",
        description: "لائحة الحماية المؤسسية للبلاغات وقنوات الاستقبال السرية وإجراءات الفحص والتحقق.",
        format: "docx",
        fileName: "Whistleblowing_Policy_and_Investigation_Guide.docx",
        fileSizeBytes: "1.2 MB",
        pagesOrSheetsCount: "14 صفحة",
        contentSnippet: `سياسة الإبلاغ عن المخالفات وحماية المبلغين:
- قنوات الإبلاغ الآمنة والمشفرة (البريد السري، الخط الساخن المستقل).
- الحظر التام لأي إجراءات انتقامية ضد المبلغين حسني النية.
- تشكيل لجنة فحص البلاغات برئاسة رئيس المراجعة الداخلية.`,
      },
      {
        id: "f-s10-5",
        titleAr: "نموذج تقرير التحقيق الجنائي في واقعة احتيال أو اختلاس مالي",
        titleEn: "Financial Fraud & Forensics Investigation Formal Report Template",
        category: "تقارير تحقيق",
        description: "تقرير تحقيق جنائي رسمي يوثق الأدلة، حجم الضرر المالي، والمسؤوليات القانونية.",
        format: "docx",
        fileName: "Fraud_Incident_Forensic_Investigation_Report.docx",
        fileSizeBytes: "2.4 MB",
        pagesOrSheetsCount: "24 صفحة",
        contentSnippet: `تقرير التحقيق في واقعة الاحتيال المالي:
- ملخص الواقعة وطريقة اكتشافها (Tip-off / Data Analytics).
- تقدير حجم الخسارة المالية المباشرة وغير المباشرة.
- الثغرة الرقابية التي استغلها الجاني لتمرير العملية.
- التوصيات القانونية والإجراءات التصحيحية الفورية.`,
      },
      {
        id: "f-s10-6",
        titleAr: "دليل محاكاة التدقيق المالي والتشغيلي بالذكاء الاصطناعي (AI Audit Simulator)",
        titleEn: "AI-Assisted Audit Simulation & Modern Forensic Workbench Guide",
        category: "أدلة الذكاء الاصطناعي",
        description: "دليل تدريبي لاستخدام تقنيات التحليل الآلي ونماذج المحاكاة لكشف الثغرات التشغيلية.",
        format: "pdf",
        fileName: "AI_Assisted_Audit_Simulation_Workbench_Guide.pdf",
        fileSizeBytes: "4.8 MB",
        pagesOrSheetsCount: "34 صفحة",
        contentSnippet: `دليل استخدام محاكي المراجعة الذكي:
- كيفية تحليل عقود الموردين الضخمة بنماذج NLP.
- التنبؤ بالمخاطر عبر خوارزميات التعلم الآلي.
- الربط التلقائي بين الشكاوى ومصفوفات المخاطر المؤسسية.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 11: بنك النماذج المعتمدة والأدلة الرقابية الشاملة
  // =========================================================================
  13: {
    stageNumber: 13,
    stageTitle: "المرحلة 13: خزانة النماذج وقوالب العمل المهنية الجاهزة للتحميل والتطبيق (44 قالباً مهنياً)",
    stageShortTitle: "13. النماذج والأدلة (+1000 ملف)",
    tagline: "حزمة الـ 100+ نموذج، مصفوفات RCM القطاعية، عروض المجلس، ومعاجم المصطلحات الرقابية.",
    packageZipName: "Stage_13_Master_Templates_Bank_Full_Package.zip",
    packageTotalSize: "48.5 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s11-1",
        titleAr: "الفهرس الشامل لأكثر من 100 نموذج ومصفوفة معتمدة في المراجعة الداخلية",
        titleEn: "Master Templates Index & Comprehensive Artifacts Metadata Directory",
        category: "فهارس شاملة",
        description: "دليل وبنك فهرسة منظم يحتوي على كافة النماذج والمصفوفات والاستمارات المعتمدة.",
        format: "xlsx",
        fileName: "Master_Templates_Index_and_Metadata_Guide.xlsx",
        fileSizeBytes: "3.8 MB",
        pagesOrSheetsCount: "12 شيت عمل",
        isFeatured: true,
        contentSnippet: `الفهرس الشامل للنماذج الرقابية المعتمدة (100+ نموذج):
- القسم 1: مواثيق الحوكمة ولجان المراجعة (12 نموذجاً)
- القسم 2: التخطيط والكون الرقابي وسجلات المخاطر (18 نموذجاً)
- القسم 3: أوراق العمل وبرامج فحص الدورات التشغيلية (35 نموذجاً)
- القسم 4: التقارير ولوحات المؤشرات ومتابعة التوصيات (20 نموذجاً)
- القسم 5: أدوات الجودة والتحقيق وكشف الاحتيال (16 نموذجاً)`,
      },
      {
        id: "f-s11-2",
        titleAr: "حزمة الـ 50 نموذجاً الأكثر طلباً واستخداماً في المراجعة الداخلية (Top 50 Essentials)",
        titleEn: "Top 50 Essential Internal Audit Templates & Workpapers Pack",
        category: "حزم شاملة",
        description: "حزمة مدمجة تضم النماذج الأساسية التي يحتاجها كل مراجع داخلي لبدء أي مهمة باحترافية.",
        format: "zip",
        fileName: "Top_50_Essential_Internal_Audit_Templates.zip",
        fileSizeBytes: "18.5 MB",
        pagesOrSheetsCount: "50 قالباً مدمجاً",
        isFeatured: true,
        contentSnippet: `حزمة الـ 50 قالباً الأكثر طلباً:
تضم كافة خطابات التكليف، نماذج المقابلات، جداول العينات، أوراق العمل 5Cs، ونماذج التقارير المعتمدة.`,
      },
      {
        id: "f-s11-3",
        titleAr: "حزمة مصفوفات RCM الجاهزة لـ 10 قطاعات سعودية حيوية",
        titleEn: "Preconfigured RCM Matrices Suite for 10 Key Saudi Business Sectors",
        category: "مصفوفات قطاعية",
        description: "مصفوفات مسبقة الإعداد لقطاعات المطاعم، المقاولات، الرعاية الصحية، البنوك، والخدمات اللوجستية.",
        format: "zip",
        fileName: "Saudi_Sectors_RCM_Preconfigured_Templates.zip",
        fileSizeBytes: "14.2 MB",
        pagesOrSheetsCount: "10 قطاعات",
        contentSnippet: `مصفوفات RCM القطاعية المتخصصة:
- قطاع المطاعم والإعاشة • قطاع المستشفيات والعيادات • قطاع التجارة الإلكترونية
- قطاع التطوير العقاري • قطاع النقل وسلاسل الإمداد • قطاع التعليم والتدريب.`,
      },
      {
        id: "f-s11-4",
        titleAr: "قوالب مذكرات وتقارير وعروض لجنة المراجعة ومجلس الإدارة المعتمدة",
        titleEn: "Audit Committee Memos, Decks & Governance Reporting Templates Pack",
        category: "عروض الحوكمة",
        description: "حزمة قوالب PowerPoint وWord مجهزة لتقديم عروض مجالس الإدارة ولجان الحوكمة والمراجعة.",
        format: "zip",
        fileName: "Audit_Committee_Decks_and_Memos_Pack.zip",
        fileSizeBytes: "12.6 MB",
        pagesOrSheetsCount: "حزمة عروض وقوالب",
        contentSnippet: `قوالب عروض لجنة المراجعة:
- حزم عرض الخطة السنوية • تقرير النتائج الربع سنوي • تقرير متابعة التوصيات المتأخرة.`,
      },
      {
        id: "f-s11-5",
        titleAr: "معجم مصطلحات المراجعة الداخلية والحوكمة الشامل ثنائي اللغة (عربي / إنجليزي)",
        titleEn: "Bilingual English-Arabic Internal Audit, Risk & GRC Comprehensive Glossary",
        category: "معاجم مصطلحات",
        description: "معجم مرجعي يضم أكثر من 1,500 مصطلح مهني مع الشرح الدقيق باللغتين العربية والإنجليزية.",
        format: "pdf",
        fileName: "Bilingual_Internal_Audit_and_GRC_Glossary.pdf",
        fileSizeBytes: "2.9 MB",
        pagesOrSheetsCount: "54 صفحة",
        contentSnippet: `معجم مصطلحات المراجعة والحوكمة (Bilingual Glossary):
- Risk-Based Auditing (المراجعة المبنية على المخاطر)
- Segregation of Duties (فصل المهام والمسؤوليات)
- Walkthrough Test (فحص وتتبع المسار الشامل)
- Reasonable Assurance (التأكيد المعقول المنهجي)`,
      },
      {
        id: "f-s11-6",
        titleAr: "دليل مواءمة أطر الحوكمة المؤسسية والرقابة الداخلية ومعايير الأيزو (ISO 19011 & COSO)",
        titleEn: "Governance Frameworks, COSO & ISO 19011 Internal Audit Compliance Handbook",
        category: "أدلة الامتثال",
        description: "دليل رقابي يوضح متطلبات الحوكمة وأطر الرقابة ومعايير الأيزو وما يجب على المراجع التحقق منه.",
        format: "pdf",
        fileName: "Governance_COSO_ISO_Audit_Compliance_Handbook.pdf",
        fileSizeBytes: "5.1 MB",
        pagesOrSheetsCount: "62 صفحة",
        contentSnippet: `دليل التوافق مع أطر الحوكمة الرقابية ومعايير الأيزو (ISO & COSO):
- المبادئ الخاصة بتشكيل واختصاصات لجنة المراجعة وفق معايير GIAS 2024.
- التقرير السنوي عن تقييم فاعلية نظام الرقابة الداخلية (COSO Framework).
- معايير تدقيق نظم الإدارة والامتثال وفق ISO 19011 و ISO 31000.`,
      },
    ],
  },
  // =========================================================================
  // STAGE 14: المشروع التطبيقي المتكامل ومختبر المحاكاة التفاعلية
  // =========================================================================
  14: {
    stageNumber: 14,
    stageTitle: "المرحلة 14: المشروع التطبيقي المتكامل ومختبر المحاكاة التفاعلية - بناء RCM، حاسبة العينات، محاكي المقابلات، ومختبر الاحتيال",
    stageShortTitle: "14. المشروع التطبيقي ومختبر المحاكاة",
    tagline: "حزمة أدوات ومختبرات المحاكاة التفاعلية، ملف المراجعة الشامل (Master Dossier)، مؤشرات الاحتيال Red Flags، وبروتوكولات التحقيق الجنائي.",
    packageZipName: "Stage_14_Capstone_and_Simulators_Package.zip",
    packageTotalSize: "29.8 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s14-1",
        titleAr: "مصفوفة المؤشرات الحمراء لكشف الاحتيال المالي (Fraud Red Flags Matrix)",
        titleEn: "Financial Fraud Red Flags & Behavioral Indicators Detection Matrix",
        category: "مؤشرات احتيال",
        description: "مصفوفة تضم أكثر من 100 مؤشر خطر سلوكي ومحاسبي يكشف احتمالات التلاعب والاختلاس.",
        format: "xlsx",
        fileName: "Fraud_Red_Flags_and_Forensics_Matrix.xlsx",
        fileSizeBytes: "2.2 MB",
        pagesOrSheetsCount: "6 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مصفوفة المؤشرات الحمراء للاحتيال (Red Flags):
- تكرار قيود محاسبية يدوية في عطلات نهاية الأسبوع أو خارج ساعات العمل.
- تطابق عناوين أو أرقام حسابات الموردين مع حسابات موظفين في الشركة.
- تجاوز حدود الصلاحيات عبر تجزئة أوامر الشراء (Purchase Splitting).
- تعديلات متكررة على أوامر الدفع بعد اعتمادها من أصحاب الصلاحية.`,
      },
      {
        id: "f-s14-2",
        titleAr: "سيناريوهات وبروتوكولات المقابلات التحقيقية في وقائع التلاعب (Interview Protocols)",
        titleEn: "Forensic Investigation Interview Protocols & Questioning Frameworks",
        category: "بروتوكولات تحقيق",
        description: "دليل عملي لطرح الأسئلة التحقيقية، تحليل لغة الجسد، وكتابة إفادات الشهود والمشتبه بهم.",
        format: "docx",
        fileName: "Forensic_Investigation_Interview_Protocols.docx",
        fileSizeBytes: "1.6 MB",
        pagesOrSheetsCount: "22 صفحة",
        isFeatured: true,
        contentSnippet: `بروتوكول المقابلات التحقيقية في شبهات التلاعب:
1. الإعداد المسبق للأدلة والوثائق الدامغة.
2. التدرج من الأسئلة المفتوحة العامة إلى الأسئلة المحددة الموجهة.
3. توثيق إفادات المشتبه به والتوقيع على كل صفحة.
4. الحفاظ على السرية وحقوق المشتبه بهم وفق الأنظمة المرعية.`,
      },
      {
        id: "f-s14-3",
        titleAr: "نصوص واختبارات فحص القيود المحاسبية اليومية (Journal Entry Testing - JET Scripts)",
        titleEn: "Journal Entry Testing (JET) Automated Analytical Scripts & Scenarios",
        category: "اختبارات بيانات",
        description: "أوراق عمل إكسيل ومعادلات متقدمة لفحص آلاف القيود المحاسبية واكتشاف القيود الشاذة آلياً.",
        format: "xlsx",
        fileName: "Journal_Entry_Testing_JET_Data_Scripts.xlsx",
        fileSizeBytes: "3.5 MB",
        pagesOrSheetsCount: "8 شيتات عمل",
        contentSnippet: `اختبارات فحص القيود اليومية JET:
- فحص قيود المبالغ الدائرية المقربة (Round Dollar Amounts).
- فحص القيود المرحلة في تواريخ سابقة أو لاحقة (Backdated Entries).
- فحص القيود المدينة لحسابات المصروفات مقابل أرصدة نقدية مشبوهة.
- اختبار قانون بنفورد (Benford's Law) للأرقام الأولى في المعاملات.`,
      },
      {
        id: "f-s14-4",
        titleAr: "دليل سياسة التبليغ عن المخالفات وحماية المبلغين (Whistleblowing Policy)",
        titleEn: "Whistleblowing Policy, Safe Reporting Channels & Investigator Handbook",
        category: "سياسات البلاغات",
        description: "لائحة الحماية المؤسسية للبلاغات وقنوات الاستقبال السرية وإجراءات الفحص والتحقق.",
        format: "docx",
        fileName: "Whistleblowing_Policy_and_Investigation_Guide.docx",
        fileSizeBytes: "1.2 MB",
        pagesOrSheetsCount: "14 صفحة",
        contentSnippet: `سياسة الإبلاغ عن المخالفات وحماية المبلغين:
- قنوات الإبلاغ الآمنة والمشفرة (البريد السري، الخط الساخن المستقل).
- الحظر التام لأي إجراءات انتقامية ضد المبلغين حسني النية.
- تشكيل لجنة فحص البلاغات برئاسة رئيس المراجعة الداخلية.`,
      },
      {
        id: "f-s14-5",
        titleAr: "نموذج تقرير التحقيق الجنائي في واقعة احتيال أو اختلاس مالي",
        titleEn: "Financial Fraud & Forensics Investigation Formal Report Template",
        category: "تقارير تحقيق",
        description: "تقرير تحقيق جنائي رسمي يوثق الأدلة، حجم الضرر المالي، والمسؤوليات القانونية.",
        format: "docx",
        fileName: "Fraud_Incident_Forensic_Investigation_Report.docx",
        fileSizeBytes: "2.4 MB",
        pagesOrSheetsCount: "24 صفحة",
        contentSnippet: `تقرير التحقيق في واقعة الاحتيال المالي:
- ملخص الواقعة وطريقة اكتشافها (Tip-off / Data Analytics).
- تقدير حجم الخسارة المالية المباشرة وغير المباشرة.
- الثغرة الرقابية التي استغلها الجاني لتمرير العملية.
- التوصيات القانونية والإجراءات التصحيحية الفورية.`,
      },
      {
        id: "f-s14-6",
        titleAr: "ملف المراجعة الشامل لمشروع التخرج التطبيقي (Master Engagement Dossier)",
        titleEn: "Comprehensive Master Engagement Audit Dossier & Capstone Deliverables Pack",
        category: "ملفات شاملة",
        description: "ملف المهمة الكامل المتضمن كافة أوراق العمل، مصفوفة RCM، وبرنامج الفحص وتقرير الرأي الرقابي العام.",
        format: "zip",
        fileName: "Master_Audit_Engagement_Dossier_Pack.zip",
        fileSizeBytes: "11.2 MB",
        pagesOrSheetsCount: "ملف أرشيف متكامل",
        contentSnippet: `ملف المهمة التطبيقي الشامل:
- خطاب التكليف ومذكرة سياق الأعمال.
- خرائط تدفق العمليات وسرد الإجراءات.
- مصفوفة RCM وبرنامج المراجعة التفصيلي.
- أوراق عمل اختبار العينات وصياغة الملاحظات الخماسية 5Cs.
- تقرير المراجعة النهائي ومحضر الاجتماع الختامي وخطة المتابعة CAP.`,
      },
    ],
  },

  // =========================================================================
  // STAGE 15: تقييم الجودة والاعتماد المهني (QAIP & EQA) - محطة الختام الكبرى
  // =========================================================================
  15: {
    stageNumber: 15,
    stageTitle: "المرحلة 15: تقييم الجودة والاعتماد المهني - برنامج ضمان وتحسين الجودة (QAIP) والاستعداد للتقييم الخارجي (EQA)",
    stageShortTitle: "15. تقييم الجودة والاعتماد",
    tagline: "حزمة وثائق برنامج ضمان وتحسين الجودة (QAIP)، سجل التقييم الذاتي السنوي، ملف الجاهزية للتقييم الخارجي EQA، واستحقاق شارة التوافق العام (Generally Conforms).",
    packageZipName: "Stage_15_Quality_Assurance_QAIP_Package.zip",
    packageTotalSize: "28.5 MB",
    totalFilesCount: 6,
    files: [
      {
        id: "f-s15-1",
        titleAr: "إطار وميثاق برنامج ضمان وتحسين الجودة المعتمد (QAIP Framework Manual)",
        titleEn: "Quality Assurance & Improvement Program (QAIP) Charter & Operating Framework",
        category: "أطر الجودة",
        description: "الوثيقة التأسيسية لإدارة جودة المراجعة الداخلية وفق معايير GIAS 2024 (المجال 4 المبدأ 12).",
        format: "docx",
        fileName: "QAIP_Comprehensive_Framework_Manual.docx",
        fileSizeBytes: "3.4 MB",
        pagesOrSheetsCount: "32 صفحة",
        isFeatured: true,
        contentSnippet: `إطار برنامج ضمان وتحسين الجودة (QAIP):
1. أهداف المراقبة الإشرافية المستمرة على مستوى كل مهمة.
2. منهجية التقييم الذاتي السنوي لمجالات معايير GIAS الـ 5.
3. مؤشرات الأداء المتوازنة (Balanced Scorecard KPIs).
4. بروتوكول التقييم الخارجي المستقل كل 5 سنوات.`,
      },
      {
        id: "f-s15-2",
        titleAr: "سجل مؤشرات الأداء المتوازنة ولوحة قياس أداء المراجعة (Audit Balanced Scorecard KPIs)",
        titleEn: "Internal Audit Department Balanced Scorecard & Real-Time Performance Dashboard",
        category: "مؤشرات الأداء",
        description: "شيت إكسيل لقياس معدل إنجاز الخطة، رضا أصحاب المصلحة، وتأهيل الفريق الرقابي.",
        format: "xlsx",
        fileName: "Audit_Department_Balanced_Scorecard_KPIs.xlsx",
        fileSizeBytes: "2.1 MB",
        pagesOrSheetsCount: "5 شيتات عمل",
        isFeatured: true,
        contentSnippet: `مؤشرات أداء نشاط المراجعة (KPIs):
- نسبة إنجاز الخطة السنوية المعتمدة (الهدف: ≥95%).
- نسبة قبول الإدارة للتوصيات الرقابية (الهدف: ≥90%).
- متوسط الأيام المنقضية بين انتهاء العمل الميداني وإصدار التقرير النهائي (الهدف: ≤15 يوم عمل).
- نسبة ساعات التدريب المهني المستمر CPE لكل مراجع (الهدف: 40 ساعة سنوياً).`,
      },
      {
        id: "f-s15-3",
        titleAr: "قائمة الفحص الذاتي السنوي للتوافق مع معايير GIAS 2024 الـ 52 (Self-Assessment Checklist)",
        titleEn: "Annual GIAS 2024 Standards Conformance Self-Assessment Diagnostic Tool",
        category: "تقييم ذاتي",
        description: "أداة تشخيص شاملة لفحص التوافق مع كافة معايير المراجعة الداخلية وتحديد الفجوات.",
        format: "xlsx",
        fileName: "GIAS_2024_Standards_Conformance_Diagnostic_Tool.xlsx",
        fileSizeBytes: "3.8 MB",
        pagesOrSheetsCount: "12 شيت عمل",
        contentSnippet: `أداة التقييم الذاتي للتوافق المعياري:
- تصنيف التوافق لكل معيار: متوافق عموماً (GC)، متوافق جزئياً (PC)، غير متوافق (DNC).
- فحص المتطلبات الإلزامية للمجالات الخمسة: الغرض، الأخلاقيات، الحوكمة، الإدارة، والأداء.
- توثيق الأدلة الثبوتية لكل بند تقييم قبل طلب الفحص الخارجي.`,
      },
      {
        id: "f-s15-4",
        titleAr: "حقيبة الجاهزية للتقييم الخارجي المستقل (EQA Readiness & External Review Pack)",
        titleEn: "External Quality Assessment (EQA) Readiness Dossier & Evidence Binder",
        category: "التقييم الخارجي",
        description: "ملف الجاهزية الشامل لاجتياز الفحص الخماسي المستقل من معهد IIA أو بيوت الخبرة العالمية.",
        format: "pdf",
        fileName: "EQA_Readiness_Dossier_and_Evidence_Binder.pdf",
        fileSizeBytes: "5.2 MB",
        pagesOrSheetsCount: "48 صفحة",
        contentSnippet: `ملف الجاهزية للتقييم الخارجي EQA:
- قائمة المستندات المطلوبة للفريق الخارجي (PBC List).
- استبيانات استطلاع رأي لجنة المراجعة والإدارة التنفيذية.
- نماذج مطابقة الاستقلالية والميثاق وخطط التدريب.`,
      },
      {
        id: "f-s15-5",
        titleAr: "التقرير السنوي لبرنامج ضمان وتحسين الجودة المرفوع للجنة المراجعة (Annual QAIP Board Report)",
        titleEn: "Annual QAIP Quality Assessment Report & Continuous Improvement Plan for Audit Committee",
        category: "تقارير الجودة",
        description: "نموذج التقرير السنوي الرسمي الشامل لرئيس المراجعة أمام لجنة المراجعة متضمناً الرأي العام.",
        format: "docx",
        fileName: "Annual_QAIP_Report_to_Audit_Committee.docx",
        fileSizeBytes: "2.7 MB",
        pagesOrSheetsCount: "18 صفحة",
        contentSnippet: `التقرير السنوي للجودة للجنة المراجعة:
1. إقرار التوافق العام مع المعايير الدولية وأخلاقيات المهنة.
2. ملخص نتائج التقييمات الإشرافية والذاتية لملفات المهام.
3. خطة العمل التصحيحية لتطوير نشاط المراجعة (Action Plan).
4. اعتماد استمرار استخدام عبارة التوافق المعياري "Generally Conforms".`,
      },
      {
        id: "f-s15-6",
        titleAr: "شهادة التوافق المهني والاعتماد ونموذج درع الجودة (Quality Conformance Certificate)",
        titleEn: "Internal Audit Excellence & Professional Conformance Certificate Template",
        category: "شهادات واعتماد",
        description: "نموذج الشهادة المهنية المعتمدة لختام مسار التأهيل ونيل تصنيف التوافق العام GC.",
        format: "pdf",
        fileName: "Internal_Audit_Professional_Excellence_Certificate.pdf",
        fileSizeBytes: "1.9 MB",
        pagesOrSheetsCount: "صفحتان عاليتا الدقة",
        contentSnippet: `شهادة التميز والاعتماد المهني:
تشهد المنصة بأن المتدرب قد استوفى بنجاح كافة متطلبات برنامج التأهيل المهني الشامل في المراجعة الداخلية (15 مرحلة متكاملة) وتطبيق معايير GIAS 2024 بكفاءة واقتدار.`,
      },
    ],
  },
};

export function getStageFilesPackage(stageNumber: number): StageFilesPackage {
  return (
    STAGE_DOWNLOADABLE_FILES_DATABASE[stageNumber] ||
    STAGE_DOWNLOADABLE_FILES_DATABASE[1]
  );
}

export function getStageFilesCount(stageNumber: number): number {
  const pkg = STAGE_DOWNLOADABLE_FILES_DATABASE[stageNumber];
  return pkg ? pkg.files.length : 6;
}

export function triggerSingleFileDownload(file: StageDownloadableFile) {
  const element = document.createElement("a");
  const blob = new Blob([file.contentSnippet], { type: "text/plain;charset=utf-8" });
  element.href = URL.createObjectURL(blob);
  element.download = file.fileName;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  URL.revokeObjectURL(element.href);
}

export function triggerPackageZipDownload(pkg: StageFilesPackage) {
  const combinedContent =
    `================================================================================\n` +
    `📦 حزمة ملفات ونماذج المراجعة الداخلية المعتمدة\n` +
    `المرحلة: ${pkg.stageTitle}\n` +
    `إجمالي الملفات: ${pkg.totalFilesCount} ملفات • الحجم التقديري: ${pkg.packageTotalSize}\n` +
    `تاريخ الإصدار: 2026 • منصة خُطى للتدريب والاستشارات\n` +
    `================================================================================\n\n` +
    pkg.files
      .map(
        (f, idx) =>
          `--------------------------------------------------------------------------------\n` +
          `[ملف ${idx + 1}/${pkg.files.length}]: ${f.titleAr}\n` +
          `الاسم التقني: ${f.fileName} | الصيغة: ${f.format.toUpperCase()} | الحجم: ${f.fileSizeBytes}\n` +
          `التصنيف: ${f.category} | الصفحات/الشيتات: ${f.pagesOrSheetsCount}\n` +
          `الوصف:\n${f.description}\n` +
          `--------------------------------------------------------------------------------\n` +
          `محتوى النموذج والمخطط التنفيذي:\n\n` +
          f.contentSnippet +
          `\n\n`
      )
      .join("\n");

  const element = document.createElement("a");
  const blob = new Blob([combinedContent], { type: "text/plain;charset=utf-8" });
  element.href = URL.createObjectURL(blob);
  element.download = pkg.packageZipName.replace(".zip", "_files_suite.txt");
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  URL.revokeObjectURL(element.href);
}
