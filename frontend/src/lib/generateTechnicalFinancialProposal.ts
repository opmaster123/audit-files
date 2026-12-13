// src/lib/generateTechnicalFinancialProposal.ts
// =========================================================================
// مولد العرض الفني والمالي الرسمي وطباعة عرض السعر المعتمد — خُطى للاستشارات والتدريب
// يدعم الطباعة المباشرة (A4 Portrait) والتصدير بصيغة PDF بشعار وهوية خُطى الرسمية
// =========================================================================

import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export type MeetingChannel = "in_person" | "online" | "phone";
export type CurrencyCode = "SAR" | "AED" | "USD" | "EGP";

export interface ProposalLineItem {
  id: string;
  title: string;
  department: string;
  scopeSummary: string;
  duration: string;
  price: string;
}

export interface ProposalData {
  docRef: string;
  issueDate: string;
  validDays: number;
  meetingChannel: MeetingChannel;
  meetingDate: string;
  meetingSummary: string;
  clientOrg: string;
  clientContact: string;
  clientRole: string;
  clientPhone: string;
  clientEmail: string;
  currency: CurrencyCode;
  vatRate: number;
  discountAmount: string;
  paymentTerms: string;
  additionalNotes: string;
  items: ProposalLineItem[];
}

export const CURRENCY_META: Record<
  CurrencyCode,
  { code: CurrencyCode; labelAr: string; symbolAr: string; symbolEn: string }
> = {
  SAR: { code: "SAR", labelAr: "ريال سعودي (SAR)", symbolAr: "ر.س", symbolEn: "SAR" },
  AED: { code: "AED", labelAr: "درهم إماراتي (AED)", symbolAr: "د.إ", symbolEn: "AED" },
  USD: { code: "USD", labelAr: "دولار أمريكي (USD)", symbolAr: "$", symbolEn: "USD" },
  EGP: { code: "EGP", labelAr: "جنيه مصري (EGP)", symbolAr: "ج.م", symbolEn: "EGP" }
};

export const MEETING_CHANNEL_LABELS: Record<MeetingChannel, string> = {
  in_person: "اجتماع حضوري",
  online: "اجتماع أونلاين (مرئي)",
  phone: "مكالمة هاتفية استشارية"
};

const A4_WIDTH_PX = 794;
const A4_MIN_HEIGHT_PX = 1123;
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

let cachedLogoDataUrl: string | null = null;

function escapeHtml(value: string): string {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function parseNumericInput(raw: string): number {
  const cleaned = String(raw || "").replace(/[^\d.]/g, "");
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  const meta = CURRENCY_META[currency] || CURRENCY_META.SAR;
  const formatted = amount.toLocaleString("en-US", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  });
  return `${formatted} ${meta.symbolAr}`;
}

export function calculateProposalTotals(data: ProposalData): {
  subtotal: number;
  discount: number;
  taxableAmount: number;
  vatAmount: number;
  grandTotal: number;
} {
  const subtotal = data.items.reduce((sum, item) => sum + parseNumericInput(item.price), 0);
  const rawDiscount = parseNumericInput(data.discountAmount);
  const discount = Math.min(rawDiscount, subtotal);
  const taxableAmount = Math.max(0, subtotal - discount);
  const vatRate = Number.isFinite(data.vatRate) && data.vatRate >= 0 ? data.vatRate : 0;
  const vatAmount = taxableAmount * (vatRate / 100);
  const grandTotal = taxableAmount + vatAmount;

  return { subtotal, discount, taxableAmount, vatAmount, grandTotal };
}

