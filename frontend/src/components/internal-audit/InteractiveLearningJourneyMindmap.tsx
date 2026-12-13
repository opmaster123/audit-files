// src/components/internal-audit/InteractiveLearningJourneyMindmap.tsx
// Comprehensive Interactive Learning Journey Mindmap & Tree Explorer
// Features horizontal curved Bézier SVG connectors,
// multi-tier interactive expansion (Root -> 11 Educational Stages -> Categories -> Concrete Deliverables),
// Map Key / Legend (مفتاح الخريطة), pan/zoom canvas, search/filtering, and direct stage navigation.

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { ENABLE_CERTIFICATE_FEATURE } from "@/config/featureFlags";
import {
  Zap,
  Search,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookOpen,
  FileText,
  Wrench,
  Shield,
  GraduationCap,
  ArrowLeft,
  Target,
  Rocket,
  CheckSquare,
  Eye,
  EyeOff,
  SlidersHorizontal,
  Compass,
  FileCheck,
  Building2,
  Briefcase,
  Layers,
  ChevronDown,
  ChevronUp,
  X,
  Cpu,
  Brain,
  MessageSquare,
  TrendingUp,
  Award,
  HelpCircle,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import { TRAINEE_STEPS_ROADMAP, TraineeRoadmapStep } from "@/data/internalAuditMapContent";
import { loadAllStagesPedagogicalData, StagePedagogicalContent } from "@/data/stagePedagogicalData";
import { STAGE_EVALUATION_QUIZZES } from "@/data/stageEvaluationQuizzesData";

export type MindmapNodeCategory =
  | "root"
  | "stage"
  | "axes"
  | "steps"
  | "templates"
  | "case_study"
  | "tools"
  | "quiz"
  | "leaf";

export interface MindmapNodeItem {
  id: string;
  title: string;
  subTitle?: string;
  badge?: string;
  category: MindmapNodeCategory;
  stageNumber?: number;
  subTab?: string;
  description?: string;
  deliverable?: string;
  xpAward?: number;
  format?: string;
  icon?: React.ElementType;
  children?: MindmapNodeItem[];
}

interface ConnectorLine {
  id: string;
  parentId: string;
  childId: string;
  pathD: string;
}

interface InteractiveLearningJourneyMindmapProps {
  id?: string;
  activeStageNumber?: number;
  onSelectStage?: (stageNumber: number, subTab?: string) => void;
  className?: string;
  defaultTreeMode?: "axes" | "stages" | "program";
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  defaultExpanded?: boolean;
}

export default function InteractiveLearningJourneyMindmap({
  id = "learning-journey-interactive-mindmap",
  activeStageNumber = 1,
  onSelectStage,
  className,
  defaultTreeMode = "stages",
  isExpanded: controlledExpanded,
  onToggleExpand,
  defaultExpanded = true
}: InteractiveLearningJourneyMindmapProps) {
  // Expand / Collapse state (مفتاح إخفاء وتشغيل خريطة التعلم)
  const [internalExpanded, setInternalExpanded] = useState<boolean>(defaultExpanded);
  const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;

  const handleToggleExpand = () => {
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setInternalExpanded(prev => !prev);
    }
  };

  // Tree mode: "stages" (مفتاح خريطة المراحل الـ 11 التفاعلية) | "axes" (محاور المسار التدريبي الستة)
  const [treeMode, setTreeMode] = useState<"axes" | "stages" | "program">(defaultTreeMode);

  // View mode: "mindmap" (Horizontal canvas with curved Bézier connectors) | "grid" (Structured responsive cards)
  const [viewMode, setViewMode] = useState<"mindmap" | "grid">("mindmap");

  // Direction: "ltr" (root on left, branches right - like reference screenshot) | "rtl" (root on right, branches left)
  const [direction, setDirection] = useState<"ltr" | "rtl">("rtl");

  // Canvas Pan & Zoom State
  const [zoom, setZoom] = useState<number>(0.85);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 20, y: 24 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  // Expanded Nodes Set:
  // For "stages": Root + active stage (e.g. stage-1) AND all 5 categories of that active stage are expanded by default!
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(() => {
    if (defaultTreeMode === "program") {
      return new Set<string>(["program-root", "prog-nonprofit", "prog-np-targets"]);
    }
    if (defaultTreeMode === "axes") {
      return new Set<string>(["axes-root", "axis-governance"]);
    }
    const initialStage = activeStageNumber || 1;
    return new Set<string>([
      "stages-root",
      `stage-${initialStage}`,
      `stage-${initialStage}-axes`
    ]);
  });

  const [allStageData, setAllStageData] = useState<Record<number, StagePedagogicalContent>>({});

  useEffect(() => {
    let cancelled = false;
    loadAllStagesPedagogicalData().then((data) => {
      if (!cancelled) setAllStageData(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Selected Node for Detail Lightbox Dialog
  const [selectedDetailNode, setSelectedDetailNode] = useState<MindmapNodeItem | null>(null);

  // SVG Connector Lines
  const [connectorLines, setConnectorLines] = useState<ConnectorLine[]>([]);

  // DOM Refs
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const innerCanvasRef = useRef<HTMLDivElement>(null);

  // Synchronize when activeStageNumber changes from parent
  useEffect(() => {
    if (activeStageNumber && treeMode === "stages") {
      setExpandedNodes(prev => {
        const next = new Set(prev);
        next.add("stages-root");
        next.add(`stage-${activeStageNumber}`);
        next.add(`stage-${activeStageNumber}-axes`);
        return next;
      });
    }
  }, [activeStageNumber, treeMode]);

  // =========================================================================
  // TREE 1: COMPLETE 11-STAGE PEDAGOGICAL ROADMAP TREE (مفتاح الخريطة للمراحل الـ 11)
  // Root -> 11 Stages (Blue pills) -> Categories (Axes, Steps, Templates, Case, Tools) -> Deliverable Leaves
  // =========================================================================
  const stagesMindmapTree: MindmapNodeItem = useMemo(() => {
    const stageNodes: MindmapNodeItem[] = TRAINEE_STEPS_ROADMAP.map((step: TraineeRoadmapStep) => {
      const stageNum = step.stepNumber;
      const pedData: StagePedagogicalContent | undefined = allStageData[stageNum];
      const stageCategories: MindmapNodeItem[] = [];

      // 1. Specialized Axes
      if (step.specializedAxes && step.specializedAxes.length > 0) {
        stageCategories.push({
          id: `stage-${stageNum}-axes`,
          title: "المحاور التخصصية الأربعة",
          subTitle: "الأركان المهنية المعتمدة للمرحلة",
          badge: `${step.specializedAxes.length} محاور`,
          category: "axes",
          stageNumber: stageNum,
          subTab: "axes",
          icon: BookOpen,
          children: step.specializedAxes.map((axis, aIdx) => ({
            id: `stage-${stageNum}-axis-${aIdx + 1}`,
            title: axis.title,
            subTitle: axis.subtitle,
            description: (axis as { description?: string }).description || axis.subtitle,
            deliverable: axis.deliverable,
            xpAward: 50,
            badge: "50 XP",
            category: "leaf",
            stageNumber: stageNum,
            subTab: "axes",
            icon: CheckSquare
          }))
        });
      }

      // 2. Execution Steps
      if (pedData?.executionSteps && pedData.executionSteps.length > 0) {
        stageCategories.push({
          id: `stage-${stageNum}-steps`,
          title: "خطوات التنفيذ الميدانية",
          subTitle: "منهجية الفحص والتطبيق العملي",
          badge: `${pedData.executionSteps.length} خطوات`,
          category: "steps",
          stageNumber: stageNum,
          subTab: "steps",
          icon: Layers,
          children: pedData.executionSteps.map((s) => ({
            id: `stage-${stageNum}-step-${s.stepNumber}`,
            title: `${s.stepNumber}. ${s.title}`,
            subTitle: s.action || (s as any).actionRequired || "",
            description: s.detailedExplanation || (s as any).description || s.action || "",
            deliverable: s.deliverable || s.action || (s as any).actionRequired || "",
            badge: s.deliverable ? `مخرج: ${s.deliverable.slice(0, 22)}...` : "خطوة فحص",
            category: "leaf",
            stageNumber: stageNum,
            subTab: "steps",
            icon: Target
          }))
        });
      }

      // 3. Templates & Workpapers
      if (pedData?.templates && pedData.templates.length > 0) {
        stageCategories.push({
          id: `stage-${stageNum}-templates`,
          title: "النماذج وأوراق العمل المعتمدة",
          subTitle: "قوالب التوثيق والفحص التنفيذي",
          badge: `${pedData.templates.length} نماذج`,
          category: "templates",
          stageNumber: stageNum,
          subTab: "templates",
          icon: FileText,
          children: pedData.templates.map((tmpl) => ({
            id: `stage-${stageNum}-tmpl-${tmpl.id}`,
            title: tmpl.title || (tmpl as any).name || "نموذج معتمد",
            subTitle: tmpl.category || (tmpl as any).type || "قالب عمل",
            description: tmpl.description,
            deliverable: tmpl.downloadFileName || (tmpl as any).downloadUrl || "",
            format: tmpl.format || "DOCX",
            badge: tmpl.format || "قالب معتمد",
            category: "leaf",
            stageNumber: stageNum,
            subTab: "templates",
            icon: FileCheck
          }))
        });
      }

      // 4. Case Study
      if (pedData?.caseStudy) {
        const cs = pedData.caseStudy;
        stageCategories.push({
          id: `stage-${stageNum}-case`,
          title: "الحالة الواقعية والحل النموذجي",
          subTitle: `${cs.organizationType || 'مؤسسة وطنية'} • ${cs.sector || 'قطاع الأعمال'}`,
          badge: "حالة معتمدة",
          category: "case_study",
          stageNumber: stageNum,
          subTab: "case_study",
          icon: Briefcase,
          children: [
            {
              id: `stage-${stageNum}-case-scenario`,
              title: cs.title,
              subTitle: `القطاع: ${cs.sector}`,
              description: cs.scenarioText || (cs as any).scenario || "",
              deliverable: cs.modelSolution?.actionPlan || (cs as any).finalOutcome || "",
              badge: "السيناريو والمهام",
              category: "leaf",
              stageNumber: stageNum,
              subTab: "case_study",
              icon: Building2
            },
            {
              id: `stage-${stageNum}-case-solution`,
              title: "الحل النموذجي وجذر المشكلة (Root Cause)",
              subTitle: cs.modelSolution?.keyTakeaway || cs.title || "",
              description: cs.modelSolution?.rootCause || (cs as any).investigationProcess?.[0] || "",
              deliverable: cs.modelSolution?.actionPlan || (cs as any).finalOutcome || "",
              badge: "خطة المعالجة",
              category: "leaf",
              stageNumber: stageNum,
              subTab: "case_study",
              icon: CheckSquare
            }
          ]
        });
      }

      // 5. Simulators & Live Tools
      if (pedData?.linkedLiveTools && pedData.linkedLiveTools.length > 0) {
        stageCategories.push({
          id: `stage-${stageNum}-tools`,
          title: "المحاكيات والأدوات التفاعلية",
          subTitle: "مختبر التطبيق الذكي الحي",
          badge: `${pedData.linkedLiveTools.length} أدوات`,
          category: "tools",
          stageNumber: stageNum,
          subTab: "tools",
          icon: Wrench,
          children: pedData.linkedLiveTools.map((tool) => ({
            id: `stage-${stageNum}-tool-${tool.id}`,
            title: tool.title,
            subTitle: tool.description,
            description: tool.description,
            deliverable: tool.path,
            badge: tool.badge,
            category: "leaf",
            stageNumber: stageNum,
            subTab: "tools",
            icon: Layers
          }))
        });
      }

      // 6. Advanced Level Switch & Specialized Tracks (مفتاح المستوى المتقدم [اختياري] ⚡)
      stageCategories.push({
        id: `stage-${stageNum}-advanced`,
        title: "مفتاح المستوى المتقدم [اختياري] ⚡",
        subTitle: "المسارات الإثرائية المعمقة للمحترفين وكبار مراجعي الحسابات",
        badge: "المستوى المتقدم [اختياري] ⚡",
        category: "axes",
        stageNumber: stageNum,
        subTab: "deep_dive",
        icon: Zap,
        children: (step.specializedAxes && step.specializedAxes.length > 0
          ? step.specializedAxes
          : [
              { title: "التحليلات الرقابية المعمقة", subtitle: "تطبيقات متقدمة في فحص الأنظمة والضوابط", deliverable: "بروتوكول رقابي متقدم" },
              { title: "الحوكمة الاستراتيجية والارتباط التنفيذي", subtitle: "إدارة العلاقات مع الإدارة العليا ولجنة المراجعة", deliverable: "مذكرة استراتيجية تنفيذية" },
              { title: "التقنيات الحديثة والأتمتة", subtitle: "استخدام الأدوات الرقمية والذكاء الاصطناعي في الفحص", deliverable: "شفرات ومسارات فحص مؤتمتة" },
              { title: "قياس الأثر والقيمة المضافة", subtitle: "حساب العائد على استثمار نشاط المراجعة الداخلية وتأكيد الاستدامة", deliverable: "مؤشرات قياس الأثر الرقابي" }
            ]
        ).map((advTrack, advIdx) => ({
          id: `stage-${stageNum}-adv-${advIdx + 1}`,
          title: `المسار ${advIdx + 1}: ${advTrack.title}`,
          subTitle: advTrack.subtitle,
          description: (advTrack as { description?: string }).description || advTrack.subtitle,
          deliverable: advTrack.deliverable,
          xpAward: 75,
          badge: "مستوى متقدم ⚡",
          category: "leaf" as const,
          stageNumber: stageNum,
          subTab: "deep_dive",
          icon: Layers
        }))
      });



      return {
        id: `stage-${stageNum}`,
        title: `المرحلة ${stageNum}: ${step.title.replace(/^الخطوة \d+: /, "")}`,
        subTitle: step.tagline,
        badge: `المحطة ${stageNum}`,
        category: "stage",
        stageNumber: stageNum,
        subTab: "axes",
        description: step.targetOutcome || step.tagline,
        icon: step.icon || Rocket,
        children: stageCategories
      };
    });

    return {
      id: "stages-root",
      title: "مفتاح خريطة المراحل التعليمية لرحلة تعلم المراجعة الداخلية",
      subTitle: "المسار التطبيقي الشامل • 19 محطة تأهيلية معتمدة وفق معايير GIAS 2024 وأطر COSO",
      badge: "مفتاح الخريطة الرقابي",
      category: "root",
      icon: GraduationCap,
      description: "الخريطة التفاعلية الشاملة للمراحل التعليمية الـ 19: انقر على أي مرحلة لتوسيع فروعها الرقابية ومحتوياتها المتكاملة من محاور، خطوات تنفيذية، قوالب معتمدة، وحالات عملية تدريجياً من اليمين لليسار.",
      children: stageNodes
    };
  }, [allStageData]);

  // =========================================================================
  // TREE 2: PROFESSIONAL AUDIT TRAINING AXES TREE (المسار التخصصي ذو المحاور الستة)
  // =========================================================================
  const axesMindmapTree: MindmapNodeItem = useMemo(() => {
    return {
      id: "axes-root",
      title: "محاور المسار التدريبي لبرنامج المدقق الداخلي العملي المهني",
      subTitle: "المسار العملي التطبيقي الشامل لإعداد وتأهيل مدقق داخلي محترف وفق المعايير الدولية 2024",
      badge: "المسار التدريبي الشامل",
      category: "root",
      icon: GraduationCap,
      description: "المحاور الستة المتكاملة للتأهيل المهني والميداني لرؤساء وأعضاء فرق التدقيق الداخلي، تغطي الحوكمة، التخطيط، الفحص الميداني، إعداد التقارير، المهارات القيادية، والتحول الرقمي.",
      children: [
        {
          id: "axis-governance",
          title: "حوكمة نشاط التدقيق الداخلي",
          subTitle: "الأسس التنظيمية والتبعية الرقابية والسياسات المعتمدة",
          badge: "9 عناصر معتمدة",
          category: "axes",
          stageNumber: 1,
          subTab: "templates",
          icon: Shield,
          children: [
            {
              id: "gov-charter",
              title: "ميثاق التدقيق الداخلي المتوافق مع المعايير والمانحين",
              subTitle: "وثيقة الصلاحيات والمسؤوليات والاستقلالية المزدوجة",
              description: "إعداد وصياغة ميثاق التدقيق الداخلي المتوافق مع الإطار المهني العالمي للتدقيق الداخلي (GIAS 2024).",
              deliverable: "ميثاق التدقيق الداخلي المعتمد (Internal Audit Charter)",
              format: "DOCX / PDF",
              badge: "المرحلة 1",
              category: "leaf",
              stageNumber: 1,
              subTab: "templates",
              icon: FileCheck
            },
            {
              id: "gov-policies",
              title: "سياسات وإجراءات التدقيق الداخلي الملاءمة",
              subTitle: "دليل العمليات والمنهجيات والمعايير التشغيلية",
              description: "دليل السياسات والإجراءات التشغيلية المفصل الذي يحكم نشاط التدقيق، ويحدد منهجيات العمل الرقابي.",
              deliverable: "دليل سياسات وإجراءات التدقيق الداخلي (Audit Manual)",
              format: "DOCX",
              badge: "المرحلة 1",
              category: "leaf",
              stageNumber: 1,
              subTab: "templates",
              icon: BookOpen
            },
            {
              id: "gov-org-structure",
              title: "الهيكل التنظيمي وعلاقته بمجلس الإدارة ولجنة التدقيق",
              subTitle: "خطوط التبعية الوظيفية والإدارية ومصفوفة الصلاحيات",
              description: "تصميم الهيكل التنظيمي لإدارة التدقيق الداخلي بما يكفل الاستقلالية التامة والموضوعية.",
              deliverable: "مخطط الهيكل التنظيمي ومصفوفة التبعية الرقابية",
              format: "PPTX / PDF",
              badge: "المرحلة 1",
              category: "leaf",
              stageNumber: 1,
              subTab: "steps",
              icon: Building2
            },
            {
              id: "gov-job-descriptions",
              title: "الأوصاف الوظيفية للمدقق الداخلي في المؤسسات",
              subTitle: "بطاقات المهام والمسؤوليات والجدارات لكل مستوى وظيفي",
              description: "بطاقات الوصف الوظيفي لجميع الرتب التدقيقية: مدير التدقيق، مشرف الفريق، المدقق الأول، ومساعد المدقق.",
              deliverable: "حقيبة الأوصاف الوظيفية الرقابية الكاملة",
              format: "DOCX",
              badge: "المرحلة 3",
              category: "leaf",
              stageNumber: 3,
              subTab: "templates",
              icon: Briefcase
            },
            {
              id: "gov-recruitment-plan",
              title: "خطة التوظيف وبناء القدرات والكفاءات",
              subTitle: "استقطاب الكفاءات وتأهيل الكوادر وفق الاحتياجات الاستراتيجية",
              description: "خطة التوظيف السنوية والتأهيل المهني لإدارة التدقيق الداخلي لضمان تغطية جميع المجالات التخصصية.",
              deliverable: "خطة استقطاب وتأهيل فريق التدقيق الداخلي",
              format: "XLSX",
              badge: "المرحلة 3",
              category: "leaf",
              stageNumber: 3,
              subTab: "steps",
              icon: Target
            },
            {
              id: "gov-skills-matrix",
              title: "مصفوفة المهارات والكفاءات المهنية",
              subTitle: "تقييم الجدارات الفنية والمعايير المهنية والتحليلية",
              description: "مصفوفة مهارات وجدارات المدققين لتقييم الكفاءات المعرفية والعملية وسد الفجوات الرقابية.",
              deliverable: "مصفوفة الجدارات والكفاءات الرقابية (Competency Matrix)",
              format: "XLSX",
              badge: "المرحلة 3",
              category: "leaf",
              stageNumber: 3,
              subTab: "tools",
              icon: Award
            },
            {
              id: "gov-budget",
              title: "الموازنة المالية لقسم التدقيق الداخلي",
              subTitle: "تقدير التكاليف التشغيلية والأدوات الرقمية وبرامج التدريب",
              description: "إعداد واعتماد الموازنة المالية السنوية لقسم التدقيق الداخلي لتغطية تكاليف الفحص الميداني وبرامج التأهيل.",
              deliverable: "الموازنة التقديرية لإدارة التدقيق الداخلي (Audit Budget)",
              format: "XLSX",
              badge: "المرحلة 3",
              category: "leaf",
              stageNumber: 3,
              subTab: "templates",
              icon: TrendingUp
            },
            {
              id: "gov-kpis",
              title: "(KPIs) مؤشرات الأداء الرئيسية",
              subTitle: "قياس الفاعلية، إنجاز الخطة، ورضا لجنة التدقيق والإدارة",
              description: "مؤشرات الأداء الرئيسية لنشاط التدقيق الداخلي لقياس نسب إنجاز الخطة وسرعة معالجة الملاحظات.",
              deliverable: "لوحة مؤشرات قياس أداء نشاط التدقيق الداخلي",
              format: "XLSX / Dashboard",
              badge: "المرحلة 3",
              category: "leaf",
              stageNumber: 3,
              subTab: "steps",
              icon: Target
            },
            {
              id: "gov-audit-comm-minutes",
              title: "محاضر اجتماعات لجنة التدقيق وسلطة الحوكمة",
              subTitle: "تنظيم الجلسات الدورية وتوثيق القرارات والتكليفات",
              description: "نماذج إعداد جداول الأعمال، العروض التقديمية، وتوثيق محاضر اجتماعات لجنة التدقيق الدورية.",
              deliverable: "نماذج أجندة ومحاضر اجتماعات لجنة المراجعة والحوكمة",
              format: "DOCX",
              badge: "المرحلة 1",
              category: "leaf",
              stageNumber: 1,
              subTab: "templates",
              icon: FileCheck
            }
          ]
        },
        {
          id: "axis-strategy-risk",
          title: "التخطيط الاستراتيجي وتقييم المخاطر",
          subTitle: "بناء الخطة المبنية على المخاطر وتحديد الكون الرقابي",
          badge: "6 عناصر متقدمة",
          category: "axes",
          stageNumber: 2,
          subTab: "axes",
          icon: Target,
          children: [
            {
              id: "strat-rbap",
              title: "الخطة الاستراتيجية والسنوية المبنية على المخاطر (RBAP)",
              subTitle: "مواءمة أولويات الفحص مع استراتيجية المؤسسة ومخاطرها",
              description: "إعداد خطة التدقيق السنوية المبنية على المخاطر وفق معايير GIAS 2024.",
              deliverable: "وثيقة الخطة السنوية للتدقيق المبنية على المخاطر",
              format: "DOCX / XLSX",
              badge: "المرحلة 2",
              category: "leaf",
              stageNumber: 2,
              subTab: "templates",
              icon: FileCheck
            },
            {
              id: "strat-audit-universe",
              title: "حصر وتحديث بيئة العمل والكون الرقابي (Audit Universe)",
              subTitle: "تحديد جميع الوحدات والعمليات والأنظمة القابلة للتدقيق",
              description: "بناء وتحديث سجل الكون الرقابي الشامل لجميع الأنشطة والعمليات والأنظمة.",
              deliverable: "سجل الكون الرقابي الشامل للمؤسسة",
              format: "XLSX",
              badge: "المرحلة 2",
              category: "leaf",
              stageNumber: 2,
              subTab: "tools",
              icon: BookOpen
            },
            {
              id: "strat-risk-matrix",
              title: "مصفوفة تقييم وتحليل المخاطر وسجل المخاطر المؤسسي",
              subTitle: "قياس الأثر والاحتمالية والمخاطر المتأصلة والمتبقية",
              description: "منهجية تقييم المخاطر المتأصلة والمتبقية وتحديد درجات الخطر وربطها بالضوابط الرقابية.",
              deliverable: "مصفوفة تقييم المخاطر الرقابية (Risk Assessment Matrix)",
              format: "XLSX",
              badge: "المرحلة 2",
              category: "leaf",
              stageNumber: 2,
              subTab: "templates",
              icon: SlidersHorizontal
            },
            {
              id: "strat-resource-allocation",
              title: "تحديد أولويات التدقيق وتوزيع الموارد والجدولة الزمنية",
              subTitle: "تخصيص ساعات العمل وتوزيع فرق الفحص الميداني",
              description: "جدولة مهام التدقيق على مدار العام وحساب ساعات العمل المتاحة لكل مدقق.",
              deliverable: "جدول تخصيص الموارد وخطة الجدولة الزمنية للمهام",
              format: "XLSX",
              badge: "المرحلة 2",
              category: "leaf",
              stageNumber: 2,
              subTab: "steps",
              icon: Target
            },
            {
              id: "strat-grc-alignment",
              title: "مواءمة خطة التدقيق مع أطر الحوكمة والمخاطر والالتزام (GRC)",
              subTitle: "التنسيق مع خطوط الدفاع لضمان تكامل المنظومة الرقابية",
              description: "تحقيق التكامل الرقابي مع إدارة المخاطر المؤسسية وإدارة الالتزام لتجنب الازدواجية.",
              deliverable: "مصفوفة التنسيق والتعاون بين خطوط الدفاع الرقابية",
              format: "DOCX",
              badge: "المرحلة 2",
              category: "leaf",
              stageNumber: 2,
              subTab: "steps",
              icon: Shield
            },
            {
              id: "strat-approval-presentation",
              title: "عرض واعتماد الخطة السنوية من لجنة التدقيق",
              subTitle: "إعداد العرض التنفيذي والوثائق المساندة للاعتماد",
              description: "صياغة المذكرة التفسيرية والعرض التقديمي لمجلس الإدارة ولجنة التدقيق لاعتماد الخطة.",
              deliverable: "العرض التقديمي ومذكرة اعتماد الخطة السنوية",
              format: "PPTX",
              badge: "المرحلة 2",
              category: "leaf",
              stageNumber: 2,
              subTab: "templates",
              icon: Award
            }
          ]
        },
        {
          id: "axis-execution-followup",
          title: "التنفيذ والمتابعة",
          subTitle: "برامج الفحص الميداني وأوراق العمل وتتبع التوصيات",
          badge: "6 عناصر تطبيقية",
          category: "axes",
          stageNumber: 4,
          subTab: "steps",
          icon: Rocket,
          children: [
            {
              id: "exec-opening-meeting",
              title: "إشعار بدء المهمة والاجتماع الافتتاحي مع الإدارة الخاضعة",
              subTitle: "تحديد النطاق والأهداف والجدول الزمني للعمليات",
              description: "إرسال إشعار التكليف الرسمي وعقد الاجتماع الافتتاحي مع الإدارة الخاضعة للتدقيق.",
              deliverable: "إشعار بدء المهمة ومحضر الاجتماع الافتتاحي",
              format: "DOCX",
              badge: "المرحلة 4",
              category: "leaf",
              stageNumber: 4,
              subTab: "templates",
              icon: MessageSquare
            },
            {
              id: "exec-rcm-planning",
              title: "مذكرة التخطيط التفصيلية للمهمة ومصفوفة المخاطر والرقابة (RCM)",
              subTitle: "تحليل العمليات وتحديد الضوابط الواجب اختبارها ميدانياً",
              description: "إعداد مصفوفة المخاطر والضوابط التفصيلية (RCM) ومذكرة تخطيط المهمة.",
              deliverable: "مصفوفة المخاطر والضوابط الرقابية (RCM)",
              format: "XLSX",
              badge: "المرحلة 4",
              category: "leaf",
              stageNumber: 4,
              subTab: "templates",
              icon: SlidersHorizontal
            },
            {
              id: "exec-testing-program",
              title: "برنامج التدقيق التفصيلي واختبارات التصميم والتشغيل",
              subTitle: "إجراءات فحص كفاءة الضوابط وتحديد أحجام العينات",
              description: "تصميم خطوات برنامج الفحص الميداني لاختبار كفاءة التصميم والفاعلية التشغيلية للضوابط.",
              deliverable: "برنامج التدقيق التفصيلي وقوائم الفحص (Audit Program)",
              format: "DOCX / XLSX",
              badge: "المرحلة 5",
              category: "leaf",
              stageNumber: 5,
              subTab: "steps",
              icon: FileCheck
            },
            {
              id: "exec-fieldwork-evidence",
              title: "إجراءات الفحص الميداني وأدلة الإثبات الكافية والموثوقة",
              subTitle: "المطابقات، الجرد، الفحص المستندي، والمصادقات الخارجية",
              description: "تنفيذ إجراءات الفحص الميداني وفق المعايير المهنية وجمع أدلة الإثبات الكافية والملائمة.",
              deliverable: "ملف أدلة الإثبات والتحليلات الرقابية الميدانية",
              format: "Dossier / Workpapers",
              badge: "المرحلة 5",
              category: "leaf",
              stageNumber: 5,
              subTab: "steps",
              icon: BookOpen
            },
            {
              id: "exec-workpapers-dossier",
              title: "أوراق العمل الرقابية وتوثيق الخطوات والتحليلات",
              subTitle: "فهرسة وحفظ الملفات الإلكترونية والمراجعة الإشرافية",
              description: "إعداد أوراق العمل الرقابية المفهرسة والمعتمدة وفق معايير التوثيق الدولية.",
              deliverable: "سجل أوراق العمل الرقابية المتكاملة وملاحظات المراجعة",
              format: "Audit Workpapers",
              badge: "المرحلة 5",
              category: "leaf",
              stageNumber: 5,
              subTab: "templates",
              icon: FileText
            },
            {
              id: "exec-action-tracker",
              title: "متابعة تنفيذ التوصيات وإجراءات التصحيح المتفق عليها",
              subTitle: "لوحة متابعة خطط المعالجة والتحقق من زوال الخطر",
              description: "نظام تتبع تنفيذ التوصيات الرقابية، وتوثيق استجابات الإدارة والإجراءات التصحيحية.",
              deliverable: "سجل تتبع الملاحظات والتوصيات (Action Tracker)",
              format: "XLSX / Dashboard",
              badge: "المرحلة 8",
              category: "leaf",
              stageNumber: 8,
              subTab: "templates",
              icon: CheckSquare
            }
          ]
        },
        {
          id: "axis-reporting-evaluation",
          title: "التقييم والإبلاغ",
          subTitle: "صياغة الملاحظات بالمعايير الخمسة وإعداد التقارير وجودة الأداء",
          badge: "5 عناصر قيادية",
          category: "axes",
          stageNumber: 7,
          subTab: "axes",
          icon: FileText,
          children: [
            {
              id: "rep-5cs-findings",
              title: "صياغة الملاحظات الرقابية بنموذج العناصر الخمسة (5 C's)",
              subTitle: "المعيار، الحالة، السبب، الأثر، والتوصية التصحيحية",
              description: "صياغة الملاحظات الرقابية بالأركان الخمسة: Criteria, Condition, Cause, Consequence, Corrective Action.",
              deliverable: "مذكرات الملاحظات الرقابية المصاغة وفق نموذج 5 C's",
              format: "DOCX",
              badge: "المرحلة 6",
              category: "leaf",
              stageNumber: 6,
              subTab: "templates",
              icon: FileCheck
            },
            {
              id: "rep-root-cause-analysis",
              title: "تحليل الأسباب الجذرية للملاحظات (Root Cause Analysis - RCA)",
              subTitle: "معالجة الخلل من جذوره لمنع تكراره مستقبلاً",
              description: "تطبيق أدوات تحليل السبب الجذري (مخطط إيشيكاوا وتقنية 5 Whys) لمعالجة جوهر الخلل.",
              deliverable: "تقرير تحليل السبب الجذري ومصفوفة معالجة العيوب",
              format: "DOCX / PPTX",
              badge: "المرحلة 6",
              category: "leaf",
              stageNumber: 6,
              subTab: "steps",
              icon: Target
            },
            {
              id: "rep-closing-meeting",
              title: "الاجتماع الختامي ومناقشة مسودة التقرير مع الإدارة",
              subTitle: "التوافق على الوقائع وتحديد خطط العمل والمسؤوليات والتواريخ",
              description: "إدارة الاجتماع الختامي مع الإدارة التنفيذية لمراجعة مسودة التقرير والاتفاق على خطط العمل.",
              deliverable: "محضر الاجتماع الختامي وردود الإدارة التنفيذية الرسمية",
              format: "DOCX",
              badge: "المرحلة 7",
              category: "leaf",
              stageNumber: 7,
              subTab: "steps",
              icon: MessageSquare
            },
            {
              id: "rep-final-report",
              title: "إعداد تقرير التدقيق النهائي ورفعه للجنة التدقيق والإدارة",
              subTitle: "صياغة الملخص التنفيذي والرأي الرقابي وجداول الملاحظات",
              description: "هيكلة التقرير النهائي الشامل بلغة رصينة وموجزة، يتضمن الملخص التنفيذي والرأي المهني.",
              deliverable: "تقرير التدقيق الداخلي النهائي المعتمد (Final Audit Report)",
              format: "DOCX / PDF",
              badge: "المرحلة 7",
              category: "leaf",
              stageNumber: 7,
              subTab: "templates",
              icon: FileText
            },
            {
              id: "rep-qaip-program",
              title: "برنامج تأكيد وتحسين الجودة (QAIP) والتقييم الدوري",
              subTitle: "التقييم الداخلي المستمر والتقييم الخارجي كل 5 سنوات",
              description: "تطبيق برنامج تأكيد وتحسين الجودة لإدارة التدقيق الداخلي بما يشمل التقييم الخارجي المستقل.",
              deliverable: "دليل برنامج تأكيد وتحسين الجودة (QAIP Manual)",
              format: "DOCX / XLSX",
              badge: "المرحلة 10",
              category: "leaf",
              stageNumber: 10,
              subTab: "templates",
              icon: Award
            }
          ]
        },
        {
          id: "axis-soft-skills",
          title: "المهارات الناعمة للمدققين",
          subTitle: "التواصل، الإقناع، الشك المهني، وإدارة العلاقات الرقابية",
          badge: "5 مهارات استراتيجية",
          category: "axes",
          stageNumber: 11,
          subTab: "axes",
          icon: Brain,
          children: [
            {
              id: "soft-interviews",
              title: "التواصل المهني الفعال والمقابلات الاستقصائية",
              subTitle: "تقنيات توجيه الأسئلة وبناء الثقة واستخلاص الحقائق",
              description: "إتقان أساليب المقابلات الرقابية وطرح الأسئلة المفتوحة والمحددة وبناء الثقة.",
              deliverable: "دليل تقنيات المقابلات الرقابية والاستقصاء المهني",
              format: "DOCX / Guide",
              badge: "المرحلة 3",
              category: "leaf",
              stageNumber: 3,
              subTab: "steps",
              icon: MessageSquare
            },
            {
              id: "soft-critical-thinking",
              title: "التفكير النقدي والمحافظة على الشك المهني الموضوعي",
              subTitle: "فحص الفرضيات وتجنب الانحيازات المعرفية والأحكام المسبقة",
              description: "تطبيق الشك المهني الموضوعي في تقييم الأدلة واكتشاف مؤشرات الاحتيال والخلل الخفي.",
              deliverable: "مصفوفة سيناريوهات التفكير النقدي والشك المهني",
              format: "PDF / Toolkit",
              badge: "المرحلة 11",
              category: "leaf",
              stageNumber: 11,
              subTab: "steps",
              icon: Brain
            },
            {
              id: "soft-negotiation",
              title: "مهارات الإقناع والتفاوض وحل الخلافات الرقابية",
              subTitle: "التعامل مع مقاومة الإدارة والتوافق على خطط المعالجة",
              description: "أساليب التفاوض الإيجابي مع الإدارة التنفيذية، وتجاوز الاعتراضات على الملاحظات.",
              deliverable: "دليل إدارة التفاوض وحل النزاعات الرقابية",
              format: "DOCX",
              badge: "المرحلة 11",
              category: "leaf",
              stageNumber: 11,
              subTab: "steps",
              icon: Target
            },
            {
              id: "soft-stakeholder-mgmt",
              title: "الذكاء العاطفي وإدارة التوقعات مع أصحاب المصلحة",
              subTitle: "بناء شراكة رقابية بناءة مع الحفاظ على الاستقلالية التامة",
              description: "توظيف مهارات الذكاء العاطفي لإدارة العلاقة مع لجنة التدقيق والإدارة العليا.",
              deliverable: "مخطط إدارة توقعات والتواصل مع أصحاب المصلحة",
              format: "PPTX",
              badge: "المرحلة 11",
              category: "leaf",
              stageNumber: 11,
              subTab: "steps",
              icon: Award
            },
            {
              id: "soft-executive-pitching",
              title: "العرض والتقديم القيادي لنتائج التدقيق (Executive Pitching)",
              subTitle: "عرض النتائج بأسلوب استراتيجي موجز ومؤثر للجان الإدارة",
              description: "مهارات تقديم العروض التنفيذية أمام لجنة التدقيق ومجلس الإدارة وإبراز القيمة المضافة.",
              deliverable: "قالب العرض التقديمي التنفيذي للجنة التدقيق",
              format: "PPTX Template",
              badge: "المرحلة 7",
              category: "leaf",
              stageNumber: 7,
              subTab: "templates",
              icon: TrendingUp
            }
          ]
        },
        {
          id: "axis-digital-transformation",
          title: "التحول الرقمي والتقنيات الحديثة",
          subTitle: "تحليل البيانات، التدقيق المستمر، والذكاء الاصطناعي والأمن السيبراني",
          badge: "5 حلول تقنية متطورة",
          category: "axes",
          stageNumber: 5,
          subTab: "tools",
          icon: Cpu,
          children: [
            {
              id: "dig-caats-analytics",
              title: "تحليل البيانات وأدوات التدقيق بمساعدة الحاسوب (CAATs)",
              subTitle: "فحص المجتمعات الإحصائية بنسبة 100% واكتشاف الشذوذ",
              description: "استخدام برمجيات تحليل البيانات لفحص كامل مجتمع البيانات واكتشاف العمليات الشاذة.",
              deliverable: "أدلة ونماذج استعلام وفحص البيانات الرقابية",
              format: "XLSX / Scripts",
              badge: "المرحلة 5",
              category: "leaf",
              stageNumber: 5,
              subTab: "tools",
              icon: Cpu
            },
            {
              id: "dig-continuous-auditing",
              title: "التدقيق المستمر والمراقبة اللحظية للمخاطر (Continuous Auditing)",
              subTitle: "مؤشرات الإنذار المبكر والتنبيهات الآلية للمخاطر الحرجة",
              description: "تصميم وتنفيذ آليات المراقبة المستمرة لمؤشرات المخاطر الرئيسية وتفعيل التنبيهات اللحظية.",
              deliverable: "لوحة مؤشرات الرقابة والتدقيق المستمر",
              format: "Dashboard / Spec",
              badge: "المرحلة 5",
              category: "leaf",
              stageNumber: 5,
              subTab: "tools",
              icon: Layers
            },
            {
              id: "dig-ai-genai",
              title: "تطبيقات الذكاء الاصطناعي التوليدي في التدقيق وصياغة التقارير",
              subTitle: "تسريع مراجعة السياسات وتحليل العقود ومسودات الملاحظات",
              description: "توظيف أدوات الذكاء الاصطناعي الرقابي في تلخيص السياسات وصياغة المسودات الأولية للملاحظات.",
              deliverable: "دليل استخدام مساعد التدقيق الذكي (AI Prompts & Guidelines)",
              format: "Guide / Prompts",
              badge: "المرحلة 11",
              category: "leaf",
              stageNumber: 11,
              subTab: "tools",
              icon: Brain
            },
            {
              id: "dig-cyber-security",
              title: "تدقيق أنظمة تقنية المعلومات والأمن السيبراني والامتثال",
              subTitle: "فحص الضوابط العامة لتقنية المعلومات (ITGC) وحماية البيانات",
              description: "منهجية تدقيق الضوابط العامة لتقنية المعلومات والتحقق من أمن قواعد البيانات وخطط التعافي.",
              deliverable: "قائمة فحص الضوابط العامة لتقنية المعلومات (ITGC Checklist)",
              format: "XLSX",
              badge: "المرحلة 5",
              category: "leaf",
              stageNumber: 5,
              subTab: "templates",
              icon: Shield
            },
            {
              id: "dig-rpa-automation",
              title: "أتمتة العمليات الرقابية باستخدام الروبوتات البرمجية (RPA)",
              subTitle: "أتمتة المطابقات الدورية وتجميع البيانات الروتينية",
              description: "استخدام الأتمتة الروبوتية للعمليات لتقليل المهام الروتينية وتسريع المطابقات الشهرية.",
              deliverable: "سيناريوهات ونماذج أتمتة الإجراءات الرقابية",
              format: "Workflow / Spec",
              badge: "المرحلة 5",
              category: "leaf",
              stageNumber: 5,
              subTab: "tools",
              icon: Wrench
            }
          ]
        }
      ]
    };
  }, []);

  // =========================================================================
  // TREE 3: EXECUTIVE TRAINING PROGRAM TREE (نموذج برنامج المدقق الداخلي الخطير)
  // Replicating Reference Screenshot (Image 2) with 100% fidelity
  // =========================================================================
  const executiveProgramMindmapTree: MindmapNodeItem = useMemo(() => {
    return {
      id: "program-root",
      title: "برنامج المدقق الداخلي الخطير",
      subTitle: "المسار التأهيلي التنفيذي الشامل للقطاعين العام والخاص والمؤسسات غير الربحية",
      badge: "البرنامج التنفيذي",
      category: "root",
      icon: GraduationCap,
      description: "برنامج تدريبي متكامل لإعداد قيادات وكوادر التدقيق الداخلي وتأهيلهم على المعايير الدولية الحديثة وأحدث أساليب الحوكمة وإدارة المخاطر.",
      children: [
        {
          id: "prog-indiv",
          title: "النسخة الأولى: موجهة للأفراد",
          subTitle: "تأهيل ممارسي المراجعة والباحثين عن الاعتماد المهني",
          badge: "نسخة الأفراد",
          category: "stage",
          icon: Briefcase,
          children: [
            {
              id: "prog-indiv-goals",
              title: "أهداف البرنامج للأفراد والمسار المهني",
              subTitle: "اكتساب الكفاءات وبناء السيرة المهنية القوية",
              description: "إكساب المتدرب الجدارات الأساسية والمتقدمة في أعمال الفحص الميداني وأوراق العمل وإعداد التقارير.",
              deliverable: "شهادة كفاءة مهنية وملف إنجاز تدريبي",
              category: "leaf",
              icon: Target
            },
            {
              id: "prog-indiv-target",
              title: "المستهدفون من النسخة الأولى",
              subTitle: "خريجو المحاسبة، مراجعو الحسابات، ومحللو البيانات المالية",
              description: "المتخصصون الراغبون في التحول المهني لمجال التدقيق الداخلي والحوكمة وإدارة المخاطر.",
              deliverable: "مسار تأهيل مهني مسرّع",
              category: "leaf",
              icon: Award
            },
            {
              id: "prog-indiv-curriculum",
              title: "محاور المسار التدريبي للأفراد",
              subTitle: "التطبيقات الميدانية العملية خطوة بخطوة",
              description: "محاكاة واقعية لمهام التدقيق الداخلي وممارسة الإجراءات على حالات لشركات حقيقية.",
              deliverable: "حقيبة تمارين وحالات فحص عملية",
              category: "leaf",
              icon: BookOpen
            }
          ]
        },
        {
          id: "prog-nonprofit",
          title: "النسخة الثانية: موجهة للجمعيات الخيرية والمؤسسات غير الربحية",
          subTitle: "حوكمة القطاع غير الربحي وحماية أموال المانحين والتبرعات",
          badge: "القطاع غير الربحي",
          category: "stage",
          icon: Building2,
          children: [
            {
              id: "prog-np-goals",
              title: "أهداف البرنامج للجمعيات",
              subTitle: "بناء أنظمة رقابية متماسكة وحوكمة معتمدة",
              description: "تمكين الجمعيات من الامتثال لمعايير المركز الوطني لتنمية القطاع غير الربحي وحماية الاستدامة المالية.",
              deliverable: "منظومة رقابة داخلية وحوكمة مؤسسية للجمعيات",
              category: "axes",
              icon: Target,
              children: [
                {
                  id: "prog-np-goals-1",
                  title: "بناء منظومة رقابة وحوكمة معتمدة وموثوقة",
                  subTitle: "حماية الاستدامة المؤسسية وضمان سير العمليات وفق الأنظمة",
                  category: "leaf",
                  icon: Shield
                },
                {
                  id: "prog-np-goals-2",
                  title: "حماية أموال التبرعات وتعزيز ثقة المانحين",
                  subTitle: "إثبات كفاءة الصرف على المشروعات والبرامج الخيرية",
                  category: "leaf",
                  icon: Award
                },
                {
                  id: "prog-np-goals-3",
                  title: "الامتثال لمتطلبات المركز الوطني والجهات الإشرافية",
                  subTitle: "تجنب الملاحظات الرقابية والعقوبات النظامية",
                  category: "leaf",
                  icon: CheckSquare
                }
              ]
            },
            {
              id: "prog-np-targets",
              title: "المستهدفون من النسخة الثانية",
              subTitle: "قيادات وكوادر المنظمات والمؤسسات الأهلية",
              description: "الفئات المسؤولة عن سلامة الأموال وإدارة العمليات والرقابة في الجمعيات والمؤسسات غير الربحية.",
              deliverable: "دليل استهداف وتأهيل فرق الرقابة في الجمعيات",
              category: "axes",
              icon: Award,
              children: [
                {
                  id: "prog-np-targets-1",
                  title: "مدراء وأعضاء مجالس إدارة الجمعيات الخيرية",
                  subTitle: "الإشراف الاستراتيجي على الحوكمة واللجان الرقابية",
                  category: "leaf",
                  icon: Briefcase
                },
                {
                  id: "prog-np-targets-2",
                  title: "المدققون الداخليون والعاملون بأقسام الرقابة",
                  subTitle: "تنفيذ مهام الفحص الميداني وفق أدلة الجمعيات",
                  category: "leaf",
                  icon: Shield
                },
                {
                  id: "prog-np-targets-3",
                  title: "المدراء الماليون والمحاسبون في القطاع غير الربحي",
                  subTitle: "ضبط الدفاتر وسجلات التبرعات والقيود المحاسبية",
                  category: "leaf",
                  icon: FileText
                },
                {
                  id: "prog-np-targets-4",
                  title: "مسؤولو الحوكمة والامتثال وإدارة المخاطر",
                  subTitle: "تطبيق معايير الشفافية والمساءلة والسلامة المالية",
                  category: "leaf",
                  icon: Target
                }
              ]
            },
            {
              id: "prog-np-axes",
              title: "محاور المسار التدريبي للجمعيات",
              subTitle: "التطبيقات العملية المتخصصة في أنشطة العمل غير الربحي",
              description: "دورة حياة الفحص المالي والإداري للمشاريع والمصارف الخيرية والمستودعات.",
              deliverable: "حقيبة نماذج ومصفوفات مخاطر القطاع غير الربحي",
              category: "axes",
              icon: BookOpen,
              children: [
                {
                  id: "prog-np-axes-1",
                  title: "حوكمة الجمعيات ولائحة المراجعة الداخلية المعتمدة",
                  subTitle: "تأسيس الإدارة والارتباط بلجنة المراجعة والمجلس",
                  category: "leaf",
                  icon: Shield
                },
                {
                  id: "prog-np-axes-2",
                  title: "مصفوفة تقييم مخاطر البرامج والمشاريع الإغاثية",
                  subTitle: "تحديد المخاطر التشغيلية والمالية ومخاطر السمعة",
                  category: "leaf",
                  icon: Target
                },
                {
                  id: "prog-np-axes-3",
                  title: "فحص دورة التبرعات والمشتريات والمستودعات العينية",
                  subTitle: "إجراءات التحقق من وصول المساعدات لمستحقيها",
                  category: "leaf",
                  icon: FileCheck
                },
                {
                  id: "prog-np-axes-4",
                  title: "إعداد التقارير الرقابية للجنة المراجعة والمجلس",
                  subTitle: "صياغة الملاحظات والتوصيات العلاجية القابلة للتطبيق",
                  category: "leaf",
                  icon: FileText
                }
              ]
            }
          ]
        },
        {
          id: "prog-timeline",
          title: "الفترة الزمنية وتنفيذ البرنامج",
          subTitle: "جدول زمني مرن ومكثف يراعي التزامات المتدربين",
          badge: "الخطة الزمنية",
          category: "stage",
          icon: Target,
          children: [
            {
              id: "prog-time-duration",
              title: "المدة الإجمالية: 40 ساعة تدريب وتطبيق ميداني",
              subTitle: "توزيع متوازن بين المحاضرات وورش العمل التطبيقية",
              category: "leaf",
              icon: Award
            },
            {
              id: "prog-time-sessions",
              title: "جلسات تدريبية تفاعلية مباشرة مع خبير معتمد",
              subTitle: "نقاشات مفتوحة وتحليل سيناريوهات تدقيق واقعية",
              category: "leaf",
              icon: BookOpen
            },
            {
              id: "prog-time-workshops",
              title: "ورش عمل تطبيقية ومحاكاة لملفات فحص حقيقية",
              subTitle: "إعداد أوراق عمل وتقارير تدقيق بأيدي المتدربين",
              category: "leaf",
              icon: FileCheck
            }
          ]
        },
        {
          id: "prog-features",
          title: "ميزات وشروط البرنامج",
          subTitle: "قيمة مضافة استثنائية وأدوات عمل قابلة للتطبيق الفوري",
          badge: "المزايا الحصرية",
          category: "stage",
          icon: Award,
          children: [
            {
              id: "prog-feat-toolkit",
              title: "الحصول على الحقيبة المهنية الشاملة (+1000 ملف)",
              subTitle: "نماذج Excel، أدلة Word، وقوالب جاهزة للعمل فوراً",
              category: "leaf",
              icon: FileText
            },
            {
              id: "prog-feat-templates",
              title: "نماذج وأوراق عمل جاهزة للتعديل والتطبيق",
              subTitle: "مصفوفات RCM، خطط تدقيق سنوية، ومواثيق مراجعة معتمدة",
              category: "leaf",
              icon: CheckSquare
            },
            ...(ENABLE_CERTIFICATE_FEATURE
              ? [
                  {
                    id: "prog-feat-cert",
                    title: "شهادة إتمام معتمدة ومتابعة استشارية لمدة شهر",
                    subTitle: "دعم فني واستشاري لتطبيق المخرجات في جهة العمل",
                    category: "leaf" as const,
                    icon: Award
                  }
                ]
              : [])
          ]
        },
        {
          id: "prog-trainer",
          title: "مدرب البرنامج والهوكات الجديدة",
          subTitle: "قيادة تدريبية بخبرة ميدانية رفيعة وأحدث منهجيات التدريب",
          badge: "المدرب المعتمد",
          category: "stage",
          icon: GraduationCap,
          children: [
            {
              id: "prog-trainer-cert",
              title: "خبير مراجعة داخلية وحوكمة معتمد CIA / CISA",
              subTitle: "مؤهل دولياً وحاصل على أعلى الشهادات المهنية المعتمدة",
              category: "leaf",
              icon: Award
            },
            {
              id: "prog-trainer-exp",
              title: "خبرة عملية استشارية لأكثر من 15 عاماً في كبرى المؤسسات",
              subTitle: "قيادة إدارات مراجعة وتأسيس لجان تدقيق في قطاعات متعددة",
              category: "leaf",
              icon: Briefcase
            }
          ]
        }
      ]
    };
  }, []);

  // Active tree based on treeMode ("stages" | "program" | "axes")
  const activeTree: MindmapNodeItem = useMemo(() => {
    if (treeMode === "program") return executiveProgramMindmapTree;
    if (treeMode === "axes") return axesMindmapTree;
    return stagesMindmapTree;
  }, [treeMode, stagesMindmapTree, axesMindmapTree, executiveProgramMindmapTree]);

  // Handle switching tree mode with clean initial expansion
  const handleSwitchTreeMode = (mode: "stages" | "program" | "axes") => {
    setTreeMode(mode);
    setSearchQuery("");
    if (mode === "program") {
      setExpandedNodes(new Set<string>([
        "program-root",
        "prog-nonprofit",
        "prog-np-targets"
      ]));
    } else if (mode === "axes") {
      setExpandedNodes(new Set<string>(["axes-root", "axis-governance"]));
    } else {
      const initialStage = activeStageNumber || 1;
      setExpandedNodes(new Set<string>([
        "stages-root",
        `stage-${initialStage}`,
        `stage-${initialStage}-axes`
      ]));
    }
  };

  // Progressive Single-Stage Accordion Expansion Handler
  // Replicating Image 2: Only 1 active stage & 1 active category branch at a time
  // Keeps canvas clean, elegant, and 100% free of spiderweb lines
  const handleToggleNode = useCallback((node: MindmapNodeItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    // If node has no children, open detail modal
    if (!node.children || node.children.length === 0) {
      setSelectedDetailNode(node);
      return;
    }

    setExpandedNodes(prev => {
      const next = new Set(prev);
      const isCurrentlyExpanded = next.has(node.id);

      if (isCurrentlyExpanded) {
        // Collapse node and all its descendants
        const removeDescendants = (n: MindmapNodeItem) => {
          next.delete(n.id);
          if (n.children) {
            n.children.forEach(removeDescendants);
          }
        };
        removeDescendants(node);
      } else {
        // Accordion behavior for stages / main branches (Level 1):
        if (node.category === "stage" || node.id.startsWith("prog-indiv") || node.id.startsWith("prog-nonprofit") || node.id.startsWith("prog-time") || node.id.startsWith("prog-feat") || node.id.startsWith("prog-trainer") || node.id.startsWith("axis-")) {
          // Collapse sibling branches at this level
          activeTree.children?.forEach(sibling => {
            if (sibling.id !== node.id) {
              next.delete(sibling.id);
              sibling.children?.forEach(c => {
                next.delete(c.id);
                c.children?.forEach(l => next.delete(l.id));
              });
            }
          });
          next.add(node.id);
          // If stage has categories, expand the first category for instant preview
          if (node.children && node.children.length > 0) {
            next.add(node.children[0].id);
          }
        } else if (node.category === "axes" || node.category === "steps" || node.category === "templates" || node.category === "case_study" || node.category === "tools" || node.category === "quiz" || node.id.startsWith("prog-np-")) {
          // Sibling categories accordion: collapse other categories under same stage
          if (node.stageNumber) {
            const stageNum = node.stageNumber;
            const catPrefixes = ["axes", "steps", "templates", "case", "tools", "advanced", "quiz"];
            catPrefixes.forEach(prefix => {
              const sibId = `stage-${stageNum}-${prefix}`;
              if (sibId !== node.id) {
                next.delete(sibId);
              }
            });
          }
          next.add(node.id);
        } else {
          next.add(node.id);
        }
      }
      return next;
    });
  }, [activeTree]);

  // Alias for backward compatibility
  const handleToggleStage = handleToggleNode;

  // Filter logic based on search query and category filter
  const isNodeMatching = useCallback((node: MindmapNodeItem, query: string, filter: string): boolean => {
    if (!query && filter === "all") return true;

    if (filter !== "all") {
      if (filter === "axes" && node.category !== "axes" && !node.id.includes("-axis-")) return false;
      if (filter === "steps" && node.category !== "steps" && !node.id.includes("-step-")) return false;
      if (filter === "templates" && node.category !== "templates" && !node.id.includes("-tmpl-")) return false;
      if (filter === "tools" && node.category !== "tools" && !node.id.includes("-tool-")) return false;
      if (filter === "case_study" && node.category !== "case_study" && !node.id.includes("-case-")) return false;
    }

    if (!query) return true;

    const q = query.toLowerCase().trim();
    const matchTitle = node.title.toLowerCase().includes(q);
    const matchSubtitle = node.subTitle ? node.subTitle.toLowerCase().includes(q) : false;
    const matchDesc = node.description ? node.description.toLowerCase().includes(q) : false;
    const matchBadge = node.badge ? node.badge.toLowerCase().includes(q) : false;

    return matchTitle || matchSubtitle || matchDesc || matchBadge;
  }, []);

  // Auto-expand ancestors when search query is typed
  useEffect(() => {
    if (!searchQuery.trim()) return;

    const matchedIds = new Set<string>([activeTree.id]);

    function traverseAndCollect(node: MindmapNodeItem, path: string[]) {
      const currentPath = [...path, node.id];
      const match = isNodeMatching(node, searchQuery, categoryFilter);

      if (match) {
        currentPath.forEach(i => matchedIds.add(i));
      }

      if (node.children) {
        node.children.forEach(child => traverseAndCollect(child, currentPath));
      }
    }

    traverseAndCollect(activeTree, []);
    setExpandedNodes(matchedIds);
  }, [searchQuery, categoryFilter, activeTree, isNodeMatching]);

  // Toggle single node expansion
  const toggleNodeExpansion = useCallback((nodeId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  // Expand all nodes in active tree
  const handleExpandAll = useCallback(() => {
    const allIds = new Set<string>();
    function collect(node: MindmapNodeItem) {
      allIds.add(node.id);
      if (node.children) {
        node.children.forEach(collect);
      }
    }
    collect(activeTree);
    setExpandedNodes(allIds);
  }, [activeTree]);

  // Collapse all (preserve root only)
  const handleCollapseAll = useCallback(() => {
    setExpandedNodes(new Set([activeTree.id]));
  }, [activeTree.id]);

  // Zoom controls
  const handleZoomIn = () => setZoom(z => Math.min(1.4, z + 0.1));
  const handleZoomOut = () => setZoom(z => Math.max(0.4, z - 0.1));
  const handleResetZoom = () => {
    setZoom(0.85);
    setPanOffset({ x: 20, y: 24 });
  };

  // Mouse pan drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("input") || target.closest("[role='button']")) {
      return;
    }
    setIsDragging(true);
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Calculate curved SVG Bézier connection lines between parent & children
  const updateConnectorLines = useCallback(() => {
    if (viewMode !== "mindmap") return;
    const container = innerCanvasRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const lines: ConnectorLine[] = [];

    function traverseForLines(node: MindmapNodeItem) {
      if (!expandedNodes.has(node.id) || !node.children || node.children.length === 0) {
        return;
      }

      const parentEl = container?.querySelector(`[data-node-id="${node.id}"]`) as HTMLElement;
      if (!parentEl) return;

      const pRect = parentEl.getBoundingClientRect();

      node.children.forEach(child => {
        const childEl = container?.querySelector(`[data-node-id="${child.id}"]`) as HTMLElement;
        if (!childEl) return;

        const cRect = childEl.getBoundingClientRect();

        // Coordinates normalized by canvas zoom factor
        let startX: number;
        let startY: number;
        let endX: number;
        let endY: number;

        if (direction === "ltr") {
          // Parent right edge -> Child left edge
          startX = (pRect.right - containerRect.left) / zoom;
          startY = (pRect.top + pRect.height / 2 - containerRect.top) / zoom;
          endX = (cRect.left - containerRect.left) / zoom;
          endY = (cRect.top + cRect.height / 2 - containerRect.top) / zoom;
        } else {
          // Parent left edge -> Child right edge (RTL)
          startX = (pRect.left - containerRect.left) / zoom;
          startY = (pRect.top + pRect.height / 2 - containerRect.top) / zoom;
          endX = (cRect.right - containerRect.left) / zoom;
          endY = (cRect.top + cRect.height / 2 - containerRect.top) / zoom;
        }

        // Cubic Bézier S-curve control points (horizontal tangents)
        const deltaX = (endX - startX) * 0.5;
        const cp1x = startX + deltaX;
        const cp1y = startY;
        const cp2x = endX - deltaX;
        const cp2y = endY;

        const pathD = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

        lines.push({
          id: `${node.id}->${child.id}`,
          parentId: node.id,
          childId: child.id,
          pathD
        });

        traverseForLines(child);
      });
    }

    traverseForLines(activeTree);
    setConnectorLines(lines);
  }, [expandedNodes, zoom, direction, viewMode, activeTree]);

  // Recalculate lines after render and when expansion, pan, direction or tree changes
  useEffect(() => {
    const timer1 = setTimeout(() => {
      requestAnimationFrame(updateConnectorLines);
    }, 40);
    const timer2 = setTimeout(() => {
      requestAnimationFrame(updateConnectorLines);
    }, 200);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [updateConnectorLines, expandedNodes, zoom, panOffset, direction, treeMode]);

  // Window resize observer
  useEffect(() => {
    const handleResize = () => {
      requestAnimationFrame(updateConnectorLines);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [updateConnectorLines]);

  // Navigate to stage in learning journey
  const handleNavigateToStage = (stageNum: number, subTab?: string) => {
    setSelectedDetailNode(null);
    if (onSelectStage) {
      onSelectStage(stageNum, subTab || "axes");
    }
  };

  // Node Pill Component for horizontal mindmap (Image 2 Fidelity with Semantic Tokens)
  const renderMindmapNode = (node: MindmapNodeItem) => {
    const isNodeExpanded = expandedNodes.has(node.id);
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const childrenCount = node.children?.length || 0;
    const isLTR = direction === "ltr";

    // Strictly using Tailwind semantic tokens from tailwind.config.ts / CSS variables:
    let nodeClasses = "";

    switch (node.category) {
      case "root":
        // Level 0: Primary Solid Pill (matching Image 2 Root)
        nodeClasses = "bg-primary text-primary-foreground font-black border border-primary/50 shadow-sm";
        break;
      case "stage":
        // Level 1: Soft Sky/Info Pastel Pill (matching Image 2 Level 1)
        nodeClasses = "bg-info/15 text-foreground hover:bg-info/25 border border-info/30 font-bold shadow-2xs transition-colors";
        break;
      case "axes":
      case "steps":
      case "templates":
      case "case_study":
      case "tools":
      case "quiz":
        // Level 2: Soft Teal/Accent Pastel Pill (matching Image 2 Level 2)
        nodeClasses = "bg-accent text-accent-foreground hover:bg-accent/80 border border-accent/40 font-bold shadow-2xs transition-colors";
        break;
      default:
        // Level 3: Soft Mint/Success Pastel Pill (matching Image 2 Level 3 Leaves)
        nodeClasses = "bg-success/15 text-foreground hover:bg-success/25 border border-success/30 font-semibold shadow-2xs transition-colors";
        break;
    }

    return (
      <div
        key={node.id}
        className={cn(
          "inline-flex items-center gap-8 sm:gap-12 my-1.5 transition-all duration-300",
          isLTR ? "flex-row" : "flex-row-reverse"
        )}
      >
        {/* Node Pill Box (Styled identically to professional reference mindmap) */}
        <div
          data-node-id={node.id}
          className={cn(
            "relative group flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg border transition-all duration-200 select-none cursor-pointer max-w-[280px] sm:max-w-[340px] shrink-0 shadow-2xs hover:shadow-xs",
            nodeClasses,
            isLTR ? "flex-row" : "flex-row-reverse"
          )}
          onClick={(e) => {
            if (hasChildren) {
              handleToggleNode(node, e);
            } else {
              setSelectedDetailNode(node);
            }
          }}
          title={node.title}
        >
          {/* Main Title - Clean & Crisp */}
          <span className="text-xs sm:text-sm font-bold truncate block leading-tight">
            {node.title}
          </span>

          {/* Junction Circle Button (< or >) positioned on the connector edge */}
          <div className="flex items-center gap-1 shrink-0">
            {hasChildren ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleNode(node, e);
                }}
                className="w-4 h-4 rounded-full bg-card border border-border text-foreground flex items-center justify-center font-mono font-black text-[9px] shadow-2xs hover:scale-110 transition-transform cursor-pointer shrink-0"
                title={isNodeExpanded ? "طي الفروع" : `توسيع الفروع (${childrenCount})`}
              >
                {isLTR ? (
                  isNodeExpanded ? "<" : ">"
                ) : (
                  isNodeExpanded ? ">" : "<"
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDetailNode(node);
                }}
                className="w-4 h-4 rounded-full bg-card/80 border border-border text-muted-foreground flex items-center justify-center text-[9px] hover:scale-110 transition-transform cursor-pointer shrink-0 opacity-70 group-hover:opacity-100"
                title="عرض تفاصيل المخرج والربط بالمحطة"
              >
                <Eye className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        </div>

        {/* Children Branch (Recursive column of child branches) */}
        {isNodeExpanded && hasChildren && node.children && (
          <div className="flex flex-col gap-2 justify-center shrink-0">
            {node.children.map(child => renderMindmapNode(child))}
          </div>
        )}
      </div>
    );
  };

  // Structured Grid / Card View (Alternative view for linear study)
  const renderGridView = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" dir="rtl">
        {activeTree.children?.map((item) => {
          const isExpanded = expandedNodes.has(item.id);
          const IconComponent = item.icon || Rocket;

          return (
            <Card
              key={item.id}
              className="p-5 rounded-3xl border border-border bg-card shadow-xs hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0 font-bold">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-1 text-right">
                    <span className="text-xs font-mono font-bold text-primary block">
                      {item.badge}
                    </span>
                    <h4 className="text-base font-black text-foreground leading-snug">
                      {item.title}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {item.subTitle}
                </p>

                {/* Subcategories Breakdown Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/80">
                  {item.children?.map((cat) => (
                    <Badge
                      key={cat.id}
                      variant="secondary"
                      className="text-[10px] font-bold px-2 py-0.5 rounded-lg border border-border"
                    >
                      {cat.title}
                    </Badge>
                  ))}
                </div>

                {/* Expanded Details Accordion */}
                {isExpanded && (
                  <div className="space-y-3 pt-3 border-t border-border animate-in fade-in duration-200">
                    <div className="space-y-1 pr-2 border-r-2 border-primary/30">
                      {item.children?.map((leaf) => (
                        <div
                          key={leaf.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedDetailNode(leaf)}
                          onKeyDown={(e) => { if (e.key === "Enter") setSelectedDetailNode(leaf); }}
                          className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center justify-between gap-2 p-1.5 rounded-lg hover:bg-secondary cursor-pointer"
                        >
                          <span className="truncate">{leaf.title}</span>
                          {leaf.badge && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0 font-mono">
                              {leaf.badge}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between gap-2 pt-4 mt-3 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={(e) => handleToggleStage(item, e)}
                  className="text-xs font-bold gap-1 rounded-xl h-8 px-3"
                >
                  <span>{isExpanded ? "طي المحتويات" : "استعراض المحتويات"}</span>
                  <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", isExpanded && "rotate-180")} />
                </Button>

                {item.stageNumber && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleNavigateToStage(item.stageNumber!, item.subTab)}
                    className="text-xs font-black gap-1.5 rounded-xl h-8 px-3 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <span>دخول المحطة {item.stageNumber}</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    );
  };

  if (!isExpanded) {
    return (
      <section
        id={id}
        aria-label="مفتاح خريطة المراحل التعليمية لمسار رحلة التعلم المهنية"
        className={cn("w-full transition-all duration-300 scroll-mt-20", className)}
        dir="rtl"
      >
        <div className="flex items-center justify-between gap-3 flex-wrap py-2 border-b border-border/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 shadow-2xs">
              <Compass className="w-4 h-4 text-primary" />
            </div>
            <h3 className="text-base sm:text-lg font-black text-foreground tracking-tight">
              مفتاح خريطة المراحل التعليمية لرحلة تعلم المراجعة الداخلية
            </h3>
          </div>

          <Button
            type="button"
            onClick={handleToggleExpand}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-black text-xs h-9 px-4 rounded-xl gap-2 shadow-xs cursor-pointer transition-all hover:-translate-y-0.5 shrink-0"
            title="تشغيل خريطة التعلم"
          >
            <Compass className="w-3.5 h-3.5 text-warning" />
            <span>تشغيل خريطة التعلم</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-label="مفتاح خريطة المراحل التعليمية لمسار رحلة التعلم المهنية"
      className={cn("space-y-4 scroll-mt-20", className)}
      dir="rtl"
    >
      {/* ========================================================================= */}
      {/* ترويسة خريطة التعلم: العنوان فقط وبجانبه مفتاح التشغيل والإخفاء          */}
      {/* ========================================================================= */}
      <div className="flex items-center justify-between gap-3 flex-wrap py-2 border-b border-border/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 shadow-2xs">
            <Compass className="w-4 h-4 text-primary" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-black text-foreground tracking-tight">
                مفتاح خريطة المراحل التعليمية لرحلة تعلم المراجعة الداخلية
              </h3>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-black bg-primary/15 text-primary border border-primary/30 shadow-2xs">
                <Zap className="w-3.5 h-3.5 text-warning fill-warning" />
                <span>المستوى المتقدم [اختياري]</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-black bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-400/30 shadow-2xs">
                <HelpCircle className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>اختبار التقييم الذاتي [اختياري] 📝</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              مفتاح الخريطة الرقابي: يتضمن كل محور ومرحلة مساراً أساسياً شاملاً + مفتاح المستوى المتقدم [اختياري] + مفتاح اختبار التقييم الذاتي [اختياري]
            </p>
          </div>
        </div>

        {/* مفتاح تشغيل وإخفاء الخريطة */}
        <Button
          type="button"
          onClick={handleToggleExpand}
          variant="outline"
          size="sm"
          className="h-9 px-3.5 rounded-xl text-xs font-black gap-2 cursor-pointer transition-all shadow-xs border-primary/30 hover:bg-primary/10 text-primary"
          title="إخفاء خريطة التعلم"
        >
          <EyeOff className="w-3.5 h-3.5 text-primary" />
          <span>إخفاء خريطة التعلم</span>
          <ChevronUp className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* ========================================================================= */}
      {/* أدوات الخريطة السريعة: شريط المحطات والبحث ونمط الشجرة                    */}
      {/* ========================================================================= */}
      <div className="p-3.5 sm:p-4 rounded-2xl border border-border/80 bg-card shadow-2xs space-y-3">
        {/* شريط المحطات الـ 19 لتوسيع الفروع بنقرة واحدة */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-primary" />
              <span>اختر أي محطة لعرض وتوسيع فروعها الرقابية مباشرة:</span>
            </span>
            <span className="text-[11px] text-muted-foreground font-mono">
              تنقل فوري بين المحطات
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
            {TRAINEE_STEPS_ROADMAP.map((step) => {
              const sNum = step.stepNumber;
              const isStageExpanded = expandedNodes.has(`stage-${sNum}`);
              const isCurrentActive = activeStageNumber === sNum;

              return (
                <button
                  key={sNum}
                  type="button"
                  onClick={() => {
                    if (treeMode !== "stages") {
                      setTreeMode("stages");
                    }
                    handleToggleStage({
                      id: `stage-${sNum}`,
                      title: step.title,
                      category: "stage",
                      stageNumber: sNum
                    } as MindmapNodeItem);
                  }}
                  className={cn(
                    "px-2.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 border",
                    isStageExpanded
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-black ring-2 ring-primary/20"
                      : isCurrentActive
                      ? "bg-info/20 text-info border-info/50"
                      : "bg-secondary text-muted-foreground hover:text-foreground border-border hover:bg-secondary/80"
                  )}
                  title={`انقر لتوسيع فروع المحطة ${sNum}`}
                >
                  <span className="w-4 h-4 rounded-full bg-background/50 flex items-center justify-center text-[10px] font-mono">
                    {sNum}
                  </span>
                  <span className="truncate max-w-[130px] sm:max-w-none flex items-center gap-1">
                    <span>{(step.shortTitle || step.title).split("|")[0].trim()}</span>
                    {(step.shortTitle || step.title).includes("|") && (
                      <span className="text-[10px] opacity-80 font-sans font-bold hidden sm:inline" dir="ltr">
                        | {(step.shortTitle || step.title).split("|")[1].trim()}
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-[10px] opacity-75">
                    {isStageExpanded ? "▲" : "▼"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* شريط التحكم: البحث، نمط العرض، توسيع وطي الشجرة */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-3 border-t border-border/70">
          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في محتوى المراحل، النماذج، المحاور..."
              className="pr-9 pl-8 h-9 rounded-2xl bg-background border-border text-xs focus:ring-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Tree Mode Selector Toggle (3 Rich Mindmap Modes) */}
          <div className="flex items-center rounded-2xl bg-secondary p-1 border border-border w-full md:w-auto overflow-x-auto scrollbar-thin">
            <button
              type="button"
              onClick={() => handleSwitchTreeMode("stages")}
              className={cn(
                "flex-1 md:flex-initial px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0",
                treeMode === "stages"
                  ? "bg-primary text-primary-foreground shadow-xs font-black"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="خريطة المراحل التعليمية الـ 19 وفروعها الرقابية"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>المراحل الـ 19</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTreeMode("program")}
              className={cn(
                "flex-1 md:flex-initial px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0",
                treeMode === "program"
                  ? "bg-primary text-primary-foreground shadow-xs font-black"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="برنامج التدريب التنفيذي المعتمد (النموذج الذهبي - صورة 2)"
            >
              <Award className="w-3.5 h-3.5" />
              <span>البرنامج التنفيذي</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTreeMode("axes")}
              className={cn(
                "flex-1 md:flex-initial px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0",
                treeMode === "axes"
                  ? "bg-primary text-primary-foreground shadow-xs font-black"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="محاور المسار التدريبي الستة المعتمدة"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>محاور المسار الستة</span>
            </button>
          </div>

          {/* Action Tools: Zoom, Layout, Expand/Collapse */}
          <div className="flex items-center gap-1.5 shrink-0 w-full md:w-auto justify-end">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleExpandAll}
              className="text-xs font-bold h-8 px-3 rounded-xl border-border hover:bg-secondary cursor-pointer"
              title="توسيع شجرة الخريطة بالكامل"
            >
              توسيع الكل
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCollapseAll}
              className="text-xs font-bold h-8 px-3 rounded-xl border-border hover:bg-secondary cursor-pointer"
              title="طي جميع الفروع"
            >
              طي الكل
            </Button>

            {/* View Mode Toggle: Mindmap vs Grid */}
            <div className="flex items-center rounded-xl bg-secondary p-0.5 border border-border">
              <button
                type="button"
                onClick={() => setViewMode("mindmap")}
                className={cn(
                  "px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer",
                  viewMode === "mindmap" ? "bg-card text-foreground shadow-2xs" : "text-muted-foreground"
                )}
                title="عرض نمط الشجرة الأفقية المتشعبة بالمنحنيات"
              >
                شجرة
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cn(
                  "px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer",
                  viewMode === "grid" ? "bg-card text-foreground shadow-2xs" : "text-muted-foreground"
                )}
                title="عرض نمط البطاقات المتجاوبة"
              >
                بطاقات
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. MINDMAP CANVAS: DYNAMIC CURVED BEZIER TREE (تفريع تفاعلي لكل مرحلة)     */}
      {/* ========================================================================= */}
      {viewMode === "mindmap" ? (
        <div className="relative rounded-3xl border border-border bg-card/60 backdrop-blur-md shadow-inner overflow-hidden min-h-[580px] max-h-[840px] flex flex-col">
          {/* Floating Canvas Controls Overlay */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 p-1.5 rounded-2xl bg-card/95 border border-border/80 shadow-md backdrop-blur-md">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleZoomIn}
              className="w-8 h-8 p-0 rounded-xl hover:bg-secondary"
              title="تكبير (+)"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
            <span className="text-[11px] font-mono font-bold px-1.5 text-muted-foreground">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleZoomOut}
              className="w-8 h-8 p-0 rounded-xl hover:bg-secondary"
              title="تصغير (-)"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleResetZoom}
              className="w-8 h-8 p-0 rounded-xl hover:bg-secondary"
              title="إعادة ضبط القياس والموضع"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>

            <div className="w-px h-4 bg-border mx-1" />

            {/* Direction Switcher (LTR matching reference image / RTL native Arabic) */}
            <button
              type="button"
              onClick={() => setDirection(d => (d === "ltr" ? "rtl" : "ltr"))}
              className="px-2 py-1 rounded-lg bg-secondary text-[11px] font-bold text-foreground hover:bg-secondary/80 border border-border/60 transition-colors cursor-pointer"
              title="تبديل اتجاه تفرع الشجرة"
            >
              {direction === "ltr" ? "تفرع يمين (LTR)" : "تفرع يسار (RTL)"}
            </button>

            <div className="w-px h-4 bg-border mx-1" />

            {/* Quick Hide Button inside Canvas Toolbar */}
            <button
              type="button"
              onClick={handleToggleExpand}
              className="px-2 py-1 rounded-lg bg-secondary text-[11px] font-bold text-muted-foreground hover:text-primary hover:bg-primary/10 border border-border/60 transition-colors flex items-center gap-1 cursor-pointer"
              title="إخفاء خريطة التعلم"
            >
              <EyeOff className="w-3 h-3 text-primary" />
              <span>إخفاء الخريطة</span>
            </button>
          </div>

          {/* Interactive Drag & Zoom Canvas Viewport */}
          <div
            ref={canvasContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className={cn(
              "relative flex-1 overflow-auto p-8 sm:p-12 select-none transition-cursor min-h-[520px]",
              isDragging ? "cursor-grabbing" : "cursor-grab"
            )}
            style={{
              backgroundImage: "radial-gradient(hsl(var(--border) / 0.35) 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }}
          >
            {/* Inner Scaled Canvas containing HTML Nodes + Curved SVG overlay */}
            <div
              ref={innerCanvasRef}
              className={cn("relative inline-block min-w-max transition-transform duration-75", direction === "rtl" ? "origin-top-right" : "origin-top-left")}
              style={{
                transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
                direction: direction
              }}
            >
              {/* SVG Overlay for curved Bézier connectors */}
              <svg
                className="absolute inset-0 pointer-events-none w-full h-full z-0 overflow-visible"
                aria-hidden="true"
              >
                {connectorLines.map((line) => (
                  <path
                    key={line.id}
                    d={line.pathD}
                    fill="none"
                    stroke="currentColor"
                    className="text-info/70 dark:text-info/60 opacity-80 transition-all duration-300"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                ))}
              </svg>

              {/* Render Root & Hierarchical Tree */}
              <div className="relative z-10 p-4">
                {renderMindmapNode(activeTree)}
              </div>
            </div>
          </div>

          {/* Bottom Helpful Canvas Tip */}
          <div className="p-3 bg-secondary/70 border-t border-border flex items-center justify-between text-xs text-muted-foreground px-6 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>
                اضغط على أي مرحلة (<span className="font-mono font-bold">&gt;</span> أو <span className="font-mono font-bold">&lt;</span>) لإظهار وتوسيع كامل فروعها، أو انقر على أي مخرج لدراسة محتواه.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold text-foreground">
                المسار النشط: 19 مرحلة تعليمية متصلة بمحاكي التدقيق
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Structured Grid View Fallback */
        renderGridView()
      )}

      {/* ========================================================================= */}
      {/* 6. NODE DETAIL LIGHTBOX DIALOG                                            */}
      {/* ========================================================================= */}
      <Dialog open={!!selectedDetailNode} onOpenChange={(open) => !open && setSelectedDetailNode(null)}>
        <DialogContent className="max-w-xl p-6 rounded-3xl border border-border bg-card shadow-2xl text-right font-sans" dir="rtl">
          {selectedDetailNode && (
            <div className="space-y-4">
              <DialogHeader className="text-right space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="text-xs font-mono font-bold border-primary/30 text-primary">
                    {selectedDetailNode.badge || "عنصر معتمد"}
                  </Badge>
                  {selectedDetailNode.stageNumber && (
                    <span className="text-xs text-muted-foreground font-bold font-mono">
                      المحطة التدريبية {selectedDetailNode.stageNumber}
                    </span>
                  )}
                </div>
                <DialogTitle className="text-xl font-black text-foreground leading-snug">
                  {selectedDetailNode.title}
                </DialogTitle>
                {selectedDetailNode.subTitle && (
                  <DialogDescription className="text-xs font-medium text-muted-foreground">
                    {selectedDetailNode.subTitle}
                  </DialogDescription>
                )}
              </DialogHeader>

              {/* Description */}
              {selectedDetailNode.description && (
                <div className="p-4 rounded-2xl bg-secondary/80 border border-border space-y-2 text-right">
                  <span className="text-xs font-bold text-foreground block">الشرح والتفاصيل:</span>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {selectedDetailNode.description}
                  </p>
                </div>
              )}

              {/* Deliverable or Outcome */}
              {selectedDetailNode.deliverable && (
                <div className="p-3.5 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-between gap-3 text-right">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-bold text-primary block">المخرج التنفيذي / الملف:</span>
                    <span className="text-xs font-black text-foreground block">
                      {selectedDetailNode.deliverable}
                    </span>
                  </div>
                  {selectedDetailNode.format && (
                    <Badge variant="secondary" className="text-xs font-mono font-bold uppercase">
                      {selectedDetailNode.format}
                    </Badge>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDetailNode(null)}
                  className="text-xs font-bold rounded-xl h-9 px-4 cursor-pointer"
                >
                  إغلاق
                </Button>

                {selectedDetailNode.stageNumber && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleNavigateToStage(selectedDetailNode.stageNumber!, selectedDetailNode.subTab)}
                    className="text-xs font-black gap-2 rounded-xl h-9 px-5 bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
                  >
                    <span>الانتقال لدراسة هذه المرحلة ({selectedDetailNode.stageNumber})</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
