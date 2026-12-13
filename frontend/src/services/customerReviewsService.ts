// src/services/customerReviewsService.ts
// Comprehensive Enterprise Customer Review & Evaluation Service
// Supports stage-by-stage reviews (Stages 1-11) and platform-wide evaluations,
// automated star-to-text conversion, marketing quote exports, and moderation.

export type ReviewScope =
  | 'platform_overall'
  | 'stage_1'
  | 'stage_2'
  | 'stage_3'
  | 'stage_4'
  | 'stage_5'
  | 'stage_6'
  | 'stage_7'
  | 'stage_8'
  | 'stage_9'
  | 'stage_10'
  | 'stage_11'
  | 'stage_12'
  | 'stage_13'
  | 'stage_14'
  | 'stage_15';

export type ReviewStatus = 'published' | 'pending' | 'rejected' | 'featured';

export interface CustomerReview {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string; // Strictly private - only visible to authorized admin
  user_role: string;
  user_organization?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  generated_text: string;
  optional_comment?: string; // Client proposals, suggestions, & constructive feedback
  review_scope: ReviewScope;
  stage_number: number | null; // 1-11 or null for overall
  stage_title: string;
  status: ReviewStatus;
  is_verified: boolean;
  consent_to_public_display: boolean;
  marketing_headline?: string;
  admin_notes?: string;
  created_at: string;
  updated_at: string;
  published_at?: string;
  helpful_count?: number;
}

export interface ReviewRatingStats {
  averageRating: number;
  totalReviews: number;
  publishedReviewsCount: number;
  pendingReviewsCount: number;
  starCounts: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  starPercentages: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  sentiment: {
    positive: number; // 4-5 stars %
    neutral: number;  // 3 stars %
    negative: number; // 1-2 stars %
  };
  stageRatings: {
    stageNumber: number;
    stageTitle: string;
    averageRating: number;
    count: number;
  }[];
}

export interface ReviewTemplates {
  1: string;
  2: string;
  3: string;
  4: string;
  5: string;
}

// ---------------------------------------------------------------------------
// DEFAULT OFFICIAL CONVERSION TEXTS (As strictly mandated by user specifications)
// ---------------------------------------------------------------------------
export const DEFAULT_REVIEW_TEMPLATES: ReviewTemplates = {
  1: "تجربتي مع المنصة لم تكن بالمستوى الذي أتطلع إليه، وأرى أن هناك فرصًا مهمة للتحسين والتطوير.",
  2: "تجربتي مع المنصة تحتاج إلى مزيد من التحسين، وأتطلع إلى تطوير المحتوى وتجربة التعلم بما يلبي احتياجات المتدربين بصورة أفضل.",
  3: "تجربتي مع المنصة جيدة بشكل عام، وقد استفدت من بعض محتوياتها، مع وجود فرص لتحسين تجربة التعلم وتطويرها.",
  4: "كانت تجربتي مع المنصة مميزة، واستفدت من المحتوى التدريبي والمواد التعليمية، وأرى أنها تجربة مفيدة لتطوير المعرفة والمهارات المهنية.",
  5: "تجربة تعليمية استثنائية ومميزة! ساعدتني المنصة على تطوير معرفتي المهنية في المراجعة الداخلية، والاستفادة من محتوى عملي منظم يدعم رحلتي في التعلم والتطور المهني."
};

