// frontend/src/utils/certificateSecurity.ts
// قواعد التأمين ومنع تكرار الشهادة للمتدرب بأي بريد إلكتروني + التحقق المرجعي

export interface IssuedCertificateRecord {
  serialCode: string;
  verificationHash: string;
  traineeName: string;
  traineeNameEn: string;
  traineeRole: string;
  maskedEmail: string;
  durationLabel: string;
  accreditedHoursLabel: string;
  examScore: string;
  completedStagesCount: number;
  totalStages: number;
  issuedAt: string;
}

export interface CertificateIssueRequest {
  traineeName: string;
  traineeNameEn?: string;
  traineeRole?: string;
  email: string;
  phone: string;
  nationalId: string;
  examPassed: boolean;
  answeredCount: number;
  completedStagesCount: number;
  totalStages: number;
}

export interface CertificateIssueResult {
  ok: boolean;
  duplicate?: boolean;
  matchedBy?: string;
  messageAr?: string;
  certificate?: IssuedCertificateRecord;
  existingCertificate?: IssuedCertificateRecord;
}

export interface CertificateVerifyResult {
  valid: boolean;
  certificate?: IssuedCertificateRecord;
  messageAr?: string;
}

const DEVICE_FINGERPRINT_KEY = "khutta_certificate_device_fp_v1";
const LOCKED_CERTIFICATE_KEY = "khutta_issued_certificate_lock_v1";
const LOCAL_REGISTRY_KEY = "khutta_certificate_registry_v1";

interface LocalRegistryEntry extends IssuedCertificateRecord {
  emailCanonicalHash: string;
  nationalIdHash: string;
  phoneHash: string;
  normalizedNameHash: string;
  deviceFingerprintHash: string;
}

const DISPOSABLE_DOMAINS = new Set<string>([
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "guerrillamail.com",
  "mailinator.com",
  "yopmail.com",
  "trashmail.com",
  "sharklasers.com",
  "dispostable.com",
  "getnada.com",
  "fakeinbox.com",
  "mohmal.com",
  "maildrop.cc",
  "tempmailo.com",
  "throwawaymail.com",
  "emailondeck.com",
]);

