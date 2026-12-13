import {
  IndependenceThreat,
  ScopeLimitationIncident,
  ConflictOfInterestDeclaration,
  AuditCommitteeMeeting,
  GovernanceResponsibilityRow,
  RbacPermissionGranularity,
} from "./smart-audit-types";

// ==========================================
// 1. INDEPENDENCE THREATS & SAFEGUARDS REGISTER
// سجل التهديدات المحتملة للاستقلالية والموضوعية وإجراءات الحماية المطبقة
// ==========================================
export const INITIAL_INDEPENDENCE_THREATS: IndependenceThreat[] = [
  {
    id: "thr-01",
    threatCode: "THR-SELF-REV-01",
    category: "SELF_REVIEW",
    categoryAr: "تهديد المراجعة الذاتية (Self-Review)",
    description: "انضم المراجع (س. م) للفريق حديثاً وكان يعمل رئيساً لقسم الحسابات الدائنة حتى قبل 7 أشهر، والمهمة تتضمن فحص دورة سداد الموردين.",
    affectedAuditor: "أ. سامي المنصور (مراجع مالي)",
    impactedEngagement: "مهمة تدقيق دورة المشتريات والحسابات الدائنة (AUD-ENG-2026-01)",
    severity: "High",
    safeguardApplied: "تطبيق فترة تبريد إلزامية (12 شهراً) واستبعاد المراجع تماماً من تدقيق الحسابات الدائنة، وإسناد المهمة لمراجع آخر مستقل.",
    status: "Mitigated",
    reportedToAuditCommittee: true,
    dateReported: "2026-01-15",
  },
  {
    id: "thr-02",
    threatCode: "THR-FAMIL-02",
    category: "FAMILIARITY",
    categoryAr: "تهديد الألفة والقرابة (Familiarity)",
    description: "وجود صلة قرابة من الدرجة الثانية بين المراجع الأول المكلف ومدير إدارة المستودعات واللوجستيات في الفرع الغربي.",
    affectedAuditor: "أ. طارق الحربي (مراجع أول عمليات)",
    impactedEngagement: "مهمة جرد وتقييم مستودعات المنطقة الغربية (AUD-ENG-2026-03)",
    safeguardApplied: "نقل مسؤولية تدقيق المستودعات الغربية لمراجع آخر، وحظر اطلاع المراجع المذكور على مسودة الملاحظات قبل اعتمادها.",
    severity: "Medium",
    status: "Mitigated",
    reportedToAuditCommittee: true,
    dateReported: "2026-02-01",
  },
  {
    id: "thr-03",
    threatCode: "THR-UNDUE-03",
    category: "UNDUE_INFLUENCE",
    categoryAr: "تهديد الضغط والتأثير غير المبرر (Undue Influence)",
    description: "محاولة من أحد نواب الرئيس التنفيذي للضغط على فريق المراجعة لتأجيل فحص عقود الاستشارات التقنية وتخفيف لهجة الملاحظة الجوهرية.",
    affectedAuditor: "فريق مراجعة تقنية المعلومات بالكامل",
    impactedEngagement: "مراجعة أمن الأنظمة ومشتريات التقنية (AUD-ENG-2026-02)",
    safeguardApplied: "تصعيد فوري ومكتوب من رئيس المراجعة التنفيذي (CAE) إلى رئيس لجنة المراجعة، وتثبيت الملاحظة بأدلتها الرقمية دون أي تعديل.",
    severity: "High",
    status: "Active Restriction",
    reportedToAuditCommittee: true,
    dateReported: "2026-02-18",
  },
  {
    id: "thr-04",
    threatCode: "THR-INTEREST-04",
    category: "SELF_INTEREST",
    categoryAr: "تهديد المصلحة الشخصية والولاء (Self-Interest)",
    description: "عرض تقديم حوافز أو أسهم تفضيلية مرتبطة بنتائج الأرباح على مراجعي الإدارة الداخلية في أحد الشركات التابعة.",
    affectedAuditor: "كافة أعضاء فريق مراجعة الشركات التابعة",
    impactedEngagement: "مراجعة الأداء المالي لمجموعة الشركات التابعة",
    safeguardApplied: "رفض العرض فوراً وفق ميثاق المراجعة، والتأكيد على أن مكافآت المراجعين تُحدد حصرياً من قبل لجنة المراجعة وبمعزل عن الأداء المالي للمدقق عليهم.",
    severity: "High",
    status: "Mitigated",
    reportedToAuditCommittee: true,
    dateReported: "2026-01-28",
  },
];

