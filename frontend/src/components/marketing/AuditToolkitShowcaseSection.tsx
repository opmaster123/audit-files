import React from "react";
import {
  FileSpreadsheet,
  FileText,
  Presentation,
  Download,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  Briefcase,
  Layers,
  ArrowRight,
  MessageCircle,
  HelpCircle,
  Award,
  Zap
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AuditToolkitShowcaseSectionProps {
  onOpenDetails: () => void;
}

const WHATSAPP_NUMBER = "201208550139";

const getWhatsAppLink = (tierLabel: string) => {
  const text = encodeURIComponent(
    `مرحباً، أود الاستفسار والحصول على «${tierLabel}» من الحقيبة المهنية الشاملة للمراجعة الداخلية (+1000 ملف جاهز).`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
};

export const AuditToolkitShowcaseSection: React.FC<AuditToolkitShowcaseSectionProps> = ({
  onOpenDetails,
}) => {
  return (
    <section
      id="audit-toolkit"
      dir="rtl"
      className="py-20 bg-gradient-to-b from-card via-background to-card border-b border-border relative overflow-hidden"
    >
      {/* Decorative ambient auras */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black shadow-2xs">
            <span>استثمر في معرفتك .. وامتلك أدوات النجاح</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground tracking-tight">
            الحقيبة المهنية الشاملة للمراجعة الداخلية
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            مكتبة متكاملة من المعرفة والأدوات والتطبيقات العملية.. كل ما تحتاجه لتعلم المراجعة الداخلية وتطبيقها وتطوير مسيرتك المهنية وتأسيس إدارتك الرقابية بكفاءة.
          </p>
        </div>

        {/* 5 Value Pillars Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {[
            {
              title: "مناسب لجميع المستويات",
              desc: "من المبتدئ إلى الخبير الرقابي",
              icon: Award,
            },
            {
              title: "محتوى احترافي",
              desc: "بجودة عالية واعتماد مهني",
              icon: ShieldCheck,
            },
            {
              title: "توفر الوقت والجهد",
              desc: "تختصر سنوات من التجربة والخطأ",
              icon: Clock,
            },
            {
              title: "تحديثات دورية",
              desc: "وفق أحدث معايير GIAS 2024 & COSO",
              icon: Zap,
            },
            {
              title: "دعم فني مستمر",
              desc: "مساعدة وإرشاد مهني متواصل",
              icon: MessageCircle,
            },
          ].map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-border bg-card/70 hover:border-primary/40 transition-all text-center space-y-2 shadow-2xs group"
              >
                <div className="w-10 h-10 mx-auto rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <IconComp className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-black text-foreground">{pillar.title}</h4>
                <p className="text-[11px] text-muted-foreground leading-snug">{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        {/* The 6 Core Modules (ماذا تحتوي الحقيبة؟) */}
        <div className="space-y-6">
          <div className="text-center space-y-1.5">
            <Badge className="bg-primary text-primary-foreground font-black text-xs px-3 py-1">
              ماذا تحتوي الحقيبة؟
            </Badge>
            <h3 className="text-xl sm:text-2xl font-black text-foreground">
              6 محاور استراتيجية تغطي دورة حياة المراجعة الداخلية بالكامل
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                id: 1,
                title: "1. أساسيات المراجعة الداخلية",
                badge: "التأسيس والمهنية",
                bullets: [
                  "مفهوم المراجعة الداخلية الحديثة وأهدافها",
                  "المعايير العالمية الجديدة GIAS 2024",
                  "ميثاق المراجعة الداخلية (Audit Charter)",
                  "الاستقلالية والموضوعية وحماية الحياد",
                  "تطبيق نموذج الخطوط الثلاثة (Three Lines Model)",
                ],
              },
              {
                id: 2,
                title: "2. الحوكمة وإدارة المخاطر",
                badge: "الحصانة المؤسسية",
                bullets: [
                  "مبادئ الحوكمة الرشيدة ودور لجنة المراجعة",
                  "إطار إدارة المخاطر المؤسسية الشامل (ERM)",
                  "تحديد المخاطر وتقييمها المتأصل والمتبقي",
                  "مصفوفات المخاطر والخرائط الحرارية Heatmaps",
                  "مؤشرات المخاطر الرئيسية (KRI)",
                ],
              },
              {
                id: 3,
                title: "3. التخطيط للمراجعة الداخلية",
                badge: "التخطيط الاستراتيجي",
                bullets: [
                  "فهم نشاط المؤسسة وبيئة الأعمال والأهداف",
                  "تقييم المخاطر وتحديد الأولويات الرقابية",
                  "إعداد الخطة السنوية المبنية على المخاطر (RBAP)",
                  "تحديد نطاق المراجعة ومخصصات الموارد",
                  "إعداد برنامج المراجعة التفصيلي لكل مهمة",
                ],
              },
              {
                id: 4,
                title: "4. تنفيذ مهام المراجعة",
                badge: "الفحص الميداني",
                bullets: [
                  "إدارة الاجتماع الافتتاحي مع الإدارة الخاضعة",
                  "جمع وتحليل البيانات واستخراج المؤشرات",
                  "تنفيذ الاختبارات الرقابية (تصميم وتشغيل TOD/TOE)",
                  "أدلة الإثبات الكافية والمناسبة والمعتمدة",
                  "أوراق العمل والتوثيق والملف الرقمي الشامل",
                ],
              },
              {
                id: 5,
                title: "5. التقارير والمتابعة",
                badge: "صناعة القيمة",
                bullets: [
                  "صياغة الملاحظات وفق المعيار الذهبي (5 C's)",
                  "تحليل الأسباب الجذرية (5 Whys & Fishbone)",
                  "تقييم الأثر والمخاطر والتوصيات القابلة للتطبيق",
                  "إعداد التقارير التنفيذية للجنة المراجعة والمجلس",
                  "متابعة تنفيذ خطط المعالجة التصحيحية (CAP)",
                ],
              },
              {
                id: 6,
                title: "6. تأسيس وإدارة إدارة المراجعة",
                badge: "القيادة والتميز",
                bullets: [
                  "الهيكل التنظيمي لإدارة المراجعة وبطاقات الوصف",
                  "دليل وسياسات وإجراءات المراجعة المعتمد",
                  "خطة الموارد والكفاءات والتدريب المستمر",
                  "قياس أداء المراجعة واللوحة المتوازنة (KPIs)",
                  "برنامج ضمان وتحسين الجودة (QAIP) والتقييم الدوري",
                ],
              },
            ].map((module) => (
              <div
                key={module.id}
                className="p-6 rounded-3xl border border-border bg-card/90 hover:border-primary/50 transition-all shadow-xs hover:shadow-md space-y-4 text-right flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5 text-[11px] font-bold">
                      {module.badge}
                    </Badge>
                    <span className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black text-xs">
                      #{module.id}
                    </span>
                  </div>

                  <h4 className="text-base font-black text-foreground">{module.title}</h4>

                  <ul className="space-y-2 border-t border-border/60 pt-3">
                    {module.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="text-xs text-muted-foreground flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Formats Strip (ماذا تشمل الحقيبة من ملفات؟) */}
        <div className="p-6 md:p-8 rounded-3xl border border-primary/25 bg-gradient-to-r from-card via-card to-primary/5 space-y-6 shadow-sm">
          <div className="text-center space-y-1">
            <span className="text-xs font-bold text-primary block">تنسيقات الملفات الرقمية</span>
            <h3 className="text-lg md:text-xl font-black text-foreground">
              ماذا تشمل الحقيبة من ملفات؟ (+1000 أداة جاهزة للتعديل)
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-card border border-border flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-600 flex items-center justify-center">
                <Presentation className="w-6 h-6" />
              </div>
              <span className="text-xs font-black text-foreground">عروض PowerPoint</span>
              <p className="text-[11px] text-muted-foreground">عروض تقديمية احترافية قابلة للتعديل للجان المراجعة والمجالس</p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <span className="text-xs font-black text-foreground">ملفات Word</span>
              <p className="text-[11px] text-muted-foreground">أدلة، مواثيق، سياسات، وإجراءات ونماذج مكتوبة بدقة</p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <span className="text-xs font-black text-foreground">نماذج Excel</span>
              <p className="text-[11px] text-muted-foreground">مصفوفات RCM، جداول تحليل واختبار عينات وحساب مؤشرات</p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
                <Download className="w-6 h-6" />
              </div>
              <span className="text-xs font-black text-foreground">ملفات PDF</span>
              <p className="text-[11px] text-muted-foreground">أدلة ومرجعيات فنية سريعة للاستخدام الميداني المباشر</p>
            </div>
          </div>
        </div>

        {/* The 3 Purchase Tiers (خيارات الشراء المتاحة) */}
        <div className="space-y-6">
          <div className="text-center space-y-1.5">
            <Badge className="bg-emerald-600 text-white font-black text-xs px-3 py-1">
              خيارات الشراء المتاحة
            </Badge>
            <h3 className="text-xl sm:text-2xl font-black text-foreground">
              اختر الباقة المناسبة لطبيعة عملك أو مؤسستك
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Level 1 */}
            <div className="p-6 rounded-3xl border border-border bg-card flex flex-col justify-between space-y-6 shadow-xs hover:border-primary/40 transition-all text-right">
              <div className="space-y-3">
                <Badge variant="outline" className="border-amber-400/50 text-amber-700 dark:text-amber-300 bg-amber-500/10 text-xs font-bold">
                  المستوى الأول ⭐
                </Badge>
                <h4 className="text-lg font-black text-foreground">الحقيبة التخصصية</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  شراء منفصل ومحدد بحسب المحور الذي تحتاجه لمهمتك الرقابية المباشرة دون الحاجة لشراء كامل الباقة.
                </p>
                <ul className="space-y-2 border-t border-border/60 pt-3 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>ملفات المحور المختار بالكامل</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>نماذج Excel و Word التابعة له</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>جاهزة للاستخدام الفوري المباشر</span>
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppLink("المستوى الأول: الحقيبة التخصصية")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-primary/30 hover:bg-primary/10 text-primary font-bold text-xs transition-colors"
              >
                <span>طلب الحقيبة التخصصية عبر واتساب</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </a>
            </div>

            {/* Level 2 (Recommended) */}
            <div className="p-6 rounded-3xl border-2 border-primary bg-gradient-to-b from-primary/10 via-card to-card flex flex-col justify-between space-y-6 shadow-md relative text-right">
              <div className="absolute -top-3.5 left-6">
                <Badge className="bg-primary text-primary-foreground font-black text-xs shadow-xs px-3 py-1">
                  الباقة الأكثر طلباً وتوفيراً ⭐
                </Badge>
              </div>

              <div className="space-y-3">
                <Badge variant="outline" className="border-primary/50 text-primary bg-primary/15 text-xs font-bold">
                  المستوى الثاني 💎
                </Badge>
                <h4 className="text-xl font-black text-foreground">الحقيبة المهنية الشاملة</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  جميع الحقائب الست في باقة واحدة متكاملة تشمل كافة المحاور وأكثر من 1000 ملف ونموذج جاهز.
                </p>
                <ul className="space-y-2 border-t border-border/60 pt-3 text-xs text-foreground/90 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>كافة المحاور الستة المتكاملة</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>+1000 ملف ونموذج وسياسة ومصفوفة</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>تحديثات دورية مستمرة مجاناً</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>دعم فني واستشاري للإجابة على التساؤلات</span>
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppLink("المستوى الثاني: الحقيبة المهنية الشاملة الكاملة")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md transition-transform hover:scale-102"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>اطلب الحقيبة الشاملة الآن عبر واتساب</span>
              </a>
            </div>

            {/* Level 3 */}
            <div className="p-6 rounded-3xl border border-border bg-card flex flex-col justify-between space-y-6 shadow-xs hover:border-primary/40 transition-all text-right">
              <div className="space-y-3">
                <Badge variant="outline" className="border-blue-400/50 text-blue-700 dark:text-blue-300 bg-blue-500/10 text-xs font-bold">
                  المستوى الثالث 🏢
                </Badge>
                <h4 className="text-lg font-black text-foreground">الرخصة الاحترافية للمؤسسات والمدربين</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  الحقيبة الكاملة مع حقوق استخدام موسعة للتدريب الداخلي أو الاستخدام المؤسسي المتعدد لفرق المراجعة.
                </p>
                <ul className="space-y-2 border-t border-border/60 pt-3 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>حقوق ترخيص واستخدام موسع</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>تدريب فرق المراجعة الداخلية وتأهيلهم</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>تخصيص النماذج بشعار وهوية المؤسسة</span>
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppLink("المستوى الثالث: الرخصة الاحترافية للمؤسسات والمدربين")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-primary/30 hover:bg-primary/10 text-primary font-bold text-xs transition-colors"
              >
                <span>طلب ترخيص مؤسسي عبر واتساب</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Direct CTA Banner */}
        <div className="p-6 md:p-8 rounded-3xl bg-primary text-primary-foreground flex flex-col md:flex-row items-center justify-between gap-6 shadow-md text-right">
          <div className="space-y-1">
            <span className="text-xs font-bold text-primary-foreground/80 block">مع مسار المراجعة .. خطوة نحو التميز المهني</span>
            <h3 className="text-lg md:text-xl font-black">
              استثمر في مستقبلك المهني وامتلك حقيبة الأدوات التنفيذية اليوم
            </h3>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              type="button"
              onClick={onOpenDetails}
              className="px-5 py-3 rounded-2xl bg-primary-foreground/15 hover:bg-primary-foreground/25 text-primary-foreground font-black text-xs transition-colors cursor-pointer"
            >
              عرض الإنفوجرافيك المكبر
            </button>

            <a
              href={getWhatsAppLink("الحقيبة المهنية الشاملة")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-2xl bg-white hover:bg-white/90 text-emerald-900 font-black text-xs shadow-md transition-transform hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
              <span>اطلب الآن عبر واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuditToolkitShowcaseSection;

