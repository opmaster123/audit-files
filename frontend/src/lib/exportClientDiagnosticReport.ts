// frontend/src/lib/exportClientDiagnosticReport.ts
// =========================================================================
// تصدير التقرير التحليلي والتشخيصي الكامل للعميل بصيغتي Excel وPDF
// بتنسيق عربي RTL متكامل وبهوية خُطى البصرية
// =========================================================================

import * as XLSX from "xlsx";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import {
  DIAGNOSTIC_REVIEW_STATUS_META,
  FOLLOW_UP_PRIORITY_META,
  type CrmLead
} from "@/data/khutaAdminCrmStore";
import type { ClientDiagnosticAnalysis } from "@/lib/clientDiagnosticEngine";

function escapeHtml(value: string): string {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function getEmbeddedLogoDataUrl(): Promise<string> {
  try {
    const response = await fetch("/logo-pic-nobg.png", { cache: "force-cache" });
    if (!response.ok) return "";
    const blob = await response.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => resolve("");
      reader.readAsDataURL(blob);
    });
  } catch {
    return "";
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// =========================================================================
// 1. تصدير Excel متعدد الأوراق باتجاه RTL
// =========================================================================
export function exportClientDiagnosticExcel(
  lead: CrmLead,
  analysis: ClientDiagnosticAnalysis
): void {
  const wb = XLSX.utils.book_new();
  wb.Workbook = { Views: [{ RTL: true }] };

  const reviewStatus =
    DIAGNOSTIC_REVIEW_STATUS_META[lead.diagnosticRecord?.reviewStatus || "unreviewed"].label;
  const priorityLabel =
    FOLLOW_UP_PRIORITY_META[lead.diagnosticRecord?.priorityOverride || analysis.priorityLevel]
      .label;

  // الورقة 1: الملخص والبيانات
  const summaryRows = [
    ["البند", "القيمة"],
    ["رقم المرجع", lead.refCode],
    ["اسم المنشأة", lead.orgName],
    ["النشاط / القطاع", lead.sector],
    ["المدينة", lead.city],
    ["عدد الفروع", lead.branchesCount || "غير محدد"],
    ["اسم العميل / المسؤول", lead.contactName],
    ["المسمى الوظيفي", lead.jobTitle],
    ["رقم الجوال", lead.phone],
    ["البريد الإلكتروني", lead.email || "غير محدد"],
    ["الباقة المختارة", lead.selectedPackage || "غير محددة"],
    ["موعد الاستشارة المفضل", lead.preferredAppointment || "غير محدد"],
    ["تاريخ تقديم الطلب", lead.createdAt],
    ["حالة دراسة الطلب", reviewStatus],
    ["أولوية المتابعة التشغيلية", `${priorityLabel} (${analysis.priorityScore}/100)`],
    ["نسبة اكتمال البيانات", `${analysis.dataCompletenessPct}%`],
    ["إجمالي المشكلات", analysis.totalProblemsCount],
    ["المشكلات المختارة", analysis.selectedCount],
    ["المشكلات المكتوبة يدوياً", analysis.manualCount],
    ["النص الأصلي للعميل", lead.problemDescription],
    ["تفاصيل إضافية من العميل", lead.additionalDetails || "-"],
    ["الملخص التنفيذي", analysis.preCallDossier.quickSummary],
    ["تشخيص المستشار الداخلي", lead.diagnosticRecord?.consultantDiagnosis || "لم يُضف بعد"]
  ];
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  wsSummary["!cols"] = [{ wch: 28 }, { wch: 70 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, "الملخص والبيانات");

  // الورقة 2: المشكلات المختارة والمكتوبة
  const problemRows = [
    ["المصدر", "النص / عنوان المشكلة", "التصنيف", "جديدة غير مدرجة؟", "أسئلة استيضاحية"]
  ];
  analysis.selectedProblems.forEach((sp) => {
    problemRows.push(["اختيار من القائمة", sp.title, sp.domainLabel, "لا", "-"]);
  });
  analysis.manualProblems.forEach((mp) => {
    problemRows.push([
      "مكتوبة يدوياً",
      mp.originalClause,
      mp.effectiveDomainLabel,
      mp.isNewUnlisted ? "نعم (تحتاج مراجعة)" : "لا",
      mp.clarificationQuestions.join(" | ")
    ]);
  });
  const wsProblems = XLSX.utils.aoa_to_sheet(problemRows);
  wsProblems["!cols"] = [{ wch: 18 }, { wch: 48 }, { wch: 26 }, { wch: 20 }, { wch: 52 }];
  XLSX.utils.book_append_sheet(wb, wsProblems, "المشكلات");

  // الورقة 3: التحليل والمخاطر
  const riskRows = [["فئة الخطر", "الأولوية", "سبب التصنيف", "المشكلات المرتبطة"]];
  analysis.riskMap.forEach((r) => {
    riskRows.push([r.category, r.priority, r.reason, r.linkedProblems.join(" • ") || "-"]);
  });
  riskRows.push([]);
  riskRows.push(["محور التأثير المحتمل", "الدرجة", "التبرير", ""]);
  analysis.impactMatrix.forEach((im) => {
    riskRows.push([im.dimension, im.level, im.rationale, ""]);
  });
  const wsRisks = XLSX.utils.aoa_to_sheet(riskRows);
  wsRisks["!cols"] = [{ wch: 26 }, { wch: 28 }, { wch: 50 }, { wch: 40 }];
  XLSX.utils.book_append_sheet(wb, wsRisks, "التحليل والمخاطر");

  // الورقة 4: الخدمات المقترحة
  const recRows = [["المشكلة", "الخدمة الاستشارية المقترحة", "المسار", "الهدف", "الأولوية", "قرار الإدارة"]];
  analysis.recommendations.forEach((r) => {
    const decision =
      r.decisionStatus === "accepted"
        ? "مقبولة"
        : r.decisionStatus === "rejected"
        ? "مرفوضة"
        : "قيد المراجعة";
    recRows.push([r.problem, r.serviceTitle, r.serviceTrack, r.goal, r.priority, decision]);
  });
  const wsRecs = XLSX.utils.aoa_to_sheet(recRows);
  wsRecs["!cols"] = [{ wch: 36 }, { wch: 36 }, { wch: 24 }, { wch: 36 }, { wch: 14 }, { wch: 16 }];
  XLSX.utils.book_append_sheet(wb, wsRecs, "الخدمات المقترحة");

  // الورقة 5: ملف الاتصال والمتابعة
  const callRows = [
    ["البند", "التفاصيل"],
    ["أسئلة ما قبل الاتصال", analysis.preCallDossier.discoveryQuestions.join("\n")],
    ["المستندات المطلوب طلبها", analysis.preCallDossier.documentsToRequest.join("\n")],
    ["التصور الأولي لنطاق العمل", analysis.preCallDossier.preliminaryScopeOutline],
    ["نطاق العمل المقترح من الإدارة", lead.diagnosticRecord?.proposedScopeSummary || "-"],
    [],
    ["الملاحظات الداخلية", "الكاتب والتاريخ"]
  ];
  (lead.diagnosticRecord?.internalNotes || []).forEach((n) => {
    callRows.push([n.content, `${n.actorName} — ${n.createdAt}`]);
  });
  callRows.push([]);
  callRows.push(["سجل الاتصالات", "النتيجة والتاريخ"]);
  (lead.diagnosticRecord?.callLogs || []).forEach((c) => {
    callRows.push([c.summary, `${c.outcome} — ${c.date} (${c.actorName})`]);
  });
  callRows.push([]);
  callRows.push(["مهام المتابعة", "المسؤول والاستحقاق والحالة"]);
  (lead.diagnosticRecord?.followUpTasks || []).forEach((t) => {
    callRows.push([t.title, `${t.assignee} — ${t.dueDate} (${t.completed ? "مكتملة" : "قيد التنفيذ"})`]);
  });
  const wsCalls = XLSX.utils.aoa_to_sheet(callRows);
  wsCalls["!cols"] = [{ wch: 62 }, { wch: 40 }];
  XLSX.utils.book_append_sheet(wb, wsCalls, "ملف الاتصال والمتابعة");

  // الورقة 6: العين الكاشفة - رحلة العميل
  const journey = lead.clientJourney;
  const journeyRows: Array<Array<string | number>> = [
    ["القسم", "العنصر / الخدمة", "التفاصيل / التكرار", "الوقت"],
    ["ملخص الرحلة", "إجمالي النقرات والتفاعلات", journey?.totalEventsCount || 0, journey?.startedAt || "-"],
    ["ملخص الرحلة", "مدة التصفح (دقائق)", journey?.durationMinutes || 0, journey?.lastActiveAt || "-"]
  ];
  (lead.requestedServiceLabels || []).forEach((s) => {
    journeyRows.push(["خدمة مطلوبة صراحةً", s, "محددة في الطلب/المكالمة", "-"]);
  });
  (analysis.preCallDossier.silentInterestServices || []).forEach((s) => {
    journeyRows.push(["اهتمام صامت", s, "تصفحها العميل ولم يطلبها صراحةً", "-"]);
  });
  (journey?.viewedServices || []).forEach((s) => {
    journeyRows.push(["خدمة استشارية متصفحة", s.title, `×${s.viewCount} (${s.category || "-"})`, s.lastViewedAt]);
  });
  (journey?.viewedItUnits || []).forEach((u) => {
    journeyRows.push(["وحدة تقنية متصفحة", u.title, `×${u.viewCount} (${u.categoryLabel || "-"})`, u.lastViewedAt]);
  });
  (journey?.viewedProblems || []).forEach((p) => {
    journeyRows.push(["مشكلة مستكشفة", p.title, `×${p.viewCount} (${p.categoryLabel})`, p.lastViewedAt]);
  });
  (journey?.estimatorSnapshots || []).forEach((est) => {
    journeyRows.push([
      "نتيجة حاسبة",
      est.serviceTitle,
      [est.tierLabel, est.companySize, est.branches, est.deliveryMode, est.estimatedRange]
        .filter(Boolean)
        .join(" • "),
      est.recordedAt
    ]);
  });
  (journey?.timeline || []).forEach((ev) => {
    journeyRows.push(["حدث زمني", ev.title, `${ev.type}${ev.detail ? ` — ${ev.detail}` : ""}`, ev.timestamp]);
  });
  const wsJourney = XLSX.utils.aoa_to_sheet(journeyRows);
  wsJourney["!cols"] = [{ wch: 24 }, { wch: 42 }, { wch: 52 }, { wch: 24 }];
  XLSX.utils.book_append_sheet(wb, wsJourney, "العين الكاشفة - رحلة العميل");

  XLSX.writeFile(wb, `تقرير-تشخيص-${lead.refCode}.xlsx`);
}

// =========================================================================
// 2. بناء HTML التقرير الرسمي بعلامة خُطى (للطباعة والتصدير PDF)
// =========================================================================
function buildDiagnosticReportMarkup(
  lead: CrmLead,
  analysis: ClientDiagnosticAnalysis,
  logoDataUrl: string
): string {
  const reviewStatus =
    DIAGNOSTIC_REVIEW_STATUS_META[lead.diagnosticRecord?.reviewStatus || "unreviewed"].label;
  const priorityLabel =
    FOLLOW_UP_PRIORITY_META[lead.diagnosticRecord?.priorityOverride || analysis.priorityLevel]
      .label;

  const selectedHtml = analysis.selectedProblems.length
    ? analysis.selectedProblems
        .map(
          (p) => `<tr><td>${escapeHtml(p.title)}</td><td>${escapeHtml(p.domainLabel)}</td><td>${escapeHtml(p.originalDescription)}</td></tr>`
        )
        .join("")
    : `<tr><td colspan="3" style="text-align:center;color:#64748B;">لم تُسجل مشكلات مختارة منفصلة من القائمة.</td></tr>`;

  const manualHtml = analysis.manualProblems.length
    ? analysis.manualProblems
        .map(
          (m) => `<tr><td>${escapeHtml(m.originalClause)}</td><td>${escapeHtml(m.effectiveDomainLabel)}${m.isNewUnlisted ? " • جديدة غير مدرجة" : ""}</td><td>${escapeHtml(m.clarificationQuestions.join(" — "))}</td></tr>`
        )
        .join("")
    : `<tr><td colspan="3" style="text-align:center;color:#64748B;">لا توجد مشكلات مكتوبة يدوياً في هذا الطلب.</td></tr>`;

  const risksHtml = analysis.riskMap
    .map(
      (r) => `<tr><td>${escapeHtml(r.category)}</td><td style="font-weight:800;color:${
        r.priority === "مرتفع" ? "#B91C1C" : r.priority === "متوسط" ? "#B45309" : "#334155"
      };">${escapeHtml(r.priority)}</td><td>${escapeHtml(r.reason)}</td></tr>`
    )
    .join("");

  const recsHtml = analysis.recommendations
    .map(
      (r) => `<tr><td>${escapeHtml(r.problem)}</td><td>${escapeHtml(r.serviceTitle)}</td><td>${escapeHtml(r.goal)}</td><td>${escapeHtml(r.priority)}</td></tr>`
    )
    .join("");

  const notesHtml = (lead.diagnosticRecord?.internalNotes || []).length
    ? (lead.diagnosticRecord?.internalNotes || [])
        .map(
          (n) => `<li style="margin-bottom:4px;"><strong>${escapeHtml(n.actorName)} (${escapeHtml(n.createdAt)}):</strong> ${escapeHtml(n.content)}</li>`
        )
        .join("")
    : `<li style="color:#64748B;">لا توجد ملاحظات إدارية مسجلة حتى الآن.</li>`;

  const journey = lead.clientJourney;
  const requestedServicesHtml = (lead.requestedServiceLabels || []).length
    ? (lead.requestedServiceLabels || [])
        .map((s) => `<span style="display:inline-block;margin:2px 0 2px 6px;padding:3px 8px;border-radius:6px;background:#ECFDF5;border:1px solid #A7F3D0;font-weight:700;font-size:10.5px;">${escapeHtml(s)}</span>`)
        .join("")
    : `<span style="color:#64748B;">لم تُحدد خدمات صريحة.</span>`;

  const journeyServicesHtml = journey && (journey.viewedServices.length || journey.viewedItUnits.length)
    ? [
        ...journey.viewedServices.map(
          (s) => `<tr><td>خدمة استشارية</td><td>${escapeHtml(s.title)}</td><td style="text-align:center;">×${s.viewCount}</td></tr>`
        ),
        ...journey.viewedItUnits.map(
          (u) => `<tr><td>وحدة تقنية</td><td>${escapeHtml(u.title)}</td><td style="text-align:center;">×${u.viewCount}</td></tr>`
        )
      ].join("")
    : `<tr><td colspan="3" style="text-align:center;color:#64748B;">لا توجد تفاعلات تصفح مسجلة لهذا الطلب.</td></tr>`;

  const estimatorsHtml = journey && journey.estimatorSnapshots.length
    ? journey.estimatorSnapshots
        .map(
          (est) =>
            `<tr><td>${escapeHtml(est.serviceTitle)}</td><td>${escapeHtml([est.tierLabel, est.companySize, est.branches, est.deliveryMode].filter(Boolean).join(" • ") || "-")}</td><td>${escapeHtml(est.estimatedRange || "-")}</td></tr>`
        )
        .join("")
    : `<tr><td colspan="3" style="text-align:center;color:#64748B;">لم يستخدم العميل حاسبات التسعير خلال الجلسة.</td></tr>`;

  const silentHtml = analysis.preCallDossier.silentInterestServices.length
    ? `<div class="box" style="margin-top:8px;background:#FFFBEB;border-color:#FCD34D;"><strong>اهتمامات صامتة (تصفحها العميل ولم يطلبها صراحةً):</strong> ${escapeHtml(analysis.preCallDossier.silentInterestServices.join(" • "))}</div>`
    : "";

  const tasksHtml = (lead.diagnosticRecord?.followUpTasks || []).length
    ? (lead.diagnosticRecord?.followUpTasks || [])
        .map(
          (t) => `<li style="margin-bottom:4px;">${escapeHtml(t.title)} — ${escapeHtml(t.assignee)} (${escapeHtml(t.dueDate)}) [${t.completed ? "مكتملة" : "قيد التنفيذ"}]</li>`
        )
        .join("")
    : `<li style="color:#64748B;">لا توجد مهام متابعة مضافة بعد.</li>`;

  return `
    <div dir="rtl" style="width:794px;background:#FFFFFF;color:#0F172A;font-family:'Cairo','Tajawal',Tahoma,Arial,sans-serif;padding:28px 32px;box-sizing:border-box;line-height:1.55;">
      <style>
        table { width:100%; border-collapse:collapse; margin-top:8px; font-size:11px; }
        th, td { border:1px solid #CBD5E1; padding:6px 8px; text-align:right; vertical-align:top; }
        th { background:#ECFDF5; color:#064E3B; font-weight:800; }
        .sec { margin-top:16px; }
        .sec-title { font-size:13px; font-weight:900; color:#065F46; border-bottom:2px solid #10B981; padding-bottom:4px; margin-bottom:8px; }
        .box { background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:10px 12px; font-size:11.5px; }
      </style>

      <!-- Cover Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#064E3B,#047857);color:#FFFFFF;border-radius:14px;padding:18px 22px;">
        <div>
          <div style="font-size:11px;opacity:0.9;font-weight:700;">تقرير داخلي سري • مركز تحليل وتشخيص العملاء</div>
          <div style="font-size:20px;font-weight:900;margin-top:4px;">${escapeHtml(lead.orgName)}</div>
          <div style="font-size:11.5px;opacity:0.95;margin-top:4px;">مرجع الطلب: ${escapeHtml(lead.refCode)} • تاريخ التقرير: ${escapeHtml(analysis.generatedAt)}</div>
        </div>
        ${
          logoDataUrl
            ? `<img src="${logoDataUrl}" alt="شعار خُطى" style="width:62px;height:62px;object-fit:contain;background:#FFFFFF;border-radius:12px;padding:6px;" />`
            : `<div style="font-size:18px;font-weight:900;background:#FFFFFF;color:#064E3B;padding:10px 14px;border-radius:12px;">خُطى</div>`
        }
      </div>

      <!-- Client Data -->
      <div class="sec">
        <div class="sec-title">1. بيانات العميل الأصلية والملخص التنفيذي</div>
        <table>
          <tr>
            <th>اسم المسؤول</th><td>${escapeHtml(lead.contactName)} (${escapeHtml(lead.jobTitle)})</td>
            <th>الجوال / البريد</th><td>${escapeHtml(lead.phone)} / ${escapeHtml(lead.email || "-")}</td>
          </tr>
          <tr>
            <th>النشاط والمدينة</th><td>${escapeHtml(lead.sector)} — ${escapeHtml(lead.city)}</td>
            <th>حالة الدراسة / الأولوية</th><td>${escapeHtml(reviewStatus)} • ${escapeHtml(priorityLabel)} (${analysis.priorityScore}/100)</td>
          </tr>
          <tr>
            <th>الباقة / الموعد</th><td>${escapeHtml(lead.selectedPackage || "غير محددة")} / ${escapeHtml(lead.preferredAppointment || "غير محدد")}</td>
            <th>اكتمال البيانات</th><td>${analysis.dataCompletenessPct}% (${analysis.totalProblemsCount} مشكلة إجمالاً)</td>
          </tr>
        </table>
        <div class="box" style="margin-top:8px;"><strong>الملخص التنفيذي:</strong> ${escapeHtml(analysis.preCallDossier.quickSummary)}</div>
      </div>

      <!-- Verbatim Text -->
      <div class="sec">
        <div class="sec-title">2. النص الأصلي كما أدخله العميل (دون تعديل)</div>
        <div class="box" style="background:#FFFBEB;border-color:#FCD34D;">
          ${escapeHtml(lead.problemDescription || "-")}
          ${lead.additionalDetails ? `<br/><strong>تفاصيل إضافية:</strong> ${escapeHtml(lead.additionalDetails)}` : ""}
        </div>
      </div>

      <!-- Client Journey & Click Eye -->
      <div class="sec">
        <div class="sec-title">3. العين الكاشفة — الخدمات المطلوبة ورحلة نقرات العميل (${journey?.totalEventsCount || 0} تفاعل)</div>
        <div class="box">
          <strong>كل الخدمات المطلوبة في الطلب / المكالمة (${lead.requestedServiceLabels.length}):</strong>
          <div style="margin-top:5px;">${requestedServicesHtml}</div>
        </div>
        ${silentHtml}
        <table>
          <thead><tr><th>النوع</th><th>الخدمة / الوحدة المتصفحة</th><th>عدد النقرات</th></tr></thead>
          <tbody>${journeyServicesHtml}</tbody>
        </table>
        <table>
          <thead><tr><th>الخدمة في الحاسبة</th><th>المدخلات التي اختارها العميل</th><th>النطاق السعري / التقدير</th></tr></thead>
          <tbody>${estimatorsHtml}</tbody>
        </table>
      </div>

      <!-- Selected Problems -->
      <div class="sec">
        <div class="sec-title">4. المشكلات المختارة (${analysis.selectedCount})</div>
        <table>
          <thead><tr><th>المشكلة</th><th>المجال</th><th>الوصف الأصلي</th></tr></thead>
          <tbody>${selectedHtml}</tbody>
        </table>
      </div>

      <!-- Manual NLP Analysis -->
      <div class="sec">
        <div class="sec-title">5. التحليل الذكي للمشكلات المكتوبة يدوياً (${analysis.manualCount})</div>
        <table>
          <thead><tr><th>المشكلة المستخرجة</th><th>التصنيف المقترح</th><th>أسئلة استيضاحية</th></tr></thead>
          <tbody>${manualHtml}</tbody>
        </table>
      </div>

      <!-- Risk Map -->
      <div class="sec">
        <div class="sec-title">6. خريطة المخاطر الأولية</div>
        <table>
          <thead><tr><th>فئة الخطر</th><th>الأولوية</th><th>سبب التصنيف</th></tr></thead>
          <tbody>${risksHtml}</tbody>
        </table>
      </div>

      <!-- Recommendations -->
      <div class="sec">
        <div class="sec-title">7. الخدمات الاستشارية المقترحة</div>
        <table>
          <thead><tr><th>المشكلة</th><th>الخدمة المقترحة</th><th>الهدف</th><th>الأولوية</th></tr></thead>
          <tbody>${recsHtml}</tbody>
        </table>
      </div>

      <!-- Pre-call Questions -->
      <div class="sec">
        <div class="sec-title">8. ملف ما قبل الاتصال والملاحظات الداخلية</div>
        <div class="box">
          <strong>أبرز الأسئلة المهنية المقترحة:</strong>
          <ul style="margin:6px 0 8px 0;padding-right:18px;">
            ${analysis.preCallDossier.discoveryQuestions.map((q) => `<li style="margin-bottom:3px;">${escapeHtml(q)}</li>`).join("")}
          </ul>
          <strong>تشخيص المستشار الداخلي:</strong> ${escapeHtml(lead.diagnosticRecord?.consultantDiagnosis || "لم يُضف بعد.")}
          <br/><strong>الملاحظات الداخلية:</strong>
          <ul style="margin:4px 0 8px 0;padding-right:18px;">${notesHtml}</ul>
          <strong>خطة المتابعة والمهام:</strong>
          <ul style="margin:4px 0 0 0;padding-right:18px;">${tasksHtml}</ul>
        </div>
      </div>

      <div style="margin-top:16px;padding-top:8px;border-top:1px solid #CBD5E1;font-size:10px;color:#64748B;text-align:center;">
        وثيقة داخلية خاصة بفريق خُطى للاستشارات والتدريب • لا تُشارك مع العميل • الفرضيات الواردة تحتاج للتحقق أثناء الاستشارة.
      </div>
    </div>
  `;
}

export async function exportClientDiagnosticPdf(
  lead: CrmLead,
  analysis: ClientDiagnosticAnalysis
): Promise<void> {
  const logoDataUrl = await getEmbeddedLogoDataUrl();
  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.left = "-99999px";
  wrapper.style.top = "0";
  wrapper.style.zIndex = "-1";
  wrapper.style.background = "#FFFFFF";
  wrapper.innerHTML = buildDiagnosticReportMarkup(lead, analysis, logoDataUrl);
  document.body.appendChild(wrapper);

  try {
    const target = wrapper.firstElementChild as HTMLElement;
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const dataUrl = await toPng(target, {
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: "#FFFFFF"
    });
    const img = await loadImage(dataUrl);
    const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });
    const pageW = 210;
    const pageH = 297;
    const imgH = (img.height * pageW) / img.width;

    let heightLeft = imgH;
    let position = 0;
    pdf.addImage(dataUrl, "PNG", 0, position, pageW, imgH);
    heightLeft -= pageH;

    while (heightLeft > 2) {
      position -= pageH;
      pdf.addPage();
      pdf.addImage(dataUrl, "PNG", 0, position, pageW, imgH);
      heightLeft -= pageH;
    }

    pdf.save(`تقرير-تشخيص-${lead.refCode}.pdf`);
  } finally {
    document.body.removeChild(wrapper);
  }
}

export async function printClientDiagnosticReport(
  lead: CrmLead,
  analysis: ClientDiagnosticAnalysis
): Promise<void> {
  const logoDataUrl = await getEmbeddedLogoDataUrl();
  const win = window.open("", "_blank", "width=920,height=780");
  if (!win) return;
  win.document.open();
  win.document.write(
    `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير تشخيص ${escapeHtml(lead.refCode)}</title><style>@page{size:A4;margin:10mm;}body{margin:0;background:#fff;display:flex;justify-content:center;}</style></head><body>${buildDiagnosticReportMarkup(lead, analysis, logoDataUrl)}</body></html>`
  );
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
  }, 450);
}
