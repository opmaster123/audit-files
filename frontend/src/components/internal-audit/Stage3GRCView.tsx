// src/components/internal-audit/Stage3GRCView.tsx
// Redesigned Stage 3: "الحوكمة وإدارة المخاطر والرقابة الداخلية"
// (Governance, Risk Management & Internal Control - GRC Framework)
// Crafted by a 30-year veteran Internal Audit Expert for newcomers & practitioners.
// Covers the 9 core foundational topics with engaging storytelling, COSO mapping,
// design vs. operating effectiveness matrices, gamified micro-challenge, and commercial bridges.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  ShieldAlert,
  ShieldCheck,
  Layers,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileText,
  Copy,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Star,
  BookOpen,
  Check,
  Scale,
  Target,
  Compass,
  ArrowRight,
  TrendingUp,
  Users,
  Shield,
  Zap,
  CheckSquare,
  HelpCircle,
  Lock,
  Workflow
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import StageOptionalQuizSwitch from "./StageOptionalQuizSwitch";
import StageOptionalPathsDualSwitch from "./StageOptionalPathsDualSwitch";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";

interface Stage3GRCViewProps {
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

export default function Stage3GRCView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle: _nextStageTitle,
  onNavigateStage: _onNavigateStage,
  onOpenAiMentor: _onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier: _handlePrintFullStageDossier,
  existingReview,
  setIsRatingModalOpen,
  renderDeepDiveContent: _renderDeepDiveContent
}: Stage3GRCViewProps) {
  // Micro-Challenge State (Design Adequacy vs. Operating Effectiveness)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);


  // Active topic filter/tab in the 9 topics suite
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // Progressive Disclosure: Optional section for advanced specialists (IIA GIAS Domain III & COSO)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);

  // Close advanced view and return to simplified stage
  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage3-optional-standards-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    toast.info("تمت العودة للمسار التدريبي المبسط بنجاح ✓");
  };


  // Handle micro-challenge selection
  const handleSelectOption = (idx: number) => {
    setSelectedAnswer(idx);
    setHasSubmittedAnswer(true);

    if (idx === 1) {
      toast.success("إجابة احترافية نموذجية! (+100 XP) لقد ميزت ببراعة بين التصميم والتشغيل 🛡️");
      if (onMarkCompleted) {
        onMarkCompleted("stage_3_micro_challenge", "تحدي هندسة الرقابة: تقييم كفاية التصميم مقابل فاعلية التشغيل");
      }
      // Update progress record
      if (!progressRecord.quizPassed) {
        onUpdateProgress({
          ...progressRecord,
          quizPassed: true,
          quizScore: 100,
          isCompleted: progressRecord.explanationRead && progressRecord.templatesViewed
        });
      }
    } else {
      toast.error("إجابة غير دقيقة! راجع الفرق بين وجود الضابط على الورق وتطبيقه الفعلي في الميدان.");
    }
  };

  // Mark understanding stage
  const handleAcknowledgeBasics = () => {
    onUpdateProgress({
      ...progressRecord,
      explanationRead: true,
      templatesViewed: true,
      isCompleted: Boolean(progressRecord.quizPassed)
    });
    toast.success("تم استيعاب أساسيات المحطة الثالثة بنجاح! (+50 XP)");
  };

  // The 9 Core Topics Data
  const stage3TopicsList = [
    {
      id: "topic-1",
      number: 1,
      title: "مفهوم الحوكمة وأدوار مجلس الإدارة والإدارة التنفيذية",
      subtitle: "نظام التوجيه والرقابة وفصل السلطات الحاسم | Governance & Tone at the Top",
      icon: Building2,
      colorClass: "text-primary bg-primary/10 border-primary/20",
      content: {
        summary: "الحوكمة هي الإطار القيادي الذي يحدد كيف تُدار المنشأة، وكيف تُتخذ القرارات الكبرى، ومن يُسأل أمام من؛ وجوهرها هو الفصل الصارم بين التوجيه والرقابة (مجلس الإدارة) وبين الإدارة والتشغيل (الإدارة التنفيذية).",
        roles: [
          {
            party: "مجلس الإدارة (Board of Directors)",
            role: "القيادة والتوجيه والمساءلة العليا",
            duties: "اعتماد الرؤية والاستراتيجية، تحديد شهية المخاطر، اعتماد السياسات الكبرى، اختيار ومساءلة الرئيس التنفيذي، وتشكيل لجنة المراجعة المستقلة."
          },
          {
            party: "الإدارة التنفيذية (Executive Management)",
            role: "التشغيل والتنفيذ اليومي",
            duties: "إدارة العمليات والأنشطة، تحقيق الأهداف المالية والتشغيلية المعتمدة، تصميم وتطبيق أنظمة الرقابة الداخلية، وإدارة المخاطر في الميدان."
          }
        ],
        goldenPill: "الحوكمة الرشيدة تبدأ من «توجه القيادة العليا (Tone at the Top)»؛ فإذا كان مجلس الإدارة منضبطاً وصارماً، انضبطت المنشأة بالكامل!"
      }
    },
    {
      id: "topic-2",
      number: 2,
      title: "نموذج الخطوط الثلاثة وتوزيع المسؤوليات | The Three Lines Model",
      subtitle: "نموذج معهد IIA العالمي لتوزيع الأدوار ومنع الفجوات والازدواجية",
      icon: Users,
      colorClass: "text-sky-600 bg-sky-500/10 border-sky-500/20",
      content: {
        summary: "لكل خط في المنشأة دور محدد بدقة؛ اختلاط هذه الأدوار هو بداية الفوضى والكوارث الرقابية؛ النموذج الحديث لمعهد IIA (2020) يرسخ التكامل بلا تداخل.",
        lines: [
          {
            line: "الخط الأول (First Line)",
            name: "الإدارات التشغيلية والميدانية",
            desc: "تمتلك المخاطر وتصمم وتطبق الضوابط اليومية في كل عملية (مبيعات، مشتريات، تشغيل، IT).",
            badge: "مالك الخطر والتشغيل"
          },
          {
            line: "الخط الثاني (Second Line)",
            name: "إدارات الرقابة والدعم المتخصصة",
            desc: "إدارات المخاطر (ERM)، الالتزام (Compliance)، الجودة، والأمن؛ تضع الأطر وتراقب وتدعم دون تشغيل.",
            badge: "المشرف والمنسق الرقابي"
          },
          {
            line: "الخط الثالث (Third Line)",
            name: "المراجعة الداخلية المستقلة",
            desc: "تقيّم كفاءة وفاعلية الخطين الأول والثاني، وترفع تقاريرها المستقلة مباشرة لمجلس الإدارة ولجنة المراجعة.",
            badge: "التأكيد المستقل الشامل"
          }
        ],
        goldenPill: "الخط الأول يقود السيارة، والخط الثاني يزوده بالخرائط وحزام الأمان، والخط الثالث هو الفحص الشامل المستقل الذي يؤكد سلامة الرحلة للقبطان."
      }
    },
    {
      id: "topic-3",
      number: 3,
      title: "مفهوم المخاطر وتصنيفاتها | Risk Concept & Categories",
      subtitle: "التهديدات التي تقف بين المنشأة وتحقيق أهدافها الاستراتيجية",
      icon: ShieldAlert,
      colorClass: "text-amber-600 bg-amber-500/10 border-amber-500/20",
      content: {
        summary: "الخطر هو أثر عدم اليقين على تحقيق الأهداف؛ لا توجد شركة تعمل بدون مخاطر، والهدف ليس إلغاء المخاطر بل إدارتها بوعي لتحقيق أعلى عوائد بأقل خسائر.",
        categories: [
          { name: "1. المخاطر الاستراتيجية (Strategic)", desc: "تغيرات السوق، ظهور منافسين جدد، التحولات التقنية، وفشل التوسع والاندماج." },
          { name: "2. المخاطر التشغيلية (Operational)", desc: "تعطل خطوط الإنتاج، انقطاع سلاسل الإمداد، أخطاء الموظفين، وحوادث السلامة." },
          { name: "3. المخاطر المالية (Financial)", desc: "عجز السيولة النقدية، تقلبات أسعار الفائدة والعملات، تعثر العملاء، ومخاطر الاحتيال المالي." },
          { name: "4. مخاطر الامتثال والنظامية (Compliance)", desc: "مخالفة الأنظمة واللوائح الحكومية والضريبية والبيئية والتعرض للغرامات ووقف التراخيص." }
        ],
        goldenPill: "المخاطر مثل الأمواج في البحر؛ القبطان الذكي لا يطلب من البحر أن يهدأ، بل يقود سفينته بالبوصلة والصمامات التي تجعله يركب الموج بأمان!"
      }
    },
    {
      id: "topic-4",
      number: 4,
      title: "شهية المخاطر وحدود تحمل المخاطر | Risk Appetite & Tolerance",
      subtitle: "المعادلة الرياضية الفاصلة بين الجرأة الاستثمارية والانتحار المؤسسي",
      icon: Target,
      colorClass: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
      content: {
        summary: "شهية المخاطر تحدد كمية ونوع الخطر الذي تقبله المنشأة لتحقيق أهدافها، بينما حدود التحمل هي الخطوط الحمراء التي لا يُسمح بتجاوزها إطلاقاً.",
        concepts: [
          {
            term: "شهية المخاطر (Risk Appetite)",
            desc: "المستوى العام للمخاطر التي يوافق مجلس الإدارة على خوضها (مثال: نتقبل تقلبات في أرباح فرع جديد بنسبة 10% خلال أول عامين للتوسع).",
            badge: "قرار استراتيجي للمجلس"
          },
          {
            term: "حدود تحمل المخاطر (Risk Tolerance)",
            desc: "الانحراف المقبول قياسياً حول الهدف المحدد؛ الهامش التشغيلي الذي يسمح به للمديرين (مثال: تأخر تسليم الشحنات لا يتجاوز 48 ساعة كحد أقصى).",
            badge: "حدود تشغيلية ملزمة"
          },
          {
            term: "شهية الصفر (Zero Tolerance)",
            desc: "مجالات لا يقبل فيها المجلس أي مخاطرة إطلاقاً: قضايا الاحتيال المالي، الرشوة، غسل الأموال، والسلامة المهنية للأرواح.",
            badge: "خط أحمر مطلق"
          }
        ],
        goldenPill: "الشركة بلا شهية مخاطر معتمدة كالسائق الذي يقود في الضباب دون عداد سرعة؛ إما أن يموت ببطء من الخوف أو ينقلب في أول منعطف!"
      }
    },
    {
      id: "topic-5",
      number: 5,
      title: "مفهوم الرقابة الداخلية وأهدافها | Internal Control & Objectives",
      subtitle: "صمامات الأمان التي توفر تأكيداً معقولاً لتحقيق الأهداف وحماية الأصول",
      icon: ShieldCheck,
      colorClass: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
      content: {
        summary: "الرقابة الداخلية ليست مجرد قيود وتواقيع روتينية، بل هي خطة تنظيمية ومجموعة سياسات وإجراءات متكاملة تصممها وتطبقها الإدارة لتقديم «تأكيد معقول» وليس مطلقاً.",
        objectives: [
          {
            title: "1. فاعلية وكفاءة العمليات | Operational",
            detail: "تحقيق الأداء المالي والتشغيلي المخطط، استخدام الموارد بأعلى كفاءة، وحماية الأصول من الهدر والسرقة."
          },
          {
            title: "2. موثوقية التقارير | Reporting",
            detail: "ضمان دقة وسلامة القوائم المالية والتقارير الإدارية والتشغيلية في الوقت المناسب لاتخاذ القرارات السليمة."
          },
          {
            title: "3. الامتثال للأنظمة واللوائح | Compliance",
            detail: "التقيد الصارم بالقوانين والتشريعات والسياسات الداخلية لتجنب العقوبات والمساءلة القانونية."
          }
        ],
        goldenPill: "الرقابة الداخلية توفر «تأكيداً معقولاً (Reasonable Assurance)» لأن تكلفة الضوابط يجب ألا تتجاوز منافعها؛ ولا يوجد نظام رقابي في العالم يمنع الخطأ بنسبة 100%!"
      }
    },
    {
      id: "topic-6",
      number: 6,
      title: "مكونات إطار COSO الخمسة | The 5 COSO Components",
      subtitle: "الإطار العالمي الأشهر في تحليل وتقييم منظومة الرقابة الداخلية",
      icon: Layers,
      colorClass: "text-violet-600 bg-violet-500/10 border-violet-500/20",
      content: {
        summary: "إطار لجنة المنظمات الراعية (COSO) يجمع الرقابة في 5 مكونات متكاملة تترجم إلى 17 مبدأ إرشادياً معتمداً دولياً؛ لا يكون النظام فعالاً إلا إذا كانت المكونات الخمسة حاضرة وتعمل معاً.",
        components: [
          { name: "1. البيئة الرقابية (Control Environment)", desc: "الركيزة الأساسية؛ توجه القيادة العليا، النزاهة، الهيكل التنظيمي، والمساءلة وتفويض الصلاحيات." },
          { name: "2. تقييم المخاطر (Risk Assessment)", desc: "تحديد الأهداف، حصر وتحليل المخاطر المهددة لتحقيقها، وتقييم احتمالية مخاطر الاحتيال." },
          { name: "3. الأنشطة الرقابية (Control Activities)", desc: "السياسات والإجراءات والصمامات التي تمنع أو تكشف الخطأ (فصل المهام، الصلاحيات، والتفويض)." },
          { name: "4. المعلومات والاتصال (Info & Communication)", desc: "تدفق المعلومات الموثوقة والشفافة داخلياً وقنوات الإبلاغ عن التجاوزات (Whistleblowing)." },
          { name: "5. أنشطة المراقبة والتقييم (Monitoring Activities)", desc: "المتابعة المستمرة وتقييم فاعلية الرقابة بصفة دورية وإبلاغ الإدارة العليا بأوجه القصور." }
        ],
        goldenPill: "إذا كانت البيئة الرقابية مكسورة (غياب النزاهة في القمة)، فلن تحميك كل أنشطة الرقابة والبرامج الآلية في العالم!"
      }
    },
    {
      id: "topic-7",
      number: 7,
      title: "أنواع الضوابط الرقابية | Types of Controls",
      subtitle: "الضوابط الآلية واليدوية وضوابط تكنولوجيا المعلومات العامة | ITGC",
      icon: Sliders,
      colorClass: "text-teal-600 bg-teal-500/10 border-teal-500/20",
      content: {
        summary: "تتنوع الضوابط بحسب طريقة تنفيذها؛ والاتجاه الحديث هو الأتمتة الكاملة للضوابط لتقليل التدخل البشري والحد من احتمالات الخطأ والاحتيال.",
        types: [
          {
            name: "الضوابط الآلية (Automated Controls)",
            desc: "مبرمجة داخل النظام الآلي (ERP)؛ مثل منع تكرار رقم الفاتورة، أو مطابقة أمر الشراء مع الفاتورة آلياً الثلاثية (Three-Way Match).",
            badge: "الأكثر موثوقية وأقل خطأ"
          },
          {
            name: "الضوابط اليدوية (Manual Controls)",
            desc: "ينفذها العنصر البشري؛ مثل الجرد الفعلي للمستودع، فحص توقيع المستلم يدوياً، ومراجعة العقود القانونية.",
            badge: "تعتمد على يقظة الإنسان"
          },
          {
            name: "الضوابط اليدوية المعتمدة على التقنية (IT-Dependent Manual)",
            desc: "يستخرج النظام تقريراً استثنائياً، ويقوم موظف بمراجعته واعتماده بالتوقيع.",
            badge: "مزيج هجين"
          },
          {
            name: "ضوابط تقنية المعلومات العامة (ITGC)",
            desc: "الصمامات المحيطة بالأنظمة: إدارة صلاحيات المستخدمين، النسخ الاحتياطي، وحماية مركز البيانات السيبرانية.",
            badge: "صمام أمان البنية الرقمية"
          }
        ],
        goldenPill: "الضابط الآلي المبرمج في النظام أفضل من 100 توقيع يدوي على الورق، لأنه لا ينسى ولا يجامل ولا يتعب!"
      }
    },
    {
      id: "topic-8",
      number: 8,
      title: "الضوابط الوقائية والكاشفة والتصحيحية",
      subtitle: "التصنيف الزمني الحاسم: قبل وقوع الخطأ، أثناءه، وبعد اكتشافه",
      icon: CheckSquare,
      colorClass: "text-rose-600 bg-rose-500/10 border-rose-500/20",
      content: {
        summary: "المنشأة الذكية تعتمد في المقام الأول على الضوابط الوقائية لحماية الأموال قبل خروجها، وتدعمها بضوابط كاشفة سريعة لإنذار الإدارة، وضوابط تصحيحية لمعالجة الأثر.",
        triad: [
          {
            name: "1. الضوابط الوقائية (Preventive Controls)",
            time: "قبل وقوع الخطأ (الوقاية)",
            desc: "مصممة لمنع الخطأ أو الاحتيال قبل حدوثه؛ مثل: طلب توقيعين على التحويلات، كلمات المرور، وفصل المهام المتعارضة (SoD).",
            example: "مثال: منع نفس الموظف من تسجيل المورد في النظام وتوقيع شيك الصرف له."
          },
          {
            name: "2. الضوابط الكاشفة (Detective Controls)",
            time: "بعد وقوع الخطأ (الكشف)",
            desc: "مصممة لرصد الأخطاء والتجاوزات بعد حدوثها لتنبيه الإدارة لمعالجتها؛ مثل: مطابقة كشف الحساب البنكي، الجرد الدوري، وتقارير الاستثناءات.",
            example: "مثال: اكتشاف فرق في رصيد الخزينة عند الجرد في نهاية اليوم."
          },
          {
            name: "3. الضوابط التصحيحية (Corrective Controls)",
            time: "عقب الكشف (التصحيح)",
            desc: "مصممة لتصحيح الخطأ واسترداد الأموال وتعديل النظام لمنع تكراره؛ مثل: خطط استعادة البيانات بعد الكوارث (DRP)، والقيود التصحيحية المحاسبية.",
            example: "مثال: استرداد مبلغ تم تحويله بالخطأ لمورد وتعديل صلاحيات النظام فوراً."
          }
        ],
        goldenPill: "درهم وقاية خير من قنطار علاج: تكلفة الضابط الوقائي لا تتجاوز 1% من تكلفة معالجة الاختلاس أو الكارثة بعد وقوعها!"
      }
    },
    {
      id: "topic-9",
      number: 9,
      title: "الفرق بين تصميم الرقابة وفاعلية تشغيلها",
      subtitle: "السر الجوهري في المراجعة: فحص الواقع الميداني الفعلي بدلاً من الاكتفاء باللوائح الورقية",
      icon: Workflow,
      colorClass: "text-fuchsia-600 bg-fuchsia-500/10 border-fuchsia-500/20",
      content: {
        summary: "هذا هو المحور الذهبي في تقييم أنظمة الرقابة؛ فوجود سياسة مكتوبة بامتياز لا يعني إطلاقاً أن الشركة في أمان إذا كان الموظفون يتجاوزونها في الميدان!",
        comparison: [
          {
            aspect: "كفاية التصميم (Design Adequacy - ToD)",
            meaning: "هل الإجراء أو السياسة المكتوبة مصممة بشكل منطقي وسليم بحيث تمنع أو تكشف الخطر لو طُبقت كما هي؟",
            testMethod: "فحص لائحة السياسات، مقابلة مصممي العملية، ومراجعة خطوات تدفق الإجراءات (Walkthrough).",
            status: "التصميم سليم على الورق"
          },
          {
            aspect: "فاعلية التشغيل (Operating Effectiveness - ToE)",
            meaning: "هل يعمل الضابط الرقابي فعلياً في أرض الواقع طوال العام بنفس الكفاءة ومن قِبل أشخاص مخولين دون استثناءات؟",
            testMethod: "فحص عينة عشوائية ممثلة من المعاملات الميدانية وسجلات النظام (Audit Logs) للتحقق من التطبيق.",
            status: "التطبيق فعال في الميدان"
          }
        ],
        goldenPill: "المراجع السطحي يقرأ اللائحة ويقول: «الرقابة ممتازة!».. أما المراجع المحترف فيفحص 50 معاملة في الميدان ليتأكد: «هل طُبقت اللائحة فعلاً أم كانت مجرد حبر على ورق؟»"
      }
    }
  ];

  const filteredTopics = activeTopicTab === "all"
    ? stage3TopicsList
    : stage3TopicsList.filter(t => t.id === activeTopicTab);

  return (
    <div className="space-y-1 text-foreground">

      {/* ========================================================================= */}
      {/* 1. HERO & 30-YEAR EXPERT WELCOME BANNER                                   */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50/90 via-emerald-50/60 to-slate-50/40 p-6 sm:p-8 shadow-sm relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-teal-500 before:via-emerald-400 before:to-cyan-400">
        {/* Soft decorative background glow */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-teal-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-emerald-200/35 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          {/* Top badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-teal-700 text-white font-black text-xs sm:text-sm px-3.5 py-1.5 shadow-2xs gap-1.5">
              <span>المحطة الثالثة من 15 • العمود الفقري للعمل المؤسسي</span>
            </Badge>
          </div>

          {/* Expert Signature Intro */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 pt-1">
            <div className="w-14 h-14 rounded-2xl bg-teal-100/90 border border-teal-300 text-teal-800 flex items-center justify-center shrink-0 shadow-2xs">
              <Building2 className="w-7 h-7 text-teal-700" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl sm:text-2xl font-black text-foreground">
                  <span dir="rtl">المرحلة 3: الحوكمة وإدارة المخاطر والرقابة الداخلية</span>
                  <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Governance, Risk Management & Internal Control (GRC)</span>
                </h3>
                <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning text-xs font-bold px-2.5 py-0.5">
                  تأهيل تطبيقي معتمد • مصفوفات COSO & GRC
                </Badge>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
                التوجيه المهني للمحطة: أهلاً بك زميلي في المحطة الثالثة.. بعد أن بنينا العقلية والشك المهني، ندخل اليوم إلى <strong className="text-foreground">العمود الفقري لأي منشأة ناجحة في العالم: منظومة (GRC)</strong>. لا يمكن لمراجع محترف أن يفحص عملية واحدة دون أن يفهم: <em>من يملك الحوكمة؟ ومن يدير الخطر؟ ومن يصمم الرقابة؟</em> الحوكمة هي البوصلة، والمخاطر هي العواصف، والرقابة هي أطواق النجاة، والمراجعة الداخلية هي الفحص المستقل الذي يؤكد سلامة السفينة!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE STORY: THE PAPER GOVERNANCE VS RESILIENT GRC ENTERPRISE             */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-2 border-b border-border/60 pb-4">
          <div className="flex items-center gap-2 text-primary font-black text-base">
            <Compass className="w-5 h-5 text-primary" />
            <span>حالة واقعية من الميدان: وهم اللوائح الورقية مقابل المنظومة الحية</span>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            تأمل هذا الدرس العملي من واقع الممارسات الميدانية في كبرى الشركات:
          </p>
        </div>

        {/* 2-Side Visual Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Situation A: Paper Governance */}
          <div className="rounded-2xl border border-destructive/25 bg-destructive/[0.03] p-5 sm:p-6 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-destructive/15 pb-2.5">
              <div className="flex items-center gap-2 text-destructive font-black text-sm sm:text-base">
                <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
                <span>المشهد الأول: شركة الحوكمة الورقية والديكور</span>
              </div>
              <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-[11px] font-bold">
                انهيار رقابي
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              شركة تمتلك مجلدات فاخرة للسياسات، لكن الرئيس التنفيذي يوقع أوامر الشراء بمفرده دون رقابة المجلس، ولا يوجد فصل حقيقي للمهام بين الصندوق والمحاسبة!
              <br />
              <strong className="text-destructive mt-1 block">
                «الجميع يظن أن الشركة محصنة لأن اللوائح معتمدة، لكن في الواقع: الضوابط معطلة تماماً والمخاطر متراكمة تحت السطح!»
              </strong>
            </p>
            <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs text-destructive font-medium">
              الكارثة: اختلاس وتلاعب تجاوز 18 مليون ريال أدى إلى عجز مالي وإقالة مجلس الإدارة بالكامل!
            </div>
          </div>

          {/* Situation B: Integrated GRC & COSO Framework */}
          <div className="rounded-2xl border border-success/30 bg-success/[0.04] p-5 sm:p-6 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-success/20 pb-2.5">
              <div className="flex items-center gap-2 text-success font-black text-sm sm:text-base">
                <ShieldCheck className="w-5 h-5 text-success shrink-0" />
                <span>المشهد الثاني: شركة الحوكمة الحية والرقابة الفعالة</span>
              </div>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-[11px] font-bold">
                حصانة مؤسسية
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              مجلس الإدارة يحدد شهية المخاطر بدقة، الإدارات تلتزم بالضوابط الوقائية في النظام الآلي، وإدارة المخاطر ترصد التهديدات، والمراجعة الداخلية تختبر فاعلية التشغيل ميدانياً كل ربع سنة!
              <br />
              <strong className="text-success mt-1 block">
                «حاول موظف تمرير فاتورة وهمية، فتوقف النظام آلياً بضابط وقائي مبرمج، واكتُشفت المحاولة فوراً وسُدت الثغرة!»
              </strong>
            </p>
            <div className="p-3 rounded-xl bg-success/10 border border-success/20 text-xs text-success font-medium">
              النتيجة: ثقة كبرى من المستثمرين، تقييم ائتماني ممتاز، ونمو أرباح مستدام بأعلى درجات الأمان المؤسسي.
            </div>
          </div>
        </div>

        {/* Conclusion Callout */}
        <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 flex items-center gap-3">
          <Lightbulb className="w-5 h-5 text-warning shrink-0" />
          <p className="text-xs sm:text-sm text-foreground/90 font-medium">
            <strong>القاعدة المهنية:</strong> الرقابة ليست فرامل لتعطيل سرعة الشركة.. بل هي <strong>«الفرامل الذكية التي تمنح السائق الثقة للانطلاق بأقصى سرعة بأمان تام»</strong>.
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. THE 9 FOUNDATIONAL TOPICS FOR GRC & INTERNAL CONTROLS                  */}
      {/* ========================================================================= */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              <span>الموضوعات التسعة لمنظومة الحوكمة وإدارة المخاطر والرقابة</span>
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground">
              التشريح المتكامل لأركان منظومة GRC ومكعب COSO والتمييز بين تصميم الرقابة وتشغيلها:
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            <button
              type="button"
              onClick={() => setActiveTopicTab("all")}
              className={cn(
                "px-3 py-1 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer",
                activeTopicTab === "all"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              )}
            >
              عرض الكل (9)
            </button>
            {stage3TopicsList.map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTopicTab(t.id)}
                className={cn(
                  "px-2.5 py-1 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1",
                  activeTopicTab === t.id
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                <span>#{t.number}</span>
                <span className="hidden md:inline">{t.title.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* The 9 Topics Cards Grid */}
        <div className="grid grid-cols-1 gap-1.5">
          {filteredTopics.map((topic) => {
            const IconComp = topic.icon;

            return (
              <div
                key={topic.id}
                className="rounded-3xl border border-border/80 bg-card p-5 sm:p-6 space-y-4 shadow-sm hover:border-primary/40 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3">
                  <div className="flex items-start gap-3">
                    <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border mt-0.5", topic.colorClass)}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                          الموضوع {topic.number} من 9
                        </span>
                        <h5 className="text-base sm:text-lg font-black text-foreground">
                          {topic.title}
                        </h5>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                        {topic.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                  {topic.content.summary}
                </p>

                {/* Dynamic Content Based on Topic */}
                {/* 1. Governance Roles */}
                {"roles" in topic.content && topic.content.roles && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {topic.content.roles.map((r, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-1.5">
                        <strong className="text-xs sm:text-sm font-black text-foreground block text-primary">{r.party}</strong>
                        <Badge variant="outline" className="text-[10px] font-bold border-primary/30 text-primary">
                          {r.role}
                        </Badge>
                        <p className="text-xs text-muted-foreground leading-relaxed pt-1">{r.duties}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 2. Three Lines */}
                {"lines" in topic.content && topic.content.lines && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {topic.content.lines.map((ln, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-1.5">
                        <div className="flex items-center justify-between gap-1">
                          <strong className="text-xs sm:text-sm font-black text-foreground">{ln.line}</strong>
                          <Badge variant="outline" className="text-[10px] font-bold border-primary/30 text-primary">
                            {ln.badge}
                          </Badge>
                        </div>
                        <span className="text-xs font-bold text-foreground/90 block">{ln.name}</span>
                        <p className="text-xs text-muted-foreground leading-relaxed">{ln.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 3. Risk Categories */}
                {"categories" in topic.content && topic.content.categories && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {topic.content.categories.map((cat, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-secondary/30 border border-border/70 space-y-1">
                        <strong className="text-xs font-black text-foreground block text-primary">{cat.name}</strong>
                        <p className="text-xs text-muted-foreground leading-relaxed">{cat.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 4. Risk Appetite & Tolerance */}
                {"concepts" in topic.content && topic.content.concepts && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {topic.content.concepts.map((cp, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-1.5">
                        <div className="flex items-center justify-between gap-1">
                          <strong className="text-xs sm:text-sm font-black text-foreground">{cp.term}</strong>
                          <Badge variant="outline" className="text-[10px] font-bold border-primary/30 text-primary">
                            {cp.badge}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{cp.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 5. Internal Control Objectives */}
                {"objectives" in topic.content && topic.content.objectives && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {topic.content.objectives.map((obj, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-1.5">
                        <strong className="text-xs sm:text-sm font-black text-foreground block text-primary">{obj.title}</strong>
                        <p className="text-xs text-muted-foreground leading-relaxed">{obj.detail}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 6. COSO 5 Components */}
                {"components" in topic.content && topic.content.components && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {topic.content.components.map((comp, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-secondary/30 border border-border/70 space-y-1">
                        <strong className="text-xs font-black text-foreground block text-primary">{comp.name}</strong>
                        <p className="text-xs text-muted-foreground leading-relaxed">{comp.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 7. Types of Controls */}
                {"types" in topic.content && topic.content.types && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {topic.content.types.map((tp, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-secondary/30 border border-border/70 space-y-1">
                        <div className="flex items-center justify-between gap-1">
                          <strong className="text-xs sm:text-sm font-black text-foreground">{tp.name}</strong>
                          <Badge variant="outline" className="text-[10px] font-bold border-primary/30 text-primary">
                            {tp.badge}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{tp.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 8. Preventive, Detective, Corrective */}
                {"triad" in topic.content && topic.content.triad && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {topic.content.triad.map((tr, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-1.5">
                        <strong className="text-xs sm:text-sm font-black text-foreground block text-primary">{tr.name}</strong>
                        <Badge variant="outline" className="text-[10px] font-bold border-primary/30 text-primary">
                          {tr.time}
                        </Badge>
                        <p className="text-xs text-muted-foreground leading-relaxed">{tr.desc}</p>
                        <div className="text-[11px] font-mono text-foreground/80 bg-background/80 p-2 rounded-lg border border-border/70 mt-1">
                          {tr.example}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 9. Design vs Operating Effectiveness */}
                {"comparison" in topic.content && topic.content.comparison && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {topic.content.comparison.map((cmp, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-2">
                        <div className="flex items-center justify-between gap-1">
                          <strong className="text-xs sm:text-sm font-black text-foreground">{cmp.aspect}</strong>
                          <Badge variant="outline" className="text-[10px] font-bold border-primary/30 text-primary">
                            {cmp.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-foreground/90 font-medium leading-relaxed">{cmp.meaning}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/60">
                          <strong>طريقة الاختبار:</strong> {cmp.testMethod}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Golden Pill */}
                <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-2 text-xs font-bold text-primary">
                  <Zap className="w-4 h-4 shrink-0" />
                  <span>{topic.content.goldenPill}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. 30-YEAR EXPERT COACHING CAPSULE (GOLDEN PRO-TIP)                       */}
      {/* ========================================================================= */}
      <div className="rounded-2xl border border-warning/30 bg-gradient-to-r from-card via-card to-warning/[0.05] p-5 sm:p-6 space-y-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-warning/15 text-warning flex items-center justify-center shrink-0 border border-warning/25">
            <Lightbulb className="w-5 h-5 text-warning" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm sm:text-base font-black text-foreground">
                كبسولة الممارسة الميدانية الرصينة في تقييم الحوكمة والضوابط
              </h4>
              <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-xs font-bold px-2 py-0.5">
                Pro Tip
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              القاعدة التي تميز المراجع الخبير عن المراجع الذي ينخدع بجمال الملفات
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed bg-background/80 p-3.5 rounded-xl border border-border/80">
          «لا تنخدع أبداً بجمال السياسات المكتوبة ذات التجليد الفاخر وتواقيع مجالس الإدارة! أسوأ الكوارث المالية وقعت في شركات كانت تمتلك أجمل كتيبات حوكمة على الورق. فتش دائماً: <strong className="text-foreground">هل هذا الضابط يعمل فعلاً في الساعة الثانية ظهراً في موقع العمل أم أنه مجرد حبر على ورق؟</strong> كفاية التصميم تجعلك تبتسم عند قراءة اللائحة، ولكن فاعلية التشغيل هي التي تحمي الشركة من الإفلاس.»
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 5. GAMIFIED MICRO-CHALLENGE (INTERACTIVE TRAINEE SCENARIO)                */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border/60 pb-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary font-black text-base">
              <span>تحدي الميدان التفاعلي: تشخيص كفاية التصميم مقابل فاعلية التشغيل</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              اختبر قدرتك على تشخيص الخلل الرقابي الحقيقي لتربح 100 نقطة خبرة (XP):
            </p>
          </div>

          <Badge className="bg-primary/10 text-primary border border-primary/25 text-xs font-bold px-3 py-1">
            +100 XP نقطة مهارة
          </Badge>
        </div>

        {/* Question Situation */}
        <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 text-xs sm:text-sm font-medium leading-relaxed">
          <strong>الموقف الميداني الواقعي:</strong>
          <br />
          تنص لائحة المشتريات المعتمدة على أن: «أي طلب شراء يتجاوز 100 ألف ريال يتطلب موافقة 3 أعضاء من لجنة المناقصات، وتوقيعين مستقلين في النظام الآلي قبل إصدار أمر الشراء للمورد».
          <br />
          عندما قمت بفحص عينة من 40 عملية شراء تمت خلال العام، وجدت أن كافة المعاملات الورقية موقعة بالفعل من الأعضاء الثلاثة، ولكن عند فحص سجلات النظام الرقمية (Audit Logs) اكتشفت أن مدير المشتريات يملك كلمات مرور الأعضاء الآخرين ويقوم بالنقر نيابة عنهم لتسريع المعاملات!
          <br />
          <strong>ما هو التكييف المهني الدقيق لواقع هذا الضابط الرقابي؟</strong>
        </div>

        {/* Options */}
        <div className="space-y-2.5">
          {[
            {
              text: "الضابط سليم وفعال تماماً، لأن التواقيع موجودة على الورق والسياسة محكمة وتلبي متطلبات الحوكمة.",
              isCorrect: false,
              feedback: "خطأ سطحي! لقد انخدعت بالمظهر الورقي وتجاهلت الاختراق الصارخ للضابط في سجلات النظام الرقمية."
            },
            {
              text: "الضابط كافٍ وسليم من حيث التصميم (Design Adequate)، ولكنه فاشل ومعطل تماماً من حيث فاعلية التشغيل (Operationally Ineffective).",
              isCorrect: true,
              feedback: "صحيح 100%! هذا هو التشخيص الدقيق: السياسة المكتوبة ممتازة نظرياً، لكن التطبيق الميداني منهار تماماً بسبب مشاركة كلمات المرور والالتفاف على الضابط."
            },
            {
              text: "الضابط ضعيف في التصميم، ويجب إلغاء شرط التواقيع الثلاثة لأنها تسبب بطء الإجراءات الإدارية.",
              isCorrect: false,
              feedback: "خطأ مهني! المشكلة ليست في عدد التواقيع بل في انعدام فاعلية التشغيل واختراق الصلاحيات."
            }
          ].map((option, idx) => {
            const isSelected = selectedAnswer === idx;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={cn(
                  "w-full text-right p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-3 cursor-pointer text-foreground",
                  isSelected && option.isCorrect
                    ? "bg-success/10 border-success/40 shadow-xs"
                    : isSelected && !option.isCorrect
                      ? "bg-destructive/10 border-destructive/40"
                      : "bg-card border-border/80 hover:bg-secondary/60 hover:border-primary/40"
                )}
              >
                <span className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold mt-0.5 border transition-colors",
                  isSelected && option.isCorrect
                    ? "bg-success text-success-foreground border-success"
                    : isSelected && !option.isCorrect
                      ? "bg-destructive text-destructive-foreground border-destructive"
                      : "border-muted-foreground/30 bg-secondary text-muted-foreground"
                )}>
                  {isSelected ? (option.isCorrect ? "✓" : "✗") : idx + 1}
                </span>

                <div className="space-y-1">
                  <span>{option.text}</span>
                  {hasSubmittedAnswer && isSelected && (
                    <p className={cn(
                      "text-xs font-bold pt-1",
                      option.isCorrect ? "text-success" : "text-destructive"
                    )}>
                      {option.feedback}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. THE TWO DEDICATED OPTIONAL PATH SWITCHES (المستوى المتقدم + الاختبار)   */}
      {/* كل مفتاح هو زر تفاعلي واحد موحد بدون أي أزرار أو شارات مكررة بداخله        */}
      {/* ========================================================================= */}
      <StageOptionalPathsDualSwitch
        isAdvancedExpanded={isAdvancedExpanded}
        onToggleAdvanced={() => setIsAdvancedExpanded(!isAdvancedExpanded)}
        isQuizExpanded={isQuizExpanded}
        onToggleQuiz={() => setIsQuizExpanded(!isQuizExpanded)}
        advancedTitle="المستوى المتقدم [اختياري]"
        quizTitle="الاختبار [اختياري]"
      />

      {/* Collapsed/Expanded Advanced Content */}
      {isAdvancedExpanded && (
        <div className="p-6 border-t border-border/70 space-y-6 bg-secondary/[0.12] animate-in fade-in duration-200">
          {/* Top Navigation Banner with Prominent Return Button */}
          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-between gap-3 flex-wrap shadow-2xs">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-black text-foreground">
                المحاور الإثرائية المتخصصة والتطبيقات القيادية</span>
            </div>
            <Button
              type="button"
              onClick={handleCloseAdvanced}
              size="sm"
              className="bg-card text-primary border border-primary/30 hover:bg-primary/10 font-bold text-xs rounded-xl px-4 h-8 gap-2 shadow-2xs cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>طي المحتوى المتقدم</span>
            </Button>
          </div>

          {/* Grid of 4 In-Depth Advanced Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Module 1: Quantitative Risk Appetite */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 1: النمذجة الكمية لشهية المخاطر
                </Badge>
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                النمذجة الرياضية لشهية المخاطر ونطاقات التسامح الديناميكية (KRI Bands)
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">معادلات شهية المخاطر الكمية (Risk Appetite Statement - RAS):</strong> تحويل العبارات الإنشائية إلى حدود نقدية ونسبية محددة، مثل: ألا تتجاوز الخسارة التشغيلية القصوى المحتملة (Maximum Probable Loss) نسبة 2.5% من الأرباح قبل الفوائد والضرائب (EBITDA).
                </li>
                <li>
                  <strong className="text-foreground">آلية المؤشرات الثلاثية المتكاملة:</strong> ربط مؤشرات الأداء (KPIs) بمؤشرات المخاطر (KRIs) ومؤشرات فاعلية الرقابة (KCIs). مثال: KPI سرعة تفعيل الحسابات، KRI نسبة الحسابات المفتوحة دون استكمال KYC، KCI معدل تطابق الفحص الآلي.
                </li>
                <li>
                  <strong className="text-foreground">نطاقات التحفيز ثلاثية الألوان (Traffic Light Trigger System):</strong> النطاق الأخضر (ضمن الشهية)، النطاق البرتقالي (مؤشر إنذار مبكر يتطلب خطة علاجية فورية)، النطاق الأحمر (تجاوز صريح يستوجب إخطار لجنة المراجعة ومجلس الإدارة خلال 24 ساعة).
                </li>
              </ul>
            </div>

            {/* Module 2: Systemic Governance Failures Post-Mortem */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 2: التشريح الجنائي للانهيارات الرقابية
                </Badge>
                <ShieldAlert className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                تشريح انهيار الرقابة الكبرى وتجاوز الإدارة التنفيذية (Management Override)
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">وهم الامتثال الشكلي (Paper Compliance Paradox):</strong> دراسة سقوط شركات كبرى مثل Wirecard و Silicon Valley Bank؛ حيث كانت السياسات والوثائق مكتملة ظاهرياً بينما كانت الرقابة الجوهرية معطلة تماماً بسبب التدخل القيادي الفوقي.
                </li>
                <li>
                  <strong className="text-foreground">المؤشرات الخمسة لتجاوز الإدارة (Override Red Flags):</strong> قيود اليومية اليدوية في الساعات الأخيرة قبل إقفال الفترات المالية، المعاملات مع أطراف ذات علاقة معقدة دون مبرر تجاري، والضغط على فرق المراجعة لحذف ملاحظات حرجة من تقارير مجلس الإدارة.
                </li>
                <li>
                  <strong className="text-foreground">حصانة المراجع وبروتوكول التصعيد السيادي:</strong> تفعيل قنوات الإبلاغ المحمية (Whistleblowing Protocol) وعقد اجتماعات غير معلنة مباشرة مع رئيس لجنة المراجعة دون علم الرئيس التنفيذي وفق المعيار الدولي IIA GIAS 8.1.
                </li>
              </ul>
            </div>

            {/* Module 3: COSO Maturity Profiling & Deficiency Severity */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 3: تقييم نضج وتصنيف أوجه القصور
                </Badge>
                <Layers className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                تصنيف أوجه القصور الرقابي ونموذج نضج COSO المؤسسي (CMMI)
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">التمايز الفني الدقيق لعيوب الرقابة (SOX 404 & GIAS):</strong>
                  <div className="mt-1 space-y-1">
                    <p>• <strong>قصور رقابي (Control Deficiency):</strong> خلل تشغيلي منعزل يعالج داخلياً على مستوى الإدارة الوسطى.</p>
                    <p>• <strong>قصور هام (Significant Deficiency):</strong> خلل هيكلي يؤثر سلباً على الرقابة لكنه لا يصل لدرجة التحريف الجوهري؛ يُرفع للجنة المراجعة.</p>
                    <p>• <strong>ضعف جوهري (Material Weakness):</strong> وجود احتمال معقول ألا تمنع الضوابط تحريفاً مالياً جسيماً؛ يستوجب الإفصاح المالي العام فوراً.</p>
                  </div>
                </li>
                <li>
                  <strong className="text-foreground">مستويات نضج الحوكمة والرقابة الخمسة (CMMI Levels):</strong> من المستوى 1 (ارتجالي وفوضوي) إلى المستوى 3 (موثق ومعياري)، وصولاً إلى المستوى 5 (رقابة ذاتية التحسين مدفوعة بالذكاء الاصطناعي والتنبؤ الاستباقي).
                </li>
              </ul>
            </div>

            {/* Module 4: Emerging Tech & Combined Assurance */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 4: التوكيد المشترك والذكاء الاصطناعي
                </Badge>
                <Scale className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                حوكمة خوارزميات الذكاء الاصطناعي وهندسة التوكيد المشترك (Combined Assurance)
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">حوكمة نماذج الذكاء الاصطناعي (AI Governance Audit):</strong> تدقيق خوارزميات اتخاذ القرار الآلية لكشف التحيز الخوارزمي (Algorithmic Bias)، وتتبع انجراف البيانات (Data Drift)، والامتثال للتشريعات الدولية (EU AI Act & NIST AI RMF).
                </li>
                <li>
                  <strong className="text-foreground">خريطة التأكيد المشترك الشاملة (Combined Assurance Map):</strong> تنسيق جهود الخط الأول (التشغيل)، والخط الثاني (إدارة المخاطر والالتزام والأمن السيبراني)، والخط الثالث (المراجعة الداخلية)، لمنع الازدواجية وإلغاء فجوات التغطية (Assurance Fatigue).
                </li>
                <li>
                  <strong className="text-foreground">رقابة الصمود السيبراني وسلاسل التوريد (Cyber Resilience):</strong> تدقيق اختبارات الإجهاد وسيناريوهات استمرارية الأعمال عند تعرض مزودي الخدمات السحابية والشركاء الخارجيين لهجمات فدية واسعة.
                </li>
              </ul>
            </div>
          </div>

          {/* Advanced Real-World Scenario / Masterclass Dilemma */}
          <div className="p-5 sm:p-6 rounded-2xl bg-card border-2 border-primary/20 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5">
                دراسة حالة متقدمة للمحترفين ⚡
              </Badge>
              <h5 className="text-sm sm:text-base font-black text-foreground">
                معضلة الانهيار الخفي في سيولة المشتقات وتواطؤ الإدارة التنفيذية
              </h5>
            </div>

            <div className="p-4 rounded-xl bg-secondary/50 border border-border/80 text-xs sm:text-sm text-foreground/90 space-y-2 leading-relaxed">
              <p>
                <strong>السيناريو المعقد:</strong> في أحد البنوك الاستثمارية الكبرى، اتفق المدير المالي التنفيذي (CFO) مع مدير الخزينة على الدخول في عقود مشتقات أسعار فائدة معقدة خارج الميزانية (Off-Balance-Sheet Swaps) بهدف تحقيق أرباح فصلية استثنائية تؤهلهم للحصول على مكافآت سنوية ضخمة. تم تصنيف هذه العمليات محاسبياً بطريقة تمويهية لتفلت من حدود تقارير المخاطر اليومية للخط الثاني.
              </p>
              <p>
                <strong>التشخيص الرقابي المتخصص:</strong> أثناء مراجعة ربع سنوية غير مجدولة لسيولة الخزينة، لاحظ فريق المراجعة الداخلية المتقدم تباعداً غير مفسر (Divergence) بين رصيد النقدية الفعلي ومؤشر KRI لمخاطر أسعار الفائدة. بدلاً من الاعتماد على إيضاحات المدير المالي الشفهية، قام المراجع بتفعيل صلاحيات المراجعة السيادية المباشرة لفحص سجلات التداول عبر غرفة المقاصة الخارجية ومطابقتها مع دفاتر المحاسبة العامة.
              </p>
              <p>
                <strong>الحل الرقابي الاستراتيجي:</strong> كشف المراجع أن حجم التعرض الفعلي تجاوز شهية المخاطر المعتمدة من مجلس الإدارة بنسبة 340%! تم تفعيل بروتوكول الجلسة المغلقة الطارئة (In-Camera Emergency Session) مع رئيس لجنة المراجعة خلال 12 ساعة، وتصنيف الحالة رسمياً كـ "ضعف جوهري في البيئة الرقابية وتجاوز إداري متعمد"، مما مكن المجلس من تفكيك المراكز المالية قبل وقوع كارثة إفلاس كارثية وإقالة المتورطين فوراً.
              </p>
            </div>
          </div>

          {/* Bottom Return Button */}

        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={3}
          stageTitle="المرحلة 3: الحوكمة المؤسسية وإدارة المخاطر"
          defaultExpanded={true} onClose={() => setIsQuizExpanded(false)}
          hideHeader={true}
          className="mt-2"
          onCompleted={(score) => {
            onUpdateProgress({
              ...progressRecord,
              quizPassed: score >= 70,
              quizScore: score
            });
          }}
        />
      )}


    </div>
  );
}