// ==========================================
// 2. SCOPE & ACCESS LIMITATIONS REGISTER
// سجل القيود على النطاق وصلاحيات الوصول إلى السجلات والأنظمة
// ==========================================
export const INITIAL_SCOPE_LIMITATIONS: ScopeLimitationIncident[] = [
  {
    id: "lim-01",
    incidentCode: "LIM-ACC-001",
    department: "الإدارة العامة لتقنية المعلومات والاتصالات",
    requestedRecords: "سجلات الولوج وصلاحيات المشرف العام (Domain Admin & Superuser Audit Logs)",
    justificationGiven: "ادعاء مدير أمن المعلومات بأن هذه السجلات فائقة السرية ولا يجوز الاطلاع عليها خارج فريق السايبر.",
    auditorSeverity: "Critical",
    reportedBy: "م. فهد القحطاني (CISA - رئيس فريق تدقيق التقنية)",
    reportedDate: "2026-02-10",
    escalatedToAuditCommittee: true,
    resolutionStatus: "Resolved - Access Granted",
    resolutionNotes: "تدخل رئيس لجنة المراجعة واستند للمادة الرابعة من ميثاق المراجعة (حق الوصول غير المقيد)، وتم تفعيل صلاحية قراءة للقوائم المشفرة خلال 24 ساعة.",
  },
  {
    id: "lim-02",
    incidentCode: "LIM-ACC-002",
    department: "إدارة العقود والمشاريع الإنشائية الكبرى",
    requestedRecords: "ملحقات أوامر التغيير والمطالبات المالية الإضافية الخاصة بعقد توسعة المصنع",
    justificationGiven: "المستندات قيد التفاوض السري مع المقاول الرئيسي ولم تُوقع نهائياً بعد.",
    auditorSeverity: "Major",
    reportedBy: "أ. عبد الله الشمري (CAE)",
    reportedDate: "2026-02-22",
    escalatedToAuditCommittee: true,
    resolutionStatus: "Reported in Audit Report",
    resolutionNotes: "تم تثبيت القيد رسمياً كقيد على نطاق الفحص (Scope Limitation) في مسودة تقرير المراجعة المرفوع للجنة، مع التوصية بعدم صرف أي مستخلص حتى اكتمال فحص الأدلة.",
  },
];

// ==========================================
// 3. CONFLICT OF INTEREST DECLARATIONS
// إقرارات تعارض المصالح السنوية والمهمات الخاصة
// ==========================================
export const INITIAL_COI_DECLARATIONS: ConflictOfInterestDeclaration[] = [
  {
    id: "coi-01",
    auditorName: "أ. عبد الله الشمري",
    role: "رئيس المراجعة التنفيذي (CAE)",
    declarationType: "Annual Mandatory",
    declarationDate: "2026-01-05",
    hasConflict: false,
    conflictDetails: "لا توجد أي مصلحة شخصية أو استثمار مالي مباشر في موردي أو عملاء الشركة، ولا توجد صلات قرابة بإدارة المنشأة.",
    priorOperationalRole: "لا يوجد (عمل احترافي متفرغ في المراجعة الداخلية)",
    coolingOffPeriodEnds: "غير منطبق",
    assignedMitigation: "إقرار سنوي نظيف موثق وموقع إلكترونياً معتمد من لجنة المراجعة.",
    status: "Clear - No Conflict",
    signedElectronically: true,
  },
  {
    id: "coi-02",
    auditorName: "أ. سامي المنصور",
    role: "مراجع مالي أول (Senior Financial Auditor)",
    declarationType: "Engagement Specific",
    declarationDate: "2026-01-12",
    hasConflict: true,
    conflictDetails: "سبق العمل كرئيس قسم الحسابات الدائنة حتى مايو 2025.",
    priorOperationalRole: "رئيس قسم الحسابات الدائنة والمدفوعات",
    coolingOffPeriodEnds: "2026-05-31",
    assignedMitigation: "حظر المشاركة في أي مهمة تخص إدارة الحسابات الدائنة حتى انتهاء فترة التبريد (Cooling-off Period) في مايو 2026.",
    status: "Declared & Safeguarded",
    signedElectronically: true,
  },
  {
    id: "coi-03",
    auditorName: "م. فهد القحطاني",
    role: "مراجع نظم ومعلومات (IT & Cyber Auditor)",
    declarationType: "Annual Mandatory",
    declarationDate: "2026-01-08",
    hasConflict: false,
    conflictDetails: "لا توجد أي علاقات عمل أو مصالح شخصية مع مزودي الخدمات السحابية أو بائعي البرمجيات المعتمدين.",
    priorOperationalRole: "لا يوجد",
    coolingOffPeriodEnds: "غير منطبق",
    assignedMitigation: "إقرار سنوي مكتمل وموقع إلكترونياً.",
    status: "Clear - No Conflict",
    signedElectronically: true,
  },
  {
    id: "coi-04",
    auditorName: "أ. نورة العتيبي",
    role: "مراجع تشغيلي (Operational Auditor)",
    declarationType: "Engagement Specific",
    declarationDate: "2026-02-02",
    hasConflict: true,
    conflictDetails: "شقيق المراجعة يعمل مشرف مبيعات في فرع الخرج الخاضع لخطة الفحص في الربع الثاني.",
    priorOperationalRole: "لا يوجد",
    coolingOffPeriodEnds: "مستمر",
    assignedMitigation: "استبعاد المراجعة من فحص قطاع المبيعات في فرع الخرج وتكليف زميل آخر بالمهمة الميدانية.",
    status: "Declared & Safeguarded",
    signedElectronically: true,
  },
];

