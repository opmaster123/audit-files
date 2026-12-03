import React, { useState } from "react";
import { Briefcase, Clock, X } from "lucide-react";

interface AuditToolkitFloatingWidgetProps {
  onOpenDetails: () => void;
  className?: string;
}

export const AuditToolkitFloatingWidget: React.FC<AuditToolkitFloatingWidgetProps> = ({
  onOpenDetails,
  className = "",
}) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div
      dir="rtl"
      className={`fixed bottom-6 left-6 z-40 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-5 duration-500 ${className}`}
    >
      <div className="relative group">
        <button
          type="button"
          onClick={onOpenDetails}
          className="flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 hover:from-emerald-500 hover:to-teal-700 text-white font-black text-xs shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer ring-4 ring-emerald-500/25 border border-emerald-300/30"
        >
          <div className="relative flex items-center justify-center shrink-0">
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
            <Briefcase className="w-4 h-4 fill-white shrink-0" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs shadow-sm whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-slate-950" />
            <span>الاطلاع على الملفات خلال 5 دقايق (+1000 نموذج)</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-secondary/90 hover:bg-secondary text-muted-foreground hover:text-foreground border border-border flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          title="إخفاء"
          aria-label="إخفاء الزر العائم"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default AuditToolkitFloatingWidget;
