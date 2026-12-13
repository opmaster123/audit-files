// Saudi Governance Maturity Index (SGMI) - Master Dataset & Framework
// المؤشر السعودي لنضج الحوكمة - مرآة وطنية تقيس من الامتثال إلى الأثر

export type SGMISector = "government" | "corporate" | "non_profit";

export type SGMIMaturityLevel = "existence" | "implementation" | "effectiveness" | "impact";

export interface SGMIDimensionIndicator {
  id: string;
  code: string;
  title: string;
  question: string;
  philosophy: string; // سؤال الأثر الحقيقي
  saudiContextRef: string; // المرجع النظامي السعودي
  levels: {
    level: SGMIMaturityLevel;
    label: string;
    percentage: number;
    description: string;
    evidenceRequired: string;
    redFlag: string;
  }[];
}

export interface SGMIDimension {
  id: string;
  number: number;
  title: string;
  enTitle: string;
  iconName: string;
  color: string;
  description: string;
  coreQuestion: string;
  defaultWeights: Record<SGMISector, number>; // Weights per sector totaling 100%
  indicators: SGMIDimensionIndicator[];
}

export interface SGMIWorkingGroupMember {
  id: string;
  name: string;
  role: string;
  entity: string;
  expertise: string;
  avatar: string;
  status: "active_reviewer" | "methodology_lead" | "data_auditor";
}

export interface SGMISectorBenchmark {
  sector: SGMISector;
  sectorName: string;
  sampleSize: number;
  averageScore: number;
  dimensionScores: Record<string, number>;
  trendPercentage: number;
  topStrengths: string[];
  criticalGaps: string[];
}

