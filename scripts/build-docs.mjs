import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildBusinessPortfolioHtml } from './career-docs/business-portfolio.mjs';
import { buildCvHtml } from './career-docs/cv.mjs';
import { buildProductTechPortfolioHtml } from './career-docs/product-tech-portfolio.mjs';
import { buildResumeHtml } from './career-docs/resume.mjs';

const data = JSON.parse(readFileSync('data/portfolio.json', 'utf8'));
const assets = {
  atlasKoSvg: readFileSync('assets/career-atlas-ko.svg', 'utf8'),
  atlasEnSvg: readFileSync('assets/career-atlas-en.svg', 'utf8')
};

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
  (edition === 'public' ? 'docs/public' : 'review/submission');
const outHtmlDir =
  process.argv.find((a) => a.startsWith('--out-html='))?.slice(11) ||
  `review/html/${edition}`;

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
  { name: `SueYeonYun_Resume_KR_${suffix}`, html: buildResumeHtml(data, 'ko', edition, subContact) },
  { name: `SueYeonYun_Resume_EN_${suffix}`, html: buildResumeHtml(data, 'en', edition, subContact) },
  { name: `SueYeonYun_CV_KR_${suffix}`, html: buildCvHtml(data, 'ko', edition, subContact) },
  { name: `SueYeonYun_CV_EN_${suffix}`, html: buildCvHtml(data, 'en', edition, subContact) },
  { name: `SueYeonYun_Portfolio_KR_${suffix}`, html: buildBusinessPortfolioHtml(data, assets, 'ko', edition, subContact) },
  { name: `SueYeonYun_Portfolio_EN_${suffix}`, html: buildBusinessPortfolioHtml(data, assets, 'en', edition, subContact) },
  { name: `SueYeonYun_ProductTech_Portfolio_KR_${suffix}`, html: buildProductTechPortfolioHtml(data, 'ko', edition, subContact) },
  { name: `SueYeonYun_ProductTech_Portfolio_EN_${suffix}`, html: buildProductTechPortfolioHtml(data, 'en', edition, subContact) }
];

for (const job of jobs) {
  const htmlPath = join(outHtmlDir, `${job.name}.html`);
  const pdfPath = join(outPdfDir, `${job.name}.pdf`);
  writeFileSync(htmlPath, job.html, 'utf8');
  renderPdf(htmlPath, pdfPath);
  console.log(`Generated ${pdfPath}`);
}
