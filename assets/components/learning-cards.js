/* DSL Learning Cards: reusable atlas and reversible study strip. No remote request before consent. */
(function(root){
'use strict';
const E=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
const B=(text,action,cls)=>{const b=E('button',text,cls);b.type='button';b.onclick=action;return b;};
const A=(url,label)=>{const a=E('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a,random,n)=>(random?shuffle(a):a.slice()).slice(0,n||a.length);
function thumbURL(url){return url.replace(/^(https:\/\/inaturalist-open-data\.s3\.amazonaws\.com\/photos\/\d+\/)original(\.(?:jpg|jpeg|png))$/i,'$1medium$2').replace(/^(https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/[^?#]+)\?width=\d+$/i,'$1?width=320');}
function image(photo,allowed,{thumb=false,alt='',hideSource=false}={}){
 const fig=E('figure',null,thumb?'lc-photo lc-thumb':'lc-photo'),frame=E('div',null,'lc-frame');fig.append(frame);
 if(!photo||!allowed()){frame.append(E('span',!photo?'Fotografie se připravuje':'Povol externí fotografie','lc-placeholder'));return fig;}
 const im=E('img');im.alt=alt;im.referrerPolicy='no-referrer';im.decoding='async';if(thumb)im.loading='lazy';
 const url=thumb?thumbURL(photo.url):photo.url.replace(/^(https:\/\/inaturalist-open-data\.s3\.amazonaws\.com\/photos\/\d+\/)original(\.(?:jpg|jpeg|png))$/i,'$1large$2');
 im.onerror=()=>{if(url!==photo.url&&im.src!==photo.url&&allowed()){im.src=photo.url;return;}frame.replaceChildren(E('span','Snímek není dostupný','lc-placeholder'));};
 frame.append(im);im.src=url;
 const c=E('figcaption',null,'lc-credit');c.append((photo.taxonLabel?photo.taxonLabel+' · ':'')+photo.author+' · ',A(photo.licenseUrl,photo.license),' · ',A(photo.source,'zdroj'),photo.modified?' · upraveno':' · bez úprav');fig.append(c);
 return fig;
}
function atlas(container,items,opt){
 let page=0,style=opt.style||'grid';const size=24;
 function draw(){container.replaceChildren();if(!items.length){container.append(E('p','Tomuto výběru neodpovídá žádná položka.','empty'));return;}
 const top=E('div',null,'lc-toolbar'),toggle=E('div',null,'lc-toggle'),g=B('▦ Fotokarty',()=>{style='grid';opt.onStyle?.(style);draw();}),l=B('☷ Seznam',()=>{style='list';opt.onStyle?.(style);draw();});g.setAttribute('aria-pressed',String(style==='grid'));l.setAttribute('aria-pressed',String(style==='list'));toggle.append(g,l);
 const count=E('small',items.length+' položek');top.append(toggle,count,B('Učit se tento výběr →',()=>opt.openStrip(items,0),'primary'));container.append(top);
 const grid=E('div',null,'lc-atlas '+(style==='list'?'lc-list':''));
 const part=items.slice(page*size,(page+1)*size);for(const [i,r] of part.entries()){const card=E('article',null,'lc-tile'),pic=image(opt.photos(r)[0],opt.allowed,{thumb:true,alt:opt.name(r)}),info=E('div',null,'lc-tile-info'),open=B('',()=>opt.openStrip(items,page*size+i),'lc-open');open.append(E('strong',opt.name(r)),E('small',opt.subtitle?.(r)||''));const detail=B('Detail',()=>opt.detail(r),'lc-detail');const actions=E('div',null,'lc-tile-actions');actions.append(detail,B(opt.saved(r)?'★ Uloženo':'☆ Uložit',e=>{},'lc-bookmark'));const save=actions.lastChild;save.onclick=()=>{opt.toggleSaved(r);save.textContent=opt.saved(r)?'★ Uloženo':'☆ Uložit';};info.append(open,E('small',opt.status?.(r)||''),actions);const picButton=B('',()=>opt.openStrip(items,page*size+i),'lc-image-open');picButton.setAttribute('aria-label','Prohlédnout '+opt.name(r));picButton.append(pic.querySelector('.lc-frame'));pic.prepend(picButton);card.append(pic,info);grid.append(card);}container.append(grid);
 const nav=E('div',null,'lc-toolbar'),prev=B('← Předchozí',()=>{page--;draw();container.scrollIntoView({block:'start'});}),next=B('Další →',()=>{page++;draw();container.scrollIntoView({block:'start'});});prev.disabled=page===0;next.disabled=(page+1)*size>=items.length;nav.append(prev,E('span','Strana '+(page+1)+' / '+Math.ceil(items.length/size)),next);container.append(nav);}
 draw();
}
function strip(container,items,opt,start=0){
 if(!items.length){container.replaceChildren(E('p','Tomuto výběru neodpovídá žádná položka.','empty'));return;}
 let deck=items.slice(),idx=Math.max(0,Math.min(start,deck.length-1)),photoIdx=0,hidden=false,reveal=false,hideInfo=false,infoReveal=false,random=false,limit=0,focusMode=false;
 const panel=E('section',null,'lc-strip');panel.tabIndex=0;panel.setAttribute('aria-label','Učební pás; šipky doleva a doprava přecházejí mezi kartami');container.replaceChildren(panel);
 function move(i){if(i<0||i>=deck.length)return;idx=i;photoIdx=0;reveal=false;infoReveal=false;draw();panel.focus({preventScroll:true});}
 function rebuild(){deck=pick(items,random,limit);idx=0;photoIdx=0;reveal=false;infoReveal=false;draw();}
 function select(label,values,value,change){const l=E('label',label),s=E('select');for(const [v,t] of values){const o=E('option',t);o.value=v;s.append(o);}s.value=value;s.onchange=()=>change(s.value);l.append(s);return l;}
 function check(label,value,change){const l=E('label',null,'lc-check'),i=E('input');i.type='checkbox';i.checked=value;i.onchange=()=>change(i.checked);l.append(i,document.createTextNode(label));return l;}
 function draw(){const r=deck[idx],photos=opt.photos(r),shown=!hidden||reveal;photoIdx=Math.min(photoIdx,Math.max(0,photos.length-1));panel.replaceChildren();panel.classList.toggle('lc-focus',focusMode);
 const top=E('div',null,'lc-toolbar');top.append(B('← Atlas',()=>{focusMode=false;opt.back();}),E('strong','Karta '+(idx+1)+' / '+deck.length),B(focusMode?'Ukončit soustředění':'Soustředěný režim',()=>{focusMode=!focusMode;draw();}));panel.append(top);
 const bar=E('div',null,'lc-progress'),fill=E('span');fill.style.width=100*(idx+1)/deck.length+'%';bar.append(fill);panel.append(bar);
 const settings=E('div',null,'lc-settings');settings.append(select('Sada',[['0','Všechny'],['10','10'],['20','20'],['50','50']],String(limit),v=>{limit=Number(v);rebuild();}),select('Pořadí',[['0','Systematické'],['1','Náhodné']],String(+random),v=>{random=v==='1';rebuild();}),check('Skrýt názvy',hidden,v=>{hidden=v;reveal=false;draw();}));if(opt.info)settings.append(check('Skrýt vysvětlení',hideInfo,v=>{hideInfo=v;infoReveal=false;draw();}));panel.append(settings);
 const row=E('div',null,'lc-stage'),prev=B('‹',()=>move(idx-1),'lc-arrow'),next=B('›',()=>move(idx+1),'lc-arrow');prev.setAttribute('aria-label','Předchozí přírodnina');next.setAttribute('aria-label','Další přírodnina');prev.disabled=idx===0;next.disabled=idx===deck.length-1;
 const card=E('article',null,'lc-maincard'),visual=E('div',null,'lc-visual'),fig=image(photos[photoIdx],opt.allowed,{alt:shown?opt.name(r):'Přírodnina',hideSource:!shown});visual.append(fig);
 if(photos.length>1){const pn=E('div',null,'lc-photo-nav');pn.append(B('‹ Foto',()=>{photoIdx=(photoIdx+photos.length-1)%photos.length;draw();}),E('small',(photoIdx+1)+' / '+photos.length+(shown&&opt.photoLabel?.(photos[photoIdx])?' · '+opt.photoLabel(photos[photoIdx]):'')),B('Foto ›',()=>{photoIdx=(photoIdx+1)%photos.length;draw();}));visual.append(pn);}
 if(photos[photoIdx]&&opt.allowed()){const zoom=B('Zvětšit snímek',()=>{const f=fig.querySelector('.lc-frame');f.classList.toggle('lc-zoom');zoom.textContent=f.classList.contains('lc-zoom')?'Zmenšit snímek':'Zvětšit snímek';});visual.append(zoom);}
 const text=E('div',null,'lc-text');if(shown){text.append(E('h2',opt.name(r)));const latin=opt.latin?.(r);if(latin)text.append(E('p',latin,'lc-latin'));if(opt.subtitle)text.append(E('small',opt.subtitle(r)));if(opt.info){const q=opt.info(r);if(q.content&&(!hideInfo||infoReveal))text.append(q.content);if(q.question){text.append(E('small','OVĚŘ SI ZNALOSTI','lc-kicker'),E('p',q.question,'lc-question'));if(!hideInfo||infoReveal){text.append(E('div',q.answer||'Vysvětlení se připravuje.','lc-answer'));if(q.source)text.append(q.source);if(q.note)text.append(E('p',q.note,'note'));}else text.append(B('Odkrýt vysvětlení',()=>{infoReveal=true;draw();},'primary'));}}else if(opt.hint?.(r))text.append(E('p',opt.hint(r),'lc-answer'));}else{text.append(E('h2','Poznáš tuto přírodninu?'),B('Odkrýt název',()=>{reveal=true;draw();},'primary'));if(!photos.length||!opt.allowed())text.append(E('p','Bez dostupného obrázku je nutné název odkrýt.','note'));}
 const act=E('div',null,'lc-toolbar lc-actions');act.append(B(opt.saved(r)?'★ Uloženo':'☆ Ještě procvičit',()=>{opt.toggleSaved(r);draw();}));if(shown){act.append(B('✓ Už poznám / umím',()=>{opt.know(r);draw();}));if(opt.known?.(r))act.append(E('small','Vlastní hodnocení: umím'));act.append(B('Detail',()=>opt.detail(r)));}text.append(act,E('p','Sebehodnocení není bodovaný test.','note'));card.append(visual,text);row.append(prev,card,next);panel.append(row);
 const film=E('div',null,'lc-film');for(let i=Math.max(0,Math.min(idx-2,deck.length-5));i<Math.min(deck.length,Math.max(0,Math.min(idx-2,deck.length-5))+5);i++){const rr=deck[i],b=B('',()=>move(i),'lc-film-card');b.setAttribute('aria-label','Karta '+(i+1)+(hidden?'':': '+opt.name(rr)));if(i===idx)b.setAttribute('aria-current','true');const wrap=E('div',null,'lc-film-wrap'),fig=image(opt.photos(rr)[0],opt.allowed,{thumb:true,alt:''});b.append(fig.querySelector('.lc-frame'),E('small',hidden?String(i+1):opt.name(rr)));wrap.append(b);const credit=fig.querySelector('.lc-credit');if(credit)wrap.append(credit);film.append(wrap);}panel.append(film,E('p','Šipky ← → na klávesnici nebo posun prstem. Šipky Foto mění pohled na stejný organismus.','note'));
 }
 panel.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|SELECT|TEXTAREA|A)$/.test(e.target.tagName))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(idx+(e.key==='ArrowRight'?1:-1));}else if(e.key==='Escape'&&focusMode){focusMode=false;draw();}});
 let touch=null;panel.addEventListener('touchstart',e=>{if(e.touches.length===1&&!e.target.closest('button,a,input,select'))touch=[e.touches[0].clientX,e.touches[0].clientY];else touch=null;},{passive:true});panel.addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch[0],dy=t.clientY-touch[1];touch=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)move(idx+(dx<0?1:-1));},{passive:true});draw();panel.focus({preventScroll:true});
}
root.DSLLearningCards={atlas,strip,pick};
})(window);
