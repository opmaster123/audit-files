import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search,
  Building2,
  Workflow,
  CheckCircle2,
  ShoppingCart,
  DollarSign,
  Users,
  Warehouse,
  Boxes,
  FileCheck,
  TrendingUp,
  Briefcase,
  ShieldCheck,
  Cpu,
  Lock,
  HeartHandshake,
  Activity,
  Layers,
  Leaf,
  Scale
} from "lucide-react";
import { ENTERPRISE_DEPARTMENTS_DATA, DepartmentAuditProfile } from "@/data/internalAuditMasteryData";
import { DEPARTMENT_OPERATIONAL_CYCLES } from "@/data/departmentOperationalCycles";
import { cn } from "@/lib/utils";

interface DepartmentSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDeptId: string;
  onSelectDepartment: (deptId: string) => void;
}

// Icon mapper for all 16 departments
const getDepartmentIcon = (deptId: string) => {
  switch (deptId) {
    case "procurement": return ShoppingCart;
    case "finance": return DollarSign;
    case "hr": return Users;
    case "warehouse": return Warehouse;
    case "capital_projects": return Boxes;
    case "legal": return FileCheck;
    case "investor_relations": return TrendingUp;
    case "internal_audit": return Briefcase;
    case "grc": return ShieldCheck;
    case "it_cyber": return Lock;
    case "digital_transformation": return Cpu;
    case "customer_service": return HeartHandshake;
    case "qhse": return Activity;
    case "sales_marketing": return Layers;
    case "rd_innovation": return Cpu;
    case "esg": return Leaf;
    default: return Building2;
  }
};

// Educational 3-Tier Classification
export interface LearningTier {
  id: "foundation" | "financial_logistics" | "governance_advanced";
  title: string;
  subtitle: string;
  badge: string;
  colorClass: string;
  deptIds: string[];
}

const LEARNING_TIERS: LearningTier[] = [
  {
    id: "foundation",
    title: "المستوى الأول: الثالوث التشغيلي الذهبي (Core Foundations)",
    subtitle: "الدورات الثلاث الأساسية الأكثر أهمية التي يبدأ بها أي مراجع داخلي (تمثل 80% من التدفقات النقدية)",
    badge: "نقطة انطلاق المتدرب الموصى بها ★",
    colorClass: "border-primary/40 bg-primary/5 text-primary",
    deptIds: ["procurement", "sales_marketing", "hr"]
  },
  {
    id: "financial_logistics",
    title: "المستوى الثاني: الإدارات المالية وسلاسل الإمداد والأصول (Financial & Supply Chain)",
    subtitle: "إدارات حركة الخزينة والمخزون والأصول الثابتة والمشاريع الرأسمالية وعلاقات المستثمرين",
    badge: "المستوى المتوسط - رقابة الأصول",
    colorClass: "border-info/40 bg-info/5 text-info",
    deptIds: ["finance", "warehouse", "capital_projects", "investor_relations"]
  },
  {
    id: "governance_advanced",
    title: "المستوى الثالث: الرقابة والتقنية والإدارات التخصصية (Governance, IT & Advanced)",
    subtitle: "إدارات الأمن السيبراني والذكاء الاصطناعي والحوكمة والامتثال والسلامة والاستدامة والشؤون القانونية",
    badge: "المستوى المتقدم - المخاطر النوعية",
    colorClass: "border-warning/40 bg-warning/5 text-warning",
    deptIds: [
      "it_cyber",
      "grc",
      "digital_transformation",
      "qhse",
      "legal",
      "customer_service",
      "rd_innovation",
      "esg",
      "internal_audit"
    ]
  }
];

