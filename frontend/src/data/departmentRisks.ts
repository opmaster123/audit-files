import { 
  ShoppingCart, 
  TrendingUp, 
  Warehouse, 
  Landmark, 
  Users, 
  Building2,
  AlertCircle,
  ShieldAlert,
  ShieldCheck,
  Zap,
  Activity,
  Target
} from "lucide-react";

export type Severity = "critical" | "high" | "medium" | "low";
export type Probability = "عالية" | "متوسطة" | "منخفضة";

export interface RiskAnalysis {
  id: string;
  title: string;
  priority: Severity;
  probability: Probability;
  financialImpact: string;
  redFlags: string[];
}

export interface FraudCase {
  id: string;
  type: string;
  example: string;
  detection: string;
  prevention: string;
}

export interface InternalControl {
  id: string;
  weakness: string;
  recommendation: string;
  sod: string; // Segregation of Duties
  auditAction: string;
}

export interface RemediationPlan {
  id: string;
  immediate: string;
  strategic: string;
  owner: string;
  timeline: string;
  kpi: string;
}

export interface Department {
  id: string;
  name: string;
  icon: any;
  criticalCount: number;
  fraudCount: number;
  overallRisk: "عالي" | "متوسط" | "منخفض";
  changePercent: string;
  analysis: RiskAnalysis[];
  frauds: FraudCase[];
  controls: InternalControl[];
  plans: RemediationPlan[];
}

