// frontend/src/data/savingsPopularServicesData.ts
// =========================================================================
// مصفوفة أشهر 20 خدمة استشارية وتقنية في السوق السعودي والخليجي
// مستمدة من خدمات منصة خُطى ومُعايَرة وفق متوسطات السوق العملية
// =========================================================================

export type SavingsCompanySizeId = "small" | "medium" | "enterprise";
export type SavingsScopeId =
  | "audit_gov"
  | "finance_cost"
  | "ops_branches"
  | "it_ai"
  | "integrated";

export interface ScopeSizeBenchmark {
  inHouseSar: number;
  traditionalSar: number;
  khutaSar: number;
  durationHint: string;
  inHouseRoleHint: string;
}

export interface PopularMarketServiceItem {
  id: string;
  title: string;
  groupLabel: string;
  linkedScopeId: SavingsScopeId;
  benchmarks: Record<SavingsCompanySizeId, ScopeSizeBenchmark>;
}

export const POPULAR_MARKET_SERVICE_GROUPS = [
  "المراجعة الداخلية والحوكمة والامتثال",
  "الخدمات المالية والزكاة والضريبة والجدوى",
  "التشغيل والمبيعات والموارد البشرية والتوسع",
  "التقنية والذكاء الاصطناعي والأمن السيبراني"
] as const;

