import {
  ProblemRequest,
  Specialist,
  SolutionDomain,
  RequestStatus,
  Quotation,
  DiagnosticSummary,
} from '@/types/halakHuna';

const STORAGE_KEY_REQUESTS = 'halak_huna_requests_v1';
const STORAGE_KEY_SPECIALISTS = 'halak_huna_specialists_v1';

export const SOLUTION_DOMAINS: SolutionDomain[] = [
  {
    id: 'marketing_sales',
    title: 'التسويق والمبيعات والنمو',
    description: 'تشخيص انخفاض المبيعات، تحسين معدل التحويل، وإدارة الحملات الرقمية',
    iconName: 'TrendingUp',
    examples: [
      'مبيعات متجري انخفضت ولا أعرف السبب',
      'زيارات المتجر عالية لكن بدون شراء',
      'أحتاج خطة تسويقية لموسم التخفيضات',
    ],
  },
  {
    id: 'management_ops',
    title: 'الإدارة والتشغيل المؤسسي',
    description: 'تنظيم إجراءات العمل، مصفوفات الصلاحيات، وتحسين سلاسل التوريد',
    iconName: 'Workflow',
    examples: [
      'أحتاج تنظيم أعمال شركتي وتوثيق الإجراءات',
      'أواجه هدراً وتأخيراً في تسليم طلبات العملاء',
      'إعادة هيكلة المهام وتوزيع المسؤوليات',
    ],
  },
  {
    id: 'business_consulting',
    title: 'الأعمال والاستشارات الاستراتيجية',
    description: 'تحويل الأفكار إلى خطط عمل، دراسات الجدوى، ونماذج الإيرادات',
    iconName: 'Briefcase',
    examples: [
      'لدي فكرة مشروع وأحتاج تحويلها لخطة عملية',
      'تقييم جدوى التوسع وفتح فرع جديد',
      'إعداد عرض استثماري متكامل للمستثمرين',
    ],
  },
  {
    id: 'tech_coding',
    title: 'التقنية والبرمجة والمتاجر',
    description: 'إنشاء وتجهيز المتاجر الرقمية، ربط الأنظمة، وتطوير الحلول البرمجية',
    iconName: 'Code',
    examples: [
      'أريد إنشاء متجر إلكتروني ولا أعرف ما أحتاجه',
      'ربط المتجر بمنصات الدفع وشركات الشحن',
      'تطوير موقع تعريفي احترافي وسريع',
    ],
  },
  {
    id: 'data_reports',
    title: 'البيانات والتقارير المالية',
    description: 'تنظيم البيانات، إعداد لوحات القيادة، وتحليل القوائم والمؤشرات',
    iconName: 'BarChart3',
    examples: [
      'لدي ملفات إكسل كثيرة وأحتاج تنظيمها وتحليلها',
      'بناء لوحة مؤشرات أداء تفاعلية للمبيعات',
      'تنظيم التقارير المحاسبية والمطابقات الشهرية',
    ],
  },
  {
    id: 'design_content',
    title: 'التصميم والمحتوى والهوية',
    description: 'تصميم الهويات التجارية، واجهات المستخدم، وكتابة المحتوى الإبداعي',
    iconName: 'PenTool',
    examples: [
      'أحتاج إعداد عرض تقديمي احترافي لمجلس الإدارة',
      'تصميم هوية بصرية كاملة وتطبيقاتها',
      'كتابة نصوص تسويقية مقنعة لصفحات المنتجات',
    ],
  },
  {
    id: 'learning_training',
    title: 'التعليم والتدريب وتطوير الفرق',
    description: 'بناء البرامج التدريبية المخصصة، تأهيل الكوادر، وقياس أثر التعلم',
    iconName: 'GraduationCap',
    examples: [
      'خطة تدريب وتأهيل فريق المبيعات وخدمة العملاء',
      'إعداد حقيبة تدريبية للائحة العمل الداخلية',
      'تطوير مسار مهني متخصص لمنسوبي الشركة',
    ],
  },
  {
    id: 'other_services',
    title: 'خدمات مهنية ومتعددة',
    description: 'كل ما يخرج عن التصنيفات السابقة ونبحث لك عن المختص الأنسب',
    iconName: 'Award',
    examples: [
      'لدي مشكلة أخرى لا أجدها ضمن التصنيفات أعلاه',
      'تحدٍ خاص يجمع بين التقنية والقانون والتشغيل',
      'مشروع خاص يحتاج إلى دراسة وتقدير مخصص',
    ],
  },
];

