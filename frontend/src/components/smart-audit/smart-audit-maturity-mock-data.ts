import {
  MaturityLevelDefinition,
  MaturityQuestionItem,
  MaturityDomainStats,
} from "./smart-audit-types";

// ==========================================
// 1. THE FIVE INTERNAL MATURITY LEVELS
// مستويات النضج الخمسة كنموذج تقييم داخلي موثق
// ==========================================
export const MATURITY_LEVEL_DEFINITIONS: MaturityLevelDefinition[] = [
  {
    level: 1,
    nameAr: "أولي (Initial)",
    englishName: "Level 1: Initial / Ad-hoc",
    badgeClass: "border-destructive/30 bg-destructive/10 text-destructive",
    description: "ممارسات عفوية غير موثقة تعتمد على الاجتهاد الفردي المنعزل، دون وجود سياسات أو مسارات عمل موحدة.",
  },
  {
    level: 2,
    nameAr: "ناشئ (Emerging)",
    englishName: "Level 2: Emerging",
    badgeClass: "border-warning/30 bg-warning/10 text-warning",
    description: "بداية توثيق السياسات وتطبيق تدريجي لبعض المعايير، مع وجود تفاوت واضح في الممارسة وغياب الأدوات الرقمية.",
  },
  {
    level: 3,
    nameAr: "منظم وموثق (Defined)",
    englishName: "Level 3: Defined & Structured",
    badgeClass: "border-info/30 bg-info/10 text-info",
    description: "منهجية معتمدة وموحدة مطبقة بانتظام متوافقة مع معايير IIA لعام 2024، وأوراق عمل وإجراءات فحص واضحة.",
  },
  {
    level: 4,
    nameAr: "متقدم وقائم على المخاطر (Advanced)",
    englishName: "Level 4: Advanced & Managed",
    badgeClass: "border-primary/30 bg-primary/10 text-primary",
    description: "استخدام مكثف لتحليلات البيانات (CAATs)، خطط سنوية ديناميكية، وقياس دقيق لمؤشرات الأداء ورضا أصحاب المصلحة.",
  },
  {
    level: 5,
    nameAr: "محسّن باستمرار ورائد (Optimized)",
    englishName: "Level 5: Optimized / Continuous Uplift",
    badgeClass: "border-success/30 bg-success/10 text-success",
    description: "رقابة مستمرة مؤتمتة مدعومة بالذكاء الاصطناعي، شريك استراتيجي مستشرف للمخاطر، وتوافق تام مع برامج الجودة EQA.",
  },
];

