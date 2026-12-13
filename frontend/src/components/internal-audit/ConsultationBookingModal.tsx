// src/components/internal-audit/ConsultationBookingModal.tsx
// Interactive Appointment Booking Modal for Khutta Training & Consultations (خُطى للتدريب والاستشارات)
// Allows clients to select Month, Day, and Hour with real-time slot selection and instant confirmation.

import React, { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  Phone,
  Building2,
  MessageCircle,
  Copy,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  UploadCloud,
  FileText,
  Check
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  ALL_CONSULTING_SERVICES,
  CONSULTING_PILLARS
} from "@/data/consultingServicesDirectoryData";

interface ConsultationBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
}

// Dynamically generate current month and the following 3 months to prevent outdated dates
const generateDynamicMonths = () => {
  const arabicMonths = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
  ];
  const now = new Date();
  const list = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const year = d.getFullYear();
    const monthIdx = d.getMonth();
    const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
    const startDayOfWeek = d.getDay();
    const monthNum = String(monthIdx + 1).padStart(2, "0");
    list.push({
      id: `${year}-${monthNum}`,
      label: `${arabicMonths[monthIdx]} ${year}`,
      daysInMonth,
      startDayOfWeek,
      year,
      monthIdx
    });
  }
  return list;
};

const MONTHS_LIST = generateDynamicMonths();

// Available working hour slots (10:00 AM - 07:00 PM)
const TIME_SLOTS = [
  { id: "10:00", timeLabel: "10:00 صباحاً", period: "صباحي" },
  { id: "11:30", timeLabel: "11:30 صباحاً", period: "صباحي" },
  { id: "01:00", timeLabel: "01:00 ظهراً", period: "مسائي" },
  { id: "02:30", timeLabel: "02:30 ظهراً", period: "مسائي" },
  { id: "04:00", timeLabel: "04:00 عصراً", period: "مسائي" },
  { id: "05:30", timeLabel: "05:30 مساءً", period: "مسائي" },
  { id: "07:00", timeLabel: "07:00 مساءً", period: "مسائي" },
];

// Consultation Topics
const CONSULTATION_TOPICS = [
  "إعادة الهيكلة والتطوير التنظيمي وتطوير الأعمال",
  "خُطى للتقنية والذكاء الاصطناعي — حلول IT وتطوير الأنظمة والأتمتة",
  "تأسيس وتطوير إدارة مراجعة داخلية جديدة وتوكيد الجودة (QAIP)",
  "الحوكمة المؤسسية وصياغة لوائح الصلاحيات (DOA)",
  "إدارة المخاطر المؤسسية ونظم الرقابة الداخلية (COSO & ERM)",
  "مكافحة الاحتيال والتحقيقات الرقابية المتخصصة",
  "التدريب والتأهيل المهني ونقل المعرفة المؤسسية",
  "استشارة عامة وتطوير الأعمال والامتثال"
];

const WEEKDAY_NAMES = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];

