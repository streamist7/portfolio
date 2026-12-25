import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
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
} from './diagrams.mjs';

const t = (lang, ko, en) => (lang === 'ko' ? ko : en);

const CSS = `
  @page { size: 338.67mm 190.5mm; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #161b24;
    font-family: "Noto Sans CJK KR", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, -apple-system, sans-serif;
    word-break: keep-all;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .mono { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; }

  /* 16:9 Exact Slide Canvas: 1280px x 720px at 96dpi (= 338.67mm x 190.5mm) */
  .slide {
    width: 1280px;
    height: 720px;
    padding: 40px 56px 46px;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    page-break-after: always;
    break-after: page;
  }
  .slide:last-child { page-break-after: auto; break-after: auto; }

  /* Theme Surfaces (Zero Green!) */
  .s-dark {
    background-color: #161b24;
    background-image:
      linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px);
    background-size: 64px 64px;
    color: #f1f5f9;
  }
  .s-navy {
    background: linear-gradient(135deg, #0c1b36 0%, #13284f 100%);
    color: #f1f5f9;
  }
  .s-ivory {
    background: #f6f4ee;
    color: #142033;
  }

  /* Running Header & Footer */
  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.12em;
    margin-bottom: 14px;
  }
  .s-dark .topbar, .s-navy .topbar { color: #8fb0ff; }
  .s-ivory .topbar { color: #1d43a8; }
  .topbar-rule {
    display: inline-block;
    width: 24px;
    height: 2px;
    background: #2451d8;
    vertical-align: middle;
    margin-right: 10px;
  }

  .footer {
    position: absolute;
    left: 56px;
    right: 56px;
    bottom: 18px;
    padding-top: 8px;
    border-top: 1px solid rgba(148,163,184,0.28);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10px;
    letter-spacing: 0.04em;
  }
  .s-dark .footer, .s-navy .footer { color: #8a99b2; border-color: rgba(148,163,184,0.2); }
  .s-ivory .footer { color: #526071; border-color: #d2d7df; }

  /* Typography */
  h1, h2, h3, h4, p { margin: 0; }
  h2.slide-title {
    font-size: 27px;
    font-weight: 800;
    line-height: 1.24;
    letter-spacing: -0.025em;
    margin-bottom: 6px;
  }
  .s-dark h2.slide-title, .s-navy h2.slide-title { color: #ffffff; }
  .s-ivory h2.slide-title { color: #0f213d; }

  .slide-sub {
    font-size: 13.5px;
    line-height: 1.55;
    margin-bottom: 18px;
    max-width: 980px;
  }
  .s-dark .slide-sub, .s-navy .slide-sub { color: #b9c8e0; }
  .s-ivory .slide-sub { color: #475569; }

  .cobalt { color: #4c76f6; }
  .s-ivory .cobalt { color: #2451d8; }

  /* Reusable Structural Elements */
  .pill-row { display: flex; flex-wrap: wrap; gap: 7px; }
  .pill {
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    font-size: 10px;
    font-weight: 700;
    padding: 4px 9px;
    border-radius: 3px;
    letter-spacing: 0.04em;
  }
  .pill-dark { background: #1e283b; border: 1px solid #354769; color: #dbe7ff; }
  .pill-cobalt { background: #2451d8; color: #ffffff; }
  .pill-light { background: #ffffff; border: 1px solid #cbd5e1; color: #142850; }

  .card-ivory {
    background: #ffffff;
    border: 1px solid #cfd5de;
    border-radius: 4px;
    padding: 15px 17px;
  }
  .card-dark {
    background: #1d2536;
    border: 1px solid #2e3d57;
    border-radius: 4px;
    padding: 15px 17px;
  }
  .card-navy {
    background: #0f213d;
    border: 1px solid #264273;
    border-radius: 4px;
    padding: 15px 17px;
    color: #ffffff;
  }
  .card-navy .kicker { color: #8fb0ff !important; }
  .card-navy p, .card-navy ul.clean li { color: #dbe7ff !important; }
  .card-navy strong { color: #ffffff !important; }
  .card-accent { border-top: 3px solid #2451d8; }
  .card-left { border-left: 4px solid #2451d8; }

  .kicker {
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #2451d8;
    margin-bottom: 6px;
    text-transform: uppercase;
  }
  .s-dark .kicker, .s-navy .kicker { color: #8fb0ff; }

  .body-text { font-size: 12.2px; line-height: 1.56; }
  .s-dark .body-text, .s-navy .body-text { color: #cbd5e1; }
  .s-ivory .body-text { color: #334155; }

  ul.clean { margin: 6px 0 0; padding-left: 16px; }
  ul.clean li { font-size: 11.8px; line-height: 1.52; margin-bottom: 5px; }
  .s-dark ul.clean li, .s-navy ul.clean li { color: #cbd5e1; }
  .s-ivory ul.clean li { color: #334155; }

  .svg-wrap { display: flex; align-items: center; justify-content: center; }
  .svg-wrap svg { max-width: 100%; max-height: 100%; height: auto; display: block; }

  /* Cover Accent Geometry (Inspired by Strategy Portfolio) */
  .cover-geo-1 {
    position: absolute;
    right: -40px;
    top: -50px;
    width: 310px;
    height: 310px;
    background: #2451d8;
    transform: rotate(-11deg);
  }
  .cover-geo-2 {
    position: absolute;
    right: 175px;
    top: 155px;
    width: 165px;
    height: 165px;
    border: 2px solid #4c76f6;
    transform: rotate(-11deg);
  }

  /* Grids */
  .g-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
  .g-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .g-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
  .g-asym-l { display: grid; grid-template-columns: 0.88fr 1.12fr; gap: 24px; }
  .g-asym-r { display: grid; grid-template-columns: 1.16fr 0.84fr; gap: 24px; }
  .flex-1 { flex: 1; min-height: 0; }

  /* Comparison Table */
  table.matrix {
    width: 100%;
    border-collapse: collapse;
    font-size: 11.5px;
    background: #ffffff;
    border: 1px solid #cfd5de;
  }
  table.matrix th {
    background: #0f213d;
    color: #ffffff;
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    font-size: 10px;
    letter-spacing: 0.08em;
    text-align: left;
    padding: 10px 12px;
    border-right: 1px solid #264273;
  }
  table.matrix td {
    padding: 10px 12px;
    border-top: 1px solid #dce1e8;
    border-right: 1px solid #e5e9f0;
    vertical-align: top;
    line-height: 1.48;
    color: #1e293b;
  }
  table.matrix tr:nth-child(even) td { background: #f8f9fb; }
  table.matrix td.dim {
    font-weight: 700;
    color: #0f213d;
    background: #eef2f8 !important;
    width: 14%;
  }

  /* Spec Table (Dark) */
  table.dark-spec {
    width: 100%;
    border-collapse: collapse;
    font-size: 11.5px;
  }
  table.dark-spec tr { border-bottom: 1px solid #2b3952; }
  table.dark-spec th {
    text-align: left;
    padding: 8px 10px 8px 0;
    color: #8fb0ff;
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    font-size: 10px;
    width: 38%;
    vertical-align: top;
  }
  table.dark-spec td {
    padding: 8px 0;
    color: #e2e8f0;
    line-height: 1.45;
  }
`;

function footer(lang, num) {
  return `<div class="footer">
    <span>${t(lang, '윤수연 · Sue-Yeon Yun — Engineering &amp; Technology Portfolio', 'Sue-Yeon Yun — Engineering &amp; Technology Portfolio')}</span>
    <span class="mono">${String(num).padStart(2, '0')} / 16</span>
  </div>`;
}

