import React, { useState } from "react";
import {
  ShieldAlert,
  Search,
  FileCheck,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Unlock,
  Award,
  Gavel,
  Copy,
  Layers,
  ChevronDown
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { STAGE_CASE_SIMULATION_PRESETS } from "@/data/caseStudySimData";

export interface FraudForensicsCaseLabProps {
  onSendFindingToFormatter?: (finding: {
    condition: string;
    criteria: string;
    cause: string;
    consequence: string;
    action: string;
  }) => void;
  initialPresetId?: string;
}

export default function FraudForensicsCaseLab({
  onSendFindingToFormatter,
  initialPresetId = "case-stage-8"
}: FraudForensicsCaseLabProps = {}) {
  const [activePresetKey, setActivePresetKey] = useState<string>(initialPresetId);
  const activePreset = STAGE_CASE_SIMULATION_PRESETS[activePresetKey] || STAGE_CASE_SIMULATION_PRESETS["case-stage-8"];

  const [selectedDocId, setSelectedDocId] = useState<string>("doc4");
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSolved, setIsSolved] = useState<boolean>(false);

  const DOCUMENTS = activePreset?.forensicCase?.documents || [
    {
      id: "doc1",
      title: "1. ملف تسجيل المورد والسجل التجاري",
      subtitle: "Vendor Master Data & CR",
      badge: "بيانات المورد",
      content: {
        entityName: "مؤسسة الأفق الذكي للاستشارات التقنية",
        crNumber: "1010892341 (تاريخ التأسيس: قبل 21 يوماً فقط)",
        address: "صندوق بريد 8821 الرياض • الهاتف: 0551234567",
        iban: "SA44 8000 0456 1234 5678 9001",
        bankName: "البنك الأهلي السعودي",
        activity: "خدمات حاسب واستشارات برمجية عامة"
      }
    },
    {
      id: "doc2",
      title: "2. أمر الشراء والفاتورة الضريبية",
      subtitle: "Purchase Order #PO-9921 & Invoice",
      badge: "المطابقة المالية",
      content: {
        poAmount: "345,000 ريال سعودي",
        invoiceNumber: "INV-0001 (أول فاتورة تصدرها المؤسسة)",
        serviceDesc: "استشارات دعم وتحليل فني لمنظومة البيانات المؤسسية",
        deliverables: "لا توجد أي مخرجات أو كراسة مواصفات فنية مرفقة",
        approval: "معتمد من أخصائي المشتريات (م. خ) منفرداً كأمر طارئ"
      }
    },
    {
      id: "doc3",
      title: "3. محضر استلام وإنجاز الخدمة",
      subtitle: "Service Completion & Acceptance",
      badge: "محضر الإنجاز",
      content: {
        signatory: "موقع فقط من مسؤول المشتريات (م. خ)",
        itDepartmentSignature: "غير موقع (إدارة IT أكدت عدم علمها بوجود الاستشاري)",
        period: "تم إثبات إنجاز الخدمة خلال 48 ساعة من تاريخ أمر الشراء",
        grnStatus: "تم إنشاء سند استلام إلكتروني في ERP بدون تقرير فني"
      }
    },
    {
      id: "doc4",
      title: "4. ملف الموظف وسجل مسير الرواتب",
      subtitle: "HR Master Data & Payroll Record",
      badge: "بيانات موظف المشتريات",
      content: {
        employeeName: "محمد خ. (أخصائي مشتريات أول)",
        jobTitle: "إدارة المشتريات والتعاقدات (خدمة 4 سنوات)",
        salaryIban: "SA44 8000 0456 1234 5678 9001 (مطابق لآيبان المورد!)",
        phone: "0551234567 (نفس رقم الهاتف المسجل بسجل المورد!)",
        status: "على رأس العمل ويملك صلاحية إدخال الموردين في ERP"
      }
    }
  ];

  const currentDoc = DOCUMENTS.find(d => d.id === selectedDocId) || DOCUMENTS[0];

  const handleTestSelection = (index: number) => {
    setSelectedAnswer(index);
    if (index === 2) {
      setIsSolved(true);
      toast.success("أحسنت! هذا هو الدليل الجنائي القاطع (The Smoking Gun) بموجب معايير التحقيق الدولية ACFE!");
    } else {
      setIsSolved(false);
      toast.error("هذا مؤشر خطر (Red Flag) قوي لكنه ليس الدليل الجنائي القاطع الذي يثبت الصلة المباشرة دون شك.");
    }
  };

  const handleCopyReferral = () => {
    const text = `مذكرة إحالة للتحقيق الجنائي والنيابة العامة\n` +
      `الموضوع: قضية احتيال مالي وتمرير فواتير وهمية (Shell Company Scheme)\n` +
      `- المتهم: أخصائي المشتريات (م. خ)\n` +
      `- المورد الوهمي: مؤسسة الأفق الذكي للاستشارات التقنية\n` +
      `- المبلغ المختلس: 345,000 ريال سعودي\n` +
      `- الدليل القاطع: تطابق الحساب البنكي (IBAN) ورقم الهاتف بين الموظف والمورد الوهمي في النظام.\n` +
      `- السند النظامي: المادة 4 من نظام مكافحة التزوير ومكافحة الاحتيال المالي وخيانة الأمانة.`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ مذكرة الإحالة الجنائية إلى الحافظة!");
  };

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-xs font-bold gap-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                Fraud Forensics Lab
              </Badge>
              <CardTitle className="text-base font-black text-foreground">
                مختبر التحقيق في قضايا الاحتيال الميداني وفحص الأدلة الجنائية
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-muted-foreground">
              محاكاة واقعية لفحص المستندات وسجلات التدقيق لاستخراج الدليل الجنائي القاطع (The Smoking Gun) بموجب معايير جمعية فاحصي الاحتيال المعتمدين (ACFE)
            </CardDescription>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 bg-secondary/80 border border-border px-3 py-1 rounded-xl">
              <Layers className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-bold text-muted-foreground">تحميل قضية من المراحل:</span>
              <select
                aria-label="تحميل قضية من المراحل"
                value={activePresetKey}
                onChange={(e) => {
                  const key = e.target.value;
                  setActivePresetKey(key);
                  const p = STAGE_CASE_SIMULATION_PRESETS[key];
                  if (p?.forensicCase?.documents?.length) {
                    setSelectedDocId(p.forensicCase.documents[0].id);
                  }
                  setSelectedAnswer(null);
                  setIsSolved(false);
                  toast.success(`تم تحميل ملف القضية الجنائية بنجاح: ${p?.caseTitle || key}`);
                }}
                className="bg-card text-foreground font-bold text-xs border border-border rounded-lg px-2 py-1 outline-hidden"
              >
                <option value="case-stage-8">المرحلة 8: احتيال الموردين الوهميين (12.4 مليون ريال)</option>
              </select>
            </div>

            <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-xs font-bold self-start sm:self-auto font-mono">
              قضية رقم: FRD-CASE-S8-01
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-6">
        {/* Case Background Banner */}
        <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20 text-xs space-y-2 leading-relaxed">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="font-bold text-destructive flex items-center gap-1.5 text-sm">
              <Gavel className="w-4 h-4" />
              ملخص القضية الجنائية: {activePreset?.forensicCase?.title || "شبهة شركة وهمية واختلاس مالي"}
            </span>
            <div className="flex items-center gap-1.5">
              <Badge variant="outline" className="text-[10px] bg-card border-border font-mono font-bold text-primary">
                مرتبط بـ: {activePreset?.stageBadge || "المرحلة 8"}
              </Badge>
              <span className="text-[11px] text-muted-foreground font-mono">بلاغ خط النزاهة #WB-771</span>
            </div>
          </div>
          <p className="text-foreground/90">
            {activePreset?.scenarioSummary ||
              "ورد بلاغ سري يفيد بوجود مبالغ تصرف لشركة استشارات تقنية غير موجودة على أرض الواقع. قام فريق التدقيق بجمع أربعة مستندات وثائقية من أنظمة الشركة (ERP / HR / Finance). مهمتك الآن هي فحص الأدلة وتحديد الدليل الجنائي القاطع الذي يدين المتهم نظاماً."}
          </p>
          <div className="flex items-center gap-2 pt-1 border-t border-destructive/20 text-[11px]">
            <span className="font-bold text-destructive">الأثر المالي الإجمالي:</span>
            <span className="font-mono font-bold text-foreground">{activePreset?.financialImpact || "12,400,000 ريال"}</span>
            <span className="text-muted-foreground">• القطاع: {activePreset?.forensicCase?.sector || "التصنيع والتوزيع"}</span>
          </div>
        </div>

        {/* 4 Interactive Evidence Tabs */}
        <div className="space-y-3">
          <span className="text-xs font-black text-foreground block flex items-center gap-1.5">
            <Search className="w-4 h-4 text-primary" />
            الأدلة والمستندات المضبوطة (اضغط على المستند لفحصه):
          </span>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {DOCUMENTS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDocId(doc.id)}
                className={cn(
                  "p-3 rounded-xl border text-right transition-all cursor-pointer flex flex-col justify-between",
                  selectedDocId === doc.id
                    ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/20"
                    : "bg-secondary/40 border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <div>
                  <span className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded font-mono font-bold block mb-1 w-fit",
                    selectedDocId === doc.id ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}>
                    {doc.badge}
                  </span>
                  <h5 className="text-xs font-bold line-clamp-1">{doc.title}</h5>
                </div>
                <span className={cn(
                  "text-[10px] block mt-2",
                  selectedDocId === doc.id ? "text-primary-foreground/80" : "text-muted-foreground"
                )}>
                  {doc.subtitle}
                </span>
              </button>
            ))}
          </div>

          {/* Active Document View Screen */}
          <div className="p-4 rounded-xl bg-card border border-border shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                معاينة الوثيقة المضبوطة: {currentDoc.title}
              </span>
              <span className="text-[11px] text-muted-foreground font-mono">{currentDoc.subtitle}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {Object.entries(currentDoc.content).map(([key, val], idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-secondary/30 border border-border/50">
                  <span className="text-[10px] text-muted-foreground block font-bold capitalize">
                    {key.replace(/([A-Z])/g, " $1")}:
                  </span>
                  <span className={cn(
                    "font-bold block mt-0.5",
                    val.includes("مطابق") || val.includes("نفس") ? "text-destructive font-black underline" : "text-foreground"
                  )}>
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Forensic Challenge: Identify Smoking Gun */}
        <div className="p-5 rounded-2xl bg-secondary/30 border border-border space-y-4">
          <div className="space-y-1">
            <h4 className="text-sm font-black text-foreground flex items-center gap-2">
              <Award className="w-4 h-4 text-warning" />
              تحدي التحقيق الجنائي: حدد الدليل القاطع (The Smoking Gun) للإدانة النظامية:
            </h4>
            <p className="text-xs text-muted-foreground">
              بموجب معايير ACFE وقواعد الإثبات القضائي، أي من الوقائع التالية تمثل الدليل الدامغ الذي يثبت الجريمة بما لا يدع مجالاً للشك؟
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {[
              "1. تاريخ تأسيس مؤسسة المورد حديث قبل 21 يوماً من أول أمر شراء.",
              "2. صدور الفاتورة برقم #0001 وعدم وجود كراسة مواصفات فنية للخدمة.",
              "3. تطابق رقم الحساب البنكي (IBAN) ورقم الهاتف للمورد الوهمي مع الحساب والبيانات الشخصية لموظف المشتريات بسجل الرواتب.",
              "4. عدم توقيع واستلام إدارة تقنية المعلومات المعنية بالخدمة لمحضر الإنجاز."
            ].map((option, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleTestSelection(idx)}
                className={cn(
                  "p-3 rounded-xl border text-right text-xs font-bold transition-all cursor-pointer flex items-center justify-between",
                  selectedAnswer === idx
                    ? idx === 2
                      ? "bg-success text-success-foreground border-success shadow-xs font-black"
                      : "bg-destructive text-destructive-foreground border-destructive shadow-xs font-black"
                    : "bg-card border-border text-foreground hover:bg-secondary/60 hover:border-primary/40"
                )}
              >
                <span>{option}</span>
                {selectedAnswer === idx && (
                  idx === 2 ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* Forensic Result & Official Referral Memo */}
          {isSolved && (
            <div className="p-4 rounded-xl bg-card border-2 border-success/40 shadow-xs space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="text-xs font-black text-success flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  تم حل القضية الجنائية وتوليد مذكرة الإحالة الرسمية بنجاح!
                </span>
                <div className="flex items-center gap-2">
                  {onSendFindingToFormatter && (
                    <Button
                      size="sm"
                      onClick={() => {
                        onSendFindingToFormatter({
                          condition: "تطابق الحساب البنكي (IBAN) ورقم الهاتف لمؤسسة الأفق الذكية مع الحساب الشخصي لأخصائي المشتريات ومسير الرواتب بصرف 340,000 ريال.",
                          criteria: "المادة 18 من لائحة مكافحة الاحتيال وتضارب المصالح ومعايير الحوكمة GIAS 2024.",
                          cause: "ضعف التحقق من المستفيد الحقيقي (UBO) وغياب الفحص الآلي للتطابق في نظام ERP وسوء استغلال الصلاحيات.",
                          consequence: "اختلاس وسرقة أموال الشركة بقيمة 340,000 ريال وتزوير محاضر استلام وخدمات تقنية وهمية.",
                          action: "إحالة الموظف للشؤون القانونية والجهات القضائية، واسترداد الأموال، وتفعيل خاصية التدقيق الآلي للآيبانات فوراً."
                        });
                        toast.success("تم إرسال قضية الاحتيال إلى صائغ الملاحظات (5 C's)");
                      }}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 rounded-lg cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>صياغة ملاحظة 5 C's</span>
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopyReferral}
                    className="text-xs font-bold gap-1.5 rounded-lg border-border"
                  >
                    <Copy className="w-3.5 h-3.5 text-primary" />
                    <span>نسخ مذكرة الإحالة</span>
                  </Button>
                </div>
              </div>

              <p className="text-xs text-foreground leading-relaxed">
                <strong>التحليل الجنائي المهني:</strong> تطابق رقم الحساب البنكي (IBAN) للمورد المسجل بالنظام مع الحساب البنكي لتحويل راتب الموظف في مسير HR يمثل دليلاً تقنياً ومصرفياً لا يقبل الإنكار (Conclusive Forensic Evidence) يثبت أن موظف المشتريات هو المستفيد الحقيقي الوحيد، وهو ما يدين المتهم بجرائم الاحتيال المالي، غسل الأموال، وتضارب المصالح الجسيم.
              </p>

              <div className="p-3 rounded-lg bg-secondary/60 border border-border text-[11px] space-y-1">
                <span className="font-bold text-foreground block">الضوابط المانعة الإلزامية لمنع تكرار المخطط:</span>
                <ul className="list-disc list-inside text-muted-foreground space-y-0.5">
                  <li>تفعيل فحص التطابق الآلي في نظام ERP بين آيبان الموردين الجدد وآيبانات موظفي المنشأة.</li>
                  <li>حظر اعتماد أي مورد جديد دون زيارة ميدانية وفحص المستفيد الحقيقي (UBO) المستقل.</li>
                  <li>فصل صلاحية إدخال بيانات المورد عن صلاحية إصدار واعتماد أوامر الشراء.</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
