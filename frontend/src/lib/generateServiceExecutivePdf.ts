import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import type { ConsultingServiceDetail } from "@/data/consultingServicesDirectoryData";

export interface ServicePdfPalette {
  primary: string;
  lightBg: string;
  gradient?: string;
  badgeBg?: string;
}

const A4_WIDTH_PX = 794;
const A4_MIN_HEIGHT_PX = 1123;
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

let cachedLogoDataUrl: string | null = null;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function getEmbeddedLogoDataUrl(): Promise<string> {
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

function buildExecutiveBriefMarkup(
  service: ConsultingServiceDetail,
  palette: ServicePdfPalette,
  logoDataUrl: string,
  docRef: string,
  currentDate: string
): string {
  const safePrimary = escapeHtml(palette.primary || "#0F62FE");
  const safeLightBg = escapeHtml(palette.lightBg || "#EFF6FF");

  const servicePointsHtml = service.servicePoints
    .map(
      (point, idx) => `
        <div style="display:flex;align-items:flex-start;gap:10px;padding:7px 10px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;">
          <span style="width:20px;height:20px;border-radius:6px;background:${safePrimary};color:#FFFFFF;font-size:10px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
            ${idx + 1}
          </span>
          <span style="font-size:11.5px;line-height:1.65;font-weight:500;color:#1E293B;">
            ${escapeHtml(point)}
          </span>
        </div>
      `
    )
    .join("");

  const deliverablesTagsHtml = service.deliverablesTags
    .map(
      (tag) => `
        <span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:8px;background:#FFFFFF;border:1px solid #CBD5E1;font-size:11px;font-weight:700;color:#0F172A;">
          <span style="color:#059669;font-weight:900;">✓</span>
          <span>${escapeHtml(tag)}</span>
        </span>
      `
    )
    .join("");

  const sectorTagsHtml = (service.targetSectorTags || [])
    .slice(0, 4)
    .map(
      (sector) => `
        <span style="display:inline-block;padding:2px 7px;border-radius:6px;background:#F1F5F9;border:1px solid #E2E8F0;font-size:9.5px;font-weight:700;color:#334155;">
          ${escapeHtml(sector)}
        </span>
      `
    )
    .join("");

  const roiHtml =
    service.roiHighlights && service.roiHighlights.length > 0
      ? `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid #A7F3D0;">
          ${service.roiHighlights
            .slice(0, 2)
            .map(
              (roi) => `
                <div style="background:#FFFFFF;padding:7px 9px;border-radius:8px;border:1px solid #A7F3D0;">
                  <div style="font-size:10.5px;font-weight:800;color:#064E3B;line-height:1.35;">${escapeHtml(roi.label)}</div>
                  <div style="font-size:9.5px;color:#475569;margin-top:2px;line-height:1.35;">${escapeHtml(roi.sub)}</div>
                </div>
              `
            )
            .join("")}
        </div>
      `
      : "";

  const scopeLeadHtml =
    service.scopeOfWork && service.scopeOfWork.trim() !== service.tagline.trim()
      ? `<p style="margin:0 0 8px 0;font-size:11.5px;line-height:1.6;color:#334155;font-weight:500;">${escapeHtml(service.scopeOfWork)}</p>`
      : "";

  const deliverablesSummaryHtml = service.deliverablesSummary
    ? `<p style="margin:0 0 8px 0;font-size:11px;line-height:1.6;color:#334155;font-weight:500;">${escapeHtml(service.deliverablesSummary)}</p>`
    : "";

  const logoBlock = logoDataUrl
    ? `<img src="${logoDataUrl}" alt="شعار خُطى" style="width:42px;height:42px;object-fit:contain;display:block;" />`
    : `<span style="font-family:'Cairo',sans-serif;font-weight:900;font-size:20px;color:${safePrimary};">خُ</span>`;

  return `
    <div id="executive-pdf-sheet" dir="rtl" style="width:${A4_WIDTH_PX}px;min-height:${A4_MIN_HEIGHT_PX}px;background:#FFFFFF;color:#06152B;font-family:'IBM Plex Sans Arabic','Cairo',Tahoma,sans-serif;display:flex;flex-direction:column;box-sizing:border-box;">
      <!-- Top Brand Accent Bar -->
      <div style="height:6px;width:100%;background:linear-gradient(90deg, ${safePrimary} 0%, #06152B 55%, #D97706 100%);flex-shrink:0;"></div>

      <div style="padding:26px 32px 22px 32px;display:flex;flex-direction:column;gap:14px;flex:1;box-sizing:border-box;">
        <!-- 1. Formal Executive Letterhead -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:14px;border-bottom:1.5px solid #E2E8F0;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:52px;height:52px;border-radius:14px;background:#FFFFFF;border:1.5px solid #CBD5E1;display:flex;align-items:center;justify-content:center;padding:4px;box-sizing:border-box;flex-shrink:0;">
              ${logoBlock}
            </div>
            <div>
              <div style="font-family:'Cairo',sans-serif;font-size:16px;font-weight:900;color:#06152B;line-height:1.25;">
                خُطى للتدريب والاستشارات المؤسسية
              </div>
              <div style="font-size:11px;color:#475569;font-weight:600;margin-top:3px;">
                حلول الحوكمة المتقدمة، إدارة المخاطر، وتطوير المراجعة الداخلية • IIA GIAS 2024 • COSO 2013
              </div>
            </div>
          </div>

          <div style="text-align:left;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:8px 12px;flex-shrink:0;">
            <div style="font-size:10.5px;color:#334155;font-weight:700;">
              الرقم المرجعي: <span style="font-weight:900;color:#06152B;direction:ltr;display:inline-block;">${escapeHtml(docRef)}</span>
            </div>
            <div style="font-size:10px;color:#64748B;margin-top:3px;">
              التاريخ: ${escapeHtml(currentDate)}
            </div>
            <div style="display:inline-block;margin-top:5px;padding:2px 8px;border-radius:6px;background:#ECFDF5;border:1px solid #A7F3D0;color:#047857;font-size:9.5px;font-weight:800;">
              عرض فني معتمد
            </div>
          </div>
        </div>

        <!-- 2. Executive Service Hero Card -->
        <div style="padding:14px 16px;border-radius:16px;background:${safeLightBg};border:1.5px solid ${safePrimary}40;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="padding:3px 10px;border-radius:8px;background:${safePrimary};color:#FFFFFF;font-size:11px;font-weight:800;">
                خدمة #${escapeHtml(service.orderNumber)}
              </span>
              <span style="font-size:11.5px;font-weight:800;color:#1E293B;">
                ${escapeHtml(service.pillarTitle)}
              </span>
            </div>
            <span style="padding:3px 9px;border-radius:8px;background:#FFFFFF;border:1px solid #CBD5E1;font-size:10px;font-weight:700;color:#334155;">
              ${escapeHtml(service.trackTitle)}
            </span>
          </div>

          <h1 style="margin:0;font-family:'Cairo',sans-serif;font-size:20px;font-weight:900;color:#06152B;line-height:1.35;">
            ${escapeHtml(service.titleAr)}
          </h1>
          <div style="font-size:11.5px;font-weight:600;color:#475569;margin-top:3px;direction:ltr;text-align:right;">
            ${escapeHtml(service.titleEn)}
          </div>
          <p style="margin:8px 0 0 0;font-size:12px;line-height:1.65;color:#1E293B;font-weight:500;">
            ${escapeHtml(service.tagline)}
          </p>
        </div>

        <!-- 3. 3-Column Engagement Metadata Strip -->
        <div style="display:grid;grid-template-columns:1fr 1fr 1.35fr;gap:10px;">
          <div style="padding:9px 11px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;">
            <div style="font-size:9.5px;font-weight:700;color:#64748B;">فريق التنفيذ المقترح</div>
            <div style="font-size:11px;font-weight:800;color:#06152B;margin-top:3px;line-height:1.45;">
              ${escapeHtml(service.engagementTeam || "مستشار رئيسي CIA & فريق استشاري")}
            </div>
          </div>

          <div style="padding:9px 11px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;">
            <div style="font-size:9.5px;font-weight:700;color:#64748B;">مستوى الحوكمة والرفع</div>
            <div style="font-size:11px;font-weight:800;color:#06152B;margin-top:3px;line-height:1.45;">
              ${escapeHtml(service.governanceLevel || "مجلس الإدارة ولجنة المراجعة")}
            </div>
          </div>

          <div style="padding:9px 11px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;">
            <div style="font-size:9.5px;font-weight:700;color:#64748B;">
              ${service.estimatedDuration ? `المدة التقديرية: ${escapeHtml(service.estimatedDuration)}` : "القطاعات المستهدفة"}
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
              ${sectorTagsHtml || '<span style="font-size:10.5px;font-weight:700;color:#06152B;">كافة المنشآت والقطاعات</span>'}
            </div>
          </div>
        </div>

        <!-- 4. 2-Column Executive Diagnosis & Value Grid -->
        <div style="display:grid;grid-template-columns:1fr 1.1fr;gap:12px;">
          <div style="padding:12px 14px;border-radius:14px;background:#FFF1F2;border:1px solid #FECDD3;">
            <div style="font-family:'Cairo',sans-serif;font-size:12.5px;font-weight:900;color:#9F1239;margin-bottom:6px;">
              التحدي والاحتياج المؤسسي المستهدف
            </div>
            <p style="margin:0;font-size:11.5px;line-height:1.7;color:#334155;font-weight:500;">
              ${escapeHtml(service.problemHook)}
            </p>
          </div>

          <div style="padding:12px 14px;border-radius:14px;background:#ECFDF5;border:1px solid #A7F3D0;">
            <div style="font-family:'Cairo',sans-serif;font-size:12.5px;font-weight:900;color:#065F46;margin-bottom:6px;">
              القيمة المضافة وعائد الاستثمار للمنشأة
            </div>
            <p style="margin:0;font-size:11.5px;line-height:1.65;color:#1E293B;font-weight:500;">
              ${escapeHtml(service.clientValue)}
            </p>
            ${roiHtml}
          </div>
        </div>

        <!-- 5. Scope of Work Section -->
        <div style="padding:13px 15px;border-radius:14px;background:#FFFFFF;border:1.5px solid #E2E8F0;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;margin-bottom:10px;border-bottom:1px solid #F1F5F9;">
            <div style="font-family:'Cairo',sans-serif;font-size:13px;font-weight:900;color:#06152B;">
              نطاق العمل المقترح وبنود التنفيذ المعتمدة
            </div>
            <span style="font-size:10px;font-weight:700;color:#64748B;">
              ${service.servicePoints.length} محاور تنفيذية
            </span>
          </div>
          ${scopeLeadHtml}
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${servicePointsHtml}
          </div>
        </div>

        <!-- 6. Official Deliverables Section -->
        <div style="padding:12px 15px;border-radius:14px;background:#F8FAFC;border:1.5px solid ${safePrimary}30;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <div style="font-family:'Cairo',sans-serif;font-size:13px;font-weight:900;color:#06152B;">
              المخرجات والوثائق الرسمية المسلمة للمنشأة
            </div>
            <span style="font-size:10px;font-weight:800;color:#047857;">
              جاهزة للاعتماد والتطبيق
            </span>
          </div>
          ${deliverablesSummaryHtml}
          <div style="display:flex;flex-wrap:wrap;gap:7px;">
            ${deliverablesTagsHtml}
          </div>
        </div>

        <!-- 7. Formal Executive Footer -->
        <div style="margin-top:auto;padding-top:12px;">
          <div style="padding:10px 14px;border-radius:12px;background:#F8FAFC;border:1px solid #E2E8F0;display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div style="font-size:10px;font-weight:700;color:#334155;">
              تخضع كافة البيانات والوثائق لاتفاقية عدم الإفصاح (NDA) المعتمدة • متوافق مع معايير IIA GIAS 2024 و COSO
            </div>
            <div style="font-size:10px;font-weight:800;color:#047857;white-space:nowrap;">
              واتساب الاستشارات: <span style="direction:ltr;display:inline-block;">00201208550139</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Generates and downloads a formatted A4 PDF Executive Brief for a consulting service.
 */
export async function generateServiceExecutivePdf(
  service: ConsultingServiceDetail,
  palette: ServicePdfPalette
): Promise<string> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const logoDataUrl = await getEmbeddedLogoDataUrl();
  const safeOrder = service.orderNumber.replace(/[^a-zA-Z0-9_-]/g, "");
  const docRef = `KHT-PROP-${safeOrder}-${new Date().getFullYear()}`;
  const currentDate = new Date().toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const host = document.createElement("div");
  host.style.position = "fixed";
  host.style.left = "-10000px";
  host.style.top = "0";
  host.style.width = `${A4_WIDTH_PX}px`;
  host.style.zIndex = "-1";
  host.style.pointerEvents = "none";
  host.style.background = "#FFFFFF";
  host.innerHTML = buildExecutiveBriefMarkup(service, palette, logoDataUrl, docRef, currentDate);

  document.body.appendChild(host);

  try {
    const sheet = host.querySelector("#executive-pdf-sheet") as HTMLElement | null;
    if (!sheet) {
      throw new Error("Executive PDF sheet failed to mount");
    }

    let imgData: string;
    try {
      imgData = await toPng(sheet, {
        quality: 1.0,
        pixelRatio: 2.5,
        backgroundColor: "#FFFFFF",
        cacheBust: true,
      });
    } catch {
      imgData = await toPng(sheet, {
        quality: 1.0,
        pixelRatio: 2.5,
        backgroundColor: "#FFFFFF",
        cacheBust: true,
        skipFonts: true,
      });
    }

    const img = await loadImage(imgData);
    const renderedHeightMm = (img.naturalHeight / img.naturalWidth) * A4_WIDTH_MM;

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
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

    const fileName = `Khutta-Executive-Brief-${safeOrder}-${service.id}.pdf`;
    pdf.save(fileName);
    return fileName;
  } finally {
    host.remove();
  }
}
