// =========================================================================
// SMART AUDIT PLATFORM - AUDIT DATA ANALYTICS & CAATs MOCK DATA
// (تحليل البيانات واختبارات المراجعة الشاملة وفق معايير IIA و AICPA)
// =========================================================================

import {
  DataImportSource,
  AuditAnalyticsRule,
  FlaggedAuditException,
  CrossBranchComparativeMetric,
} from "./smart-audit-types";

export const INITIAL_DATA_SOURCES: DataImportSource[] = [
  {
    id: "src-erp-01",
    name: "Oracle Cloud ERP - مدفوعات الموردين والحسابات الدائنة (AP & Invoices)",
    sourceType: "DIRECT_ERP_CONNECTOR",
    sourceTypeAr: "ربط آلي مباشر بقاعدة بيانات ERP (API / JDBC)",
    status: "SYNCED",
    statusAr: "متصل ومحدث لحظياً",
    recordsCount: 34250,
    lastSyncDate: "2026-03-14 08:30",
    authorizedBy: "أ. ماجد القحطاني (مدير الحسابات الدائنة)",
    schemaFields: [
      "Invoice_ID", "PO_Number", "Vendor_ID", "Vendor_Name", "Invoice_Amount",
      "Invoice_Date", "Payment_Date", "Bank_Account_IBAN", "Entered_By_User",
      "Approved_By_User", "Creation_Timestamp", "Branch_Code"
    ]
  },
  {
    id: "src-gl-02",
    name: "SAP S/4HANA - قيود اليومية والأستاذ العام (General Ledger Entries)",
    sourceType: "DIRECT_ERP_CONNECTOR",
    sourceTypeAr: "ربط آلي مباشر بقاعدة بيانات ERP (API / JDBC)",
    status: "SYNCED",
    statusAr: "متصل ومحدث لحظياً",
    recordsCount: 88100,
    lastSyncDate: "2026-03-14 09:15",
    authorizedBy: "أ. فيصل الدوسري (مدير الإدارة المالية)",
    schemaFields: [
      "Journal_Batch_ID", "Entry_Number", "Account_Code", "Account_Name", "Debit_Amount",
      "Credit_Amount", "Posting_Date", "Effective_Date", "Source_Code", "User_ID",
      "Is_Manual_Entry", "Period_Status_At_Entry", "Branch_Code"
    ]
  },
  {
    id: "src-hr-03",
    name: "Oracle HCM - بيانات الموظفين والرواتب والحسابات البنكية",
    sourceType: "DATABASE_VIEW",
    sourceTypeAr: "عرض مؤمن لقاعدة بيانات الموارد البشرية (Secure DB View)",
    status: "SYNCED",
    statusAr: "متصل ومحدث لحظياً",
    recordsCount: 1420,
    lastSyncDate: "2026-03-13 18:00",
    authorizedBy: "د. خالد السبيعي (مدير عام الموارد البشرية)",
    schemaFields: [
      "Employee_ID", "National_ID", "Full_Name", "Department", "Job_Title",
      "Bank_IBAN", "Mobile_Number", "National_Address", "Hire_Date", "Exit_Date", "Employment_Status"
    ]
  },
  {
    id: "src-ven-04",
    name: "ملف سجل الموردين المعتمدين والمحدث (Vendor Master File - CSV/Excel)",
    sourceType: "FILE_UPLOAD_CSV_EXCEL",
    sourceTypeAr: "ملف مستورد معتمد (CSV / Excel Import)",
    status: "IMPORTED",
    statusAr: "مستورد ومطابق",
    recordsCount: 480,
    lastSyncDate: "2026-03-12 14:00",
    authorizedBy: "أ. نورة المطيري (مراجع مشتريات)",
    schemaFields: [
      "Vendor_Code", "Commercial_Registration_CR", "Vendor_Legal_Name", "Contact_Person",
      "Phone_Number", "Bank_IBAN", "Tax_Number_VAT", "City", "Approval_Status"
    ]
  }
];

