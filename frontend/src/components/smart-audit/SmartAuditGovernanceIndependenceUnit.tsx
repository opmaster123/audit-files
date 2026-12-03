import React, { useState } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  Scale,
  FileCheck2,
  Users,
  AlertTriangle,
  Lock,
  Eye,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  Building2,
  FileText,
  Printer,
  Plus,
  Search,
  Filter,
  Check,
  X,
  Sliders,
  BadgeAlert,
  Info,
  Calendar,
  Award
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

import {
  IndependenceThreat,
  ScopeLimitationIncident,
  ConflictOfInterestDeclaration,
  AuditCommitteeMeeting,
  GovernanceResponsibilityRow,
  RbacPermissionGranularity,
} from "./smart-audit-types";

import {
  INITIAL_INDEPENDENCE_THREATS,
  INITIAL_SCOPE_LIMITATIONS,
  INITIAL_COI_DECLARATIONS,
  INITIAL_AUDIT_COMMITTEE_MEETINGS,
  FOUR_TIER_GOVERNANCE_MATRIX,
  RBAC_PERMISSION_GRANULARITY_TABLE,
} from "./smart-audit-governance-mock-data";

export default function SmartAuditGovernanceIndependenceUnit() {
  const [activeTab, setActiveTab] = useState<string>("reporting-lines");

  // State collections
  const [threats, setThreats] = useState<IndependenceThreat[]>(INITIAL_INDEPENDENCE_THREATS);
  const [scopeLimitations, setScopeLimitations] = useState<ScopeLimitationIncident[]>(INITIAL_SCOPE_LIMITATIONS);
  const [declarations, setDeclarations] = useState<ConflictOfInterestDeclaration[]>(INITIAL_COI_DECLARATIONS);
  const [acMeetings, setAcMeetings] = useState<AuditCommitteeMeeting[]>(INITIAL_AUDIT_COMMITTEE_MEETINGS);

  // Filters
  const [threatFilter, setThreatFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Modal: Add Threat / Disclosure
  const [isThreatModalOpen, setIsThreatModalOpen] = useState<boolean>(false);
  const [newThreat, setNewThreat] = useState<{
    auditor: string;
    engagement: string;
    category: IndependenceThreat["category"];
    severity: IndependenceThreat["severity"];
    description: string;
    safeguard: string;
  }>({
    auditor: "",
    engagement: "",
    category: "SELF_REVIEW",
    severity: "High",
    description: "",
    safeguard: "",
  });

  // Modal: Add Scope Limitation Incident
  const [isLimitationModalOpen, setIsLimitationModalOpen] = useState<boolean>(false);
  const [newLimitation, setNewLimitation] = useState<{
    department: string;
    requestedRecords: string;
    justification: string;
    severity: ScopeLimitationIncident["auditorSeverity"];
  }>({
    department: "",
    requestedRecords: "",
    justification: "",
    severity: "Major",
  });

  const handleCreateThreat = () => {
    if (!newThreat.auditor || !newThreat.description) return;
    const item: IndependenceThreat = {
      id: `thr-${Date.now()}`,
      threatCode: `THR-${Date.now().toString().slice(-4)}`,
      category: newThreat.category,
      categoryAr:
        newThreat.category === "SELF_REVIEW"
          ? "تهديد المراجعة الذاتية"
          : newThreat.category === "FAMILIARITY"
          ? "تهديد الألفة والقرابة"
          : newThreat.category === "UNDUE_INFLUENCE"
          ? "تهديد الضغط والتأثير"
          : "تهديد المصلحة الشخصية",
      description: newThreat.description,
      affectedAuditor: newThreat.auditor,
      impactedEngagement: newThreat.engagement || "كافة المهام المرتبطة",
      severity: newThreat.severity,
      safeguardApplied: newThreat.safeguard || "استبعاد المراجع وتكليف زميل مستقل",
      status: "Mitigated",
      reportedToAuditCommittee: true,
      dateReported: new Date().toISOString().split("T")[0],
    };
    setThreats([item, ...threats]);
    setIsThreatModalOpen(false);
    setNewThreat({
      auditor: "",
      engagement: "",
      category: "SELF_REVIEW",
      severity: "High",
      description: "",
      safeguard: "",
    });
  };

  const handleCreateLimitation = () => {
    if (!newLimitation.department || !newLimitation.requestedRecords) return;
    const item: ScopeLimitationIncident = {
      id: `lim-${Date.now()}`,
      incidentCode: `LIM-${Date.now().toString().slice(-4)}`,
      department: newLimitation.department,
      requestedRecords: newLimitation.requestedRecords,
      justificationGiven: newLimitation.justification,
      auditorSeverity: newLimitation.severity,
      reportedBy: "أ. عبد الله الشمري (CAE)",
      reportedDate: new Date().toISOString().split("T")[0],
      escalatedToAuditCommittee: true,
      resolutionStatus: "Escalated to AC",
      resolutionNotes: "تم تصعيد الواقعة فوراً لرئيس لجنة المراجعة بموجب سلطات الميثاق.",
    };
    setScopeLimitations([item, ...scopeLimitations]);
    setIsLimitationModalOpen(false);
    setNewLimitation({
      department: "",
      requestedRecords: "",
      justification: "",
      severity: "Major",
    });
  };

  // Filtered threats
  const filteredThreats = threats.filter((t) => {
    const matchesFilter = threatFilter === "ALL" || t.category === threatFilter;
    const matchesSearch =
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.affectedAuditor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.threatCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HERO BANNER: GOVERNANCE, INDEPENDENCE & REPORTING LINES */}
      {/* ========================================================================= */}
      <Card className="border-border bg-gradient-to-r from-card via-card to-primary/5 shadow-xs overflow-hidden">
        <CardHeader className="p-6 md:p-8 border-b border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-2">
              <Scale className="w-3.5 h-3.5 text-primary" />
              الحوكمة والاستقلالية وخطوط الإبلاغ (Governance & Independence Unit)
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">IIA Global Standards 2024 • Domain II & III</span>
          </div>

          <CardTitle className="text-2xl md:text-3xl font-black text-foreground leading-tight">
            ضمان وضوح دور المراجعة واستقلاليتها التنظيمية وموضوعيتها المهنية
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl">
            تحديد خطوط الإبلاغ المزدوجة، حماية حق الوصول غير المقيد، إدارة تعارض المصالح والتهديدات، توثيق جلسات لجنة المراجعة المغلقة (In-Camera Sessions)، ومصفوفة الفصل الدقيق بين مسؤوليات الإشراف، الملكية، التنفيذ، والتأكيد المستقل.
          </CardDescription>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border">
            
            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">خط الإبلاغ الوظيفي المباشر:</span>
              <div className="flex items-center gap-1.5 text-xs font-black text-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                <span>لجنة المراجعة ومجلس الإدارة</span>
              </div>
              <span className="text-2xs text-muted-foreground block">استقلالية تنظيمية تامة (IIA Std 6.2)</span>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">سجل تهديدات الاستقلالية:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-foreground">{threats.length} حالات</span>
                <span className="text-2xs font-bold text-success">
                  ({threats.filter(t => t.status === "Mitigated").length} معالجة بالكامل)
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">وقائع القيود على النطاق:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-foreground">{scopeLimitations.length} وقائع</span>
                <span className="text-2xs font-bold text-primary">تم التصعيد للجنة</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">إقرارات عدم تعارض المصالح:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-foreground">100%</span>
                <span className="text-2xs text-success font-semibold">موقعة وموثقة لعام 2026</span>
              </div>
            </div>

          </div>
        </CardHeader>
      </Card>

      {/* ========================================================================= */}
      {/* 2. SUB-TABS NAVIGATION */}
      {/* ========================================================================= */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        
        <TabsList className="w-full justify-start h-12 bg-muted/40 p-1 rounded-xl border border-border gap-1 overflow-x-auto no-scrollbar">
          
          <TabsTrigger
            value="reporting-lines"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-primary" />
            ١. خطوط الإبلاغ المزدوجة وصلاحيات الوصول والحدود
          </TabsTrigger>

          <TabsTrigger
            value="threats-coi"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <ShieldAlert className="w-4 h-4 text-primary" />
            ٢. تعارض المصالح والتهديدات وإجراءات الحماية ({threats.length})
          </TabsTrigger>

          <TabsTrigger
            value="scope-limitations"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <BadgeAlert className="w-4 h-4 text-primary" />
            ٣. قيود النطاق وتقرير الاستقلالية السنوي ({scopeLimitations.length})
          </TabsTrigger>

          <TabsTrigger
            value="ac-meetings"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Calendar className="w-4 h-4 text-primary" />
            ٤. قرارات لجنة المراجعة والجلسات المغلقة (In-Camera)
          </TabsTrigger>

          <TabsTrigger
            value="governance-matrix"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Scale className="w-4 h-4 text-primary" />
            ٥. مصفوفة المسؤوليات الأربعة وصلاحيات RBAC
          </TabsTrigger>

        </TabsList>

        {/* ===================================================================== */}
        {/* TAB 1: DUAL REPORTING LINES & UNRESTRICTED ACCESS */}
        {/* ===================================================================== */}
        <TabsContent value="reporting-lines" className="mt-6 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Functional Reporting Card */}
            <Card className="border-border shadow-xs">
              <CardHeader className="bg-primary/5 border-b border-primary/20 p-5">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-2xs font-bold text-primary border-primary/30 bg-primary/10">
                    الاستقلالية والموضوعية (Functional Line)
                  </Badge>
                  <span className="text-2xs font-mono text-muted-foreground">IIA Standard 6.1 & 6.2</span>
                </div>
                <CardTitle className="text-base font-bold text-foreground mt-2 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  خط الإبلاغ الوظيفي (إلى لجنة المراجعة ومجلس الإدارة)
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  السلطة العليا التي تمنح الإدارة شرعيتها وتحميها من التدخلات التنفيذية
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 space-y-3 text-xs leading-relaxed">
                <p className="text-foreground font-semibold">
                  يتبع رئيس المراجعة التنفيذي (CAE) وظيفياً للجنة المراجعة المنبثقة عن مجلس الإدارة، ويشمل هذا الخط الاختصاصات الحصرية التالية:
                </p>
                <ul className="space-y-2">
                  {[
                    "اعتماد وتحديث ميثاق المراجعة الداخلية وميثاق لجنة المراجعة سنوياً.",
                    "اعتماد خطة المراجعة السنوية القائمة على المخاطر ومناقشة أي تعديلات جوهرية.",
                    "اعتماد الموازنة السنوية وتحديد كفاية الموارد البشرية والتقنية للإدارة.",
                    "تعيين أو ترشيح أو عزل رئيس المراجعة التنفيذي وتحديد مكافآته وتقييم أدائه.",
                    "استلام ومناقشة تقارير المراجعة الفردية الدورية والتقرير السنوي عن الرقابة الداخلية.",
                    "عقد جلسات مغلقة خاصة (In-Camera Sessions) دورياً مع الـ CAE دون حضور الإدارة التنفيذية.",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-card border border-border">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Administrative Reporting Card */}
            <Card className="border-border shadow-xs">
              <CardHeader className="bg-muted/20 border-b border-border p-5">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-2xs font-bold text-muted-foreground">
                    التنسيق التشغيلي اليومي (Administrative Line)
                  </Badge>
                  <span className="text-2xs font-mono text-muted-foreground">Operational Support</span>
                </div>
                <CardTitle className="text-base font-bold text-foreground mt-2 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-muted-foreground" />
                  خط الإبلاغ الإداري (إلى الرئيس التنفيذي للمؤسسة - CEO)
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  تسهيل الأعمال والدعم اللوجستي دون أي مساس بنطاق أو نتائج المراجعة
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 space-y-3 text-xs leading-relaxed">
                <p className="text-foreground font-semibold">
                  يقتصر خط التبعية الإدارية إلى الرئيس التنفيذي على تيسير تدفق الأعمال اليومية والخدمات المشتركة، ويشمل:
                </p>
                <ul className="space-y-2">
                  {[
                    "الخدمات اللوجستية الإدارية، شؤون المكاتب، ومتابعة الحضور والانصراف الإداري.",
                    "صرف النفقات المعتمدة سلفاً ضمن موازنة المراجعة المصادق عليها من لجنة المراجعة.",
                    "إدارة سياسات الموارد البشرية العامة غير الفنية (مثل الإجازات السنوية الاعتيادية).",
                    "التنسيق الداخلي لترتيب الاجتماعات التمهيدية وجلسات إغلاق المهام الميدانية.",
                    "❌ حظر تام: لا يحق للرئيس التنفيذي مراجعة مسودات التقارير قبل اللجنة أو تعديل النتائج.",
                    "❌ حظر تام: لا يحق للإدارة التنفيذية تقليص ساعات الفحص أو رفض فحص أي إدارة تتبع لها.",
                  ].map((item, idx) => (
                    <li key={idx} className={`flex items-start gap-2 p-2 rounded-lg bg-card border ${item.startsWith("❌") ? "border-destructive/30 bg-destructive/5 text-destructive font-semibold" : "border-border"}`}>
                      <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

          </div>

          {/* Unrestricted Access & Operational Restrictions Protocol */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Unrestricted Access Rights */}
            <Card className="border-border shadow-xs">
              <CardHeader className="bg-muted/10 border-b border-border p-5">
                <CardTitle className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary" />
                  حق الوصول الكامل وغير المقيد (Unrestricted Access Rights)
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  المادة الصريحة في ميثاق المراجعة الداخلية المعتمد
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 space-y-3 text-xs">
                <p className="text-foreground leading-relaxed">
                  يمنح ميثاق المراجعة فريق التدقيق الصلاحية الكاملة والمباشرة للوصول إلى:
                </p>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">١. السجلات والوثائق:</span>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      الاطلاع على كافة العقود، الفواتير، التسويات البنكية، مراسلات البريد، ومحاضر اللجان التنفيذية دون حجب.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">٢. الأنظمة وقواعد البيانات:</span>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      منح صلاحيات قراءة مباشرة (Read-Only) لكافة أنظمة ERP، قواعد البيانات، وسجلات التدقيق الرقمية (Audit Logs).
                    </p>
                  </div>

                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">٣. الموظفين والأصول المادية:</span>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      طلب الإيضاحات من أي موظف أو قيادي، ودخول كافة الفروع والمستودعات والخزائن للجرد الفعلي في أي وقت.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Operational Boundaries & Cooling-off */}
            <Card className="border-border shadow-xs">
              <CardHeader className="bg-muted/10 border-b border-border p-5">
                <CardTitle className="text-sm font-bold text-foreground flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  حدود المسؤولية ومنع تولي الأنشطة التنفيذية (Operational Boundaries)
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  ضوابط حماية الموضوعية ومنع تضارب المصالح للمراجعين
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 space-y-3 text-xs">
                <p className="text-foreground leading-relaxed">
                  للحفاظ على الحياد المهني، تحظر المعايير الدولية والسياسات الداخلية الآتي:
                </p>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">١. حظر تولي المسؤوليات التشغيلية:</span>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      لا يجوز للمراجع الداخلي تولي أي دور إداري، أو اعتماد معاملات مالية، أو توقيع شيكات، أو توجيه موظفي العمليات.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">٢. فترة التبريد الإلزامية (12 شهراً):</span>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      يُحظر على أي مراجع داخلي فحص أو تقييم أي إدارة أو قسم كان يعمل فيه تنفيذياً إلا بعد مرور سنة كاملة (Cooling-off Period).
                    </p>
                  </div>

                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">٣. عدم امتلاك وتصميم الضوابط:</span>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      المراجعة تقدم المشورة (Advisory)، لكن الإدارة التنفيذية هي المسؤولة حصراً عن تصميم وامتلاك وتشغيل الضوابط.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>

        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 2: INDEPENDENCE THREATS & COI DECLARATIONS */}
        {/* ===================================================================== */}
        <TabsContent value="threats-coi" className="mt-6 space-y-6">
          
          {/* Header Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card shadow-2xs">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-foreground">
                سجل تهديدات الاستقلالية والموضوعية ({threats.length} حالات مسجلة)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث في التهديدات والمراجعين..."
                  className="pr-8 h-8 text-xs w-48 sm:w-64"
                />
              </div>

              <select
                value={threatFilter}
                onChange={(e) => setThreatFilter(e.target.value)}
                className="h-8 rounded-md border border-input bg-background px-2.5 py-1 text-xs shadow-2xs"
              >
                <option value="ALL">كافة الفئات</option>
                <option value="SELF_REVIEW">المراجعة الذاتية</option>
                <option value="FAMILIARITY">الألفة والقرابة</option>
                <option value="UNDUE_INFLUENCE">الضغط والتأثير</option>
                <option value="SELF_INTEREST">المصلحة الشخصية</option>
              </select>

              <Button
                size="sm"
                onClick={() => setIsThreatModalOpen(true)}
                className="h-8 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                تسجيل إفصاح / تهديد جديد
              </Button>
            </div>
          </div>

          {/* Threats List */}
          <div className="space-y-3">
            {filteredThreats.map((threat) => (
              <Card key={threat.id} className="border-border shadow-xs overflow-hidden">
                <CardHeader className="bg-muted/10 border-b border-border p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-2xs font-mono font-bold">
                        {threat.threatCode}
                      </Badge>
                      <Badge
                        variant={
                          threat.severity === "High"
                            ? "destructive"
                            : threat.severity === "Medium"
                            ? "secondary"
                            : "outline"
                        }
                        className="text-2xs font-bold"
                      >
                        درجة الخطر: {threat.severity}
                      </Badge>
                      <span className="text-xs font-bold text-foreground">
                        {threat.categoryAr}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-2xs text-muted-foreground font-mono">
                        تاريخ الرصد: {threat.dateReported}
                      </span>
                      <Badge
                        variant={threat.status === "Mitigated" ? "secondary" : "outline"}
                        className={`text-2xs font-bold ${
                          threat.status === "Mitigated" ? "text-success border-success/30 bg-success/10" : "text-warning border-warning/30 bg-warning/10"
                        }`}
                      >
                        {threat.status === "Mitigated" ? "تم تطبيق الحماية بنجاح" : "قيد المراقبة النشطة"}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-4 space-y-3 text-xs">
                  <div>
                    <span className="text-2xs font-bold text-muted-foreground block mb-0.5">وصف الحالة والتهديد:</span>
                    <p className="text-foreground leading-relaxed">{threat.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-border">
                    <div className="space-y-0.5">
                      <span className="text-2xs font-bold text-muted-foreground">المراجع المتأثر والمهمة:</span>
                      <p className="text-foreground font-medium">
                        {threat.affectedAuditor} • <span className="text-primary">{threat.impactedEngagement}</span>
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-2xs font-bold text-success">الإجراء الوقائي المتخذ (Safeguard Applied):</span>
                      <p className="text-foreground font-medium leading-relaxed">
                        {threat.safeguardApplied}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Annual Conflict of Interest Declarations Table */}
          <Card className="border-border shadow-xs">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-primary" />
                    سجل إقرارات الاستقلالية وعدم تعارض المصالح السنوية لكادر المراجعة
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    إقرارات إلكترونية موثقة إلزامية لكل مراجع وفق معايير IIA لعام 2024
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-xs font-semibold bg-background">
                  دورة 2026 السنوية
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-muted/30 border-b border-border text-muted-foreground font-bold">
                    <tr>
                      <th className="p-3">اسم المراجع</th>
                      <th className="p-3">المسمى الوظيفي</th>
                      <th className="p-3">نوع الإقرار</th>
                      <th className="p-3">تاريخ التوقيع</th>
                      <th className="p-3">حالة التعارض</th>
                      <th className="p-3">الإجراء الوقائي المعتمد</th>
                      <th className="p-3">التوقيع الرقمي</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {declarations.map((dec) => (
                      <tr key={dec.id} className="hover:bg-muted/20 transition-all">
                        <td className="p-3 font-bold text-foreground">{dec.auditorName}</td>
                        <td className="p-3 text-muted-foreground">{dec.role}</td>
                        <td className="p-3">{dec.declarationType}</td>
                        <td className="p-3 font-mono text-2xs">{dec.declarationDate}</td>
                        <td className="p-3">
                          <Badge
                            variant={dec.hasConflict ? "outline" : "secondary"}
                            className={`text-2xs font-bold ${
                              dec.hasConflict
                                ? "text-warning border-warning/30 bg-warning/10"
                                : "text-success border-success/30 bg-success/10"
                            }`}
                          >
                            {dec.hasConflict ? "يوجد إفصاح مسبق" : "لا يوجد تعارض"}
                          </Badge>
                        </td>
                        <td className="p-3 text-2xs text-muted-foreground max-w-xs truncate">
                          {dec.assignedMitigation}
                        </td>
                        <td className="p-3">
                          <span className="text-2xs text-success font-semibold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            موثق وموقع
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 3: SCOPE LIMITATIONS & PERIODIC INDEPENDENCE REPORT */}
        {/* ===================================================================== */}
        <TabsContent value="scope-limitations" className="mt-6 space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left 6 Cols: Scope Limitations Incidents */}
            <div className="lg:col-span-6 space-y-4">
              
              <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-card shadow-2xs">
                <div>
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <BadgeAlert className="w-4 h-4 text-destructive" />
                    سجل القيود على النطاق والوصول إلى السجلات
                  </h3>
                  <p className="text-2xs text-muted-foreground mt-0.5">
                    توثيق أي امتناع أو حجب للمعلومات من قبل الإدارات التنفيذية
                  </p>
                </div>

                <Button
                  size="sm"
                  onClick={() => setIsLimitationModalOpen(true)}
                  className="h-8 text-xs font-bold bg-destructive text-destructive-foreground hover:bg-destructive/90 gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  توثيق واقعة قيد
                </Button>
              </div>

              <div className="space-y-3">
                {scopeLimitations.map((lim) => (
                  <Card key={lim.id} className="border-destructive/30 shadow-xs">
                    <CardHeader className="bg-destructive/5 border-b border-destructive/20 p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive" className="text-2xs font-bold">
                            {lim.incidentCode}
                          </Badge>
                          <span className="text-xs font-bold text-foreground">
                            {lim.department}
                          </span>
                        </div>
                        <Badge variant="outline" className="text-2xs font-bold text-destructive border-destructive/30 bg-destructive/10">
                          {lim.resolutionStatus}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="p-4 space-y-2 text-xs">
                      <div>
                        <span className="text-2xs font-bold text-muted-foreground block">السجلات والبيانات المطلوبة:</span>
                        <p className="text-foreground font-semibold">{lim.requestedRecords}</p>
                      </div>

                      <div>
                        <span className="text-2xs font-bold text-muted-foreground block">المبرر المقدم من الإدارة:</span>
                        <p className="text-muted-foreground">{lim.justificationGiven}</p>
                      </div>

                      <div className="pt-2 border-t border-border">
                        <span className="text-2xs font-bold text-primary block">موقف المعالجة وإجراء لجنة المراجعة:</span>
                        <p className="text-foreground text-2xs leading-relaxed">{lim.resolutionNotes}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

            </div>

            {/* Right 6 Cols: Annual Independence Confirmation Report to Audit Committee */}
            <div className="lg:col-span-6 space-y-4">
              
              <Card className="border-border shadow-xs overflow-hidden">
                <CardHeader className="bg-primary/5 border-b border-primary/20 p-5">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-2xs font-bold text-primary border-primary/30 bg-primary/10">
                      تقرير رسمي سنوي (Annual Report)
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.print()}
                      className="h-7 text-xs font-semibold gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5 text-muted-foreground" />
                      طباعة التقرير
                    </Button>
                  </div>
                  <CardTitle className="text-base font-bold text-foreground mt-2">
                    تقرير التأكيد السنوي على استقلالية المراجعة الداخلية (2026)
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    مرفوع إلى: رئيس وأعضاء لجنة المراجعة بمجلس الإدارة
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-5 space-y-4 text-xs leading-relaxed max-h-[560px] overflow-y-auto font-sans">
                  
                  <div className="p-4 rounded-xl border border-border bg-card/60 space-y-2">
                    <span className="font-bold text-foreground block">السادة / رئيس وأعضاء لجنة المراجعة الموقرين:</span>
                    <p className="text-muted-foreground">
                      استناداً إلى **المعايير العالمية للمراجعة الداخلية لعام 2024 (المعيار 6.2 - الاستقلالية التنظيمية والموضوعية)** ولائحة حوكمة الشركات، يسرني بصفتي رئيساً تنفيذياً للمراجعة الداخلية أن أرفع لكم تقرير التأكيد السنوي عن استقلالية الوظيفة خلال العام المالي المنتهي.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5 text-primary">
                      <CheckCircle2 className="w-4 h-4" />
                      ١. تأكيد الاستقلالية التنظيمية والموضوعية:
                    </h4>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      أؤكد للجنة المراجعة الموقرة أنه طوال العام لم تتعرض إدارة المراجعة الداخلية لأي تدخل مباشر أو غير مباشر في تحديد نطاق المراجعة، أو تنفيذ المهام الميدانية، أو صياغة النتائج والتوصيات، ولم تُفرض أي قيود مادية على استقلاليتها، باستثناء الواقعة المسجلة برقم (LIM-ACC-001) والتي تم حلها بفضل التدخل الفوري من لجنتكم الموقرة.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5 text-primary">
                      <CheckCircle2 className="w-4 h-4" />
                      ٢. إقرارات تعارض المصالح وإجراءات الحماية:
                    </h4>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      استوفى كافة مراجعي الإدارة إقرارات عدم تعارض المصالح السنوية، وتم تطبيق فترات التبريد الإلزامية (12 شهراً) على الحالات التي كان لمراجعيها عمل سابق في الإدارات الخاضعة للتدقيق دون أي إخلال بالموضوعية.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5 text-primary">
                      <CheckCircle2 className="w-4 h-4" />
                      ٣. كفاية الموارد والموازنة:
                    </h4>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      الموازنة المعتمدة والبالغة 1.25 مليون ريال سعودي مع كادر مكون من 4 وظائف مكنت الإدارة من استيفاء 94% من خطة المراجعة السنوية المعتمدة وفق أعلى معايير الجودة.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-2xs text-muted-foreground">
                    <div>
                      مُعد التقرير: <strong className="text-foreground">أ. عبد الله الشمري (CAE)</strong>
                    </div>
                    <div>
                      التاريخ: <span className="font-mono text-foreground">{new Date().toISOString().split("T")[0]}</span>
                    </div>
                  </div>

                </CardContent>
              </Card>

            </div>

          </div>

        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 4: AUDIT COMMITTEE MEETINGS & IN-CAMERA LOG */}
        {/* ===================================================================== */}
        <TabsContent value="ac-meetings" className="mt-6 space-y-6">
          
          <div className="space-y-4">
            
            <div className="p-4 rounded-xl border border-border bg-card shadow-2xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  سجل اجتماعات لجنة المراجعة والجلسات المغلقة (In-Camera Sessions)
                </h3>
                <p className="text-2xs text-muted-foreground mt-0.5">
                  توثيق الاجتماعات الدورية والقرارات الحوكمية ذات الصلة بالمراجعة الداخلية والميثاق والخطة
                </p>
              </div>

              <Badge variant="outline" className="text-xs font-bold text-success border-success/30 bg-success/10">
                جلسات مغلقة إلزامية كل ربع سنة
              </Badge>
            </div>

            <div className="space-y-4">
              {acMeetings.map((mtg) => (
                <Card key={mtg.id} className="border-border shadow-xs overflow-hidden">
                  <CardHeader className="bg-muted/10 border-b border-border p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="secondary" className="text-2xs font-bold">
                            {mtg.status}
                          </Badge>
                          {mtg.inCameraSessionHeld && (
                            <Badge variant="outline" className="text-2xs font-bold text-primary border-primary/30 bg-primary/10">
                              🔒 تضمن جلسة مغلقة مستقلة مع CAE
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-base font-bold text-foreground">
                          {mtg.meetingNumber}
                        </CardTitle>
                        <CardDescription className="text-xs text-muted-foreground mt-0.5">
                          تاريخ الاجتماع: {mtg.date} • المكان: {mtg.location}
                        </CardDescription>
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.print()}
                        className="h-8 text-xs font-semibold gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                        محضر الاجتماع الرسمي
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="p-5 space-y-4 text-xs">
                    
                    {/* Agenda Items */}
                    <div>
                      <span className="text-2xs font-bold text-muted-foreground block mb-1.5">بنود جدول الأعمال ذات الصلة بالمراجعة:</span>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {mtg.agendaItems.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 p-2 rounded-lg bg-card border border-border">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Decisions */}
                    {mtg.keyDecisions.length > 0 && (
                      <div>
                        <span className="text-2xs font-bold text-foreground block mb-2">القرارات والاعتمادات الصادرة في الاجتماع:</span>
                        <div className="space-y-2">
                          {mtg.keyDecisions.map((dec, i) => (
                            <div key={i} className="p-3 rounded-xl border border-success/30 bg-success/5 space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-foreground text-xs">{dec.subject}</span>
                                <Badge variant="outline" className="text-2xs font-mono font-bold text-success border-success/30">
                                  {dec.decisionNumber}
                                </Badge>
                              </div>
                              <p className="text-2xs text-muted-foreground leading-relaxed">{dec.details}</p>
                              <span className="text-2xs text-primary font-mono block pt-0.5">
                                المعيار الحاكم: {dec.mandatoryStandard}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </CardContent>
                </Card>
              ))}
            </div>

          </div>

        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 5: FOUR-TIER GOVERNANCE MATRIX & RBAC GRANULARITY */}
        {/* ===================================================================== */}
        <TabsContent value="governance-matrix" className="mt-6 space-y-8">
          
          {/* Section 1: Four-Tier Governance Matrix */}
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <Scale className="w-4 h-4 text-primary" />
                    مصفوفة الحوكمة الرباعية: الفصل التام بين الإشراف، الملكية، التنفيذ، والتأكيد المستقل
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    تحديد دقيق لاختصاصات مجلس الإدارة، لجنة المراجعة، رئيس المراجعة CAE، والإدارة التنفيذية دون أي تداخل
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-xs font-semibold bg-background">
                  مصفوفة عدم الخلط
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-muted/30 border-b border-border text-muted-foreground font-bold">
                    <tr>
                      <th className="p-3 w-1/6">النشاط / القرار الحوكمي</th>
                      <th className="p-3 w-1/6 text-foreground font-black">مجلس الإدارة (Board)</th>
                      <th className="p-3 w-1/6 text-primary font-black">لجنة المراجعة (Audit Comm.)</th>
                      <th className="p-3 w-1/6 text-foreground font-black">رئيس المراجعة (CAE)</th>
                      <th className="p-3 w-1/6 text-muted-foreground font-black">الإدارة التنفيذية (Management)</th>
                      <th className="p-3 w-1/6 text-destructive font-black">المحظور لمنع الخلط</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {FOUR_TIER_GOVERNANCE_MATRIX.map((row) => (
                      <tr key={row.activityCode} className="hover:bg-muted/20 transition-all">
                        <td className="p-3 font-bold text-foreground">
                          {row.activityName}
                          <span className="block text-2xs font-mono text-muted-foreground">{row.domain}</span>
                        </td>
                        <td className="p-3 text-xs leading-relaxed font-semibold">{row.boardRole}</td>
                        <td className="p-3 text-xs leading-relaxed font-semibold text-primary">{row.auditCommitteeRole}</td>
                        <td className="p-3 text-xs leading-relaxed font-semibold">{row.caeRole}</td>
                        <td className="p-3 text-xs leading-relaxed text-muted-foreground">{row.executiveManagementRole}</td>
                        <td className="p-3 text-2xs leading-relaxed text-destructive font-semibold bg-destructive/5">
                          {row.prohibitedAction}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: RBAC Granularity (View, Review, Edit, Approve, Close Findings) */}
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-primary" />
                    محددات الصلاحيات الخمس الدقيقة للمنصة (RBAC Permission Granularity)
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    التمييز الصريح بين: صلاحية الاطلاع، الفحص، التعديل، الاعتماد، وحصرية إغلاق الملاحظات
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-xs font-semibold bg-background">
                  نظام حماية سلامة الأدلة
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-muted/30 border-b border-border text-muted-foreground font-bold">
                    <tr>
                      <th className="p-3.5 w-1/4">مستوى الصلاحية</th>
                      <th className="p-3.5 text-center">رئيس المراجعة (CAE)</th>
                      <th className="p-3.5 text-center">مراجع أول (Lead Senior)</th>
                      <th className="p-3.5 text-center">مدير المراجعة (Director)</th>
                      <th className="p-3.5 text-center">لجنة المراجعة</th>
                      <th className="p-3.5 text-center">الإدارة الخاضعة للمراجعة (Auditee)</th>
                      <th className="p-3.5 w-1/3">المبرر والضابط المهني الحاكم</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {RBAC_PERMISSION_GRANULARITY_TABLE.map((perm) => (
                      <tr key={perm.permissionType} className="hover:bg-muted/20 transition-all">
                        <td className="p-3.5">
                          <span className="font-bold text-foreground block">{perm.permissionNameAr}</span>
                          <span className="text-2xs text-muted-foreground">{perm.description}</span>
                        </td>
                        <td className="p-3.5 text-center">
                          {perm.caeAllowed ? <Check className="w-4 h-4 text-success mx-auto" /> : <X className="w-4 h-4 text-muted-foreground mx-auto" />}
                        </td>
                        <td className="p-3.5 text-center">
                          {perm.leadSeniorAllowed ? <Check className="w-4 h-4 text-success mx-auto" /> : <X className="w-4 h-4 text-muted-foreground mx-auto" />}
                        </td>
                        <td className="p-3.5 text-center">
                          {perm.auditDirectorAllowed ? <Check className="w-4 h-4 text-success mx-auto" /> : <X className="w-4 h-4 text-muted-foreground mx-auto" />}
                        </td>
                        <td className="p-3.5 text-center">
                          {perm.auditCommitteeAllowed ? <Check className="w-4 h-4 text-success mx-auto" /> : <X className="w-4 h-4 text-muted-foreground mx-auto" />}
                        </td>
                        <td className="p-3.5 text-center">
                          {perm.executiveAuditeeAllowed ? (
                            <Check className="w-4 h-4 text-success mx-auto" />
                          ) : (
                            <Badge variant="outline" className="text-2xs font-bold text-destructive border-destructive/30 bg-destructive/10">
                              محظور قطيعاً
                            </Badge>
                          )}
                        </td>
                        <td className="p-3.5 text-2xs text-foreground/90 leading-relaxed font-medium">
                          {perm.rationale}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

        </TabsContent>

      </Tabs>

      {/* ========================================================================= */}
      {/* MODAL: ADD THREAT / DISCLOSURE */}
      {/* ========================================================================= */}
      <Dialog open={isThreatModalOpen} onOpenChange={setIsThreatModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-primary" />
              تسجيل تهديد أو إفصاح جديد عن الاستقلالية
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              توثيق الحالة وتحديد الإجراء الوقائي المعتمد لإخطار لجنة المراجعة
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-foreground block">اسم المراجع المعني:</label>
              <Input
                value={newThreat.auditor}
                onChange={(e) => setNewThreat({ ...newThreat, auditor: e.target.value })}
                placeholder="مثال: أ. محمد العبدلي"
                className="text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">المهمة أو النشاط المرتبط:</label>
              <Input
                value={newThreat.engagement}
                onChange={(e) => setNewThreat({ ...newThreat, engagement: e.target.value })}
                placeholder="مثال: تدقيق دورة المبيعات والعملاء"
                className="text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-foreground block">فئة التهديد:</label>
                <select
                  value={newThreat.category}
                  onChange={(e) =>
                    setNewThreat({
                      ...newThreat,
                      category: e.target.value as IndependenceThreat["category"],
                    })
                  }
                  className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs"
                >
                  <option value="SELF_REVIEW">المراجعة الذاتية</option>
                  <option value="FAMILIARITY">الألفة والقرابة</option>
                  <option value="UNDUE_INFLUENCE">الضغط والتأثير</option>
                  <option value="SELF_INTEREST">المصلحة الشخصية</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground block">درجة الخطر:</label>
                <select
                  value={newThreat.severity}
                  onChange={(e) =>
                    setNewThreat({
                      ...newThreat,
                      severity: e.target.value as IndependenceThreat["severity"],
                    })
                  }
                  className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs"
                >
                  <option value="High">عالي (High)</option>
                  <option value="Medium">متوسط (Medium)</option>
                  <option value="Low">منخفض (Low)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">وصف الواقعة:</label>
              <Textarea
                value={newThreat.description}
                onChange={(e) => setNewThreat({ ...newThreat, description: e.target.value })}
                placeholder="شرح موجز لسبب التهديد أو الصلة القائمة..."
                className="text-xs min-h-[70px]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">الإجراء الوقائي المتخذ (Safeguard):</label>
              <Input
                value={newThreat.safeguard}
                onChange={(e) => setNewThreat({ ...newThreat, safeguard: e.target.value })}
                placeholder="مثال: استبعاد المراجع وتطبيق فترة تبريد 12 شهراً"
                className="text-xs"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsThreatModalOpen(false)}>
              إلغاء
            </Button>
            <Button
              size="sm"
              onClick={handleCreateThreat}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
            >
              حفظ وتوثيق الإفصاح
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* MODAL: ADD SCOPE LIMITATION INCIDENT */}
      {/* ========================================================================= */}
      <Dialog open={isLimitationModalOpen} onOpenChange={setIsLimitationModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <BadgeAlert className="w-5 h-5 text-destructive" />
              توثيق واقعة قيد على النطاق أو حجب سجلات
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              تسجيل امتناع الإدارة وتصعيد الحالة للجنة المراجعة وفق الميثاق
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-foreground block">الإدارة أو القسم الممتنع:</label>
              <Input
                value={newLimitation.department}
                onChange={(e) => setNewLimitation({ ...newLimitation, department: e.target.value })}
                placeholder="مثال: الإدارة المالية - قسم المدفوعات الخارجية"
                className="text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">السجلات والوثائق المحجوبة:</label>
              <Input
                value={newLimitation.requestedRecords}
                onChange={(e) =>
                  setNewLimitation({ ...newLimitation, requestedRecords: e.target.value })
                }
                placeholder="مثال: مسيرات الرواتب السرية والمكافآت الاستثنائية"
                className="text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">مبرر الامتناع المقدم من الإدارة:</label>
              <Textarea
                value={newLimitation.justification}
                onChange={(e) =>
                  setNewLimitation({ ...newLimitation, justification: e.target.value })
                }
                placeholder="مثال: اشتراط موافقة شخصية مسبقة من الرئيس التنفيذي..."
                className="text-xs min-h-[70px]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">الأثر وجسامة القيد:</label>
              <select
                value={newLimitation.severity}
                onChange={(e) =>
                  setNewLimitation({
                    ...newLimitation,
                    severity: e.target.value as ScopeLimitationIncident["auditorSeverity"],
                  })
                }
                className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs"
              >
                <option value="Critical">حرج - يعيق إبداء الرأي المهني (Critical)</option>
                <option value="Major">جوهري - يؤثر على عينة رئيسية (Major)</option>
                <option value="Moderate">متوسط - تأخير إجرائي (Moderate)</option>
              </select>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsLimitationModalOpen(false)}>
              إلغاء
            </Button>
            <Button
              size="sm"
              onClick={handleCreateLimitation}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 font-bold"
            >
              تصعيد وتوثيق القيد فوراً
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