// ==========================================
// 2. THE 13 MATURITY EVALUATION QUESTIONS
// تغطي كافة المجالات الـ 13 المطلوبة بدقة
// ==========================================
export const INITIAL_MATURITY_QUESTIONS: MaturityQuestionItem[] = [
  // 1. الحوكمة والاستقلالية
  {
    id: "mat-q01",
    domainKey: "governance_indep",
    domainTitle: "١. الحوكمة والاستقلالية",
    questionText: "هل تتمتع المراجعة الداخلية باستقلالية تنظيمية وتبعية وظيفية مباشرة للجنة المراجعة دون أي قيود تنفيذية؟",
    evaluationCriteria: "معيار IIA 2024 رقم 6.1 و 6.2: وجود خط تبعية وظيفي مباشر للجنة المراجعة وإداري للرئيس التنفيذي، مع خلو النشاط من أي ضغوط أو تضارب مصالح.",
    requiredEvidences: [
      "ميثاق المراجعة المعتمد من مجلس الإدارة",
      "الهيكل التنظيمي للمؤسسة الموضح للتبعية المزدوجة",
      "محاضر الجلسات الخاصة المغلقة (In-Camera Sessions) مع لجنة المراجعة",
    ],
    currentScore: 4,
    previousPeriodScore: 2,
    auditorNotes: "تم توثيق التبعية الوظيفية المستقلة للجنة المراجعة وحضور الـ CAE لكافة الاجتماعات مع جلسات مغلقة منتظمة.",
    gapIdentified: "لا توجد فجوة جوهرية حالياً؛ التبعية المزدوجة مفعلة بالكامل.",
    improvementRecommendation: "الاستمرار في التوثيق السنوي لإقرارات عدم التدخل التنفيذي في تقرير الاستقلالية.",
    actionOwner: "رئيس المراجعة التنفيذي (CAE)",
    targetDate: "2026-12-31",
    priority: "Low",
  },

  // 2. الميثاق والصلاحيات
  {
    id: "mat-q02",
    domainKey: "charter_mandate",
    domainTitle: "٢. الميثاق والصلاحيات",
    questionText: "هل يوجد ميثاق معتمد يحدد بوضوح الغرض والسلطة وحق الوصول غير المقيد لكافة السجلات والأنظمة والموظفين؟",
    evaluationCriteria: "معيار IIA رقم 6.1: ميثاق مكتوب يمنح حق الوصول التام لكافة الأصول وقواعد البيانات، ويحدد نطاق الخدمات التأكيدية والاستشارية.",
    requiredEvidences: [
      "وثيقة الميثاق الموقعة من رئيس مجلس الإدارة ورئيس لجنة المراجعة",
      "محضر مجلس الإدارة بالمصادقة السنوية",
      "إجراءات طلب الوصول للسجلات الحساسة والمشفرة",
    ],
    currentScore: 4,
    previousPeriodScore: 3,
    auditorNotes: "الميثاق محدث وفق إصدار معايير 2024 ومتضمن حق الوصول غير المقيد والمصادقة تمت بمحضر المجلس رقم 01/2026.",
    gapIdentified: "يحتاج الميثاق إلى ملحق توضيحي خاص بآلية التعامل مع قواعد البيانات السحابية الحساسة المشتركة مع جهات خارجية.",
    improvementRecommendation: "إضافة ملحق سيبراني ينظم فحص بيئات السحابة والتحقق من التشفير بالتنسيق مع لجنة المراجعة.",
    actionOwner: "أمين سر لجنة المراجعة و CAE",
    targetDate: "2026-06-30",
    priority: "Medium",
  },

  // 3. الكفاءات والموارد
  {
    id: "mat-q03",
    domainKey: "competencies_resources",
    domainTitle: "٣. الكفاءات والموارد",
    questionText: "هل يمتلك فريق المراجعة الكفاءات والشهادات المهنية والموارد الكافية لتغطية خطة المراجعة بكفاءة؟",
    evaluationCriteria: "معيار IIA رقم 3.1 و 7.2: توفر المهارات المتخصصة (CIA, CISA, CFE, CPA) واستيفاء 40 ساعة تعليم مهني مستمر (CPE) سنوياً.",
    requiredEvidences: [
      "السير الذاتية والشهادات المهنية السارية للفريق",
      "سجل ساعات التعليم المهني المستمر (CPE Tracker)",
      "مصفوفة جدارات الفريق وخطة الاستعانة المشتركة (Co-sourcing)",
    ],
    currentScore: 3,
    previousPeriodScore: 2,
    auditorNotes: "رئيس المراجعة يحمل شهادة CIA ومراجع النظم CISA، ولكن ينقص الفريق كفاءات متقدمة في فحص نماذج الذكاء الاصطناعي والحوكمة البيئية ESG.",
    gapIdentified: "نقص مهارات فحص مخاطر النماذج الحسابية وأدوات الذكاء الاصطناعي في دورات الائتمان وسلاسل الإمداد.",
    improvementRecommendation: "تفعيل عقد الاستعانة المشتركة (Co-sourcing) مع بيت خبرة متخصص وتوفير دورات تدريبية متقدمة في AI Audit.",
    actionOwner: "مدير تدريب وتطوير الكفاءات التدقيقية",
    targetDate: "2026-08-15",
    priority: "High",
  },

  // 4. منهجية تقييم المخاطر
  {
    id: "mat-q04",
    domainKey: "risk_methodology",
    domainTitle: "٤. منهجية تقييم المخاطر",
    questionText: "هل تطبق الإدارة منهجية منهجية منتظمة لتقييم المخاطر المتأصلة والضوابط لتحديد الخطر المتبقي وترتيب الأولويات؟",
    evaluationCriteria: "معايير IIA Standard 9.1 و COSO ERM 2017: ربط مجتمع المراجعة بأهداف المنشأة الاستراتيجية واستخدام مصفوفة حرارية معيارية (5x5 Impact x Likelihood).",
    requiredEvidences: [
      "دليل منهجية تقييم المخاطر المعتمد",
      "المصفوفة الحرارية (5x5 Heatmap) لسجل مجتمع المراجعة",
      "سجلات ورش عمل تقييم المخاطر مع الإدارات التنفيذية",
    ],
    currentScore: 4,
    previousPeriodScore: 2,
    auditorNotes: "المصفوفة الحرارية مربوطة إلكترونياً بكون المراجعة ويتم تحديثها دورياً بناءً على مؤشرات المخاطر الحيوية KRI.",
    gapIdentified: "تقييم المخاطر يتم حالياً على أساس سنوي فقط وليس بصورة ربع سنوية ديناميكية ومستمرة.",
    improvementRecommendation: "التحول نحو التقييم الديناميكي المستمر للمخاطر (Continuous Dynamic Risk Assessment) عبر ربط تنبيهات محرك الذكاء الاصطناعي بالمصفوفة.",
    actionOwner: "مسؤول تقييم المخاطر التدقيقية",
    targetDate: "2026-09-30",
    priority: "Medium",
  },

  // 5. التخطيط السنوي
  {
    id: "mat-q05",
    domainKey: "annual_planning",
    domainTitle: "٥. التخطيط السنوي",
    questionText: "هل تُعد الخطة السنوية استناداً لنتائج تقييم المخاطر وساعات الطاقة الاستيعابية، وتعتمد من لجنة المراجعة؟",
    evaluationCriteria: "معيار IIA Standard 9.2: خطة سنوية مرنة تغطي الكيانات الحرجة وتحدد ساعات المراجعة والمخصصات الطارئة للمهام الاستشارية.",
    requiredEvidences: [
      "وثيقة الخطة السنوية المعتمدة لعام 2026",
      "جدول حساب الساعات التدقيقية المتاحة (Audit Capacity Model)",
      "محضر اعتماد الخطة والموازنة من لجنة المراجعة",
    ],
    currentScore: 4,
    previousPeriodScore: 3,
    auditorNotes: "الخطة السنوية تغطي 18 كياناً تشغيلياً مع مخصص طارئ بنسبة 15% للمهام الخاصة والتحقيقات العاجلة.",
    gapIdentified: "عدم وجود آلية موثقة للمراجعة النصف سنوية لمدى كفاية تغطية الخطة عند حدوث تغيرات هيكلية مفاجئة.",
    improvementRecommendation: "إدراج جلسة رسمية لمراجعة تحديثات الخطة في اجتماع الربع الثاني مع لجنة المراجعة.",
    actionOwner: "رئيس المراجعة التنفيذي (CAE)",
    targetDate: "2026-06-15",
    priority: "Low",
  },

  // 6. جودة برامج المراجعة
  {
    id: "mat-q06",
    domainKey: "audit_programs_quality",
    domainTitle: "٦. جودة برامج المراجعة",
    questionText: "هل تتضمن برامج المراجعة أهدافاً واضحة، واختبارات ملاءمة التصميم، وإجراءات فحص الفاعلية التشغيلية وقوائم RCM؟",
    evaluationCriteria: "معايير IIA Standard 13.1 و 13.2: برامج عمل محددة مسبقاً تختبر ضوابط الحماية والكشف، مع مصفوفة المخاطر والضوابط (RCM) لكل دورة.",
    requiredEvidences: [
      "برامج المراجعة الميدانية المعتمدة لدورات المشتريات والمبيعات",
      "مصفوفات RCM المكتملة مع تحديد الضوابط الجوهرية (Key Controls)",
      "أوراق فحص سلامة التصميم (Design Walkthrough Papers)",
    ],
    currentScore: 3,
    previousPeriodScore: 2,
    auditorNotes: "البرامج الحالية تغطي اختبارات الالتزام والفاعلية ولكنها لا توثق بدقة اختبار سلامة التصميم (Design Check) قبل الفحص الميداني.",
    gapIdentified: "القفز المباشر للاختبار الميداني للعينات دون التأكد من أن تصميم الضابط يحمي من الخطر أصلاً في بعض المهام التشغيلية.",
    improvementRecommendation: "إلزام المراجعين بتطبيق منهجية الـ 7 خطوات المعيارية وتوثيق اختبار فحص التصميم كشرط مسبق قبل بدء سحب العينات.",
    actionOwner: "مراجع أول المنهجية والجودة",
    targetDate: "2026-05-30",
    priority: "High",
  },

  // 7. كفاية الأدلة وموثوقيتها
  {
    id: "mat-q07",
    domainKey: "evidence_sufficiency",
    domainTitle: "٧. كفاية الأدلة وموثوقيتها",
    questionText: "هل تعتمد الملاحظات والنتائج على أدلة كافية وموثوقة وموثقة برقم قيد وبصمة رقمية وسلسلة حيازة غير قابلة للتلاعب؟",
    evaluationCriteria: "معيار IIA Standard 10.3 و 10.4: كفاية وموثوقية وملاءمة الأدلة، مع حفظ أوراق العمل وسلسلة الحيازة الإلكترونية المحمية.",
    requiredEvidences: [
      "خزينة الأدلة الرقمية المشفرة (SHA-256 Vault)",
      "سجل توثيق حيازة الأدلة (Chain of Custody Log)",
      "عينات أوراق العمل المتضمنة الإحالات المرجعية (Cross-Referencing)",
    ],
    currentScore: 4,
    previousPeriodScore: 2,
    auditorNotes: "تم تفعيل خزينة الأدلة المشفرة ببصمات SHA-256 وربط كافة المرفقات بأرقام أوراق العمل الإلكترونية.",
    gapIdentified: "بعض الأدلة المستخرجة يدوياً من الفروع الورقية تحتاج لمسح ضوئي عالي الجودة وتوقيع إلكتروني لمطابقة الأصل.",
    improvementRecommendation: "إصدار تعليمات تشغيلية إلزامية بتوثيق شهادات مطابقة الأصل الرقمي لكافة الوثائق الممسوحة ضوئياً.",
    actionOwner: "مسؤول التوثيق والأدلة الرقمية",
    targetDate: "2026-07-15",
    priority: "Low",
  },

  // 8. إعداد التقارير
  {
    id: "mat-q08",
    domainKey: "reporting_excellence",
    domainTitle: "٨. إعداد التقارير",
    questionText: "هل تُصاغ الملاحظات وفق المعيار الخماسي الإلزامي (5 C's) بدقة، مع تقييم متوازن وإبراز الإشادة بالضوابط الفعالة؟",
    evaluationCriteria: "معيار IIA Standard 14.1 و 14.2: صياغة الملاحظات بالمعيار الخماسي (المعيار، الواقع، السبب الجذري، الأثر، التوصية)، مع تقارير تنفيذية موجزة.",
    requiredEvidences: [
      "نماذج تقارير المراجعة الميدانية المعتمدة",
      "منشئ الملاحظات الخماسي (5 C's Finding Builder)",
      "تقارير الإنجاز الربع سنوية المرفوعة للجنة المراجعة",
    ],
    currentScore: 4,
    previousPeriodScore: 2,
    auditorNotes: "كافة الملاحظات الحالية تتضمن الأسباب الجذرية العميقة بدلاً من اللوم الشخصي، مع قياس الأثر المالي المقدر.",
    gapIdentified: "عدم إدراج ملخص تنفيذي بياني بصري (Visual Dashboard) في الصفحة الأولى لتقارير المهام الميدانية لتسهيل القراءة السريعة للإدارة العليا.",
    improvementRecommendation: "تضمين كارت ملخص بصري ورسم بياني لنتائج الضوابط في مستهل كل تقرير مراجعة.",
    actionOwner: "CAE وفريق إعداد التقارير",
    targetDate: "2026-05-15",
    priority: "Medium",
  },

  // 9. متابعة التوصيات
  {
    id: "mat-q09",
    domainKey: "remediation_followup",
    domainTitle: "٩. متابعة التوصيات",
    questionText: "هل يمتلك النظام مسار عمل موحد لمتابعة خطط المعالجة، ويشترط التحقق الميداني المستقل قبل إغلاق أي ملاحظة؟",
    evaluationCriteria: "معيار IIA Standard 15.1: نظام إلكتروني لمتابعة التوصيات، تقارير تصعيد للتأخيرات (>60 يوماً)، وحصرية الإغلاق للمراجع المستقل (Verify & Close).",
    requiredEvidences: [
      "سجل متابعة التوصيات الإلكتروني (Remediation Tracker)",
      "تقارير أعمار الملاحظات المفتوحة والمتأخرة (Aging Reports)",
      "أوراق فحص واختبار أدلة الإغلاق الموقعة من المراجع",
    ],
    currentScore: 4,
    previousPeriodScore: 2,
    auditorNotes: "النظام يمنع الإدارة التنفيذية من إغلاق الملاحظات بنفسها، ويشترط فحص الأدلة وتوثيق ملاحظات التحقق الميداني.",
    gapIdentified: "تأخر بعض الإدارات في تحديث تواريخ الإنجاز المتوقعة عند تعثر خطط المعالجة المعقدة.",
    improvementRecommendation: "تفعيل إشعارات التنبيه الآلية قبل 15 يوماً من حلول تاريخ الاستحقاق، وفرض مراجعة لجنة المراجعة للتمديدات المتكررة.",
    actionOwner: "مسؤول متابعة التوصيات الرقابية",
    targetDate: "2026-06-30",
    priority: "High",
  },

  // 10. أنظمة المعلومات وتحليل البيانات
  {
    id: "mat-q10",
    domainKey: "it_data_analytics",
    domainTitle: "١٠. أنظمة المعلومات وتحليل البيانات",
    questionText: "هل تستخدم الإدارة أدوات تحليل البيانات الشاملة (CAATs)، وقواعد الرقابة المستمرة، وفحص مؤشرات الاحتيال كقانون بنفورد؟",
    evaluationCriteria: "معايير IIA لعام 2024: فحص مجتمعات البيانات بنسبة 100% بدلاً من العينات العشوائية الضيقة، ومراقبة العمليات الحساسة آلياً.",
    requiredEvidences: [
      "محرك الذكاء الاصطناعي لكشف مؤشرات الاحتيال (AI Fraud Engine)",
      "نتائج اختبار قانون بنفورد (Benford's Law Analysis) لفواتير المشتريات",
      "قواعد الرقابة المستمرة المفعلة على القيود خارج الدوام وتجزئة أوامر الشراء",
    ],
    currentScore: 4,
    previousPeriodScore: 1,
    auditorNotes: "تم تفعيل محرك كشف الاحتيال الآلي واختبار التوزيع التكراري لبنفورد وفحص الصفقات المشبوهة بنجاح.",
    gapIdentified: "الربط الآلي المباشر (API) مع قواعد بيانات ERP الحية لا يزال يحتاج استكمال صلاحيات القراءة الآنية اللحظية.",
    improvementRecommendation: "إتمام الربط التلقائي المجدول عبر واجهات API مع نظام أوراكل المالي لسحب البيانات اليومية بدون تدخل يدوي.",
    actionOwner: "مراجع أول أمن المعلومات والبيانات",
    targetDate: "2026-10-31",
    priority: "High",
  },

  // 11. إدارة الجودة
  {
    id: "mat-q11",
    domainKey: "quality_assurance",
    domainTitle: "١١. إدارة الجودة (QAIP)",
    questionText: "هل تطبق الإدارة برنامجاً معتمداً لتوكيد وتحسين الجودة (QAIP) يشمل التقييمات الذاتية الدورية والجاهزية للتقييم الخارجي المستقل (EQA)؟",
    evaluationCriteria: "معايير IIA رقم 8.3 و 8.4: مراجعة مستمرة لجودة أوراق العمل، تقييم ذاتي سنوي معتمد، وخطة للتقييم الخارجي كل 5 سنوات كحد أقصى.",
    requiredEvidences: [
      "دليل برنامج توكيد وتحسين الجودة (QAIP Manual)",
      "سجل تقييم أوراق العمل بعد المهام (Engagement Quality Reviews)",
      "تقرير التقييم الذاتي السنوي المرفوع للجنة المراجعة لعام 2026",
    ],
    currentScore: 3,
    previousPeriodScore: 2,
    auditorNotes: "يتم فحص أوراق العمل واعتمادها من المشرفين، ولكن لم يتم بعد التعاقد مع مقيم خارجي مستقل لإجراء فحص EQA.",
    gapIdentified: "اقتراب نهاية المهلة المحددة للتقييم الخارجي المستقل (EQA) دون تحديد الجدول الزمني للتعاقد.",
    improvementRecommendation: "إعداد كراسة الشروط والمواصفات (RFP) لاستقطاب بيت خبرة مستقل معتمد من IIA لإجراء الفحص الخارجي EQA.",
    actionOwner: "CAE ومسؤول الجودة",
    targetDate: "2026-11-30",
    priority: "Critical",
  },

  // 12. العلاقة مع لجنة المراجعة
  {
    id: "mat-q12",
    domainKey: "audit_comm_relations",
    domainTitle: "١٢. العلاقة مع لجنة المراجعة",
    questionText: "هل توجد علاقة تواصل شفافة واجتماعات ربع سنوية منتظمة، وجلسات مغلقة بدون الإدارة التنفيذية لضمان الاستقلالية التامة؟",
    evaluationCriteria: "لوائح هيئة السوق المالية CMA المادة 55 ومعيار IIA 6.2: إحاطة اللجنة بكافة الملاحظات الجوهرية وعقد جلسات خاصة مستقلة بانتظام.",
    requiredEvidences: [
      "حزمة تقارير لجنة المراجعة الربع سنوية (Audit Committee Pack)",
      "محاضر الجلسات الخاصة المغلقة (In-Camera Minutes)",
      "سجل متابعة قرارات وتوجيهات لجنة المراجعة",
    ],
    currentScore: 5,
    previousPeriodScore: 3,
    auditorNotes: "العلاقة مع لجنة المراجعة ممتازة؛ اللجنة تقدم دعماً استراتيجياً كاملاً للإدارة وتعقد جلسات مغلقة في نهاية كل اجتماع دوري.",
    gapIdentified: "لا توجد فجوة جوهرية؛ العلاقة في أعلى مستويات النضج المؤسسي.",
    improvementRecommendation: "المحافظة على جودة التقارير التنفيذية وإبراز المخاطر الناشئة والتغيرات التنظيمية في كل ربع سنة.",
    actionOwner: "رئيس المراجعة التنفيذي (CAE)",
    targetDate: "2026-12-31",
    priority: "Low",
  },

  // 13. إدارة المعرفة والتوثيق
  {
    id: "mat-q13",
    domainKey: "knowledge_documentation",
    domainTitle: "١٣. إدارة المعرفة والتوثيق",
    questionText: "هل تمتلك الإدارة مركزاً موحداً للمعرفة يضم مكتبة السياسات، وأدلة RCM المرجعية، ونماذج العمل، وسجل الدروس المستفادة؟",
    evaluationCriteria: "الممارسات المهنية الرائدة IPPF: توثيق المعرفة المؤسسية للحد من الاعتماد على الأفراد وتسهيل تأهيل المراجعين الجدد وسرعة إنجاز المهام.",
    requiredEvidences: [
      "منصة المعرفة المؤسسية للمراجعة (Audit Knowledge Hub)",
      "مكتبة مصفوفات المخاطر والضوابط المرجعية (Standard RCM Library)",
      "سجل الدروس المستفادة من المهام المنتهية (Lessons Learned Repository)",
    ],
    currentScore: 3,
    previousPeriodScore: 1,
    auditorNotes: "تم بناء مكتبة قوالب موحدة، ولكن لا يزال توثيق الدروس المستفادة بعد إغلاق كل مهمة تدقيق يحتاج إلى انتظام وتفعيل إلزامي.",
    gapIdentified: "عدم وجود جلسة ختامية دورية (Post-Mortem Review) لتوثيق الصعوبات والدروس المستفادة بعد صدور التقرير النهائي للمهمة.",
    improvementRecommendation: "إلزام كل رئيس فريق بإعداد ورقة عمل «الدروس المستفادة وتحديث المعرفة» كشرط أساسي لأرشفة ملف المهمة.",
    actionOwner: "مسؤول إدارة المعرفة والمنهجية",
    targetDate: "2026-07-31",
    priority: "Medium",
  },
];

