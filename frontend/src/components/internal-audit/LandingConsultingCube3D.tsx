// frontend/src/components/internal-audit/LandingConsultingCube3D.tsx
// =========================================================================
// مكعب خُطى التفاعلي ثلاثي الأبعاد لصفحة الهبوط الرئيسية (6 أوجه متكاملة)
// يعرض رسائل الواجهة الرئيسية، المشكلة، الحل، آلية العمل، الدعوة للتواصل، وميزة خُطى
// =========================================================================

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  Layers,
  MessageSquareText,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LandingConsultingCube3DProps {
  onExploreServices: () => void;
  onStartFromProblem: () => void;
  className?: string;
}

interface CubeFaceConfig {
  id: string;
  num: string;
  sectionTag: string;
  shortLabel: string;
  faceSubLabel: string;
  headline: string;
  body: string;
  ctaLabel: string;
  ctaAction: "services" | "problem";
  icon: React.ComponentType<{ className?: string }>;
  rotX: number;
  rotY: number;
  faceTransform: (half: number) => string;
  faceBg: string;
  badgeClass: string;
  iconColor: string;
}

const LANDING_CUBE_FACES: CubeFaceConfig[] = [
  {
    id: "face-hero",
    num: "01",
    sectionTag: "القسم الأول | الواجهة الرئيسية",
    shortLabel: "الواجهة",
    faceSubLabel: "خبرات متكاملة",
    headline: "خبرات استشارية متكاملة. حلول ذكية. تكلفة أكثر كفاءة.",
    body: "نمنح منشأتك إمكانية الوصول إلى خبرات متخصصة في الإدارة والمالية والحوكمة والتشغيل والتقنية، من خلال نموذج يجمع بين الخبراء والمنهجيات والذكاء الاصطناعي.",
    ctaLabel: "اكتشف حلول خُطى لمنشأتك",
    ctaAction: "services",
    icon: Sparkles,
    rotX: -12,
    rotY: -18,
    faceTransform: (h) => `translateZ(${h}px)`,
    faceBg: "from-sky-50/95 via-white/95 to-cyan-50/95 border-sky-300",
    badgeClass: "bg-sky-200/90 text-sky-950 border-sky-300",
    iconColor: "text-sky-700"
  },
  {
    id: "face-problem",
    num: "02",
    sectionTag: "القسم الثاني | المشكلة",
    shortLabel: "المشكلة",
    faceSubLabel: "اكتشاف الفجوات",
    headline: "قد تنمو أعمالك، لكن هل تنمو معها كفاءة الإدارة والرقابة والأداء؟",
    body: "نساعدك على اكتشاف الفجوات والمخاطر والفرص التي قد لا تظهر في التقارير المعتادة.",
    ctaLabel: "ابدأ من مشكلتك الآن",
    ctaAction: "problem",
    icon: Compass,
    rotX: -10,
    rotY: -106,
    faceTransform: (h) => `rotateY(90deg) translateZ(${h}px)`,
    faceBg: "from-emerald-50/95 via-white/95 to-teal-50/95 border-emerald-300",
    badgeClass: "bg-emerald-200/90 text-emerald-950 border-emerald-300",
    iconColor: "text-emerald-700"
  },
  {
    id: "face-solution",
    num: "03",
    sectionTag: "القسم الثالث | الحل",
    shortLabel: "الحل",
    faceSubLabel: "فريق وتقنية",
    headline: "لا تحتاج إلى بناء إدارات متخصصة كاملة لتصل إلى الخبرة التي تحتاجها.",
    body: "فريق من الخبراء، ومنهجيات مهنية، وتقنيات ذكية تعمل معاً لتقديم حلول متكاملة.",
    ctaLabel: "اكتشف حلول خُطى لمنشأتك",
    ctaAction: "services",
    icon: Layers,
    rotX: -10,
    rotY: -194,
    faceTransform: (h) => `rotateY(180deg) translateZ(${h}px)`,
    faceBg: "from-violet-50/95 via-white/95 to-purple-50/95 border-violet-300",
    badgeClass: "bg-violet-200/90 text-violet-950 border-violet-300",
    iconColor: "text-violet-700"
  },
  {
    id: "face-workflow",
    num: "04",
    sectionTag: "القسم الرابع | آلية العمل",
    shortLabel: "آلية العمل",
    faceSubLabel: "نشخّص وننفذ",
    headline: "نشخّص. نخطط. ننفذ. نتابع.",
    body: "لا تنتهي علاقتنا بتسليم التقرير؛ نرافقك في تحويل التوصيات إلى تحسينات عملية.",
    ctaLabel: "اكتشف حلول خُطى لمنشأتك",
    ctaAction: "services",
    icon: CheckCircle2,
    rotX: -10,
    rotY: 74,
    faceTransform: (h) => `rotateY(-90deg) translateZ(${h}px)`,
    faceBg: "from-amber-50/95 via-white/95 to-orange-50/95 border-amber-300",
    badgeClass: "bg-amber-200/90 text-amber-950 border-amber-300",
    iconColor: "text-amber-700"
  },
  {
    id: "face-cta",
    num: "05",
    sectionTag: "القسم الخامس | الدعوة للتواصل",
    shortLabel: "تواصل",
    faceSubLabel: "حدد احتياجك",
    headline: "كل منشأة لديها تحدياتها. دعنا نساعدك في اكتشاف الحل المناسب.",
    body: "ابدأ بتحديد احتياج منشأتك، ودع فريق خُطى يدرس الحل الأنسب لك.",
    ctaLabel: "ابدأ بتحديد احتياج منشأتك",
    ctaAction: "problem",
    icon: MessageSquareText,
    rotX: -92,
    rotY: -12,
    faceTransform: (h) => `rotateX(90deg) translateZ(${h}px)`,
    faceBg: "from-cyan-50/95 via-white/95 to-sky-50/95 border-cyan-300",
    badgeClass: "bg-cyan-200/90 text-cyan-950 border-cyan-300",
    iconColor: "text-cyan-700"
  },
  {
    id: "face-edge",
    num: "06",
    sectionTag: "ميزة خُطى | مرونة وكفاءة",
    shortLabel: "ميزة خُطى",
    faceSubLabel: "قيمة أعلى",
    headline: "خبرات استشارية بمستوى المؤسسات الكبرى.. بنموذج عمل أكثر مرونة وكفاءة.",
    body: "فريق متكامل من الخبراء والمتخصصين يمنحك قيمة استشارية أكبر.",
    ctaLabel: "اكتشف حلول خُطى لمنشأتك",
    ctaAction: "services",
    icon: ShieldCheck,
    rotX: 84,
    rotY: -12,
    faceTransform: (h) => `rotateX(-90deg) translateZ(${h}px)`,
    faceBg: "from-teal-50/95 via-white/95 to-indigo-50/95 border-teal-300",
    badgeClass: "bg-teal-200/90 text-teal-950 border-teal-300",
    iconColor: "text-teal-700"
  }
];

