// src/components/internal-audit/ServiceOnePagerModal.tsx
// =========================================================================
// وثيقة العرض الفني والتنفيذي المعتمد (One-Pager Executive Brief)
// تصميم احترافي متكامل من صفحة واحدة — استغلال ذكي للمساحات وبدون تمرير للماوس
// هوية بصرية ملكية متناسقة بألوان كل تفويض استشاري وخاصية الطباعة A4 المباشرة
// =========================================================================

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Loader2,
  ShieldCheck,
  Target,
  CheckCircle2,
  Clock,
  Users,
  Building2,
  TrendingUp,
  MessageCircle,
  ArrowLeft,
  X,
  PackageCheck,
  Award
} from "lucide-react";
import { ConsultingServiceDetail } from "@/data/consultingServicesDirectoryData";
import { toast } from "sonner";
import { SERVICE_PALETTES } from "./KhuttaServicesAccordion";
import { generateServiceExecutivePdf } from "@/lib/generateServiceExecutivePdf";

interface ServiceOnePagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: ConsultingServiceDetail | null;
  onBookService?: (serviceTitle: string) => void;
}

export default function ServiceOnePagerModal({
  isOpen,
  onClose,
  service,
  onBookService
}: ServiceOnePagerModalProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  if (!service) return null;

  const docRef = `KHT-PROP-${service.orderNumber.replace(".", "")}-${new Date().getFullYear()}`;
  const currentDate = new Date().toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const palette = SERVICE_PALETTES[service.orderNumber] || SERVICE_PALETTES["01"];

  const handleDownloadPdf = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    toast.info("جاري تجهيز وتصدير العرض التنفيذي للطباعة...");
    try {
      await generateServiceExecutivePdf(service, palette);
      toast.success("تم تحميل العرض التنفيذي بنجاح ✓");
    } catch {
      toast.error("تعذر توليد العرض التنفيذي حالياً. يرجى المحاولة لاحقاً.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-5xl w-[96vw] max-h-[96vh] overflow-y-auto lg:overflow-hidden p-0 rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-2xl font-sans text-right print:max-w-none print:w-full print:border-none print:shadow-none print:p-0"
        dir="rtl"
      >
        {/* Hidden Dialog Header for Accessibility */}
        <DialogHeader className="sr-only">
          <DialogTitle>وثيقة العرض الفني: {service.titleAr}</DialogTitle>
          <DialogDescription>وثيقة عرض فني استشاري معتمدة لمنصة خُطى</DialogDescription>
        </DialogHeader>

        {/* Top Control Bar (Clean, Compact, Hidden in Print) */}
        <div className="px-4 py-2.5 sm:px-6 sm:py-3 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: palette.primary }}
            />
            <span className="text-xs font-black text-[#06152B]">
              وثيقة عرض فني معتمدة • ملخص تنفيذي من صفحة واحدة
            </span>
            <span className="text-[11px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
              كود: {docRef}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              disabled={isGenerating}
              onClick={handleDownloadPdf}
              className="text-xs font-black h-8 px-3.5 rounded-xl text-white gap-1.5 cursor-pointer shadow-xs transition-opacity hover:opacity-90"
              style={{ backgroundColor: palette.primary }}
            >
              {isGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isGenerating ? "جاري التوليد..." : "تحميل العرض المعتمد"}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="text-xs font-bold h-8 px-3 rounded-xl border-slate-300 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5 ml-1" />
              <span>إغلاق</span>
            </Button>
          </div>
        </div>

        {/* Printable One-Page Document Body (Engineered to fit single viewport & A4) */}
        <div className="p-4 sm:p-6 lg:p-6 space-y-3.5 text-[#06152B] bg-white print:p-6 print:space-y-3 print:text-black">
          
          {/* 1. Official Letterhead Header (Compact Strip) */}
          <div
            className="pb-3 border-b flex items-center justify-between gap-4"
            style={{ borderColor: `${palette.primary}40` }}
          >
            {/* Logo & Brand Identity */}
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shadow-sm shrink-0 overflow-hidden">
                <img
                  src="/logo-pic-nobg.webp"
                  alt="شعار خُطى"
                  className="w-full h-full object-contain" loading="lazy" decoding="async" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-black tracking-tight text-[#06152B] print:text-black">
                  خُطى للتدريب والاستشارات المؤسسية
                </h2>
                <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium block">
                  حلول الحوكمة المتقدمة، إدارة المخاطر، وتطوير المراجعة الداخلية
                </span>
              </div>
            </div>

            {/* Official Reference & Confidentiality Badge */}
            <div className="text-left font-mono text-[10px] sm:text-[11px] space-y-0.5 text-slate-500 print:text-slate-700 shrink-0">
              <div className="flex items-center justify-end gap-1.5">
                <span className="font-bold text-slate-700">الرقم المرجعي:</span>
                <span className="font-black text-[#06152B]">{docRef}</span>
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <span className="text-slate-600">التاريخ:</span>
                <span>{currentDate}</span>
              </div>
            </div>
          </div>

          {/* 2. Service Hero Card (Title & Quick Execution Facts) */}
          <div
            className="p-3 sm:p-3.5 rounded-2xl border transition-all"
            style={{
              backgroundColor: palette.lightBg,
              borderColor: `${palette.primary}35`
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded-md text-[11px] font-black text-white font-mono"
                    style={{ backgroundColor: palette.primary }}
                  >
                    خدمة #{service.orderNumber}
                  </span>
                  <span className="text-xs font-bold text-slate-700">
                    {service.pillarTitle}
                  </span>
                </div>
                <h1 className="text-base sm:text-lg font-black text-[#06152B] leading-tight">
                  {service.titleAr}
                </h1>
                <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                  {service.tagline}
                </p>
              </div>

              {/* 2 Micro-indicators in a compact vertical/horizontal stack */}
              <div className="flex sm:flex-col gap-2 text-[10px] font-bold text-slate-700 shrink-0 bg-white/80 p-2 sm:p-2.5 rounded-xl border border-slate-200/80">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" style={{ color: palette.primary }} />
                  <span className="truncate max-w-[200px]">الفريق: <strong>{service.engagementTeam || "مستشار رئيسي معتمد دولياً"}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" style={{ color: palette.primary }} />
                  <span className="truncate max-w-[200px]">المستوى: <strong>{service.governanceLevel || "مجلس الإدارة"}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Main 2-Column Bento Grid: Balanced side-by-side with Zero Scroll */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-right items-stretch">
            
            {/* RIGHT COLUMN (7 Cols - 58% width): Scope of Work & Deliverables */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-3">
              
              {/* Scope of Work (نطاق العمل المقترح) */}
              <div className="p-3 sm:p-3.5 rounded-2xl border border-slate-200/90 bg-white space-y-2 shadow-2xs">
                <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                  <span className="text-xs font-black text-[#06152B] flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" style={{ color: palette.primary }} />
                    <span>نطاق العمل المقترح وبنود التنفيذ المعتمدة:</span>
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 font-mono">
                    {service.servicePoints.length} محاور تنفيذية
                  </span>
                </div>

                <div className="space-y-1.5">
                  {service.servicePoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 p-1.5 rounded-xl text-[11px] leading-relaxed text-slate-700 bg-slate-50/70 border border-slate-100"
                    >
                      <span
                        className="w-4 h-4 rounded-md text-[10px] font-mono font-black text-white flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: palette.primary }}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-medium text-slate-800">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Deliverables (المخرجات المعتمدة المسلمة للمنشأة) */}
              <div
                className="p-3 rounded-2xl border bg-slate-50/50 space-y-2 shadow-2xs"
                style={{ borderColor: `${palette.primary}25` }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#06152B] flex items-center gap-1.5">
                    <PackageCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>المخرجات والوثائق الرسمية المسلمة للمنشأة:</span>
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 font-mono">
                    جاهزة للاعتماد
                  </span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {service.deliverablesTags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-slate-800 shadow-3xs"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* LEFT COLUMN (5 Cols - 42% width): Challenge, ROI Value & Trust Guarantee */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              
              {/* Target Challenge (التحدي المؤسسي المستهدف) */}
              <div className="p-3 rounded-2xl border border-rose-200 bg-rose-50/40 space-y-1 shadow-2xs">
                <span className="text-xs font-black text-rose-800 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>التحدي أو الاحتياج المؤسسي المستهدف:</span>
                </span>
                <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
                  {service.problemHook}
                </p>
              </div>

              {/* Added Value & ROI (القيمة المضافة وعائد الاستثمار) */}
              <div className="p-3 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-1.5 shadow-2xs">
                <span className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>القيمة المضافة وعائد الاستثمار للمنشأة:</span>
                </span>
                <p className="text-[11px] text-slate-800 leading-relaxed font-medium">
                  {service.clientValue}
                </p>

                {/* ROI Highlight metrics */}
                {service.roiHighlights && service.roiHighlights.length > 0 && (
                  <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-emerald-200/60">
                    {service.roiHighlights.slice(0, 2).map((roi, rIdx) => (
                      <div key={rIdx} className="bg-white/90 p-1.5 rounded-lg border border-emerald-200/80 text-[10px]">
                        <span className="font-black text-emerald-900 block truncate">{roi.label}</span>
                        <span className="text-slate-600 block text-[9px] truncate">{roi.sub}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Confidentiality & Institutional Trust Guarantee */}
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-2 text-[10px]">
                <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>تخضع كافة البيانات والوثائق لاتفاقية السرية وعدم الإفصاح المعتمدة.</span>
                </div>
                <span className="text-slate-400 font-bold shrink-0">المعايير الدولية المعتمدة</span>
              </div>
            </div>
          </div>

          {/* 4. Bottom Fast-Action Bar (Compact & High Conversion - Hidden in Print) */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap print:hidden">
            <a
              href={`https://wa.me/201287816094?text=${encodeURIComponent(
                `السلام عليكم، اطلعت على وثيقة العرض الفني للخدمة (${service.titleAr} - كود ${docRef}) وأرغب في مناقشة البدء والتنفيذ.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs cursor-pointer shadow-3xs transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>واتساب الاستشارات المباشر: <span dir="ltr">+20 1287816094</span></span>
            </a>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                onClick={() => {
                  onClose();
                  if (onBookService) onBookService(service.titleAr);
                }}
                className="text-xs font-black h-8 px-4 rounded-xl text-white shadow-xs cursor-pointer gap-1.5 transition-opacity hover:opacity-90"
                style={{ backgroundColor: palette.primary }}
              >
                <span>طلب تدشين ونطاق عمل الخدمة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}
