// src/services/customerServiceMockDatabase.ts
// LocalStorage-backed Live Interactive Database & Operations Engine for Khuta CX Platform

import {
  CustomerTicket,
  QAEvaluationScorecard,
  VoCImprovementInitiative,
  TicketStatus,
  TicketPriority,
  SUPPORTED_SECTORS,
  SectorType,
  EnterpriseOrganization,
  TicketAttachment,
} from "./customerServicePlatformTypes";

const TICKETS_STORAGE_KEY = "khuta_cx_tickets_v1";
const QA_STORAGE_KEY = "khuta_cx_qa_evaluations_v1";
const VOC_STORAGE_KEY = "khuta_cx_voc_initiatives_v1";
const ORGANIZATIONS_STORAGE_KEY = "khuta_cx_organizations_v1";

export const SEED_ORGANIZATIONS: EnterpriseOrganization[] = [
  {
    id: "org-alromensiah",
    slug: "alromensiah",
    nameAr: "مطاعم الرومانسية للضيافة والإعاشة",
    nameEn: "Al-Romensiah Restaurants & Hospitality",
    sector: "restaurants",
    commercialRegistration: "1010123456",
    officialEmail: "cx@alromensiah.com",
    supportPhone: "920000144",
    branches: ["فرع الرياض - طريق الملك فهد", "فرع الرياض - العليا", "فرع جدة - الروضة", "فرع الدمام - الشاطئ"],
    servicePromise: "نعدكم بوجبات طازجة، وسرعة توصيل قياسية، وحل فوري لأي ملاحظة برضاكم التام.",
    slaResponseHours: 0.25,
    slaResolutionHours: 2,
    createdAt: "2026-01-15T09:00:00",
    status: "verified",
    adminContact: {
      name: "أحمد بن منصور العتيبي",
      title: "مدير تجربة العميل والعمليات",
      email: "a.otaibi@alromensiah.com",
    },
  },
  {
    id: "org-alrajhi",
    slug: "alrajhi-bank",
    nameAr: "مصرف الراجحي للخدمات المصرفية",
    nameEn: "Al Rajhi Bank Financial Services",
    sector: "banking",
    commercialRegistration: "1010000029",
    officialEmail: "care@alrajhibank.com.sa",
    supportPhone: "920003344",
    branches: ["القنوات الرقمية ومصرفية الأفراد", "فرع الرياض - برج الراجحي", "فرع جدة - الكورنيش", "فرع مكة المكرمة"],
    servicePromise: "حماية أموالكم وحقوقكم المصرفية أولويتنا، استجابة سريعة ومعالجة دقيقة لجميع العمليات.",
    slaResponseHours: 0.2,
    slaResolutionHours: 24,
    createdAt: "2026-01-10T08:00:00",
    status: "verified",
    adminContact: {
      name: "سارة بنت خالد المطيري",
      title: "رئيسة وحدة حماية العملاء والالتزام",
      email: "s.mutairi@alrajhibank.com.sa",
    },
  },
  {
    id: "org-dallah-health",
    slug: "dallah-health",
    nameAr: "مجموعة مستشفيات دلة الصحية",
    nameEn: "Dallah Healthcare Group",
    sector: "healthcare",
    commercialRegistration: "1010214589",
    officialEmail: "patients@dallah-hospital.com",
    supportPhone: "920012222",
    branches: ["مستشفى دلة النخيل - الرياض", "مستشفى دلة نمار", "مجمع العيادات التخصصية"],
    servicePromise: "رعاية صحية بأعلى معايير الإنسانية والجودة، وصوت المريض في قلب كل قرار طبي.",
    slaResponseHours: 0.3,
    slaResolutionHours: 6,
    createdAt: "2026-01-20T10:00:00",
    status: "verified",
    adminContact: {
      name: "د. طارق السبيعي",
      title: "مدير شؤون المرضى وتجربة المستفيد",
      email: "t.subaie@dallah.com",
    },
  },
  {
    id: "org-noon",
    slug: "noon-store",
    nameAr: "نون للتجارة الإلكترونية والتسوق الرقمي",
    nameEn: "Noon E-Commerce & Logistics",
    sector: "ecommerce",
    commercialRegistration: "1010998877",
    officialEmail: "help@noon.com",
    supportPhone: "8001160210",
    branches: ["المتجر الإلكتروني وتطبيق الهاتف", "مستودعات الرياض المركزية", "مستودعات جدة اللوجستية"],
    servicePromise: "شحنات أصلية، توصيل دقيق، واسترجاع فوري وسهل دون أي تعقيد.",
    slaResponseHours: 0.5,
    slaResolutionHours: 12,
    createdAt: "2026-02-01T11:00:00",
    status: "verified",
    adminContact: {
      name: "عمر اليافعي",
      title: "مشرف العناية بالمتسوقين وسلاسل الإمداد",
      email: "o.yafei@noon.com",
    },
  },
  {
    id: "org-stc",
    slug: "stc-telecom",
    nameAr: "شركة الاتصالات السعودية (stc)",
    nameEn: "Saudi Telecom Company (stc)",
    sector: "telecom",
    commercialRegistration: "1010150261",
    officialEmail: "care@stc.com.sa",
    supportPhone: "900",
    branches: ["خدمات الألياف والإنترنت المنزلي", "شبكة الجوال وشرائح eSIM", "قطاع الأعمال والخدمات السحابية"],
    servicePromise: "اتصال رقمي لا ينقطع، وخدمة عملاء على مدار الساعة تضع احتياجكم في المقدمة.",
    slaResponseHours: 0.25,
    slaResolutionHours: 8,
    createdAt: "2026-02-05T09:30:00",
    status: "verified",
    adminContact: {
      name: "فهد بن ناصر القحطاني",
      title: "مدير الدعم الفني وتجربة العميل الرقمية",
      email: "f.qahtani@stc.com.sa",
    },
  },
  {
    id: "org-smsa",
    slug: "smsa-express",
    nameAr: "سمسا إكسبريس للشحن والنقل السريع",
    nameEn: "SMSA Express Transportation",
    sector: "logistics",
    commercialRegistration: "1010098765",
    officialEmail: "support@smsaexpress.com",
    supportPhone: "920009999",
    branches: ["مركز الفرز المركزي - الرياض", "فرع التحلية - جدة", "محطة الشحن السريع - الدمام"],
    servicePromise: "تسليم موثوق في الوقت المحدد، وسلامة تامة لكل شحنة وأمانة نتولاها.",
    slaResponseHours: 0.3,
    slaResolutionHours: 6,
    createdAt: "2026-02-12T14:00:00",
    status: "verified",
    adminContact: {
      name: "وليد المحمود",
      title: "مدير خدمة العملاء والعمليات اللوجستية",
      email: "w.mahmoud@smsaexpress.com",
    },
  },
  {
    id: "org-imam-edu",
    slug: "imam-university",
    nameAr: "جامعة الإمام محمد بن سعود الإسلامية",
    nameEn: "Imam Mohammad Ibn Saud Islamic University",
    sector: "education",
    commercialRegistration: "7001234567",
    officialEmail: "support@imamu.edu.sa",
    supportPhone: "0112580000",
    branches: ["عمادة القبول والتسجيل", "عمادة التعليم الإلكتروني والمنصات", "المجمع الأكاديمي للطلاب والطالبات"],
    servicePromise: "بيئة تعليمية متميزة وتجربة أكاديمية سلسة ترتقي بمستقبل الطلاب والباحثين.",
    slaResponseHours: 1,
    slaResolutionHours: 18,
    createdAt: "2026-01-05T08:00:00",
    status: "verified",
    adminContact: {
      name: "د. عبدالعزيز الهزاع",
      title: "عميد شؤون الطلاب وجودة الخدمات",
      email: "a.hazza@imamu.edu.sa",
    },
  },
  {
    id: "org-balady-qassim",
    slug: "balady-qassim",
    nameAr: "أمانة منطقة القصيم - بلدي",
    nameEn: "Qassim Municipality - Balady Services",
    sector: "government",
    commercialRegistration: "7009876543",
    officialEmail: "beneficiary@qassim.gov.sa",
    supportPhone: "940",
    branches: ["أمانة منطقة القصيم - المركز الرئيسي", "بلدية بريدة الفرعية", "بلدية عنيزة", "منصة بلدي الرقمية"],
    servicePromise: "خدمة المواطن والمقيم بكل شفافية وسرعة، وتسخير كافة الإمكانات لتسهيل المعاملات.",
    slaResponseHours: 1,
    slaResolutionHours: 24,
    createdAt: "2026-01-01T08:00:00",
    status: "verified",
    adminContact: {
      name: "م. سليمان الفهيد",
      title: "مدير عام تجربة المستفيد وخدمة العملاء 940",
      email: "s.fuhaid@qassim.gov.sa",
    },
  },
  {
    id: "org-dur-hospitality",
    slug: "dur-hospitality",
    nameAr: "فنادق ومنتجعات دور للضيافة",
    nameEn: "Dur Hospitality & Resorts",
    sector: "hospitality",
    commercialRegistration: "1010045612",
    officialEmail: "guests@dur.sa",
    supportPhone: "920008888",
    branches: ["فندق ماريوت الرياض", "منتجع مكارم النخيل - جدة", "أجنحة دور السكنية"],
    servicePromise: "إقامة استثنائية وضيافة أصيلة تليق بضيوفنا وتضمن راحتهم التامة.",
    slaResponseHours: 0.2,
    slaResolutionHours: 2,
    createdAt: "2026-01-15T09:00:00",
    status: "verified",
    adminContact: {
      name: "ماجد الشهري",
      title: "مدير علاقات النزلاء وجودة الخدمة",
      email: "m.shehri@dur.sa",
    },
  },
];

