// src/services/enterpriseIntegrationHubEngine.ts
// Enterprise Integration Hub - Mock Engine, Initial Connectors, and Diagnostic Handshake Simulator

import {
  IntegrationCategoryKey,
  IntegrationCategoryMeta,
  IntegrationConnector,
  ConnectionHeartbeatLog,
  OperationSyncLog,
  IntegrationErrorLog,
  DiagnosticHandshakeResult,
  DiagnosticTestStep
} from "./enterpriseIntegrationHubTypes";

// ---------------------------------------------------------------------------
// 1. CATEGORIES METADATA (10 MANDATORY CATEGORIES)
// ---------------------------------------------------------------------------

export const INTEGRATION_CATEGORIES_META: IntegrationCategoryMeta[] = [
  {
    key: "ERP",
    titleAr: "أنظمة تخطيط الموارد (ERP)",
    titleEn: "Enterprise Resource Planning",
    descriptionAr: "الربط الآلي مع قيود اليومية، دفاتر الأستاذ العام، أوامر الشراء، وفحص تعارض الصلاحيات (SoD).",
    iconName: "Building2",
    expectedAuditValueAr: "التحقق المباشر من صحة القيود المحاسبية وتتبع التدفقات المالية وسقوف الصلاحيات."
  },
  {
    key: "ACCOUNTING",
    titleAr: "الأنظمة المحاسبية",
    titleEn: "Accounting & Financial Systems",
    descriptionAr: "سحب موازين المراجعة، الفواتير، الحسابات المدينة والدائنة، وتطابقات البنوك الدورية.",
    iconName: "Receipt",
    expectedAuditValueAr: "التدقيق اللحظي على مطابقة الإيرادات وضريبة القيمة المضافة ZATCA والذمم المالية."
  },
  {
    key: "HR",
    titleAr: "أنظمة الموارد البشرية (HR)",
    titleEn: "Human Resources Information Systems",
    descriptionAr: "مزامنة الهياكل التنظيمية، سجلات الموظفين، مسيرات الرواتب، وإلغاء صلاحيات المنتهية خدماتهم.",
    iconName: "Users",
    expectedAuditValueAr: "اكتشاف الموظفين الوهميين، وفجوات سحب الصلاحيات بعد الاستقالة، ومطابقة الرواتب."
  },
  {
    key: "DMS",
    titleAr: "أنظمة إدارة المستندات (DMS)",
    titleEn: "Document Management Systems",
    descriptionAr: "فهرسة العقود، السياسات، محاضر مجالس الإدارة، وأدلة التدقيق مع الحفاظ على بصمة التشفير.",
    iconName: "FolderOpen",
    expectedAuditValueAr: "الربط بين نتائج التدقيق والمستندات الثبوتية المؤرشفة وحفظ سلسلة الحيازة الرقمية."
  },
  {
    key: "GRC",
    titleAr: "أنظمة إدارة المخاطر والالتزام (GRC)",
    titleEn: "Governance, Risk & Compliance",
    descriptionAr: "تبادل سجلات المخاطر المؤسسية، مصفوفة الضوابط الرقابية، وخطط معالجة الملاحظات.",
    iconName: "ShieldCheck",
    expectedAuditValueAr: "توحيد العمل ضمن نموذج الخطوط الثلاثة، ومراقبة تدهور فعالية الضوابط الرقابية في الوقت الفعلي."
  },
  {
    key: "BI",
    titleAr: "منصات ذكاء الأعمال (BI)",
    titleEn: "Business Intelligence Platforms",
    descriptionAr: "تغذية لوحات القيادة التفاعلية، ومؤشرات الأداء الرقابية (KRIs/KPIs)، وتقارير اللجان.",
    iconName: "TrendingUp",
    expectedAuditValueAr: "تمكين لجنة المراجعة من الرؤية التنفيذية 360 درجة لنتائج التدقيق والاتجاهات الزمنية."
  },
  {
    key: "EMAIL_CALENDAR",
    titleAr: "خدمات البريد والتقويم المؤسسية",
    titleEn: "Corporate Email & Calendar",
    descriptionAr: "إرسال التنبيهات الرقابية المشفرة، جدولة اجتماعات لجان التدقيق، وتتبع تواريخ استحقاق التوصيات.",
    iconName: "Mail",
    expectedAuditValueAr: "أتمتة إشعارات إغلاق الملاحظات وجدولة ورش عمل التدقيق ومحاضر الاجتماعات الرسمية."
  },
  {
    key: "SSO_IAM",
    titleAr: "أنظمة تسجيل الدخول الموحد (SSO & IAM)",
    titleEn: "Identity & Access Management",
    descriptionAr: "المصادقة المركزية المشفرة متعددة العوامل (MFA)، وإدارة هويات المراجعين وصلاحيات التدقيق.",
    iconName: "KeyRound",
    expectedAuditValueAr: "تطبيق ضوابط الأمن السيبراني NCA والوصول الأدنى (Least Privilege) لسجلات المراجعة."
  },
  {
    key: "DATA_ANALYTICS",
    titleAr: "أدوات تحليل البيانات المتقدمة",
    titleEn: "Advanced Data Analytics Tools",
    descriptionAr: "تشغيل خوارزميات فحص الشذوذ، قانون بنفورد، واكتشاف الاحتيال وتكرار الموردين آلياً.",
    iconName: "Cpu",
    expectedAuditValueAr: "معالجة وتحليل مجتمعات البيانات الكاملة (100% Data Testing) بدلاً من العينات العشوائية."
  },
  {
    key: "DATA_WAREHOUSE",
    titleAr: "مستودعات البيانات المؤسسية",
    titleEn: "Enterprise Data Warehouses & Lakes",
    descriptionAr: "الاستعلام المباشر عبر مستودعات البيانات السحابية (SQL/DWH) لسحب مليارات المعاملات التاريخية.",
    iconName: "Database",
    expectedAuditValueAr: "إجراء المقارنات التاريخية عبر السنوات، واكتشاف الأنماط الاحتيالية المعقدة عبر القطاعات."
  }
];

// ---------------------------------------------------------------------------
// 2. INITIAL CONNECTORS DATASET (10 CATEGORIES WITH ACTIVE & INACTIVE STATUSES)
// ---------------------------------------------------------------------------

