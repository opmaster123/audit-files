import React, { useState } from "react";
import {
  Shield,
  Layers,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  TrendingUp,
  FileText,
  Target,
  BarChart3,
  Users,
  Eye,
  Languages,
  SlidersHorizontal,
  Accessibility,
  BookmarkCheck,
  FileCheck2,
  Workflow
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
import { WorkflowStageGuide } from "./WorkflowStageGuide";
import { StageBasedFormWithDraft } from "./StageBasedFormWithDraft";
import { CorporateInteractiveTable } from "./CorporateInteractiveTable";
import { ItemDetailDrawer, ItemDetailData } from "./ItemDetailDrawer";
import { UniversalSearchModal } from "../layout/UniversalSearchModal";

export const CorporateDesignShowcase: React.FC = () => {
  const { language, direction, isRTL, toggleLanguage, setLanguage, t } = useLanguage();

  const [activeTab, setActiveTab] = useState<string>("workflow");
  const [selectedItemForDrawer, setSelectedItemForDrawer] = useState<ItemDetailData | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  
  // High contrast & font scaling state for a11y demo
  const [highContrast, setHighContrast] = useState(false);
  const [fontScale, setFontScale] = useState<"normal" | "large" | "xlarge">("normal");

  const handleOpenDetail = (item: ItemDetailData) => {
    setSelectedItemForDrawer(item);
    setIsDrawerOpen(true);
  };

  return (
    <div
      className={`space-y-6 ${highContrast ? "contrast-125" : ""} ${
        fontScale === "large" ? "text-base" : fontScale === "xlarge" ? "text-lg" : ""
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Institutional Top Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-card border border-border shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="border-primary/40 text-primary font-bold text-xs bg-primary/5">
              {isRTL ? "معايير تجربة وواجهة المستخدم المؤسسية" : "Corporate UX/UI Standards"}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {isRTL ? "الهوية البصرية والحوكمة" : "Governance Visual Identity"}
            </Badge>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <span>{isRTL ? "منظومة تجربة المستخدم الموحدة للرقابة والمراجعة" : "Unified Enterprise Audit UX/UI Architecture"}</span>
          </h2>
          <p className="text-xs text-muted-foreground">
            {isRTL
              ? "دعم ثنائي اللغة (عربي/إنجليزي)، تتبع مراحل العمل، حفظ المسودات، بحث شامل، جداول تفاعلية، وصفحات تفاصيل موحدة."
              : "Bilingual support (AR/EN), workflow guidance, auto-saving drafts, universal search, interactive tables & detail views."}
          </p>
        </div>

        {/* Quick Toolbar (Language, Search, Accessibility) */}
        <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
          {/* Universal Search Trigger */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSearchModalOpen(true)}
            className="text-xs gap-1.5 h-9 border-border bg-secondary hover:bg-muted text-foreground"
          >
            <Search className="h-4 w-4 text-primary" />
            <span>{isRTL ? "البحث الشامل (Ctrl+K)" : "Universal Search (Ctrl+K)"}</span>
          </Button>

          {/* Bilingual Switcher */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="text-xs font-bold gap-1.5 h-9 border-primary/30 text-primary hover:bg-primary/10 shadow-xs"
            title="تبديل اللغة / Switch Language"
          >
            <Languages className="h-4 w-4" />
            <span>{language === "ar" ? "English (LTR)" : "العربية (RTL)"}</span>
          </Button>

          {/* Accessibility Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setHighContrast(!highContrast)}
            className={`text-xs gap-1 h-9 ${highContrast ? "bg-muted text-foreground font-bold" : "text-muted-foreground"}`}
            title="تباين عالي (High Contrast)"
          >
            <Accessibility className="h-4 w-4" />
            <span className="hidden sm:inline">{isRTL ? "التباين" : "Contrast"}</span>
          </Button>
        </div>
      </div>

      {/* Primary Navigation Tabs for UX Components */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="bg-secondary flex-wrap h-auto p-1 gap-1">
          <TabsTrigger
            value="workflow"
            className="font-bold flex items-center gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
          >
            <Workflow className="h-4 w-4" />
            <span>{isRTL ? "تتبع المراحل والخطوة التالية (RACI)" : "Workflow & Next Step"}</span>
          </TabsTrigger>

          <TabsTrigger
            value="tables"
            className="font-bold flex items-center gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
          >
            <Layers className="h-4 w-4" />
            <span>{isRTL ? "الجداول التفاعلية والفلاتر المتقدمة" : "Interactive Tables & Filters"}</span>
          </TabsTrigger>

          <TabsTrigger
            value="forms"
            className="font-bold flex items-center gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
          >
            <FileText className="h-4 w-4" />
            <span>{isRTL ? "النماذج المرحلية وحفظ المسودات" : "Phased Forms & Drafts"}</span>
          </TabsTrigger>

          <TabsTrigger
            value="executive_cards"
            className="font-bold flex items-center gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
          >
            <BarChart3 className="h-4 w-4" />
            <span>{isRTL ? "المؤشرات التنفيذية غير المزدحمة" : "Executive Cards & Indicators"}</span>
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: WORKFLOW STAGE & NEXT STEP GUIDE */}
        <TabsContent value="workflow" className="space-y-4">
          <WorkflowStageGuide
            onTakeAction={() => setActiveTab("forms")}
            actionButtonLabelAr="استكمال متطلبات المرحلة الآن"
            actionButtonLabelEn="Complete Stage Requirements"
          />

          {/* Institutional Design Guidelines Card */}
          <Card className="border-border bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold text-foreground flex items-center gap-2">
                <BookmarkCheck className="h-4 w-4 text-primary" />
                <span>{isRTL ? "مبادئ وضوح التنقل المؤسسي (Navigation Clarity)" : "Navigation Clarity Principles"}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-2 leading-relaxed">
              <p>
                {isRTL
                  ? "• تتيح شاشة التوجيه للمراجع والمسؤول التنفيذي معرفة: (1) المرحلة الحالية وسياقها في دورة التدقيق، (2) الخطوة التالية الموصى بها ذات الأولوية، (3) قائمة المتطلبات غير المكتملة المعلقة، (4) الشخص المسؤول والجهة المنفذة وفق مصفوفة RACI."
                  : "• The guidance bar allows auditors and executives to instantly know: (1) Current audit phase, (2) Recommended next step, (3) Incomplete pending checklist, and (4) Assigned responsible owner under RACI."}
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: INTERACTIVE TABLES & ADVANCED FILTERS */}
        <TabsContent value="tables" className="space-y-4">
          <CorporateInteractiveTable onSelectItem={handleOpenDetail} />
        </TabsContent>

        {/* TAB 3: PHASED FORMS & AUTO-DRAFTS */}
        <TabsContent value="forms" className="space-y-4">
          <StageBasedFormWithDraft />
        </TabsContent>

        {/* TAB 4: EXECUTIVE CARDS & CLEAN CHARTS */}
        <TabsContent value="executive_cards" className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <Card className="border-border bg-card">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center justify-between text-muted-foreground text-xs">
                  <span>{isRTL ? "إنجاز الخطة السنوية" : "Annual Plan Progress"}</span>
                  <Target className="h-4 w-4 text-primary" />
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-foreground">78%</span>
                  <Badge variant="outline" className="text-[10px] border-success/30 text-success">
                    {isRTL ? "ضمن الجدول" : "On Track"}
                  </Badge>
                </div>
                <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{ width: "78%" }} />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center justify-between text-muted-foreground text-xs">
                  <span>{isRTL ? "المخاطر ذات الأولوية الحرجة" : "Critical Priority Risks"}</span>
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-destructive">6</span>
                  <Badge variant="outline" className="text-[10px] border-destructive/30 text-destructive">
                    {isRTL ? "تتطلب تغطية فورية" : "Urgent Coverage"}
                  </Badge>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {isRTL ? "تم تضمين 5 في خطة المراجعة الجارية" : "5 included in active engagements"}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center justify-between text-muted-foreground text-xs">
                  <span>{isRTL ? "التوصيات المغلقة (SLA)" : "Closed Recommendations"}</span>
                  <CheckCircle2 className="h-4 w-4 text-success" />
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-success">92%</span>
                  <span className="text-[10px] text-muted-foreground">46 / 50</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                  <div className="bg-success h-full rounded-full" style={{ width: "92%" }} />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center justify-between text-muted-foreground text-xs">
                  <span>{isRTL ? "كفاية الموارد والساعات" : "Resource Adequacy"}</span>
                  <Clock className="h-4 w-4 text-info" />
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-foreground">3,240</span>
                  <span className="text-[10px] text-muted-foreground">{isRTL ? "ساعة منفذة" : "Hours Executed"}</span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {isRTL ? "من أصل 4,000 ساعة مخططة" : "Out of 4,000 budgeted hours"}
                </p>
              </CardContent>
            </Card>

          </div>
        </TabsContent>
      </Tabs>

      {/* Universal Detail Drawer */}
      <ItemDetailDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        item={selectedItemForDrawer}
      />

      {/* Universal Search Modal */}
      <UniversalSearchModal
        open={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectItem={(item) => {
          handleOpenDetail({
            id: item.id,
            type: item.type === "page" || item.type === "document" ? "task" : item.type,
            code: item.code,
            title: item.title,
            description: item.subtitle,
            status: item.status || "قيد المتابعة",
            department: item.department,
            owner: item.owner,
          });
        }}
      />
    </div>
  );
};

export default CorporateDesignShowcase;
