import {readFileSync,writeFileSync} from 'node:fs';
const md=readFileSync('README.md','utf8');
const html=readFileSync('index.html','utf8');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let sections='',open=false;
for(const raw of md.split(/\r?\n/)){
 let s=raw.trim();if(!s||s.startsWith('# '))continue;
 if(s.startsWith('## ')){if(open)sections+='</section>';let h=s.slice(3).split(' | ');sections+='<section><h2>'+esc(h[1]||h[0])+'</h2>';open=true;continue}
 if(s.startsWith('### ')){let h=s.slice(4).split(' | ');sections+='<h3>'+esc(h[1]||h[0])+'</h3>';continue}
 if(!open)continue;let m=s.match(/^(?:- )?\[(ko|en|both)\]\s*/);if(m?m[1]==='en':!/[가-힣]/.test(s))continue;
 sections+='<p>'+esc(s.replace(/^(?:- )?\[(ko|both)\]\s*/,'').replace(/^- /,'').replace(/\*\*/g,''))+'</p>';
}
if(open)sections+='</section>';
const fallback='<main id="top"><h1>윤수연 | Sue-Yeon Yun</h1>'+sections+'<p><a href="./README.md">한국어 · English — full source</a></p></main>';
const payload='<script type="application/json" id="portfolio-source">'+JSON.stringify(md).replace(/</g,'\\u003c')+'</script>';
const main=/<main id="top">[\s\S]*?<\/main>/,source=/<script type="application\/json" id="portfolio-source">[\s\S]*?<\/script>/;
if(!main.test(html)||!source.test(html))throw Error('Missing generation markers');
const next=html.replace(main,()=>fallback).replace(source,()=>payload);
if(process.argv.includes('--check')){if(next!==html)throw Error('Generated HTML is stale; run node scripts/sync-content.mjs');console.log('Content synchronized')}else writeFileSync('index.html',next);
