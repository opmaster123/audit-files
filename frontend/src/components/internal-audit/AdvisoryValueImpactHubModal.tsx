// src/components/internal-audit/AdvisoryValueImpactHubModal.tsx
// مختبر قياس الأثر والقيمة المضافة • حاسبة نزيف التكاليف، مصفوفة التحول، عينات المخرجات التنفيذية، والمسار السريع

import React, { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  Briefcase,
  Building2,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  Copy,
  DollarSign,
  FileCheck2,
  FileText,
  Layers,
  Lock,
  MessageCircle,
  Printer,
  Scale,
  ShieldCheck,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AdvisoryValueImpactHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation?: (topic?: string) => void;
  defaultTab?: "calculator" | "beforeAfter" | "deliverablePreview" | "vipFastTrack";
}

type SectorKey = "retail" | "contracting" | "services" | "family";
type DeliverableKey = "doa" | "risk" | "sop" | "charter";

interface LeakagePillarConfig {
  title: string;
  share: number;
  barClass: string;
  textClass: string;
  description: string;
}

interface SectorCalcProfile {
  label: string;
  leakageRate: number;
  recoveryRate: number;
  pillars: LeakagePillarConfig[];
}

const SECTOR_CALCULATOR_CONFIG: Record<SectorKey, SectorCalcProfile> = {
  retail: {
    label: "تجارة تجزئة ومطاعم وضيافة (نقاط بيع ومخازن)",
    leakageRate: 0.065,
    recoveryRate: 0.72,
    pillars: [
      {
        title: "فاقد المشتريات والتعاقدات",
        share: 0.30,
        barClass: "bg-rose-500",
        textClass: "text-rose-600",
        description:
          "تكرار الفواتير، الشراء دون مقارنة عروض أسعار، وغياب المطابقة الثلاثية (PO - Delivery - Invoice).",
      },
      {
        title: "عجز الكاش ونقاط البيع",
        share: 0.25,
        barClass: "bg-amber-500",
        textClass: "text-amber-600",
        description:
          "فروقات صناديق النقدية اليومية، تأخر مطابقة تطبيقات التوصيل، وتسرب المقبوضات والمرتجعات.",
      },
      {
        title: "ركود وتلف المخزون",
        share: 0.25,
        barClass: "bg-sky-500",
        textClass: "text-sky-600",
        description:
          "تراكم أصناف راكدة أو منتهية الصلاحية، غياب حدود إعادة الطلب، وتجاوز نسب الهدر المعياري.",
      },
      {
        title: "مخاطر الغرامات النظامية",
        share: 0.20,
        barClass: "bg-purple-500",
        textClass: "text-purple-600",
        description:
          "غرامات الفوترة الإلكترونية والزكاة والضريبة، مخالفات التراخيص البلدية، والتزامات العقود.",
      },
    ],
  },
  contracting: {
    label: "مقاولات ومشروعات وتوريدات كبرى",
    leakageRate: 0.080,
    recoveryRate: 0.72,
    pillars: [
      {
        title: "أوامر التغيير ومستخلصات الباطن",
        share: 0.35,
        barClass: "bg-rose-500",
        textClass: "text-rose-600",
        description:
          "فوترة زائدة من مقاولي الباطن، أوامر تغيير غير مبررة فنياً، وعدم مطابقة الإنجاز الميداني.",
      },
      {
        title: "هدر مواد الموقع والمعدات",
        share: 0.25,
        barClass: "bg-amber-500",
        textClass: "text-amber-600",
        description:
          "فقدان مواد البناء والوقود في المواقع، ضعف رقابة العهد والمعدات الثقيلة، وصرف غير مطابق.",
      },
      {
        title: "تضخم أسعار التوريدات",
        share: 0.20,
        barClass: "bg-sky-500",
        textClass: "text-sky-600",
        description:
          "الشراء الطارئ المتكرر بأسعار مرتفعة، تجزئة أوامر الشراء، وغياب قوائم الموردين المعتمدين.",
      },
      {
        title: "غرامات التأخير والضمانات",
        share: 0.20,
        barClass: "bg-purple-500",
        textClass: "text-purple-600",
        description:
          "عقوبات تأخير تسليم المشاريع، تعثر تحصيل المستخلصات، ومخاطر تسييل خطابات الضمان.",
      },
    ],
  },
  services: {
    label: "شركات خدمية وتشغيلية وتقنية",
    leakageRate: 0.050,
    recoveryRate: 0.72,
    pillars: [
      {
        title: "ساعات العمل غير المفوترة",
        share: 0.30,
        barClass: "bg-rose-500",
        textClass: "text-rose-600",
        description:
          "نطاقات عمل إضافية تُنفَّذ للعملاء مجاناً دون ملاحق عقود، وهدر الطاقة الإنتاجية للفرق.",
      },
      {
        title: "تآكل الذمم وتأخر التحصيل",
        share: 0.25,
        barClass: "bg-amber-500",
        textClass: "text-amber-600",
        description:
          "تراكم فواتير متأخرة، غياب متابعة تجديد عقود الصيانة السنوية، وضعف سقوف الائتمان.",
      },
      {
        title: "هدر الاشتراكات والتشغيل",
        share: 0.25,
        barClass: "bg-sky-500",
        textClass: "text-sky-600",
        description:
          "تراخيص برمجية وسحابية غير مستخدمة، مصروفات متعاقدين متكررة، وغياب مراجعة الموردين.",
      },
      {
        title: "غرامات الامتثال وحماية البيانات",
        share: 0.20,
        barClass: "bg-purple-500",
        textClass: "text-purple-600",
        description:
          "مخاطر تسرب البيانات، غرامات الزكاة والضريبة ونظام العمل، والالتزام باتفاقيات مستوى الخدمة SLA.",
      },
    ],
  },
  family: {
    label: "مجموعات وشركات عائلية قابضة",
    leakageRate: 0.075,
    recoveryRate: 0.72,
    pillars: [
      {
        title: "تعاملات الأطراف ذات العلاقة",
        share: 0.30,
        barClass: "bg-rose-500",
        textClass: "text-rose-600",
        description:
          "تضارب المصالح في الترسية والتعاقدات، وتسعير المعاملات البينية دون معايير عادلة ومعلنة.",
      },
      {
        title: "تداخل الصلاحيات وغياب DOA",
        share: 0.25,
        barClass: "bg-amber-500",
        textClass: "text-amber-600",
        description:
          "سحوبات والتزامات مالية مباشرة دون فصل مهام، وازدواجية الاعتمادات بين الشركات التابعة.",
      },
      {
        title: "قرارات توسع غير مقيّمة المخاطر",
        share: 0.25,
        barClass: "bg-sky-500",
        textClass: "text-sky-600",
        description:
          "دخول أنشطة أو استثمارات بدون دراسة جدوى ومؤشرات إنذار مبكر، وضعف الرقابة المركزية.",
      },
      {
        title: "مخاطر الحوكمة ونظام الشركات",
        share: 0.20,
        barClass: "bg-purple-500",
        textClass: "text-purple-600",
        description:
          "مساءلة مجلس الإدارة وفق نظام الشركات 1444هـ، مخاطر التعاقب بين الأجيال، وغرامات الامتثال.",
      },
    ],
  },
};

