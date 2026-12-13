// src/components/internal-audit/InternalAuditRiskBasedPlanningGuide.tsx
// Comprehensive Pedagogical Guide for Step 4: Risk-Based Audit Planning (RBAAP)
// (التخطيط المبني على المخاطر: فهم الشركة، حصر الإدارات، سجل المخاطر، تقييمها، وإعداد الخطة السنوية)
// Fully aligned with IIA Global Internal Audit Standards (GIAS 2024 - Domain 4: Managing the IA Function, Standard 9.1 & 9.2),
// COSO ERM Framework, and Corporate Governance Frameworks for Audit Committees.

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Building2,
  Layers,
  FileText,
  Scale,
  ShieldCheck,
  CheckSquare,
  BrainCircuit,
  Target,
  Rocket,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Workflow,
  Download,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  SlidersHorizontal,
  FolderOpen,
  Eye,
  Users,
  Calendar,
  Clock,
  BarChart3,
  ExternalLink,
  RotateCcw,
  Play,
  FileSpreadsheet,
  Search,
  Filter,
  Activity,
  Zap,
  TrendingUp,
  FileCheck2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// DATA DEFINITIONS & TYPES
// ---------------------------------------------------------------------------

export interface PlanningAxis {
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: React.ElementType;
  coreConcept: string;
  whyItMatters: string;
  practicalSteps: string[];
  mandatoryRequirements: string[];
  deliverable: string;
  iiaStandardRef: string;
  goldenRule: string;
}

export const PLANNING_AXES: PlanningAxis[] = [
  {
    number: 1,
    title: "فهم الشركة ونموذج الأعمال وسياق الاستراتيجية (Understanding the Business Context)",
    shortTitle: "فهم المنشأة وسياق الأعمال",
    subtitle: "تحليل البيئة الداخلية والخارجية، الأهداف الاستراتيجية، ومصالح أصحاب المصلحة",
    icon: Building2,
    coreConcept: "بناء معرفة استقصائية متعمقة بطبيعة نشاط المنشأة، مصادر إيراداتها، سلاسل الإمداد، النظم التقنية، والبيئة التنظيمية والتنافسية قبل وضع أي خطة تدقيق.",
    whyItMatters: "التخطيط في معزل عن فهم استراتيجية الشركة يؤدي إلى مراجعات شكلية منفصلة عن الواقع، وإغفال المخاطر الحقيقية التي قد تهدد استمرارية المنظمة أو تضيع فرصها الاستراتيجية.",
    practicalSteps: [
      "مراجعة الخطة الاستراتيجية المعتمدة ومؤشرات الأداء الرئيسية (KPIs) للإدارة التنفيذية.",
      "إجراء مقابلات استطلاعية مع الرئيس التنفيذي، نواب الرئيس، ومدراء الإدارات الرئيسية.",
      "دراسة التقارير المالية السنوية والموازنة التقديرية وتقارير جهات الرقابة الخارجية.",
      "تحليل التغيرات الجوهرية (استحواذ، منتجات جديدة، توسع جغرافي، أو تحول رقمي)."
    ],
    mandatoryRequirements: [
      "فهم وتوثيق أهداف واستراتيجية المنظمة وفق معيار GIAS 9.1.",
      "مراعاة توقعات لجنة المراجعة ومجلس الإدارة والإدارة العليا.",
      "تحديث فهم السياق التشغيلي دورياً مع كل تغير جوهري في بيئة الأعمال."
    ],
    deliverable: "وثيقة تحليل سياق الأعمال والبيئة الاستراتيجية للمنشأة",
    iiaStandardRef: "Domain 4: Standard 9.1 (Understanding Governance, Risk & Control)",
    goldenRule: "لا يمكنك تقييم مخاطر ما لا تفهم كيف يعمل ويحقق القيمة في الأصل."
  },
  {
    number: 2,
    title: "حصر الإدارات ومجتمع المراجعة الشامل (Audit Universe Scoping & Inventory)",
    shortTitle: "بناء مجتمع المراجعة (Audit Universe)",
    subtitle: "حصر وتقسيم المنشأة إلى وحدات قابلة للتدقيق وتحديد دورات المراجعة",
    icon: Compass,
    coreConcept: "حصر شامل ومفهرس لكافة مكونات المنظمة القابلة للفحص الرقابي: الإدارات التشغيلية، الوظائف المساندة، الشركات التابعة، الفروع، النظم التقنية، والمشاريع الرأسمالية.",
    whyItMatters: "سقوط أي وحدة أو فرع أو نظام تقني من مجتمع المراجعة يعني وجود منطقة مظلمة (Blind Spot) لا تخضع لأي توكيد رقابي، مما يرفع احتمالية نشوء احتيال أو خسائر غير مكتشفة.",
    practicalSteps: [
      "تقسيم المنشأة لهيكل وحدات مراجعة (إدارات مركزية، فروع، دورات أعمال، مشاريع).",
      "إدراج الخدمات المسندة لجهات خارجية (Outsourced Third Parties) والشركات التابعة.",
      "تحديد حدود ونطاق كل وحدة ومسؤوليها وتاريخ آخر مراجعة خضعت لها.",
      "تصنيف دورة المراجعة للوحدات (عالية المخاطر: سنوياً، متوسطة: كل سنتين، منخفضة: كل 3 سنوات)."
    ],
    mandatoryRequirements: [
      "تحديث مجتمع المراجعة سنوياً أو عند حدوث تغيرات هيكلية بالمنشأة.",
      "شمول كافة الكيانات دون استثناء ومطابقتها مع السجلات الرسمية والتنظيمية.",
      "توثيق أسباب استبعاد أي وحدة غير قابلة للمراجعة مبرراً بلجنة المراجعة."
    ],
    deliverable: "سجل مجتمع المراجعة الشامل المحدث (Audit Universe Register)",
    iiaStandardRef: "Domain 4: Standard 9.1 (Audit Universe Maintenance)",
    goldenRule: "مجتمع المراجعة هو الخريطة الجغرافية الكاملة؛ ما لا يوجد على الخريطة لن يزوره المدقق أبداً."
  },
  {
    number: 3,
    title: "سجل المخاطر المؤسسي وتحديد أولويات الفحص (Enterprise Risk Register & Scoring)",
    shortTitle: "سجل المخاطر وتقييم الأولويات",
    subtitle: "تصنيف المخاطر، حساب درجات الاحتمالية والأثر، وبناء خريطة الحرارة (Heat Map)",
    icon: Layers,
    coreConcept: "تحديد المخاطر الكبرى المعيقة للأهداف، تقييمها بمنهجية علمية متسقة (الاحتمالية × الأثر)، واحتساب الخطر المتأصل والمتبقي لتوجيه موارد المراجعة نحو المناطق الأعلى خطورة.",
    whyItMatters: "موارد المراجعة من وقت وكوادر وميزانيات محدودة دائماً؛ والمنهجية المبنية على المخاطر (RBAAP) تضمن ألا يُنفق يوم عمل واحد في فحص نشاط منخفض الأهمية بينما الأنشطة الخطيرة مهملة.",
    practicalSteps: [
      "مراجعة وتحديث سجل المخاطر بالتعاون مع إدارة المخاطر (الخط الثاني) والإدارات التنفيذية.",
      "تقييم الاحتمالية (1 إلى 5) والأثر المالي والتشغيلي والسمعة (1 إلى 5) لكل خطر.",
      "تقييم فاعلية الضوابط الحالية لاحتساب مستوى الخطر المتبقي (Residual Risk).",
      "إسقاط النتائج على خريطة الحرارة (Heat Map) وترتيب وحدات مجتمع المراجعة تنازلياً."
    ],
    mandatoryRequirements: [
      "الاستناد إلى تقييم مخاطر موثق ومحدث ومبني على معايير موضوعية وفق GIAS 9.1.",
      "مراعاة مخاطر الاحتيال، الجرائم المالية، وأمن المعلومات في كل تقييم.",
      "مقارنة مستوى الخطر المتبقي مع شهية المخاطر (Risk Appetite) المعتمدة من المجلس."
    ],
    deliverable: "مصفوفة ترتيب الأولويات الرقابية وخريطة الحرارة (Audit Risk Heat Map)",
    iiaStandardRef: "Domain 4: Standard 9.1 & COSO ERM Framework",
    goldenRule: "حيثما كانت المخاطر أعلى، يجب أن يكون تركيز المراجعة أعمق وأسبق."
  },
  {
    number: 4,
    title: "إعداد واعتماد الخطة السنوية وخطة الموارد (Annual Plan Formulation & Approval)",
    shortTitle: "إعداد واعتماد الخطة السنوية (RBAAP)",
    subtitle: "تخصيص الساعات الرقابية، خطة الكفاءات، واعتماد لجنة المراجعة ومجلس الإدارة",
    icon: FileText,
    coreConcept: "تحويل مخرجات تقييم المخاطر إلى جدول مهام تنفيذية موزعة على أرباع السنة (Q1-Q4)، وحساب ساعات العمل المتاحة والكوادر المطلوبة، وتقديمها للجنة المراجعة للاعتماد الرسمي.",
    whyItMatters: "الخطة السنوية المعتمدة هي وثيقة الالتزام والتعاقد المهني بين رئيس المراجعة ولجنة المراجعة؛ وبدون اعتمادها الرسمي تفقد الإدارة غطاءها التنظيمي وموازنتها ومبررات إنجازها.",
    practicalSteps: [
      "تحويل الوحدات ذات الأولوية المرتفعة إلى مهام مراجعة مجدولة بالأرباع السنوية.",
      "حساب الطاقة الاستيعابية السنوية لفريق التدقيق (Available Auditor Hours).",
      "تخصيص هامش زمني للمهام الاستشارية الطارئة والتحقيقات الخاصة (15% - 20%).",
      "صياغة مذكرة تقديم الخطة للجنة المراجعة وعقد جلسة مناقشة لاعتمادها."
    ],
    mandatoryRequirements: [
      "إلزامية اعتماد الخطة السنوية وموازنتها من لجنة المراجعة وفق معيار GIAS 9.2.",
      "إخطار المجلس بالإدارة بأي قيود على الموارد تحد من قدرة المراجعة على تغطية المخاطر الجوهرية.",
      "مراجعة وتحديث الخطة دورياً خلال العام لتعكس أي مخاطر مستجدة (Dynamic Planning)."
    ],
    deliverable: "الخطة السنوية للمراجعة الداخلية المبنية على المخاطر المعتمدة (RBAAP)",
    iiaStandardRef: "Domain 4: Standard 9.2 (Internal Audit Plan Approval & Communication)",
    goldenRule: "الخطة ليست نصاً مقدساً ثابتاً، بل وثيقة حية ديناميكية تتكيف مع حركة المخاطر."
  }
];

