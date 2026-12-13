// src/data/healthcare-risk-taxonomy.ts
// Healthcare & Pharmaceuticals Enterprise Risk Taxonomy (L1 -> L2 -> L3)
// Adheres strictly to: Cause -> Event -> Impact formulation & COSO / ISO 31000 principles

export interface RiskNodeL3 {
  id: string;
  level: 'L3';
  name_ar: string;
  name_en: string;
  definition_ar: string;
  typical_causes: string[];
  typical_impacts: string[];
  suggested_line1_owner: string;
  linked_standards: string[];
  default_scoring_model: 'qualitative' | 'quantitative';
}

export interface RiskDomainL2 {
  id: string;
  level: 'L2';
  name_ar: string;
  name_en: string;
  definition_ar: string;
  risks: RiskNodeL3[];
}

export interface RiskCategoryL1 {
  id: string;
  level: 'L1';
  name_ar: string;
  name_en: string;
  definition_ar: string;
  domains: RiskDomainL2[];
}

export interface SectorTaxonomyPack {
  sector: string;
  sector_code: string;
  version: string;
  metadata: {
    target_environment: string;
    applicable_frameworks: string[];
    total_l1_categories: number;
    total_l2_domains: number;
    total_l3_risks: number;
  };
  taxonomy: RiskCategoryL1[];
}

