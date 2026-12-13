// src/components/internal-audit/TraineeCertificateModal.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  Lock,
  Mail,
  Phone,
  Printer,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { CERTIFICATE_FINAL_EXAM_QUESTIONS } from "@/data/certificateFinalExamData";
import { generateCode128Svg, generateQrCodeSvg } from "@/utils/certificateBarcode";
import {
  getLockedIssuedCertificate,
  issueProtectedCertificate,
  type IssuedCertificateRecord,
} from "@/utils/certificateSecurity";

const CERTIFICATE_PROFILE_KEY = "khutta_trainee_certificate_profile_v1";
const CERTIFICATE_EXAM_STATE_KEY = "khutta_certificate_exam_answers_v1";

const BRAND_NAME_AR = "خُطى للاستشارات والتدريب";
const BRAND_NAME_EN = "KHUTA FOR CONSULTING & TRAINING";
const LOGO_PATH = "/logo-pic-nobg.webp";
const JOURNEY_DURATION_LABEL = "شهر واحد";
const ACCREDITED_HOURS_LABEL = "6 ساعات تدريبية معتمدة";
const ARABIC_OPTION_LETTERS = ["أ", "ب", "ج", "د"] as const;

interface DraftSecurityForm {
  traineeName: string;
  traineeNameEn: string;
  traineeRole: string;
  nationalId: string;
  phone: string;
  email: string;
}

interface TraineeCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedStagesCount: number;
  totalStages?: number;
  overallPercent: number;
}

