// frontend/src/data/interviewTraining/sectorAchievementsAxesBuilder.ts
// مُولّد الإنجازات المهنية المُنظّمة في 5 محاور × إنجازين كاملين لكل محور (10 إنجازات احترافية لكل قطاع)

import type {
  AchievementAxisId,
  AchievementAxisMeta,
  AchievementTemplate,
  GroupedSectorAchievementsAxis,
  SectorAuditGuide,
  SectorFamousRiskItem,
  SectorFamousRisksCatalog,
  SubSectorProfile,
} from "./types";

export const ACHIEVEMENT_AXES: AchievementAxisMeta[] = [
  {
    id: "revenue_financial",
    number: 1,
    title: "حماية الإيرادات والضبط المالي والتكاليف",
    shortLabel: "الإيرادات والمالية",
    subtitle:
      "إغلاق منافذ تسرب الإيرادات، ضبط الفوترة والتحصيل، التسويات البنكية والوسيطة، ودقة المخصصات والالتزامات.",
  },
  {
    id: "operational_efficiency",
    number: 2,
    title: "كفاءة العمليات التشغيلية والضبط الميداني",
    shortLabel: "العمليات والميدان",
    subtitle:
      "ضبط نقاط التسليم بين الإدارات، حماية المخزون والأصول، تقليص الهدر والانحرافات، ورفع موثوقية التشغيل اليومي.",
  },
  {
    id: "governance_compliance",
    number: 3,
    title: "الحوكمة والامتثال التنظيمي وإدارة المخاطر",
    shortLabel: "الحوكمة والامتثال",
    subtitle:
      "ترسيخ الامتثال للجهات الرقابية، حماية التراخيص، إدارة مخاطر التركّز والاستمرارية، وتفعيل الخطوط الثلاثة.",
  },
  {
    id: "fraud_analytics",
    number: 4,
    title: "كشف الاحتيال وتحليلات البيانات (CAATs)",
    shortLabel: "كشف الاحتيال والتحليلات",
    subtitle:
      "تحليل كامل المجتمع (100%) عبر CAATs، رصد مؤشرات التلاعب المبكرة، وحفظ الأدلة وسلسلة الحيازة باحتراف.",
  },
  {
    id: "it_digital_value",
    number: 5,
    title: "حوكمة الأنظمة التقنية والصلاحيات والقيمة المضافة",
    shortLabel: "الأنظمة والقيمة المضافة",
    subtitle:
      "ضبط فصل المهام (SoD) في الأنظمة الأساسية، تكامل البيانات، المراقبة المستمرة (CCM)، وتحويل الرقابة إلى قيمة تنفيذية.",
  },
];

interface AchievementBuildContext {
  idKey: string;
  title: string;
  shortLabel: string;
  tagline: string;
  regulatoryContextNote: string;
  coreSystems: string[];
  valueChainStages: { stage: string; description: string; keyOutputs: string }[];
  cycleMapStages: { stage: string; inputs: string; outputs: string }[];
  keyControls: string[];
  auditTests: {
    testName: string;
    objective: string;
    evidence: string;
    linkedRisk: string;
  }[];
  fraudMatrix: {
    risk: string;
    howToDetect: string;
    evidenceRequired: string[];
    auditTest: string;
  }[];
  realisticFinding: {
    title: string;
    severity: string;
    condition: string;
    criteria: string;
    rootCause: string;
    impact: string;
    recommendation: string;
  };
  famousRisks: SectorFamousRisksCatalog;
}

function pick<T>(arr: T[] | undefined, idx: number, fallback: T): T {
  if (!arr || arr.length === 0) return fallback;
  return arr[idx % arr.length] ?? fallback;
}

