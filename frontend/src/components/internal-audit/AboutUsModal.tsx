import {
  Award,
  Briefcase,
  Building2,
  CalendarCheck,
  CheckCircle2,
  FileSpreadsheet,
  GraduationCap,
  MessageCircle,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Target,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog";

interface AboutUsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
  onOpenServices: () => void;
}

export default function AboutUsModal({
  isOpen,
  onClose,
  onOpenBooking,
  onOpenServices
}: AboutUsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="!fixed !inset-0 !top-0 !left-0 !right-0 !bottom-0 !w-screen !h-screen !max-w-none !max-h-none !translate-x-0 !translate-y-0 !rounded-none !border-0 bg-slate-50 dark:bg-slate-950 shadow-none font-sans text-right flex flex-col justify-between overflow-hidden z-50 !p-0 !gap-0 [&>button]:hidden"
        dir="rtl"
      >
        {/* Executive Modal Header - Luminous Tri-Color Gradient */}
        <div className="relative px-5 py-4 sm:px-8 sm:py-5 lg:px-12 lg:py-6 border-b-2 border-slate-200/90 dark:border-slate-800 bg-gradient-to-r from-sky-100/80 via-emerald-100/70 to-amber-100/80 dark:from-sky-950/60 dark:via-emerald-950/50 dark:to-amber-950/60 text-slate-950 dark:text-white overflow-hidden shrink-0 shadow-sm">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <Badge className="bg-amber-500/20 text-amber-950 dark:text-amber-200 border-2 border-amber-500/40 font-black text-xs sm:text-sm px-3.5 py-1 flex items-center gap-2 shadow-xs backdrop-blur-sm">
                  خُطى للتدريب والاستشارات • الهوية والرؤية المؤسسية
                </Badge>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 font-extrabold bg-emerald-500/15 border-2 border-emerald-500/40 px-3.5 py-1 rounded-full shadow-xs backdrop-blur-sm">
                  <span>IIA GIAS 2024</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-black">•</span>
                  <span>COSO 2013</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-black">•</span>
                  <span>Governance & ERM</span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 pt-1">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-md bg-white p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src="/logo-pic-nobg.webp"
                    alt="شعار خُطى"
                    className="w-full h-full object-contain" loading="lazy" decoding="async" />
                </div>
                <div>
                  <DialogTitle className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-black text-slate-950 dark:text-white tracking-tight flex items-center gap-3">
                    <span>من نحن — الرؤية • الرسالة • الهدف الاستراتيجي</span>
                  </DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm lg:text-base text-slate-700 dark:text-slate-300 font-bold leading-relaxed mt-1">
                    المنظومة الاستشارية الرائدة لتمكين المراجعة الداخلية والحوكمة المؤسسية وبناء الحصانة الرقابية وصناعة الأثر المستدام
                  </DialogDescription>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="bg-white/90 hover:bg-white dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 border-2 border-slate-300/90 dark:border-slate-700 hover:border-slate-400 font-black text-xs sm:text-sm h-10 sm:h-11 px-4 sm:px-5 rounded-xl gap-2 cursor-pointer transition-all shadow-sm"
              >
                <X className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                <span>إغلاق الشاشة (ESC)</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10 space-y-8 bg-slate-50/70 dark:bg-slate-950">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
              {/* 1. الرؤية */}
              <div className="rounded-2xl border-2 border-amber-500/40 border-t-4 border-t-amber-500 bg-gradient-to-b from-amber-500/10 via-amber-50/60 to-white dark:via-amber-950/20 dark:to-slate-900 p-5 sm:p-6 space-y-4 shadow-lg hover:shadow-xl hover:border-amber-500/70 transition-all flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between pb-3 border-b border-amber-500/20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-400 flex items-center justify-center shadow-xs">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white leading-tight">الرؤية</h4>
                        <span className="text-xs font-black text-amber-700 dark:text-amber-400 font-mono tracking-wider">OUR VISION</span>
                      </div>
                    </div>
                    <Badge className="bg-amber-500/20 text-amber-900 dark:text-amber-300 border border-amber-400/50 font-mono text-xs font-black px-2.5 py-1">
                      VISION
                    </Badge>
                  </div>
                  <p className="text-base sm:text-lg text-slate-950 dark:text-slate-100 font-bold leading-relaxed">
                    أن نكون المنصة الاستشارية والتدريبية الأولى إقليمياً في قيادة وتطوير مهنة المراجعة الداخلية والحوكمة وإدارة المخاطر وتطوير الأعمال وفق أحدث المعايير الدولية (GIAS 2024 & COSO).
                  </p>
                </div>

                <div className="pt-3.5 border-t border-amber-500/20 space-y-2.5 mt-2">
                  <div className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-slate-950 dark:text-white">
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                    </div>
                    <span>الريادة الإقليمية في تطوير المهنة</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-slate-950 dark:text-white">
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                    </div>
                    <span>تطبيق معايير التدقيق العالمية الحديثة 2024</span>
                  </div>
                </div>
              </div>

              {/* 2. الرسالة */}
              <div className="rounded-2xl border-2 border-emerald-500/40 border-t-4 border-t-emerald-500 bg-gradient-to-b from-emerald-500/10 via-emerald-50/60 to-white dark:via-emerald-950/20 dark:to-slate-900 p-5 sm:p-6 space-y-4 shadow-lg hover:shadow-xl hover:border-emerald-500/70 transition-all flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shadow-xs">
                        <Briefcase className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white leading-tight">الرسالة</h4>
                        <span className="text-xs font-black text-emerald-700 dark:text-emerald-400 font-mono tracking-wider">OUR MISSION</span>
                      </div>
                    </div>
                    <Badge className="bg-emerald-500/25 text-emerald-950 dark:text-emerald-300 border border-emerald-400/50 font-mono text-xs font-black px-2.5 py-1">
                      MISSION
                    </Badge>
                  </div>
                  <p className="text-base sm:text-lg text-slate-950 dark:text-slate-100 font-bold leading-relaxed">
                    تقديم استشارات تشخيصية وتنفيذية نوعية ومخصصة للشركات والجهات الحكومية والقطاع الثالث، مدعومة بأكثر من +1000 أداة ونموذج ومخرج عمل تطبيقي وحلول أتمتة وذكاء اصطناعي رقابي لضمان الحصانة التامة والامتثال الاستباقي.
                  </p>
                </div>

                <div className="pt-3.5 border-t border-emerald-500/20 space-y-2.5 mt-2">
                  <div className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-slate-950 dark:text-white">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    </div>
                    <span>أكثر من +1000 أداة ونموذج ومخرج عمل تنفيذي</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-slate-950 dark:text-white">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    </div>
                    <span>حلول أتمتة وتحليلات ذكية للمخاطر</span>
                  </div>
                </div>
              </div>

              {/* 3. الهدف الاستراتيجي */}
              <div className="rounded-2xl border-2 border-sky-500/40 border-t-4 border-t-sky-500 bg-gradient-to-b from-sky-500/10 via-sky-50/60 to-white dark:via-sky-950/20 dark:to-slate-900 p-5 sm:p-6 space-y-4 shadow-lg hover:shadow-xl hover:border-sky-500/70 transition-all flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between pb-3 border-b border-sky-500/20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-700 dark:text-sky-400 flex items-center justify-center shadow-xs">
                        <Target className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white leading-tight">الهدف الاستراتيجي</h4>
                        <span className="text-xs font-black text-sky-700 dark:text-sky-400 font-mono tracking-wider">STRATEGIC GOAL</span>
                      </div>
                    </div>
                    <Badge className="bg-sky-500/25 text-sky-950 dark:text-sky-300 border border-sky-400/50 font-mono text-xs font-black px-2.5 py-1">
                      STRATEGY
                    </Badge>
                  </div>
                  <p className="text-base sm:text-lg text-slate-950 dark:text-slate-100 font-bold leading-relaxed">
                    سد الفجوة التطبيقية بين النظريات الأكاديمية والممارسة الميدانية الاحترافية، وتمكين المنظمات والكوادر من الانتقال من الرقابة التقليدية إلى الشراكة الاستراتيجية وصناعة القيمة المؤسسية.
                  </p>
                </div>

                <div className="pt-3.5 border-t border-sky-500/20 space-y-2.5 mt-2">
                  <div className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-slate-950 dark:text-white">
                    <div className="w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                    </div>
                    <span>سد الفجوة بين النظرية والتطبيق الميداني</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-slate-950 dark:text-white">
                    <div className="w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                    </div>
                    <span>بناء شراكة رقابية داعمة لصنع القرار</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-b from-emerald-500/10 via-emerald-50/60 to-white dark:via-emerald-950/20 dark:to-slate-900 p-5 sm:p-6 text-center space-y-2.5 shadow-md hover:border-emerald-500 hover:shadow-lg transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shadow-xs">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-mono font-black text-emerald-700 dark:text-emerald-400 block tracking-tight">15</span>
                  <span className="text-lg font-black text-slate-950 dark:text-white block">محطة تدريبية وتطبيقية</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-300 leading-relaxed border-t border-emerald-500/20 pt-2.5 mt-1">
                  تأهيل متكامل وتدرج معرفي من التأسيس حتى المحاكاة والجاهزية الميدانية
                </p>
              </div>

              <div className="rounded-2xl border-2 border-amber-500/40 bg-gradient-to-b from-amber-500/10 via-amber-50/60 to-white dark:via-amber-950/20 dark:to-slate-900 p-5 sm:p-6 text-center space-y-2.5 shadow-md hover:border-amber-500 hover:shadow-lg transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400 flex items-center justify-center shadow-xs">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-mono font-black text-amber-700 dark:text-amber-400 block tracking-tight">14</span>
                  <span className="text-lg font-black text-slate-950 dark:text-white block">محوراً وتفويضاً استشارياً</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-300 leading-relaxed border-t border-amber-500/20 pt-2.5 mt-1">
                  تغطية شاملة لمتطلبات لجان المراجعة والجهات الرقابية والحوكمة الرشيدة
                </p>
              </div>

              <div className="rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/10 via-primary/5 to-white dark:via-primary/10 dark:to-slate-900 p-5 sm:p-6 text-center space-y-2.5 shadow-md hover:border-primary hover:shadow-lg transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-primary/15 text-primary flex items-center justify-center shadow-xs">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-mono font-black text-primary block tracking-tight">48</span>
                  <span className="text-lg font-black text-slate-950 dark:text-white block">خدمة استشارية تخصصية</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-300 leading-relaxed border-t border-primary/20 pt-2.5 mt-1">
                  حلول نوعية متقدمة للحوكمة والمخاطر والحصانة الرقابية للشركات والمؤسسات
                </p>
              </div>

              <div className="rounded-2xl border-2 border-sky-500/40 bg-gradient-to-b from-sky-500/10 via-sky-50/60 to-white dark:via-sky-950/20 dark:to-slate-900 p-5 sm:p-6 text-center space-y-2.5 shadow-md hover:border-sky-500 hover:shadow-lg transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-400 flex items-center justify-center shadow-xs">
                    <FileSpreadsheet className="w-6 h-6" />
                  </div>
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-mono font-black text-sky-700 dark:text-sky-400 block tracking-tight">+1000</span>
                  <span className="text-lg font-black text-slate-950 dark:text-white block">مخرجاً وأداة عمل تنفيذية</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-300 leading-relaxed border-t border-sky-500/20 pt-2.5 mt-1">
                  مصفوفات RCM وحقائب فحص وأدلة سياسات ولوائح جاهزة للتشغيل الفوري
                </p>
              </div>
            </div>

            {/* Founder & Lead Consultant Profile Section */}
            <div className="rounded-3xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 sm:p-8 lg:p-10 space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs sm:text-sm px-4 py-1.5 shadow-sm border border-amber-400">
                      صانع الأثر ومؤسس المنصة
                    </Badge>
                    <span className="text-xs sm:text-sm font-black text-slate-700 dark:text-slate-300">
                      المسيرة المهنية والرؤية الاستشارية التراكمية
                    </span>
                    <Badge className="bg-sky-50 dark:bg-sky-950/80 text-sky-900 dark:text-sky-200 border-2 border-sky-400/60 font-black text-xs sm:text-sm px-3.5 py-1 gap-2 shadow-xs">
                      <Award className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                      <span>حاصل على شهادة CIA (المراجع الداخلي المعتمد)</span>
                    </Badge>
                    <Badge className="bg-emerald-50 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 border-2 border-emerald-400/60 font-black text-xs sm:text-sm px-3.5 py-1 gap-2 shadow-xs">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>حاصل على شهادة CISA (مدقق نظم المعلومات المعتمد)</span>
                    </Badge>
                  </div>

                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-950 dark:text-white leading-tight">
                    المستشار في المراجعة الداخلية والحوكمة المؤسسية وإدارة المخاطر وتطوير الأعمال
                  </h3>

                  <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 font-bold leading-relaxed max-w-5xl">
                    خبرة ميدانية واستشارية عريضة تمتد لأكثر من 20 عاماً، حاصل على شهادة المراجع الداخلي المعتمد (CIA) وشهادة مدقق نظم المعلومات المعتمد (CISA)، متخصص في تأسيس وهيكلة إدارات المراجعة الداخلية، صياغة لوائح الحوكمة الرشيدة، ومصفوفات المخاطر والرقابة (RCM) وفق معايير GIAS 2024 و COSO، وبناء الحصانة الرقابية للشركات والجهات الحكومية أمام لجان المراجعة والجهات الإشرافية.
                  </p>
                </div>

                <div className="flex flex-row lg:flex-col gap-3 shrink-0 flex-wrap">
                  <Button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenBooking();
                    }}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-black text-sm sm:text-base h-11 sm:h-12 px-6 rounded-xl gap-2 cursor-pointer shadow-md"
                  >
                    <CalendarCheck className="w-5 h-5" />
                    <span>حجز موعد استشارة</span>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      onClose();
                      onOpenServices();
                    }}
                    className="border-2 border-primary/50 text-primary hover:bg-primary/10 font-black text-sm sm:text-base h-11 sm:h-12 px-6 rounded-xl gap-2 cursor-pointer"
                  >
                    <Briefcase className="w-5 h-5 text-primary" />
                    <span>الخدمات الاستشارية (48)</span>
                  </Button>

                  <a
                    href="https://wa.me/201287816094?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%AD%D8%AC%D8%B2%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D9%85%D8%B9%20(%D8%AE%D9%8F%D8%B7%D9%89%20%D9%84%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D9%88%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A7%D8%AA)"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-6 rounded-xl border-2 border-emerald-600/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-950 dark:text-emerald-300 font-black text-sm sm:text-base transition-all cursor-pointer shadow-sm"
                  >
                    <MessageCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <span>واتساب: 00201287816094</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 pt-2">
                <div className="p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 space-y-2 hover:border-amber-500/50 transition-all">
                  <div className="flex items-center gap-3 font-black text-slate-950 dark:text-white text-base sm:text-lg">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5 text-amber-600" />
                    </div>
                    <span>تأسيس وهيكلة إدارات المراجعة ولجان التدقيق</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-300 leading-relaxed pr-12">
                    صياغة المواثيق الرقابية، الهياكل التنظيمية، وأدلة السياسات والإجراءات التشغيلية وفق متطلبات IIA GIAS 2024 واللوائح الرقابية الحاكمة.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 space-y-2 hover:border-primary/50 transition-all">
                  <div className="flex items-center gap-3 font-black text-slate-950 dark:text-white text-base sm:text-lg">
                    <div className="w-9 h-9 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0">
                      <Scale className="w-5 h-5 text-primary" />
                    </div>
                    <span>إدارة المخاطر المؤسسية ونماذج الرقابة (COSO & ERM)</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-300 leading-relaxed pr-12">
                    بناء سجلات المخاطر الشاملة، مصفوفات الرقابة (RCM)، واختبار كفاءة التصميم والتشغيل (ToD & ToE) لحماية أصول واستثمارات المنشأة.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 space-y-2 hover:border-red-500/50 transition-all">
                  <div className="flex items-center gap-3 font-black text-slate-950 dark:text-white text-base sm:text-lg">
                    <div className="w-9 h-9 rounded-lg bg-red-500/15 text-red-600 flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-5 h-5 text-red-600" />
                    </div>
                    <span>مكافحة الاحتيال والتحقيقات الجنائية الرقمية</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-300 leading-relaxed pr-12">
                    تقييم مؤشرات الاحتيال (Red Flags)، وضع سياسات الإبلاغ عن المخالفات (Whistleblowing)، وكشف الثغرات والنزاعات المالية المعقدة.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 space-y-2 hover:border-emerald-500/50 transition-all">
                  <div className="flex items-center gap-3 font-black text-slate-950 dark:text-white text-base sm:text-lg">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-emerald-600" />
                    </div>
                    <span>بناء الكوادر ونقل الخبرة الميدانية</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-300 leading-relaxed pr-12">
                    تأهيل المراجعين الداخليين للانتقال من التدقيق التقليدي إلى الشراكة الاستشارية القادرة على تقديم قيمة مضافة ملموسة لمجلس الإدارة.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-amber-400/50 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                </div>
                <div className="space-y-1">
                  <span className="font-black text-lg text-slate-950 dark:text-amber-200 block">
                    التزام "خُطى" لصناعة الأثر:
                  </span>
                  <p className="text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                    لا نكتفي بتقديم النظريات الأكاديمية؛ بل نسلمك أدوات ونماذج عمل تنفيذية ومصفوفات متكاملة تُطبق فوراً في بيئة عملك وتمنح منظمتك حصانة تامة أمام الجهات الرقابية ولجان المراجعة.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Fixed Footer Bar */}
        <div className="shrink-0 border-t-2 border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md px-5 py-3.5 sm:px-8 sm:py-4 lg:px-12 flex items-center justify-between flex-wrap gap-4 shadow-2xl z-20">
          <div className="flex items-center gap-3 text-xs sm:text-sm font-black text-slate-900 dark:text-slate-100 flex-wrap">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span>منظومة استشارية وتدريبية معتمدة</span>
            <span className="text-slate-400">•</span>
            <span>IIA GIAS 2024</span>
            <span className="text-slate-400">•</span>
            <span>معايير COSO 2013</span>
            <span className="text-slate-400">•</span>
            <span className="text-emerald-700 dark:text-emerald-400">حماية وسرية تامة للمعلومات (NDA)</span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="font-black text-xs sm:text-sm h-10 sm:h-11 px-4 sm:px-5 rounded-xl cursor-pointer text-slate-900 dark:text-slate-100 border-2 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 gap-2"
            >
              <X className="w-4 h-4" />
              <span>إغلاق الشاشة</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onClose();
                onOpenServices();
              }}
              className="font-black text-xs sm:text-sm h-10 sm:h-11 px-4 sm:px-5 rounded-xl cursor-pointer text-primary border-2 border-primary/40 hover:bg-primary/10 gap-2 hidden sm:inline-flex"
            >
              <Briefcase className="w-4 h-4 text-primary" />
              <span>دليل الخدمات الاستشارية (48)</span>
            </Button>
            <Button
              type="button"
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs sm:text-sm h-10 sm:h-11 px-5 sm:px-6 rounded-xl gap-2 cursor-pointer shadow-lg hover:shadow-xl transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>حجز موعد استشارة الآن</span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
