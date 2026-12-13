// src/components/internal-audit/AuditProfessionPillars3D.tsx
// 3D Interactive Pillars & Cornerstones of the Internal Audit Profession
// Replaces the generic external cube with a dedicated interactive geometric 3D prism/showcase
// carrying the foundational tenets, corners, and professional mottos of Internal Auditing.

import React, { useState, useEffect, useRef, useId } from "react";
import {
  ShieldCheck,
  Award,
  BrainCircuit,
  Scale,
  Lock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface AuditPillarItem {
  id: string;
  cornerNumber: number;
  cornerCode: string;
  title: string;
  shortTitle: string;
  cornerPhrase: string; // The phrase carried on the corner
  motto: string; // Golden professional quote
  standardRef: string;
  icon: React.ElementType;
  theme: {
    accentColor: string;
    badgeBg: string;
    borderAccent: string;
  };
  governanceSummary: string;
  practicalGuidelines: string[];
  fieldCheckpoints: string[];
}

export const AUDIT_PROFESSION_PILLARS: AuditPillarItem[] = [
  {
    id: "pillar-independence",
    cornerNumber: 1,
    cornerCode: "CORNER 01",
    title: "الاستقلالية والموضوعية والتبعية المزدوجة",
    shortTitle: "الاستقلالية والموضوعية",
    cornerPhrase: "عين الرقابة المستقلة: الحياد التام والتبعية الوظيفية للجنة المراجعة",
    motto: "المراجعة بلا استقلالية تفقد بوصلتها؛ فالحياد هو الحصن الذي يحمي نزاهة التقرير الرقابي.",
    standardRef: "معايير GIAS 2024 • المجال الثاني (الحوكمة) والمجال الثالث (الاستقلالية 6.1 و 7.1)",
    icon: ShieldCheck,
    theme: {
      accentColor: "text-primary",
      badgeBg: "bg-primary/10 text-primary border-primary/30",
      borderAccent: "border-primary/50",
    },
    governanceSummary: "الضمانة الدستورية لعدم خضوع أعمال التدقيق لأي ضغوط تشغيلية، وتكريس التبعية الوظيفية الحصرية لمجلس الإدارة ولجنة المراجعة.",
    practicalGuidelines: [
      "حظر تولي أو المشاركة في أي مهام أو قرارات تنفيذية تشغيلية.",
      "حق الوصول المباشر وغير المقيد لكافة السجلات والأنظمة والأفراد.",
      "فترة تهدئة 12 شهراً قبل فحص أي وحدة كان المراجع مسؤولاً عنها سابقاً."
    ],
    fieldCheckpoints: [
      "ميثاق مراجعة معتمد سنوياً من لجنة المراجعة ومجلس الإدارة.",
      "إفصاح سنوي دوري وموثق عن استقلالية كافة أعضاء الفريق الرقابي."
    ]
  },
  {
    id: "pillar-integrity",
    cornerNumber: 2,
    cornerCode: "CORNER 02",
    title: "النزاهة والاستقامة والريادة الأخلاقية",
    shortTitle: "النزاهة والأخلاقيات",
    cornerPhrase: "شرف المهنة وأمانة الكلمة: الصدق المطلق وتقديم مصلحة المنشأة",
    motto: "النزاهة هي أساس الثقة؛ فتقرير المراجع شهادة ائتمانية لا تقبل المجاملة ولا المواربة.",
    standardRef: "ميثاق الأخلاقيات ومعايير GIAS 2024 • المبدأ الأول: النزاهة وحماية المصلحة العامة",
    icon: Award,
    theme: {
      accentColor: "text-primary",
      badgeBg: "bg-primary/10 text-primary border-primary/30",
      borderAccent: "border-primary/50",
    },
    governanceSummary: "الالتزام بأعلى معايير الصدق والاستقامة، ووضع المصلحة العامة للمؤسسة وأصحاب المصلحة فوق أي اعتبارات شخصية أو إدارية.",
    practicalGuidelines: [
      "الامتناع التام عن قبول أي هدايا أو مزايا قد تؤثر على الحكم المهني.",
      "الإفصاح الفوري والشفاف عن أي شبهة تعارض مصالح محتملة أو قائمة.",
      "الشجاعة الأدبية في إظهار الحقائق الجوهرية دون تلطيف أو إخفاء."
    ],
    fieldCheckpoints: [
      "توقيع إقرار الالتزام بمدونة قواعد السلوك الأخلاقي المعتمدة.",
      "مصفوفة فصل المهام وحظر تعارض المصالح المعتمدة رقابياً."
    ]
  },
  {
    id: "pillar-skepticism",
    cornerNumber: 3,
    cornerCode: "CORNER 03",
    title: "الشك المهني والتثليث الرقابي للأدلة",
    shortTitle: "الشك المهني المستنير",
    cornerPhrase: "عقل متسائل وبراهين قاطعة: التثليث الرقابي وعدم الاكتفاء بالإفادات",
    motto: "ثق ولكن تحقق؛ المراجع الحصيف لا يفترض البراءة ولا الإدانة، بل يحتكم لقوة القرائن المستندية.",
    standardRef: "معايير GIAS 2024 • المبدأ الثالث: الشك المهني الموضوعي وتثليث الأدلة (Triangulation)",
    icon: BrainCircuit,
    theme: {
      accentColor: "text-primary",
      badgeBg: "bg-primary/10 text-primary border-primary/30",
      borderAccent: "border-primary/50",
    },
    governanceSummary: "تبني موقف فكري نقدي يقظ، يحلل ويدقق في صحة وموثوقية المعلومات، ولا يعتمد على التصريحات الشفهية ما لم تعضدها وثائق مستقلة.",
    practicalGuidelines: [
      "مقارنة ثلاثية بين: السياسة المعتمدة، والسجلات الفعلية، والمخرجات الملموسة.",
      "فحص المعاملات الشاذة والاستفسار عن دوافع التجاوزات النظامية.",
      "التحقق المباشر من الأرصدة عبر المصادقات المستقلة مع أطراف ثالثة."
    ],
    fieldCheckpoints: [
      "مذكرة تثليث الأدلة الرقابية وربط الملاحظات بالقرائن المستندية.",
      "فحص عينات عشوائية وغير متوقعة لكسر نمطية الاختبارات الميدانية."
    ]
  },
  {
    id: "pillar-competence",
    cornerNumber: 4,
    cornerCode: "CORNER 04",
    title: "الكفاءة والعناية المهنية الواجبة المستمرة",
    shortTitle: "الكفاءة والعناية المهنية",
    cornerPhrase: "علم مستدام وعناية فائقة: بذل الجهد الرقابي الحذر ومواكبة المعايير",
    motto: "الاحترافية ليست مجرد مؤهل، بل ممارسة يومية دؤوبة تواكب تطور المخاطر وتصقل المهارات.",
    standardRef: "معايير GIAS 2024 • المبدأ الرابع: الكفاءة المعرفية ومتطلبات ساعات التعليم المهني المستمر (CPE)",
    icon: Scale,
    theme: {
      accentColor: "text-primary",
      badgeBg: "bg-primary/10 text-primary border-primary/30",
      borderAccent: "border-primary/50",
    },
    governanceSummary: "امتلاك المراجع للمعارف والمهارات اللازمة لإنجاز المهام الرقابية باقتدار، وبذل العناية المتوقعة من مراجع حذر وواعي.",
    practicalGuidelines: [
      "التطوير المستمر وسداد ساعات التعليم المهني المستمر (CPE) سنوياً.",
      "استيعاب النظم التقنية وأساليب تحليل البيانات الضخمة وفحص ITGC.",
      "تصميم برامج عمل فحص دقيقة تعكس تقييم المخاطر المتأصلة والمتبقية."
    ],
    fieldCheckpoints: [
      "خطة تدريب سنوية تغطي أحدث التعديلات المعيارية والتقنية.",
      "مراجعة النظير وجودة أوراق العمل تحت إشراف المشرف الرقابي."
    ]
  },
  {
    id: "pillar-value",
    cornerNumber: 5,
    cornerCode: "CORNER 05",
    title: "إضافة القيمة وحماية أصول المنشأة",
    shortTitle: "إضافة القيمة وحماية الأصول",
    cornerPhrase: "شريك استراتيجي لحماية الأصول: تقديم توصيات قابلة للتنفيذ تدعم الأهداف",
    motto: "المراجعة الحديثة ليست تصيداً للأخطاء، بل شمعة تضيء عتمة المخاطر وترشد نحو التميز المؤسسي.",
    standardRef: "بيان الغرض العالمي للمراجعة الداخلية (IIA Global Purpose) ومعايير التحسين المستمر",
    icon: Award,
    theme: {
      accentColor: "text-primary",
      badgeBg: "bg-primary/10 text-primary border-primary/30",
      borderAccent: "border-primary/50",
    },
    governanceSummary: "الانتقال من النمط التفتيشي التقليدي إلى دور الشريك الاستشاري الموثوق الذي يسهم في تحسين العمليات وحماية الاستثمارات.",
    practicalGuidelines: [
      "صياغة توصيات عملية تستهدف معالجة الأسباب الجذرية (Root Causes).",
      "ربط الملاحظات الرقابية الميدانية بالأهداف الاستراتيجية للإدارة العليا.",
      "متابعة دورية منتظمة تضمن إغلاق الثغرات دون إعاقة الكفاءة التشغيلية."
    ],
    fieldCheckpoints: [
      "تقارير تنفيذ التوصيات وإحصائيات الأثر المالي والتشغيلي المحقق.",
      "مؤشر رضا أصحاب المصلحة ولجنة المراجعة عن القيمة المضافة."
    ]
  },
  {
    id: "pillar-confidentiality",
    cornerNumber: 6,
    cornerCode: "CORNER 06",
    title: "السرية والحصانة وحفظ أسرار العمل",
    shortTitle: "السرية والحصانة الرقابية",
    cornerPhrase: "أمانة المعلومات وصون الأسرار: حصن البيانات الرقابية وسياج الثقة",
    motto: "المعلومة أمانة مقدسة؛ وصونها التزام قانوني وأخلاقي لا مساومة عليه في مسار المراجع.",
    standardRef: "ميثاق السلوك المهني الدولي (Code of Conduct) • مبدأ السرية وحماية الخصوصية",
    icon: Lock,
    theme: {
      accentColor: "text-primary",
      badgeBg: "bg-primary/10 text-primary border-primary/30",
      borderAccent: "border-primary/50",
    },
    governanceSummary: "حماية المعلومات الحساسة التي يطلع عليها المراجع بحكم وظيفته، واستخدامها حصرياً للأغراض الرقابية المصرح بها نظاماً.",
    practicalGuidelines: [
      "حظر إفشاء أي بيانات أو أرقام لأي جهة داخلية أو خارجية غير مخولة.",
      "تطبيق التشفير وضوابط الحماية المتقدمة على كافة أوراق العمل والملفات.",
      "الامتناع التام عن استغلال المعلومات لتحقيق أي مكاسب شخصية أو تجارية."
    ],
    fieldCheckpoints: [
      "تشفير مستودع أوراق العمل الرقابية وحصر الصلاحيات بالرقم الوظيفي.",
      "اتفاقيات عدم الإفصاح وسياسة تصنيف وحفظ الوثائق والمستندات."
    ]
  }
];

export interface AuditProfessionPillars3DProps {
  className?: string;
  compact?: boolean;
}

export default function AuditProfessionPillars3D({
  className,
  compact = false,
}: AuditProfessionPillars3DProps) {
  const containerId = useId();
  const [isAutoRotating] = useState<boolean>(true);
  const [activePillarIndex, setActivePillarIndex] = useState<number>(0);
  const [rotation, setRotation] = useState<{ x: number; y: number }>({ x: -15, y: 30 });
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; startRotX: number; startRotY: number } | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const activePillar = AUDIT_PROFESSION_PILLARS[activePillarIndex];

  // Auto-rotation engine
  useEffect(() => {
    if (!isAutoRotating || isInteracting) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    let lastTimestamp = performance.now();
    const animate = (timestamp: number) => {
      const delta = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      setRotation((prev) => ({
        x: -15 + Math.sin(timestamp * 0.001) * 5,
        y: (prev.y + delta * 18) % 360,
      }));

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isAutoRotating, isInteracting]);

  // Pointer drag controls for 3D exploration
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsInteracting(true);
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      startRotX: rotation.x,
      startRotY: rotation.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.mouseX;
    const dy = e.clientY - dragStartRef.current.mouseY;

    setRotation({
      x: Math.max(-60, Math.min(60, dragStartRef.current.startRotX - dy * 0.45)),
      y: (dragStartRef.current.startRotY + dx * 0.45) % 360,
    });
  };

  const handlePointerUp = () => {
    setIsInteracting(false);
    dragStartRef.current = null;
  };

  // Select a pillar and snap orientation to highlight its facet
  const handleSelectPillar = (index: number) => {
    setActivePillarIndex(index);
    const targetYRotations = [0, 90, 180, 270, 0, 180];
    const targetXRotations = [-15, -15, -15, -15, 65, -65];
    setRotation({
      x: targetXRotations[index] ?? -15,
      y: targetYRotations[index] ?? 0,
    });
  };

  // Next and Prev handlers
  const handleNext = () => {
    const nextIdx = (activePillarIndex + 1) % AUDIT_PROFESSION_PILLARS.length;
    handleSelectPillar(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activePillarIndex - 1 + AUDIT_PROFESSION_PILLARS.length) % AUDIT_PROFESSION_PILLARS.length;
    handleSelectPillar(prevIdx);
  };

  const cubeSize = compact ? 116 : 160;
  const halfSize = cubeSize / 2;
  const ActiveIcon = activePillar.icon;

  return (
    <div
      id={`audit-pillars-${containerId}`}
      className={cn(
        "relative rounded-xl border border-border bg-card shadow-2xs overflow-hidden transition-all duration-300",
        compact ? "p-2" : "p-4 sm:p-5",
        className
      )}
    >
      {/* Subtle ambient lighting */}
      <div className="absolute -top-16 -right-16 w-52 h-52 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-52 h-52 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Interactive Stage */}
      <div
        className={cn(
          "grid items-center relative z-10",
          compact
            ? "grid-cols-1 md:grid-cols-12 gap-2"
            : "grid-cols-1 lg:grid-cols-12 gap-4"
        )}
      >
        {/* 3D Geometric Crystal/Prism Assembly */}
        <div
          className={cn(
            "flex flex-col items-center justify-center relative select-none touch-none py-0.5",
            compact ? "md:col-span-4" : "lg:col-span-5"
          )}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{ cursor: isInteracting ? "grabbing" : "grab" }}
        >
          {/* جملة أركان المراجعة الداخلية أعلى المكعب داخل كارت المكعب */}
          <div className="text-center pb-1">
            <span className="text-xs sm:text-sm font-black text-primary flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
              <span>أركان المراجعة الداخلية</span>
            </span>
          </div>

          {/* 3D Perspective Viewport */}
          <div
            className="relative flex items-center justify-center"
            style={{
              width: `${cubeSize + (compact ? 40 : 80)}px`,
              height: `${cubeSize + (compact ? 40 : 80)}px`,
              perspective: "1000px",
            }}
          >
            {/* Ground Reflection Glow */}
            <div
              className="absolute bottom-1 w-32 h-6 bg-primary/20 rounded-full blur-lg pointer-events-none transition-transform duration-300"
              style={{
                transform: `scale(${1 + Math.sin(rotation.y * (Math.PI / 180)) * 0.15})`,
              }}
            />

            {/* The Rotating 3D Shape with Corner Facets */}
            <div
              className="relative transition-transform duration-75 ease-out"
              style={{
                width: `${cubeSize}px`,
                height: `${cubeSize}px`,
                transformStyle: "preserve-3d",
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
              }}
            >
              {/* Internal Radiant Core */}
              <div
                className="absolute inset-0 m-auto w-10 h-10 rounded-xl bg-gradient-to-tr from-primary/30 to-warning/20 border border-primary/40 blur-xs pointer-events-none"
                style={{
                  transform: "translateZ(0) rotateX(45deg) rotateY(45deg)",
                }}
              />

              {/* 1. FRONT CORNER: الاستقلالية */}
              <div
                onClick={() => handleSelectPillar(0)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activePillarIndex === 0
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/85 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">01</span>
                  <span>الاستقلالية</span>
                </div>
                <ShieldCheck className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    الاستقلالية والحياد
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono truncate px-1">Independence</div>
                </div>
              </div>

              {/* 2. RIGHT CORNER: النزاهة */}
              <div
                onClick={() => handleSelectPillar(1)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activePillarIndex === 1
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/85 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateY(90deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">02</span>
                  <span>النزاهة</span>
                </div>
                <Award className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    شرف النزاهة
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono truncate px-1">Integrity</div>
                </div>
              </div>

              {/* 3. BACK CORNER: الشك المهني */}
              <div
                onClick={() => handleSelectPillar(2)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activePillarIndex === 2
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/85 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateY(180deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">03</span>
                  <span>الشك المهني</span>
                </div>
                <BrainCircuit className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    الشك والتحقق
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono truncate px-1">Skepticism</div>
                </div>
              </div>

              {/* 4. LEFT CORNER: الكفاءة */}
              <div
                onClick={() => handleSelectPillar(3)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activePillarIndex === 3
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/85 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateY(-90deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">04</span>
                  <span>الكفاءة</span>
                </div>
                <Scale className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    العناية والكفاءة
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono truncate px-1">Due Care</div>
                </div>
              </div>

              {/* 5. TOP CORNER: إضافة القيمة */}
              <div
                onClick={() => handleSelectPillar(4)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activePillarIndex === 4
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/85 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateX(90deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">05</span>
                  <span>القيمة</span>
                </div>
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    إضافة القيمة
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono truncate px-1">Value Creation</div>
                </div>
              </div>

              {/* 6. BOTTOM CORNER: السرية والحصانة */}
              <div
                onClick={() => handleSelectPillar(5)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activePillarIndex === 5
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/85 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateX(-90deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">06</span>
                  <span>السرية</span>
                </div>
                <Lock className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    السرية والحصانة
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono truncate px-1">Confidentiality</div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-0.5 text-[10px] text-muted-foreground flex items-center justify-center gap-1">
            <Info className="w-3 h-3 text-primary shrink-0" />
            <span>اسحب بالماوس أو اضغط على أي ركن لاختياره واستكشافه</span>
          </div>
        </div>

        {/* Detailed Inspector Drawer for Active Pillar */}
        <div className={cn("space-y-1.5", compact ? "md:col-span-8" : "lg:col-span-7")}>
          <div className="p-2 rounded-xl bg-secondary/30 border border-border/70 space-y-1.5">
            {/* Corner Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 shadow-2xs">
                  <ActiveIcon className="w-3.5 h-3.5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-black text-primary bg-primary/10 px-1.5 py-0 rounded border border-primary/20">
                      {activePillar.cornerCode}
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-foreground">
                      {activePillar.title}
                    </h4>
                  </div>
                  <span className="text-[10px] text-muted-foreground block font-mono">
                    {activePillar.standardRef}
                  </span>
                </div>
              </div>

              {/* Prev / Next corner navigators */}
              <div className="flex items-center gap-1 shrink-0">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={handlePrev}
                  className="h-6 w-6 p-0 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
                  title="الركن السابق"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={handleNext}
                  className="h-6 w-6 p-0 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
                  title="الركن التالي"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            {/* The Corner Motto & Phrase Banner */}
            <div className="px-2 py-1.5 rounded-lg bg-primary/10 border border-primary/30 space-y-0.5">
              <div className="flex items-center gap-1 text-[10px] font-bold text-primary">
                <span>العبارة الركنية الحاكمة:</span>
              </div>
              <p className="text-[11px] sm:text-xs font-black text-foreground leading-tight">
                "{activePillar.cornerPhrase}"
              </p>
              <div className="text-[10px] text-muted-foreground italic leading-tight">
                {activePillar.motto}
              </div>
            </div>

            {/* Summary & Practical Guidelines */}
            <div className="space-y-1 text-xs">
              <p className="text-[11px] text-muted-foreground leading-tight">
                {activePillar.governanceSummary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <div className="p-1.5 rounded-lg bg-card border border-border/70 space-y-0.5">
                  <span className="text-[10px] font-bold text-primary block">القواعد والممارسات التطبيقية:</span>
                  <ul className="space-y-0.5 text-[10px] sm:text-[11px] text-foreground/90">
                    {activePillar.practicalGuidelines.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-1 leading-tight">
                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-1.5 rounded-lg bg-card border border-border/70 space-y-0.5">
                  <span className="text-[10px] font-bold text-success block">نقاط التحقق الميدانية:</span>
                  <ul className="space-y-0.5 text-[10px] sm:text-[11px] text-foreground/90">
                    {activePillar.fieldCheckpoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-1 leading-tight">
                        <CheckCircle2 className="w-3 h-3 text-success shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