const DELIVERABLE_PLAIN_TEXT: Record<DeliverableKey, { title: string; ref: string; text: string }> = {
  doa: {
    title: "مصفوفة تفويض الصلاحيات المالية والإدارية (DOA Matrix)",
    ref: "KHUTA-GOV-DOA-2026",
    text: `مصفوفة تفويض الصلاحيات المالية والإدارية (DOA) — KHUTA-GOV-DOA-2026
1. أوامر الشراء والتعميد:
   - المدير المباشر: حتى 25,000 ريال
   - الرئيس التنفيذي: حتى 250,000 ريال
   - مجلس الإدارة: ما زاد عن ذلك
   - الضابط الرقابي: مطابقة 3 عروض أسعار رسمية.
2. توقيع الشيكات والتحويلات:
   - المدير المباشر: غير مفوض مطلقاً
   - الرئيس التنفيذي: توقيع (أ) مشترك حتى 500,000 ريال
   - مجلس الإدارة: تفويض مصرفي بقرار مجلس
   - الضابط الرقابي: توقيع مشترك مزدوج إلزامي.
3. تعيين الوظائف القيادية:
   - المدير المباشر: توصية ومقابلة فقط
   - الرئيس التنفيذي: اعتماد كادر الإدارات
   - مجلس الإدارة: اعتماد الإدارة العليا ورئيس المراجعة الداخلية
   - الضابط الرقابي: فحص تضارب المصالح المسبق.
4. شطب الديون المعدومة:
   - الرئيس التنفيذي: توصية للمجلس مع تقرير موثق
   - مجلس الإدارة: صلاحية حصرية
   - الضابط الرقابي: استنفاد الإجراءات القانونية والائتمانية.`,
  },
  risk: {
    title: "سجل المخاطر المؤسسية الشامل (ERM Risk Register)",
    ref: "ISO 31000 & COSO ERM 2017",
    text: `سجل المخاطر المؤسسية الشامل (ERM Risk Register) — ISO 31000 & COSO ERM 2017
1. تسرب السيولة النقدية ونقاط البيع | المتأصل: عالي جداً (16) | الضابط: فصل مهام التحصيل والإيداع ومطابقة آلية | المسؤول: CFO | المتبقي: منخفض (4).
2. تعطل وتأخر سلاسل الإمداد | المتأصل: متوسط (9) | الضابط: تعدد الموردين المعتمدين وعقود SLA صارمة | المسؤول: مدير المشتريات | المتبقي: منخفض (3).
3. مخالفة نظام الشركات وغرامات الزكاة | المتأصل: عالي (12) | الضابط: فحص دوري للامتثال وإيداع القوائم المعتمدة | المسؤول: مسؤول الالتزام | المتبقي: مسيطر عليه (2).`,
  },
  sop: {
    title: "دليل إجراءات العمل القياسية (SOP - المبيعات والتحصيل)",
    ref: "SOP-SALES-004",
    text: `دليل إجراءات العمل القياسية (SOP - دورة المبيعات والتحصيل) — SOP-SALES-004
- خطوة 1: استلام وتدقيق أمر البيع — فحص حد الائتمان وسجل سداد العميل قبل التعميد ومنع البيع الآجل لأي عميل متأخر > 30 يوماً.
- خطوة 2: الصرف المخزني وإشعار الاستلام — حجز البضاعة برقم تسلسلي، وطباعة إذن صرف موقع من أمين المستودع وسند استلام العميل.
- خطوة 3: إصدار الفاتورة الضريبية ZATCA — ربط مباشر مع منصة فاتورة وتوليد رمز QR المشفر وإرسالها إلكترونياً فوراً.
- خطوة 4: المتابعة والتحصيل البنكي — إشعار آلي قبل الاستحقاق بـ 5 أيام ومطابقة التحويل البنكي وإقفال الذمة آلياً.`,
  },
  charter: {
    title: "ميثاق لجنة المراجعة الداخلية (Audit Committee Charter)",
    ref: "IIA GIAS 2024 & COSO",
    text: `ميثاق لجنة المراجعة الداخلية — وفق IIA GIAS 2024 ولوائح الحوكمة
- المادة 1 (التبعية والاستقلالية): تتبع إدارة المراجعة الداخلية وظيفياً للجنة المراجعة مباشرة، وإدارياً للرئيس التنفيذي، مع حق الوصول غير المقيد لكافة السجلات والأصول والأنظمة والكوادر.
- المادة 2 (الخطة المبنية على المخاطر): يقدم رئيس المراجعة الداخلية خطة سنوية مرنة مبنية على تقييم المخاطر وتعتمدها اللجنة مع تقارير دورية ربع سنوية.
- المادة 3 (السرية وحماية الإبلاغ): تلتزم اللجنة بحماية سرية التحقيقات وتوفير قناة مستقلة ومحمية للإبلاغ عن المخالفات (Whistleblowing).`,
  },
};

