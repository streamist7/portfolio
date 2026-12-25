import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const DATA_PATH = 'data/portfolio.json';
const HTML_PATH = 'index.html';
const README_PATH = 'README.md';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const FORBIDDEN_PATTERNS = [
  { name: 'Phone number', re: /010[\s-]?\d{3,4}[\s-]?\d{4}|2557[\s-]?2975/i },
  { name: 'Personal email', re: /streamist@naver\.com/i },
  { name: 'Date of birth', re: /1985[.\-/]06[.\-/]06/ },
  { name: 'Home address', re: /성남시\s*수정구/ },
  { name: 'Excluded project (Flareseed)', re: /flareseed/i }
];

function assertBilingual(obj, path, errors) {
  if (!obj || typeof obj !== 'object') {
    errors.push(`Missing bilingual object at ${path}`);
    return;
  }
  for (const lang of ['ko', 'en']) {
    const val = obj[lang];
    if (Array.isArray(val)) {
      if (val.length === 0) errors.push(`Empty array at ${path}.${lang}`);
    } else if (typeof val !== 'string' || !val.trim()) {
      errors.push(`Missing or empty string at ${path}.${lang}`);
    }
  }
}

function validateData(data) {
  const errors = [];
  const ids = new Set();
  const trackId = (id, label) => {
    if (!id || typeof id !== 'string') {
      errors.push(`Missing ID for ${label}`);
      return;
    }
    if (ids.has(id)) errors.push(`Duplicate ID: ${id}`);
    ids.add(id);
  };

  assertBilingual(data.meta?.name, 'meta.name', errors);
  assertBilingual(data.meta?.tagline, 'meta.tagline', errors);
  assertBilingual(data.meta?.targetRoles, 'meta.targetRoles', errors);
  assertBilingual(data.meta?.trajectory, 'meta.trajectory', errors);
  assertBilingual(data.about?.statement, 'about.statement', errors);
  assertBilingual(data.about?.detail, 'about.detail', errors);
  assertBilingual(data.about?.extended, 'about.extended', errors);
  assertBilingual(data.disclosure, 'disclosure', errors);

  for (const [i, group] of (data.career || []).entries()) {
    trackId(group.id, `career[${i}]`);
    assertBilingual(group.stage, `career[${i}].stage`, errors);
    assertBilingual(group.period, `career[${i}].period`, errors);
    assertBilingual(group.title, `career[${i}].title`, errors);
    assertBilingual(group.context, `career[${i}].context`, errors);
    for (const [j, role] of (group.roles || []).entries()) {
      assertBilingual(role.company, `career[${i}].roles[${j}].company`, errors);
      assertBilingual(role.role, `career[${i}].roles[${j}].role`, errors);
      assertBilingual(role.period, `career[${i}].roles[${j}].period`, errors);
      assertBilingual(role.decisionScope, `career[${i}].roles[${j}].decisionScope`, errors);
      assertBilingual(role.highlights, `career[${i}].roles[${j}].highlights`, errors);
    }
  }

  const requiredCaseKeys = [
    'context',
    'problem',
    'role',
    'judgment',
    'execution',
    'outcome',
    'evidence',
    'limitations'
  ];
  for (const [i, item] of (data.cases || []).entries()) {
    trackId(item.id, `cases[${i}]`);
    assertBilingual(item.shortTitle, `cases[${i}].shortTitle`, errors);
    assertBilingual(item.title, `cases[${i}].title`, errors);
    for (const k of requiredCaseKeys) {
      assertBilingual(item.sections?.[k], `cases[${i}].sections.${k}`, errors);
    }
  }

  for (const [i, sk] of (data.expertise?.skills || []).entries()) {
    trackId(sk.id, `expertise.skills[${i}]`);
    assertBilingual(sk.title, `expertise.skills[${i}].title`, errors);
    assertBilingual(sk.summary, `expertise.skills[${i}].summary`, errors);
  }

  for (const [i, proj] of (data.productTechnology?.projects || []).entries()) {
    trackId(proj.id, `productTechnology.projects[${i}]`);
    assertBilingual(proj.title, `productTechnology.projects[${i}].title`, errors);
    assertBilingual(proj.summary, `productTechnology.projects[${i}].summary`, errors);
  }

  for (const [i, doc] of (data.documents?.items || []).entries()) {
    trackId(doc.id, `documents.items[${i}]`);
    assertBilingual(doc.title, `documents.items[${i}].title`, errors);
    assertBilingual(doc.desc, `documents.items[${i}].desc`, errors);
  }

  return errors;
}

