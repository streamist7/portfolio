import { test, expect } from '@playwright/test';

test('portfolio renders locally, persists language/theme, and validates all sections', async ({ page }) => {
  const pageErrors = [];
  const consoleErrors = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  // Block any remote GitHub raw fetch to prove 100% local static operation
  await page.route('https://raw.githubusercontent.com/**', (r) => r.abort());

  await page.goto('/portfolio/?lang=ko');
  await expect(page.locator('h1')).toHaveText('윤수연');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko');
  await expect(page.locator('#career')).toBeVisible();
  await expect(page.locator('#selected-work')).toBeVisible();
  await expect(page.locator('#expertise')).toBeVisible();
  await expect(page.locator('#product-technology')).toBeVisible();
  await expect(page.locator('#education-research')).toBeVisible();
  await expect(page.locator('#documents')).toBeVisible();
  await expect(page.locator('#contact')).toBeVisible();

  await expect(page.locator('#documents h2')).toContainText('이력서 및 포트폴리오');
  await expect(page.locator('#contact h2')).toContainText('연락처');
  await expect(page.locator('main')).not.toContainText('짧은 재직기간을 숨기지');
  await expect(page.locator('#disclosure')).toHaveCount(0);

  // Verify 6 career stages & all 10 organizations exist
  await expect(page.locator('#career .career-entry')).toHaveCount(6);
  const careerText = await page.locator('#career').textContent();
  for (const org of [
    '엠피코퍼레이션',
    '모드파티',
    '팬메이트',
    '비유테크놀러지',
    '파주메디컬클러스터',
    '스타로드자산운용',
    'WSP',
    '종합건축사사무소근정',
    '행림종합건축사사무소',
    '한양대학교'
  ]) {
    expect(careerText).toContain(org);
  }

  // Expand a collapsed career entry
  const secondCareer = page.locator('#career .career-entry').nth(1);
  await secondCareer.locator('summary').click();
  await expect(secondCareer).toHaveAttribute('open', '');

  // Language switch to EN and persistence across reload
  await page.locator('#en').click();
  await expect(page.locator('h1')).toHaveText('Sue-Yeon Yun');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(page.locator('h1')).toHaveText('Sue-Yeon Yun');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await expect(page.locator('#documents h2')).toContainText('Resume & Portfolio');
  await expect(page.locator('#contact h2')).toContainText('Contact');
  await expect(page.locator('main')).not.toContainText('Public Disclosure Policy');

  // Theme toggle and persistence across reload
  const initialTheme = await page.locator('html').getAttribute('data-theme');
  await page.locator('#theme').click();
  const toggledTheme = await page.locator('html').getAttribute('data-theme');
  expect(toggledTheme).not.toBe(initialTheme);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', toggledTheme);

  // Case tabs: 7 cases, click & keyboard ArrowRight/End/Home navigation
  const tabs = page.locator('.case-tab');
  await expect(tabs).toHaveCount(6);
  await tabs.nth(1).click();
  await expect(page.locator('#case-sto')).toBeVisible();
  await expect(page.locator('#case-bibc')).toBeHidden();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');

  // Keyboard navigation across tabs
  await tabs.nth(1).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#case-wsp')).toBeVisible();
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('End');
  await expect(page.locator('#case-kapsule')).toBeVisible();
  const detailSummary = page.locator('#case-kapsule .case-detail summary');
  await detailSummary.click();
  await expect(page.locator('#case-kapsule .case-contribution')).toHaveCount(3);

  // Product & Technology evidence links
  const evidenceLinks = page.locator('#product-technology .evidence-link');
  await expect(evidenceLinks).toHaveCount(0);
  await expect(page.locator('#tech-sto')).toBeVisible();
  await expect(page.locator('#contact a[href="mailto:streamist@naver.com"]')).toBeVisible();

  // Public career documents: verify all 8 PDF links resolve HTTP 200
  const docLinks = page.locator('#documents a.doc-btn');
  await expect(docLinks).toHaveCount(8);
  const hrefs = await docLinks.evaluateAll((els) => els.map((a) => a.getAttribute('href')));
  for (const href of hrefs) {
    const res = await page.request.get(`/portfolio/${href.replace(/^\.\//, '')}`);
    expect(res.status(), `PDF link failed: ${href}`).toBe(200);
  }

  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test('anchor navigation supports both semantic and legacy hash IDs', async ({ page }) => {
  await page.goto('/portfolio/?lang=ko#work-4');
  await expect(page.locator('#case-paju')).toBeVisible();

  await page.goto('/portfolio/?lang=en#case-kapsule');
  await expect(page.locator('#case-kapsule')).toBeVisible();
});

test('mobile and tablet layouts fit viewport without horizontal overflow', async ({ page }) => {
  for (const vp of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 }
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/portfolio/?lang=en');
    await expect(page.locator('h1')).toHaveText('Sue-Yeon Yun');
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, `Overflow at ${vp.width}px`).toBeLessThanOrEqual(vp.width + 1);
  }
});

test('static fallback is readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/portfolio/');
  await expect(page.locator('main h1')).toContainText('윤수연');
  expect(await page.locator('main section').count()).toBeGreaterThanOrEqual(7);
  await expect(page.locator('#documents')).toContainText('국문 PDF');
  await context.close();
});
