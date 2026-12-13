import React, { useState, useMemo, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FileSpreadsheet,
  FileText,
  FileCheck,
  CheckCircle2,
  MessageCircle,
  Search,
  FolderOpen,
  ArrowRight,
  Lock,
  ShoppingCart,
  Clock,
  RefreshCw,
  CreditCard
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  loadTrialSession,
  startFiveMinuteTrial,
  markTrialExpired,
  resetTrialForTesting,
  TrialSessionState,
} from "@/services/trainingBagsLmsService";

interface AuditToolkitModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTier?: "specialized" | "comprehensive" | "enterprise";
  onOpenCheckoutModal?: (tier?: string) => void;
}

interface ToolkitFolderFile {
  id: string;
  type: "WORD" | "PDF" | "EXL";
  title: string;
  size: string;
  pages: string;
  previewSummary: string;
  sampleRows: string[];
}

interface ToolkitFolderItem {
  id: number;
  code: string;
  title: string;
  category: string;
  filesCount: number;
  files: ToolkitFolderFile[];
}

const WHATSAPP_NUMBER = "201287816094";

// 54 Specialized Audit & Governance Folders
const FOLDER_TITLES: Array<{ title: string; category: string }> = [
  { title: "ميثاق المراجعة الداخلية GIAS 2024", category: "التأسيس والحوكمة" },
  { title: "دليل سياسات وإجراءات المراجعة", category: "التأسيس والحوكمة" },
  { title: "ميثاق واستقلالية لجنة المراجعة", category: "التأسيس والحوكمة" },
  { title: "مصفوفة تفويض الصلاحيات المالية DOA", category: "التأسيس والحوكمة" },
  { title: "لائحة حوكمة الشركات ومجلس الإدارة", category: "التأسيس والحوكمة" },
  { title: "نماذج إفصاح الاستقلالية وتضارب المصالح", category: "التأسيس والحوكمة" },
  { title: "الهيكل التنظيمي وبطاقات الوصف الوظيفي", category: "التأسيس والحوكمة" },
  { title: "نموذج الخطوط الثلاثة وتكامل الرقابة", category: "التأسيس والحوكمة" },
  { title: "سجل المخاطر المؤسسي الشامل ERM", category: "المخاطر والتخطيط" },
  { title: "وثيقة الشهية للمخاطر ومؤشرات KRI", category: "المخاطر والتخطيط" },
  { title: "حصر مجتمع المراجعة Audit Universe", category: "المخاطر والتخطيط" },
  { title: "الخطة السنوية المبنية على المخاطر RBAP", category: "المخاطر والتخطيط" },
  { title: "موازنة الموارد وساعات التدقيق السنوية", category: "المخاطر والتخطيط" },
  { title: "خطابات التكليف وإشعار بدء المهمة", category: "المخاطر والتخطيط" },
  { title: "مذكرة تخطيط مهمة التدقيق APM", category: "المخاطر والتخطيط" },
  { title: "استبيانات تقييم الرقابة الذاتية CSA", category: "المخاطر والتخطيط" },
  { title: "مصفوفة مخاطر ورقابة المشتريات والعقود", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة المالية والخزينة", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة الموارد البشرية والرواتب", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة المستودعات والمخزون", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة المبيعات والتحصيل", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة تقنية المعلومات ITGC", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة الأمن السيبراني", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة المشاريع الهندسية", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة التشغيل والصيانة", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة التسويق والائتمان", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة الشؤون القانونية", category: "مصفوفات RCM" },
  { title: "مصفوفة مخاطر ورقابة الأصول الثابتة", category: "مصفوفات RCM" },
  { title: "مصفوفة فصل المهام المتعارضة SoD", category: "التنفيذ الميداني" },
  { title: "نماذج جولات الفهم والتتبع للعمليات (Walkthrough)", category: "التنفيذ الميداني" },
  { title: "أوراق عمل اختبار تصميم الضوابط TOD", category: "التنفيذ الميداني" },
  { title: "أوراق عمل اختبار الفاعلية التشغيلية TOE", category: "التنفيذ الميداني" },
  { title: "حاسبة عينات التدقيق الإحصائية والمهنية", category: "التنفيذ الميداني" },
  { title: "محاضر الاجتماعات الافتتاحية والختامية", category: "التنفيذ الميداني" },
  { title: "قوائم الفحص الميداني الموحدة Checklists", category: "التنفيذ الميداني" },
  { title: "نماذج طلب البيانات والمستندات PBC List", category: "التنفيذ الميداني" },
  { title: "نماذج الجرد المفاجئ للصندوق والمخازن", category: "التنفيذ الميداني" },
  { title: "أوراق عمل المطابقات البنكية والتسويات", category: "التنفيذ الميداني" },
  { title: "برنامج فحص القيود اليومية الاستثنائية JET", category: "الاحتيال والامتثال" },
  { title: "دليل التحقيق في الاحتيال المالي والإداري", category: "الاحتيال والامتثال" },
  { title: "مصفوفة رادار المؤشرات الحمراء Red Flags", category: "الاحتيال والامتثال" },
  { title: "سياسة ونماذج الإبلاغ السري للمخالفات", category: "الاحتيال والامتثال" },
  { title: "سجل الامتثال النظامي وفحص الفجوات", category: "الاحتيال والامتثال" },
  { title: "فحص الإقرارات الزكوية والضريبية والفوترة", category: "الاحتيال والامتثال" },
  { title: "قالب صياغة الملاحظات بالأركان الخمسة 5C's", category: "التقارير والجودة" },
  { title: "أدوات تحليل السبب الجذري 5-Whys & Fishbone", category: "التقارير والجودة" },
  { title: "التقرير النهائي لمهمة المراجعة الداخلية", category: "التقارير والجودة" },
  { title: "الملخص التنفيذي الدوري للجنة المراجعة", category: "التقارير والجودة" },
  { title: "مصفوفة متابعة التوصيات وإغلاق الملاحظات", category: "التقارير والجودة" },
  { title: "سجل المخاطر المتبقية وقبول الإدارة", category: "التقارير والجودة" },
  { title: "برنامج توكيد وتحسين جودة المراجعة QAIP", category: "التقارير والجودة" },
  { title: "نماذج التقييم الداخلي والخارجي للجودة", category: "التقارير والجودة" },
  { title: "مؤشرات قياس أداء المراجعة الداخلية KPIs", category: "التقارير والجودة" },
  { title: "حقيبة تدريب وتأهيل المراجعين الجدد", category: "التقارير والجودة" },
];