export default function ConsultationBookingModal({
  isOpen,
  onClose,
  initialTopic
}: ConsultationBookingModalProps) {
  // Step 1: Month
  const [selectedMonthId, setSelectedMonthId] = useState<string>(() => MONTHS_LIST[0]?.id || "current");
  // Step 2: Day
  const [selectedDay, setSelectedDay] = useState<number>(() => Math.min(new Date().getDate() + 1, MONTHS_LIST[0]?.daysInMonth || 28));
  // Step 3: Time Slot
  const [selectedTimeId, setSelectedTimeId] = useState<string>("11:30");

  // Client Details Form
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [clientOrg, setClientOrg] = useState<string>("");
  const [clientSector, setClientSector] = useState<string>("الشركات الخاصة والعائلية");
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic || CONSULTATION_TOPICS[0]);
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string } | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const sizeStr = file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
        : `${Math.round(file.size / 1024)} KB`;
      setAttachedFile({ name: file.name, size: sizeStr });
      toast.success(`تم إرفاق المستند بنجاح: ${file.name}`);
    }
  };

  React.useEffect(() => {
    if (initialTopic) {
      setSelectedTopic(initialTopic);
    }
  }, [initialTopic]);

  // Booking Confirmation State
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>("");

  const activeMonth = useMemo(() => {
    return MONTHS_LIST.find((m) => m.id === selectedMonthId) || MONTHS_LIST[0];
  }, [selectedMonthId]);

  const activeTimeSlot = useMemo(() => {
    return TIME_SLOTS.find((t) => t.id === selectedTimeId) || TIME_SLOTS[0];
  }, [selectedTimeId]);

  // Build calendar matrix for selected month
  const calendarDays = useMemo(() => {
    const days: Array<{ dayNum: number; isWeekend: boolean }> = [];
    for (let d = 1; d <= activeMonth.daysInMonth; d++) {
      const dayOfWeek = (activeMonth.startDayOfWeek + d - 1) % 7;
      const isWeekend = dayOfWeek === 5 || dayOfWeek === 6; // Friday & Saturday
      days.push({ dayNum: d, isWeekend });
    }
    return days;
  }, [activeMonth]);

  // Handle Form Submission
  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      toast.warning("يرجى إدخال اسمك الكريم أو اسم مسؤول الاتصال");
      return;
    }
    if (!clientPhone.trim()) {
      toast.warning("يرجى إدخال رقم الجوال للتواصل وتأكيد الموعد");
      return;
    }

    const refCode = `KHT-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(refCode);

    // Save to localStorage for client reference
    try {
      const bookingRecord = {
        refCode,
        clientName,
        clientPhone,
        clientOrg,
        selectedTopic,
        month: activeMonth.label,
        day: selectedDay,
        time: activeTimeSlot.timeLabel,
        bookedAt: new Date().toISOString(),
      };
      localStorage.setItem("last_khutta_consultation_booking", JSON.stringify(bookingRecord));
    } catch {
      // ignore
    }

    setIsBooked(true);
    toast.success("تم تأكيد طلب حجز الموعد بنجاح! سيتواصل معك المستشار في الموعد المحدد.");
  };

  // Reset and close
  const handleCloseModal = () => {
    setIsBooked(false);
    onClose();
  };

  // WhatsApp share text
  const shareWhatsAppMessage = () => {
    let message = `السلام عليكم ورحمة الله وبركاته،\nأرغب في تأكيد حجز موعد استشارة مهنية مع (خُطى للتدريب والاستشارات):\n- الرقم المرجعي: ${bookingRef}\n- الاسم: ${clientName}\n- المنشأة: ${clientOrg || "استشارة فردية/مهنية"} (${clientSector})\n- الموعد: ${selectedDay} ${activeMonth.label} - الساعة: ${activeTimeSlot.timeLabel}\n- موضوع الاستشارة: ${selectedTopic}`;
    if (attachedFile) {
      message += `\n- كراسة الشروط/اللائحة المرفقة للدراسة: ${attachedFile.name} (${attachedFile.size})`;
    }
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/201287816094?text=${encoded}`, "_blank");
  };

  const copyBookingDetails = () => {
    const text = `تذكرة حجز استشارة خُطى للتدريب والاستشارات\nرقم الحجز: ${bookingRef}\nالاسم: ${clientName}\nالموعد: ${selectedDay} ${activeMonth.label}\nالساعة: ${activeTimeSlot.timeLabel}\nالموضوع: ${selectedTopic}`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ تفاصيل تذكرة الحجز إلى الحافظة بنجاح ✓");
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleCloseModal()}>
      <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto p-0 rounded-3xl border-border bg-card shadow-2xl text-right font-sans" dir="rtl">
        {/* Modal Header */}
        <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-border/70 bg-gradient-to-r from-card via-card to-primary/[0.06] text-right space-y-2">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shadow-2xs shrink-0">
                <CalendarCheck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-lg sm:text-xl font-black text-foreground">
                  حجز موعد استشارة مهنية وتأسيسية
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                  خُطى للتدريب والاستشارات • مستشار وخبير المراجعة الداخلية والحوكمة وإدارة المخاطر
                </DialogDescription>
              </div>
            </div>
            <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs font-mono font-bold py-1 px-3">
              استشارة تشخيصية
            </Badge>
          </div>
        </DialogHeader>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-6">
          {!isBooked ? (
            <form onSubmit={handleConfirmBooking} className="space-y-6">
              {/* 1. Month Picker (الشهر) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <CalendarIcon className="w-4 h-4 text-primary" />
                  <span>1. اختر الشهر (Month):</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {MONTHS_LIST.map((m) => {
                    const isSelected = selectedMonthId === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMonthId(m.id)}
                        className={cn(
                          "py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center",
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary shadow-xs ring-1 ring-primary/40 font-black"
                            : "bg-secondary/40 text-foreground border-border hover:bg-secondary hover:border-primary/30"
                        )}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Day Picker (اليوم) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <CalendarCheck className="w-4 h-4 text-primary" />
                    <span>2. اختر اليوم المناسب (Day):</span>
                  </label>
                  <span className="text-xs font-mono text-primary font-bold">
                    اليوم المختار: {selectedDay} {activeMonth.label}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-secondary/30 border border-border/80">
                  {/* Days of week header */}
                  <div className="grid grid-cols-7 gap-1 text-center pb-2 border-b border-border/60 text-[11px] font-bold text-muted-foreground">
                    {WEEKDAY_NAMES.map((name, idx) => (
                      <span key={idx}>{name}</span>
                    ))}
                  </div>

                  {/* Calendar Days Grid */}
                  <div className="grid grid-cols-7 gap-1 pt-2">
                    {/* Empty placeholder slots for alignment */}
                    {Array.from({ length: activeMonth.startDayOfWeek }).map((_, i) => (
                      <div key={`empty-${i}`} className="h-8 sm:h-9" />
                    ))}

                    {calendarDays.map(({ dayNum, isWeekend }) => {
                      const isSelected = selectedDay === dayNum;
                      return (
                        <button
                          key={dayNum}
                          type="button"
                          onClick={() => setSelectedDay(dayNum)}
                          className={cn(
                            "h-8 sm:h-9 rounded-lg text-xs font-mono font-bold flex items-center justify-center transition-all cursor-pointer",
                            isSelected
                              ? "bg-primary text-primary-foreground shadow-xs font-black ring-2 ring-primary/40"
                              : isWeekend
                              ? "text-muted-foreground/50 hover:bg-secondary/60"
                              : "text-foreground hover:bg-primary/10 hover:text-primary"
                          )}
                          title={`${dayNum} ${activeMonth.label}${isWeekend ? " (عطلة نهاية الأسبوع)" : ""}`}
                        >
                          {dayNum}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3. Hour / Time Slot Picker (الساعة) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>3. اختر التوقيت المناسب (Hour):</span>
                  </label>
                  <span className="text-xs font-mono text-primary font-bold">
                    {activeTimeSlot.timeLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = selectedTimeId === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedTimeId(slot.id)}
                        className={cn(
                          "py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-between",
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary shadow-xs ring-1 ring-primary/40 font-black"
                            : "bg-secondary/40 text-foreground border-border hover:bg-secondary hover:border-primary/30"
                        )}
                      >
                        <Clock className={cn("w-3.5 h-3.5", isSelected ? "text-primary-foreground" : "text-primary")} />
                        <span className="font-mono text-xs">{slot.timeLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Consultation Topic & Client Contact */}
              <div className="p-4 rounded-2xl bg-secondary/30 border border-border/80 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <label className="text-xs font-black text-foreground flex items-center gap-1.5">
                      <span>موضوع أو خدمة الاستشارة المطلوبة:</span>
                    </label>
                    {initialTopic && (
                      <Badge className="bg-primary/10 text-primary border-primary/30 text-[10px] font-bold">
                        خدمة محددة مسبقاً من الدليل ✓
                      </Badge>
                    )}
                  </div>

                  <select
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full text-xs font-bold p-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer shadow-2xs"
                  >
                    {/* If selectedTopic is not among standard services or topics, show it at top */}
                    {initialTopic && !ALL_CONSULTING_SERVICES.some(s => s.titleAr === initialTopic) && !CONSULTATION_TOPICS.includes(initialTopic) && (
                      <option value={initialTopic}>
                        ★ {initialTopic}
                      </option>
                    )}

                    <optgroup label="خدمات الدليل الاستشاري التخصصية (48 خدمة)">
                      {ALL_CONSULTING_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.titleAr}>
                          [{srv.orderNumber}] {srv.titleAr} ({srv.pillarTitle.split(" ")[0]})
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="استشارات الحوكمة والمراجعة والتحول العامة">
                      {CONSULTATION_TOPICS.map((topic, idx) => (
                        <option key={idx} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-foreground block">الاسم الكريم أو جهة الاتصال *</label>
                    <Input
                      type="text"
                      placeholder="مثال: أ. محمد العتيبي"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      required
                      className="text-xs h-10 rounded-xl bg-card border-border"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-foreground block">رقم الجوال أو واتساب *</label>
                    <Input
                      type="tel"
                      placeholder="مثال: 05XXXXXXXX / 00966..."
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      required
                      dir="ltr"
                      className="text-xs h-10 rounded-xl bg-card border-border text-right"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-foreground block">اسم المنشأة / الشركة (اختياري)</label>
                    <Input
                      type="text"
                      placeholder="مثال: شركة التطوير الوطنية المحدودة"
                      value={clientOrg}
                      onChange={(e) => setClientOrg(e.target.value)}
                      className="text-xs h-10 rounded-xl bg-card border-border"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-foreground block">قطاع المنشأة</label>
                    <select
                      value={clientSector}
                      onChange={(e) => setClientSector(e.target.value)}
                      className="w-full text-xs font-bold h-10 px-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
                    >
                      <option value="الشركات الخاصة والعائلية">الشركات الخاصة والعائلية</option>
                      <option value="الشركات المدرجة والمؤهلة للإدراج">الشركات المدرجة والمؤهلة للإدراج</option>
                      <option value="الجهات الحكومية وشبه الحكومية">الجهات الحكومية وشبه الحكومية</option>
                      <option value="القطاع غير الربحي والأوقاف">القطاع غير الربحي والأوقاف</option>
                      <option value="صناديق الاستثمار والملكية الخاصة">صناديق الاستثمار والملكية الخاصة</option>
                    </select>
                  </div>

                  {/* RFP / Policy Upload Box */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="font-bold text-foreground flex items-center justify-between text-xs">
                      <span>إرفاق كراسة الشروط أو اللائحة الحالية (اختياري لدراسة مسبقة مجانية):</span>
                      <span className="text-[11px] text-muted-foreground font-normal">PDF, Word, Excel حتى 25 MB</span>
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {attachedFile ? (
                      <div className="p-3 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 truncate">
                          <FileText className="w-4 h-4 text-primary shrink-0" />
                          <div className="truncate">
                            <span className="text-xs font-bold text-foreground block truncate">{attachedFile.name}</span>
                            <span className="text-[10px] text-muted-foreground font-mono">{attachedFile.size}</span>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setAttachedFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = "";
                          }}
                          className="h-7 px-2 text-destructive hover:bg-destructive/10 text-xs cursor-pointer"
                        >
                          إلغاء ✕
                        </Button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full p-3 rounded-xl border border-dashed border-border/90 hover:border-primary/50 bg-secondary/30 hover:bg-secondary/60 transition-all flex items-center justify-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <UploadCloud className="w-4 h-4 text-primary" />
                        <span>اضغط لرفع كراسة الشروط (RFP) أو اللائحة الحالية لدراستها قبل الموعد</span>
                      </button>
                    )}
                  </div>

                  {/* Official NDA Seal */}
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/[0.04] border border-primary/20 text-xs text-muted-foreground sm:col-span-2 text-right">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span><strong>تعهد السرية والخصوصية (NDA):</strong> نلتزم بأعلى معايير السرية المهنية وتوقيع اتفاقية عدم الإفصاح المعتمدة قبل استلام أو مناقشة أي مستندات تخص منشأتكم.</span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleCloseModal}
                  className="text-xs text-muted-foreground hover:text-foreground h-11 px-4 rounded-xl cursor-pointer"
                >
                  إلغاء
                </Button>

                <Button
                  type="submit"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-black text-sm h-11 px-6 rounded-xl shadow-xs gap-2 cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  <Check className="w-4 h-4" />
                  <span>تأكيد حجز الموعد ({selectedDay} {activeMonth.label} • {activeTimeSlot.timeLabel})</span>
                </Button>
              </div>
            </form>
          ) : (
            /* Booking Confirmation Card */
            <div className="space-y-6 text-center py-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-3xl bg-success/15 text-success border border-success/30 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9 text-success" />
              </div>

              <div className="space-y-1.5">
                <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-mono font-bold px-3 py-1">
                  رقم الحجز المرجعي: {bookingRef}
                </Badge>
                <h3 className="text-xl sm:text-2xl font-black text-foreground">
                  تم تأكيد حجز موعدك الاستشاري بنجاح!
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
                  سيسعد المستشار بلقائك وتقديم الاستشارة التشخيصية المخصصة في الموعد المحدد لدعم استقلالية وجاهزية إدارتك الرقابية.
                </p>
              </div>

              {/* Receipt Summary */}
              <div className="p-4 sm:p-5 rounded-2xl bg-secondary/40 border border-border/80 text-right space-y-3 max-w-md mx-auto text-xs">
                <div className="flex justify-between items-center border-b border-border/60 pb-2">
                  <span className="text-muted-foreground">صاحب الحجز:</span>
                  <strong className="text-foreground">{clientName} {clientOrg && `(${clientOrg})`}</strong>
                </div>
                <div className="flex justify-between items-center border-b border-border/60 pb-2">
                  <span className="text-muted-foreground">رقم التواصل:</span>
                  <strong className="text-foreground font-mono" dir="ltr">{clientPhone}</strong>
                </div>
                <div className="flex justify-between items-center border-b border-border/60 pb-2">
                  <span className="text-muted-foreground">التاريخ المختار:</span>
                  <strong className="text-primary font-bold">{selectedDay} {activeMonth.label}</strong>
                </div>
                <div className="flex justify-between items-center border-b border-border/60 pb-2">
                  <span className="text-muted-foreground">الساعة والتوقيت:</span>
                  <strong className="text-primary font-bold font-mono">{activeTimeSlot.timeLabel}</strong>
                </div>
                <div className="flex justify-between items-start pt-1">
                  <span className="text-muted-foreground">موضوع الاستشارة:</span>
                  <span className="text-foreground font-bold max-w-[240px] text-left">{selectedTopic}</span>
                </div>
              </div>

              {/* Confirmation Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Button
                  type="button"
                  onClick={shareWhatsAppMessage}
                  className="w-full sm:w-auto bg-success hover:bg-success/90 text-success-foreground font-bold text-xs h-10 px-5 rounded-xl shadow-xs gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>تأكيد الموعد عبر واتساب مباشرة</span>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={copyBookingDetails}
                  className="w-full sm:w-auto text-xs font-bold h-10 px-4 rounded-xl border-border gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>نسخ تذكرة الحجز</span>
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleCloseModal}
                  className="w-full sm:w-auto text-xs font-bold h-10 px-4 rounded-xl cursor-pointer"
                >
                  تم، إغلاق
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