// 7 CORE DIMENSIONS OF THE SAUDI GOVERNANCE MATURITY INDEX (SGMI)
export const SGMI_DIMENSIONS: SGMIDimension[] = [
  {
    id: "dim-board-leadership",
    number: 1,
    title: "فاعلية المجالس والقيادة",
    enTitle: "Board & Leadership Effectiveness",
    iconName: "Crown",
    color: "purple",
    description: "قياس كفاءة تشكيل المجلس، استقلالية الأعضاء، التنوع المهني، وضوح التوجيه الاستراتيجي، وثقافة القيادة العليا الأخلاقية.",
    coreQuestion: "هل تصل المعلومة الصحيحة في الوقت الصحيح لغرفة القرار؟ وهل يقود المجلس التحول الاستراتيجي بوعي ومسؤولية؟",
    defaultWeights: {
      government: 20,
      corporate: 20,
      non_profit: 20
    },
    indicators: [
      {
        id: "ind-bld-1",
        code: "BLD-01",
        title: "تدفق المعلومات وحزم قرارات المجلس",
        question: "كيف تصل المعلومات الاستراتيجية والبيانات المالية والتشغيلية إلى أعضاء المجلس قبل الجلسات؟",
        philosophy: "هل يحصل الأعضاء على بيانات استباقية كافية تتيح الفحص والتمحيص، أم مجرد عروض ترويجية من الإدارة التنفيذية؟",
        saudiContextRef: "المادة 33 من لائحة حوكمة الشركات (CMA) ودليل حوكمة الأجهزة الحكومية",
        levels: [
          {
            level: "existence",
            label: "1. الوجود (Existence) - 25%",
            percentage: 25,
            description: "وجود جدول أعمال موزع وإرسال الملفات قبل الاجتماع بيوم واحد أو أثناء الجلسة دون آلية موحدة.",
            evidenceRequired: "دعوات الاجتماعات السابقة وجداول الأعمال.",
            redFlag: "استلام الأعضاء للملفات الضخمة في نفس يوم الجلسة مما يمنع دراستها."
          },
          {
            level: "implementation",
            label: "2. التطبيق (Implementation) - 50%",
            percentage: 50,
            description: "إرسال حزم المجلس (Board Packs) بصيغة رقمية قبل موعد الاجتماع بـ 7 أيام عمل على الأقل وفق الميثاق.",
            evidenceRequired: "سجل تواريخ إرسال حزم المجلس عبر المنصة الرقمية المعتمدة.",
            redFlag: "إرسال بيانات مفرطة التفاصيل (Data Dump) لإغراق الأعضاء وتشتيت تركيزهم."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية (Effectiveness) - 75%",
            percentage: 75,
            description: "تتضمن الحزم ملخصات تنفيذية تركز على القرارات المطلوبة، تحليل البدائل، المخاطر المرتبطة، وتوقعات الأثر.",
            evidenceRequired: "نماذج مذكرات العرض التنفيذية (Executive Decision Memos) المتضمنة دراسات البدائل.",
            redFlag: "غياب التحليل النقدي واقتصار المذكرات على خيار واحد مقترح دون بدائل."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام (Impact) - 100%",
            percentage: 100,
            description: "يُظهر سجل المداولات أن جودة وتوقيت المعلومات أتاح للأعضاء تصويب مسارات استراتيجية، طلب سيناريوهات بديلة، وتحسين القرارات المتخذة.",
            evidenceRequired: "محاضر جلسات تثبت طلب دراسات إضافية وتعديل قرارات استراتيجية بناءً على الفحص العميق.",
            redFlag: "الموافقة التلقائية على 100% من مقترحات الإدارة التنفيذية دون أي تعديل أو استفسار عميق."
          }
        ]
      },
      {
        id: "ind-bld-2",
        code: "BLD-02",
        title: "تقييم أداء المجلس واستقلالية الرأي",
        question: "كيف يُقاس أداء المجلس ولجانه، وما مدى فاعلية الأعضاء المستقلين في النقاش؟",
        philosophy: "هل يوجد تقييم مستقل يحدد فجوات المهارات، وهل يُسمح للرأي المستقل بالتأثير على مسار المنظمة؟",
        saudiContextRef: "المادة 37 و 41 من لائحة حوكمة الشركات ونظام الشركات الجديد 1443هـ",
        levels: [
          {
            level: "existence",
            label: "1. الوجود - 25%",
            percentage: 25,
            description: "وجود نص في ميثاق المجلس ينص على إجراء تقييم سنوي للأداء دون تطبيق فعلي منتظم.",
            evidenceRequired: "نص ميثاق المجلس واللائحة الداخلية.",
            redFlag: "مرور 3 سنوات دون إجراء أي تقييم لأداء المجلس أو اللجان."
          },
          {
            level: "implementation",
            label: "2. التطبيق - 50%",
            percentage: 50,
            description: "إجراء تقييم ذاتي سنوي بنماذج استبيان داخلية وتوثيق النتائج في تقرير الحوكمة السنوي.",
            evidenceRequired: "نماذج الاستبيانات المكتملة وتقرير الحوكمة السنوي.",
            redFlag: "استيفاء نماذج التقييم شكلياً بدرجات كاملة لجميع الأعضاء دون تمييز."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية - 75%",
            percentage: 75,
            description: "الاستعانة بجهة تقييم خارجية مستقلة كل 3 سنوات، وبناء خطة تدريب وتطوير لمعالجة فجوات مهارات المجلس.",
            evidenceRequired: "تقرير المقيم الخارجي المستقل وخطة التطوير المعتمدة للمجلس.",
            redFlag: "تجاهل توصيات تقرير التقييم الخارجي وعدم مناقشتها في الجلسات."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام - 100%",
            percentage: 100,
            description: "ينعكس التقييم على إعادة تشكيل اللجان، ترشيح كفاءات تخصصية تسد الفجوات، وتحسن ملموس في إدارة المخاطر وتوجيه الكيان.",
            evidenceRequired: "سجل الترشيحات المبني على مصفوفة المهارات (Skills Matrix) وتحديث تشكيل اللجان.",
            redFlag: "عدم ربط معايير ترشيح الأعضاء الجدد بمصفوفة الفجوات الاستراتيجية للمنظمة."
          }
        ]
      }
    ]
  },
  {
    id: "dim-decision-quality",
    number: 2,
    title: "جودة القرار وعقلانية التوجيه",
    enTitle: "Decision Quality & Rationality",
    iconName: "Target",
    color: "blue",
    description: "قياس منهجية اتخاذ القرار، دراسة البدائل، اختبار الافتراضات، تحدي الرأي المخالف، ومتابعة الأثر اللاحق للقرارات.",
    coreQuestion: "هل تعرض الإدارة بدائل حقيقية وتُختبر الافتراضات؟ وهل يعود المجلس لاحقاً لقياس أثر قراراته؟",
    defaultWeights: {
      government: 15,
      corporate: 15,
      non_profit: 15
    },
    indicators: [
      {
        id: "ind-dec-1",
        code: "DEC-01",
        title: "دراسة البدائل والتحدي المهني (Constructive Challenge)",
        question: "كيف تُعرض المبادرات والقرارات الاستثمارية والاستراتيجية على المجلس؟",
        philosophy: "هل توجد بيئة تسمح للأعضاء بمعارضة الإدارة التنفيذية وطلب سيناريوهات أسوأ الحالات (Stress Testing)؟",
        saudiContextRef: "معايير الرقابة والحوكمة ومبادئ COSO لاتخاذ القرارات الرشيدة",
        levels: [
          {
            level: "existence",
            label: "1. الوجود - 25%",
            percentage: 25,
            description: "وجود تفويض صلاحيات مالي يحدد حدود اعتماد القرارات الكبرى من قبل المجلس.",
            evidenceRequired: "جدول تفويض الصلاحيات (DoA) المعتمد.",
            redFlag: "اتخاذ قرارات استثمارية دون وجود ملف دراسة جدوى موثق."
          },
          {
            level: "implementation",
            label: "2. التطبيق - 50%",
            percentage: 50,
            description: "عرض دراسة جدوى تتضمن افتراضات التدفقات النقدية ومصفوفة مخاطر أولية.",
            evidenceRequired: "مذكرات العرض الاستثماري ودراسات الجدوى المالية.",
            redFlag: "الاعتماد على سيناريو وحيد متفائل دون احتساب مخاطر السوق وتقلبات الاقتصاد."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية - 75%",
            percentage: 75,
            description: "إلزام الإدارة بعرض ما لا يقل عن 3 بدائل استراتيجية واختبار سيناريوهات الضغط ومعدل العائد المعدل بالمخاطر (RAROC).",
            evidenceRequired: "تقارير اختبارات الحساسية والسيناريوهات البديلة ومحاضر النقاش.",
            redFlag: "رفض أو تهميش وجهات النظر المعارضة داخل غرفة القرار."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام - 100%",
            percentage: 100,
            description: "توثيق حالات فعلية رفض فيها المجلس أو عدّل قرارات كبرى بناءً على اختبار الافتراضات، مما وفّر أموالاً أو تجنب كوارث تشغيلية.",
            evidenceRequired: "سجل القرارات التاريخي ومحاضر تعديل القرارات وحساب الأثر المالي والتشغيلي المحمي.",
            redFlag: "نسبة مطابقة نتائج المشروعات مع دراسات الجدوى الأصلية أقل من 40% دون مساءلة."
          }
        ]
      },
      {
        id: "ind-dec-2",
        code: "DEC-02",
        title: "المراجعة اللاحقة وقياس أثر القرارات (Post-Decision Review)",
        question: "هل يعود المجلس لتقييم النتائج الفعلية بعد 6 و12 و24 شهراً من اتخاذ القرارات الكبرى؟",
        philosophy: "هل توجد ذاكرة مؤسسية تتعلم من القرارات السابقة، أم تُنسى القرارات بعد اعتمادها؟",
        saudiContextRef: "أفضل ممارسات إدارة الأداء المؤسسي ومؤشرات رؤية المملكة 2030",
        levels: [
          {
            level: "existence",
            label: "1. الوجود - 25%",
            percentage: 25,
            description: "لا يوجد مسار لمراجعة أثر القرارات بعد اتخاذها، ويكتفى باستعراض القوائم المالية الإجمالية.",
            evidenceRequired: "محاضر جلسات المجلس.",
            redFlag: "غياب أي بند في جدول الأعمال يراجع أداء استحواذ أو مشروع متعثر سابق."
          },
          {
            level: "implementation",
            label: "2. التطبيق - 50%",
            percentage: 50,
            description: "تقديم تقارير متابعة دورية عن نسب إنجاز المشروعات المعتمدة من قبل الإدارة.",
            evidenceRequired: "تقارير الـ PMO ونسب الإنجاز الزمنية.",
            redFlag: "التركيز على نسبة الصرف المالي فقط دون قياس العائد المتحقق."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية - 75%",
            percentage: 75,
            description: "إجراء مراجعة لاحقة مستقلة (Post-Implementation Review) تقارن العائد الفعلي بما وُعد به المجلس عند اتخاذ القرار.",
            evidenceRequired: "تقارير المراجعة اللاحقة للمشروعات والاستثمارات الرأسمالية.",
            redFlag: "تبرير الانحرافات الجوهرية بتغير ظروف السوق دون مراجعة منهجية التقدير الأصلية."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام - 100%",
            percentage: 100,
            description: "تطوير نماذج اتخاذ القرار المستقبلية بناءً على مخرجات المراجعات اللاحقة، ومحاسبة الإدارة على الانحرافات غير المبررة.",
            evidenceRequired: "تحديث سياسات الاستثمار بناءً على الدروس المستفادة وسجل الأداء المقارن.",
            redFlag: "تكرار نفس أخطاء التقدير في مشروعات متتالية."
          }
        ]
      }
    ]
  },
  {
    id: "dim-committees",
    number: 3,
    title: "فاعلية اللجان واستقلاليتها",
    enTitle: "Committees Performance & Independence",
    iconName: "Layers",
    color: "emerald",
    description: "تقييم أداء لجان المجلس (المراجعة، المخاطر، الترشيحات والمكافآت، الاستثمار، والحوكمة) وكفاية صلاحياتها وعمق تقاريرها.",
    coreQuestion: "هل تقارير اللجان تُحدث فارقاً ملموساً أم أنها مجرد إجراء شكلي للتوقيع؟",
    defaultWeights: {
      government: 15,
      corporate: 15,
      non_profit: 15
    },
    indicators: [
      {
        id: "ind-com-1",
        code: "COM-01",
        title: "لجنة المراجعة والوصول غير المقيد للمعلومات",
        question: "كيف تمارس لجنة المراجعة دورها في الإشراف على التدقيق الداخلي والخارجي والبيانات المالية؟",
        philosophy: "هل تمتلك اللجنة الجرأة لرفض معالجة محاسبية مشبوهة وعقد جلسات مغلقة مع المراجعين دون حضور الإدارة؟",
        saudiContextRef: "المواد 54 إلى 59 من لائحة حوكمة الشركات ولائحة لجان المراجعة بالأجهزة العامة",
        levels: [
          {
            level: "existence",
            label: "1. الوجود - 25%",
            percentage: 25,
            description: "تشكيل لجنة مراجعة من 3 أعضاء مع وجود ميثاق معتمد وتوقيع التقرير السنوي.",
            evidenceRequired: "قرار تشكيل اللجنة وميثاق العمل المعتمد.",
            redFlag: "وجود عضو تنفيذي داخل تشكيل لجنة المراجعة أو خلوها من خبير مالي."
          },
          {
            level: "implementation",
            label: "2. التطبيق - 50%",
            percentage: 50,
            description: "عقد 4 اجتماعات سنوية على الأقل ومراجعة القوائم المالية الربعية واعتماد خطة المراجعة الداخلية.",
            evidenceRequired: "محاضر اجتماعات لجنة المراجعة وخطة المراجعة المعتمدة.",
            redFlag: "اقتصار الاجتماعات على 30 دقيقة للموافقة السريعة على القوائم المالية."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية - 75%",
            percentage: 75,
            description: "عقد جلسات مغلقة منتظمة (In-Camera Sessions) مع رئيس المراجعة الداخلية والمراجع الخارجي دون حضور الإدارة التنفيذية.",
            evidenceRequired: "محاضر الجلسات المغلقة وسجلات تقييم الاستقلالية والتعامل مع الملاحظات الجوهرية.",
            redFlag: "تدخل الإدارة التنفيذية في نطاق عمل التدقيق الداخلي أو منع تقارير معينة."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام - 100%",
            percentage: 100,
            description: "حماية القيمة عبر اكتشاف تصحيحي مبكر للمخالفات، متابعة إغلاق 95%+ من الملاحظات الجوهرية، وضمان نزاهة التقارير المالية.",
            evidenceRequired: "سجل إغلاق الملاحظات ونسبة التوصيات المنفذة وشهادة سلامة الرقابة الداخلية.",
            redFlag: "استمرار بقاء ملاحظات جوهرية متكررة لأكثر من 18 شهراً دون معالجة حاسمة."
          }
        ]
      }
    ]
  },
  {
    id: "dim-risk-control",
    number: 4,
    title: "المخاطر والرقابة الداخلية",
    enTitle: "Risk Oversight & Internal Controls",
    iconName: "ShieldAlert",
    color: "amber",
    description: "قياس شمولية مصفوفة المخاطر المؤسسية (ERM)، تفعيل نموذج الخطوط الثلاثة، ومواءمة شهية المخاطر مع القرارات.",
    coreQuestion: "هل غيّرت قراءة المخاطر قراراً اتخذه المجلس فعلياً أم أن سجل المخاطر ملف جامد في الأدراج؟",
    defaultWeights: {
      government: 15,
      corporate: 20,
      non_profit: 15
    },
    indicators: [
      {
        id: "ind-rsk-1",
        code: "RSK-01",
        title: "شهية المخاطر وتأثيرها على استراتيجية المنظمة",
        question: "كيف يحدد المجلس شهية المخاطر (Risk Appetite Statement) وكيف يضمن عدم تجاوزها؟",
        philosophy: "هل ترتبط حدود المخاطر بقرارات التوسع والتمويل، وهل يُوقف المجلس مبادرات تتجاوز الشهية المعتمدة؟",
        saudiContextRef: "إطار COSO ERM 2017 ومبادئ البنك المركزي وهيئة السوق المالية لإدارة المخاطر",
        levels: [
          {
            level: "existence",
            label: "1. الوجود - 25%",
            percentage: 25,
            description: "وجود وثيقة عامة لسياسة إدارة المخاطر وسجل مخاطر وصفي تم إعداده لمرة واحدة.",
            evidenceRequired: "وثيقة سياسة المخاطر وسجل المخاطر (Risk Register).",
            redFlag: "سجل مخاطر لم يتم تحديثه منذ أكثر من 12 شهراً."
          },
          {
            level: "implementation",
            label: "2. التطبيق - 50%",
            percentage: 50,
            description: "وجود إدارة مخاطر مخصصة ترفع تقارير ربع سنوية بلائحة المخاطر العشر الكبرى (Top 10 Risks).",
            evidenceRequired: "تقارير المخاطر الربعية ومصفوفة الاحتمالية والأثر (Heatmap).",
            redFlag: "عدم ربط المخاطر بالأهداف الاستراتيجية وتركيزها فقط على المخاطر التشغيلية اليومية."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية - 75%",
            percentage: 75,
            description: "وثيقة شهية مخاطر كمية معتمدة بمؤشرات KRI وتنبيهات مبكرة (Threshold Breaches) تُعرض مباشرة على المجلس.",
            evidenceRequired: "مؤشرات الإنذار المبكر ولوحة متابعة كسر الشهية وتقارير التخفيف.",
            redFlag: "تجاوز الإدارة لحدود الشهية دون الحصول على استثناء معتمد مسبق من المجلس."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام - 100%",
            percentage: 100,
            description: "قرارات المجلس الاستراتيجية والمالية مصممة بناءً على تحليلات المخاطر، وثبوت تجنب خسائر فادحة عبر التحرك الاستباقي.",
            evidenceRequired: "قرارات موثقة بإعادة تسعير أو إلغاء أو التحوط ضد مشاريع بناءً على تقييم المخاطر.",
            redFlag: "وقوع أزمة جوهرية لم تكن مرصودة نهائياً في سجل المخاطر المؤسسي."
          }
        ]
      }
    ]
  },
  {
    id: "dim-integrity-compliance",
    number: 5,
    title: "النزاهة والالتزام والسلوك المؤسسي",
    enTitle: "Integrity, Ethics & Compliance",
    iconName: "Scale",
    color: "teal",
    description: "تقييم مدونة قواعد السلوك المهني، حوكمة تعارض المصالح، سياسة الإبلاغ عن المخالفات (Whistleblowing)، وثقافة النزاهة.",
    coreQuestion: "هل يشعر الموظف بالأمان عند الإبلاغ عن تجاوزات، وهل تسري قواعد النزاهة على كبار التنفيذيين كبقية الموظفين؟",
    defaultWeights: {
      government: 15,
      corporate: 10,
      non_profit: 15
    },
    indicators: [
      {
        id: "ind-int-1",
        code: "INT-01",
        title: "حماية المبلغين وسرية قنوات البلاغات (Whistleblowing)",
        question: "كيف تُدار قنوات الإبلاغ عن المخالفات وشبهات الفساد والاحتيال؟",
        philosophy: "هل القنوات مستقلة حقاً ولا تخضع للإدارة التنفيذية، وهل توجد حماية حقيقية ضد الانتقام المؤسسي؟",
        saudiContextRef: "نظام حماية المبلغين الصادر بالمرسوم الملكي وإطار ISO 37002 لإدارة البلاغات",
        levels: [
          {
            level: "existence",
            label: "1. الوجود - 25%",
            percentage: 25,
            description: "وجود سياسة إبلاغ منشورة وبريد إلكتروني عام لاستقبال الشكاوى.",
            evidenceRequired: "وثيقة سياسة الإبلاغ عن المخالفات.",
            redFlag: "إشراف المدير التنفيذي مباشرة على قراءة وتوزيع البلاغات الواردة."
          },
          {
            level: "implementation",
            label: "2. التطبيق - 50%",
            percentage: 50,
            description: "قناة إبلاغ مستقلة (خط ساخن / بوابة مشفرة) متصلة بلجنة المراجعة ومسؤول الالتزام.",
            evidenceRequired: "سجل البلاغات المستلمة ونماذج الفرز والتحقيق الداخلي.",
            redFlag: "انعدام البلاغات تماماً طوال العام كدليل على الخوف من الانتقام أو انعدام الثقة بالمنظومة."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية - 75%",
            percentage: 75,
            description: "بروتوكول صارم يضمن السرية التامة وعدم كشف الهوية، وتحقيقات مستقلة دون تدخل من أطراف ذات مصلحة.",
            evidenceRequired: "تقارير لجان التحقيق المستقلة وسياسة الحماية ضد الإجراءات الانتقامية.",
            redFlag: "تسريب هوية المبلغ أو معاقبته وظيفياً بعد تقديم البلاغ."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام - 100%",
            percentage: 100,
            description: "استرداد أموال، تصحيح ثغرات رقابية عميقة، واستبيانات ثقة داخلية تثبت إيمان 85%+ من الموظفين بنزاهة القنوات.",
            evidenceRequired: "تقارير معالجة الثغرات المستخرجة من البلاغات ونتائج استطلاع مناخ النزاهة.",
            redFlag: "إغلاق بلاغات جوهرية تمس قياديين كبار دون تحقيق موثق ومستقل."
          }
        ]
      }
    ]
  },
  {
    id: "dim-accountability-transparency",
    number: 6,
    title: "المساءلة والإفصاح والشفافية",
    enTitle: "Accountability, Disclosure & Transparency",
    iconName: "FileCheck",
    color: "indigo",
    description: "قياس جودة التقارير السنوية، دقة إفصاحات تعاملات الأطراف ذات العلاقة، والشفافية مع أصحاب المصلحة والمجتمع.",
    coreQuestion: "هل الإفصاح جوهري ويعكس الواقع الفعلي للمؤسسة أم أنه قالب ترويجي منسوخ؟",
    defaultWeights: {
      government: 10,
      corporate: 10,
      non_profit: 10
    },
    indicators: [
      {
        id: "ind-acc-1",
        code: "ACC-01",
        title: "حوكمة تعاملات الأطراف ذات العلاقة (Related Parties)",
        question: "كيف يتم الإفصاح عن العقود والصفقات التي يكون لأعضاء المجلس أو كبار التنفيذيين مصلحة فيها؟",
        philosophy: "هل تُجرى الصفقات وفق شروط تجارية بحتة (Arm's Length) وبموافقة الجمعية العامة والمستقلين دون تحيز؟",
        saudiContextRef: "المادة 71 و 72 من نظام الشركات ولائحة حوكمة الشركات (CMA)",
        levels: [
          {
            level: "existence",
            label: "1. الوجود - 25%",
            percentage: 25,
            description: "وجود سياسة تعارض المصالح والأطراف ذات العلاقة كوثيقة معتمدة.",
            evidenceRequired: "سياسة تعارض المصالح المعتمدة.",
            redFlag: "توقيع عقود مع أطراف ذات علاقة دون إفصاح مسبق في سجل المصالح."
          },
          {
            level: "implementation",
            label: "2. التطبيق - 50%",
            percentage: 50,
            description: "إقرار سنوي من كل عضو مجلس إدارة وكبير تنفيذيين بجميع التعاملات والمصالح التابعة.",
            evidenceRequired: "إقرارات تعارض المصالح السنوية الموقعة من جميع الأعضاء.",
            redFlag: "عدم حظر العضو ذي المصلحة من التصويت في الجلسة المخصصة للقرار."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية - 75%",
            percentage: 75,
            description: "تقييم سعري مستقل وفحص محايد من لجنة المراجعة يثبت أن الشروط مماثلة للتعامل مع أطراف مستقلة.",
            evidenceRequired: "تقرير لجنة المراجعة المستقل عن عدالة التعاملات وتقييم المقارنة السعرية.",
            redFlag: "منح شروط ائتمانية أو أسعار تفضيلية للأطراف ذات العلاقة على حساب المنظمة."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام - 100%",
            percentage: 100,
            description: "شفافية مطلقة خالية من الملاحظات الرقابية، وثقة عالية من المستثمرين والمجتمع المؤسسي.",
            evidenceRequired: "موافقة الجمعية العامة السنوية المنشورة وخلو تقارير مراجع الحسابات من أي تحفظ.",
            redFlag: "صدور غرامات أو ملاحظات نظامية من هيئة السوق المالية أو الجهة المشرفة حول الإفصاح."
          }
        ]
      }
    ]
  },
  {
    id: "dim-sustainability-resilience",
    number: 7,
    title: "الاستدامة والمرونة المؤسسية",
    enTitle: "Sustainability, ESG & Organizational Resilience",
    iconName: "Activity",
    color: "cyan",
    description: "قياس مواءمة الحوكمة مع معايير الاستدامة (ESG)، استمرارية الأعمال (BCM)، أمن البيانات، والقدرة على امتصاص الصدمات.",
    coreQuestion: "هل المنظومة قادرة على مواصلة عملياتها الحرجة أثناء الأزمات وحماية قيمة حقوق الأجيال القادمة؟",
    defaultWeights: {
      government: 10,
      corporate: 10,
      non_profit: 10
    },
    indicators: [
      {
        id: "ind-sus-1",
        code: "SUS-01",
        title: "حوكمة الاستدامة وإدارة المخاطر غير المالية (ESG & Resilience)",
        question: "كيف يدمج الكيان معايير الاستدامة البيئية والاجتماعية وحوكمة البيانات في نموذج أعماله؟",
        philosophy: "هل الاستدامة مبادرات شكلية وعلاقات عامة، أم ركيزة متكاملة في إدارة المخاطر وتوليد القيمة الاقتصادية والاجتماعية؟",
        saudiContextRef: "مبادرة السعودية الخضراء ومبادئ الإفصاح عن الاستدامة الصادرة عن 'تداول' ونظام NDMO",
        levels: [
          {
            level: "existence",
            label: "1. الوجود - 25%",
            percentage: 25,
            description: "وجود بيان عام أو فصل مقتضب عن المسؤولية الاجتماعية في التقرير السنوي.",
            evidenceRequired: "التقرير السنوي المنشور.",
            redFlag: "عدم ربط مبادرات المسؤولية المجتمعية بالأثر التنموي الفعلي."
          },
          {
            level: "implementation",
            label: "2. التطبيق - 50%",
            percentage: 50,
            description: "إصدار تقرير استدامة مستقل وفق معايير الإفصاح العالمية (GRI / Tadawul ESG).",
            evidenceRequired: "تقرير الاستدامة المنشور ومصفوفة الأهمية النسبية (Materiality Matrix).",
            redFlag: "انعدام مؤشرات الأداء الرقمية القابلة للتحقق من قبل طرف ثالث."
          },
          {
            level: "effectiveness",
            label: "3. الفاعلية - 75%",
            percentage: 75,
            description: "دمج مخاطر المناخ وحوكمة البيانات واستمرارية الأعمال ضمن مصفوفة المخاطر الرئيسية للشركة واختبار خطط الطوارئ سنوياً.",
            evidenceRequired: "تقارير اختبارات الطوارئ ومحاكاة السيبرانية واستهلاك الموارد وتقييم الأثر البيئي.",
            redFlag: "فشل اختبارات استرجاع البيانات والتعافي من الكوارث في المركز البديل."
          },
          {
            level: "impact",
            label: "4. الأثر المستدام - 100%",
            percentage: 100,
            description: "تحقيق وفورات بيئية وتشغيلية ملموسة، تحسن التصنيف الائتماني والاستثماري ESG، وصمود موثق أثناء الأزمات والتقلبات الاقتصادية.",
            evidenceRequired: "شهادات المطابقة الدولية، تقارير التدقيق البيئي والسيبراني المستقلة، وتحسن تكلفة التمويل.",
            redFlag: "حدوث تسريب بيانات جسيم أو كارثة بيئية كشفت غياب الرقابة الحقيقية."
          }
        ]
      }
    ]
  }
];

