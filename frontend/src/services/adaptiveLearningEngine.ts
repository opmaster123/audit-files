// src/services/adaptiveLearningEngine.ts
// Patent-Grade Adaptive Learning Engine, Micro-Credentialing & CPE Certification System

import { 
  LMS_COURSE_CATEGORIES, 
  GAMIFICATION_BADGES, 
  type MicroLearningModule, 
  type LMSCourseCategory,
  type GamificationBadge 
} from "@/data/lmsCoursesDataset";

export type UserRole = "Auditor" | "Manager" | "Executive";
export type OrganizationSector = "Government" | "Private" | "Non-Profit";
export type ExperienceLevel = "Beginner" | "Intermediate" | "Advanced";
export type AuditSpecialization = "IT Audit" | "Financial Audit" | "Operational Audit" | "Governance & Risk";

export interface AdaptiveLearningPath {
  id: string;
  titleAr: string;
  titleEn: string;
  role: UserRole;
  sector: OrganizationSector;
  level: ExperienceLevel;
  specialization: AuditSpecialization;
  recommendedModules: (MicroLearningModule & { categoryNameAr: string; priorityScore: number })[];
  modules: (MicroLearningModule & { categoryNameAr: string; priorityScore: number })[];
  totalEstimatedMinutes: number;
  totalCPECredits: number;
  targetCompetencies: string[];
  saudiRegulatoryFocus: string[];
  completionPercent: number;
  certificateEligible: boolean;
}

export interface DigitalCertificate {
  certificateId: string;
  recipientName: string;
  nationalIdMasked: string;
  pathTitle: string;
  totalCPEHours: number;
  accreditedBy: string;
  issueDate: string;
  expiryDate: string;
  verificationCode: string;
  qrCodeUrl: string;
  skillsAcquired: string[];
  socpaReference: string;
}

export interface UserGamificationState {
  currentXP: number;
  levelTitle: string;
  levelNumber: number;
  xpToNextLevel: number;
  earnedCPE: number;
  annualTargetCPE: number;
  streakDays: number;
  unlockedBadges: GamificationBadge[];
  recentAchievements: string[];
}

// ---------------------------------------------------------------------------
// 1. ADAPTIVE LEARNING PATH GENERATOR ALGORITHM
// ---------------------------------------------------------------------------

/**
 * Patent-Grade Algorithm: Generates a tailored curriculum based on 4-dimensional matrix
 */
export function generateAdaptiveCurriculum(
  role: UserRole,
  sector: OrganizationSector,
  level: ExperienceLevel,
  specialization: AuditSpecialization,
  completedModuleIds: string[] = ["IIA-M1", "COSO-M1", "PDPL-M1"]
): AdaptiveLearningPath {
  const allModulesWithCategory: (MicroLearningModule & { categoryNameAr: string; priorityScore: number })[] = [];

  LMS_COURSE_CATEGORIES.forEach(category => {
    category.modules.forEach(mod => {
      let score = 50; // base score

      // 1. Level Weighting
      if (level === "Beginner" && mod.level === "مبتدئ") score += 30;
      if (level === "Intermediate" && (mod.level === "متوسط" || mod.level === "مبتدئ")) score += 25;
      if (level === "Advanced" && (mod.level === "متقدم" || mod.level === "تنفيذي")) score += 35;

      // 2. Specialization Weighting
      if (specialization === "IT Audit" && (category.id === "saudi_pdpl" || category.id === "ai_audit")) score += 40;
      if (specialization === "Financial Audit" && (category.id === "coso_framework" || category.id === "ai_audit")) score += 40;
      if (specialization === "Operational Audit" && (category.id === "vision_2030" || category.id === "cognitive_gov")) score += 40;
      if (specialization === "Governance & Risk" && (category.id === "iia_2024" || category.id === "coso_framework")) score += 40;

      // 3. Sector Weighting
      if (sector === "Government" && category.id === "cognitive_gov") score += 35;
      if (sector === "Government" && category.id === "vision_2030") score += 25;
      if (sector === "Private" && (category.id === "iia_2024" || category.id === "saudi_pdpl")) score += 25;
      if (sector === "Non-Profit" && (category.id === "coso_framework" || category.id === "vision_2030")) score += 30;

      // 4. Role Weighting
      if (role === "Executive" && (category.id === "vision_2030" || mod.level === "تنفيذي" || mod.level === "متقدم")) score += 30;
      if (role === "Manager" && (category.id === "iia_2024" || category.id === "coso_framework")) score += 25;

      const isCompleted = completedModuleIds.includes(mod.id);

      allModulesWithCategory.push({
        ...mod,
        completed: isCompleted,
        categoryNameAr: category.nameAr,
        priorityScore: score
      });
    });
  });

  // Sort by priority score
  const recommended = allModulesWithCategory.sort((a, b) => b.priorityScore - a.priorityScore);

  const totalMinutes = recommended.reduce((acc, m) => acc + m.durationMinutes, 0);
  const totalCPE = Number(recommended.reduce((acc, m) => acc + m.cpeCredits, 0).toFixed(1));
  const completedCount = recommended.filter(m => m.completed).length;
  const completionPercent = Math.round((completedCount / (recommended.length || 1)) * 100);

  // Derive Competencies & Regulatory focus
  const competencies = [
    `إتقان معايير IIA GIAS 2024 والمجالات الخمسة`,
    `تطبيق أدوات كشف الاحتيال الذكي وقانون بنفورد`,
    `الامتثال لنظام حماية البيانات الشخصية السعودي (PDPL)`,
    `مواءمة خطة التدقيق مع مستهدفات كفاءة الإنفاق ورؤية 2030`
  ];

  const saudiRefs = [
    "المرسوم الملكي م/19 (نظام PDPL)",
    "لائحة حوكمة الشركات هيئة السوق المالية (CMA)",
    "معايير الهيئة السعودية للمراجعين والمحاسبين (SOCPA)",
    "ضوابط الفوترة الإلكترونية المرحلة الثانية (ZATCA)"
  ];

  const roleTitleAr = role === "Auditor" ? "المدقق الميداني" : role === "Manager" ? "مدير التدقيق" : "القيادي التنفيذي";
  const specTitleAr = specialization === "IT Audit" ? "تدقيق النظم والتقنية" : specialization === "Financial Audit" ? "التدقيق المالي والزكوي" : specialization === "Operational Audit" ? "التدقيق التشغيلي وكفاءة الإنفاق" : "الحوكمة وإدارة المخاطر";

  return {
    id: `PATH-${role.slice(0, 3)}-${sector.slice(0, 3)}-${level.slice(0, 3)}`,
    titleAr: `مسار ${roleTitleAr} التكيفي - تخصص ${specTitleAr}`,
    titleEn: `Adaptive Track for ${role} in ${specialization}`,
    role,
    sector,
    level,
    specialization,
    recommendedModules: recommended,
    modules: recommended,
    totalEstimatedMinutes: totalMinutes,
    totalCPECredits: totalCPE,
    targetCompetencies: competencies,
    saudiRegulatoryFocus: saudiRefs,
    completionPercent,
    certificateEligible: completionPercent >= 80
  };
}

