import {
  CompanyEntity,
  IndustryMeta,
  IndustryType,
  EconomicProject,
  EconomicTask,
  EconomicBranch,
  IndustryKpi,
  ManagerEvaluation,
  PeriodicReport,
  EconomicRisk,
  CorrectiveAction,
  DecisionApproval,
  CalendarEventItem,
  SectorOperationalDiagnostic,
  ConglomerateSynergy,
  SectorPlaybook,
  SectorVitalMetric,
  WorkstationModalData,
} from '@/types/economicActivities';

const STORAGE_KEY_COMPANIES = 'conglomerate_companies_v1';
const STORAGE_KEY_PROJECTS = 'conglomerate_projects_v1';
const STORAGE_KEY_TASKS = 'conglomerate_tasks_v1';
const STORAGE_KEY_KPIS = 'conglomerate_kpis_v1';
const STORAGE_KEY_EVALUATIONS = 'conglomerate_evaluations_v1';
const STORAGE_KEY_REPORTS = 'conglomerate_reports_v1';
const STORAGE_KEY_RISKS = 'conglomerate_risks_v1';
const STORAGE_KEY_DECISIONS = 'conglomerate_decisions_v1';

export const INDUSTRIES_METADATA: IndustryMeta[] = [
  {
    id: 'education',
    title: 'المدارس الدولية والتعليم',
    badge: 'التعليم والتدريب',
    description: 'مدارس عالمية وأهلية ومراكز تدريب مهني معتمدة',
    iconName: 'GraduationCap',
    imageUrl: '/images/sectors/education.webp',
  },
  {
    id: 'restaurants',
    title: 'المطاعم وسلاسل الفروع',
    badge: 'الضيافة والأغذية',
    description: 'سلاسل مطابخ سحابية، مطاعم سريعة وفاخرة وفروع منتشرة',
    iconName: 'Utensils',
    imageUrl: '/images/sectors/restaurants.webp',
  },
  {
    id: 'food_factories',
    title: 'المصانع الغذائية والتصنيع',
    badge: 'التصنيع وتأكيد الجودة',
    description: 'خطوط إنتاج مؤتمتة، رقابة هاسب (HACCP) صارمة، وتصنيع مطابق لاشتراطات SFDA',
    iconName: 'Factory',
    imageUrl: '/images/sectors/food_factories.webp',
  },
  {
    id: 'contracting',
    title: 'المقاولات والإنشاءات',
    badge: 'البنية والمشاريع',
    description: 'مشاريع إنشائية، بنية تحتية، وتطوير عقاري متكامل',
    iconName: 'Building',
    imageUrl: '/images/sectors/contracting.webp',
  },
  {
    id: 'facilities_fm',
    title: 'الصيانة والتشغيل وإدارة المرافق',
    badge: 'التشغيل والصيانة',
    description: 'إدارة أصول ومرافق المنشآت، الصيانة الوقائية والطارئة',
    iconName: 'Wrench',
    imageUrl: '/images/sectors/facilities_fm.webp',
  },
  {
    id: 'logistics',
    title: 'النقل والخدمات اللوجستية',
    badge: 'سلاسل الإمداد',
    description: 'إدارة أساطيل النقل، التخزين المبرد، والشحن الداخلي',
    iconName: 'Truck',
    imageUrl: '/images/sectors/logistics.webp',
  },
  {
    id: 'services',
    title: 'الخدمات المساندة والمتنوعة',
    badge: 'حلول الأعمال',
    description: 'الإسناد المؤسسي، الأمن، النظافة، والخدمات المهنية',
    iconName: 'Briefcase',
    imageUrl: '/images/sectors/services.webp',
  },
];

export const getSectorImageUrl = (industry: IndustryType): string => {
  const item = INDUSTRIES_METADATA.find((m) => m.id === industry);
  return item?.imageUrl || '/images/sectors/education.webp';
};

