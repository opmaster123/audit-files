// src/components/internal-audit/VirtualDataRoomModal.tsx
// Virtual Audit & Governance Data Room (غرفة البيانات الاستشارية الآمنة)

import React, { useState } from "react";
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
  ShieldCheck,
  FolderOpen,
  FileText,
  Lock,
  Download,
  Eye,
  CheckCircle2,
  CalendarCheck,
  Clock,
  Search,
  Database
} from "lucide-react";
import { toast } from "sonner";

interface VirtualDataRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookEngagement?: () => void;
}

interface DataRoomFolder {
  id: string;
  name: string;
  count: number;
  files: Array<{ name: string; size: string; status: string; type: string }>;
}

const DATA_ROOM_FOLDERS: DataRoomFolder[] = [
  {
    id: "sme_operations",
    name: "00_أدلة تشغيل المنشآت الصغيرة وضبط التكاليف (SME SOPs)",
    count: 18,
    files: [
      { name: "دليل إجراءات التشغيل القياسي وتوحيد جودة العمل SOPs.docx", size: "2.1 MB", status: "معتمد للتطبيق", type: "Word" },
      { name: "مصفوفة مطابقة الكاش ونقاط البيع POS ومبيعات الفروع.xlsx", size: "1.9 MB", status: "جاهز للاستخدام", type: "Excel" },
      { name: "نظام متابعة الفواتير وجدولة التحصيل والسيولة النقدية.xlsx", size: "2.5 MB", status: "جاهز للاستخدام", type: "Excel" },
      { name: "قوائم الفحص الذاتي للاشتراطات النظامية والبلدية وتفادي الغرامات.pdf", size: "3.2 MB", status: "محدث 2025", type: "PDF" }
    ]
  },
  {
    id: "charters",
    name: "01_اللوائح والمواثيق المعتمدة (Charters & DOA)",
    count: 12,
    files: [
      { name: "ميثاق لجنة المراجعة المعتمد GIAS 2024.docx", size: "2.4 MB", status: "معتمد وموقع", type: "Word" },
      { name: "لائحة تفويض الصلاحيات المالية والإدارية DOA.xlsx", size: "3.8 MB", status: "معتمد", type: "Excel" },
      { name: "الدليل التنظيمي وخريطة المسؤوليات RACI.pdf", size: "4.1 MB", status: "نهائي", type: "PDF" }
    ]
  },
  {
    id: "rcm",
    name: "02_مصفوفات المخاطر والرقابة (Risk Registers & RCM)",
    count: 24,
    files: [
      { name: "سجل المخاطر المؤسسية الشامل ERM Register.xlsx", size: "5.2 MB", status: "محدث Q4", type: "Excel" },
      { name: "مصفوفة مخاطر وضوابط دورة المشتريات والمستودعات.xlsx", size: "3.1 MB", status: "معتمد", type: "Excel" },
      { name: "مصفوفة فحص تضارب المصالح ومكافحة الاحتيال.xlsx", size: "2.9 MB", status: "معتمد", type: "Excel" }
    ]
  },
  {
    id: "workpapers",
    name: "03_أوراق العمل الميدانية ونماذج الفحص (Workpapers)",
    count: 36,
    files: [
      { name: "أوراق عمل فحص الامتثال الضريبي ونظام العمل.docx", size: "1.8 MB", status: "مكتمل", type: "Word" },
      { name: "توثيق العينات الإحصائية واختبار الضوابط الرقابية.xlsx", size: "4.5 MB", status: "مكتمل", type: "Excel" },
      { name: "سجل متابعة وتتبع التوصيات ومعالجة الملاحظات CAP.xlsx", size: "2.1 MB", status: "جاري المتابعة", type: "Excel" }
    ]
  },
  {
    id: "reports",
    name: "04_التقارير التنفيذية ومحاضر لجنة المراجعة (Executive Reports)",
    count: 16,
    files: [
      { name: "التقرير السنوي لنشاط المراجعة الداخلية المقدم للجنة.pdf", size: "6.4 MB", status: "سري للغاية", type: "PDF" },
      { name: "تقرير الفحص النافي للجهالة الرقابي M&A Red Flag.pdf", size: "5.8 MB", status: "موقع", type: "PDF" },
      { name: "محاضر اجتماعات لجنة المراجعة الدورية.docx", size: "1.9 MB", status: "معتمد", type: "Word" }
    ]
  }
];

