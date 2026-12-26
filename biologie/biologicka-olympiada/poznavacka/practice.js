'use strict';
const $=s=>document.querySelector(s), E=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
const btn=(text,action,cls)=>{const b=E('button',text,cls);b.type='button';b.onclick=action;return b;};
const anchor=(url,label)=>{const a=E('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');
const media=new Map(BIO_PHOTOS.map(x=>[x.id,x]));
const catalog=BIO_GROUPS.flatMap(g=>g.items.map(x=>({...x,id:g.id+':'+x.name,group:g.id,label:g.label,...media.get(g.id+':'+x.name)})));
const answerMatcher=DSLAnswerMatcher.create(catalog.map(r=>({...r,aliases:[...(r.aliases||[]),r.name.replace(/\s*\((?:i |včetně |parohy)[^)]*\)/g,'')]})));
const ids=new Set(catalog.map(x=>x.id)), key='dsl.bio.61.cd.practice.v1';
let state={}, mode='atlas', deck=[], position=0, results=[], skipped=0, token=0, session=false;
try{state=JSON.parse(localStorage.getItem(key)||'{}');if(!state||typeof state!=='object'||Array.isArray(state))state={};}catch{$('#status').textContent='Lokální uložení není dostupné.';}
function persist(){try{localStorage.setItem(key,JSON.stringify(state));}catch{$('#status').textContent='Stav je jen v paměti. Zálohuj ho exportem.';}stats();}
function update(id,patch){state[id]={...state[id],...patch};persist();}
function saved(r){return state[r.id]?.saved===true;}
const stageLabel={adult:'dospělec',larva:'larva / housenka',pupa:'kukla',antler:'paroží',general:'přírodnina'};
function requiredStages(r){
  if(r.name.includes('(parohy)'))return ['antler'];
  if(r.name.includes('larva a kukla'))return ['adult','larva','pupa'];
  if(/larva|larev|housenka/.test(r.name))return ['adult','larva'];
  return ['general'];
}
function photoGroups(r){
  const photos=Array.isArray(r.photos)?r.photos:[];
  return requiredStages(r).map(stage=>({stage,photos:stage==='general'?photos:photos.filter(p=>p.stage===stage)}));
}
function ready(r){return photoGroups(r).some(x=>x.photos.length>0);}
function completeCoverage(r){return photoGroups(r).every(x=>x.photos.length>0);}
function stageMastered(r){return requiredStages(r).every(s=>s==='general'?state[r.id]?.last===true:state[r.id]?.stages?.[s]?.last===true)&&completeCoverage(r);}
function stageWeak(r){return requiredStages(r).some(s=>s==='general'?state[r.id]?.last===false:state[r.id]?.stages?.[s]?.last===false);}
function stageNew(r){return requiredStages(r).some(s=>s==='general'?!Number.isInteger(state[r.id]?.attempts):!Number.isInteger(state[r.id]?.stages?.[s]?.attempts));}
function statusText(r){const groups=photoGroups(r);const available=groups.filter(x=>x.photos.length);return groups[0].stage==='general'?(available.length?'foto k dispozici':'foto připravujeme'):'fotografie: '+available.length+' / '+groups.length+' stadií';}
function buildDeck(a){return shuffle(a.flatMap(r=>photoGroups(r).filter(g=>g.photos.length).map(g=>({r,stage:g.stage,photos:g.photos}))));}
function stageUpdate(r,s,ok){
  const old=state[r.id]||{}, stats=old.stages?.[s]||{};
  const stages={...old.stages,[s]:{attempts:(stats.attempts||0)+1,correct:(stats.correct||0)+(ok?1:0),last:ok}};
  update(r.id,{attempts:(old.attempts||0)+1,correct:(old.correct||0)+(ok?1:0),last:ok,stages});
}
function pool(){return catalog.filter(r=>{const round=$('#round').value,p=$('#progress-filter').value;return (round==='all'||(round==='school'?r.school:!r.school))&&($('#group').value==='all'||r.group===$('#group').value)&&(p==='all'||(p==='weak'?saved(r)||stageWeak(r):stageNew(r)))&&(mode!=='saved'||saved(r))&&(mode==='quiz'||normalize(r.name).includes(normalize($('#search').value)));});}
function stats(){const a=pool();$('#total').textContent=a.length;$('#coverage').textContent=a.filter(ready).length+' / '+a.length;$('#known').textContent=a.filter(stageMastered).length;}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function saveButton(r){const b=btn(saved(r)?'Odebrat kartičku':'Uložit kartičku',()=>{update(r.id,{saved:!saved(r)});b.textContent=saved(r)?'Odebrat kartičku':'Uložit kartičku';});return b;}
function credit(photo,full){const c=E('figcaption',null,'photo-credit');c.append('Fotografie: '+photo.author+' · ',anchor(photo.licenseUrl,photo.license),' · bez úprav');if(full)c.append(' · ',anchor(photo.source,photo.file.replaceAll('_',' ')));return c;}
// The iNaturalist Open Data host provides full-frame pre-sized files; retain the
// unmodified source and attribution. Do not construct variants for other hosts.
function displayPhotoUrl(url,smallScreen){
 return url.replace(/^(https:\/\/inaturalist-open-data\.s3\.amazonaws\.com\/photos\/\d+\/)original(\.(?:jpg|jpeg|png))$/i,'$1'+(smallScreen?'medium':'large')+'$2');
}
function imageView(r,onload,onerror,full,selectedPhoto){
 const fig=E('figure'),box=E('div',null,'photoarea'),p=selectedPhoto||r.photos[Math.floor(Math.random()*r.photos.length)],c=credit(p,full);
 fig.append(box,c);
 const original=p.originalUrl||p.url;
 const initial=displayPhotoUrl(p.url,typeof matchMedia==='function'&&matchMedia('(max-width: 600px)').matches);
 let img=E('img'),loaded=false,failed=false,zoomed=false,highResRequested=false;
 const alt=full?r.name:'Přírodnina k určení';
 const setup=i=>{i.alt=alt;i.referrerPolicy='no-referrer';i.onclick=()=>zoom.click();};
 const zoom=btn('Zvětšit fotografii',()=>{
  if(!loaded||failed||!$('#consent').checked)return;
  zoomed=!zoomed;img.classList.toggle('zoom',zoomed);
  zoom.textContent=zoomed?'Zmenšit fotografii':'Zvětšit fotografii';
  zoom.setAttribute('aria-pressed',String(zoomed));
  // Only for the documented iNaturalist variants. If loading detail fails, keep
  // the successfully loaded photo visible (with no penalty to the learner).
  if(zoomed&&initial!==p.url&&!highResRequested&&img.src!==original){
   highResRequested=true;
   const detail=E('img');setup(detail);
   detail.onload=()=>{if(!$('#consent').checked||box.isConnected===false)return;detail.classList.toggle('zoom',zoomed);box.replaceChildren(detail);img=detail;};
   detail.onerror=()=>{};
   detail.src=original;
  }
 });
 setup(img);zoom.setAttribute('aria-pressed','false');
 img.onload=()=>{if(!loaded){loaded=true;onload?.();}};
 img.onerror=()=>{
  if(initial!==p.url&&img.src!==p.url&&$('#consent').checked&&box.isConnected!==false){img.src=p.url;return;}
  failed=true;box.replaceChildren(E('p','Fotografie není dostupná.'));onerror?.();
 };
 if($('#consent').checked){box.append(img);fig.append(zoom);img.src=initial;}
 else{box.append(E('p','Nejdříve povol načtení externích fotografií.'));onerror?.();}
 return {fig,credit:c,photo:p};
}
function sourceLink(r){const clean=r.name.replace(/\s*\([^)]*\)/g,'');return anchor(r.group==='neziva'?'https://cs.wikipedia.org/w/index.php?search='+encodeURIComponent(clean):'https://www.biolib.cz/cz/formsearch/?action=execute&searcharea=1&string='+encodeURIComponent(clean),'Další informace (externí vyhledávání)');}
let atlasStyle='grid';
function learningOptions(){return {name:r=>r.name,latin:r=>r.latin,subtitle:r=>r.label+' · '+(r.school?'Školní i okresní':'Okresní rozšíření'),photos:r=>r.photos||[],allowed:()=>$('#consent').checked,photoLabel:p=>stageLabel[p.stage]||'',hint:r=>r.hint,status:r=>statusText(r)+' · '+(r.photos?.length||0)+' snímků',saved, toggleSaved:r=>update(r.id,{saved:!saved(r)}),know:r=>update(r.id,{selfKnow:true,saved:false}),known:r=>state[r.id]?.selfKnow===true,detail,back:()=>{mode='atlas';render();},openStrip:(a,i)=>openStrip(a,i),style:atlasStyle,onStyle:s=>atlasStyle=s};}
function openStrip(a=pool(),i=0){mode='strip';session=false;token++;document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));stats();DSLLearningCards.strip($('#stage'),a,learningOptions(),i);}
function atlas(){const stage=$('#stage');stage.replaceChildren(E('h2',mode==='saved'?'Moje uložené přírodniny':'Vizuální atlas'));const a=pool();if(mode==='saved'){const b=btn('Procvičit uložené fotografie',()=>start(a));b.disabled=!a.some(ready)||!$('#consent').checked;stage.append(b);}const root=E('div');stage.append(root);DSLLearningCards.atlas(root,a,learningOptions());}

