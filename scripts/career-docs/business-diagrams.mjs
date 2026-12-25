'use strict';

import { FONT_MONO, FONT_SANS, t } from './design-tokens.mjs';

/* --------------------------------------------------------------------------
   1. BIBC — Mixed-Use Commercial Viability & Stakeholder Alignment Diagram
   -------------------------------------------------------------------------- */
export function svgBibcStructure(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 370" width="640" height="370" font-family="${FONT_SANS}">
    <rect width="640" height="370" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect width="640" height="36" rx="4" fill="#142850"/>
    <text x="18" y="23" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1" fill="#ffffff">BIBC · MIXED-USE VIABILITY &amp; STAKEHOLDER ARCHITECTURE</text>

    <!-- Core Hub -->
    <rect x="200" y="138" width="240" height="92" rx="5" fill="#142850"/>
    <rect x="200" y="138" width="240" height="5" fill="#2451d8"/>
    <text x="320" y="168" text-anchor="middle" font-family="${MONO_SAFE()}" font-size="10.5" font-weight="700" fill="#8fb0ff">PROJECT LEAD HUB</text>
    <text x="320" y="192" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">${t(lang, 'BIBC 복합개발 추진', 'BIBC Mixed-Use Hub')}</text>
    <text x="320" y="214" text-anchor="middle" font-size="11.5" fill="#dbe7ff">${t(lang, '업무 + 집객 복합 상업 타당성', 'Office + Destination Anchor Mix')}</text>

    <!-- Connector Lines -->
    <g stroke="#2451d8" stroke-width="2">
      <line x1="200" y1="164" x2="150" y2="108"/>
      <line x1="440" y1="164" x2="490" y2="108"/>
      <line x1="200" y1="206" x2="150" y2="262"/>
      <line x1="440" y1="206" x2="490" y2="262"/>
    </g>

    <!-- 4 Outer Pillars -->
    <rect x="22" y="54" width="212" height="72" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.3"/>
    <text x="36" y="78" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">01 · COMMERCIAL MIX</text>
    <text x="36" y="100" font-size="13" font-weight="700" fill="#142850">${t(lang, '집객시설 결합 타당성', 'Non-Office Anchor Uses')}</text>
    <text x="36" y="117" font-size="11" fill="#475569">${t(lang, '단독 오피스 한계 보완', 'Offsets office-only leasing risk')}</text>

    <rect x="406" y="54" width="212" height="72" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.3"/>
    <text x="420" y="78" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">02 · PUBLIC LIAISON</text>
    <text x="420" y="100" font-size="13" font-weight="700" fill="#142850">${t(lang, '부산시 대관 · 인허가', 'Busan City &amp; Permitting')}</text>
    <text x="420" y="117" font-size="11" fill="#475569">${t(lang, '부산시 MOU · 정책 정합성', 'Municipal MOU &amp; policy alignment')}</text>

    <rect x="22" y="246" width="212" height="72" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.3"/>
    <text x="36" y="270" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">03 · CAPITAL &amp; PARTNERS</text>
    <text x="36" y="292" font-size="13" font-weight="700" fill="#142850">${t(lang, '투자자 · 협력기관 조율', 'Investor &amp; Partner Sync')}</text>
    <text x="36" y="309" font-size="11" fill="#475569">${t(lang, '사업 구조 및 참여 조건 협의', 'Structuring &amp; alignment')}</text>

    <rect x="406" y="246" width="212" height="72" rx="4" fill="#eef3ff" stroke="#2451d8" stroke-width="1.4"/>
    <text x="420" y="270" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">04 · ANCHOR OUTREACH</text>
    <text x="420" y="292" font-size="13" font-weight="700" fill="#142850">${t(lang, '앵커테넌트 유치 추진', 'Anchor Tenant Pipeline')}</text>
    <text x="420" y="309" font-size="11" fill="#334155">${t(lang, 'LOI/MOU ≠ 확정 투자·입점', 'LOI/MOU ≠ committed lease')}</text>

    <text x="22" y="352" font-size="10.5" fill="#526071">${t(lang, '개념 구조도: LOI·MOU는 초기 협력 의향 단계이며 확정 자본 집행·실입점과 구분', 'Conceptual map: LOIs and MOUs represent non-binding intent, distinct from committed capital or occupancy.')}</text>
  </svg>`;
}

function MONO_SAFE() {
  return FONT_MONO;
}

/* --------------------------------------------------------------------------
   2. Real Estate STO — Development Finance Issuance & Distribution Flow
   -------------------------------------------------------------------------- */
export function svgStoFlow(lang, dark = true) {
  const bg = dark ? '#1d2536' : '#ffffff';
  const stroke = dark ? '#334155' : '#cbd5e1';
  const cardBg = dark ? '#111827' : '#f6f4ee';
  const ink = dark ? '#ffffff' : '#142850';
  const sub = dark ? '#cbd5e1' : '#475569';
  const arrow = dark ? '#6c93ff' : '#2451d8';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1140 245" width="1140" height="245" font-family="${FONT_SANS}">
    <defs>
      <marker id="arrSto" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="${arrow}" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>
    <rect width="1140" height="245" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="1.3"/>
    <rect width="1140" height="36" rx="4" fill="#0f213d"/>
    <text x="18" y="23" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1" fill="#ffffff">DEVELOPMENT-STAGE REAL ESTATE STO · PARTICIPANT &amp; TRANSACTION STRUCTURE</text>
    <text x="1122" y="23" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="#8fb0ff">${t(lang, '프로토타입 · 법률 검토 단계 (상용 발행과 구분)', 'PROTOTYPE &amp; LEGAL REVIEW (NOT LIVE ISSUANCE)')}</text>

    <!-- 4 Sequential Stages -->
    <g transform="translate(22, 56)">
      <rect width="246" height="136" rx="4" fill="${cardBg}" stroke="#4c76f6" stroke-width="1.4"/>
      <text x="16" y="26" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${arrow}">01 · ORIGINATION &amp; TRUST</text>
      <text x="16" y="52" font-size="15" font-weight="800" fill="${ink}">${t(lang, '개발자산 · 신탁 구조', 'Asset &amp; Trust Structuring')}</text>
      <text x="16" y="78" font-size="12" fill="${sub}">${t(lang, '준공 임대형 대신 개발단계', 'Targets development-stage')}</text>
      <text x="16" y="98" font-size="12" fill="${sub}">${t(lang, '자금 조달 병목 해소 모델', 'financing bottlenecks')}</text>
      <text x="16" y="122" font-family="${FONT_MONO}" font-size="10" fill="${arrow}">Underlying Asset SPV</text>
    </g>
    <line x1="268" y1="124" x2="300" y2="124" stroke="${arrow}" stroke-width="2.2" marker-end="url(#arrSto)"/>

    <g transform="translate(306, 56)">
      <rect width="246" height="136" rx="4" fill="#2451d8"/>
      <text x="16" y="26" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="#dbe7ff">02 · ISSUANCE &amp; SUBSCRIPTION</text>
      <text x="16" y="52" font-size="15" font-weight="800" fill="#ffffff">${t(lang, '증권사 · 청약 · 발행', 'Brokerage &amp; Subscription')}</text>
      <text x="16" y="78" font-size="12" fill="#e2ecff">${t(lang, '투자자 청약 및 수익증권 발행', 'Investor subscription &amp;')}</text>
      <text x="16" y="98" font-size="12" fill="#e2ecff">${t(lang, '프로토타입 플랫폼 흐름 설계', 'prototype issuance workflow')}</text>
      <text x="16" y="122" font-family="${FONT_MONO}" font-size="10" fill="#ffffff">Securities Firm Interface</text>
    </g>
    <line x1="552" y1="124" x2="584" y2="124" stroke="${arrow}" stroke-width="2.2" marker-end="url(#arrSto)"/>

    <g transform="translate(590, 56)">
      <rect width="246" height="136" rx="4" fill="${cardBg}" stroke="#4c76f6" stroke-width="1.4"/>
      <text x="16" y="26" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${arrow}">03 · REGISTRY &amp; LEDGER</text>
      <text x="16" y="52" font-size="15" font-weight="800" fill="${ink}">${t(lang, '전자등록 · 분산원장', 'Registry &amp; Ledger')}</text>
      <text x="16" y="78" font-size="12" fill="${sub}">${t(lang, '권리 기록·예탁 연계 및', 'Electronic registry linkage &amp;')}</text>
      <text x="16" y="98" font-size="12" fill="${sub}">${t(lang, 'STO 가이드라인 사전 법률 검토', 'pre-guideline legal review')}</text>
      <text x="16" y="122" font-family="${FONT_MONO}" font-size="10" fill="${arrow}">Compliance &amp; Custody</text>
    </g>
    <line x1="836" y1="124" x2="868" y2="124" stroke="${arrow}" stroke-width="2.2" marker-end="url(#arrSto)"/>

    <g transform="translate(874, 56)">
      <rect width="244" height="136" rx="4" fill="#0f213d" stroke="#6c93ff" stroke-width="1.3"/>
      <text x="16" y="26" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="#8fb0ff">04 · SECONDARY FLOW</text>
      <text x="16" y="52" font-size="15" font-weight="800" fill="#ffffff">${t(lang, '유통 · 정산 · 해외 협력', 'Distribution &amp; Settlement')}</text>
      <text x="16" y="78" font-size="12" fill="#dbe7ff">${t(lang, '유통 시장 연계 구조 검토 및', 'Secondary market flow design')}</text>
      <text x="16" y="98" font-size="12" fill="#dbe7ff">${t(lang, '해외(두바이 등) 금융 MOU 협의', '&amp; overseas STO discussions')}</text>
      <text x="16" y="122" font-family="${FONT_MONO}" font-size="10" fill="#8fb0ff">Exchange &amp; Global Partners</text>
    </g>

    <text x="22" y="224" font-size="11" fill="${sub}">${t(lang, '검증 경계: 사업 모델 구조화, 플랫폼 프로토타입 개발 관리 및 법률·규제 검토 단계이며 실제 상용 토큰 발행 실적과 구분', 'Scope Boundary: Business model design, platform prototype delivery management, and legal review—explicitly distinct from commercial issuance.')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   3. WSP — Corporate Strategy, Record Archive & Global Coordination
   -------------------------------------------------------------------------- */
export function svgWspStrategy(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 365" width="640" height="365" font-family="${FONT_SANS}">
    <rect width="640" height="365" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect width="640" height="36" rx="4" fill="#142850"/>
    <text x="18" y="23" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1" fill="#ffffff">WSP KOREA · STRATEGIC PLANNING &amp; GLOBAL COORDINATION</text>

    <!-- Firm-wide Context Banner -->
    <rect x="20" y="52" width="600" height="106" rx="4" fill="#0f213d"/>
    <text x="38" y="78" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="#8fb0ff">${t(lang, '조직 차원의 사업 성과 맥락 (단독 성과 귀속 제외)', 'FIRM-WIDE COMMERCIAL CONTEXT (NOT INDIVIDUAL SOLO ATTRIBUTION)')}</text>
    <text x="38" y="124" font-size="38" font-weight="800" fill="#ffffff">17<tspan font-size="18" fill="#8fb0ff">${t(lang, '위', 'th')}</tspan></text>
    <text x="135" y="122" font-size="28" font-weight="700" fill="#4c76f6">→</text>
    <text x="182" y="124" font-size="38" font-weight="800" fill="#4c76f6">9<tspan font-size="18" fill="#ffffff">${t(lang, '위', 'th')}</tspan></text>
    <line x1="286" y1="86" x2="286" y2="144" stroke="#2c467a" stroke-width="1.5"/>
    <text x="304" y="106" font-size="13.5" font-weight="700" fill="#ffffff">${t(lang, 'WSP 한국법인 CM 실적 순위 (2019→2020)', 'WSP Korea CM Ranking (2019 → 2020)')}</text>
    <text x="304" y="128" font-size="11.5" fill="#dbe7ff">${t(lang, 'ENR 2026 국제 설계·건축·교통 3개 부문 각각 세계 1위', 'ENR 2026: #1 in Int’l Design, Building &amp; Transport')}</text>
    <text x="304" y="145" font-size="10.5" fill="#8fb0ff">${t(lang, '본인 기여: 전략기획·수주전략·실적 DB·글로벌 협업', 'Personal role: planning, pursuit support &amp; archive')}</text>

    <!-- 3 Personal Contribution Pillars -->
    <g transform="translate(20, 174)">
      <rect width="190" height="148" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.2"/>
      <text x="14" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">01 · ARCHIVE</text>
      <text x="14" y="48" font-size="13.5" font-weight="800" fill="#142850">${t(lang, '실적 DATA 아카이브', 'Project Data Archive')}</text>
      <text x="14" y="72" font-size="11.5" fill="#334155">${t(lang, '분산된 프로젝트 실적·', 'Unified fragmented')}</text>
      <text x="14" y="90" font-size="11.5" fill="#334155">${t(lang, '계약 이력을 체계화해', 'credentials into a')}</text>
      <text x="14" y="108" font-size="11.5" fill="#334155">${t(lang, '제안 재사용성 제고', 'reusable bid asset')}</text>
    </g>

    <g transform="translate(225, 174)">
      <rect width="190" height="148" rx="4" fill="#f6f4ee" stroke="#2451d8" stroke-width="1.3"/>
      <text x="14" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">02 · PURSUITS</text>
      <text x="14" y="48" font-size="13.5" font-weight="800" fill="#142850">${t(lang, '핵심 사업 수주 지원', 'Major Pursuit Support')}</text>
      <text x="14" y="72" font-size="11.5" fill="#334155">• ${t(lang, '인스파이어 파라마운트', 'Inspire Paramount')}</text>
      <text x="14" y="92" font-size="11.5" fill="#334155">• ${t(lang, '스타필드 수원 · GBC', 'Starfield · Hyundai GBC')}</text>
      <text x="14" y="112" font-size="11.5" fill="#334155">• ${t(lang, '필리핀 올티가스 복합', 'Ortigas Manila Complex')}</text>
    </g>

    <g transform="translate(430, 174)">
      <rect width="190" height="148" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.2"/>
      <text x="14" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">03 · GLOBAL SYNC</text>
      <text x="14" y="48" font-size="13.5" font-weight="800" fill="#142850">${t(lang, '글로벌 본사 협업', 'Global HQ Liaison')}</text>
      <text x="14" y="72" font-size="11.5" fill="#334155">${t(lang, '글로벌 방침 영→한 전파,', 'HQ policy localization,')}</text>
      <text x="14" y="90" font-size="11.5" fill="#334155">${t(lang, '해외 클라이언트 국내', 'cross-border client')}</text>
      <text x="14" y="108" font-size="11.5" fill="#334155">${t(lang, '프로젝트 이슈 코디네이션', 'issue coordination')}</text>
    </g>

    <text x="20" y="348" font-size="10.5" fill="#526071">${t(lang, 'WSP 전략기획본부 팀장/과장(2019.09–2021.09) 수행 구조 기준', 'Scoped to Strategic Planning Manager / Team Lead tenure (Sep 2019–Sep 2021).')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   4. Paju Medical Cluster — SPC/PFV Entity & Stakeholder Map
   -------------------------------------------------------------------------- */
export function svgPajuSpcPfv(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 375" width="640" height="375" font-family="${FONT_SANS}">
    <rect width="640" height="375" rx="5" fill="#111d36" stroke="#2c467a" stroke-width="1.3"/>
    <rect width="640" height="36" rx="4" fill="#091529"/>
    <text x="18" y="23" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1" fill="#8fb0ff">COMPLEX URBAN DEVELOPMENT · SPC / PFV COORDINATION MAP</text>

    <!-- Central Planning Office Node -->
    <rect x="195" y="146" width="250" height="82" rx="5" fill="#2451d8"/>
    <text x="320" y="173" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="#dbe7ff">PLANNING OFFICE PM SUPPORT</text>
    <text x="320" y="198" text-anchor="middle" font-size="15.5" font-weight="800" fill="#ffffff">${t(lang, '파주 메디컬 클러스터', 'Paju Medical Cluster')}</text>
    <text x="320" y="217" text-anchor="middle" font-size="11" fill="#e2ecff">${t(lang, 'SPC 조성 + PFV 주택 복합개발', 'SPC Site + PFV Housing Complex')}</text>

    <!-- Connecting Lines -->
    <g stroke="#6c93ff" stroke-width="1.8">
      <line x1="320" y1="146" x2="320" y2="112"/>
      <line x1="195" y1="187" x2="155" y2="187"/>
      <line x1="445" y1="187" x2="485" y2="187"/>
      <line x1="255" y1="228" x2="195" y2="268"/>
      <line x1="385" y1="228" x2="445" y2="268"/>
    </g>

    <!-- Top: SPC / PFV -->
    <rect x="195" y="50" width="250" height="62" rx="4" fill="#192c52" stroke="#6c93ff"/>
    <text x="320" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">SPC / PFV ${t(lang, '사업 주체 운영 보조', 'Entity Operations')}</text>
    <text x="320" y="96" text-anchor="middle" font-size="11" fill="#cbd5e1">${t(lang, '사업수지 · Cash Flow · 규모 검토', 'Feasibility, Cash Flow &amp; Scale Review')}</text>

    <!-- Left: Public Authorities -->
    <rect x="18" y="150" width="137" height="74" rx="4" fill="#192c52" stroke="#4c76f6"/>
    <text x="86" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${t(lang, '공공 · 지자체', 'Public Sector')}</text>
    <text x="86" y="196" text-anchor="middle" font-size="10.5" fill="#cbd5e1">${t(lang, '파주시·도시공사', 'Paju City &amp; Corp')}</text>
    <text x="86" y="213" text-anchor="middle" font-size="10.5" fill="#8fb0ff">${t(lang, '인허가·대관 협의', 'Permits &amp; Liaison')}</text>

    <!-- Right: Financial Institutions -->
    <rect x="485" y="150" width="137" height="74" rx="4" fill="#192c52" stroke="#4c76f6"/>
    <text x="553" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${t(lang, '금융 · 투자자', 'Lenders')}</text>
    <text x="553" y="196" text-anchor="middle" font-size="10.5" fill="#cbd5e1">${t(lang, '은행·금융기관', 'Banks &amp; Investors')}</text>
    <text x="553" y="213" text-anchor="middle" font-size="10.5" fill="#8fb0ff">${t(lang, '금융 구조 협의 지원', 'Financing Support')}</text>

    <!-- Bottom Left: Contractors -->
    <rect x="64" y="268" width="236" height="64" rx="4" fill="#16233d" stroke="#475569"/>
    <text x="182" y="294" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${t(lang, '시공사 · 설계사 조율', 'Contractors &amp; Design')}</text>
    <text x="182" y="314" text-anchor="middle" font-size="11" fill="#cbd5e1">${t(lang, '공정·사업비·계약 실무 협업', 'Schedule, Cost &amp; Contract Alignment')}</text>

    <!-- Bottom Right: Legal Counsel -->
    <rect x="340" y="268" width="236" height="64" rx="4" fill="#16233d" stroke="#475569"/>
    <text x="458" y="294" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${t(lang, '법무법인 · 계약 검토', 'Legal &amp; Contract Review')}</text>
    <text x="458" y="314" text-anchor="middle" font-size="11" fill="#cbd5e1">${t(lang, '계약 쟁점 정리 및 법률 검토 지원', 'Issue Tracking &amp; Counsel Support')}</text>

    <text x="18" y="357" font-size="10.5" fill="#94a3b8">${t(lang, '범위 구분: 4개월 기획실 사업관리·검토 지원 역할이며 최종 투자권·독자적 PF 실행과는 구분', 'Scope: 4-month Planning Office PM/review support; distinct from final investment authority or PF closing.')}</text>
  </svg>`;
}