// ==========================================
// 4. AUDIT COMMITTEE MEETINGS & IN-CAMERA LOG
// توثيق اجتماعات لجنة المراجعة والجلسات المغلقة المستقلة
// ==========================================
export const INITIAL_AUDIT_COMMITTEE_MEETINGS: AuditCommitteeMeeting[] = [
  {
    id: "ac-mtg-01",
    meetingNumber: "اجتماع لجنة المراجعة الدوري رقم (01/2026)",
    date: "2026-01-20",
    location: "قاعة الاجتماعات الرئيسية - المقر الرئيسي بالرياض (وعبر منصة تيمز المشفرة)",
    inCameraSessionHeld: true,
    status: "Concluded & Signed",
    agendaItems: [
      "مراجعة واعتماد التحديثات على ميثاق المراجعة الداخلية وفق معايير IIA 2024",
      "مناقشة واعتماد الخطة السنوية القائمة على المخاطر لعام 2026",
      "جلسة تنفيذية مغلقة (In-Camera Session) مع رئيس المراجعة التنفيذي بدون الإدارة التنفيذية",
      "مراجعة تقرير الاستقلالية وإقرارات تعارض المصالح السنوية",
    ],
    keyDecisions: [
      {
        decisionNumber: "AC-2026-01",
        subject: "اعتماد ميثاق المراجعة الداخلية المحدث",
        approved: true,
        details: "الموافقة بالإجماع على الميثاق المحدث وتضمين متطلبات معيار IIA 6.1 ورفعه للمجلس للمصادقة.",
        mandatoryStandard: "IIA Standard 6.1 & CMA Art 55",
      },
      {
        decisionNumber: "AC-2026-02",
        subject: "اعتماد خطة المراجعة السنوية والموازنة التقديرية",
        approved: true,
        details: "اعتماد خطة تغطية الـ 18 كياناً تشغيلياً بموازنة سنوية قدرها 1.25 مليون ريال وتوفير 4 وظائف متخصصة.",
        mandatoryStandard: "IIA Standard 9.2 & 7.3",
      },
      {
        decisionNumber: "AC-2026-03",
        subject: "محضر الجلسة المغلقة المستقلة (In-Camera Sign-off)",
        approved: true,
        details: "أكد رئيس المراجعة التنفيذي للجنة عدم وجود أي ضغوط أو محاولات للتأثير على استقلالية الإدارة من قبل الرئيس التنفيذي أو أي مسؤول تنفيذي.",
        mandatoryStandard: "IIA Standard 6.2 (Independence Confirmation)",
      },
    ],
    minutesDocumentRef: "DOC-MINUTES-AC-2026-Q1-FINAL.pdf",
  },
  {
    id: "ac-mtg-02",
    meetingNumber: "اجتماع لجنة المراجعة الدوري رقم (02/2026)",
    date: "2026-04-15",
    location: "المقر الرئيسي (مجدول)",
    inCameraSessionHeld: true,
    status: "Scheduled",
    agendaItems: [
      "مناقشة نتائج تقارير الربع الأول وملاحظات دورة المشتريات والمخازن",
      "متابعة موقف معالجة التوصيات المتأخرة وتصعيد الحالات الحرجة",
      "جلسة تنفيذية مغلقة مع رئيس المراجعة التنفيذي",
      "تقييم جاهزية الفحص الخارجي لجودة المراجعة (EQA)",
    ],
    keyDecisions: [],
    minutesDocumentRef: "DOC-MINUTES-AC-2026-Q2-DRAFT.pdf",
  },
];

