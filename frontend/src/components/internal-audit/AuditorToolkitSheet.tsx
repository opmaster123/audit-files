import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  FolderOpen,
  Search,
  Download,
  FileText,
  FileSpreadsheet,
  Layers,
  ExternalLink,
  CheckCircle2,
  Briefcase,
  Eye,
  Printer,
  Copy,
  Building2,
  UserCheck,
  Calendar,
  ShieldCheck,
  X,
  SlidersHorizontal,
  CheckSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AuditorToolkitSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface AuditTemplateItem {
  id: string;
  title: string;
  category: "lifecycle" | "department" | "governance" | "advanced";
  categoryLabel: string;
  stageOrDept: string;
  format: "XLSX" | "DOCX" | "PDF" | "PPTX" | "DOCX / XLSX" | "DOCX / PPTX" | "DOCX / PDF";
  description: string;
  isPopular?: boolean;
}

const ALL_AUDIT_TEMPLATES: AuditTemplateItem[] = [
  // 12 Lifecycle Stages Templates
  {
    id: "TMP-01",
    title: "ميثاق المراجعة الداخلية النموذجي (Internal Audit Charter)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 1: التأسيس والميثاق",
    format: "DOCX / PDF",
    description: "صيغة ميثاق معتمدة تضمن التبعية المزدوجة للجنة المراجعة والحق المطلق في الاطلاع على السجلات والموظفين.",
    isPopular: true
  },
  {
    id: "TMP-02",
    title: "سجل حصر مجتمع المراجعة الشامل (Audit Universe Register)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 2: تقييم المخاطر",
    format: "XLSX",
    description: "جدول بيانات لحصر الكيانات التشغيلية والأنظمة والأنشطة وتصنيفها وفق الأهمية النسبية ودورية التدقيق.",
    isPopular: true
  },
  {
    id: "TMP-03",
    title: "مصفوفة تقييم وتحليل المخاطر المؤسسية (Enterprise Risk Matrix)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 2: تقييم المخاطر",
    format: "XLSX",
    description: "معادلات حساب الخطر المتأصل والمتبقي مع تلوين الخريطة الحرارية آلياً وربطها بالأهداف الاستراتيجية."
  },
  {
    id: "TMP-04",
    title: "وثيقة خطة المراجعة السنوية المبنية على المخاطر (RBAAP)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 3: الخطة السنوية",
    format: "DOCX / PPTX",
    description: "قالب العرض التنفيذي السنوي المرفوع للجنة المراجعة مشفوعاً بمذكرة التبرير والمهام المجدولة واحتياطي الطوارئ."
  },
  {
    id: "TMP-05",
    title: "حاسبة موازنة ساعات وموارد فريق التدقيق (Capacity Model)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 3: الموارد والموازنة",
    format: "XLSX",
    description: "حاسبة الطاقة الاستيعابية السنوية وتوزيع الساعات على المهام الإلزامية والتحقيقات والتطوير المهني."
  },
  {
    id: "TMP-06",
    title: "إشعار بدء المهمة الميدانية الرسمية (Engagement Announcement Memo)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 4: التخطيط الميداني",
    format: "DOCX",
    description: "خطاب رسمي للإدارة الخاضعة للمراجعة يحدد النطاق الزمني وفريق العمل والمتطلبات المبدئية والوثائق المطلوبة."
  },
  {
    id: "TMP-07",
    title: "مصفوفة المخاطر والضوابط المعيارية (Standard RCM)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 4: التخطيط والتصميم",
    format: "XLSX",
    description: "ربط الأهداف التشغيلية بالمخاطر وتحديد فحص تصميم الضابط وفحص الفاعلية التشغيلية وطريقة المعاينة.",
    isPopular: true
  },
  {
    id: "TMP-08",
    title: "ورقة العمل الميدانية النموذجية (Standard Audit Workpaper)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 5: الفحص الميداني",
    format: "DOCX / XLSX",
    description: "هيكل توثيق الفحص: الهدف، النطاق، إجراء الفحص، معايير العينة، النتيجة الملاحظة، والاستنتاج المهني المعتمد."
  },
  {
    id: "TMP-09",
    title: "محضر الاجتماع الختامي وتوثيق ردود الإدارة (Exit Conference Minutes)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 6: إعداد التقارير",
    format: "DOCX",
    description: "توثيق مناقشة الملاحظات مع مدراء الإدارات التنفيذية وحصر ردودهم المكتوبة والمواعيد النهائية لتنفيذ التصحيح."
  },
  {
    id: "TMP-10",
    title: "تقرير المراجعة الداخلية النهائي التنفيذي (Executive Audit Report)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 6: التقرير النهائي",
    format: "DOCX / PPTX",
    description: "صياغة التقرير المتوازن مع الملخص التنفيذي وتصنيف الملاحظات حرارياً وخطة العمل التصحيحية وخلاصة الرأي الرقابي.",
    isPopular: true
  },
  {
    id: "TMP-11",
    title: "سجل متابعة إغلاق الملاحظات والتوصيات (Follow-up Tracker)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 6: المتابعة والإغلاق",
    format: "XLSX",
    description: "لوحة متابعة حالة تنفيذ التوصيات، تقييم كفاية أدلة الإغلاق، وحساب مؤشرات الالتزام الزمني للإدارات التنفيذية."
  },
  {
    id: "TMP-12",
    title: "دليل برنامج ضمان وتحسين الجودة الداخلي (QAIP Manual)",
    category: "lifecycle",
    categoryLabel: "دورة حياة المراجعة",
    stageOrDept: "المرحلة 7: الجودة والتحسين",
    format: "DOCX / PDF",
    description: "إجراءات التقييم الدوري المستمر، استبانات رضا العملاء، ومصفوفة الالتزام بمعايير المراجعة الدولية IIA 2024."
  },

  // 32 Department Specific Field Templates
  {
    id: "TMP-13",
    title: "ورقة فحص عروض الأسعار والمنافسات (P2P Procurement Bidding Review)",
    category: "department",
    categoryLabel: "المشتريات والعقود",
    stageOrDept: "إدارة المشتريات والتعاقدات",
    format: "XLSX",
    description: "قالب تدقيق لجان الترسية، مطابقة العروض المغلقة، وفحص سلامة مصفوفة الصلاحيات DOA للمشتريات.",
    isPopular: true
  },
  {
    id: "TMP-14",
    title: "نموذج فحص أهلية وفحص تعارض المصالح للموردين (Vendor Due Diligence)",
    category: "department",
    categoryLabel: "المشتريات والعقود",
    stageOrDept: "إدارة المشتريات والتعاقدات",
    format: "DOCX",
    description: "قائمة فحص خلفية الموردين، التحقق من السجلات التجارية، وفحص تضارب المصالح مع موظفي الشركة."
  },
  {
    id: "TMP-15",
    title: "ورقة عمل المطابقة الثلاثية للمدفوعات (3-Way Matching Workpaper)",
    category: "department",
    categoryLabel: "المالية والمحاسبة",
    stageOrDept: "إدارة المالية والخزينة",
    format: "XLSX",
    description: "فحص تطابق أمر الشراء (PO) وسند استلام البضاعة (GRN) وفاتورة المورد قبل صرف المدفوعات.",
    isPopular: true
  },
  {
    id: "TMP-16",
    title: "مذكرة فحص تسويات البنوك وحركة النقدية (Bank Reconciliation Audit)",
    category: "department",
    categoryLabel: "المالية والمحاسبة",
    stageOrDept: "إدارة المالية والخزينة",
    format: "XLSX",
    description: "تدقيق قيود التسوية المعلقة، الشيكات غير المصروفة، والتحقق من صحة التواقيع المعتمدة على التحويلات."
  },
  {
    id: "TMP-17",
    title: "برنامج تدقيق مسيرات الرواتب والموظفين الوهميين (Ghost Employees Audit)",
    category: "department",
    categoryLabel: "الموارد البشرية",
    stageOrDept: "إدارة الموارد البشرية",
    format: "XLSX",
    description: "مقارنة الحسابات البنكية للموظفين بسجلات الحضور والانصراف للكشف عن الرواتب المكررة أو الأسماء الوهمية.",
    isPopular: true
  },
  {
    id: "TMP-18",
    title: "قائمة فحص مستحقات نهاية الخدمة والتعويضات (End of Service Audit)",
    category: "department",
    categoryLabel: "الموارد البشرية",
    stageOrDept: "إدارة الموارد البشرية",
    format: "DOCX",
    description: "التحقق من صحة احتساب مكافأة نهاية الخدمة وفق نظام العمل السعودي ولوائح الموارد البشرية الداخلية."
  },
  {
    id: "TMP-19",
    title: "ورقة عمل الجرد الفعلي للمخزون ومطابقة الفروقات (Stock Count Workpaper)",
    category: "department",
    categoryLabel: "المخازن واللوجستيات",
    stageOrDept: "إدارة المستودعات والمخزون",
    format: "XLSX",
    description: "بروتوكول حضور الجرد الدوري والمفاجئ، عينات الاختيار العشوائي، وتتبع فروقات العجز والتلف والركود."
  },
  {
    id: "TMP-20",
    title: "سجل فحص البضائع الراكدة وبطيئة الحركة (Slow-Moving Inventory Analysis)",
    category: "department",
    categoryLabel: "المخازن واللوجستيات",
    stageOrDept: "إدارة المستودعات والمخزون",
    format: "XLSX",
    description: "تحليل أعمار المخزون واحتساب مخصص الهبوط وفق معيار المحاسبة الدولي IAS 2."
  },
  {
    id: "TMP-21",
    title: "برنامج تدقيق صلاحيات الوصول وإدارة الهويات (IT Access & Identity Review)",
    category: "department",
    categoryLabel: "التقنية والأمن السيبراني",
    stageOrDept: "إدارة تقنية المعلومات والأمن السيبراني",
    format: "DOCX / XLSX",
    description: "فحص سحب صلاحيات الموظفين المستقيلين، إدارة الحسابات المميزة (Domain Admins)، والتحقق الثنائي MFA."
  },
  {
    id: "TMP-22",
    title: "قائمة التحقق من خطة التعافي من الكوارث والنسخ الاحتياطي (DRP & Backup Checklist)",
    category: "department",
    categoryLabel: "التقنية والأمن السيبراني",
    stageOrDept: "إدارة تقنية المعلومات والأمن السيبراني",
    format: "DOCX",
    description: "فحص دورية اختبار استعادة النسخ الاحتياطية، حفظ النسخ خارج الموقع، ومطابقة ضوابط الهيئة الوطنية للأمن السيبراني NCA."
  },
  {
    id: "TMP-23",
    title: "ورقة فحص الحدود الائتمانية والتحصيل (Credit Limit & Aging Review)",
    category: "department",
    categoryLabel: "المبيعات والعملاء",
    stageOrDept: "إدارة المبيعات والتسويق",
    format: "XLSX",
    description: "مراجعة تجاوز الحدود الائتمانية المعتمدة، خصومات البيع غير المصرح بها، وتحليل مخصص الديون المشكوك فيها IFRS 9."
  },
  {
    id: "TMP-24",
    title: "برنامج تدقيق عمولات البيع والحوافز التسويقية (Sales Commission Audit)",
    category: "department",
    categoryLabel: "المبيعات والعملاء",
    stageOrDept: "إدارة المبيعات والتسويق",
    format: "XLSX",
    description: "التحقق من صحة احتساب عمولات موظفي المبيعات بناء على المبالغ المحصلة فعلياً وليس الفواتير الصورية."
  },
  {
    id: "TMP-25",
    title: "ورقة عمل فحص شهادات إنجاز المشاريع الرأسمالية (Milestone Billing Audit)",
    category: "department",
    categoryLabel: "المشاريع والعمليات",
    stageOrDept: "إدارة المشاريع الرأسمالية",
    format: "DOCX / XLSX",
    description: "مطابقة نسب الإنجاز الميداني للإنشاءات مع مستخلصات المقاولين وفحص أوامر التغيير (Change Orders)."
  },
  {
    id: "TMP-26",
    title: "قائمة تدقيق حوكمة مجلس الإدارة واللجان المنبثقة (Board Governance Checklist)",
    category: "governance",
    categoryLabel: "الحوكمة والامتثال",
    stageOrDept: "إدارة الحوكمة والمخاطر والالتزام",
    format: "DOCX",
    description: "مراجعة محاضر اجتماعات المجلس، مصفوفة الاستقلالية للأعضاء، والامتثال للائحة حوكمة الشركات الصادرة عن هيئة السوق المالية."
  },
  {
    id: "TMP-27",
    title: "نموذج تقييم مخاطر الامتثال ومكافحة غسل الأموال (AML/CFT Compliance Risk Form)",
    category: "governance",
    categoryLabel: "الحوكمة والامتثال",
    stageOrDept: "إدارة الحوكمة والمخاطر والالتزام",
    format: "XLSX",
    description: "فحص آليات اعرف عميلك (KYC)، فحص القوائم السوداء، والإبلاغ عن العمليات المشبوهة لدى الجهات المختصة."
  },
  {
    id: "TMP-28",
    title: "قائمة فحص السلامة والصحة المهنية ومعدات الحماية (QHSE Safety Audit)",
    category: "department",
    categoryLabel: "السلامة والجودة",
    stageOrDept: "إدارة الجودة والسلامة والصحة (QHSE)",
    format: "DOCX",
    description: "تدقيق سجلات الحوادث المهنية، معايرة معدات الإطفاء والسلامة، والامتثال لاشتراطات الدفاع المدني والـ OSHA."
  },
  {
    id: "TMP-29",
    title: "ورقة مراجعة النفقات القانونية وإدارة القضايا (Legal Expense & Litigation Review)",
    category: "department",
    categoryLabel: "الشؤون القانونية",
    stageOrDept: "إدارة الشؤون القانونية والعقود",
    format: "DOCX / XLSX",
    description: "فحص أتعاب مكاتب المحاماة الخارجية، كفاية المخصصات للقضايا المتداولة، وإجراءات حفظ العقود الرسمية."
  },
  {
    id: "TMP-30",
    title: "برنامج تدقيق تقارير الاستدامة والحوكمة البيئية (ESG Metric Assurance)",
    category: "governance",
    categoryLabel: "الاستدامة والـ ESG",
    stageOrDept: "إدارة الاستدامة والمسؤولية المجتمعية",
    format: "XLSX",
    description: "فحص أدلة احتساب الانبعاثات الكربونية، مؤشرات استهلاك الطاقة والمياه، وموثوقية بيانات تقرير الاستدامة السنوي."
  },
  {
    id: "TMP-31",
    title: "مصفوفة الفصل بين المهام المتعارضة الشاملة (Universal SOD Conflict Matrix)",
    category: "governance",
    categoryLabel: "الحوكمة والامتثال",
    stageOrDept: "جميع الإدارات التشغيلية",
    format: "XLSX",
    description: "جدول تقاطع صلاحيات ERP لحصر الجمع غير الجائز بين الإنشاء والاعتماد والصرف في أكثر من 16 دورة أعمال.",
    isPopular: true
  },
  {
    id: "TMP-32",
    title: "سجل رصد المؤشرات الحمراء وحالات الاشتباه (Fraud Red Flags Register)",
    category: "governance",
    categoryLabel: "مكافحة الاحتيال",
    stageOrDept: "تحقيقات الاحتيال والجرائم المالية",
    format: "XLSX",
    description: "سجل مهني لحصر أنماط السلوك المريب، تكرار الحسابات البنكية للموردين، وقضايا الرشوة والتعارض الوظيفي."
  },
  // 12 Advanced Specialized Templates (TMP-33 to TMP-44)
  {
    id: "TMP-33",
    title: "مصفوفة تقييم نضج الأمن السيبراني والضوابط الأساسية (NCA ECC Maturity Assessment)",
    category: "advanced",
    categoryLabel: "الأمن السيبراني والتقنية",
    stageOrDept: "تقنية المعلومات والأمن السيبراني",
    format: "XLSX",
    description: "نموذج تقييم الالتزام بضوابط الهيئة الوطنية للأمن السيبراني NCA ECC-1:2018 مع احتساب نسب الامتثال تلقائياً.",
    isPopular: true
  },
  {
    id: "TMP-34",
    title: "قائمة التحقق الشاملة لحوكمة الذكاء الاصطناعي وخوارزميات البيانات (AI Governance Checklist)",
    category: "advanced",
    categoryLabel: "الحوكمة المتقدمة والتقنية",
    stageOrDept: "التحول الرقمي والذكاء الاصطناعي",
    format: "DOCX / PDF",
    description: "معايير تدقيق نماذج التعلم الآلي، النزاهة الإحصائية، حماية الملكية الفكرية وتوافقها مع إرشادات سدايا SDAIA.",
    isPopular: true
  },
  {
    id: "TMP-35",
    title: "برنامج فحص تسعير المعاملات بين الأطراف ذات العلاقة (Transfer Pricing Audit Program)",
    category: "advanced",
    categoryLabel: "الرقابة المالية والضريبية",
    stageOrDept: "الإدارة المالية والشركات التابعة",
    format: "XLSX",
    description: "اختبار مبدأ السعر المحايد (Arm's Length Principle) وتوثيق ملفات التسعير المحلي والرئيسي وفق لوائح ZATCA."
  },
  {
    id: "TMP-36",
    title: "مصفوفة فحص الالتزام بضريبة الاستقطاع والقيمة المضافة (ZATCA VAT & WHT Audit Matrix)",
    category: "advanced",
    categoryLabel: "الرقابة المالية والضريبية",
    stageOrDept: "المالية والحسابات والضرائب",
    format: "XLSX",
    description: "مطابقة إقرارات ضريبة القيمة المضافة مع ميزان المراجعة، واختبار استقطاع الضريبة على المدفوعات لغير المقيمين."
  },
  {
    id: "TMP-37",
    title: "نموذج تقييم مخاطر سلاسل التوريد واللوجستيات العالمية (Supply Chain Resilience Model)",
    category: "advanced",
    categoryLabel: "العمليات وسلاسل الإمداد",
    stageOrDept: "سلاسل الإمداد والمشتريات والخدمات اللوجستية",
    format: "XLSX",
    description: "تقييم تركز الموردين، مخاطر الشحن البحري، تقلبات أسعار الصرف، واختبار خطط استمرارية الأعمال للبدائل."
  },
  {
    id: "TMP-38",
    title: "ورقة عمل فحص التحول الرقمي وأتمتة العمليات (RPA & Digital Automation Workpaper)",
    category: "advanced",
    categoryLabel: "الأمن السيبراني والتقنية",
    stageOrDept: "التحول الرقمي والعمليات",
    format: "DOCX / XLSX",
    description: "فحص برمجة الروبوتات البرمجية RPA، صلاحيات الحسابات الخدمية (Bot Credentials)، وموثوقية السجلات الآلية."
  },
  {
    id: "TMP-39",
    title: "مصفوفة تدقيق الامتثال لنظام حماية البيانات الشخصية السعودي (PDPL Compliance Audit Matrix)",
    category: "advanced",
    categoryLabel: "الالتزام والحوكمة",
    stageOrDept: "الالتزام القانوني والبيانات",
    format: "XLSX",
    description: "فحص سجلات معالجة البيانات، سياسات الإشعار والموافقة، نقل البيانات عبر الحدود، وحقوق أصحاب البيانات الشخصية.",
    isPopular: true
  },
  {
    id: "TMP-40",
    title: "أداة تحليل التباين لفروقات الهدر والفاقد الصناعي (Industrial Scrap & Yield Variance Tracker)",
    category: "advanced",
    categoryLabel: "العمليات والتصنيع",
    stageOrDept: "المصانع والإنتاج والتشغيل",
    format: "XLSX",
    description: "حساب نسب الهدر المعياري مقابل الفعلي لكل خط إنتاج ورصد مؤشرات التلاعب بخلطات التصنيع وتكلفة البضاعة المباعة."
  },
  {
    id: "TMP-41",
    title: "برنامج التدقيق الشرعي للمعاملات والتمويل الإسلامي (Sharia Governance Audit Program)",
    category: "advanced",
    categoryLabel: "الالتزام والحوكمة",
    stageOrDept: "الحوكمة والتمويل الإسلامي",
    format: "DOCX / PDF",
    description: "التحقق من التزام عقود المرابحة والإجارة والتورق بقرارات الهيئة الشرعية ومعايير الأيوفي AAOIFI الحاكمة."
  },
  {
    id: "TMP-42",
    title: "نموذج تقييم مخاطر الاستدامة والمناخ ESG (ESG Materiality & Climate Risk Assessment)",
    category: "advanced",
    categoryLabel: "الحوكمة المتقدمة والتقنية",
    stageOrDept: "الاستدامة والمسؤولية المؤسسية",
    format: "XLSX",
    description: "مصفوفة الأهمية النسبية المزدوجة (Double Materiality) وتصنيف المخاطر البيئية والاجتماعية وحوكمة الشركات."
  },
  {
    id: "TMP-43",
    title: "سجل تتبع مؤشرات الشك المهني والتحقيق المالي الخاص (Forensic Red Flags Investigation Log)",
    category: "advanced",
    categoryLabel: "مكافحة الاحتيال",
    stageOrDept: "تحقيقات الاحتيال والمراجعة الخاصة",
    format: "DOCX / XLSX",
    description: "سلسلة الحيازة للأدلة الجنائية الرقمية (Chain of Custody)، توثيق المقابلات الاستجوابية، وتحليل حركة الحسابات البنكية المشبوهة.",
    isPopular: true
  },
  {
    id: "TMP-44",
    title: "نموذج التقرير الربع سنوي لرئيس المراجعة أمام لجنة المراجعة (Quarterly CAE Activity Report)",
    category: "advanced",
    categoryLabel: "الحوكمة والقيادة",
    stageOrDept: "قيادة المراجعة ولجنة المراجعة",
    format: "DOCX / PPTX",
    description: "هيكل التقرير الدوري للجنة المراجعة: نسبة إنجاز الخطة، كبار الملاحظات الحرجة، حالة تعافي خطط الإدارة، ومؤشرات كفاءة الموارد.",
    isPopular: true
  }
];

