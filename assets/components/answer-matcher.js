/* DSL: conservative answer matching; no diacritics/case penalty, one unambiguous typo. */
(function(root){root.DSLAnswerMatcher={create:(function createMatcher(catalog){
 const spelling=s=>String(s??'').normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ');
 const normalize=s=>spelling(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const exact=new Map(),written=new Map(),entries=[];
 function add(map,n,id){if(!map.has(n))map.set(n,new Set());map.get(n).add(id);}
 for(const r of catalog){for(const raw of [r.name,...(r.aliases||[])]){const n=normalize(raw);if(!n)continue;add(written,spelling(raw),r.id);add(exact,n,r.id);entries.push({id:r.id,words:n.split(' ')});}}
 function oneEdit(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  if(a.length===b.length){const diff=[];for(let i=0;i<a.length;i++){if(a[i]!==b[i])diff.push(i);if(diff.length>2)return false;}return diff.length===1||(diff.length===2&&diff[1]===diff[0]+1&&a[diff[0]]===b[diff[1]]&&a[diff[1]]===b[diff[0]]);}
  const [short,long]=a.length<b.length?[a,b]:[b,a];let i=0;while(i<short.length&&short[i]===long[i])i++;return short.slice(i)===long.slice(i+1);
 }
 function near(words,expected){if(words.length!==expected.length)return false;let edits=0;for(let i=0;i<words.length;i++){if(words[i]===expected[i])continue;if(expected[i].length<5||!/^[a-z]+$/.test(expected[i])||!/^[a-z]+$/.test(words[i])||++edits>1||!oneEdit(words[i],expected[i]))return false;}return edits===1;}
 function evaluate(id,answer){const raw=spelling(answer),n=normalize(answer);if(!n||n.length>160)return {ok:false,kind:'wrong'};const literal=written.get(raw);if(literal&&raw!==n)return {ok:literal.has(id),kind:literal.has(id)?'exact':'wrong'};const owners=exact.get(n);if(owners)return {ok:owners.has(id),kind:owners.has(id)?'exact':'wrong'};const words=n.split(' '),candidates=new Set();for(const e of entries){if(near(words,e.words))candidates.add(e.id);}return candidates.size===1&&candidates.has(id)?{ok:true,kind:'typo'}:{ok:false,kind:candidates.has(id)?'ambiguous':'wrong'};}
 return {evaluate,normalize};
})};})(typeof window==='undefined'?globalThis:window);
