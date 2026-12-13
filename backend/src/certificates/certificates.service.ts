import { Injectable, BadRequestException, HttpException, HttpStatus } from '@nestjs/common';
import { createHash, randomBytes } from 'crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';

export interface PublicCertificateRecord {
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

interface StoredCertificateEntry extends PublicCertificateRecord {
  emailCanonicalHash: string;
  nationalIdHash: string;
  phoneHash: string;
  normalizedNameHash: string;
  deviceFingerprintHash: string;
}

export interface IssueCertificateResult {
  ok: true;
  certificate: PublicCertificateRecord;
}

export interface VerifyCertificateResult {
  valid: boolean;
  certificate?: PublicCertificateRecord;
  messageAr?: string;
}

const DISPOSABLE_DOMAINS = new Set<string>([
  'tempmail.com',
  'temp-mail.org',
  '10minutemail.com',
  'guerrillamail.com',
  'mailinator.com',
  'yopmail.com',
  'trashmail.com',
  'sharklasers.com',
  'dispostable.com',
  'getnada.com',
  'fakeinbox.com',
  'mohmal.com',
  'maildrop.cc',
  'tempmailo.com',
  'throwawaymail.com',
  'emailondeck.com',
]);

const CERTIFICATE_HASH_SALT =
  process.env.CERTIFICATE_HASH_SALT || 'khutta_audit_cert_2026_security_salt_v1';

@Injectable()
export class CertificatesService {
  private readonly storageFilePath: string;

  constructor() {
    this.storageFilePath = join(process.cwd(), 'backend', 'data', 'issued-certificates.json');
  }

  private hashValue(namespace: string, normalizedValue: string): string {
    return createHash('sha256')
      .update(`${CERTIFICATE_HASH_SALT}:${namespace}:${normalizedValue}`)
      .digest('hex');
  }

  private normalizeName(raw: string): string {
    return String(raw || '')
      .trim()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/\s+/g, ' ')
      .toLowerCase();
  }

  private canonicalizeEmail(raw: string): { email: string; canonical: string; domain: string } {
    const cleaned = String(raw || '').trim().toLowerCase();
    const atIdx = cleaned.lastIndexOf('@');
    if (atIdx <= 0 || atIdx === cleaned.length - 1) {
      throw new BadRequestException({
        ok: false,
        messageAr: 'يرجى إدخال بريد إلكتروني صحيح.',
      });
    }

    const localRaw = cleaned.slice(0, atIdx);
    const domain = cleaned.slice(atIdx + 1);
    const domainRegex = /^[a-z0-9.-]+\.[a-z]{2,}$/i;
    if (!domainRegex.test(domain)) {
      throw new BadRequestException({
        ok: false,
        messageAr: 'صيغة نطاق البريد الإلكتروني غير صالحة.',
      });
    }

    for (const blocked of DISPOSABLE_DOMAINS) {
      if (domain === blocked || domain.endsWith(`.${blocked}`)) {
        throw new BadRequestException({
          ok: false,
          messageAr: 'غير مسموح باستخدام عناوين البريد المؤقتة أو الوهمية لإصدار الشهادة.',
        });
      }
    }

    const plusIdx = localRaw.indexOf('+');
    let localCanonical = plusIdx >= 0 ? localRaw.slice(0, plusIdx) : localRaw;
    if (domain === 'gmail.com' || domain === 'googlemail.com') {
      localCanonical = localCanonical.replace(/\./g, '');
    }

    return {
      email: cleaned,
      canonical: `${localCanonical}@${domain === 'googlemail.com' ? 'gmail.com' : domain}`,
      domain,
    };
  }

  private normalizePhone(raw: string): string {
    let digits = String(raw || '').replace(/\D+/g, '');
    if (digits.startsWith('00')) {
      digits = digits.slice(2);
    }
    if (digits.startsWith('05') && digits.length === 10) {
      digits = `966${digits.slice(1)}`;
    } else if (digits.startsWith('5') && digits.length === 9) {
      digits = `966${digits}`;
    }
    return digits;
  }