const SEED_SPECIALISTS: Specialist[] = [
  {
    id: 'spec-1',
    name: 'أ. ياسر الشمري',
    organizationName: 'حلول النمو الرقمي',
    roleTitle: 'استشاري نمو المتاجر والتحليلات',
    avatarText: 'يش',
    bio: 'أكثر من 9 سنوات في تشخيص مشاكل المتاجر الإلكترونية في السوق السعودي، وتحسين مسارات الشراء ومعدلات التحويل (CRO).',
    domains: ['marketing_sales', 'data_reports'],
    skills: ['تحليل مسار العميل', 'Google Analytics 4', 'تحسين معدل التحويل', 'استراتيجيات التسعير', 'تسويق الأداء'],
    hourlyRate: 350,
    startingPrice: 2200,
    capacityStatus: 'available',
    rating: 4.9,
    reviewsCount: 38,
    isVerified: true,
    completedProjectsCount: 52,
    experienceYears: 9,
    responseTimeHours: 3,
  },
  {
    id: 'spec-2',
    name: 'م. رزان الغامدي',
    organizationName: 'رواد الحوكمة والتشغيل',
    roleTitle: 'خبير هندسة الإجراءات والرقابة الداخلية',
    avatarText: 'رغ',
    bio: 'مهندسة صناعية متخصصة في توثيق الإجراءات التشغيلية (SOPs)، مصفوفات تفويض الصلاحيات، وتقليص الهدر المالي والإداري.',
    domains: ['management_ops', 'business_consulting'],
    skills: ['توثيق الإجراءات SOP', 'مصفوفات RACI', 'تقييم المخاطر التشغيلية', 'مؤشرات الأداء KPIs', 'منهجية Lean'],
    hourlyRate: 400,
    startingPrice: 3500,
    capacityStatus: 'available',
    rating: 5.0,
    reviewsCount: 29,
    isVerified: true,
    completedProjectsCount: 41,
    experienceYears: 8,
    responseTimeHours: 4,
  },
  {
    id: 'spec-3',
    name: 'أ. فهد المطيري',
    organizationName: 'مسار التخطيط الاستثماري',
    roleTitle: 'مستشار دراسات الجدوى وتأسيس المشاريع',
    avatarText: 'فم',
    bio: 'مستشار معتمد في دراسات الجدوى ونماذج الأعمال الناشئة، ساعد أكثر من 60 مشروعاً في الانتقال من فكرة إلى خطة تمويل وتشغيل.',
    domains: ['business_consulting', 'data_reports'],
    skills: ['دراسات الجدوى الاقتصادية', 'النمذجة المالية', 'خطط العمل الاستثمارية', 'Pitch Deck', 'تحليل السوق السعودي'],
    hourlyRate: 450,
    startingPrice: 4000,
    capacityStatus: 'busy',
    rating: 4.8,
    reviewsCount: 44,
    isVerified: true,
    completedProjectsCount: 63,
    experienceYears: 11,
    responseTimeHours: 6,
  },
  {
    id: 'spec-4',
    name: 'م. طارق العتيبي',
    organizationName: 'منظومة التقنية المتكاملة',
    roleTitle: 'معماري منصات وحلول تجارة إلكترونية',
    avatarText: 'طع',
    bio: 'متخصص في بناء وتكامل المتاجر الرقمية (سلة، زد، شوبيفاي، أنظمة مخصصة)، وبوابات الدفع وحلول الشحن والربط البرمجي API.',
    domains: ['tech_coding'],
    skills: ['تأسيس متاجر سلة وزد', 'ربط Webhooks & API', 'تحسين سرعة الصفحات', 'أتمتة الطلبات', 'أمن المتاجر'],
    hourlyRate: 300,
    startingPrice: 1800,
    capacityStatus: 'available',
    rating: 4.9,
    reviewsCount: 57,
    isVerified: true,
    completedProjectsCount: 89,
    experienceYears: 7,
    responseTimeHours: 2,
  },
  {
    id: 'spec-5',
    name: 'أ. ليلى السبيعي',
    organizationName: 'استوديو نصوص وهوية',
    roleTitle: 'أخصائية هوية وعروض تنفيذية ومحتوى',
    avatarText: 'لس',
    bio: 'صياغة العروض التقديمية الاستراتيجية لكبار المسؤولين، وبناء المحتوى التسويقي المعزز للمصداقية والهوية البصرية.',
    domains: ['design_content', 'learning_training'],
    skills: ['تصميم عروض C-Level Decks', 'كتابة محتوى إبداعي', 'أدلة الهوية التجارية', 'انفوجرافيك وتقارير', 'تصميم UI'],
    hourlyRate: 250,
    startingPrice: 1500,
    capacityStatus: 'available',
    rating: 4.95,
    reviewsCount: 33,
    isVerified: true,
    completedProjectsCount: 48,
    experienceYears: 6,
    responseTimeHours: 2,
  },
];