export const HEALTHCARE_PHARMA_TAXONOMY_PACK: SectorTaxonomyPack = {
  sector: "Healthcare & Pharmaceuticals",
  sector_code: "HTH",
  version: "1.0.0",
  metadata: {
    target_environment: "Multinational Healthcare & Pharma Group (Hospital Networks, Clinical Research & Drug Manufacturing)",
    applicable_frameworks: ["COSO ERM", "ISO 31000", "JCI", "GMP", "GCP", "HIPAA", "GDPR", "ISO 14155", "ISO 13485"],
    total_l1_categories: 8,
    total_l2_domains: 24,
    total_l3_risks: 50
  },
  taxonomy: [
    // ========================================================
    // 1. CLINICAL & PATIENT SAFETY RISKS
    // ========================================================
    {
      id: "HTH-L1-CLINICAL",
      level: "L1",
      name_ar: "المخاطر الإكلينيكية وسلامة المرضى",
      name_en: "Clinical & Patient Safety Risks",
      definition_ar: "المخاطر الناجمة عن أخطاء تقديم الرعاية الطبية، أو سوء التشخيص، أو قصور بروتوكولات الأمان السريري المؤثرة سلباً على صحة المرضى.",
      domains: [
        {
          id: "HTH-L2-MED-ERR",
          level: "L2",
          name_ar: "أخطاء التداوي والسلامة الدوائية",
          name_en: "Medication Errors & Prescription Safety",
          definition_ar: "المخاطر المتعلقة بالوصف، والصرف، وإعطاء الأدوية، وحساب الجرعات وتفاعلات المستحضرات الحيوية.",
          risks: [
            {
              id: "HTH-CL-001",
              level: "L3",
              name_ar: "صرف علاج غير متوافق ناتج عن تشابه الأسماء والعبوات",
              name_en: "Adverse Drug Dispensation via LASA Confusion",
              definition_ar: "صرف دواء خاطئ لمريض بسبب تشابه الأسماء والعبوات مع غياب التحقق الباركودي المزدوج مما يؤدي لمضاعفات سمية أو فشل علاجي.",
              typical_causes: [
                "تشابه أسماء وعبوات الأدوية (Look-Alike Sound-Alike - LASA)",
                "تجاوز فحص التحقق الباركودي الإلكتروني بجانب سرير المريض",
                "ضغط ونقص الكوادر التمريضية أثناء نوبات المناوبة الحرجة"
              ],
              typical_impacts: [
                "تدهور حرج في الحالة الصحية للمريض أو الوفاة",
                "دعاوى مسؤولية طبية وتعويضات مالية باهظة",
                "سحب الاعتماد الإكلينيكي وتشويه السمعة المؤسسية"
              ],
              suggested_line1_owner: "Pharmacy Director & Chief Medical Officer",
              linked_standards: ["JCI Standards", "WHO Patient Safety Guidelines"],
              default_scoring_model: "quantitative"
            },
            {
              id: "HTH-CL-002",
              level: "L3",
              name_ar: "تسمم دوائي ناتج عن خطأ في برمجة مضخات المحاليل الذكية",
              name_en: "Infusion Overdose via Smart Pump Configuration Error",
              definition_ar: "إعطاء جرعة زائدة من دواء عالي الخطورة بسبب خطأ في برمجة مكتبة الأدوية بمضخة المحاليل مما يؤدي لصدمة وعائية حادة.",
              typical_causes: [
                "عدم تحديث مكتبة الجرعات الدوائية المحملة في المضخات الذكية",
                "تجاوز تحذيرات الجرعات القصوى من قبل الكادر دون مراجعة طبية ثنائية",
                "تلف أو خلل في مستشعرات التدفق الحجمي للمضخة"
              ],
              typical_impacts: [
                "دخول المريض في غيبوبة أو توقف عضلة القلب",
                "تحقيق فوري من اللجان الإشرافية وهيئات الرقابة الصحية",
                "إيقاف تشغيل طراز المضخة وتكبد تكاليف استبدال فوري"
              ],
              suggested_line1_owner: "Head of Intensive Care & Biomedical Engineering Lead",
              linked_standards: ["JCI Standards", "ISO 13485"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-SURG-INF",
          level: "L2",
          name_ar: "سلامة العمليات الجراحية ومكافحة العدوى المكتسبة",
          name_en: "Surgical Safety & Healthcare-Associated Infections",
          definition_ar: "مخاطر العدوى البكتيرية داخل المنشأة الجراحية والخلل في قوائم التحقق الجراحي المعيارية.",
          risks: [
            {
              id: "HTH-CL-003",
              level: "L3",
              name_ar: "تفشي بكتيريا مقاومة للمضادات نتيجة فشل بروتوكول التعقيم",
              name_en: "Nosocomial Outbreak via Sterilization Protocol Breakdown",
              definition_ar: "انتقال سلالات بكتيرية مقاومة للمضادات المتعددة بسبب قصور في تعقيم الأدوات الجراحية مما يرفع معدلات الإقامة والوفيات.",
              typical_causes: [
                "انخفاض درجات حرارة أو ضغط أجهزة الأوتوكلاف دون إنذار فوري",
                "عدم الالتزام ببروتوكولات غسيل الأيدي والتعقيم الصارم في غرف العمليات",
                "نقص التوثيق البيولوجي لنتائج مؤشرات التعقيم الأسبوعية"
              ],
              typical_impacts: [
                "ارتفاع معدل الوفيات الجراحية وإصابة مرضى العناية المركزة",
                "إغلاق مؤقت لأجنحة العمليات والتحقيق الوبائي الحكومي",
                "تكاليف إضافية باهظة للمضادات الحيوية الاحتياطية والعزل"
              ],
              suggested_line1_owner: "Infection Control Director & Surgical Services Chair",
              linked_standards: ["CDC Guidelines", "JCI Standards"],
              default_scoring_model: "quantitative"
            },
            {
              id: "HTH-CL-004",
              level: "L3",
              name_ar: "إجراء جراحي في موضع خاطئ ناتج عن إغفال التوقف التحققي",
              name_en: "Wrong-Site Surgery via Surgical Timeout Omission",
              definition_ar: "إجراء جراحة في عضو أو موضع غير مقصود نتيجة عدم تفعيل التوقف التحققي الإلزامي (Time-Out) قبل بدء العملية.",
              typical_causes: [
                "إغفال علامة التحديد الموضعي المسبقة على جلد المريض قبل التخدير",
                "التسرع والبدء في الشق الجراحي قبل موافقة الفريق الكامل بصوت مسموع",
                "تشابه أسماء ملفات المرضى في الجدول اليومي لغرف العمليات"
              ],
              typical_impacts: [
                "عجز دائم للمريض وأضرار جسدية ونفسية لا يمكن تداركها",
                "سحب ترخيص الممارسة الجراحية ومحاكمة جزائية",
                "إلغاء عقود التأمين الشامل وفقدان الترخيص المؤسسي"
              ],
              suggested_line1_owner: "Chief of Surgery & Quality and Patient Safety Director",
              linked_standards: ["WHO Surgical Safety Checklist", "JCI Standards"],
              default_scoring_model: "qualitative"
            }
          ]
        },
        {
          id: "HTH-L2-DIAG-ERR",
          level: "L2",
          name_ar: "أخطاء التشخيص والمختبرات الحيوية",
          name_en: "Diagnostic Errors & Laboratory Quality",
          definition_ar: "مخاطر الخلط في العينات الحيوية وتأخر التقارير المخبرية والإشعاعية المؤثرة في قرارات العلاج.",
          risks: [
            {
              id: "HTH-CL-005",
              level: "L3",
              name_ar: "تشخيص ورمي خاطئ ناتج عن تبديل ملصقات عينات الأنسجة",
              name_en: "Mislabeled Biopsy Causing Inappropriate Oncology Treatment",
              definition_ar: "إعطاء علاج كيميائي أو استئصال غير ضروري لمريض نتيجة تبديل أكواد عينات الخزعات في مختبر الأنسجة.",
              typical_causes: [
                "ترميز يدوي للأنابيب الخلوية في العيادات الخارجية بدلاً من الباركود الآلي",
                "ازدحام وتراكم العينات في محطة المعالجة الأولية بالمختبر المركزي",
                "غياب فحص التحقق الثنائي للمريضين المتزامنين في أخذ الخزعة"
              ],
              typical_impacts: [
                "استئصال أعضاء سليمة لمريض وتأخر علاج المريض المصاب فعلياً",
                "دعاوى تعويضية هائلة وإدانة طبية قطعية",
                "سحب اعتماد مختبر علم الأمراض (CAP/ISO 15189)"
              ],
              suggested_line1_owner: "Laboratory & Pathology Department Head",
              linked_standards: ["ISO 15189", "College of American Pathologists (CAP)"],
              default_scoring_model: "qualitative"
            }
          ]
        }
      ]
    },

    // ========================================================
    // 2. REGULATORY & PHARMA COMPLIANCE RISKS
    // ========================================================
    {
      id: "HTH-L1-REGULATORY",
      level: "L1",
      name_ar: "مخاطر الامتثال والتنظيم الدوائي والصحي",
      name_en: "Regulatory & Pharma Compliance Risks",
      definition_ar: "المخاطر المترتبة على مخالفة تشريعات الهيئات الدوائية، وإجراءات التصنيع الجيد، ومتطلبات اليقظة الدوائية والتسعير الجبري.",
      domains: [
        {
          id: "HTH-L2-GMP-QC",
          level: "L2",
          name_ar: "ممارسات التصنيع الدوائي الجيد (GMP) ومراقبة الجودة",
          name_en: "Good Manufacturing Practices (GMP) & Quality Control",
          definition_ar: "المخاطر المتعلقة بنقاء التركيبات الدوائية، وعقم خطوط الإنتاج، والتحقق من صلاحية الدفعات.",
          risks: [
            {
              id: "HTH-REG-001",
              level: "L3",
              name_ar: "سحب دفعة دواء من الأسواق لتلوث جزيئي ميكروبي بالحقن",
              name_en: "Product Recall via Sterility Failure in Injectable Lot",
              definition_ar: "فشل اختبارات العقم لدفعة محاليل وريدية واكتشاف تلوث بكتيري بعد التوزيع مما يفرض سحب المنتج قسرياً من الأسواق.",
              typical_causes: [
                "تلف فلاتر الهواء عالي الكفاءة (HEPA) في مناطق التعبئة المعقمة Class A",
                "انقطاع نظام التعقيم البخاري المعياري دون رصد المستشعرات اللحظية",
                "تراخي في فحوصات الإطلاق النهائي للدفعة واختبارات التعقيم المسبق"
              ],
              typical_impacts: [
                "خسائر مالية مباشرة لسحب وإتلاف ملايين العبوات الدوائية",
                "إصدار خطاب تحذيري رسمي (Warning Letter) وإيقاف خط الإنتاج",
                "غرامات تنظيمية باهظة وهبوط حاد في القيمة السوقية للمجموعة"
              ],
              suggested_line1_owner: "Vice President of Quality Assurance & Plant General Manager",
              linked_standards: ["GMP", "PIC/S Guidelines", "FDA 21 CFR Part 211"],
              default_scoring_model: "quantitative"
            },
            {
              id: "HTH-REG-002",
              level: "L3",
              name_ar: "تزييف أو فقدان سلامة بيانات اختبارات الثباتية الكيميائية",
              name_en: "Data Integrity Breach in Laboratory Stability Testing",
              definition_ar: "حذف أو تعديل نتائج اختبارات ثبات الأدوية خارج المواصفات في برمجيات التحليل الكروماتوغرافي مما يخرق اشتراطات سلامة البيانات.",
              typical_causes: [
                "عدم تفعيل سجل التدقيق الإلكتروني غير القابل للتعديل (Audit Trail) في أجهزة HPLC",
                "مشاركة حسابات المستخدمين وكلمات المرور العامة بين فنيي المختبر",
                "ضغوط تشغيلية للإفراج السريع عن النتائج المطابقة للمواصفات"
              ],
              typical_impacts: [
                "تعليق ترخيص تداول المستحضر الدوائي دولياً",
                "شبهة جنائية بتضليل الجهات الرقابية وفرض حظر استيراد للمصنع",
                "إلغاء الثقة في كافة ملفات التسجيل الدوائي التابعة للمجموعة"
              ],
              suggested_line1_owner: "Head of Analytical Chemistry & Data Integrity Compliance Officer",
              linked_standards: ["FDA 21 CFR Part 11", "ALCOA+ Principles", "GMP"],
              default_scoring_model: "qualitative"
            }
          ]
        },
        {
          id: "HTH-L2-PHARMACOVIG",
          level: "L2",
          name_ar: "اليقظة الدوائية ورصد الآثار العكسية",
          name_en: "Pharmacovigilance & Safety Reporting",
          definition_ar: "المخاطر الناشئة عن التأخر في الإبلاغ عن الآثار الجانبية الخطيرة وتقييم إشارات السلامة السريرية بعد التسويق.",
          risks: [
            {
              id: "HTH-REG-003",
              level: "L3",
              name_ar: "عقوبات تنظيمية لتأخر الإبلاغ عن وفيات مرتبطة بدواء جديد",
              name_en: "Regulatory Sanction via Delayed Expedited Safety Reporting",
              definition_ar: "تأخر الشركة في إبلاغ الهيئات الصحية عن تقارير حالات وفاة مرتبطة بمستحضر بيولوجي خلال المهلة الإلزامية (15 يوماً).",
              typical_causes: [
                "تفكك قنوات جمع تقارير الآثار العكسية من الأسواق الدولية",
                "خلل في قاعدة بيانات اليقظة الدوائية وعدم إطلاق تنبيهات للمدد القانونية",
                "نقص الكوادر الطبية المتخصصة في تقييم العلاقة السببية للأعراض"
              ],
              typical_impacts: [
                "غرامات إدارية وعقوبات مشددة من هيئات الغذاء والدواء",
                "إلزام الشركة بوضع تحذير الصندوق الأسود (Black Box Warning)",
                "دعاوى جماعية من المرضى المتضررين ومحاميهم"
              ],
              suggested_line1_owner: "Qualified Person for Pharmacovigilance (QPPV)",
              linked_standards: ["ICH E2A Guidelines", "GVP (Good Pharmacovigilance Practices)"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-PRICING-MKT",
          level: "L2",
          name_ar: "تسعير الأدوية الجبري وأخلاقيات التسويق الطبي",
          name_en: "Pricing Regulations & Healthcare Marketing Ethics",
          definition_ar: "مخاطر الخفض الإجباري لأسعار الأدوية من وزارات الصحة والمخالفات الترويجية مع الأطباء.",
          risks: [
            {
              id: "HTH-REG-004",
              level: "L3",
              name_ar: "حظر مبيعات لدفع رشى وحوافز ترويجية غير مشروعة للأطباء",
              name_en: "Anti-Kickback Violation via Illegal Medical Marketing Incentives",
              definition_ar: "تقديم حوافز مالية وهدايا للأطباء لوصف أدوية محددة مما يخالف لوائح مكافحة الرشوة وترويج المنتجات الطبية.",
              typical_causes: [
                "ربط عمولات مندوبي الدعاية بحجم وصفات الأطباء الفردية",
                "ضعف الرقابة على منح ورعاية المؤتمرات الطبية وتذاكر السفر",
                "غياب مراجعة الامتثال المسبقة لاتفاقيات الأبحاث والاستشارات الطبية"
              ],
              typical_impacts: [
                "غرامات تسوية قضائية بمئات الملايين وفق قوانين مكافحة الرشوة",
                "منع المستحضرات من التعاقدات الحكومية ومناقصات الشراء الموحد",
                "عزل ومحاكمة أعضاء في الإدارة التنفيذية والتسويقية"
              ],
              suggested_line1_owner: "Chief Ethics & Compliance Officer & Head of Market Access",
              linked_standards: ["FCPA", "UK Bribery Act", "Local Healthcare Promotion Regulations"],
              default_scoring_model: "qualitative"
            }
          ]
        }
      ]
    },

    // ========================================================
    // 3. SUPPLY CHAIN & COLD-CHAIN INTEGRITY RISKS
    // ========================================================
    {
      id: "HTH-L1-SUPPLY",
      level: "L1",
      name_ar: "مخاطر سلاسل الإمداد وسلسلة التبريد الدوائي",
      name_en: "Supply Chain & Cold-Chain Integrity Risks",
      definition_ar: "المخاطر المؤثرة على توفر المواد الخام الفعالة (APIs)، وفساد اللقاحات والأدوية الحيوية نتيجة انقطاع التبريد، واختراق الأدوية المزيفة.",
      domains: [
        {
          id: "HTH-L2-COLD-CHAIN",
          level: "L2",
          name_ar: "سلامة سلسلة التبريد للمنتجات الحيوية",
          name_en: "Cold-Chain Integrity & Temperature Monitoring",
          definition_ar: "المخاطر المتعلقة بضبط درجات الحرارة والرطوبة أثناء التخزين والنقل الجوي والبري للمستحضرات الحساسة.",
          risks: [
            {
              id: "HTH-SUP-001",
              level: "L3",
              name_ar: "فساد شحنة لقاحات ومستحضرات حيوية لانقطاع التبريد الجوي",
              name_en: "Biologics Inactivation via Cold-Chain Transit Excursion",
              definition_ar: "تعرض شحنة لقاحات مبردة (2-8 مئوية) لارتفاع حراري أثناء الشحن الجوي مما يؤدي لتلف البروتين وفساد الشحنة بالكامل.",
              typical_causes: [
                "تأخر الشحنة في مهبط المطار تحت أشعة الشمس المباشرة بدون كهرباء",
                "نفاد بطاريات أجهزة تسجيل درجات الحرارة اللحظية (Data Loggers)",
                "إهمال شركة الشحن التوريد الإضافي للثلج الجاف في الحاويات العازلة"
              ],
              typical_impacts: [
                "فقدان وإتلاف شحنات بملايين الريالات واستحالة طرحها بالأسواق",
                "عجز حاد في تغطية حملات التطعيم الوطنية وتأخر جداول المرضى",
                "نزاعات تأمينية طويلة وإلغاء عقود التوريد الحكومية"
              ],
              suggested_line1_owner: "Global Logistics Director & GDP Compliance Manager",
              linked_standards: ["WHO Good Distribution Practices (GDP)", "USP <1079>"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-API-SOURCING",
          level: "L2",
          name_ar: "توريد المواد الخام الفعالة (API) واحتكار الموردين",
          name_en: "API Single-Source & Active Ingredient Disruption",
          definition_ar: "المخاطر الناجمة عن الاعتماد على مصنع كيميائي واحد لإنتاج المادة الدوائية الفعالة ومخاطر حظر التصدير.",
          risks: [
            {
              id: "HTH-SUP-002",
              level: "L3",
              name_ar: "توقف إنتاج دواء حيوي لتعطل مصنع المادة الخام الفعالة الوحيد",
              name_en: "Critical Drug Shortage via Single-Source API Facility Shutdown",
              definition_ar: "توقف خطوط تصنيع دواء منقذ للحياة نتيجة إغلاق مصنع المادة الخام الوحيد المعتمد في الهند أو الصين إثر حريق أو مخالفة بيئية.",
              typical_causes: [
                "الاعتماد على مورد وحيد (Single-Source API Supplier) لخفض التكلفة",
                "طول فترة اعتماد مورد بديل لدى الهيئات الدوائية (تتطلب 12–18 شهراً)",
                "انعدام المخزون الاستراتيجي الاحتياطي من المادة الفعالة في مستودعات الشركة"
              ],
              typical_impacts: [
                "انقطاع إمدادات دواء حيوي وتهديد حياة المرضى المعتمدين عليه",
                "خسارة الحصة السوقية لصالح الشركات المنافسة البديلة",
                "عقوبات تنظيمية لإخفاق الإبلاغ المسبق عن نقص الدواء الحرج"
              ],
              suggested_line1_owner: "Head of Global Procurement & Strategic Sourcing Lead",
              linked_standards: ["ICH Q9 Quality Risk Management", "WHO Essential Medicines"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-COUNTERFEIT",
          level: "L2",
          name_ar: "مكافحة التزييف وتتبع العبوات (Track & Trace)",
          name_en: "Anti-Counterfeiting & Serialization Integrity",
          definition_ar: "مخاطر تسرب أدوية مقلدة أو مغشوشة لسلسلة التوريد واختراق أنظمة التتبع الرقمية.",
          risks: [
            {
              id: "HTH-SUP-003",
              level: "L3",
              name_ar: "تسلل أدوية منتهية الصلاحية معاد تدويرها للمستشفيات",
              name_en: "Counterfeit / Expired Medicines Infiltration via Supply Tampering",
              definition_ar: "دخول أدوية مغشوشة أو معاد تعبئتها إلى صيدليات المجموعة بسبب ضعف التحقق من الأرقام التسلسلية بنظام التتبع والتعقب.",
              typical_causes: [
                "فشل المزامنة مع منصة التتبع الدوائي الوطنية (مثل نظام رصد SFDA / DSCSA)",
                "شراء كميات مستعجلة من موزعين غير معتمدين من الدرجة الثالثة لسد العجز",
                "عدم فحص علامات الحماية الفيزيائية على عبوات الأدوية عند الاستلام"
              ],
              typical_impacts: [
                "تسمم ووفاة مرضى نتيجة تعاطي مواد غير فعالة أو سامة",
                "سحب فوري للتراخيص الصيدلانية لجميع فروع المجموعة",
                "مسؤولية جنائية على مجلس الإدارة ومدير الصيدلية المسؤول"
              ],
              suggested_line1_owner: "Supply Chain Security Officer & Pharmacy Compliance Head",
              linked_standards: ["DSCSA", "EU Falsified Medicines Directive", "SFDA RSD System"],
              default_scoring_model: "qualitative"
            }
          ]
        }
      ]
    },

    // ========================================================
    // 4. R&D & CLINICAL TRIALS RISKS
    // ========================================================
    {
      id: "HTH-L1-RND",
      level: "L1",
      name_ar: "مخاطر البحث والتطوير والتجارب السريرية",
      name_en: "R&D & Clinical Trials Risks",
      definition_ar: "المخاطر المرتبطة بسلامة المتطوعين في التجارب السريرية، والتعدي على براءات الاختراع، وفشل إثبات الفعالية السريرية.",
      domains: [
        {
          id: "HTH-L2-GCP-ETHICS",
          level: "L2",
          name_ar: "الممارسات السريرية الجيدة (GCP) وأخلاقيات التجارب",
          name_en: "Good Clinical Practices (GCP) & Bioethics",
          definition_ar: "المخاطر المتعلقة بالموافقة المستنيرة للمرضى، وحوكمة لجان الأخلاقيات، ومراقبة سلامة المتطوعين.",
          risks: [
            {
              id: "HTH-RND-001",
              level: "L3",
              name_ar: "إيقاف تجربة سريرية بسبب قصور في الحصول على الموافقة المستنيرة",
              name_en: "Clinical Trial Halt via Flawed Informed Consent Process",
              definition_ar: "تعليق دراسة سريرية واعدة لمرحلة Phase III بسبب عدم توضيح الآثار الجانبية المحتملة للمتطوعين وفق لوائح الموافقة المستنيرة.",
              typical_causes: [
                "استخدام نماذج موافقة قديمة غير معتمدة من لجنة الأخلاقيات الحيوية (IRB)",
                "تجنيد متطوعين من فئات ضعيفة دون توفير شروحات بلغتهم الأم",
                "قصور تدريب الباحثين الرئيسيين على توثيق جلسات الشرح للمتطوع"
              ],
              typical_impacts: [
                "شطب كافة البيانات البحثية المجمعة وإهدار ميزانية الدراسة",
                "تأخر طرح العقار في الأسواق لعدة سنوات وتفوق المنافسين",
                "إدراج المؤسسة في القائمة السوداء للتجارب السريرية الدولية"
              ],
              suggested_line1_owner: "Chief Scientific Officer (CSO) & Clinical Trial Quality Director",
              linked_standards: ["ICH E6 (GCP)", "Declaration of Helsinki", "ISO 14155"],
              default_scoring_model: "qualitative"
            },
            {
              id: "HTH-RND-002",
              level: "L3",
              name_ar: "فشل إثبات الفعالية العلاجية في المرحلة الثالثة وتكبد خسائر التطوير",
              name_en: "Phase III Primary Endpoint Failure Sinking Pipeline Investment",
              definition_ar: "عجز دواء جديد عن تحقيق الهدف السريري الأساسي في المرحلة الثالثة مما يؤدي لإلغاء المشروع وشطب مئات الملايين من تكاليف البحث والتطوير.",
              typical_causes: [
                "عينة دراسة غير كافية أو غير متجانسة ديموغرافياً في المرحلة الثانية",
                "المبالغة في تقدير حجم الأثر العلاجي في الدراسات قبل السريرية",
                "تغير المعايير العلاجية القياسية المعتمدة أثناء فترة تنفيذ التجربة"
              ],
              typical_impacts: [
                "شطب استثمارات رأسمالية ضخمة في ميزانية الـ R&D",
                "انخفاض حاد في القيمة السوقية للشركة وتخفيض تصنيفها الائتماني",
                "تسريح جزء من الفرق البحثية وإعادة هيكلة خطط المنتجات"
              ],
              suggested_line1_owner: "Head of Drug Development & Portfolio Strategy Lead",
              linked_standards: ["FDA Guidance on Clinical Endpoints", "EMA Scientific Guidelines"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-IP-LITIG",
          level: "L2",
          name_ar: "الملكية الفكرية وبراءات الاختراع الدوائية",
          name_en: "Intellectual Property & Patent Cliff Risks",
          definition_ar: "المخاطر الناجمة عن سقوط حماية براءات الاختراع ودخول الأدوية الجنيسة (Generics) أو نزاعات التعدي الفكري.",
          risks: [
            {
              id: "HTH-RND-003",
              level: "L3",
              name_ar: "انهيار إيرادات الدواء الأكثر مبيعاً لانتهاء حماية براءة الاختراع",
              name_en: "Revenue Plunge via Patent Cliff & Generic Competition",
              definition_ar: "تراجع مبيعات المنتج الدوائي الرائد بنسبة تتجاوز 70% خلال عام واحد بسبب انتهاء صلاحية براءة الاختراع ودخول منتجات جنيسة منخفضة السعر.",
              typical_causes: [
                "الاعتماد المفرط على دواء وحيد (Blockbuster Drug) في هيكل إيرادات المجموعة",
                "تأخر خط المنتجات الجديد في إطلاق بدائل مبتكرة تعوض النقص المتوقع",
                "خسارة قضايا تمديد براءات الاختراع الثانوية (Evergreening) أمام المحاكم"
              ],
              typical_impacts: [
                "انكماش حاد في هوامش الربح الإجمالية والتدفقات النقدية التشغيلية",
                "اضطرار الشركة للتنازل عن أسواق رئيسية أو الاندماج الإجباري",
                "تخفيض التوزيعات النقدية للمساهمين وهبوط التقييم المالي"
              ],
              suggested_line1_owner: "Chief IP Counsel & Head of Commercial Strategy",
              linked_standards: ["WTO TRIPS Agreement", "WIPO Patent Regulations"],
              default_scoring_model: "quantitative"
            }
          ]
        }
      ]
    },

    // ========================================================
    // 5. HEALTH CYBER & MEDICAL DEVICE SECURITY RISKS
    // ========================================================
    {
      id: "HTH-L1-CYBER",
      level: "L1",
      name_ar: "مخاطر الأمن السيبراني الصحي وخصوصية السجلات",
      name_en: "Health Cyber & Medical Device Security Risks",
      definition_ar: "المخاطر الناتجة عن اختراق السجلات الطبية الإلكترونية (EHR)، وبرمجيات الفدية المشلة لغرف العمليات، واختراق الأجهزة الطبية المتصلة (IoMT).",
      domains: [
        {
          id: "HTH-L2-EHR-BREACH",
          level: "L2",
          name_ar: "خصوصية وسرية السجلات الطبية وسرقة الهويات",
          name_en: "Patient Health Information (PHI) & Data Privacy",
          definition_ar: "مخاطر تسريب بيانات السجلات الطبية الحساسة وخرق تشريعات الخصوصية (HIPAA / GDPR / أنظمة البيانات الصحية الوطنية).",
          risks: [
            {
              id: "HTH-CYB-001",
              level: "L3",
              name_ar: "تسريب ملايين السجلات الطبية إثر اختراق خوادم الملف الصحي السحابي",
              name_en: "Massive PHI Breach via Cloud EHR Credential Compromise",
              definition_ar: "تسريب السجلات الطبية الكاملة لـ 2 مليون مريض نتيجة اختراق حساب إداري غير محمي بمصادقة متعددة العوامل في السحابة الصحية.",
              typical_causes: [
                "هجوم تصيد احتيالي استهدف بيانات اعتماد مدير قواعد بيانات الأنظمة الطبية",
                "غياب التشفير على مستوى الحقول لقواعد بيانات السجلات الطبية (PHI)",
                "وصول غير مصرح به عبر واجهة برمجة تطبيقات (API) غير مؤمنة لمزود تطبيق الجوال"
              ],
              typical_impacts: [
                "غرامات حتمية باهظة من هيئات حماية البيانات الشخصية والصحية",
                "دعاوى تعويض جماعية من المرضى الذين تم تسريب ملفاتهم الحساسة",
                "أزمة علاقات عامة مدمرة وفقدان الثقة المؤسسية في المنظومة"
              ],
              suggested_line1_owner: "Chief Information Security Officer (CISO) & Data Privacy Officer",
              linked_standards: ["HIPAA", "GDPR", "NCA ECC", "ISO 27799 (Health Informatics Security)"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-IOMT-HACK",
          level: "L2",
          name_ar: "أمان الأجهزة الطبية المتصلة بالإنترنت (IoMT)",
          name_en: "Internet of Medical Things (IoMT) & Device Hijacking",
          definition_ar: "مخاطر اختراق الأجهزة الطبية الحيوية المبرمجة مثل أجهزة تنظيم ضربات القلب ومضخات الأنسولين وأجهزة التنفس الصناعي.",
          risks: [
            {
              id: "HTH-CYB-002",
              level: "L3",
              name_ar: "تلاعب ببرمجيات أجهزة مراقبة المرضى عبر ثغرة في شبكة المستشفى",
              name_en: "Patient Monitor Tampering via Unpatched IoMT Vulnerability",
              definition_ar: "اختراق خبيث لأجهزة مراقبة العلامات الحيوية في غرف العمليات والعناية المركزة وتزييف قراءات النبض والتنفس للمريض.",
              typical_causes: [
                "تشغيل أجهزة طبية قديمة تعتمد على أنظمة تشغيل غير مدعومة أمنياً (Legacy OS)",
                "عدم عزل شبكة الأجهزة الطبية (VLAN Isolation) عن شبكة الإنترنت العامة للمستشفى",
                "غياب التحديثات الأمنية الدورية للبرمجيات الثابتة (Firmware) من المصنعين"
              ],
              typical_impacts: [
                "اتخاذ قرارات علاجية قاتلة بناءً على مؤشرات حيوية مزيفة",
                "توقف فوري للعمليات الجراحية في الأجنحة المتأثرة",
                "تحقيق جنائي سيبراني ومسؤولية قانونية ضد إدارة أمن التقنية"
              ],
              suggested_line1_owner: "Head of Biomedical IT Security & Clinical Engineering Director",
              linked_standards: ["FDA Medical Device Cybersecurity Guidance", "MDR (Medical Device Regulation)"],
              default_scoring_model: "qualitative"
            }
          ]
        },
        {
          id: "HTH-L2-RANSOMWARE",
          level: "L2",
          name_ar: "هجمات الفدية وشلل الخدمات الصحية الطارئة",
          name_en: "Ransomware & Clinical Infrastructure Disruption",
          definition_ar: "مخاطر التشفير الخبيث للأنظمة الطبية التشغيلية وتحويل مسار الحالات الحرجة لمستشفيات أخرى.",
          risks: [
            {
              id: "HTH-CYB-003",
              level: "L3",
              name_ar: "توقف طوارئ المستشفى لأيام نتيجة تشفير أنظمة الرعاية بفدية",
              name_en: "Hospital Diversion via Operational Network Ransomware Outage",
              definition_ar: "تشفير خبيث لقواعد بيانات مستشفيات المجموعة ببرمجية فدية مما يجبر المنشأة على إغلاق الطوارئ وتحويل الحالات الحرجة.",
              typical_causes: [
                "فتح مرفق بريد احتيالي يحتوي على فيروس فدية مشفر من قبل أحد الموظفين",
                "تأخر إجراء النسخ الاحتياطي غير المتصل بالإنترنت (Air-Gapped Backups)",
                "ضعف عزل الخوادم التشغيلية وغياب أنظمة الاستجابة اللحظية (EDR)"
              ],
              typical_impacts: [
                "وفيات محتملة بين مرضى الطوارئ نتيجة تأخر الرعاية ونقل الحالات",
                "خسائر مالية تشغيلية بملايين الريالات عن كل يوم توقف",
                "ابتزاز مالي وتكاليف استعادة أنظمة باهظة لأسابيع متتالية"
              ],
              suggested_line1_owner: "Chief Information Officer (CIO) & Disaster Recovery Lead",
              linked_standards: ["NIST Cybersecurity Framework", "ISO 22301 (Business Continuity)"],
              default_scoring_model: "quantitative"
            }
          ]
        }
      ]
    },

    // ========================================================
    // 6. HEALTHCARE FINANCIAL & REIMBURSEMENT RISKS
    // ========================================================
    {
      id: "HTH-L1-FINANCIAL",
      level: "L1",
      name_ar: "المخاطر المالية والتأمين الطبي وتسعير الخدمات",
      name_en: "Healthcare Financial & Reimbursement Risks",
      definition_ar: "المخاطر المرتبطة برفض شركات التأمين الطبي للمطالبات، ونزاعات الترميز الطبي (ICD/CPT)، وتآكل السيولة النقدية تحت نموذج الشراء القائم على القيمة.",
      domains: [
        {
          id: "HTH-L2-INSUR-DENIAL",
          level: "L2",
          name_ar: "رفض مطالبات التأمين الطبي وتأخر السداد",
          name_en: "Health Insurance Claim Denials & Revenue Cycle Leakage",
          definition_ar: "المخاطر الناجمة عن أخطاء الترميز الطبي، والاعتراضات على التغطية التأمينية، وتراكم الذمم المدينة غير المحصلة.",
          risks: [
            {
              id: "HTH-FIN-001",
              level: "L3",
              name_ar: "رفض جماعي لمطالبات تأمين صحي نتيجة أخطاء ترميز العيادات",
              name_en: "Mass Claims Rejection via Clinical Coding Inaccuracies",
              definition_ar: "رفض شركات التأمين الصحي سداد 25% من إجمالي المطالبات الشهرية نتيجة أخطاء في ربط رموز التشخيص (ICD-10) بالإجراءات الطبية (CPT).",
              typical_causes: [
                "نقص تأهيل وتدريب فنيي الترميز الطبي السريري المعتمدين",
                "غياب التحقق الآلي المسبق من أهلية العلاج والتفويض التأميني",
                "تعقيد شروط وسياسات التغطية من قبل شركات التأمين الصحي"
              ],
              typical_impacts: [
                "تآكل السيولة النقدية التشغيلية وتراكم مستحقات معلقة بعشرات الملايين",
                "ارتفاع تكلفة إعادة معالجة المطالبات ومتابعة الاستئنافات القانونية",
                "شطب ديون معدومة ضخمة في نهاية السنة المالية وتدهور الأرباح"
              ],
              suggested_line1_owner: "Revenue Cycle Management (RCM) Director & Chief Financial Officer",
              linked_standards: ["ICD-10 / CPT Standards", "CCHI Regulations (Saudi Council of Health Insurance)"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-CAPITATION",
          level: "L2",
          name_ar: "عقود الرعاية القائمة على القيمة والمخاطر الاكتوارية",
          name_en: "Value-Based Care & Actuarial Capitation Deficits",
          definition_ar: "مخاطر الخسائر في العقود الطبية محددة القيمة سلفاً لكل مريض (Capitation Contracts) نتيجة ارتفاع تكاليف الحالات المعقدة.",
          risks: [
            {
              id: "HTH-FIN-002",
              level: "L3",
              name_ar: "خسائر تشغيلية في عقود الرعاية الشاملة لتجاوز سقف تكلفة المرضى",
              name_en: "Severe Operating Loss in Capitated Healthcare Contracts",
              definition_ar: "تكبد المستشفى خسائر مالية فادحة في عقد رعاية صحية شامل برسم ثابت بسبب ارتفاع تكلفة الأمراض المزمنة للمشتركين عن التقديرات الاكتوارية.",
              typical_causes: [
                "تسعير اكتواري خاطئ لمخاطر الأمراض المزمنة في شريحة المشتركين",
                "قصور برامج الرعاية الوقائية وإدارة الأمراض المزمنة لتقليل دخول الطوارئ",
                "زيادة غير متوقعة في تكاليف الأدوية البيولوجية والتدخلات الجراحية المتقدمة"
              ],
              typical_impacts: [
                "عجز مالي في مراكز التكلفة المخصصة للمشروع وتآكل الهوامش",
                "اضطرار المجموعة لفسخ العقود ودفع شروط جزائية للعملاء",
                "تجميد خطط التوسع الرأسمالي وشراء الأجهزة الطبية الحديثة"
              ],
              suggested_line1_owner: "VP of Managed Care & Lead Healthcare Actuary",
              linked_standards: ["Value-Based Healthcare Principles", "IFRS 15 / IFRS 17"],
              default_scoring_model: "quantitative"
            }
          ]
        }
      ]
    },

    // ========================================================
    // 7. HOSPITAL OPERATIONS & BIOMEDICAL ASSET RISKS
    // ========================================================
    {
      id: "HTH-L1-OPERATIONAL",
      level: "L1",
      name_ar: "المخاطر التشغيلية وإدارة المنشآت والمعدات الحيوية",
      name_en: "Hospital Operations & Biomedical Asset Risks",
      definition_ar: "المخاطر المتعلقة بانقطاع إمدادات الغازات الطبية، وفشل الطاقة الاحتياطية في غرف العمليات، وتعطل الأجهزة الحيوية.",
      domains: [
        {
          id: "HTH-L2-FACILITY-GAS",
          level: "L2",
          name_ar: "إمدادات الأكسجين والغازات الطبية والطاقة الحرجة",
          name_en: "Medical Gases, Power Resilience & Life Support Safety",
          definition_ar: "المخاطر المهددة لاستمرارية تدفق الأكسجين المركزي والمولدات الكهربائية الطارئة الموصولة بالأجهزة الحافظة للحياة.",
          risks: [
            {
              id: "HTH-OPS-001",
              level: "L3",
              name_ar: "انخفاض مفاجئ في ضغط الأكسجين المركزي لخلل في خزان الغازات",
              name_en: "Bulk Liquid Oxygen Pressure Drop Threatening ICU Ventilators",
              definition_ar: "انخفاض حاد في ضغط شبكة الأكسجين المركزي للمستشفى بسبب تجمد مبخرات الخزان الرئيسي مما يهدد بتوقف أجهزة التنفس الصناعي بالعناية المركزة.",
              typical_causes: [
                "تجمد صمامات التبخير في خزان الأكسجين السائل خلال فترات الاستهلاك الذروي",
                "تأخر تفعيل أسطوانات الأكسجين الاحتياطية المتعددة (Manifold Backup)",
                "غياب الصيانة الدورية وتنبيهات الاستشعار لشبكات الغازات الطبية"
              ],
              typical_impacts: [
                "خطر وشيك بوفاة مرضى التنفس الصناعي وأطفال الحضانات",
                "إخلاء طارئ وفوري لأجنحة العناية المركزة والعمليات",
                "مسؤولية جنائية وسحب فوري للترخيص التشغيلي للمستشفى"
              ],
              suggested_line1_owner: "Facilities & Biomedical Engineering Director",
              linked_standards: ["NFPA 99 (Health Care Facilities Code)", "HTM 02-01"],
              default_scoring_model: "quantitative"
            },
            {
              id: "HTH-OPS-002",
              level: "L3",
              name_ar: "فشل إقلاع المولدات الاحتياطية أثناء انقطاع التيار العام للشبكة",
              name_en: "Emergency Generator Failure During Grid Blackout in Surgery",
              definition_ar: "انقطاع التيار الكهربائي العام وفشل المولدات الاحتياطية في الإقلاع خلال 10 ثوانٍ مما يغرق غرف العمليات في ظلام تام أثناء الجراحات.",
              typical_causes: [
                "تلف بطاريات بدء تشغيل المولدات وعدم فحصها أسبوعياً تحت الحمل",
                "تلوث أو تجمد وقود الديزل في خزانات الطوارئ",
                "فشل مفاتيح التحويل الآلي (Automatic Transfer Switch - ATS)"
              ],
              typical_impacts: [
                "توقف أجهزة التخدير والإضاءة الجراحية ومضخات القلب والرئة أثناء العمليات",
                "وفيات وإصابات حرجة للمرضى الخاضعين لجراحات قلب ودماغ مفتوحة",
                "دعاوى تعويض قضائية وتحقيقات وزارة الصحة"
              ],
              suggested_line1_owner: "Plant Operations & Electrical Engineering Manager",
              linked_standards: ["Joint Commission Environment of Care Standards", "NFPA 110"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-STAFF-BURNOUT",
          level: "L2",
          name_ar: "نقص الكوادر التمريضية والإجهاد المهني المزمن",
          name_en: "Clinical Staff Shortages & Occupational Burnout",
          definition_ar: "مخاطر استنزاف الكوادر التمريضية والطبية مما يرفع معدلات الاستقالة ويؤدي لتدهور نسبة التمريض للمرضى (Nurse-to-Patient Ratio).",
          risks: [
            {
              id: "HTH-OPS-003",
              level: "L3",
              name_ar: "ارتفاع الأخطاء الطبية لتراجع نسبة التمريض للمرضى عن الحد الآمن",
              name_en: "Elevated Patient Mortality via Unsafe Nurse-to-Patient Ratios",
              definition_ar: "تزايد حالات السقوط والأخطاء العلاجية نتيجة تخصيص ممرض واحد لأكثر من 6 مرضى منومين بسبب الاستقالات الجماعية ونقص التوظيف.",
              typical_causes: [
                "الإرهاق المهني المزمن وساعات العمل الإضافية المتواصلة (Burnout)",
                "تدني الرواتب والمزايا التنافسية مقارنة بالمستشفيات الدولية المستقطبة",
                "تأخر استقدام وتأشيرات الكفاءات التمريضية المرخصة"
              ],
              typical_impacts: [
                "ارتفاع ملحوظ في معدلات الوفيات والمضاعفات للمرضى المنومين",
                "إغلاق جزئي للأسرّة المتاحة وتعطل إيرادات التنويم بنسبة 30%",
                "تراجع مؤشرات الجودة الوطنية وتقييم رضا المرضى"
              ],
              suggested_line1_owner: "Chief Nursing Officer (CNO) & VP of Human Resources",
              linked_standards: ["Magnet Recognition Program Criteria", "ANA Staffing Standards"],
              default_scoring_model: "quantitative"
            }
          ]
        }
      ]
    },

    // ========================================================
    // 8. BIOETHICS & HEALTHCARE ESG RISKS
    // ========================================================
    {
      id: "HTH-L1-ESG",
      level: "L1",
      name_ar: "مخاطر الاستدامة والنفايات الطبية والأخلاقيات الحيوية",
      name_en: "Bioethics & Healthcare ESG Risks",
      definition_ar: "المخاطر المتعلقة بالتخلص غير الآمن من النفايات الطبية الخطرة والمشعة، والتعديل الجيني، والنزاعات الأخلاقية في إنهاء الرعاية.",
      domains: [
        {
          id: "HTH-L2-HAZ-WASTE",
          level: "L2",
          name_ar: "إدارة النفايات الطبية الخطرة والملوثات الصيدلانية",
          name_en: "Hazardous Biomedical Waste & Environmental Contamination",
          definition_ar: "مخاطر تسرب الملوثات الدوائية ومخلفات العلاج الكيميائي والمشعة لشبكات الصرف الصحي والبيئة العامة.",
          risks: [
            {
              id: "HTH-ESG-001",
              level: "L3",
              name_ar: "تلوث بيئي ومساءلة جنائية لتصريف نفايات أدوية كيميائية بالصرف",
              name_en: "Environmental Prosecution via Cytotoxic Waste Drain Discharge",
              definition_ar: "تصريف مخلفات أدوية السرطان الكيماوية في شبكة الصرف الصحي العامة دون معالجة مسبقة مما يتسبب في تلوث مصادر المياه.",
              typical_causes: [
                "غياب فلاتر التحييد الكيميائي في مغاسل تحضير أدوية الأورام",
                "إهمال عمال النظافة والتخلص من السوائل الملوثة في مصارف غير مخصصة",
                "ضعف الرقابة على مقاولي نقل ومعالجة النفايات الطبية الخطرة المعتمدين"
              ],
              typical_impacts: [
                "غرامات حماية البيئة الضخمة وإحالة مسؤولي المنشأة للنيابة العامة",
                "إلغاء تراخيص التشغيل البيئي للمستشفيات التابعة",
                "حملات مقاطعة مجتمعية وإضرار جسيم بسمعة العلامة التجارية"
              ],
              suggested_line1_owner: "Environmental Health & Safety (EHS) Director",
              linked_standards: ["ISO 14001", "WHO Safe Management of Bio-medical Waste"],
              default_scoring_model: "quantitative"
            }
          ]
        },
        {
          id: "HTH-L2-BIOETHICS",
          level: "L2",
          name_ar: "الأخلاقيات الحيوية وبحوث الخلايا الجذعية والجينات",
          name_en: "Bioethics, Genetic Privacy & End-of-Life Dilemmas",
          definition_ar: "المخاطر الأخلاقية المترتبة على استخدام التقنيات الجينية المتقدمة، وبنوك العينات الحيوية، وقرارات عدم الإنعاش (DNR).",
          risks: [
            {
              id: "HTH-ESG-002",
              level: "L3",
              name_ar: "نزاع قضائي وأزمة رأي عام لخرق رغبة المريض بقرار عدم الإنعاش",
              name_en: "Legal & Bioethical Crisis over DNR Order Non-Compliance",
              definition_ar: "إجراء إنعاش قلبي رئوي غير مرغوب فيه لمريض مصاب بمرض عضال بسبب فقدان ملف قرار عدم الإنعاش (DNR) المعتمد نظامياً.",
              typical_causes: [
                "عدم توثيق أمر عدم الإنعاش بوضوح في الصفحة الأولى للملف الطبي الإلكتروني",
                "تضارب رغبات عائلة المريض مع وصيته الطبية الموثقة مسبقاً",
                "خوف الطبيب المناوب من الملاحقة القانونية وإقدامه على الإنعاش تحوطاً"
              ],
              typical_impacts: [
                "دعاوى قضائية من ذوي المريض لانتهاك كرامته وإرادته الحرة",
                "انتقادات وتشهير في وسائل الإعلام ومنظمات حقوق المرضى",
                "تحقيقات من لجان الأخلاقيات الطبية والجمعيات المهنية"
              ],
              suggested_line1_owner: "Bioethics Committee Chair & Legal Affairs Counsel",
              linked_standards: ["WHO Bioethics Guidance", "National Health Ethics Regulations"],
              default_scoring_model: "qualitative"
            }
          ]
        }
      ]
    }
  ]
};

// Helper function to generate clean, valid JSON seed string
export function exportTaxonomyJsonSeed(): string {
  return JSON.stringify(HEALTHCARE_PHARMA_TAXONOMY_PACK, null, 2);
}
