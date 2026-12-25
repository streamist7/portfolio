'use strict';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { svgKapsulePivot, svgStoFlow } from './business-diagrams.mjs';
import {
  PORTFOLIO_SHARED_CSS,
  contactLine,
  esc,
  pick,
  t
} from './design-tokens.mjs';
import {
  svgAssetOneAxonometric,
  svgAssetOneDataModel,
  svgAssetOneSecurityAndOcr,
  svgCompetencyMatrix,
  svgDaruDeskPdfLayers,
  svgDaruDeskValidationMatrix,
  svgPitch11Hierarchy,
  svgPitch11Spatial,
  svgPitch11StateMachine,
  svgTwinePairingRls,
  svgTwineSequence
} from './tech-diagrams.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadScreenshotDataUri(filename) {
  const filePath = path.join(__dirname, 'assets', filename);
  if (!fs.existsSync(filePath)) return null;
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:image/png;base64,${b64}`;
}

/**
 * Unified Product & Technology Portfolio (16:9 Landscape, 17 Editorial Pages — Release Candidate)
 * Leads with product purpose & user value, supported by verified technical architecture:
 * - Asset One: Real Estate Asset & Operations Management
 * - DaruDesk: Privacy-conscious Browser-based File Processing (includes live public UI screenshot)
 * - PITCH11: Tactical Football Simulation Platform
 * - Twine: Private Mobile Communication for Two
 */
export function buildProductTechPortfolioHtml(data, lang, edition, sub) {
  const isKo = lang === 'ko';
  const totalPages = 17;
  const getCase = (id) => data.cases.find((c) => c.id === id);
  const cv = (id, key) => esc(pick(getCase(id).sections[key], lang));

  const daruShot = loadScreenshotDataUri(isKo ? 'darudesk_ko.png' : 'darudesk_en.png');

  const footer = (num) => `<div class="footer">
    <span>${esc(pick(data.meta.name, lang))} · Product &amp; Technology Portfolio</span>
    <span class="mono">${String(num).padStart(2, '0')} / ${totalPages}</span>
  </div>`;

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Product &amp; Technology Portfolio (${lang.toUpperCase()})</title>
  <style>
    ${PORTFOLIO_SHARED_CSS}
    .cover-title {
      font-size: 38pt;
      font-weight: 800;
      line-height: 1.15;
      letter-spacing: -0.03em;
      color: #ffffff;
      max-width: 245mm;
      margin: 12pt 0 14pt;
    }
    .cover-desc {
      font-size: 13.5pt;
      line-height: 1.56;
      color: #cbd5e1;
      max-width: 225mm;
      margin-bottom: 18pt;
    }
    .part-tag {
      display: inline-block;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 9.5pt;
      font-weight: 700;
      padding: 4pt 10pt;
      border-radius: 2px;
      background: #2451d8;
      color: #ffffff;
      margin-bottom: 8pt;
    }
    .tag-row { display: flex; flex-wrap: wrap; gap: 7pt; }
    .tag {
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 9.5pt;
      font-weight: 700;
      padding: 4pt 9pt;
      border-radius: 2px;
      border: 1px solid #354769;
      background: #1e283b;
      color: #dbe7ff;
    }
    .tag-blue { background: #2451d8; border-color: #2451d8; color: #ffffff; }
    .status-note {
      font-size: 10.2pt;
      line-height: 1.42;
      color: #94a3b8;
      margin-top: 5pt;
    }
    .s-ivory .status-note { color: #526071; }
    .tool-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4.5pt 14pt;
      font-size: 11.2pt;
      color: #1e293b;
      margin-top: 6pt;
    }
    .svg-box-dark {
      background: #0b1528;
      border: 1px solid #263d6e;
      border-radius: 4px;
      padding: 8pt;
    }
    .browser-frame {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      overflow: hidden;
      box-shadow: 0 6px 18px rgba(15, 33, 61, 0.08);
    }
    .browser-bar {
      background: #142850;
      color: #dbe7ff;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 9pt;
      padding: 5pt 10pt;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .browser-frame img {
      display: block;
      width: 100%;
      height: auto;
    }
    .compact-card { padding: 10pt 12pt; }
    .compact-body { font-size: 11.4pt; line-height: 1.46; }
    .s-ivory .compact-body { color: #1e293b; }
    .s-dark .compact-body, .s-navy .compact-body { color: #dbe7ff; }
  </style>
</head>
<body>

<!-- =========================================================================
     PART I · PRODUCT & TECHNOLOGY PROFILE
     ========================================================================= -->

<!-- PAGE 01 — COVER (DARK CHARCOAL ARCHITECTURAL GRID) -->
<section class="slide s-dark" style="justify-content:space-between;">
  <div class="cover-geo-1"></div>
  <div class="cover-geo-2"></div>

  <div class="topbar" style="z-index:2;">
    <span><span class="topbar-rule"></span>PRODUCT &amp; TECHNOLOGY PORTFOLIO · 2026</span>
    <span>01 / ${totalPages}</span>
  </div>

  <div style="z-index:2;">
    <div class="mono" style="font-size:11pt;font-weight:700;letter-spacing:0.12em;color:#8fb0ff;">
      FROM BUSINESS STRATEGY TO TECHNICAL IMPLEMENTATION
    </div>
    <h1 class="cover-title">${t(lang, '사업 전략을 제품 가치와<br><span class="cobalt">검증된 시스템</span>으로 구현합니다', 'Turning Business Strategy into<br><span class="cobalt">Products &amp; Verified Systems</span>')}</h1>
    <p class="cover-desc">
      ${t(
        lang,
        '기업 내 금융·플랫폼 제품 전략(부동산 STO · 전자어음 STO · KAPSULE)과 독립 소프트웨어 시스템 설계·구현(Asset One · DaruDesk · PITCH11 · Twine)을 통합한 Product & Technology 포트폴리오입니다.',
        'Bridges commercial strategy and hands-on systems delivery across corporate platform initiatives (Real Estate STO, Electronic Promissory Note STO, KAPSULE) and independent software builds (Asset One, DaruDesk, PITCH11, Twine).'
      )}
    </p>
    <div class="tag-row">
      <span class="tag tag-blue">CORPORATE · STO &amp; KAPSULE</span>
      <span class="tag">ASSET ONE · REAL ESTATE ERP</span>
      <span class="tag">DARUDESK · FILE PROCESSING</span>
      <span class="tag">PITCH11 · TACTICAL SIM</span>
      <span class="tag">TWINE · 1:1 MESSENGER</span>
    </div>
  </div>

  <div style="z-index:2;border-top:1px solid #2b384f;padding-top:12pt;display:flex;justify-content:space-between;align-items:flex-end;">
    <div>
      <div style="font-size:16pt;font-weight:800;color:#ffffff;">${esc(pick(data.meta.name, lang))} <span style="font-weight:500;color:#9bb8ff;margin-left:6pt;">${isKo ? 'Sue-Yeon Yun' : '윤수연'}</span></div>
      <div class="mono" style="font-size:10pt;color:#8fb0ff;margin-top:3pt;">${esc(contactLine(lang, edition, sub))}</div>
    </div>
    <div class="mono" style="font-size:9.5pt;color:#94a3b8;">PRODUCT &amp; TECHNOLOGY MONOGRAPH</div>
  </div>
</section>

<!-- PAGE 02 — PART I: BRIDGING BUSINESS & TECHNOLOGY (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART I · PRODUCT &amp; TECHNOLOGY PROFILE</span>
    <span>STRATEGY × EXECUTION</span>
  </div>
  <h2 class="slide-title">${t(lang, '사업적 판단과 기술적 구현을 하나의 의사결정 체계로 연결합니다', 'Closing the Decision Gap Between Business Strategy &amp; Engineering')}</h2>
  <p class="slide-sub">
    ${t(
      lang,
      '사업 문제를 제품 요구사항으로 전환하는 기업 기획 경험과, 데이터 모델·아키텍처·검증까지 직접 실행하는 독립 개발 경험을 함께 갖추고 있습니다.',
      'Combines corporate product leadership—translating commercial goals into bounded MVPs—with independent engineering execution from data modeling to automated QA.'
    )}
  </p>

  <div class="g-2 flex-1">
    <div class="card-ivory accent-top" style="padding:12pt 14pt;">
      <div class="kicker">PART II · CORPORATE PRODUCT &amp; PLATFORM</div>
      <h3 style="font-size:15.5pt;color:#142850;margin-bottom:8pt;">${t(lang, '기업 프로젝트: 사업모델 · 제품 전략 · MVP 추진', 'Corporate Initiatives: Business Model, Strategy &amp; MVP')}</h3>
      <ul class="clean" style="font-size:11.4pt;line-height:1.45;">
        <li><strong>${t(lang, '부동산 개발금융 STO (비유테크놀러지)', 'Real Estate STO (BU Technology)')}:</strong> ${t(lang, '개발단계 금융 병목 대응 사업모델, 참여기관 거래구조 설계, 프로토타입 개발 관리 및 법률 검토.', 'Development-stage financing model, multi-party transaction structure, prototype management, and legal review.')}</li>
        <li><strong>${t(lang, '전자어음 STO (비유테크놀러지)', 'Electronic Promissory Note STO (BU Technology)')}:</strong> ${t(lang, '중소기업 전자어음 유동화·토큰증권 사업모델 기획 및 사업화 타당성 검토.', 'SME electronic promissory note tokenization model planning and commercial feasibility review.')}</li>
        <li><strong>${t(lang, 'KAPSULE (엠피코퍼레이션)', 'KAPSULE (MP Corporation)')}:</strong> ${t(lang, '사업 피벗 연계 핵심 가설·MVP 범위 확정, UI/UX 기획 및 개발 추진 조율.', 'Pivot-aligned MVP scoping, UI/UX planning, and delivery coordination.')}</li>
      </ul>
    </div>

    <div class="card-navy accent-top" style="padding:12pt 14pt;">
      <div class="kicker">PART III · INDEPENDENT PRODUCT &amp; ENGINEERING</div>
      <h3 style="font-size:15.5pt;color:#ffffff;margin-bottom:8pt;">${t(lang, '독립 제품: 사용자 가치 · 시스템 아키텍처 · 검증', 'Independent Products: User Value, Architecture &amp; QA')}</h3>
      <ul class="clean" style="font-size:11.4pt;line-height:1.45;">
        <li><strong>Asset One:</strong> ${t(lang, '부동산 자산·운영 관리 Vertical ERP — 비1:1 공간/계약 모델, 원격 Supabase QA 38/38 PASS.', 'Real Estate Asset &amp; Operations ERP — non-1:1 spatial/lease model, remote Supabase QA 38/38 PASS.')}</li>
        <li><strong>DaruDesk:</strong> ${t(lang, '프라이버시 중심 브라우저 파일 처리 — 20종 도구·한/영 OCR, 공개 QA(darudesk.flairseed.com) 운영.', 'Privacy-conscious browser file processing — 20 tools &amp; KR/EN OCR, live QA at darudesk.flairseed.com.')}</li>
        <li><strong>PITCH11:</strong> ${t(lang, '전술 기반 축구 시뮬레이션 — 2D 좌표·상태 전이 엔진, Workers/D1 Alpha 및 56경기 연습 리그 검증.', 'Tactical football simulation — 2D spatial &amp; state engine, Workers/D1 Alpha &amp; 56-match league.')}</li>
        <li><strong>Twine:</strong> ${t(lang, '두 사람만의 모바일 메신저 — 1:1 상호 승인·0행 RLS 격리, Realtime·Push·MLS 실기기 검증.', 'Private mobile communication for two — mutual approval, 0-row RLS, Realtime, Push &amp; MLS device QA.')}</li>
      </ul>
    </div>
  </div>
  ${footer(2)}
</section>

<!-- =========================================================================
     PART II · CORPORATE PRODUCT & PLATFORM EXPERIENCE
     ========================================================================= -->

<!-- PAGE 03 — CORPORATE: REAL ESTATE STO (DEEP NAVY) -->
<section class="slide s-navy">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:currentColor;"></span>C01 · Real Estate STO</span>
    <span>BU TECHNOLOGY</span>
  </div>
  <h2 class="slide-title">${t(lang, '개발단계 부동산 금융 STO — 사업모델 및 참여기관 거래구조', 'Development-Stage Real Estate STO — Business Model &amp; Structure')}</h2>
  <p class="slide-sub" style="margin-bottom:10pt;">${cv('case-sto', 'judgment')}</p>

  <div class="svg-wrap" style="margin-bottom:11pt;">
    <div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">Real Estate STO · ${t(lang, '개념도', 'Diagram')}</div>${svgStoFlow(lang, true)}
  </div>

  <div class="g-3 flex-1">
    <div class="card-dark compact-card">
      <div class="kicker">${t(lang, '시장 기회', 'MARKET OPPORTUNITY')}</div>
      <p class="compact-body">${t(lang, '준공 건물 중심 조각투자를 넘어 자금 조달 병목이 큰 개발단계 부동산 금융에 대응하는 STO 사업모델을 기획했습니다.', 'Targeted development-stage real estate financing bottlenecks underserved by stabilized-building fractional platforms.')}</p>
    </div>
    <div class="card-dark compact-card">
      <div class="kicker">${t(lang, '거래구조 및 프로토타입', 'TRANSACTION &amp; PROTOTYPE')}</div>
      <p class="compact-body">${t(lang, '신탁·증권사·예탁·유통 흐름과 제품 요구사항을 정의해 작동 프로토타입 개발을 관리하고 국내외 파트너 협의를 진행했습니다.', 'Defined trust, brokerage, registry, and secondary flows; managed prototype delivery; and advanced domestic/overseas partner talks.')}</p>
    </div>
    <div class="card-dark accent-left compact-card">
      <div class="kicker">${t(lang, '법률 검토 및 단계', 'LEGAL REVIEW &amp; STAGE')}</div>
      <p class="compact-body">${t(lang, 'STO 가이드라인 이전 선제적 법률 검토를 병행해 사업화 요건을 점검했습니다.', 'Conducted pre-guideline legal review to align regulatory requirements.')}</p>
      <p class="status-note">${t(lang, '※ 프로토타입·법률 검토 단계 (상용 발행 전)', 'Stage: Prototype &amp; legal review (pre-commercial issuance).')}</p>
    </div>
  </div>
  ${footer(3)}
</section>

<!-- PAGE 04 — CORPORATE: ELECTRONIC PROMISSORY NOTE STO & KAPSULE (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:currentColor;"></span>C02 · Electronic Promissory Note STO / C03 · KAPSULE</span>
    <span>BU TECHNOLOGY · MP CORP</span>
  </div>
  <h2 class="slide-title">${t(lang, '전자어음 STO 사업모델 기획 및 KAPSULE 피벗·MVP 추진', 'Electronic Promissory Note STO &amp; KAPSULE Pivot-to-MVP')}</h2>
  <p class="slide-sub" style="margin-bottom:12pt;">${t(lang, '신규 금융자산의 사업모델 구조화와 기업 사업 피벗에 맞춘 플랫폼 MVP 기획·실행 조율 경험입니다.', 'Financial-asset business model planning alongside corporate pivot-aligned MVP execution.')}</p>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-navy" style="padding:12pt 14pt;">
        <div class="kicker">PRIMARY · MP CORPORATION · CEO STAFF (2026.06–PRESENT)</div>
        <h3 style="font-size:15.5pt;color:#ffffff;margin-bottom:6pt;">${t(lang, 'KAPSULE — 사업 피벗 연계 제품 전략 및 MVP', 'KAPSULE — Business-Pivot Product Strategy &amp; MVP')}</h3>
        <p class="compact-body">${t(lang, '대표이사 전략 우선순위를 핵심 검증 가설 중심의 MVP 범위로 구조화하고, UI/UX 흐름 검토 및 개발 추진 일정을 이해관계자와 정렬했습니다.', 'Translated executive pivot priorities into a bounded MVP scope, guided UI/UX reviews, and aligned build milestones across stakeholders.')}</p>
        <p class="status-note" style="color:#9bb8ff;">${t(lang, '※ 재직 중 내부 프로젝트 (비공개 화면·지표 제외)', 'Active internal initiative; proprietary screens/metrics excluded.')}</p>
      </div>

      <div class="card-ivory accent-top" style="padding:11pt 14pt;">
        <div class="kicker">TRACK 02 · BU TECHNOLOGY · DIGITAL FINANCE</div>
        <h3 style="font-size:14.5pt;color:#142850;margin-bottom:5pt;">${t(lang, '전자어음 기반 토큰증권(STO) 사업 기획', 'Electronic Promissory Note STO')}</h3>
        <p class="compact-body">${t(lang, '부동산 STO와 병행해 중소기업 발행 전자어음의 분할유통·토큰증권 사업모델을 기획하고 상업적 타당성을 검토했습니다.', 'Structured a parallel SME electronic promissory note fractional-tokenization model and evaluated commercial feasibility.')}</p>
      </div>
    </div>

    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">KAPSULE · ${t(lang, '개념도', 'Diagram')}</div>${svgKapsulePivot(lang, false)}</div>
  </div>
  ${footer(4)}
</section>

<!-- =========================================================================
     PART III · INDEPENDENT PRODUCT & ENGINEERING PROJECTS
     ========================================================================= -->

<!-- PAGE 05 — ASSET ONE: PRODUCT PURPOSE & REAL ESTATE OPERATIONS (DEEP NAVY) -->
<section class="slide s-navy">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#7198ff;"></span>P01 · Asset One</span>
    <span>01 / 03</span>
  </div>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div>
        <div class="part-tag">ASSET ONE · REAL ESTATE ASSET &amp; OPERATIONS</div>
        <h2 class="slide-title" style="font-size:26pt;">${t(lang, 'Asset One — 복잡한 부동산 자산 운영과 임대·청구 정합성을 해결하는 Vertical ERP', 'Asset One — Solving Fragmented Property Operations, Leases &amp; Cash Ledgers')}</h2>
        <p class="body-text">${t(lang, '부동산 실무에서는 한 건물 안에 다수의 법적 호실과 분할·병합 임대계약이 공존합니다. Asset One은 자산관리 담당자가 공간·계약·청구·입금·수익을 하나의 정합된 업무 흐름으로 관리하도록 설계한 제품입니다.', 'Property managers struggle with spreadsheets and generic ERPs that force 1:1 building-to-lease links. Asset One unifies physical spaces, legal ownership units, leases, billing, and cash reconciliation in one operational workflow.')}</p>
      </div>

      <div class="card-dark accent-left">
        <div class="kicker">${t(lang, '핵심 기술 차별성 · ARCHITECTURE', 'TECHNICAL DIFFERENTIATION · STACK')}</div>
        <div class="tag-row" style="margin-bottom:7pt;">
          <span class="tag tag-blue">Non-1:1 Property Model</span>
          <span class="tag">Next.js BFF · FastAPI</span>
          <span class="tag">PostgreSQL · Supabase</span>
          <span class="tag">JWT/JWKS · RLS</span>
        </div>
        <p class="status-note">${t(lang, '단계: 합성 데이터 기반 웹 MVP 병합 완료 (상용 배포 및 PF 장기 모듈은 향후 과제)', 'Stage: Synthetic-data web MVP merged; commercial launch &amp; PF modules planned.')}</p>
      </div>
    </div>

    <div class="svg-wrap svg-box-dark">
      <div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">Asset One · ${t(lang, '개념도', 'Diagram')}</div>${svgAssetOneAxonometric(lang)}
    </div>
  </div>
  ${footer(5)}
</section>

<!-- PAGE 06 — ASSET ONE: ENLARGED CONCEPTUAL DATA MODEL (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#7198ff;"></span>P01 · Asset One</span>
    <span>02 / 03</span>
  </div>
  <h2 class="slide-title">${t(lang, 'Asset One — 자산·공간·계약·청구·입금을 일관되게 연결하는 개념 데이터 모델', 'Asset One — Conceptual Data Model: Space, Leases, Billing &amp; Cash')}</h2>

  <div class="svg-wrap" style="margin:6pt 0 12pt;">
    <div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">Asset One · ${t(lang, '개념도', 'Diagram')}</div>${svgAssetOneDataModel(lang)}
  </div>

  <div class="g-3">
    <div class="rule-block">
      <div class="kicker">01 · ${t(lang, '보증금과 매출의 분리', 'DEPOSIT VS. REVENUE')}</div>
      <p class="compact-body">${t(lang, '부채 성격의 보증금과 반복 임대·관리비 매출을 원장에서 분리해 현금흐름 왜곡을 차단합니다.', 'Isolates refundable deposit liabilities from recurring rent/CAM revenue across ledgers.')}</p>
    </div>
    <div class="rule-block">
      <div class="kicker">02 · ${t(lang, 'OCR 해석과 규칙 계산 분리', 'OCR VS. RULE ENGINE')}</div>
      <p class="compact-body">${t(lang, '확률적 문서 OCR과 결정적 Python 청구 계산 엔진을 분리해 재무 정합성을 보호합니다.', 'Decouples probabilistic contract OCR from deterministic Python billing calculations.')}</p>
    </div>
    <div class="rule-block">
      <div class="kicker">03 · ${t(lang, '출처·기준일 추적', 'PROVENANCE &amp; AS-OF DATE')}</div>
      <p class="compact-body">${t(lang, '데이터 출처, 적용 기준일 및 변경 이력을 추적해 감사 가능성을 확보합니다.', 'Tracks data provenance, effective dates, and modification trails for auditability.')}</p>
    </div>
  </div>
  ${footer(6)}
</section>

<!-- PAGE 07 — ASSET ONE: SECURITY BOUNDARIES & REMOTE QA 38/38 (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#7198ff;"></span>P01 · Asset One</span>
    <span>03 / 03</span>
  </div>
  <h2 class="slide-title">${t(lang, 'Asset One — 이중 보안 경계, OCR 검토 게이트 및 원격 원장 QA 검증', 'Asset One — Dual Security Boundaries, OCR Review Gate &amp; Remote QA')}</h2>
  <p class="slide-sub">${t(lang, 'Next.js BFF → FastAPI JWT/JWKS → PostgreSQL RLS 계층으로 접근을 통제하고, 담당자 검토를 거쳐 계약을 원격 원장에 반영합니다.', 'Enforces access control across BFF, FastAPI JWT/JWKS, and Postgres RLS while gating contract writes behind human OCR review.')}</p>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">Asset One · ${t(lang, '개념도', 'Diagram')}</div>${svgAssetOneSecurityAndOcr(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-navy accent-top">
        <div class="kicker">VERIFIED REMOTE SUPABASE QA</div>
        <div style="display:flex;align-items:baseline;gap:10pt;margin:4pt 0 8pt;">
          <span style="font-size:30pt;font-weight:800;color:#ffffff;">38 / 38</span>
          <span class="mono" style="font-size:11pt;font-weight:700;color:#8fb0ff;">PASS · SYNTHETIC DATA</span>
        </div>
        <ul class="clean" style="font-size:11.4pt;">
          <li>${t(lang, '원격 Supabase 환경에서 Auth·BFF·JWT/JWKS·RLS 연계 검증', 'Verified Auth, BFF, JWT/JWKS &amp; RLS on remote Supabase')}</li>
          <li>${t(lang, '합성 계약서 OCR → 검토 → 등록 → 원격 원장 대사 확인', 'Validated OCR → review → contract write → remote ledger')}</li>
        </ul>
      </div>
      <div class="card-dark">
        <div class="kicker">${t(lang, '구현 완료 범위', 'IMPLEMENTED MVP SCOPE')}</div>
        <p class="compact-body">${t(lang, '자산·공간·계약·청구/입금 원장·CSV 대사·합성 OCR 구현 완료. Pre-DD 웹 및 상용 운영은 향후 단계.', 'Asset, space, lease, billing/receipt ledger, CSV reconciliation &amp; OCR MVP complete; Pre-DD web and commercial ops pending.')}</p>
      </div>
    </div>
  </div>
  ${footer(7)}
</section>

<!-- PAGE 08 — DARUDESK: PRODUCT VALUE & LIVE PRODUCT SCREENSHOT (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#26b6a6;"></span>P02 · DaruDesk</span>
    <span>01 / 03</span>
  </div>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div>
        <div class="part-tag">DARUDESK · BROWSER-BASED FILE PROCESSING</div>
        <h2 class="slide-title" style="font-size:26pt;">${t(lang, 'DaruDesk — 파일을 서버에 올리지 않고 즉시 처리하는 브라우저 문서 도구', 'DaruDesk — Privacy-Conscious File Processing Directly in the Browser')}</h2>
        <p class="body-text">${t(lang, '업무용 PDF·이미지를 외부 서버에 업로드해야 하는 보안 부담과 회원가입 번거로움을 없앴습니다. 브라우저 내부에서 이미지 8종·PDF 12종(총 20종)과 한/영 OCR을 즉시 실행합니다.', 'Eliminates remote upload exposure and account friction for everyday documents. Runs 20 image/PDF tools and KR/EN OCR directly inside local browser memory.')}</p>
      </div>

      <div class="card-navy">
        <div class="kicker">LIVE PUBLIC QA · CLOUDFLARE PAGES</div>
        <div class="mono" style="font-size:12pt;font-weight:700;color:#ffffff;margin-bottom:5pt;">https://darudesk.flairseed.com/</div>
        <ul class="clean" style="font-size:11.2pt;">
          <li>${t(lang, '국문·영문 46개 페이지 · 무가입·브라우저 로컬 실행 · HTTP 200 확인', '46 bilingual pages · no sign-up · local execution · HTTP 200 live')}</li>
          <li>${t(lang, 'QA 환경 운영 단계 (noindex 유지 · 회원가입/결제 전)', 'Public QA stage (noindex retained; pre-billing/commercial launch)')}</li>
        </ul>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:6pt;">
      ${
        daruShot
          ? `<div class="browser-frame">
              <div class="browser-bar">
                <span>● ● ● &nbsp; darudesk.flairseed.com${isKo ? '/' : '/en/'}</span>
                <span>LIVE QA CAPTURE</span>
              </div>
              <img src="${daruShot}" alt="DaruDesk Live Interface"/>
            </div>
            <p class="status-note" style="margin-top:2pt;">${t(lang, '실제 배포된 DaruDesk 공개 QA 화면 캡처 (테스트 데이터·개인정보 미포함)', 'Actual live capture of DaruDesk public QA interface (zero PII or private data).')}</p>`
          : ''
      }
    </div>
  </div>
  ${footer(8)}
</section>

<!-- PAGE 09 — DARUDESK: EXPLODED PDF LAYER & OCR DESIGN (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#26b6a6;"></span>P02 · DaruDesk</span>
    <span>02 / 03</span>
  </div>
  <h2 class="slide-title">${t(lang, 'DaruDesk — 원본 품질을 유지하는 비가시 OCR 텍스트 레이어와 안전 처리 정책', 'DaruDesk — Invisible OCR Text Layer &amp; Conservative Processing Guardrails')}</h2>
  <p class="slide-sub">${t(lang, 'PDF.js와 Tesseract 한/영 OCR을 결합해 원본 시각 품질을 그대로 보존한 검색 가능 PDF를 생성하고, 예측 가능한 상한으로 브라우저 안정성을 확보했습니다.', 'Combines PDF.js and Tesseract KR/EN OCR to output searchable PDFs without altering visual fidelity while keeping browser memory predictable.')}</p>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap svg-box-dark"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">DaruDesk · ${t(lang, '개념도', 'Diagram')}</div>${svgDaruDeskPdfLayers(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-navy accent-left">
        <div class="kicker">${t(lang, '핵심 설계 정책', 'CORE PROCESSING POLICIES')}</div>
        <ul class="clean" style="font-size:11.6pt;line-height:1.48;">
          <li><strong>${t(lang, '스마트 텍스트 스킵:', 'Smart Text Skip:')}</strong> ${t(lang, '기존 텍스트가 있는 페이지는 OCR을 건너뛰어 불필요한 연산 방지', 'Skips pages that already contain selectable text')}</li>
          <li><strong>${t(lang, '안정성 상한 설계:', 'Predictable Limits:')}</strong> ${t(lang, '파일당 최대 25 MiB · 200p · 작업당 OCR 최대 10p 제한으로 메모리 보호', 'Caps jobs at 25 MiB / 200 pages / 10 OCR pages to prevent browser crashes')}</li>
          <li><strong>${t(lang, '보수적 예외 처리:', 'Conservative Safety:')}</strong> ${t(lang, '암호화·전자서명·양식 PDF는 안전하게 거부 또는 제한 처리', 'Conservatively rejects encrypted, signed, and form-based PDFs')}</li>
        </ul>
      </div>
      <div class="card-dark">
        <p class="compact-body">${t(lang, '브라우저 로컬 처리는 서버 파일 전송 노출과 인프라 비용을 구조적으로 줄이는 설계입니다.', 'Browser-local execution structurally reduces file-transfer exposure and eliminates backend processing costs.')}</p>
      </div>
    </div>
  </div>
  ${footer(9)}
</section>

<!-- PAGE 10 — DARUDESK: 20-TOOL SUITE & KEY QA METRICS (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#26b6a6;"></span>P02 · DaruDesk</span>
    <span>03 / 03</span>
  </div>
  <h2 class="slide-title">${t(lang, 'DaruDesk — 20종 파일 처리 도구 구성 및 교차 브라우저 검증 핵심 지표', 'DaruDesk — 20-Tool Functional Suite &amp; Cross-Browser QA Highlights')}</h2>

  <div class="g-2" style="margin:6pt 0 12pt;">
    <div class="card-ivory accent-top">
      <div class="kicker">IMAGE SUITE · 8 TOOLS (BATCH + ZIP)</div>
      <div class="tool-grid">
        <div>01. ${t(lang, '포맷 변환', 'Format Convert')}</div><div>05. ${t(lang, '회전 · 반전', 'Rotate &amp; Flip')}</div>
        <div>02. ${t(lang, '압축 최적화', 'Compress')}</div><div>06. ${t(lang, '워터마크', 'Watermark')}</div>
        <div>03. ${t(lang, '크기 조정', 'Resize')}</div><div>07. ${t(lang, '한/영 이미지 OCR', 'KR/EN Image OCR')}</div>
        <div>04. ${t(lang, '자르기', 'Crop')}</div><div>08. ${t(lang, '일괄 처리 · ZIP', 'Batch &amp; ZIP')}</div>
      </div>
    </div>
    <div class="card-ivory accent-top">
      <div class="kicker">PDF SUITE · 12 TOOLS (46 BILINGUAL PAGES)</div>
      <div class="tool-grid">
        <div>01–02. ${t(lang, '병합 · 분할', 'Merge &amp; Split')}</div><div>07. ${t(lang, 'PDF → 이미지', 'PDF to Image')}</div>
        <div>03. ${t(lang, '페이지 순서 변경', 'Reorder Pages')}</div><div>08. ${t(lang, '이미지 → PDF', 'Images to PDF')}</div>
        <div>04–05. ${t(lang, '추출 · 삭제', 'Extract &amp; Delete')}</div><div>09–10. ${t(lang, '페이지 번호 · 압축', 'Numbers &amp; Compress')}</div>
        <div>06. ${t(lang, '페이지 회전', 'Rotate Pages')}</div><div>11–12. ${t(lang, '워터마크 · 검색 PDF OCR', 'Watermark &amp; OCR')}</div>
      </div>
    </div>
  </div>

  <div class="svg-wrap flex-1"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">DaruDesk · ${t(lang, '개념도', 'Diagram')}</div>${svgDaruDeskValidationMatrix(lang)}</div>
  ${footer(10)}
</section>

<!-- PAGE 11 — PITCH11: PRODUCT EXPERIENCE & SPATIAL SIMULATION (DEEP NAVY) -->
<section class="slide s-navy">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#70b980;"></span>P03 · PITCH11</span>
    <span>01 / 03</span>
  </div>
  <h2 class="slide-title">${t(lang, 'PITCH11 — 전술 선택과 경기장 공간 점유가 결과를 만드는 축구 시뮬레이션', 'PITCH11 — Tactical Football Simulation Driven by Pitch Space')}</h2>
  <p class="slide-sub">${t(lang, '20개 구단 리그·공격/수비 포메이션·선발 11+교체 5명·팀 훈련을 2D 경기장 좌표계와 결정론적 시뮬레이션 엔진으로 연결해, 단순 확률이 아닌 전술적 판단 경험을 제공합니다.', 'Connects 20-club league management, attack/defense shapes, 11+5 squad prep, and training to a zero-dependency 2D spatial engine where tactical decisions drive match flow.')}</p>

  <div class="svg-wrap flex-1"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">PITCH11 · ${t(lang, '개념도', 'Diagram')}</div>${svgPitch11Spatial(lang)}</div>
  ${footer(11)}
</section>

<!-- PAGE 12 — PITCH11: MATCH STATE MACHINE & MODULES (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#70b980;"></span>P03 · PITCH11</span>
    <span>02 / 03</span>
  </div>
  <h2 class="slide-title">${t(lang, 'PITCH11 — 결정론적 경기 상태 전이 루프와 단일 책임 모듈 구조', 'PITCH11 — Deterministic Match State Machine &amp; Modular Architecture')}</h2>
  <p class="slide-sub">${t(lang, '경기 준비, 시드 난수, 행동 계획·좌표 계산, 슈팅·심판 판정, 리그 집계를 독립 모듈로 분리해 Node.js 내장 테스트와 시즌 리허설을 자동화했습니다.', 'Separates preparation, seeded RNG, planner/geometry, shot/referee rules, and standings updates for reproducible Node.js testing and season rehearsal.')}</p>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">PITCH11 · ${t(lang, '개념도', 'Diagram')}</div>${svgPitch11StateMachine(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-ivory accent-top">
        <div class="kicker">CORE SIMULATION MODULES (ZERO NPM DEPS)</div>
        <ul class="clean" style="font-size:11.4pt;">
          <li><strong>Engine &amp; Offline Engine:</strong> ${t(lang, '경기 시뮬레이션 루프 및 오프라인 실행', 'Core match tick loop &amp; offline replay')}</li>
          <li><strong>Planner &amp; Geometry:</strong> ${t(lang, '행동 계획 및 2D 경기장 좌표 계산', 'Action planning &amp; pitch coordinates')}</li>
          <li><strong>Shot, Referee &amp; Clock:</strong> ${t(lang, '슈팅 처리, 규칙·심판 판정, 공유 시계', 'Shot resolution, rules &amp; shared clock')}</li>
          <li><strong>Deterministic Random:</strong> ${t(lang, '시드 기반 난수로 동일 입력 결과 재현', 'Seeded PRNG for reproducible runs')}</li>
        </ul>
      </div>
      <div class="card-navy">
        <div class="kicker">SEASON OPS &amp; BALANCE ANALYTICS</div>
        <ul class="clean" style="font-size:11.4pt;">
          <li><strong>League Schedule &amp; Match Prep:</strong> ${t(lang, '일정 생성·포메이션·선발/교체 구성', 'Fixture scheduling &amp; squad prep')}</li>
          <li><strong>Season Rehearsal &amp; Balance:</strong> ${t(lang, '합성 시즌 리허설 및 전술 균형 분석', 'Automated rehearsal &amp; tactical balance')}</li>
        </ul>
      </div>
    </div>
  </div>
  ${footer(12)}
</section>

<!-- PAGE 13 — PITCH11: ALPHA RUNTIME & SIMPLIFIED VERIFICATION SCOPE (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#70b980;"></span>P03 · PITCH11</span>
    <span>03 / 03</span>
  </div>
  <h2 class="slide-title">${t(lang, 'PITCH11 — Cloudflare Workers/D1 Alpha 격리와 검증 현황', 'PITCH11 — Protected Alpha Isolation &amp; Verification Highlights')}</h2>
  <p class="slide-sub">${t(lang, 'Cloudflare Access JWT로 보호된 Alpha 환경과 독립 연습 빌드를 분리해 공식 리그 상태와 연습 데이터를 안전하게 격리했습니다.', 'Isolates the Cloudflare Access JWT + D1 Alpha worker from the localStorage practice build to keep official fixtures and practice runs separate.')}</p>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">PITCH11 · ${t(lang, '개념도', 'Diagram')}</div>${svgPitch11Hierarchy(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-navy accent-left">
        <div class="kicker">01 · ${t(lang, '연습 리그 &amp; UI 검증', 'PRACTICE LEAGUE &amp; UI')}</div>
        <p class="compact-body">${t(lang, '8개 팀·56경기 BOT 연습 리그(localStorage 격리)와 20개 구단·190경기 리그 관리, 공격/수비 포메이션, 팀 훈련 UI를 각각 검증했습니다.', 'Verified an isolated 8-team/56-match BOT practice league alongside 20-club/190-fixture league management, formations, and training UI.')}</p>
      </div>
      <div class="card-dark accent-left">
        <div class="kicker">02 · ${t(lang, '현재 운영 단계', 'CURRENT STAGE')}</div>
        <p class="compact-body">${t(lang, '보호된 Alpha 및 연습 빌드 운영 단계. 28일 시즌 일부 Feature Flag 적용 중이며 Production D1 이전 및 상용 출시는 향후 단계입니다.', 'Protected Alpha &amp; practice build stage; 28-day season partially feature-flagged, with production D1 migration and commercial launch pending.')}</p>
      </div>
    </div>
  </div>
  ${footer(13)}
</section>

<!-- PAGE 14 — TWINE: PRODUCT PURPOSE & 1:1 PAIRING ACCESS CONTROL (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#b69be8;"></span>P04 · Twine</span>
    <span>01 / 02</span>
  </div>
  <h2 class="slide-title">${t(lang, 'Twine — 두 사람만의 프라이빗 대화·사진 공간을 지키는 모바일 메신저', 'Twine — Private Mobile Communication Built Exclusively for Two')}</h2>
  <p class="slide-sub">${t(lang, '다중 그룹 메신저의 피로감을 없애고 두 사람의 상호 승인 없이는 공간·데이터에 접근할 수 없도록 설계한 React Native/Expo 전용 메신저입니다.', 'Replaces noisy multi-group chat with a dedicated space for two—enforcing mutual pairing approval, 0-row pre-approval RLS isolation, and seamless session recovery.')}</p>

  <div class="g-2 flex-1">
    <div class="svg-wrap"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">Twine · ${t(lang, '개념도', 'Diagram')}</div>${svgTwinePairingRls(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-navy">
        <div class="kicker">MOBILE EXPERIENCE &amp; STACK</div>
        <div class="tag-row" style="margin:4pt 0 7pt;">
          <span class="tag tag-blue">React Native · Expo 57</span>
          <span class="tag">React 19 · TS</span>
          <span class="tag">Supabase Auth/RLS</span>
          <span class="tag">Realtime · Push · MLS</span>
        </div>
        <p class="compact-body">${t(lang, '모바일 단말(Native SecureStore)과 키보드 UX 대응을 포함해 재접속 시 기존 대화 이력을 안정적으로 복구합니다.', 'Built for native mobile UX with SecureStore persistence, Samsung keyboard tuning, and reliable history recovery on reconnect.')}</p>
      </div>
      <div class="card-ivory accent-left">
        <div class="kicker">${t(lang, '상호 승인 및 데이터 격리', 'MUTUAL APPROVAL &amp; ISOLATION')}</div>
        <ul class="clean" style="font-size:11.4pt;">
          <li>${t(lang, 'OTP 로그인 → 초대 생성 → 상대방 승인 완료 후 1:1 공간 활성화', 'OTP auth → invite → partner approval unlocks private couple space')}</li>
          <li>${t(lang, '승인 전 공간·멤버십 직접 조회 시 각 0행 반환 확인 (DEV 조건)', 'Verified 0-row return on pre-approval Space/Membership queries (DEV)')}</li>
          <li>${t(lang, 'PGlite RLS 테스트 및 Playwright 3종 모바일/데스크톱 해상도 검증', 'Validated via PGlite RLS tests and Playwright across 3 viewports')}</li>
        </ul>
      </div>
    </div>
  </div>
  ${footer(14)}
</section>

<!-- PAGE 15 — TWINE: MESSAGE DELIVERY SEQUENCE & COMPRESSED QA (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span style="font-size:14pt;font-weight:800;letter-spacing:0;"><span class="topbar-rule" style="background:#b69be8;"></span>P04 · Twine</span>
    <span>02 / 02</span>
  </div>
  <h2 class="slide-title">${t(lang, 'Twine — 메시지 전달 시퀀스, MLS 보안 경계 및 실기기 검증', 'Twine — Message Transport Sequence, MLS Boundary &amp; Device QA')}</h2>
  <p class="slide-sub">${t(lang, 'Foreground Realtime, 비동기 Push Worker(1분/5분) 및 MLS 보안 경계를 결합해 실시간성과 모바일 전달 신뢰성을 확보했습니다.', 'Combines Foreground Realtime, async Push workers (1m/5m), and an MLS security boundary for responsive mobile messaging.')}</p>

  <div class="svg-wrap" style="margin-bottom:12pt;"><div style="font-size:10pt;font-weight:700;line-height:1.15;margin-bottom:3pt;">Twine · ${t(lang, '개념도', 'Diagram')}</div>${svgTwineSequence(lang)}</div>

  <div class="g-3 flex-1">
    <div class="card-navy accent-top compact-card">
      <div class="kicker">01 · ${t(lang, '실기기 &amp; MLS 검증', 'DEVICE &amp; MLS QA')}</div>
      <p class="compact-body">${t(lang, '삼성 실기기↔에뮬레이터 MLS 초기 연결·양방향 송수신(이전 소스 기준), Android Push E2E 및 키보드 UI 검증.', 'Verified MLS handshake &amp; bidirectional messaging on Samsung device ↔ emulator (prior source) plus Android Push E2E.')}</p>
    </div>
    <div class="card-dark accent-top compact-card">
      <div class="kicker">02 · ${t(lang, '자동화 테스트', 'AUTOMATED QA')}</div>
      <p class="compact-body">${t(lang, '개발 브랜치 오프라인 CI 151/151 PASS(현재 main 전체와 구분), Playwright Mock 및 Push Backlog 3/3 처리 확인.', 'Branch offline CI 151/151 PASS (distinct from full current main), Playwright mocks &amp; initial push backlog 3/3.')}</p>
    </div>
    <div class="card-dark compact-card">
      <div class="kicker">03 · ${t(lang, '성숙도 단계', 'STAGE')}</div>
      <p class="compact-body">${t(lang, '핵심 모바일·보안 흐름 구현 및 실기기 검증 완료. 전체 RPC 보안 감사 및 상용 출시는 향후 단계.', 'Core mobile &amp; security flows validated on device; full RPC security audit and commercial launch pending.')}</p>
    </div>
  </div>
  ${footer(15)}
</section>

<!-- =========================================================================
     PART IV · CROSS-DOMAIN TECHNICAL CAPABILITIES
     ========================================================================= -->

<!-- PAGE 16 — SIMPLIFIED 6-PILLAR TECHNICAL CAPABILITY MATRIX (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART IV · CROSS-DOMAIN TECHNICAL CAPABILITIES</span>
    <span>EVIDENCE MATRIX</span>
  </div>
  <h2 class="slide-title">${t(lang, '제품 설계에서 보안·검증·배포까지 6대 핵심 기술 역량 근거', 'Six Core Engineering Capabilities Mapped to Verified Evidence')}</h2>
  <p class="slide-sub">${t(lang, '기업 플랫폼 기획과 4개 독립 소프트웨어 시스템 전반에 걸쳐 반복 검증된 아키텍처·데이터·보안·QA 역량입니다.', 'Core technical capabilities repeatedly verified across corporate platforms and four independent engineered systems.')}</p>

  <div class="svg-wrap flex-1">${svgCompetencyMatrix(lang)}</div>
  ${footer(16)}
</section>

<!-- =========================================================================
     PART V · CLOSING
     ========================================================================= -->

<!-- PAGE 17 — CLOSING & DEMO ACCESS (DEEP NAVY) -->
<section class="slide s-navy" style="justify-content:space-between;">
  <div class="cover-geo-1" style="opacity:0.32;"></div>

  <div class="topbar" style="z-index:2;">
    <span><span class="topbar-rule"></span>PART V · CLOSING &amp; DEMONSTRATION ACCESS</span>
    <span>17 / ${totalPages}</span>
  </div>

  <div style="z-index:2;max-width:255mm;">
    <div class="mono" style="font-size:11pt;font-weight:700;letter-spacing:0.12em;color:#8fb0ff;margin-bottom:10pt;">
      BUSINESS STRATEGY · PRODUCT ARCHITECTURE · VERIFIED EXECUTION
    </div>
    <h2 style="font-size:34pt;font-weight:800;line-height:1.2;color:#ffffff;margin-bottom:14pt;">
      ${t(lang, '사업의 언어로 문제를 정의하고,<br>시스템의 언어로 <span class="cobalt">끝까지 검증</span>합니다.', 'Defining problems in the language of business,<br>and <span class="cobalt">verifying systems</span> in the language of engineering.')}
    </h2>
    <p style="font-size:13.5pt;line-height:1.58;color:#dbe7ff;max-width:225mm;margin-bottom:18pt;">
      ${t(lang, '요청 시 실시간 제품 시연과 아키텍처 심층 리뷰를 제공합니다. 공개 QA 서비스는 아래 주소에서 바로 확인하실 수 있습니다.', 'Live product demonstrations and technical architecture reviews are available upon request. The public QA environment is directly accessible below.')}
    </p>

    <div class="g-3" style="max-width:255mm;">
      <div class="card-dark">
        <div class="kicker">LIVE PUBLIC QA</div>
        <div style="font-size:13.5pt;font-weight:700;color:#ffffff;margin-bottom:3pt;">DaruDesk</div>
        <div class="mono" style="font-size:10.5pt;color:#8fb0ff;">https://darudesk.flairseed.com/</div>
      </div>
      <div class="card-dark">
        <div class="kicker">LIVE DEMO ON REQUEST</div>
        <div style="font-size:13.5pt;font-weight:700;color:#ffffff;margin-bottom:3pt;">Asset One · PITCH11 · Twine</div>
        <div style="font-size:11pt;color:#cbd5e1;">${t(lang, '인증·접근 제한 환경 — 미팅 시 직접 시연', 'Access-controlled environments — live demo in meeting')}</div>
      </div>
      <div class="card-dark">
        <div class="kicker">CORPORATE PLATFORMS</div>
        <div style="font-size:13.5pt;font-weight:700;color:#ffffff;margin-bottom:3pt;">STO · KAPSULE</div>
        <div style="font-size:11pt;color:#cbd5e1;">${t(lang, '기업 재직 중 수행한 제품 전략·기획 사례', 'Corporate product strategy &amp; planning cases')}</div>
      </div>
    </div>
  </div>

  <div style="z-index:2;border-top:1px solid #2a4375;padding-top:12pt;display:flex;justify-content:space-between;align-items:flex-end;">
    <div>
      <div style="font-size:16pt;font-weight:800;color:#ffffff;">${esc(pick(data.meta.name, lang))} <span style="font-weight:500;color:#9bb8ff;margin-left:6pt;">${isKo ? 'Sue-Yeon Yun' : '윤수연'}</span></div>
      <div class="mono" style="font-size:10pt;color:#8fb0ff;margin-top:3pt;">${esc(contactLine(lang, edition, sub))}</div>
    </div>
    <div class="mono" style="font-size:9.5pt;color:#94a3b8;">17 / ${totalPages} · PRODUCT &amp; TECHNOLOGY PORTFOLIO</div>
  </div>
</section>

</body>
</html>`;
}