function loadDraftForm(): DraftSecurityForm {
  try {
    const raw = localStorage.getItem(CERTIFICATE_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DraftSecurityForm>;
      return {
        traineeName: parsed.traineeName || "",
        traineeNameEn: parsed.traineeNameEn || "",
        traineeRole: parsed.traineeRole || "متخصص مراجعة داخلية وحوكمة",
        nationalId: "",
        phone: "",
        email: "",
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    traineeName: "",
    traineeNameEn: "",
    traineeRole: "متخصص مراجعة داخلية وحوكمة",
    nationalId: "",
    phone: "",
    email: "",
  };
}

function loadSavedExamAnswers(): Record<number, number> {
  try {
    const raw = localStorage.getItem(CERTIFICATE_EXAM_STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { answers?: Record<number, number> };
      if (parsed?.answers && typeof parsed.answers === "object") {
        return parsed.answers;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

function escapeHtml(text: string): string {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function CertificateCornerAccent({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn(
        "w-6 h-6 text-amber-600/80 dark:text-amber-400/80 pointer-events-none",
        className
      )}
    >
      <path d="M2 2h18v3H5v15H2V2zm6 6h9v2.5h-6.5V17H8V8z" fill="currentColor" />
    </svg>
  );
}

export default function TraineeCertificateModal({
  isOpen,
  onClose,
  completedStagesCount,
  totalStages = 15,
}: TraineeCertificateModalProps) {
  const totalQuestions = CERTIFICATE_FINAL_EXAM_QUESTIONS.length;
  const [draft, setDraft] = useState<DraftSecurityForm>(loadDraftForm);
  const [pledgeAccepted, setPledgeAccepted] = useState<boolean>(false);
  const [isSubmittingSecurity, setIsSubmittingSecurity] = useState<boolean>(false);
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [duplicateConflictCert, setDuplicateConflictCert] =
    useState<IssuedCertificateRecord | null>(null);

  const [issuedCertificate, setIssuedCertificate] =
    useState<IssuedCertificateRecord | null>(getLockedIssuedCertificate);
  const [answers, setAnswers] = useState<Record<number, number>>(loadSavedExamAnswers);
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  const [viewMode, setViewMode] = useState<"exam" | "security" | "certificate">(() => {
    if (getLockedIssuedCertificate()) return "certificate";
    if (
      Object.keys(loadSavedExamAnswers()).length >= CERTIFICATE_FINAL_EXAM_QUESTIONS.length
    ) {
      return "security";
    }
    return "exam";
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        CERTIFICATE_PROFILE_KEY,
        JSON.stringify({
          traineeName: draft.traineeName,
          traineeNameEn: draft.traineeNameEn,
          traineeRole: draft.traineeRole,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [draft.traineeName, draft.traineeNameEn, draft.traineeRole]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CERTIFICATE_EXAM_STATE_KEY,
        JSON.stringify({
          answers,
          passedAt:
            Object.keys(answers).length >= totalQuestions
              ? new Date().toISOString()
              : undefined,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [answers, totalQuestions]);

  useEffect(() => {
    const locked = getLockedIssuedCertificate();
    if (locked) {
      setIssuedCertificate(locked);
    }
  }, [isOpen]);

  const answeredCount = CERTIFICATE_FINAL_EXAM_QUESTIONS.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const allAnswered = answeredCount >= totalQuestions;
  const examProgressPercent = Math.round(
    (answeredCount / Math.max(1, totalQuestions)) * 100
  );
  const currentQuestion =
    CERTIFICATE_FINAL_EXAM_QUESTIONS[currentIdx] || CERTIFICATE_FINAL_EXAM_QUESTIONS[0];
  const selectedOption = answers[currentQuestion.id];

  const activeSerial = issuedCertificate?.serialCode || "KHT-IA-2026-000000";
  const verifyUrl = useMemo(() => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://khuta.sa";
    return `${origin}/verify/${encodeURIComponent(activeSerial)}`;
  }, [activeSerial]);

  const qrSvgMarkup = useMemo(
    () => generateQrCodeSvg(verifyUrl, { sizePx: 84, fgColor: "#064e3b", bgColor: "#ffffff" }),
    [verifyUrl]
  );

  const code128SvgMarkup = useMemo(
    () =>
      generateCode128Svg(activeSerial, {
        height: 36,
        fgColor: "#064e3b",
        bgColor: "#ffffff",
      }),
    [activeSerial]
  );

  const handleSelectOption = (questionId: number, optIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optIdx,
    }));
  };

  const handleNextQuestion = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((prev) => prev + 1);
      return;
    }
    const firstUnanswered = CERTIFICATE_FINAL_EXAM_QUESTIONS.findIndex(
      (q) => answers[q.id] === undefined
    );
    if (firstUnanswered >= 0) {
      setCurrentIdx(firstUnanswered);
      toast.info(`يرجى استكمال السؤال رقم ${firstUnanswered + 1} لإتمام جميع الأسئلة.`);
    }
  };

  const handleProceedFromExam = () => {
    if (!allAnswered) {
      toast.warning(`أجب على جميع الأسئلة الـ ${totalQuestions} أولاً للمتابعة.`);
      return;
    }
    if (issuedCertificate) {
      setViewMode("certificate");
      return;
    }
    setSecurityError(null);
    setDuplicateConflictCert(null);
    setViewMode("security");
  };

  const handleSubmitSecurityVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError(null);
    setDuplicateConflictCert(null);

    if (!pledgeAccepted) {
      setSecurityError("يرجى تأكيد الإقرار الأمني بعدم سبق الحصول على هذه الشهادة.");
      return;
    }

    setIsSubmittingSecurity(true);
    try {
      const result = await issueProtectedCertificate({
        traineeName: draft.traineeName,
        traineeNameEn: draft.traineeNameEn,
        traineeRole: draft.traineeRole,
        email: draft.email,
        phone: draft.phone,
        nationalId: draft.nationalId,
        examPassed: allAnswered,
        answeredCount,
        completedStagesCount,
        totalStages,
      });

      if (!result.ok) {
        setSecurityError(
          result.messageAr || "تعذر تأمين وإصدار الشهادة، يرجى التحقق من البيانات المدخلة."
        );
        if (result.duplicate && result.existingCertificate) {
          setDuplicateConflictCert(result.existingCertificate);
          setIssuedCertificate(result.existingCertificate);
        }
        toast.error(result.messageAr || "تم إيقاف الإصدار وفق قواعد منع التكرار.");
        return;
      }

      if (result.certificate) {
        setIssuedCertificate(result.certificate);
        setViewMode("certificate");
        toast.success("تم التحقق الأمني وإصدار الشهادة المعتمدة بالباركود ورمز QR بنجاح!");
      }
    } finally {
      setIsSubmittingSecurity(false);
    }
  };

  const handlePrintCertificate = () => {
    if (!allAnswered) {
      toast.warning(
        `يرجى الإجابة على جميع أسئلة الاختبار الختامي (${totalQuestions} سؤالاً) أولاً.`
      );
      setViewMode("exam");
      return;
    }

    if (!issuedCertificate) {
      toast.warning("يرجى إتمام خطوة التأمين والتحقق من الهوية قبل طباعة الشهادة.");
      setViewMode("security");
      return;
    }

    if (typeof document === "undefined") return;

    const logoUrl =
      typeof window !== "undefined"
        ? new URL(LOGO_PATH, window.location.origin).href
        : LOGO_PATH;

    const certificateTitle = `شهادة إتمام ونجاح - ${issuedCertificate.traineeName}`;
    const qrPrintSvg = generateQrCodeSvg(verifyUrl, {
      sizePx: 86,
      fgColor: "#064e3b",
      bgColor: "#ffffff",
    });
    const code128PrintSvg = generateCode128Svg(issuedCertificate.serialCode, {
      height: 32,
      fgColor: "#064e3b",
      bgColor: "#ffffff",
    });

    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(certificateTitle)}</title>
  <style>
    @page { size: A4 landscape; margin: 9mm; }
    * { box-sizing: border-box; }
    html, body {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      font-family: "Segoe UI", Tahoma, Arial, sans-serif;
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      direction: rtl;
    }
    .outer-frame {
      position: relative;
      border: 8px solid #064e3b;
      padding: 8px;
      border-radius: 18px;
      min-height: 188mm;
      display: flex;
      background: #064e3b;
    }
    .inner-frame {
      position: relative;
      overflow: hidden;
      border: 3px double #c59b27;
      border-radius: 12px;
      padding: 18px 32px;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
      background: radial-gradient(circle at top center, #ecfdf5 0%, #ffffff 48%, #fffbeb 100%);
    }
    .watermark {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      z-index: 0;
    }
    .watermark img {
      width: 240px;
      height: 240px;
      object-fit: contain;
      opacity: 0.045;
    }
    .corner {
      position: absolute;
      width: 28px;
      height: 28px;
      color: #c59b27;
      z-index: 2;
      pointer-events: none;
    }
    .corner-tr { top: 10px; right: 10px; }
    .corner-tl { top: 10px; left: 10px; transform: scaleX(-1); }
    .corner-br { bottom: 10px; right: 10px; transform: scaleY(-1); }
    .corner-bl { bottom: 10px; left: 10px; transform: scale(-1); }
    .content-layer {
      position: relative;
      z-index: 1;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .header-brand {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    .logo-emblem {
      width: 62px;
      height: 62px;
      border-radius: 14px;
      background: #ffffff;
      border: 2px solid #c59b27;
      padding: 5px;
      box-shadow: 0 4px 12px rgba(6, 78, 59, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .logo-emblem img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .brand-ar {
      font-size: 19px;
      font-weight: 900;
      color: #064e3b;
      margin: 0;
    }
    .brand-en {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.4px;
      color: #92400e;
      font-family: monospace;
      margin: 0;
    }
    .gold-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 4px auto 2px;
      width: 220px;
    }
    .gold-line {
      height: 1.5px;
      flex: 1;
      background: linear-gradient(to left, transparent, #c59b27, transparent);
    }
    .gold-diamond {
      width: 7px;
      height: 7px;
      background: #c59b27;
      transform: rotate(45deg);
    }
    .title {
      font-size: 25px;
      font-weight: 900;
      color: #0f172a;
      margin: 2px 0;
    }
    .subtitle {
      font-size: 13px;
      font-weight: 700;
      color: #065f46;
      margin: 0;
    }
    .recipient-box {
      margin: 8px auto;
      padding: 10px 28px;
      border-top: 1.5px solid #d4af37;
      border-bottom: 1.5px solid #d4af37;
      background: rgba(255, 255, 255, 0.78);
      border-radius: 10px;
      min-width: 60%;
      max-width: 84%;
    }
    .recipient-label {
      font-size: 12px;
      color: #64748b;
      margin-bottom: 3px;
      font-weight: 700;
    }
    .recipient-name {
      font-size: 30px;
      font-weight: 900;
      color: #064e3b;
      margin: 0;
    }
    .recipient-en {
      font-size: 13.5px;
      font-weight: 800;
      color: #92400e;
      margin-top: 2px;
      letter-spacing: 0.7px;
    }
    .recipient-role {
      font-size: 12px;
      color: #334155;
      font-weight: 700;
      margin-top: 3px;
    }
    .statement {
      font-size: 13.5px;
      line-height: 1.75;
      color: #1e293b;
      max-width: 88%;
      margin: 0 auto 10px;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
      max-width: 88%;
      margin: 0 auto;
    }
    .meta-card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 7px 10px;
    }
    .meta-card-pass {
      background: #ecfdf5;
      border-color: #10b981;
    }
    .meta-k {
      display: block;
      font-size: 10px;
      color: #64748b;
      font-weight: 700;
      margin-bottom: 2px;
    }
    .meta-v {
      display: block;
      font-size: 12px;
      color: #0f172a;
      font-weight: 900;
    }
    .meta-card-pass .meta-v {
      color: #065f46;
    }
    .footer-grid {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      border-top: 1.5px solid #e2e8f0;
      padding-top: 10px;
      margin-top: 8px;
      font-size: 11px;
    }
    .barcode-panel {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #ffffff;
      border: 1.5px solid #cbd5e1;
      border-radius: 10px;
      padding: 6px 10px;
    }
    .qr-box {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 3px;
      background: #ffffff;
      line-height: 0;
    }
    .linear-box {
      text-align: right;
      min-width: 155px;
    }
    .seal-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: 2px solid #c59b27;
      color: #064e3b;
      background: linear-gradient(135deg, #fffbeb 0%, #ecfdf5 100%);
      padding: 7px 16px;
      border-radius: 999px;
      font-weight: 900;
      font-size: 11.5px;
      box-shadow: 0 2px 8px rgba(197, 155, 39, 0.2);
    }
    .mono { font-family: monospace; direction: ltr; display: inline-block; }
  </style>
</head>
<body>
  <div class="outer-frame">
    <div class="inner-frame">
      <div class="watermark">
        <img src="${escapeHtml(logoUrl)}" alt="" />
      </div>

      <svg class="corner corner-tr" viewBox="0 0 32 32"><path d="M2 2h18v3H5v15H2V2zm6 6h9v2.5h-6.5V17H8V8z" fill="currentColor"/></svg>
      <svg class="corner corner-tl" viewBox="0 0 32 32"><path d="M2 2h18v3H5v15H2V2zm6 6h9v2.5h-6.5V17H8V8z" fill="currentColor"/></svg>
      <svg class="corner corner-br" viewBox="0 0 32 32"><path d="M2 2h18v3H5v15H2V2zm6 6h9v2.5h-6.5V17H8V8z" fill="currentColor"/></svg>
      <svg class="corner corner-bl" viewBox="0 0 32 32"><path d="M2 2h18v3H5v15H2V2zm6 6h9v2.5h-6.5V17H8V8z" fill="currentColor"/></svg>

      <div class="content-layer">
        <div class="header-brand">
          <div class="logo-emblem">
            <img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(BRAND_NAME_AR)}" />
          </div>
          <p class="brand-ar">${escapeHtml(BRAND_NAME_AR)}</p>
          <p class="brand-en">${escapeHtml(BRAND_NAME_EN)} • GIAS 2024 &amp; COSO</p>
          <div class="gold-divider">
            <span class="gold-line"></span>
            <span class="gold-diamond"></span>
            <span class="gold-line"></span>
          </div>
          <h1 class="title">شهادة إتمام ونجاح</h1>
          <p class="subtitle">في رحلة احتراف مهنة المراجعة الداخلية والحوكمة وإدارة المخاطر</p>
        </div>

        <div class="recipient-box">
          <div class="recipient-label">تشهد ${escapeHtml(BRAND_NAME_AR)} بأن</div>
          <h2 class="recipient-name">${escapeHtml(issuedCertificate.traineeName)}</h2>
          ${
            issuedCertificate.traineeNameEn
              ? `<div class="recipient-en">${escapeHtml(issuedCertificate.traineeNameEn)}</div>`
              : ""
          }
          ${
            issuedCertificate.traineeRole
              ? `<div class="recipient-role">${escapeHtml(issuedCertificate.traineeRole)}</div>`
              : ""
          }
        </div>

        <div>
          <p class="statement">
            قد أتم بنجاح متطلبات رحلة التعلم التفاعلية المعتمدة لدى <strong>${escapeHtml(BRAND_NAME_AR)}</strong>
            لمدة <strong>${escapeHtml(issuedCertificate.durationLabel)}</strong> بواقع <strong>${escapeHtml(issuedCertificate.accreditedHoursLabel)}</strong>،
            واجتاز الاختبار الختامي المكون من <strong>${totalQuestions} سؤالاً</strong> بنجاح وفق معايير
            <strong>IIA GIAS 2024</strong> وإطار <strong>COSO</strong> وتطبيقات الفحص الميداني ومصفوفات <strong>RCM</strong> وتقارير <strong>5Cs</strong>.
          </p>

          <div class="meta-grid">
            <div class="meta-card meta-card-pass">
              <span class="meta-k">النتيجة النهائية</span>
              <span class="meta-v">تم النجاح</span>
            </div>
            <div class="meta-card">
              <span class="meta-k">مدة الرحلة</span>
              <span class="meta-v">${escapeHtml(issuedCertificate.durationLabel)}</span>
            </div>
            <div class="meta-card">
              <span class="meta-k">الساعات المعتمدة</span>
              <span class="meta-v">${escapeHtml(issuedCertificate.accreditedHoursLabel)}</span>
            </div>
            <div class="meta-card">
              <span class="meta-k">تاريخ الإصدار</span>
              <span class="meta-v mono">${escapeHtml(issuedCertificate.issuedAt)}</span>
            </div>
          </div>
        </div>

        <div class="footer-grid">
          <div class="barcode-panel">
            <div class="qr-box">${qrPrintSvg}</div>
            <div class="linear-box">
              <div style="margin-bottom: 3px;">${code128PrintSvg}</div>
              <div><strong>الرقم المرجعي:</strong> <span class="mono">${escapeHtml(issuedCertificate.serialCode)}</span></div>
              <div style="color: #475569;"><strong>بصمة التحقق:</strong> <span class="mono">${escapeHtml(issuedCertificate.verificationHash)}</span></div>
            </div>
          </div>

          <div class="seal-badge">
            <span>خُطى للاستشارات والتدريب • شهادة موثّقة بالباركود</span>
          </div>

          <div style="text-align: left;">
            <div><strong>اعتماد الإدارة الأكاديمية والتدريبية</strong></div>
            <div style="color: #064e3b; font-weight: 900;">${escapeHtml(BRAND_NAME_AR)}</div>
            <div style="color: #64748b; font-size: 10px;">مسح الرمز يؤكد صحة الشهادة ومنع التكرار</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "-9999px";
    iframe.style.bottom = "-9999px";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.setAttribute("aria-hidden", "true");
    document.body.appendChild(iframe);

    const prevTitle = document.title;
    document.title = certificateTitle;

    const cleanup = () => {
      document.title = prevTitle;
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const doc = iframe.contentWindow?.document;
    if (!doc || !iframe.contentWindow) {
      cleanup();
      return;
    }

    doc.open();
    doc.write(html);
    doc.close();

    const win = iframe.contentWindow;
    win.onafterprint = cleanup;

    let printed = false;
    const triggerPrint = () => {
      if (printed) return;
      printed = true;
      try {
        win.focus();
        win.print();
      } finally {
        setTimeout(cleanup, 60000);
      }
    };

    const imgs = Array.from(doc.images || []);
    if (imgs.length === 0) {
      setTimeout(triggerPrint, 180);
    } else {
      let pending = imgs.length;
      const done = () => {
        pending -= 1;
        if (pending <= 0) {
          setTimeout(triggerPrint, 120);
        }
      };
      imgs.forEach((img) => {
        if (img.complete) {
          done();
        } else {
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        }
      });
      setTimeout(triggerPrint, 900);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-primary/25 bg-card shadow-2xl">
        <div className="p-5 sm:p-6 space-y-5 font-sans text-right" dir="rtl">
          <DialogHeader className="text-right space-y-2 border-b border-border pb-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <DialogTitle className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg border border-amber-400/50 bg-white p-1 flex items-center justify-center shrink-0">
                  <img
                    src={LOGO_PATH}
                    alt={BRAND_NAME_AR}
                    className="w-full h-full object-contain"
                  />
                </span>
                <span>
                  {viewMode === "exam"
                    ? "1. الاختبار الختامي للحصول على الشهادة (20 سؤالاً)"
                    : viewMode === "security"
                    ? "2. التحقق الأمني ومنع تكرار الشهادة"
                    : "3. الشهادة المعتمدة بالباركود ورمز التحقق (PDF)"}
                </span>
              </DialogTitle>

              <div className="flex items-center gap-1.5 flex-wrap">
                <Badge
                  variant="outline"
                  className="text-xs font-bold px-2.5 py-0.5 gap-1 border-primary/30 bg-primary/5 text-primary"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>مدة الرحلة: {JOURNEY_DURATION_LABEL}</span>
                </Badge>
                <Badge
                  variant="outline"
                  className="text-xs font-bold px-2.5 py-0.5 gap-1 border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>ساعات معتمدة: 6 ساعات</span>
                </Badge>
                {viewMode === "exam" && (
                  <Badge
                    className={cn(
                      "text-xs font-black px-3 py-0.5",
                      allAnswered
                        ? "bg-success text-success-foreground"
                        : "bg-primary/10 text-primary border border-primary/25"
                    )}
                  >
                    {answeredCount} / {totalQuestions} سؤالاً
                  </Badge>
                )}
              </div>
            </div>

            {/* شريط المراحل الثلاث: الاختبار -> التأمين ومنع التكرار -> الشهادة بالباركود */}
            <div className="grid grid-cols-3 gap-2 pt-1 text-xs font-bold">
              <div
                className={cn(
                  "px-2.5 py-1.5 rounded-xl border text-center truncate",
                  viewMode === "exam"
                    ? "bg-primary text-primary-foreground border-primary font-black"
                    : allAnswered
                    ? "bg-success/10 text-success border-success/30"
                    : "bg-secondary/50 text-muted-foreground border-border"
                )}
              >
                1. الاختبار الختامي (20)
              </div>
              <div
                className={cn(
                  "px-2.5 py-1.5 rounded-xl border text-center truncate flex items-center justify-center gap-1",
                  viewMode === "security"
                    ? "bg-primary text-primary-foreground border-primary font-black"
                    : issuedCertificate
                    ? "bg-success/10 text-success border-success/30"
                    : "bg-secondary/50 text-muted-foreground border-border"
                )}
              >
                <Lock className="w-3 h-3 shrink-0" />
                <span>2. تأمين ومنع التكرار</span>
              </div>
              <div
                className={cn(
                  "px-2.5 py-1.5 rounded-xl border text-center truncate flex items-center justify-center gap-1",
                  viewMode === "certificate"
                    ? "bg-primary text-primary-foreground border-primary font-black"
                    : "bg-secondary/50 text-muted-foreground border-border"
                )}
              >
                <QrCode className="w-3 h-3 shrink-0" />
                <span>3. الشهادة والباركود</span>
              </div>
            </div>

            <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
              {viewMode === "exam"
                ? "أجب على أسئلة الاختبار الختامي (20 سؤال اختيار من متعدد) للانتقال إلى خطوة التأمين وإصدار الشهادة."
                : viewMode === "security"
                ? "خطوة إلزامية للتحقق من هوية المتدرب ومنع تكرار الحصول على الشهادة باستخدام أي بريد إلكتروني آخر."
                : `تم تأمين الشهادة برقم مرجعي فريد وباركود تحقق لدى ${BRAND_NAME_AR} ولا يمكن تكرار إصدارها.`}
            </DialogDescription>
          </DialogHeader>

          {/* ================================================================= */}
          {/* STEP 1: 20-QUESTION EXAM                                          */}
          {/* ================================================================= */}
          {viewMode === "exam" && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
                  <span>تقدم الاختبار الختامي</span>
                  <span className="font-mono text-primary font-black">
                    {answeredCount} / {totalQuestions} ({examProgressPercent}%)
                  </span>
                </div>
                <Progress value={examProgressPercent} className="h-2 bg-secondary" />

                <div className="grid grid-cols-10 gap-1.5 pt-1">
                  {CERTIFICATE_FINAL_EXAM_QUESTIONS.map((q, idx) => {
                    const isAnswered = answers[q.id] !== undefined;
                    const isCurrent = idx === currentIdx;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={cn(
                          "h-8 rounded-lg border font-mono text-xs font-black transition-all cursor-pointer",
                          isCurrent
                            ? "bg-primary text-primary-foreground border-primary ring-2 ring-primary/30"
                            : isAnswered
                            ? "bg-success/15 text-success border-success/40"
                            : "bg-secondary/50 text-muted-foreground border-border hover:bg-accent"
                        )}
                      >
                        {q.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl border border-border bg-secondary/20 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <Badge
                    variant="outline"
                    className="text-xs font-bold border-primary/30 bg-primary/5 text-primary"
                  >
                    {currentQuestion.stageRef}
                  </Badge>
                  <span className="text-xs font-mono font-black text-muted-foreground">
                    سؤال {currentQuestion.id} من {totalQuestions}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-black text-foreground leading-[1.7]">
                  {currentQuestion.question}
                </h3>

                <div className="space-y-2">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const isSelected = selectedOption === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                        className={cn(
                          "w-full text-right p-3 sm:p-3.5 rounded-xl border transition-all flex items-start gap-2.5 text-xs sm:text-sm leading-[1.7] cursor-pointer",
                          isSelected
                            ? "border-success bg-success/15 text-foreground font-bold ring-1 ring-success/40"
                            : "border-border bg-card hover:bg-accent/60 text-foreground/90"
                        )}
                      >
                        <span
                          className={cn(
                            "w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 text-xs font-black",
                            isSelected
                              ? "bg-success text-success-foreground border-success"
                              : "border-border bg-secondary/60 text-muted-foreground"
                          )}
                        >
                          {ARABIC_OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== undefined && (
                  <div className="p-3 rounded-xl bg-success/10 border border-success/30 text-xs sm:text-sm text-foreground flex items-start gap-2 animate-in fade-in duration-150">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-success font-black">إجابة صحيحة ومعتمدة ✓</strong>
                      <p className="text-foreground/85 mt-0.5 leading-relaxed">
                        {currentQuestion.affirmation}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between flex-wrap gap-2.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  className="h-10 px-4 rounded-xl text-xs sm:text-sm font-bold gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>السؤال السابق</span>
                </Button>

                <div className="flex items-center gap-2 flex-wrap">
                  {!allAnswered ? (
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleNextQuestion}
                      className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm font-black gap-1.5 cursor-pointer"
                    >
                      <span>
                        {currentIdx < totalQuestions - 1
                          ? `السؤال التالي (${currentIdx + 2} / ${totalQuestions})`
                          : "الانتقال لأول سؤال غير مجاب"}
                      </span>
                      <ArrowLeft className="w-4 h-4" />
                    </Button>
                  ) : (
                    <>
                      <Button
                        type="button"
                        size="sm"
                        onClick={handleProceedFromExam}
                        className="h-10 px-5 rounded-xl bg-success hover:bg-success/90 text-success-foreground text-xs sm:text-sm font-black gap-1.5 cursor-pointer shadow-sm"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>تم النجاح</span>
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        onClick={
                          issuedCertificate ? handlePrintCertificate : handleProceedFromExam
                        }
                        className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm font-black gap-1.5 cursor-pointer shadow-sm"
                      >
                        {issuedCertificate ? (
                          <>
                            <Printer className="w-4 h-4" />
                            <span>طباعة الشهادة</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="w-4 h-4" />
                            <span>المتابعة لتأمين وإصدار الشهادة</span>
                          </>
                        )}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* STEP 2: ANTI-DUPLICATION SECURITY VERIFICATION STEP               */}
          {/* ================================================================= */}
          {viewMode === "security" && (
            <form onSubmit={handleSubmitSecurityVerification} className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-black text-amber-900 dark:text-amber-300">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>قواعد تأمين الشهادة ومنع التكرار</span>
                </div>
                <p className="text-foreground/85 leading-relaxed">
                  يُسمح لكل متدرب بإصدار <strong>شهادة واحدة فقط معتمدة</strong>. يتم الربط الأمني
                  المشفّر (SHA-256) بين <strong>رقم الهوية/الجواز</strong> و<strong>رقم الجوال</strong> و
                  <strong>البريد الإلكتروني الموحّد</strong> و<strong>الاسم الكامل</strong> و<strong>بصمة الجهاز</strong>{" "}
                  لمنع تكرار الحصول على الشهادة باستخدام أي بريد إلكتروني آخر، مع حظر عناوين البريد المؤقتة.
                </p>
              </div>

              {securityError && (
                <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/40 space-y-2.5 text-xs sm:text-sm">
                  <div className="flex items-start gap-2 text-destructive font-black">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{securityError}</span>
                  </div>
                  {duplicateConflictCert && (
                    <div className="pt-1 flex items-center justify-between flex-wrap gap-2 border-t border-destructive/20">
                      <span className="text-xs text-foreground/80">
                        الشهادة المسجلة: <strong>{duplicateConflictCert.traineeName}</strong> •{" "}
                        <span className="font-mono">{duplicateConflictCert.serialCode}</span>
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          setIssuedCertificate(duplicateConflictCert);
                          setViewMode("certificate");
                        }}
                        className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-black gap-1.5 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>عرض وطباعة الشهادة الأصلية</span>
                      </Button>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-black text-foreground flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-primary" />
                    <span>
                      الاسم الكامل بالعربية (لا يقل عن اسمين) <span className="text-destructive">*</span>
                    </span>
                  </label>
                  <Input
                    required
                    value={draft.traineeName}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, traineeName: e.target.value }))
                    }
                    placeholder="مثال: أ. محمد عبدالله الشهري"
                    className="h-10 text-sm bg-secondary/40 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-muted-foreground block">
                    الاسم بالإنجليزية (اختياري)
                  </label>
                  <Input
                    value={draft.traineeNameEn}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, traineeNameEn: e.target.value }))
                    }
                    placeholder="Mohammed Al-Shehri"
                    dir="ltr"
                    className="h-10 text-sm bg-secondary/40 rounded-xl text-left"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-muted-foreground block">
                    المسمى أو الصفة المهنية
                  </label>
                  <Input
                    value={draft.traineeRole}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, traineeRole: e.target.value }))
                    }
                    placeholder="مراجع داخلي أول"
                    className="h-10 text-sm bg-secondary/40 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-primary" />
                    <span>
                      رقم الهوية الوطنية / الإقامة / الجواز <span className="text-destructive">*</span>
                    </span>
                  </label>
                  <Input
                    required
                    value={draft.nationalId}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, nationalId: e.target.value }))
                    }
                    placeholder="يُشفّر لمنع التكرار ولا يظهر على الشهادة"
                    dir="ltr"
                    className="h-10 text-sm bg-secondary/40 rounded-xl text-left font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-primary" />
                    <span>
                      رقم الجوال المعتمد <span className="text-destructive">*</span>
                    </span>
                  </label>
                  <Input
                    required
                    type="tel"
                    value={draft.phone}
                    onChange={(e) => setDraft((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="05xxxxxxxx"
                    dir="ltr"
                    className="h-10 text-sm bg-secondary/40 rounded-xl text-left font-mono"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-black text-foreground flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-primary" />
                    <span>
                      البريد الإلكتروني الشخصي أو الوظيفي <span className="text-destructive">*</span>
                    </span>
                  </label>
                  <Input
                    required
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="name@company.com (غير مسموح بالبريد المؤقت)"
                    dir="ltr"
                    className="h-10 text-sm bg-secondary/40 rounded-xl text-left"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-border bg-secondary/30 cursor-pointer text-xs sm:text-sm">
                <input
                  type="checkbox"
                  checked={pledgeAccepted}
                  onChange={(e) => setPledgeAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-emerald-700 cursor-pointer"
                />
                <span className="text-foreground/90 leading-relaxed font-semibold">
                  أقرّ بصحة بياناتي وبأنني لم أحصل مسبقاً على هذه الشهادة بأي بريد إلكتروني آخر، وأوافق على قفل الشهادة برقم مرجعي وباركود تحقق باسمي.
                </span>
              </label>

              <div className="pt-3 border-t border-border flex items-center justify-between flex-wrap gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setViewMode("exam")}
                  className="h-10 px-4 rounded-xl text-xs sm:text-sm font-bold gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>العودة لمراجعة الاختبار</span>
                </Button>

                <Button
                  type="submit"
                  disabled={isSubmittingSecurity}
                  className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm font-black gap-2 cursor-pointer shadow-sm"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {isSubmittingSecurity
                      ? "جارٍ التحقق الأمني وتأمين الشهادة..."
                      : "تأكيد الهوية وتأمين الشهادة"}
                  </span>
                </Button>
              </div>
            </form>
          )}

          {/* ================================================================= */}
          {/* STEP 3: LOCKED CERTIFIED CERTIFICATE WITH QR + CODE-128 BARCODE   */}
          {/* ================================================================= */}
          {viewMode === "certificate" && issuedCertificate && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-success/10 border border-success/30 text-xs sm:text-sm text-foreground flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                  <div>
                    <strong className="text-success font-black block">
                      تم النجاح وتأمين الشهادة برمز تحقق وباركود غير قابل للتكرار ✓
                    </strong>
                    <span className="text-xs text-muted-foreground">
                      الاسم مقفل وموثّق: <strong>{issuedCertificate.traineeName}</strong> • البريد:{" "}
                      <span className="font-mono" dir="ltr">
                        {issuedCertificate.maskedEmail}
                      </span>
                    </span>
                  </div>
                </div>

                <a
                  href={`/verify/${encodeURIComponent(issuedCertificate.serialCode)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/30 bg-card hover:bg-accent text-xs font-black text-primary"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>صفحة التحقق الرسمية</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* المعاينة الفاخرة للشهادة باللوجو والشعار والباركود */}
              <div className="p-2 rounded-2xl border-[5px] border-emerald-900 bg-emerald-950/95 shadow-lg">
                <div className="relative overflow-hidden p-5 sm:p-7 rounded-xl border-2 border-amber-500/75 bg-gradient-to-b from-emerald-50/85 via-white to-amber-50/60 dark:from-emerald-950/45 dark:via-card dark:to-amber-950/25 text-center space-y-4">
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <img
                      src={LOGO_PATH}
                      alt=""
                      aria-hidden="true"
                      className="w-52 h-52 object-contain opacity-[0.05]"
                    />
                  </div>

                  <CertificateCornerAccent className="absolute top-2 right-2" />
                  <CertificateCornerAccent className="absolute top-2 left-2 -scale-x-100" />
                  <CertificateCornerAccent className="absolute bottom-2 right-2 -scale-y-100" />
                  <CertificateCornerAccent className="absolute bottom-2 left-2 -scale-100" />

                  <div className="relative z-10 space-y-4">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-500/80 p-1.5 shadow-sm flex items-center justify-center">
                        <img
                          src={LOGO_PATH}
                          alt={`شعار ${BRAND_NAME_AR}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-emerald-900 dark:text-emerald-300 tracking-tight">
                        {BRAND_NAME_AR}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-amber-800 dark:text-amber-300">
                        {BRAND_NAME_EN} • GIAS 2024 &amp; COSO
                      </p>

                      <div className="flex items-center justify-center gap-2 w-48 mx-auto pt-0.5">
                        <span className="h-px flex-1 bg-gradient-to-l from-amber-500/70 to-transparent" />
                        <span className="w-2 h-2 rotate-45 bg-amber-500 inline-block" />
                        <span className="h-px flex-1 bg-gradient-to-r from-amber-500/70 to-transparent" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xl sm:text-2xl font-black text-foreground">
                        شهادة إتمام ونجاح
                      </h4>
                      <p className="text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300">
                        في رحلة احتراف مهنة المراجعة الداخلية والحوكمة وإدارة المخاطر
                      </p>
                    </div>

                    <div className="py-3 px-4 border-y-2 border-amber-500/40 bg-white/75 dark:bg-card/70 rounded-xl max-w-lg mx-auto space-y-1">
                      <span className="text-xs font-bold text-muted-foreground block">
                        تشهد {BRAND_NAME_AR} بأن
                      </span>
                      <p className="text-xl sm:text-3xl font-black text-emerald-900 dark:text-emerald-300 tracking-tight">
                        {issuedCertificate.traineeName}
                      </p>
                      {issuedCertificate.traineeNameEn && (
                        <p className="text-xs sm:text-sm font-mono font-bold text-amber-800 dark:text-amber-400">
                          {issuedCertificate.traineeNameEn}
                        </p>
                      )}
                      {issuedCertificate.traineeRole && (
                        <p className="text-xs font-semibold text-foreground/75">
                          {issuedCertificate.traineeRole}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center pt-1">
                      <div className="p-2 rounded-xl bg-success/10 border border-success/35">
                        <span className="text-[10px] font-bold text-muted-foreground block">
                          النتيجة
                        </span>
                        <span className="text-xs font-black text-success">
                          تم النجاح
                        </span>
                      </div>
                      <div className="p-2 rounded-xl bg-white/85 dark:bg-card border border-border">
                        <span className="text-[10px] font-bold text-muted-foreground block">
                          مدة الرحلة
                        </span>
                        <span className="text-xs font-black text-foreground">
                          {issuedCertificate.durationLabel}
                        </span>
                      </div>
                      <div className="p-2 rounded-xl bg-white/85 dark:bg-card border border-border">
                        <span className="text-[10px] font-bold text-muted-foreground block">
                          الساعات المعتمدة
                        </span>
                        <span className="text-xs font-black text-foreground">
                          6 ساعات
                        </span>
                      </div>
                      <div className="p-2 rounded-xl bg-white/85 dark:bg-card border border-border">
                        <span className="text-[10px] font-bold text-muted-foreground block">
                          تاريخ الإصدار
                        </span>
                        <span className="text-xs font-mono font-black text-foreground">
                          {issuedCertificate.issuedAt}
                        </span>
                      </div>
                    </div>

                    {/* تذييل الشهادة مع الباركود الخطي ورمز QR */}
                    <div className="pt-3 border-t border-amber-500/30 flex items-center justify-between flex-wrap gap-3 text-[11px]">
                      <div className="flex items-center gap-2.5 bg-white p-2 rounded-xl border border-border shadow-2xs">
                        <div
                          className="p-1 rounded-md border border-border bg-white shrink-0"
                          title="امسح الرمز للتحقق من الشهادة"
                          dangerouslySetInnerHTML={{ __html: qrSvgMarkup }}
                        />
                        <div className="text-right space-y-1 min-w-[140px]">
                          <div dangerouslySetInnerHTML={{ __html: code128SvgMarkup }} />
                          <div className="font-mono font-black text-emerald-900 text-[10px]">
                            {issuedCertificate.serialCode}
                          </div>
                          <div className="font-mono text-[9px] text-slate-600">
                            HASH: {issuedCertificate.verificationHash}
                          </div>
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/50 text-amber-900 dark:text-amber-300 font-black inline-flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        <span>خُطى للاستشارات والتدريب • موثّقة بالباركود</span>
                      </span>

                      <div className="text-left">
                        <span className="text-emerald-900 dark:text-emerald-300 font-black block">
                          {BRAND_NAME_AR}
                        </span>
                        <span className="text-[10px] text-muted-foreground block">
                          امسح الباركود للتأكد من صحة الشهادة
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-2.5 pt-2 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="h-10 px-4 rounded-xl text-sm font-bold cursor-pointer"
                >
                  إغلاق
                </Button>

                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    type="button"
                    onClick={() =>
                      toast.success("تم النجاح وتوثيق الشهادة بنجاح برمز التحقق والباركود!")
                    }
                    className="h-10 px-4 rounded-xl text-sm font-black gap-1.5 bg-success hover:bg-success/90 text-success-foreground cursor-pointer shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>تم النجاح</span>
                  </Button>

                  <Button
                    type="button"
                    onClick={handlePrintCertificate}
                    className="h-10 px-5 rounded-xl text-sm font-black gap-2 bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer shadow-sm"
                  >
                    <Printer className="w-4 h-4" />
                    <span>طباعة الشهادة</span>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