export default function LandingConsultingCube3D({
  onExploreServices,
  onStartFromProblem,
  className
}: LandingConsultingCube3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const cubeRef = useRef<HTMLDivElement | null>(null);
  const cubeFloatRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const rotRef = useRef({
    x: LANDING_CUBE_FACES[0].rotX,
    y: LANDING_CUBE_FACES[0].rotY
  });
  const phaseRef = useRef(0);
  const isDraggingRef = useRef(false);
  const holdUntilRef = useRef(0);
  const lastFaceSwitchRef = useRef(0);
  const dragStartRef = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);

  const cubeSize = 118;
  const halfSize = cubeSize / 2;
  const activeFace = LANDING_CUBE_FACES[activeIndex];

  const applyCubeTransform = (rx: number, ry: number, withTransition = false) => {
    if (!cubeRef.current) return;
    cubeRef.current.style.transition = withTransition
      ? "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)"
      : "none";
    cubeRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const getNearestTargetYaw = (currentY: number, targetY: number) => {
    const delta = ((((targetY - currentY) % 360) + 540) % 360) - 180;
    return currentY + delta;
  };

  const selectFace = (idx: number) => {
    const normalized = (idx + LANDING_CUBE_FACES.length) % LANDING_CUBE_FACES.length;
    const face = LANDING_CUBE_FACES[normalized];
    const nextY = getNearestTargetYaw(rotRef.current.y, face.rotY);
    rotRef.current = { x: face.rotX, y: nextY };
    holdUntilRef.current = performance.now() + 4000;
    lastFaceSwitchRef.current = performance.now();
    setActiveIndex(normalized);
    applyCubeTransform(face.rotX, nextY, true);
  };

  useEffect(() => {
    const nowInit = performance.now();
    lastFaceSwitchRef.current = nowInit;
    applyCubeTransform(rotRef.current.x, rotRef.current.y, false);

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    let lastTs = nowInit;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const dragging = isDraggingRef.current;
      const holding = now < holdUntilRef.current;

      phaseRef.current += dt;
      const floatY = Math.sin(phaseRef.current * 1.4) * 4;
      const glowScale = 1 + Math.sin(phaseRef.current * 1.4) * 0.1;

      if (cubeFloatRef.current) {
        cubeFloatRef.current.style.transform = `translateY(${floatY.toFixed(2)}px)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `scale(${glowScale.toFixed(3)})`;
      }

      if (!dragging && !holding) {
        const targetX = -14 + Math.sin(phaseRef.current * 0.65) * 14;
        // Blend smoothly back from extreme top/bottom faces (05/06) after a manual snap
        const blendFactor = Math.min(1, dt * 3.5);
        rotRef.current.x = rotRef.current.x + (targetX - rotRef.current.x) * blendFactor;
        rotRef.current.y += dt * 22;
        applyCubeTransform(rotRef.current.x, rotRef.current.y, false);

        if (now - lastFaceSwitchRef.current >= 4200) {
          lastFaceSwitchRef.current = now;
          setActiveIndex((prev) => (prev + 1) % LANDING_CUBE_FACES.length);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    isDraggingRef.current = true;
    setIsDragging(true);
    holdUntilRef.current = 0;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rx: rotRef.current.x,
      ry: rotRef.current.y
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !dragStartRef.current) return;
    e.stopPropagation();
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const nextX = Math.max(-95, Math.min(95, dragStartRef.current.rx - dy * 0.45));
    const nextY = dragStartRef.current.ry + dx * 0.55;
    rotRef.current = { x: nextX, y: nextY };
    applyCubeTransform(nextX, nextY, false);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    dragStartRef.current = null;
    holdUntilRef.current = performance.now() + 3000;
    lastFaceSwitchRef.current = performance.now();
  };

  const handleCtaClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeFace.ctaAction === "problem") {
      onStartFromProblem();
    } else {
      onExploreServices();
    }
  };

  return (
    <div
      id="landing-consulting-cube-3d"
      dir="rtl"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      className={cn(
        "relative rounded-2xl bg-sky-950/35 backdrop-blur-xl border border-white/35 p-3 sm:p-3.5 shadow-[0_14px_34px_rgba(2,44,84,0.35)] text-right cursor-default select-none",
        className
      )}
    >
      <div className="grid grid-cols-1 sm:grid-cols-[152px_minmax(0,1fr)] gap-3 items-center">
        {/* 3D Interactive Cube Stage */}
        <div
          className="flex flex-col items-center justify-center touch-none py-1"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ cursor: isDragging ? "grabbing" : "grab" }}
          title="اسحب لتدوير المكعب أو اختر أي وجه"
        >
          <div
            className="relative flex items-center justify-center"
            style={{
              width: `${cubeSize + 32}px`,
              height: `${cubeSize + 32}px`,
              perspective: "950px"
            }}
          >
            {/* Synchronized base glow */}
            <div
              ref={glowRef}
              className="absolute bottom-1 w-24 h-4 bg-cyan-300/35 rounded-full blur-md pointer-events-none will-change-transform"
            />

            {/* Floating wrapper */}
            <div
              ref={cubeFloatRef}
              className="relative flex items-center justify-center will-change-transform"
              style={{
                width: `${cubeSize}px`,
                height: `${cubeSize}px`,
                transformStyle: "preserve-3d"
              }}
            >
              <div
                ref={cubeRef}
                data-cube-3d-body
                className="relative will-change-transform"
                style={{
                  width: `${cubeSize}px`,
                  height: `${cubeSize}px`,
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${LANDING_CUBE_FACES[0].rotX}deg) rotateY(${LANDING_CUBE_FACES[0].rotY}deg)`
                }}
              >
                {LANDING_CUBE_FACES.map((face, idx) => {
                  const FaceIcon = face.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={face.id}
                      type="button"
                      data-cube-face-tile={face.num}
                      onClick={(e) => {
                        e.stopPropagation();
                        selectFace(idx);
                      }}
                      className={cn(
                        "absolute inset-0 rounded-2xl border-2 bg-gradient-to-br p-2 flex flex-col items-center justify-between text-center cursor-pointer shadow-lg transition-shadow",
                        face.faceBg,
                        isActive ? "ring-2 ring-white/90 shadow-cyan-200/40" : "opacity-95"
                      )}
                      style={{
                        transform: face.faceTransform(halfSize),
                        backfaceVisibility: "hidden"
                      }}
                    >
                      <div className="w-full flex items-center justify-between gap-1 text-[9.5px] font-black text-slate-700 leading-none">
                        <span className="font-mono px-1 py-0.5 rounded bg-white/90 border border-slate-200 shrink-0 text-[9px]">
                          {face.num}
                        </span>
                        <span className="whitespace-nowrap tracking-tight">{face.shortLabel}</span>
                      </div>
                      <FaceIcon className={cn("w-7 h-7 stroke-[2]", face.iconColor)} />
                      <div className="w-full">
                        <div className="text-[10px] font-black text-slate-900 leading-tight whitespace-nowrap">
                          {face.faceSubLabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Active Face Narrative Panel */}
        <div className="space-y-2 min-w-0 text-right">
          <div className="flex items-center justify-start gap-2 flex-wrap">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-black border",
                activeFace.badgeClass
              )}
            >
              <span>{activeFace.sectionTag}</span>
            </span>
          </div>

          <h2
            data-cube-active-headline
            className="text-sm sm:text-[15px] font-black !text-white leading-snug min-h-[2.4rem]"
          >
            {activeFace.headline}
          </h2>

          <p className="text-[11.5px] sm:text-xs font-semibold text-sky-50/95 leading-relaxed min-h-[2.7rem]">
            {activeFace.body}
          </p>

          <div className="flex items-center justify-start pt-0.5">
            <button
              type="button"
              onClick={handleCtaClick}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-sky-50 text-slate-950 font-black text-[11px] shadow-sm cursor-pointer transition-colors"
            >
              <span>{activeFace.ctaLabel}</span>
              <ArrowLeft className="w-3.5 h-3.5 text-sky-800" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
