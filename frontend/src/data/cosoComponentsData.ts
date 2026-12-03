// src/data/cosoComponentsData.ts
import React from "react";
import {
  Building2,
  ShieldAlert,
  CheckCircle2,
  Share2,
  Activity,
  Award,
} from "lucide-react";

export interface CosoComponentDetail {
  id: string;
  nameAr: string;
  nameEn: string;
  face: "front" | "right" | "back" | "left" | "top" | "bottom";
  icon: React.ElementType;
  tag: string;
  descriptionAr: string;
  principlesCount: number;
  keyPillars: string[];
}

export const COSO_COMPONENTS: CosoComponentDetail[] = [
  {
    id: "control-environment",
    nameAr: "بيئة الرقابة",
    nameEn: "Control Environment",
    face: "front",
    icon: Building2,
    tag: "الأساس المؤسسي",
    descriptionAr: "مجموعة المعايير والعمليات والهياكل التي توفر الأساس لتنفيذ الرقابة الداخلية عبر المؤسسة، متضمنة النزاهة والقيم الأخلاقية ومسؤولية الحوكمة.",
    principlesCount: 5,
    keyPillars: [
      "الالتزام بالنزاهة والقيم الأخلاقية السامية",
      "استقلالية مجلس الإدارة ولجنة المراجعة",
      "الهيكل التنظيمي وخطوط المساءلة والصلاحيات",
      "استقطاب وتطوير الكفاءات البشرية الرقابية",
    ],
  },
  {
    id: "risk-assessment",
    nameAr: "تقييم المخاطر",
    nameEn: "Risk Assessment",
    face: "right",
    icon: ShieldAlert,
    tag: "تحديد وتحليل التهديدات",
    descriptionAr: "عملية ديناميكية وتكرارية لتحديد وتقييم المخاطر التي تهدد تحقيق الأهداف التشغيلية والتقريرية والامتثالية وتقدير احتمالية حدوثها وأثرها.",
    principlesCount: 4,
    keyPillars: [
      "تحديد أهداف واضحة تمكن من قياس المخاطر",
      "تحديد وتحليل المخاطر الشاملة والاحتيال المؤسسي",
      "تقييم مخاطر التغييرات الجوهرية في بيئة الأعمال",
      "مصفوفة تقييم الأثر والاحتمالية المتأصلة والمتبقية",
    ],
  },
  {
    id: "control-activities",
    nameAr: "أنشطة الرقابة",
    nameEn: "Control Activities",
    face: "back",
    icon: CheckCircle2,
    tag: "الإجراءات الوقائية والكاشفة",
    descriptionAr: "الإجراءات والسياسات التي وضعتها الإدارة لضمان تنفيذ توجيهات التخفيف من المخاطر، على مستوى جميع المستويات وفي العمليات التشغيلية.",
    principlesCount: 3,
    keyPillars: [
      "تصميم ضوابط رقابية مانعة وكاشفة ومصححة",
      "الفصل الصارم بين المهام والصلاحيات المتعارضة",
      "الرقابة العامة ورقابة التطبيقات على نظم تكنولوجيا المعلومات",
      "التوثيق المنهجي ومسارات التدقيق الصارمة",
    ],
  },
  {
    id: "info-communication",
    nameAr: "المعلومات والاتصال",
    nameEn: "Information & Communication",
    face: "left",
    icon: Share2,
    tag: "تدفق البيانات والشفافية",
    descriptionAr: "الحصول على المعلومات اللازمة وتداولها في الوقت المناسب لدعم أداء وظائف الرقابة الداخلية، وضمان قنوات اتصال فعالة تصاعدية وتنازلية.",
    principlesCount: 3,
    keyPillars: [
      "استخدام معلومات موثوقة وعالية الجودة في اتخاذ القرار",
      "التواصل الداخلي الفعال ومسارات إبلاغ المخالفات (Whistleblowing)",
      "التواصل مع الأطراف الخارجية والجهات الرقابية والمراجع الخارجي",
      "لوحات البيانات التفاعلية والتقارير الرقابية الدورية",
    ],
  },
  {
    id: "monitoring-activities",
    nameAr: "أنشطة المتابعة والرصد",
    nameEn: "Monitoring Activities",
    face: "top",
    icon: Activity,
    tag: "التقييم المستمر وتوكيد الجودة",
    descriptionAr: "تقييمات مستمرة أو منفصلة (مثل مراجعات المراجعة الداخلية وتوكيد الجودة QAIP) للتحقق من أن مكونات الرقابة الداخلية الخمسة موجودة وتعمل بفاعلية.",
    principlesCount: 2,
    keyPillars: [
      "إجراء التقييمات المستمرة والمنفصلة لفاعلية الضوابط",
      "إبلاغ أوجه القصور ونقاط الضعف فوراً لأصحاب الصلاحية",
      "متابعة إغلاق التوصيات الرقابية وخطة المعالجة التصحيحية",
      "برنامج توكيد وتحسين الجودة للنشاط الرقابي (QAIP)",
    ],
  },
  {
    id: "governance-oversight",
    nameAr: "الحوكمة والقيادة العليا",
    nameEn: "Governance & Tone at the Top",
    face: "bottom",
    icon: Award,
    tag: "المظلة الاستراتيجية",
    descriptionAr: "النواة التوجيهية الحاكمة التي تربط أهداف الرقابة الداخلية باستراتيجية المؤسسة وتوجيهات لجنة المراجعة ومجلس الإدارة وفق معايير GIAS 2024.",
    principlesCount: 3,
    keyPillars: [
      "ميثاق المراجعة الداخلية المعتمد من لجنة المراجعة",
      "التبعية المزدوجة: وظيفياً للجنة المراجعة وإدارياً للرئيس التنفيذي",
      "الاستقلالية التامة والموضوعية للمراجعين الداخليين",
      "المواءمة المستمرة مع رؤية المنشأة وأصحاب المصلحة",
    ],
  },
];
