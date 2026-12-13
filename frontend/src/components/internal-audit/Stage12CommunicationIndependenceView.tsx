// src/components/internal-audit/Stage12CommunicationIndependenceView.tsx
// Stage 12: "التواصل والاستقلالية وإدارة الاعتراضات"
// (Interdepartmental Communication, Independence Safeguards, Active Listening & Conflict Resolution)
// Authored by a 30-year veteran Chief Audit Executive (CAE) & Governance Advisor.
// Covers all 9 foundational topics:
// 1. مهارات التواصل مع الإدارات (Interdepartmental Communication Skills)
// 2. إدارة الاجتماعات الافتتاحية والختامية (Opening & Exit Meetings Management)
// 3. مهارات الاستماع والاستفسار (Active Listening & Inquiry Techniques)
// 4. التعامل مع مقاومة المراجعة (Overcoming Audit Resistance & Mistrust)
// 5. إدارة الاعتراضات المهنية (Professional Objection Handling)
// 6. التفاوض دون المساس بالموضوعية (Principled Negotiation Without Compromising Objectivity)
// 7. التعامل مع اختلاف وجهات النظر (Managing Professional Disagreements & Divergent Views)
// 8. المحافظة على الاستقلالية (Preserving Independence & Neutrality - GIAS Domain II)
// 9. التواصل الفعال طوال دورة المهمة (Continuous & Transparent Communication Across Lifecycle)
// Plus Advanced Level Switch (مفتاح المستوى المتقدم ⚡) with 4 specialist tracks:
// Emotional & Political Intelligence (EQ/PQ), Thomas-Kilmann Conflict Instrument (TKI),
// Independence Safeguards Protocol (GIAS Domain II), and Combined Assurance Strategic Alignment.

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  Users,
  ShieldCheck,
  Scale,
  AlertTriangle,
  FileText,
  FileCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Download,
  Copy,
  Check,
  Target,
  Zap,
  HelpCircle,
  Presentation,
  ShieldAlert,
  Headphones,
  Compass,
  Handshake,
  HeartHandshake,
  Flame,
  Award,
  Radio,
  Workflow,
  BrainCircuit
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { StageOptionalQuizSwitch } from "@/components/internal-audit/StageOptionalQuizSwitch";
import { StageOptionalPathsDualSwitch } from "@/components/internal-audit/StageOptionalPathsDualSwitch";
import WalkthroughInterviewSimulator from "./WalkthroughInterviewSimulator";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";

interface Stage12CommunicationIndependenceViewProps {
  stageContent: StagePedagogicalContent;
  progressRecord: StageProgressRecord;
  onUpdateProgress: (updated: StageProgressRecord) => void;
  nextStageTitle?: string;
  onNavigateStage: (stageNum: number, defaultSubTab?: string) => void;
  onOpenAiMentor?: () => void;
  completedItems?: Record<string, boolean>;
  onMarkCompleted?: (key: string, label: string) => void;
  handlePrintFullStageDossier?: () => void;
  existingReview?: any;
  setIsRatingModalOpen: (open: boolean) => void;
  renderDeepDiveContent?: React.ReactNode;
}

interface TopicMeta {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  badge: string;
  icon: any;
  summary: string;
  detailedPoints: string[];
  auditorProTip: string;
  redFlagWarning: string;
  iiaStandardCitation: string;
}

