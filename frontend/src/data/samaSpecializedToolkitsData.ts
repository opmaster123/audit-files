// =========================================================================
// SAMA SPECIALIZED BANKING & CYBERSECURITY TOOLKITS MASTER DATASET
// Compliant with Saudi Central Bank (SAMA) Regulations & Frameworks:
// SAMA CSF, SAMA BCM, SAMA VAPT, SAMA Triad Unified, NCA+SAMA, SAMA+PDPL
// =========================================================================

export interface SAMASubControl {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  domain: string;
  subDomain: string;
  description: string;
  mandatoryLevel: "إلزامي مصرفي حرج" | "إلزامي رقابي أساسي" | "إرشادي ومتقدم";
  requiredEvidence: string[];
  complianceStatus: "ممتثل بالكامل ✓" | "ممتثل جزئياً ⚠" | "فجوة قيد المعالجة ✗";
  maturityLevel: 1 | 2 | 3 | 4 | 5;
  remediationPlan: string;
  responsibleRole: string;
  slaDays: number;
}

export interface SAMAToolkitDetail {
  id: string;
  code: string;
  nameArabic: string;
  nameEnglish: string;
  authority: string;
  version: string;
  scope: string;
  domainsCount: number;
  subControlsCount: number;
  summary: string;
  keyPillars: {
    title: string;
    description: string;
    controlsCount: number;
  }[];
  subControls: SAMASubControl[];
  implementationGuide: {
    phase: string;
    title: string;
    tasks: string[];
  }[];
  officialDeliverables: {
    type: "policy" | "matrix" | "register" | "report";
    title: string;
    extension: "docx" | "xlsx";
    filename: string;
    description: string;
  }[];
}