export default function DepartmentSelectorModal({
  isOpen,
  onClose,
  selectedDeptId,
  onSelectDepartment
}: DepartmentSelectorModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTierFilter, setActiveTierFilter] = useState<string>("all");

  const filteredTiers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return LEARNING_TIERS.map(tier => {
      let depts = ENTERPRISE_DEPARTMENTS_DATA.filter(d => tier.deptIds.includes(d.id));

      if (q) {
        depts = depts.filter(d =>
          d.name.toLowerCase().includes(q) ||
          d.englishName.toLowerCase().includes(q) ||
          d.scopeSummary.toLowerCase().includes(q) ||
          d.id.toLowerCase().includes(q)
        );
      }

      return {
        ...tier,
        departments: depts
      };
    }).filter(tier => {
      if (activeTierFilter !== "all" && tier.id !== activeTierFilter) {
        return false;
      }
      return tier.departments.length > 0;
    });
  }, [searchQuery, activeTierFilter]);

  const handleSelect = (deptId: string) => {
    onSelectDepartment(deptId);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[88vh] overflow-y-auto p-5 sm:p-6 rounded-2xl bg-card border-border">
        <DialogHeader className="space-y-2 text-right">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold gap-1">
              <Building2 className="w-3.5 h-3.5" />
              16 إدارة تنفيذية مصنفة
            </Badge>
            <span className="text-xs text-muted-foreground font-mono">
              منتقي مسار المراجعة الذكي
            </span>
          </div>

          <DialogTitle className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary shrink-0" />
            <span>اختر الإدارة المطلوب مراجعتها (مصنفة حسب مسار التعلم)</span>
          </DialogTitle>

          <DialogDescription className="text-xs text-muted-foreground leading-relaxed">
            تم تنظيم الإدارات الـ 16 وفق 3 مستويات تعليمية متدرجة تتيح للمتدرب البدء بالدورات الأساسية الأكثر حساسية وتدفقاً نقدياً، ثم الانتقال للأصول والرقابة المتقدمة.
          </DialogDescription>
        </DialogHeader>

        {/* Search & Tier Filter Controls */}
        <div className="space-y-3 pt-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالاسم العربي أو الإنجليزي أو كود الدورة (مثل: P2P, O2C, مشتريات)..."
              className="pr-9 text-xs h-9 bg-secondary/50 rounded-xl border-border"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-muted-foreground ml-1">تصفية المستويات:</span>
            <Button
              type="button"
              variant={activeTierFilter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTierFilter("all")}
              className="h-7 text-xs rounded-lg cursor-pointer"
            >
              جميع المستويات (16)
            </Button>
            <Button
              type="button"
              variant={activeTierFilter === "foundation" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTierFilter("foundation")}
              className="h-7 text-xs rounded-lg cursor-pointer gap-1"
            >
              <span>المستوى 1: الأساسي (3)</span>
            </Button>
            <Button
              type="button"
              variant={activeTierFilter === "financial_logistics" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTierFilter("financial_logistics")}
              className="h-7 text-xs rounded-lg cursor-pointer"
            >
              المستوى 2: المالي واللوجستي (4)
            </Button>
            <Button
              type="button"
              variant={activeTierFilter === "governance_advanced" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTierFilter("governance_advanced")}
              className="h-7 text-xs rounded-lg cursor-pointer"
            >
              المستوى 3: الرقابي والتقني (9)
            </Button>
          </div>
        </div>

        {/* Tiers List */}
        <div className="space-y-5 pt-3">
          {filteredTiers.length === 0 ? (
            <div className="py-10 text-center text-muted-foreground bg-secondary/20 rounded-xl border border-dashed border-border space-y-2">
              <Search className="w-8 h-8 mx-auto opacity-50" />
              <p className="text-xs font-bold">لا توجد إدارات تطابق بحثك "{searchQuery}"</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => { setSearchQuery(""); setActiveTierFilter("all"); }}
                className="text-xs"
              >
                إلغاء البحث
              </Button>
            </div>
          ) : (
            filteredTiers.map(tier => (
              <div key={tier.id} className="space-y-2.5">
                <div className="flex items-center justify-between pb-1 border-b border-border">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-foreground">
                        {tier.title}
                      </h4>
                      <Badge variant="outline" className={cn("text-[10px] font-bold px-2 py-0.5", tier.colorClass)}>
                        {tier.badge}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      {tier.subtitle}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                    {tier.departments.length} إدارات
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {tier.departments.map((dept: DepartmentAuditProfile) => {
                    const Icon = getDepartmentIcon(dept.id);
                    const isSelected = dept.id === selectedDeptId;
                    const cycle = DEPARTMENT_OPERATIONAL_CYCLES[dept.id] || DEPARTMENT_OPERATIONAL_CYCLES["procurement"];

                    return (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => handleSelect(dept.id)}
                        className={cn(
                          "p-3 rounded-xl border text-right transition-all cursor-pointer flex flex-col justify-between space-y-2 relative group",
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/30"
                            : "bg-secondary/40 border-border hover:border-primary/40 hover:bg-secondary/80 text-foreground"
                        )}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <div className={cn(
                              "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                              isSelected ? "bg-primary-foreground/20 text-primary-foreground" : "bg-primary/10 text-primary"
                            )}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex items-center gap-1">
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-[9px] font-mono",
                                  isSelected ? "border-primary-foreground/30 text-primary-foreground" : "border-border text-muted-foreground"
                                )}
                              >
                                {cycle.cycleCode}
                              </Badge>
                              {isSelected && (
                                <CheckCircle2 className="w-4 h-4 text-primary-foreground shrink-0" />
                              )}
                            </div>
                          </div>

                          <div>
                            <h5 className="text-xs font-bold leading-tight">
                              {dept.name}
                            </h5>
                            <span className={cn(
                              "text-[10px] block font-mono mt-0.5",
                              isSelected ? "text-primary-foreground/80" : "text-muted-foreground"
                            )}>
                              {dept.englishName}
                            </span>
                          </div>

                          <p className={cn(
                            "text-[10px] line-clamp-2 leading-relaxed",
                            isSelected ? "text-primary-foreground/90" : "text-muted-foreground"
                          )}>
                            {dept.scopeSummary}
                          </p>
                        </div>

                        <div className={cn(
                          "pt-1.5 border-t text-[10px] flex items-center justify-between font-medium",
                          isSelected ? "border-primary-foreground/20 text-primary-foreground/80" : "border-border/60 text-muted-foreground"
                        )}>
                          <span className="flex items-center gap-1">
                            <Workflow className="w-3 h-3" />
                            <span>{cycle.steps.length} خطوات للدورة</span>
                          </span>
                          <span>{dept.topFraudSchemes.length} قضايا احتيال</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5 text-primary" />
            <span>يتم تحميل الدورة التشغيلية ومصفوفة الصلاحيات SOD ومكافحة الاحتيال فور الاختيار.</span>
          </span>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-7 text-xs">
            إغلاق
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
