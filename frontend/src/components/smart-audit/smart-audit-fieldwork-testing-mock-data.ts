// =========================================================================
// SMART AUDIT PLATFORM - FIELDWORK TESTING & EVIDENCE MOCK DATA
// (تنفيذ الاختبارات، الأدلة ثلاثية المراحل، وسجل قيود النطاق وفق معايير IIA)
// =========================================================================

import {
  FieldworkTestProcedure,
  FieldworkEvidenceItem,
  ScopeLimitationRecord,
} from "./smart-audit-types";

export const INITIAL_FIELDWORK_TEST_PROCEDURES: FieldworkTestProcedure[] = [
  {
    id: "test-proc-01",
    refNo: "TEST-P2P-01",
    engagementId: "eng-2026-01",
    workpaperRef: "WP-P2P-301",
    title: "اختبار فاعلية المطابقة الثلاثية الآلية واعتماد فواتير الموردين (3-Way Matching)",
    objective: "التحقق من أن كافة المبالغ المصروفة للموردين مطابقة لأوامر الشراء المعتمدة ومذكرات الاستلام المخزني الفعلية، وأنه لا توجد فروقات كمية أو سعرية غير معتمدة.",
    natureOfTest: "Dual-Purpose Test",
    natureOfTestAr: "اختبار مزدوج (ضوابط وفحص جوهري تفصيلي)",
    populationDescription: "كافة فواتير الموردين المعالجة في نظام Oracle ERP خلال العام المالي 2025 لقطاع سلاسل الإمداد والمشتريات التشغيلية.",
    populationPeriod: "من 2025-01-01 إلى 2025-12-31",
    populationSize: 1420,
    populationTotalValueSAR: 48500000,
    samplingMethod: "Statistical - Stratified",
    samplingMethodAr: "عينة إحصائية طبقية (Stratified Sampling)",
    samplingConfidence: 95,
    tolerableRate: 5,
    expectedRate: 1,
    sampleSize: 60,
    sampleItems: [
      {
        id: "smp-01",
        itemIndex: 1,
        transactionRef: "INV-2025-1049 (أمر شراء PO-8812)",
        transactionDate: "2025-03-14",
        amountSAR: 245000,
        attributesChecked: [
          { name: "وجود أمر شراء معتمد مسبقاً (PO Approved)", passed: true },
          { name: "وجود مذكرة استلام مخزني أصلية (GRN Verified)", passed: true },
          { name: "المطابقة الثلاثية التامة للأسعار والكميات (3-Way Match)", passed: true },
          { name: "التوقيع والاعتماد وفق مصفوفة الصلاحيات (DoA Limit)", passed: true },
          { name: "التحويل للحساب البنكي المعتمد للمورد فقط", passed: true }
        ],
        hasException: false,
        linkedEvidenceRef: "EVID-2026-001"
      },
      {
        id: "smp-02",
        itemIndex: 2,
        transactionRef: "INV-2025-2204 (أمر شراء PO-9104)",
        transactionDate: "2025-06-20",
        amountSAR: 84000,
        attributesChecked: [
          { name: "وجود أمر شراء معتمد مسبقاً (PO Approved)", passed: true },
          { name: "وجود مذكرة استلام مخزني أصلية (GRN Verified)", passed: false },
          { name: "المطابقة الثلاثية التامة للأسعار والكميات (3-Way Match)", passed: false },
          { name: "التوقيع والاعتماد وفق مصفوفة الصلاحيات (DoA Limit)", passed: true },
          { name: "التحويل للحساب البنكي المعتمد للمورد فقط", passed: true }
        ],
        hasException: true,
        exceptionNote: "صرف مبلغ الفاتورة البالغ 84,000 ريال استناداً إلى إفادة شفوية قبل استكمال الفحص الفني وإصدار الـ GRN النهائي بالمستودع.",
        linkedEvidenceRef: "EVID-2026-003"
      },
      {
        id: "smp-03",
        itemIndex: 3,
        transactionRef: "INV-2025-3911 (أمر شراء PO-9755)",
        transactionDate: "2025-09-08",
        amountSAR: 420000,
        attributesChecked: [
          { name: "وجود أمر شراء معتمد مسبقاً (PO Approved)", passed: true },
          { name: "وجود مذكرة استلام مخزني أصلية (GRN Verified)", passed: true },
          { name: "المطابقة الثلاثية التامة للأسعار والكميات (3-Way Match)", passed: true },
          { name: "التوقيع والاعتماد وفق مصفوفة الصلاحيات (DoA Limit)", passed: false },
          { name: "التحويل للحساب البنكي المعتمد للمورد فقط", passed: true }
        ],
        hasException: true,
        exceptionNote: "اعتماد أمر الشراء بمبلغ 420,000 ريال من قِبل نائب المدير الذي يملك صلاحية بحد أقصى 250,000 ريال دون وجود تفويض خطي معتمد.",
        linkedEvidenceRef: "EVID-2026-001"
      },
      {
        id: "smp-04",
        itemIndex: 4,
        transactionRef: "INV-2025-5120 (أمر شراء PO-10204)",
        transactionDate: "2025-11-29",
        amountSAR: 1800000,
        attributesChecked: [
          { name: "وجود أمر شراء معتمد مسبقاً (PO Approved)", passed: true },
          { name: "وجود مذكرة استلام مخزني أصلية (GRN Verified)", passed: true },
          { name: "المطابقة الثلاثية التامة للأسعار والكميات (3-Way Match)", passed: true },
          { name: "التوقيع والاعتماد وفق مصفوفة الصلاحيات (DoA Limit)", passed: true },
          { name: "التحويل للحساب البنكي المعتمد للمورد فقط", passed: true }
        ],
        hasException: false,
        linkedEvidenceRef: "EVID-2026-002"
      }
    ],
    testResultStatus: "Exceptions Identified",
    testResultStatusAr: "اكتشاف انحرافات رقابية (تتطلب معالجة)",
    exceptionsCount: 2,
    conclusionNarrative: "أظهر فحص العينة الإحصائية الأساسية المكونة من 60 فاتورة وجود حالتي انحراف (3.3%): الأولى صرف مالي قبل استيفاء الفحص الفني، والثانية تجاوز في تفويض الصلاحيات المالية. تم التوصية بتوسيع العينة بحجم 25 مفردة إضافية.",
    testedBy: "أ. عبد الله الشمري (مراجع أول)",
    testedDate: "2026-03-02",
    supervisorReview: {
      status: "Coaching Notes Issued",
      statusAr: "ملاحظات إرشادية وتدقيق من المشرف",
      reviewedBy: "أ. محمد السالم (مشرف المراجعة)",
      reviewDate: "2026-03-05",
      coachingNotes: [
        {
          id: "cn-01",
          author: "أ. محمد السالم (مشرف المراجعة)",
          authorRole: "Audit Supervisor",
          date: "2026-03-05",
          note: "يرجى التحقق مما إذا كانت حالة الصرف بدون GRN هي خطأ معزول أم ناجمة عن ثغرة استثناء يدوي في إعدادات نظام Oracle ERP.",
          auditorResponse: "تم فحص إعدادات الصلاحيات في ERP، وتبين وجود امتياز يدوي ممنوح لمحاسبين اثنين يتيح تجاوز الحظر الآلي في حالات الشراء المستعجل، وتمت إضافتها لملاحظات التقرير.",
          isResolved: true
        },
        {
          id: "cn-02",
          author: "أ. محمد السالم (مشرف المراجعة)",
          authorRole: "Audit Supervisor",
          date: "2026-03-05",
          note: "يرجى إرفاق شهادة التأكيد المصرفية الأصلية وإقفال ورقة العمل بعد تحديث العينة الموسعة.",
          auditorResponse: "تم إرفاق وثيقة التأكيد المصرفي EVID-2026-002 وقفلها رقمياً برمز SHA-256.",
          isResolved: true
        }
      ]
    },
    reTestHistory: [
      {
        reTestId: "ret-01",
        reason: "توسيع العينة الإحصائية (Sample Expansion) بموجب المعيار IIA 2320 لتحديد مدى تفشي الخلل",
        date: "2026-03-08",
        expandedSampleSize: 25,
        outcome: "تم فحص 25 عينة إضافية من فواتير الربع الرابع؛ لم تظهر حالات صرف بدون GRN، مما يؤكد أن الحالة الأولى كانت ظرفية تخص مشروع فرع الشمال."
      }
    ],
    changeHistory: [
      {
        timestamp: "2026-03-02 11:30",
        author: "أ. عبد الله الشمري",
        action: "INITIAL_DRAFT_CREATION",
        details: "إنشاء مسودة إجراء الاختبار وتوثيق نتائج فحص العينة الأساسية."
      },
      {
        timestamp: "2026-03-05 14:15",
        author: "أ. محمد السالم",
        action: "SUPERVISORY_COACHING_NOTES",
        details: "إصدار ملاحظتين توجيهيتين بشأن فحص صلاحيات ERP وطلب تعزيز الأدلة."
      },
      {
        timestamp: "2026-03-08 16:40",
        author: "أ. عبد الله الشمري",
        action: "SAMPLE_EXPANSION_LOGGED",
        details: "توثيق نتائج العينة الموسعة وحل ملاحظات المشرف."
      }
    ]
  },
  {
    id: "test-proc-02",
    refNo: "TEST-CYBER-02",
    engagementId: "eng-2026-02",
    workpaperRef: "WP-CYBER-102",
    title: "اختبار الالتزام بالتعطيل الفوري لحسابات الموظفين المستقيلين والمنتهية خدماتهم",
    objective: "التأكد من أن إدارة تقنية المعلومات تقوم بسحب وإلغاء كافة صلاحيات الدخول للشبكة والتطبيقات السحابية خلال 24 ساعة من تاريخ إنهاء الخدمة الفعلي وفق سياسة الأمن السيبراني.",
    natureOfTest: "Test of Controls",
    natureOfTestAr: "اختبار فعالية الضوابط الرقابية (Test of Controls)",
    populationDescription: "جميع الموظفين الذين أنهيت خدماتهم أو قبلت استقالاتهم خلال الربع الأول لعام 2026 المسجلين في نظام الموارد البشرية Oracle HCM.",
    populationPeriod: "من 2026-01-01 إلى 2026-03-31",
    populationSize: 42,
    populationTotalValueSAR: 0,
    samplingMethod: "100% Full CAATs Audit",
    samplingMethodAr: "فحص شامل بنسبة 100% لكامل المجتمع (Full Population Analytics)",
    samplingConfidence: 99,
    tolerableRate: 0,
    expectedRate: 0,
    sampleSize: 42,
    sampleItems: [
      {
        id: "smp-cy-01",
        itemIndex: 1,
        transactionRef: "EMP-OFF-2026-01 (محلل نظم)",
        transactionDate: "2026-01-15",
        amountSAR: 0,
        attributesChecked: [
          { name: "إشعار الموارد البشرية لتقنية المعلومات في نفس اليوم", passed: true },
          { name: "تعطيل حساب الدليل النشط (Active Directory) خلال 24 ساعة", passed: true },
          { name: "إلغاء صلاحيات النظم السحابية الفرعية (CRM, ERP, Slack)", passed: true }
        ],
        hasException: false,
        linkedEvidenceRef: "EVID-2026-001"
      },
      {
        id: "smp-cy-02",
        itemIndex: 2,
        transactionRef: "EMP-OFF-2026-14 (محاسب أول)",
        transactionDate: "2026-02-18",
        amountSAR: 0,
        attributesChecked: [
          { name: "إشعار الموارد البشرية لتقنية المعلومات في نفس اليوم", passed: true },
          { name: "تعطيل حساب الدليل النشط (Active Directory) خلال 24 ساعة", passed: true },
          { name: "إلغاء صلاحيات النظم السحابية الفرعية (CRM, ERP, Slack)", passed: false }
        ],
        hasException: true,
        exceptionNote: "بقاء حساب الموظف نشطاً على منصة CRM السحابية لمدة 9 أيام بعد انتهاء خدمته لعدم إدراجه في دورة التعطيل الآلي الموحدة.",
        linkedEvidenceRef: "EVID-2026-001"
      }
    ],
    testResultStatus: "Exceptions Identified",
    testResultStatusAr: "اكتشاف انحرافات رقابية (تتطلب معالجة)",
    exceptionsCount: 3,
    conclusionNarrative: "أظهر الفحص الشامل لـ 42 موظفاً مغادراً التزاماً تاماً بتعطيل البريد والدليل النشط المركزي، ولكن وُجدت 3 حسابات نشطة في تطبيقات سحابية مستقلة تجاوزت فترة الـ 24 ساعة.",
    testedBy: "م. ريم العنزي (مراجع نظم معلومات أول)",
    testedDate: "2026-03-10",
    supervisorReview: {
      status: "Approved & Locked",
      statusAr: "معتمد ومقفل رسمياً",
      reviewedBy: "م. طارق العتيبي (مدير مراجعة تقنية المعلومات)",
      reviewDate: "2026-03-12",
      coachingNotes: []
    },
    reTestHistory: [],
    changeHistory: [
      {
        timestamp: "2026-03-10 09:15",
        author: "م. ريم العنزي",
        action: "TEST_COMPLETED",
        details: "إنجاز الفحص الشامل بنسبة 100% وتوثيق الحسابات الثلاثة المتأخرة."
      },
      {
        timestamp: "2026-03-12 11:00",
        author: "م. طارق العتيبي",
        action: "FINAL_SIGN_OFF",
        details: "مراجعة ورقة العمل واعتماد الملاحظة وإقفال الدليل."
      }
    ]
  }
];

