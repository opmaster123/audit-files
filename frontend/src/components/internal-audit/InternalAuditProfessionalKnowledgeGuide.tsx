// src/components/internal-audit/InternalAuditProfessionalKnowledgeGuide.tsx
// Comprehensive Pedagogical Guide for Step 2: Foundation of Professional Knowledge
// (تأسيس المعرفة المهنية: المهارات والثقافة المهنية، المعايير الدولية للمراجعة الداخلية، الحوكمة، إدارة المخاطر، وأطر الرقابة)
// Fully aligned with IIA Global Internal Audit Standards (GIAS 2024), COSO Internal Control (2013) & ERM (2017),
// the IIA Three Lines Model (2020), and Corporate Governance & ISO 19011/31000 Frameworks.

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Award,
  Scale,
  ShieldCheck,
  CheckSquare,
  Compass,
  BrainCircuit,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Copy,
  Lightbulb,
  AlertTriangle,
  Workflow,
  FileText,
  Layers,
  Target,
  Rocket,
  Eye,
  HelpCircle,
  Briefcase,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Download,
  Check,
  ExternalLink,
  TrendingUp,
  XCircle,
  Plus,
  SlidersHorizontal,
  BarChart3,
  Cpu
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import IndependenceEthicsSimulator from "./IndependenceEthicsSimulator";

// ---------------------------------------------------------------------------
// DATA DEFINITIONS & EDUCATIONAL CONTENT
// ---------------------------------------------------------------------------

export interface KnowledgeAxis {
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: React.ElementType;
  coreConcept: string;
  whyItMatters: string;
  keyCompetencies: string[];
  practicalApplication: string[];
  deliverable: string;
  iiaStandardRef: string;
  cosoRef: string;
  goldenRule: string;
}

export const PROFESSIONAL_KNOWLEDGE_AXES: KnowledgeAxis[] = [
  {
    number: 1,
    title: "التحليل المعمق للمجالات الخمسة والمبادئ الـ 15 وأدلة التوافق (GIAS 2024 Deep Dive & Conformance)",
    shortTitle: "المعايير وأدلة التوافق",
    subtitle: "متطلبات الإلزام والإرشاد، أدلة التوافق الخمسة عشر، وجاهزية برنامج توكيد الجودة (QAIP)",
    icon: Scale,
    coreConcept: "تفكيك البنية المعيارية المحدثة لـ GIAS 2024 الصادرة عن معهد IIA، مع التركيز على أدلة التوافق الإلزامية (Evidence of Conformance) المحددة لكل مبدأ والجاهزية للتقييم الخارجي المستقل.",
    whyItMatters: "المعايير هي المرجع الحاكم الذي يحمي تقارير المراجع من أي طعن تنفيذي؛ واستيفاء أدلة التوافق المحددة دولياً شرط إلزامي لاجتياز التقييم الخارجي QAIP بدرجة متوافق عاماً (Generally Conforms).",
    keyCompetencies: [
      "تفكيك المبادئ الـ 15 عبر المجالات الخمسة خصوصاً المجال الرابع (إدارة النشاط) والمجال الخامس (التنفيذ الميداني).",
      "استيفاء وتوثيق أدلة التوافق المحددة دولياً (Evidence of Conformance) داخل كل ورقة عمل.",
      "تطبيق آليات التقييم الداخلي المستمر والمراجعة الإشرافية الإلزامية على 100% من أوراق العمل.",
      "إعداد ملفات التقييم الخارجي المستقل الدوري كل 5 سنوات وإدارة فجوات عدم التوافق."
    ],
    practicalApplication: [
      "مواءمة دليل سياسات وإجراءات المراجعة بالمنشأة مع نصوص المعايير الـ 52 الحديثة وقوائم شواهد التوافق.",
      "تضمين مصفوفة RCM ومعايير تحديد حجم العينة الإلزامية كدليل توافق للمجال الخامس.",
      "إجراء تقييم ذاتي دوري لمطابقة أعمال الفحص مع متطلبات المعايير الميدانية لبرنامج QAIP.",
      "إعداد مؤشرات أداء سنوية كمية ونوعية لكفاءة وجودة خدمات المراجعة وفق معيار GIAS 12.2."
    ],
    deliverable: "سجل مواءمة المعايير العالمية وملف أدلة التوافق الإلزامية الـ 15 لبرنامج QAIP",
    iiaStandardRef: "IIA GIAS 2024: All 5 Domains (15 Principles) & Standard 12.1 (QAIP)",
    cosoRef: "COSO Framework Alignment & Governance Integration",
    goldenRule: "المعيار ليس مجرد نص نظري بل وثيقة إثبات رقمية إلزامية تثبت التوافق في أوراق العمل."
  },
  {
    number: 2,
    title: "هندسة الضوابط الرقابية وضوابط تقنية المعلومات (COSO Controls Engineering & ITGC)",
    shortTitle: "هندسة الضوابط و ITGC",
    subtitle: "الضوابط المانعة والكاشفة، ضوابط النظم العامة ITGC، والضوابط التطبيقية المؤتمتة وفصل المهام في ERP",
    icon: Cpu,
    coreConcept: "الانتقال من الفحص الشكلي للسياسات إلى الهندسة التقنية الدقيقة للضوابط: اختبار ضوابط تقنية المعلومات العامة (ITGC) لإدارة الوصول والتغييرات والعمليات، والضوابط التطبيقية المؤتمتة ومصفوفة الفصل الآلي للمهام (Automated SoD).",
    whyItMatters: "في البيئات الرقمية الحديثة، تنهار أقوى السياسات الإدارية إذا كانت ضوابط تقنية المعلومات العامة مخترقة؛ فامتلاك مستخدم لصلاحيات تعديل الجداول في الإنتاج يمكّنه من تعطيل كافة الضوابط بضغطة زر.",
    keyCompetencies: [
      "التفرقة الإجرائية الميدانية بين الضوابط المانعة (Preventive) والكاشفة (Detective) والتصحيحية.",
      "فحص ضوابط إدارة الوصول المنطقي (Logical Access) ومراجعة حسابات المسؤولين المميزين (Superusers).",
      "اختبار ضوابط إدارة التغييرات البرمجية (Change Management) وفصل بيئات التطوير عن الإنتاج الحية.",
      "اختبار الضوابط التطبيقية المؤتمتة: المطابقة الثلاثية الآلية (3-Way Matching) ومصفوفة SoD في ERP."
    ],
    practicalApplication: [
      "مراجعة تقارير صلاحيات المستخدمين المميزين في ERP والتحقق من إلغاء حسابات الموظفين المنتهية خدماتهم فوراً.",
      "فحص عينة من تعديلات الأكواد في بيئة الإنتاج والتحقق من موافقة لجنة إدارة التغيير (CAB).",
      "تنفيذ اختبار تتبع (Walkthrough) لمحاولة إدخال فاتورة شراء تتجاوز أمر الشراء بنسبة تسامح محددة واختبار صد النظام لها.",
      "تشغيل مسح آلي لكشف تعارض الصلاحيات الممنوحة للمستخدمين (SoD Conflicts)."
    ],
    deliverable: "دليل ومصفوفة تقييم ضوابط ITGC والضوابط التطبيقية المؤتمتة وفصل المهام",
    iiaStandardRef: "COSO 2013 (Principles 10, 11, 12) • GIAS Standard 14.1 • COBIT 2019",
    cosoRef: "COSO IC: Component 3 - Control Activities (IT General & Application Controls)",
    goldenRule: "الضوابط الآلية أقوى من التواقيع الورقية؛ لكنها تنهار إذا كانت ضوابط الوصول والتغيير مخترقة."
  },
  {
    number: 3,
    title: "الإجراءات التحليلية الميدانية واكتشاف المؤشرات الشاذة (Analytical Procedures & Anomaly Detection)",
    shortTitle: "الفحص التحليلي ومؤشرات التحذير المبكر",
    subtitle: "تحليل الاتجاهات، النسب المالية والتشغيلية، بناء التوقعات المستقلة، واستخراج مؤشرات التحذير المبكر (Red Flags)",
    icon: BarChart3,
    coreConcept: "توظيف الأدوات التحليلية الكمية لمسح مليارات المعاملات، ورصد القفزات والانحرافات غير المبررة، وبناء التوقعات المستقلة لاستهداف مناطق الخطر المرتفع وتطبيق قانون بنفورد ورصد تجزئة المعاملات.",
    whyItMatters: "الأرقام تكذب عندما تُقرأ منفردة، لكنها تعترف بالحقيقة عندما تقارن بالاتجاهات ومؤشرات التشغيل المستقلة؛ فالفحص التحليلي الذكي يكشف التلاعب والاحتيال الذي تعجز العينات العشوائية عن رصده.",
    keyCompetencies: [
      "تحليل الاتجاهات الشهري والربعي والمقارنة بالسنوات السابقة لتحديد القفزات غير المنطقية.",
      "تحليل النسب المالية والتشغيلية (معدل دوران المخزون، DSO، الهامش الربحي) والمقارنة ببيانات القطاع.",
      "بناء التوقعات المستقلة (Independent Expectations) استناداً للبيانات التشغيلية غير المالية ومقارنتها بالدفاتر.",
      "استخراج مؤشرات التحذير المبكر (Red Flags) وتطبيق قانون بنفورد وفحص تجزئة المعاملات للالتفاف على الصلاحيات."
    ],
    practicalApplication: [
      "مقارنة استهلاك المواد الخام والكهرباء وساعات تشغيل الآلات بحجم المبيعات المسجلة لكشف المبيعات الوهمية.",
      "تحديد العمليات التي تقل قليلاً عن سقف صلاحية الاعتماد (Transaction Splitting) وفحص مبرراتها.",
      "رصد القيود اليدوية المسجلة في عطلات نهاية الأسبوع أو في ساعات متأخرة من الليل قبل إغلاق الفترة المالية.",
      "التحقيق في الانحرافات التي تتجاوز حد الأهمية النسبية وطلب أدلة الأثر الحجمي والاقتراني."
    ],
    deliverable: "مذكرة نتائج الفحص التحليلي الأولي وسجل المؤشرات الشاذة ومؤشرات التحذير المبكر (Red Flags)",
    iiaStandardRef: "IIA GIAS Standard 14.1 (التحليلات والفحص الجوهري) • معيار ISA 520",
    cosoRef: "COSO IC: Component 2 - Risk Assessment & Analysis",
    goldenRule: "قارن البيانات المالية بالبيانات التشغيلية المستقلة؛ التناقض بينهما هو الخيط الأول لكشف الخلل."
  },
  {
    number: 4,
    title: "الشك المهني التطبيقي وتثليث الأدلة ومقابلة القرائن (Applied Skepticism & Evidence Triangulation)",
    shortTitle: "تثليث الأدلة والقرائن الرقمية",
    subtitle: "بروتوكول تثليث الأدلة الميدانية، مطابقة الإفادات مع السجلات الرقمية، وتتبع سجلات التدقيق (Audit Logs)",
    icon: BrainCircuit,
    coreConcept: "الارتقاء بمفهوم الشك المهني من مجرد مبدأ أخلاقي نظري إلى بروتوكول فحص ميداني تطبيقي: تطبيق منهجية 'تثليث الأدلة' لمقابلة الإفادات الإدارية بالسجلات الرقمية المباشرة وقرائن الأطراف المستقلة واختبار الفرضيات البديلة.",
    whyItMatters: "الاعتماد المنفرد على الإفادات الشفهية أو النسخ الضوئية يعرض تقارير المراجع للتشكيك والنقض؛ بينما تثليث الأدلة يحصن النتائج بالدليل الرقمي القطعي الذي لا يقبل الجدال.",
    keyCompetencies: [
      "تطبيق قاعدة عدم الاعتماد على مصدر مفرد ومقابلة الأضلاع الثلاثة: الإفادة + السجل الرقمي + المستند المستقل.",
      "فحص سجلات التدقيق الرقمية (Audit Trails) وحقول التوقيت الزمني (Timestamps) لكشف التعديلات بأثر رجعي.",
      "الحصول على المصادقات والتأكيدات المباشرة من أطراف ثالثة مستقلة دون وساطة الجهة الخاضعة للفحص.",
      "صياغة واختبار الفرضيات البديلة (Alternative Hypothesis Testing) لدحض التبريرات الإدارية الواهية."
    ],
    practicalApplication: [
      "مقارنة تواريخ اعتماد المعاملات بالنظام مع تواريخ المستندات الورقية لكشف الاصطناع بأثر رجعي.",
      "مقابلة أذون الصرف المخزنية بتسجيلات كاميرات المراقبة وتذاكر الميزان الجسري وسجلات بوابات الشاحنات.",
      "صياغة 3 فرضيات بديلة عند حدوث عجز مخزني وفحص كل فرضية بالبيانات المستقلة قبل كتابة الملاحظة.",
      "توثيق شواهد الموثوقية وتفضيل الأدلة الرقمية المباشرة على التقارير اليدوية المفرغة."
    ],
    deliverable: "استمارة بروتوكول تثليث الأدلة وسجل التحقق المستقل من القرائن الرقمية ومصفوفة الفرضيات",
    iiaStandardRef: "IIA GIAS Standard 14.2 (أدلة الإثبات) والمعيار 7.2 (الموضوعية والشك المهني) • ISA 500",
    cosoRef: "COSO IC: Component 5 - Monitoring & Verification",
    goldenRule: "الإفادة الشفهية بداية التحقق وليست دليله؛ وازن دائماً بين ما قيل وما سجله النظام وما أثبته الواقع."
  }
];

