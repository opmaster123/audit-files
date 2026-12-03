import React, { useState, useMemo, useEffect } from "react";
import {
  Gauge,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Copy,
  Layers,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ENTERPRISE_DEPARTMENTS_DATA } from "@/data/internalAuditMasteryData";

interface MaturityPillar {
  id: string;
  name: string;
  weight: number;
  description: string;
  levels: {
    level: number;
    title: string;
    description: string;
  }[];
}

const PILLARS: MaturityPillar[] = [
  {
    id: "policies",
    name: "1. السياسات وإجراءات التشغيل القياسية (SOPs)",
    weight: 20,
    description: "مدى اكتمال وتحديث وتوثيق لوائح العمل والسياسات الإجرائية المعتمدة للإدارة",
    levels: [
      { level: 1, title: "بدائي (Initial)", description: "لا توجد سياسات مكتوبة؛ العمل يعتمد على الاجتهاد الفردي الشفهي." },
      { level: 2, title: "مكرر (Repeatable)", description: "توجد بعض الإجراءات غير الموحدة وغير المعتمدة رسمياً من مجلس الإدارة." },
      { level: 3, title: "محدد وموثق (Defined)", description: "سياسات شاملة معتمدة رسمياً ومحدثة خلال آخر سنتين ومتاحة للموظفين." },
      { level: 4, title: "مدار كمياً (Managed)", description: "مراجعة سنوية للسياسات وقياس نسبة امتثال الموظفين للإجراءات المكتوبة." },
      { level: 5, title: "محسن ومبتكر (Optimized)", description: "سياسات ذكية رقمية وتحديث مستمر بناءً على أفضل الممارسات المقارنة دولياً." }
    ]
  },
  {
    id: "sod",
    name: "2. مصفوفة الصلاحيات وفصل المهام (DOA & SOD)",
    weight: 25,
    description: "وضوح حدود الإنفاق وحظر الجمع بين الصلاحيات المتعارضة لمنع تضارب المصالح",
    levels: [
      { level: 1, title: "بدائي (Initial)", description: "شخص واحد ينفذ ويعتمد ويسجل العمليات دون أي فصل للمهام." },
      { level: 2, title: "مكرر (Repeatable)", description: "فصل جزئي للمهام مع وجود استثناءات متكررة وتفويضات غير مقيدة." },
      { level: 3, title: "محدد وموثق (Defined)", description: "مصفوفة صلاحيات (DOA) معتمدة والتزام كامل بقواعد فصل المهام الأساسية." },
      { level: 4, title: "مدار كمياً (Managed)", description: "حوكمة آلية للصلاحيات في ERP ومراجعة فصيلة لكافة المستخدمين والحسابات." },
      { level: 5, title: "محسن ومبتكر (Optimized)", description: "صلاحيات مؤقتة ذكية (Just-in-Time Access) ورصد لحظي لتضارب المصالح." }
    ]
  },
  {
    id: "automation",
    name: "3. أتمتة الضوابط ونظام ERP (Controls Automation)",
    weight: 25,
    description: "نسبة الضوابط الآلية المدمجة في الأنظمة مقابل الضوابط اليدوية المعرضة للخطأ",
    levels: [
      { level: 1, title: "بدائي (Initial)", description: "الاعتماد الكامل على المعاملات الورقية وجداول الإكسل اليدوية." },
      { level: 2, title: "مكرر (Repeatable)", description: "استخدام نظام محاسبي بسيط مع استمرار إدخال وتجاوز المعاملات يدوياً." },
      { level: 3, title: "محدد وموثق (Defined)", description: "نظام ERP متكامل يطبق المطابقة الثلاثية وحظر التجاوزات المالية آلياً." },
      { level: 4, title: "مدار كمياً (Managed)", description: "سجلات تدقيق مشفرة (Audit Trails) وتقارير استثناءات آلية فورية للإدارة." },
      { level: 5, title: "محسن ومبتكر (Optimized)", description: "أتمتة العمليات الروبوتية (RPA) والذكاء الاصطناعي لكشف الانحرافات اللحظية." }
    ]
  },
  {
    id: "fraud_culture",
    name: "4. ثقافة الرقابة ومكافحة الاحتيال (Fraud Risk Culture)",
    weight: 15,
    description: "وعي المنسوبين بمخاطر الفساد ومدونة السلوك وقنوات الإبلاغ عن التجاوزات",
    levels: [
      { level: 1, title: "بدائي (Initial)", description: "غياب الوعي الرقابي وعدم وجود مدونة سلوك أو قنوات للإبلاغ." },
      { level: 2, title: "مكرر (Repeatable)", description: "توجد مدونة سلوك ولكن لا يتم تدريب الموظفين عليها أو اختبار وعيهم." },
      { level: 3, title: "محدد وموثق (Defined)", description: "تدريب سنوي إلزامي على مكافحة الاحتيال وتفعيل خط الإبلاغ السري." },
      { level: 4, title: "مدار كمياً (Managed)", description: "تقييم دوري لمخاطر الاحتيال (Fraud Risk Assessment) وحماية المبلّغين." },
      { level: 5, title: "محسن ومبتكر (Optimized)", description: "ثقافة نزاهة استباقية ومكافآت للموظفين المكتشفين لثغرات الرقابة." }
    ]
  },
  {
    id: "kpis",
    name: "5. المراقبة الذاتية ومؤشرات الأداء (Continuous Monitoring & KPIs)",
    weight: 15,
    description: "قدرة الإدارة على رصد انحرافاتها ذاتياً وتصحيحها قبل تدخل المراجعة الداخلية",
    levels: [
      { level: 1, title: "بدائي (Initial)", description: "لا توجد مؤشرات أداء وتكتشف المشاكل بعد وقوع الخسائر المالية." },
      { level: 2, title: "مكرر (Repeatable)", description: "مؤشرات تشغيلية بسيطة دون ربطها بالمخاطر والضوابط الرقابية." },
      { level: 3, title: "محدد وموثق (Defined)", description: "لوحة مؤشرات أداء ورقابة ومراجعة شهرية للانحرافات التشغيلية." },
      { level: 4, title: "مدار كمياً (Managed)", description: "مؤشرات مخاطر رئيسية (KRIs) وتنبيهات استباقية قبل وقوع الخطر." },
      { level: 5, title: "محسن ومبتكر (Optimized)", description: "مراقبة مستمرة ذكية مدعومة بتحليلات البيانات والتنبؤ الاستباقي." }
    ]
  }
];