const SEED_REQUESTS: ProblemRequest[] = [
  {
    id: 'req-1042',
    refNumber: 'HLK-2026-1042',
    clientType: 'organization',
    clientName: 'عبدالرحمن الشهري',
    clientOrgName: 'مؤسسة زاد الأناقة للمستلزمات الرجالية',
    clientEmail: 'al-shehri@zadanaqa.sa',
    clientPhone: '+966 50 123 4567',
    preferredContactMethod: 'whatsapp',
    problemTitle: 'مبيعات متجري انخفضت بنسبة 40% ولا نعرف السبب رغم بقاء الزيارات الإعلانية',
    initialDescription:
      'أطلقنا متجرنا الإلكتروني منذ 8 أشهر وكانت الأمور تسير جيداً بمبيعات تصل إلى 70 ألف ريال شهرياً. خلال آخر شهرين انخفضت المبيعات فجأة إلى 38 ألف ريال رغم أننا ننفق نفس الميزانية الإعلانية على سناب شات وتيك توك والزيارات ما تزال مستمرة. لا نعرف هل المشكلة في صفحات المنتجات، أم في عملية الدفع، أم أن هناك مشكلة تسعير؟ نحتاج إلى حل عاجل ومحدد.',
    expectedOutcome:
      'تحديد السبب الحقيقي لانخفاض المبيعات، وإصلاح نقاط التسرب في صفحة الشراء، واستعادة معدل التحويل إلى ما فوق 2.2% مع تقرير خطوات علاجية قابلة للتنفيذ المباشر.',
    selectedDomain: 'marketing_sales',
    estimatedBudget: '3,000 - 5,000 ريال',
    targetTimeline: 'أسبوعين',
    priorityLevel: 'urgent',
    attachments: [
      { id: 'att-1', name: 'تقرير_مبيعات_سلة_الربع_الأخير.xlsx', size: '1.4 ميجابايت', type: 'spreadsheet', uploadedAt: '2026-10-22' },
      { id: 'att-2', name: 'لقطات_شاشة_مسار_الشراء.pdf', size: '3.8 ميجابايت', type: 'pdf', uploadedAt: '2026-10-22' },
    ],
    status: 'awaiting_client_approval',
    slaHoursTarget: 24,
    createdAt: '2026-10-22T09:30:00Z',
    updatedAt: '2026-10-24T14:15:00Z',
    agreedToPolicy: true,
    diagnosticSummary: {
      detectedDomainTitle: 'التسويق والمبيعات والنمو',
      confidenceScore: 92,
      extractedGoal: 'استكشاف أسباب تسرب العملاء في مسار الشراء وإعادة تنشيط المبيعات',
      problemScope: 'تشخيص صفحات المنتجات + مسار إنهاء الطلب + تجربة الدفع والشحن',
      suggestedPathway: 'direct_execution',
      suggestedSpecialties: ['استشاري تحسين معدل التحويل (CRO)', 'محلل بيانات تجارة إلكترونية'],
      missingInfo: ['بيانات إحصاءات Abandoned Cart من لوحة سلة', 'معدل الارتداد حسب الصفحة'],
      isPreliminary: false,
      preliminaryAdviceNote: 'الانخفاض مع ثبات الزيارات يشير بنسبة 80% إلى عائق داخل المتجر (تجربة مستخدم أو سعر الشحن أو طريقة دفع متعثرة) وليس ضعفاً في الإعلان نفسه.',
      clarifications: [
        { question: 'هل تم تعديل أسعار الشحن أو تغيير شركة الشحن مؤخراً؟', clientAnswer: 'نعم غيرنا سياسة الشحن المجاني ورفعنا الحد الأدنى من 150 إلى 250 ريال قبل شهرين.' },
        { question: 'في أي مرحلة بالظبط يغادر الزائر؟ هل عند إضافة المنتج أم عند شاشة الدفع؟', clientAnswer: 'البيانات تظهر أن الإضافة للسلة ممتازة، لكن التراجع يحدث عند صفحة الدفع واختيار الشحن.' },
      ],
    },
    assignedSpecialistId: 'spec-1',
    assignedSpecialistName: 'أ. ياسر الشمري',
    quotation: {
      id: 'qt-1042',
      requestId: 'req-1042',
      refNumber: 'QT-HLK-2026-088',
      problemSummary: 'معالجة هبوط المبيعات بنسبة 40% الناتج عن احتكاك في صفحة إنهاء الطلب وسياسة الشحن',
      proposedSolution: 'تنفيذ تدقيق شامل لمسار التحويل (Conversion Audit) + إعادة هيكلة عرض الشحن والسلة + إعداد آلية استرداد السلات المتروكة عبر الواتساب',
      scopeOfWork: [
        'تحليل تقني وديموغرافي لـ 1,500 زيارة مسجلة ومقارنة سلوك الشراء قبل وبعد التعديل',
        'فحص واجهة الشراء على الجوال واكتشاف معوقات بوابة الدفع وتجربة إدخال العنوان',
        'تصميم استراتيجية عتبة الشحن المجاني الذكية (Dynamic Free Shipping Threshold)',
        'صياغة وبرمجة مسار استعادة السلات المتروكة (Abandoned Cart Recovery Flow)',
        'جلسة توجيهية مرئية لمدة 90 دقيقة مع العميل لتطبيق التوصيات وشرح لوحة المتابعة',
      ],
      deliverables: [
        { id: 'del-1', title: 'تقرير تدقيق مسار الشراء والتحويل (UX & Funnel Audit Report)', format: 'PDF تفاعلي عالي الجودة', description: 'يشمل خريطة الحرارة وتحديد 7 نقاط تسرب بدقة مع الحلول', status: 'pending' },
        { id: 'del-2', title: 'خطة استعادة السلات المتروكة المخصصة', format: 'مستند تشغيلي + قوالب رسائل واتساب معتمدة', description: 'نصوص مقنعة لزيادة نسبة الاسترداد إلى 18%', status: 'pending' },
        { id: 'del-3', title: 'دليل مؤشرات الأداء التشغيلية ومصفوفة المتابعة الأسبوعية', format: 'جدول تفاعلي (Excel / Sheets)', description: 'أداة حاسبة لمعدل التحويل وهامش الربح بعد خصم الإعلانات', status: 'pending' },
      ],
      timelineDays: 10,
      estimatedDeliveryDate: '2026-11-04',
      servicePrice: 3200,
      platformFee: 320,
      vatAmount: 528,
      totalPrice: 4048,
      revisionRoundsAllowed: 2,
      exceptions: [
        'لا يشمل تكلفة شحن البضائع أو الرسوم الشهرية لبرامج الواتساب الخارجية إن وجدت',
        'لا يشمل كتابة نصوص إعلانات جديدة خارج نطاق صفحات المتجر',
      ],
      cancellationTerms: 'استرداد كامل خلال 48 ساعة من الدفع في حال لم يبدأ التنفيذ، أو استرداد نسبي حسب المخرجات المنجزة وفق سياسة منصة حلّك هنا المعتمدة.',
      acceptanceCriteria: [
        'تسليم التقرير شاملاً التحليل بالأرقام واللقطات التوضيحية',
        'موافقة العميل على سلامة النطاق بعد الجلسة الاستشارية',
        'إغلاق ملاحظات التعديل خلال جولات المراجعة المتفق عليها',
      ],
      validityExpiryDate: '2026-10-31',
      status: 'sent',
      createdAt: '2026-10-23T11:00:00Z',
    },
    auditTrail: [
      { id: 'aud-1', fromStatus: 'draft', toStatus: 'received', changedBy: 'عبدالرحمن الشهري (العميل)', role: 'client', timestamp: '2026-10-22T09:30:00Z', reasonOrNote: 'تقديم الطلب عبر البوابة الإلكترونية' },
      { id: 'aud-2', fromStatus: 'received', toStatus: 'under_review', changedBy: 'فهد العصيمي (فريق الفرز)', role: 'triage', timestamp: '2026-10-22T10:15:00Z', reasonOrNote: 'فرز المشكلة وتحديدها ضمن مسار التسويق وتجربة المتجر' },
      { id: 'aud-3', fromStatus: 'under_review', toStatus: 'needs_more_info', changedBy: 'مساعد حلّك هنا الذكي', role: 'ai_assistant', timestamp: '2026-10-22T10:20:00Z', reasonOrNote: 'طرح أسئلة توضيحية حول سياسات الشحن ونقاط التراجع' },
      { id: 'aud-4', fromStatus: 'needs_more_info', toStatus: 'approved_for_execution', changedBy: 'عبدالرحمن الشهري (العميل)', role: 'client', timestamp: '2026-10-22T16:00:00Z', reasonOrNote: 'إكمال الإجابات واعتماد ملخص المشكلة' },
      { id: 'aud-5', fromStatus: 'approved_for_execution', toStatus: 'assigned_to_specialist', changedBy: 'سارة الدوسري (مديرة الحلول)', role: 'solution_manager', timestamp: '2026-10-23T08:30:00Z', reasonOrNote: 'إسناد الطلب للخبير ياسر الشمري بناء على مطابقة الخبرة 96%' },
      { id: 'aud-6', fromStatus: 'assigned_to_specialist', toStatus: 'drafting_quotation', changedBy: 'أ. ياسر الشمري (المتخصص)', role: 'specialist', timestamp: '2026-10-23T09:00:00Z', reasonOrNote: 'بدء صياغة نطاق العمل والمخرجات التفصيلية' },
      { id: 'aud-7', fromStatus: 'drafting_quotation', toStatus: 'quotation_sent', changedBy: 'إدارة العمليات', role: 'admin', timestamp: '2026-10-23T11:00:00Z', reasonOrNote: 'مراجعة العرض واعتماده وإرساله رسمياً إلى بريد وواتساب العميل' },
      { id: 'aud-8', fromStatus: 'quotation_sent', toStatus: 'awaiting_client_approval', changedBy: 'نظام المنصة', role: 'system', timestamp: '2026-10-23T11:01:00Z', reasonOrNote: 'العرض متاح للموافقة الفورية والدفع الآمن' },
    ],
  },
  {
    id: 'req-1077',
    refNumber: 'HLK-2026-1077',
    clientType: 'organization',
    clientName: 'م. خالد المنصور',
    clientOrgName: 'شركة البناء الحديث للمقاولات العامة',
    clientEmail: 'k.almansour@modernbuild.sa',
    clientPhone: '+966 55 987 6543',
    preferredContactMethod: 'email',
    problemTitle: 'أحتاج إلى تنظيم أعمال وإجراءات الشركة والرقابة على طلبات الشراء والمخزون',
    initialDescription:
      'نحن شركة مقاولات نمت بسرعة من 15 إلى 70 موظفاً خلال سنتين. حالياً كل التعاملات تتم باتصالات شفهية ورسائل واتساب ودفاتر يدوية. نواجه مشكلات مستمرة في تكرار شراء المواد، وفواتير غير معتمدة، وضياع عهد في مواقع العمل، ولا يوجد تسلسل صلاحيات واضح.',
    expectedOutcome:
      'دليل إجراءات رسمي موثق للعمليات والمشتريات والمستودعات، ومصفوفة تفويض صلاحيات معتمدة (DOA)، ونماذج معتمدة لطلبات الشراء واستلام المواد لمنع الهدر والسرقة.',
    selectedDomain: 'management_ops',
    estimatedBudget: '7,000 - 12,000 ريال',
    targetTimeline: 'شهر واحد',
    priorityLevel: 'strategic',
    attachments: [
      { id: 'att-3', name: 'الهيكل_التنظيمي_الحالي.pdf', size: '850 كيلوبايت', type: 'pdf', uploadedAt: '2026-10-18' },
    ],
    status: 'in_progress',
    slaHoursTarget: 48,
    createdAt: '2026-10-18T11:00:00Z',
    updatedAt: '2026-10-25T16:20:00Z',
    agreedToPolicy: true,
    diagnosticSummary: {
      detectedDomainTitle: 'الإدارة والتشغيل المؤسسي',
      confidenceScore: 95,
      extractedGoal: 'بناء منظومة حوكمة تشغيلية وتدفق مستندي للمشتريات والمستودعات',
      problemScope: 'إجراءات الشراء + الصلاحيات + الرقابة على المخزون والمشاريع',
      suggestedPathway: 'multi_disciplinary_team',
      suggestedSpecialties: ['مهندس إجراءات وحوكمة تشغيلية', 'مستشار مراجعة ورقابة داخلية'],
      missingInfo: ['عدد مشاريع المقاولات المفتوحة حالياً', 'النظام المحاسبي المستخدم إن وجد'],
      isPreliminary: false,
      preliminaryAdviceNote: 'النمو السريع بدون ضبط مستندي يؤدي عادة إلى تسرب 8-15% من أرباح المشروع في الهدر والتكرار.',
      clarifications: [
        { question: 'هل تستخدمون برنامج محاسبي معين مثل قيود أو زيرو أو إكسل فقط؟', clientAnswer: 'نستخدم إكسل وبرنامج محاسبي بسيط غير مربوط بالمستودعات.' },
      ],
    },
    assignedSpecialistId: 'spec-2',
    assignedSpecialistName: 'م. رزان الغامدي',
    multiProject: {
      id: 'proj-1077',
      requestId: 'req-1077',
      solutionManagerName: 'سارة الدوسري',
      solutionManagerEmail: 'sara.d@halakhuna.sa',
      tasks: [
        { id: 't-1', title: 'مسح وحصر العمليات الحالية ومقابلة مديري المشاريع', specialistId: 'spec-2', specialistName: 'م. رزان الغامدي', roleTitle: 'مهندس إجراءات', status: 'completed', dueDate: '2026-10-22', deliverablesCount: 1 },
        { id: 't-2', title: 'صياغة مصفوفة تفويض الصلاحيات المالية والإدارية (DOA Matrix)', specialistId: 'spec-2', specialistName: 'م. رزان الغامدي', roleTitle: 'مهندس إجراءات', status: 'completed', dueDate: '2026-10-26', deliverablesCount: 1 },
        { id: 't-3', title: 'إعداد دورة المشتريات والمستودعات ونماذج الفحص والاستلام', specialistId: 'spec-2', specialistName: 'م. رزان الغامدي', roleTitle: 'مهندس إجراءات', status: 'in_progress', dueDate: '2026-11-02', deliverablesCount: 3, dependencies: ['t-1', 't-2'] },
        { id: 't-4', title: 'مراجعة الضوابط الرقابية ومنع التلاعب والاحتيال المالي', specialistId: 'spec-2', specialistName: 'د. نورة السبيعي', roleTitle: 'مستشار رقابة داخلية', status: 'pending', dueDate: '2026-11-08', deliverablesCount: 1, dependencies: ['t-3'] },
        { id: 't-5', title: 'ورشة تدريبية وتطبيقية لمديري المواقع والمحاسبين واعتماد التسليم', specialistId: 'spec-2', specialistName: 'سارة الدوسري', roleTitle: 'مدير الحل والتسليم', status: 'pending', dueDate: '2026-11-12', deliverablesCount: 1, dependencies: ['t-4'] },
      ],
      overallProgress: 45,
      status: 'active',
    },
    auditTrail: [
      { id: 'aud-20', fromStatus: 'draft', toStatus: 'received', changedBy: 'خالد المنصور (العميل)', role: 'client', timestamp: '2026-10-18T11:00:00Z', reasonOrNote: 'تقديم طلب لتنظيم أعمال الشركة' },
      { id: 'aud-21', fromStatus: 'received', toStatus: 'approved_for_execution', changedBy: 'إدارة العمليات', role: 'admin', timestamp: '2026-10-19T09:00:00Z', reasonOrNote: 'اعتماد الطلب كمشروع متعدد التخصصات وتعيين مدير حل' },
      { id: 'aud-22', fromStatus: 'approved_for_execution', toStatus: 'quotation_sent', changedBy: 'سارة الدوسري', role: 'solution_manager', timestamp: '2026-10-20T14:00:00Z', reasonOrNote: 'إرسال عرض عمل شامل بقيمة 9,500 ريال' },
      { id: 'aud-23', fromStatus: 'quotation_sent', toStatus: 'awaiting_payment', changedBy: 'خالد المنصور (العميل)', role: 'client', timestamp: '2026-10-21T10:00:00Z', reasonOrNote: 'موافقة العميل على العرض' },
      { id: 'aud-24', fromStatus: 'awaiting_payment', toStatus: 'in_progress', changedBy: 'النظام المالي', role: 'finance', timestamp: '2026-10-21T12:30:00Z', reasonOrNote: 'استكمال المتطلبات المالية وبدء مرحلة التنفيذ الأولى' },
    ],
  },
  {
    id: 'req-1095',
    refNumber: 'HLK-2026-1095',
    clientType: 'individual',
    clientName: 'هند القحطاني',
    clientEmail: 'hind.q@gmail.com',
    clientPhone: '+966 54 321 0987',
    preferredContactMethod: 'whatsapp',
    problemTitle: 'لدي فكرة مشروع تطبيق لوجستي وأحتاج مساعدة في تحويلها إلى خطة عملية ودراسة جدوى',
    initialDescription:
      'لدي فكرة تطبيق يربط أصحاب الشاحنات الصغيرة بالمزارع في منطقة عسير لنقل المنتجات الطازجة مباشرة للأسواق المركزية. لست متخصصة في التقنية ولا إدارة الأعمال، ولا أعرف من أين أبدأ، وما هي التكاليف التقديرية للبرمجة، وكيف أقدم الفكرة للمستثمرين أو بنك التنمية الاجتماعية.',
    expectedOutcome:
      'دراسة جدوى مبسطة وموثوقة، وخريطة طريق تقنية لتطوير التطبيق على مراحل، وعرض تقديمي مقنع للمستثمرين (Pitch Deck).',
    selectedDomain: 'business_consulting',
    estimatedBudget: '4,000 - 6,000 ريال',
    targetTimeline: '3 أسابيع',
    priorityLevel: 'normal',
    attachments: [],
    status: 'needs_diagnosis',
    slaHoursTarget: 24,
    createdAt: '2026-10-24T18:40:00Z',
    updatedAt: '2026-10-25T08:15:00Z',
    agreedToPolicy: true,
    diagnosticSummary: {
      detectedDomainTitle: 'الأعمال والاستشارات الاستراتيجية',
      confidenceScore: 88,
      extractedGoal: 'بلورة الفكرة الاستثمارية وصياغة النموذج الاقتصادي والتقني',
      problemScope: 'دراسة جدوى مبدئية + نموذج العمل التجاري BMC + المتطلبات التقنية للمشروع',
      suggestedPathway: 'diagnostic_session',
      suggestedSpecialties: ['مستشار دراسات جدوى واستثمار', 'مستشار منتجات رقمية'],
      missingInfo: ['هل تم إجراء أي استبيان مع المزارعين أو السائقين؟', 'هل يوجد تراخيص مطلوبة من هيئة النقل؟'],
      isPreliminary: true,
      preliminaryAdviceNote: 'فكرة واعدة في قطاع سلاسل الإمداد الزراعي، لكنها تتطلب التأكد من المتطلبات النظامية لهيئة النقل والبلديات قبل استثمار مبالغ برمجية.',
      clarifications: [
        { question: 'هل تملكين سيولة للتأسيس الذاتي أم تبحثين عن تمويل أو شريك مستثمر؟', clientAnswer: 'أبحث عن تمويل بنك التنمية الاجتماعية وقرض العمل الحر، مع إمكانية إدخال مستثمر ملائكي لاحقاً.' },
      ],
    },
    auditTrail: [
      { id: 'aud-31', fromStatus: 'draft', toStatus: 'received', changedBy: 'هند القحطاني', role: 'client', timestamp: '2026-10-24T18:40:00Z', reasonOrNote: 'تقديم المشكلة والطلب' },
      { id: 'aud-32', fromStatus: 'received', toStatus: 'needs_diagnosis', changedBy: 'مساعد حلّك هنا', role: 'ai_assistant', timestamp: '2026-10-25T08:15:00Z', reasonOrNote: 'الفكرة بحاجة إلى جلسة تشخيص استشارية لضبط المتطلبات النظامية والمالية' },
    ],
  },
  {
    id: 'req-1104',
    refNumber: 'HLK-2026-1104',
    clientType: 'organization',
    clientName: 'سلطان الدوسري',
    clientOrgName: 'براند أريج الصحراء للعطور',
    clientEmail: 'sultan@areej-perfumes.sa',
    clientPhone: '+966 56 777 8899',
    preferredContactMethod: 'whatsapp',
    problemTitle: 'تأسيس متجر عطور سعودي فاخر: هوية بصرية كاملة وتجهيز متجر سلة مع كتابة المحتوى',
    initialDescription:
      'أردنا إطلاق متجر عطور خاص بخلطات مبتكرة وبحاجة إلى شريك يتولى بناء هوية العلامة، صور المنتجات ثلاثية الأبعاد، وتجهيز متجر سلة بوابات الدفع والشحن، وكتابة قصة كل عطر بلغة شاعرية راقية.',
    expectedOutcome: 'متجر جاهز لاستقبال الطلبات مع هوية مكتملة ومحتوى متميز وتدريب على إدارة لوحة التحكم.',
    selectedDomain: 'design_content',
    estimatedBudget: '5,000 ريال',
    targetTimeline: 'أسبوعين',
    priorityLevel: 'normal',
    attachments: [],
    status: 'delivered',
    slaHoursTarget: 24,
    createdAt: '2026-10-10T14:00:00Z',
    updatedAt: '2026-10-24T18:00:00Z',
    agreedToPolicy: true,
    assignedSpecialistId: 'spec-5',
    assignedSpecialistName: 'أ. ليلى السبيعي',
    qualityReview: {
      id: 'qr-1104',
      requestId: 'req-1104',
      auditorName: 'عبدالله التميمي (مسؤول الجودة)',
      reviewedAt: '2026-10-24T15:00:00Z',
      isPassed: true,
      clientFeedbackNotes: 'خدمة احترافية فاخرة، المخرجات فاقت التوقعات والهوية عكست الفخامة التي طلبناها تماماً.',
      checklist: [
        { id: 'q-1', criterion: 'مطابقة الهوية البصرية للمعايير المتفق عليها وتسليم الملفات المفتوحة (AI, SVG, PDF)', isMet: true, auditorNotes: 'تم فحص حزمة الهوية كاملة' },
        { id: 'q-2', criterion: 'اكتمال إعداد متجر سلة واختبار عمل بوابات الدفع مدى وأبل باي والشحن', isMet: true, auditorNotes: 'تم تنفيذ عمليتي شراء تجريبية بنجاح' },
        { id: 'q-3', criterion: 'تدقيق نصوص وصف المنتجات وخلوها من الأخطاء اللغوية والإملائية', isMet: true, auditorNotes: 'نصوص عطرية إبداعية دقيقة' },
        { id: 'q-4', criterion: 'إجراء جلسة التسليم وتزويد العميل بدليل إدارة المتجر المكتوب', isMet: true, auditorNotes: 'تم التسليم وتأكيد العميل على الاستلام' },
      ],
    },
    auditTrail: [
      { id: 'aud-40', fromStatus: 'draft', toStatus: 'received', changedBy: 'سلطان الدوسري', role: 'client', timestamp: '2026-10-10T14:00:00Z', reasonOrNote: 'تسجيل الطلب' },
      { id: 'aud-41', fromStatus: 'received', toStatus: 'in_progress', changedBy: 'إدارة العمليات', role: 'admin', timestamp: '2026-10-12T09:00:00Z', reasonOrNote: 'اعتماد العرض وإسناد التنفيذ للمتخصصة ليلى السبيعي' },
      { id: 'aud-42', fromStatus: 'in_progress', toStatus: 'awaiting_qa_review', changedBy: 'أ. ليلى السبيعي', role: 'specialist', timestamp: '2026-10-23T16:00:00Z', reasonOrNote: 'رفع كافة المخرجات لمراجعة الجودة الداخلية' },
      { id: 'aud-43', fromStatus: 'awaiting_qa_review', toStatus: 'delivered', changedBy: 'مسؤول الجودة', role: 'qa', timestamp: '2026-10-24T18:00:00Z', reasonOrNote: 'اعتماد جودة التسليم وموافقة العميل الكاملة' },
    ],
  },
];

