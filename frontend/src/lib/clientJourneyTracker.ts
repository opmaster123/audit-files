// frontend/src/lib/clientJourneyTracker.ts
// =========================================================================
// محرك «العين الكاشفة» لتتبّع رحلة ونقرات واختيارات العميل خلال الجلسة
// يحفظ محلياً في sessionStorage ويُرفق تلقائياً مع طلب الاتصال / نموذج الاحتياج
// بحيث يظهر للمستشار في لوحة الإدارة كل ما ضغط عليه العميل وتصفحه وحسبه.
// =========================================================================

export const CLIENT_JOURNEY_STORAGE_KEY = "khuta_client_journey_v1";
const MAX_TIMELINE_EVENTS = 120;
const DEDUP_WINDOW_MS = 2000;

export type JourneyEventType =
  | "track"
  | "service"
  | "it_unit"
  | "problem"
  | "bundle_add"
  | "bundle_remove"
  | "pricing_calc"
  | "savings_calc"
  | "scope_estimator"
  | "package"
  | "cta"
  | "tab";

export interface ClientJourneyTimelineEvent {
  id: string;
  timestamp: string;
  type: JourneyEventType;
  title: string;
  detail?: string;
  category?: string;
}

export interface ViewedServiceRecord {
  id: string;
  title: string;
  track?: string;
  category?: string;
  viewCount: number;
  firstViewedAt: string;
  lastViewedAt: string;
}

export interface ViewedItUnitRecord {
  id: string;
  title: string;
  categoryLabel?: string;
  viewCount: number;
  firstViewedAt: string;
  lastViewedAt: string;
}

export interface ViewedProblemRecord {
  id: string;
  title: string;
  categoryId: string;
  categoryLabel: string;
  viewCount: number;
  lastViewedAt: string;
}

export interface EstimatorSnapshotRecord {
  id: string;
  tool: "service_pricing" | "scope_estimator" | "savings_comparator";
  serviceTitle: string;
  tierLabel?: string;
  companySize?: string;
  branches?: string;
  deliveryMode?: string;
  estimatedRange?: string;
  extraNote?: string;
  recordedAt: string;
}

export interface ViewedPackageRecord {
  title: string;
  viewedAt: string;
}

export interface ClickedCtaRecord {
  label: string;
  context: string;
  clickedAt: string;
}

export interface ClientJourneySnapshot {
  sessionId: string;
  startedAt: string;
  lastActiveAt: string;
  durationMinutes: number;
  entryPath: string;
  totalEventsCount: number;
  viewedServices: ViewedServiceRecord[];
  viewedItUnits: ViewedItUnitRecord[];
  viewedProblems: ViewedProblemRecord[];
  viewedPackages: ViewedPackageRecord[];
  estimatorSnapshots: EstimatorSnapshotRecord[];
  clickedCtas: ClickedCtaRecord[];
  timeline: ClientJourneyTimelineEvent[];
}

export interface RecordJourneyEventInput {
  type: JourneyEventType;
  id?: string;
  title: string;
  detail?: string;
  category?: string;
  track?: string;
}

export interface SilentInterestsResult {
  services: string[];
  itUnits: string[];
  problems: string[];
  allItems: string[];
}

