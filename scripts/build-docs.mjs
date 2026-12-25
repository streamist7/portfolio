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
    ? 'Republic of Korea · linkedin.com/in/streamist · github.com/streamist7/portfolio · streamist7.github.io/portfolio (Public Edition)'
    : 'Republic of Korea · linkedin.com/in/streamist · github.com/streamist7/portfolio · streamist7.github.io/portfolio (Public Edition)';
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
        <ul>
          ${pick(r.highlights, lang)
            .slice(0, 2)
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
  <title>${esc(pick(data.meta.name, lang))} — Professional Resume (${lang.toUpperCase()})</title>
  <style>
    @page { size: A4 portrait; margin: 13mm 14mm 13mm 14mm; }
    ${BASE_CSS}
    body { font-size: 9.2pt; line-height: 1.46; }
    .header { border-bottom: 2px solid #142850; padding-bottom: 8px; margin-bottom: 10px; }
    .header-top { display: flex; justify-content: space-between; align-items: baseline; }
    .header h1 { font-size: 19pt; letter-spacing: -0.02em; }
    .badge { font-size: 7.5pt; font-weight: 700; color: #1d43a8; letter-spacing: 0.08em; }
    .tagline { font-size: 9.5pt; font-weight: 600; color: #1d43a8; margin: 3px 0 4px; }
    .contact { font-size: 8.2pt; color: #475569; }
    h2 { font-size: 10.5pt; letter-spacing: 0.06em; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin: 11px 0 7px; color: #142850; }
    .summary { font-size: 9pt; color: #1e293b; margin-bottom: 4px; }
    .trajectory { font-size: 8.2pt; color: #1d43a8; font-weight: 600; background: #f1f5f9; padding: 5px 8px; border-left: 3px solid #1d43a8; margin-top: 6px; }
    .role { margin-bottom: 7px; }
    .role-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
    .role-title { color: #1d43a8; font-weight: 600; font-size: 8.8pt; }
    .period { font-size: 8pt; color: #526071; white-space: nowrap; }
    .role ul { margin-top: 2px; }
    .role li { font-size: 8.6pt; margin-bottom: 2px; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .edu-row { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 4px; font-size: 8.6pt; }
    .skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px 14px; font-size: 8.5pt; }
    .footer-note { margin-top: 10px; padding-top: 6px; border-top: 1px solid #e2e8f0; font-size: 7.5pt; color: #64748b; display: flex; justify-content: space-between; }
  </style></head><body>
    <header class="header">
      <div class="header-top">
        <h1>${esc(pick(data.meta.name, lang))} ${isKo ? '<span style="font-size:12pt;font-weight:500;color:#475569">Sue-Yeon Yun</span>' : ''}</h1>
        <span class="badge mono">${esc(editionBadge(lang, edition))}</span>
      </div>
      <div class="tagline">${esc(pick(data.meta.tagline, lang))}</div>
      <div class="contact">${esc(contactLine(lang, edition, sub))}</div>
    </header>

    <section>
      <h2>${isKo ? 'Executive Summary | 핵심 요약' : 'Executive Summary'}</h2>
      <p class="summary"><strong>${esc(pick(data.about.statement, lang))}</strong> ${esc(pick(data.about.detail, lang))}</p>
      <p class="summary">${esc(pick(data.about.extended, lang))}</p>
      <div class="trajectory">${isKo ? '커리어 확장 경로: ' : 'Trajectory: '}${esc(pick(data.meta.trajectory, lang).join(' → '))}</div>
    </section>

    <section>
      <h2>${isKo ? 'Professional Experience | 주요 경력 (10개 기관)' : 'Professional Experience'}</h2>
      ${rolesHtml}
    </section>

    <section class="avoid-break">
      <h2>${isKo ? 'Core Competencies | 핵심 역량' : 'Core Competencies'}</h2>
      <div class="skills-grid">
        ${data.expertise.skills
          .map((s) => `<div><strong>${esc(pick(s.title, lang))}:</strong> ${esc(pick(s.summary, lang))}</div>`)
          .join('')}
      </div>
    </section>

    <section class="avoid-break">
      <h2>${isKo ? 'Education, Certifications & Civic Leadership | 학력 · 자격 · 대외활동' : 'Education, Certifications & Activities'}</h2>
      ${eduHtml}
      <p style="font-size:8.5pt;margin-top:5px;"><strong>${isKo ? '자격 및 인증:' : 'Certifications:'}</strong> ${esc(pick(data.researchFoundation.certifications, lang).join(' · '))}</p>
      <p style="font-size:8.5pt;"><strong>${isKo ? '대외활동:' : 'Professional Activities:'}</strong> ${data.researchFoundation.activities
        .map((a) => `${esc(pick(a.title, lang))} (${esc(pick(a.role, lang))})`)
        .join(' · ')}</p>
    </section>

    <footer class="footer-note">
      <span>${esc(pick(data.meta.name, lang))} — Professional Resume</span>
      <span>${esc(data.meta.siteUrl)}</span>
    </footer>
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
        <p class="stage-link">${esc(pick(g.linkage, lang))}</p>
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
        <p><strong>${isKo ? '배경 및 과제:' : 'Context & Problem:'}</strong> ${esc(pick(c.sections.context, lang))} ${esc(pick(c.sections.problem, lang))}</p>
        <p><strong>${isKo ? '전략적 판단 및 실행:' : 'Judgment & Execution:'}</strong> ${esc(pick(c.sections.judgment, lang))} ${esc(pick(c.sections.execution, lang))}</p>
        <p><strong>${isKo ? '결과 및 범위 한계:' : 'Outcome & Limitations:'}</strong> ${esc(pick(c.sections.outcome, lang))} <span class="muted">(${esc(pick(c.sections.limitations, lang))})</span></p>
      </div>`
    )
    .join('');

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Professional CV (${lang.toUpperCase()})</title>
  <style>
    @page { size: A4 portrait; margin: 13mm 14mm 13mm 14mm; }
    ${BASE_CSS}
    body { font-size: 9.1pt; line-height: 1.5; }
    .cover-band { background: #142850; color: #ffffff; padding: 20px 22px; border-radius: 4px; margin-bottom: 18px; }
    .cover-band h1 { color: #ffffff; font-size: 22pt; margin-bottom: 4px; }
    .cover-band .sub { color: #b9ceff; font-size: 10pt; font-weight: 600; margin-bottom: 8px; }
    .cover-band .meta { color: #dbe7ff; font-size: 8.5pt; }
    .cover-band .badge { display: inline-block; font-size: 7.5pt; letter-spacing: 0.08em; border: 1px solid #6b8fe6; padding: 2px 7px; border-radius: 2px; margin-bottom: 8px; color: #dbe7ff; }
    h2 { font-size: 12pt; border-bottom: 2px solid #142850; padding-bottom: 4px; margin: 18px 0 10px; letter-spacing: 0.03em; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 12px; }
    .chip { font-size: 8.4pt; background: #f1f5f9; border: 1px solid #cbd5e1; padding: 3px 8px; border-radius: 3px; color: #142850; font-weight: 600; }
    .stage-block { margin-bottom: 14px; }
    .stage-header { display: flex; align-items: baseline; gap: 10px; background: #f1f5f9; border-left: 4px solid #1d43a8; padding: 6px 10px; margin-bottom: 6px; }
    .stage-header h3 { font-size: 10.5pt; flex: 1; }
    .stage-tag { font-size: 8pt; color: #1d43a8; font-weight: 700; }
    .stage-period { font-size: 8.5pt; color: #475569; }
    .stage-link { font-size: 8.8pt; color: #475569; margin: 0 0 8px 14px; font-style: italic; }
    .cv-role { border: 1px solid #e2e8f0; border-radius: 3px; padding: 10px 12px; margin-bottom: 9px; background: #ffffff; }
    .cv-role-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 5px; font-size: 9.8pt; }
    .period { font-size: 8.5pt; color: #526071; }
    .scope-box { font-size: 8.9pt; background: #f8fafc; padding: 5px 8px; border-left: 2px solid #1d43a8; margin-bottom: 6px; color: #1e293b; }
    .cv-case { border: 1px solid #cbd5e1; border-radius: 3px; padding: 10px 12px; margin-bottom: 9px; background: #fafbfc; font-size: 8.9pt; }
    .cv-case-head { margin-bottom: 5px; font-size: 9.6pt; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .card { border: 1px solid #cbd5e1; border-radius: 3px; padding: 10px 12px; font-size: 8.9pt; }
    .card h4 { font-size: 9.6pt; margin-bottom: 4px; color: #142850; }
    .page-break { page-break-before: always; break-before: page; }
    .disclosure { margin-top: 14px; padding: 10px 12px; background: #f1f5f9; border-left: 3px solid #142850; font-size: 8.5pt; }
  </style></head><body>
    <div class="cover-band">
      <div class="badge mono">${esc(editionBadge(lang, edition))}</div>
      <h1>${esc(pick(data.meta.name, lang))} ${isKo ? '· Sue-Yeon Yun' : '· 윤수연'}</h1>
      <div class="sub">${esc(pick(data.meta.tagline, lang))}</div>
      <div class="meta">${esc(contactLine(lang, edition, sub))}</div>
    </div>

    <section>
      <h2>01. ${isKo ? '경영 프로필 및 포지셔닝' : 'Executive Profile & Positioning'}</h2>
      <p><strong>${esc(pick(data.about.statement, lang))}</strong> ${esc(pick(data.about.detail, lang))}</p>
      <p>${esc(pick(data.about.extended, lang))}</p>
      <div class="chips">${pick(data.meta.targetRoles, lang).map((r) => `<span class="chip">${esc(r)}</span>`).join('')}</div>
      <p style="font-size:8.8pt;color:#1d43a8;font-weight:600;">${isKo ? '커리어 확장 경로: ' : 'Career Trajectory: '}${esc(pick(data.meta.trajectory, lang).join(' → '))}</p>
    </section>

    <section>
      <h2>02. ${isKo ? '상세 경력 및 의사결정 범위 (6단계 · 10개 기관)' : 'Detailed Career History (6 Stages · 10 Organizations)'}</h2>
      ${careerStagesHtml}
    </section>

    <section class="page-break">
      <h2>03. ${isKo ? '대표 사업 및 제품 사례 요약 (7건)' : 'Selected Business & Product Cases (7 Cases)'}</h2>
      ${casesSummaryHtml}
    </section>

    <section class="page-break">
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

      <h2 style="margin-top:16px;">06. ${isKo ? '전문 대외활동 및 공개 원칙' : 'Professional Activities & Disclosure'}</h2>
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
      <div class="disclosure">
        <strong>${isKo ? '공개 원칙 (Disclosure):' : 'Disclosure:'}</strong> ${esc(pick(data.disclosure, lang))}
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
    `<div class="slide-footer"><span>${esc(pick(data.meta.name, lang))} · Professional Business Portfolio V2</span><span class="mono">${String(num).padStart(2, '0')} / 12</span></div>`;

  const caseSlides = businessCases
    .map(
      (c, idx) => `
      <section class="slide">
        <div class="slide-kicker mono">CASE ${c.code} · ${c.category}</div>
        <h2>${esc(pick(c.title, lang))}</h2>
        <div class="case-grid">
          <div class="case-col">
            <div class="box"><h4>${isKo ? '배경 (Context)' : 'Context'}</h4><p>${esc(pick(c.sections.context, lang))}</p></div>
            <div class="box"><h4>${isKo ? '사업 과제 (Business Problem)' : 'Business Problem'}</h4><p>${esc(pick(c.sections.problem, lang))}</p></div>
            <div class="box"><h4>${isKo ? '역할 및 책임 (Role & Responsibility)' : 'Role & Responsibility'}</h4><p>${esc(pick(c.sections.role, lang))}</p></div>
            <div class="box accent-box"><h4>${isKo ? '전략적 판단 (Strategic Judgment)' : 'Strategic Judgment'}</h4><p>${esc(pick(c.sections.judgment, lang))}</p></div>
          </div>
          <div class="case-col">
            <div class="box"><h4>${isKo ? '의사결정 및 실행 (Decision & Execution)' : 'Decision & Execution'}</h4><p>${esc(pick(c.sections.execution, lang))}</p></div>
            <div class="box"><h4>${isKo ? '결과 (Outcome)' : 'Outcome'}</h4><p>${esc(pick(c.sections.outcome, lang))}</p></div>
            <div class="box"><h4>${isKo ? '근거 (Evidence)' : 'Evidence'}</h4><p>${esc(pick(c.sections.evidence, lang))}</p></div>
            <div class="box limit-box"><h4>${isKo ? '범위 및 한계 (Limitations)' : 'Limitations & Scope Boundary'}</h4><p>${esc(pick(c.sections.limitations, lang))}</p></div>
          </div>
        </div>
        ${slideFooter(idx + 4)}
      </section>`
    )
    .join('');

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Professional Portfolio (${lang.toUpperCase()})</title>
  <style>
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
  </style></head><body>

    <!-- Slide 1: Cover -->
    <section class="slide cover">
      <div>
        <div class="mono" style="font-size:8.5pt;letter-spacing:0.14em;color:#9bb8ff;">${esc(editionBadge(lang, edition))}</div>
        <div class="cover-bar" style="margin-top:18px;"></div>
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
      <div class="grid-3" style="flex:1;align-items:stretch;">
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
          <div class="mono blue" style="font-size:8pt;font-weight:700;">03 · STRATEGY, GRANTS &amp; PRODUCT</div>
          <h3 style="margin-top:6px;">${isKo ? '전략기획 · 정부지원사업 · 플랫폼' : 'Strategy, Grants & Platform Delivery'}</h3>
          <p>${isKo ? 'WSP 수주전략·실적 아카이브와 엠피코퍼레이션 KAPSULE 플랫폼 기획 및 2026 정부지원사업 3건(초기창업패키지·수출바우처·글로벌 액셀러레이팅) 선정 지원을 연결했습니다.' : 'Combined WSP pursuit strategy and record archiving with KAPSULE platform planning and selection across three 2026 government support programs at MP Corporation.'}</p>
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
        <div class="mono" style="font-size:8.5pt;letter-spacing:0.14em;color:#9bb8ff;">12 · CLOSING &amp; DISCLOSURE</div>
        <div class="cover-bar" style="margin-top:16px;"></div>
        <h1 style="font-size:25pt;">${esc(pick(data.contact.headline, lang))}</h1>
        <p style="margin-top:12px;">${esc(pick(data.disclosure, lang))}</p>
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
  const isKo = lang === 'ko';
  const pf = data.productTechnology.projects[0];
  const kapsule = data.productTechnology.projects[1];

  const slideFooter = (num) =>
    `<div class="slide-footer"><span>${esc(pick(data.meta.name, lang))} · Product &amp; Technology Portfolio V2</span><span class="mono">${String(num).padStart(2, '0')} / 07</span></div>`;

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
  <title>${esc(pick(data.meta.name, lang))} — Product & Technology Portfolio (${lang.toUpperCase()})</title>
  <style>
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
  </style></head><body>

    <!-- Slide 1: Cover -->
    <section class="slide cover">
      <div>
        <div class="mono" style="font-size:8.5pt;letter-spacing:0.14em;color:#9bb8ff;">${esc(editionBadge(lang, edition))}</div>
        <div class="cover-bar" style="margin-top:18px;"></div>
        <h1>Product &amp; Technology Portfolio</h1>
        <p>${esc(pick(data.productTechnology.intro, lang))}</p>
      </div>
      <div>
        <div style="font-size:14pt;font-weight:700;color:#ffffff;">${esc(pick(data.meta.name, lang))} · ${isKo ? 'Sue-Yeon Yun' : '윤수연'}</div>
        <div style="font-size:9pt;color:#b9ceff;margin-top:4px;">${esc(contactLine(lang, edition, sub))}</div>
      </div>
      ${slideFooter(1)}
    </section>

    <!-- Slide 2: System Architecture Diagram -->
    <section class="slide">
      <div class="slide-kicker mono">02 · CASE 01 ARCHITECTURE · STREAMIST7/PORTFOLIO</div>
      <h2>${isKo ? 'Portfolio V2 시스템 아키텍처 및 자동 검증 파이프라인' : 'Portfolio V2 — System Architecture & Automated QA Pipeline'}</h2>
      <div class="svg-frame" style="flex:1;display:flex;align-items:center;">${archSvg}</div>
      ${slideFooter(2)}
    </section>

    <!-- Slide 3: Product Objective, Problem, Scope & Architecture -->
    <section class="slide">
      <div class="slide-kicker mono">03 · PRODUCT DEFINITION &amp; TECHNICAL RATIONALE</div>
      <h2>${esc(pick(pf.title, lang))} — ${isKo ? '제품 정의 및 구조 설계' : 'Product Definition & Architecture'}</h2>
      <div class="grid-2" style="flex:1;">
        ${pf.specs
          .slice(0, 4)
          .map((sp) => `<div class="box"><h4>${esc(pick(sp.label, lang))}</h4><p>${esc(pick(sp.value, lang))}</p></div>`)
          .join('')}
      </div>
      ${slideFooter(3)}
    </section>

    <!-- Slide 4: Tech Stack, Key Decisions, AI Workflow & QA -->
    <section class="slide">
      <div class="slide-kicker mono">04 · ENGINEERING GOVERNANCE &amp; AI WORKFLOW</div>
      <h2>${isKo ? '기술 스택 선택, 핵심 의사결정 및 AI 협업 통제' : 'Technology Trade-Offs, Key Decisions & AI-Assisted Workflow'}</h2>
      <div class="grid-2" style="flex:1;">
        ${pf.specs
          .slice(4, 8)
          .map((sp, i) => `<div class="box ${i === 2 ? 'accent-box' : ''}"><h4>${esc(pick(sp.label, lang))}</h4><p>${esc(pick(sp.value, lang))}</p></div>`)
          .join('')}
      </div>
      ${slideFooter(4)}
    </section>

    <!-- Slide 5: Static & Browser Verification Matrix -->
    <section class="slide">
      <div class="slide-kicker mono">05 · TESTING, SECURITY &amp; RELEASE DISCIPLINE</div>
      <h2>${isKo ? '정적 검증 · 개인정보 차단 · Playwright 브라우저 회귀 검증 체계' : 'Static Checks, PII Leak Guard & Playwright Browser Regression'}</h2>
      <div class="grid-3" style="flex:1;">
        <div class="box">
          <h4>01 · ${isKo ? '정적 검증 (validate.yml)' : 'Static Validation'}</h4>
          <ul>
            <li>${isKo ? 'JavaScript 구문 검사 (node --check)' : 'JavaScript syntax check (node --check)'}</li>
            <li>${isKo ? 'data/portfolio.json ↔ index.html / README.md 동기화 확인' : 'SSOT JSON ↔ HTML & README sync check'}</li>
            <li>${isKo ? '중복 HTML ID 및 로컬 자산·PDF 링크 무결성 검증' : 'Duplicate ID & local asset/PDF path checks'}</li>
            <li>${isKo ? '한영(KR/EN) 콘텐츠 누락 여부 전수 검사' : 'Bilingual KR/EN parity validation'}</li>
          </ul>
        </div>
        <div class="box accent-box">
          <h4>02 · ${isKo ? '보안 및 공개 범위 통제' : 'Security & Disclosure Guard'}</h4>
          <ul>
            <li>${isKo ? 'CI 단계 전화번호·개인 이메일·생년월일·주소 패턴 자동 차단' : 'Automated CI blocking for phone, email, DOB, and address patterns'}</li>
            <li>${isKo ? '비공개 프로젝트 및 회사 기밀 키워드 자동 차단' : 'Automated guard against excluded/confidential identifiers'}</li>
            <li>${isKo ? '공개용 PDF(저장소 포함)와 제출용 PDF(로컬 분리) 엄격 구분' : 'Strict separation of Public PDFs vs local Submission PDFs'}</li>
          </ul>
        </div>
        <div class="box">
          <h4>03 · ${isKo ? '브라우저 회귀 (browser.yml)' : 'Playwright E2E Regression'}</h4>
          <ul>
            <li>${isKo ? '초기 렌더링 및 외부 README 실시간 호출 차단 상태 동작' : 'Local rendering with remote raw-GitHub fetch blocked'}</li>
            <li>${isKo ? '한영 전환·유지, Light/Dark 테마 전환·유지' : 'KR/EN & Light/Dark persistence checks'}</li>
            <li>${isKo ? '키보드 화살표 탭 전환, 경력 상세, 공개 문서 링크, 모바일 390px 오버플로우, no-JS 폴백' : 'Keyboard tab nav, career details, PDF links, 390px mobile fit, no-JS fallback'}</li>
          </ul>
        </div>
      </div>
      ${slideFooter(5)}
    </section>

    <!-- Slide 6: Case 02 KAPSULE & Confidential Scope -->
    <section class="slide">
      <div class="slide-kicker mono">06 · CASE 02 · INTERNAL PRODUCT STRATEGY</div>
      <h2>${esc(pick(kapsule.title, lang))}</h2>
      <p style="font-size:10pt;color:#142850;font-weight:600;margin-bottom:14px;">${esc(pick(kapsule.summary, lang))}</p>
      <div class="grid-2" style="flex:1;">
        <div class="box">
          <h4>${isKo ? '사업 Pivot 연계 기획 및 역할' : 'Pivot-Aligned Planning & Role'}</h4>
          <p>${esc(pick(data.cases[5].sections.context, lang))}</p>
          <p style="margin-top:8px;">${esc(pick(data.cases[5].sections.role, lang))}</p>
          <p style="margin-top:8px;"><strong>${isKo ? '전략적 판단:' : 'Strategic Judgment:'}</strong> ${esc(pick(data.cases[5].sections.judgment, lang))}</p>
        </div>
        <div class="box accent-box">
          <h4>${isKo ? '실행 성과 및 비공개 원칙' : 'Execution & Disclosure Boundary'}</h4>
          <p>${esc(pick(data.cases[5].sections.execution, lang))}</p>
          <p style="margin-top:8px;"><strong>${isKo ? '성과:' : 'Outcome:'}</strong> ${esc(pick(data.cases[5].sections.outcome, lang))}</p>
          <p style="margin-top:8px;color:#475569;"><strong>${isKo ? '공개 제한:' : 'Disclosure Limit:'}</strong> ${esc(pick(data.cases[5].sections.limitations, lang))}</p>
        </div>
      </div>
      ${slideFooter(6)}
    </section>

    <!-- Slide 7: Public Evidence Links & Governance -->
    <section class="slide cover">
      <div>
        <div class="mono" style="font-size:8.5pt;letter-spacing:0.14em;color:#9bb8ff;">07 · VERIFIABLE PUBLIC EVIDENCE</div>
        <div class="cover-bar" style="margin-top:16px;"></div>
        <h1 style="font-size:24pt;">${isKo ? '공개 코드, 변경 이력 및 자동 검증 근거' : 'Public Code, Change History & Automated Validation Evidence'}</h1>
        <ul style="margin-top:16px;font-size:10.5pt;">
          <li style="color:#e2ecff;margin-bottom:8px;"><strong>Live Website:</strong> ${esc(data.meta.siteUrl)}</li>
          <li style="color:#e2ecff;margin-bottom:8px;"><strong>Public Repository:</strong> ${esc(data.meta.repoUrl)}</li>
          <li style="color:#e2ecff;margin-bottom:8px;"><strong>Pull Request #1 (V2 Refactor):</strong> ${esc(data.meta.prUrl)}</li>
          <li style="color:#e2ecff;margin-bottom:8px;"><strong>GitHub Actions CI Runs:</strong> ${esc(data.meta.actionsUrl)}</li>
        </ul>
      </div>
      <div style="border-top:1px solid #2c467a;padding-top:14px;">
        <p style="font-size:9pt;color:#cbd5e1;margin-bottom:6px;">${esc(pick(data.disclosure, lang))}</p>
        <div style="font-size:9.5pt;color:#9bb8ff;">${esc(contactLine(lang, edition, sub))}</div>
      </div>
      ${slideFooter(7)}
    </section>
  </body></html>`;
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