// ---------------------------------------------------------------------------
// AUDIT UNIVERSE SIMULATION DATA (Full 16 Enterprise Departments)
// ---------------------------------------------------------------------------
export interface UniverseEntityItem {
  id: string;
  nameAr: string;
  category: "تشغيلية أساسية" | "وظائف مساندة" | "حوكمة ورقابة" | "تقنية ورقمية";
  inherentRisk: "حرج جداً" | "مرتفع" | "متوسط" | "منخفض";
  controlEffectiveness: "فعال" | "فعال جزئياً" | "ضعيف";
  residualRisk: "حرج جداً" | "مرتفع" | "متوسط" | "منخفض";
  auditCycle: "سنوي (Q1-Q4)" | "كل سنتين" | "كل 3 سنوات";
  plannedQuarter: "Q1" | "Q2" | "Q3" | "Q4" | "مؤجل للسنة القادمة";
  estimatedHours: number;
  auditObjective: string;
}

export const INITIAL_UNIVERSE_ENTITIES: UniverseEntityItem[] = [
  {
    id: "procurement",
    nameAr: "إدارة المشتريات وسلاسل الإمداد",
    category: "تشغيلية أساسية",
    inherentRisk: "حرج جداً",
    controlEffectiveness: "فعال جزئياً",
    residualRisk: "مرتفع",
    auditCycle: "سنوي (Q1-Q4)",
    plannedQuarter: "Q1",
    estimatedHours: 320,
    auditObjective: "فحص عدالة المنافسات والمطابقة وحوكمة أوامر الشراء واعتمادات التوريد ومؤشرات الاحتيال"
  },
  {
    id: "finance_treasury",
    nameAr: "الإدارة المالية والخزينة والاستثمار",
    category: "وظائف مساندة",
    inherentRisk: "حرج جداً",
    controlEffectiveness: "فعال جزئياً",
    residualRisk: "مرتفع",
    auditCycle: "سنوي (Q1-Q4)",
    plannedQuarter: "Q1",
    estimatedHours: 280,
    auditObjective: "التحقق من سلامة التسويات البنكية، سداد الالتزامات، والسيولة وإدارة التدفقات النقدية والودائع"
  },
  {
    id: "it_cybersecurity",
    nameAr: "تقنية المعلومات والأمن السيبراني",
    category: "تقنية ورقمية",
    inherentRisk: "حرج جداً",
    controlEffectiveness: "فعال جزئياً",
    residualRisk: "مرتفع",
    auditCycle: "سنوي (Q1-Q4)",
    plannedQuarter: "Q2",
    estimatedHours: 350,
    auditObjective: "اختبار ضوابط الهيئة الوطنية للأمن السيبراني NCA ECC، النسخ الاحتياطي، وصلاحيات الأنظمة"
  },
  {
    id: "warehouse_inventory",
    nameAr: "إدارة المستودعات ومراقبة المخزون",
    category: "تشغيلية أساسية",
    inherentRisk: "مرتفع",
    controlEffectiveness: "ضعيف",
    residualRisk: "مرتفع",
    auditCycle: "سنوي (Q1-Q4)",
    plannedQuarter: "Q2",
    estimatedHours: 240,
    auditObjective: "فحص دقة الجرد الدوري ومراقبة التوالف والراكد وضوابط الاستلام والصرف الآلي"
  },
  {
    id: "sales_contracts",
    nameAr: "المبيعات وإدارة العقود والإيرادات",
    category: "تشغيلية أساسية",
    inherentRisk: "مرتفع",
    controlEffectiveness: "فعال جزئياً",
    residualRisk: "مرتفع",
    auditCycle: "سنوي (Q1-Q4)",
    plannedQuarter: "Q3",
    estimatedHours: 260,
    auditObjective: "مراجعة سياسات التسعير، الخصومات التجارية، والاعتراف بالإيراد IFRS 15 والسقوف الائتمانية"
  },
  {
    id: "human_resources",
    nameAr: "الموارد البشرية ومسيرات الرواتب",
    category: "وظائف مساندة",
    inherentRisk: "متوسط",
    controlEffectiveness: "فعال",
    residualRisk: "متوسط",
    auditCycle: "كل سنتين",
    plannedQuarter: "Q3",
    estimatedHours: 180,
    auditObjective: "فحص احتساب البدلات، مكافأة نهاية الخدمة، ومطابقة مسيرات الرواتب بالتأمينات الاجتماعية"
  },
  {
    id: "projects_capex",
    nameAr: "المشاريع الرأسمالية والتوسعات",
    category: "تشغيلية أساسية",
    inherentRisk: "حرج جداً",
    controlEffectiveness: "فعال جزئياً",
    residualRisk: "مرتفع",
    auditCycle: "سنوي (Q1-Q4)",
    plannedQuarter: "Q4",
    estimatedHours: 300,
    auditObjective: "تقييم أوامر التغيير (Change Orders)، والالتزام بالميزانية المعتمدة ومستخلصات المقاولين"
  },
  {
    id: "legal_compliance",
    nameAr: "الشؤون القانونية والامتثال النظامي",
    category: "حوكمة ورقابة",
    inherentRisk: "مرتفع",
    controlEffectiveness: "فعال",
    residualRisk: "متوسط",
    auditCycle: "كل سنتين",
    plannedQuarter: "Q4",
    estimatedHours: 160,
    auditObjective: "التأكد من رصد القضايا والنزاعات ومطابقة متطلبات هيئة السوق المالية وهيئة الزكاة والضريبة"
  },
  {
    id: "cloud_infrastructure",
    nameAr: "البنية السحابية ومراكز البيانات",
    category: "تقنية ورقمية",
    inherentRisk: "مرتفع",
    controlEffectiveness: "فعال جزئياً",
    residualRisk: "مرتفع",
    auditCycle: "سنوي (Q1-Q4)",
    plannedQuarter: "Q3",
    estimatedHours: 240,
    auditObjective: "اختبار خطط استمرارية الأعمال للأنظمة السحابية والتعافي من الكوارث (DRP) وتشفير البيانات"
  },
  {
    id: "corporate_gov",
    nameAr: "أمانة سر المجلس ولجان الحوكمة",
    category: "حوكمة ورقابة",
    inherentRisk: "متوسط",
    controlEffectiveness: "فعال",
    residualRisk: "منخفض",
    auditCycle: "كل 3 سنوات",
    plannedQuarter: "مؤجل للسنة القادمة",
    estimatedHours: 120,
    auditObjective: "مراجعة محاضر الاجتماعات وإفصاحات تعارض المصالح وتقييم كفاءة لجان مجلس الإدارة"
  },
  {
    id: "internal_controls",
    nameAr: "الرقابة الداخلية وإدارة المخاطر (الخط 2)",
    category: "حوكمة ورقابة",
    inherentRisk: "متوسط",
    controlEffectiveness: "فعال",
    residualRisk: "منخفض",
    auditCycle: "كل 3 سنوات",
    plannedQuarter: "مؤجل للسنة القادمة",
    estimatedHours: 140,
    auditObjective: "تقييم نضج الخط الثاني للرقابة وجودة سجل المخاطر المؤسسي ERM وشهية المخاطر"
  },
  {
    id: "digital_marketing",
    nameAr: "التسويق الرقمي وإدارة الحملات",
    category: "وظائف مساندة",
    inherentRisk: "متوسط",
    controlEffectiveness: "فعال جزئياً",
    residualRisk: "متوسط",
    auditCycle: "كل سنتين",
    plannedQuarter: "مؤجل للسنة القادمة",
    estimatedHours: 150,
    auditObjective: "قياس كفاءة الإنفاق الإعلاني، وسلامة التعاقد مع المؤثرين والوكالات وحماية الهوية التجارية"
  },
  {
    id: "customer_service",
    nameAr: "خدمة العملاء ومراكز الاتصال",
    category: "تشغيلية أساسية",
    inherentRisk: "متوسط",
    controlEffectiveness: "فعال",
    residualRisk: "متوسط",
    auditCycle: "كل سنتين",
    plannedQuarter: "مؤجل للسنة القادمة",
    estimatedHours: 160,
    auditObjective: "فحص اتفاقيات مستوى الخدمة (SLAs) ومعدلات الاستجابة ومعالجة شكاوى العملاء الرسمية"
  },
  {
    id: "hse_safety",
    nameAr: "الصحة والسلامة المهنية والبيئة (HSE)",
    category: "تشغيلية أساسية",
    inherentRisk: "مرتفع",
    controlEffectiveness: "فعال",
    residualRisk: "متوسط",
    auditCycle: "كل سنتين",
    plannedQuarter: "مؤجل للسنة القادمة",
    estimatedHours: 190,
    auditObjective: "التحقق من خطط الطوارئ وتدابير السلامة في المواقع والحد من إصابات العمل والتوافق البيئي"
  },
  {
    id: "quality_assurance",
    nameAr: "إدارة الجودة الشاملة والاعتماد (QA)",
    category: "حوكمة ورقابة",
    inherentRisk: "متوسط",
    controlEffectiveness: "فعال",
    residualRisk: "منخفض",
    auditCycle: "كل 3 سنوات",
    plannedQuarter: "مؤجل للسنة القادمة",
    estimatedHours: 130,
    auditObjective: "متابعة معايير الجودة والأيزو وضوابط الرقابة النوعية والتوثيق الميداني للعمليات"
  },
  {
    id: "facility_assets",
    nameAr: "إدارة المرافق وصيانة الأصول والخدمات",
    category: "وظائف مساندة",
    inherentRisk: "متوسط",
    controlEffectiveness: "فعال",
    residualRisk: "منخفض",
    auditCycle: "كل 3 سنوات",
    plannedQuarter: "مؤجل للسنة القادمة",
    estimatedHours: 140,
    auditObjective: "مراجعة سجلات الصيانة الوقائية، وتأمين الأصول العقارية وكفاءة العقود الخدمية والمرافق"
  }
];