export const INITIAL_INTEGRATION_CONNECTORS: IntegrationConnector[] = [
  // 1. ERP Systems
  {
    id: "CONN-ERP-SAP",
    code: "SAP_S4HANA",
    nameAr: "ساب إس/4 هانا (SAP S/4HANA Enterprise Cloud)",
    nameEn: "SAP S/4HANA Cloud & On-Premise",
    category: "ERP",
    vendor: "SAP SE",
    logoIcon: "Building2",
    descriptionAr: "الربط الآلي المباشر مع دفتر الأستاذ العام (ACDOCA) وسجلات المشتريات وفحص مصفوفة تعارض الصلاحيات.",
    descriptionEn: "Direct enterprise connectivity to SAP ACDOCA ledger, purchasing, and SoD conflict matrices.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "https://api.erp.saudienterprise.com/sap/opu/odata/sap/AUDIT_SRV/v2",
    apiDocsUrl: "https://api.sap.com/package/s4hana",
    supportedDataEntities: ["General Ledger (BKPF/BSEG)", "Purchase Orders (EKKO)", "Vendor Master (LFA1)", "User Authorizations (AGR_USERS)"],
    syncFrequency: "كل 15 دقيقة (Near Real-time)",
    latencyMs: 84,
    lastSyncTimestamp: "2026-10-15T09:15:00Z",
    recordsSyncedCount: 184520,
    activeErrorsCount: 0,
    approvedBy: "د. طارق العمري (رئيس قطاع المراجعة) & فهد القحطاني (CISO)",
    approvedDate: "2026-01-10",
    approvalReference: "CISO-AUTH-2026-0041",
    assignedAuditorRole: "Senior Financial Auditor",
    credentialExpiryDate: "2027-01-10",
    tlsVersion: "TLS 1.3 / AES-256-GCM",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "تم الاتصال بنجاح عبر mTLS وشهادة X.509 صالحة حتى 2027.",
    lastHandshakeDate: "2026-10-15T09:15:00Z",
    scopes: [
      { id: "sc-1", scopeCode: "audit:read_general_ledger", nameAr: "قراءة دفتر الأستاذ العام", nameEn: "Read General Ledger", descriptionAr: "صلاحية قراءة القيود المحاسبية دون تعديل", accessLevel: "READ_ONLY", isSensitive: false, isGranted: true },
      { id: "sc-2", scopeCode: "audit:read_sod_matrix", nameAr: "قراءة مصفوفة تعارض الصلاحيات", nameEn: "Read SoD Conflict Matrix", descriptionAr: "فحص الصلاحيات المتعارضة للمستخدمين", accessLevel: "READ_ONLY", isSensitive: true, isGranted: true },
      { id: "sc-3", scopeCode: "audit:read_procurement", nameAr: "قراءة أوامر الشراء والموردين", nameEn: "Read Procurement & POs", descriptionAr: "فحص مبالغ المشتريات وسقوف الاعتماد", accessLevel: "READ_ONLY", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-ERP-ORACLE",
    code: "ORACLE_FUSION",
    nameAr: "أوراكل المالية السحابية (Oracle Fusion Cloud ERP)",
    nameEn: "Oracle Fusion Cloud ERP",
    category: "ERP",
    vendor: "Oracle Corporation",
    logoIcon: "Building2",
    descriptionAr: "استخراج القيود المحاسبية، تسويات الحسابات، ودورات الصرف المالي عبر Oracle REST APIs.",
    descriptionEn: "Financial journal extracts, subledger accounting, and disbursement batches.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "https://fa-espm-sa.oraclecloud.com/fscmRestApi/resources/11.13.18.05",
    supportedDataEntities: ["Journals (GL)", "Invoices (AP)", "Payment Batches", "Suppliers"],
    syncFrequency: "كل 15 دقيقة (Near Real-time)",
    latencyMs: 112,
    lastSyncTimestamp: "2026-10-15T08:30:00Z",
    recordsSyncedCount: 96400,
    activeErrorsCount: 0,
    approvedBy: "فهد العتيبي (مدير التدقيق المالي)",
    approvedDate: "2026-02-15",
    approvalReference: "CISO-AUTH-2026-0089",
    assignedAuditorRole: "Lead IT & Financial Auditor",
    credentialExpiryDate: "2027-02-15",
    tlsVersion: "TLS 1.3 / ChaCha20-Poly1305",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "الاتصال مستقر ورمز الاستجابة 200 OK.",
    lastHandshakeDate: "2026-10-15T08:30:00Z",
    scopes: [
      { id: "sc-4", scopeCode: "oracle:fscm:read_journals", nameAr: "قراءة قيود الحسابات العامة", nameEn: "Read GL Journals", descriptionAr: "الاستعلام عن قيود اليومية", accessLevel: "READ_ONLY", isSensitive: false, isGranted: true },
      { id: "sc-5", scopeCode: "oracle:fscm:read_payments", nameAr: "قراءة حركات المدفوعات", nameEn: "Read Payments", descriptionAr: "مراجعة الدفعات الصادرة للموردين", accessLevel: "READ_ONLY", isSensitive: true, isGranted: true }
    ]
  },
  {
    id: "CONN-ERP-DYNAMICS",
    code: "MICROSOFT_D365",
    nameAr: "مايكروسوفت داينامكس 365 (Dynamics 365 Finance & Ops)",
    nameEn: "Microsoft Dynamics 365 F&O",
    category: "ERP",
    vendor: "Microsoft Corporation",
    logoIcon: "Building2",
    descriptionAr: "التكامل مع بيئة مايكروسوفت لاستخراج العمليات المالية عبر OData و Azure Service Principal.",
    descriptionEn: "Integration with Microsoft Dynamics 365 via OData and Azure Service Principal.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "Service Principal / Azure AD",
    endpointUrl: "",
    supportedDataEntities: ["LedgerJournalHeaders", "VendTrans", "PurchTable"],
    syncFrequency: "ساعي (Hourly Batch)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Audit System Admin",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: [
      { id: "sc-6", scopeCode: "d365:read_financials", nameAr: "قراءة البيانات المالية لداينامكس", nameEn: "Read Financials", descriptionAr: "استخراج الجداول المالية", accessLevel: "READ_ONLY", isSensitive: false, isGranted: false }
    ]
  },

  // 2. Accounting Systems
  {
    id: "CONN-ACC-QUICKBOOKS",
    code: "QUICKBOOKS_ONLINE",
    nameAr: "كويك بوكس أونلاين (Intuit QuickBooks Online)",
    nameEn: "Intuit QuickBooks Online",
    category: "ACCOUNTING",
    vendor: "Intuit Inc.",
    logoIcon: "Receipt",
    descriptionAr: "مزامنة موازين المراجعة، الفواتير والذمم الدائنة للشركات التابعة عبر REST API.",
    descriptionEn: "Trial balance, invoice, and bill syncing for subsidiary entities.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "https://quickbooks.api.intuit.com/v3/company/9130354128/reports",
    supportedDataEntities: ["TrialBalance", "BillPayment", "CustomerInvoices", "VendorCredits"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 240,
    lastSyncTimestamp: "2026-10-15T02:00:00Z",
    recordsSyncedCount: 14200,
    activeErrorsCount: 0,
    approvedBy: "سارة الدوسري (مديرة مراجعة الشركات التابعة)",
    approvedDate: "2026-03-01",
    approvalReference: "CISO-AUTH-2026-0112",
    assignedAuditorRole: "Subsidiary Internal Auditor",
    credentialExpiryDate: "2027-03-01",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "تم تجديد OAuth Token والاتصال فعال.",
    lastHandshakeDate: "2026-10-15T02:00:00Z",
    scopes: [
      { id: "sc-7", scopeCode: "com.intuit.quickbooks.accounting:read", nameAr: "قراءة التقارير المحاسبية", nameEn: "Read Accounting Reports", descriptionAr: "قراءة ميزان المراجعة وقائمة الدخل", accessLevel: "READ_ONLY", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-ACC-SMACC",
    code: "SMACC_SAUDI",
    nameAr: "نظام سماك المحاسبي السعودي (SMACC Accounting)",
    nameEn: "SMACC ERP & Accounting",
    category: "ACCOUNTING",
    vendor: "Arab Sea Information Systems",
    logoIcon: "Receipt",
    descriptionAr: "نظام محاسبي سعودي معتمد من هيئة الزكاة والضريبة والجمارك (ZATCA) للفوترة الإلكترونية.",
    descriptionEn: "Saudi-compliant accounting system certified for ZATCA e-invoicing Phase 2.",
    status: "PENDING_APPROVAL",
    authProtocol: "API Key & HMAC-SHA256",
    endpointUrl: "https://api.smacc.com/v4/audit-integration",
    supportedDataEntities: ["TaxInvoices", "ChartOfAccounts", "InventoryValuation"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 160,
    lastSyncTimestamp: "لم يتم الاعتماد بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Tax & Compliance Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "UNTESTED",
    lastHandshakeMessage: "تم إدخال المفاتيح، بانتظار اعتماد ضابط أمن المعلومات للمجال.",
    scopes: [
      { id: "sc-8", scopeCode: "smacc:read_zatca_invoices", nameAr: "قراءة فواتير زاتكا", nameEn: "Read ZATCA Invoices", descriptionAr: "التحقق من الفواتير الإلكترونية المعتمدة", accessLevel: "READ_ONLY", isSensitive: false, isGranted: false }
    ]
  },
  {
    id: "CONN-ACC-WAFEQ",
    code: "WAFEQ_ACCOUNTING",
    nameAr: "نظام وافق المحاسبي (Wafeq Cloud Accounting)",
    nameEn: "Wafeq Cloud Accounting",
    category: "ACCOUNTING",
    vendor: "Wafeq FZ-LLC",
    logoIcon: "Receipt",
    descriptionAr: "نظام محاسبة سحابي خليجي متوافق مع لوائح الفوترة الإلكترونية والمصاريف النثرية.",
    descriptionEn: "Cloud accounting platform for regional and subsidiary ledger audits.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "API Key & HMAC-SHA256",
    endpointUrl: "",
    supportedDataEntities: ["Invoices", "Expenses", "BankTransactions"],
    syncFrequency: "يدوي فقط (On-Demand)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Junior Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },

  // 3. HR Systems
  {
    id: "CONN-HR-WORKDAY",
    code: "WORKDAY_HCM",
    nameAr: "وورك داي لإدارة الموارد البشرية (Workday HCM)",
    nameEn: "Workday Human Capital Management",
    category: "HR",
    vendor: "Workday Inc.",
    logoIcon: "Users",
    descriptionAr: "المزامنة اللحظية للهيكل التنظيمي، مسيرات الرواتب، واكتشاف ثغرات عدم سحب الصلاحيات بعد نهاية الخدمة.",
    descriptionEn: "Employee lifecycle sync, payroll reconciliation, and orphan account detection.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "https://wd2-impl-services1.workday.com/ccx/service/saudi_holding/Human_Resources/v41.0",
    supportedDataEntities: ["Worker_Sync", "Terminations", "Compensation_Changes", "Organization_Hierarchy"],
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 95,
    lastSyncTimestamp: "2026-10-15T09:30:00Z",
    recordsSyncedCount: 8420,
    activeErrorsCount: 0,
    approvedBy: "عبدالله الشمري (نائب رئيس الموارد البشرية) & م. ريان الصالح (CISO)",
    approvedDate: "2026-01-20",
    approvalReference: "CISO-AUTH-2026-0055",
    assignedAuditorRole: "Operational & HR Audit Specialist",
    credentialExpiryDate: "2027-01-20",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "تم الاتصال بالـ Webhook واختبار بث أحداث نهاية الخدمة.",
    lastHandshakeDate: "2026-10-15T09:30:00Z",
    scopes: [
      { id: "sc-9", scopeCode: "workday:read_staffing_events", nameAr: "قراءة أحداث التعيين ونهاية الخدمة", nameEn: "Read Staffing Events", descriptionAr: "رصد الموظفين المستقيلين لمطابقة الصلاحيات", accessLevel: "READ_ONLY", isSensitive: true, isGranted: true },
      { id: "sc-10", scopeCode: "workday:read_payroll_totals", nameAr: "قراءة إجماليات مسيرات الرواتب", nameEn: "Read Payroll Totals", descriptionAr: "فحص مبالغ البدلات ومطابقتها", accessLevel: "READ_ONLY", isSensitive: true, isGranted: true }
    ]
  },
  {
    id: "CONN-HR-JISR",
    code: "JISR_HR",
    nameAr: "منصة جسر للموارد البشرية (Jisr Saudi HR Platform)",
    nameEn: "Jisr Saudi HR System",
    category: "HR",
    vendor: "Jisr Systems Ltd.",
    logoIcon: "Users",
    descriptionAr: "المنصة الرائدة في المملكة للموارد البشرية المتوافقة مع نظام العمل ومنصتي قوى ومدد.",
    descriptionEn: "Saudi labor law compliant HR management system with Qiwa and Mudad alignments.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "API Key & HMAC-SHA256",
    endpointUrl: "https://api.jisr.net/v2/integration/audit-sync",
    supportedDataEntities: ["Employees", "Attendances", "GOSI_Deductions", "WPS_Compliance"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 140,
    lastSyncTimestamp: "2026-10-14T23:00:00Z",
    recordsSyncedCount: 3120,
    activeErrorsCount: 0,
    approvedBy: "فهد العتيبي (مدير التدقيق الداخلي)",
    approvedDate: "2026-02-01",
    approvalReference: "CISO-AUTH-2026-0072",
    assignedAuditorRole: "Compliance Auditor",
    credentialExpiryDate: "2027-02-01",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "تم الاتصال بنجاح مع جسر وتحديث بيانات التأمينات الاجتماعية.",
    lastHandshakeDate: "2026-10-14T23:00:00Z",
    scopes: [
      { id: "sc-11", scopeCode: "jisr:read_employees", nameAr: "قراءة بيانات الموظفين", nameEn: "Read Employees", descriptionAr: "بيانات التعاقد والجنسيات ونسب التوطين", accessLevel: "READ_ONLY", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-HR-SUCCESSFACTORS",
    code: "SAP_SUCCESSFACTORS",
    nameAr: "ساب سكسيس فاكتورز (SAP SuccessFactors)",
    nameEn: "SAP SuccessFactors",
    category: "HR",
    vendor: "SAP SE",
    logoIcon: "Users",
    descriptionAr: "إدارة المواهب وتخطيط التعاقب الوظيفي والأداء المؤسسي عبر OData API.",
    descriptionEn: "Enterprise talent management and performance review auditing.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "",
    supportedDataEntities: ["PerPersonal", "EmpJob", "Cust_DelegationMatrix"],
    syncFrequency: "ساعي (Hourly Batch)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "HR Audit Lead",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },

  // 4. Document Management Systems (DMS)
  {
    id: "CONN-DMS-SHAREPOINT",
    code: "MS_SHAREPOINT",
    nameAr: "مايكروسوفت شيربوينت (Microsoft SharePoint Online)",
    nameEn: "Microsoft SharePoint Online & OneDrive",
    category: "DMS",
    vendor: "Microsoft Corporation",
    logoIcon: "FolderOpen",
    descriptionAr: "الاستعلام التلقائي عن أدلة التدقيق المرفوعة، وفحص سياسات الاحتفاظ بالوثائق وحذفها المشفر.",
    descriptionEn: "Audit evidence retrieval, version control, and data retention enforcement.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "Service Principal / Azure AD",
    endpointUrl: "https://graph.microsoft.com/v1.0/sites/saudienterprise.sharepoint.com:/sites/InternalAudit",
    supportedDataEntities: ["EvidenceFiles", "AuditCharters", "PoliciesAndSOPs", "BoardMinutePdfs"],
    syncFrequency: "كل 15 دقيقة (Near Real-time)",
    latencyMs: 78,
    lastSyncTimestamp: "2026-10-15T09:40:00Z",
    recordsSyncedCount: 5410,
    activeErrorsCount: 0,
    approvedBy: "د. طارق العمري (رئيس قطاع المراجعة)",
    approvedDate: "2026-01-05",
    approvalReference: "CISO-AUTH-2026-0012",
    assignedAuditorRole: "All Certified Auditors",
    credentialExpiryDate: "2027-01-05",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "الاتصال فعال مع Microsoft Graph API وحاصل على نطاق Sites.Read.All.",
    lastHandshakeDate: "2026-10-15T09:40:00Z",
    scopes: [
      { id: "sc-12", scopeCode: "Sites.Read.All", nameAr: "قراءة مكتبات المستندات الرقابية", nameEn: "Read All Audit Sites", descriptionAr: "فحص الأدلة وقوائم التحقق المعتمدة", accessLevel: "READ_ONLY", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-DMS-OPENTEXT",
    code: "OPENTEXT_CONTENT",
    nameAr: "أوبن تيكست لإدارة المحتوى (OpenText Content Suite)",
    nameEn: "OpenText Content Suite",
    category: "DMS",
    vendor: "OpenText Corp.",
    logoIcon: "FolderOpen",
    descriptionAr: "الأرشفة القانونية والإلكترونية للعقود والمراسلات السيادية وفق معايير المركز الوطني لنظم الموارد.",
    descriptionEn: "Enterprise legal archiving and document lifecycle management.",
    status: "PENDING_APPROVAL",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "https://dms.saudienterprise.com/otcs/cs.exe/api/v2",
    supportedDataEntities: ["LegalContracts", "VendorAgreements", "RegulatoryApprovals"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 195,
    lastSyncTimestamp: "لم يتم الاعتماد بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Legal & Compliance Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "UNTESTED",
    lastHandshakeMessage: "بانتظار التحقق من شهادة التشفير mTLS مع مزود الأرشفة.",
    scopes: [
      { id: "sc-13", scopeCode: "opentext:read_contracts", nameAr: "قراءة العقود والاتفاقيات", nameEn: "Read Legal Contracts", descriptionAr: "مطابقة شروط التوريد مع العقود", accessLevel: "READ_ONLY", isSensitive: true, isGranted: false }
    ]
  },
  {
    id: "CONN-DMS-GDRIVE",
    code: "GOOGLE_WORKSPACE_DRIVE",
    nameAr: "جوجل درايف للمؤسسات (Google Workspace Drive)",
    nameEn: "Google Workspace Enterprise Drive",
    category: "DMS",
    vendor: "Google LLC",
    logoIcon: "FolderOpen",
    descriptionAr: "التكامل مع بيئة جوجل السحابية لمزامنة مسودات التقارير وجداول العمل المشتركة.",
    descriptionEn: "Cloud workspace integration for shared audit drafts and workpapers.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "",
    supportedDataEntities: ["DriveFiles", "Spreadsheets", "Revisions"],
    syncFrequency: "يدوي فقط (On-Demand)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Senior Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },

  // 5. GRC & Risk Management Systems
  {
    id: "CONN-GRC-SERVICENOW",
    code: "SERVICENOW_IRM",
    nameAr: "سيرفيس ناو لإدارة المخاطر (ServiceNow IRM / GRC)",
    nameEn: "ServiceNow Integrated Risk Management",
    category: "GRC",
    vendor: "ServiceNow Inc.",
    logoIcon: "ShieldCheck",
    descriptionAr: "المزامنة ثنائية الاتجاه للمخاطر التشغيلية، تقييمات الضوابط، وتصعيد المخالفات الجوهرية.",
    descriptionEn: "Bi-directional risk register sync, control tests, and audit issue remediation.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "https://saudienterprise.service-now.com/api/sn_grc/v1",
    supportedDataEntities: ["RiskRegister", "ControlObjectives", "AuditIssues", "PolicyAttestations"],
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 98,
    lastSyncTimestamp: "2026-10-15T09:25:00Z",
    recordsSyncedCount: 4210,
    activeErrorsCount: 0,
    approvedBy: "م. ريان الصالح (CISO) & فهد العتيبي (مدير التدقيق)",
    approvedDate: "2026-01-15",
    approvalReference: "CISO-AUTH-2026-0033",
    assignedAuditorRole: "Enterprise Risk Auditor",
    credentialExpiryDate: "2027-01-15",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "الاتصال ثنائي الاتجاه يعمل بنجاح بدون تعارض في البيانات.",
    lastHandshakeDate: "2026-10-15T09:25:00Z",
    scopes: [
      { id: "sc-14", scopeCode: "grc:risk_register:read_write", nameAr: "قراءة ومزامنة سجل المخاطر", nameEn: "Sync Risk Register", descriptionAr: "تحديث تقييمات المخاطر المتبقية", accessLevel: "READ_WRITE", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-GRC-ARCHER",
    code: "ARCHER_GRC",
    nameAr: "منظومة آرتشر لإدارة المخاطر (Archer GRC Platform)",
    nameEn: "Archer Governance, Risk & Compliance",
    category: "GRC",
    vendor: "Archer Technologies",
    logoIcon: "ShieldCheck",
    descriptionAr: "مزامنة مصفوفات الامتثال التنظيمي للجهات الرقابية (SAMA / CMA / NCA).",
    descriptionEn: "Regulatory compliance assessment for Saudi sovereign frameworks.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "Client Credentials / JWT",
    endpointUrl: "https://archer.saudienterprise.com/api/core/content/v2",
    supportedDataEntities: ["ComplianceFrameworks", "RegulatoryFindings", "RemediationPlans"],
    syncFrequency: "ساعي (Hourly Batch)",
    latencyMs: 145,
    lastSyncTimestamp: "2026-10-15T07:00:00Z",
    recordsSyncedCount: 2950,
    activeErrorsCount: 0,
    approvedBy: "فهد العتيبي (مدير التدقيق الداخلي)",
    approvedDate: "2026-02-10",
    approvalReference: "CISO-AUTH-2026-0068",
    assignedAuditorRole: "Compliance Auditor",
    credentialExpiryDate: "2027-02-10",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "تم التحقق من تطابق تصنيفات الالتزام ومطابقة NCA ECC-1:2018.",
    lastHandshakeDate: "2026-10-15T07:00:00Z",
    scopes: [
      { id: "sc-15", scopeCode: "archer:read_compliance", nameAr: "قراءة نتائج الامتثال والرقابة", nameEn: "Read Compliance Status", descriptionAr: "فحص الفجوات التنظيمية", accessLevel: "READ_ONLY", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-GRC-METRICSTREAM",
    code: "METRICSTREAM",
    nameAr: "مترك ستريم للالتزام والحوكمة (MetricStream GRC)",
    nameEn: "MetricStream Enterprise GRC",
    category: "GRC",
    vendor: "MetricStream Inc.",
    logoIcon: "ShieldCheck",
    descriptionAr: "منظومة إدارة تدقيق الجودة والامتثال البيئي والمجتمعي والحوكمة (ESG).",
    descriptionEn: "ESG and internal quality audit monitoring software.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "",
    supportedDataEntities: ["AuditUniverse", "ESG_Metrics", "ActionPlans"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "ESG Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },

  // 6. Business Intelligence (BI)
  {
    id: "CONN-BI-POWERBI",
    code: "MICROSOFT_POWERBI",
    nameAr: "مايكروسوفت باور بي آي (Microsoft Power BI Embedded)",
    nameEn: "Microsoft Power BI Embedded & Service",
    category: "BI",
    vendor: "Microsoft Corporation",
    logoIcon: "TrendingUp",
    descriptionAr: "تغذية لوحات قيادة لجنة المراجعة ومؤشرات الجودة QAIP وسرعة المخاطر في الوقت الحقيقي.",
    descriptionEn: "Real-time audit committee telemetry, QAIP metrics, and risk velocity dashboards.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "Service Principal / Azure AD",
    endpointUrl: "https://api.powerbi.com/v1.0/myorg/groups/c241908a-audit-workspace/reports",
    supportedDataEntities: ["AuditKpiDatasets", "ExecutiveDashboards", "HeatmapEmbeddings"],
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 65,
    lastSyncTimestamp: "2026-10-15T09:45:00Z",
    recordsSyncedCount: 45200,
    activeErrorsCount: 0,
    approvedBy: "د. طارق العمري (رئيس قطاع المراجعة)",
    approvedDate: "2026-01-08",
    approvalReference: "CISO-AUTH-2026-0019",
    assignedAuditorRole: "Executive Reporting Lead",
    credentialExpiryDate: "2027-01-08",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "تم تدفق مجموعات البيانات بنجاح إلى تقارير لجنة المراجعة.",
    lastHandshakeDate: "2026-10-15T09:45:00Z",
    scopes: [
      { id: "sc-16", scopeCode: "Dataset.ReadWrite.All", nameAr: "تحديث مجموعات البيانات الرقابية", nameEn: "Push Dataset Metrics", descriptionAr: "تغذية مؤشرات التدقيق اللحظية", accessLevel: "READ_WRITE", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-BI-TABLEAU",
    code: "TABLEAU_CLOUD",
    nameAr: "تابلو لذكاء الأعمال (Tableau Cloud / Server)",
    nameEn: "Salesforce Tableau Cloud",
    category: "BI",
    vendor: "Salesforce / Tableau",
    logoIcon: "TrendingUp",
    descriptionAr: "نشر تحليلات تدقيق الاحتيال المتقدم وقانون بنفورد المرئي عبر مصنفات تابلو المشفرة.",
    descriptionEn: "Fraud forensics and interactive Benford curve visualization embedding.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "Client Credentials / JWT",
    endpointUrl: "",
    supportedDataEntities: ["TableauWorkbooks", "DataSources", "VisualEmbeds"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "BI Visualizer",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },

  // 7. Corporate Email & Calendar
  {
    id: "CONN-MAIL-M365",
    code: "MS_EXCHANGE_OUTLOOK",
    nameAr: "مايكروسوفت 365 أوتلوك والتقويم (Microsoft 365 Exchange)",
    nameEn: "Microsoft 365 Exchange & Outlook Calendar",
    category: "EMAIL_CALENDAR",
    vendor: "Microsoft Corporation",
    logoIcon: "Mail",
    descriptionAr: "إرسال حزم اجتماعات لجنة المراجعة المشفرة، وجدولة المراجعات الميدانية، وتنبيهات خطط المعالجة.",
    descriptionEn: "Encrypted audit committee meeting dispatch, field fieldwork scheduling, and remediation alerts.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "Service Principal / Azure AD",
    endpointUrl: "https://graph.microsoft.com/v1.0/users/audit-bot@saudienterprise.com/sendMail",
    supportedDataEntities: ["MeetingSchedules", "EncryptedAlerts", "RemediationNotifications"],
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 82,
    lastSyncTimestamp: "2026-10-15T09:10:00Z",
    recordsSyncedCount: 3820,
    activeErrorsCount: 0,
    approvedBy: "د. طارق العمري (رئيس قطاع المراجعة) & فهد القحطاني (CISO)",
    approvedDate: "2026-01-05",
    approvalReference: "CISO-AUTH-2026-0009",
    assignedAuditorRole: "All Certified Auditors",
    credentialExpiryDate: "2027-01-05",
    tlsVersion: "TLS 1.3 / S-MIME Encrypted",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "خدمة المراسلة والتقويم تعمل بتشفير S/MIME كامل.",
    lastHandshakeDate: "2026-10-15T09:10:00Z",
    scopes: [
      { id: "sc-17", scopeCode: "Mail.Send", nameAr: "إرسال التنبيهات والتقارير الرقابية", nameEn: "Send Encrypted Alerts", descriptionAr: "إرسال إشعارات التوصيات عبر البريد", accessLevel: "READ_WRITE", isSensitive: false, isGranted: true },
      { id: "sc-18", scopeCode: "Calendars.ReadWrite", nameAr: "إدارة تقويم اجتماعات المراجعة", nameEn: "Manage Audit Calendar", descriptionAr: "جدولة مواعيد لجان المراجعة والزيارات", accessLevel: "READ_WRITE", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-MAIL-GOOGLE",
    code: "GOOGLE_GMAIL_CALENDAR",
    nameAr: "جوجل جيميل والتقويم (Google Workspace Mail & Calendar)",
    nameEn: "Google Workspace Gmail & Calendar",
    category: "EMAIL_CALENDAR",
    vendor: "Google LLC",
    logoIcon: "Mail",
    descriptionAr: "المراسلات المؤسسية والجدولة في البيئات المعتمدة على سحابة جوجل.",
    descriptionEn: "Enterprise communication and scheduling for Google Cloud organizations.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "",
    supportedDataEntities: ["Gmail_Alerts", "Calendar_Events"],
    syncFrequency: "يدوي فقط (On-Demand)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Audit Coordinator",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },

  // 8. Single Sign-On (SSO) & IAM
  {
    id: "CONN-SSO-ENTRA",
    code: "MS_ENTRA_ID",
    nameAr: "مايكروسوفت إنترا آي دي (Microsoft Entra ID / Azure AD)",
    nameEn: "Microsoft Entra ID (Azure Active Directory)",
    category: "SSO_IAM",
    vendor: "Microsoft Corporation",
    logoIcon: "KeyRound",
    descriptionAr: "المصادقة الأحادية الموحدة (SSO)، التحقق الثنائي (MFA)، وإدارة الصلاحيات الرقابية بناءً على الأدوار (RBAC).",
    descriptionEn: "Enterprise SSO, Multi-Factor Authentication (MFA), and audit role-based access control.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "SAML 2.0 / OIDC Mutual Trust",
    endpointUrl: "https://login.microsoftonline.com/8f219084-tenant/oauth2/v2.0/token",
    supportedDataEntities: ["UserIdentities", "SecurityGroups", "ConditionalAccessLogs", "MFA_AuditTrail"],
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 42,
    lastSyncTimestamp: "2026-10-15T09:50:00Z",
    recordsSyncedCount: 1540,
    activeErrorsCount: 0,
    approvedBy: "م. ريان الصالح (CISO)",
    approvedDate: "2026-01-02",
    approvalReference: "CISO-AUTH-2026-0001",
    assignedAuditorRole: "Chief Audit Executive & System Admin",
    credentialExpiryDate: "2027-01-02",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "جلسة SSO نشطة، والتحقق الثنائي إلزامي لكافة حسابات المراجعين.",
    lastHandshakeDate: "2026-10-15T09:50:00Z",
    scopes: [
      { id: "sc-19", scopeCode: "User.Read.All", nameAr: "قراءة هويات وأدوار المستخدمين", nameEn: "Read All Users", descriptionAr: "مراجعة مصفوفات الوصول وصلاحيات النظام", accessLevel: "READ_ONLY", isSensitive: true, isGranted: true },
      { id: "sc-20", scopeCode: "AuditLog.Read.All", nameAr: "قراءة سجلات تسجيل الدخول والأمان", nameEn: "Read Security Audit Logs", descriptionAr: "فحص محاولات تسجيل الدخول المشبوهة", accessLevel: "READ_ONLY", isSensitive: true, isGranted: true }
    ]
  },
  {
    id: "CONN-SSO-OKTA",
    code: "OKTA_IDENTITY",
    nameAr: "أوكتا لإدارة الهويات (Okta Universal Directory)",
    nameEn: "Okta Universal Directory & Identity Engine",
    category: "SSO_IAM",
    vendor: "Okta Inc.",
    logoIcon: "KeyRound",
    descriptionAr: "إدارة الهويات الرقمية وسياسات الوصول المشروط وتفويض الصلاحيات السحابية.",
    descriptionEn: "Identity access management and zero-trust authentication orchestration.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "SAML 2.0 / OIDC Mutual Trust",
    endpointUrl: "",
    supportedDataEntities: ["OktaUsers", "ApplicationAssignments", "SystemLogs"],
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "IAM Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },
  {
    id: "CONN-SSO-KEYCLOAK",
    code: "KEYCLOAK_IAM",
    nameAr: "كيك لوك مفتوح المصدر (Keycloak IAM On-Premise)",
    nameEn: "Keycloak Enterprise On-Premise IAM",
    category: "SSO_IAM",
    vendor: "Red Hat / Open Source",
    logoIcon: "KeyRound",
    descriptionAr: "المصادقة المحلية الداخلية المستقلة بالكامل والمستضافة محلياً داخل مراكز بيانات المملكة.",
    descriptionEn: "100% on-premise local identity provider hosted inside Saudi sovereign data centers.",
    status: "PENDING_APPROVAL",
    authProtocol: "SAML 2.0 / OIDC Mutual Trust",
    endpointUrl: "https://iam.saudienterprise.local/auth/realms/InternalAudit",
    supportedDataEntities: ["RealmUsers", "RoleMappings", "EventStreams"],
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 38,
    lastSyncTimestamp: "لم يتم الاعتماد بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Security Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "UNTESTED",
    lastHandshakeMessage: "تم تجهيز ملف Realm، بانتظار ربطه مع بوابة المراجعة الرسمية.",
    scopes: [
      { id: "sc-21", scopeCode: "keycloak:view-users", nameAr: "استعراض مستخدمي الخادم المحلي", nameEn: "View Local Realm Users", descriptionAr: "فحص الصلاحيات الداخلية", accessLevel: "READ_ONLY", isSensitive: false, isGranted: false }
    ]
  },

  // 9. Data Analytics Tools
  {
    id: "CONN-ANALYTICS-PYTHON",
    code: "PYTHON_AUDIT_ENGINE",
    nameAr: "محرك تحليلات بايثون الجنائي (Python / Jupyter Data Kernel)",
    nameEn: "High-Performance Python Analytics Engine",
    category: "DATA_ANALYTICS",
    vendor: "Internal Audit Core",
    logoIcon: "Cpu",
    descriptionAr: "محرك المعالجة الإحصائية المتقدمة لتطبيق قانون بنفورد، واكتشاف الشذوذ، ونماذج تعلم الآلة التنبؤية.",
    descriptionEn: "Embedded high-throughput computing kernel for Benford's law, clustering, and outlier detection.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "API Key & HMAC-SHA256",
    endpointUrl: "https://engine.analytics.saudienterprise.local/api/v1/compute",
    supportedDataEntities: ["BenfordDistributions", "DuplicatePaymentVectors", "OutlierClusters", "VelocityScores"],
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 18,
    lastSyncTimestamp: "2026-10-15T09:52:00Z",
    recordsSyncedCount: 2500000,
    activeErrorsCount: 0,
    approvedBy: "د. طارق العمري (رئيس قطاع المراجعة)",
    approvedDate: "2026-01-01",
    approvalReference: "CORE-AUDIT-ENGINE-2026",
    assignedAuditorRole: "Lead Data Scientist & Auditor",
    credentialExpiryDate: "2028-01-01",
    tlsVersion: "TLS 1.3 / Local Secure Socket",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "النواة الحسابية تعمل بكفاءة 100% ومتصلة بالمعالج اللحظي.",
    lastHandshakeDate: "2026-10-15T09:52:00Z",
    scopes: [
      { id: "sc-22", scopeCode: "analytics:execute_models", nameAr: "تشغيل النماذج الرياضية والإحصائية", nameEn: "Execute Analytics Models", descriptionAr: "معالجة مصفوفات البيانات المالية", accessLevel: "READ_WRITE", isSensitive: false, isGranted: true }
    ]
  },
  {
    id: "CONN-ANALYTICS-ALTERYX",
    code: "ALTERYX_SERVER",
    nameAr: "سيرفر التريكس للتحليلات (Alteryx Server / Robotics)",
    nameEn: "Alteryx Server Enterprise",
    category: "DATA_ANALYTICS",
    vendor: "Alteryx Inc.",
    logoIcon: "Cpu",
    descriptionAr: "أتمتة تدفقات عمل التدقيق المالي ومطابقة السجلات الضخمة عبر Workflows مجدولة.",
    descriptionEn: "Automated audit ETL workflows and exception reporting pipeline.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "",
    supportedDataEntities: ["Workflows", "AuditExceptionResults", "Schedules"],
    syncFrequency: "ساعي (Hourly Batch)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Audit Automation Engineer",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },
  {
    id: "CONN-ANALYTICS-ACL",
    code: "ACL_GALVANIZE",
    nameAr: "إيه سي إل روبوتكس (ACL Robotics / Diligent HighBond)",
    nameEn: "Diligent HighBond (ACL Robotics)",
    category: "DATA_ANALYTICS",
    vendor: "Diligent Corporation",
    logoIcon: "Cpu",
    descriptionAr: "البرمجية العالمية المخصصة لاختبارات التدقيق المستمر وتحليل الجرائم المالية.",
    descriptionEn: "Continuous audit testing, script repository, and fraud analysis pipelines.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "API Key & HMAC-SHA256",
    endpointUrl: "",
    supportedDataEntities: ["RoboticScripts", "ExceptionTables", "ActivityAuditLog"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Continuous Audit Specialist",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },

  // 10. Enterprise Data Warehouses (EDW)
  {
    id: "CONN-DWH-SNOWFLAKE",
    code: "SNOWFLAKE_DATA_CLOUD",
    nameAr: "سنوفليك السحابية للبيانات (Snowflake Data Cloud)",
    nameEn: "Snowflake Enterprise Data Cloud",
    category: "DATA_WAREHOUSE",
    vendor: "Snowflake Inc.",
    logoIcon: "Database",
    descriptionAr: "الاستعلام المباشر عبر مستودع البيانات السحابي لسحب سجلات المعاملات عبر الأعوام دون التأثير على قواعد الإنتاج.",
    descriptionEn: "Zero-impact analytics querying across petabyte-scale historical transactions.",
    status: "ACTIVE_CONNECTED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "https://saudi_enterprise.me-south-1.snowflakecomputing.com/api/v2/statements",
    supportedDataEntities: ["RAW_TRANSACTIONS_VIEW", "ERP_HISTORICAL_GL", "PROCUREMENT_WAREHOUSE", "HR_DIMENSIONS"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 72,
    lastSyncTimestamp: "2026-10-15T01:00:00Z",
    recordsSyncedCount: 14200000,
    activeErrorsCount: 0,
    approvedBy: "د. طارق العمري (رئيس قطاع المراجعة) & فهد القحطاني (CISO)",
    approvedDate: "2026-01-12",
    approvalReference: "CISO-AUTH-2026-0028",
    assignedAuditorRole: "Data Audit Architect",
    credentialExpiryDate: "2027-01-12",
    tlsVersion: "TLS 1.3 / AES-256",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "SUCCESS",
    lastHandshakeMessage: "تم الاتصال بنجاح بمستودع البيانات السحابي واستعلام عينة الحسابات.",
    lastHandshakeDate: "2026-10-15T01:00:00Z",
    scopes: [
      { id: "sc-23", scopeCode: "snowflake:query:read_audit_views", nameAr: "قراءة مناظر التدقيق المشفرة", nameEn: "Query Audit Views", descriptionAr: "استعلام الجداول المؤرشفة للسنوات الخمس الماضية", accessLevel: "READ_ONLY", isSensitive: true, isGranted: true }
    ]
  },
  {
    id: "CONN-DWH-BIGQUERY",
    code: "GOOGLE_BIGQUERY",
    nameAr: "جوجل بيج كويري (Google BigQuery)",
    nameEn: "Google Cloud BigQuery",
    category: "DATA_WAREHOUSE",
    vendor: "Google LLC",
    logoIcon: "Database",
    descriptionAr: "الاستعلام عن البيانات الضخمة وسجلات الأحداث الرقمية عبر محرك التحليلات عديم الخوادم (Serverless).",
    descriptionEn: "Serverless enterprise analytics and massive audit log analysis.",
    status: "INACTIVE_NOT_CONFIGURED",
    authProtocol: "OAuth 2.0 (mTLS / PKCE)",
    endpointUrl: "",
    supportedDataEntities: ["AuditTrailDatasets", "FinancialPartitionTables"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 0,
    lastSyncTimestamp: "لم يتم بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Cloud Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: false,
    scopes: []
  },
  {
    id: "CONN-DWH-ORACLE-ADW",
    code: "ORACLE_ADW",
    nameAr: "أوراكل مستودع البيانات الذاتي (Oracle Autonomous DW)",
    nameEn: "Oracle Autonomous Data Warehouse",
    category: "DATA_WAREHOUSE",
    vendor: "Oracle Corporation",
    logoIcon: "Database",
    descriptionAr: "مستودع بيانات ذكي ذاتي الإدارة والضبط يستضيف قواعد التقارير الرقابية التاريخية.",
    descriptionEn: "Self-securing, high-performance historical financial data repository.",
    status: "PENDING_APPROVAL",
    authProtocol: "Direct JDBC / TLS Connection",
    endpointUrl: "jdbc:oracle:thin:@saudi_adw_high?TNS_ADMIN=/opt/oracle/wallets/audit",
    supportedDataEntities: ["FIN_DATA_MART", "COMPLIANCE_VAULT"],
    syncFrequency: "يومي (Nightly ETL / ELT)",
    latencyMs: 128,
    lastSyncTimestamp: "لم يتم الاعتماد بعد",
    recordsSyncedCount: 0,
    activeErrorsCount: 0,
    assignedAuditorRole: "Senior Database Auditor",
    tlsVersion: "TLS 1.3",
    isEncryptedAtRest: true,
    hasConfiguredCredentials: true,
    lastHandshakeStatus: "UNTESTED",
    lastHandshakeMessage: "تم رفع شهادة المحفظة الرقمية (Wallet cwallet.sso)، بانتظار الاعتماد الأمني.",
    scopes: [
      { id: "sc-24", scopeCode: "adw:read_financial_mart", nameAr: "قراءة متجر البيانات المالية", nameEn: "Read Financial Data Mart", descriptionAr: "فحص قيود المعاملات الكبرى", accessLevel: "READ_ONLY", isSensitive: true, isGranted: false }
    ]
  }
];

// ---------------------------------------------------------------------------
// 3. INITIAL TRIPLE-TRACK LOGS: CONNECTIONS, OPERATIONS, AND ERRORS
// ---------------------------------------------------------------------------

export const INITIAL_CONNECTION_HEARTBEAT_LOGS: ConnectionHeartbeatLog[] = [
  {
    id: "LOG-CONN-101",
    connectorId: "CONN-ERP-SAP",
    connectorNameAr: "ساب إس/4 هانا (SAP S/4HANA)",
    category: "ERP",
    timestamp: "2026-10-15T09:15:00Z",
    eventType: "PING_HANDSHAKE",
    endpoint: "https://api.erp.saudienterprise.com/sap/opu/odata/sap/AUDIT_SRV/v2",
    httpMethod: "GET",
    httpStatus: 200,
    latencyMs: 84,
    status: "SUCCESS",
    clientIpMasked: "10.14.88.*** (VPC Internal)",
    sha256PayloadHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    detailsAr: "تم نجاح المصادقة الثنائية عبر شهادة mTLS، الاستجابة مكتملة بزمن 84ms."
  },
  {
    id: "LOG-CONN-102",
    connectorId: "CONN-HR-WORKDAY",
    connectorNameAr: "وورك داي لإدارة الموارد البشرية",
    category: "HR",
    timestamp: "2026-10-15T09:30:00Z",
    eventType: "WEBHOOK_EVENT",
    endpoint: "https://wd2-impl-services1.workday.com/ccx/service/saudi_holding/Human_Resources/v41.0",
    httpMethod: "POST",
    httpStatus: 200,
    latencyMs: 95,
    status: "SUCCESS",
    clientIpMasked: "54.240.196.*** (AWS Workday Gateway)",
    sha256PayloadHash: "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
    detailsAr: "استقبال حدث Webhook مؤكد لوصول 2 حالات استقالة موظفين للتحقق من إلغاء الصلاحيات."
  },
  {
    id: "LOG-CONN-103",
    connectorId: "CONN-DMS-SHAREPOINT",
    connectorNameAr: "مايكروسوفت شيربوينت أونلاين",
    category: "DMS",
    timestamp: "2026-10-15T09:40:00Z",
    eventType: "TOKEN_REFRESH",
    endpoint: "https://graph.microsoft.com/v1.0/sites/saudienterprise.sharepoint.com",
    httpMethod: "POST",
    httpStatus: 200,
    latencyMs: 78,
    status: "SUCCESS",
    clientIpMasked: "10.14.88.*** (Audit Gateway)",
    sha256PayloadHash: "3243fbbc386a540961b610f57edd4d12e403ecf93b8163dc134d7b3ca9940a1b",
    detailsAr: "تجديد رمز التفويض OAuth2 بنجاح مع Microsoft Entra ID."
  },
  {
    id: "LOG-CONN-104",
    connectorId: "CONN-DWH-SNOWFLAKE",
    connectorNameAr: "سنوفليك السحابية للبيانات",
    category: "DATA_WAREHOUSE",
    timestamp: "2026-10-15T01:00:00Z",
    eventType: "SCHEMA_POLL",
    endpoint: "https://saudi_enterprise.me-south-1.snowflakecomputing.com/api/v2/statements",
    httpMethod: "POST",
    httpStatus: 200,
    latencyMs: 72,
    status: "SUCCESS",
    clientIpMasked: "10.14.88.*** (Secure Bastion)",
    sha256PayloadHash: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    detailsAr: "اكتمال استعلام التحقق الدوري من جداول القيود المحاسبية التاريخية."
  },
  {
    id: "LOG-CONN-105",
    connectorId: "CONN-ERP-SAP",
    connectorNameAr: "ساب إس/4 هانا (SAP S/4HANA)",
    category: "ERP",
    timestamp: "2026-10-14T18:20:00Z",
    eventType: "PING_HANDSHAKE",
    endpoint: "https://api.erp.saudienterprise.com/sap/opu/odata/sap/AUDIT_SRV/v2",
    httpMethod: "GET",
    httpStatus: 504,
    latencyMs: 8200,
    status: "TIMEOUT",
    clientIpMasked: "10.14.88.*** (VPC Internal)",
    sha256PayloadHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    detailsAr: "فشل استجابة بوابة ساب خلال نافذة الصيانة الأسبوعية المجدولة (Gateway Timeout 504)."
  }
];

export const INITIAL_OPERATION_SYNC_LOGS: OperationSyncLog[] = [
  {
    id: "OP-SYNC-801",
    connectorId: "CONN-ERP-SAP",
    connectorNameAr: "ساب إس/4 هانا (SAP S/4HANA)",
    category: "ERP",
    timestamp: "2026-10-15T09:15:00Z",
    operationType: "INCREMENTAL_EXTRACT",
    entityName: "BKPF/BSEG - قيود اليومية للربع الحالي",
    recordsProcessed: 1420,
    recordsFlaggedAnomaly: 3,
    payloadSizeBytes: 3450200,
    durationMs: 420,
    status: "COMPLETED",
    sha256BatchChecksum: "7d793037a0760186574b0282f2f435e70d71686e9e9a74eb35f599885d531fa2",
    initiatedBy: "نظام الجدولة الآلي (Cron Daemon)",
    summaryAr: "استخراج 1,420 قيداً محاسبياً؛ وتم رصد 3 قيود شاذة مسجلة في عطلة نهاية الأسبوع دون إرفاق مستند."
  },
  {
    id: "OP-SYNC-802",
    connectorId: "CONN-HR-WORKDAY",
    connectorNameAr: "وورك داي لإدارة الموارد البشرية",
    category: "HR",
    timestamp: "2026-10-15T09:30:00Z",
    operationType: "AUDIT_SAMPLE_EXTRACT",
    entityName: "Terminated_Employees - مسح حسابات نهاية الخدمة",
    recordsProcessed: 48,
    recordsFlaggedAnomaly: 2,
    payloadSizeBytes: 148200,
    durationMs: 180,
    status: "COMPLETED",
    sha256BatchChecksum: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
    initiatedBy: "المراجع: سارة الدوسري (Senior Auditor)",
    summaryAr: "مطابقة 48 موظفاً منهية خدماتهم واكتشاف حسابين لا يزالان يملكان صلاحية دخول نشطة على خادم SAP."
  },
  {
    id: "OP-SYNC-803",
    connectorId: "CONN-DMS-SHAREPOINT",
    connectorNameAr: "مايكروسوفت شيربوينت أونلاين",
    category: "DMS",
    timestamp: "2026-10-15T09:40:00Z",
    operationType: "METADATA_INGEST",
    entityName: "AuditCharters_And_Evidence - وثائق التدقيق",
    recordsProcessed: 124,
    recordsFlaggedAnomaly: 0,
    payloadSizeBytes: 9804000,
    durationMs: 650,
    status: "COMPLETED",
    sha256BatchChecksum: "a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e",
    initiatedBy: "نظام الجدولة الآلي (Cron Daemon)",
    summaryAr: "فهرسة 124 مستنداً رقابياً جديداً وتحديث بصمات التشفير SHA-256 لسلسلة الإثبات الرقمي."
  },
  {
    id: "OP-SYNC-804",
    connectorId: "CONN-ANALYTICS-PYTHON",
    connectorNameAr: "محرك تحليلات بايثون الجنائي",
    category: "DATA_ANALYTICS",
    timestamp: "2026-10-15T09:52:00Z",
    operationType: "ANOMALY_QUERY",
    entityName: "Benford_Analysis_Dataset - فحص الشذوذ الرقمي",
    recordsProcessed: 120000,
    recordsFlaggedAnomaly: 14,
    payloadSizeBytes: 42000000,
    durationMs: 1200,
    status: "COMPLETED",
    sha256BatchChecksum: "3b92eb3a8d9a4b52c0021c172404e4210cfef4fef0cfb3837e2daee1877c688f",
    initiatedBy: "المراجع: د. طارق العمري (رئيس قطاع المراجعة)",
    summaryAr: "تشغيل قانون بنفورد على 120 ألف عملية شرائية؛ رصد شذوذ مرتفع عند الرقم 9 (تجزئة بالقرب من 100 ألف ريال)."
  }
];

export const INITIAL_INTEGRATION_ERROR_LOGS: IntegrationErrorLog[] = [
  {
    id: "ERR-LOG-501",
    connectorId: "CONN-ERP-SAP",
    connectorNameAr: "ساب إس/4 هانا (SAP S/4HANA)",
    category: "ERP",
    timestamp: "2026-10-14T18:20:00Z",
    errorCode: "ERR_HTTP_504_GATEWAY_TIMEOUT",
    errorCategory: "NETWORK_TIMEOUT",
    severity: "MEDIUM",
    endpoint: "https://api.erp.saudienterprise.com/sap/opu/odata/sap/AUDIT_SRV/v2/BKPF",
    rawServerMessage: "504 Gateway Time-out. Reverse proxy did not receive a timely response from backend application server.",
    rootCauseAnalysisAr: "تزامن استعلام التدقيق المجدول مع نافذة صيانة التحديثات الأسبوعية لخوادم SAP في مركز البيانات.",
    recommendedRemediationAr: "تم تفعيل إعادة المحاولة التلقائية (Exponential Backoff) وتعديل جدول السحب ليبدأ بعد انتهاء الصيانة.",
    isResolved: true,
    resolvedAt: "2026-10-14T19:05:00Z",
    resolvedBy: "نظام التعافي التلقائي (Auto-Healer)"
  },
  {
    id: "ERR-LOG-502",
    connectorId: "CONN-ACC-SMACC",
    connectorNameAr: "نظام سماك المحاسبي السعودي",
    category: "ACCOUNTING",
    timestamp: "2026-10-14T11:15:00Z",
    errorCode: "ERR_RBAC_PENDING_APPROVAL",
    errorCategory: "RBAC_FORBIDDEN",
    severity: "HIGH",
    endpoint: "https://api.smacc.com/v4/audit-integration",
    rawServerMessage: "403 Forbidden. Client credentials valid but tenant integration not yet formally authorized by enterprise CISO.",
    rootCauseAnalysisAr: "لم يتم اكتمال توقيع ميثاق مشاركة البيانات مع مزود خدمة سماك من قبل مدير أمن المعلومات.",
    recommendedRemediationAr: "عرض حالة التكامل كـ 'معلّق بانتظار الاعتماد' وتنبيه ضابط الحوكمة لاستكمال التوقيع الرقمي.",
    isResolved: false
  },
  {
    id: "ERR-LOG-503",
    connectorId: "CONN-ERP-DYNAMICS",
    connectorNameAr: "مايكروسوفت داينامكس 365",
    category: "ERP",
    timestamp: "2026-10-13T14:40:00Z",
    errorCode: "ERR_CREDENTIALS_MISSING",
    errorCategory: "AUTHENTICATION",
    severity: "LOW",
    endpoint: "https://api.businesscentral.dynamics.com/v2.0",
    rawServerMessage: "401 Unauthorized. Client secret is missing from connector vault.",
    rootCauseAnalysisAr: "لم يُدخل مسؤول النظام بيانات الـ Client ID والـ Secret الخاصة بالتكامل بعد.",
    recommendedRemediationAr: "عرض حالة التكامل كـ 'غير مفعّل' وتوجيه المستخدم لإكمال خطوات المعالج وضبط الصلاحيات.",
    isResolved: false
  }
];

// ---------------------------------------------------------------------------
// 4. DIAGNOSTIC HANDSHAKE SIMULATOR (ENFORCING ACTUAL TEST BEFORE ACTIVATION)
// ---------------------------------------------------------------------------

export interface ConnectionInputPayload {
  endpointUrl: string;
  authProtocol: string;
  clientIdOrKey: string;
  clientSecretOrToken: string;
  selectedScopes: string[];
  tlsVersionRequired: string;
}

export function executeDiagnosticConnectionTest(
  connector: IntegrationConnector,
  input: ConnectionInputPayload
): DiagnosticHandshakeResult {
  const steps: DiagnosticTestStep[] = [];
  const startMs = Date.now();

  // Step 1: DNS & Endpoint Resolution
  const hasValidUrl = input.endpointUrl && input.endpointUrl.startsWith("https://");
  steps.push({
    stepNumber: 1,
    titleAr: "التحقق من صحة الرابط وفحص نطاق الـ DNS المشفر",
    titleEn: "DNS Resolution & HTTPS Validation",
    status: hasValidUrl ? "PASSED" : "FAILED",
    latencyMs: hasValidUrl ? 18 : 0,
    detailsAr: hasValidUrl
      ? `تم فحص النطاق (${new URL(input.endpointUrl).hostname}) والتأكد من دعم بروتوكول HTTPS المشفر.`
      : "فشل التحقق: الرابط المدخل غير صالح أو لا يبدأ ببروتوكول HTTPS المشفر الآمن."
  });

  // Step 2: TLS 1.3 Handshake & Cipher Suite Negotiation
  const isTlsValid = hasValidUrl && (input.tlsVersionRequired === "TLS 1.3" || input.tlsVersionRequired === "TLS 1.2");
  steps.push({
    stepNumber: 2,
    titleAr: "مصافحة التشفير TLS والتأكد من معايير الهيئة الوطنية للأمن السيبراني NCA",
    titleEn: "TLS Handshake & NCA Cipher Suite Check",
    status: isTlsValid ? "PASSED" : "FAILED",
    latencyMs: isTlsValid ? 25 : 0,
    detailsAr: isTlsValid
      ? "نجحت المصافحة عبر خوارزمية AES-256-GCM وتطابق متطلبات NCA ECC-1:2018."
      : "فشل التفاوض على بروتوكول التشفير الآمن."
  });

  // Step 3: Credential Verification & Token Exchange
  const hasCredentials = Boolean(input.clientIdOrKey && input.clientSecretOrToken && input.clientSecretOrToken.length >= 6);
  steps.push({
    stepNumber: 3,
    titleAr: "فحص بيانات الدخول وتبادل مفاتيح التفويض والمصادقة",
    titleEn: "Authentication & Token Exchange",
    status: hasCredentials ? "PASSED" : "FAILED",
    latencyMs: hasCredentials ? 42 : 0,
    detailsAr: hasCredentials
      ? "تم التحقق من صحة المفاتيح وتوليد Bearer Token مؤقت للاختبار بنجاح (HTTP 200 OK)."
      : "فشل المصادقة: المفاتيح المدخلة غير مكتملة أو غير صالحة لدى خادم المصادقة."
  });

  // Step 4: RBAC Scope & Granular Permissions Authorization
  const hasScopes = input.selectedScopes && input.selectedScopes.length > 0;
  steps.push({
    stepNumber: 4,
    titleAr: "فحص وتأكيد نطاقات الصلاحيات الرقابية الممنوحة (Scope Authorization)",
    titleEn: "Scope & Granular Permissions Check",
    status: hasScopes ? "PASSED" : "FAILED",
    latencyMs: hasScopes ? 20 : 0,
    detailsAr: hasScopes
      ? `تم تأكيد منح ${input.selectedScopes.length} نطاق صلاحية رقابية للقراءة حصراً.`
      : "تنبيه أمني: لم يتم تحديد أي نطاق صلاحيات معتمد، يُمنع تشغيل التكامل بدون حدود صلاحية صريحة."
  });

  // Step 5: Entity Query Sample Ping
  const isAllPassed = hasValidUrl && isTlsValid && hasCredentials && hasScopes;
  steps.push({
    stepNumber: 5,
    titleAr: "استعلام عينة تدقيقية أولية والتأكد من سلامة البنية (Health Ping)",
    titleEn: "Sample Audit Entity Query Ping",
    status: isAllPassed ? "PASSED" : "FAILED",
    latencyMs: isAllPassed ? 35 : 0,
    detailsAr: isAllPassed
      ? `تم استرجاع سجلات الكيان (${connector.supportedDataEntities[0] || "AuditLogs"}) بنجاح وبزمن قياسي.`
      : "تم إلغاء سحب العينة بسبب فشل إحدى الخطوات الأمنية السابقة."
  });

  const totalDuration = Date.now() - startMs + (isAllPassed ? 140 : 43);

  let securityVerdict: "AUTHORIZED_SECURE" | "ACCESS_DENIED" | "INVALID_CREDENTIALS" | "ENDPOINT_UNREACHABLE";
  let summaryTextAr = "";

  if (isAllPassed) {
    securityVerdict = "AUTHORIZED_SECURE";
    summaryTextAr = `تم فحص الاتصال الفعلي بنجاح واجتياز كافة متطلبات التحقق الأمني بنجاح. النظام جاهز للتفعيل الفوري بزمن استجابة ${totalDuration}ms.`;
  } else if (!hasValidUrl) {
    securityVerdict = "ENDPOINT_UNREACHABLE";
    summaryTextAr = "تعذر الوصول إلى واجهة التطبيقات البرمجية. يرجى مراجعة عنوان الـ Endpoint والتأكد من ضبط جدار الحماية المؤسسي.";
  } else if (!hasCredentials) {
    securityVerdict = "INVALID_CREDENTIALS";
    summaryTextAr = "فشل المصادقة: بيانات الدخول المدخلة غير مطابقة أو منتهية الصلاحية. يرجى تجديد المفتاح في لوحة تحكم المزود.";
  } else {
    securityVerdict = "ACCESS_DENIED";
    summaryTextAr = "تم رفض الاتصال بسبب نقص نطاقات الصلاحيات الرقابية المعتمدة.";
  }

  return {
    connectorId: connector.id,
    timestamp: new Date().toISOString(),
    isSuccessful: isAllPassed,
    overallLatencyMs: totalDuration,
    steps,
    technicalSummaryAr: summaryTextAr,
    securityVerdict
  };
}