export const getRequests = (): ProblemRequest[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_REQUESTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_REQUESTS, JSON.stringify(SEED_REQUESTS));
      return SEED_REQUESTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_REQUESTS;
  } catch {
    return SEED_REQUESTS;
  }
};

export const saveRequests = (requests: ProblemRequest[]) => {
  try {
    localStorage.setItem(STORAGE_KEY_REQUESTS, JSON.stringify(requests));
  } catch (err) {
    console.warn('Failed to save requests to localStorage', err);
  }
};

export const getSpecialists = (): Specialist[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SPECIALISTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_SPECIALISTS, JSON.stringify(SEED_SPECIALISTS));
      return SEED_SPECIALISTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_SPECIALISTS;
  } catch {
    return SEED_SPECIALISTS;
  }
};

export const saveSpecialists = (specialists: Specialist[]) => {
  try {
    localStorage.setItem(STORAGE_KEY_SPECIALISTS, JSON.stringify(specialists));
  } catch (err) {
    console.warn('Failed to save specialists to localStorage', err);
  }
};

export const createNewProblemRequest = (data: Partial<ProblemRequest>): ProblemRequest => {
  const currentRequests = getRequests();
  const nextNum = 1100 + currentRequests.length + 1;
  const refNumber = `HLK-2026-${nextNum}`;

  const now = new Date().toISOString();
  const newRequest: ProblemRequest = {
    id: `req-${Date.now()}`,
    refNumber,
    clientType: data.clientType || 'individual',
    clientName: data.clientName || 'عميل كريم',
    clientOrgName: data.clientOrgName,
    clientEmail: data.clientEmail || 'client@example.com',
    clientPhone: data.clientPhone || '+966 50 000 0000',
    preferredContactMethod: data.preferredContactMethod || 'whatsapp',
    problemTitle: data.problemTitle || 'مشكلة عامة',
    initialDescription: data.initialDescription || '',
    expectedOutcome: data.expectedOutcome || 'الوصول إلى حل متخصص وفعال',
    selectedDomain: data.selectedDomain,
    estimatedBudget: data.estimatedBudget || 'غير محدد',
    targetTimeline: data.targetTimeline || 'غير محدد',
    priorityLevel: data.priorityLevel || 'normal',
    attachments: data.attachments || [],
    status: 'received',
    diagnosticSummary: data.diagnosticSummary,
    slaHoursTarget: 48,
    createdAt: now,
    updatedAt: now,
    agreedToPolicy: true,
    auditTrail: [
      {
        id: `aud-${Date.now()}`,
        fromStatus: 'draft',
        toStatus: 'received',
        changedBy: data.clientName || 'العميل',
        role: 'client',
        timestamp: now,
        reasonOrNote: 'استلام الطلب وتوليد الرقم المرجعي التلقائي',
      },
    ],
  };

  const updated = [newRequest, ...currentRequests];
  saveRequests(updated);
  return newRequest;
};