function normalizeArabicText(text: string): string {
  return String(text || "")
    .replace(/\[مثال للتعديل\]/g, "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .toLowerCase();
}

function cleanPlaceholderText(text: string): string {
  return String(text || "").replace(/\[مثال للتعديل\]\s*/g, "").trim();
}

function fallbackRisk(label: string, title: string, control: string): SectorFamousRiskItem {
  return {
    id: `fallback-ach-${label}`,
    title,
    severity: "حرج",
    description: `تحدٍ رقابي جوهري في ${title} يؤثر على جودة الضبط واستدامة العمليات.`,
    redFlag: "تزايد الاستثناءات اليدوية أو تأخر التسويات الدورية عن المواعيد المعتمدة.",
    keyControl: control,
    auditTest: "مطابقة السجلات التشغيلية مع النظام المالي وفحص الصلاحيات والاستثناءات.",
  };
}

function buildSubContext(
  sub: SubSectorProfile,
  famousRisks: SectorFamousRisksCatalog
): AchievementBuildContext {
  return {
    idKey: sub.id,
    title: sub.title,
    shortLabel: sub.shortLabel,
    tagline: sub.tagline,
    regulatoryContextNote: sub.regulatoryContextNote,
    coreSystems: sub.coreSystemsAndTools.length ? sub.coreSystemsAndTools : ["النظام التشغيلي الأساسي (ERP)"],
    valueChainStages: sub.valueChainStages,
    cycleMapStages: sub.cycleMapStages,
    keyControls: sub.keyControls,
    auditTests: sub.auditTestsToPerform,
    fraudMatrix: sub.fraudRisksMatrix,
    realisticFinding: sub.realisticFinding,
    famousRisks,
  };
}

function buildParentContext(
  baseGuide: SectorAuditGuide,
  famousRisks: SectorFamousRisksCatalog
): AchievementBuildContext {
  const firstFinding = baseGuide.realisticFindings[0] || {
    title: baseGuide.integratedCaseStudy.title,
    severity: "حرج",
    condition: baseGuide.integratedCaseStudy.auditFinding.condition,
    criteria: baseGuide.integratedCaseStudy.auditFinding.criteria,
    rootCause: baseGuide.integratedCaseStudy.auditFinding.rootCause,
    impact: baseGuide.integratedCaseStudy.auditFinding.impact,
    recommendation: baseGuide.integratedCaseStudy.auditFinding.recommendation,
  };

  return {
    idKey: baseGuide.id,
    title: baseGuide.title,
    shortLabel: baseGuide.title,
    tagline: baseGuide.subSectors.join("، ") || baseGuide.title,
    regulatoryContextNote: baseGuide.operatingManual.regulatoryContextNote,
    coreSystems: baseGuide.operatingManual.coreSystemsAndTools.length
      ? baseGuide.operatingManual.coreSystemsAndTools
      : ["النظام التشغيلي الأساسي (ERP)"],
    valueChainStages: baseGuide.operatingManual.valueChainStages,
    cycleMapStages: baseGuide.operatingManual.valueChainStages.map((v) => ({
      stage: v.stage,
      inputs: v.description,
      outputs: v.keyOutputs,
    })),
    keyControls: baseGuide.keyControls,
    auditTests: baseGuide.auditTestsToPerform,
    fraudMatrix: baseGuide.fraudRisksMatrix,
    realisticFinding: firstFinding,
    famousRisks,
  };
}

function scoreAxisKeywords(text: string): { axis: AchievementAxisId; score: number }[] {
  const normalized = normalizeArabicText(text);
  const patterns: Record<AchievementAxisId, RegExp[]> = {
    revenue_financial: [
      /ايراد|فوترة|فاتور|تحصيل|نقد|خزين|بنك|تسوي|مخصص|تكلف|عمول|ضريب|مالي|ذمم|ميزان|اقفال|مستخلص|ايجار|ربع|مرابحة|قسط/,
    ],
    operational_efficiency: [
      /مخزون|جرد|سلاسل|امداد|تشغيل|ميدان|استلام|توريد|صيانة|هدر|انتاج|شحن|مستودع|جودة|عياد|مختبر|فصل|توزيع|مركبات/,
    ],
    governance_compliance: [
      /حوكمة|امتثال|تراخيص|لوائح|توطين|منافس|تعارض|مصالح|لجنة|مخاطر|شرعي|سلامة|اعتماد|رقاب|سياسة|استمراري/,
    ],
    fraud_analytics: [
      /احتيال|تلاعب|وهمي|مكرر|غسل|اموال|تحليل|بيانات|CAATs|مفاجئ|اختلاس|سرقة|استثناءات|شبوه|تحقيق|انذار/,
    ],
    it_digital_value: [
      /صلاحيات|فصل المهام|SoD|نظام|أنظمة|ERP|POS|سيبراني|تقني|بيانات|تكامل|أتمتة|رقمي|مستخدم|وصول|API/,
    ],
  };

  return ACHIEVEMENT_AXES.map((ax) => {
    let score = 0;
    for (const rx of patterns[ax.id]) {
      const m = normalized.match(new RegExp(rx.source, "g"));
      if (m) score += m.length;
    }
    return { axis: ax.id, score };
  }).sort((a, b) => b.score - a.score);
}

function enrichExistingAchievement(
  tpl: AchievementTemplate,
  axis: AchievementAxisMeta,
  ctx: AchievementBuildContext
): AchievementTemplate {
  const sys1 = pick(ctx.coreSystems, 0, "النظام التشغيلي الأساسي (ERP)");
  const test1 = pick(ctx.auditTests, 0, {
    testName: "مطابقة السجلات التشغيلية والمالية",
    objective: "التحقق من اكتمال الضبط الرقابي",
    evidence: "تقارير النظام والمستندات الأصلية",
    linkedRisk: "قصور الرقابة",
  });

  const detailedExplanation =
    cleanPlaceholderText(tpl.detailedExplanation || "") ||
    `يجسّد هذا الإنجاز في قطاع ${ctx.title} قدرة المراجع المحترف على ربط التحليل الميداني بالضوابط التقنية داخل (${sys1}) وتحقيق أثر رقابي ومالي قابل للقياس أمام لجنة المقابلة ضمن محور ${axis.title}.`;

  const evidence =
    tpl.auditEvidenceAndTools && tpl.auditEvidenceAndTools.length >= 2
      ? tpl.auditEvidenceAndTools
      : [
          `تقارير وسجلات المراجعة المستخرجة مباشرة من (${sys1}) لفترة الفحص في ${ctx.shortLabel}.`,
          `أوراق عمل المطابقة ونتائج اختبار (${test1.testName}) مدعومة بـ (${test1.evidence}).`,
          `محضر إغلاق التوصيات وتقرير متابعة الأثر المعتمد من الإدارة المعنية ولجنة المراجعة.`,
        ];

  const probes =
    tpl.expectedInterviewerProbes && tpl.expectedInterviewerProbes.length >= 2
      ? tpl.expectedInterviewerProbes
      : [
          `كيف تحققت من اكتمال ودقة بيانات (${sys1}) قبل بناء استنتاجاتك في هذه الحالة؟`,
          `ما الضابط الوقائي المستدام الذي ضمنت تفعيله لكي لا يتكرر هذا الانحراف بعد انتهاء المهمة؟`,
        ];

  return {
    ...tpl,
    category: axis.title,
    detailedExplanation,
    challenge: cleanPlaceholderText(tpl.challenge),
    actionTaken: cleanPlaceholderText(tpl.actionTaken),
    personalRole: cleanPlaceholderText(tpl.personalRole),
    achievedResult: cleanPlaceholderText(tpl.achievedResult),
    organizationalValue: cleanPlaceholderText(tpl.organizationalValue),
    auditEvidenceAndTools: evidence,
    expectedInterviewerProbes: probes,
    customizationHints: [],
  };
}

function buildCuratedCandidatesForAxis(
  ctx: AchievementBuildContext
): Record<AchievementAxisId, Omit<AchievementTemplate, "id" | "number" | "customizationHints">[]> {
  const sys1 = pick(ctx.coreSystems, 0, "النظام التشغيلي الأساسي (ERP)");
  const sys2 = pick(ctx.coreSystems, 1, sys1);
  const sys3 = pick(ctx.coreSystems, 2, sys2);

  const stage1 = pick(ctx.cycleMapStages, 0, {
    stage: "التسجيل والاعتماد الأولي",
    inputs: "البيانات التشغيلية والعقود",
    outputs: "أمر تشغيل معتمد",
  });
  const stage2 = pick(ctx.cycleMapStages, 1, stage1);
  const lastStage = ctx.cycleMapStages[ctx.cycleMapStages.length - 1] || stage2;

  const val1 = pick(ctx.valueChainStages, 0, {
    stage: stage1.stage,
    description: "تنفيذ النشاط الأساسي للقطاع",
    keyOutputs: stage1.outputs,
  });
  const val2 = pick(ctx.valueChainStages, 1, val1);

  const ctrl1 = pick(ctx.keyControls, 0, "تفعيل التحقق الآلي وفصل المهام داخل النظام");
  const ctrl2 = pick(ctx.keyControls, 1, ctrl1);
  const ctrl3 = pick(ctx.keyControls, 2, ctrl2);

  const test1 = pick(ctx.auditTests, 0, {
    testName: "المطابقة الثلاثية بين التشغيل والفوترة والنظام المالي",
    objective: "التحقق من اكتمال الإيرادات والضبط",
    evidence: "سجلات النظام الأساسي والقيود المالية",
    linkedRisk: "تسرب الإيرادات أو أخطاء التسوية",
  });
  const test2 = pick(ctx.auditTests, 1, test1);
  const test3 = pick(ctx.auditTests, 2, test2);

  const fraud1 = pick(ctx.fraudMatrix, 0, {
    risk: "تمرير معاملات استثنائية غير معتمدة أو إلغاءات بعد التنفيذ",
    howToDetect: "مطابقة سجلات النظام التشغيلية مع تقارير الاستثناءات والإلغاءات",
    evidenceRequired: ["سجل التدقيق الإلكتروني (Audit Trail)", "الموافقات الرسمية"],
    auditTest: "فحص 100% من الاستثناءات والمعاملات الحرجة عبر تحليلات البيانات",
  });
  const fraud2 = pick(ctx.fraudMatrix, 1, fraud1);

  const str1 = pick(
    ctx.famousRisks.strategic,
    0,
    fallbackRisk("str1", `مخاطر الامتثال والتراخيص في ${ctx.title}`, ctrl3)
  );
  const str2 = pick(
    ctx.famousRisks.strategic,
    1,
    fallbackRisk("str2", `مخاطر التركّز والاستمرارية في ${ctx.title}`, ctrl2)
  );

  const ops1 = pick(
    ctx.famousRisks.operational,
    0,
    fallbackRisk("ops1", `انحرافات الضبط الميداني في ${ctx.title}`, ctrl1)
  );
  const ops2 = pick(
    ctx.famousRisks.operational,
    1,
    fallbackRisk("ops2", `ثغرات جودة العمليات والتسليم في ${ctx.title}`, ctrl2)
  );

  const fin1 = pick(
    ctx.famousRisks.financial,
    0,
    fallbackRisk("fin1", `تسرب الإيرادات وأخطاء الفوترة في ${ctx.title}`, ctrl1)
  );
  const fin2 = pick(
    ctx.famousRisks.financial,
    1,
    fallbackRisk("fin2", `اختلالات التسويات والمخصصات المالية في ${ctx.title}`, ctrl2)
  );
  const fin3 = pick(
    ctx.famousRisks.financial,
    2,
    fallbackRisk("fin3", `الإنفاق غير المنضبط والتسويات المتأخرة في ${ctx.title}`, ctrl3)
  );

  const rf = ctx.realisticFinding;

  return {
    // =========================================================================
    // المحور 1: حماية الإيرادات والضبط المالي والتكاليف
    // =========================================================================
    revenue_financial: [
      {
        title: `إغلاق منافذ تسرب الإيرادات في دورة (${val1.stage}) والربط الآلي بين (${sys1}) والنظام المالي`,
        category: ACHIEVEMENT_AXES[0].title,
        detailedExplanation: `في بيئة ${ctx.title}، يُعدّ تفكّك الربط بين النظام التشغيلي (${sys1}) والفوترة المالية أسرع ثغرة لضياع الإيرادات دون أثر ظاهري في الدفاتر. رواية هذا الإنجاز تُثبت للجنة قدرتك على تتبع دورة (${val1.stage}) من لحظة تقديم الخدمة حتى التحصيل الفعلي وإعادة تصميم ضوابط الإيراد لحماية صافي الربحية.`,
        challenge: `تباين متكرر بين حجم العمليات المنفذة فعلياً في (${sys1}) وإجمالي الفواتير المرحلة للإدارة المالية، مع رصد مؤشر (${fin1.redFlag}) الذي أدى لتسرب إيرادات غير مفوترة وتأخر التسويات.`,
        actionTaken: `استخراج كامل بيانات العمليات من (${sys1}) لمدة 12 شهراً ومطابقتها برمجياً (100% Reconciliation) مع قيود الفوترة والتحصيل في (${sys2})، وتنفيذ اختبار (${test1.testName}) لعزل الحالات غير المفوترة والخصومات الاستثنائية، وتحديد الفجوة التقنية في مرحلة (${stage1.stage}).`,
        personalRole: `قدت تحليل بيانات الإيرادات بالكامل دون الاقتصار على عينات صغيرة، وصغت نموذج المطابقة اليومية الآلية، وعقدت ورش عمل مع الإدارة المالية وتقنية المعلومات لاعتماد قفل إلكتروني يمنع تنفيذ أو إغلاق الخدمة قبل التوثيق المالي.`,
        achievedResult: `تفعيل (${fin1.keyControl}) برمجياً داخل (${sys1}) وإغلاق فجوة الفوترة غير المربوطة، واسترداد وتحصيل مستحقات متأخرة كانت عالقة في الفروقات التشغيلية، مع خفض استثناءات التسعير والخصم بنسبة ملموسة.`,
        organizationalValue: `حماية التدفقات النقدية التشغيلية في ${ctx.shortLabel} وتعزيز موثوقية تقارير الإيرادات المرفوعة للإدارة العليا ولجنة المراجعة.`,
        auditEvidenceAndTools: [
          `مصفوفة مطابقة شاملة بين سجلات (${sys1}) ودفتر الأستاذ العام تغطي 12 شهراً.`,
          `أدلة اختبار (${test1.testName}) وتقارير الاستثناءات قبل وبعد تفعيل الضابط الآلي.`,
          `محضر اعتماد التعديل البرمجي لضابط (${fin1.keyControl}) وتوقيع الإدارة المالية على خطة الاسترداد.`,
        ],
        expectedInterviewerProbes: [
          `كيف تحققت من اكتمال مجتمع البيانات المستخرج من (${sys1}) قبل مقارنة الإيرادات؟`,
          `كيف واجهت اعتراض الإدارات التشغيلية على بطء العمل بعد فرض القفل الآلي قبل التنفيذ؟`,
        ],
      },
      {
        title: `إعادة هيكلة ضوابط التسويات المالية والمخصصات ومعالجة مخاطر (${fin2.title}) وفق المعايير المحاسبية`,
        category: ACHIEVEMENT_AXES[0].title,
        detailedExplanation: `تضخم الحسابات الوسيطة والمعلقة أو تأخر تكوين المخصصات يشوّه المركز المالي في ${ctx.title} ويُخفي خسائر تشغيلية متراكمة. عرض هذا الإنجاز يبرز أمام المحاور عمقك المحاسبي وقدرتك على ربط الفحص الإجرائي بالمعايير الدولية للتقارير المالية (IFRS) وانضباط الإقفال.`,
        challenge: `وجود اختلالات مستمرة مرتبطة بـ (${fin2.title}) و(${fin3.title})، وظهور مؤشر (${fin2.redFlag}) في التقارير الشهرية مع تراكم بنود معلقة تتجاوز الفترات التعاقدية دون تسوية أو تقييم دقيق للمخصصات.`,
        actionTaken: `تنفيذ فحص تفصيلي لأعمار الأرصدة والحسابات الوسيطة ومطابقتها مع المستندات المؤيدة في (${sys2})، وتطبيق اختبار (${fin2.auditTest}) وإعادة احتساب المخصصات والالتزامات المستحقة وفق المعيار المحاسبي المعمول به في القطاع.`,
        personalRole: `أعددت ورقة عمل إعادة الاحتساب المستقلة للمخصصات والذمم، وناقشت الفروقات مع المراقب المالي لتحديد الأسباب الجذرية في تأخر التسويات، وصغت توصية هيكلية للربط بين (${lastStage.stage}) والإقفال الشهري.`,
        achievedResult: `تصفية البنود المعلقة المتراكمة خلال دورة ربع سنوية واحدة، واعتماد (${fin2.keyControl}) كسياسة إلزامية قبل اعتماد أي إقفال شهري، مما رفع دقة المخصصات والهوامش الحقيقية في القوائم المالية.`,
        organizationalValue: `حماية المنشأة من مفاجآت التحريفات المحاسبية بنهاية السنة المالية وتفادي تحفظات المراجع الخارجي وتعزيز جودة القرارات التمويلية.`,
        auditEvidenceAndTools: [
          `جدول أعمار الأرصدة والحسابات الوسيطة (Aging Schedule) مصنفاً حسب سبب التعليق والمدة.`,
          `نموذج إعادة احتساب المخصصات والاختبار الجوهري (${fin2.auditTest}).`,
          `تقرير التسوية المعتمد من المراقب المالي ومحضر إقفال البنود المتأخرة.`,
        ],
        expectedInterviewerProbes: [
          `ما المعيار الذي استندت إليه لتحديد كفاية المخصص مقابل الأرصدة المتعثرة؟`,
          `كيف ضمنت ألا تعود الحسابات الوسيطة للتراكم بعد انتهاء مهمة المراجعة؟`,
        ],
      },
    ],

    // =========================================================================
    // المحور 2: كفاءة العمليات التشغيلية والضبط الميداني
    // =========================================================================
    operational_efficiency: [
      {
        title: `إحكام الرقابة الميدانية على نقاط التسليم الحرجة في (${stage2.stage}) ومعالجة ثغرة (${ops1.title})`,
        category: ACHIEVEMENT_AXES[1].title,
        detailedExplanation: `أغلب الخسائر التشغيلية في ${ctx.title} تقع في المناطق الرمادية عند انتقال المسؤولية بين الإدارات في (${stage2.stage}). هذا الإنجاز يبرهن للمحاور على معرفتك الميدانية الدقيقة بسير العمل الفعلي وقدرتك على تحويل الفحص إلى انضباط تشغيلي ملموس.`,
        challenge: `تكرار شكاوى وانحرافات ناتجة عن (${ops1.title})، مع رصد علامة (${ops1.redFlag}) نتيجة ضعف توثيق الاستلام والتسليم بين مراحل (${stage1.stage}) و(${stage2.stage}) وغياب التحقق الميداني المستقل.`,
        actionTaken: `تنفيذ جولات ميدانية مفاجئة ومراقبة مباشرة لسير العمليات من (${stage1.stage}) حتى (${lastStage.stage})، ومطابقة السجلات الفعلية مع قيود (${sys1}) عبر اختبار (${ops1.auditTest}) واختبار (${test2.testName}) لرصد مواطن الهدر والتجاوز.`,
        personalRole: `صمّمت قائمة فحص نقاط التقاطع بين الإدارات (Handover Checkpoints) وقُدت فريق الفحص الميداني في توثيق الفروقات بالأرقام والوقت الفعلي، ثم اقترحت إعادة تصميم نقطة التحقق الإلزامية قبل الانتقال للمرحلة التالية.`,
        achievedResult: `تطبيق (${ops1.keyControl}) وإلزام التوثيق الإلكتروني المتسلسل في (${sys1}) عند كل انتقال، مما أدى إلى تقليص الانحرافات التشغيلية والهدر بنسبة ملحوظة خلال أول ربعين من التطبيق.`,
        organizationalValue: `رفع كفاءة سلسلة القيمة في ${ctx.shortLabel} وحماية الأصول التشغيلية وتعزيز المساءلة الواضحة بين الفرق الميدانية.`,
        auditEvidenceAndTools: [
          `محاضر الجرد والملاحظة الميدانية الموثقة بالتاريخ والوقت ومطابقتها بسجلات (${sys1}).`,
          `نتائج اختبار (${ops1.auditTest}) لعينة العمليات الحرجة عبر المواقع/الإدارات.`,
          `خريطة تدفق الإجراءات المعدّلة (To-Be Process) المعتمدة من إدارة العمليات.`,
        ],
        expectedInterviewerProbes: [
          `كيف كشفت الفارق بين الإجراء المكتوب في السياسة وما يطبقه الموظفون فعلاً في الميدان؟`,
          `كيف تعاملت مع مقاومة مديري التشغيل لتطبيق نقطة التحقق الإلزامية الجديدة؟`,
        ],
      },
      {
        title: `بناء منظومة ضبط جودة العمليات والحد من مخاطر (${ops2.title}) عبر دورة (${val2.stage})`,
        category: ACHIEVEMENT_AXES[1].title,
        detailedExplanation: `التوسع التشغيلي دون ضوابط جودة وتوقيت يؤدي في ${ctx.title} إلى تراكم الأخطاء وإعادة العمل (Rework) وارتفاع الشكاوى. عرض هذا الإنجاز يظهر للجنة أنك مراجع استباقي تحل الأسباب الجذرية للتعطل وليس مجرد متصيد أخطاء شكلية.`,
        challenge: `تزايد حالات (${ops2.title}) في مرحلة (${val2.stage}) وظهور مؤشر (${ops2.redFlag})، مما تسبب في ارتفاع تكاليف التصحيح وتأخير مخرجات (${val2.keyOutputs}) وتضرر جودة الخدمة.`,
        actionTaken: `تحليل الأسباب الجذرية (5 Whys) لسجلات الحوادث والأعطال والاستثناءات على مدى 6 أشهر، ومطابقة خطوات التنفيذ مع المعايير الفنية المعتمدة وتنفيذ اختبار (${ops2.auditTest}) عبر (${sys2}).`,
        personalRole: `قدت التحليل الكمي لتركز الانحرافات حسب الموقع والوردية ونوع العملية، وصغت حزمة توصيات عملية تجمع بين (${ops2.keyControl}) وتدريب فرق الخط الأول ومؤشرات الإنذار المبكر.`,
        achievedResult: `اعتماد لوحة متابعة تشغيلية أسبوعية ترصد انحرافات (${val2.stage}) فورياً، وتفعيل (${ops2.keyControl})، مما خفّض معدلات التكرار والأخطاء الميدانية وحسّن زمن إتمام الدورة.`,
        organizationalValue: `تقليص تكلفة الجودة الرديئة (Cost of Poor Quality) ورفع موثوقية التشغيل واستقرار تجربة المستفيدين والعملاء في ${ctx.shortLabel}.`,
        auditEvidenceAndTools: [
          `تحليل الأسباب الجذرية (Root Cause Analysis) لسجل الحوادث والانحرافات التشغيلية.`,
          `أوراق عمل فحص (${ops2.auditTest}) ومقارنة الأداء الفعلي قبل وبعد التوصيات.`,
          `تقرير مؤشرات الأداء ومؤشرات الخطر التشغيلية المرفوع للجنة التنفيذية.`,
        ],
        expectedInterviewerProbes: [
          `ما الدليل الذي أقنع إدارة العمليات بأن التعديل سيقلل التكلفة والزمن بدلاً من إضافة عبء بيروقراطي؟`,
          `كيف راقبت استدامة التحسن بعد مرور 6 أشهر من إغلاق التقرير؟`,
        ],
      },
    ],

    // =========================================================================
    // المحور 3: الحوكمة والامتثال التنظيمي وإدارة المخاطر
    // =========================================================================
    governance_compliance: [
      {
        title: `تأسيس منظومة امتثال استباقية لمتطلبات (${ctx.shortLabel}) وإغلاق فجوات (${str1.title})`,
        category: ACHIEVEMENT_AXES[2].title,
        detailedExplanation: `في قطاع ${ctx.title}، يرتبط أي إخلال بالمتطلبات النظامية (${ctx.regulatoryContextNote}) بمخاطر جسيمة قد تصل إلى الغرامات أو إيقاف النشاط. يثبت هذا الإنجاز للجنة أنك تفهم الوزن الرقابي للجهات الإشرافية وتضع الحوكمة والامتثال في صدارة أولويات المراجعة.`,
        challenge: `تشتت متابعة المتطلبات التنظيمية الخاصة بـ (${ctx.regulatoryContextNote}) بين عدة إدارات دون سجل موحد، مما خلق تعرضاً مباشراً لخطر (${str1.title}) وظهور مؤشر (${str1.redFlag}).`,
        actionTaken: `إجراء مراجعة امتثال شاملة (Compliance Audit) لمطابقة الممارسات الفعلية مع اللوائح التنظيمية السارية، وتنفيذ اختبار (${str1.auditTest}) وفحص التراخيص والتكاملات الإلزامية والعقود وتقارير اللجان الحاكمة.`,
        personalRole: `أشرفت على بناء مصفوفة الامتثال الإلزامية للقطاع وربط كل متطلب نظامي بمالك مسؤول (الخط الأول والثاني) وموعد تحقق دوري، ورفعت تقرير الفجوات التنظيمية ذات الأولوية القصوى مباشرة للجنة المراجعة.`,
        achievedResult: `إغلاق كافة فجوات الامتثال الحرجة قبل جولات التفتيش الرقابية، وتفعيل (${str1.keyControl}) مع تنبيهات آلية مسبقة بـ 60 يوماً قبل انتهاء أي ترخيص أو التزام نظامي.`,
        organizationalValue: `تحصين المنشأة من الغرامات التنظيمية وحماية استمرارية التراخيص والسمعة المؤسسية أمام الجهات الإشرافية في ${ctx.shortLabel}.`,
        auditEvidenceAndTools: [
          `مصفوفة متطلبات الامتثال التنظيمية المربوطة باللوائح الحاكمة لـ (${ctx.shortLabel}).`,
          `ملفات التحقق الميداني من التراخيص والتكاملات الإلزامية ونتائج (${str1.auditTest}).`,
          `تقرير الجاهزية الرقابية المعتمد من إدارة الامتثال ولجنة المراجعة.`,
        ],
        expectedInterviewerProbes: [
          `كيف تحافظ على الفصل بين دورك كمراجع داخلي في التحقق من الامتثال ودور إدارة الامتثال (الخط الثاني)؟`,
          `ما أخطر فجوة تنظيمية اكتشفتها وكيف رتّبت أولوية معالجتها؟`,
        ],
      },
      {
        title: `تطوير حوكمة المخاطر الاستراتيجية وإدارة تركزات (${str2.title}) وربطها بمصفوفة الصلاحيات`,
        category: ACHIEVEMENT_AXES[2].title,
        detailedExplanation: `المراجع المحترف لا يتوقف عند المخالفات اليومية بل يتحدى افتراضات الاستمرارية والتركّز الاستراتيجي التي قد تهدد المنشأة بأكملها. يوضح هذا الإنجاز قدرتك على التحدث بلغة مجلس الإدارة ولجنة المراجعة حول شهية المخاطر ومرونة سلاسل الأعمال.`,
        challenge: `انكشاف المنشأة بشكل غير متوازن أمام خطر (${str2.title}) وظهور علامة (${str2.redFlag}) دون وجود خطط بديلة مختبرة أو سقف تركّز معتمد في سجل المخاطر المؤسسي.`,
        actionTaken: `مراجعة سجل المخاطر المؤسسي (ERM) ومطابقته مع بيانات العقود والتركّزات الفعلية عبر تنفيذ اختبار (${str2.auditTest})، واختبار جاهزية خطط استمرارية الأعمال والبدائل المعتمدة ومصفوفة تفويض الصلاحيات (DOA).`,
        personalRole: `قدمت تحليلاً استراتيجياً يوضح أثر السيناريو الأسوأ للتركّز على الإيرادات والتشغيل، وتعاونت مع الإدارة التنفيذية لوضع حدود تركّز (Thresholds) ومؤشرات إنذار مبكر (KRIs) وربطها بمراجعة لجنة المخاطر والمراجعة.`,
        achievedResult: `تفعيل (${str2.keyControl}) واعتماد حدود تركّز واضحة وخطط بديلة موثقة في سجل المخاطر المحدّث، مع ربط تجاوز الحدود بتصعيد آلي للجنة المختصة.`,
        organizationalValue: `تعزيز المرونة الاستراتيجية للمنشأة في ${ctx.shortLabel} والانتقال بسجل المخاطر من وثيقة نظرية إلى أداة قرار حية.`,
        auditEvidenceAndTools: [
          `تحليل التركّزات الاستراتيجية ومقارنتها بسقف شهية المخاطر المعتمدة.`,
          `أوراق عمل مراجعة سجل ERM ونتائج اختبار (${str2.auditTest}).`,
          `محضر اعتماد حدود التركّز وخطط البدلاء في لجنة المخاطر والمراجعة.`,
        ],
        expectedInterviewerProbes: [
          `كيف تتأكد أن خطة الاستمرارية أو المورد البديل قابلة للتنفيذ فعلياً وليست مجرد بند على الورق؟`,
          `كيف تعاملت إذا رأت الإدارة أن خفض التركّز سيبطئ النمو على المدى القصير؟`,
        ],
      },
    ],

    // =========================================================================
    // المحور 4: كشف الاحتيال وتحليلات البيانات (CAATs)
    // =========================================================================
    fraud_analytics: [
      {
        title: `تطبيق تحليلات البيانات الشاملة (CAATs 100%) لاكتشاف مخطط (${fraud1.risk}) في ${ctx.shortLabel}`,
        category: ACHIEVEMENT_AXES[3].title,
        detailedExplanation: `في بيئة العمليات الكثيفة داخل ${ctx.title}، لا تكفي العينات التقليدية لاكتشاف الاحتيال الخفي. إثبات قدرتك على توظيف تحليلات البيانات لكامل المجتمع (100% Population Testing) وكشف (${fraud1.risk}) يمنح لجنة المقابلة دليلاً قاطعاً على احترافيتك الحديثة.`,
        challenge: `تراكم مؤشرات غير طبيعية دون دليل ملموس في التقارير الاعتيادية، مع وجود بيئة خصبة لحدوث (${fraud1.risk}) عبر استغلال ثغرات التتبع بين (${sys1}) والإجراءات اليدوية.`,
        actionTaken: `سحب 100% من سجل الحركات وسجلات الإلغاء والتعديلات مباشرة من (${sys1}) دون علم الأطراف التشغيلية، وتطبيق آلية الكشف (${fraud1.howToDetect}) وبناء قواعد تحليلية (CAATs) لاكتشاف الشذوذات ثم تنفيذ اختبار (${fraud1.auditTest}).`,
        personalRole: `صمّمت سيناريوهات الاختبار التحليلي ومعايير فرز الحالات الشاذة بنفسي، وجمعت وحفظت حزمة الأدلة الرقمية والمستندية وفق قواعد سلسلة الحيازة قبل التنسيق مع رئيس المراجعة الداخلية والإدارة القانونية.`,
        achievedResult: `حصر كافة الحالات الشاذة بدقة عالية وتثبيت الأدلة المستندية، وسد الثغرة النظامية عبر إيقاف الصلاحيات المتعارضة وتفعيل تنبيه مراقبة فوري لأي تكرار مستقبلي.`,
        organizationalValue: `استرداد وحماية موارد مالية معرضة للاستيلاء وترسيخ رسالة ردع قوية داخل ${ctx.shortLabel} بأن الأنظمة مراقبة تحليلياً بالكامل.`,
        auditEvidenceAndTools: [
          `ملفات استخراج البيانات الخام (100% Population) وسكربتات الفحص التحليلي (CAATs).`,
          `حزمة الأدلة الموثقة: ${fraud1.evidenceRequired.join("، ")}.`,
          `تقرير نتائج اختبار (${fraud1.auditTest}) ومذكرة الإحالة السرية للجنة المختصة.`,
        ],
        expectedInterviewerProbes: [
          `كيف حافظت على سرية التحقيق ومنعت تنبيه المشتبه بهم (No Tipping-off) أثناء جمع الأدلة؟`,
          `أين تتوقف صلاحياتك كمراجع داخلي وتبدأ صلاحيات التحقيق الجنائي أو القانوني؟`,
        ],
      },
      {
        title: `قيادة فحص تحقيقي استباقي لحالة (${rf.title}) وكشف ثغرة (${fraud2.risk})`,
        category: ACHIEVEMENT_AXES[3].title,
        detailedExplanation: `القدرة على تحويل مؤشر اشتباه أولي (Red Flag) إلى قضية موثقة بالهيكل الخماسي (5Cs) وإثباتات مستقلة هي الفارق بين المراجع العادي والمراجع المحترف. يبرهن هذا الإنجاز على انضباطك المنهجي ودقتك في إثبات السبب الجذري دون افتراضات.`,
        challenge: `رصد الحالة الميدانية الحرجة (${rf.title}): ${rf.condition}، مع تداخل محتمل مع خطر (${fraud2.risk}) في ظل غياب (${ctrl2}) أو ضعف تطبيق الرقابة الثنائية.`,
        actionTaken: `تأمين المستندات الأصلية وسجلات (${sys2}) أولاً، وتنفيذ مسار الفحص (${fraud2.howToDetect}) إلى جانب مطابقة مستقلة عبر (${fraud2.auditTest})، وصياغة الحالة متكاملة الأركان (الحالة، المعيار، السبب الجذري، الأثر، والتوصية).`,
        personalRole: `توليت قيادة المعاينة والتحقق المستقل وتوثيق سلسلة الحيازة للأدلة (${fraud2.evidenceRequired.join("، ")})، وعرضت النتائج بحياد تام ومهنية عالية في الاجتماع الختامي ولجنة المراجعة.`,
        achievedResult: `إقرار الإدارة بالوقائع المثبتة دون جدل، والتنفيذ الفوري لتوصية التصحيح (${rf.recommendation})، مع إغلاق مسار التلاعب المتمثل في (${fraud2.risk}).`,
        organizationalValue: `منع تكرار الخسائر المباشرة في ${ctx.shortLabel} وتحويل الحادثة إلى درس رقابي يعزز بيئة الضبط والحوكمة في كل الفروع/الوحدات.`,
        auditEvidenceAndTools: [
          `ورقة عمل توثيق الملاحظة الخماسية (5Cs) مدعومة بـ (${fraud2.evidenceRequired.join("، ")}).`,
          `نتائج الفحص الميداني المستقل واختبار (${fraud2.auditTest}).`,
          `محضر الاجتماع الختامي وخطة العمل التصحيحية المعتمدة زمنياً لتنفيذ (${rf.recommendation}).`,
        ],
        expectedInterviewerProbes: [
          `ماذا لو طلب مدير الإدارة حذف أو تخفيف هذه الملاحظة في الاجتماع الختامي؟ كيف ترد؟`,
          `ما الدليل القاطع الذي جعل الإدارة تعجز عن إنكار وجود الحالة في (${sys2})؟`,
        ],
      },
    ],

    // =========================================================================
    // المحور 5: حوكمة الأنظمة التقنية والصلاحيات والقيمة المضافة
    // =========================================================================
    it_digital_value: [
      {
        title: `إعادة هندسة مصفوفة الصلاحيات وفصل المهام (SoD) وضبط الوصول الحساس في (${sys1}) و(${sys2})`,
        category: ACHIEVEMENT_AXES[4].title,
        detailedExplanation: `في منشآت ${ctx.title} الحديثة، تنهار الضوابط الورقية إذا كانت صلاحيات الأنظمة مثل (${sys1}) تتيح لنفس الموظف الإنشاء والاعتماد والتعديل. عرض هذا الإنجاز يثبت للمحاور أنك تدمج مراجعة تقنية المعلومات (ITGC / SoD) مع فهم العمليات التشغيلية.`,
        challenge: `اكتشاف تداخل صلاحيات حرج (SoD Conflicts) في (${sys1}) و(${sys2}) وبقاء حسابات نشطة لموظفين منقولين أو مغادرين، مع إمكانية تجاوز (${ctrl1}) عبر حسابات إدارية واسعة أو مشتركة.`,
        actionTaken: `استخراج جدول الصلاحيات الفعلي للمستخدمين وسجلات الدخول من (${sys1}) ومطابقتها بمصفوفة الوظائف في الموارد البشرية، ثم تصميم مصفوفة تعارضات SoD خاصة بعمليات ${ctx.shortLabel} وفحص سجل التعديلات المباشرة (Audit Trail) للتحقق من عدم استغلال التعارضات.`,
        personalRole: `قدت تصميم مصفوفة الصلاحيات المرجعية (Role-Based Access Control) وتحديد الصلاحيات المتعارضة الحرجة في (${stage1.stage}) و(${lastStage.stage})، والتنسيق مع تقنية المعلومات والموارد البشرية لأتمتة سحب الصلاحيات عند النقل أو انتهاء الخدمة.`,
        achievedResult: `إلغاء جميع الحسابات الخاملة والمشتركة وإزالة أكثر من 90% من تعارضات الصلاحيات الحرجة في (${sys1})، وتطبيق (${ctrl1}) كقفل نظامي غير قابل للتجاوز دون موافقة ثنائية مسجلة.`,
        organizationalValue: `رفع درجة الأمان التقني والموثوقية المحاسبية لأنظمة ${ctx.shortLabel} وحماية المنشأة من أخطاء واختلاسات الصلاحيات المتداخلة.`,
        auditEvidenceAndTools: [
          `مصفوفة تعارضات فصل المهام (SoD Conflict Matrix) المطبقة على مستخدمي (${sys1}) و(${sys2}).`,
          `تقرير مطابقة الموارد البشرية مع حسابات الأنظمة الفعالة وسجلات Audit Trail.`,
          `محضر اعتماد مصفوفة الصلاحيات الجديدة وإغلاق الحسابات المتعارضة مع إدارة IT.`,
        ],
        expectedInterviewerProbes: [
          `في الفروع أو الوحدات صغيرة العدد التي يتعذر فيها فصل المهام الكامل، ما الضوابط التعويضية التي اقترحتها؟`,
          `كيف تتحقق من عدم قيام مبرمجي النظام بالوصول المباشر لبيئة الإنتاج لتعديل البيانات؟`,
        ],
      },
      {
        title: `تحويل المراجعة إلى قيمة مضافة عبر بناء لوحة المراقبة المستمرة (CCM) وتكامل البيانات بين (${sys1}) و(${sys3})`,
        category: ACHIEVEMENT_AXES[4].title,
        detailedExplanation: `الجيل المتقدم من المراجعين الداخليين في ${ctx.title} لا يكتفي برصد الأخطاء بعد أشهر بل يبني قدرات رقابة مستمرة (Continuous Controls Monitoring) ويحوّل نتائج المراجعة إلى كفاءة ووفورات ملموسة. هذا الإنجاز يترك أقوى انطباع تنفيذي لدى لجنة التوظيف.`,
        challenge: `تأخر اكتشاف الانحرافات بين (${sys1}) و(${sys3}) لشهور نتيجة الاعتماد على فحوصات يدوية متأخرة وغياب مؤشرات مراقبة آلية فورية لعمليات (${val1.stage}) ومخاطر (${opsRiskPlaceholder(ops1, fin1)}).`,
        actionTaken: `تحديد أهم 8 مؤشرات استثناء ومخاطر في ${ctx.shortLabel} من واقع نتائج المراجعات السابقة واختبار (${test3.testName})، والعمل كمستشار رقابي مع فريق البيانات لبرمجة قواعد تنبيه يومية مؤتمتة تلتقط الانحرافات فور حدوثها دون التدخل في التشغيل.`,
        personalRole: `صغت منطق القواعد الرقابية وحدود التنبيه (Alert Rules & Thresholds) مع ضمان استقلالية المراجعة الداخلية في امتلاك نسخة التحقق المستقل (Continuous Auditing)، ودربت مسؤولي الخط الأول على قراءة التنبيهات وإغلاقها.`,
        achievedResult: `انتقال الرقابة من الاكتشاف السنوي المتأخر إلى الرصد اليومي/الأسبوعي، وتقليص زمن معالجة الاستثناءات في (${sys1})، وتوفير عشرات الساعات الميدانية لفريق المراجعة للتفرغ للمخاطر الاستراتيجية الأعلى.`,
        organizationalValue: `ترسيخ مكانة المراجعة الداخلية في ${ctx.shortLabel} كشريك استراتيجي يضيف قيمة مستدامة ويعزز كفاءة الأداء والحوكمة الرقمية.`,
        auditEvidenceAndTools: [
          `وثيقة مواصفات قواعد المراقبة المستمرة (CCM Rules Catalog) وعتبات التصعيد المعتمدة.`,
          `نماذج تقارير التنبيهات اليومية ومقارنة زمن اكتشاف ومعالجة الانحراف قبل وبعد الأتمتة.`,
          `محضر إشادة لجنة المراجعة بتحويل نتائج التدقيق إلى ضوابط آلية مستدامة.`,
        ],
        expectedInterviewerProbes: [
          `كيف حافظت على استقلاليتك كمراجع داخلي أثناء تقديم المشورة لبناء لوحة المراقبة المستمرة؟`,
          `ما أهم مؤشر في اللوحة كشف انحرافاً حقيقياً في أول شهر من التشغيل؟`,
        ],
      },
    ],
  };
}

function opsRiskPlaceholder(ops1: SectorFamousRiskItem, fin1: SectorFamousRiskItem): string {
  return `${ops1.title} و${fin1.title}`;
}

function assembleFiveAxesTwoPerAxis(
  idPrefix: string,
  existingAchievements: AchievementTemplate[],
  ctx: AchievementBuildContext
): GroupedSectorAchievementsAxis[] {
  const buckets = new Map<AchievementAxisId, AchievementTemplate[]>();
  for (const ax of ACHIEVEMENT_AXES) {
    buckets.set(ax.id, []);
  }

  const seenNormalizedTitles = new Set<string>();

  // 1) تصنيف الإنجازات الموجودة (المؤلّفة يدوياً لكل قطاع) ووضعها في محاورها الطبيعية (حد أقصى 2 لكل محور)
  for (const rawItem of existingAchievements) {
    const normTitle = normalizeArabicText(rawItem.title);
    if (!normTitle || seenNormalizedTitles.has(normTitle)) continue;

    const rankedAxes = scoreAxisKeywords(
      `${rawItem.category} ${rawItem.title} ${rawItem.challenge} ${rawItem.actionTaken} ${rawItem.achievedResult}`
    );

    let chosenAxisId: AchievementAxisId | null = null;
    for (const candidate of rankedAxes) {
      const list = buckets.get(candidate.axis)!;
      if (list.length < 2) {
        chosenAxisId = candidate.axis;
        break;
      }
    }
    if (!chosenAxisId) continue;

    const axisMeta = ACHIEVEMENT_AXES.find((a) => a.id === chosenAxisId)!;
    seenNormalizedTitles.add(normTitle);
    buckets.get(chosenAxisId)!.push(enrichExistingAchievement(rawItem, axisMeta, ctx));
  }

  // 2) استكمال كل محور ليضم إنجازين كاملين احترافيين مكيّفين للقطاع
  const curatedByAxis = buildCuratedCandidatesForAxis(ctx);
  let seqNumber = 1;
  const usedIds = new Set<string>();

  return ACHIEVEMENT_AXES.map((axis) => {
    const list = buckets.get(axis.id)!;
    const candidates = curatedByAxis[axis.id] || [];
    let candIdx = 0;

    while (list.length < 2 && candIdx < candidates.length) {
      const cand = candidates[candIdx];
      candIdx++;
      const normTitle = normalizeArabicText(cand.title);
      if (seenNormalizedTitles.has(normTitle)) continue;
      seenNormalizedTitles.add(normTitle);

      list.push({
        id: `${idPrefix}-${axis.id}-${list.length + 1}`,
        number: 0, // يُعاد ترقيمه بالتسلسل 1..10 أدناه
        ...cand,
        customizationHints: [],
      });
    }

    const numbered = list.slice(0, 2).map((item, idxInAxis) => {
      const assignedNumber = seqNumber++;
      let safeId = item.id || `${idPrefix}-${axis.id}-${idxInAxis + 1}`;
      if (usedIds.has(safeId)) {
        safeId = `${idPrefix}-${axis.id}-${assignedNumber}`;
      }
      usedIds.add(safeId);
      return {
        ...item,
        id: safeId,
        number: assignedNumber,
        category: axis.title,
      };
    });

    return {
      axis,
      achievements: numbered,
    };
  });
}

const SUB_SECTOR_GROUPED_ACH_CACHE = new Map<string, GroupedSectorAchievementsAxis[]>();
const PARENT_SECTOR_GROUPED_ACH_CACHE = new Map<string, GroupedSectorAchievementsAxis[]>();

export function buildSubSectorGroupedAchievements(
  sub: SubSectorProfile,
  existingAchievements: AchievementTemplate[],
  famousRisks: SectorFamousRisksCatalog
): GroupedSectorAchievementsAxis[] {
  const cached = SUB_SECTOR_GROUPED_ACH_CACHE.get(sub.id);
  if (cached) return cached;

  const ctx = buildSubContext(sub, famousRisks);
  const grouped = assembleFiveAxesTwoPerAxis(`ach-sub-${sub.id}`, existingAchievements, ctx);
  SUB_SECTOR_GROUPED_ACH_CACHE.set(sub.id, grouped);
  return grouped;
}

export function buildParentSectorGroupedAchievements(
  baseGuide: SectorAuditGuide,
  existingAchievements: AchievementTemplate[],
  famousRisks: SectorFamousRisksCatalog
): GroupedSectorAchievementsAxis[] {
  const cached = PARENT_SECTOR_GROUPED_ACH_CACHE.get(baseGuide.id);
  if (cached) return cached;

  const ctx = buildParentContext(baseGuide, famousRisks);
  const grouped = assembleFiveAxesTwoPerAxis(`ach-sec-${baseGuide.id}`, existingAchievements, ctx);
  PARENT_SECTOR_GROUPED_ACH_CACHE.set(baseGuide.id, grouped);
  return grouped;
}
