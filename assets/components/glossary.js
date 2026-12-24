/* Shared contextual glossary: plain-text content, keyboard and touch support. */
(function(){
 'use strict';
 const E=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e;};
 let serial=0,opened=null;
 const terms=new Map((window.DSLGlossaryData?.cs||[]).map(t=>[t.id,t]));
 function diagram(kind){
  if(!kind)return null;const el=E('div');const left=kind!=='predation';const igp=kind==='igp',niche=kind==='niche';
  // Static authored SVG, no external imagery; arrows point from resource to consumer.
  el.innerHTML=niche?'<svg class="dsl-diagram" viewBox="0 0 320 155" role="img" aria-label="Částečně překrývající se oblasti využití zdrojů"><ellipse cx="115" cy="76" rx="90" ry="57" fill="#6b995b" fill-opacity=".26" stroke="#6b995b"/><ellipse cx="205" cy="76" rx="90" ry="57" fill="#367d9e" fill-opacity=".2" stroke="#367d9e"/><g fill="currentColor" font-size="12" text-anchor="middle"><text x="80" y="58">Nika A</text><text x="240" y="58">Nika B</text><text x="160" y="82">Překryv</text><text x="160" y="145">Sdílené zdroje</text></g></svg>':'<svg class="dsl-diagram" viewBox="0 0 320 155" role="img" aria-label="Tok potravy od mšic k predátorům"><defs><marker id="dsl-arr-'+(++serial)+'" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#5e8c3b"/></marker></defs><g stroke="#5e8c3b" fill="none" stroke-width="2" marker-end="url(#dsl-arr-'+serial+')">'+(left?'<path d="M145 104L79 48"/><path d="M175 104L241 48"/>':'<path d="M160 104V48"/>')+(igp?'<path d="M120 32H203" stroke="#c36b3c"/>':'')+'</g><g fill="currentColor" font-size="12" text-anchor="middle">'+(left?'<text x="65" y="28">Dvoutečné</text><text x="255" y="28">Východní</text>':'<text x="160" y="28">Slunéčko</text>')+(igp?'<text x="160" y="16" font-size="10">lov larev</text>':'')+'<text x="160" y="125">Mšice</text><text x="160" y="146" font-size="10">Šipky: tok potravy a energie</text></g></svg>';
  return el;
 }
 function enrich(root=document){for(const node of root.querySelectorAll('[data-term]:not([data-glossary-ready])')){
  const t=terms.get(node.dataset.term);if(!t)continue;node.dataset.glossaryReady='true';const wrap=E('span',null,'dsl-term-wrap'),b=E('button',node.textContent||t.title,'dsl-term'),panel=E('span',null,'dsl-definition');b.type='button';b.append(E('span',' ⓘ','dsl-term-mark'));panel.id='dsl-term-'+(++serial);panel.hidden=true;panel.setAttribute('role','note');b.setAttribute('aria-controls',panel.id);b.setAttribute('aria-expanded','false');panel.append(E('strong',t.title),E('span',t.definition),E('span','Příklad: '+t.example,'dsl-example'));let pinned=false,timer;
  function close(){clearTimeout(timer);panel.hidden=true;b.setAttribute('aria-expanded','false');pinned=false;if(opened?.close===close)opened=null;}
  function show(){if(opened&&opened.close!==close)opened.close();panel.hidden=false;b.setAttribute('aria-expanded','true');opened={close,b,wrap};const r=b.getBoundingClientRect(),width=panel.offsetWidth,h=panel.offsetHeight;panel.style.left=Math.max(8,Math.min(r.left,window.innerWidth-width-8))+'px';panel.style.top=(r.bottom+h+8<=window.innerHeight?r.bottom+4:Math.max(8,r.top-h-4))+'px';}
  b.addEventListener('click',()=>{if(pinned)close();else{pinned=true;show();}});wrap.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(timer);show();}});wrap.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!pinned)timer=setTimeout(close,180);});b.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}});wrap.append(b,panel);node.replaceWith(wrap);
 }}
 document.addEventListener('pointerdown',e=>{if(opened&&!opened.wrap.contains(e.target))opened.close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){opened.close();}});window.addEventListener('resize',()=>opened?.close());window.addEventListener('scroll',()=>opened?.close(),true);
 function list(root,ids,level='C'){root.classList.add('dsl-glossary');root.replaceChildren();const input=E('input');input.type='search';input.placeholder='Vyhledat pojem…';input.setAttribute('aria-label','Vyhledat pojem ve slovníku');root.append(input);const content=E('div');root.append(content);
  function render(){content.replaceChildren();const q=input.value.toLocaleLowerCase('cs');for(const id of ids){const t=terms.get(id);if(!t||(level==='D'&&t.level==='C')||!([t.title,t.definition,t.example].join(' ').toLocaleLowerCase('cs').includes(q)))continue;const d=E('details');d.append(E('summary',t.title),E('p',t.definition),E('p','Příklad: '+t.example));const svg=diagram(t.diagram);if(svg)d.append(svg);if(t.source){const a=E('a','Odborný zdroj');a.href=t.source;a.target='_blank';a.rel='noopener noreferrer';d.append(a);}content.append(d);}if(!content.children.length)content.append(E('p','Žádný odpovídající pojem.'));}
  input.addEventListener('input',render);render();
 }
 window.DSLGlossary={enhance:enrich,renderList:list,diagram,terms}; 
})();
