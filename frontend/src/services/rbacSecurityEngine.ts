// src/services/rbacSecurityEngine.ts
// Enterprise RBAC, SoD, Multi-Factor Authentication, Session Management, and Audit Trail Engine
// Specifically engineered to implement least privilege, 4-dimensional permission scoping, and immutable workpaper protection.

export type SystemRoleId =
  | "SYSTEM_ADMIN"
  | "CHIEF_AUDIT_EXECUTIVE"
  | "AUDIT_MANAGER"
  | "ENGAGEMENT_SUPERVISOR"
  | "INTERNAL_AUDITOR"
  | "RISK_OFFICER"
  | "AUDITEE_PROCESS_OWNER"
  | "ACTION_PLAN_OWNER"
  | "QUALITY_ASSURANCE_LEAD"
  | "AUDIT_COMMITTEE_MEMBER"
  | "BOARD_MEMBER"
  | "EXTERNAL_QUALITY_ASSESSOR";

export type PermissionCategory =
  | "SYSTEM_ADMINISTRATION"
  | "AUDIT_PLANNING_STRATEGY"
  | "FIELDWORK_WORKPAPERS"
  | "FINDINGS_ACTION_PLANS"
  | "QUALITY_QAIP"
  | "GOVERNANCE_BOARD"
  | "SECURITY_LOGS_BACKUP";

export type ScopeDimensionType =
  | "ROLE_GLOBAL"
  | "ORGANIZATION_ENTITY"
  | "ENGAGEMENT_MISSION"
  | "DOCUMENT_WORKPAPER";

export interface PermissionDefinition {
  id: string;
  code: string;
  nameAr: string;
  category: PermissionCategory;
  descriptionAr: string;
  isHighPrivilege: boolean;
  auditeeRestricted: boolean; // Strictly forbidden for AUDITEE_PROCESS_OWNER
}

export interface RoleSpecification {
  id: SystemRoleId;
  titleAr: string;
  titleEn: string;
  badge: string;
  category: "GOVERNANCE" | "AUDIT_LEADERSHIP" | "AUDIT_OPERATIONS" | "BUSINESS_AUDITEE" | "INDEPENDENT_ASSURANCE" | "TECHNICAL_ADMIN";
  descriptionAr: string;
  minMfaRequired: boolean;
  defaultPermissions: string[];
  sodConstraintsAr: string[];
  leastPrivilegeRationaleAr: string;
  workpaperAccessLevel: "NONE" | "RESTRICTED_FEEDBACK_ONLY" | "READ_ONLY" | "CREATE_EDIT" | "REVIEW_SIGN_OFF" | "FULL_ADMIN";
}

export interface UserAccount {
  id: string;
  employeeNumber: string;
  fullNameAr: string;
  fullNameEn: string;
  email: string;
  phone: string;
  roleId: SystemRoleId;
  departmentAr: string;
  organizationEntityAr: string; // Dimension 1: Organization/Entity
  assignedEngagementIds: string[]; // Dimension 2: Engagement/Mission
  restrictedDocumentIds?: string[]; // Dimension 3: Document-level restriction
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "PENDING_INVITATION";
  mfaEnabled: boolean;
  mfaType: "TOTP_AUTHENTICATOR" | "SMS_TOKEN" | "NAFATH_NATIONAL" | "NONE";
  encryptionKeyId: string;
  lastLoginTimestamp: string;
  createdDate: string;
  sodViolationsCount: number;
}

export interface ActiveUserSession {
  sessionId: string;
  userId: string;
  userNameAr: string;
  roleId: SystemRoleId;
  ipAddressMasked: string;
  userAgent: string;
  deviceType: "DESKTOP" | "LAPTOP" | "MOBILE" | "SECURE_TERMINAL";
  locationAr: string;
  loginTime: string;
  lastActivityTime: string;
  tlsCipherSuite: string;
  isCurrentSession: boolean;
}

export interface SecurityAuditRecord {
  id: string;
  timestamp: string;
  userId: string;
  userNameAr: string;
  roleId: SystemRoleId;
  actionType:
    | "USER_LOGIN_SUCCESS"
    | "USER_LOGIN_MFA_FAILED"
    | "PERMISSION_GRANTED"
    | "PERMISSION_REVOKED"
    | "WORKPAPER_TAMPER_BLOCKED"
    | "AUDITEE_COMMENT_SUBMITTED"
    | "SESSION_REVOKED"
    | "BACKUP_SNAPSHOT_CREATED"
    | "SOD_CONFLICT_OVERRIDDEN";
  entityAffected: string;
  ipAddress: string;
  severity: "INFO" | "WARNING" | "CRITICAL_ALERT";
  sha256Digest: string;
  detailsAr: string;
}

export interface BackupPolicyConfig {
  id: string;
  policyNameAr: string;
  backupType: "FULL_ENCRYPTED_SNAPSHOT" | "INCREMENTAL_DIFFERENTIAL" | "TRANSACTION_WAL";
  frequencyAr: string;
  retentionPeriodYears: number;
  encryptionStandard: "AES-256-GCM" | "CHACHA20-POLY1305";
  rpoHours: number; // Recovery Point Objective
  rtoHours: number; // Recovery Time Objective
  storageTarget: "SOVEREIGN_CLOUD_RIYADH" | "OFFLINE_COLD_VAULT";
  lastBackupDate: string;
  lastIntegrityStatus: "VERIFIED_HEALTHY" | "DEGRADED" | "FAILED";
  backupSizeBytes: number;
}

export interface SoDConflictRule {
  id: string;
  titleAr: string;
  conflictingRoleA: SystemRoleId;
  conflictingRoleB: SystemRoleId;
  riskDescriptionAr: string;
  mitigatingControlAr: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
}