export const WORKSTATION_DATA_REGISTRY: Record<string, WorkstationModalData> = {
  conglomerate: {
    id: 'conglomerate',
    title: 'المنظومة الرقمية المتكاملة لمجموعة الشركات متعددة الأنشطة',
    subtitle: 'نموذج التآزر الرأسي والأفقي والربط الرقمي اللحظي لكافة القطاعات الاقتصادية الستة',
    badge: 'تكامل إيكولوجي شامل 🏢',
    imageUrl: '/images/sectors/conglomerate_all_activities.webp',
    environmentDescription:
      'غرفة قيادة ورقابة مركزية موحدة للمجموعة ترتبط بجميع الفروع والمشاريع والمطابخ والمستودعات عبر شبكة مؤمنة وسحابة خاصة، مع شاشات مؤشرات ذكاء أعمال (PowerBI / Executive Cockpit) متصلة لحظياً بمنظومة تخطيط الموارد الموحدة (ERP).',
    operationalObjectives: [
      'إحكام الرقابة والامتثال عبر مصفوفة الحوكمة والمراجعة الداخلية لجميع الكيانات التابعة.',
      'تفعيل التآزر التشغيلي المشترك وتحقيق وفر مقياس سنوي يتجاوز 8.87 مليون ريال سعودي.',
      'إدارة التدفقات النقدية والسيولة المجمعة والتنبؤ بالاختناقات المالية والتشغيلية مبكراً.',
      'أتمتة دورات التقارير والقرارات وسرعة اتخاذ التدخلات التصحيحية الفورية من قمرة الـ COO.',
    ],
    deliverablesAndSynergies: [
      'سلاسل إمداد لوجستية مغلقة: شاحنات النقل اللوجستي تزود المطاعم والمدارس ومواقع المقاولات.',
      'صيانة ومرافق موحدة: قطاع إدارة المرافق (FM) مسؤول عن وقاية وتشغيل كل منشآت ومباني المجموعة.',
      'إسناد مؤسسي ذكي: الموارد البشرية، تقنية المعلومات، الاستشارات القانونية، والمراجعة مدارة مركزياً.',
      'تكامل تجاري ورقمي: منصة موحدة لإدارة العملاء والمستفيدين وقنوات البيع متعددة القنوات.',
    ],
    complianceAndKpis: [
      'معدل رفع التقارير الدورية المعتمدة في موعدها: 96%',
      'نسبة الالتزام بالمعايير الرقابية والحوكمة المعتمدة: 98.4%',
      'معدل تحقيق المستهدفات السنوية المركبة (KPIs): 92.8%',
      'صفر غرامات أو مخالفات رقابية غير مغلقة في كافة القطاعات.',
    ],
    stats: [
      { label: 'الشركات التابعة', value: '7 شركات', badge: 'تشغيل كامل' },
      { label: 'الفروع ومواقع العمل', value: '44 موقعاً ومصنعاً', badge: '6 مناطق' },
      { label: 'إجمالي القوى العاملة', value: '1,320 موظفاً', badge: 'سعودة 45%' },
      { label: 'الموازنة المعتمدة', value: '162.5M ر.س', badge: 'عائد 145.8M' },
    ],
  },
  education: {
    id: 'education',
    industry: 'education',
    title: 'مجمع المدارس الدولية الحديثة للتعليم والتدريب',
    subtitle: 'بيئة تعليمية دولية ذكية بمعايير كامبريدج ووزارة التعليم ومراكز رعاية الموهبة',
    badge: 'التعليم والتدريب الأكاديمي 🎓',
    imageUrl: '/images/sectors/education.webp',
    environmentDescription:
      'فصول دراسية ذكية مجهزة بألواح تفاعلية وحواسيب لوحية، معامل ذكاء اصطناعي وروبوتات، مختبرات فيزياء وكيمياء متطورة، مسارح ومكتبات رقمية، وملاعب رياضية ومسابح أولمبية مغطاة.',
    operationalObjectives: [
      'تحقيق نسبة إشغال مقاعد للعام الأكاديمي 92% مع الحفاظ على كفاءة تشغيلية وجودة تعليمية رائدة.',
      'أتمتة إدارة الدرجات والرسوم المدرسية ومتابعة الحضور عبر المنصة التعليمية الرقمية الموحدة.',
      'تجديد الاعتماد الأكاديمي الدولي بنسبة امتثال 100% لمعايير Cognia العالمية.',
      'رفع معدل استبقاء الكادر التعليمي المتميز وخفض معدل الدوران الوظيفي لأقل من 6%.',
    ],
    deliverablesAndSynergies: [
      'التغذية المدرسية الصحية تدار بالكامل عبر عقود مركزية مع قطاع المطابخ والمطاعم بالمجموعة.',
      'الصيانة الوقائية وأنظمة التكييف والسلامة والإنذار مكفولة بالكامل من قطاع إدارة المرافق (FM).',
      'حافلات النقل المدرسي الذكية تخضع لإدارة وجدولة وتتبع قطاع النقل واللوجستيات.',
    ],
    complianceAndKpis: [
      'مؤشر رضا أولياء الأمور والطلاب: 94.6%',
      'نسبة اكتمال خطط التطوير المهني للمعلمين: 98%',
      'معدل التحصيل الدراسي والاختبارات القياسية: +18% فوق المتوسط الوطني',
      'الالتزام بمعايير الأمن والسلامة المدرسية: 99.1%',
    ],
    stats: [
      { label: 'الفروع الأكاديمية', value: '4 مجمعات', badge: 'الرياض' },
      { label: 'الطلاب المسجلين', value: '3,850 طالباً', badge: 'نمو 12%' },
      { label: 'الكادر التدريسي', value: '380 معلماً', badge: 'اعتماد دولي' },
      { label: 'الموازنة السنوية', value: '42.0M ر.س', badge: 'صحة 91%' },
    ],
  },
  restaurants: {
    id: 'restaurants',
    industry: 'restaurants',
    title: 'سلسلة مطاعم ومطابخ مذاق الأصالة المركزية',
    subtitle: 'مطابخ مركزية وسلسلة فروع للضيافة الفاخرة والوجبات السريعة والسحابية',
    badge: 'الأغذية والضيافة وسلاسل الفروع 🍽️',
    imageUrl: '/images/sectors/restaurants.webp',
    environmentDescription:
      'مطابخ تحضير مركزية حاصلة على اعتمادات HACCP وISO 22000، أفران متطورة مبرمجة لدرجات الطهي الدقيقة، مستودعات تبريد وتجميد مزودة بحساسات حرارة إنترنت الأشياء (IoT) الموصولة مباشرة بالرقابة المركزية.',
    operationalObjectives: [
      'خفض نسبة هدر المواد الأولية والأغذية من 3.2% إلى أقل من 1.5% بالاعتماد على خوارزميات التنبؤ.',
      'توحيد معايير إعداد الوجبات (Standard Recipes) بنسبة مطابقة 99.4% بكافة الفروع.',
      'افتتاح فرعين جديدين في جدة والدمام دون تجاوز الموازنة الرأسمالية المحددة.',
      'رفع هامش الربح التشغيلي قبل الفوائد والضرائب (EBITDA) إلى 18.5%.',
    ],
    deliverablesAndSynergies: [
      'التوريد والتوزيع اليومي للمواد الغذائية الطازجة يتم عبر أسطول النقل المبرد اللوجستي بالمجموعة.',
      'صيانة أجهزة الطهي وأفران الغاز والمداخن والشفاطات تتولاها فرق الصيانة المتخصصة.',
      'تجهيز وجبات البوفيه المدرسي والمناسبات الكبرى لشركات المجموعة بعقود أسعار تفضيلية.',
    ],
    complianceAndKpis: [
      'مؤشر فحص سلامة الغذاء والنظافة الدوري (SLA): 98.8%',
      'متوسط وقت إعداد وتسليم الطلب: 14 دقيقة',
      'تكلفة الغذاء المباشرة (COGS): 28.5% من إجمالي المبيعات',
      'معدل رضا الضيوف والعملاء: 4.7 / 5 نجوم',
    ],
    stats: [
      { label: 'شبكة الفروع', value: '18 فرعاً', badge: 'جدة والرياض' },
      { label: 'الوجبات اليومية', value: '12,400 وجبة', badge: 'نشاط يومي' },
      { label: 'فريق العمل والتشغيل', value: '290 عضواً', badge: 'شهادات صحية' },
      { label: 'الموازنة التشغيلية', value: '35.0M ر.س', badge: 'صحة 88%' },
    ],
  },
  contracting: {
    id: 'contracting',
    industry: 'contracting',
    title: 'شركة صروح البناء للمقاولات والتطوير الإنشائي',
    subtitle: 'مشاريع الأبراج الشاهقة، المجمعات السكنية والتجارية، وأعمال البنية التحتية المتقدمة',
    badge: 'الإنشاءات والمقاولات والبنية 🏗️',
    imageUrl: '/images/sectors/contracting.webp',
    environmentDescription:
      'مواقع عمل إنشائية كبرى مزودة برافعات برجية حديثة، نمذجة معلومات البناء ثلاثية الأبعاد (BIM)، محطات فحص خرسانة معتمدة، طائرات درون للمسح الطبوغرافي، وغرف عمليات هندسية متصلة باللوحة المركزية.',
    operationalObjectives: [
      'تسليم برج الخبر التجاري ومجمع النرجس السكني في المواعيد الهندسية المحددة دون تجاوز التكاليف.',
      'تحقيق صفر حوادث وقت ضائع (Zero Lost-Time Incidents) وفق أعلى معايير أرامكو وهيئة المقاولين.',
      'تسريع صرف المستخلصات للمقاولين بالباطن والموردين لضمان انتظام التوريدات الميدانية.',
      'رفع نسبة استخدام العناصر الجاهزة ومسبقة الصب (Precast) لتقليل زمن التنفيذ الميداني بنسبة 20%.',
    ],
    deliverablesAndSynergies: [
      'توفير ناقلات المعدات الثقيلة والمقطورات المسطحة عبر أسطول النقل اللوجستي للمجموعة.',
      'تسليم عقود التشغيل والصيانة للمنشآت المنتهية إلى قطاع إدارة المرافق التابع للمجموعة.',
      'تنفيذ أعمال التوسعة والترميم لفروع المدارس والمطاعم التابعة للمجموعة بأسعار تكلفة المواد فقط.',
    ],
    complianceAndKpis: [
      'مؤشر الأداء الزمني للمشاريع (Schedule Performance Index - SPI): 0.96',
      'مؤشر الأداء المالي للتكاليف (Cost Performance Index - CPI): 0.98',
      'ساعات العمل الآمنة بدون حوادث: 1,450,000 ساعة',
      'نسبة الجودة واجتياز فحوصات استشاري المشروع: 97.5%',
    ],
    stats: [
      { label: 'المشاريع الجارية', value: '5 مشاريع', badge: 'برج الخبر' },
      { label: 'المساحة الإنشائية', value: '185,000 م²', badge: 'تطوير نشط' },
      { label: 'المهندسون والعمالة', value: '240 فرداً', badge: 'اعتماد SCE' },
      { label: 'الموازنة السنوية', value: '28.0M ر.س', badge: 'صحة 84%' },
    ],
  },
  facilities_fm: {
    id: 'facilities_fm',
    industry: 'facilities_fm',
    title: 'شركة الإسناد المتكامل لإدارة المرافق والصيانة',
    subtitle: 'إدارة أصول المباني، غرف التشيلر المركزية، والأنظمة الكهروميكانيكية الذكية',
    badge: 'التشغيل الذكي والصيانة الوقائية ⚙️',
    imageUrl: '/images/sectors/facilities_fm.webp',
    environmentDescription:
      'مركز مراقبة ذكي (BMS Operations Room) لمتابعة ضغوط التبريد، درجات الحرارة، محطات معالجة المياه، غرف محولات الجهد العالي والمولدات الاحتياطية، مع أجهزة استشعار اهتزاز للتنبؤ بأعطال المضخات والمحركات.',
    operationalObjectives: [
      'رفع معدل الصيانة الوقائية المخططة (PPM) إلى 98% وخفض الصيانة التصحيحية الطارئة بنسبة 45%.',
      'تحسين كفاءة استهلاك الطاقة والمياه بنسبة 14% عبر جدولة الأحمال الذكية وموازنة التكييف.',
      'أتمتة أوامر العمل وتذاكر الصيانة عبر تطبيق الهاتف للميدان مع التحقق عبر مسح رموز QR للأصول.',
      'تمديد العمر التشغيلي لأصول المجموعة البالغة قيمتها 85 مليون ريال.',
    ],
    deliverablesAndSynergies: [
      'عقود صيانة شاملة تغطي جميع مجمعات المدارس وفروع المطاعم والمستودعات ومقار المجموعة.',
      'صيانة ومتابعة جاهزية ورش أسطول الشاحنات والمعدات اللوجستية التابعة للمجموعة.',
      'تقديم خدمات الأمن الصناعي والسلامة ومكافحة الحريق لكافة منشآت المجموعة.',
    ],
    complianceAndKpis: [
      'متوسط زمن الاستجابة لبلاغات الطوارئ الحرجة: أقل من 15 دقيقة',
      'نسبة إنجاز برامج الصيانة الوقائية في موعدها: 98.2%',
      'مؤشر رضا المستفيدين والجهات المستضافة: 95.2%',
      'نسبة جاهزية المولدات الاحتياطية وأنظمة UPS: 100%',
    ],
    stats: [
      { label: 'المرافق المدارة', value: '38 موقعاً', badge: '24/7 تشغيل' },
      { label: 'الأصول المفهرسة', value: '4,200 أصل', badge: 'كود QR ذكي' },
      { label: 'الفنيون والمهندسون', value: '110 فنيين', badge: 'استجابة سريعة' },
      { label: 'الموازنة السنوية', value: '14.5M ر.س', badge: 'صحة 94%' },
    ],
  },
  logistics: {
    id: 'logistics',
    industry: 'logistics',
    title: 'شركة أفق النقل والحلول اللوجستية المبردة',
    subtitle: 'إدارة أساطيل الشاحنات، المستودعات المبردة، وربط سلاسل التوريد على مدار الساعة',
    badge: 'سلاسل الإمداد والنقل اللوجستي 🚚',
    imageUrl: '/images/sectors/logistics.webp',
    environmentDescription:
      'مستودعات تخزين مبردة مؤتمتة وممرات ضيقة، أسطول شاحنات مجهز بوحدات تبريد Thermo King وتتبع GPS لحظي موصول بأقمار صناعية، وشاشات متابعة حركة المركبات ودرجات الحرارة من لوحة التحكم المركزية.',
    operationalObjectives: [
      'تحقيق نسبة التوصيل في الموعد المحدد (On-Time In-Full - OTIF) بنسبة 98.7% لكافة العملاء.',
      'تقليل الكيلومترات الفارغة عبر خوارزميات توجيه المسارات الديناميكية ودمج شحنات العودة.',
      'الحفاظ على سلسلة التبريد الدقيقة (-18°C إلى +4°C) دون أي انقطاع لضمان سلامة الأغذية والمستلزمات.',
      'تخفيض استهلاك الوقود وتكاليف الصيانة الدورية للشاحنات بنسبة 11% عبر نظام تدريب القيادة الآمنة.',
    ],
    deliverablesAndSynergies: [
      'النقل اليومي للمواد الغذائية من المطابخ المركزية لمطاعم المجموعة في الصباح الباكر.',
      'توزيع الكتب والمستلزمات والأجهزة المدرسية لمجمعات المدارس قبل بداية كل فصل دراسي.',
      'نقل مواد البناء والمعدات لمواقع شركة المقاولات التابعة للمجموعة.',
    ],
    complianceAndKpis: [
      'الالتزام بمعايير الهيئة العامة للنقل والوزن المحوري: 100%',
      'معدل التلف أو الهدر أثناء عمليات النقل: 0.05% فقط',
      'معدل الاستخدام الفعلي لسعة الأسطول: 91.4%',
      'مؤشر جاهزية شاحنات الأسطول يومياً: 97.8%',
    ],
    stats: [
      { label: 'حجم الأسطول', value: '46 شاحنة', badge: 'تتبع لحظي' },
      { label: 'سعة التخزين المبرد', value: '8,500 م³', badge: 'تحكم ذكي' },
      { label: 'السائقون والمشغلون', value: '85 كادراً', badge: 'رخص قيادة مهنية' },
      { label: 'الموازنة السنوية', value: '11.0M ر.س', badge: 'صحة 89%' },
    ],
  },
  services: {
    id: 'services',
    industry: 'services',
    title: 'شركة الحلول المؤسسية المتقدمة لخدمات الأعمال',
    subtitle: 'إسناد الأعمال الإدارية والمالية، المشتريات الموحدة، وحوكمة المراجعة والتحول الرقمي',
    badge: 'الخدمات المشتركة وحلول الأعمال 💼',
    imageUrl: '/images/sectors/services.webp',
    environmentDescription:
      'قاعات اجتماعات تنفيذية مزودة بحلول الاتصال المرئي فائق الدقة، مكاتب عمل عصرية مرنة مفتوحة، خوادم حوسبة محلية وسحابية موثوقة، وأجنحة متخصصة لإدارة العمليات المالية والموارد البشرية والاستشارات المؤسسية.',
    operationalObjectives: [
      'دمج العمليات المشتركة (الموارد البشرية، المشتريات، المالية، التقنية) لخفض مصاريف الإدارة (G&A) بـ 15%.',
      'التفاوض الموحد على عقود التأمين الطبي والخدمات المصرفية والتراخيص لتحقيق وفورات مقياس كبرى.',
      'أتمتة التدقيق الداخلي وإصدار القوائم المالية الموحدة للمجموعة في غضون 5 أيام بعد نهاية الشهر.',
      'تطبيق أعلى معايير أمن المعلومات وحماية البيانات والامتثال لنظام حماية البيانات الشخصية السعودي.',
    ],
    deliverablesAndSynergies: [
      'إدارة ملفات الموارد البشرية والرواتب والتأمينات الاجتماعية لكافة منسوبي المجموعة (1,180 موظف).',
      'إبرام وإدارة اتفاقيات الشراء الموحد لكافة الشركات التابعة لخفض أسعار الشراء.',
      'تقديم الاستشارات القانونية والضريبية وإدارة ملفات الزكاة والجمارك بمركزية تامة.',
    ],
    complianceAndKpis: [
      'نسبة مطابقة لوائح العمل وهيئة الزكاة والضريبة: 100%',
      'دقة وسرعة إقفال الميزانيات الشهرية الموحدة: 99.4%',
      'مؤشر رضا الشركات التابعة عن الخدمات المشتركة: 93.8%',
      'نسبة معالجة تذاكر الدعم والطلبات في نطاق SLA: 97.2%',
    ],
    stats: [
      { label: 'الشركات المخدومة', value: '6 شركات', badge: 'دعم مركزي' },
      { label: 'المعاملات الشهرية', value: '14,200 عملية', badge: 'أتمتة 85%' },
      { label: 'الخبراء والمستشارون', value: '75 خبيراً', badge: 'تخصصات دقيقة' },
      { label: 'الموازنة السنوية', value: '8.0M ر.س', badge: 'صحة 96%' },
    ],
  },
  food_factories: {
    id: 'food_factories',
    industry: 'food_factories',
    title: 'شركة رغد الأغذية للصناعات التحويلية',
    subtitle: 'مصانع مؤتمتة لإنتاج وتعبئة الأغذية وفق معايير SFDA ونظام الهاسب وتأكيد الجودة FSSC 22000',
    badge: 'التصنيع الغذائي وتأكيد الجودة 🏭',
    imageUrl: '/images/sectors/food_factories.webp',
    environmentDescription:
      'صالة إنتاج معقمة ونظيفة (Cleanroom Environment) مزودة بسيور ناقلة آلية من الفولاذ المقاوم للصدأ (Stainless Steel)، محطات تعبئة روبوتية، مختبر ميكروبيولوجي وكيميائي مجهز بحواضن وموازين دقيقة، وكواشف معادن مؤتمتة.',
    operationalObjectives: [
      'تحقيق مؤشر الكفاءة التشغيلية الشاملة للمعدات (OEE) بنسبة >= 85% على كافة خطوط الإنتاج.',
      'تطبيق نظام تحليل المخاطر ونقاط التحكم الحرجة (HACCP) ومطابقة متطلبات هيئة الغذاء والدواء SFDA بنسبة 100%.',
      'خفض تكلفة سوء الجودة (COPQ) ونسبة الهدر والتالف إلى أقل من 1.2% من إجمالي الإنتاج.',
      'القدرة على تتبع وسحب أي دفعة من السوق بنسبة 100% خلال أقل من ساعتين (120 دقيقة).',
    ],
    deliverablesAndSynergies: [
      'التوريد المركزي للمواد الغذائية المصنعة ونصف المصنعة لسلاسل مطاعم المجموعة الـ 18 فرعاً.',
      'توفير الوجبات المدرسية الصحية المعبأة آلياً لمجمعات المدارس الدولية التابعة للمجموعة.',
      'الاعتماد على أسطول النقل المبرد اللوجستي التابع للمجموعة لتوزيع المنتجات بنظام FEFO.',
      'عقود صيانة شاملة للمعدات وغلايات البخار مع قطاع إدارة المرافق (FM) بالمجموعة.',
    ],
    complianceAndKpis: [
      'مطابقة معايير هيئة الغذاء والدواء (SFDA) والـ HACCP: 100%',
      'معدل كفاءة المعدات الشاملة (OEE): 86.4%',
      'تكلفة سوء الجودة والهدر (COPQ): 1.1% فقط',
      'صفر حوادث تلوث أو استدعاءات للمنتج من السوق',
    ],
    stats: [
      { label: 'خطوط الإنتاج', value: '4 خطوط آلية', badge: 'تشغيل 24/7' },
      { label: 'الطاقة الإنتاجية', value: '45 طن / يوم', badge: 'استغلال 88%' },
      { label: 'الكادر الفني والمعمل', value: '310 كوادر', badge: 'شهادات صحية' },
      { label: 'الموازنة السنوية', value: '38.0M ر.س', badge: 'صحة 92%' },
    ],
  },
};

export const getWorkstationData = (idOrIndustry: string): WorkstationModalData => {
  // Check exact key match
  if (WORKSTATION_DATA_REGISTRY[idOrIndustry]) {
    return WORKSTATION_DATA_REGISTRY[idOrIndustry];
  }
  // Check matching company id
  if (idOrIndustry.includes('ff') || idOrIndustry.includes('fact')) return WORKSTATION_DATA_REGISTRY.food_factories;
  if (idOrIndustry.includes('edu')) return WORKSTATION_DATA_REGISTRY.education;
  if (idOrIndustry.includes('rest')) return WORKSTATION_DATA_REGISTRY.restaurants;
  if (idOrIndustry.includes('con')) return WORKSTATION_DATA_REGISTRY.contracting;
  if (idOrIndustry.includes('fm')) return WORKSTATION_DATA_REGISTRY.facilities_fm;
  if (idOrIndustry.includes('log')) return WORKSTATION_DATA_REGISTRY.logistics;
  if (idOrIndustry.includes('serv')) return WORKSTATION_DATA_REGISTRY.services;
  return WORKSTATION_DATA_REGISTRY.conglomerate;
};


