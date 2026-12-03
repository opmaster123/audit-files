// src/services/enterpriseConnectorsEngine.ts
// Patent-Grade Enterprise Connectors Engine for ERPs, HR, GRC, and Communication Platforms

export type ConnectorCategory = "ERP" | "HR" | "GRC" | "COMMUNICATION";

export interface EnterpriseConnector {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  category: ConnectorCategory;
  vendor: string;
  descriptionAr: string;
  authMethod: "OAuth 2.0 / mTLS" | "API Key / Webhook" | "SAML 2.0 / SSO" | "Basic Auth / Token" | "OData / RFC" | "RESTful API / JSON";
  supportedDataEntities: string[];
  status: "connected" | "syncing" | "configured" | "available";
  syncFrequency: "لحظي (Real-time Webhook)" | "كل 15 دقيقة" | "ساعي" | "يومي";
  latencyMs: number;
  lastSyncDate: string;
  recordsSyncedCount: number;
  badgeColor: string;
  features: string[];
}

export interface ErpExtractionSample {
  connectorCode: string;
  entityType: "JournalEntries" | "VendorPayments" | "PurchaseOrders" | "SOD_Conflicts";
  sampleCount: number;
  anomaliesDetectedCount: number;
  totalAmountSar: number;
  sampleItems: {
    id: string;
    descriptionAr: string;
    amountSar: number;
    accountCode: string;
    postedBy: string;
    flaggedReason?: string;
  }[];
}

export interface HrAuditSyncResult {
  connectorCode: string;
  activeEmployeesCount: number;
  recentTerminationsCount: number;
  accessRevocationGapsCount: number; // Terminated employees with active system access
  sodRiskCasesCount: number;
  lastRunTimestamp: string;
}

export interface GrcSyncRecord {
  connectorCode: string;
  platformName: string;
  syncedRisksCount: number;
  syncedControlsCount: number;
  openIssuesCount: number;
  biDirectionalSyncStatus: "متطابق تماماً (In Sync)" | "تحديث معلق" | "فروقات مرصودة";
  lastSyncTimestamp: string;
}

export interface CommNotificationPayload {
  channel: "Microsoft Teams" | "Slack" | "Zoom";
  targetChannelOrRoom: string;
  alertType: "ملاحظة تدقيق حرجة" | "مخالفة عدم امتثال" | "تنبيه تغيير تشريعي" | "محضر اجتماع لجنة المراجعة";
  titleAr: string;
  messageBodyAr: string;
  urgencyLevel: "عاجل جداً (P1)" | "مرتفع (P2)" | "متوسط (P3)";
  actionUrl: string;
  sentTimestamp: string;
  status: "تم الإرسال والتوثيق" | "معلق";
}

// ---------------- DATASETS ----------------

