'use strict';

const readPref = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};

const savePref = (k, v) => {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, v);
  } catch {}
};

const validLang = (v) => v === 'ko' || v === 'en';
const queryLang = new URLSearchParams(location.search).get('lang');
let lang = validLang(queryLang)
  ? queryLang
  : validLang(readPref('portfolio-language-v2'))
    ? readPref('portfolio-language-v2')
    : 'ko';

const getSystemTheme = () =>
  window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

let savedThemePref = readPref('portfolio-theme');
let theme =
  savedThemePref === 'light' || savedThemePref === 'dark'
    ? savedThemePref
    : getSystemTheme();

let portfolioData = null;

const t = (ko, en) => (lang === 'ko' ? ko : en);
const pick = (obj) => (obj ? obj[lang] ?? obj.ko ?? obj.en ?? '' : '');

function el(tag, text, className) {
  const n = document.createElement(tag);
  if (text !== undefined && text !== null) n.textContent = text;
  if (className) n.className = className;
  return n;
}

function uiIcon(name) {
  const paths = {
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    check: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    chart: '<path d="M4 4v16h16M8 16v-4M12 16V8M16 16v-7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>',
    coins: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 4 16 4 16 0V6M4 12v6c0 4 16 4 16 0v-6"/>',
    shield: '<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-5"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6z"/>',
    download: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
    moon: '<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>'
  };
  return (
    '<svg class="ui-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (paths[name] || paths.target) +
    '</svg>'
  );
}

function iconSpan(name) {
  const s = el('span', undefined, 'icon-wrap');
  s.innerHTML = uiIcon(name);
  s.setAttribute('aria-hidden', 'true');
  return s;
}

function applySocialIcon(anchor, label) {
  const isLinkedIn = label === 'LinkedIn';
  const path = isLinkedIn
    ? 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z'
    : 'M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.93.43.37.82 1.1.82 2.23v3.27c0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0Z';
  anchor.className = 'social-link';
  anchor.setAttribute('aria-label', label);
  anchor.setAttribute('title', label);
  anchor.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
  return anchor;
}

const NAV_ITEMS = [
  { href: '#career', ko: '주요 경력', en: 'Career' },
  { href: '#selected-work', ko: '대표 사례', en: 'Cases' },
  { href: '#expertise', ko: '전문 역량', en: 'Expertise' },
  { href: '#product-technology', ko: '제품·기술', en: 'Product & Tech' },
  { href: '#education-research', ko: '학력·연구', en: 'Research' },
  { href: '#documents', ko: '커리어 문서', en: 'Documents' },
  { href: '#contact', ko: '연락처', en: 'Contact' }
];

function syncChrome() {
  document.title = t(
    '윤수연 | Executive & Strategy Portfolio',
    'Sue-Yeon Yun | Executive & Strategy Portfolio'
  );
  document.documentElement.lang = lang;
  document.documentElement.dataset.theme = theme;
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaScheme) {
    metaScheme.content =
      savedThemePref === 'light' || savedThemePref === 'dark' ? savedThemePref : 'light dark';
  }

  const brand = document.querySelector('header > a');
  if (brand) {
    const mark = el('img', undefined, 'brand-mark');
    mark.src = './assets/sy-mark.svg';
    mark.alt = '';
    mark.width = 27;
    mark.height = 27;
    brand.replaceChildren(
      mark,
      el('span', t('윤수연 / PORTFOLIO', 'SUE-YEON YUN / PORTFOLIO'))
    );
  }

  const nav = document.querySelector('header nav');
  if (nav) {
    const controls = nav.querySelector('.nav-controls');
    nav.querySelectorAll('a').forEach((a) => a.remove());
    for (const item of NAV_ITEMS) {
      const a = el('a', t(item.ko, item.en));
      a.href = item.href;
      nav.insertBefore(a, controls);
    }
  }

  for (const code of ['en', 'ko']) {
    const btn = document.getElementById(code);
    if (btn) btn.setAttribute('aria-pressed', String(code === lang));
  }

  const themeBtn = document.getElementById('theme');
  if (themeBtn) {
    themeBtn.innerHTML = uiIcon(theme === 'dark' ? 'sun' : 'moon');
    themeBtn.setAttribute(
      'aria-label',
      t(
        theme === 'dark' ? '라이트 테마로 전환' : '다크 테마로 전환',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      )
    );
  }

  const skip = document.querySelector('.skip');
  if (skip) skip.textContent = t('본문으로 이동', 'Skip to content');

  const footerLabel = document.getElementById('footer-label');
  if (footerLabel) {
    footerLabel.textContent = t(
      '윤수연 · Executive & Strategy Portfolio V2',
      'Sue-Yeon Yun · Executive & Strategy Portfolio V2'
    );
  }

  const footerLi = document.getElementById('footer-linkedin');
  const footerGh = document.getElementById('footer-github');
  if (footerLi) applySocialIcon(footerLi, 'LinkedIn');
  if (footerGh) applySocialIcon(footerGh, 'GitHub');
}

