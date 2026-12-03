import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

// --- Types & Interfaces ---
export interface SavedInterviewSession {
  id: string;
  date: string;
  role: string;
  persona: string;
  domain: string;
  score: number;
  questionsCount: number;
  readinessStatus: "جاهز للتنفيذ" | "مستعد مع توصيات" | "بحاجة للتطوير";
  strengths: string[];
  improvements: string[];
  coveredStandards: string[];
  frameworkCoverage: {
    iia2024: number;
    coso: number;
    threeLines: number;
    localGovernance: number;
  };
  summary: string;
}

export interface CPEQuizResult {
  subject: string;
  score: number;
  date: string;
}

export interface CPEProgressData {
  traineeName: string;
  startDate: string;
  endDate: string;
  earnedHours: number;
  targetHours: number;
  completedQuizzes: CPEQuizResult[];
}

export interface TargetAudienceProgress {
  selectedAudienceTab: string;
  completedTracks: string[];
  simulatorOutputs: Record<string, unknown>;
}

export interface AdaptiveVerdict {
  date: string;
  score: number;
  level: "مبتدئ (Fresh Graduate)" | "متوسط (Mid Professional)" | "خبير / تنفيذي (Senior/Executive)";
  recommendedTrack: string;
  recommendedModules: string[];
  strengths: string[];
  growthAreas: string[];
}

export interface UserProgressContextType {
  // CPE Data
  cpeData: CPEProgressData;
  updateCPEProfile: (name: string, startDate: string, endDate: string) => void;
  addCompletedCPEQuiz: (subject: string, score: number) => void;
  awardStageCPEHours: (stageNumber: number, stageTitle: string, score: number, cpeHours?: number) => void;
  
  // Interview History
  interviewSessions: SavedInterviewSession[];
  saveInterviewSession: (session: SavedInterviewSession) => void;

  // Target Audiences
  audienceProgress: TargetAudienceProgress;
  setAudienceTab: (tab: string) => void;
  saveSimulatorOutput: (key: string, data: unknown) => void;
  markTrackCompleted: (trackId: string) => void;

  // Adaptive Diagnostic Verdict
  adaptiveVerdict: AdaptiveVerdict | null;
  saveAdaptiveVerdict: (verdict: AdaptiveVerdict) => void;

  // Utilities
  resetAllProgress: () => void;
}

const STORAGE_KEYS = {
  CPE: "khatta_cpe_progress_v1",
  INTERVIEW: "khatta_interview_history_v1",
  AUDIENCES: "khatta_audience_progress_v1",
  ADAPTIVE: "khatta_adaptive_verdict_v1",
};

const defaultCPE: CPEProgressData = {
  traineeName: "أحمد العتيبي",
  startDate: "2024-05-01",
  endDate: new Date().toISOString().split("T")[0],
  earnedHours: 32,
  targetHours: 40,
  completedQuizzes: [
    { subject: "أخلاقيات المهنة للمراجعين الداخليين 2024", score: 100, date: "2024-05-15" },
  ],
};

const defaultInterviewSessions: SavedInterviewSession[] = [
  {
    id: "sess-2026-001",
    date: "2026-08-28 14:30",
    role: "مدير مراجعة داخلية (Audit Manager)",
    persona: "الرئيس التنفيذي للمراجعة الداخلية (CAE)",
    domain: "الحوكمة والمخاطر والرقابة (GRC & COSO)",
    score: 9.2,
    questionsCount: 5,
    readinessStatus: "جاهز للتنفيذ",
    strengths: [
      "إلمام استثنائي بمعايير IIA 2024 ومكونات COSO الخمسة.",
      "تطبيق ممتاز لأحكام التبعية التنظيمية المزدوجة ولائحة لجنة المراجعة المحلية.",
      "قدرة عالية على توثيق الأسباب الجذرية واستخدام نموذج 5C."
    ],
    improvements: [
      "تعزيز الاستشهاد بأرقام مواد لائحة الحوكمة المحلية في تقارير المراجعة.",
      "توضيح أطر قياس القيمة المضافة لخدمات المراجعة الاستشارية."
    ],
    coveredStandards: [
      "المعيار 1.1",
      "المعيار 7.1",
      "عنصر COSO 1",
      "لائحة الحوكمة المحلية"
    ],
    frameworkCoverage: {
      iia2024: 95,
      coso: 90,
      threeLines: 92,
      localGovernance: 94
    },
    summary: "أداء تنفيذي رفيع المستوى يعكس كفاءة عالية في إدارة مقابلات لجان المراجعة والقيادة الاستراتيجية وفق الأطر العالمية والمحلية."
  }
];

const defaultAudience: TargetAudienceProgress = {
  selectedAudienceTab: "graduates",
  completedTracks: [],
  simulatorOutputs: {},
};

const UserProgressContext = createContext<UserProgressContextType | undefined>(undefined);