export const ENTERPRISE_CONNECTORS: EnterpriseConnector[] = [
  // --- 1. ERP Systems ---
  {
    id: "CONN-SAP",
    code: "SAP_S4HANA",
    nameAr: "نظام ساب (SAP S/4HANA & ECC)",
    nameEn: "SAP S/4HANA Cloud & On-Premise",
    category: "ERP",
    vendor: "SAP SE",
    descriptionAr: "الاستخراج اللحظي لقيود اليومية ودفتر الأستاذ العام، أوامر الشراء، وفحص تعارض الصلاحيات وفصل المهام (SOD Matrix).",
    authMethod: "OAuth 2.0 / mTLS",
    supportedDataEntities: ["Journal Entries (BKPF/BSEG)", "Purchase Orders (EKKO/EKPO)", "Vendor Master (LFA1)", "User Authorizations (AGR_USERS)"],
    status: "connected",
    syncFrequency: "كل 15 دقيقة",
    latencyMs: 120,
    lastSyncDate: "اليوم 07:15 ص",
    recordsSyncedCount: 145890,
    badgeColor: "bg-blue-500/15 text-blue-700 border-blue-500/30",
    features: ["فحص تعارض الصلاحيات (SOD Matrix)", "كشف القيود المحاسبية الشاذة في عطلات نهاية الأسبوع", "تجزئة أوامر الشراء دون سقف الاعتماد"]
  },
  {
    id: "CONN-ORACLE-ERP",
    code: "ORACLE_ERP",
    nameAr: "أوراكل المالية السحابية (Oracle ERP Cloud Fusion)",
    nameEn: "Oracle Fusion Cloud ERP",
    category: "ERP",
    vendor: "Oracle Corporation",
    descriptionAr: "التكامل عبر REST APIs لمراقبة الذمم الدائنة، الأصول الثابتة، والتحويلات البنكية ومطابقة الحسابات العامة.",
    authMethod: "OAuth 2.0 / mTLS",
    supportedDataEntities: ["General Ledger Balances", "AP Invoices & Payments", "Procurement Contracts", "Cash Management Lines"],
    status: "connected",
    syncFrequency: "كل 15 دقيقة",
    latencyMs: 145,
    lastSyncDate: "اليوم 07:10 ص",
    recordsSyncedCount: 89400,
    badgeColor: "bg-rose-500/15 text-rose-700 border-rose-500/30",
    features: ["مطابقة أرصدة الدفاتر بالبنوك آلياً", "تدقيق إهلاك الأصول وحركات الاستبعاد", "مراجعة اعتمادات الموردين الجدد"]
  },
  {
    id: "CONN-DYNAMICS",
    code: "MS_DYNAMICS_365",
    nameAr: "مايكروسوفت داينامكس 365 (Microsoft Dynamics 365)",
    nameEn: "Microsoft Dynamics 365 F&O / Business Central",
    category: "ERP",
    vendor: "Microsoft",
    descriptionAr: "الربط مع كيانات Dataverse لمراجعة مسيرات الصرف، التسويات الجردية، وإشعارات الخصم والإضافة.",
    authMethod: "OAuth 2.0 / mTLS",
    supportedDataEntities: ["CustTrans / VendTrans", "GeneralJournalAccountEntry", "Inventory Transactions", "BankChequeTable"],
    status: "connected",
    syncFrequency: "ساعي",
    latencyMs: 110,
    lastSyncDate: "اليوم 06:45 ص",
    recordsSyncedCount: 64200,
    badgeColor: "bg-teal-500/15 text-teal-700 border-teal-500/30",
    features: ["التدقيق على فروقات الجرد المخزني", "فحص الموردين المشتركين مع موظفي المنشأة", "تتبع التعديلات اليدوية على قيود الإقفال"]
  },
  {
    id: "CONN-QOYOD",
    code: "QOYOD_ERP",
    nameAr: "منظومة قيود السحابية (Qoyod Accounting)",
    nameEn: "Qoyod Cloud ERP (Saudi Local Solution)",
    category: "ERP",
    vendor: "Qoyod KSA",
    descriptionAr: "الربط مع المنظومة المحاسبية السعودية المعتمدة لدى زاتكا وتدقيق الفواتير الإلكترونية وعروض الأسعار وسندات القبض.",
    authMethod: "API Key / Webhook",
    supportedDataEntities: ["Invoices & Receipts", "Bills & Expenses", "ZATCA QR Compliance", "Customer Contacts"],
    status: "connected",
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 85,
    lastSyncDate: "لحظي",
    recordsSyncedCount: 32800,
    badgeColor: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
    features: ["فحص سلامة الختم التشفيري لـ ZATCA", "كشف فواتير المبيعات الملغاة بدون سند إرجاع", "مطابقة الإقرارات الضريبية ربع السنوية"]
  },
  {
    id: "CONN-DAFATER",
    code: "DAFATER_ERP",
    nameAr: "منظومة دفاتر لإدارة الموارد (Dafater Cloud)",
    nameEn: "Dafater ERP Platform",
    category: "ERP",
    vendor: "Dafater Arabia",
    descriptionAr: "مراجعة دورات المشتريات والمخازن ونقاط البيع المتوافقة مع معايير المحاسبة والأنظمة التجارية السعودية.",
    authMethod: "API Key / Webhook",
    supportedDataEntities: ["Sales & POS Orders", "Warehouse Movement", "HR Payroll Data", "Banking Statements"],
    status: "connected",
    syncFrequency: "كل 15 دقيقة",
    latencyMs: 95,
    lastSyncDate: "اليوم 07:00 ص",
    recordsSyncedCount: 28500,
    badgeColor: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
    features: ["تدقيق حركات المناقلة بين المستودعات", "التحقق من صحة احتساب ضريبة القيمة المضافة", "التكامل مع مسيرات الرواتب المصرفية"]
  },

  // --- 2. HR Systems ---
  {
    id: "CONN-WORKDAY",
    code: "WORKDAY_HR",
    nameAr: "نظام ورك داي (Workday HCM)",
    nameEn: "Workday Human Capital Management",
    category: "HR",
    vendor: "Workday Inc.",
    descriptionAr: "سحب سجلات الموظفين، سلم الرواتب والمكافآت، والهيكل الإداري، وفحص حركات التوظيف والاستقالة لضبط الصلاحيات.",
    authMethod: "OAuth 2.0 / mTLS",
    supportedDataEntities: ["Worker Profiles", "Compensation & Benefits", "Job Architecture & Org Chart", "Termination & Leave Events"],
    status: "connected",
    syncFrequency: "كل 15 دقيقة",
    latencyMs: 160,
    lastSyncDate: "اليوم 06:30 ص",
    recordsSyncedCount: 4890,
    badgeColor: "bg-amber-500/15 text-amber-700 border-amber-500/30",
    features: ["اكتشاف الموظفين المنتهية خدماتهم ولديهم صلاحيات نظامية نشطة (Ghost Access)", "تدقيق تعديلات الرواتب خارج اللائحة المعتمدة", "مراجعة علاقات التبعية الإدارية وتضارب المصالح"]
  },
  {
    id: "CONN-ORACLE-HCM",
    code: "ORACLE_HCM",
    nameAr: "أوراكل الموارد البشرية السحابية (Oracle HCM Cloud)",
    nameEn: "Oracle Fusion HCM",
    category: "HR",
    vendor: "Oracle Corporation",
    descriptionAr: "التدقيق على مسيرات الرواتب الشهرية، اشتراكات التأمينات الاجتماعية (GOSI)، ومكافآت نهاية الخدمة.",
    authMethod: "OAuth 2.0 / mTLS",
    supportedDataEntities: ["Payroll Runs & Elements", "GOSI Deductions", "Time & Attendance", "Performance Evaluations"],
    status: "connected",
    syncFrequency: "ساعي",
    latencyMs: 140,
    lastSyncDate: "اليوم 05:00 ص",
    recordsSyncedCount: 8200,
    badgeColor: "bg-rose-500/15 text-rose-700 border-rose-500/30",
    features: ["مطابقة خصومات التأمينات مع سدادات منصة قوى والتأمينات", "فحص بدلات السكن والانتقال وفق العقود الموثقة", "تدقيق مكافأة نهاية الخدمة وفق نظام العمل السعودي"]
  },
  {
    id: "CONN-BAMBOOHR",
    code: "BAMBOOHR",
    nameAr: "نظام بامبو إتش آر (BambooHR)",
    nameEn: "BambooHR Platform",
    category: "HR",
    vendor: "BambooHR LLC",
    descriptionAr: "إدارة ومراجعة سجلات الإجازات، تقييمات الأداء، ومستندات الإفصاح عن تضارب المصالح.",
    authMethod: "API Key / Webhook",
    supportedDataEntities: ["Employee Directory", "Time Off Balances", "Custom Onboarding Fields", "Performance Reviews"],
    status: "connected",
    syncFrequency: "يومي",
    latencyMs: 175,
    lastSyncDate: "أمس 11:00 م",
    recordsSyncedCount: 1450,
    badgeColor: "bg-green-500/15 text-green-700 border-green-500/30",
    features: ["فحص تدوير الموظفين في الوظائف الحساسة (Mandatory Leave)", "مراجعة توقيع إقرارات السرية وعدم الإفصاح NDA", "تدقيق رصيد الإجازات المستحقة مالياً"]
  },

  // --- 3. GRC Platforms ---
  {
    id: "CONN-SNOW-GRC",
    code: "SERVICENOW_GRC",
    nameAr: "سيرفس ناو لإدارة المخاطر (ServiceNow GRC / IRM)",
    nameEn: "ServiceNow Integrated Risk Management",
    category: "GRC",
    vendor: "ServiceNow",
    descriptionAr: "المزامنة ثنائية الاتجاه لسياسات الامتثال، سجل المخاطر المؤسسية، وإدارة ومتابعة خطط المعالجة الرقابية.",
    authMethod: "OAuth 2.0 / mTLS",
    supportedDataEntities: ["sn_grc_policy", "sn_risk_risk", "sn_compliance_control", "sn_audit_engagement"],
    status: "connected",
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 130,
    lastSyncDate: "اليوم 07:18 ص",
    recordsSyncedCount: 12400,
    badgeColor: "bg-sky-500/15 text-sky-700 border-sky-500/30",
    features: ["المزامنة المباشرة للملاحظات الرقابية مع تذاكر المعالجة ITIL", "تتبع مؤشرات المخاطر اللحظية KRIs", "التحديث التلقائي لحالة الضوابط عند إغلاق التوصية"]
  },
  {
    id: "CONN-METRICSTREAM",
    code: "METRICSTREAM",
    nameAr: "منصة متريك ستريم (MetricStream GRC)",
    nameEn: "MetricStream CyberGRC & Enterprise GRC",
    category: "GRC",
    vendor: "MetricStream",
    descriptionAr: "دمج أطر الحوكمة والمخاطر السيبرانية، تقييمات الجهات الخارجية والموردين، وتوحيد تقارير مجالس الإدارة.",
    authMethod: "OAuth 2.0 / mTLS",
    supportedDataEntities: ["Risk Register Master", "Vendor Risk Assessments", "Regulatory Frameworks", "Audit Workpapers"],
    status: "connected",
    syncFrequency: "كل 15 دقيقة",
    latencyMs: 155,
    lastSyncDate: "اليوم 07:05 ص",
    recordsSyncedCount: 8900,
    badgeColor: "bg-purple-500/15 text-purple-700 border-purple-500/30",
    features: ["توحيد مصفوفة المخاطر المترابطة بين الفروع", "فحص التزام موردي الطرف الثالث بالمعايير السيبرانية", "مزامنة أوراق العمل وفق صيغ COSO و IIA"]
  },
  {
    id: "CONN-ARCHER",
    code: "RSA_ARCHER",
    nameAr: "منصة آرتشر (RSA Archer GRC Suite)",
    nameEn: "Archer Integrated Risk Management",
    category: "GRC",
    vendor: "Archer",
    descriptionAr: "الربط مع نماذج استمرارية الأعمال (BCM)، تقييم الامتثال التنظيمي، وإدارة الحوادث الرقابية.",
    authMethod: "RESTful API / JSON",
    supportedDataEntities: ["Archer Applications", "Business Impact Analysis", "Compliance Assessments", "Findings & Exceptions"],
    status: "connected",
    syncFrequency: "ساعي",
    latencyMs: 190,
    lastSyncDate: "اليوم 06:00 ص",
    recordsSyncedCount: 5600,
    badgeColor: "bg-red-500/15 text-red-700 border-red-500/30",
    features: ["مزامنة خطط استمرارية الأعمال مع خطة التدقيق", "تتبع الاستثناءات الرقابية المعتمدة من الإدارة التنفيذية", "أرشفة الأدلة الرقابية المشفرة"]
  },

  // --- 4. Communication Tools ---
  {
    id: "CONN-TEAMS",
    code: "MS_TEAMS",
    nameAr: "مايكروسوفت تيمز (Microsoft Teams Audit Bot)",
    nameEn: "Microsoft Teams Bot & Webhooks",
    category: "COMMUNICATION",
    vendor: "Microsoft",
    descriptionAr: "البوت الذكي لإرسال التنبيهات الفورية للمراجعين، جدولة اجتماعات لجان المراجعة، وبطاقات الموافقة التفاعلية (Adaptive Cards).",
    authMethod: "API Key / Webhook",
    supportedDataEntities: ["Audit Alerts Channel", "Committee Meeting Invites", "Adaptive Approval Cards", "Daily Digest"],
    status: "connected",
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 90,
    lastSyncDate: "لحظي",
    recordsSyncedCount: 4200,
    badgeColor: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
    features: ["إرسال بطاقات اعتماد خطة التدقيق التفاعلية", "تنبيهات فورية عند تجاوز مهلة معالجة الملاحظات SLA", "مزامنة تسجيلات اللجان ومحاضر الاجتماعات"]
  },
  {
    id: "CONN-SLACK",
    code: "SLACK_ALERTS",
    nameAr: "منصة سلاك (Slack Incident & Audit Alerts)",
    nameEn: "Slack Webhooks & Slash Commands",
    category: "COMMUNICATION",
    vendor: "Salesforce / Slack",
    descriptionAr: "قنوات التنبيه الرقابي الآلية (#audit-critical-findings)، وأوامر الاستعلام السريع (`/audit-status`).",
    authMethod: "API Key / Webhook",
    supportedDataEntities: ["#audit-findings-p1", "#compliance-updates", "Slash Commands (/audit-kpi)", "Interactive Modals"],
    status: "connected",
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 80,
    lastSyncDate: "لحظي",
    recordsSyncedCount: 5800,
    badgeColor: "bg-purple-500/15 text-purple-700 border-purple-500/30",
    features: ["تنبيه لحظي عند رصد أي قيد مالي مشبوه في الـ ERP", "إرسال ملخص المخاطر اليومي لرئيس لجنة المراجعة", "تتبع الردود الأولية لمديري الإدارات الخاضعة للتدقيق"]
  },
  {
    id: "CONN-ZOOM",
    code: "ZOOM_COMMITTEE",
    nameAr: "زووم لاجتماعات لجان المراجعة (Zoom Audit Archiver)",
    nameEn: "Zoom Meeting & AI Transcripts Archiver",
    category: "COMMUNICATION",
    vendor: "Zoom Video Communications",
    descriptionAr: "التوثيق والأرشفة المشفرة لاجتماعات لجان المراجعة ومجالس الإدارة، وتوليد نصوص التفريغ الصوتي المدعمة بالـ AI.",
    authMethod: "OAuth 2.0 / mTLS",
    supportedDataEntities: ["Meeting Cloud Recordings", "AI Audio Transcripts (Arabic)", "Attendance Logs", "SHA-256 Evidence Hashes"],
    status: "connected",
    syncFrequency: "لحظي (Real-time Webhook)",
    latencyMs: 140,
    lastSyncDate: "أمس 04:30 م",
    recordsSyncedCount: 120,
    badgeColor: "bg-blue-500/15 text-blue-700 border-blue-500/30",
    features: ["تشفير تسجيلات اجتماعات لجان المراجعة ببصمة SHA-256", "تفريغ محادثات الاجتماع باللغة العربية وتحويلها لنقاط عمل", "حفظ سجل الحضور والمشاركين كدليل تدقيق رسمي"]
  }
];