const SEED_TICKETS: CustomerTicket[] = [
  {
    id: "KH-2026-0912",
    title: "تأخر البت في إصدار رخصة البناء السكنية عبر منصة بلدي",
    description: "قدمت طلب إصدار رخصة بناء سكني في بلدية عنيزة عبر منصة بلدي منذ أكثر من 10 أيام عمل دون تحديث أو إفادة بملاحظات هندسية واضحة، رغم اكتمال كافة المخططات المعتمدة وسداد الرسوم.",
    expectedOutcome: "اعتماد رخصة البناء فوراً أو إرسال إفادة رسمية بسبب التأخير وتحديد موعد الإنجاز.",
    sector: "government",
    organizationId: "org-balady-qassim",
    organizationName: "أمانة منطقة القصيم - بلدي",
    organizationSlug: "balady-qassim",
    category: "تأخر البت في المعاملات والتراخيص",
    branchOrLocation: "بلدية عنيزة",
    affectedProductOrService: "معاملة رخصة بناء سكني رقم 440219",
    incidentDateTime: "2026-10-23T10:00:00",
    createdAt: "2026-10-23T10:15:00",
    updatedAt: "2026-10-23T11:00:00",
    voiceNoteDurationSeconds: 35,
    voiceNoteTranscription: "السلام عليكم، رفعت طلب رخصة بناء سكني عبر منصة بلدي ومكتمل كل الإجراءات وسددت، ولها 10 أيام واقفة في بلدية عنيزة، أرجو النظر في المعاملة واعتمادها في أسرع وقت.",
    attachments: [
      {
        id: "att-gov-1",
        name: "إشعار_سداد_رسوم_الرخصة.png",
        url: "/images/customer-service/customer-service-hero.webp",
        size: "920 KB",
        type: "image",
      },
    ],
    customerName: "فهد بن عبدالله التميمي",
    customerPhone: "+966 55 987 6543",
    customerEmail: "f.tamimi@example.com",
    isVip: false,
    preferredContactMethod: "whatsapp",
    channel: "customer_portal",
    status: "in_progress",
    priority: "medium",
    aiSuggestedCategory: "تأخر البت في المعاملات والتراخيص",
    aiSentiment: "مُحبط",
    aiUrgencyScore: 6,
    tensionScore: 68,
    detectedDialect: "اللهجة النجدية",
    customerEffortScore: 4,
    assignedDepartment: "إدارة تجربة المستفيد",
    assignedAgentName: "م. سليمان الفهيد",
    caseCoordinator: "م. سليمان الفهيد",
    slaTargetFirstResponseHours: 2,
    slaTargetResolutionHours: 48,
    slaFirstResponseDueDate: "2026-10-23T11:15:00",
    slaResolutionDueDate: "2026-10-24T10:15:00",
    isFirstResponseBreached: false,
    isResolutionBreached: false,
    escalationLevel: 0,
    timeline: [
      {
        id: "ev-gov-1",
        timestamp: "2026-10-23T10:15:00",
        actionAr: "تم تقديم البلاغ وتوليد رقم المرجع بنجاح عبر بوابة المستفيد",
        performedByRole: "المواطن المستفيد",
        performedByName: "فهد بن عبدالله التميمي",
        details: "تم تقديم البلاغ وتوليد رقم المرجع بنجاح عبر بوابة المستفيد",
        visibility: "public",
      },
      {
        id: "ev-gov-2",
        timestamp: "2026-10-23T10:45:00",
        actionAr: "إسناد المعاملة تلقائياً لمكتب رخص البناء ببلدية عنيزة وإشعار المهندس المشرف",
        performedByRole: "النظام الذكي",
        performedByName: "AI Routing Engine",
        details: "إسناد المعاملة تلقائياً لمكتب رخص البناء ببلدية عنيزة وإشعار المهندس المشرف",
        visibility: "internal_only",
      },
      {
        id: "ev-gov-3",
        timestamp: "2026-10-23T11:00:00",
        actionAr: "بدء فحص المعاملة والتواصل مع المكتب الهندسي لاستكمال التدقيق النهائي",
        performedByRole: "مهندس الرخص",
        performedByName: "م. سليمان الفهيد",
        details: "بدء فحص المعاملة والتواصل مع المكتب الهندسي لاستكمال التدقيق النهائي",
        visibility: "public",
      },
    ],
  },
  {
    id: "KH-2026-0841",
    title: "تأخر وصول وجبة عائلية أكثر من 50 دقيقة عن وقت التوصيل المستهدف",
    description: "تم طلب وجبة غداء عمل عبر التطبيق في تمام الساعة 1:15 ظهراً، ووصلت الشحنة بعد ساعة وربع بحالة باردة مع نقص في المشروبات المطلوبة.",
    expectedOutcome: "تعويض مالي فوري أو استبدال الطلب مع التحقيق في سبب تأخر سائق الفرع.",
    sector: "restaurants",
    organizationId: "org-alromensiah",
    organizationName: "مطاعم الرومانسية للضيافة والإعاشة",
    organizationSlug: "alromensiah",
    category: "تأخر توصيل الطلبات",
    branchOrLocation: "فرع الرياض - طريق الملك فهد",
    affectedProductOrService: "باقة الغداء العائلي رقم 4",
    incidentDateTime: "2026-10-23T13:15:00",
    createdAt: "2026-10-23T13:20:00",
    updatedAt: "2026-10-23T13:35:00",
    voiceNoteDurationSeconds: 42,
    voiceNoteTranscription: "السلام عليكم، طلبت وجبة غداء عائلي وتأخر السائق أكثر من 50 دقيقة والوجبة وصلت باردة والمشروبات ناقصة، أرجو التعويض الفوري أو إرسال وجبة بديلة.",
    attachments: [
      {
        id: "att-1",
        name: "صورة_الوجبة_الباردة_والأكياس.jpg",
        url: "/images/customer-service/customer-service-hero.webp",
        size: "1.4 MB",
        type: "image",
      },
      {
        id: "att-2",
        name: "فاتورة_الطلب_رقم_982.png",
        url: "/images/customer-service/customer-service-hero.webp",
        size: "680 KB",
        type: "image",
      },
    ],
    customerName: "سعد بن تركي الهذلي",
    customerPhone: "+966 50 123 4567",
    customerEmail: "saad.turki@example.com",
    isVip: true,
    preferredContactMethod: "whatsapp",
    channel: "mobile_app",
    status: "in_progress",
    priority: "high",
    aiSuggestedCategory: "تأخر توصيل الطلبات",
    aiSentiment: "غاضب جداً",
    aiUrgencyScore: 8,
    tensionScore: 88,
    detectedDialect: "اللهجة النجدية",
    deEscalationProtocolActive: true,
    customerEffortScore: 4,
    isDuplicateRisk: false,
    restitutionWallet: {
      amount: 85,
      type: "discount_voucher",
      status: "granted",
      code: "REST-883921",
      approvedAt: "2026-10-23T13:35:00",
      note: "تعويض وجبة بديلة مجانية + قسيمة ولاء فورية",
    },
    isAuditLinked: true,
    auditFindingId: "IA-RCA-7712",
    auditFindingTitle: "تكرار عطل شاشة المطبخ KDS وتأخر أسطول التوصيل",
    auditRootCauseCategory: "عطل تقني متكرر",
    assignedDepartment: "إدارة العمليات والتشغيل",
    assignedAgentName: "فيصل الشمري",
    caseCoordinator: "فاطمة الدوسري (منسق تجربة العميل)",
    slaTargetFirstResponseHours: 0.25,
    slaTargetResolutionHours: 2,
    slaFirstResponseDueDate: "2026-10-23T13:35:00",
    slaResolutionDueDate: "2026-10-23T15:20:00",
    isFirstResponseBreached: false,
    isResolutionBreached: false,
    escalationLevel: 0,
    solutionSummary: "تم التواصل الفوري مع العميل عبر واتساب، وتنسيق إرسال وجبة بديلة طازجة مجانية وتفعيل قسيمة ولاء.",
    rootCauseIdentified: "ازدحام السائقين وتأخر التجهيز في المطبخ الفرعي بسبب عطل شاشة المطبخ KDS.",
    correctiveActionTaken: "إعادة ضبط طابعة المطبخ الرديفة وفصل مهام السائقين المباشرين.",
    timeline: [
      {
        id: "ev-1",
        timestamp: "2026-10-23T13:20:00",
        actionAr: "تسجيل البلاغ عبر التطبيق الذكي",
        performedByRole: "العميل",
        performedByName: "سعد بن تركي",
        details: "تم إنشاء التذكرة وإرسال إشعار استلام تلقائي وتحديد رقم المرجع.",
        visibility: "public",
      },
      {
        id: "ev-2",
        timestamp: "2026-10-23T13:25:00",
        actionAr: "فحص أولي وتعيين الحالة للعمليات",
        performedByRole: "المساعد الذكي / المشرف",
        performedByName: "محرك الذكاء الاصطناعي",
        details: "تصنيف تلقائي عالي الأولوية للعميل VIP مع تحديد مسؤول المتابعة حتى الحل.",
        visibility: "internal_only",
      },
      {
        id: "ev-3",
        timestamp: "2026-10-23T13:35:00",
        actionAr: "بدء المعالجة والتواصل مع العميل",
        performedByRole: "ممثل خدمة العملاء",
        performedByName: "فيصل الشمري",
        details: "تم التحدث مع العميل وامتصاص غضبه وفق بروتوكول HEAT وتحديد مهلة الحل خلال 45 دقيقة.",
        visibility: "public",
      },
    ],
  },
  {
    id: "KH-2026-0842",
    title: "تكرار قيد خصم بنكي مزدوج عند الشراء عبر بوابة الدفع الإلكتروني",
    description: "قمت بعملية شراء بقيمة 1,250 ريال، ووصلتني رسالتان بالخصم وتكرر القيد في كشف حساب بطاقة مدى مرتين مع عدم اكتمال أمر الشراء في المتجر.",
    expectedOutcome: "إلغاء القيد المكرر وإعادة 1,250 ريال للحساب مع إفادة بنكية رسمية.",
    sector: "banking",
    organizationId: "org-alrajhi",
    organizationName: "مصرف الراجحي للخدمات المصرفية",
    organizationSlug: "alrajhi-bank",
    category: "عمليات بطاقات الصراف والائتمان",
    branchOrLocation: "القنوات الرقمية - بوابة مدى",
    affectedProductOrService: "بوابة سداد وربط الحسابات المصرفية",
    incidentDateTime: "2026-10-23T10:00:00",
    createdAt: "2026-10-23T10:15:00",
    updatedAt: "2026-10-23T12:00:00",
    customerName: "د. ريم بنت عبدالله السلطان",
    customerPhone: "+966 55 987 6543",
    customerEmail: "reem.alsultan@example.edu.sa",
    isVip: true,
    preferredContactMethod: "phone",
    channel: "customer_portal",
    status: "solution_offered",
    priority: "critical",
    aiSuggestedCategory: "عمليات بطاقات الصراف والائتمان",
    aiSentiment: "مُحبط",
    aiUrgencyScore: 9,
    tensionScore: 74,
    detectedDialect: "العربية الفصحى",
    deEscalationProtocolActive: true,
    isAuditLinked: true,
    auditFindingId: "IA-RCA-4491",
    auditFindingTitle: "قصور التراجع التلقائي في بوابة الدفع الإلكتروني وتكرار القيود البنكية",
    auditRootCauseCategory: "خلل تشغيلي",
    isDuplicateRisk: false,
    assignedDepartment: "إدارة العمليات المصرفية ومكافحة الاحتيال",
    assignedAgentName: "أحمد بن منصور العتيبي",
    caseCoordinator: "أحمد بن منصور العتيبي",
    slaTargetFirstResponseHours: 0.2,
    slaTargetResolutionHours: 24,
    slaFirstResponseDueDate: "2026-10-23T10:27:00",
    slaResolutionDueDate: "2026-10-24T10:15:00",
    isFirstResponseBreached: false,
    isResolutionBreached: false,
    escalationLevel: 1,
    solutionSummary: "تم فحص سجلات الربط مع شبكة المدفوعات السعودية وتم إلغاء الحجز المعلق (Hold Reverse) وإعادة المبلغ لحساب العميلة فورياً وإرسال خطاب إشعار بنكي معتمد.",
    rootCauseIdentified: "انقطاع شبكة لحظي في بوابة الدفع الخارجية أثناء مصادقة 3D-Secure.",
    correctiveActionTaken: "تفعيل التراجع التلقائي التام (Auto-Rollback) في واجهة برمجة التطبيقات API عند فقدان الاتصال.",
    refundAmountAuthorized: 1250,
    refundApprovedBy: "عبدالعزيز الغامدي (مدير العمليات المصرفية)",
    timeline: [
      {
        id: "ev-201",
        timestamp: "2026-10-23T10:15:00",
        actionAr: "تسجيل بلاغ قيد مالي مكرر",
        performedByRole: "العميل",
        performedByName: "د. ريم السلطان",
        details: "تم رفع صورة إشعار الخصم ورقم البطاقة المقنّع.",
        visibility: "public",
      },
      {
        id: "ev-202",
        timestamp: "2026-10-23T10:22:00",
        actionAr: "استجابة أولى وتصعيد للعمليات المصرفية",
        performedByRole: "مشرف العناية بالعملاء",
        performedByName: "نورة القحطاني",
        details: "تحويل عاجل لإدارة التسويات والتحقق من رقم المعاملة البنكية RRN.",
        visibility: "internal_only",
      },
      {
        id: "ev-203",
        timestamp: "2026-10-23T12:00:00",
        actionAr: "إلغاء الخصم المزدوج واعتماد الحل",
        performedByRole: "مسؤول العمليات المصرفية",
        performedByName: "أحمد العتيبي",
        details: "تم إلغاء الحجز وإرسال كشف حساب محدث للعميلة بانتظار تأكيد الاستلام.",
        visibility: "public",
      },
    ],
  },
  {
    id: "KH-2026-0843",
    title: "تلف شحنة أجهزة طبية أثناء النقل الجاف بدلاً من النقل المبرد",
    description: "استلمنا شحنة كواشف مخبرية من المستودع المركزي دون حفظها في درجات الحرارة المبردة المطلوبة (2-8 درجات مئوية)، مما يجعل الكواشف غير صالحة للاستخدام الطبي.",
    expectedOutcome: "استبدال كامل ومجاني للشحنة مع شهادة إتلاف وإعادة تقييم شركة الشحن اللوجستية.",
    sector: "healthcare",
    organizationId: "org-dallah-health",
    organizationName: "مجموعة مستشفيات دلة الصحية",
    organizationSlug: "dallah-health",
    category: "صرف الأدوية والصيدلية",
    branchOrLocation: "مستشفى الأمل التخصصي - جدة",
    affectedProductOrService: "شحنة كواشف مخبرية BioCheck-Q",
    incidentDateTime: "2026-10-22T16:00:00",
    createdAt: "2026-10-22T16:30:00",
    updatedAt: "2026-10-23T09:00:00",
    customerName: "د. طارق بن خالد الزهراني",
    customerPhone: "+966 54 321 0987",
    customerEmail: "t.zahrani@alamal-hospital.med.sa",
    isVip: true,
    preferredContactMethod: "email",
    channel: "email",
    status: "resolved_confirmed",
    priority: "critical",
    aiSuggestedCategory: "صرف الأدوية والصيدلية",
    aiSentiment: "غاضب جداً",
    aiUrgencyScore: 10,
    tensionScore: 92,
    detectedDialect: "اللهجة الحجازية",
    deEscalationProtocolActive: true,
    isAuditLinked: true,
    auditFindingId: "IA-RCA-5510",
    auditFindingTitle: "إخفاق مقاول النقل اللوجستي في الالتزام بدرجات التبريد الإلزامية للكواشف الطبية",
    auditRootCauseCategory: "إخفاق مورد خارجي",
    isDuplicateRisk: false,
    assignedDepartment: "إدارة التأمين وسلاسل الإمداد الطبية",
    assignedAgentName: "خلود السبيعي",
    caseCoordinator: "خلود السبيعي",
    slaTargetFirstResponseHours: 0.3,
    slaTargetResolutionHours: 6,
    slaFirstResponseDueDate: "2026-10-22T16:48:00",
    slaResolutionDueDate: "2026-10-22T22:30:00",
    isFirstResponseBreached: false,
    isResolutionBreached: false,
    escalationLevel: 2,
    solutionSummary: "تم التنسيق لإرسال شحنة بديلة مبردة مباشرة من المستودع الإقليمي مع جهاز تسجيل حرارة (Data Logger)، واستلام العينات التالفة لإتلافها نظامياً وتحميل التكلفة لشركة النقل.",
    rootCauseIdentified: "عدم تفعيل ملصق الشحن المبرد (Cold-Chain Label) من الموظف المناوب في المستودع.",
    correctiveActionTaken: "إلزام المستودع بمسح باركود حراري إلزامي قبل إصدار بوليصة الشحن.",
    customerRatingCSAT: 5,
    customerFeedbackComment: "«سرعة تحرك مذهلة واحترافية عالية في إدارة أزمة كانت ستعطل فحوصات المرضى. شكراً لاهتمامكم البالغ بمطايير الجودة الطبية».",
    customerConfirmationStatus: "confirmed_satisfied",
    timeline: [
      {
        id: "ev-301",
        timestamp: "2026-10-22T16:30:00",
        actionAr: "استلام بريد شكوى عاجلة جداً",
        performedByRole: "العميل",
        performedByName: "د. طارق الزهراني",
        details: "شكوى مصحوبة بتقرير استلام غير مطابق لدرجة الحرارة.",
        visibility: "public",
      },
      {
        id: "ev-302",
        timestamp: "2026-10-22T16:40:00",
        actionAr: "تأكيد الاستلام والتواصل المباشر مع رئيس قسم المختبرات",
        performedByRole: "مدير تجربة العميل الطبي",
        performedByName: "خلود السبيعي",
        details: "تأكيد بدء خطة الطوارئ وتجهيز الشحنة البديلة.",
        visibility: "public",
      },
      {
        id: "ev-303",
        timestamp: "2026-10-22T21:00:00",
        actionAr: "تسليم الشحنة البديلة وإغلاق الحالة بنجاح",
        performedByRole: "سائق النقل المبرد المعتمد",
        performedByName: "فريق اللوجستيات",
        details: "توقيع محضر استلام مطابق لمعايير الحرارة 4.2 مئوية.",
        visibility: "public",
      },
    ],
  },
  {
    id: "KH-2026-0844",
    title: "اقتراح: تفعيل نظام التنبيهات المباشر عند توقف الفصول التدريبية",
    description: "أقترح إضافة إشعار عبر الرسائل النصية القصيرة عند إجراء صيانة دورية للمنصة التعليمية لتجنب دخول المتدربين أثناء الاختبارات التجريبية.",
    expectedOutcome: "تبني المقترح في التحديث القادم للبوابة الأكاديمية.",
    sector: "education",
    organizationId: "org-imam-edu",
    organizationName: "جامعة الإمام محمد بن سعود الإسلامية",
    organizationSlug: "imam-university",
    category: "المنصة التعليمية والفصول الافتراضية",
    branchOrLocation: "المنصة الرقمية الموحدة",
    affectedProductOrService: "بوابة الاختبارات المهنية",
    incidentDateTime: "2026-10-21T09:00:00",
    createdAt: "2026-10-21T09:30:00",
    updatedAt: "2026-10-22T11:00:00",
    customerName: "أ. منيرة بنت صالح الدخيل",
    customerPhone: "+966 56 112 2334",
    customerEmail: "munira.dakheel@example.com",
    isVip: false,
    preferredContactMethod: "email",
    channel: "customer_portal",
    status: "resolved_confirmed",
    priority: "low",
    aiSuggestedCategory: "المنصة التعليمية والفصول الافتراضية",
    aiSentiment: "إيجابي",
    aiUrgencyScore: 2,
    isDuplicateRisk: false,
    assignedDepartment: "تقنية التعليم الرقمي",
    assignedAgentName: "م. حسام العبدلي",
    caseCoordinator: "م. حسام العبدلي",
    slaTargetFirstResponseHours: 1,
    slaTargetResolutionHours: 18,
    slaFirstResponseDueDate: "2026-10-21T10:30:00",
    slaResolutionDueDate: "2026-10-22T03:30:00",
    isFirstResponseBreached: false,
    isResolutionBreached: false,
    escalationLevel: 0,
    solutionSummary: "تم رفع المقترح لفريق تطوير المنصة واعتماده ضمن تحديث الربع الرابع (Sprint 24) مع شكر المتدربة وإرسال شهادة تقدير لمساهمتها.",
    customerRatingCSAT: 5,
    customerFeedbackComment: "«سعدت جداً بسماع صوتي كمتدربة وتطبيق المقترح فعلياً، هذه هي الروح الاحترافية التي نتوقعها من خُطى».",
    customerConfirmationStatus: "confirmed_satisfied",
    timeline: [
      {
        id: "ev-401",
        timestamp: "2026-10-21T09:30:00",
        actionAr: "استقبال اقتراح تحسيني",
        performedByRole: "المتدربة",
        performedByName: "منيرة الدخيل",
        details: "تسجيل فكرة تحسين تجربة المستخدم على بوابة الاختبارات.",
        visibility: "public",
      },
    ],
  },
];

