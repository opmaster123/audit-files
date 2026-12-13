// frontend/src/components/internal-audit/interview-training/pro-suite/InterviewProSuiteWorkspace.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  Compass,
  FileText,
  Info,
  PieChart,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  loadStoredCareerPlan,
  saveStoredCareerPlan,
  type CareerDevelopmentPlan,
} from "@/data/interviewProSuite/careerDevelopmentPlanData";
import type {
  SeniorityLevel,
  TrackCategory,
} from "@/data/interviewProSuite/specializedInterviewTracksData";
import {
  loadStoredProSessions,
  PRO_SUITE_PILLARS,
  type ProSuitePillarKey,
  type TabMode,
} from "./proSuiteTypes";
import { InterviewPreparationToolsSuite } from "./InterviewPreparationToolsSuite";
import { InterviewReadinessRadar } from "./InterviewReadinessRadar";
import { CAEMindsetExplorer } from "./CAEMindsetExplorer";
import { InterviewTracksPortal } from "./InterviewTracksPortal";
import { SpecializedQuestionBank } from "./SpecializedQuestionBank";
import { CaseStudySimulator } from "./CaseStudySimulator";
import { InternalAuditInterviewGuideBank } from "./InternalAuditInterviewGuideBank";
import { AnnualCareerPlanManager } from "./AnnualCareerPlanManager";
import { ComprehensiveSkillsFramework } from "./ComprehensiveSkillsFramework";
import { ExecutiveRolePlayAndQuizLab, type RolePlaySubTab } from "./ExecutiveRolePlayAndQuizLab";

const PILLAR_ROLE_GUIDANCE: Record<ProSuitePillarKey, string> = {
  pro_prep_tools:
    "استخدمه قبل إرسال السيرة الذاتية وعند التفاوض على الراتب وتدريب الإلقاء بالميكروفون، ثم انتقل لمحاكي القطاع أو محاكاة الشخصيات الثماني.",
  pro_readiness_radar:
    "يعرض تقييمك المتكامل على 5 أبعاد مع مزامنة فورية لدرجاتك من المحاكي وتقدمك في القطاع المختار.",
  pro_roleplay_lab:
    "الفرق عن المحاكي القطاعي السريع: هذا المختبر يحاكي مقابلة حوارية مع 8 شخصيات قيادية (CAE/لجنة/CFO/CISO) + مكتبة معايير IIA و27 سؤال CIA.",
  pro_cae_mindset:
    "يركز على «عقلية الشريك الاستراتيجي» والعدسات القيادية الخمس في الإجابة أمام المستويات الإدارية ولجان المراجعة.",
  pro_tracks_star:
    "الفرق عن مختبر الحالات القطاعي (القسم 11): يضم 8 مسارات تخصصية شاملة (الأمن السيبراني/IT/GRC/المالي) + بنك 100 سؤال GRC + حالات موقّتة 30 دقيقة.",
  pro_audit_guide:
    "المرجع الميداني للجنة التوظيف وللمرشح المتقدم: مصفوفة القرار الموزونة، شروط الاستبعاد الحرجة (Red Flags)، وخطة أول 90 يوماً.",
  pro_career_plan:
    "مخصّص للتخطيط المهني الممتد (90 يوماً أو سنوي) وقياس فجوات 17 كفاءة مهنية مرتبطة بالشهادات (CIA/CISA/CFE/CRMA).",
};

function mapHubSeniorityToTrackLevel(
  hubSeniority?: "all" | "junior" | "senior" | "manager" | "cae"
): SeniorityLevel {
  if (hubSeniority === "junior") return "junior";
  if (hubSeniority === "manager") return "manager";
  if (hubSeniority === "cae") return "executive";
  return "senior";
}

interface InterviewProSuiteWorkspaceProps {
  activePillar: ProSuitePillarKey;
  onChangePillar: (pillar: ProSuitePillarKey) => void;
  activeSectorId?: string;
  activeSectorTitle?: string;
  selectedSeniority?: "all" | "junior" | "senior" | "manager" | "cae";
  selectedSeniorityLabel?: string;
  hubMasteryPercent?: number;
}

