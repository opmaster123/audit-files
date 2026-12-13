import { IndustryType } from './economicActivities';

export interface FacilityPattern {
  pattern: string;
  features: string;
  bestFor: string;
}

export interface ValueChainStep {
  step: string;
  inputs: string;
  process: string;
  outputs: string;
  kpi: string;
}

export interface CostStructureItem {
  category: string;
  percentage: number;
  drivers: string;
  controlMechanism: string;
}

export interface RegulatoryItem {
  body: string;
  license: string;
  requirement: string;
  validity: string;
}

export interface GlossaryTerm {
  term: string;
  termAr: string;
  definition: string;
}

export interface OrgChartRole {
  title: string;
  reportsTo: string;
  headcount: string;
  coreResponsibility: string;
  decisionScope: string;
}

export interface DoaItem {
  decision: string;
  level1_lineManager: string;
  level2_gm: string;
  level3_coo: string;
  level4_board: string;
}

export interface StandingCommittee {
  name: string;
  frequency: string;
  chair: string;
  mandate: string;
}

export interface SopItem {
  code: string;
  title: string;
  objective: string;
  scope: string;
  owner: string;
  keySteps: string[];
  criticalControl: string;
}

export interface ChecklistQuestion {
  id: string;
  text: string;
  standard: string;
  critical: boolean;
}

export interface ChecklistItem {
  code: string;
  title: string;
  frequency: string;
  inspector: string;
  items: ChecklistQuestion[];
}

export interface KpiDictionaryItem {
  code: string;
  name: string;
  formula: string;
  frequency: string;
  target: string;
  owner: string;
}

export interface CopqItem {
  category: string;
  description: string;
  impactPct: string;
  reductionLever: string;
}

export interface BottleneckItem {
  issue: string;
  symptoms: string;
  rootCauses: string[];
  recommendedAction: string;
}

export interface RiskMatrixItem {
  riskCode: string;
  description: string;
  likelihood: 'high' | 'medium' | 'low';
  impact: 'critical' | 'high' | 'medium';
  mitigation: string;
  contingency: string;
}

export interface EarlyWarningItem {
  signal: string;
  whatItMeans: string;
  immediateAction: string;
}

export interface DefenseLineItem {
  line: string;
  role: string;
  focus: string;
}

export interface MeetingItem {
  type: string;
  cadence: string;
  duration: string;
  attendees: string[];
  agenda: string[];
  output: string;
}

export interface FormItem {
  code: string;
  name: string;
  purpose: string;
  frequency: string;
  fields: string[];
}

export interface CrisisLevelItem {
  level: string;
  criteria: string;
  responseTeam: string;
  lead: string;
}

export interface ScenarioPlanItem {
  scenario: string;
  immediateActions: string[];
  fallback: string;
  communications: string;
}

export interface Coo90DayItem {
  phase: string;
  timeframe: string;
  keyActions: string[];
  milestone: string;
}

export interface ImpactEffortItem {
  initiative: string;
  impact: 'high' | 'medium';
  effort: 'low' | 'medium' | 'high';
  priority: string;
}

export interface MaturityLevelItem {
  level: number;
  name: string;
  characteristics: string;
  requirementsToAdvance: string;
}

export interface RoadmapQuarterItem {
  quarter: string;
  theme: string;
  majorDeliverables: string[];
}

export interface CooVerificationQuestion {
  category: string;
  question: string;
  goodAnswerIndicators: string;
  redFlags: string;
}

export interface SectorOperationalManual {
  industry: IndustryType;
  sectorTitle: string;
  sectorBadge: string;
  sectorCodePrefix: string;
  executiveSummary: string;
  chapter1_natureAndValueChain: {
    managerialDistinctions: string[];
    facilityPatterns: FacilityPattern[];
    valueChainSteps: ValueChainStep[];
    costStructure: CostStructureItem[];
    regulatoryFramework: RegulatoryItem[];
    glossary: GlossaryTerm[];
  };
  chapter2_governanceAndDOA: {
    orgChartRoles: OrgChartRole[];
    doaMatrix: DoaItem[];
    standingCommittees: StandingCommittee[];
    groupGovernancePrinciples: string[];
  };
  chapter3_sops: SopItem[];
  chapter4_checklists: ChecklistItem[];
  chapter5_kpisAndOEE: {
    oeeExplanation: {
      formula: string;
      availability: string;
      performance: string;
      quality: string;
      benchmark: string;
    };
    kpiDictionary: KpiDictionaryItem[];
    copqBreakdown: CopqItem[];
  };
  chapter6_challengesAndRCA: {
    bottlenecks: BottleneckItem[];
    rcaMethods: { method: string; description: string; templateExample: string }[];
  };
  chapter7_risksAndEarlyWarnings: {
    riskMatrix: RiskMatrixItem[];
    earlyWarnings: EarlyWarningItem[];
  };
  chapter8_auditAndDefense: {
    threeLinesOfDefense: DefenseLineItem[];
    auditSchedules: { auditType: string; frequency: string; scope: string; closureSla: string }[];
    escalationMatrix: { severity: string; timeline: string; notify: string; action: string }[];
  };
  chapter9_meetingsCadence: {
    meetings: MeetingItem[];
    effectiveMeetingRules: string[];
  };
  chapter10_forms: FormItem[];
  chapter11_crisisAndBCP: {
    crisisLevels: CrisisLevelItem[];
    scenarioPlans: ScenarioPlanItem[];
  };
  chapter12_continuousImprovement: {
    coo90DayPlan: Coo90DayItem[];
    impactEffortMatrix: ImpactEffortItem[];
    maturityModel: MaturityLevelItem[];
    twelveMonthRoadmap: RoadmapQuarterItem[];
    cooVerificationQuestions: CooVerificationQuestion[];
  };
}
