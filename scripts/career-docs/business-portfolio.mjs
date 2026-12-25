'use strict';

import {
  svgBibcStructure,
  svgCooOperatingModel,
  svgKapsulePivot,
  svgPajuSpcPfv,
  svgStoFlow,
  svgWspStrategy
} from './business-diagrams.mjs';
import {
  PORTFOLIO_SHARED_CSS,
  contactLine,
  esc,
  pick,
  t
} from './design-tokens.mjs';

/**
 * Business & Strategy Portfolio (16:9 Landscape, 11 Editorial Pages)
 * Unified design system with Product & Technology Portfolio:
 * - Primary Navy (#142850), Deep Navy (#0C1B36), Charcoal (#161B24), Accent Blue (#2451D8), Ivory (#F6F4EE)
 * - 12–13.5pt readable body, 25pt titles, 38pt cover, top-down visual flow
 * - Every case follows Context -> Challenge -> Judgment -> Execution -> Outcome with bespoke diagrams
 */
export function buildBusinessPortfolioHtml(data, assets, lang, edition, sub) {
  const isKo = lang === 'ko';
  const atlas = isKo ? assets.atlasKoSvg : assets.atlasEnSvg;
  const totalPages = 11;
  const getCase = (id) => data.cases.find((c) => c.id === id);
  const cv = (id, key) => esc(pick(getCase(id).sections[key], lang));

  const footer = (num) => `<div class="footer">
    <span>${esc(pick(data.meta.name, lang))} · Business &amp; Strategy Portfolio</span>
    <span class="mono">${String(num).padStart(2, '0')} / ${totalPages}</span>
  </div>`;

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Business &amp; Strategy Portfolio (${lang.toUpperCase()})</title>
  <style>
    ${PORTFOLIO_SHARED_CSS}
    .cover-title {
      font-size: 38pt;
      font-weight: 800;
      line-height: 1.16;
      letter-spacing: -0.03em;
      color: #ffffff;
      max-width: 245mm;
      margin: 14pt 0 14pt;
    }
    .cover-desc {
      font-size: 14pt;
      line-height: 1.56;
      color: #dbe7ff;
      max-width: 225mm;
      margin-bottom: 20pt;
    }
    .role-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 8pt;
    }
    .role-item {
      font-size: 10.5pt;
      font-weight: 600;
      color: #e2ecff;
      border: 1px solid #3c5c99;
      padding: 5pt 11pt;
      border-radius: 2px;
      background: rgba(255,255,255,0.04);
    }
    .case-judgment {
      font-size: 14.5pt;
      font-weight: 700;
      line-height: 1.4;
      margin-bottom: 14pt;
      border-left: 3.5pt solid #2451d8;
      padding-left: 12pt;
    }
    .s-ivory .case-judgment { color: #142850; }
    .s-dark .case-judgment, .s-navy .case-judgment { color: #ffffff; border-left-color: #4c76f6; }
    .meta-note { font-size: 9.8pt; line-height: 1.4; margin-top: 3pt; }
    .s-ivory .meta-note { color: #526071; }
    .s-dark .meta-note, .s-navy .meta-note { color: #94a3b8; }
    .case-col-body { font-size: 11pt; line-height: 1.44; }
    .s-ivory .case-col-body { color: #1e293b; }
    .s-dark .case-col-body, .s-navy .case-col-body { color: #dce4f2; }
    .career-card { padding: 7.5pt 10pt; }
    .career-card .kicker { font-size: 7.8pt; margin-bottom: 2.5pt; line-height: 1.25; }
    .career-card h3 { font-size: 11.8pt; line-height: 1.24; color: #ffffff; margin-bottom: 2.5pt; }
    .career-card .career-linkage { font-size: 9.4pt; font-weight: 600; color: #8fb0ff; margin-bottom: 4pt; line-height: 1.3; }
    .career-card ul.clean li { font-size: 9pt; line-height: 1.32; margin-bottom: 2.5pt; }
    .atlas-box svg { max-height: 124mm; width: 100%; height: auto; }
  </style>
</head>
<body>

<!-- PAGE 01 — COVER (DEEP NAVY) -->
<section class="slide s-navy" style="justify-content:space-between;">
  <div class="cover-geo-1"></div>
  <div class="cover-geo-2"></div>

  <div class="topbar" style="z-index:2;">
    <span><span class="topbar-rule"></span>BUSINESS &amp; STRATEGY PORTFOLIO · 2026</span>
    <span>01 / ${totalPages}</span>
  </div>

  <div style="z-index:2;">
    <div class="mono" style="font-size:11pt;font-weight:700;letter-spacing:0.12em;color:#8fb0ff;">
      EXECUTIVE MANAGEMENT · STRATEGY · BUSINESS DEVELOPMENT · PRODUCT EXECUTION
    </div>
    <h1 class="cover-title">${esc(pick(data.about.statement, lang))}</h1>
    <p class="cover-desc">${esc(pick(data.about.detail, lang))}</p>
    <div class="role-strip">
      ${pick(data.meta.targetRoles, lang).map((r) => `<span class="role-item">${esc(r)}</span>`).join('')}
    </div>
  </div>

  <div style="z-index:2;border-top:1px solid #2a4375;padding-top:12pt;display:flex;justify-content:space-between;align-items:flex-end;">
    <div>
      <div style="font-size:16pt;font-weight:800;color:#ffffff;">${esc(pick(data.meta.name, lang))} <span style="font-weight:500;color:#9bb8ff;margin-left:6pt;">${isKo ? 'Sue-Yeon Yun' : '윤수연'}</span></div>
      <div class="mono" style="font-size:10pt;color:#8fb0ff;margin-top:3pt;">${esc(contactLine(lang, edition, sub))}</div>
    </div>
    <div class="mono" style="font-size:9.5pt;color:#94a3b8;">BUSINESS &amp; STRATEGY MONOGRAPH</div>
  </div>
</section>

<!-- PAGE 02 — EXECUTIVE PROFILE & CAREER ATLAS (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>02 · EXECUTIVE PROFILE &amp; CAREER ATLAS</span>
    <span>POSITIONING</span>
  </div>
  <h2 class="slide-title">${t(lang, '산업의 전문 기반에서 경영 운영과 제품·기술 실행까지의 확장', 'Expanding from Industry Foundation to Executive &amp; Product Leadership')}</h2>
  <p class="slide-sub">${esc(pick(data.about.extended, lang))}</p>

  <div class="g-asym-l flex-1">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14pt;">
      ${data.expertise.pillars
        .map(
          (p, i) => `
        <div class="rule-block">
          <div class="kicker">0${i + 1} · PILLAR</div>
          <h3 style="font-size:14.5pt;color:#142850;margin-bottom:5pt;">${esc(pick(p.title, lang))}</h3>
          <p class="body-text">${esc(pick(p.desc, lang))}</p>
        </div>`
        )
        .join('')}
    </div>
    <div class="atlas-box" style="background:#ffffff;border:1px solid #cbd5e1;padding:6pt;border-radius:3px;">
      ${atlas}
    </div>
  </div>
  ${footer(2)}
</section>

<!-- PAGE 03 — CAREER ARCHITECTURE & DECISION SCOPE (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>03 · CAREER ARCHITECTURE · 6 STAGES / 10 ORGANIZATIONS</span>
    <span>PROGRESSION &amp; SCOPE</span>
  </div>
  <h2 class="slide-title">${t(lang, '역할의 확장 경로와 단계별 의사결정 범위', 'Career Progression &amp; Decision Scope Architecture')}</h2>
  <p class="slide-sub" style="margin-bottom:10pt;">${t(lang, '개별 직무의 나열이 아니라, 프로젝트 실행·전략기획·투자검토·신사업·경영운영·제품실행으로 이어지는 의사결정 범위의 확장을 구조화합니다.', 'Maps how decision scope expanded across six cumulative stages—from field delivery and research to corporate strategy, investment structuring, new ventures, and executive operations.')}</p>

  <div class="g-3 flex-1" style="gap:8pt;">
    ${data.career
      .map(
        (g) => `
      <div class="card-dark accent-top career-card">
        <div class="kicker">${esc(pick(g.stage, lang))} · ${esc(pick(g.period, lang))}</div>
        <h3>${esc(pick(g.title, lang))}</h3>
        <p class="career-linkage">${esc(pick(g.linkage, lang))}</p>
        <ul class="clean" style="margin-top:0;">
          ${g.roles
            .map(
              (r) =>
                `<li><strong>${esc(pick(r.company, lang))}</strong> (${esc(pick(r.period, lang))}) — ${esc(pick(r.role, lang))}</li>`
            )
            .join('')}
        </ul>
      </div>`
      )
      .join('')}
  </div>
  ${footer(3)}
</section>

<!-- PAGE 04 — CASE 01: BIBC MIXED-USE DEVELOPMENT (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>04 · CASE 01 — REAL ESTATE DEVELOPMENT &amp; CLUSTER STRUCTURING</span>
    <span>BIBC · BUSAN</span>
  </div>
  <h2 class="slide-title">${esc(pick(getCase('case-bibc').title, lang))}</h2>
  <div class="case-judgment" style="margin-bottom:10pt;">${cv('case-bibc', 'judgment')}</div>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap">${svgBibcStructure(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:9pt;">
      <div class="rule-block">
        <div class="kicker">${t(lang, '사업 배경 및 과제', 'CONTEXT &amp; CHALLENGE')}</div>
        <p class="case-col-body">${cv('case-bibc', 'problem')}</p>
      </div>
      <div class="rule-block">
        <div class="kicker">${t(lang, '역할 및 실행', 'ROLE &amp; EXECUTION')}</div>
        <p class="case-col-body">${cv('case-bibc', 'execution')}</p>
      </div>
      <p class="meta-note"><strong>${t(lang, '성과 경계:', 'Scope Boundary:')}</strong> ${cv('case-bibc', 'limitations')}</p>
    </div>
  </div>

  <div class="outcome-strip">
    <span class="label">${t(lang, 'OUTCOME · 성과', 'OUTCOME')}</span>
    <p>${cv('case-bibc', 'outcome')}</p>
  </div>
  ${footer(4)}
</section>

<!-- PAGE 05 — CASE 02: DIGITAL FINANCE & REAL ESTATE STO (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>05 · CASE 02 — DIGITAL FINANCE &amp; REAL ESTATE STO</span>
    <span>BU TECHNOLOGY</span>
  </div>
  <h2 class="slide-title">${esc(pick(getCase('case-sto').title, lang))}</h2>
  <div class="case-judgment" style="margin-bottom:10pt;">${cv('case-sto', 'judgment')}</div>

  <div class="svg-wrap" style="margin-bottom:10pt;">
    ${svgStoFlow(lang, true)}
  </div>

  <div class="g-3 flex-1">
    <div class="card-dark" style="padding:10pt 12pt;">
      <div class="kicker">${t(lang, '시장 과제', 'BUSINESS CHALLENGE')}</div>
      <p class="case-col-body">${cv('case-sto', 'problem')}</p>
    </div>
    <div class="card-dark" style="padding:10pt 12pt;">
      <div class="kicker">${t(lang, '담당 역할 및 실행', 'ROLE &amp; EXECUTION')}</div>
      <p class="case-col-body">${cv('case-sto', 'execution')}</p>
    </div>
    <div class="card-navy" style="padding:10pt 12pt;">
      <div class="kicker">${t(lang, '결과 및 검증 단계', 'OUTCOME &amp; STAGE')}</div>
      <p class="case-col-body">${cv('case-sto', 'outcome')}</p>
      <p class="meta-note" style="color:#9bb8ff;margin-top:5pt;">${cv('case-sto', 'limitations')}</p>
    </div>
  </div>
  ${footer(5)}
</section>

<!-- PAGE 06 — CASE 03: WSP CORPORATE STRATEGY & GLOBAL COORDINATION (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>06 · CASE 03 — CORPORATE STRATEGY &amp; GLOBAL COORDINATION</span>
    <span>WSP KOREA</span>
  </div>
  <h2 class="slide-title">${esc(pick(getCase('case-wsp').title, lang))}</h2>
  <div class="case-judgment">${cv('case-wsp', 'judgment')}</div>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:10pt;">
      <div class="rule-block">
        <div class="kicker">${t(lang, '배경 및 과제', 'CONTEXT &amp; CHALLENGE')}</div>
        <p class="case-col-body">${cv('case-wsp', 'problem')}</p>
      </div>
      <div class="rule-block">
        <div class="kicker">${t(lang, '실행 및 기여', 'EXECUTION &amp; CONTRIBUTION')}</div>
        <p class="case-col-body">${cv('case-wsp', 'execution')}</p>
      </div>
      <p class="meta-note"><strong>${t(lang, '기여 범위 구분:', 'Attribution Scope:')}</strong> ${cv('case-wsp', 'limitations')}</p>
    </div>
    <div class="svg-wrap">${svgWspStrategy(lang)}</div>
  </div>

  <div class="outcome-strip">
    <span class="label">${t(lang, 'OUTCOME · 성과', 'OUTCOME')}</span>
    <p>${cv('case-wsp', 'outcome')}</p>
  </div>
  ${footer(6)}
</section>

<!-- PAGE 07 — CASE 04: PAJU MEDICAL CLUSTER & URBAN DEVELOPMENT PM (DEEP NAVY) -->
<section class="slide s-navy">
  <div class="topbar">
    <span><span class="topbar-rule"></span>07 · CASE 04 — INVESTMENT STRUCTURING &amp; COMPLEX DEVELOPMENT PM</span>
    <span>PAJU MEDICAL · STARROAD</span>
  </div>
  <h2 class="slide-title">${esc(pick(getCase('case-paju').title, lang))}</h2>
  <div class="case-judgment" style="margin-bottom:10pt;">${cv('case-paju', 'judgment')}</div>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap">${svgPajuSpcPfv(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:9pt;">
      <div class="card-dark" style="padding:9.5pt 12pt;">
        <div class="kicker">${t(lang, '파주 메디컬 클러스터 (기획실 차장)', 'PAJU MEDICAL CLUSTER (PLANNING OFFICE)')}</div>
        <p class="case-col-body">${cv('case-paju', 'execution')}</p>
      </div>
      <div class="card-dark accent-left" style="padding:9.5pt 12pt;">
        <div class="kicker">${t(lang, '연계 경험 · 스타로드자산운용 (도심형 PM)', 'COMPLEMENTARY · STARROAD ASSET MGMT')}</div>
        <p class="case-col-body">${t(lang, '이태원 123·127 등 도심형 복합개발 사업의 기획·법규·인허가·설계/시공 계약 PM을 직접 수행하고, 투자팀 Valuation 및 금융기관 협의를 지원했습니다.', 'Led direct urban development PM (Itaewon 123 &amp; 127) spanning planning, zoning/permits, and design/construction contracts, while supporting valuation and lender discussions.')}</p>
      </div>
      <p class="meta-note">${cv('case-paju', 'limitations')}</p>
    </div>
  </div>

  <div class="outcome-strip">
    <span class="label">${t(lang, 'OUTCOME · 성과', 'OUTCOME')}</span>
    <p style="color:#ffffff;">${cv('case-paju', 'outcome')}</p>
  </div>
  ${footer(7)}
</section>

<!-- PAGE 08 — CASE 05: EXECUTIVE MANAGEMENT & COO OPERATING MODEL (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>08 · CASE 05 — EXECUTIVE MANAGEMENT &amp; OPERATING MODEL</span>
    <span>MODPARTY · FANMATE (COO)</span>
  </div>
  <h2 class="slide-title">${esc(pick(getCase('case-executive-ops').title, lang))}</h2>
  <div class="case-judgment">${cv('case-executive-ops', 'judgment')}</div>

  <div class="svg-wrap" style="margin-bottom:14pt;">
    ${svgCooOperatingModel(lang)}
  </div>

  <div class="g-2 flex-1">
    <div class="card-ivory accent-left">
      <div class="kicker">MODPARTY · COO (2025.11–2026.02)</div>
      <p class="body-text">${t(lang, '대표이사 직속으로 모드파티·모드라운지 멀티 브랜드 운영 기준, 우선순위 및 리소스 배분을 총괄했습니다. 매출·비용·ROI·고객경험 기반 OKR/KPI 및 월간 리뷰, Notion·Slack 협업 워크플로우와 운영 매뉴얼을 체계화했습니다.', 'Reporting to the CEO, led operating standards, prioritization, and resource allocation across MODPARTY and MODLounge—installing revenue/cost/ROI/CX OKRs, monthly reviews, and Notion/Slack workflows.')}</p>
    </div>
    <div class="card-ivory accent-left">
      <div class="kicker">FANMATE · STRATEGY &amp; OPERATIONS COO (2025.04–2025.06)</div>
      <p class="body-text">${t(lang, '대표이사 직속 전략기획 기능을 신설해 중장기 비전·연간 경영계획, 부서별 OKR/KPI, 사업 제안 기준 및 Go/Hold/Drop 신사업 포트폴리오 검토 체계를 정립했습니다.', 'Established the CEO-direct strategic planning function—defining mid-term vision, annual plans, departmental OKRs/KPIs, proposal standards, and Go/Hold/Drop venture gates.')}</p>
    </div>
  </div>

  <div class="outcome-strip">
    <span class="label">${t(lang, 'OUTCOME · 범위', 'OUTCOME')}</span>
    <p>${cv('case-executive-ops', 'outcome')} <span style="font-weight:400;color:#526071;">(${cv('case-executive-ops', 'limitations')})</span></p>
  </div>
  ${footer(8)}
</section>

<!-- PAGE 09 — CASE 06: BUSINESS PIVOT & KAPSULE PRODUCT STRATEGY (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>09 · CASE 06 — BUSINESS PIVOT &amp; PRODUCT STRATEGY</span>
    <span>MP CORPORATION · KAPSULE</span>
  </div>
  <h2 class="slide-title">${esc(pick(getCase('case-kapsule').title, lang))}</h2>
  <div class="case-judgment">${cv('case-kapsule', 'judgment')}</div>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-dark">
        <div class="kicker">${t(lang, '사업 과제 및 역할', 'CHALLENGE &amp; MANDATE')}</div>
        <p class="body-text">${cv('case-kapsule', 'problem')}</p>
        <p class="body-text" style="margin-top:6pt;">${cv('case-kapsule', 'role')}</p>
      </div>
      <div class="card-navy">
        <div class="kicker">${t(lang, '실행 및 성과', 'EXECUTION &amp; OUTCOME')}</div>
        <p class="body-text">${cv('case-kapsule', 'execution')}</p>
        <p class="body-text" style="margin-top:6pt;"><strong>${cv('case-kapsule', 'outcome')}</strong></p>
      </div>
      <p class="meta-note">${cv('case-kapsule', 'limitations')}</p>
    </div>
    <div class="svg-wrap">${svgKapsulePivot(lang, true)}</div>
  </div>
  ${footer(9)}
</section>

<!-- PAGE 10 — CROSS-DOMAIN CAPABILITIES & PROFESSIONAL FOUNDATION (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>10 · CROSS-DOMAIN CAPABILITIES &amp; FOUNDATION</span>
    <span>OPERATING APPROACH · ACADEMIC · CIVIC</span>
  </div>
  <h2 class="slide-title">${t(lang, '업무 원칙, 학력·연구 기반 및 비영리·전문 대외활동', 'Operating Principles, Academic Foundation &amp; Civic Leadership')}</h2>
  <p class="slide-sub">${t(lang, '복합 산업 경험과 근거 중심 의사결정 원칙을 바탕으로 비영리 재원·CRM 운영, 창업 멘토링 및 전문 집필 활동을 지속하고 있습니다.', 'Sustains decision-oriented execution across academic R&amp;D, nonprofit CRM/finance operations, startup mentoring, and industry writing.')}</p>

  <div class="g-3" style="margin-bottom:16pt;">
    ${data.expertise.approach
      .map(
        (a) => `
      <div class="card-ivory accent-top">
        <div class="kicker">${esc(pick(a.step, lang))}</div>
        <h3 style="font-size:14pt;color:#142850;margin-bottom:5pt;">${esc(pick(a.title, lang))}</h3>
        <p class="body-text">${esc(pick(a.desc, lang))}</p>
      </div>`
      )
      .join('')}
  </div>

  <div class="g-2 flex-1">
    <div class="rule-block">
      <div class="kicker">${t(lang, '학력 · 연구 · 자격', 'EDUCATION &amp; CERTIFICATIONS')}</div>
      <ul class="clean">
        ${data.researchFoundation.education
          .map(
            (e) =>
              `<li><strong>${esc(pick(e.institution, lang))}</strong> (${esc(e.period)}): ${esc(pick(e.degree, lang))}</li>`
          )
          .join('')}
        <li><strong>${t(lang, '자격:', 'Certifications:')}</strong> ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</li>
      </ul>
    </div>
    <div class="rule-block">
      <div class="kicker">${t(lang, '전문 대외활동', 'PROFESSIONAL ACTIVITIES')}</div>
      <ul class="clean">
        ${data.researchFoundation.activities
          .map(
            (a) =>
              `<li><strong>${esc(pick(a.title, lang))}</strong> (${esc(pick(a.role, lang))}): ${esc(pick(a.desc, lang))}</li>`
          )
          .join('')}
      </ul>
    </div>
  </div>
  ${footer(10)}
</section>

<!-- PAGE 11 — CLOSING & CONTACT (DEEP NAVY) -->
<section class="slide s-navy" style="justify-content:space-between;">
  <div class="cover-geo-1" style="opacity:0.32;"></div>

  <div class="topbar" style="z-index:2;">
    <span><span class="topbar-rule"></span>11 · CLOSING &amp; CONTACT</span>
    <span>EXECUTIVE PORTFOLIO</span>
  </div>

  <div style="z-index:2;max-width:255mm;">
    <div class="mono" style="font-size:11pt;font-weight:700;letter-spacing:0.12em;color:#8fb0ff;margin-bottom:12pt;">
      STRATEGY · BUSINESS DEVELOPMENT · OPERATIONS · PRODUCT EXECUTION
    </div>
    <h2 style="font-size:34pt;font-weight:800;line-height:1.22;color:#ffffff;margin-bottom:16pt;">${esc(pick(data.contact.headline, lang))}</h2>
    <p style="font-size:13.5pt;line-height:1.6;color:#dbe7ff;max-width:225mm;">${esc(pick(data.contact.note, lang))}</p>
  </div>

  <div style="z-index:2;border-top:1px solid #2a4375;padding-top:14pt;display:flex;justify-content:space-between;align-items:flex-end;">
    <div>
      <div style="font-size:16pt;font-weight:800;color:#ffffff;">${esc(pick(data.meta.name, lang))} <span style="font-weight:500;color:#9bb8ff;margin-left:6pt;">${isKo ? 'Sue-Yeon Yun' : '윤수연'}</span></div>
      <div class="mono" style="font-size:10.5pt;color:#8fb0ff;margin-top:4pt;">${esc(contactLine(lang, edition, sub))}</div>
    </div>
    <div class="mono" style="font-size:9.5pt;color:#94a3b8;">11 / 11 · BUSINESS &amp; STRATEGY PORTFOLIO</div>
  </div>
</section>

</body>
</html>`;
}