export const SAMA_6_SPECIALIZED_TOOLKITS: SAMAToolkitDetail[] = [
  // ==========================================
  // 1. SAMA CSF TOOLKIT
  // ==========================================
  {
    id: "SAMA-CSF-DETAIL",
    code: "SAMA CSF",
    nameArabic: "SAMA CSF Toolkit (إطار الأمن السيبراني للبنك المركزي)",
    nameEnglish: "SAMA Cyber Security Framework Toolkit",
    authority: "البنك المركزي السعودي (SAMA)",
    version: "SAMA CSF v1.2 المحدث",
    scope: "كافة البنوك والمصارف، شركات التمويل، شركات التأمين، والمؤسسات المالية المرخصة في المملكة",
    domainsCount: 4,
    subControlsCount: 68,
    summary: "الإطار الرقابي الملزم من البنك المركزي السعودي لضمان سلامة القطاع المالي والمصرفي وحماية الأصول السيبرانية والبيانات المالية عبر 4 مجالات رئيسية (الحوكمة، الدفاع، الصمود، ومخاطر الطرف الثالث).",
    keyPillars: [
      { title: "1. حوكمة الأمن السيبراني (Cybersecurity Governance)", description: "إشراف مجلس الإدارة، إدارة المخاطر السيبرانية المصرفية، الهيكل المستقل لـ CISO، ومطابقة ضوابط سويفت SWIFT CSP", controlsCount: 18 },
      { title: "2. الدفاع السيبراني المصرفي (Cybersecurity Defense)", description: "حماية الأنظمة المصرفية الأساسية Core Banking، التشفير HSM، حماية واجهات المصرفية المفتوحة Open Banking APIs، وإدارة PAM", controlsCount: 26 },
      { title: "3. صمود الخدمات والعمليات (Cybersecurity Resilience)", description: "مركز العمليات المصرفية SOC على مدار 24/7، الاستجابة للحوادث السيبرانية وإشعار SAMA خلال 4 ساعات، وخطط التعافي", controlsCount: 14 },
      { title: "4. مخاطر الطرف الثالث وسلاسل الإمداد (Third-Party Security)", description: "حوكمة التعهيد المصرفي Outsourcing، ضوابط الحوسبة السحابية المالية، وتقييم أمان شركات التقنية المالية FinTech", controlsCount: 10 }
    ],
    subControls: [
      {
        id: "SAMA-CSF-1-1",
        code: "CSF-GOV-01",
        title: "حوكمة الأمن السيبراني وإشراف مجلس الإدارة واللجان",
        titleEn: "Cybersecurity Governance & Board Oversight",
        domain: "حوكمة الأمن السيبراني",
        subDomain: "القيادة والتنظيم",
        description: "يجب على مجلس إدارة المنشأة المالية اعتماد استراتيجية وسياسات الأمن السيبراني ومراجعة تقارير المخاطر السيبرانية ربع السنوية.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["استراتيجية الأمن السيبراني المعتمدة من المجلس", "محاضر اجتماعات لجنة المخاطر بالمجلس", "تقارير مؤشرات الأداء السيبراني KRI/KPI"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تحديث سنوي مستمر ورفع تقرير الحوكمة الرقابي إلى البنك المركزي",
        responsibleRole: "رئيس قطاع الأمن السيبراني (CISO) ولجنة المجلس",
        slaDays: 30
      },
      {
        id: "SAMA-CSF-1-2",
        code: "CSF-GOV-02",
        title: "الامتثال لبرنامج أمن عملاء سويفت (SWIFT CSP/CSCF)",
        titleEn: "SWIFT Customer Security Programme Compliance",
        domain: "حوكمة الأمن السيبراني",
        subDomain: "الأنظمة المالية الدولية",
        description: "الامتثال الكامل لكافة الضوابط الإلزامية الصادرة عن SWIFT CSCF وإجراء التقييم المستقل السنوي ورفعه لبوابة سويفت والبنك المركزي.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["تقرير التدقيق المستقل لـ SWIFT CSP", "شهادة الاعتماد السنوية في بوابة سويفت", "مصفوفة العزل الصارم لمنطقة SWIFT Zone"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تنفيذ الفحص السنوي المستقل قبل موعد التجديد بـ 60 يوماً",
        responsibleRole: "مدير أمن البنية التحتية وسويفت",
        slaDays: 45
      },
      {
        id: "SAMA-CSF-2-1",
        code: "CSF-DEF-01",
        title: "أمن واجهات برمجة التطبيقات للمصرفية المفتوحة (Open Banking APIs)",
        titleEn: "Open Banking API Security & FAPI Standards",
        domain: "الدفاع السيبراني المصرفي",
        subDomain: "أمن التطبيقات والواجهات",
        description: "تطبيق معايير الأمان المتقدمة FAPI 1.0/2.0 والتشفير من طرف لطرف mTLS وحماية بوابات الربط مع شركات الفنتك المرخصة.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["شهادات مطابقة FAPI", "سجلات اختبارات الاختراق للبوابات المصرفية", "تقارير تقييم مصادقة mTLS و OAuth 2.0"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تفعيل الترقية لمعيار FAPI 2.0 المحدث لكافة واجهات الشركاء",
        responsibleRole: "مهندس أمن واجهات البرمجة API Security Architect",
        slaDays: 60
      },
      {
        id: "SAMA-CSF-2-2",
        code: "CSF-DEF-02",
        title: "إدارة الوصول المميز وتوثيق العمليات المصرفية (PAM & HSM)",
        titleEn: "Privileged Access Management & Core HSM Hardening",
        domain: "الدفاع السيبراني المصرفي",
        subDomain: "الهوية والتشفير",
        description: "عزل الجلسات الإدارية للأنظمة المصرفية وسداد وسريع عبر حلول PAM وتسجيل الجلسات واستخدام أجهزة التشفير HSM المصنفة FIPS 140-2/3.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["سياسة إدارة الوصول المميز PAM", "تقارير تدقيق مفاتيح التشفير HSM", "تسجيلات الجلسات الحساسة للأنظمة الأساسية"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "استكمال ربط خوادم قواعد بيانات المعاملات اللاتمركزية مع نظام PAM وإلغاء الحسابات المشتركة",
        responsibleRole: "مدير الهويات والوصول السيبراني (IAM/PAM)",
        slaDays: 40
      },
      {
        id: "SAMA-CSF-3-1",
        code: "CSF-RES-01",
        title: "مركز العمليات المصرفية السيبرانية والإشعار الفوري بالحوادث (SOC & SAMA Notification)",
        titleEn: "24/7 Financial SOC & Mandatory SAMA 4-Hour Notification",
        domain: "صمود الخدمات والعمليات",
        subDomain: "الاستجابة للحوادث",
        description: "تشغيل مركز مراقبة وتحليل SOC على مدار الساعة مع الالتزام بالإبلاغ الفوري للبنك المركزي السعودي عن الحوادث الجسيمة خلال 4 ساعات كحد أقصى.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["سجل تشغيل مركز العمليات SOC", "نموذج إشعار SAMA الرسمي بالحوادث", "محاكاة دورية لسيناريوهات الاختراق المصرفي"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "ربط موجزات استخبارات التهديدات المالية CTI آلياً مع منصة SOAR",
        responsibleRole: "مدير مركز العمليات السيبرانية (SOC Lead)",
        slaDays: 15
      },
      {
        id: "SAMA-CSF-4-1",
        code: "CSF-TP-01",
        title: "حوكمة مخاطر التعهيد المصرفي ومزودي الخدمات السحابية (Outsourcing & Cloud)",
        titleEn: "Banking Outsourcing & Financial Cloud Compliance",
        domain: "مخاطر الطرف الثالث وسلاسل الإمداد",
        subDomain: "التعهيد والخدمات السحابية",
        description: "الامتثال لتعليمات البنك المركزي الخاصة بالتعهيد (Outsourcing Rules) والحصول على عدم ممانعة SAMA قبل نقل البيانات الحساسة أو استخدام السحابة.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["سجل التعهيد المصرفي المحدث", "خطابات عدم ممانعة SAMA الرسمية", "تقارير التدقيق الأمني لمزودي الخدمات السحابية (SOC 2 Type II)"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "استكمال تدقيق الموردين من الفئة الأولى (Tier 1 Vendors) وتحديث ملاحق عقود الأمن السيبراني",
        responsibleRole: "مسؤول مخاطر الطرف الثالث (TPRM Lead)",
        slaDays: 45
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: حوكمة الامتثال والتقييم الذاتي",
        title: "Baseline Audit & SAMA Self-Assessment",
        tasks: [
          "تعبئة مصفوفة التقييم الذاتي المعتمدة من SAMA وتحديد الفجوات الحرجة",
          "فحص عزل منطقة سويفت SWIFT Zone والتحقق من اشتراطات CSCF الإلزامية",
          "مراجعة سجل التعهيد والتأكد من خطابات عدم الممانعة لكافة الخدمات الحساسة"
        ]
      },
      {
        phase: "المرحلة الثانية: تعزيز الدفاعات والتحكم بالوصول المميز",
        title: "Core Defense Hardening & Privileged Security",
        tasks: [
          "تطبيق حلول PAM الشاملة على خوادم Core Banking وشبكات المقاصة والمدفوعات",
          "تدقيق مفاتيح التشفير المصرفية وإدارتها وفق أعلى معايير أجهزة HSM",
          "تحصين واجهات المصرفية المفتوحة وربطها مع معايير الأمان المتقدمة FAPI"
        ]
      },
      {
        phase: "المرحلة الثالثة: الأتمتة وصمود العمليات والاستجابة الفورية",
        title: "Resilience, Threat Intel & SAMA Reporting",
        tasks: [
          "تفعيل خطة الإشعار الفوري بحوادث SAMA عبر بوابة المصرفية الرقمية",
          "تنفيذ اختبارات الجاهزية السيبرانية المشتركة مع فرق الاستجابة للبنك المركزي",
          "إعداد التقرير السنوي للامتثال السيبراني ورفعه لمجلس الإدارة وسما"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "مصفوفة الامتثال الشاملة لإطار SAMA CSF المحدث",
        extension: "xlsx",
        filename: "SAMA_CSF_Compliance_Master_Matrix_v1.2.xlsx",
        description: "جدول بيانات متكامل لكافة ضوابط SAMA CSF الـ 68 مع مؤشرات النضج وأدلة التدقيق وخطط المعالجة."
      },
      {
        type: "policy",
        title: "الدليل التنظيمي والسياسات المصرفية للأمن السيبراني SAMA CSF",
        extension: "docx",
        filename: "SAMA_CSF_Cybersecurity_Policy_Manual.docx",
        description: "وثيقة السياسات واللوائح المصرفية المعتمدة لحوكمة الأمن السيبراني وإدارة مخاطر التعهيد وحماية البيانات المالية."
      },
      {
        type: "report",
        title: "تقرير الفحص والتقييم السنوي للامتثال الرقابي لـ SAMA",
        extension: "docx",
        filename: "SAMA_Annual_Cybersecurity_Assurance_Report.docx",
        description: "النموذج الرسمي لتقرير المراجعة السنوية المستقلة المرفوع لمجلس الإدارة والبنك المركزي السعودي."
      }
    ]
  },

  // ==========================================
  // 2. SAMA BCM TOOLKIT
  // ==========================================
  {
    id: "SAMA-BCM-DETAIL",
    code: "SAMA BCM",
    nameArabic: "SAMA BCM Toolkit (إطار استمرارية الأعمال للبنك المركزي)",
    nameEnglish: "SAMA Business Continuity Management Framework Toolkit",
    authority: "البنك المركزي السعودي (SAMA)",
    version: "SAMA BCM Framework 2023",
    scope: "القطاع المصرفي، شركات المدفوعات وأنظمة البنية التحتية المالية الوطنية",
    domainsCount: 4,
    subControlsCount: 52,
    summary: "أداة متخصصة لتطبيق ومراقبة اشتراطات استمرارية الأعمال المصرفية والصمود التشغيلي (Operational Resilience)، وضمان بقاء الأنظمة الحيوية (سداد، سريع، مدى، الصرافات) ضمن حدود زمن التعافي المستهدف RTO/RPO المعتمدة.",
    keyPillars: [
      { title: "1. حوكمة الاستمرارية وتحليل الأثر (BCM Governance & BIA)", description: "سياسة الاستمرارية، تحليل الأثر على الأعمال BIA، وتحديد الخدمات البنكية الحرجة وأهداف التعافي RTO/RPO", controlsCount: 14 },
      { title: "2. استراتيجيات التعافي ومراكز البيانات (DR Strategies & Active-Active)", description: "مراكز البيانات المزدوجة المتزامنة Active-Active، استمرارية المقاصة والتسويات والمدفوعات الفورية", controlsCount: 16 },
      { title: "3. إدارة الأزمات والاتصال الطارئ (Crisis Management & SAMA Escalation)", description: "فريق إدارة الأزمات المصرفية CMT، بروتوكول إشعار SAMA خلال 60 دقيقة في حالات التوقف، والاتصال المؤسسي", controlsCount: 12 },
      { title: "4. التمارين والمحاكاة الحية (Live Simulation & Unannounced Drills)", description: "تمارين التحويل الفعلي لحركة المعاملات إلى الموقع البديل (Full Live Failover)، واختبارات الصمود السيبراني", controlsCount: 10 }
    ],
    subControls: [
      {
        id: "SAMA-BCM-1-1",
        code: "BCM-BIA-01",
        title: "تحليل الأثر على الأعمال المصرفية (BIA) وتحديد مستويات RTO/RPO الحرجة",
        titleEn: "Banking Business Impact Analysis & Strict RTO/RPO Thresholds",
        domain: "حوكمة الاستمرارية وتحليل الأثر",
        subDomain: "تحليل الأثر BIA",
        description: "إجراء تحليل دوري للأثر المصرفي وتحديد زمن التعافي المستهدف (RTO <= 2 ساعة للأنظمة الحيوية) ونقطة التعافي (RPO = صفر للمعاملات المالية).",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["تقرير BIA المعتمد سنوياً", "سجل تصنيف الأنظمة والخدمات المصرفية الحرجة Tier 1", "مصفوفة أهداف التعافي RTO/RPO"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة دورية نصف سنوية لخدمات المدفوعات الرقمية الجديدة",
        responsibleRole: "مدير استمرارية الأعمال (BCM Manager)",
        slaDays: 30
      },
      {
        id: "SAMA-BCM-2-1",
        code: "BCM-DR-01",
        title: "بنية مراكز البيانات المتزامنة والتكرار الآلي (Active-Active Data Centers)",
        titleEn: "Synchronous Replication & Zero-Loss Active-Active Architecture",
        domain: "استراتيجيات التعافي ومراكز البيانات",
        subDomain: "البنية التحتية والتعافي",
        description: "توفير موقع كوارث بديل DR مستقل جغرافياً ومجهز بتقنيات المزامنة اللحظية بدون فقد للبيانات المصرفية وتكرار الاتصال بأنظمة المدفوعات الوطنية.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["مخططات البنية التحتية للمركز البديل DR", "سجلات المزامنة المتزامنة لقواعد البيانات", "شهادات جاهزية خطوط الاتصال المزدوجة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "إجراء فحص سعة استيعاب الموقع البديل دورياً",
        responsibleRole: "رئيس البنية التحتية وتقنية المعلومات (IT Head)",
        slaDays: 45
      },
      {
        id: "SAMA-BCM-3-1",
        code: "BCM-CRISIS-01",
        title: "إدارة الأزمات المصرفية والإشعار الإلزامي لـ SAMA خلال 60 دقيقة",
        titleEn: "Crisis Command Protocol & 60-Minute SAMA Major Incident Escalation",
        domain: "إدارة الأزمات والاتصال الطارئ",
        subDomain: "إدارة الأزمات",
        description: "تفعيل غرفة عمليات الأزمات المصرفية فور حدوث انقطاع غير مخطط والالتزام بإرسال الإشعار الأولي المعتمد للبنك المركزي خلال 60 دقيقة.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["ميثاق فريق إدارة الأزمات CMT", "بروتوكول التواصل مع البنك المركزي", "سجلات الحوادث السابقة وأوقات الإشعار"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تحديث قائمة الاتصال الطارئ لضباط الاتصال المصرفي مع سما",
        responsibleRole: "رئيس لجنة إدارة الأزمات (CMT Lead)",
        slaDays: 15
      },
      {
        id: "SAMA-BCM-4-1",
        code: "BCM-TEST-01",
        title: "تمرين التحويل الحي الشامل غير المعلن للموقع البديل (Live Failover Drill)",
        titleEn: "Annual Unannounced Live Production Failover Drill",
        domain: "التمارين والمحاكاة الحية",
        subDomain: "الاختبارات الميدانية",
        description: "تنفيذ تمرين تحويل حي فعلي لكافة العمليات والأنظمة المصرفية إلى موقع الكوارث أثناء ساعات العمل التشغيلية وقياس الأداء تحت إشراف المراقبين.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["تقرير تمرين التحويل الحي السنوي", "محاضر قياس زمن التحويل RTO الفعلي", "خطة الدروس المستفادة والاعتماد التنفيذي"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "جدولة تمرين التحويل الميداني المفاجئ للنصف الثاني تحت إشراف لجنة المراجعة",
        responsibleRole: "مدير DR & BCM الميداني",
        slaDays: 60
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: تقييم BIA وتحديد أزمنة التعافي المستهدفة",
        title: "BIA Assessment & Critical Services Identification",
        tasks: [
          "تحديد العمليات والأنظمة المصرفية ذات الحرجية القصوى (سريع، مدى، سداد، Core Banking)",
          "اعتماد مؤشرات RTO و RPO من مجلس الإدارة واللجنة التنفيذية",
          "مراجعة سلاسل الإمداد ومزودي خدمات الاتصال والطاقة والربط المالي"
        ]
      },
      {
        phase: "المرحلة الثانية: بناء خطط التعافي والجاهزية المتوازية",
        title: "DRP Development & Redundant Infrastructure",
        tasks: [
          "تجهيز خطط التعافي من الكوارث DRP لكافة التطبيقات والأنظمة البنكية",
          "التحقق من تزامن قواعد بيانات المعاملات اللحظية مع الموقع البديل",
          "اعتماد إجراءات العمل اليدوية البديلة في حال تعطل الأنظمة الإلكترونية"
        ]
      },
      {
        phase: "المرحلة الثالثة: تمارين المحاكاة الحية وإشعار SAMA",
        title: "Live Failover Simulations & Crisis Communication",
        tasks: [
          "إجراء تمرين تحويل حي شامل وموثق بالفيديو وسجلات المعاملات",
          "فحص جاهزية قنوات الإشعار الرقمية مع البنك المركزي السعودي",
          "إعداد التقرير النهائي ورفعه للبنك المركزي قبل انتهاء العام المالي"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "مصفوفة استمرارية الأعمال المصرفية وتحليل الأثر BIA",
        extension: "xlsx",
        filename: "SAMA_BCM_BIA_Recovery_Matrix.xlsx",
        description: "مصفوفة تفصيلية لحساب أوقات التعافي RTO/RPO لجميع الخدمات المصرفية ونقاط الاعتماد المتبادل."
      },
      {
        type: "policy",
        title: "دليل خطط استمرارية الأعمال والتعافي من الكوارث المصرفية DRP",
        extension: "docx",
        filename: "SAMA_BCM_Policy_and_DR_Plan.docx",
        description: "الدليل الشامل لإجراءات تشغيل الموقع البديل وخطة إدارة الأزمات المعتمدة من المجلس."
      },
      {
        type: "report",
        title: "تقرير نتائج تمرين التحويل الحي السنوي لموقع الكوارث",
        extension: "docx",
        filename: "SAMA_Annual_Live_Failover_Report.docx",
        description: "تقرير المخرجات والمقاييس الميدانية لتمرين التحويل المباشر المرفوع للبنك المركزي."
      }
    ]
  },

  // ==========================================
  // 3. SAMA VAPT TOOLKIT
  // ==========================================
  {
    id: "SAMA-VAPT-DETAIL",
    code: "SAMA VAPT",
    nameArabic: "SAMA VAPT Toolkit (إطار اختبارات الاختراق للبنك المركزي)",
    nameEnglish: "SAMA Vulnerability Assessment & Penetration Testing Framework",
    authority: "البنك المركزي السعودي (SAMA)",
    version: "SAMA VAPT Framework v2.0",
    scope: "القطاع المصرفي، بوابات الدفع الإلكتروني، تطبيقات الأجهزة الذكية والخدمات المصرفية المفتوحة",
    domainsCount: 4,
    subControlsCount: 48,
    summary: "أداة متخصصة لتنفيذ ومراقبة عمليات التقييم المستمر للثغرات واختبارات الاختراق المصرفية المتقدمة (Threat-Led Penetration Testing - TLPT)، ومحاكاة الفريق الأحمر Red Teaming، وتتبع فترات المعالجة الإلزامية (Remediation SLA) المفروضة من البنك المركزي.",
    keyPillars: [
      { title: "1. اختبارات الاختراق الموجهة بالتهديدات (Threat-Led Pen Testing - TLPT)", description: "محاكاة هجمات متقدمة APT وفريق أحمر Red Team وفق أطر استخبارات التهديدات المصرفية المعتمدة", controlsCount: 12 },
      { title: "2. فحص الثغرات المستمر للبنية والتطبيقات (Continuous VA Scanning)", description: "الفحص الدوري الأسبوعي والشهري للشبكات والخوادم، واجهات Open Banking، وتطبيقات الهواتف الذكية", controlsCount: 14 },
      { title: "3. أمان دورة حياة تطوير البرمجيات (Secure SDLC & DevSecOps)", description: "الفحص الثابت للكود SAST، والفحص الديناميكي DAST، والتحقق من مكتبات المصدر المفتوح SCA قبل النشر", controlsCount: 12 },
      { title: "4. معالجة الثغرات والتقارير الرقابية (Remediation SLAs & Reporting)", description: "معالجة الثغرات الحرجة خلال 48 ساعة، والعالية خلال 14 يوماً، وتزويد SAMA بتقارير الإغلاق الدورية", controlsCount: 10 }
    ],
    subControls: [
      {
        id: "SAMA-VAPT-1-1",
        code: "VAPT-TLPT-01",
        title: "تنفيذ اختبارات الفريق الأحمر الموجهة بالتهديدات المصرفية (TLPT / Red Teaming)",
        titleEn: "Annual Threat-Led Penetration Testing (TLPT) & Red Team Simulation",
        domain: "اختبارات الاختراق الموجهة بالتهديدات",
        subDomain: "الفريق الأحمر والاختراق المتقدم",
        description: "إجراء تمرين سنوي شامل للفريق الأحمر بواسطة جهة استشارية مرخصة ومستقلة لمحاكاة سيناريوهات اختراق معقدة تستهدف البنية الحيوية للبنك.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["تقرير TLPT النهائي الصادر من جهة مستقلة", "مصفوفة سيناريوهات الهجوم المحاكية لـ MITRE ATT&CK", "خطة العمل التصحيحية لاعتماد المجلس"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "متابعة إغلاق الملاحظات المصنفة كمتوسطة ومتقدمة في تقرير الفريق الأحمر",
        responsibleRole: "مدير اختبارات الأمان والتقييم (Offensive Security Lead)",
        slaDays: 30
      },
      {
        id: "SAMA-VAPT-2-1",
        code: "VAPT-SCAN-01",
        title: "الفحص المستمر لثغرات التطبيقات المصرفية والهواتف الذكية وواجهات API",
        titleEn: "Continuous Vulnerability Scanning for Banking Apps & APIs",
        domain: "فحص الثغرات المستمر للبنية والتطبيقات",
        subDomain: "تقييم الثغرات الدوري",
        description: "فحص آلي مستمر لجميع الأصول والواجهات الخارجية وتطبيقات الجوال ضد أحدث الثغرات والتأكد من خلوها من مخاطر OWASP Top 10 و Mobile Top 10.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["سجلات الفحص الأسبوعي للثغرات", "تقارير تدقيق تطبيقات الجوال (iOS / Android)", "سجل الأصول الممسوحة رقمياً"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "توسيع التغطية الآلية لتشمل البيئات السحابية الهجينة",
        responsibleRole: "مهندس تقييم الثغرات (Vulnerability Analyst)",
        slaDays: 14
      },
      {
        id: "SAMA-VAPT-3-1",
        code: "VAPT-SDLC-01",
        title: "فحص أمان الشيفرة البرمجية وتكامل DevSecOps قبل الإنتاج",
        titleEn: "Secure Code Review (SAST/DAST) & CI/CD DevSecOps Quality Gates",
        domain: "أمان دورة حياة تطوير البرمجيات",
        subDomain: "أمن التطبيقات",
        description: "حظر نشر أي تحديث برمجي أو منتج مصرفي في بيئة الإنتاج ما لم يجتز بوابات فحص الأمان الآلية SAST/DAST/SCA بنسبة 100% للثغرات الحرجة والعالية.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["بوابات الجودة في خطوط أنابيب CI/CD", "تقارير فحص الكود المصدري SAST لكل إصدار", "شهادات الفحص الأمني للمنتجات قبل الإطلاق"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "دمج الفحص الآلي لمكتبات الطرف الثالث SBOM في كافة المشاريع",
        responsibleRole: "قائد أمان التطبيقات (DevSecOps Lead)",
        slaDays: 20
      },
      {
        id: "SAMA-VAPT-4-1",
        code: "VAPT-SLA-01",
        title: "الالتزام بأوقات معالجة الثغرات الإلزامية (SAMA Remediation SLAs)",
        titleEn: "Strict SAMA Remediation SLA Compliance (Critical <= 48h, High <= 14d)",
        domain: "معالجة الثغرات والتقارير الرقابية",
        subDomain: "إدارة المعالجة والمتابعة",
        description: "معالجة وإغلاق الثغرات المصنفة حرجة (Critical) خلال 48 ساعة، والثغرات العالية (High) خلال 14 يوماً مع إعادة الفحص والتوثيق الرسمي للبنك المركزي.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["سجل تتبع معالجة الثغرات وإغلاقها", "تقارير إعادة الفحص والتحقق Retest Reports", "مؤشرات الالتزام باتفاقيات الخدمة SLA"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "أتمتة إسناد تذاكر المعالجة لفرق التطوير والبنية التحتية مع تصعيد آلي للتأخير",
        responsibleRole: "مدير معالجة الثغرات والمخاطر السيبرانية",
        slaDays: 2
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: أتمتة الفحص الشامل واكتشاف الأصول",
        title: "Continuous Automated Scanning & Asset Discovery",
        tasks: [
          "تفعيل أدوات الفحص التلقائي لكافة النطاقات والبوابات والأنظمة المالية",
          "فحص تطبيقات الهاتف الجوال والمصرفية المفتوحة دورياً ضد معايير OWASP",
          "إنشاء سجل موحد للثغرات وتصنيفها وفق معيار CVSS v3.1/v4.0"
        ]
      },
      {
        phase: "المرحلة الثانية: اختبارات الاختراق المتقدمة والفريق الأحمر",
        title: "Red Teaming & Threat-Led Penetration Testing",
        tasks: [
          "التعاقد مع جهة مستقلة متخصصة ومصرحة لتنفيذ تمرين TLPT السنوي",
          "محاكاة هجمات سلاسل الإمداد واستغلال الهويات والوصول المميز",
          "توثيق كافة سيناريوهات الاختراق وتقديم تقرير مفصل للجنة التنفيذية"
        ]
      },
      {
        phase: "المرحلة الثالثة: الإغلاق السريع وإعادة الفحص وإشعار SAMA",
        title: "Rapid Remediation, Retesting & SAMA Submission",
        tasks: [
          "إغلاق الثغرات الحرجة فوراً والتحقق من الترقيع عبر إعادة الفحص الفوري",
          "إعداد تقرير الإغلاق المالي لرفعه لبوابة الرقابة المصرفية في سما",
          "تضمين مؤشرات أداء الثغرات في التقرير السنوي للرقابة الداخلية"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "سجل تتبع ومصفوفة معالجة ثغرات SAMA VAPT و SLAs",
        extension: "xlsx",
        filename: "SAMA_VAPT_Remediation_Tracker_and_SLA_Matrix.xlsx",
        description: "جدول بيانات رقابي لمتابعة أعمار الثغرات وحساب مدد الالتزام باشتراطات البنك المركزي."
      },
      {
        type: "policy",
        title: "لائحة ومنهجية اختبارات الاختراق وتقييم الثغرات المصرفية",
        extension: "docx",
        filename: "SAMA_VAPT_Methodology_and_Testing_Policy.docx",
        description: "منهجية الفحص الشامل، نطاق اختبارات الفريق الأحمر، وضوابط السلامة أثناء الاختبار."
      },
      {
        type: "report",
        title: "التقرير التنفيذي لنتائج اختبارات الاختراق الشاملة TLPT",
        extension: "docx",
        filename: "SAMA_TLPT_Executive_PenTest_Report.docx",
        description: "النموذج الرسمي لتقرير الفريق الأحمر المرفوع لمجلس الإدارة وسلطات البنك المركزي."
      }
    ]
  },

  // ==========================================
  // 4. SAMA CSF + BCM + VAPT UNIFIED
  // ==========================================
  {
    id: "SAMA-TRIAD-UNIFIED-DETAIL",
    code: "SAMA Triad Unified",
    nameArabic: "SAMA CSF + BCM + VAPT Unified (الحزمة المصرفية الشاملة)",
    nameEnglish: "SAMA Banking Comprehensive Triad Framework (CSF + BCM + VAPT)",
    authority: "البنك المركزي السعودي (SAMA)",
    version: "SAMA Comprehensive Banking Triad 2024",
    scope: "القطاع المصرفي والمالي المتكامل والبنى التحتية الوطنية للمدفوعات",
    domainsCount: 6,
    subControlsCount: 168,
    summary: "محرك الربط والتكامل الثلاثي الأقوى في القطاع المصرفي السعودي الذي يجمع بين متطلبات الدفاع والحوكمة (CSF)، واستمرارية وصمود العمليات في الكوارث (BCM)، والاختبارات الهجومية المتقدمة وتقييم الثغرات (VAPT) في مصفوفة موحدة تمنع تشتت الجهود وتوحد خطط المعالجة الرقابية.",
    keyPillars: [
      { title: "1. الحوكمة والرقابة المصرفية المشتركة (Triad Governance)", description: "مواءمة متطلبات مجالس الإدارة ولجان المراجعة والمخاطر عبر أطر الدفاع والاستمرارية والاختبار", controlsCount: 30 },
      { title: "2. الدفاع والتحصين السيبراني الوقائي (Proactive Cyber Defense)", description: "الضوابط الوقائية لحماية الأنظمة المصرفية وسويفت والبيانات المشفرة وإدارة الهويات", controlsCount: 42 },
      { title: "3. الصمود والتعافي الفوري من الحوادث (Resilience & DR Failover)", description: "تكامل مراكز العمليات SOC مع خطط استمرارية الأعمال والتحويل الآلي عند الهجمات", controlsCount: 32 },
      { title: "4. التحقق الهجومي المستمر والاختبارات الحية (Offensive Validation)", description: "ربط نتائج اختبارات الاختراق والفريق الأحمر بخطط الطوارئ وسيناريوهات الاستجابة", controlsCount: 28 },
      { title: "5. إدارة سلاسل الإمداد ومخاطر الفنتك (FinTech & Vendor Triad)", description: "حوكمة مخاطر الموردين وشركات التكنولوجيا المالية وشركاء المصرفية المفتوحة", controlsCount: 20 },
      { title: "6. التقارير الرقابية الموحدة لـ SAMA (Unified SAMA Assurance)", description: "إعداد تقرير الرقابة الشامل والتقييم المشترك لرفعه للبنك المركزي في تقرير موحد", controlsCount: 16 }
    ],
    subControls: [
      {
        id: "TRIAD-01",
        code: "TRIAD-GOV-01",
        title: "المصفوفة الرقابية الموحدة للحوكمة المصرفية (CSF-BCM-VAPT Integration)",
        titleEn: "Unified Banking Regulatory Matrix & Integrated Oversight",
        domain: "الحوكمة والرقابة المصرفية المشتركة",
        subDomain: "الحوكمة الموحدة",
        description: "دمج متطلبات الحوكمة والمخاطر للأمن السيبراني واستمرارية الأعمال واختبارات الاختراق تحت مظلة لجنة مخاطر موحدة لتفادي ازدواجية التدقيق.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["ميثاق لجنة الحوكمة المصرفية الموحدة", "سجل المخاطر الموحد المتضمن CSF/BCM/VAPT", "تقارير المطابقة المشتركة لـ SAMA"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تحديث سنوي شامل للمصفوفة وربطها مع منظومة GRC الرقمية",
        responsibleRole: "مدير عام الحوكمة والمخاطر والالتزام (GRC Director)",
        slaDays: 30
      },
      {
        id: "TRIAD-02",
        code: "TRIAD-RES-01",
        title: "الربط الآلي بين رصد الهجمات (SOC/VAPT) وتفعيل خطط الطوارئ (BCM/DRP)",
        titleEn: "Automated Cyber-BCM Activation upon Critical Threat Detection",
        domain: "الصمود والتعافي الفوري من الحوادث",
        subDomain: "الاستجابة والصمود الميداني",
        description: "تفعيل بروتوكول تحويل الخدمات والأنظمة المصرفية آلياً إلى الموقع المعزول عند اكتشاف هجوم فدية أو اختراق حرج عبر مركز SOC أو تمرين الفريق الأحمر.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["إجراءات التشغيل القياسية للتكامل SOP-Cyber-BCM", "سجلات تمرين المحاكاة المشترك للطوارئ السيبرانية", "مخططات العزل الآلي للشبكات المصرفية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "اختبار سيناريو هجوم الفدية المصرفي الشامل نصف سنوياً",
        responsibleRole: "رئيس الاستجابة للحوادث ومدير BCM",
        slaDays: 45
      },
      {
        id: "TRIAD-03",
        code: "TRIAD-VAPT-01",
        title: "التحقق الهجومي الدوري من جاهزية الموقع البديل DR وبيئة التعافي",
        titleEn: "Offensive Security Assessment & Pen-Testing on DR & Backup Systems",
        domain: "التحقق الهجومي المستمر والاختبارات الحية",
        subDomain: "اختبار بيئات الكوارث",
        description: "إخضاع مركز بيانات الكوارث DR والنسخ الاحتياطية غير القابلة للتغيير (Immutable Backups) لاختبارات اختراق دورية مكثفة للتحقق من عدم قابليتها للإصابة.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["تقرير فحص أمان موقع الكوارث DR VAPT", "شهادة حماية النسخ غير القابلة للتغيير WORM", "تقارير اختبار محاكاة استعادة البيانات النظيفة"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "جدولة فحص أمني تفصيلي لمنظومة النسخ الاحتياطي السحابية والمحلية",
        responsibleRole: "مدير اختبارات الأمان ومدير البنية التحتية",
        slaDays: 30
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: الدمج المنهجي والمواءمة الرقابية",
        title: "Cross-Framework Integration & Unified Scoping",
        tasks: [
          "مطابقة ضوابط SAMA الثلاثية وإزالة التكرار الرقابي وتحديد الأدلة المشتركة",
          "توحيد لجان الإشراف ومواءمة سياسات الأمن السيبراني والاستمرارية والاختبارات",
          "تأسيس لوحة مؤشرات قياس موحدة (Unified Banking Triad Dashboard)"
        ]
      },
      {
        phase: "المرحلة الثانية: الربط العملياتي والاستجابة المتكاملة",
        title: "Operational Synergy & Cyber Resilience Workflows",
        tasks: [
          "دمج مسارات الاستجابة بين مركز SOC وفرق إدارة الأزمات واستمرارية الأعمال",
          "تطبيق سيناريوهات الفريق الأحمر الموجهة نحو اختبار إجراءات الصمود التشغيلي",
          "إخضاع بيئات DR لاختبارات أمان دورية للتأكد من مناعتها ضد الاختراق"
        ]
      },
      {
        phase: "المرحلة الثالثة: التقارير الموحدة والامتثال التام للبنك المركزي",
        title: "Unified Assurance & Regulatory Submission",
        tasks: [
          "توليد خطة المعالجة التصحيحية الموحدة (CAP) وتوزيع المهام على الفرق المعنية",
          "رفع التقرير الشامل الموحد للجنة المراجعة ومجلس الإدارة والبنك المركزي",
          "إجراء مراجعة دورية سنوية للحزمة المصرفية الشاملة"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "المصفوفة المصرفية الشاملة الموحدة (SAMA CSF + BCM + VAPT)",
        extension: "xlsx",
        filename: "SAMA_Comprehensive_Banking_Triad_Master_Matrix.xlsx",
        description: "مصفوفة متكاملة تضم 168 ضابطاً مصرفياً متقاطعاً مع تحديد الأدلة المشتركة وخطط المعالجة."
      },
      {
        type: "policy",
        title: "الدليل الموحد للحوكمة والصمود المصرفي الشامل SAMA Triad",
        extension: "docx",
        filename: "SAMA_Unified_Banking_Triad_Manual.docx",
        description: "الوثيقة التنظيمية الجامعة لسياسات الأمن السيبراني والاستمرارية واختبارات الاختراق."
      },
      {
        type: "report",
        title: "تقرير التأكيد الرقابي الشامل للامتثال المصرفي المرفوع لـ SAMA",
        extension: "docx",
        filename: "SAMA_Unified_Regulatory_Assurance_Report.docx",
        description: "التقرير الموحد الرسمي لنتائج التقييم الشامل لكافة أطر البنك المركزي السعودي."
      }
    ]
  },

  // ==========================================
  // 5. NCA ECC + SAMA CSF UNIFIED
  // ==========================================
  {
    id: "NCA-SAMA-HARMONIZATION-DETAIL",
    code: "NCA ECC + SAMA CSF",
    nameArabic: "NCA ECC + SAMA CSF Unified (التكامل الوطني والمصرفي)",
    nameEnglish: "National & Banking Cybersecurity Harmonization Framework",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA) & البنك المركزي السعودي (SAMA)",
    version: "National-Banking Harmonization Framework 2024",
    scope: "كافة البنوك والشركات المالية والمؤسسات الخاضعة للرقابة المزدوجة في المملكة",
    domainsCount: 5,
    subControlsCount: 142,
    summary: "إطار المواءمة والتكامل الوطني والمصرفي الذي يطابق بشكل دقيق بين ضوابط الهيئة الوطنية للأمن السيبراني (NCA ECC-2024) وضوابط البنك المركزي السعودي (SAMA CSF)، مما يلغي الازدواجية الرقابية، ويوضح المتطلبات التخصصية للقطاع المالي مقارنة بالمعيار الوطني العام.",
    keyPillars: [
      { title: "1. الحوكمة الوطنية والمصرفية المتكاملة (Harmonized Governance)", description: "التوفيق بين متطلبات استراتيجية NCA ولجان مجلس الإدارة ومتطلبات SAMA التخصصية", controlsCount: 28 },
      { title: "2. الدفاع السيبراني الشامل (Defense & Financial Hardening)", description: "مواءمة ضوابط حماية الأصول، الهويات، PAM، التشفير FIPS/HSM، وضوابط سويفت والمصرفية المفتوحة", controlsCount: 58 },
      { title: "3. الصمود ومشاركة التهديدات (Resilience & CTI Sharing)", description: "التكامل بين المركز الوطني الإرشادي للأمن السيبراني ومركز الاستجابة المالي و SOC", controlsCount: 24 },
      { title: "4. مخاطر سلاسل الإمداد والتعهيد (Third-Party & Banking Outsourcing)", description: "المواءمة بين ملحق عقود NCA للموردين وقواعد SAMA للتعهيد والخدمات السحابية", controlsCount: 18 },
      { title: "5. الحوسبة السحابية والأنظمة الحساسة (Cloud & Financial Systems)", description: "ضوابط تصنيف السحابة الوطنية وإرشادات استضافة البيانات المالية والمصرفية", controlsCount: 14 }
    ],
    subControls: [
      {
        id: "NCA-SAMA-01",
        code: "DUAL-GOV-01",
        title: "المطابقة المزدوجة لسياسات واستراتيجية الأمن السيبراني (NCA ECC vs SAMA CSF)",
        titleEn: "Dual-Compliance Cybersecurity Policy & Governance Harmonization",
        domain: "الحوكمة الوطنية والمصرفية المتكاملة",
        subDomain: "الحوكمة المزدوجة",
        description: "إعداد وثيقة سياسات موحدة تلبي متطلبات البند 1 في NCA ECC والمتطلب 1 في SAMA CSF دون أي تعارض قانوني أو إجرائي.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["مصفوفة المواءمة المعتمدة NCA-SAMA Mapping", "دليل السياسات الموحد المعتمد من المجلس", "سجل التوافق الرقابي المزدوج"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة دورية مشتركة للتحديثات الصادرة من كلا المنظمين",
        responsibleRole: "مدير الامتثال الرقابي المزدوج (Regulatory Compliance Lead)",
        slaDays: 30
      },
      {
        id: "NCA-SAMA-02",
        code: "DUAL-DEF-01",
        title: "حماية البيانات والتشفير المصرفي المتقدم (FIPS 140-3 & HSM / NCA-SAMA)",
        titleEn: "Advanced Cryptography & Key Management Dual Standard",
        domain: "الدفاع السيبراني الشامل",
        subDomain: "التشفير وإدارة المفاتيح",
        description: "تطبيق معايير التشفير المتوافقة مع ضوابط NCA DCC وضوابط SAMA CSF باستخدام أجهزة HSM عالية الموثوقية لحماية أسرار المعاملات.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["شهادات مطابقة أجهزة HSM", "سياسة إدارة دورة حياة المفاتيح التشفيرية", "تقارير فحص قنوات الاتصال المشفرة TLS 1.3"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "أتمتة تدوير الشهادات الرقمية والمفاتيح عبر حلول PKI المتطورة",
        responsibleRole: "كبير مهندسي التشفير وأمن البنية التحتية",
        slaDays: 45
      },
      {
        id: "NCA-SAMA-03",
        code: "DUAL-TP-01",
        title: "التوافق في تدقيق الموردين والتعهيد السحابي (NCA Supply Chain & SAMA Outsourcing)",
        titleEn: "Harmonized Vendor Risk Management & Cloud Governance",
        domain: "مخاطر سلاسل الإمداد والتعهيد",
        subDomain: "سلاسل الإمداد والتعهيد",
        description: "إلزام الموردين ومزودي الخدمات السحابية بمطابقة متطلبات الأمن السيبراني الوطنية والمالية مع اشتراط عدم الممانعة المسبقة.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["ملحق العقود الموحد للأمن السيبراني", "سجل تقييم مخاطر سلاسل الإمداد", "موافقات التعهيد المصرفي والسحابي"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "تحديث ملاحق عقود الموردين التقنيين لتضمين البنود الوطنية والمصرفية المدمجة",
        responsibleRole: "مسؤول مخاطر الموردين وسلاسل الإمداد",
        slaDays: 30
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: إجراء المطابقة التقاطعية (Cross-Mapping)",
        title: "National & Sectoral Baseline Mapping",
        tasks: [
          "مطابقة 114 ضابطاً من NCA ECC مع 68 ضابطاً من SAMA CSF",
          "تحديد الضوابط المصرفية الإضافية (مثل SWIFT, Open Banking, Instant Payments)",
          "إنشاء مستودع الأدلة الموحد لخدمة مراجعي NCA و SAMA في وقت واحد"
        ]
      },
      {
        phase: "المرحلة الثانية: توحيد آليات الفحص والمراجعة",
        title: "Unified Auditing & Control Evidence Repository",
        tasks: [
          "إجراء التدقيق الداخلي المشترك عبر قائمة فحص واحدة موحدة",
          "ربط نظام إدارة الأصول وإدارة الوصول المميز بمتطلبات كلا الإطارين",
          "تحديث سياسات الحوسبة السحابية لتتوافق مع إرشادات NCA وسما"
        ]
      },
      {
        phase: "المرحلة الثالثة: إصدار تقرير الامتثال الوطني المصرفي",
        title: "Dual Compliance Assurance & Executive Reporting",
        tasks: [
          "استخراج مؤشرات النضج الوطنية والمصرفية على لوحة قيادة موحدة",
          "إعداد خطة المعالجة التصحيحية (CAP) المشتركة وإسنادها للمالكين",
          "رفع التقارير المعتمدة للجهات الرقابية المختصة"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "مصفوفة التكامل والربط المتقاطع (NCA ECC-2024 vs SAMA CSF)",
        extension: "xlsx",
        filename: "NCA_ECC_vs_SAMA_CSF_Cross_Mapping_Master.xlsx",
        description: "جدول بيانات يوضح التطابق الدقيق بين الضوابط الوطنية والضوابط المصرفية مع تحديد الأدلة المشتركة."
      },
      {
        type: "policy",
        title: "دليل السياسات المتكامل للأمن السيبراني الوطني والمصرفي",
        extension: "docx",
        filename: "Dual_National_Banking_Cybersecurity_Policy.docx",
        description: "سياسة موحدة تلبي متطلبات الهيئة الوطنية للأمن السيبراني والبنك المركزي السعودي في وثيقة واحدة."
      },
      {
        type: "report",
        title: "تقرير الامتثال المزدوج والمطابقة الرقابية للجهات المالية",
        extension: "docx",
        filename: "Dual_Regulatory_Compliance_Assessment_Report.docx",
        description: "النموذج الرسمي لتقرير التدقيق الداخلي المشترك لإثبات الالتزام بمتطلبات الجهتين الرقابيتين."
      }
    ]
  },

  // ==========================================
  // 6. SAMA CSF + PDPL UNIFIED
  // ==========================================
  {
    id: "SAMA-PDPL-HARMONIZATION-DETAIL",
    code: "SAMA CSF + PDPL",
    nameArabic: "SAMA CSF + PDPL Unified (الأمن المصرفي وحماية البيانات الشخصية)",
    nameEnglish: "Banking Security & Personal Data Protection Harmonization",
    authority: "البنك المركزي السعودي (SAMA) & الهيئة السعودية للبيانات والذكاء الاصطناعي (SDAIA)",
    version: "Financial Data Protection Harmonization 2024",
    scope: "القطاع المالي والمصرفي والشركات المعالجة للبيانات المالية والشخصية للعملاء",
    domainsCount: 5,
    subControlsCount: 110,
    summary: "إطار المواءمة المتخصص في حماية البيانات المالية والشخصية لعملاء القطاع المصرفي، الذي يدمج متطلبات أمن البيانات والتشفير في إطار SAMA CSF مع أحكام نظام حماية البيانات الشخصية السعودي (PDPL) واللوائح الصادرة عن سدايا (SDAIA).",
    keyPillars: [
      { title: "1. حوكمة البيانات المصرفية والخصوصية (Privacy Governance & DPO)", description: "تعيين مسؤول حماية البيانات DPO، سياسة الخصوصية المصرفية، وسجل أنشطة المعالجة RoPA للعمليات المالية", controlsCount: 22 },
      { title: "2. الحقوق الرقمية وإدارة الموافقات (Consent & Data Subject Rights)", description: "إدارة موافقات العملاء الرقمية، آليات ممارسة الحقوق (الوصول، التصحيح، الإتلاف)، وحماية البيانات الائتمانية", controlsCount: 24 },
      { title: "3. أمن البيانات والتشفير ومنع التسريب (Data Security, HSM & DLP)", description: "تشفير البيانات المالية الحساسة أثناء النقل والتخزين، أنظمة منع تسريب البيانات DLP، وإخفاء الهوية Anonymization", controlsCount: 30 },
      { title: "4. نقل البيانات عبر الحدود ومخاطر السحابة (Cross-Border Data Transfer)", description: "ضوابط نقل البيانات المصرفية للخارج بموجب لوائح سدايا وبنك التسويات الدولية وعدم ممانعة SAMA", controlsCount: 16 },
      { title: "5. الإشعار المزدوج بانتهاكات البيانات (Dual Breach Notification 72h)", description: "بروتوكول الإشعار الفوري المشترك لسدايا (خلال 72 ساعة) والبنك المركزي (خلال 4 ساعات) في حال تسريب البيانات", controlsCount: 18 }
    ],
    subControls: [
      {
        id: "SAMA-PDPL-01",
        code: "PRIV-ROPA-01",
        title: "سجل أنشطة معالجة البيانات المصرفية (Financial Record of Processing - RoPA)",
        titleEn: "Banking Record of Processing Activities (RoPA) & Privacy Governance",
        domain: "حوكمة البيانات المصرفية والخصوصية",
        subDomain: "سجل المعالجة وحوكمة الخصوصية",
        description: "توثيق وتحديث سجل معالجة البيانات المالية والشخصية لكافة المنتجات المصرفية (الحسابات، البطاقات، القروض، الاستثمار) بموجب متطلبات PDPL و SAMA.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["سجل أنشطة المعالجة RoPA المعتمد", "تقييم أثر حماية البيانات DPIA للمنتجات الجديدة", "قرار تعيين مسؤول حماية البيانات DPO"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تحديث سجل RoPA عند إطلاق أي خدمة مصرفية رقمية جديدة",
        responsibleRole: "مسؤول حماية البيانات (DPO) ومدير الحوكمة",
        slaDays: 30
      },
      {
        id: "SAMA-PDPL-02",
        code: "PRIV-SEC-01",
        title: "تشفير البيانات المصرفية الحساسة ومنع التسريب (Banking DLP & Tokenization)",
        titleEn: "Sensitive Financial Data Encryption, Masking & DLP Enforcement",
        domain: "أمن البيانات والتشفير ومنع التسريب",
        subDomain: "أمن البيانات والتشفير",
        description: "تطبيق التشفير الشامل من طرف لطرف لبيانات بطاقات الدفع PCI-DSS واستبدال البيانات الحساسة برموز Tokenization وتفعيل أنظمة DLP على كافة القنوات.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["سياسة وضوابط تشفير البيانات وتشفير الحقول", "سجلات تفعيل أنظمة DLP للبريد والويب والنهايات الطرفية", "شهادات مطابقة PCI-DSS v4.0"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة دورية لقواعد اكتشاف البيانات المالية الحساسة على الشبكات",
        responsibleRole: "مهندس أمن البيانات (Data Protection Engineer)",
        slaDays: 30
      },
      {
        id: "SAMA-PDPL-03",
        code: "PRIV-BREACH-01",
        title: "بروتوكول الإشعار المزدوج بانتهاكات البيانات المصرفية (Dual 72h/4h Breach Escalation)",
        titleEn: "Dual Regulatory Data Breach Notification (SAMA 4h / SDAIA 72h)",
        domain: "الإشعار المزدوج بانتهاكات البيانات",
        subDomain: "الاستجابة لانتهاكات الخصوصية",
        description: "تفعيل خطة الاستجابة لحوادث تسريب البيانات المصرفية والالتزام بإشعار البنك المركزي خلال 4 ساعات وسدايا خلال 72 ساعة وإشعار أصحاب البيانات المتأثرين.",
        mandatoryLevel: "إلزامي مصرفي حرج",
        requiredEvidence: ["إجراءات الاستجابة لانتهاكات الخصوصية والبيانات", "نماذج الإشعار الرسمية لسدايا وسما", "سجل الحوادث والانتهاكات المسجلة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تنفيذ تمرين محاكاة تسريب بيانات عملاء مصرفيين لقياس زمن الإشعار",
        responsibleRole: "رئيس حماية البيانات وقائد مركز العمليات السيبرانية",
        slaDays: 15
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: مسح وتصنيف البيانات المصرفية وإعداد سجل RoPA",
        title: "Financial Data Discovery, Classification & RoPA",
        tasks: [
          "مسح آلي لقواعد البيانات المصرفية واكتشاف البيانات الشخصية والائتمانية",
          "تصنيف البيانات وتوثيق الأساس النظامي للمعالجة في سجل RoPA",
          "نشر وتحديث إشعار الخصوصية المصرفي المعتمد على القنوات الرقمية"
        ]
      },
      {
        phase: "المرحلة الثانية: تفعيل حقوق العملاء والتحكم بالتشفير",
        title: "Data Subject Rights & Technical Security Controls",
        tasks: [
          "تأسيس بوابة إلكترونية لإدارة طلبات حقوق أصحاب البيانات (DSR Portal)",
          "تطبيق تقنيات التشفير والترميز Tokenization على قواعد بيانات العملاء",
          "فحص ضوابط نقل البيانات المصرفية للخارج ومطابقتها مع لوائح سدايا وسما"
        ]
      },
      {
        phase: "المرحلة الثالثة: تقييم الأثر DPIA وبروتوكول الاستجابة للانتهاكات",
        title: "DPIA Assessments & Dual Breach Readiness",
        tasks: [
          "إجراء تقييم الأثر على حماية البيانات DPIA للمشاريع والتطبيقات المالية",
          "اختبار بروتوكول الإشعار المزدوج في حال وقوع تسريب بياني",
          "إصدار التقرير السنوي لحوكمة البيانات والامتثال لنظام PDPL"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "مصفوفة الامتثال الموحد لحماية البيانات المصرفية (SAMA CSF + PDPL)",
        extension: "xlsx",
        filename: "SAMA_CSF_and_PDPL_Financial_Privacy_Matrix.xlsx",
        description: "مصفوفة متكاملة لمطابقة ضوابط الأمن السيبراني المصرفي مع أحكام نظام حماية البيانات الشخصية."
      },
      {
        type: "policy",
        title: "لائحة وسياسات حماية البيانات الشخصية والخصوصية في القطاع المالي",
        extension: "docx",
        filename: "Banking_Personal_Data_Protection_Policy_Manual.docx",
        description: "دليل السياسات الشامل لحوكمة البيانات وحقوق أصحاب البيانات والتعامل مع طلبات العملاء."
      },
      {
        type: "report",
        title: "نموذج تقييم الأثر على حماية البيانات المصرفية (Financial DPIA Template)",
        extension: "docx",
        filename: "Financial_DPIA_Assessment_Template.docx",
        description: "النموذج المعتمد لإجراء دراسات تقييم الأثر على حماية البيانات للمنتجات والتقنيات المصرفية الجديدة."
      }
    ]
  }
];
