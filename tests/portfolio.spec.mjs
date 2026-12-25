import {test,expect} from '@playwright/test';
test('portfolio renders locally and supports language, theme and cases',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://raw.githubusercontent.com/**',r=>r.abort());
 await page.goto('/portfolio/?lang=ko');
 await expect(page.locator('h1')).toHaveText('윤수연');
 await expect(page.locator('#career')).toBeVisible();
 await expect(page.locator('#selected-work')).toBeVisible();
 await page.locator('#en').click();
 await expect(page.locator('h1')).toHaveText('Sue-Yeon Yun');
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 const theme=await page.locator('html').getAttribute('data-theme');
 await page.locator('#theme').click();
 await expect(page.locator('html')).not.toHaveAttribute('data-theme',theme);
 await page.locator('.case-tab').nth(1).click();
 await expect(page.locator('#work-2')).toBeVisible();
 await expect(page.locator('#work-1')).toBeHidden();
 await expect(page.locator('.case-tab')).toHaveCount(7);
 await page.locator('.case-tab').nth(4).click();
 await expect(page.locator('#work-5')).toBeVisible();
 await expect(page.locator('#work-5 .case-contribution')).toHaveCount(3);
 await expect(page.locator('#career .career-entry')).toHaveCount(6);
 await expect(page.locator('#product-technology')).toBeVisible();
 expect(errors).toEqual([]);
});
test('mobile layout fits viewport',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/portfolio/?lang=en');
 await expect(page.locator('h1')).toHaveText('Sue-Yeon Yun');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});
test('static fallback is readable without JavaScript',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});
 const page=await context.newPage();
 await page.goto('http://127.0.0.1:4173/portfolio/');
 await expect(page.locator('main h1')).toContainText('윤수연');
 expect(await page.locator('main section').count()).toBeGreaterThan(3);
 await context.close();
});