const SEED_COMPANIES: CompanyEntity[] = [
  {
    id: 'comp-edu',
    name: 'شركة المدارس الدولية الحديثة',
    legalName: 'شركة المدارس الدولية الحديثة للتعليم والتدريب ذ.م.م',
    industry: 'education',
    gmName: 'د. طارق الرشيد',
    gmEmail: 't.alrasheed@modern-schools.edu.sa',
    gmPhone: '+966 50 111 2233',
    headquarters: 'الرياض - حي النرجس',
    branchesCount: 4,
    projectsCount: 3,
    employeesCount: 380,
    annualBudget: 42000000,
    ytdRevenue: 38500000,
    healthScore: 91,
    onTimeReportsRate: 96,
    kpiAchievementRate: 93,
    openRisksCount: 2,
    criticalIssuesCount: 0,
    logoBadgeText: 'تعليم',
    description: 'مجمعات تعليمية دولية تطبق المنهج البريطاني والأمريكي مع مراكز موهبة وملاعب رياضية.',
  },
  {
    id: 'comp-rest',
    name: 'شركة مذاق الأصالة للمطاعم',
    legalName: 'شركة مذاق الأصالة للأغذية والإعاشة شركة مساهمة مقفلة',
    industry: 'restaurants',
    gmName: 'أ. سامي الهاشمي',
    gmEmail: 's.hashemi@mazaq-ksa.com',
    gmPhone: '+966 55 444 5566',
    headquarters: 'جدة - طريق الملك عبدالعزيز',
    branchesCount: 18,
    projectsCount: 4,
    employeesCount: 520,
    annualBudget: 68000000,
    ytdRevenue: 64200000,
    healthScore: 84,
    onTimeReportsRate: 88,
    kpiAchievementRate: 86,
    openRisksCount: 4,
    criticalIssuesCount: 1,
    logoBadgeText: 'ضيافة',
    description: 'سلسلة مطاعم للمأكولات السعودية والعربية ومطابخ مركزية مجهزة تخدم أكثر من 120 ألف عميل شهرياً.',
  },
  {
    id: 'comp-ff',
    name: 'شركة رغد الأغذية للصناعات التحويلية',
    legalName: 'شركة رغد الأغذية للتصنيع الغذائي شركة مساهمة مقفلة',
    industry: 'food_factories',
    gmName: 'م. حسام الشمري',
    gmEmail: 'h.alshammari@raghad-food.com',
    gmPhone: '+966 54 888 9900',
    headquarters: 'المدينة الصناعية الثانية - الرياض',
    branchesCount: 3,
    projectsCount: 4,
    employeesCount: 310,
    annualBudget: 38000000,
    ytdRevenue: 34200000,
    healthScore: 92,
    onTimeReportsRate: 98,
    kpiAchievementRate: 94,
    openRisksCount: 2,
    criticalIssuesCount: 0,
    logoBadgeText: 'تصنيع غذائي',
    description: 'مصانع مؤتمتة لإنتاج وتعبئة الأغذية وفق معايير SFDA والـ HACCP وFSSC 22000.',
  },
  {
    id: 'comp-build',
    name: 'شركة البنيان المتين للمقاولات',
    legalName: 'شركة البنيان المتين للمقاولات العامة والإنشاءات',
    industry: 'contracting',
    gmName: 'م. عبدالعزيز القحطاني',
    gmEmail: 'a.qahtani@bonyan-matin.sa',
    gmPhone: '+966 53 777 8899',
    headquarters: 'الرياض - طريق التخصصي',
    branchesCount: 3,
    projectsCount: 7,
    employeesCount: 940,
    annualBudget: 145000000,
    ytdRevenue: 132000000,
    healthScore: 78,
    onTimeReportsRate: 82,
    kpiAchievementRate: 79,
    openRisksCount: 6,
    criticalIssuesCount: 2,
    logoBadgeText: 'مقاولات',
    description: 'مقاول مصنف درجة أولى للمشاريع الإنشائية والتجارية ومباني الجامعات والمستشفيات.',
  },
  {
    id: 'comp-fm',
    name: 'شركة المساندة لإدارة المرافق والصيانة',
    legalName: 'شركة المساندة الوطنية للتشغيل والصيانة وإدارة الأصول',
    industry: 'facilities_fm',
    gmName: 'م. إبراهيم الدوسري',
    gmEmail: 'i.dossari@mosanada-fm.sa',
    gmPhone: '+966 54 222 3344',
    headquarters: 'الدمام - برج الشاطئ',
    branchesCount: 6,
    projectsCount: 12,
    employeesCount: 630,
    annualBudget: 54000000,
    ytdRevenue: 51200000,
    healthScore: 89,
    onTimeReportsRate: 94,
    kpiAchievementRate: 90,
    openRisksCount: 3,
    criticalIssuesCount: 0,
    logoBadgeText: 'مرافق',
    description: 'عقود تشغيل وصيانة شاملة (Hard & Soft FM) للأبراج والمجمعات التجارية والوزارات.',
  },
  {
    id: 'comp-log',
    name: 'شركة المسار السريع للنقل واللوجستيات',
    legalName: 'شركة المسار السريع للخدمات اللوجستية والنقل البري',
    industry: 'logistics',
    gmName: 'أ. منصور العتيبي',
    gmEmail: 'm.otaibi@masar-express.sa',
    gmPhone: '+966 56 888 9900',
    headquarters: 'الرياض - المدينة الصناعية الثانية',
    branchesCount: 8,
    projectsCount: 5,
    employeesCount: 410,
    annualBudget: 48000000,
    ytdRevenue: 44600000,
    healthScore: 83,
    onTimeReportsRate: 90,
    kpiAchievementRate: 85,
    openRisksCount: 5,
    criticalIssuesCount: 1,
    logoBadgeText: 'لوجستي',
    description: 'أسطول نقل ثقيل ومبرد يضم 130 شاحنة ومستودعات مركزية ومحطات شحن بري عبر مدن المملكة.',
  },
  {
    id: 'comp-serv',
    name: 'شركة الإتقان للخدمات المساندة',
    legalName: 'شركة الإتقان لحلول الأعمال والخدمات المتنوعة',
    industry: 'services',
    gmName: 'أ. نورة الغامدي',
    gmEmail: 'noura.g@itqan-services.sa',
    gmPhone: '+966 55 123 9876',
    headquarters: 'الرياض - حي الملز',
    branchesCount: 2,
    projectsCount: 4,
    employeesCount: 290,
    annualBudget: 26000000,
    ytdRevenue: 24800000,
    healthScore: 92,
    onTimeReportsRate: 98,
    kpiAchievementRate: 94,
    openRisksCount: 1,
    criticalIssuesCount: 0,
    logoBadgeText: 'خدمات',
    description: 'خدمات الحراسات الأمنية، إدارة المكاتب، وحلول القوى العاملة المتخصصة للجهات الحكومية والخاصة.',
  },
];

const SEED_PROJECTS: EconomicProject[] = [
  {
    id: 'proj-1',
    projectNumber: 'PRJ-EDU-2026-01',
    name: 'توسعة مجمع النرجس التعليمي وبناء مجمع الصالات الذكية',
    companyId: 'comp-edu',
    companyName: 'شركة المدارس الدولية الحديثة',
    industry: 'education',
    projectManager: 'م. فهد الزهراني',
    startDate: '2026-01-15',
    endDate: '2026-08-20',
    budgetApproved: 14500000,
    spentToDate: 11200000,
    completionPercentage: 82,
    plannedPercentage: 85,
    status: 'on_track',
    activeTasksCount: 14,
    scopeSummary: 'إضافة 24 فصلاً ذكياً، معامل روبوت وذكاء اصطناعي، ومسبح أولمبي مغلق.',
    stages: [
      { name: 'التصميم والرخص البلدية', percentage: 100, isCompleted: true },
      { name: 'الأعمال الإنشائية والخرسانية', percentage: 100, isCompleted: true },
      { name: 'التشطيبات والتجهيزات التقنية', percentage: 70, isCompleted: false },
      { name: 'الفحص النهائي واختبارات السلامة', percentage: 0, isCompleted: false },
    ],
    risksCount: 1,
  },
  {
    id: 'proj-2',
    projectNumber: 'PRJ-REST-2026-04',
    name: 'إطلاق الفرع النموذجي رقم 19 في مجمع يو ووك - الرياض',
    companyId: 'comp-rest',
    companyName: 'شركة مذاق الأصالة للمطاعم',
    industry: 'restaurants',
    projectManager: 'أ. زياد العمري',
    startDate: '2026-03-01',
    endDate: '2026-06-30',
    budgetApproved: 4800000,
    spentToDate: 3900000,
    completionPercentage: 68,
    plannedPercentage: 80,
    status: 'delayed',
    activeTasksCount: 9,
    scopeSummary: 'تجهيز ديكور فاخر، توريد معدات مطابخ إيطالية، وتعيين طاقم من 35 موظفاً مع شاشات طلب ذاتي.',
    stages: [
      { name: 'استلام الموقع والترميم المعماري', percentage: 100, isCompleted: true },
      { name: 'تمديدات الغاز والتكييف المركزي', percentage: 100, isCompleted: true },
      { name: 'استيراد معدات المطبخ من الميناء', percentage: 40, isCompleted: false },
      { name: 'التدريب والافتتاح التجريبي', percentage: 0, isCompleted: false },
    ],
    risksCount: 2,
  },
  {
    id: 'proj-3',
    projectNumber: 'PRJ-BLD-2026-09',
    name: 'مشروع إنشاء البرج السكني والتجاري (32 طابقاً) - الخبر',
    companyId: 'comp-build',
    companyName: 'شركة البنيان المتين للمقاولات',
    industry: 'contracting',
    projectManager: 'م. هاني باحارث',
    startDate: '2025-06-01',
    endDate: '2027-02-28',
    budgetApproved: 88000000,
    spentToDate: 49500000,
    completionPercentage: 54,
    plannedPercentage: 62,
    status: 'critical_delay',
    activeTasksCount: 26,
    scopeSummary: 'أعمال الهيكل الخرساني والواجهات الزجاجية وأنظمة السلامة الذكية مع مواقف ذكية لـ 400 سيارة.',
    stages: [
      { name: 'الحفر والأساسات العميقة', percentage: 100, isCompleted: true },
      { name: 'الهيكل الإنشائي حتى الطابق 22', percentage: 85, isCompleted: false },
      { name: 'الواجهات الكهروميكانيكية MEP', percentage: 30, isCompleted: false },
      { name: 'التشطيبات المعمارية والتسليم', percentage: 0, isCompleted: false },
    ],
    risksCount: 4,
  },
  {
    id: 'proj-4',
    projectNumber: 'PRJ-LOG-2026-02',
    name: 'تحديث أسطول النقل المبرد بـ 35 شاحنة كهربائية هجينة',
    companyId: 'comp-log',
    companyName: 'شركة المسار السريع للنقل واللوجستيات',
    industry: 'logistics',
    projectManager: 'م. خالد الدوسري',
    startDate: '2026-02-01',
    endDate: '2026-07-15',
    budgetApproved: 16200000,
    spentToDate: 12800000,
    completionPercentage: 75,
    plannedPercentage: 75,
    status: 'on_track',
    activeTasksCount: 8,
    scopeSummary: 'توريد شاحنات تبريد ومجسات IoT لدرجة الحرارة والرطوبة مربوطة بالمنصة المركزية.',
    stages: [
      { name: 'التعاقد مع الوكيل الحصري', percentage: 100, isCompleted: true },
      { name: 'فحص الدفعة الأولى وتسجيل التراخيص', percentage: 100, isCompleted: true },
      { name: 'تركيب أنظمة التتبع والاستشعار', percentage: 60, isCompleted: false },
      { name: 'تشغيل الأسطول على مسار الرياض - الدمام', percentage: 0, isCompleted: false },
    ],
    risksCount: 1,
  },
];

const SEED_TASKS: EconomicTask[] = [
  {
    id: 'tsk-101',
    title: 'تجديد تراخيص هيئة تقويم التعليم والتدريب للمجمع الدولي',
    description: 'رفع متطلبات الاعتماد الأكاديمي، سجلات السلامة، ومؤهلات المعلمين لمنصة تقويم قبل 15 مايو.',
    companyId: 'comp-edu',
    projectId: 'proj-1',
    assigneeName: 'أ. مريم السلمان',
    assigneeRole: 'مديرة الجودة والاعتماد الأكاديمي',
    priority: 'high',
    status: 'in_progress',
    dueDate: '2026-05-15',
    createdAt: '2026-04-10',
    deliverablesRequired: 'شهادة الاعتماد الرسمية الصادرة من الهيئة وتقارير تدقيق المختبرات.',
  },
  {
    id: 'tsk-102',
    title: 'تسريع التخليص الجمركي لمعدات مطابخ فرع يو ووك في ميناء جدة',
    description: 'متابعة بوليصة الشحن مع المخلص الجمركي وسداد رسوم هيئة الزكاة والضريبة والجمارك.',
    companyId: 'comp-rest',
    projectId: 'proj-2',
    assigneeName: 'أ. فهد التميمي',
    assigneeRole: 'مسؤول المشتريات وسلاسل الإمداد',
    priority: 'critical',
    status: 'pending_approval',
    dueDate: '2026-04-30',
    createdAt: '2026-04-18',
    deliverablesRequired: 'إذن الفسح الجمركي وسند تسليم المعدات لموقع المشروع.',
    delayReason: 'تأخر الرد في منصة سابر على شهادة مطابقة الجهد الكهربائي للمعدات الإيطالية.',
    recoveryPlan: 'تم توكيل مكتب استشاري معتمد لإصدار الشهادة العاجلة خلال 48 ساعة.',
  },
  {
    id: 'tsk-103',
    title: 'حل مشكلة نقص حديد التسليح لطوابق برج الخبر السكني (23-28)',
    description: 'اعتماد مورد محلي إضافي لتوريد 450 طناً من الحديد عالي المقاومة لمنع توقف أعمال الصب.',
    companyId: 'comp-build',
    projectId: 'proj-3',
    assigneeName: 'م. سالم الرويلي',
    assigneeRole: 'مهندس المشتريات الإنشائية',
    priority: 'critical',
    status: 'rejected_rework',
    dueDate: '2026-05-02',
    createdAt: '2026-04-15',
    deliverablesRequired: 'شهادة مطابقة العينة المختبرية وموافقة الاستشاري المشرف على المشروع.',
  },
  {
    id: 'tsk-104',
    title: 'فحص واختبار أجهزة تتبع الحرارة IoT في شاحنات التبريد الـ 15 الأولى',
    description: 'التأكد من بث البيانات الحية لدرجة حرارة الأغذية والأدوية إلى لوحة تحكم المجموعة لحظياً.',
    companyId: 'comp-log',
    projectId: 'proj-4',
    assigneeName: 'م. طارق الحربي',
    assigneeRole: 'مهندس أتمتة الأسطول',
    priority: 'medium',
    status: 'approved',
    dueDate: '2026-04-25',
    createdAt: '2026-04-12',
    deliverablesRequired: 'تقرير الاتصال الرقمي وتأكيد سلامة التكامل مع نظام إدارة النقل (TMS).',
    completionProofUrl: 'iot_telemetry_test_report.pdf',
  },
];