function detail(r){const stage=$('#stage');stage.replaceChildren(btn('← Zpět na seznam',render),E('h2',r.name),E('p',r.latin||r.label));const panel=E('div',null,'panel');if(r.photos?.length){const photos=r.photos, gallery=E('div'), label=E('p',null,'note'), controls=E('div',null,'controls');let i=0;
const show=()=>{const p=photos[i];gallery.replaceChildren(imageView(r,null,null,true,p).fig);label.textContent='Fotografie '+(i+1)+' z '+photos.length+(p.stage&&requiredStages(r)[0]!=='general'?' · '+(stageLabel[p.stage]||p.stage):'');};
label.setAttribute('aria-live','polite');
if(photos.length>1)controls.append(btn('Předchozí fotografie',()=>{i=(i+photos.length-1)%photos.length;show();}),btn('Další fotografie',()=>{i=(i+1)%photos.length;show();}));
show();panel.append(gallery,label,controls,E('p',r.hint));
if(!completeCoverage(r))panel.append(E('p','Chybí fotografie: '+photoGroups(r).filter(x=>!x.photos.length).map(x=>stageLabel[x.stage]).join(', ')+'.','note'));}else {panel.append(E('p','Fotografii zatím připravujeme. Tato přírodnina není v bodované poznávačce.'));}if(r.scope)panel.append(E('p',r.scope,'note'));panel.append(sourceLink(r));const c=E('div',null,'controls');c.append(saveButton(r));panel.append(c);stage.append(panel);stage.scrollIntoView({block:'start'});}
function start(a=pool()){deck=buildDeck(a);position=0;results=[];skipped=0;session=true;question();}
function quizHome(){const a=pool(),stage=$('#stage');stage.replaceChildren(E('h2','Poznávej bez nabídky odpovědí'),E('p','Napiš český název podle fotografie. Diakritika, velikost písmen a nadbytečné mezery nerozhodují. Jeden drobný jednoznačný překlep v delším slově uznáme. Úplný název podle katalogu je stále nutný. Každé dostupné povinné stadium se procvičuje zvlášť.'));const b=btn('Spustit poznávačku · '+buildDeck(a).length+' snímků / '+a.filter(ready).length+' přírodnin',()=>start(),'primary');b.disabled=!a.some(ready)||!$('#consent').checked;stage.append(b,E('p',a.some(ready)?'Pro spuštění povol externí fotografie.':'V tomto výběru zatím nejsou ověřené fotografie.','note'));}
function question(){const stage=$('#stage'),current=++token;stage.replaceChildren();if(position>=deck.length){session=false;const correct=results.filter(x=>x.ok).length;stage.append(E('h2','Trénink dokončen'),E('p',correct+' / '+results.length+' správně · '+skipped+' nehodnoceno'));if(results.some(x=>!x.ok)){const b=btn('Uložit všechny chybné do kartiček',()=>{for(const x of results.filter(x=>!x.ok))state[x.id]={...state[x.id],saved:true};persist();b.disabled=true;});stage.append(b);}stage.append(btn('Zpět k výběru',render));stats();return;}const {r,stage:lifeStage,photos}=deck[position],bar=E('div',null,'progress'),fill=E('span');fill.style.width=(position/deck.length*100)+'%';bar.append(fill);stage.append(E('div','SNÍMEK '+(position+1)+' / '+deck.length,'step'),bar);const layout=E('div',null,'practice'),left=E('div'),right=E('div');layout.append(left,right);stage.append(layout);let loaded=false,answered=false,failed=false;
right.append(E('h2','Co je na fotografii?'));const form=E('form',null,'answerform'),label=E('label','Český název'),input=E('input');input.type='text';input.autocomplete='off';input.spellcheck=false;input.required=true;label.append(input);const submit=E('button','Zkontrolovat','primary');submit.type='submit';submit.disabled=true;const unknown=btn('Nevím',()=>grade(false));unknown.disabled=true;const skip=btn('Přeskočit bez hodnocení',()=>{if(current!==token||answered)return;answered=true;skipped++;position++;question();});const next=btn('Další →',()=>{position++;question();},'primary');next.hidden=true;const feedback=E('div');feedback.setAttribute('role','status');form.append(label,submit);right.append(form,unknown,skip,feedback,next);
const view=imageView({...r,photos},()=>{if(current!==token||answered)return;loaded=true;submit.disabled=false;unknown.disabled=false;},()=>{if(current!==token||answered)return;failed=true;submit.disabled=true;unknown.disabled=true;feedback.textContent='Snímek není dostupný. Přeskoč bez ztráty bodů.';},false);left.append(view.fig);
function grade(typed){if(current!==token||answered||!loaded||failed)return;answered=true;const verdict=typed?answerMatcher.evaluate(r.id,input.value):{ok:false,kind:'wrong'};const ok=verdict.ok;results.push({id:r.id,stage:lifeStage,ok});stageUpdate(r,lifeStage,ok);submit.disabled=true;unknown.disabled=true;skip.disabled=true;input.disabled=true;feedback.className='response'+(ok?'':' wrong');feedback.replaceChildren(E('strong',ok?(verdict.kind==='typo'?'Správně – drobný překlep uznán!':'Správně!'):(verdict.kind==='ambiguous'?'Nejednoznačný zápis. Správná odpověď: ':'Správná odpověď: ')+r.name),E('p',r.name+' · '+(r.latin||r.label)+(lifeStage==='general'?'':' · '+stageLabel[lifeStage])),E('p',r.hint),saveButton(r));view.credit.replaceWith(credit(view.photo,true));next.hidden=false;next.focus();}
form.onsubmit=e=>{e.preventDefault();grade(true);};}
function render(){token++;session=false;stats();$('#search-label').hidden=mode==='quiz';document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));if(mode==='quiz')quizHome();else if(mode==='strip')openStrip();else atlas();}
function change(){if(session&&!confirm('Ukončit právě probíhající sadu? Dosavadní odpovědi zůstanou uložené.'))return false;render();return true;}
for(const g of BIO_GROUPS){const o=E('option',g.label+' ('+g.items.length+')');o.value=g.id;$('#group').append(o);}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(session&&!confirm('Ukončit právě probíhající sadu?'))return;mode=b.dataset.mode;render();});
for(const id of ['round','group','progress-filter','consent']){const field=$('#'+id);let old=field.type==='checkbox'?field.checked:field.value;field.onchange=()=>{if(change())old=field.type==='checkbox'?field.checked:field.value;else if(field.type==='checkbox')field.checked=old;else field.value=old;};}
$('#search').oninput=()=>{if(!session)render();};
$('#export').onclick=()=>{const a=E('a'),u=URL.createObjectURL(new Blob([JSON.stringify({version:2,state},null,2)],{type:'application/json'}));a.href=u;a.download='dsl-bio-61-cd.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
$('#import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>1000000)throw Error();const v=JSON.parse(await f.text());if(![1,2].includes(v.version)||!v.state||typeof v.state!=='object')throw Error();const n={};for(const [id,x] of Object.entries(v.state)){if(!ids.has(id)||!x||typeof x!=='object')continue;const a={saved:x.saved===true,selfKnow:x.selfKnow===true};if(Number.isSafeInteger(x.attempts)&&x.attempts>=0&&Number.isSafeInteger(x.correct)&&x.correct>=0&&x.correct<=x.attempts){a.attempts=x.attempts;a.correct=x.correct;if(typeof x.last==='boolean')a.last=x.last;}if(v.version===2&&x.stages&&typeof x.stages==='object'){
 const r=catalog.find(c=>c.id===id);const stages={};
 for(const s of requiredStages(r)){
  const st=x.stages[s];if(st&&Number.isSafeInteger(st.attempts)&&st.attempts>=0&&Number.isSafeInteger(st.correct)&&st.correct>=0&&st.correct<=st.attempts&&typeof st.last==='boolean')stages[s]={attempts:st.attempts,correct:st.correct,last:st.last};
 }
 if(Object.keys(stages).length)a.stages=stages;
}n[id]=a;}state={...state,...n};persist();render();$('#status').textContent='Záloha načtena do aktuálního stavu.';}catch{$('#status').textContent='Soubor není platná záloha.';}finally{e.target.value='';}};
$('#reset').onclick=()=>{if(confirm('Opravdu vymazat všechny kartičky a pokrok této aktivity?')){state={};persist();render();}};render();


$('#catalog-summary').textContent = `${catalog.filter(ready).length} z ${catalog.length} přírodnin s fotografiemi (${catalog.reduce((n,r)=>n+(r.photos?.length||0),0)} snímků).`;