export const POPULAR_MARKET_SERVICES: PopularMarketServiceItem[] = [
  // 1. المراجعة الداخلية والحوكمة والامتثال (5)
  {
    id: "mkt-ia-setup",
    title: "تأسيس وتطوير المراجعة الداخلية وتوكيد الجودة",
    groupLabel: "المراجعة الداخلية والحوكمة والامتثال",
    linkedScopeId: "audit_gov",
    benchmarks: {
      small: {
        inHouseSar: 135000,
        traditionalSar: 52000,
        khutaSar: 30000,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: أخصائي مراجعة داخلية بدوام كامل (راتب + بدلات وتأمينات)"
      },
      medium: {
        inHouseSar: 265000,
        traditionalSar: 112000,
        khutaSar: 64500,
        durationHint: "4 – 6 أسابيع",
        inHouseRoleHint: "مرجع: مدير مراجعة داخلية معتمد + بدلات وتأمينات وأدوات سنوياً"
      },
      enterprise: {
        inHouseSar: 495000,
        traditionalSar: 220000,
        khutaSar: 126000,
        durationHint: "6 – 8 أسابيع",
        inHouseRoleHint: "مرجع: مدير مراجعة داخلية + مراجع أول (فريق من 2 + أعباء سنوية)"
      }
    }
  },
  {
    id: "mkt-ia-finance",
    title: "مراجعة داخلية شاملة للإدارة المالية والدورة المستندية",
    groupLabel: "المراجعة الداخلية والحوكمة والامتثال",
    linkedScopeId: "audit_gov",
    benchmarks: {
      small: {
        inHouseSar: 120000,
        traditionalSar: 36000,
        khutaSar: 21000,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: مراجع مالي/محاسب أول بدوام كامل (راتب + أعباء سنوية)"
      },
      medium: {
        inHouseSar: 240000,
        traditionalSar: 78000,
        khutaSar: 45500,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: مراقب داخلي أول للإدارة المالية + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 435000,
        traditionalSar: 155000,
        khutaSar: 89500,
        durationHint: "4 – 6 أسابيع",
        inHouseRoleHint: "مرجع: فريق تدقيق مالي داخلي (مراجعان + أدوات فحص سنوياً)"
      }
    }
  },
  {
    id: "mkt-board-doa",
    title: "حوكمة مجلس الإدارة ولائحة تفويض الصلاحيات",
    groupLabel: "المراجعة الداخلية والحوكمة والامتثال",
    linkedScopeId: "audit_gov",
    benchmarks: {
      small: {
        inHouseSar: 145000,
        traditionalSar: 48000,
        khutaSar: 28000,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: مسؤول حوكمة وأمين سر مجلس بدوام كامل (راتب + بدلات)"
      },
      medium: {
        inHouseSar: 275000,
        traditionalSar: 105000,
        khutaSar: 60500,
        durationHint: "4 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير حوكمة وامتثال مؤسسي + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 510000,
        traditionalSar: 215000,
        khutaSar: 123500,
        durationHint: "6 – 8 أسابيع",
        inHouseRoleHint: "مرجع: إدارة حوكمة وأمانة سر مجلس ولجان (فريق من 2 + أعباء)"
      }
    }
  },
  {
    id: "mkt-family-charter",
    title: "حوكمة الشركات العائلية وميثاق العائلة",
    groupLabel: "المراجعة الداخلية والحوكمة والامتثال",
    linkedScopeId: "audit_gov",
    benchmarks: {
      small: {
        inHouseSar: 155000,
        traditionalSar: 58000,
        khutaSar: 33500,
        durationHint: "4 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مستشار حوكمة داخلية بدوام كامل + بدلات وتأمينات"
      },
      medium: {
        inHouseSar: 295000,
        traditionalSar: 132000,
        khutaSar: 76000,
        durationHint: "5 – 7 أسابيع",
        inHouseRoleHint: "مرجع: مدير حوكمة عائلية ومكتب ملاك + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 540000,
        traditionalSar: 260000,
        khutaSar: 149500,
        durationHint: "8 – 10 أسابيع",
        inHouseRoleHint: "مرجع: قيادة مكتب عائلي وحوكمة مجموعة (فريق متخصص سنوياً)"
      }
    }
  },
  {
    id: "mkt-erm-compliance",
    title: "إدارة المخاطر المؤسسية والامتثال التنظيمي",
    groupLabel: "المراجعة الداخلية والحوكمة والامتثال",
    linkedScopeId: "audit_gov",
    benchmarks: {
      small: {
        inHouseSar: 138000,
        traditionalSar: 46000,
        khutaSar: 27000,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: أخصائي مخاطر وامتثال بدوام كامل (راتب + بدلات وتأمينات)"
      },
      medium: {
        inHouseSar: 268000,
        traditionalSar: 102000,
        khutaSar: 59000,
        durationHint: "4 – 6 أسابيع",
        inHouseRoleHint: "مرجع: مدير مخاطر وامتثال مؤسسي + بدلات وتأمينات وأدوات"
      },
      enterprise: {
        inHouseSar: 490000,
        traditionalSar: 210000,
        khutaSar: 121000,
        durationHint: "6 – 8 أسابيع",
        inHouseRoleHint: "مرجع: إدارة مخاطر وامتثال (مدير + أخصائي أول وأدوات سنوياً)"
      }
    }
  },

  // 2. الخدمات المالية والزكاة والضريبة والجدوى (5)
  {
    id: "mkt-zatca-tax",
    title: "فحص ضريبي وزكوي ومطابقة الفوترة الإلكترونية",
    groupLabel: "الخدمات المالية والزكاة والضريبة والجدوى",
    linkedScopeId: "finance_cost",
    benchmarks: {
      small: {
        inHouseSar: 118000,
        traditionalSar: 28000,
        khutaSar: 16500,
        durationHint: "1 – 2 أسبوع",
        inHouseRoleHint: "مرجع: محاسب ضرائب وزكاة بدوام كامل (راتب + بدلات وتأمينات)"
      },
      medium: {
        inHouseSar: 225000,
        traditionalSar: 62000,
        khutaSar: 36000,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: مشرف/مدير زكاة وضرائب بدوام كامل + بدلات وبرامج سنوياً"
      },
      enterprise: {
        inHouseSar: 410000,
        traditionalSar: 125000,
        khutaSar: 72000,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير ضرائب وزكاة + محاسب امتثال ضريبي (فريق من 2)"
      }
    }
  },
  {
    id: "mkt-finance-setup",
    title: "تأسيس وتطوير الإدارة المالية والسياسات المحاسبية",
    groupLabel: "الخدمات المالية والزكاة والضريبة والجدوى",
    linkedScopeId: "finance_cost",
    benchmarks: {
      small: {
        inHouseSar: 126000,
        traditionalSar: 42000,
        khutaSar: 24500,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: رئيس حسابات / محاسب أول بدوام كامل + أعباء سنوية"
      },
      medium: {
        inHouseSar: 255000,
        traditionalSar: 92000,
        khutaSar: 53500,
        durationHint: "4 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير مالي بدوام كامل + بدلات وتأمينات وبرامج محاسبية"
      },
      enterprise: {
        inHouseSar: 465000,
        traditionalSar: 185000,
        khutaSar: 107000,
        durationHint: "5 – 7 أسابيع",
        inHouseRoleHint: "مرجع: مدير مالي + مراقب مالي أول (توظيفان بدوام كامل)"
      }
    }
  },
  {
    id: "mkt-fpa-cashflow",
    title: "التخطيط المالي وإدارة التدفقات النقدية وضبط التكاليف",
    groupLabel: "الخدمات المالية والزكاة والضريبة والجدوى",
    linkedScopeId: "finance_cost",
    benchmarks: {
      small: {
        inHouseSar: 122000,
        traditionalSar: 34000,
        khutaSar: 20000,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: محلل مالي / محاسب تكاليف بدوام كامل + أعباء سنوية"
      },
      medium: {
        inHouseSar: 242000,
        traditionalSar: 76000,
        khutaSar: 44000,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: مدير تخطيط وتحليل مالي + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 438000,
        traditionalSar: 158000,
        khutaSar: 91500,
        durationHint: "4 – 6 أسابيع",
        inHouseRoleHint: "مرجع: رئيس تخطيط مالي + محلل تكاليف أول (فريق من 2)"
      }
    }
  },
  {
    id: "mkt-fdd-deals",
    title: "الفحص المالي والضريبي للصفقات والاستحواذ",
    groupLabel: "الخدمات المالية والزكاة والضريبة والجدوى",
    linkedScopeId: "finance_cost",
    benchmarks: {
      small: {
        inHouseSar: 165000,
        traditionalSar: 62000,
        khutaSar: 36000,
        durationHint: "2 – 4 أسابيع",
        inHouseRoleHint: "مرجع: محلل صفقات وتقييم مالي بدوام كامل + بدلات وتأمينات"
      },
      medium: {
        inHouseSar: 310000,
        traditionalSar: 138000,
        khutaSar: 79500,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير استثمار وفحص مالي بدوام كامل + أعباء سنوية"
      },
      enterprise: {
        inHouseSar: 560000,
        traditionalSar: 280000,
        khutaSar: 161000,
        durationHint: "5 – 8 أسابيع",
        inHouseRoleHint: "مرجع: فريق صفقات واستحواذ (مدير + محلل مالي وضريبي)"
      }
    }
  },
  {
    id: "mkt-feasibility",
    title: "إعداد دراسات الجدوى وتقييم المشاريع والتوسع",
    groupLabel: "الخدمات المالية والزكاة والضريبة والجدوى",
    linkedScopeId: "finance_cost",
    benchmarks: {
      small: {
        inHouseSar: 132000,
        traditionalSar: 38000,
        khutaSar: 22000,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: محلل أعمال وجدوى بدوام كامل + بدلات وتأمينات سنوية"
      },
      medium: {
        inHouseSar: 248000,
        traditionalSar: 82000,
        khutaSar: 47500,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: مدير تطوير مشاريع ودراسات اقتصادية + بدلات وتأمينات"
      },
      enterprise: {
        inHouseSar: 445000,
        traditionalSar: 165000,
        khutaSar: 95500,
        durationHint: "4 – 6 أسابيع",
        inHouseRoleHint: "مرجع: فريق دراسات استثمارية وتحليل سوق (موظفان سنوياً)"
      }
    }
  },

  // 3. التشغيل والمبيعات والموارد البشرية والتوسع (5)
  {
    id: "mkt-sme-ops",
    title: "تشغيل وحماية أرباح المنشآت الصغيرة وبناء أدلة العمل",
    groupLabel: "التشغيل والمبيعات والموارد البشرية والتوسع",
    linkedScopeId: "ops_branches",
    benchmarks: {
      small: {
        inHouseSar: 140000,
        traditionalSar: 44000,
        khutaSar: 25500,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: مشرف تشغيل وجودة بدوام كامل (راتب + بدلات وتأمينات)"
      },
      medium: {
        inHouseSar: 268000,
        traditionalSar: 102000,
        khutaSar: 59000,
        durationHint: "4 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير تشغيل وتميز تشغيلي + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 475000,
        traditionalSar: 215000,
        khutaSar: 124000,
        durationHint: "6 – 8 أسابيع",
        inHouseRoleHint: "مرجع: مدير عمليات إقليمي + أخصائي إجراءات تشغيلية (فريق من 2)"
      }
    }
  },
  {
    id: "mkt-sales-collections",
    title: "إعادة بناء نظام المبيعات ورفع إغلاق الصفقات وتحصيل الديون",
    groupLabel: "التشغيل والمبيعات والموارد البشرية والتوسع",
    linkedScopeId: "ops_branches",
    benchmarks: {
      small: {
        inHouseSar: 136000,
        traditionalSar: 36000,
        khutaSar: 21000,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: مشرف مبيعات وتحصيل بدوام كامل + بدلات وعمولات سنوياً"
      },
      medium: {
        inHouseSar: 265000,
        traditionalSar: 86000,
        khutaSar: 50000,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير مبيعات وتطوير تجاري + بدلات وعمولات سنوية"
      },
      enterprise: {
        inHouseSar: 470000,
        traditionalSar: 178000,
        khutaSar: 103000,
        durationHint: "5 – 7 أسابيع",
        inHouseRoleHint: "مرجع: مدير مبيعات إقليمي + مشرف ائتمان وتحصيل (فريق من 2)"
      }
    }
  },
  {
    id: "mkt-hr-performance",
    title: "تأسيس نظام الموارد البشرية والتوظيف وتقييم الأداء",
    groupLabel: "التشغيل والمبيعات والموارد البشرية والتوسع",
    linkedScopeId: "ops_branches",
    benchmarks: {
      small: {
        inHouseSar: 128000,
        traditionalSar: 35000,
        khutaSar: 20500,
        durationHint: "2 – 4 أسابيع",
        inHouseRoleHint: "مرجع: أخصائي موارد بشرية بدوام كامل (راتب + بدلات وتأمينات)"
      },
      medium: {
        inHouseSar: 250000,
        traditionalSar: 84000,
        khutaSar: 49000,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير موارد بشرية وتطوير تنظيمي + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 460000,
        traditionalSar: 175000,
        khutaSar: 101500,
        durationHint: "5 – 7 أسابيع",
        inHouseRoleHint: "مرجع: مدير موارد بشرية + أخصائي أداء واستقطاب (فريق من 2)"
      }
    }
  },
  {
    id: "mkt-supply-inventory",
    title: "ضبط سلاسل الإمداد والمخزون الراكد وتكلفة المشتريات",
    groupLabel: "التشغيل والمبيعات والموارد البشرية والتوسع",
    linkedScopeId: "ops_branches",
    benchmarks: {
      small: {
        inHouseSar: 124000,
        traditionalSar: 34000,
        khutaSar: 20000,
        durationHint: "2 – 4 أسابيع",
        inHouseRoleHint: "مرجع: مشرف مشتريات ومخزون بدوام كامل + بدلات وتأمينات"
      },
      medium: {
        inHouseSar: 246000,
        traditionalSar: 88000,
        khutaSar: 51000,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير سلاسل إمداد ومشتريات + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 455000,
        traditionalSar: 182000,
        khutaSar: 105500,
        durationHint: "5 – 7 أسابيع",
        inHouseRoleHint: "مرجع: مدير مشتريات وسلاسل إمداد + محلل مخزون (فريق من 2)"
      }
    }
  },
  {
    id: "mkt-tenders-contracts",
    title: "تأهيل المناقصات الحكومية ومراجعة العقود التجارية",
    groupLabel: "التشغيل والمبيعات والموارد البشرية والتوسع",
    linkedScopeId: "ops_branches",
    benchmarks: {
      small: {
        inHouseSar: 132000,
        traditionalSar: 32000,
        khutaSar: 18500,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: أخصائي عقود ومنافسات بدوام كامل + بدلات وتأمينات"
      },
      medium: {
        inHouseSar: 252000,
        traditionalSar: 74000,
        khutaSar: 43000,
        durationHint: "3 – 4 أسابيع",
        inHouseRoleHint: "مرجع: مدير عقود ومناقصات ومنافسات + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 458000,
        traditionalSar: 154000,
        khutaSar: 89000,
        durationHint: "4 – 6 أسابيع",
        inHouseRoleHint: "مرجع: فريق عقود ومنافسات (مستشار عقود + مسؤول تأهيل)"
      }
    }
  },

  // 4. التقنية والذكاء الاصطناعي والأمن السيبراني (5)
  {
    id: "mkt-web-launch",
    title: "إنشاء وتطوير الموقع الإلكتروني والمتجر وإطلاق المشروع الرقمي",
    groupLabel: "التقنية والذكاء الاصطناعي والأمن السيبراني",
    linkedScopeId: "it_ai",
    benchmarks: {
      small: {
        inHouseSar: 120000,
        traditionalSar: 28000,
        khutaSar: 16500,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: مطوّر مواقع بدوام كامل (راتب + بدلات وتراخيص سنوية)"
      },
      medium: {
        inHouseSar: 228000,
        traditionalSar: 68000,
        khutaSar: 39500,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مطوّر ويب أول + مصمم تجربة مستخدم وأعباء سنوية"
      },
      enterprise: {
        inHouseSar: 420000,
        traditionalSar: 148000,
        khutaSar: 85500,
        durationHint: "5 – 8 أسابيع",
        inHouseRoleHint: "مرجع: فريق تطوير رقمي (مطوّران + إدارة إطلاق واستضافة)"
      }
    }
  },
  {
    id: "mkt-erp-bi",
    title: "تطبيق وربط الأنظمة الإدارية والمحاسبية ومؤشرات الأداء",
    groupLabel: "التقنية والذكاء الاصطناعي والأمن السيبراني",
    linkedScopeId: "it_ai",
    benchmarks: {
      small: {
        inHouseSar: 138000,
        traditionalSar: 46000,
        khutaSar: 27000,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: أخصائي أنظمة إدارية ومحاسبية + تراخيص سنوية"
      },
      medium: {
        inHouseSar: 275000,
        traditionalSar: 118000,
        khutaSar: 68000,
        durationHint: "4 – 7 أسابيع",
        inHouseRoleHint: "مرجع: مدير أنظمة مؤسسية ومحلل بيانات + بدلات وتأمينات"
      },
      enterprise: {
        inHouseSar: 515000,
        traditionalSar: 245000,
        khutaSar: 141000,
        durationHint: "7 – 10 أسابيع",
        inHouseRoleHint: "مرجع: فريق أنظمة مؤسسية وذكاء أعمال (2–3 متخصصين سنوياً)"
      }
    }
  },
  {
    id: "mkt-ai-automation",
    title: "الذكاء الاصطناعي وأتمتة سير العمل والملفات الرقمية",
    groupLabel: "التقنية والذكاء الاصطناعي والأمن السيبراني",
    linkedScopeId: "it_ai",
    benchmarks: {
      small: {
        inHouseSar: 142000,
        traditionalSar: 38000,
        khutaSar: 22000,
        durationHint: "2 – 4 أسابيع",
        inHouseRoleHint: "مرجع: أخصائي أتمتة وتحول رقمي بدوام كامل + أدوات سنوية"
      },
      medium: {
        inHouseSar: 285000,
        traditionalSar: 96000,
        khutaSar: 55500,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مهندس ذكاء اصطناعي وأتمتة + بدلات وتراخيص سنوية"
      },
      enterprise: {
        inHouseSar: 525000,
        traditionalSar: 210000,
        khutaSar: 121000,
        durationHint: "5 – 8 أسابيع",
        inHouseRoleHint: "مرجع: قيادة تحول رقمي + مهندس أتمتة وذكاء اصطناعي"
      }
    }
  },
  {
    id: "mkt-cyber-backup",
    title: "تأمين الشبكة الداخلية والمواقع والنسخ الاحتياطي والأمن السيبراني",
    groupLabel: "التقنية والذكاء الاصطناعي والأمن السيبراني",
    linkedScopeId: "it_ai",
    benchmarks: {
      small: {
        inHouseSar: 145000,
        traditionalSar: 42000,
        khutaSar: 24500,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: أخصائي شبكات وحماية بيانات بدوام كامل + تراخيص"
      },
      medium: {
        inHouseSar: 295000,
        traditionalSar: 112000,
        khutaSar: 64500,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مهندس أمن سيبراني وشبكات + بدلات وتأمينات وأدوات"
      },
      enterprise: {
        inHouseSar: 540000,
        traditionalSar: 238000,
        khutaSar: 137000,
        durationHint: "5 – 8 أسابيع",
        inHouseRoleHint: "مرجع: مدير أمن سيبراني + مهندس بنية تحتية وحماية سنوياً"
      }
    }
  },
  {
    id: "mkt-gmaps-cx",
    title: "تحسين تقييمات خرائط جوجل وتجربة العميل والعميل الخفي",
    groupLabel: "التقنية والذكاء الاصطناعي والأمن السيبراني",
    linkedScopeId: "it_ai",
    benchmarks: {
      small: {
        inHouseSar: 102000,
        traditionalSar: 22000,
        khutaSar: 13000,
        durationHint: "1 – 2 أسبوع",
        inHouseRoleHint: "مرجع: أخصائي تجربة عملاء وسمعة رقمية بدوام كامل + أعباء"
      },
      medium: {
        inHouseSar: 192000,
        traditionalSar: 48000,
        khutaSar: 28000,
        durationHint: "2 – 3 أسابيع",
        inHouseRoleHint: "مرجع: مشرف تجربة عملاء وجودة خدمة + بدلات وتأمينات سنوية"
      },
      enterprise: {
        inHouseSar: 365000,
        traditionalSar: 108000,
        khutaSar: 62500,
        durationHint: "3 – 5 أسابيع",
        inHouseRoleHint: "مرجع: مدير تجربة عملاء + منسق تقييم ميداني للفروع"
      }
    }
  }
];
