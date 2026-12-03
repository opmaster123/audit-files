/**
 * Power BI Interactive Analytics Dashboards Dataset
 * 
 * Includes 3 Enterprise Analytical Dashboards:
 * 1. GP Dashboard Fraud Management — إدارة وكشف الاحتيال المالي والمؤسسي
 * 2. Data Governance & Privacy Platform — منصة حوكمة البيانات (NDMO + PDPL)
 * 3. Banking Cyber Governance Platform — منصة حوكمة الأمن السيبراني للقطاع المصرفي (SAMA CSF + VAPT + BCM)
 */

export interface PowerBiKpiCard {
  id: string;
  title: string;
  value: string;
  subValue: string;
  change: string;
  trend: "up" | "down" | "neutral";
  statusColor: "emerald" | "amber" | "rose" | "indigo" | "cyan" | "purple";
  badge: string;
  description: string;
}

export interface PowerBiVisualChart {
  id: string;
  title: string;
  chartType: "bar" | "line" | "radar" | "donut" | "heatmap" | "gauge";
  category: string;
  description: string;
  dataPoints: {
    label: string;
    value: number;
    benchmark?: number;
    color?: string;
    status?: string;
  }[];
}

export interface PowerBiDetailRecord {
  id: string;
  code: string;
  title: string;
  domain: string;
  category: string;
  severityOrPriority: "حرجة 🔥" | "عالية ⚠️" | "متوسطة ⚙️" | "منخفضة ✓";
  status: "مكتمل ومحقق ✓" | "قيد المعالجة ⚡" | "إنذار وانحراف ✗";
  metricValue: string;
  targetValue: string;
  department: string;
  daxFormula?: string;
  notes: string;
}

export interface PowerBiDeliverable {
  id: string;
  title: string;
  type: "dataset" | "report" | "template" | "model";
  extension: "xlsx" | "docx";
  filename: string;
  description: string;
  badge: string;
}

export interface PowerBiDashboardSuite {
  id: string;
  code: string;
  nameArabic: string;
  nameEnglish: string;
  category: string;
  version: string;
  frameworks: string[];
  themeColor: string;
  badge: string;
  summary: string;
  description: string;
  architecturePillars: {
    number: string;
    title: string;
    subtitle: string;
    description: string;
    metricsCount: string;
    daxCore: string;
  }[];
  kpiCards: PowerBiKpiCard[];
  visualCharts: PowerBiVisualChart[];
  detailRecords: PowerBiDetailRecord[];
  deliverables: PowerBiDeliverable[];
  daxCalculations: {
    name: string;
    description: string;
    formula: string;
    businessImpact: string;
  }[];
}