const STAGE_12_TOPICS: TopicMeta[] = [
  {
    id: "topic-1-interdept-comm",
    number: 1,
    title: "مهارات التواصل مع الإدارات | Interdepartmental Communication Skills",
    subtitle: "بناء جسور الثقة والتعاون المؤسسي وتحويل المراجعة من رقيب إلى شريك استشاري موثوق",
    badge: "معيار GIAS 11.1 • التواصل الاستشاري",
    icon: MessageSquare,
    summary: "التواصل الرقابي الفعال هو شريان نجاح مهمة المراجعة الداخلية. يتطلب بناء علاقات مهنية قائمة على الاحترام المتبادل، الشفافية، والتفهم العميق لضغوط وتحديات العمليات التشغيلية، مع تفادي النبرة التفتيشية والاستعلاء الرقابي لضمان الانفتاح والمشاركة الصادقة.",
    detailedPoints: [
      "1. لغة الشراكة والحلول: استبدال مصطلحات الإدانة ('مخالفتكم'، 'خطؤكم') بمصطلحات التطوير المشترك ('فرص تحسين الحوكمة الرقابية'، 'تعزيز الضوابط الوقائية').",
      "2. التفهم العميق لسياق الأعمال (Business Acumen): إظهار استيعاب المراجع لأهداف الإدارة التشغيلية ومؤشرات أدائها (KPIs) قبل البدء في تقييم الضوابط.",
      "3. قاعدة التواصل الشفاف المستمر (Continuous Transparency): إحاطة الإدارة بأي ملاحظات مبدئية أولاً بأول بدلاً من حجبها لمفاجأتهم بها في التقرير النهائي.",
      "4. الذكاء التواصلي المتعدد: تكييف نبرة وأسلوب التواصل حسب الطرف المخاطب؛ فالمدير التنفيذي يحتاج خلاصات استراتيجية، بينما موظف العمليات يحتاج تفاصيل إجرائية محددة."
    ],
    auditorProTip: "ابدأ مقابلاتك مع مديري الإدارات دائماً بالسؤال: 'ما هي أكبر المخاطر والتحديات التي تقلقك في عمليتك اليوم؟ وكيف يمكن للمراجعة مساعدتك في تحصينها؟'؛ هذا يغير المعادلة من مقاومة إلى شراكة فورية.",
    redFlagWarning: "التعامل مع الإدارات بمنطق 'شرطي المرور' الباحث عن تصيد الأخطاء السطحية؛ هذا يدفع الموظفين لإخفاء الوثائق وتقديم ردود مضللة.",
    iiaStandardCitation: "IIA GIAS 2024: المجال الثالث (المبدأ 11: التواصل الفعال) والمجال الخامس (المعيار 14.4)."
  },
  {
    id: "topic-2-opening-exit-meetings",
    number: 2,
    title: "إدارة الاجتماعات الافتتاحية والختامية | Opening & Exit Meetings Management",
    subtitle: "المنهجية المهنية لإدارة الاجتماعات الرسمية: ضبط النطاق، الاتفاق على المنهجية، وحسم النتائج",
    badge: "بروتوكول الاجتماعات • ميثاق المهمة",
    icon: Users,
    summary: "الاجتماع الافتتاحي يحدد قواعد الاشتباك المهني والنطاق الزمني ومنسقي المهمة، بينما الاجتماع الختامي يمثل تتويج الفحص وحسم الملاحظات والاتفاق على التوصيات. إدارة هذين الاجتماعين باحترافية تحمي نشاط المراجعة من المفاجآت والنزاعات الإجرائية.",
    detailedPoints: [
      "1. أجندة الاجتماع الافتتاحي (Opening Conference): استعراض ميثاق المراجعة، توضيح أهداف ونطاق الفحص، تحديد تواريخ الزيارات الميدانية، وتعيين ضابط اتصال رسمي (SPOC).",
      "2. ميثاق التعاون الميداني: الاتفاق المسبق على مهل تسليم المستندات وقنوات طلب البيانات لتفادي التعطيل أو التراخي.",
      "3. التحضير للاجتماع الختامي (Exit Conference): إرسال مسودة أوراق الملاحظات قبل الاجتماع بـ 3 أيام عمل على الأقل لإتاحة فرصة الدراسة والمراجعة.",
      "4. إدارة أجندة الختام وتوقيع المحضر: حصر النقاش في الوقائع والأدلة والاتفاق على خطط العمل، وتحرير محضر رسمي يثبت ما تم التوافق عليه."
    ],
    auditorProTip: "في الاجتماع الافتتاحي، وضح صراحة للإدارة: 'نحن لا نبحث عن الأخطاء فقط؛ إذا كانت ضوابطكم ممتازة فسنبرز ذلك كقصة نجاح في تقريرنا للجنة المراجعة'.",
    redFlagWarning: "عقد الاجتماع الختامي دون إرسال مسودة الملاحظات مسبقاً؛ مباغتة الإدارة بملاحظات معقدة في القاعة يولد رد فعل دفاعي وهجومي حاد.",
    iiaStandardCitation: "GIAS 2024: المعيار 13.2 (Engagement Communication) والمعيار 14.4 (Exit Conference)."
  },
  {
    id: "topic-3-active-listening",
    number: 3,
    title: "مهارات الاستماع والاستفسار | Active Listening & Inquiry Techniques",
    subtitle: "مهارات المقابلات المهنية والاستفسار الموضوعي: طرح الأسئلة المفتوحة، قراءة ما وراء الكلمات، ولغة الجسد",
    badge: "فنون الاستفسار • الاستماع الفعال",
    icon: Headphones,
    summary: "الاستماع الفعال هو نصف مهمة التدقيق؛ فالمراجع الذي يتكلم أكثر مما يستمع يفقد 80% من المعلومات الجوهرية. يتعلم المتدرب أساليب الاستفسار السقراطي، التمييز بين الأسئلة المفتوحة والمغلقة، وتفسير لغة الجسد ونبرة الصوت لرصد التردد أو التناقض المستندي.",
    detailedPoints: [
      "1. تقنية الأسئلة المفتوحة (Open-Ended Questions): البدء بـ 'اشرح لي كيف تسير هذه العملية؟' أو 'ما الذي يحدث لو تأخر النظام؟' لمنح المفحوص حرية السرد وكشف الثغرات دون تلقين.",
      "2. الاستماع الانعكاسي (Reflective Listening): إعادة صياغة ما قاله الموظف بأسلوبك للتأكد من دقة الفهم: 'إذاً، أنت تقول إنك تعتمد الفاتورة شفهياً لأن المدير مسافر؟'.",
      "3. الصمت التكتيكي (Tactical Silence): التوقف عن الكلام بعد إجابة الموظف لمدة ثوانٍ؛ الصمت يدفع الشخص عادة إلى الاسترسال وتقديم تفاصيل إضافية غير مخطط لها.",
      "4. قراءة المؤشرات غير اللفظية: رصد تجنب التواصل البصري، التوتر المفاجئ، أو مراجعة شاشات الحاسب بارتباك عند طرح أسئلة رقابية حساسة."
    ],
    auditorProTip: "لا تقاطع الموظف أثناء شرحه للعملية، حتى لو ذكر معلومة خاطئة؛ دعه يكمل سياقه كاملاً ثم عد للنقطة المثيرة للاستفسار بالأدلة المستندية.",
    redFlagWarning: "استخدام أسلوب التحقيق الجنائي العدائي في المقابلات الروتينية؛ المراجع ليس محققاً شرطياً وإثارة الذعر تدمر مصداقية المقابلة.",
    iiaStandardCitation: "GIAS 2024: المجال الثاني (المعيار 2.2: الشك المهني والكفاءة السلوكية)."
  },
  {
    id: "topic-4-audit-resistance",
    number: 4,
    title: "التعامل مع مقاومة المراجعة | Overcoming Audit Resistance & Mistrust",
    subtitle: "تفكيك الحواجز النفسية والدفاعية: إدارة المماطلة، حجب البيانات، والمناورات السياسية",
    badge: "إدارة المقاومة • الحصانة الرقابية",
    icon: ShieldAlert,
    summary: "مقاومة المراجعة رد فعل بشري وتنظيمي طبيعي ناتج عن الخوف من العقاب، الخوف من فقدان الصلاحيات، أو الانطباعات السلبية السابقة. يتعلم المراجع كيفية تشخيص نوع المقاومة (سلبية بالمماطلة، أو نشطة بالاعتراض الحاد)، وكيفية احتوائها دبلوماسياً قبل التصعيد الرسمي.",
    detailedPoints: [
      "1. تشخيص أسباب المقاومة: هل هي ناتجة عن انعدام الثقة، الخوف من المساءلة، أم ضغط العمل وضيق الوقت؟",
      "2. احتواء المماطلة في تسليم البيانات: وضع جدول زمني خطي لطلبات البيانات، والتذكير اللطيف قبل 24 ساعة، ثم توجيه خطاب رسمي استناداً للميثاق.",
      "3. إزالة هاجس 'المحاكمة الشخصية': التأكيد الدائم على أن الفحص يركز على سلامة الأنظمة والسياسات ولا يستهدف تقييم كفاءة الأشخاص بشكل فردي.",
      "4. كسب الحلفاء الداخليين: إشراك الكفاءات الشابة والمشرفين في النقاش وإبراز التحديات التي يواجهونها كفرص تحسين مدعومة من المراجعة."
    ],
    auditorProTip: "عندما يقول لك مدير الإدارة: 'نحن مشغولون جداً ولا نملك وقتاً للمراجعة'، قل له: 'نحن هنا لمساعدتكم على تقليل أعباء العمل اليدوي والأخطاء المتكررة التي تسبب هذا الانشغال'.",
    redFlagWarning: "الدخول في صراع شخصي مع الموظفين الممتنعين أو التهديد المباشر بلجنة المراجعة دون استنفاد خطوات التواصل الدبلوماسي التدريجي.",
    iiaStandardCitation: "GIAS 2024: المجال الثالث (المعيار 6.1: صلاحيات الاطلاع غير المقيد)."
  },
  {
    id: "topic-5-professional-objections",
    number: 5,
    title: "إدارة الاعتراضات المهنية | Professional Objection Handling",
    subtitle: "منهجية تفكيك الاعتراضات: الاستيعاب، التحقق من الدليل، وإعادة التأطير الموضوعي",
    badge: "تفكيك الاعتراضات • الحقائق مقابل الآراء",
    icon: Flame,
    summary: "الاعتراضات من الإدارة التنفيذية أمر صحي وطبيعي في بيئة الأعمال المعقدة. المراجع المحترف لا يخشى الاعتراض ولا يقمع النقاش، بل يمتلك منهجية واضحة لتصنيف الاعتراض (اعتراض على صحة الواقعة، أو على المعيار، أو على خطورة الأثر)، ومناقشته بحياد مطلق مستنداً للأدلة الملموسة.",
    detailedPoints: [
      "1. نموذج الخطوات الثلاث للتعامل مع الاعتراض: الاستماع الكامل دون مقاطعة، التحقق من منطق العميل، ثم عرض الأدلة الثبوتية المقابلة بهدوء.",
      "2. الفصل الصارم بين الحقائق والآراء: 'رأيكم أن العملية آمنة، ولكن الحقيقة الموثقة هي إجراء 10 تحويلات دون توقيع نظامي؛ نحن نسجل الواقعة المثبتة'.",
      "3. الترحيب بالأدلة الإضافية: إذا قدمت الإدارة وثائق جديدة تثبت سلامة الضابط، يجب على المراجع التحقق منها وتعديل الملاحظة بشجاعة وموضوعية.",
      "4. توثيق الاعتراض غير المحسوم: إذا استمر الخلاف رغم الأدلة، يتم إثبات وجهة نظر الإدارة كما هي في بطاقة الملاحظة مع تعقيب المراجع المستقل."
    ],
    auditorProTip: "لا تقل للمدير أبداً: 'أنت مخطئ'؛ بل قل: 'الوثائق المتاحة لدينا حتى هذه اللحظة تظهر هذا الواقع؛ هل توجد لديكم مستندات أخرى معتمدة لم نطلع عليها؟'.",
    redFlagWarning: "التمسك بملاحظة بعد أن ثبت خطؤها المستندي لمجرد 'حفظ ماء الوجه'؛ التراجع عن الخطأ المهني يعزز مصداقية المراجع، بينما العناد يدمرها.",
    iiaStandardCitation: "GIAS 2024: المجال الثاني (المعيار 2.1: النزاهة والموضوعية)."
  },
  {
    id: "topic-6-negotiation-objectivity",
    number: 6,
    title: "التفاوض دون المساس بالموضوعية | Principled Negotiation & Objectivity Safeguards",
    subtitle: "تطبيق نموذج هارفارد للتفاوض: التفاوض على الحلول والتواريخ، وحظر التفاوض على الحقائق",
    badge: "نموذج هارفارد • خطوط الاستقلالية الحمراء",
    icon: Handshake,
    summary: "التفاوض في المراجعة الداخلية مهارة دقيقة ذات خطوط حمراء واضحة: يحظر التفاوض أو المساومة على الحقائق المثبتة أو درجة خطورة الملاحظة، بينما يُرحب بالتفاوض البناء على آلية المعالجة، كلفة الضابط البديل، والجدول الزمني للإنجاز (Due Date).",
    detailedPoints: [
      "1. التفاوض المبدئي (Principled Negotiation): التركيز على المصالح المشتركة للمنشأة وليس المواقف الشخصية العنيدة.",
      "2. ما يجوز التفاوض عليه: المسمى الوظيفي لمالك الإجراء، صياغة التوصية البديلة، وتاريخ إنجاز خطة العمل (Target Date).",
      "3. ما يحظر التفاوض عليه قطيعاً: حذف واقعة مثبتة، تخفيف تصنيف ملاحظة حرجة لمجرد إرضاء العميل، أو إغفال مخاطر احتيال وتواطؤ.",
      "4. تقنية الحلول البديلة الذكية (Compensating Controls): إذا كانت التوصية باهظة التكلفة، التفاوض مع الإدارة على ضابط رقابي تعويضي يحقق نفس مستوى الحماية بتكلفة أقل."
    ],
    auditorProTip: "إذا طلبت منك الإدارة حذف ملاحظة مقابل 'أن نعدكم بحلها غداً'، ارفض بلطف وقل: 'إثبات الملاحظة وخطة معالجتها في التقرير يحميكم أمام المجلس ويوفر لكم الميزانية المطلوبة للإصلاح'.",
    redFlagWarning: "المساومة السياسية أو عقد 'صفقات غير معلنة' مثل: 'نحذف هذه الملاحظة مقابل تمرير الملاحظة الأخرى'؛ هذا خرق جسيم لقواعد السلوك المهني.",
    iiaStandardCitation: "GIAS 2024: المجال الثاني (المعيار 3.1: المحافظة على الموضوعية) ومدونة قواعد السلوك."
  },
  {
    id: "topic-7-managing-disagreements",
    number: 7,
    title: "التعامل مع اختلاف وجهات النظر | Managing Professional Disagreements",
    subtitle: "بروتوكول تصعيد الخلافات الفنية: احترام الاختلاف، التحكيم المعياري، وإخطار لجنة المراجعة",
    badge: "بروتوكول الخلاف الفني • الشفافية الكاملة",
    icon: Scale,
    summary: "اختلاف وجهات النظر بين المراجع والإدارة المفحوصة حول تفسير لائحة أو مستوى المخاطر وارد الحدوث. يتعلم المراجع كيفية إدارة هذا الخلاف بأعلى درجات الرقي المهني، والاستناد إلى المرجعيات المعيارية والتنظيمية، وإدراج الرأيين بشفافية أمام لجنة المراجعة للبت النهائي.",
    detailedPoints: [
      "1. التحكيم المؤسسي والمستندي: العودة إلى نص اللائحة المعتمدة أو الفتاوى القانونية أو الأدلة الإرشادية الصادرة عن الجهات الإشرافية لحسم التفسير.",
      "2. صياغة تعقيب المراجع المهني (Auditor's Evaluation): كتابة تقييم متزن يوضح سبب عدم كفاية مبررات الإدارة ولماذا يرى المراجع أن الخطر لا يزال قائماً.",
      "3. العرض المزدوج أمام لجنة المراجعة: منح الإدارة الفرصة الكاملة لعرض وجهة نظرها أمام اللجنة في الاجتماع ربع السنوي، وتقديم المراجع لتحليله المستقل.",
      "4. احترام قرار لجنة المراجعة: لجنة المراجعة هي السلطة الإشرافية العليا المفوضة من مجلس الإدارة للفصل في الخلافات وتحديد ما إذا كان الخطر مقبولاً أم لا."
    ],
    auditorProTip: "تذكر دائماً: وظيفة المراجع هي 'التنوير وكشف المخاطر بدقة'، وليست 'فرض السيطرة بالقوة'؛ عندما تثبت رأيك الموثق وتعرضه على اللجنة فقد أديت واجبك المهني بأمانة.",
    redFlagWarning: "التصعيد العدائي المباشر للجنة المراجعة دون إخطار الرئيس التنفيذي والإدارة المفحوصة سلفاً بموضوع الخلاف وأسبابه.",
    iiaStandardCitation: "GIAS 2024: المجال الثالث (المعيار 11.3: إبلاغ قبول المخاطر) والمعيار 14.4."
  },
  {
    id: "topic-8-preserving-independence",
    number: 8,
    title: "المحافظة على الاستقلالية والحياد | Preserving Independence & Neutrality",
    subtitle: "تحصين الاستقلالية الوظيفية والموضوعية الفردية: إدارة تضارب المصالح ومخاطر التأثير التنفيذي",
    badge: "معيار GIAS المجال 2 و 3 • الاستقلالية والموضوعية",
    icon: ShieldCheck,
    summary: "الاستقلالية والموضوعية هما أثمن ما يملكه المراجع الداخلي؛ فبدونهما تفقد تقارير المراجعة أي قيمة أو مصداقية. يتعلم المراجع أركان التبعية المزدوجة المحصنة، شروط الإفصاح السنوي والفوري عن تعارض المصالح، وحظر تولي أي مهام تنفيذية أو التوقيع على قرارات تشغيلية.",
    detailedPoints: [
      "1. التبعية المزدوجة المحصنة: التبعية الوظيفية الحصرية للجنة المراجعة (اعتماد الميثاق، الخطة، الموازنة، وعزل وتعيين الـ CAE)، والتبعية الإدارية للرئيس التنفيذي للتسهيلات اللوجستية فقط.",
      "2. حظر المهام التنفيذية: لا يجوز للمراجع تصميم أو تشغيل الضوابط أو صياغة السياسات أو التوقيع على أذونات الصرف؛ دوره تأكيدي واستشاري مستقل.",
      "3. إدارة تضارب المصالح الشخصي: الامتناع الإلزامي عن مراجعة أي إدارة عمل بها المراجع سابقاً لمدة 12 شهراً على الأقل، والإفصاح عن أي قرابة مع موظفي الإدارة المفحوصة.",
      "4. بروتوكول حظر الهدايا والضيافة: الالتزام الصارم بمدونة السلوك ورفض أي هدايا أو مزايا عينية من الإدارات أو الموردين قد تؤثر على تجرده وموضوعيته."
    ],
    auditorProTip: "إذا طُلب منك المشاركة في لجنة تنفيذية (مثل لجنة البت في المشتريات)، اعتذر بلطف واطلب المشاركة كـ 'مراقب مستقل دون حق التصويت' (Non-Voting Observer) لحماية استقلاليتك.",
    redFlagWarning: "الخضوع لضغوط الإدارة التنفيذية بتعديل التقرير مقابل وعود بمكافآت أو ترقيات وظيفية؛ هذا انتهاك جسيم يوجب العزل وإسقاط الشهادات المهنية.",
    iiaStandardCitation: "GIAS 2024: المجال الثاني (المبادئ 1، 2، 3: الأخلاقيات والموضوعية) والمجال الثالث (المعايير 7.1 و 8.1)."
  },
  {
    id: "topic-9-continuous-engagement-comm",
    number: 9,
    title: "التواصل الفعال طوال دورة المهمة | Continuous Engagement Communication",
    subtitle: "إدارة الاتصال عبر بوابات الحوكمة السبع: من مذكرة التخطيط والزيارات إلى المتابعة الربع سنوية",
    badge: "دورة حياة الاتصال • بوابات الحوكمة السبع",
    icon: Radio,
    summary: "التواصل في المراجعة ليس حدثاً منفرداً في البداية والنهاية، بل هو مسار ديناميكي يرافق المهمة عبر بواباتها السبع: إصدار خطاب التكليف، إحاطات التخطيط، اللقاءات الميدانية الأسبوعية (Weekly Status Updates)، مذكرة النتائج الأولية، التقرير النهائي، وسجل المتابعة المستقل.",
    detailedPoints: [
      "1. اللقاءات التنسيقية الأسبوعية (Weekly Stand-ups): اجتماع سريع لـ 15 دقيقة مع منسق الإدارة لإطلاعه على ما تم فحصه ونسبة الإنجاز والبيانات المعلقة.",
      "2. مذكرة التنبيه المبكر (Early Warning Memo): إخطار الإدارة فور اكتشاف خلل أمني أو ثغرة احتيال خطيرة تتطلب تدخلاً علاجياً فورياً دون انتظار التقرير النهائي.",
      "3. مصفوفة أصحاب المصلحة والتواصل: تحديد الفئات المعنية بنتائج المهمة (مجلس الإدارة، لجنة المراجعة، الرئيس التنفيذي، المدراء التنفيذيون، والمراجع الخارجي) وقنوات التواصل المناسبة لكل فئة.",
      "4. استبيان رضا العملاء ما بعد المهمة (Post-Audit Client Feedback): قياس مهنية واستقلالية وسلوك فريق المراجعة بعد كل مهمة كجزء من برنامج ضمان الجودة (QAIP)."
    ],
    auditorProTip: "أرسل تقريراً أسبوعياً مختصراً في صفحة واحدة بنقاط التقدم والملفات المتأخرة؛ هذا يمنع أي تبرير في نهاية المهمة بأن 'المراجعة تأخرت بسبب عدم وضوح الطلبات'.",
    redFlagWarning: "انقطاع التواصل مع الإدارة لأسابيع أثناء الفحص الميداني ثم مباغتتهم بمسودة تقرير ممتلئة بعشرات الملاحظات الصادمة.",
    iiaStandardCitation: "GIAS 2024: المجال الخامس (المعيار 13.2 و 14.4 و 15.1: الاتصال والتتبع)."
  }
];