// Interactive Skepticism Dilemmas Data
export interface SkepticismDilemma {
  id: number;
  title: string;
  situation: string;
  options: {
    id: string;
    text: string;
    verdict: "correct" | "flawed" | "dangerous";
    feedback: string;
  }[];
  standardExplanation: string;
}

export const SKEPTICISM_DILEMMAS: SkepticismDilemma[] = [
  {
    id: 1,
    title: "موقف الفحص الميداني: تطابق الفواتير مع إفادة المدير المالي",
    situation: "أثناء مراجعة دورة المشتريات، لاحظت 6 فواتير بقيمة 850,000 ريال صادرة من مورد واحد في نفس اليوم وبأرقام متسلسلة. عند سؤال المدير المالي، أجابك بثقة: 'هذا مورد استراتيجي قديم ومعتمد شخصياً من الإدارة، والمشروع كان عاجلاً لذلك تم التجزئة، ولا داعي للتدقيق خلفهم'. كيف تتصرف مهنياً؟",
    options: [
      {
        id: "A",
        text: "الاكتفاء بتفسير المدير المالي واعتباره وثيقة توضيحية لكونه صاحب الصلاحية العليا في الشؤون المالية.",
        verdict: "flawed",
        feedback: "خطأ مهني فادح؛ الإفادات الشفهية وحدها ليست دليلاً كافياً أو موثوقاً بموجب المعايير الدولية."
      },
      {
        id: "B",
        text: "ممارسة الشك المهني الموضوعي: فحص أمر الشراء، بوالص الاستلام بالمخزن، ومطابقة السجل التجاري للمورد والتحقق من عدم وجود تضارب مصالح أو تجزئة متعمدة للتهرب من صلاحية التعميد.",
        verdict: "correct",
        feedback: "تصرف مهني نموذجي مطابق لمعيار GIAS 3.1 و 13.3؛ البحث عن أدلة تعزز أو تدحض التجزئة وفحص الاستلام الفعلي."
      },
      {
        id: "C",
        text: "إبلاغ النيابة العامة فوراً قبل استكمال الفحص الميداني أو جمع الأدلة الكافية.",
        verdict: "dangerous",
        feedback: "تسرع غير مهني؛ المراجع لا يقفز للاتهام الجنائي دون استكمال فحص الأدلة وتوثيق الوقائع بأوراق العمل."
      }
    ],
    standardExplanation: "ينص معيار GIAS 3.1 على أن الشك المهني يلزم المراجع بتقييم الأدلة بحيادية وطلب أدلة توثيقية مستقلة ومترابطة، مع الحذر من تبريرات تجزئة المشتريات للالتفاف على سقوف الصلاحيات (Split Invoicing)."
  },
  {
    id: 2,
    title: "موقف الحوكمة: طلب الرئيس التنفيذي عدم إدراج ملاحظة في التقرير",
    situation: "اكتشفت خلال فحص إدارة المخازن عجزاً غير مبرر بقيمة 300,000 ريال. طلب منك الرئيس التنفيذي ودياً تأجيل إدراج هذه الملاحظة في التقرير المعروض على لجنة المراجعة حتى يتم تسويتها داخلياً بالشهر القادم لحماية سمعة الإدارة. كيف تتصرف؟",
    options: [
      {
        id: "A",
        text: "الموافقة على تأجيلها كإجراء مرن يدعم العلاقة التعاونية مع الإدارة التنفيذية.",
        verdict: "flawed",
        feedback: "انتهاك لمبدأ الموضوعية والاستقلالية والنزاهة، وحجب معلومات جوهرية عن لجنة المراجعة."
      },
      {
        id: "B",
        text: "التمسك بإدراج الملاحظة المدعمة بالأدلة في التقرير الرسمي المرفوع للجنة المراجعة، مع توضيح خطة الإدارة التصحيحية والجدول الزمني لمعالجتها بموضوعية.",
        verdict: "correct",
        feedback: "إجراء معياري سليم؛ التبعية الوظيفية للجنة المراجعة تلزم بالشفافية المطلقة مع إعطاء الإدارة حق بيان خطتها."
      },
      {
        id: "C",
        text: "إلغاء الملاحظة نهائياً واستبدالها بتوصية عامة غير محددة لتجنب الصدام.",
        verdict: "dangerous",
        feedback: "خرق صريح لمدونة قواعد السلوك والأخلاقيات (GIAS Domain 2) يعرض المراجع للمساءلة المهنية والقانونية."
      }
    ],
    standardExplanation: "بموجب المجال الثالث (Domain 3) والمبدأ الثاني (الموضوعية)، لا يجوز لرئيس أو فريق المراجعة الخضوع لأي ضغوط تنفيذية قد تؤثر على شفافية التقارير المقدمة للجنة المراجعة."
  }
];

// COSO Components Breakdown
export const COSO_COMPONENTS_DATA = [
  {
    number: 1,
    name: "البيئة الرقابية (Control Environment)",
    principlesCount: "المبادئ 1 - 5",
    summary: "المناخ العام والنبرة الصادرة من القمة (Tone at the Top)، وقيم النزاهة والهيكل التنظيمي ومسؤوليات مجلس الإدارة ومساءلة الموظفين.",
    keyArtifacts: ["ميثاق السلوك المهني والأخلاقي", "الهيكل التنظيمي المعتمد", "لائحة الحوكمة ومصفوفة الصلاحيات"],
    importanceBadge: "الأساس التأسيسي لكافة المكونات"
  },
  {
    number: 2,
    name: "تقييم المخاطر (Risk Assessment)",
    principlesCount: "المبادئ 6 - 9",
    summary: "تحديد وتقييم المخاطر المعيقة لتحقيق الأهداف المؤسسية، تقييم مخاطر الاحتيال، وتحليل التغيرات الجوهرية المؤثرة على المنشأة.",
    keyArtifacts: ["سجل المخاطر المؤسسي (Risk Register)", "مصفوفة تقييم الاحتيال (Fraud Risk)", "مصفوفة الاحتمالية والأثر"],
    importanceBadge: "محرك توجيه الموارد الرقابية"
  },
  {
    number: 3,
    name: "الأنشطة الرقابية (Control Activities)",
    principlesCount: "المبادئ 10 - 12",
    summary: "السياسات والإجراءات الموضوعة لضمان تخفيض المخاطر إلى المستويات المقبولة، بما يشمل الفصل بين المهام المتعارضة (SOD) والرقابة على نظم التقنية.",
    keyArtifacts: ["مصفوفات RCM", "سياسات الفصل بين المهام (SOD)", "ضوابط تكنولوجيا المعلومات العامة ITGC"],
    importanceBadge: "خطوط الصد والوقاية الميدانية"
  },
  {
    number: 4,
    name: "المعلومات والاتصال (Information & Communication)",
    principlesCount: "المبادئ 13 - 15",
    summary: "تدفق المعلومات الموثوقة والحديثة داخل المنشأة وبين المستويات الإدارية ومجلس الإدارة، وقنوات الإبلاغ عن المخالفات (Whistleblowing).",
    keyArtifacts: ["سياسة الإبلاغ عن المخالفات", "تقارير الأداء والمخاطر الدورية", "لوحات المؤشرات التنفيذية KPI"],
    importanceBadge: "شريان الشفافية وسرعة القرار"
  },
  {
    number: 5,
    name: "أنشطة المتابعة والمراقبة (Monitoring Activities)",
    principlesCount: "المبادئ 16 - 17",
    summary: "التقييمات المستمرة والمستقلة للتأكد من أن المكونات الرقابية الأربعة تعمل بفاعلية، وإبلاغ أوجه القصور للإدارة ولجنة المراجعة لمتابعة إغلاقها.",
    keyArtifacts: ["تقارير المراجعة الداخلية الدورية", "سجل متابعة التوصيات (CAP)", "التقييمات الدورية للرقابة الداخلية"],
    importanceBadge: "صمام الأمان لضمان استدامة الضوابط"
  }
];

