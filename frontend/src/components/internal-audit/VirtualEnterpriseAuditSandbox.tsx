// src/components/internal-audit/VirtualEnterpriseAuditSandbox.tsx
// Virtual Audit Sandbox & Digital Twin Organization (محاكاة الشركة الافتراضية التوأمية الشاملة)
// Al-Amal Enterprise Co. (شركة الأمل للمشاريع اللوجستية وسلاسل الإمداد - ش.م.م)
// Full Interactive Capstone Engagement & 16 Specialized Enterprise Departments
// Aligned with GIAS 2024, COSO ERM, and Corporate Governance & ISO Frameworks

import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Building2,
  Workflow,
  FileText,
  FileCheck,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Search,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Layers,
  ArrowRight,
  ArrowLeft,
  Bot,
  User,
  Check,
  RotateCcw,
  Eye,
  Scale,
  FolderOpen,
  Calendar,
  Lock,
  Unlock,
  Award,
  Hash,
  Users,
  Briefcase,
  SlidersHorizontal,
  Mail,
  FileSpreadsheet,
  Network,
  Truck,
  HardHat,
  Cpu,
  BadgeDollarSign,
  ClipboardList,
  Target,
  GraduationCap,
  MessageCircle,
  HelpCircle,
  FileSearch,
  CheckSquare,
  ThumbsUp,
  Landmark
} from "lucide-react";

import {
  ENTERPRISE_DEPARTMENTS_DATA,
  DepartmentAuditProfile
} from "@/data/internalAuditMasteryData";
import {
  DEPARTMENT_OPERATIONAL_CYCLES,
  DepartmentOperationalCycle
} from "@/data/departmentOperationalCycles";

interface VirtualEnterpriseAuditSandboxProps {
  isOpen: boolean;
  onClose: () => void;
  onEngagementCompleted?: () => void;
  initialDepartmentId?: string;
}

type SandboxTab =
  | "department_audit_journey" // رحلة تدقيق الإدارات الـ 16 التخصصية عبر مراحل التعلم الـ 11
  | "simulated_erp"           // نظام AmalERP Pro المحاكي الشامل
  | "evidence_vault"          // مستودع الأدلة والمستندات الرقمية
  | "enterprise_profile"      // ملف الشركة والهيكل التنظيمي ولائحة الصلاحيات DOA
  | "capstone_mission";       // المهمة التكاملية الكبرى لشركة الأمل

// Multi-Department ERP Transaction Record
interface ErpTransaction {
  id: string;
  refNumber: string;
  deptId: string;
  deptName: string;
  transType: "أمر شراء" | "قيد يومية" | "مسير رواتب" | "إذن صرف مخزون" | "صلاحية مستخدم" | "سقف ائتمان" | "أمر صيانة أسطول" | "أمر تغييري";
  entityName: string;
  date: string;
  amount: number;
  approvedBy: string;
  description: string;
  status: "معتمد" | "مصروف" | "معلق" | "مرفوض";
  hasAnomaly?: boolean;
  anomalyReason?: string;
  tested?: boolean;
}

const MOCK_ERP_TRANSACTIONS: ErpTransaction[] = [
  // 1. Procurement
  {
    id: "TRX-PROC-01",
    refNumber: "PO-2024-0891",
    deptId: "procurement",
    deptName: "المشتريات وسلاسل الإمداد",
    transType: "أمر شراء",
    entityName: "شركة اليمامة لحلول التبريد والنقل",
    date: "2024-10-02",
    amount: 48500,
    approvedBy: "فهد العتيبي (مدير المشتريات)",
    description: "قطع غيار ضواغط مستودعات التبريد بالرياض",
    status: "مصروف",
    hasAnomaly: true,
    anomalyReason: "تجزئة أمر شراء: صدر أمر آخر لنفس المورد بعد يومين بقيمة 49,200 لتفادي حد الـ 50,000 ريال!"
  },
  {
    id: "TRX-PROC-02",
    refNumber: "PO-2024-0893",
    deptId: "procurement",
    deptName: "المشتريات وسلاسل الإمداد",
    transType: "أمر شراء",
    entityName: "شركة اليمامة لحلول التبريد والنقل",
    date: "2024-10-04",
    amount: 49200,
    approvedBy: "فهد العتيبي (مدير المشتريات)",
    description: "صيانة طارئة لوحدات التكييف المركزي - جدة",
    status: "مصروف",
    hasAnomaly: true,
    anomalyReason: "تجزئة أمر شراء مقترن بـ PO-2024-0891؛ المجموع = 97,700 ريال يتطلب موافقة الرئيس التنفيذي!"
  },
  {
    id: "TRX-PROC-03",
    refNumber: "PO-2024-0895",
    deptId: "procurement",
    deptName: "المشتريات وسلاسل الإمداد",
    transType: "أمر شراء",
    entityName: "مؤسسة الأفق للخدمات اللوجستية السريعة",
    date: "2024-10-08",
    amount: 120000,
    approvedBy: "فهد العتيبي (مدير المشتريات)",
    description: "استئجار شاحنات تبريد إضافية لذروة الموسم",
    status: "مصروف",
    hasAnomaly: true,
    anomalyReason: "تجاوز صلاحية صارخ: مدير المشتريات اعتمد أمراً بـ 120,000 ريال وسقف صلاحيته 50,000 ريال فقط!"
  },
  // 2. Finance
  {
    id: "TRX-FIN-01",
    refNumber: "JV-2024-1102",
    deptId: "finance",
    deptName: "المالية والمحاسبة والخزينة",
    transType: "قيد يومية",
    entityName: "حساب تسوية الذمم المدينة المتنوعة",
    date: "2024-10-12",
    amount: 320000,
    approvedBy: "عمر السقاف (مدير الحسابات)",
    description: "قيد تسوية وإقفال فروقات نقدية معلقة من الربع السابق بدون مستند معزز",
    status: "معتمد",
    hasAnomaly: true,
    anomalyReason: "قيد تسوية يدوي جوهري بدون توقيع المدير المالي التنفيذي وبدون مرفقات ثبوتية تدعم العملية."
  },
  {
    id: "TRX-FIN-02",
    refNumber: "RECON-2024-09",
    deptId: "finance",
    deptName: "المالية والمحاسبة والخزينة",
    transType: "قيد يومية",
    entityName: "البنك الأهلي السعودي - حساب العمليات",
    date: "2024-09-30",
    amount: 85400,
    approvedBy: "محاسب البنوك (معتمد تلقائياً)",
    description: "مذكرة تسوية بنكية شهرية - شيكات معلقة لأكثر من 90 يوماً لم تسجل في حسابات الموردين",
    status: "معتمد",
    hasAnomaly: true,
    anomalyReason: "بنود تسوية بنكية معلقة تتجاوز فترة الـ 90 يوماً دون فحص أو إلغاء أو معالجة محاسبية."
  },
  // 3. Human Resources
  {
    id: "TRX-HR-01",
    refNumber: "PAY-2024-10",
    deptId: "hr",
    deptName: "الموارد البشرية والرواتب",
    transType: "مسير رواتب",
    entityName: "مسير رواتب موظفي المستودعات والتشغيل",
    date: "2024-10-25",
    amount: 642000,
    approvedBy: "خالد الشمري (مدير الموارد البشرية)",
    description: "رواتب شهر أكتوبر؛ يتضمن الموظف كود (EMP-908) بدون سجل بصمة دخول أو عقد عمل مؤرشف",
    status: "مصروف",
    hasAnomaly: true,
    anomalyReason: "شبهة موظف وهمي (Ghost Employee): صرف راتب لموظف ليس له سجل دوام بيومتري في المستودع."
  },
  // 4. IT & Cybersecurity
  {
    id: "TRX-IT-01",
    refNumber: "ACC-2024-551",
    deptId: "it",
    deptName: "تقنية المعلومات والأمن السيبراني",
    transType: "صلاحية مستخدم",
    entityName: "نظام ERP - مستخدم: مدير العمليات اللوجستية",
    date: "2024-10-15",
    amount: 0,
    approvedBy: "مهندس الدعم الفني (IT Helpdesk)",
    description: "منح صلاحيات استثنائية (Super Admin) لتعديل أوامر الشراء وإغلاق القيود المحاسبية",
    status: "معتمد",
    hasAnomaly: true,
    anomalyReason: "تعارض مصالح صارخ (SOD Violation): منح صلاحية مدير نظام لمدير تنفيذي تشغيلي دون موافقة CISO."
  },
  // 5. Warehousing
  {
    id: "TRX-WARE-01",
    refNumber: "MAT-2024-0412",
    deptId: "warehousing",
    deptName: "المستودعات والمخزون",
    transType: "إذن صرف مخزون",
    entityName: "مستودع الرياض المركزي - قطع غيار الشاحنات",
    date: "2024-10-18",
    amount: 68000,
    approvedBy: "أمين المستودع (صرف واعتماد ذاتي)",
    description: "صرف 12 إطار شاحنات ثقيلة وقطع غيار هيدروليك دون إرفاق أمر صيانة صادر من إدارة الأسطول",
    status: "مصروف",
    hasAnomaly: true,
    anomalyReason: "صرف مخزوني بدون إذن صيانة معتمد وتوقيع استلام من الورشة المعتمدة؛ غياب الرقابة المزدوجة."
  },
  // 6. Sales & Credit
  {
    id: "TRX-SALES-01",
    refNumber: "SO-2024-9021",
    deptId: "sales",
    deptName: "المبيعات وإدارة الائتمان",
    transType: "سقف ائتمان",
    entityName: "شركة البناء اللوجستية المتطورة",
    date: "2024-10-20",
    amount: 450000,
    approvedBy: "مدير المبيعات التنفيذي",
    description: "تجاوز السقف الائتماني لعميل تجاوز فترة السداد بأكثر من 120 يوماً دون موافقة الإدارة المالية",
    status: "معتمد",
    hasAnomaly: true,
    anomalyReason: "خرق صريح لسياسة الائتمان بمنح تسهيلات إضافية لعميل متعثر مصنف عالي المخاطر دون ضمان بنكي."
  },
  // 7. Facilities & Fleet
  {
    id: "TRX-FAC-01",
    refNumber: "FLT-2024-301",
    deptId: "facilities",
    deptName: "المرافق والأصول والأسطول",
    transType: "أمر صيانة أسطول",
    entityName: "ورشة النجم الذهبي لميكانيكا الشاحنات",
    date: "2024-10-22",
    amount: 38000,
    approvedBy: "مشرف الورشة الخارجية",
    description: "صيانة وتوضيب محرك الشاحنة كود (TRK-44) بعد أن سُجلت لها فاتورة صيانة مماثلة قبل 5 أيام فقط",
    status: "مصروف",
    hasAnomaly: true,
    anomalyReason: "ازدواج فواتير الصيانة (Duplicate Billing) لنفس الشاحنة ونفس القطع في فترة زمنية متقاربة."
  },
  // 8. Capital Projects
  {
    id: "TRX-PROJ-01",
    refNumber: "CAP-2024-012",
    deptId: "projects",
    deptName: "المشاريع الرأسمالية والهندسة",
    transType: "أمر تغييري",
    entityName: "شركة المقاولات الحديثة للتطوير المستودعي",
    date: "2024-10-24",
    amount: 390000,
    approvedBy: "مدير المشاريع الإنشائية",
    description: "أمر تغييري رقم 3 لمشروع مستودعات الخرج التراكمي بنسبة 42% فوق ميزانية العقد المبدئية",
    status: "معتمد",
    hasAnomaly: true,
    anomalyReason: "أمر تغييري يتجاوز 10% من قيمة العقد الأساسي، ملزم بموافقة لجنة المراجعة ومجلس الإدارة نظاماً."
  }
];