// FOUNDING WORKING GROUP (مجموعة العمل التأسيسية للمؤشر)
export const SGMI_FOUNDING_WORKING_GROUP: SGMIWorkingGroupMember[] = [
  {
    id: "wg-1",
    name: "د. عبدالمحسن المقرن",
    role: "رئيس الفريق العلمي والمنهجي",
    entity: "خبير حوكمة ومستشار مجالس إدارة",
    expertise: "تصميم مؤشرات النضج والحوكمة المقارنة",
    avatar: "👨‍🏫",
    status: "methodology_lead"
  },
  {
    id: "wg-2",
    name: "أ. نورة القحطاني",
    role: "قائد مسار حوكمة الشركات والسوق المالية",
    entity: "عضو لجان مراجعة مدرجة",
    expertise: "لوائح CMA وقرارات المجالس والشفافية",
    avatar: "👩‍💼",
    status: "active_reviewer"
  },
  {
    id: "wg-3",
    name: "م. فهد السديري",
    role: "قائد مسار حوكمة القطاع العام والأجهزة الحكومية",
    entity: "مستشار التحول المؤسسي والحوكمة",
    expertise: "دليل حوكمة الأجهزة العامة والأثر التنموي",
    avatar: "👨‍💻",
    status: "active_reviewer"
  },
  {
    id: "wg-4",
    name: "د. سلطان الغامدي",
    role: "قائد مسار القطاع غير الربحي والأوقاف",
    entity: "باحث ومحكّم في حوكمة القطاع الثالث",
    expertise: "معايير النضج المؤسسي والمساءلة المجتمعية",
    avatar: "👨‍⚖️",
    status: "active_reviewer"
  },
  {
    id: "wg-5",
    name: "أ. ريم الشريف",
    role: "رئيس تدقيق البيانات وضبط التحيز المنهجي",
    entity: "شريك تدقيق ونظم معلومات",
    expertise: "Data Triangulation & Bias Control",
    avatar: "👩‍🔬",
    status: "data_auditor"
  }
];