// GIAS 2024 5 Domains Structure
export const GIAS_DOMAINS_DATA = [
  {
    id: 1,
    title: "المجال الأول: غرض المراجعة الداخلية (Purpose of Internal Auditing)",
    principles: "بيان الغرض الرسمي للمهنة عالمياً",
    desc: "تعزيز وحماية القيمة المؤسسية للمنظمة من خلال تقديم تأكيد ومشورات واستبصار موضوعي ومبني على المخاطر لتمكين الإدارة ومجلس الإدارة من تحقيق أهدافهم بنجاح واستدامة.",
    badge: "رسالة المهنة"
  },
  {
    id: 2,
    title: "المجال الثاني: الأخلاقيات والمهنية (Ethics and Professionalism)",
    principles: "المبادئ 1 إلى 5: النزاهة، الموضوعية، الكفاءة، العناية المهنية، والسرية",
    desc: "المعايير السلوكية الملزمة لكافة المراجعين الداخليين، مع التركيز على الاستقلالية الفكرية والشك المهني المستمر وحماية أسرار المنظمة وتفادي تعارض المصالح.",
    badge: "الدستور الأخلاقي"
  },
  {
    id: 3,
    title: "المجال الثالث: حوكمة وظيفة المراجعة (Governing the Internal Audit Function)",
    principles: "المبادئ 6 إلى 8: التفويض من المجلس، التمكين الإداري، والإشراف الفعال",
    desc: "المجال الأحدث والأكثر تأثيراً في معايير 2024؛ حيث يحدد بدقة مسؤوليات مجلس الإدارة ولجنة المراجعة في ضمان استقلالية الإدارة، اعتماد الميثاق والموازنة، ودعم رئيس المراجعة.",
    badge: "حوكمة المنشأة والمجلس"
  },
  {
    id: 4,
    title: "المجال الرابع: إدارة وظيفة المراجعة الداخلية (Managing the IA Function)",
    principles: "المبادئ 9 إلى 12: التخطيط الاستراتيجي، الموارد، الجودة QAIP، والتواصل",
    desc: "مسؤوليات الرئيس التنفيذي للمراجعة (CAE) في بناء الخطة السنوية المبنية على المخاطر، استقطاب الكفاءات، واستخدام تقنيات التحليل والذكاء الاصطناعي، وإدارة الجودة.",
    badge: "إدارة العمليات الرقابية"
  },
  {
    id: 5,
    title: "المجال الخامس: أداء خدمات المراجعة الداخلية (Performing IA Services)",
    principles: "المبادئ 13 إلى 15: تخطيط المهمة، تنفيذ الفحص والتوثيق، وصياغة التقارير والمتابعة",
    desc: "الممارسات الميدانية التفصيلية للمهمة الرقابية: تحديد النطاق، صياغة مصفوفة RCM، تنفيذ الاختبارات، جمع الأدلة الكافية والموثوقة، صياغة الملاحظات (5 C's)، وتتبع الإغلاق.",
    badge: "الممارسة الميدانية"
  }
];

// ---------------------------------------------------------------------------
// COSO 17 PRINCIPLES DETAILED SELF-ASSESSMENT DATA
// ---------------------------------------------------------------------------
export interface CosoPrincipleItem {
  id: number;
  componentNum: number;
  componentName: string;
  name: string;
  desc: string;
  testingGuidance: string;
}

export const COSO_17_PRINCIPLES: CosoPrincipleItem[] = [
  // Component 1: Control Environment
  { id: 1, componentNum: 1, componentName: "البيئة الرقابية", name: "الالتزام بالنزاهة والقيم الأخلاقية", desc: "ترسيخ قيم النزاهة والمناخ العام من القمة (Tone at the Top) وميثاق السلوك المهني.", testingGuidance: "فحص إقرارات الإفصاح عن تضارب المصالح وإجراءات التعامل مع البلاغات." },
  { id: 2, componentNum: 1, componentName: "البيئة الرقابية", name: "استقلالية المجلس وممارسة الإشراف", desc: "استقلالية مجلس الإدارة ولجنة المراجعة والإشراف على تطوير وأداء الرقابة الداخلية.", testingGuidance: "مراجعة محاضر لجنة المراجعة وتقاريرها المباشرة للمجلس." },
  { id: 3, componentNum: 1, componentName: "البيئة الرقابية", name: "الهيكل التنظيمي وتحديد الصلاحيات", desc: "تحديد خطوط المسؤولية، الهياكل التنظيمية، ومصفوفة الصلاحيات (DOA) بوضوح.", testingGuidance: "مطابقة الهيكل التنظيمي المعتمد مع الصلاحيات الفعلية الممنوحة بالنظام." },
  { id: 4, componentNum: 1, componentName: "البيئة الرقابية", name: "الالتزام باستقطاب الكفاءات وتطويرها", desc: "استقطاب الموظفين الأكفاء، تدريبهم، والاحتفاظ بهم لدعم أهداف المنشأة.", testingGuidance: "فحص خطط التدريب وتقييم الأداء ومعدل دوران الموظفين في الوظائف الحرجة." },
  { id: 5, componentNum: 1, componentName: "البيئة الرقابية", name: "مساءلة الأفراد عن مسؤولياتهم الرقابية", desc: "إلزام الأفراد بالمسؤولية الكاملة عن أداء الضوابط الرقابية المكلفين بها.", testingGuidance: "فحص مؤشرات الأداء الفردية وربط الحوافز بالالتزام بالضوابط الرقابية." },
  
  // Component 2: Risk Assessment
  { id: 6, componentNum: 2, componentName: "تقييم المخاطر", name: "تحديد أهداف واضحة ومحددة", desc: "صياغة أهداف تشغيلية وإبلاغية ونظامية واضحة تتيح تحديد وتقييم المخاطر المرتبطة بها.", testingGuidance: "مطابقة الخطة الاستراتيجية مع أهداف الإدارات التشغيلية." },
  { id: 7, componentNum: 2, componentName: "تقييم المخاطر", name: "تحديد وتقييم المخاطر على مستوى المنشأة", desc: "تحديد المخاطر عبر كافة الإدارات والعمليات وتحليل احتمالية وأثر كل خطر.", testingGuidance: "فحص سجل المخاطر المؤسسي (ERM Risk Register) ومدى تحديثه دورياً." },
  { id: 8, componentNum: 2, componentName: "تقييم المخاطر", name: "تقييم مخاطر الاحتيال والفساد", desc: "مراعاة احتمالية حدوث الاحتيال المالي والتواطؤ عند تقييم المخاطر الرقابية.", testingGuidance: "فحص مصفوفة تقييم مخاطر الاحتيال وقنوات الإبلاغ السري والخط الساخن." },
  { id: 9, componentNum: 2, componentName: "تقييم المخاطر", name: "تحديد وتحليل التغيرات الجوهرية", desc: "رصد التغيرات في بيئة الأعمال الخارجية والأنظمة والتحول الرقمي المؤثرة على الرقابة.", testingGuidance: "مراجعة تقارير إدارة المخاطر حول التغيرات التنظيمية والتقنية الحديثة." },

  // Component 3: Control Activities
  { id: 10, componentNum: 3, componentName: "الأنشطة الرقابية", name: "اختيار وتطوير الأنشطة الرقابية", desc: "تصميم سياسات وإجراءات تخفض المخاطر إلى مستويات مقبولة تتماشى مع شهية المخاطر.", testingGuidance: "فحص مصفوفات RCM وتحديد الضوابط المانعة والكاشفة لكل عملية." },
  { id: 11, componentNum: 3, componentName: "الأنشطة الرقابية", name: "اختيار وتطوير الضوابط العامة للتقنية (ITGC)", desc: "وضع ضوابط أمن الأنظمة، صلاحيات الوصول، والنسخ الاحتياطي وإدارة التغيير.", testingGuidance: "مراجعة تقارير تدقيق أمن المعلومات واختبارات الاختراق الدورية." },
  { id: 12, componentNum: 3, componentName: "الأنشطة الرقابية", name: "تطبيق الضوابط عبر السياسات والإجراءات", desc: "توثيق السياسات واعتمادها وتطبيقها ومتابعة امتثال الموظفين لها.", testingGuidance: "فحص أدلة الإجراءات التشغيلية المعتمدة وتحديثها في الـ 12 شهراً الماضية." },

  // Component 4: Information & Communication
  { id: 13, componentNum: 4, componentName: "المعلومات والاتصال", name: "استخدام معلومات موثوقة وعالية الجودة", desc: "الحصول على بيانات مالية وتشغيلية دقيقة تدعم اتخاذ القرارات الرقابية.", testingGuidance: "مطابقة تقارير نظم ERP مع السجلات الفرعية والقوائم المالية." },
  { id: 14, componentNum: 4, componentName: "المعلومات والاتصال", name: "التواصل الداخلي الفعال للأهداف والمسؤوليات", desc: "تدفق المعلومات الصاعد والهابط بين الإدارة والموظفين ومجلس الإدارة بوضوح.", testingGuidance: "فحص محاضر الاجتماعات الدورية والتعاميم الإدارية ونشرات التوعية الرقابية." },
  { id: 15, componentNum: 4, componentName: "المعلومات والاتصال", name: "التواصل الخارجي مع الأطراف المعنية", desc: "التواصل الفعال مع الجهات التنظيمية، المساهمين، والعملاء وتلقي الاستفسارات.", testingGuidance: "مراجعة تقارير الإفصاحات للهيئات الرقابية وردود الإدارة على استفسارات المراجع الخارجي." },

  // Component 5: Monitoring Activities
  { id: 16, componentNum: 5, componentName: "المراقبة والمتابعة", name: "إجراء تقييمات مستمرة ودورية", desc: "تنفيذ الفحوصات المستمرة والمراجعة الدورية للتحقق من عمل المكونات الرقابية.", testingGuidance: "فحص خطة المراجعة الداخلية السنوية وتقارير التقييم الذاتي للرقابة CSA." },
  { id: 17, componentNum: 5, componentName: "المراقبة والمتابعة", name: "تقييم وإبلاغ أوجه القصور الرقابي", desc: "إبلاغ الثغرات فوراً للجهات المسؤولة ولجنة المراجعة ومتابعة اتخاذ الإجراء التصحيحي.", testingGuidance: "فحص سجل متابعة الملاحظات (CAP) ونسب الإغلاق في المواعيد المحددة." },
];

// ---------------------------------------------------------------------------
// IPPF 2017 VS GIAS 2024 COMPARISON DATA
// ---------------------------------------------------------------------------
export interface ComparisonItem {
  area: string;
  ippf2017: string;
  gias2024: string;
  significance: string;
}

