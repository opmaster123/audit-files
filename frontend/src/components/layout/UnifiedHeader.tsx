import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  Compass,
  Menu,
  PhoneCall,
  ShieldCheck,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AboutUsModal from "@/components/internal-audit/AboutUsModal";
import ConsultationBookingModal from "@/components/internal-audit/ConsultationBookingModal";
import AdvisoryValueImpactHubModal from "@/components/internal-audit/AdvisoryValueImpactHubModal";

export interface UnifiedHeaderProps {
  activeSection?: "landing" | "services" | "journey" | "reviews";
  withOuterPadding?: boolean;
  onSelectLanding?: () => void;
  onSelectServices?: () => void;
  onSelectJourney?: () => void;
  onOpenAboutUs?: () => void;
  onOpenValueHub?: () => void;
  onOpenContact?: () => void;
}

export default function UnifiedHeader({
  activeSection = "landing",
  withOuterPadding = true,
  onSelectLanding,
  onSelectServices,
  onSelectJourney,
  onOpenAboutUs,
  onOpenValueHub,
  onOpenContact
}: UnifiedHeaderProps) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Fallback self-contained modals when used outside InternalAuditMapPage (e.g. /reviews)
  const [localAboutUsOpen, setLocalAboutUsOpen] = useState(false);
  const [localBookingOpen, setLocalBookingOpen] = useState(false);
  const [localValueHubOpen, setLocalValueHubOpen] = useState(false);
  const [localTopic, setLocalTopic] = useState<string | undefined>(undefined);

  const handleLanding = () => {
    setMobileMenuOpen(false);
    if (onSelectLanding) {
      onSelectLanding();
    } else {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleServices = () => {
    setMobileMenuOpen(false);
    if (onSelectServices) {
      onSelectServices();
    } else {
      navigate("/map?section=services");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleJourney = () => {
    setMobileMenuOpen(false);
    if (onSelectJourney) {
      onSelectJourney();
    } else {
      navigate("/map?section=journey");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleAboutUs = () => {
    setMobileMenuOpen(false);
    if (onOpenAboutUs) {
      onOpenAboutUs();
    } else {
      setLocalAboutUsOpen(true);
    }
  };

  const handleValueHub = () => {
    setMobileMenuOpen(false);
    if (onOpenValueHub) {
      onOpenValueHub();
    } else {
      setLocalValueHubOpen(true);
    }
  };

  const handleContact = () => {
    setMobileMenuOpen(false);
    if (onOpenContact) {
      onOpenContact();
    } else {
      setLocalBookingOpen(true);
    }
  };

  const headerElement = (
    <header
      className="shrink-0 z-40 w-full backdrop-blur-md border transition-all duration-300 px-3 sm:px-6 py-2 shadow-sm bg-white/95 dark:bg-slate-900/95 border-slate-200/90 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl mb-3 sm:mb-4 lg:mb-4"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Right: Mobile Toggle + Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800 text-slate-800 dark:text-white hover:bg-slate-200/80 transition-colors cursor-pointer"
            title="القائمة"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <div
            role="button"
            tabIndex={0}
            onClick={handleLanding}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleLanding();
              }
            }}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer group"
            title="خُطى للاستشارات والتدريب"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-amber-400/50 overflow-hidden bg-white p-1 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
              <img
                src="/logo-pic-nobg.png"
                alt="شعار خُطى للاستشارات"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-black tracking-tight block leading-tight text-slate-950 dark:text-white font-serif">
                  خُطَى
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-400/40">
                  رسمي
                </span>
              </div>
              <span className="text-[10px] font-bold block -mt-0.5 text-emerald-700 dark:text-emerald-400 hidden xs:inline-block">
                المنصة الذكية للاستشارات والتدريب
              </span>
            </div>
          </div>
        </div>

        {/* Center: Unified Single-Line Navigation */}
        <nav aria-label="شريط أدوات المنصة الرئيسي" className="hidden lg:flex items-center gap-1.5 xl:gap-2 flex-nowrap whitespace-nowrap justify-center">
          <button
            type="button"
            onClick={handleLanding}
            className={cn(
              "px-3 py-1.5 rounded-xl text-xs xl:text-sm cursor-pointer transition-all",
              activeSection === "landing"
                ? "font-black bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xs"
                : "font-bold text-slate-700 dark:text-slate-300 hover:text-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
          >
            الرئيسية
          </button>

          <button
            type="button"
            onClick={handleAboutUs}
            className="px-3 py-1.5 rounded-xl text-xs xl:text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex items-center gap-1.5 transition-all"
            title="من نحن (الرؤيا • الهدف • الرسالة وصانع الأثر)"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
            <span>من نحن</span>
          </button>

          <button
            type="button"
            onClick={handleServices}
            className={cn(
              "px-3 py-1.5 rounded-xl text-xs xl:text-sm shadow-xs cursor-pointer flex items-center gap-1.5 transition-all",
              activeSection === "services"
                ? "font-black bg-sky-600 text-white border border-sky-600 shadow-sm"
                : "font-bold text-sky-900 dark:text-sky-200 hover:text-sky-950 bg-sky-100/80 hover:bg-sky-100 border border-sky-300/80"
            )}
          >
            <Briefcase className={cn("w-3.5 h-3.5", activeSection === "services" ? "text-white" : "text-sky-600 dark:text-sky-400")} />
            <span>الخدمات الاستشارية</span>
          </button>

          <button
            type="button"
            onClick={handleJourney}
            className={cn(
              "px-3 py-1.5 rounded-xl text-xs xl:text-sm shadow-xs cursor-pointer flex items-center gap-1.5 transition-all",
              activeSection === "journey"
                ? "font-black bg-amber-500 text-slate-950 border border-amber-500 shadow-sm"
                : "font-bold text-amber-950 dark:text-amber-200 hover:text-amber-950 bg-amber-100/80 hover:bg-amber-100 border border-amber-300/80"
            )}
          >
            <Compass className={cn("w-3.5 h-3.5", activeSection === "journey" ? "text-slate-950" : "text-amber-600 dark:text-amber-400")} />
            <span>رحلة احتراف المهنة</span>
          </button>

          <button
            type="button"
            onClick={handleValueHub}
            className="px-3 py-1.5 rounded-xl text-xs xl:text-sm font-black text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 shadow-md shadow-amber-500/30 border border-amber-300 flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-[1.03]"
            title="مختبر القيمة والأثر الاستشاري"
          >
            <span>مختبر القيمة والأثر 💎</span>
          </button>
        </nav>

        {/* Left: Contact CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 flex-nowrap whitespace-nowrap">
          <Button
            type="button"
            size="sm"
            onClick={handleContact}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs h-8 px-3.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
            title="تواصل مباشر واستشارة فورية"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>للتواصل</span>
          </Button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/80 dark:border-slate-800 pt-2.5 pb-2 mt-2 flex flex-col gap-1.5 animate-in slide-in-from-top-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            <Button
              type="button"
              variant={activeSection === "landing" ? "default" : "outline"}
              size="sm"
              onClick={handleLanding}
              className="justify-start gap-2 h-9 text-xs font-bold"
            >
              الرئيسية
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAboutUs}
              className="justify-start gap-2 h-9 text-xs font-bold"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              من نحن
            </Button>
            <Button
              type="button"
              variant={activeSection === "services" ? "default" : "outline"}
              size="sm"
              onClick={handleServices}
              className="justify-start gap-2 h-9 text-xs font-bold"
            >
              <Briefcase className="w-3.5 h-3.5 text-sky-600" />
              الخدمات الاستشارية
            </Button>
            <Button
              type="button"
              variant={activeSection === "journey" ? "default" : "outline"}
              size="sm"
              onClick={handleJourney}
              className="justify-start gap-2 h-9 text-xs font-bold"
            >
              <Compass className="w-3.5 h-3.5 text-amber-600" />
              رحلة احتراف المهنة
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleValueHub}
              className="justify-start gap-2 h-9 text-xs font-black bg-amber-400/20 border-amber-300 text-slate-950 dark:text-amber-200"
            >
              مختبر القيمة والأثر 💎
            </Button>
          </div>
        </div>
      )}

      {/* Fallback Modals for standalone pages like /reviews */}
      {!onOpenAboutUs && (
        <AboutUsModal
          isOpen={localAboutUsOpen}
          onClose={() => setLocalAboutUsOpen(false)}
          onOpenBooking={() => setLocalBookingOpen(true)}
          onOpenServices={handleServices}
        />
      )}
      {!onOpenContact && (
        <ConsultationBookingModal
          isOpen={localBookingOpen}
          onClose={() => setLocalBookingOpen(false)}
          initialTopic={localTopic}
        />
      )}
      {!onOpenValueHub && (
        <AdvisoryValueImpactHubModal
          isOpen={localValueHubOpen}
          onClose={() => setLocalValueHubOpen(false)}
          onBookConsultation={(topic) => {
            setLocalTopic(topic || "مختبر القيمة والأثر");
            setLocalBookingOpen(true);
          }}
        />
      )}
    </header>
  );

  if (!withOuterPadding) {
    return headerElement;
  }

  return (
    <div className="px-3 sm:px-5 lg:px-6 pt-3 sm:pt-4 lg:pt-5">
      {headerElement}
    </div>
  );
}