const SEED_KPIS: IndustryKpi[] = [
  // Education
  {
    id: 'kpi-edu-1',
    name: 'نسبة إشغال المقاعد الدراسية',
    industry: 'education',
    companyId: 'comp-edu',
    companyName: 'شركة المدارس الدولية الحديثة',
    category: 'operations',
    unit: '%',
    targetValue: 92,
    actualValue: 94.5,
    baselineValue: 88,
    calculationMethod: '(الطلاب المسجلون فعلياً / الطاقة الاستيعابية المرخصة) * 100',
    frequency: 'monthly',
    trend: 'up',
    responsibleManager: 'د. طارق الرشيد',
    thresholdCritical: 85,
    lastUpdated: '2026-04-20',
    status: 'achieved',
  },
  {
    id: 'kpi-edu-2',
    name: 'معدل تحصيل الرسوم المدرسية في الموعد',
    industry: 'education',
    companyId: 'comp-edu',
    companyName: 'شركة المدارس الدولية الحديثة',
    category: 'financial',
    unit: '%',
    targetValue: 95,
    actualValue: 91.2,
    baselineValue: 90,
    calculationMethod: '(المبالغ المحصلة / إجمالي الفواتير المستحقة للفصل) * 100',
    frequency: 'monthly',
    trend: 'stable',
    responsibleManager: 'أ. حسام الغامدي (المدير المالي)',
    thresholdCritical: 88,
    lastUpdated: '2026-04-20',
    status: 'warning',
  },
  // Restaurants
  {
    id: 'kpi-rest-1',
    name: 'نسبة تكلفة الطعام (Food Cost %)',
    industry: 'restaurants',
    companyId: 'comp-rest',
    companyName: 'شركة مذاق الأصالة للمطاعم',
    category: 'financial',
    unit: '%',
    targetValue: 28.5,
    actualValue: 31.8,
    baselineValue: 29,
    calculationMethod: '(تكلفة المواد الأولية المستهلكة / إجمالي مبيعات الأطعمة) * 100',
    frequency: 'weekly',
    trend: 'up',
    responsibleManager: 'أ. سامي الهاشمي',
    thresholdCritical: 32,
    lastUpdated: '2026-04-22',
    status: 'warning',
  },
  {
    id: 'kpi-rest-2',
    name: 'معدل الهدر والتالف في المطابخ المركزية',
    industry: 'restaurants',
    companyId: 'comp-rest',
    companyName: 'شركة مذاق الأصالة للمطاعم',
    category: 'operations',
    unit: '%',
    targetValue: 1.5,
    actualValue: 2.4,
    baselineValue: 1.8,
    calculationMethod: '(قيمة المنتجات المتلفة / إجمالي المشتريات الخام) * 100',
    frequency: 'weekly',
    trend: 'down',
    responsibleManager: 'الشيف التنفيذي / مدير الإنتاج',
    thresholdCritical: 2.5,
    lastUpdated: '2026-04-22',
    status: 'critical',
  },
  // Contracting
  {
    id: 'kpi-build-1',
    name: 'مؤشر أداء الجدول الزمني (SPI)',
    industry: 'contracting',
    companyId: 'comp-build',
    companyName: 'شركة البنيان المتين للمقاولات',
    category: 'operations',
    unit: 'ratio',
    targetValue: 1.0,
    actualValue: 0.88,
    baselineValue: 1.0,
    calculationMethod: 'القيمة المكتسبة (EV) / القيمة المخططة (PV)',
    frequency: 'monthly',
    trend: 'down',
    responsibleManager: 'م. عبدالعزيز القحطاني',
    thresholdCritical: 0.85,
    lastUpdated: '2026-04-18',
    status: 'warning',
  },
  {
    id: 'kpi-build-2',
    name: 'هامش الربح المتوقع عند اكتمال المشاريع',
    industry: 'contracting',
    companyId: 'comp-build',
    companyName: 'شركة البنيان المتين للمقاولات',
    category: 'financial',
    unit: '%',
    targetValue: 16.0,
    actualValue: 13.8,
    baselineValue: 15.5,
    calculationMethod: '((إجمالي قيمة العقود - التكلفة المتوقعة عند الإكمال EAC) / إجمالي العقود) * 100',
    frequency: 'quarterly',
    trend: 'down',
    responsibleManager: 'مدير الرقابة المالية للمشاريع',
    thresholdCritical: 12.0,
    lastUpdated: '2026-04-18',
    status: 'warning',
  },
  // Facilities FM
  {
    id: 'kpi-fm-1',
    name: 'نسبة إنجاز الصيانة الوقائية (PPM Completion)',
    industry: 'facilities_fm',
    companyId: 'comp-fm',
    companyName: 'شركة المساندة لإدارة المرافق والصيانة',
    category: 'operations',
    unit: '%',
    targetValue: 95.0,
    actualValue: 97.2,
    baselineValue: 92.0,
    calculationMethod: '(أوامر عمل الصيانة الوقائية المغلقة في الموعد / المخططة) * 100',
    frequency: 'monthly',
    trend: 'up',
    responsibleManager: 'م. إبراهيم الدوسري',
    thresholdCritical: 90.0,
    lastUpdated: '2026-04-20',
    status: 'achieved',
  },
  // Logistics
  {
    id: 'kpi-log-1',
    name: 'نسبة التسليم في الموعد (On-Time In-Full - OTIF)',
    industry: 'logistics',
    companyId: 'comp-log',
    companyName: 'شركة المسار السريع للنقل واللوجستيات',
    category: 'quality',
    unit: '%',
    targetValue: 98.0,
    actualValue: 96.4,
    baselineValue: 94.0,
    calculationMethod: '(الشحنات المسلمة في الموعد وبحالة سليمة / إجمالي الشحنات) * 100',
    frequency: 'daily',
    trend: 'up',
    responsibleManager: 'أ. منصور العتيبي',
    thresholdCritical: 93.0,
    lastUpdated: '2026-04-24',
    status: 'on_track',
  },
  // Services
  {
    id: 'kpi-serv-1',
    name: 'معدل تجديد عقود الخدمات المؤسسية',
    industry: 'services',
    companyId: 'comp-serv',
    companyName: 'شركة الإتقان للخدمات المساندة',
    category: 'operations',
    unit: '%',
    targetValue: 90.0,
    actualValue: 93.5,
    baselineValue: 88.0,
    calculationMethod: '(العقود المجددة / العقود المنتهية المؤهلة للتجديد) * 100',
    frequency: 'quarterly',
    trend: 'up',
    responsibleManager: 'أ. نورة الغامدي',
    thresholdCritical: 85.0,
    lastUpdated: '2026-04-15',
    status: 'achieved',
  },
];

const SEED_EVALUATIONS: ManagerEvaluation[] = [
  {
    id: 'eval-1',
    managerName: 'د. طارق الرشيد',
    companyId: 'comp-edu',
    companyName: 'شركة المدارس الدولية الحديثة',
    roleTitle: 'المدير العام لقطاع التعليم',
    period: 'الربع الأول 2026',
    overallScore: 92,
    supervisorName: 'مدير تشغيل المجموعة (COO)',
    status: 'approved_coo',
    criteriaScores: [
      { category: 'تحقيق الأهداف التشغيلية', weight: 15, selfScore: 95, supervisorScore: 94, evidenceNotes: 'تجاوز نسبة الإشغال للمستهدف (94.5%)' },
      { category: 'الأداء المالي والالتزام بالميزانية', weight: 15, selfScore: 92, supervisorScore: 90, evidenceNotes: 'وفورات في تكاليف الطاقة وتحصيل 91.2% من الرسوم' },
      { category: 'جودة التقارير ودقة البيانات', weight: 10, selfScore: 95, supervisorScore: 95, evidenceNotes: 'تقارير أسبوعية وشهرية مكتملة بمطابقات مالية' },
      { category: 'الالتزام بالمواعيد', weight: 10, selfScore: 96, supervisorScore: 95, evidenceNotes: 'تسليم 100% من متطلبات التقويم في موعدها' },
      { category: 'إدارة المخاطر والامتثال', weight: 10, selfScore: 90, supervisorScore: 90, evidenceNotes: 'شهادات دفاع مدني وتراخيص سارية لجميع المجمعات' },
      { category: 'حل المشكلات ومنع تكرارها', weight: 10, selfScore: 90, supervisorScore: 88, evidenceNotes: 'معالجة شكاوى أولياء الأمور بشأن النقل المدرسي' },
      { category: 'قيادة الفريق وتطوير الموظفين', weight: 10, selfScore: 95, supervisorScore: 92, evidenceNotes: 'تنفيذ 120 ساعة تدريبية للكادر التعليمي' },
      { category: 'جودة الخدمة ورضا العملاء', weight: 10, selfScore: 92, supervisorScore: 91, evidenceNotes: 'مؤشر رضا أولياء الأمور 4.6 من 5' },
      { category: 'التعاون مع شركات المجموعة', weight: 5, selfScore: 95, supervisorScore: 95, evidenceNotes: 'إسناد نقل الطلاب لشركة المسار السريع بوفورات 14%' },
      { category: 'تنفيذ القرارات التصحيحية', weight: 5, selfScore: 90, supervisorScore: 90, evidenceNotes: 'إغلاق 100% من ملاحظات المراجعة الداخلية' },
    ],
    developmentPlan: 'توسيع برنامج دمج تقنيات الذكاء الاصطناعي التوليدي في فصول المرحلة الثانوية.',
  },
  {
    id: 'eval-2',
    managerName: 'م. عبدالعزيز القحطاني',
    companyId: 'comp-build',
    companyName: 'شركة البنيان المتين للمقاولات',
    roleTitle: 'المدير العام لشركة المقاولات',
    period: 'الربع الأول 2026',
    overallScore: 78,
    supervisorName: 'مدير تشغيل المجموعة (COO)',
    status: 'reviewed_supervisor',
    criteriaScores: [
      { category: 'تحقيق الأهداف التشغيلية', weight: 15, selfScore: 84, supervisorScore: 76, evidenceNotes: 'تأخر في إنجاز أعمال برج الخبر بنسبة 8% عن المخطط' },
      { category: 'الأداء المالي والالتزام بالميزانية', weight: 15, selfScore: 80, supervisorScore: 75, evidenceNotes: 'تجاوز طفيف في بنود توريد الحديد وتأخر مستخلصات' },
      { category: 'جودة التقارير ودقة البيانات', weight: 10, selfScore: 85, supervisorScore: 80, evidenceNotes: 'الحاجة إلى ربط أدق بين مستندات الموقع والمستخلصات' },
      { category: 'الالتزام بالمواعيد', weight: 10, selfScore: 78, supervisorScore: 72, evidenceNotes: 'تأخر تسليم تقريرين شهريين وتأخر استجابة المقاولين الباطن' },
      { category: 'إدارة المخاطر والامتثال', weight: 10, selfScore: 88, supervisorScore: 82, evidenceNotes: 'ضرورة رفع تقييمات سلامة السقالات والرافعات البرجية' },
      { category: 'حل المشكلات ومنع تكرارها', weight: 10, selfScore: 82, supervisorScore: 78, evidenceNotes: 'مشكلة مستمرة في سلاسل توريد مواد التشطيبات' },
      { category: 'قيادة الفريق وتطوير الموظفين', weight: 10, selfScore: 86, supervisorScore: 84, evidenceNotes: 'فريق هندسي قوي لكن يحتاج تعزيز إدارة الجودة' },
      { category: 'جودة الخدمة ورضا العملاء', weight: 10, selfScore: 82, supervisorScore: 80, evidenceNotes: 'ملاحظات من الاستشاري المشرف على موقع الخبر' },
      { category: 'التعاون مع شركات المجموعة', weight: 5, selfScore: 85, supervisorScore: 85, evidenceNotes: 'التعاون ممتاز مع شركة الصيانة للمرافق المؤقتة' },
      { category: 'تنفيذ القرارات التصحيحية', weight: 5, selfScore: 80, supervisorScore: 78, evidenceNotes: 'إجراءان تصحيحيان مفتوحان تجاوزا موعد الاستحقاق' },
    ],
    developmentPlan: 'تفعيل نظام الحساب المالي للمشاريع (Earned Value Management) واعتماد مديري مشاريع محترفين PMP.',
  },
];

const SEED_REPORTS: PeriodicReport[] = [
  {
    id: 'rep-1',
    reportNumber: 'REP-EDU-2026-M03',
    title: 'التقرير التشغيلي والمالي الشامل لشهر مارس 2026 - المدارس الدولية',
    companyId: 'comp-edu',
    companyName: 'شركة المدارس الدولية الحديثة',
    industry: 'education',
    preparedBy: 'د. طارق الرشيد',
    period: 'مارس 2026',
    submissionDate: '2026-04-05',
    status: 'approved',
    highlights: [
      'تجاوز نسبة الإشغال المستهدفة ووصولها إلى 94.5% بفضل حملة التسجيل المبكر.',
      'بدء أعمال التشطيب لمشروع توسعة مجمع النرجس دون أي حوادث سلامة.',
      'تحصيل 14.8 مليون ريال من الرسوم للفصل الدراسي الحالي بنسبة 91.2%.',
    ],
    kpiSummary: { achieved: 8, total: 9 },
    financialSummary: { revenue: 14800000, budgetVariancePct: 3.2 },
    criticalIssues: ['تأخر سداد الرسوم لـ 45 طالباً تم تحويلهم لآلية التقسيط الميسر.'],
    reviewedBy: 'م. عادل الشمري (مدير تشغيل المجموعة)',
    approvalDate: '2026-04-08',
    auditTrail: [
      { action: 'إنشاء التقرير', user: 'د. طارق الرشيد', timestamp: '2026-04-04 18:20' },
      { action: 'تقديم للمراجعة', user: 'د. طارق الرشيد', timestamp: '2026-04-05 09:10' },
      { action: 'اعتماد رسمي', user: 'م. عادل الشمري (COO)', timestamp: '2026-04-08 11:30', notes: 'تقرير مكتمل وتم التحقق من مطابقات الحسابات البنكية.' },
    ],
  },
  {
    id: 'rep-2',
    reportNumber: 'REP-BLD-2026-M03',
    title: 'تقرير أداء مشاريع المقاولات وتكلفة الإنجاز - مارس 2026',
    companyId: 'comp-build',
    companyName: 'شركة البنيان المتين للمقاولات',
    industry: 'contracting',
    preparedBy: 'م. عبدالعزيز القحطاني',
    period: 'مارس 2026',
    submissionDate: '2026-04-12',
    status: 'under_review',
    highlights: [
      'اكتمال أعمال صب السقف لطابق 22 في برج الخبر التجاري.',
      'تسليم مستخلص رقم 14 بقيمة 18.5 مليون ريال لاستشاري المالك.',
      'تأخر وصول توريدات حديد التسليح أثر على تقدم الجدول الزمني بنسبة 8%.',
    ],
    kpiSummary: { achieved: 4, total: 7 },
    financialSummary: { revenue: 21500000, budgetVariancePct: -4.8 },
    criticalIssues: [
      'ارتفاع مؤشر تأخر المقاولين الباطن لأعمال التكييف ومكافحة الحريق.',
      'تأخر صرف مستخلص معتمد من جهة حكومية لمدة 45 يوماً.',
    ],
    reviewedBy: 'مكتب مدير تشغيل المجموعة',
    auditTrail: [
      { action: 'إنشاء التقرير', user: 'م. عبدالعزيز القحطاني', timestamp: '2026-04-10 14:00' },
      { action: 'تقديم متأخر بيومين', user: 'م. عبدالعزيز القحطاني', timestamp: '2026-04-12 16:45', notes: 'تم طلب إرفاق خطة استدراك التأخير الزمني.' },
    ],
  },
];

const SEED_RISKS: EconomicRisk[] = [
  {
    id: 'rsk-1',
    riskCode: 'RSK-GRP-01',
    title: 'تذبذب أسعار المواد الإنشائية المستوردة (الحديد والنحاس) بنسبة تتجاوز 15%',
    companyId: 'comp-build',
    companyName: 'شركة البنيان المتين للمقاولات',
    category: 'financial',
    likelihood: 4,
    impact: 4,
    riskScore: 16,
    inherentLevel: 'critical',
    mitigationPlan: 'إبرام عقود توريد سنوية بأسعار مقفلة والتحوط بعقود شراء مسبقة مع مصانع وطنية معتمدة.',
    ownerName: 'م. عبدالعزيز القحطاني',
    targetResolutionDate: '2026-06-30',
    status: 'in_treatment',
  },
  {
    id: 'rsk-2',
    riskCode: 'RSK-GRP-02',
    title: 'ارتفاع مؤشر هدر الأطعمة وتلف المواد الحساسة في المطابخ المركزية',
    companyId: 'comp-rest',
    companyName: 'شركة مذاق الأصالة للمطاعم',
    category: 'operational',
    likelihood: 3,
    impact: 4,
    riskScore: 12,
    inherentLevel: 'high',
    mitigationPlan: 'تطبيق نظام الجرد الرقمي الفوري (First-Expired, First-Out) وإعادة ضبط دورة الطلب اليومية.',
    ownerName: 'أ. سامي الهاشمي',
    targetResolutionDate: '2026-05-15',
    status: 'in_treatment',
  },
  {
    id: 'rsk-3',
    riskCode: 'RSK-GRP-03',
    title: 'تأخر ترخيص أنظمة السلامة والإطفاء لمركز الصالات الرياضية الجديد',
    companyId: 'comp-edu',
    companyName: 'شركة المدارس الدولية الحديثة',
    category: 'compliance',
    likelihood: 2,
    impact: 4,
    riskScore: 8,
    inherentLevel: 'medium',
    mitigationPlan: 'التعاقد مع مكتب استشارات سلامة معتمد من الدفاع المدني للإشراف على اختبارات الرش الآلي.',
    ownerName: 'م. فهد الزهراني',
    targetResolutionDate: '2026-06-10',
    status: 'monitored',
  },
];