/* --------------------------------------------------------------------------
   5. Executive Operations — COO Operating Cadence Loop
   -------------------------------------------------------------------------- */
export function svgCooOperatingModel(lang) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1140 215" width="1140" height="215" font-family="${FONT_SANS}">
    <defs>
      <marker id="arrCoo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#2451d8" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>
    <rect width="1140" height="215" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect width="1140" height="34" rx="4" fill="#142850"/>
    <text x="18" y="22" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1" fill="#ffffff">COO OPERATING MODEL · GOVERNANCE, PRIORITIZATION, ALIGNMENT &amp; EXECUTION</text>

    <g transform="translate(18, 52)">
      <rect width="204" height="142" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.3"/>
      <text x="14" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">01 · GOVERNANCE</text>
      <text x="14" y="50" font-size="14" font-weight="800" fill="#142850">${t(lang, '경영 거버넌스', 'Management Governance')}</text>
      <text x="14" y="76" font-size="11.5" fill="#334155">${t(lang, '대표이사 직속 의사결정', 'CEO-direct decision')}</text>
      <text x="14" y="96" font-size="11.5" fill="#334155">${t(lang, '승인 라인·책임 명문화', 'authority &amp; escalation')}</text>
      <text x="14" y="124" font-family="${FONT_MONO}" font-size="10" fill="#526071">Decision Architecture</text>
    </g>
    <line x1="222" y1="123" x2="240" y2="123" stroke="#2451d8" stroke-width="2" marker-end="url(#arrCoo)"/>

    <g transform="translate(244, 52)">
      <rect width="204" height="142" rx="4" fill="#2451d8"/>
      <text x="14" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#dbe7ff">02 · PRIORITIZATION</text>
      <text x="14" y="50" font-size="14" font-weight="800" fill="#ffffff">${t(lang, '사업 우선순위 설정', 'Business Prioritization')}</text>
      <text x="14" y="76" font-size="11.5" fill="#e2ecff">${t(lang, '연간 계획·리소스 배분', 'Annual plans &amp; capital')}</text>
      <text x="14" y="96" font-size="11.5" fill="#e2ecff">${t(lang, 'Go / Hold / Drop 기준', 'Go/Hold/Drop gates')}</text>
      <text x="14" y="124" font-family="${FONT_MONO}" font-size="10" fill="#ffffff">Portfolio Focus</text>
    </g>
    <line x1="448" y1="123" x2="466" y2="123" stroke="#2451d8" stroke-width="2" marker-end="url(#arrCoo)"/>

    <g transform="translate(470, 52)">
      <rect width="204" height="142" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.3"/>
      <text x="14" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">03 · ALIGNMENT</text>
      <text x="14" y="50" font-size="14" font-weight="800" fill="#142850">${t(lang, '조직 정렬', 'Org Alignment')}</text>
      <text x="14" y="76" font-size="11.5" fill="#334155">${t(lang, '멀티 브랜드·부서 R&amp;R', 'Cross-brand &amp; dept R&amp;R')}</text>
      <text x="14" y="96" font-size="11.5" fill="#334155">${t(lang, '사업 제안·실행 기준', 'Unified operating rules')}</text>
      <text x="14" y="124" font-family="${FONT_MONO}" font-size="10" fill="#526071">MODPARTY · Fanmate</text>
    </g>
    <line x1="674" y1="123" x2="692" y2="123" stroke="#2451d8" stroke-width="2" marker-end="url(#arrCoo)"/>

    <g transform="translate(696, 52)">
      <rect width="204" height="142" rx="4" fill="#f6f4ee" stroke="#142850" stroke-width="1.3"/>
      <text x="14" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#2451d8">04 · PERFORMANCE</text>
      <text x="14" y="50" font-size="14" font-weight="800" fill="#142850">${t(lang, '성과 관리 체계', 'Performance Mgmt')}</text>
      <text x="14" y="76" font-size="11.5" fill="#334155">${t(lang, '매출·비용·ROI·CX 지표', 'Revenue, cost, ROI &amp; CX')}</text>
      <text x="14" y="96" font-size="11.5" fill="#334155">${t(lang, '월간 리뷰·병목 진단', 'Monthly review cadence')}</text>
      <text x="14" y="124" font-family="${FONT_MONO}" font-size="10" fill="#526071">Scorecards &amp; Reviews</text>
    </g>
    <line x1="900" y1="123" x2="918" y2="123" stroke="#2451d8" stroke-width="2" marker-end="url(#arrCoo)"/>

    <g transform="translate(922, 52)">
      <rect width="200" height="142" rx="4" fill="#0f213d"/>
      <text x="14" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#8fb0ff">05 · INFRASTRUCTURE</text>
      <text x="14" y="50" font-size="14" font-weight="800" fill="#ffffff">${t(lang, '운영 인프라', 'Operating Infra')}</text>
      <text x="14" y="76" font-size="11.5" fill="#dbe7ff">${t(lang, '운영 매뉴얼·협업 흐름', 'Manuals &amp; workflows')}</text>
      <text x="14" y="96" font-size="11.5" fill="#dbe7ff">${t(lang, '반복 가능한 실행 기반', 'Repeatable cadence')}</text>
      <text x="14" y="124" font-family="${FONT_MONO}" font-size="10" fill="#8fb0ff">Sustained Execution</text>
    </g>
  </svg>`;
}

/* --------------------------------------------------------------------------
   6. KAPSULE — Business Pivot to MVP Product Delivery Flow
   -------------------------------------------------------------------------- */
export function svgKapsulePivot(lang, dark = true) {
  const bg = dark ? '#1d2536' : '#ffffff';
  const stroke = dark ? '#334155' : '#cbd5e1';
  const cardBg = dark ? '#111827' : '#f6f4ee';
  const ink = dark ? '#ffffff' : '#142850';
  const sub = dark ? '#cbd5e1' : '#475569';
  const arrow = dark ? '#6c93ff' : '#2451d8';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 310" width="640" height="310" font-family="${FONT_SANS}">
    <defs>
      <marker id="arrKap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="${arrow}" stroke-width="1.8" stroke-linecap="round"/>
      </marker>
    </defs>
    <rect width="640" height="310" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="1.3"/>
    <rect width="640" height="36" rx="4" fill="#0f213d"/>
    <text x="18" y="23" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="1" fill="#ffffff">KAPSULE · BUSINESS PIVOT TO MVP EXECUTION FLOW</text>

    <!-- 2x2 Connected Flow -->
    <g transform="translate(22, 54)">
      <rect width="276" height="98" rx="4" fill="${cardBg}" stroke="#4c76f6" stroke-width="1.4"/>
      <text x="16" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="${arrow}">01 · BUSINESS PIVOT</text>
      <text x="16" y="48" font-size="14" font-weight="800" fill="${ink}">${t(lang, '사업 방향 전환 · 전략 가설', 'Strategic Pivot &amp; Hypotheses')}</text>
      <text x="16" y="72" font-size="11.5" fill="${sub}">${t(lang, '대표이사 전략 우선순위와 제품 목표 정렬', 'Aligned CEO priorities with product goals')}</text>
    </g>
    <line x1="298" y1="103" x2="334" y2="103" stroke="${arrow}" stroke-width="2" marker-end="url(#arrKap)"/>

    <g transform="translate(342, 54)">
      <rect width="276" height="98" rx="4" fill="#2451d8"/>
      <text x="16" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#dbe7ff">02 · MVP SCOPING</text>
      <text x="16" y="48" font-size="14" font-weight="800" fill="#ffffff">${t(lang, 'MVP 범위 및 우선순위 확정', 'Bounded MVP Scope')}</text>
      <text x="16" y="72" font-size="11.5" fill="#e2ecff">${t(lang, '초기 과잉 기능 배제 · 핵심 검증 기능 집중', 'Focused build scope on core validation')}</text>
    </g>

    <line x1="480" y1="152" x2="480" y2="180" stroke="${arrow}" stroke-width="2" marker-end="url(#arrKap)"/>

    <g transform="translate(342, 188)">
      <rect width="276" height="98" rx="4" fill="${cardBg}" stroke="#4c76f6" stroke-width="1.4"/>
      <text x="16" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="${arrow}">03 · UI/UX PLANNING</text>
      <text x="16" y="48" font-size="14" font-weight="800" fill="${ink}">${t(lang, 'UI/UX 설계 및 요구사항', 'UI/UX &amp; Requirements')}</text>
      <text x="16" y="72" font-size="11.5" fill="${sub}">${t(lang, '사용자 흐름 정의 및 화면 기획 참여', 'User flow definition &amp; UX reviews')}</text>
    </g>
    <line x1="342" y1="237" x2="306" y2="237" stroke="${arrow}" stroke-width="2" marker-end="url(#arrKap)"/>

    <g transform="translate(22, 188)">
      <rect width="276" height="98" rx="4" fill="#0f213d" stroke="#6c93ff" stroke-width="1.3"/>
      <text x="16" y="24" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#8fb0ff">04 · DELIVERY &amp; GOVERNANCE</text>
      <text x="16" y="48" font-size="14" font-weight="800" fill="#ffffff">${t(lang, '개발 추진 · 이해관계자 조율', 'MVP Delivery Alignment')}</text>
      <text x="16" y="72" font-size="11.5" fill="#dbe7ff">${t(lang, '경영진·개발 일정 동기화 (내부 비공개)', 'Synced leadership &amp; build cadence')}</text>
    </g>
  </svg>`;
}