interface AdvancedTrack {
  id: string;
  title: string;
  badge: string;
  icon: any;
  summary: string;
  coreConcepts: string[];
  deliverable: string;
}

const ADVANCED_COMMUNICATION_TRACKS: AdvancedTrack[] = [
  {
    id: "adv-1-eq-pq",
    title: "الذكاء العاطفي والسياسي في بيئة الرقابة | Emotional & Political Intelligence for Audit Leaders",
    badge: "المسار المتقدم 1 • الذكاء السياسي والرقابي",
    icon: Award,
    summary: "تطوير الكفاءات القيادية المتقدمة للـ CAE والمشرفين: استشعار موازين القوى المؤسسية، قراءة الأجندات غير المعلنة، إدارة التحالفات دون التورط في السياسة التنفيذية، وإيصال الحقائق الصادمة بدبلوماسية وثبات يحفظ نفوذ المراجعة.",
    coreConcepts: [
      "إدارة المشاعر الرقابية والتحكم في الاستجابات الدفاعية أمام الهجمات الكلامية في قاعات الاجتماعات.",
      "خريطة القوى وأصحاب المصلحة (Political Stakeholder Mapping) وتحديد الحلفاء والداعمين والمشككين.",
      "فنون التأثير والإقناع الصامت (Subtle Influencing) المبني على البيانات ومصالح المنشأة العليا."
    ],
    deliverable: "مصفوفة تحليل أصحاب المصلحة والذكاء السياسي الرقابي (Stakeholder Power/Interest Matrix)"
  },
  {
    id: "adv-2-tki-conflict-model",
    title: "نموذج توماس-كيلمان لإدارة النزاعات الرقابية | Thomas-Kilmann Conflict Mode Instrument - TKI",
    badge: "المسار المتقدم 2 • استراتيجيات إدارة النزاع",
    icon: Handshake,
    summary: "التطبيق العلمي الموجه لنموذج TKI العالمي لحل النزاعات الرقابية عبر الأنماط الخمسة: التعاون (Collaborating)، المساومة (Compromising)، التجنب (Avoiding)، التنافس (Competing)، والتكيف (Accommodating)، واختيار النمط الملائم لكل موقف رقابي.",
    coreConcepts: [
      "استخدام نمط التعاون (Collaborating) عند صياغة حلول جذرية لملاحظات العمليات المشتركة.",
      "استخدام نمط التنافس والحسم (Competing) عند الدفاع عن المعايير الإلزامية ومخاطر الفساد والاحتيال.",
      "استخدام نمط المساومة (Compromising) في الجداول الزمنية ومواعيد الإغلاق دون المساس بالحقائق."
    ],
    deliverable: "دليل المراجع القيادي لحل النزاعات الرقابية وفق نموذج توماس-كيلمان (TKI Audit Guide)"
  },
  {
    id: "adv-3-independence-safeguards",
    title: "بروتوكول حماية الاستقلالية والتصعيد الدبلوماسي | Independence Safeguards & Executive Escalation Protocol",
    badge: "المسار المتقدم 3 • معايير GIAS المجال الثاني",
    icon: ShieldCheck,
    summary: "هندسة الحصانة المؤسسية لرئيس المراجعة وفريقه: ضوابط معالجة محاولات تقييد النطاق (Scope Limitation)، التدخل في كتابة التقارير، الضغوط على الحوافز والمكافآت، ومسار التصعيد السري والمباشر لرئيس لجنة المراجعة ورئيس المجلس.",
    coreConcepts: [
      "مؤشرات الخطر لتقييد النطاق الخفي (Subtle Scope Limitations) كحجب الأنظمة أو تأخير اللقاءات.",
      "صياغة مذكرة إخطار تقييد النطاق الرسمية (Formal Scope Limitation Notice) وإلزامية توثيقها.",
      "آليات حماية المراجعين الميدانيين من التحرش المهني أو الضغوط من المدراء التنفيذيين النافذين."
    ],
    deliverable: "بروتوكول وسياسة حماية الاستقلالية ومصفوفة التصعيد لرئيس لجنة المراجعة (Independence Charter)"
  },
  {
    id: "adv-4-combined-assurance-alignment",
    title: "الاتصال الاستراتيجي والتنسيق ضمن نموذج الخطوط الثلاثة | Strategic Combined Assurance Alignment",
    badge: "المسار المتقدم 4 • التأكيد المشترك المتكامل",
    icon: Compass,
    summary: "بناء شبكة اتصالات استراتيجية موحدة بين المراجعة الداخلية وخطوط الدفاع الأخرى (إدارة المخاطر، الالتزام، الأمن السيبراني، والمراجع الخارجي) لتبادل المعلومات، توحيد لغة التقارير، وتفادي ازدواجية الفحص وتشتيت الإدارة التنفيذية.",
    coreConcepts: [
      "منتديات التنسيق الرقابي الدورية (Audit, Risk & Compliance - ARC Forum) ولغة المخاطر الموحدة.",
      "مصفوفة التأكيد المشترك (Combined Assurance Map) وتحديد نطاق تغطية كل جهة رقابية.",
      "إصدار تقارير تأكيد متكاملة ومشتركة تقدم للجنة المراجعة رؤية شاملة بزاوية 360 درجة لبيئة الرقابة."
    ],
    deliverable: "إطار ومصفوفة التأكيد المشترك المتكامل والتنسيق الاستراتيجي (Combined Assurance Matrix)"
  }
];