function makeChapterHead(num, title, lede) {
  const head = el('div', undefined, 'chapter-head');
  const left = el('div');
  left.append(el('div', `${num} /`, 'number'), el('h2', title));
  head.append(left, el('p', lede, 'chapter-lede'));
  return head;
}

function renderHero(data) {
  const shell = el('div', undefined, 'hero-shell');
  shell.id = 'about';

  const hero = el('div', undefined, 'hero');
  hero.append(
    el('div', pick(data.meta.eyebrow), 'eyebrow'),
    el('h1', pick(data.meta.name)),
    el('p', pick(data.meta.tagline), 'tagline')
  );

  const summary = el('p', undefined, 'hero-summary');
  summary.append(
    el('strong', pick(data.about.statement), 'hero-statement'),
    el('span', pick(data.about.detail), 'hero-detail')
  );
  hero.append(summary);

  const rolesWrap = el('div', undefined, 'target-roles');
  rolesWrap.setAttribute('aria-label', t('주요 포지셔닝 영역', 'Target leadership roles'));
  for (const role of pick(data.meta.targetRoles)) {
    rolesWrap.append(el('span', role, 'role-chip'));
  }
  hero.append(rolesWrap);

  const links = el('div', undefined, 'hero-links');
  const primaryCta = el('a', t('커리어 흐름 보기', 'Explore Career'), 'cta-primary');
  primaryCta.href = '#career';

  const docCta = el('a', t('커리어 문서 (PDF)', 'Career Documents'), 'cta-secondary');
  docCta.href = '#documents';

  const liLink = el('a', 'LinkedIn');
  liLink.href = data.meta.linkedinUrl;
  liLink.target = '_blank';
  liLink.rel = 'noopener noreferrer';
  applySocialIcon(liLink, 'LinkedIn');

  const ghLink = el('a', 'GitHub');
  ghLink.href = data.meta.repoUrl;
  ghLink.target = '_blank';
  ghLink.rel = 'noopener noreferrer';
  applySocialIcon(ghLink, 'GitHub');

  links.append(primaryCta, docCta, liLink, ghLink);
  hero.append(links);

  const fig = el('figure', undefined, 'hero-cover');
  const picture = el('picture');
  const mobileSource = el('source');
  mobileSource.media = '(max-width: 900px)';
  mobileSource.srcset = `./assets/career-atlas-mobile-${lang}.svg`;
  const img = el('img');
  img.src = `./assets/career-atlas-${lang}.svg`;
  img.alt = t(
    '연구와 프로젝트 실행, 기업 전략, 투자·개발, 신사업, 경영 운영을 통합 실행 역량으로 연결한 커리어 아틀라스',
    'Career atlas connecting research and delivery, corporate strategy, investment and development, new ventures, and executive operations into integrated execution'
  );
  img.width = 1200;
  img.height = 840;
  img.setAttribute('fetchpriority', 'high');
  picture.append(mobileSource, img);

  const cap = el('figcaption');
  cap.append(
    el('span', 'CAREER ATLAS / SY'),
    el('span', t('전문 기반에서 경영·기술 실행까지', 'Foundation to Executive & Tech Execution'))
  );
  fig.append(picture, cap);

  shell.append(hero, fig);

  // Trajectory ribbon directly below hero
  const ribbon = el('div', undefined, 'trajectory-ribbon');
  ribbon.setAttribute('aria-label', t('커리어 확장 경로', 'Career progression trajectory'));
  const steps = pick(data.meta.trajectory);
  steps.forEach((step, idx) => {
    const item = el('span', undefined, 'trajectory-step');
    item.append(el('span', `0${idx + 1}`, 'trajectory-num'), el('span', step));
    ribbon.append(item);
    if (idx < steps.length - 1) {
      ribbon.append(el('span', '→', 'trajectory-arrow'));
    }
  });

  const wrap = document.createDocumentFragment();
  wrap.append(shell, ribbon);
  return wrap;
}

