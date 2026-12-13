import React from "react";
import {
  ShieldCheck, FileSpreadsheet, TrendingUp, Crown,
  Sparkles, CheckCircle2,
  Calendar, Target, Zap,
  ShieldAlert, Scale, Cpu, AlertTriangle
} from "lucide-react";
import {
  SPECIALIZED_CAREER_TRACKS,
  type TrackCategory,
  type SeniorityLevel
} from "@/data/interviewProSuite/specializedInterviewTracksData";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Props {
  selectedTrack: TrackCategory;
  selectedLevel: SeniorityLevel;
  onSelectTrack: (track: TrackCategory) => void;
  onSelectLevel: (level: SeniorityLevel) => void;
  onStartPractice: () => void;
  onStartCaseStudy: () => void;
}

export const InterviewTracksPortal: React.FC<Props> = ({
  selectedTrack,
  selectedLevel,
  onSelectTrack,
  onSelectLevel,
  onStartPractice,
  onStartCaseStudy
}) => {
  const activeTrackInfo = SPECIALIZED_CAREER_TRACKS.find(t => t.id === selectedTrack) || SPECIALIZED_CAREER_TRACKS[0];
  const activeRoleInfo = activeTrackInfo.targetRoles.find(r => r.level === selectedLevel) || activeTrackInfo.targetRoles[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldAlert": return <ShieldAlert className="h-6 w-6" />;
      case "ShieldCheck": return <ShieldCheck className="h-6 w-6" />;
      case "Scale": return <Scale className="h-6 w-6" />;
      case "TrendingUp": return <TrendingUp className="h-6 w-6" />;
      case "Crown": return <Crown className="h-6 w-6" />;
      case "Cpu": return <Cpu className="h-6 w-6" />;
      case "AlertTriangle": return <AlertTriangle className="h-6 w-6" />;
      case "FileSpreadsheet": return <FileSpreadsheet className="h-6 w-6" />;
      default: return <Sparkles className="h-6 w-6" />;
    }
  };

  return (
    <div className="space-y-6 text-right font-sans" dir="rtl">
      
      {/* Track Selection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {SPECIALIZED_CAREER_TRACKS.map((track) => {
          const isSelected = track.id === selectedTrack;
          return (
            <div
              key={track.id}
              onClick={() => onSelectTrack(track.id)}
              className={cn(
                "p-5 rounded-3xl border transition-all duration-200 cursor-pointer relative overflow-hidden flex flex-col justify-between hover:scale-[1.02] active:scale-98 shadow-xs",
                isSelected
                  ? cn(track.colorClass.bg, track.colorClass.border, "border-2 shadow-sm ring-2 ring-emerald-500/20")
                  : "bg-card text-card-foreground border-border hover:border-emerald-500/40"
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={cn("p-2.5 rounded-2xl", isSelected ? "bg-card shadow-xs" : "bg-secondary", track.colorClass.accent)}>
                    {getIcon(track.iconName)}
                  </div>
                  <Badge variant={isSelected ? "default" : "outline"} className="text-[11px] font-bold">
                    {track.badge}
                  </Badge>
                </div>

                <div>
                  <h3 className="text-base font-black text-foreground leading-snug">{track.titleAr}</h3>
                  <p className="text-xs text-muted-foreground font-data">{track.titleEn}</p>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {track.descriptionAr}
                </p>
              </div>

              <div className="pt-4 mt-2 border-t border-border/60 flex items-center justify-between text-xs font-bold">
                <span className={cn(isSelected ? "text-primary font-black" : "text-muted-foreground")}>
                  {track.targetRoles.length} مستويات وظيفية
                </span>
                <span className={cn("inline-flex items-center gap-1", isSelected ? "text-primary" : "text-muted-foreground")}>
                  {isSelected ? "المسار المختار ✓" : "اختيار المسار ←"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Seniority Level Selector & Active Track Profile */}
      <div className="bg-card text-card-foreground rounded-3xl border border-border p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={cn("p-2.5 rounded-2xl", activeTrackInfo.colorClass.bg, activeTrackInfo.colorClass.accent)}>
                {getIcon(activeTrackInfo.iconName)}
              </span>
              <div>
                <h2 className="text-xl font-black text-foreground">
                  {activeTrackInfo.titleAr} — تحديد المستوى الوظيفي المستهدف
                </h2>
                <p className="text-xs text-muted-foreground font-medium">
                  يتم ضبط بنوك الأسئلة والمحاكاة ودراسات الحالة تلقائياً بناءً على هذا المستوى.
                </p>
              </div>
            </div>
          </div>

          {/* Level Tabs */}
          <div className="flex flex-wrap gap-2">
            {activeTrackInfo.targetRoles.map((role) => {
              const isRoleActive = role.level === selectedLevel;
              return (
                <button
                  key={role.level}
                  onClick={() => onSelectLevel(role.level)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-black transition-all duration-150 border cursor-pointer",
                    isRoleActive
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent shadow-xs scale-[1.02]"
                      : "bg-secondary text-secondary-foreground border-border hover:bg-secondary/80"
                  )}
                >
                  {role.titleAr.split("(")[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Role Deep Dive */}
        {activeRoleInfo && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
            {/* Left: Role Specification */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-secondary/50 rounded-2xl p-5 border border-border space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-black text-foreground">{activeRoleInfo.titleAr}</h3>
                    <span className="text-xs text-muted-foreground font-medium">الخبرة المتوقعة: {activeRoleInfo.experience}</span>
                  </div>
                  <Badge className="bg-emerald-500/15 text-emerald-800 border-emerald-500/30 text-xs font-bold px-3 py-1">
                    متوسط الراتب التقديري: {activeRoleInfo.expectedSalaryRange}
                  </Badge>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-foreground mb-2">الكفاءات والمحاور الأساسية المختبرة في المقابلة:</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeRoleInfo.keyCompetencies.map((comp, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-card text-foreground border border-border shadow-2xs flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-xs font-bold text-foreground mb-2">أنواع المقابلات التي ستخوضها لهذا المستوى:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
                    {activeTrackInfo.interviewTypes.map((type, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-card p-2.5 rounded-xl border border-border font-medium">
                        <Zap className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span className="truncate text-foreground font-medium">{type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={onStartPractice}
                  className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black text-sm hover:scale-[1.02] active:scale-98 shadow-sm transition-all cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  بدء التدرب على بنك أسئلة {activeRoleInfo.titleAr.split("(")[0]}
                </button>
                <button
                  onClick={onStartCaseStudy}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500/15 text-amber-900 border border-amber-500/30 font-black text-sm hover:bg-amber-500/25 active:scale-98 shadow-xs transition-all cursor-pointer"
                >
                  <Target className="h-4 w-4 text-amber-700" />
                  مختبر دراسات الحالة الواقعية
                </button>
              </div>
            </div>

            {/* Right: 4-Week Prep Timeline */}
            <div className="bg-gradient-to-br from-card to-secondary text-card-foreground rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between border border-border">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-xs font-bold text-amber-700 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    خطة الاستعداد الذكية (4 أسابيع)
                  </span>
                  <Badge variant="outline" className="text-[10px] text-muted-foreground border-border">
                    Candidate Roadmap
                  </Badge>
                </div>

                <div className="space-y-3 pt-3">
                  {activeTrackInfo.prepJourneyPhases.map((phase) => (
                    <div key={phase.phase} className="flex items-start gap-3 text-right">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-black">
                        {phase.phase}
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs font-bold text-foreground truncate">{phase.title}</h4>
                          <span className="text-[10px] text-muted-foreground shrink-0">{phase.duration}</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug line-clamp-2">
                          {phase.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-border text-[11px] text-muted-foreground flex items-center justify-between">
                <span>جاهزية المحتوى:</span>
                <span className="font-bold text-emerald-700">100% متوافق مع متطلبات السوق</span>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
