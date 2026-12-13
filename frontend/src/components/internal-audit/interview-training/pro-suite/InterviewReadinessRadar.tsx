// src/components/interview/InterviewReadinessRadar.tsx
// Comprehensive Candidate Interview Readiness Evaluation, Competency Radar & Actionable Improvement Engine

import React, { useEffect, useState } from "react";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from "recharts";
import {
  Award, BrainCircuit, Sparkles, Printer, RefreshCw, Download
} from "lucide-react";
import {
  CANDIDATE_READINESS_CRITERIA,
  type SeniorityLevel,
  type TrackCategory
} from "@/data/interviewProSuite/specializedInterviewTracksData";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const RADAR_SCORES_STORAGE_KEY = "khutta_interview_radar_scores_v1";

const DEFAULT_RADAR_SCORES: Record<string, number> = {
  technical_depth: 75,
  star_structure: 70,
  problem_solving: 75,
  executive_presence: 65,
  ethics_governance: 85,
};

interface Props {
  selectedTrack?: TrackCategory;
  selectedLevel?: SeniorityLevel;
  activeSectorId?: string;
  activeSectorTitle?: string;
  hubMasteryPercent?: number;
  avgRolePlayScore?: number;
}

export const InterviewReadinessRadar: React.FC<Props> = ({
  selectedTrack = "internal_audit",
  selectedLevel = "senior",
  activeSectorId = "default",
  activeSectorTitle,
  hubMasteryPercent,
  avgRolePlayScore,
}) => {
  const [scoresBySector, setScoresBySector] = useState<Record<string, Record<string, number>>>(() => {
    try {
      const raw = localStorage.getItem(RADAR_SCORES_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const scores = scoresBySector[activeSectorId] || DEFAULT_RADAR_SCORES;

  useEffect(() => {
    try {
      localStorage.setItem(RADAR_SCORES_STORAGE_KEY, JSON.stringify(scoresBySector));
    } catch {
      // ignore storage quota errors
    }
  }, [scoresBySector]);

  const handleScoreChange = (id: string, val: number) => {
    setScoresBySector((prev) => ({
      ...prev,
      [activeSectorId]: {
        ...(prev[activeSectorId] || DEFAULT_RADAR_SCORES),
        [id]: val,
      },
    }));
  };

  const handleSyncWithPerformance = () => {
    const masteryBase =
      typeof hubMasteryPercent === "number" ? Math.max(45, Math.min(95, 50 + Math.round(hubMasteryPercent * 0.45))) : 75;
    const simBase =
      typeof avgRolePlayScore === "number" && avgRolePlayScore > 0
        ? Math.max(40, Math.min(98, Math.round(avgRolePlayScore * 10)))
        : masteryBase;

    const synced: Record<string, number> = {
      technical_depth: masteryBase,
      star_structure: simBase,
      problem_solving: Math.round((masteryBase + simBase) / 2),
      executive_presence: simBase,
      ethics_governance: Math.min(95, Math.max(60, masteryBase + 5)),
    };

    setScoresBySector((prev) => ({
      ...prev,
      [activeSectorId]: synced,
    }));
    toast.success("تم تحديث مؤشرات الرادار بناءً على تقدمك ومحاكي المقابلات الفعلي.");
  };

  // Calculate Weighted Overall Score
  const overallScore = Math.round(
    CANDIDATE_READINESS_CRITERIA.reduce((acc, crit) => {
      const score = scores[crit.id] || 70;
      return acc + (score * crit.weight) / 100;
    }, 0)
  );

  const getReadinessLevel = (score: number) => {
    if (score >= 88) return { label: "جاهز للمقابلة بتفوق (Interview Ready)", color: "text-emerald-800 bg-emerald-500/15 border-emerald-500/30" };
    if (score >= 75) return { label: "مستعد مع توصيات تحسين (Solid with Gaps)", color: "text-amber-800 bg-amber-500/15 border-amber-500/30" };
    return { label: "بحاجة لتدريب وتجهيز إضافي (Needs Preparation)", color: "text-rose-800 bg-rose-500/15 border-rose-500/30" };
  };

  const readinessInfo = getReadinessLevel(overallScore);

  const radarData = CANDIDATE_READINESS_CRITERIA.map(crit => ({
    subject: crit.label,
    score: scores[crit.id] || 70,
    fullMark: 100
  }));

  const handleExportScorecard = () => {
    try {
      const reportLines = [
        "=== بطاقة ومؤشر الجاهزية للمقابلات الوظيفية ===",
        `التاريخ: ${new Date().toLocaleDateString("ar-SA")}`,
        `القطاع: ${activeSectorTitle || activeSectorId}`,
        `المسار: ${selectedTrack} | المستوى: ${selectedLevel}`,
        `الدرجة الكلية الموزونة: ${overallScore}% — ${readinessInfo.label}`,
        "",
        "تفصيل المحاور الخمسة:",
        ...CANDIDATE_READINESS_CRITERIA.map(
          (crit) => `- ${crit.label} (الوزن ${crit.weight}%): ${scores[crit.id] ?? 70}%`
        ),
      ].join("\n");

      const blob = new Blob([reportLines], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `readiness-scorecard-${activeSectorId}-${new Date().toISOString().slice(0, 10)}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("تم تنزيل تقرير بطاقة الجاهزية بنجاح!");
    } catch {
      toast.error("تعذر تنزيل تقرير الجاهزية");
    }
  };

  return (
    <div className="space-y-6 text-right font-sans" dir="rtl">
      
      {/* Top Banner */}
      <div className="bg-card text-card-foreground rounded-3xl border border-border p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20">
                <Award className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-xl font-black text-foreground">
                  مقياس ورادار الجاهزية للمقابلات المهنية (Interview Readiness Scorecard)
                </h2>
                <p className="text-xs text-muted-foreground font-medium">
                  تقييم شامل متعدد الأبعاد{activeSectorTitle ? ` لقطاع ${activeSectorTitle}` : ""} مع حفظ تلقائي ومزامنة مع أدائك الفعلي.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleSyncWithPerformance}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-sky-50 border border-sky-300 text-sky-950 text-xs font-black hover:bg-sky-100 transition-all cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 text-sky-700" />
              <span>مزامنة مع أدائك الفعلي</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white border border-border text-foreground text-xs font-black hover:bg-secondary/60 transition-all cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>طباعة البطاقة</span>
            </button>
            <button
              type="button"
              onClick={handleExportScorecard}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-black hover:scale-105 active:scale-95 transition-all shadow-xs cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>تصدير ملف التقرير</span>
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Radar Chart (Left 5 cols) */}
          <div className="lg:col-span-5 bg-secondary/50 rounded-2xl p-5 border border-border flex flex-col items-center justify-between space-y-4">
            <div className="w-full flex items-center justify-between border-b border-border pb-3">
              <span className="text-xs font-black text-foreground flex items-center gap-1.5">
                <BrainCircuit className="h-4 w-4 text-emerald-600" />
                رادار الكفاءات الخمس (Competency Radar)
              </span>
              <Badge className={cn("text-xs font-bold", readinessInfo.color)}>
                {overallScore}%
              </Badge>
            </div>

            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                  <PolarGrid stroke="#cbd5e1" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'currentColor', fontSize: 11, fontWeight: 'bold' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 9 }} />
                  <Radar
                    name="درجة الجاهزية"
                    dataKey="score"
                    stroke="#0d9488"
                    fill="#0d9488"
                    fillOpacity={0.45}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full bg-card p-3 rounded-2xl border border-border text-center space-y-0.5">
              <span className="text-[10px] text-muted-foreground font-bold block">مستوى التقييم الكلي:</span>
              <span className="text-xs font-black text-foreground block">{readinessInfo.label}</span>
            </div>
          </div>

          {/* Interactive Sliders & Criteria (Right 7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-3">
              {CANDIDATE_READINESS_CRITERIA.map((crit) => {
                const currentVal = scores[crit.id] || 70;
                return (
                  <div key={crit.id} className="bg-secondary/40 p-4 rounded-2xl border border-border space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-foreground">{crit.label}</span>
                        <span className="text-[10px] text-muted-foreground font-bold bg-card px-2 py-0.5 rounded-full border border-border">
                          الوزن: {crit.weight}%
                        </span>
                      </div>
                      <span className="font-mono text-xs font-black text-emerald-800 px-2 py-0.5 bg-card rounded-lg border border-border shadow-2xs">
                        {currentVal}%
                      </span>
                    </div>

                    <p className="text-[11px] text-muted-foreground leading-snug">{crit.desc}</p>

                    {/* Score Slider */}
                    <div className="flex items-center gap-3 pt-1">
                      <input
                        type="range"
                        min="20"
                        max="100"
                        step="5"
                        value={currentVal}
                        onChange={(e) => handleScoreChange(crit.id, Number(e.target.value))}
                        className="w-full accent-emerald-600 h-1.5 bg-secondary rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Actionable Recommendations Based on Lowest Scores */}
        <div className="bg-gradient-to-br from-amber-500/10 via-emerald-500/10 to-card p-5 rounded-2xl border border-amber-500/20 space-y-3">
          <span className="text-xs font-black text-amber-950 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-amber-600" />
            التوصيات الفورية لرفع الجاهزية قبل موعد المقابلة:
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-foreground">
            <div className="bg-card/90 p-3.5 rounded-2xl border border-amber-500/20 space-y-1">
              <span className="font-bold text-foreground block text-[11px]">1. تدعيم نموذج STAR:</span>
              <p className="text-[11px] text-muted-foreground leading-relaxed">احرص على ألا تتجاوز إجابة الموقف والمهمة 45 ثانية والتركيز بنسبة 70% على الإجراء والنتيجة الرقمية.</p>
            </div>
            <div className="bg-card/90 p-3.5 rounded-2xl border border-amber-500/20 space-y-1">
              <span className="font-bold text-foreground block text-[11px]">2. لغة المصطلحات المهنية:</span>
              <p className="text-[11px] text-muted-foreground leading-relaxed">استخدم مصطلحات مثل: (SoD, 5Cs, Tone at the Top, NRV, WACC, RCM) لتعزيز انطباع الخبرة الفنية العميقة.</p>
            </div>
            <div className="bg-card/90 p-3.5 rounded-2xl border border-amber-500/20 space-y-1">
              <span className="font-bold text-foreground block text-[11px]">3. الاستفسارات الاستراتيجية:</span>
              <p className="text-[11px] text-muted-foreground leading-relaxed">عندما يطلب منك المحاور طرح أسئلة، اسأل عن: أولويات لجنة المراجعة في السنة القادمة، أو خطة التحول الرقمي المالي.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
