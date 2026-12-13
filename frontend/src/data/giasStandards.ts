// Global Internal Audit Standards (GIAS) 2024 - 15 Standard Groups
export type ComplianceLevel = "full" | "general" | "partial" | "non-conformance";

export interface StandardItem {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  category: string;
  complianceLevel: ComplianceLevel;
  complianceScore: number; // 0-100
  gapsOpen: number;
  gapsClosed: number;
  lastAssessed: string;
  evidenceCount: number;
}

export interface GapItem {
  id: string;
  standardCode: string;
  description: string;
  priority: "high" | "medium" | "low";
  status: "open" | "in-progress" | "closed";
  assignee: string;
  dueDate: string;
  createdAt: string;
  closedAt?: string;
  daysToClose?: number;
}

export const giasStandards: StandardItem[] = [
  { id: "1", code: "1.1", nameAr: "الغرض من التدقيق الداخلي", nameEn: "Purpose of Internal Auditing", category: "الغرض والسلطة والمسؤولية", complianceLevel: "full", complianceScore: 95, gapsOpen: 0, gapsClosed: 3, lastAssessed: "2024-12-15", evidenceCount: 12 },
  { id: "2", code: "1.2", nameAr: "السلطة والمسؤولية", nameEn: "Authority & Responsibility", category: "الغرض والسلطة والمسؤولية", complianceLevel: "full", complianceScore: 90, gapsOpen: 1, gapsClosed: 4, lastAssessed: "2024-12-15", evidenceCount: 8 },
  { id: "3", code: "2.1", nameAr: "الاستقلالية التنظيمية", nameEn: "Organizational Independence", category: "الأخلاق والاستقلالية", complianceLevel: "general", complianceScore: 82, gapsOpen: 2, gapsClosed: 3, lastAssessed: "2024-11-20", evidenceCount: 10 },
  { id: "4", code: "2.2", nameAr: "الموضوعية الفردية", nameEn: "Individual Objectivity", category: "الأخلاق والاستقلالية", complianceLevel: "general", complianceScore: 78, gapsOpen: 3, gapsClosed: 2, lastAssessed: "2024-11-20", evidenceCount: 6 },
  { id: "5", code: "3.1", nameAr: "إدارة نشاط التدقيق", nameEn: "Managing the IA Activity", category: "حوكمة نشاط التدقيق", complianceLevel: "partial", complianceScore: 65, gapsOpen: 4, gapsClosed: 2, lastAssessed: "2024-10-10", evidenceCount: 9 },
  { id: "6", code: "4.1", nameAr: "الكفاءة المهنية", nameEn: "Proficiency", category: "إدارة الموارد", complianceLevel: "general", complianceScore: 75, gapsOpen: 2, gapsClosed: 5, lastAssessed: "2024-11-05", evidenceCount: 14 },
  { id: "7", code: "5.1", nameAr: "التخطيط الاستراتيجي", nameEn: "Strategic Planning", category: "التخطيط", complianceLevel: "partial", complianceScore: 60, gapsOpen: 5, gapsClosed: 3, lastAssessed: "2024-09-25", evidenceCount: 7 },
  { id: "8", code: "6.1", nameAr: "تنفيذ المهام", nameEn: "Performing the Work", category: "تنفيذ العمل", complianceLevel: "general", complianceScore: 80, gapsOpen: 2, gapsClosed: 6, lastAssessed: "2024-12-01", evidenceCount: 18 },
  { id: "9", code: "7.1", nameAr: "التواصل والإبلاغ", nameEn: "Communicating Results", category: "التواصل والنتائج", complianceLevel: "full", complianceScore: 88, gapsOpen: 1, gapsClosed: 4, lastAssessed: "2024-12-10", evidenceCount: 11 },
  { id: "10", code: "8.1", nameAr: "المتابعة والمراقبة", nameEn: "Monitoring & Follow-up", category: "المتابعة", complianceLevel: "partial", complianceScore: 55, gapsOpen: 6, gapsClosed: 2, lastAssessed: "2024-10-20", evidenceCount: 5 },
  { id: "11", code: "9.1", nameAr: "ضمان الجودة والتحسين", nameEn: "Quality Assurance & Improvement", category: "ضمان الجودة", complianceLevel: "non-conformance", complianceScore: 40, gapsOpen: 8, gapsClosed: 1, lastAssessed: "2024-08-15", evidenceCount: 3 },
  { id: "12", code: "10.1", nameAr: "خدمات التأكيد", nameEn: "Assurance Services", category: "خدمات التدقيق", complianceLevel: "general", complianceScore: 76, gapsOpen: 3, gapsClosed: 4, lastAssessed: "2024-11-15", evidenceCount: 13 },
  { id: "13", code: "11.1", nameAr: "الخدمات الاستشارية", nameEn: "Advisory Services", category: "الخدمات الاستشارية", complianceLevel: "partial", complianceScore: 58, gapsOpen: 4, gapsClosed: 2, lastAssessed: "2024-09-30", evidenceCount: 4 },
  { id: "14", code: "12.1", nameAr: "تقنية المعلومات", nameEn: "IT Governance & Security", category: "تقنية المعلومات", complianceLevel: "general", complianceScore: 72, gapsOpen: 3, gapsClosed: 5, lastAssessed: "2024-11-25", evidenceCount: 16 },
  { id: "15", code: "15.2", nameAr: "العلاقة مع أصحاب المصلحة", nameEn: "Stakeholder Relationships", category: "العلاقات المؤسسية", complianceLevel: "full", complianceScore: 92, gapsOpen: 0, gapsClosed: 5, lastAssessed: "2024-12-20", evidenceCount: 9 },
];