// ---------------- LIVE SIMULATION METHODS ----------------

/**
 * Simulates extraction of ERP transactions and automated SOD conflict detection
 */
export function extractErpAuditSample(connectorCode: string): ErpExtractionSample {
  return {
    connectorCode,
    entityType: "JournalEntries",
    sampleCount: 1450,
    anomaliesDetectedCount: 3,
    totalAmountSar: 42500000,
    sampleItems: [
      {
        id: "JE-SAP-2026-9901",
        descriptionAr: "قيد تسوية مخصص نهاية الخدمة مسجل في عطلة نهاية الأسبوع",
        amountSar: 1250000,
        accountCode: "2104001 - مخصص مكافأة نهاية الخدمة",
        postedBy: "م. الشريف (مدير الحسابات)",
        flaggedReason: "قيد يدوي استثنائي تم ترحيله يوم السبت خارج أوقات العمل الرسمية بدون موافقة ثنائية."
      },
      {
        id: "JE-SAP-2026-9902",
        descriptionAr: "دفعة مورد مجزأة لتفادي سقف اعتماد المشتريات (Split PO)",
        amountSar: 98000,
        accountCode: "2101002 - ذمم الموردين التجارية",
        postedBy: "س. القحطاني (مسؤول المشتريات)",
        flaggedReason: "تم إصدار 4 أوامر شراء لنفس المورد خلال 48 ساعة بمبالغ أقل من سقف الـ 100 ألف ريال."
      },
      {
        id: "JE-SAP-2026-9903",
        descriptionAr: "سداد فاتورة لمورد غير مسجل في القائمة المعتمدة (Unapproved Vendor)",
        amountSar: 450000,
        accountCode: "5102008 - مصاريف استشارات تقنية",
        postedBy: "ف. العتيبي (محاسب أول)",
        flaggedReason: "الحساب البنكي المحول إليه تم تعديله قبل 24 ساعة من تنفيذ أمر التحويل."
      }
    ]
  };
}

