'use strict';

/**
 * Bespoke Editorial Vector Illustrations for Engineering & Technology Portfolio
 * Palette: Charcoal (#161B24), Deep Navy (#0F213D), Ivory (#F6F4EE), Cobalt (#2451D8 / #4C76F6), Slate (#526071)
 * Strictly zero green theme tones, zero product screenshots, zero generic Mermaid defaults.
 */

const t = (lang, ko, en) => (lang === 'ko' ? ko : en);
const FONT = "'Noto Sans CJK KR', system-ui, -apple-system, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Consolas, monospace";

/* --------------------------------------------------------------------------
   SVG 1: Asset One — Architectural Axonometric Building Cutaway (3 Layers)
   -------------------------------------------------------------------------- */
export function svgAssetOneAxonometric(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 470" width="600" height="470" font-family="${FONT}">
    <defs>
      <linearGradient id="cobaltGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3b68f6"/>
        <stop offset="100%" stop-color="#1b3da8"/>
      </linearGradient>
    </defs>

    <!-- Subtle Isometric Reference Grid -->
    <g stroke="#2a3d66" stroke-width="0.7" opacity="0.55">
      <line x1="40" y1="90" x2="560" y2="90"/>
      <line x1="40" y1="225" x2="560" y2="225"/>
      <line x1="40" y1="360" x2="560" y2="360"/>
    </g>

    <!-- Vertical Alignment Axis (Dashed Projection Lines) -->
    <g stroke="#5b84f7" stroke-width="1" stroke-dasharray="4 4" opacity="0.65">
      <line x1="215" y1="78" x2="215" y2="395"/>
      <line x1="115" y1="125" x2="115" y2="352"/>
      <line x1="315" y1="125" x2="315" y2="352"/>
    </g>

    <!-- LAYER 3 (TOP): LEASABLE & USABLE SPACE (MULTI-TENANT / SUB-UNIT) -->
    <g transform="translate(0, 0)">
      <!-- Isometric Slab -->
      <polygon points="215,38 335,88 215,138 95,88" fill="#1d3566" stroke="#6c93ff" stroke-width="1.5"/>
      <polygon points="95,88 215,138 215,152 95,102" fill="#14264d" stroke="#4c76f6" stroke-width="1"/>
      <polygon points="335,88 215,138 215,152 335,102" fill="#0d1c3a" stroke="#4c76f6" stroke-width="1"/>
      <!-- Sub-divided Tenant Zones on Top Face -->
      <polygon points="215,46 285,75 215,104 145,75" fill="url(#cobaltGrad)" opacity="0.88" stroke="#dbe7ff" stroke-width="1"/>
      <polygon points="285,75 325,92 260,119 215,104" fill="#2c52b8" opacity="0.72" stroke="#9bb8ff" stroke-width="1"/>
      <polygon points="145,75 215,104 165,125 105,92" fill="#23408f" opacity="0.72" stroke="#9bb8ff" stroke-width="1"/>
      <text x="215" y="79" text-anchor="middle" font-size="11.2" font-weight="700" fill="#ffffff">SUITE A-1</text>
      <text x="272" y="102" text-anchor="middle" font-size="10.2" font-weight="600" fill="#dbe7ff">A-2</text>
      <text x="160" y="102" text-anchor="middle" font-size="10.2" font-weight="600" fill="#dbe7ff">COMMON</text>
      <!-- Callout Right -->
      <line x1="340" y1="92" x2="380" y2="92" stroke="#6c93ff" stroke-width="1.2"/>
      <circle cx="340" cy="92" r="3" fill="#6c93ff"/>
      <text x="388" y="80" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#8fb0ff">LAYER 03 · LEASABLE SPACE</text>
      <text x="388" y="99" font-size="13" font-weight="700" fill="#ffffff">${t(lang, '실제 임대 · 사용 공간', 'Usable &amp; Leasable Space')}</text>
      <text x="388" y="116" font-size="11.7" fill="#b9c8e0">${t(lang, '다수 임차인 분할·병합 및 계약 매핑', 'Split/merged tenant suites &amp; leases')}</text>
    </g>

    <!-- LAYER 2 (MIDDLE): LEGAL OWNERSHIP UNIT (PARCEL / STRATA) -->
    <g transform="translate(0, 138)">
      <polygon points="215,38 335,88 215,138 95,88" fill="#162a52" stroke="#9bb8ff" stroke-width="1.5"/>
      <polygon points="95,88 215,138 215,152 95,102" fill="#101f3d" stroke="#5b78b3" stroke-width="1"/>
      <polygon points="335,88 215,138 215,152 335,102" fill="#0b162e" stroke="#5b78b3" stroke-width="1"/>
      <!-- Legal Strata Boundary Split -->
      <line x1="155" y1="63" x2="275" y2="113" stroke="#f6f4ee" stroke-width="1.6" stroke-dasharray="5 3"/>
      <text x="175" y="96" text-anchor="middle" font-size="11.2" font-weight="700" fill="#f6f4ee">UNIT #101</text>
      <text x="258" y="82" text-anchor="middle" font-size="11.2" font-weight="700" fill="#9bb8ff">UNIT #102</text>
      <!-- Callout Right -->
      <line x1="340" y1="92" x2="380" y2="92" stroke="#9bb8ff" stroke-width="1.2"/>
      <circle cx="340" cy="92" r="3" fill="#9bb8ff"/>
      <text x="388" y="80" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#8fb0ff">LAYER 02 · LEGAL OWNERSHIP</text>
      <text x="388" y="99" font-size="13" font-weight="700" fill="#ffffff">${t(lang, '법적 소유권 단위', 'Legal Ownership Unit')}</text>
      <text x="388" y="116" font-size="11.7" fill="#b9c8e0">${t(lang, '필지·구분소유·지분 및 등기 경계', 'Parcels, strata titles &amp; equity shares')}</text>
    </g>

    <!-- LAYER 1 (BOTTOM): PHYSICAL BUILDING STRUCTURE -->
    <g transform="translate(0, 276)">
      <polygon points="215,38 335,88 215,138 95,88" fill="#1d2b45" stroke="#cbd5e1" stroke-width="1.5"/>
      <polygon points="95,88 215,138 215,162 95,112" fill="#141e33" stroke="#64748b" stroke-width="1"/>
      <polygon points="335,88 215,138 215,162 335,112" fill="#0d1524" stroke="#64748b" stroke-width="1"/>
      <!-- Structural Columns Grid -->
      <g fill="#cbd5e1" opacity="0.8">
        <circle cx="215" cy="58" r="2.8"/><circle cx="155" cy="88" r="2.8"/><circle cx="275" cy="88" r="2.8"/><circle cx="215" cy="118" r="2.8"/>
      </g>
      <text x="215" y="92" text-anchor="middle" font-size="11.7" font-weight="700" fill="#e2e8f0">CORE &amp; FLOORPLATE</text>
      <!-- Callout Right -->
      <line x1="340" y1="92" x2="380" y2="92" stroke="#cbd5e1" stroke-width="1.2"/>
      <circle cx="340" cy="92" r="3" fill="#cbd5e1"/>
      <text x="388" y="80" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#94a3b8">LAYER 01 · PHYSICAL ASSET</text>
      <text x="388" y="99" font-size="13" font-weight="700" fill="#ffffff">${t(lang, '물리적 건축물 및 층·공간', 'Physical Building &amp; Floors')}</text>
      <text x="388" y="116" font-size="11.7" fill="#b9c8e0">${t(lang, '동·층·구조체·연면적 기준 실체', 'Buildings, floors, core &amp; gross area')}</text>
    </g>

    <!-- Bottom Caption -->
    <rect x="24" y="440" width="552" height="24" rx="3" fill="#0b172e" stroke="#263d6e" stroke-width="1"/>
    <text x="300" y="456" text-anchor="middle" font-family="${MONO}" font-size="10.4" fill="#9bb8ff">${t(lang, 'NON-1:1 RELATIONSHIPS · 물리 공간 ≠ 법적 소유 ≠ 임대 계약의 분리 모델링', 'NON-1:1 RELATIONSHIPS · DECOUPLED PHYSICAL, LEGAL &amp; LEASING ENTITIES')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 2: Asset One — Conceptual Domain Data Model (Explicitly Conceptual)
   -------------------------------------------------------------------------- */
export function svgAssetOneDataModel(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 330" width="1160" height="330" font-family="${FONT}">
    <defs>
      <marker id="mBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#2451d8" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>

    <!-- Background Frame -->
    <rect x="0" y="0" width="1160" height="330" rx="6" fill="#ffffff" stroke="#cfd5de" stroke-width="1.2"/>
    <rect x="0" y="0" width="1160" height="34" rx="5" fill="#0f213d"/>
    <text x="18" y="21" font-family="${MONO}" font-size="11.7" font-weight="700" letter-spacing="1.2" fill="#ffffff">CONCEPTUAL DATA MODEL · REAL ESTATE LIFECYCLE &amp; ACCOUNTING INTEGRITY</text>
    <text x="1142" y="21" text-anchor="end" font-family="${MONO}" font-size="10.7" fill="#9bb8ff">${t(lang, '개념 데이터 모델 (물리 스키마 컬럼 추정 제외)', 'CONCEPTUAL MODEL (NO ASSUMED PHYSICAL CARDINALITY)')}</text>

    <!-- Column 1: Spatial & Ownership Foundation -->
    <g transform="translate(22, 54)">
      <rect width="205" height="196" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.4"/>
      <rect width="205" height="26" rx="3" fill="#142850"/>
      <text x="12" y="17" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#ffffff">01 · ASSET &amp; SPACE</text>
      <rect x="12" y="38" width="181" height="42" rx="3" fill="#ffffff" stroke="#94a3b8"/>
      <text x="22" y="56" font-size="12.3" font-weight="700" fill="#142850">${t(lang, '물리적 건축물 / 공간', 'Physical Building / Space')}</text>
      <text x="22" y="72" font-size="10.7" fill="#526071">${t(lang, '동 · 층 · 구획 · 면적', 'Building · Floor · Area')}</text>

      <rect x="12" y="90" width="181" height="42" rx="3" fill="#ffffff" stroke="#94a3b8"/>
      <text x="22" y="108" font-size="12.3" font-weight="700" fill="#142850">${t(lang, '법적 소유권 단위', 'Legal Ownership Unit')}</text>
      <text x="22" y="124" font-size="10.7" fill="#526071">${t(lang, '필지 · 구분소유 · 소유 지분', 'Parcel · Strata · Equity')}</text>

      <rect x="12" y="142" width="181" height="42" rx="3" fill="#e9effd" stroke="#2451d8"/>
      <text x="22" y="160" font-size="12.3" font-weight="700" fill="#1d43a8">${t(lang, '임대 · 사용 공간 단위', 'Leasable Space Unit')}</text>
      <text x="22" y="176" font-size="10.7" fill="#334155">${t(lang, 'N:M 매핑 · 공실/점유 상태', 'Non-1:1 mapping · Occupancy')}</text>
    </g>

    <line x1="227" y1="152" x2="262" y2="152" stroke="#2451d8" stroke-width="2" marker-end="url(#mBlue)"/>

    <!-- Column 2: Contract & Lease Terms -->
    <g transform="translate(268, 54)">
      <rect width="210" height="196" rx="4" fill="#ffffff" stroke="#2451d8" stroke-width="1.5"/>
      <rect width="210" height="26" rx="3" fill="#2451d8"/>
      <text x="12" y="17" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#ffffff">02 · LEASE &amp; TERMS</text>
      <text x="14" y="48" font-size="12.8" font-weight="700" fill="#142850">${t(lang, '임대차계약 &amp; 임대조건', 'Lease Contract &amp; Terms')}</text>
      <text x="14" y="68" font-size="11.4" fill="#334155">• ${t(lang, '임차인 · 계약기간 · 갱신', 'Tenant · Term · Renewal')}</text>
      <text x="14" y="86" font-size="11.4" fill="#334155">• ${t(lang, '임대료 · 관리비 · 인상률', 'Base Rent · CAM · Escalation')}</text>
      <text x="14" y="104" font-size="11.4" fill="#334155">• ${t(lang, '렌트프리 · 특약 조건', 'Rent-Free · Special Clauses')}</text>
      <rect x="12" y="122" width="186" height="62" rx="3" fill="#f0f4ff" stroke="#9bb8ff"/>
      <text x="20" y="140" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#1d43a8">SEPARATION RULE</text>
      <text x="20" y="157" font-size="11.2" font-weight="600" fill="#142850">${t(lang, '보증금(부채) ≠ 임대매출', 'Deposit (Liability) ≠ Revenue')}</text>
      <text x="20" y="173" font-size="10.7" fill="#475569">${t(lang, '문서 OCR 해석 ≠ 규칙 계산 엔진', 'OCR Parsing ≠ Rule Engine')}</text>
    </g>

    <line x1="478" y1="152" x2="513" y2="152" stroke="#2451d8" stroke-width="2" marker-end="url(#mBlue)"/>

    <!-- Column 3: Rule-Based Billing Engine -->
    <g transform="translate(519, 54)">
      <rect width="196" height="196" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.4"/>
      <rect width="196" height="26" rx="3" fill="#142850"/>
      <text x="12" y="17" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#ffffff">03 · BILLING LEDGER</text>
      <text x="14" y="48" font-size="12.8" font-weight="700" fill="#142850">${t(lang, '규칙 기반 청구 원장', 'Rule-Based Billing')}</text>
      <text x="14" y="68" font-size="11.4" fill="#334155">• ${t(lang, 'Python 계산 엔진 산출', 'Python calculation engine')}</text>
      <text x="14" y="86" font-size="11.4" fill="#334155">• ${t(lang, '청구 항목·기준일 명세', 'Line items &amp; as-of dates')}</text>
      <text x="14" y="104" font-size="11.4" fill="#334155">• ${t(lang, '보증금 변동 별도 추적', 'Isolated deposit ledger')}</text>
      <rect x="12" y="126" width="172" height="56" rx="3" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="20" y="146" font-size="11.2" font-weight="700" fill="#142850">${t(lang, '재무·업무 정합성 기준', 'Financial Consistency')}</text>
      <text x="20" y="164" font-size="10.7" fill="#526071">${t(lang, '동일 계약 조건 → 결정적 청구', 'Deterministic billing schedule')}</text>
    </g>

    <line x1="715" y1="152" x2="750" y2="152" stroke="#2451d8" stroke-width="2" marker-end="url(#mBlue)"/>

    <!-- Column 4: Payment & Reconciliation -->
    <g transform="translate(756, 54)">
      <rect width="186" height="196" rx="4" fill="#ffffff" stroke="#2451d8" stroke-width="1.5"/>
      <rect width="186" height="26" rx="3" fill="#2451d8"/>
      <text x="12" y="17" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#ffffff">04 · RECONCILIATION</text>
      <text x="14" y="48" font-size="12.8" font-weight="700" fill="#142850">${t(lang, '입금 원장 &amp; 대사', 'Payments &amp; Matching')}</text>
      <text x="14" y="68" font-size="11.4" fill="#334155">• ${t(lang, 'CSV 입금 내역 적재', 'CSV deposit ingestion')}</text>
      <text x="14" y="86" font-size="11.4" fill="#334155">• ${t(lang, '청구 ↔ 실입금 대사', 'Invoice-to-cash matching')}</text>
      <text x="14" y="104" font-size="11.4" fill="#334155">• ${t(lang, '미수·연체·부분입금', 'Arrears &amp; partial receipts')}</text>
      <rect x="12" y="126" width="162" height="56" rx="3" fill="#f0f4ff" stroke="#9bb8ff"/>
      <text x="20" y="146" font-size="11.2" font-weight="700" fill="#1d43a8">${t(lang, '원격 원장 검증', 'Remote Ledger QA')}</text>
      <text x="20" y="164" font-size="10.7" fill="#475569">${t(lang, '합성 데이터 기반 정합성', 'Verified on synthetic set')}</text>
    </g>

    <line x1="942" y1="152" x2="972" y2="152" stroke="#2451d8" stroke-width="2" marker-end="url(#mBlue)"/>

    <!-- Column 5: Operating Performance -->
    <g transform="translate(978, 54)">
      <rect width="160" height="196" rx="4" fill="#0f213d"/>
      <text x="14" y="26" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#9bb8ff">05 · PERFORMANCE</text>
      <text x="14" y="52" font-size="13.3" font-weight="700" fill="#ffffff">${t(lang, '운영 성과 지표', 'Operating KPIs')}</text>
      <line x1="14" y1="64" x2="146" y2="64" stroke="#2c467a"/>
      <text x="14" y="86" font-size="11.4" fill="#dbe7ff">• ${t(lang, '임대율 · 공실률', 'Occupancy / Vacancy')}</text>
      <text x="14" y="106" font-size="11.4" fill="#dbe7ff">• ${t(lang, '수납률 · 연체 현황', 'Collection &amp; Arrears')}</text>
      <text x="14" y="126" font-size="11.4" fill="#dbe7ff">• ${t(lang, '현금흐름 구조', 'Cash Flow Roll-up')}</text>
      <text x="14" y="146" font-size="11.4" fill="#dbe7ff">• ${t(lang, '자산별 운영 요약', 'Asset-level Summary')}</text>
    </g>

    <!-- Bottom Cross-Cutting Provenance & Audit Rail -->
    <rect x="22" y="268" width="1116" height="44" rx="4" fill="#161b24"/>
    <text x="38" y="286" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#6c93ff">CROSS-CUTTING GOVERNANCE · DATA PROVENANCE &amp; TRACEABILITY RAIL</text>
    <text x="38" y="303" font-size="11.7" fill="#e2e8f0">${t(lang, '모든 핵심 엔티티에 데이터 출처(Source) · 적용 기준일(As-of Date) · 가정(Assumptions) · 변경 이력(Audit Trail) 추적 원칙 적용', 'Every core domain entity tracks Data Provenance · Effective As-of Date · Explicit Assumptions · Change Audit Trail')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 3: Asset One — System Tiers, Security Boundary & OCR Review Sequence
   -------------------------------------------------------------------------- */
export function svgAssetOneSecurityAndOcr(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 670 430" width="670" height="430" font-family="${FONT}">
    <defs>
      <marker id="mLight" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#6c93ff" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>

    <!-- Top Panel: System Tiers & Security Boundary -->
    <rect x="0" y="0" width="670" height="206" rx="5" fill="#1e2636" stroke="#334155"/>
    <text x="16" y="24" font-family="${MONO}" font-size="11.2" font-weight="700" letter-spacing="1.2" fill="#8fb0ff">SYSTEM TIERS &amp; SECURITY BOUNDARIES (MODULAR MONOLITH)</text>

    <!-- Tier 1: Next.js Web + BFF -->
    <rect x="16" y="40" width="184" height="148" rx="4" fill="#111827" stroke="#4c76f6" stroke-width="1.4"/>
    <rect x="16" y="40" width="184" height="24" rx="3" fill="#2451d8"/>
    <text x="26" y="56" font-family="${MONO}" font-size="10.4" font-weight="700" fill="#ffffff">WEB + BFF LAYER</text>
    <text x="26" y="84" font-size="12.8" font-weight="700" fill="#ffffff">Next.js App</text>
    <text x="26" y="104" font-size="11.2" fill="#b9c8e0">• ${t(lang, '자산·계약·원장 UI', 'Asset &amp; Ledger UI')}</text>
    <text x="26" y="122" font-size="11.2" fill="#b9c8e0">• ${t(lang, 'OCR 검토·승인 화면', 'OCR Review Workflow')}</text>
    <text x="26" y="140" font-size="11.2" fill="#b9c8e0">• ${t(lang, 'BFF 세션·토큰 전달', 'BFF Session Relay')}</text>
    <text x="26" y="172" font-family="${MONO}" font-size="10" fill="#8fb0ff">Supabase Auth Client</text>

    <line x1="200" y1="114" x2="232" y2="114" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mLight)"/>
    <text x="216" y="105" text-anchor="middle" font-family="${MONO}" font-size="9.4" fill="#9bb8ff">JWT</text>

    <!-- Tier 2: FastAPI + Domain Engine -->
    <rect x="238" y="40" width="204" height="148" rx="4" fill="#111827" stroke="#6c93ff" stroke-width="1.4"/>
    <rect x="238" y="40" width="204" height="24" rx="3" fill="#18325e"/>
    <text x="248" y="56" font-family="${MONO}" font-size="10.4" font-weight="700" fill="#ffffff">API &amp; BUSINESS ENGINE</text>
    <text x="248" y="84" font-size="12.8" font-weight="700" fill="#ffffff">FastAPI + Python</text>
    <text x="248" y="104" font-size="11.2" fill="#b9c8e0">• ${t(lang, 'JWT/JWKS 서명 검증', 'JWT/JWKS Verification')}</text>
    <text x="248" y="122" font-size="11.2" fill="#b9c8e0">• ${t(lang, '규칙 기반 재무 계산', 'Rule-Based Finance Engine')}</text>
    <text x="248" y="140" font-size="11.2" fill="#b9c8e0">• ${t(lang, '입금 대사 · CSV 처리', 'Reconciliation &amp; CSV')}</text>
    <text x="248" y="172" font-family="${MONO}" font-size="10" fill="#8fb0ff">Trust Boundary #1</text>

    <line x1="442" y1="114" x2="474" y2="114" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mLight)"/>
    <text x="458" y="105" text-anchor="middle" font-family="${MONO}" font-size="9.4" fill="#9bb8ff">RLS</text>

    <!-- Tier 3: Supabase PostgreSQL -->
    <rect x="480" y="40" width="174" height="148" rx="4" fill="#0f213d" stroke="#9bb8ff" stroke-width="1.4"/>
    <rect x="480" y="40" width="174" height="24" rx="3" fill="#091529"/>
    <text x="490" y="56" font-family="${MONO}" font-size="10.4" font-weight="700" fill="#9bb8ff">DATA &amp; POLICY GATE</text>
    <text x="490" y="84" font-size="12.8" font-weight="700" fill="#ffffff">PostgreSQL</text>
    <text x="490" y="104" font-size="11.2" fill="#dbe7ff">• ${t(lang, 'Row-Level Security', 'Row-Level Security')}</text>
    <text x="490" y="122" font-size="11.2" fill="#dbe7ff">• ${t(lang, '원격 청구·입금 원장', 'Remote Ledger Tables')}</text>
    <text x="490" y="140" font-size="11.2" fill="#dbe7ff">• ${t(lang, 'Migration · Seed 관리', 'Schema Migrations')}</text>
    <text x="490" y="172" font-family="${MONO}" font-size="10" fill="#8fb0ff">Trust Boundary #2</text>

    <!-- Bottom Panel: Contract OCR -> Human Review -> Registration Sequence -->
    <rect x="0" y="222" width="670" height="208" rx="5" fill="#1e2636" stroke="#334155"/>
    <text x="16" y="246" font-family="${MONO}" font-size="11.2" font-weight="700" letter-spacing="1.2" fill="#8fb0ff">CONTRACT OCR → HUMAN REVIEW → LEDGER REGISTRATION PIPELINE</text>

    <!-- 4 Step Sequence Flow -->
    <g transform="translate(16, 266)">
      <rect width="144" height="114" rx="4" fill="#111827" stroke="#475569"/>
      <text x="10" y="20" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#8fb0ff">STEP 01</text>
      <text x="10" y="40" font-size="12.3" font-weight="700" fill="#ffffff">${t(lang, '계약서 입력', 'Contract Input')}</text>
      <text x="10" y="60" font-size="10.7" fill="#b9c8e0">${t(lang, '합성 임대차계약서', 'Synthetic lease')}</text>
      <text x="10" y="76" font-size="10.7" fill="#b9c8e0">${t(lang, '로컬 OCR 추출', 'Local OCR parsing')}</text>
      <text x="10" y="100" font-family="${MONO}" font-size="9.9" fill="#94a3b8">Draft Payload</text>
    </g>
    <line x1="160" y1="323" x2="180" y2="323" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mLight)"/>

    <g transform="translate(186, 266)">
      <rect width="148" height="114" rx="4" fill="#18325e" stroke="#4c76f6" stroke-width="1.5"/>
      <text x="10" y="20" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#9bb8ff">STEP 02 · GATE</text>
      <text x="10" y="40" font-size="12.3" font-weight="700" fill="#ffffff">${t(lang, '담당자 검토', 'Human Review')}</text>
      <text x="10" y="60" font-size="10.7" fill="#dbe7ff">${t(lang, 'OCR 추출 필드 대조', 'Verify OCR fields')}</text>
      <text x="10" y="76" font-size="10.7" fill="#dbe7ff">${t(lang, '보증금·임대료 확정', 'Confirm terms')}</text>
      <text x="10" y="100" font-family="${MONO}" font-size="9.9" fill="#9bb8ff">No Blind Auto-Write</text>
    </g>
    <line x1="334" y1="323" x2="354" y2="323" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mLight)"/>

    <g transform="translate(360, 266)">
      <rect width="144" height="114" rx="4" fill="#111827" stroke="#475569"/>
      <text x="10" y="20" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#8fb0ff">STEP 03</text>
      <text x="10" y="40" font-size="12.3" font-weight="700" fill="#ffffff">${t(lang, '계약 등록', 'Lease Commit')}</text>
      <text x="10" y="60" font-size="10.7" fill="#b9c8e0">${t(lang, 'JWT/RLS 권한 확인', 'JWT + RLS check')}</text>
      <text x="10" y="76" font-size="10.7" fill="#b9c8e0">${t(lang, '공간·조건 연결 저장', 'Bind space &amp; terms')}</text>
      <text x="10" y="100" font-family="${MONO}" font-size="9.9" fill="#94a3b8">Remote Postgres</text>
    </g>
    <line x1="504" y1="323" x2="524" y2="323" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mLight)"/>

    <g transform="translate(530, 266)">
      <rect width="124" height="114" rx="4" fill="#2451d8"/>
      <text x="10" y="20" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#dbe7ff">STEP 04</text>
      <text x="10" y="40" font-size="12.3" font-weight="700" fill="#ffffff">${t(lang, '원장·대사', 'Ledger Sync')}</text>
      <text x="10" y="60" font-size="10.7" fill="#e2ecff">${t(lang, '규칙 기반 청구', 'Rule billing')}</text>
      <text x="10" y="76" font-size="10.7" fill="#e2ecff">${t(lang, '입금 대사 반영', 'Cash matching')}</text>
      <text x="10" y="100" font-family="${MONO}" font-size="9.9" fill="#ffffff">Audit Tracked</text>
    </g>

    <text x="16" y="410" font-size="11" fill="#94a3b8">${t(lang, '설계 원칙: 문서 해석(OCR)과 재무 계산(Rule Engine)을 분리하고, 담당자 검토 게이트를 거쳐 원장 오염을 방지', 'Design Principle: Decouples probabilistic OCR parsing from deterministic financial calculation via a mandatory human review gate.')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 4: DaruDesk — Client-Side Compute vs Traditional Server Upload
   -------------------------------------------------------------------------- */
export function svgDaruDeskTopology(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420" font-family="${FONT}">
    <defs>
      <marker id="mDaru" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#2451d8" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>

    <!-- Top Box: Traditional Server Upload Model (Muted Comparison) -->
    <rect x="0" y="0" width="640" height="132" rx="5" fill="#ebeef3" stroke="#cbd5e1"/>
    <text x="16" y="23" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#64748b">CONVENTIONAL SERVER-SIDE FILE TOOL (CONTRAST)</text>

    <rect x="16" y="40" width="132" height="72" rx="4" fill="#ffffff" stroke="#94a3b8"/>
    <text x="82" y="68" text-anchor="middle" font-size="11.8" font-weight="700" fill="#334155">${t(lang, '사용자 기기', 'User Device')}</text>
    <text x="82" y="88" text-anchor="middle" font-size="10.7" fill="#64748b">${t(lang, '원본 파일 업로드', 'Uploads raw file')}</text>

    <line x1="148" y1="76" x2="218" y2="76" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="183" y="66" text-anchor="middle" font-family="${MONO}" font-size="9.9" fill="#64748b">UPLOAD</text>

    <rect x="224" y="40" width="192" height="72" rx="4" fill="#dce1e8" stroke="#94a3b8"/>
    <text x="320" y="66" text-anchor="middle" font-size="11.8" font-weight="700" fill="#334155">${t(lang, '원격 서버 · 임시 저장소', 'Remote Compute &amp; Storage')}</text>
    <text x="320" y="86" text-anchor="middle" font-size="10.7" fill="#475569">${t(lang, '전송 노출 · 서버 연산/스토리지 비용', 'Transfer exposure · Infra cost')}</text>

    <line x1="416" y1="76" x2="486" y2="76" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="451" y="66" text-anchor="middle" font-family="${MONO}" font-size="9.9" fill="#64748b">DOWNLOAD</text>

    <rect x="492" y="40" width="132" height="72" rx="4" fill="#ffffff" stroke="#94a3b8"/>
    <text x="558" y="68" text-anchor="middle" font-size="11.8" font-weight="700" fill="#334155">${t(lang, '결과 파일 수신', 'Result Download')}</text>
    <text x="558" y="88" text-anchor="middle" font-size="10.7" fill="#64748b">${t(lang, '대기열 · 대역폭 병목', 'Queue &amp; egress cost')}</text>

    <!-- Bottom Box: DaruDesk Zero-Upload Browser Architecture -->
    <rect x="0" y="150" width="640" height="270" rx="5" fill="#0f213d"/>
    <rect x="0" y="150" width="640" height="5" fill="#2451d8"/>
    <text x="18" y="178" font-family="${MONO}" font-size="11.2" font-weight="700" letter-spacing="1" fill="#8fb0ff">DARUDESK ARCHITECTURE · BROWSER-INTERNAL EXECUTION</text>

    <!-- Static CDN Delivery -->
    <rect x="18" y="196" width="154" height="156" rx="4" fill="#172d54" stroke="#4c76f6"/>
    <text x="30" y="218" font-family="${MONO}" font-size="10" font-weight="700" fill="#9bb8ff">EDGE DELIVERY</text>
    <text x="30" y="238" font-size="12.8" font-weight="700" fill="#ffffff">Cloudflare Pages</text>
    <text x="30" y="260" font-size="11" fill="#dbe7ff">• ${t(lang, '46개 정적 페이지', '46 static pages')}</text>
    <text x="30" y="278" font-size="11" fill="#dbe7ff">• ${t(lang, 'TypeScript 번들', 'TypeScript app')}</text>
    <text x="30" y="296" font-size="11" fill="#dbe7ff">• ${t(lang, '회원가입 불필요', 'No account gate')}</text>
    <text x="30" y="334" font-family="${MONO}" font-size="9.9" fill="#8fb0ff">Static Assets Only →</text>

    <!-- Browser Sandbox Boundary -->
    <rect x="192" y="196" width="430" height="156" rx="4" fill="#111b2e" stroke="#6c93ff" stroke-width="1.6"/>
    <text x="206" y="216" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#ffffff">LOCAL BROWSER SANDBOX (NO DOCUMENT UPLOAD TO SERVER)</text>

    <rect x="206" y="230" width="122" height="106" rx="3" fill="#1b3057" stroke="#4c76f6"/>
    <text x="267" y="252" text-anchor="middle" font-size="11.7" font-weight="700" fill="#ffffff">${t(lang, '로컬 파일 입력', 'Local Input')}</text>
    <text x="267" y="272" text-anchor="middle" font-size="10.4" fill="#dbe7ff">${t(lang, '이미지 · PDF', 'Images · PDF')}</text>
    <text x="267" y="288" text-anchor="middle" font-size="10.4" fill="#dbe7ff">${t(lang, '일괄 작업 큐', 'Batch Queue')}</text>
    <text x="267" y="318" text-anchor="middle" font-family="${MONO}" font-size="9.9" fill="#9bb8ff">File / Blob API</text>

    <line x1="328" y1="283" x2="346" y2="283" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mDaru)"/>

    <rect x="352" y="230" width="132" height="106" rx="3" fill="#2451d8"/>
    <text x="418" y="252" text-anchor="middle" font-size="11.7" font-weight="700" fill="#ffffff">${t(lang, '브라우저 연산', 'In-Browser Core')}</text>
    <text x="418" y="272" text-anchor="middle" font-size="10.4" fill="#e2ecff">PDF.js 6.5.438</text>
    <text x="418" y="288" text-anchor="middle" font-size="10.4" fill="#e2ecff">CMap · Canvas</text>
    <text x="418" y="304" text-anchor="middle" font-size="10.4" fill="#e2ecff">Tesseract OCR</text>
    <text x="418" y="324" text-anchor="middle" font-family="${MONO}" font-size="9.9" fill="#ffffff">20 Tools</text>

    <line x1="484" y1="283" x2="502" y2="283" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mDaru)"/>

    <rect x="508" y="230" width="100" height="106" rx="3" fill="#1b3057" stroke="#4c76f6"/>
    <text x="558" y="252" text-anchor="middle" font-size="11.7" font-weight="700" fill="#ffffff">${t(lang, '로컬 출력', 'Local Output')}</text>
    <text x="558" y="274" text-anchor="middle" font-size="10.4" fill="#dbe7ff">PDF / JPG</text>
    <text x="558" y="290" text-anchor="middle" font-size="10.4" fill="#dbe7ff">PNG / ZIP</text>
    <text x="558" y="318" text-anchor="middle" font-family="${MONO}" font-size="9.9" fill="#9bb8ff">Zero Egress</text>

    <!-- Honest Caveat Footer -->
    <rect x="18" y="366" width="604" height="38" rx="3" fill="#091529" stroke="#263d6e"/>
    <text x="30" y="382" font-family="${MONO}" font-size="9.9" font-weight="700" fill="#8fb0ff">DESIGN TRADE-OFF &amp; SECURITY BOUNDARY</text>
    <text x="30" y="397" font-size="10.7" fill="#cbd5e1">${t(lang, '서버 파일 전송 노출과 연산 비용을 최소화하나, 브라우저 로컬 처리가 악성 PDF 완전 무해화를 보장하지는 않음', 'Reduces server transmission exposure and compute cost; does not claim complete sanitization of malicious PDFs.')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 5: DaruDesk — Exploded PDF Document Layer & Invisible OCR Text Layer
   -------------------------------------------------------------------------- */
export function svgDaruDeskPdfLayers(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 430" width="650" height="430" font-family="${FONT}">
    <!-- Isometric Exploded Document Stack -->
    <!-- Layer 3 (Top): Invisible OCR Text Layer -->
    <g transform="translate(30, 12)">
      <polygon points="180,20 350,76 230,136 60,80" fill="#2451d8" fill-opacity="0.22" stroke="#6c93ff" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Simulated Invisible Text Bounding Boxes -->
      <g stroke="#9bb8ff" stroke-width="1" fill="#4c76f6" fill-opacity="0.28">
        <polygon points="150,52 245,83 238,90 143,59"/>
        <polygon points="135,66 265,108 258,115 128,73"/>
        <polygon points="120,80 215,111 208,118 113,87"/>
      </g>
      <line x1="340" y1="76" x2="395" y2="76" stroke="#6c93ff" stroke-width="1.3"/>
      <circle cx="340" cy="76" r="3.2" fill="#6c93ff"/>
      <text x="404" y="64" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#8fb0ff">LAYER 02 · INVISIBLE TEXT</text>
      <text x="404" y="83" font-size="13" font-weight="700" fill="#ffffff">${t(lang, '비가시 OCR 텍스트 레이어', 'Invisible OCR Text Layer')}</text>
      <text x="404" y="100" font-size="11.4" fill="#b9c8e0">${t(lang, 'Tesseract 한/영 인식 좌표 정렬', 'Aligned KR/EN searchable text')}</text>
    </g>

    <!-- Vertical Alignment Guides -->
    <g stroke="#4c76f6" stroke-width="1" stroke-dasharray="3 4" opacity="0.6">
      <line x1="210" y1="32" x2="210" y2="275"/>
      <line x1="90" y1="92" x2="90" y2="335"/>
      <line x1="380" y1="88" x2="380" y2="331"/>
    </g>

    <!-- Layer 2 (Middle): Original Visual / Raster Page -->
    <g transform="translate(30, 134)">
      <polygon points="180,20 350,76 230,136 60,80" fill="#f6f4ee" stroke="#cbd5e1" stroke-width="1.6"/>
      <!-- Simulated Document Visual Lines -->
      <g stroke="#142850" stroke-width="2.2" opacity="0.7">
        <line x1="150" y1="54" x2="245" y2="85"/>
        <line x1="135" y1="68" x2="265" y2="110"/>
        <line x1="120" y1="82" x2="215" y2="113"/>
      </g>
      <line x1="340" y1="76" x2="395" y2="76" stroke="#cbd5e1" stroke-width="1.3"/>
      <circle cx="340" cy="76" r="3.2" fill="#cbd5e1"/>
      <text x="404" y="64" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#cbd5e1">LAYER 01 · ORIGINAL VISUAL</text>
      <text x="404" y="83" font-size="13" font-weight="700" fill="#ffffff">${t(lang, '원본 시각 이미지 유지', 'Original Page Preserved')}</text>
      <text x="404" y="100" font-size="11.4" fill="#b9c8e0">${t(lang, 'PDF.js 6.5.438 Legacy + CMap', 'PDF.js 6.5.438 Legacy + CMap')}</text>
    </g>

    <!-- Layer 1 (Bottom): Composite Searchable PDF Output -->
    <g transform="translate(30, 256)">
      <polygon points="180,20 350,76 230,136 60,80" fill="#18325e" stroke="#6c93ff" stroke-width="1.8"/>
      <polygon points="60,80 230,136 230,148 60,92" fill="#0f213d" stroke="#4c76f6"/>
      <polygon points="350,76 230,136 230,148 350,88" fill="#091529" stroke="#4c76f6"/>
      <text x="205" y="85" text-anchor="middle" font-size="12.3" font-weight="700" fill="#ffffff">SEARCHABLE PDF</text>
      <line x1="340" y1="76" x2="395" y2="76" stroke="#6c93ff" stroke-width="1.3"/>
      <circle cx="340" cy="76" r="3.2" fill="#6c93ff"/>
      <text x="404" y="64" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#8fb0ff">OUTPUT · COMPOSITE</text>
      <text x="404" y="83" font-size="13" font-weight="700" fill="#ffffff">${t(lang, '검색 가능한 PDF 생성', 'Searchable PDF Output')}</text>
      <text x="404" y="100" font-size="11.4" fill="#b9c8e0">${t(lang, '기존 텍스트 페이지 자동 제외 정책', 'Auto-skips pages with existing text')}</text>
    </g>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 6: DaruDesk — Cross-Browser & Multi-Suite Validation Matrix
   -------------------------------------------------------------------------- */
export function svgDaruDeskValidationMatrix(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 225" width="1160" height="225" font-family="${FONT}">
    <rect x="0" y="0" width="1160" height="225" rx="5" fill="#ffffff" stroke="#cfd5de" stroke-width="1.2"/>
    <rect x="0" y="0" width="1160" height="32" rx="4" fill="#142850"/>
    <text x="16" y="20" font-family="${MONO}" font-size="11.2" font-weight="700" letter-spacing="1.1" fill="#ffffff">MULTI-LAYER VERIFICATION MATRIX · SEPARATED BY SUITE TYPE (NOT SUMMED)</text>

    <!-- 5 Verification Columns -->
    <g transform="translate(18, 46)">
      <rect width="212" height="158" rx="4" fill="#f6f4ee" stroke="#cbd5e1"/>
      <text x="12" y="22" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#2451d8">01 · UNIT SUITES</text>
      <text x="12" y="48" font-size="20" font-weight="800" fill="#142850">30/30 · 49/49</text>
      <text x="12" y="68" font-size="11.7" font-weight="700" fill="#1d43a8">PASS (Separate Suites)</text>
      <line x1="12" y1="80" x2="200" y2="80" stroke="#cbd5e1"/>
      <text x="12" y="100" font-size="11" fill="#475569">${t(lang, 'Node.js 기반 단위 테스트', 'Node.js unit test runners')}</text>
      <text x="12" y="118" font-size="11" fill="#475569">${t(lang, '핵심 변환·옵션 로직 검증', 'Core transform &amp; policy logic')}</text>
      <text x="12" y="142" font-family="${MONO}" font-size="9.9" fill="#64748b">Independent suites</text>
    </g>

    <g transform="translate(246, 46)">
      <rect width="212" height="158" rx="4" fill="#f6f4ee" stroke="#cbd5e1"/>
      <text x="12" y="22" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#2451d8">02 · CROSS-BROWSER</text>
      <text x="12" y="48" font-size="16" font-weight="800" fill="#142850">Chromium · WebKit</text>
      <text x="12" y="68" font-size="16" font-weight="800" fill="#142850">Firefox</text>
      <line x1="12" y1="80" x2="200" y2="80" stroke="#cbd5e1"/>
      <text x="12" y="100" font-size="11" fill="#475569">${t(lang, '3대 브라우저 엔진 동작 확인', '3 browser engines verified')}</text>
      <text x="12" y="118" font-size="11" fill="#475569">${t(lang, 'Canvas·Blob·PDF.js 호환성', 'Canvas, Blob &amp; PDF.js parity')}</text>
      <text x="12" y="142" font-family="${MONO}" font-size="9.9" fill="#64748b">CI Automated Matrix</text>
    </g>

    <g transform="translate(474, 46)">
      <rect width="212" height="158" rx="4" fill="#f6f4ee" stroke="#cbd5e1"/>
      <text x="12" y="22" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#2451d8">03 · DOCUMENT CHECK</text>
      <text x="12" y="48" font-size="18" font-weight="800" fill="#142850">Poppler QA</text>
      <text x="12" y="68" font-size="11.7" font-weight="700" fill="#1d43a8">PDF Structural Audit</text>
      <line x1="12" y1="80" x2="200" y2="80" stroke="#cbd5e1"/>
      <text x="12" y="100" font-size="11" fill="#475569">${t(lang, '출력 PDF 텍스트 레이어 확인', 'Verifies embedded text layer')}</text>
      <text x="12" y="118" font-size="11" fill="#475569">${t(lang, '페이지 수·구조 무결성 검증', 'Page count &amp; structure check')}</text>
      <text x="12" y="142" font-family="${MONO}" font-size="9.9" fill="#64748b">External PDF Inspector</text>
    </g>

    <g transform="translate(702, 46)">
      <rect width="212" height="158" rx="4" fill="#f6f4ee" stroke="#cbd5e1"/>
      <text x="12" y="22" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#2451d8">04 · SECURITY &amp; UPLOAD</text>
      <text x="12" y="48" font-size="18" font-weight="800" fill="#142850">Zero-Upload</text>
      <text x="12" y="68" font-size="11.7" font-weight="700" fill="#1d43a8">Network &amp; Policy Check</text>
      <line x1="12" y1="80" x2="200" y2="80" stroke="#cbd5e1"/>
      <text x="12" y="100" font-size="11" fill="#475569">${t(lang, '보안 헤더 및 업로드 차단 검사', 'Security headers &amp; no-upload')}</text>
      <text x="12" y="118" font-size="11" fill="#475569">${t(lang, '암호화·서명 PDF 보수적 거부', 'Strict reject on signed PDFs')}</text>
      <text x="12" y="142" font-family="${MONO}" font-size="9.9" fill="#64748b">Automated Guard</text>
    </g>

    <g transform="translate(930, 46)">
      <rect width="212" height="158" rx="4" fill="#0f213d"/>
      <text x="12" y="22" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#8fb0ff">05 · DUAL-HOST QA</text>
      <text x="12" y="48" font-size="20" font-weight="800" fill="#ffffff">252/252 · 15/15</text>
      <text x="12" y="68" font-size="11.7" font-weight="700" fill="#9bb8ff">PASS (Per Host)</text>
      <line x1="12" y1="80" x2="200" y2="80" stroke="#2c467a"/>
      <text x="12" y="100" font-size="11" fill="#dbe7ff">${t(lang, '공식·QA 2개 호스트 각각 검증', 'Verified across both QA hosts')}</text>
      <text x="12" y="118" font-size="11" fill="#dbe7ff">${t(lang, '46개 한영 페이지 라우트 확인', '46 bilingual routes checked')}</text>
      <text x="12" y="142" font-family="${MONO}" font-size="9.9" fill="#8fb0ff">Cloudflare Pages QA</text>
    </g>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 7: PITCH11 — Football Pitch Spatial Coordinate System (Conceptual)
   -------------------------------------------------------------------------- */
export function svgPitch11Spatial(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 350" width="1160" height="350" font-family="${FONT}">
    <!-- Technical Navy Pitch Blueprint (Zero green! Navy/Charcoal/Cobalt blueprint aesthetic) -->
    <rect x="0" y="0" width="1160" height="350" rx="6" fill="#0b172e" stroke="#2a4375" stroke-width="1.4"/>

    <!-- Left 740px: 2D Spatial Coordinate Pitch -->
    <g transform="translate(36, 32)">
      <!-- Coordinate Grid -->
      <g stroke="#1d3563" stroke-width="0.8">
        <line x1="0" y1="56" x2="700" y2="56"/><line x1="0" y1="112" x2="700" y2="112"/>
        <line x1="0" y1="168" x2="700" y2="168"/><line x1="0" y1="224" x2="700" y2="224"/>
        <line x1="116" y1="0" x2="116" y2="280"/><line x1="233" y1="0" x2="233" y2="280"/>
        <line x1="350" y1="0" x2="350" y2="280"/><line x1="466" y1="0" x2="466" y2="280"/>
        <line x1="583" y1="0" x2="583" y2="280"/>
      </g>

      <!-- Pitch Boundary Lines -->
      <rect x="0" y="0" width="700" height="280" fill="none" stroke="#8fb0ff" stroke-width="1.8"/>
      <line x1="350" y1="0" x2="350" y2="280" stroke="#8fb0ff" stroke-width="1.5"/>
      <circle cx="350" cy="140" r="46" fill="none" stroke="#8fb0ff" stroke-width="1.5"/>
      <circle cx="350" cy="140" r="3" fill="#8fb0ff"/>
      <!-- Penalty Areas -->
      <rect x="0" y="64" width="102" height="152" fill="none" stroke="#8fb0ff" stroke-width="1.4"/>
      <rect x="0" y="102" width="38" height="76" fill="none" stroke="#8fb0ff" stroke-width="1.2"/>
      <rect x="598" y="64" width="102" height="152" fill="none" stroke="#8fb0ff" stroke-width="1.4"/>
      <rect x="662" y="102" width="38" height="76" fill="none" stroke="#8fb0ff" stroke-width="1.2"/>

      <!-- Zone Labels -->
      <text x="175" y="18" text-anchor="middle" font-family="${MONO}" font-size="9.9" fill="#6c93ff">BUILD-UP THIRD (X: 0–33)</text>
      <text x="350" y="18" text-anchor="middle" font-family="${MONO}" font-size="9.9" fill="#6c93ff">MIDDLE THIRD (X: 33–66)</text>
      <text x="525" y="18" text-anchor="middle" font-family="${MONO}" font-size="9.9" fill="#6c93ff">FINAL THIRD (X: 66–100)</text>

      <!-- Spatial Occupancy Ellipses (Conceptual) -->
      <ellipse cx="320" cy="140" rx="88" ry="62" fill="#2451d8" fill-opacity="0.18" stroke="#4c76f6" stroke-dasharray="4 3"/>
      <ellipse cx="520" cy="115" rx="70" ry="50" fill="#4c76f6" fill-opacity="0.16" stroke="#8fb0ff" stroke-dasharray="4 3"/>

      <!-- Home Team (Cobalt Nodes — 4-3-3 Conceptual) -->
      <g fill="#2451d8" stroke="#ffffff" stroke-width="1.6">
        <circle cx="48" cy="140" r="9"/><!-- GK -->
        <circle cx="155" cy="48" r="9"/><circle cx="145" cy="108" r="9"/><circle cx="145" cy="172" r="9"/><circle cx="155" cy="232" r="9"/><!-- DEF -->
        <circle cx="290" cy="76" r="9"/><circle cx="268" cy="140" r="9"/><circle cx="290" cy="204" r="9"/><!-- MID -->
        <circle cx="465" cy="56" r="9"/><circle cx="495" cy="140" r="9"/><circle cx="465" cy="224" r="9"/><!-- FWD -->
      </g>
      <g font-family="${MONO}" font-size="8.9" font-weight="700" fill="#ffffff" text-anchor="middle">
        <text x="48" y="143">1</text><text x="155" y="51">2</text><text x="145" y="111">4</text><text x="145" y="175">5</text><text x="155" y="235">3</text>
        <text x="290" y="79">8</text><text x="268" y="143">6</text><text x="290" y="207">10</text>
        <text x="465" y="59">7</text><text x="495" y="143">9</text><text x="465" y="227">11</text>
      </g>

      <!-- Tactical Passing / Action Vectors -->
      <g stroke="#9bb8ff" stroke-width="1.4" stroke-dasharray="3 3" fill="none">
        <path d="M277 140 L456 62"/>
        <path d="M474 62 L492 131"/>
        <path d="M504 140 L630 132" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="none"/>
      </g>

      <!-- Opponent Defensive Block (Hollow Slate Nodes) -->
      <g fill="#161b24" stroke="#94a3b8" stroke-width="1.5">
        <circle cx="652" cy="140" r="8"/>
        <circle cx="560" cy="64" r="8"/><circle cx="568" cy="116" r="8"/><circle cx="568" cy="164" r="8"/><circle cx="560" cy="216" r="8"/>
        <circle cx="430" cy="96" r="8"/><circle cx="422" cy="140" r="8"/><circle cx="430" cy="184" r="8"/>
      </g>

      <!-- Axes Legend -->
      <text x="0" y="298" font-family="${MONO}" font-size="10" fill="#8fb0ff">ORIGIN (0,0) · X-AXIS: PITCH LENGTH · Y-AXIS: PITCH WIDTH (CONCEPTUAL SPATIAL MODEL)</text>
    </g>

    <!-- Right 360px: Spatial & Tactical Modeling Callouts -->
    <g transform="translate(768, 32)">
      <rect width="358" height="280" rx="4" fill="#132342" stroke="#2c467a"/>
      <text x="18" y="28" font-family="${MONO}" font-size="10.7" font-weight="700" fill="#8fb0ff">SPATIAL &amp; STATE MODELING</text>
      <text x="18" y="52" font-size="14" font-weight="700" fill="#ffffff">${t(lang, '좌표·포메이션·전술 연계', 'Coordinates, Formation &amp; Tactics')}</text>
      <line x1="18" y1="64" x2="340" y2="64" stroke="#2a4375"/>

      <text x="18" y="90" font-size="11.8" font-weight="700" fill="#9bb8ff">01 · ${t(lang, '공간 좌표 모듈 (Geometry)', 'Spatial Geometry Module')}</text>
      <text x="18" y="108" font-size="11.2" fill="#dbe7ff">${t(lang, '경기장 좌표계와 구역 기반 위치·거리 계산', 'Pitch coordinate frame &amp; positional geometry')}</text>

      <text x="18" y="140" font-size="11.8" font-weight="700" fill="#9bb8ff">02 · ${t(lang, '공격·수비 포메이션 &amp; 선수 상태', 'Attack/Defense Shape &amp; Player State')}</text>
      <text x="18" y="158" font-size="11.2" fill="#dbe7ff">${t(lang, '선발 11명 + 교체 5명, 팀 훈련 및 전술 상태 반영', '11 starters + 5 subs, training &amp; tactical state')}</text>

      <text x="18" y="190" font-size="11.8" font-weight="700" fill="#9bb8ff">03 · ${t(lang, '행동 계획 및 결정론적 실행', 'Action Planner &amp; Deterministic Core')}</text>
      <text x="18" y="208" font-size="11.2" fill="#dbe7ff">${t(lang, '시드 난수 기반 재현 가능한 경기 이벤트 생성', 'Seeded RNG enables reproducible match events')}</text>

      <rect x="18" y="228" width="322" height="36" rx="3" fill="#0b172e" stroke="#2a4375"/>
      <text x="28" y="244" font-family="${MONO}" font-size="9.6" fill="#8fb0ff">MODELING BOUNDARY</text>
      <text x="28" y="258" font-size="10.4" fill="#b9c8e0">${t(lang, '개념적 공간 표현 (미확인 물리 수식·확률분포 미생성)', 'Conceptual model; unverified physics formulas omitted')}</text>
    </g>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 8: PITCH11 — Match State Transition & Deterministic Tick Loop
   -------------------------------------------------------------------------- */
export function svgPitch11StateMachine(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 420" width="620" height="420" font-family="${FONT}">
    <defs>
      <marker id="mP11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#2451d8" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>

    <rect x="0" y="0" width="620" height="420" rx="5" fill="#ffffff" stroke="#cfd5de" stroke-width="1.2"/>
    <rect x="0" y="0" width="620" height="32" rx="4" fill="#142850"/>
    <text x="16" y="20" font-family="${MONO}" font-size="11" font-weight="700" letter-spacing="1" fill="#ffffff">MATCH STATE TRANSITION &amp; DETERMINISTIC EXECUTION LOOP</text>

    <!-- State 1: Match Prep -->
    <rect x="24" y="54" width="170" height="66" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.4"/>
    <text x="36" y="74" font-family="${MONO}" font-size="9.9" font-weight="700" fill="#2451d8">STATE 01</text>
    <text x="36" y="93" font-size="12.8" font-weight="700" fill="#142850">${t(lang, '경기 준비 · 포메이션', 'Match Preparation')}</text>
    <text x="36" y="109" font-size="10.4" fill="#526071">match-preparation.js</text>

    <line x1="194" y1="87" x2="232" y2="87" stroke="#2451d8" stroke-width="1.8" marker-end="url(#mP11)"/>

    <!-- State 2: Session & Clock Init -->
    <rect x="238" y="54" width="170" height="66" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.4"/>
    <text x="250" y="74" font-family="${MONO}" font-size="9.9" font-weight="700" fill="#2451d8">STATE 02</text>
    <text x="250" y="93" font-size="12.8" font-weight="700" fill="#142850">${t(lang, '세션 · 시계 초기화', 'Session &amp; Clock')}</text>
    <text x="250" y="109" font-size="10.4" fill="#526071">shared-match-clock.js</text>

    <line x1="408" y1="87" x2="446" y2="87" stroke="#2451d8" stroke-width="1.8" marker-end="url(#mP11)"/>

    <!-- State 3: Seeded RNG -->
    <rect x="452" y="54" width="144" height="66" rx="4" fill="#0f213d"/>
    <text x="464" y="74" font-family="${MONO}" font-size="9.9" font-weight="700" fill="#8fb0ff">SEEDED RNG</text>
    <text x="464" y="93" font-size="12.8" font-weight="700" fill="#ffffff">${t(lang, '결정론적 난수', 'Deterministic')}</text>
    <text x="464" y="109" font-size="10.4" fill="#9bb8ff">random.js</text>

    <!-- Down Arrow into Simulation Loop -->
    <line x1="323" y1="120" x2="323" y2="152" stroke="#2451d8" stroke-width="1.8" marker-end="url(#mP11)"/>

    <!-- Central Active Match Loop Box -->
    <rect x="24" y="158" width="572" height="148" rx="5" fill="#f0f4ff" stroke="#2451d8" stroke-width="1.6"/>
    <text x="38" y="180" font-family="${MONO}" font-size="10.4" font-weight="700" fill="#1d43a8">ACTIVE SIMULATION TICK LOOP (engine.js / offline-match-engine.js)</text>

    <rect x="38" y="196" width="164" height="86" rx="4" fill="#ffffff" stroke="#2451d8"/>
    <text x="48" y="216" font-size="11.8" font-weight="700" fill="#142850">${t(lang, '행동 계획 · 공간 계산', 'Planner &amp; Geometry')}</text>
    <text x="48" y="236" font-size="10.4" fill="#475569">planner.js</text>
    <text x="48" y="252" font-size="10.4" fill="#475569">geometry.js</text>
    <text x="48" y="270" font-size="10.2" fill="#1d43a8">${t(lang, '전술·위치 상태 평가', 'Tactical state eval')}</text>

    <line x1="202" y1="239" x2="224" y2="239" stroke="#2451d8" stroke-width="1.8" marker-end="url(#mP11)"/>

    <rect x="230" y="196" width="160" height="86" rx="4" fill="#2451d8"/>
    <text x="240" y="216" font-size="11.8" font-weight="700" fill="#ffffff">${t(lang, '슈팅 · 이벤트 생성', 'Shot &amp; Events')}</text>
    <text x="240" y="236" font-size="10.4" fill="#dbe7ff">shot-engine.js</text>
    <text x="240" y="252" font-size="10.4" fill="#dbe7ff">game-model.js</text>
    <text x="240" y="270" font-size="10.2" fill="#ffffff">${t(lang, '득점·점유·이벤트 기록', 'Score &amp; event log')}</text>

    <line x1="390" y1="239" x2="412" y2="239" stroke="#2451d8" stroke-width="1.8" marker-end="url(#mP11)"/>

    <rect x="418" y="196" width="164" height="86" rx="4" fill="#ffffff" stroke="#2451d8"/>
    <text x="428" y="216" font-size="11.8" font-weight="700" fill="#142850">${t(lang, '규칙 · 심판 판정', 'Referee Core')}</text>
    <text x="428" y="236" font-size="10.4" fill="#475569">referee-core.js</text>
    <text x="428" y="252" font-size="10.4" fill="#475569">${t(lang, '반칙·재개·시간 갱신', 'Rules &amp; clock step')}</text>
    <text x="428" y="270" font-size="10.2" fill="#1d43a8">↺ ${t(lang, '다음 틱 반복', 'Next tick until FT')}</text>

    <!-- Down Arrow to Finalization -->
    <line x1="310" y1="306" x2="310" y2="334" stroke="#2451d8" stroke-width="1.8" marker-end="url(#mP11)"/>

    <!-- Final State: Full-Time & League Rollup -->
    <rect x="24" y="340" width="572" height="60" rx="4" fill="#142850"/>
    <text x="38" y="362" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#8fb0ff">FULL-TIME · SEASON &amp; VALIDATION OUTPUT</text>
    <text x="38" y="384" font-size="11.4" font-weight="600" fill="#ffffff">${t(lang, '리그 일정·순위 갱신 (league-schedule) · 시즌 리허설 (ops) · 전술 균형 리포트', 'League Standings (league-schedule) · Season Rehearsal (ops) · Tactical Balance Report')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 9: PITCH11 — Season Hierarchy & Workers/D1/JWT Isolation
   -------------------------------------------------------------------------- */
export function svgPitch11Hierarchy(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420" font-family="${FONT}">
    <!-- Top Half: Club -> League -> Season Hierarchy -->
    <rect x="0" y="0" width="640" height="196" rx="5" fill="#1e2636" stroke="#334155"/>
    <text x="16" y="24" font-family="${MONO}" font-size="11" font-weight="700" fill="#8fb0ff">GAME DOMAIN HIERARCHY · MATCH → LEAGUE → SEASON</text>

    <g transform="translate(16, 42)">
      <rect width="186" height="136" rx="4" fill="#0f213d" stroke="#4c76f6"/>
      <text x="12" y="22" font-family="${MONO}" font-size="10" font-weight="700" fill="#9bb8ff">TIER 1 · SEASON</text>
      <text x="12" y="44" font-size="13.3" font-weight="700" fill="#ffffff">${t(lang, '시즌 운영 체계', 'Season Lifecycle')}</text>
      <text x="12" y="68" font-size="11" fill="#dbe7ff">• ${t(lang, '20개 구단 리그 관리', '20-club league UI')}</text>
      <text x="12" y="86" font-size="11" fill="#dbe7ff">• ${t(lang, '190/190 경기 진행 추적', '190/190 fixtures tracked')}</text>
      <text x="12" y="104" font-size="11" fill="#dbe7ff">• ${t(lang, '시즌 리허설 검증', 'Season rehearsal ops')}</text>
      <text x="12" y="124" font-family="${MONO}" font-size="9.6" fill="#8fb0ff">28-Day Season: Flagged</text>
    </g>

    <g transform="translate(226, 42)">
      <rect width="186" height="136" rx="4" fill="#111827" stroke="#475569"/>
      <text x="12" y="22" font-family="${MONO}" font-size="10" font-weight="700" fill="#8fb0ff">TIER 2 · CLUB &amp; SQUAD</text>
      <text x="12" y="44" font-size="13.3" font-weight="700" fill="#ffffff">${t(lang, '구단 · 스쿼드 · 훈련', 'Club &amp; Squad')}</text>
      <text x="12" y="68" font-size="11" fill="#b9c8e0">• ${t(lang, '선발 11명 + 교체 5명', '11 starters + 5 subs')}</text>
      <text x="12" y="86" font-size="11" fill="#b9c8e0">• ${t(lang, '공격/수비 포메이션', 'Attack/defense shape')}</text>
      <text x="12" y="104" font-size="11" fill="#b9c8e0">• ${t(lang, '팀 훈련 및 선수 상태', 'Team training &amp; state')}</text>
      <text x="12" y="124" font-family="${MONO}" font-size="9.6" fill="#94a3b8">Player / Manager Career</text>
    </g>

    <g transform="translate(436, 42)">
      <rect width="188" height="136" rx="4" fill="#2451d8"/>
      <text x="12" y="22" font-family="${MONO}" font-size="10" font-weight="700" fill="#dbe7ff">TIER 3 · FIXTURE</text>
      <text x="12" y="44" font-size="13.3" font-weight="700" fill="#ffffff">${t(lang, '개별 경기 세션', 'Match Session')}</text>
      <text x="12" y="68" font-size="11" fill="#e2ecff">• ${t(lang, '공유 경기 세션·시계', 'Shared session &amp; clock')}</text>
      <text x="12" y="86" font-size="11" fill="#e2ecff">• ${t(lang, '결정론적 이벤트 로그', 'Deterministic event log')}</text>
      <text x="12" y="104" font-size="11" fill="#e2ecff">• ${t(lang, '결과·스코어 확정', 'Scoreline &amp; table sync')}</text>
      <text x="12" y="124" font-family="${MONO}" font-size="9.6" fill="#ffffff">Zero npm deps core</text>
    </g>

    <!-- Bottom Half: Two Isolated Runtime Environments -->
    <rect x="0" y="212" width="640" height="208" rx="5" fill="#1e2636" stroke="#334155"/>
    <text x="16" y="236" font-family="${MONO}" font-size="11" font-weight="700" fill="#8fb0ff">RUNTIME ISOLATION · PROTECTED ALPHA VS. STANDALONE PRACTICE</text>

    <!-- Protected Alpha Worker -->
    <rect x="16" y="254" width="308" height="148" rx="4" fill="#0f213d" stroke="#6c93ff" stroke-width="1.4"/>
    <text x="28" y="276" font-family="${MONO}" font-size="10" font-weight="700" fill="#8fb0ff">ENV A · PROTECTED ALPHA</text>
    <text x="28" y="298" font-size="13.3" font-weight="700" fill="#ffffff">Cloudflare Workers + D1</text>
    <text x="28" y="320" font-size="11" fill="#dbe7ff">• ${t(lang, 'Cloudflare Access JWT 인증 게이트', 'Cloudflare Access JWT Auth Gate')}</text>
    <text x="28" y="338" font-size="11" fill="#dbe7ff">• ${t(lang, '사용자별 게임 상태·데이터 격리', 'Per-user state &amp; data isolation')}</text>
    <text x="28" y="356" font-size="11" fill="#dbe7ff">• ${t(lang, '운영 작업 대기열 (ops/queue.js)', 'Operational task queue')}</text>
    <text x="28" y="384" font-family="${MONO}" font-size="9.8" fill="#9bb8ff">Prod D1 Migration / Secrets: Pending</text>

    <!-- Standalone Practice Build -->
    <rect x="340" y="254" width="284" height="148" rx="4" fill="#111827" stroke="#64748b"/>
    <text x="352" y="276" font-family="${MONO}" font-size="10" font-weight="700" fill="#cbd5e1">ENV B · STANDALONE PRACTICE</text>
    <text x="352" y="298" font-size="13.3" font-weight="700" fill="#ffffff">${t(lang, '독립 BOT 연습 리그', 'Isolated BOT League')}</text>
    <text x="352" y="320" font-size="11" fill="#b9c8e0">• ${t(lang, '8개 팀 · 56경기 규모 검증 완료', '8 teams · 56 matches verified')}</text>
    <text x="352" y="338" font-size="11" fill="#b9c8e0">• ${t(lang, '브라우저 localStorage 독립 저장', 'Local browser localStorage')}</text>
    <text x="352" y="356" font-size="11" fill="#b9c8e0">• ${t(lang, '공식 리그 데이터와 완전 분리', 'Fully isolated from official records')}</text>
    <text x="352" y="384" font-family="${MONO}" font-size="9.8" fill="#94a3b8">Offline Regression Harness</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 10: Twine — Two-User Pairing, Approval & RLS Access Control Graph
   -------------------------------------------------------------------------- */
export function svgTwinePairingRls(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 400" width="580" height="400" font-family="${FONT}">
    <defs>
      <marker id="mTw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#2451d8" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>

    <rect x="0" y="0" width="580" height="400" rx="5" fill="#ffffff" stroke="#cfd5de" stroke-width="1.2"/>
    <rect x="0" y="0" width="580" height="32" rx="4" fill="#142850"/>
    <text x="16" y="20" font-family="${MONO}" font-size="10.7" font-weight="700" letter-spacing="1" fill="#ffffff">1:1 PAIRING STATE MACHINE &amp; ROW-LEVEL SECURITY GATE</text>

    <!-- User A & User B Nodes -->
    <g transform="translate(26, 52)">
      <rect width="160" height="72" rx="4" fill="#f0f4ff" stroke="#2451d8" stroke-width="1.5"/>
      <text x="80" y="26" text-anchor="middle" font-family="${MONO}" font-size="10" font-weight="700" fill="#1d43a8">USER A (INVITER)</text>
      <text x="80" y="46" text-anchor="middle" font-size="12.3" font-weight="700" fill="#142850">${t(lang, 'OTP 인증 · 초대 생성', 'OTP Auth · Invite')}</text>
      <text x="80" y="62" text-anchor="middle" font-size="10.2" fill="#475569">Supabase Auth</text>
    </g>

    <g transform="translate(394, 52)">
      <rect width="160" height="72" rx="4" fill="#f0f4ff" stroke="#2451d8" stroke-width="1.5"/>
      <text x="80" y="26" text-anchor="middle" font-family="${MONO}" font-size="10" font-weight="700" fill="#1d43a8">USER B (PARTNER)</text>
      <text x="80" y="46" text-anchor="middle" font-size="12.3" font-weight="700" fill="#142850">${t(lang, 'OTP 인증 · 연결 승인', 'OTP Auth · Approve')}</text>
      <text x="80" y="62" text-anchor="middle" font-size="10.2" fill="#475569">Mutual Consent</text>
    </g>

    <!-- Arrows to Pending Gate -->
    <line x1="186" y1="88" x2="226" y2="88" stroke="#2451d8" stroke-width="1.6" marker-end="url(#mTw)"/>
    <line x1="394" y1="88" x2="354" y2="88" stroke="#2451d8" stroke-width="1.6" marker-end="url(#mTw)"/>

    <!-- Pending / Pre-Approval RLS Gate -->
    <rect x="232" y="52" width="116" height="72" rx="4" fill="#161b24"/>
    <text x="290" y="76" text-anchor="middle" font-family="${MONO}" font-size="9.9" font-weight="700" fill="#8fb0ff">RLS GATE</text>
    <text x="290" y="96" text-anchor="middle" font-size="11.7" font-weight="700" fill="#ffffff">${t(lang, '승인 전 차단', 'Pre-Approval')}</text>
    <text x="290" y="112" text-anchor="middle" font-family="${MONO}" font-size="10.2" fill="#9bb8ff">0 ROWS</text>

    <!-- Verified Pre-Approval Callout -->
    <rect x="26" y="146" width="528" height="68" rx="4" fill="#f6f4ee" stroke="#94a3b8"/>
    <text x="40" y="168" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#1d43a8">VERIFIED ACCESS-CONTROL BEHAVIOR (DEV ENVIRONMENT)</text>
    <text x="40" y="188" font-size="11.4" fill="#142850">${t(lang, '연결 승인 이전 요청자가 공간(Space)·멤버십(Membership) 테이블을 직접 조회 시 각각 0행 반환 확인', 'Direct query to Space and Membership tables by an unapproved requester returns 0 rows each.')}</text>
    <text x="40" y="204" font-size="10.4" fill="#526071">${t(lang, '※ 해당 조건의 접근제어 검증 결과이며 전체 시스템 보안 감사를 의미하지 않음', 'Note: Verifies this specific RLS condition; does not constitute a full system security audit.')}</text>

    <!-- Down Arrow to Approved Couple Space -->
    <line x1="290" y1="214" x2="290" y2="246" stroke="#2451d8" stroke-width="2" marker-end="url(#mTw)"/>

    <!-- Approved Couple Space Box -->
    <rect x="26" y="252" width="528" height="126" rx="5" fill="#0f213d"/>
    <text x="42" y="276" font-family="${MONO}" font-size="10.4" font-weight="700" fill="#8fb0ff">APPROVED STATE · PRIVATE 1:1 COUPLE SPACE</text>
    <text x="42" y="300" font-size="13.5" font-weight="700" fill="#ffffff">${t(lang, '승인된 두 멤버만 접근 가능한 전용 대화·사진 공간', 'Exclusive Conversation &amp; Photo Space for Two Approved Members')}</text>
    <line x1="42" y1="312" x2="538" y2="312" stroke="#2c467a"/>

    <text x="42" y="334" font-size="11.4" fill="#dbe7ff">• ${t(lang, 'PostgreSQL Row-Level Security로 공간·멤버십·메시지 접근 경계 강제', 'PostgreSQL RLS enforces strict space, membership &amp; message boundaries')}</text>
    <text x="42" y="354" font-size="11.4" fill="#dbe7ff">• ${t(lang, '재접속 시 세션 복구 및 기존 대화 이력 유지 (Native SecureStore / Web localStorage)', 'Session persistence &amp; history recovery via Native SecureStore (web preview: localStorage)')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 11: Twine — Message Delivery Sequence & MLS Conceptual Trust Boundary
   -------------------------------------------------------------------------- */
export function svgTwineSequence(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 320" width="1160" height="320" font-family="${FONT}">
    <defs>
      <marker id="mSeq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#6c93ff" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>

    <rect x="0" y="0" width="1160" height="320" rx="5" fill="#1e2636" stroke="#334155"/>
    <text x="18" y="24" font-family="${MONO}" font-size="11.2" font-weight="700" letter-spacing="1.1" fill="#8fb0ff">MESSAGE DELIVERY SEQUENCE · MLS CONCEPTUAL BOUNDARY · REALTIME &amp; PUSH PIPELINE</text>

    <!-- Lifelines (5 Actors) -->
    <g transform="translate(0, 40)">
      <!-- Actor Boxes -->
      <rect x="24" y="0" width="176" height="44" rx="4" fill="#2451d8"/>
      <text x="112" y="19" text-anchor="middle" font-size="11.8" font-weight="700" fill="#ffffff">Device A (Sender)</text>
      <text x="112" y="35" text-anchor="middle" font-family="${MONO}" font-size="9.6" fill="#dbe7ff">Expo · SecureStore · MLS</text>

      <rect x="256" y="0" width="184" height="44" rx="4" fill="#0f213d" stroke="#6c93ff"/>
      <text x="348" y="19" text-anchor="middle" font-size="11.8" font-weight="700" fill="#ffffff">Supabase Postgres</text>
      <text x="348" y="35" text-anchor="middle" font-family="${MONO}" font-size="9.6" fill="#9bb8ff">Auth · RLS · Message Store</text>

      <rect x="496" y="0" width="176" height="44" rx="4" fill="#0f213d" stroke="#6c93ff"/>
      <text x="584" y="19" text-anchor="middle" font-size="11.8" font-weight="700" fill="#ffffff">Supabase Realtime</text>
      <text x="584" y="35" text-anchor="middle" font-family="${MONO}" font-size="9.6" fill="#9bb8ff">Foreground Subscription</text>

      <rect x="728" y="0" width="184" height="44" rx="4" fill="#111827" stroke="#64748b"/>
      <text x="820" y="19" text-anchor="middle" font-size="11.8" font-weight="700" fill="#ffffff">Push Workers</text>
      <text x="820" y="35" text-anchor="middle" font-family="${MONO}" font-size="9.6" fill="#94a3b8">Send 1m · Receipt 5m</text>

      <rect x="968" y="0" width="168" height="44" rx="4" fill="#2451d8"/>
      <text x="1052" y="19" text-anchor="middle" font-size="11.8" font-weight="700" fill="#ffffff">Device B (Partner)</text>
      <text x="1052" y="35" text-anchor="middle" font-family="${MONO}" font-size="9.6" fill="#dbe7ff">Expo · MLS · Android Push</text>

      <!-- Vertical Dashed Lifelines -->
      <g stroke="#3b4d6b" stroke-width="1.2" stroke-dasharray="4 4">
        <line x1="112" y1="44" x2="112" y2="246"/>
        <line x1="348" y1="44" x2="348" y2="246"/>
        <line x1="584" y1="44" x2="584" y2="246"/>
        <line x1="820" y1="44" x2="820" y2="246"/>
        <line x1="1052" y1="44" x2="1052" y2="246"/>
      </g>

      <!-- MLS Trust Boundary Bracket -->
      <rect x="14" y="54" width="1132" height="32" rx="3" fill="#2451d8" fill-opacity="0.16" stroke="#4c76f6" stroke-dasharray="5 3"/>
      <text x="580" y="74" text-anchor="middle" font-family="${MONO}" font-size="10.2" font-weight="700" fill="#9bb8ff">${t(lang, 'CONCEPTUAL MLS SECURITY BOUNDARY · 단말 간 MLS 초기 연결·양방향 송수신 검증 (내부 암호 세부 구현 추정 제외)', 'CONCEPTUAL MLS SECURITY BOUNDARY · ENDPOINT PAIRING &amp; BIDIRECTIONAL TRANSPORT (NO ASSUMED INTERNAL CRYPTO PRIMITIVES)')}</text>

      <!-- Step 1: Send Message -->
      <line x1="112" y1="112" x2="342" y2="112" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mSeq)"/>
      <text x="227" y="104" text-anchor="middle" font-size="11.2" font-weight="600" fill="#ffffff">1. ${t(lang, '인증된 메시지 전송 + RLS 검증', 'Authenticated Send + RLS Check')}</text>

      <!-- Step 2: Foreground Realtime Path -->
      <line x1="348" y1="146" x2="578" y2="146" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mSeq)"/>
      <text x="463" y="138" text-anchor="middle" font-size="11" fill="#dbe7ff">2a. ${t(lang, 'DB 이벤트 발행', 'Broadcast Event')}</text>

      <line x1="584" y1="146" x2="1046" y2="146" stroke="#6c93ff" stroke-width="1.8" marker-end="url(#mSeq)"/>
      <text x="815" y="138" text-anchor="middle" font-size="11" font-weight="600" fill="#ffffff">2b. ${t(lang, 'Foreground Realtime 즉시 수신 (PASS)', 'Foreground Realtime Delivery (PASS)')}</text>

      <!-- Step 3: Background / Offline Push Path -->
      <line x1="348" y1="186" x2="814" y2="186" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mSeq)"/>
      <text x="581" y="178" text-anchor="middle" font-size="11" fill="#cbd5e1">3a. ${t(lang, 'Push 대기열 적재 → Send Worker (1분 주기)', 'Enqueue Notification → Send Worker (1m cadence)')}</text>

      <line x1="820" y1="186" x2="1046" y2="186" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mSeq)"/>
      <text x="933" y="178" text-anchor="middle" font-size="11" fill="#dbe7ff">3b. Expo Push</text>

      <!-- Step 4: Receipt Polling & Caveat -->
      <line x1="1052" y1="224" x2="826" y2="224" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 3" marker-end="url(#mSeq)"/>
      <text x="939" y="216" text-anchor="middle" font-size="10.4" fill="#94a3b8">4. Receipt Worker (5m) · ${t(lang, '초기 Backlog 3/3 처리', 'Backlog 3/3')}</text>

      <text x="24" y="266" font-size="10.7" fill="#94a3b8">${t(lang, '검증 한계 구분: Expo Receipt 수신은 전달 확인 단계이며, 사용자 단말 화면의 실제 알림 표시 완료와는 구분하여 해석', 'Delivery Distinction: Expo Push Receipt confirms broker handoff and is distinct from guaranteed on-screen display on the recipient device.')}</text>
    </g>
  </svg>`;
}

/* --------------------------------------------------------------------------
   SVG 12: Cross-Project 12-Competency x 4-Project Evidence Matrix
   -------------------------------------------------------------------------- */
export function svgCompetencyMatrix(lang) {
  const rows = [
    [t(lang, '제품 전략 (Product Strategy)', 'Product Strategy'), '●', '●', '●', '●', t(lang, '산업 문제 정의 → 제품 구조화', 'Domain problem to product model')],
    [t(lang, '요구사항 정의 (Requirements)', 'Requirements Engineering'), '●', '●', '●', '●', t(lang, '업무 규칙·제한 정책·경계 명문화', 'Explicit rules, limits &amp; boundaries')],
    [t(lang, '시스템 아키텍처 (Architecture)', 'System Architecture'), '●', '●', '●', '●', t(lang, 'Modular Monolith · Client · Workers · Mobile', 'Monolith · Client-only · Workers · Mobile')],
    [t(lang, '데이터 모델링 (Data Modeling)', 'Data Modeling'), '●', '◐', '●', '●', t(lang, '비1:1 부동산 모델 · 시즌 상태 · 1:1 멤버십', 'Non-1:1 Asset · Season State · 1:1 Space')],
    [t(lang, '비즈니스 로직 (Business Logic)', 'Business Logic'), '●', '●', '●', '◐', t(lang, '청구/대사 엔진 · OCR 정책 · 경기 시뮬레이션', 'Billing engine · OCR rules · Match sim')],
    [t(lang, '프론트·백엔드 구현 (Full-Stack)', 'Frontend &amp; Backend'), '●', '●', '●', '●', t(lang, 'Next.js/FastAPI · TS · JS/Workers · RN/Expo', 'Next.js/FastAPI · TS · Workers · RN/Expo')],
    [t(lang, 'API 통합 (API Integration)', 'API Integration'), '●', '◐', '●', '●', t(lang, 'BFF ↔ FastAPI · Supabase · Expo Push', 'BFF ↔ FastAPI · Supabase · Expo Push')],
    [t(lang, '인증·인가 (AuthN &amp; AuthZ)', 'AuthN &amp; AuthZ'), '●', '○', '●', '●', t(lang, 'JWT/JWKS · Cloudflare Access · OTP + RLS', 'JWT/JWKS · CF Access · OTP + RLS')],
    [t(lang, '테스트·QA (Testing &amp; QA)', 'Testing &amp; QA'), '●', '●', '●', '●', t(lang, '38/38 · 30/30&amp;49/49 · 56경기 · 151/151(브랜치)', '38/38 · Unit/E2E · 56-match · 151/151(branch)')],
    [t(lang, 'CI/CD 자동화 (CI/CD)', 'CI/CD'), '◐', '●', '◐', '●', t(lang, 'GitHub Actions 교차 브라우저·오프라인 CI', 'GitHub Actions cross-browser &amp; offline CI')],
    [t(lang, '클라우드 배포 (Cloud Deployment)', 'Cloud Deployment'), '◐', '●', '●', '◐', t(lang, 'Cloudflare Pages QA · Protected Alpha Worker', 'Cloudflare Pages QA · Protected Alpha')],
    [t(lang, '보안·운영 거버넌스 (Governance)', 'Security &amp; Governance'), '●', '●', '●', '●', t(lang, 'RLS 격리 · Zero-Upload · MLS 경계 · 범위 구분', 'RLS · Zero-Upload · MLS · Honest scope')]
  ];

  const rowSvg = rows
    .map((r, i) => {
      const y = 68 + i * 33;
      const bg = i % 2 === 0 ? '#1b2333' : '#161d2b';
      const dot = (val, cx) => {
        if (val === '●') return `<circle cx="${cx}" cy="${y + 16}" r="6.5" fill="#4c76f6"/><circle cx="${cx}" cy="${y + 16}" r="2.5" fill="#ffffff"/>`;
        if (val === '◐') return `<circle cx="${cx}" cy="${y + 16}" r="6.5" fill="none" stroke="#8fb0ff" stroke-width="1.8"/><path d="M${cx} ${y + 9.5} A6.5 6.5 0 0 1 ${cx} ${y + 22.5} Z" fill="#8fb0ff"/>`;
        return `<circle cx="${cx}" cy="${y + 16}" r="5.5" fill="none" stroke="#475569" stroke-width="1.4"/>`;
      };
      return `
        <rect x="16" y="${y}" width="1128" height="32" fill="${bg}"/>
        <text x="28" y="${y + 20}" font-size="11.6" font-weight="600" fill="#f1f5f9">${r[0]}</text>
        ${dot(r[1], 365)}
        ${dot(r[2], 485)}
        ${dot(r[3], 605)}
        ${dot(r[4], 725)}
        <text x="795" y="${y + 20}" font-size="11.2" fill="#cbd5e1">${r[5]}</text>
      `;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 492" width="1160" height="492" font-family="${FONT}">
    <rect x="0" y="0" width="1160" height="492" rx="5" fill="#111827" stroke="#2c3e5e" stroke-width="1.2"/>
    <rect x="0" y="0" width="1160" height="58" rx="4" fill="#0f213d"/>
    <text x="28" y="34" font-family="${MONO}" font-size="11.7" font-weight="700" fill="#8fb0ff">12 ENGINEERING COMPETENCIES</text>
    <text x="365" y="34" text-anchor="middle" font-family="${MONO}" font-size="11.2" font-weight="700" fill="#ffffff">ASSET ONE</text>
    <text x="485" y="34" text-anchor="middle" font-family="${MONO}" font-size="11.2" font-weight="700" fill="#ffffff">DARUDESK</text>
    <text x="605" y="34" text-anchor="middle" font-family="${MONO}" font-size="11.2" font-weight="700" fill="#ffffff">PITCH11</text>
    <text x="725" y="34" text-anchor="middle" font-family="${MONO}" font-size="11.2" font-weight="700" fill="#ffffff">TWINE</text>
    <text x="795" y="34" font-family="${MONO}" font-size="11.2" font-weight="700" fill="#8fb0ff">VERIFIED IMPLEMENTATION EVIDENCE</text>

    ${rowSvg}

    <!-- Legend Footer -->
    <g transform="translate(28, 474)">
      <circle cx="6" cy="-4" r="5" fill="#4c76f6"/><circle cx="6" cy="-4" r="2" fill="#ffffff"/>
      <text x="18" y="0" font-size="10.7" fill="#cbd5e1">${t(lang, '핵심 설계·구현 근거 확인', 'Primary Verified Depth')}</text>
      <circle cx="196" cy="-4" r="5" fill="none" stroke="#8fb0ff" stroke-width="1.5"/>
      <text x="208" y="0" font-size="10.7" fill="#cbd5e1">${t(lang, '부분 적용 / QA·Alpha 범위', 'Supporting / QA-Alpha Scope')}</text>
      <circle cx="386" cy="-4" r="4.5" fill="none" stroke="#475569" stroke-width="1.3"/>
      <text x="398" y="0" font-size="10.7" fill="#94a3b8">${t(lang, '의도적 미적용 (예: DaruDesk 무가입 설계)', 'Intentionally Omitted (e.g., No-Signup Design)')}</text>
    </g>
  </svg>`;
}