export const INITIAL_FIELDWORK_EVIDENCE_ITEMS: FieldworkEvidenceItem[] = [
  {
    id: "evid-01",
    refNo: "EVID-2026-001",
    testProcedureRef: "TEST-P2P-01",
    fileName: "Oracle_ERP_Payment_Batch_Audit_Log_2025Q4.csv",
    fileType: "CSV / System Audit Trail",
    fileSizeBytes: 4829100,
    stage: "ACCEPTED",
    stageAr: "دليل تم قبوله لدعم الاستنتاج",
    sourceType: "DIRECT_SYSTEM_LOG",
    sourceTypeAr: "سجل مباشر من النظام وقاعدة البيانات (الأعلى موثوقية)",
    reliability: "HIGH",
    reliabilityAr: "موثوقية عالية جداً (High Reliability)",
    collectorName: "أ. عبد الله الشمري",
    collectorRole: "Senior Lead Auditor",
    collectedDate: "2026-02-28",
    sourceDetails: "استخراج مباشر عبر استعلام SQL مشفر من بيئة الإنتاج لقاعدة بيانات Oracle Cloud ERP بحضور مسؤول قواعد البيانات.",
    sha256Hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    isLocked: true,
    lockReason: "دليل معتمد ومقيد يدعم الملاحظة الرقابية الجوهرية F-2026-01؛ لا يجوز حذفه وفق سياسة توكيد الجودة IIA 2330.",
    supportedConclusion: "يثبت تطابق 96.7% من مسيرات السداد مع إعدادات النظام الآلية ويوثق الحالتين اللتين تم فيهما تجاوز الحظر اليدوي.",
    reviewNotes: "تم التحقق المستقل من سلامة الاستعلام ومطابقة عدد السجلات مع كشوف الحسابات العامة (GL Control Accounts).",
    corroborationSteps: "مطابقة التجزئة الرقمية Hash مع النسخة المؤرشفة في خادم التدقيق المستقل."
  },
  {
    id: "evid-02",
    refNo: "EVID-2026-002",
    testProcedureRef: "TEST-P2P-01",
    fileName: "SNB_Bank_Independent_Direct_Confirmation_2025.pdf",
    fileType: "PDF / Signed External Bank Letter",
    fileSizeBytes: 1240500,
    stage: "ACCEPTED",
    stageAr: "دليل تم قبوله لدعم الاستنتاج",
    sourceType: "EXTERNAL_THIRD_PARTY",
    sourceTypeAr: "تأكيد مباشر من طرف ثالث خارجي مستقل (بنوك)",
    reliability: "HIGH",
    reliabilityAr: "موثوقية عالية جداً (High Reliability)",
    collectorName: "أ. فيصل الدوسري",
    collectorRole: "Auditor",
    collectedDate: "2026-03-01",
    sourceDetails: "خطاب تأكيد مصرفي رسمي مرسل مباشرة من البنك الأهلي السعودي إلى بريد المراجعة الداخلية المشفر دون وساطة الإدارة التنفيذية.",
    sha256Hash: "b5d4045c3f466fa91fe2cc6abe79232a1a57cdf104f7a26e716e0a1e2789df78",
    isLocked: true,
    lockReason: "مصادقة بنكية رسمية تؤكد صحة أرصدة المدفوعات السنوية ولا تخضع للحذف.",
    supportedConclusion: "يؤكد مطابقة إجمالي التحويلات المنفذة عبر منصة البنك مع القيود الدفترية في القوائم المالية.",
    reviewNotes: "تم فحص الختم والتوقيعات المصرفية المعتمدة وتأكيد كود سويفت مع المرجع البنكي.",
    corroborationSteps: "المطابقة المباشرة بين الرصيد في الشهادة ورصيد الأستاذ العام بتاريخ 31 ديسمبر."
  },
  {
    id: "evid-03",
    refNo: "EVID-2026-003",
    testProcedureRef: "TEST-P2P-01",
    fileName: "Direct_Procurement_Manual_Tracking_Sheet_Auditee.xlsx",
    fileType: "XLSX / Auditee Prepared Sheet",
    fileSizeBytes: 345000,
    stage: "RECEIVED",
    stageAr: "دليل تم استلامه فقط (قيد التدقيق والتحقق)",
    sourceType: "MANAGEMENT_PROVIDED",
    sourceTypeAr: "مستند يدوي مقدم من الإدارة محل الفحص (يتطلب تدقيقاً)",
    reliability: "LOW",
    reliabilityAr: "موثوقية منخفضة / غير مؤيد (Low Reliability)",
    collectorName: "أ. نورة المطيري",
    collectorRole: "Internal Auditor",
    collectedDate: "2026-03-03",
    sourceDetails: "جدول إكسل استلمه الفريق عبر الإيميل من منسق قسم المشتريات لحصر أوامر الشراء المباشر الأقل من 100 ألف ريال.",
    sha256Hash: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
    isLocked: false,
    supportedConclusion: "لا يدعم أي استنتاج رقابي بمفرده؛ تم وضعه في مرحلة (استلام فقط) لحين مطابقته بسجلات النظام الرسمية.",
    reviewNotes: "⚠️ لا تفترض أن مجرد رفع هذا المستند يثبت صحته! المستند معد يدوياً ويفتقر لسجلات التعديل التاريخية، وظهرت به معادلات غير متطابقة.",
    corroborationSteps: "جارٍ طلب أوامر الشراء الورقية الأصلية والفواتير الضريبية المؤيدة للتحقق من الأرقام الواردة في الإكسل."
  },
  {
    id: "evid-04",
    refNo: "EVID-2026-004",
    testProcedureRef: "TEST-P2P-01",
    fileName: "Physical_Inventory_Inspection_Minutes_Signed.pdf",
    fileType: "PDF / Verified Minutes with Photos",
    fileSizeBytes: 6200000,
    stage: "REVIEWED",
    stageAr: "دليل تمت مراجعته والتحقق منه",
    sourceType: "PHYSICAL_OBSERVATION",
    sourceTypeAr: "معاينة وجرد مادي مباشر وحضور الفريق الميداني",
    reliability: "HIGH",
    reliabilityAr: "موثوقية عالية (High Reliability)",
    collectorName: "أ. فيصل الدوسري",
    collectorRole: "Auditor",
    collectedDate: "2026-03-04",
    sourceDetails: "حضور جرد فعلي في مستودع الرياض المركزي مع تصوير عينات الباركود وفحص بطاقات الصنف مع أمين المستودع المستقل.",
    sha256Hash: "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca7",
    isLocked: false,
    supportedConclusion: "يدعم التحقق من وجود 100% من أصناف العينة المختارة في المستودع بسلامة تامة.",
    reviewNotes: "تم فحص المحضر وتوقيعات كافة أعضاء لجنة الجرد، وتمت مطابقة الأعداد مع رصيد نظام WMS.",
    corroborationSteps: "المطابقة المتقاطعة مع فواتير الشراء وأوامر الصرف المخزني اللاحقة."
  }
];

