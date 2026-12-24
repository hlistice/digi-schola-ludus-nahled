'use strict';
const $=s=>document.querySelector(s),key='dsl.bio.61.cd.set.origin.v1',config=DSL_SET_ACTIVITIES[0];
let history=[],game=null;try{const v=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(v))history=v.filter(x=>x&&x.activity===config.id&&['training','exam'].includes(x.mode)&&Number.isInteger(x.score)&&Number.isInteger(x.total)&&x.total>0&&x.score>=0&&x.score<=x.total).slice(-100);}catch{}
const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const photoMap=new Map();for(const p of typeof BIO_PHOTOS!=='undefined'?BIO_PHOTOS:[]){const name=normalize(String(p.id||'').split(':').slice(1).join(':'));if(name)photoMap.set(name,photoMap.has(name)?null:p);}
function host(u,allowed){try{const x=new URL(u);return x.protocol==='https:'&&allowed.includes(x.hostname);}catch{return false;}}
function getPhoto(r){if(!$('#media-consent').checked)return null;const p=photoMap.get(normalize(r.name));return p?.photos?.find(x=>x.author&&x.licenseChecked&&/^(CC0|CC BY(?:-SA)?\s+|Public Domain)/i.test(x.license||'')&&!/\b(NC|ND)\b/i.test(x.license)&&host(x.url,['commons.wikimedia.org','upload.wikimedia.org','thumb.wikimedia.org'])&&host(x.source,['commons.wikimedia.org'])&&host(x.licenseUrl,['creativecommons.org']))||null;}
function showHistory(){const el=$('#history');if(!history.length){el.textContent='Zatím bez výsledku.';return;}const t=history.filter(x=>x.mode==='training').at(-1),e=history.filter(x=>x.mode==='exam').at(-1);el.textContent='Poslední trénink (první pokus): '+(t?t.score+' / '+t.total:'—')+' · Poslední soutěž: '+(e?e.score+' / '+e.total:'—')+' · Dokončené série: '+history.length;}
function persist(){try{localStorage.setItem(key,JSON.stringify(history));}catch{$('#history').textContent='Lokální ukládání nedostupné; použij export.';}}
function start(){if(game?.hasMoves()&&!game.isFinished()&&!confirm('Zahodit aktuální nedokončené rozmístění a spustit novou sadu?'))return;
 const mode=$('#game-mode').value,presentation=$('#card-mode').value,count=Number($('#batch').value);
 game=DSLSetGame($('#set-game'),config,{mode,presentation,count,getPhoto,onFinish:r=>{history.push(r);history=history.slice(-100);showHistory();persist();}});}
$('#start').addEventListener('click',start);
$('#media-consent').addEventListener('change',()=>{if(!$('#media-consent').checked)$('#set-game').querySelectorAll('img,.set-credit').forEach(x=>x.remove());});
$('#export').addEventListener('click',()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({version:1,history},null,2)],{type:'application/json'}));a.href=u;a.download='dsl-bio61-kam-patrim.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
$('#reset-progress').addEventListener('click',()=>{if(confirm('Vymazat pouze výsledky této přiřazovačky?')){history=[];showHistory();persist();}});
showHistory();start();