export const INITIAL_ANALYTICS_RULES: AuditAnalyticsRule[] = [
  {
    id: "rule-dup-01",
    code: "RULE-DUP-01",
    title: "كشف المعاملات والمدفوعات المكررة (Duplicate Payments & Invoices)",
    category: "DUPLICATES",
    categoryAr: "معاملات ومدفوعات مكررة",
    description: "فحص ومطابقة الفواتير التي تشترك في نفس كود المورد ونفس المبلغ وتواريخ إصدار متقاربة خلال فترة 10 أيام أو نفس رقم الفاتورة بعد إزالة المسافات والرموز.",
    queryLogic: "SELECT A.*, B.* FROM Invoices A JOIN Invoices B ON A.Vendor_ID = B.Vendor_ID AND A.Invoice_Amount = B.Invoice_Amount AND A.Invoice_ID <> B.Invoice_ID AND ABS(DATEDIFF(day, A.Invoice_Date, B.Invoice_Date)) <= 10",
    expectedErrorRate: 0.15,
    analysisLimitations: "يقتصر الفحص على الفواتير المرفوعة في نظام ERP ولا يشمل المدفوعات النثرية اليدوية للمكاتب الإقليمية.",
    totalTested: 34250,
    flaggedCount: 4,
    severity: "High",
    severityAr: "عالية",
    executionStatus: "Executed",
    lastRunTime: "2026-03-14 10:00"
  },
  {
    id: "rule-split-02",
    code: "RULE-SPLIT-02",
    title: "كشف العمليات المجزأة لتفادي سقف الصلاحيات (Split Transactions / Structuring)",
    category: "SPLIT_TRANSACTIONS",
    categoryAr: "تجزئة العمليات وأوامر الشراء",
    description: "رصد أوامر الشراء أو طلبات الصرف الصادرة لنفس المورد خلال 72 ساعة بقيم تقل مباشرة عن سقف صلاحية التوقيع (مثال: بين 90,000 و 99,999 ريال لتفادي سقف 100,000 ريال).",
    queryLogic: "SELECT Vendor_ID, COUNT(*), SUM(PO_Amount) FROM Purchase_Orders WHERE PO_Amount BETWEEN 85000 AND 99999 GROUP BY Vendor_ID, DATEADD(day, -3, PO_Date) HAVING COUNT(*) >= 2",
    expectedErrorRate: 0.3,
    analysisLimitations: "قد تكون بعض التجزئات مبررة بفصول محاسبية منفصلة لمشاريع مختلفة، ويلزم فحص أمر الشراء الأصلي للتحقق.",
    totalTested: 12480,
    flaggedCount: 6,
    severity: "High",
    severityAr: "عالية",
    executionStatus: "Executed",
    lastRunTime: "2026-03-14 10:05"
  },
  {
    id: "rule-offhrs-03",
    code: "RULE-OFFHRS-03",
    title: "كشف العمليات والقيود خارج ساعات العمل والعطلات (Off-Hours & Weekend Activity)",
    category: "OFF_HOURS",
    categoryAr: "عمليات خارج أوقات الدوام الرسمي",
    description: "فلترة القيود المحاسبية والمعاملات المالية المسجلة بين الساعة 9:00 مساءً و 6:00 صباحاً أو خلال أيام الجمعة والسبت والعطلات الرسمية.",
    queryLogic: "SELECT * FROM GL_Entries WHERE DATEPART(weekday, Creation_Timestamp) IN (6, 7) OR DATEPART(hour, Creation_Timestamp) NOT BETWEEN 7 AND 18",
    expectedErrorRate: 0.8,
    analysisLimitations: "تستثنى القيود الآلية الناتجة عن دورات الإقفال المبرمجة آلياً (Batch Jobs).",
    totalTested: 88100,
    flaggedCount: 14,
    severity: "Medium",
    severityAr: "متوسطة",
    executionStatus: "Executed",
    lastRunTime: "2026-03-14 10:10"
  },
  {
    id: "rule-jnl-04",
    code: "RULE-JNL-04",
    title: "كشف القيود اليدوية غير المعتادة والتعديلات بعد الإقفال (Post-Close & Manual Entries)",
    category: "MANUAL_JOURNALS",
    categoryAr: "قيود يدوية وتعديلات بعد الإقفال",
    description: "فحص قيود اليومية ذات المبالغ الدائرية (مثل 1,000,000 ريال بالضبط)، أو التي تم ترحيلها بعد تاريخ إقفال الفترة المالية (Backdated Entries)، أو الموجهة لحسابات نقدية دون أمر صرف.",
    queryLogic: "SELECT * FROM GL_Entries WHERE Is_Manual_Entry = 1 AND (Period_Status_At_Entry = 'CLOSED' OR Debit_Amount % 100000 = 0)",
    expectedErrorRate: 0.2,
    analysisLimitations: "بعض القيود اليدوية تمثل تسويات سنوية معتمدة من المراجع الخارجي، وتتطلب فحص توقيع المدير المالي.",
    totalTested: 88100,
    flaggedCount: 8,
    severity: "High",
    severityAr: "عالية",
    executionStatus: "Executed",
    lastRunTime: "2026-03-14 10:15"
  },
  {
    id: "rule-auth-05",
    code: "RULE-AUTH-05",
    title: "كشف المعاملات التي تتجاوز حدود الصلاحيات المعتمدة (Exceeded DoA Limits)",
    category: "AUTHORITY_LIMITS",
    categoryAr: "تجاوز حدود التفويض المالي",
    description: "مطابقة قيمة المعاملات المعتمدة مع سقف التفويض المالي المحدد لدرجة المستخدم في جدول الصلاحيات الرسمي (Delegation of Authority).",
    queryLogic: "SELECT PO.*, DOA.Max_Limit FROM Purchase_Orders PO JOIN DOA_Matrix DOA ON PO.Approver_Role = DOA.Role_Code WHERE PO.PO_Amount > DOA.Max_Limit",
    expectedErrorRate: 0.05,
    analysisLimitations: "يجب التأكد من عدم وجود تفويض استثنائي مؤقت بسبب إجازة المسؤول.",
    totalTested: 12480,
    flaggedCount: 3,
    severity: "High",
    severityAr: "عالية",
    executionStatus: "Executed",
    lastRunTime: "2026-03-14 10:20"
  },
  {
    id: "rule-similar-06",
    code: "RULE-SIMILAR-06",
    title: "كشف تشابه بيانات الموردين والموظفين والعملاء (Matching Vendor & Employee Data)",
    category: "SIMILAR_ENTITIES",
    categoryAr: "تطابق الحسابات البنكية والهواتف وتضارب المصالح",
    description: "المطابقة المتقاطعة الآلية بين قاعدة بيانات الموردين والموظفين للبحث عن تطابق في رقم الآيبان البنكي، أو رقم الهاتف، أو العنوان الوطني لكشف الموردين الوهميين وتضارب المصالح.",
    queryLogic: "SELECT V.Vendor_Code, V.Vendor_Legal_Name, E.Employee_ID, E.Full_Name, V.Bank_IBAN FROM Vendors V JOIN Employees E ON V.Bank_IBAN = E.Bank_IBAN OR V.Phone_Number = E.Mobile_Number",
    expectedErrorRate: 0.01,
    analysisLimitations: "قد يحدث تشابه اسمي غير مقصود، لكن تطابق الآيبان يُعد مؤشراً حرجاً يتطلب فحصاً فورياً.",
    totalTested: 480,
    flaggedCount: 2,
    severity: "High",
    severityAr: "عالية",
    executionStatus: "Executed",
    lastRunTime: "2026-03-14 10:25"
  },
  {
    id: "rule-benford-07",
    code: "RULE-BENFORD-07",
    title: "كشف القيم الشاذة واختبار قانون بنفورد للرقم الأول (Benford's Law Outliers)",
    category: "OUTLIERS_BENFORD",
    categoryAr: "القيم الشاذة وقانون بنفورد الإحصائي",
    description: "تحليل توزيع الرقم الأول لأرقام المعاملات ومقارنتها بالتوزيع اللوغاريتمي الطبيعي لبنفورد لكشف التدخل البشري وافتعال الأرقام العشوائية.",
    queryLogic: "ANALYZE_FIRST_DIGIT_DISTRIBUTION(Invoices.Invoice_Amount) COMPARED_TO_BENFORD_CURVE(Alpha = 0.05, Z_Score_Threshold = 1.96)",
    expectedErrorRate: 1.0,
    analysisLimitations: "قانون بنفورد يتطلب حجماً لا يقل عن 1,000 معاملة طبيعية ويفقد دقته في الأسعار المحددة تنظيمياً.",
    totalTested: 34250,
    flaggedCount: 5,
    severity: "Medium",
    severityAr: "متوسطة",
    executionStatus: "Executed",
    lastRunTime: "2026-03-14 10:30"
  },
  {
    id: "rule-trend-08",
    code: "RULE-TREND-08",
    title: "تحليل الاتجاهات والتباينات غير المبررة بين الفترات (Trend & Variance Analysis)",
    category: "TRENDS_VARIANCE",
    categoryAr: "تحليل الاتجاهات والتغيرات غير الاعتيادية",
    description: "مقارنة مصروفات الفروع الشهرية بالمتوسط التاريخي ورصد القفزات التي تتجاوز نسبة 40% في شهر واحد دون مبرر ميزانية معتمد.",
    queryLogic: "SELECT Branch_Code, Expense_Category, Current_Month, Prior_3M_Avg, ((Current_Month - Prior_3M_Avg) / Prior_3M_Avg) * 100 AS Growth_Rate WHERE Growth_Rate > 40",
    expectedErrorRate: 1.5,
    analysisLimitations: "المواسم التشغيلية الاستثنائية قد تفسر بعض الارتفاعات كشهر رمضان وموسم الحج.",
    totalTested: 24,
    flaggedCount: 3,
    severity: "Medium",
    severityAr: "متوسطة",
    executionStatus: "Executed",
    lastRunTime: "2026-03-14 10:35"
  }
];