/**
 * Simulates HR data audit sync to detect ghost access and policy breaches
 */
export function performHrAuditSync(connectorCode: string): HrAuditSyncResult {
  return {
    connectorCode,
    activeEmployeesCount: 1240,
    recentTerminationsCount: 18,
    accessRevocationGapsCount: 2, // Critical finding: terminated employees with active SAP access
    sodRiskCasesCount: 4,
    lastRunTimestamp: new Date().toISOString()
  };
}

/**
 * Dispatches a simulated alert to communication channels (Teams / Slack / Zoom)
 */
export function dispatchCommAuditAlert(
  channel: CommNotificationPayload["channel"],
  titleAr: string,
  messageBodyAr: string,
  urgency: CommNotificationPayload["urgencyLevel"]
): CommNotificationPayload {
  return {
    channel,
    targetChannelOrRoom: channel === "Microsoft Teams" ? "قناة لجان المراجعة والتدقيق" : channel === "Slack" ? "#audit-critical-findings" : "غرفة اجتماعات المجلس المشفرة",
    alertType: "ملاحظة تدقيق حرجة",
    titleAr,
    messageBodyAr,
    urgencyLevel: urgency,
    actionUrl: "http://localhost:8080/findings",
    sentTimestamp: new Date().toLocaleTimeString("ar-SA"),
    status: "تم الإرسال والتوثيق"
  };
}