export async function getProposalLogoDataUrl(): Promise<string> {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  try {
    const response = await fetch("/logo-pic-nobg.png", { cache: "force-cache" });
    if (!response.ok) return "";
    const blob = await response.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => reject(new Error("Failed to read logo blob"));
      reader.readAsDataURL(blob);
    });
    if (dataUrl) cachedLogoDataUrl = dataUrl;
    return dataUrl;
  } catch {
    return "";
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

export function buildProposalPrintMarkup(data: ProposalData, logoDataUrl: string): string {
  const totals = calculateProposalTotals(data);
  const currencyMeta = CURRENCY_META[data.currency] || CURRENCY_META.SAR;
  const meetingChannelLabel = MEETING_CHANNEL_LABELS[data.meetingChannel] || "اجتماع استشاري";

  const logoBlock = logoDataUrl
    ? `<img src="${logoDataUrl}" alt="شعار خُطى للاستشارات والتدريب" style="width:54px;height:54px;object-fit:contain;display:block;" />`
    : `<span style="font-family:'Cairo',sans-serif;font-weight:900;font-size:22px;color:#0284C7;">خُطى</span>`;

  const rowsHtml =
    data.items.length > 0
      ? data.items
          .map((item, idx) => {
            const parsedPrice = parseNumericInput(item.price);
            const priceDisplay =
              item.price.trim() !== ""
                ? formatMoney(parsedPrice, data.currency)
                : "يُحدد حسب النطاق";
            return `
              <tr style="border-bottom:1px solid #E2E8F0;background:${idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC"};">
                <td style="padding:10px 8px;text-align:center;font-weight:900;color:#0284C7;font-family:'Cairo',sans-serif;vertical-align:top;width:36px;">
                  ${idx + 1}
                </td>
                <td style="padding:10px 10px;vertical-align:top;">
                  <div style="font-size:12.5px;font-weight:900;color:#06152B;line-height:1.4;">
                    ${escapeHtml(item.title || "خدمة استشارية")}
                  </div>
                  ${
                    item.scopeSummary
                      ? `<div style="font-size:10.5px;color:#475569;margin-top:3px;line-height:1.55;font-weight:500;">${escapeHtml(item.scopeSummary)}</div>`
                      : ""
                  }
                </td>
                <td style="padding:10px 8px;vertical-align:top;width:130px;">
                  <span style="display:inline-block;padding:3px 8px;border-radius:6px;background:#EFF6FF;border:1px solid #BFDBFE;font-size:10px;font-weight:800;color:#1E40AF;">
                    ${escapeHtml(item.department || "استشارات")}
                  </span>
                </td>
                <td style="padding:10px 8px;text-align:center;font-size:10.5px;font-weight:700;color:#334155;vertical-align:top;width:95px;">
                  ${escapeHtml(item.duration || "حسب الاتفاق")}
                </td>
                <td style="padding:10px 10px;text-align:left;font-size:12px;font-weight:900;color:#065F46;vertical-align:top;white-space:nowrap;width:120px;">
                  ${escapeHtml(priceDisplay)}
                </td>
              </tr>
            `;
          })
          .join("")
      : `
        <tr>
          <td colspan="5" style="padding:18px;text-align:center;color:#64748B;font-size:12px;font-weight:700;">
            لم يتم إضافة خدمات بعد في جدول العرض المالي.
          </td>
        </tr>
      `;

  const discountRowHtml =
    totals.discount > 0
      ? `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px dashed #E2E8F0;font-size:11.5px;color:#B45309;font-weight:800;">
          <span>خصم خاص / تعاقد مجمع:</span>
          <span>- ${escapeHtml(formatMoney(totals.discount, data.currency))}</span>
        </div>
      `
      : "";

  const vatRowHtml =
    data.vatRate > 0
      ? `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px dashed #E2E8F0;font-size:11.5px;color:#334155;font-weight:700;">
          <span>ضريبة القيمة المضافة (${escapeHtml(String(data.vatRate))}%):</span>
          <span>${escapeHtml(formatMoney(totals.vatAmount, data.currency))}</span>
        </div>
      `
      : `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px dashed #E2E8F0;font-size:11px;color:#64748B;font-weight:700;">
          <span>ضريبة القيمة المضافة:</span>
          <span>غير شامل الضريبة (0%)</span>
        </div>
      `;

  return `
    <div id="khuta-proposal-sheet" dir="rtl" style="width:${A4_WIDTH_PX}px;min-height:${A4_MIN_HEIGHT_PX}px;background:#FFFFFF;color:#06152B;font-family:'IBM Plex Sans Arabic','Cairo',Tahoma,sans-serif;display:flex;flex-direction:column;box-sizing:border-box;">
      <!-- Top Corporate Accent Bar -->
      <div style="height:7px;width:100%;background:linear-gradient(90deg,#0284C7 0%,#06152B 50%,#059669 100%);flex-shrink:0;"></div>

      <div style="padding:24px 30px 20px 30px;display:flex;flex-direction:column;gap:14px;flex:1;box-sizing:border-box;">
        <!-- 1. Official Branded Letterhead (شعار واسم ولوجو خُطى للاستشارات والتدريب) -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:14px;border-bottom:2px solid #E2E8F0;">
          <div style="display:flex;align-items:center;gap:14px;">
            <div style="width:66px;height:66px;border-radius:16px;background:#FFFFFF;border:2px solid #CBD5E1;display:flex;align-items:center;justify-content:center;padding:5px;box-sizing:border-box;flex-shrink:0;box-shadow:0 2px 8px rgba(6,21,43,0.06);">
              ${logoBlock}
            </div>
            <div>
              <div style="font-family:'Cairo',sans-serif;font-size:19px;font-weight:900;color:#06152B;line-height:1.25;">
                خُطى للاستشارات والتدريب
              </div>
              <div style="font-size:11px;font-weight:800;color:#0284C7;margin-top:2px;">
                Khuta Consulting & Training • شريكك في الحوكمة والرقابة والتحول التقني
              </div>
              <div style="font-size:10px;color:#475569;font-weight:600;margin-top:3px;">
                منظومة الحوكمة والمراجعة الداخلية وإدارة المخاطر وحلول التقنية والذكاء الاصطناعي
              </div>
            </div>
          </div>

          <div style="text-align:left;background:#F8FAFC;border:1.5px solid #CBD5E1;border-radius:12px;padding:9px 13px;flex-shrink:0;min-width:185px;">
            <div style="display:inline-block;margin-bottom:5px;padding:2px 9px;border-radius:6px;background:#06152B;color:#FFFFFF;font-size:10px;font-weight:900;">
              عرض فني ومالي معتمد
            </div>
            <div style="font-size:10.5px;color:#334155;font-weight:700;">
              الرقم المرجعي: <span style="font-weight:900;color:#06152B;direction:ltr;display:inline-block;">${escapeHtml(data.docRef)}</span>
            </div>
            <div style="font-size:10px;color:#475569;margin-top:2px;">
              تاريخ الإصدار: <strong>${escapeHtml(data.issueDate)}</strong>
            </div>
            <div style="font-size:10px;color:#059669;font-weight:800;margin-top:2px;">
              صلاحية العرض: ${escapeHtml(String(data.validDays))} يوماً
            </div>
          </div>
        </div>

        <!-- 2. Client Information & Meeting / Phone Call Context -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div style="padding:12px 14px;border-radius:14px;background:#F8FAFC;border:1.5px solid #E2E8F0;">
            <div style="font-family:'Cairo',sans-serif;font-size:12px;font-weight:900;color:#0284C7;margin-bottom:6px;border-bottom:1px solid #E2E8F0;padding-bottom:4px;">
              بيانات العميل / الجهة المستفيدة
            </div>
            <div style="font-size:12.5px;font-weight:900;color:#06152B;">
              ${escapeHtml(data.clientOrg || "السادة / عميلنا الكريم")}
            </div>
            <div style="font-size:11px;color:#334155;font-weight:700;margin-top:4px;line-height:1.6;">
              ${data.clientContact ? `عناية الأستاذ/ة: <strong>${escapeHtml(data.clientContact)}</strong>` : "عناية الإدارة التنفيذية"}
              ${data.clientRole ? ` — <span>${escapeHtml(data.clientRole)}</span>` : ""}
            </div>
            <div style="font-size:10.5px;color:#475569;margin-top:4px;display:flex;gap:12px;flex-wrap:wrap;">
              ${data.clientPhone ? `<span>الجوال: <strong style="direction:ltr;display:inline-block;">${escapeHtml(data.clientPhone)}</strong></span>` : ""}
              ${data.clientEmail ? `<span>البريد: <strong style="direction:ltr;display:inline-block;">${escapeHtml(data.clientEmail)}</strong></span>` : ""}
            </div>
          </div>

          <div style="padding:12px 14px;border-radius:14px;background:#ECFDF5;border:1.5px solid #A7F3D0;">
            <div style="font-family:'Cairo',sans-serif;font-size:12px;font-weight:900;color:#065F46;margin-bottom:6px;border-bottom:1px solid #A7F3D0;padding-bottom:4px;display:flex;justify-content:space-between;align-items:center;">
              <span>مرجع الاجتماع / المكالمة التشخيصية</span>
              <span style="font-size:10px;background:#FFFFFF;padding:1px 7px;border-radius:6px;border:1px solid #6EE7B7;">${escapeHtml(meetingChannelLabel)}</span>
            </div>
            <div style="font-size:10.5px;color:#064E3B;font-weight:800;margin-bottom:4px;">
              تاريخ الجلسة: ${escapeHtml(data.meetingDate || data.issueDate)}
            </div>
            <div style="font-size:11px;color:#1E293B;font-weight:600;line-height:1.6;">
              ${escapeHtml(
                data.meetingSummary ||
                  "بناءً على مناقشتنا لمتطلبات المنشأة وتحديد الأولويات التشغيلية والتقنية، نقدم لكم هذا العرض الفني والمالي المتكامل."
              )}
            </div>
          </div>
        </div>

        <!-- 3. Itemized Services & Manual Pricing Table -->
        <div style="border-radius:14px;border:1.5px solid #CBD5E1;overflow:hidden;background:#FFFFFF;">
          <div style="padding:9px 14px;background:#06152B;color:#FFFFFF;display:flex;align-items:center;justify-content:space-between;">
            <span style="font-family:'Cairo',sans-serif;font-size:13px;font-weight:900;">
              جدول النطاق الفني وعرض الأسعار المعتمد (${data.items.length} ${data.items.length === 1 ? "خدمة" : "خدمات"})
            </span>
            <span style="font-size:10.5px;color:#93C5FD;font-weight:700;">
              العملة: ${escapeHtml(currencyMeta.labelAr)}
            </span>
          </div>

          <table style="width:100%;border-collapse:collapse;text-align:right;">
            <thead>
              <tr style="background:#F1F5F9;border-bottom:1.5px solid #CBD5E1;font-size:11px;font-weight:900;color:#1E293B;">
                <th style="padding:8px;text-align:center;">م</th>
                <th style="padding:8px 10px;">الخدمة ونطاق العمل والمخرجات</th>
                <th style="padding:8px;">القسم / المسار</th>
                <th style="padding:8px;text-align:center;">المدة التقديرية</th>
                <th style="padding:8px 10px;text-align:left;">التكلفة</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>

        <!-- 4. Financial Summary & Payment Terms -->
        <div style="display:grid;grid-template-columns:1.15fr 0.85fr;gap:14px;align-items:stretch;">
          <div style="padding:12px 14px;border-radius:14px;background:#F8FAFC;border:1.5px solid #E2E8F0;display:flex;flex-direction:column;gap:7px;">
            <div style="font-family:'Cairo',sans-serif;font-size:12px;font-weight:900;color:#06152B;">
              آلية السداد والشروط والالتزام المهني
            </div>
            <div style="font-size:11px;color:#334155;font-weight:600;line-height:1.65;">
              <strong>شروط الدفع:</strong> ${escapeHtml(data.paymentTerms || "50% دفعة مقدمة عند التعميد، و50% عند تسليم المخرجات النهائية.")}
            </div>
            ${
              data.additionalNotes
                ? `<div style="font-size:10.5px;color:#475569;font-weight:600;line-height:1.6;"><strong>ملاحظات إضافية:</strong> ${escapeHtml(data.additionalNotes)}</div>`
                : ""
            }
            <div style="margin-top:auto;padding-top:6px;border-top:1px dashed #CBD5E1;font-size:10px;color:#047857;font-weight:800;">
              ✓ تخضع كافة البيانات والمستندات لاتفاقية سرية وعدم إفصاح (NDA) معتمدة.
            </div>
          </div>

          <div style="padding:12px 15px;border-radius:14px;background:#FFFBEB;border:1.5px solid #FCD34D;display:flex;flex-direction:column;justify-content:center;gap:4px;">
            <div style="font-family:'Cairo',sans-serif;font-size:12px;font-weight:900;color:#92400E;margin-bottom:4px;">
              الملخص المالي لعرض السعر
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px dashed #E2E8F0;font-size:11.5px;color:#1E293B;font-weight:800;">
              <span>المجموع الفرعي للخدمات:</span>
              <span>${escapeHtml(formatMoney(totals.subtotal, data.currency))}</span>
            </div>
            ${discountRowHtml}
            ${vatRowHtml}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;padding:9px 11px;border-radius:10px;background:#06152B;color:#FFFFFF;">
              <span style="font-family:'Cairo',sans-serif;font-size:12.5px;font-weight:900;">الإجمالي النهائي المستحق:</span>
              <span style="font-family:'Cairo',sans-serif;font-size:15px;font-weight:900;color:#FDE68A;">
                ${escapeHtml(formatMoney(totals.grandTotal, data.currency))}
              </span>
            </div>
          </div>
        </div>

        <!-- 5. Approval & Sign-off Boxes -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:auto;padding-top:6px;">
          <div style="padding:11px 14px;border-radius:12px;border:1.5px dashed #94A3B8;background:#FFFFFF;">
            <div style="font-size:11px;font-weight:900;color:#06152B;">صادر عن: خُطى للاستشارات والتدريب</div>
            <div style="font-size:10px;color:#64748B;margin-top:18px;">الاعتماد والختم الرسمي: _______________________</div>
          </div>
          <div style="padding:11px 14px;border-radius:12px;border:1.5px dashed #94A3B8;background:#FFFFFF;">
            <div style="font-size:11px;font-weight:900;color:#06152B;">تعميد وموافقة العميل: ${escapeHtml(data.clientOrg || "__________________")}</div>
            <div style="font-size:10px;color:#64748B;margin-top:18px;">الاسم والتوقيع والتاريخ: _______________________</div>
          </div>
        </div>

        <!-- 6. Official Footer -->
        <div style="padding:9px 14px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="font-size:10px;font-weight:800;color:#334155;">
            خُطى للاستشارات والتدريب • عرض فني ومالي رسمي مُعد بناءً على متطلبات العميل
          </div>
          <div style="font-size:10px;font-weight:800;color:#047857;white-space:nowrap;">
            واتساب الاستشارات المباشر: <span style="direction:ltr;display:inline-block;">00201287816094</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Opens the browser print dialog directly for a clean A4 branded proposal sheet
 * using an isolated hidden iframe (avoids popup blockers and app chrome).
 */
export async function printTechnicalFinancialProposal(data: ProposalData): Promise<void> {
  const logoDataUrl = await getProposalLogoDataUrl();
  const markup = buildProposalPrintMarkup(data, logoDataUrl);

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "-10000px";
  iframe.style.bottom = "0";
  iframe.style.width = "794px";
  iframe.style.height = "1123px";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) {
    iframe.remove();
    throw new Error("Unable to initialize print frame");
  }

  const fullHtml = `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <title>عرض فني ومالي - خُطى للاستشارات والتدريب (${escapeHtml(data.docRef)})</title>
    <link rel="stylesheet" crossorigin="anonymous" href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" />
    <style>
      @page { size: A4 portrait; margin: 8mm; }
      * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      html, body { margin: 0; padding: 0; background: #FFFFFF; font-family: 'IBM Plex Sans Arabic', 'Cairo', Tahoma, sans-serif; }
      #khuta-proposal-sheet { width: 100% !important; min-height: auto !important; }
    </style>
  </head>
  <body>
    ${markup}
  </body>
</html>`;

  doc.open();
  doc.write(fullHtml);
  doc.close();

  await new Promise<void>((resolve) => {
    const win = iframe.contentWindow;
    if (!win) {
      resolve();
      return;
    }
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    win.addEventListener("load", () => setTimeout(finish, 350), { once: true });
    setTimeout(finish, 1200);
  });

  try {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
  } finally {
    setTimeout(() => {
      iframe.remove();
    }, 1500);
  }
}

/**
 * Generates and downloads a formatted A4 PDF of the Technical & Financial Proposal.
 */
export async function downloadTechnicalFinancialProposalPdf(data: ProposalData): Promise<string> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const logoDataUrl = await getProposalLogoDataUrl();
  const host = document.createElement("div");
  host.style.position = "fixed";
  host.style.left = "-10000px";
  host.style.top = "0";
  host.style.width = `${A4_WIDTH_PX}px`;
  host.style.zIndex = "-1";
  host.style.pointerEvents = "none";
  host.style.background = "#FFFFFF";
  host.innerHTML = buildProposalPrintMarkup(data, logoDataUrl);
  document.body.appendChild(host);

  try {
    const sheet = host.querySelector("#khuta-proposal-sheet") as HTMLElement | null;
    if (!sheet) {
      throw new Error("Proposal sheet failed to mount");
    }

    let imgData: string;
    try {
      imgData = await toPng(sheet, {
        quality: 1.0,
        pixelRatio: 2.3,
        backgroundColor: "#FFFFFF",
        cacheBust: true
      });
    } catch {
      imgData = await toPng(sheet, {
        quality: 1.0,
        pixelRatio: 2.3,
        backgroundColor: "#FFFFFF",
        cacheBust: true,
        skipFonts: true
      });
    }

    const img = await loadImage(imgData);
    const renderedHeightMm = (img.naturalHeight / img.naturalWidth) * A4_WIDTH_MM;

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true
    });

    if (renderedHeightMm <= A4_HEIGHT_MM) {
      pdf.addImage(imgData, "PNG", 0, 0, A4_WIDTH_MM, renderedHeightMm, undefined, "FAST");
    } else if (renderedHeightMm <= 345) {
      const scale = A4_HEIGHT_MM / renderedHeightMm;
      const drawWidth = A4_WIDTH_MM * scale;
      const offsetX = (A4_WIDTH_MM - drawWidth) / 2;
      pdf.addImage(imgData, "PNG", offsetX, 0, drawWidth, A4_HEIGHT_MM, undefined, "FAST");
    } else {
      let heightLeft = renderedHeightMm;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, A4_WIDTH_MM, renderedHeightMm, undefined, "FAST");
      heightLeft -= A4_HEIGHT_MM;

      while (heightLeft > 1) {
        position -= A4_HEIGHT_MM;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, A4_WIDTH_MM, renderedHeightMm, undefined, "FAST");
        heightLeft -= A4_HEIGHT_MM;
      }
    }

    const safeRef = (data.docRef || "Quotation").replace(/[^a-zA-Z0-9_-]/g, "");
    const fileName = `Khuta-Proposal-${safeRef}.pdf`;
    pdf.save(fileName);
    return fileName;
  } finally {
    host.remove();
  }
}