// ==========================================
// 5. FOUR-TIER GOVERNANCE RESPONSIBILITY MATRIX
// مصفوفة واضحة تفصل ما يخص المجلس واللجنة و CAE والإدارة التنفيذية
// بدون خلط بين الإشراف والملكية والتنفيذ والتأكيد المستقل
// ==========================================
export const FOUR_TIER_GOVERNANCE_MATRIX: GovernanceResponsibilityRow[] = [
  {
    activityCode: "GOV-01",
    domain: "الميثاق والاستقلالية",
    activityName: "اعتماد وتحديث ميثاق المراجعة الداخلية (Charter)",
    boardRole: "المصادقة والاعتماد النهائي (Ultimate Approval)",
    auditCommitteeRole: "المراجعة والتوصية بالاعتماد ومراقبة الالتزام",
    caeRole: "الصياغة والتحديث الدوري والرفع السنوي للجنة",
    executiveManagementRole: "الالتزام بتعليمات الميثاق وتمكين المراجعين",
    prohibitedAction: "يُحظر على الإدارة التنفيذية تعديل الميثاق أو وضع أي قيود على حق الوصول.",
  },
  {
    activityCode: "GOV-02",
    domain: "التخطيط السنوي",
    activityName: "إقرار الخطة السنوية المبنية على المخاطر (Annual Plan)",
    boardRole: "الإحاطة والتأييد الاستراتيجي (Informed & Endorsement)",
    auditCommitteeRole: "الاعتماد الرسمي ومناقشة مدى كفاية التغطية",
    caeRole: "إعداد الخطة استناداً لسجل كون المراجعة وتقييم المخاطر",
    executiveManagementRole: "التشاور وإبداء المرئيات حول أولويات العمليات",
    prohibitedAction: "لا يحق للإدارة التنفيذية فرض أو حذف أي نشاط من خطة المراجعة المعتمدة.",
  },
  {
    activityCode: "GOV-03",
    domain: "الموارد والكفاءات",
    activityName: "تعيين أو إعفاء رئيس المراجعة ومكافآته السنوية",
    boardRole: "المصادقة الرسمية بناءً على توصية لجنة المراجعة",
    auditCommitteeRole: "الاختيار والترشيح والتقييم السنوي المستقل والمكافأة",
    caeRole: "تقديم إفصاحات الاستقلالية وتقارير الأداء السنوي",
    executiveManagementRole: "إبداء مرئيات استشارية إدارية دون حق التعيين أو الإعفاء",
    prohibitedAction: "يُمنع منعاً باتاً أن يتبع CAE وظيفياً للرئيس التنفيذي أو أن يملك سلطة إعفائه.",
  },
  {
    activityCode: "GOV-04",
    domain: "أنظمة الرقابة الداخلية",
    activityName: "تصميم وتنفيذ وتشغيل ضوابط الرقابة الداخلية (Internal Controls)",
    boardRole: "المساءلة العامة عن سلامة أنظمة الرقابة المؤسسية",
    auditCommitteeRole: "الإشراف والتقييم السنوي لفاعلية أنظمة الرقابة",
    caeRole: "الفحص الموضوعي المستقل وتقييم كفاية التصميم والتشغيل",
    executiveManagementRole: "الملكية الحصرية والتصميم والتنفيذ اليومي (Owners)",
    prohibitedAction: "يُحظر على المراجعة الداخلية تصميم أو تشغيل الضوابط اليومية لعدم فقدان الاستقلالية.",
  },
  {
    activityCode: "GOV-05",
    domain: "الملاحظات والتوصيات",
    activityName: "تنفيذ خطط معالجة الملاحظات الرقابية (Remediation Actions)",
    boardRole: "المساءلة عن حماية أصول الشركة ومعالجة المخاطر الحرجة",
    auditCommitteeRole: "متابعة نسب الإنجاز وتصعيد حالات التأخر الجوهرية",
    caeRole: "التحقق الميداني المستقل قبل الإغلاق (Verify & Close)",
    executiveManagementRole: "التنفيذ الفعلي وتوفير الأدلة الإثباتية للمعالجة",
    prohibitedAction: "لا يحق للإدارة التنفيذية إغلاق الملاحظة؛ الإغلاق حق حصري للمراجع بعد التحقق.",
  },
  {
    activityCode: "GOV-06",
    domain: "الاحتيال والتصعيد",
    activityName: "التحقيق في وقائع الاحتيال الجسيم والفساد الإداري",
    boardRole: "اتخاذ الإجراءات النظامية والقانونية وإبلاغ الجهات المختصة",
    auditCommitteeRole: "توجيه التحقيق وتكليف الـ CAE ومتابعة النتائج فوراً",
    caeRole: "إجراء التحقيق وجمع الأدلة الرقمية ورفع التقرير السري للجنة",
    executiveManagementRole: "تجميد الصلاحيات وحماية الأصول دون التدخل في التحقيق",
    prohibitedAction: "يُحظر حفظ أو إخفاء أي شبهة احتيال دون إخطار لجنة المراجعة رسمياً.",
  },
];

