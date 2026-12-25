'use strict';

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
  svgDaruDeskTopology,
  svgDaruDeskValidationMatrix,
  svgPitch11Hierarchy,
  svgPitch11Spatial,
  svgPitch11StateMachine,
  svgTwinePairingRls,
  svgTwineSequence
} from './tech-diagrams.mjs';

/**
 * Unified Product & Technology Portfolio (16:9 Landscape, 17 Editorial Pages)
 * Integrates Corporate Product & Platform Experience (Real Estate STO, Electronic Promissory Note STO, KAPSULE)
 * with Independent Product & Engineering Systems (Asset One, DaruDesk, PITCH11, Twine)
 * under the shared Editorial Design System (12–13.5pt body, 25pt titles, 38pt cover).
 */
export function buildProductTechPortfolioHtml(data, lang, edition, sub) {
  const isKo = lang === 'ko';
  const totalPages = 17;
  const getCase = (id) => data.cases.find((c) => c.id === id);
  const cv = (id, key) => esc(pick(getCase(id).sections[key], lang));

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
    .tag-light { background: #ffffff; border-color: #cbd5e1; color: #142850; }
    .status-note {
      font-size: 10.5pt;
      line-height: 1.44;
      color: #94a3b8;
      margin-top: 6pt;
    }
    .s-ivory .status-note { color: #526071; }
    .tool-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4.5pt 14pt;
      font-size: 11pt;
      color: #1e293b;
      margin-top: 6pt;
    }
    .svg-box-dark {
      background: #0b1528;
      border: 1px solid #263d6e;
      border-radius: 4px;
      padding: 8pt;
    }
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
    <h1 class="cover-title">${t(lang, '사업 전략을 제품 요구사항과<br><span class="cobalt">검증된 시스템</span>으로 구현합니다', 'Turning Business Strategy into<br><span class="cobalt">Products &amp; Verified Systems</span>')}</h1>
    <p class="cover-desc">
      ${t(
        lang,
        '기업 내 금융·플랫폼 제품 기획(부동산 STO · 전자어음 STO · KAPSULE)과 독립 소프트웨어 시스템 설계·구현(Asset One · DaruDesk · PITCH11 · Twine)을 통합한 Product & Technology 포트폴리오입니다.',
        'An integrated Product & Technology portfolio spanning corporate platform initiatives (Real Estate STO, Electronic Promissory Note STO, KAPSULE) and independent engineered systems (Asset One, DaruDesk, PITCH11, Twine).'
      )}
    </p>
    <div class="tag-row">
      <span class="tag tag-blue">CORPORATE PLATFORMS · STO · KAPSULE</span>
      <span class="tag">ASSET ONE · VERTICAL ERP</span>
      <span class="tag">DARUDESK · CLIENT COMPUTE</span>
      <span class="tag">PITCH11 · SIMULATION</span>
      <span class="tag">TWINE · MOBILE MESSENGER</span>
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

<!-- PAGE 02 — PART I: INTEGRATED PROFILE & PORTFOLIO MAP (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART I · PRODUCT &amp; TECHNOLOGY PROFILE</span>
    <span>CORPORATE + INDEPENDENT</span>
  </div>
  <h2 class="slide-title">${t(lang, '사업 기획과 시스템 구현을 하나의 의사결정 체계로 연결합니다', 'Connecting Commercial Structuring with Hands-On Systems Delivery')}</h2>
  <p class="slide-sub">
    ${t(
      lang,
      '기업 내 제품·플랫폼 기획 경험과 독립 개발 프로젝트의 아키텍처·데이터 모델·구현·검증 경험을 명확히 구분하되, 산업 문제를 실행 가능한 시스템으로 전환하는 일관된 역량을 제시합니다.',
      'Clearly distinguishes corporate product planning roles from independent hands-on engineering builds while demonstrating one cohesive capability: translating domain problems into architected, verified software.'
    )}
  </p>

  <div class="g-2 flex-1">
    <div class="card-ivory accent-top" style="padding:11pt 13pt;">
      <div class="kicker">PART II · CORPORATE PRODUCT &amp; PLATFORM EXPERIENCE</div>
      <h3 style="font-size:15pt;color:#142850;margin-bottom:7pt;">${t(lang, '기업 프로젝트: 사업모델 · 제품 전략 · MVP 추진', 'Corporate Initiatives: Business Model, Strategy &amp; MVP')}</h3>
      <ul class="clean" style="font-size:11pt;line-height:1.42;">
        <li><strong>${t(lang, '부동산 개발금융 STO (비유테크놀러지)', 'Real Estate STO (BU Technology)')}:</strong> ${t(lang, '개발단계 금융 병목 대응 사업모델, 신탁·증권사·예탁·유통 구조 설계, 프로토타입 개발 관리 및 법률 검토.', 'Development-stage financing model, trust/brokerage/registry architecture, prototype management, and legal review.')}</li>
        <li><strong>${t(lang, '전자어음 기반 STO (비유테크놀러지)', 'Electronic Promissory Note STO (BU Technology)')}:</strong> ${t(lang, '중소기업 전자어음 금융자산의 토큰증권화 사업모델 기획 및 타당성 검토.', 'Financial-asset tokenization business model planning and commercial feasibility review.')}</li>
        <li><strong>${t(lang, 'KAPSULE 플랫폼 (엠피코퍼레이션)', 'KAPSULE Platform (MP Corporation)')}:</strong> ${t(lang, '사업 피벗과 연계한 핵심 가설·MVP 범위 설정, UI/UX 기획 및 개발 추진 조율.', 'Business-pivot-aligned MVP scoping, UI/UX planning, and delivery coordination.')}</li>
      </ul>
    </div>

    <div class="card-navy accent-top" style="padding:11pt 13pt;">
      <div class="kicker">PART III · INDEPENDENT PRODUCT &amp; ENGINEERING SYSTEMS</div>
      <h3 style="font-size:15pt;color:#ffffff;margin-bottom:7pt;">${t(lang, '독립 개발 프로젝트: 아키텍처 · 데이터 모델 · 구현 · 검증', 'Independent Systems: Architecture, Data Models &amp; QA')}</h3>
      <ul class="clean" style="font-size:11pt;line-height:1.42;">
        <li><strong>Asset One:</strong> ${t(lang, '부동산 자산관리 Vertical ERP — 물리·법적·임대 공간 분리 모델, Next.js BFF + FastAPI + Postgres RLS, 합성 데이터 원격 QA 38/38 PASS.', 'Real estate Vertical ERP — decoupled spatial/legal/lease model, Next.js BFF + FastAPI + Postgres RLS, remote QA 38/38 PASS.')}</li>
        <li><strong>DaruDesk:</strong> ${t(lang, '브라우저 내부 이미지·PDF 20종 및 한/영 검색가능 OCR 플랫폼 — QA 배포(darudesk.flairseed.com), 3대 브라우저·Poppler 검증.', 'Browser-local 20-tool Image/PDF &amp; KR/EN OCR platform — live QA (darudesk.flairseed.com), 3-browser &amp; Poppler verified.')}</li>
        <li><strong>PITCH11:</strong> ${t(lang, '좌표·전술·상태 기반 결정론적 축구 시뮬레이션 엔진 — Zero-dep JS 코어, Cloudflare Workers/D1 Alpha 및 56경기 연습 리그 검증.', 'Deterministic football simulation engine — zero-dep JS core, Cloudflare Workers/D1 Alpha &amp; 56-match practice league.')}</li>
        <li><strong>Twine:</strong> ${t(lang, '1:1 커플 전용 모바일 메신저 — React Native/Expo, 승인 전 0행 RLS 격리, Realtime, Push 및 MLS 실기기 검증.', '1:1 private mobile messenger — React Native/Expo, 0-row pre-approval RLS, Realtime, Push &amp; MLS device tests.')}</li>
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
    <span><span class="topbar-rule"></span>PART II · CORPORATE PLATFORM — REAL ESTATE DEVELOPMENT FINANCE STO</span>
    <span>BU TECHNOLOGY</span>
  </div>
  <h2 class="slide-title">${t(lang, '개발단계 부동산 금융을 겨냥한 STO 거래구조 및 프로토타입 기획', 'Development-Stage Real Estate STO: Transaction Structure &amp; Prototype')}</h2>
  <p class="slide-sub" style="margin-bottom:10pt;">${cv('case-sto', 'judgment')}</p>

  <div class="svg-wrap" style="margin-bottom:10pt;">
    ${svgStoFlow(lang, true)}
  </div>

  <div class="g-3 flex-1">
    <div class="card-dark" style="padding:10pt 12pt;">
      <div class="kicker">${t(lang, '사업 기회 및 과제', 'OPPORTUNITY &amp; PROBLEM')}</div>
      <p class="body-text" style="font-size:11pt;line-height:1.44;">${cv('case-sto', 'problem')}</p>
    </div>
    <div class="card-dark" style="padding:10pt 12pt;">
      <div class="kicker">${t(lang, '제품 요구사항 및 프로토타입', 'PRODUCT REQUIREMENTS &amp; PROTOTYPE')}</div>
      <p class="body-text" style="font-size:11pt;line-height:1.44;">${cv('case-sto', 'execution')}</p>
    </div>
    <div class="card-dark accent-left" style="padding:10pt 12pt;">
      <div class="kicker">${t(lang, '규제 검토 및 단계 구분', 'REGULATORY REVIEW &amp; STAGE')}</div>
      <p class="body-text" style="font-size:11pt;line-height:1.44;">${t(lang, 'STO 가이드라인 발표 이전 법률 검토를 병행해 향후 사업화 요건을 점검했습니다.', 'Conducted legal review ahead of formal STO guidelines to prepare compliance requirements.')}</p>
      <p class="status-note" style="font-size:9.8pt;margin-top:5pt;">${cv('case-sto', 'limitations')}</p>
    </div>
  </div>
  ${footer(3)}
</section>

<!-- PAGE 04 — CORPORATE: ELECTRONIC PROMISSORY NOTE STO & KAPSULE (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART II · CORPORATE PLATFORMS — DIGITAL FINANCE &amp; KAPSULE</span>
    <span>BU TECHNOLOGY · MP CORP</span>
  </div>
  <h2 class="slide-title">${t(lang, '전자어음 STO 사업모델 기획 및 KAPSULE 사업 피벗·MVP 추진', 'Electronic Promissory Note STO &amp; KAPSULE Business-Pivot MVP')}</h2>
  <p class="slide-sub" style="margin-bottom:12pt;">${t(lang, '기업 내 신규 금융자산 사업모델 구조화와 사업 방향 전환에 맞춘 플랫폼 MVP 기획·실행 조율 경험입니다.', 'Structuring new financial-asset business models and aligning platform MVP planning with corporate business pivots.')}</p>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:10pt;">
      <div class="card-ivory accent-top" style="padding:10pt 13pt;">
        <div class="kicker">BU TECHNOLOGY · DIGITAL FINANCE</div>
        <h3 style="font-size:14.5pt;color:#142850;margin-bottom:5pt;">${t(lang, '전자어음 기반 토큰증권(STO) 사업 기획', 'Electronic Promissory Note STO')}</h3>
        <p class="body-text" style="font-size:11pt;line-height:1.44;">${t(lang, '비유테크놀러지에서 부동산 STO와 별도의 금융 신사업 트랙으로 중소기업 발행 전자어음의 토큰증권·분할유통 사업모델을 기획하고 사업화 타당성을 검토했습니다.', 'Planned an independent financial-asset tokenization track alongside real estate STO, structuring fractional electronic promissory note business models and commercial feasibility.')}</p>
      </div>

      <div class="card-navy" style="padding:10pt 13pt;">
        <div class="kicker">MP CORPORATION · CEO STAFF (2026.06–PRESENT)</div>
        <h3 style="font-size:14.5pt;color:#ffffff;margin-bottom:5pt;">${t(lang, 'KAPSULE — 사업 피벗 연계 제품 전략 및 MVP', 'KAPSULE — Pivot-Aligned Product Strategy &amp; MVP')}</h3>
        <p class="body-text" style="font-size:11pt;line-height:1.44;">${cv('case-kapsule', 'execution')}</p>
        <p class="status-note" style="color:#9bb8ff;font-size:9.8pt;margin-top:5pt;">${cv('case-kapsule', 'limitations')}</p>
      </div>
    </div>

    <div class="svg-wrap">${svgKapsulePivot(lang, false)}</div>
  </div>
  ${footer(4)}
</section>

<!-- =========================================================================
     PART III · INDEPENDENT PRODUCT & ENGINEERING PROJECTS
     ========================================================================= -->

<!-- PAGE 05 — ASSET ONE: DOMAIN & AXONOMETRIC CUTAWAY (DEEP NAVY) -->
<section class="slide s-navy">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · INDEPENDENT PROJECT 01 — ASSET ONE (VERTICAL ERP)</span>
    <span>DOMAIN &amp; SPATIAL MODEL</span>
  </div>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div>
        <div class="part-tag">ASSET ONE · REAL ESTATE INTELLIGENCE</div>
        <h2 class="slide-title" style="font-size:27pt;">${t(lang, '복잡한 부동산 운영 도메인의 데이터 모델과 업무 시스템 구현', 'Vertical ERP Modeling Non-1:1 Property &amp; Lease Structures')}</h2>
        <p class="body-text">${t(lang, '범용 ERP는 건물·소유권·임대계약을 1:1로 가정해 청구·보증금·수익률 정합성이 무너집니다. Asset One은 물리 건물, 법적 소유 단위, 실제 임대 공간을 구조적으로 분리한 Modular Monolith 플랫폼입니다.', 'Generic ERPs assume 1:1 links between buildings, ownership, and leases. Asset One separates physical space, legal ownership units, and leasable suites inside a Modular Monolith architecture.')}</p>
      </div>

      <div class="card-dark accent-left">
        <div class="kicker">ARCHITECTURE &amp; STACK</div>
        <div class="tag-row" style="margin-bottom:7pt;">
          <span class="tag tag-blue">Next.js (Web/BFF)</span>
          <span class="tag">FastAPI · Python</span>
          <span class="tag">PostgreSQL · Supabase</span>
          <span class="tag">JWT/JWKS · RLS</span>
        </div>
        <p class="status-note">${t(lang, '현재 상태: 합성 데이터 기반 웹 MVP 병합 완료 (Pre-DD 웹·PF 장기 모듈·상용 배포는 향후 과제)', 'Current Stage: Synthetic-data web MVP merged (Pre-DD, PF/development modules &amp; production launch pending)')}</p>
      </div>
    </div>

    <div class="svg-wrap svg-box-dark">
      ${svgAssetOneAxonometric(lang)}
    </div>
  </div>
  ${footer(5)}
</section>

<!-- PAGE 06 — ASSET ONE: CONCEPTUAL DATA MODEL (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · ASSET ONE — DATA MODELING &amp; ACCOUNTING INTEGRITY</span>
    <span>CONCEPTUAL DATA MODEL</span>
  </div>
  <h2 class="slide-title">${t(lang, '자산·계약·청구·입금·대사를 연결하는 개념 데이터 모델', 'Conceptual Data Model: Space, Leases, Billing &amp; Cash')}</h2>
  <p class="slide-sub">${t(lang, '업무 데이터와 재무 원장의 정합성을 유지하기 위해 보증금/매출 분리, 문서 해석/규칙 계산 분리 및 출처·기준일 추적 원칙을 적용했습니다.', 'Preserves operational-to-accounting integrity by decoupling deposits from revenue, OCR parsing from rule calculation, and tracking data provenance.')}</p>

  <div class="svg-wrap" style="margin-bottom:12pt;">
    ${svgAssetOneDataModel(lang)}
  </div>

  <div class="g-3 flex-1">
    <div class="rule-block">
      <div class="kicker">01 · ${t(lang, '보증금과 매출의 분리', 'DEPOSIT VS. REVENUE')}</div>
      <p class="body-text">${t(lang, '반환 의무 부채인 보증금과 반복 임대·관리비 매출을 원장에서 분리해 현금흐름 왜곡을 방지합니다.', 'Isolates security deposit liabilities from recurring rent/CAM revenue across billing and receipt ledgers.')}</p>
    </div>
    <div class="rule-block">
      <div class="kicker">02 · ${t(lang, 'OCR 해석과 규칙 계산 분리', 'PARSING VS. RULE ENGINE')}</div>
      <p class="body-text">${t(lang, '확률적 계약서 OCR 추출과 결정적 Python 청구 계산 엔진을 분리해 원장 수치의 신뢰성을 확보합니다.', 'Decouples probabilistic contract OCR from deterministic Python billing schedules to protect ledger accuracy.')}</p>
    </div>
    <div class="rule-block">
      <div class="kicker">03 · ${t(lang, '출처·기준일·이력 추적', 'PROVENANCE &amp; AUDIT')}</div>
      <p class="body-text">${t(lang, '데이터 출처, 적용 기준일(As-of Date), 계산 가정 및 변경 이력을 추적 가능한 구조로 설계했습니다.', 'Tracks provenance, effective as-of dates, explicit assumptions, and change trails across lease modifications.')}</p>
    </div>
  </div>
  ${footer(6)}
</section>

<!-- PAGE 07 — ASSET ONE: SECURITY BOUNDARIES, OCR GATE & QA 38/38 (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · ASSET ONE — SECURITY BOUNDARY, OCR PIPELINE &amp; REMOTE QA</span>
    <span>VERIFICATION</span>
  </div>
  <h2 class="slide-title">${t(lang, '이중 보안 경계, OCR 검토 게이트 및 원격 원장 QA 검증', 'Dual Security Boundaries, OCR Review Gate &amp; Remote QA')}</h2>
  <p class="slide-sub">${t(lang, 'Next.js BFF → FastAPI JWT/JWKS → PostgreSQL RLS 계층으로 접근을 통제하고, 담당자 검토를 거쳐 계약을 원격 원장에 반영합니다.', 'Enforces access control across BFF, FastAPI JWT/JWKS, and Postgres RLS while gating contract writes behind human OCR review.')}</p>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap">${svgAssetOneSecurityAndOcr(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:11pt;">
      <div class="card-navy accent-top">
        <div class="kicker">VERIFIED REMOTE SUPABASE QA</div>
        <div style="display:flex;align-items:baseline;gap:10pt;margin:3pt 0 6pt;">
          <span style="font-size:28pt;font-weight:800;color:#ffffff;">38 / 38</span>
          <span class="mono" style="font-size:10.5pt;font-weight:700;color:#8fb0ff;">PASS · SYNTHETIC DATA</span>
        </div>
        <ul class="clean">
          <li>${t(lang, '실제 Supabase 원격 환경에서 인증·BFF·JWT/JWKS·RLS 연계 검증', 'Verified Auth, BFF, JWT/JWKS &amp; RLS on remote Supabase')}</li>
          <li>${t(lang, '합성 계약서 OCR → 검토 → 계약 등록 → 원격 원장 대사 확인', 'Validated synthetic OCR → review → registration → remote ledger')}</li>
          <li>${t(lang, '합성 데이터 기반 테스트이며 QA 리소스 정리 완료', 'Synthetic dataset only; temporary QA resources cleaned up')}</li>
        </ul>
      </div>
      <div class="card-dark">
        <div class="kicker">${t(lang, '구현 범위 및 미완료 경계', 'IMPLEMENTED VS. PENDING')}</div>
        <p class="body-text">${t(lang, '자산·공간·계약·청구/입금·CSV 대사·합성 OCR 구현 완료. Pre-DD 웹, PF 모듈 및 상용 고객 운영은 미착수.', 'Core asset/lease/ledger/CSV/OCR MVP implemented; Pre-DD web, PF modules, and live commercial operations remain pending.')}</p>
      </div>
    </div>
  </div>
  ${footer(7)}
</section>

<!-- PAGE 08 — DARUDESK: CLIENT-SIDE ARCHITECTURE & QA DEPLOYMENT (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · INDEPENDENT PROJECT 02 — DARUDESK (BROWSER COMPUTING)</span>
    <span>CLIENT-SIDE ARCHITECTURE</span>
  </div>

  <div class="g-asym-l flex-1">
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div>
        <div class="part-tag">DARUDESK · ZERO-UPLOAD PLATFORM</div>
        <h2 class="slide-title" style="font-size:27pt;">${t(lang, '브라우저 내부 파일 처리와 사용자 데이터 보호 설계', 'Privacy-First, Zero-Upload Browser Document Platform')}</h2>
        <p class="body-text">${t(lang, '회원가입 없이 브라우저 메모리에서 이미지 8종·PDF 12종(총 20종)과 한/영 OCR을 즉시 실행합니다. 파일 업로드 전송 노출과 서버 연산·스토리지 비용을 아키텍처 수준에서 제거했습니다.', 'Executes 20 tools (8 Image + 12 PDF) and KR/EN OCR directly inside local browser memory without user sign-up, eliminating remote file uploads and server compute costs.')}</p>
      </div>

      <div class="card-navy">
        <div class="kicker">LIVE QA ENVIRONMENT</div>
        <div class="mono" style="font-size:12pt;font-weight:700;color:#ffffff;margin-bottom:5pt;">https://darudesk.flairseed.com/</div>
        <ul class="clean">
          <li>${t(lang, 'Cloudflare Pages QA 배포 (HTTP 200 확인 · noindex 유지)', 'Deployed to Cloudflare Pages QA (HTTP 200 verified · noindex)')}</li>
          <li>${t(lang, '국문·영문 46개 정적 페이지 · 회원가입/결제/상용 출시 전 단계', '46 bilingual static pages; pre-auth, pre-billing QA stage')}</li>
        </ul>
      </div>
    </div>

    <div class="svg-wrap">${svgDaruDeskTopology(lang)}</div>
  </div>
  ${footer(8)}
</section>

<!-- PAGE 09 — DARUDESK: EXPLODED PDF LAYER & GUARDRAILS (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · DARUDESK — DOCUMENT LAYERS &amp; OCR GUARDRAILS</span>
    <span>PDF &amp; OCR INTERNALS</span>
  </div>
  <h2 class="slide-title">${t(lang, '원본 시각 품질을 보존하는 비가시 OCR 텍스트 레이어와 안전 정책', 'Invisible OCR Text Layer &amp; Browser Memory Guardrails')}</h2>
  <p class="slide-sub">${t(lang, 'PDF.js 6.5.438 Legacy·CMap과 Tesseract 한/영 OCR을 결합해 원본을 유지한 검색 가능 PDF를 생성하고, 예측 가능한 상한과 보수적 거부 규칙으로 오류를 차단합니다.', 'Combines PDF.js 6.5.438 Legacy, CMap, and Tesseract KR/EN OCR to build searchable PDFs while enforcing deterministic limits and conservative rejection rules.')}</p>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap svg-box-dark">${svgDaruDeskPdfLayers(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:11pt;">
      <div class="card-navy accent-left">
        <div class="kicker">${t(lang, '확인된 처리 제한 및 정책', 'CONFIRMED GUARDRAILS &amp; POLICIES')}</div>
        <table class="dark-spec">
          <tr>
            <th>OCR LIMITS</th>
            <td>${t(lang, '파일 1개 · 최대 25 MiB · 최대 200p · 작업당 최대 10p', '1 file · ≤25 MiB · ≤200 pages · ≤10 OCR pages/job')}</td>
          </tr>
          <tr>
            <th>TEXT SKIP</th>
            <td>${t(lang, '기존 텍스트가 있는 페이지는 OCR 대상에서 자동 제외', 'Automatically skips pages that already have text')}</td>
          </tr>
          <tr>
            <th>CONSERVATIVE</th>
            <td>${t(lang, '암호화·전자서명·양식(Form) PDF는 보수적 처리 또는 거부', 'Conservatively rejects/restricts encrypted, signed &amp; form PDFs')}</td>
          </tr>
          <tr>
            <th>KNOWN LIMITS</th>
            <td>${t(lang, '혼재 페이지 부분 OCR 미지원 · Image→PDF 시 JPEG 재인코딩', 'No partial mixed-page OCR; JPEG re-encoding on Image→PDF')}</td>
          </tr>
        </table>
      </div>
      <div class="card-dark">
        <p class="body-text">${t(lang, '로컬 처리는 서버 전송 노출을 줄이는 설계이며, 악성 PDF의 완전 무해화를 보장하는 것으로 과장하지 않습니다.', 'Client-side execution minimizes server transfer exposure without claiming full malicious-PDF sanitization.')}</p>
      </div>
    </div>
  </div>
  ${footer(9)}
</section>

<!-- PAGE 10 — DARUDESK: 20-TOOL TAXONOMY & VALIDATION MATRIX (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · DARUDESK — 20-TOOL TAXONOMY &amp; CROSS-BROWSER QA</span>
    <span>VALIDATION MATRIX</span>
  </div>
  <h2 class="slide-title">${t(lang, '20종 파일 처리 도구 체계 및 교차 브라우저 검증 매트릭스', '20-Tool Functional Suite &amp; Multi-Layer Validation Matrix')}</h2>
  <p class="slide-sub">${t(lang, '이미지 8종과 PDF 12종(각 OCR 포함, 중복 집계 없음)을 단일 TypeScript 파이프라인으로 구성하고, 검증 성격별로 결과를 분리 관리합니다.', 'Organizes 8 Image and 12 PDF tools (20 total) under TypeScript, reporting unit, browser, Poppler, and dual-host checks separately without inflating totals.')}</p>

  <div class="g-2" style="margin-bottom:12pt;">
    <div class="card-ivory accent-top">
      <div class="kicker">IMAGE SUITE · 8 TOOLS (BATCH + ZIP)</div>
      <div class="tool-grid">
        <div>01. ${t(lang, '포맷 변환', 'Format Convert')}</div><div>05. ${t(lang, '회전 · 반전', 'Rotate &amp; Flip')}</div>
        <div>02. ${t(lang, '압축 최적화', 'Compress')}</div><div>06. ${t(lang, '텍스트·로고 워터마크', 'Watermark')}</div>
        <div>03. ${t(lang, '크기 조정', 'Resize')}</div><div>07. ${t(lang, '한/영 이미지 OCR', 'KR/EN Image OCR')}</div>
        <div>04. ${t(lang, '자르기', 'Crop')}</div><div>08. ${t(lang, '일괄 처리 · ZIP', 'Batch &amp; ZIP')}</div>
      </div>
    </div>
    <div class="card-ivory accent-top">
      <div class="kicker">PDF SUITE · 12 TOOLS (46 BILINGUAL PAGES)</div>
      <div class="tool-grid">
        <div>01–02. ${t(lang, '병합 · 분할', 'Merge &amp; Split')}</div><div>07. ${t(lang, 'PDF → JPG/PNG', 'PDF to Image')}</div>
        <div>03. ${t(lang, '페이지 순서 변경', 'Reorder Pages')}</div><div>08. ${t(lang, '이미지 → PDF', 'Images to PDF')}</div>
        <div>04–05. ${t(lang, '추출 · 삭제', 'Extract &amp; Delete')}</div><div>09–10. ${t(lang, '페이지 번호 · 압축', 'Numbers &amp; Compress')}</div>
        <div>06. ${t(lang, '페이지 회전', 'Rotate Pages')}</div><div>11–12. ${t(lang, '워터마크 · 검색 PDF OCR', 'Watermark &amp; OCR')}</div>
      </div>
    </div>
  </div>

  <div class="svg-wrap flex-1">${svgDaruDeskValidationMatrix(lang)}</div>
  ${footer(10)}
</section>

<!-- PAGE 11 — PITCH11: SPATIAL COORDINATE MODEL (DEEP NAVY) -->
<section class="slide s-navy">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · INDEPENDENT PROJECT 03 — PITCH11 (SIMULATION ENGINE)</span>
    <span>SPATIAL MODELING</span>
  </div>
  <h2 class="slide-title">${t(lang, 'PITCH11 — 좌표·전술·상태 기반 결정론적 축구 시뮬레이션', 'PITCH11 — Spatial &amp; State-Driven Football Simulation')}</h2>
  <p class="slide-sub">${t(lang, '외부 npm 의존성 없는 JavaScript 코어 엔진으로 경기장 2D 좌표계, 선수 상태, 공격/수비 포메이션, 심판 규칙 및 리그 일정을 통합 설계했습니다.', 'Zero-dependency JavaScript core engine integrating 2D pitch coordinates, player states, attacking/defensive shapes, referee rules, and league schedules.')}</p>

  <div class="svg-wrap flex-1">${svgPitch11Spatial(lang)}</div>
  ${footer(11)}
</section>

<!-- PAGE 12 — PITCH11: MATCH STATE MACHINE & MODULES (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · PITCH11 — MATCH STATE MACHINE &amp; MODULAR ENGINE</span>
    <span>STATE TRANSITIONS</span>
  </div>
  <h2 class="slide-title">${t(lang, '결정론적 경기 상태 전이 루프와 단일 책임 모듈 구조', 'Deterministic Match State Machine &amp; Modular Architecture')}</h2>
  <p class="slide-sub">${t(lang, '경기 준비, 시드 난수, 행동 계획·좌표 계산, 슈팅·심판 판정, 리그 집계를 독립 모듈로 분리해 Node.js 내장 테스트와 시즌 리허설을 자동화했습니다.', 'Separates preparation, seeded RNG, planner/geometry, shot/referee rules, and standings updates for reproducible Node.js testing and season rehearsal.')}</p>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap">${svgPitch11StateMachine(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-ivory accent-top">
        <div class="kicker">CORE SIMULATION MODULES (ZERO NPM DEPS)</div>
        <ul class="clean">
          <li><strong>Engine &amp; Offline Engine:</strong> ${t(lang, '경기 시뮬레이션 루프 및 오프라인 실행', 'Core match tick loop &amp; offline replay')}</li>
          <li><strong>Planner &amp; Geometry:</strong> ${t(lang, '행동 계획 및 2D 경기장 좌표 계산', 'Action planning &amp; pitch coordinates')}</li>
          <li><strong>Shot, Referee &amp; Clock:</strong> ${t(lang, '슈팅 처리, 규칙·심판 판정, 공유 시계', 'Shot resolution, rules &amp; shared clock')}</li>
          <li><strong>Deterministic Random:</strong> ${t(lang, '시드 기반 난수로 동일 입력 결과 재현', 'Seeded PRNG for reproducible runs')}</li>
        </ul>
      </div>
      <div class="card-navy">
        <div class="kicker">SEASON OPS &amp; BALANCE ANALYTICS</div>
        <ul class="clean">
          <li><strong>League Schedule &amp; Match Prep:</strong> ${t(lang, '일정 생성·포메이션·선발/교체 구성', 'Fixture scheduling &amp; squad prep')}</li>
          <li><strong>Season Rehearsal &amp; Tactical Report:</strong> ${t(lang, '합성 시즌 리허설 및 전술 균형 분석', 'Automated rehearsal &amp; tactical balance')}</li>
        </ul>
      </div>
    </div>
  </div>
  ${footer(12)}
</section>

<!-- PAGE 13 — PITCH11: SEASON HIERARCHY & ALPHA ISOLATION (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · PITCH11 — SEASON HIERARCHY &amp; ALPHA RUNTIME ISOLATION</span>
    <span>ALPHA &amp; SCOPE</span>
  </div>
  <h2 class="slide-title">${t(lang, 'Cloudflare Workers/D1 Alpha 격리와 검증 범위 분리', 'Protected Alpha Isolation &amp; Separated Verification Scope')}</h2>
  <p class="slide-sub">${t(lang, 'Cloudflare Access JWT로 보호된 Alpha 환경과 독립 연습 빌드를 분리하고, UI 확인 기능·BOT 연습 리그·미배포 항목을 구분합니다.', 'Separates the Cloudflare Access JWT + D1 Alpha worker from the localStorage practice build, distinguishing UI observations from pending production steps.')}</p>

  <div class="g-asym-r flex-1">
    <div class="svg-wrap">${svgPitch11Hierarchy(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:11pt;">
      <div class="card-navy accent-left">
        <div class="kicker">01 · ${t(lang, '독립 BOT 연습 리그 검증', 'BOT PRACTICE LEAGUE')}</div>
        <p class="body-text">${t(lang, '8개 팀·56경기 규모를 localStorage 기반 별도 환경에서 검증했으며 공식 경기 기록과 완전히 격리됩니다.', 'Verified 8 teams / 56 matches in an isolated localStorage practice build separated from official fixtures.')}</p>
      </div>
      <div class="card-dark accent-left">
        <div class="kicker">02 · ${t(lang, '브라우저 UI 관찰 범위 (별도)', 'OBSERVED UI SCOPE')}</div>
        <p class="body-text">${t(lang, '20개 구단 리그 관리, 190/190 경기 진행, 공격/수비 포메이션, 선발 11+교체 5명, 팀 훈련 및 시즌 진행 UI 확인.', 'Observed 20-club league UI, 190/190 fixtures, attack/defense shapes, 11+5 squad, training &amp; season progression.')}</p>
      </div>
      <div class="card-dark">
        <div class="kicker">03 · ${t(lang, '현재 성숙도 경계', 'MATURITY BOUNDARY')}</div>
        <p class="body-text">${t(lang, '28일 시즌 일부 Feature Flag 상태 · Production D1 Migration/Secret 및 상용 운영 미완료.', '28-day season partially feature-flagged; production D1 migration/secrets and commercial launch pending.')}</p>
      </div>
    </div>
  </div>
  ${footer(13)}
</section>

<!-- PAGE 14 — TWINE: 1:1 PAIRING & RLS ACCESS CONTROL (IVORY) -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · INDEPENDENT PROJECT 04 — TWINE (MOBILE MESSENGER)</span>
    <span>PAIRING &amp; RLS</span>
  </div>
  <h2 class="slide-title">${t(lang, 'Twine — 1:1 연결 승인 및 PostgreSQL RLS 기반 데이터 격리', 'Twine — 1:1 Mutual Approval &amp; PostgreSQL RLS Isolation')}</h2>
  <p class="slide-sub">${t(lang, '두 사람의 관계를 중심으로 승인 이전 공간·멤버십 데이터 비노출(0행 반환)과 모바일 세션 복구를 설계한 React Native/Expo 메신저입니다.', 'A two-user React Native/Expo messenger built around mutual pairing approval, verified 0-row pre-approval RLS blocking, and resilient session recovery.')}</p>

  <div class="g-2 flex-1">
    <div class="svg-wrap">${svgTwinePairingRls(lang)}</div>
    <div style="display:flex;flex-direction:column;gap:12pt;">
      <div class="card-navy">
        <div class="kicker">MOBILE &amp; BACKEND ARCHITECTURE</div>
        <div class="tag-row" style="margin:4pt 0 7pt;">
          <span class="tag tag-blue">React Native · Expo 57</span>
          <span class="tag">React 19 · TS</span>
          <span class="tag">Supabase Auth/RLS</span>
          <span class="tag">Realtime · Expo Push</span>
          <span class="tag">SecureStore · MLS</span>
        </div>
        <p class="body-text">${t(lang, '네이티브 모바일은 Native SecureStore, 웹 미리보기는 localStorage를 사용합니다.', 'Uses Native SecureStore on mobile devices and localStorage in web preview mode.')}</p>
      </div>
      <div class="card-ivory accent-left">
        <div class="kicker">${t(lang, '접근제어 및 인증 구현', 'AUTH &amp; ACCESS CONTROL')}</div>
        <ul class="clean">
          <li>${t(lang, 'OTP 인증 → 초대 생성 → 상대방 승인 완료 후 전용 커플 공간 활성화', 'OTP login → invitation → mutual approval unlocks private couple space')}</li>
          <li>${t(lang, '승인 전 요청자 직접 조회 시 공간·멤버십 각 0행 반환 확인 (DEV 조건)', 'Direct Space/Membership query pre-approval returns 0 rows each (DEV check)')}</li>
          <li>${t(lang, 'PGlite 격리 Migration·RLS 테스트 및 Playwright 3종 해상도(390×844·320×568·1280×800) 검증', 'PGlite isolated RLS tests &amp; Playwright mock flows across 3 viewports')}</li>
        </ul>
      </div>
    </div>
  </div>
  ${footer(14)}
</section>

<!-- PAGE 15 — TWINE: MESSAGE DELIVERY SEQUENCE & MLS BOUNDARY (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART III · TWINE — MESSAGE TRANSPORT, MLS BOUNDARY &amp; DEVICE QA</span>
    <span>SEQUENCE &amp; VERIFICATION</span>
  </div>
  <h2 class="slide-title">${t(lang, '메시지 전달 시퀀스, MLS 보안 경계 및 실기기 검증', 'Message Transport Sequence, MLS Boundary &amp; Device QA')}</h2>
  <p class="slide-sub">${t(lang, 'Foreground Realtime, 비동기 Push Worker(1분/5분) 및 MLS 보안 계층을 결합하고, 실기기·브랜치 CI 검증 결과를 기준별로 구분합니다.', 'Combines Foreground Realtime, async Push workers (1m/5m), and an MLS security boundary with separated real-device and branch CI evidence.')}</p>

  <div class="svg-wrap" style="margin-bottom:12pt;">${svgTwineSequence(lang)}</div>

  <div class="g-3 flex-1">
    <div class="card-navy accent-top">
      <div class="kicker">01 · ${t(lang, '실기기 &amp; MLS 검증', 'DEVICE &amp; MLS QA')}</div>
      <p class="body-text">${t(lang, '삼성 실기기↔에뮬레이터 MLS 초기 연결·양방향 송수신(이전 소스 기준), Android Push E2E 및 삼성 키보드 UI 확인.', 'Samsung device ↔ emulator MLS handshake &amp; bidirectional messaging (prior source), Android Push E2E &amp; keyboard UI.')}</p>
    </div>
    <div class="card-dark accent-top">
      <div class="kicker">02 · ${t(lang, '자동화 테스트 범위', 'AUTOMATED QA')}</div>
      <p class="body-text">${t(lang, '개발 브랜치 오프라인 CI 151/151 PASS(현재 main 전체와 구분), Playwright Mock 및 Push Backlog 3/3 처리 확인.', 'Branch offline CI 151/151 PASS (distinct from full current main), Playwright mocks &amp; initial push backlog 3/3.')}</p>
    </div>
    <div class="card-dark">
      <div class="kicker">03 · ${t(lang, '검증 한계 및 미완료', 'LIMITATIONS')}</div>
      <p class="body-text">${t(lang, 'Expo Receipt ≠ 단말 화면 표시 보장. 전체 RPC 보안 감사, 장기 안정성, 복구 체계 및 상용 출시는 미완료.', 'Expo Receipt ≠ guaranteed on-screen display. Full RPC audit, long-term stability, DR &amp; commercial launch pending.')}</p>
    </div>
  </div>
  ${footer(15)}
</section>

<!-- =========================================================================
     PART IV · CROSS-DOMAIN TECHNICAL CAPABILITIES
     ========================================================================= -->

<!-- PAGE 16 — 12-COMPETENCY EVIDENCE MATRIX (CHARCOAL) -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PART IV · CROSS-DOMAIN TECHNICAL CAPABILITIES</span>
    <span>EVIDENCE MATRIX</span>
  </div>
  <h2 class="slide-title">${t(lang, '제품 설계에서 보안·검증·배포까지 12대 기술 역량 근거 매트릭스', 'Cross-Domain Engineering Capabilities Mapped to Project Evidence')}</h2>
  <p class="slide-sub">${t(lang, 'Product Architecture · Data Modeling · System Integration · Security & Access Control · Testing & Verification · Deployment & Operations 역량을 실제 구현 근거로 연결합니다.', 'Connects Product Architecture, Data Modeling, System Integration, Security & Access Control, Testing & Verification, and Deployment to concrete system evidence.')}</p>

  <div class="svg-wrap flex-1">${svgCompetencyMatrix(lang)}</div>
  ${footer(16)}
</section>

<!-- =========================================================================
     PART V · CLOSING
     ========================================================================= -->

<!-- PAGE 17 — CLOSING (DEEP NAVY) -->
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
      ${t(lang, '기업 내 금융·플랫폼 기획 경험과 독립 소프트웨어 시스템 구현·검증 역량을 결합해, 전략과 기술 사이의 의사결정 공백을 메웁니다. 요청 시 실시간 제품 시연과 기술 아키텍처 심층 리뷰를 제공합니다.', 'Bridging the decision gap between business strategy and technical execution across corporate platforms and independent systems. Live demonstrations and architecture reviews are available upon request.')}
    </p>

    <div class="g-3" style="max-width:255mm;">
      <div class="card-dark">
        <div class="kicker">LIVE QA ACCESS</div>
        <div style="font-size:13pt;font-weight:700;color:#ffffff;margin-bottom:3pt;">DaruDesk</div>
        <div class="mono" style="font-size:10pt;color:#8fb0ff;">https://darudesk.flairseed.com/</div>
      </div>
      <div class="card-dark">
        <div class="kicker">PRIVATE DEMONSTRATION</div>
        <div style="font-size:13pt;font-weight:700;color:#ffffff;margin-bottom:3pt;">Asset One · PITCH11 · Twine</div>
        <div style="font-size:10.8pt;color:#cbd5e1;">${t(lang, '인증·접근 제한 환경 — 미팅 시 직접 시연', 'Access-controlled environments — live demo on request')}</div>
      </div>
      <div class="card-dark">
        <div class="kicker">CORPORATE PLATFORMS</div>
        <div style="font-size:13pt;font-weight:700;color:#ffffff;margin-bottom:3pt;">STO · KAPSULE</div>
        <div style="font-size:10.8pt;color:#cbd5e1;">${t(lang, '기업 재직 중 수행한 제품 전략·기획 범위', 'Corporate product strategy &amp; planning scope')}</div>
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