export default function DepartmentMaturityIndex({ initialDeptId = "procurement" }: { initialDeptId?: string }) {
  const [selectedDeptId, setSelectedDeptId] = useState<string>(initialDeptId);
  const [scores, setScores] = useState<Record<string, number>>({
    policies: 3,
    sod: 3,
    automation: 4,
    fraud_culture: 3,
    kpis: 3
  });

  useEffect(() => {
    if (initialDeptId && initialDeptId !== selectedDeptId) {
      setSelectedDeptId(initialDeptId);
    }
  }, [initialDeptId, selectedDeptId]);

  const currentDept = useMemo(() => {
    return ENTERPRISE_DEPARTMENTS_DATA.find(d => d.id === selectedDeptId) || ENTERPRISE_DEPARTMENTS_DATA[0];
  }, [selectedDeptId]);

  // Overall Score Calculation
  const totalScorePercent = useMemo(() => {
    let total = 0;
    PILLARS.forEach(p => {
      const score = scores[p.id] || 3;
      total += (score / 5) * p.weight;
    });
    return Math.round(total);
  }, [scores]);

  const maturityLevel = useMemo(() => {
    if (totalScorePercent >= 90) return { label: "المستوى 5: نضج متقدم ومحسن (Optimized)", color: "text-success border-success/40 bg-success/10", tier: 5 };
    if (totalScorePercent >= 75) return { label: "المستوى 4: نضج مدار كمياً (Managed)", color: "text-primary border-primary/40 bg-primary/10", tier: 4 };
    if (totalScorePercent >= 60) return { label: "المستوى 3: نضج محدد وموثق (Defined)", color: "text-info border-info/40 bg-info/10", tier: 3 };
    if (totalScorePercent >= 40) return { label: "المستوى 2: نضج ناشئ ومكرر (Repeatable)", color: "text-warning border-warning/40 bg-warning/10", tier: 2 };
    return { label: "المستوى 1: نضج بدائي وعشوائي (Initial)", color: "text-destructive border-destructive/40 bg-destructive/10", tier: 1 };
  }, [totalScorePercent]);

  const handleScoreChange = (pillarId: string, val: number) => {
    setScores(prev => ({ ...prev, [pillarId]: val }));
  };

  const handleCopyReport = () => {
    const text = `تقرير تقييم النضج الرقابي والتشغيلي (Audit Maturity Index)\n` +
      `- الإدارة المقيمة: ${currentDept.name}\n` +
      `- النتيجة الإجمالية: ${totalScorePercent}% (${maturityLevel.label})\n` +
      `- تفاصيل المحاور الخمسة:\n` +
      PILLARS.map(p => `  • ${p.name}: ${scores[p.id]}/5 (${p.levels[(scores[p.id] || 3) - 1].title})`).join("\n") +
      `\n\n- التوصية الاستراتيجية: لرفع مستوى النضج، يجب التركيز على أتمتة ضوابط ERP وإلزامية التقييم الدوري للمخاطر.`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ تقرير تقييم النضج الرقابي إلى الحافظة!");
  };

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs font-bold gap-1">
                <Gauge className="w-3.5 h-3.5" />
                Maturity & Readiness Index
              </Badge>
              <CardTitle className="text-base font-black text-foreground">
                مقياس النضج الرقابي والجاهزية التشغيلية للإدارات (Department Audit Maturity Index)
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-muted-foreground">
              أداة قياس استراتيجية لتقييم كفاءة بيئة الرقابة الداخلية وحوكمة العمليات للإدارة المختارة عبر 5 أبعاد معيارية
            </CardDescription>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <select
              value={selectedDeptId}
              onChange={(e) => setSelectedDeptId(e.target.value)}
              className="text-xs font-bold bg-secondary/80 border border-border rounded-xl px-3 py-1.5 text-foreground cursor-pointer"
            >
              {ENTERPRISE_DEPARTMENTS_DATA.map(d => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>

            <Button
              size="sm"
              variant="outline"
              onClick={handleCopyReport}
              className="text-xs font-bold gap-1.5 rounded-xl border-border"
            >
              <Copy className="w-3.5 h-3.5 text-primary" />
              <span>نسخ التقرير</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-6">
        {/* Overall Score Summary Banner */}
        <div className="p-5 rounded-2xl bg-secondary/30 border border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs text-muted-foreground block font-medium">
              النتيجة التقييمية الشاملة لنضج إدارة: <strong className="text-foreground">{currentDept.name}</strong>
            </span>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black text-foreground font-mono">
                {totalScorePercent}%
              </span>
              <Badge variant="outline" className={cn("text-xs font-black px-3 py-1", maturityLevel.color)}>
                {maturityLevel.label}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xl">
              تم احتساب النتيجة بناءً على الأوزان النسبية لمحاور الحوكمة، فصل المهام، أتمتة ERP، ثقافة مكافحة الاحتيال، والمراقبة الذاتية.
            </p>
          </div>

          {/* Progress Bar Display */}
          <div className="w-full md:w-64 space-y-1.5 shrink-0">
            <div className="flex justify-between text-xs font-bold font-mono">
              <span>مؤشر الجاهزية:</span>
              <span className="text-primary">{totalScorePercent} / 100</span>
            </div>
            <div className="w-full bg-secondary h-3 rounded-full overflow-hidden border border-border/80">
              <div
                className="bg-primary h-full rounded-full transition-all duration-300"
                style={{ width: `${totalScorePercent}%` }}
              />
            </div>
            <span className="text-[10px] text-muted-foreground block text-left font-mono">
              المستهدف القياسي: ≥ 80% (نضج مدار وموثوق)
            </span>
          </div>
        </div>

        {/* 5 Interactive Pillars Sliders */}
        <div className="space-y-4">
          <span className="text-xs font-black text-foreground block">
            تقييم المحاور الرقابية الخمسة (حرك الشريط لتعديل الدرجة من 1 إلى 5):
          </span>

          <div className="space-y-3">
            {PILLARS.map((pillar) => {
              const currentVal = scores[pillar.id] || 3;
              const currentLvlInfo = pillar.levels[currentVal - 1];
              return (
                <div
                  key={pillar.id}
                  className="bg-card border border-border p-4 rounded-xl shadow-xs space-y-2.5 hover:border-primary/30 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-border/50 pb-2">
                    <div>
                      <h5 className="text-xs font-black text-foreground">{pillar.name}</h5>
                      <span className="text-[11px] text-muted-foreground">{pillar.description}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono font-bold text-muted-foreground">الوزن: {pillar.weight}%</span>
                      <Badge variant="outline" className="text-xs font-black border-primary/30 text-primary">
                        المستوى {currentVal} من 5 ({currentLvlInfo.title.split(" ")[0]})
                      </Badge>
                    </div>
                  </div>

                  {/* Slider Control */}
                  <div className="space-y-1">
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={currentVal}
                      onChange={(e) => handleScoreChange(pillar.id, Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-muted-foreground font-bold px-1">
                      <span>1. بدائي</span>
                      <span>2. مكرر</span>
                      <span>3. محدد</span>
                      <span>4. مدار</span>
                      <span>5. محسن ومبتكر</span>
                    </div>
                  </div>

                  {/* Level Description */}
                  <div className="p-2.5 rounded-lg bg-secondary/30 border border-border/50 text-xs">
                    <span className="font-bold text-primary ml-1">{currentLvlInfo.title}:</span>
                    <span className="text-foreground">{currentLvlInfo.description}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actionable Improvement Roadmap */}
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2.5 text-xs">
          <span className="font-black text-primary flex items-center gap-1.5 text-sm">
            خطة العمل الموصى بها للارتقاء بنضج إدارة {currentDept.name} إلى المستوى 5:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground leading-relaxed">
            <div className="flex items-start gap-1.5 p-2 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
              <span>أتمتة الفحوصات الثلاثية في نظام ERP وحظر التجاوزات اليدوية إلا بموافقة المدير المالي الموثقة.</span>
            </div>
            <div className="flex items-start gap-1.5 p-2 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
              <span>إجراء مراجعة وتحديث فصلي لمصفوفة الصلاحيات وفصل المهام ومنع تضارب المصالح إلكترونياً.</span>
            </div>
            <div className="flex items-start gap-1.5 p-2 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
              <span>إلزام موظفي الإدارة بحضور ورشة سنوية عن مؤشرات الاحتيال والإبلاغ السري عبر خط النزاهة.</span>
            </div>
            <div className="flex items-start gap-1.5 p-2 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
              <span>بناء لوحة مؤشرات مخاطر لحظية (KRI Dashboard) تنبه الإدارة تلقائياً عند تجاوز الحدود الآمنة.</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
