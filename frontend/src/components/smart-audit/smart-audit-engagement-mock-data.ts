import {
  EngagementElectronicFile,
  EngagementDocumentRecord,
  EngagementDocumentType,
} from "./smart-audit-types";

// ==========================================
// 1. DEFAULT ENGAGEMENT ELECTRONIC FILES
// ملفات المهام الإلكترونية المستقلة (17 حقلاً لكل ملف)
// ==========================================
export const INITIAL_ENGAGEMENT_FILES: EngagementElectronicFile[] = [
  {
    id: "eng-file-01",
    engagementCode: "ENG-2026-Q1-01", // 1. رقم المهمة
    engagementTitle: "مراجعة دورة التعاقدات والمشتريات التشغيلية والالتزام بمصفوفة الصلاحيات (DOA)", // 2. اسم المهمة
    department: "قطاع سلاسل الإمداد وإدارة العقود والمشتريات", // 3. الإدارة محل المراجعة
    businessProcess: "دورة الشراء حتى الدفع (Procure-to-Pay) وإصدار أوامر الشراء المباشر والترسية", // 4. العملية أو النشاط
    leadAuditor: "أ. عبد الله الشمري (CIA, CFE)", // 5. المراجع المسؤول
    teamMembers: ["أ. أمل الرويلي (مراجع أول)", "م. ياسر العتيبي (أخصائي فحص بيانات ERP)"], // 6. أعضاء الفريق
    supervisor: "د. سلمان الدوسري (رئيس المراجعة التنفيذي CAE)", // 7. المشرف
    scopeDescription: {
      inScope: [
        "كافة أوامر الشراء الصادرة من 1 يناير 2025 وحتى 31 ديسمبر 2025 للمركز الرئيسي وفروع المنطقة الغربية والشرقية.",
        "عقود التوريد المباشر ومطابقة فواتير الموردين مع أوامر الشراء وسندات الاستلام (GRN).",
        "التحقق من تفعيل مصفوفة الصلاحيات المالية (DOA) وسقوف الشراء المباشر.",
        "فحص العلاقات المشتركة وتعارض المصالح مع الموردين المعتمدين.",
      ],
      outOfScope: [
        "عقود التوسعات الرأسمالية الكبرى للمصنع الجديد (خاضعة لمراجعة هندسية خارجية منفصلة).",
        "المشتريات النثرية في الفروع التي تقل قيمتها عن 2,000 ريال (مشمولة في مراجعة العهد).",
      ],
      geographicalBoundaries: "المركز الرئيسي (الرياض)، فرع جدة، فرع الدمام، ومصنع ينبع.",
    }, // 8. نطاق المراجعة
    objectives: [
      "التحقق من كفاية وفاعلية الضوابط الرقابية الوقائية والكاشفة المطبقة في دورة الشراء.",
      "التأكد من التزام المشتريات بمصفوفة الصلاحيات (DOA) واشتراط 3 عروض أسعار للمبالغ فوق 50 ألف ريال.",
      "فحص موثوقية المطابقة الثلاثية الآلية (PO - GRN - Invoice) ومنع الصرف دون استلام فعلي.",
      "الكشف عن أي ممارسات لتجزئة أوامر الشراء للالتفاف على صلاحيات لجنة المناقصات العليا.",
      "تقييم كفاءة إدارة العلاقات مع الموردين ومؤشرات النزاهة ومنع تعارض المصالح.",
    ], // 9. الأهداف
    periodUnderReview: {
      startDate: "2025-01-01",
      endDate: "2025-12-31",
      fiscalYear: "السنة المالية 2025",
    }, // 10. الفترة محل الفحص
    keyRisks: [
      {
        riskCode: "RSK-FRD-005",
        title: "التواطؤ في المشتريات وتجزئة أوامر الشراء لتفادي صلاحيات لجنة المناقصات",
        category: "احتيال ونزاهة",
        rating: "Critical",
      },
      {
        riskCode: "RSK-OPS-001",
        title: "صرف مبالغ مالية مقابل بضائع أو خدمات لم يتم استلامها أو ترسية بأسعار مرتفعة",
        category: "تشغيلي ومالي",
        rating: "High",
      },
      {
        riskCode: "RSK-CMP-002",
        title: "عدم الامتثال للائحة المشتريات المعتمدة من مجلس الإدارة وسياسة تعارض المصالح",
        category: "امتثال وتنظيمي",
        rating: "High",
      },
    ], // 11. المخاطر الرئيسية
    requiredResources: {
      totalBudgetHours: 240,
      leadHours: 90,
      staffHours: 150,
      softwareTools: ["نظام SAP ERP S/4HANA", "برمجية فحص البيانات ACL / Arbutus", "محرك الذكاء الاصطناعي لكشف الشذوذ"],
      externalSme: "لا يتطلب استعانة خارجية (كادر داخلي مؤهل بالكامل)",
    }, // 12. الموارد المطلوبة
    timeline: {
      plannedKickoffDate: "2026-01-05",
      plannedClosingDate: "2026-02-28",
      draftReportDate: "2026-02-15",
      actualKickoffDate: "2026-01-05",
    }, // 13. تاريخ البدء والانتهاء
    interviewees: [
      {
        name: "أ. ماجد الغامدي",
        role: "المدير المالي التنفيذي (CFO)",
        department: "القطاع المالي",
        meetingDate: "2026-01-07",
        status: "Completed",
      },
      {
        name: "م. بدر العتيبي",
        role: "نائب الرئيس للعمليات وسلاسل الإمداد",
        department: "قطاع سلاسل الإمداد",
        meetingDate: "2026-01-08",
        status: "Completed",
      },
      {
        name: "أ. منصور الدوسري",
        role: "مدير إدارة العقود والمشتريات المحلية",
        department: "إدارة المشتريات",
        meetingDate: "2026-01-10",
        status: "Completed",
      },
      {
        name: "أ. خالد الحربي",
        role: "رئيس قسم الحسابات الدائنة والمدفوعات",
        department: "الإدارة المالية",
        meetingDate: "2026-01-12",
        status: "Completed",
      },
    ], // 14. الجهات التي ستتم مقابلتها
    requiredSystemsAndData: [
      {
        systemName: "SAP ERP S/4HANA - Procurement Module (MM/FI)",
        accessMethod: "صلاحية استعراض وسحب تقارير (Read-Only Display)",
        dataSetDescription: "كافة سجلات أوامر الشراء (PO Table EKKO/EKPO) وسندات الاستلام (GRN MKPF) وفواتير الموردين (RBKP)",
        status: "Provided",
      },
      {
        systemName: "منصة اعتماد الموردين وبوابة العروض الإلكترونية",
        accessMethod: "استخراج ملفات إلكترونية ومحاضر لجان الفتح والترسية",
        dataSetDescription: "سجل عروض الأسعار المغلقة والموردين المستبعدين لعام 2025",
        status: "Provided",
      },
      {
        systemName: "سجل الإفصاح عن تعارض المصالح السنوي للموظفين",
        accessMethod: "تقرير من إدارة الموارد البشرية والامتثال",
        dataSetDescription: "إفصاحات منسوبي المشتريات واللجان عن ملكية المؤسسات والشركات",
        status: "Provided",
      },
    ], // 15. الأنظمة والبيانات المطلوبة
    evaluationCriteria: [
      {
        ruleOrStandard: "المعايير العالمية للمراجعة الداخلية (IIA Standards 2024 - Global IPPF)",
        issuingAuthority: "معهد المدققين الداخليين العالمي (IIA)",
        mandatoryReference: "المجال الثالث: التخطيط للمهمة وإجراء الاختبارات وإعداد التقارير",
      },
      {
        ruleOrStandard: "مصفوفة الصلاحيات والمسؤوليات (DOA) المعتمدة من مجلس الإدارة",
        issuingAuthority: "مجلس إدارة المؤسسة",
        mandatoryReference: "البند 4: حدود صلاحيات الشراء المباشر والتعاقد واعتماد الفواتير",
      },
      {
        ruleOrStandard: "لائحة العقود والمشتريات وسياسة النزاهة ومنع تعارض المصالح",
        issuingAuthority: "لجنة المراجعة والحوكمة",
        mandatoryReference: "المادة 18: شروط المناقصات والمطابقة الثلاثية الإلزامية",
      },
    ], // 16. معايير التقييم
    requiredApprovals: [
      {
        approvalType: "مذكرة التخطيط التفصيلي للمهمة (Audit Planning Memo)",
        approverName: "د. سلمان الدوسري",
        role: "رئيس المراجعة التنفيذي (CAE)",
        status: "Approved",
        timestamp: "2026-01-04 11:30:00",
        signatureHash: "SHA256-CAE-APPRV-9824719-VALID",
      },
      {
        approvalType: "مصفوفة RCM وبرنامج المراجعة التفصيلي",
        approverName: "أ. عبد الله الشمري",
        role: "مراجع أول رئيس الفريق الميداني",
        status: "Approved",
        timestamp: "2026-01-12 16:45:00",
        signatureHash: "SHA256-LEAD-SIGN-4410294-VALID",
      },
    ], // 17. الموافقات اللازمة
    currentPhase: "Detailed Planning",
    completionRate: 45,
  },
  {
    id: "eng-file-02",
    engagementCode: "ENG-2026-Q1-02",
    engagementTitle: "فحص البنية التحتية السحابية وإدارة الهويات والوصول المميز واستجابة الفدية (PAM & Cloud)",
    department: "الإدارة العامة لتقنية المعلومات والتحول الرقمي",
    businessProcess: "إدارة الهويات، حماية الخوادم السحابية، والنسخ الاحتياطي وإدارة الحسابات المميزة",
    leadAuditor: "م. فهد القحطاني (CISA, CISSP)",
    teamMembers: ["م. عمر الناصر (أخصائي تدقيق سحابي)"],
    supervisor: "د. سلمان الدوسري (رئيس المراجعة التنفيذي CAE)",
    scopeDescription: {
      inScope: [
        "بنية خوادم AWS و Microsoft Azure المستضيفة لأنظمة ERP وقواعد بيانات العملاء.",
        "دليل المستخدمين النشطين (Active Directory) ومنصة الحسابات المميزة (PAM).",
        "سياسات النسخ الاحتياطي المعزول واختبار الاستعادة من هجمات الفدية.",
      ],
      outOfScope: ["معدات الشبكات المحلية في الفروع الطرفية التي لا ترتبط بالبنية السحابية."],
      geographicalBoundaries: "المركز الرئيسي والأنظمة السحابية الموزعة.",
    },
    objectives: [
      "التحقق من الامتثال لضوابط الأمن السيبراني الأساسية الصادرة عن الهيئة الوطنية للأمن السيبراني (NCA-ECC).",
      "فحص سلامة إدارة الحسابات المميزة وإلغاء صلاحيات الموظفين المستقيلين فوراً.",
      "التأكد من تفعيل التحقق الثنائي (MFA) وتشفير النسخ الاحتياطية خارج الموقع.",
    ],
    periodUnderReview: {
      startDate: "2025-01-01",
      endDate: "2025-12-31",
      fiscalYear: "السنة المالية 2025",
    },
    keyRisks: [
      {
        riskCode: "RSK-CYB-001",
        title: "هجمات الفدية وتجاوز الصلاحيات المميزة في البنية السحابية",
        category: "تقني وسيبراني",
        rating: "Critical",
      },
    ],
    requiredResources: {
      totalBudgetHours: 220,
      leadHours: 80,
      staffHours: 140,
      softwareTools: ["أداة Nessus Vulnerability Scanner", "سجلات AWS CloudTrail & Azure AD Logs"],
      externalSme: "فريق اختبار اختراق مستقل (Red Teaming)",
    },
    timeline: {
      plannedKickoffDate: "2026-01-15",
      plannedClosingDate: "2026-03-15",
      draftReportDate: "2026-03-01",
      actualKickoffDate: "2026-01-15",
    },
    interviewees: [
      {
        name: "م. خالد السبيعي",
        role: "رئيس أمن المعلومات (CISO)",
        department: "قطاع الأمن السيبراني",
        meetingDate: "2026-01-16",
        status: "Completed",
      },
      {
        name: "م. طارق العريفي",
        role: "مدير البنية التحتية والعمليات السحابية",
        department: "إدارة تقنية المعلومات",
        meetingDate: "2026-01-18",
        status: "Completed",
      },
    ],
    requiredSystemsAndData: [
      {
        systemName: "خوادم AWS / Azure Cloud Console",
        accessMethod: "استعراض سجلات التدقيق (Audit Viewer Access)",
        dataSetDescription: "سجلات التغييرات والوصول خلال 12 شهراً",
        status: "Provided",
      },
    ],
    evaluationCriteria: [
      {
        ruleOrStandard: "ضوابط الأمن السيبراني الأساسية (ECC-1:2018)",
        issuingAuthority: "الهيئة الوطنية للأمن السيبراني NCA",
        mandatoryReference: "محور حوكمة الأمن السيبراني وإدارة الهويات والوصول",
      },
    ],
    requiredApprovals: [
      {
        approvalType: "مذكرة التخطيط للمهمة التقنية",
        approverName: "د. سلمان الدوسري",
        role: "CAE",
        status: "Approved",
        timestamp: "2026-01-14 09:15:00",
        signatureHash: "SHA256-CAE-CYB-7719284-VALID",
      },
    ],
    currentPhase: "Detailed Planning",
    completionRate: 40,
  },
];