// ---------------------------------------------------------------------------
// 2. DIGITAL CERTIFICATE GENERATOR
// ---------------------------------------------------------------------------

/**
 * Generates an official, verifiable digital certificate with QR code metadata
 */
export function generateDigitalCertificate(
  userName: string = "أحمد الشريف، CIA",
  pathTitle: string = "المسار المهني المتقدم في معايير IIA 2024 والذكاء الاصطناعي",
  cpeHours: number = 18.5
): DigitalCertificate {
  const randomCertCode = `CERT-SA-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    certificateId: randomCertCode,
    recipientName: userName,
    nationalIdMasked: "1087****32",
    pathTitle,
    totalCPEHours: cpeHours,
    accreditedBy: "الأكاديمية الوطنية للتدقيق الداخلي ومنصة خُطى للاستشارات",
    issueDate: new Date().toLocaleDateString("ar-SA"),
    expiryDate: "سارية لمدة 3 سنوات (متوافقة مع متطلبات SOCPA & IIA)",
    verificationCode: `VERIF-SAIP-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    qrCodeUrl: `https://audit-verify.gov.sa/cert/${randomCertCode}`,
    skillsAcquired: [
      "معايير التدقيق الداخلي الدولية IIA 2024",
      "التحليلات الجنائية الرقمية وقانون بنفورد",
      "الامتثال للأنظمة السعودية (CMA, ZATCA, PDPL)",
      "تقييم نضج الرقابة وإطار COSO"
    ],
    socpaReference: "معتمد لاحتساب ساعات التعليم المهني المستمر (CPE) بنظام SOCPA"
  };
}

// ---------------------------------------------------------------------------
// 3. GAMIFICATION & XP EVALUATOR
// ---------------------------------------------------------------------------

/**
 * Evaluates user progress and computes gamification levels, streaks, and unlocked badges
 */
export function evaluateGamificationState(
  completedCount: number = 4,
  earnedCPE: number = 32.5
): UserGamificationState {
  const baseXP = completedCount * 350 + Math.round(earnedCPE * 80);
  
  let levelTitle = "مدقق مبتدئ طموح";
  let levelNumber = 1;
  let xpToNext = 1000;

  if (baseXP >= 4000) {
    levelTitle = "كبير المدققين المعتمد (Master Auditor)";
    levelNumber = 5;
    xpToNext = 5000 - baseXP;
  } else if (baseXP >= 2800) {
    levelTitle = "أخصائي رقابة متقدم (Senior Specialist)";
    levelNumber = 4;
    xpToNext = 4000 - baseXP;
  } else if (baseXP >= 1800) {
    levelTitle = "مدقق مهني معتمد (Certified Practitioner)";
    levelNumber = 3;
    xpToNext = 2800 - baseXP;
  } else if (baseXP >= 900) {
    levelTitle = "ممارس تدقيق واعد (Associate Auditor)";
    levelNumber = 2;
    xpToNext = 1800 - baseXP;
  }

  const badges = GAMIFICATION_BADGES.map(b => ({
    ...b,
    unlocked: baseXP >= b.requiredXP || earnedCPE >= b.requiredCPE
  }));

  return {
    currentXP: baseXP,
    levelTitle,
    levelNumber,
    xpToNextLevel: Math.max(0, xpToNext),
    earnedCPE,
    annualTargetCPE: 40.0, // 40 CPE hours annually
    streakDays: 14,
    unlockedBadges: badges,
    recentAchievements: [
      "إتمام وحدة سيناريو حماية البيانات الشخصية PDPL بنجاح تام (+350 XP)",
      "الحفاظ على سلسلة الحضور والتعلم اليومي لمدة 14 يوماً متتالية (+500 XP)",
      "فتح شارة 'خبير معايير IIA 2024' المعتمدة"
    ]
  };
}