export const STAGE_TITLE_MAP: Record<ReviewScope, { title: string; short: string; number: number | null }> = {
  platform_overall: { title: "التقييم الشامل لمنصة المراجعة الداخلية", short: "التقييم الشامل للمنصة", number: null },
  stage_1: { title: "المرحلة الأولى: التأسيس المعرفي وبناء العقلية المهنية", short: "المرحلة 1: التأسيس المعرفي", number: 1 },
  stage_2: { title: "المرحلة الثانية: عقلية المراجع الداخلي والشك المهني", short: "المرحلة 2: عقلية المراجع والشك المهني", number: 2 },
  stage_3: { title: "المرحلة الثالثة: الحوكمة وإدارة المخاطر والرقابة الداخلية (GRC)", short: "المرحلة 3: الحوكمة والمخاطر والرقابة", number: 3 },
  stage_4: { title: "المرحلة الرابعة: فهم العمليات ورسم تدفق العمل وتشغيل الإدارات الـ 16 ومصفوفة SOD", short: "المرحلة 4: فهم العمليات وتشغيل الإدارات", number: 4 },
  stage_5: { title: "المرحلة الخامسة: فحص وتقييم أنظمة الرقابة الداخلية ومصفوفة RCM", short: "المرحلة 5: فحص الرقابة ومصفوفة RCM", number: 5 },
  stage_6: { title: "المرحلة السادسة: دورة حياة مهمة المراجعة (7 بوابات) والتخطيط بالمخاطر (RBAP)", short: "المرحلة 6: دورة حياة المهمة والتخطيط بالمخاطر", number: 6 },
  stage_7: { title: "المرحلة السابعة: تنفيذ اختبارات المراجعة وجمع الأدلة (5 C's)", short: "المرحلة 7: تنفيذ الاختبارات وجمع الأدلة", number: 7 },
  stage_8: { title: "المرحلة الثامنة: تحليل البيانات والمؤشرات الرقابية (KRI/KPI)", short: "المرحلة 8: تحليل البيانات والمؤشرات الرقابية", number: 8 },
  stage_9: { title: "المرحلة التاسعة: مؤشرات الاحتيال والاستجابة المهنية", short: "المرحلة 9: مؤشرات الاحتيال والاستجابة المهنية", number: 9 },
  stage_10: { title: "المرحلة العاشرة: تحليل النتائج والأسباب الجذرية (5 Whys & Fishbone)", short: "المرحلة 10: تحليل الأسباب الجذرية", number: 10 },
  stage_11: { title: "المرحلة الحادية عشرة: صياغة الملاحظات والتوصيات وإعداد التقارير (5 C's)", short: "المرحلة 11: الملاحظات والتوصيات والتقارير", number: 11 },
  stage_12: { title: "المرحلة الثانية عشرة: مهارات التواصل والاستقلالية وإدارة الاعتراضات", short: "المرحلة 12: التواصل والاستقلالية وإدارة الاعتراضات", number: 12 },
  stage_13: { title: "المرحلة الثالثة عشرة: المتابعة وقياس الأثر وتحسين الجودة المستمر", short: "المرحلة 13: المتابعة وقياس الأثر وضمان الجودة", number: 13 },
  stage_14: { title: "المرحلة الرابعة عشرة: المشروع التطبيقي الشامل ومختبر المحاكاة التفاعلية", short: "المرحلة 14: المشروع التطبيقي ومختبر المحاكاة", number: 14 },
  stage_15: { title: "المرحلة الخامسة عشرة: تقييم الجودة والاعتماد المهني والتخرج (QAIP & EQA)", short: "المرحلة 15: تقييم الجودة والاعتماد المهني", number: 15 },
};

const STORAGE_KEY_REVIEWS = "ia_customer_reviews_v2";
const STORAGE_KEY_TEMPLATES = "ia_customer_review_templates_v1";

