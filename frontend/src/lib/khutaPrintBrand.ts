// frontend/src/lib/khutaPrintBrand.ts
// وحدة هوية الطباعة الموحدة لمنصة خُطى للاستشارات والتدريب
// تضيف الشعار والاسم العربي والإنجليزي في بداية ونهاية كل سطر وتكررهما في كل صفحة مطبوعة

export const KHUTA_BRAND_AR = "خُطى للاستشارات والتدريب";
export const KHUTA_BRAND_EN = "Khuta Consulting & Training";
export const KHUTA_LOGO_PATH = "/logo-pic-nobg.png";

export function getKhutaPrintLogoUrl(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}${KHUTA_LOGO_PATH}`;
  }
  return KHUTA_LOGO_PATH;
}

function escapePrintHtml(text: string): string {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const KHUTA_PRINT_SHELL_CSS = `
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  table.khuta-print-shell {
    width: 100%;
    border-collapse: collapse;
    border: 0;
    margin: 0;
    padding: 0;
  }
  table.khuta-print-shell > thead {
    display: table-header-group;
  }
  table.khuta-print-shell > tfoot {
    display: table-footer-group;
  }
  table.khuta-print-shell > thead > tr > td,
  table.khuta-print-shell > tbody > tr > td,
  table.khuta-print-shell > tfoot > tr > td {
    border: 0 !important;
    background: transparent !important;
    padding: 0;
    vertical-align: top;
  }
  .khuta-running-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    border-bottom: 2px solid #065f46;
    padding: 0 0 8px 0;
    margin-bottom: 12px;
    background: #ffffff;
  }
  .khuta-brand-right {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .khuta-brand-logo {
    width: 30px;
    height: 30px;
    object-fit: contain;
    flex-shrink: 0;
    display: block;
  }
  .khuta-brand-ar {
    font-size: 13px;
    font-weight: 800;
    color: #064e3b;
    white-space: nowrap;
  }
  .khuta-brand-en {
    font-size: 10.5px;
    font-weight: 700;
    color: #065f46;
    direction: ltr;
    unicode-bidi: isolate;
    white-space: nowrap;
    letter-spacing: 0.3px;
  }
  .khuta-cover-header {
    background: #ecfdf5;
    border: 1px solid #065f46;
    border-right: 5px solid #064e3b;
    color: #0f172a;
    padding: 14px 18px;
    border-radius: 10px;
    margin-bottom: 14px;
    break-inside: avoid;
  }
  .khuta-cover-brand-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 8px;
    margin-bottom: 8px;
    border-bottom: 1px solid #a7f3d0;
  }
  .khuta-cover-logo {
    width: 40px;
    height: 40px;
    object-fit: contain;
    flex-shrink: 0;
    display: block;
  }
  .khuta-cover-brand-ar {
    font-size: 15px;
    font-weight: 900;
    color: #064e3b;
    display: block;
    line-height: 1.3;
  }
  .khuta-cover-badge {
    display: inline-block;
    background: #d1fae5;
    color: #064e3b;
    border: 1px solid #6ee7b7;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 10.5px;
    font-weight: 700;
    margin-bottom: 6px;
  }
  .khuta-cover-title {
    font-size: 18px;
    font-weight: 900;
    color: #0f172a;
    margin: 0 0 4px 0;
    line-height: 1.35;
  }
  .khuta-cover-sub {
    font-size: 11px;
    font-weight: 600;
    color: #065f46;
    margin: 0;
  }
  .khuta-running-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    border-top: 1px solid #cbd5e1;
    padding: 7px 0 0 0;
    margin-top: 12px;
    font-size: 10px;
    color: #475569;
    background: #ffffff;
  }
  .khuta-footer-right {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    flex-wrap: wrap;
  }
  .khuta-footer-logo {
    width: 18px;
    height: 18px;
    object-fit: contain;
    flex-shrink: 0;
    display: block;
  }
  .khuta-footer-ar {
    font-weight: 800;
    color: #064e3b;
  }
  .khuta-footer-sep {
    color: #94a3b8;
  }
  .khuta-footer-en {
    font-weight: 700;
    color: #065f46;
    direction: ltr;
    unicode-bidi: isolate;
    white-space: nowrap;
  }
