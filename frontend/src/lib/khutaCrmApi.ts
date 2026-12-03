// frontend/src/lib/khutaCrmApi.ts
// واجهة موحدة تعمل محلياً بالكامل عبر التخزين المحلي للمتصفح (localStorage + sessionStorage)

import {
  loadAdminCrmState,
  saveAdminCrmState,
  type KhutaAdminCrmState,
  type ProposalRecord,
} from "@/data/khutaAdminCrmStore";
import {
  calculateProposalTotals,
  parseNumericInput,
} from "@/lib/generateTechnicalFinancialProposal";
import type { ClientJourneySnapshot } from "@/lib/clientJourneyTracker";

const ADMIN_SESSION_KEY = "khuta_admin_session_v1";
const ADMIN_TOKEN_KEY = "khuta_admin_token_v1";
const TEMP_FRONTEND_ADMIN_CODE = "khuta2026";
/** وضع مؤقت للتجربة: افتح بوابة الإدارة بدون كلمة مرور (أعده إلى false قبل الإطلاق النهائي) */
export const BYPASS_ADMIN_PASSWORD = true;

export interface ConsultationSubmitPayload {
  source?: string;
  requestType?: "call_booking" | "intake_form" | "manual";
  orgName: string;
  sector: string;
  city: string;
  branchesCount?: string;
  requestedServices: Array<{
    id: string;
    title: string;
    department: string;
    scopeSummary?: string;
    duration?: string;
  }>;
  problemDescription: string;
  departmentStatus: string;
  additionalDetails?: string;
  optionalAttachmentName?: string;
  selectedProblems?: Array<{
    id: string;
    title: string;
    categoryId: string;
    categoryLabel: string;
    originalDescription: string;
    importance?: string;
  }>;
  selectedPackage?: string;
  preferredAppointment?: string;
  clientJourney?: ClientJourneySnapshot;
  contactName: string;
  jobTitle: string;
  phone: string;
  email: string;
  consentAccepted: boolean;
  selectedTopic?: string;
}

export interface ConsultationSubmitResult {
  ok: boolean;
  persistedOnServer: boolean;
  id?: string;
  refCode?: string;
  submittedAt?: string;
  messageAr?: string;
}

export interface PublicCatalogCustomService {
  id: string;
  code: string;
  title: string;
  department: string;
  scopeSummary: string;
  defaultDuration: string;
}

export interface PublicProposalView {
  proposalRef: string;
  version: number;
  status: ProposalRecord["status"];
  clientOrg: string;
  clientContact: string;
  issueDate: string;
  validUntil: string;
  currency: string;
  vatRate: number;
  subtotal: number;
  vatAmount: number;
  grandTotal: number;
  paymentTerms: string;
  additionalNotes: string;
  items: Array<{
    id: string;
    title: string;
    department: string;
    scopeSummary: string;
    duration: string;
    quantity: number;
    unitPrice: number;
  }>;
  clientResponse: {
    decision: "accepted" | "revision_requested";
    respondedAt: string;
    clientName?: string;
    note?: string;
  } | null;
}