function buildHtml(lang) {
  const isKo = lang === 'ko';
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>Sue-Yeon Yun — Engineering &amp; Technology Portfolio (${lang.toUpperCase()})</title>
  <style>${CSS}</style>
</head>
<body>

<!-- =========================================================================
     PAGE 01 — COVER (DARK CHARCOAL ARCHITECTURAL GRID)
     ========================================================================= -->
<section class="slide s-dark" style="justify-content:space-between;">
  <div class="cover-geo-1"></div>
  <div class="cover-geo-2"></div>

  <div class="topbar" style="z-index:2;">
    <span><span class="topbar-rule"></span>ENGINEERING &amp; TECHNOLOGY PORTFOLIO · 2026</span>
    <span>01 / 16</span>
  </div>

  <div style="z-index:2;max-width:860px;margin-top:20px;">
    <div class="mono" style="font-size:12px;font-weight:700;letter-spacing:0.14em;color:#6c93ff;margin-bottom:14px;">
      FROM BUSINESS STRATEGY TO TECHNICAL IMPLEMENTATION
    </div>
    <h1 style="font-size:48px;font-weight:800;line-height:1.15;letter-spacing:-0.03em;color:#ffffff;margin-bottom:18px;">
      ${t(lang, '산업의 복잡한 문제를<br><span class="cobalt">시스템과 실행 코드</span>로 구현합니다', 'Translating Complex Industry<br>Problems into <span class="cobalt">Verified Systems</span>')}
    </h1>
    <p style="font-size:15.5px;line-height:1.68;color:#cbd5e1;max-width:740px;margin-bottom:26px;">
      ${t(
        lang,
        '경영·전략기획·사업개발·부동산 개발 경험을 바탕으로 요구사항 정의, 도메인 데이터 모델링, 시스템 아키텍처 설계, 풀스택 구현 및 자동화 검증까지 직접 수행한 독립 엔지니어링 포트폴리오입니다.',
        'An independent engineering portfolio demonstrating how domain leadership across corporate strategy, real estate, and operations translates into requirements engineering, data modeling, system architecture, full-stack implementation, and rigorous verification.'
      )}
    </p>
    <div class="pill-row">
      <span class="pill pill-cobalt">ASSET ONE · VERTICAL ERP</span>
      <span class="pill pill-dark">DARUDESK · CLIENT-SIDE COMPUTING</span>
      <span class="pill pill-dark">PITCH11 · DETERMINISTIC SIMULATION</span>
      <span class="pill pill-dark">TWINE · PRIVATE MOBILE MESSENGER</span>
    </div>
  </div>

  <div style="z-index:2;display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid #2b384f;padding-top:18px;">
    <div>
      <div style="font-size:18px;font-weight:800;color:#ffffff;">윤수연 <span style="font-weight:500;color:#94a3b8;margin-left:6px;">Sue-Yeon Yun</span></div>
      <div class="mono" style="font-size:11px;color:#8fb0ff;margin-top:4px;">linkedin.com/in/streamist  ·  streamist7.github.io/portfolio</div>
    </div>
    <div style="text-align:right;max-width:440px;font-size:10.5px;color:#94a3b8;line-height:1.5;">
      ${t(
        lang,
        '※ 본 문서는 독립 개발 프로젝트의 기술 설계·구현·검증 기록이며, 기업 재직 중 수행한 경영·전략 경력과 명확히 구분됩니다.',
        'Scope Note: Documents independent engineering projects separately from corporate executive, strategy, and business development tenures.'
      )}
    </div>
  </div>
</section>

<!-- =========================================================================
     PAGE 02 — EXECUTIVE ENGINEERING THESIS & 4-PROJECT PORTFOLIO OVERVIEW (IVORY)
     ========================================================================= -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>02 · ENGINEERING THESIS &amp; PORTFOLIO ARCHITECTURE</span>
    <span>OVERVIEW</span>
  </div>
  <h2 class="slide-title">${t(lang, '전략적 문제 정의에서 시스템 설계·검증까지 연결하는 실행 구조', 'Bridging Strategic Problem Framing with Technical Execution')}</h2>
  <p class="slide-sub">
    ${t(
      lang,
      '전업 소프트웨어 개발자 경력을 표방하지 않습니다. 13년 이상의 산업·경영 경험을 토대로 사업 제약을 도메인 모델과 아키텍처로 번역하고, 구현 상태와 검증 한계를 투명하게 통제하는 기술 실행 역량을 4개 독립 프로젝트로 제시합니다.',
      'Rather than positioning as a career software engineer, this portfolio shows how 13+ years of commercial and operational leadership inform domain modeling, architectural trade-offs, and honest verification across four distinct technical systems.'
    )}
  </p>

  <!-- 4-Stage Value Chain Strip -->
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:18px;">
    <div style="background:#0f213d;color:#fff;padding:10px 14px;border-radius:3px;">
      <div class="mono" style="font-size:9px;color:#8fb0ff;">01 · DOMAIN PROBLEM</div>
      <div style="font-size:12px;font-weight:700;margin-top:2px;">${t(lang, '산업 구조·업무 병목 정의', 'Structural Bottleneck Framing')}</div>
    </div>
    <div style="background:#18325e;color:#fff;padding:10px 14px;border-radius:3px;">
      <div class="mono" style="font-size:9px;color:#9bb8ff;">02 · ARCHITECTURE &amp; DATA</div>
      <div style="font-size:12px;font-weight:700;margin-top:2px;">${t(lang, '데이터 모델·보안 경계 설계', 'Data Models &amp; Trust Boundaries')}</div>
    </div>
    <div style="background:#2451d8;color:#fff;padding:10px 14px;border-radius:3px;">
      <div class="mono" style="font-size:9px;color:#dbe7ff;">03 · IMPLEMENTATION</div>
      <div style="font-size:12px;font-weight:700;margin-top:2px;">${t(lang, '웹·모바일·엔진·엣지 구현', 'Web, Mobile, Engine &amp; Edge')}</div>
    </div>
    <div style="background:#161b24;color:#fff;padding:10px 14px;border-radius:3px;">
      <div class="mono" style="font-size:9px;color:#8fb0ff;">04 · EVIDENCE &amp; BOUNDS</div>
      <div style="font-size:12px;font-weight:700;margin-top:2px;">${t(lang, '실측 QA 및 미구현 범위 구분', 'Scoped QA &amp; Honest Limits')}</div>
    </div>
  </div>

  <!-- 4 Project Cards -->
  <div class="g-4 flex-1">
    <div class="card-ivory card-accent" style="display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div class="kicker">PROJECT 01 · VERTICAL ERP</div>
        <h3 style="font-size:17px;color:#0f213d;margin-bottom:6px;">Asset One</h3>
        <p class="body-text" style="margin-bottom:10px;">${t(lang, '부동산 자산 생애주기·운영을 위한 Vertical ERP. 물리 공간·법적 소유·임대 공간의 비1:1 관계와 청구·입금 원장 정합성을 모델링.', 'Real estate lifecycle Vertical ERP separating physical buildings, legal ownership units, and leasable spaces with ledger reconciliation.')}</p>
        <div class="pill-row"><span class="pill pill-light">Next.js</span><span class="pill pill-light">FastAPI</span><span class="pill pill-light">Postgres RLS</span></div>
      </div>
      <div style="border-top:1px solid #e2e8f0;padding-top:8px;margin-top:10px;font-size:10.5px;color:#1d43a8;font-weight:700;">
        ${t(lang, '상태: 합성 데이터 웹 MVP · QA 38/38 PASS (상용 배포 전)', 'Stage: Synthetic Web MVP · QA 38/38 PASS (Pre-Prod)')}
      </div>
    </div>

    <div class="card-ivory card-accent" style="display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div class="kicker">PROJECT 02 · CLIENT COMPUTE</div>
        <h3 style="font-size:17px;color:#0f213d;margin-bottom:6px;">DaruDesk</h3>
        <p class="body-text" style="margin-bottom:10px;">${t(lang, '회원가입 없이 브라우저 내부에서 이미지 8종·PDF 12종(총 20종)과 한/영 검색 가능 OCR PDF를 처리하는 문서 도구 플랫폼.', 'No-signup, browser-internal file processing platform offering 20 tools (8 Image + 12 PDF) and KR/EN searchable OCR PDF generation.')}</p>
        <div class="pill-row"><span class="pill pill-light">TypeScript</span><span class="pill pill-light">PDF.js</span><span class="pill pill-light">Tesseract</span></div>
      </div>
      <div style="border-top:1px solid #e2e8f0;padding-top:8px;margin-top:10px;font-size:10.5px;color:#1d43a8;font-weight:700;">
        ${t(lang, '상태: QA 배포(darudesk.flairseed.com) · 3대 브라우저 검증', 'Stage: Live QA (darudesk.flairseed.com) · 3-Browser Verified')}
      </div>
    </div>

    <div class="card-ivory card-accent" style="display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div class="kicker">PROJECT 03 · SIMULATION</div>
        <h3 style="font-size:17px;color:#0f213d;margin-bottom:6px;">PITCH11</h3>
        <p class="body-text" style="margin-bottom:10px;">${t(lang, '경기장 좌표계, 전술 포메이션, 심판 규칙, 리그 일정을 외부 의존성 없는 결정론적 엔진으로 통합한 축구 시뮬레이션 플랫폼.', 'Deterministic football simulation platform combining pitch coordinates, tactical states, referee rules, and league progression with zero core npm deps.')}</p>
        <div class="pill-row"><span class="pill pill-light">JS Core</span><span class="pill pill-light">CF Workers</span><span class="pill pill-light">D1 · JWT</span></div>
      </div>
      <div style="border-top:1px solid #e2e8f0;padding-top:8px;margin-top:10px;font-size:10.5px;color:#1d43a8;font-weight:700;">
        ${t(lang, '상태: 보호된 Alpha + 독립 연습 빌드 (상용 운영 전)', 'Stage: Protected Alpha + Practice Build (Pre-Prod)')}
      </div>
    </div>

    <div class="card-ivory card-accent" style="display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div class="kicker">PROJECT 04 · MOBILE MESSAGING</div>
        <h3 style="font-size:17px;color:#0f213d;margin-bottom:6px;">Twine</h3>
        <p class="body-text" style="margin-bottom:10px;">${t(lang, '두 사람의 대화·사진 공유를 위한 커플 전용 모바일 메신저. 1:1 승인 기반 RLS 격리, Realtime, Push 및 MLS 메시지 보안 구현.', 'Two-user private mobile messenger focused on 1:1 mutual approval, PostgreSQL RLS isolation, Realtime, Push, and MLS messaging security.')}</p>
        <div class="pill-row"><span class="pill pill-light">React Native</span><span class="pill pill-light">Expo 57</span><span class="pill pill-light">MLS · RLS</span></div>
      </div>
      <div style="border-top:1px solid #e2e8f0;padding-top:8px;margin-top:10px;font-size:10.5px;color:#1d43a8;font-weight:700;">
        ${t(lang, '상태: 실기기·브랜치 CI 검증 완료 (전체 감사·상용 전)', 'Stage: Device &amp; Branch CI Verified (Pre-Audit/Launch)')}
      </div>
    </div>
  </div>
  ${footer(lang, 2)}
</section>

<!-- =========================================================================
     PAGE 03 — ASSET ONE INTRO + AXONOMETRIC BUILDING CUTAWAY (DEEP NAVY)
     ========================================================================= -->
<section class="slide s-navy">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 01 · ASSET ONE — REAL ESTATE LIFECYCLE INTELLIGENCE</span>
    <span>DOMAIN &amp; SPATIAL MODEL</span>
  </div>

  <div class="g-asym-l flex-1" style="align-items:center;">
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div>
        <div class="kicker">VERTICAL ERP ARCHITECTURE</div>
        <h2 class="slide-title" style="font-size:29px;">Asset One</h2>
        <p class="body-text" style="font-size:13px;color:#dbe7ff;">
          ${t(
            lang,
            '부동산 자산의 생애주기와 임대·운영·재무 업무를 단일 데이터 모델로 통합하기 위해 설계한 Real Estate Lifecycle Intelligence Platform입니다.',
            'A Real Estate Lifecycle Intelligence Platform engineered as a vertical ERP reflecting the structural data relationships and accounting rules of commercial property operations.'
          )}
        </p>
      </div>

      <div class="card-dark card-left">
        <div class="kicker">${t(lang, '산업의 구조적 문제', 'STRUCTURAL INDUSTRY PROBLEM')}</div>
        <p class="body-text">
          ${t(
            lang,
            '범용 ERP나 스프레드시트는 건물·호실·계약을 1:1로 가정합니다. 그러나 실제 부동산 현장에서는 하나의 층이 다수 임차인에게 분할 임대되거나, 여러 구분소유 단위가 하나의 계약으로 묶이는 등 물리·법적·임대 경계가 일치하지 않아 청구·입금·수익률 정합성이 붕괴됩니다.',
            'Generic ERPs assume a 1:1 link between buildings, units, and leases. In real commercial assets, physical floors, legal strata/parcels, and leasable suites rarely align 1:1—breaking billing accuracy, deposit accounting, and asset-level performance reporting.'
          )}
        </p>
      </div>

      <div class="card-dark">
        <div class="kicker">${t(lang, '모듈러 모놀리스 &amp; 기술 스택', 'MODULAR MONOLITH &amp; STACK')}</div>
        <div class="pill-row" style="margin-bottom:8px;">
          <span class="pill pill-cobalt">Next.js (Web/BFF)</span>
          <span class="pill pill-dark">FastAPI · Python</span>
          <span class="pill pill-dark">PostgreSQL · Supabase</span>
          <span class="pill pill-dark">JWT/JWKS · RLS</span>
        </div>
        <p class="body-text" style="font-size:11.2px;color:#94a3b8;">
          ${t(
            lang,
            '※ Web-first · Cloud-first · On-premises-ready · Container-ready는 아키텍처 설계 방향이며, 현재 확인된 구현 범위는 합성 데이터 기반 웹 MVP입니다.',
            'Note: Web-first / Cloud-first / On-premises-ready represent architectural design intent; verified implementation is currently scoped to the synthetic-data web MVP.'
          )}
        </p>
      </div>
    </div>

    <div class="svg-wrap" style="background:#0a1529;border:1px solid #243b6b;border-radius:6px;padding:12px;">
      ${svgAssetOneAxonometric(lang)}
    </div>
  </div>
  ${footer(lang, 3)}
</section>

<!-- =========================================================================
     PAGE 04 — ASSET ONE: CONCEPTUAL DATA MODEL & ACCOUNTING INTEGRITY (IVORY)
     ========================================================================= -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 01 · ASSET ONE — DATA ARCHITECTURE &amp; FINANCIAL INTEGRITY</span>
    <span>CONCEPTUAL DATA MODEL</span>
  </div>
  <h2 class="slide-title">${t(lang, '자산·계약·청구·입금·대사를 관통하는 개념 데이터 모델', 'Conceptual Data Model Linking Space, Leases, Billing &amp; Cash')}</h2>
  <p class="slide-sub" style="margin-bottom:12px;">
    ${t(
      lang,
      '부동산 운영 데이터와 재무 원장의 정합성을 보장하기 위해 엔티티 경계, 계산 책임 및 출처 추적성을 구조적으로 분리했습니다.',
      'Separating entity boundaries, deterministic financial calculation, and provenance tracking ensures operational lease events reconcile cleanly with accounting ledgers.'
    )}
  </p>

  <div class="svg-wrap" style="margin-bottom:14px;">
    ${svgAssetOneDataModel(lang)}
  </div>

  <div class="g-3 flex-1">
    <div class="card-ivory card-left">
      <div class="kicker">01 · ${t(lang, '보증금과 매출의 회계적 분리', 'DEPOSIT VS. REVENUE')}</div>
      <p class="body-text">${t(lang, '임대보증금(반환 의무 부채)과 월 임대료·관리비 매출을 원장 구조에서 명확히 구분하여 현금흐름 왜곡을 방지합니다.', 'Strictly separates security deposits (liabilities) from recurring rent and CAM revenue across billing and payment ledgers.')}</p>
    </div>
    <div class="card-ivory card-left">
      <div class="kicker">02 · ${t(lang, '문서 해석과 규칙 계산 분리', 'PARSING VS. RULE ENGINE')}</div>
      <p class="body-text">${t(lang, '계약서 OCR 텍스트 추출과 Python 규칙 기반 청구 계산 엔진을 분리해 확률적 해석 오류가 재무 수치에 직접 반영되지 않도록 차단합니다.', 'Decouples probabilistic contract OCR extraction from the deterministic Python billing engine so parsing noise never corrupts ledger math.')}</p>
    </div>
    <div class="card-ivory card-left">
      <div class="kicker">03 · ${t(lang, '출처·기준일·이력 추적성', 'PROVENANCE &amp; AS-OF DATES')}</div>
      <p class="body-text">${t(lang, '데이터 출처, 적용 기준일(As-of Date), 계산 가정 및 변경 이력을 추적 가능한 구조로 설계해 감사 대응력을 확보했습니다.', 'Tracks data provenance, effective as-of dates, explicit assumptions, and change history to preserve auditability across lease amendments.')}</p>
    </div>
  </div>
  ${footer(lang, 4)}
</section>

<!-- =========================================================================
     PAGE 05 — ASSET ONE: SECURITY BOUNDARY, OCR PIPELINE & VERIFIED QA (CHARCOAL)
     ========================================================================= -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 01 · ASSET ONE — SECURITY BOUNDARIES, OCR &amp; VERIFICATION</span>
    <span>SYSTEM &amp; QA SCOPE</span>
  </div>
  <h2 class="slide-title">${t(lang, '다계층 보안 경계, OCR 검토 게이트 및 원격 원장 검증', 'Layered Security Boundaries, OCR Review Gate &amp; Remote QA')}</h2>
  <p class="slide-sub" style="margin-bottom:14px;">
    ${t(
      lang,
      'Next.js BFF에서 FastAPI JWT/JWKS 검증, Supabase PostgreSQL RLS까지 이중 신뢰 경계를 적용하고, 합성 데이터 기반 원격 QA로 핵심 흐름을 검증했습니다.',
      'Enforces dual trust boundaries across Next.js BFF, FastAPI JWT/JWKS verification, and PostgreSQL RLS, validated end-to-end on a remote Supabase QA instance.'
    )}
  </p>

  <div class="g-asym-r flex-1" style="align-items:stretch;">
    <div class="svg-wrap">
      ${svgAssetOneSecurityAndOcr(lang)}
    </div>

    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="card-navy" style="border-top:3px solid #4c76f6;">
        <div class="kicker">VERIFIED REMOTE QA EVIDENCE</div>
        <div style="display:flex;align-items:baseline;gap:12px;margin:4px 0 8px;">
          <span style="font-size:32px;font-weight:800;color:#ffffff;">38 / 38</span>
          <span class="mono" style="font-size:12px;font-weight:700;color:#8fb0ff;">PASS · REMOTE SUPABASE QA</span>
        </div>
        <ul class="clean">
          <li>${t(lang, '실제 Supabase 환경에서 인증, BFF, JWT/JWKS, RLS 정책 연계 검증', 'Verified Auth, BFF, JWT/JWKS, and RLS policies on remote Supabase')}</li>
          <li>${t(lang, '합성 계약서 로컬 OCR → 검토 화면 → 계약 등록 → 원격 원장 반영 확인', 'Validated synthetic contract OCR → review UI → registration → remote ledger')}</li>
          <li>${t(lang, '합성 데이터로만 수행되었으며 QA 종료 후 테스트 리소스 정리 완료', 'Executed strictly on synthetic datasets; temporary QA resources cleaned up')}</li>
        </ul>
      </div>

      <div class="card-dark" style="flex:1;">
        <div class="kicker">${t(lang, '구현 완료 vs. 향후 로드맵 구분', 'IMPLEMENTED SCOPE VS. ROADMAP')}</div>
        <table class="dark-spec">
          <tr>
            <th>${t(lang, '구현·검증됨', 'IMPLEMENTED')}</th>
            <td>${t(lang, '자산·공간·계약·임대조건, 청구·입금 원장, CSV 처리, 입금 대사, 합성 계약 OCR·검토, JWT/RLS 원격 연동', 'Assets/spaces/leases, billing &amp; cash ledgers, CSV reconciliation, local synthetic OCR &amp; review, JWT/RLS sync')}</td>
          </tr>
          <tr>
            <th>${t(lang, '미완료 / 향후', 'NOT YET SHIPPED')}</th>
            <td>${t(lang, 'Pre-DD 웹 기능, 상용 고객 운영 및 Production 배포, 개발사업·PF 장기 확장 모듈은 향후 과제로 명확히 분리', 'Pre-DD web module, live commercial operations/production launch, and future development/PF modules')}</td>
          </tr>
        </table>
      </div>
    </div>
  </div>
  ${footer(lang, 5)}
</section>

<!-- =========================================================================
     PAGE 06 — DARUDESK INTRO + CLIENT VS SERVER TOPOLOGY (IVORY)
     ========================================================================= -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 02 · DARUDESK — BROWSER-INTERNAL DOCUMENT PLATFORM</span>
    <span>CLIENT-SIDE ARCHITECTURE</span>
  </div>

  <div class="g-asym-l flex-1" style="align-items:center;">
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div>
        <div class="kicker">ZERO-UPLOAD COMPUTING</div>
        <h2 class="slide-title" style="font-size:29px;">DaruDesk</h2>
        <p class="body-text" style="font-size:13px;">
          ${t(
            lang,
            '회원가입 없이 브라우저 내부에서 이미지 8종과 PDF 12종(총 20종) 및 한국어·영어 OCR을 즉시 실행하는 클라이언트 중심 파일 처리 플랫폼입니다.',
            'A no-signup, browser-native document and image processing platform delivering 20 tools (8 Image + 12 PDF) and KR/EN OCR without uploading user files to a server.'
          )}
        </p>
      </div>

      <div class="card-ivory card-left">
        <div class="kicker">${t(lang, '핵심 설계 판단: 프라이버시 + 원가 구조', 'CORE ARCHITECTURAL TRADE-OFF')}</div>
        <p class="body-text">
          ${t(
            lang,
            '기존 온라인 PDF 도구는 민감한 계약서·신분증을 원격 서버로 업로드해 개인정보 노출 우려와 서버 연산·트래픽 비용을 동시에 유발합니다. DaruDesk는 모든 변환·OCR 연산을 사용자 브라우저 메모리로 이전해 전송 노출과 인프라 변동비를 구조적으로 제거했습니다.',
            'Traditional online PDF tools require uploading sensitive files to remote servers—creating privacy exposure and high compute/egress bills. DaruDesk shifts execution entirely into the local browser runtime, eliminating file upload exposure and server-side processing costs.'
          )}
        </p>
      </div>

      <div class="card-navy">
        <div class="kicker">VERIFIED QA DEPLOYMENT &amp; SCOPE</div>
        <div class="mono" style="font-size:12.5px;font-weight:700;color:#ffffff;margin-bottom:6px;">https://darudesk.flairseed.com/</div>
        <ul class="clean" style="margin-top:4px;">
          <li>${t(lang, 'Cloudflare Pages QA 배포 완료 (공개 URL HTTP 200 확인 · noindex 유지)', 'Deployed to Cloudflare Pages QA (live HTTP 200 verified; noindex active)')}</li>
          <li>${t(lang, '총 20종 도구 · 국문/영문 46개 정적 페이지 구성', '20 tools across 46 bilingual (KR/EN) static pages')}</li>
          <li>${t(lang, '정식 상용 출시, 회원가입, 결제 및 수익화 기능은 미구현 상태', 'Commercial launch, user accounts, billing, and monetization not yet built')}</li>
        </ul>
      </div>
    </div>

    <div class="svg-wrap">
      ${svgDaruDeskTopology(lang)}
    </div>
  </div>
  ${footer(lang, 6)}
</section>

<!-- =========================================================================
     PAGE 07 — DARUDESK: EXPLODED PDF LAYER & ENGINEERING GUARDRAILS (CHARCOAL)
     ========================================================================= -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 02 · DARUDESK — DOCUMENT LAYERS &amp; OCR ENGINE</span>
    <span>PDF &amp; OCR INTERNALS</span>
  </div>
  <h2 class="slide-title">${t(lang, '원본 시각 품질을 보존하는 비가시 OCR 텍스트 레이어 구조', 'Invisible OCR Text Layer Architecture &amp; Conservative Guardrails')}</h2>
  <p class="slide-sub" style="margin-bottom:14px;">
    ${t(
      lang,
      'PDF.js 6.5.438 Legacy·CMap과 Tesseract 한/영 OCR을 결합해 원본 페이지를 훼손하지 않으면서 검색 가능한 PDF를 생성하며, 브라우저 메모리 한계를 고려한 보수적 처리 정책을 적용했습니다.',
      'Combines PDF.js 6.5.438 Legacy, CMap, and Tesseract KR/EN OCR to overlay searchable invisible text while preserving original page fidelity—bounded by explicit browser-memory guardrails.'
    )}
  </p>

  <div class="g-asym-r flex-1" style="align-items:center;">
    <div class="svg-wrap" style="background:#0f1726;border:1px solid #2b3b59;border-radius:6px;padding:10px;">
      ${svgDaruDeskPdfLayers(lang)}
    </div>

    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="card-navy" style="border-left:4px solid #4c76f6;">
        <div class="kicker">${t(lang, '검증된 처리 제한 및 안전 정책', 'CONFIRMED PROCESSING GUARDRAILS')}</div>
        <table class="dark-spec">
          <tr>
            <th>PDF OCR SCOPE</th>
            <td>${t(lang, '파일 1개 · 최대 25 MiB · 최대 200페이지 · 작업당 OCR 선택 최대 10페이지', '1 file · Max 25 MiB · Max 200 pages · Max 10 OCR pages per job')}</td>
          </tr>
          <tr>
            <th>TEXT-SKIP POLICY</th>
            <td>${t(lang, '이미 텍스트가 존재하는 페이지는 OCR 대상에서 자동 제외', 'Automatically skips pages that already contain selectable text')}</td>
          </tr>
          <tr>
            <th>RESTRICTED PDFS</th>
            <td>${t(lang, '암호화·전자서명·양식(Form) 포함 PDF는 보수적 처리 또는 거부', 'Conservatively rejects or restricts encrypted, signed, and form PDFs')}</td>
          </tr>
          <tr>
            <th>KNOWN LIMITS</th>
            <td>${t(lang, '텍스트+이미지 혼재 페이지의 부분 영역 OCR 미지원 · 이미지→PDF 변환 시 JPEG 재인코딩 적용', 'No partial-region OCR on mixed text/image pages; Image→PDF applies JPEG re-encoding')}</td>
          </tr>
        </table>
      </div>

      <div class="card-dark">
        <div class="kicker">${t(lang, '엔지니어링 설계 의의', 'WHY EXPLICIT LIMITS MATTER')}</div>
        <p class="body-text">
          ${t(
            lang,
            '클라이언트 메모리 환경에서 무제한 대용량 처리를 약속하지 않고, 예측 가능한 상한과 보수적 거부 규칙을 코드로 강제함으로써 브라우저 크래시와 문서 손상을 방지합니다.',
            'Enforcing deterministic file-size, page-count, and document-type guardrails prevents browser out-of-memory crashes and silent corruption of legally signed PDFs.'
          )}
        </p>
      </div>
    </div>
  </div>
  ${footer(lang, 7)}
</section>

<!-- =========================================================================
     PAGE 08 — DARUDESK: 20-TOOL TAXONOMY & CROSS-BROWSER QA MATRIX (IVORY)
     ========================================================================= -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 02 · DARUDESK — 20-TOOL TAXONOMY &amp; MULTI-SUITE QA</span>
    <span>FUNCTIONAL SCOPE &amp; VERIFICATION</span>
  </div>
  <h2 class="slide-title">${t(lang, '20종 파일 처리 도구 체계 및 교차 브라우저 검증 매트릭스', '20-Tool Functional Taxonomy &amp; Cross-Browser Validation Matrix')}</h2>
  <p class="slide-sub" style="margin-bottom:14px;">
    ${t(
      lang,
      '이미지 8종·PDF 12종(각 OCR 포함, 중복 집계 없음)을 일관된 TypeScript 파이프라인으로 구성하고, 단위·브라우저·Poppler·호스트별 검증을 성격에 따라 분리 기록했습니다.',
      'Unifies 8 Image and 12 PDF tools (20 total, OCR counted once per category) under one TypeScript architecture, verified across separate unit, browser, Poppler, and host-level suites.'
    )}
  </p>

  <div class="g-2" style="margin-bottom:16px;">
    <div class="card-ivory card-accent">
      <div class="kicker">IMAGE PROCESSING SUITE · 8 TOOLS (BATCH + ZIP)</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin-top:8px;font-size:12px;color:#1e293b;">
        <div>01. ${t(lang, '포맷 변환 (Format Convert)', 'Format Conversion')}</div>
        <div>05. ${t(lang, '회전 및 반전 (Rotate / Flip)', 'Rotate &amp; Flip')}</div>
        <div>02. ${t(lang, '압축 최적화 (Compress)', 'Image Compression')}</div>
        <div>06. ${t(lang, '텍스트·로고 워터마크', 'Text &amp; Logo Watermark')}</div>
        <div>03. ${t(lang, '크기 조정 (Resize)', 'Dimension Resize')}</div>
        <div>07. ${t(lang, '한/영 이미지 OCR', 'KR/EN Image OCR')}</div>
        <div>04. ${t(lang, '자르기 (Crop)', 'Precision Crop')}</div>
        <div>08. ${t(lang, '일괄 처리 및 ZIP 패키징', 'Batch Processing &amp; ZIP')}</div>
      </div>
    </div>

    <div class="card-ivory card-accent">
      <div class="kicker">PDF PROCESSING SUITE · 12 TOOLS (46 BILINGUAL PAGES)</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin-top:8px;font-size:12px;color:#1e293b;">
        <div>01–02. ${t(lang, '병합(Merge) · 분할(Split)', 'Merge &amp; Split PDF')}</div>
        <div>07. ${t(lang, 'PDF → JPG / PNG 변환', 'PDF to JPG / PNG')}</div>
        <div>03. ${t(lang, '페이지 순서 재정렬', 'Reorder Pages')}</div>
        <div>08. ${t(lang, '이미지 → PDF 생성', 'Images to PDF')}</div>
        <div>04–05. ${t(lang, '페이지 추출 · 삭제', 'Extract &amp; Delete Pages')}</div>
        <div>09–10. ${t(lang, '페이지 번호 · 압축', 'Page Numbers &amp; Compress')}</div>
        <div>06. ${t(lang, '페이지 회전 (Rotate)', 'Rotate Pages')}</div>
        <div>11–12. ${t(lang, '워터마크 · 검색가능 OCR', 'Watermark &amp; Searchable OCR')}</div>
      </div>
    </div>
  </div>

  <div class="svg-wrap flex-1">
    ${svgDaruDeskValidationMatrix(lang)}
  </div>
  ${footer(lang, 8)}
</section>

<!-- =========================================================================
     PAGE 09 — PITCH11 INTRO + FOOTBALL PITCH SPATIAL MODEL (DEEP NAVY)
     ========================================================================= -->
<section class="slide s-navy">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 03 · PITCH11 — DETERMINISTIC FOOTBALL SIMULATION ENGINE</span>
    <span>SPATIAL &amp; TACTICAL MODELING</span>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:14px;">
    <div>
      <h2 class="slide-title">PITCH11 — ${t(lang, '좌표·상태·전술 기반 축구 경기 시뮬레이션 플랫폼', 'Spatial, State-Driven Football Simulation Platform')}</h2>
      <p class="slide-sub" style="margin-bottom:0;">
        ${t(
          lang,
          '단순 확률 스코어 생성기가 아니라, 경기장 2D 좌표계·선수 상태·공격/수비 포메이션·심판 규칙·리그 일정을 외부 npm 의존성 없는 결정론적 JavaScript 엔진으로 통합했습니다.',
          'Moving beyond simple score RNGs, PITCH11 models pitch coordinates, player states, attacking/defensive formations, referee rules, and league schedules inside a zero-dependency deterministic JavaScript engine.'
        )}
      </p>
    </div>
    <div class="pill-row" style="flex-shrink:0;margin-left:16px;">
      <span class="pill pill-cobalt">ZERO NPM DEPS CORE</span>
      <span class="pill pill-dark">CLOUDFLARE WORKERS + D1</span>
    </div>
  </div>

  <div class="svg-wrap flex-1">
    ${svgPitch11Spatial(lang)}
  </div>

  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px;">
    <div class="card-dark" style="padding:11px 14px;">
      <div class="kicker">DETERMINISTIC REPRODUCIBILITY</div>
      <p class="body-text" style="font-size:11.2px;">${t(lang, '시드 기반 난수 처리로 동일 전술·라인업 입력 시 경기 결과와 이벤트를 100% 재현하여 전술 밸런스 회귀 검증을 지원합니다.', 'Seeded RNG reproduces identical match events from identical tactical inputs, enabling automated tactical balance regression.')}</p>
    </div>
    <div class="card-dark" style="padding:11px 14px;">
      <div class="kicker">MODULAR SIMULATION CORE</div>
      <p class="body-text" style="font-size:11.2px;">${t(lang, '엔진·행동계획·좌표·슈팅·심판·시계·세션·일정을 독립 모듈로 분리해 Node.js 내장 테스트 러너로 빠르게 단위 검증합니다.', 'Decouples engine, planner, geometry, shot, referee, clock, session, and schedule modules for fast Node.js native test execution.')}</p>
    </div>
    <div class="card-dark" style="padding:11px 14px;">
      <div class="kicker">CAREER &amp; LEAGUE CONTINUITY</div>
      <p class="body-text" style="font-size:11.2px;">${t(lang, '단일 경기 시뮬레이션을 선수·감독 커리어, 팀 훈련, 포메이션 준비, 시즌 리허설 및 리그 순위표로 연속 연결합니다.', 'Connects individual match ticks directly to club management, team training, match preparation, season rehearsal, and standings.')}</p>
    </div>
  </div>
  ${footer(lang, 9)}
</section>

<!-- =========================================================================
     PAGE 10 — PITCH11: MATCH STATE MACHINE & MODULE TOPOLOGY (IVORY)
     ========================================================================= -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 03 · PITCH11 — ENGINE ARCHITECTURE &amp; STATE TRANSITIONS</span>
    <span>STATE MACHINE &amp; MODULES</span>
  </div>
  <h2 class="slide-title">${t(lang, '경기 상태 전이 구조와 무의존성 모듈 아키텍처', 'Match State Transition Flow &amp; Modular Engine Topology')}</h2>
  <p class="slide-sub" style="margin-bottom:14px;">
    ${t(
      lang,
      '경기 준비부터 시간 틱(Tick), 행동 계획, 슈팅·심판 판정, 리그 결과 집계까지 각 책임을 단일 목적 모듈로 분리하여 유지보수성과 테스트 용이성을 확보했습니다.',
      'Separating preparation, match clock ticks, action planning, shot resolution, referee rules, and season ops into single-purpose modules keeps simulation behavior auditable and testable.'
    )}
  </p>

  <div class="g-asym-r flex-1" style="align-items:stretch;">
    <div class="svg-wrap">
      ${svgPitch11StateMachine(lang)}
    </div>

    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="card-ivory card-accent" style="flex:1;">
        <div class="kicker">${t(lang, '핵심 엔진 계층 (Core Simulation)', 'CORE ENGINE MODULES')}</div>
        <ul class="clean">
          <li><strong>Engine &amp; Offline Engine</strong> — ${t(lang, '경기 시뮬레이션 루프 및 오프라인 실행', 'Core match simulation loop &amp; offline execution')}</li>
          <li><strong>Planner &amp; Geometry</strong> — ${t(lang, '선수 행동 계획 및 경기장 좌표·공간 계산', 'Action planning &amp; 2D pitch coordinate geometry')}</li>
          <li><strong>Shot &amp; Referee Core</strong> — ${t(lang, '슈팅 처리, 경기 규칙 및 심판 판정 상태 관리', 'Shot resolution, rules &amp; referee state logic')}</li>
          <li><strong>Deterministic Random</strong> — ${t(lang, '시드 기반 난수 스트림으로 결과 재현성 보장', 'Seeded PRNG stream ensuring reproducible runs')}</li>
          <li><strong>Game Model &amp; Clock</strong> — ${t(lang, '게임 상태 모델, 공유 경기 세션 및 시간 관리', 'Canonical game state, shared fixture session &amp; clock')}</li>
        </ul>
      </div>

      <div class="card-navy">
        <div class="kicker">${t(lang, '운영·분석·검증 자동화 계층', 'OPS, REHEARSAL &amp; BALANCE ANALYTICS')}</div>
        <ul class="clean">
          <li><strong>League Schedule &amp; Match Prep</strong> — ${t(lang, '일정 생성 및 공격/수비 포메이션·라인업 준비', 'Fixture generation &amp; pre-match tactical setup')}</li>
          <li><strong>Season Rehearsal &amp; Ops Queue</strong> — ${t(lang, '시즌 단위 리허설 및 운영 작업 대기열 처리', 'Automated season rehearsal &amp; operational queue')}</li>
          <li><strong>Tactical Balance Reporter</strong> — ${t(lang, '합성 시즌 데이터 기반 전술 균형 분석 리포트', 'Synthetic-season tactical balance analysis script')}</li>
        </ul>
      </div>
    </div>
  </div>
  ${footer(lang, 10)}
</section>

<!-- =========================================================================
     PAGE 11 — PITCH11: SEASON HIERARCHY, ALPHA ISOLATION & BOUNDARIES (CHARCOAL)
     ========================================================================= -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 03 · PITCH11 — RUNTIME ISOLATION &amp; MATURITY BOUNDARIES</span>
    <span>ALPHA &amp; VERIFICATION</span>
  </div>
  <h2 class="slide-title">${t(lang, '보호된 Alpha 환경, 독립 연습 리그 및 검증 범위 분리', 'Protected Alpha Isolation, Practice League &amp; Maturity Scope')}</h2>
  <p class="slide-sub" style="margin-bottom:14px;">
    ${t(
      lang,
      'Cloudflare Access JWT·D1 기반 Alpha 환경과 브라우저 localStorage 기반 연습 리그를 분리하고, UI 관찰 결과·연습 리그 검증·미배포 운영 항목을 엄격하게 구분합니다.',
      'Isolates the Cloudflare Access JWT + D1 Alpha worker from the localStorage practice build, keeping UI observations, BOT league tests, and pending production steps clearly separated.'
    )}
  </p>

  <div class="g-asym-r flex-1" style="align-items:stretch;">
    <div class="svg-wrap">
      ${svgPitch11Hierarchy(lang)}
    </div>

    <div style="display:flex;flex-direction:column;gap:11px;">
      <div class="card-navy" style="border-left:4px solid #4c76f6;">
        <div class="kicker">01 · ${t(lang, '독립 BOT 연습 리그 검증', 'STANDALONE PRACTICE VERIFICATION')}</div>
        <p class="body-text">${t(lang, '8개 팀·56경기 규모의 독립 BOT 연습 리그를 별도 환경에서 검증했습니다. localStorage를 사용해 공식 경기 기록과 완전히 격리됩니다.', 'Verified an 8-team, 56-match BOT practice league in a standalone localStorage environment completely separated from official fixture data.')}</p>
      </div>

      <div class="card-dark" style="border-left:4px solid #8fb0ff;">
        <div class="kicker">02 · ${t(lang, '브라우저 UI 확인 기능 (별도 관찰 범위)', 'OBSERVED UI CAPABILITIES (SEPARATE SCOPE)')}</div>
        <p class="body-text">${t(lang, '20개 구단 리그 관리, 190/190 경기 진행 상태, 경기 결과·스코어, 공격·수비 포메이션, 선발 11명·교체 5명, 팀 훈련 및 시즌 진행 UI를 확인했습니다.', 'Observed 20-club league management, 190/190 fixture progression, scorelines, attacking/defensive shapes, 11 starters + 5 subs, team training, and season progression.')}</p>
      </div>

      <div class="card-dark" style="flex:1;">
        <div class="kicker">03 · ${t(lang, '현재 상태 및 미완료 경계', 'CURRENT LIMITS &amp; PENDING RELEASE')}</div>
        <ul class="clean">
          <li>${t(lang, '28일 시즌 및 인증 기반 게임 기능은 일부 Feature Flag 상태', '28-day season &amp; authenticated game features remain partially feature-flagged')}</li>
          <li>${t(lang, 'Production D1 Migration 및 Secret 활성화는 미완료 상태', 'Production D1 migrations and secret activation are not yet complete')}</li>
          <li>${t(lang, '공식 상용 운영, 실이용자, 유료 결제 및 매출 실적 없음', 'No commercial launch, live user base, billing, or revenue claimed')}</li>
        </ul>
      </div>
    </div>
  </div>
  ${footer(lang, 11)}
</section>

<!-- =========================================================================
     PAGE 12 — TWINE INTRO + PAIRING & RLS ACCESS CONTROL GRAPH (IVORY)
     ========================================================================= -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 04 · TWINE — PRIVATE TWO-USER MOBILE MESSENGER</span>
    <span>PAIRING &amp; ACCESS CONTROL</span>
  </div>
  <h2 class="slide-title">Twine — ${t(lang, '두 사람의 연결 승인·접근제어·보안 통신에 집중한 모바일 메신저', '1:1 Pairing, Strict RLS Isolation &amp; Private Mobile Messaging')}</h2>
  <p class="slide-sub" style="margin-bottom:14px;">
    ${t(
      lang,
      '다중 채널 채팅앱과 달리, Twine은 오직 두 사람의 초대·승인 관계와 승인 이전 데이터 비노출, 모바일 기기 간 실시간·보안 메시지 전달을 핵심 엔지니어링 과제로 설계했습니다.',
      'Unlike multi-channel chat apps, Twine centers on strict two-user invitation and approval, zero pre-approval data visibility via PostgreSQL RLS, and real-time mobile delivery.'
    )}
  </p>

  <div class="g-2 flex-1" style="align-items:center;">
    <div class="svg-wrap">
      ${svgTwinePairingRls(lang)}
    </div>

    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="card-navy">
        <div class="kicker">MOBILE &amp; BACKEND STACK</div>
        <div class="pill-row" style="margin:6px 0 10px;">
          <span class="pill pill-cobalt">React Native</span>
          <span class="pill pill-dark">Expo SDK 57</span>
          <span class="pill pill-dark">React 19 · TS</span>
          <span class="pill pill-dark">Navigation 7</span>
          <span class="pill pill-dark">Supabase Auth/RLS</span>
          <span class="pill pill-dark">Realtime · Expo Push</span>
          <span class="pill pill-dark">SecureStore · MLS</span>
        </div>
        <p class="body-text" style="font-size:11.2px;">
          ${t(lang, '네이티브 모바일 환경에서는 Native SecureStore를 사용하며, 웹 미리보기 환경에서는 localStorage로 대체 동작합니다.', 'Uses Native SecureStore on mobile devices, falling back to localStorage strictly in web preview mode.')}
        </p>
      </div>

      <div class="card-ivory card-left">
        <div class="kicker">${t(lang, '핵심 구현 기능 범위', 'IMPLEMENTED FUNCTIONAL SCOPE')}</div>
        <ul class="clean">
          <li><strong>${t(lang, 'OTP 인증 및 1:1 초대·승인', 'OTP Auth &amp; 1:1 Invite/Approval')}:</strong> ${t(lang, '두 계정의 OTP 로그인, 초대 코드 발송, 상대방 승인 완료 후 전용 커플 공간 생성', 'Two-account OTP flow, invitation handshake, and mutual approval before space creation')}</li>
          <li><strong>${t(lang, 'PostgreSQL RLS 멤버십 격리', 'PostgreSQL RLS Isolation')}:</strong> ${t(lang, '승인 전 공간·멤버십 직접 조회 시 0행 반환 검증 및 PGlite 기반 격리 Migration/RLS 테스트', 'Verified 0-row return on unapproved queries plus isolated PGlite migration &amp; RLS tests')}</li>
          <li><strong>${t(lang, '모바일 UX 및 세션 복구', 'Mobile UX &amp; Session Recovery')}:</strong> ${t(lang, '삼성 키보드·채팅 레이아웃 검증, 재접속 시 세션 유지 및 기존 대화 이력 복원', 'Validated Samsung keyboard/chat layout, session persistence, and message history retention on reconnect')}</li>
        </ul>
      </div>
    </div>
  </div>
  ${footer(lang, 12)}
</section>

<!-- =========================================================================
     PAGE 13 — TWINE: MESSAGE DELIVERY SEQUENCE, MLS & DEVICE QA (CHARCOAL)
     ========================================================================= -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>PROJECT 04 · TWINE — MESSAGE TRANSPORT, MLS BOUNDARY &amp; QA</span>
    <span>SEQUENCE &amp; VERIFICATION</span>
  </div>
  <h2 class="slide-title">${t(lang, '메시지 전달 시퀀스, MLS 보안 경계 및 실기기·자동화 검증', 'Message Transport Sequence, MLS Boundary &amp; Device Verification')}</h2>
  <p class="slide-sub" style="margin-bottom:12px;">
    ${t(
      lang,
      'Foreground Realtime, 비동기 Push Worker 및 MLS 보안 계층을 결합하고, 실제 Android 기기·에뮬레이터 검증과 브랜치 오프라인 CI 결과를 검증 기준별로 분리해 관리합니다.',
      'Combines Foreground Realtime, asynchronous Push workers, and an MLS messaging security layer, separating real-device tests, Playwright mocks, and branch CI evidence.'
    )}
  </p>

  <div class="svg-wrap" style="margin-bottom:14px;">
    ${svgTwineSequence(lang)}
  </div>

  <div class="g-3 flex-1">
    <div class="card-navy" style="border-top:3px solid #4c76f6;">
      <div class="kicker">01 · ${t(lang, '실제 기기 &amp; MLS 검증', 'REAL DEVICE &amp; MLS QA')}</div>
      <ul class="clean">
        <li>${t(lang, '실제 삼성 기기 ↔ 에뮬레이터 간 MLS 초기 연결 및 양방향 송수신 확인 (이전 소스 기준)', 'Samsung hardware ↔ emulator MLS handshake &amp; bidirectional messaging (prior source revision)')}</li>
        <li>${t(lang, 'Android 실기기 Push Notification E2E 및 삼성 키보드 채팅 UI 검증', 'Android hardware Push Notification E2E &amp; Samsung keyboard UI verification')}</li>
      </ul>
    </div>

    <div class="card-dark" style="border-top:3px solid #8fb0ff;">
      <div class="kicker">02 · ${t(lang, '자동화 테스트 &amp; 화면 검증', 'AUTOMATED &amp; MOCK QA')}</div>
      <ul class="clean">
        <li>${t(lang, '개발 브랜치 오프라인 CI 151/151 PASS (현재 main 전체 최신 결과와 구분)', 'Development branch offline CI 151/151 PASS (distinct from full current main)')}</li>
        <li>${t(lang, 'Playwright Mock: 두 계정 OTP·초대·승인·세션 유지 (390×844 · 320×568 · 1280×800)', 'Playwright mock: 2-account OTP/invite/approval across 390×844, 320×568, 1280×800')}</li>
      </ul>
    </div>

    <div class="card-dark" style="border-top:3px solid #64748b;">
      <div class="kicker">03 · ${t(lang, '검증 한계 및 미완료 영역', 'LIMITATIONS &amp; SCOPE')}</div>
      <ul class="clean">
        <li>${t(lang, 'PGlite 격리 테스트는 원격 DB 동시성 부하 검증과 구분', 'Isolated PGlite RLS tests are distinct from remote DB concurrency stress tests')}</li>
        <li>${t(lang, '전체 RPC 보안 감사, 장기 안정성, 장애 복구 체계 및 상용 출시는 미완료', 'Full RPC security audit, long-term stability, DR, and commercial launch remain pending')}</li>
      </ul>
    </div>
  </div>
  ${footer(lang, 13)}
</section>

<!-- =========================================================================
     PAGE 14 — CROSS-PROJECT TECHNICAL SYNTHESIS (IVORY COMPARATIVE MATRIX)
     ========================================================================= -->
<section class="slide s-ivory">
  <div class="topbar">
    <span><span class="topbar-rule"></span>14 · CROSS-PROJECT ARCHITECTURE COMPARISON</span>
    <span>TECHNICAL SYNTHESIS</span>
  </div>
  <h2 class="slide-title">${t(lang, '4개 독립 프로젝트의 기술적 과제, 아키텍처 및 검증 전략 비교', 'Comparative Architecture Across Four Distinct Technical Domains')}</h2>
  <p class="slide-sub" style="margin-bottom:16px;">
    ${t(
      lang,
      '단일 패턴을 반복 복제하지 않고, 각 산업·제품의 본질적 제약(회계 정합성·프라이버시/원가·결정론적 재현·1:1 모바일 보안)에 맞춰 서로 다른 아키텍처를 선택했습니다.',
      'Each system adopts a distinct architectural paradigm matched to its core technical constraint—accounting integrity, zero-upload privacy, deterministic replay, and 1:1 mobile security.'
    )}
  </p>

  <div class="flex-1">
    <table class="matrix">
      <thead>
        <tr>
          <th style="width:14%;">DIMENSION</th>
          <th style="width:21.5%;">ASSET ONE (ERP)</th>
          <th style="width:21.5%;">DARUDESK (DOCUMENTS)</th>
          <th style="width:21.5%;">PITCH11 (SIMULATION)</th>
          <th style="width:21.5%;">TWINE (MOBILE)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="dim">${t(lang, '핵심 기술 과제', 'Core Problem')}</td>
          <td>${t(lang, '복잡한 부동산 물리·법적·임대 데이터와 청구·입금 업무 규칙의 정합성', 'Data integrity across non-1:1 property entities and billing/cash ledgers')}</td>
          <td>${t(lang, '서버 업로드 없이 브라우저 내부에서 문서·이미지 변환 및 OCR 수행', 'In-browser image/PDF processing and OCR without remote file upload')}</td>
          <td>${t(lang, '시간·좌표·전술·규칙이 연동되는 결정론적 경기 및 시즌 시뮬레이션', 'Deterministic time/space/tactics match and season simulation')}</td>
          <td>${t(lang, '두 사용자의 1:1 승인 격리, 실시간 메시지 전달 및 모바일 보안 통신', '1:1 mutual approval isolation, real-time delivery, and mobile security')}</td>
        </tr>
        <tr>
          <td class="dim">${t(lang, '아키텍처 패러다임', 'Architecture')}</td>
          <td>Modular Monolith · Web + BFF + FastAPI + Supabase Postgres</td>
          <td>Zero-Upload Static Client App · Cloudflare Pages + Browser APIs</td>
          <td>Zero-Dep JS Core Engine + Cloudflare Workers + D1 Edge State</td>
          <td>React Native (Expo 57) Mobile Client + Supabase + Async Push Workers</td>
        </tr>
        <tr>
          <td class="dim">${t(lang, '데이터 · 상태 전략', 'Data &amp; State')}</td>
          <td>${t(lang, '보증금/매출 분리, OCR/계산 분리, 출처·기준일·이력 추적', 'Deposit vs. revenue split; OCR vs. rule engine; provenance &amp; as-of dates')}</td>
          <td>${t(lang, '로컬 메모리/Blob 처리, 텍스트 페이지 자동 제외, 보수적 상한', 'Local Blob runtime; skip existing text; conservative size/page caps')}</td>
          <td>${t(lang, '시드 난수 기반 상태 전이, Alpha(D1) vs 연습(localStorage) 분리', 'Seeded RNG state machine; D1 Alpha isolated from localStorage practice')}</td>
          <td>${t(lang, '1:1 커플 공간·멤버십, Native SecureStore 세션 복구', '1:1 couple space &amp; membership; Native SecureStore session recovery')}</td>
        </tr>
        <tr>
          <td class="dim">${t(lang, '보안 · 프라이버시', 'Security Model')}</td>
          <td>Supabase Auth + FastAPI JWT/JWKS + PostgreSQL RLS</td>
          <td>${t(lang, '로컬 처리로 전송 노출 축소 + 암호화/서명 PDF 보수적 거부', 'Zero file upload + strict rejection of encrypted/signed/form PDFs')}</td>
          <td>Cloudflare Access JWT + ${t(lang, '사용자별 게임 데이터 격리', 'Per-user state isolation')}</td>
          <td>OTP Auth + PostgreSQL RLS (0-row gate) + MLS ${t(lang, '보안 경계', 'security layer')}</td>
        </tr>
        <tr>
          <td class="dim">${t(lang, '검증 근거', 'Verification')}</td>
          <td>${t(lang, '원격 Supabase 합성 데이터 QA 38/38 PASS', 'Remote Supabase synthetic QA 38/38 PASS')}</td>
          <td>${t(lang, '단위 30/30·49/49, 3대 브라우저, Poppler, 2개 호스트 252/252·15/15', 'Unit 30/30 &amp; 49/49, 3 browsers, Poppler, dual-host 252/252 &amp; 15/15')}</td>
          <td>${t(lang, 'Node 내장 테스트, 8팀 56경기 BOT 리그, 20구단 UI 확인', 'Node native tests, 8-team/56-match BOT league, 20-club UI check')}</td>
          <td>${t(lang, '삼성 실기기 MLS·Push E2E, Playwright Mock, 브랜치 CI 151/151', 'Samsung device MLS &amp; Push E2E, Playwright mocks, branch CI 151/151')}</td>
        </tr>
        <tr>
          <td class="dim">${t(lang, '현재 성숙도', 'Maturity Stage')}</td>
          <td><strong>Web MVP</strong> (${t(lang, '합성 데이터 · 상용 전', 'Synthetic · Pre-Prod')})</td>
          <td><strong>QA Deployed</strong> (darudesk.flairseed.com · noindex)</td>
          <td><strong>Protected Alpha</strong> + ${t(lang, '연습 빌드 (상용 전)', 'Practice Build')}</td>
          <td><strong>Dev / Device Verified</strong> (${t(lang, '전체 감사·출시 전', 'Pre-Audit/Launch')})</td>
        </tr>
      </tbody>
    </table>
  </div>
  ${footer(lang, 14)}
</section>

<!-- =========================================================================
     PAGE 15 — 12 SHARED ENGINEERING COMPETENCIES EVIDENCE MATRIX (CHARCOAL)
     ========================================================================= -->
<section class="slide s-dark">
  <div class="topbar">
    <span><span class="topbar-rule"></span>15 · CROSS-PROJECT ENGINEERING COMPETENCY MATRIX</span>
    <span>12 CAPABILITIES × 4 SYSTEMS</span>
  </div>
  <h2 class="slide-title">${t(lang, '12대 공통 엔지니어링 역량과 프로젝트별 구현 근거', '12 Core Engineering Competencies Mapped to Verified Evidence')}</h2>
  <p class="slide-sub" style="margin-bottom:12px;">
    ${t(
      lang,
      '근거 없는 숙련도 막대나 기술 로고 나열을 배제하고, 12개 엔지니어링 역량이 4개 프로젝트의 실제 설계·구현·검증 어디에 어떻게 적용되었는지 직접 매핑했습니다.',
      'Replaces subjective skill bars and logo clouds with a direct evidence mapping of 12 engineering disciplines across all four implemented systems.'
    )}
  </p>

  <div class="svg-wrap flex-1">
    ${svgCompetencyMatrix(lang)}
  </div>
  ${footer(lang, 15)}
</section>

<!-- =========================================================================
     PAGE 16 — CLOSING: FROM BUSINESS STRATEGY TO TECHNICAL IMPLEMENTATION (NAVY)
     ========================================================================= -->
<section class="slide s-navy" style="justify-content:space-between;">
  <div class="cover-geo-1" style="opacity:0.35;"></div>

  <div class="topbar" style="z-index:2;">
    <span><span class="topbar-rule"></span>16 · CLOSING &amp; DEMONSTRATION ACCESS</span>
    <span>FROM STRATEGY TO IMPLEMENTATION</span>
  </div>

  <div style="z-index:2;max-width:960px;">
    <div class="mono" style="font-size:11.5px;font-weight:700;letter-spacing:0.14em;color:#8fb0ff;margin-bottom:14px;">
      EXECUTIVE STRATEGY MEETS HANDS-ON SYSTEMS DELIVERY
    </div>
    <h2 style="font-size:38px;font-weight:800;line-height:1.22;letter-spacing:-0.025em;color:#ffffff;margin-bottom:18px;">
      ${t(
        lang,
        '사업의 언어로 문제를 정의하고,<br>엔지니어링의 언어로 <span class="cobalt">끝까지 검증</span>합니다.',
        'Defining problems in the language of business,<br>and <span class="cobalt">verifying solutions</span> in the language of engineering.'
      )}
    </h2>
    <p style="font-size:14.5px;line-height:1.68;color:#cbd5e1;max-width:820px;margin-bottom:24px;">
      ${t(
        lang,
        '경영·전략기획·사업개발·부동산 개발의 도메인 이해를 바탕으로 제품 요구사항, 데이터 모델, 보안 경계, 자동화 검증까지 직접 설계하고 통제할 수 있습니다. 각 시스템은 요청 시 실시간 데모와 기술 아키텍처 심층 리뷰를 제공합니다.',
        'Combining executive strategy, business development, and real estate domain depth with hands-on systems architecture, data modeling, and verification rigor. Live demonstrations and technical architecture walkthroughs are available upon request.'
      )}
    </p>

    <div class="g-3" style="max-width:960px;">
      <div class="card-dark">
        <div class="kicker">LIVE QA ACCESS</div>
        <div style="font-size:13px;font-weight:700;color:#ffffff;margin-bottom:4px;">DaruDesk</div>
        <div class="mono" style="font-size:10.5px;color:#8fb0ff;">https://darudesk.flairseed.com/</div>
      </div>
      <div class="card-dark">
        <div class="kicker">PRIVATE DEMONSTRATION</div>
        <div style="font-size:13px;font-weight:700;color:#ffffff;margin-bottom:4px;">Asset One · PITCH11 · Twine</div>
        <div style="font-size:11px;color:#cbd5e1;">${t(lang, '인증·접근 제한 환경 — 미팅 시 직접 시연', 'Access-controlled environments — live demo on request')}</div>
      </div>
      <div class="card-dark">
        <div class="kicker">ROLE BOUNDARY</div>
        <div style="font-size:13px;font-weight:700;color:#ffffff;margin-bottom:4px;">${t(lang, '경력 및 독립 개발 구분', 'Career vs. Independent Scope')}</div>
        <div style="font-size:11px;color:#cbd5e1;">${t(lang, '기업 재직 경영·전략 성과와 독립 개발 산출물 분리', 'Corporate leadership roles distinct from independent builds')}</div>
      </div>
    </div>
  </div>

  <div style="z-index:2;display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid #2a4375;padding-top:18px;">
    <div>
      <div style="font-size:18px;font-weight:800;color:#ffffff;">윤수연 <span style="font-weight:500;color:#9bb8ff;margin-left:6px;">Sue-Yeon Yun</span></div>
      <div class="mono" style="font-size:11px;color:#8fb0ff;margin-top:4px;">https://www.linkedin.com/in/streamist/  ·  https://streamist7.github.io/portfolio/</div>
    </div>
    <div class="mono" style="font-size:10px;color:#8a99b2;">16 / 16 · ENGINEERING &amp; TECHNOLOGY PORTFOLIO</div>
  </div>
</section>

</body>
</html>`;
}

function renderPdf(htmlPath, pdfPath) {
  execFileSync(
    '/usr/bin/google-chrome',
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      `--print-to-pdf=${resolve(pdfPath)}`,
      `file://${resolve(htmlPath)}`
    ],
    { stdio: 'pipe' }
  );
}

const outDir = resolve('docs/engineering-portfolio/output');
const htmlDir = resolve('docs/engineering-portfolio/html');
const localDeliverableDir = '/home/antigravity/career-deliverables/engineering-portfolio';

mkdirSync(outDir, { recursive: true });
mkdirSync(htmlDir, { recursive: true });
mkdirSync(localDeliverableDir, { recursive: true });

for (const [lang, suffix] of [
  ['ko', 'KR'],
  ['en', 'EN']
]) {
  const htmlFile = join(htmlDir, `SueYeonYun_Engineering_Technology_Portfolio_${suffix}.html`);
  const pdfFile = join(outDir, `SueYeonYun_Engineering_Technology_Portfolio_${suffix}.pdf`);
  const deliverablePdf = join(localDeliverableDir, `SueYeonYun_Engineering_Technology_Portfolio_${suffix}.pdf`);

  writeFileSync(htmlFile, buildHtml(lang), 'utf8');
  renderPdf(htmlFile, pdfFile);
  copyFileSync(pdfFile, deliverablePdf);
  console.log(`Built ${pdfFile} (+ copied to ${deliverablePdf})`);
}