export default function Stage12CommunicationIndependenceView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle = "المرحلة 13: تقييم الجودة والاعتماد المهني",
  onNavigateStage,
  onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier,
  existingReview,
  setIsRatingModalOpen,
  renderDeepDiveContent
}: Stage12CommunicationIndependenceViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(STAGE_12_TOPICS[0].id);
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);

  // Objection Simulator State
  const [objectionScenario, setObjectionScenario] = useState<string>(
    "يقول لك مدير المبيعات في الاجتماع الختامي: 'هذه ليست ملاحظة حقيقية؛ الجميع في السوق يمنح خصومات إضافية دون اعتماد مكتوب لتنشيط المبيعات، وإذا كتبتم هذا في التقرير فسوف تضرون بأرباح الشركة!'"
  );
  const [auditorResponse, setAuditorResponse] = useState<string>(
    "نحن نتفهم تماماً حرصكم على تحقيق أهداف المبيعات وزيادة الأرباح، وهذا هدف مشترك للمنشأة. ولكن الفحص أظهر منح خصومات تجاوزت 15 مليون ريال دون وجود سقف صلاحيات معتمد، مما عرّض الشركة لغرامات تضارب مصالح. توصيتنا لا تهدف لمنع الخصم، بل لوضع مصفوفة صلاحيات واضحة وسريعة عبر النظام تمنحكم المرونة مع حماية الشركة."
  );
  const [selectedObjectionType, setSelectedObjectionType] = useState<"أثر" | "معيار" | "حقيقة">("أثر");
  const [commSimTab, setCommSimTab] = useState<"interview" | "objections">("interview");

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeTopic = useMemo(() => {
    return STAGE_12_TOPICS.find(t => t.id === selectedTopicId) || STAGE_12_TOPICS[0];
  }, [selectedTopicId]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success("تم النسخ إلى الحافظة بنجاح!");
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const completedCount = useMemo(() => {
    return STAGE_12_TOPICS.filter(t => completedItems[`stage_12_topic_${t.number}`]).length;
  }, [completedItems]);

  const progressPercentage = Math.round((completedCount / STAGE_12_TOPICS.length) * 100);

  return (
    <div className="space-y-1 animate-in fade-in duration-300">

      {/* ========================================================================= */}
      {/* 1. HERO HEADER: STAGE 12 IDENTIFIER & STRATEGIC VALUE */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-primary/5 p-6 md:p-8 shadow-xs">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Badge className="bg-primary text-primary-foreground font-black px-3.5 py-1 text-xs shadow-2xs">
                المحطة 12 من مسار التأهيل المهني
              </Badge>
              <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary font-bold text-xs">
                التواصل الإنساني • الاستقلالية والموضوعية • إدارة الاعتراضات والنزاعات
              </Badge>
              <Badge className="bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-mono text-xs">
                معايير GIAS المجال الثاني والمجال الثالث
              </Badge>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-foreground tracking-tight leading-snug">
                  <span dir="rtl">المرحلة 12: التواصل والاستقلالية وإدارة الاعتراضات</span>
                  <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Communication, Independence & Objection Handling</span>
                </h1>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-balance">
              السلاح السري للمراجع القيادي المحترف: حيث لا تكفي المهارات الفنية وحدها دون امتلاك الذكاء التواصلي، والقدرة على إدارة المقاومة وحل الاعتراضات بحكمة وهدوء، والتفاوض على الحلول دون المساس بالحقائق أو الاستقلالية، وبناء تحالفات استراتيجية تحمي قيمة المنشأة.
            </p>

            <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1.5 font-bold text-foreground">
                <Clock className="w-4 h-4 text-primary" />
                <span>الوقت المقدر: 50 دقيقة</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-bold text-foreground">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span>9 موضوعات تأسيسية + 4 مسارات متقدمة ⚡</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-bold text-primary">
                <Handshake className="w-4 h-4" />
                <span>محاكي التفاوض وفض النزاعات الرقابية</span>
              </span>
            </div>
          </div>

          {/* Mentor Actions & Progress Indicator */}
          <div className="flex flex-col items-end gap-3 w-full lg:w-auto shrink-0">
            <div className="p-4 rounded-2xl bg-secondary/60 border border-border/80 w-full lg:w-64 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-muted-foreground">نسبة إنجاز المرحلة 12:</span>
                <span className="text-primary font-mono font-black">{progressPercentage}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p className="text-[11px] text-muted-foreground text-center pt-0.5">
                أكملت {completedCount} من أصل 9 موضوعات مهنية
              </p>
            </div>

            <div className="flex items-center gap-2 w-full lg:w-auto">
              {onOpenAiMentor && (
                <Button
                  type="button"
                  onClick={onOpenAiMentor}
                  variant="outline"
                  className="gap-2 text-xs font-bold h-10 rounded-xl border-primary/30 hover:bg-primary/10 hover:border-primary/50 flex-1 lg:flex-initial"
                >
                  <span>اسأل المرشد الرقابي</span>
                </Button>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-lg md:text-xl font-black text-foreground">
              المحاور المهنية التسعة للتواصل والاستقلالية وإدارة الاعتراضات
            </h2>
            <p className="text-xs text-muted-foreground">
              استكشف فنون الاتصال الرقابي، مهارات المقابلات، وتفكيك المقاومة والحفاظ على الحياد
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            9 موضوعات تأسيسية
          </span>
        </div>

        {/* 9 Topic Pills Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {STAGE_12_TOPICS.map((topic) => {
            const isSelected = topic.id === selectedTopicId;
            const isDone = !!completedItems[`stage_12_topic_${topic.number}`];
            const IconC = topic.icon;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopicId(topic.id)}
                className={cn(
                  "p-3 rounded-2xl border text-right transition-all flex flex-col justify-between gap-2 cursor-pointer shadow-2xs group relative overflow-hidden",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/40 font-black"
                    : "bg-card border-border/80 hover:bg-secondary/70 hover:border-primary/40 text-foreground"
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <div className={cn(
                    "w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold transition-transform group-hover:scale-105",
                    isSelected ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                  )}>
                    <IconC className="w-3.5 h-3.5" />
                  </div>
                  {isDone ? (
                    <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono px-1.5 py-0 h-5 border-none">
                      مكتمل ✓
                    </Badge>
                  ) : (
                    <span className={cn(
                      "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md",
                      isSelected ? "bg-white/15 text-white" : "bg-secondary text-muted-foreground"
                    )}>
                      محور {topic.number}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className={cn(
                    "text-xs font-black line-clamp-2 leading-snug",
                    isSelected ? "text-white" : "text-foreground"
                  )}>
                    {topic.number}. {topic.title.split("(")[0]}
                  </h3>
                  <p className={cn(
                    "text-[10px] line-clamp-1 mt-0.5",
                    isSelected ? "text-white/80" : "text-muted-foreground"
                  )}>
                    {topic.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Topic Detailed Card */}
        <div className="rounded-3xl border border-border/80 bg-card p-6 md:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/80 pb-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-primary/10 text-primary border-primary/25 text-xs font-bold">
                  {activeTopic.badge}
                </Badge>
                <Badge variant="outline" className="text-xs font-mono font-bold text-muted-foreground">
                  المحور {activeTopic.number} من 9
                </Badge>
              </div>
              <h3 className="text-xl md:text-2xl font-black text-foreground">
                {activeTopic.title}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                {activeTopic.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                onClick={() => {
                  const key = `stage_12_topic_${activeTopic.number}`;
                  if (onMarkCompleted) {
                    onMarkCompleted(key, activeTopic.title);
                  }
                  toast.success(`تم تمييز المحور ${activeTopic.number} كمكتمل! 🎯`);
                }}
                variant={completedItems[`stage_12_topic_${activeTopic.number}`] ? "secondary" : "default"}
                className={cn(
                  "gap-2 text-xs font-bold h-10 px-4 rounded-xl shadow-2xs",
                  completedItems[`stage_12_topic_${activeTopic.number}`]
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                )}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {completedItems[`stage_12_topic_${activeTopic.number}`] ? "تم إنجاز هذا المحور ✓" : "تحديد كمكتمل"}
                </span>
              </Button>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-border/80 text-xs sm:text-sm text-foreground/90 leading-relaxed">
            {activeTopic.summary}
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-black text-foreground flex items-center gap-2">
              <Workflow className="w-4 h-4 text-primary" />
              <span>القواعد والمهارات التنفيذية للمحور:</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {activeTopic.detailedPoints.map((point, pIdx) => {
                const parts = point.split(":");
                const heading = parts[0];
                const rest = parts.slice(1).join(":");
                return (
                  <div key={pIdx} className="p-4 rounded-2xl border border-border/70 bg-card/60 space-y-1.5 shadow-2xs">
                    <span className="text-xs font-black text-primary block">
                      {heading}
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {rest || heading}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl border border-primary/25 bg-primary/5 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold text-xs">
                <span>إضاءة مهنية للمراجع الداخلي (Senior Auditor's Pro-Tip):</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {activeTopic.auditorProTip}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-destructive/25 bg-destructive/5 space-y-2">
              <div className="flex items-center gap-2 text-destructive font-bold text-xs">
                <AlertTriangle className="w-4 h-4" />
                <span>المحظور المهني والخطأ الشائع (Red Flag):</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {activeTopic.redFlagWarning}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border/80 flex-wrap gap-2">
            <span className="font-mono text-[11px]">
              المرجع المعياري: {activeTopic.iiaStandardCitation}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => handleCopy(`${activeTopic.title}\n\n${activeTopic.summary}\n\n${activeTopic.detailedPoints.join('\n')}`, `stage-12-topic-${activeTopic.number}`)}
              className="text-xs gap-1.5 h-8 text-primary hover:bg-primary/10"
            >
              {copiedKey === `stage-12-topic-${activeTopic.number}` ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
              <span>نسخ خلاصة المحور</span>
            </Button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. INTERACTIVE SIMULATOR: INTERVIEW & OBJECTION HANDLING SUITE              */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-primary/30 bg-card p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/80 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground font-bold text-xs">
                المختبر التفاعلي الحي • أدوات التواصل الميداني
              </Badge>
              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-bold">
                محاكاة المقابلات واستقصاء المسار والتفاوض
              </Badge>
            </div>
            <h3 className="text-lg md:text-xl font-black text-foreground">
              مختبر مقابلات المراجعة الميدانية وتفكيك اعتراضات الإدارة
            </h3>
            <p className="text-xs text-muted-foreground">
              حاكِ المقابلات الميدانية مع مسؤولي الإدارات، وتدرب على الرد الاحترافي على أصعب اعتراضات المدراء التنفيذيين بأسلوب هارفارد
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-secondary/80 rounded-2xl border border-border/80 shrink-0">
            <Button
              type="button"
              variant={commSimTab === "interview" ? "default" : "ghost"}
              size="sm"
              onClick={() => setCommSimTab("interview")}
              className={cn(
                "text-xs font-bold rounded-xl h-9 px-3.5 gap-1.5 cursor-pointer transition-all",
                commSimTab === "interview" ? "shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              <span>1. محاكي المقابلات واستقصاء المسار</span>
              <Badge variant="outline" className="text-[10px] bg-primary/15 border-primary/30 text-primary-foreground font-mono">تفاعلي</Badge>
            </Button>
            <Button
              type="button"
              variant={commSimTab === "objections" ? "default" : "ghost"}
              size="sm"
              onClick={() => setCommSimTab("objections")}
              className={cn(
                "text-xs font-bold rounded-xl h-9 px-3.5 gap-1.5 cursor-pointer transition-all",
                commSimTab === "objections" ? "shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>2. تفكيك الاعتراضات والتفاوض</span>
            </Button>
          </div>
        </div>

        {/* MODE 1: WALKTHROUGH & INTERVIEW SIMULATOR (Transferred from Stage 18) */}
        {commSimTab === "interview" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <WalkthroughInterviewSimulator />
          </div>
        )}

        {/* MODE 2: OBJECTION HANDLING LAB */}
        {commSimTab === "objections" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between gap-3 flex-wrap border-b border-border/60 pb-3">
              <span className="text-xs font-bold text-muted-foreground">حدد نمط الاعتراض للتفكيك الفوري:</span>
              <div className="flex items-center gap-1.5 bg-secondary/80 p-1 rounded-xl border border-border">
                {(["أثر", "معيار", "حقيقة"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedObjectionType(type)}
                    className={cn(
                      "text-xs font-bold px-3 py-1 rounded-lg transition-all cursor-pointer",
                      selectedObjectionType === type
                        ? "bg-primary text-primary-foreground shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    اعتراض على {type}
                  </button>
                ))}
              </div>
            </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-destructive block mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
                <span>اعتراض الإدارة التنفيذية في قاعة الاجتماع:</span>
              </label>
              <textarea
                value={objectionScenario}
                onChange={(e) => setObjectionScenario(e.target.value)}
                rows={3}
                className="w-full text-xs p-3.5 rounded-xl border border-destructive/30 bg-destructive/5 text-foreground focus:outline-none focus:ring-2 focus:ring-destructive/40 font-sans leading-relaxed"
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-secondary/40 border border-border/80 space-y-2">
              <span className="text-xs font-bold text-primary block">القواعد الذهبية للرد السليم:</span>
              <ul className="text-[11px] text-muted-foreground space-y-1 list-disc list-inside">
                <li>ابدأ بتأكيد تفهمك للهدف التجاري (Validate Interest).</li>
                <li>استند إلى الأرقام والوقائع المثبتة دون أحكام قيمية (Rely on Facts).</li>
                <li>أعد تأطير الملاحظة كحماية للمنشأة وللإدارة نفسها (Reframe as Protection).</li>
                <li>اقترح حلاً بديلاً يمنح المرونة التشغيلية مع حفظ الرقابة (Offer Flexible Safeguards).</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <label className="text-xs font-bold text-success block mb-1.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-success" />
                <span>صياغة رد المراجع الدبلوماسي الحاسم (Diplomatic Response):</span>
              </label>
              <textarea
                value={auditorResponse}
                onChange={(e) => setAuditorResponse(e.target.value)}
                rows={5}
                className="w-full text-xs p-3.5 rounded-xl border border-success/30 bg-success/5 text-foreground focus:outline-none focus:ring-2 focus:ring-success/40 font-sans leading-relaxed"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/80">
              <span className="text-[11px] text-muted-foreground font-mono">
                نموذج تفاوض هارفارد الرقابي (Principled Negotiation)
              </span>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  const script = `[اعتراض الإدارة]: ${objectionScenario}\n\n[رد المراجع الدبلوماسي المعتمد]: ${auditorResponse}`;
                  handleCopy(script, "objection-script-copy");
                }}
                className="gap-1.5 text-xs font-bold h-8 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {copiedKey === "objection-script-copy" ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                <span>نسخ سيناريو الرد</span>
              </Button>
            </div>
          </div>
        </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 5. CASE STUDY: THE MARKETING SPONSORSHIP INDEPENDENCE CLASH */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 md:p-8 space-y-5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <Badge variant="outline" className="text-xs font-bold border-primary/30 text-primary">
              دراسة حالة تطبيقية واقعية
            </Badge>
            <h3 className="text-base md:text-lg font-black text-foreground">
              صراع استقلالية فحص عقود الرعايات التسويقية بـ 18 مليون ريال مع الرئيس التنفيذي
            </h3>
          </div>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          خلال تخطيط مهمة مراجعة قطاع التسويق والفعاليات، تلقى رئيس المراجعة الداخلية اتصالاً غير رسمي من الرئيس التنفيذي يطلب فيه 'استبعاد عقود رعاية المؤتمرات الرياضية من نطاق الفحص لأنها تدار تحت إشرافه المباشر وحساسة تجارياً'. رفض رئيس المراجعة التدخل وتمسك بنطاق الفحص المعتمد من لجنة المراجعة.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          <div className="p-4 rounded-2xl bg-secondary/50 border border-border/80 space-y-1.5">
            <span className="text-xs font-black text-primary block">1. التحصين النظامي:</span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              استند رئيس المراجعة إلى المادة 6 من ميثاق المراجعة المعتمد من مجلس الإدارة التي تمنح حق الاطلاع غير المقيد على كافة السجلات دون استثناء.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-secondary/50 border border-border/80 space-y-1.5">
            <span className="text-xs font-black text-primary block">2. الإدارة الدبلوماسية:</span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              اجتمع رئيس المراجعة منفرداً مع الـ CEO وأوضح أن الفحص يحميه شخصياً ويثبت نزاهة التعاقدات أمام ديوان المحاسبة والمراجع الخارجي.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-secondary/50 border border-border/80 space-y-1.5">
            <span className="text-xs font-black text-primary block">3. النتيجة الرقابية:</span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              اكتشف الفحص تضخماً في أسعار شركتين تسويقيتين، ووفرت المراجعة 4.2 ملايين ريال بتحديث معايير الترسية، وأشاد رئيس المجلس بالحياد المهني.
            </p>
          </div>
        </div>
      </div>

            {/* ========================================================================= */}
      {/* 6. DUAL OPTIONAL SWITCHES: ADVANCED LEVEL & QUIZ (مفتاحا المستوى المتقدم والاختبار) */}
      {/* ========================================================================= */}
      <StageOptionalPathsDualSwitch
        stageNumber={12}
        isAdvancedExpanded={isAdvancedExpanded}
        onToggleAdvanced={() => setIsAdvancedExpanded(prev => !prev)}
        isQuizExpanded={isQuizExpanded}
        onToggleQuiz={() => setIsQuizExpanded(prev => !prev)}
        advancedTitle="المستوى المتقدم [اختياري]"
        quizTitle="الاختبار [اختياري]"
      />

      {/* Advanced Expandable Container */}
      {isAdvancedExpanded && (
        <div className="space-y-6 pt-2 animate-in fade-in-50 duration-300">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-600" />
              <div>
                <h4 className="text-sm font-black text-foreground">
                  المستوى المتقدم: الذكاء السياسي وإدارة النزاعات وحماية الاستقلالية ⚡
                </h4>
                <p className="text-xs text-muted-foreground">
                  4 مسارات قيادية عليا: الذكاء العاطفي والسياسي (EQ/PQ)، نموذج توماس-كيلمان (TKI)، بروتوكول حماية الاستقلالية، وإطار التأكيد المشترك.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAdvancedExpanded(false)}
              className="text-xs font-bold border-amber-500/30 text-amber-700 hover:bg-amber-500/10 gap-1.5"
            >
              <span>طي المحتوى المتقدم</span>
              <ChevronUp className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ADVANCED_COMMUNICATION_TRACKS.map((track) => {
              const IconComp = track.icon;
              return (
                <div
                  key={track.id}
                  className="rounded-2xl border border-primary/25 bg-card/90 p-5 space-y-3 hover:border-primary/50 transition-all shadow-2xs hover:shadow-xs group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[11px] font-bold border-primary/30 bg-primary/10 text-primary">
                      {track.badge}
                    </Badge>
                    <div className="w-8 h-8 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-sm font-black text-foreground">
                    {track.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {track.summary}
                  </p>

                  <div className="space-y-1.5 pt-1 border-t border-border/60">
                    <span className="text-[11px] font-bold text-foreground block">محاور التطبيق القيادي:</span>
                    {track.coreConcepts.map((concept, cIdx) => (
                      <div key={cIdx} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span>{concept}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/15 flex items-center justify-between text-xs font-bold text-primary">
                    <span className="text-[11px] text-muted-foreground">المخرج العملي:</span>
                    <span className="text-[11px] font-mono text-primary font-bold">{track.deliverable}</span>
                  </div>
                </div>
              );
            })}
          </div>

          
        </div>
      )}

      {/* Quiz Expandable Container */}
      {isQuizExpanded && (
        <div className="mt-4 animate-in fade-in-50 duration-300">
          <StageOptionalQuizSwitch stageNumber={12} hideHeader={true} defaultExpanded={true} onClose={() => setIsQuizExpanded(false)} />
        </div>
      )}

    </div>
  );
}