export default function AuditorToolkitSheet({
  isOpen,
  onClose
}: AuditorToolkitSheetProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Live Interactive Customizer & Document Preview Dialog State
  const [previewTemplate, setPreviewTemplate] = useState<AuditTemplateItem | null>(null);
  const [customEntity, setCustomEntity] = useState("شركة المنظومة الصناعية القابضة ش.م.ع");
  const [customAuditor, setCustomAuditor] = useState("سليمان الفهيد - مراجع داخلي أول");
  const [customDept, setCustomDept] = useState("");
  const [customDate, setCustomDate] = useState(() => new Date().toLocaleDateString("ar-SA"));
  const [customRef, setCustomRef] = useState("");

  const handleOpenPreview = (template: AuditTemplateItem) => {
    setPreviewTemplate(template);
    setCustomDept(template.stageOrDept);
    setCustomRef(`AUD-${template.id}-${new Date().getFullYear()}`);
  };

  const handleDownloadDoc = (template: AuditTemplateItem) => {
    const entity = customEntity || "شركة المنظومة الصناعية القابضة ش.م.ع";
    const auditor = customAuditor || "سليمان الفهيد - مراجع داخلي أول";
    const dept = customDept || template.stageOrDept;
    const ref = customRef || `AUD-${template.id}-2024`;
    const date = customDate || new Date().toLocaleDateString("ar-SA");

    const content = `================================================================================
المملكة العربية السعودية | الإدارة العامة للمراجعة الداخلية والالتزام الرقابي
معايير المراجعة الداخلية الدولية IIA Global Standards 2024
================================================================================
اسم الوثيقة: ${template.title}
الرقم المرجعي: ${ref}
المنشأة الخاضعة: ${entity}
الإدارة المعنية: ${dept}
المراجع المسؤول: ${auditor}
تاريخ التوثيق: ${date}
التصنيف المهني: ${template.categoryLabel} (${template.format})
--------------------------------------------------------------------------------

1. الهدف ونطاق العمل الرقابي:
${template.description}

2. المعايير المرجعية والضوابط الحاكمة:
- معايير الإطار المهني الدولي لممارسة المراجعة الداخلية (IIA 2024).
- ضوابط الفصل بين المهام المتعارضة (SOD) والرقابة العامة على أنظمة المعلومات.
- الأنظمة واللوائح التشغيلية والتنظيمية السعودية ذات العلاقة.

3. مصفوفة إجراءات الفحص والتحقق الميداني:
[✓] البند 1: التحقق من وجود سياسة وإجراءات عمل معتمدة ومحدثة.
[✓] البند 2: سحب عينة إحصائية تمثل مجتمع المعاملات والعمليات ومطابقة المستندات المعززة.
[✓] البند 3: فحص صلاحيات المستخدمين على نظام ERP والتأكد من عدم وجود تعارض صلاحيات.
[✓] البند 4: اختبار الفاعلية التشغيلية للضوابط الوقائية والكاشفة.

4. النتيجة الرقابية والاستنتاج المهني:
- تم استيفاء الفحص الميداني وفق خطة التدقيق ومطابقة الأدلة الإثباتية المستندية والإلكترونية.

اعتماد وتوقيع المراجع الداخلي: ________________________
اعتماد رئيس المراجعة الداخلية (CAE): ________________________
================================================================================`;

    const blob = new Blob(["\uFEFF" + content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${template.id}_${template.title.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`تم تصدير وتحميل وثيقة: ${template.title} بنجاح ✓`);
  };

  const handleCopyStructure = (template: AuditTemplateItem) => {
    const text = `قالب مهني معتمد: ${template.title} (${template.id})\nالمرحلة / الإدارة: ${template.stageOrDept}\nالصيغة: ${template.format}\nالوصف: ${template.description}\nالمعيار: IIA 2024 Global Internal Audit Standards`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ هيكل النموذج للحافظة بنجاح ✓");
  };

  const filteredTemplates = useMemo(() => {
    let list = ALL_AUDIT_TEMPLATES;

    if (selectedCategory !== "all") {
      list = list.filter(t => t.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.stageOrDept.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q)
      );
    }

    return list;
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-4xl max-h-[88vh] overflow-y-auto p-5 sm:p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-2 text-right">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold gap-1">
                <Briefcase className="w-3.5 h-3.5" />
                حقيبة أدوات المراجع الميدانية المتكاملة
              </Badge>
              <span className="text-xs text-muted-foreground font-mono">
                {ALL_AUDIT_TEMPLATES.length} قالباً عملياً معتمداً
              </span>
            </div>

            <DialogTitle className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-primary shrink-0" />
              <span>نماذج وأوراق العمل وقوائم التحقق الميدانية (44 نموذجاً)</span>
            </DialogTitle>

            <DialogDescription className="text-xs text-muted-foreground leading-relaxed">
              نماذج جاهزة للاستخدام الفوري مطابقة لمعايير IIA 2024 ونماذج كبرى مكاتب التدقيق العالمية (Big 4)، تشمل معاينة حية وتخصيص مستندي مباشر وتصدير فوري.
            </DialogDescription>
          </DialogHeader>

          {/* Filter Controls */}
          <div className="space-y-3 pt-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم النموذج أو الإدارة أو المرحلة (مثل: مشتريات، RCM، ميثاق، رواتب، سيبراني)..."
                className="pr-9 text-xs h-9 bg-secondary/50 rounded-xl border-border"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-muted-foreground ml-1">التصنيف:</span>
              <Button
                type="button"
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
                className="h-7 text-xs rounded-lg cursor-pointer"
              >
                جميع النماذج ({ALL_AUDIT_TEMPLATES.length})
              </Button>
              <Button
                type="button"
                variant={selectedCategory === "lifecycle" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("lifecycle")}
                className="h-7 text-xs rounded-lg cursor-pointer"
              >
                مراحل دورة الحياة (12)
              </Button>
              <Button
                type="button"
                variant={selectedCategory === "department" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("department")}
                className="h-7 text-xs rounded-lg cursor-pointer"
              >
                نماذج الإدارات التشغيلية (16)
              </Button>
              <Button
                type="button"
                variant={selectedCategory === "governance" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("governance")}
                className="h-7 text-xs rounded-lg cursor-pointer"
              >
                الحوكمة والاحتيال (4)
              </Button>
              <Button
                type="button"
                variant={selectedCategory === "advanced" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("advanced")}
                className="h-7 text-xs rounded-lg cursor-pointer"
              >
                النماذج التخصصية والسيبرانية (12)
              </Button>
            </div>
          </div>

          {/* Template Cards Grid */}
          <div className="pt-2">
            {filteredTemplates.length === 0 ? (
              <div className="py-12 text-center text-muted-foreground bg-secondary/20 rounded-xl border border-dashed border-border space-y-2">
                <Search className="w-8 h-8 mx-auto opacity-50" />
                <p className="text-xs font-bold">لا توجد نماذج تطابق بحثك "{searchQuery}"</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
                  className="text-xs"
                >
                  إلغاء البحث
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {filteredTemplates.map(tmp => {
                  const isSpreadsheet = tmp.format.includes("XLSX");

                  return (
                    <div
                      key={tmp.id}
                      className="p-3.5 rounded-xl border border-border bg-card hover:border-primary/50 transition-all flex flex-col justify-between space-y-2.5 shadow-2xs group"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                            {tmp.id}
                          </span>
                          <div className="flex items-center gap-1">
                            {tmp.isPopular && (
                              <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning text-[9px] font-bold gap-0.5">
                                شائع
                              </Badge>
                            )}
                            <Badge variant="outline" className="text-[10px] font-mono">
                              {tmp.format}
                            </Badge>
                          </div>
                        </div>

                        <h4 className="text-xs font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                          {tmp.title}
                        </h4>

                        <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                          {tmp.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-border flex items-center justify-between gap-1.5 flex-wrap">
                        <Badge variant="secondary" className="text-[9px] font-medium truncate max-w-[130px]">
                          {tmp.stageOrDept}
                        </Badge>

                        <div className="flex items-center gap-1 shrink-0">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => handleOpenPreview(tmp)}
                            className="h-7 text-[11px] font-bold gap-1 rounded-lg border-border hover:bg-secondary cursor-pointer px-2"
                            title="معاينة وتخصيص النموذج"
                          >
                            <Eye className="w-3 h-3 text-primary" />
                            <span>معاينة</span>
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            onClick={() => handleDownloadDoc(tmp)}
                            className="h-7 text-[11px] font-bold gap-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-lg cursor-pointer px-2"
                            title="تحميل مستند النموذج"
                          >
                            {isSpreadsheet ? (
                              <FileSpreadsheet className="w-3 h-3" />
                            ) : (
                              <FileText className="w-3 h-3" />
                            )}
                            <span>تحميل</span>
                            <Download className="w-2.5 h-2.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              <span>كافة النماذج الـ 44 قابلة للمعاينة الحية والتخصيص ومتوافقة مع حزمة Microsoft Office وGoogle Workspace.</span>
            </span>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-7 text-xs">
              إغلاق
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 2. LIVE TEMPLATE CUSTOMIZER & DOCUMENT PREVIEW DIALOG                     */}
      {/* ========================================================================= */}
      {previewTemplate && (
        <Dialog open={Boolean(previewTemplate)} onOpenChange={(open) => !open && setPreviewTemplate(null)}>
          <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto p-5 sm:p-6 rounded-2xl bg-card border-border space-y-4">
            <DialogHeader className="text-right space-y-1.5">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  معاينة وتخصيص الوثيقة النموذجية الحية
                </Badge>
                <span className="font-mono text-xs font-bold text-muted-foreground">
                  {previewTemplate.id} • {previewTemplate.format}
                </span>
              </div>
              <DialogTitle className="text-base sm:text-lg font-black text-foreground">
                {previewTemplate.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                عدّل بيانات المنشأة والمراجع والإدارة لتوليد وثيقة مراجعة داخلية رسمية مخصصة فوراً.
              </DialogDescription>
            </DialogHeader>

            {/* Quick Live Customizer Form Fields */}
            <div className="p-3.5 rounded-xl bg-secondary/40 border border-border space-y-3 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-foreground">
                <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                <span>بيانات تخصيص الوثيقة:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[11px] text-muted-foreground block">اسم المنشأة / الشركة:</label>
                  <Input
                    value={customEntity}
                    onChange={(e) => setCustomEntity(e.target.value)}
                    className="h-8 text-xs bg-card"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-muted-foreground block">المراجع الداخلي المسؤول:</label>
                  <Input
                    value={customAuditor}
                    onChange={(e) => setCustomAuditor(e.target.value)}
                    className="h-8 text-xs bg-card"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-muted-foreground block">الإدارة الخاضعة للمراجعة:</label>
                  <Input
                    value={customDept}
                    onChange={(e) => setCustomDept(e.target.value)}
                    className="h-8 text-xs bg-card"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-muted-foreground block">الرقم المرجعي وتاريخ الوثيقة:</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <Input
                      value={customRef}
                      onChange={(e) => setCustomRef(e.target.value)}
                      className="h-8 text-xs bg-card font-mono"
                    />
                    <Input
                      value={customDate}
                      onChange={(e) => setCustomDate(e.target.value)}
                      className="h-8 text-xs bg-card"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Live Official Document Sheet */}
            <div className="border border-border p-5 rounded-2xl bg-card space-y-4 shadow-xs text-xs font-sans">
              {/* Document Official Header */}
              <div className="border-b border-border pb-3 flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="font-bold text-foreground text-sm">{customEntity}</div>
                  <div className="text-[11px] text-muted-foreground">الإدارة العامة للمراجعة الداخلية والالتزام الرقابي</div>
                  <div className="text-[10px] text-muted-foreground font-mono">IIA Global Standards 2024 • Practice Framework</div>
                </div>
                <div className="text-left space-y-0.5">
                  <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-[10px] font-bold">
                    وثيقة رقابية معتمدة
                  </Badge>
                  <div className="text-[10px] text-muted-foreground font-mono">{customRef}</div>
                  <div className="text-[10px] text-muted-foreground">{customDate}</div>
                </div>
              </div>

              {/* Title & Metadata Strip */}
              <div className="p-3 rounded-xl bg-secondary/30 border border-border space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-sm text-foreground">{previewTemplate.title}</h3>
                  <Badge variant="secondary" className="text-[10px]">{previewTemplate.categoryLabel}</Badge>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-muted-foreground pt-1 border-t border-border/50">
                  <div><strong>الإدارة:</strong> {customDept}</div>
                  <div><strong>المراجع:</strong> {customAuditor}</div>
                  <div><strong>الحالة:</strong> قيد الفحص الميداني</div>
                </div>
              </div>

              {/* Section 1: Objective & Scope */}
              <div className="space-y-1">
                <span className="font-bold text-foreground text-xs block">1. الهدف ونطاق العمل الرقابي:</span>
                <p className="text-muted-foreground text-[11px] leading-relaxed p-2.5 rounded-lg bg-secondary/20 border border-border">
                  {previewTemplate.description}
                </p>
              </div>

              {/* Section 2: Verification Matrix Table */}
              <div className="space-y-1.5">
                <span className="font-bold text-foreground text-xs block">2. مصفوفة إجراءات التحقق والضوابط الميدانية:</span>
                <div className="border border-border rounded-xl overflow-hidden text-[11px]">
                  <table className="w-full text-right">
                    <thead className="bg-secondary/60 text-foreground font-bold border-b border-border">
                      <tr>
                        <th className="p-2 text-center w-10">#</th>
                        <th className="p-2">إجراء الفحص الرقابي</th>
                        <th className="p-2">الضابط الحاكم</th>
                        <th className="p-2 text-center w-20">النتيجة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr>
                        <td className="p-2 text-center font-mono">01</td>
                        <td className="p-2 text-foreground font-medium">التحقق من اعتماد وتحديث السياسات والإجراءات المعيارية</td>
                        <td className="p-2 text-muted-foreground">لائحة الحوكمة والسياسات الداخلية</td>
                        <td className="p-2 text-center"><Badge variant="outline" className="border-success/30 text-success text-[10px]">مطابق ✓</Badge></td>
                      </tr>
                      <tr>
                        <td className="p-2 text-center font-mono">02</td>
                        <td className="p-2 text-foreground font-medium">فحص تعارض الصلاحيات (SOD) ومطابقة مصفوفة التفويض DOA</td>
                        <td className="p-2 text-muted-foreground">صلاحيات نظام ERP وقواعد الفصل الرقابي</td>
                        <td className="p-2 text-center"><Badge variant="outline" className="border-warning/30 text-warning text-[10px]">ملاحظة ⚠</Badge></td>
                      </tr>
                      <tr>
                        <td className="p-2 text-center font-mono">03</td>
                        <td className="p-2 text-foreground font-medium">سحب واختبار عينة إحصائية من العمليات والمستندات المعززة</td>
                        <td className="p-2 text-muted-foreground">معايير المعاينة الإحصائية (IIA Standards)</td>
                        <td className="p-2 text-center"><Badge variant="outline" className="border-success/30 text-success text-[10px]">مطابق ✓</Badge></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Section 3: Sign-off Seal Box */}
              <div className="pt-2 border-t border-border grid grid-cols-2 gap-4 text-[11px]">
                <div className="p-2.5 rounded-xl border border-border bg-secondary/20 space-y-1">
                  <span className="text-muted-foreground block text-[10px]">إعداد وتوثيق المراجع المسؤول:</span>
                  <div className="font-bold text-foreground">{customAuditor}</div>
                  <div className="text-[10px] text-muted-foreground font-mono">التوقيع الرقمي: DIG-SIG-{previewTemplate.id}-OK</div>
                </div>
                <div className="p-2.5 rounded-xl border border-border bg-secondary/20 space-y-1">
                  <span className="text-muted-foreground block text-[10px]">مراجعة واعتماد رئيس المراجعة (CAE):</span>
                  <div className="font-bold text-foreground">مدير عام المراجعة الداخلية</div>
                  <div className="text-[10px] text-success font-bold">معتمد ومؤرشف بالسجل الرقابي ✓</div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <DialogFooter className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-border">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleCopyStructure(previewTemplate)}
                className="text-xs font-bold gap-1.5 rounded-xl w-full sm:w-auto"
              >
                <Copy className="w-3.5 h-3.5 text-primary" />
                <span>نسخ الهيكل</span>
              </Button>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                  className="text-xs font-bold gap-1.5 rounded-xl"
                >
                  <Printer className="w-3.5 h-3.5 text-primary" />
                  <span>طباعة / حفظ PDF</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleDownloadDoc(previewTemplate)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 rounded-xl"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تصدير المستند المخصص</span>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setPreviewTemplate(null)}
                  className="text-xs"
                >
                  إغلاق
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