const SEED_DECISIONS: DecisionApproval[] = [
  {
    id: 'dec-1',
    decisionNumber: 'DEC-2026-042',
    title: 'اعتماد ترسية مناقصة توريد 35 شاحنة تبريد لأسطول شركة النقل',
    companyId: 'comp-log',
    companyName: 'شركة المسار السريع للنقل واللوجستيات',
    requestedBy: 'أ. منصور العتيبي (مدير عام النقل)',
    decisionScope: 'procurement',
    amountEstimated: 16200000,
    impactDescription: 'توسيع التغطية بين الرياض وجدة والدمام وخفض استهلاك الديزل بنسبة 18% مع زيادة الإيراد السنوي بـ 9 ملايين ريال.',
    alternativesConsidered: [
      'استئجار شاحنات تشغيلي (تكلفة مرتفعة على المدى الطويل)',
      'الاستمرار بالأسطول القديم (أعطال متكررة وغرامات تأخير للعملاء)',
    ],
    approverRole: 'board',
    approvalStatus: 'approved',
    executionDueDate: '2026-07-30',
    executionAssignee: 'أ. منصور العتيبي',
    approvedAt: '2026-03-28',
  },
  {
    id: 'dec-2',
    decisionNumber: 'DEC-2026-048',
    title: 'اعتماد الميزانية التقديرية الإضافية لشراء حديد تسليح برج الخبر',
    companyId: 'comp-build',
    companyName: 'شركة البنيان المتين للمقاولات',
    requestedBy: 'م. عبدالعزيز القحطاني',
    decisionScope: 'budget_increase',
    amountEstimated: 2400000,
    impactDescription: 'تغطية الفارق السعري وتأمين التوريد المباشر خلال 10 أيام لتجنب فرض غرامة تأخير من المالك بقيمة 50 ألف ريال يومياً.',
    alternativesConsidered: [
      'انتظار انخفاض الأسعار العالمية (يهدد بوقف الصب وتضرر المشروع)',
      'التفاوض مع المالك لتعديل مدة العقد (رفض المالك رسمياً)',
    ],
    approverRole: 'coo',
    approvalStatus: 'pending',
    executionDueDate: '2026-05-05',
    executionAssignee: 'م. سالم الرويلي',
  },
];

const SEED_CORRECTIVE_ACTIONS: CorrectiveAction[] = [
  {
    id: 'capa-1',
    code: 'CAPA-2026-014',
    originIssue: 'تسجيل نسبة هدر 2.4% في مطابخ إنتاج فرع التحلية متجاوزة السقف المسموح (1.5%)',
    companyId: 'comp-rest',
    companyName: 'شركة مذاق الأصالة للمطاعم',
    rootCause: 'عطل في حساس ترموستات غرفة التبريد الرئيسية تسبب في ارتفاع الحرارة وتلف شحنة دواجن مبردة.',
    actionRequired: 'استبدال وحدة التبريد وتركيب أجهزة إنذار رقمية مستقلة ترسل رسائل SMS فورية عند تجاوز 4 درجات مئوية.',
    preventiveMeasure: 'إدراج فحص الحساسات أسبوعياً ضمن قائمة التحقق الوقائية لشركة الصيانة.',
    assigneeName: 'م. حسام الشهري (مسؤول الصيانة المركزية)',
    dueDate: '2026-05-04',
    status: 'in_progress',
  },
];

const SEED_CALENDAR_EVENTS: CalendarEventItem[] = [
  {
    id: 'cal-1',
    title: 'الموعد النهائي لرفع التقارير التشغيلية المجمعة لشهر أبريل 2026',
    companyId: 'all',
    companyName: 'كافة شركات المجموعة',
    type: 'report_deadline',
    date: '2026-05-05',
    priority: 'urgent',
    details: 'إلزام كافة المديرين العموم بإغلاق حقول المؤشرات ورفع المستندات الثبوتية في المنصة.',
  },
  {
    id: 'cal-2',
    title: 'اجتماع مجلس الإدارة واللجنة التنفيذية لمراجعة أداء الربع الأول',
    companyId: 'group',
    companyName: 'المجموعة الرئيسية',
    type: 'meeting',
    date: '2026-05-12',
    priority: 'urgent',
    details: 'استعراض تقرير مدير تشغيل المجموعة ومناقشة الانحرافات التشغيلية والمخاطر الحرجة.',
  },
  {
    id: 'cal-3',
    title: 'تجديد السجل التجاري ورخصة الاستثمار لشركة النقل واللوجستيات',
    companyId: 'comp-log',
    companyName: 'شركة المسار السريع للنقل',
    type: 'license_renewal',
    date: '2026-05-20',
    priority: 'normal',
    details: 'سداد الرسوم عبر منصة قوى والمركز السعودي للأعمال وإرفاق شهادة السعودة.',
  },
];

// Helper Functions
export const getConglomerateCompanies = (): CompanyEntity[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_COMPANIES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_COMPANIES, JSON.stringify(SEED_COMPANIES));
      return SEED_COMPANIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_COMPANIES;
  } catch {
    return SEED_COMPANIES;
  }
};

export const saveConglomerateCompanies = (companies: CompanyEntity[]) => {
  try {
    localStorage.setItem(STORAGE_KEY_COMPANIES, JSON.stringify(companies));
  } catch (err) {
    console.warn('Failed to save conglomerate companies', err);
  }
};

export const getConglomerateProjects = (): EconomicProject[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROJECTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(SEED_PROJECTS));
      return SEED_PROJECTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_PROJECTS;
  } catch {
    return SEED_PROJECTS;
  }
};

export const getConglomerateTasks = (): EconomicTask[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TASKS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(SEED_TASKS));
      return SEED_TASKS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_TASKS;
  } catch {
    return SEED_TASKS;
  }
};

export const getConglomerateKpis = (): IndustryKpi[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_KPIS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_KPIS, JSON.stringify(SEED_KPIS));
      return SEED_KPIS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_KPIS;
  } catch {
    return SEED_KPIS;
  }
};

export const getConglomerateEvaluations = (): ManagerEvaluation[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_EVALUATIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify(SEED_EVALUATIONS));
      return SEED_EVALUATIONS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_EVALUATIONS;
  } catch {
    return SEED_EVALUATIONS;
  }
};

export const getConglomerateReports = (): PeriodicReport[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_REPORTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(SEED_REPORTS));
      return SEED_REPORTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_REPORTS;
  } catch {
    return SEED_REPORTS;
  }
};

export const getConglomerateRisks = (): EconomicRisk[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_RISKS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_RISKS, JSON.stringify(SEED_RISKS));
      return SEED_RISKS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_RISKS;
  } catch {
    return SEED_RISKS;
  }
};

export const getConglomerateDecisions = (): DecisionApproval[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DECISIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_DECISIONS, JSON.stringify(SEED_DECISIONS));
      return SEED_DECISIONS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_DECISIONS;
  } catch {
    return SEED_DECISIONS;
  }
};

export const getConglomerateCorrectiveActions = (): CorrectiveAction[] => {
  return SEED_CORRECTIVE_ACTIONS;
};

export const getConglomerateCalendarEvents = (): CalendarEventItem[] => {
  return SEED_CALENDAR_EVENTS;
};

export const SEED_CONGLOMERATE_SYNERGIES: ConglomerateSynergy[] = [
  {
    id: 'syn-1',
    sourceSector: 'logistics',
    sourceCompany: 'شركة سهم اللوجستية',
    targetSector: 'restaurants',
    targetCompany: 'شركة مذاق الأصالة للمطاعم',
    initiativeTitle: 'سلسلة التبريد وتوريد المطابخ المركزية',
    operationalMechanism: 'إسناد نقل وتوزيع اللحوم والخضار المبردة من المطبخ المركزي إلى 18 فرعاً بأسطول سهم اللوجستية بدلاً من شركات الشحن الخارجية.',
    estimatedAnnualSavings: 1200000,
    implementationStatus: 'active',
  },
  {
    id: 'syn-2',
    sourceSector: 'facilities_fm',
    sourceCompany: 'شركة الركائز لإدارة المرافق والصيانة',
    targetSector: 'education',
    targetCompany: 'شركة المدارس الدولية الحديثة',
    initiativeTitle: 'الصيانة الوقائية الشاملة للمجمعات المدرسية',
    operationalMechanism: 'اتفاقية مستوى خدمة SLA داخلية لصيانة أنظمة التكييف والكهرباء والمسابح ومختبرات المدارس بفرق فنية مخصصة وتكلفة التكلفة + 8%.',
    estimatedAnnualSavings: 850000,
    implementationStatus: 'active',
  },
  {
    id: 'syn-3',
    sourceSector: 'contracting',
    sourceCompany: 'شركة البنيان المتين للمقاولات',
    targetSector: 'restaurants',
    targetCompany: 'شركة مذاق الأصالة للمطاعم',
    initiativeTitle: 'تشييد وتشطيب الفروع الجديدة',
    operationalMechanism: 'تولي شركة البنيان المتين أعمال المقاولات والتجهيزات الديكورية لفروع المطاعم الجديدة دون هوامش وسيط تجاري خارجي.',
    estimatedAnnualSavings: 2400000,
    implementationStatus: 'in_progress',
  },
  {
    id: 'syn-4',
    sourceSector: 'services',
    sourceCompany: 'شركة إسناد لحلول الأعمال والخدمات المشتركة',
    targetSector: 'contracting',
    targetCompany: 'شركة البنيان المتين للمقاولات',
    initiativeTitle: 'إدارة مشتريات التوريدات والضمانات البنكية',
    operationalMechanism: 'توحيد فتح خطابات الضمان والتفاوض المباشر مع المصانع للحصول على خصومات كمية لحديد التسليح والخرسانة الجاهزة.',
    estimatedAnnualSavings: 1850000,
    implementationStatus: 'in_progress',
  },
  {
    id: 'syn-5',
    sourceSector: 'facilities_fm',
    sourceCompany: 'شركة الركائز لإدارة المرافق والصيانة',
    targetSector: 'restaurants',
    targetCompany: 'شركة مذاق الأصالة للمطاعم',
    initiativeTitle: 'صيانة مداخن المطابخ وأنظمة التبريد',
    operationalMechanism: 'عقد وقائي دوري شهري لتنظيف المداخن وخطوط الشفط وصيانة ثلاجات الفروع لتفادي الأعطال المفاجئة ومخالفات الدفاع المدني والبلدية.',
    estimatedAnnualSavings: 640000,
    implementationStatus: 'active',
  },
  {
    id: 'syn-6',
    sourceSector: 'services',
    sourceCompany: 'شركة إسناد لحلول الأعمال والخدمات المشتركة',
    targetSector: 'education',
    targetCompany: 'شركة المدارس الدولية الحديثة',
    initiativeTitle: 'مركز الخدمات المشتركة (تقنية المعلومات والموارد البشرية)',
    operationalMechanism: 'إدارة الرواتب، التوظيف الدولي للأساتذة، وبوابات التعليم الإلكتروني والدعم التقني بتكلفة مركزية مجمعة.',
    estimatedAnnualSavings: 930000,
    implementationStatus: 'active',
  },
  {
    id: 'syn-7',
    sourceSector: 'logistics',
    sourceCompany: 'شركة سهم اللوجستية',
    targetSector: 'contracting',
    targetCompany: 'شركة البنيان المتين للمقاولات',
    initiativeTitle: 'نقل المواد الإنشائية الثقيلة وحركات العودة العكسية',
    operationalMechanism: 'استغلال الشاحنات العائدة من المنطقة الشرقية في نقل مواد المقاولات لمواقع العمل بالرياض لتقليل الأميال الفارغة Deadhead Miles.',
    estimatedAnnualSavings: 1000000,
    implementationStatus: 'planned',
  },
];