function setStoredAdminToken(token: string | null): void {
  try {
    if (token) {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
    } else {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function generateLocalPublicToken(): string {
  return `prop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function mapProposalToPublicView(record: ProposalRecord): PublicProposalView {
  const data = record.proposalData;
  const totals = calculateProposalTotals(data);
  const issueMs = Date.parse(data.issueDate);
  const validUntilDate = Number.isFinite(issueMs)
    ? new Date(issueMs + (data.validDays || 14) * 86400000).toISOString().slice(0, 10)
    : data.issueDate;
  return {
    proposalRef: record.proposalRef,
    version: record.version,
    status: record.status,
    clientOrg: record.clientOrg,
    clientContact: record.clientContact,
    issueDate: data.issueDate,
    validUntil: validUntilDate,
    currency: data.currency,
    vatRate: data.vatRate,
    subtotal: totals.subtotal,
    vatAmount: totals.vatAmount,
    grandTotal: totals.grandTotal,
    paymentTerms: data.paymentTerms,
    additionalNotes: data.additionalNotes,
    items: (data.items || []).map((item) => ({
      id: item.id,
      title: item.title,
      department: item.department,
      scopeSummary: item.scopeSummary,
      duration: item.duration,
      quantity: 1,
      unitPrice: parseNumericInput(item.price),
    })),
    clientResponse: record.clientResponse || null,
  };
}

export async function submitConsultationRequest(
  payload: ConsultationSubmitPayload
): Promise<ConsultationSubmitResult> {
  const now = new Date();
  const refCode =
    payload.requestType === "call_booking"
      ? `KHT-CALL-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
      : `KHT-REQ-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    ok: true,
    persistedOnServer: false,
    id: `req-${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
    refCode,
    submittedAt: now.toISOString(),
  };
}

export async function fetchPublicCatalogOverrides(): Promise<PublicCatalogCustomService[]> {
  try {
    const state = loadAdminCrmState();
    return (state.pricingLibrary || [])
      .filter((item) => item.active && item.category === "custom")
      .map((item) => ({
        id: item.id,
        code: item.code,
        title: item.title,
        department: item.department,
        scopeSummary: item.scopeSummary,
        defaultDuration: item.defaultDuration,
      }));
  } catch {
    return [];
  }
}

export async function checkAdminSession(): Promise<{
  authenticated: boolean;
  role?: string;
  offline?: boolean;
}> {
  if (BYPASS_ADMIN_PASSWORD) {
    return { authenticated: true, role: "admin" };
  }
  try {
    const isAuthed = sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
    return {
      authenticated: isAuthed,
      role: isAuthed ? "admin" : undefined,
    };
  } catch {
    return { authenticated: false };
  }
}

export async function loginAdmin(password: string): Promise<{
  ok: boolean;
  status?: number;
  messageAr?: string;
}> {
  if (password.trim() === TEMP_FRONTEND_ADMIN_CODE) {
    setStoredAdminToken("local-session");
    return { ok: true, status: 200 };
  }
  return {
    ok: false,
    status: 401,
    messageAr: "رمز الدخول غير صحيح.",
  };
}

export async function logoutAdmin(): Promise<void> {
  setStoredAdminToken(null);
}

export async function fetchAdminCrmState(): Promise<{
  ok: boolean;
  hasServerState?: boolean;
  state?: Partial<KhutaAdminCrmState>;
  unauthorized?: boolean;
}> {
  return {
    ok: true,
    hasServerState: false,
    state: loadAdminCrmState(),
  };
}

export async function pushAdminCrmState(state: KhutaAdminCrmState): Promise<{
  ok: boolean;
  state?: Partial<KhutaAdminCrmState>;
  unauthorized?: boolean;
}> {
  const normalized: KhutaAdminCrmState = {
    ...state,
    proposals: (state.proposals || []).map((p) =>
      p.publicToken ? p : { ...p, publicToken: generateLocalPublicToken() }
    ),
  };
  saveAdminCrmState(normalized);
  return { ok: true, state: normalized };
}

export async function fetchPublicProposal(token: string): Promise<{
  ok: boolean;
  proposal?: PublicProposalView;
  messageAr?: string;
}> {
  try {
    const state = loadAdminCrmState();
    const record = (state.proposals || []).find((p) => p.publicToken === token);
    if (!record) {
      return {
        ok: false,
        messageAr: "لم يتم العثور على العرض المطلوب.",
      };
    }
    return { ok: true, proposal: mapProposalToPublicView(record) };
  } catch {
    return {
      ok: false,
      messageAr: "تعذر قراءة بيانات العرض المالي.",
    };
  }
}

export async function respondPublicProposal(
  token: string,
  body: {
    decision: "accepted" | "revision_requested";
    clientName?: string;
    note?: string;
  }
): Promise<{
  ok: boolean;
  proposal?: PublicProposalView;
  messageAr?: string;
}> {
  try {
    const state = loadAdminCrmState();
    const idx = (state.proposals || []).findIndex((p) => p.publicToken === token);
    if (idx === -1) {
      return {
        ok: false,
        messageAr: "لم يتم العثور على العرض المطلوب لتسجيل القرار.",
      };
    }

    const updatedRecord: ProposalRecord = {
      ...state.proposals[idx],
      status: body.decision === "accepted" ? "accepted" : state.proposals[idx].status,
      updatedAt: new Date().toISOString(),
      clientResponse: {
        decision: body.decision,
        respondedAt: new Date().toISOString(),
        clientName: body.clientName?.trim() || undefined,
        note: body.note?.trim() || undefined,
      },
    };

    const nextProposals = [...state.proposals];
    nextProposals[idx] = updatedRecord;
    saveAdminCrmState({ ...state, proposals: nextProposals });

    return { ok: true, proposal: mapProposalToPublicView(updatedRecord) };
  } catch {
    return {
      ok: false,
      messageAr: "تعذر حفظ قرارك.",
    };
  }
}