// ---------------------------------------------------------------------------
// INITIAL VERIFIED SEED REVIEWS (Enterprise Practitioners & Marketing Testimonials)
// ---------------------------------------------------------------------------
const SEED_REVIEWS: CustomerReview[] = [
  {
    id: "rev-seed-001",
    user_id: "user-auditor-sa-01",
    user_name: "أ. عبد العزيز التميمي",
    user_email: "a.tamimi@saudi-audit.example.com",
    user_role: "رئيس المراجعة الداخلية (CAE) | CIA",
    user_organization: "مجموعة قابضة مدرجة - الرياض",
    rating: 5,
    generated_text: DEFAULT_REVIEW_TEMPLATES[5],
    optional_comment: "أعجبتني محاكاة مصفوفة المخاطر RCM والربط مع معايير IIA 2024. مقترحي إضافة سيناريوهات تدقيق أمن سيبراني متقدمة في التحديث القادم.",
    review_scope: "platform_overall",
    stage_number: null,
    stage_title: STAGE_TITLE_MAP.platform_overall.title,
    status: "featured",
    is_verified: true,
    consent_to_public_display: true,
    marketing_headline: "نقلة نوعية في ربط المعايير الدولية بالممارسة العملية الميدانية",
    created_at: "2026-10-15T09:30:00Z",
    updated_at: "2026-10-15T09:30:00Z",
    published_at: "2026-10-15T10:00:00Z",
    helpful_count: 42,
  },
  {
    id: "rev-seed-002",
    user_id: "user-auditor-sa-02",
    user_name: "د. سارة القحطاني",
    user_email: "s.alqahtani@advisory.example.sa",
    user_role: "مستشارة حوكمة ومخاطر | SOCPA, CISA",
    user_organization: "شركة استشارات إدارية ومالية",
    rating: 5,
    generated_text: DEFAULT_REVIEW_TEMPLATES[5],
    optional_comment: "صياغة الملاحظات وفق العناصر الخمسة 5 C's واضحة جداً وتختصر ساعات طويلة على فرق التدقيق الميداني. نقترح إتاحة خيار استخراج التقرير بصيغة العرض التقديمي للجنة.",
    review_scope: "stage_6",
    stage_number: 6,
    stage_title: STAGE_TITLE_MAP.stage_6.title,
    status: "featured",
    is_verified: true,
    consent_to_public_display: true,
    marketing_headline: "أفضل منصة عربية لصياغة تقارير المراجعة باحترافية المعايير الحديثة",
    created_at: "2026-10-16T11:15:00Z",
    updated_at: "2026-10-16T11:15:00Z",
    published_at: "2026-10-16T11:45:00Z",
    helpful_count: 38,
  },
  {
    id: "rev-seed-003",
    user_id: "user-auditor-sa-03",
    user_name: "م. فهد بن خالد العتيبي",
    user_email: "f.alotaibi@banking-ia.example.com",
    user_role: "مدير تدقيق العمليات المصرفية والامتثال",
    user_organization: "قطاع الخدمات المالية والمصرفية",
    rating: 5,
    generated_text: DEFAULT_REVIEW_TEMPLATES[5],
    optional_comment: "المرحلة الرابعة الخاصة بالتخطيط المبني على المخاطر استثنائية من حيث بناء خطة المراجعة السنوية وحساب أوزان المخاطر. مقترحي إتاحة تصدير مصفوفة المخاطر لإدارة الامتثال.",
    review_scope: "stage_4",
    stage_number: 4,
    stage_title: STAGE_TITLE_MAP.stage_4.title,
    status: "published",
    is_verified: true,
    consent_to_public_display: true,
    marketing_headline: "نموذج عملي واقعي لتطبيق معيار التخطيط المبني على المخاطر",
    created_at: "2026-10-17T14:20:00Z",
    updated_at: "2026-10-17T14:20:00Z",
    published_at: "2026-10-17T15:00:00Z",
    helpful_count: 29,
  },
  {
    id: "rev-seed-004",
    user_id: "user-auditor-sa-04",
    user_name: "أ. نورة الشهري",
    user_email: "noura.shehri@energy-corp.example.com",
    user_role: "مراجع داخلي أول | CIA Candidate",
    user_organization: "شركة كبرى لقطاع الطاقة واللوجستيات",
    rating: 4,
    generated_text: DEFAULT_REVIEW_TEMPLATES[4],
    optional_comment: "التدرج التعليمي في المرحلة الأولى ساعد فريقي الجديد على استيعاب الفلسفة الحديثة للمراجعة بسرعة. نقترح إضافة مسار مصور تفاعلي للمبتدئين.",
    review_scope: "stage_1",
    stage_number: 1,
    stage_title: STAGE_TITLE_MAP.stage_1.title,
    status: "published",
    is_verified: true,
    consent_to_public_display: true,
    marketing_headline: "مسار تأسيسي متكامل يختصر زمن تدريب المراجعين الجدد",
    created_at: "2026-10-18T08:40:00Z",
    updated_at: "2026-10-18T08:40:00Z",
    published_at: "2026-10-18T09:10:00Z",
    helpful_count: 19,
  },
  {
    id: "rev-seed-005",
    user_id: "user-auditor-sa-05",
    user_name: "أ. طارق عبد الرحمن المنصور",
    user_email: "tariq.mansoor@retail-group.example.sa",
    user_role: "مدير أول توكيد الجودة QAIP | CRMA",
    user_organization: "سلسلة تجزئة وتوزيع إقليمية",
    rating: 5,
    generated_text: DEFAULT_REVIEW_TEMPLATES[5],
    optional_comment: "أوراق العمل في المرحلة الخامسة وحاسبة حجم العينات الإحصائية أنقذت خطة العمل الميداني لدينا. مقترحي تعزيز النماذج الخاصة بالتحقق من أوامر الشراء العاجلة.",
    review_scope: "stage_5",
    stage_number: 5,
    stage_title: STAGE_TITLE_MAP.stage_5.title,
    status: "featured",
    is_verified: true,
    consent_to_public_display: true,
    marketing_headline: "أوراق عمل تنفيذية وحاسبة عينات تعكس واقع بيئة الأعمال",
    created_at: "2026-10-19T13:00:00Z",
    updated_at: "2026-10-19T13:00:00Z",
    published_at: "2026-10-19T13:30:00Z",
    helpful_count: 31,
  },
  {
    id: "rev-seed-006",
    user_id: "user-auditor-sa-06",
    user_name: "أ. ماجد بن سليمان الدوسري",
    user_email: "m.aldossari@gov-agency.example.sa",
    user_role: "أخصائي حوكمة ومخاطر حكومي | CIA",
    user_organization: "جهة حكومية وهيئة عامة",
    rating: 5,
    generated_text: DEFAULT_REVIEW_TEMPLATES[5],
    optional_comment: "ميثاق المراجعة الداخلية في المرحلة الثالثة صمم وفق أفضل ممارسات الحوكمة العامة. خطوة ممتازة تدعم جودة التقارير المرفوعة للجان المراجعة.",
    review_scope: "stage_3",
    stage_number: 3,
    stage_title: STAGE_TITLE_MAP.stage_3.title,
    status: "published",
    is_verified: true,
    consent_to_public_display: true,
    marketing_headline: "مرجعية حوكمة رصينة تتطابق مع اللوائح والأنظمة الرقابية",
    created_at: "2026-10-20T10:10:00Z",
    updated_at: "2026-10-20T10:10:00Z",
    published_at: "2026-10-20T10:45:00Z",
    helpful_count: 24,
  },
  {
    id: "rev-seed-007",
    user_id: "user-auditor-sa-07",
    user_name: "أ. ريم الزهراني",
    user_email: "reem.zahrani@fintech-sa.example.com",
    user_role: "رئيسة تدقيق تقنية المعلومات والأنظمة | CISA",
    user_organization: "شركة تقنية مالية (FinTech)",
    rating: 5,
    generated_text: DEFAULT_REVIEW_TEMPLATES[5],
    optional_comment: "محاكيات التدقيق الذكية والأدوات في المرحلة العاشرة تمنح المراجع قدرة فائقة على التجربة الحية قبل التطبيق الفعلي في بيئة العمل.",
    review_scope: "stage_10",
    stage_number: 10,
    stage_title: STAGE_TITLE_MAP.stage_10.title,
    status: "featured",
    is_verified: true,
    consent_to_public_display: true,
    marketing_headline: "مختبرات محاكاة ذكية تنقل المراجع من النظري إلى الاحتراف الفعلي",
    created_at: "2026-10-20T16:45:00Z",
    updated_at: "2026-10-20T16:45:00Z",
    published_at: "2026-10-20T17:15:00Z",
    helpful_count: 45,
  },
  {
    id: "rev-seed-008",
    user_id: "user-auditor-sa-08",
    user_name: "أ. هيثم الأحمدي",
    user_email: "h.alahmadi@health-cluster.example.sa",
    user_role: "مدير مراجعة الأداء والمخاطر التشغيلية",
    user_organization: "تجمع صحي ومؤسسة رعاية طبية",
    rating: 4,
    generated_text: DEFAULT_REVIEW_TEMPLATES[4],
    optional_comment: "التطبيقات العملية ممتازة ومباشرة. نقترح إثراء خزينة النماذج في المرحلة 11 بمزيد من نماذج فحص سلاسل الإمداد الصحية.",
    review_scope: "stage_11",
    stage_number: 11,
    stage_title: STAGE_TITLE_MAP.stage_11.title,
    status: "published",
    is_verified: true,
    consent_to_public_display: true,
    marketing_headline: "خزينة نماذج احترافية تسهل توحيد منهجية المراجعة",
    created_at: "2026-10-21T07:20:00Z",
    updated_at: "2026-10-21T07:20:00Z",
    published_at: "2026-10-21T08:00:00Z",
    helpful_count: 14,
  }
];

