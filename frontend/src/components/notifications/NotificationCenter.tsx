import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Bell,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  Filter,
  Search,
  Trash2,
  CheckCheck,
  ChevronLeft,
  Shield,
  FileText,
  Target,
  TrendingUp,
  Building2,
  Calendar,
  BarChart3,
  Flame,
  Eye,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

type NotifCategory = "risk" | "task" | "recommendation" | "compliance" | "audit" | "system";
type NotifPriority = "critical" | "high" | "medium" | "low";
type NotifStatus = "unread" | "read";

interface Notification {
  id: string;
  title: string;
  description: string;
  category: NotifCategory;
  priority: NotifPriority;
  status: NotifStatus;
  department?: string;
  timestamp: string;
  link?: string;
  actionLabel?: string;
}

const categoryConfig: Record<NotifCategory, { label: string; icon: typeof Bell; color: string }> = {
  risk: { label: "مخاطر", icon: AlertTriangle, color: "text-destructive" },
  task: { label: "مهام", icon: Target, color: "text-primary" },
  recommendation: { label: "توصيات", icon: FileText, color: "text-chart-3" },
  compliance: { label: "امتثال", icon: Shield, color: "text-chart-4" },
  audit: { label: "تدقيق", icon: BarChart3, color: "text-chart-2" },
  system: { label: "نظام", icon: Bell, color: "text-muted-foreground" },
};

const priorityConfig: Record<NotifPriority, { label: string; class: string; dot: string }> = {
  critical: { label: "حرج", class: "bg-destructive/15 text-destructive border-destructive/30", dot: "bg-destructive" },
  high: { label: "عالي", class: "bg-destructive/10 text-destructive border-destructive/20", dot: "bg-destructive" },
  medium: { label: "متوسط", class: "bg-warning/15 text-warning border-warning/30", dot: "bg-warning" },
  low: { label: "منخفض", class: "bg-success/15 text-success border-success/30", dot: "bg-success" },
};

const notifications: Notification[] = [
  {
    id: "1", title: "تجاوز صلاحيات الاعتماد في المشتريات",
    description: "تم رصد عملية شراء بقيمة 750,000 ريال تتجاوز حدود الصلاحيات المعتمدة للمدير التنفيذي",
    category: "risk", priority: "critical", status: "unread", department: "المشتريات",
    timestamp: "منذ 15 دقيقة", link: "/risks",
  },
  {
    id: "2", title: "فشل النسخ الاحتياطي للخادم الرئيسي",
    description: "فشل النسخ الاحتياطي الأسبوعي للخادم الرئيسي 3 مرات متتالية - يتطلب تدخلاً فورياً",
    category: "risk", priority: "critical", status: "unread", department: "نظم المعلومات",
    timestamp: "منذ ساعة", link: "/risks",
  },
  {
    id: "3", title: "5 توصيات تدقيق متأخرة عن موعدها",
    description: "توصيات التدقيق للربع الثاني تجاوزت الموعد النهائي للتنفيذ بأكثر من 15 يوماً",
    category: "recommendation", priority: "high", status: "unread", department: "المالية",
    timestamp: "منذ 2 ساعة", link: "/follow-up",
  },
  {
    id: "4", title: "انخفاض معدل الامتثال في قسم المبيعات",
    description: "انخفض معدل الامتثال إلى 62% وهو أقل من الحد المقبول 75%",
    category: "compliance", priority: "high", status: "unread", department: "المبيعات",
    timestamp: "منذ 3 ساعات", link: "/governance",
  },
  {
    id: "5", title: "مهمة تدقيق المخازن بحاجة لمراجعة",
    description: "تم الانتهاء من فحص جرد المخازن الربعي ويحتاج لمراجعة واعتماد رئيس الفريق",
    category: "task", priority: "medium", status: "unread", department: "المخازن",
    timestamp: "منذ 4 ساعات", link: "/workpapers",
  },
  {
    id: "6", title: "تقرير المراجعة الداخلية جاهز للإصدار",
    description: "تقرير المراجعة الشهري لشهر فبراير 2026 جاهز للمراجعة النهائية والإصدار",
    category: "audit", priority: "medium", status: "unread", department: "التدقيق الداخلي",
    timestamp: "منذ 5 ساعات", link: "/reports",
  },
  {
    id: "7", title: "معاملة غير عادية في الخزينة",
    description: "تحويل بنكي بقيمة 1,200,000 ريال لحساب جديد غير معروف يتطلب التحقق",
    category: "risk", priority: "critical", status: "unread", department: "الخزينة والبنوك",
    timestamp: "منذ 6 ساعات", link: "/risks",
  },
  {
    id: "8", title: "تأخر تسوية الأجور لشهر مارس",
    description: "لم يتم تسوية حساب الأجور والمرتبات لشهر مارس حتى الآن",
    category: "task", priority: "high", status: "unread", department: "الأجور والمرتبات",
    timestamp: "منذ 8 ساعات", link: "/audit-plan",
  },
  {
    id: "9", title: "خطة التدقيق السنوية: إنجاز 67%",
    description: "تم إنجاز 20 من أصل 30 مهمة تدقيق مخططة للعام الحالي",
    category: "audit", priority: "low", status: "read", department: "التدقيق الداخلي",
    timestamp: "منذ يوم", link: "/audit-plan",
  },
  {
    id: "10", title: "تذكير: استقصاء تقييم الإدارة المالية",
    description: "يرجى إكمال استقصاء تقييم الأداء للإدارة المالية قبل نهاية الأسبوع",
    category: "system", priority: "medium", status: "read", department: "المالية",
    timestamp: "منذ يومين", link: "/surveys",
  },
  {
    id: "11", title: "تحديث سياسة الامتثال المعتمدة",
    description: "تم اعتماد سياسة الامتثال الجديدة وتحتاج لنشرها على جميع الإدارات",
    category: "compliance", priority: "medium", status: "read",
    timestamp: "منذ 3 أيام", link: "/policies",
  },
  {
    id: "12", title: "ملاحظة تدقيق جديدة - الأصول الثابتة",
    description: "تم رصد فرق في سجل الأصول الثابتة بقيمة 85,000 ريال يحتاج لتحقيق",
    category: "risk", priority: "high", status: "unread", department: "الأصول الثابتة",
    timestamp: "منذ 10 ساعات", link: "/findings",
  },
  {
    id: "13", title: "تم تنفيذ توصية ضبط المصروفات",
    description: "تم تطبيق إجراءات الرقابة الجديدة على عملية صرف المصروفات النثرية",
    category: "recommendation", priority: "low", status: "read", department: "المصروفات",
    timestamp: "منذ 4 أيام", link: "/follow-up",
  },
  {
    id: "14", title: "اجتماع لجنة التدقيق - غداً",
    description: "تذكير باجتماع لجنة التدقيق المقرر غداً الساعة 10:00 صباحاً",
    category: "system", priority: "medium", status: "unread",
    timestamp: "منذ 12 ساعة", link: "/board-meetings",
  },
];

