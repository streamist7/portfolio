import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const data = JSON.parse(readFileSync('data/portfolio.json', 'utf8'));
const archSvg = readFileSync('assets/architecture-v2.svg', 'utf8');
const atlasKoSvg = readFileSync('assets/career-atlas-ko.svg', 'utf8');
const atlasEnSvg = readFileSync('assets/career-atlas-en.svg', 'utf8');

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const pick = (obj, lang) => (obj ? obj[lang] ?? obj.ko ?? obj.en ?? '' : '');

const BASE_CSS = `
  * { box-sizing: border-box; }
  body {
    margin: 0;
    color: #132033;
    background: #ffffff;
    font-family: "Noto Sans CJK KR", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, -apple-system, sans-serif;
    line-height: 1.55;
    word-break: keep-all;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  h1, h2, h3, h4 { margin: 0; color: #142850; }
  p { margin: 0 0 6px; color: #334155; }
  ul { margin: 4px 0 0; padding-left: 16px; }
  li { margin-bottom: 3px; color: #334155; }
  .navy { color: #142850; }
  .blue { color: #1d43a8; }
  .muted { color: #526071; }
  .mono { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; }
  .avoid-break { break-inside: avoid; page-break-inside: avoid; }
`;

function contactLine(lang, edition, sub) {
  if (edition === 'submission' && sub) {
    return lang === 'ko'
      ? `${sub.locationKo} · ${sub.email} · ${sub.phone} · linkedin.com/in/streamist · streamist7.github.io/portfolio`
      : `${sub.locationEn} · ${sub.email} · ${sub.phone} · linkedin.com/in/streamist · streamist7.github.io/portfolio`;
  }
  return lang === 'ko'
    ? 'Republic of Korea · streamist@naver.com · linkedin.com/in/streamist · streamist7.github.io/portfolio'
    : 'Republic of Korea · streamist@naver.com · linkedin.com/in/streamist · streamist7.github.io/portfolio';
}

function editionBadge(lang, edition) {
  if (edition === 'submission') {
    return lang === 'ko' ? 'SUBMISSION EDITION · 채용 및 비즈니스 검토용' : 'SUBMISSION EDITION · CONFIDENTIAL FOR HIRING REVIEW';
  }
  return lang === 'ko' ? 'PUBLIC EDITION · 개인정보 제외 공개용' : 'PUBLIC EDITION · SANITIZED FOR PUBLIC DISTRIBUTION';
}

/* =========================================================================
   1. PROFESSIONAL RESUME (~2 pages, A4 Portrait, ATS-Friendly)
   ========================================================================= */
