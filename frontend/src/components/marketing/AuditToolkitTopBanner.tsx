import React, { useState } from "react";
import { MessageCircle, ArrowLeft, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AuditToolkitTopBannerProps {
  onOpenDetails: () => void;
  className?: string;
}

const WHATSAPP_LINK = "https://wa.me/201287816094?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D9%88%D8%B7%D9%84%D8%A8%20%D8%A7%D9%84%D8%AD%D9%82%D9%8A%D8%A8%D8%A9%20%D8%A7%D9%84%D9%85%D9%87%D9%86%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B4%D8%A7%D9%85%D9%84%D8%A9%20%D9%84%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D8%A9%20(%2B1000%20%D9%85%D9%84%D9%81%20%D8%AC%D8%A7%D9%87%D8%B2).";

export const AuditToolkitTopBanner: React.FC<AuditToolkitTopBannerProps> = ({
  onOpenDetails,
  className = "",
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(true);

  if (!isVisible) return null;

  return (
    <div
      dir="rtl"
      className={`relative z-50 bg-gradient-to-r from-amber-500/15 via-primary/10 to-amber-500/15 border-b border-primary/20 py-2.5 px-3 sm:px-6 transition-all duration-300 shadow-2xs ${className}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm">
        {/* Right side: Badge + Hook Text */}
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <Badge className="bg-primary text-primary-foreground font-black text-[11px] gap-1 px-2.5 py-0.5 shrink-0 hidden sm:inline-flex">
            <span>عرض استثنائي</span>
          </Badge>

          <div className="flex items-center gap-2 truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
            <p className="font-bold text-foreground truncate">
              «الحقيبة المهنية الشاملة للمراجعة الداخلية» جاهزة للتحميل:{" "}
              <span className="text-muted-foreground font-normal hidden md:inline">
                +1000 نموذج وسياسة ومصفوفة RCM قابلة للتعديل الفوري
              </span>
            </p>
          </div>
        </div>

        {/* Left side: CTAs */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenDetails}
            className="text-primary hover:text-primary/80 font-black text-xs hidden lg:inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>استعراض المحتويات</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-xs transition-transform hover:scale-105 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" />
            <span>اطلب عبر واتساب 💬</span>
          </a>

          <button
            type="button"
            onClick={() => setIsVisible(false)}
            className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
            title="إغلاق التنبيه"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuditToolkitTopBanner;