// Evidence Vault Multi-Department Document
interface VaultDocument {
  id: string;
  deptId: string;
  title: string;
  type: "فاتورة ضريبية" | "كشف حساب بنكي" | "مراسلة بريد داخلي" | "محضر استلام مستودع GRN" | "لائحة صلاحيات DOA" | "تقرير فني" | "مسير معتمد";
  date: string;
  confidentiality: "سري للغاية" | "داخلي معتمد" | "عام";
  summary: string;
  content: string;
  auditSignificance: string;
}

const MOCK_VAULT_DOCUMENTS: VaultDocument[] = [
  {
    id: "DOC-INV-01",
    deptId: "procurement",
    title: "فاتورة ضريبية رقم 8941 - شركة اليمامة للتبريد",
    type: "فاتورة ضريبية",
    date: "2024-10-03",
    confidentiality: "داخلي معتمد",
    summary: "فاتورة بقيمة 48,500 ريال مقابل صيانة دورية لوحدات التبريد بمستودع الرياض.",
    content: `المورد: شركة اليمامة لحلول التبريد والنقل (س.ت: 1010452119 - الرقم الضريبي: 300452811900003)
العميل: شركة الأمل للمشاريع اللوجستية (س.ت: 1010894210)
رقم الفاتورة: YAM-8941 | التاريخ: 03-10-2024
أمر الشراء المرتبط: PO-2024-0891
القيمة قبل الضريبة: 42,173.91 ريال | ضريبة القيمة المضافة 15%: 6,326.09 ريال
الإجمالي الصافي: 48,500.00 ريال سعودي
الحساب البنكي للتحويل: SA4480000201608010099411 (مصرف الراجحي)
توقيع الاستلام: مؤيد الغامدي (فني التبريد بالمستودع)
ملاحظة المحاسبة: تم السداد بالحوالة البنكية بتاريخ 05-10-2024.`,
    auditSignificance: "تتطابق مع أمر الشراء PO-2024-0891، لكنها تمثل الشطر الأول من صفقة واحدة تم تقسيمها عمداً."
  },
  {
    id: "DOC-INV-02",
    deptId: "procurement",
    title: "فاتورة ضريبية رقم 8945 - شركة اليمامة للتبريد",
    type: "فاتورة ضريبية",
    date: "2024-10-05",
    confidentiality: "داخلي معتمد",
    summary: "فاتورة ثانية لنفس المورد صدرت بعد يومين بقيمة 49,200 ريال لنفس المستودع والمعدات.",
    content: `المورد: شركة اليمامة لحلول التبريد والنقل (س.ت: 1010452119 - الرقم الضريبي: 300452811900003)
العميل: شركة الأمل للمشاريع اللوجستية (س.ت: 1010894210)
رقم الفاتورة: YAM-8945 | التاريخ: 05-10-2024
أمر الشراء المرتبط: PO-2024-0893
القيمة قبل الضريبة: 42,782.61 ريال | ضريبة القيمة المضافة 15%: 6,417.39 ريال
الإجمالي الصافي: 49,200.00 ريال سعودي
الحساب البنكي للتحويل: SA4480000201608010099411 (مصرف الراجحي)
توقيع الاستلام: مؤيد الغامدي (فني التبريد بالمستودع)
ملاحظة المحاسبة: تم السداد بالحوالة البنكية بتاريخ 07-10-2024.`,
    auditSignificance: "دليل ثبوتي قاطع على تجزئة الصفقات لتفادي سقف صلاحية مدير المشتريات (50,000 ريال)."
  },
  {
    id: "DOC-EMAIL-01",
    deptId: "procurement",
    title: "بريد إلكتروني مسرب: من مدير المشتريات إلى مندوب مورد اليمامة",
    type: "مراسلة بريد داخلي",
    date: "2024-10-01",
    confidentiality: "سري للغاية",
    summary: "مراسلة تفيد بطلب تقسيم الفاتورة الإجمالية البالغة 97,700 ريال إلى فاتورتين لعدم الذهاب للرئيس التنفيذي.",
    content: `From: Fahad Al-Otaibi <f.otaibi@alamal-logistics.com>
To: Tariq Yamama <tariq@yamama-cooling.com>
Date: Tue, Oct 1, 2024 at 4:18 PM
Subject: Re: عرض أسعار أعمال صيانة وتبريد المستودعات

أخ طارق،
بخصوص العرض الإجمالي المرسل بقيمة 97,700 ريال؛ إذا رفعته بهذا المبلغ فسيتطلب موافقة الرئيس التنفيذي ولجنة المشتريات وسيستغرق أسبوعين على الأقل.
يرجى إصدار عرضين منفصلين: الأول بقيمة 48,500 ريال بتاريخ الغد، والثاني بقيمة 49,200 ريال بعد يومين مع توزيع بنود الأعمال، وسأقوم باعتماد أوامر الشراء فوراً وصرف الدفعات خلال 48 ساعة.

تحياتي،
فهد العتيبي - مدير إدارة المشتريات والعقود
شركة الأمل للمشاريع اللوجستية`,
    auditSignificance: "دليل إدانة جنائي ورقمي يثبت التعمد والقصد في التحايل على لائحة الحوكمة والصلاحيات."
  },
  {
    id: "DOC-FIN-MEMO",
    deptId: "finance",
    title: "مذكرة تسوية قيد اليومية JV-2024-1102 - توقيع منفرد",
    type: "تقرير فني",
    date: "2024-10-12",
    confidentiality: "سري للغاية",
    summary: "مذكرة تسوية نقدية بقيمة 320,000 ريال مذيلة بعبارة 'تسوية استثنائية بتوجيه شفهي'.",
    content: `مذكرة داخلية - إدارة المحاسبة المالية
إلى: ملف القيود المركزية
الموضوع: تسوية رصيد حساب الذمم المدينة المعلقة لفرع الغربية
المبلغ: 320,000.00 ريال سعودي
البيان: تم إقفال الرصيد بحساب الأرباح والخسائر التشغيلية كتسوية تسوية استثنائية بناءً على مراجعة شفهية.
المرفقات: لا توجد مرفقات معززة مرفقة بالقيد.
توقيع المحاسب: عمر السقاف | تاريخ الاعتماد: 12-10-2024`,
    auditSignificance: "عدم وجود مستندات إثبات محاسبية لقيد بقيمة 320,000 ريال يمثل خرقاً لمعايير المحاسبة والرقابة الداخلية."
  },
  {
    id: "DOC-HR-AUDIT",
    deptId: "hr",
    title: "تقرير مطابقة البصمة البيومترية مع مسير الرواتب - أكتوبر 2024",
    type: "مسير معتمد",
    date: "2024-10-26",
    confidentiality: "داخلي معتمد",
    summary: "تقرير فني يوضح عدم وجود أي بصمة حضور للموظف كود EMP-908 طوال الأشهر الثلاثة الماضية.",
    content: `نظام البصمة والحضور الإلكتروني (ZKTeco Enterprise)
تقرير المطابقة البيومترية - شهر أكتوبر 2024:
الموظف: باسم عبد الرحمن الزهراني | كود: EMP-908
الوظيفة: مشرف مستودع المناولة (جدة)
الراتب الأساسي المحول: 18,500 ريال سعودي | الحساب: بنك ساب
سجل البصمات: 0 سجلات دخول / 0 سجلات خروج طوال الأشهر (أغسطس، سبتمبر، أكتوبر).
إفادة مدير المستودع الميداني: 'لم يشاهد الموظف المذكور في المستودع منذ أكثر من 4 أشهر.'`,
    auditSignificance: "دليل قرينة شبهة الموظف الشبح واختلاس أموال الشركة عبر مسيرات الرواتب المركزية."
  },
  {
    id: "DOC-DOA-01",
    deptId: "procurement",
    title: "مصفوفة تفويض الصلاحيات المالية المعتمدة (DOA Matrix 2024)",
    type: "لائحة صلاحيات DOA",
    date: "2024-01-15",
    confidentiality: "داخلي معتمد",
    summary: "الوثيقة النظامية المعتمدة من مجلس الإدارة لتحديد سقوف الصلاحيات المالية.",
    content: `مصفوفة الصلاحيات المالية والإدارية (DOA Matrix) - شركة الأمل اللوجستية:
المادة (7) - التعاقدات والمشتريات التشغيلية:
- حتى 10,000 ريال: رئيس القسم المختص.
- حتى 50,000 ريال: مدير إدارة المشتريات والعقود.
- من 50,001 إلى 500,000 ريال: الرئيس التنفيذي (CEO).
- ما زاد عن 500,000 ريال: لجنة المراجعة ومجلس الإدارة.

بند الحظر الرقابي الصارم (مادة 7-4):
"يحظر حظراً تاماً تجزئة أي صفقة أو أمر شراء أو عقد خدمات إلى أجزاء متعددة لتفادي مستويات الاعتماد المحددة، وتعتبر أي أوامر شراء تصدر لنفس المورد أو لنفس الغرض خلال فترة 30 يوماً عملية واحدة تخضع لمجموع القيم التراكمية."`,
    auditSignificance: "المعيار الحاكم والملزم (Criteria) الذي يثبت انتهاك المادة (7-4) بمخالفة رقابية جوهرية."
  }
];