export const INITIAL_FLAGGED_EXCEPTIONS: FlaggedAuditException[] = [
  {
    id: "exc-01",
    ruleCode: "RULE-DUP-01",
    ruleTitle: "كشف المعاملات والمدفوعات المكررة",
    category: "DUPLICATES",
    categoryAr: "مدفوعات مكررة",
    transactionRef: "INV-2026-8801 / INV-2026-8802",
    transactionDate: "2026-02-18",
    amountSAR: 84500,
    branchOrEntity: "فرع الرياض الرئيسي - قطاع التقنية",
    flagReason: "فاتورتان صادرتان لنفس المورد (شركة التقنية المتقدمة) بنفس القيمة الدقيقة 84,500 ريال بفارق 4 أيام برقمين مختلفين للمطالبة عن نفس رخصة البرمجيات.",
    investigationClassification: "WORTHY_OF_INVESTIGATION",
    investigationClassificationAr: "حالة تستحق الفحص والتحقق (وليست احتيالاً مؤكداً)",
    auditTrailData: {
      originalSystem: "Oracle Cloud ERP - AP Module",
      userAccount: "fin_accountant_04",
      timestamp: "2026-02-18 14:22:10",
      originalRecordJson: {
        Invoice_A: "INV-2026-8801",
        Invoice_B: "INV-2026-8802",
        Vendor_Name: "Advanced Tech Solutions LLC",
        Amount: 84500,
        PO_Ref: "PO-2026-0911"
      }
    },
    humanReviewStatus: "Under Investigation",
    humanReviewStatusAr: "قيد التحقيق الميداني للمراجع",
    assignedInvestigator: "أ. عبد الله الشمري",
    auditorWorkNotes: "جارٍ التواصل مع إدارة الحسابات الدائنة للتحقق مما إذا كان تكرار إدخال من المورد دون قصد أم مطالبة مزدوجة، تم إيقاف الصرف مؤقتاً بالبنك."
  },
  {
    id: "exc-02",
    ruleCode: "RULE-SPLIT-02",
    ruleTitle: "كشف العمليات المجزأة لتفادي سقف الصلاحيات",
    category: "SPLIT_TRANSACTIONS",
    categoryAr: "تجزئة عمليات",
    transactionRef: "PO-2026-4401 / PO-2026-4402",
    transactionDate: "2026-02-24",
    amountSAR: 194000,
    branchOrEntity: "فرع جدة الغربي - قطاع التشغيل",
    flagReason: "أمران شراء بقيمة 98,000 ريال و 96,000 ريال صدرا لنفس المورد بفارق 3 ساعات لتوريد كابلات كهربائية؛ مما يشير إلى احتمالية تجزئة المعاملة لتفادي موافقة المدير التنفيذي (سقف 100 ألف).",
    investigationClassification: "WORTHY_OF_INVESTIGATION",
    investigationClassificationAr: "حالة تستحق الفحص والتحقق (اشتباه تجزئة)",
    auditTrailData: {
      originalSystem: "Oracle Cloud ERP - Purchasing",
      userAccount: "proc_buyer_02",
      timestamp: "2026-02-24 11:05:00",
      originalRecordJson: {
        PO_1: "PO-2026-4401 (98,000 SAR)",
        PO_2: "PO-2026-4402 (96,000 SAR)",
        Vendor_Code: "VEND-8102",
        DoA_Limit: 100000
      }
    },
    humanReviewStatus: "Pending Human Review",
    humanReviewStatusAr: "بانتظار الفحص والتحقق البشري",
    assignedInvestigator: "أ. فيصل الدوسري",
    auditorWorkNotes: "تم إدراج المعاملة في عينة الفحص المستندي لمقابلة مسؤول المشتريات والاطلاع على طلب الشراء الأصلي."
  },
  {
    id: "exc-03",
    ruleCode: "RULE-SIMILAR-06",
    ruleTitle: "كشف تشابه بيانات الموردين والموظفين",
    category: "SIMILAR_ENTITIES",
    categoryAr: "تضارب مصالح وتشابه بيانات",
    transactionRef: "VEND-MATCH-09",
    transactionDate: "2026-03-01",
    amountSAR: 156000,
    branchOrEntity: "الإدارة العامة - قطاع الخدمات اللوجستية",
    flagReason: "تطابق تام في رقم الحساب البنكي (IBAN) بين مورد خدمات صيانة مسجل حديثاً وموظف يعمل مشرفاً بقسم المشتريات العامة.",
    investigationClassification: "WORTHY_OF_INVESTIGATION",
    investigationClassificationAr: "حالة حرجة تستحق الفحص الفوري (شبهة تعارض مصالح)",
    auditTrailData: {
      originalSystem: "Oracle HCM & Vendor Master Bridge",
      userAccount: "system_batch_recon",
      timestamp: "2026-03-01 02:00:15",
      originalRecordJson: {
        Matched_IBAN: "SA4480000201608010149921",
        Employee_Name: "م. س. الشريف (مشرف مشتريات)",
        Vendor_Name: "مؤسسة الأفق للخدمات العامة",
        Total_Paid_SAR: 156000
      }
    },
    humanReviewStatus: "Under Investigation",
    humanReviewStatusAr: "قيد التحقيق الميداني السري",
    assignedInvestigator: "أ. عبد الله الشمري (CAE Deputy)",
    auditorWorkNotes: "تم سحب ملف المورد وسجل الشركة من وزارة التجارة؛ تبين أن المؤسسة مسجلة باسم شقيق الموظف، وجارٍ استكمال إجراءات التحقيق المهني وفق ميثاق الأخلاقيات."
  },
  {
    id: "exc-04",
    ruleCode: "RULE-JNL-04",
    ruleTitle: "كشف القيود اليدوية والتعديلات بعد الإقفال",
    category: "MANUAL_JOURNALS",
    categoryAr: "قيود يدوية بعد الإقفال",
    transactionRef: "JNL-2026-9901",
    transactionDate: "2026-01-12",
    amountSAR: 2500000,
    branchOrEntity: "المركز المالي الرئيسي",
    flagReason: "قيد يومية يدوي بمبلغ دائري 2,500,000 ريال تم ترحيله في 12 يناير بأثر رجعي للفترة المنتهية في 31 ديسمبر دون إرفاق إشعار تسوية بنكي مستقل.",
    investigationClassification: "WORTHY_OF_INVESTIGATION",
    investigationClassificationAr: "حالة تستحق الفحص والتحقق (قيد استثنائي)",
    auditTrailData: {
      originalSystem: "SAP S/4HANA - GL",
      userAccount: "fin_controller_01",
      timestamp: "2026-01-12 23:45:00",
      originalRecordJson: {
        Batch_ID: "JNL-2026-9901",
        Debit_Account: "110101 (نقدية بالبنوك)",
        Credit_Account: "410200 (إيرادات استثنائية مؤجلة)",
        Amount: 2500000
      }
    },
    humanReviewStatus: "Cleared by Auditor",
    humanReviewStatusAr: "تمت التبرئة والفحص (استثناء مبرر وموثق)",
    assignedInvestigator: "أ. نورة المطيري",
    auditorWorkNotes: "تم فحص القيد وتبين أنه يمثل تسوية سنوية لأرباح أسهم معتمدة من مجلس الإدارة، وتم الحصول على محضر الاجتماع وإشعار البنك المؤيد وقفل الملاحظة.",
    dispositionDate: "2026-02-10"
  },
  {
    id: "exc-05",
    ruleCode: "RULE-OFFHRS-03",
    ruleTitle: "كشف العمليات خارج أوقات الدوام الرسمي",
    category: "OFF_HOURS",
    categoryAr: "عمليات خارج أوقات العمل",
    transactionRef: "PAY-2026-0199",
    transactionDate: "2026-02-28",
    amountSAR: 320000,
    branchOrEntity: "فرع الشرقية - الدمام",
    flagReason: "تحويل بنكي بمبلغ 320,000 ريال تم اعتماده الساعة 2:45 فجر يوم الجمعة من خلال بوابة الخدمات المصرفية للشركات.",
    investigationClassification: "WORTHY_OF_INVESTIGATION",
    investigationClassificationAr: "حالة تستحق الفحص والتحقق (توقيت استثنائي)",
    auditTrailData: {
      originalSystem: "Corporate Banking Host-to-Host",
      userAccount: "treasury_sign_02",
      timestamp: "2026-02-28 02:45:22",
      originalRecordJson: {
        Payment_ID: "PAY-2026-0199",
        Beneficiary: "National Port Authority",
        Purpose: "Emergency Customs Clearance"
      }
    },
    humanReviewStatus: "Cleared by Auditor",
    humanReviewStatusAr: "تمت التبرئة والفحص (عملية طارئة مبررة)",
    assignedInvestigator: "أ. فيصل الدوسري",
    auditorWorkNotes: "التحويل خاص برسوم جمركية طارئة لتفريغ شحنة معدات بميناء الملك عبد العزيز لتفادي غرامات أرضيات تأخير، ومؤيدة بمذكرة رسمية معتمدة.",
    dispositionDate: "2026-03-05"
  }
];