export default function VirtualDataRoomModal({
  isOpen,
  onClose,
  onBookEngagement
}: VirtualDataRoomModalProps) {
  const [activeFolderId, setActiveFolderId] = useState<string>("charters");

  const currentFolder = DATA_ROOM_FOLDERS.find((f) => f.id === activeFolderId) || DATA_ROOM_FOLDERS[0];

  const handleSimulateDownload = (fileName: string) => {
    toast.success(`جاري فك تشفير وتنزيل مستندك الآمن: ${fileName}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-4xl max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-border/80 bg-card shadow-2xl font-sans text-right"
        dir="rtl"
      >
        {/* Header */}
        <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-border/70 bg-gradient-to-r from-card via-card to-primary/[0.06] text-right space-y-2">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-2xs shrink-0">
                <Database className="w-5 h-5 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-lg sm:text-xl font-black text-foreground">
                  غرفة البيانات الاستشارية الآمنة (Virtual Audit Data Room)
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                  منظومة مشفرة بتشفير بنكي 256-bit لاستلام مخرجات الاستشارة وتتبع تقارير ومصفوفات شركتكم
                </DialogDescription>
              </div>
            </div>

            <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs gap-1">
              <Lock className="w-3 h-3" />
              <span>تشفير آمن 256-bit End-to-End</span>
            </Badge>
          </div>
        </DialogHeader>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Milestone & Engagement Progress */}
          <div className="p-4 sm:p-5 rounded-2xl bg-secondary/30 border border-border/80 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
              <div className="flex items-center gap-2">
                <span className="font-black text-foreground">مشروع التحول الرقابي وحصانة الحوكمة:</span>
                <Badge className="bg-primary text-primary-foreground font-black text-[10px]">
                  قيد التنفيذ النشط
                </Badge>
              </div>
              <span className="font-bold text-primary font-mono">نسبة الإنجاز: 75%</span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-2.5 rounded-full bg-secondary overflow-hidden border border-border/70">
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: "75%" }} />
            </div>

            <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 flex-wrap gap-2">
              <span>المرحلة الحالية: اعتماد التقارير النهائية وتدريب كوادر المنشأة</span>
              <span>المخرجات المعتمدة المسلمة: 88 من أصل 150+ مخرجاً</span>
            </div>
          </div>

          {/* Data Room Folders & Explorer */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Folders List (Right Rail) */}
            <div className="md:col-span-5 space-y-2">
              <span className="text-xs font-black text-foreground block">
                مجلدات البيانات والمخرجات الاستشارية:
              </span>
              <div className="space-y-1.5">
                {DATA_ROOM_FOLDERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFolderId(f.id)}
                    className={`w-full p-3 rounded-xl border text-right transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      activeFolderId === f.id
                        ? "bg-primary text-primary-foreground border-primary shadow-2xs font-black"
                        : "bg-card text-foreground border-border/80 hover:bg-secondary"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <FolderOpen className="w-4 h-4 shrink-0" />
                      <span className="text-xs truncate">{f.name}</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary/80 text-foreground shrink-0 border border-border">
                      {f.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Files View (Left Table) */}
            <div className="md:col-span-7 bg-card rounded-2xl border border-border/80 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2">
                <span className="text-xs font-black text-foreground">{currentFolder.name}</span>
                <span className="text-[11px] text-muted-foreground font-mono">
                  {currentFolder.files.length} ملفات مستلمة
                </span>
              </div>

              <div className="space-y-2">
                {currentFolder.files.map((file, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-secondary/30 border border-border/70 hover:border-primary/40 flex items-center justify-between gap-2 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <FileText className="w-4 h-4 text-primary shrink-0" />
                      <div className="truncate">
                        <span className="font-bold text-foreground block truncate">{file.name}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {file.size} • {file.type}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Badge variant="outline" className="text-[10px] font-bold border-success/40 bg-success/10 text-success">
                        {file.status}
                      </Badge>

                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => handleSimulateDownload(file.name)}
                        className="h-7 w-7 p-0 rounded-lg text-primary hover:bg-primary/10 cursor-pointer"
                        title="تنزيل الملف"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border/70">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>مساحة مخصصة لكل عميل بكلمة مرور مفردة وصلاحيات مقيدة</span>
            </div>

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
                  if (onBookEngagement) onBookEngagement();
                }}
                className="bg-primary text-primary-foreground font-black text-xs sm:text-sm h-10 px-5 rounded-xl gap-2 cursor-pointer shadow-xs hover:bg-primary/90"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>حجز استشارة وتدشين غرفة بيانات لشركتك</span>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