export const IPPF_VS_GIAS_COMPARISON: ComparisonItem[] = [
  {
    area: "الهيكل العام وتوزيع المعايير",
    ippf2017: "توزيع مفكك: التعريف، المبادئ، مدونة الأخلاقيات، معايير السمات (1000)، ومعايير الأداء (2000).",
    gias2024: "هيكل هرمي موحد يضم 5 مجالات (Domains)، 15 مبدأ، و 52 معياراً ملزماً شاملاً لكل جوانب المهنة.",
    significance: "تبسيط الفهم والرجوع المعياري لكافة المتدربين والممارسين دون تشتت."
  },
  {
    area: "حوكمة وظيفة المراجعة وعلاقة المجلس",
    ippf2017: "اقتصرت التوجيهات على ممارسات رئيس المراجعة (CAE) دون تحديد التزامات صريحة على مجلس الإدارة.",
    gias2024: "استحداث 'المجال الثالث' الذي يحدد التزامات حوكمية إلزامية على مجلس الإدارة ولجنة المراجعة لدعم وتمكين المراجعة.",
    significance: "تعزيز استقلالية المراجعة رسمياً ومنع الإدارة التنفيذية من تقييد صلاحياتها أو موازنتها."
  },
  {
    area: "موقع مدونة قواعد السلوك والأخلاقيات",
    ippf2017: "وثيقة مستقلة ملحقة خارج صلب المعايير التشغيلية الميدانية.",
    gias2024: "دمج الأخلاقيات كـ 'المجال الثاني' ضمن صلب المعايير مع معايير إلزامية صريحة للشك المهني والعناية الواجبة.",
    significance: "اعتبار السلوك المهني والنزاهة جزءاً لا يتجزأ من جودة العمل الميداني اليومي."
  },
  {
    area: "قياس الأداء ومؤشرات الجودة KPIs",
    ippf2017: "اقتصرت على توكيد الجودة QAIP العام دون اشتراط مقاييس أداء محددة.",
    gias2024: "إلزام رئيس المراجعة (معيار 12.2) بوضع مقاييس أداء (KPIs) كمية ونوعية ترفع نتائجها سنوياً للجنة المراجعة.",
    significance: "إثبات القيمة المضافة للمراجعة الداخلية ومساءلتها عن جودة وكفاءة مخرجاتها."
  },
  {
    area: "التحول الرقمي والأمن السيبراني والذكاء الاصطناعي",
    ippf2017: "إشارات عامة ومحدودة لأدوات التقنية بمفهوم تقليدي.",
    gias2024: "إلزام المراجعين بفحص مخاطر أمن المعلومات، استخدام تحليلات البيانات المتقدمة، ومواكبة مخاطر الذكاء الاصطناعي.",
    significance: "تأهيل المراجع لمواكبة بيئة الأعمال الرقمية الحديثة والتحول الرقمي السريع."
  }
];

// ---------------------------------------------------------------------------
// PROPS INTERFACE
// ---------------------------------------------------------------------------
interface InternalAuditProfessionalKnowledgeGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  onNavigateLevel?: (lvl: number) => void;
}

export default function InternalAuditProfessionalKnowledgeGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  onNavigateLevel
}: InternalAuditProfessionalKnowledgeGuideProps) {
  // Selected Dilemma State for Interactive Simulator
  const [selectedDilemmaId, setSelectedDilemmaId] = useState<number>(1);
  const [selectedDilemmaOption, setSelectedDilemmaOption] = useState<string | null>(null);

  // Active COSO Component for Explorer
  const [activeCosoNum, setActiveCosoNum] = useState<number>(1);

  // Active GIAS Domain for Explorer
  const [activeGiasId, setActiveGiasId] = useState<number>(1);

  // Risk Calculator Interactive State
  const [calcLikelihood, setCalcLikelihood] = useState<number>(4); // 1-5
  const [calcImpact, setCalcImpact] = useState<number>(4); // 1-5
  const [calcControlEffectiveness, setCalcControlEffectiveness] = useState<number>(50); // %

  const inherentScore = calcLikelihood * calcImpact; // 1-25
  const residualScore = Math.max(1, Math.round(inherentScore * (1 - calcControlEffectiveness / 100)));

  const inherentLevel = useMemo(() => {
    if (inherentScore >= 16) return { label: "خطر جسيم جداً (Extreme)", badgeClass: "bg-destructive text-destructive-foreground" };
    if (inherentScore >= 10) return { label: "خطر مرتفع (High)", badgeClass: "bg-warning text-warning-foreground" };
    if (inherentScore >= 5) return { label: "خطر متوسط (Medium)", badgeClass: "bg-info text-info-foreground" };
    return { label: "خطر منخفض (Low)", badgeClass: "bg-success text-success-foreground" };
  }, [inherentScore]);

  const residualLevel = useMemo(() => {
    if (residualScore >= 16) return { label: "متبقي جسيم (حرج يتطلب تدخلاً فورياً)", badgeClass: "bg-destructive text-destructive-foreground" };
    if (residualScore >= 10) return { label: "متبقي مرتفع (خطة علاجية عاجلة)", badgeClass: "bg-warning text-warning-foreground" };
    if (residualScore >= 5) return { label: "متبقي متوسط (ضمن النطاق الطبيعي)", badgeClass: "bg-info text-info-foreground" };
    return { label: "متبقي منخفض (ضمن شهية المخاطر)", badgeClass: "bg-success text-success-foreground" };
  }, [residualScore]);

  // Current active dilemma
  const currentDilemma = useMemo(() => {
    return SKEPTICISM_DILEMMAS.find(d => d.id === selectedDilemmaId) || SKEPTICISM_DILEMMAS[0];
  }, [selectedDilemmaId]);

  // Active COSO details
  const currentCoso = useMemo(() => {
    return COSO_COMPONENTS_DATA.find(c => c.number === activeCosoNum) || COSO_COMPONENTS_DATA[0];
  }, [activeCosoNum]);

  // Active GIAS details
  const currentGias = useMemo(() => {
    return GIAS_DOMAINS_DATA.find(g => g.id === activeGiasId) || GIAS_DOMAINS_DATA[0];
  }, [activeGiasId]);

  // Interactive Ethics Simulator State
  const [isEthicsSimulatorOpen, setIsEthicsSimulatorOpen] = useState<boolean>(false);

  // IPPF vs GIAS Comparison View Toggle
  const [showIppfComparison, setShowIppfComparison] = useState<boolean>(true);

  // COSO 17 Principles Interactive Self-Assessment State
  const [cosoAssessmentState, setCosoAssessmentState] = useState<Record<number, "compliant" | "partial" | "deficient">>(() => {
    try {
      const stored = localStorage.getItem("coso_17_principles_progress");
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    const initial: Record<number, "compliant" | "partial" | "deficient"> = {};
    for (let i = 1; i <= 17; i++) {
      initial[i] = i === 11 ? "deficient" : (i === 3 || i === 8 || i === 9 || i === 15) ? "partial" : "compliant";
    }
    return initial;
  });

  const cosoMaturityScore = useMemo(() => {
    let score = 0;
    Object.values(cosoAssessmentState).forEach(st => {
      if (st === "compliant") score += 100;
      else if (st === "partial") score += 50;
    });
    return Math.round(score / 17);
  }, [cosoAssessmentState]);

  const handleUpdatePrinciple = (id: number, status: "compliant" | "partial" | "deficient") => {
    const updated = { ...cosoAssessmentState, [id]: status };
    setCosoAssessmentState(updated);
    try {
      localStorage.setItem("coso_17_principles_progress", JSON.stringify(updated));
    } catch {
      // ignore
    }
    toast.success(`تم تحديث تقييم المبدأ ${id} إلى (${status === "compliant" ? "مطبق بفاعلية" : status === "partial" ? "مطبق جزئياً" : "غير مطبق"})`);
  };

  // Export COSO Assessment to Platform Tool (/coso)
  const handleExportCosoAssessment = () => {
    const payload = {
      evaluatedAt: new Date().toISOString(),
      maturityScore: cosoMaturityScore,
      ratingLabel: cosoMaturityScore >= 80 ? "منظومة رقابة ناضجة وفعالة" : cosoMaturityScore >= 60 ? "تحتاج إلى تحسينات في ضوابط التقنية والمتابعة" : "أوجه قصور جوهرية في الرقابة الداخلية",
      principlesSummary: cosoAssessmentState
    };
    try {
      localStorage.setItem("coso_internal_control_assessment", JSON.stringify(payload));
    } catch {
      // ignore
    }
    toast.success(`تم تصدير نتائج فحص مبادئ COSO بنجاح إلى أداة COSO المعتمدة بالمنصة!`, {
      description: `مؤشر النضج الرقابي المحسوب: ${cosoMaturityScore}% (${payload.ratingLabel}).`,
      action: {
        label: "فتح أداة COSO بالمنصة",
        onClick: () => {
          window.location.href = "/coso?tab=tests";
        }
      }
    });
  };

  // Export Risk Calculation to Platform Risk Register (/risks)
  const [riskTitle, setRiskTitle] = useState<string>("مخاطر تجزئة أوامر الشراء والتهرب من صلاحية التعميد");
  const [riskDept, setRiskDept] = useState<string>("المشتريات وسلاسل الإمداد");

  const handleExportRiskToRegister = () => {
    const newRisk = {
      id: `RSK-${Date.now()}`,
      title: riskTitle,
      department: riskDept,
      category: "تشغيلية",
      standard: "COSO ERM",
      likelihood: calcLikelihood,
      impact: calcImpact,
      inherentScore,
      controlStrength: calcControlEffectiveness,
      residualScore,
      residualLevel: residualLevel.label,
      owner: "مدير عام المشتريات ومسؤول الرقابة",
      treatment: residualScore >= 10 ? "Treat" : "Tolerate",
      exportedAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem("audit_risks_imported") || "[]");
      localStorage.setItem("audit_risks_imported", JSON.stringify([newRisk, ...existing]));
    } catch {
      // ignore
    }

    toast.success(`تم تصدير الخطر بنجاح إلى سجل المخاطر الحي للمنصة (/risks)!`, {
      description: `الخطر [${newRisk.id}] بدرجة متأصل (${inherentScore}) وخطر متبقي (${residualScore}) مسجل الآن في السجل المؤسسي.`,
      action: {
        label: "عرض في سجل المخاطر",
        onClick: () => {
          window.location.href = "/risks";
        }
      }
    });
  };

  // Stage 2 Artifacts & Template Download Engine
  const downloadStageTemplate = (type: "gias" | "coso" | "ethics") => {
    if (type === "gias") {
      const headers = ["Domain ID", "Domain Name", "Principles Count", "Mandatory Requirements", "Compliance Guidance", "Readiness Assessment (Self-Audit)"];
      const rows = GIAS_DOMAINS_DATA.map(d => [
        `"المجال ${d.id}"`,
        `"${d.title.replace(/"/g, '""')}"`,
        `"${d.principles.replace(/"/g, '""')}"`,
        `"${d.badge.replace(/"/g, '""')}"`,
        `"${d.desc.replace(/"/g, '""')}"`,
        `"ممتثل بالكامل (Compliant)"`
      ]);
      const csv = "\uFEFF" + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `IIA_GIAS_2024_Readiness_Matrix_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("تم تحميل مصفوفة تدقيق الجاهزية لمعايير IIA GIAS 2024 بنجاح!");
    } else if (type === "coso") {
      const headers = ["Component Number", "Component Name", "Principle ID", "Principle Title", "Compliance Status", "Testing & Verification Guidance"];
      const rows = COSO_17_PRINCIPLES.map(p => {
        const status = cosoAssessmentState[p.id] || "partial";
        const statusLabel = status === "compliant" ? "مطبق بفاعلية" : status === "partial" ? "مطبق جزئياً" : "غير مطبق (فجوة رقابية)";
        return [
          `"${p.componentNum}"`,
          `"${p.componentName.replace(/"/g, '""')}"`,
          `"مبدأ ${p.id}"`,
          `"${(p.name || (p as any).title || "").replace(/"/g, '""')}"`,
          `"${statusLabel}"`,
          `"${p.testingGuidance.replace(/"/g, '""')}"`
        ];
      });
      const csv = "\uFEFF" + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `COSO_17_Principles_Assessment_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("تم تحميل مصفوفة التقييم الذاتي لمبادئ COSO الـ 17 بنجاح بصيغة CSV!");
    } else if (type === "ethics") {
      const ethicsText = `# ميثاق أخلاقيات المهنة وإقرار الاستقلالية السنوي للمراجعين الداخليين