function renderCareer(data) {
  const sec = el('section');
  sec.id = 'career';
  sec.append(
    makeChapterHead(
      '01',
      t('주요 경력', 'Career Journey'),
      t(
        '건축·건설·R&D 전문 기반에서 출발해 기업 전략, 투자·개발, 신사업, 경영 운영을 거쳐 기술 기반 사업으로 역할을 확장해 왔습니다. 총 10개 기관의 실제 경력을 6개 확장 단계로 정리합니다.',
        'Expanding from architecture, construction, and R&D into corporate strategy, investment and development, new ventures, executive operations, and technology-enabled business across 10 organizations.'
      )
    )
  );

  const timeline = el('div', undefined, 'career-timeline');

  data.career.forEach((group, idx) => {
    const article = el('article', undefined, 'tile career-card');
    article.id = group.id;
    article.dataset.legacyId = `career-${data.career.length - idx}`;

    const details = el('details', undefined, 'career-entry');
    if (idx === 0) details.open = true;

    const summary = el('summary');
    const periodEl = el('span', pick(group.period), 'career-period');

    const roleCol = el('span', undefined, 'career-role');
    roleCol.append(
      el('span', pick(group.stage), 'career-stage-tag'),
      el('span', pick(group.title), 'career-company'),
      el('span', pick(group.context), 'career-context')
    );

    const linkage = el('span', undefined, 'career-linkage');
    const linkCopy = el('span');
    linkCopy.append(
      el('strong', t('역할 확장', 'Role Progression')),
      el('span', pick(group.linkage))
    );
    linkage.append(iconSpan('briefcase'), linkCopy);

    summary.append(periodEl, roleCol, linkage);
    details.append(summary);

    const body = el('div', undefined, 'career-roles-list');
    for (const r of group.roles) {
      const roleBlock = el('div', undefined, 'career-role-item');
      const roleHead = el('div', undefined, 'career-role-head');
      roleHead.append(
        el('strong', pick(r.company)),
        el('span', pick(r.role), 'career-role-title'),
        el('span', pick(r.period), 'career-role-period')
      );
      const scopeP = el('p', undefined, 'career-decision-scope');
      scopeP.append(
        el('strong', t('의사결정 및 담당 범위: ', 'Decision Scope: ')),
        document.createTextNode(pick(r.decisionScope))
      );

      const ul = el('ul');
      for (const h of pick(r.highlights)) {
        ul.append(el('li', h));
      }
      roleBlock.append(roleHead, scopeP, ul);
      body.append(roleBlock);
    }

    details.append(body);
    article.append(details);
    timeline.append(article);
  });

  sec.append(
    timeline,
    el(
      'p',
      t(
        '최신순으로 배치한 6단계·10개 기관 경력 기록입니다. 짧은 재직기간을 숨기지 않고 실제 역할과 의사결정 범위를 투명하게 정리합니다.',
        'Reverse-chronological record across 6 career stages and 10 organizations, presenting actual tenure, roles, and decision scope transparently.'
      ),
      'career-legend'
    )
  );
  return sec;
}

function renderCaseScope(item) {
  const scope = el('div', undefined, 'case-scope');
  scope.append(el('p', t('기여 및 의사결정 영역', 'SCOPE & CONTRIBUTION MAP'), 'scope-heading'));

  const graph = el('div', undefined, 'scope-graph');
  const core = el('div', undefined, 'scope-core');
  core.append(iconSpan(item.scopeIcon), el('span', pick(item.scopeLabel)));

  const connector = el('div');
  connector.setAttribute('aria-hidden', 'true');
  connector.innerHTML =
    '<svg class="scope-connector" viewBox="0 0 300 18" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" fill="none"><path d="M150 0V9M75 18V9H225V18" stroke="currentColor" stroke-width="1.3" vector-effect="non-scaling-stroke"/></svg>';

  const branches = el('div', undefined, 'scope-branches');
  for (const b of item.scopeBranches) {
    const branch = el('div', undefined, 'scope-branch');
    branch.append(iconSpan(b.icon), el('span', pick(b)));
    branches.append(branch);
  }

  graph.append(core, connector, branches);
  scope.append(graph);
  return scope;
}