// ---------------------------------------------------------------------------
// SERVICE METHODS
// ---------------------------------------------------------------------------

/**
 * Retrieves the customized or default review templates for 1 to 5 stars
 */
export function getReviewTemplates(): ReviewTemplates {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TEMPLATES);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_REVIEW_TEMPLATES, ...parsed };
    }
  } catch (e) {
    console.error("Failed to parse review templates:", e);
  }
  return DEFAULT_REVIEW_TEMPLATES;
}

/**
 * Saves customized templates from the admin dashboard
 */
export function saveReviewTemplates(templates: ReviewTemplates): boolean {
  try {
    localStorage.setItem(STORAGE_KEY_TEMPLATES, JSON.stringify(templates));
    return true;
  } catch (e) {
    console.error("Failed to save review templates:", e);
    return false;
  }
}

/**
 * Converts a star rating (1-5) into its mandated Arabic evaluation statement
 */
export function convertRatingToText(rating: 1 | 2 | 3 | 4 | 5): string {
  const templates = getReviewTemplates();
  return templates[rating] || DEFAULT_REVIEW_TEMPLATES[rating];
}

/**
 * Returns all reviews from local storage, seeding defaults if empty
 */
export function getAllReviews(_version?: number): CustomerReview[] {
  void _version;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_REVIEWS);
    if (raw) {
      const list = JSON.parse(raw);
      if (Array.isArray(list) && list.length > 0) {
        return list;
      }
    }
  } catch (e) {
    console.error("Failed to load customer reviews from storage:", e);
  }
  // Initialize with seed reviews
  saveAllReviews(SEED_REVIEWS);
  return SEED_REVIEWS;
}

