import React from "react";
import {
  FileSpreadsheet,
  FileText,
  Presentation,
  Download,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Eye
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AuditToolkitHeroCardProps {
  onOpenDetails: () => void;
  className?: string;
}

const WHATSAPP_LINK =
  "https://wa.me/201287816094?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D9%88%D8%B7%D9%84%D8%A8%20%D8%A7%D9%84%D8%AD%D9%82%D9%8A%D8%A8%D8%A9%20%D8%A7%D9%84%D9%85%D9%87%D9%86%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B4%D8%A7%D9%85%D9%84%D8%A9%20%D9%84%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D8%A9%20(%2B1000%20%D9%85%D9%84%D9%81%20%D8%AC%D8%A7%D9%87%D8%B2).";

export const AuditToolkitHeroCard: React.FC<AuditToolkitHeroCardProps> = ({
  onOpenDetails,
  className = "",
}) => {
  return (
    <div
      dir="rtl"
      className={`w-full rounded-3xl border border-primary/25 bg-gradient-to-br from-card via-card to-primary/5 p-6 md:p-8 shadow-md relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/40 text-right ${className}`}
    >
      {/* Decorative ambient aura */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Right 7 Cols: Value proposition & bullets */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-emerald-600 text-white font-black text-xs gap-1 px-3 py-1 shadow-2xs">
              <span>متاح للطلب المباشر</span>
            </Badge>
            <Badge variant="outline" className="border-primary/30 text-primary bg-primary/10 text-xs font-bold">
              +1000 أداة وملف ونموذج تنفيذي
            </Badge>
            <span className="text-xs text-muted-foreground font-medium hidden sm:inline">
              وفق معايير GIAS 2024 & COSO
            </span>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-foreground tracking-tight leading-snug">
              الحقيبة المهنية الشاملة للمراجعة الداخلية 💼
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
              استثمر في معرفتك وامتلك أدوات النجاح.. مكتبة متكاملة توفر مئات ساعات العمل وتشمل كافة أدلة وسياسات المراجعة، ومصفوفات RCM، وبرامج الفحص، وتقارير لجان المراجعة الجاهزة للتعديل فوراً.
            </p>
          </div>

          {/* Quick Format Badges Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="p-2.5 rounded-xl border border-border bg-card/60 flex items-center gap-2 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
                <Presentation className="w-4 h-4" />
              </div>
              <div className="truncate">
                <span className="text-xs font-black text-foreground block">PowerPoint</span>
                <span className="text-[10px] text-muted-foreground">عروض للجان</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl border border-border bg-card/60 flex items-center gap-2 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="truncate">
                <span className="text-xs font-black text-foreground block">Word</span>
                <span className="text-[10px] text-muted-foreground">سياسات ونماذج</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl border border-border bg-card/60 flex items-center gap-2 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <div className="truncate">
                <span className="text-xs font-black text-foreground block">Excel</span>
                <span className="text-[10px] text-muted-foreground">مصفوفات RCM</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl border border-border bg-card/60 flex items-center gap-2 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <Download className="w-4 h-4" />
              </div>
              <div className="truncate">
                <span className="text-xs font-black text-foreground block">PDF</span>
                <span className="text-[10px] text-muted-foreground">أدلة ومرجعيات</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm shadow-md transition-all hover:scale-105 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>اطلب الحقيبة فوراً عبر واتساب (رد فوري)</span>
            </a>

            <button
              type="button"
              onClick={onOpenDetails}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-secondary hover:bg-secondary/80 border border-border text-foreground font-black text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4 text-primary" />
              <span>استعراض المحتويات والباقات (3)</span>
            </button>
          </div>
        </div>

        {/* Left 5 Cols: Visual Preview */}
        <div className="lg:col-span-5">
          <div
            onClick={onOpenDetails}
            className="group relative rounded-2xl overflow-hidden border border-border shadow-md cursor-pointer aspect-16/10 bg-muted"
          >
            <img
              src="/images/audit-toolkit-banner.webp"
              alt="الحقيبة المهنية الشاملة"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4">
              <div className="flex items-center justify-between text-white">
                <div>
                  <span className="text-xs font-black block">الحقيبة المهنية الشاملة</span>
                  <span className="text-[11px] text-white/80">انقر لتكبير واستعراض المحاور الستة</span>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Eye className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditToolkitHeroCard;

