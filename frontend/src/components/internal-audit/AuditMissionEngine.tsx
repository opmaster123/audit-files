import React, { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Workflow,
  ShieldAlert,
  Layers,
  FileText,
  Award,
  Building2,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Briefcase,
  AlertTriangle,
  Scale,
  Users,
  CheckSquare,
  Globe,
  SlidersHorizontal,
  GraduationCap,
  Send,
  Zap,
  RefreshCw,
  Eye,
  Copy,
  ArrowUpRight,
  ShieldCheck,
  Check,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DepartmentAuditProfile } from "@/data/internalAuditMasteryData";
import { DepartmentOperationalCycle } from "@/data/departmentOperationalCycles";
import { useAuditUniverse } from "@/contexts/AuditUniverseContext";
import { Finding, RiskLevel } from "@/data/findingsData";
import InteractiveRcmBuilder from "./InteractiveRcmBuilder";
import AuditSampleSizeCalculator from "./AuditSampleSizeCalculator";
import WalkthroughInterviewSimulator from "./WalkthroughInterviewSimulator";
import FraudForensicsCaseLab from "./FraudForensicsCaseLab";
import DepartmentMaturityIndex from "./DepartmentMaturityIndex";
import IndependenceEthicsSimulator from "./IndependenceEthicsSimulator";
import DepartmentDossierModal from "./DepartmentDossierModal";

export interface SurpriseScenario {
  id: string;
  title: string;
  triggerEvent: string;
  discoveredEvidence: string;
  auditRedFlags: string[];
  auditorActionRequired: string;
  riskRating: "حرج" | "عالي" | "متوسط";
}

const SURPRISE_SCENARIOS_BANK: SurpriseScenario[] = [
  {
    id: "CASE-EMERGENCY-01",
    title: "مورد غير مسجل ومطالبات بمبالغ مليونية دون أوامر شراء نظامية",
    triggerEvent: "ورود بريد إلكتروني من الإدارة المالية بطلب صرف عاجل لمستحقات شركة مقاولات محلية.",
    discoveredEvidence: "فواتير بقيمة 680,000 ريال موقعة من مدير التشغيل فقط دون وجود أمر شراء معتمد (PO) أو عقد نظامي مسجل بمنصة التعاقدات.",
    auditRedFlags: [
      "غياب المطابقة الثلاثية 3-Way Match بين الفاتورة وسند الاستلام وأمر الشراء.",
      "الحساب البنكي المسجل بالفاتورة يخص مؤسسة فردية حديثة التأسيس.",
      "طلب الصرف بصفة استعجال خارج الدورة المستندية المعتادة بنهاية الشهر."
    ],
    auditorActionRequired: "تجميد أمر الصرف فوراً، إخطار رئيس المراجعة الداخلية (CAE)، وفتح ملف تحقيق خاص لفحص العلاقة بين مدير التشغيل والمورد.",
    riskRating: "حرج"
  },
  {
    id: "CASE-EMERGENCY-02",
    title: "تعديل غير مصرح لملف الحسابات البنكية للموردين (Vendor Master File)",
    triggerEvent: "تنبيه أمني من نظام ERP يفيد بتعديل رقم الآيبان IBAN لأحد الموردين الاستراتيجيين الساعة 11 مساءً.",
    discoveredEvidence: "تعديل بيانات الحساب البنكي باستخدام حساب مستخدم مسؤول المشتريات دون تقديم خطاب بنكي معتمد أو شهادة آيبان رسمية.",
    auditRedFlags: [
      "إجراء التعديل خارج ساعات العمل الرسمية ودون إرفاق نموذج تغيير البيانات المعتمد.",
      "تحويل مستحقات بقيمة 420,000 ريال للحساب الجديد في صباح اليوم التالي مباشرة.",
      "تعارض صلاحيات (جمع بين تحديث الموردين ومراجعة مسير المدفوعات)."
    ],
    auditorActionRequired: "إيقاف الحوالة البنكية فوراً والتواصل المباشر مع المورد المعتمد للتحقق من صحة التغيير وإلغاء صلاحية التعديل للمستخدم.",
    riskRating: "حرج"
  },
  {
    id: "CASE-EMERGENCY-03",
    title: "رسملة وهمية لمصروفات الصيانة التشغيلية لتضخيم أرباح العام (EBITDA Manipulation)",
    triggerEvent: "مراجعة قيود التسوية اليدوية بنهاية الربع الرابع ومطابقة حسابات الأصول تحت التنفيذ (CWIP).",
    discoveredEvidence: "تحويل فواتير قطع غيار استهلاكية وصيانة دورية بقيمة 1.8 مليون ريال من قائمة الدخل إلى حساب الأصول الرأسمالية.",
    auditRedFlags: [
      "قيود تسوية يدوية ضخمة معدة في آخر 48 ساعة قبل إقفال السنة المالية.",
      "عدم استيفاء معايير الرسملة وفق معيار المحاسبة الدولي IAS 16.",
      "تزامن التعديل مع اقتراب تحقيق مستهدفات مكافأة الأداء السنوي للإدارة التنفيذية."
    ],
    auditorActionRequired: "إلغاء قيود الرسملة غير النظامية، إعادة تحميل المصروف على قائمة الدخل، وإدراج الملاحظة بتقرير لجنة المراجعة كأثر محاسبي جوهري.",
    riskRating: "عالي"
  },
  {
    id: "CASE-EMERGENCY-04",
    title: "فروقات جردية بمستودع المواد الخام بنسبة 9% دون إعداد محضر فاقد معتمد",
    triggerEvent: "جرد مفاجئ لإدارة المراجعة الداخلية على مستودع الكيماويات والمواد الصناعية الحساسة.",
    discoveredEvidence: "عجز دفتري يعادل 530,000 ريال في رصيد المواد الخام الرئيسية مع وجود سندات صرف يدوية غير مقيدة بنظام ERP.",
    auditRedFlags: [
      "تعطيل كاميرات المراقبة بمحيط بوابة المستودع الجنوبية لمدة أسبوعين.",
      "تراكم سندات الصرف الورقية دون ترحيلها إلكترونياً على مدار 45 يوماً.",
      "غياب الرقابة المزدوجة على موازين شاحنات الخروج (Weighbridge)."
    ],
    auditorActionRequired: "إثبات محضر الجرد الفعلي فوراً، حصر الكميات الناقصة، والتحفظ على دفاتر أذونات الصرف الورقية وبدء استجواب أمين المستودع.",
    riskRating: "حرج"
  },
  {
    id: "CASE-EMERGENCY-05",
    title: "تجاوز السقف الائتماني لعميل متعثر عبر قبول شيكات آجلة دون رصيد",
    triggerEvent: "ارتفاع مؤشر أعمار الديون (Aging Report) للعملاء المتعثرين فوق 180 يوماً.",
    discoveredEvidence: "استمرار شحن طلبيات بضائع بقيمة 1.2 مليون ريال لعميل متعثر بناءً على تجاوز يدوي استثنائي من مدير المبيعات.",
    auditRedFlags: [
      "إيداع شيكات ضمان تبين لاحقاً أنها مسحوبة على حسابات بنكية مقفلة.",
      "تجاوز الحد الائتماني بنسبة 240% دون موافقة لجنة الائتمان أو المدير المالي.",
      "غياب الضمانات البنكية المعززة للائتمان المعمول بها في اللائحة."
    ],
    auditorActionRequired: "إيقاف حساب العميل آلياً في نظام ERP فوراً، تفعيل الإجراءات القانونية لتحصيل المستحقات، وتصعيد المخالفة للجنة المراجعة.",
    riskRating: "عالي"
  },
  {
    id: "CASE-EMERGENCY-06",
    title: "شبهة تضارب مصالح وترسية عقد خدمات نقل على منشأة تابعة لأقارب مسؤول بالشركة",
    triggerEvent: "بلاغ سري عبر قناة الإبلاغ عن المخالفات (Whistleblowing Hotline).",
    discoveredEvidence: "ترسية مناقصة النقل اللوجستي السنوي بقيمة 3.4 مليون ريال على مؤسسة يمتلكها شقيق نائب الرئيس للخدمات المشتركة.",
    auditRedFlags: [
      "استبعاد العروض المنافسة الأقل سعراً بناءً على معايير تقييم فني غير معلنة في كراسة الشروط.",
      "عدم تقديم إفصاح سنوي عن تعارض المصالح من قبل المسؤول التنفيذي.",
      "توقيع العقد في فترة وجيزة دون الحصول على مصادقة مجلس الإدارة بموجب نظام الشركات."
    ],
    auditorActionRequired: "جمع وثائق المناقصة وسجلات لجنة فتح المظاريف، وتوثيق مخالفة المادة 71 من نظام الشركات وإحالة الملف للجنة المراجعة بتقرير خاص.",
    riskRating: "حرج"
  }
];

export interface MissionStationTheme {
  name: string;
  activeClass: string;
  inactiveClass: string;
  nextBtn: string;
  iconBgActive: string;
  iconBgInactive: string;
  badgeActive: string;
  badgeInactive: string;
  bannerBorder: string;
  bannerBg: string;
  accentText: string;
  ringClass: string;
  pillBg: string;
}