export const INITIAL_CROSS_BRANCH_METRICS: CrossBranchComparativeMetric[] = [
  {
    branchCode: "BR-RUH",
    branchName: "المركز الرئيسي - الرياض",
    totalTransactions: 42100,
    exceptionsRate: 0.12,
    totalVolumeSAR: 185000000,
    unusualJournalsCount: 4,
    offHoursCount: 8,
    splitCount: 2,
    riskScore: 24
  },
  {
    branchCode: "BR-JED",
    branchName: "الفرع الغربي - جدة",
    totalTransactions: 28400,
    exceptionsRate: 0.48,
    totalVolumeSAR: 92000000,
    unusualJournalsCount: 3,
    offHoursCount: 4,
    splitCount: 5,
    riskScore: 68
  },
  {
    branchCode: "BR-DMM",
    branchName: "الفرع الشرقي - الدمام",
    totalTransactions: 19800,
    exceptionsRate: 0.22,
    totalVolumeSAR: 64000000,
    unusualJournalsCount: 1,
    offHoursCount: 2,
    splitCount: 1,
    riskScore: 32
  },
  {
    branchCode: "BR-JUB",
    branchName: "فرع الجبيل الصناعي",
    totalTransactions: 9200,
    exceptionsRate: 0.18,
    totalVolumeSAR: 38000000,
    unusualJournalsCount: 0,
    offHoursCount: 1,
    splitCount: 0,
    riskScore: 18
  }
];