  private normalizeNationalId(raw: string): string {
    return String(raw || '')
      .trim()
      .toUpperCase()
      .replace(/[\s-]+/g, '');
  }

  private maskEmail(email: string): string {
    const [local, domain] = email.split('@');
    if (!local || !domain) return '***';
    const prefix = local.slice(0, 2);
    return `${prefix}***@${domain}`;
  }

  private toPublicRecord(entry: StoredCertificateEntry): PublicCertificateRecord {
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

  private readStore(): StoredCertificateEntry[] {
    try {
      if (!existsSync(this.storageFilePath)) {
        return [];
      }
      const raw = readFileSync(this.storageFilePath, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as StoredCertificateEntry[]) : [];
    } catch {
      return [];
    }
  }

  private writeStore(entries: StoredCertificateEntry[]): void {
    const dir = dirname(this.storageFilePath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    writeFileSync(this.storageFilePath, JSON.stringify(entries, null, 2), 'utf8');
  }

  private generateUniqueSerialCode(existing: StoredCertificateEntry[]): string {
    const used = new Set(existing.map((e) => e.serialCode.toUpperCase()));
    for (let i = 0; i < 20; i += 1) {
      const codeNum = (randomBytes(3).readUIntBE(0, 3) % 900000) + 100000;
      const serial = `KHT-IA-2026-${codeNum}`;
      if (!used.has(serial)) {
        return serial;
      }
    }
    return `KHT-IA-2026-${Date.now().toString().slice(-6)}`;
  }

  issueCertificate(body: Record<string, unknown>): IssueCertificateResult {
    const traineeName = String(body.traineeName || '').trim().replace(/\s+/g, ' ');
    const traineeNameEn = String(body.traineeNameEn || '').trim();
    const traineeRole = String(body.traineeRole || 'متخصص مراجعة داخلية وحوكمة').trim();
    const rawEmail = String(body.email || '');
    const rawPhone = String(body.phone || '');
    const rawNationalId = String(body.nationalId || '');
    const rawFingerprint = String(body.deviceFingerprint || '').trim();
    const examPassed = Boolean(body.examPassed);
    const answeredCount = Number(body.answeredCount || 0);
    const completedStagesCount = Math.max(0, Number(body.completedStagesCount || 15));
    const totalStages = Math.max(1, Number(body.totalStages || 15));

    if (!examPassed || answeredCount < 20) {
      throw new BadRequestException({
        ok: false,
        messageAr: 'يجب إتمام جميع أسئلة الاختبار الختامي (20 سؤالاً) قبل تأمين وإصدار الشهادة.',
      });
    }

    const nameWords = traineeName.split(' ').filter(Boolean);
    if (traineeName.length < 5 || nameWords.length < 2) {
      throw new BadRequestException({
        ok: false,
        messageAr: 'يرجى كتابة الاسم الكامل (اسمين على الأقل) بشكل صحيح لإصدار الشهادة.',
      });
    }

    const { email, canonical } = this.canonicalizeEmail(rawEmail);
    const normalizedPhone = this.normalizePhone(rawPhone);
    if (normalizedPhone.length < 8 || normalizedPhone.length > 15) {
      throw new BadRequestException({
        ok: false,
        messageAr: 'يرجى إدخال رقم جوال صحيح (8 أرقام على الأقل).',
      });
    }

    const normalizedId = this.normalizeNationalId(rawNationalId);
    if (normalizedId.length < 6 || !/^[A-Z0-9]+$/.test(normalizedId)) {
      throw new BadRequestException({
        ok: false,
        messageAr: 'يرجى إدخال رقم هوية وطنية / إقامة أو جواز سفر صحيح (6 خانات على الأقل).',
      });
    }

    const emailCanonicalHash = this.hashValue('email', canonical);
    const nationalIdHash = this.hashValue('id', normalizedId);
    const phoneHash = this.hashValue('phone', normalizedPhone);
    const normalizedNameHash = this.hashValue('name', this.normalizeName(traineeName));
    const deviceFingerprintHash = rawFingerprint
      ? this.hashValue('device', rawFingerprint)
      : '';

    const store = this.readStore();

    const duplicateChecks: Array<{
      matchedBy: string;
      messageAr: string;
      match: StoredCertificateEntry | undefined;
    }> = [
      {
        matchedBy: 'nationalId',
        messageAr:
          'تم رصد شهادة صادرة مسبقاً بنفس رقم الهوية الوطنية / الإقامة — لا يمكن تكرار الحصول على الشهادة بأي بريد إلكتروني آخر.',
        match: store.find((e) => e.nationalIdHash === nationalIdHash),
      },
      {
        matchedBy: 'phone',
        messageAr:
          'رقم الجوال مسجل مسبقاً لشهادة صادرة — لا يمكن تكرار إصدار الشهادة باستخدام بريد إلكتروني مختلف.',
        match: store.find((e) => e.phoneHash === phoneHash),
      },
      {
        matchedBy: 'email',
        messageAr:
          'البريد الإلكتروني (أو صيغة مكافئة له) مستخدم مسبقاً لإصدار شهادة معتمدة.',
        match: store.find((e) => e.emailCanonicalHash === emailCanonicalHash),
      },
      {
        matchedBy: 'device',
        messageAr:
          'تم إصدار شهادة معتمدة مسبقاً من هذا الجهاز — قواعد التأمين تمنع تكرار إصدار شهادة أخرى بأي بريد إلكتروني.',
        match: deviceFingerprintHash
          ? store.find((e) => e.deviceFingerprintHash === deviceFingerprintHash)
          : undefined,
      },
      {
        matchedBy: 'name',
        messageAr:
          'الاسم الكامل مسجل مسبقاً في سجل الشهادات الصادرة — لا يمكن تكرار الحصول على الشهادة ببريد إلكتروني آخر.',
        match: store.find((e) => e.normalizedNameHash === normalizedNameHash),
      },
    ];

    const hit = duplicateChecks.find((c) => Boolean(c.match));
    if (hit && hit.match) {
      throw new HttpException(
        {
          ok: false,
          duplicate: true,
          matchedBy: hit.matchedBy,
          messageAr: hit.messageAr,
          existingCertificate: this.toPublicRecord(hit.match),
        },
        HttpStatus.CONFLICT
      );
    }

    const serialCode = this.generateUniqueSerialCode(store);
    const issuedAt = new Date().toISOString().slice(0, 10);
    const verificationHash = createHash('sha256')
      .update(`${CERTIFICATE_HASH_SALT}:${serialCode}:${traineeName}:${issuedAt}:KHUTTA`)
      .digest('hex')
      .slice(0, 12)
      .toUpperCase();

    const newEntry: StoredCertificateEntry = {
      serialCode,
      verificationHash,
      traineeName,
      traineeNameEn,
      traineeRole,
      maskedEmail: this.maskEmail(email),
      durationLabel: 'شهر واحد',
      accreditedHoursLabel: '6 ساعات تدريبية معتمدة',
      examScore: '20 / 20',
      completedStagesCount: Math.max(completedStagesCount, totalStages),
      totalStages,
      issuedAt,
      emailCanonicalHash,
      nationalIdHash,
      phoneHash,
      normalizedNameHash,
      deviceFingerprintHash,
    };

    store.push(newEntry);
    this.writeStore(store);

    return {
      ok: true,
      certificate: this.toPublicRecord(newEntry),
    };
  }

  verifyCertificate(serialCodeRaw: string): VerifyCertificateResult {
    const cleanSerial = String(serialCodeRaw || '').trim().toUpperCase();
    if (!cleanSerial) {
      return {
        valid: false,
        messageAr: 'يرجى إدخال الرقم المرجعي للشهادة للتحقق منها.',
      };
    }

    const store = this.readStore();
    const found = store.find((e) => e.serialCode.toUpperCase() === cleanSerial);
    if (!found) {
      return {
        valid: false,
        messageAr: 'لم يتم العثور على شهادة مطابقة لهذا الرقم المرجعي في السجل المعتمد.',
      };
    }

    return {
      valid: true,
      certificate: this.toPublicRecord(found),
    };
  }
}
