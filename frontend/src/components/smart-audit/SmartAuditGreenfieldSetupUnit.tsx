import React, { useState } from "react";
import {
  Rocket,
  FileText,
  Calendar,
  CheckCircle2,
  Clock,
  Building2,
  Users,
  Briefcase,
  ShieldCheck,
  Scale,
  Award,
  Download,
  Printer,
  Edit3,
  Check,
  Plus,
  ArrowRight,
  ArrowLeft,
  Search,
  Filter,
  Layers,
  HelpCircle,
  ExternalLink,
  ChevronDown,
  Save,
  RotateCcw,
  AlertTriangle,
  BadgeAlert
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

import {
  GreenfieldProfile,
  GreenfieldDocument,
  SetupRoadmapTask,
  ReadinessChecklistItem,
  GreenfieldOperatingModel,
  LegalEntityType,
  MaturityRating,
} from "./smart-audit-types";

import {
  DEFAULT_GREENFIELD_PROFILE,
  generateGreenfieldDocuments,
  INITIAL_SETUP_ROADMAP_TASKS,
  INITIAL_READINESS_CHECKLIST,
} from "./smart-audit-greenfield-generator";

export default function SmartAuditGreenfieldSetupUnit() {
  // 1. Profile State (Questionnaire Data)
  const [profile, setProfile] = useState<GreenfieldProfile>(DEFAULT_GREENFIELD_PROFILE);
  const [activeQuestionnaireStep, setActiveQuestionnaireStep] = useState<number>(1);

  // 2. Documents State (11 Generated Documents)
  const [documents, setDocuments] = useState<GreenfieldDocument[]>(() =>
    generateGreenfieldDocuments(DEFAULT_GREENFIELD_PROFILE)
  );
  const [selectedDocId, setSelectedDocId] = useState<string>("doc-greenfield-01");
  const [isEditingDoc, setIsEditingDoc] = useState<boolean>(false);
  const [editedDocContent, setEditedDocContent] = useState<string>("");
  const [searchDocQuery, setSearchDocQuery] = useState<string>("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("ALL");

  // 3. Roadmap State
  const [tasks, setTasks] = useState<SetupRoadmapTask[]>(INITIAL_SETUP_ROADMAP_TASKS);
  const [roadmapFilter, setRoadmapFilter] = useState<string>("ALL");

  // 4. Readiness Checklist State
  const [readinessItems, setReadinessItems] = useState<ReadinessChecklistItem[]>(INITIAL_READINESS_CHECKLIST);

  // 5. Active Sub-Tab
  const [activeSubTab, setActiveSubTab] = useState<string>("questionnaire");

  // Success Feedback Toast/Banner
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Regeneration of documents when profile is updated
  const handleApplyProfileUpdates = () => {
    const updatedDocs = generateGreenfieldDocuments(profile);
    setDocuments(updatedDocs);
    // If the currently viewed doc exists in updated docs, keep viewing it
    const current = updatedDocs.find((d) => d.id === selectedDocId) || updatedDocs[0];
    setSelectedDocId(current.id);
    setEditedDocContent(current.content);
    setIsEditingDoc(false);
    showToast("تم تحديث المستندات الـ 11 وإعادة تخصيصها بنجاح وفق بيانات المؤسسة المسجلة!");
  };

  // Preset loaders for quick demo / convenience
  const loadPreset = (presetType: "LISTED" | "HOLDING" | "FAMILY") => {
    if (presetType === "LISTED") {
      setProfile({
        ...DEFAULT_GREENFIELD_PROFILE,
        orgName: "شركة الرواد القابضة للاستثمار والخدمات",
        legalForm: "JOINT_STOCK_LISTED",
        industrySector: "الشركات المساهمة والمدرجة (تداول)",
        branchesCount: 8,
        subsidiariesCount: 3,
        operatingModel: "CO_SOURCED",
        targetHeadcount: 4,
        estimatedAnnualBudgetSAR: 1250000,
      });
    } else if (presetType === "HOLDING") {
      setProfile({
        ...DEFAULT_GREENFIELD_PROFILE,
        orgName: "مجموعة العاصمة للصناعات المتطورة",
        legalForm: "HOLDING_GROUP",
        industrySector: "القطاع الصناعي وسلاسل الإمداد",
        branchesCount: 14,
        subsidiariesCount: 6,
        operatingModel: "IN_HOUSE",
        targetHeadcount: 6,
        estimatedAnnualBudgetSAR: 1950000,
      });
    } else {
      setProfile({
        ...DEFAULT_GREENFIELD_PROFILE,
        orgName: "مجموعة البراك التجارية المحدودة",
        legalForm: "FAMILY_BUSINESS",
        industrySector: "الشركات العائلية و SMEs",
        branchesCount: 4,
        subsidiariesCount: 1,
        operatingModel: "CO_SOURCED",
        targetHeadcount: 2,
        estimatedAnnualBudgetSAR: 650000,
      });
    }
    showToast("تم تحميل النموذج المسبق بنجاح! اضغط «حفظ وإعادة التوليد» لتحديث المسودات.");
  };

  // Selected document handler
  const currentDoc = documents.find((d) => d.id === selectedDocId) || documents[0];

  const handleSelectDoc = (docId: string) => {
    setSelectedDocId(docId);
    const doc = documents.find((d) => d.id === docId);
    if (doc) {
      setEditedDocContent(doc.content);
      setIsEditingDoc(false);
    }
  };

  const handleSaveDocEdit = () => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === selectedDocId
          ? { ...d, content: editedDocContent, status: "DRAFT" }
          : d
      )
    );
    setIsEditingDoc(false);
    showToast("تم حفظ التعديلات على المستند بنجاح!");
  };

  const handleApproveDoc = (docId: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              status: "APPROVED",
              approvalDate: new Date().toISOString().split("T")[0],
              approvedBy: "لجنة المراجعة ومجلس الإدارة",
            }
          : d
      )
    );
    showToast("تم اعتماد المستند رسمياً وتوثيقه في سجل الحوكمة!");
  };

  // Toggle Task Status
  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const nextStatus =
            t.status === "COMPLETED"
              ? "PENDING"
              : t.status === "PENDING"
              ? "IN_PROGRESS"
              : "COMPLETED";
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  };

  // Toggle Checklist Item
  const handleToggleChecklist = (itemId: string) => {
    setReadinessItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              isMet: !item.isMet,
              verifiedBy: !item.isMet ? "رئيس المراجعة التنفيذي" : undefined,
            }
          : item
      )
    );
  };

  // Calculations for stats
  const approvedDocsCount = documents.filter((d) => d.status === "APPROVED").length;
  const completedTasksCount = tasks.filter((t) => t.status === "COMPLETED").length;
  const readyChecksCount = readinessItems.filter((i) => i.isMet).length;
  const readinessPercent = Math.round((readyChecksCount / readinessItems.length) * 100);

  // Filtered docs
  const filteredDocs = documents.filter((d) => {
    const matchesSearch =
      d.title.toLowerCase().includes(searchDocQuery.toLowerCase()) ||
      d.englishTitle.toLowerCase().includes(searchDocQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchDocQuery.toLowerCase());

    const matchesCategory =
      selectedCategoryFilter === "ALL" || d.category === selectedCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Toast feedback banner */}
      {toastMessage && (
        <div className="p-4 rounded-xl border border-primary/30 bg-primary/10 text-foreground flex items-center justify-between gap-3 shadow-sm animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold text-primary">
            <span>{toastMessage}</span>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setToastMessage(null)}
            className="h-7 text-xs"
          >
            إغلاق
          </Button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. UNIT 1 HERO & CORE OPERATING DASHBOARD */}
      {/* ========================================================================= */}
      <Card className="border-border bg-gradient-to-r from-card via-card to-primary/5 shadow-xs overflow-hidden">
        <CardHeader className="p-6 md:p-8 border-b border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-2">
              <Rocket className="w-3.5 h-3.5 text-primary" />
              الوحدة الأولى: تأسيس إدارة المراجعة الداخلية من الصفر (Greenfield Setup Unit)
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">Unit 1: IA Foundation & Operational Readiness</span>
          </div>

          <CardTitle className="text-2xl md:text-3xl font-black text-foreground leading-tight">
            نقطة البداية للمؤسسات التي لا تمتلك إدارة مراجعة أو ترغب في إعادة تأسيسها
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl">
            منظومة عمل متكاملة تتضمن: <strong className="text-foreground">استبياناً تأسيسياً لتحديد طبيعة وهوية المنشأة</strong>، وإعداد <strong className="text-foreground">11 وثيقة مؤسسية مخصصة</strong> (بدون قوالب فارغة) مبنية على بياناتك الحقيقية، مع <strong className="text-foreground">خطة الـ 90 يوماً الأولى</strong> و<strong className="text-foreground">قائمة التحقق من الجاهزية التشغيلية</strong> وفق معايير IIA 2024 ولائحة حوكمة الشركات.
          </CardDescription>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border">
            
            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">المستندات التأسيسية المعتمدة:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-foreground">{approvedDocsCount} / 11</span>
                <span className="text-2xs font-bold text-success">
                  {Math.round((approvedDocsCount / 11) * 100)}%
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">معدل الجاهزية التشغيلية:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-foreground">{readinessPercent}%</span>
                <span className="text-2xs text-muted-foreground">({readyChecksCount} من 12 شرطاً)</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">مهام خطة الـ 90 يوماً:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-foreground">{completedTasksCount} / {tasks.length}</span>
                <span className="text-2xs font-bold text-primary">
                  {Math.round((completedTasksCount / tasks.length) * 100)}%
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">نموذج التشغيل النشط:</span>
              <div className="text-xs font-bold text-foreground truncate">
                {profile.operatingModel === "IN_HOUSE" && "داخلي بالكامل"}
                {profile.operatingModel === "CO_SOURCED" && "مشترك (Co-sourcing)"}
                {profile.operatingModel === "OUTSOURCED" && "تعهيد خارجي"}
              </div>
              <span className="text-2xs text-muted-foreground block truncate">{profile.targetHeadcount} وظائف • {profile.branchesCount} فروع</span>
            </div>

          </div>
        </CardHeader>
      </Card>

      {/* ========================================================================= */}
      {/* 2. UNIT 1 WORKSPACE TABS */}
      {/* ========================================================================= */}
      <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="w-full">
        
        <TabsList className="w-full justify-start h-12 bg-muted/40 p-1 rounded-xl border border-border gap-1 overflow-x-auto no-scrollbar">
          
          <TabsTrigger
            value="questionnaire"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Building2 className="w-4 h-4 text-primary" />
            ١. استبيان التأسيس وتحديد طبيعة المؤسسة
          </TabsTrigger>

          <TabsTrigger
            value="documents"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <FileText className="w-4 h-4 text-primary" />
            ٢. المستندات والمسودات التأسيسية المخصصة (11 وثيقة)
          </TabsTrigger>

          <TabsTrigger
            value="roadmap"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Calendar className="w-4 h-4 text-primary" />
            ٣. خطة التأسيس المرحلية (أول 90 يوماً)
          </TabsTrigger>

          <TabsTrigger
            value="readiness"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <CheckCircle2 className="w-4 h-4 text-primary" />
            ٤. قائمة متطلبات الجاهزية التشغيلية (Checklist)
          </TabsTrigger>

        </TabsList>

        {/* ===================================================================== */}
        {/* SUB-TAB 1: FOUNDATIONAL QUESTIONNAIRE */}
        {/* ===================================================================== */}
        <TabsContent value="questionnaire" className="mt-6 space-y-6">
          
          {/* Quick Presets Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-foreground">
                نماذج جاهزة وسريعة للتأسيس (Quick Presets):
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadPreset("LISTED")}
                className="h-8 text-xs font-semibold"
              >
                شركة مساهمة مدرجة (تداول)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadPreset("HOLDING")}
                className="h-8 text-xs font-semibold"
              >
                مجموعة صناعية قابضة
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadPreset("FAMILY")}
                className="h-8 text-xs font-semibold"
              >
                شركة عائلية نامية (SME)
              </Button>
            </div>
          </div>

          {/* Stepper Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { step: 1, title: "١. الكيان والهوية والحجم", desc: "الدولة، القطاع، الفروع، والشركات التابعة" },
              { step: 2, title: "٢. مستويات النضج والوضع الراهن", desc: "الحوكمة، المخاطر، والرقابة القائمة" },
              { step: 3, title: "٣. التوقعات ونطاق المسؤوليات", desc: "توقعات المجلس، ونطاق الفحص المعتمد" },
              { step: 4, title: "٤. نموذج التشغيل والموازنة", desc: "داخلي/مشترك، الكادر، والتقنية" },
            ].map((st) => (
              <button
                key={st.step}
                onClick={() => setActiveQuestionnaireStep(st.step)}
                className={`p-3.5 rounded-xl border text-right transition-all flex flex-col justify-between ${
                  activeQuestionnaireStep === st.step
                    ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20 shadow-2xs font-bold"
                    : "border-border bg-card text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-xs font-bold text-foreground">{st.title}</span>
                  <span className="w-5 h-5 rounded-full bg-background border border-current text-xs flex items-center justify-center font-bold">
                    {st.step}
                  </span>
                </div>
                <span className="text-2xs text-muted-foreground line-clamp-1">{st.desc}</span>
              </button>
            ))}
          </div>

          {/* Form Step Body */}
          <Card className="border-border shadow-xs">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <CardTitle className="text-base font-bold text-foreground">
                {activeQuestionnaireStep === 1 && "المحطة الأولى: هوية المنشأة، الكيان القانوني، والحجم التشغيلي"}
                {activeQuestionnaireStep === 2 && "المحطة الثانية: تقييم مستويات نضج الحوكمة والوضع الراهن للمراجعة"}
                {activeQuestionnaireStep === 3 && "المحطة الثالثة: توقعات أصحاب المصلحة وتحديد نطاق مسؤوليات المراجعة"}
                {activeQuestionnaireStep === 4 && "المحطة الرابعة: نموذج التشغيل، الكادر البشري، الموازنة والتقنية"}
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                هذه البيانات تُغذّي محرك التوليد الآلي لإعداد كافة المستندات واللوائح التأسيسية الـ 11 بدون فراغات
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              
              {/* STEP 1 */}
              {activeQuestionnaireStep === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">اسم المؤسسة / الشركة:</label>
                    <Input
                      value={profile.orgName}
                      onChange={(e) => setProfile({ ...profile, orgName: e.target.value })}
                      className="text-xs"
                      placeholder="أدخل الاسم الرسمي للمؤسسة"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">الدولة والمقر الرئيسي:</label>
                    <Input
                      value={profile.country}
                      onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                      className="text-xs"
                      placeholder="مثال: المملكة العربية السعودية"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">الكيان والشكل القانوني:</label>
                    <select
                      value={profile.legalForm}
                      onChange={(e) => setProfile({ ...profile, legalForm: e.target.value as LegalEntityType })}
                      className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs shadow-2xs"
                    >
                      <option value="JOINT_STOCK_LISTED">شركة مساهمة عامة مدرجة (تداول)</option>
                      <option value="CLOSED_JOINT_STOCK">شركة مساهمة مقفلة</option>
                      <option value="HOLDING_GROUP">مجموعة شركات قابضة</option>
                      <option value="LLC">شركة ذات مسؤولية محدودة (LLC)</option>
                      <option value="FAMILY_BUSINESS">شركة عائلية</option>
                      <option value="GOV_ENTITY">هيئة / جهة قطاع عام</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">القطاع والبيئة التنظيمية:</label>
                    <Input
                      value={profile.industrySector}
                      onChange={(e) => setProfile({ ...profile, industrySector: e.target.value })}
                      className="text-xs"
                      placeholder="مثال: الشركات المساهمة والمدرجة (تداول)"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">عدد الفروع والمواقع التشغيلية:</label>
                    <Input
                      type="number"
                      value={profile.branchesCount}
                      onChange={(e) => setProfile({ ...profile, branchesCount: parseInt(e.target.value, 10) || 0 })}
                      className="text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">عدد الشركات التابعة والمشاريع المشتركة:</label>
                    <Input
                      type="number"
                      value={profile.subsidiariesCount}
                      onChange={(e) => setProfile({ ...profile, subsidiariesCount: parseInt(e.target.value, 10) || 0 })}
                      className="text-xs"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-foreground block">نطاق الإيرادات وحجم الأعمال السنوي:</label>
                    <Input
                      value={profile.annualRevenueBand}
                      onChange={(e) => setProfile({ ...profile, annualRevenueBand: e.target.value })}
                      className="text-xs"
                      placeholder="مثال: 150 - 300 مليون ريال سعودي"
                    />
                  </div>

                </div>
              )}

              {/* STEP 2 */}
              {activeQuestionnaireStep === 2 && (
                <div className="space-y-5">
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    <div className="space-y-2 p-4 rounded-xl border border-border bg-card">
                      <label className="text-xs font-bold text-foreground block">نضج الحوكمة المؤسسية:</label>
                      <select
                        value={profile.governanceMaturity}
                        onChange={(e) => setProfile({ ...profile, governanceMaturity: e.target.value as MaturityRating })}
                        className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs shadow-2xs"
                      >
                        <option value="INITIAL_ADHOC">مبدئي وعفوي (Ad-hoc)</option>
                        <option value="DEVELOPING">قيد التطوير والتفعيل</option>
                        <option value="DEFINED_STRUCTURED">محدد وموثق هيكلياً</option>
                        <option value="OPTIMIZED">متقدم ومتكامل</option>
                      </select>
                      <span className="text-2xs text-muted-foreground block">
                        مدى فاعلية اللجان المنبثقة ولائحة الحوكمة الداخلية
                      </span>
                    </div>

                    <div className="space-y-2 p-4 rounded-xl border border-border bg-card">
                      <label className="text-xs font-bold text-foreground block">نضج إدارة المخاطر (ERM):</label>
                      <select
                        value={profile.riskMaturity}
                        onChange={(e) => setProfile({ ...profile, riskMaturity: e.target.value as MaturityRating })}
                        className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs shadow-2xs"
                      >
                        <option value="INITIAL_ADHOC">غير رسمية (تفاعلية عند الأزمات)</option>
                        <option value="DEVELOPING">سجل مخاطر أولي قيد البناء</option>
                        <option value="DEFINED_STRUCTURED">إطار COSO ERM موثق</option>
                        <option value="OPTIMIZED">إدارة مخاطر استراتيجية متكاملة</option>
                      </select>
                      <span className="text-2xs text-muted-foreground block">
                        مدى وجود سجل مخاطر مسبق ومصفوفات حرارية
                      </span>
                    </div>

                    <div className="space-y-2 p-4 rounded-xl border border-border bg-card">
                      <label className="text-xs font-bold text-foreground block">فاعلية ضوابط الرقابة الداخلية:</label>
                      <select
                        value={profile.controlMaturity}
                        onChange={(e) => setProfile({ ...profile, controlMaturity: e.target.value as MaturityRating })}
                        className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs shadow-2xs"
                      >
                        <option value="INITIAL_ADHOC">ضوابط يدوية غير موثقة</option>
                        <option value="DEVELOPING">سياسات وإجراءات جزئية</option>
                        <option value="DEFINED_STRUCTURED">أدلة إجراءات ومصفوفات RCM مكتملة</option>
                        <option value="OPTIMIZED">ضوابط آلية ورصد مستمر</option>
                      </select>
                      <span className="text-2xs text-muted-foreground block">
                        فصل المهام، صلاحيات الأنظمة، والاعتمادات
                      </span>
                    </div>

                  </div>

                  <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-2">
                    <label className="text-xs font-bold text-foreground block">الوضع الحالي لوظيفة المراجعة الداخلية:</label>
                    <select
                      value={profile.currentIaStatus}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          currentIaStatus: e.target.value as GreenfieldProfile["currentIaStatus"],
                        })
                      }
                      className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs shadow-2xs"
                    >
                      <option value="NON_EXISTENT">لا توجد إدارة مراجعة داخلية إطلاقاً (تأسيس من الصفر الكامل)</option>
                      <option value="UNDER_RESOURCED">توجد وظيفة مراجعة ضعيفة أو غير مؤهلة ونرغب في إعادة بنائها</option>
                      <option value="DISBANDED">كانت توجد إدارة سابقة وتم حلها أو تجميدها</option>
                      <option value="EXTERNAL_OUTSOURCED">تتم الاستعانة بجهة خارجية بالكامل ونرغب في مأسسة النشاط</option>
                    </select>
                  </div>

                </div>
              )}

              {/* STEP 3 */}
              {activeQuestionnaireStep === 3 && (
                <div className="space-y-6">
                  
                  {/* Scope Checkboxes */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-foreground block">
                      ١. تحديد نطاق مسؤوليات الفحص المعتمد لإدارة المراجعة:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {[
                        { key: "scopeFinancial", label: "المراجعة المالية والمحاسبية", desc: "القوائم، البنوك، والقيود" },
                        { key: "scopeOperational", label: "المراجعة التشغيلية وسلاسل الإمداد", desc: "المشتريات، المستودعات، والإنتاج" },
                        { key: "scopeCompliance", label: "مراجعة الامتثال النظامي والرقابي", desc: "اللوائح، الضرائب، والتراخيص" },
                        { key: "scopeITCyber", label: "مراجعة أمن المعلومات والأنظمة", desc: "الصلاحيات، السحابة، وضوابط NCA" },
                        { key: "scopeFraudInvestigation", label: "فحص مؤشرات الاحتيال والتحقيقات", desc: "كشف الاختلاسات وتضارب المصالح" },
                        { key: "scopeAdvisory", label: "الخدمات الاستشارية الموضوعية", desc: "المشورة لتطوير الضوابط" },
                      ].map((item) => {
                        const checked = profile[item.key as keyof GreenfieldProfile] as boolean;
                        return (
                          <div
                            key={item.key}
                            onClick={() =>
                              setProfile({
                                ...profile,
                                [item.key]: !checked,
                              })
                            }
                            className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
                              checked
                                ? "border-primary bg-primary/10 text-primary shadow-2xs font-semibold"
                                : "border-border bg-card text-muted-foreground hover:bg-muted/40"
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center text-2xs ${
                                checked ? "bg-primary text-primary-foreground border-primary" : "border-muted-foreground"
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </div>
                            <div>
                              <span className="text-xs font-bold text-foreground block">{item.label}</span>
                              <span className="text-2xs text-muted-foreground">{item.desc}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Board Expectations */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">
                      ٢. أبرز توقعات مجلس الإدارة ولجنة المراجعة من الإدارة:
                    </label>
                    <div className="space-y-1.5">
                      {profile.boardExpectations.map((exp, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 rounded-lg border border-border bg-muted/20 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                          <span className="flex-1">{exp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Executive Expectations */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">
                      ٣. توقعات الإدارة التنفيذية ورؤساء القطاعات:
                    </label>
                    <div className="space-y-1.5">
                      {profile.executiveExpectations.map((exp, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 rounded-lg border border-border bg-muted/20 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-info flex-shrink-0" />
                          <span className="flex-1">{exp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* STEP 4 */}
              {activeQuestionnaireStep === 4 && (
                <div className="space-y-6">
                  
                  {/* Operating Model Select */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">
                      ١. نموذج التشغيل المعتمد لإدارة المراجعة:
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {[
                        {
                          key: "IN_HOUSE",
                          title: "إدارة داخلية بالكامل (In-House)",
                          desc: "فريق كامل معين على كادر المنشأة، ميثاق داخلي، وتحكم تام في وتيرة المهام.",
                        },
                        {
                          key: "CO_SOURCED",
                          title: "نموذج مشترك (Co-Sourced Hybrid)",
                          desc: "رئيس مراجعة ومراجعين داخليين مع الاستعانة ببيت خبرة متخصص في الأمن السيبراني والاحتيال.",
                        },
                        {
                          key: "OUTSOURCED",
                          title: "تعهيد خارجي متكامل (Outsourced)",
                          desc: "إسناد مهام المراجعة كاملة لمكتب استشاري مستقل يرفع تقاريره للجنة المراجعة.",
                        },
                      ].map((mod) => (
                        <button
                          key={mod.key}
                          onClick={() =>
                            setProfile({
                              ...profile,
                              operatingModel: mod.key as GreenfieldOperatingModel,
                            })
                          }
                          className={`p-3.5 rounded-xl border text-right transition-all flex flex-col justify-between ${
                            profile.operatingModel === mod.key
                              ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20 shadow-2xs font-bold"
                              : "border-border bg-card text-muted-foreground hover:bg-muted/40"
                          }`}
                        >
                          <span className="text-xs font-bold text-foreground block mb-1">{mod.title}</span>
                          <span className="text-2xs text-muted-foreground leading-relaxed">{mod.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Headcount & Budget */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-foreground block">الكادر البشري المستهدف (عدد المراجعين):</label>
                      <Input
                        type="number"
                        value={profile.targetHeadcount}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            targetHeadcount: parseInt(e.target.value, 10) || 1,
                          })
                        }
                        className="text-xs"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-foreground block">الميزانية السنوية التقديرية (ريال سعودي):</label>
                      <Input
                        type="number"
                        value={profile.estimatedAnnualBudgetSAR}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            estimatedAnnualBudgetSAR: parseInt(e.target.value, 10) || 0,
                          })
                        }
                        className="text-xs"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-foreground block">المدة المستهدفة للتدشين (أيام):</label>
                      <Input
                        type="number"
                        value={profile.targetLaunchDays}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            targetLaunchDays: parseInt(e.target.value, 10) || 90,
                          })
                        }
                        className="text-xs"
                      />
                    </div>

                  </div>

                  {/* Tech Stack List */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground block">
                      الحلول والبرمجيات التقنية المستهدفة للمراجعة:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {profile.primaryTechStack.map((tech, i) => (
                        <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg border border-border bg-card text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                          <span className="font-medium text-foreground">{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* Bottom Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-border">
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={activeQuestionnaireStep === 1}
                    onClick={() => setActiveQuestionnaireStep((prev) => Math.max(1, prev - 1))}
                    className="gap-1.5 text-xs"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    المحطة السابقة
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    disabled={activeQuestionnaireStep === 4}
                    onClick={() => setActiveQuestionnaireStep((prev) => Math.min(4, prev + 1))}
                    className="gap-1.5 text-xs"
                  >
                    المحطة التالية
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Button>
                </div>

                <Button
                  onClick={handleApplyProfileUpdates}
                  className="gap-2 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-2xs"
                >
                  <Save className="w-4 h-4" />
                  <span>تطبيق وحفظ التخصيص وإعادة توليد المستندات فوراً</span>
                </Button>

              </div>

            </CardContent>
          </Card>

        </TabsContent>

        {/* ===================================================================== */}
        {/* SUB-TAB 2: THE 11 OFFICIAL CUSTOMIZED DOCUMENTS */}
        {/* ===================================================================== */}
        <TabsContent value="documents" className="mt-6 space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left 4 Cols: Document Directory List */}
            <div className="lg:col-span-4 space-y-3">
              
              <div className="p-3.5 rounded-xl border border-border bg-card space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground">
                    سجل المستندات التأسيسية ({documents.length} وثائق)
                  </span>
                  <Badge variant="outline" className="text-2xs font-semibold">
                    جاهزة للمراجعة والاعتماد
                  </Badge>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-muted-foreground" />
                  <Input
                    value={searchDocQuery}
                    onChange={(e) => setSearchDocQuery(e.target.value)}
                    placeholder="بحث في المستندات..."
                    className="pr-8 h-8 text-xs"
                  />
                </div>

                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                  {[
                    { key: "ALL", label: "الكل" },
                    { key: "GOVERNANCE", label: "الحوكمة" },
                    { key: "STRATEGIC", label: "الاستراتيجية" },
                    { key: "OPERATIONAL", label: "التشغيل" },
                    { key: "RESOURCES", label: "الموارد" },
                  ].map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => setSelectedCategoryFilter(cat.key)}
                      className={`px-2 py-1 rounded-md text-2xs font-semibold whitespace-nowrap transition-all ${
                        selectedCategoryFilter === cat.key
                          ? "bg-primary text-primary-foreground font-bold"
                          : "bg-muted/40 text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Document List */}
              <div className="space-y-1.5 max-h-[640px] overflow-y-auto no-scrollbar">
                {filteredDocs.map((doc) => {
                  const isSelected = doc.id === selectedDocId;

                  return (
                    <button
                      key={doc.id}
                      onClick={() => handleSelectDoc(doc.id)}
                      className={`w-full p-3 rounded-xl border text-right transition-all flex flex-col gap-1.5 ${
                        isSelected
                          ? "border-primary bg-primary/10 text-foreground ring-2 ring-primary/20 shadow-2xs font-bold"
                          : "border-border bg-card text-muted-foreground hover:bg-muted/30"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <Badge
                          variant={
                            doc.status === "APPROVED"
                              ? "secondary"
                              : "outline"
                          }
                          className={`text-2xs font-bold ${
                            doc.status === "APPROVED" ? "text-success border-success/30 bg-success/10" : ""
                          }`}
                        >
                          {doc.status === "APPROVED" ? "معتمد رسمياً" : "مسودة قابلة للتعديل"}
                        </Badge>
                        <span className="text-2xs font-mono text-muted-foreground">وثيقة #{doc.docNumber}</span>
                      </div>

                      <span className="text-xs font-bold text-foreground line-clamp-1">
                        {doc.title}
                      </span>
                      <span className="text-2xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {doc.description}
                      </span>
                    </button>
                  );
                })}
              </div>

            </div>

            {/* Right 8 Cols: Interactive Customized Document Viewer */}
            <div className="lg:col-span-8">
              
              <Card className="border-border shadow-xs overflow-hidden">
                <CardHeader className="bg-muted/20 border-b border-border p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-2xs font-bold">
                          وثيقة رقم #{currentDoc.docNumber}
                        </Badge>
                        <Badge
                          variant={currentDoc.status === "APPROVED" ? "secondary" : "outline"}
                          className={`text-2xs font-bold ${
                            currentDoc.status === "APPROVED" ? "text-success border-success/30 bg-success/10" : ""
                          }`}
                        >
                          {currentDoc.status === "APPROVED" ? "معتمد من مجلس الإدارة" : "مسودة مخصصة قابلة للاعتماد"}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg md:text-xl font-bold text-foreground">
                        {currentDoc.title}
                      </CardTitle>
                      <CardDescription className="text-xs text-muted-foreground mt-0.5">
                        {currentDoc.englishTitle} • المستهدف: {currentDoc.deliverableTarget}
                      </CardDescription>
                    </div>

                    {/* Document Utility Actions */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      
                      {!isEditingDoc ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setEditedDocContent(currentDoc.content);
                            setIsEditingDoc(true);
                          }}
                          className="h-8 text-xs font-semibold gap-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-primary" />
                          تعديل النص
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={handleSaveDocEdit}
                          className="h-8 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5"
                        >
                          <Save className="w-3.5 h-3.5" />
                          حفظ التعديلات
                        </Button>
                      )}

                      {currentDoc.status !== "APPROVED" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleApproveDoc(currentDoc.id)}
                          className="h-8 text-xs font-bold text-success border-success/30 bg-success/5 hover:bg-success/10 gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" />
                          اعتماد رسمي
                        </Button>
                      )}

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.print()}
                        className="h-8 text-xs font-semibold gap-1.5"
                      >
                        <Printer className="w-3.5 h-3.5 text-muted-foreground" />
                        طباعة / PDF
                      </Button>

                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  
                  {isEditingDoc ? (
                    <div className="space-y-3">
                      <span className="text-xs font-bold text-primary block">
                        وضع التحرير المباشر (يمكنك تعديل بنود الوثيقة وتخصيص الصياغة بحرية):
                      </span>
                      <Textarea
                        value={editedDocContent}
                        onChange={(e) => setEditedDocContent(e.target.value)}
                        className="min-h-[500px] font-mono text-xs leading-relaxed"
                      />
                    </div>
                  ) : (
                    <div className="p-6 rounded-2xl border border-border bg-card/50 space-y-4 max-h-[620px] overflow-y-auto leading-relaxed">
                      {/* Markdown Renderer Simple Viewer */}
                      <div className="prose dark:prose-invert max-w-none text-xs md:text-sm whitespace-pre-line font-sans text-foreground">
                        {currentDoc.content}
                      </div>
                    </div>
                  )}

                  {/* Sign-off Metadata */}
                  <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between text-2xs text-muted-foreground gap-2">
                    <div>
                      جهة الاعتماد: <span className="font-bold text-foreground">{currentDoc.approvedBy || "قيد المراجعة"}</span>
                    </div>
                    <div>
                      تاريخ الاعتماد: <span className="font-mono text-foreground">{currentDoc.approvalDate || "غير محدد"}</span>
                    </div>
                  </div>

                </CardContent>
              </Card>

            </div>

          </div>

        </TabsContent>

        {/* ===================================================================== */}
        {/* SUB-TAB 3: 90-DAY FIRST SETUP ROADMAP */}
        {/* ===================================================================== */}
        <TabsContent value="roadmap" className="mt-6 space-y-6">
          
          <Card className="border-border shadow-xs">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    خطة الـ 90 يوماً الأولى لتأسيس وتشغيل إدارة المراجعة (First 90 Days Roadmap)
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    مقسمة إلى ثلاث مراحل متتالية تحدد المسؤوليات والمواعيد ومخرجات كل مرحلة
                  </CardDescription>
                </div>

                <div className="flex items-center gap-1.5">
                  {["ALL", "DAYS_1_30", "DAYS_31_60", "DAYS_61_90"].map((w) => (
                    <button
                      key={w}
                      onClick={() => setRoadmapFilter(w)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                        roadmapFilter === w
                          ? "bg-primary text-primary-foreground font-bold"
                          : "bg-muted/40 text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {w === "ALL" && "كافة الفترات (90 يوماً)"}
                      {w === "DAYS_1_30" && "الأيام 1 - 30 (الحوكمة)"}
                      {w === "DAYS_31_60" && "الأيام 31 - 60 (المخاطر)"}
                      {w === "DAYS_61_90" && "الأيام 61 - 90 (التشغيل)"}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-4">
              
              <div className="space-y-3">
                {tasks
                  .filter((t) => roadmapFilter === "ALL" || t.dayWindow === roadmapFilter)
                  .map((task) => {
                    const isDone = task.status === "COMPLETED";
                    const isInProgress = task.status === "IN_PROGRESS";

                    return (
                      <div
                        key={task.id}
                        onClick={() => handleToggleTask(task.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-3 ${
                          isDone
                            ? "border-success/30 bg-success/5 shadow-2xs"
                            : isInProgress
                            ? "border-primary/40 bg-primary/5 shadow-2xs"
                            : "border-border bg-card hover:bg-muted/30"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5 ${
                              isDone
                                ? "bg-success text-success-foreground border-success"
                                : isInProgress
                                ? "bg-primary text-primary-foreground border-primary"
                                : "border-muted-foreground text-muted-foreground"
                            }`}
                          >
                            {isDone ? <Check className="w-3.5 h-3.5" /> : task.deadlineDay}
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-2xs font-semibold">
                                {task.category}
                              </Badge>
                              <Badge variant="secondary" className="text-2xs font-mono">
                                اليوم المستهدف: {task.deadlineDay}
                              </Badge>
                            </div>
                            <h4 className="text-xs md:text-sm font-bold text-foreground">
                              {task.title}
                            </h4>
                            <div className="flex flex-wrap items-center gap-4 text-2xs text-muted-foreground">
                              <span>المسؤول: <strong className="text-foreground">{task.owner}</strong></span>
                              <span>•</span>
                              <span>المخرج: <strong className="text-primary">{task.keyDeliverable}</strong></span>
                            </div>
                          </div>
                        </div>

                        <Badge
                          variant={isDone ? "secondary" : "outline"}
                          className={`text-xs font-semibold self-end md:self-center ${
                            isDone
                              ? "text-success border-success/30 bg-success/10 font-bold"
                              : isInProgress
                              ? "text-primary border-primary/30 bg-primary/10 font-bold"
                              : "text-muted-foreground"
                          }`}
                        >
                          {isDone ? "تم الإنجاز" : isInProgress ? "قيد التنفيذ حالياً" : "في الانتظار"}
                        </Badge>
                      </div>
                    );
                  })}
              </div>

            </CardContent>
          </Card>

        </TabsContent>

        {/* ===================================================================== */}
        {/* SUB-TAB 4: PRE-OPERATIONAL READINESS CHECKLIST */}
        {/* ===================================================================== */}
        <TabsContent value="readiness" className="mt-6 space-y-6">
          
          <Card className="border-border shadow-xs">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    قائمة متطلبات الجاهزية التشغيلية قبل بدء العمل الميداني (Operational Readiness)
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    التحقق الإلزامي من استيفاء المتطلبات الحوكمية والمهنية السابقة لإطلاق أول مهمة تدقيق
                  </CardDescription>
                </div>

                <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5">
                  {readyChecksCount} من أصل {readinessItems.length} متطلب مستوفى ({readinessPercent}%)
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-4">
              
              <Progress value={readinessPercent} className="h-2 mb-4" />

              <div className="space-y-3">
                {readinessItems.map((item, idx) => {
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggleChecklist(item.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-3 ${
                        item.isMet
                          ? "border-success/30 bg-success/5 shadow-2xs"
                          : "border-border bg-card hover:bg-muted/30"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5 ${
                            item.isMet
                              ? "bg-success text-success-foreground border-success"
                              : "border-muted-foreground text-muted-foreground"
                          }`}
                        >
                          {item.isMet ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-2xs font-semibold">
                              {item.category}
                            </Badge>
                            <span className="text-2xs font-mono text-primary font-bold">
                              {item.mandatoryStandard}
                            </span>
                          </div>
                          <h4 className="text-xs md:text-sm font-bold text-foreground">
                            {item.requirement}
                          </h4>
                          <div className="text-2xs text-muted-foreground flex flex-wrap items-center gap-3">
                            <span>دليل الاستيفاء: <strong className="text-foreground">{item.verificationEvidence}</strong></span>
                            {item.notes && <span>• {item.notes}</span>}
                          </div>
                        </div>
                      </div>

                      <Badge
                        variant={item.isMet ? "secondary" : "outline"}
                        className={`text-xs font-semibold self-end md:self-center ${
                          item.isMet ? "text-success border-success/30 bg-success/10 font-bold" : ""
                        }`}
                      >
                        {item.isMet ? "مستوفى وموثق" : "قيد الاستيفاء"}
                      </Badge>
                    </div>
                  );
                })}
              </div>

              {/* Joint Sign-off Box */}
              <div className="mt-8 p-6 rounded-2xl border border-primary/20 bg-primary/5 space-y-4">
                <div className="flex items-center gap-2 font-bold text-sm text-primary">
                  <Award className="w-5 h-5 text-primary" />
                  محضر التدشين وإعلان الجاهزية التشغيلية المشترك
                </div>
                <p className="text-xs md:text-sm text-foreground/90 leading-relaxed">
                  بناءً على اكتمال استيفاء متطلبات الجاهزية أعلاه، يُعلن رئيس المراجعة التنفيذي ورئيس لجنة المراجعة اكتمال المرحلة التأسيسية لإدارة المراجعة الداخلية في <strong className="text-primary">{profile.orgName}</strong> والانتقال رسمياً إلى مرحلة التنفيذ الميداني للمهام وفق خطة المراجعة السنوية المعتمدة.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-primary/20 text-xs">
                  <div className="font-semibold text-foreground">
                    توقيع رئيس المراجعة التنفيذي: <span className="font-mono text-primary">أ. عبد الله الشمري (CIA, CFE) - تم التوقيع</span>
                  </div>
                  <div className="font-semibold text-foreground">
                    توقيع رئيس لجنة المراجعة: <span className="font-mono text-primary">د. عبد العزيز الخالدي - تم التوقيع</span>
                  </div>
                </div>
              </div>

            </CardContent>
          </Card>

        </TabsContent>

      </Tabs>

    </div>
  );
}