const ALL_54_FOLDERS: ToolkitFolderItem[] = FOLDER_TITLES.map((item, idx) => {
  const num = idx + 1;
  const code = String(num).padStart(2, "0");
  return {
    id: num,
    code,
    title: item.title,
    category: item.category,
    filesCount: 18 + (num % 7),
    files: [
      {
        id: `f-${code}-word`,
        type: "WORD",
        title: `نموذج ووثيقة ${item.title} (قابل للتعديل المباشر)`,
        size: "1.4 MB",
        pages: "16 صفحة",
        previewSummary: `وثيقة Word رسمية معتمدة خاصة بـ «${item.title}» منسقة وجاهزة للتعديل ووضع شعار الشركة والاعتماد المباشر وفق معايير GIAS 2024.`,
        sampleRows: [
          "1. الغرض والنطاق التنظيمي للوثيقة والمرجعية المعيارية (GIAS 2024 / COSO).",
          "2. جدول الصلاحيات والمسؤوليات والاعتمادات الرسمية.",
          "3. البنود التنفيذية والضوابط الرقابية المعتمدة القابلة للتخصيص.",
        ],
      },
      {
        id: `f-${code}-pdf`,
        type: "PDF",
        title: `الدليل المرجعي والمعياري لـ ${item.title}`,
        size: "2.8 MB",
        pages: "24 صفحة",
        previewSummary: `ملف PDF إرشادي وتطبيقي يشرح خطوات العمل والضوابط المعيارية وقوائم التحقق الخاصة بـ «${item.title}» بالتفصيل.`,
        sampleRows: [
          "1. الإطار المعياري ومنهجية الفحص والتطبيق العملي خطوة بخطوة.",
          "2. قائمة الفحص المرجعية (Checklist) للتحقق من اكتمال المتطلبات.",
          "3. أمثلة تطبيقية ونماذج تقارير معيارية جاهزة.",
        ],
      },
      {
        id: `f-${code}-exl`,
        type: "EXL",
        title: `تطبيق ومصفوفة العمل الذكية لـ ${item.title}`,
        size: "950 KB",
        pages: "6 شيتات عمل",
        previewSummary: `ملف EXL (Excel) تفاعلي مزود بالمعادلات الآلية والجداول الديناميكية ولوحة المؤشرات الخاصة بـ «${item.title}».`,
        sampleRows: [
          "شيت 1: لوحة المؤشرات التفاعلية والملخص التنفيذي الآلي (Dashboard).",
          "شيت 2: مصفوفة الإدخال والتقييم وحساب الأوزان والانحرافات بالمعادلات.",
          "شيت 3: سجل المتابعة والتقارير الجاهزة للطباعة والعرض.",
        ],
      },
    ],
  };
});

