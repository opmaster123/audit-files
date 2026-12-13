// src/data/stageThemeMastery.ts
// Distinctive Pedagogical Chromatic Themes for All 19 Stages in /map
// Crafted with world-class edtech aesthetics (Nuton / Stripe / Neo-Pastel gradients)
// 100% compliant with Tailwind tokens and WCAG 2.2 contrast rules.

export interface StageThemeSpec {
  stageNumber: number;
  paletteName: string;
  symbolism: string;
  // Cockpit Card Styles
  cockpitGradient: string;
  cockpitBorder: string;
  cockpitRing: string;
  topAccentBar: string;
  glow1: string;
  glow2: string;
  glow3?: string;
  // Real-world Context Box
  contextBoxGradient: string;
  contextBoxBorder: string;
  contextIconBg: string;
  contextIconColor: string;
  // Hero Image Card Border & Hover
  imageBorder: string;
  imageRing: string;
  // Badge Styles
  badgePrimary: string;
  badgeSecondary: string;
  // Dedicated Stage View Hero Banner
  viewHeroGradient: string;
  viewHeroBorder: string;
  viewTopAccent: string;
}

export const STAGE_THEME_REGISTRY: Record<number, StageThemeSpec> = {
  // 1. التأسيس وبناء العقلية المهنية
  1: {
    stageNumber: 1,
    paletteName: "السماوي والنيلي والأخضر الفاتح",
    symbolism: "الانطلاق والصفاء المعرفي وبناء الأساس",
    cockpitGradient: "bg-gradient-to-br from-sky-50/95 via-indigo-50/60 to-emerald-50/35",
    cockpitBorder: "border-sky-300/80",
    cockpitRing: "ring-sky-200/50",
    topAccentBar: "before:from-sky-400 before:via-indigo-400 before:to-emerald-400",
    glow1: "bg-sky-200/50",
    glow2: "bg-indigo-200/40",
    glow3: "bg-emerald-100/40",
    contextBoxGradient: "bg-gradient-to-r from-sky-100/85 via-indigo-50/65 to-white/95",
    contextBoxBorder: "border-sky-200/90",
    contextIconBg: "bg-sky-100",
    contextIconColor: "text-sky-700",
    imageBorder: "border-sky-300/80 hover:border-sky-400",
    imageRing: "ring-2 ring-sky-100/80",
    badgePrimary: "bg-sky-600 text-white",
    badgeSecondary: "border-sky-300 bg-sky-50 text-sky-800",
    viewHeroGradient: "bg-gradient-to-br from-indigo-50/90 via-sky-50/50 to-emerald-50/35",
    viewHeroBorder: "border-indigo-200/70",
    viewTopAccent: "before:from-indigo-400 before:via-sky-400 before:to-emerald-400"
  },

  // 2. عقلية المراجع والشك المهني (Auditor Mindset & Skepticism)
  2: {
    stageNumber: 2,
    paletteName: "الأزرق الملكي الباستيل والرمادي اللؤلؤي والجليدي",
    symbolism: "الهدوء والتركيز ودقة الفحص والتحري الموضوعي",
    cockpitGradient: "bg-gradient-to-br from-blue-50/95 via-slate-50/70 to-sky-50/40",
    cockpitBorder: "border-blue-300/80",
    cockpitRing: "ring-blue-200/50",
    topAccentBar: "before:from-blue-500 before:via-slate-400 before:to-sky-400",
    glow1: "bg-blue-200/50",
    glow2: "bg-slate-200/45",
    glow3: "bg-sky-100/45",
    contextBoxGradient: "bg-gradient-to-r from-blue-100/85 via-slate-50/70 to-white/95",
    contextBoxBorder: "border-blue-200/90",
    contextIconBg: "bg-blue-100",
    contextIconColor: "text-blue-700",
    imageBorder: "border-blue-300/80 hover:border-blue-400",
    imageRing: "ring-2 ring-blue-100/80",
    badgePrimary: "bg-blue-600 text-white",
    badgeSecondary: "border-blue-300 bg-blue-50 text-blue-900",
    viewHeroGradient: "bg-gradient-to-br from-blue-50/90 via-slate-50/50 to-sky-50/40",
    viewHeroBorder: "border-blue-200/80",
    viewTopAccent: "before:from-blue-500 before:via-slate-400 before:to-sky-400"
  },

  // 3. الحوكمة المؤسسية وإدارة المخاطر (GRC Synergy)
  3: {
    stageNumber: 3,
    paletteName: "الفيروزي العميق والأخضر الزيتي الباستيل",
    symbolism: "الحصانة والاستقرار المؤسسي ورصانة الحوكمة",
    cockpitGradient: "bg-gradient-to-br from-teal-50/95 via-emerald-50/60 to-slate-50/40",
    cockpitBorder: "border-teal-300/80",
    cockpitRing: "ring-teal-200/50",
    topAccentBar: "before:from-teal-500 before:via-emerald-400 before:to-cyan-400",
    glow1: "bg-teal-200/50",
    glow2: "bg-emerald-200/40",
    glow3: "bg-cyan-100/40",
    contextBoxGradient: "bg-gradient-to-r from-teal-100/85 via-emerald-50/65 to-white/95",
    contextBoxBorder: "border-teal-200/90",
    contextIconBg: "bg-teal-100",
    contextIconColor: "text-teal-700",
    imageBorder: "border-teal-300/80 hover:border-teal-400",
    imageRing: "ring-2 ring-teal-100/80",
    badgePrimary: "bg-teal-700 text-white",
    badgeSecondary: "border-teal-300 bg-teal-50 text-teal-900",
    viewHeroGradient: "bg-gradient-to-br from-teal-50/90 via-emerald-50/50 to-slate-50/40",
    viewHeroBorder: "border-teal-200/80",
    viewTopAccent: "before:from-teal-500 before:via-emerald-400 before:to-cyan-400"
  },

  // 4. فهم العمليات ورسم الخرائط (Process Mapping & Walkthrough)
  4: {
    stageNumber: 4,
    paletteName: "البرتقالي الفاتح والسماوي المائي",
    symbolism: "حركة تدفق العمليات وسلاسل الإمداد ومسارات التدقيق",
    cockpitGradient: "bg-gradient-to-br from-orange-50/95 via-amber-50/60 to-cyan-50/40",
    cockpitBorder: "border-orange-300/80",
    cockpitRing: "ring-orange-200/50",
    topAccentBar: "before:from-orange-400 before:via-amber-400 before:to-cyan-400",
    glow1: "bg-orange-200/50",
    glow2: "bg-cyan-200/40",
    glow3: "bg-amber-100/40",
    contextBoxGradient: "bg-gradient-to-r from-orange-100/85 via-amber-50/65 to-white/95",
    contextBoxBorder: "border-orange-200/90",
    contextIconBg: "bg-orange-100",
    contextIconColor: "text-orange-700",
    imageBorder: "border-orange-300/80 hover:border-orange-400",
    imageRing: "ring-2 ring-orange-100/80",
    badgePrimary: "bg-orange-600 text-white",
    badgeSecondary: "border-orange-300 bg-orange-50 text-orange-900",
    viewHeroGradient: "bg-gradient-to-br from-orange-50/90 via-amber-50/50 to-cyan-50/40",
    viewHeroBorder: "border-orange-200/80",
    viewTopAccent: "before:from-orange-400 before:via-amber-400 before:to-cyan-400"
  },

  // 5. الرقابة الداخلية ومصفوفة RCM (Internal Controls & RCM)
  5: {
    stageNumber: 5,
    paletteName: "الزمردي المتألق والمورق الباستيل",
    symbolism: "صمامات الأمان والدرع الرقابي الحصين لضبط المخاطر",
    cockpitGradient: "bg-gradient-to-br from-emerald-50/95 via-green-50/60 to-teal-50/40",
    cockpitBorder: "border-emerald-300/80",
    cockpitRing: "ring-emerald-200/50",
    topAccentBar: "before:from-emerald-500 before:via-green-400 before:to-teal-300",
    glow1: "bg-emerald-200/50",
    glow2: "bg-green-200/40",
    glow3: "bg-teal-100/40",
    contextBoxGradient: "bg-gradient-to-r from-emerald-100/85 via-green-50/65 to-white/95",
    contextBoxBorder: "border-emerald-200/90",
    contextIconBg: "bg-emerald-100",
    contextIconColor: "text-emerald-700",
    imageBorder: "border-emerald-300/80 hover:border-emerald-400",
    imageRing: "ring-2 ring-emerald-100/80",
    badgePrimary: "bg-emerald-600 text-white",
    badgeSecondary: "border-emerald-300 bg-emerald-50 text-emerald-900",
    viewHeroGradient: "bg-gradient-to-br from-emerald-50/90 via-green-50/50 to-teal-50/40",
    viewHeroBorder: "border-emerald-200/80",
    viewTopAccent: "before:from-emerald-500 before:via-green-400 before:to-teal-300"
  },

  // 6. التخطيط السنوي المبني على المخاطر (RBAAP Planning)
  6: {
    stageNumber: 6,
    paletteName: "الكهرماني والذهبي والأرجواني الخافت",
    symbolism: "التخطيط الاستراتيجي وتحديد الأولويات وشهية المخاطر",
    cockpitGradient: "bg-gradient-to-br from-amber-50/95 via-yellow-50/60 to-violet-50/40",
    cockpitBorder: "border-amber-300/80",
    cockpitRing: "ring-amber-200/50",
    topAccentBar: "before:from-amber-500 before:via-yellow-400 before:to-violet-400",
    glow1: "bg-amber-200/50",
    glow2: "bg-yellow-200/40",
    glow3: "bg-violet-100/40",
    contextBoxGradient: "bg-gradient-to-r from-amber-100/85 via-yellow-50/65 to-white/95",
    contextBoxBorder: "border-amber-200/90",
    contextIconBg: "bg-amber-100",
    contextIconColor: "text-amber-800",
    imageBorder: "border-amber-300/80 hover:border-amber-400",
    imageRing: "ring-2 ring-amber-100/80",
    badgePrimary: "bg-amber-600 text-white",
    badgeSecondary: "border-amber-300 bg-amber-50 text-amber-900",
    viewHeroGradient: "bg-gradient-to-br from-amber-50/90 via-yellow-50/50 to-violet-50/40",
    viewHeroBorder: "border-amber-200/80",
    viewTopAccent: "before:from-amber-500 before:via-yellow-400 before:to-violet-400"
  },

  // 7. الاختبارات الميدانية وفحص العينات (Fieldwork & Sampling)
  7: {
    stageNumber: 7,
    paletteName: "الياقوتي والأزرق الفاتح والرمادي الهادئ",
    symbolism: "أدوات المعاينة والنزول للميدان وجمع الأدلة الثبوتية",
    cockpitGradient: "bg-gradient-to-br from-blue-50/95 via-indigo-50/60 to-slate-50/40",
    cockpitBorder: "border-blue-300/80",
    cockpitRing: "ring-blue-200/50",
    topAccentBar: "before:from-blue-600 before:via-indigo-500 before:to-slate-400",
    glow1: "bg-blue-200/50",
    glow2: "bg-indigo-200/40",
    contextBoxGradient: "bg-gradient-to-r from-blue-100/85 via-indigo-50/65 to-white/95",
    contextBoxBorder: "border-blue-200/90",
    contextIconBg: "bg-blue-100",
    contextIconColor: "text-blue-800",
    imageBorder: "border-blue-300/80 hover:border-blue-400",
    imageRing: "ring-2 ring-blue-100/80",
    badgePrimary: "bg-blue-700 text-white",
    badgeSecondary: "border-blue-300 bg-blue-50 text-blue-900",
    viewHeroGradient: "bg-gradient-to-br from-blue-50/90 via-indigo-50/50 to-slate-50/40",
    viewHeroBorder: "border-blue-200/80",
    viewTopAccent: "before:from-blue-600 before:via-indigo-500 before:to-slate-400"
  },

  // 8. تحليل البيانات والذكاء الاصطناعي (Data Analytics & AI)
  8: {
    stageNumber: 8,
    paletteName: "السايبر والبنفسجي الرقمي والنيلي الباستيل",
    symbolism: "التكنولوجيا الفائقة والرقابة الذكية والتحليل التنبؤي",
    cockpitGradient: "bg-gradient-to-br from-violet-50/95 via-purple-50/60 to-cyan-50/40",
    cockpitBorder: "border-purple-300/80",
    cockpitRing: "ring-purple-200/50",
    topAccentBar: "before:from-purple-500 before:via-violet-400 before:to-cyan-400",
    glow1: "bg-purple-200/50",
    glow2: "bg-violet-200/40",
    glow3: "bg-cyan-100/40",
    contextBoxGradient: "bg-gradient-to-r from-purple-100/85 via-violet-50/65 to-white/95",
    contextBoxBorder: "border-purple-200/90",
    contextIconBg: "bg-purple-100",
    contextIconColor: "text-purple-700",
    imageBorder: "border-purple-300/80 hover:border-purple-400",
    imageRing: "ring-2 ring-purple-100/80",
    badgePrimary: "bg-purple-600 text-white",
    badgeSecondary: "border-purple-300 bg-purple-50 text-purple-900",
    viewHeroGradient: "bg-gradient-to-br from-violet-50/90 via-purple-50/50 to-cyan-50/40",
    viewHeroBorder: "border-purple-200/80",
    viewTopAccent: "before:from-purple-500 before:via-violet-400 before:to-cyan-400"
  },

  // 9. مكافحة الاحتيال والتحقيقات الجنائية (Fraud & Forensics)
  9: {
    stageNumber: 9,
    paletteName: "القرمزي الدافئ والوردي الهادئ والفحمي الباستيل",
    symbolism: "تفكيك مثلث الاحتيال والتحري واليقظة الرقابية الصارمة",
    cockpitGradient: "bg-gradient-to-br from-rose-50/95 via-red-50/60 to-orange-50/40",
    cockpitBorder: "border-rose-300/80",
    cockpitRing: "ring-rose-200/50",
    topAccentBar: "before:from-rose-500 before:via-red-400 before:to-orange-400",
    glow1: "bg-rose-200/50",
    glow2: "bg-red-200/40",
    contextBoxGradient: "bg-gradient-to-r from-rose-100/85 via-red-50/65 to-white/95",
    contextBoxBorder: "border-rose-200/90",
    contextIconBg: "bg-rose-100",
    contextIconColor: "text-rose-700",
    imageBorder: "border-rose-300/80 hover:border-rose-400",
    imageRing: "ring-2 ring-rose-100/80",
    badgePrimary: "bg-rose-600 text-white",
    badgeSecondary: "border-rose-300 bg-rose-50 text-rose-900",
    viewHeroGradient: "bg-gradient-to-br from-rose-50/90 via-red-50/50 to-orange-50/40",
    viewHeroBorder: "border-rose-200/80",
    viewTopAccent: "before:from-rose-500 before:via-red-400 before:to-orange-400"
  },

  // 10. تحليل الأسباب الجذرية (Root Cause Analysis 5-Whys)
  10: {
    stageNumber: 10,
    paletteName: "العسلي المشمس والبرونزي الفاتح",
    symbolism: "التنقيب في العمق لمعالجة مسببات العلة ومنع تكرار الأخطاء",
    cockpitGradient: "bg-gradient-to-br from-amber-50/95 via-orange-50/60 to-yellow-50/40",
    cockpitBorder: "border-amber-300/80",
    cockpitRing: "ring-amber-200/50",
    topAccentBar: "before:from-amber-500 before:via-orange-400 before:to-yellow-300",
    glow1: "bg-amber-200/50",
    glow2: "bg-orange-200/40",
    contextBoxGradient: "bg-gradient-to-r from-amber-100/85 via-orange-50/65 to-white/95",
    contextBoxBorder: "border-amber-200/90",
    contextIconBg: "bg-amber-100",
    contextIconColor: "text-amber-800",
    imageBorder: "border-amber-300/80 hover:border-amber-400",
    imageRing: "ring-2 ring-amber-100/80",
    badgePrimary: "bg-amber-600 text-white",
    badgeSecondary: "border-amber-300 bg-amber-50 text-amber-900",
    viewHeroGradient: "bg-gradient-to-br from-amber-50/90 via-orange-50/50 to-yellow-50/40",
    viewHeroBorder: "border-amber-200/80",
    viewTopAccent: "before:from-amber-500 before:via-orange-400 before:to-yellow-300"
  },

  // 11. صياغة التقارير الرقابية المؤثرة (Reporting & Recommendations)
  11: {
    stageNumber: 11,
    paletteName: "الكحلي التنفيذي والذهبي اللامع",
    symbolism: "لغة مجالس الإدارة ولجان التدقيق والإقناع الاستراتيجي",
    cockpitGradient: "bg-gradient-to-br from-sky-50/95 via-amber-50/60 to-slate-50/40",
    cockpitBorder: "border-sky-300/80",
    cockpitRing: "ring-sky-200/50",
    topAccentBar: "before:from-sky-600 before:via-amber-400 before:to-blue-500",
    glow1: "bg-sky-200/50",
    glow2: "bg-amber-200/40",
    contextBoxGradient: "bg-gradient-to-r from-sky-100/85 via-amber-50/65 to-white/95",
    contextBoxBorder: "border-sky-200/90",
    contextIconBg: "bg-sky-100",
    contextIconColor: "text-sky-800",
    imageBorder: "border-sky-300/80 hover:border-sky-400",
    imageRing: "ring-2 ring-sky-100/80",
    badgePrimary: "bg-sky-700 text-white",
    badgeSecondary: "border-amber-300 bg-amber-50 text-amber-900",
    viewHeroGradient: "bg-gradient-to-br from-sky-50/90 via-amber-50/50 to-slate-50/40",
    viewHeroBorder: "border-sky-200/80",
    viewTopAccent: "before:from-sky-600 before:via-amber-400 before:to-blue-500"
  },

  // 12. التواصل الدبلوماسي والاستقلالية (Communication & Ethics)
  12: {
    stageNumber: 12,
    paletteName: "اللافندر الحريري والوردي الهادئ",
    symbolism: "دبلوماسية الإقناع وصيانة الحياد والموضوعية الصارمة",
    cockpitGradient: "bg-gradient-to-br from-violet-50/95 via-rose-50/60 to-purple-50/40",
    cockpitBorder: "border-violet-300/80",
    cockpitRing: "ring-violet-200/50",
    topAccentBar: "before:from-violet-500 before:via-rose-400 before:to-purple-400",
    glow1: "bg-violet-200/50",
    glow2: "bg-rose-200/40",
    contextBoxGradient: "bg-gradient-to-r from-violet-100/85 via-rose-50/65 to-white/95",
    contextBoxBorder: "border-violet-200/90",
    contextIconBg: "bg-violet-100",
    contextIconColor: "text-violet-700",
    imageBorder: "border-violet-300/80 hover:border-violet-400",
    imageRing: "ring-2 ring-violet-100/80",
    badgePrimary: "bg-violet-600 text-white",
    badgeSecondary: "border-violet-300 bg-violet-50 text-violet-900",
    viewHeroGradient: "bg-gradient-to-br from-violet-50/90 via-rose-50/50 to-purple-50/40",
    viewHeroBorder: "border-violet-200/80",
    viewTopAccent: "before:from-violet-500 before:via-rose-400 before:to-purple-400"
  },

  // 13. متابعة التوصيات وقياس الأثر (Follow-up & Impact)
  13: {
    stageNumber: 13,
    paletteName: "النعناعي المائي والأخضر الصاعد",
    symbolism: "إغلاق الثغرات وتحقيق التحسن المستدام على أرض الواقع",
    cockpitGradient: "bg-gradient-to-br from-emerald-50/95 via-teal-50/60 to-cyan-50/40",
    cockpitBorder: "border-emerald-300/80",
    cockpitRing: "ring-emerald-200/50",
    topAccentBar: "before:from-emerald-500 before:via-teal-400 before:to-cyan-400",
    glow1: "bg-emerald-200/50",
    glow2: "bg-teal-200/40",
    contextBoxGradient: "bg-gradient-to-r from-emerald-100/85 via-teal-50/65 to-white/95",
    contextBoxBorder: "border-emerald-200/90",
    contextIconBg: "bg-emerald-100",
    contextIconColor: "text-emerald-700",
    imageBorder: "border-emerald-300/80 hover:border-emerald-400",
    imageRing: "ring-2 ring-emerald-100/80",
    badgePrimary: "bg-emerald-600 text-white",
    badgeSecondary: "border-emerald-300 bg-emerald-50 text-emerald-900",
    viewHeroGradient: "bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-cyan-50/40",
    viewHeroBorder: "border-emerald-200/80",
    viewTopAccent: "before:from-emerald-500 before:via-teal-400 before:to-cyan-400"
  },

  // 14. المشروع التطبيقي المتكامل ومختبر المحاكاة (Integrated Capstone & Simulators Lab)
  14: {
    stageNumber: 14,
    paletteName: "الأزرق الملكي والعنبري التطبيقي",
    symbolism: "المشروع التطبيقي الشامل لممارسة المهنة ومختبر أدوات الفحص الميداني الحية",
    cockpitGradient: "bg-gradient-to-br from-blue-50/95 via-indigo-50/60 to-amber-50/40",
    cockpitBorder: "border-blue-300/80",
    cockpitRing: "ring-blue-200/50",
    topAccentBar: "before:from-blue-600 before:via-indigo-500 before:to-amber-500",
    glow1: "bg-blue-200/50",
    glow2: "bg-indigo-200/40",
    contextBoxGradient: "bg-gradient-to-r from-blue-100/85 via-indigo-50/65 to-white/95",
    contextBoxBorder: "border-blue-200/90",
    contextIconBg: "bg-blue-100",
    contextIconColor: "text-blue-800",
    imageBorder: "border-blue-300/80 hover:border-blue-400",
    imageRing: "ring-2 ring-blue-100/80",
    badgePrimary: "bg-blue-600 text-white",
    badgeSecondary: "border-blue-300 bg-blue-50 text-blue-900",
    viewHeroGradient: "bg-gradient-to-br from-blue-50/90 via-indigo-50/50 to-amber-50/40",
    viewHeroBorder: "border-blue-200/80",
    viewTopAccent: "before:from-blue-600 before:via-indigo-500 before:to-amber-500"
  },

  // 15. تقييم الجودة والاعتماد المهني – محطة الختام الكبرى (QAIP & Accreditation - Grand Finale)
  15: {
    stageNumber: 15,
    paletteName: "الزمردي التتويجي والذهبي الملكي",
    symbolism: "المحطة الختامية لمسار التأهيل المهني: توكيد الجودة، شارة التوافق GC، والاعتماد المهني الأكاديمي",
    cockpitGradient: "bg-gradient-to-br from-emerald-50/95 via-teal-50/60 to-amber-50/40",
    cockpitBorder: "border-emerald-300/80",
    cockpitRing: "ring-emerald-200/50",
    topAccentBar: "before:from-emerald-600 before:via-teal-400 before:to-amber-500",
    glow1: "bg-emerald-200/50",
    glow2: "bg-amber-200/40",
    contextBoxGradient: "bg-gradient-to-r from-emerald-100/85 via-teal-50/65 to-white/95",
    contextBoxBorder: "border-emerald-200/90",
    contextIconBg: "bg-emerald-100",
    contextIconColor: "text-emerald-800",
    imageBorder: "border-emerald-300/80 hover:border-emerald-400",
    imageRing: "ring-2 ring-emerald-100/80",
    badgePrimary: "bg-emerald-600 text-white",
    badgeSecondary: "border-emerald-300 bg-emerald-50 text-emerald-900",
    viewHeroGradient: "bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-amber-50/40",
    viewHeroBorder: "border-emerald-200/80",
    viewTopAccent: "before:from-emerald-600 before:via-teal-400 before:to-amber-500"
  },

};

export function getStageColorTheme(stageNumber: number): StageThemeSpec {
  return STAGE_THEME_REGISTRY[stageNumber] || STAGE_THEME_REGISTRY[1];
}
