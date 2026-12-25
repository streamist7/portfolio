'use strict';

export const COLORS = {
  primaryNavy: '#142850',
  deepNavy: '#0C1B36',
  charcoal: '#161B24',
  accentBlue: '#2451D8',
  lightBlue: '#4C76F6',
  softBlue: '#8FB0FF',
  ivory: '#F6F4EE',
  ink: '#132033',
  muted: '#526071',
  divider: '#CBD5E1',
  white: '#FFFFFF'
};

export const FONT_SANS =
  '"Noto Sans CJK KR", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, -apple-system, sans-serif';
export const FONT_MONO = 'ui-monospace, SFMono-Regular, Consolas, monospace';

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const pick = (obj, lang) => (obj ? obj[lang] ?? obj.ko ?? obj.en ?? '' : '');
export const t = (lang, ko, en) => (lang === 'ko' ? ko : en);

export function contactLine(lang, edition, sub) {
  if (edition === 'submission' && sub) {
    return lang === 'ko'
      ? `${sub.locationKo} · ${sub.email} · ${sub.phone} · linkedin.com/in/streamist · streamist7.github.io/portfolio`
      : `${sub.locationEn} · ${sub.email} · ${sub.phone} · linkedin.com/in/streamist · streamist7.github.io/portfolio`;
  }
  return 'Republic of Korea · streamist@naver.com · linkedin.com/in/streamist · streamist7.github.io/portfolio';
}

