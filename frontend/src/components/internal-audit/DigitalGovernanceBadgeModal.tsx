// src/components/internal-audit/DigitalGovernanceBadgeModal.tsx
// Digital Governance & Internal Audit Assurance Badge (شهادة الحوكمة والجاهزية الرقمية المشفرة)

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
  Award,
  ShieldCheck,
  QrCode,
  CheckCircle2,
  ExternalLink,
  Printer,
  Copy,
  Building2,
  CalendarCheck
} from "lucide-react";
import { toast } from "sonner";

interface DigitalGovernanceBadgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation?: () => void;
}

export default function DigitalGovernanceBadgeModal({
  isOpen,
  onClose,
  onBookConsultation
}: DigitalGovernanceBadgeModalProps) {
  const verifyCode = "KHT-CERT-2026-8842";
  const verifyUrl = `https://khuta.sa/verify/${verifyCode}`;

  const copyVerificationLink = () => {
    navigator.clipboard.writeText(verifyUrl);
    toast.success("تم نسخ رابط التحقق الرقمي المعتمد ✓");
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-border/80 bg-card shadow-2xl font-sans text-right"
        dir="rtl"
      >
        {/* Header */}
        <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-border/70 bg-gradient-to-r from-card via-card to-amber-500/10 text-right space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400/20 to-yellow-500/15 border border-amber-400/30 text-amber-500 flex items-center justify-center shadow-2xs shrink-0">
              <Award className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <DialogTitle className="text-lg sm:text-xl font-black text-foreground">
                  شهادة الحوكمة والجاهزية الرقابية الرقمية
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                  اعتماد رقمي مشفر يثبت التزام المنشأة بالمعايير الدولية للمراجعة الداخلية وضوابط هيئة السوق المالية
                </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Certificate Visual Box */}
          <div className="relative rounded-3xl border-2 border-amber-400/40 bg-gradient-to-b from-card via-card to-amber-500/[0.04] p-6 sm:p-8 text-center space-y-5 shadow-lg overflow-hidden">
            {/* Corner Decorative Seals */}
            <div className="absolute top-3 right-3 text-amber-500/20 pointer-events-none">
              <ShieldCheck className="w-16 h-16" />
            </div>

            <div className="space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-500 border border-amber-400/40 flex items-center justify-center mx-auto shadow-sm">
                <ShieldCheck className="w-8 h-8 text-amber-500" />
              </div>
              <Badge className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1">
                اعتماد الجاهزية والنضج المؤسسي المعتمد
              </Badge>
              <h3 className="text-xl sm:text-2xl font-black text-foreground pt-1">
                شهادة الجاهزية والحوكمة الرقابية المعتمدة
              </h3>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                تمنح هذه الشهادة الرقمية للمنشآت والشركات التي تستكمل تطبيق وتحديث لوائحها الرقابية ومصفوفات المخاطر وفق المعايير الدولية للمراجعة الداخلية وأطر الرقابة المعتمدة.
              </p>
            </div>

            {/* Verification Code & Standards */}
            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 max-w-md mx-auto space-y-2 text-xs text-right">
              <div className="flex justify-between items-center border-b border-border/60 pb-2">
                <span className="text-muted-foreground">كود التحقق الرقمي:</span>
                <span className="font-mono font-black text-primary">{verifyCode}</span>
              </div>
              <div className="flex justify-between items-center border-b border-border/60 pb-2">
                <span className="text-muted-foreground">معايير الاعتماد:</span>
                <span className="font-bold text-foreground">المعايير الدولية للمراجعة • الرقابة الداخلية • القطاع غير الربحي</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">صلاحية التحقق:</span>
                <span className="font-bold text-emerald-600">نشطة ومعتمدة رقمياً ✓</span>
              </div>
            </div>

            {/* QR Simulation Box */}
            <div className="flex flex-col items-center justify-center gap-2 pt-1">
              <div className="w-24 h-24 p-2 bg-white rounded-2xl border-2 border-border/80 shadow-xs flex items-center justify-center">
                <QrCode className="w-20 h-20 text-slate-950" />
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                امسح الرمز أو شارك الرابط مع المستثمرين والبنوك
              </span>
            </div>
          </div>

          {/* Value Prop: Why clients need this badge? */}
          <div className="space-y-2.5 text-xs sm:text-sm">
            <span className="font-black text-foreground block">
              أهمية الشهادة الرقمية لشركتكم أمام المستثمرين والجهات الرقابية:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-secondary/30 border border-border/70 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-foreground/90 font-medium">إثبات الامتثال أمام الجهات الرقابية والبنوك الممولة</span>
              </div>
              <div className="p-3 rounded-xl bg-secondary/30 border border-border/70 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-foreground/90 font-medium">رفع تقييم المنشأة في صفقات الاستحواذ والاندماج</span>
              </div>
              <div className="p-3 rounded-xl bg-secondary/30 border border-border/70 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-foreground/90 font-medium">طمأنة المانحين والواقفين للقطاع غير الربحي والأوقاف</span>
              </div>
              <div className="p-3 rounded-xl bg-secondary/30 border border-border/70 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-foreground/90 font-medium">تحصين مجلس الإدارة واللجان الرقابية من المسؤولية القانونية</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border/70">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={copyVerificationLink}
              className="text-xs font-bold gap-1.5 h-10 px-4 rounded-xl cursor-pointer w-full sm:w-auto"
            >
              <Copy className="w-4 h-4 text-primary" />
              <span>نسخ رابط التحقق</span>
            </Button>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClose}
                className="text-xs font-bold h-10 px-4 rounded-xl cursor-pointer"
              >
                إغلاق
              </Button>

              <Button
                type="button"
                onClick={() => {
                  onClose();
                  if (onBookConsultation) onBookConsultation();
                }}
                className="bg-primary text-primary-foreground font-black text-xs sm:text-sm h-10 px-5 rounded-xl gap-2 cursor-pointer shadow-xs hover:bg-primary/90"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>طلب تدقيق للحصول على الشهادة</span>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

