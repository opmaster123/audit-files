// src/components/internal-audit/CaasRetainerModal.tsx
// Consulting-as-a-Service (CaaS Retainer Model) - نموذج المستشار المقيم عن بُعد

import React from "react";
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
  Boxes,
  CheckCircle2,
  XCircle,
  TrendingDown,
  ShieldCheck,
  CalendarCheck,
  Users,
  Clock,
  ArrowLeft
} from "lucide-react";

interface CaasRetainerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRetainer?: (tierTitle: string) => void;
}

export default function CaasRetainerModal({
  isOpen,
  onClose,
  onSelectRetainer
}: CaasRetainerModalProps) {
  const tiers = [
    {
      title: "باقة الرقابة الأساسية (Silver CaaS)",
      period: "عقد سنوي مرن",
      target: "الشركات المتوسطة والصغيرة (من 20 إلى 80 موظفاً)",
      features: [
        "إعداد وتحديث خطة المراجعة المبنية على المخاطر سنوياً",
        "مراجعة ربع سنوية (4 تقارير تدقيق شاملة سنوياً)",
        "متابعة دورية لمعالجة الملاحظات الرقابية السابقة",
        "استشارات تشخيصية فورية (حتى 15 ساعة استشارية شهرياً)",
        "حضور اجتماعات لجان المراجعة الربع سنوية"
      ]
    },
    {
      title: "باقة التحول الرقابي الشامل (Gold Executive CaaS)",
      period: "عقد سنوي استراتيجي (الأكثر طلباً)",
      target: "الشركات العائلية القابضة والشركات المساهمة",
      isPopular: true,
      features: [
        "إدارة نشاط المراجعة الداخلية كشريك خارجي كامل (Co-Sourcing)",
        "مراجعة شهرية مستمرة مع فحص فوري للمشتريات والعقود",
        "تحديث دوري لمصفوفة الصلاحيات (DOA) وسجل المخاطر (ERM)",
        "فحص شبهات الاحتيال والنزاهة وتفعيل قناة البلاغات السرية",
        "تقارير تنفيذية مباشرة لمجلس الإدارة ولجنة المراجعة",
        "وصول دائم لغرفة البيانات المشفرة وشهادة الجاهزية الرقمية"
      ]
    },
    {
      title: "باقة الشريك الاستراتيجي ومجالس الإدارة (Platinum CaaS)",
      period: "عقد حوكمة واستبقاء كبار الشخصيات",
      target: "الشركات المساهمة الكبرى والمؤسسات شبه الحكومية والأوقاف",
      features: [
        "مستشار مقيم مخصص (Executive CAE Advisor) على مدار العام",
        "أمانة سر مجلس الإدارة ولجان الحوكمة والمراجعة والمخاطر",
        "فحص صفقات الاندماج والاستحواذ (M&A Due Diligence) دون تكلفة إضافية",
        "أتمتة فحص القيود والبيانات بالذكاء الاصطناعي وتوسيع نطاق التغطية",
        "استشارات غير محدودة واجتماعات استراتيجية لكبار الملاك"
      ]
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-4xl max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-border/80 bg-card shadow-2xl font-sans text-right"
        dir="rtl"
      >
        {/* Header */}
        <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-border/70 bg-gradient-to-r from-card via-card to-primary/[0.06] text-right space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-2xs shrink-0">
              <Boxes className="w-5 h-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-lg sm:text-xl font-black text-foreground">
                نموذج الاستشارات كخدمة مرنة (Consulting-as-a-Service - CaaS)
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                بديل عصري لتوظيف فريق مراجعة داخلية كامل بدوام دائم، يوفر لك كبار الخبراء بتكلفة أقل واستقلالية وموضوعية مهنية
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Comparison Bento: Full-Time In-house vs Khutta CaaS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            {/* The In-house Dilemma */}
            <div className="p-4 sm:p-5 rounded-2xl bg-destructive/[0.03] border border-destructive/20 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-destructive/15 pb-2">
                <span className="font-black text-destructive flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-destructive" />
                  <span>تعيين فريق مراجعة داخلية دائم (In-House Team):</span>
                </span>
                <span className="font-mono font-bold text-destructive">تكلفة سنوية مرتفعة</span>
              </div>

              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-black">•</span>
                  <span>رواتب باهظة (متوسط 350,000 إلى 500,000 ريال سنوياً للمدير والفريق).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-black">•</span>
                  <span>تكاليف إضافية: تأمين طبي، تذاكر، مكافآت نهاية خدمة، واشتراكات مهنية.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-black">•</span>
                  <span>تأثر الاستقلالية بضغوط الإدارة التنفيذية وعلاقات العمل اليومية.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-black">•</span>
                  <span>مخاطر الاستقالة المفاجئة وفقدان الذاكرة الرقابية للمنشأة.</span>
                </li>
              </ul>
            </div>

            {/* The Khutta CaaS Advantage */}
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-500/[0.04] border-2 border-emerald-500/30 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 pb-2">
                <span className="font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>اشتراك خُطى للمستشار المقيم (Khuta CaaS):</span>
                </span>
                <Badge className="bg-emerald-500 text-slate-950 font-black text-[10px]">
                  توفير يصل إلى 60%
                </Badge>
              </div>

              <ul className="space-y-2 text-foreground font-medium">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>فريق متكامل من كبار المستشارين المعتمدين (CIA, CFE, CRMA, CISA).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>استقلالية وموضوعية مهنية دون مجاملة لأي إدارة تنفيذية.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>استمرارية رقابية 365 يوماً دون انقطاع، مدعومة بأحدث أدوات الأتمتة.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>وصول مجاني لأكثر من 150 مخرجاً وأداة عمل تنفيذية معتمدة.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Retainer Tiers */}
          <div className="space-y-3">
            <span className="text-xs font-black text-foreground block">
              باقات الاستبقاء السنوي المرنة المتاحة:
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tiers.map((t, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 text-right transition-all ${
                    t.isPopular
                      ? "bg-card border-primary/50 shadow-md ring-2 ring-primary/20"
                      : "bg-secondary/30 border-border/80"
                  }`}
                >
                  <div className="space-y-2">
                    {t.isPopular && (
                      <Badge className="bg-primary text-primary-foreground text-[10px] font-black">
                        الأكثر ملاءمة للشركات
                      </Badge>
                    )}
                    <h4 className="text-sm font-black text-foreground">{t.title}</h4>
                    <span className="text-[11px] text-primary font-bold block">{t.period}</span>
                    <p className="text-[11px] text-muted-foreground pb-2 border-b border-border/60">
                      {t.target}
                    </p>

                    <div className="space-y-1.5 pt-1 text-xs">
                      {t.features.map((f, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-muted-foreground">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="text-[11px] leading-tight">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    onClick={() => {
                      onClose();
                      if (onSelectRetainer) onSelectRetainer(t.title);
                    }}
                    className={`w-full text-xs font-black h-9 rounded-xl gap-1.5 cursor-pointer ${
                      t.isPopular
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground border border-border"
                    }`}
                  >
                    <span>طلب مناقشة العقد</span>
                    <ArrowLeft className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border/70">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>عقود مرنة مع إمكانية إنهاء أو ترقية الاشتراك بإشعار مسبق</span>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="text-xs font-bold h-10 px-4 rounded-xl cursor-pointer w-full sm:w-auto"
            >
              إغلاق
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

