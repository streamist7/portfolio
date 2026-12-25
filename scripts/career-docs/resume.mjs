'use strict';

import { COLORS, FONT_SANS, contactLine, esc, pick } from './design-tokens.mjs';

/**
 * 1-Page Executive Resume (A4 Portrait)
 * Separates recent executive/strategy/development roles (full detail) from
 * earlier foundation roles (compact structured ledger) so all 10 organizations
 * remain cleanly visible on 1 page with generous typography and breathing room.
 */
export function buildResumeHtml(data, lang, edition, sub) {
  const isKo = lang === 'ko';
  const allRoles = data.career.flatMap((g) => g.roles);
  const primaryRoles = allRoles.slice(0, 7); // MP Corp -> WSP
  const foundationRoles = allRoles.slice(7); // Geunjeong, Haenglim, Hanyang CM/CIC Lab

  const primaryHtml = primaryRoles
    .map((r) => {
      const wspNote =
        r.company.ko === 'WSP'
          ? `<div class="org-note">${esc(
              isKo
                ? 'ENR 2026 국제 설계기업 · 건축 · 교통 3개 부문 각각 세계 1위'
                : 'ENR 2026: Ranked No. 1 in each of International Design Firms, Building, and Transportation'
            )}</div>`
          : '';
      return `
      <article class="role">
        <div class="role-head">
          <div class="role-left">
            <span class="company">${esc(pick(r.company, lang))}</span>
            <span class="sep">|</span>
            <span class="title">${esc(pick(r.role, lang))}</span>
          </div>
          <div class="period">${esc(pick(r.period, lang))}</div>
        </div>
        ${wspNote}
        <ul>
          ${pick(r.highlights, lang)
            .slice(0, 1)
            .map((h) => `<li>${esc(h)}</li>`)
            .join('')}
        </ul>
      </article>`;
    })
    .join('');

  const foundationHtml = foundationRoles
    .map(
      (r) => `
      <div class="early-row">
        <div class="early-main">
          <strong>${esc(pick(r.company, lang))}</strong> · <span class="title">${esc(pick(r.role, lang))}</span>
          <span class="early-desc">— ${esc(pick(r.highlights, lang)[0])}</span>
        </div>
        <div class="period">${esc(pick(r.period, lang))}</div>
      </div>`
    )
    .join('');

  const eduHtml = data.researchFoundation.education
    .map(
      (e) => `
      <div class="edu-row">
        <div><strong>${esc(pick(e.institution, lang))}</strong> — ${esc(pick(e.degree, lang))}</div>
        <div class="period">${esc(e.period)}</div>
      </div>`
    )
    .join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Resume (${lang.toUpperCase()})</title>
  <style>
    @page { size: A4 portrait; margin: 9.5mm 12.5mm 9.5mm 12.5mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: ${COLORS.ink};
      background: ${COLORS.white};
      font-family: ${FONT_SANS};
      font-size: 9.5pt;
      line-height: 1.38;
      word-break: keep-all;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    h1, h2, p, ul { margin: 0; }
    .header {
      border-bottom: 2px solid ${COLORS.primaryNavy};
      padding-bottom: 5.5pt;
      margin-bottom: 7pt;
    }
    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
    }
    h1 {
      font-size: 22pt;
      font-weight: 800;
      color: ${COLORS.primaryNavy};
      letter-spacing: -0.025em;
      line-height: 1.12;
    }
    .en-sub {
      font-size: 12pt;
      font-weight: 500;
      color: ${COLORS.muted};
      margin-left: 6pt;
    }
    .tagline {
      font-size: 10pt;
      font-weight: 700;
      color: ${COLORS.accentBlue};
      margin-top: 2.5pt;
    }
    .contact {
      font-size: 8.5pt;
      color: ${COLORS.muted};
      margin-top: 2.5pt;
    }
    section { margin-bottom: 7pt; }
    h2 {
      font-size: 11pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${COLORS.primaryNavy};
      border-bottom: 1px solid ${COLORS.divider};
      padding-bottom: 2pt;
      margin-bottom: 5pt;
      break-after: avoid;
    }
    .summary {
      font-size: 9.5pt;
      color: #1e293b;
      line-height: 1.4;
    }
    .role {
      margin-bottom: 4.5pt;
      break-inside: avoid;
    }
    .role-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8pt;
    }
    .company {
      font-size: 10.2pt;
      font-weight: 700;
      color: ${COLORS.primaryNavy};
    }
    .sep { color: ${COLORS.divider}; margin: 0 4pt; }
    .title {
      font-size: 9.6pt;
      font-weight: 600;
      color: ${COLORS.accentBlue};
    }
    .period {
      font-size: 8.5pt;
      font-variant-numeric: tabular-nums;
      color: ${COLORS.muted};
      white-space: nowrap;
      flex-shrink: 0;
    }
    .org-note {
      font-size: 8.4pt;
      color: ${COLORS.muted};
      margin-top: 1pt;
    }
    ul {
      padding-left: 13pt;
      margin-top: 2pt;
    }
    li {
      font-size: 9.3pt;
      color: #334155;
      line-height: 1.38;
    }
    .early-block {
      margin-top: 6pt;
      padding-top: 5pt;
      border-top: 1px dashed ${COLORS.divider};
    }
    .early-label {
      font-size: 8.5pt;
      font-weight: 700;
      color: ${COLORS.muted};
      letter-spacing: 0.04em;
      text-transform: uppercase;
      margin-bottom: 3pt;
    }
    .early-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
      margin-bottom: 3pt;
      font-size: 9pt;
    }
    .early-desc { color: #334155; margin-left: 3pt; }
    .bottom-grid {
      display: grid;
      grid-template-columns: 0.92fr 1.08fr;
      gap: 16pt;
      margin-top: 2pt;
    }
    .skills-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3.5pt 10pt;
      font-size: 9.2pt;
      font-weight: 600;
      color: ${COLORS.primaryNavy};
    }
    .edu-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8pt;
      font-size: 9pt;
      margin-bottom: 3pt;
      color: #1e293b;
    }
    .cert-line {
      font-size: 8.8pt;
      color: #334155;
      margin-top: 4pt;
    }
  </style>