function buildReadme(data) {
  const lines = [];
  lines.push(`# ${data.meta.name.ko} | ${data.meta.name.en}`);
  lines.push('');
  lines.push(`**${data.meta.tagline.en}**`);
  lines.push('');
  lines.push(`> Live Portfolio: ${data.meta.siteUrl}`);
  lines.push(`> Source of Truth: \`data/portfolio.json\` (synchronized to \`index.html\` and \`README.md\` via \`node scripts/sync-content.mjs\`)`);
  lines.push('');

  lines.push('## About | 소개');
  lines.push('');
  lines.push(`${data.about.statement.ko} ${data.about.detail.ko}`);
  lines.push('');
  lines.push(`${data.about.statement.en} ${data.about.detail.en}`);
  lines.push('');
  lines.push(data.about.extended.ko);
  lines.push('');
  lines.push(data.about.extended.en);
  lines.push('');
  lines.push(`**Career Trajectory:** ${data.meta.trajectory.en.join(' → ')}`);
  lines.push('');

  lines.push('## Career Journey | 주요 경력');
  lines.push('');
  for (const group of data.career) {
    lines.push(`### ${group.title.en} | ${group.title.ko} (${group.period.en})`);
    for (const r of group.roles) {
      lines.push(`- **${r.company.ko} (${r.company.en})** — ${r.role.ko} / ${r.role.en} (${r.period.ko})`);
      lines.push(`  - [ko] ${r.decisionScope.ko}`);
      lines.push(`  - [en] ${r.decisionScope.en}`);
    }
    lines.push('');
  }

  lines.push('## Selected Business Cases | 대표 사업 사례');
  lines.push('');
  for (const c of data.cases) {
    lines.push(`### ${c.code}. ${c.title.en} | ${c.title.ko}`);
    lines.push(`- [ko] **역할:** ${c.sections.role.ko}`);
    lines.push(`- [en] **Role:** ${c.sections.role.en}`);
    lines.push(`- [ko] **판단:** ${c.sections.judgment.ko}`);
    lines.push(`- [en] **Judgment:** ${c.sections.judgment.en}`);
    lines.push(`- [ko] **결과:** ${c.sections.outcome.ko}`);
    lines.push(`- [en] **Outcome:** ${c.sections.outcome.en}`);
    lines.push(`- [ko] **범위 및 한계:** ${c.sections.limitations.ko}`);
    lines.push(`- [en] **Limitations:** ${c.sections.limitations.en}`);
    lines.push('');
  }

  lines.push('## Core Expertise | 전문 역량');
  lines.push('');
  for (const sk of data.expertise.skills) {
    lines.push(`### ${sk.title.en} | ${sk.title.ko}`);
    lines.push(`- ${sk.summary.ko}`);
    lines.push(`- ${sk.summary.en}`);
    lines.push('');
  }

  lines.push('## Product & Technology | 제품 및 기술');
  lines.push('');
  lines.push(data.productTechnology.intro.ko);
  lines.push('');
  lines.push(data.productTechnology.intro.en);
  lines.push('');
  for (const p of data.productTechnology.projects) {
    lines.push(`### ${p.title.en}`);
    lines.push(`- ${p.summary.ko}`);
    lines.push(`- ${p.summary.en}`);
    lines.push('');
  }

  lines.push('## Research & Professional Foundation | 학력 · 연구 · 대외활동');
  lines.push('');
  for (const e of data.researchFoundation.education) {
    lines.push(`- **${e.institution.ko} (${e.institution.en})** (${e.period}): ${e.degree.ko} / ${e.degree.en}`);
  }
  for (const a of data.researchFoundation.activities) {
    lines.push(`- **${a.title.ko} (${a.title.en})** — ${a.role.ko}: ${a.desc.ko}`);
  }
  lines.push('');

  lines.push('## Public Career Documents | 공개용 커리어 문서');
  lines.push('');
  lines.push(data.documents.notice.ko);
  lines.push('');
  for (const d of data.documents.items) {
    lines.push(`- **${d.title.en}**: [KR PDF](${d.koPdf}) · [EN PDF](${d.enPdf})`);
  }
  lines.push('');

  lines.push('## Disclosure | 공개 원칙');
  lines.push('');
  lines.push(data.disclosure.ko);
  lines.push('');
  lines.push(data.disclosure.en);
  lines.push('');

  return lines.join('\n');
}