/**
 * Internal persistence helper
 */
export function saveAllReviews(reviews: CustomerReview[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_REVIEWS, JSON.stringify(reviews));
  } catch (e) {
    console.error("Failed to persist reviews:", e);
  }
}

/**
 * Fetches only published and featured reviews that have user consent for public display.
 * Strips private user email to preserve privacy.
 */
export function getPublishedReviews(options?: {
  scope?: ReviewScope | "all";
  rating?: number | "all";
  searchQuery?: string;
  sortBy?: "newest" | "highest_rating" | "most_helpful";
  version?: number;
}): CustomerReview[] {
  const all = getAllReviews(options?.version);
  const { scope = "all", rating = "all", searchQuery = "", sortBy = "newest" } = options || {};

  let filtered = all.filter(r => (r.status === "published" || r.status === "featured") && r.consent_to_public_display);

  if (scope !== "all") {
    filtered = filtered.filter(r => r.review_scope === scope);
  }

  if (rating !== "all" && typeof rating === "number") {
    filtered = filtered.filter(r => r.rating === rating);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    filtered = filtered.filter(r =>
      r.user_name.toLowerCase().includes(q) ||
      r.generated_text.toLowerCase().includes(q) ||
      (r.optional_comment && r.optional_comment.toLowerCase().includes(q)) ||
      r.stage_title.toLowerCase().includes(q)
    );
  }

  // Sorting
  filtered.sort((a, b) => {
    if (sortBy === "highest_rating") {
      return b.rating - a.rating || new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
    if (sortBy === "most_helpful") {
      return (b.helpful_count || 0) - (a.helpful_count || 0);
    }
    // Default newest
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  // Strip private emails before returning to public view
  return filtered.map(r => ({
    ...r,
    user_email: "مخفي لحماية الخصوصية"
  }));
}

/**
 * Finds an existing review for a specific user within a given scope (Platform or Stage).
 * Enables edit-in-place and prevents duplicates.
 */
export function getUserReview(userIdOrEmail: string, scope: ReviewScope, _version?: number): CustomerReview | null {
  if (!userIdOrEmail) return null;
  const all = getAllReviews(_version);
  const normalizedId = userIdOrEmail.trim().toLowerCase();

  const found = all.find(r =>
    (r.user_id.toLowerCase() === normalizedId || r.user_email.toLowerCase() === normalizedId) &&
    r.review_scope === scope
  );

  return found || null;
}

/**
 * Saves a review (Insert if new, Update if already exists)
 */
export function submitCustomerReview(input: {
  userId: string;
  userName: string;
  userEmail: string;
  userRole?: string;
  userOrganization?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  customizedText?: string;
  optionalComment?: string;
  scope: ReviewScope;
  consentToPublicDisplay: boolean;
  marketingHeadline?: string;
}): { success: boolean; review: CustomerReview; isUpdate: boolean; message: string } {
  const all = getAllReviews();
  const existing = getUserReview(input.userId || input.userEmail, input.scope);
  const now = new Date().toISOString();
  const scopeMeta = STAGE_TITLE_MAP[input.scope] || STAGE_TITLE_MAP.platform_overall;

  const generatedText = input.customizedText?.trim() || convertRatingToText(input.rating);

  if (existing) {
    // Update existing review
    const updatedReview: CustomerReview = {
      ...existing,
      rating: input.rating,
      generated_text: generatedText,
      optional_comment: input.optionalComment?.trim() || existing.optional_comment,
      user_name: input.userName.trim() || existing.user_name,
      user_role: input.userRole || existing.user_role,
      user_organization: input.userOrganization || existing.user_organization,
      consent_to_public_display: input.consentToPublicDisplay,
      marketing_headline: input.marketingHeadline || existing.marketing_headline,
      updated_at: now,
      // Verified status kept
      is_verified: true,
      // Kept published if it was published, otherwise pending
      status: existing.status === "rejected" ? "pending" : existing.status,
    };

    const updatedList = all.map(r => r.id === existing.id ? updatedReview : r);
    saveAllReviews(updatedList);

    return {
      success: true,
      review: updatedReview,
      isUpdate: true,
      message: "تم تحديث تقييمك ومقترحاتك بنجاح. شكراً لمساهمتك في تطوير المنصة!"
    };
  }

  // Create fresh review
  const newId = `rev-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const newReview: CustomerReview = {
    id: newId,
    user_id: input.userId || input.userEmail,
    user_name: input.userName.trim() || "ممارس مراجعة معتمد",
    user_email: input.userEmail.trim(),
    user_role: input.userRole || "ممارس مراجعة داخلية معتمد",
    user_organization: input.userOrganization || "قطاع الأعمال",
    rating: input.rating,
    generated_text: generatedText,
    optional_comment: input.optionalComment?.trim() || "",
    review_scope: input.scope,
    stage_number: scopeMeta.number,
    stage_title: scopeMeta.title,
    // By default published with verified badge for logged-in authorized trainees
    status: "published",
    is_verified: true,
    consent_to_public_display: input.consentToPublicDisplay,
    marketing_headline: input.marketingHeadline || (input.rating >= 4 ? "تجربة مهنية متميزة" : undefined),
    created_at: now,
    updated_at: now,
    published_at: now,
    helpful_count: 0
  };

  const updatedList = [newReview, ...all];
  saveAllReviews(updatedList);

  return {
    success: true,
    review: newReview,
    isUpdate: false,
    message: "تم حفظ تقييمك واعتماده بنجاح! نثمن وقتك ومقترحاتك التطويرية."
  };
}

/**
 * Admin action: change review status
 */
export function updateReviewStatus(reviewId: string, status: ReviewStatus, adminNotes?: string): boolean {
  const all = getAllReviews();
  const index = all.findIndex(r => r.id === reviewId);
  if (index === -1) return false;

  const now = new Date().toISOString();
  all[index] = {
    ...all[index],
    status,
    admin_notes: adminNotes !== undefined ? adminNotes : all[index].admin_notes,
    published_at: status === "published" || status === "featured" ? (all[index].published_at || now) : undefined,
    updated_at: now
  };

  saveAllReviews(all);
  return true;
}

/**
 * Admin action: delete a review
 */
export function deleteReview(reviewId: string): boolean {
  const all = getAllReviews();
  const filtered = all.filter(r => r.id !== reviewId);
  if (filtered.length === all.length) return false;
  saveAllReviews(filtered);
  return true;
}

/**
 * Public engagement: vote helpful on a review
 */
export function voteReviewHelpful(reviewId: string): number {
  const all = getAllReviews();
  const index = all.findIndex(r => r.id === reviewId);
  if (index === -1) return 0;

  const currentCount = all[index].helpful_count || 0;
  all[index].helpful_count = currentCount + 1;
  saveAllReviews(all);
  return all[index].helpful_count;
}

/**
 * Calculates comprehensive metrics and statistics
 */
export function calculateReviewStats(scope?: ReviewScope | "all", _version?: number): ReviewRatingStats {
  const all = getAllReviews(_version);
  const scopeFiltered = scope && scope !== "all" ? all.filter(r => r.review_scope === scope) : all;

  // Public published/featured reviews used for public rating average calculation
  const approved = scopeFiltered.filter(r => r.status === "published" || r.status === "featured");

  const totalReviews = scopeFiltered.length;
  const publishedReviewsCount = approved.length;
  const pendingReviewsCount = scopeFiltered.filter(r => r.status === "pending").length;

  const starCounts = {
    5: 0,
    4: 0,
    3: 0,
    2: 0,
    1: 0,
  };

  approved.forEach(r => {
    if (r.rating in starCounts) {
      starCounts[r.rating as keyof typeof starCounts]++;
    }
  });

  const totalStarsCount = approved.reduce((acc, curr) => acc + curr.rating, 0);
  const averageRating = publishedReviewsCount > 0 ? Number((totalStarsCount / publishedReviewsCount).toFixed(1)) : 5.0;

  const starPercentages = {
    5: publishedReviewsCount > 0 ? Math.round((starCounts[5] / publishedReviewsCount) * 100) : 0,
    4: publishedReviewsCount > 0 ? Math.round((starCounts[4] / publishedReviewsCount) * 100) : 0,
    3: publishedReviewsCount > 0 ? Math.round((starCounts[3] / publishedReviewsCount) * 100) : 0,
    2: publishedReviewsCount > 0 ? Math.round((starCounts[2] / publishedReviewsCount) * 100) : 0,
    1: publishedReviewsCount > 0 ? Math.round((starCounts[1] / publishedReviewsCount) * 100) : 0,
  };

  const positiveCount = starCounts[5] + starCounts[4];
  const neutralCount = starCounts[3];
  const negativeCount = starCounts[2] + starCounts[1];

  const sentiment = {
    positive: publishedReviewsCount > 0 ? Math.round((positiveCount / publishedReviewsCount) * 100) : 100,
    neutral: publishedReviewsCount > 0 ? Math.round((neutralCount / publishedReviewsCount) * 100) : 0,
    negative: publishedReviewsCount > 0 ? Math.round((negativeCount / publishedReviewsCount) * 100) : 0,
  };

  // Stage breakdown
  const stageRatings: ReviewRatingStats["stageRatings"] = [];
  for (let s = 1; s <= 15; s++) {
    const stageScope = `stage_${s}` as ReviewScope;
    const stageReviews = all.filter(r => r.review_scope === stageScope && (r.status === "published" || r.status === "featured"));
    const stageSum = stageReviews.reduce((sum, r) => sum + r.rating, 0);
    const stageAvg = stageReviews.length > 0 ? Number((stageSum / stageReviews.length).toFixed(1)) : 5.0;

    stageRatings.push({
      stageNumber: s,
      stageTitle: STAGE_TITLE_MAP[stageScope].short,
      averageRating: stageAvg,
      count: stageReviews.length
    });
  }

  return {
    averageRating,
    totalReviews,
    publishedReviewsCount,
    pendingReviewsCount,
    starCounts,
    starPercentages,
    sentiment,
    stageRatings
  };
}

/**
 * Generates an advertising / marketing promotional quote ready to copy & post
 */
export function generateMarketingAdCopy(review: CustomerReview): string {
  const starsString = "⭐".repeat(review.rating);
  const headline = review.marketing_headline ? `🌟 "${review.marketing_headline}"` : `🌟 تجربة استثنائية في المراجعة الداخلية`;

  return `
${headline}
${starsString} (${review.rating}/5)

«${review.generated_text}»
${review.optional_comment ? `\n💡 رأي ومقترح المتدرب:\n"${review.optional_comment}"\n` : ""}
👤 ${review.user_name}
💼 ${review.user_role} ${review.user_organization ? `(${review.user_organization})` : ""}
📍 ${review.stage_title}
✔️ تقييم موثق ومعتمد من ممارسي المهنة

🚀 اكتشف رحلة تعلم المراجعة الداخلية التفاعلية الآن:
https://khuta.sa/map
#المراجعة_الداخلية #الحوكمة_والمخاطر #التطوير_المهني #تدريب_المراجعين #IIA #SOCPA
  `.trim();
}

/**
 * Exports all reviews to a clean CSV file
 */
export function exportReviewsToCSV(): void {
  const reviews = getAllReviews();
  if (reviews.length === 0) return;

  const headers = [
    "المعرف (ID)",
    "اسم العميل",
    "البريد الإلكتروني",
    "الدور الوظيفي",
    "المؤسسة",
    "عدد النجوم",
    "نص التقييم التلقائي",
    "المقترحات والأفكار التطويرية",
    "نطاق التقييم",
    "رقم المرحلة",
    "عنوان المرحلة",
    "الحالة",
    "موثق",
    "موافقة النشر",
    "تاريخ الإنشاء",
    "تاريخ النشر"
  ];

  const escapeCSV = (str: string | number | boolean | undefined | null) => {
    if (str === undefined || str === null) return '""';
    const clean = String(str).replace(/"/g, '""');
    return `"${clean}"`;
  };

  const rows = reviews.map(r => [
    escapeCSV(r.id),
    escapeCSV(r.user_name),
    escapeCSV(r.user_email),
    escapeCSV(r.user_role),
    escapeCSV(r.user_organization || ""),
    escapeCSV(r.rating),
    escapeCSV(r.generated_text),
    escapeCSV(r.optional_comment || ""),
    escapeCSV(r.review_scope),
    escapeCSV(r.stage_number || "التقييم الشامل"),
    escapeCSV(r.stage_title),
    escapeCSV(r.status),
    escapeCSV(r.is_verified ? "نعم" : "لا"),
    escapeCSV(r.consent_to_public_display ? "نعم" : "لا"),
    escapeCSV(r.created_at),
    escapeCSV(r.published_at || "")
  ]);

  const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(row => row.join(","))].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `customer_reviews_export_${new Date().toISOString().split("T")[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
