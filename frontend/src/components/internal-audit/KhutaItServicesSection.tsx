// src/components/internal-audit/KhutaItServicesSection.tsx
// =========================================================================
// القسم المتخصص لخدمات تقنية المعلومات والذكاء الاصطناعي
// خُطى للتقنية والذكاء الاصطناعي — من المشكلة التشغيلية إلى الحل التقني
// 10 وحدات استشارية وتنفيذية متخصصة في حلول IT والتحول الرقمي
// =========================================================================

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Database,
  Eye,
  Globe,
  Layers,
  PackageCheck,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  IT_CATEGORY_FILTERS,
  IT_CONSULTING_UNITS,
  IT_SECTION_META,
  ItCategoryId,
  ItConsultingUnit
} from "@/data/itServicesDirectoryData";

const LAUNCH_PILLAR_ICONS = [Server, Globe, Database, ShieldCheck, Wrench, CheckCircle2];

interface KhutaItServicesSectionProps {
  onBookService?: (serviceTitle: string) => void;
  isFocusedMode?: boolean;
  onReturnToAll?: () => void;
  className?: string;
}

export default function KhutaItServicesSection({
  onBookService,
  isFocusedMode = false,
  onReturnToAll,
  className
}: KhutaItServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ItCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeUnit, setActiveUnit] = useState<ItConsultingUnit | null>(null);

  const filteredUnits = useMemo(() => {
    return IT_CONSULTING_UNITS.filter((unit) => {
      if (selectedCategory !== "all" && unit.categoryId !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle =
          unit.titleAr.toLowerCase().includes(q) ||
          unit.titleEn.toLowerCase().includes(q) ||
          unit.categoryLabel.toLowerCase().includes(q);
        const matchProblemSolution =
          unit.problemStatement.toLowerCase().includes(q) ||
          unit.solutionSummary.toLowerCase().includes(q);
        const matchCaps = unit.capabilities.some((c) => c.toLowerCase().includes(q));
        const matchTags = unit.techTags.some((t) => t.toLowerCase().includes(q));
        const matchDeliverables = unit.deliverables.some((d) => d.toLowerCase().includes(q));
        return (
          matchTitle ||
          matchProblemSolution ||
          matchCaps ||
          matchTags ||
          matchDeliverables
        );
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const handleBookUnit = (unitTitle: string) => {
    if (onBookService) {
      onBookService(`خُطى للتقنية والذكاء الاصطناعي — ${unitTitle}`);
    }
  };

  const renderCapabilityText = (cap: string) => {
    const colonIdx = cap.indexOf(":");
    if (colonIdx > -1 && colonIdx < 50) {
      return (
        <>
          <span className="font-black text-slate-950">{cap.slice(0, colonIdx + 1)}</span>{" "}
          <span className="font-semibold text-slate-700">{cap.slice(colonIdx + 1).trim()}</span>
        </>
      );
    }
    return <span>{cap}</span>;
  };

  return (
    <div className={cn("space-y-6 text-foreground", className)} dir="rtl">
      {/* =================================================================== */}
      {/* 1. COMPACT CATEGORY FILTERS, SEARCH & RETURN BAR                    */}
      {/* =================================================================== */}
      <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {isFocusedMode && onReturnToAll && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onReturnToAll}
              className="h-8 text-xs font-black rounded-xl bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100 cursor-pointer gap-1.5 ml-1"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>العودة إلى كافة الخدمات</span>
            </Button>
          )}
          {IT_CATEGORY_FILTERS.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer border flex items-center gap-1.5",
                  isActive
                    ? "bg-cyan-700 text-white border-cyan-700 shadow-sm"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-cyan-50 hover:border-cyan-300 hover:text-cyan-900"
                )}
              >
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded-md text-[10px] font-mono font-black",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white text-slate-700 border border-slate-200"
                  )}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث (إطلاق، سيرفرات، دومين، ERP، ذكاء اصطناعي...)"
            aria-label="ابحث في الوحدات الاستشارية التقنية"
            className="pr-9 pl-8 h-9 text-xs font-bold rounded-xl border-slate-300 bg-slate-50/70 focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="مسح البحث"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* 3. THE 11 SPECIALIZED IT CONSULTING UNITS GRID                      */}
      {/* =================================================================== */}
      {filteredUnits.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredUnits.map((unit) => {
            const UnitIcon = unit.icon;
            const isWideFeatured = Boolean(unit.isFeatured) && filteredUnits.length % 2 === 1;

            if (isWideFeatured) {
              return (
                <div
                  key={unit.id}
                  className="lg:col-span-2 rounded-3xl border-2 border-emerald-300/90 bg-white overflow-hidden shadow-lg shadow-emerald-900/10 text-right group"
                >
                  {/* A. Executive Dark-Emerald Split Hero Header */}
                  <div className="bg-gradient-to-bl from-[#022C22] via-[#065F46] to-[#0D9488] text-white p-5 sm:p-6 relative overflow-hidden">
                    {/* Subtle Dot-Matrix Texture & Ambient Glows */}
                    <div
                      className="absolute inset-0 opacity-[0.08] pointer-events-none"
                      style={{
                        backgroundImage: "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                        backgroundSize: "16px 16px"
                      }}
                    />
                    <div className="absolute -top-16 -left-16 w-64 h-64 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-16 right-12 w-64 h-64 bg-amber-300/15 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                      {/* Right Column: Badges, Title, Solution & Metadata */}
                      <div className="lg:col-span-7 flex flex-col justify-between space-y-3.5">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2.5 py-0.5 rounded-lg text-xs font-black font-mono bg-emerald-400/20 border border-emerald-300/50 text-emerald-100">
                              #{unit.orderNumber}
                            </span>
                            <span className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/15 border border-white/25 text-emerald-100 shrink-0 backdrop-blur-xs">
                              <UnitIcon className="w-4 h-4" />
                            </span>
                            <span className="text-xs font-extrabold text-emerald-100/95">
                              {unit.categoryLabel}
                            </span>
                            {unit.featuredBadge && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-black bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 text-slate-950 shadow-sm">
                                <Sparkles className="w-3 h-3 text-slate-950" />
                                <span>{unit.featuredBadge}</span>
                              </span>
                            )}
                          </div>

                          <div>
                            <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                              {`${Number(unit.orderNumber)}. ${unit.titleAr}`}
                            </h3>
                            <p className="text-xs font-mono text-emerald-200/90 dir-ltr text-right mt-0.5">
                              {unit.titleEn}
                            </p>
                          </div>
                        </div>

                        {/* Frosted-Glass Technical Solution Box */}
                        <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl p-3.5 text-xs sm:text-[13px] leading-relaxed text-emerald-50">
                          <span className="font-black text-white">الحل التقني: </span>
                          <span className="font-semibold">{unit.solutionSummary}</span>
                        </div>

                        {/* Executive Metadata Chips Strip */}
                        <div className="flex items-center gap-2 flex-wrap text-[11px] font-bold">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/20 text-emerald-50 backdrop-blur-xs">
                            <Clock className="w-3.5 h-3.5 text-emerald-200" />
                            <span>{unit.estimatedDuration}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/20 text-emerald-50 backdrop-blur-xs">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-200" />
                            <span>تشغيل آمن ومستقر</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/20 text-emerald-50 backdrop-blur-xs">
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>جاهزية Go-Live فورية</span>
                          </span>
                        </div>
                      </div>

                      {/* Left Column: Full-Height Visual Frame with Pinned Tech Pills */}
                      <div className="lg:col-span-5">
                        <div className="relative min-h-[210px] sm:min-h-[230px] lg:h-full rounded-2xl overflow-hidden border-2 border-emerald-200/40 shadow-xl bg-slate-900">
                          <img
                            src={unit.imageUrl}
                            alt={unit.titleAr}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
                          <div className="absolute bottom-3 inset-x-3 flex items-center gap-1.5 flex-wrap z-10">
                            {unit.techTags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-0.5 rounded-lg text-[10.5px] font-bold font-mono bg-slate-950/65 text-emerald-100 border border-emerald-300/35 backdrop-blur-md"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* B. Sculpted 3x2 Pillar Cards Grid */}
                  <div className="p-5 sm:p-6 bg-gradient-to-b from-emerald-50/60 via-slate-50/40 to-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {unit.capabilities.map((cap, idx) => {
                        const PillarIcon = LAUNCH_PILLAR_ICONS[idx % LAUNCH_PILLAR_ICONS.length];
                        const colonIdx = cap.indexOf(":");
                        const hasColon = colonIdx > -1 && colonIdx < 50;
                        const capTitle = hasColon ? cap.slice(0, colonIdx).trim() : cap;
                        const capDesc = hasColon ? cap.slice(colonIdx + 1).trim() : "";

                        return (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-white border border-emerald-200/80 hover:border-emerald-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
                                <PillarIcon className="w-4 h-4" />
                              </span>
                              <span className="font-mono text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/70">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                            </div>

                            <h4 className="text-sm font-black text-slate-950 leading-snug">
                              {capTitle}
                            </h4>
                            {capDesc && (
                              <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                                {capDesc}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* C. Signature Action & Impact Footer Bar */}
                  <div className="px-5 sm:px-6 py-4 border-t border-emerald-200/80 bg-gradient-to-l from-emerald-50/90 via-teal-50/50 to-white flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                    <div className="flex items-start sm:items-center gap-2 text-xs text-emerald-950 leading-relaxed">
                      <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
                      <div>
                        <span className="font-black">الأثر المتوقع: </span>
                        <span className="font-bold text-slate-700">{unit.expectedImpact}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveUnit(unit)}
                        className="h-9 text-xs font-black rounded-xl border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-950 cursor-pointer gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5 text-emerald-700" />
                        <span>التفاصيل والمخرجات</span>
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        onClick={() => handleBookUnit(unit.titleAr)}
                        className="h-9 px-4 text-xs font-black rounded-xl text-white cursor-pointer bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-600/20 gap-1.5 transition-transform hover:scale-[1.02]"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>طلب الخدمة</span>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={unit.id}
                className="rounded-2xl border-2 bg-white overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-right group"
                style={{
                  borderColor: unit.palette.border,
                  backgroundColor: "#FFFFFF"
                }}
              >
                {/* Top Pastel Accent Stripe */}
                <div
                  className="h-1.5 w-full shrink-0"
                  style={{
                    background: `linear-gradient(to left, ${unit.palette.primary}, ${unit.palette.secondary})`
                  }}
                />

                <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col">
                  {/* Card Header: Number + Icon + Title + Visual Thumbnail */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className="px-2.5 py-0.5 rounded-lg text-xs font-black font-mono border"
                          style={{
                            backgroundColor: unit.palette.pillBg,
                            color: unit.palette.pillText,
                            borderColor: unit.palette.border
                          }}
                        >
                          #{unit.orderNumber}
                        </span>
                        <span
                          className="w-7 h-7 rounded-lg flex items-center justify-center border shrink-0"
                          style={{
                            backgroundColor: unit.palette.lightBg,
                            color: unit.palette.primary,
                            borderColor: unit.palette.border
                          }}
                        >
                          <UnitIcon className="w-4 h-4" />
                        </span>
                        <span className="text-[11px] font-extrabold text-slate-500">
                          {unit.categoryLabel}
                        </span>
                        {unit.featuredBadge && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-black bg-amber-100 text-amber-900 border border-amber-300 shadow-2xs">
                            <Sparkles className="w-3 h-3 text-amber-700" />
                            <span>{unit.featuredBadge}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-slate-950 leading-snug">
                        {`${Number(unit.orderNumber)}. ${unit.titleAr}`}
                      </h3>
                      <p className="text-[11px] font-mono text-slate-400 dir-ltr text-right leading-snug">
                        {unit.titleEn}
                      </p>
                    </div>

                    {/* Visual Thumbnail matching mockup layout */}
                    <div
                      className="w-20 h-16 sm:w-24 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 shadow-2xs"
                      style={{ borderColor: unit.palette.border }}
                    >
                      <img
                        src={unit.imageUrl}
                        alt={unit.titleAr}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Problem -> Solution Micro Strip */}
                  <div
                    className="p-2.5 rounded-xl border text-xs leading-relaxed font-semibold text-slate-700"
                    style={{
                      backgroundColor: unit.palette.lightBg,
                      borderColor: `${unit.palette.border}99`
                    }}
                  >
                    <span className="font-black text-slate-900">الحل التقني: </span>
                    <span>{unit.solutionSummary}</span>
                  </div>

                  {/* All Specialized Capabilities */}
                  <div className="space-y-1.5 flex-1">
                    {unit.capabilities.map((cap, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-[13px] font-bold text-slate-800 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: unit.palette.primary }}
                        />
                        <span>{renderCapabilityText(cap)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-1">
                    {unit.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10.5px] font-bold font-mono bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-4 sm:px-5 py-3 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-2 flex-wrap">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveUnit(unit)}
                    className="h-9 text-xs font-black rounded-xl border-slate-300 bg-white hover:bg-slate-100 text-slate-800 cursor-pointer gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" style={{ color: unit.palette.primary }} />
                    <span>التفاصيل والمخرجات</span>
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleBookUnit(unit.titleAr)}
                    className="h-9 px-4 text-xs font-black rounded-xl text-white cursor-pointer shadow-xs gap-1.5 transition-transform hover:scale-[1.02]"
                    style={{ backgroundColor: unit.palette.primary }}
                  >
                    <CalendarCheck className="w-3.5 h-3.5" />
                    <span>طلب الخدمة</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-8 rounded-2xl bg-white border-2 border-slate-200 text-center space-y-3">
          <p className="text-sm font-black text-slate-700">
            لا توجد وحدات تقنية مطابقة لبحثك الحالي.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="text-xs font-black rounded-xl cursor-pointer"
          >
            إعادة ضبط التصفية وعرض الـ {IT_CONSULTING_UNITS.length} وحدة
          </Button>
        </div>
      )}

      {/* =================================================================== */}
      {/* 4. METHODOLOGY STRIP (من المشكلة التشغيلية إلى الحل التقني)         */}
      {/* =================================================================== */}
      <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-4 sm:p-5 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-cyan-700" />
            <h3 className="text-sm sm:text-base font-black text-slate-950">
              {IT_SECTION_META.methodologyTitle}
            </h3>
          </div>
          <Badge variant="outline" className="text-[11px] font-black border-cyan-300 bg-cyan-50 text-cyan-900">
            4 مراحل تنفيذية منضبطة
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {IT_SECTION_META.methodologySteps.map((step) => (
            <div
              key={step.step}
              className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200 space-y-1.5 text-right"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-cyan-700 text-white text-xs font-mono font-black flex items-center justify-center shrink-0">
                  {step.step}
                </span>
                <span className="text-xs sm:text-sm font-black text-slate-900">
                  {step.title}
                </span>
              </div>
              <p className="text-[11.5px] text-slate-600 font-semibold leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/* 5. BOTTOM EXECUTIVE DISCOVERY CTA STRIP                             */}
      {/* =================================================================== */}
      <div className="rounded-2xl border-2 border-cyan-300/80 bg-gradient-to-l from-[#082F49] via-[#0E7490] to-[#0284C7] text-white p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
        <div className="space-y-1 text-right">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-200 shrink-0" />
            <h4 className="text-sm sm:text-base font-black">
              هل تواجه تحدياً تشغيلياً وتبحث عن الحل التقني الأنسب لمنشأتك؟
            </h4>
          </div>
          <p className="text-xs text-cyan-50/95 font-semibold">
            احجز جلسة تشخيص تقني مع فريق خُطى لتحديد المعمارية والأنظمة والأتمتة الأعلى عائداً على الاستثمار.
          </p>
        </div>

        <Button
          type="button"
          onClick={() =>
            onBookService &&
            onBookService("جلسة تشخيص تقني وتحول رقمي — خُطى للتقنية والذكاء الاصطناعي")
          }
          className="h-10 px-5 rounded-xl bg-white hover:bg-cyan-50 text-slate-950 font-black text-xs sm:text-sm shadow-md cursor-pointer shrink-0 gap-2"
        >
          <CalendarCheck className="w-4 h-4 text-cyan-700" />
          <span>حجز جلسة تشخيص تقني</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* =================================================================== */}
      {/* 6. UNIT DETAILS & DELIVERABLES MODAL                                */}
      {/* =================================================================== */}
      <Dialog open={!!activeUnit} onOpenChange={(open) => !open && setActiveUnit(null)}>
        {activeUnit && (
          <DialogContent
            className="max-w-3xl w-[95vw] max-h-[90vh] overflow-y-auto p-0 rounded-2xl border-2 bg-white shadow-2xl text-right"
            style={{ borderColor: activeUnit.palette.border }}
            dir="rtl"
          >
            <DialogHeader className="sr-only">
              <DialogTitle>{activeUnit.titleAr}</DialogTitle>
              <DialogDescription>{activeUnit.solutionSummary}</DialogDescription>
            </DialogHeader>

            {/* Modal Executive Header */}
            <div
              className={cn(
                "p-5 pt-6 pe-12 text-white bg-gradient-to-br space-y-2.5",
                activeUnit.palette.gradientHeader
              )}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <Badge className="bg-white/20 text-white border border-white/30 font-mono text-xs font-black">
                    وحدة #{activeUnit.orderNumber}
                  </Badge>
                  <span className="text-xs font-bold text-white/90">
                    {activeUnit.categoryLabel}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold bg-white/15 px-2.5 py-1 rounded-lg">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{activeUnit.estimatedDuration}</span>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-black leading-snug">
                {activeUnit.titleAr}
              </h3>
              <p className="text-xs font-mono text-white/80 dir-ltr text-right">
                {activeUnit.titleEn}
              </p>
            </div>

            <div className="p-5 space-y-4">
              {/* Problem vs Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1">
                  <span className="text-xs font-black text-rose-900 block">
                    المشكلة التشغيلية المستهدفة
                  </span>
                  <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                    {activeUnit.problemStatement}
                  </p>
                </div>
                <div
                  className="p-3.5 rounded-xl border space-y-1"
                  style={{
                    backgroundColor: activeUnit.palette.lightBg,
                    borderColor: activeUnit.palette.border
                  }}
                >
                  <span
                    className="text-xs font-black block"
                    style={{ color: activeUnit.palette.pillText }}
                  >
                    الحل التقني المعتمد
                  </span>
                  <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                    {activeUnit.solutionSummary}
                  </p>
                </div>
              </div>

              {/* Capabilities & Deliverables */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-slate-900 border-b border-slate-200 pb-2">
                    <Layers className="w-4 h-4" style={{ color: activeUnit.palette.primary }} />
                    <span>نطاق الخدمات والقدرات التقنية ({activeUnit.capabilities.length})</span>
                  </div>
                  <div className="space-y-2">
                    {activeUnit.capabilities.map((cap, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs font-bold text-slate-800">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: activeUnit.palette.primary }}
                        />
                        <span>{renderCapabilityText(cap)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="p-4 rounded-xl border space-y-2.5"
                  style={{
                    backgroundColor: activeUnit.palette.lightBg,
                    borderColor: activeUnit.palette.border
                  }}
                >
                  <div
                    className="flex items-center gap-2 text-xs sm:text-sm font-black border-b pb-2"
                    style={{
                      color: activeUnit.palette.pillText,
                      borderColor: `${activeUnit.palette.border}90`
                    }}
                  >
                    <PackageCheck className="w-4 h-4" />
                    <span>المخرجات والتسليمات المعتمدة</span>
                  </div>
                  <div className="space-y-2">
                    {activeUnit.deliverables.map((deliv, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-900 flex items-start gap-2"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: activeUnit.palette.primary }}
                        />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Target Sectors & Expected Impact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                    <Users className="w-4 h-4 text-slate-600" />
                    <span>القطاعات المستفيدة</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeUnit.targetSectors.map((sector) => (
                      <span
                        key={sector}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-700"
                      >
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900">
                    <TrendingUp className="w-4 h-4 text-emerald-700" />
                    <span>الأثر التشغيلي والعائد المتوقع</span>
                  </div>
                  <p className="text-xs font-bold text-emerald-950 leading-relaxed">
                    {activeUnit.expectedImpact}
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {activeUnit.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[10.5px] font-bold font-mono bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveUnit(null)}
                    className="h-9 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    إغلاق
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => {
                      const title = activeUnit.titleAr;
                      setActiveUnit(null);
                      handleBookUnit(title);
                    }}
                    className="h-9 px-4 rounded-xl text-xs font-black text-white cursor-pointer gap-1.5"
                    style={{ backgroundColor: activeUnit.palette.primary }}
                  >
                    <CalendarCheck className="w-3.5 h-3.5" />
                    <span>طلب استشارة وعرض فني</span>
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