function createEmptyJourney(): ClientJourneySnapshot {
  const now = new Date().toISOString();
  const entryPath =
    typeof window !== "undefined" ? window.location.pathname || "/" : "/";
  return {
    sessionId: `jr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    startedAt: now,
    lastActiveAt: now,
    durationMinutes: 0,
    entryPath,
    totalEventsCount: 0,
    viewedServices: [],
    viewedItUnits: [],
    viewedProblems: [],
    viewedPackages: [],
    estimatorSnapshots: [],
    clickedCtas: [],
    timeline: []
  };
}

function computeDurationMinutes(startedAt: string, lastActiveAt: string): number {
  const startMs = Date.parse(startedAt);
  const endMs = Date.parse(lastActiveAt);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
    return 0;
  }
  return Math.max(1, Math.round((endMs - startMs) / 60000));
}

function readJourneyFromStorage(): ClientJourneySnapshot {
  if (typeof window === "undefined") return createEmptyJourney();
  try {
    const raw = window.sessionStorage.getItem(CLIENT_JOURNEY_STORAGE_KEY);
    if (!raw) return createEmptyJourney();
    const parsed = JSON.parse(raw) as Partial<ClientJourneySnapshot>;
    if (!parsed || typeof parsed !== "object") return createEmptyJourney();
    const base = createEmptyJourney();
    return {
      sessionId: parsed.sessionId || base.sessionId,
      startedAt: parsed.startedAt || base.startedAt,
      lastActiveAt: parsed.lastActiveAt || base.lastActiveAt,
      durationMinutes: Number.isFinite(parsed.durationMinutes) ? (parsed.durationMinutes as number) : 0,
      entryPath: parsed.entryPath || base.entryPath,
      totalEventsCount: Number.isFinite(parsed.totalEventsCount) ? (parsed.totalEventsCount as number) : 0,
      viewedServices: Array.isArray(parsed.viewedServices) ? parsed.viewedServices : [],
      viewedItUnits: Array.isArray(parsed.viewedItUnits) ? parsed.viewedItUnits : [],
      viewedProblems: Array.isArray(parsed.viewedProblems) ? parsed.viewedProblems : [],
      viewedPackages: Array.isArray(parsed.viewedPackages) ? parsed.viewedPackages : [],
      estimatorSnapshots: Array.isArray(parsed.estimatorSnapshots) ? parsed.estimatorSnapshots : [],
      clickedCtas: Array.isArray(parsed.clickedCtas) ? parsed.clickedCtas : [],
      timeline: Array.isArray(parsed.timeline) ? parsed.timeline : []
    };
  } catch {
    return createEmptyJourney();
  }
}

function writeJourneyToStorage(snapshot: ClientJourneySnapshot): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(CLIENT_JOURNEY_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // ignore storage quota errors
  }
}

function isDuplicateRecent(
  timeline: ClientJourneyTimelineEvent[],
  type: JourneyEventType,
  title: string,
  nowMs: number
): boolean {
  const latest = timeline[0];
  if (!latest) return false;
  if (latest.type !== type || latest.title !== title) return false;
  const latestMs = Date.parse(latest.timestamp);
  if (!Number.isFinite(latestMs)) return false;
  return nowMs - latestMs < DEDUP_WINDOW_MS;
}

export function recordJourneyEvent(input: RecordJourneyEventInput): void {
  if (typeof window === "undefined") return;
  const cleanTitle = String(input.title || "").trim();
  if (!cleanTitle) return;

  const journey = readJourneyFromStorage();
  const nowDate = new Date();
  const nowIso = nowDate.toISOString();
  const nowMs = nowDate.getTime();

  if (isDuplicateRecent(journey.timeline, input.type, cleanTitle, nowMs)) {
    return;
  }

  journey.lastActiveAt = nowIso;
  journey.durationMinutes = computeDurationMinutes(journey.startedAt, nowIso);
  journey.totalEventsCount = (journey.totalEventsCount || 0) + 1;

  const eventId = `ev-${nowMs.toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  journey.timeline = [
    {
      id: eventId,
      timestamp: nowIso,
      type: input.type,
      title: cleanTitle,
      detail: input.detail,
      category: input.category
    },
    ...journey.timeline
  ].slice(0, MAX_TIMELINE_EVENTS);

  if (input.type === "service") {
    const keyId = input.id || cleanTitle;
    const idx = journey.viewedServices.findIndex((s) => s.id === keyId || s.title === cleanTitle);
    if (idx >= 0) {
      const existing = journey.viewedServices[idx];
      journey.viewedServices[idx] = {
        ...existing,
        viewCount: existing.viewCount + 1,
        lastViewedAt: nowIso,
        track: input.track || existing.track,
        category: input.category || existing.category
      };
    } else {
      journey.viewedServices.push({
        id: keyId,
        title: cleanTitle,
        track: input.track,
        category: input.category,
        viewCount: 1,
        firstViewedAt: nowIso,
        lastViewedAt: nowIso
      });
    }
    journey.viewedServices.sort((a, b) => b.viewCount - a.viewCount || b.lastViewedAt.localeCompare(a.lastViewedAt));
  } else if (input.type === "it_unit") {
    const keyId = input.id || cleanTitle;
    const idx = journey.viewedItUnits.findIndex((u) => u.id === keyId || u.title === cleanTitle);
    if (idx >= 0) {
      const existing = journey.viewedItUnits[idx];
      journey.viewedItUnits[idx] = {
        ...existing,
        viewCount: existing.viewCount + 1,
        lastViewedAt: nowIso,
        categoryLabel: input.category || existing.categoryLabel
      };
    } else {
      journey.viewedItUnits.push({
        id: keyId,
        title: cleanTitle,
        categoryLabel: input.category,
        viewCount: 1,
        firstViewedAt: nowIso,
        lastViewedAt: nowIso
      });
    }
    journey.viewedItUnits.sort((a, b) => b.viewCount - a.viewCount || b.lastViewedAt.localeCompare(a.lastViewedAt));
  } else if (input.type === "problem") {
    const keyId = input.id || cleanTitle;
    const idx = journey.viewedProblems.findIndex((p) => p.id === keyId || p.title === cleanTitle);
    if (idx >= 0) {
      const existing = journey.viewedProblems[idx];
      journey.viewedProblems[idx] = {
        ...existing,
        viewCount: existing.viewCount + 1,
        lastViewedAt: nowIso
      };
    } else {
      journey.viewedProblems.push({
        id: keyId,
        title: cleanTitle,
        categoryId: input.detail || "other",
        categoryLabel: input.category || "عام",
        viewCount: 1,
        lastViewedAt: nowIso
      });
    }
    journey.viewedProblems.sort((a, b) => b.viewCount - a.viewCount || b.lastViewedAt.localeCompare(a.lastViewedAt));
  } else if (input.type === "package") {
    const existsIdx = journey.viewedPackages.findIndex((p) => p.title === cleanTitle);
    if (existsIdx >= 0) {
      journey.viewedPackages[existsIdx] = { title: cleanTitle, viewedAt: nowIso };
    } else {
      journey.viewedPackages.unshift({ title: cleanTitle, viewedAt: nowIso });
    }
    journey.viewedPackages = journey.viewedPackages.slice(0, 20);
  } else if (input.type === "cta") {
    journey.clickedCtas = [
      {
        label: cleanTitle,
        context: input.category || input.detail || "تفاعل في البوابة",
        clickedAt: nowIso
      },
      ...journey.clickedCtas
    ].slice(0, 40);
  }

  writeJourneyToStorage(journey);
}

export function recordEstimatorInteraction(
  snapshot: Omit<EstimatorSnapshotRecord, "id" | "recordedAt">
): void {
  if (typeof window === "undefined") return;
  const serviceTitle = String(snapshot.serviceTitle || "").trim();
  if (!serviceTitle) return;

  const journey = readJourneyFromStorage();
  const nowDate = new Date();
  const nowIso = nowDate.toISOString();
  const nowMs = nowDate.getTime();

  const existingIdx = journey.estimatorSnapshots.findIndex(
    (s) => s.tool === snapshot.tool && s.serviceTitle === serviceTitle
  );
  const newRecord: EstimatorSnapshotRecord = {
    id: existingIdx >= 0 ? journey.estimatorSnapshots[existingIdx].id : `est-${nowMs.toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    ...snapshot,
    serviceTitle,
    recordedAt: nowIso
  };

  if (existingIdx >= 0) {
    journey.estimatorSnapshots[existingIdx] = newRecord;
  } else {
    journey.estimatorSnapshots.unshift(newRecord);
    journey.estimatorSnapshots = journey.estimatorSnapshots.slice(0, 20);
  }

  const timelineType: JourneyEventType =
    snapshot.tool === "savings_comparator"
      ? "savings_calc"
      : snapshot.tool === "scope_estimator"
      ? "scope_estimator"
      : "pricing_calc";

  const detailParts = [
    snapshot.tierLabel,
    snapshot.companySize ? `الحجم: ${snapshot.companySize}` : undefined,
    snapshot.branches ? `الفروع: ${snapshot.branches}` : undefined,
    snapshot.deliveryMode ? `النمط: ${snapshot.deliveryMode}` : undefined,
    snapshot.estimatedRange
  ].filter(Boolean);
  const detailStr = detailParts.join(" • ");

  const toolPrefix =
    snapshot.tool === "savings_comparator"
      ? "مقارنة الوفورات"
      : snapshot.tool === "scope_estimator"
      ? "محاكي نطاق الاستشارة"
      : "حاسبة تقدير السعر";

  const eventTitle = `${toolPrefix}: ${serviceTitle}`;

  journey.lastActiveAt = nowIso;
  journey.durationMinutes = computeDurationMinutes(journey.startedAt, nowIso);

  const latest = journey.timeline[0];
  if (latest && latest.type === timelineType && latest.title === eventTitle && nowMs - Date.parse(latest.timestamp) < 15000) {
    journey.timeline[0] = {
      ...latest,
      timestamp: nowIso,
      detail: detailStr
    };
  } else {
    journey.totalEventsCount = (journey.totalEventsCount || 0) + 1;
    journey.timeline = [
      {
        id: `ev-${nowMs.toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: nowIso,
        type: timelineType,
        title: eventTitle,
        detail: detailStr,
        category: toolPrefix
      },
      ...journey.timeline
    ].slice(0, MAX_TIMELINE_EVENTS);
  }

  writeJourneyToStorage(journey);
}

export function getClientJourneySnapshot(): ClientJourneySnapshot {
  const journey = readJourneyFromStorage();
  const lastActive = journey.lastActiveAt || new Date().toISOString();
  const durationMinutes = computeDurationMinutes(journey.startedAt, lastActive);
  const totalEventsCount = Math.max(journey.totalEventsCount || 0, journey.timeline.length);
  return {
    ...journey,
    durationMinutes,
    totalEventsCount
  };
}

export function clearClientJourneySession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(CLIENT_JOURNEY_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function normalizeForMatch(raw: string): string {
  return String(raw || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s*\([A-Za-z0-9\s&/.,+\-]+\)/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
}

function isExplicitlyMentioned(candidate: string, normalizedExplicit: string[]): boolean {
  const nc = normalizeForMatch(candidate);
  if (!nc) return true;
  return normalizedExplicit.some(
    (ex) => ex && (ex === nc || ex.includes(nc) || nc.includes(ex))
  );
}

export function deriveSilentInterests(
  journey: ClientJourneySnapshot | undefined,
  explicitServiceTitles: string[]
): SilentInterestsResult {
  if (!journey) {
    return { services: [], itUnits: [], problems: [], allItems: [] };
  }
  const normExplicit = (explicitServiceTitles || [])
    .map((t) => normalizeForMatch(t))
    .filter(Boolean);

  const services: string[] = [];
  const seenSrv = new Set<string>();

  for (const s of journey.viewedServices || []) {
    if (!s.title || seenSrv.has(s.title)) continue;
    if (!isExplicitlyMentioned(s.title, normExplicit)) {
      services.push(s.title);
      seenSrv.add(s.title);
    }
  }
  for (const est of journey.estimatorSnapshots || []) {
    if (!est.serviceTitle || seenSrv.has(est.serviceTitle)) continue;
    if (!isExplicitlyMentioned(est.serviceTitle, normExplicit)) {
      services.push(est.serviceTitle);
      seenSrv.add(est.serviceTitle);
    }
  }

  const itUnits: string[] = [];
  const seenIt = new Set<string>();
  for (const u of journey.viewedItUnits || []) {
    if (!u.title || seenIt.has(u.title)) continue;
    if (!isExplicitlyMentioned(u.title, normExplicit)) {
      itUnits.push(u.title);
      seenIt.add(u.title);
    }
  }

  const problems: string[] = [];
  const seenProb = new Set<string>();
  for (const p of journey.viewedProblems || []) {
    if (!p.title || seenProb.has(p.title)) continue;
    problems.push(p.title);
    seenProb.add(p.title);
  }

  return {
    services,
    itUnits,
    problems,
    allItems: [...services, ...itUnits]
  };
}
