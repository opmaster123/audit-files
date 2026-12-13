import React, { useState } from "react";
import {
  Building2,
  Plus,
  Search,
  Filter,
  Calendar,
  Clock,
  ArrowUpDown,
  CheckCircle2,
  AlertTriangle,
  Download,
  Users,
  Target
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AuditUniverseEntity } from "./smart-audit-types";

interface SmartAuditUniverseAndPlanProps {
  universe: AuditUniverseEntity[];
  onAddEntity: (newEntity: AuditUniverseEntity) => void;
  onSelectEntity?: (entityId: string) => void;
}

export default function SmartAuditUniverseAndPlan({
  universe,
  onAddEntity,
  onSelectEntity,
}: SmartAuditUniverseAndPlanProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [quarterFilter, setQuarterFilter] = useState<string>("ALL");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Entity Form State
  const [newName, setNewName] = useState("");
  const [newUnit, setNewUnit] = useState("");
  const [newCategory, setNewCategory] = useState<AuditUniverseEntity["category"]>("Operational");
  const [newInherentRisk, setNewInherentRisk] = useState<AuditUniverseEntity["inherentRisk"]>("High");
  const [newControlEffect, setNewControlEffect] = useState<AuditUniverseEntity["controlEffectiveness"]>("Partially Effective");
  const [newHours, setNewHours] = useState(160);
  const [newObjective, setNewObjective] = useState("");
  const [newLead, setNewLead] = useState("أ. عبد الله الشمري");
  const [newPlanQuarter, setNewPlanQuarter] = useState<AuditUniverseEntity["statusInPlan"]>("Planned Q2");

  // Filtering Logic
  const filteredEntities = universe.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.businessUnit.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.assignedLead.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === "ALL" || item.category === categoryFilter;
    const matchesQuarter = quarterFilter === "ALL" || item.statusInPlan === quarterFilter;

    return matchesSearch && matchesCategory && matchesQuarter;
  });

  // Budget Calculations
  const totalAllocatedHours = universe.reduce((sum, item) => sum + item.allocatedHours, 0);
  const totalCapacityHours = 1400; // Total team available hours
  const utilizationPercentage = Math.round((totalAllocatedHours / totalCapacityHours) * 100);

  const handleCreateEntity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newUnit.trim()) return;

    const residual: AuditUniverseEntity["residualRisk"] =
      newInherentRisk === "Critical" && newControlEffect !== "Effective"
        ? "High"
        : newInherentRisk === "High" && newControlEffect === "Ineffective"
        ? "High"
        : newInherentRisk === "Low" || newControlEffect === "Effective"
        ? "Low"
        : "Medium";

    const score =
      residual === "High" ? 18 : residual === "Medium" ? 12 : 6;

    const newEntity: AuditUniverseEntity = {
      id: `univ-${Date.now()}`,
      code: `AUD-ENT-00${universe.length + 1}`,
      name: newName,
      businessUnit: newUnit,
      category: newCategory,
      categoryAr:
        newCategory === "Strategic"
          ? "استراتيجي"
          : newCategory === "Financial"
          ? "مالي ومحاسبي"
          : newCategory === "IT & Cyber"
          ? "تقني وسيبراني"
          : newCategory === "Compliance"
          ? "حوكمة والتزام"
          : "تشغيلي وسلاسل إمداد",
      inherentRisk: newInherentRisk,
      controlEffectiveness: newControlEffect,
      residualRisk: residual,
      score,
      lastAuditedDate: new Date().toISOString().split("T")[0],
      auditCycleYears: residual === "High" ? 1 : residual === "Medium" ? 2 : 3,
      allocatedHours: Number(newHours) || 120,
      assignedLead: newLead,
      strategicObjective: newObjective || "حماية العمليات التشغيلية وضمان كفاءة الضوابط الرقابية",
      keyControlsCount: 12,
      openFindingsCount: 0,
      statusInPlan: newPlanQuarter,
    };

    onAddEntity(newEntity);
    setIsAddModalOpen(false);

    // Reset Form
    setNewName("");
    setNewUnit("");
    setNewObjective("");
  };

  const handleExportCSV = () => {
    const headers = "Code,Name,BusinessUnit,InherentRisk,ResidualRisk,Score,Hours,Lead,PlanStatus\n";
    const rows = universe
      .map(
        (u) =>
          `"${u.code}","${u.name}","${u.businessUnit}","${u.inherentRisk}","${u.residualRisk}",${u.score},${u.allocatedHours},"${u.assignedLead}","${u.statusInPlan}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `audit_universe_plan_${new Date().getFullYear()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. PLAN HEADER & RESOURCE CAPACITY BANNER */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl border border-border bg-card">
        <div className="space-y-1.5 max-w-2xl">
          <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5">
            التخطيط المبني على المخاطر (Risk-Based Annual Plan)
          </Badge>
          <h2 className="text-xl md:text-2xl font-black text-foreground">
            كون المراجعة الشامل والخطة السنوية المعتمدة لعام 2026
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            حصر كامل لكافة الأنشطة والعمليات القابلة للمراجعة، وتحديد دورية الفحص استناداً لدرجة الخطر المتبقي وتوزيع الساعات التدقيقية المتاحة.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="gap-2 text-xs font-semibold"
          >
            <Download className="w-4 h-4 text-muted-foreground" />
            تصدير CSV
          </Button>

          <Button
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            className="gap-2 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4" />
            إضافة وحدة تدقيقية جديدة
          </Button>
        </div>
      </div>

      {/* Resource Allocation Mini-Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="p-4 rounded-xl border border-border bg-card space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>ميزانية الساعات المخصصة</span>
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-foreground">{totalAllocatedHours}</span>
            <span className="text-xs font-medium text-muted-foreground">من أصل {totalCapacityHours} ساعة</span>
          </div>
          <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: `${utilizationPercentage}%` }} />
          </div>
          <span className="text-xs text-muted-foreground">نسبة استغلال الفريق: {utilizationPercentage}%</span>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>إجمالي وحدات الكون</span>
            <Building2 className="w-4 h-4 text-info" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-foreground">{universe.length}</span>
            <span className="text-xs font-medium text-muted-foreground">كيان قابل للتدقيق</span>
          </div>
          <p className="text-xs text-muted-foreground">
            تغطي {universe.filter((u) => u.residualRisk === "High").length} وحدات عالية الخطر تتطلب تدقيقاً سنوياً
          </p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>كفاءة الفريق الميداني</span>
            <Users className="w-4 h-4 text-success" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-foreground">6 مدققين</span>
            <span className="text-xs font-medium text-muted-foreground">بمعدل 233 ساعة / مراجع</span>
          </div>
          <p className="text-xs text-muted-foreground">
            معتمدة بالكامل وفق ميثاق لجنة المراجعة السنوي لعام 2026
          </p>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. SEARCH & FILTER TOOLBAR */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث بالاسم، الكود، الوحدة، المراجع..."
            className="pr-9 text-xs h-9 bg-background"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Category Filter */}
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="text-xs h-9 w-[150px] bg-background">
              <SelectValue placeholder="التصنيف" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">كافة التصنيفات</SelectItem>
              <SelectItem value="Operational">تشغيلي</SelectItem>
              <SelectItem value="Financial">مالي</SelectItem>
              <SelectItem value="IT & Cyber">تقني وسيبراني</SelectItem>
              <SelectItem value="Compliance">حوكمة والتزام</SelectItem>
            </SelectContent>
          </Select>

          {/* Quarter Filter */}
          <Select value={quarterFilter} onValueChange={setQuarterFilter}>
            <SelectTrigger className="text-xs h-9 w-[150px] bg-background">
              <SelectValue placeholder="الجدول الزمني" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">كافة الفترات</SelectItem>
              <SelectItem value="Planned Q1">الربع الأول Q1</SelectItem>
              <SelectItem value="Planned Q2">الربع الثاني Q2</SelectItem>
              <SelectItem value="Planned Q3">الربع الثالث Q3</SelectItem>
              <SelectItem value="Planned Q4">الربع الرابع Q4</SelectItem>
              <SelectItem value="Continuous">مراجعة مستمرة</SelectItem>
            </SelectContent>
          </Select>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. AUDIT UNIVERSE TABLE */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-muted/40 border-b border-border text-muted-foreground font-bold">
              <tr>
                <th className="p-3.5">الكود والاسم</th>
                <th className="p-3.5">قطاع العمل</th>
                <th className="p-3.5">الخطر المتأصل</th>
                <th className="p-3.5">فاعلية الضوابط</th>
                <th className="p-3.5">الخطر المتبقي</th>
                <th className="p-3.5">الساعات</th>
                <th className="p-3.5">رئيس المهمة</th>
                <th className="p-3.5">حالة الخطة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredEntities.map((ent) => (
                <tr
                  key={ent.id}
                  onClick={() => onSelectEntity?.(ent.id)}
                  className="hover:bg-muted/30 transition-colors cursor-pointer group"
                >
                  {/* Name and Code */}
                  <td className="p-3.5">
                    <div className="space-y-0.5">
                      <span className="font-mono text-xs text-muted-foreground block">{ent.code}</span>
                      <span className="font-bold text-foreground group-hover:text-primary transition-colors text-xs md:text-sm">
                        {ent.name}
                      </span>
                    </div>
                  </td>

                  {/* Business Unit */}
                  <td className="p-3.5 text-muted-foreground">
                    <div>{ent.businessUnit}</div>
                    <Badge variant="outline" className="text-2xs mt-1">
                      {ent.categoryAr}
                    </Badge>
                  </td>

                  {/* Inherent Risk */}
                  <td className="p-3.5">
                    <Badge
                      variant="outline"
                      className={`text-xs font-bold ${
                        ent.inherentRisk === "Critical"
                          ? "border-destructive text-destructive bg-destructive/10"
                          : ent.inherentRisk === "High"
                          ? "border-destructive/60 text-destructive bg-destructive/5"
                          : "border-warning/60 text-warning bg-warning/5"
                      }`}
                    >
                      {ent.inherentRisk === "Critical" ? "حرج" : ent.inherentRisk === "High" ? "عالي" : "متوسط"}
                    </Badge>
                  </td>

                  {/* Control Effectiveness */}
                  <td className="p-3.5">
                    <span
                      className={`text-xs font-medium ${
                        ent.controlEffectiveness === "Effective"
                          ? "text-success font-semibold"
                          : ent.controlEffectiveness === "Partially Effective"
                          ? "text-warning font-semibold"
                          : "text-destructive font-semibold"
                      }`}
                    >
                      {ent.controlEffectiveness === "Effective"
                        ? "فعال (محكم)"
                        : ent.controlEffectiveness === "Partially Effective"
                        ? "فعال جزئياً"
                        : "غير فعال (ضعيف)"}
                    </span>
                  </td>

                  {/* Residual Risk */}
                  <td className="p-3.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          ent.residualRisk === "High"
                            ? "bg-destructive"
                            : ent.residualRisk === "Medium"
                            ? "bg-warning"
                            : "bg-success"
                        }`}
                      />
                      <span className="font-bold text-foreground">
                        {ent.residualRisk === "High" ? "عالي" : ent.residualRisk === "Medium" ? "متوسط" : "منخفض"}
                      </span>
                      <span className="text-muted-foreground font-mono text-2xs">({ent.score})</span>
                    </div>
                  </td>

                  {/* Allocated Hours */}
                  <td className="p-3.5 font-bold font-mono text-primary">
                    {ent.allocatedHours}h
                  </td>

                  {/* Lead Auditor */}
                  <td className="p-3.5 text-muted-foreground">
                    {ent.assignedLead}
                  </td>

                  {/* Status in Plan */}
                  <td className="p-3.5">
                    <Badge variant="secondary" className="text-xs font-semibold">
                      {ent.statusInPlan}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ========================================================================= */}
      {/* 4. MODAL: ADD AUDITABLE ENTITY */}
      {/* ========================================================================= */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-xl dir-rtl text-right">
          <form onSubmit={handleCreateEntity}>
            <DialogHeader className="border-b border-border pb-3 text-right">
              <DialogTitle className="text-lg font-bold text-foreground">
                إضافة وحدة تدقيقية جديدة إلى كون المراجعة
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                إدراج نشاط أو قطاع ضمن نطاق المراجعة الداخلية مع تقييم المخاطر المتأصلة والضوابط
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 text-xs">
              
              <div className="space-y-1.5">
                <Label htmlFor="entName" className="text-xs font-bold text-foreground">
                  اسم النشاط / العملية القابلة للمراجعة:
                </Label>
                <Input
                  id="entName"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="مثال: إدارة العقود والاستشارات القانونية"
                  required
                  className="text-xs h-9 bg-background"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="entUnit" className="text-xs font-bold text-foreground">
                    الإدارة المعنية / قطاع العمل:
                  </Label>
                  <Input
                    id="entUnit"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    placeholder="مثال: قطاع الشؤون القانونية"
                    required
                    className="text-xs h-9 bg-background"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">التصنيف الموضوعي:</Label>
                  <Select value={newCategory} onValueChange={(val: any) => setNewCategory(val)}>
                    <SelectTrigger className="text-xs h-9 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Operational">تشغيلي</SelectItem>
                      <SelectItem value="Financial">مالي</SelectItem>
                      <SelectItem value="IT & Cyber">تقني وسيبراني</SelectItem>
                      <SelectItem value="Compliance">حوكمة والتزام</SelectItem>
                      <SelectItem value="Strategic">استراتيجي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">الخطر المتأصل (Inherent Risk):</Label>
                  <Select value={newInherentRisk} onValueChange={(val: any) => setNewInherentRisk(val)}>
                    <SelectTrigger className="text-xs h-9 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Critical">حرج (Critical)</SelectItem>
                      <SelectItem value="High">عالي (High)</SelectItem>
                      <SelectItem value="Medium">متوسط (Medium)</SelectItem>
                      <SelectItem value="Low">منخفض (Low)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">فاعلية الضوابط الرقابية الحالية:</Label>
                  <Select value={newControlEffect} onValueChange={(val: any) => setNewControlEffect(val)}>
                    <SelectTrigger className="text-xs h-9 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Effective">فعال (ضوابط محكمة)</SelectItem>
                      <SelectItem value="Partially Effective">فعال جزئياً</SelectItem>
                      <SelectItem value="Ineffective">غير فعال (فجوات حرجة)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="entHours" className="text-xs font-bold text-foreground">الساعات المخصصة:</Label>
                  <Input
                    id="entHours"
                    type="number"
                    value={newHours}
                    onChange={(e) => setNewHours(Number(e.target.value))}
                    min={40}
                    max={400}
                    className="text-xs h-9 bg-background"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">المراجع المسؤول:</Label>
                  <Input
                    value={newLead}
                    onChange={(e) => setNewLead(e.target.value)}
                    className="text-xs h-9 bg-background"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">الربع المجدول:</Label>
                  <Select value={newPlanQuarter} onValueChange={(val: any) => setNewPlanQuarter(val)}>
                    <SelectTrigger className="text-xs h-9 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Planned Q1">Planned Q1</SelectItem>
                      <SelectItem value="Planned Q2">Planned Q2</SelectItem>
                      <SelectItem value="Planned Q3">Planned Q3</SelectItem>
                      <SelectItem value="Planned Q4">Planned Q4</SelectItem>
                      <SelectItem value="Continuous">مراجعة مستمرة</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="entObj" className="text-xs font-bold text-foreground">الغاية والهدف الاستراتيجي للنشاط:</Label>
                <Input
                  id="entObj"
                  value={newObjective}
                  onChange={(e) => setNewObjective(e.target.value)}
                  placeholder="ماذا تهدف العملية لتحقيقه وما هي معايير نجاحها؟"
                  className="text-xs h-9 bg-background"
                />
              </div>

            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsAddModalOpen(false)}>
                إلغاء
              </Button>
              <Button type="submit" size="sm" className="bg-primary text-primary-foreground font-bold">
                حفظ وإدراج بالخطة
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
