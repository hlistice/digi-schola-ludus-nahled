/* DSL Ecology Engine 0.1 – deterministic teaching model; no DOM. */
(function(root){root.DSLEcology=(function EcologyEngine(){
 const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
 const sum=a=>a.reduce((s,x)=>s+x,0);
 // Weighted allocation with demand caps, redistributing any unused share.
 function allocate(supply,demands,weights){
  let remaining=Math.max(0,supply),got=demands.map(()=>0),active=demands.map((d,i)=>i).filter(i=>demands[i]>1e-10&&weights[i]>0);
  for(let turn=0;turn<demands.length+1&&remaining>1e-9&&active.length;turn++){
   const w=sum(active.map(i=>(demands[i]-got[i])*weights[i]));if(w<=0)break;
   const budget=remaining;
   for(const i of active){const x=Math.min(demands[i]-got[i],budget*(demands[i]-got[i])*weights[i]/w);got[i]+=x;remaining-=x;}
   active=active.filter(i=>demands[i]-got[i]>1e-9);
  }
  return {got,remaining:Math.max(0,remaining)};
 }
 function initial(config){return {step:0,adults:config.species.map(s=>s.initial),larvae:config.species.map(()=>0),aphids:config.resources.map(x=>x),alternative:config.alternative};}
 function advance(state,cfg){
  const n=cfg.species.length,phase=state.step%4,adult=state.adults.slice(),larva=state.larvae.slice(),season=["Jaro","Léto","Podzim","Zima"][phase];
  const out={step:state.step+1,season,adults:adult.slice(),larvae:larva.slice(),aphids:state.aphids.slice(),alternative:state.alternative,detail:[]};
  if(phase===3){
   out.adults=adult.map((a,i)=>a*clamp(cfg.species[i].winter+(cfg.shelter?cfg.species[i].shelterBonus:0)));
   out.larvae=larva.map(()=>0); // simplified annual cycle
   out.detail=adult.map((a,i)=>({kind:"winter",before:a,survived:out.adults[i],winterRate:clamp(cfg.species[i].winter+(cfg.shelter?cfg.species[i].shelterBonus:0)),larvaeLost:larva[i]}));
   return out;
  }
  const supplied=state.aphids.map((x,h)=>Math.min(cfg.resources[h],x+(cfg.resources[h]-x)*cfg.regeneration));
  const alternativeSupply=Math.min(cfg.alternative,state.alternative+(cfg.alternative-state.alternative)*cfg.regeneration);
  const demands=cfg.species.map((s,i)=>adult[i]*s.adultNeed+larva[i]*s.larvalNeed);
  const byHabitat=cfg.resources.map((_,h)=>allocate(supplied[h],demands.map((d,i)=>d*cfg.species[i].preferences[h]),cfg.species.map(s=>s.efficiency)));
  out.aphids=byHabitat.map(x=>x.remaining);
  const aphidGot=demands.map((_,i)=>sum(byHabitat.map(x=>x.got[i])));
  const alt=allocate(alternativeSupply,demands.map((d,i)=>Math.min(d-aphidGot[i],d*cfg.species[i].altFraction)),cfg.species.map(()=>1));
  out.alternative=alt.remaining;
  const sat=demands.map((d,i)=>d>0?clamp(aphidGot[i]/d):0),survSat=demands.map((d,i)=>d>0?clamp((aphidGot[i]+alt.got[i]*cfg.species[i].altQuality)/d):0);
  // Offspring and surviving existing larvae are exposed to IGP; no direct adult mortality from larval IGP.
  const births=adult.map((a,i)=>phase===2?0:a*cfg.species[i].fecundity*sat[i]);
  const survivingLarvae=larva.map((l,i)=>l*cfg.species[i].larvaSurvival*survSat[i]);
  const juvenile=survivingLarvae.map((l,i)=>l+births[i]);
  const loss=juvenile.map(()=>0);
  if(cfg.igp)for(const edge of cfg.interactions){
   const pred=edge.pred,prey=edge.prey;
   // encounter depends on local overlap, juvenile predator density and food shortage.
   const overlap=sum(cfg.species[pred].preferences.map((v,h)=>Math.min(v,cfg.species[prey].preferences[h])));
   const density=juvenile[pred]/(juvenile[pred]+cfg.encounterScale);
   const scarcity=0.1+0.9*(1-sat[pred]);
   const risk=clamp(overlap*density*scarcity*edge.success*cfg.igpStrength);
   loss[prey]+=juvenile[prey]*risk;
  }
  const after=juvenile.map((x,i)=>Math.max(0,x-Math.min(x,loss[i])));
  // Maturation of the juvenile pool; autumn matures all surviving larvae before winter.
  const mature=after.map((x,i)=>x*(phase===2?1:cfg.species[i].maturation));
  out.larvae=after.map((x,i)=>x-mature[i]);
  out.adults=adult.map((a,i)=>a*cfg.species[i].adultSurvival*(0.2+0.8*survSat[i])+mature[i]);
  out.detail=adult.map((a,i)=>({kind:"growth",before:a,larvaeBefore:larva[i],demand:demands[i],aphidByHabitat:byHabitat.map(x=>x.got[i]),alternative:alt.got[i],sat:sat[i],survivalSat:survSat[i],births:births[i],igpLoss:Math.min(juvenile[i],loss[i]),mature:mature[i],adultsSurvived:a*cfg.species[i].adultSurvival*(0.2+0.8*survSat[i]),afterAdults:out.adults[i],afterLarvae:out.larvae[i]}));
  out.supply=supplied;out.altSupply=alternativeSupply;
  return out;
 }
 return {initial,advance,allocate};
})();})(typeof window==='undefined'?globalThis:window);
