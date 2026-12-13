import React, { useState } from "react";
import {
  TrendingUp,
  Award,
  ShieldAlert,
  ShieldCheck,
  Scale,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  Layers,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Building2,
  FileText,
  Printer,
  Edit3,
  Save,
  RotateCcw,
  Sliders,
  ChevronDown,
  Info,
  BadgeAlert,
  Target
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
  MaturityLevelNumber,
  MaturityQuestionItem,
  MaturityDomainStats,
} from "./smart-audit-types";

import {
  MATURITY_LEVEL_DEFINITIONS,
  INITIAL_MATURITY_QUESTIONS,
  calculateDomainStats,
} from "./smart-audit-maturity-mock-data";

export default function SmartAuditMaturityAssessmentUnit() {
  const [activeTab, setActiveTab] = useState<string>("assessment-matrix");

  // Questions State
  const [questions, setQuestions] = useState<MaturityQuestionItem[]>(INITIAL_MATURITY_QUESTIONS);
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Question editing modal state
  const [editingQuestion, setEditingQuestion] = useState<MaturityQuestionItem | null>(null);

  // Recalculate domain stats
  const domainStats = calculateDomainStats(questions);

  // Overall calculations
  const totalScore = questions.reduce((sum, q) => sum + q.currentScore, 0);
  const overallAverage = Math.round((totalScore / questions.length) * 10) / 10;

  const totalPrevScore = questions.reduce((sum, q) => sum + q.previousPeriodScore, 0);
  const overallPrevAverage = Math.round((totalPrevScore / questions.length) * 10) / 10;
  const scoreDiff = Math.round((overallAverage - overallPrevAverage) * 10) / 10;

  const totalGapsCount = questions.filter((q) => q.currentScore < 4).length;
  const criticalGapsCount = questions.filter((q) => q.priority === "Critical" || q.priority === "High").length;

  // Filtered Questions
  const filteredQuestions = questions.filter((q) => {
    const matchesDomain =
      selectedDomainFilter === "ALL" || q.domainKey === selectedDomainFilter;
    const matchesSearch =
      q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.domainTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.gapIdentified.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.actionOwner.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  const handleUpdateScore = (questionId: string, newScore: MaturityLevelNumber) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, currentScore: newScore } : q))
    );
  };

  const handleSaveQuestionEdits = () => {
    if (!editingQuestion) return;
    setQuestions((prev) =>
      prev.map((q) => (q.id === editingQuestion.id ? editingQuestion : q))
    );
    setEditingQuestion(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HERO BANNER: MATURITY ASSESSMENT & GOVERNANCE DISCLAIMER */}
      {/* ========================================================================= */}
      <Card className="border-border bg-gradient-to-r from-card via-card to-primary/5 shadow-xs overflow-hidden">
        <CardHeader className="p-6 md:p-8 border-b border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-primary" />
              أداة تقييم الوضع الراهن ونضج المراجعة الداخلية (Maturity Assessment Tool)
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">Comprehensive 13-Domain Diagnostic Suite</span>
          </div>

          <CardTitle className="text-2xl md:text-3xl font-black text-foreground leading-tight">
            قياس مدى جاهزية المؤسسة ونضج وظيفة المراجعة وتحديد أولويات التطوير
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl">
            أداة تقييم شاملة تغطي <strong className="text-foreground">13 مجالاً مهنياً وحوكمياً</strong>، مزودة بمعايير تقييم واضحة، أدلة إثباتية مطلوبة، تشخيص دقيق للفجوات، توصيات تحسين مخصصة، مقارنة بين الفترات، ومصفوفة أولويات وخطة معالجة تنفيذية.
          </CardDescription>

          {/* Mandatory Governance Disclaimer */}
          <div className="p-3.5 rounded-xl border border-warning/30 bg-warning/5 text-warning flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-xs leading-relaxed">
              <strong className="font-bold text-foreground block">تنبيه حوكمي والتزام مهني صريح:</strong>
              <p className="text-muted-foreground text-2xs">
                مستويات النضج الخمسة المستخدمة في هذه المنصة (أولي، ناشئ، منظم، متقدم، محسّن باستمرار) تمثل **نموذجاً داخلياً للتقييم والتطوير المؤسسي الذاتي**، ولا يجوز تقديمها باعتبارها تصنيفاً رسمياً صادراً عن معهد المدققين الداخليين العالمي (IIA) ما لم تكن مطابقة لإطار معتمد وخاضعة لفحص الجودة الخارجي (EQA).
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border">
            
            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">مؤشر النضج الإجمالي الحالي:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-foreground">{overallAverage} / 5.0</span>
                <Badge variant="secondary" className="text-2xs font-bold text-primary">
                  {overallAverage >= 4 ? "متقدم" : overallAverage >= 3 ? "منظم وموثق" : "ناشئ"}
                </Badge>
              </div>
              <span className="text-2xs text-success font-semibold">
                ▲ تحسن بمقدار +{scoreDiff} نقطة عن 2025
              </span>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">تقييم الفترة السابقة (2025):</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-muted-foreground">{overallPrevAverage} / 5.0</span>
                <span className="text-2xs text-muted-foreground">(مستوى ناشئ)</span>
              </div>
              <span className="text-2xs text-muted-foreground block">خط الأساس التأسيسي</span>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">إجمالي الفجوات المرصودة:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-foreground">{totalGapsCount} فجوة</span>
                <span className="text-2xs text-muted-foreground">من 13 مجالاً</span>
              </div>
              <span className="text-2xs text-warning font-semibold">محددة بخطط وتواريخ</span>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">فجوات ذات أولوية حرجة / عالية:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-destructive">{criticalGapsCount} فجوة</span>
                <span className="text-2xs text-destructive font-bold">تتطلب تدخلاً عاجلاً</span>
              </div>
              <span className="text-2xs text-muted-foreground block">مدرجة بتقرير اللجنة</span>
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
            value="assessment-matrix"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Sliders className="w-4 h-4 text-primary" />
            ١. أداة تقييم المجالات الـ 13 ({questions.length} محاور)
          </TabsTrigger>

          <TabsTrigger
            value="gap-map"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <BadgeAlert className="w-4 h-4 text-primary" />
            ٢. خريطة الفجوات وترتيب الأولويات ({totalGapsCount})
          </TabsTrigger>

          <TabsTrigger
            value="action-plan"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Calendar className="w-4 h-4 text-primary" />
            ٣. خطة معالجة الفجوات والتحول المرحلي
          </TabsTrigger>

          <TabsTrigger
            value="period-comparison"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <TrendingUp className="w-4 h-4 text-primary" />
            ٤. مقارنة الفترات ومؤشرات التطور (2025 vs 2026)
          </TabsTrigger>

          <TabsTrigger
            value="executive-pack"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Award className="w-4 h-4 text-primary" />
            ٥. التقرير التنفيذي للجنة المراجعة والمجلس
          </TabsTrigger>

        </TabsList>

        {/* ===================================================================== */}
        {/* TAB 1: ASSESSMENT MATRIX (THE 13 DOMAINS) */}
        {/* ===================================================================== */}
        <TabsContent value="assessment-matrix" className="mt-6 space-y-6">
          
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card shadow-2xs">
            
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-xs font-bold text-foreground">
                تصفية محاور التقييم ({filteredQuestions.length} سؤالاً معروضاً):
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث في الأسئلة، الفجوات، أو المسؤول..."
                  className="pr-8 h-8 text-xs w-52 sm:w-64"
                />
              </div>

              <select
                value={selectedDomainFilter}
                onChange={(e) => setSelectedDomainFilter(e.target.value)}
                className="h-8 rounded-md border border-input bg-background px-2.5 py-1 text-xs shadow-2xs"
              >
                <option value="ALL">كافة المجالات الـ 13</option>
                {domainStats.map((d) => (
                  <option key={d.domainKey} value={d.domainKey}>
                    {d.domainTitle} (درجة: {d.currentAverage})
                  </option>
                ))}
              </select>

            </div>

          </div>

          {/* Maturity Level Legend Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {MATURITY_LEVEL_DEFINITIONS.map((lvl) => (
              <div key={lvl.level} className="p-3 rounded-xl border border-border bg-card/60 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={`text-2xs font-bold ${lvl.badgeClass}`}>
                    المستوى {lvl.level}
                  </Badge>
                  <span className="text-2xs font-bold text-foreground">{lvl.nameAr.split("(")[0]}</span>
                </div>
                <p className="text-2xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {lvl.description}
                </p>
              </div>
            ))}
          </div>

          {/* Questions Detailed Cards */}
          <div className="space-y-4">
            {filteredQuestions.map((q) => {
              const currentLvlDef =
                MATURITY_LEVEL_DEFINITIONS.find((l) => l.level === q.currentScore) ||
                MATURITY_LEVEL_DEFINITIONS[0];

              return (
                <Card key={q.id} className="border-border shadow-xs overflow-hidden">
                  <CardHeader className="bg-muted/10 border-b border-border p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary" className="text-2xs font-bold">
                            {q.domainTitle}
                          </Badge>
                          <Badge
                            variant={
                              q.priority === "Critical"
                                ? "destructive"
                                : q.priority === "High"
                                ? "outline"
                                : "outline"
                            }
                            className={`text-2xs font-bold ${
                              q.priority === "High" ? "text-warning border-warning/30 bg-warning/10" : ""
                            }`}
                          >
                            أولوية: {q.priority}
                          </Badge>
                          <span className="text-2xs font-mono text-muted-foreground">
                            الفترة السابقة: مستوى {q.previousPeriodScore}
                          </span>
                        </div>
                        <CardTitle className="text-sm md:text-base font-bold text-foreground leading-snug">
                          {q.questionText}
                        </CardTitle>
                      </div>

                      {/* Interactive Level Selector Buttons */}
                      <div className="flex items-center gap-1 bg-card p-1 rounded-xl border border-border">
                        {[1, 2, 3, 4, 5].map((lvlNum) => {
                          const isActive = q.currentScore === lvlNum;
                          return (
                            <button
                              key={lvlNum}
                              onClick={() => handleUpdateScore(q.id, lvlNum as MaturityLevelNumber)}
                              className={`w-7 h-7 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
                                isActive
                                  ? "bg-primary text-primary-foreground shadow-2xs scale-105"
                                  : "text-muted-foreground hover:bg-muted"
                              }`}
                            >
                              {lvlNum}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="p-5 space-y-4 text-xs">
                    
                    {/* Criteria & Current Level Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3.5 rounded-xl border border-border bg-muted/20">
                      <div>
                        <span className="text-2xs font-bold text-muted-foreground block mb-0.5">
                          معيار التقييم المرجعي (Criteria):
                        </span>
                        <p className="text-foreground leading-relaxed">{q.evaluationCriteria}</p>
                      </div>

                      <div>
                        <span className="text-2xs font-bold text-muted-foreground block mb-0.5">
                          المستوى المقيم حالياً:
                        </span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={`text-2xs font-bold ${currentLvlDef.badgeClass}`}>
                            المستوى {q.currentScore}: {currentLvlDef.nameAr}
                          </Badge>
                          <span className="text-2xs text-muted-foreground line-clamp-1">
                            {currentLvlDef.description}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Required Evidences */}
                    <div>
                      <span className="text-2xs font-bold text-foreground block mb-1.5">
                        الأدلة الإثباتية المطلوبة للتحقق من الممارسة:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {q.requiredEvidences.map((ev, i) => (
                          <li key={i} className="flex items-center gap-1.5 p-2 rounded-lg bg-card border border-border text-2xs text-muted-foreground">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                            <span className="truncate">{ev}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Gap & Recommendation Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-border">
                      <div className="space-y-1">
                        <span className="text-2xs font-bold text-destructive flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-destructive" />
                          الفجوة المرصودة (Identified Gap):
                        </span>
                        <p className="text-foreground leading-relaxed text-2xs">
                          {q.gapIdentified}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-2xs font-bold text-success flex items-center gap-1">
                          <Target className="w-3 h-3 text-success" />
                          توصية التحسين ورفع النضج (Recommendation):
                        </span>
                        <p className="text-foreground leading-relaxed text-2xs">
                          {q.improvementRecommendation}
                        </p>
                      </div>
                    </div>

                    {/* Owner & Target Date Metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border text-2xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span>المسؤول التنفيذي: <strong className="text-foreground">{q.actionOwner}</strong></span>
                        <span>•</span>
                        <span>تاريخ الإنجاز المستهدف: <strong className="font-mono text-primary">{q.targetDate}</strong></span>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingQuestion(q)}
                        className="h-7 text-xs font-semibold gap-1 text-primary"
                      >
                        <Edit3 className="w-3 h-3" />
                        تعديل التفاصيل والفجوة
                      </Button>
                    </div>

                  </CardContent>
                </Card>
              );
            })}
          </div>

        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 2: GAP HEATMAP & PRIORITY RANKING */}
        {/* ===================================================================== */}
        <TabsContent value="gap-map" className="mt-6 space-y-6">
          
          <Card className="border-border shadow-xs">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <BadgeAlert className="w-4 h-4 text-destructive" />
                    خريطة الفجوات وترتيب أولويات التطوير (Maturity Gap Heatmap)
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    تصنيف الفجوات المرصودة بحسب جسامتها وحاجة المنشأة العاجلة للارتقاء إلى المستوى المستهدف
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-xs font-bold text-destructive border-destructive/30 bg-destructive/5">
                  {totalGapsCount} فجوة تحتاج لتدخل تطويري
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-5 space-y-6">
              
              {/* Domain Scores Bar Chart Visualizer */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-foreground block">
                  مستوى النضج الراهن مقابل المستهدف (المستوى 4.5) عبر المجالات الـ 13:
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {domainStats.map((ds) => {
                    const pct = Math.round((ds.currentAverage / 5) * 100);

                    return (
                      <div key={ds.domainKey} className="p-3.5 rounded-xl border border-border bg-card space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-foreground truncate max-w-[220px]">
                            {ds.domainTitle}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-black text-foreground">
                              {ds.currentAverage} / 5.0
                            </span>
                            <span className="text-2xs text-muted-foreground">(المستهدف: 4.5)</span>
                          </div>
                        </div>

                        <Progress value={pct} className="h-2" />

                        <div className="flex items-center justify-between text-2xs text-muted-foreground">
                          <span>
                            {ds.currentAverage < 3
                              ? "🔴 فجوة جوهرية حرجة"
                              : ds.currentAverage < 4
                              ? "🟡 فجوة تطويرية متوسطة"
                              : "🟢 مستوى نضج متقدم"}
                          </span>
                          <span className="font-mono text-foreground font-semibold">
                            {ds.gapsCount > 0 ? `${ds.gapsCount} فجوة مرصودة` : "مستوفى بالكامل"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Priority Action Items Table */}
              <div className="pt-4 border-t border-border space-y-3">
                <span className="text-xs font-bold text-foreground block">
                  قائمة ترتيب أولويات معالجة الفجوات (Priority Ranking List):
                </span>

                <div className="space-y-2.5">
                  {questions
                    .filter((q) => q.currentScore < 4)
                    .sort((a, b) => {
                      const pOrder: Record<string, number> = { Critical: 0, High: 1, Medium: 2, Low: 3 };
                      return pOrder[a.priority] - pOrder[b.priority];
                    })
                    .map((q, idx) => (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-3 ${
                          q.priority === "Critical"
                            ? "border-destructive/30 bg-destructive/5"
                            : q.priority === "High"
                            ? "border-warning/30 bg-warning/5"
                            : "border-border bg-card"
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-background border border-current text-2xs font-bold flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <Badge
                              variant={
                                q.priority === "Critical"
                                  ? "destructive"
                                  : q.priority === "High"
                                  ? "outline"
                                  : "secondary"
                              }
                              className="text-2xs font-bold"
                            >
                              أولوية: {q.priority}
                            </Badge>
                            <span className="text-xs font-bold text-foreground">
                              {q.domainTitle}
                            </span>
                          </div>

                          <p className="text-xs text-foreground font-medium leading-relaxed">
                            {q.gapIdentified}
                          </p>

                          <div className="text-2xs text-muted-foreground flex flex-wrap items-center gap-3">
                            <span>التوصية: <strong className="text-success">{q.improvementRecommendation}</strong></span>
                            <span>•</span>
                            <span>المسؤول: <strong className="text-foreground">{q.actionOwner}</strong></span>
                          </div>
                        </div>

                        <div className="self-end md:self-center text-left">
                          <Badge variant="outline" className="text-2xs font-mono font-bold bg-background">
                            مستهدف: {q.targetDate}
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

            </CardContent>
          </Card>

        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 3: ACTION PLAN ROADMAP */}
        {/* ===================================================================== */}
        <TabsContent value="action-plan" className="mt-6 space-y-6">
          
          <Card className="border-border shadow-xs">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    خطة معالجة الفجوات والتحول المرحلي نحو النضج (Maturity Remediation Plan)
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    الجدول الزمني التنفيذي لرفع نضج وظيفة المراجعة الداخلية من المستوى الراهن (3.8) إلى المستوى المستهدف (4.5)
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                  className="h-8 text-xs font-semibold gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5 text-muted-foreground" />
                  طباعة خطة المعالجة
                </Button>
              </div>
            </CardHeader>

            <CardContent className="p-5 space-y-4">
              
              <div className="space-y-3">
                {questions
                  .filter((q) => q.currentScore < 4)
                  .map((task) => (
                    <div
                      key={task.id}
                      className="p-4 rounded-xl border border-border bg-card shadow-2xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5">
                          <Target className="w-4 h-4 text-primary" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-2xs font-bold">
                              {task.domainTitle}
                            </Badge>
                            <span className="text-2xs font-mono text-muted-foreground">
                              المستوى الحالي: {task.currentScore} ◄ المستهدف: 4.5
                            </span>
                          </div>
                          <h4 className="text-xs md:text-sm font-bold text-foreground">
                            {task.improvementRecommendation}
                          </h4>
                          <p className="text-2xs text-muted-foreground">
                            الفجوة المعالجة: {task.gapIdentified}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 self-end md:self-center text-xs">
                        <div className="text-right">
                          <span className="text-2xs text-muted-foreground block">المسؤول:</span>
                          <span className="font-bold text-foreground">{task.actionOwner}</span>
                        </div>
                        <Badge variant="outline" className="text-xs font-mono font-bold bg-muted/40">
                          {task.targetDate}
                        </Badge>
                      </div>
                    </div>
                  ))}
              </div>

            </CardContent>
          </Card>

        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 4: PERIOD-OVER-PERIOD COMPARISON */}
        {/* ===================================================================== */}
        <TabsContent value="period-comparison" className="mt-6 space-y-6">
          
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="bg-muted/20 border-b border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    مقارنة نتائج التقييم بين الفترات: دورة 2025 مقابل دورة 2026
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    تتبع التطور المؤسسي والارتقاء في مستويات النضج بعد تطبيق المنهجيات المعيارية
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-xs font-bold text-success border-success/30 bg-success/5">
                  معدل التطور العام: +{scoreDiff} نقطة (تحسن بنسبة {Math.round((scoreDiff / overallPrevAverage) * 100)}%)
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-muted/30 border-b border-border text-muted-foreground font-bold">
                    <tr>
                      <th className="p-3.5">مجال التقييم المهني</th>
                      <th className="p-3.5 text-center">دورة 2025 (السابقة)</th>
                      <th className="p-3.5 text-center">دورة 2026 (الحالية)</th>
                      <th className="p-3.5 text-center">مستوى التغير (Δ)</th>
                      <th className="p-3.5 text-center">المستهدف 2027</th>
                      <th className="p-3.5">حالة التقدم المؤسسي</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {domainStats.map((ds) => {
                      const change = Math.round((ds.currentAverage - ds.previousAverage) * 10) / 10;

                      return (
                        <tr key={ds.domainKey} className="hover:bg-muted/20 transition-all">
                          <td className="p-3.5 font-bold text-foreground">{ds.domainTitle}</td>
                          <td className="p-3.5 text-center font-mono text-muted-foreground">
                            {ds.previousAverage} / 5.0
                          </td>
                          <td className="p-3.5 text-center font-mono font-bold text-foreground">
                            {ds.currentAverage} / 5.0
                          </td>
                          <td className="p-3.5 text-center font-mono font-bold text-success">
                            +{change}
                          </td>
                          <td className="p-3.5 text-center font-mono text-primary font-bold">
                            {ds.targetAverage}
                          </td>
                          <td className="p-3.5">
                            <Badge
                              variant="outline"
                              className={`text-2xs font-bold ${
                                ds.currentAverage >= 4
                                  ? "text-success border-success/30 bg-success/10"
                                  : ds.currentAverage >= 3
                                  ? "text-primary border-primary/30 bg-primary/10"
                                  : "text-warning border-warning/30 bg-warning/10"
                              }`}
                            >
                              {ds.currentAverage >= 4 ? "نضج متقدم" : ds.currentAverage >= 3 ? "منظم وموثق" : "قيد التطوير"}
                            </Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 5: EXECUTIVE BOARD PACK REPORT */}
        {/* ===================================================================== */}
        <TabsContent value="executive-pack" className="mt-6 space-y-6">
          
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/20 p-5 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-2xs font-bold text-primary border-primary/30 bg-primary/10">
                    تقرير تنفيذي رسمي (Board & Audit Committee Pack)
                  </Badge>
                  <CardTitle className="text-xl md:text-2xl font-black text-foreground">
                    تقرير تقييم الوضع الراهن ومستوى نضج المراجعة الداخلية لعام 2026
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    مرفوع إلى: مجلس الإدارة ولجنة المراجعة بموجب متطلبات الحوكمة ومعايير IIA لعام 2024
                  </CardDescription>
                </div>

                <Button
                  size="sm"
                  onClick={() => window.print()}
                  className="gap-2 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-2xs"
                >
                  <Printer className="w-4 h-4" />
                  طباعة التقرير التنفيذي الرسمي
                </Button>
              </div>
            </CardHeader>

            <CardContent className="p-6 md:p-8 space-y-6 text-xs md:text-sm leading-relaxed font-sans">
              
              {/* Executive Summary Section */}
              <div className="space-y-3 p-5 rounded-2xl border border-border bg-card/60">
                <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" />
                  ١. الملخص التنفيذي ومستوى النضج الإجمالي:
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  استناداً إلى التقييم الذاتي الشامل المنفذ عبر المجالات الـ 13 الحاكمة لوظيفة المراجعة الداخلية، حققت الإدارة في دورة عام 2026 معدل نضج إجمالي بلغ **({overallAverage} من 5.0)**، محققةً قفزة نوعية مقارنة بخط الأساس لعام 2025 البالغ **({overallPrevAverage} من 5.0)**، مما ينقل الوظيفة رسمياً من مرحلة الممارسات الناشئة غير المكتملة إلى مرحلة **«الممارسات المنظمة والموثقة والمتوافقة مع المعايير الدولية IIA 2024»**.
                </p>
              </div>

              {/* Strategic Achievements Section */}
              <div className="space-y-2">
                <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  ٢. أبرز الإنجازات الرقابية المتحققة خلال دورة التقييم:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">الحوكمة والاستقلالية:</span>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      توثيق التبعية المزدوجة المستقلة بلجنة المراجعة، وعقد جلسات مغلقة منتظمة (In-Camera)، واعتماد ميثاق المراجعة المحدث.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">التحول الرقمي والأدلة:</span>
                    <p className="text-muted-foreground text-2xs leading-relaxed">
                      تفعيل خزينة الأدلة المشفرة ببصمات SHA-256، وتشغيل محرك الذكاء الاصطناعي لكشف الاحتيال وقانون بنفورد.
                    </p>
                  </div>
                </div>
              </div>

              {/* Priority Strategic Gaps Section */}
              <div className="space-y-2">
                <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  ٣. الفجوات الاستراتيجية الحرجة وتوصيات الدعم المطلوبة:
                </h3>
                <ul className="space-y-2 text-xs">
                  <li className="p-3 rounded-xl border border-destructive/30 bg-destructive/5 flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-foreground font-bold">التقييم الخارجي المستقل (EQA):</strong> ضرورة اعتماد مخصص مالي للتعاقد مع بيت خبرة مستقل لإجراء فحص الجودة الخارجي وفق معيار IIA 8.4 قبل نهاية العام.
                    </span>
                  </li>
                  <li className="p-3 rounded-xl border border-warning/30 bg-warning/5 flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-foreground font-bold">الاستعانة المشتركة (Co-sourcing):</strong> تفعيل التعاقد المتخصص لفحص مخاطر الأمن السيبراني المتقدمة والأنظمة السحابية لتعويض النقص في الكادر المتخصص.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Sign-off Box */}
              <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <div>
                  مُعد التقرير: <strong className="text-foreground">أ. عبد الله الشمري (CAE - رئيس المراجعة التنفيذي)</strong>
                </div>
                <div>
                  التاريخ: <span className="font-mono text-foreground">{new Date().toISOString().split("T")[0]}</span>
                </div>
              </div>

            </CardContent>
          </Card>

        </TabsContent>

      </Tabs>

      {/* ========================================================================= */}
      {/* MODAL: EDIT QUESTION DETAILS & GAPS */}
      {/* ========================================================================= */}
      <Dialog open={!!editingQuestion} onOpenChange={(open) => !open && setEditingQuestion(null)}>
        {editingQuestion && (
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-primary" />
                تعديل تقييم: {editingQuestion.domainTitle}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                تحديث الفجوة المرصودة وتوصية التحسين والمسؤول والتاريخ المستهدف
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2 text-xs">
              
              <div className="space-y-1">
                <label className="font-bold text-foreground block">مستوى النضج المقيم (1 إلى 5):</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      onClick={() =>
                        setEditingQuestion({
                          ...editingQuestion,
                          currentScore: num as MaturityLevelNumber,
                        })
                      }
                      className={`flex-1 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                        editingQuestion.currentScore === num
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border bg-card text-muted-foreground"
                      }`}
                    >
                      المستوى {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground block">الفجوة المرصودة (Identified Gap):</label>
                <Textarea
                  value={editingQuestion.gapIdentified}
                  onChange={(e) =>
                    setEditingQuestion({
                      ...editingQuestion,
                      gapIdentified: e.target.value,
                    })
                  }
                  className="text-xs min-h-[60px]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground block">توصية التحسين ورفع النضج:</label>
                <Textarea
                  value={editingQuestion.improvementRecommendation}
                  onChange={(e) =>
                    setEditingQuestion({
                      ...editingQuestion,
                      improvementRecommendation: e.target.value,
                    })
                  }
                  className="text-xs min-h-[60px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-foreground block">المسؤول عن التنفيذ:</label>
                  <Input
                    value={editingQuestion.actionOwner}
                    onChange={(e) =>
                      setEditingQuestion({
                        ...editingQuestion,
                        actionOwner: e.target.value,
                      })
                    }
                    className="text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-foreground block">التاريخ المستهدف للإنجاز:</label>
                  <Input
                    value={editingQuestion.targetDate}
                    onChange={(e) =>
                      setEditingQuestion({
                        ...editingQuestion,
                        targetDate: e.target.value,
                      })
                    }
                    className="text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground block">درجة الأولوية:</label>
                <select
                  value={editingQuestion.priority}
                  onChange={(e) =>
                    setEditingQuestion({
                      ...editingQuestion,
                      priority: e.target.value as MaturityQuestionItem["priority"],
                    })
                  }
                  className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-xs"
                >
                  <option value="Critical">حرج (Critical)</option>
                  <option value="High">عالي (High)</option>
                  <option value="Medium">متوسط (Medium)</option>
                  <option value="Low">منخفض (Low)</option>
                </select>
              </div>

            </div>

            <DialogFooter className="gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditingQuestion(null)}>
                إلغاء
              </Button>
              <Button
                size="sm"
                onClick={handleSaveQuestionEdits}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
              >
                حفظ التعديلات
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

    </div>
  );
}