export interface MissionStation {
  id: number;
  badge: string;
  title: string;
  shortTitle: string;
  objective: string;
  deliverable: string;
  icon: React.ComponentType<{ className?: string }>;
  keyLabel: string;
  colorName: string;
  theme: MissionStationTheme;
}

const ENGAGEMENT_MISSION_STATIONS: MissionStation[] = [
  {
    id: 1,
    keyLabel: "المفتاح 1 (الأزرق)",
    colorName: "الأزرق المهني",
    badge: "المفتاح 1: الفهم والتأسيس",
    title: "ميثاق التكليف، التدفق العملياتي والمعايير الدولية",
    shortTitle: "1. الدورة والمعايير",
    objective: "استيعاب نطاق المهمة، المعايير الدولية الحاكمة، ومطابقة خريطة التدفق التشغيلي للدورة المستندية",
    deliverable: "خريطة التدفق التشغيلي وميثاق النطاق",
    icon: Workflow,
    theme: {
      name: "الأزرق المهني (التأسيس والمعايير)",
      activeClass: "bg-info text-info-foreground border-info shadow-md ring-2 ring-info/40 font-black",
      inactiveClass: "border-info/30 bg-info/5 text-info hover:bg-info/10 hover:border-info/50",
      nextBtn: "bg-info text-info-foreground hover:bg-info/90",
      iconBgActive: "bg-info-foreground/20 text-info-foreground",
      iconBgInactive: "bg-info/20 text-info",
      badgeActive: "bg-info text-info-foreground border-info",
      badgeInactive: "border-info/40 bg-info/10 text-info",
      bannerBorder: "border-info/40",
      bannerBg: "bg-info/5",
      accentText: "text-info",
      ringClass: "ring-info/30",
      pillBg: "bg-info/20 text-info"
    }
  },
  {
    id: 2,
    keyLabel: "المفتاح 2 (الأحمر)",
    colorName: "الأحمر الرقابي",
    badge: "المفتاح 2: الشك المهني والاحتيال",
    title: "تحليل المخاطر، الثغرات الميدانية ومختبر مكافحة الاحتيال",
    shortTitle: "2. الثغرات والاحتيال",
    objective: "تحديد نقاط الضعف الرقابي، جذور الأسباب، وفحص سيناريوهات الاحتيال المالي والاستقلالية",
    deliverable: "سجل مؤشرات الاحتيال والمخاطر الحرجة",
    icon: ShieldAlert,
    theme: {
      name: "الأحمر الرقابي (الثغرات والاحتيال)",
      activeClass: "bg-destructive text-destructive-foreground border-destructive shadow-md ring-2 ring-destructive/40 font-black",
      inactiveClass: "border-destructive/30 bg-destructive/5 text-destructive hover:bg-destructive/10 hover:border-destructive/50",
      nextBtn: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      iconBgActive: "bg-destructive-foreground/20 text-destructive-foreground",
      iconBgInactive: "bg-destructive/20 text-destructive",
      badgeActive: "bg-destructive text-destructive-foreground border-destructive",
      badgeInactive: "border-destructive/40 bg-destructive/10 text-destructive",
      bannerBorder: "border-destructive/40",
      bannerBg: "bg-destructive/5",
      accentText: "text-destructive",
      ringClass: "ring-destructive/30",
      pillBg: "bg-destructive/20 text-destructive"
    }
  },
  {
    id: 3,
    keyLabel: "المفتاح 3 (البنفسجي)",
    colorName: "البنفسجي الحاكم",
    badge: "المفتاح 3: الحوكمة والضوابط",
    title: "مصفوفة تعارض الصلاحيات (SOD) وبناء مصفوفة الرقابة (RCM)",
    shortTitle: "3. الصلاحيات و RCM",
    objective: "فحص تعارض المهام المتعارضة على نظام ERP وبناء مصفوفة المخاطر والضوابط الحية وتصديرها",
    deliverable: "مصفوفة المخاطر والضوابط RCM المعتمدة",
    icon: Layers,
    theme: {
      name: "البنفسجي الحاكم (الصلاحيات و RCM)",
      activeClass: "bg-primary text-primary-foreground border-primary shadow-md ring-2 ring-primary/40 font-black",
      inactiveClass: "border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/50",
      nextBtn: "bg-primary text-primary-foreground hover:bg-primary/90",
      iconBgActive: "bg-primary-foreground/20 text-primary-foreground",
      iconBgInactive: "bg-primary/20 text-primary",
      badgeActive: "bg-primary text-primary-foreground border-primary",
      badgeInactive: "border-primary/40 bg-primary/10 text-primary",
      bannerBorder: "border-primary/40",
      bannerBg: "bg-primary/5",
      accentText: "text-primary",
      ringClass: "ring-primary/30",
      pillBg: "bg-primary/20 text-primary"
    }
  },
  {
    id: 4,
    keyLabel: "المفتاح 4 (العنبري)",
    colorName: "العنبري الميداني",
    badge: "المفتاح 4: الفحص الميداني",
    title: "حساب حجم العينات، محاكاة المقابلات وأوراق العمل الميدانية",
    shortTitle: "4. الفحص والعينات",
    objective: "تطبيق المعاينة الإحصائية، إجراء المقابلات الاستكشافية، وتوثيق الفحص في ورقة العمل وقائمة الفحص",
    deliverable: "ورقة العمل الميدانية ومحضر المقابلة",
    icon: FileText,
    theme: {
      name: "العنبري الميداني (الفحص والعينات)",
      activeClass: "bg-warning text-warning-foreground border-warning shadow-md ring-2 ring-warning/40 font-black",
      inactiveClass: "border-warning/30 bg-warning/5 text-warning hover:bg-warning/10 hover:border-warning/50",
      nextBtn: "bg-warning text-warning-foreground hover:bg-warning/90",
      iconBgActive: "bg-warning-foreground/20 text-warning-foreground",
      iconBgInactive: "bg-warning/20 text-warning",
      badgeActive: "bg-warning text-warning-foreground border-warning",
      badgeInactive: "border-warning/40 bg-warning/10 text-warning",
      bannerBorder: "border-warning/40",
      bannerBg: "bg-warning/5",
      accentText: "text-warning",
      ringClass: "ring-warning/30",
      pillBg: "bg-warning/20 text-warning"
    }
  },
  {
    id: 5,
    keyLabel: "المفتاح 5 (الأخضر)",
    colorName: "الأخضر المعتمد",
    badge: "المفتاح 5: التقرير والاعتماد",
    title: "صياغة الملاحظات (5 C's)، التقرير النهائي واختبار CIA",
    shortTitle: "5. التقرير والاعتماد",
    objective: "صياغة الملاحظات التنفيذية بأركانها الخمسة، تقييم النضج، واجتياز تقييم CIA",
    deliverable: "التقرير النهائي وتقييم النضج",
    icon: Award,
    theme: {
      name: "الأخضر المعتمد (التقرير والاعتماد)",
      activeClass: "bg-success text-success-foreground border-success shadow-md ring-2 ring-success/40 font-black",
      inactiveClass: "border-success/30 bg-success/5 text-success hover:bg-success/10 hover:border-success/50",
      nextBtn: "bg-success text-success-foreground hover:bg-success/90",
      iconBgActive: "bg-success-foreground/20 text-success-foreground",
      iconBgInactive: "bg-success/20 text-success",
      badgeActive: "bg-success text-success-foreground border-success",
      badgeInactive: "border-success/40 bg-success/10 text-success",
      bannerBorder: "border-success/40",
      bannerBg: "bg-success/5",
      accentText: "text-success",
      ringClass: "ring-success/30",
      pillBg: "bg-success/20 text-success"
    }
  }
];

interface AuditMissionEngineProps {
  currentDept: DepartmentAuditProfile;
  currentDeptCycle: DepartmentOperationalCycle;
  onSelectDept: (deptId: string) => void;
  onOpenDeptSelector: () => void;
  onOpenToolkit: () => void;
  onSwitchToProMode: () => void;
}