export default function InterviewProSuiteWorkspace({
  activePillar,
  onChangePillar,
  activeSectorId = "retail_commerce",
  activeSectorTitle = "قطاع التجزئة والتجارة",
  selectedSeniority = "all",
  selectedSeniorityLabel = "جميع المستويات",
  hubMasteryPercent = 0,
}: InterviewProSuiteWorkspaceProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackCategory>("internal_audit");
  const [selectedLevel, setSelectedLevel] = useState<SeniorityLevel>(() =>
    mapHubSeniorityToTrackLevel(selectedSeniority)
  );

  useEffect(() => {
    setSelectedLevel(mapHubSeniorityToTrackLevel(selectedSeniority));
  }, [selectedSeniority]);

  // Sub-views inside grouped pillars
  const [tracksSubTab, setTracksSubTab] = useState<"portal" | "star_bank" | "cases">("portal");
  const [careerSubTab, setCareerSubTab] = useState<"plan" | "skills">("plan");
  const [rolePlaySubTab, setRolePlaySubTab] = useState<RolePlaySubTab>("simulation");
  const [simTopicPrompt, setSimTopicPrompt] = useState<string | undefined>(undefined);

  // Average RolePlay Score for Radar sync
  const [rolePlaySessions, setRolePlaySessions] = useState(() => loadStoredProSessions());
  const avgRolePlayScore = useMemo(() => {
    if (!rolePlaySessions.length) return undefined;
    const sum = rolePlaySessions.reduce((acc, s) => acc + Number(s.score || 0), 0);
    return Number((sum / rolePlaySessions.length).toFixed(1));
  }, [rolePlaySessions]);

  // Persistent Career Plan
  const [careerPlan, setCareerPlanState] = useState<CareerDevelopmentPlan>(() =>
    loadStoredCareerPlan()
  );
  const handleUpdateCareerPlan = (updated: CareerDevelopmentPlan) => {
    setCareerPlanState(updated);
    saveStoredCareerPlan(updated);
  };

  const launchSimulation = (topic: string, track?: TrackCategory) => {
    if (track) setSelectedTrack(track);
    setRolePlaySubTab("simulation");
    setSimTopicPrompt(topic);
    onChangePillar("pro_roleplay_lab");
  };

  const handlePlanNavigateTab = (tab: TabMode) => {
    switch (tab) {
      case "annual_plan":
        setCareerSubTab("plan");
        onChangePillar("pro_career_plan");
        break;
      case "skills_framework":
        setCareerSubTab("skills");
        onChangePillar("pro_career_plan");
        break;
      case "audit_guide_bank":
        onChangePillar("pro_audit_guide");
        break;
      case "tracks":
        setTracksSubTab("portal");
        onChangePillar("pro_tracks_star");
        break;
      case "questions":
        setTracksSubTab("star_bank");
        onChangePillar("pro_tracks_star");
        break;
      case "case_studies":
        setTracksSubTab("cases");
        onChangePillar("pro_tracks_star");
        break;
      case "readiness":
        onChangePillar("pro_readiness_radar");
        break;
      case "simulation":
        setRolePlaySubTab("simulation");
        onChangePillar("pro_roleplay_lab");
        break;
      case "standards":
        setRolePlaySubTab("standards");
        onChangePillar("pro_roleplay_lab");
        break;
      case "cia_quiz":
        setRolePlaySubTab("cia_quiz");
        onChangePillar("pro_roleplay_lab");
        break;
      case "history":
        setRolePlaySubTab("history");
        onChangePillar("pro_roleplay_lab");
        break;
      case "cae_mindset":
        onChangePillar("pro_cae_mindset");
        break;
      case "prep_tools_suite":
        onChangePillar("pro_prep_tools");
        break;
      default:
        break;
    }
  };

  const activeMeta =
    PRO_SUITE_PILLARS.find((p) => p.key === activePillar) || PRO_SUITE_PILLARS[0];
  const ActiveIcon = activeMeta.icon;

  return (
    <div className="space-y-4" dir="rtl">
      {/* شريط مدمج هادئ (طبقة واحدة فقط): اسم المختبر + السياق الموحد + التوجيه الوظيفي + محوّل منسدل سريع */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-l from-emerald-50/70 via-white to-sky-50/50 border border-emerald-200/90 shadow-2xs space-y-2 print:hidden">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center shrink-0">
              <ActiveIcon className="w-4 h-4 text-emerald-800" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm sm:text-base font-black text-slate-950 truncate">
                  {activeMeta.shortLabel}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-white border border-sky-200 text-[11px] font-bold text-sky-900">
                  {activeSectorTitle} • {selectedSeniorityLabel}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
                <Info className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>{PILLAR_ROLE_GUIDANCE[activePillar]}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="pro-pillar-select" className="text-[11px] font-bold text-slate-600 hidden sm:inline">
              تبديل المختبر:
            </label>
            <select
              id="pro-pillar-select"
              value={activePillar}
              onChange={(e) => onChangePillar(e.target.value as ProSuitePillarKey)}
              className="h-9 px-3 rounded-xl bg-white border-2 border-emerald-300 text-xs font-black text-slate-950 cursor-pointer focus:outline-none focus:border-emerald-500"
            >
              {PRO_SUITE_PILLARS.map((pillar, idx) => (
                <option key={pillar.key} value={pillar.key}>
                  {idx + 1}. {pillar.shortLabel} ({pillar.badgeText})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* محتوى الركن النشط */}
      {activePillar === "pro_prep_tools" && (
        <InterviewPreparationToolsSuite
          activeSectorTitle={activeSectorTitle}
          selectedSeniorityLabel={selectedSeniorityLabel}
        />
      )}

      {activePillar === "pro_readiness_radar" && (
        <InterviewReadinessRadar
          selectedTrack={selectedTrack}
          selectedLevel={selectedLevel}
          activeSectorId={activeSectorId}
          activeSectorTitle={activeSectorTitle}
          hubMasteryPercent={hubMasteryPercent}
          avgRolePlayScore={avgRolePlayScore}
        />
      )}

      {activePillar === "pro_roleplay_lab" && (
        <ExecutiveRolePlayAndQuizLab
          initialSubTab={rolePlaySubTab}
          initialTrack={selectedTrack}
          initialLevel={selectedLevel}
          initialTopicPrompt={simTopicPrompt}
          activeSectorTitle={activeSectorTitle}
          selectedSeniorityLabel={selectedSeniorityLabel}
          onSessionsChange={setRolePlaySessions}
        />
      )}

      {activePillar === "pro_cae_mindset" && (
        <CAEMindsetExplorer
          onStartConsultation={(topic) =>
            launchSimulation(
              topic || "ناقش كيف تطبق عقلية كبير المدققين في كشف الأسباب الجذرية",
              "internal_audit"
            )
          }
        />
      )}

      {activePillar === "pro_tracks_star" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 flex-wrap p-2 rounded-2xl bg-white border border-slate-200">
            <button
              type="button"
              onClick={() => setTracksSubTab("portal")}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
                tracksSubTab === "portal"
                  ? "bg-emerald-100 text-emerald-950 border border-emerald-300"
                  : "text-slate-700 hover:bg-slate-50"
              )}
            >
              <Compass className="w-4 h-4 text-emerald-700" />
              <span>بوابة المسارات التخصصية (8 مسارات)</span>
            </button>
            <button
              type="button"
              onClick={() => setTracksSubTab("star_bank")}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
                tracksSubTab === "star_bank"
                  ? "bg-sky-100 text-sky-950 border border-sky-300"
                  : "text-slate-700 hover:bg-slate-50"
              )}
            >
              <BookOpen className="w-4 h-4 text-sky-700" />
              <span>بنك الأسئلة التخصصي (نموذج STAR + 100 GRC)</span>
            </button>
            <button
              type="button"
              onClick={() => setTracksSubTab("cases")}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
                tracksSubTab === "cases"
                  ? "bg-amber-100 text-amber-950 border border-amber-300"
                  : "text-slate-700 hover:bg-slate-50"
              )}
            >
              <FileText className="w-4 h-4 text-amber-700" />
              <span>محاكي الحالات العملية الموقّتة (30 دقيقة)</span>
            </button>
          </div>

          {tracksSubTab === "portal" && (
            <InterviewTracksPortal
              selectedTrack={selectedTrack}
              selectedLevel={selectedLevel}
              onSelectTrack={setSelectedTrack}
              onSelectLevel={setSelectedLevel}
              onStartPractice={() => setTracksSubTab("star_bank")}
              onStartCaseStudy={() => setTracksSubTab("cases")}
            />
          )}

          {tracksSubTab === "star_bank" && (
            <SpecializedQuestionBank
              initialDomain={selectedTrack}
              initialLevel={selectedLevel}
              onStartSimulationWithQuestion={(qText, trackId) =>
                launchSimulation(qText, trackId)
              }
            />
          )}

          {tracksSubTab === "cases" && (
            <CaseStudySimulator
              initialTrack={selectedTrack}
              onStartSimulation={(caseTitle, trackId) =>
                launchSimulation(`دراسة حالة ومناقشة تنفيذية حول: ${caseTitle}`, trackId)
              }
            />
          )}
        </div>
      )}

      {activePillar === "pro_audit_guide" && (
        <InternalAuditInterviewGuideBank
          initialSeniorityLevel={selectedLevel === "executive" ? "cae" : selectedLevel}
          onStartSimulation={(qText) => launchSimulation(qText, "internal_audit")}
          onStartAiSimulation={(title, prompt) =>
            launchSimulation(`${title}: ${prompt}`, "internal_audit")
          }
        />
      )}

      {activePillar === "pro_career_plan" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 flex-wrap p-2 rounded-2xl bg-white border border-slate-200">
            <button
              type="button"
              onClick={() => setCareerSubTab("plan")}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
                careerSubTab === "plan"
                  ? "bg-emerald-100 text-emerald-950 border border-emerald-300"
                  : "text-slate-700 hover:bg-slate-50"
              )}
            >
              <Target className="w-4 h-4 text-emerald-700" />
              <span>لوحة خطة التطوير السنوية و90 يوماً (APDP)</span>
            </button>
            <button
              type="button"
              onClick={() => setCareerSubTab("skills")}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
                careerSubTab === "skills"
                  ? "bg-sky-100 text-sky-950 border border-sky-300"
                  : "text-slate-700 hover:bg-slate-50"
              )}
            >
              <PieChart className="w-4 h-4 text-sky-700" />
              <span>منظومة الـ 17 كفاءة والتقييم الذاتي</span>
            </button>
          </div>

          {careerSubTab === "plan" ? (
            <AnnualCareerPlanManager
              plan={careerPlan}
              onUpdatePlan={handleUpdateCareerPlan}
              onNavigateTab={handlePlanNavigateTab}
            />
          ) : (
            <ComprehensiveSkillsFramework
              plan={careerPlan}
              onUpdatePlan={handleUpdateCareerPlan}
              onNavigateTab={handlePlanNavigateTab}
            />
          )}
        </div>
      )}
    </div>
  );
}
