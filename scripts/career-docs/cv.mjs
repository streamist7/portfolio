'use strict';

import { COLORS, FONT_SANS, contactLine, esc, pick } from './design-tokens.mjs';

/**
 * Comprehensive Professional CV (A4 Portrait, Natural Editorial Pagination)
 * Clear section role separation without cross-section repetition:
 * 01. Executive Profile
 * 02. Career Architecture (progression overview)
 * 03. Career History & Decision Scope (per-company mandate, outcomes, distinct company context)
 * 04. Selected Business Cases (strategic judgment, execution, outcome)
 * 05. Core Expertise · 06. Education, Research & Certifications · 07. Professional Activities
 */
export function buildCvHtml(data, lang, edition, sub) {
  const isKo = lang === 'ko';

  // Deduplicate KAPSULE repetition on MP Corp & ensure BU Technology covers both Real Estate STO & Electronic Promissory Note STO
  const refinedHighlights = (r) => {
    if (r.company.ko === '엠피코퍼레이션') {
      return isKo
        ? [
            '대표이사의 전략 수립, 사업 우선순위 설정 및 핵심 경영 의사결정 자료 구조화 지원',
            '사업 방향 전환(Pivot)과 연계한 KAPSULE 제품전략, MVP 범위 설정 및 UI/UX·개발 추진 조율',
            '국내외 파트너십 기회 검토 및 신사업 실행을 위한 대내외 이해관계자 협의 지원'
          ]
        : [
            'Supported CEO strategy formulation, business prioritization, and executive decision materials',
            'Aligned KAPSULE product strategy, MVP scoping, UI/UX planning, and delivery coordination with corporate pivot priorities',
            'Evaluated domestic and international partnership opportunities and aligned cross-functional execution stakeholders'
          ];
    }
    if (r.company.ko === '비유테크놀러지') {
      return isKo
        ? [
            '부산 국제 블록체인 센터(BIBC) 복합개발 사업기획, 상업적 타당성 검토, 인허가·대관 협의 및 앵커테넌트 유치 추진',
            '개발단계 부동산 STO 및 전자어음 기반 디지털 금융 사업모델 기획, 플랫폼 프로토타입 개발 관리 및 법률·규제 검토 지원',
            '부산광역시 및 해외(두바이 등) 파트너와의 업무협약(MOU) 추진 및 BWB 2022 산업 행사 기획·운영 참여'
          ]
        : [
            'Led project planning, commercial feasibility review, permitting/public liaison, and anchor tenant outreach for Busan International Blockchain Center (BIBC)',
            'Planned development-stage real estate STO and electronic promissory note digital-finance models; managed platform prototype delivery and supported legal/regulatory review',
            'Advanced MOUs with Busan Metropolitan City and overseas partners (including Dubai), and participated in BWB 2022 industry event operations'
          ];
    }
    return pick(r.highlights, lang);
  };

  // 02. Career Architecture compact table (progression without repeating role bullets)
  const archRows = data.career
    .map(
      (g) => `
      <tr>
        <td class="arch-stage">${esc(pick(g.stage, lang))}</td>
        <td class="arch-period">${esc(pick(g.period, lang))}</td>
        <td><strong>${esc(pick(g.title, lang))}</strong> — ${esc(pick(g.linkage, lang))}</td>
      </tr>`
    )
    .join('');

  // 03. Career History & Decision Scope
  const renderRole = (r) => {
    const wspContext =
      r.company.ko === 'WSP'
        ? `<p class="company-context"><strong>${isKo ? '회사 소개 (개인 성과와 구분):' : 'Company Context (distinct from personal outcomes):'}</strong> ${esc(
            isKo
              ? 'WSP는 ENR 2026 국제 설계기업 · 건축 · 교통 3개 부문 세계 1위 글로벌 엔지니어링·컨설팅 기업입니다.'
              : 'WSP is a global engineering and professional services firm ranked No. 1 by ENR 2026 in International Design Firms, Building, and Transportation.'
          )}</p>`
        : '';
    return `
    <article class="cv-role">
      <div class="cv-role-head">
        <div><strong class="company">${esc(pick(r.company, lang))}</strong> <span class="sep">|</span> <span class="role-title">${esc(pick(r.role, lang))}</span></div>
        <div class="period">${esc(pick(r.period, lang))}</div>
      </div>
      ${wspContext}
      <p class="scope-line"><strong>${isKo ? '의사결정 범위:' : 'Decision Scope:'}</strong> ${esc(pick(r.decisionScope, lang))}</p>
      <ul>${refinedHighlights(r).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    </article>`;
  };

  const careerStagesHtml = data.career
    .map((g, stageIdx) => {
      const firstRole = g.roles[0] ? renderRole(g.roles[0]) : '';
      const restRoles = g.roles.slice(1).map(renderRole).join('');
      const leadHeading =
        stageIdx === 0
          ? `<h2>03. ${isKo ? '상세 경력 및 의사결정 범위' : 'Career History & Decision Scope'}</h2>`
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
          ${firstRole}
        </div>
        ${restRoles}
      </div>`;
    })
    .join('');

  // 04. Selected Business Cases (focused on Strategic Judgment, Execution, Outcome — not repeating Career History)
  const casesHtml = data.cases
    .map((c, idx) => {
      const leadHeading =
        idx === 0
          ? `<h2>04. ${isKo ? '대표 사업 사례 — 전략적 판단 및 실행' : 'Selected Business Cases — Judgment & Execution'}</h2>`
          : '';
      return `
      <div class="keep-group">
        ${leadHeading}
        <article class="cv-case">
          <div class="cv-case-head">
            <span class="case-code">${c.code} · ${c.category}</span>
            <strong>${esc(pick(c.title, lang))}</strong>
          </div>
          <p><strong>${isKo ? '전략적 판단:' : 'Strategic Judgment:'}</strong> ${esc(pick(c.sections.judgment, lang))}</p>
          <p><strong>${isKo ? '실행 및 결과:' : 'Execution & Outcome:'}</strong> ${esc(pick(c.sections.outcome, lang))}</p>
        </article>
      </div>`;
    })
    .join('');

  const pageMargin = isKo ? '10.5mm 13.5mm 11mm 13.5mm' : '12mm 14mm 12.5mm 14mm';
  const bodySize = isKo ? '9.3pt' : '9.6pt';
  const bodyLine = isKo ? '1.38' : '1.42';

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — CV (${lang.toUpperCase()})</title>
  <style>
    @page {
      size: A4 portrait;
      margin: ${pageMargin};
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: ${COLORS.ink};
      background: ${COLORS.white};
      font-family: ${FONT_SANS};
      font-size: ${bodySize};
      line-height: ${bodyLine};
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
      padding: 13pt 17pt;
      margin-bottom: 10pt;
    }
    .cover-band h1 {
      font-size: 25pt;
      font-weight: 800;
      letter-spacing: -0.025em;
      line-height: 1.15;
      color: ${COLORS.white};
      margin-bottom: 3.5pt;
    }
    .cover-band .sub {
      font-size: 10.5pt;
      font-weight: 600;
      color: #b9ceff;
      margin-bottom: 5pt;
    }
    .cover-band .meta {
      font-size: 8.8pt;
      color: #dbe7ff;
    }

    h2 {
      font-size: 12.5pt;
      font-weight: 800;
      color: ${COLORS.primaryNavy};
      border-bottom: 1.5pt solid ${COLORS.primaryNavy};
      padding-bottom: 3pt;
      margin: 12pt 0 6.5pt;
      letter-spacing: 0.015em;
    }
    .profile-sec h2 { margin-top: 0; }

    p { margin-bottom: 5pt; color: #1e293b; }
    .trajectory {
      font-size: 9.2pt;
      font-weight: 700;
      color: ${COLORS.accentBlue};
      padding: 5pt 9pt;
      background: #f4f6fa;
      border-left: 3pt solid ${COLORS.accentBlue};
      margin-top: 2pt;
    }

    table.arch-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9.2pt;
      margin-bottom: 4pt;
    }
    table.arch-table td {
      padding: 4.5pt 7pt;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: top;
      line-height: 1.38;
    }
    table.arch-table td.arch-stage {
      font-weight: 700;
      color: ${COLORS.accentBlue};
      white-space: nowrap;
      width: 24%;
    }
    table.arch-table td.arch-period {
      font-variant-numeric: tabular-nums;
      color: ${COLORS.muted};
      white-space: nowrap;
      width: 17%;
    }

    .stage-block { margin-bottom: 7pt; }
    .stage-header {
      display: flex;
      align-items: baseline;
      gap: 9pt;
      background: #f4f6fa;
      border-left: 3.5pt solid ${COLORS.accentBlue};
      padding: 5pt 9pt;
      margin-bottom: 4.5pt;
    }
    .stage-tag {
      font-size: 8.5pt;
      font-weight: 700;
      color: ${COLORS.accentBlue};
      white-space: nowrap;
    }
    .stage-header h3 {
      font-size: 10.8pt;
      font-weight: 700;
      color: ${COLORS.primaryNavy};
      flex: 1;
    }

    .cv-role {
      border-bottom: 1px solid #e2e8f0;
      padding: 5pt 0 7pt;
      margin-bottom: 5pt;
      break-inside: avoid;
    }
    .cv-role-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
      margin-bottom: 3.5pt;
    }
    .company { font-size: 10.6pt; color: ${COLORS.primaryNavy}; }
    .sep { color: ${COLORS.divider}; margin: 0 4pt; }
    .role-title { font-size: 9.8pt; font-weight: 600; color: ${COLORS.accentBlue}; }
    .period {
      font-size: 8.8pt;
      font-variant-numeric: tabular-nums;
      color: ${COLORS.muted};
      white-space: nowrap;
      flex-shrink: 0;
    }
    .company-context {
      font-size: 8.8pt;
      color: ${COLORS.muted};
      margin: 0 0 4pt;
    }
    .scope-line {
      font-size: 9.4pt;
      color: #1e293b;
      background: #fafbfc;
      border-left: 2pt solid ${COLORS.divider};
      padding: 3.5pt 8pt;
      margin-bottom: 4.5pt;
    }
    ul { padding-left: 14pt; margin-top: 2pt; }
    li { font-size: 9.4pt; color: #334155; margin-bottom: 2.5pt; line-height: 1.42; }

    .cv-case {
      border-bottom: 1px solid #e2e8f0;
      padding: 5pt 0 6.5pt;
      margin-bottom: 5pt;
    }
    .cv-case-head {
      display: flex;
      align-items: baseline;
      gap: 8pt;
      margin-bottom: 3.5pt;
      font-size: 10.4pt;
      color: ${COLORS.primaryNavy};
    }
    .case-code {
      font-size: 8.4pt;
      font-weight: 700;
      color: ${COLORS.accentBlue};
      letter-spacing: 0.04em;
    }
    .cv-case p { font-size: 9.4pt; margin-bottom: 3pt; }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9pt 15pt;
    }
    .info-card {
      border-top: 1.2pt solid ${COLORS.divider};
      padding-top: 5pt;
      break-inside: avoid;
    }
    .info-card h4 {
      font-size: 10.2pt;
      font-weight: 700;
      color: ${COLORS.primaryNavy};
      margin-bottom: 2.5pt;
    }
    .info-card p { font-size: 9.2pt; margin-bottom: 2.5pt; }
    .sub-role { font-size: 8.8pt; font-weight: 600; color: ${COLORS.accentBlue}; }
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
    <div class="trajectory">${isKo ? '역량 확장 방향: ' : 'Capability Progression: '}${isKo ? '산업 전문 기반 → 기업 전략 → 투자 및 개발 → 신사업 개발 → 경영 운영 → 제품 및 기술' : 'Industry Foundation → Corporate Strategy → Investment & Development → New Business Development → Executive Management → Product & Technology'}</div>
  </section>

  <section class="keep-group">
    <h2>02. ${isKo ? '커리어 아키텍처' : 'Career Architecture'}</h2>
    <table class="arch-table">
      <tbody>${archRows}</tbody>
    </table>
  </section>

  <section>
    ${careerStagesHtml}
  </section>

  <section>
    ${casesHtml}
  </section>

  <section class="keep-group">
    <h2>05. ${isKo ? '전문 역량' : 'Core Expertise'}</h2>
    <div class="grid-2">
      ${data.expertise.skills
        .map((s) => `<div class="info-card"><h4>${esc(pick(s.title, lang))}</h4><p>${esc(pick(s.summary, lang))}</p></div>`)
        .join('')}
    </div>
  </section>

  <section class="keep-group">
    <h2>06. ${isKo ? '학력 · 연구 · 자격' : 'Education, Research & Certifications'}</h2>
    ${data.researchFoundation.education
      .map(
        (e) => `
      <div class="info-card" style="margin-bottom:5pt;">
        <div class="cv-role-head"><strong>${esc(pick(e.institution, lang))}</strong><span class="period">${esc(e.period)}</span></div>
        <p style="font-weight:600;color:${COLORS.primaryNavy};margin-bottom:2pt;">${esc(pick(e.degree, lang).replace(/Ph\.D\.[^,;]*(?:ABD|no degree)[^,;]*/i, 'Ph.D. Candidate (ABD)'))}</p>
        <p>${esc(pick(e.details, lang))}</p>
      </div>`
      )
      .join('')}
    <p style="margin-top:5pt;font-size:9.3pt;"><strong>${isKo ? '자격:' : 'Certifications:'}</strong> ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</p>
  </section>

  <section class="keep-group">
    <h2>07. ${isKo ? '전문 대외활동' : 'Professional Activities'}</h2>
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