export const SEED_SECTOR_DIAGNOSTICS: SectorOperationalDiagnostic[] = [
  {
    industry: 'education',
    industryTitle: 'المدارس الدولية والتعليم',
    strategicMaturity: 'cash_cow',
    maturityLabel: 'استقرار وعوائد نقدية قوية (Cash Cow)',
    cooVerdict: 'قطاع متين عالي الربحية والولاء السنوي، يولد تدفقات نقدية قوية في بداية كل فصل. التحدي التشغيلي الأبرز هو بطء تحصيل الأقساط القديمة (DSO = 44 يوماً) وتوقف الأصول الصيفية. خطة التحسين تعتمد على الأتمتة المالية لجدولة الأقساط وتحويل المرافق لأكاديميات صيفية نشطة لتعظيم العائد على الأصول (ROA).',
    portfolioShareRevenuePct: 14.8,
    portfolioShareBudgetPct: 13.9,
    primaryRiskExposure: 'تراكم ذمم الرسوم المتأخرة بمبلغ 2.4M ريال، وتكلفة استقطاب المعلمين الأجانب المؤهلين',
    vitalMetrics: [
      {
        key: 'occupancy',
        label: 'نسبة الإشغال الصفي للمقاعد',
        value: 91.5,
        unit: '%',
        benchmark: '>88%',
        status: 'optimal',
        insight: 'إشغال ممتاز في مجمع النرجس والياسمين مع وجود شواغر بمجمع اليرموك.',
      },
      {
        key: 'dso',
        label: 'متوسط دورة تحصيل الرسوم (DSO)',
        value: 44,
        unit: 'يوم',
        benchmark: '<35 يوماً',
        status: 'warning',
        insight: 'وجود 2.4M ريال رسوم معلقة تستلزم تفعيل خطط السداد الذكية.',
      },
      {
        key: 'teacher_retention',
        label: 'معدل استبقاء الكادر التعليمي الدولي',
        value: 89,
        unit: '%',
        benchmark: '>85%',
        status: 'optimal',
        insight: 'استقرار في عقود المعلمين البريطانيين والأمريكيين بعد مراجعة المزايا.',
      },
      {
        key: 'accreditation_readiness',
        label: 'جاهزية الاعتمادات الدولية (Cognia/IB)',
        value: 98,
        unit: '%',
        benchmark: '100%',
        status: 'optimal',
        insight: 'اكتمال ملف تجديد رخصة كامبردج الدولية بنجاح.',
      },
      {
        key: 'parent_nps',
        label: 'مؤشر رضا أولياء الأمور (NPS)',
        value: '+68',
        unit: 'نقطة',
        benchmark: '>+60',
        status: 'optimal',
        insight: 'إشادة قوية بتطور الأنشطة اللاصفية والبرمجة والذكاء الاصطناعي.',
      },
      {
        key: 'safety_compliance',
        label: 'امتثال السلامة والنقل المدرسي',
        value: 100,
        unit: '%',
        benchmark: '100%',
        status: 'optimal',
        insight: 'ترخيص الدفاع المدني وهيئة النقل لكافة حافلات المدرسة سارية.',
      },
    ],
    criticalBottlenecks: [
      'تراكم 2.4 مليون ريال رسوم دراسية متأخرة للأعوام السابقة تؤثر على السيولة النقدية.',
      'توقف استثمار الملاعب الرياضية والمسبح ومسارح المدارس خلال فترات الصيف والإجازات.',
      'تكاليف صيانة أنظمة التكييف الخارجية المرتفعة قبل توحيدها مع شركة المرافق التابعة.',
    ],
    strategicInterventions: [
      'إطلاق بوابة سداد ذكية مرتبطة بنظام سداد الفوري وخيارات التقسيط عبر تابي/تمارا والبنوك.',
      'دمج عقود صيانة وتشغيل المجمعات بالكامل تحت مظلة شركة الركائز للمرافق (توفير 18% سنوياً).',
      'تأسيس «أكاديمية الصيف الذكية» واستثمار المنشآت خارج أوقات الدراسة لتحقيق إيراد إضافي 1.6M ريال.',
      'ربط مكافآت مديري المجمعات بنسبة التحصيل الفعلي وليس فقط التسجيل النظري.',
    ],
    playbooks: [
      {
        id: 'pb-edu-1',
        title: 'تسريع تحصيل المتأخرات وتقليص دورة التحصيل بنسبة 30%',
        objective: 'استرداد 1.8M ريال من المتأخرات قبل بداية العام الدراسي القادم وتثبيت DSO عند 32 يوماً.',
        targetMetric: 'تحصيل 85% من المتأخرات وخفض DSO إلى 32 يوماً',
        expectedEbitdaImpact: '+1,800,000 ر.س سيولة مباشرة',
        steps: [
          {
            stepNumber: 1,
            title: 'فرز وتصنيف الذمم المدينة حسب عمر الدين والقدرة المالية لولي الأمر',
            owner: 'مدير الشؤون المالية بالمدارس',
            timeframe: 'الأسبوع 1 - 2',
            deliverable: 'قائمة مصنفة وموثقة بحسابات أولياء الأمور',
            impactMetrics: 'حصر 100% من الذمم',
          },
          {
            stepNumber: 2,
            title: 'إطلاق خطط تسوية مرنة وربط الحسابات بمنصة سداد للخصم المباشر',
            owner: 'فريق التحصيل المركزي',
            timeframe: 'الأسبوع 3 - 6',
            deliverable: 'توقيع 140 اتفاقية تسوية مجدولة',
            impactMetrics: 'تحصيل 900 ألف ريال كدفعة أولى',
          },
          {
            stepNumber: 3,
            title: 'ربط تجديد التسجيل السنوي وإصدار الشهادات بنظافة السجل المالي',
            owner: 'المدير العام للمدارس بالتنسيق مع المستشار القانوني',
            timeframe: 'الأسبوع 7 - 10',
            deliverable: 'سياسة تسجيل محدثة ومعتمدة من مجلس الإدارة',
            impactMetrics: 'خفض المتأخرات بنسبة 75%',
          },
        ],
      },
    ],
  },
  {
    industry: 'restaurants',
    industryTitle: 'المطاعم وسلاسل الفروع',
    strategicMaturity: 'growth',
    maturityLabel: 'توسع ونمو استراتيجي (High Growth Engine)',
    cooVerdict: 'محرك الإيرادات اليومية الأسرع بالمجموعة. تم فتح 4 فروع جديدة بنجاح، لكن التحدي هو ارتفاع التكلفة الأولية (Prime Cost = 58.6%) نتيجة هدر المواد الخام وعمولات منصات التوصيل الخارجية (جاهز/هنقرستيشن) التي تبتلع 21% من مبيعات الأونلاين. الأولوية: خفض الهدر بالمطبخ المركزي ودفع قنوات البيع المباشر.',
    portfolioShareRevenuePct: 24.6,
    portfolioShareBudgetPct: 22.5,
    primaryRiskExposure: 'ارتفاع تكلفة الغذاء COGS في 5 فروع طرفية وتآكل الهامش بعمولات التوصيل',
    vitalMetrics: [
      {
        key: 'cogs',
        label: 'نسبة تكلفة الغذاء (COGS %)',
        value: 31.4,
        unit: '%',
        benchmark: '<30%',
        status: 'warning',
        insight: 'تجاوز طفيف بسبب تذبذب أسعار اللحوم الطازجة بالمنطقة الغربية.',
      },
      {
        key: 'labor_cost',
        label: 'نسبة تكلفة العمالة المباشرة',
        value: 27.2,
        unit: '%',
        benchmark: '<26%',
        status: 'warning',
        insight: 'ساعات عمل إضافية متكررة خلال عطلات نهاية الأسبوع بفروع الرياض.',
      },
      {
        key: 'prime_cost',
        label: 'التكلفة الأولية المركبة (Prime Cost)',
        value: 58.6,
        unit: '%',
        benchmark: '<58%',
        status: 'warning',
        insight: 'الحد الحرج هو 60%؛ يتطلب تدخلاً فورياً للحفاظ على الربحية.',
      },
      {
        key: 'food_waste',
        label: 'نسبة الهدر والتالف من الأغذية',
        value: 3.1,
        unit: '%',
        benchmark: '<2.5%',
        status: 'warning',
        insight: 'الهدر يتركز في فروع جدة والدمام بسبب تأخر دورة نقل المبردات.',
      },
      {
        key: 'revpash',
        label: 'متوسط إيراد المقعد المتاح (RevPASH)',
        value: 48.5,
        unit: 'ر.س/ساعة',
        benchmark: '>45 ر.س',
        status: 'optimal',
        insight: 'إنتاجية مقاعد عالية في فرع التحلية وبوليفارد رياض سيتي.',
      },
      {
        key: 'direct_sales_share',
        label: 'حصة المبيعات المباشرة مقابل التطبيقات',
        value: 42,
        unit: '%',
        benchmark: '>50%',
        status: 'warning',
        insight: 'الاعتماد على المنصات الخارجية يستهلك 380,000 ريال شهرياً كعمولات.',
      },
    ],
    criticalBottlenecks: [
      'تشتت مشتريات المواد الجافة واللحوم بين موردين محليين متعددين دون الاستفادة من قوة الشراء الموحدة.',
      'هدر وتلف بقيمة 45,000 ريال شهرياً في تحضير الصلصات واللحوم بالفروع نتيجة غياب التنبؤ الآلي.',
      'دفع أكثر من 4.5M ريال سنوياً كعمولات توصيل لتطبيقات الطرف الثالث.',
    ],
    strategicInterventions: [
      'إلزام المطبخ المركزي بالربط الرقمي مع مخازن شركة سهم اللوجستية لتوريد الوجبات الجاهزة بنظام JIT.',
      'إطلاق تطبيق التوصيل المباشر الخاص بشركة مذاق الأصالة مع برنامج ولاء موحد ومكافآت مجزية.',
      'توحيد عقود توريد الدواجن والأرز وزيوت القلي تحت مناقصة مركزية للمجموعة بخصم لا يقل عن 12%.',
      'تطبيق نظام جدولة الورديات الذكي AI Staff Scheduling لخفض الساعات الإضافية بنسبة 25%.',
    ],
    playbooks: [
      {
        id: 'pb-rest-1',
        title: 'برنامج ضغط التكلفة الأولية (Prime Cost) تحت 56%',
        objective: 'خفض تكلفة الأغذية والعمالة بنسبة 2.6% خلال 120 يوماً وتوفير 1.7M ريال سنوياً.',
        targetMetric: 'الوصول بـ Prime Cost إلى 55.8% وتقليص الهدر لـ 2.2%',
        expectedEbitdaImpact: '+1,700,000 ر.س سنوياً في الأرباح التشغيلية',
        steps: [
          {
            stepNumber: 1,
            title: 'إعادة هندسة قائمة الطعام (Menu Engineering) واستبعاد الأصناف غير الرابحة',
            owner: 'مدير التشغيل ورئيس الطهاة التنفيذي',
            timeframe: 'الشهر الأول',
            deliverable: 'قائمة طعام محسنة ومصفوفة مبيعات/ربحية',
            impactMetrics: 'تحسين هامش المساهمة 1.2%',
          },
          {
            stepNumber: 2,
            title: 'ربط نظام نقاط البيع POS لحظياً بالمطبخ المركزي ونظام إدارة المخزون',
            owner: 'مدير تقنية المعلومات وسلاسل الإمداد',
            timeframe: 'الشهر الثاني',
            deliverable: 'نظام إدارة هدر آلي وتنبيهات الاستهلاك الفعلي',
            impactMetrics: 'خفض هدر المواد الخام بنسبة 35%',
          },
          {
            stepNumber: 3,
            title: 'حملة ترويجية لطلب الطعام عبر التطبيق المباشر والاستلام من السيارة',
            owner: 'مدير التسويق والمبيعات',
            timeframe: 'الشهر الثالث - الرابع',
            deliverable: 'زيادة مستخدمي التطبيق المباشر إلى 60,000 مستخدم نشط',
            impactMetrics: 'توفير 140,000 ر.س شهرياً من عمولات المنصات',
          },
        ],
      },
    ],
  },
  {
    industry: 'contracting',
    industryTitle: 'المقاولات والإنشاءات',
    strategicMaturity: 'turnaround',
    maturityLabel: 'إعادة ضبط وتحول تشغيلي عاجل (Operational Turnaround)',
    cooVerdict: 'أكبر مساهم في حجم إيرادات المجموعة، لكنه يمثل التحدي الأخطر على التدفقات النقدية ومخاطر الجداول الزمنية. مؤشر الأداء الزمني SPI عند 0.91 في مشروع برج الخبر المكتبي يشير لتأخر 35 يوماً عن المخطط، بالتزامن مع وجود 18.5M ريال مستخلصات تحت التحصيل. يجب تفعيل إدارة القيمة المكتسبة EVM أسبوعياً وربط التدفقات بخطة تعافي صارمة.',
    portfolioShareRevenuePct: 33.1,
    portfolioShareBudgetPct: 34.8,
    primaryRiskExposure: 'تأخر مستخلصات معتمدة بقيمة 18.5M ريال، وانحراف الجدول الزمني لمشروع الخبر بـ 35 يوماً',
    vitalMetrics: [
      {
        key: 'spi',
        label: 'مؤشر الأداء الزمني للمشاريع (SPI)',
        value: 0.91,
        unit: 'مؤشر',
        benchmark: '>=1.00',
        status: 'danger',
        insight: 'تأخر حرج في أعمال الواجهات وتوريد الألواح المعدنية ببرج الخبر.',
      },
      {
        key: 'cpi',
        label: 'مؤشر كفاءة التكلفة (CPI)',
        value: 0.97,
        unit: 'مؤشر',
        benchmark: '>=1.00',
        status: 'warning',
        insight: 'زيادة طفيفة في تكلفة الأعمال التخصصية ومقاولي الباطن الميكانيكيين.',
      },
      {
        key: 'uncollected_billings',
        label: 'المستخلصات المحررة تحت التحصيل',
        value: 18.5,
        unit: 'مليون ر.س',
        benchmark: '<10.0M',
        status: 'danger',
        insight: 'مستخلص رقم 6 و 7 لعميل قطاع خاص معلقان للمطابقة الهندسية.',
      },
      {
        key: 'backlog',
        label: 'قيمة العقود المؤكدة قيد التنفيذ (Backlog)',
        value: 142,
        unit: 'مليون ر.س',
        benchmark: '>100M',
        status: 'optimal',
        insight: 'حجم أعمال قوي يغطي أنشطة الشركة للـ 20 شهراً القادمة بأمان.',
      },
      {
        key: 'subcontractor_perf',
        label: 'التزام مقاولي الباطن بالجدول الزمني',
        value: 82,
        unit: '%',
        benchmark: '>90%',
        status: 'warning',
        insight: 'تعثر مقاول أعمال التكييف المركزي واستبداله بفريق الركائز للمرافق.',
      },
      {
        key: 'ltifr',
        label: 'معدل تكرار الإصابات المهنية (LTIFR)',
        value: 0.12,
        unit: 'إصابة/مليون ساعة',
        benchmark: '<0.20',
        status: 'optimal',
        insight: 'سجل سلامة ممتاز مع تحقيق 1.8 مليون ساعة عمل دون إصابات مقعدة.',
      },
    ],
    criticalBottlenecks: [
      'توقف مؤقت لأعمال الواجهات لبرج الخبر نتيجة تأخر شحنات الألمنيوم من المصنع الإقليمي.',
      'طول دورة اعتماد المخططات التنفيذية Shop Drawings ومطابقة العينات لدى الاستشاري المشرف.',
      'وجود 18.5 مليون ريال مستخلصات منجزة لم يتم سدادها مما يضغط التسهيلات البنكية للمجموعة.',
    ],
    strategicInterventions: [
      'تفعيل نظام إدارة القيمة المكتسبة (EVM) أسبوعياً مع تدقيق مباشر من مدير تشغيل المجموعة.',
      'تشكيل لجنة تحصيل سيادية برئاسة المدير التنفيذي لمتابعة المستخلصات المعتمدة وصرفها فورياً.',
      'استبدال مقاولي الباطن المتعثرين بشركات المجموعة (شركة المرافق للأعمال الكهروميكانيكية MEP).',
      'إدخال نظام الغرامات والحوافز السريعة لمقاولي التشطيبات لتسريع تسليم المراحل الحرجة.',
    ],
    playbooks: [
      {
        id: 'pb-build-1',
        title: 'خطة التعافي السريع لمشروع برج الخبر والعودة لـ SPI 1.0',
        objective: 'ضغط الجدول الزمني وتعويض الـ 35 يوماً المتأخرة والوصول لـ SPI 1.0 خلال 60 يوماً.',
        targetMetric: 'رفع نسبة الإنجاز من 48% إلى 65% واستعادة الجدول الزمني',
        expectedEbitdaImpact: 'تفادي غرامات تأخير بقيمة 3,200,000 ر.س',
        steps: [
          {
            stepNumber: 1,
            title: 'تطبيق وردية عمل مسائية مزدوجة (Night Shift Acceleration) لأعمال الواجهات',
            owner: 'مدير المشروع ومدير الموارد البشرية',
            timeframe: 'الأسبوع 1 - 3',
            deliverable: 'تشغيل 45 فنياً إضافياً في الوردية المسائية',
            impactMetrics: 'إنجاز 14% إضافية من الواجهات',
          },
          {
            stepNumber: 2,
            title: 'شحن دفعات الألمنيوم العاجلة عبر أسطول شركة سهم اللوجستية مباشرة من الميناء',
            owner: 'مدير سلاسل الإمداد بالمقاولات',
            timeframe: 'الأسبوع 2 - 4',
            deliverable: 'وصول 100% من المقاطع والألواح لموقع العمل',
            impactMetrics: 'تصفير أيام توقف الرافعات',
          },
          {
            stepNumber: 3,
            title: 'اجتماع ثلاثي أسبوعي مع المالك والاستشاري لاعتماد المستخلصات والمطابقات الفورية',
            owner: 'الرئيس التنفيذي للتشغيل ومدير المشروع',
            timeframe: 'مستمر حتى التسليم',
            deliverable: 'محاضر اعتماد موقعة وصرف المستخلصات',
            impactMetrics: 'تحصيل 12.5M ريال نقداً',
          },
        ],
      },
    ],
  },
  {
    industry: 'facilities_fm',
    industryTitle: 'الصيانة والتشغيل وإدارة المرافق',
    strategicMaturity: 'growth',
    maturityLabel: 'نمو عالي وتدفقات عقود متكررة (High Recurring Cashflow)',
    cooVerdict: 'من أكثر قطاعات المجموعة استقراراً من حيث التدفقات النقدية السنوية والعقود المؤسسية الطويلة. التحدي الأساسي هو ارتفاع نسبة الصيانة التصحيحية (الطارئة) لـ 26% مقابل المستهدف (<20%)، مما يولد تكاليف ساعات عمل إضافية وقطع غيار مستعجلة. الحل: تعميم منصة الـ CAFM الرقمية والاستشعار عن بعد لمعدات التكييف والمصاعد.',
    portfolioShareRevenuePct: 12.1,
    portfolioShareBudgetPct: 11.6,
    primaryRiskExposure: 'مخاطر غرامات الـ SLA في عقود المستشفيات والمجمعات التجارية عند تأخر الاستجابة',
    vitalMetrics: [
      {
        key: 'ppm_ratio',
        label: 'نسبة الصيانة الوقائية من الإجمالي (PPM %)',
        value: 74,
        unit: '%',
        benchmark: '>80%',
        status: 'warning',
        insight: 'تكرار الأعطال الطارئة في مجمعات الرياض بسبب تأخر الزيارات المجدولة.',
      },
      {
        key: 'mttr',
        label: 'متوسط زمن الإصلاح للأعطال (MTTR)',
        value: 42,
        unit: 'دقيقة',
        benchmark: '<30 دقيقة',
        status: 'warning',
        insight: 'تأخر في وصول قطع الغيار للفنيين في الفترات المسائية.',
      },
      {
        key: 'first_time_fix',
        label: 'نسبة الإصلاح من أول زيارة (First Time Fix)',
        value: 88,
        unit: '%',
        benchmark: '>92%',
        status: 'warning',
        insight: 'الحاجة لتجهيز حقائب الصيانة السريعة في سيارات الفنيين المتنقلة.',
      },
      {
        key: 'contract_margin',
        label: 'هامش مساهمة العقود التشغيلية',
        value: 22.4,
        unit: '%',
        benchmark: '>20%',
        status: 'optimal',
        insight: 'ربحية ممتازة في عقود الهيئات والمجمعات الطبية.',
      },
      {
        key: 'sla_penalties',
        label: 'معدل الالتزام باتفاقيات الخدمة (SLA Compliance)',
        value: 96.2,
        unit: '%',
        benchmark: '>95%',
        status: 'optimal',
        insight: 'تفادي الغرامات المالية في 96% من المواقع المدارة.',
      },
      {
        key: 'energy_efficiency',
        label: 'نسبة خفض استهلاك الطاقة للأصول المدارة',
        value: 8.2,
        unit: '%',
        benchmark: '>7%',
        status: 'optimal',
        insight: 'نجاح أنظمة التحكم بالمكيفات الذكية في خفض فواتير الكهرباء لعملاء الشركة.',
      },
    ],
    criticalBottlenecks: [
      'نقص فنيي التبريد المركزي المعتمدين لتغطية التوسعات الجديدة في الربع الثالث.',
      'تأخر تسجيل البلاغات المنفذة ورقياً لبعض المواقع القديمة مما يعطي انطباعاً زائفاً بتأخر المعالجة.',
      'عدم اكتمال الربط الداخلي مع مطاعم ومدارس المجموعة للاستفادة الكاملة من القدرات الذاتية.',
    ],
    strategicInterventions: [
      'أتمتة الفنيين بالكامل عبر تطبيق CAFM للهواتف الذكية مع التتبع الجغرافي اللحظي GPS والإقفال الرقمي.',
      'إنشاء مستودع قطع غيار مركزي للمجموعة بالرياض لتسليم قطع الصيانة الحرجة خلال 15 دقيقة.',
      'توسيع نطاق العقود الداخلية لتشمل صيانة أسطول الشاحنات وحافلات المدارس ومطابخ المطاعم.',
      'ربط حوافز مديري العقود بنسبة الصيانة الوقائية (PPM) وليس فقط عدد البلاغات المنجزة.',
    ],
    playbooks: [
      {
        id: 'pb-fm-1',
        title: 'التحول الشامل للصيانة الوقائية ورفع PPM إلى 85%',
        objective: 'تقليص الأعطال الطارئة بنسبة 45% وتوفير 820,000 ريال من تكاليف قطع الغيار وساعات العمل الإضافي.',
        targetMetric: 'رفع نسبة الصيانة الوقائية PPM من 74% إلى 85% وخفض MTTR إلى 25 دقيقة',
        expectedEbitdaImpact: '+820,000 ر.س سنوياً في هوامش الصيانة',
        steps: [
          {
            stepNumber: 1,
            title: 'جدولة خطة زيارات وقائية صارمة عبر نظام الـ CAFM مع استشعار اهتزازات المحركات',
            owner: 'مدير العمليات الفنية',
            timeframe: 'الأسبوع 1 - 4',
            deliverable: 'جدول صيانة وقائية رقمي لـ 1,400 أصل مدار',
            impactMetrics: 'تغطية 100% من الأصول الحرجة',
          },
          {
            stepNumber: 2,
            title: 'تجهيز 12 ورشة متنقلة بالقطع الأكثر استهلاكاً وتزويدها بأنظمة تتبع لحظية',
            owner: 'مدير الدعم اللوجستي والمستودعات',
            timeframe: 'الأسبوع 5 - 8',
            deliverable: '12 سيارة صيانة سريعة مجهزة بأحدث أدوات الفحص',
            impactMetrics: 'رفع نسبة الإصلاح من أول زيارة لـ 94%',
          },
          {
            stepNumber: 3,
            title: 'إطلاق برنامج التدريب الفني لتقنيي التبريد والتكييف Chiller Systems بالتعاون مع المصنعين',
            owner: 'مدير التدريب والتأهيل الفني',
            timeframe: 'الأسبوع 9 - 12',
            deliverable: 'تأهيل 30 فنياً بشهادات اعتماد دولية',
            impactMetrics: 'خفض MTTR إلى 24 دقيقة',
          },
        ],
      },
    ],
  },
  {
    industry: 'logistics',
    industryTitle: 'النقل والخدمات اللوجستية',
    strategicMaturity: 'stabilization',
    maturityLabel: 'أصول استراتيجية وربط تشغيلي حيوي (Strategic Backbone)',
    cooVerdict: 'الشريان اللوجستي الذي يربط فروع المطاعم، مواقع المقاولات، ومدارس المجموعة. يمتلك 95 شاحنة ومستودعات تبريد استراتيجية. التحدي الأساسي هو رحلات العودة الفارغة (Deadhead Miles بنسبة 28%) وانحراف استهلاك الوقود بفعل التباطؤ المفرط. التحسين يعتمد على خوارزميات التوجيه الذكي ودمج حمولات العودة لمشاريع المقاولات والمطاعم.',
    portfolioShareRevenuePct: 10.5,
    portfolioShareBudgetPct: 11.9,
    primaryRiskExposure: 'تذبذب أسعار الوقود، واستهلاك الإطارات، ومخاطر سلامة الطرق للشاحنات الثقيلة',
    vitalMetrics: [
      {
        key: 'fleet_availability',
        label: 'نسبة جاهزية الأسطول للخدمة',
        value: 92.4,
        unit: '%',
        benchmark: '>90%',
        status: 'optimal',
        insight: 'جاهزية عالية بعد تطبيق برامج الصيانة الدورية للإطارات والفرامل.',
      },
      {
        key: 'fuel_variance',
        label: 'انحراف استهلاك الوقود عن المعيار',
        value: '+4.2',
        unit: '%',
        benchmark: '<2.0%',
        status: 'warning',
        insight: 'وجود تباطؤ طويل مع تشغيل المحرك (Excessive Idling) لبعض خطوط الجنوب.',
      },
      {
        key: 'otif',
        label: 'التسليم في الموعد وبالكامل (OTIF %)',
        value: 94.6,
        unit: '%',
        benchmark: '>95%',
        status: 'warning',
        insight: 'تأخيرات متقطعة في نقاط تفتيش الشاحنات خلال ساعات الذروة الصباحية.',
      },
      {
        key: 'cold_chain_temp',
        label: 'الالتزام بدرجات حرارة التبريد',
        value: 99.8,
        unit: '%',
        benchmark: '99.5%',
        status: 'optimal',
        insight: 'حساسات IoT رقمية موصولة بالأقمار الصناعية تضمن سلامة الأغذية.',
      },
      {
        key: 'cost_per_ton_km',
        label: 'تكلفة الطن / كيلومتر',
        value: 0.38,
        unit: 'ر.س',
        benchmark: '<0.40 ر.س',
        status: 'optimal',
        insight: 'كفاءة تشغيلية ممتازة في خط الرياض - الدمام - جدة.',
      },
      {
        key: 'deadhead_pct',
        label: 'نسبة الأميال الفارغة في رحلات العودة',
        value: 28,
        unit: '%',
        benchmark: '<18%',
        status: 'warning',
        insight: '85,000 كم شهرياً تقطعها شاحنات فارغة بدون حمولة عودة.',
      },
    ],
    criticalBottlenecks: [
      'انعدام حمولة العودة لـ 28% من رحلات الشحن المبرد بين جدة والرياض والمنطقة الشرقية.',
      'استهلاك وقود زائد بقيمة 62,000 ريال شهرياً بسبب عدم إيقاف المحركات أثناء الانتظار للتفريغ.',
      'تأخر التفريغ لدى بعض عملاء الطرف الثالث الخارجيين في المستودعات المركزية.',
    ],
    strategicInterventions: [
      'تفعيل منصة التنسيق الداخلي لشحن مواد المقاولات وتوريدات المدارس على شاحنات العودة.',
      'ربط نظام تتبع السائقين بحوافز توفير الوقود والسياقة الاقتصادية Eco-Driving وتقليل التباطؤ.',
      'تطبيق رسوم تأخير تفريغ Detaining Fees على العملاء الخارجيين المتأخرين أكثر من 90 دقيقة.',
      'تحويل صيانة الشاحنات الثقيلة إلى ورشة المجموعة المركزية بإشراف شركة الركائز للمرافق.',
    ],
    playbooks: [
      {
        id: 'pb-log-1',
        title: 'تقليص الأميال الفارغة (Deadhead Reduction) وخفض استهلاك الوقود',
        objective: 'خفض نسبة رحلات العودة الفارغة من 28% إلى 16% وتوفير 1,000,000 ريال سنوياً.',
        targetMetric: 'تقليص الأميال الفارغة إلى 16% وخفض انحراف الوقود إلى +1.5%',
        expectedEbitdaImpact: '+1,000,000 ر.س سنوياً في تكاليف التشغيل',
        steps: [
          {
            stepNumber: 1,
            title: 'جدولة شحنات مواد بناء شركة المقاولات وأغذية المطاعم على خطوط العودة',
            owner: 'مدير تخطيط الأسطول واللوجستيات',
            timeframe: 'الأسبوع 1 - 3',
            deliverable: 'جدول حركات أسبوعي موحد متعدد الأغراض',
            impactMetrics: 'تحميل 60% من الشاحنات العائدة',
          },
          {
            stepNumber: 2,
            title: 'تركيب أنظمة إيقاف المحرك التلقائي Auto-Shutoff عند التوقف لأكثر من 5 دقائق',
            owner: 'مدير الصيانة الفنية للأسطول',
            timeframe: 'الأسبوع 4 - 7',
            deliverable: 'تحديث 95 شاحنة بنظام التوقف الذكي',
            impactMetrics: 'توفير 45,000 ر.س شهرياً من الوقود',
          },
          {
            stepNumber: 3,
            title: 'ربط بيانات السائقين ببرنامج مكافآت شهرية للسائقين الملتزمين بالمعايير الاقتصادية',
            owner: 'مدير حركة السائقين والموارد البشرية',
            timeframe: 'الأسبوع 8 - 10',
            deliverable: 'لوحة مكافآت السائقين وشهادات تميز',
            impactMetrics: 'خفض معدل الحوادث والانحراف لـ 1.2%',
          },
        ],
      },
    ],
  },
  {
    industry: 'services',
    industryTitle: 'الخدمات المساندة وحلول الأعمال',
    strategicMaturity: 'cash_cow',
    maturityLabel: 'أصول خفيفة وعوائد استثمارية مرتفعة (Asset-Light High ROIC)',
    cooVerdict: 'شركة رشيقة لا تتطلب استثمارات رأسمالية ضخمة وتتمتع بهامش ربح إجمالي 28.2%. التحدي هو انخفاض نسبة تشغيل الكوادر القابلة للفوترة (Billability) إلى 78.4% بسبب فترات الانتظار بين المشاريع، وبطء تحصيل الفواتير (DSO = 62 يوماً). التحسين يكمن في تحويلها إلى مركز خدمات مشتركة رسمي للمجموعة واستقطاب عقود سنوية طويلة الأجل.',
    portfolioShareRevenuePct: 4.9,
    portfolioShareBudgetPct: 5.3,
    primaryRiskExposure: 'تراجع معدل تجديد العقود الاستشارية السنوية وطول دورة تحصيل الذمم لأكثر من شهرين',
    vitalMetrics: [
      {
        key: 'billability',
        label: 'نسبة تشغيل الكوادر القابلة للفوترة',
        value: 78.4,
        unit: '%',
        benchmark: '>82%',
        status: 'warning',
        insight: 'ساعات استشارية شاغرة بين فترات انتهاء وتسليم العقود الحكومية.',
      },
      {
        key: 'renewal_rate',
        label: 'معدل تجديد العقود السنوية المؤسسية',
        value: 86.5,
        unit: '%',
        benchmark: '>88%',
        status: 'warning',
        insight: 'خسارة عقدين في الربع الثاني بسبب إعادة هيكلة الميزانيات لدى العملاء.',
      },
      {
        key: 'gross_margin',
        label: 'هامش الربح الإجمالي للعقود',
        value: 28.2,
        unit: '%',
        benchmark: '>25%',
        status: 'optimal',
        insight: 'ربحية قوية لعقود تقنية المعلومات وتطوير الموارد البشرية.',
      },
      {
        key: 'dso_services',
        label: 'متوسط دورة تحصيل المستحقات (DSO)',
        value: 62,
        unit: 'يوم',
        benchmark: '<50 يوماً',
        status: 'warning',
        insight: 'تأخر في دورة اعتماد الفواتير من قبل مديري المشتريات لدى العملاء.',
      },
      {
        key: 'certified_staff',
        label: 'نسبة الكوادر المعتمدة مهنياً',
        value: 94,
        unit: '%',
        benchmark: '>90%',
        status: 'optimal',
        insight: 'شهادات PMP, CIPD, TOGAF, SOCPA لدى أغلب قادة الفرق.',
      },
      {
        key: 'csat',
        label: 'مؤشر رضا العملاء عن مستوى الخدمة',
        value: '4.6/5',
        unit: 'نقاط',
        benchmark: '>4.5',
        status: 'optimal',
        insight: 'تقييم ممتاز لجودة مخرجات التحول الرقمي وحلول الأمن السيبراني.',
      },
    ],
    criticalBottlenecks: [
      'فجوة في استغلال ساعات عمل المستشارين الفنيين أثناء الفترات الانتقالية بين المشاريع.',
      'عدم استكمال حوكمة اتفاقيات مستوى الخدمة (SLAs) مع شركات المجموعة الشقيقة.',
      'الاعتماد على مناقصات سنوية متفرقة بدلاً من العقود الإطارية طويلة الأجل.',
    ],
    strategicInterventions: [
      'تأسيس «مركز الخدمات المشتركة للمجموعة» لتشغيل وظائف الدعم المؤسسي بتكلفة مجمعة عادلة.',
      'تطبيق نظام إدارة الموارد الاحترافية (PSA) لجدولة استغلال المستشارين ومنع الساعات الخاملة.',
      'ربط عمولات مديري الحسابات بالتحصيل النقدي الفعلي وتجديد العقود السنوية في موعدها.',
      'التوسع في خدمات التدريب المؤسسي وحلول الأمن وإدارة المرافق التقنية.',
    ],
    playbooks: [
      {
        id: 'pb-serv-1',
        title: 'رفع نسبة استغلال الكوادر لـ 85% وتفعيل مركز الخدمات المشتركة',
        objective: 'زيادة العائد لكل مستشار وتوفير 3,200,000 ريال من نفقات الـ SG&A للمجموعة بأكملها.',
        targetMetric: 'رفع الـ Billability إلى 85% وخفض DSO إلى 45 يوماً',
        expectedEbitdaImpact: '+3,200,000 ر.س وفورات إدارية وتشغيلية موحدة',
        steps: [
          {
            stepNumber: 1,
            title: 'حصر كافة متطلبات تقنية المعلومات والمشتريات والموارد البشرية لشركات المجموعة الـ 6',
            owner: 'مدير عام الخدمات المشتركة',
            timeframe: 'الأسبوع 1 - 3',
            deliverable: 'كتالوج خدمات مشتركة SLA داخلي موحد',
            impactMetrics: 'تغطية 100% من الوظائف المساندة',
          },
          {
            stepNumber: 2,
            title: 'إطلاق نظام PSA لحجز ساعات المستشارين وتوزيع المهام بمرونة تامة',
            owner: 'مدير العمليات والتحول الرقمي',
            timeframe: 'الأسبوع 4 - 6',
            deliverable: 'لوحة تحكم إلكترونية لتوزيع الموارد البشرية',
            impactMetrics: 'رفع نسبة استغلال الكوادر لـ 83%',
          },
          {
            stepNumber: 3,
            title: 'إعادة التفاوض على شروط الدفع مع العملاء الخارجيين وربط التسليم بدفعات مقدمة 30%',
            owner: 'مدير تطوير الأعمال والمالية',
            timeframe: 'الأسبوع 7 - 10',
            deliverable: 'عقود قياسية محدثة بشروط دفع صارمة',
            impactMetrics: 'تقليص DSO إلى 46 يوماً',
          },
        ],
      },
    ],
  },
];