export default function AuditMissionEngine({
  currentDept,
  currentDeptCycle,
  onSelectDept,
  onOpenDeptSelector,
  onOpenToolkit,
  onSwitchToProMode
}: AuditMissionEngineProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addFinding } = useAuditUniverse();

  const stationParam = Number(searchParams.get("station"));
  const [activeStationId, setActiveStationId] = useState<number>(
    stationParam >= 1 && stationParam <= 5 ? stationParam : 1
  );
  const [completedStations, setCompletedStations] = useState<Record<number, boolean>>({});

  // Dynamic Sample Size Handshake State
  const [calculatedSample, setCalculatedSample] = useState<{ size: number; note: string } | null>(null);

  // Surprise Emergency Audit Case Generator State
  const [surpriseCase, setSurpriseCase] = useState<SurpriseScenario | null>(null);

  // Interactive 5 C's Findings Formatter State
  const [fndCondition, setFndCondition] = useState("");
  const [fndCriteria, setFndCriteria] = useState("");
  const [fndCause, setFndCause] = useState("");
  const [fndConsequence, setFndConsequence] = useState("");
  const [fndCorrectiveAction, setFndCorrectiveAction] = useState("");
  const [fndRiskLevel, setFndRiskLevel] = useState<RiskLevel>("عالي");

  // Sync 5 C's with current department
  useEffect(() => {
    const primaryVuln = currentDept.keyVulnerabilities[0];
    if (primaryVuln) {
      setFndCondition(`رصد ثغرة رقابية في عمليات ${currentDept.name}: "${primaryVuln.title}" - ${primaryVuln.description}`);
      setFndCriteria(`السياسات واللوائح التشغيلية المعتمدة لإدارة ${currentDept.name} ومعايير IIA Global 2024.`);
      setFndCause(primaryVuln.rootCause);
      setFndConsequence(`أثر ${primaryVuln.impactLevel}: مخاطر تشغيلية أو مالية قد تضر بكفاءة العمليات وسلامة الأصول.`);
      setFndCorrectiveAction(`معالجة السبب الجذري، تفعيل ضوابط وقائية إلكترونية بنظام ERP، وتحديث مصفوفة الصلاحيات.`);
      setFndRiskLevel(primaryVuln.impactLevel === "حرج" ? "حرج" : "عالي");
    }
  }, [currentDept]);

  // Synchronize station with searchParams
  const handleSelectStation = (stationId: number) => {
    setActiveStationId(stationId);
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set("station", String(stationId));
      return next;
    }, { replace: true });
  };

  const currentStation = ENGAGEMENT_MISSION_STATIONS.find(s => s.id === activeStationId) || ENGAGEMENT_MISSION_STATIONS[0];
  const nextStation = ENGAGEMENT_MISSION_STATIONS.find(s => s.id === activeStationId + 1);
  const prevStation = ENGAGEMENT_MISSION_STATIONS.find(s => s.id === activeStationId - 1);
  const completedCount = Object.values(completedStations).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / ENGAGEMENT_MISSION_STATIONS.length) * 100);

  const toggleStationDone = (stationId: number) => {
    setCompletedStations(prev => {
      const next = { ...prev, [stationId]: !prev[stationId] };
      if (!prev[stationId]) {
        toast.success(`تم استيعاب وإتمام ${ENGAGEMENT_MISSION_STATIONS.find(s => s.id === stationId)?.shortTitle} بنجاح ✓`);
      }
      return next;
    });
  };

  const handleNextStation = () => {
    if (activeStationId < ENGAGEMENT_MISSION_STATIONS.length) {
      handleSelectStation(activeStationId + 1);
      window.scrollTo({ top: 280, behavior: "smooth" });
    }
  };

  const handlePrevStation = () => {
    if (activeStationId > 1) {
      handleSelectStation(activeStationId - 1);
      window.scrollTo({ top: 280, behavior: "smooth" });
    }
  };

  // Cross-Platform Enterprise Bridges: Push to Findings
  const handlePushVulnerabilityToFinding = (v: { title: string; description: string; rootCause: string; impactLevel: string }) => {
    const isCritical = v.impactLevel === "حرج";
    const newFinding: Finding = {
      id: `FND-${Date.now().toString().slice(-4)}`,
      title: `${v.title} (${currentDept.name})`,
      currentState: v.description,
      criteria: `السياسات واللوائح التشغيلية المعتمدة لإدارة ${currentDept.name} ومعايير IIA Global 2024.`,
      rootCause: v.rootCause,
      impact: `أثر ${v.impactLevel}: ثغرة رقابية تهدد سلامة العمليات وموثوقية التقارير.`,
      recommendation: `معالجة جذر السبب، تفعيل ضوابط الفحص الآلي بنظام ERP، وتحديث مصفوفة تعارض الصلاحيات SOD.`,
      department: currentDept.name,
      auditor: "مراجع أول (مهمة التدريب)",
      auditRef: `ENG-${currentDept.id.toUpperCase()}-2024`,
      createdDate: new Date().toISOString().split("T")[0],
      lastUpdated: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split("T")[0],
      impactScore: isCritical ? 5 : 4,
      likelihoodScore: 4,
      riskLevel: isCritical ? "حرج" : "عالي",
      riskScore: isCritical ? 20 : 16,
      status: "مسودة",
      evidenceCount: 1,
      isFastTrack: isCritical,
      category: "أنشطة رقابية",
      rootCauseCategory: "قصور أنظمة وأتمتة",
      actionPlans: [
        {
          id: `AP-${Date.now().toString().slice(-3)}`,
          action: `مراجعة وتحديث إجراءات الرقابة في ${currentDept.name}`,
          owner: `مدير ${currentDept.name}`,
          dueDate: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split("T")[0],
          status: "قيد التنفيذ",
          comments: "تم الإنشاء آلياً من محاكي مهمة المراجعة"
        }
      ]
    };

    addFinding(newFinding);
    toast.success(`تم ترحيل الملاحظة "${v.title}" بنجاح إلى سجل الملاحظات المؤسسي العام! ✓`, {
      action: {
        label: "استعراض بالسجل",
        onClick: () => navigate(`/findings?dept=${encodeURIComponent(currentDept.name)}&from=internal_audit&station=2`)
      }
    });
  };

  const handlePushFraudToFinding = (scheme: { title: string; mechanism: string; redFlags: string[]; estimatedImpact: string; preventiveControls: string[] }) => {
    const newFinding: Finding = {
      id: `FND-${Date.now().toString().slice(-4)}`,
      title: `شبهة احتيال: ${scheme.title}`,
      currentState: `مخطط احتيال محتمل في ${currentDept.name}: ${scheme.mechanism}`,
      criteria: "إطار الحوكمة المؤسسية ولائحة مكافحة الاحتيال وتضارب المصالح.",
      rootCause: `المؤشرات الحمراء المرصودة: ${scheme.redFlags.join(" • ")}`,
      impact: `الأثر المالي والتشغيلي: ${scheme.estimatedImpact} مع مخاطر تشويه السمعة المؤسسية.`,
      recommendation: `تطبيق الضوابط المانعة المقترحة: ${scheme.preventiveControls.join(" • ")} وإحالة الملف لتحقيق جنائي خاص.`,
      department: currentDept.name,
      auditor: "مراجع أول (مهمة التدريب)",
      auditRef: `ENG-${currentDept.id.toUpperCase()}-2024`,
      createdDate: new Date().toISOString().split("T")[0],
      lastUpdated: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 15 * 24 * 3600 * 1000).toISOString().split("T")[0],
      impactScore: 5,
      likelihoodScore: 4,
      riskLevel: "حرج",
      riskScore: 20,
      status: "مسودة",
      evidenceCount: 2,
      isFastTrack: true,
      category: "احتيال مالي",
      rootCauseCategory: "ضعف إشراف ومتابعة",
      actionPlans: [
        {
          id: `AP-${Date.now().toString().slice(-3)}`,
          action: "إجراء تحقيق جنائي موسع وتجميد المعاملات المشبوهة",
          owner: "رئيس المراجعة الداخلية ولجنة المراجعة",
          dueDate: new Date(Date.now() + 15 * 24 * 3600 * 1000).toISOString().split("T")[0],
          status: "قيد التنفيذ",
          comments: "حالة احتيال مرحلة من محاكي التدريب الميداني"
        }
      ]
    };

    addFinding(newFinding);
    toast.success(`تم توثيق شبهة الاحتيال وترحيلها كملف فحص عاجل في سجل الملاحظات! ✓`, {
      action: {
        label: "استعراض بالسجل",
        onClick: () => navigate(`/findings?dept=${encodeURIComponent(currentDept.name)}&from=internal_audit&station=2`)
      }
    });
  };

  const handlePushSurpriseCaseToFinding = (scenario: SurpriseScenario) => {
    const newFinding: Finding = {
      id: `FND-${Date.now().toString().slice(-4)}`,
      title: `حالة طارئة: ${scenario.title}`,
      currentState: `الواقع الملاحظ: ${scenario.discoveredEvidence} (حدث محفز: ${scenario.triggerEvent})`,
      criteria: "معايير المراجعة الداخلية الدولية IIA 2024 ولائحة الرقابة الداخلية وإدارة الأزمات.",
      rootCause: scenario.auditRedFlags.join(" • "),
      impact: `مستوى خطر ${scenario.riskRating}: تهديد مباشر للرقابة وموثوقية المعاملات.`,
      recommendation: scenario.auditorActionRequired,
      department: currentDept.name,
      auditor: "مراجع أول (فريق التدخل السريع)",
      auditRef: `ENG-${currentDept.id.toUpperCase()}-2024`,
      createdDate: new Date().toISOString().split("T")[0],
      lastUpdated: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 20 * 24 * 3600 * 1000).toISOString().split("T")[0],
      impactScore: scenario.riskRating === "حرج" ? 5 : 4,
      likelihoodScore: 4,
      riskLevel: scenario.riskRating,
      riskScore: scenario.riskRating === "حرج" ? 20 : 16,
      status: "مسودة",
      evidenceCount: 1,
      isFastTrack: scenario.riskRating === "حرج",
      category: "إدارة مخاطر",
      rootCauseCategory: "تغيرات تشغيلية وتنظيمية",
      actionPlans: [
        {
          id: `AP-${Date.now().toString().slice(-3)}`,
          action: scenario.auditorActionRequired,
          owner: `مدير ${currentDept.name} والمدير المالي`,
          dueDate: new Date(Date.now() + 20 * 24 * 3600 * 1000).toISOString().split("T")[0],
          status: "قيد التنفيذ",
          comments: "سيناريو طارئ مرحل من محاكي المهمة"
        }
      ]
    };

    addFinding(newFinding);
    toast.success(`تم ترحيل السيناريو الطارئ بنجاح لسجل الملاحظات والمخاطر المؤسسي! ✓`, {
      action: {
        label: "استعراض بالسجل",
        onClick: () => navigate(`/findings?dept=${encodeURIComponent(currentDept.name)}&from=internal_audit&station=2`)
      }
    });
  };

  const handleGenerateSurpriseCase = () => {
    const currentId = surpriseCase?.id;
    const available = SURPRISE_SCENARIOS_BANK.filter(s => s.id !== currentId);
    const picked = available[Math.floor(Math.random() * available.length)] || SURPRISE_SCENARIOS_BANK[0];
    setSurpriseCase(picked);
    toast.info(`⚡ تم توليد سيناريو طارئ جديد: ${picked.title}`);
  };

  const handlePush5CsFinding = () => {
    if (!fndCondition.trim() || !fndCorrectiveAction.trim()) {
      toast.error("يرجى استيفاء ركن الحالة الملاحظة والتوصية المصححة على الأقل.");
      return;
    }

    const isCritical = fndRiskLevel === "حرج";
    const newFinding: Finding = {
      id: `FND-${Date.now().toString().slice(-4)}`,
      title: `ملاحظة 5C: ${currentDept.name} - ${fndCondition.slice(0, 45)}...`,
      currentState: fndCondition,
      criteria: fndCriteria || "السياسات واللوائح المعتمدة ومعايير IIA 2024",
      rootCause: fndCause || "قصور في آليات الرقابة والمتابعة",
      impact: fndConsequence || "مخاطر تشغيلية أو مالية غير مغطاة",
      recommendation: fndCorrectiveAction,
      department: currentDept.name,
      auditor: "مراجع أول (المهمة الميدانية)",
      auditRef: `ENG-${currentDept.id.toUpperCase()}-2024`,
      createdDate: new Date().toISOString().split("T")[0],
      lastUpdated: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split("T")[0],
      impactScore: isCritical ? 5 : 4,
      likelihoodScore: 4,
      riskLevel: fndRiskLevel,
      riskScore: isCritical ? 20 : 16,
      status: "قيد المراجعة",
      evidenceCount: 1,
      isFastTrack: isCritical,
      category: "أنشطة رقابية",
      rootCauseCategory: "قصور أنظمة وأتمتة",
      actionPlans: [
        {
          id: `AP-${Date.now().toString().slice(-3)}`,
          action: fndCorrectiveAction,
          owner: `مدير ${currentDept.name}`,
          dueDate: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split("T")[0],
          status: "قيد التنفيذ",
          comments: "صيغت واعتمدت بموجب أركان 5C من محاكي المراجعة الداخلية"
        }
      ]
    };

    addFinding(newFinding);
    toast.success("تم اعتماد وترحيل الملاحظة المصاغة (5 C's) بنجاح إلى سجل الملاحظات المؤسسي العام! ✓", {
      action: {
        label: "استعراض بالسجل",
        onClick: () => navigate(`/findings?dept=${encodeURIComponent(currentDept.name)}&from=internal_audit&station=5`)
      }
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. MISSION COCKPIT HEADER BAR */}
      {/* ========================================================================= */}
      <div className="bg-card border border-border p-4 sm:p-5 rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold gap-1 px-2.5 py-0.5">
                <Workflow className="w-3.5 h-3.5" />
                محاكي مهمة المراجعة الميدانية الحية (Field Engagement Simulator)
              </Badge>
              <Badge variant="secondary" className="text-[11px] font-mono">
                الشركة الافتراضية: «مجموعة المنظومة الصناعية القابضة ش.م.ع»
              </Badge>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-[11px] font-bold">
                الدور: مراجع داخلي أول (Lead Auditor)
              </Badge>
            </div>

            <div className="flex items-baseline gap-2 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-black text-foreground">
                مهمة فحص: {currentDept.name}
              </h2>
              <span className="text-xs text-muted-foreground font-mono">
                ({currentDept.englishName} • {currentDeptCycle.cycleCode})
              </span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed max-w-4xl">
              مسار تدريبي متسلسل من 5 محطات ينقلك خطوة بخطوة من استيعاب دورة العمل والمعايير الدولية وحتى فحص الاحتيال، بناء الـ RCM، حساب العينات، وإصدار التقرير النهائي.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <Button
              type="button"
              onClick={onOpenDeptSelector}
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-9 rounded-xl cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>تغيير ملف الإدارة (16 إدارة)</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onOpenToolkit}
              className="text-xs font-bold gap-1.5 h-9 rounded-xl border-border cursor-pointer hover:bg-secondary"
            >
              <Briefcase className="w-4 h-4 text-primary" />
              <span>حقيبة النماذج (44)</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onSwitchToProMode}
              className="text-xs font-bold gap-1.5 h-9 rounded-xl border-border cursor-pointer hover:bg-secondary text-muted-foreground hover:text-foreground"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>وضع الخبير (Pro)</span>
            </Button>
          </div>
        </div>

        {/* Foundation Golden Trio Quick Switcher Bar */}
        <div className="pt-2 border-t border-border flex items-center justify-between gap-3 flex-wrap text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
              الثالوث التشغيلي الذهبي الموصى به للمتدرب:
            </span>
            <button
              type="button"
              onClick={() => onSelectDept("procurement")}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                currentDept.id === "procurement"
                  ? "bg-primary text-primary-foreground shadow-xs font-black"
                  : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              المشتريات والتعاقدات (P2P) ★
            </button>
            <button
              type="button"
              onClick={() => onSelectDept("sales_marketing")}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                currentDept.id === "sales_marketing"
                  ? "bg-primary text-primary-foreground shadow-xs font-black"
                  : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              المبيعات والتحصيل (O2C)
            </button>
            <button
              type="button"
              onClick={() => onSelectDept("hr")}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                currentDept.id === "hr"
                  ? "bg-primary text-primary-foreground shadow-xs font-black"
                  : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              الموارد البشرية والرواتب (H2R)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-muted-foreground">
              إنجاز مهمة الفحص:
            </span>
            <div className="flex items-center gap-1.5">
              <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden border border-border">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="font-mono text-xs font-bold text-primary">
                {progressPercent}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE 5-STATION COLOR-CODED MISSION KEYS RIBBON */}
      {/* ========================================================================= */}
      <div className="bg-card border border-border p-3 sm:p-4 rounded-2xl shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            </div>
            <div>
              <h3 className="text-sm font-black text-foreground flex items-center gap-2">
                مفاتيح المسار الإجرائي المرقم (5 مفاتيح ملونة متسلسلة)
              </h3>
              <p className="text-[11px] text-muted-foreground">
                لكل مفتاح لون مخصص ومهمة واضحة ومخرج مباشر يسلّمك للمفتاح الذي بعده دون تشتت
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
            <span>المسار التسلسلي:</span>
            <span className="font-mono text-info font-bold">1 أزرق</span>
            <span>←</span>
            <span className="font-mono text-destructive font-bold">2 أحمر</span>
            <span>←</span>
            <span className="font-mono text-primary font-bold">3 بنفسجي</span>
            <span>←</span>
            <span className="font-mono text-warning font-bold">4 عنبري</span>
            <span>←</span>
            <span className="font-mono text-success font-bold">5 أخضر</span>
          </div>
        </div>

        {/* The 5 Keys Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {ENGAGEMENT_MISSION_STATIONS.map((station) => {
            const Icon = station.icon;
            const isActive = station.id === activeStationId;
            const isDone = Boolean(completedStations[station.id]);

            return (
              <button
                key={station.id}
                type="button"
                onClick={() => handleSelectStation(station.id)}
                className={cn(
                  "p-3 rounded-xl border text-right transition-all cursor-pointer flex flex-col justify-between gap-2.5 relative group",
                  isActive
                    ? station.theme.activeClass
                    : isDone
                      ? "bg-success/5 border-success/30 text-foreground hover:bg-success/10"
                      : station.theme.inactiveClass
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-1.5">
                    <span className={cn(
                      "text-[10px] font-black px-1.5 py-0.5 rounded-md font-mono",
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : station.theme.pillBg
                    )}>
                      المفتاح 0{station.id}
                    </span>
                    <span className={cn(
                      "text-[10px] font-bold",
                      isActive ? "text-primary-foreground/90" : station.theme.accentText
                    )}>
                      {station.colorName}
                    </span>
                  </div>

                  <div className="shrink-0">
                    {isDone ? (
                      <CheckCircle2 className={cn("w-4 h-4", isActive ? "text-primary-foreground" : "text-success")} />
                    ) : (
                      <div className={cn(
                        "w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-xs font-mono font-bold",
                        isActive
                          ? station.theme.iconBgActive
                          : station.theme.iconBgInactive
                      )}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className={cn(
                    "text-xs font-black block leading-snug",
                    isActive ? "text-primary-foreground" : "text-foreground"
                  )}>
                    {station.shortTitle}
                  </h4>
                  <p className={cn(
                    "text-[10px] line-clamp-1 mt-0.5",
                    isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}>
                    {station.deliverable}
                  </p>
                </div>

                {isActive && (
                  <div className="w-full pt-1.5 border-t border-primary-foreground/20 flex items-center justify-between text-[10px]">
                    <span className="font-bold text-primary-foreground flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground animate-ping" />
                      أنت في هذا المفتاح الآن
                    </span>
                    <span className="font-mono text-primary-foreground/80">نشط ✓</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Handover Bridge Banner */}
        <div className={cn(
          "p-3 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs transition-all",
          currentStation.theme.bannerBorder,
          currentStation.theme.bannerBg
        )}>
          <div className="flex items-center gap-2.5 min-w-0">
            <Badge className={cn("font-bold text-xs shrink-0", currentStation.theme.badgeActive)}>
              {currentStation.keyLabel}
            </Badge>
            <div className="min-w-0">
              <span className="text-foreground font-black block truncate">
                المخرج التنفيذي الحالي: {currentStation.deliverable}
              </span>
              <span className="text-[11px] text-muted-foreground block truncate">
                {currentStation.objective}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {nextStation && (
              <Button
                type="button"
                size="sm"
                onClick={handleNextStation}
                className={cn(
                  "text-xs font-bold gap-1.5 h-8 px-3 rounded-xl cursor-pointer shadow-xs",
                  nextStation.theme.nextBtn
                )}
              >
                <span>الانتقال إلى {nextStation.keyLabel}: {nextStation.shortTitle}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. ACTIVE STATION WORKDESK CONTENT */}
      {/* ========================================================================= */}
      <div className="space-y-6">
        
        {/* Active Station Header Banner */}
        <div className={cn(
          "p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all",
          currentStation.theme.bannerBorder,
          currentStation.theme.bannerBg
        )}>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className={cn("font-bold text-xs", currentStation.theme.badgeActive)}>
                {currentStation.keyLabel} • {currentStation.badge}
              </Badge>
              <Badge variant="outline" className={cn("text-[11px] font-bold", currentStation.theme.badgeInactive)}>
                المخرج: {currentStation.deliverable}
              </Badge>
            </div>
            <h3 className="text-base font-black text-foreground">
              {currentStation.title}
            </h3>
            <p className="text-xs text-muted-foreground">
              {currentStation.objective}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant={completedStations[currentStation.id] ? "default" : "outline"}
              size="sm"
              onClick={() => toggleStationDone(currentStation.id)}
              className={cn(
                "text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer",
                completedStations[currentStation.id] && "bg-success hover:bg-success/90 text-success-foreground"
              )}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{completedStations[currentStation.id] ? "تم إنجاز هذا المفتاح ✓" : "تأشير المفتاح كمكتمل"}</span>
            </Button>
          </div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* STATION 1: WALKTHROUGH & INTERNATIONAL STANDARDS */}
        {/* ----------------------------------------------------------------- */}
        {activeStationId === 1 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            
            {/* Department Scope & Strategic Significance */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 bg-card border border-border p-5 rounded-2xl shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    <span>ميثاق ونطاق مراجعة {currentDept.name}:</span>
                  </h4>
                  <DepartmentDossierModal dept={currentDept} cycle={currentDeptCycle} />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {currentDept.scopeSummary}
                </p>
                <div className="pt-2 border-t border-border flex items-center gap-2 flex-wrap text-xs">
                  <span className="font-bold text-foreground">المدخلات الرئيسية: </span>
                  {currentDeptCycle.keyInputs.map((inp, idx) => (
                    <Badge key={idx} variant="secondary" className="text-[10px]">
                      {inp}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-3">
                <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Scale className="w-4 h-4 text-primary" />
                  <span>الأهمية الرقابية والحوكمة:</span>
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {currentDept.importanceInCorporates}
                </p>
                <div className="pt-2 border-t border-border flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground font-mono">
                    كود الدورة: {currentDeptCycle.cycleCode}
                  </span>
                  <Badge variant="outline" className="text-[10px] border-primary/30 text-primary font-bold">
                    {currentDeptCycle.steps.length} محطات تدفق
                  </Badge>
                </div>
              </div>
            </div>

            {/* International Governing Standards */}
            <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-3">
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                <span>المعايير الدولية الحاكمة لعمليات الإدارة:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                {currentDeptCycle.internationalStandards.map((std, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-border bg-secondary/30 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                        {std.code}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{std.issuer}</span>
                    </div>
                    <h5 className="text-xs font-bold text-foreground leading-snug">{std.name}</h5>
                    <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">{std.scope}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-Step Visual Operational Cycle Flowchart */}
            <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Workflow className="w-4 h-4 text-primary" />
                    <span>خريطة التدفق التشغيلي للدورة المستندية الكاملة (Operational Cycle Steps):</span>
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    تسلسل العمليات والوثائق المتبادلة ونقاط الرقابة المانعة والكاشفة
                  </p>
                </div>
                <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-xs font-bold">
                  {currentDeptCycle.cycleName}
                </Badge>
              </div>

              <div className="space-y-3">
                {currentDeptCycle.steps.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="p-4 rounded-xl border border-border bg-secondary/20 hover:border-primary/40 transition-all space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-border/60">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-mono text-xs font-black">
                          {step.stepNumber}
                        </span>
                        <h5 className="text-xs sm:text-sm font-bold text-foreground">
                          {step.title}
                        </h5>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Badge variant="secondary" className="text-[10px] font-medium">
                          المرحلة: {step.stageName}
                        </Badge>
                        <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
                          المسؤول: {step.responsibleRole}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-xs text-foreground leading-relaxed">
                      {step.objective}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-2 text-[11px]">
                      <div className="p-2.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="font-bold text-primary block flex items-center gap-1">
                          <CheckSquare className="w-3.5 h-3.5" />
                          نقطة الرقابة الجوهرية:
                        </span>
                        <p className="text-muted-foreground leading-relaxed">{step.keyControlPoint}</p>
                      </div>

                      <div className="p-2.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="font-bold text-foreground block flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                          المستند المعتمد:
                        </span>
                        <p className="text-muted-foreground leading-relaxed">{step.standardDocument}</p>
                      </div>

                      <div className="p-2.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="font-bold text-muted-foreground block flex items-center gap-1">
                          <Globe className="w-3.5 h-3.5 text-info" />
                          الممارسة والمعيار الحاكم:
                        </span>
                        <p className="text-muted-foreground leading-relaxed">{step.governingStandardPractice}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* STATION 2: VULNERABILITIES, FRAUD LAB & ETHICS SIMULATOR */}
        {/* ----------------------------------------------------------------- */}
        {activeStationId === 2 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            
            {/* Contextual Tool 0: Dynamic Surprise Audit Incident Generator */}
            <div className="bg-card border-2 border-primary/20 p-4 sm:p-5 rounded-2xl shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning text-xs font-bold gap-1">
                      <Zap className="w-3.5 h-3.5 text-warning" />
                      مولد سيناريوهات التدقيق الطارئة والعشوائية (Surprise Audit Incident Engine)
                    </Badge>
                    <Badge variant="secondary" className="text-[10px] font-mono">
                      اختبار الشك المهني والجاهزية
                    </Badge>
                  </div>
                  <h4 className="text-sm font-black text-foreground">
                    محاكي حالات الطوارئ والاشتباه الميداني المفاجئ ({SURPRISE_SCENARIOS_BANK.length} سيناريوهات واقعية)
                  </h4>
                </div>

                <Button
                  type="button"
                  size="sm"
                  onClick={handleGenerateSurpriseCase}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer shadow-xs shrink-0"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{surpriseCase ? "توليد سيناريو طارئ آخر ↻" : "توليد سيناريو ميداني طارئ"}</span>
                </Button>
              </div>

              {surpriseCase ? (
                <div className="p-4 rounded-xl border border-destructive/30 bg-destructive/5 space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-destructive text-destructive-foreground text-[10px] font-bold">
                        حالة طارئة: أثر {surpriseCase.riskRating}
                      </Badge>
                      <h5 className="font-bold text-xs sm:text-sm text-foreground">{surpriseCase.title}</h5>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">{surpriseCase.id}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 rounded-lg bg-card border border-border space-y-1">
                      <strong className="text-primary font-bold text-[11px] block flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        الحدث المحفز والواقعة:
                      </strong>
                      <p className="text-muted-foreground text-[11px] leading-relaxed">{surpriseCase.triggerEvent}</p>
                      <p className="text-foreground text-[11px] font-medium pt-1 border-t border-border/50">{surpriseCase.discoveredEvidence}</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-card border border-border space-y-1">
                      <strong className="text-destructive font-bold text-[11px] block flex items-center gap-1">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        المؤشرات الحمراء (Red Flags):
                      </strong>
                      <ul className="list-disc list-inside text-muted-foreground text-[11px] space-y-0.5">
                        {surpriseCase.auditRedFlags.map((flag, fIdx) => (
                          <li key={fIdx}>{flag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-secondary/50 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <strong className="text-foreground font-bold text-[11px] block">الإجراء الرقابي الفوري المطلوب من المراجع:</strong>
                      <p className="text-muted-foreground text-[11px] leading-relaxed">{surpriseCase.auditorActionRequired}</p>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handlePushSurpriseCaseToFinding(surpriseCase)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90 text-xs font-bold gap-1.5 rounded-xl cursor-pointer shrink-0"
                    >
                      <Send className="w-3 h-3" />
                      <span>ترحيل لسجل الملاحظات والمخاطر</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground bg-secondary/30 p-3 rounded-xl border border-dashed border-border leading-relaxed">
                  انقر على زر «توليد سيناريو ميداني طارئ» لمحاكاة ورود إخطار أمني مفاجئ أو بلاغ سري أو كشف فروقات محاسبية وتطبيق الشك المهني الفوري وفق معايير IIA 2024.
                </p>
              )}
            </div>
            
            {/* Key Department Vulnerabilities & Root Causes */}
            <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-3">
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" />
                <span>أبرز المشاكل التشغيلية والثغرات الرقابية في {currentDept.name} ({currentDept.keyVulnerabilities.length} ثغرات):</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {currentDept.keyVulnerabilities.map((v, i) => (
                  <div key={i} className="p-4 rounded-xl border border-border bg-secondary/30 space-y-2 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px] font-bold",
                            v.impactLevel === "حرج" ? "border-destructive/40 text-destructive bg-destructive/10" : "border-warning/40 text-warning bg-warning/10"
                          )}
                        >
                          أثر {v.impactLevel}
                        </Badge>
                        <span className="text-[10px] font-mono text-muted-foreground">ثغرة #{i + 1}</span>
                      </div>
                      <h5 className="text-xs font-bold text-foreground leading-snug">{v.title}</h5>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{v.description}</p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-border/60 text-[11px]">
                      <div>
                        <span className="font-bold text-primary block">السبب الجذري (Root Cause):</span>
                        <p className="text-muted-foreground leading-relaxed mt-0.5">{v.rootCause}</p>
                      </div>

                      <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2">
                        <span className="text-[10px] text-muted-foreground">الربط مع السجل المؤسسي:</span>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handlePushVulnerabilityToFinding(v)}
                          className="h-6 text-[10px] font-bold gap-1 rounded-lg border-border hover:bg-secondary cursor-pointer"
                        >
                          <Send className="w-2.5 h-2.5 text-primary" />
                          <span>ترحيل لسجل الملاحظات</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Fraud Schemes */}
            <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-3">
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-destructive" />
                <span>أشهر قضايا ومخططات الاحتيال المالي في {currentDept.name}:</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {currentDept.topFraudSchemes.map((scheme) => (
                  <div key={scheme.id} className="p-4 rounded-xl border border-destructive/20 bg-destructive/5 space-y-2.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="border-destructive/40 bg-destructive/10 text-destructive text-[10px] font-bold">
                          {scheme.schemeType}
                        </Badge>
                        <span className="text-[10px] font-mono text-muted-foreground">{scheme.id}</span>
                      </div>
                      <h5 className="text-xs font-bold text-foreground">{scheme.title}</h5>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{scheme.mechanism}</p>
                      
                      <div className="p-2 rounded-lg bg-card border border-border space-y-1 text-[11px]">
                        <span className="font-bold text-destructive block">المؤشرات الحمراء (Red Flags):</span>
                        <ul className="list-disc list-inside text-muted-foreground space-y-0.5">
                          {scheme.redFlags.map((flag, fIdx) => (
                            <li key={fIdx}>{flag}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-destructive/20 space-y-2 text-[10px]">
                      <div className="text-muted-foreground flex items-center justify-between">
                        <span>الأثر التقديري: {scheme.estimatedImpact}</span>
                        <span className="font-bold text-primary">ضوابط المنع: {scheme.preventiveControls.length}</span>
                      </div>

                      <div className="pt-1 flex items-center justify-between gap-2">
                        <span className="text-destructive font-medium">توثيق الاحتيال:</span>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handlePushFraudToFinding(scheme)}
                          className="h-6 text-[10px] font-bold gap-1 rounded-lg border-destructive/30 text-destructive hover:bg-destructive/10 cursor-pointer"
                        >
                          <ShieldAlert className="w-2.5 h-2.5" />
                          <span>توثيق كشبهة احتيال بالسجل</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded Contextual Tool 1: Fraud Forensics Case Lab */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                  مختبر تفاعلي مدمج
                </Badge>
                <h4 className="text-sm font-bold text-foreground">
                  مختبر التحقيق الجنائي وتحليل الأدلة (Fraud Forensics Lab):
                </h4>
              </div>
              <FraudForensicsCaseLab />
            </div>

            {/* Embedded Contextual Tool 2: Independence & Ethics Simulator */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                  محاكي قرارات الاستقلالية
                </Badge>
                <h4 className="text-sm font-bold text-foreground">
                  محاكي قرارات الاستقلالية والحوكمة والمعايير الأخلاقية (IIA 2024 Ethics):
                </h4>
              </div>
              <IndependenceEthicsSimulator />
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* STATION 3: SOD GOVERNANCE & INTERACTIVE RCM STUDIO */}
        {/* ----------------------------------------------------------------- */}
        {activeStationId === 3 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            
            {/* Segregation of Duties Matrix */}
            <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-3">
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span>مصفوفة الفصل بين المهام المتعارضة (SOD Conflict Matrix) الخاصة بـ {currentDept.name}:</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                {currentDeptCycle.segregationOfDuties.map((sod, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-border bg-secondary/30 space-y-2">
                    <span className="text-[10px] font-bold text-primary font-mono block">قاعدة رقابية #{idx + 1}</span>
                    <h5 className="text-xs font-bold text-foreground leading-snug">{sod.rule}</h5>
                    <div className="p-2 rounded-lg bg-destructive/10 border border-destructive/20 text-[10px] text-destructive">
                      <strong>الخطر عند المخالفة:</strong> {sod.riskIfNotApplied}
                    </div>
                    <span className="text-[10px] text-muted-foreground block font-mono">
                      المعيار: {sod.internationalBenchmark}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded Contextual Tool 3: Interactive RCM Builder */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                    أداة التصميم الميداني المباشر
                  </Badge>
                  <h4 className="text-sm font-bold text-foreground">
                    استوديو بناء مصفوفة المخاطر والضوابط (Interactive RCM Builder):
                  </h4>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  تصدير مباشر بصيغة Excel (UTF-8 BOM)
                </span>
              </div>
              <InteractiveRcmBuilder />
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* STATION 4: FIELD TESTING, SAMPLING & WORKPAPERS */}
        {/* ----------------------------------------------------------------- */}
        {activeStationId === 4 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            
            {/* Embedded Contextual Tool 4: Audit Sample Size Calculator */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                  حاسبة المعاينة الإحصائية
                </Badge>
                <h4 className="text-sm font-bold text-foreground">
                  حاسبة حجم عينات الفحص الميداني وفق معايير المعهد الدولي (IIA Standards):
                </h4>
              </div>
              <AuditSampleSizeCalculator
                onApplySampleToRcm={(size, note) => {
                  setCalculatedSample({ size, note });
                  toast.success(`تم ربط وتطبيق حجم العينة المستخرج (${size} مفردة) بورقة العمل الميدانية ومصفوفة RCM بنجاح! ✓`);
                }}
              />
            </div>

            {/* Embedded Contextual Tool 5: Walkthrough Interview Simulator */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                  محاكي المقابلة الاستكشافية
                </Badge>
                <h4 className="text-sm font-bold text-foreground">
                  محاكي المقابلات الميدانية مع مسؤولي {currentDept.name}:
                </h4>
              </div>
              <WalkthroughInterviewSimulator />
            </div>

            {/* Standard Audit Workpaper & Checklist */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      <span>ورقة العمل الميدانية النموذجية (Workpaper Example):</span>
                    </h4>
                    <Badge variant="secondary" className="text-[10px] font-mono">
                      {currentDept.workpaperExample.refNumber}
                    </Badge>
                  </div>
                  <h5 className="text-xs font-bold text-primary">{currentDept.workpaperExample.title}</h5>
                  <div className="space-y-2 text-xs">
                    <div className="p-2 rounded-lg bg-secondary/40 border border-border">
                      <strong className="text-foreground block text-[11px]">هدف الفحص:</strong>
                      <p className="text-muted-foreground text-[11px] leading-relaxed">{currentDept.workpaperExample.objective}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-secondary/40 border border-border space-y-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-foreground block text-[11px]">حجم ونطاق العينة الفعلي:</strong>
                        {calculatedSample ? (
                          <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-[10px] font-bold">
                            متزامن مع الحاسبة: {calculatedSample.size} مفردة ✓
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-[10px]">الحجم القياسي</Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground text-[11px] leading-relaxed">
                        {calculatedSample ? `${calculatedSample.note} (عينة فحص موثقة: ${calculatedSample.size} مفردة).` : currentDept.workpaperExample.sampleScope}
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-secondary/40 border border-border">
                      <strong className="text-foreground block text-[11px]">الاستنتاج الرقابي المعتمد:</strong>
                      <p className="text-success text-[11px] leading-relaxed font-bold">{currentDept.workpaperExample.auditConclusion}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-border flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[10px] text-muted-foreground">التوثيق في المنظومة:</span>
                  <Link
                    to={`/workpapers?dept=${encodeURIComponent(currentDept.name)}&from=internal_audit&station=4`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 text-xs transition-all shadow-2xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>فتح أوراق عمل {currentDept.name} في منصة Workpapers</span>
                  </Link>
                </div>
              </div>

              <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-3">
                <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-primary" />
                  <span>قائمة الفحص والتحقق الرقابية ({currentDept.auditChecklist.length} بنود فحص):</span>
                </h4>
                <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                  {currentDept.auditChecklist.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl border border-border bg-secondary/30 space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-primary">{item.itemNumber}</span>
                        <span className="text-[10px] text-muted-foreground">{item.governingCriteria}</span>
                      </div>
                      <p className="font-medium text-foreground text-[11px]">{item.controlRequirement}</p>
                      <span className="text-[10px] text-muted-foreground block">
                        <strong>طريقة التحقق:</strong> {item.verificationMethod}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* STATION 5: REPORTING (5 C's), MATURITY, CIA QUIZ & CERTIFICATE */}
        {/* ----------------------------------------------------------------- */}
        {activeStationId === 5 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            
            {/* The 5 C's Finding Interactive Formatter & Enterprise Dispatcher */}
            <div className="bg-card border-2 border-primary/20 p-5 rounded-2xl shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold gap-1">
                      <Scale className="w-3.5 h-3.5" />
                      صائغ الملاحظات الرقابية المعيارية (The 5 C's Formatter)
                    </Badge>
                    <Badge variant="secondary" className="text-[10px] font-mono">
                      معايير IIA 2024 العالمية
                    </Badge>
                  </div>
                  <h4 className="text-sm font-black text-foreground">
                    هيكلة وتوثيق الملاحظة الرقابية بأركانها الخمسة وترحيلها المباشر لسجل الملاحظات المؤسسي
                  </h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] text-muted-foreground">مستوى الخطر:</span>
                  <select
                    value={fndRiskLevel}
                    onChange={(e) => setFndRiskLevel(e.target.value as RiskLevel)}
                    className="h-8 text-xs font-bold rounded-lg bg-secondary border border-border px-2 text-foreground cursor-pointer"
                  >
                    <option value="حرج">خطر حرج (Critical)</option>
                    <option value="عالي">خطر عالي (High)</option>
                    <option value="متوسط">خطر متوسط (Medium)</option>
                    <option value="منخفض">خطر منخفض (Low)</option>
                  </select>
                </div>
              </div>

              {/* 5 C's Input Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 pt-1 text-xs">
                {/* 1. Condition */}
                <div className="p-3 rounded-xl border border-border bg-secondary/30 space-y-1.5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="font-bold text-primary text-[11px] block">1. Condition (الحالة)</span>
                    <span className="text-[10px] text-muted-foreground block">ما هو الواقع الملاحظ فعلياً؟</span>
                  </div>
                  <Textarea
                    value={fndCondition}
                    onChange={(e) => setFndCondition(e.target.value)}
                    rows={4}
                    className="text-xs bg-card border-border leading-relaxed resize-none"
                    placeholder="صف الحالة المكتشفة بالأدلة والأرقام..."
                  />
                </div>

                {/* 2. Criteria */}
                <div className="p-3 rounded-xl border border-border bg-secondary/30 space-y-1.5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="font-bold text-primary text-[11px] block">2. Criteria (المعيار)</span>
                    <span className="text-[10px] text-muted-foreground block">ما هو الواجب نظاماً؟</span>
                  </div>
                  <Textarea
                    value={fndCriteria}
                    onChange={(e) => setFndCriteria(e.target.value)}
                    rows={4}
                    className="text-xs bg-card border-border leading-relaxed resize-none"
                    placeholder="رقم المادة، اسم اللائحة، أو المعيار الحاكم..."
                  />
                </div>

                {/* 3. Cause */}
                <div className="p-3 rounded-xl border border-border bg-secondary/30 space-y-1.5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="font-bold text-primary text-[11px] block">3. Cause (السبب الجذري)</span>
                    <span className="text-[10px] text-muted-foreground block">لماذا حدثت الفجوة؟</span>
                  </div>
                  <Textarea
                    value={fndCause}
                    onChange={(e) => setFndCause(e.target.value)}
                    rows={4}
                    className="text-xs bg-card border-border leading-relaxed resize-none"
                    placeholder="الخلل الهيكلي، غياب الضابط، أو القصور..."
                  />
                </div>

                {/* 4. Consequence */}
                <div className="p-3 rounded-xl border border-border bg-secondary/30 space-y-1.5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="font-bold text-primary text-[11px] block">4. Consequence (الأثر)</span>
                    <span className="text-[10px] text-muted-foreground block">ما الضرر والخسارة المحتملة؟</span>
                  </div>
                  <Textarea
                    value={fndConsequence}
                    onChange={(e) => setFndConsequence(e.target.value)}
                    rows={4}
                    className="text-xs bg-card border-border leading-relaxed resize-none"
                    placeholder="الخسارة المالية، تشويه السمعة، أو التعطيل..."
                  />
                </div>

                {/* 5. Corrective Action */}
                <div className="p-3 rounded-xl border border-border bg-secondary/30 space-y-1.5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="font-bold text-primary text-[11px] block">5. Action (التوصية)</span>
                    <span className="text-[10px] text-muted-foreground block">ما الإجراء المصحح المستدام؟</span>
                  </div>
                  <Textarea
                    value={fndCorrectiveAction}
                    onChange={(e) => setFndCorrectiveAction(e.target.value)}
                    rows={4}
                    className="text-xs bg-card border-border leading-relaxed resize-none"
                    placeholder="توصية واضحة ومحددة ومسندة لجهة التنفيذ..."
                  />
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-2 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground text-[11px]">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  <span>الصياغة بأركان 5C تضمن قوة قبول الإدارة التنفيذية وتسهيل المتابعة مع لجنة المراجعة.</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={handlePush5CsFinding}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs gap-1.5 rounded-xl cursor-pointer shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>اعتماد وترحيل الملاحظة لسجل الملاحظات المؤسسي العام (IIA 2024)</span>
                  </Button>

                  <Link
                    to={`/findings?dept=${encodeURIComponent(currentDept.name)}&from=internal_audit&station=5`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border bg-secondary text-foreground text-xs font-bold hover:bg-accent transition-all"
                  >
                    <ExternalLink className="w-3 h-3 text-primary" />
                    <span>سجل الملاحظات العام</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Embedded Contextual Tool 6: Department Maturity Index */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                  تقييم النضج الرقابي
                </Badge>
                <h4 className="text-sm font-bold text-foreground">
                  مقياس نضج وجاهزية الضوابط الرقابية لـ {currentDept.name}:
                </h4>
              </div>
              <DepartmentMaturityIndex />
            </div>

            {/* Expanded CIA Diagnostic Quiz (Full 8 Scenario Questions) */}
            <Card className="border-border bg-card shadow-xs">
              <CardHeader className="pb-3 border-b border-border">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-sm font-bold text-foreground flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span>اختبار الكفاءة والجاهزية المهنية لمعايير المراجعة الدولية (CIA Competency Exam)</span>
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      8 أسئلة وسيناريوهات نوعية تحاكي اختبارات زمالة المراجع الداخلي المعتمد (CIA)
                    </p>
                  </div>
                  <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-mono self-start">
                    8 أسئلة تخصصية
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                {[
                  {
                    id: 1,
                    cat: "المعايير والتأسيس",
                    q: "1. وفق معايير المراجعة الداخلية الدولية IIA 2024، ما هي خط الدفاع التي تقع فيها وظيفة المراجعة الداخلية ضمن نموذج خطوط الدفاع الثلاثة؟",
                    opts: ["خط الدفاع الأول (الإدارة المباشرة)", "خط الدفاع الثاني (المخاطر والامتثال)", "خط الدفاع الثالث (التوكيد المستقل والموضوعي)", "خارج المنظومة تماماً"],
                    correct: 2,
                    explain: "المراجعة الداخلية تمثل خط الدفاع الثالث المستقل الذي يقدم توكيداً موضوعياً لمجلس الإدارة ولجنة المراجعة."
                  },
                  {
                    id: 2,
                    cat: "الاستقلالية والأخلاقيات",
                    q: "2. طلب الرئيس التنفيذي من مدير المراجعة الداخلية عدم تضمين ملاحظة اختلاس جوهرية في تقرير لجنة المراجعة. ما هو التصرف المعياري؟",
                    opts: ["الامتثال لطلب الرئيس التنفيذي لحماية سمعة الإدارة", "رفع التقرير كاملاً للجنة المراجعة مباشرة دون أي تعديل أو حذف", "تأجيل التقرير إلى العام القادم", "تسليم المهمة لمراجع خارجي دون إبلاغ اللجنة"],
                    correct: 1,
                    explain: "تنص المعايير وميثاق المراجعة على التبعية الوظيفية المستقلة للجنة المراجعة وحظر الرقابة الإدارية على نطاق التقارير."
                  },
                  {
                    id: 3,
                    cat: "الحوكمة والضوابط",
                    q: "3. ما هو المؤشر الأحمر (Red Flag) الأبرز في صلاحيات نظام ERP الذي ينبئ باختلاس محتمل غير مكتشف؟",
                    opts: ["صلاحية مدمجة لمستخدم واحد تتيح له إضافة المورد واعتماد أمر الصرف والدفع (تضارب SOD)", "تغيير كلمة المرور بشكل دوري كل 90 يوماً", "حفظ النسخ الاحتياطية خارج المنشأة", "استخدام خاصية الدخول الموحد SSO"],
                    correct: 0,
                    explain: "جمع صلاحية إنشاء المورد مع اعتماد الدفع يُعد انتهاكاً خطيراً للفصل بين المهام المتعارضة (SOD) ويمثل نافذة احتيال كبرى."
                  },
                  {
                    id: 4,
                    cat: "الفحص والعينات",
                    q: "4. في مجتمع مشتريات يتجاوز 10,000 أمر شراء سنوياً ومستوى ثقة مطلوب 95%، ما المنهجية الأنسب لاختبار الضوابط؟",
                    opts: ["عينة إحصائية عشوائية أو طبقية (25 إلى 45 مفردة) تُمثل المجتمع تمثيلاً إحصائياً", "فحص شامل 100% لكافة الـ 10,000 أمر شراء", "فحص أول 3 أوامر شراء من بداية السنة فقط", "فحص المعاملات التي يحددها مدير المشتريات بنفسه"],
                    correct: 0,
                    explain: "تعتمد المعايير العينات الإحصائية التي توفر تأكيداً معقولاً بمستوى ثقة 95% دون الحاجة لتكلفة وجهد فحص المجتمع بالكامل."
                  },
                  {
                    id: 5,
                    cat: "إعداد التقارير والمتابعة",
                    q: "5. ما هو المعيار الدولي الحاكم لمتابعة تصحيح الملاحظات وإغلاق الخطط التصحيحية مع الإدارة التنفيذية؟",
                    opts: ["المعيار 14.4 (متابعة نتائج المهمة والإجراءات التصحيحية)", "ترك المتابعة للمراجع الخارجي السنوي فقط", "إغلاق الملاحظة تلقائياً بعد مرور 30 يوماً دون فحص الأدلة", "عدم المتابعة إلا إذا طلبت الإدارة التنفيذية ذلك"],
                    correct: 0,
                    explain: "يلزم معيار IIA 14.4 نشاط المراجعة الداخلية بتأسيس منهجية لمتابعة وتأكيد قيام الإدارة بتنفيذ الإجراءات التصحيحية بكفاءة."
                  },
                  {
                    id: 6,
                    cat: "مكافحة الاحتيال",
                    q: "6. وفق أضلاع مثلث الاحتيال (Fraud Triangle)، ما هو الضلع الوحيد الذي تمتلك الإدارة والرقابة الداخلية القدرة المباشرة على التحكم فيه والحد منه؟",
                    opts: ["فرصة ارتكاب الاحتيال (Opportunity) عبر الضوابط المانعة والكاشفة", "الضغط المالي (Pressure) على الموظف", "التبرير الأخلاقي (Rationalization) لدى مرتكب الاحتيال", "الظروف المعيشية العامة"],
                    correct: 0,
                    explain: "الفرصة (Opportunity) هي الضلع الوحيد الخاضع للسيطرة المباشرة للمنشأة عبر تصميم وتفعيل ضوابط الرقابة الداخلية والفصل بين المهام."
                  },
                  {
                    id: 7,
                    cat: "ضمان وتحسين الجودة",
                    q: "7. كم مرة يلزم إجراء تقييم خارجي مستقل لبرنامج ضمان وتحسين الجودة (QAIP) وفق معايير IIA Global؟",
                    opts: ["مرة واحدة على الأقل كل 5 سنوات بواسطة مقيّم خارجي مستقل ومؤهل", "مرة واحدة كل 10 سنوات", "غير إلزامي، ويكتفى بالتقييم الداخلي السنوي فقط", "كل شهر مع كل تقرير تدقيق"],
                    correct: 0,
                    explain: "تنص المعايير الدولية على وجوب إجراء التقييم الخارجي المستقل لجودة نشاط المراجعة الداخلية مرة كل 5 سنوات على الأقل."
                  },
                  {
                    id: 8,
                    cat: "التحول والتقنيات",
                    q: "8. ما هي القيمة المضافة لاستخدام أساليب التدقيق بمساعدة الحاسب (CAATs) وأدوات الذكاء الاصطناعي في الفحص الميداني؟",
                    opts: ["القدرة على فحص مجتمع المعاملات بنسبة 100% ورصد الشذوذ والأنماط المعقدة دون الاعتماد فقط على العينات المحدودة", "الاستغناء الكامل عن المراجعين وتأصيل قرارات التدقيق دون تدخل بشري", "تأخير صدور التقارير الرقابية", "استبدال نظام ERP"],
                    correct: 0,
                    explain: "تمكّن أدوات CAATs والذكاء الاصطناعي المراجع من إجراء اختبارات شاملة 100% وتحليل البيانات الضخمة لكشف الاحتيال والانحرافات بدقة فائقة."
                  }
                ].map((item, qIdx) => (
                  <div key={qIdx} className="p-3.5 rounded-xl bg-secondary/30 border border-border space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-primary font-mono bg-primary/10 px-2 py-0.5 rounded">
                        {item.cat}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-mono">سؤال {item.id} من 8</span>
                    </div>
                    <h5 className="font-bold text-foreground text-xs leading-snug">{item.q}</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {item.opts.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            if (optIdx === item.correct) toast.success("إجابة صحيحة ومطابقة للمعايير الدولية! ✓");
                            else toast.error("إجابة غير دقيقة، راجع التفسير المعياري.");
                          }}
                          className={cn(
                            "p-2.5 rounded-xl border text-right transition-all cursor-pointer text-xs font-medium",
                            optIdx === item.correct ? "hover:border-success/60 hover:bg-success/5" : "hover:border-border/80 hover:bg-card"
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Completion Celebration Card */}
            <div className="bg-card border-2 border-primary/30 p-6 rounded-2xl shadow-sm text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-black text-foreground">
                تهانينا! لقد أتممت كافة محطات مهمة المراجعة الداخلية الميدانية
              </h3>
              <p className="text-xs text-muted-foreground max-w-xl mx-auto leading-relaxed">
                تم استيعاب وفحص الدورة التشغيلية، رصد الثغرات والاحتيال، بناء مصفوفة الـ RCM، حساب العينات، وصياغة الملاحظات التنفيذية وفق أعلى المعايير الدولية.
              </p>
              <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={onOpenDeptSelector}
                  className="font-bold text-xs gap-1.5 rounded-xl border-border cursor-pointer"
                >
                  <Building2 className="w-4 h-4 text-primary" />
                  <span>بدء مهمة فحص لإدارة أخرى (16 إدارة)</span>
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* SEQUENTIAL NAVIGATION FOOTER */}
        {/* ----------------------------------------------------------------- */}
        <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Badge className={cn("font-bold text-xs", currentStation.theme.badgeActive)}>
              {currentStation.keyLabel} • المحطة {activeStationId} من 5
            </Badge>
            <span className="text-xs text-muted-foreground">
              {currentStation.deliverable}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {prevStation && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handlePrevStation}
                className="text-xs font-bold gap-1.5 h-9 rounded-xl border-border cursor-pointer hover:bg-secondary"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>المفتاح السابق: {prevStation.shortTitle}</span>
              </Button>
            )}

            {nextStation && (
              <Button
                type="button"
                size="sm"
                onClick={handleNextStation}
                className={cn(
                  "text-xs font-bold gap-1.5 h-9 px-4 rounded-xl cursor-pointer shadow-xs",
                  nextStation.theme.nextBtn
                )}
              >
                <span>الانتقال إلى {nextStation.keyLabel}: {nextStation.shortTitle}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