// Department Stage Definition (11 stages)
interface DepartmentStageInfo {
  number: number;
  title: string;
  shortTitle: string;
  icon: React.ElementType;
  objective: string;
}

const DEPARTMENT_STAGES_METADATA: DepartmentStageInfo[] = [
  {
    number: 1,
    title: "المرحلة 1: ميثاق ونطاق تفويض مراجعة الإدارة (Charter & Authority)",
    shortTitle: "1. الميثاق والتفويض",
    icon: Landmark,
    objective: "إصدار ميثاق تكليف المراجعة الخاص بالإدارة، تحديد الصلاحيات الممنوحة للمراجع، والتأكد من الاستقلالية التامة."
  },
  {
    number: 2,
    title: "المرحلة 2: المعايير الدولية الحاكمة لعمل الإدارة (International Standards)",
    shortTitle: "2. المعايير الحاكمة",
    icon: Scale,
    objective: "حصر المعايير العالمية المتخصصة التي تحكم نشاط الإدارة وضمان التوافق مع إطار GIAS 2024."
  },
  {
    number: 3,
    title: "المرحلة 3: الدورة التشغيلية المعيارية وفهم بيئة الأعمال (Operational Cycle)",
    shortTitle: "3. دورة الأعمال",
    icon: Workflow,
    objective: "رسم وفهم خطوات الدورة التشغيلية بالتفصيل، وتحديد المدخلات والمخرجات ونقاط التماس مع الإدارات الأخرى."
  },
  {
    number: 4,
    title: "المرحلة 4: سجل المخاطر وسيناريوهات الاحتيال التخصصية (Risk & Fraud Matrix)",
    shortTitle: "4. المخاطر والاحتيال",
    icon: ShieldAlert,
    objective: "تحديد أهم الثغرات التشغيلية ومخططات التلاعب المالي والإداري ورصد علامات الإنذار المبكر (Red Flags)."
  },
  {
    number: 5,
    title: "المرحلة 5: مصفوفة الرقابة والمخاطر وضوابط الفصل بين المهام (RCM & SOD)",
    shortTitle: "5. مصفوفة الرقابة SOD",
    icon: SlidersHorizontal,
    objective: "فحص وتصميم ضوابط الرقابة الوقائية والمانعة، وتطبيق قواعد الفصل الحاسم بين المسؤوليات المتعارضة."
  },
  {
    number: 6,
    title: "المرحلة 6: فحص سجلات نظام AmalERP Pro للإدارة (ERP Live Audit)",
    shortTitle: "6. تدقيق الـ ERP",
    icon: Cpu,
    objective: "استعراض سجلات ومعاملات الإدارة في النظام المحاكي، اكتشاف المخالفات الآلية، وسحب العينات الإحصائية."
  },
  {
    number: 7,
    title: "المرحلة 7: خزنة الأدلة والوثائق الرقمية التخصصية (Evidence Vault)",
    shortTitle: "7. فحص الأدلة والوثائق",
    icon: FolderOpen,
    objective: "فحص المستندات الثبوتية، الفواتير، الإيميلات المسربة، ومطابقتها وفق متطلبات الإثبات المعيارية."
  },
  {
    number: 8,
    title: "المرحلة 8: محاكاة المقابلة الاستقصائية مع مدير الإدارة (Walkthrough Inquiry)",
    shortTitle: "8. المقابلة الاستقصائية",
    icon: MessageCircle,
    objective: "إجراء مقابلة ميدانية حوارية تفاعلية لاختبار الشفافية، ومناقشة الانحرافات واكتشاف التناقضات الميدانية."
  },
  {
    number: 9,
    title: "المرحلة 9: ورقة العمل التوثيقية المكتملة (Working Paper WP Testing)",
    shortTitle: "9. ورقة العمل WP",
    icon: FileText,
    objective: "توثيق إجراءات الفحص، نطاق العينة، واختبارات التصميم والفعالية التشغيلية في ورقة عمل معيارية."
  },
  {
    number: 10,
    title: "المرحلة 10: صياغة الملاحظة الرقابية الخماسية 5 C's (Finding Formulation)",
    shortTitle: "10. الملاحظة الخماسية",
    icon: AlertTriangle,
    objective: "صياغة الملاحظة باحترافية: المعيار، الحالة الواقعية، السبب الجذري، الأثر المالي، والتوصية المصححة."
  },
  {
    number: 11,
    title: "المرحلة 11: التقرير الرقابي النهائي وخطة التصحيح (Executive Reporting)",
    shortTitle: "11. التقرير النهائي",
    icon: Award,
    objective: "إصدار التقرير الرقابي التنفيذي للجنة المراجعة واعتماد خطة العمل التصحيحية واكتساب وسام التميز."
  }
];