export const updateRequestStatus = (
  requestId: string,
  newStatus: RequestStatus,
  note: string,
  changedBy: string,
  role: string
): ProblemRequest | null => {
  const currentRequests = getRequests();
  const index = currentRequests.findIndex((r) => r.id === requestId);
  if (index === -1) return null;

  const target = currentRequests[index];
  const oldStatus = target.status;
  const now = new Date().toISOString();

  const auditEntry = {
    id: `aud-${Date.now()}`,
    fromStatus: oldStatus,
    toStatus: newStatus,
    changedBy,
    role,
    timestamp: now,
    reasonOrNote: note || `تغيير الحالة إلى ${newStatus}`,
  };

  const updatedReq: ProblemRequest = {
    ...target,
    status: newStatus,
    updatedAt: now,
    auditTrail: [auditEntry, ...target.auditTrail],
  };

  currentRequests[index] = updatedReq;
  saveRequests(currentRequests);
  return updatedReq;
};

export const assignSpecialistToRequest = (
  requestId: string,
  specialistId: string,
  assignedByName: string
): ProblemRequest | null => {
  const specialists = getSpecialists();
  const spec = specialists.find((s) => s.id === specialistId);
  if (!spec) return null;

  const currentRequests = getRequests();
  const index = currentRequests.findIndex((r) => r.id === requestId);
  if (index === -1) return null;

  const target = currentRequests[index];
  const now = new Date().toISOString();

  const updatedReq: ProblemRequest = {
    ...target,
    assignedSpecialistId: spec.id,
    assignedSpecialistName: spec.name,
    status: 'assigned_to_specialist',
    updatedAt: now,
    auditTrail: [
      {
        id: `aud-${Date.now()}`,
        fromStatus: target.status,
        toStatus: 'assigned_to_specialist',
        changedBy: assignedByName,
        role: 'operations',
        timestamp: now,
        reasonOrNote: `إسناد الطلب للخبير ${spec.name} (${spec.roleTitle})`,
      },
      ...target.auditTrail,
    ],
  };

  currentRequests[index] = updatedReq;
  saveRequests(currentRequests);
  return updatedReq;
};