// CSV Utility with UTF-8 BOM for Arabic compatibility in Excel
function downloadCsvWithBom(filename: string, headers: string[], rows: (string | number)[][]) {
  const csvContent =
    "\uFEFF" +
    [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    ].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ---------------------------------------------------------------------------
// PROPS INTERFACE
// ---------------------------------------------------------------------------
interface InternalAuditRiskBasedPlanningGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  onNavigateLevel?: (lvl: number) => void;
}

export default function InternalAuditRiskBasedPlanningGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  onNavigateLevel
}: InternalAuditRiskBasedPlanningGuideProps) {
  // Universe Filter State
  const [universeCategoryFilter, setUniverseCategoryFilter] = useState<string>("all");
  const [universeSearchQuery, setUniverseSearchQuery] = useState<string>("");
  const [universeList, setUniverseList] = useState<UniverseEntityItem[]>(INITIAL_UNIVERSE_ENTITIES);

  // Active Axis Detail Selection
  const [selectedAxisNum, setSelectedAxisNum] = useState<number>(1);

  // Dynamic Planning Capacity Calculator State
  const [auditorHeadcount, setAuditorHeadcount] = useState<number>(3);
  const [weeksPerYear, setWeeksPerYear] = useState<number>(44); // excluding leave, holidays
  const [workingHoursPerWeek, setWorkingHoursPerWeek] = useState<number>(40);
  const [annualTrainingCpeHours, setAnnualTrainingCpeHours] = useState<number>(40); // 40h standard CPE per auditor
  const [chargeableRatio, setChargeableRatio] = useState<number>(75); // % of direct audit time
  const [contingencyBuffer, setContingencyBuffer] = useState<number>(15); // % for ad-hoc investigations

  // Calculated Capacity Figures
  const grossAvailableHours = auditorHeadcount * weeksPerYear * workingHoursPerWeek;
  const totalCpeTrainingHours = auditorHeadcount * annualTrainingCpeHours;
  const netAuditHours = Math.round(grossAvailableHours * (chargeableRatio / 100));
  const contingencyHours = Math.round(netAuditHours * (contingencyBuffer / 100));
  const plannedHoursCapacity = Math.max(0, netAuditHours - contingencyHours);

  // Sum of Planned Universe Hours in Year
  const totalPlannedUniverseHours = useMemo(() => {
    return universeList
      .filter(u => u.plannedQuarter !== "مؤجل للسنة القادمة")
      .reduce((sum, item) => sum + item.estimatedHours, 0);
  }, [universeList]);

  // Capacity Balance Evaluation
  const capacityStatus = useMemo(() => {
    const diff = plannedHoursCapacity - totalPlannedUniverseHours;
    if (diff >= 0) {
      return {
        status: "balanced",
        label: "الخطة متوازنة ومغطاة بالموارد المتاحة بالكامل ✓",
        badgeClass: "bg-success text-success-foreground border-success/40",
        diff,
        message: `يوجد فائض زمني تشغيلي قدره ${diff} ساعة يمكن استغلاله في تقديم استشارات رقابية ذات قيمة مضافة للإدارة العليا.`
      };
    }
    return {
      status: "deficit",
      label: `عجز زمني رقابي بمقدار ${Math.abs(diff)} ساعة`,
      badgeClass: "bg-destructive text-destructive-foreground border-destructive/40",
      diff: Math.abs(diff),
      message: `ساعات المهام المطلوبة تتجاوز طاقة الكادر المتاحة بـ ${Math.abs(diff)} ساعة. يوصى بترحيل إدارات ذات خطورة متوسطة أو الاستعانة بمصادر فحص خارجية (Co-Sourcing) أو طلب وظيفة إضافية من لجنة المراجعة.`
    };
  }, [plannedHoursCapacity, totalPlannedUniverseHours]);

  // Automated Risk-to-Frequency Scheduling Algorithm Engine
  const handleApplyRiskFrequencyAlgorithm = () => {
    const quarters: ("Q1" | "Q2" | "Q3" | "Q4")[] = ["Q1", "Q2", "Q3", "Q4"];
    let quarterPointer = 0;

    const updatedList = universeList.map((item) => {
      let updatedCycle: "سنوي (Q1-Q4)" | "كل سنتين" | "كل 3 سنوات";
      let updatedQuarter: "Q1" | "Q2" | "Q3" | "Q4" | "مؤجل للسنة القادمة";

      if (item.residualRisk === "حرج جداً" || item.residualRisk === "مرتفع") {
        updatedCycle = "سنوي (Q1-Q4)";
        updatedQuarter = quarters[quarterPointer % 4];
        quarterPointer++;
      } else if (item.residualRisk === "متوسط") {
        updatedCycle = "كل سنتين";
        if (quarterPointer % 2 === 0) {
          updatedQuarter = quarters[quarterPointer % 4];
        } else {
          updatedQuarter = "مؤجل للسنة القادمة";
        }
        quarterPointer++;
      } else {
        updatedCycle = "كل 3 سنوات";
        updatedQuarter = "مؤجل للسنة القادمة";
      }

      return {
        ...item,
        auditCycle: updatedCycle,
        plannedQuarter: updatedQuarter
      };
    });

    setUniverseList(updatedList);
    toast.success("تم تطبيق خوارزمية المخاطر ودورة الفحص بنجاح!", {
      description: "تمت إعادة جدولة مجتمع المراجعة وحساب الساعات وتوزيع المهام وفق معيار GIAS 9.1."
    });
  };

  // Manual Quarter Change Handler
  const handleUpdateQuarter = (entityId: string, newQuarter: "Q1" | "Q2" | "Q3" | "Q4" | "مؤجل للسنة القادمة") => {
    setUniverseList(prev =>
      prev.map(item => item.id === entityId ? { ...item, plannedQuarter: newQuarter } : item)
    );
  };

  // Reset Universe to Default
  const handleResetUniverse = () => {
    setUniverseList(INITIAL_UNIVERSE_ENTITIES);
    toast.info("تمت استعادة مجتمع المراجعة القياسي (16 إدارة)");
  };

  // Export Proposed Annual Plan to Enterprise Audit Plan (/audit-plan)
  const handleExportToAuditPlan = () => {
    const scheduledUnits = universeList.filter(u => u.plannedQuarter !== "مؤجل للسنة القادمة");
    const planPayload = {
      year: 2026,
      auditorHeadcount,
      weeksPerYear,
      workingHoursPerWeek,
      chargeableRatio,
      contingencyBuffer,
      grossAvailableHours,
      totalCpeTrainingHours,
      netAuditHours,
      plannedHoursCapacity,
      totalPlannedUniverseHours,
      capacityBalanceHours: plannedHoursCapacity - totalPlannedUniverseHours,
      exportedAt: new Date().toISOString(),
      source: "internal_audit_map_stage_4",
      units: scheduledUnits.map(u => ({
        id: u.id,
        nameAr: u.nameAr,
        category: u.category,
        inherentRisk: u.inherentRisk,
        controlEffectiveness: u.controlEffectiveness,
        residualRisk: u.residualRisk,
        auditCycle: u.auditCycle,
        plannedQuarter: u.plannedQuarter,
        estimatedHours: u.estimatedHours,
        scopeObjective: u.auditObjective
      }))
    };

    try {
      localStorage.setItem("ia_plan_imported_from_map", JSON.stringify(planPayload));
      toast.success("تم تصدير مسودة الخطة السنوية بنجاح إلى نظام خطة المراجعة (/audit-plan)!", {
        description: `تم حفظ ${scheduledUnits.length} مهمة مراجعة مجدولة بإجمالي ${totalPlannedUniverseHours} ساعة رقابية.`,
        action: {
          label: "فتح خطة المراجعة",
          onClick: () => {
            window.location.href = "/audit-plan";
          }
        }
      });
    } catch {
      toast.error("حدث خطأ أثناء تصدير الخطة");
    }
  };

  // CSV Export: Annual Audit Plan
  const handleDownloadAnnualPlanCSV = () => {
    const scheduled = universeList.filter(u => u.plannedQuarter !== "مؤجل للسنة القادمة");
    const headers = [
      "كود الوحدة",
      "اسم الوحدة / الإدارة",
      "التصنيف التشغيلي",
      "الخطر المتأصل",
      "فاعلية الضوابط",
      "الخطر المتبقي",
      "دورة الفحص",
      "الربع المجدول (2026)",
      "الساعات التقديرية",
      "هدف ونطاق الفحص المقترح"
    ];
    const rows = scheduled.map(u => [
      u.id,
      u.nameAr,
      u.category,
      u.inherentRisk,
      u.controlEffectiveness,
      u.residualRisk,
      u.auditCycle,
      u.plannedQuarter,
      u.estimatedHours,
      u.auditObjective
    ]);
    downloadCsvWithBom(`Internal_Audit_Annual_Plan_2026_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
    toast.success("تم تنزيل جدول الخطة السنوية المعتمدة (CSV) بنجاح ✓");
  };

  // CSV Export: Audit Universe Matrix
  const handleDownloadUniverseCSV = () => {
    const headers = [
      "كود الوحدة",
      "اسم الوحدة / الإدارة",
      "التصنيف",
      "الخطر المتأصل",
      "فاعلية الضوابط",
      "الخطر المتبقي",
      "دورة الفحص المقررة",
      "حالة الجدولة",
      "الساعات التقديرية",
      "النطاق الرقابي"
    ];
    const rows = universeList.map(u => [
      u.id,
      u.nameAr,
      u.category,
      u.inherentRisk,
      u.controlEffectiveness,
      u.residualRisk,
      u.auditCycle,
      u.plannedQuarter,
      u.estimatedHours,
      u.auditObjective
    ]);
    downloadCsvWithBom(`Audit_Universe_Inventory_16_Depts_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
    toast.success("تم تنزيل مصفوفة مجتمع المراجعة الشامل (CSV) بنجاح ✓");
  };

  // CSV Export: Capacity & Resource Study
  const handleDownloadCapacityStudyCSV = () => {
    const headers = ["البند الرقابي", "القيمة التقديرية", "الوحدة", "الشرح والمعيار"];
    const rows = [
      ["عدد مراجعي الإدارة المتاحين", auditorHeadcount, "مراجعين", "كادر المراجعة الداخلية الفعلي"],
      ["أسابيع العمل السنوية الصافية", weeksPerYear, "أسبوع", "بعد خصم الإجازات الرسمية والسنوية"],
      ["ساعات العمل الأسبوعية", workingHoursPerWeek, "ساعة/أسبوع", "ساعات الدوام التعاقدي"],
      ["إجمالي الساعات المتاحة نظرياً", grossAvailableHours, "ساعة", "الطاقة الإجمالية القصوى لكادر الإدارة"],
      ["ساعات التطوير المهني المستمر CPE", totalCpeTrainingHours, "ساعة", "معيار GIAS Domain 2 للاحترافية المهنية"],
      ["نسبة التدقيق المباشر المخصصة", `${chargeableRatio}%`, "نسبة مئوية", "الوقت المخصص للعمل الميداني وإعداد التقارير"],
      ["إجمالي ساعات التدقيق المباشر", netAuditHours, "ساعة", "صافي ساعات الفحص الفعلي"],
      ["هامش الطوارئ والتحقيقات الخاصة", `${contingencyBuffer}%`, "نسبة مئوية", "احتياطي لطلبات لجنة المراجعة العاجلة"],
      ["ساعات احتياطي الطوارئ", contingencyHours, "ساعة", "ساعات محجوزة للاستشارات والتحقيقات"],
      ["صافي الطاقة الاستيعابية للخطة", plannedHoursCapacity, "ساعة", "الساعات المتاحة لمهام الخطة السنوية المجدولة"],
      ["إجمالي الساعات المطلوبة لمجتمع المراجعة", totalPlannedUniverseHours, "ساعة", "مجموع ساعات الوحدات المجدولة في هذا العام"],
      ["الفارق التشغيلي (فائض / عجز)", plannedHoursCapacity - totalPlannedUniverseHours, "ساعة", capacityStatus.label],
      ["التوصية التنظيمية للجنة المراجعة", capacityStatus.status === "balanced" ? "الخطة معتمدة ومغطاة بالموارد" : "يتطلب إسناد خارجي أو تعيين كادر", "توصية", capacityStatus.message]
    ];
    downloadCsvWithBom(`Audit_Capacity_Study_RBAAP_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
    toast.success("تم تنزيل دراسة الطاقة الاستيعابية وتوزيع الساعات (CSV) بنجاح ✓");
  };

  // Filtered Universe
  const filteredUniverse = useMemo(() => {
    return universeList.filter(u => {
      const matchCat = universeCategoryFilter === "all" || u.category === universeCategoryFilter;
      const matchSearch =
        universeSearchQuery.trim() === "" ||
        u.nameAr.includes(universeSearchQuery.trim()) ||
        u.auditObjective.includes(universeSearchQuery.trim());
      return matchCat && matchSearch;
    });
  }, [universeCategoryFilter, universeSearchQuery, universeList]);

  // Current Active Axis
  const currentAxis = useMemo(() => {
    return PLANNING_AXES.find(a => a.number === selectedAxisNum) || PLANNING_AXES[0];
  }, [selectedAxisNum]);

  // Level 4 Completed Axes Count
  const axesDoneCount = [1, 2, 3, 4].filter(n => completedItems[`level_4_axis_${n}`]).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* ========================================================================= */}
      {/* 1. COCKPIT HEADER: SUMMARY & STATS BAR */}
      {/* ========================================================================= */}
      <div className="p-5 md:p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-bold gap-1 bg-primary/5">
                <Compass className="w-3.5 h-3.5" />
                <span>المحطة الرابعة في رحلة التعلم الرقابي</span>
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono">
                RBAAP • معايير IIA 9.1 & 9.2 • سجل المخاطر • حصر الإدارات الـ 16
              </Badge>
            </div>

            <h2 className="text-lg md:text-xl font-black text-foreground">
              التخطيط المبني على المخاطر: فهم المنشأة، حصر الإدارات، وتقييم الأولويات وإعداد الخطة السنوية
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              التعلم العملي لكيفية بناء خطة المراجعة الداخلية السنوية المبنية على المخاطر (Risk-Based Annual Audit Plan):
              استكشاف نموذج أعمال الشركة وأهدافها، حصر مجتمع المراجعة الشامل (Audit Universe)، مواءمة وتقييم سجل المخاطر المؤسسي،
              واحتساب الطاقة الاستيعابية للساعات واعتماد الخطة رسمياً من لجنة المراجعة.
            </p>

            {/* Quick KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="text-muted-foreground block text-[10px]">مجتمع المراجعة:</span>
                <strong className="text-foreground text-sm font-mono font-bold">16 إدارة وكيان قابلة للتدقيق</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="text-muted-foreground block text-[10px]">المنهجية المعتمدة:</span>
                <strong className="text-foreground text-sm font-mono font-bold">GIAS 9.1 & COSO ERM</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="text-muted-foreground block text-[10px]">ساعات الخطة السنوية:</span>
                <strong className="text-primary text-sm font-mono font-bold">{totalPlannedUniverseHours} ساعة فحص</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="text-muted-foreground block text-[10px]">نقاط الخبرة المتاحة:</span>
                <strong className="text-success text-sm font-mono font-bold">+200 XP إتقان</strong>
              </div>
            </div>
          </div>

          {/* Gamified Progress Box */}
          <div className="shrink-0 flex flex-col items-center justify-center p-5 rounded-2xl bg-secondary/30 border border-border text-center space-y-3 min-w-[210px]">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-xl font-black text-foreground font-mono">
                {axesDoneCount} / 4 مكتمل
              </div>
              <p className="text-xs text-muted-foreground">محاور التخطيط الرقابي</p>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 overflow-hidden border border-border">
              <div
                className="bg-primary h-full transition-all duration-500 rounded-full"
                style={{ width: `${(axesDoneCount / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* LIVE PLATFORM BRIDGES (كسر الجزر المنعزلة وربط المرحلة بالنظام الحي) */}
        {/* ========================================================================= */}
        <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/20 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary shrink-0" />
            <div>
              <span className="font-bold text-foreground block">منظومة التخطيط الحي المترابطة (Live Connected RBAAP Ecosystem):</span>
              <p className="text-muted-foreground text-[11px]">
                ترتبط هذه المرحلة مباشرة بمحركات المنصة التشغيلية لتغذية البيانات الحية والمزامنة الآلية مع خطة ولجنة المراجعة
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Link
              to="/audit-universe"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-[11px] font-bold transition-all"
              title="الانتقال إلى مجتمع المراجعة الحي"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>مجتمع المراجعة (/audit-universe)</span>
            </Link>

            <Link
              to="/risks"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-[11px] font-bold transition-all"
              title="الانتقال لسجل وخريطة المخاطر"
            >
              <Layers className="w-3.5 h-3.5 text-warning" />
              <span>سجل المخاطر (/risks)</span>
            </Link>

            <Link
              to="/audit-plan"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-[11px] font-bold transition-all"
              title="الانتقال لخطة المراجعة المؤسسية"
            >
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span>خطة المراجعة (/audit-plan)</span>
            </Link>

            <Link
              to="/audit-charter"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-[11px] font-bold transition-all"
              title="الانتقال إلى ميثاق المراجعة"
            >
              <FileText className="w-3.5 h-3.5 text-info" />
              <span>ميثاق المراجعة (/audit-charter)</span>
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SUB-NAVIGATION TABS (Gradual Revelation) */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-border">
          <Button
            type="button"
            onClick={() => setActiveSubNode("understanding_business")}
            variant={activeSubNode === "understanding_business" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>1. فهم المنشأة وسياق الأعمال</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("audit_universe")}
            variant={activeSubNode === "audit_universe" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>2. حصر الإدارات ومجتمع المراجعة (Universe)</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("risk_register")}
            variant={activeSubNode === "risk_register" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3. سجل المخاطر وخريطة الحرارة والجدولة الآلية</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("annual_plan")}
            variant={activeSubNode === "annual_plan" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>4. حاسبة الساعات واعتماد الخطة (RBAAP)</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("axes")}
            variant={activeSubNode === "axes" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>5. المحاور التخصصية واختبار الإتقان (+50 XP)</span>
          </Button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: فهم الشركة وسياق الأعمال (understanding_business) */}
      {/* ========================================================================= */}
      {activeSubNode === "understanding_business" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              <div>
                <h3 className="text-base font-black text-foreground">
                  استكشاف وفهم سياق أعمال المنشأة وأهدافها الاستراتيجية
                </h3>
                <p className="text-xs text-muted-foreground">
                  المرحلة التمهيدية الأولى لبناء خطة المراجعة بموجب معيار GIAS 9.1
                </p>
              </div>
            </div>

            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              قبل الشروع في كتابة خطة التدقيق، يُلزم معيار المراجعة العالمي (Standard 9.1) رئيس وفريق المراجعة بفهم
              استراتيجية المنظمة، ونموذج توليد القيمة (Business Model)، وتوقعات أصحاب المصلحة، والتغيرات الاقتصادية والتقنية المحيطة.
            </p>

            {/* 4 Diagnostic Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              <Card className="border-border bg-secondary/30 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  1
                </div>
                <h4 className="font-bold text-foreground text-xs">الأهداف ومؤشرات الأداء (KPIs)</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  فهم الأولويات السنوية ومستهدفات النمو والربحية والتوسع لربط خطة الفحص بما يهم الإدارة العليا والمجلس.
                </p>
                <Badge variant="outline" className="text-[10px]">استراتيجية المنشأة</Badge>
              </Card>

              <Card className="border-border bg-secondary/30 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  2
                </div>
                <h4 className="font-bold text-foreground text-xs">سلاسل الإمداد والعمليات الحرجة</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  تحديد العمليات التي إذا توقفت تعطلت أعمال المنشأة (مثل المشتريات، سلاسل التوريد، ومستودعات التوزيع).
                </p>
                <Badge variant="outline" className="text-[10px]">العمليات الحيوية</Badge>
              </Card>

              <Card className="border-border bg-secondary/30 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  3
                </div>
                <h4 className="font-bold text-foreground text-xs">البيئة التنظيمية والامتثال</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  حصر المتطلبات الإلزامية وأطر الحوكمة والرقابة الصادرة عن الجهات الرقابية والقطاعية المعتمدة.
                </p>
                <Badge variant="outline" className="text-[10px]">الامتثال القانوني</Badge>
              </Card>

              <Card className="border-border bg-secondary/30 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  4
                </div>
                <h4 className="font-bold text-foreground text-xs">البنية التقنية والتحول الرقمي</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  تحديد أنظمة ERP الأساسية، البوابات السحابية، ودرجة الاعتماد على الأتمتة ومخاطر الأمن السيبراني.
                </p>
                <Badge variant="outline" className="text-[10px]">الأنظمة والسيبرانية</Badge>
              </Card>
            </div>

            {/* Practical Interview Guide */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-3 text-xs">
              <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-warning" />
                المقابلات الاستطلاعية السنوية مع قادة المنشأة (Executive Planning Interviews):
              </h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                يجري رئيس المراجعة لقاءات سنوية رسمية مع الرئيس التنفيذي، المدير المالي، مدراء العمليات، ومسؤولي المخاطر
                والامتثال لطرح السؤال الجوهري: <em>"ما هي المخاطر الثلاثة الكبرى التي تقلقك وقد تحول دون تحقيق مستهدفات إدارتك؟"</em>.
                هذه الإفادات تشكل مدخلاً نوعياً حاسماً لضبط درجات الخطر في الخطة.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: حصر الإدارات ومجتمع المراجعة (audit_universe) */}
      {/* ========================================================================= */}
      {activeSubNode === "audit_universe" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <h3 className="text-base font-black text-foreground">
                    سجل مجتمع المراجعة الشامل (Audit Universe Inventory) - الـ 16 إدارة
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    حصر وتقسيم المنشأة إلى وحدات قابلة للتدقيق وتحديد دورة الفحص وتوزيع الأرباع السنوية
                  </p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  type="button"
                  onClick={handleDownloadUniverseCSV}
                  variant="outline"
                  size="sm"
                  className="rounded-xl text-xs font-bold gap-1.5 h-8 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تنزيل المجتمع (CSV)</span>
                </Button>

                <Button
                  type="button"
                  onClick={handleResetUniverse}
                  variant="ghost"
                  size="sm"
                  className="rounded-xl text-xs gap-1 h-8 text-muted-foreground hover:text-foreground cursor-pointer"
                  title="استعادة الحالة الأصلية للمجتمع"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>استعادة الضبط</span>
                </Button>
              </div>
            </div>

            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
              {/* Category Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {["all", "تشغيلية أساسية", "وظائف مساندة", "حوكمة ورقابة", "تقنية ورقمية"].map((cat) => (
                  <Button
                    key={cat}
                    type="button"
                    onClick={() => setUniverseCategoryFilter(cat)}
                    variant={universeCategoryFilter === cat ? "default" : "outline"}
                    size="sm"
                    className="rounded-lg text-[11px] h-7 px-2.5 cursor-pointer shrink-0"
                  >
                    {cat === "all" ? "كافة الوحدات (16)" : cat}
                  </Button>
                ))}
              </div>

              {/* Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={universeSearchQuery}
                  onChange={(e) => setUniverseSearchQuery(e.target.value)}
                  placeholder="بحث في الإدارات أو الأهداف..."
                  className="w-full text-xs pr-8 pl-3 py-1.5 rounded-lg border border-border bg-secondary/30 text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Universe Table Presentation */}
            <div className="border border-border rounded-xl overflow-hidden text-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-secondary/40 border-b border-border text-[11px] font-bold text-muted-foreground">
                      <th className="p-3">الوحدة / الإدارة القابلة للمراجعة</th>
                      <th className="p-3">التصنيف</th>
                      <th className="p-3">الخطر المتأصل</th>
                      <th className="p-3">فاعلية الضوابط</th>
                      <th className="p-3">الخطر المتبقي</th>
                      <th className="p-3">دورة الفحص</th>
                      <th className="p-3">الربع المجدول (انقر للتغيير)</th>
                      <th className="p-3 text-center">الساعات التقديرية</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredUniverse.map((entity) => (
                      <tr key={entity.id} className="hover:bg-secondary/20 transition-colors">
                        <td className="p-3 font-bold text-foreground">
                          <div>{entity.nameAr}</div>
                          <span className="text-[10px] text-muted-foreground font-normal line-clamp-1">
                            {entity.auditObjective}
                          </span>
                        </td>
                        <td className="p-3 text-muted-foreground text-[11px] whitespace-nowrap">
                          {entity.category}
                        </td>
                        <td className="p-3">
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px] font-bold whitespace-nowrap",
                              entity.inherentRisk === "حرج جداً" ? "border-destructive/40 text-destructive bg-destructive/5" :
                              entity.inherentRisk === "مرتفع" ? "border-warning/40 text-warning bg-warning/5" :
                              "border-info/40 text-info"
                            )}
                          >
                            {entity.inherentRisk}
                          </Badge>
                        </td>
                        <td className="p-3 text-muted-foreground text-[11px] whitespace-nowrap">
                          {entity.controlEffectiveness}
                        </td>
                        <td className="p-3">
                          <Badge
                            className={cn(
                              "text-[10px] font-bold whitespace-nowrap",
                              entity.residualRisk === "حرج جداً" ? "bg-destructive text-destructive-foreground" :
                              entity.residualRisk === "مرتفع" ? "bg-warning text-warning-foreground" :
                              entity.residualRisk === "متوسط" ? "bg-info text-info-foreground" :
                              "bg-success text-success-foreground"
                            )}
                          >
                            {entity.residualRisk}
                          </Badge>
                        </td>
                        <td className="p-3 text-muted-foreground text-[11px] font-mono whitespace-nowrap">
                          {entity.auditCycle}
                        </td>
                        <td className="p-3">
                          <select
                            value={entity.plannedQuarter}
                            onChange={(e) => handleUpdateQuarter(entity.id, e.target.value as any)}
                            className={cn(
                              "text-[11px] font-mono font-bold px-2 py-1 rounded-lg border border-border bg-card cursor-pointer focus:outline-hidden",
                              entity.plannedQuarter === "مؤجل للسنة القادمة"
                                ? "text-muted-foreground border-dashed bg-secondary/30"
                                : "text-primary border-primary/30 bg-primary/5"
                            )}
                          >
                            <option value="Q1">Q1 (الربع الأول)</option>
                            <option value="Q2">Q2 (الربع الثاني)</option>
                            <option value="Q3">Q3 (الربع الثالث)</option>
                            <option value="Q4">Q4 (الربع الرابع)</option>
                            <option value="مؤجل للسنة القادمة">مؤجل للسنة القادمة</option>
                          </select>
                        </td>
                        <td className="p-3 text-center font-mono font-bold text-foreground whitespace-nowrap">
                          {entity.estimatedHours} س
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/20 text-xs text-muted-foreground flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <span className="font-bold text-primary">إجمالي الساعات المطلوبة للوحدات المجدولة في هذا العام:</span>
                <strong className="text-foreground font-mono text-sm">{totalPlannedUniverseHours} ساعة تدقيق مباشر</strong>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Link
                  to="/audit-universe"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-all"
                  title="استعراض وإدارة مجتمع المراجعة المؤسسي الحي"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>مجتمع المراجعة الحي (/audit-universe)</span>
                </Link>
                <Link
                  to="/risks"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all"
                  title="سجل المخاطر المؤسسي الشامل"
                >
                  <Layers className="w-3.5 h-3.5 text-primary" />
                  <span>سجل المخاطر الحي (/risks)</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: سجل المخاطر وخريطة الحرارة والجدولة الآلية (risk_register) */}
      {/* ========================================================================= */}
      {activeSubNode === "risk_register" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <h3 className="text-base font-black text-foreground">
                    سجل المخاطر وخريطة الحرارة وخوارزمية الجدولة الآلية (RBAAP Engine)
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    خوارزمية الربط العلمي بين مستويات الخطر المتبقي وتكرار المراجعة (GIAS 9.1 & COSO ERM)
                  </p>
                </div>
              </div>

              {/* Algorithm Trigger Action */}
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  type="button"
                  onClick={handleApplyRiskFrequencyAlgorithm}
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer shadow-xs"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>تطبيق خوارزمية الجدولة الآلية</span>
                </Button>

                <Button
                  type="button"
                  onClick={handleDownloadUniverseCSV}
                  variant="outline"
                  size="sm"
                  className="text-xs font-bold gap-1.5 h-8 rounded-xl border-border cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تصدير المصفوفة (CSV)</span>
                </Button>
              </div>
            </div>

            {/* Algorithmic Scheduling Logic Box */}
            <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-3 text-xs">
              <div className="flex items-center gap-2 text-foreground font-bold text-xs">
                <BrainCircuit className="w-4 h-4 text-primary" />
                <span>قاعدة خوارزمية الربط المباشر بين درجة الخطر ودورة المراجعة (Scheduling Formula):</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                تنص أفضل الممارسات المهنية (معايير IIA GIAS 2024) على أن توجيه موارد المراجعة يتبع تلقائياً مستويات الخطر المتبقي، حيث تحتسب الخوارزمية الجدولة كالتالي:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 space-y-1">
                  <span className="font-bold text-destructive text-xs block">خطر متبقي حرج جداً أو مرتفع (Score 15-25):</span>
                  <p className="text-[11px] text-muted-foreground">
                    دورة تدقيق سنوية إلزامية (Annual Audit) دون أي استثناء، وتوزع مهامها عبر أرباع العام الحالي Q1-Q4.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-warning/10 border border-warning/30 space-y-1">
                  <span className="font-bold text-warning text-xs block">خطر متبقي متوسط (Score 8-14):</span>
                  <p className="text-[11px] text-muted-foreground">
                    دورة تدقيق كل سنتين (Biennial Audit)، يُجدول 50% منها في العام الحالي ويؤجل الباقي للعام التالي.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-success/10 border border-success/30 space-y-1">
                  <span className="font-bold text-success text-xs block">خطر متبقي منخفض (Score 1-7):</span>
                  <p className="text-[11px] text-muted-foreground">
                    دورة تدقيق كل 3 سنوات (Triennial Audit)، تخضع لمراقبة مؤشرات مستمرة وتؤجل للسنوات القادمة.
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Risk Categories Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-1">
              <Card className="border-border bg-secondary/30 p-3 rounded-xl space-y-1.5 text-xs">
                <span className="text-[10px] font-mono text-primary font-bold">1. المخاطر الاستراتيجية</span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  تغيرات السوق، المنافسة، فشل التوسع، أو تعثر تحقيق الأهداف طويلة الأجل.
                </p>
              </Card>

              <Card className="border-border bg-secondary/30 p-3 rounded-xl space-y-1.5 text-xs">
                <span className="text-[10px] font-mono text-warning font-bold">2. المخاطر التشغيلية</span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  فشل سلاسل الإمداد، تلف المخزون، أخطاء الإنتاج، أو ضعف كفاءة العمليات.
                </p>
              </Card>

              <Card className="border-border bg-secondary/30 p-3 rounded-xl space-y-1.5 text-xs">
                <span className="text-[10px] font-mono text-destructive font-bold">3. المخاطر المالية</span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  تعثر السيولة، مخاطر الائتمان والتحصيل، تقلبات العملات، أو التلاعب بالقوائم.
                </p>
              </Card>

              <Card className="border-border bg-secondary/30 p-3 rounded-xl space-y-1.5 text-xs">
                <span className="text-[10px] font-mono text-info font-bold">4. مخاطر الالتزام والنظامية</span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  مخالفة لوائح هيئة السوق المالية، متطلبات العمل، أو غرامات هيئة الزكاة.
                </p>
              </Card>

              <Card className="border-border bg-secondary/30 p-3 rounded-xl space-y-1.5 text-xs">
                <span className="text-[10px] font-mono text-primary font-bold">5. المخاطر السيبرانية والسمعة</span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  اختراق البيانات، تعطل نظم ERP، وفضائح الاحتيال والإضرار بالعلامة التجارية.
                </p>
              </Card>
            </div>

            {/* Heat Map Visual Representation */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  مصفوفة الاحتمالية والأثر (5×5 Risk Heat Map Matrix):
                </h4>
                <Badge variant="outline" className="text-[10px]">منهجية معايير GIAS 2024</Badge>
              </div>

              {/* 3 Priority Tiers */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/30 space-y-1 text-xs">
                  <Badge className="bg-destructive text-destructive-foreground text-[10px] font-bold">
                    المنطقة الحمراء (درجة 16 إلى 25)
                  </Badge>
                  <strong className="text-foreground block text-xs">أولوية رقابية قصوى (إلزام سنوي):</strong>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    يجب إدراجها حتماً في خطة العام الحالي وفحصها تفصيلياً (مثل المشتريات، الخزينة، الأمن السيبراني، والمشاريع).
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-warning/10 border border-warning/30 space-y-1 text-xs">
                  <Badge className="bg-warning text-warning-foreground text-[10px] font-bold">
                    المنطقة الصفراء (درجة 8 إلى 15)
                  </Badge>
                  <strong className="text-foreground block text-xs">أولوية متوسطة (كل سنتين):</strong>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    تدرج بالتناوب وتخضع لاختبارات رقابية محددة (مثل المبيعات، المستودعات، والموارد البشرية).
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-success/10 border border-success/30 space-y-1 text-xs">
                  <Badge className="bg-success text-success-foreground text-[10px] font-bold">
                    المنطقة الخضراء (درجة 1 إلى 7)
                  </Badge>
                  <strong className="text-foreground block text-xs">أولوية منخفضة (كل 3 سنوات):</strong>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    تخضع لمراقبة مستمرة أو فحص دوري خفيف طالما ظلت ضوابطها مستقرة (مثل أمانة سر الحوكمة).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: إعداد واعتماد الخطة السنوية وحاسبة الساعات (annual_plan) */}
      {/* ========================================================================= */}
      {activeSubNode === "annual_plan" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <h3 className="text-base font-black text-foreground">
                    حاسبة الساعات الرقابية وإعداد الخطة السنوية (RBAAP Capacity Calculator)
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    موازنة حجم الساعات المتاحة مع متطلبات مجتمع المراجعة وفق معيار GIAS 9.2
                  </p>
                </div>
              </div>
              <Badge className={cn("text-xs font-bold px-3 py-1.5 border", capacityStatus.badgeClass)}>
                {capacityStatus.label}
              </Badge>
            </div>

            {/* Capacity Interactive Simulator Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-xl bg-secondary/30 border border-border text-xs">
              <div className="space-y-1">
                <label className="text-muted-foreground block text-[11px] font-bold">
                  عدد مراجعي الإدارة (Headcount):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={1}
                    max={15}
                    step={1}
                    value={auditorHeadcount}
                    onChange={(e) => setAuditorHeadcount(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <strong className="font-mono text-foreground text-sm w-8 text-center">{auditorHeadcount}</strong>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-muted-foreground block text-[11px] font-bold">
                  أسابيع العمل الفعلية بالعام:
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={38}
                    max={48}
                    step={1}
                    value={weeksPerYear}
                    onChange={(e) => setWeeksPerYear(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <strong className="font-mono text-foreground text-sm w-8 text-center">{weeksPerYear}</strong>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-muted-foreground block text-[11px] font-bold">
                  ساعات التدريب المستمر CPE للمراجع:
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={20}
                    max={80}
                    step={10}
                    value={annualTrainingCpeHours}
                    onChange={(e) => setAnnualTrainingCpeHours(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <strong className="font-mono text-foreground text-sm w-10 text-center">{annualTrainingCpeHours}س</strong>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-muted-foreground block text-[11px] font-bold">
                  نسبة التدقيق المباشر (Chargeable %):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={60}
                    max={85}
                    step={5}
                    value={chargeableRatio}
                    onChange={(e) => setChargeableRatio(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <strong className="font-mono text-foreground text-sm w-10 text-center">{chargeableRatio}%</strong>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-muted-foreground block text-[11px] font-bold">
                  احتياطي الطوارئ والتحقيقات (Buffer %):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={10}
                    max={25}
                    step={5}
                    value={contingencyBuffer}
                    onChange={(e) => setContingencyBuffer(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <strong className="font-mono text-foreground text-sm w-10 text-center">{contingencyBuffer}%</strong>
                </div>
              </div>
            </div>

            {/* Calculations Breakdown */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-card border border-border text-center space-y-1">
                <span className="text-[10px] text-muted-foreground block">إجمالي الساعات المتاحة نظرياً:</span>
                <span className="text-base font-black font-mono text-foreground">{grossAvailableHours} ساعة</span>
              </div>

              <div className="p-3 rounded-xl bg-card border border-border text-center space-y-1">
                <span className="text-[10px] text-muted-foreground block">ساعات التدقيق المباشر بعد التدريب:</span>
                <span className="text-base font-black font-mono text-primary">{netAuditHours} ساعة</span>
              </div>

              <div className="p-3 rounded-xl bg-card border border-border text-center space-y-1">
                <span className="text-[10px] text-muted-foreground block">احتياطي التحقيقات والمهام الطارئة:</span>
                <span className="text-base font-black font-mono text-warning">{contingencyHours} ساعة</span>
              </div>

              <div className="p-3 rounded-xl bg-card border border-border text-center space-y-1">
                <span className="text-[10px] text-muted-foreground block">صافي الطاقة المتاحة للخطة:</span>
                <span className="text-base font-black font-mono text-success">{plannedHoursCapacity} ساعة</span>
              </div>
            </div>

            {/* Capacity Diagnostic Notice */}
            <div className={cn(
              "p-3.5 rounded-xl border text-xs flex items-start gap-2.5",
              capacityStatus.status === "balanced"
                ? "bg-success/5 border-success/30 text-muted-foreground"
                : "bg-destructive/5 border-destructive/30 text-destructive"
            )}>
              <AlertTriangle className={cn("w-4 h-4 mt-0.5 shrink-0", capacityStatus.status === "balanced" ? "text-success" : "text-destructive")} />
              <div className="space-y-0.5">
                <strong className="block text-foreground font-bold">
                  تحليل الطاقة الاستيعابية الرقابية:
                </strong>
                <p className="text-[11px] leading-relaxed">
                  {capacityStatus.message}
                </p>
              </div>
            </div>

            {/* Deliverables Download Hub */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-3 text-xs">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Download className="w-4 h-4 text-primary" />
                  <h4 className="font-bold text-foreground text-xs">
                    مخرجات ووثائق المرحلة الرابعة الرسمية (Deliverables Hub):
                  </h4>
                </div>
                <Badge variant="outline" className="text-[10px]">جاهزة للتنزيل والاعتماد</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <Button
                  type="button"
                  onClick={handleDownloadAnnualPlanCSV}
                  variant="outline"
                  className="rounded-xl p-3 h-auto flex flex-col items-start gap-1 text-right border-border hover:border-primary/40 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-primary font-bold text-xs">
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>جدول الخطة السنوية (RBAAP)</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    تنزيل ملف CSV بكافة المهام المجدولة والأرباع والساعات
                  </span>
                </Button>

                <Button
                  type="button"
                  onClick={handleDownloadUniverseCSV}
                  variant="outline"
                  className="rounded-xl p-3 h-auto flex flex-col items-start gap-1 text-right border-border hover:border-primary/40 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-foreground font-bold text-xs">
                    <Compass className="w-4 h-4 text-primary" />
                    <span>سجل مجتمع المراجعة الشامل</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    تنزيل حصر الـ 16 إدارة والتصنيفات ومستويات الخطر
                  </span>
                </Button>

                <Button
                  type="button"
                  onClick={handleDownloadCapacityStudyCSV}
                  variant="outline"
                  className="rounded-xl p-3 h-auto flex flex-col items-start gap-1 text-right border-border hover:border-primary/40 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-foreground font-bold text-xs">
                    <Clock className="w-4 h-4 text-warning" />
                    <span>دراسة الطاقة الاستيعابية</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    تنزيل توزيع الساعات المتاحة والكادر وهامش الطوارئ
                  </span>
                </Button>
              </div>
            </div>

            {/* Formal Board Presentation Memo Template */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-3 text-xs">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <h4 className="font-bold text-foreground text-xs">
                    مذكرة تقديم الخطة السنوية للاعتماد من لجنة المراجعة (Audit Plan Charter Memo)
                  </h4>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    type="button"
                    onClick={handleExportToAuditPlan}
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer shadow-xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>تصدير لنظام خطة المراجعة (/audit-plan)</span>
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      const memoTxt = `مذكرة تقديم خطة المراجعة الداخلية السنوية المبنية على المخاطر (RBAAP)\nإلى: رئيس وأعضاء لجنة المراجعة الموقرين\nمن: رئيس المراجعة التنفيذي (CAE)\nالموضوع: اعتماد خطة المراجعة السنوية والموازنة التقديرية\n\nبموجب معايير المراجعة الداخلية العالمية (IIA GIAS 2024 - Standard 9.1 & 9.2) ولائحة حوكمة الشركات، نرفع لكم مسودة خطة المراجعة السنوية المبنية على تقييم المخاطر المؤسسية الشامل، بإجمالي ${totalPlannedUniverseHours} ساعة رقابية موزعة على الأرباع السنوية.\nتم حصر مجتمع المراجعة (16 إدارة وكيان)، تقييم درجات الخطر المتأصل والمتبقي، ومطابقة ساعات الخطة مع كادر الإدارة البالغ ${auditorHeadcount} مراجعين بطاقة صافية ${plannedHoursCapacity} ساعة.\nنأمل التفضل بالاطلاع واعتماد الخطة لنتمكن من الشروع في تنفيذها.`;
                      navigator.clipboard.writeText(memoTxt);
                      toast.success("تم نسخ مذكرة الاعتماد الرسمية بنجاح ✓");
                    }}
                    variant="outline"
                    size="sm"
                    className="text-xs font-bold gap-1.5 h-8 rounded-xl border-border cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ صيغة المذكرة</span>
                  </Button>
                </div>
              </div>

              <p className="text-[11px] text-muted-foreground leading-relaxed bg-secondary/30 p-3 rounded-xl border border-border">
                ينص معيار GIAS 9.2 صراحة على وجوب تقديم رئيس المراجعة التنفيذي (CAE) لخطة المراجعة السنوية وجدول مهامها
                وخطة الموارد المطلوبة إلى <strong>لجنة المراجعة للاعتماد الرسمي</strong>، مع إشعار مجلس الإدارة، ولا يجوز تعديل
                الخطة أو حذف أي مهمة ذات أولوية مرتفعة دون موافقة مسبقة من لجنة المراجعة.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: المحاور التخصصية واختبار الإتقان (axes) */}
      {/* ========================================================================= */}
      {activeSubNode === "axes" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <div>
              <h3 className="text-sm font-black text-foreground">
                محاور التخطيط المبني على المخاطر الأربعة (إتقان وتأشير الإنجاز)
              </h3>
              <p className="text-xs text-muted-foreground">
                اضغط على زر التأشير عند استيعاب كل محور لاكتساب نقاط الخبرة (+50 XP لكل محور)
              </p>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {axesDoneCount} / 4 مكتمل
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PLANNING_AXES.map((axis) => {
              const Icon = axis.icon;
              const storageKey = `level_4_axis_${axis.number}`;
              const isDone = !!completedItems[storageKey];

              return (
                <Card
                  key={axis.number}
                  className={cn(
                    "p-4 rounded-2xl border transition-all space-y-3.5 text-xs flex flex-col justify-between",
                    isDone
                      ? "border-success/40 bg-success/5 shadow-xs"
                      : "border-border bg-card hover:border-primary/40 hover:bg-secondary/40"
                  )}
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs",
                          isDone ? "bg-success text-success-foreground" : "bg-primary/10 text-primary"
                        )}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[10px] text-muted-foreground font-mono block">المحور {axis.number} من 4</span>
                          <h4 className="font-bold text-foreground text-xs">{axis.shortTitle}</h4>
                        </div>
                      </div>

                      <Badge
                        variant={isDone ? "default" : "outline"}
                        className={cn(
                          "text-[10px] font-bold gap-1",
                          isDone ? "bg-success text-success-foreground" : "text-muted-foreground"
                        )}
                      >
                        {isDone ? <Check className="w-3 h-3" /> : null}
                        {isDone ? "تم الإتقان (+50 XP)" : "بانتظار الإنجاز"}
                      </Badge>
                    </div>

                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      {axis.subtitle}
                    </p>

                    {/* Core Concept */}
                    <div className="p-2.5 rounded-xl bg-secondary/30 border border-border space-y-1">
                      <span className="text-foreground font-bold text-[11px] block">المفهوم الجوهري:</span>
                      <p className="text-muted-foreground text-[11px] leading-relaxed">{axis.coreConcept}</p>
                    </div>

                    {/* Practical Steps */}
                    <div className="space-y-1.5">
                      <span className="text-foreground font-bold text-[11px] block">الخطوات التنفيذية:</span>
                      <ul className="space-y-1 text-[11px] text-muted-foreground">
                        {axis.practicalSteps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-primary font-bold shrink-0">•</span>
                            <span className="leading-snug">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Golden Rule */}
                    <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/20 text-[11px] text-muted-foreground">
                      <strong className="text-primary block text-[10px] uppercase font-bold mb-0.5">القاعدة الذهبية:</strong>
                      {axis.goldenRule}
                    </div>
                  </div>

                  {/* Footer & Toggle Action */}
                  <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
                    <span className="text-[10px] text-muted-foreground truncate font-mono">
                      {axis.iiaStandardRef.split(":")[0]}
                    </span>

                    <Button
                      type="button"
                      onClick={() => onMarkCompleted(storageKey, axis.shortTitle)}
                      variant={isDone ? "outline" : "default"}
                      size="sm"
                      className={cn(
                        "text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer shrink-0",
                        isDone
                          ? "border-success/40 text-success hover:bg-success/10"
                          : "bg-primary text-primary-foreground hover:bg-primary/90"
                      )}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isDone ? "مكتمل ✓" : "تأشير كمكتمل (+50 XP)"}</span>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Guided Next Step Recommendation */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="text-primary font-bold block text-xs">الخطوة التالية في مسار التعلم الرقابي:</span>
          <p className="text-muted-foreground text-xs">
            بعد إتقان التخطيط المبني على المخاطر وبناء الخطة السنوية RBAAP، انتقل إلى <strong>المحطة 5: تنفيذ المهمات الميدانية (برامج المراجعة، أوراق العمل، الاختبارات، والأدلة والملاحظات)</strong>.
          </p>
        </div>

        {onNavigateLevel && (
          <Button
            type="button"
            onClick={() => onNavigateLevel(5)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
          >
            <span>الانتقال لتنفيذ المهمات الميدانية (المحطة 5)</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
