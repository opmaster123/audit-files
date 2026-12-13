// src/components/internal-audit/AiAuditMentorModal.tsx
// AI Auditor Mentor & Copilot (المرشد الرقابي بالذكاء الاصطناعي)
// Context-aware AI assistant for Internal Audit Map (/map)
// Features:
// 1. محلل ومقيم الملاحظات الرقابية بالأركان الخمسة (5 C's Finding Analyzer & Refactorer)
// 2. مستشار معايير GIAS 2024 والحوكمة وإدارة المخاطر
// 3. محاكي أسئلة المقابلات التتبعية (Walkthrough Interview Coach) للـ 16 إدارة
// 4. محادثة تفاعلية حية مع المرشد الرقابي (Interactive Coaching Chat)

import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  BrainCircuit,
  Scale,
  FileCheck,
  Building2,
  Copy,
  Check,
  Send,
  RotateCcw,
  Lightbulb,
  AlertTriangle,
  ShieldCheck,
  Layers,
  ArrowRight,
  Bot,
  User,
  CheckCircle2,
  HelpCircle,
  Wand2,
  Workflow
} from "lucide-react";

interface AiAuditMentorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeStageNumber?: number;
  activeStageTitle?: string;
}

type MentorTab = "analyzer_5c" | "standards_gias" | "walkthrough_coach" | "live_chat";

// Pre-packaged realistic sample audit findings for fast 1-click testing
const SAMPLE_FINDINGS = [
  {
    id: "sample-1",
    title: "المشتريات: تجزئة أوامر الشراء المباشر للالتفاف على سقف الصلاحيات",
    rawDraft: "لوحظ أثناء فحص عينة من أوامر الشراء في إدارة المشتريات وجود تكرار لإصدار أوامر شراء لنفس المورد خلال أسبوع واحد بقيم 48,000 ريال و 49,000 ريال، لتفادي تجاوز صلاحية مدير المشتريات المحددة بـ 50,000 ريال والتي تتطلب موافقة الرئيس التنفيذي."
  },
  {
    id: "sample-2",
    title: "المستودعات: وجود بضائع راكدة وتالفة دون تكوين مخصص هبوط",
    rawDraft: "تمت معاينة المستودع المركزي وتبين وجود بضائع ومواد استهلاكية مخزنة منذ أكثر من عامين بدون حركة وقيمتها الدفترية 320,000 ريال، وبعضها تالف تماماً دون إجراء جرد دوري معتمد أو تكوين مخصص مالي مقابلها في القوائم المالية."
  },
  {
    id: "sample-3",
    title: "تقنية المعلومات: استمرار صلاحيات الموظفين المستقيلين على نظام ERP",
    rawDraft: "من خلال مطابقة كشف الموارد البشرية للموظفين المنتهية خدماتهم مع قائمة المستخدمين النشطين بنظام ERP، تبين بقاء 7 حسابات لموظفين مستقيلين نشطة وقابلة للدخول، من بينها حسابان يمتلكان صلاحية اعتماد القيود المحاسبية."
  }
];

// Pre-defined high-yield GIAS 2024 queries
const QUICK_STANDARDS_PROMPTS = [
  {
    topic: "التبعية المزدوجة والاستقلالية",
    question: "كيف ترسخ المعايير العالمية GIAS 2024 التبعية المزدوجة لرئيس المراجعة (CAE)؟",
    domain: "المجال الثالث: حوكمة وظيفة المراجعة الداخلية (المبدأ 6 و 7)"
  },
  {
    topic: "التخطيط المبني على المخاطر (RBAAP)",
    question: "ما هي المتطلبات الإلزامية لإعداد الخطة السنوية المبنية على المخاطر واعتمادها؟",
    domain: "المجال الرابع: إدارة وظيفة المراجعة الداخلية (المبدأ 9)"
  },
  {
    topic: "برنامج توكيد الجودة (QAIP & EQA)",
    question: "ما هي شروط الفحص الخارجي المستقل لجودة المراجعة كل 5 سنوات لاستحقاق تصنيف التوافق العام (GC)؟",
    domain: "المجال الرابع: المبدأ 12 (برنامج ضمان وتحسين الجودة)"
  },
  {
    topic: "صياغة الملاحظات الخماسية (5 C's)",
    question: "كيف تفرق المعايير المهنية بين العَرَض السطحي (Symptom) والسبب الجذري الحقيقي (Root Cause)؟",
    domain: "المجال الخامس: تنفيذ خدمات المراجعة الداخلية (المبدأ 14)"
  }
];

// Departments for Walkthrough Coach
const WALKTHROUGH_DEPTS = [
  { id: "procurement", name: "إدارة المشتريات والعقود", keyCycle: "طلب الشراء -> الترسية -> أمر الشراء -> الاستلام" },
  { id: "inventory", name: "المستودعات وإدارة المخزون", keyCycle: "محضر الاستلام -> الصرف -> الجرد الدوري -> التوالف" },
  { id: "treasury", name: "الخزينة والمدفوعات النقدية", keyCycle: "طلب الصرف -> التوقيع المزدوج -> المطابقة البنكية -> العهد" },
  { id: "it", name: "تقنية المعلومات وأمن السيبراني", keyCycle: "إدارة الصلاحيات -> النسخ الاحتياطي -> خطة الطوارئ DRP" },
  { id: "hr", name: "الموارد البشرية والرواتب", keyCycle: "التوظيف -> مسير الرواتب -> مكافأة نهاية الخدمة -> الإجازات" },
  { id: "sales", name: "المبيعات والائتمان والتحصيل", keyCycle: "سقف الائتمان -> أمر البيع -> الفوترة -> تسوية الحسابات" }
];

