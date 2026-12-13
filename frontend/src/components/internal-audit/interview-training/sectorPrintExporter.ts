// frontend/src/components/internal-audit/interview-training/sectorPrintExporter.ts
import {
  FRAUD_SUSPICION_VS_PROOF_GUIDE,
  GroupedSectorAchievementsAxis,
  InterviewQAItem,
  SECTION_6_OPERATIONAL_CYCLES,
  SECTOR_APPLICABLE_CYCLE_IDS,
  SECTOR_QUESTION_THEMES,
  SectorAuditGuide,
  SectorFamousRiskItem,
  SectorPlaybookQuestion,
  getFollowUpModelAnswer,
  getSectorApplicationForQA,
  getSectorDepartmentsProfile,
  resolveEffectiveFamousRisks,
  resolveEffectiveManualExtended,
  resolveEffectivePlaybook,
  resolveGroupedSectorAchievements,
} from "@/data/interviewTraining";

function escapeHtml(text: string): string {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderList(items: string[]): string {
  if (!items || items.length === 0) return "<p class='muted'>—</p>";
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function printHtmlDocument(fileTitle: string, sectionBadge: string, sectorTitle: string, bodyHtml: string) {
  if (typeof document === "undefined") return;

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(fileTitle)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Tahoma, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 0;
      direction: rtl;
      text-align: right;
      line-height: 1.6;
      font-size: 12px;
    }
    .header-box {
      background: #064e3b;
      color: #ffffff;
      padding: 16px 20px;
      border-radius: 12px;
      margin-bottom: 16px;
    }
    .header-badge {
      display: inline-block;
      background: rgba(255, 255, 255, 0.16);
      color: #d1fae5;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      margin-bottom: 6px;
    }
    .header-title {
      font-size: 18px;
      font-weight: 800;
      margin: 0 0 4px 0;
    }
    .header-sub {
      font-size: 11px;
      color: #ecfdf5;
      margin: 0;
    }
    .section {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 12px 14px;
      margin-bottom: 12px;
      break-inside: avoid;
    }
    .section-title {
      font-size: 14px;
      font-weight: 800;
      color: #065f46;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 6px;
      margin: 0 0 10px 0;
    }
    .card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 10px 12px;
      margin-bottom: 8px;
      break-inside: avoid;
    }
    .card-title {
      font-size: 12.5px;
      font-weight: 800;
      color: #0f172a;
      margin: 0 0 6px 0;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 8px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 6px;
      font-size: 11px;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 6px 8px;
      vertical-align: top;
      text-align: right;
    }
    th {
      background: #ecfdf5;
      color: #064e3b;
      font-weight: 800;
    }
    ul {
      margin: 4px 0 0 0;
      padding-right: 18px;
    }
    li { margin-bottom: 3px; }
    p { margin: 4px 0; }
    .muted { color: #64748b; }
    .fraud-title { color: #9f1239; font-weight: 800; font-size: 13px; margin-bottom: 6px; }
  </style>
</head>
<body>
  <div class="header-box">
    <div class="header-badge">${escapeHtml(sectionBadge)}</div>
    <h1 class="header-title">${escapeHtml(fileTitle)}</h1>
    <p class="header-sub">${escapeHtml(sectorTitle)} • نسخة جاهزة للطباعة أو الحفظ بصيغة PDF • ${new Date().toISOString().slice(0, 10)}</p>
  </div>
  ${bodyHtml}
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
  document.title = fileTitle;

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

  setTimeout(() => {
    try {
      win.focus();
      win.print();
    } finally {
      setTimeout(cleanup, 60000);
    }
  }, 150);
}

/** 1. طباعة / حفظ PDF لدليل تشغيل القطاع */
function buildOperatingGuideBodyHtml(
  activeSector: SectorAuditGuide,
  subSectorId?: string | null
): string {
  const manualExt = resolveEffectiveManualExtended(activeSector.id, subSectorId);
  const departmentsProfile = getSectorDepartmentsProfile(activeSector.id);
  const allowedCycleIds = SECTOR_APPLICABLE_CYCLE_IDS[activeSector.id] || [];
  const sectorCycles = SECTION_6_OPERATIONAL_CYCLES.filter((c) =>
    allowedCycleIds.includes(c.id)
  );

  return `
    <div class="section">
      <h2 class="section-title">1. كيف يعمل القطاع ونموذج العمل والإطار التنظيمي</h2>
      <p><strong>نبذة عن نموذج العمل:</strong> ${escapeHtml(activeSector.businessModelSummary)}</p>
      <p><strong>آلية التشغيل اليومية:</strong> ${escapeHtml(activeSector.operatingManual.howSectorOperates)}</p>
      <p><strong>الإطار التنظيمي للقطاع:</strong> ${escapeHtml(activeSector.operatingManual.regulatoryContextNote)}</p>
      ${
        activeSector.operatingManual.coreSystemsAndTools?.length
          ? `<p><strong>الأنظمة والأدوات الأساسية:</strong> ${escapeHtml(
              activeSector.operatingManual.coreSystemsAndTools.join(" • ")
            )}</p>`
          : ""
      }
    </div>

    <div class="section">
      <h2 class="section-title">2. خريطة دورة تشغيل القطاع وسلسلة القيمة</h2>
      <table>
        <thead>
          <tr>
            <th>المرحلة</th>
            <th>المدخلات</th>
            <th>المخرجات</th>
          </tr>
        </thead>
        <tbody>
          ${manualExt.cycleMapStages
            .map(
              (st, idx) => `
              <tr>
                <td><strong>${idx + 1}. ${escapeHtml(st.stage)}</strong></td>
                <td>${escapeHtml(st.inputs)}</td>
                <td>${escapeHtml(st.outputs)}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
      <div class="grid-2" style="margin-top: 10px;">
        ${activeSector.operatingManual.valueChainStages
          .map(
            (v, idx) => `
            <div class="card">
              <div class="card-title">${idx + 1}. ${escapeHtml(v.stage)}</div>
              <p>${escapeHtml(v.description)}</p>
              <p class="muted"><strong>المخرج:</strong> ${escapeHtml(v.keyOutputs)}</p>
            </div>`
          )
          .join("")}
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">3. الإدارات الرئيسية وترابطها ونقاط الفحص</h2>
      ${departmentsProfile.departments
        .map(
          (dept, idx) => `
          <div class="card">
            <div class="card-title">${idx + 1}. ${escapeHtml(dept.name)} (${escapeHtml(dept.roleTag)})</div>
            <p>${escapeHtml(dept.howItOperates)}</p>
            <p><strong>نقطة فحص المراجع عند التقاطع:</strong> ${escapeHtml(dept.auditHandoverCheckpoint)}</p>
          </div>`
        )
        .join("")}
    </div>

    ${
      sectorCycles.length > 0
        ? `<div class="section">
            <h2 class="section-title">4. الدورات التشغيلية المرتبطة بالقطاع (${sectorCycles.length})</h2>
            ${sectorCycles
              .map(
                (cy) => `
                <div class="card">
                  <div class="card-title">${escapeHtml(cy.title)}</div>
                  <p class="muted">${escapeHtml(cy.subtitle)}</p>
                  ${
                    cy.endToEndSteps?.length
                      ? `<table>
                          <thead>
                            <tr>
                              <th>الخطوة</th>
                              <th>المسؤول</th>
                              <th>الخطر الرئيسي</th>
                              <th>الضابط الرقابي</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${cy.endToEndSteps
                              .map(
                                (s) => `
                                <tr>
                                  <td>${escapeHtml(s.step)}</td>
                                  <td>${escapeHtml(s.owner)}</td>
                                  <td>${escapeHtml(s.keyRisk)}</td>
                                  <td>${escapeHtml(s.keyControl)}</td>
                                </tr>`
                              )
                              .join("")}
                          </tbody>
                        </table>`
                      : ""
                  }
                </div>`
              )
              .join("")}
          </div>`
        : ""
    }
  `;
}

export function printSectorOperatingGuide(
  activeSector: SectorAuditGuide,
  subSectorId?: string | null
): void {
  const bodyHtml = buildOperatingGuideBodyHtml(activeSector, subSectorId);

  printHtmlDocument(
    `دليل تشغيل ${activeSector.title}`,
    "1. كيف يعمل القطاع",
    activeSector.title,
    bodyHtml
  );
}

/** 2. طباعة / حفظ PDF لمخاطر وضوابط القطاع */
function renderFamousRisksPrintGroup(title: string, items: SectorFamousRiskItem[]): string {
  if (!items || items.length === 0) return "";
  return `
    <div style="margin-bottom: 10px;">
      <div class="card-title" style="color: #065f46; margin-bottom: 6px;">${escapeHtml(title)} (${items.length})</div>
      ${items
        .map(
          (r, idx) => `
          <div class="card">
            <div class="card-title">${idx + 1}. ${escapeHtml(r.title)} — [الأهمية: ${escapeHtml(r.severity)}]</div>
            <p>${escapeHtml(r.description)}</p>
            <p><strong>مؤشر الإنذار المبكر:</strong> ${escapeHtml(r.redFlag)}</p>
            <p><strong>الضابط الرقابي الحاكم:</strong> ${escapeHtml(r.keyControl)}</p>
            <p><strong>اختبار المراجعة الميداني:</strong> ${escapeHtml(r.auditTest)}</p>
          </div>`
        )
        .join("")}
    </div>
  `;
}

function buildRisksAndControlsBodyHtml(
  activeSector: SectorAuditGuide,
  subSectorId?: string | null
): string {
  const playbook = resolveEffectivePlaybook(activeSector.id, subSectorId);
  const famousRisks = resolveEffectiveFamousRisks(activeSector.id, subSectorId);

  return `
    <div class="section">
      <h2 class="section-title">1. أشهر مخاطر القطاع (استراتيجية، تشغيلية، مالية)</h2>
      <div class="grid-3">
        <div class="card">
          <div class="card-title">المخاطر الاستراتيجية والتنظيمية</div>
          ${renderList(activeSector.keyRisks.strategic)}
        </div>
        <div class="card">
          <div class="card-title">المخاطر التشغيلية</div>
          ${renderList(activeSector.keyRisks.operational)}
        </div>
        <div class="card">
          <div class="card-title">المخاطر المالية</div>
          ${renderList(activeSector.keyRisks.financial)}
        </div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">2. القائمة التفصيلية لأشهر مخاطر القطاع حسب التصنيف (${
        famousRisks.strategic.length +
        famousRisks.operational.length +
        famousRisks.financial.length
      } خطراً)</h2>
      ${renderFamousRisksPrintGroup("أولاً: أشهر المخاطر الاستراتيجية والتنظيمية", famousRisks.strategic)}
      ${renderFamousRisksPrintGroup("ثانياً: أشهر المخاطر التشغيلية", famousRisks.operational)}
      ${renderFamousRisksPrintGroup("ثالثاً: أشهر المخاطر المالية", famousRisks.financial)}
    </div>

    <div class="section">
      <h2 class="section-title">3. كيفية التحكم فيها — الضوابط الرقابية الأساسية</h2>
      ${renderList(activeSector.keyControls)}
    </div>

    <div class="section">
      <h2 class="section-title">4. اختبارات المراجعة للتحقق من الضوابط</h2>
      ${activeSector.auditTestsToPerform
        .map(
          (t, i) => `
          <div class="card">
            <div class="card-title">${i + 1}. ${escapeHtml(t.testName)}</div>
            <p><strong>الخطر المرتبط:</strong> ${escapeHtml(t.linkedRisk)}</p>
            <p><strong>الهدف:</strong> ${escapeHtml(t.objective)}</p>
            <p><strong>الدليل المطلوب:</strong> ${escapeHtml(t.evidence)}</p>
          </div>`
        )
        .join("")}
    </div>

    ${
      playbook.riskRegisterSample.length > 0
        ? `<div class="section">
            <h2 class="section-title">5. سجل المخاطر التطبيقي والضوابط</h2>
            <table>
              <thead>
                <tr>
                  <th>الخطر</th>
                  <th>الفئة</th>
                  <th>الخطر الكامن</th>
                  <th>الضابط الرقابي</th>
                  <th>الخطر المتبقي</th>
                </tr>
              </thead>
              <tbody>
                ${playbook.riskRegisterSample
                  .map(
                    (row) => `
                    <tr>
                      <td><strong>${escapeHtml(row.risk)}</strong></td>
                      <td>${escapeHtml(row.category)}</td>
                      <td>${escapeHtml(row.inherentScore)}</td>
                      <td>${escapeHtml(row.keyControl)}</td>
                      <td>${escapeHtml(row.residualScore)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`
        : ""
    }

    ${
      activeSector.realisticFindings.length > 0
        ? `<div class="section">
            <h2 class="section-title">6. نماذج ملاحظات مراجعة واقعية (5Cs)</h2>
            ${activeSector.realisticFindings
              .map(
                (f, idx) => `
                <div class="card">
                  <div class="card-title">${idx + 1}. ${escapeHtml(f.title)} (الأهمية: ${escapeHtml(f.severity)})</div>
                  <p><strong>الحالة:</strong> ${escapeHtml(f.condition)}</p>
                  <p><strong>المعيار:</strong> ${escapeHtml(f.criteria)}</p>
                  <p><strong>السبب الجذري:</strong> ${escapeHtml(f.rootCause)}</p>
                  <p><strong>الأثر:</strong> ${escapeHtml(f.impact)}</p>
                  <p><strong>التوصية والتحكم:</strong> ${escapeHtml(f.recommendation)}</p>
                </div>`
              )
              .join("")}
          </div>`
        : ""
    }
  `;
}

export function printSectorRisksAndControls(
  activeSector: SectorAuditGuide,
  subSectorId?: string | null
): void {
  const bodyHtml = buildRisksAndControlsBodyHtml(activeSector, subSectorId);

  printHtmlDocument(
    `مخاطر وضوابط ${activeSector.title}`,
    "3. المخاطر والضوابط",
    activeSector.title,
    bodyHtml
  );
}

/** 3. طباعة / حفظ PDF لحالات الاحتيال في القطاع */
function buildFraudCasesBodyHtml(activeSector: SectorAuditGuide): string {
  return `
    <div class="section">
      <h2 class="section-title">1. أشهر حالات ومؤشرات الاحتيال في القطاع (${activeSector.fraudRisksMatrix.length})</h2>
      ${activeSector.fraudRisksMatrix
        .map(
          (fr, idx) => `
          <div class="card">
            <div class="fraud-title">${idx + 1}. ${escapeHtml(fr.risk)}</div>
            <p><strong>كيف يكتشفه المراجع:</strong> ${escapeHtml(fr.howToDetect)}</p>
            <div>
              <strong>الأدلة التي يطلبها:</strong>
              ${renderList(fr.evidenceRequired)}
            </div>
            <p style="margin-top: 6px;"><strong>الاختبار الميداني المنفَّذ:</strong> ${escapeHtml(fr.auditTest)}</p>
          </div>`
        )
        .join("")}
    </div>

    ${
      activeSector.commonMistakesToDetect.length > 0
        ? `<div class="section">
            <h2 class="section-title">2. ثغرات وأخطاء شائعة تكشف التلاعب</h2>
            ${renderList(activeSector.commonMistakesToDetect)}
          </div>`
        : ""
    }

    <div class="section">
      <h2 class="section-title">3. ${escapeHtml(FRAUD_SUSPICION_VS_PROOF_GUIDE.title)}</h2>
      <div class="grid-2">
        <div class="card">
          <div class="card-title">الاشتباه (Red Flag)</div>
          <p>${escapeHtml(FRAUD_SUSPICION_VS_PROOF_GUIDE.suspicionDefinition)}</p>
        </div>
        <div class="card">
          <div class="card-title">الإثبات (Substantiated Proof)</div>
          <p>${escapeHtml(FRAUD_SUSPICION_VS_PROOF_GUIDE.proofDefinition)}</p>
        </div>
      </div>
      <div class="card" style="margin-top: 8px;">
        <div class="card-title">حدود دور المراجع الداخلي</div>
        ${renderList(FRAUD_SUSPICION_VS_PROOF_GUIDE.auditorBoundary)}
      </div>
    </div>
  `;
}

export function printSectorFraudCases(activeSector: SectorAuditGuide): void {
  const bodyHtml = buildFraudCasesBodyHtml(activeSector);

  printHtmlDocument(
    `حالات الاحتيال — ${activeSector.title}`,
    "4. حالات الاحتيال",
    activeSector.title,
    bodyHtml
  );
}

/** 4. طباعة / حفظ PDF لأسئلة محور المقابلة المتخصصة في القطاع */
function buildThemeQuestionsBodyHtml(
  themeLabel: string,
  questions: SectorPlaybookQuestion[]
): string {
  return `
    <div class="section">
      <h2 class="section-title">بنك الأسئلة والإجابات النموذجية — ${escapeHtml(themeLabel)} (${questions.length} سؤالاً)</h2>
      ${questions
        .map((q, idx) => {
          const themeMeta = SECTOR_QUESTION_THEMES.find((t) => t.id === q.theme);
          return `
          <div class="card">
            <div class="card-title">${idx + 1}. ${escapeHtml(q.question)}</div>
            ${
              themeMeta
                ? `<p class="muted" style="font-size: 11px; margin-bottom: 6px;"><strong>المحور:</strong> ${escapeHtml(themeMeta.label)}</p>`
                : ""
            }
            <p><strong>الإجابة النموذجية (وفق المعايير المهنية):</strong> ${escapeHtml(q.modelAnswer)}</p>
            <p style="margin-top: 6px;"><strong>زاوية التميز أمام لجنة المقابلة:</strong> ${escapeHtml(q.auditorEdgeTip)}</p>
          </div>`;
        })
        .join("")}
    </div>
  `;
}

export function printSectorThemeQuestions(
  activeSector: SectorAuditGuide,
  themeLabel: string,
  questions: SectorPlaybookQuestion[]
): void {
  const bodyHtml = buildThemeQuestionsBodyHtml(themeLabel, questions);

  printHtmlDocument(
    `أسئلة المقابلات — ${themeLabel} — ${activeSector.title}`,
    `2. أسئلة المقابلات • ${themeLabel}`,
    activeSector.title,
    bodyHtml
  );
}

/** 5. طباعة / حفظ PDF لمحاور الأسئلة الأساسية والمالية والسلوكية المكيّفة للقطاع */
export function printInterviewSectionQA(
  activeSector: SectorAuditGuide,
  sectionTitle: string,
  items: InterviewQAItem[]
): void {
  const bodyHtml = `
    <div class="section">
      <h2 class="section-title">${escapeHtml(sectionTitle)} — تطبيق ${escapeHtml(activeSector.title)} (${items.length} سؤالاً)</h2>
      ${items
        .map((item, idx) => {
          const sectorApp = getSectorApplicationForQA(item, activeSector);
          const followUpAnswer = getFollowUpModelAnswer(item.id);
          return `
          <div class="card">
            <div class="card-title">${idx + 1}. [${escapeHtml(item.topicTitle)}] ${escapeHtml(item.question)}</div>
            <p><strong>أولاً — التأصيل والمفهوم المهني:</strong> ${escapeHtml(item.threeDimensions.whatIKnow)}</p>
            <p><strong>ثانياً — التطبيق العملي ومنهجية الفحص:</strong> ${escapeHtml(item.threeDimensions.howIApplyIt)}</p>
            <p><strong>ثالثاً — القيمة المضافة للمؤسسة:</strong> ${escapeHtml(item.threeDimensions.valueAdded)}</p>
            <p><strong>التطبيق العملي في ${escapeHtml(activeSector.title)}:</strong> ${escapeHtml(sectorApp.practicalExample)}</p>
            <p><strong>الاختبار الميداني:</strong> ${escapeHtml(sectorApp.auditTest)}</p>
            <p><strong>سؤال المتابعة المتوقع:</strong> ${escapeHtml(item.followUpQuestion)}</p>
            <p><strong>الإجابة النموذجية لسؤال المتابعة:</strong> ${escapeHtml(followUpAnswer)}</p>
          </div>`;
        })
        .join("")}
    </div>
  `;

  printHtmlDocument(
    `${sectionTitle} — ${activeSector.title}`,
    `2. أسئلة المقابلات • ${sectionTitle}`,
    activeSector.title,
    bodyHtml
  );
}

/** 6. طباعة / حفظ PDF للإنجازات المهنية الموثّقة في القطاع */
function buildAchievementsBodyHtml(groupedAxes: GroupedSectorAchievementsAxis[]): string {
  return groupedAxes
    .map(
      (group) => `
      <div class="section">
        <h2 class="section-title">المحور ${group.axis.number}: ${escapeHtml(group.axis.title)} (${group.achievements.length} إنجازات)</h2>
        <p class="muted" style="margin-bottom: 10px;">${escapeHtml(group.axis.subtitle)}</p>
        ${group.achievements
          .map(
            (ach) => `
          <div class="card">
            <div class="card-title">إنجاز #${ach.number}: ${escapeHtml(ach.title)}</div>
            ${
              ach.detailedExplanation
                ? `<p><strong>الشرح التفصيلي وسياق الحالة:</strong> ${escapeHtml(ach.detailedExplanation)}</p>`
                : ""
            }
            <p><strong>1. التحدي أو المشكلة:</strong> ${escapeHtml(ach.challenge)}</p>
            <p><strong>2. الإجراء والمنهجية المبتكرة:</strong> ${escapeHtml(ach.actionTaken)}</p>
            <p><strong>3. الدور الشخصي والقيادي:</strong> ${escapeHtml(ach.personalRole)}</p>
            <p><strong>4. النتيجة الملموسة المحققة:</strong> ${escapeHtml(ach.achievedResult)}</p>
            <p><strong>5. القيمة المضافة للمؤسسة:</strong> ${escapeHtml(ach.organizationalValue)}</p>
            ${
              ach.auditEvidenceAndTools?.length
                ? `<div style="margin-top: 6px;"><strong>الأدلة والأدوات العملية الداعمة:</strong>${renderList(ach.auditEvidenceAndTools)}</div>`
                : ""
            }
            ${
              ach.expectedInterviewerProbes?.length
                ? `<div style="margin-top: 6px;"><strong>أسئلة المتابعة المتوقعة من لجنة المقابلة:</strong>${renderList(ach.expectedInterviewerProbes)}</div>`
                : ""
            }
          </div>`
          )
          .join("")}
      </div>`
    )
    .join("");
}

export function printSectorAchievements(
  activeSector: SectorAuditGuide,
  groupedAxes: GroupedSectorAchievementsAxis[],
  scopeLabel?: string
): void {
  const totalCount = groupedAxes.reduce((acc, g) => acc + g.achievements.length, 0);
  const titleSuffix = scopeLabel ? ` — ${scopeLabel}` : "";
  const bodyHtml = buildAchievementsBodyHtml(groupedAxes);

  printHtmlDocument(
    `الإنجازات المهنية${titleSuffix} — ${activeSector.title} (${totalCount})`,
    `5. الإنجازات المهنية • ${activeSector.title}`,
    activeSector.title,
    bodyHtml
  );
}

export interface FullSectorPackOptions {
  includeOps: boolean;
  includeRisks: boolean;
  includeFraud: boolean;
  includeQuestions: boolean;
  includeAchievements: boolean;
}

/** 7. طباعة / حفظ PDF حقيبة القطاع الكاملة في ملف واحد */
export function printFullSectorPack(
  activeSector: SectorAuditGuide,
  subSectorId: string | null | undefined,
  options: FullSectorPackOptions
): void {
  const parts: string[] = [];

  if (options.includeOps) {
    parts.push(
      `<div style="margin-bottom: 12px;">
        <h2 style="font-size: 16px; color: #064e3b; border-bottom: 2px solid #065f46; padding-bottom: 6px; margin: 0 0 10px 0;">القسم الأول: كيف يعمل القطاع والدورات والإدارات</h2>
        ${buildOperatingGuideBodyHtml(activeSector, subSectorId)}
      </div>`
    );
  }

  if (options.includeRisks) {
    parts.push(
      `<div style="${parts.length > 0 ? "page-break-before: always; " : ""}margin-bottom: 12px;">
        <h2 style="font-size: 16px; color: #064e3b; border-bottom: 2px solid #065f46; padding-bottom: 6px; margin: 0 0 10px 0;">القسم الثاني: أشهر المخاطر والضوابط واختبارات المراجعة</h2>
        ${buildRisksAndControlsBodyHtml(activeSector, subSectorId)}
      </div>`
    );
  }

  if (options.includeFraud) {
    parts.push(
      `<div style="${parts.length > 0 ? "page-break-before: always; " : ""}margin-bottom: 12px;">
        <h2 style="font-size: 16px; color: #9f1239; border-bottom: 2px solid #9f1239; padding-bottom: 6px; margin: 0 0 10px 0;">القسم الثالث: حالات الاحتيال وكشف التلاعب</h2>
        ${buildFraudCasesBodyHtml(activeSector)}
      </div>`
    );
  }

  if (options.includeQuestions) {
    const playbook = resolveEffectivePlaybook(activeSector.id, subSectorId);
    parts.push(
      `<div style="${parts.length > 0 ? "page-break-before: always; " : ""}margin-bottom: 12px;">
        <h2 style="font-size: 16px; color: #064e3b; border-bottom: 2px solid #065f46; padding-bottom: 6px; margin: 0 0 10px 0;">القسم الرابع: بنك الأسئلة التخصصية (${playbook.questions.length} سؤالاً)</h2>
        ${buildThemeQuestionsBodyHtml("جميع المحاور الثمانية", playbook.questions)}
      </div>`
    );
  }

  if (options.includeAchievements) {
    const groupedAxes = resolveGroupedSectorAchievements(activeSector.id, subSectorId);
    parts.push(
      `<div style="${parts.length > 0 ? "page-break-before: always; " : ""}margin-bottom: 12px;">
        <h2 style="font-size: 16px; color: #064e3b; border-bottom: 2px solid #065f46; padding-bottom: 6px; margin: 0 0 10px 0;">القسم الخامس: الإنجازات المهنية الموثّقة (10 حالات عبر 5 محاور)</h2>
        ${buildAchievementsBodyHtml(groupedAxes)}
      </div>`
    );
  }

  if (parts.length === 0) return;

  printHtmlDocument(
    `حقيبة التأهيل الشاملة — ${activeSector.title}`,
    "الحقيبة التدريبية الكاملة للمقابلة الوظيفية",
    activeSector.title,
    parts.join("")
  );
}
