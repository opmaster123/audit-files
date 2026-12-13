// src/lib/problemSolverBundleStorage.ts
// مساعد مشترك لمزامنة الحلول المجمّعة بين صفحة «ابدأ من مشكلتك» وصفحة «أخبرنا باحتياج منشأتك» المستقلة

import type {
  RequestedServiceOption,
  SelectedProblemCapture
} from "@/components/internal-audit/ClientNeedIntakeForm";

export const BUNDLE_STORAGE_KEY = "khuta_problem_solver_bundle_v1";

export interface BundledSolutionItem extends RequestedServiceOption {
  scenarioTitle: string;
  scenarioId?: string;
  scenarioCategory?: string;
  scenarioCategoryLabel?: string;
  scenarioDescription?: string;
}

export function loadBundledSolutionsFromSession(): BundledSolutionItem[] {
  try {
    const raw = sessionStorage.getItem(BUNDLE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBundledSolutionsToSession(items: BundledSolutionItem[]): void {
  try {
    sessionStorage.setItem(BUNDLE_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage restrictions
  }
}

export function clearBundledSolutionsFromSession(): void {
  try {
    sessionStorage.removeItem(BUNDLE_STORAGE_KEY);
  } catch {
    // ignore storage restrictions
  }
}

export function buildBundledProblemSummary(items: BundledSolutionItem[]): string {
  const uniqueTitles = Array.from(
    new Set(items.map((item) => item.scenarioTitle).filter(Boolean))
  );
  if (uniqueTitles.length === 0) return "";
  return `التحديات المختارة: ${uniqueTitles.join(" • ")}`;
}

export function buildExternalSelectedProblems(
  items: BundledSolutionItem[]
): SelectedProblemCapture[] {
  const seen = new Set<string>();
  const list: SelectedProblemCapture[] = [];
  for (const item of items) {
    const key = item.scenarioId || item.scenarioTitle;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    list.push({
      id: item.scenarioId || `prob-${list.length + 1}`,
      title: item.scenarioTitle,
      categoryId: item.scenarioCategory || "other",
      categoryLabel: item.scenarioCategoryLabel || item.department || "أخرى",
      originalDescription: item.scenarioDescription || item.scopeSummary || item.scenarioTitle
    });
  }
  return list;
}
