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
 * Business & Strategy Portfolio (16:9 Landscape, 11 Editorial Pages — Release Candidate)
 * Refined editorial pacing:
 * - 12–13.5pt readable body, 10–11pt captions, restrained borders, zero repetitive defensive notes
 * - Page 3 emphasizes 6-stage capability progression without verbose role duplication
 * - Page 8 reframes COO around Management Governance, Prioritization, Alignment, Performance & Infra
 * - Page 10 centers on Cross-domain Core Capabilities with compact non-duplicative foundation strip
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

  // Page 3: Capability-driven Career Architecture (chronological order & exact dates preserved, concise org tags)
  const careerStages = [
    {
      num: '01',
      cap: t(lang, '산업 전문 기반', 'Industry Foundation'),
      period: '2012.12–2019.08',
      focus: t(lang, '건축·CM 현장 실행과 근거 중심 R&D로 프로젝트 관리 기본기 확립', 'Built project delivery rigor through CM/PM field execution and applied R&D.'),
      orgs: t(lang, '한양대 CM/CIC 연구실 · 행림건축 · 근정건축', 'Hanyang CM/CIC Lab · Haenglim · Geunjeong')
    },
    {
      num: '02',
      cap: t(lang, '기업 전략', 'Corporate Strategy'),
      period: '2019.09–2021.09',
      focus: t(lang, '글로벌 본사·지사 경영성과 분석, 실적 데이터 체계화 및 대형 수주 전략 지원', 'Connected global headquarters standards with local performance analysis and bid strategy.'),
      orgs: t(lang, 'WSP Korea (전략기획팀장)', 'WSP Korea (Strategic Planning Team Lead)')
    },
    {
      num: '03',
      cap: t(lang, '투자 및 개발', 'Investment & Development'),
      period: '2021.09–2022.06',
      focus: t(lang, '도심형 복합개발 PM과 대규모 SPC/PFV 사업구조·인허가·사업성·리스크 검토', 'Managed urban mixed-use PM and SPC/PFV feasibility, permitting, and risk reviews.'),
      orgs: t(lang, '스타로드자산운용 · 파주메디컬클러스터', 'Starroad Asset Mgmt · Paju Medical Cluster')
    },
    {
      num: '04',
      cap: t(lang, '신사업 개발', 'New Business Development'),
      period: '2022.07–2024.07',
      focus: t(lang, '복합개발 클러스터(BIBC) 상업성 구조화 및 부동산·전자어음 STO 신사업 기획', 'Structured mixed-use cluster viability (BIBC) and real estate / promissory-note STO models.'),
      orgs: t(lang, '비유테크놀러지 (신성장사업본부 팀장)', 'BU Technology (New Growth Division Lead)')
    },
    {
      num: '05',
      cap: t(lang, '경영 운영', 'Executive Management'),
      period: '2025.04–2026.02',
      focus: t(lang, '대표이사 직속 COO로서 경영 거버넌스, 사업 우선순위, 조직 정렬 및 성과관리 구축', 'Led CEO-direct COO governance, business prioritization, alignment, and performance cadence.'),
      orgs: t(lang, '팬메이트 · 모드파티 (COO)', 'Fanmate · MODPARTY (COO)')
    },
    {
      num: '06',
      cap: t(lang, '제품 및 기술 실행', 'Product & Technology'),
      period: t(lang, '2026.06–현재', '2026.06–Present'),
      focus: t(lang, '사업 피벗 연계 KAPSULE 제품·MVP 추진 및 독립 소프트웨어 시스템 직접 설계·구현', 'Aligned corporate pivot with KAPSULE MVP delivery alongside independent system builds.'),
      orgs: t(lang, '엠피코퍼레이션 (CEO Staff) · 독립 제품 구현', 'MP Corporation (CEO Staff) · Independent Builds')
    }
  ];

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
    .role-strip { display: flex; flex-wrap: wrap; gap: 8pt; }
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
      margin-bottom: 12pt;
      border-left: 3.5pt solid #2451d8;
      padding-left: 12pt;
    }
    .s-ivory .case-judgment { color: #142850; }
    .s-dark .case-judgment, .s-navy .case-judgment { color: #ffffff; border-left-color: #4c76f6; }
    .meta-note { font-size: 10.2pt; line-height: 1.42; margin-top: 4pt; }
    .s-ivory .meta-note { color: #526071; }
    .s-dark .meta-note, .s-navy .meta-note { color: #94a3b8; }
    .case-col-body { font-size: 12pt; line-height: 1.48; }
    .s-ivory .case-col-body { color: #1e293b; }
    .s-dark .case-col-body, .s-navy .case-col-body { color: #dce4f2; }
    .arch-card { padding: 12pt 14pt; }
    .arch-org {
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 9.8pt;
      color: #8fb0ff;
      margin-top: 8pt;
      padding-top: 6pt;
      border-top: 1px solid #2b3b57;
    }
    .atlas-box svg { max-height: 122mm; width: 100%; height: auto; }
    .foundation-strip {
      margin-top: auto;
      padding-top: 7pt;
      border-top: 1.5px solid #cbd5e1;
      display: grid;
      grid-template-columns: 1.38fr 0.82fr;
      gap: 16pt;
      font-size: 9.7pt;
      color: #334155;
      line-height: 1.38;
    }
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
    <span><span class="topbar-rule"></span>02 · EXECUTIVE PROFILE &amp; CORE DIFFERENTIATORS</span>
    <span>POSITIONING</span>
  </div>
  <h2 class="slide-title">${t(lang, '복합 산업의 문제를 구조화하고 실행까지 연결하는 경영·전략 리더십', 'Structuring Complex Industry Problems Through to Execution')}</h2>
  <p class="slide-sub">${t(lang, '건축·부동산·금융·IT 서비스를 관통하며 사업 구상, 재무·구조 검토, 경영 운영과 제품 실행 사이의 단절을 해소해 왔습니다.', 'Bridges commercial structuring, financial feasibility, executive governance, and product delivery across real estate, finance, and digital services.')}</p>

  <div class="g-asym-l flex-1">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14pt;">
      ${data.expertise.pillars
        .map(
          (p, i) => `
        <div class="rule-block">
          <div class="kicker">0${i + 1} · DIFFERENTIATOR</div>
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

<!-- PAGE 03 — CAREER ARCHITECTURE (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>03 · CAREER ARCHITECTURE · CAPABILITY PROGRESSION</span>
    <span>6 CUMULATIVE STAGES</span>
  </div>
  <h2 class="slide-title">${t(lang, '산업 전문 기반에서 경영 운영과 제품·기술 실행으로의 역량 확장', 'Capability Progression from Industry Foundation to Product Execution')}</h2>
  <p class="slide-sub">${t(lang, 'Industry Foundation → Corporate Strategy → Investment & Development → New Business Development → Executive Management → Product & Technology', 'Industry Foundation → Corporate Strategy → Investment & Development → New Business Development → Executive Management → Product & Technology')}</p>

  <div class="g-3 flex-1" style="gap:14pt;">
    ${careerStages
      .map(
        (s) => `
      <div class="card-dark accent-top arch-card">
        <div class="kicker">${s.num} · ${s.period}</div>
        <h3 style="font-size:15pt;color:#ffffff;margin-bottom:6pt;">${s.cap}</h3>
        <p class="body-text" style="font-size:11.8pt;line-height:1.48;">${s.focus}</p>
        <div class="arch-org">${s.orgs}</div>
      </div>`
      )
      .join('')}
  </div>
  ${footer(3)}
</section>

<!-- PAGE 04 — CASE 01: BIBC MIXED-USE DEVELOPMENT (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>CASE 01 · BIBC · BU Technology</span>
    <span>BIBC · BUSAN</span>
  </div>
  <h2 class="slide-title">${esc(pick(getCase('case-bibc').title, lang))}</h2>
  <div class="case-judgment">${cv('case-bibc', 'judgment')}</div>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">BIBC · ${t(lang, '개념도', 'Diagram')}</div>${svgBibcStructure(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="rule-block">
        <div class="kicker">${t(lang, '사업성 판단 과제', 'COMMERCIAL VIABILITY CHALLENGE')}</div>
        <p class="case-col-body">${t(lang, '업무시설 단독 구성은 초기 공실·집객 한계가 뚜렷해, 정책 클러스터 요건과 민간 사업성을 동시에 충족하는 복합 용도 구조화가 필요했습니다.', 'An office-only scheme faced early vacancy and foot-traffic risk, requiring a mixed-use program aligning municipal cluster policy with private commercial viability.')}</p>
      </div>
      <div class="rule-block">
        <div class="kicker">${t(lang, '이해관계자 조율 및 실행', 'STAKEHOLDER ALIGNMENT &amp; EXECUTION')}</div>
        <p class="case-col-body">${t(lang, '집객·앵커시설 결합안을 사업계획에 반영하고, 부산광역시 MOU 협의·인허가 일정 조율·앵커테넌트 및 투자 파트너 협의를 주도했습니다.', 'Integrated destination anchors into the scheme, led Busan City MOU and permitting coordination, and drove anchor-tenant and investor outreach.')}</p>
      </div>
      <p class="meta-note">${t(lang, '※ 확보된 LOI·MOU는 초기 사업 의향 단계이며 확정 투자·임대계약과 구분됩니다.', 'Note: Executed MOUs and LOIs reflect early-stage alignment, distinct from committed capital or binding leases.')}</p>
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
    <span><span class="topbar-rule"></span>CASE 02 · Real Estate STO · BU Technology</span>
    <span>BU TECHNOLOGY</span>
  </div>
  <h2 class="slide-title">${t(lang, '개발단계 부동산 금융 STO 및 디지털 금융 사업모델 기획', 'Development-Stage Real Estate STO &amp; Digital Finance Models')}</h2>
  <div class="case-judgment">${cv('case-sto', 'judgment')}</div>

  <div class="svg-wrap" style="margin-bottom:12pt;">
    <div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">Real Estate STO · ${t(lang, '개념도', 'Diagram')}</div>${svgStoFlow(lang, true)}
  </div>

  <div class="g-3 flex-1">
    <div class="card-dark">
      <div class="kicker">${t(lang, '개발금융 사업 기회', 'MARKET OPPORTUNITY')}</div>
      <p class="case-col-body">${t(lang, '준공 건물 중심 조각투자 시장의 한계를 넘어, 자금 조달 병목이 큰 개발단계 부동산 금융과 전자어음 유동화 영역에서 신규 사업모델을 발굴했습니다.', 'Moved beyond crowded stabilized-building models to target development-stage real estate financing bottlenecks and electronic promissory note tokenization.')}</p>
    </div>
    <div class="card-dark">
      <div class="kicker">${t(lang, '사업모델 및 프로토타입', 'MODEL &amp; PROTOTYPE')}</div>
      <p class="case-col-body">${t(lang, '신탁·증권사·예탁·유통 참여기관 역할과 발행·청약·유통 흐름을 구조화해 플랫폼 프로토타입 개발을 관리하고, 국내외(두바이 등) 파트너 협의를 추진했습니다.', 'Structured trust, brokerage, registry, and secondary flows; managed platform prototype delivery; and advanced domestic and overseas (Dubai) partner reviews.')}</p>
    </div>
    <div class="card-navy">
      <div class="kicker">${t(lang, '성과 및 추진 단계', 'OUTCOME &amp; STAGE')}</div>
      <p class="case-col-body">${t(lang, '개발금융 STO 사업모델·작동 프로토타입·선제적 법률 검토 체계를 확보했습니다.', 'Delivered a structured STO business model, working platform prototype, and pre-guideline legal review baseline.')}</p>
      <p class="meta-note" style="color:#9bb8ff;margin-top:6pt;">${t(lang, '※ 프로토타입·법률 검토 단계 (상용 증권 발행 전)', 'Stage: Prototype &amp; legal review (pre-commercial issuance).')}</p>
    </div>
  </div>
  ${footer(5)}
</section>

<!-- PAGE 06 — CASE 03: WSP CORPORATE STRATEGY & GLOBAL COORDINATION (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>CASE 03 · WSP Korea</span>
    <span>WSP KOREA</span>
  </div>
  <h2 class="slide-title">${t(lang, 'WSP — 전략적 실적 정보 체계화 및 대형 프로젝트 수주 지원', 'WSP — Strategic Project Intelligence &amp; Pursuit Support')}</h2>
  <div class="case-judgment">${cv('case-wsp', 'judgment')}</div>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="rule-block">
        <div class="kicker">${t(lang, '전략적 정보 활용 과제', 'INTELLIGENCE &amp; PURSUIT CHALLENGE')}</div>
        <p class="case-col-body">${t(lang, '부서별로 분산된 프로젝트 실적 데이터를 통합 아카이브로 표준화해, 본사·아시아 본부 보고와 대형 입찰 제안에 즉시 활용 가능한 전략 자산으로 전환했습니다.', 'Consolidated fragmented project records into a structured archive powering headquarters reporting and rapid proposal positioning for flagship bids.')}</p>
      </div>
      <div class="rule-block">
        <div class="kicker">${t(lang, '수주 지원 및 글로벌 협업', 'BID SUPPORT &amp; GLOBAL COORDINATION')}</div>
        <p class="case-col-body">${t(lang, '인스파이어 테마파크, 스타필드 수원, 현대차 GBC, 필리핀 올티가스 등 주요 사업의 제안·수주 전략을 지원하고 글로벌 조직 간 경영방침·협업을 조율했습니다.', 'Supported pursuit strategy for Inspire, Starfield Suwon, Hyundai GBC, and Ortigas Manila while coordinating headquarters/APAC initiatives.')}</p>
      </div>
      <p class="meta-note">${t(lang, '※ 회사 참고: WSP는 ENR 2026 국제 설계·건축·교통 3개 부문 세계 1위(기업 위상과 개인 기여 구분).', 'Company Context: WSP ranks ENR 2026 No. 1 in International Design, Building &amp; Transportation (distinct from individual credit).')}</p>
    </div>
    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">WSP Korea · ${t(lang, '개념도', 'Diagram')}</div>${svgWspStrategy(lang)}</div>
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
    <span><span class="topbar-rule"></span>CASE 04 · Paju Medical Cluster · Starroad</span>
    <span>PAJU MEDICAL · STARROAD</span>
  </div>
  <h2 class="slide-title">${t(lang, '파주 메디컬 클러스터 — SPC/PFV 사업구조 및 리스크 검토', 'Paju Medical Cluster — SPC/PFV Structuring &amp; Risk Review')}</h2>
  <div class="case-judgment">${cv('case-paju', 'judgment')}</div>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">Paju Medical Cluster · ${t(lang, '개념도', 'Diagram')}</div>${svgPajuSpcPfv(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:11pt;">
      <div class="card-dark">
        <div class="kicker">${t(lang, '사업구조 및 리스크 검토 (파주메디컬클러스터)', 'STRUCTURE &amp; RISK REVIEW (PAJU MEDICAL)')}</div>
        <p class="case-col-body">${t(lang, 'SPC·PFV 이원 구조 속에서 인허가 지연, 계약 조건 변경, 현금흐름 변동이 사업성에 미치는 리스크를 통합 점검하고 지자체·시공사·금융기관·법무법인 실무를 조율했습니다.', 'Assessed permitting, contract, and cash-flow risks across dual SPC/PFV entities while coordinating municipal, builder, lender, and legal tracks.')}</p>
      </div>
      <div class="card-dark accent-left">
        <div class="kicker">${t(lang, '도심형 개발 PM 연계 (스타로드자산운용)', 'URBAN DEVELOPMENT PM (STARROAD)')}</div>
        <p class="case-col-body">${t(lang, '이태원 123·127 복합개발의 기획·법규·인허가·설계/시공 계약 PM을 직접 수행하고, 투자팀 Valuation 및 금융기관 협의를 지원했습니다.', 'Led urban development PM (Itaewon 123 &amp; 127) spanning planning, zoning/permits, and design/construction contracts alongside valuation support.')}</p>
      </div>
      <p class="meta-note">${t(lang, '※ 4개월 기획실 사업관리·검토 지원 범위(최종 투자권·PF 실행 제외).', 'Scope: 4-month Planning Office PM/review support (distinct from final underwriting or PF closing).')}</p>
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
    <span><span class="topbar-rule"></span>CASE 05 · MODPARTY · FANMATE</span>
    <span>MODPARTY · FANMATE</span>
  </div>
  <h2 class="slide-title">${t(lang, 'COO 경영 운영 — 거버넌스, 우선순위 설정 및 조직 정렬 체계', 'COO Operating Model — Governance, Prioritization &amp; Alignment')}</h2>
  <div class="case-judgment">${t(lang, '도구 도입보다 경영 의사결정 구조, 사업 우선순위 기준, 조직 정렬과 성과 책임 체계를 먼저 정립해 실행력을 높였습니다.', 'Built executive decision governance, portfolio prioritization, organizational alignment, and performance cadence ahead of tooling.')}</div>

  <div class="svg-wrap" style="margin-bottom:12pt;">
    <div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">MODPARTY / FANMATE · ${t(lang, '개념도', 'Diagram')}</div>${svgCooOperatingModel(lang)}
  </div>

  <div class="g-2 flex-1">
    <div class="card-ivory accent-left">
      <div class="kicker">MODPARTY · COO (2025.11–2026.02)</div>
      <p class="case-col-body">${t(lang, '대표이사 직속으로 멀티 브랜드(모드파티·모드라운지)의 경영 거버넌스, 리소스 우선순위 및 전사 운영 기준을 총괄했습니다. 매출·비용·ROI·고객경험 기반 성과관리와 월간 경영 리뷰, 표준 운영 인프라를 정착시켰습니다.', 'Oversaw multi-brand management governance, resource prioritization, and operating standards across MODPARTY and MODLounge—installing revenue/cost/ROI/CX performance management and repeatable operating infrastructure.')}</p>
    </div>
    <div class="card-ivory accent-left">
      <div class="kicker">FANMATE · STRATEGY &amp; OPERATIONS COO (2025.04–2025.06)</div>
      <p class="case-col-body">${t(lang, '대표이사 직속 전략기획 기능을 신설해 중장기 경영계획, 부서별 정렬 기준, 사업 제안 평가 및 Go/Hold/Drop 포트폴리오 의사결정 체계를 구축했습니다.', 'Established the CEO-direct strategy function—defining annual business plans, cross-department alignment, proposal governance, and Go/Hold/Drop portfolio gates.')}</p>
    </div>
  </div>

  <div class="outcome-strip">
    <span class="label">${t(lang, 'OUTCOME · 성과', 'OUTCOME')}</span>
    <p>${cv('case-executive-ops', 'outcome')}</p>
  </div>
  ${footer(8)}
</section>

<!-- PAGE 09 — CASE 06: BUSINESS PIVOT & KAPSULE PRODUCT STRATEGY (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>CASE 06 · KAPSULE · MP Corporation</span>
    <span>MP CORPORATION · KAPSULE</span>
  </div>
  <h2 class="slide-title">${t(lang, 'KAPSULE — 사업 피벗을 MVP 제품 전략과 실행으로 연결', 'KAPSULE — Translating Corporate Pivot into MVP Execution')}</h2>
  <div class="case-judgment">${cv('case-kapsule', 'judgment')}</div>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-dark">
        <div class="kicker">${t(lang, '피벗 과제 및 역할', 'PIVOT CHALLENGE &amp; MANDATE')}</div>
        <p class="case-col-body">${t(lang, '신규 사업 방향 전환기에 추상적 전략을 실행 가능한 제품 범위로 압축해야 했습니다. CEO Staff로서 대표이사 의사결정과 제품 기획·이해관계자 조율을 연결했습니다.', 'During a strategic pivot, translated high-level direction into a bounded product scope—bridging CEO priorities, product planning, and delivery stakeholders as CEO Staff.')}</p>
      </div>
      <div class="card-navy">
        <div class="kicker">${t(lang, '제품 실행 및 성과', 'PRODUCT EXECUTION &amp; OUTCOME')}</div>
        <p class="case-col-body">${t(lang, '핵심 검증 가설 중심으로 MVP 기능 범위를 확정하고, UI/UX 흐름 검토와 개발 추진 일정을 정렬해 사업 피벗의 실행 기반을 구축했습니다.', 'Locked MVP scope around core validation hypotheses, guided UI/UX reviews, and aligned build milestones with executive priorities.')}</p>
      </div>
      <p class="meta-note">${t(lang, '※ 재직 중 진행 중인 내부 프로젝트로 비공개 화면·내부 지표는 제외.', 'Note: Active internal initiative; unreleased screens and proprietary metrics excluded.')}</p>
    </div>
    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">KAPSULE · ${t(lang, '개념도', 'Diagram')}</div>${svgKapsulePivot(lang, true)}</div>
  </div>
  ${footer(9)}
</section>

<!-- PAGE 10 — CROSS-DOMAIN CAPABILITIES (IVORY — FOCUSED ON CORE MANAGEMENT & BUSINESS CAPABILITIES) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>10 · CROSS-DOMAIN MANAGEMENT &amp; BUSINESS CAPABILITIES</span>
    <span>OPERATING DISCIPLINE</span>
  </div>
  <h2 class="slide-title">${t(lang, '복합 산업을 관통하는 핵심 경영·사업 역량과 실행 원칙', 'Cross-Domain Management Capabilities &amp; Operating Principles')}</h2>
  <p class="slide-sub">${t(lang, '전략 수립에서 사업구조 설계, 조직 운영, 제품 실행까지 일관되게 적용하는 의사결정 원칙과 6대 핵심 역량입니다.', 'Core decision principles and six management capabilities applied consistently from strategy and deal structuring to operations and product delivery.')}</p>

  <div class="g-3" style="margin-bottom:14pt;">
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

  <div class="g-3" style="margin-bottom:10pt;">
    ${data.expertise.skills
      .map(
        (s) => `
      <div class="rule-block" style="padding-top:7pt;">
        <h4 style="font-size:12.5pt;color:#142850;margin-bottom:3pt;">${esc(pick(s.title, lang))}</h4>
        <p style="font-size:10.8pt;line-height:1.42;color:#334155;">${esc(pick(s.summary, lang))}</p>
      </div>`
      )
      .join('')}
  </div>

  <div class="foundation-strip">
    <div><strong>${t(lang, '학력·자격 요약:', 'Academic &amp; Credentials:')}</strong> ${t(lang, '한양대 대학원 박사 수료(학위 미취득) · 휴넷 MBA 전략 심화 · 세명대 건축공학/광고홍보학', 'Hanyang Univ. Ph.D. Candidate (ABD) · Hunet MBA Strategy · Semyung Univ. B.S./B.A.')} · ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</div>
    <div><strong>${t(lang, '전문 대외활동:', 'External Roles:')}</strong> ${t(lang, 'NGO 재원·CRM 운영 · 초기 스타트업 멘토링 · 건축·부동산 전략 기고 (상세 내역 CV 참조)', 'Nonprofit finance/CRM operations · Startup mentoring · Industry strategy writing (see CV for details)')}</div>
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
