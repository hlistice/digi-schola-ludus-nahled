/* Generic deterministic trait-based patch model. No real species or field predictions. */
(function(root){root.DSLTraitEngine=(function TraitEngine(){
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const sum=a=>a.reduce((s,v)=>s+v,0);
 function simulate(data,selection,habitat){
  const env=data.habitats.find(h=>h.id===habitat);
  if(!env)throw Error('Neznámé prostředí');
  const chosen=data.traits.map(t=>t.options.find(o=>o.id===selection[t.id]));
  if(chosen.some(x=>!x))throw Error('Neplatné vlastnosti');
  const cost=sum(chosen.map(o=>o.cost));if(cost>data.budget)throw Error('Překročen rozpočet');
  const p={...data.defaults};for(const o of chosen)for(const [k,v] of Object.entries(o.effects))p[k]=(p[k]||0)+v;
  const fit=clamp(1-Math.abs(env.moisture-p.moisture)*.85);
  const local=clamp(fit*(.45+.55*env.resource)*(1-.45*env.enemies*(1-p.defense))*(.45+.55*p.breadth));
  let n=[data.founders,0,0,0],native=env.patches.map(x=>x.native),control=native.slice(),hist=[{year:0,n:n.slice(),native:native.slice(),control:control.slice(),births:0,losses:0,dispersed:0}];
  for(let year=1;year<=data.years;year++){
   const grown=[],births=[],deaths=[];
   for(let i=0;i<n.length;i++){
    const patch=env.patches[i],cap=patch.capacity;
    const survival=clamp(.24+.54*local-.13*p.reproduction);
    const surviving=n[i]*survival;
    const recruitment=n[i]*p.reproduction*local*Math.max(0,1-(n[i]+native[i]*p.overlap*.35)/cap);
    grown.push(Math.min(cap,surviving+recruitment));births.push(recruitment);deaths.push(n[i]-surviving);
   }
   const next=grown.slice();let moved=0;
   for(let i=0;i<n.length;i++){
    const neighbors=env.links.filter(l=>l[0]===i||l[1]===i).map(l=>({i:l[0]===i?l[1]:l[0],pass:l[2]}));
    if(!neighbors.length)continue;
    for(const nb of neighbors){const m=grown[i]*p.dispersal*nb.pass/neighbors.length;next[i]-=m;next[nb.i]+=m;moved+=m;}
   }
   n=next.map((x,i)=>clamp(x,0,env.patches[i].capacity));
   native=native.map((v,i)=>{const cap=env.patches[i].native;return clamp(v+.35*(cap-v)-v*p.overlap*(n[i]/(env.patches[i].capacity+n[i]))*.45,0,cap);});
   control=control.map((v,i)=>v+.35*(env.patches[i].native-v));
   hist.push({year,n:n.slice(),native:native.slice(),control:control.slice(),births:sum(births),losses:sum(deaths),dispersed:moved});
  }
  const last=hist.at(-1),prev=hist.at(-2),total=sum(last.n),impact=1-sum(last.native)/sum(last.control);
  const established=total>=data.thresholds.population&&sum(prev.n)>=data.thresholds.population&&last.births>=data.thresholds.recruitment&&prev.births>=data.thresholds.recruitment;
  const occupied=last.n.filter(v=>v>=data.thresholds.patch).length,spread=established&&last.n.slice(1).some(v=>v>=data.thresholds.patch);
  // Threat evidence is evaluated separately from distribution; harmful establishment may occur locally.
  const threatened=impact>=data.thresholds.impact;
  const status=threatened?'impact':!established?'not-established':spread?'spread':'established';
  return {habitat,selection:{...selection},cost,parameters:p,fit,local,history:hist,established,spread,threatened,occupied,total,impact,status};
 }
 return {simulate};
})();})(typeof window==='undefined'?globalThis:window);