export const departments: Department[] = [
  {
    id: "procurement",
    name: "إدارة المشتريات",
    icon: ShoppingCart,
    criticalCount: 2,
    fraudCount: 5,
    overallRisk: "عالي",
    changePercent: "+12%",
    analysis: [
      { id: "p1", title: "مخاطر الامتثال التنظيمي وانتهاك القوانين واللوائح", priority: "critical", probability: "عالية", financialImpact: "عالي", redFlags: ["تجاوز الصلاحيات المالية", "تجزئة أوامر الشراء"] },
      { id: "p2", title: "الاحتيال في الشراء (اختيار الموردين، التلاعب في الأسعار)", priority: "critical", probability: "متوسطة", financialImpact: "عالي جداً", redFlags: ["ترسية متكررة على مورد واحد", "أسعار أعلى من متوسط السوق"] },
      { id: "p3", title: "عمليات الشراء المعقدة والوثائق المفقودة", priority: "high", probability: "عالية", financialImpact: "متوسط", redFlags: ["نقص في أرشفة العروض", "عدم اكتمال محاضر الفحص"] },
      { id: "p4", title: "الدفعات الكبيرة غير العادية للموردين", priority: "high", probability: "متوسطة", financialImpact: "عالي", redFlags: ["دفعات مقدمة بنسبة 100%", "تحويلات لحسابات شخصية"] },
      { id: "p5", title: "تضارب المصالح والرشاوى", priority: "medium", probability: "منخفضة", financialImpact: "عالي", redFlags: ["علاقة قرابة بين الموظف والمورد", "هدايا غير مبررة"] },
      { id: "p6", title: "التلاعب في العطاءات واختيار الموردين", priority: "medium", probability: "متوسطة", financialImpact: "عالي", redFlags: ["استبعاد موردين بدون سبب فني", "فتح المظاريف بشكل غير رسمي"] },
    ],
    frauds: [
      { id: "pf1", type: "Bid Rigging (التلاعب بالعطاءات)", example: "اتفاق الموردين على رفع السعر بالتناوب", detection: "تحليل عروض الأسعار التاريخية", prevention: "توسيع قاعدة الموردين والمنافسة المفتوحة" },
      { id: "pf2", type: "Vendor Selection Fraud", example: "إنشاء شركات وهمية تابعة لموظفي المشتريات", detection: "فحص سجلات السجل التجاري للموردين", prevention: "نظام تأهيل الموردين المستقل" },
    ],
    controls: [
      { id: "pc1", weakness: "ضعف فصل مهام الشراء عن الاستلام", recommendation: "تعيين فريق استلام مستقل", sod: "موظف الشراء لا يحق له توقيع محضر الفحص", auditAction: "جرد مفاجئ للمواد المستلمة" }
    ],
    plans: [
      { id: "pp1", immediate: "وقف التعامل مع الموردين المشتبه بهم فوراً", strategic: "تطبيق نظام المشتريات الإلكتروني الموحد", owner: "مدير المشتريات", timeline: "3 أشهر", kpi: "نسبة الامتثال للائحة الشراء 100%" }
    ]
  },
  {
    id: "sales",
    name: "إدارة المبيعات",
    icon: TrendingUp,
    criticalCount: 2,
    fraudCount: 5,
    overallRisk: "عالي",
    changePercent: "+5%",
    analysis: [
      { id: "s1", title: "غش المستهلكين والتلاعب في الفواتير", priority: "critical", probability: "عالية", financialImpact: "عالي", redFlags: ["تعديلات يدوية على الفواتير", "شكاوى من عدم تطابق الجودة"] },
      { id: "s2", title: "سرقة الهوية والبيانات الخاصة بالعملاء", priority: "critical", probability: "منخفضة", financialImpact: "عالي جداً (قانوني)", redFlags: ["دخول غير مصرح لسجل العملاء", "تسريب بيانات بطاقات الائتمان"] },
      { id: "s3", title: "المبيعات الوهمية أو المزورة", priority: "high", probability: "متوسطة", financialImpact: "عالي", redFlags: ["ارتفاع مفاجئ في المبيعات نهاية الربع", "مرتجعات ضخمة بداية الشهر التالي"] },
      { id: "s4", title: "التلاعب في خصومات المبيعات", priority: "medium", probability: "عالية", financialImpact: "متوسط", redFlags: ["منح خصومات لعملاء محددين بدون موافقة", "تجاوز سقف الخصم المسموح"] },
      { id: "s5", title: "سرقة الإيرادات وعدم التسجيل (Skimming)", priority: "medium", probability: "متوسطة", financialImpact: "متوسط", redFlags: ["فجوة بين المخزون المنصرف والمبيعات المسجلة", "نقص في النقدية الموردة للبنك"] },
    ],
    frauds: [
      { id: "sf1", type: "Ghost Sales (مبيعات وهمية)", example: "تسجيل مبيعات لتحقيق التارجت ثم إلغاؤها", detection: "متابعة المرتجعات والإلغاءات", prevention: "ربط العمولات بالتحصيل وليس التسجيل" },
      { id: "sf2", type: "Invoice Padding", example: "إضافة بنود غير موجودة في الفاتورة للعملاء الأقل مراقبة", detection: "مطابقة الفواتير مع محاضر الاستلام من العملاء", prevention: "تفعيل التوقيع الإلكتروني للعميل" }
    ],
    controls: [
      { id: "sc1", weakness: "إمكانية تعديل الأسعار من قبل البائعين", recommendation: "تجميد قائمة الأسعار في النظام", sod: "البائع لا يملك صلاحية تعديل السعر النهائي", auditAction: "تحليل هوامش الربح لكل عملية بيع" }
    ],
    plans: [
      { id: "sp1", immediate: "مراجعة عشوائية للفواتير الملغاة", strategic: "تكامل نظام CRM مع المحاسبة", owner: "مدير المبيعات", timeline: "6 أشهر", kpi: "انخفاض المرتجعات بنسبة 20%" }
    ]
  },
  {
    id: "warehouse",
    name: "إدارة المخازن",
    icon: Warehouse,
    criticalCount: 1,
    fraudCount: 5,
    overallRisk: "متوسط",
    changePercent: "-2%",
    analysis: [
      { id: "w1", title: "السرقة المنظمة والفقدان", priority: "critical", probability: "متوسطة", financialImpact: "عالي", redFlags: ["فروقات كبيرة في الجرد", "نقص مواد عالية القيمة"] },
      { id: "w2", title: "التلف والتقادم بسبب سوء التخزين", priority: "high", probability: "عالية", financialImpact: "متوسط", redFlags: ["بضاعة راكدة لفترات طويلة", "تجاوز السعة الاستيعابية"] },
      { id: "w3", title: "التكدس الزائد أو نقص المخزون", priority: "medium", probability: "عالية", financialImpact: "متوسط", redFlags: ["طلب مواد متوفرة بكثرة", "توقف الإنتاج لنقص قطع غيار"] },
      { id: "w4", title: "ظروف التخزين غير المناسبة (رطوبة، حرارة)", priority: "medium", probability: "متوسطة", financialImpact: "متوسط", redFlags: ["أعطال في أجهزة التكييف", "تلف المواد الكيميائية"] },
      { id: "w5", title: "سرقة المتاجر (Shoplifting)", priority: "low", probability: "عالية", financialImpact: "منخفض", redFlags: ["فقدان أصناف صغيرة وسهلة الحمل", "تلاعب في عدادات الزوار"] },
      { id: "w6", title: "التلاعب في جرد المخزون", priority: "medium", probability: "منخفضة", financialImpact: "متوسط", redFlags: ["عدم السماح للمدققين بالمشاركة في الجرد", "تغيير بطاقات الجرد يدوياً"] },
    ],
    frauds: [
      { id: "wf1", type: "Inventory Skimming", example: "إخراج بضاعة دون تسجيلها في نظام الصرف", detection: "كاميرات المراقبة ومقارنة الرصيد الدفتري بالفعلي", prevention: "نظام البوابات الذكية وتتبع الباركود" },
      { id: "wf2", type: "Scrap Sales Fraud", example: "بيع بضاعة صالحة على أنها بضاعة تالفة (سكراب)", detection: "تقييم فني مستقل للبضاعة التالفة قبل البيع", prevention: "لجنة بيع مستقلة عن المستودعات" }
    ],
    controls: [
      { id: "wc1", weakness: "ضعف الرقابة على بوابات المستودعات", recommendation: "تركيب نظام تتبع RFID", sod: "أمين المستودع ليس هو مسؤول الجرد", auditAction: "جرد عشوائي أسبوعي" }
    ],
    plans: [
      { id: "wp1", immediate: "إجراء جرد شامل لجميع الأصناف الراكدة", strategic: "أتمتة المخازن بنظام WMS", owner: "مدير المخازن", timeline: "4 أشهر", kpi: "دقة المخزون 99.5%" }
    ]
  },
  {
    id: "treasury",
    name: "إدارة الخزانة والبنوك",
    icon: Landmark,
    criticalCount: 2,
    fraudCount: 5,
    overallRisk: "عالي",
    changePercent: "+8%",
    analysis: [
      { id: "t1", title: "مخاطر أسعار الفائدة والتقلبات", priority: "critical", probability: "عالية", financialImpact: "عالي", redFlags: ["عدم التحوط ضد تقلبات السوق", "خسائر غير مبررة في المحفظة الاستثمارية"] },
      { id: "t2", title: "مخاطر السيولة النقدية", priority: "critical", probability: "متوسطة", financialImpact: "كارثي", redFlags: ["عدم القدرة على سداد الالتزامات", "تجاوز السحب على المكشوف"] },
      { id: "t3", title: "الاحتيال في التحويلات البنكية", priority: "high", probability: "منخفضة", financialImpact: "عالي جداً", redFlags: ["تحويلات لحسابات خارجية غير معروفة", "تعديل بيانات الموردين البنكية"] },
      { id: "t4", title: "التلاعب في كشوف الحسابات", priority: "high", probability: "متوسطة", financialImpact: "متوسط", redFlags: ["تأخر المطابقات البنكية", "وجود بنود معلقة لفترات طويلة"] },
      { id: "t5", title: "سرقة الأموال النقدية", priority: "medium", probability: "منخفضة", financialImpact: "متوسط", redFlags: ["نقص في عجز الصندوق", "عدم جرد الخزينة بشكل مفاجئ"] },
      { id: "t6", title: "المخاطر المتعلقة بأذون الخزانة", priority: "medium", probability: "متوسطة", financialImpact: "متوسط", redFlags: ["الاستثمار في أدوات عالية المخاطر بدون تفويض", "عدم تنويع المحفظة الاستثمارية"] },
    ],
    frauds: [
      { id: "tf1", type: "Wire Transfer Fraud", example: "اختراق بريد المدير لطلب تحويل عاجل", detection: "التأكد الصوتي والمرئي للتحويلات الكبيرة", prevention: "تفعيل التوقيع الإلكتروني الثنائي" },
      { id: "tf2", type: "Check Kiting", example: "إيداع شيكات بدون رصيد لتغطية عجز مؤقت", detection: "متابعة الشيكات المرتجعة بانتظام", prevention: "سياسة صارمة لقبول الشيكات" }
    ],
    controls: [
      { id: "tc1", weakness: "تأخر المطابقات البنكية", recommendation: "مطابقة يومية آلية", sod: "من ينشئ التحويل لا يحق له اعتماده", auditAction: "مراجعة عينات من كشوف الحسابات" }
    ],
    plans: [
      { id: "tp1", immediate: "تغيير كافة كلمات السر للنظم البنكية", strategic: "تفعيل نظام Treasury Management System", owner: "المدير المالي", timeline: "2 شهر", kpi: "مطابقة بنكية بنسبة 100%" }
    ]
  },
  {
    id: "payroll",
    name: "إدارة الأجور والمرتبات",
    icon: Users,
    criticalCount: 2,
    fraudCount: 5,
    overallRisk: "عالي",
    changePercent: "+3%",
    analysis: [
      { id: "pay1", title: "الموظفين الوهميين (Ghost employees)", priority: "critical", probability: "متوسطة", financialImpact: "متوسط", redFlags: ["أسماء موظفين لا يحضرون", "تشابه أرقام الحسابات البنكية"] },
      { id: "pay2", title: "تزوير ساعات العمل والإضافي", priority: "high", probability: "عالية", financialImpact: "منخفض", redFlags: ["إضافي غير مبرر بانتظام", "غياب سجلات البصمة"] },
      { id: "pay3", title: "الاحتيال في العمولات", priority: "high", probability: "عالية", financialImpact: "متوسط", redFlags: ["صرف عمولات لمبيعات تم إلغاؤها", "احتساب عمولة أعلى من النسبة المقررة"] },
      { id: "pay4", title: "التلاعب في بيانات الموظفين", priority: "medium", probability: "متوسطة", financialImpact: "متوسط", redFlags: ["تعديل الرواتب الأساسية بدون قرار إداري", "تغيير الدرجات الوظيفية يدوياً"] },
      { id: "pay5", title: "دفع مبالغ غير مستحقة (بدلات، مكافآت)", priority: "medium", probability: "عالية", financialImpact: "متوسط", redFlags: ["تكرار صرف البدلات في نفس الشهر", "صرف مكافآت لموظفين دون تقييم أداء"] },
      { id: "pay6", title: "سرقة بيانات الرواتب", priority: "medium", probability: "منخفضة", financialImpact: "عالي (قانوني)", redFlags: ["محاولات دخول غير مصرح لقاعدة البيانات", "إرسال كشوف الرواتب لجهات خارجية"] },
    ],
    frauds: [
      { id: "payf1", type: "Payroll Padding", example: "إبقاء موظف مستقيل في النظام وصرف راتبه", detection: "ربط نظام البصمة بنظام الرواتب", prevention: "تدقيق دوري لملفات الموظفين الفعليين" },
      { id: "payf2", type: "Commission Overstatement", example: "الاتفاق مع البائعين على رفع العمولات مقابل نسبة", detection: "تحليل مقارن للعمولات مع المبيعات المحققة", prevention: "احتساب آلي للعمولات من النظام" }
    ],
    controls: [
      { id: "payc1", weakness: "صلاحيات واسعة لمدخل البيانات", recommendation: "فصل الإدخال عن المراجعة عن الصرف", sod: "موظف HR لا يصرف الرواتب", auditAction: "مطابقة كشف البنك مع مسير الرواتب" }
    ],
    plans: [
      { id: "payp1", immediate: "جرد ميداني للموظفين في مواقع العمل", strategic: "التحول لخدمات الرواتب الذكية Self-Service", owner: "مدير الموارد البشرية", timeline: "5 أشهر", kpi: "نسبة الخطأ في الرواتب 0%" }
    ]
  },
  {
    id: "assets",
    name: "إدارة الأصول الثابتة",
    icon: Building2,
    criticalCount: 1,
    fraudCount: 5,
    overallRisk: "متوسط",
    changePercent: "+1%",
    analysis: [
      { id: "a1", title: "الأخطاء المحاسبية في التسجيل", priority: "medium", probability: "متوسطة", financialImpact: "متوسط", redFlags: ["عدم تسجيل أصول تم شراؤها", "تسجيل مصاريف صيانة كأصول"] },
      { id: "a2", title: "الفقدان أو السرقة للأصول", priority: "critical", probability: "متوسطة", financialImpact: "عالي", redFlags: ["اختفاء أصول من مكاتب الموظفين", "عدم وجود سجل عهده"] },
      { id: "a3", title: "عدم الدقة في حساب الإهلاكات", priority: "high", probability: "عالية", financialImpact: "متوسط", redFlags: ["أصول مهلكة دفترياً وهي تعمل", "أخطاء في التقديرات المحاسبية"] },
      { id: "a4", title: "سوء استخدام الأصول", priority: "medium", probability: "عالية", financialImpact: "منخفض", redFlags: ["استخدام سيارات الشركة لأغراض خاصة", "تلف أصول بسبب سوء الاستعمال"] },
      { id: "a5", title: "عدم تحديث سجلات الأصول", priority: "medium", probability: "عالية", financialImpact: "متوسط", redFlags: ["أصول موجودة في مواقع مختلفة عن المسجل", "عدم تحديث الحالة الفنية"] },
      { id: "a6", title: "التصرف غير المصرح به في الأصول", priority: "high", probability: "منخفضة", financialImpact: "عالي", redFlags: ["بيع أصول بدون لجنة تثمين", "التخلص من أصول صالحة كخردة"] },
    ],
    frauds: [
      { id: "af1", type: "Asset Misappropriation", example: "بيع أصول كخردة وهي صالحة للاستخدام", detection: "تقارير تقييم فني مستقلة", prevention: "ترميز الأصول بنظام RFID" },
      { id: "af2", type: "Phantom Assets", example: "إبقاء أصول مسروقة في الدفاتر لتغطية العجز", detection: "الجرد الفعلي الكامل للأصول", prevention: "ربط الجرد المالي بالجرد الفني" }
    ],
    controls: [
      { id: "ac1", weakness: "غياب الجرد الدوري للأصول", recommendation: "جرد سنوي مفاجئ", sod: "من يسجل الأصول ليس من يحافظ عليها", auditAction: "تحقق فعلي من وجود الأصول" }
    ],
    plans: [
      { id: "ap1", immediate: "تحديث سجل الأصول بالكامل", strategic: "ربط الأصول بنظام تتبع الأقمار الصناعية للمعدات", owner: "مدير العمليات", timeline: "12 شهر", kpi: "نسبة الفقد في الأصول < 0.1%" }
    ]
  }
];