function buildFallbackMain(data) {
  const careerHtml = data.career
    .map(
      (g) =>
        `<article id="${esc(g.id)}"><h3>${esc(g.title.ko)} (${esc(g.period.ko)})</h3><p>${esc(g.context.ko)}</p><ul>${g.roles
          .map(
            (r) =>
              `<li><strong>${esc(r.company.ko)}</strong> — ${esc(r.role.ko)} (${esc(r.period.ko)}): ${esc(r.decisionScope.ko)}</li>`
          )
          .join('')}</ul></article>`
    )
    .join('');

  const casesHtml = data.cases
    .map(
      (c) =>
        `<article id="${esc(c.id)}"><h3>${esc(c.title.ko)}</h3><p>${esc(c.sections.context.ko)}</p><p><strong>역할:</strong> ${esc(c.sections.role.ko)}</p><p><strong>판단:</strong> ${esc(c.sections.judgment.ko)}</p><p><strong>결과:</strong> ${esc(c.sections.outcome.ko)}</p><p><strong>범위 및 한계:</strong> ${esc(c.sections.limitations.ko)}</p></article>`
    )
    .join('');

  const skillsHtml = data.expertise.skills
    .map((s) => `<article id="${esc(s.id)}"><h3>${esc(s.title.ko)}</h3><p>${esc(s.summary.ko)}</p></article>`)
    .join('');

  const techHtml = data.productTechnology.projects
    .map((p) => `<article id="${esc(p.id)}"><h3>${esc(p.title.ko)}</h3><p>${esc(p.summary.ko)}</p></article>`)
    .join('');

  const eduHtml = data.researchFoundation.education
    .map((e) => `<li><strong>${esc(e.institution.ko)}</strong> (${esc(e.period)}) — ${esc(e.degree.ko)}</li>`)
    .join('');

  const docsHtml = data.documents.items
    .map(
      (d) =>
        `<li><strong>${esc(d.title.ko)}</strong>: <a href="${esc(d.koPdf)}">국문 PDF</a> · <a href="${esc(d.enPdf)}">영문 PDF</a></li>`
    )
    .join('');

  return [
    '<main id="top">',
    `<section id="about"><h1>${esc(data.meta.name.ko)} | ${esc(data.meta.name.en)}</h1>`,
    `<p><strong>${esc(data.about.statement.ko)}</strong> ${esc(data.about.detail.ko)}</p>`,
    `<p>${esc(data.about.extended.ko)}</p></section>`,
    `<section id="career"><h2>주요 경력</h2>${careerHtml}</section>`,
    `<section id="selected-work"><h2>대표 사업 사례</h2>${casesHtml}</section>`,
    `<section id="expertise"><h2>전문 역량</h2>${skillsHtml}</section>`,
    `<section id="product-technology"><h2>제품 및 기술</h2><p>${esc(data.productTechnology.intro.ko)}</p>${techHtml}</section>`,
    `<section id="education-research"><h2>학력 · 연구 · 대외활동</h2><ul>${eduHtml}</ul></section>`,
    `<section id="documents"><h2>커리어 문서</h2><p>${esc(data.documents.notice.ko)}</p><ul>${docsHtml}</ul></section>`,
    `<section id="contact"><h2>연락처 및 공개 원칙</h2><p>${esc(data.contact.note.ko)}</p><p>${esc(data.disclosure.ko)}</p><p><a href="${esc(data.meta.linkedinUrl)}">LinkedIn</a> · <a href="${esc(data.meta.repoUrl)}">GitHub</a> · <a href="./README.md">README</a></p></section>`,
    '</main>'
  ].join('');
}

