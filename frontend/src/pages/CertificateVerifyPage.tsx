// frontend/src/pages/CertificateVerifyPage.tsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  GraduationCap,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { generateCode128Svg } from "@/utils/certificateBarcode";
import {
  verifyCertificateByCode,
  type IssuedCertificateRecord,
} from "@/utils/certificateSecurity";

export default function CertificateVerifyPage() {
  const { serialCode: paramSerial } = useParams<{ serialCode?: string }>();
  const navigate = useNavigate();

  const [queryCode, setQueryCode] = useState<string>(paramSerial || "");
  const [loading, setLoading] = useState<boolean>(false);
  const [checkedSerial, setCheckedSerial] = useState<string>("");
  const [verifiedCert, setVerifiedCert] = useState<IssuedCertificateRecord | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runVerification = async (serial: string) => {
    const cleaned = serial.trim();
    if (!cleaned) return;
    setLoading(true);
    setErrorMessage(null);
    setVerifiedCert(null);
    setCheckedSerial(cleaned.toUpperCase());

    try {
      const res = await verifyCertificateByCode(cleaned);
      if (res.valid && res.certificate) {
        setVerifiedCert(res.certificate);
      } else {
        setErrorMessage(
          res.messageAr || "لم يتم العثور على شهادة مطابقة لهذا الرقم المرجعي."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "التحقق الرقمي من الشهادات | خُطى للاستشارات والتدريب";
  }, []);

  useEffect(() => {
    if (paramSerial) {
      setQueryCode(paramSerial);
      void runVerification(paramSerial);
    }
  }, [paramSerial]);

  const barcodeSvg = useMemo(() => {
    if (!verifiedCert) return "";
    return generateCode128Svg(verifiedCert.serialCode, {
      height: 44,
      fgColor: "#064e3b",
      bgColor: "#ffffff",
    });
  }, [verifiedCert]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = queryCode.trim().toUpperCase();
    if (!cleaned) return;
    navigate(`/verify/${encodeURIComponent(cleaned)}`, { replace: true });
    void runVerification(cleaned);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-emerald-50/70 via-background to-amber-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 px-4 py-8 sm:py-12 font-sans text-right"
      dir="rtl"
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white border border-amber-400/60 p-1.5 shadow-sm flex items-center justify-center shrink-0">
              <img
                src="/logo-pic-nobg.webp"
                alt="شعار خُطى للاستشارات والتدريب"
                className="w-full h-full object-contain" decoding="async" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-foreground">
                خُطى للاستشارات والتدريب
              </h1>
              <p className="text-xs text-muted-foreground font-semibold">
                بوابة التحقق الرقمي من صحة الشهادات المهنية المعتمدة
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/map?section=journey")}
            className="h-9 px-3.5 rounded-xl text-xs font-black gap-1.5 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لرحلة التعلم</span>
          </Button>
        </div>

        <Card className="p-5 sm:p-6 rounded-3xl border border-primary/25 shadow-sm space-y-4">
          <form onSubmit={handleSubmit} className="space-y-3">
            <label className="text-sm font-black text-foreground block">
              أدخل الرقم المرجعي للشهادة (Serial Code):
            </label>
            <div className="flex items-center gap-2">
              <Input
                value={queryCode}
                onChange={(e) => setQueryCode(e.target.value)}
                placeholder="مثال: KHT-IA-2026-482910"
                dir="ltr"
                className="h-11 text-sm font-mono bg-secondary/40 rounded-xl text-left flex-1"
              />
              <Button
                type="submit"
                disabled={loading || !queryCode.trim()}
                className="h-11 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-black gap-1.5 cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>{loading ? "جارٍ الفحص..." : "تحقق"}</span>
              </Button>
            </div>
          </form>

          {verifiedCert && (
            <div className="p-5 rounded-2xl border-2 border-success/50 bg-success/10 space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-success font-black text-base">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>شهادة صحيحة ومعتمدة وموثّقة</span>
                </div>
                <Badge className="bg-success text-success-foreground font-mono text-xs px-3 py-1">
                  {verifiedCert.serialCode}
                </Badge>
              </div>

              <div className="p-4 rounded-xl bg-card border border-border space-y-3">
                <div>
                  <span className="text-xs font-bold text-muted-foreground block">
                    صادرة باسم المتدرب
                  </span>
                  <p className="text-xl font-black text-emerald-900 dark:text-emerald-300">
                    {verifiedCert.traineeName}
                  </p>
                  {verifiedCert.traineeNameEn && (
                    <p className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400">
                      {verifiedCert.traineeNameEn}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {verifiedCert.traineeRole} • البريد المسجل:{" "}
                    <span className="font-mono" dir="ltr">
                      {verifiedCert.maskedEmail}
                    </span>
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  <div className="p-2 rounded-lg bg-secondary/40 border border-border">
                    <span className="text-[10px] text-muted-foreground block">النتيجة</span>
                    <span className="text-xs font-black text-success">
                      تم النجاح
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-secondary/40 border border-border">
                    <span className="text-[10px] text-muted-foreground block">مدة الرحلة</span>
                    <span className="text-xs font-black inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-primary" />
                      {verifiedCert.durationLabel}
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-secondary/40 border border-border">
                    <span className="text-[10px] text-muted-foreground block">
                      الساعات المعتمدة
                    </span>
                    <span className="text-xs font-black inline-flex items-center gap-1">
                      <GraduationCap className="w-3 h-3 text-primary" />
                      6 ساعات
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-secondary/40 border border-border">
                    <span className="text-[10px] text-muted-foreground block">
                      تاريخ الإصدار
                    </span>
                    <span className="text-xs font-mono font-black">
                      {verifiedCert.issuedAt}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white border border-border flex items-center justify-between flex-wrap gap-3">
                  <div className="flex-1 min-w-[180px]" dangerouslySetInnerHTML={{ __html: barcodeSvg }} />
                  <div className="text-left text-[11px] font-mono text-slate-700">
                    <div className="flex items-center gap-1 font-black text-emerald-900">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>HASH: {verifiedCert.verificationHash}</span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-800 font-bold mt-0.5">
                      <Award className="w-3.5 h-3.5" />
                      <span>خُطى للاستشارات والتدريب</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!loading && errorMessage && (
            <div className="p-4 rounded-2xl border border-destructive/40 bg-destructive/10 flex items-start gap-2.5 text-sm text-destructive font-bold">
              <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p>{errorMessage}</p>
                {checkedSerial && (
                  <p className="text-xs font-mono text-muted-foreground mt-1">
                    الرمز المفحوص: {checkedSerial}
                  </p>
                )}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