// ==========================================
// 6. RBAC PERMISSION GRANULARITY MATRIX
// التمييز الصريح بين: الاطلاع، المراجعة، التعديل، الاعتماد، وإغلاق الملاحظات
// ==========================================
export const RBAC_PERMISSION_GRANULARITY_TABLE: RbacPermissionGranularity[] = [
  {
    permissionType: "VIEW",
    permissionNameAr: "صلاحية الاطلاع (View / Read Only)",
    description: "حق قراءة الوثائق، أوراق العمل المعتمدة، وسجلات الملاحظات دون إمكانية التعديل أو الحذف.",
    caeAllowed: true,
    leadSeniorAllowed: true,
    auditDirectorAllowed: true,
    auditCommitteeAllowed: true,
    executiveAuditeeAllowed: true,
    rationale: "متاحة لكافة الأطراف ذات المصلحة في حدود اختصاصهم الوظيفي لضمان الشفافية.",
  },
  {
    permissionType: "REVIEW",
    permissionNameAr: "صلاحية الفحص والتدقيق (Review / Inspect)",
    description: "فحص الأدلة الثبوتية، تتبع المعاملات في النظام المالي، وإبداء الملاحظات الفنية على مسودات الأوراق.",
    caeAllowed: true,
    leadSeniorAllowed: true,
    auditDirectorAllowed: true,
    auditCommitteeAllowed: false,
    executiveAuditeeAllowed: false,
    rationale: "تنحصر في كادر المراجعة المهني؛ أعضاء لجنة المراجعة لا يقومون بالتدقيق الميداني بأنفسهم.",
  },
  {
    permissionType: "EDIT",
    permissionNameAr: "صلاحية التعديل والتحرير (Edit / Modify)",
    description: "إنشاء وتعديل نصوص أوراق العمل، كتابة مسودة الملاحظات، وتعديل اختبارات العينات.",
    caeAllowed: true,
    leadSeniorAllowed: true,
    auditDirectorAllowed: true,
    auditCommitteeAllowed: false,
    executiveAuditeeAllowed: false,
    rationale: "حق حصري لمعدي أوراق العمل ومسؤولي الفريق الميداني قبل مرحلة الاعتماد.",
  },
  {
    permissionType: "APPROVE",
    permissionNameAr: "صلاحية الاعتماد والتوقيع (Approve / Sign-off)",
    description: "اعتماد أوراق العمل من المشرف، وتوقيع تقارير المهام من الـ CAE، واعتماد الخطة من لجنة المراجعة.",
    caeAllowed: true,
    leadSeniorAllowed: true, // For junior workpapers
    auditDirectorAllowed: true,
    auditCommitteeAllowed: true, // For Charter & Plan
    executiveAuditeeAllowed: false,
    rationale: "محصورة في المستويات الإشرافية العليا لضمان جودة العمل وتوزيع الصلاحيات.",
  },
  {
    permissionType: "CLOSE_FINDING",
    permissionNameAr: "صلاحية إغلاق الملاحظات (Close / Verify Finding)",
    description: "تغيير حالة الملاحظة الرقابية إلى «مغلقة ومحققة» بعد فحص مستندات المعالجة ميدانياً.",
    caeAllowed: true,
    leadSeniorAllowed: true,
    auditDirectorAllowed: true,
    auditCommitteeAllowed: false,
    executiveAuditeeAllowed: false, // STICTLY PROHIBITED
    rationale: "قاعدة ذهبية: الإدارة الخاضعة للمراجعة لا تملك إطلاقاً إغلاق الملاحظة؛ الإغلاق حق حصري للمراجع المستقل.",
  },
];