export const AuditToolkitModal: React.FC<AuditToolkitModalProps> = ({
  isOpen,
  onClose,
  onOpenCheckoutModal,
}) => {
  const [selectedFolder, setSelectedFolder] = useState<ToolkitFolderItem | null>(null);
  const [selectedFile, setSelectedFile] = useState<ToolkitFolderFile | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("الكل");

  // 5-Minute Trial Timer State
  const [trialSession, setTrialSession] = useState<TrialSessionState>(() => loadTrialSession());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(300);

  // Automatically start or sync the 5-minute timer when modal opens
  useEffect(() => {
    if (!isOpen) return;

    let current = loadTrialSession();
    if (!current.startedAt) {
      current = startFiveMinuteTrial();
    }
    setTrialSession(current);
  }, [isOpen]);

  // Live 1-second countdown interval
  useEffect(() => {
    if (!isOpen) return;

    const updateTimer = () => {
      const current = loadTrialSession();
      if (!current.startedAt || !current.expiresAt) {
        setRemainingSeconds(300);
        return;
      }
      if (current.isExpired) {
        setRemainingSeconds(0);
        setTrialSession(current);
        return;
      }

      const diff = Math.max(0, Math.floor((current.expiresAt - Date.now()) / 1000));
      setRemainingSeconds(diff);

      if (diff <= 0 && !current.isExpired) {
        const expired = markTrialExpired();
        setTrialSession(expired);
        toast.warning("انتهت مدة الاطلاع التجريبي (5 دقائق)! احصل على الحقيبة الكاملة للوصول الدائم.");
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [isOpen, trialSession.startedAt, trialSession.expiresAt, trialSession.isExpired]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const timerProgressPercent = Math.min(100, Math.max(0, (remainingSeconds / 300) * 100));

  const categories = [
    "الكل",
    "التأسيس والحوكمة",
    "المخاطر والتخطيط",
    "مصفوفات RCM",
    "التنفيذ الميداني",
    "الاحتيال والامتثال",
    "التقارير والجودة",
  ];

  const filteredFolders = useMemo(() => {
    return ALL_54_FOLDERS.filter((folder) => {
      if (activeCategory !== "الكل" && folder.category !== activeCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return folder.title.toLowerCase().includes(q) || folder.code.includes(q);
      }
      return true;
    });
  }, [activeCategory, searchQuery]);

  const getWhatsAppLink = (customText?: string) => {
    const text = encodeURIComponent(
      customText ||
        "مرحباً، أود شراء والحصول على «الحقيبة المهنية الشاملة للمراجعة الداخلية» (54 فولدر • +1000 ملف Word و PDF و EXL جاهز)."
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  const handleOpenFolder = (folder: ToolkitFolderItem) => {
    if (trialSession.isExpired || remainingSeconds <= 0) {
      toast.error("انتهت مدة المعاينة التجريبية (5 دقائق). اشترِ الحقيبة الكاملة لفتح جميع المجلدات والملفات.");
      return;
    }
    setSelectedFolder(folder);
    setSelectedFile(folder.files[0]);
  };

  const handleRestartTrial = () => {
    resetTrialForTesting();
    const fresh = startFiveMinuteTrial();
    setTrialSession(fresh);
    setRemainingSeconds(300);
    toast.success("تم بدء مؤقت جديد لمدة 5 دقائق للاطلاع على المجلدات والملفات.");
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-6xl w-[96vw] max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-primary/25 bg-card text-right font-sans scrollbar-thin shadow-2xl"
        dir="rtl"
      >
        {/* ========================================================================= */}
        {/* COMPACT HEADER WITH PROMINENT 5-MINUTE LIVE COUNTDOWN TIMER               */}
        {/* ========================================================================= */}
        <div className="sticky top-0 z-30 bg-gradient-to-l from-[#06152B] via-[#0A2347] to-[#0F356B] text-white px-4 sm:px-6 py-3.5 border-b border-white/15 space-y-2.5 shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-amber-400 text-slate-950 font-black text-[11px] px-2.5 py-0.5">
                  54 فولدر تخصصي • +1,000 نموذج جاهز
                </Badge>
                <Badge className="bg-emerald-500/25 border border-emerald-400/50 text-emerald-300 font-black text-[11px] px-2.5 py-0.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-300" />
                  <span>الاطلاع على الملفات خلال 5 دقايق</span>
                </Badge>
                <span className="text-xs text-emerald-300 font-mono font-bold">
                  WORD • PDF • EXL
                </span>
              </div>
              <DialogTitle className="text-base sm:text-xl font-black text-white">
                الحقيبة المهنية الشاملة للمراجعة الداخلية والحوكمة
              </DialogTitle>
              <DialogDescription className="text-xs text-sky-200/90 font-medium">
                اضغط على أي فولدر من الـ 54 مجلداً بالأسفل للاطلاع على ملفات الـ Word والـ PDF والـ EXL (الاطلاع على الملفات خلال 5 دقايق)
              </DialogDescription>
            </div>

            {/* Prominent 5-Minute Countdown Timer Widget + Buy CTA */}
            <div className="flex items-center gap-2.5 flex-wrap shrink-0">
              <div
                className={cn(
                  "flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border backdrop-blur-md shadow-inner",
                  remainingSeconds > 60
                    ? "bg-amber-400/15 border-amber-400/50 text-amber-300"
                    : remainingSeconds > 0
                      ? "bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse"
                      : "bg-rose-600/30 border-rose-400 text-white"
                )}
              >
                <Clock className="w-5 h-5 text-amber-400 shrink-0 animate-spin" style={{ animationDuration: "8s" }} />
                <div className="text-right">
                  <span className="text-[11px] font-black text-amber-300 block leading-tight">
                    الاطلاع على الملفات خلال 5 دقايق
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-base sm:text-lg font-mono font-black tracking-wider text-white">
                      {formatTimer(remainingSeconds)}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/30 text-amber-300 font-bold">
                      {remainingSeconds > 0 ? "معاينة مجانية نشطة" : "انتهى الوقت"}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all shrink-0 border border-emerald-400/30"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>طلب عبر واتساب</span>
              </a>
            </div>
          </div>

          {/* Live Timer Progress Bar Strip */}
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden flex items-center">
            <div
              className={cn(
                "h-full transition-all duration-1000 rounded-full",
                remainingSeconds > 60 ? "bg-amber-400" : "bg-rose-500"
              )}
              style={{ width: `${timerProgressPercent}%` }}
            />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MAIN BODY: EXPIRED OVERLAY OR 54-FOLDER / 3-FILES EXPLORER                */}
        {/* ========================================================================= */}
        <div className="p-4 sm:p-6 space-y-4">
          {trialSession.isExpired || remainingSeconds <= 0 ? (
            /* ===================================================================== */
            /* EXPIRED 5-MINUTE TIMER MESSAGE                                        */
            /* ===================================================================== */
            <div className="max-w-2xl mx-auto my-6 p-6 sm:p-8 rounded-3xl border-2 border-amber-400 bg-gradient-to-b from-[#06152B] via-[#0B2347] to-[#071C29] text-white text-center space-y-5 shadow-2xl animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8" />
              </div>

              <div className="space-y-2.5">
                <h2 className="text-xl sm:text-2xl font-black text-amber-300">
                  انتهت مدة المعاينة التجريبية!
                </h2>
                <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                  أنت الآن تعرف ما تحتويه الحقيبة التدريبية.
                </p>
                <p className="text-xs sm:text-sm text-sky-200 leading-relaxed max-w-lg mx-auto">
                  احصل على صلاحية الوصول الكامل لجميع المحاور والـ 54 فولدر والملفات والنماذج والتطبيقات العملية (WORD • PDF • EXL).
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                {onOpenCheckoutModal && (
                  <Button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCheckoutModal("individual");
                    }}
                    className="w-full sm:w-auto min-w-[240px] h-12 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-white text-slate-950 font-black text-sm inline-flex items-center justify-center gap-2 shadow-xl border border-white/50 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-slate-950" />
                    <span>شراء وترخيص إلكتروني فوري (مدى • Apple Pay)</span>
                  </Button>
                )}

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 h-12 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs inline-flex items-center justify-center gap-2 border border-white/25"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>طلب عبر واتساب</span>
                </a>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleRestartTrial}
                  className="h-11 px-4 rounded-xl border-white/20 bg-white/5 hover:bg-white/15 text-slate-200 text-xs cursor-pointer gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>إعادة تشغيل مؤقت الـ 5 دقائق</span>
                </Button>
              </div>
            </div>
          ) : selectedFolder ? (
            /* ===================================================================== */
            /* SELECTED FOLDER VIEW: SHOWS WORD, PDF, EXL FILES CLEARLY              */
            /* ===================================================================== */
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Top Back Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-secondary/40 border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-400/20 border border-amber-400/40 text-amber-600 flex items-center justify-center shrink-0">
                    <FolderOpen className="w-6 h-6 fill-amber-400 text-amber-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#06152B] text-amber-300 font-mono text-[11px]">
                        فولدر #{selectedFolder.code}
                      </Badge>
                      <span className="text-xs text-muted-foreground font-bold">
                        {selectedFolder.category}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-lg font-black text-foreground">
                      {selectedFolder.title}
                    </h3>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedFolder(null);
                    setSelectedFile(null);
                  }}
                  className="rounded-xl text-xs font-black gap-1.5 h-9 px-4 cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>العودة لشاشة الـ 54 فولدر</span>
                </Button>
              </div>

              {/* The 3 Explicit File Cards: WORD, PDF, EXL */}
              <div className="space-y-2">
                <h4 className="text-xs sm:text-sm font-black text-foreground">
                  ملفات الفولدر المتاحة للاطلاع (اضغط على أي ملف لمعاينة محتواه):
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedFolder.files.map((file) => {
                    const isActive = selectedFile?.id === file.id;

                    const badgeConfig =
                      file.type === "WORD"
                        ? {
                            label: "WORD",
                            bg: "bg-blue-600 text-white",
                            cardBorder: isActive
                              ? "border-blue-600 ring-2 ring-blue-500/30 bg-blue-50/60 dark:bg-blue-950/20"
                              : "border-blue-200 hover:border-blue-500 bg-card",
                            iconBg: "bg-blue-600/10 text-blue-600 border-blue-300",
                            Icon: FileText,
                          }
                        : file.type === "PDF"
                          ? {
                              label: "PDF",
                              bg: "bg-rose-600 text-white",
                              cardBorder: isActive
                                ? "border-rose-600 ring-2 ring-rose-500/30 bg-rose-50/60 dark:bg-rose-950/20"
                                : "border-rose-200 hover:border-rose-500 bg-card",
                              iconBg: "bg-rose-600/10 text-rose-600 border-rose-300",
                              Icon: FileCheck,
                            }
                          : {
                              label: "EXL",
                              bg: "bg-emerald-600 text-white",
                              cardBorder: isActive
                                ? "border-emerald-600 ring-2 ring-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/20"
                                : "border-emerald-200 hover:border-emerald-500 bg-card",
                              iconBg: "bg-emerald-600/10 text-emerald-600 border-emerald-300",
                              Icon: FileSpreadsheet,
                            };

                    const FileIcon = badgeConfig.Icon;

                    return (
                      <div
                        key={file.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedFile(file)}
                        className={cn(
                          "p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-4 shadow-xs hover:shadow-md",
                          badgeConfig.cardBorder
                        )}
                      >
                        <div className="space-y-3">
                          {/* Visual File Icon + Big Type Label (WORD / PDF / EXL) */}
                          <div className="flex items-center justify-between">
                            <div
                              className={cn(
                                "w-14 h-14 rounded-2xl border flex flex-col items-center justify-center shrink-0",
                                badgeConfig.iconBg
                              )}
                            >
                              <FileIcon className="w-6 h-6" />
                              <span className="text-[10px] font-mono font-black mt-0.5">
                                {badgeConfig.label}
                              </span>
                            </div>

                            <span
                              className={cn(
                                "px-4 py-1.5 rounded-xl font-mono font-black text-base shadow-xs tracking-wider",
                                badgeConfig.bg
                              )}
                            >
                              {badgeConfig.label}
                            </span>
                          </div>

                          <h5 className="text-xs sm:text-sm font-black text-foreground leading-snug">
                            {file.title}
                          </h5>
                        </div>

                        <div className="pt-3 border-t border-border/70 flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                          <span>{file.pages}</span>
                          <span>{file.size}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active File Preview Box during the 5-minute window */}
              {selectedFile && (
                <div className="p-5 rounded-2xl border-2 border-primary/30 bg-secondary/20 space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary text-primary-foreground font-mono font-black text-xs px-3 py-0.5">
                        {selectedFile.type}
                      </Badge>
                      <span className="text-xs sm:text-sm font-black text-foreground">
                        {selectedFile.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold shadow-xs">
                        <Clock className="w-3.5 h-3.5 text-slate-950" />
                        <span>الاطلاع على الملفات خلال 5 دقايق (المتبقي: {formatTimer(remainingSeconds)})</span>
                      </span>

                      <a
                        href={getWhatsAppLink(
                          `مرحباً، أرغب في شراء الحقيبة الشاملة للحصول على فولدر #${selectedFolder.code} (${selectedFolder.title}) وكافة ملفات WORD و PDF و EXL.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-xs"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>شراء الحقيبة لتحميل الملف</span>
                      </a>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-bold">
                    {selectedFile.previewSummary}
                  </p>

                  {/* Sample preview rows inside the selected file */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-xs font-black text-muted-foreground block">
                      مقتطفات من محتوى ملف الـ {selectedFile.type} (للاطلاع فقط — التحميل متاح بعد الشراء):
                    </span>
                    {selectedFile.sampleRows.map((row, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-card border border-border text-xs font-medium text-foreground flex items-center justify-between gap-2"
                      >
                        <span>{row}</span>
                        <Lock className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* ===================================================================== */
            /* 54 VISUAL FOLDERS SCREEN (شاشة تحتوي على 54 فولدر)                    */
            /* ===================================================================== */
            <div className="space-y-4">
              {/* Prominent Banner: الاطلاع على الملفات خلال 5 دقايق */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 p-3 px-4 rounded-2xl bg-amber-400/15 border border-amber-400/40 text-xs">
                <span className="flex items-center gap-2 font-black text-amber-950 dark:text-amber-200">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0 animate-pulse" />
                  <span>الاطلاع على الملفات خلال 5 دقايق: تصفح الـ 54 فولدر وافتح نماذج Word و PDF و EXL للاطلاع المباشر</span>
                </span>
                <span className="font-mono font-black text-xs text-slate-950 bg-amber-400 px-3 py-1 rounded-xl shadow-xs shrink-0">
                  ⏱️ المتبقي: {formatTimer(remainingSeconds)}
                </span>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 bg-secondary/30 p-3 rounded-2xl border border-border">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer border",
                        activeCategory === cat
                          ? "bg-[#06152B] text-white border-[#06152B]"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-64 shrink-0">
                  <Search className="w-3.5 h-3.5 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث في الـ 54 فولدر..."
                    className="pr-8 h-8.5 text-xs rounded-xl bg-card"
                  />
                </div>
              </div>

              {/* Grid of 54 Folders */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                {filteredFolders.map((folder) => (
                  <div
                    key={folder.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleOpenFolder(folder)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") handleOpenFolder(folder);
                    }}
                    className="group p-3 rounded-2xl border border-border bg-card hover:border-amber-400 hover:bg-amber-50/30 dark:hover:bg-amber-950/20 hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center justify-between gap-2 select-none"
                  >
                    {/* Visual Folder Graphic */}
                    <div className="relative w-16 h-14 flex items-center justify-center">
                      <svg
                        viewBox="0 0 64 52"
                        className="w-full h-full drop-shadow-xs group-hover:scale-105 transition-transform"
                      >
                        <path
                          d="M4 10C4 6.68629 6.68629 4 10 4H24L30 10H54C57.3137 10 60 12.6863 60 16V42C60 45.3137 57.3137 48 54 48H10C6.68629 48 4 45.3137 4 42V10Z"
                          fill="#F59E0B"
                        />
                        <path
                          d="M4 16H60V42C60 45.3137 57.3137 48 54 48H10C6.68629 48 4 45.3137 4 42V16Z"
                          fill="#FBBF24"
                        />
                      </svg>
                      <span className="absolute inset-0 top-2 flex items-center justify-center text-[11px] font-mono font-black text-amber-950">
                        #{folder.code}
                      </span>
                    </div>

                    {/* Folder Title */}
                    <span className="text-[11px] font-black text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                      {folder.title}
                    </span>

                    {/* Mini Format Pills (WORD • PDF • EXL) */}
                    <div className="flex items-center justify-center gap-1 w-full pt-1 border-t border-border/60">
                      <span className="px-1.5 py-0.2 rounded bg-blue-500/10 text-blue-600 font-mono font-black text-[9px]">
                        WORD
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-rose-500/10 text-rose-600 font-mono font-black text-[9px]">
                        PDF
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 font-mono font-black text-[9px]">
                        EXL
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* COMPACT FOOTER BAR                                                        */}
          {/* ========================================================================= */}
          <div className="p-3.5 rounded-2xl bg-secondary/50 border border-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-bold text-foreground">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                جميع الـ 54 فولدر تشمل ملفات <strong className="text-blue-600 font-mono">WORD</strong> و{" "}
                <strong className="text-rose-600 font-mono">PDF</strong> و{" "}
                <strong className="text-emerald-600 font-mono">EXL</strong> جاهزة للتحميل والتعديل الفوري.
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-card text-foreground hover:bg-secondary border border-border text-xs font-bold shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>طلب عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuditToolkitModal;