`;

export function renderKhutaRunningHeaderHtml(logoUrl: string, contextLabel?: string): string {
  const safeLogo = escapePrintHtml(logoUrl);
  const labelHtml = contextLabel
    ? `<span style="color:#94a3b8; margin:0 4px;">•</span><span style="font-size:10.5px; font-weight:700; color:#475569;">${escapePrintHtml(contextLabel)}</span>`
    : "";
  return `
    <div class="khuta-running-header">
      <div class="khuta-brand-right">
        <img class="khuta-brand-logo" src="${safeLogo}" alt="${escapePrintHtml(KHUTA_BRAND_AR)}" />
        <span class="khuta-brand-ar">${escapePrintHtml(KHUTA_BRAND_AR)}</span>
        ${labelHtml}
      </div>
      <span class="khuta-brand-en" dir="ltr">${escapePrintHtml(KHUTA_BRAND_EN)}</span>
    </div>
  `;
}

export function renderKhutaRunningFooterHtml(logoUrl: string, extraRightText?: string): string {
  const safeLogo = escapePrintHtml(logoUrl);
  const extraHtml = extraRightText
    ? `<span class="khuta-footer-sep">•</span><span>${escapePrintHtml(extraRightText)}</span>`
    : "";
  return `
    <div class="khuta-running-footer">
      <div class="khuta-footer-right">
        <img class="khuta-footer-logo" src="${safeLogo}" alt="${escapePrintHtml(KHUTA_BRAND_AR)}" />
        <span class="khuta-footer-ar">${escapePrintHtml(KHUTA_BRAND_AR)}</span>
        ${extraHtml}
      </div>
      <span class="khuta-footer-en" dir="ltr">${escapePrintHtml(KHUTA_BRAND_EN)}</span>
    </div>
  `;
}

export function renderKhutaCoverHeaderHtml(params: {
  logoUrl: string;
  sectionBadge?: string;
  docTitle: string;
  subtitle?: string;
}): string {
  const safeLogo = escapePrintHtml(params.logoUrl);
  const badgeHtml = params.sectionBadge
    ? `<div class="khuta-cover-badge">${escapePrintHtml(params.sectionBadge)}</div>`
    : "";
  const subHtml = params.subtitle
    ? `<p class="khuta-cover-sub">${escapePrintHtml(params.subtitle)}</p>`
    : "";
  return `
    <div class="khuta-cover-header">
      <div class="khuta-cover-brand-row">
        <div class="khuta-brand-right">
          <img class="khuta-cover-logo" src="${safeLogo}" alt="${escapePrintHtml(KHUTA_BRAND_AR)}" />
          <div>
            <span class="khuta-cover-brand-ar">${escapePrintHtml(KHUTA_BRAND_AR)}</span>
          </div>
        </div>
        <span class="khuta-brand-en" dir="ltr">${escapePrintHtml(KHUTA_BRAND_EN)}</span>
      </div>
      ${badgeHtml}
      <h1 class="khuta-cover-title">${escapePrintHtml(params.docTitle)}</h1>
      ${subHtml}
    </div>
  `;
}

export function buildKhutaPrintShellHtml(params: {
  docTitle: string;
  sectionBadge?: string;
  subtitle?: string;
  bodyHtml: string;
  extraRightFooter?: string;
  logoUrl?: string;
  headerContextLabel?: string;
  includeCoverHeader?: boolean;
}): string {
  const logoUrl = params.logoUrl || getKhutaPrintLogoUrl();
  const coverHtml =
    params.includeCoverHeader === false
      ? ""
      : renderKhutaCoverHeaderHtml({
          logoUrl,
          sectionBadge: params.sectionBadge,
          docTitle: params.docTitle,
          subtitle: params.subtitle
        });
  return `
    <table class="khuta-print-shell" role="presentation">
      <thead>
        <tr>
          <td>${renderKhutaRunningHeaderHtml(logoUrl, params.headerContextLabel)}</td>
        </tr>
      </thead>
      <tfoot>
        <tr>
          <td>${renderKhutaRunningFooterHtml(logoUrl, params.extraRightFooter)}</td>
        </tr>
      </tfoot>
      <tbody>
        <tr>
          <td class="khuta-print-content">
            ${coverHtml}
            ${params.bodyHtml}
          </td>
        </tr>
      </tbody>
    </table>
  `;
}

/**
 * ينتظر اكتمال تحميل جميع صور الشعار داخل نافذة أو إطار الطباعة (بمهلة أمان قصوى 1200ms)
 * قبل فتح معاينة الطباعة لضمان ظهور الشعار دائماً في المعاينة والملف المحفوظ.
 */
export function triggerPrintAfterImagesLoaded(win: Window, cleanup?: () => void): void {
  let started = false;
  const doPrint = () => {
    if (started) return;
    started = true;
    try {
      win.focus();
      win.print();
    } finally {
      if (cleanup) {
        setTimeout(cleanup, 60000);
      }
    }
  };

  try {
    const imgs = Array.from(win.document.querySelectorAll("img"));
    if (imgs.length === 0) {
      setTimeout(doPrint, 80);
      return;
    }

    let pending = 0;
    const onDone = () => {
      pending -= 1;
      if (pending <= 0) {
        setTimeout(doPrint, 60);
      }
    };

    for (const img of imgs) {
      if (img.complete) continue;
      pending += 1;
      img.addEventListener("load", onDone, { once: true });
      img.addEventListener("error", onDone, { once: true });
    }

    if (pending === 0) {
      setTimeout(doPrint, 60);
      return;
    }

    setTimeout(doPrint, 1200);
  } catch {
    setTimeout(doPrint, 150);
  }
}