// SECTOR BENCHMARKS (المقارنة المعيارية الوطنية الحالية)
export const SGMI_SECTOR_BENCHMARKS: SGMISectorBenchmark[] = [
  {
    sector: "corporate",
    sectorName: "قطاع الشركات والمؤسسات المدرجة والخاصة",
    sampleSize: 142,
    averageScore: 71.4,
    dimensionScores: {
      "dim-board-leadership": 76.2,
      "dim-decision-quality": 64.5,
      "dim-committees": 79.1,
      "dim-risk-control": 68.3,
      "dim-integrity-compliance": 78.4,
      "dim-accountability-transparency": 74.8,
      "dim-sustainability-resilience": 58.5
    },
    trendPercentage: 4.8,
    topStrengths: [
      "امتثال عالٍ للوائح تشكيل لجان المراجعة وتوثيق المحاضر",
      "قنوات الإبلاغ عن المخالفات أصبحت ممارسة معيارية لدى 82% من الشركات"
    ],
    criticalGaps: [
      "ضعف إجراءات المراجعة اللاحقة (Post-Decision Review) للقرارات الكبرى",
      "فجوة واضحة بين وجود وثائق الاستدامة وتطبيقها الفعلي كعنصر حاسم في إدارة المخاطر"
    ]
  },
  {
    sector: "government",
    sectorName: "القطاع الحكومي والأجهزة والهيئات العامة",
    sampleSize: 86,
    averageScore: 68.2,
    dimensionScores: {
      "dim-board-leadership": 70.5,
      "dim-decision-quality": 62.1,
      "dim-committees": 72.4,
      "dim-risk-control": 66.8,
      "dim-integrity-compliance": 81.2,
      "dim-accountability-transparency": 69.5,
      "dim-sustainability-resilience": 54.9
    },
    trendPercentage: 6.2,
    topStrengths: [
      "التزام مرتفع بضوابط النزاهة الوطنية وحماية البيانات الشخصية NDMO",
      "تحديث مصفوفات الصلاحيات واللوائح الداخلية لمواكبة التحول المؤسسي"
    ],
    criticalGaps: [
      "الحاجة لتعزيز الشك المهني والتحدي البناء لقرارات المجالس التوجيهية",
      "استمرارية الأعمال واختبارات الجاهزية الرقمية تحتاج قياساً للأثر الفعلي"
    ]
  },
  {
    sector: "non_profit",
    sectorName: "القطاع غير الربحي والجمعيات والأوقاف",
    sampleSize: 110,
    averageScore: 62.8,
    dimensionScores: {
      "dim-board-leadership": 65.4,
      "dim-decision-quality": 55.2,
      "dim-committees": 64.1,
      "dim-risk-control": 52.8,
      "dim-integrity-compliance": 79.5,
      "dim-accountability-transparency": 71.0,
      "dim-sustainability-resilience": 51.6
    },
    trendPercentage: 8.5,
    topStrengths: [
      "ثقافة نزاهة والتزام ديني وأخلاقي متجذرة لدى مجالس الإدارة",
      "تطور متسارع في التقارير المالية والشفافية الموجهة للجهات المانحة"
    ],
    criticalGaps: [
      "مصفوفات إدارة المخاطر المؤسسية (ERM) ما تزال في طور الوجود الشكلي",
      "ضعف استقلالية لجان المراجعة والاعتماد على مجهودات تطوعية غير متفرغة"
    ]
  }
];

