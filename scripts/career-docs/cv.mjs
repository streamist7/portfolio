'use strict';

import { COLORS, FONT_SANS, contactLine, esc, pick } from './design-tokens.mjs';

/**
 * Comprehensive Professional CV (A4 Portrait, Natural Editorial Pagination)
 * Prevents orphaned section headings and stage headers by grouping each heading
 * with its first entry (`keep-head` / `break-inside: avoid`), eliminating forced
 * breaks and uneven whitespace.
 */
export function buildCvHtml(data, lang, edition, sub) {
  const isKo = lang === 'ko';

  const renderRole = (r) => `
    <article class="cv-role">
      <div class="cv-role-head">
        <div><strong class="company">${esc(pick(r.company, lang))}</strong> <span class="sep">|</span> <span class="role-title">${esc(pick(r.role, lang))}</span></div>
        <div class="period">${esc(pick(r.period, lang))}</div>
      </div>
      <p class="scope-line"><strong>${isKo ? '담당 및 의사결정 범위:' : 'Decision Scope:'}</strong> ${esc(pick(r.decisionScope, lang))}</p>
      <ul>${pick(r.highlights, lang).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    </article>`;

  const careerStagesHtml = data.career
    .map((g, stageIdx) => {
      const wspExtra =
        g.id === 'career-wsp'
          ? `<p class="org-context">${esc(pick(g.context, lang).split(' · ')[0])}</p>`
          : '';
      const firstRole = g.roles[0] ? renderRole(g.roles[0]) : '';
      const restRoles = g.roles.slice(1).map(renderRole).join('');

      // Keep section H2 glued to the very first stage + first role
      const leadHeading =
        stageIdx === 0
          ? `<h2>02. ${isKo ? '상세 경력 및 의사결정 범위' : 'Detailed Career History'}</h2>`
          : '';

      return `
      <div class="stage-block">
        <div class="keep-group">
          ${leadHeading}
          <div class="stage-header">
            <span class="stage-tag">${esc(pick(g.stage, lang))}</span>
            <h3>${esc(pick(g.title, lang))}</h3>
            <span class="period">${esc(pick(g.period, lang))}</span>
          </div>
          <p class="stage-link">${esc(pick(g.linkage, lang))}</p>
          ${wspExtra}
          ${firstRole}
        </div>
        ${restRoles}
      </div>`;
    })
    .join('');

  const casesHtml = data.cases
    .map((c, idx) => {
      const leadHeading =
        idx === 0
          ? `<h2>03. ${isKo ? '대표 사업 및 제품 사례' : 'Selected Business & Product Cases'}</h2>`
          : '';
      return `
      <div class="keep-group">
        ${leadHeading}
        <article class="cv-case">
          <div class="cv-case-head">
            <span class="case-code">${c.code} · ${c.category}</span>
            <strong>${esc(pick(c.title, lang))}</strong>
          </div>
          <p><strong>${isKo ? '과제 및 판단:' : 'Challenge & Judgment:'}</strong> ${esc(pick(c.sections.problem, lang))} ${esc(pick(c.sections.judgment, lang))}</p>
          <p><strong>${isKo ? '실행 및 성과:' : 'Execution & Outcome:'}</strong> ${esc(pick(c.sections.outcome, lang))}</p>
        </article>
      </div>`;
    })
    .join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — CV (${lang.toUpperCase()})</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12.5mm 14.5mm 13mm 14.5mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: ${COLORS.ink};
      background: ${COLORS.white};
      font-family: ${FONT_SANS};
      font-size: 10pt;
      line-height: 1.46;
      word-break: keep-all;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    h1, h2, h3, h4, p, ul { margin: 0; }
    h2, h3, h4 { break-after: avoid; page-break-after: avoid; }
    p, li { orphans: 3; widows: 3; }

    .keep-group {
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .cover-band {
      background: ${COLORS.primaryNavy};
      color: ${COLORS.white};
      padding: 14pt 18pt;
      margin-bottom: 11pt;
    }
    .cover-band h1 {
      font-size: 26pt;
      font-weight: 800;
      letter-spacing: -0.025em;
      line-height: 1.15;
      color: ${COLORS.white};
      margin-bottom: 4pt;
    }
    .cover-band .sub {
      font-size: 10.8pt;
      font-weight: 600;
      color: #b9ceff;
      margin-bottom: 6pt;
    }
    .cover-band .meta {
      font-size: 9pt;
      color: #dbe7ff;
    }

    h2 {
      font-size: 13pt;
      font-weight: 800;
      color: ${COLORS.primaryNavy};
      border-bottom: 1.5pt solid ${COLORS.primaryNavy};
      padding-bottom: 3.5pt;
      margin: 13pt 0 7pt;
      letter-spacing: 0.015em;
    }
    .profile-sec h2 { margin-top: 0; }

    p { margin-bottom: 6pt; color: #1e293b; }
    .trajectory {
      font-size: 9.5pt;
      font-weight: 700;
      color: ${COLORS.accentBlue};
      padding: 5.5pt 10pt;
      background: #f4f6fa;
      border-left: 3pt solid ${COLORS.accentBlue};
      margin-top: 3pt;
    }

    .stage-block { margin-bottom: 8.5pt; }
    .stage-header {
      display: flex;
      align-items: baseline;
      gap: 9pt;
      background: #f4f6fa;
      border-left: 3.5pt solid ${COLORS.accentBlue};
      padding: 6pt 10pt;
      margin-bottom: 5pt;
    }
    .stage-tag {
      font-size: 8.8pt;
      font-weight: 700;
      color: ${COLORS.accentBlue};
      white-space: nowrap;
    }
    .stage-header h3 {
      font-size: 11.2pt;
      font-weight: 700;
      color: ${COLORS.primaryNavy};
      flex: 1;
    }
    .stage-link {
      font-size: 9.8pt;
      color: ${COLORS.muted};
      margin: 0 0 6pt;
    }
    .org-context {
      font-size: 9.2pt;
      font-weight: 600;
      color: ${COLORS.primaryNavy};
      margin: -2pt 0 6pt;
    }

    .cv-role {
      border-bottom: 1px solid #e2e8f0;
      padding: 6pt 0 8pt;
      margin-bottom: 6pt;
      break-inside: avoid;
    }
    .cv-role-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
      margin-bottom: 4pt;
    }
    .company { font-size: 11pt; color: ${COLORS.primaryNavy}; }
    .sep { color: ${COLORS.divider}; margin: 0 4pt; }
    .role-title { font-size: 10.2pt; font-weight: 600; color: ${COLORS.accentBlue}; }
    .period {
      font-size: 9pt;
      font-variant-numeric: tabular-nums;
      color: ${COLORS.muted};
      white-space: nowrap;
      flex-shrink: 0;
    }
    .scope-line {
      font-size: 9.8pt;
      color: #1e293b;
      background: #fafbfc;
      border-left: 2pt solid ${COLORS.divider};
      padding: 4pt 8pt;
      margin-bottom: 5pt;
    }
    ul { padding-left: 15pt; margin-top: 2pt; }
    li { font-size: 9.8pt; color: #334155; margin-bottom: 3pt; line-height: 1.46; }

    .cv-case {
      border-bottom: 1px solid #e2e8f0;
      padding: 6pt 0 8pt;
      margin-bottom: 6pt;
    }
    .cv-case-head {
      display: flex;
      align-items: baseline;
      gap: 8pt;
      margin-bottom: 4pt;
      font-size: 10.8pt;
      color: ${COLORS.primaryNavy};
    }
    .case-code {
      font-size: 8.6pt;
      font-weight: 700;
      color: ${COLORS.accentBlue};
      letter-spacing: 0.04em;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10pt 16pt;
    }
    .info-card {
      border-top: 1.2pt solid ${COLORS.divider};
      padding-top: 6pt;
      break-inside: avoid;
    }
    .info-card h4 {
      font-size: 10.6pt;
      font-weight: 700;
      color: ${COLORS.primaryNavy};
      margin-bottom: 3pt;
    }
    .info-card p { font-size: 9.6pt; margin-bottom: 3pt; }
    .sub-role { font-size: 9pt; font-weight: 600; color: ${COLORS.accentBlue}; }
  </style>
</head>
<body>
  <header class="cover-band">
    <h1>${esc(pick(data.meta.name, lang))} ${isKo ? '· Sue-Yeon Yun' : '· 윤수연'}</h1>
    <div class="sub">${esc(
      isKo
        ? '경영 · 전략기획 · 사업개발 · 제품 및 기술 실행'
        : 'Executive Management · Strategy · Business Development · Product & Technology Execution'
    )}</div>
    <div class="meta">${esc(contactLine(lang, edition, sub))}</div>
  </header>

  <section class="profile-sec keep-group">
    <h2>01. ${isKo ? '경영 프로필 및 포지셔닝' : 'Executive Profile & Positioning'}</h2>
    <p><strong>${esc(pick(data.about.statement, lang))}</strong> ${esc(pick(data.about.detail, lang))}</p>
    <p>${esc(pick(data.about.extended, lang))}</p>
    <div class="trajectory">${isKo ? '커리어 확장 경로: ' : 'Career Trajectory: '}${esc(pick(data.meta.trajectory, lang).join(' → '))}</div>
  </section>

  <section>
    ${careerStagesHtml}
  </section>

  <section>
    ${casesHtml}
  </section>

  <section class="keep-group">
    <h2>04. ${isKo ? '전문 역량' : 'Core Expertise'}</h2>
    <div class="grid-2">
      ${data.expertise.skills
        .map((s) => `<div class="info-card"><h4>${esc(pick(s.title, lang))}</h4><p>${esc(pick(s.summary, lang))}</p></div>`)
        .join('')}
    </div>
  </section>

  <section class="keep-group">
    <h2>05. ${isKo ? '학력 · 연구 · 자격' : 'Education, Research & Certifications'}</h2>
    ${data.researchFoundation.education
      .map(
        (e) => `
      <div class="info-card" style="margin-bottom:6pt;">
        <div class="cv-role-head"><strong>${esc(pick(e.institution, lang))}</strong><span class="period">${esc(e.period)}</span></div>
        <p style="font-weight:600;color:${COLORS.primaryNavy};margin-bottom:2pt;">${esc(pick(e.degree, lang))}</p>
        <p>${esc(pick(e.details, lang))}</p>
      </div>`
      )
      .join('')}
    <p style="margin-top:6pt;font-size:9.6pt;"><strong>${isKo ? '자격 및 인증:' : 'Certifications:'}</strong> ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</p>
  </section>

  <section class="keep-group">
    <h2>06. ${isKo ? '전문 대외활동' : 'Professional Activities'}</h2>
    <div class="grid-2">
      ${data.researchFoundation.activities
        .map(
          (a) => `
        <div class="info-card">
          <h4>${esc(pick(a.title, lang))}</h4>
          <p class="sub-role">${esc(pick(a.role, lang))}</p>
          <p>${esc(pick(a.desc, lang))}</p>
        </div>`
        )
        .join('')}
    </div>
  </section>
</body>
</html>`;
}