const SEED_QA_SCORECARDS: QAEvaluationScorecard[] = [
  {
    id: "QA-2026-001",
    ticketId: "KH-2026-0841",
    agentName: "فيصل الشمري",
    evaluatorName: "سارة الناصر (مدير ضبط الجودة)",
    evaluationDate: "2026-10-23",
    channel: "whatsapp",
    scores: {
      factualAccuracy: 15,
      activeListeningAndEmpathy: 19,
      solutionClarityAndAction: 24,
      adherenceToProcedures: 19,
      documentationAndPrivacy: 20,
    },
    totalScore: 97,
    criticalFail: false,
    strengthsSummary: "تطبيق استثنائي لبروتوكول امتصاص الغضب، وضوح تام في جدول المواعيد دون وعود وهمية.",
    coachingRecommendations: "الاستمرار في الحفاظ على هذا المستوى الرفيع من اللباقة والاحترافية.",
  },
];

const SEED_VOC_INITIATIVES: VoCImprovementInitiative[] = [
  {
    id: "VOC-INIT-01",
    title: "أتمتة التراجع الفوري عن الحوالات المعلقة (Auto-Reverse Gateway)",
    sector: "banking",
    recurringIssueDescription: "رصد 14 شكوى خلال الشهر الحالي بشأن تكرار قيد الخصم عند حدوث بطء في بوابة الدفع الإلكتروني.",
    rootCauseAnalysis5Whys: [
      "تكرار خصم العميل مرتين -> انقطاع جلسة السداد قبل إرسال تأكيد الاستلام.",
      "عدم إرسال التأكيد -> مهلة الاستجابة (Timeout) كانت محددة بـ 15 ثانية وهي غير كافية.",
      "البوابة لا تلغي الحجز تلقائياً -> غياب الربط مع واجهة رد المبالغ الفوري Auto-Reversal.",
      "السبب الجذري: تأخر ترقية بروتوكول ISO 20022 في بوابة الدفع الخارجية.",
    ],
    impactedTicketsCount: 14,
    ownerName: "م. إبراهيم الخالدي (رئيس التحول الرقمي)",
    targetCompletionDate: "2026-11-15",
    status: "in_progress",
    targetMetricKpi: "تقليص شكاوى الخصم المكرر بنسبة 95%",
    currentActualResult: "تم اختبار البوابة التجريبية وانخفضت حالات التعليق بنسبة 80% في البيئة التجريبية.",
  },
  {
    id: "VOC-INIT-02",
    title: "منظومة الباركود الحراري للشحن المبرد في المطاعم والمستشفيات",
    sector: "restaurants",
    recurringIssueDescription: "شكاوى من وصول بعض الوجبات أو الأغذية المبردة بدرجات حرارة غير متطابقة أثناء فترات الذروة.",
    rootCauseAnalysis5Whys: [
      "حرارة الوجبات تتقلب -> عدم عزل حقائب التوصيل بصورة محكمة.",
      "حقائب التوصيل غير محكمة -> تآكل العوازل الحرارية دون فحص دوري.",
      "السبب الجذري: غياب قائمة فحص يومية قبل انطلاق السائق في الصباح.",
    ],
    impactedTicketsCount: 22,
    ownerName: "بدر الحربي (مدير العمليات وسلاسل الإمداد)",
    targetCompletionDate: "2026-11-01",
    status: "verified_effective",
    targetMetricKpi: "مؤشر حرارة الوجبات المطابق ≥ 99%",
    currentActualResult: "تم تطبيق الفحص الإلزامي وانخفضت شكاوى برودة الطعام إلى صفر خلال الأسبوع الماضي.",
  },
];