export const PORTFOLIO_SHARED_CSS = `
  @page { size: 338.67mm 190.5mm; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: ${COLORS.charcoal};
    font-family: ${FONT_SANS};
    word-break: keep-all;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .mono { font-family: ${FONT_MONO}; font-variant-numeric: tabular-nums; }

  /* 16:9 Exact Print Canvas: 338.67mm x 190.5mm (1280px x 720px @ 96dpi) */
  .slide {
    width: 338.67mm;
    height: 190.5mm;
    padding: 11mm 15mm 14.5mm;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    page-break-after: always;
    break-after: page;
  }
  .slide:last-child { page-break-after: auto; break-after: auto; }

  .s-ivory { background: ${COLORS.ivory}; color: ${COLORS.ink}; }
  .s-navy {
    background: linear-gradient(135deg, ${COLORS.deepNavy} 0%, ${COLORS.primaryNavy} 100%);
    color: #f1f5f9;
  }
  .s-dark {
    background-color: ${COLORS.charcoal};
    background-image:
      linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 64px 64px;
    color: #f1f5f9;
  }

  /* Running Header & Footer */
  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: ${FONT_MONO};
    font-size: 9.5pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    margin-bottom: 8pt;
  }
  .s-ivory .topbar { color: ${COLORS.accentBlue}; }
  .s-dark .topbar, .s-navy .topbar { color: ${COLORS.softBlue}; }
  .topbar-rule {
    display: inline-block;
    width: 22pt;
    height: 2pt;
    background: ${COLORS.accentBlue};
    vertical-align: middle;
    margin-right: 8pt;
  }

  .footer {
    position: absolute;
    left: 15mm;
    right: 15mm;
    bottom: 5.5mm;
    padding-top: 5pt;
    border-top: 1px solid rgba(148,163,184,0.3);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 9pt;
  }
  .s-ivory .footer { color: ${COLORS.muted}; border-color: ${COLORS.divider}; }
  .s-dark .footer, .s-navy .footer { color: #94a3b8; border-color: rgba(148,163,184,0.22); }

  /* Unified Portfolio Typography Scale (pt-based!) */
  h1, h2, h3, h4, p { margin: 0; }
  h2.slide-title {
    font-size: 25pt;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.025em;
    margin-bottom: 5pt;
  }
  .s-ivory h2.slide-title { color: ${COLORS.primaryNavy}; }
  .s-dark h2.slide-title, .s-navy h2.slide-title { color: ${COLORS.white}; }

  .slide-sub {
    font-size: 12.5pt;
    line-height: 1.46;
    margin-bottom: 12pt;
    max-width: 280mm;
  }
  .s-ivory .slide-sub { color: #334155; }
  .s-dark .slide-sub, .s-navy .slide-sub { color: #cbd5e1; }

  .kicker {
    font-family: ${FONT_MONO};
    font-size: 9.5pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 5pt;
  }
  .s-ivory .kicker { color: ${COLORS.accentBlue}; }
  .s-dark .kicker, .s-navy .kicker { color: ${COLORS.softBlue}; }

  .body-text { font-size: 12pt; line-height: 1.48; }
  .s-ivory .body-text { color: #1e293b; }
  .s-dark .body-text, .s-navy .body-text { color: #dbe7ff; }

  ul.clean { margin: 5pt 0 0; padding-left: 14pt; }
  ul.clean li { font-size: 11.8pt; line-height: 1.45; margin-bottom: 5pt; }
  .s-ivory ul.clean li { color: #1e293b; }
  .s-dark ul.clean li, .s-navy ul.clean li { color: #dbe7ff; }

  .cobalt { color: ${COLORS.lightBlue}; }
  .s-ivory .cobalt { color: ${COLORS.accentBlue}; }

  /* Editorial Blocks (Restrained borders, high contrast, zero badge clutter) */
  .rule-block {
    border-top: 2px solid ${COLORS.primaryNavy};
    padding-top: 9pt;
  }
  .s-dark .rule-block, .s-navy .rule-block {
    border-top-color: ${COLORS.lightBlue};
  }

  .card-ivory {
    background: ${COLORS.white};
    border: 1px solid ${COLORS.divider};
    border-radius: 3px;
    padding: 12pt 14pt;
  }
  .card-dark {
    background: #1d2536;
    border: 1px solid #2e3d57;
    border-radius: 3px;
    padding: 12pt 14pt;
  }
  .card-navy {
    background: ${COLORS.primaryNavy};
    border: 1px solid #2a457a;
    border-radius: 3px;
    padding: 12pt 14pt;
    color: ${COLORS.white};
  }
  .card-navy .kicker { color: ${COLORS.softBlue} !important; }
  .card-navy p, .card-navy ul.clean li { color: #dbe7ff !important; }
  .card-navy strong { color: ${COLORS.white} !important; }

  .accent-left { border-left: 3.5pt solid ${COLORS.accentBlue}; padding-left: 12pt; }
  .accent-top { border-top: 3pt solid ${COLORS.accentBlue}; }

  /* Cover Geometry */
  .cover-geo-1 {
    position: absolute;
    right: -36px;
    top: -48px;
    width: 290px;
    height: 290px;
    background: ${COLORS.accentBlue};
    transform: rotate(-11deg);
  }
  .cover-geo-2 {
    position: absolute;
    right: 160px;
    top: 145px;
    width: 155px;
    height: 155px;
    border: 2px solid ${COLORS.lightBlue};
    transform: rotate(-11deg);
  }

  /* Grids (Top-down natural flow, never mechanically vertically centered) */
  .g-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18pt; align-items: start; }
  .g-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15pt; align-items: start; }
  .g-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12pt; align-items: stretch; }
  .g-asym-l { display: grid; grid-template-columns: 0.88fr 1.12fr; gap: 20pt; align-items: start; }
  .g-asym-r { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 20pt; align-items: start; }
  .flex-1 { flex: 1; min-height: 0; }

  .svg-wrap { display: flex; align-items: flex-start; justify-content: center; width: 100%; }
  .svg-wrap:has(> div:first-child) { flex-direction: column; align-items: stretch; justify-content: flex-start; }
  .svg-wrap:has(> div:first-child) > div:first-child { flex: 0 0 auto; }
  .svg-wrap:has(> div:first-child) > svg { min-height: 0; flex-shrink: 1; }
  .svg-wrap svg { width: 100%; height: auto; max-height: 100%; display: block; }

  /* Tables */
  table.matrix {
    width: 100%;
    border-collapse: collapse;
    font-size: 11pt;
    background: ${COLORS.white};
    border: 1px solid ${COLORS.divider};
  }
  table.matrix th {
    background: ${COLORS.primaryNavy};
    color: ${COLORS.white};
    font-family: ${FONT_MONO};
    font-size: 9.5pt;
    letter-spacing: 0.06em;
    text-align: left;
    padding: 8pt 10pt;
    border-right: 1px solid #264273;
  }
  table.matrix td {
    padding: 8pt 10pt;
    border-top: 1px solid #dce1e8;
    border-right: 1px solid #e5e9f0;
    vertical-align: top;
    line-height: 1.42;
    color: #1e293b;
  }
  table.matrix tr:nth-child(even) td { background: #f8f9fb; }
  table.matrix td.dim {
    font-weight: 700;
    color: ${COLORS.primaryNavy};
    background: #eef2f8 !important;
    width: 15%;
  }

  table.dark-spec { width: 100%; border-collapse: collapse; font-size: 11.2pt; }
  table.dark-spec tr { border-bottom: 1px solid #2b3952; }
  table.dark-spec tr:last-child { border-bottom: 0; }
  table.dark-spec th {
    text-align: left;
    padding: 7pt 10pt 7pt 0;
    color: ${COLORS.softBlue};
    font-family: ${FONT_MONO};
    font-size: 9.5pt;
    width: 34%;
    vertical-align: top;
  }
  table.dark-spec td {
    padding: 7pt 0;
    color: #e2e8f0;
    line-height: 1.44;
  }

  .outcome-strip {
    margin-top: auto;
    padding-top: 8pt;
    border-top: 2px solid ${COLORS.accentBlue};
    display: flex;
    gap: 16pt;
    align-items: baseline;
  }
  .outcome-strip .label {
    font-family: ${FONT_MONO};
    font-size: 9.5pt;
    font-weight: 700;
    color: ${COLORS.accentBlue};
    flex-shrink: 0;
  }
  .s-dark .outcome-strip .label, .s-navy .outcome-strip .label { color: ${COLORS.softBlue}; }
  .outcome-strip p { font-size: 11.8pt; font-weight: 600; line-height: 1.4; }
`;