// ==========================================
// 2. DOCUMENT GENERATION ENGINE (THE 12 DOCUMENTS)
// محرك التوليد الآلي للمستندات والإجراءات الـ 12 من بيانات المهمة
// ==========================================
export function generateEngagementDocuments(
  file: EngagementElectronicFile
): EngagementDocumentRecord[] {
  const documents: EngagementDocumentRecord[] = [
    // 1. خطاب التكليف (Engagement Letter)
    {
      id: `${file.id}-doc-01`,
      engagementId: file.id,
      docType: "ENGAGEMENT_LETTER",
      docNumber: `AUD-LTR-${file.engagementCode}-01`,
      titleAr: "خطاب التكليف الرسمي بالمهمة الرقابية",
      titleEn: "Internal Audit Engagement Mandate Letter",
      category: "ADMINISTRATIVE",
      autoGenerated: true,
      status: "Signed",
      preparedBy: file.leadAuditor,
      preparedDate: file.timeline.plannedKickoffDate,
      approvedBy: file.supervisor,
      approvalDate: file.timeline.plannedKickoffDate,
      version: "v1.0-FINAL",
      electronicSignature: {
        signerName: file.supervisor,
        role: "رئيس المراجعة التنفيذي CAE",
        signedAt: `${file.timeline.plannedKickoffDate} 10:00:00`,
        hashDigest: "SHA256-MANDATE-OFFICIAL-VALID-882914",
      },
      contentMarkdown: `# خطاب التكليف الرسمي بالمهمة الرقابية
**رقم الوثيقة:** AUD-LTR-${file.engagementCode}-01  
**التاريخ:** ${file.timeline.plannedKickoffDate}  
**بناءً على:** الخطة السنوية للمراجعة الداخلية المعتمدة من لجنة المراجعة وميثاق المراجعة الداخلية.

---

### إلى: ${file.leadAuditor} (رئيس الفريق الميداني)  
### نسخة إلى: رئيس وأعضاء لجنة المراجعة | الرئيس التنفيذي (CEO)  

بموجب الصلاحيات المخولة لإدارة المراجعة الداخلية بموجب ميثاق المراجعة المعتمد من مجلس الإدارة، وبناءً على الخطة السنوية للمراجعة الداخلية لعام ${file.periodUnderReview.fiscalYear}، نكلفكم وفريق العمل المرافق بالبدء الفوري في تنفيذ المهمة الرقابية التالية:

* **اسم المهمة:** ${file.engagementTitle}
* **رقم المهمة:** ${file.engagementCode}
* **الإدارة المعنية:** ${file.department}
* **العملية محل الفحص:** ${file.businessProcess}
* **الفترة محل المراجعة:** من ${file.periodUnderReview.startDate} وحتى ${file.periodUnderReview.endDate}
* **المشرف العام:** ${file.supervisor}

### نطاق الصلاحيات:
يمنح فريق المراجعة بموجب هذا التكليف حق الوصول الكامل وغير المقيد إلى كافة السجلات، الأنظمة المحاسبية، الملفات، الأصول، والعاملين في الإدارة المعنية وفقاً لمعايير معهد المدققين الداخليين (IIA).

**توقيع الاعتماد:**  
${file.supervisor}  
*رئيس المراجعة التنفيذي (Chief Audit Executive)*`,
    },

    // 2. إشعار بدء المراجعة (Audit Announcement Notice)
    {
      id: `${file.id}-doc-02`,
      engagementId: file.id,
      docType: "ANNOUNCEMENT_NOTICE",
      docNumber: `AUD-NOT-${file.engagementCode}-02`,
      titleAr: "إشعار بدء المهمة الميدانية وتحديد موعد الاجتماع الافتتاحي",
      titleEn: "Audit Kickoff & Announcement Notice",
      category: "ADMINISTRATIVE",
      autoGenerated: true,
      status: "Signed",
      preparedBy: file.leadAuditor,
      preparedDate: file.timeline.plannedKickoffDate,
      approvedBy: file.supervisor,
      approvalDate: file.timeline.plannedKickoffDate,
      version: "v1.0-FINAL",
      electronicSignature: {
        signerName: file.leadAuditor,
        role: "المراجع المسؤول",
        signedAt: `${file.timeline.plannedKickoffDate} 11:30:00`,
        hashDigest: "SHA256-KICKOFF-NOTICE-993821",
      },
      contentMarkdown: `# إشعار رسمي ببدء مهمة المراجعة الداخلية
**إلى:** السادة مدراء قطاع ${file.department}  
**من:** إدارة المراجعة الداخلية  
**الموضوع:** بدء تنفيذ مهمة (${file.engagementTitle})  

نود إحاطتكم بأنه تقرر بدء تنفيذ أعمال المراجعة الداخلية للعمليات والأنشطة التابعة لإدارتكم، وفق التفاصيل التالية:

1. **الهدف:** ${file.objectives[0]}
2. **الفترة الخاضعة للمراجعة:** ${file.periodUnderReview.fiscalYear}
3. **فريق المراجعة:** ${file.leadAuditor} بمشاركة ${file.teamMembers.join("، ")}.
4. **الاجتماع الافتتاحي:** مجدول بتاريخ ${file.timeline.plannedKickoffDate} الساعة 10:00 صباحاً بقاعة الاجتماعات الرئيسية.

نرجو التكرم بتوجيه المعنيين لديكم للتعاون وتسهيل مهام الفريق وتوفير البيانات المطلوبة.`,
    },

    // 3. طلب المستندات والبيانات (PBC List)
    {
      id: `${file.id}-doc-03`,
      engagementId: file.id,
      docType: "PBC_REQUEST_LIST",
      docNumber: `AUD-PBC-${file.engagementCode}-03`,
      titleAr: "قائمة طلب البيانات والمستندات المطلوبة من الإدارة (PBC List)",
      titleEn: "Provided By Client (PBC) Information Request",
      category: "PLANNING",
      autoGenerated: true,
      status: "Approved",
      preparedBy: file.leadAuditor,
      preparedDate: file.timeline.plannedKickoffDate,
      version: "v1.1",
      contentMarkdown: `# قائمة البيانات والمستندات المطلوبة (PBC List)
يرجى من إدارة (${file.department}) تزويد فريق المراجعة بالملفات والبيانات التالية في موعد أقصاه 5 أيام عمل:

| # | المستند / البيان المطلوب | النظام المصدر | المالك المسؤول | تاريخ الاستحقاق | الحالة |
|---|---|---|---|---|---|
${file.requiredSystemsAndData
  .map(
    (s, i) =>
      `| ${i + 1} | ${s.dataSetDescription} | ${s.systemName} | مدير العمليات | أسبوع من تاريخ الإشعار | ${s.status} |`
  )
  .join("\n")}
| 4 | مصفوفة الصلاحيات المطبقة فعلياً في النظام | إدارة تقنية المعلومات | مدير ERP | فوري | Provided |
| 5 | محاضر لجان الشراء واعتماد عروض الأسعار | إدارة المشتريات | سكرتير اللجنة | 3 أيام | Provided |`,
    },

    // 4. الاجتماع الافتتاحي ومحضر الاجتماع (Opening Meeting Minutes)
    {
      id: `${file.id}-doc-04`,
      engagementId: file.id,
      docType: "OPENING_MEETING_MINUTES",
      docNumber: `AUD-MIN-${file.engagementCode}-04`,
      titleAr: "جدول أعمال ومحضر الاجتماع الافتتاحي مع الإدارة الخاضعة للمراجعة",
      titleEn: "Opening Meeting Agenda & Signed Minutes",
      category: "ADMINISTRATIVE",
      autoGenerated: true,
      status: "Signed",
      preparedBy: file.leadAuditor,
      preparedDate: file.timeline.plannedKickoffDate,
      approvedBy: file.supervisor,
      approvalDate: file.timeline.plannedKickoffDate,
      version: "v1.0-SIGNED",
      electronicSignature: {
        signerName: file.leadAuditor,
        role: "رئيس فريق المراجعة",
        signedAt: `${file.timeline.plannedKickoffDate} 14:00:00`,
        hashDigest: "SHA256-MINUTES-OPENING-481920",
      },
      contentMarkdown: `# محضر الاجتماع الافتتاحي (Opening Meeting Minutes)
**تاريخ الاجتماع:** ${file.timeline.plannedKickoffDate} | **المكان:** قاعة الاجتماعات الرئيسية  
**الحضور:**  
* فريق المراجعة: ${file.leadAuditor}، ${file.teamMembers.join("، ")}.  
* مسؤولو الإدارة: ${file.interviewees.map((int) => `${int.name} (${int.role})`).join("، ")}.

### محاور الاجتماع:
1. استعراض أهداف ونطاق المراجعة والجدول الزمني المستهدف.
2. التأكيد على المنهجية التعاونية للمراجعة الداخلية كشريك لتحسين القيمة وضبط المخاطر.
3. مناقشة الترتيبات اللوجستية ومنح صلاحيات الأنظمة وقائمة الـ PBC.
4. الاتفاق على آلية التواصل الأسبوعي وتصعيد أي ملاحظات أولية قبل إعداد مسودة التقرير.`,
    },

    // 5. فهم العملية وتوثيقها (Process Understanding & Walkthrough)
    {
      id: `${file.id}-doc-05`,
      engagementId: file.id,
      docType: "PROCESS_WALKTHROUGH",
      docNumber: `AUD-WLK-${file.engagementCode}-05`,
      titleAr: "توثيق فهم العملية ونتائج الفحص التتبعي الميداني (Process Walkthrough)",
      titleEn: "Process Understanding & Walkthrough Narrative",
      category: "PLANNING",
      autoGenerated: true,
      status: "Reviewed",
      preparedBy: file.teamMembers[0] || file.leadAuditor,
      preparedDate: "2026-01-12",
      reviewedBy: file.leadAuditor,
      reviewDate: "2026-01-14",
      version: "v1.0",
      contentMarkdown: `# وثيقة فهم العملية والفحص التتبعي (Walkthrough)
**العملية محل الفحص:** ${file.businessProcess}  
**الإدارة:** ${file.department}  

### ملخص خطوات العملية:
1. **نشوء الاحتياج وطلب الشراء:** ينشئ القسم الطالب طلب الشراء إلكترونياً بنظام ERP.
2. **الاعتماد المبدئي:** يُعتمد الطلب من مدير الإدارة وفق سقف الميزانية التقديرية.
3. **استدراج العروض:** تتولى إدارة المشتريات طلب 3 عروض أسعار للمبالغ فوق 50,000 ريال.
4. **إصدار أمر الشراء (PO):** يُرسل أمر الشراء المعتمد للمورد المختار.
5. **الفحص والاستلام المخزني:** يتولى قسم الفحص إدخال سند الاستلام (GRN) ومطابقة المواصفات.
6. **المطابقة الثلاثية والصرف:** يتولى قسم الحسابات الدائنة المطابقة الآلية بين (PO - GRN - Invoice) قبل صرف الشيك أو التحويل البنكي.

### نتيجة اختبار التتبع (Walkthrough Test):
تم تتبع المعاملة رقم (PO-2025-8841) من البداية وحتى الصرف؛ تبين وجود إمكانية تقنية لتجاوز المطابقة الثلاثية في حال وجود علم استثناء (Override Flag) دون اشتراط موافقة الإدارة العليا.`,
    },

    // 6. خرائط سير العمل (Workflow Flowchart)
    {
      id: `${file.id}-doc-06`,
      engagementId: file.id,
      docType: "WORKFLOW_FLOWCHART",
      docNumber: `AUD-FLW-${file.engagementCode}-06`,
      titleAr: "مخطط تدفق العمليات وتوزيع نقاط الرقابة والفصل بين المهام",
      titleEn: "Process Workflow & Segregation of Duties (SOD) Map",
      category: "PLANNING",
      autoGenerated: true,
      status: "Approved",
      preparedBy: file.leadAuditor,
      preparedDate: "2026-01-15",
      version: "v1.0",
      contentMarkdown: `# مخطط تدفق العملية وتوزيع المسؤوليات (SOD Map)
يوثق هذا المخطط نقاط الانتقال الرقابية بين الإدارات المختلفة لضمان عدم جمع موظف واحد بين صلاحيتين متعارضتين:

\`\`\`
[الإدارة الطالبة] ──── طلب شراء ────> [إدارة المشتريات]
                                          │
                                     عروض الأسعار والترسية
                                          │
                                          ▼
[إدارة المستودعات] <── استلام البضاعة ── [أمر الشراء PO]
        │
 سند الاستلام (GRN)
        │
        ▼
[الإدارة المالية] ─── المطابقة الثلاثية ───> [اعتماد الصرف والتحويل البنكي]
\`\`\`

**نقاط الرقابة الحرجة (Control Gates):**  
* بوابة الرقابة 1: حظر الشراء المباشر لمنع التجزئة (DOA Check).  
* بوابة الرقابة 2: الفحص الفني المستقل للبضاعة قبل توقيع سند الاستلام.  
* بوابة الرقابة 3: حظر صرف الفاتورة دون مطابقة آلية ثلاثية صفرية التفاوت.`,
    },

    // 7. المقابلات والاستبيانات (Interviews & Questionnaires Log)
    {
      id: `${file.id}-doc-07`,
      engagementId: file.id,
      docType: "INTERVIEWS_QUESTIONNAIRES",
      docNumber: `AUD-INT-${file.engagementCode}-07`,
      titleAr: "سجل المقابلات الميدانية واستبيانات الرقابة الداخلية",
      titleEn: "Auditee Interviews & Questionnaires Log",
      category: "PLANNING",
      autoGenerated: true,
      status: "Approved",
      preparedBy: file.leadAuditor,
      preparedDate: "2026-01-18",
      version: "v1.0",
      contentMarkdown: `# سجل المقابلات واستبيانات الفحص الأولي
يوثق هذا السجل نتائج المقابلات التي أجريت مع قيادات وموظفي الإدارة محل المراجعة:

${file.interviewees
  .map(
    (int, idx) => `### المقابلة رقم (${idx + 1}): ${int.name}
* **المنصب والإدارة:** ${int.role} - ${int.department}
* **تاريخ المقابلة:** ${int.meetingDate} | **الحالة:** ${int.status}
* **أبرز الإفادات:** تم استيضاح دورة طلبات الشراء العاجلة، وأفادت الإدارة بوجود ضغوط تشغيلية تؤدي أحياناً إلى طلب استثناءات يدوية لتفادي توقف خطوط العمل.`
  )
  .join("\n\n")}`,
    },

    // 8. المراجعة الأولية للمخاطر (Preliminary Risk Assessment)
    {
      id: `${file.id}-doc-08`,
      engagementId: file.id,
      docType: "PRELIMINARY_RISK_ASSESSMENT",
      docNumber: `AUD-RSK-${file.engagementCode}-08`,
      titleAr: "المراجعة الأولية لمخاطر المهمة وتحديد مناطق التركيز الرقابي",
      titleEn: "Preliminary Risk Assessment & Focus Areas",
      category: "PLANNING",
      autoGenerated: true,
      status: "Reviewed",
      preparedBy: file.leadAuditor,
      preparedDate: "2026-01-20",
      reviewedBy: file.supervisor,
      reviewDate: "2026-01-22",
      version: "v1.0",
      contentMarkdown: `# تقييم المخاطر الأولي للمهمة (Preliminary Risk Matrix)
بناءً على الفحص الأولي وسجل المخاطر المؤسسية، تم تحديد مجالات التركيز الرقابي ذات الأولوية العالية:

| كود الخطر | وصف الخطر المؤسسي | الاحتمالية (1-5) | الأثر (1-5) | درجة الخطر الكامن | درجة الخطر المتبقي | منطقة التركيز |
|---|---|:---:|:---:|:---:|:---:|---|
${file.keyRisks
  .map(
    (k) =>
      `| ${k.riskCode} | ${k.title} | 4 | 5 | 20 (حرج) | 15 (مرتفع) | فحص عينات الشراء المباشر والتحقق من التجزئة |`
  )
  .join("\n")}

**الخلاصة الرقابية:**  
يجب توجيه 60% من جهد الاختبارات الميدانية لفحص عروض الأسعار ومطابقة الفواتير، و 40% لفحص صلاحيات النظام وتعارض المصالح.`,
    },

    // 9. مصفوفة المخاطر والضوابط RCM (Risk and Control Matrix)
    {
      id: `${file.id}-doc-09`,
      engagementId: file.id,
      docType: "RCM_MATRIX",
      docNumber: `AUD-RCM-${file.engagementCode}-09`,
      titleAr: "مصفوفة المخاطر والضوابط المعتمدة للمهمة (RCM Matrix)",
      titleEn: "Risk & Control Matrix (RCM)",
      category: "FIELDWORK_DESIGN",
      autoGenerated: true,
      status: "Approved",
      preparedBy: file.leadAuditor,
      preparedDate: "2026-01-24",
      approvedBy: file.supervisor,
      approvalDate: "2026-01-25",
      version: "v1.0-APPROVED",
      contentMarkdown: `# مصفوفة المخاطر والضوابط (RCM) للمهمة
**اسم المهمة:** ${file.engagementTitle}  
**المرجع:** IIA Standard 2200 - Engagement Planning

| # | الهدف الرقابي | الخطر المحتمل | الضابط الرقابي الحالي | نوع الضابط | تكرار الرقابة | طريقة الاختبار الميداني | حجم العينة |
|---|---|---|---|---|---|---|---|
| 1 | ضمان عدم تجزئة أوامر الشراء | تجزئة الشراء للتهرب من لجنة المناقصات | سياسة اشتراط مناقصة للمبالغ فوق 100 ألف ريال | مانع | شهري | فحص تحليلي لبيانات الموردين خلال 60 يوماً | 60 أمر شراء |
| 2 | ضمان استلام البضائع قبل الصرف | صرف مبالغ عن بضائع وهمية | ضابط المطابقة الثلاثية الآلي (PO-GRN-INV) | مانع آلي | لحظي مستمر | إعادة تنفيذ آلي لـ 45 أمر دفع | 45 معاملة |
| 3 | حماية النزاهة ومنع التواطؤ | ترسية صفقات لموردين ذوي صلة بالموظفين | إفصاح سنوي عن تعارض المصالح وفحص السجلات | كاشف | سنوي | مطابقة أرقام السجلات التجارية مع سجلات HR | حصر شامل 100% |`,
    },

    // 10. خطة الاختبارات ومنهجية العينات (Testing Strategy & Sampling)
    {
      id: `${file.id}-doc-10`,
      engagementId: file.id,
      docType: "TESTING_STRATEGY",
      docNumber: `AUD-SMP-${file.engagementCode}-10`,
      titleAr: "استراتيجية الاختبارات ومنهجية اختيار العينات الإحصائية",
      titleEn: "Audit Testing Strategy & Statistical Sampling Methodology",
      category: "FIELDWORK_DESIGN",
      autoGenerated: true,
      status: "Approved",
      preparedBy: file.leadAuditor,
      preparedDate: "2026-01-26",
      version: "v1.0",
      contentMarkdown: `# استراتيجية الاختبارات الميدانية ومنهجية العينات
تستند منهجية الاختبار إلى معايير معهد المدققين الداخليين (IIA Practice Advisory on Audit Sampling):

### معايير العينات الإحصائية المعتمدة:
* **مستوى الثقة الإحصائية (Confidence Level):** 95%
* **نسبة الانحراف المقبولة (Tolerable Deviation Rate):** 5%
* **نسبة الانحراف المتوقعة (Expected Error Rate):** 1%
* **مجتمع المعاملات الإجمالي:** 850 أمر شراء في السنة المالية 2025.
* **حجم العينة الإحصائية المستهدفة:** **60 معاملة** تغطي كبار الموردين والمعاملات التي تتراوح بين 40,000 إلى 49,999 ريال (حافة سقف الشراء المباشر).

### أساليب الفحص:
1. الفحص المستندي والتحقق من التوقيعات.
2. إعادة التنفيذ الآلي للعمليات في نظام ERP (Re-performance).
3. الفحص الشامل بواسطة الذكاء الاصطناعي (100% Population Anomaly Scan) لكشف السجلات المكررة والموردين ذوي العناوين المتطابقة.`,
    },

    // 11. برنامج المراجعة التفصيلي (Audit Work Program)
    {
      id: `${file.id}-doc-11`,
      engagementId: file.id,
      docType: "AUDIT_WORK_PROGRAM",
      docNumber: `AUD-PRG-${file.engagementCode}-11`,
      titleAr: "برنامج المراجعة الميداني المفصل خطوة بخطوة (Detailed Audit Program)",
      titleEn: "Detailed Audit Work Program",
      category: "FIELDWORK_DESIGN",
      autoGenerated: true,
      status: "Approved",
      preparedBy: file.leadAuditor,
      preparedDate: "2026-01-28",
      approvedBy: file.supervisor,
      approvalDate: "2026-01-30",
      version: "v1.0-APPROVED",
      contentMarkdown: `# برنامج المراجعة التفصيلي (Audit Work Program)
**رقم المهمة:** ${file.engagementCode} | **رئيس الفريق:** ${file.leadAuditor}  

| خطوة الفحص | إجراء الاختبار الميداني | المرجع الرقابي | المراجع المسؤول | ورقة العمل المرتبطة | النتيجة الأولية |
|---|---|---|---|---|---|
| الخطوة 1.1 | سحب تقرير أوامر الشراء الصادرة للموردين وفحص التكرار خلال 30 يوماً | مصفوفة DOA | أ. أمل الرويلي | WP-P2P-02 | وجود تجزئة في 8 معاملات |
| الخطوة 1.2 | فحص المطابقة الثلاثية في نظام ERP واختبار صلاحية التجاوز اليدوي | لائحة المشتريات | أ. عبد الله الشمري | WP-P2P-01 | ثغرة في صلاحية Override |
| الخطوة 1.3 | مطابقة عروض الأسعار الثلاثة المرفقة ومقارنة أسعار السوق العادلة | المادة 18 | م. ياسر العتيبي | WP-P2P-03 | مطابقة مع ملاحظات جودة |
| الخطوة 1.4 | فحص بيانات الحسابات البنكية للموردين ومطابقتها مع السجلات الرسمية | سياسة مكافحة الاحتيال | أ. عبد الله الشمري | WP-P2P-04 | لا توجد حسابات وهمية |`,
    },

    // 12. الجدول الزمني ومحطات المهمة (Engagement Schedule & Milestones)
    {
      id: `${file.id}-doc-12`,
      engagementId: file.id,
      docType: "ENGAGEMENT_SCHEDULE",
      docNumber: `AUD-SCH-${file.engagementCode}-12`,
      titleAr: "الجدول الزمني لمحطات المهمة ومواعيد التسليم (Milestones & Schedule)",
      titleEn: "Engagement Milestones & Delivery Schedule",
      category: "ADMINISTRATIVE",
      autoGenerated: true,
      status: "Approved",
      preparedBy: file.leadAuditor,
      preparedDate: file.timeline.plannedKickoffDate,
      version: "v1.0",
      contentMarkdown: `# الجدول الزمني ومحطات إنجاز المهمة (Milestones)
**الفترة الزمنية للمهمة:** من ${file.timeline.plannedKickoffDate} وحتى ${file.timeline.plannedClosingDate}  
**إجمالي الساعات المخصصة:** ${file.requiredResources.totalBudgetHours} ساعة عمل  

### محطات التسليم الرئيسية (Key Milestones):
1. **المحطة الأولى: التكليف والإشعار والاجتماع الافتتاحي** (5 - 8 يناير 2026) - **مكتملة ✓**
2. **المحطة الثانية: فهم العملية واختبار التتبع وإعداد الـ RCM** (9 - 22 يناير 2026) - **مكتملة ✓**
3. **المحطة الثالثة: الفحص الميداني واختبار العينات وإعداد أوراق العمل** (23 يناير - 12 فبراير 2026) - **قيد التنفيذ (45%)**
4. **المحطة الرابعة: الاجتماع الختامي (Exit Meeting) واستعراض الملاحظات مع الإدارة** (18 فبراير 2026) - مجدولة
5. **المحطة الخامسة: إصدار مسودة التقرير وتلقي خطط المعالجة التنفيذية** (22 فبراير 2026) - مجدولة
6. **المحطة السادسة: اعتماد التقرير النهائي وإرساله للجنة المراجعة والرئيس التنفيذي** (28 فبراير 2026) - مجدولة`,
    },
  ];

  return documents;
}