export const getSectorDiagnostics = (): SectorOperationalDiagnostic[] => {
  return SEED_SECTOR_DIAGNOSTICS;
};

export const getSectorDiagnosticByIndustry = (industry: IndustryType): SectorOperationalDiagnostic | undefined => {
  const found = SEED_SECTOR_DIAGNOSTICS.find((s) => s.industry === industry);
  if (found) return found;
  return {
    industry: 'food_factories',
    industryTitle: 'المصانع الغذائية والتصنيع',
    strategicMaturity: 'growth',
    maturityLabel: 'قطاع إنتاجي متقدم',
    cooVerdict: 'كفاءة تشغيلية ممتازة مع ضرورة تثبيت OEE عند 85% وخفض تكلفة سوء الجودة لأقل من 1.2%.',
    portfolioShareRevenuePct: 28,
    portfolioShareBudgetPct: 27,
    primaryRiskExposure: 'تذبذب أسعار المواد الخام والامتثال لسلامة الغذاء وتتبع الدفعات',
    vitalMetrics: [
      { key: 'oee', label: 'الكفاءة التشغيلية الشاملة OEE', value: 86.4, unit: '%', benchmark: '>85%', status: 'optimal', insight: 'أداء مستقر على خطوط التعبئة الآلية.' },
      { key: 'copq', label: 'تكلفة سوء الجودة COPQ', value: 1.1, unit: '%', benchmark: '<1.2%', status: 'optimal', insight: 'هدر منخفض بفضل الرقابة على الوصفات.' },
      { key: 'ppm_compliance', label: 'الالتزام بالصيانة الوقائية', value: 96.5, unit: '%', benchmark: '>95%', status: 'optimal', insight: 'تنفيذ جداول الصيانة الأسبوعية بدقة.' },
      { key: 'fefo_accuracy', label: 'دقة تتبع المخزون FEFO', value: 99.6, unit: '%', benchmark: '>99%', status: 'optimal', insight: 'ربط الباركود بنظام ERP المركزي.' },
    ],
    criticalBottlenecks: [
      'توقفات مجهرية على ماكينة التعبئة رقم 2 أثناء تغيير بكرات التغليف.',
      'الحاجة لتوسيع قدرات التخزين المبرد مع زيادة وتيرة إنتاج الصلصات.',
    ],
    strategicInterventions: [
      'تطبيق تقنية SMED لتقليل زمن تغيير التشغيلات بنسبة 30%.',
      'دمج التوزيع مع أسطول النقل المبرد التابع للمجموعة لتحقيق تآزر كامل.',
    ],
    playbooks: [],
  };
};

