import React, { useState } from "react";
import { Briefcase, Clock, FolderOpen, X } from "lucide-react";

interface AuditToolkitFloatingWidgetProps {
  onOpenDetails: () => void;
  className?: string;
  variant?: "floating" | "inline";
}

export const AuditToolkitFloatingWidget: React.FC<AuditToolkitFloatingWidgetProps> = ({
  onOpenDetails,
  className = "",
  variant = "floating",
}) => {
  const [isMinimized, setIsMinimized] = useState(false);

  if (variant === "inline") {
    return (
      <div
        dir="rtl"
        className={`w-full print:hidden flex items-center ${className}`}
      >
        <button
          type="button"
          onClick={onOpenDetails}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 hover:from-emerald-500 hover:to-teal-700 text-white font-black text-xs shadow-xl transition-all duration-300 hover:scale-[1.01] cursor-pointer ring-4 ring-emerald-500/25 border border-emerald-300/30"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs shadow-sm whitespace-nowrap">
            <FolderOpen className="w-4 h-4 text-slate-950" />
            <span>تصفح ملفات ومجلدات خُطى</span>
          </span>
        </button>
      </div>
    );
  }

  if (isMinimized) {
    return (
      <div
        dir="rtl"
        className={`fixed bottom-6 left-6 z-40 print:hidden flex items-center animate-in fade-in duration-300 ${className}`}
      >
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 hover:from-emerald-500 hover:to-teal-700 text-white shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer ring-4 ring-emerald-500/25 border border-emerald-300/30"
          title="الاطلاع على الملفات خلال 5 دقايق (+1000 نموذج)"
          aria-label="الاطلاع على الملفات خلال 5 دقايق (+1000 نموذج)"
        >
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-amber-400 animate-ping" />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-amber-400 border border-emerald-900" />
          <Briefcase className="w-5 h-5 fill-white" />
        </button>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className={`fixed bottom-6 left-6 z-40 print:hidden flex items-center gap-2 animate-in fade-in slide-in-from-bottom-5 duration-500 ${className}`}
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
          onClick={() => setIsMinimized(true)}
          className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-secondary/90 hover:bg-secondary text-muted-foreground hover:text-foreground border border-border flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          title="تصغير"
          aria-label="تصغير الزر العائم"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default AuditToolkitFloatingWidget;
