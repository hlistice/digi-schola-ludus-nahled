/* DSL reusable nested-set sorting engine, no biology-specific assumptions. */
'use strict';
window.DSLSetGame=function(root,config,options){
 const E=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
 const B=(text,action,cls)=>{const e=E('button',text,cls);e.type='button';e.addEventListener('click',action);return e;};
 const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
 const zones=config.sets.flatMap(s=>s.zones),byId=new Map(config.records.map(r=>[r.id,r]));
 if(new Set(zones.map(z=>z.id)).size!==zones.length||byId.size!==config.records.length||config.records.some(r=>!zones.some(z=>z.id===r.zone)))throw Error('Neplatná konfigurace množin');
 const count=Math.max(1,Math.min(options.count,config.records.length));
 // Balanced sampling guarantees each region is represented if possible.
 let order=[];const groups=zones.map(z=>shuffle(config.records.filter(r=>r.zone===z.id)));
 while(order.length<count&&groups.some(g=>g.length)){for(const group of shuffle(groups)){if(group.length&&order.length<count)order.push(group.pop());}}
 order=shuffle(order);
 const placement=new Map(order.map(r=>[r.id,'bank'])),first=new Map(),activeIds=new Set(order.map(r=>r.id));
 let selected=null,finished=false;const board=E('div',null,'set-board'),status=E('p',null,'set-status'),feedback=E('div',null,'set-feedback'),result=E('div',null,'set-result'),controls=E('div',null,'row');
 status.setAttribute('role','status');feedback.setAttribute('aria-live','polite');result.setAttribute('aria-live','polite');feedback.hidden=true;
 const targets=new Map();
 function label(z){const zone=zones.find(x=>x.id===z);return zone?zone.title+' – '+zone.description:'Nepřiřazené';}
 function makeZone(z,inner){const el=E('div',null,z.id==='bank'?'set-bank':'set-zone'+(inner?' inner':'')),items=E('div',null,'set-items'),title=E('div',z.title,'set-zone-title');
 el.append(title);if(z.description)el.append(E('div',z.description,'set-desc'));
 const target=B(z.id==='bank'?'Vrátit vybranou kartu sem':'Umístit vybranou kartu sem',()=>{if(selected)move(selected,z.id);},'set-target');
 target.setAttribute('aria-label',(z.id==='bank'?'Vrátit kartu: ':'Umístit kartu: ')+z.title+' '+(z.description||''));
 el.append(target,items);targets.set(z.id,{el,items,target});
 el.addEventListener('click',e=>{if(selected&&!e.target.closest('button,a'))move(selected,z.id);});
 el.addEventListener('dragover',e=>{if(finished)return;e.preventDefault();e.dataTransfer.dropEffect='move';el.classList.add('set-hover');});
 el.addEventListener('dragleave',e=>{if(!el.contains(e.relatedTarget))el.classList.remove('set-hover');});
 el.addEventListener('drop',e=>{e.preventDefault();e.stopPropagation();el.classList.remove('set-hover');if(!finished)move(e.dataTransfer.getData('text/plain'),z.id);});
 return el;}
 const bank=makeZone({id:'bank',title:'Nepřiřazené kartičky',description:'Přetáhni kartu nebo ji vyber a použij tlačítko v cílové oblasti.'},false),layout=E('div',null,'set-layout');
 for(const s of config.sets){const outer=E('section',null,'set-outer');outer.append(E('h3',s.title),E('p',s.description,'set-desc'));s.zones.forEach((z,i)=>outer.append(makeZone(z,i>0)));layout.append(outer);}
 const check=B(options.mode==='exam'?'Vyhodnotit rozmístění':'Dokončit trénink',finish,'primary');
 controls.append(check);board.append(bank,layout,status,feedback,controls,result);root.replaceChildren(board);
 function chip(r){const card=E('div',null,'set-card'),b=B('',()=>{if(finished)return;selected=selected===r.id?null:r.id;render(r.id);},'set-chip');b.dataset.card=r.id;b.draggable=!finished;b.disabled=finished;b.setAttribute('aria-pressed',String(selected===r.id));
 if(selected===r.id)b.classList.add('selected');
 const text=options.presentation==='scenario'?r.scenario:r.name;
 if(options.presentation==='image'&&options.getPhoto){const p=options.getPhoto(r);if(p){const img=E('img');img.alt=r.name;img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{img.remove();b.prepend(E('small','Snímek se nenačetl.'));};img.src=p.url;b.append(img);const credit=E('p',null,'set-credit');const a=E('a',p.license),src=E('a','Zdroj');for(const [el,url] of [[a,p.licenseUrl],[src,p.source]]){el.href=url;el.target='_blank';el.rel='noopener noreferrer';}credit.append(p.author+' · ',a,' · ',src,' · '+(p.modified?'upraveno':'bez úprav')+' · '+p.licenseChecked);card.append(b,credit);}else b.append(E('small','Foto zatím nedostupné · '));}
 b.append(document.createTextNode(text));
 const z=placement.get(r.id);if(z!=='bank'&&(finished||options.mode==='training')){const ok=z===r.zone;b.classList.add(ok?'ok':'bad');b.append(document.createTextNode(ok?' ✓':' ×'));}
 b.addEventListener('dragstart',e=>{if(finished){e.preventDefault();return;}e.dataTransfer.setData('text/plain',r.id);e.dataTransfer.effectAllowed='move';});
 if(!card.contains(b))card.append(b);return card;}
 function render(focusId){for(const x of targets.values()){x.items.replaceChildren();x.target.disabled=finished||!selected;}
 for(const r of order)targets.get(placement.get(r.id)).items.append(chip(r));
 const done=order.filter(r=>placement.get(r.id)!=='bank').length,correct=order.filter(r=>placement.get(r.id)===r.zone).length;
 status.textContent=selected?'Vybrána karta. Zvol cílovou oblast.':('Přiřazeno '+done+' / '+order.length+(options.mode==='training'?' · správně '+correct:'')+'.');
 check.disabled=finished||done!==order.length||(options.mode==='training'&&correct!==order.length);
 if(focusId){const el=root.querySelector('[data-card="'+focusId+'"]');el?.focus({preventScroll:true});}}
 function move(id,z){if(finished||!activeIds.has(id)||!targets.has(z))return;const r=byId.get(id);placement.set(id,z);selected=null;
 if(z!=='bank'&&!first.has(id))first.set(id,z===r.zone);
 if(options.mode==='training'&&z!=='bank'){feedback.hidden=false;const ok=z===r.zone;feedback.replaceChildren(E('strong',ok?'Správně!':'Zkus jinou oblast.'),E('p',r.name+' — '+r.feedback),E('p','Nejpřesnější oblast: '+label(r.zone)));}else feedback.hidden=true;
 render(id);}
 function finish(){if(check.disabled||finished)return;finished=true;selected=null;feedback.hidden=true;render();const correct=order.filter(r=>placement.get(r.id)===r.zone).length,firstCorrect=order.filter(r=>first.get(r.id)===true).length;
 const score=options.mode==='training'?firstCorrect:correct;
 result.append(E('h3',(options.mode==='training'?'První pokus: ':'Výsledek: ')+score+' / '+order.length+' správně'));
 if(options.mode==='training')result.append(E('p','Nakonec máš všechny kartičky správně. První pokus ukazuje, které pojmy potřebuješ ještě procvičit.'));
 for(const r of order){const ok=options.mode==='training'?first.get(r.id):placement.get(r.id)===r.zone;result.append(E('p',(ok?'✓ ':'× ')+r.name+' — '+label(r.zone)+'. '+r.feedback));}
 result.append(E('p','Reflexe: Vysvětli rozdíl mezi samovolným šířením a zavlečením. Proč nepatří všechny nepůvodní druhy do vnitřní množiny?'));
 options.onFinish?.({activity:config.id,mode:options.mode,presentation:options.presentation,score,total:order.length,date:new Date().toISOString(),items:order.map(r=>({id:r.id,correct:options.mode==='training'?first.get(r.id)===true:placement.get(r.id)===r.zone}))});
 }
 render();
 return {isFinished:()=>finished,hasMoves:()=>order.some(r=>placement.get(r.id)!=='bank')};
};