function checkStaticIntegrity(html, data, checkDocs) {
  const errors = [];

  // 1. Duplicate IDs in static HTML
  const idMatches = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const seenIds = new Set();
  for (const id of idMatches) {
    if (seenIds.has(id)) errors.push(`Duplicate HTML id attribute: "${id}"`);
    seenIds.add(id);
  }

  // 2. Local asset & document links exist
  const localRefs = [
    ...[...html.matchAll(/(?:href|src)="(\.\/[^"#?]+)"/g)].map((m) => m[1]),
    data.productTechnology.diagram.src,
    './assets/career-atlas-ko.svg',
    './assets/career-atlas-en.svg',
    './assets/career-atlas-mobile-ko.svg',
    './assets/career-atlas-mobile-en.svg',
    './assets/sy-mark.svg'
  ];

  for (const ref of new Set(localRefs)) {
    if (!checkDocs && ref.startsWith('./docs/public/')) continue;
    const diskPath = resolve(ref);
    if (!existsSync(diskPath)) {
      errors.push(`Missing local asset/file referenced: ${ref}`);
    }
  }

  // 3. PII & Confidential leak check on public files
  const publicFiles = [
    DATA_PATH,
    HTML_PATH,
    README_PATH,
    'assets/portfolio.js',
    'assets/portfolio.css',
    'docs/portfolio-v2.md'
  ];
  for (const f of publicFiles) {
    if (!existsSync(f)) continue;
    const text = readFileSync(f, 'utf8');
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.re.test(text)) {
        errors.push(`Forbidden PII/confidential pattern (${pat.name}) detected in ${f}`);
      }
    }
  }

  return errors;
}

const rawData = readFileSync(DATA_PATH, 'utf8');
const data = JSON.parse(rawData);

const dataErrors = validateData(data);
if (dataErrors.length > 0) {
  console.error('Data validation failed:\n- ' + dataErrors.join('\n- '));
  process.exit(1);
}

const html = readFileSync(HTML_PATH, 'utf8');
const fallback = buildFallbackMain(data);
const payload = `<script type="application/json" id="portfolio-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const mainRe = /<main id="top">[\s\S]*?<\/main>/;
const dataRe = /<script type="application\/json" id="portfolio-(?:data|source)">[\s\S]*?<\/script>/;

if (!mainRe.test(html) || !dataRe.test(html)) {
  throw new Error('Missing generation markers (<main id="top"> or <script id="portfolio-data">) in index.html');
}

const nextHtml = html.replace(mainRe, () => fallback).replace(dataRe, () => payload);
const nextReadme = buildReadme(data);

const isCheck = process.argv.includes('--check');
const skipDocsCheck = process.argv.includes('--skip-docs');

if (isCheck) {
  const currentReadme = readFileSync(README_PATH, 'utf8');
  if (nextHtml !== html) {
    throw new Error('index.html is stale; run node scripts/sync-content.mjs');
  }
  if (nextReadme !== currentReadme) {
    throw new Error('README.md is stale; run node scripts/sync-content.mjs');
  }
  const integrityErrors = checkStaticIntegrity(html, data, !skipDocsCheck);
  if (integrityErrors.length > 0) {
    console.error('Static integrity check failed:\n- ' + integrityErrors.join('\n- '));
    process.exit(1);
  }
  console.log('Content synchronized and all static integrity, bilingual, asset, and PII checks passed.');
} else {
  writeFileSync(HTML_PATH, nextHtml);
  writeFileSync(README_PATH, nextReadme);
  console.log('Synchronized index.html and README.md from data/portfolio.json.');
}