export default function VirtualEnterpriseAuditSandbox({
  isOpen,
  onClose,
  onEngagementCompleted,
  initialDepartmentId = "procurement"
}: VirtualEnterpriseAuditSandboxProps) {
  const [activeTab, setActiveTab] = useState<SandboxTab>("department_audit_journey");

  // Selected Department for deep learning journey (16 specialized departments)
  const [selectedDeptId, setSelectedDeptId] = useState<string>(initialDepartmentId);

  // Active stage (1 to 11) inside the departmental learning journey
  const [activeDeptStage, setActiveDeptStage] = useState<number>(1);

  // Completed stages tracker for each department: { [deptId]: Set of stage numbers }
  const [completedDeptStages, setCompletedDeptStages] = useState<Record<string, number[]>>({
    procurement: [1, 2]
  });

  // Selected Vault Doc for Preview
  const [selectedDoc, setSelectedDoc] = useState<VaultDocument | null>(MOCK_VAULT_DOCUMENTS[0]);

  // ERP Search & Filter
  const [erpSearchQuery, setErpSearchQuery] = useState<string>("");
  const [erpDeptFilter, setErpDeptFilter] = useState<string>("all");

  // Capstone Mission State
  const [missionStep, setMissionStep] = useState<number>(1);
  const [flaggedPoNumber, setFlaggedPoNumber] = useState<string>("");
  const [discoveredEvidenceId, setDiscoveredEvidenceId] = useState<string>("");
  const [auditorConclusionText, setAuditorConclusionText] = useState<string>("");
  const [isMissionPassed, setIsMissionPassed] = useState<boolean>(false);

  // Interactive Inquiry Simulator State (Stage 8)
  const [inquiryQuestionIndex, setInquiryQuestionIndex] = useState<number>(0);
  const [inquiryAnswerSelected, setInquiryAnswerSelected] = useState<number | null>(null);

  // Current Department Data
  const currentDeptProfile: DepartmentAuditProfile = useMemo(() => {
    return (
      ENTERPRISE_DEPARTMENTS_DATA.find(d => d.id === selectedDeptId) ||
      ENTERPRISE_DEPARTMENTS_DATA[0]
    );
  }, [selectedDeptId]);

  // Current Department Operational Cycle Data
  const currentDeptCycle: DepartmentOperationalCycle = useMemo(() => {
    return (
      DEPARTMENT_OPERATIONAL_CYCLES[selectedDeptId] ||
      DEPARTMENT_OPERATIONAL_CYCLES["procurement"]
    );
  }, [selectedDeptId]);

  // Progress for current department
  const currentDeptCompletedStages = completedDeptStages[selectedDeptId] || [];
  const deptProgressPercent = Math.round((currentDeptCompletedStages.length / 11) * 100);

  // Mark stage completed
  const handleCompleteCurrentStage = (stageNum: number) => {
    setCompletedDeptStages(prev => {
      const existing = prev[selectedDeptId] || [];
      if (!existing.includes(stageNum)) {
        const next = [...existing, stageNum];
        toast.success(`تم إنجاز المرحلة ${stageNum} لإدارة (${currentDeptProfile.name}) بنجاح!`);
        return { ...prev, [selectedDeptId]: next };
      }
      return prev;
    });

    if (stageNum < 11) {
      setActiveDeptStage(stageNum + 1);
    } else {
      toast.success(`تهانينا! لقد أتممت رحلة التدقيق الكاملة لإدارة ${currentDeptProfile.name}!`);
      if (onEngagementCompleted) {
        onEngagementCompleted();
      }
    }
  };

  // Filtered ERP transactions
  const filteredErpTransactions = useMemo(() => {
    return MOCK_ERP_TRANSACTIONS.filter(t => {
      const matchesDept = erpDeptFilter === "all" || t.deptId === erpDeptFilter;
      const matchesSearch =
        !erpSearchQuery.trim() ||
        t.refNumber.toLowerCase().includes(erpSearchQuery.toLowerCase()) ||
        t.entityName.toLowerCase().includes(erpSearchQuery.toLowerCase()) ||
        t.approvedBy.toLowerCase().includes(erpSearchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(erpSearchQuery.toLowerCase());
      return matchesDept && matchesSearch;
    });
  }, [erpDeptFilter, erpSearchQuery]);

  // Filtered Vault Docs
  const filteredVaultDocs = useMemo(() => {
    return MOCK_VAULT_DOCUMENTS.filter(
      d => erpDeptFilter === "all" || d.deptId === erpDeptFilter || d.deptId === selectedDeptId
    );
  }, [erpDeptFilter, selectedDeptId]);

  // Verify Capstone Mission
  const handleValidateCapstone = () => {
    if (
      (flaggedPoNumber === "PO-2024-0891" || flaggedPoNumber === "PO-2024-0893") &&
      (discoveredEvidenceId === "DOC-INV-02" || discoveredEvidenceId === "DOC-EMAIL-01") &&
      auditorConclusionText.trim().length >= 15
    ) {
      setIsMissionPassed(true);
      toast.success("أحسنت! تم إثبات مخالفة تجزئة أوامر الشراء بالدليل الثبوتي القاطع واعتماد ورقة العمل WP-101!");
      if (onEngagementCompleted) {
        onEngagementCompleted();
      }
    } else {
      toast.error("يرجى مراجعة أمر الشراء المشبوه، واختيار وثيقة الإدانة الصحيحة، وكتابة خلاصة مهنية كافية.");
    }
  };

  // Reset Sandbox Mission
  const handleResetMission = () => {
    setMissionStep(1);
    setFlaggedPoNumber("");
    setDiscoveredEvidenceId("");
    setAuditorConclusionText("");
    setIsMissionPassed(false);
    toast.info("تمت إعادة ضبط المهمة التدريبية بنجاح.");
  };

  return (
    <Dialog open={isOpen} onOpenChange={open => !open && onClose()}>
      <DialogContent className="max-w-6xl w-[96vw] max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-border/80 bg-background shadow-2xl font-sans" dir="rtl">
        
        {/* ===================================================================== */}
        {/* HEADER: COMPANY BRANDING & TOP-LEVEL CONTROLS */}
        {/* ===================================================================== */}
        <div className="bg-gradient-to-r from-card via-card to-primary/10 border-b border-border p-5 sm:p-6 space-y-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
            <div className="space-y-1.5 text-right">
              <div className="flex items-center gap-2.5 flex-wrap">
                <Badge variant="outline" className="border-primary/40 bg-primary/15 text-primary text-xs font-black gap-1.5 px-3 py-1">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>شركة الأمل للمشاريع اللوجستية (Al-Amal Enterprise Co.)</span>
                </Badge>
                <Badge variant="secondary" className="text-xs font-mono font-bold border border-border">
                  سجل تجاري: 1010894210 • شركة مساهمة سعودية مقفلة
                </Badge>
                <Badge variant="outline" className="border-success/40 bg-success/15 text-success text-xs font-bold gap-1 px-2.5 py-0.5">
                  <span>المنشأة التوأمية الرقمية (Digital Twin)</span>
                </Badge>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-foreground flex items-center gap-2.5">
                <Briefcase className="w-6 h-6 text-primary" />
                <span>محاكاة المنشأة الافتراضية الشاملة • تدقيق 16 إدارة متخصصة</span>
              </h2>

              <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
                بيئة تدريب مهنية توأمية متكاملة؛ تمكّنك من ممارسة جميع مراحل رحلة المراجعة الداخلية الـ 11 مرحلة وفق معايير GIAS 2024 على 16 إدارة تشغيلية مع محاكي ERP حي وخزنة وثائق ومقابلات استقصائية.
              </p>
            </div>

            {/* Department Progress Summary Box */}
            <div className="bg-card border border-border p-3.5 rounded-2xl shadow-xs space-y-2 min-w-[240px] text-right shrink-0">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-muted-foreground">إنجاز الإدارة النشطة:</span>
                <span className="text-primary font-mono">{currentDeptCompletedStages.length} / 11 مرحلة</span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500 rounded-full"
                  style={{ width: `${deptProgressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="font-bold text-foreground truncate max-w-[150px]">{currentDeptProfile.name}</span>
                <span className="font-mono text-success font-bold">{deptProgressPercent}%</span>
              </div>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* NAVIGATION TABS */}
          {/* ===================================================================== */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none border-t border-border/70">
            <button
              type="button"
              onClick={() => setActiveTab("department_audit_journey")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap",
                activeTab === "department_audit_journey"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary/70 text-foreground/80 hover:bg-secondary hover:text-foreground"
              )}
            >
              <Workflow className="w-4 h-4 text-warning" />
              <span>رحلة تدقيق الإدارات الـ 16 (11 مرحلة)</span>
              <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0 border-white/20", activeTab === "department_audit_journey" ? "bg-white/20 text-white" : "bg-primary/10 text-primary")}>
                16 إدارة
              </Badge>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("simulated_erp")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap",
                activeTab === "simulated_erp"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary/70 text-foreground/80 hover:bg-secondary hover:text-foreground"
              )}
            >
              <Cpu className="w-4 h-4" />
              <span>نظام AmalERP Pro المحاكي</span>
              <Badge variant="outline" className="text-[10px] bg-success/20 text-success border-success/30 px-1.5 py-0 font-mono">
                Live
              </Badge>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("evidence_vault")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap",
                activeTab === "evidence_vault"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary/70 text-foreground/80 hover:bg-secondary hover:text-foreground"
              )}
            >
              <FolderOpen className="w-4 h-4" />
              <span>مستودع الأدلة والوثائق</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("enterprise_profile")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap",
                activeTab === "enterprise_profile"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary/70 text-foreground/80 hover:bg-secondary hover:text-foreground"
              )}
            >
              <Building2 className="w-4 h-4" />
              <span>الملف المؤسسي والحوكمة (DOA)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("capstone_mission")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap",
                activeTab === "capstone_mission"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary/70 text-foreground/80 hover:bg-secondary hover:text-foreground"
              )}
            >
              <Award className="w-4 h-4 text-warning" />
              <span>المهمة الشاملة (Capstone)</span>
            </button>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* MAIN BODY: ACTIVE TAB CONTENT */}
        {/* ===================================================================== */}
        <div className="p-5 sm:p-6 space-y-6">

          {/* ===================================================================== */}
          {/* TAB 1: 16 SPECIALIZED DEPARTMENTS & 11 LEARNING STAGES JOURNEY */}
          {/* ===================================================================== */}
          {activeTab === "department_audit_journey" && (
            <div className="space-y-6">
              
              {/* 1. 16 SPECIALIZED DEPARTMENTS HORIZONTAL SELECTOR CAROUSEL */}
              <div className="space-y-3 bg-card border border-border p-4 rounded-2xl shadow-xs">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Network className="w-4 h-4 text-primary" />
                    <h3 className="text-sm font-black text-foreground">
                      اختر الإدارة المتخصصة في شركة الأمل (16 إدارة تشغيلية):
                    </h3>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">
                    الإدارة الحالية: <strong className="text-primary">{currentDeptProfile.name}</strong> ({currentDeptProfile.englishName})
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
                  {ENTERPRISE_DEPARTMENTS_DATA.map((dept, idx) => {
                    const isSelected = dept.id === selectedDeptId;
                    const isCompleted = (completedDeptStages[dept.id] || []).length === 11;
                    const stageCount = (completedDeptStages[dept.id] || []).length;

                    return (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => {
                          setSelectedDeptId(dept.id);
                          setErpDeptFilter(dept.id);
                          setActiveDeptStage(1);
                        }}
                        className={cn(
                          "flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer relative",
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/30 font-bold"
                            : "bg-secondary/40 border-border/80 text-foreground hover:bg-secondary hover:border-primary/40"
                        )}
                        title={`${dept.name} (${dept.category})`}
                      >
                        {isCompleted && (
                          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-success text-success-foreground text-[9px]">
                            ✓
                          </span>
                        )}
                        <span className="text-xs font-mono font-bold opacity-75">#{idx + 1}</span>
                        <span className="text-xs font-black truncate w-full mt-1">
                          {dept.name.split(" ")[1] || dept.name}
                        </span>
                        <span className="text-[10px] opacity-70 truncate w-full">
                          {dept.category.split(" ")[0]}
                        </span>
                        {stageCount > 0 && (
                          <span className={cn("text-[9px] font-mono mt-1 px-1 rounded", isSelected ? "bg-white/20 text-white" : "text-primary font-bold")}>
                            {stageCount}/11
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. SELECTED DEPARTMENT DOSSIER HEADER */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-gradient-to-r from-card via-card to-primary/5 border border-border">
                <div className="space-y-1 md:col-span-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                      {currentDeptProfile.category}
                    </Badge>
                    <Badge variant="secondary" className="text-xs font-mono">
                      كود الدورة: {currentDeptCycle.cycleCode}
                    </Badge>
                  </div>
                  <h4 className="text-lg font-black text-foreground">
                    {currentDeptProfile.name}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {currentDeptProfile.scopeSummary}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 space-y-1">
                  <span className="text-[11px] text-muted-foreground font-bold">الأهمية الاستراتيجية:</span>
                  <p className="text-xs text-foreground font-semibold line-clamp-3">
                    {currentDeptProfile.importanceInCorporates}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 space-y-1">
                  <span className="text-[11px] text-muted-foreground font-bold">مؤشرات الأداء والمعايير:</span>
                  <div className="text-xs space-y-0.5">
                    <div className="text-foreground font-bold truncate">
                      {currentDeptCycle.internationalStandards[0]?.name || "معايير IIA Global 2024"}
                    </div>
                    <div className="text-muted-foreground font-mono text-[11px]">
                      KPI: {currentDeptCycle.standardKpis[0]?.metric || "معدل الالتزام الرقابي"}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. 11-STAGE INTERACTIVE STEPPER FOR THIS DEPARTMENT */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <h3 className="text-base font-black text-foreground">
                      مراحل رحلة التدقيق الـ 11 لإدارة ({currentDeptProfile.name}):
                    </h3>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    انقر على أي مرحلة لاستعراض وتطبيق العمل الميداني التفاعلي
                  </span>
                </div>

                {/* Stages Ribbon Buttons (1 to 11) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                  {DEPARTMENT_STAGES_METADATA.map(stage => {
                    const isActive = activeDeptStage === stage.number;
                    const isDone = currentDeptCompletedStages.includes(stage.number);
                    const StageIcon = stage.icon;

                    return (
                      <button
                        key={stage.number}
                        type="button"
                        onClick={() => setActiveDeptStage(stage.number)}
                        className={cn(
                          "flex items-center gap-2 p-2.5 rounded-xl border text-right transition-all cursor-pointer relative",
                          isActive
                            ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/30 font-bold"
                            : isDone
                            ? "bg-success/10 border-success/30 text-success hover:bg-success/20 font-bold"
                            : "bg-card border-border text-foreground hover:bg-secondary"
                        )}
                      >
                        <StageIcon className={cn("w-4 h-4 shrink-0", isActive ? "text-primary-foreground" : isDone ? "text-success" : "text-primary")} />
                        <span className="text-xs font-black truncate">{stage.shortTitle}</span>
                        {isDone && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mr-auto" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* 4. ACTIVE STAGE DEEP-DIVE PEDAGOGICAL WORKBENCH */}
                <Card className="border-2 border-primary/30 shadow-md overflow-hidden">
                  <CardHeader className="bg-secondary/40 border-b border-border/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1 text-right">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                          المرحلة {activeDeptStage} من 11
                        </Badge>
                        <Badge variant="secondary" className="text-xs font-mono font-bold">
                          {currentDeptProfile.name}
                        </Badge>
                      </div>
                      <CardTitle className="text-base sm:text-lg font-black text-foreground">
                        {DEPARTMENT_STAGES_METADATA[activeDeptStage - 1].title}
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-sm text-muted-foreground">
                        {DEPARTMENT_STAGES_METADATA[activeDeptStage - 1].objective}
                      </CardDescription>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleCompleteCurrentStage(activeDeptStage)}
                      className="bg-success text-success-foreground hover:bg-success/90 font-bold text-xs gap-1.5 h-9 rounded-xl px-4 shrink-0 shadow-xs cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{currentDeptCompletedStages.includes(activeDeptStage) ? "تم اعتماد المرحلة ✓" : "اعتماد إنجاز المرحلة"}</span>
                    </Button>
                  </CardHeader>

                  <CardContent className="p-4 sm:p-6 space-y-5 text-right">
                    
                    {/* STAGE 1: CHARTER & AUTHORITY */}
                    {activeDeptStage === 1 && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2">
                          <h5 className="text-sm font-bold text-foreground flex items-center gap-2">
                            <Landmark className="w-4 h-4 text-primary" />
                            <span>ميثاق تكليف مهمة المراجعة الداخلية لإدارة ({currentDeptProfile.name})</span>
                          </h5>
                          <p className="text-xs text-foreground/80 leading-relaxed">
                            بموجب الصلاحيات المخولة للإدارة العامة للمراجعة الداخلية من لجنة المراجعة ومجلس إدارة شركة الأمل اللوجستية، يُكلّف فريق المراجعة بتنفيذ الفحص الشامل للعمليات، السجلات، النظم الرقابية، ومصفوفة الصلاحيات الخاصة بالإدارة عن السنة المالية الحالية.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                            <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5" /> الصلاحيات المخولة:
                            </span>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              الاطلاع غير المقيد على جميع السجلات المحاسبية والتعاقدية، مستودعات البيانات، وحق مقابلة جميع الموظفين.
                            </p>
                          </div>
                          <div className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                            <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                              <Scale className="w-3.5 h-3.5" /> الاستقلالية والموضوعية:
                            </span>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              التزام كامل بمعيار GIAS 2024 (المجال الثاني: الأخلاقيات والمهنية) دون تولي أي مسؤوليات تنفيذية بالإدارة.
                            </p>
                          </div>
                          <div className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                            <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                              <Target className="w-3.5 h-3.5" /> نطاق الفحص الميداني:
                            </span>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              فحص الالتزام بالسياسات والإجراءات، كفاءة العمليات، فحص الـ ERP، وموثوقية التقارير الصادرة.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STAGE 2: INTERNATIONAL STANDARDS */}
                    {activeDeptStage === 2 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h5 className="text-sm font-bold text-foreground flex items-center gap-2">
                            <Scale className="w-4 h-4 text-primary" />
                            <span>المعايير الدولية المعيارية الحاكمة لعمليات {currentDeptProfile.name}:</span>
                          </h5>
                          <Badge variant="outline" className="text-xs font-mono">
                            IIA GIAS 2024 Alignment
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {currentDeptCycle.internationalStandards.map((std, i) => (
                            <div key={i} className="p-3.5 rounded-xl bg-card border border-border space-y-1.5 shadow-2xs">
                              <div className="flex items-center justify-between">
                                <Badge variant="secondary" className="text-xs font-mono font-bold text-primary">
                                  {std.code}
                                </Badge>
                                <span className="text-[11px] text-muted-foreground font-semibold">{std.issuer}</span>
                              </div>
                              <h6 className="text-xs font-bold text-foreground">{std.name}</h6>
                              <p className="text-xs text-muted-foreground leading-relaxed">{std.scope}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STAGE 3: OPERATIONAL CYCLE */}
                    {activeDeptStage === 3 && (
                      <div className="space-y-4">
                        <div className="p-3.5 rounded-xl bg-secondary/50 border border-border space-y-1.5">
                          <div className="flex items-center justify-between">
                            <h5 className="text-sm font-black text-foreground">
                              {currentDeptCycle.cycleName} ({currentDeptCycle.cycleCode})
                            </h5>
                            <Badge variant="outline" className="text-xs text-primary font-bold">
                              {currentDeptCycle.steps.length} خطوات تشغيلية
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {currentDeptCycle.overview}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-bold text-foreground">تسلسل خطوات الدورة التشغيلية المعيارية:</span>
                          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                            {currentDeptCycle.steps.map(step => (
                              <div key={step.stepNumber} className="p-3 rounded-xl bg-card border border-border/80 flex items-start gap-3">
                                <span className="flex h-6 w-6 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold items-center justify-center shrink-0 mt-0.5">
                                  {step.stepNumber}
                                </span>
                                <div className="space-y-1 text-xs flex-1">
                                  <div className="flex items-center justify-between">
                                    <strong className="text-foreground">{step.title}</strong>
                                    <span className="text-muted-foreground font-semibold">{step.responsibleRole}</span>
                                  </div>
                                  <p className="text-muted-foreground">{step.objective}</p>
                                  <div className="pt-1 flex items-center gap-2 text-[11px] text-primary">
                                    <span>الضابط الرقابي الحاسم:</span>
                                    <strong className="text-foreground/90">{step.keyControlPoint}</strong>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STAGE 4: RISK & FRAUD MATRIX */}
                    {activeDeptStage === 4 && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <h5 className="text-sm font-bold text-foreground flex items-center gap-2">
                            <ShieldAlert className="w-4 h-4 text-destructive" />
                            <span>أبرز الثغرات التشغيلية والمخاطر الحرجة في {currentDeptProfile.name}:</span>
                          </h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {currentDeptProfile.keyVulnerabilities.map((vuln, i) => (
                              <div key={i} className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-foreground">{vuln.title}</span>
                                  <Badge variant="outline" className={cn("text-[10px]", vuln.impactLevel === "حرج" ? "border-destructive text-destructive bg-destructive/10" : "border-warning text-warning bg-warning/10")}>
                                    {vuln.impactLevel}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground">{vuln.description}</p>
                                <div className="text-[11px] text-primary pt-1 border-t border-border/60">
                                  <strong>السبب الجذري:</strong> {vuln.rootCause}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {currentDeptProfile.topFraudSchemes.length > 0 && (
                          <div className="p-3.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-2">
                            <h6 className="text-xs font-black text-destructive flex items-center gap-2">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span>مخطط الاحتيال الأكثر تكراراً: {currentDeptProfile.topFraudSchemes[0].title}</span>
                            </h6>
                            <p className="text-xs text-foreground/80">
                              {currentDeptProfile.topFraudSchemes[0].mechanism}
                            </p>
                            <div className="flex items-center gap-2 text-xs flex-wrap pt-1 text-muted-foreground">
                              <span className="font-bold text-foreground">مؤشرات الإنذار المبكر (Red Flags):</span>
                              {currentDeptProfile.topFraudSchemes[0].redFlags.slice(0, 2).map((rf, rIdx) => (
                                <Badge key={rIdx} variant="secondary" className="text-[11px]">
                                  {rf}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* STAGE 5: RCM & SOD */}
                    {activeDeptStage === 5 && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <h5 className="text-sm font-bold text-foreground flex items-center gap-2">
                            <SlidersHorizontal className="w-4 h-4 text-primary" />
                            <span>مصفوفة الفصل بين المهام المتعارضة (Segregation of Duties - SOD):</span>
                          </h5>
                          <div className="space-y-2">
                            {currentDeptCycle.segregationOfDuties.map((sod, idx) => (
                              <div key={idx} className="p-3 rounded-xl bg-card border border-border flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs">
                                <div className="space-y-0.5">
                                  <strong className="text-foreground">{sod.rule}</strong>
                                  <p className="text-muted-foreground">{sod.riskIfNotApplied}</p>
                                </div>
                                <Badge variant="outline" className="text-[10px] border-primary/30 text-primary shrink-0 self-start md:self-center font-mono">
                                  {sod.internationalBenchmark}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-secondary/40 border border-border space-y-2">
                          <h6 className="text-xs font-bold text-foreground">قائمة التحقق الرقابية المعتمدة (Control Checklist):</h6>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            {currentDeptProfile.auditChecklist.slice(0, 4).map(chk => (
                              <div key={chk.itemNumber} className="p-2.5 rounded-lg bg-card border border-border/70 space-y-1">
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-mono text-primary font-bold">{chk.itemNumber}</span>
                                  <span className="text-muted-foreground truncate max-w-[140px]">{chk.governingCriteria}</span>
                                </div>
                                <p className="text-foreground/90 font-semibold">{chk.controlRequirement}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STAGE 6: ERP AUDIT & LIVE SAMPLING */}
                    {activeDeptStage === 6 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <h5 className="text-sm font-bold text-foreground flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-primary" />
                            <span>معاملات نظام AmalERP Pro لإدارة ({currentDeptProfile.name}):</span>
                          </h5>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setActiveTab("simulated_erp");
                              setErpDeptFilter(selectedDeptId);
                            }}
                            className="text-xs font-bold h-8 gap-1.5 text-primary border-primary/30 hover:bg-primary/10"
                          >
                            <span>فتح شاشة الـ ERP الكاملة</span>
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>

                        <div className="border border-border rounded-xl overflow-hidden bg-card">
                          <table className="w-full text-xs text-right">
                            <thead className="bg-secondary/70 border-b border-border text-muted-foreground font-bold">
                              <tr>
                                <th className="p-2.5">رقم المعاملة</th>
                                <th className="p-2.5">نوع المعاملة</th>
                                <th className="p-2.5">الطرف المستفيد</th>
                                <th className="p-2.5">المبلغ</th>
                                <th className="p-2.5">المعتمد</th>
                                <th className="p-2.5">الحالة الرقابية</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60">
                              {MOCK_ERP_TRANSACTIONS.filter(t => t.deptId === selectedDeptId).concat(
                                MOCK_ERP_TRANSACTIONS.filter(t => t.deptId !== selectedDeptId).slice(0, 2)
                              ).slice(0, 4).map(trx => (
                                <tr key={trx.id} className={cn("hover:bg-secondary/40", trx.hasAnomaly && "bg-destructive/5")}>
                                  <td className="p-2.5 font-mono font-bold text-primary">{trx.refNumber}</td>
                                  <td className="p-2.5">{trx.transType}</td>
                                  <td className="p-2.5 font-semibold text-foreground">{trx.entityName}</td>
                                  <td className="p-2.5 font-mono font-bold">{trx.amount.toLocaleString()} ريال</td>
                                  <td className="p-2.5 text-muted-foreground">{trx.approvedBy}</td>
                                  <td className="p-2.5">
                                    {trx.hasAnomaly ? (
                                      <Badge variant="outline" className="border-destructive/40 text-destructive bg-destructive/10 text-[10px]">
                                        مؤشر خطر رقابي
                                      </Badge>
                                    ) : (
                                      <Badge variant="outline" className="border-success/40 text-success bg-success/10 text-[10px]">
                                        مطابق
                                      </Badge>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* STAGE 7: EVIDENCE VAULT */}
                    {activeDeptStage === 7 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h5 className="text-sm font-bold text-foreground flex items-center gap-2">
                            <FolderOpen className="w-4 h-4 text-primary" />
                            <span>الأدلة والوثائق الثبوتية الرقمية لإدارة ({currentDeptProfile.name}):</span>
                          </h5>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setActiveTab("evidence_vault");
                              setErpDeptFilter(selectedDeptId);
                            }}
                            className="text-xs font-bold h-8 gap-1.5 text-primary border-primary/30 hover:bg-primary/10"
                          >
                            <span>استعراض الخزنة الشاملة</span>
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {filteredVaultDocs.slice(0, 2).map(doc => (
                            <div key={doc.id} className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                              <div className="flex items-center justify-between">
                                <Badge variant="secondary" className="text-[11px] font-bold">
                                  {doc.type}
                                </Badge>
                                <span className="text-[10px] font-mono text-muted-foreground">{doc.date}</span>
                              </div>
                              <h6 className="text-xs font-bold text-foreground">{doc.title}</h6>
                              <p className="text-xs text-muted-foreground line-clamp-2">{doc.summary}</p>
                              <div className="p-2 rounded-lg bg-secondary/50 text-[11px] text-primary font-semibold">
                                <strong>الأهمية الرقابية:</strong> {doc.auditSignificance}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STAGE 8: WALKTHROUGH INQUIRY SIMULATOR */}
                    {activeDeptStage === 8 && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-card border border-border space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MessageCircle className="w-4 h-4 text-primary" />
                              <h5 className="text-sm font-black text-foreground">
                                المقابلة الاستقصائية مع مدير إدارة ({currentDeptProfile.name}):
                              </h5>
                            </div>
                            <Badge variant="outline" className="text-xs text-primary font-mono">
                              Inquiry Simulation
                            </Badge>
                          </div>

                          <div className="p-3.5 rounded-xl bg-secondary/50 border border-border/70 space-y-2">
                            <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5" /> سؤال المراجع الداخلي:
                            </span>
                            <p className="text-xs sm:text-sm font-semibold text-foreground">
                              "كيف تتحققون من مطابقة الصفقات والمعاملات لسقف الصلاحيات المعتمد باللائحة، وما الإجراء المتبع عند تكرار طلبات نفس المورد خلال 30 يوماً؟"
                            </p>
                          </div>

                          <div className="space-y-2">
                            <span className="text-xs font-bold text-muted-foreground">خيارات تقييم إفادة مدير الإدارة:</span>
                            <div className="space-y-2">
                              {[
                                { text: "إفادة غير مقنعة: يدعي وجود استثناءات شفهية من الإدارة التنفيذية دون وجود محضر تفويض رسمي.", rating: "شبهة تلاعب", isCorrect: true },
                                { text: "إفادة نظامية: يقدم سجل التدقيق الآلي من نظام ERP مع توقيعات لجنة الاعتماد المسبقة.", rating: "مطابق نظاماً", isCorrect: false }
                              ].map((opt, oIdx) => (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => {
                                    setInquiryAnswerSelected(oIdx);
                                    if (opt.isCorrect) {
                                      toast.success("تحليل استقصائي متميز! تم كشف التناقض بين الإفادة الشفهية ولائحة الصلاحيات.");
                                    }
                                  }}
                                  className={cn(
                                    "w-full p-3 rounded-xl border text-right text-xs transition-all cursor-pointer flex items-center justify-between gap-3",
                                    inquiryAnswerSelected === oIdx
                                      ? "bg-primary/10 border-primary text-foreground font-bold shadow-xs"
                                      : "bg-card border-border hover:bg-secondary text-foreground"
                                  )}
                                >
                                  <span>{opt.text}</span>
                                  <Badge variant="outline" className={cn("text-[10px]", opt.isCorrect ? "text-destructive border-destructive" : "text-success border-success")}>
                                    {opt.rating}
                                  </Badge>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STAGE 9: WORKING PAPER (WP) */}
                    {activeDeptStage === 9 && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-card border border-border space-y-3">
                          <div className="flex items-center justify-between border-b border-border pb-2.5">
                            <div>
                              <span className="text-xs font-mono font-bold text-primary">{currentDeptProfile.workpaperExample.refNumber}</span>
                              <h5 className="text-sm font-black text-foreground">{currentDeptProfile.workpaperExample.title}</h5>
                            </div>
                            <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/30 font-bold">
                              ورقة عمل مكتملة الفحص
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div className="p-2.5 rounded-lg bg-secondary/50 space-y-0.5">
                              <span className="font-bold text-muted-foreground">هدف الاختبار:</span>
                              <p className="text-foreground">{currentDeptProfile.workpaperExample.objective}</p>
                            </div>
                            <div className="p-2.5 rounded-lg bg-secondary/50 space-y-0.5">
                              <span className="font-bold text-muted-foreground">حجم ونطاق العينة:</span>
                              <p className="text-foreground">{currentDeptProfile.workpaperExample.sampleScope}</p>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-secondary/30 border border-border text-xs space-y-1">
                            <span className="font-bold text-primary">منهجية الفحص الميداني:</span>
                            <p className="text-foreground/90 leading-relaxed">{currentDeptProfile.workpaperExample.testingMethodology}</p>
                          </div>

                          <div className="p-3 rounded-xl bg-destructive/5 border border-destructive/20 text-xs space-y-1">
                            <span className="font-bold text-destructive">ملخص النتائج الميدانية:</span>
                            <p className="text-foreground/90 leading-relaxed">{currentDeptProfile.workpaperExample.findingsSummary}</p>
                          </div>

                          <div className="p-3 rounded-xl bg-success/10 border border-success/30 text-xs space-y-1">
                            <span className="font-bold text-success">خلاصة ورأي المراجع الداخلي:</span>
                            <p className="text-foreground font-semibold leading-relaxed">{currentDeptProfile.workpaperExample.auditConclusion}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STAGE 10: 5 C'S FINDING LAB */}
                    {activeDeptStage === 10 && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-card border border-border space-y-3">
                          <div className="flex items-center justify-between">
                            <h5 className="text-sm font-black text-foreground flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-warning" />
                              <span>صياغة الملاحظة الرقابية الخماسية وفق معيار IIA GIAS 2024:</span>
                            </h5>
                            <Badge variant="secondary" className="text-xs font-mono">
                              The 5 C's Methodology
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                              <strong className="text-primary">1. المعيار الحاكم (Criteria):</strong>
                              <p className="text-muted-foreground">لائحة الصلاحيات DOA المعتمدة والمعايير المهنية التي تمنع التجاوز أو التجزئة.</p>
                            </div>
                            <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                              <strong className="text-destructive">2. الحالة الواقعية (Condition):</strong>
                              <p className="text-muted-foreground">{currentDeptProfile.caseStudy.problemScenario}</p>
                            </div>
                            <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                              <strong className="text-warning">3. السبب الجذري (Cause):</strong>
                              <p className="text-muted-foreground">{currentDeptProfile.caseStudy.auditInvestigation}</p>
                            </div>
                            <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                              <strong className="text-destructive">4. الأثر والمخاطر (Consequence):</strong>
                              <p className="text-muted-foreground">هدر السيولة وتعريض الشركة لمخاطر فساد مالي وتضارب مصالح دون رقابة.</p>
                            </div>
                          </div>

                          <div className="p-3.5 rounded-xl bg-success/10 border border-success/30 text-xs space-y-1.5">
                            <strong className="text-success flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5" /> 5. التوصية العلاجية المصححة (Corrective Action):
                            </strong>
                            <p className="text-foreground font-semibold leading-relaxed">
                              {currentDeptProfile.caseStudy.correctiveAction}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STAGE 11: EXECUTIVE REPORTING */}
                    {activeDeptStage === 11 && (
                      <div className="space-y-4">
                        <div className="p-5 rounded-2xl bg-gradient-to-r from-card via-card to-success/10 border-2 border-success/40 space-y-3">
                          <div className="flex items-center justify-between border-b border-border pb-3">
                            <div className="space-y-1">
                              <Badge variant="outline" className="border-success/40 bg-success/15 text-success text-xs font-bold gap-1">
                                <Award className="w-3.5 h-3.5" />
                                <span>تقرير المراجعة الداخلية النهائي المعتمد</span>
                              </Badge>
                              <h5 className="text-base font-black text-foreground">
                                التقرير الرقابي التنفيذي للجنة المراجعة عن مراجعة ({currentDeptProfile.name})
                              </h5>
                            </div>
                            <div className="text-left font-mono text-xs text-muted-foreground">
                              <span>التاريخ: {new Date().toLocaleDateString('ar-SA')}</span>
                            </div>
                          </div>

                          <p className="text-xs text-foreground/85 leading-relaxed">
                            تم فحص العمليات والضوابط الرقابية لإدارة <strong>{currentDeptProfile.name}</strong> بشركة الأمل للمشاريع اللوجستية وفق إطار المعايير الدولية الحديثة GIAS 2024. وقد أظهرت نتائج الفحص وجود فرص تحسين جوهرية في ضبط الصلاحيات والتحقق المسبق من المعاملات، وتم الاتفاق مع الإدارة المعنية على خطة العمل التصحيحية.
                          </p>

                          <div className="p-3 rounded-xl bg-card border border-border flex items-center justify-between text-xs">
                            <div>
                              <span className="text-muted-foreground">الأثر الإيجابي لتطبيق التوصيات:</span>
                              <p className="font-bold text-success">{currentDeptProfile.caseStudy.businessOutcome}</p>
                            </div>
                            <Badge variant="outline" className="border-success text-success bg-success/10 font-bold">
                              معتمد من رئيس المراجعة
                            </Badge>
                          </div>
                        </div>
                      </div>
                    )}

                  </CardContent>
                </Card>
              </div>

            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 2: SIMULATED ERP SYSTEM (AmalERP Pro) */}
          {/* ===================================================================== */}
          {activeTab === "simulated_erp" && (
            <div className="space-y-5">
              <div className="bg-card border border-border p-4 rounded-2xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-base font-black text-foreground flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-primary" />
                      <span>نظام AmalERP Pro - قاعدة بيانات المعاملات اللحظية الموحدة</span>
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      استعرض المعاملات التشغيلية الحية، وصفي حسب الإدارة ونوع المعاملة لاكتشاف الانحرافات وسحب العينات.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="relative w-64">
                      <Search className="w-3.5 h-3.5 absolute right-3 top-3 text-muted-foreground" />
                      <Input
                        type="text"
                        value={erpSearchQuery}
                        onChange={e => setErpSearchQuery(e.target.value)}
                        placeholder="بحث بالرقم، المورد، المعتمد..."
                        className="pr-8 h-9 text-xs rounded-xl"
                      />
                    </div>

                    <select
                      value={erpDeptFilter}
                      onChange={e => setErpDeptFilter(e.target.value)}
                      className="h-9 px-3 text-xs rounded-xl border border-border bg-card text-foreground font-bold cursor-pointer"
                    >
                      <option value="all">كافة الإدارات (16 إدارة)</option>
                      {ENTERPRISE_DEPARTMENTS_DATA.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Transactions Table */}
                <div className="border border-border rounded-xl overflow-hidden">
                  <table className="w-full text-xs text-right">
                    <thead className="bg-secondary/70 border-b border-border text-muted-foreground font-bold">
                      <tr>
                        <th className="p-3">رقم المعاملة</th>
                        <th className="p-3">الإدارة المعنية</th>
                        <th className="p-3">نوع العملية</th>
                        <th className="p-3">الطرف المستفيد / الحساب</th>
                        <th className="p-3">التاريخ</th>
                        <th className="p-3">المبلغ</th>
                        <th className="p-3">المعتمد</th>
                        <th className="p-3">الحالة الرقابية</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredErpTransactions.map(trx => (
                        <tr key={trx.id} className={cn("hover:bg-secondary/40 transition-colors", trx.hasAnomaly && "bg-destructive/5")}>
                          <td className="p-3 font-mono font-bold text-primary">{trx.refNumber}</td>
                          <td className="p-3 font-semibold text-foreground">{trx.deptName}</td>
                          <td className="p-3">
                            <Badge variant="outline" className="text-[10px] font-bold">
                              {trx.transType}
                            </Badge>
                          </td>
                          <td className="p-3 font-bold text-foreground">{trx.entityName}</td>
                          <td className="p-3 font-mono text-muted-foreground">{trx.date}</td>
                          <td className="p-3 font-mono font-bold text-foreground">
                            {trx.amount > 0 ? `${trx.amount.toLocaleString()} ريال` : "-"}
                          </td>
                          <td className="p-3 text-muted-foreground">{trx.approvedBy}</td>
                          <td className="p-3">
                            {trx.hasAnomaly ? (
                              <Badge variant="outline" className="border-destructive/40 bg-destructive/10 text-destructive text-[10px] font-bold">
                                تنبيه رقابي حرج
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-[10px] font-bold">
                                مطابق
                              </Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 3: EVIDENCE VAULT */}
          {/* ===================================================================== */}
          {activeTab === "evidence_vault" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-foreground flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-primary" />
                    <span>فهرس المستندات الرقمية:</span>
                  </h4>
                  <Badge variant="secondary" className="text-xs font-mono">
                    {filteredVaultDocs.length} وثائق
                  </Badge>
                </div>

                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                  {filteredVaultDocs.map(doc => {
                    const isSelected = selectedDoc?.id === doc.id;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setSelectedDoc(doc)}
                        className={cn(
                          "w-full p-3 rounded-xl border text-right transition-all cursor-pointer space-y-1.5",
                          isSelected
                            ? "bg-primary/10 border-primary text-foreground shadow-xs font-bold"
                            : "bg-card border-border hover:bg-secondary text-foreground"
                        )}
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
                            {doc.type}
                          </Badge>
                          <span className="font-mono text-muted-foreground">{doc.date}</span>
                        </div>
                        <h5 className="text-xs font-bold truncate">{doc.title}</h5>
                        <p className="text-[11px] text-muted-foreground line-clamp-2">{doc.summary}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Document Preview Pane */}
              <div className="lg:col-span-7">
                {selectedDoc ? (
                  <div className="p-4 rounded-2xl bg-card border border-border space-y-3 shadow-xs">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div>
                        <Badge variant="secondary" className="text-xs font-bold text-primary">
                          {selectedDoc.type}
                        </Badge>
                        <h4 className="text-sm font-black text-foreground mt-1">{selectedDoc.title}</h4>
                      </div>
                      <Badge variant="outline" className={cn("text-xs font-bold", selectedDoc.confidentiality === "سري للغاية" ? "border-destructive text-destructive bg-destructive/10" : "border-border")}>
                        {selectedDoc.confidentiality}
                      </Badge>
                    </div>

                    <div className="p-3 rounded-xl bg-secondary/50 text-xs font-mono leading-relaxed whitespace-pre-wrap max-h-80 overflow-y-auto border border-border/80">
                      {selectedDoc.content}
                    </div>

                    <div className="p-3 rounded-xl bg-success/10 border border-success/30 text-xs space-y-1">
                      <strong className="text-success flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> الأهمية والدلالة الرقابية:
                      </strong>
                      <p className="text-foreground leading-relaxed">{selectedDoc.auditSignificance}</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground text-xs">
                    اختر وثيقة من القائمة لمعاينتها
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 4: ENTERPRISE PROFILE & DOA */}
          {/* ===================================================================== */}
          {activeTab === "enterprise_profile" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-card border border-border space-y-1.5">
                  <span className="text-xs text-muted-foreground font-bold">الكيان ورأس المال:</span>
                  <h4 className="text-base font-black text-foreground">شركة مساهمة مقفلة (120 مليون ريال)</h4>
                  <p className="text-xs text-muted-foreground">مقرها الرياض ولديها 4 فروع لوجستية ومستودعات مركزية بالمملكة.</p>
                </div>
                <div className="p-4 rounded-2xl bg-card border border-border space-y-1.5">
                  <span className="text-xs text-muted-foreground font-bold">الهيكل التنظيمي:</span>
                  <h4 className="text-base font-black text-foreground">16 إدارة تشغيلية متخصصة</h4>
                  <p className="text-xs text-muted-foreground">يقودها الرئيس التنفيذي ولجنة المراجعة المنبثقة من مجلس الإدارة.</p>
                </div>
                <div className="p-4 rounded-2xl bg-card border border-border space-y-1.5">
                  <span className="text-xs text-muted-foreground font-bold">القوى العاملة والأسطول:</span>
                  <h4 className="text-base font-black text-foreground">485 موظفاً • 240 شاحنة نقل</h4>
                  <p className="text-xs text-muted-foreground">شبكة لوجستية تغطي سلاسل الإمداد والتخزين الجاف والمبرد.</p>
                </div>
              </div>

              {/* DOA Matrix */}
              <div className="p-4 rounded-2xl bg-card border border-border space-y-3">
                <h4 className="text-sm font-black text-foreground flex items-center gap-2">
                  <Scale className="w-4 h-4 text-primary" />
                  <span>مصفوفة الصلاحيات المالية المعتمدة (DOA Matrix 2024):</span>
                </h4>

                <div className="border border-border rounded-xl overflow-hidden">
                  <table className="w-full text-xs text-right">
                    <thead className="bg-secondary/70 border-b border-border text-muted-foreground font-bold">
                      <tr>
                        <th className="p-3">المستوى الإداري</th>
                        <th className="p-3">سقف الاعتماد المالي</th>
                        <th className="p-3">النطاق التشغيلي</th>
                        <th className="p-3">الضابط الرقابي الحاكم</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      <tr>
                        <td className="p-3 font-bold text-foreground">مدير المشتريات والعقود (فهد العتيبي)</td>
                        <td className="p-3 font-mono font-bold text-primary">حتى 50,000 ريال</td>
                        <td className="p-3">المشتريات الروتينية وقطع الغيار ومستلزمات المستودعات</td>
                        <td className="p-3 text-muted-foreground">حظر تجزئة الصفقات لتفادي السقف الأعلى</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-foreground">الرئيس التنفيذي (سلطان الراشد)</td>
                        <td className="p-3 font-mono font-bold text-primary">من 50,001 إلى 500,000 ريال</td>
                        <td className="p-3">كافة العقود التشغيلية الرأسمالية وشراء الوقود والصيانة الكبرى</td>
                        <td className="p-3 text-muted-foreground">وجود 3 عروض أسعار وتحليل فني معتمد</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-foreground">لجنة المراجعة ومجلس الإدارة</td>
                        <td className="p-3 font-mono font-bold text-success font-bold">ما زاد عن 500,000 ريال</td>
                        <td className="p-3">شراء الشاحنات، عقود المستودعات طويلة الأجل، والتمويل البنكي</td>
                        <td className="p-3 text-muted-foreground">قرار مجلس إدارة موقع بالإجماع</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 5: CAPSTONE INTEGRATED MISSION */}
          {/* ===================================================================== */}
          {activeTab === "capstone_mission" && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-card border border-border space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3 flex-wrap gap-2">
                  <div className="space-y-1">
                    <Badge variant="outline" className="border-warning/40 bg-warning/15 text-foreground text-xs font-black gap-1.5 px-3 py-1">
                      <Award className="w-3.5 h-3.5 text-warning" />
                      <span>المهمة الميدانية الشاملة (Capstone Audit Mission)</span>
                    </Badge>
                    <h3 className="text-base font-black text-foreground">
                      قضية تجزئة أوامر الشراء والالتفاف على صلاحيات لجنة المراجعة
                    </h3>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleResetMission}
                    className="text-xs text-muted-foreground hover:text-foreground h-8"
                  >
                    <RotateCcw className="w-3.5 h-3.5 ml-1" /> إعادة ضبط المهمة
                  </Button>
                </div>

                {/* Form to submit finding */}
                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-foreground">1. حدد أمر الشراء المخالف من نظام ERP:</label>
                      <select
                        value={flaggedPoNumber}
                        onChange={e => setFlaggedPoNumber(e.target.value)}
                        className="w-full h-9 px-3 rounded-xl border border-border bg-card text-foreground font-mono"
                      >
                        <option value="">-- اختر أمر الشراء المشبوه --</option>
                        <option value="PO-2024-0891">PO-2024-0891 (شركة اليمامة للتبريد - 48,500 ريال)</option>
                        <option value="PO-2024-0892">PO-2024-0892 (مدار التقنية - 14,200 ريال)</option>
                        <option value="PO-2024-0893">PO-2024-0893 (شركة اليمامة للتبريد - 49,200 ريال)</option>
                        <option value="PO-2024-0894">PO-2024-0894 (الشركة الوطنية للمحروقات - 185,000 ريال)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-foreground">2. حدد وثيقة الإدانة الحاسمة من خزنة الأدلة:</label>
                      <select
                        value={discoveredEvidenceId}
                        onChange={e => setDiscoveredEvidenceId(e.target.value)}
                        className="w-full h-9 px-3 rounded-xl border border-border bg-card text-foreground font-mono"
                      >
                        <option value="">-- اختر الوثيقة الثبوتية --</option>
                        <option value="DOC-INV-01">DOC-INV-01 (فاتورة ضريبية 8941)</option>
                        <option value="DOC-INV-02">DOC-INV-02 (فاتورة ضريبية 8945 - تجزئة مقترنة)</option>
                        <option value="DOC-EMAIL-01">DOC-EMAIL-01 (بريد إلكتروني مسرب يثبت قصد التجزئة)</option>
                        <option value="DOC-BANK-01">DOC-BANK-01 (كشف الحساب البنكي الرسمي)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-foreground">3. صياغة خلاصة ورأي المراجع في ورقة العمل WP-101:</label>
                    <textarea
                      value={auditorConclusionText}
                      onChange={e => setAuditorConclusionText(e.target.value)}
                      placeholder="اكتب استنتاجك المهني موضحاً المخالفة، أثرها المالي، والتوصية الرقابية للجنة المراجعة..."
                      className="w-full h-20 p-3 rounded-xl border border-border bg-card text-foreground resize-none leading-relaxed"
                    />
                  </div>

                  <Button
                    type="button"
                    onClick={handleValidateCapstone}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-black h-10 rounded-xl shadow-xs cursor-pointer"
                  >
                    اعتماد ورقة العمل وإصدار تقرير لجنة المراجعة
                  </Button>
                </div>

                {isMissionPassed && (
                  <div className="p-4 rounded-xl bg-success/15 border-2 border-success/40 space-y-2 text-right">
                    <div className="flex items-center gap-2 text-success font-black text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>تهانينا! تم منحك وسام كبير المراجعين المعتمد للشركات الافتراضية (Lead Virtual Auditor Badge)</span>
                    </div>
                    <p className="text-xs text-foreground/80 leading-relaxed">
                      تم توثيق تقرير المراجعة النهائي بنجاح، وتضمين المخالفة الصريحة للمادة (7-4) من لائحة الصلاحيات، مع التوصية بإلزام إدارة تقنية المعلومات بوضع ضابط آلي (Automated Control) بنظام ERP لمنع تمرير أي أوامر شراء متكررة لنفس المورد خلال 30 يوماً.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

      </DialogContent>
    </Dialog>
  );
}