export const getConglomerateSynergies = (): ConglomerateSynergy[] => {
  return SEED_CONGLOMERATE_SYNERGIES;
};

export const getTotalSynergySavings = (): number => {
  return SEED_CONGLOMERATE_SYNERGIES.reduce((acc, s) => acc + s.estimatedAnnualSavings, 0);
};

export const SEED_BRANCHES: EconomicBranch[] = [
  // التعليم
  {
    id: 'br-edu-1',
    branchName: 'مجمع النرجس التعليمي الدولي',
    companyId: 'comp-edu',
    city: 'الرياض',
    managerName: 'أ. فهد الشمري',
    monthlyRevenue: 2400000,
    targetRevenue: 2500000,
    operationalStatus: 'optimal',
    staffCount: 140,
  },
  {
    id: 'br-edu-2',
    branchName: 'مجمع الياسمين للغات والبرامج الدولية',
    companyId: 'comp-edu',
    city: 'الرياض',
    managerName: 'د. ليلى السديري',
    monthlyRevenue: 1850000,
    targetRevenue: 1900000,
    operationalStatus: 'optimal',
    staffCount: 95,
  },
  {
    id: 'br-edu-3',
    branchName: 'مجمع اليرموك الأهلي',
    companyId: 'comp-edu',
    city: 'الرياض',
    managerName: 'أ. عادل المطيري',
    monthlyRevenue: 1300000,
    targetRevenue: 1500000,
    operationalStatus: 'needs_attention',
    staffCount: 85,
  },
  {
    id: 'br-edu-4',
    branchName: 'أكاديمية الخبر الدولية للموهوبين',
    companyId: 'comp-edu',
    city: 'الخبر',
    managerName: 'أ. ريم الغامدي',
    monthlyRevenue: 1100000,
    targetRevenue: 1150000,
    operationalStatus: 'optimal',
    staffCount: 60,
  },
  // المطاعم
  {
    id: 'br-rest-1',
    branchName: 'المطبخ المركزي والإعاشة الموسعة',
    companyId: 'comp-rest',
    city: 'جدة - الخمرة',
    managerName: 'شيف ماركوس حبيب',
    monthlyRevenue: 4500000,
    targetRevenue: 4600000,
    operationalStatus: 'optimal',
    staffCount: 110,
  },
  {
    id: 'br-rest-2',
    branchName: 'فرع بوليفارد رياض سيتي',
    companyId: 'comp-rest',
    city: 'الرياض',
    managerName: 'أ. خالد الشهري',
    monthlyRevenue: 950000,
    targetRevenue: 900000,
    operationalStatus: 'optimal',
    staffCount: 45,
  },
  {
    id: 'br-rest-3',
    branchName: 'فرع طريق التحلية',
    companyId: 'comp-rest',
    city: 'جدة',
    managerName: 'أ. عمر العمودي',
    monthlyRevenue: 720000,
    targetRevenue: 800000,
    operationalStatus: 'needs_attention',
    staffCount: 38,
  },
  {
    id: 'br-rest-4',
    branchName: 'فرع الكورنيش الشمالي',
    companyId: 'comp-rest',
    city: 'الخبر',
    managerName: 'أ. باسل الزهراني',
    monthlyRevenue: 580000,
    targetRevenue: 600000,
    operationalStatus: 'optimal',
    staffCount: 32,
  },
  // المقاولات
  {
    id: 'br-bld-1',
    branchName: 'موقع مشروع برج الخبر المكتبي الشاهق',
    companyId: 'comp-build',
    city: 'الخبر',
    managerName: 'م. سالم الدوسري',
    monthlyRevenue: 8200000,
    targetRevenue: 9500000,
    operationalStatus: 'needs_attention',
    staffCount: 340,
  },
  {
    id: 'br-bld-2',
    branchName: 'موقع مشروع المجمع الوزاري والمواقف',
    companyId: 'comp-build',
    city: 'الرياض',
    managerName: 'م. حسام التميمي',
    monthlyRevenue: 6500000,
    targetRevenue: 6400000,
    operationalStatus: 'optimal',
    staffCount: 280,
  },
  {
    id: 'br-bld-3',
    branchName: 'موقع مستودعات الوادي اللوجستية',
    companyId: 'comp-build',
    city: 'جدة',
    managerName: 'م. أحمد برهان',
    monthlyRevenue: 4100000,
    targetRevenue: 4200000,
    operationalStatus: 'optimal',
    staffCount: 190,
  },
  // المرافق FM
  {
    id: 'br-fm-1',
    branchName: 'مركز عمليات مركز الملك عبدالله المالي KAFD',
    companyId: 'comp-fm',
    city: 'الرياض',
    managerName: 'م. سعود العريفي',
    monthlyRevenue: 3200000,
    targetRevenue: 3300000,
    operationalStatus: 'optimal',
    staffCount: 180,
  },
  {
    id: 'br-fm-2',
    branchName: 'موقع مجمع الأبراج الطبية',
    companyId: 'comp-fm',
    city: 'الرياض',
    managerName: 'م. طارق الزامل',
    monthlyRevenue: 2600000,
    targetRevenue: 2700000,
    operationalStatus: 'optimal',
    staffCount: 140,
  },
  {
    id: 'br-fm-3',
    branchName: 'موقع أبراج الواجهة البحرية',
    companyId: 'comp-fm',
    city: 'جدة',
    managerName: 'م. يوسف حلواني',
    monthlyRevenue: 1900000,
    targetRevenue: 2000000,
    operationalStatus: 'optimal',
    staffCount: 110,
  },
  // اللوجستيات
  {
    id: 'br-log-1',
    branchName: 'محطة مستودعات التبريد المركزية بالصناعية الثانية',
    companyId: 'comp-log',
    city: 'الرياض',
    managerName: 'كابتن بدر العلي',
    monthlyRevenue: 2900000,
    targetRevenue: 3000000,
    operationalStatus: 'optimal',
    staffCount: 130,
  },
  {
    id: 'br-log-2',
    branchName: 'مركز الشحن والتخليص بميناء جدة الإسلامي',
    companyId: 'comp-log',
    city: 'جدة',
    managerName: 'أ. فيصل الحازمي',
    monthlyRevenue: 2400000,
    targetRevenue: 2500000,
    operationalStatus: 'optimal',
    staffCount: 110,
  },
  {
    id: 'br-log-3',
    branchName: 'محطة التوزيع اللوجستي بميناء الملك عبدالعزيز',
    companyId: 'comp-log',
    city: 'الدمام',
    managerName: 'أ. نايف السبيعي',
    monthlyRevenue: 1800000,
    targetRevenue: 1900000,
    operationalStatus: 'optimal',
    staffCount: 85,
  },
  // الخدمات المشتركة
  {
    id: 'br-srv-1',
    branchName: 'المقر الرئيسي لمركز الخدمات المشتركة للمجموعة',
    companyId: 'comp-serv',
    city: 'الرياض',
    managerName: 'أ. دينا المنصور',
    monthlyRevenue: 2100000,
    targetRevenue: 2000000,
    operationalStatus: 'optimal',
    staffCount: 120,
  },
  {
    id: 'br-srv-2',
    branchName: 'مركز الدعم التقني والحلول السحابية',
    companyId: 'comp-serv',
    city: 'الخبر',
    managerName: 'م. ماجد العنزي',
    monthlyRevenue: 1200000,
    targetRevenue: 1250000,
    operationalStatus: 'optimal',
    staffCount: 55,
  },
];

export const getConglomerateBranches = (companyId?: string): EconomicBranch[] => {
  if (companyId && companyId !== 'all') {
    return SEED_BRANCHES.filter((b) => b.companyId === companyId);
  }
  return SEED_BRANCHES;
};