const EDITORIAL_TOKENS = `
  :root { --ink:#142850; --accent:#1d43a8; --muted:#526071; --rule:#cbd5e1; --s1:4pt; --s2:8pt; --s3:12pt; --s4:16pt; --s6:24pt; }
  .mono { font-family:inherit; font-variant-numeric:tabular-nums; }
  h2,h3,h4 { break-after:avoid; page-break-after:avoid; }
  p,li { orphans:3; widows:3; }
  li { break-inside:avoid; }
  p { margin-bottom:var(--s2); }
`;
function buildResumeHtml(lang, edition, sub) {
  const isKo = lang === 'ko';
  const allRoles = data.career.flatMap((g) => g.roles);

  const rolesHtml = allRoles
    .map(
      (r) => `
      <div class="role avoid-break">
        <div class="role-top">
          <div><strong>${esc(pick(r.company, lang))}</strong> <span class="role-title">| ${esc(pick(r.role, lang))}</span></div>
          <div class="mono period">${esc(pick(r.period, lang))}</div>
        </div>
        ${r.company.ko === "WSP" ? `<p style="font-size:8pt">${esc(isKo ? "ENR 2026 국제 설계기업·건축·교통 3개 부문 각각 1위" : "ENR 2026: No. 1 in each of International Design Firms, Building and Transportation")}</p>` : ""}
        <ul>
          ${pick(r.highlights, lang)
            .slice(0, 1)
            .map((h) => `<li>${esc(h)}</li>`)
            .join('')}
        </ul>
      </div>`
    )
    .join('');

  const eduHtml = data.researchFoundation.education
    .map(
      (e) => `
      <div class="edu-row">
        <div><strong>${esc(pick(e.institution, lang))}</strong> — ${esc(pick(e.degree, lang))}</div>
        <div class="mono period">${esc(e.period)}</div>
      </div>`
    )
    .join('');

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Resume (${lang.toUpperCase()})</title>
  <style>
    @page { size: A4 portrait; margin: 9mm 12mm; }
    ${BASE_CSS}
    body { font-size: 9.2pt; line-height: 1.32; }
    .header { border-bottom: 2px solid #142850; padding-bottom: 5px; margin-bottom: 5px; }
    .header-top { display: flex; justify-content: space-between; align-items: baseline; }
    .header h1 { font-size: 19pt; letter-spacing: -0.02em; }
    .badge { font-size: 7.5pt; font-weight: 700; color: #1d43a8; letter-spacing: 0.08em; }
    .tagline { font-size: 9.5pt; font-weight: 600; color: #1d43a8; margin: 3px 0 4px; }
    .contact { font-size: 8.2pt; color: #475569; }
    h2 { font-size: 10.5pt; letter-spacing: 0.06em; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin: 7px 0 4px; color: #142850; }
    .summary { font-size: 9pt; color: #1e293b; margin-bottom: 4px; }
    .trajectory { font-size: 8.2pt; color: #1d43a8; font-weight: 600; background: #f1f5f9; padding: 5px 8px; border-left: 3px solid #1d43a8; margin-top: 6px; }
    .role { margin-bottom: 4px; }
    .role-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
    .role-title { color: #1d43a8; font-weight: 600; font-size: 8.8pt; }
    .period { font-size: 8pt; color: #526071; white-space: nowrap; }
    .role ul { margin-top: 2px; }
    .role li { font-size: 8.6pt; margin-bottom: 2px; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .edu-row { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 4px; font-size: 8.6pt; }
    .skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px 14px; font-size: 8.5pt; }
    .footer-note { margin-top: 10px; padding-top: 6px; border-top: 1px solid #e2e8f0; font-size: 7.5pt; color: #64748b; display: flex; justify-content: space-between; }
    ${EDITORIAL_TOKENS}
    body { font-size:9.5pt; line-height:1.4; }
    .header h1 { font-size:22pt; }
    .header { margin-bottom:var(--s2); padding-bottom:var(--s1); }
    h2 { font-size:11pt; margin:var(--s2) 0 var(--s1); letter-spacing:.025em; }
    .summary,.role li,.edu-row,.skills-grid { font-size:9.5pt; }
    .role { margin-bottom:4pt; }
    .role-top { font-size:10pt; }
    .role-title { font-size:10pt; }
    .period,.contact { font-size:8.5pt; }
    .role ul { margin:2pt 0 0; }
    .role li { margin:0; }
    .footer-note { font-size:8.5pt; margin-top:var(--s2); }
    .skills-grid { gap:1pt 12pt; }
  </style></head><body>
    <header class="header">
      <div class="header-top">
        <h1>${esc(pick(data.meta.name, lang))} ${isKo ? '<span style="font-size:12pt;font-weight:500;color:#475569">Sue-Yeon Yun</span>' : ''}</h1>
        
      </div>
      <div class="tagline">${esc(pick(data.meta.tagline, lang))}</div>
      <div class="contact">${esc(contactLine(lang, edition, sub))}</div>
    </header>

    <section>
      <h2>${isKo ? '핵심 요약' : 'Executive Summary'}</h2>
      <p class="summary"><strong>${esc(pick(data.about.statement, lang))}</strong></p>
      
      
    </section>

    <section>
      <h2>${isKo ? '주요 경력' : 'Professional Experience'}</h2>
      ${rolesHtml}
    </section>

    <section class="avoid-break">
      <h2>${isKo ? '핵심 역량' : 'Core Competencies'}</h2>
      <div class="skills-grid">
        ${data.expertise.skills
          .map((s) => `<div><strong>${esc(pick(s.title, lang))}</strong></div>`)
          .join('')}
      </div>
    </section>

    <section class="avoid-break">
      <h2>${isKo ? '학력 · 자격' : 'Education & Certifications'}</h2>
      ${eduHtml}
      <p style="font-size:8.5pt;margin-top:5px;"><strong>${isKo ? '자격 및 인증:' : 'Certifications:'}</strong> ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</p>
      
    </section>

    
  </body></html>`;
}

/* =========================================================================
   2. PROFESSIONAL CV (~6–8 pages, A4 Portrait, Comprehensive)
   ========================================================================= */
function buildCvHtml(lang, edition, sub) {
  const isKo = lang === 'ko';

  const careerStagesHtml = data.career
    .map(
      (g) => `
      <div class="stage-block">
        <div class="stage-header avoid-break">
          <span class="mono stage-tag">${esc(pick(g.stage, lang))}</span>
          <h3>${esc(pick(g.title, lang))}</h3>
          <span class="mono stage-period">${esc(pick(g.period, lang))}</span>
        </div>
        <p class="stage-link">${esc(pick(g.linkage, lang))}</p>${g.id === "career-wsp" ? `<p>${esc(pick(g.context,lang).split(" · ")[0])}</p>` : ""}
        ${g.roles
          .map(
            (r) => `
          <div class="cv-role avoid-break">
            <div class="cv-role-head">
              <div><strong>${esc(pick(r.company, lang))}</strong> · <span class="blue">${esc(pick(r.role, lang))}</span></div>
              <div class="mono period">${esc(pick(r.period, lang))}</div>
            </div>
            <p class="scope-box"><strong>${isKo ? '의사결정 및 담당 범위:' : 'Decision Scope:'}</strong> ${esc(pick(r.decisionScope, lang))}</p>
            <ul>${pick(r.highlights, lang).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
          </div>`
          )
          .join('')}
      </div>`
    )
    .join('');

  const casesSummaryHtml = data.cases
    .map(
      (c) => `
      <div class="cv-case avoid-break">
        <div class="cv-case-head"><span class="mono blue">${c.code} / ${c.category}</span> — <strong>${esc(pick(c.title, lang))}</strong></div>
        <p><strong>${isKo ? '배경 및 과제:' : 'Context & Problem:'}</strong> ${esc(pick(c.sections.problem, lang))}</p>
        <p><strong>${isKo ? '전략적 판단 및 실행:' : 'Judgment & Execution:'}</strong> ${esc(pick(c.sections.execution, lang))}</p>
        <p><strong>${isKo ? '성과:' : 'Outcome:'}</strong> ${esc(pick(c.sections.outcome, lang))} </p>
      </div>`
    )
    .join('');

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — CV (${lang.toUpperCase()})</title>
  <style>
    @page { size: A4 portrait; margin: 13mm 14mm 13mm 14mm; }
    ${BASE_CSS}
    body { font-size: 9.1pt; line-height: 1.5; }
    .cover-band { background: #142850; color: #ffffff; padding: 14px 18px; border-radius: 0; margin-bottom: 10px; }
    .cover-band h1 { color: #ffffff; font-size: 22pt; margin-bottom: 4px; }
    .cover-band .sub { color: #b9ceff; font-size: 10pt; font-weight: 600; margin-bottom: 8px; }
    .cover-band .meta { color: #dbe7ff; font-size: 8.5pt; }
    .cover-band .badge { display: inline-block; font-size: 7.5pt; letter-spacing: 0.08em; border: 1px solid #6b8fe6; padding: 2px 7px; border-radius: 2px; margin-bottom: 8px; color: #dbe7ff; }
    h2 { font-size: 12pt; border-bottom: 2px solid #142850; padding-bottom: 4px; margin: 12px 0 7px; letter-spacing: 0.03em; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 12px; }
    .chip { font-size: 8.4pt; background: #f1f5f9; border: 1px solid #cbd5e1; padding: 3px 8px; border-radius: 3px; color: #142850; font-weight: 600; }
    .stage-block { margin-bottom: 9px; }
    .stage-header { display: flex; align-items: baseline; gap: 10px; background: #f1f5f9; border-left: 4px solid #1d43a8; padding: 6px 10px; margin-bottom: 6px; }
    .stage-header h3 { font-size: 10.5pt; flex: 1; }
    .stage-tag { font-size: 8pt; color: #1d43a8; font-weight: 700; }
    .stage-period { font-size: 8.5pt; color: #475569; }
    .stage-link { font-size: 8.8pt; color: #475569; margin: 0 0 8px 14px; font-style: italic; }
    .cv-role { border: 0; border-bottom: 1px solid #e2e8f0; padding: 5px 0; margin-bottom: 5px; background: #ffffff; }
    .cv-role-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 5px; font-size: 9.8pt; }
    .period { font-size: 8.5pt; color: #526071; }
    .scope-box { font-size: 8.9pt; background: #f8fafc; padding: 3px 6px; border-left: 2px solid #1d43a8; margin-bottom: 6px; color: #1e293b; }
    .cv-case { border: 0; border-bottom: 1px solid #cbd5e1; padding: 6px 0; margin-bottom: 6px; background: #ffffff; font-size: 8.9pt; }
    .cv-case-head { margin-bottom: 5px; font-size: 9.6pt; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .card { border: 1px solid #cbd5e1; border-radius: 3px; padding: 10px 12px; font-size: 8.9pt; }
    .card h4 { font-size: 9.6pt; margin-bottom: 4px; color: #142850; }
    .page-break { page-break-before: always; break-before: page; }
    .disclosure { margin-top: 14px; padding: 10px 12px; background: #f1f5f9; border-left: 3px solid #142850; font-size: 8.5pt; }
    ${EDITORIAL_TOKENS}
    body { font-size:10pt; line-height:1.5; }
    .cover-band h1 { font-size:26pt; }
    h2 { font-size:13pt; margin:var(--s4) 0 var(--s2); }
    .stage-header { break-after:avoid; page-break-after:avoid; }
    .stage-header h3,.cv-role-head,.cv-case-head,.card h4 { font-size:11pt; }
    .stage-link { break-after:avoid; page-break-after:avoid; font-size:10pt; font-style:normal; margin:0 0 var(--s2); }
    .stage-link + p { break-after:avoid; }
    .stage-block { margin-bottom:var(--s3); }
    .cv-role,.cv-case { margin-bottom:var(--s3); padding:var(--s2) 0; }
    .cv-role-head { gap:var(--s2); }
    .scope-box,.cv-case,.card { font-size:10pt; }
    .period,.stage-period,.stage-tag { font-size:9pt; }
    .cv-role li { margin-bottom:var(--s1); }
    .card { border:0; border-top:1px solid var(--rule); border-radius:0; padding:var(--s2) 0; }
    .grid-2 { gap:var(--s3); }
  </style></head><body>
    <div class="cover-band">
      
      <h1>${esc(pick(data.meta.name, lang))} ${isKo ? '· Sue-Yeon Yun' : '· 윤수연'}</h1>
      <div class="sub">${esc(pick(data.meta.tagline, lang))}</div>
      <div class="meta">${esc(contactLine(lang, edition, sub))}</div>
    </div>

    <section>
      <h2>01. ${isKo ? '경영 프로필 및 포지셔닝' : 'Executive Profile & Positioning'}</h2>
      <p><strong>${esc(pick(data.about.statement, lang))}</strong> ${esc(pick(data.about.detail, lang))}</p>
      <p>${esc(pick(data.about.extended, lang))}</p>
      
      <p style="font-size:8.8pt;color:#1d43a8;font-weight:600;">${isKo ? '커리어 확장 경로: ' : 'Career Trajectory: '}${esc(pick(data.meta.trajectory, lang).join(' → '))}</p>
    </section>

    <section>
      <h2>02. ${isKo ? '상세 경력 및 의사결정 범위' : 'Detailed Career History'}</h2>
      ${careerStagesHtml}
    </section>

    <section>
      <h2>03. ${isKo ? '대표 사업 및 제품 사례 요약' : 'Selected Business & Product Cases'}</h2>
      ${casesSummaryHtml}
    </section>

    <section>
      <h2>04. ${isKo ? '전문 역량 및 업무 방식' : 'Core Expertise & Operating Approach'}</h2>
      <div class="grid-2">
        ${data.expertise.skills
          .map((s) => `<div class="card avoid-break"><h4>${esc(pick(s.title, lang))}</h4><p>${esc(pick(s.summary, lang))}</p></div>`)
          .join('')}
      </div>
      <h2 style="margin-top:16px;">05. ${isKo ? '학력 · 연구 · 자격' : 'Education, Research & Certifications'}</h2>
      ${data.researchFoundation.education
        .map(
          (e) => `
        <div class="card avoid-break" style="margin-bottom:8px;">
          <div class="cv-role-head"><strong>${esc(pick(e.institution, lang))}</strong><span class="mono period">${esc(e.period)}</span></div>
          <p style="color:#142850;font-weight:600;margin-bottom:3px;">${esc(pick(e.degree, lang))}</p>
          <p style="margin:0;">${esc(pick(e.details, lang))}</p>
        </div>`
        )
        .join('')}
      <p style="margin-top:8px;"><strong>${isKo ? '보유 자격:' : 'Certifications:'}</strong> ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</p>

      <h2 style="margin-top:16px;">06. ${isKo ? '전문 대외활동' : 'Professional Activities'}</h2>
      <div class="grid-2">
        ${data.researchFoundation.activities
          .map(
            (a) => `
          <div class="card avoid-break">
            <h4>${esc(pick(a.title, lang))}</h4>
            <p class="blue" style="font-size:8.4pt;font-weight:600;margin-bottom:4px;">${esc(pick(a.role, lang))}</p>
            <p style="margin:0;">${esc(pick(a.desc, lang))}</p>
          </div>`
          )
          .join('')}
      </div>
      
    </section>
  </body></html>`;
}

/* =========================================================================
   3. PROFESSIONAL PORTFOLIO (12 Slides, A4 Landscape Editorial Deck)
   ========================================================================= */
function buildPortfolioHtml(lang, edition, sub) {
  const isKo = lang === 'ko';
  const atlas = isKo ? atlasKoSvg : atlasEnSvg;
  const businessCases = data.cases.slice(0, 6); // BIBC, STO, WSP, Paju, Executive Ops, KAPSULE

  const slideFooter = (num) =>
    `<div class="slide-footer"><span>${esc(pick(data.meta.name, lang))} · Professional Business Portfolio</span><span class="mono">${String(num).padStart(2, '0')} / 12</span></div>`;

  const L = (ko,en) => isKo ? ko : en;
  const labels = [
    L(['사업 타당성','투자·협력','인허가','앵커 유치'],['Commercial viability','Capital & partners','Permitting','Anchor outreach']),
    L(['개발금융','발행','청약','유통'],['Development finance','Issuance','Subscription','Secondary flow']),
    L(['17위','9위'],['17th','9th']),
    L(['SPC / PFV','사업수지','인허가·계약','금융 협의'],['SPC / PFV','Feasibility','Permits & contracts','Lender coordination']),
    L(['경영계획','OKR / KPI','현장 운영','월간 리뷰'],['Business plan','OKR / KPI','Field operations','Monthly review']),
    L(['사업 Pivot','MVP 범위','UI/UX','구현 추진'],['Business pivot','MVP scope','UI/UX','Delivery'])
  ];
  const visual = (c,i) => {
    const items=labels[i];
    if(i===2) return `<div class="rank-visual"><div><small>2019</small><b>${items[0]}</b></div><span>→</span><div><small>2020</small><b>${items[1]}</b></div></div><p class="visual-note">${L('WSP 한국법인 CM 실적 순위 · 조직 전체 성과','WSP Korea CM ranking · firm-wide outcome')}</p>`;
    return `<div class="case-visual visual-${i}">${items.map((x,j)=>`<div><small>0${j+1}</small><strong>${esc(x)}</strong></div>`).join('')}</div><p class="visual-note">${L('담당 업무 및 사업 구조의 개념적 재구성','Conceptual representation of work scope')}</p>`;
  };
  const caseSlides = businessCases.map((c,i)=>{
    const v=k=>esc(pick(c.sections[k],lang));
    return `<section class="slide editorial case-${i}">
      <div class="slide-kicker mono">CASE ${c.code} · ${c.category}</div>
      <h2>${esc(pick(c.title,lang))}</h2>
      <div class="case-lead">${v('judgment')}</div>
      <div class="editorial-grid">
        <div class="case-main">${visual(c,i)}
          <h4>${L('실행','Execution')}</h4><p>${v('execution')}</p>
        </div>
        <aside class="case-aside"><h4>${L('사업 배경 및 과제','Context & challenge')}</h4><p>${v('context')} ${v('problem')}</p>
          <h4>${L('역할 및 책임','Role & responsibility')}</h4><p>${v('role')}</p>
          <h4>${L('성과 범위','Scope of outcome')}</h4><p class="scope-note">${v('limitations')}</p>
        </aside>
      </div>
      <div class="outcome-band"><h4>${L('성과 및 확인 범위','Outcome & evidence')}</h4><p>${v('outcome')}</p></div>
      ${slideFooter(i+4)}
    </section>`;
  }).join('');

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Business & Strategy Portfolio (${lang.toUpperCase()})</title>
  <style>
    @page { size: 338.67mm 190.5mm; margin: 0; }
    ${BASE_CSS}
    body { background: #f6f5f0; }
    .slide {
      width: 338.67mm;
      height: 190.5mm;
      padding: 15mm 18mm 14mm;
      position: relative;
      display: flex;
      flex-direction: column;
      background: #f6f5f0;
      page-break-after: always;
      break-after: page;
      overflow: hidden;
    }
    .slide:last-child { page-break-after: auto; break-after: auto; }
    .slide.cover { background: #142850; color: #ffffff; justify-content: space-between; }
    .slide.cover h1 { color: #ffffff; font-size: 30pt; line-height: 1.2; max-width: 220mm; margin: 14px 0 12px; }
    .slide.cover p { color: #d6e2ff; font-size: 11.5pt; max-width: 205mm; }
    .cover-bar { height: 6px; width: 72px; background: #4f7ef7; margin-bottom: 12px; }
    .cover-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
    .cover-chip { border: 1px solid #4c6cb8; color: #e2ecff; padding: 4px 10px; border-radius: 3px; font-size: 9pt; }
    .slide-kicker { font-size: 8.5pt; font-weight: 700; letter-spacing: 0.12em; color: #1d43a8; margin-bottom: 4px; }
    .slide h2 { font-size: 19pt; margin-bottom: 12px; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 6px; }
    .two-col { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 18px; flex: 1; align-items: center; }
    .case-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; flex: 1; }
    .case-col { display: flex; flex-direction: column; gap: 9px; }
    .box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 4px; padding: 9px 12px; flex: 1; }
    .box h4 { font-size: 8.5pt; text-transform: uppercase; letter-spacing: 0.05em; color: #1d43a8; margin-bottom: 4px; }
    .box p { font-size: 9pt; line-height: 1.48; margin: 0; color: #1e293b; }
    .accent-box { border-left: 4px solid #1d43a8; background: #f0f4ff; }
    .limit-box { border-left: 4px solid #64748b; background: #f8fafc; }
    .svg-frame { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 4px; padding: 6px; }
    .svg-frame svg { width: 100%; height: auto; display: block; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .pill-card { background: #ffffff; border: 1px solid #cbd5e1; border-top: 3px solid #142850; border-radius: 4px; padding: 12px 14px; }
    .pill-card h3 { font-size: 11pt; margin-bottom: 6px; }
    .pill-card p, .pill-card li { font-size: 8.8pt; }
    .slide-footer {
      position: absolute; left: 18mm; right: 18mm; bottom: 8mm;
      border-top: 1px solid #cbd5e1; padding-top: 5px;
      display: flex; justify-content: space-between; font-size: 7.8pt; color: #64748b;
    }
    .slide.cover .slide-footer { border-color: #2c467a; color: #9bb8ff; }
    .editorial h2 { margin-bottom: 8px; font-size: 21pt; }
    .case-lead { font-size: 14pt; line-height: 1.45; font-weight: 600; color: #142850; border-left: 4px solid #1d43a8; padding-left: 12px; margin: 4px 0 16px; }
    .editorial-grid { display:grid; grid-template-columns: 1.35fr 1fr; gap: 24px; }
    .case-main h4,.case-aside h4 { font-size: 9pt; text-transform: uppercase; color:#1d43a8; letter-spacing:.06em; margin: 10px 0 5px; }
    .case-main p,.case-aside p { font-size:10pt; line-height:1.5; }
    .case-aside { border-left:1px solid #aab6c7; padding-left:20px; }
    .case-aside h4:first-child { margin-top:0; }
    .result-text { font-weight:600; color:#142850; }
    .case-aside .scope-note { font-size:8.6pt; color:#526071; }
    .case-visual { display:grid; grid-template-columns:repeat(2,1fr); gap:6px; }
    .case-visual div { padding:13px 12px; background:#142850; color:white; min-height:55px; display:flex; gap:8px; align-items:center; }
    .case-visual small { color:#b9ceff; font-size:9pt; }
    .case-visual strong { font-size:11pt; }
    .visual-1,.visual-5 { grid-template-columns:repeat(4,1fr); }
    .visual-1 div,.visual-5 div { flex-direction:column; align-items:flex-start; }
    .visual-3 { grid-template-columns:1fr 1fr 1fr; }
    .visual-3 div:first-child { grid-column:1/-1; background:#1d43a8; }
    .visual-4 div:nth-child(2),.visual-4 div:nth-child(3) { background:#1d43a8; }
    .rank-visual { display:flex; align-items:center; justify-content:space-around; background:#142850; color:white; padding:12px; }
    .rank-visual div { display:flex; flex-direction:column; }
    .rank-visual b { font-size:36pt; line-height:1.15; }
    .rank-visual small { color:#b9ceff; }
    .rank-visual span { font-size:28pt; }
    .case-main .visual-note { font-size:8pt; color:#64748b; margin:4px 0 12px; }
    .case-1 .editorial-grid,.case-4 .editorial-grid { grid-template-columns:1fr 1.15fr; }
    .case-1 .case-main,.case-4 .case-main { order:2; }
    .case-1 .case-aside,.case-4 .case-aside { border-left:0; padding-left:0; border-right:1px solid #aab6c7; padding-right:20px; }
    ${EDITORIAL_TOKENS}
    .slide { padding:12mm 15mm 15mm; }
    .slide h2,.editorial h2 { font-size:24pt; margin-bottom:var(--s3); line-height:1.2; }
    .slide.cover h1 { font-size:32pt; }
    .slide-kicker { font-size:9.5pt; }
    .two-col { align-items:start; gap:var(--s6); flex:0; }
    .two-col > div:first-child > p { font-size:12pt !important; line-height:1.5; }
    .svg-frame { border:0; padding:0; background:transparent; }
    .pill-card,.box { border:0; border-top:2px solid var(--ink); border-radius:0; background:transparent; padding:var(--s2) 0; }
    .pill-card h3,.box h4,.case-main h4,.case-aside h4 { font-size:12pt; }
    .pill-card p,.pill-card li,.box p,.box li,.case-main p,.case-aside p { font-size:11pt; line-height:1.45; }
    .case-lead { font-size:15pt; margin:0 0 var(--s4); }
    .editorial-grid { gap:var(--s6); }
    .case-aside .scope-note,.case-main .visual-note { font-size:9.5pt; }
    .slide-footer { left:15mm; right:15mm; font-size:9pt; }
    .grid-3,.grid-2 { gap:var(--s4); }
    .case-visual div { min-height:68px; }
    .case-visual strong { font-size:12pt; }
    .case-main h4,.case-aside h4 { margin:var(--s3) 0 var(--s1); }
    .case-main p,.case-aside p { margin-bottom:var(--s2); }
    .slide { overflow:visible; }
    .slide { padding:10mm 14mm 17mm; overflow:hidden; }
    .slide h2,.editorial h2 { font-size:26pt; margin:0 0 10pt; padding-bottom:6pt; }
    .slide-kicker { font-size:10pt; margin-bottom:6pt; }
    .slide.cover { justify-content:space-between; padding:17mm 18mm 22mm; }
    .slide.cover h1 { font-size:38pt; max-width:270mm; margin:20pt 0 18pt; }
    .slide.cover p { font-size:15pt; line-height:1.55; max-width:250mm; }
    .cover-chip { font-size:12pt; padding:8pt 12pt; }
    .cover-chips { margin-top:24pt; }
    .two-col { flex:1; align-items:center; grid-template-columns:1fr 1fr; gap:24pt; }
    .two-col > div:first-child > p { font-size:14pt !important; }
    .svg-frame svg { max-height:132mm; }
    .slide > .grid-3 { flex:1; align-content:stretch; grid-auto-rows:1fr; gap:16pt; }
    .pill-card h3,.box h4,.case-main h4,.case-aside h4 { font-size:14pt; }
    .pill-card p,.pill-card li,.box p,.box li { font-size:12.5pt; line-height:1.45; }
    .case-lead { font-size:16pt; line-height:1.35; margin:0 0 12pt; }
    .editorial-grid { flex:1; min-height:0; grid-template-columns:1.15fr 1fr; gap:22pt; align-items:start; }
    .case-main p,.case-aside p { font-size:12pt; line-height:1.4; margin-bottom:8pt; }
    .case-main h4,.case-aside h4 { margin:10pt 0 4pt; }
    .case-aside .scope-note { font-size:11pt; }
    .case-visual { gap:8pt; }
    .case-visual div { min-height:56pt; padding:10pt; }
    .case-visual strong { font-size:14pt; }
    .rank-visual { min-height:116pt; }
    .rank-visual b { font-size:54pt; }
    .outcome-band { border-top:2px solid var(--accent); padding:8pt 0 0; margin-top:8pt; }
    .outcome-band h4 { font-size:12pt; color:var(--accent); margin:0 0 4pt; }
    .outcome-band p { font-size:13pt; line-height:1.4; margin:0; font-weight:600; }
    .perspective-grid { align-items:center; }
    .perspective-grid .pill-card { padding:20pt 12pt; }
    .perspective-grid .pill-card h3 { font-size:20pt; margin:16pt 0; }
    .perspective-grid .pill-card p { font-size:15pt; line-height:1.6; }
    .slide-footer { bottom:6mm; left:14mm; right:14mm; }
  </style></head><body>

    <!-- Slide 1: Cover -->
    <section class="slide cover">
      <div>
        
        <div class="slide-kicker" style="color:#b9ceff;">BUSINESS &amp; STRATEGY PORTFOLIO · 2026</div><div class="cover-bar" style="margin-top:18px;"></div>
        <h1>${esc(pick(data.about.statement, lang))}</h1>
        <p>${esc(pick(data.about.detail, lang))}</p>
        <div class="cover-chips">
          ${pick(data.meta.targetRoles, lang).map((r) => `<span class="cover-chip">${esc(r)}</span>`).join('')}
        </div>
      </div>
      <div>
        <div style="font-size:15pt;font-weight:700;color:#ffffff;">${esc(pick(data.meta.name, lang))} · ${isKo ? 'Sue-Yeon Yun' : '윤수연'}</div>
        <div style="font-size:9.2pt;color:#b9ceff;margin-top:4px;">${esc(contactLine(lang, edition, sub))}</div>
      </div>
      ${slideFooter(1)}
    </section>

    <!-- Slide 2: Executive Positioning & Career Atlas -->
    <section class="slide">
      <div class="slide-kicker mono">02 · EXECUTIVE POSITIONING &amp; CAREER ATLAS</div>
      <h2>${isKo ? '건축·연구 기반에서 경영 운영과 기술 기반 사업까지의 역할 확장' : 'Role Expansion from Foundation & R&D to Executive & Tech-Enabled Business'}</h2>
      <div class="two-col">
        <div>
          <p style="font-size:10pt;color:#142850;font-weight:600;margin-bottom:10px;">${esc(pick(data.about.extended, lang))}</p>
          <div class="grid-2" style="margin-top:12px;">
            ${data.expertise.pillars
              .map(
                (p) => `<div class="pill-card"><h3>${esc(pick(p.title, lang))}</h3><p>${esc(pick(p.desc, lang))}</p></div>`
              )
              .join('')}
          </div>
        </div>
        <div class="svg-frame">${atlas}</div>
      </div>
      ${slideFooter(2)}
    </section>

    <!-- Slide 3: 6-Stage Career & Decision Scope Matrix -->
    <section class="slide">
      <div class="slide-kicker mono">03 · CAREER ARCHITECTURE · 6 STAGES / 10 ORGANIZATIONS</div>
      <h2>${isKo ? '경력 확장 경로 및 의사결정 범위 요약' : 'Career Progression & Decision Scope Overview'}</h2>
      <div class="grid-3">
        ${data.career
          .map(
            (g) => `
          <div class="pill-card">
            <div class="mono blue" style="font-size:7.8pt;font-weight:700;">${esc(pick(g.stage, lang))} · ${esc(pick(g.period, lang))}</div>
            <h3 style="margin-top:4px;">${esc(pick(g.title, lang))}</h3>
            <p style="font-weight:600;color:#1d43a8;margin-bottom:6px;">${esc(pick(g.linkage, lang))}</p>
            <ul>
              ${g.roles.map((r) => `<li><strong>${esc(pick(r.company, lang))}</strong> (${esc(pick(r.period, lang))}) — ${esc(pick(r.role, lang))}</li>`).join('')}
            </ul>
          </div>`
          )
          .join('')}
      </div>
      ${slideFooter(3)}
    </section>

    <!-- Slides 4–9: 6 Selected Business Cases -->
    ${caseSlides}

    <!-- Slide 10: Real Estate, Finance & Operating Perspectives -->
    <section class="slide">
      <div class="slide-kicker mono">10 · CROSS-FUNCTIONAL BUSINESS &amp; FINANCIAL PERSPECTIVES</div>
      <h2>${isKo ? '사업 구조와 숫자를 연결하는 3가지 실행 관점' : 'Three Perspectives Connecting Business Structure and Numbers'}</h2>
      <div class="grid-3 perspective-grid">
        <div class="pill-card">
          <div class="mono blue" style="font-size:8pt;font-weight:700;">01 · OPERATING GOVERNANCE</div>
          <h3 style="margin-top:6px;">${isKo ? '운영·성과관리 및 비영리 재원' : 'Operating & Nonprofit Finance'}</h3>
          <p>${isKo ? '모드파티·팬메이트 COO로서 매출·비용·ROI 기반 KPI 및 월간 리뷰 체계를 정비하고, 사단법인 코리아레거시에서 DONUS CRM 및 운영·재무·CSR 파트너십을 지원했습니다.' : 'Aligned revenue/cost/ROI KPIs and monthly reviews as COO at MODPARTY and Fanmate, and supported DONUS CRM, operations, finance, and CSR partnerships at Korea Legacy Committee.'}</p>
        </div>
        <div class="pill-card">
          <div class="mono blue" style="font-size:8pt;font-weight:700;">02 · DEVELOPMENT &amp; PM</div>
          <h3 style="margin-top:6px;">${isKo ? '복합개발 · SPC/PFV · 도심형 PM' : 'Complex Development & Urban PM'}</h3>
          <p>${isKo ? '스타로드자산운용 도심형 개발(이태원 123·127) PM 및 파주메디컬클러스터 SPC/PFV 사업수지·Cash Flow·인허가·금융 협의 지원을 수행했습니다. (최종 투자권·독자 PF 실행과 구분)' : 'Managed urban development PM at Starroad Asset Management (Itaewon 123/127) and supported SPC/PFV feasibility, cash flow, permitting, and lender coordination at Paju Medical Cluster.'}</p>
        </div>
        <div class="pill-card">
          <div class="mono blue" style="font-size:8pt;font-weight:700;">03 · STRATEGY &amp; PRODUCT</div>
          <h3 style="margin-top:6px;">${isKo ? '전략기획 · 플랫폼' : 'Strategy & Platform Delivery'}</h3>
          <p>${isKo ? 'WSP에서 수주전략과 실적 아카이브를 담당하고, 엠피코퍼레이션에서 사업 방향 전환과 KAPSULE 플랫폼 기획·MVP 구현을 추진했습니다.' : 'Handled pursuit strategy and record archiving at WSP, and advanced the business pivot, KAPSULE platform planning and MVP implementation at MP Corporation.'}</p>
        </div>
      </div>
      ${slideFooter(10)}
    </section>

    <!-- Slide 11: Operating Method & Research Foundation -->
    <section class="slide">
      <div class="slide-kicker mono">11 · OPERATING PRINCIPLES &amp; PROFESSIONAL FOUNDATION</div>
      <h2>${isKo ? '업무 방식, 학력·연구 기반 및 전문 대외활동' : 'Operating Approach, Academic Foundation & Activities'}</h2>
      <div class="grid-3" style="margin-bottom:14px;">
        ${data.expertise.approach
          .map(
            (a) => `<div class="pill-card"><div class="mono blue" style="font-size:8pt;font-weight:700;">${esc(pick(a.step, lang))}</div><h3 style="margin-top:4px;">${esc(pick(a.title, lang))}</h3><p>${esc(pick(a.desc, lang))}</p></div>`
          )
          .join('')}
      </div>
      <div class="grid-2">
        <div class="box">
          <h4>${isKo ? '학력 및 자격' : 'Education & Certifications'}</h4>
          <ul>
            ${data.researchFoundation.education.map((e) => `<li><strong>${esc(pick(e.institution, lang))}</strong> (${esc(e.period)}): ${esc(pick(e.degree, lang))}</li>`).join('')}
            <li><strong>${isKo ? '자격:' : 'Certifications:'}</strong> ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</li>
          </ul>
        </div>
        <div class="box">
          <h4>${isKo ? '전문 대외활동' : 'Professional Activities'}</h4>
          <ul>
            ${data.researchFoundation.activities.map((a) => `<li><strong>${esc(pick(a.title, lang))}</strong> (${esc(pick(a.role, lang))}): ${esc(pick(a.desc, lang))}</li>`).join('')}
          </ul>
        </div>
      </div>
      ${slideFooter(11)}
    </section>

    <!-- Slide 12: Closing & Disclosure -->
    <section class="slide cover">
      <div>
        <div class="mono" style="font-size:8.5pt;letter-spacing:0.14em;color:#9bb8ff;">12 · CONTACT</div>
        <div class="cover-bar" style="margin-top:16px;"></div>
        <h1 style="font-size:25pt;">${esc(pick(data.contact.headline, lang))}</h1>
        <p style="margin-top:12px;">${esc(pick(data.contact.note, lang))}</p>
      </div>
      <div style="border-top:1px solid #2c467a;padding-top:14px;">
        <div style="font-size:14pt;font-weight:700;color:#ffffff;">${esc(pick(data.meta.name, lang))} · ${isKo ? 'Sue-Yeon Yun' : '윤수연'}</div>
        <div style="font-size:9.5pt;color:#b9ceff;margin-top:4px;">${esc(contactLine(lang, edition, sub))}</div>
      </div>
      ${slideFooter(12)}
    </section>
  </body></html>`;
}

/* =========================================================================
   4. PRODUCT & TECHNOLOGY PORTFOLIO (~6–7 Slides, A4 Landscape)
   ========================================================================= */
function buildTechPortfolioHtml(lang, edition, sub) {
 const ko=lang==='ko', L=(a,b)=>ko?a:b, c=id=>data.cases.find(x=>x.id===id), v=(id,k)=>pick(c(id).sections[k],lang);
 const box=(h,p)=>`<div class="box"><h4>${esc(h)}</h4><p>${esc(p)}</p></div>`;
 const flow=(items)=>`<div class="flow">${items.map(x=>`<div>${esc(x)}</div>`).join('<span>→</span>')}</div><p class="note">${L('업무 범위를 설명하기 위해 재구성한 개념도','Conceptual reconstruction of work scope')}</p>`;
 const pages=[];
 const page=(k,h,body)=>pages.push({k,h,body});
 const pair=(a,b)=>`<div class="grid-2">${a}${b}</div>`;
 page('01 / PROFILE',L('사업전략에서 제품 구현까지','From Business Strategy to Product Execution'),pair(box(L('기업 프로젝트','Corporate projects'),L('부동산 STO, 전자어음 STO, KAPSULE: 사업모델과 제품 기획을 연결한 경험','Real estate STO, electronic promissory note STO and KAPSULE: connecting business models with product planning.')),box(L('직접 개발 경험','Hands-on development'),L('별도 개인 프로젝트에서 AI Coding Agent를 활용한 프론트엔드·백엔드 개발, 데이터베이스, API, 인증, 테스트 및 배포 경험.','Independent projects using AI coding agents across frontend, backend, databases, APIs, authentication, testing and deployment.')))+flow(L(['사업 과제','사업모델','제품 요구사항','구현 및 검증'],['Business problem','Business model','Product requirements','Delivery & validation'])));
 page('02 / REAL ESTATE STO',L('개발금융의 병목과 사업 기회','Development Finance: Problem & Opportunity'),pair(box(L('사업 배경','Context'),v('case-sto','context')),box(L('핵심 과제','Problem'),v('case-sto','problem')))+pair(box(L('전략적 판단','Judgment'),v('case-sto','judgment')),box(L('담당 역할','Role'),v('case-sto','role'))));
 page('02 / TRANSACTION DESIGN',L('참여기관 및 거래 프로세스','Participant & Transaction Design'),flow(L(['신탁·발행 구조','증권사·청약','예탁·기록','유통'],['Trust & issuance','Brokerage & subscription','Registry','Secondary distribution']))+pair(box(L('구조 설계','Structuring'),v('case-sto','role')),box(L('규제 검토','Regulatory feasibility'),L('STO 가이드라인 발표 이전에 법률 검토를 통해 향후 출시 준비를 지원.','Supported future launch readiness through legal review before the STO guidelines were issued.'))));
 page('02 / PROTOTYPE',L('플랫폼 요구사항과 프로토타입','Platform Requirements & Prototype'),flow(L(['발행','청약','유통'],['Issuance','Subscription','Secondary flow']))+pair(box(L('실행','Execution'),v('case-sto','execution')),box(L('결과','Deliverables'),v('case-sto','outcome')))+box(L('개발 단계','Delivery stage'),L('사업모델·프로토타입·법률 검토 단계. 상용 발행 실적과 구분.','Business model, prototype and legal review stage; not live issuance.')));
 page('03 / DIGITAL FINANCE',L('전자어음 기반 STO','Electronic Promissory Note STO'),pair(box(L('사업 영역','Business domain'),L('비유테크놀러지에서 부동산 STO와 함께 추진한 전자어음 기반 토큰증권 사업 기획.','Electronic promissory note token-security business planning alongside real estate STO at BU Technology.')),box(L('담당 범위','Scope'),L('금융자산 기반 신규 사업모델 기획.','New business model planning for financial assets.')))+flow(L(['전자어음','토큰증권 사업모델','사업화 검토'],['Electronic promissory note','Token-security business model','Commercial feasibility'])));
 page('04 / KAPSULE',L('사업 피벗과 제품 전략','Business Pivot & Product Strategy'),pair(box(L('사업 과제','Problem'),v('case-kapsule','problem')),box(L('담당 역할','Role'),v('case-kapsule','role')))+flow(L(['사업 방향 전환','핵심 가설','MVP 범위','제품 로드맵'],['Business pivot','Core hypothesis','MVP scope','Product roadmap'])));
 page('04 / PRODUCT DELIVERY',L('UI/UX 및 MVP 구축','UI/UX & MVP Delivery'),pair(box(L('제품 기획','Product planning'),L('사업기획과 제품 요구사항을 연결하고 MVP 범위와 우선순위를 설정.','Connected business planning with product requirements and established MVP scope and priorities.')),box(L('UI/UX 및 개발','UI/UX & development'),L('UI/UX 설계, 개발 추진 및 MVP 구축에 참여.','Participated in UI/UX design, development coordination and MVP implementation.')))+flow(L(['요구사항','UI/UX','개발 조율','MVP'],['Requirements','UI/UX','Delivery coordination','MVP']))+box(L('성과','Outcome'),L('사업전략과 제품 실행 우선순위를 연결하고 MVP 구축을 추진.','Aligned business strategy with product delivery priorities and advanced MVP implementation.')));
 page('05 / CAPABILITIES',L('제품 및 기술 실행 역량','Product & Technology Execution'),`<div class="grid-2">${data.expertise.skills.filter(x=>/product|tech/.test(x.id)).map(x=>box(pick(x.title,lang),pick(x.summary,lang))).join('')}${box(L('AI 기반 직접 개발','AI-assisted hands-on development'),L('개인 프로젝트에서 AI Coding Agent를 활용해 서비스 구현과 검증을 수행. 기업 프로젝트의 개발 관리 경험과 구분.','Use AI coding agents to implement and validate independent projects, distinct from corporate delivery management.'))}</div>`);
 const footer=n=>`<div class="slide-footer"><span>${esc(pick(data.meta.name,lang))} · Product &amp; Platform Portfolio</span><span>${n} / ${pages.length+1}</span></div>`;
 return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>Product &amp; Platform Portfolio</title><style>
    @page { size: A4 landscape; margin: 0; }
    ${BASE_CSS}
    body { background: #f6f5f0; }
    .slide {
      width: 297mm;
      height: 210mm;
      padding: 15mm 18mm 14mm;
      position: relative;
      display: flex;
      flex-direction: column;
      background: #f6f5f0;
      page-break-after: always;
      break-after: page;
      overflow: hidden;
    }
    .slide:last-child { page-break-after: auto; break-after: auto; }
    .slide.cover { background: #142850; color: #ffffff; justify-content: space-between; }
    .slide.cover h1 { color: #ffffff; font-size: 28pt; line-height: 1.22; max-width: 220mm; margin: 14px 0 10px; }
    .slide.cover p { color: #d6e2ff; font-size: 11pt; max-width: 210mm; }
    .cover-bar { height: 6px; width: 72px; background: #4f7ef7; margin-bottom: 12px; }
    .slide-kicker { font-size: 8.5pt; font-weight: 700; letter-spacing: 0.12em; color: #1d43a8; margin-bottom: 4px; }
    .slide h2 { font-size: 18.5pt; margin-bottom: 12px; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 6px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 4px; padding: 11px 14px; }
    .box h4 { font-size: 8.8pt; text-transform: uppercase; letter-spacing: 0.05em; color: #1d43a8; margin-bottom: 5px; }
    .box p, .box li { font-size: 9pt; line-height: 1.5; color: #1e293b; }
    .accent-box { border-left: 4px solid #1d43a8; background: #f0f4ff; }
    .svg-frame { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 4px; padding: 8px; }
    .svg-frame svg { width: 100%; height: auto; display: block; }
    .slide-footer {
      position: absolute; left: 18mm; right: 18mm; bottom: 8mm;
      border-top: 1px solid #cbd5e1; padding-top: 5px;
      display: flex; justify-content: space-between; font-size: 7.8pt; color: #64748b;
    }
    .slide.cover .slide-footer { border-color: #2c467a; color: #9bb8ff; }
  </style><style>.flow{display:flex;align-items:center;gap:10px;margin:22px 0 8px}.flow div{flex:1;background:#142850;color:white;padding:18px 10px;text-align:center;font-size:12pt;border-radius:4px}.note{font-size:8pt;color:#64748b;margin-bottom:16px}.grid-2{margin-bottom:14px}.box p{font-size:11pt;line-height:1.65}.box h4{font-size:10pt}.box{padding:16px}</style></head><body><section class="slide cover"><div><div class="cover-bar"></div><h1>Product &amp; Platform Portfolio</h1><p>From Business Strategy to Product Execution</p><p>${L('부동산 STO · 전자어음 STO · KAPSULE','Real Estate STO · Electronic Promissory Note STO · KAPSULE')}</p></div><div>${esc(pick(data.meta.name,lang))}<p>${esc(contactLine(lang,edition,sub))}</p></div>${footer(1)}</section>${pages.map((p,i)=>`<section class="slide"><div class="slide-kicker">${p.k}</div><h2>${esc(p.h)}</h2>${p.body}${footer(i+2)}</section>`).join('')}</body></html>`;
}

function renderPdf(htmlPath, pdfPath) {
  execFileSync(
    process.env.CHROME_BIN || '/usr/bin/google-chrome',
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

const edition = process.argv.includes('--submission') ? 'submission' : 'public';
const outPdfDir =
  process.argv.find((a) => a.startsWith('--out-pdf='))?.slice(10) ||
  (edition === 'public' ? 'docs/public' : '/home/antigravity/career-deliverables/submission');
const outHtmlDir =
  process.argv.find((a) => a.startsWith('--out-html='))?.slice(11) ||
  `/home/antigravity/career-deliverables/editable-sources/${edition}`;

const subContact =
  edition === 'submission'
    ? {
        email: process.env.SUB_EMAIL || '',
        phone: process.env.SUB_PHONE || '',
        locationKo: process.env.SUB_LOC_KO || '경기도 성남시 / 서울',
        locationEn: process.env.SUB_LOC_EN || 'Seongnam-si / Seoul, Republic of Korea'
      }
    : null;

mkdirSync(outPdfDir, { recursive: true });
mkdirSync(outHtmlDir, { recursive: true });

const suffix = edition === 'public' ? 'Public' : 'Submission';
const jobs = [
  { name: `SueYeonYun_Resume_KR_${suffix}`, html: buildResumeHtml('ko', edition, subContact) },
  { name: `SueYeonYun_Resume_EN_${suffix}`, html: buildResumeHtml('en', edition, subContact) },
  { name: `SueYeonYun_CV_KR_${suffix}`, html: buildCvHtml('ko', edition, subContact) },
  { name: `SueYeonYun_CV_EN_${suffix}`, html: buildCvHtml('en', edition, subContact) },
  { name: `SueYeonYun_Portfolio_KR_${suffix}`, html: buildPortfolioHtml('ko', edition, subContact) },
  { name: `SueYeonYun_Portfolio_EN_${suffix}`, html: buildPortfolioHtml('en', edition, subContact) },
  { name: `SueYeonYun_ProductTech_Portfolio_KR_${suffix}`, html: buildTechPortfolioHtml('ko', edition, subContact) },
  { name: `SueYeonYun_ProductTech_Portfolio_EN_${suffix}`, html: buildTechPortfolioHtml('en', edition, subContact) }
];

for (const job of jobs) {
  const htmlPath = join(outHtmlDir, `${job.name}.html`);
  const pdfPath = join(outPdfDir, `${job.name}.pdf`);
  writeFileSync(htmlPath, job.html, 'utf8');
  renderPdf(htmlPath, pdfPath);
  console.log(`Generated ${pdfPath}`);
}

// Regenerate review artifacts after career data synchronization.