// STATE OF GOVERNANCE IN SAUDI ARABIA - ANNUAL REPORT META
export const SGMI_NATIONAL_REPORT_SUMMARY = {
  reportTitle: "تقرير حالة الحوكمة في المملكة العربية السعودية 2026",
  reportSubtitle: "من الامتثال الإجرائي إلى الأثر التنموي والاستدامة المؤسسية",
  edition: "الإصدار السنوي الثالث - سبتمبر 2026",
  nationalAverage: 67.8,
  totalEntitiesAssessed: 338,
  maturityChainStatus: {
    existence: 92.4, // 92.4% of entities have policies/committees
    implementation: 78.1, // 78.1% implement them regularly
    effectiveness: 54.6, // Only 54.6% achieve true effectiveness
    impact: 38.2 // Only 38.2% generate measurable strategic impact
  },
  keyFindings: [
    "ظاهرة 'فجوة الأثر' (Impact Gap): تمتلك 92% من المنظمات سياسات ومواثيق حوكمة مكتملة، بينما 38% فقط تستطيع إثبات أن هذه السياسات غيرت قرارات جوهرية أو خفضت مخاطر فعلية.",
    "جودة القرار تمثل عنق الزجاجة: 65% من المجالس لا تعود لمراجعة النتائج اللاحقة لقرارات الاستحواذ والتوسع الكبرى بعد اعتمادها.",
    "التحول نحو النزاهة الرقمية: ارتفعت نسبة المنظمات المتبنية لقنوات إبلاغ مشفرة ومستقلة بمقدار +24% خلال العامين الماضيين."
  ],
  strategicRecommendations: [
    {
      target: "لمجالس الإدارة والقيادات",
      recommendation: "تحويل جداول الأعمال من استعراض الماضي إلى نقاش البدائل والمخاطر الاستراتيجية المستقبلية وقياس الأثر اللاحق للقرارات."
    },
    {
      target: "للجهات الرقابية والتنظيمية",
      recommendation: "التحول من التفتيش على 'وجود الوثائق' إلى تقييم 'فاعلية وسلسلة أثر الحوكمة' وربط الحوافز بدرجة النضج الحقيقية."
    },
    {
      target: "للجان المراجعة والمخاطر",
      recommendation: "تفعيل الجلسات المغلقة دون حضور الإدارة التنفيذية، وإلزام الإدارة بعرض مؤشرات الإنذار المبكر ومعدلات العائد المعدلة بالمخاطر."
    }
  ]
};
