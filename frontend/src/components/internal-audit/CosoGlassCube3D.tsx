// src/components/internal-audit/CosoGlassCube3D.tsx
import React, { useState, useEffect, useRef, useId } from "react";
import {
  Building2,
  ShieldAlert,
  CheckCircle2,
  Share2,
  Activity,
  Award,
  Play,
  Pause,
  RotateCcw,
  Info,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { COSO_COMPONENTS } from "@/data/cosoComponentsData";

export interface CosoGlassCube3DProps {
  className?: string;
  showInspector?: boolean;
  compact?: boolean;
}

export default function CosoGlassCube3D({
  className,
  showInspector = true,
  compact = false,
}: CosoGlassCube3DProps) {
  const containerId = useId();
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [activeComponentIndex, setActiveComponentIndex] = useState<number>(0);
  const [rotation, setRotation] = useState<{ x: number; y: number }>({ x: -18, y: 35 });
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; startRotX: number; startRotY: number } | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const activeComponent = COSO_COMPONENTS[activeComponentIndex];

  // Auto-rotation engine when not manually dragged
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
        x: -18 + Math.sin(timestamp * 0.001) * 6,
        y: (prev.y + delta * 20) % 360,
      }));

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isAutoRotating, isInteracting]);

  // Mouse / Touch Drag handlers for 3D exploration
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
      x: Math.max(-65, Math.min(65, dragStartRef.current.startRotX - dy * 0.45)),
      y: (dragStartRef.current.startRotY + dx * 0.45) % 360,
    });
  };

  const handlePointerUp = () => {
    setIsInteracting(false);
    dragStartRef.current = null;
  };

  // Reset cube orientation to optimal presentation angle
  const handleReset = () => {
    setRotation({ x: -18, y: 35 });
    setActiveComponentIndex(0);
  };

  // Snap to specific face angle when clicking a component
  const handleSelectComponent = (index: number) => {
    setActiveComponentIndex(index);
    const targetFace = COSO_COMPONENTS[index].face;
    let targetX = -10;
    let targetY = 0;

    switch (targetFace) {
      case "front":
        targetX = -12;
        targetY = 0;
        break;
      case "right":
        targetX = -12;
        targetY = -90;
        break;
      case "back":
        targetX = -12;
        targetY = -180;
        break;
      case "left":
        targetX = -12;
        targetY = 90;
        break;
      case "top":
        targetX = -85;
        targetY = 0;
        break;
      case "bottom":
        targetX = 85;
        targetY = 0;
        break;
    }

    setRotation({ x: targetX, y: targetY });
  };

  const cubeSize = compact ? 116 : 156;
  const halfSize = cubeSize / 2;

  return (
    <div
      id={`coso-3d-wrapper-${containerId}`}
      className={cn(
        "border border-border/80 bg-gradient-to-br from-card/90 via-card/70 to-primary/[0.04] backdrop-blur-md shadow-sm relative overflow-hidden transition-all duration-300",
        compact ? "rounded-2xl p-3.5 sm:p-4" : "rounded-3xl p-5 sm:p-6",
        className
      )}
    >
      {/* Decorative ambient background glows */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar of 3D Coso Cube */}
      <div className="flex items-center justify-between gap-3 flex-wrap relative z-10 pb-3 border-b border-border/60">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-2xs shrink-0">
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-black text-foreground tracking-tight">
                مكعب COSO ثلاثي الأبعاد لنظام الرقابة الداخلية
              </h3>
              <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/30 font-mono py-0 h-4">
                3D Live
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground">
              حرّك الماوس أو المس الشاشة لتدوير المكعب واستكشاف الأركان الرقابية
            </p>
          </div>
        </div>

        {/* Action Controls: Pause, Play, Reset */}
        <div className="flex items-center gap-1">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => setIsAutoRotating(!isAutoRotating)}
            className="h-7 px-2 rounded-lg text-xs font-bold gap-1 text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
            title={isAutoRotating ? "إيقاف الدوران التلقائي" : "تشغيل الدوران التلقائي"}
          >
            {isAutoRotating ? (
              <>
                <Pause className="w-3 h-3 text-warning" />
                <span className="text-[11px]">إيقاف</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-primary" />
                <span className="text-[11px]">تشغيل</span>
              </>
            )}
          </Button>

          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={handleReset}
            className="h-7 px-2 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
            title="إعادة ضبط الزاوية الافتراضية"
          >
            <RotateCcw className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div
        className={cn(
          "grid items-center relative z-10",
          compact
            ? "grid-cols-1 md:grid-cols-12 gap-3.5 pt-3"
            : "grid-cols-1 lg:grid-cols-12 gap-6 pt-5"
        )}
      >
        {/* 3D Cube Stage */}
        <div
          className={cn(
            "flex flex-col items-center justify-center relative select-none touch-none py-2",
            compact ? "md:col-span-5" : "lg:col-span-5"
          )}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{ cursor: isInteracting ? "grabbing" : "grab" }}
        >
          {/* 3D Perspective Stage Viewport */}
          <div
            className="relative flex items-center justify-center"
            style={{
              width: `${cubeSize + (compact ? 55 : 80)}px`,
              height: `${cubeSize + (compact ? 55 : 80)}px`,
              perspective: "1000px",
            }}
          >
            {/* Ground Ambient Reflection Shadow */}
            <div
              className="absolute bottom-1 w-32 h-6 bg-primary/20 rounded-full blur-lg pointer-events-none transition-transform duration-300"
              style={{
                transform: `scale(${1 + Math.sin(rotation.y * (Math.PI / 180)) * 0.15})`,
              }}
            />

            {/* The Rotating 3D Cube Assembly */}
            <div
              className="relative transition-transform duration-75 ease-out"
              style={{
                width: `${cubeSize}px`,
                height: `${cubeSize}px`,
                transformStyle: "preserve-3d",
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
              }}
            >
              {/* Internal Glowing Core */}
              <div
                className="absolute inset-0 m-auto w-10 h-10 rounded-xl bg-gradient-to-tr from-primary/30 to-warning/20 border border-primary/40 blur-xs pointer-events-none"
                style={{
                  transform: "translateZ(0) rotateX(45deg) rotateY(45deg)",
                }}
              />

              {/* 1. FRONT FACE: بيئة الرقابة */}
              <div
                onClick={() => handleSelectComponent(0)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activeComponentIndex === 0
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/80 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">01</span>
                  <span>COSO I</span>
                </div>
                <Building2 className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    بيئة الرقابة
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono">Control Env</div>
                </div>
              </div>

              {/* 2. BACK FACE: أنشطة الرقابة */}
              <div
                onClick={() => handleSelectComponent(2)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activeComponentIndex === 2
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/80 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateY(180deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">03</span>
                  <span>COSO III</span>
                </div>
                <CheckCircle2 className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    أنشطة الرقابة
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono">Controls</div>
                </div>
              </div>

              {/* 3. RIGHT FACE: تقييم المخاطر */}
              <div
                onClick={() => handleSelectComponent(1)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activeComponentIndex === 1
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/80 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateY(90deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-warning">
                  <span className="bg-warning/10 px-1 py-0.5 rounded border border-warning/20">02</span>
                  <span>COSO II</span>
                </div>
                <ShieldAlert className={cn("text-warning shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    تقييم المخاطر
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono">Risk Assess</div>
                </div>
              </div>

              {/* 4. LEFT FACE: المعلومات والاتصال */}
              <div
                onClick={() => handleSelectComponent(3)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activeComponentIndex === 3
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/80 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateY(-90deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">04</span>
                  <span>COSO IV</span>
                </div>
                <Share2 className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    المعلومات والاتصال
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono">Info & Comm</div>
                </div>
              </div>

              {/* 5. TOP FACE: أنشطة المتابعة */}
              <div
                onClick={() => handleSelectComponent(4)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activeComponentIndex === 4
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/80 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateX(90deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-primary">
                  <span className="bg-primary/10 px-1 py-0.5 rounded border border-primary/20">05</span>
                  <span>COSO V</span>
                </div>
                <Activity className={cn("text-primary shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    أنشطة المتابعة
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono">Monitoring</div>
                </div>
              </div>

              {/* 6. BOTTOM FACE: الحوكمة المؤسسية */}
              <div
                onClick={() => handleSelectComponent(5)}
                className={cn(
                  "absolute inset-0 rounded-2xl border flex flex-col items-center justify-between backdrop-blur-md transition-all duration-200 select-none cursor-pointer",
                  compact ? "p-2.5" : "p-3.5",
                  activeComponentIndex === 5
                    ? "bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                    : "bg-card/80 border-primary/40 text-foreground/90 hover:bg-card/95"
                )}
                style={{
                  transform: `rotateX(-90deg) translateZ(${halfSize}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-black text-warning">
                  <span className="bg-warning/10 px-1 py-0.5 rounded border border-warning/20">GIAS</span>
                  <span>Governance</span>
                </div>
                <Award className={cn("text-warning shrink-0 stroke-[1.8]", compact ? "w-6 h-6" : "w-8 h-8")} />
                <div className="text-center w-full">
                  <div className={cn("font-black leading-tight text-foreground", compact ? "text-[11px]" : "text-xs")}>
                    الحوكمة المؤسسية
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono">Oversight</div>
                </div>
              </div>

            </div>
          </div>

          <div className="text-center mt-2 text-[11px] text-muted-foreground font-semibold flex items-center gap-1">
            <Info className="w-3 h-3 text-primary" />
            <span>اسحب بالماوس أو اضغط على أي وجه لاختياره</span>
          </div>
        </div>

        {/* Dynamic Detail Inspector Card on Right */}
        {showInspector && (
          <div
            className={cn(
              "bg-card/60 border border-border/80 backdrop-blur-sm shadow-2xs",
              compact
                ? "md:col-span-7 space-y-3 p-3 sm:p-3.5 rounded-xl"
                : "lg:col-span-7 space-y-4 p-4 sm:p-5 rounded-2xl"
            )}
          >
            {/* Component Selector Navigation Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
              {COSO_COMPONENTS.map((comp, idx) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => handleSelectComponent(idx)}
                  className={cn(
                    "rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1",
                    compact ? "px-2 py-1" : "px-2.5 py-1.5",
                    activeComponentIndex === idx
                      ? "bg-primary text-primary-foreground shadow-2xs"
                      : "bg-secondary/70 text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <comp.icon className="w-3 h-3" />
                  <span>{comp.nameAr}</span>
                </button>
              ))}
            </div>

            {/* Active Component Details Content */}
            <div className="space-y-2 pt-0.5">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className={cn("font-black text-foreground", compact ? "text-sm sm:text-base" : "text-lg")}>
                      {activeComponent.nameAr}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      ({activeComponent.nameEn})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Badge variant="outline" className="text-[9px] bg-primary/10 text-primary border-primary/30 h-4 py-0">
                      {activeComponent.tag}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {activeComponent.principlesCount} مبادئ رقابية
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-0.5">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      handleSelectComponent(
                        (activeComponentIndex - 1 + COSO_COMPONENTS.length) % COSO_COMPONENTS.length
                      )
                    }
                    className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
                    title="المكون السابق"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      handleSelectComponent((activeComponentIndex + 1) % COSO_COMPONENTS.length)
                    }
                    className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
                    title="المكون التالي"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <p className={cn("text-muted-foreground leading-relaxed", compact ? "text-[11px] sm:text-xs" : "text-xs sm:text-sm")}>
                {activeComponent.descriptionAr}
              </p>

              {/* Key Pillars Checklist */}
              <div className="bg-secondary/40 border border-border/70 rounded-lg p-2.5 space-y-1.5">
                <div className="text-[11px] font-black text-foreground flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-primary" />
                  <span>الركائز والممارسات المهنية الأساسية:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-foreground/90">
                  {activeComponent.keyPillars.map((pillar, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-1">
                      <span className="text-primary font-black mt-0.5">•</span>
                      <span className="leading-tight">{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