// Stats data for the quick stats bar
const quickStats = [
  { label: "المهام المفتوحة", value: 23, icon: Target, color: "text-primary" },
  { label: "إنجاز الخطة", value: "67%", icon: TrendingUp, color: "text-success" },
  { label: "مهام متأخرة", value: 7, icon: Clock, color: "text-destructive" },
  { label: "توصيات معلقة", value: 12, icon: FileText, color: "text-chart-3" },
  { label: "مراجعات معلقة", value: 5, icon: BarChart3, color: "text-chart-2" },
  { label: "أولوية عالية", value: 4, icon: Flame, color: "text-orange-500" },
];

export function NotificationCenter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notifs, setNotifs] = useState(notifications);
  const [searchTerm, setSearchTerm] = useState("");

  const notifTabParam = searchParams.get("notif_tab") || "all";
  const [activeTab, setActiveTabState] = useState<string>(
    ["all", "audit", "compliance", "risk", "action", "system"].includes(notifTabParam) ? notifTabParam : "all"
  );

  const open = searchParams.get("notif") === "1";

  useEffect(() => {
    if (notifTabParam && ["all", "audit", "compliance", "risk", "action", "system"].includes(notifTabParam) && notifTabParam !== activeTab) {
      setActiveTabState(notifTabParam);
    }
  }, [notifTabParam]);

  const setOpen = (isOpen: boolean) => {
    setSearchParams(curr => {
      const next = new URLSearchParams(curr);
      if (isOpen) {
        next.set("notif", "1");
      } else {
        next.delete("notif");
        next.delete("notif_tab");
      }
      return next;
    }, { replace: true });
  };

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    setSearchParams(curr => {
      const next = new URLSearchParams(curr);
      if (tab !== "all") {
        next.set("notif_tab", tab);
      } else {
        next.delete("notif_tab");
      }
      return next;
    }, { replace: true });
  };

  const unreadCount = useMemo(() => notifs.filter((n) => n.status === "unread").length, [notifs]);

  const filtered = useMemo(() => {
    let list = notifs;
    if (activeTab !== "all") list = list.filter((n) => n.category === activeTab);
    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      list = list.filter((n) => n.title.includes(s) || n.description.includes(s) || n.department?.includes(s));
    }
    return list.sort((a, b) => {
      const p = { critical: 0, high: 1, medium: 2, low: 3 };
      if (a.status !== b.status) return a.status === "unread" ? -1 : 1;
      return p[a.priority] - p[b.priority];
    });
  }, [notifs, activeTab, searchTerm]);

  const markRead = (id: string) => setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, status: "read" as NotifStatus } : n)));
  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, status: "read" as NotifStatus })));
  const removeNotif = (id: string) => setNotifs((prev) => prev.filter((n) => n.id !== id));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border/80 bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors cursor-pointer"
          title="الإشعارات والتنبيهات"
          aria-label="الإشعارات والتنبيهات"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 start-1.5 flex h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[420px] p-0 border-border" sideOffset={8}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">مركز الإشعارات</h3>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="h-5 px-1.5 text-xs">{unreadCount} جديد</Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button onClick={markAllRead} className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors" title="تعيين الكل كمقروء">
              <CheckCheck className="h-3.5 w-3.5" />
            </button>
            <Link to="/notifications" onClick={() => setOpen(false)} className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors" title="عرض الكل">
              <Eye className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-1 border-b border-border p-2">
          {quickStats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-1.5 rounded-md bg-secondary/50 px-2 py-1.5">
              <stat.icon className={cn("h-3 w-3 shrink-0", stat.color)} />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground truncate">{stat.label}</p>
                <p className="text-xs font-bold font-data text-foreground">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="px-3 pt-2 pb-1">
          <div className="relative">
            <Search className="absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="بحث في الإشعارات..."
              className="h-7 w-full rounded-md border border-input bg-secondary pr-8 pl-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-3 pt-1">
          <TabsList className="h-7 w-full bg-secondary/50 p-0.5">
            <TabsTrigger value="all" className="h-6 text-xs px-2">الكل</TabsTrigger>
            <TabsTrigger value="risk" className="h-6 text-xs px-2">مخاطر</TabsTrigger>
            <TabsTrigger value="task" className="h-6 text-xs px-2">مهام</TabsTrigger>
            <TabsTrigger value="recommendation" className="h-6 text-xs px-2">توصيات</TabsTrigger>
            <TabsTrigger value="compliance" className="h-6 text-xs px-2">امتثال</TabsTrigger>
            <TabsTrigger value="audit" className="h-6 text-xs px-2">تدقيق</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Notification List */}
        <ScrollArea className="h-[320px]">
          <div className="p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <Bell className="h-8 w-8 mb-2 opacity-30" />
                <p className="text-xs">لا توجد إشعارات</p>
              </div>
            ) : (
              filtered.map((notif) => {
                const catCfg = categoryConfig[notif.category];
                const priCfg = priorityConfig[notif.priority];
                const CatIcon = catCfg.icon;
                return (
                  <div
                    key={notif.id}
                    className={cn(
                      "group relative rounded-md border p-2.5 transition-all cursor-pointer hover:shadow-sm",
                      notif.status === "unread"
                        ? "border-primary/20 bg-primary/[0.03]"
                        : "border-border bg-card hover:bg-accent/30"
                    )}
                    onClick={() => markRead(notif.id)}
                  >
                    <div className="flex items-start gap-2.5">
                      {/* Priority dot */}
                      <div className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", priCfg.dot)} />
                      {/* Icon */}
                      <div className={cn("mt-0.5 shrink-0", catCfg.color)}>
                        <CatIcon className="h-3.5 w-3.5" />
                      </div>
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className={cn("text-xs leading-relaxed", notif.status === "unread" ? "font-semibold text-foreground" : "text-foreground/80")}>
                            {notif.title}
                          </p>
                          <button
                            onClick={(e) => { e.stopPropagation(); removeNotif(notif.id); }}
                            className="shrink-0 opacity-0 group-hover:opacity-100 rounded p-0.5 text-muted-foreground hover:text-destructive transition-all"
                          >
                            <XCircle className="h-3 w-3" />
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notif.description}</p>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <span className={cn("rounded-full border px-1.5 py-0.5 text-xs font-medium", priCfg.class)}>
                            {priCfg.label}
                          </span>
                          <span className="rounded-full bg-secondary px-1.5 py-0.5 text-xs text-muted-foreground">
                            {catCfg.label}
                          </span>
                          {notif.department && (
                            <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                              <Building2 className="h-2.5 w-2.5" />
                              {notif.department}
                            </span>
                          )}
                          <span className="flex items-center gap-0.5 text-xs text-muted-foreground mr-auto">
                            <Clock className="h-2.5 w-2.5" />
                            {notif.timestamp}
                          </span>
                        </div>
                        {notif.link && (
                          <Link
                            to={notif.link}
                            onClick={(e) => { e.stopPropagation(); setOpen(false); }}
                            className="inline-flex items-center gap-1 mt-1.5 text-xs font-medium text-primary hover:underline"
                          >
                            عرض التفاصيل <ChevronLeft className="h-2.5 w-2.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="border-t border-border px-4 py-2 flex items-center justify-between">
          <Link
            to="/notifications"
            onClick={() => setOpen(false)}
            className="text-xs font-medium text-primary hover:underline"
          >
            عرض جميع الإشعارات
          </Link>
          <span className="text-xs text-muted-foreground">{filtered.length} إشعار</span>
        </div>
      </PopoverContent>
    </Popover>
  );
}