export const gapItems: GapItem[] = [
  { id: "g1", standardCode: "9.1", description: "لم يتم إجراء تقييم خارجي للجودة خلال آخر 5 سنوات", priority: "high", status: "open", assignee: "أحمد محمد", dueDate: "2025-03-01", createdAt: "2024-08-15" },
  { id: "g2", standardCode: "9.1", description: "عدم وجود برنامج ضمان جودة وتحسين معتمد", priority: "high", status: "in-progress", assignee: "سارة أحمد", dueDate: "2025-02-15", createdAt: "2024-08-15" },
  { id: "g3", standardCode: "8.1", description: "تأخر في متابعة تنفيذ التوصيات السابقة", priority: "high", status: "open", assignee: "خالد العلي", dueDate: "2025-01-30", createdAt: "2024-10-20" },
  { id: "g4", standardCode: "5.1", description: "خطة التدقيق لا تستند بالكامل إلى تقييم المخاطر", priority: "medium", status: "in-progress", assignee: "نورة الفهد", dueDate: "2025-02-28", createdAt: "2024-09-25" },
  { id: "g5", standardCode: "3.1", description: "عدم وجود ميثاق تدقيق داخلي معتمد ومحدّث", priority: "high", status: "open", assignee: "فيصل السعيد", dueDate: "2025-01-15", createdAt: "2024-10-10" },
  { id: "g6", standardCode: "11.1", description: "محدودية الخدمات الاستشارية المقدمة للإدارة", priority: "medium", status: "open", assignee: "ليلى حسن", dueDate: "2025-04-01", createdAt: "2024-09-30" },
  { id: "g7", standardCode: "2.2", description: "عدم وجود نظام إفصاح واضح عن تعارض المصالح", priority: "medium", status: "in-progress", assignee: "عمر يوسف", dueDate: "2025-03-15", createdAt: "2024-11-20" },
  { id: "g8", standardCode: "9.1", description: "عدم وجود استطلاعات رضا لأصحاب المصلحة", priority: "low", status: "open", assignee: "منى الشمري", dueDate: "2025-05-01", createdAt: "2024-08-15" },
  { id: "g9", standardCode: "4.1", description: "نقص في ساعات التعليم المهني المستمر لبعض المدققين", priority: "medium", status: "closed", assignee: "ريم العتيبي", dueDate: "2024-12-31", createdAt: "2024-11-05", closedAt: "2024-12-20", daysToClose: 45 },
  { id: "g10", standardCode: "6.1", description: "عدم توثيق كافي لبعض إجراءات التدقيق", priority: "low", status: "closed", assignee: "سعد الدوسري", dueDate: "2024-12-15", createdAt: "2024-12-01", closedAt: "2024-12-10", daysToClose: 9 },
];

// Trend data for compliance over time
export const complianceTrends = [
  { period: "Q1 2024", overall: 58, purpose: 85, ethics: 70, governance: 50, resources: 65, planning: 45, execution: 72, communication: 80, monitoring: 40, quality: 30 },
  { period: "Q2 2024", overall: 63, purpose: 88, ethics: 73, governance: 55, resources: 68, planning: 50, execution: 75, communication: 82, monitoring: 45, quality: 32 },
  { period: "Q3 2024", overall: 68, purpose: 90, ethics: 77, governance: 58, resources: 72, planning: 55, execution: 78, communication: 85, monitoring: 48, quality: 35 },
  { period: "Q4 2024", overall: 74, purpose: 93, ethics: 80, governance: 65, resources: 75, planning: 60, execution: 80, communication: 88, monitoring: 55, quality: 40 },
];

export const complianceLevelColors: Record<ComplianceLevel, string> = {
  "full": "hsl(var(--success))",
  "general": "hsl(var(--info))",
  "partial": "hsl(var(--warning))",
  "non-conformance": "hsl(var(--destructive))",
};

export const complianceLevelLabels: Record<ComplianceLevel, string> = {
  "full": "امتثال كامل",
  "general": "امتثال عام",
  "partial": "امتثال جزئي",
  "non-conformance": "عدم مطابقة",
};

export const priorityColors: Record<string, string> = {
  high: "hsl(var(--destructive))",
  medium: "hsl(var(--warning))",
  low: "hsl(var(--success))",
};

export const priorityLabels: Record<string, string> = {
  high: "عالي",
  medium: "متوسط",
  low: "منخفض",
};
