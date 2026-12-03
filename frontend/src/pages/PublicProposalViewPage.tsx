// frontend/src/pages/PublicProposalViewPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  MessageSquare,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  fetchPublicProposal,
  respondPublicProposal,
  type PublicProposalView,
} from "@/lib/khutaCrmApi";

function formatCurrency(val: number, currency = "SAR"): string {
  const num = Number(val) || 0;
  const label = currency === "SAR" ? "ر.س" : currency === "USD" ? "$" : currency === "AED" ? "د.إ" : currency;
  return `${num.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${label}`;
}

export default function PublicProposalViewPage() {
  const { token = "" } = useParams<{ token: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [proposal, setProposal] = useState<PublicProposalView | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [clientName, setClientName] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "مراجعة واعتماد العرض الفني والمالي | خُطى للاستشارات والتدريب";
  }, []);

  useEffect(() => {
    if (!token) {
      setErrorMsg("رابط العرض غير صالح.");
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    void fetchPublicProposal(token).then((res) => {
      if (!active) return;
      if (res.ok && res.proposal) {
        setProposal(res.proposal);
        setClientName(res.proposal.clientContact || "");
        setErrorMsg(null);
      } else {
        setErrorMsg(res.messageAr || "لم يتم العثور على العرض المطلوب.");
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [token]);

  const handleRespond = async (decision: "accepted" | "revision_requested") => {
    if (!token || !proposal) return;
    setSubmitting(true);
    const res = await respondPublicProposal(token, {
      decision,
      clientName: clientName.trim() || proposal.clientContact,
      note: note.trim() || undefined,
    });
    setSubmitting(false);

    if (res.ok && res.proposal) {
      setProposal(res.proposal);
      toast.success(
        decision === "accepted"
          ? "تم تسجيل موافقتكم واعتماد العرض بنجاح ✓"
          : "تم إرسال ملاحظاتكم وطلب التعديل لفريق خُطى ✓"
      );
    } else {
      toast.error(res.messageAr || "تعذر تسجيل قراركم حالياً.");
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-sky-50/40 px-4 py-8 sm:py-12 font-sans text-right"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white border border-sky-200 p-1.5 shadow-xs flex items-center justify-center shrink-0">
              <img
                src="/logo-pic-nobg.webp"
                alt="شعار خُطى للاستشارات والتدريب"
                className="w-full h-full object-contain"
                decoding="async"
              />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900">
                خُطى للاستشارات والتدريب
              </div>
              <div className="text-xs font-semibold text-slate-500">
                بوابة مراجعة واعتماد العروض الفنية والمالية
              </div>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => navigate("/services")}
            className="h-9 px-3.5 rounded-xl text-xs font-black gap-1.5 border-slate-300 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للمنصة</span>
          </Button>
        </div>

        {loading && (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-xs">
            <Loader2 className="w-7 h-7 animate-spin text-sky-700 mx-auto" />
            <p className="text-sm font-bold text-slate-600">جارٍ تحميل بيانات العرض...</p>
          </div>
        )}

        {!loading && errorMsg && (
          <div className="bg-white rounded-3xl border border-rose-200 p-10 text-center space-y-3 shadow-xs">
            <XCircle className="w-9 h-9 text-rose-600 mx-auto" />
            <h1 className="text-xl font-black text-slate-900">تعذر عرض الوثيقة</h1>
            <p className="text-sm font-semibold text-slate-600">{errorMsg}</p>
          </div>
        )}

        {!loading && proposal && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-l from-[#0B2239] via-[#0C457D] to-[#0F766E] text-white p-6 sm:p-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge className="bg-white/15 text-white border border-white/30 font-mono text-xs px-3 py-1">
                  {proposal.proposalRef} • v{proposal.version}
                </Badge>
                <Badge
                  className={
                    proposal.status === "accepted"
                      ? "bg-emerald-500 text-white text-xs font-black px-3 py-1"
                      : "bg-amber-400 text-slate-950 text-xs font-black px-3 py-1"
                  }
                >
                  {proposal.status === "accepted"
                    ? "عرض معتمد"
                    : proposal.status === "rejected"
                    ? "مغلق"
                    : "بانتظار مراجعة واعتماد العميل"}
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black !text-white leading-snug">
                العرض الفني والمالي — {proposal.clientOrg}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-sky-100 font-semibold">
                <span className="inline-flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  المسؤول: {proposal.clientContact}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  تاريخ الإصدار: {proposal.issueDate}
                </span>
                {proposal.validUntil && (
                  <span>صالح حتى: {proposal.validUntil}</span>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Items table */}
              <div className="space-y-3">
                <h2 className="text-base font-black text-slate-900">
                  بنود الخدمات ونطاق العمل
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-right text-xs sm:text-sm">
                    <thead className="bg-slate-50 text-slate-700 font-black border-b border-slate-200">
                      <tr>
                        <th className="p-3">#</th>
                        <th className="p-3">الخدمة / النطاق</th>
                        <th className="p-3">المدة</th>
                        <th className="p-3 text-left">القيمة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {proposal.items.map((item, idx) => (
                        <tr key={item.id || idx}>
                          <td className="p-3 font-mono font-bold text-slate-500">{idx + 1}</td>
                          <td className="p-3 space-y-1">
                            <div className="font-black text-slate-900">{item.title}</div>
                            {item.scopeSummary && (
                              <div className="text-xs text-slate-600 font-medium">{item.scopeSummary}</div>
                            )}
                          </td>
                          <td className="p-3 text-slate-700 font-semibold whitespace-nowrap">
                            {item.duration || "-"}
                          </td>
                          <td className="p-3 font-mono font-black text-slate-900 text-left whitespace-nowrap">
                            {formatCurrency(item.unitPrice * item.quantity, proposal.currency)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Totals */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2 max-w-md mr-auto">
                <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                  <span>المجموع قبل الضريبة</span>
                  <span className="font-mono">{formatCurrency(proposal.subtotal, proposal.currency)}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                  <span>ضريبة القيمة المضافة ({proposal.vatRate}%)</span>
                  <span className="font-mono">{formatCurrency(proposal.vatAmount, proposal.currency)}</span>
                </div>
                <div className="pt-2 border-t border-slate-300 flex items-center justify-between text-base font-black text-[#0C457D]">
                  <span>الإجمالي النهائي</span>
                  <span className="font-mono">{formatCurrency(proposal.grandTotal, proposal.currency)}</span>
                </div>
              </div>

              {(proposal.paymentTerms || proposal.additionalNotes) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {proposal.paymentTerms && (
                    <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-1">
                      <div className="font-black text-slate-900">شروط الدفع والتعاقد</div>
                      <p className="text-slate-600 font-medium whitespace-pre-line">{proposal.paymentTerms}</p>
                    </div>
                  )}
                  {proposal.additionalNotes && (
                    <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-1">
                      <div className="font-black text-slate-900">ملاحظات إضافية</div>
                      <p className="text-slate-600 font-medium whitespace-pre-line">{proposal.additionalNotes}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Previous decision banner */}
              {proposal.clientResponse && (
                <div
                  className={
                    proposal.clientResponse.decision === "accepted"
                      ? "rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 text-emerald-950 space-y-1"
                      : "rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-amber-950 space-y-1"
                  }
                >
                  <div className="font-black text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>
                      {proposal.clientResponse.decision === "accepted"
                        ? "تم اعتماد هذا العرض إلكترونياً من قِبل العميل"
                        : "تم تسجيل طلب تعديل على هذا العرض"}
                    </span>
                  </div>
                  <p className="text-xs font-semibold">
                    بواسطة: {proposal.clientResponse.clientName} • بتاريخ: {proposal.clientResponse.respondedAt}
                  </p>
                  {proposal.clientResponse.note && (
                    <p className="text-xs font-medium">الملاحظة: {proposal.clientResponse.note}</p>
                  )}
                </div>
              )}

              {/* Client Approval Actions */}
              {proposal.status !== "accepted" && proposal.status !== "rejected" && (
                <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/50 p-5 space-y-4">
                  <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-sky-700" />
                    <span>قرار العميل الإلكتروني</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">اسم المعتمد / المسؤول</label>
                      <Input
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="الاسم الكامل للمسؤول"
                        className="h-10 text-xs font-bold bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">ملاحظة أو طلب تعديل (اختياري)</label>
                      <Input
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="مثال: موافق على البدء مطلع الشهر القادم..."
                        className="h-10 text-xs font-semibold bg-white"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      type="button"
                      disabled={submitting}
                      onClick={() => void handleRespond("accepted")}
                      className="h-11 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm gap-2 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>اعتماد العرض والموافقة على البدء</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={submitting}
                      onClick={() => void handleRespond("revision_requested")}
                      className="h-11 px-5 rounded-xl border-amber-400 bg-white text-amber-900 hover:bg-amber-50 font-black text-xs sm:text-sm gap-2 cursor-pointer"
                    >
                      <span>طلب تعديل على النطاق أو البنود</span>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