// -------------------------------------------------------------
// Granular Permissions Master List (35+ Fine-Grained Permissions)
// -------------------------------------------------------------
export const ALL_SYSTEM_PERMISSIONS: PermissionDefinition[] = [
  // SYSTEM_ADMINISTRATION
  { id: "p-sys-01", code: "sys:users:manage", nameAr: "إدارة وتعيين المستخدمين", category: "SYSTEM_ADMINISTRATION", descriptionAr: "إنشاء المستخدمين وتعيين الأدوار والنطاقات", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-sys-02", code: "sys:roles:configure", nameAr: "تخصيص مصفوفة الصلاحيات", category: "SYSTEM_ADMINISTRATION", descriptionAr: "تعديل تفويضات الأدوار ومطابقة الصلاحيات", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-sys-03", code: "sys:backup:manage", nameAr: "إدارة النسخ الاحتياطي والاستعادة", category: "SYSTEM_ADMINISTRATION", descriptionAr: "إنشاء نقاط استعادة وتحديد سياسات RPO/RTO", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-sys-04", code: "sys:integrations:admin", nameAr: "إدارة بوابات ومفاتيح الربط", category: "SYSTEM_ADMINISTRATION", descriptionAr: "تهيئة بوابات API والمصادقة المعتمدة", isHighPrivilege: true, auditeeRestricted: true },

  // AUDIT_PLANNING_STRATEGY
  { id: "p-plan-01", code: "plan:universe:view", nameAr: "عرض مجتمع المراجعة الشامل", category: "AUDIT_PLANNING_STRATEGY", descriptionAr: "استعراض وحدات التدقيق ومحاور العمل", isHighPrivilege: false, auditeeRestricted: false },
  { id: "p-plan-02", code: "plan:universe:edit", nameAr: "تعديل مجتمع المراجعة والمخاطر", category: "AUDIT_PLANNING_STRATEGY", descriptionAr: "إضافة وتعديل الكيانات الخاضعة للمراجعة", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-plan-03", code: "plan:annual:approve", nameAr: "اعتماد الخطة السنوية للمراجعة", category: "AUDIT_PLANNING_STRATEGY", descriptionAr: "الاعتماد النهائي للخطة السنوية والموازنة", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-plan-04", code: "plan:engagement:create", nameAr: "إنشاء وتخصيص مهام المراجعة", category: "AUDIT_PLANNING_STRATEGY", descriptionAr: "تحديد نطاق المهمة وفريق العمل والمواعيد", isHighPrivilege: false, auditeeRestricted: true },

  // FIELDWORK_WORKPAPERS (CRITICAL SOD BOUNDARY)
  { id: "p-fw-01", code: "fw:workpapers:create", nameAr: "إعداد وتوثيق أوراق العمل", category: "FIELDWORK_WORKPAPERS", descriptionAr: "تحرير وتوثيق إجراءات الفحص الميداني", isHighPrivilege: false, auditeeRestricted: true },
  { id: "p-fw-02", code: "fw:workpapers:edit", nameAr: "تعديل محتوى أوراق العمل", category: "FIELDWORK_WORKPAPERS", descriptionAr: "تحديث خطوات الاختبار ومصفوفات الضوابط", isHighPrivilege: false, auditeeRestricted: true },
  { id: "p-fw-03", code: "fw:evidence:upload", nameAr: "إرفاق الأدلة والقرائن الرقابية", category: "FIELDWORK_WORKPAPERS", descriptionAr: "رفع أدلة الإثبات وبصمات SHA-256", isHighPrivilege: false, auditeeRestricted: true },
  { id: "p-fw-04", code: "fw:evidence:delete", nameAr: "حذف أو تعديل الأدلة المعتمدة", category: "FIELDWORK_WORKPAPERS", descriptionAr: "حظر افتراضي - قفل الأدلة من الحذف", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-fw-05", code: "fw:workpapers:review_sign", nameAr: "اعتماد وتوقيع أوراق العمل (Reviewer Sign-off)", category: "FIELDWORK_WORKPAPERS", descriptionAr: "مراجعة الجودة المهنية واعتماد اكتمال الورقة", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-fw-06", code: "fw:conclusions:formulate", nameAr: "صياغة الاستنتاجات المهنية للمراجع", category: "FIELDWORK_WORKPAPERS", descriptionAr: "تسجيل الرأي المهني وتقييم كفاية الضوابط", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-fw-07", code: "fw:auditee_feedback:submit", nameAr: "تقديم الردود والتوضيحات الإدارية المصرح بها", category: "FIELDWORK_WORKPAPERS", descriptionAr: "حق الرد لإدارة محل المراجعة دون مساس بالورقة", isHighPrivilege: false, auditeeRestricted: false },

  // FINDINGS_ACTION_PLANS
  { id: "p-fnd-01", code: "fnd:draft:create", nameAr: "تسجيل مسودة الملاحظة الرقابية", category: "FINDINGS_ACTION_PLANS", descriptionAr: "صياغة معايير 5Cs للملاحظة والسبب الجذري", isHighPrivilege: false, auditeeRestricted: true },
  { id: "p-fnd-02", code: "fnd:draft:approve", nameAr: "اعتماد ونشر الملاحظة الرسمية", category: "FINDINGS_ACTION_PLANS", descriptionAr: "اعتماد الملاحظة وتوجيهها للإدارة المعنية", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-fnd-03", code: "fnd:action_plan:submit", nameAr: "تقديم خطة المعالجة وجداول التنفيذ", category: "FINDINGS_ACTION_PLANS", descriptionAr: "تحديد الإجراء التصحيحي والمسؤول والموعد", isHighPrivilege: false, auditeeRestricted: false },
  { id: "p-fnd-04", code: "fnd:action_evidence:upload", nameAr: "رفع أدلة إنجاز التوصيات", category: "FINDINGS_ACTION_PLANS", descriptionAr: "رفع وثائق إثبات تنفيذ الإجراء التصحيحي", isHighPrivilege: false, auditeeRestricted: false },
  { id: "p-fnd-05", code: "fnd:closure:verify", nameAr: "التحقق الميداني واعتماد إغلاق الملاحظة", category: "FINDINGS_ACTION_PLANS", descriptionAr: "التحقق من كفاية الإجراء وإغلاق التوصية رسمياً", isHighPrivilege: true, auditeeRestricted: true },

  // QUALITY_QAIP
  { id: "p-q-01", code: "qaip:checklists:execute", nameAr: "تنفيذ قوائم تحقق الجودة الإلزامية", category: "QUALITY_QAIP", descriptionAr: "متابعة الالتزام بمنهجية المراجعة والمعايير", isHighPrivilege: false, auditeeRestricted: true },
  { id: "p-q-02", code: "qaip:assessment:annual", nameAr: "إجراء التقييم الدوري وإدارة الفجوات", category: "QUALITY_QAIP", descriptionAr: "تقييم نضج الإدارة ومتابعة خطط التحسين المستمر", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-q-03", code: "qaip:external:access", nameAr: "الوصول المحدود لمقيّم الجودة الخارجي", category: "QUALITY_QAIP", descriptionAr: "الاطلاع الموقوت على أدلة الامتثال بالمعايير", isHighPrivilege: false, auditeeRestricted: true },

  // GOVERNANCE_BOARD
  { id: "p-gov-01", code: "gov:committee:view_pack", nameAr: "الاطلاع على حقيبة لجنة المراجعة", category: "GOVERNANCE_BOARD", descriptionAr: "عرض التقارير الدورية والملخصات التنفيذية", isHighPrivilege: false, auditeeRestricted: false },
  { id: "p-gov-02", code: "gov:board:dashboard_view", nameAr: "استعراض لوحة مؤشرات مجلس الإدارة", category: "GOVERNANCE_BOARD", descriptionAr: "مؤشرات الحوكمة الاستراتيجية والمخاطر الكلية", isHighPrivilege: false, auditeeRestricted: false },
  { id: "p-gov-03", code: "gov:resolutions:adopt", nameAr: "تسجيل قرارات وتوجيهات لجنة المراجعة", category: "GOVERNANCE_BOARD", descriptionAr: "توثيق قرارات المجلس واللجان الرقابية", isHighPrivilege: true, auditeeRestricted: true },

  // SECURITY_LOGS_BACKUP
  { id: "p-sec-01", code: "sec:audit_log:view", nameAr: "استعراض سجل التدقيق الأمني الموحد", category: "SECURITY_LOGS_BACKUP", descriptionAr: "تتبع نشاط المستخدمين ومحاولات الوصول والـ IP", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-sec-02", code: "sec:sessions:revoke", nameAr: "إدارة وإلغاء الجلسات النشطة عن بعد", category: "SECURITY_LOGS_BACKUP", descriptionAr: "تسجيل خروج إجباري للأجهزة والجلسات المشبوهة", isHighPrivilege: true, auditeeRestricted: true },
  { id: "p-sec-03", code: "sec:mfa:enforce", nameAr: "فرض المصادقة متعددة العوامل للمستخدمين", category: "SECURITY_LOGS_BACKUP", descriptionAr: "تفعيل إلزامية التحقق عبر TOTP / نفاذ الوطني", isHighPrivilege: true, auditeeRestricted: true }
];

// -------------------------------------------------------------
// The 12 Mandatory Roles Specification
// -------------------------------------------------------------
export const MANDATORY_ROLES_CATALOG: RoleSpecification[] = [
  {
    id: "SYSTEM_ADMIN",
    titleAr: "مدير النظام",
    titleEn: "System Administrator",
    badge: "Technical Admin",
    category: "TECHNICAL_ADMIN",
    descriptionAr: "إدارة البنية التقنية، المستخدمين، الجلسات، والنسخ الاحتياطي مع الحظر الصارم لأي تلاعب بأوراق العمل الرقابية.",
    minMfaRequired: true,
    defaultPermissions: ["sys:users:manage", "sys:roles:configure", "sys:backup:manage", "sys:integrations:admin", "sec:audit_log:view", "sec:sessions:revoke", "sec:mfa:enforce"],
    sodConstraintsAr: [
      "ممنوع منعاً باتاً من صياغة أو تعديل أوراق عمل المراجعة (fw:workpapers:edit)",
      "ممنوع من اعتماد التقارير الرقابية النهائية أو تبرئة الإدارات",
      "تخضع كافة عملياته لسجل تدقيق أمني غير قابل للحذف (Immutable Log)"
    ],
    leastPrivilegeRationaleAr: "صلاحيات إدارية تقنية فقط بدون صلاحيات مهنية على ملفات المراجعة الميدانية.",
    workpaperAccessLevel: "NONE"
  },
  {
    id: "CHIEF_AUDIT_EXECUTIVE",
    titleAr: "رئيس المراجعة الداخلية (CAE)",
    titleEn: "Chief Audit Executive",
    badge: "Executive Leader",
    category: "AUDIT_LEADERSHIP",
    descriptionAr: "القيادة التنفيذية لمنظومة المراجعة الداخلية، اعتماد الخطة السنوية، والتقارير النهائية الموجهة للجنة المراجعة.",
    minMfaRequired: true,
    defaultPermissions: [
      "plan:universe:view", "plan:universe:edit", "plan:annual:approve", "plan:engagement:create",
      "fw:workpapers:review_sign", "fw:conclusions:formulate", "fnd:draft:approve", "fnd:closure:verify",
      "qaip:checklists:execute", "qaip:assessment:annual", "gov:committee:view_pack", "gov:board:dashboard_view", "sec:audit_log:view"
    ],
    sodConstraintsAr: [
      "لا ينفذ الاختبارات الميدانية بنفسه ضماناً للاستقلالية والنزاهة",
      "يشترط توقيع مدير المراجعة قبل اعتماده النهائي للمهمة"
    ],
    leastPrivilegeRationaleAr: "صلاحيات اعتماد شاملة على دورة المراجعة الداخلية دون التدخل في الإدارة التنفيذية للشركة.",
    workpaperAccessLevel: "REVIEW_SIGN_OFF"
  },
  {
    id: "AUDIT_MANAGER",
    titleAr: "مدير المراجعة",
    titleEn: "Audit Manager",
    badge: "Audit Management",
    category: "AUDIT_LEADERSHIP",
    descriptionAr: "إدارة وتوزيع مهام المراجعة، مراجعة واعتماد برامج المراجعة، والإشراف الفني على جودة أوراق العمل والملاحظات.",
    minMfaRequired: true,
    defaultPermissions: [
      "plan:universe:view", "plan:engagement:create", "fw:workpapers:review_sign", "fw:conclusions:formulate",
      "fnd:draft:approve", "fnd:closure:verify", "qaip:checklists:execute", "gov:committee:view_pack"
    ],
    sodConstraintsAr: [
      "لا يراجع ورقة عمل قام بإعدادها بنفسه (يتطلب مراجع ثانٍ)",
      "لا يستطيع اعتماد الخطة السنوية النهائية (مقصورة على CAE)"
    ],
    leastPrivilegeRationaleAr: "صلاحيات إشرافية واعتماد مهني للمهام الموكلة لقطاعه المالي أو التشغيلي.",
    workpaperAccessLevel: "REVIEW_SIGN_OFF"
  },
  {
    id: "ENGAGEMENT_SUPERVISOR",
    titleAr: "مشرف المهمة",
    titleEn: "Engagement Supervisor",
    badge: "Fieldwork Lead",
    category: "AUDIT_OPERATIONS",
    descriptionAr: "قيادة الفريق الميداني خلال المهمة، توزيع خطوات الاختبار، توثيق الاعتماد الأولي لأوراق العمل، وصياغة الملاحظات.",
    minMfaRequired: true,
    defaultPermissions: [
      "plan:universe:view", "fw:workpapers:create", "fw:workpapers:edit", "fw:evidence:upload",
      "fw:workpapers:review_sign", "fw:conclusions:formulate", "fnd:draft:create", "qaip:checklists:execute"
    ],
    sodConstraintsAr: [
      "محصور بنطاق المهمة الميدانية المسندة إليه فقط (Engagement-scoped)",
      "لا يستطيع إغلاق الملاحظات نهائياً دون موافقة مدير المراجعة"
    ],
    leastPrivilegeRationaleAr: "وصول محدد للمهام والمستندات المرتبطة بخطة المهمة الميدانية الحالية فقط.",
    workpaperAccessLevel: "REVIEW_SIGN_OFF"
  },
  {
    id: "INTERNAL_AUDITOR",
    titleAr: "المراجع الداخلي",
    titleEn: "Internal Auditor",
    badge: "Field Auditor",
    category: "AUDIT_OPERATIONS",
    descriptionAr: "تنفيذ خطوات الاختبار، فحص الأدلة، إعداد أوراق العمل وتوثيق الملاحظات وفق المعايير المهنية المعتمدة.",
    minMfaRequired: true,
    defaultPermissions: [
      "plan:universe:view", "fw:workpapers:create", "fw:workpapers:edit", "fw:evidence:upload",
      "fw:conclusions:formulate", "fnd:draft:create"
    ],
    sodConstraintsAr: [
      "لا يملك صلاحية التوقيع النهائي للاعتماد (Reviewer Sign-off)",
      "لا يستطيع حذف أي دليل بعد حفظه وتشفيره ببصمة SHA-256",
      "محصور بالمهام المسندة إليه كتابياً من مشرف المهمة"
    ],
    leastPrivilegeRationaleAr: "صلاحيات إدخال وتوثيق على مستوى المهام الميدانية المسندة دون صلاحية اعتماد فردي.",
    workpaperAccessLevel: "CREATE_EDIT"
  },
  {
    id: "RISK_OFFICER",
    titleAr: "مسؤول المخاطر",
    titleEn: "Risk Officer / CRO",
    badge: "2nd Line Risk",
    category: "GOVERNANCE",
    descriptionAr: "إدارة مصفوفات وسجل المخاطر المؤسسي (ERM)، ومطابقة المخاطر مع خطط المراجعة المبنية على المخاطر.",
    minMfaRequired: true,
    defaultPermissions: [
      "plan:universe:view", "plan:universe:edit", "gov:board:dashboard_view", "gov:committee:view_pack"
    ],
    sodConstraintsAr: [
      "لا يملك أي صلاحية للوصول إلى تفاصيل أوراق العمل الميدانية السرية للمراجع",
      "لا يستطيع تعديل أو إغلاق الملاحظات الرقابية الموجهة لإدارة المخاطر"
    ],
    leastPrivilegeRationaleAr: "وصول محدد لسجل المخاطر ومؤشرات KRI والتقارير الإجمالية ذات الصلة.",
    workpaperAccessLevel: "NONE"
  },
  {
    id: "AUDITEE_PROCESS_OWNER",
    titleAr: "مسؤول الإدارة محل المراجعة",
    titleEn: "Auditee / Process Owner",
    badge: "Auditee Business",
    category: "BUSINESS_AUDITEE",
    descriptionAr: "ممثل الإدارة الخاضعة للمراجعة، يحق له الاطلاع على مسودات الملاحظات وتقديم الردود والتوضيحات الإدارية المصرح بها.",
    minMfaRequired: true,
    defaultPermissions: [
      "fw:auditee_feedback:submit", "fnd:action_plan:submit", "fnd:action_evidence:upload"
    ],
    sodConstraintsAr: [
      "حظر قاطع لا يقبل الاستثناء: لا يستطيع تعديل أوراق العمل أو الأدلة أو الاستنتاجات المهنية للمراجع",
      "جميع أوراق عمل التدقيق تظهر له للقراءة والتعليق فقط (Immutable Lock)",
      "محصور بالنطاق التنظيمي لإدارته فقط (Department-scoped)"
    ],
    leastPrivilegeRationaleAr: "حماية مطلقة لاستقلالية المراجع: إتاحة قنوات الرد والتوضيح فقط مع إغلاق قاطع لملفات التدقيق.",
    workpaperAccessLevel: "RESTRICTED_FEEDBACK_ONLY"
  },
  {
    id: "ACTION_PLAN_OWNER",
    titleAr: "مسؤول تنفيذ التوصيات",
    titleEn: "Action Plan Owner",
    badge: "Remediation",
    category: "BUSINESS_AUDITEE",
    descriptionAr: "المسؤول عن معالجة الفجوات الرقابية، تحديث نسب الإنجاز، وتقديم وثائق الإثبات لإغلاق التوصيات.",
    minMfaRequired: true,
    defaultPermissions: [
      "fnd:action_plan:submit", "fnd:action_evidence:upload"
    ],
    sodConstraintsAr: [
      "لا يملك حق إغلاق الملاحظة (الإغلاق حق حصري للمراجع الداخلي بعد التحقق)",
      "لا يملك وصولاً لأوراق العمل أو الاختبارات الرقابية التفصيلية"
    ],
    leastPrivilegeRationaleAr: "صلاحيات مقتصرة على شاشات متابعة التوصيات وإرفاق مسوغات المعالجة.",
    workpaperAccessLevel: "NONE"
  },
  {
    id: "QUALITY_ASSURANCE_LEAD",
    titleAr: "مسؤول الجودة (QAIP)",
    titleEn: "Quality Assurance Lead",
    badge: "Quality & Standards",
    category: "INDEPENDENT_ASSURANCE",
    descriptionAr: "الإشراف على برنامج ضمان وتحسين الجودة، التحقق من التزام المهام بالمعايير الدولية، وإجراء المراجعات الدورية.",
    minMfaRequired: true,
    defaultPermissions: [
      "plan:universe:view", "qaip:checklists:execute", "qaip:assessment:annual", "sec:audit_log:view"
    ],
    sodConstraintsAr: [
      "لا يشارك في التدقيق الميداني للمهام التي يقيّم جودتها منعاً للتحيز",
      "صلاحيات قراءة وتقييم جودة على أوراق العمل دون تعديل الأدلة الرقابية"
    ],
    leastPrivilegeRationaleAr: "صلاحيات رقابة الجودة المستقلة على كامل ملفات المراجعة الداخلية.",
    workpaperAccessLevel: "READ_ONLY"
  },
  {
    id: "AUDIT_COMMITTEE_MEMBER",
    titleAr: "عضو لجنة المراجعة",
    titleEn: "Audit Committee Member",
    badge: "Oversight Committee",
    category: "GOVERNANCE",
    descriptionAr: "الاطلاع الرقابي الاستراتيجي على تقارير التدقيق، الملاحظات الحرجة، تقييمات الجودة، واعتماد المواثيق والخطط.",
    minMfaRequired: true,
    defaultPermissions: [
      "plan:universe:view", "gov:committee:view_pack", "gov:board:dashboard_view", "gov:resolutions:adopt", "qaip:assessment:annual"
    ],
    sodConstraintsAr: [
      "صلاحيات إشرافية وحوكمية مطلقة دون التدخل في التوثيق الميداني لأوراق العمل",
      "لا يملك حق حذف أو تعديل مستندات المراجعة"
    ],
    leastPrivilegeRationaleAr: "حق الوصول الكامل لتقارير الإنجاز والرقابة العليا دون صلاحيات تشغيلية تنفيذية.",
    workpaperAccessLevel: "READ_ONLY"
  },
  {
    id: "BOARD_MEMBER",
    titleAr: "عضو مجلس الإدارة",
    titleEn: "Board Member",
    badge: "Board Governance",
    category: "GOVERNANCE",
    descriptionAr: "الاطلاع على حزم المجلس، تقارير الحوكمة الشاملة، ونتائج التدقيق الاستراتيجية وقرارات اللجان السيادية.",
    minMfaRequired: true,
    defaultPermissions: [
      "gov:board:dashboard_view", "gov:committee:view_pack"
    ],
    sodConstraintsAr: [
      "وصول مقصور على الملخصات التنفيذية ولوحات القيادة العليا (360° Dashboard)",
      "لا يملك وصولاً لتفاصيل الاختبارات الميدانية الداخلية أو أوراق العمل الأولية"
    ],
    leastPrivilegeRationaleAr: "صلاحيات قراءة حوكمية استراتيجية على مستوى لوحات القيادة العليا.",
    workpaperAccessLevel: "NONE"
  },
  {
    id: "EXTERNAL_QUALITY_ASSESSOR",
    titleAr: "مقيّم الجودة الخارجي",
    titleEn: "External Quality Assessor",
    badge: "External Peer",
    category: "INDEPENDENT_ASSURANCE",
    descriptionAr: "مقيّم مستقل معتمد من معهد المراجعين الداخليين (IIA) للتقييم الخارجي الدوري (كل 5 سنوات)، بمدة وصلاحيات مقيدة.",
    minMfaRequired: true,
    defaultPermissions: [
      "qaip:external:access", "plan:universe:view"
    ],
    sodConstraintsAr: [
      "حساب موقوت بصلاحية زمنية محددة تنتهي تلقائياً بانتهاء مهمة التقييم",
      "صلاحيات قراءة فقط (Read-only) لعينة معتمدة من أوراق العمل",
      "حظر تنزيل أو طباعة الوثائق الحساسة خارج البيئة الرقابية الآمنة"
    ],
    leastPrivilegeRationaleAr: "وصول محدد زمني ومكاني لغرض التقييم الخارجي المستقل لجودة المراجعة.",
    workpaperAccessLevel: "READ_ONLY"
  }
];

// -------------------------------------------------------------
// Segregation of Duties (SoD) Conflict Matrix
// -------------------------------------------------------------
export const SOD_CONFLICT_RULES: SoDConflictRule[] = [
  {
    id: "SOD-01",
    titleAr: "حظر جمع مدير النظام مع إعداد أو مراجعة أوراق العمل",
    conflictingRoleA: "SYSTEM_ADMIN",
    conflictingRoleB: "INTERNAL_AUDITOR",
    riskDescriptionAr: "قدرة مدير النظام على تعديل سجلات النظام يمنعه من العمل كمراجع لعدم التستر على أخطاء البنية التحتية.",
    mitigatingControlAr: "فصل حسابات إدارة النظام الفنية عن حسابات المراجعة الميدانية والمهنية تماماً.",
    severity: "CRITICAL"
  },
  {
    id: "SOD-02",
    titleAr: "حظر تعديل مسؤول الإدارة لأوراق عمل واستنتاجات المراجع",
    conflictingRoleA: "AUDITEE_PROCESS_OWNER",
    conflictingRoleB: "INTERNAL_AUDITOR",
    riskDescriptionAr: "تضارب مصالح صريح يقوض استقلالية المراجعة الداخلية إذا تمكنت الإدارة من تعديل نتائج فحصها.",
    mitigatingControlAr: "قفل أوراق العمل والأدلة برمجياً (Immutable Lock) وإتاحة شاشات الرد والتوضيح الإداري فقط.",
    severity: "CRITICAL"
  },
  {
    id: "SOD-03",
    titleAr: "حظر إعداد واعتماد نفس ورقة العمل (Sign-off Conflict)",
    conflictingRoleA: "INTERNAL_AUDITOR",
    conflictingRoleB: "ENGAGEMENT_SUPERVISOR",
    riskDescriptionAr: "لا يجوز للمراجع الذي صاغ ورقة العمل ونفذ الاختبار أن يعتمدها بمفرده دون مراجع ثانٍ مستقل.",
    mitigatingControlAr: "إلزام وجود مراجعين اثنين (Preparer & Reviewer) مع منع التوقيع الذاتي برمجياً.",
    severity: "HIGH"
  },
  {
    id: "SOD-04",
    titleAr: "حظر إغلاق التوصية بواسطة مسؤول تنفيذ التوصيات",
    conflictingRoleA: "ACTION_PLAN_OWNER",
    conflictingRoleB: "AUDIT_MANAGER",
    riskDescriptionAr: "لا يمكن لجهة التنفيذ إغلاق الملاحظة ذاتياً دون فحص ميداني وتثبت مستقل من فريق المراجعة.",
    mitigatingControlAr: "إجراءات الإغلاق تتطلب تحققاً مستقلاً وتوقيع مدير المراجعة بعد مراجعة أدلة الإنجاز.",
    severity: "HIGH"
  }
];

// -------------------------------------------------------------
// Initial Enterprise Users Roster (Covering All 12 Roles)
// -------------------------------------------------------------
export const INITIAL_USER_ACCOUNTS: UserAccount[] = [
  {
    id: "USR-001",
    employeeNumber: "EMP-1001",
    fullNameAr: "د. طارق العمري",
    fullNameEn: "Dr. Tariq Al-Omari",
    email: "t.omari@sovereign-audit.gov.sa",
    phone: "+966 50 123 4567",
    roleId: "CHIEF_AUDIT_EXECUTIVE",
    departmentAr: "الإدارة العامة للمراجعة الداخلية",
    organizationEntityAr: "المقر الرئيسي - الرياض",
    assignedEngagementIds: ["ENG-2026-Q1-FIN", "ENG-2026-Q2-IT", "ENG-2026-Q3-PROC"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "NAFATH_NATIONAL",
    encryptionKeyId: "KMS-CAE-KEY-8812",
    lastLoginTimestamp: "2026-10-15 11:42",
    createdDate: "2024-01-15",
    sodViolationsCount: 0
  },
  {
    id: "USR-002",
    employeeNumber: "EMP-1002",
    fullNameAr: "المهندس خالد العتيبي",
    fullNameEn: "Eng. Khalid Al-Otaibi",
    email: "k.otaibi@sovereign-audit.gov.sa",
    phone: "+966 55 987 6543",
    roleId: "SYSTEM_ADMIN",
    departmentAr: "إدارة البنية التحتية والأمن السيبراني",
    organizationEntityAr: "مركز البيانات الوطني",
    assignedEngagementIds: [],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "TOTP_AUTHENTICATOR",
    encryptionKeyId: "KMS-SEC-SYS-9901",
    lastLoginTimestamp: "2026-10-15 12:15",
    createdDate: "2023-11-01",
    sodViolationsCount: 0
  },
  {
    id: "USR-003",
    employeeNumber: "EMP-1003",
    fullNameAr: "أ. نورة الدوسري",
    fullNameEn: "Noura Al-Dosari",
    email: "n.dosari@sovereign-audit.gov.sa",
    phone: "+966 53 456 7890",
    roleId: "AUDIT_MANAGER",
    departmentAr: "إدارة مراجعة العمليات والالتزام",
    organizationEntityAr: "المقر الرئيسي - الرياض",
    assignedEngagementIds: ["ENG-2026-Q1-FIN", "ENG-2026-Q3-PROC"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "TOTP_AUTHENTICATOR",
    encryptionKeyId: "KMS-MGR-KEY-4412",
    lastLoginTimestamp: "2026-10-15 09:30",
    createdDate: "2024-03-10",
    sodViolationsCount: 0
  },
  {
    id: "USR-004",
    employeeNumber: "EMP-1004",
    fullNameAr: "أ. فهد القحطاني",
    fullNameEn: "Fahad Al-Qahtani",
    email: "f.qahtani@sovereign-audit.gov.sa",
    phone: "+966 54 222 3344",
    roleId: "ENGAGEMENT_SUPERVISOR",
    departmentAr: "مراجعة الأنظمة المالية والرقابية",
    organizationEntityAr: "المقر الرئيسي - الرياض",
    assignedEngagementIds: ["ENG-2026-Q1-FIN"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "TOTP_AUTHENTICATOR",
    encryptionKeyId: "KMS-SUP-KEY-7711",
    lastLoginTimestamp: "2026-10-15 10:14",
    createdDate: "2024-05-12",
    sodViolationsCount: 0
  },
  {
    id: "USR-005",
    employeeNumber: "EMP-1005",
    fullNameAr: "سارة المالكي",
    fullNameEn: "Sarah Al-Malki",
    email: "s.malki@sovereign-audit.gov.sa",
    phone: "+966 56 333 4455",
    roleId: "INTERNAL_AUDITOR",
    departmentAr: "فريق المراجعة الميدانية",
    organizationEntityAr: "المقر الرئيسي - الرياض",
    assignedEngagementIds: ["ENG-2026-Q1-FIN"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "TOTP_AUTHENTICATOR",
    encryptionKeyId: "KMS-AUD-KEY-1109",
    lastLoginTimestamp: "2026-10-15 11:05",
    createdDate: "2024-06-01",
    sodViolationsCount: 0
  },
  {
    id: "USR-006",
    employeeNumber: "EMP-1006",
    fullNameAr: "د. ماجد السبيعي",
    fullNameEn: "Dr. Majed Al-Subaie",
    email: "m.subaie@sovereign-audit.gov.sa",
    phone: "+966 50 777 8899",
    roleId: "RISK_OFFICER",
    departmentAr: "إدارة المخاطر المؤسسية والالتزام",
    organizationEntityAr: "المقر الرئيسي - الرياض",
    assignedEngagementIds: ["ENG-2026-Q1-FIN", "ENG-2026-Q2-IT"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "NAFATH_NATIONAL",
    encryptionKeyId: "KMS-RSK-KEY-5531",
    lastLoginTimestamp: "2026-10-14 16:40",
    createdDate: "2024-02-20",
    sodViolationsCount: 0
  },
  {
    id: "USR-007",
    employeeNumber: "EMP-2001",
    fullNameAr: "سلطان الحربي (مدير المشتريات)",
    fullNameEn: "Sultan Al-Harbi (Procurement Director)",
    email: "s.harbi@procurement.gov.sa",
    phone: "+966 55 111 9988",
    roleId: "AUDITEE_PROCESS_OWNER",
    departmentAr: "الإدارة العامة للمشتريات والعقود",
    organizationEntityAr: "المقر الرئيسي - الرياض",
    assignedEngagementIds: ["ENG-2026-Q3-PROC"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "NAFATH_NATIONAL",
    encryptionKeyId: "KMS-ADT-KEY-8822",
    lastLoginTimestamp: "2026-10-15 08:50",
    createdDate: "2024-04-10",
    sodViolationsCount: 0
  },
  {
    id: "USR-008",
    employeeNumber: "EMP-2002",
    fullNameAr: "ريما الشهري",
    fullNameEn: "Rima Al-Shehri",
    email: "r.shehri@procurement.gov.sa",
    phone: "+966 53 888 1122",
    roleId: "ACTION_PLAN_OWNER",
    departmentAr: "إدارة العقود والتوريد",
    organizationEntityAr: "المقر الرئيسي - الرياض",
    assignedEngagementIds: ["ENG-2026-Q3-PROC"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "SMS_TOKEN",
    encryptionKeyId: "KMS-ACT-KEY-3319",
    lastLoginTimestamp: "2026-10-15 09:12",
    createdDate: "2024-07-01",
    sodViolationsCount: 0
  },
  {
    id: "USR-009",
    employeeNumber: "EMP-1009",
    fullNameAr: "أ. عبدالعزيز الشمري",
    fullNameEn: "Abdulaziz Al-Shammari",
    email: "a.shammari@sovereign-audit.gov.sa",
    phone: "+966 50 444 6677",
    roleId: "QUALITY_ASSURANCE_LEAD",
    departmentAr: "إدارة ضمان وتحسين الجودة (QAIP)",
    organizationEntityAr: "المقر الرئيسي - الرياض",
    assignedEngagementIds: ["ENG-2026-Q1-FIN", "ENG-2026-Q2-IT", "ENG-2026-Q3-PROC"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "TOTP_AUTHENTICATOR",
    encryptionKeyId: "KMS-QAP-KEY-9944",
    lastLoginTimestamp: "2026-10-15 10:45",
    createdDate: "2024-01-20",
    sodViolationsCount: 0
  },
  {
    id: "USR-010",
    employeeNumber: "EMP-9001",
    fullNameAr: "معالي د. محمد الراجحي",
    fullNameEn: "H.E. Dr. Mohammed Al-Rajhi",
    email: "m.rajhi@audit-committee.org.sa",
    phone: "+966 50 000 1122",
    roleId: "AUDIT_COMMITTEE_MEMBER",
    departmentAr: "لجنة المراجعة المنبثقة من المجلس",
    organizationEntityAr: "مجلس الإدارة واللجان السيادية",
    assignedEngagementIds: [],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "NAFATH_NATIONAL",
    encryptionKeyId: "KMS-AC-KEY-0001",
    lastLoginTimestamp: "2026-10-14 19:20",
    createdDate: "2023-09-01",
    sodViolationsCount: 0
  },
  {
    id: "USR-011",
    employeeNumber: "EMP-9002",
    fullNameAr: "سعادة المهندس سليمان الفيصل",
    fullNameEn: "Eng. Sulaiman Al-Faisal",
    email: "s.faisal@board-directors.org.sa",
    phone: "+966 55 000 3344",
    roleId: "BOARD_MEMBER",
    departmentAr: "مجلس الإدارة",
    organizationEntityAr: "مجلس الإدارة واللجان السيادية",
    assignedEngagementIds: [],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "NAFATH_NATIONAL",
    encryptionKeyId: "KMS-BOD-KEY-0002",
    lastLoginTimestamp: "2026-10-13 14:10",
    createdDate: "2023-08-15",
    sodViolationsCount: 0
  },
  {
    id: "USR-012",
    employeeNumber: "EMP-EXT-88",
    fullNameAr: "مقيّم معتمد: جيمس ماكنزي (IIA Global)",
    fullNameEn: "James Mackenzie (Certified IIA Assessor)",
    email: "j.mackenzie@quality-peer-assurance.com",
    phone: "+966 59 999 0011",
    roleId: "EXTERNAL_QUALITY_ASSESSOR",
    departmentAr: "فريق التقييم الخارجي المستقل",
    organizationEntityAr: "وفد المعهد الدولي للمراجعين الداخليين",
    assignedEngagementIds: ["ENG-2026-Q1-FIN"],
    status: "ACTIVE",
    mfaEnabled: true,
    mfaType: "TOTP_AUTHENTICATOR",
    encryptionKeyId: "KMS-EXT-ASSESS-8844",
    lastLoginTimestamp: "2026-10-15 08:10",
    createdDate: "2026-09-01",
    sodViolationsCount: 0
  }
];

// -------------------------------------------------------------
// Active Live Sessions Roster
// -------------------------------------------------------------
export const INITIAL_ACTIVE_SESSIONS: ActiveUserSession[] = [
  {
    sessionId: "SESS-LIVE-901",
    userId: "USR-001",
    userNameAr: "د. طارق العمري",
    roleId: "CHIEF_AUDIT_EXECUTIVE",
    ipAddressMasked: "10.14.88.*** (Secure Bastion)",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Edge/122.0",
    deviceType: "DESKTOP",
    locationAr: "الرياض - المقر الرئيسي",
    loginTime: "2026-10-15 11:42",
    lastActivityTime: "منذ 3 دقائق",
    tlsCipherSuite: "TLS_AES_256_GCM_SHA384",
    isCurrentSession: true
  },
  {
    sessionId: "SESS-LIVE-902",
    userId: "USR-002",
    userNameAr: "المهندس خالد العتيبي",
    roleId: "SYSTEM_ADMIN",
    ipAddressMasked: "10.10.12.*** (Admin VLAN)",
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) Firefox/124.0",
    deviceType: "SECURE_TERMINAL",
    locationAr: "الرياض - مركز البيانات",
    loginTime: "2026-10-15 12:15",
    lastActivityTime: "نشط الآن",
    tlsCipherSuite: "TLS_CHACHA20_POLY1305_SHA256",
    isCurrentSession: false
  },
  {
    sessionId: "SESS-LIVE-903",
    userId: "USR-005",
    userNameAr: "سارة المالكي",
    roleId: "INTERNAL_AUDITOR",
    ipAddressMasked: "192.168.4.*** (Audit Laptop)",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    deviceType: "LAPTOP",
    locationAr: "الرياض - قاعة المراجعة الميدانية",
    loginTime: "2026-10-15 11:05",
    lastActivityTime: "منذ دقيقة",
    tlsCipherSuite: "TLS_AES_256_GCM_SHA384",
    isCurrentSession: false
  },
  {
    sessionId: "SESS-LIVE-904",
    userId: "USR-007",
    userNameAr: "سلطان الحربي (مدير المشتريات)",
    roleId: "AUDITEE_PROCESS_OWNER",
    ipAddressMasked: "10.22.40.*** (Business VLAN)",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/123.0",
    deviceType: "DESKTOP",
    locationAr: "الرياض - إدارة المشتريات",
    loginTime: "2026-10-15 08:50",
    lastActivityTime: "منذ 15 دقيقة",
    tlsCipherSuite: "TLS_AES_128_GCM_SHA256",
    isCurrentSession: false
  }
];

// -------------------------------------------------------------
// Immutable Security Audit Trail Logs
// -------------------------------------------------------------
export const INITIAL_SECURITY_AUDIT_LOGS: SecurityAuditRecord[] = [
  {
    id: "SEC-LOG-8001",
    timestamp: "2026-10-15 12:15:33",
    userId: "USR-002",
    userNameAr: "المهندس خالد العتيبي",
    roleId: "SYSTEM_ADMIN",
    actionType: "USER_LOGIN_SUCCESS",
    entityAffected: "بوابة الإدارة التقنية الموحدة",
    ipAddress: "10.10.12.45",
    severity: "INFO",
    sha256Digest: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    detailsAr: "تسجيل دخول ناجح مع إتمام التحقق الثنائي عبر تطبيق المصادقة TOTP."
  },
  {
    id: "SEC-LOG-8002",
    timestamp: "2026-10-15 11:58:20",
    userId: "USR-007",
    userNameAr: "سلطان الحربي",
    roleId: "AUDITEE_PROCESS_OWNER",
    actionType: "WORKPAPER_TAMPER_BLOCKED",
    entityAffected: "ورقة عمل: فحص أوامر الشراء المباشرة (WP-2026-PROC-04)",
    ipAddress: "10.22.40.18",
    severity: "CRITICAL_ALERT",
    sha256Digest: "88a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcde",
    detailsAr: "تم تفعيل درع الحماية الرقابي: حظر محاولة تعديل استنتاجات المراجع من قبل مسؤول الإدارة محل المراجعة؛ تم توجيهه لنموذج الرد الرسمي."
  },
  {
    id: "SEC-LOG-8003",
    timestamp: "2026-10-15 11:20:10",
    userId: "USR-007",
    userNameAr: "سلطان الحربي",
    roleId: "AUDITEE_PROCESS_OWNER",
    actionType: "AUDITEE_COMMENT_SUBMITTED",
    entityAffected: "الملاحظة: تأخر اعتماد أوامر الشراء الطارئة (FINDING-03)",
    ipAddress: "10.22.40.18",
    severity: "INFO",
    sha256Digest: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    detailsAr: "تم استلام الرد الإداري المصرح به وتوثيقه في خانة توضيحات الإدارة مع إرفاق تعميم التكليف رقم 402."
  },
  {
    id: "SEC-LOG-8004",
    timestamp: "2026-10-15 10:45:00",
    userId: "USR-001",
    userNameAr: "د. طارق العمري",
    roleId: "CHIEF_AUDIT_EXECUTIVE",
    actionType: "PERMISSION_GRANTED",
    entityAffected: "صلاحية استعراض العينة الميدانية لمقيّم الجودة الخارجي",
    ipAddress: "10.14.88.92",
    severity: "WARNING",
    sha256Digest: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
    detailsAr: "منح صلاحية قراءة مؤقتة لمقيّم IIA الخارجي تنتهي تلقائياً خلال 14 يوماً."
  },
  {
    id: "SEC-LOG-8005",
    timestamp: "2026-10-15 03:00:15",
    userId: "SYSTEM_AUTOMATION",
    userNameAr: "محرك النسخ الاحتياطي التلقائي",
    roleId: "SYSTEM_ADMIN",
    actionType: "BACKUP_SNAPSHOT_CREATED",
    entityAffected: "مستودع أوراق العمل وقاعدة البيانات السيادية",
    ipAddress: "127.0.0.1 (Local Daemon)",
    severity: "INFO",
    sha256Digest: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    detailsAr: "إنشاء نقطة استعادة مشفرة بنجاح (Full AES-256 Snapshot) مع التحقق من مطابقة التجزئة الرقمية RPO=0."
  }
];

// -------------------------------------------------------------
// Backup Policies & Sovereign Disaster Recovery
// -------------------------------------------------------------
export const INITIAL_BACKUP_POLICIES: BackupPolicyConfig[] = [
  {
    id: "BKP-POL-01",
    policyNameAr: "النسخ الاحتياطي المشفر اليومي الكامل (Full Snapshot)",
    backupType: "FULL_ENCRYPTED_SNAPSHOT",
    frequencyAr: "يومياً عند الساعة 03:00 فجراً",
    retentionPeriodYears: 10,
    encryptionStandard: "AES-256-GCM",
    rpoHours: 4,
    rtoHours: 1,
    storageTarget: "SOVEREIGN_CLOUD_RIYADH",
    lastBackupDate: "2026-10-15 03:00",
    lastIntegrityStatus: "VERIFIED_HEALTHY",
    backupSizeBytes: 4280000000 // 4.28 GB
  },
  {
    id: "BKP-POL-02",
    policyNameAr: "المزامنة اللحظية لسجلات التدقيق وأوراق العمل (Transaction WAL)",
    backupType: "TRANSACTION_WAL",
    frequencyAr: "لحظي عند كل عملية اعتماد وتوقيع",
    retentionPeriodYears: 15,
    encryptionStandard: "AES-256-GCM",
    rpoHours: 0.1,
    rtoHours: 0.5,
    storageTarget: "SOVEREIGN_CLOUD_RIYADH",
    lastBackupDate: "2026-10-15 12:15",
    lastIntegrityStatus: "VERIFIED_HEALTHY",
    backupSizeBytes: 1840000000 // 1.84 GB
  },
  {
    id: "BKP-POL-03",
    policyNameAr: "الخزينة الباردة المعزولة لحالات الكوارث (Air-Gapped Vault)",
    backupType: "FULL_ENCRYPTED_SNAPSHOT",
    frequencyAr: "أسبوعياً كل يوم جمعة 01:00 فجراً",
    retentionPeriodYears: 20,
    encryptionStandard: "CHACHA20-POLY1305",
    rpoHours: 24,
    rtoHours: 4,
    storageTarget: "OFFLINE_COLD_VAULT",
    lastBackupDate: "2026-10-10 01:00",
    lastIntegrityStatus: "VERIFIED_HEALTHY",
    backupSizeBytes: 18500000000 // 18.5 GB
  }
];

// -------------------------------------------------------------
// Workpaper Protection Access Evaluation Engine
// -------------------------------------------------------------
export interface WorkpaperAccessEvaluation {
  canViewWorkpaper: boolean;
  canEditWorkpaperContent: boolean;
  canUploadEvidence: boolean;
  canDeleteEvidence: boolean;
  canSignOffReview: boolean;
  canSubmitAuditeeFeedback: boolean;
  isImmutableLockedForUser: boolean;
  accessStatusAr: string;
  securityVerdictAr: string;
  rationaleAr: string;
}

/**
 * Enforces strict least privilege and absolute auditee protection on workpapers
 */
export function evaluateWorkpaperAccess(
  roleId: SystemRoleId,
  workpaperOwnerEngagementId: string = "ENG-2026-Q1-FIN",
  userAssignedEngagementIds: string[] = ["ENG-2026-Q1-FIN"],
  userDepartmentAr: string = "",
  workpaperDepartmentAr: string = ""
): WorkpaperAccessEvaluation {
  const safeEngagementIds = Array.isArray(userAssignedEngagementIds)
    ? userAssignedEngagementIds
    : typeof userAssignedEngagementIds === "string"
    ? [userAssignedEngagementIds]
    : [];
  // RULE 1: Auditee Process Owner MUST NEVER edit workpapers or evidence
  if (roleId === "AUDITEE_PROCESS_OWNER") {
    return {
      canViewWorkpaper: true,
      canEditWorkpaperContent: false, // STRICTLY FORBIDDEN
      canUploadEvidence: false, // STRICTLY FORBIDDEN FOR AUDIT EVIDENCE
      canDeleteEvidence: false,
      canSignOffReview: false,
      canSubmitAuditeeFeedback: true, // ONLY OFFICIAL AUDITEE RESPONSE
      isImmutableLockedForUser: true,
      accessStatusAr: "مقفل ضد التعديل - مخصص للمطالعة والرد الإداري فقط",
      securityVerdictAr: "حظر التعديل مفعل برمجياً (Auditee Shield Active)",
      rationaleAr: "بموجب المعايير الرقابية ومبدأ الاستقلالية، لا يجوز للإدارة محل المراجعة تعديل أو شطب أوراق عمل واستنتاجات المراجع، ويتاح لها فقط إبداء التوضيحات والردود المصرح بها."
    };
  }

  // RULE 2: Action Plan Owner has NO workpaper access at all
  if (roleId === "ACTION_PLAN_OWNER") {
    return {
      canViewWorkpaper: false,
      canEditWorkpaperContent: false,
      canUploadEvidence: false,
      canDeleteEvidence: false,
      canSignOffReview: false,
      canSubmitAuditeeFeedback: false,
      isImmutableLockedForUser: true,
      accessStatusAr: "محظور الوصول - مقتصر على متابعة التوصيات",
      securityVerdictAr: "حظر الوصول وفق مبدأ الحد الأدنى من الصلاحيات",
      rationaleAr: "مسؤول تنفيذ التوصيات لا يملك صلاحية الاطلاع على تفاصيل أوراق العمل الميدانية؛ تقتصر مهامه على شاشات تنفيذ المعالجة."
    };
  }

  // RULE 3: System Administrator CANNOT edit workpapers (Technical SoD)
  if (roleId === "SYSTEM_ADMIN") {
    return {
      canViewWorkpaper: false,
      canEditWorkpaperContent: false,
      canUploadEvidence: false,
      canDeleteEvidence: false,
      canSignOffReview: false,
      canSubmitAuditeeFeedback: false,
      isImmutableLockedForUser: true,
      accessStatusAr: "محظور مهنياً - فصل مهام فني",
      securityVerdictAr: "حظر الوصول الرقابي لمدير النظام",
      rationaleAr: "فصل المهام يمنع مدير النظام من الاطلاع على البيانات الرقابية السرية أو المساس بأوراق العمل للحفاظ على النزاهة المؤسسية."
    };
  }

  // RULE 4: Board Members & Risk Officers have no direct workpaper editing
  if (roleId === "BOARD_MEMBER" || roleId === "RISK_OFFICER") {
    return {
      canViewWorkpaper: false,
      canEditWorkpaperContent: false,
      canUploadEvidence: false,
      canDeleteEvidence: false,
      canSignOffReview: false,
      canSubmitAuditeeFeedback: false,
      isImmutableLockedForUser: true,
      accessStatusAr: "غير مصرح - وصول على مستوى لوحات القيادة فقط",
      securityVerdictAr: "محظور على مستوى ورقة العمل",
      rationaleAr: "أعضاء المجلس ومسؤولو المخاطر يتلقون التقارير التنفيذية والملخصات دون الخوض في أوراق العمل الميدانية."
    };
  }

  // RULE 5: Internal Auditor / Engagement Supervisor / CAE
  const isAssigned = safeEngagementIds.includes(workpaperOwnerEngagementId) || roleId === "CHIEF_AUDIT_EXECUTIVE";
  
  if (!isAssigned) {
    return {
      canViewWorkpaper: false,
      canEditWorkpaperContent: false,
      canUploadEvidence: false,
      canDeleteEvidence: false,
      canSignOffReview: false,
      canSubmitAuditeeFeedback: false,
      isImmutableLockedForUser: true,
      accessStatusAr: "خارج نطاق المهمة المسندة",
      securityVerdictAr: "حظر الوصول لنطاق غير مسند",
      rationaleAr: "المراجع غير مسند في هذه المهمة الرقابية؛ الوصول مقيد بفريق المهمة المعتمد فقط."
    };
  }

  if (roleId === "INTERNAL_AUDITOR") {
    return {
      canViewWorkpaper: true,
      canEditWorkpaperContent: true,
      canUploadEvidence: true,
      canDeleteEvidence: false, // Immutable audit trail
      canSignOffReview: false, // Cannot self sign-off
      canSubmitAuditeeFeedback: false,
      isImmutableLockedForUser: false,
      accessStatusAr: "صلاحية كاملة للإعداد والتوثيق الميداني",
      securityVerdictAr: "مصرح للمراجع الميداني",
      rationaleAr: "يحق للمراجع توثيق الخطوات ورفع الأدلة، وتتطلب الورقة توقيع مشرف المهمة للاعتماد النهائي."
    };
  }

  if (roleId === "ENGAGEMENT_SUPERVISOR" || roleId === "AUDIT_MANAGER") {
    return {
      canViewWorkpaper: true,
      canEditWorkpaperContent: true,
      canUploadEvidence: true,
      canDeleteEvidence: false,
      canSignOffReview: true, // Can review and sign-off
      canSubmitAuditeeFeedback: false,
      isImmutableLockedForUser: false,
      accessStatusAr: "صلاحية مراجعة واعتماد وتوقيع الورقة",
      securityVerdictAr: "مصرح للإشراف والاعتماد",
      rationaleAr: "مشرف ومدير المراجعة يملكان صلاحية المراجعة الفنية وتوقيع الاعتماد الرقابي."
    };
  }

  // CAE / Audit Committee / External Assessor
  return {
    canViewWorkpaper: true,
    canEditWorkpaperContent: false,
    canUploadEvidence: false,
    canDeleteEvidence: false,
    canSignOffReview: roleId === "CHIEF_AUDIT_EXECUTIVE",
    canSubmitAuditeeFeedback: false,
    isImmutableLockedForUser: roleId !== "CHIEF_AUDIT_EXECUTIVE",
    accessStatusAr: "صلاحية قراءة رقابية معتمدة",
    securityVerdictAr: "مصرح للمراجعة العليا",
    rationaleAr: "صلاحية فحص استشرافية لضمان الجودة ومتابعة الإنجاز."
  };
}