وفقاً للمجال الثاني من المعايير العالمية IIA GIAS 2024 ولائحة حوكمة الشركات السعودية

## 1. المبادئ الأخلاقية الحاكمة (GIAS Domain II)
1. **النزاهة والصدق (Integrity):** الالتزام بأقصى درجات الصدق والموضوعية في أداء كافة المهام الرقابية ورفض أي ضغوط تؤثر على نتائج الفحص.
2. **الموضوعية وعدم التحيز (Objectivity):** ممارسة التقييم المتوازن وغير المتحيز وعدم السماح للتعارض في المصالح بالتأثير على الحكم المهني.
3. **الكفاءة والعناية المهنية اللازمة (Competence & Due Care):** المحافظة على التعليم المهني المستمر (CPE) ومواكبة أفضل الممارسات الرقابية.
4. **السرية وأمن المعلومات (Confidentiality):** المحافظة على سرية بيانات المنشأة وعدم استغلالها لتحقيق منافع شخصية أو مشاركتها مع أطراف غير مصرح لها.

## 2. إقرار الاستقلالية وعدم تعارض المصالح السنوي
أقر أنا المراجع الداخلي الموقع أدناه بما يلي:
- لم أشارك خلال الـ 12 شهراً الماضية في أي وظيفة تشغيلية أو إدارية تخص الإدارات الخاضعة لمراجعتي.
- ليس لدي أو لأحد أقاربي من الدرجة الأولى أي مصالح مالية أو تجارية مباشرة مع الجهات أو الموردين الذين أقوم بمراجعتهم.
- التزم بالإفصاح الفوري لرئيس المراجعة الداخلية ولجنة المراجعة عن أي موقف قد يثير شبهة تعارض مصالح.