function renderSelectedWork(data) {
  const sec = el('section');
  sec.id = 'selected-work';
  sec.append(
    makeChapterHead(
      '02',
      t('대표 사업 사례', 'Selected Business Cases'),
      t(
        '사례를 선택하면 배경·사업 과제·역할·전략적 판단을 즉시 확인할 수 있으며, 실행·결과·근거·범위 및 한계는 상세 보기로 구분해 제공합니다.',
        'Select any case to inspect context, business problem, role, and strategic judgment immediately, with execution, outcomes, evidence, and limitations clearly separated.'
      )
    )
  );

  const stage = el('div', undefined, 'work-stage');
  const tablist = el('div', undefined, 'work-index');
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', t('대표 사업 사례 선택', 'Select a business case'));

  const panelsHost = el('div', undefined, 'work-body');
  const tabs = [];
  const panels = [];

  const selectIndex = (index, shouldFocus = false) => {
    const bounded = ((index % tabs.length) + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const active = i === bounded;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('aria-pressed', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (shouldFocus) tab.focus();
      }
    });
    panels.forEach((panel, i) => {
      const active = i === bounded;
      if (active) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'until-found');
      }
    });
  };

  data.cases.forEach((item, i) => {
    const tab = el('button', undefined, 'case-tab');
    tab.type = 'button';
    tab.id = `tab-${item.id}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(i === 0));
    tab.setAttribute('aria-pressed', String(i === 0));
    tab.tabIndex = i === 0 ? 0 : -1;
    tab.append(el('span', item.code, 'tab-code'), el('span', pick(item.shortTitle), 'tab-label'));

    tab.addEventListener('click', () => selectIndex(i));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectIndex(i + 1, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectIndex(i - 1, true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectIndex(0, true);
      } else if (e.key === 'End') {
        e.preventDefault();
        selectIndex(tabs.length - 1, true);
      }
    });
    tabs.push(tab);
    tablist.append(tab);

    // Panel wrapper: no padding/border directly on hidden=until-found element
    const panel = el('div', undefined, 'case-panel-shell');
    panel.id = item.id;
    panel.dataset.legacyId = item.legacyId;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    if (i !== 0) panel.setAttribute('hidden', 'until-found');

    panel.addEventListener('beforematch', () => selectIndex(i));

    const inner = el('article', undefined, 'tile case-card-inner');
    const copy = el('div', undefined, 'case-copy');
    copy.append(
      el('div', `${item.code} / ${item.category}`, 'case-meta'),
      el('h3', pick(item.title))
    );

    const primaryFields = [
      ['context', t('배경 (Context)', 'Context')],
      ['problem', t('사업 과제 (Problem)', 'Business Problem')],
      ['role', t('역할 및 책임 (Role)', 'Role & Responsibility')],
      ['judgment', t('전략적 판단 (Judgment)', 'Strategic Judgment')]
    ];

    const dlPrimary = el('dl', undefined, 'case-dl');
    for (const [key, label] of primaryFields) {
      dlPrimary.append(el('dt', label), el('dd', pick(item.sections[key])));
    }
    copy.append(dlPrimary);

    const detail = el('details', undefined, 'case-detail');
    detail.append(
      el('summary', t('실행 · 결과 · 근거 · 범위 및 한계 보기', 'Execution · Outcome · Evidence · Limitations'))
    );
    const secondaryFields = [
      ['execution', t('의사결정 및 실행 (Execution)', 'Decision & Execution')],
      ['outcome', t('결과 (Outcome)', 'Outcome')],
      ['evidence', t('근거 (Evidence)', 'Evidence')],
      ['limitations', t('범위 및 한계 (Limitations)', 'Limitations')]
    ];
    for (const [key, label] of secondaryFields) {
      const p = el('p', undefined, 'case-contribution');
      p.append(el('strong', `${label}: `), document.createTextNode(pick(item.sections[key])));
      detail.append(p);
    }
    copy.append(detail);

    inner.append(copy, renderCaseScope(item));
    panel.append(inner);
    panels.push(panel);
    panelsHost.append(panel);
  });

  stage.append(tablist, panelsHost);
  sec.append(stage);
  sec.selectCaseById = (id) => {
    const idx = data.cases.findIndex((c) => c.id === id || c.legacyId === id);
    if (idx >= 0) selectIndex(idx);
  };
  return sec;
}

function renderExpertise(data) {
  const sec = el('section');
  sec.id = 'expertise';
  sec.append(
    makeChapterHead(
      '03',
      t('전문 역량 및 업무 방식', 'Core Expertise & Approach'),
      t(
        '전략·사업개발, 경영·운영, 제품 기획, 기술 의사결정과 근거 검증을 하나의 실행 체계로 연결합니다.',
        'Integrating strategy and business development, executive operations, product planning, and evidence-based technical governance.'
      )
    )
  );

  const overview = el('div', undefined, 'cap-overview');
  for (const p of data.expertise.pillars) {
    const btn = el('button', undefined, 'cap-block');
    btn.type = 'button';
    const copy = el('div');
    copy.append(el('strong', pick(p.title)), el('span', pick(p.desc), 'cap-desc'));
    btn.append(iconSpan(p.icon), copy);
    btn.addEventListener('click', () => revealAnchor(p.targetSkill));
    overview.append(btn);
  }
  sec.append(overview);

  const more = el('details', undefined, 'more-details');
  more.append(el('summary', t('6대 핵심 전문 역량 상세 보기', 'Explore all 6 expertise domains')));
  const list = el('div', undefined, 'capability-list');
  data.expertise.skills.forEach((sk, i) => {
    const item = el('details', undefined, 'capability');
    item.id = sk.id;
    const sum = el('summary');
    sum.append(el('span', `0${i + 1}`, 'cap-num'), el('span', pick(sk.title), 'cap-name'));
    const content = el('div', undefined, 'cap-content');
    content.append(el('p', pick(sk.summary)));
    item.append(sum, content);
    list.append(item);
  });
  more.append(list);
  sec.append(more);

  // Approach strip
  const approachWrap = el('div', undefined, 'approach-block');
  approachWrap.id = 'approach';
  const strip = el('div', undefined, 'method-strip');
  const cards = el('div', undefined, 'cards three-col');
  for (const a of data.expertise.approach) {
    const step = el('div', undefined, 'method-step');
    step.append(iconSpan(a.icon), el('strong', pick(a.step)));
    strip.append(step);

    const card = el('article', undefined, 'tile approach-card');
    card.append(el('h3', pick(a.title)), el('p', pick(a.desc)));
    cards.append(card);
  }
  approachWrap.append(strip, cards);
  sec.append(approachWrap);

  return sec;
}

function renderProductTech(data) {
  const sec = el('section');
  sec.id = 'product-technology';
  sec.append(
    makeChapterHead(
      '04',
      t('제품 및 기술 포트폴리오', 'Product & Technology'),
      pick(data.productTechnology.intro)
    )
  );

  // Architecture diagram
  const fig = el('figure', undefined, 'arch-figure');
  const img = el('img');
  img.src = data.productTechnology.diagram.src;
  img.alt = pick(data.productTechnology.diagram.alt);
  img.width = 1120;
  img.height = 460;
  img.loading = 'lazy';
  fig.append(img, el('figcaption', pick(data.productTechnology.diagram.caption)));
  sec.append(fig);

  const projWrap = el('div', undefined, 'tech-projects');
  for (const proj of data.productTechnology.projects) {
    const card = el('article', undefined, 'tech-card');
    card.id = proj.id;
    card.append(
      el('div', pick(proj.badge), 'case-meta'),
      el('h3', pick(proj.title)),
      el('p', pick(proj.summary), 'tech-summary')
    );

    const specList = el('dl', undefined, 'tech-specs');
    for (const sp of proj.specs) {
      specList.append(el('dt', pick(sp.label)), el('dd', pick(sp.value)));
    }
    card.append(specList);

    if (proj.links && proj.links.length > 0) {
      const linkBar = el('div', undefined, 'evidence-bar');
      for (const l of proj.links) {
        const a = el('a', `${pick(l.label)} ↗`, 'evidence-link');
        a.href = l.url;
        if (l.url.startsWith('http')) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        linkBar.append(a);
      }
      card.append(linkBar);
    }

    projWrap.append(card);
  }
  sec.append(projWrap);
  return sec;
}

function renderResearchFoundation(data) {
  const sec = el('section');
  sec.id = 'education-research';
  sec.append(
    makeChapterHead(
      '05',
      t('학력 · 연구 · 전문 대외활동', 'Research & Professional Foundation'),
      t(
        '건축공학·광고홍보학 복수전공, 한양대 박사 수료(CM/CIC R&D), 전략 MBA를 기반으로 비영리 운영·창업 멘토링·전문 기고 활동을 이어오고 있습니다.',
        'Grounded in dual undergraduate engineering/communications training, Hanyang Ph.D. coursework (CM/CIC R&D), and a Strategy MBA, alongside nonprofit operations, mentoring, and commentary.'
      )
    )
  );

  const grid = el('div', undefined, 'foundation-grid');

  // Education & Certifications column
  const eduCol = el('div', undefined, 'foundation-col');
  eduCol.append(el('h3', t('학력 및 연구 기반', 'Education & Research'), 'sub-heading'));
  for (const e of data.researchFoundation.education) {
    const item = el('article', undefined, 'foundation-item');
    item.id = e.id;
    const head = el('div', undefined, 'foundation-head');
    head.append(el('strong', pick(e.institution)), el('span', e.period, 'career-period'));
    item.append(head, el('p', pick(e.degree), 'foundation-degree'), el('p', pick(e.details)));
    eduCol.append(item);
  }

  const certBox = el('div', undefined, 'cert-box');
  certBox.append(el('strong', t('자격 및 인증', 'Certifications')));
  const certList = el('ul');
  for (const c of pick(data.researchFoundation.certifications)) {
    certList.append(el('li', c));
  }
  certBox.append(certList);
  eduCol.append(certBox);

  // Professional Activities column
  const actCol = el('div', undefined, 'foundation-col');
  actCol.id = 'professional-activities';
  actCol.append(el('h3', t('전문 대외활동', 'Professional Activities'), 'sub-heading'));
  for (const a of data.researchFoundation.activities) {
    const item = el('article', undefined, 'foundation-item');
    item.id = a.id;
    item.append(
      el('strong', pick(a.title)),
      el('p', pick(a.role), 'foundation-degree'),
      el('p', pick(a.desc))
    );
    actCol.append(item);
  }

  grid.append(eduCol, actCol);
  sec.append(grid);
  return sec;
}

function renderDocuments(data) {
  const sec = el('section');
  sec.id = 'documents';
  sec.append(
    makeChapterHead(
      '06',
      t('커리어 문서 (공개용 PDF)', 'Career Documents (Public Editions)'),
      t(
        '웹사이트와 동일한 경력 사실 기준을 공유하는 국문·영문 8종 문서입니다. 공개용 PDF는 개인정보를 제거해 안전하게 제공합니다.',
        'Eight bilingual career documents synchronized with this portfolio fact base. Public PDFs omit personal contact information.'
      )
    )
  );

  const grid = el('div', undefined, 'docs-grid');
  for (const d of data.documents.items) {
    const card = el('article', undefined, 'doc-card');
    card.id = d.id;
    card.append(
      el('div', pick(d.category), 'case-meta'),
      el('h3', pick(d.title)),
      el('p', pick(d.desc))
    );

    const actions = el('div', undefined, 'doc-actions');
    const koLink = el('a', undefined, 'doc-btn');
    koLink.href = d.koPdf;
    koLink.target = '_blank';
    koLink.rel = 'noopener noreferrer';
    koLink.append(iconSpan('download'), el('span', t('국문 PDF', 'Korean PDF')));

    const enLink = el('a', undefined, 'doc-btn');
    enLink.href = d.enPdf;
    enLink.target = '_blank';
    enLink.rel = 'noopener noreferrer';
    enLink.append(iconSpan('download'), el('span', t('영문 PDF', 'English PDF')));

    actions.append(koLink, enLink);
    card.append(actions);
    grid.append(card);
  }

  sec.append(grid, el('p', pick(data.documents.notice), 'doc-notice'));
  return sec;
}

function renderContact(data) {
  const sec = el('section');
  sec.id = 'contact';
  sec.append(
    makeChapterHead(
      '07',
      t('연락처 및 공개 원칙', 'Contact & Disclosure'),
      pick(data.contact.headline)
    )
  );

  const box = el('div', undefined, 'contact-grid');

  const contactCard = el('div', undefined, 'contact-card');
  contactCard.append(
    el('h3', t('공식 채널', 'Professional Channels')),
    el('p', pick(data.contact.note))
  );
  const actions = el('div', undefined, 'contact-links');
  const li = el('a', 'LinkedIn ↗', 'cta-primary');
  li.href = data.meta.linkedinUrl;
  li.target = '_blank';
  li.rel = 'noopener noreferrer';

  const gh = el('a', t('GitHub 저장소 ↗', 'GitHub Repository ↗'), 'cta-secondary');
  gh.href = data.meta.repoUrl;
  gh.target = '_blank';
  gh.rel = 'noopener noreferrer';

  const ci = el('a', t('자동 검증 기록 ↗', 'CI Verification ↗'), 'cta-secondary');
  ci.href = data.meta.actionsUrl;
  ci.target = '_blank';
  ci.rel = 'noopener noreferrer';

  actions.append(li, gh, ci);
  contactCard.append(actions);

  const discCard = el('div', undefined, 'contact-card');
  discCard.id = 'disclosure';
  discCard.append(
    el('h3', t('정보 공개 원칙 (Disclosure)', 'Public Disclosure Policy')),
    el('p', pick(data.disclosure))
  );

  box.append(contactCard, discCard);
  sec.append(box);
  return sec;
}

function revealAnchor(id) {
  if (!id) return;
  const work = document.getElementById('selected-work');
  if (work && work.selectCaseById && (/^work-\d+$/.test(id) || /^case-/.test(id))) {
    work.selectCaseById(id);
  }
  const target =
    document.getElementById(id) || document.querySelector(`[data-legacy-id="${CSS.escape(id)}"]`);
  if (!target) return;

  if (target.tagName === 'DETAILS') target.open = true;
  const innerDetails = target.querySelector('details');
  if (innerDetails && target.classList.contains('career-card')) innerDetails.open = true;

  let parent = target.parentElement;
  while (parent) {
    if (parent.tagName === 'DETAILS') parent.open = true;
    parent = parent.parentElement;
  }
  target.scrollIntoView({ behavior: 'instant' });
}

function render() {
  if (!portfolioData) return;
  syncChrome();
  const main = document.getElementById('top');
  if (!main) return;

  main.replaceChildren(
    renderHero(portfolioData),
    renderCareer(portfolioData),
    renderSelectedWork(portfolioData),
    renderExpertise(portfolioData),
    renderProductTech(portfolioData),
    renderResearchFoundation(portfolioData),
    renderDocuments(portfolioData),
    renderContact(portfolioData)
  );
}

function setupControls() {
  const themeBtn = document.getElementById('theme');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = theme === 'dark' ? 'light' : 'dark';
      theme = next;
      savedThemePref = next;
      savePref('portfolio-theme', next);
      syncChrome();
    });
  }

  for (const code of ['en', 'ko']) {
    const btn = document.getElementById(code);
    if (btn) {
      btn.addEventListener('click', () => {
        lang = code;
        savePref('portfolio-language-v2', code);
        const u = new URL(location.href);
        u.searchParams.set('lang', code);
        history.replaceState(null, '', u);
        render();
      });
    }
  }

  window.addEventListener('storage', (e) => {
    if (e.key === 'portfolio-theme') {
      savedThemePref = e.newValue;
      theme =
        savedThemePref === 'light' || savedThemePref === 'dark'
          ? savedThemePref
          : getSystemTheme();
      syncChrome();
    } else if (e.key === 'portfolio-language-v2' && validLang(e.newValue)) {
      lang = e.newValue;
      render();
    }
  });

  window.addEventListener('hashchange', () => {
    if (location.hash) revealAnchor(location.hash.slice(1));
  });
}

function loadEmbeddedData() {
  const script = document.getElementById('portfolio-data');
  if (!script) throw new Error('Embedded portfolio-data script missing');
  const parsed = JSON.parse(script.textContent);
  if (!parsed || !parsed.meta || !Array.isArray(parsed.career)) {
    throw new Error('Invalid embedded portfolio data');
  }
  return parsed;
}

setupControls();
try {
  portfolioData = loadEmbeddedData();
  render();
  if (location.hash) revealAnchor(location.hash.slice(1));
} catch (err) {
  console.error(err);
  syncChrome();
}