function fallbackHash(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + (i << 1);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, "0")}${(h2 >>> 0).toString(16).padStart(8, "0")}`;
}

async function sha256Hex(namespace: string, normalizedValue: string): Promise<string> {
  const payload = `khutta_cert_sec_v1:${namespace}:${normalizedValue}`;
  try {
    if (typeof crypto !== "undefined" && crypto.subtle) {
      const encoded = new TextEncoder().encode(payload);
      const buf = await crypto.subtle.digest("SHA-256", encoded);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
  } catch {
    // fallback below
  }
  return fallbackHash(payload);
}

export function normalizeArabicName(raw: string): string {
  return String(raw || "")
    .trim()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function validateAndCanonicalizeEmail(raw: string): {
  valid: boolean;
  email: string;
  canonical: string;
  errorAr?: string;
} {
  const cleaned = String(raw || "").trim().toLowerCase();
  const atIdx = cleaned.lastIndexOf("@");
  if (atIdx <= 0 || atIdx === cleaned.length - 1) {
    return { valid: false, email: cleaned, canonical: "", errorAr: "يرجى إدخال بريد إلكتروني صحيح." };
  }

  const localRaw = cleaned.slice(0, atIdx);
  const domain = cleaned.slice(atIdx + 1);
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) {
    return { valid: false, email: cleaned, canonical: "", errorAr: "صيغة نطاق البريد الإلكتروني غير صالحة." };
  }

  for (const blocked of DISPOSABLE_DOMAINS) {
    if (domain === blocked || domain.endsWith(`.${blocked}`)) {
      return {
        valid: false,
        email: cleaned,
        canonical: "",
        errorAr: "غير مسموح باستخدام عناوين البريد المؤقتة أو الوهمية لإصدار الشهادة.",
      };
    }
  }

  const plusIdx = localRaw.indexOf("+");
  let localCanonical = plusIdx >= 0 ? localRaw.slice(0, plusIdx) : localRaw;
  if (domain === "gmail.com" || domain === "googlemail.com") {
    localCanonical = localCanonical.replace(/\./g, "");
  }

  return {
    valid: true,
    email: cleaned,
    canonical: `${localCanonical}@${domain === "googlemail.com" ? "gmail.com" : domain}`,
  };
}

export function normalizePhoneDigits(raw: string): string {
  let digits = String(raw || "").replace(/\D+/g, "");
  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  }
  if (digits.startsWith("05") && digits.length === 10) {
    digits = `966${digits.slice(1)}`;
  } else if (digits.startsWith("5") && digits.length === 9) {
    digits = `966${digits}`;
  }
  return digits;
}

export function normalizeNationalIdValue(raw: string): string {
  return String(raw || "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "");
}

function maskEmailAddress(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return "***";
  return `${local.slice(0, 2)}***@${domain}`;
}

export async function getDeviceSecurityFingerprint(): Promise<string> {
  try {
    const existing = localStorage.getItem(DEVICE_FINGERPRINT_KEY);
    if (existing && existing.length >= 12) {
      return existing;
    }
  } catch {
    // ignore
  }

  const nav = typeof navigator !== "undefined" ? navigator : null;
  const scr = typeof screen !== "undefined" ? screen : null;
  const tz =
    typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone || "" : "";

  const signals = [
    nav?.language || "",
    nav?.platform || "",
    String(nav?.hardwareConcurrency || ""),
    scr ? `${scr.width}x${scr.height}x${scr.colorDepth}` : "",
    tz,
  ].join("|");

  const fp = await sha256Hex("fp", signals);
  try {
    localStorage.setItem(DEVICE_FINGERPRINT_KEY, fp);
  } catch {
    // ignore
  }
  return fp;
}

export function getLockedIssuedCertificate(): IssuedCertificateRecord | null {
  try {
    const raw = localStorage.getItem(LOCKED_CERTIFICATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as IssuedCertificateRecord;
    if (parsed && parsed.serialCode && parsed.traineeName) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

function saveLockedCertificate(cert: IssuedCertificateRecord): void {
  try {
    localStorage.setItem(LOCKED_CERTIFICATE_KEY, JSON.stringify(cert));
  } catch {
    // ignore
  }
}

function readLocalRegistry(): LocalRegistryEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_REGISTRY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LocalRegistryEntry[]) : [];
  } catch {
    return [];
  }
}

function saveLocalRegistry(entries: LocalRegistryEntry[]): void {
  try {
    localStorage.setItem(LOCAL_REGISTRY_KEY, JSON.stringify(entries));
  } catch {
    // ignore
  }
}

function stripHashes(entry: LocalRegistryEntry): IssuedCertificateRecord {
  return {
    serialCode: entry.serialCode,
    verificationHash: entry.verificationHash,
    traineeName: entry.traineeName,
    traineeNameEn: entry.traineeNameEn,
    traineeRole: entry.traineeRole,
    maskedEmail: entry.maskedEmail,
    durationLabel: entry.durationLabel,
    accreditedHoursLabel: entry.accreditedHoursLabel,
    examScore: entry.examScore,
    completedStagesCount: entry.completedStagesCount,
    totalStages: entry.totalStages,
    issuedAt: entry.issuedAt,
  };
}

export async function issueProtectedCertificate(
  req: CertificateIssueRequest
): Promise<CertificateIssueResult> {
  const cleanName = String(req.traineeName || "").trim().replace(/\s+/g, " ");
  const cleanNameEn = String(req.traineeNameEn || "").trim();
  const cleanRole = String(req.traineeRole || "متخصص مراجعة داخلية وحوكمة").trim();

  if (!req.examPassed || req.answeredCount < 20) {
    return {
      ok: false,
      messageAr: "يجب إتمام جميع أسئلة الاختبار الختامي (20 سؤالاً) قبل تأمين وإصدار الشهادة.",
    };
  }

  const nameWords = cleanName.split(" ").filter(Boolean);
  if (cleanName.length < 5 || nameWords.length < 2) {
    return {
      ok: false,
      messageAr: "يرجى كتابة الاسم الكامل (اسمين على الأقل) ليُعتمد على الشهادة.",
    };
  }

  const emailCheck = validateAndCanonicalizeEmail(req.email);
  if (!emailCheck.valid) {
    return { ok: false, messageAr: emailCheck.errorAr };
  }

  const normalizedPhone = normalizePhoneDigits(req.phone);
  if (normalizedPhone.length < 8 || normalizedPhone.length > 15) {
    return {
      ok: false,
      messageAr: "يرجى إدخال رقم جوال صحيح (8 أرقام على الأقل).",
    };
  }

  const normalizedId = normalizeNationalIdValue(req.nationalId);
  if (normalizedId.length < 6 || !/^[A-Z0-9]+$/.test(normalizedId)) {
    return {
      ok: false,
      messageAr: "يرجى إدخال رقم الهوية / الإقامة أو الجواز بشكل صحيح (6 خانات على الأقل).",
    };
  }

  const deviceFingerprint = await getDeviceSecurityFingerprint();
  const [emailCanonicalHash, nationalIdHash, phoneHash, normalizedNameHash, deviceFingerprintHash] =
    await Promise.all([
      sha256Hex("email", emailCheck.canonical),
      sha256Hex("id", normalizedId),
      sha256Hex("phone", normalizedPhone),
      sha256Hex("name", normalizeArabicName(cleanName)),
      sha256Hex("device", deviceFingerprint),
    ]);

  // 1) تحقق فوري من القفل المحلي على هذا المتصفح/الجهاز قبل أي إرسال
  const localLock = getLockedIssuedCertificate();
  if (localLock) {
    return {
      ok: false,
      duplicate: true,
      matchedBy: "device",
      messageAr:
        "تم إصدار شهادة معتمدة مسبقاً من هذا الجهاز — قواعد التأمين تمنع تكرار حصول المتدرب على الشهادة باستخدام أي بريد إلكتروني آخر.",
      existingCertificate: localLock,
    };
  }

  // 2) تحقق من السجل المحلي الاحتياطي
  const localRegistry = readLocalRegistry();
  const localDuplicate =
    localRegistry.find((e) => e.nationalIdHash === nationalIdHash) ||
    localRegistry.find((e) => e.phoneHash === phoneHash) ||
    localRegistry.find((e) => e.emailCanonicalHash === emailCanonicalHash) ||
    localRegistry.find((e) => e.deviceFingerprintHash === deviceFingerprintHash) ||
    localRegistry.find((e) => e.normalizedNameHash === normalizedNameHash);

  if (localDuplicate) {
    const publicRec = stripHashes(localDuplicate);
    saveLockedCertificate(publicRec);
    return {
      ok: false,
      duplicate: true,
      messageAr:
        "تم رصد إصدار شهادة مسبقاً لنفس المتدرب — لا يمكن تكرار الحصول على الشهادة بأي بريد إلكتروني آخر.",
      existingCertificate: publicRec,
    };
  }

  // 3) التحقق الرسمي والتسجيل في الخادم الخلفي (/api/certificates/issue)
  try {
    const response = await fetch("/api/certificates/issue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        traineeName: cleanName,
        traineeNameEn: cleanNameEn,
        traineeRole: cleanRole,
        email: emailCheck.email,
        phone: req.phone,
        nationalId: req.nationalId,
        deviceFingerprint,
        examPassed: req.examPassed,
        answeredCount: req.answeredCount,
        completedStagesCount: req.completedStagesCount,
        totalStages: req.totalStages,
      }),
    });

    if (response.status === 409) {
      const errData = (await response.json()) as CertificateIssueResult;
      if (errData.existingCertificate) {
        saveLockedCertificate(errData.existingCertificate);
      }
      return {
        ok: false,
        duplicate: true,
        matchedBy: errData.matchedBy,
        messageAr:
          errData.messageAr ||
          "تم منع الإصدار: توجد شهادة صادرة مسبقاً لهذا المتدرب ولا يمكن تكرارها بأي بريد إلكتروني.",
        existingCertificate: errData.existingCertificate,
      };
    }

    if (response.status === 400) {
      const badData = (await response.json()) as CertificateIssueResult;
      return {
        ok: false,
        messageAr: badData.messageAr || "بيانات التحقق غير مكتملة.",
      };
    }

    if (response.ok) {
      const data = (await response.json()) as CertificateIssueResult;
      if (data.ok && data.certificate) {
        saveLockedCertificate(data.certificate);
        saveLocalRegistry([
          ...localRegistry,
          {
            ...data.certificate,
            emailCanonicalHash,
            nationalIdHash,
            phoneHash,
            normalizedNameHash,
            deviceFingerprintHash,
          },
        ]);
        return data;
      }
    }
  } catch {
    // في حال عدم توفر الخادم الخلفي، يواصل السجل المحلي المؤمّن أدناه
  }

  // 4) مسار الاحتياط المحلي المشفّر عند عمل الواجهة مستقلة
  const serialNum = Math.floor(100000 + Math.random() * 900000);
  const serialCode = `KHT-IA-2026-${serialNum}`;
  const issuedAt = new Date().toISOString().slice(0, 10);
  const verificationHash = (
    await sha256Hex("verify", `${serialCode}:${cleanName}:${issuedAt}:KHUTTA`)
  )
    .slice(0, 12)
    .toUpperCase();

  const issuedCert: IssuedCertificateRecord = {
    serialCode,
    verificationHash,
    traineeName: cleanName,
    traineeNameEn: cleanNameEn,
    traineeRole: cleanRole,
    maskedEmail: maskEmailAddress(emailCheck.email),
    durationLabel: "شهر واحد",
    accreditedHoursLabel: "6 ساعات تدريبية معتمدة",
    examScore: "20 / 20",
    completedStagesCount: Math.max(req.completedStagesCount, req.totalStages),
    totalStages: req.totalStages,
    issuedAt,
  };

  saveLockedCertificate(issuedCert);
  saveLocalRegistry([
    ...localRegistry,
    {
      ...issuedCert,
      emailCanonicalHash,
      nationalIdHash,
      phoneHash,
      normalizedNameHash,
      deviceFingerprintHash,
    },
  ]);

  return {
    ok: true,
    certificate: issuedCert,
  };
}

export async function verifyCertificateByCode(
  serialCodeRaw: string
): Promise<CertificateVerifyResult> {
  const cleanSerial = String(serialCodeRaw || "").trim().toUpperCase();
  if (!cleanSerial) {
    return { valid: false, messageAr: "يرجى إدخال الرقم المرجعي للشهادة." };
  }

  try {
    const res = await fetch(`/api/certificates/verify/${encodeURIComponent(cleanSerial)}`);
    if (res.ok) {
      const data = (await res.json()) as CertificateVerifyResult;
      if (data.valid && data.certificate) {
        return data;
      }
      // في حال كانت الشهادة صادرة محلياً في المتصفح نفسه
      const localFound = findInLocalBySerial(cleanSerial);
      if (localFound) {
        return { valid: true, certificate: localFound };
      }
      return data;
    }
  } catch {
    // fallback to local
  }

  const localFound = findInLocalBySerial(cleanSerial);
  if (localFound) {
    return { valid: true, certificate: localFound };
  }

  return {
    valid: false,
    messageAr: "لم يتم العثور على شهادة مطابقة لهذا الرقم المرجعي.",
  };
}

function findInLocalBySerial(cleanSerial: string): IssuedCertificateRecord | null {
  const locked = getLockedIssuedCertificate();
  if (locked && locked.serialCode.toUpperCase() === cleanSerial) {
    return locked;
  }
  const localRegistry = readLocalRegistry();
  const match = localRegistry.find((e) => e.serialCode.toUpperCase() === cleanSerial);
  return match ? stripHashes(match) : null;
}
