// =========================================================================
// SMART AUDIT PLATFORM - PROCESS UNDERSTANDING & INTERNAL CONTROL MOCK DATA
// (توثيق العمليات وتقييم الرقابة الداخلية - بيانات واقعية مطابقة لمعايير COSO و IIA)
// =========================================================================

import { ProcessDefinition } from "./smart-audit-types";

export const INITIAL_PROCESS_DEFINITIONS: ProcessDefinition[] = [
  {
    id: "proc-p2p-01",
    code: "PROC-P2P-01",
    name: "دورة الشراء وسلاسل الإمداد حتى السداد (Procure-to-Pay)",
    category: "Operational / Financial",
    department: "إدارة المشتريات وسلاسل الإمداد والمالية",
    owner: "أ. ماجد القحطاني (مدير عام سلاسل الإمداد)",
    objective: "تأمين احتياجات الشركة من المواد والخدمات بأعلى جودة وأفضل قيمة عادلة، مع حماية أصول ونقدية المنشأة من الهدر والاحتيال والمطابقة التامة للوائح.",
    scope: "يشمل جميع عمليات الشراء المباشر والمنافسات العامة والمستودعات وسداد الموردين المحليين والدوليين عبر كافة الفروع.",
    status: "Verified",
    version: "v3.2",
    lastUpdated: "2026-02-15",
    steps: [
      {
        id: "step-p2p-01",
        stepNumber: 1,
        title: "إنشاء طلب الشراء الداخلي والتحقق من الموازنة",
        description: "يقوم منسق الإدارة الطالبة بإنشاء طلب شراء (PR) مع تحديد المواصفات الفنية والمبررات التشغيلية، ويخضع الطلب للتحقق الآلي من توفر رصيد معتمد في الموازنة.",
        responsibleRole: "منسق المشتريات / مدير الإدارة الطالبة",
        department: "الإدارات التشغيلية الطالبة",
        inputs: ["مذكرة الاحتياج التشغيلي", "المواصفات الفنية المعتمدة", "موازنة العام المالي الحالية"],
        outputs: ["طلب شراء إلكتروني معتمد (Approved PR)", "حجز مالي مبدئي في الموازنة"],
        systemsUsed: [
          { name: "Oracle Cloud ERP", type: "ERP", module: "iProcurement & Budgetary Control" },
          { name: "Document Vault", type: "Database", module: "Technical Specs Repository" }
        ],
        isControlPoint: true,
        controlPointType: "System Validation",
        associatedRisks: [
          {
            id: "risk-p2p-101",
            riskCode: "RSK-P2P-01",
            riskTitle: "تجاوز الموازنة أو الشراء غير المصرح به",
            riskCategory: "Financial",
            riskCategoryAr: "مالي",
            inherentSeverity: "High",
            riskDescription: "إصدار طلبات شراء لمشاريع ومواد غير معتمدة أو استنزاف مخصصات مالية غير متوفرة مما يربك السيولة النقدية.",
            associatedControls: [
              {
                id: "ctl-p2p-201",
                controlCode: "CTL-P2P-01",
                title: "الحظر الآلي لتجاوز المخصص في نظام ERP",
                description: "برمجة قاعدة حظر صارم (Hard Stop) تمنع ترحيل أي طلب شراء إذا تجاوز بند الميزانية المخصص للقسم بنسبة تفوق 0%.",
                nature: "Preventive",
                natureAr: "وقائي",
                automationType: "Automated",
                automationTypeAr: "آلي",
                frequency: "Realtime",
                frequencyAr: "فوري مع كل حركة",
                controlOwner: "مدير التخطيط المالي والموازنات",
                linkedPolicyOrRequirement: {
                  policyName: "سياسة الحوكمة المالية وإدارة الموازنات",
                  articleOrClause: "المادة 4: ضوابط الالتزام المالي ومراقبة بنود الموازنة",
                  referenceCode: "POL-FIN-04-B",
                  regulatoryRequirement: "COSO Control Activity #10 (Selecting and Developing Control Activities)"
                },
                designEvaluation: {
                  rating: "Adequate",
                  ratingAr: "سليم ومناسب",
                  evaluatedBy: "أ. عبد الله الشمري (مراجع أول)",
                  evaluatedDate: "2026-02-18",
                  criteriaChecked: {
                    segregationOfDuties: true,
                    clearAuthorityLevel: true,
                    appropriateTimeliness: true,
                    evidenceVerifiability: true
                  },
                  designComment: "الضابط مصمم بشكل وقائي آلي ممتاز يمنع الخطأ البشري قبل نشوئه، ولا يمكن تجاوزه إلا بقرار مجلس إدارة لموازنة طارئة."
                },
                implementationWalkthrough: {
                  status: "Implemented as Designed",
                  statusAr: "مطبق كما صُمم",
                  walkthroughMethod: "Re-performance",
                  sampleTransactionRef: "PR-2026-00412 (محاولة إدخال طلب يتجاوز الموازنة بـ 500 ريال)",
                  walkthroughDate: "2026-02-20",
                  walkthroughNotes: "تم اختبار النظام بمحاولة رفع طلب شراء يتجاوز الميزانية؛ رفض النظام الترحيل وأصدر رسالة خطأ فورية رقم ERR-BGT-09.",
                  isWalkthroughPassed: true
                },
                operatingTesting: {
                  status: "Tested - Effective",
                  statusAr: "تم الاختبار - فعال",
                  testingMethod: "Full Population (CAATs)",
                  populationSize: 1420,
                  sampleSize: 1420,
                  exceptionsCount: 0,
                  deviationRate: 0,
                  testerName: "أ. فيصل الدوسري",
                  testingDate: "2026-03-01",
                  testResultConclusion: "بفحص 1,420 طلب شراء خلال الربع الأول عبر الاستعلام الآلي، ثبت عدم وجود أي تجاوز دون موافقة موازنة طارئة."
                },
                deficiencies: []
              }
            ]
          }
        ]
      },
      {
        id: "step-p2p-02",
        stepNumber: 2,
        title: "طرح المنافسة وفتح المظاريف وتقييم العروض",
        description: "يقوم قسم المشتريات بدعوة ما لا يقل عن 3 موردين مؤهلين ومعتمدين، وتُستلم العروض مشفرة حتى موعد الفتح المشترك للجنة المناقصات.",
        responsibleRole: "مسؤول المشتريات / رئيس لجنة فحص العروض",
        department: "إدارة المشتريات والعقود",
        inputs: ["طلب الشراء المعتمد", "كراسة الشروط والمواصفات", "قائمة الموردين المعتمدين في النظام"],
        outputs: ["جدول مقارنة العروض الفنية والمالية", "محضر اجتماع لجنة البت في الترسية"],
        systemsUsed: [
          { name: "Oracle Procurement Portal", type: "Portal", module: "Sourcing & Supplier Collaboration" },
          { name: "Excel Bid Analyzer", type: "Spreadsheet", module: "Financial Comparison Sheet" }
        ],
        isControlPoint: true,
        controlPointType: "Approval Sign-off",
        associatedRisks: [
          {
            id: "risk-p2p-102",
            riskCode: "RSK-P2P-02",
            riskTitle: "التواطؤ مع مورد أو الترسية بأسعار غير تنافسية",
            riskCategory: "Fraud",
            riskCategoryAr: "احتيال ومخاطر حوكمة",
            inherentSeverity: "Critical",
            riskDescription: "تسريب أسعار المنافسين أو حصر الشراء على مورد محدد دون مبرر فني مما يكبد الشركة خسائر مالية فادحة.",
            associatedControls: [
              {
                id: "ctl-p2p-202",
                controlCode: "CTL-P2P-02",
                title: "لجنة مستقلة وفحص المظاريف المشفرة وتوقيع إقرار تعارض المصالح",
                description: "فتح العروض آلياً في وقت موحد بحضور أعضاء اللجنة، مع اشتراط توقيع إقرار عدم تعارض المصالح السنوي والخاص بكل عملية ترسية تتجاوز 100 ألف ريال.",
                nature: "Preventive",
                natureAr: "وقائي",
                automationType: "Semi-Automated (IT-Dependent)",
                automationTypeAr: "شبه آلي (يعتمد على التقنية)",
                frequency: "Per Event",
                frequencyAr: "عند كل عملية",
                controlOwner: "أمين سر لجنة المشتريات الرئيسية",
                linkedPolicyOrRequirement: {
                  policyName: "لائحة التعاقدات والمشتريات وسياسة تعارض المصالح",
                  articleOrClause: "المادة 12: شروط تشكيل لجان البت واستدراج العروض المغلقة",
                  referenceCode: "POL-PROC-12-C",
                  regulatoryRequirement: "مبادئ حوكمة الشركات - هيئة السوق المالية (المادة 42)"
                },
                designEvaluation: {
                  rating: "Needs Improvement",
                  ratingAr: "يحتاج تحسين",
                  evaluatedBy: "أ. عبد الله الشمري",
                  evaluatedDate: "2026-02-18",
                  criteriaChecked: {
                    segregationOfDuties: true,
                    clearAuthorityLevel: true,
                    appropriateTimeliness: true,
                    evidenceVerifiability: false
                  },
                  designComment: "الضابط قوي في تكوين اللجنة لكنه معيب في الشراء المباشر والمستعجل (أقل من 100 ألف)، حيث يتم استدراج العروض عبر الإيميل الشخصي دون توثيق أوقات الاستلام."
                },
                implementationWalkthrough: {
                  status: "Deviated in Practice",
                  statusAr: "منحرف في الممارسة العملية",
                  walkthroughMethod: "Sample Inspection",
                  sampleTransactionRef: "RFP-2026-88 (توريد قطع غيار طارئة بقيمة 85,000 ريال)",
                  walkthroughDate: "2026-02-22",
                  walkthroughNotes: "لوحظ استلام عرضين عبر البريد الإلكتروني العادي قبل موعد الإقفال بـ 4 أيام، ولم يتم استخدام بوابة الموردين المؤمنة بدعوى استعجال الإدارة الطالبة.",
                  isWalkthroughPassed: false
                },
                operatingTesting: {
                  status: "Tested - Deficient",
                  statusAr: "تم الاختبار - قصور رقابي",
                  testingMethod: "Statistical Sampling",
                  populationSize: 84,
                  sampleSize: 25,
                  exceptionsCount: 4,
                  deviationRate: 16,
                  testerName: "أ. نورة المطيري",
                  testingDate: "2026-03-02",
                  testResultConclusion: "في 4 حالات من أصل 25 مناقصة تم فحصها، لم يتم استيفاء توقيعات إقرار تعارض المصالح الخاص بالعملية قبل اعتماد قرار الترسية."
                },
                deficiencies: [
                  {
                    id: "def-p2p-01",
                    deficiencyCode: "GAP-P2P-02-A",
                    type: "Implementation Gap",
                    severity: "Significant Deficiency",
                    severityAr: "قصور رقابي معتبر",
                    title: "تجاوز بوابة المشتريات الرسمية واستلام عروض عبر الإيميل الشخصي",
                    description: "استخدام البريد الإلكتروني غير المشفر في استلام عروض الأسعار لعمليات الشراء المستعجل دون 100 ألف ريال، مما يفتح ثغرة للتواطؤ وتسريب الأسعار.",
                    rootCause: "ضعف الإجراء المكتوب للشراء المستعجل وغياب قفل آلي يجبر المورد على التقديم عبر البوابة فقط.",
                    potentialImpact: "تسريب عروض الأسعار واختيار موردين بأسعار تفوق أسعار السوق العادلة بنسبة 15-20%.",
                    compensatingControls: "مراجعة أسعار السوق بعدية من قسم التدقيق المالي، ولكنها كاشفة متأخرة لا تعوض الحماية الوقائية.",
                    recommendedAction: "إلزام جميع الموردين بتقديم العروض عبر بوابة ERP وحظر قبول أي إيميل يدوي، وتفعيل إشعارات آلية فورية عند أي محاولة دخول.",
                    responsibleActionOwner: "مدير المشتريات / رئيس قسم تقنية المعلومات",
                    targetRemediationDate: "2026-04-15",
                    status: "Open"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "step-p2p-03",
        stepNumber: 3,
        title: "إصدار أمر الشراء الرسمي واعتماده وفق مصفوفة الصلاحيات",
        description: "تحويل طلب الترسية إلى أمر شراء رسمي (PO) في نظام ERP واعتماده إلكترونياً من صاحب الصلاحية المالية المعتمد حسب السقف المالي.",
        responsibleRole: "مدير المشتريات / صاحب الصلاحية المالية (DoA)",
        department: "إدارة المشتريات والمالية",
        inputs: ["محضر الترسية المعتمد", "عرض السعر النهائي المعتمد", "جدول مصفوفة الصلاحيات (DoA)"],
        outputs: ["أمر شراء رسمي معتمد (Approved PO)", "إشعار تعميد مرسل للمورد"],
        systemsUsed: [
          { name: "Oracle Cloud ERP", type: "ERP", module: "Purchasing Approval Workflow" }
        ],
        isControlPoint: true,
        controlPointType: "Approval Sign-off",
        associatedRisks: [
          {
            id: "risk-p2p-103",
            riskCode: "RSK-P2P-03",
            riskTitle: "تجاوز الصلاحيات المالية أو تجزئة أوامر الشراء",
            riskCategory: "Compliance",
            riskCategoryAr: "نظامي وحوكمة",
            inherentSeverity: "High",
            riskDescription: "تجزئة أمر شراء كبير إلى أجزاء صغيرة للتهرب من موافقة الرئيس التنفيذي أو مجلس الإدارة.",
            associatedControls: [
              {
                id: "ctl-p2p-203",
                controlCode: "CTL-P2P-03",
                title: "التحقق الممنهج من مصفوفة الصلاحيات وكشف التجزئة الآلي",
                description: "مسار سير عمل آلي يوجه أمر الشراء للمفوض وفق جدول الصلاحيات، مع خوارزمية ذكية لكشف أوامر الشراء الصادرة لنفس المورد خلال 30 يوماً.",
                nature: "Preventive",
                natureAr: "وقائي",
                automationType: "Automated",
                automationTypeAr: "آلي",
                frequency: "Realtime",
                frequencyAr: "فوري مع كل حركة",
                controlOwner: "مدير عام الحوكمة والمالية",
                linkedPolicyOrRequirement: {
                  policyName: "لائحة الصلاحيات المالية والإدارية (Delegation of Authority)",
                  articleOrClause: "البند 5: مستويات اعتماد أوامر الشراء والتعاقدات",
                  referenceCode: "POL-DOA-05",
                  regulatoryRequirement: "COSO Component #3 (Control Activities)"
                },
                designEvaluation: {
                  rating: "Adequate",
                  ratingAr: "سليم ومناسب",
                  evaluatedBy: "أ. عبد الله الشمري",
                  evaluatedDate: "2026-02-18",
                  criteriaChecked: {
                    segregationOfDuties: true,
                    clearAuthorityLevel: true,
                    appropriateTimeliness: true,
                    evidenceVerifiability: true
                  },
                  designComment: "الضابط مصمم ببراعة ولا يسمح بأي تجاوز يدوي لمستويات التفويض في نظام الـ ERP."
                },
                implementationWalkthrough: {
                  status: "Implemented as Designed",
                  statusAr: "مطبق كما صُمم",
                  walkthroughMethod: "Sample Inspection",
                  sampleTransactionRef: "PO-2026-01290 (قيمة 1.2 مليون ريال)",
                  walkthroughDate: "2026-02-23",
                  walkthroughNotes: "تم تتبع مسار أمر الشراء وتبين مروره آلياً إلى المدير المالي ثم الرئيس التنفيذي (CEO) طبقاً لجدول الصلاحيات.",
                  isWalkthroughPassed: true
                },
                operatingTesting: {
                  status: "Tested - Effective",
                  statusAr: "تم الاختبار - فعال",
                  testingMethod: "Statistical Sampling",
                  populationSize: 310,
                  sampleSize: 40,
                  exceptionsCount: 0,
                  deviationRate: 0,
                  testerName: "أ. فيصل الدوسري",
                  testingDate: "2026-03-02",
                  testResultConclusion: "كافة عينات الفحص الـ 40 مطابقة لمصفوفة الصلاحيات ولم تسجل أي حالة تجزئة متعمدة."
                },
                deficiencies: []
              }
            ]
          }
        ]
      },
      {
        id: "step-p2p-04",
        stepNumber: 4,
        title: "استلام المواد في المستودع والفحص الفني المستقل",
        description: "استلام البضائع فعلياً في المستودع ومطابقة الأعداد والمواصفات مع أمر الشراء، وإجراء الفحص الفني قبل تحرير مذكرة الاستلام (GRN).",
        responsibleRole: "أمين المستودع المستقل / مهندس الفحص الفني",
        department: "إدارة المستودعات وسلاسل الإمداد",
        inputs: ["أمر الشراء المعتمد", "بوليصة شحن المورد / إشعار التسليم", "تقرير الفحص المخبري / الفني"],
        outputs: ["مذكرة استلام مستودعي رسمية (GRN)", "سجل فحص الجودة المعتمد"],
        systemsUsed: [
          { name: "Oracle Inventory (WMS)", type: "Core System", module: "Receiving & Inspection" }
        ],
        isControlPoint: true,
        controlPointType: "Physical Inspection",
        associatedRisks: [
          {
            id: "risk-p2p-104",
            riskCode: "RSK-P2P-04",
            riskTitle: "استلام مواد تالفة أو ناقصة أو الاستلام الصوري الوهمي",
            riskCategory: "Operational",
            riskCategoryAr: "تشغيلي ومالي",
            inherentSeverity: "Critical",
            riskDescription: "تسجيل استلام مستودعي على النظام لبضائع لم تدخل مستودعات الشركة إطلاقاً بتواطؤ بين المورد وأمين المستودع.",
            associatedControls: [
              {
                id: "ctl-p2p-204",
                controlCode: "CTL-P2P-04",
                title: "فصل مهام أمين المستودع مع إرفاق وثائق الفحص المادي والصور",
                description: "فصل مهام كامل بين طالب الشراء وأمين المستودع، مع إلزام أمين المستودع بإرفاق صور الشحنة وتقرير الفحص الفني المستقل في النظام لإنشاء الـ GRN.",
                nature: "Preventive",
                natureAr: "وقائي وكاشف",
                automationType: "Semi-Automated (IT-Dependent)",
                automationTypeAr: "شبه آلي (يعتمد على التقنية)",
                frequency: "Per Event",
                frequencyAr: "عند كل استلام",
                controlOwner: "مدير إدارة المستودعات والخدمات اللوجستية",
                linkedPolicyOrRequirement: {
                  policyName: "دليل سياسات وإجراءات إدارة المستودعات والمخزون",
                  articleOrClause: "المادة 9: إجراءات استلام البضائع والفحص المخزني المادي",
                  referenceCode: "POL-WMS-09",
                  regulatoryRequirement: "COSO Control Activity #11 (Control Activities over Technology)"
                },
                designEvaluation: {
                  rating: "Adequate",
                  ratingAr: "سليم ومناسب",
                  evaluatedBy: "أ. عبد الله الشمري",
                  evaluatedDate: "2026-02-18",
                  criteriaChecked: {
                    segregationOfDuties: true,
                    clearAuthorityLevel: true,
                    appropriateTimeliness: true,
                    evidenceVerifiability: true
                  },
                  designComment: "الضابط قوي ويلزم إرفاق بوليصة الشحن وصور الشحنة، ولا يملك أمين المستودع أي صلاحية في إدارة الحسابات أو أوامر الشراء."
                },
                implementationWalkthrough: {
                  status: "Implemented as Designed",
                  statusAr: "مطبق كما صُمم",
                  walkthroughMethod: "Observation",
                  sampleTransactionRef: "GRN-2026-00812 (استلام 500 وحدة خوادم ومعدات شبكات)",
                  walkthroughDate: "2026-02-24",
                  walkthroughNotes: "تمت معاينة الاستلام الميداني؛ أمين المستودع قام بمسح الباركود ورفع شهادة الفحص ووثيقة الشحن الموقعة.",
                  isWalkthroughPassed: true
                },
                operatingTesting: {
                  status: "Tested - Effective",
                  statusAr: "تم الاختبار - فعال",
                  testingMethod: "Statistical Sampling",
                  populationSize: 450,
                  sampleSize: 35,
                  exceptionsCount: 1,
                  deviationRate: 2.8,
                  testerName: "أ. فيصل الدوسري",
                  testingDate: "2026-03-03",
                  testResultConclusion: "تم فحص 35 حركة استلام، وُجدت حالة وحيدة تأخر فيها تقرير الفحص الفني لمدة 48 ساعة وتم تصحيحها."
                },
                deficiencies: []
              }
            ]
          }
        ]
      },
      {
        id: "step-p2p-05",
        stepNumber: 5,
        title: "المطابقة الثلاثية الآلية للفاتورة (3-Way Match)",
        description: "يقوم قسم الحسابات الدائنة برفع فاتورة المورد الضريبية، ويجري النظام مطابقة آلية فورية بين (أمر الشراء PO) و(مذكرة الاستلام GRN) و(فاتورة المورد Invoice).",
        responsibleRole: "محاسب المدفوعات / رئيس قسم الحسابات الدائنة",
        department: "الإدارة المالية - الحسابات الدائنة",
        inputs: ["فاتورة المورد الضريبية المعتمدة (ZATCA e-Invoice)", "أمر الشراء المعتمد PO", "مذكرة الاستلام المخزني GRN"],
        outputs: ["سند استحقاق مالي معتمد (AP Voucher)", "قيد محاسبي مدين/دائن مرحل"],
        systemsUsed: [
          { name: "Oracle Payables (AP)", type: "ERP", module: "3-Way Matching Engine & Tax Verification" }
        ],
        isControlPoint: true,
        controlPointType: "Three-Way Match",
        associatedRisks: [
          {
            id: "risk-p2p-105",
            riskCode: "RSK-P2P-05",
            riskTitle: "سداد فواتير مكررة أو فواتير لمواد لم تُستلم",
            riskCategory: "Financial",
            riskCategoryAr: "مالي واختلاس",
            inherentSeverity: "Critical",
            riskDescription: "صرف مبالغ مالية مقابل فواتير وهمية أو سداد قيمة كميات وأسعار تزيد عن المتفق عليه في أمر الشراء.",
            associatedControls: [
              {
                id: "ctl-p2p-205",
                controlCode: "CTL-P2P-05",
                title: "المطابقة الثلاثية الآلية الإلزامية ومنع تجاوز التسامح السعري",
                description: "برمجة نظام ERP بحظر صرف أو ترحيل أي فاتورة لا تطابق كميات الـ GRN وأسعار الـ PO بنسبة تطابق 100% دون أي سماحية يدوية (Tolerance = 0%).",
                nature: "Preventive",
                natureAr: "وقائي",
                automationType: "Automated",
                automationTypeAr: "آلي",
                frequency: "Realtime",
                frequencyAr: "فوري مع كل فاتورة",
                controlOwner: "رئيس قسم الحسابات الدائنة",
                linkedPolicyOrRequirement: {
                  policyName: "السياسة المالية المعتمدة - دورة الحسابات الدائنة",
                  articleOrClause: "المادة 18: شروط معالجة المطابقات وسداد مستحقات الموردين",
                  referenceCode: "POL-FIN-18-A",
                  regulatoryRequirement: "COSO Control Activity #10 (Transaction Control - 3-Way Match)"
                },
                designEvaluation: {
                  rating: "Adequate",
                  ratingAr: "سليم ومناسب",
                  evaluatedBy: "أ. عبد الله الشمري",
                  evaluatedDate: "2026-02-18",
                  criteriaChecked: {
                    segregationOfDuties: true,
                    clearAuthorityLevel: true,
                    appropriateTimeliness: true,
                    evidenceVerifiability: true
                  },
                  designComment: "الضابط ممتاز ولا يسمح للمحاسب بتجاوز المطابقة دون موافقة استثنائية من المدير المالي ومدير المراجعة."
                },
                implementationWalkthrough: {
                  status: "Implemented as Designed",
                  statusAr: "مطبق كما صُمم",
                  walkthroughMethod: "Re-performance",
                  sampleTransactionRef: "INV-2026-9901 (فاتورة بقيمة 180,000 ريال)",
                  walkthroughDate: "2026-02-25",
                  walkthroughNotes: "تم فحص القيد في النظام، وتأكد ارتباط الفاتورة بأمر الشراء PO-0912 ومذكرة الاستلام GRN-0812 بنجاح.",
                  isWalkthroughPassed: true
                },
                operatingTesting: {
                  status: "Tested - Effective",
                  statusAr: "تم الاختبار - فعال",
                  testingMethod: "Full Population (CAATs)",
                  populationSize: 890,
                  sampleSize: 890,
                  exceptionsCount: 0,
                  deviationRate: 0,
                  testerName: "أ. فيصل الدوسري",
                  testingDate: "2026-03-04",
                  testResultConclusion: "فحص شامل لكافة الفواتير المعالجة في النظام البالغة 890 فاتورة؛ لم تسجل أي حالة تجاوز للمطابقة الثلاثية دون اعتماد."
                },
                deficiencies: []
              }
            ]
          }
        ]
      },
      {
        id: "step-p2p-06",
        stepNumber: 6,
        title: "التحويل البنكي والاعتماد الثنائي والتسوية المصرفية",
        description: "إنشاء مسير السداد الإلكتروني، والتحقق من حساب الآيبان المعتمد للمورد، وتنفيذ التحويل عبر منصة البنك بتوقيع إلكتروني مزدوج (Maker / Checker).",
        responsibleRole: "مدير الخزينة / المفوض المالي الأول والثاني",
        department: "إدارة الخزينة والمالية",
        inputs: ["سند الاستحقاق المالي المعتمد", "كشف الحسابات المستحقة", "شهادة الآيبان البنكي المعتمدة للمورد"],
        outputs: ["إشعار تحويل بنكي رسمي Swift / SARIE", "قيد سداد البنك وإشعار المورد"],
        systemsUsed: [
          { name: "Corporate Banking Portal", type: "Portal", module: "Host-to-Host Payments & Dual Auth" },
          { name: "Oracle Cash Management", type: "ERP", module: "Bank Reconciliation" }
        ],
        isControlPoint: true,
        controlPointType: "Approval Sign-off",
        associatedRisks: [
          {
            id: "risk-p2p-106",
            riskCode: "RSK-P2P-06",
            riskTitle: "تحويل أموال لحسابات خاطئة أو احتيال تغيير رقم الآيبان",
            riskCategory: "Fraud",
            riskCategoryAr: "احتيال وقرصنة مالية",
            inherentSeverity: "Critical",
            riskDescription: "اختراق البريد وتغيير رقم حساب المورد البنكي (Vendor IBAN Fraud) وسداد مستحقات لحسابات احتيالية.",
            associatedControls: [
              {
                id: "ctl-p2p-206",
                controlCode: "CTL-P2P-06",
                title: "التفويض البنكي المزدوج وقفل تعديل الآيبان إلا بالاتصال المباشر الموثق",
                description: "قفل حقول بيانات المورد البنكية في النظام، وحظر تعديل الآيبان إلا بخطاب بنكي أصلي وإجراء اتصال صوتي مرئي مستقل مع المدير المالي للمورد، مع اشتارط توقيعين مستقلين على البنك.",
                nature: "Preventive",
                natureAr: "وقائي",
                automationType: "Semi-Automated (IT-Dependent)",
                automationTypeAr: "شبه آلي (يعتمد على التقنية)",
                frequency: "Realtime",
                frequencyAr: "عند كل دفعة تحويل",
                controlOwner: "مدير الخزينة والسيولة",
                linkedPolicyOrRequirement: {
                  policyName: "سياسة إدارة الخزينة ومكافحة الاحتيال المالي",
                  articleOrClause: "المادة 7: ضوابط تعديل بيانات الموردين البنكية والاعتماد الثنائي للمدفوعات",
                  referenceCode: "POL-TREAS-07-C",
                  regulatoryRequirement: "تعليمات البنك المركزي للأمن السيبراني وضوابط مكافحة الاحتيال"
                },
                designEvaluation: {
                  rating: "Adequate",
                  ratingAr: "سليم ومناسب",
                  evaluatedBy: "أ. عبد الله الشمري",
                  evaluatedDate: "2026-02-18",
                  criteriaChecked: {
                    segregationOfDuties: true,
                    clearAuthorityLevel: true,
                    appropriateTimeliness: true,
                    evidenceVerifiability: true
                  },
                  designComment: "الضابط محكم جداً ويجمع بين الرقابة التقنية في بوابة البنك وإجراءات التحقق البشري الصارم خارج الشبكة (Out-of-Band Verification)."
                },
                implementationWalkthrough: {
                  status: "Implemented as Designed",
                  statusAr: "مطبق كما صُمم",
                  walkthroughMethod: "Observation",
                  sampleTransactionRef: "PAY-2026-00441 (تحويل بمبلغ 450,000 ريال)",
                  walkthroughDate: "2026-02-26",
                  walkthroughNotes: "تم حضور جلسة إنشاء الدفعة؛ قام مسؤول الخزينة بالإنشاء ثم دخل المفوض المالي الثاني بالرمز الأمني Token للاعتماد.",
                  isWalkthroughPassed: true
                },
                operatingTesting: {
                  status: "Tested - Effective",
                  statusAr: "تم الاختبار - فعال",
                  testingMethod: "Statistical Sampling",
                  populationSize: 120,
                  sampleSize: 30,
                  exceptionsCount: 0,
                  deviationRate: 0,
                  testerName: "أ. فيصل الدوسري",
                  testingDate: "2026-03-05",
                  testResultConclusion: "كافة الدفعات المفحوصة تم اعتمادها بالتوثيق الثنائي الإلزامي، ولم يسجل أي تعديل آيبان دون استيفاء محضر التحقق الصوتي المستقل."
                },
                deficiencies: []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "proc-iam-02",
    code: "PROC-IAM-02",
    name: "دورة إدارة الهوية والوصول وحماية النظم (Identity & Access Management)",
    category: "IT & Cybersecurity",
    department: "إدارة تقنية المعلومات والأمن السيبراني",
    owner: "م. طارق العتيبي (مدير أمن المعلومات CISO)",
    objective: "ضمان منح صلاحيات الوصول للنظم وقواعد البيانات للمصرح لهم فقط وفق مبدأ الحد الأدنى من الصلاحيات (Least Privilege)، وفصل المهام، وإلغاء صلاحيات المستقيلين فورياً.",
    scope: "يشمل أنظمة تخطيط الموارد ERP، الدليل النشط Active Directory، قواعد البيانات والشبكات السحابية.",
    status: "Under Review",
    version: "v2.1",
    lastUpdated: "2026-02-10",
    steps: [
      {
        id: "step-iam-01",
        stepNumber: 1,
        title: "طلب منح وتعديل صلاحيات الوصول للنظم",
        description: "تقديم تذكرة إلكترونية رسمية بطلب الصلاحيات مع تحديد المبرر الوظيفي وموافقة مدير الإدارة ومالك النظام المعني.",
        responsibleRole: "الموظف المعني / مالك النظام / مسؤول أمن المعلومات",
        department: "تقنية المعلومات والأمن السيبراني",
        inputs: ["تذكرة طلب الصلاحية", "الوصف الوظيفي للموظف", "موافقة مالك النظام المعتمد"],
        outputs: ["تذكرة معتمدة", "إشعار منح الصلاحيات"],
        systemsUsed: [
          { name: "IT Service Management (ITSM)", type: "Portal", module: "Access Request Workflow" },
          { name: "Active Directory (AD)", type: "Core System", module: "User Directory & Groups" }
        ],
        isControlPoint: true,
        controlPointType: "Approval Sign-off",
        associatedRisks: [
          {
            id: "risk-iam-101",
            riskCode: "RSK-IAM-01",
            riskTitle: "منح صلاحيات مفرطة أو تعارض مهام رقابي (SoD Conflict)",
            riskCategory: "Operational",
            riskCategoryAr: "سيبراني وتشغيلي",
            inherentSeverity: "Critical",
            riskDescription: "الجمع بين صلاحية طلب الشراء واعتماد أمر الصرف أو صلاحية إدخال القيد وترحيله على نفس المستخدم.",
            associatedControls: [
              {
                id: "ctl-iam-201",
                controlCode: "CTL-IAM-01",
                title: "فحص تعارض المهام الآلي (Automated SoD Check) قبل منح الصلاحية",
                description: "تشغيل أداة الفحص الآلي لتضارب الصلاحيات قبل التفعيل ومنع الجمع بين أدوار متعارضة دون استثناء معتمد من CAE.",
                nature: "Preventive",
                natureAr: "وقائي",
                automationType: "Automated",
                automationTypeAr: "آلي",
                frequency: "Realtime",
                frequencyAr: "مع كل طلب",
                controlOwner: "مسؤول إدارة الهوية والوصول",
                linkedPolicyOrRequirement: {
                  policyName: "سياسة أمن المعلومات وإدارة صلاحيات الوصول",
                  articleOrClause: "المادة 6: مصفوفة فصل المهام وقواعد الوصول المقيد",
                  referenceCode: "POL-SEC-06-A",
                  regulatoryRequirement: "ضوابط الأمن السيبراني الأساسية (ECC-1:2018) الصادرة عن الهيئة الوطنية للأمن السيبراني"
                },
                designEvaluation: {
                  rating: "Adequate",
                  ratingAr: "سليم ومناسب",
                  evaluatedBy: "م. ريم العنزي (مراجع نظم معلومات)",
                  evaluatedDate: "2026-02-17",
                  criteriaChecked: {
                    segregationOfDuties: true,
                    clearAuthorityLevel: true,
                    appropriateTimeliness: true,
                    evidenceVerifiability: true
                  },
                  designComment: "الضابط مصمم بشكل جيد مع تكامل مباشر مع نظام إدارة التذاكر."
                },
                implementationWalkthrough: {
                  status: "Implemented as Designed",
                  statusAr: "مطبق كما صُمم",
                  walkthroughMethod: "Re-performance",
                  sampleTransactionRef: "TKT-SEC-2026-0192",
                  walkthroughDate: "2026-02-21",
                  walkthroughNotes: "تمت محاولة إضافة دور مدفوعات لمستخدم يملك دور مشتريات؛ اعترض النظام آلياً وأوقف الطلب لوجود تعارض SoD.",
                  isWalkthroughPassed: true
                },
                operatingTesting: {
                  status: "Tested - Effective",
                  statusAr: "تم الاختبار - فعال",
                  testingMethod: "Statistical Sampling",
                  populationSize: 180,
                  sampleSize: 30,
                  exceptionsCount: 0,
                  deviationRate: 0,
                  testerName: "م. ريم العنزي",
                  testingDate: "2026-03-01",
                  testResultConclusion: "كافة العينات الـ 30 تضمنت موافقة مالك النظام وفحص SoD سليم."
                },
                deficiencies: []
              }
            ]
          }
        ]
      },
      {
        id: "step-iam-02",
        stepNumber: 2,
        title: "إلغاء وسحب صلاحيات الموظفين المنتهية خدماتهم",
        description: "إشعار الموارد البشرية لتقنية المعلومات باستقالة أو إنهاء خدمات الموظف لإلغاء كافة حساباته وصلاحياته خلال 24 ساعة كحد أقصى.",
        responsibleRole: "أخصائي الموارد البشرية / مدير الدعم الفني",
        department: "الموارد البشرية وتقنية المعلومات",
        inputs: ["قرار إنهاء الخدمة / قبول الاستقالة", "نموذج إخلاء الطرف المعتمد"],
        outputs: ["سجل تعطيل الحساب في AD", "تقرير إقفال صلاحيات النظم"],
        systemsUsed: [
          { name: "Oracle HCM", type: "ERP", module: "Offboarding & Exit Workflow" },
          { name: "Active Directory & Okta", type: "Core System", module: "Account Deactivation" }
        ],
        isControlPoint: true,
        controlPointType: "System Validation",
        associatedRisks: [
          {
            id: "risk-iam-102",
            riskCode: "RSK-IAM-02",
            riskTitle: "استمرار دخول موظفين مستقيلين أو تسريب بيانات حساسة",
            riskCategory: "Compliance",
            riskCategoryAr: "أمن سيبراني واختراق",
            inherentSeverity: "Critical",
            riskDescription: "بقاء حسابات موظفين بعد انتهاء عملهم بالشركة واستخدامها في الوصول لمعلومات سرية أو تعديل سجلات مالية.",
            associatedControls: [
              {
                id: "ctl-iam-202",
                controlCode: "CTL-IAM-02",
                title: "التعطيل الآلي الفوري للحساب بمجرد ترحيل قرار نهاية الخدمة في HCM",
                description: "الربط الآلي بين نظام الموارد البشرية والدليل النشط AD لتعطيل الحساب فور اعتماد تاريخ الانتهاء دون انتظار إيميل يدوي.",
                nature: "Preventive",
                natureAr: "وقائي",
                automationType: "Automated",
                automationTypeAr: "آلي",
                frequency: "Realtime",
                frequencyAr: "فوري مع كل إنهاء خدمة",
                controlOwner: "مدير البنية التحتية والشبكات",
                linkedPolicyOrRequirement: {
                  policyName: "سياسة أمن الموارد البشرية وإخلاء الطرف",
                  articleOrClause: "المادة 11: إجراءات إلغاء الوصول في نفس يوم العمل الأخير",
                  referenceCode: "POL-SEC-11-D",
                  regulatoryRequirement: "معايير ISO 27001 - بند A.9.2.6 (إلغاء أو تعديل حقوق الوصول)"
                },
                designEvaluation: {
                  rating: "Needs Improvement",
                  ratingAr: "يحتاج تحسين",
                  evaluatedBy: "م. ريم العنزي",
                  evaluatedDate: "2026-02-17",
                  criteriaChecked: {
                    segregationOfDuties: true,
                    clearAuthorityLevel: true,
                    appropriateTimeliness: false,
                    evidenceVerifiability: true
                  },
                  designComment: "الربط الآلي مع الدليل النشط مطبق في المركز الرئيسي، لكنه لا يشمل 3 أنظمة فرعية (نظام علاقات العملاء CRM المستضاف ونظام المشتريات القديم) حيث لا تزال تعتمد على إشعار يدوي."
                },
                implementationWalkthrough: {
                  status: "Deviated in Practice",
                  statusAr: "منحرف في الممارسة العملية",
                  walkthroughMethod: "Sample Inspection",
                  sampleTransactionRef: "EMP-OFF-2026-14 (استقالة محاسب أول)",
                  walkthroughDate: "2026-02-22",
                  walkthroughNotes: "تم تعطيل البريد في نفس اليوم، لكن حساب نظام CRM ظل نشطاً لمدة 9 أيام لعدم وصول التذكرة لمسؤول النظام.",
                  isWalkthroughPassed: false
                },
                operatingTesting: {
                  status: "Tested - Deficient",
                  statusAr: "تم الاختبار - قصور رقابي",
                  testingMethod: "Statistical Sampling",
                  populationSize: 42,
                  sampleSize: 20,
                  exceptionsCount: 3,
                  deviationRate: 15,
                  testerName: "م. ريم العنزي",
                  testingDate: "2026-03-02",
                  testResultConclusion: "في 3 حالات من أصل 20 موظفاً غادروا الشركة خلال الربع الأول، استمرت صلاحياتهم في النظمة الفرعية السحابية لأكثر من 5 أيام عمل بعد الاستقالة."
                },
                deficiencies: [
                  {
                    id: "def-iam-01",
                    deficiencyCode: "GAP-IAM-02-B",
                    type: "Operating Deficiency",
                    severity: "Significant Deficiency",
                    severityAr: "قصور رقابي معتبر",
                    title: "تأخر تعطيل حسابات الأنظمة السحابية الفرعية بعد انتهاء خدمة الموظف",
                    description: "عدم شمول الربط الآلي للتعطيل لكافة النظم التابعة والاعتماد على إيميل تذكرة يدوي غالباً ما يتأخر في الوصول.",
                    rootCause: "غياب الدخول الموحد (Single Sign-On - SSO) المفعل على بعض التطبيقات السحابية المستقلة.",
                    potentialImpact: "تسريب بيانات العملاء أو محاولة دخول غير مصرح به من خارج الشركة.",
                    compensatingControls: "مراجعة دورية ربع سنوية لحسابات النظم ومطابقتها مع قائمة الموظفين القائمين.",
                    recommendedAction: "إدراج كافة الأنظمة السحابية والفرعية تحت مظلة الـ SSO والدليل النشط الموحد فوراً وضمان التعطيل المركزي الآلي.",
                    responsibleActionOwner: "مدير البنية التحتية / مسؤول التطبيقات السحابية",
                    targetRemediationDate: "2026-04-30",
                    status: "In Remediation"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