// ==========================================
// 3. STATS GENERATOR HELPER
// حساب المتوسطات والفجوات الإجمالية والفرعية
// ==========================================
export function calculateDomainStats(questions: MaturityQuestionItem[]): MaturityDomainStats[] {
  const domainMap: Record<string, { currentSum: number; prevSum: number; count: number; gaps: number; title: string }> = {};

  questions.forEach((q) => {
    if (!domainMap[q.domainKey]) {
      domainMap[q.domainKey] = {
        currentSum: 0,
        prevSum: 0,
        count: 0,
        gaps: 0,
        title: q.domainTitle,
      };
    }
    domainMap[q.domainKey].currentSum += q.currentScore;
    domainMap[q.domainKey].prevSum += q.previousPeriodScore;
    domainMap[q.domainKey].count += 1;
    if (q.currentScore < 4) {
      domainMap[q.domainKey].gaps += 1;
    }
  });

  return Object.keys(domainMap).map((key) => {
    const item = domainMap[key];
    const currentAvg = Math.round((item.currentSum / item.count) * 10) / 10;
    const prevAvg = Math.round((item.prevSum / item.count) * 10) / 10;
    return {
      domainKey: key,
      domainTitle: item.title,
      iconName: "Shield",
      currentAverage: currentAvg,
      previousAverage: prevAvg,
      targetAverage: 4.5,
      gapsCount: item.gaps,
    };
  });
}
