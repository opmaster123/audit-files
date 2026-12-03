import React, { useState, useEffect } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function GlobalScrollNavigator() {
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(true);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      
      setCanScrollUp(scrollTop > 100);
      setCanScrollDown(scrollHeight - scrollTop > 100);

      if (scrollHeight > 0) {
        const percent = Math.min(100, Math.max(0, Math.round((scrollTop / scrollHeight) * 100)));
        setScrollPercent(percent);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth"
    });
  };

  return (
    <aside
      aria-label="أزرار التحرك السريع لأعلى وأسفل الصفحة"
      className="fixed right-3.5 bottom-6 z-40 flex flex-col items-center gap-1.5 p-1 rounded-2xl bg-card/95 backdrop-blur-md border-2 border-slate-700/30 shadow-xl select-none transition-all duration-300 hover:border-slate-800"
    >
      {/* زر الصعود لأعلى الصفحة */}
      <button
        type="button"
        onClick={scrollToTop}
        disabled={!canScrollUp}
        title="التحرك لأعلى الصفحة"
        aria-label="التحرك لأعلى الصفحة"
        className={cn(
          "w-9 h-9 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer font-bold text-[10px] shadow-2xs group",
          canScrollUp
            ? "bg-slate-800 text-white hover:bg-slate-950 hover:scale-105 active:scale-95"
            : "bg-secondary text-muted-foreground opacity-40 cursor-not-allowed"
        )}
      >
        <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
      </button>

      {/* مؤشر النسبة المئوية للتمرير */}
      <div
        className="text-[9px] font-mono font-black text-slate-700 dark:text-slate-300 px-1 py-0.5 text-center"
        title={`نسبة التمرير: ${scrollPercent}%`}
      >
        {scrollPercent}%
      </div>

      {/* زر النزول لأسفل الصفحة */}
      <button
        type="button"
        onClick={scrollToBottom}
        disabled={!canScrollDown}
        title="التحرك لأسفل الصفحة"
        aria-label="التحرك لأسفل الصفحة"
        className={cn(
          "w-9 h-9 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer font-bold text-[10px] shadow-2xs group",
          canScrollDown
            ? "bg-slate-800 text-white hover:bg-slate-950 hover:scale-105 active:scale-95"
            : "bg-secondary text-muted-foreground opacity-40 cursor-not-allowed"
        )}
      >
        <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
      </button>
    </aside>
  );
}