**التاريخ:** ___________________
**اسم المراجع:** ___________________
**التوقيع:** ___________________
**اعتماد رئيس المراجعة الداخلية:** ___________________
`;
      const blob = new Blob([ethicsText], { type: "text/markdown;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Internal_Audit_Code_of_Ethics_Charter.md`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("تم تحميل ميثاق الأخلاقيات وإقرار الاستقلالية السنوي بنجاح!");
    }
  };

  // Total completed axes in this level (Level 2)
  const axesDoneCount = [1, 2, 3, 4].filter(n => completedItems[`level_2_axis_${n}`]).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* ========================================================================= */}
      {/* 1. COCKPIT HEADER: SUMMARY & STATS BAR */}
      {/* ========================================================================= */}
      <div className="p-5 md:p-6 rounded-2xl bg-gradient-to-br from-card via-card to-primary/[0.03] border border-border/80 shadow-sm space-y-4 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/40 text-primary text-xs font-bold gap-1 bg-primary/10 shadow-2xs">
                <BrainCircuit className="w-3.5 h-3.5" />
                <span>المحطة الثانية في رحلة التعلم الرقابي</span>
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono font-bold border border-border/60">
                المعايير الدولية • الحوكمة • المخاطر • الرقابة
              </Badge>
            </div>

            <h2 className="text-xl md:text-2xl font-black text-foreground">
              تأسيس المعرفة المهنية: المهارات، الثقافة الرقابية، والمعايير الدولية
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              تأهيل وتزويد المتدرب بالقاعدة المعرفية والسلوكية المتكاملة لممارسة مهنة المراجعة الداخلية الحديثة:
              استيعاب معايير IIA GIAS 2024 العالمية، أطر الحوكمة ولجان المراجعة، نموذج الخطوط الثلاثة،
              ومنهجية تقييم المخاطر وأطر الرقابة الداخلية (COSO IC & ERM).
            </p>

            {/* Metric counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              <div className="p-3 rounded-xl bg-secondary/40 border border-border/80 text-xs shadow-2xs">
                <span className="text-muted-foreground block text-[10px]">المعايير الدولية 2024:</span>
                <strong className="text-foreground text-sm font-mono font-bold">5 مجالات و 15 مبدأ</strong>
              </div>
              <div className="p-3 rounded-xl bg-secondary/40 border border-border/80 text-xs shadow-2xs">
                <span className="text-muted-foreground block text-[10px]">أطر الرقابة والمخاطر:</span>
                <strong className="text-foreground text-sm font-mono font-bold">إطار COSO IC & ERM</strong>
              </div>
              <div className="p-3 rounded-xl bg-secondary/40 border border-border/80 text-xs shadow-2xs">
                <span className="text-muted-foreground block text-[10px]">الرقابة والتقنية:</span>
                <strong className="text-foreground text-sm font-mono font-bold">ضوابط ITGC والرقابة المؤتمتة</strong>
              </div>
              <div className="p-3 rounded-xl bg-secondary/40 border border-border/80 text-xs shadow-2xs">
                <span className="text-muted-foreground block text-[10px]">نقاط الخبرة المتاحة:</span>
                <strong className="text-success text-sm font-mono font-bold">+200 XP إتقان</strong>
              </div>
            </div>
          </div>

          {/* Gamified progress card */}
          <div className="shrink-0 flex flex-col items-center justify-center p-5 rounded-2xl bg-secondary/30 border border-border/80 text-center space-y-3 min-w-[210px] shadow-xs relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center shadow-xs">
              <Scale className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-xl font-black text-foreground font-mono">
                {axesDoneCount} / 4 مكتمل
              </div>
              <p className="text-xs text-muted-foreground">محاور المعرفة المهنية</p>
            </div>
            <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden border border-border/80">
              <div
                className="bg-primary h-full transition-all duration-500 rounded-full"
                style={{ width: `${(axesDoneCount / 4) * 100}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-primary font-bold">
              {axesDoneCount === 4 ? "تم استيعاب المحطة بالكامل ✓" : "أكمل المحاور لاكتساب +200 XP"}
            </span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SUB-NAVIGATION TABS DOCK (Gradual Revelation) */}
        {/* ========================================================================= */}
        <div className="p-1.5 rounded-2xl bg-secondary/40 border border-border/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none shadow-2xs relative z-10 mt-3">
          <Button
            type="button"
            onClick={() => setActiveSubNode("skills_culture")}
            variant={activeSubNode === "skills_culture" ? "default" : "ghost"}
            size="sm"
            className={cn(
              "rounded-xl text-xs font-bold gap-2 h-9 px-3.5 cursor-pointer shrink-0 transition-all",
              activeSubNode === "skills_culture" ? "shadow-xs font-black" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
            )}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>1. المهارات والشك المهني والثقافة</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("standards_gias")}
            variant={activeSubNode === "standards_gias" ? "default" : "ghost"}
            size="sm"
            className={cn(
              "rounded-xl text-xs font-bold gap-2 h-9 px-3.5 cursor-pointer shrink-0 transition-all",
              activeSubNode === "standards_gias" ? "shadow-xs font-black" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
            )}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>2. المعايير الدولية IIA GIAS 2024</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("controls_itgc")}
            variant={(activeSubNode === "controls_itgc" || activeSubNode === "governance_lines") ? "default" : "ghost"}
            size="sm"
            className={cn(
              "rounded-xl text-xs font-bold gap-2 h-9 px-3.5 cursor-pointer shrink-0 transition-all",
              (activeSubNode === "controls_itgc" || activeSubNode === "governance_lines") ? "shadow-xs font-black" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
            )}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>3. هندسة الضوابط والرقابة التقنية (ITGC)</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("risk_coso")}
            variant={activeSubNode === "risk_coso" ? "default" : "ghost"}
            size="sm"
            className={cn(
              "rounded-xl text-xs font-bold gap-2 h-9 px-3.5 cursor-pointer shrink-0 transition-all",
              activeSubNode === "risk_coso" ? "shadow-xs font-black" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
            )}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>4. إدارة المخاطر وأطر الرقابة (COSO)</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("axes")}
            variant={activeSubNode === "axes" ? "default" : "ghost"}
            size="sm"
            className={cn(
              "rounded-xl text-xs font-bold gap-2 h-9 px-3.5 cursor-pointer shrink-0 transition-all",
              activeSubNode === "axes" ? "shadow-xs font-black" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
            )}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>5. المحاور التخصصية واختبار الإتقان (+50 XP)</span>
          </Button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: المهارات والثقافة والشك المهني (skills_culture) */}
      {/* ========================================================================= */}
      {activeSubNode === "skills_culture" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          {/* Conceptual Intro */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-primary" />
              <h3 className="text-base font-black text-foreground">
                المهارات الجوهرية وعقلية المراجع الداخلي المحترف
              </h3>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              المراجعة الداخلية ليست مجرد فحص حسابي أو مالي؛ إنها مهنة فكرية نقدية تتطلب مزيجاً متوازناً بين المهارات
              التحليلية، والذكاء التواصلي، والشك المهني الموضوعي، والالتزام الصارم بميثاق الأخلاقيات والسلوك المهني.
            </p>

            {/* 4 Core Pillars of Auditor Mindset */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <Card className="border-border bg-secondary/30 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  1
                </div>
                <h4 className="font-bold text-foreground text-xs">الشك المهني المتوازن (Skepticism)</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  طرح الأسئلة الاستقصائية، عدم قبول التبريرات الظاهرية دون أدلة ثبوتية، ومطابقة الروايات مع المستندات.
                </p>
                <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">معيار GIAS 3.1</Badge>
              </Card>

              <Card className="border-border bg-secondary/30 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  2
                </div>
                <h4 className="font-bold text-foreground text-xs">العناية المهنية الواجبة (Due Care)</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  بذل الحرص والمهارة المتوقعة من مراجع حصيف، وملاءمة حجم العينات والإجراءات مع درجة الأهمية النسبية للخطر.
                </p>
                <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">معيار GIAS 3.2</Badge>
              </Card>

              <Card className="border-border bg-secondary/30 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  3
                </div>
                <h4 className="font-bold text-foreground text-xs">الموضوعية والحياد (Objectivity)</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  اتخاذ الأحكام بناءً على الحقائق فقط دون تحيز، وتجنب أي وضع يمس الاستقلالية أو يشكل تضارب مصالح.
                </p>
                <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">معيار GIAS 2.1</Badge>
              </Card>

              <Card className="border-border bg-secondary/30 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  4
                </div>
                <h4 className="font-bold text-foreground text-xs">الفطنة الرقمية (Digital Acumen)</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  توظيف أدوات تحليل البيانات ونظم ERP والذكاء الاصطناعي لاكتشاف الشذوذ المالي والتكرار بدقة متناهية.
                </p>
                <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">معيار GIAS 4.3</Badge>
              </Card>
            </div>
          </div>

          {/* Interactive Skepticism Dilemma Simulator */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-foreground">
                    محاكي الشك المهني والمواقف السلوكية الواقعية (Skepticism Dilemma Lab)
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground">
                  اختبر ردة فعلك المهنية في مواقف رقابية ميدانية شائكة تتطلب شكاً موضوعياً واستقلالية
                </p>
              </div>

              {/* Dilemma Selector */}
              <div className="flex items-center gap-1.5">
                {SKEPTICISM_DILEMMAS.map((d) => (
                  <Button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setSelectedDilemmaId(d.id);
                      setSelectedDilemmaOption(null);
                    }}
                    variant={selectedDilemmaId === d.id ? "default" : "outline"}
                    size="sm"
                    className="rounded-lg text-xs h-7.5 px-3 cursor-pointer"
                  >
                    سيناريو {d.id}
                  </Button>
                ))}
              </div>
            </div>

            {/* Dilemma Case Box */}
            <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="border-warning/40 text-warning text-[10px] font-bold">
                  حالة ميدانية واقعية #{currentDilemma.id}
                </Badge>
                <span className="text-[11px] text-muted-foreground font-mono">اختبر قرارك</span>
              </div>

              <h4 className="font-bold text-foreground text-sm">{currentDilemma.title}</h4>
              <p className="text-xs text-foreground/90 leading-relaxed bg-card p-3 rounded-xl border border-border">
                {currentDilemma.situation}
              </p>

              {/* Options */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-bold text-foreground block">
                  كيف يجب أن يتصرف المراجع الداخلي بموجب المعايير الدولية والشك المهني؟
                </span>

                <div className="grid grid-cols-1 gap-2">
                  {currentDilemma.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedDilemmaOption(opt.id);
                        if (opt.verdict === "correct") {
                          toast.success("إجابة صحيحة ومطابقة للمعايير الدولية! ✓ (+25 XP)");
                        } else if (opt.verdict === "flawed") {
                          toast.error("قرار مهني ضعيف، راجع التفسير المعياري.");
                        } else {
                          toast.error("تصرف خطير وغير منضبط مهنياً!");
                        }
                      }}
                      className={cn(
                        "p-3 rounded-xl border text-right transition-all cursor-pointer text-xs flex items-start gap-2.5",
                        selectedDilemmaOption === opt.id
                          ? opt.verdict === "correct"
                            ? "border-success bg-success/10 text-foreground font-bold"
                            : "border-destructive bg-destructive/10 text-foreground"
                          : "border-border bg-card text-foreground hover:bg-secondary/60 hover:border-border/80"
                      )}
                    >
                      <span className={cn(
                        "w-5 h-5 rounded-md flex items-center justify-center shrink-0 font-mono text-[10px] font-bold mt-0.5",
                        selectedDilemmaOption === opt.id
                          ? opt.verdict === "correct"
                            ? "bg-success text-success-foreground"
                            : "bg-destructive text-destructive-foreground"
                          : "bg-secondary text-muted-foreground"
                      )}>
                        {opt.id}
                      </span>
                      <div className="space-y-1">
                        <p className="leading-relaxed">{opt.text}</p>
                        {selectedDilemmaOption === opt.id && (
                          <p className={cn(
                            "text-[11px] pt-1 font-medium",
                            opt.verdict === "correct" ? "text-success" : "text-destructive"
                          )}>
                            {opt.feedback}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Standard Explanation */}
              {selectedDilemmaOption && (
                <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 text-xs text-muted-foreground space-y-1 animate-in fade-in">
                  <strong className="text-primary block font-bold text-xs">السند المعياري والتفسير المهني:</strong>
                  <p className="leading-relaxed">{currentDilemma.standardExplanation}</p>
                </div>
              )}
            </div>

            {/* Embedded Platform Simulator Bridge & Ethics Charter Download */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-warning" />
                  <div>
                    <h4 className="font-bold text-foreground text-sm">
                      محاكي معضلات الاستقلالية والأخلاقيات المتقدم (منصة المحاكاة)
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      اختبر قدرتك الرقابية في مواجهة سيناريوهات حقيقية للضغوط التنفيذية وتعارض المصالح
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEthicsSimulatorOpen(!isEthicsSimulatorOpen)}
                    className="text-xs font-bold gap-1.5 cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                    <span>{isEthicsSimulatorOpen ? "إخفاء المحاكي المدمج" : "تشغيل المحاكي المدمج"}</span>
                    {isEthicsSimulatorOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => downloadStageTemplate("ethics")}
                    className="text-xs font-bold gap-1.5 cursor-pointer border border-border"
                  >
                    <Download className="w-3.5 h-3.5 text-primary" />
                    <span>تحميل ميثاق الأخلاقيات (MD)</span>
                  </Button>
                </div>
              </div>

              {isEthicsSimulatorOpen && (
                <div className="pt-2 animate-in fade-in duration-200">
                  <IndependenceEthicsSimulator />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: المعايير الدولية للمراجعة الداخلية (standards_gias) */}
      {/* ========================================================================= */}
      {activeSubNode === "standards_gias" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-primary" />
                <div>
                  <h3 className="text-base font-black text-foreground">
                    المعايير العالمية الجديدة للمراجعة الداخلية (IIA GIAS 2024)
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    الهيكل المعياري الشامل: 5 مجالات رئيسية، 15 مبدأ، و 52 معياراً ملزماً تحكم المهنة دولياً
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-mono font-bold">
                الإصدار الدولي الأحدث 2024
              </Badge>
            </div>

            {/* 5 Domains Horizontal Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pt-2">
              {GIAS_DOMAINS_DATA.map((dom) => (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setActiveGiasId(dom.id)}
                  className={cn(
                    "p-3 rounded-xl border text-right transition-all cursor-pointer flex flex-col justify-between text-xs gap-2",
                    activeGiasId === dom.id
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-bold"
                      : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                  )}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-card/40">
                      المجال {dom.id}
                    </span>
                    <Badge variant="outline" className="text-[9px] truncate max-w-[100px]">
                      {dom.badge}
                    </Badge>
                  </div>
                  <span className="line-clamp-2 leading-snug">{dom.title.split(":")[1] || dom.title}</span>
                </button>
              ))}
            </div>

            {/* Active Domain Detailed Presentation */}
            <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  {currentGias.title}
                </h4>
                <Badge variant="secondary" className="text-[10px] font-mono">{currentGias.principles}</Badge>
              </div>

              <p className="text-xs text-foreground/90 leading-relaxed bg-card p-3 rounded-xl border border-border">
                {currentGias.desc}
              </p>

              {/* What trainee must know */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="font-bold text-primary block text-xs">المتطلبات الإلزامية (Mandatory Requirements):</span>
                  <ul className="text-[11px] text-muted-foreground space-y-1 list-disc list-inside">
                    <li>الالتزام التام بنص المعيار من قبل رئيس وكادر المراجعة دون أي استثناء.</li>
                    <li>توثيق أدلة المطابقة في أوراق العمل وسجلات الإدارة الرسمية.</li>
                    <li>الإفصاح الفوري للجنة المراجعة عن أي قصور أو عدم مطابقة جوهرية.</li>
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="font-bold text-success block text-xs">إرشادات التطبيق (Considerations for Implementation):</span>
                  <ul className="text-[11px] text-muted-foreground space-y-1 list-disc list-inside">
                    <li>أفضل الممارسات المقترحة من المعهد الدولي IIA لتطبيق المعيار بكفاءة.</li>
                    <li>مراعاة حجم المنشأة وطبيعة القطاع ونضج بيئة الحوكمة والرقابة.</li>
                    <li>استخدام القوالب والنماذج الموحدة لتسهيل التحقق والاعتماد.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Live Bridge to Platform Standards Engine */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary text-primary-foreground text-[10px]">ربط مباشر مع المنصة</Badge>
                  <h4 className="font-bold text-foreground text-sm">مكتبة المعايير الدولية ومصفوفة الجاهزية الكاملة (/standards)</h4>
                </div>
                <p className="text-muted-foreground text-xs">
                  استكشف نصوص معايير IIA GIAS 2024 الكاملة، وتفاصيل المجالات الـ 5، وأدلة الامتثال التشغيلي في محرك المعايير التفاعلي.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  asChild
                  size="sm"
                  className="gap-1.5 font-bold text-xs"
                >
                  <Link to="/standards?tab=IIA">
                    <span>فتح محرك المعايير</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadStageTemplate("gias")}
                  className="gap-1.5 font-bold text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>مصفوفة الجاهزية (CSV)</span>
                </Button>
              </div>
            </div>

            {/* Crucial comparison 2017 vs 2024 */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2 text-xs">
              <span className="font-bold text-primary text-xs flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-primary" />
                أهم الفروقات الجوهرية في معايير 2024 التي يجب على كل متدرب معرفتها:
              </span>
              <p className="text-muted-foreground text-[11px] leading-relaxed">
                استحدثت معايير 2024 <strong>المجال الثالث (Domain 3)</strong> الذي يحدد لأول مرة التزامات صريحة على
                <strong> مجلس الإدارة ولجنة المراجعة</strong> (وليس فقط رئيس المراجعة)، كما تم دمج الأخلاقيات ضمن صلب المعايير،
                وإلزام الإدارة بتحديد مقاييس أداء كمية ونوعية (KPIs) لتقييم جودة المراجعة سنوياً، ومواكبة مخاطر الأمن السيبراني والتحول الرقمي.
              </p>
            </div>

            {/* 2017 vs 2024 Deep Comparative Matrix */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-primary" />
                  <h4 className="font-bold text-foreground text-sm">
                    مصفوفة المقارنة المعيارية المفصلة (IPPF 2017 مقابل GIAS 2024)
                  </h4>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowIppfComparison(!showIppfComparison)}
                  className="text-xs font-bold gap-1 cursor-pointer"
                >
                  <span>{showIppfComparison ? "إغلاق المقارنة" : "عرض مصفوفة المقارنة الكاملة"}</span>
                  {showIppfComparison ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </Button>
              </div>

              {showIppfComparison && (
                <div className="overflow-x-auto pt-2 animate-in fade-in duration-200">
                  <table className="w-full text-right border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-border bg-secondary/50 text-foreground font-bold">
                        <th className="p-2.5 rounded-r-lg">البعد الرقابي</th>
                        <th className="p-2.5">إطار 2017 السابق (IPPF)</th>
                        <th className="p-2.5 text-primary">المعايير الجديدة 2024 (GIAS)</th>
                        <th className="p-2.5 rounded-l-lg">الأثر العملي على رئيس وكادر المراجعة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {IPPF_VS_GIAS_COMPARISON.map((row, idx) => (
                        <tr key={idx} className="hover:bg-secondary/30 transition-colors">
                          <td className="p-2.5 font-bold text-foreground whitespace-nowrap">{(row as any).dimension || row.area}</td>
                          <td className="p-2.5 text-muted-foreground">{row.ippf2017}</td>
                          <td className="p-2.5 text-primary font-medium">{row.gias2024}</td>
                          <td className="p-2.5 text-foreground/90">{(row as any).impact || row.significance}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: هندسة الضوابط وضوابط تقنية المعلومات ITGC (controls_itgc)            */}
      {/* ========================================================================= */}
      {(activeSubNode === "controls_itgc" || activeSubNode === "governance_lines") && (
        <div className="space-y-5 animate-in fade-in duration-200">
          {/* Live Bridge to Platform Control Center */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary text-primary-foreground text-[10px]">أداة المنصة الحية</Badge>
                <h4 className="font-bold text-foreground text-sm">مركز تقييم الضوابط الرقابية وضوابط تقنية المعلومات (/control-center)</h4>
              </div>
              <p className="text-muted-foreground text-xs">
                اختبار فعالية تصميم وتشغيل الضوابط المانعة والكاشفة، ومراجعة مصفوفة الصلاحيات (SoD) وإدارة التغييرات في أنظمة ERP.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                asChild
                size="sm"
                className="gap-1.5 font-bold text-xs"
              >
                <Link to="/control-center">
                  <span>فتح مركز الضوابط</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary" />
              <div>
                <h3 className="text-base font-black text-foreground">
                  هندسة الضوابط الرقابية وضوابط تقنية المعلومات (COSO Controls Engineering & ITGC)
                </h3>
                <p className="text-xs text-muted-foreground">
                  التحول من الفحص الشكلي للسياسات إلى الهندسة التقنية الدقيقة للضوابط: اختبار ITGC والضوابط التطبيقية المؤتمتة في ERP
                </p>
              </div>
            </div>

            {/* ITGC 3 Core Domains */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">أولاً: ضوابط تقنية المعلومات العامة (IT General Controls - ITGC):</span>
                <Badge variant="outline" className="text-[10px] font-mono">COBIT & ISO 27001</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {/* Logical Access */}
                <Card className="border-border bg-secondary/30 p-4 rounded-xl space-y-2.5 text-xs flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-primary/30 text-primary font-bold text-[10px]">
                        إدارة الوصول المنطقي
                      </Badge>
                      <span className="text-[10px] text-muted-foreground font-mono">Logical Access</span>
                    </div>
                    <h4 className="font-bold text-foreground text-sm">الصلاحيات والمستخدمون المميزون</h4>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      تطبيق مبدأ أقل الامتيازات (Least Privilege)، مراجعة صلاحيات Superusers / Admins، سحب حسابات الموظفين المنتهية خدماتهم فوراً، وتفعيل التحقق الثنائي (MFA).
                    </p>
                  </div>
                  <div className="pt-2 border-t border-border text-[10px] text-muted-foreground space-y-1">
                    <strong>إجراء الفحص:</strong> مطابقة كشف المستخدمين النشطين مع قرارات الموارد البشرية واختبار تفعيل MFA.
                  </div>
                </Card>

                {/* Change Management */}
                <Card className="border-border bg-secondary/30 p-4 rounded-xl space-y-2.5 text-xs flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-warning/30 text-warning font-bold text-[10px]">
                        إدارة التغييرات البرمجية
                      </Badge>
                      <span className="text-[10px] text-muted-foreground font-mono">Change Management</span>
                    </div>
                    <h4 className="font-bold text-foreground text-sm">فصل البيئات واعتماد CAB</h4>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      حظر التعديل أو البرمجة المباشرة على قواعد البيانات أو بيئة الإنتاج الحية (Production)، وفصل بيئة التطوير (UAT)، واعتماد التغييرات رسمياً من لجنة CAB.
                    </p>
                  </div>
                  <div className="pt-2 border-t border-border text-[10px] text-muted-foreground space-y-1">
                    <strong>إجراء الفحص:</strong> تتبع عينة تعديلات برمجية والتحقق من محضر اعتماد لجنة CAB ونتائج الاختبار.
                  </div>
                </Card>

                {/* IT Operations & Backup */}
                <Card className="border-border bg-secondary/30 p-4 rounded-xl space-y-2.5 text-xs flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-info/30 text-info font-bold text-[10px]">
                        العمليات والنسخ الاحتياطي
                      </Badge>
                      <span className="text-[10px] text-muted-foreground font-mono">IT Operations</span>
                    </div>
                    <h4 className="font-bold text-foreground text-sm">استمرارية الأعمال والتعافي</h4>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      الجدولة الآلية للمطابقات والترحيلات (Batch Jobs)، واختبار كفاءة استرجاع النسخ الاحتياطية دورياً (Backup Restoration Drill) لحماية البيانات من الضياع.
                    </p>
                  </div>
                  <div className="pt-2 border-t border-border text-[10px] text-muted-foreground space-y-1">
                    <strong>إجراء الفحص:</strong> فحص تقارير اكتمال النسخ الاحتياطي وحضور محاكاة استعادة فعلية للبيانات.
                  </div>
                </Card>
              </div>
            </div>

            {/* Automated Application Controls in ERP */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">ثانياً: الضوابط التطبيقية المؤتمتة داخل أنظمة ERP (SAP / Oracle):</span>
                <Badge variant="outline" className="text-[10px] font-mono">Automated Controls</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-secondary/20 border border-border space-y-1.5 text-xs">
                  <strong className="text-foreground text-sm flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    المطابقة الثلاثية الآلية (Automated 3-Way Matching):
                  </strong>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    منع إنشاء أي أمر صرف أو سند دفع تلقائياً إلا بعد التطابق التام برمجياً بين أمر الشراء المعتمد (PO) وسند الاستلام المخزني (GRN) وفاتورة المورد، وحظر التجاوز إذا زادت الفروقات عن نسبة التسامح المحددة (Tolerance Limit).
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-secondary/20 border border-border space-y-1.5 text-xs">
                  <strong className="text-foreground text-sm flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    مصفوفة الفصل الآلي للمهام (Automated SoD Rules):
                  </strong>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    تفعيل القواعد البرمجية الصارمة التي تمنع موظفاً واحداً من الجمع بين صلاحيات متعارضة داخل النظام (مثل: إنشاء مورد وترحيل فاتورته، أو إعداد مسير الرواتب والموافقة على تحويل البنك).
                  </p>
                </div>
              </div>
            </div>

            {/* Design vs Operating Effectiveness */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2 text-xs">
              <strong className="text-primary block font-bold text-sm">منهجية الفحص الميداني: اختبار التصميم والتشغيل:</strong>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] text-muted-foreground">
                <div className="p-2.5 rounded-lg bg-card border border-border space-y-1">
                  <strong className="text-foreground block font-bold">1. اختبار كفاية التصميم (Design Effectiveness):</strong>
                  <span>هل الضابط -في حال تشغيله كما هو مصمم نظرياً- قادر على منع أو كشف الخطأ الجوهري والاحتيال بفاعلية؟ (يتم عبر اختبار التتبع Walkthrough).</span>
                </div>
                <div className="p-2.5 rounded-lg bg-card border border-border space-y-1">
                  <strong className="text-foreground block font-bold">2. اختبار الفعالية التشغيلية (Operating Effectiveness):</strong>
                  <span>هل عمل الضابط باستمرار طوال الفترة المفحوصة دون تعطيل أو استثناءات غير مصرح بها؟ (يتم عبر فحص عينات وسجلات Audit Logs).</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: إدارة المخاطر وأطر الرقابة COSO (risk_coso) */}
      {/* ========================================================================= */}
      {activeSubNode === "risk_coso" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          {/* Live Bridge to Platform COSO Engine */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary text-primary-foreground text-[10px]">ربط مباشر مع المنصة</Badge>
                <h4 className="font-bold text-foreground text-sm">محرك أطر الرقابة الداخلية وإدارة المخاطر بالمنصة (/coso)</h4>
              </div>
              <p className="text-muted-foreground text-xs">
                فحص تفصيلي للمكونات الخمسة، بطاقات اختبار فعالية الضوابط، وقوالب توثيق الرقابة المعتمدة دولياً.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                asChild
                size="sm"
                className="gap-1.5 font-bold text-xs"
              >
                <Link to="/coso">
                  <span>فتح محرك COSO</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadStageTemplate("coso")}
                className="gap-1.5 font-bold text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>تصدير المصفوفة (CSV)</span>
              </Button>
            </div>
          </div>

          {/* COSO Components Visual Box */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" />
                <div>
                  <h3 className="text-base font-black text-foreground">
                    إطار الرقابة الداخلية وإدارة المخاطر (COSO Framework)
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    المكونات الخمسة المترابطة والمبادئ الـ 17 للرقابة الداخلية وحماية المنشأة
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-mono font-bold">
                COSO 2013 / ERM 2017
              </Badge>
            </div>

            {/* COSO 5 Components Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pt-2">
              {COSO_COMPONENTS_DATA.map((c) => (
                <button
                  key={c.number}
                  type="button"
                  onClick={() => setActiveCosoNum(c.number)}
                  className={cn(
                    "p-3 rounded-xl border text-right transition-all cursor-pointer flex flex-col justify-between text-xs gap-2",
                    activeCosoNum === c.number
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-bold"
                      : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                  )}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-card/40">
                      مكون {c.number}
                    </span>
                    <span className="text-[9px] truncate max-w-[90px]">{c.principlesCount}</span>
                  </div>
                  <span className="line-clamp-2 leading-snug">{c.name.split("(")[0]}</span>
                </button>
              ))}
            </div>

            {/* Active COSO Detail */}
            <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  {currentCoso.name}
                </h4>
                <Badge variant="secondary" className="text-[10px] font-mono">{currentCoso.principlesCount}</Badge>
              </div>

              <p className="text-xs text-foreground/90 leading-relaxed bg-card p-3 rounded-xl border border-border">
                {currentCoso.summary}
              </p>

              <div className="space-y-1.5 pt-1">
                <span className="font-bold text-foreground block text-xs">أهم الوثائق والمخرجات الرقابية المرتبطة:</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {currentCoso.keyArtifacts.map((art, idx) => (
                    <Badge key={idx} variant="outline" className="text-[11px] bg-card border-border">
                      {art}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Risk Calculation & Control Effectiveness Simulator */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-primary" />
                  <h4 className="font-bold text-foreground text-sm">
                    حاسبة الخطر المتأصل والمتبقي (Inherent vs. Residual Risk Calculator)
                  </h4>
                </div>
                <Badge variant="outline" className="text-[10px] font-mono">أداة تدريبية تفاعلية</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Sliders */}
                <div className="space-y-3 md:col-span-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">احتمالية الحدوث (Likelihood):</span>
                      <strong className="text-foreground font-mono">{calcLikelihood} من 5</strong>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={calcLikelihood}
                      onChange={(e) => setCalcLikelihood(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">الأثر المالي والتشغيلي (Impact):</span>
                      <strong className="text-foreground font-mono">{calcImpact} من 5</strong>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={calcImpact}
                      onChange={(e) => setCalcImpact(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">فاعلية الضوابط الرقابية (Control Effectiveness):</span>
                      <strong className="text-foreground font-mono">{calcControlEffectiveness}% تخفيض</strong>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={90}
                      step={10}
                      value={calcControlEffectiveness}
                      onChange={(e) => setCalcControlEffectiveness(Number(e.target.value))}
                      className="w-full accent-success cursor-pointer"
                    />
                  </div>
                </div>

                {/* Score Cards */}
                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl bg-secondary/30 border border-border text-center space-y-1">
                    <span className="text-[10px] text-muted-foreground block">درجة الخطر المتأصل (Inherent):</span>
                    <span className="text-xl font-black font-mono text-foreground">{inherentScore} / 25</span>
                    <Badge className={cn("text-[10px] font-bold block w-fit mx-auto mt-1", inherentLevel.badgeClass)}>
                      {inherentLevel.label}
                    </Badge>
                  </div>

                  <div className="p-3 rounded-xl bg-secondary/30 border border-border text-center space-y-1">
                    <span className="text-[10px] text-muted-foreground block">درجة الخطر المتبقي (Residual):</span>
                    <span className="text-xl font-black font-mono text-foreground">{residualScore} / 25</span>
                    <Badge className={cn("text-[10px] font-bold block w-fit mx-auto mt-1", residualLevel.badgeClass)}>
                      {residualLevel.label}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-primary/5 border border-primary/20 text-[11px] text-muted-foreground">
                <strong className="text-primary block mb-0.5">القاعدة المهنية:</strong>
                الخطر المتأصل = الاحتمالية × الأثر (قبل وضع أي ضوابط). الخطر المتبقي هو ما يتبقى بعد تطبيق الضوابط الرقابية.
                إذا كان الخطر المتبقي أعلى من شهية المخاطر، يلزم التوصية بضوابط إضافية مانعة أو كاشفة.
              </div>

              {/* Export Risk Calculation to Risk Register */}
              <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="text"
                    value={riskTitle}
                    onChange={(e) => setRiskTitle(e.target.value)}
                    placeholder="عنوان الخطر للترحيل..."
                    className="w-full text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground shadow-2xs"
                  />
                  <input
                    type="text"
                    value={riskDept}
                    onChange={(e) => setRiskDept(e.target.value)}
                    placeholder="الإدارة المسؤولة..."
                    className="w-48 text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground shadow-2xs"
                  />
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleExportRiskToRegister}
                  className="gap-1.5 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shrink-0 rounded-xl"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>تصدير الخطر لسجل المخاطر الحي (/risks)</span>
                </Button>
              </div>
            </div>

            {/* Interactive COSO 17 Principles Self-Assessment Matrix */}
            <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-primary" />
                    <h4 className="font-bold text-foreground text-sm">
                      مصفوفة التقييم الذاتي لمبادئ COSO الـ 17 (الرقابة الفعالة)
                    </h4>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    قيّم نضج كل مبدأ رقابي لتحديد مواطن القصور والفجوات المؤسسية وحساب مؤشر النضج الرقابي العام
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] text-muted-foreground block">مؤشر النضج الرقابي:</span>
                    <span className="text-lg font-black font-mono text-primary">{cosoMaturityScore}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleExportCosoAssessment}
                      className="gap-1.5 text-xs font-bold"
                    >
                      <span>تصدير لأداة COSO</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => downloadStageTemplate("coso")}
                      className="gap-1.5 text-xs font-bold"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>CSV</span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${cosoMaturityScore}%` }}
                />
              </div>

              {/* Principles list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
                {COSO_17_PRINCIPLES.map((p) => {
                  const status = cosoAssessmentState[p.id] || "partial";
                  return (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors space-y-2 flex flex-col justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-[10px] font-mono">
                            المبدأ {p.id} • {p.componentName}
                          </Badge>
                          <Badge
                            className={cn(
                              "text-[9px] font-bold",
                              status === "compliant"
                                ? "bg-success/15 text-success border-success/30"
                                : status === "partial"
                                ? "bg-warning/15 text-warning border-warning/30"
                                : "bg-destructive/15 text-destructive border-destructive/30"
                            )}
                            variant="outline"
                          >
                            {status === "compliant" ? "مطبق بفاعلية" : status === "partial" ? "مطبق جزئياً" : "فجوة رقابية"}
                          </Badge>
                        </div>
                        <h5 className="font-bold text-foreground text-xs leading-snug">{p.name}</h5>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          <strong>إرشاد الفحص:</strong> {p.testingGuidance}
                        </p>
                      </div>

                      {/* Status toggle buttons */}
                      <div className="pt-2 border-t border-border/60 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleUpdatePrinciple(p.id, "compliant")}
                          className={cn(
                            "flex-1 py-1 px-2 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer",
                            status === "compliant"
                              ? "bg-success text-success-foreground border-success"
                              : "bg-card border-border text-muted-foreground hover:bg-secondary"
                          )}
                        >
                          مطبق
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdatePrinciple(p.id, "partial")}
                          className={cn(
                            "flex-1 py-1 px-2 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer",
                            status === "partial"
                              ? "bg-warning text-warning-foreground border-warning"
                              : "bg-card border-border text-muted-foreground hover:bg-secondary"
                          )}
                        >
                          جزئي
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdatePrinciple(p.id, "deficient")}
                          className={cn(
                            "flex-1 py-1 px-2 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer",
                            status === "deficient"
                              ? "bg-destructive text-destructive-foreground border-destructive"
                              : "bg-card border-border text-muted-foreground hover:bg-secondary"
                          )}
                        >
                          فجوة
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: المحاور التخصصية واختبار الإتقان (axes) */}
      {/* ========================================================================= */}
      {activeSubNode === "axes" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <div>
              <h3 className="text-sm font-black text-foreground">
                محاور تأسيس المعرفة المهنية الأربعة (إتقان وتأشير الإنجاز)
              </h3>
              <p className="text-xs text-muted-foreground">
                اضغط على زر التأشير عند استيعاب كل محور لاكتساب نقاط الخبرة (+50 XP لكل محور)
              </p>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {axesDoneCount} / 4 مكتمل
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROFESSIONAL_KNOWLEDGE_AXES.map((axis) => {
              const Icon = axis.icon;
              const storageKey = `level_2_axis_${axis.number}`;
              const isDone = !!completedItems[storageKey];

              return (
                <Card
                  key={axis.number}
                  className={cn(
                    "p-4 rounded-2xl border transition-all space-y-3.5 text-xs flex flex-col justify-between",
                    isDone
                      ? "border-success/40 bg-success/5 shadow-xs"
                      : "border-border bg-card hover:border-primary/40 hover:bg-secondary/40"
                  )}
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs",
                          isDone ? "bg-success text-success-foreground" : "bg-primary/10 text-primary"
                        )}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[10px] text-muted-foreground font-mono block">المحور {axis.number} من 4</span>
                          <h4 className="font-bold text-foreground text-xs">{axis.shortTitle}</h4>
                        </div>
                      </div>

                      <Badge
                        variant={isDone ? "default" : "outline"}
                        className={cn(
                          "text-[10px] font-bold gap-1",
                          isDone ? "bg-success text-success-foreground" : "text-muted-foreground"
                        )}
                      >
                        {isDone ? <Check className="w-3 h-3" /> : null}
                        {isDone ? "تم الإتقان (+50 XP)" : "بانتظار الإنجاز"}
                      </Badge>
                    </div>

                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      {axis.subtitle}
                    </p>

                    {/* Core Concept */}
                    <div className="p-2.5 rounded-xl bg-secondary/30 border border-border space-y-1">
                      <span className="text-foreground font-bold text-[11px] block">المفهوم الجوهري:</span>
                      <p className="text-muted-foreground text-[11px] leading-relaxed">{axis.coreConcept}</p>
                    </div>

                    {/* Key Competencies List */}
                    <div className="space-y-1.5">
                      <span className="text-foreground font-bold text-[11px] block">الكفايات المهنية المستهدفة:</span>
                      <ul className="space-y-1 text-[11px] text-muted-foreground">
                        {axis.keyCompetencies.map((comp, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-primary font-bold shrink-0">•</span>
                            <span className="leading-snug">{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Golden Rule */}
                    <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/20 text-[11px] text-muted-foreground">
                      <strong className="text-primary block text-[10px] uppercase font-bold mb-0.5">القاعدة الذهبية:</strong>
                      {axis.goldenRule}
                    </div>
                  </div>

                  {/* Footer & Toggle Action */}
                  <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
                    <span className="text-[10px] text-muted-foreground truncate font-mono">
                      {axis.iiaStandardRef.split(":")[0]}
                    </span>

                    <Button
                      type="button"
                      onClick={() => onMarkCompleted(storageKey, axis.shortTitle)}
                      variant={isDone ? "outline" : "default"}
                      size="sm"
                      className={cn(
                        "text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer shrink-0",
                        isDone
                          ? "border-success/40 text-success hover:bg-success/10"
                          : "bg-primary text-primary-foreground hover:bg-primary/90"
                      )}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isDone ? "مكتمل ✓" : "تأشير كمكتمل (+50 XP)"}</span>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Stage 2 Deliverables & Templates Download Hub */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                <div>
                  <h4 className="font-bold text-foreground text-sm">
                    حقيبة مخرجات ونماذج المحطة الثانية للتحميل المباشر
                  </h4>
                  <p className="text-muted-foreground text-xs">
                    نماذج وقوالب جاهزة للاستخدام في قسم المراجعة الداخلية بالمؤسسة
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="text-[10px] font-mono">3 وثائق مهنية</Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <Badge variant="secondary" className="text-[9px] font-bold">CSV جدول بيانات</Badge>
                  <h5 className="font-bold text-foreground text-xs">مصفوفة جاهزية GIAS 2024</h5>
                  <p className="text-[11px] text-muted-foreground">
                    قائمة التحقق وحصر متطلبات المعايير الـ 52 مع إرشادات التطبيق والمطابقة.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => downloadStageTemplate("gias")}
                  className="w-full gap-1.5 font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>تحميل (CSV)</span>
                </Button>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <Badge variant="secondary" className="text-[9px] font-bold">CSV جدول بيانات</Badge>
                  <h5 className="font-bold text-foreground text-xs">مصفوفة تقييم COSO 17</h5>
                  <p className="text-[11px] text-muted-foreground">
                    نتائج التقييم الذاتي لمبادئ الرقابة الداخلية وإرشادات الفحص التوكيدي.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => downloadStageTemplate("coso")}
                  className="w-full gap-1.5 font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>تحميل (CSV)</span>
                </Button>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <Badge variant="secondary" className="text-[9px] font-bold">Markdown وثيقة</Badge>
                  <h5 className="font-bold text-foreground text-xs">ميثاق الأخلاقيات والاستقلالية</h5>
                  <p className="text-[11px] text-muted-foreground">
                    صيغة ميثاق السلوك المهني ونموذج الإفصاح السنوي عن عدم تعارض المصالح.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => downloadStageTemplate("ethics")}
                  className="w-full gap-1.5 font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>تحميل (MD)</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Guided Next Step Recommendation */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="text-primary font-bold block text-xs">الخطوة التالية في مسار التعلم الرقابي:</span>
          <p className="text-muted-foreground text-xs">
            بعد استيعاب المعرفة المهنية والمعايير والحوكمة والمخاطر، انتقل إلى <strong>المحطة 3: كيفية البدء في تأسيس إدارة المراجعة الداخلية (Greenfield Setup)</strong>.
          </p>
        </div>

        {onNavigateLevel && (
          <Button
            type="button"
            onClick={() => onNavigateLevel(3)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
          >
            <span>الانتقال لتأسيس الإدارة (المحطة 3)</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
