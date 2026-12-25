'use strict';

import { COLORS, FONT_SANS, contactLine, esc, pick } from './design-tokens.mjs';

/**
 * 1-Page Executive Resume (A4 Portrait)
 * Uses language-specific spacing tokens so KR leverages page height with generous
 * typography while EN remains crisp and balanced on a single page.
 */
export function buildResumeHtml(data, lang, edition, sub) {
  const isKo = lang === 'ko';
  const allRoles = data.career.flatMap((g) => g.roles);
  const primaryRoles = allRoles.slice(0, 7); // MP Corp -> WSP
  const foundationRoles = allRoles.slice(7); // Geunjeong, Haenglim, Hanyang CM/CIC Lab

  // Curated concise executive highlights for key priority companies (MP, BU, WSP)
  const curatedBullets = {
    엠피코퍼레이션: {
      ko: [
        'CEO Staff로서 대표이사 경영전략·사업 우선순위 수립 및 핵심 의사결정 지원',
        '사업 피벗과 연계한 KAPSULE 제품전략 수립, MVP 범위 설정 및 UI/UX·개발 추진 조율'
      ],
      en: [
        'Supported CEO strategy formulation, business prioritization, and executive decision-making as CEO Staff',
        'Aligned KAPSULE product strategy, MVP scoping, UI/UX planning, and delivery coordination with corporate pivot'
      ]
    },
    비유테크놀러지: {
      ko: [
        '부산 국제 블록체인 센터(BIBC) 복합개발 사업기획·상업적 타당성 검토·인허가 협의 및 앵커테넌트 유치 추진',
        '개발단계 부동산 STO 및 전자어음 기반 디지털 금융 사업모델 기획, 프로토타입 개발 관리 및 법률 검토 지원'
      ],
      en: [
        'Led project planning, commercial feasibility, permitting liaison, and anchor outreach for Busan International Blockchain Center (BIBC)',
        'Planned development-stage real estate STO and electronic promissory note digital-finance models; managed prototype delivery and legal review'
      ]
    },
    WSP: {
      ko: [
        '한국 지사 전략기획·경영성과 분석 및 글로벌 본사·아시아 본부 이해관계자 협업',
        '인스파이어 테마파크·스타필드 수원·현대 GBC 등 주요 사업 수주 전략 지원 및 프로젝트 실적 데이터 체계화'
      ],
      en: [
        'Led Korea branch strategic planning, performance analysis, and global/APAC stakeholder coordination',
        'Supported pursuit strategy for major projects (Inspire, Starfield Suwon, Hyundai GBC) and structured project record archives'
      ]
    }
  };

  // Concise 1-line highlights for remaining roles on EN to ensure clean 1-page fit
  const compactEnBullet = {
    모드파티:
      'Reporting to CEO, led multi-brand operating governance (MODPARTY · MODLounge), business prioritization, KPI/OKR cadence, and operational workflows.',
    팬메이트:
      'Established CEO-direct strategic planning function—installing annual plans, departmental OKRs, proposal standards, and Go/Hold/Drop venture gates.',
    파주메디컬클러스터:
      'Supported SPC/PFV urban development planning, feasibility/cash-flow reviews, permitting liaison, and legal/lender coordination.',
    스타로드자산운용:
      'Led urban mixed-use development PM (Itaewon 123 & 127) across planning, zoning/permits, and design/construction contracts; supported valuation and lender talks.'
  };

  const compactEarlyEn = {
    종합건축사사무소근정: 'Executed CM/PM planning, schedules, and partner coordination on commercial/hospitality projects.',
    행림종합건축사사무소: 'Prepared technical CM proposals, execution plans, and RFP technical reviews.',
    '한양대학교 CM/CIC 연구실': 'Managed CM, Open BIM, and 3D printing R&D programs and urban consulting deliverables.'
  };

  const primaryHtml = primaryRoles
    .map((r) => {
      const companyKey = r.company.ko;
      const bullets = curatedBullets[companyKey]
        ? curatedBullets[companyKey][lang]
        : !isKo && compactEnBullet[companyKey]
          ? [compactEnBullet[companyKey]]
          : pick(r.highlights, lang).slice(0, 1);

      const wspNote =
        companyKey === 'WSP'
          ? `<div class="org-note">${esc(
              isKo
                ? '회사 참고: ENR 2026 국제 설계기업 · 건축 · 교통 3개 부문 세계 1위'
                : 'Company Context: ENR 2026 No. 1 in International Design Firms, Building, and Transportation'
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
          ${bullets.map((h) => `<li>${esc(h)}</li>`).join('')}
        </ul>
      </article>`;
    })
    .join('');

  const foundationHtml = foundationRoles
    .map((r) => {
      const desc =
        !isKo && compactEarlyEn[r.company.ko]
          ? compactEarlyEn[r.company.ko]
          : pick(r.highlights, lang)[0];
      return `
      <div class="early-row">
        <div class="early-main">
          <strong>${esc(pick(r.company, lang))}</strong> · <span class="title">${esc(pick(r.role, lang))}</span>
          <span class="early-desc">— ${esc(desc)}</span>
        </div>
        <div class="period">${esc(pick(r.period, lang))}</div>
      </div>`;
    })
    .join('');

  const eduRows = isKo
    ? [
        { inst: '한양대학교 대학원', deg: '첨단건축도시환경공학과 석박사통합 박사 수료 (학위 미취득)', period: '2013.03–2016.02' },
        { inst: '휴넷 비즈니스 스쿨', deg: 'MBA 전략 심화과정 수료', period: '2017–2018' },
        { inst: '세명대학교', deg: '건축공학 · 광고홍보학 복수전공 학사', period: '2004.03–2012.02' }
      ]
    : [
        { inst: 'Hanyang Univ. Graduate School', deg: 'Ph.D. Coursework Completed (ABD, no degree), Architectural & Urban Eng.', period: '2013.03–2016.02' },
        { inst: 'Hunet Business School', deg: 'MBA Strategy Concentration (Certificate)', period: '2017–2018' },
        { inst: 'Semyung University', deg: 'B.S. Architectural Engineering & B.A. Advertising & PR (Double Major)', period: '2004.03–2012.02' }
      ];

  const eduHtml = eduRows
    .map(
      (e) => `
      <div class="edu-row">
        <div><strong>${esc(e.inst)}</strong> — ${esc(e.deg)}</div>
        <div class="period">${esc(e.period)}</div>
      </div>`
    )
    .join('');

  // Language-tuned spacing: KR uses fuller typography to balance page height; EN stays crisp on 1 page
  const sp = isKo
    ? {
        pageMargin: '11.5mm 13.5mm 11mm 13.5mm',
        bodyFont: '10pt',
        bodyLine: '1.46',
        h1: '23pt',
        headerPb: '7pt',
        headerMb: '9pt',
        secMb: '9.5pt',
        h2: '11.4pt',
        h2Mb: '6pt',
        roleMb: '6.5pt',
        company: '10.6pt',
        title: '9.8pt',
        li: '9.6pt',
        liLine: '1.44',
        liMb: '2pt',
        earlyRowMb: '4.5pt',
        earlyFont: '9.4pt',
        eduFont: '9.3pt',
        eduMb: '4pt',
        skillFont: '9.6pt'
      }
    : {
        pageMargin: '9mm 12mm 9mm 12mm',
        bodyFont: '9.2pt',
        bodyLine: '1.36',
        h1: '21.5pt',
        headerPb: '5pt',
        headerMb: '6.5pt',
        secMb: '6.5pt',
        h2: '10.5pt',
        h2Mb: '4.5pt',
        roleMb: '4.5pt',
        company: '10pt',
        title: '9.3pt',
        li: '8.9pt',
        liLine: '1.35',
        liMb: '1.5pt',
        earlyRowMb: '2.8pt',
        earlyFont: '8.7pt',
        eduFont: '8.7pt',
        eduMb: '2.8pt',
        skillFont: '8.9pt'
      };

  const summaryText = isKo
    ? `<strong>${esc(pick(data.about.statement, lang))}</strong> 건축·건설 현장의 실행 기반 위에 기업 전략, 부동산 개발·금융, 신사업 기획, 경영 운영(COO)과 제품·기술 구현 역량을 축적해 사업 기획과 실행 사이의 공백을 연결합니다.`
    : `<strong>${esc(pick(data.about.statement, lang))}</strong> Combines industry delivery roots with corporate strategy, real estate development/finance, COO operations, and hands-on product execution to close the gap between strategy and delivery.`;

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Resume (${lang.toUpperCase()})</title>
  <style>
    @page { size: A4 portrait; margin: ${sp.pageMargin}; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: ${COLORS.ink};
      background: ${COLORS.white};
      font-family: ${FONT_SANS};
      font-size: ${sp.bodyFont};
      line-height: ${sp.bodyLine};
      word-break: keep-all;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    h1, h2, p, ul { margin: 0; }
    .header {
      border-bottom: 2px solid ${COLORS.primaryNavy};
      padding-bottom: ${sp.headerPb};
      margin-bottom: ${sp.headerMb};
    }
    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
    }
    h1 {
      font-size: ${sp.h1};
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
      margin-top: 3pt;
    }
    .contact {
      font-size: 8.6pt;
      color: ${COLORS.muted};
      margin-top: 3pt;
    }
    section { margin-bottom: ${sp.secMb}; }
    h2 {
      font-size: ${sp.h2};
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${COLORS.primaryNavy};
      border-bottom: 1px solid ${COLORS.divider};
      padding-bottom: 2.5pt;
      margin-bottom: ${sp.h2Mb};
      break-after: avoid;
    }
    .summary {
      font-size: ${sp.bodyFont};
      color: #1e293b;
      line-height: ${sp.bodyLine};
    }
    .role {
      margin-bottom: ${sp.roleMb};
      break-inside: avoid;
    }
    .role-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8pt;
    }
    .company {
      font-size: ${sp.company};
      font-weight: 700;
      color: ${COLORS.primaryNavy};
    }
    .sep { color: ${COLORS.divider}; margin: 0 4pt; }
    .title {
      font-size: ${sp.title};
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
      font-size: 8.2pt;
      color: ${COLORS.muted};
      margin-top: 1pt;
    }
    ul {
      padding-left: 13pt;
      margin-top: 2pt;
    }
    li {
      font-size: ${sp.li};
      color: #334155;
      line-height: ${sp.liLine};
      margin-bottom: ${sp.liMb};
    }
    li:last-child { margin-bottom: 0; }
    .early-block {
      margin-top: 6pt;
      padding-top: 5.5pt;
      border-top: 1px dashed ${COLORS.divider};
    }
    .early-label {
      font-size: 8.5pt;
      font-weight: 700;
      color: ${COLORS.muted};
      letter-spacing: 0.04em;
      text-transform: uppercase;
      margin-bottom: 3.5pt;
    }
    .early-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
      margin-bottom: ${sp.earlyRowMb};
      font-size: ${sp.earlyFont};
    }
    .early-desc { color: #334155; margin-left: 3pt; }
    .bottom-grid {
      display: grid;
      grid-template-columns: 0.88fr 1.12fr;
      gap: 16pt;
      margin-top: 2pt;
    }
    .skills-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4pt 10pt;
      font-size: ${sp.skillFont};
      font-weight: 600;
      color: ${COLORS.primaryNavy};
    }
    .edu-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8pt;
      font-size: ${sp.eduFont};
      margin-bottom: ${sp.eduMb};
      color: #1e293b;
    }
    .cert-line {
      font-size: ${sp.eduFont};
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
    <p class="summary">${summaryText}</p>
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