export const INITIAL_SCOPE_LIMITATIONS: ScopeLimitationRecord[] = [
  {
    id: "lim-01",
    refNo: "LIM-2026-01",
    engagementId: "eng-2026-01",
    title: "حجب سجلات التدقيق التقني للنظام السحابي الخارجي (SaaS Access Logs)",
    requestedInformation: "طلب سجلات الدخول اليومية وتعديلات الصلاحيات التاريخية (System Access & Security Logs) لمنصة إدارة العقود السحابية للفترة من أكتوبر إلى ديسمبر.",
    targetDepartment: "إدارة تقنية المعلومات والشركة المزودة للخدمة السحابية",
    responsibleContact: "م. إبراهيم الجابر (مسؤول العقود السحابية)",
    requestDate: "2026-02-15",
    status: "RESTRICTED_ACCESS",
    statusAr: "تقييد وصول / رفض تزويد البيانات",
    managementJustification: "أفادت الشركة المزودة بأن استخراج السجلات التاريخية الخام يتطلب موافقة أمنية وترقية للباقة بتكلفة إضافية، ولم تبادر الإدارة بتوفيرها حتى تاريخه.",
    impactOnAuditOpinion: "Material Scope Limitation (Qualified / Disclaimer)",
    impactOnAuditOpinionAr: "قيد جوهري على نطاق المراجعة (يؤثر على إبداء الرأي المهني)",
    compensatingProcedures: "تم تطبيق إجراءات تعويضية بالاستعانة بتقارير التدقيق الخارجي SOC 2 Type II للمزود، مع التحفظ المهني في التقرير على عدم التمكن من فحص السجلات المباشرة.",
    escalatedToAuditCommittee: true,
    loggedBy: "أ. عبد الله الشمري (رئيس فريق المراجعة)"
  },
  {
    id: "lim-02",
    refNo: "LIM-2026-02",
    engagementId: "eng-2026-01",
    title: "تأخر إدارة المشتريات في تسليم ملفات عقود المستشارين الدوليين",
    requestedInformation: "ملفات 6 عقود استشارية دولية مبرمة خلال عام 2025 تتجاوز قيمتها 8 ملايين ريال مع وثائق التقييم الفني ومخرجات التسليم.",
    targetDepartment: "إدارة العقود والمشتريات الاستراتيجية",
    responsibleContact: "أ. ماجد القحطاني (مدير عام المشتريات)",
    requestDate: "2026-02-20",
    status: "DELAYED",
    statusAr: "تأخر غير مبرر (تجاوز مهلة الـ 10 أيام)",
    managementJustification: "الإدارة عزت التأخر إلى انتقال الأرشيف الورقي للفرع الجديد وحاجة العقود لمراجعة المستشار القانوني قبل تسليمها.",
    impactOnAuditOpinion: "Compensating Procedures Applied",
    impactOnAuditOpinionAr: "إجراءات تعويضية بديلة قيد التنفيذ",
    compensatingProcedures: "فحص قيود الصرف المالي والتحويلات البنكية للمستشارين من واقع كشوفات البنك لحين تسليم أصول العقود.",
    escalatedToAuditCommittee: false,
    loggedBy: "أ. فيصل الدوسري (مراجع مالي)"
  }
];