export default function AiAuditMentorModal({
  isOpen,
  onClose,
  activeStageNumber = 1,
  activeStageTitle = "محطة التعلم الرقابي"
}: AiAuditMentorModalProps) {
  const [activeTab, setActiveTab] = useState<MentorTab>("analyzer_5c");

  // 1. Finding Analyzer State
  const [draftFinding, setDraftFinding] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<{
    score: number;
    scoreRating: string;
    condition: string;
    criteria: string;
    cause: string;
    consequence: string;
    action: string;
    managerNotes: string[];
    giasStandardRef: string;
    refactoredFinding: string;
  } | null>(null);

  // 2. Standards Advisor State
  const [selectedStandardQuery, setSelectedStandardQuery] = useState<string>("");
  const [standardAnswer, setStandardAnswer] = useState<{
    title: string;
    domain: string;
    answerSummary: string;
    keyRequirements: string[];
    practicalTip: string;
    pitfallToAvoid: string;
  } | null>(null);

  // 3. Walkthrough Coach State
  const [selectedDeptId, setSelectedDeptId] = useState<string>("procurement");

  // 4. Live Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "ai"; text: string; time: string }>>([
    {
      sender: "ai",
      text: `مرحباً بك! أنا مرشدك الرقابي الذكي بالذكاء الاصطناعي (AI Audit Mentor). أنا هنا لمساعدتك في استيعاب معايير GIAS 2024، تقييم صياغة ملاحظاتك بالأركان الخمسة، تجهيز أسئلة الفحص التتبعي، أو الإجابة على أي تساؤل يتعلق بالمرحلة الحالية: (${activeStageTitle}). ما الذي تود التدرب عليه الآن؟`,
      time: "الآن"
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isCopilotTyping, setIsCopilotTyping] = useState<boolean>(false);

  // Handle Finding Analysis
  const handleAnalyzeFinding = () => {
    if (!draftFinding.trim()) {
      toast.error("يرجى كتابة نص الملاحظة الرقابية أو اختيار نموذج جاهز للفحص أولاً.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    setTimeout(() => {
      setIsAnalyzing(false);

      // Intelligent heuristic analysis simulation
      const text = draftFinding.toLowerCase();
      const hasNumbers = /\d+/.test(text);
      const isShort = draftFinding.trim().length < 80;

      let score = 88;
      let scoreRating = "صياغة جيدة جداً مع فرص تحسين مهني";

      if (isShort) {
        score = 65;
        scoreRating = "صياغة أولية تفتقر للأثر المالي والسبب الجذري";
      } else if (hasNumbers) {
        score = 92;
        scoreRating = "صياغة ممتازة ومحددة القيمة والأثر";
      }

      setAnalysisResult({
        score,
        scoreRating,
        condition: "الحالة الواقعية (Condition): " + draftFinding.trim(),
        criteria: "المعيار الواجب تطبيقه (Criteria): دليل السياسات والإجراءات المعتمد (SOP) ومصفوفة الصلاحيات المالية (DOA)، إضافة للمعيار الدولي GIAS 2024 (المجال 5 - تنفيذ خدمات المراجعة والضوابط الرقابية الوقائية).",
        cause: "السبب الجذري (Root Cause): تحليل الـ (5 Whys) يوضح غياب ضابط رقابي مبرمج بنظام ERP لمنع تجزئة الأوامر تلقائياً، وضعف الإشراف المباشر على التزام المشترين بسقوف الصلاحيات.",
        consequence: "الأثر والمخاطر (Consequence): تآكل فاعلية حوكمة الصلاحيات المالية، تعريض أصول المنشأة لمخاطر التواطؤ أو الشراء غير الاقتصادي، وفقدان ميزة الخصم الكمي على الشراء المجمع.",
        action: "التوصية وخطط العمل التصحيحية (Corrective Action): 1) تفعيل ضابط مبرمج بنظام ERP يدمج أوامر الشراء لنفس المورد الصادرة خلال 30 يوماً ويحتسبها كعملية واحدة ملزمة لموافقة الرئيس التنفيذي. 2) مراجعة كافة المشتريات المباشرة للشهرين الماضيين وحصر أي تجاوزات نظامية.",
        managerNotes: [
          "احرص دائماً على تجنب الألفاظ الاتهامية الحادة؛ استبدل 'تحايل المشترين' بـ 'عدم الالتزام بضوابط سقف الصلاحيات المعتمدة'.",
          "حدد دائماً الأثر المالي الدقيق والنسبة المئوية من إجمالي مجتمع العينة لتعزيز مصداقية الملاحظة أمام لجنة المراجعة.",
          "تأكد من إرفاق أرقام أوامر الشراء وتواريخها المحددة كروابط مرجعية بأوراق العمل (Cross-Referencing)."
        ],
        giasStandardRef: "GIAS 2024 - Domain 5: Performing Internal Audit Services (Standard 14.1 & 14.2)",
        refactoredFinding: `العنوان: تجزئة أوامر الشراء المباشر للالتفاف على سقف الصلاحيات المالية المحدد بمصفوفة (DOA).

1. الحالة (Condition):
أظهر فحص عينة عمليات الشراء للفترة وجود أوامر شراء متعددة للمورد ذاته صادرة خلال فترات متقاربة (أقل من أسبوع) بقيم تقل عن 50,000 ريال، بمجموع إجمالي تجاوز الحد المخول لمدير المشتريات.

2. المعيار (Criteria):
تنص المادة (4-2) من لائحة الصلاحيات المالية وسياسة المشتريات المعتمدة على حظر تجزئة الصفقات لتفادي مستويات الاعتماد الأعلى، وإلزامية مصادقة الرئيس التنفيذي على أي عمليات تتجاوز 50,000 ريال.

3. السبب الجذري (Cause):
غياب الربط الآلي الرقابي بنظام ERP لمنع تكرار أوامر الشراء للمورد نفسه خلال فترة محددة دون تنبيه تدقيقي مسبق.

4. الأثر والمخاطر (Consequence):
مخاطر تجاوز الرقابة الداخلية وإمكانية التواطؤ في التسعير، مع حرمان الشركة من ميزات الشراء التنافسي والخصم التجاري.

5. التوصية المقترحة (Recommendation):
أ) إلزام إدارة تقنية المعلومات ببرمجة قيد آلي في نظام ERP يجمع مشتريات المورد خلال 30 يوماً آلياً.
ب) إخضاع كافة أوامر الشراء الصادرة لمراجعة لاحقة وتحديث إقرارات الإفصاح وتضارب المصالح للمشترين.`
      });

      toast.success("تم تحليل الملاحظة وتقييمها بالأركان الخمسة بنجاح!");
    }, 900);
  };

  // Handle Standard Question
  const handleQueryStandard = (q: string, domain: string) => {
    setSelectedStandardQuery(q);

    setStandardAnswer({
      title: q,
      domain: domain,
      answerSummary: "وفق المعايير العالمية الحديثة للمراجعة الداخلية (IIA GIAS 2024)، تم التشديد على أن وظيفة المراجعة الداخلية لا تحقق أهدافها إلا من خلال التمكين المؤسسي، والتبعية الوظيفية المباشرة لمجلس الإدارة أو لجنة المراجعة، مع حفظ الاستقلالية الموضوعية.",
      keyRequirements: [
        "يجب أن يصادق مجلس الإدارة أو لجنة المراجعة سنوياً على ميثاق المراجعة الداخلية (Audit Charter) وخطة المراجعة السنوية المبنية على المخاطر.",
        "التبعية المزدوجة (Dual Reporting) ملزمة: وظيفية للجنة المراجعة (التعيين، المكافآت، الموازنة، التقييم)، وإدارية للرئيس التنفيذي للتسهيلات اليومية.",
        "يحظر على المراجع الداخلي تولي أي مسؤوليات تشغيلية تنفيذية أو تصميم أنظمة الرقابة المباشرة لضمان الحيادية.",
        "يجب الإفصاح الفوري للجنة المراجعة عن أي قيود على نطاق العمل أو رفض غير مبرر لتقديم البيانات والأدلة."
      ],
      practicalTip: "تأكد من توثيق الاجتماعات الدورية المغلقة (In-Camera Sessions) بين رئيس المراجعة ولجنة المراجعة دون حضور الإدارة التنفيذية، فهذا مؤشر امتثال جوهري في فحص الجودة الخارجي (EQA).",
      pitfallToAvoid: "قبول تكليف رئيس المراجعة برئاسة لجان ترسية المشتريات أو التحقيقات الإدارية الروتينية، مما يفقد إدارة المراجعة استقلاليتها."
    });
  };

  // Handle Walkthrough Depart Guidance
  const currentDeptWalkthrough = useMemo(() => {
    const dept = WALKTHROUGH_DEPTS.find(d => d.id === selectedDeptId) || WALKTHROUGH_DEPTS[0];

    const dataMap: Record<string, {
      questions: string[];
      evidenceDocs: string[];
      redFlags: string[];
      sodRules: string[];
    }> = {
      procurement: {
        questions: [
          "كيف تتأكدون من أن طلب الشراء معتمد من صاحب الصلاحية ومدرج ضمن الموازنة التقديرية المعتمدة؟",
          "ما هي الآلية المتبعة عند استلام عروض الأسعار؟ وهل يتم فتح المظاريف في جلسة مشتركة؟",
          "كيف يتم تقييم الموردين سنوياً؟ وما الإجراء في حال تأخر التوريد أو ورود بضاعة غير مطابقة؟",
          "هل يملك المشترون صلاحية تعديل أسعار أوامر الشراء بعد اعتمادها بالنظام؟"
        ],
        evidenceDocs: [
          "طلب الشراء المعتمد (PR) ومطابقته مع بند الميزانية (Budget Allocation).",
          "عروض الأسعار الثلاثة وجدول المقارنة الفنية والمالية (Comparative Bid Analysis).",
          "أمر الشراء الرسمي المعتمد (PO) مع الشروط والأحكام.",
          "سجل قيد وتقييم الموردين وتحديث سجلاتهم الضريبية والتجارية."
        ],
        redFlags: [
          "تكرار الشراء من مورد واحد حديث التسجيل دون مبرر فني حصري.",
          "تشابه عناوين أو أرقام حسابات موردين متنافسين في نفس المناقصة.",
          "إصدار أوامر شراء لاحقة بعد استلام البضاعة (Retroactive POs).",
          "غياب عقود موثقة للخدمات الاستشارية أو التسويقية ذات المبالغ الكبيرة."
        ],
        sodRules: [
          "فصل منشئ طلب الشراء عن المشتري المفاوض.",
          "فصل المشتري عن لجنة استلام البضائع وفحصها بالمستودعات.",
          "فصل مسؤول المشتريات عن إدارة وتفعيل حسابات الموردين بنظام ERP."
        ]
      },
      inventory: {
        questions: [
          "ما هي الخطوات الدقيقة التي يتبعها أمين المستودع عند وصول شحنة جديدة؟",
          "كيف يتم التمييز الفعلي بين البضائع المقبولة والبضائع المرفوضة قيد الفحص؟",
          "متى يتم إجراء الجرد الفعلي؟ ومن يشرف عليه من خارج إدارة المستودعات؟",
          "كيف يتم التعامل مع الأصناف التالفة أو البطيئة الحركة ومستويات إعادة الطلب؟"
        ],
        evidenceDocs: [
          "إشعار استلام البضائع الأولي ومحضر الفحص الفني (GRN).",
          "أذونات الصرف المخزني المعتمدة وتوقيع المستلم.",
          "محاضر لجان الجرد المفاجئ والدوري السنوي ومطابقات الفروقات.",
          "تقرير أعمار المخزون وسجل المواد الراكدة (Aging Report)."
        ],
        redFlags: [
          "تسوية فروقات الجرد دفترياً دون تشكيل لجنة تحقيق واعتماد الإدارة المالية.",
          "تراكم بضائع مرتجعة دون تسجيلها بالنظام الفوري.",
          "دخول شاحنات وتفريغ حمولات خارج ساعات العمل الرسمية دون إذن مسبق.",
          "تطابق مستمر بنسبة 100% بين الرصيد الدفتري والفعلي في أصناف عالية الحركة (مؤشر جرد شكلي)."
        ],
        sodRules: [
          "فصل أمين المستودع عن موظف تسجيل القيود المخزنية في النظام.",
          "حظر مشاركة أمناء المستودعات في لجان الجرد الفعلي لأماناتهم.",
          "فصل صلاحية الصرف المخزني عن صلاحية طلب الشراء."
        ]
      },
      it: {
        questions: [
          "كيف يتم طلب وتعديل وإلغاء صلاحيات المستخدمين على قواعد البيانات والأنظمة الحرجة؟",
          "ما هي دورية مراجعة الحسابات ذات الصلاحيات الفائقة (Admin / Root Access)؟",
          "أين تحفظ النسخ الاحتياطية (Backups)؟ وهل تم اختبار استرجاعها بنجاح مؤخراً؟",
          "كيف يتم توثيق واعتماد التغييرات البرمجية (Change Management) قبل نشرها للبيئة الحية؟"
        ],
        evidenceDocs: [
          "نماذج طلب الصلاحيات المعتمدة وسجل موافقة مدراء الإدارات المعنية.",
          "سجل سجلات الدخول والأحداث الأمنية (Security Log Audit Trail).",
          "محضر اختبار استرجاع النسخ الاحتياطية (Restoration Test Report).",
          "سجل طلبات التعديل البرمجي (RFC) وموافقة لجنة التغيير (CAB)."
        ],
        redFlags: [
          "مشاركة كلمات المرور للحسابات العامة المشتركة بين عدة موظفين.",
          "عدم إلغاء صلاحيات موظفين غادروا المنشأة منذ أسابيع أو أشهر.",
          "إجراء تعديلات مباشرة على قاعدة البيانات الحية (Live Database) دون تتبع رسمي.",
          "فشل خطة الطوارئ (DRP) في الاختبارات الدورية وتأخر الاستجابة."
        ],
        sodRules: [
          "فصل المطورين البرمجيين (Developers) عن البيئة التشغيلية الحية (Production).",
          "فصل مسؤول إدارة قواعد البيانات عن مسؤول أمن المعلومات والتدقيق السيبراني.",
          "حظر صلاحية تعديل سجلات الدخول (Logs) على مدراء النظام أنفسهم."
        ]
      },
      treasury: {
        questions: [
          "ما هي مستويات الصلاحيات المعتمدة للتحويلات البنكية الإلكترونية؟",
          "كيف ومتى يتم إعداد مذكرات التسوية البنكية الشهرية؟ ومن يراجعها؟",
          "ما هي الإجراءات المتبعة عند تغيير أرقام الحسابات البنكية للموردين (IBANs)؟",
          "كيف تدار العهد النقدية؟ وما هو سقف الصرف المسموح به نقداً؟"
        ],
        evidenceDocs: [
          "مصفوفة التوقيعات البنكية المزدوجة المعتمدة لدى البنوك.",
          "مذكرات التسوية البنكية الشهرية الموقعة مع كشوف البنك الرسمية.",
          "سجل التحقق المستقل من الحسابات البنكية الجديدة للموردين (Call-back confirmations).",
          "محاضر الجرد المفاجئ للخزينة النقدية وصناديق العهد."
        ],
        redFlags: [
          "وجود تسويات بنكية قديمة معلقة لأكثر من 60 يوماً دون فحص مالي وتوضيح.",
          "طلب تغيير حساب المورد البنكي عبر بريد إلكتروني غير رسمي دون اتصال هاتفي توثيقي.",
          "استخدام شيكات موقعة على بياض محفوظة بالخزينة لتسيير العمليات.",
          "صرف مبالغ ضخمة نقداً لتفادي التحويل البنكي الخاضع للرقابة."
        ],
        sodRules: [
          "فصل منشئ التحويل البنكي عن المعتمد الأول والثاني (Maker / Checker / Approver).",
          "فصل أمين الخزينة عن موظف إعداد التسويات البنكية ومطابقة الحسابات.",
          "فصل مستلم الإيرادات النقدية عن موظف تسجيل قيود دفتر الأستاذ العام."
        ]
      },
      hr: {
        questions: [
          "كيف يتم التحقق من صحة مسير الرواتب الشهري قبل إرساله للبنك بنظام حماية الأجور؟",
          "ما هي الضوابط المتبعة لمنع إضافة موظفين وهميين (Ghost Employees) في المسير؟",
          "كيف يتم اعتماد ساعات العمل الإضافي والمكافآت السنوية؟",
          "ما هو الإجراء المتبع عند انتهاء خدمات موظف وإخلاء طرفه واسترداد عهده؟"
        ],
        evidenceDocs: [
          "مسير الرواتب المعتمد ومطابقته مع الشهر السابق مع تقرير فروقات الرواتب.",
          "ملفات الموظفين المكتملة وعقود العمل الموثقة بنظام قوى / التأمينات الاجتماعية.",
          "نماذج إخلاء الطرف المعتمدة وتوقيعات كافة الإدارات على براءة الذمة.",
          "سجل تقييمات الأداء السنوية وقرارات الترقية والمكافآت."
        ],
        redFlags: [
          "تكرار نفس رقم الحساب البنكي (IBAN) لأكثر من موظف مختلف في مسير الرواتب.",
          "صرف رواتب لموظفين لا توجد لهم ملفات وظيفية أو إثباتات حضور وانصراف.",
          "تسليم شيكات نهاية الخدمة دون استرجاع أصول أو عهد تقنية ومفاتيح سيارات الشركة.",
          "ارتفاع غير مبرر في ساعات العمل الإضافي لقسم محدد دون زيادة في المخرجات."
        ],
        sodRules: [
          "فصل مسؤول إعداد كشف الرواتب عن مسؤول إدخال بيانات التعيينات وإنهاء الخدمات.",
          "فصل مسؤول الرواتب في الموارد البشرية عن مسؤول التحويل المالي بالخزينة.",
          "فصل صلاحية إقرار الزيادات والمكافآت عن مسؤول إدخالها في النظام."
        ]
      },
      sales: {
        questions: [
          "كيف يتم تحديد وتعديل سقف الائتمان للعملاء؟ ومن يملك صلاحية تجاوزه؟",
          "ما هي دورية إرسال مصادقات أرصدة المدينين والتحقق من المديونيات المتأخرة؟",
          "كيف يتم اعتماد الخصومات التجارية والعروض الترويجية وعمولات مناديب المبيعات؟",
          "ما هو الإجراء عند إعدام ديون معدومة أو استلام مبالغ نقدية من العملاء؟"
        ],
        evidenceDocs: [
          "ملف دراسة الائتمان وسجل موافقة لجنة الائتمان على الحدود الائتمانية.",
          "تقرير أعمار الديون (Aging of Accounts Receivable) وسجل المخصصات.",
          "فواتير المبيعات وأوامر التسليم الموقعة من العميل بالاستلام (POD).",
          "محاضر اعتماد شطب الديون المعدومة وموافقة مجلس الإدارة."
        ],
        redFlags: [
          "تجاوز سقف الائتمان لعميل متعثر في السداد دون موافقة لجنة الائتمان.",
          "إلغاء فواتير مبيعات سابقة بعد إقفال الفترة المالية وإعادة إصدارها بأسعار أقل.",
          "تحصيل أموال نقدية من العملاء بواسطة مندوب المبيعات دون إيداعها بالحساب الرسمي فوراً.",
          "تسجيل مبيعات خيالية في نهاية السنة المالية لتحقيق مستهدف التارجت ثم إلغاؤها بعد ذلك."
        ],
        sodRules: [
          "فصل مندوب المبيعات عن صلاحية تحديد السقف الائتماني للعميل.",
          "فصل مسؤول الفوترة وإدارة حسابات المدينين عن موظفي التحصيل الميداني.",
          "فصل صلاحية اعتماد إعدام الديون عن موظفي متابعة الائتمان والمبيعات."
        ]
      }
    };

    return {
      ...dept,
      details: dataMap[dept.id] || dataMap.procurement
    };
  }, [selectedDeptId]);

  // Handle Live Chat Send
  const handleSendChat = () => {
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    const newMsg = {
      sender: "user" as const,
      text: userText,
      time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })
    };

    setChatMessages(prev => [...prev, newMsg]);
    setChatInput("");
    setIsCopilotTyping(true);

    setTimeout(() => {
      setIsCopilotTyping(false);

      let aiResponse = "";
      const lower = userText.toLowerCase();

      if (lower.includes("خمسة") || lower.includes("5 c") || lower.includes("ملاحظة")) {
        aiResponse = "لصياغة ملاحظة رقابية متكاملة وفق معايير GIAS 2024، احرص على أركان الـ 5 C's: 1) الحالة (ما وجدته بدقة وأرقام) 2) المعيار (السياسة أو المعيار الملزم) 3) السبب الجذري (لماذا حدث ذلك بالـ 5 Whys) 4) الأثر (المخاطر التشغيلية والمالية) 5) التوصية (إجراء تصحيحي جذري وقابل للقياس). يمكنك استخدام تبويب 'محلل الملاحظات' أعلى النافذة لفحص صياغتك فورياً!";
      } else if (lower.includes("عينة") || lower.includes("عينات") || lower.includes("حجم")) {
        aiResponse = "في المعاينة الرقابية المهنية، لا يتم الاعتماد على التخمين! نحدد أولاً مستوى الأهمية النسبية، ثم معدل الخطأ المقبول (Tolerable Error)، ومستوى الثقة المطلوب (عادة 90% إلى 95%). إذا كان المجتمع يتجاوز 5,000 عملية والضابط حرج، فاختبار 25 إلى 45 عينة يمثل الحد الأدنى القياسي لاختبار فاعلية التشغيل. استخدم 'حاسبة العينات الإحصائية' في المستوى 10 للمنصة!";
      } else if (lower.includes("ميثاق") || lower.includes("تأسيس") || lower.includes("charter")) {
        aiResponse = "ميثاق المراجعة الداخلية (Audit Charter) هو الوثيقة الدستورية التي تمنح الإدارة صلاحية الوصول غير المقيد لكافة السجلات والأصول والاجتماعات. يجب أن يعتمد سنوياً من لجنة المراجعة ومجلس الإدارة، وينص صراحة على التبعية الوظيفية للجنة والإدارية للرئيس التنفيذي. لدينا في حقيبة النماذج المعتمدة قالب ميثاق معتمد رقم (TMP-01) جاهز للتنزيل!";
      } else if (lower.includes("احتيال") || lower.includes("تزوير") || lower.includes("fraud")) {
        aiResponse = "المراجع الداخلي ليس محققاً جنائياً أصيلاً، لكن المعيار 12.2 يُلزمه بامتلاك المعرفة الكافية لتقييم مخاطر الاحتيال والتعرف على مؤشرات الخطر الحمراء (Red Flags). عند الاشتباه القوي في تلاعب مالي، يتم إخطار رئيس المراجعة (CAE) فوراً لتفعيل مسار الفحص الخاص، والتنسيق مع المستشار القانوني ولجنة المراجعة لتوثيق الأدلة الرقمية دون إثارة انتباه المشتبه بهم.";
      } else {
        aiResponse = `بناءً على المعايير العالمية الحديثة (IIA GIAS 2024) وأفضل الممارسات: سؤالك مهم جداً ومتقاطع مع أهداف (${activeStageTitle}). تذكر دائماً أن القيمة المضافة الحقيقية للمراجع تكمن في تقديم تأكيد موضوعي ومستقل واستشارات تساعد المنظمة على تحقيق أهدافها وحماية أصولها، مع ترسيخ الشك المهني الإيجابي في كل فحص. هل تود أن نطبق ذلك عملياً على دراسة حالة أو أداة من أدوات المنصة؟`;
      }

      setChatMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: aiResponse,
          time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    }, 850);
  };

  const copyToClipboard = (content: string, successMessage: string) => {
    navigator.clipboard.writeText(content);
    toast.success(successMessage);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl w-[95vw] p-0 overflow-hidden rounded-3xl border border-primary/30 bg-card shadow-2xl font-sans text-right max-h-[92vh] flex flex-col" dir="rtl">
        {/* Header */}
        <DialogHeader className="p-5 sm:p-6 bg-gradient-to-r from-card via-card to-primary/10 border-b border-border/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shrink-0 text-right">
          <div className="space-y-1 text-right">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5 gap-1.5 shadow-xs">
                <span>المرشد الرقابي بالذكاء الاصطناعي</span>
              </Badge>
              <Badge variant="outline" className="text-xs font-mono border-primary/40 text-primary bg-primary/5">
                GIAS 2024 Copilot
              </Badge>
              <Badge variant="secondary" className="text-xs text-muted-foreground bg-secondary">
                المحطة النشطة: المستوى {activeStageNumber}
              </Badge>
            </div>
            <DialogTitle className="text-lg md:text-xl font-black text-foreground flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary shrink-0" />
              <span>مستشارك الرقابي الذكي ومقيم الكفاءة الميدانية</span>
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-foreground/80">
              تقييم الملاحظات الرقابية بالمعايير الخمسة (5 C's)، استشارات معايير 2024، وتوليد أسئلة المقابلات التتبعية للـ 16 إدارة.
            </DialogDescription>
          </div>
        </DialogHeader>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 p-2 bg-muted/40 border-b border-border/80 overflow-x-auto shrink-0 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab("analyzer_5c")}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer",
              activeTab === "analyzer_5c"
                ? "bg-primary text-primary-foreground shadow-xs font-black"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            )}
          >
            <Wand2 className="w-4 h-4" />
            <span>محلل ومقيم الملاحظات (5 C's)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("standards_gias")}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer",
              activeTab === "standards_gias"
                ? "bg-primary text-primary-foreground shadow-xs font-black"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            )}
          >
            <Scale className="w-4 h-4" />
            <span>مستشار المعايير GIAS 2024</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("walkthrough_coach")}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer",
              activeTab === "walkthrough_coach"
                ? "bg-primary text-primary-foreground shadow-xs font-black"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            )}
          >
            <Building2 className="w-4 h-4" />
            <span>أسئلة الفحص التتبعي (16 إدارة)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("live_chat")}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer",
              activeTab === "live_chat"
                ? "bg-primary text-primary-foreground shadow-xs font-black"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            )}
          >
            <Bot className="w-4 h-4" />
            <span>المحادثة الاستشارية الحية</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">

          {/* ===================================================================== */}
          {/* TAB 1: 5 C'S FINDING ANALYZER */}
          {/* ===================================================================== */}
          {activeTab === "analyzer_5c" && (
            <div className="space-y-6">
              {/* Instructions and Quick Sample Chips */}
              <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <span className="text-xs sm:text-sm font-black text-foreground flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4 text-primary" />
                    <span>اكتب مسودة ملاحظتك الرقابية، أو اختر نموذجاً تجريبياً للفحص الفوري:</span>
                  </span>
                  <Badge variant="outline" className="text-[11px] font-mono border-primary/30 text-primary">
                    Standard 14.1 GIAS
                  </Badge>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {SAMPLE_FINDINGS.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => setDraftFinding(sample.rawDraft)}
                      className="text-xs px-2.5 py-1.5 rounded-lg bg-card border border-border/80 text-foreground/80 hover:text-primary hover:border-primary/50 transition-all cursor-pointer font-medium text-right"
                    >
                      💡 {sample.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Area */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-bold text-foreground block">
                  نص الملاحظة الرقابية المراد تحليلها وصياغتها بالأركان الخمسة:
                </label>
                <Textarea
                  value={draftFinding}
                  onChange={(e) => setDraftFinding(e.target.value)}
                  placeholder="مثال: لوحظ أثناء فحص قسم المشتريات وجود فواتير تم سدادها دون إرفاق محضر فحص واستلام البضائع بالمستودع بقيمة 150,000 ريال..."
                  rows={4}
                  className="rounded-2xl border-border/80 text-sm leading-relaxed p-3.5 focus-visible:ring-primary/40"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <Button
                  type="button"
                  onClick={handleAnalyzeFinding}
                  disabled={isAnalyzing || !draftFinding.trim()}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-black text-sm rounded-xl px-6 h-11 gap-2 shadow-xs cursor-pointer"
                >
                  {isAnalyzing ? (
                    <>
                      <RotateCcw className="w-4 h-4 animate-spin" />
                      <span>جاري الفحص المعياري وتفكيك الأركان الخمسة...</span>
                    </>
                  ) : (
                    <>
                      <span>تحليل الملاحظة وصياغتها بالأركان الخمسة</span>
                    </>
                  )}
                </Button>

                {draftFinding && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setDraftFinding("");
                      setAnalysisResult(null);
                    }}
                    size="sm"
                    className="text-xs text-muted-foreground hover:text-foreground h-9"
                  >
                    مسح النص
                  </Button>
                )}
              </div>

              {/* Analysis Results Display */}
              {analysisResult && (
                <div className="rounded-2xl border border-primary/30 bg-gradient-to-b from-card to-primary/5 p-5 sm:p-6 space-y-6 shadow-sm">
                  {/* Score Banner */}
                  <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-card border border-border/80 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-black text-lg font-mono">
                        {analysisResult.score}%
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-muted-foreground block">تقييم جودة الصياغة الرقابية:</span>
                        <strong className="text-sm font-black text-foreground block">{analysisResult.scoreRating}</strong>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs font-mono border-primary/40 bg-primary/10 text-primary">
                      {analysisResult.giasStandardRef}
                    </Badge>
                  </div>

                  {/* 5 C's Breakdown Cards */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-black text-foreground flex items-center gap-2">
                      <Layers className="w-4 h-4 text-primary" />
                      <span>تفكيك الملاحظة إلى الأركان الخمسة الذهبية (5 C's Analysis):</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Condition */}
                      <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1">
                        <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>1. الحالة الواقعية (Condition)</span>
                        </span>
                        <p className="text-xs text-foreground/85 leading-relaxed">{analysisResult.condition}</p>
                      </div>

                      {/* Criteria */}
                      <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1">
                        <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5" />
                          <span>2. المعيار واللائحة (Criteria)</span>
                        </span>
                        <p className="text-xs text-foreground/85 leading-relaxed">{analysisResult.criteria}</p>
                      </div>

                      {/* Cause */}
                      <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1">
                        <span className="text-xs font-bold text-warning flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>3. السبب الجذري (Root Cause - 5 Whys)</span>
                        </span>
                        <p className="text-xs text-foreground/85 leading-relaxed">{analysisResult.cause}</p>
                      </div>

                      {/* Consequence */}
                      <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1">
                        <span className="text-xs font-bold text-destructive flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>4. الأثر والمخاطر (Consequence)</span>
                        </span>
                        <p className="text-xs text-foreground/85 leading-relaxed">{analysisResult.consequence}</p>
                      </div>
                    </div>

                    {/* Corrective Action (Full Width) */}
                    <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1">
                      <span className="text-xs font-bold text-success flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>5. الإجراء التصحيحي والتوصية (Corrective Action & CAP)</span>
                      </span>
                      <p className="text-xs text-foreground/85 leading-relaxed">{analysisResult.action}</p>
                    </div>
                  </div>

                  {/* Manager Review Notes */}
                  <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 space-y-2">
                    <span className="text-xs font-black text-warning flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      <span>توجيهات مدير المراجعة (Audit Manager Coaching Notes):</span>
                    </span>
                    <ul className="space-y-1 text-xs text-foreground/85 list-disc list-inside leading-relaxed">
                      {analysisResult.managerNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Refactored Executive Version with Copy */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-sm font-black text-foreground flex items-center gap-2">
                        <FileCheck className="w-4 h-4 text-primary" />
                        <span>الصياغة التنفيذية المقترحة لتقرير المراجعة:</span>
                      </h4>
                      <Button
                        type="button"
                        onClick={() => copyToClipboard(analysisResult.refactoredFinding, "تم نسخ الصياغة التنفيذية للملاحظة")}
                        size="sm"
                        variant="outline"
                        className="text-xs font-bold h-8 gap-1.5 rounded-lg border-border hover:bg-secondary cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>نسخ الملاحظة المكتملة</span>
                      </Button>
                    </div>

                    <pre className="p-4 rounded-xl bg-card border border-border/80 text-xs font-mono text-foreground whitespace-pre-wrap leading-relaxed overflow-x-auto">
                      {analysisResult.refactoredFinding}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 2: GIAS 2024 STANDARDS ADVISOR */}
          {/* ===================================================================== */}
          {activeTab === "standards_gias" && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 space-y-2">
                <span className="text-sm font-black text-foreground block">
                  استفسر عن المعايير العالمية الحديثة للمراجعة الداخلية (IIA GIAS 2024) ولائحة حوكمة الشركات:
                </span>
                <p className="text-xs text-foreground/80 leading-relaxed">
                  اختر سؤالاً من الأسئلة الجوهرية أدناه، أو اطرح أي سؤال مخصص حول متطلبات المجالات الخمسة والمبادئ الـ 15.
                </p>
              </div>

              {/* Quick Questions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUICK_STANDARDS_PROMPTS.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQueryStandard(item.question, item.domain)}
                    className="p-3.5 rounded-xl bg-card border border-border/80 hover:border-primary/50 text-right space-y-1.5 transition-all cursor-pointer group shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-primary group-hover:underline">{item.topic}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-transform group-hover:-translate-x-1" />
                    </div>
                    <p className="text-xs text-foreground/80 leading-snug">{item.question}</p>
                    <span className="text-[10px] text-muted-foreground font-mono block">{item.domain}</span>
                  </button>
                ))}
              </div>

              {/* Standard Answer Display */}
              {standardAnswer && (
                <div className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-6 space-y-5 shadow-sm">
                  <div className="flex items-center justify-between gap-3 flex-wrap border-b border-border/80 pb-3">
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs font-mono border-primary/40 bg-primary/5 text-primary">
                        {standardAnswer.domain}
                      </Badge>
                      <h4 className="text-base font-black text-foreground">{standardAnswer.title}</h4>
                    </div>

                    <Button
                      type="button"
                      onClick={() => copyToClipboard(`${standardAnswer.title}\n\n${standardAnswer.answerSummary}\n\nالمتطلبات الإلزامية:\n${standardAnswer.keyRequirements.join('\n')}`, "تم نسخ الإرشاد المعياري")}
                      size="sm"
                      variant="outline"
                      className="text-xs font-bold h-8 gap-1.5 rounded-lg border-border hover:bg-secondary cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ الإرشاد</span>
                    </Button>
                  </div>

                  <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                    {standardAnswer.answerSummary}
                  </p>

                  <div className="space-y-2">
                    <span className="text-xs font-black text-foreground block">المتطلبات المعيارية الإلزامية (Mandatory Requirements):</span>
                    <ul className="space-y-1.5 text-xs text-foreground/80 list-disc list-inside leading-relaxed">
                      {standardAnswer.keyRequirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-success/10 border border-success/20 space-y-1">
                      <span className="text-xs font-black text-success flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>نصيحة مهنية ميدانية:</span>
                      </span>
                      <p className="text-xs text-foreground/80 leading-relaxed">{standardAnswer.practicalTip}</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 space-y-1">
                      <span className="text-xs font-black text-destructive flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>فخ مهني شائع يجب تجنبه:</span>
                      </span>
                      <p className="text-xs text-foreground/80 leading-relaxed">{standardAnswer.pitfallToAvoid}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 3: WALKTHROUGH INTERVIEW COACH (16 DEPTS) */}
          {/* ===================================================================== */}
          {activeTab === "walkthrough_coach" && (
            <div className="space-y-6">
              {/* Department Selector */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-bold text-foreground block">
                  اختر الإدارة التشغيلية لتوليد أسئلة الفحص التتبعي ومؤشرات الاحتيال:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {WALKTHROUGH_DEPTS.map((dept) => (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => setSelectedDeptId(dept.id)}
                      className={cn(
                        "p-3 rounded-xl border text-right transition-all cursor-pointer text-xs font-bold space-y-0.5",
                        selectedDeptId === dept.id
                          ? "bg-primary text-primary-foreground border-primary shadow-xs font-black"
                          : "bg-card border-border/80 text-foreground/80 hover:bg-secondary/60 hover:text-foreground"
                      )}
                    >
                      <span className="block truncate">{dept.name}</span>
                      <span className="text-[10px] font-normal opacity-80 block truncate">{dept.keyCycle}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Department Walkthrough Guidance Pack */}
              <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 space-y-5 shadow-sm">
                <div className="flex items-center justify-between gap-3 flex-wrap border-b border-border/80 pb-3">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-muted-foreground block">حزمة الفحص التتبعي الميداني (Walkthrough Pack):</span>
                    <h4 className="text-base font-black text-foreground flex items-center gap-2">
                      <Workflow className="w-4 h-4 text-primary" />
                      <span>{currentDeptWalkthrough.name}</span>
                    </h4>
                  </div>

                  <Button
                    type="button"
                    onClick={() => copyToClipboard(
                      `حزمة الفحص التتبعي: ${currentDeptWalkthrough.name}\n\nأسئلة المقابلة:\n${currentDeptWalkthrough.details.questions.join('\n')}\n\nالأدلة المطلوبة:\n${currentDeptWalkthrough.details.evidenceDocs.join('\n')}\n\nمؤشرات الاحتيال:\n${currentDeptWalkthrough.details.redFlags.join('\n')}`,
                      `تم نسخ حزمة الفحص التتبعي لـ ${currentDeptWalkthrough.name}`
                    )}
                    size="sm"
                    variant="outline"
                    className="text-xs font-bold h-8 gap-1.5 rounded-lg border-border hover:bg-secondary cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ الحزمة الميدانية</span>
                  </Button>
                </div>

                {/* 1. Questions */}
                <div className="space-y-2">
                  <span className="text-xs font-black text-foreground flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-primary" />
                    <span>أهم أسئلة المقابلة التتبعية مع مسؤولي الإدارة:</span>
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentDeptWalkthrough.details.questions.map((q, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-secondary/30 border border-border/70 text-xs text-foreground/85 leading-relaxed flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5 font-mono">
                          {idx + 1}
                        </span>
                        <span>{q}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Evidence Documents */}
                <div className="space-y-2">
                  <span className="text-xs font-black text-foreground flex items-center gap-1.5">
                    <FileCheck className="w-3.5 h-3.5 text-success" />
                    <span>المستندات والأدلة الثبوتية الواجب طلب فحصها فورياً على الشاشة:</span>
                  </span>
                  <ul className="space-y-1 text-xs text-foreground/80 list-disc list-inside leading-relaxed">
                    {currentDeptWalkthrough.details.evidenceDocs.map((doc, idx) => (
                      <li key={idx}>{doc}</li>
                    ))}
                  </ul>
                </div>

                {/* 3. Red Flags & SOD Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 space-y-1.5">
                    <span className="text-xs font-black text-destructive flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>المؤشرات الحمراء ومخاطر الاحتيال (Red Flags):</span>
                    </span>
                    <ul className="space-y-1 text-xs text-foreground/80 list-disc list-inside leading-relaxed">
                      {currentDeptWalkthrough.details.redFlags.map((flag, idx) => (
                        <li key={idx}>{flag}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 space-y-1.5">
                    <span className="text-xs font-black text-primary flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>ضوابط الفصل بين المهام المتعارضة (SOD):</span>
                    </span>
                    <ul className="space-y-1 text-xs text-foreground/80 list-disc list-inside leading-relaxed">
                      {currentDeptWalkthrough.details.sodRules.map((rule, idx) => (
                        <li key={idx}>{rule}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 4: LIVE INTERACTIVE AUDIT CHAT */}
          {/* ===================================================================== */}
          {activeTab === "live_chat" && (
            <div className="space-y-4 flex flex-col h-[460px]">
              {/* Quick Prompt Suggestions */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0 scrollbar-none">
                <span className="text-[11px] font-bold text-muted-foreground whitespace-nowrap">مقترحات:</span>
                {[
                  "كيف أبدأ مهمة مراجعة جديدة خطوة بخطوة؟",
                  "ما الفرق بين الضابط المانع والضابط الكاشف؟",
                  "كيف أتعامل مع رفض الإدارة التوقيع على خطة CAP؟",
                  "ما هي مسؤولية المراجع الداخلي تجاه الاحتيال؟"
                ].map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setChatInput(prompt);
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-secondary border border-border/80 text-foreground/80 hover:text-primary hover:border-primary/40 whitespace-nowrap transition-all cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Chat Message History */}
              <div className="flex-1 overflow-y-auto p-4 rounded-2xl bg-muted/30 border border-border/80 space-y-3">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 max-w-[85%]",
                      msg.sender === "user" ? "mr-auto flex-row-reverse" : "ml-auto flex-row"
                    )}
                  >
                    <div className={cn(
                      "w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold",
                      msg.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border/80 text-primary"
                    )}>
                      {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div className={cn(
                      "p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-1 shadow-2xs",
                      msg.sender === "user"
                        ? "bg-primary text-primary-foreground rounded-tr-none text-right"
                        : "bg-card border border-border/80 text-foreground rounded-tl-none text-right"
                    )}>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      <span className={cn(
                        "text-[10px] block text-left font-mono",
                        msg.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                      )}>
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ))}

                {isCopilotTyping && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground p-2">
                    <Bot className="w-4 h-4 text-primary animate-bounce" />
                    <span>المرشد الرقابي يقوم بصياغة الاستشارة المهنية...</span>
                  </div>
                )}
              </div>

              {/* Chat Input Bar */}
              <div className="flex items-center gap-2 pt-1 shrink-0">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendChat()}
                  placeholder="اطرح استفسارك الرقابي هنا (مثل: كيف أحسب حجم العينة، أو معايير حوكمة الخطة السنوية)..."
                  className="rounded-xl border-border/80 text-xs sm:text-sm h-11 focus-visible:ring-primary/40"
                />

                <Button
                  type="button"
                  onClick={handleSendChat}
                  disabled={!chatInput.trim()}
                  size="default"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-4 h-11 shrink-0 cursor-pointer shadow-xs"
                >
                  <Send className="w-4 h-4 ml-1" />
                  <span className="hidden sm:inline text-xs font-bold">إرسال</span>
                </Button>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-muted/30 border-t border-border/80 flex items-center justify-between gap-3 shrink-0 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>مدعوم بمرجعية المعايير العالمية GIAS 2024 وأطر الحوكمة وكوسو (COSO) والأيزو.</span>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            size="sm"
            className="text-xs font-bold rounded-xl border-border hover:bg-secondary h-8 px-4 cursor-pointer"
          >
            إغلاق
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