// ============================================================================
// DATABASE REPOSITORY CLASS
// ============================================================================
class CustomerServiceDatabase {
  private getOrganizationsFromStorage(): EnterpriseOrganization[] {
    try {
      const data = localStorage.getItem(ORGANIZATIONS_STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // fallback
    }
    this.saveOrganizationsToStorage(SEED_ORGANIZATIONS);
    return SEED_ORGANIZATIONS;
  }

  private saveOrganizationsToStorage(orgs: EnterpriseOrganization[]): void {
    try {
      localStorage.setItem(ORGANIZATIONS_STORAGE_KEY, JSON.stringify(orgs));
    } catch {
      // ignore
    }
  }

  public getAllOrganizations(): EnterpriseOrganization[] {
    return this.getOrganizationsFromStorage();
  }

  public getOrganizationById(id: string): EnterpriseOrganization | undefined {
    const list = this.getOrganizationsFromStorage();
    return list.find((o) => o.id === id || o.slug === id);
  }

  public getOrganizationBySlug(slug: string): EnterpriseOrganization | undefined {
    const list = this.getOrganizationsFromStorage();
    return list.find((o) => o.slug === slug || o.id === slug);
  }

  public registerOrganization(payload: Omit<EnterpriseOrganization, "id" | "createdAt" | "status">): EnterpriseOrganization {
    const orgs = this.getOrganizationsFromStorage();
    const newId = `org-${Date.now().toString(36)}`;
    const baseSlug = payload.slug?.trim() ? payload.slug.trim().toLowerCase().replace(/\s+/g, "-") : `org-${Date.now().toString(36)}`;
    const newOrg: EnterpriseOrganization = {
      ...payload,
      id: newId,
      slug: baseSlug,
      createdAt: new Date().toISOString(),
      status: "verified",
    };
    orgs.unshift(newOrg);
    this.saveOrganizationsToStorage(orgs);
    return newOrg;
  }

  public getTicketsByOrganization(orgId: string): CustomerTicket[] {
    const tickets = this.getAllTickets();
    return tickets.filter((t) => t.organizationId === orgId || t.organizationSlug === orgId);
  }

  private getTicketsFromStorage(): CustomerTicket[] {
    try {
      const data = localStorage.getItem(TICKETS_STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // fallback
    }
    this.saveTicketsToStorage(SEED_TICKETS);
    return SEED_TICKETS;
  }

  private saveTicketsToStorage(tickets: CustomerTicket[]): void {
    try {
      localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      // ignore
    }
  }

  public getAllTickets(): CustomerTicket[] {
    return this.getTicketsFromStorage();
  }

  public getTicketById(id: string): CustomerTicket | undefined {
    const list = this.getTicketsFromStorage();
    return list.find((t) => t.id.toLowerCase() === id.trim().toLowerCase());
  }

  public createTicket(payload: {
    title: string;
    description: string;
    expectedOutcome: string;
    sector: SectorType;
    organizationId?: string;
    organizationName?: string;
    organizationSlug?: string;
    category: string;
    branchOrLocation: string;
    affectedProductOrService: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    isVip?: boolean;
    preferredContactMethod?: "phone" | "email" | "whatsapp";
    channel?: CustomerTicket["channel"];
    priority?: TicketPriority;
    voiceNoteUrl?: string;
    voiceNoteDurationSeconds?: number;
    voiceNoteTranscription?: string;
    attachments?: TicketAttachment[];
  }): CustomerTicket {
    const tickets = this.getTicketsFromStorage();

    // Generate unique serial number (e.g., KH-2026-0845)
    const nextNum = 840 + tickets.length + 1;
    const ticketId = `KH-2026-${String(nextNum).padStart(4, "0")}`;

    // Get sector config for SLA rules
    const sectorConfig = SUPPORTED_SECTORS.find((s) => s.id === payload.sector) || SUPPORTED_SECTORS[0];

    // Find linked organization
    let linkedOrg: EnterpriseOrganization | undefined;
    if (payload.organizationId) {
      linkedOrg = this.getOrganizationById(payload.organizationId);
    }
    if (!linkedOrg && payload.organizationSlug) {
      linkedOrg = this.getOrganizationBySlug(payload.organizationSlug);
    }
    if (!linkedOrg) {
      linkedOrg = this.getAllOrganizations().find((o) => o.sector === payload.sector);
    }

    const orgId = payload.organizationId || linkedOrg?.id;
    const orgName = payload.organizationName || linkedOrg?.nameAr || "مؤسسة معتمدة";
    const orgSlug = payload.organizationSlug || linkedOrg?.slug;

    const now = new Date();
    const firstResponseHours = linkedOrg ? linkedOrg.slaResponseHours : sectorConfig.slaFirstResponseHours;
    const resolutionHours = linkedOrg ? linkedOrg.slaResolutionHours : sectorConfig.slaResolutionHours;
    const firstResponseDue = new Date(now.getTime() + firstResponseHours * 3600 * 1000);
    const resolutionDue = new Date(now.getTime() + resolutionHours * 3600 * 1000);

    // AI simulated sentiment & urgency detector
    const textToAnalyze = (payload.title + " " + payload.description + " " + (payload.voiceNoteTranscription || "")).toLowerCase();
    let sentiment: CustomerTicket["aiSentiment"] = "محايد";
    let urgencyScore = 5;

    if (
      textToAnalyze.includes("كارثة") ||
      textToAnalyze.includes("احتيال") ||
      textToAnalyze.includes("غاضب") ||
      textToAnalyze.includes("محامي") ||
      textToAnalyze.includes("تسمم") ||
      textToAnalyze.includes("سرقة")
    ) {
      sentiment = "غاضب جداً";
      urgencyScore = 9;
    } else if (textToAnalyze.includes("تأخر") || textToAnalyze.includes("مشكلة") || textToAnalyze.includes("خطأ")) {
      sentiment = "مُحبط";
      urgencyScore = 7;
    } else if (textToAnalyze.includes("اقتراح") || textToAnalyze.includes("شكر") || textToAnalyze.includes("تحسين")) {
      sentiment = "إيجابي";
      urgencyScore = 3;
    }

    // Check potential duplicate risk
    const isDuplicate = tickets.some(
      (t) =>
        t.customerPhone === payload.customerPhone &&
        t.status !== "resolved_confirmed" &&
        t.status !== "administratively_closed"
    );

    const newTicket: CustomerTicket = {
      id: ticketId,
      title: payload.title,
      description: payload.description,
      expectedOutcome: payload.expectedOutcome,
      sector: payload.sector,
      organizationId: orgId,
      organizationName: orgName,
      organizationSlug: orgSlug,
      category: payload.category || sectorConfig.defaultCategories[0],
      branchOrLocation: payload.branchOrLocation || "الفرع الرئيسي",
      affectedProductOrService: payload.affectedProductOrService || "خدمة عامة",
      incidentDateTime: now.toISOString(),
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      voiceNoteUrl: payload.voiceNoteUrl,
      voiceNoteDurationSeconds: payload.voiceNoteDurationSeconds,
      voiceNoteTranscription: payload.voiceNoteTranscription,
      attachments: payload.attachments || [],
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      customerEmail: payload.customerEmail,
      isVip: payload.isVip ?? false,
      preferredContactMethod: payload.preferredContactMethod || "whatsapp",
      channel: payload.channel || "customer_portal",
      status: "new",
      priority: payload.priority || (urgencyScore >= 8 ? "critical" : urgencyScore >= 6 ? "high" : "medium"),
      aiSuggestedCategory: payload.category,
      aiSentiment: sentiment,
      aiUrgencyScore: urgencyScore,
      isDuplicateRisk: isDuplicate,
      assignedDepartment: sectorConfig.defaultDepartments[0] || "إدارة العمليات وتجربة العميل",
      assignedAgentName: "قيد التعيين الآلي",
      caseCoordinator: "منسق العناية بالعميل الموحد",
      slaTargetFirstResponseHours: firstResponseHours,
      slaTargetResolutionHours: resolutionHours,
      slaFirstResponseDueDate: firstResponseDue.toISOString(),
      slaResolutionDueDate: resolutionDue.toISOString(),
      isFirstResponseBreached: false,
      isResolutionBreached: false,
      escalationLevel: 0,
      timeline: [
        {
          id: `ev-${Date.now()}-1`,
          timestamp: now.toISOString(),
          actionAr: "استقبال وتوثيق البلاغ الجديد",
          performedByRole: "العميل",
          performedByName: payload.customerName,
          details: `تم إنشاء التذكرة وتوجيهها لمؤسسة [${orgName}] برقم مرجعي فريد [${ticketId}] وإرسال إشعار فوري وتحديد الموعد المستهدف للحل (${resolutionDue.toLocaleTimeString("ar-SA")}).${payload.attachments && payload.attachments.length > 0 ? ` (مرفق ${payload.attachments.length} صور/مستندات)` : ""}${payload.voiceNoteDurationSeconds ? ` (مرفق مقطع صوتي: ${payload.voiceNoteDurationSeconds} ثانية)` : ""}`,
          visibility: "public",
        },
      ],
    };

    tickets.unshift(newTicket);
    this.saveTicketsToStorage(tickets);
    return newTicket;
  }

  public updateTicketStatus(
    id: string,
    newStatus: TicketStatus,
    note: string,
    performedByRole: string,
    performedByName: string,
    isPublic: boolean = true
  ): boolean {
    const tickets = this.getTicketsFromStorage();
    const index = tickets.findIndex((t) => t.id === id);
    if (index === -1) return false;

    const t = tickets[index];
    t.status = newStatus;
    t.updatedAt = new Date().toISOString();

    t.timeline.push({
      id: `ev-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionAr: `تحديث الحالة إلى: [${this.getStatusLabelAr(newStatus)}]`,
      performedByRole,
      performedByName,
      details: note,
      visibility: isPublic ? "public" : "internal_only",
    });

    this.saveTicketsToStorage(tickets);
    return true;
  }

  public assignTicket(
    id: string,
    department: string,
    agentName: string,
    coordinatorName: string,
    byUser: string
  ): boolean {
    const tickets = this.getTicketsFromStorage();
    const index = tickets.findIndex((t) => t.id === id);
    if (index === -1) return false;

    const t = tickets[index];
    t.assignedDepartment = department;
    t.assignedAgentName = agentName;
    t.caseCoordinator = coordinatorName;
    t.status = "assigned";
    t.updatedAt = new Date().toISOString();

    t.timeline.push({
      id: `ev-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionAr: "إحالة وتعيين الحالة للقسم والمسؤول",
      performedByRole: "مشرف التوزيع",
      performedByName: byUser,
      details: `تم توجيه البلاغ إلى [${department}] - الموظف المسؤول: [${agentName}]، ومنسق المتابعة حتى الحل: [${coordinatorName}].`,
      visibility: "public",
    });

    this.saveTicketsToStorage(tickets);
    return true;
  }

  public submitCustomerFeedback(
    id: string,
    rating: number,
    comment: string,
    confirmationStatus: "confirmed_satisfied" | "objected"
  ): boolean {
    const tickets = this.getTicketsFromStorage();
    const index = tickets.findIndex((t) => t.id === id);
    if (index === -1) return false;

    const t = tickets[index];
    t.customerRatingCSAT = rating;
    t.customerFeedbackComment = comment;
    t.customerConfirmationStatus = confirmationStatus;
    t.updatedAt = new Date().toISOString();

    if (confirmationStatus === "confirmed_satisfied") {
      t.status = "resolved_confirmed";
    } else {
      t.status = "reopened";
      t.reopenReason = comment;
    }

    t.timeline.push({
      id: `ev-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionAr: confirmationStatus === "confirmed_satisfied" ? "تأكيد الحل ورضا العميل" : "اعتراض العميل وإعادة فتح الحالة",
      performedByRole: "العميل",
      performedByName: t.customerName,
      details: `التقييم: (${rating}/5). تعليق العميل: "${comment}". الحالة الحالية: [${this.getStatusLabelAr(t.status)}].`,
      visibility: "public",
    });

    this.saveTicketsToStorage(tickets);
    return true;
  }

  public authorizeRefund(
    id: string,
    amount: number,
    approvedBy: string,
    reason: string
  ): boolean {
    const tickets = this.getTicketsFromStorage();
    const index = tickets.findIndex((t) => t.id === id);
    if (index === -1) return false;

    const t = tickets[index];
    t.refundAmountAuthorized = amount;
    t.refundApprovedBy = approvedBy;
    t.updatedAt = new Date().toISOString();

    t.timeline.push({
      id: `ev-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionAr: `اعتماد تسوية وتعويض مالي بمبلغ ${amount} ريال`,
      performedByRole: "صاحب الصلاحية المالية المستقل (DOA)",
      performedByName: approvedBy,
      details: `تم فحص البلاغ وموافقة التدقيق المالي وصرف تعويض بمبلغ ${amount} ريال وفق سياسة التعويضات المؤسسية. مبرر الاعتماد: ${reason}.`,
      visibility: "public",
    });

    this.saveTicketsToStorage(tickets);
    return true;
  }

  public escalateTicket(id: string, newLevel: 1 | 2 | 3 | 4, reason: string, byUser: string): boolean {
    const tickets = this.getTicketsFromStorage();
    const index = tickets.findIndex((t) => t.id === id);
    if (index === -1) return false;

    const t = tickets[index];
    t.escalationLevel = newLevel;
    t.status = "escalated";
    t.priority = "critical";
    t.updatedAt = new Date().toISOString();

    const levelTitles = ["الموظف", "المشرف المباشر", "مدير الإدارة", "مدير تجربة العميل", "الإدارة التنفيذية"];

    t.timeline.push({
      id: `ev-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionAr: `تصعيد الحالة إلى المستوى ${newLevel}: [${levelTitles[newLevel]}]`,
      performedByRole: "محرك التصعيد الآلي",
      performedByName: byUser,
      details: `تم رفع الحالة لمستوى إداري أعلى لضمان سرعة المعالجة وتفادي خرق SLA. السبب: ${reason}.`,
      visibility: "public",
    });

    this.saveTicketsToStorage(tickets);
    return true;
  }

  public getStatusLabelAr(status: TicketStatus): string {
    const map: Record<TicketStatus, string> = {
      new: "جديدة",
      triaging: "قيد الفرز والتحليل",
      assigned: "محالة للإدارة المختصة",
      in_progress: "قيد المعالجة المباشرة",
      waiting_customer: "بانتظار معلومات من العميل",
      waiting_internal_approval: "بانتظار اعتماد مالي/إداري",
      solution_offered: "تم تقديم الحل المقترح",
      waiting_customer_confirmation: "بانتظار تأكيد العميل",
      resolved_confirmed: "تم الإغلاق برضا المستفيد ✓",
      administratively_closed: "إغلاق إداري معتمد",
      reopened: "أعيد فتحها للمراجعة",
      escalated: "مصعّدة لمستوى إداري أعلى ⚠️",
      rejected: "مرفوضة مع توثيق السبب",
    };
    return map[status] || status;
  }

  // ==========================================================================
  // QA EVALUATIONS
  // ==========================================================================
  public getQAScorecards(): QAEvaluationScorecard[] {
    try {
      const data = localStorage.getItem(QA_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(SEED_QA_SCORECARDS));
    return SEED_QA_SCORECARDS;
  }

  public saveQAScorecard(scorecard: Omit<QAEvaluationScorecard, "id" | "totalScore">): QAEvaluationScorecard {
    const list = this.getQAScorecards();
    const total =
      scorecard.scores.factualAccuracy +
      scorecard.scores.activeListeningAndEmpathy +
      scorecard.scores.solutionClarityAndAction +
      scorecard.scores.adherenceToProcedures +
      scorecard.scores.documentationAndPrivacy;

    const full: QAEvaluationScorecard = {
      ...scorecard,
      id: `QA-2026-${String(list.length + 1).padStart(3, "0")}`,
      totalScore: total,
    };

    list.unshift(full);
    try {
      localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
    return full;
  }

  // ==========================================================================
  // VOC IMPROVEMENT INITIATIVES
  // ==========================================================================
  public getVoCInitiatives(): VoCImprovementInitiative[] {
    try {
      const data = localStorage.getItem(VOC_STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    localStorage.setItem(VOC_STORAGE_KEY, JSON.stringify(SEED_VOC_INITIATIVES));
    return SEED_VOC_INITIATIVES;
  }

  public createVoCInitiative(initiative: Omit<VoCImprovementInitiative, "id">): VoCImprovementInitiative {
    const list = this.getVoCInitiatives();
    const full: VoCImprovementInitiative = {
      ...initiative,
      id: `VOC-INIT-${String(list.length + 1).padStart(2, "0")}`,
    };
    list.unshift(full);
    try {
      localStorage.setItem(VOC_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
    return full;
  }

  // ==========================================================================
  // STRATEGIC DIFFERENTIATORS: RESTITUTION, ZERO-COLD TRANSFER & AUDIT BRIDGE
  // ==========================================================================
  public grantInstantRestitution(
    ticketId: string,
    amount: number,
    type: "instant_refund" | "discount_voucher" | "courtesy_points" | "free_replacement",
    note: string
  ): boolean {
    const tickets = this.getTicketsFromStorage();
    const index = tickets.findIndex((t) => t.id === ticketId);
    if (index === -1) return false;
    const t = tickets[index];

    const voucherCode = `REST-${Math.floor(100000 + Math.random() * 900000)}`;
    t.restitutionWallet = {
      amount,
      type,
      status: "granted",
      code: voucherCode,
      approvedAt: new Date().toISOString(),
      note,
    };
    t.solutionSummary = (t.solutionSummary ? t.solutionSummary + "\n" : "") + `تم اعتماد تسوية وتعويض فوري بقيمة ${amount} ر.س (${type}) بكود ترضية: ${voucherCode}.`;
    t.refundAmountAuthorized = amount;
    t.refundApprovedBy = "محفظة التمكين الفوري - موظف الخط الأول";

    t.timeline.push({
      id: `evt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionAr: `صرف تعويض فوري من محفظة التمكين (${amount} ر.س)`,
      performedByRole: "ممثل خدمة العملاء",
      performedByName: t.assignedAgentName || "الموظف المعتمد",
      details: `تم منح العميل تسوية وترضية فورية (${type}) بكود معتمد: ${voucherCode}. ملاحظة التسوية: ${note}`,
      visibility: "public",
    });

    this.saveTicketsToStorage(tickets);
    return true;
  }

  public performZeroColdTransfer(
    ticketId: string,
    toDepartment: string,
    toAgent: string,
    handoverSummary: string
  ): boolean {
    const tickets = this.getTicketsFromStorage();
    const index = tickets.findIndex((t) => t.id === ticketId);
    if (index === -1) return false;
    const t = tickets[index];

    const fromAgent = t.assignedAgentName || "الموظف السابق";
    t.assignedDepartment = toDepartment;
    t.assignedAgentName = toAgent;
    t.caseCoordinator = toAgent;
    t.status = "in_progress";

    if (!t.zeroColdTransferHistory) {
      t.zeroColdTransferHistory = [];
    }

    t.zeroColdTransferHistory.push({
      fromAgent,
      toAgent,
      toDepartment,
      timestamp: new Date().toISOString(),
      handoverSummary,
    });

    t.timeline.push({
      id: `evt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionAr: `تحويل ذكي بدون تكرار (Zero Cold Transfer) إلى ${toAgent}`,
      performedByRole: "نقل السياق والمرفقات",
      performedByName: fromAgent,
      details: `تم تسليم ملف العميل كاملاً (الصوت، الصور، التفرغات، الحالة المزاجية) إلى [${toDepartment} - ${toAgent}] دون حاجة العميل لإعادة سرد قصته. ملخص التسليم: ${handoverSummary}`,
      visibility: "public",
    });

    this.saveTicketsToStorage(tickets);
    return true;
  }

  public linkTicketToInternalAudit(
    ticketId: string,
    findingTitle: string,
    rootCauseCategory: "خلل تشغيلي" | "قصور في تدريب الكادر" | "عطل تقني متكرر" | "إخفاق مورد خارجي" | "غموض في السياسات"
  ): string {
    const tickets = this.getTicketsFromStorage();
    const index = tickets.findIndex((t) => t.id === ticketId);
    if (index === -1) return "";
    const t = tickets[index];

    const findingId = `IA-RCA-${Math.floor(1000 + Math.random() * 9000)}`;
    t.isAuditLinked = true;
    t.auditFindingId = findingId;
    t.auditFindingTitle = findingTitle;
    t.auditRootCauseCategory = rootCauseCategory;

    t.timeline.push({
      id: `evt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionAr: `ربط رقابي مغلق بالمراجعة الداخلية وسجل المخاطر (${findingId})`,
      performedByRole: "إدارة الجودة والرقابة الداخلية",
      performedByName: "فريق المراجعة المستمرة",
      details: `تم تصعيد الشكوى المتكررة كحالة مراجعة سبب جذري (RCA): ${findingTitle} [التصنيف: ${rootCauseCategory}].`,
      visibility: "internal_only",
    });

    this.saveTicketsToStorage(tickets);
    return findingId;
  }

  public getAuditLinkedTickets(): CustomerTicket[] {
    return this.getAllTickets().filter((t) => t.isAuditLinked);
  }

  // ==========================================================================
  // METRICS CALCULATOR
  // ==========================================================================
  public calculateSystemMetrics(sectorFilter?: SectorType | "all") {
    let tickets = this.getAllTickets();
    if (sectorFilter && sectorFilter !== "all") {
      tickets = tickets.filter((t) => t.sector === sectorFilter);
    }

    const totalTickets = tickets.length;
    const closedTickets = tickets.filter(
      (t) => t.status === "resolved_confirmed" || t.status === "administratively_closed"
    ).length;

    const ratedTickets = tickets.filter((t) => t.customerRatingCSAT !== undefined && t.customerRatingCSAT > 0);
    const avgCsat =
      ratedTickets.length > 0
        ? (ratedTickets.reduce((acc, t) => acc + (t.customerRatingCSAT || 0), 0) / ratedTickets.length).toFixed(1)
        : "4.8";

    const csatPercent =
      ratedTickets.length > 0
        ? Math.round(
            (ratedTickets.filter((t) => (t.customerRatingCSAT || 0) >= 4).length / ratedTickets.length) * 100
          )
        : 95;

    const criticalTickets = tickets.filter((t) => t.priority === "critical").length;
    const escalatedTickets = tickets.filter((t) => t.status === "escalated" || t.escalationLevel > 0).length;
    const breachedSlaTickets = tickets.filter((t) => t.isResolutionBreached || t.isFirstResponseBreached).length;

    const slaComplianceRate =
      totalTickets > 0 ? Math.round(((totalTickets - breachedSlaTickets) / totalTickets) * 100) : 98;

    const firstContactResolvedCount = tickets.filter(
      (t) => t.status === "resolved_confirmed" && t.timeline.length <= 3
    ).length;
    const fcrRate = totalTickets > 0 ? Math.round((firstContactResolvedCount / totalTickets) * 100) : 89;

    return {
      totalTickets,
      closedTickets,
      openTickets: totalTickets - closedTickets,
      criticalTickets,
      escalatedTickets,
      avgCsat,
      csatPercent,
      slaComplianceRate,
      fcrRate,
      npsScore: 68,
      avgFirstResponseMinutes: 12,
      avgResolutionHours: 2.8,
    };
  }
}

export const customerServiceDb = new CustomerServiceDatabase();