export const updateQuotationDecision = (
  requestId: string,
  decision: 'accepted' | 'rejected',
  clientNotes?: string
): ProblemRequest | null => {
  const currentRequests = getRequests();
  const index = currentRequests.findIndex((r) => r.id === requestId);
  if (index === -1) return null;

  const target = currentRequests[index];
  if (!target.quotation) return null;

  const now = new Date().toISOString();
  const updatedQuotation: Quotation = {
    ...target.quotation,
    status: decision,
    clientNotes,
  };

  const nextStatus: RequestStatus = decision === 'accepted' ? 'awaiting_payment' : 'under_review';

  const updatedReq: ProblemRequest = {
    ...target,
    quotation: updatedQuotation,
    status: nextStatus,
    updatedAt: now,
    auditTrail: [
      {
        id: `aud-${Date.now()}`,
        fromStatus: target.status,
        toStatus: nextStatus,
        changedBy: target.clientName,
        role: 'client',
        timestamp: now,
        reasonOrNote:
          decision === 'accepted'
            ? 'موافقة العميل على عرض السعر والمخرجات وبانتظار بدء التغطية المالية'
            : `رفض العرض من قبل العميل: ${clientNotes || 'طلب تعديل النطاق أو التكلفة'}`,
      },
      ...target.auditTrail,
    ],
  };

  currentRequests[index] = updatedReq;
  saveRequests(currentRequests);
  return updatedReq;
};