export function UserProgressProvider({ children }: { children: ReactNode }) {
  // 1. CPE Progress State
  const [cpeData, setCpeData] = useState<CPEProgressData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CPE);
      return stored ? JSON.parse(stored) : defaultCPE;
    } catch {
      return defaultCPE;
    }
  });

  // 2. Interview Sessions History State
  const [interviewSessions, setInterviewSessions] = useState<SavedInterviewSession[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.INTERVIEW);
      return stored ? JSON.parse(stored) : defaultInterviewSessions;
    } catch {
      return defaultInterviewSessions;
    }
  });

  // 3. Target Audiences Progress State
  const [audienceProgress, setAudienceProgress] = useState<TargetAudienceProgress>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.AUDIENCES);
      return stored ? JSON.parse(stored) : defaultAudience;
    } catch {
      return defaultAudience;
    }
  });

  // 4. Adaptive Verdict State
  const [adaptiveVerdict, setAdaptiveVerdict] = useState<AdaptiveVerdict | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ADAPTIVE);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  // Persistence Effects
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CPE, JSON.stringify(cpeData));
    } catch (e) {
      console.warn("Failed to persist CPE progress to localStorage", e);
    }
  }, [cpeData]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INTERVIEW, JSON.stringify(interviewSessions));
    } catch (e) {
      console.warn("Failed to persist Interview sessions to localStorage", e);
    }
  }, [interviewSessions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.AUDIENCES, JSON.stringify(audienceProgress));
    } catch (e) {
      console.warn("Failed to persist Audience progress to localStorage", e);
    }
  }, [audienceProgress]);

  useEffect(() => {
    try {
      if (adaptiveVerdict) {
        localStorage.setItem(STORAGE_KEYS.ADAPTIVE, JSON.stringify(adaptiveVerdict));
      }
    } catch (e) {
      console.warn("Failed to persist Adaptive Verdict to localStorage", e);
    }
  }, [adaptiveVerdict]);

  // Actions
  const updateCPEProfile = (traineeName: string, startDate: string, endDate: string) => {
    setCpeData(prev => ({ ...prev, traineeName, startDate, endDate }));
  };

  const addCompletedCPEQuiz = (subject: string, score: number) => {
    const newQuiz: CPEQuizResult = {
      subject,
      score,
      date: new Date().toISOString().split("T")[0],
    };
    setCpeData(prev => ({
      ...prev,
      earnedHours: Math.min(prev.earnedHours + 4, 40),
      completedQuizzes: [newQuiz, ...prev.completedQuizzes.filter(q => q.subject !== subject)],
    }));
  };

  const awardStageCPEHours = (stageNumber: number, stageTitle: string, score: number, cpeHours: number = 3) => {
    const subject = `خريطة المراجعة - المحطة ${stageNumber}: ${stageTitle}`;
    const newQuiz: CPEQuizResult = {
      subject,
      score,
      date: new Date().toISOString().split("T")[0],
    };
    setCpeData(prev => {
      const alreadyLogged = prev.completedQuizzes.some(q => q.subject === subject);
      const hoursToAdd = alreadyLogged ? 0 : cpeHours;
      return {
        ...prev,
        earnedHours: Math.min(prev.earnedHours + hoursToAdd, 40),
        completedQuizzes: [newQuiz, ...prev.completedQuizzes.filter(q => q.subject !== subject)],
      };
    });
  };

  const saveInterviewSession = (session: SavedInterviewSession) => {
    setInterviewSessions(prev => [session, ...prev.filter(s => s.id !== session.id)]);
  };

  const setAudienceTab = (selectedAudienceTab: string) => {
    setAudienceProgress(prev => ({ ...prev, selectedAudienceTab }));
  };

  const saveSimulatorOutput = (key: string, data: unknown) => {
    setAudienceProgress(prev => ({
      ...prev,
      simulatorOutputs: { ...prev.simulatorOutputs, [key]: data },
    }));
  };

  const markTrackCompleted = (trackId: string) => {
    setAudienceProgress(prev => ({
      ...prev,
      completedTracks: prev.completedTracks.includes(trackId) ? prev.completedTracks : [...prev.completedTracks, trackId],
    }));
  };

  const saveAdaptiveVerdict = (verdict: AdaptiveVerdict) => {
    setAdaptiveVerdict(verdict);
  };

  const resetAllProgress = () => {
    localStorage.removeItem(STORAGE_KEYS.CPE);
    localStorage.removeItem(STORAGE_KEYS.INTERVIEW);
    localStorage.removeItem(STORAGE_KEYS.AUDIENCES);
    localStorage.removeItem(STORAGE_KEYS.ADAPTIVE);
    setCpeData(defaultCPE);
    setInterviewSessions(defaultInterviewSessions);
    setAudienceProgress(defaultAudience);
    setAdaptiveVerdict(null);
  };

  return (
    <UserProgressContext.Provider
      value={{
        cpeData,
        updateCPEProfile,
        addCompletedCPEQuiz,
        awardStageCPEHours,
        interviewSessions,
        saveInterviewSession,
        audienceProgress,
        setAudienceTab,
        saveSimulatorOutput,
        markTrackCompleted,
        adaptiveVerdict,
        saveAdaptiveVerdict,
        resetAllProgress,
      }}
    >
      {children}
    </UserProgressContext.Provider>
  );
}

export function useUserProgress() {
  const context = useContext(UserProgressContext);
  if (!context) {
    throw new Error("useUserProgress must be used within a UserProgressProvider");
  }
  return context;
}