</head>
<body>
  <header class="header">
    <div class="header-top">
      <h1>${esc(pick(data.meta.name, lang))}${isKo ? '<span class="en-sub">Sue-Yeon Yun</span>' : ''}</h1>
    </div>
    <div class="tagline">${esc(
      isKo
        ? '경영 · 전략기획 · 사업개발 · 제품 및 기술 실행'
        : 'Executive Management · Strategy · Business Development · Product & Technology Execution'
    )}</div>
    <div class="contact">${esc(contactLine(lang, edition, sub))}</div>
  </header>

  <section>
    <h2>${isKo ? '핵심 요약' : 'Executive Summary'}</h2>
    <p class="summary"><strong>${esc(pick(data.about.statement, lang))}</strong> ${esc(pick(data.about.detail, lang))}</p>
  </section>

  <section>
    <h2>${isKo ? '주요 경력' : 'Professional Experience'}</h2>
    ${primaryHtml}
    <div class="early-block">
      <div class="early-label">${isKo ? '초기 경력 — 프로젝트 실행 및 연구개발' : 'Early Career — Project Delivery & Research'}</div>
      ${foundationHtml}
    </div>
  </section>

  <div class="bottom-grid">
    <section style="margin-bottom:0;">
      <h2>${isKo ? '핵심 역량' : 'Core Competencies'}</h2>
      <div class="skills-list">
        ${data.expertise.skills.map((s) => `<div>· ${esc(pick(s.title, lang))}</div>`).join('')}
      </div>
    </section>

    <section style="margin-bottom:0;">
      <h2>${isKo ? '학력 · 자격' : 'Education & Certifications'}</h2>
      ${eduHtml}
      <p class="cert-line"><strong>${isKo ? '자격:' : 'Certifications:'}</strong> ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</p>
    </section>
  </div>
</body>
</html>`;
}