function escapeHtml(text: string): string {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function printImpactSheetHtml(title: string, badge: string, bodyHtml: string): void {
  if (typeof document === "undefined") return;
  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", Tahoma, Arial, sans-serif; color: #0f172a; background: #fff; margin: 0; padding: 0; direction: rtl; text-align: right; line-height: 1.7; font-size: 12.5px; }
    .hdr { background: #064e3b; color: #fff; padding: 16px 20px; border-radius: 12px; margin-bottom: 14px; }
    .badge { display: inline-block; background: rgba(255,255,255,0.16); color: #fef3c7; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; margin-bottom: 6px; }
    .title { font-size: 19px; font-weight: 900; margin: 0 0 4px 0; }
    .sub { font-size: 11px; color: #ecfdf5; margin: 0; }
    .card { border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px 14px; margin-bottom: 10px; background: #f8fafc; break-inside: avoid; }
    .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 12px; }
    .kpi { border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px; text-align: center; background: #ffffff; }
    .kpi-val { font-size: 18px; font-weight: 900; color: #065f46; font-family: monospace; margin: 4px 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 11.5px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: right; }
    th { background: #ecfdf5; color: #064e3b; font-weight: 800; }
    p { margin: 4px 0; }
  </style>
</head>
<body>
  <div class="hdr">
    <div class="badge">${escapeHtml(badge)}</div>
    <h1 class="title">${escapeHtml(title)}</h1>
    <p class="sub">منصة خُطى للمراجعة الداخلية والحوكمة • ${new Date().toISOString().slice(0, 10)}</p>
  </div>
  ${bodyHtml}
</body>
</html>`;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "-9999px";
  iframe.style.bottom = "-9999px";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const cleanup = () => {
    if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
  };
  const doc = iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) {
    cleanup();
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  const win = iframe.contentWindow;
  win.onafterprint = cleanup;
  setTimeout(() => {
    try {
      win.focus();
      win.print();
    } finally {
      setTimeout(cleanup, 60000);
    }
  }, 150);
}

export default function AdvisoryValueImpactHubModal({
  isOpen,
  onClose,
  onBookConsultation,
  defaultTab = "calculator",
}: AdvisoryValueImpactHubModalProps) {
  const [activeTab, setActiveTab] = useState<
    "calculator" | "beforeAfter" | "deliverablePreview" | "vipFastTrack"
  >(defaultTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(defaultTab);
    }
  }, [defaultTab, isOpen]);

  // 1. Calculator State
  const [annualRevenue, setAnnualRevenue] = useState<number>(10000000);
  const [sectorType, setSectorType] = useState<SectorKey>("retail");

  const activeSectorProfile = SECTOR_CALCULATOR_CONFIG[sectorType];

  const calculation = useMemo(() => {
    const { leakageRate, recoveryRate, pillars } = activeSectorProfile;
    const safeRevenue = Math.max(500000, annualRevenue);
    const estimatedLeakage = Math.round(safeRevenue * leakageRate);
    const recoveredAmount = Math.round(estimatedLeakage * recoveryRate);
    const typicalConsultingCost = Math.round(safeRevenue * 0.005) + 30000;
    const netRoiMultiplier = Math.max(
      3.2,
      Number((recoveredAmount / typicalConsultingCost).toFixed(1))
    );

    const breakdown = pillars.map((p) => ({
      ...p,
      percentLabel: Math.round(p.share * 100),
      amount: Math.round(estimatedLeakage * p.share),
    }));

    return {
      estimatedLeakage,
      recoveredAmount,
      typicalConsultingCost,
      netRoiMultiplier,
      breakdown,
    };
  }, [annualRevenue, activeSectorProfile]);

  // 2. Before / After Tab State
  const [beforeAfterTrack, setBeforeAfterTrack] = useState<"sme" | "governance" | "audit">("sme");

  // 3. Deliverable Preview Tab State
  const [selectedDeliverable, setSelectedDeliverable] = useState<DeliverableKey>("doa");

  const currentTabTheme = useMemo(() => {
    switch (activeTab) {
      case "calculator":
        return {
          dialogBorder: "border-amber-400/90 shadow-amber-500/10",
          headerBadge:
            "bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-slate-950 border-amber-300",
          headerIcon: "text-amber-500",
          badgeLabel: "1. حاسبة نزيف التكاليف والـ ROI • كشف الهدر والفرص",
        };
      case "beforeAfter":
        return {
          dialogBorder: "border-emerald-400/90 shadow-emerald-500/10",
          headerBadge:
            "bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 text-white border-emerald-300",
          headerIcon: "text-emerald-600",
          badgeLabel: "2. مصفوفة التحول المؤسسي • مقارنة قبل وبعد التدخل",
        };
      case "deliverablePreview":
        return {
          dialogBorder: "border-blue-500/90 shadow-blue-500/10",
          headerBadge:
            "bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 text-white border-sky-300",
          headerIcon: "text-blue-600",
          badgeLabel: "3. عينات المخرجات التنفيذية • معاينة ونسخ وطباعة PDF",
        };
      case "vipFastTrack":
        return {
          dialogBorder: "border-purple-500/90 shadow-purple-500/10",
          headerBadge:
            "bg-gradient-to-r from-purple-700 via-indigo-900 to-slate-950 text-white border-purple-300",
          headerIcon: "text-purple-600",
          badgeLabel: "4. المسار السريع VIP • جلسة تشخيص مجانية 30 دقيقة",
        };
    }
  }, [activeTab]);

  const handleBook = (customTopic?: string) => {
    if (onBookConsultation) {
      onBookConsultation(customTopic || "طلب جلسة استكشافية لتحديد أولويات الأثر والعائد");
    }
    onClose();
  };

  const handlePrintCalculatorReport = () => {
    printImpactSheetHtml(
      `تقرير قياس الأثر المالي والوفر المتوقع — ${activeSectorProfile.label}`,
      "تقرير مختبر قياس الأثر والقيمة المضافة",
      `
        <div class="card">
          <p><strong>القطاع المختار:</strong> ${escapeHtml(activeSectorProfile.label)}</p>
          <p><strong>حجم الإيرادات السنوية المدخلة:</strong> ${annualRevenue.toLocaleString()} ريال سعودي</p>
          <p><strong>تكلفة التأسيس / التدخل التقديرية المرجعية:</strong> ${calculation.typicalConsultingCost.toLocaleString()} ريال سعودي</p>
        </div>
        <div class="grid-3">
          <div class="kpi">
            <div>الفاقد السنوي التقديري</div>
            <div class="kpi-val" style="color:#be123c;">${calculation.estimatedLeakage.toLocaleString()} ر.س</div>
          </div>
          <div class="kpi">
            <div>الوفر القابل للاسترداد (72%)</div>
            <div class="kpi-val">${calculation.recoveredAmount.toLocaleString()} ر.س</div>
          </div>
          <div class="kpi">
            <div>مضاعف العائد المتوقع</div>
            <div class="kpi-val" style="color:#b45309;">${calculation.netRoiMultiplier}x</div>
          </div>
        </div>
        <div class="card">
          <strong>توزيع الفاقد حسب مسارات القطاع:</strong>
          <table>
            <thead>
              <tr><th>مسار الهدر والخطر</th><th>النسبة</th><th>القيمة السنوية المقدرة</th><th>وصف المخاطر</th></tr>
            </thead>
            <tbody>
              ${calculation.breakdown
                .map(
                  (item) => `
                  <tr>
                    <td><strong>${escapeHtml(item.title)}</strong></td>
                    <td>${item.percentLabel}%</td>
                    <td>${item.amount.toLocaleString()} ر.س</td>
                    <td>${escapeHtml(item.description)}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `
    );
    toast.success("تم تجهيز تقرير قياس الأثر للطباعة أو الحفظ بصيغة PDF ✓");
  };

  const handleCopyDeliverable = async () => {
    const doc = DELIVERABLE_PLAIN_TEXT[selectedDeliverable];
    try {
      await navigator.clipboard.writeText(doc.text);
      toast.success(`تم نسخ نموذج «${doc.title}» إلى الحافظة ✓`);
    } catch {
      toast.error("تعذر النسخ التلقائي");
    }
  };

  const handlePrintDeliverable = () => {
    const doc = DELIVERABLE_PLAIN_TEXT[selectedDeliverable];
    printImpactSheetHtml(
      doc.title,
      `مخرج استشاري معتمد • ${doc.ref}`,
      `<div class="card" style="white-space: pre-wrap;">${escapeHtml(doc.text)}</div>`
    );
    toast.success(`تم تجهيز «${doc.title}» للطباعة PDF ✓`);
  };

  const whatsappDirectUrl = useMemo(() => {
    const msg = `السلام عليكم، اطلعت على مختبر قياس الأثر في منصة خُطى (القطاع: ${activeSectorProfile.label}، الإيرادات: ${annualRevenue.toLocaleString()} ريال، الوفر التقديري: ${calculation.recoveredAmount.toLocaleString()} ريال)، وأرغب في محادثة تنفيذية مع المستشار.`;
    return `https://wa.me/201287816094?text=${encodeURIComponent(msg)}`;
  }, [activeSectorProfile.label, annualRevenue, calculation.recoveredAmount]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={cn(
          "w-[98vw] max-w-[98vw] sm:max-w-[98vw] md:max-w-[98vw] lg:max-w-[98vw] xl:max-w-[98vw] 2xl:max-w-[98vw] h-[96vh] sm:h-[97vh] max-h-[98vh] p-3 sm:p-5 text-right bg-white rounded-2xl sm:rounded-3xl border-2 shadow-2xl dir-rtl flex flex-col justify-between overflow-hidden transition-all duration-300",
          currentTabTheme.dialogBorder
        )}
        dir="rtl"
      >
        {/* 1. COMPACT EXECUTIVE HEADER */}
        <DialogHeader className="text-right space-y-1 border-b border-slate-200/80 pb-2.5 shrink-0">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <Badge
              className={cn(
                "font-black text-xs px-3 py-0.5 rounded-xl shadow-xs border flex items-center gap-1.5 transition-all duration-300",
                currentTabTheme.headerBadge
              )}
            >
              <span>{currentTabTheme.badgeLabel}</span>
            </Badge>

            <DialogTitle className="text-base sm:text-xl font-black text-slate-900 flex items-center gap-2">
              <TrendingUp
                className={cn("w-5 h-5 shrink-0 transition-colors duration-300", currentTabTheme.headerIcon)}
              />
              <span>مختبر قياس الأثر والقيمة المضافة</span>
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs sm:text-sm text-slate-600 font-medium">
            احسب الأثر المالي والهدر المتوقع حسب قطاعك، قارن التحول قبل وبعد، وانسخ أو اطبع عينات المخرجات التنفيذية.
          </DialogDescription>
        </DialogHeader>

        {/* 2. COMPACT 4 COLOR-CODED TABS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-50/90 border border-slate-200/80 rounded-2xl my-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("calculator")}
            className={cn(
              "py-2 px-3 rounded-xl font-bold transition-all flex items-center justify-between gap-2 cursor-pointer text-right border",
              activeTab === "calculator"
                ? "bg-gradient-to-br from-amber-500 via-amber-500 to-yellow-400 text-slate-950 font-black shadow-md border-amber-300"
                : "bg-amber-50/80 hover:bg-amber-100 text-amber-950 border-amber-200/90"
            )}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Calculator className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-black truncate">
                1. حاسبة الفاقد والعائد
              </span>
            </div>
            <Badge className="text-[10px] font-black shrink-0 hidden xl:inline-flex bg-white/80 text-slate-900 border-0">
              ROI
            </Badge>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("beforeAfter")}
            className={cn(
              "py-2 px-3 rounded-xl font-bold transition-all flex items-center justify-between gap-2 cursor-pointer text-right border",
              activeTab === "beforeAfter"
                ? "bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700 text-white font-black shadow-md border-emerald-300"
                : "bg-emerald-50/80 hover:bg-emerald-100 text-emerald-950 border-emerald-200/90"
            )}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Scale className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-black truncate">
                2. مقارنة قبل وبعد
              </span>
            </div>
            <Badge className="text-[10px] font-black shrink-0 hidden xl:inline-flex bg-white/90 text-emerald-900 border-0">
              التحول
            </Badge>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("deliverablePreview")}
            className={cn(
              "py-2 px-3 rounded-xl font-bold transition-all flex items-center justify-between gap-2 cursor-pointer text-right border",
              activeTab === "deliverablePreview"
                ? "bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 text-white font-black shadow-md border-sky-300"
                : "bg-sky-50/80 hover:bg-sky-100 text-sky-950 border-sky-200/90"
            )}
          >
            <div className="flex items-center gap-2 min-w-0">
              <FileCheck2 className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-black truncate">
                3. عينات المخرجات
              </span>
            </div>
            <Badge className="text-[10px] font-black shrink-0 hidden xl:inline-flex bg-white/90 text-sky-900 border-0">
              نسخ/PDF
            </Badge>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("vipFastTrack")}
            className={cn(
              "py-2 px-3 rounded-xl font-bold transition-all flex items-center justify-between gap-2 cursor-pointer text-right border",
              activeTab === "vipFastTrack"
                ? "bg-gradient-to-br from-purple-700 via-indigo-900 to-slate-950 text-white font-black shadow-md border-purple-300"
                : "bg-purple-50/80 hover:bg-purple-100 text-purple-950 border-purple-200/90"
            )}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Zap className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-black truncate">
                4. المسار السريع VIP
              </span>
            </div>
            <Badge className="text-[10px] font-black shrink-0 hidden xl:inline-flex bg-amber-400 text-slate-950 border-0">
              مجاناً
            </Badge>
          </button>
        </div>

        {/* 3. MAIN SCROLLABLE BODY */}
        <div className="flex-1 overflow-y-auto px-1 sm:px-2 py-1 space-y-4">
          {/* TAB 1: CALCULATOR */}
          {activeTab === "calculator" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-500/[0.08] via-amber-50/[0.5] to-yellow-50/[0.3] border-2 border-amber-300/90 shadow-md animate-in fade-in duration-200">
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-amber-50/30 border border-slate-200 space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  <div className="lg:col-span-8 space-y-2.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="font-black text-slate-900 text-sm sm:text-base flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-amber-600" />
                        <span>حجم المبيعات / الإيرادات السنوية (ريال سعودي):</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          min={500000}
                          max={500000000}
                          step={500000}
                          value={annualRevenue}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!Number.isNaN(val) && val >= 0) {
                              setAnnualRevenue(val);
                            }
                          }}
                          aria-label="الإيرادات السنوية بالريال السعودي"
                          className="w-44 h-9 font-mono text-sm font-black text-amber-800 bg-amber-100/80 border-amber-300 rounded-xl text-left"
                          dir="ltr"
                        />
                        <span className="text-xs font-bold text-slate-600">ريال/سنة</span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={500000}
                      max={60000000}
                      step={500000}
                      value={Math.min(annualRevenue, 60000000)}
                      onChange={(e) => setAnnualRevenue(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer h-2.5 bg-slate-200 rounded-lg"
                    />

                    <div className="flex items-center justify-between gap-1 sm:gap-2 flex-wrap pt-1">
                      {[
                        { label: "1 مليون", val: 1000000 },
                        { label: "3 مليون", val: 3000000 },
                        { label: "5 مليون", val: 5000000 },
                        { label: "10 مليون", val: 10000000 },
                        { label: "25 مليون", val: 25000000 },
                        { label: "50 مليون", val: 50000000 },
                      ].map((preset) => (
                        <button
                          key={preset.val}
                          type="button"
                          onClick={() => setAnnualRevenue(preset.val)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                            annualRevenue === preset.val
                              ? "bg-amber-500 text-slate-950 font-black shadow-xs"
                              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                          )}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 space-y-1.5">
                    <label className="font-black text-slate-900 text-xs sm:text-sm flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-slate-700" />
                      <span>قطاع ونشاط المنشأة:</span>
                    </label>
                    <select
                      value={sectorType}
                      onChange={(e) => setSectorType(e.target.value as SectorKey)}
                      className="w-full p-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
                    >
                      {(Object.keys(SECTOR_CALCULATOR_CONFIG) as SectorKey[]).map((k) => (
                        <option key={k} value={k}>
                          {SECTOR_CALCULATOR_CONFIG[k].label}
                        </option>
                      ))}
                    </select>
                    <span className="text-[11px] text-slate-500 block leading-tight">
                      تتحدّث نسب ومسارات الفاقد الأربعة أدناه تلقائياً حسب طبيعة مخاطر القطاع.
                    </span>
                  </div>
                </div>
              </div>

              {/* KPI Trio */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-rose-50 to-rose-100/50 border-2 border-rose-300 space-y-2 text-center shadow-xs flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <Badge className="bg-rose-100 text-rose-800 border-rose-300 font-bold text-xs mx-auto flex items-center gap-1 w-fit">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                      <span>الفاقد السنوي غير المحتسب ({Math.round(activeSectorProfile.leakageRate * 1000) / 10}%)</span>
                    </Badge>
                    <div className="text-2xl sm:text-4xl font-black font-mono text-rose-700 tracking-tight">
                      {calculation.estimatedLeakage.toLocaleString()}{" "}
                      <span className="text-sm sm:text-base font-sans font-bold">ريال/سنة</span>
                    </div>
                  </div>
                  <p className="text-xs text-rose-900 leading-relaxed font-medium pt-2 border-t border-rose-200/80">
                    تقدير استرشادي وفق متوسطات جمعية فاحصي الاحتيال المعتمدين (ACFE) لمخاطر هذا القطاع.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/60 border-2 border-emerald-400 space-y-2 text-center shadow-xs flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 font-bold text-xs mx-auto flex items-center gap-1 w-fit">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>الوفر المالي القابل للاسترداد (72%)</span>
                    </Badge>
                    <div className="text-2xl sm:text-4xl font-black font-mono text-emerald-700 tracking-tight">
                      {calculation.recoveredAmount.toLocaleString()}{" "}
                      <span className="text-sm sm:text-base font-sans font-bold">ريال محمي</span>
                    </div>
                  </div>
                  <p className="text-xs text-emerald-950 leading-relaxed font-medium pt-2 border-t border-emerald-200/80">
                    النقد الصافي المستعاد بتفعيل مصفوفة تفويض الصلاحيات (DOA) وإجراءات الرقابة (SOPs).
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-100/60 border-2 border-amber-400 space-y-2 text-center shadow-xs flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <Badge className="bg-amber-100 text-amber-900 border-amber-300 font-bold text-xs mx-auto flex items-center gap-1 w-fit">
                      <TrendingUp className="w-3.5 h-3.5 text-amber-700" />
                      <span>مضاعف العائد الاستثماري (ROI)</span>
                    </Badge>
                    <div className="text-2xl sm:text-4xl font-black font-mono text-amber-800 tracking-tight">
                      {calculation.netRoiMultiplier}x{" "}
                      <span className="text-sm sm:text-base font-sans font-bold">أضعاف التكلفة</span>
                    </div>
                  </div>
                  <p className="text-xs text-amber-950 leading-relaxed font-medium pt-2 border-t border-amber-200/80">
                    مقارنةً بتكلفة تأسيس رقابي مرجعية (≈ {calculation.typicalConsultingCost.toLocaleString()} ريال) لوقف التسرب.
                  </p>
                </div>
              </div>

              {/* Dynamic Sector 4-Pillar Breakdown */}
              <div className="space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xs sm:text-sm font-black text-slate-800 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-600" />
                    <span>توزيع الفاقد وفق مخاطر قطاع: {activeSectorProfile.label}</span>
                  </h4>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handlePrintCalculatorReport}
                    className="h-8 px-3 rounded-xl text-xs font-black gap-1.5 bg-white border-amber-400 text-slate-900 hover:bg-amber-50 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-700" />
                    <span>طباعة / حفظ تقرير الأثر PDF</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {calculation.breakdown.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5 text-right shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700">
                        <span className="truncate">
                          {idx + 1}. {pillar.title} ({pillar.percentLabel}%)
                        </span>
                        <span className={cn("font-mono font-black shrink-0", pillar.textClass)}>
                          {pillar.amount.toLocaleString()} ر.س
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={cn("h-1.5 rounded-full", pillar.barClass)}
                          style={{ width: `${pillar.percentLabel}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 text-white flex flex-col md:flex-row items-center justify-between gap-3 shadow-md">
                <div className="space-y-1 text-right">
                  <h4 className="text-sm sm:text-base font-black text-amber-300">
                    هل تريد إيقاف هذا النزيف وتحويله لأرباح صافية في خزينة منشأتك؟
                  </h4>
                  <p className="text-xs text-slate-300">
                    احصل على جلسة تشخيص أولية 30 دقيقة لحصر الفجوات وتحديد العائد الدقيق لمنشأتكم مع المستشار الرئيسي.
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={() => handleBook(`طلب استشارة لوقف الفاقد المالي (${activeSectorProfile.label})`)}
                  className="w-full md:w-auto bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-xs sm:text-sm h-10 px-6 rounded-xl cursor-pointer shadow-md shrink-0"
                >
                  <span>احجز جلسة تشخيص النزيف المالي</span>
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                </Button>
              </div>
            </div>
          )}

          {/* TAB 2: BEFORE VS AFTER (RESPONSIVE & BALANCED 4x4) */}
          {activeTab === "beforeAfter" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-500/[0.08] via-emerald-50/[0.5] to-teal-50/[0.3] border-2 border-emerald-300/90 shadow-md animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-1.5 bg-slate-100 rounded-2xl text-xs sm:text-sm">
                {[
                  { id: "sme", label: "مسار 1: منشآت تجارية وتشغيلية (SMEs)", icon: Building2 },
                  { id: "governance", label: "مسار 2: شركات عائلية وحوكمة ومجالس", icon: Briefcase },
                  { id: "audit", label: "مسار 3: منظومة المراجعة الداخلية", icon: ShieldCheck },
                ].map((trk) => {
                  const Icon = trk.icon;
                  return (
                    <button
                      key={trk.id}
                      type="button"
                      onClick={() => setBeforeAfterTrack(trk.id as "sme" | "governance" | "audit")}
                      className={cn(
                        "py-2 px-3 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center gap-2 text-center",
                        beforeAfterTrack === trk.id
                          ? "bg-white text-slate-950 font-black shadow-sm border border-slate-200/80"
                          : "text-slate-600 hover:text-slate-900"
                      )}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{trk.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-rose-50/70 border-2 border-rose-300 space-y-4 text-right flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-rose-200 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
                          <XCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-black text-base text-rose-950">واقع المنشأة (قبل التدخل)</h4>
                          <span className="text-xs text-rose-800">عشوائية تشغيلية، تسرب للسيولة، ومخاطر متراكمة</span>
                        </div>
                      </div>
                      <Badge className="bg-rose-100 text-rose-800 border-rose-300 font-bold text-xs">
                        قبل الضبط
                      </Badge>
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-sm text-slate-800">
                      {beforeAfterTrack === "sme" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ أسر المالك في التشغيل اليومي:</strong>
                            <p className="text-slate-700 leading-relaxed">توقف القرارات تماماً وعجز الموظفين عن التصرف عند غياب صاحب المنشأة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ تسرب الكاش ونقاط البيع:</strong>
                            <p className="text-slate-700 leading-relaxed">عجز متكرر في الصناديق وتأخر تسويات تطبيقات التوصيل دون مطابقة يومية.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ هدر المستودعات والخامات:</strong>
                            <p className="text-slate-700 leading-relaxed">شراء عشوائي بدون حدود إعادة طلب، وتراكم مخزون راكد وتلف مواد مكلفة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ تعثر التحصيل وتآكل السيولة:</strong>
                            <p className="text-slate-700 leading-relaxed">غياب تقارير أعمار الديون وتأخر العملاء في السداد لأشهر طويلة.</p>
                          </div>
                        </>
                      )}

                      {beforeAfterTrack === "governance" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ تداخل الصلاحيات وغياب مصفوفة DOA:</strong>
                            <p className="text-slate-700 leading-relaxed">اتخاذ قرارات مالية كبرى والتزامات تعاقدية بدون تفويض رسمي معتمد من مجلس الإدارة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ خلافات التعاقب ونزاعات الشركاء:</strong>
                            <p className="text-slate-700 leading-relaxed">تضارب مصالح الشركاء والأبناء حول إدارة العمل التنفيذي وتوزيع الأرباح والسيولة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ صفقات أطراف ذات علاقة غير منضبطة:</strong>
                            <p className="text-slate-700 leading-relaxed">إبرام عقود مع كيانات مقربة دون إفصاح مسبق أو تسعير عادل ومنافسة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ خطر المسؤولية القانونية والجزائية:</strong>
                            <p className="text-slate-700 leading-relaxed">مخالفة لوائح نظام الشركات 1444هـ وتعرض أعضاء المجلس والإدارة للمساءلة.</p>
                          </div>
                        </>
                      )}

                      {beforeAfterTrack === "audit" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ مراجعة مستندية شكلية متأخرة:</strong>
                            <p className="text-slate-700 leading-relaxed">فحص تقليدي بعد وقوع الخسارة، لا يكشف الثغرات التشغيلية ولا يقي من الاحتيال.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ خطط فحص عشوائية بلا خريطة مخاطر:</strong>
                            <p className="text-slate-700 leading-relaxed">اختيار إدارات للفحص بالاجتهاد الشخصي مع غياب سجل مخاطر ومصفوفات RCM.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ ضعف الاستقلالية وضغوط تنفيذية:</strong>
                            <p className="text-slate-700 leading-relaxed">تبعية إدارية غير محصّنة تحد من قدرة المراجع على رفع الملاحظات الجوهرية.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ تقارير مكدسة بلا أثر تنفيذي:</strong>
                            <p className="text-slate-700 leading-relaxed">ملاحظات مكررة بلا سبب جذري واضح ولا متابعة لإغلاق الخطط التصحيحية.</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-rose-100/80 text-rose-950 text-xs font-bold">
                    ⚠️ النتيجة: استنزاف متراكم للأرباح وارتفاع احتمالات الأزمات النظامية والتشغيلية.
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-50/70 border-2 border-emerald-400 space-y-4 text-right shadow-xs flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-black text-base text-emerald-950">منظومة المنشأة (بعد الحوكمة والضبط)</h4>
                          <span className="text-xs text-emerald-800">نضج رقابي، تشغيل منضبط، وقيمة مستدامة</span>
                        </div>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 font-bold text-xs">
                        بعد التحول
                      </Badge>
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-sm text-slate-800">
                      {beforeAfterTrack === "sme" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ تحرير وقت المالك والإدارة:</strong>
                            <p className="text-slate-700 leading-relaxed">هيكل تنظيمي وأدلة إجراءات (SOPs) تجعل العمل يدور بانسيابية حتى دون وجودك اليومي.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ إغلاق كامل لثغرات الكاش:</strong>
                            <p className="text-slate-700 leading-relaxed">مطابقة بنكية يومية آلية مع نقاط البيع وتطبيقات التوصيل وإلغاء الفروقات.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ ضبط استهلاك الخامات والمخازن:</strong>
                            <p className="text-slate-700 leading-relaxed">نسب هدر قياسية ومستودعات مضبوطة توفر من 15% إلى 25% من تكاليف المشتريات.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ دورة تحصيل صارمة وسيولة مستقرة:</strong>
                            <p className="text-slate-700 leading-relaxed">سقوف ائتمان معتمدة وجدولة استحقاقات تحمي السيولة وتقلص الديون المعدومة.</p>
                          </div>
                        </>
                      )}

                      {beforeAfterTrack === "governance" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ لائحة تفويض صلاحيات (DOA) محكمة:</strong>
                            <p className="text-slate-700 leading-relaxed">سقوف مالية وإدارية واضحة لكل مستوى تحمي أموال الشركة وتسرّع الإنجاز.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ ميثاق عائلي ملزم لحفظ الأجيال:</strong>
                            <p className="text-slate-700 leading-relaxed">حوكمة انتقال الأجيال وفصل الملكية عن الإدارة ودعم استدامة الكيان.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ سياسات إفصاح وتضارب مصالح صارمة:</strong>
                            <p className="text-slate-700 leading-relaxed">اعتماد لجنة المراجعة والمجلس لكافة تعاملات الأطراف ذات العلاقة بشفافية كاملة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ تعزيز الامتثال والجاهزية النظامية:</strong>
                            <p className="text-slate-700 leading-relaxed">دعم التزام أعضاء مجلس الإدارة والإدارة التنفيذية بمتطلبات الجهات الرقابية.</p>
                          </div>
                        </>
                      )}

                      {beforeAfterTrack === "audit" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ مراجعة استباقية مبنية على المخاطر:</strong>
                            <p className="text-slate-700 leading-relaxed">شراكة مهنية موثوقة وفق أحدث معايير المراجعة العالمية IIA GIAS 2024.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ خطة سنوية ومصفوفات RCM دقيقة:</strong>
                            <p className="text-slate-700 leading-relaxed">توجيه ساعات فريق المراجعة نحو أعلى المخاطر المالية والتشغيلية بالمنشأة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ ميثاق معتمد وتبعية مزدوجة واضحة:</strong>
                            <p className="text-slate-700 leading-relaxed">استقلالية وظيفية أمام لجنة المراجعة تدعم الحياد والموضوعية.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ تقارير 5Cs ومؤشرات قياس الأثر:</strong>
                            <p className="text-slate-700 leading-relaxed">ملاحظات تعالج السبب الجذري وتثبت العائد المالي المحقق أمام لجنة المراجعة.</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-100/90 text-emerald-950 text-xs font-bold">
                    🛡️ النتيجة: استقرار مؤسسي، وضوح في المسؤوليات، وأرباح محمية في خزينة المنشأة.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black font-mono text-emerald-600">+65%</div>
                  <span className="text-slate-600 font-bold">وفر وقت المالك والإدارة</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black font-mono text-emerald-600">-85%</div>
                  <span className="text-slate-600 font-bold">انخفاض عجز وتسرب الكاش</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black font-mono text-emerald-600">متقدمة</div>
                  <span className="text-slate-600 font-bold">جاهزية الامتثال النظامي</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black font-mono text-amber-600">60–90 يوم</div>
                  <span className="text-slate-600 font-bold">متوسط استرداد التكلفة</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-bold flex flex-col sm:flex-row items-center justify-between gap-3">
                <span>💡 كل يوم تأخير في ضبط المنظومة يكلف منشأتكم أموالاً مسربة ومخاطر تشغيلية يمكن تفاديها فوراً.</span>
                <Button
                  type="button"
                  onClick={() => handleBook("طلب جلسة تحول مؤسسي وبناء مصفوفة الصلاحيات")}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-xs h-9 px-5 shrink-0 cursor-pointer"
                >
                  ابدأ رحلة التحول المؤسسي الآن
                </Button>
              </div>
            </div>
          )}

          {/* TAB 3: DELIVERABLES PREVIEW WITH COPY & PRINT PDF */}
          {activeTab === "deliverablePreview" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-500/[0.08] via-sky-50/[0.6] to-blue-50/[0.3] border-2 border-blue-400 shadow-md animate-in fade-in duration-200">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs sm:text-sm font-black text-blue-950 shrink-0">
                    اختر نوع الوثيقة التنفيذية:
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {[
                      { id: "doa", label: "مصفوفة الصلاحيات (DOA)" },
                      { id: "risk", label: "سجل المخاطر (ERM)" },
                      { id: "sop", label: "أدلة الإجراءات (SOPs)" },
                      { id: "charter", label: "ميثاق المراجعة (Charter)" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedDeliverable(item.id as DeliverableKey)}
                        className={cn(
                          "px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer",
                          selectedDeliverable === item.id
                            ? "bg-blue-600 text-white border-blue-600 shadow-md font-black ring-2 ring-sky-300"
                            : "bg-white text-blue-950 border-blue-200 hover:bg-blue-50"
                        )}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleCopyDeliverable}
                    className="h-8 px-3 rounded-xl text-xs font-black gap-1.5 bg-white border-blue-300 text-blue-950 hover:bg-blue-50 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-blue-600" />
                    <span>نسخ النموذج</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handlePrintDeliverable}
                    className="h-8 px-3 rounded-xl text-xs font-black gap-1.5 bg-white border-blue-300 text-blue-950 hover:bg-blue-50 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-blue-600" />
                    <span>طباعة PDF</span>
                  </Button>
                </div>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#061C3D] via-[#0B2E5C] to-[#04142B] text-white border-2 border-blue-400 shadow-2xl space-y-4 text-xs sm:text-sm">
                <div className="flex items-center justify-between border-b border-blue-400/30 pb-3 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
                    <span className="text-sky-100 text-xs sm:text-sm font-black">
                      معاينة حية للمخرج الاستشاري والتدريبي — جاهز للنسخ والتطبيق
                    </span>
                  </div>
                  <Badge className="bg-sky-500/25 text-sky-200 border-sky-400/50 text-xs font-mono font-bold">
                    {DELIVERABLE_PLAIN_TEXT[selectedDeliverable].ref}
                  </Badge>
                </div>

                {selectedDeliverable === "doa" && (
                  <div className="space-y-3 text-right">
                    <div className="text-center pb-2 border-b border-blue-800/80">
                      <h4 className="text-base sm:text-lg font-black text-sky-300">
                        مصفوفة تفويض الصلاحيات المالية والإدارية (DOA)
                      </h4>
                      <span className="text-xs text-sky-200/80 font-mono">
                        DOCUMENT REF: KHUTA-GOV-DOA-2026 • معتمدة لمجلس الإدارة
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-blue-400/40 text-sky-200 font-bold bg-blue-950/70">
                            <th className="p-2.5">البند المالي / الإداري</th>
                            <th className="p-2.5">المدير المباشر</th>
                            <th className="p-2.5">الرئيس التنفيذي (CEO)</th>
                            <th className="p-2.5">مجلس الإدارة (Board)</th>
                            <th className="p-2.5">الضابط الرقابي الإلزامي</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-800/40 text-slate-100">
                          <tr>
                            <td className="p-2.5 font-bold text-sky-200">أوامر الشراء والتعميد</td>
                            <td className="p-2.5 text-cyan-300 font-mono">حتى 25,000 ريال</td>
                            <td className="p-2.5 text-sky-300 font-mono">حتى 250,000 ريال</td>
                            <td className="p-2.5 text-blue-200 font-mono">ما زاد عن ذلك</td>
                            <td className="p-2.5 text-sky-100/90 text-xs">مطابقة 3 عروض أسعار رسمية</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-sky-200">توقيع الشيكات والتحويلات</td>
                            <td className="p-2.5 text-slate-400">غير مفوض مطلقاً</td>
                            <td className="p-2.5 text-sky-300 font-mono">توقيع (أ) مشترك حتى 500K</td>
                            <td className="p-2.5 text-blue-200">تفويض مصرفي بقرار مجلس</td>
                            <td className="p-2.5 text-sky-100/90 text-xs">توقيع مشترك مزدوج إلزامي</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-sky-200">تعيين الوظائف القيادية</td>
                            <td className="p-2.5 text-slate-400">توصية ومقابلة فقط</td>
                            <td className="p-2.5 text-sky-300">اعتماد كادر الإدارات</td>
                            <td className="p-2.5 text-blue-200">اعتماد الإدارة العليا والمراجع</td>
                            <td className="p-2.5 text-sky-100/90 text-xs">فحص تضارب المصالح المسبق</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-sky-200">شطب الديون المعدومة</td>
                            <td className="p-2.5 text-slate-400">غير مفوض</td>
                            <td className="p-2.5 text-slate-400">توصية للمجلس مع تقرير</td>
                            <td className="p-2.5 text-blue-200">صلاحية حصرية لمجلس الإدارة</td>
                            <td className="p-2.5 text-sky-100/90 text-xs">استنفاد الإجراءات القانونية</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {selectedDeliverable === "risk" && (
                  <div className="space-y-3 text-right">
                    <div className="text-center pb-2 border-b border-blue-800/80">
                      <h4 className="text-base sm:text-lg font-black text-sky-300">
                        سجل المخاطر المؤسسية الشامل (ERM Risk Register)
                      </h4>
                      <span className="text-xs text-sky-200/80 font-mono">
                        FRAMEWORK: ISO 31000 & COSO ERM 2017 • تقييم المخاطر الكامنة والمتبقية
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-blue-400/40 text-sky-200 font-bold bg-blue-950/70">
                            <th className="p-2.5">الخطر المؤسسي</th>
                            <th className="p-2.5">الاحتمالية والأثر</th>
                            <th className="p-2.5">الضابط الرقابي المعتمد</th>
                            <th className="p-2.5">مسؤول المعالجة (Owner)</th>
                            <th className="p-2.5">الخطر المتبقي</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-800/40 text-slate-100">
                          <tr>
                            <td className="p-2.5 font-bold text-cyan-200">تسرب السيولة النقدية ونقاط البيع</td>
                            <td className="p-2.5 text-rose-300 font-bold font-mono">عالي جداً (16)</td>
                            <td className="p-2.5 text-sky-200">فصل مهام التحصيل والإيداع ومطابقة آلية</td>
                            <td className="p-2.5 text-slate-200">المدير المالي (CFO)</td>
                            <td className="p-2.5 text-emerald-300 font-mono">منخفض (4)</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-cyan-200">تعطل وتأخر سلاسل الإمداد</td>
                            <td className="p-2.5 text-amber-300 font-bold font-mono">متوسط (9)</td>
                            <td className="p-2.5 text-sky-200">تعدد الموردين المعتمدين وعقود SLA صارمة</td>
                            <td className="p-2.5 text-slate-200">مدير المشتريات</td>
                            <td className="p-2.5 text-emerald-300 font-mono">منخفض (3)</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-cyan-200">مخالفة نظام الشركات وغرامات الزكاة</td>
                            <td className="p-2.5 text-rose-300 font-bold font-mono">عالي (12)</td>
                            <td className="p-2.5 text-sky-200">فحص دوري للامتثال وإيداع القوائم المعتمدة</td>
                            <td className="p-2.5 text-slate-200">مسؤول الالتزام القانوني</td>
                            <td className="p-2.5 text-emerald-300 font-mono">مسيطر عليه (2)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {selectedDeliverable === "sop" && (
                  <div className="space-y-3 text-right">
                    <div className="text-center pb-2 border-b border-blue-800/80">
                      <h4 className="text-base sm:text-lg font-black text-sky-300">
                        دليل إجراءات العمل القياسية (SOP - دورة المبيعات والتحصيل)
                      </h4>
                      <span className="text-xs text-sky-200/80 font-mono">
                        PROCEDURE CODE: SOP-SALES-004 • إصدار معتمد ومحدث
                      </span>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-slate-100">
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• خطوة 1: استلام وتدقيق أمر البيع</strong>
                        <p className="text-sky-100/90">فحص حد الائتمان وسجل سداد العميل في النظام المحاسبي قبل تأكيد التعميد ومنع البيع الآجل لأي عميل متأخر لأكثر من 30 يوماً.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• خطوة 2: الصرف المخزني وإشعار الاستلام</strong>
                        <p className="text-sky-100/90">حجز البضاعة برقم تسلسلي، وطباعة إذن صرف موقع من أمين المستودع مع سند استلام رسمي موقع من ممثل العميل.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• خطوة 3: إصدار الفاتورة الضريبية ZATCA</strong>
                        <p className="text-sky-100/90">ربط مباشر مع منصة فاتورة لهيئة الزكاة والضريبة والجمارك وتوليد رمز QR المشفر وإرسالها إلكترونياً للعميل فوراً.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• خطوة 4: المتابعة والتحصيل البنكي</strong>
                        <p className="text-sky-100/90">إشعار آلي قبل تاريخ الاستحقاق بـ 5 أيام، ومطابقة التحويل في الحساب البنكي وإقفال الذمة دون أي تدخل يدوي.</p>
                      </div>
                    </div>
                  </div>
                )}

                {selectedDeliverable === "charter" && (
                  <div className="space-y-3 text-right">
                    <div className="text-center pb-2 border-b border-blue-800/80">
                      <h4 className="text-base sm:text-lg font-black text-sky-300">
                        ميثاق لجنة المراجعة الداخلية (Audit Committee Charter)
                      </h4>
                      <span className="text-xs text-sky-200/80 font-mono">
                        GOVERNANCE STANDARD: IIA GIAS 2024 & COSO FRAMEWORK
                      </span>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-slate-100">
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• المادة 1: التبعية والاستقلالية التنظيمية</strong>
                        <p className="text-sky-100/90">تتبع إدارة المراجعة الداخلية وظيفياً للجنة المراجعة مباشرة، وإدارياً للرئيس التنفيذي، وتتمتع بحرية كاملة للوصول إلى كافة السجلات والأصول والكوادر دون قيد.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• المادة 2: خطة المراجعة المبنية على المخاطر</strong>
                        <p className="text-sky-100/90">يقدم مدير المراجعة الداخلية خطة سنوية مرنة مبنية على تقييم المخاطر وتعتمد رسمياً من لجنة المراجعة مع تقرير دوري فصلي عن نتائج الفحص ومتابعة التوصيات.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• المادة 3: سرية البيانات وحماية الإبلاغ عن المخالفات (Whistleblowing)</strong>
                        <p className="text-sky-100/90">تلتزم اللجنة بحماية سرية التحقيقات والشكاوى وتوفير قناة مستقلة ومحمية للإبلاغ عن أي شبهات فساد أو احتيال مالي داخل المنشأة.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-blue-100/90 border-2 border-blue-300 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="space-y-1 text-right">
                  <span className="font-black text-blue-950 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-blue-700" />
                    <span>ضمان الجودة والصيغ المسلمة لمنشأتكم:</span>
                  </span>
                  <p className="text-blue-900 text-xs font-medium">
                    تُسلم كافة المخرجات بصيغ مفتوحة قابلة للتعديل (Word, Excel) بالإضافة إلى نسخة رسمية معتمدة (PDF) مع تدريب للكوادر.
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={() => handleBook("طلب مخرجات استشارية معتمدة لمنشأتي")}
                  className="bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-black text-xs sm:text-sm rounded-xl h-10 px-6 shrink-0 shadow-md cursor-pointer"
                >
                  طلب خدمة بمخرجات مماثلة
                </Button>
              </div>
            </div>
          )}

          {/* TAB 4: VIP FAST TRACK */}
          {activeTab === "vipFastTrack" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-purple-500/[0.08] via-purple-50/[0.5] to-indigo-50/[0.3] border-2 border-purple-300/90 shadow-md animate-in fade-in duration-200 text-xs sm:text-sm">
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-indigo-950 to-slate-950 text-white space-y-2 text-right border-2 border-purple-400/40 shadow-xl">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <Badge className="bg-purple-500 text-white font-black text-xs px-3 py-1 rounded-xl shadow-xs">
                    مسار القيادات وأصحاب المنشآت VIP
                  </Badge>
                  <span className="text-xs text-purple-200 font-mono">ZERO-RISK DISCOVERY PROTOCOL</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-black text-white">
                  جلسة تشخيص أولى غير ملزمة لمدة 30 دقيقة (Zero-Risk Discovery)
                </h3>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed max-w-4xl">
                  لا نطلب منك توقيع أي عقد أو التزام مالي قبل أن نتأكد سوياً من جدوى الاستشارة وحجم القيمة المضافة المحققة لمنشأتكم. استكشف أولوياتك الرقابية وخطة العمل المناسبة مع المستشار الرئيسي مجاناً.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-purple-400 hover:shadow-md transition-all space-y-3 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-200 shadow-2xs">
                      <CalendarCheck className="w-5 h-5" />
                    </div>
                    <h4 className="font-black text-base text-slate-900">1. جلسة زووم / تيمز استكشافية</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      مناقشة التحديات التشغيلية والرقابية مع المستشار الرئيسي وتحديد نطاق التدخل المناسب بدون أي التزام مسبق.
                    </p>
                    <div className="text-[11px] font-bold text-purple-700 bg-purple-50 p-2 rounded-lg">
                      ⏱ المدة: 30 دقيقة • استشارة قيادية سرية
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleBook("حجز جلسة تشخيص أولى 30 دقيقة مع المستشار الرئيسي")}
                    className="w-full bg-purple-700 hover:bg-purple-800 text-white font-black text-xs sm:text-sm rounded-xl h-10 shadow-sm cursor-pointer"
                  >
                    تأكيد حجز الجلسة المجانية
                  </Button>
                </div>

                <div className="p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/40 hover:border-emerald-500 hover:shadow-md transition-all space-y-3 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center border border-emerald-300 shadow-2xs">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <h4 className="font-black text-base text-emerald-950">2. محادثة تنفيذية فورية عبر الواتساب</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      لأصحاب الأعمال والمدراء الذين يفضلون التواصل السريع والمباشر ومناقشة النقاط الحرجة تحت حماية اتفاقية سرية (NDA).
                    </p>
                    <div className="text-[11px] font-bold text-emerald-800 bg-emerald-100/80 p-2 rounded-lg">
                      ⚡ رد فوري خلال ساعات العمل • تواصل مباشر
                    </div>
                  </div>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm rounded-xl h-10 flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>محادثة المستشار عبر واتساب</span>
                  </a>
                </div>

                <div className="p-5 rounded-2xl border-2 border-sky-300 bg-sky-50/40 hover:border-sky-500 hover:shadow-md transition-all space-y-3 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center border border-sky-300 shadow-2xs">
                      <FileText className="w-5 h-5" />
                    </div>
                    <h4 className="font-black text-base text-sky-950">3. طلب مراجعة مستندية سريعة (Desk Review)</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      إرسال الهيكل التنظيمي أو اللائحة الحالية لمنشأتكم للحصول على فحص مبدئي للثغرات قبل توقيع أي عقد.
                    </p>
                    <div className="text-[11px] font-bold text-sky-800 bg-sky-100/80 p-2 rounded-lg">
                      🔒 سرية مشددة للمستندات • فحص مهني موثق
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleBook("طلب فحص مكتبي أولي لمستندات المنشأة")}
                    className="w-full bg-sky-600 hover:bg-sky-700 text-white font-black text-xs sm:text-sm rounded-xl h-10 shadow-sm cursor-pointer"
                  >
                    طلب فحص الفجوات الأولي
                  </Button>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <span className="text-xs sm:text-sm font-black text-slate-800 block">
                  جاهزية نظامية ومنهجية استشارية معتمدة:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs font-bold text-slate-700">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>نظام الشركات السعودي 1444هـ</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>معايير IIA GIAS 2024 الدولية</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>إطار الرقابة الداخلية COSO</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <Lock className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>اتفاقية عدم إفصاح (NDA) ملزمة</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. FOOTER */}
        <div className="border-t border-slate-200/80 pt-2.5 flex items-center justify-between flex-wrap gap-2 shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>مختبر قياس الأثر والقيمة المضافة • تقييم فوري للفاقد والعائد</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="text-xs font-bold h-9 px-4 rounded-xl border-slate-300 hover:bg-slate-100 cursor-pointer"
            >
              إغلاق
            </Button>
            <Button
              type="button"
              onClick={() => handleBook("حجز استشارة شاملة من مختبر قياس الأثر")}
              className="bg-[#06152B] hover:bg-slate-900 text-white font-black text-xs sm:text-sm h-9 px-5 rounded-xl shadow-md cursor-pointer"
            >
              <span>حجز استشارة قيادية الآن</span>
              <ChevronLeft className="w-4 h-4 mr-1" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