export const POWER_BI_DASHBOARDS_DATA: PowerBiDashboardSuite[] = [
  // =========================================================================
  // 1. GP DASHBOARD FRAUD MANAGEMENT — إدارة الاحتيال
  // =========================================================================
  {
    id: "POWER-BI-FRAUD-MGMT",
    code: "PBI-FRAUD-01",
    nameArabic: "لوحة كشف وإدارة الاحتيال المالي والمؤسسي (GP Fraud Dashboard)",
    nameEnglish: "GP Fraud Analytics & Anomaly Detection Dashboard",
    category: "مكافحة الاحتيال والجرائم المالية",
    version: "v4.5 Enterprise",
    frameworks: ["ACFE Fraud Tree", "COSO Fraud Risk", "IIA 2024 Forensic", "CMA Whistleblower Rules"],
    themeColor: "rose",
    badge: "مكافحة الاحتيال 🚨",
    summary: "منظومة استخبارات وتحليلات ذكية لكشف مؤشرات الاحتيال، شذوذ المعاملات، وتحليل قانون بنفورد للمشتريات والمدفوعات.",
    description: "لوحة تنفيذية ورقابية متقدمة صممت خصيصاً للجان المراجعة وإدارات التحقيق الجنائي المالي لكشف الأنماط المشبوهة، رصد مؤشرات الخطر الأحمر (Red Flags)، تحليل مدفوعات الموردين والأطراف ذات العلاقة، ومتابعة قضايا البلاغات والاسترداد المالي.",
    architecturePillars: [
      {
        number: "01",
        title: "رادار المؤشرات الحمراء وشذوذ المعاملات",
        subtitle: "Red Flags & Outlier Detection Engine",
        description: "رصد المعاملات المنفذة خارج أوقات العمل الرسمية، الفواتير المتكررة دون مذكرات استلام، والحوالات المجزأة دون حد الصلاحية.",
        metricsCount: "18 مؤشراً لحظياً",
        daxCore: "CALCULATE(COUNTROWS(Transactions), Transactions[Amount] < Limit, Transactions[Time] = 'Off-Hours')"
      },
      {
        number: "02",
        title: "فحص قانون بنفورد للمدفوعات الرقمية",
        subtitle: "Benford's Law Digit Frequency Analysis",
        description: "مقارنة التوزيع التكراري للرقم الأول في مبالغ الفواتير والمصروفات مع التوزيع الطبيعي لكشف الفواتير المصطنعة.",
        metricsCount: "تحليل الرقم الأول والثاني",
        daxCore: "Benford_Deviation = SUMX(Digits, ABS(Observed_Freq - Benford_Expected_Freq))"
      },
      {
        number: "03",
        title: "سجل قضايا الاحتيال ومراحل التحقيق",
        subtitle: "Fraud Case Management Lifecycle",
        description: "تتبع البلاغات المستلمة، الفحص الأولي، التحقيق الميداني، الإحالة للجهات النظامية، ونسب الاسترداد المالي.",
        metricsCount: "12 مرحلة تحقيقية",
        daxCore: "Recovery_Rate = DIVIDE([Total_Recovered_SAR], [Total_Fraud_Loss_SAR], 0)"
      },
      {
        number: "04",
        title: "مصفوفة تعارض المصالح والموردين الوهميين",
        subtitle: "Ghost Vendors & Related Parties Analytics",
        description: "مطابقة السجلات التجارية، الحسابات البنكية (IBAN)، وعناوين الموردين مع بيانات الموظفين لاكتشاف الشركات الوهمية.",
        metricsCount: "8 قواعد تطابق صارمة",
        daxCore: "Conflict_Matches = COUNTROWS(FILTER(Vendors, RELATED(Employees[IBAN]) = Vendors[IBAN]))"
      },
      {
        number: "05",
        title: "تحليلات قناة الإبلاغ وحماية المبلغين",
        subtitle: "Whistleblowing Channel & Case Velocity",
        description: "تصنيف البلاغات عبر القنوات السرية، زمن الاستجابة والتحري، وتوثيق التدابير الاحترازية لحماية المبلغين.",
        metricsCount: "زمن استجابة < 48 ساعة",
        daxCore: "Investigation_Velocity = AVERAGE(DATEDIFF(Reports[Date], Reports[ClosedDate], DAY))"
      },
      {
        number: "06",
        title: "لوحة الاسترداد المالي والآثار القضائية",
        subtitle: "Financial Recovery & Legal Impact Score",
        description: "تتبع المبالغ المعرضة للمخاطر، الأموال المحجوزة، المبالغ المستردة فعلياً، والأحكام القضائية الصادرة.",
        metricsCount: "نسبة استرداد > 85%",
        daxCore: "Net_Loss = [Gross_Exposure] - [Recovered_Cash] - [Insurance_Payout]"
      }
    ],
    kpiCards: [
      {
        id: "KPI-F-01",
        title: "إجمالي المبالغ المعرضة للاحتيال (Exposure)",
        value: "4,250,000 ر.س",
        subValue: "مقارنة بـ 6.8M في الربع السابق",
        change: "-37.5%",
        trend: "down",
        statusColor: "emerald",
        badge: "انخفاض المخاطر ✓",
        description: "إجمالي القيمة التقديرية للمعاملات المرصودة كحالات احتيال محتملة أو مؤكدة خلال العام."
      },
      {
        id: "KPI-F-02",
        title: "معدل الاسترداد المالي الفعلي (Recovery Rate)",
        value: "88.4%",
        subValue: "3,757,000 ر.س تم استردادها",
        change: "+12.2%",
        trend: "up",
        statusColor: "emerald",
        badge: "استرداد ممتاز ✓",
        description: "نسبة الأموال المستردة نقداً أو عبر التعويضات التأمينية مقارنة بإجمالي الخسائر المرصودة."
      },
      {
        id: "KPI-F-03",
        title: "المؤشرات الحمراء النشطة (Active Red Flags)",
        value: "14 مؤشراً",
        subValue: "4 حرجة | 7 عالية | 3 متوسطة",
        change: "-6 مؤشرات",
        trend: "down",
        statusColor: "rose",
        badge: "قيد التحري ⚡",
        description: "عدد التنبيهات الآلية الصادرة عن خوارزميات كشف الشذوذ والمدفوعات المشبوهة."
      },
      {
        id: "KPI-F-04",
        title: "زمن إغلاق التحقيق الأولي (MTTI)",
        value: "11.2 يوماً",
        subValue: "المستهدف الرقابي: < 15 يوماً",
        change: "-2.8 يوم",
        trend: "down",
        statusColor: "indigo",
        badge: "سرعة قياسية ✓",
        description: "متوسط الوقت المستغرق من تلقي البلاغ حتى إصدار تقرير نتائج الفحص الجنائي الأولي."
      },
      {
        id: "KPI-F-05",
        title: "معدل انحراف بنفورد (Benford Discrepancy)",
        value: "2.1% (طبيعي)",
        subValue: "ضمن الحدود الآمنة (< 5.0%)",
        change: "-0.8%",
        trend: "down",
        statusColor: "cyan",
        badge: "مطابق إحصائياً ✓",
        description: "مقياس المطابقة الإحصائية لأرقام الفواتير والمصروفات مع التوزيع اللوغاريتمي الطبيعي."
      }
    ],
    visualCharts: [
      {
        id: "CHART-F-01",
        title: "توزيع قضايا الاحتيال حسب نمط المخالفة (Fraud Typology)",
        chartType: "donut",
        category: "التصنيف الجنائي",
        description: "تحليل نسبي لأنماط الاحتيال المكتشفة في العمليات والمشتريات والخزينة.",
        dataPoints: [
          { label: "احتيال الفواتير والموردين الوهميين", value: 38, color: "#f43f5e", status: "حرج" },
          { label: "تضارب المصالح والعمولات السرية", value: 26, color: "#f97316", status: "عالي" },
          { label: "التلاعب ببدلات ومصروفات السفر", value: 16, color: "#eab308", status: "متوسط" },
          { label: "اختلاس الأصول والمخزون", value: 12, color: "#6366f1", status: "متوسط" },
          { label: "التلاعب بالقوائم المالية والإيرادات", value: 8, color: "#10b981", status: "منخفض" }
        ]
      },
      {
        id: "CHART-F-02",
        title: "فحص قانون بنفورد: التوزيع الفعلي مقابل المتوقع للرقم الأول",
        chartType: "bar",
        category: "التحليل الرقمي الجنائي",
        description: "مقارنة تكرار الرقم الأول في الفواتير (1-9) لكشف المبالغ المصطنعة.",
        dataPoints: [
          { label: "الرقم 1", value: 30.8, benchmark: 30.1, status: "طبيعي ✓" },
          { label: "الرقم 2", value: 17.9, benchmark: 17.6, status: "طبيعي ✓" },
          { label: "الرقم 3", value: 12.4, benchmark: 12.5, status: "طبيعي ✓" },
          { label: "الرقم 4", value: 9.8, benchmark: 9.7, status: "طبيعي ✓" },
          { label: "الرقم 5", value: 8.2, benchmark: 7.9, status: "طبيعي ✓" },
          { label: "الرقم 6", value: 6.9, benchmark: 6.7, status: "طبيعي ✓" },
          { label: "الرقم 7", value: 5.7, benchmark: 5.8, status: "طبيعي ✓" },
          { label: "الرقم 8", value: 4.8, benchmark: 5.1, status: "طبيعي ✓" },
          { label: "الرقم 9", value: 3.5, benchmark: 4.6, status: "طبيعي ✓" }
        ]
      },
      {
        id: "CHART-F-03",
        title: "حجم البلاغات وسرعة المعالجة حسب الأرباع السنوية",
        chartType: "line",
        category: "زمن الاستجابة والفعالية",
        description: "تتبع عدد البلاغات الواردة مقابل الحالات التي تم إغلاقها واسترداد أموالها.",
        dataPoints: [
          { label: "الربع الأول Q1", value: 18, benchmark: 16, status: "مغلقة 88%" },
          { label: "الربع الثاني Q2", value: 24, benchmark: 22, status: "مغلقة 91%" },
          { label: "الربع الثالث Q3", value: 15, benchmark: 14, status: "مغلقة 93%" },
          { label: "الربع الرابع Q4", value: 11, benchmark: 10, status: "مغلقة 90%" }
        ]
      }
    ],
    detailRecords: [
      {
        id: "REC-F-01",
        code: "FRD-RULE-01",
        title: "رصد الفواتير المجزأة دون سقف الصلاحية (Split Invoices)",
        domain: "المشتريات والعقود",
        category: "تجاوز الصلاحيات",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "0 فواتير مشبوهة",
        targetValue: "صفر تجاوزات",
        department: "إدارة سلاسل الإمداد",
        daxFormula: "CALCULATE(COUNT(Invoices[ID]), Invoices[Amount] > 49000 && Invoices[Amount] < 50000, ALLEXCEPT(Invoices, Invoices[VendorID], Invoices[Date]))",
        notes: "تم إيقاف 3 عمليات تجزئة وتطبيق تدقيق آلي قبل إصدار أمر الصرف."
      },
      {
        id: "REC-F-02",
        code: "FRD-RULE-02",
        title: "مطابقة الحسابات البنكية للموردين مع سجلات الموظفين (Ghost Vendors)",
        domain: "المدفوعات والمصروفات",
        category: "تضارب المصالح",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "100% مطابقة نظيفة",
        targetValue: "100% فحص دوري",
        department: "الرقابة المالية والخزينة",
        daxFormula: "LOOKUPVALUE(Employees[Name], Employees[IBAN], Vendors[IBAN])",
        notes: "تم فحص 480 حساباً بنكياً للموردين والتأكد من انعدام أي تطابق مع موظفي المنشأة."
      },
      {
        id: "REC-F-03",
        code: "FRD-RULE-03",
        title: "رصد المدفوعات في عطلات نهاية الأسبوع وساعات خارج الدوام",
        domain: "الخزينة والعمليات البنكية",
        category: "العمليات الشاذة",
        severityOrPriority: "عالية ⚠️",
        status: "قيد المعالجة ⚡",
        metricValue: "2 معاملة مفحوصة",
        targetValue: "صفر بدون موافقة",
        department: "العمليات المصرفية",
        daxFormula: "CALCULATE(SUM(Payments[Amount]), WEEKDAY(Payments[Date]) IN {6, 7} || Payments[Hour] > 18)",
        notes: "معاملتان معتمدتان استثنائياً لتسوية رسوم جمركية ومرفق التبرير النظامي."
      },
      {
        id: "REC-F-04",
        code: "FRD-RULE-04",
        title: "تحليل تكرار عناوين IP في طلبات الاسترداد والمصروفات النثرية",
        domain: "الموارد البشرية والمصروفات",
        category: "التلاعب بالمستندات",
        severityOrPriority: "متوسطة ⚙️",
        status: "مكتمل ومحقق ✓",
        metricValue: "100% تحقق رقمي",
        targetValue: "< 2 تكرارات",
        department: "الشؤون الإدارية",
        daxFormula: "DISTINCTCOUNT(Claims[IPAddress]) / COUNT(Claims[ClaimID])",
        notes: "تفعيل التحقق الثنائي للمطالبات المالية الشخصية."
      },
      {
        id: "REC-F-05",
        code: "FRD-RULE-05",
        title: "متابعة وتحديث خطة حماية المبلغين وسرية البلاغات",
        domain: "الحوكمة والالتزام",
        category: "قنوات الإبلاغ",
        severityOrPriority: "عالية ⚠️",
        status: "مكتمل ومحقق ✓",
        metricValue: "100% تشفير وسرية",
        targetValue: "100% امتثال للائحة",
        department: "لجنة المراجعة والتحقيق",
        daxFormula: "DIVIDE([Encrypted_Reports], [Total_Whistleblower_Reports], 1)",
        notes: "منصة إبلاغ مشفرة بالكامل مستقلة عن شبكة المنشأة الداخلية."
      },
      {
        id: "REC-F-06",
        code: "FRD-RULE-06",
        title: "فحص تسعير العقود ومقارنتها بأسعار السوق المرجعية (Bid Rigging)",
        domain: "المنافسات والعقود",
        category: "التواطؤ في التسعير",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "انحراف 2.4% (طبيعي)",
        targetValue: "انحراف < 5%",
        department: "إدارة المشتريات الاستراتيجية",
        daxFormula: "STDEV.P(Bids[Price]) / AVERAGE(Bids[Price])",
        notes: "استبعاد عطاءين بسبب تطابق كود مصدر عرض الأسعار والتسعير الموحد."
      }
    ],
    deliverables: [
      {
        id: "DEL-PBI-F-01",
        title: "نموذج بيانات Power BI ومصفوفة مؤشرات الاحتيال (Data Model & DAX)",
        type: "dataset",
        extension: "xlsx",
        filename: "PowerBI_Fraud_Analytics_Model_v4.xlsx",
        description: "ملف جداول البيانات الكامل، مقاييس DAX الجاهزة، وسجل المعاملات المفحوصة والمؤشرات الحمراء.",
        badge: "نموذج بيانات شامل 📊"
      },
      {
        id: "DEL-PBI-F-02",
        title: "دليل المواصفات الفنية وهندسة لوحة كشف الاحتيال للجان المراجعة",
        type: "report",
        extension: "docx",
        filename: "Fraud_Dashboard_Architecture_Guide.docx",
        description: "الدليل المعتمد لتصميم لوحة كشف الاحتيال، معايير التحقيق، وحوكمة إحالة القضايا للجهات القضائية.",
        badge: "دليل معماري رسمي 📄"
      },
      {
        id: "DEL-PBI-F-03",
        title: "قالب سجل التحقيقات الجنائية وتتبع الاسترداد المالي",
        type: "template",
        extension: "xlsx",
        filename: "Forensic_Investigation_Recovery_Tracker.xlsx",
        description: "سجل مفصل لتوثيق الأدلة الجنائية، مراحل الاستجواب، والأموال المحجوزة والمستردة.",
        badge: "سجل التحقيق 📊"
      },
      {
        id: "DEL-PBI-F-04",
        title: "ميثاق وسياسة قناة الإبلاغ السري وحماية المبلغين",
        type: "model",
        extension: "docx",
        filename: "Whistleblower_Protection_Policy_SOP.docx",
        description: "اللائحة المعتمدة لضمان سرية البلاغات وآليات المكافآت والحماية من الإجراءات الانتقامية.",
        badge: "سياسة معتمدة 📄"
      }
    ],
    daxCalculations: [
      {
        name: "Total Fraud Exposure SAR",
        description: "حساب إجمالي المبالغ المعرضة لمخاطر الاحتيال المالي من كافة السجلات النشطة.",
        formula: "Fraud_Exposure = SUMX(FILTER(Transactions, Transactions[IsRedFlag] = TRUE()), Transactions[Amount])",
        businessImpact: "تحديد حجم المخصص المالي المطلوب وتحديث مصفوفة مخاطر لجنة المراجعة."
      },
      {
        name: "Benford 1st Digit Observed Frequency",
        description: "استخراج التكرار النسبي الفعلي للرقم الأول في فواتير المشتريات لمطابقته مع توزيع بنفورد.",
        formula: "Benford_Freq = DIVIDE(COUNTROWS(FILTER(Invoices, VALUE(LEFT(FORMAT(Invoices[Amount], \"0\"), 1)) = SELECTEDVALUE(Digits[Digit]))), COUNTROWS(Invoices), 0)",
        businessImpact: "اكتشاف الفواتير المصطنعة والمبالغ الوهمية بدون الحاجة لفحص يدوي."
      },
      {
        name: "Whistleblower Case Resolution Velocity",
        description: "متوسط عدد الأيام المستغرقة لإغلاق ملفات البلاغات وتقديم التقرير النهائي.",
        formula: "Case_Resolution_Days = AVERAGEX(FILTER(Cases, Cases[Status] = \"Closed\"), DATEDIFF(Cases[ReportDate], Cases[CloseDate], DAY))",
        businessImpact: "قياس كفاءة وسرعة فريق التحقيق الداخلي وتفادي طمس الأدلة."
      }
    ]
  },

  // =========================================================================
  // 2. DATA GOVERNANCE, PDPL & NDMO PLATFORM — حوكمة البيانات والخصوصية
  // =========================================================================
  {
    id: "POWER-BI-DATA-PDPL",
    code: "PBI-DATA-02",
    nameArabic: "منصة حوكمة البيانات الوطنية والخصوصية (Data Governance & PDPL-NDMO Dashboard)",
    nameEnglish: "National Data Governance & Privacy Analytics Platform",
    category: "حوكمة البيانات والخصوصية الرقمية",
    version: "v3.8 Enterprise",
    frameworks: ["NDMO Data Management Standards", "SDAIA PDPL", "ISO 8000 Data Quality", "DAMA DMBOK2"],
    themeColor: "indigo",
    badge: "حوكمة البيانات والخصوصية 🛡️",
    summary: "لوحة ذكية متكاملة لمراقبة الامتثال لضوابط مكتب إدارة البيانات الوطنية NDMO ونظام حماية البيانات الشخصية PDPL وجودة البيانات.",
    description: "منصة تنفيذية تربط بين مؤشرات جودة البيانات (DQI)، سجل أنشطة المعالجة (RoPA)، تقييمات الأثر على الخصوصية (DPIA)، إدارة نقل البيانات عبر الحدود، ومستويات نضج المجالات الخمسة عشر لمكتب إدارة البيانات الوطنية بمكتب الذكاء الاصطناعي وسدايا.",
    architecturePillars: [
      {
        number: "01",
        title: "مؤشر نضج مجالات NDMO الخمسة عشر",
        subtitle: "15 NDMO Domains Maturity Radar",
        description: "تتبع مستوى النضج (1-5) في مجالات حوكمة البيانات، الفهرسة، إدارة البيانات الرئيسية والبيانات الوصفية.",
        metricsCount: "15 مجالاً رئيسياً",
        daxCore: "NDMO_Score = AVERAGE(NDMO_Domains[MaturityLevel]) / 5 * 100"
      },
      {
        number: "02",
        title: "مؤشر جودة البيانات الشامل (DQI)",
        subtitle: "Data Quality Index Across 6 Dimensions",
        description: "قياس الدقة، الاكتمال، الاتساق، التوقيت، الفرادة، والصلاحية لكافة حقول البيانات الحرجة في المنشأة.",
        metricsCount: "6 أبعاد لجودة البيانات",
        daxCore: "DQI = ([Accuracy] * 0.25) + ([Completeness] * 0.25) + ([Consistency] * 0.20) + ([Timeliness] * 0.15) + ([Uniqueness] * 0.15)"
      },
      {
        number: "03",
        title: "سجل أنشطة المعالجة والأساس النظامي RoPA",
        subtitle: "Record of Processing Activities & Legal Basis",
        description: "حصر الأنشطة المعالجة للبيانات الشخصية، السند النظامي (موافقة / مصلحة مشروعة / عقد)، وفئات البيانات الحساسة.",
        metricsCount: "100% تغطية للأنشطة",
        daxCore: "RoPA_Coverage = DIVIDE(COUNTROWS(FILTER(Processes, Processes[HasRoPA] = TRUE)), COUNTROWS(Processes), 0)"
      },
      {
        number: "04",
        title: "لوحة تقييم الأثر على الخصوصية (DPIA Tracker)",
        subtitle: "Data Protection Impact Assessment Velocity",
        description: "تتبع المشاريع والأنظمة الجديدة، تصنيف مخاطر الخصوصية، والإجراءات الوقائية لتقليل الأثر.",
        metricsCount: "100% للمشاريع عالية الخطورة",
        daxCore: "DPIA_Compliance = DIVIDE([Completed_DPIA_Projects], [High_Risk_Projects_Total], 1)"
      },
      {
        number: "05",
        title: "رادار نقل البيانات عبر الحدود والسيادة",
        subtitle: "Cross-Border Transfer & Sovereignty Monitor",
        description: "مراقبة تدفقات البيانات خارج المملكة، شهادات الملاءمة، والضمانات التعاقدية الصارمة المعتمدة من سدايا.",
        metricsCount: "صفر تسريب غير نظامي",
        daxCore: "CrossBorder_Audited = COUNTROWS(FILTER(Transfers, Transfers[SDAIA_Approved] = TRUE))"
      },
      {
        number: "06",
        title: "إدارة طلبات أصحاب البيانات وموافقات PDPL",
        subtitle: "Data Subject Requests (DSR) & Consent Center",
        description: "تتبع طلبات الوصول، التصحيح، الحذف، وسحب الموافقة مع قياس الالتزام بالمهلة النظامية (30 يوماً).",
        metricsCount: "إغلاق الطلبات < 14 يوماً",
        daxCore: "DSR_SLA_Rate = DIVIDE(COUNTROWS(FILTER(DSR, DSR[DaysToClose] <= 30)), COUNTROWS(DSR), 0)"
      }
    ],
    kpiCards: [
      {
        id: "KPI-D-01",
        title: "مؤشر الامتثال لضوابط NDMO الوطنية",
        value: "94.2%",
        subValue: "مستوى النضج العام: 4.3 / 5",
        change: "+5.8%",
        trend: "up",
        statusColor: "indigo",
        badge: "امتثال متميز ✓",
        description: "نسبة استيفاء مواصفات وضوابط مكتب إدارة البيانات الوطنية عبر كافة المجالات الـ 15."
      },
      {
        id: "KPI-D-02",
        title: "مؤشر جودة البيانات المؤسسي (DQI)",
        value: "96.8%",
        subValue: "دقة 98.2% | اكتمال 97.4%",
        change: "+3.1%",
        trend: "up",
        statusColor: "emerald",
        badge: "جودة ممتازة ✓",
        description: "المعدل التراكمي لجودة وحوكمة البيانات في مستودعات البيانات والأنظمة التشغيلية الأساسية."
      },
      {
        id: "KPI-D-03",
        title: "تغطية سجل أنشطة المعالجة (RoPA)",
        value: "100%",
        subValue: "64 مسار معالجة موثق بالكامل",
        change: "0%",
        trend: "neutral",
        statusColor: "emerald",
        badge: "تغطية تامة ✓",
        description: "نسبة توثيق السند النظامي وفئات البيانات الشخصية المعالجة وفق متطلبات نظام PDPL."
      },
      {
        id: "KPI-D-04",
        title: "متوسط زمن إغلاق طلبات أصحاب البيانات (DSR)",
        value: "6.4 أيام",
        subValue: "الحد النظامي الأقصى: 30 يوماً",
        change: "-1.8 يوم",
        trend: "down",
        statusColor: "cyan",
        badge: "استجابة فائقة ✓",
        description: "سرعة تنفيذ طلبات الوصول، تصحيح البيانات، أو محوها المستلمة عبر البوابة الرسمية."
      },
      {
        id: "KPI-D-05",
        title: "أصول البيانات المفهرسة والمصنفة",
        value: "1,420 أصلاً",
        subValue: "سري للغاية 18% | سري 34%",
        change: "+120 أصلاً",
        trend: "up",
        statusColor: "purple",
        badge: "فهرسة شاملة ✓",
        description: "إجمالي جداول وقواعد البيانات المفهرسة في قاموس البيانات ومصنفة أمنياً."
      }
    ],
    visualCharts: [
      {
        id: "CHART-D-01",
        title: "مستوى النضج في مجالات NDMO الرئيسية (15 Domains)",
        chartType: "radar",
        category: "النضج المؤسسي",
        description: "تقييم نضج إدارة وحوكمة البيانات مقارنة بالمستهدف الوطني.",
        dataPoints: [
          { label: "حوكمة البيانات", value: 4.8, benchmark: 4.0, status: "رائد" },
          { label: "جودة البيانات", value: 4.6, benchmark: 4.0, status: "متقدم" },
          { label: "إدارة البيانات الوصفية", value: 4.4, benchmark: 4.0, status: "متقدم" },
          { label: "البيانات المفتوحة والمشاركة", value: 4.2, benchmark: 3.5, status: "متقدم" },
          { label: "أمن وحماية البيانات", value: 4.9, benchmark: 4.5, status: "رائد" },
          { label: "إدارة البيانات الرئيسية (MDM)", value: 4.3, benchmark: 3.8, status: "متقدم" },
          { label: "مستودعات البيانات و BI", value: 4.7, benchmark: 4.0, status: "رائد" },
          { label: "الاحتفاظ والاسترداد", value: 4.5, benchmark: 4.0, status: "متقدم" }
        ]
      },
      {
        id: "CHART-D-02",
        title: "أبعاد جودة البيانات الستة (Data Quality Dimensions)",
        chartType: "bar",
        category: "فحص الجودة",
        description: "نسبة التحقق الفعلي لكل بُعد من أبعاد ISO 8000.",
        dataPoints: [
          { label: "الدقة (Accuracy)", value: 98.2, benchmark: 95.0, status: "ممتاز ✓" },
          { label: "الاكتمال (Completeness)", value: 97.4, benchmark: 95.0, status: "ممتاز ✓" },
          { label: "الاتساق (Consistency)", value: 96.1, benchmark: 90.0, status: "ممتاز ✓" },
          { label: "التوقيت والحداثة (Timeliness)", value: 95.8, benchmark: 90.0, status: "ممتاز ✓" },
          { label: "عدم التكرار (Uniqueness)", value: 99.1, benchmark: 98.0, status: "ممتاز ✓" },
          { label: "الصلاحية ومطابقة النمط (Validity)", value: 97.9, benchmark: 95.0, status: "ممتاز ✓" }
        ]
      },
      {
        id: "CHART-D-03",
        title: "توزيع تصنيف أصول البيانات وفق السياسة الوطنية",
        chartType: "donut",
        category: "تصنيف البيانات",
        description: "توزيع الأصول الرقمية حسب مستويات الحساسية الأربعة المعتمدة.",
        dataPoints: [
          { label: "سري للغاية (Top Secret)", value: 18, color: "#e11d48", status: "حرج" },
          { label: "سري (Confidential)", value: 34, color: "#ea580c", status: "عالي" },
          { label: "مقيد (Restricted)", value: 28, color: "#4f46e5", status: "متوسط" },
          { label: "عام (Public)", value: 20, color: "#10b981", status: "عام" }
        ]
      }
    ],
    detailRecords: [
      {
        id: "REC-D-01",
        code: "NDMO-GOV-01",
        title: "تفعيل مكتب إدارة البيانات وتعيين مشرفي البيانات (Data Stewards)",
        domain: "حوكمة البيانات",
        category: "الهيكل التنظيمي",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "18 مشرف بيانات معتمد",
        targetValue: "تغطية كافة القطاعات",
        department: "مكتب إدارة البيانات (DMO)",
        daxFormula: "COUNTROWS(FILTER(Departments, Departments[HasDataSteward] = TRUE))",
        notes: "تم تعيين واعتماد مشرفي البيانات في كافة الإدارات والوحدات التشغيلية."
      },
      {
        id: "REC-D-02",
        code: "PDPL-COMP-02",
        title: "استيفاء شروط إشعار الخصوصية والحصول على الموافقة الصريحة",
        domain: "حماية البيانات الشخصية",
        category: "الموافقات والإشعارات",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "100% قنوات محدثة",
        targetValue: "100% امتثال للائحة",
        department: "الشؤون القانونية والامتثال",
        daxFormula: "DIVIDE([Updated_Consent_Channels], [Total_Customer_Channels], 1)",
        notes: "تحديث شروط الخصوصية على البوابة والتطبيق الإلكتروني وربط سجل الموافقات بالهوية."
      },
      {
        id: "REC-D-03",
        code: "DQ-RULE-03",
        title: "قواعد التحقق الآلي من صحة أرقام الهويات الوطنية والإقامات والـ IBAN",
        domain: "جودة البيانات",
        category: "صحة السجلات",
        severityOrPriority: "عالية ⚠️",
        status: "مكتمل ومحقق ✓",
        metricValue: "99.8% دقة السجلات",
        targetValue: "> 99.5%",
        department: "تقنية المعلومات والبيانات",
        daxFormula: "DIVIDE(COUNTROWS(FILTER(Customers, Customers[IsValidNationalID] = TRUE)), COUNTROWS(Customers), 0)",
        notes: "تطبيق خوارزمية Modulus 10 لفحص الهوية الوطنية عند الإدخال اللحظي."
      },
      {
        id: "REC-D-04",
        code: "PDPL-TRF-04",
        title: "تدقيق الضمانات التعاقدية لنقل البيانات خارج الحدود (Cross-Border)",
        domain: "سيادة ونقل البيانات",
        category: "الامتثال السحابي",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "0 نقل غير معتمد",
        targetValue: "100% موافقة سدايا",
        department: "أمن المعلومات والأمن السيبراني",
        daxFormula: "COUNTROWS(FILTER(CloudVendors, CloudVendors[IsCrossBorder] = TRUE && CloudVendors[SDAIA_Permit] = BLANK()))",
        notes: "كافة البيانات الحساسة مستضافة داخل النطاق الجغرافي للمملكة."
      },
      {
        id: "REC-D-05",
        code: "NDMO-CAT-05",
        title: "أتمتة وتحديث قاموس البيانات وفهرس الأصول الرقمية (Data Catalog)",
        domain: "فهرسة وتصنيف البيانات",
        category: "البيانات الوصفية",
        severityOrPriority: "متوسطة ⚙️",
        status: "مكتمل ومحقق ✓",
        metricValue: "1,420 جدول مفهرس",
        targetValue: "> 1,300 جدول",
        department: "إدارة البيانات والذكاء الاصطناعي",
        daxFormula: "COUNT(DataAssets[AssetID])",
        notes: "ربط الفهرس الآلي بمستودعات البيانات ومحركات الاستعلام."
      },
      {
        id: "REC-D-06",
        code: "PDPL-DSR-06",
        title: "بوابة الخدمة الذاتية لممارسة حقوق أصحاب البيانات الشخصية (DSR Portal)",
        domain: "حقوق أصحاب البيانات",
        category: "تجربة العملاء",
        severityOrPriority: "عالية ⚠️",
        status: "مكتمل ومحقق ✓",
        metricValue: "متوسط 6.4 أيام للإغلاق",
        targetValue: "< 14 يوماً",
        department: "خدمة العملاء والعمليات",
        daxFormula: "AVERAGE(DSR_Requests[TurnaroundDays])",
        notes: "تم إغلاق 142 طلباً بنجاح وتوفير نسخ البيانات المشفرة للعملاء."
      }
    ],
    deliverables: [
      {
        id: "DEL-PBI-D-01",
        title: "نموذج Power BI الموحد لضوابط NDMO ومؤشرات DQI و PDPL",
        type: "dataset",
        extension: "xlsx",
        filename: "PowerBI_DataGov_PDPL_Enterprise_Model.xlsx",
        description: "قاعدة البيانات المتكاملة، مقاييس DAX لحساب DQI، وسجل أصول البيانات وفهرس التصنيف الوطني.",
        badge: "نموذج بيانات DQI 📊"
      },
      {
        id: "DEL-PBI-D-02",
        title: "دليل المواصفات الفنية وهندسة منصة حوكمة البيانات والخصوصية",
        type: "report",
        extension: "docx",
        filename: "Data_Governance_Privacy_PBI_Specs.docx",
        description: "الدليل المعتمد لتصميم لوحات حوكمة البيانات، مواءمة NDMO، ومؤشرات الامتثال لسدايا.",
        badge: "دليل المواصفات 📄"
      },
      {
        id: "DEL-PBI-D-03",
        title: "سجل أنشطة معالجة البيانات الشخصية المعتمد (RoPA Master Template)",
        type: "template",
        extension: "xlsx",
        filename: "PDPL_RoPA_Data_Processing_Register.xlsx",
        description: "مصفوفة حصر مسارات المعالجة، السند النظامي، وفترات الاحتفاظ بالبيانات وفق متطلبات سدايا.",
        badge: "سجل RoPA 📊"
      },
      {
        id: "DEL-PBI-D-04",
        title: "دليل إجراءات تقييم الأثر على حماية البيانات (DPIA Framework SOP)",
        type: "model",
        extension: "docx",
        filename: "PDPL_DPIA_Methodology_Guideline.docx",
        description: "منهجية الفحص المسبق للمشاريع الجديدة، تقييم مخاطر الخصوصية، وتدابير المعالجة الإلزامية.",
        badge: "منهجية DPIA 📄"
      }
    ],
    daxCalculations: [
      {
        name: "Enterprise Data Quality Index (DQI)",
        description: "المؤشر المرجح لجودة البيانات عبر الأبعاد الستة (الدقة، الاكتمال، الاتساق، التوقيت، الفرادة، الصلاحية).",
        formula: "Enterprise_DQI = ([Dim_Accuracy] * 0.25) + ([Dim_Completeness] * 0.25) + ([Dim_Consistency] * 0.20) + ([Dim_Timeliness] * 0.15) + ([Dim_Uniqueness] * 0.15)",
        businessImpact: "منح القيادة التنفيذية درجة ثقة معتمدة في البيانات المستخدمة في التقارير المالية والقرارات الاستراتيجية."
      },
      {
        name: "NDMO Overall Maturity Percentage",
        description: "حساب نسبة الإنجاز والامتثال التراكمية لمواصفات مكتب إدارة البيانات الوطنية الـ 15.",
        formula: "NDMO_Compliance_Pct = DIVIDE(SUM(NDMO_Domain_Scores[ActualScore]), SUM(NDMO_Domain_Scores[MaxScore]), 0) * 100",
        businessImpact: "تأكيد جاهزية المنشأة لعمليات التقييم والتدقيق الوطني من الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)."
      },
      {
        name: "PDPL Cross-Border Compliance Rate",
        description: "معدل تدفقات البيانات المنقولة دولياً الحاصلة على موافقة نظامية صريحة.",
        formula: "CrossBorder_Rate = DIVIDE(COUNTROWS(FILTER(DataFlows, DataFlows[IsApproved] = TRUE())), COUNTROWS(DataFlows), 1)",
        businessImpact: "حماية المنشأة من الغرامات والعقوبات النظامية المترتبة على نقل البيانات الشخصية خارج المملكة دون مسوغ."
      }
    ]
  },

  // =========================================================================
  // 3. BANKING CYBER GOVERNANCE PLATFORM — حوكمة الأمن السيبراني للقطاع المصرفي
  // =========================================================================
  {
    id: "POWER-BI-SAMA-CYBER",
    code: "PBI-SAMA-03",
    nameArabic: "منصة حوكمة الأمن السيبراني للقطاع المصرفي (SAMA CSF + VAPT + BCM Dashboard)",
    nameEnglish: "Banking Cyber Governance & Resilience Platform (SAMA CSF / VAPT / BCM)",
    category: "الأمن السيبراني المصرفي واستمرارية الأعمال",
    version: "v5.2 Banking Grade",
    frameworks: ["SAMA Cybersecurity Framework (CSF)", "SAMA BCM Framework", "SAMA Cloud Framework", "PCI-DSS v4.0", "SWIFT CSP"],
    themeColor: "cyan",
    badge: "الأمن السيبراني المصرفي 🏦",
    summary: "لوحة رقابية وتنفيذية متقدمة للبنوك والمؤسسات المالية لمتابعة ضوابط البنك المركزي السعودي SAMA CSF، اختبارات الاختراق VAPT، واستمرارية الأعمال BCM.",
    description: "منصة ذكية متخصصة توفر رؤية شاملة للجان المخاطر والمراجعة المصرفية لمتابعة الامتثال لإطار الأمن السيبراني للبنك المركزي السعودي، تتبع زمن معالجة الثغرات الأمنية (MTTR)، جاهزية مراكز التعافي من الكوارث DRP/BCP، مراقبة الوصول المميز PAM، والتوافق مع معايير مدفوعات SWIFT و PCI-DSS.",
    architecturePillars: [
      {
        number: "01",
        title: "لوحة الامتثال لإطار SAMA CSF المحدث",
        subtitle: "SAMA Cybersecurity Framework Maturity",
        description: "مراقبة مستويات النضج والضوابط الإلزامية عبر القيادة والحوكمة، الدفاع السيبراني، المرونة والطرف الثالث.",
        metricsCount: "282 ضابطاً مصرفياً",
        daxCore: "SAMA_CSF_Maturity = AVERAGE(SAMA_Controls[MaturityLevel]) / 5 * 100"
      },
      {
        number: "02",
        title: "رادار اختبارات الاختراق ومعالجة الثغرات VAPT",
        subtitle: "VAPT Remediation Velocity & MTTR Radar",
        description: "تتبع الثغرات المكتشفة في الأنظمة البنكية، التطبيقات، والشبكات، مع مراقبة مهلة المعالجة الصارمة (14 يوماً للحرجة).",
        metricsCount: "زمن معالجة MTTR < 8 أيام",
        daxCore: "VAPT_MTTR = AVERAGEX(FILTER(Vulnerabilities, Vulnerabilities[Status] = 'Closed'), DATEDIFF(Vulnerabilities[DiscoveredDate], Vulnerabilities[ClosedDate], DAY))"
      },
      {
        number: "03",
        title: "لوحة الجاهزية المصرفية واستمرارية الأعمال BCM/DRP",
        subtitle: "Banking Resilience, RTO & RPO Monitor",
        description: "مراقبة تحقيق مستهدفات RTO (< 60 دقيقة للأنظمة البنكية الحرجة) و RPO (صفر فقدان للبيانات المالية) ونتائج تمارين التحويل الحي.",
        metricsCount: "100% نجاح تمارين DRP",
        daxCore: "DRP_Success_Rate = DIVIDE(COUNTROWS(FILTER(DR_Drills, DR_Drills[RTO_Met] = TRUE && DR_Drills[RPO_Met] = TRUE)), COUNTROWS(DR_Drills), 0)"
      },
      {
        number: "04",
        title: "مراقبة إدارة الوصول المميز وحسابات المسؤولين PAM",
        subtitle: "Privileged Access Management & Session Recording",
        description: "تتبع جلسات الوصول المميز لقواعد البيانات الحساسة والخوادم المركزية، المصادقة المتعددة MFA، والتسجيل المرئي للجلسات.",
        metricsCount: "100% تسجيل وجلسات مراقبة",
        daxCore: "PAM_Coverage = DIVIDE([PAM_Protected_Servers], [Total_Critical_Servers], 1)"
      },
      {
        number: "05",
        title: "الامتثال لبرنامج أمن العملاء SWIFT CSP و PCI-DSS",
        subtitle: "SWIFT Customer Security Programme & PCI-DSS v4.0",
        description: "التحقق من استيفاء الضوابط الإلزامية لبيئة تحويل الأموال الدولية SWIFT وحماية بيانات بطاقات الدفع الإلكتروني.",
        metricsCount: "100% توافق معتمد",
        daxCore: "SWIFT_Compliance = DIVIDE(COUNTROWS(FILTER(SWIFT_Controls, SWIFT_Controls[Status] = 'Compliant')), COUNTROWS(SWIFT_Controls), 0)"
      },
      {
        number: "06",
        title: "مركز استخبارات التهديدات والإنذار المبكر (SOC CTI)",
        subtitle: "SOC Cyber Threat Intelligence & Incident Velocity",
        description: "رصد التهديدات السيبرانية الموجهة للقطاع المالي، محاولات حجب الخدمة DDoS، وسرعة الاحتواء والتعافي.",
        metricsCount: "زمن احتواء < 15 دقيقة",
        daxCore: "MTTD_SOC = AVERAGEX(Incidents, DATEDIFF(Incidents[StartTime], Incidents[DetectedTime], MINUTE))"
      }
    ],
    kpiCards: [
      {
        id: "KPI-S-01",
        title: "معدل الامتثال العام لإطار SAMA CSF",
        value: "97.6%",
        subValue: "مستوى النضج العام: 4.6 / 5 (متقدم)",
        change: "+2.4%",
        trend: "up",
        statusColor: "cyan",
        badge: "نضج مصرفي متقدم ✓",
        description: "نسبة استيفاء الضوابط الإلزامية لإطار الأمن السيبراني للبنك المركزي السعودي عبر كافة المجالات."
      },
      {
        id: "KPI-S-02",
        title: "متوسط زمن معالجة الثغرات الحرجة (MTTR)",
        value: "6.2 أيام",
        subValue: "المهلة القصوى لـ SAMA: 14 يوماً",
        change: "-3.1 يوم",
        trend: "down",
        statusColor: "emerald",
        badge: "معالجة فائقة ✓",
        description: "معدل سرعة إغلاق ومعالجة الثغرات الأمنية الحرجة المكتشفة في اختبارات VAPT والفحص الدوري."
      },
      {
        id: "KPI-S-03",
        title: "جاهزية مراكز التعافي من الكوارث (DRP Readiness)",
        value: "100%",
        subValue: "RTO محقق: 38 دقيقة (الهدف < 60)",
        change: "0%",
        trend: "neutral",
        statusColor: "emerald",
        badge: "جاهزية كاملة ✓",
        description: "مستوى الجاهزية التشغيلية لمركز البيانات البديل وتحقيق مستهدفات RPO الصفري و RTO."
      },
      {
        id: "KPI-S-04",
        title: "تغطية إدارة الوصول المميز (PAM Coverage)",
        value: "100%",
        subValue: "340 خادماً وقاعدة بيانات محمية",
        change: "0%",
        trend: "neutral",
        statusColor: "indigo",
        badge: "حماية مطلقة ✓",
        description: "نسبة الخوادم والأنظمة البنكية المركزية الخاضعة للمصادقة متعددة العوامل والتسجيل المشفر."
      },
      {
        id: "KPI-S-05",
        title: "الامتثال لبرنامج SWIFT CSP ومطابقة PCI-DSS",
        value: "100%",
        subValue: "شهادات الامتثال سارية ومعتمدة",
        change: "0%",
        trend: "neutral",
        statusColor: "purple",
        badge: "اعتماد دولي ✓",
        description: "استيفاء كافة المعايير الإلزامية لتحويل الأموال عبر شبكة سويفت وحماية بطاقات الدفع."
      }
    ],
    visualCharts: [
      {
        id: "CHART-S-01",
        title: "مستويات الامتثال لإطار SAMA CSF عبر المجالات الأربعة الرئيسية",
        chartType: "radar",
        category: "مجالات SAMA الرئيسية",
        description: "توزيع نسب الامتثال والنضج في إطار الأمن السيبراني المصرفي.",
        dataPoints: [
          { label: "1. القيادة والحوكمة السيبرانية", value: 98.4, benchmark: 95.0, status: "مكتمل ✓" },
          { label: "2. الدفاع السيبراني والعمليات", value: 97.2, benchmark: 95.0, status: "مكتمل ✓" },
          { label: "3. المرونة السيبرانية واستمرارية الأعمال", value: 99.0, benchmark: 95.0, status: "مكتمل ✓" },
          { label: "4. حوكمة مخاطر الأطراف الخارجية والموردين", value: 95.8, benchmark: 92.0, status: "مكتمل ✓" }
        ]
      },
      {
        id: "CHART-S-02",
        title: "مصفوفة الثغرات المكتشفة وزمن المعالجة الفعلي (VAPT Burndown)",
        chartType: "bar",
        category: "اختبارات الاختراق",
        description: "توزيع الثغرات حسب درجة الخطورة وسرعة الإغلاق الفعلي.",
        dataPoints: [
          { label: "حرجة جداً (Critical) — مهلة 14 يوماً", value: 6.2, benchmark: 14.0, status: "معالجة سريعة ✓" },
          { label: "عالية (High) — مهلة 30 يوماً", value: 14.5, benchmark: 30.0, status: "معالجة سريعة ✓" },
          { label: "متوسطة (Medium) — مهلة 60 يوماً", value: 28.0, benchmark: 60.0, status: "معالجة سريعة ✓" },
          { label: "منخفضة (Low) — مهلة 90 يوماً", value: 42.0, benchmark: 90.0, status: "معالجة سريعة ✓" }
        ]
      },
      {
        id: "CHART-S-03",
        title: "نتائج اختبارات التحويل الحي واستعادة الأنظمة (DRP Drills Timeline)",
        chartType: "line",
        category: "استمرارية الأعمال",
        description: "معدل زمن استعادة الخدمات الحيوية (RTO الفعلي) خلال التمارين نصف السنوية.",
        dataPoints: [
          { label: "تمرين H1 2025", value: 48, benchmark: 60, status: "ناجح" },
          { label: "تمرين H2 2025", value: 44, benchmark: 60, status: "ناجح" },
          { label: "تمرين H1 2026", value: 41, benchmark: 60, status: "ناجح" },
          { label: "تمرين H2 2026 (الأخير)", value: 38, benchmark: 60, status: "ناجح ومتميز" }
        ]
      }
    ],
    detailRecords: [
      {
        id: "REC-S-01",
        code: "SAMA-GOV-01",
        title: "اعتماد استراتيجية الأمن السيبراني المصرفية ورفع التقارير للجنة المراجعة والمجلس",
        domain: "القيادة والحوكمة",
        category: "الحوكمة التنفيذية",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "100% تقارير ربع سنوية",
        targetValue: "100% التزام",
        department: "إدارة الأمن السيبراني CISO",
        daxFormula: "DIVIDE([Submitted_Board_Reports], [Required_Board_Reports], 1)",
        notes: "تم تقديم ومناقشة تقرير الربع الأخير مع لجنة المخاطر ومجلس الإدارة."
      },
      {
        id: "REC-S-02",
        code: "VAPT-OPS-02",
        title: "إجراء اختبارات الاختراق الشاملة (Red Teaming & VAPT) لكافة الخدمات المصرفية",
        domain: "الدفاع السيبراني",
        category: "تقييم الثغرات",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "0 ثغرات حرجة مفتوحة",
        targetValue: "صفر ثغرات متأخرة",
        department: "فريق اختبارات الاختراق والأمن الهجومي",
        daxFormula: "COUNTROWS(FILTER(Vulnerabilities, Vulnerabilities[Severity] = 'Critical' && Vulnerabilities[Status] = 'Open'))",
        notes: "تم إغلاق كافة الثغرات الحرجة وإعادة الفحص وإصدار شهادة الخلو الأمني."
      },
      {
        id: "REC-S-03",
        code: "BCM-SAMA-03",
        title: "تحقيق مستهدفات RTO و RPO لأنظمة التحويلات والمدفوعات الفورية (سريع / مدى)",
        domain: "المرونة واستمرارية الأعمال",
        category: "الأنظمة الحرجة",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "RTO 38 دقيقة | RPO صفري",
        targetValue: "RTO < 60 دقيقة",
        department: "إدارة استمرارية الأعمال وتقنية المعلومات",
        daxFormula: "AVERAGE(DR_Tests[ActualRTO_Minutes])",
        notes: "نجاح اختبار التحويل الحي للأنظمة البنكية الأساسية (Core Banking) بدون انقطاع للعملاء."
      },
      {
        id: "REC-S-04",
        code: "PAM-SAMA-04",
        title: "إلزامية المصادقة متعددة العوامل وتسجيل جلسات الوصول المميز (PAM & MFA)",
        domain: "إدارة الوصول والهوية",
        category: "التحكم في الوصول",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "100% تغطية وتشفير",
        targetValue: "100% التزام",
        department: "إدارة عمليات الأمن والشبكات (SOC)",
        daxFormula: "DIVIDE([MFA_Enforced_Users], [Privileged_Users_Total], 1)",
        notes: "تفعيل التسجيل الصوتي والمرئي الآلي لجلسات مهندسي النظم والموردين الخارجيين."
      },
      {
        id: "REC-S-05",
        code: "SWIFT-CSP-05",
        title: "التدقيق المستقل والتقييم السنوي لبيئة SWIFT CSP والشهادة المعتمدة",
        domain: "المدفوعات الدولية",
        category: "الامتثال لمعايير سويفت",
        severityOrPriority: "حرجة 🔥",
        status: "مكتمل ومحقق ✓",
        metricValue: "100% ضوابط مستوفاة",
        targetValue: "100% التزام",
        department: "العمليات المصرفية الدولية والتدقيق",
        daxFormula: "COUNTROWS(FILTER(SWIFT_Mandatory_Controls, SWIFT_Mandatory_Controls[Status] = 'Compliant')) / 25",
        notes: "تم إيداع تقرير التدقيق المستقل في بوابة SWIFT KYC-SA بنجاح."
      },
      {
        id: "REC-S-06",
        code: "CLOUD-SAMA-06",
        title: "الامتثال لضوابط الحوسبة السحابية للبنك المركزي ومراجعة تصنيف البيانات",
        domain: "الحوسبة السحابية والطرف الثالث",
        category: "الأمن السحابي",
        severityOrPriority: "عالية ⚠️",
        status: "مكتمل ومحقق ✓",
        metricValue: "100% استضافة محلية",
        targetValue: "100% امتثال للائحة",
        department: "إدارة هندسة السحابة والأمن",
        daxFormula: "DIVIDE([Compliant_Cloud_Services], [Total_Cloud_Services], 1)",
        notes: "كافة الخدمات السحابية معتمدة ومصنفة من هيئة الاتصالات والفضاء والبنك المركزي."
      }
    ],
    deliverables: [
      {
        id: "DEL-PBI-S-01",
        title: "نموذج بيانات Power BI للأمن السيبراني المصرفي (SAMA CSF & VAPT & BCM)",
        type: "dataset",
        extension: "xlsx",
        filename: "PowerBI_Banking_Cyber_SAMA_Model.xlsx",
        description: "مصفوفة ضوابط SAMA CSF الـ 282، سجل تتبع الثغرات VAPT، ومؤشرات اختبارات التحويل الحي DRP.",
        badge: "نموذج بيانات مصرفي 📊"
      },
      {
        id: "DEL-PBI-S-02",
        title: "دليل المواصفات الفنية وهندسة لوحة الأمن السيبراني المصرفي للجان المخاطر",
        type: "report",
        extension: "docx",
        filename: "Banking_Cyber_Dashboard_Specs_Guide.docx",
        description: "المواصفات القياسية لتصميم لوحات CISO ولجنة المخاطر المصرفية وتتبع مؤشرات الإنذار المبكر.",
        badge: "دليل معماري رسمي 📄"
      },
      {
        id: "DEL-PBI-S-03",
        title: "مصفوفة تتبع ثغرات اختبارات الاختراق وخطة المعالجة VAPT Remediation Tracker",
        type: "template",
        extension: "xlsx",
        filename: "VAPT_Vulnerability_Remediation_Tracker.xlsx",
        description: "سجل متابعة الثغرات، تصنيف CVSS، مهل المعالجة، والتحقق من الإغلاق النهائي.",
        badge: "سجل VAPT 📊"
      },
      {
        id: "DEL-PBI-S-04",
        title: "دليل إجراءات التحويل الحي واختبارات التعافي من الكوارث BCM/DRP المصرفية",
        type: "model",
        extension: "docx",
        filename: "Banking_DRP_Failover_Testing_Procedure.docx",
        description: "بروتوكول اختبار التحويل الحي لمراكز البيانات والأنظمة الحساسة وتحقيق مستهدفات RTO/RPO.",
        badge: "إجراءات التعافي 📄"
      }
    ],
    daxCalculations: [
      {
        name: "SAMA CSF Overall Maturity Score",
        description: "حساب مؤشر النضج المرجح لضوابط الأمن السيبراني للبنك المركزي عبر المستويات الخمسة.",
        formula: "SAMA_Maturity_Score = DIVIDE(SUM(SAMA_CSF_Controls[MaturityLevel]), COUNT(SAMA_CSF_Controls[ControlID]) * 5, 0) * 100",
        businessImpact: "تحديد مستوى الامتثال العام وتقديمه في التقرير الرقابي السنوي للبنك المركزي السعودي (ساما)."
      },
      {
        name: "VAPT Critical Vulnerability MTTR",
        description: "متوسط عدد الأيام المستغرقة لإغلاق الثغرات المصنفة كـ 'حرجة جداً' ومقارنتها بالمهلة النظامية.",
        formula: "Critical_MTTR_Days = AVERAGEX(FILTER(VAPT_Findings, VAPT_Findings[Severity] = \"Critical\" && VAPT_Findings[Status] = \"Closed\"), DATEDIFF(VAPT_Findings[DiscoveredDate], VAPT_Findings[ResolvedDate], DAY))",
        businessImpact: "تقليص نافذة التهديد السيبراني ومنع استغلال الثغرات في اختراق الأنظمة والخدمات المصرفية."
      },
      {
        name: "Banking Resilience Index (DRP RTO Compliance)",
        description: "نسبة اختبارات التحويل الحي لمراكز البيانات التي حققت مستهدف RTO أقل من 60 دقيقة و RPO صفري.",
        formula: "Resilience_Index = DIVIDE(COUNTROWS(FILTER(DR_Tests, DR_Tests[ActualRTO] <= 60 && DR_Tests[DataLoss] = 0)), COUNTROWS(DR_Tests), 0) * 100",
        businessImpact: "ضمان استمرارية العمليات المالية وتفادي الخسائر الفادحة في حالات الطوارئ وانقطاع الخدمات."
      }
    ]
  }
];