/**
 * AI Diagnostic Clarifier & Analyzer Simulation
 * Takes client raw problem text and conversation history to intelligently:
 * 1. Understand natural Arabic language & intent
 * 2. Identify the most likely solution domain
 * 3. Formulate one high-value clarifying question or structured diagnostic summary
 */
export const runAiProblemDiagnosis = (
  problemText: string,
  previousClarifications: { question: string; clientAnswer?: string }[]
): {
  needsMoreClarification: boolean;
  nextQuestion?: string;
  summary: DiagnosticSummary;
} => {
  const lower = problemText.toLowerCase();

  // Keyword Domain Detection
  let detectedDomain: SolutionDomain = SOLUTION_DOMAINS[7]; // other
  if (lower.includes('مبيعات') || lower.includes('متجر') || lower.includes('تسويق') || lower.includes('شراء') || lower.includes('إعلان') || lower.includes('سلة') || lower.includes('زد')) {
    detectedDomain = SOLUTION_DOMAINS[0];
  } else if (lower.includes('تنظيم') || lower.includes('شركة') || lower.includes('إجراءات') || lower.includes('صلاحيات') || lower.includes('تشغيل') || lower.includes('هدر') || lower.includes('مخزون')) {
    detectedDomain = SOLUTION_DOMAINS[1];
  } else if (lower.includes('فكرة') || lower.includes('مشروع') || lower.includes('خطة') || lower.includes('جدوى') || lower.includes('استثمار') || lower.includes('تمويل')) {
    detectedDomain = SOLUTION_DOMAINS[2];
  } else if (lower.includes('برمجة') || lower.includes('تطبيق') || lower.includes('كود') || lower.includes('موقع') || lower.includes('ربط') || lower.includes('سيرفر')) {
    detectedDomain = SOLUTION_DOMAINS[3];
  } else if (lower.includes('ملفات') || lower.includes('بيانات') || lower.includes('إكسل') || lower.includes('تقرير') || lower.includes('أرقام') || lower.includes('محاسب')) {
    detectedDomain = SOLUTION_DOMAINS[4];
  } else if (lower.includes('تصميم') || lower.includes('هوية') || lower.includes('محتوى') || lower.includes('شعار') || lower.includes('عرض') || lower.includes('باوربوينت')) {
    detectedDomain = SOLUTION_DOMAINS[5];
  } else if (lower.includes('تدريب') || lower.includes('موظفين') || lower.includes('مهني') || lower.includes('كورس') || lower.includes('تأهيل')) {
    detectedDomain = SOLUTION_DOMAINS[6];
  }

  // Determine clarifying questions
  const questionsBank: Record<string, string[]> = {
    marketing_sales: [
      'هل لاحظت في أي خطوة بالتحديد يتوقف العميل (تصفح المنتجات، إضافة للسلة، أم عند الدفع والشحن)؟',
      'ما هي القنوات التسويقية الأساسية التي تجلب لك الزيارات حالياً؟',
      'هل قمت بتغيير الأسعار أو سياسة الشحن مؤخراً؟',
    ],
    management_ops: [
      'كم عدد الموظفين أو الفروع التي تشملها هذه المشكلة التشغيلية؟',
      'هل توجد حالياً أي سياسات أو إجراءات موثقة ومكتوبة أم أن الاعتماد على الاتفاق الشفهي؟',
      'ما هو أكبر عائق يسبب تأخر تسليم الأعمال أو الهدر المالي لديكم؟',
    ],
    business_consulting: [
      'هل لديك تقدير للميزانية المتاحة لتأسيس المشروع أو تبحث عن مستثمر أو تمويل بنكي؟',
      'هل تم فحص فكرة المشروع مع عملاء محتملين لمعرفة مدى استعدادهم للشراء؟',
      'ما هي الميزة التنافسية الأساسية التي تجعل فكرتك مختلفة عن المنافسين؟',
    ],
    tech_coding: [
      'هل تفضل استخدام منصة جاهزة (مثل سلة/زد/شوبيفاي) أم تحتاج برمجة مخصصة بالكامل؟',
      'هل توجد أنظمة حالية بحاجة إلى ربط وتكامل (مثل برامج المحاسبة أو شركات الشحن)؟',
    ],
    data_reports: [
      'ما هي صيغة البيانات المتوفرة لديكم حالياً (ملفات Excel, CSV, قواعد بيانات SQL)؟',
      'ما هي القرارات التي تريد أن تساعدك هذه التقارير في اتخاذها أسبوعياً أو شهرياً؟',
    ],
    design_content: [
      'هل توجد هوية بصرية أو خطوط أو ألوان محددة ترغب في الالتزام بها؟',
      'ما هي الفئة والجمهور المستهدف الذي تريد التأثير فيه بهذا المحتوى أو التصميم؟',
    ],
    learning_training: [
      'كم عدد المتدربين المستهدفين وما هو مستواهم المهني والوظيفي الحالي؟',
      'هل تفضل التدريب حضورياً أم عن بعد عبر ورش عمل تفاعلية مسجلة؟',
    ],
    other_services: [
      'ما هي النتيجة المحددة التي لو تحققت ستقول إن هذه المشكلة حُلّت تماماً؟',
      'هل توجد أي اشتراطات نظامية أو تراخيص رسمية ترتبط بهذا الاحتياج؟',
    ],
  };

  const domainQuestions = questionsBank[detectedDomain.id] || questionsBank.other_services;
  const askedCount = previousClarifications.length;

  if (askedCount < 2 && domainQuestions[askedCount]) {
    const nextQ = domainQuestions[askedCount];
    return {
      needsMoreClarification: true,
      nextQuestion: nextQ,
      summary: {
        detectedDomainTitle: detectedDomain.title,
        confidenceScore: 75 + askedCount * 10,
        extractedGoal: 'قيد الاستيضاح من خلال الأسئلة التفصيلية',
        problemScope: 'جارٍ تحديد النطاق الأدق للحل',
        suggestedPathway: 'direct_execution',
        suggestedSpecialties: [detectedDomain.title],
        missingInfo: ['بانتظار إجابة السؤال التوضيحي الأخير'],
        isPreliminary: true,
        preliminaryAdviceNote: 'التشخيص أولي ويجري استكماله بدقة قبل أي تسعير أو التزام.',
        clarifications: previousClarifications,
      },
    };
  }

  // Fully diagnosed
  return {
    needsMoreClarification: false,
    summary: {
      detectedDomainTitle: detectedDomain.title,
      confidenceScore: 94,
      extractedGoal: `معالجة ${problemText.slice(0, 80)}... والوصول إلى نتيجة عملية مستدامة`,
      problemScope: `نطاق تخصصي ضمن مجال ${detectedDomain.title} يركز على المخرجات العملية المباشرة`,
      suggestedPathway: askedCount > 1 ? 'direct_execution' : 'diagnostic_session',
      suggestedSpecialties: [
        detectedDomain.title,
        'استشاري جودة وضبط مخرجات',
      ],
      missingInfo: [],
      isPreliminary: false,
      preliminaryAdviceNote: 'تم استيفاء البيانات التشخيصية الأساسية بنجاح؛ الطلب جاهز للربط بالمتخصص وإعداد العرض الرسمي.',
      clarifications: previousClarifications,
    },
  };
};
