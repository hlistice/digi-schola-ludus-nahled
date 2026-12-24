/* Wikimedia candidate resolver — never adds an unreviewed image to the scored quiz. */
'use strict';
const DSL_WIKI_TITLES={
  'barvínek (brčál)':'Barvínek','srha říznačka (laločnatá)':'Srha laločnatá','heřmánek lékařský (pravý)':'Heřmánek pravý','hrotnatka (perloočka)':'Hrotnatka','hranostaj (lasice hranostaj)':'Hranostaj','kolčava (lasice kolčava)':'Kolčava',
  'jepice (včetně larev)':'Jepice','mravkolev (i larva)':'Mravkolvovití','chrostík (i larva)':'Chrostíci','babočka kopřivová (i housenka)':'Babočka kopřivová','bělásek zelný (i housenka)':'Bělásek zelný','otakárek fenyklový (i housenka)':'Otakárek fenyklový','přástevník medvědí (i housenka)':'Přástevník medvědí','komár (i larva a kukla)':'Komárovití','pakomár (i larva)':'Pakomárovití','slunéčko sedmitečné (i larva)':'Slunéčko sedmitečné',
  'čolek obecný':'Čolek obecný','sýkora koňadra':'Sýkora koňadra','mlynařík dlouhoocasý':'Mlynařík dlouhoocasý','sumeček americký':'Sumeček americký',
  'holub domácí (věžáci)':'Holub domácí'
};
function dslWikiPlain(html){return new DOMParser().parseFromString(String(html||''),'text/html').body.textContent.trim();}
function dslWikiUrl(url,host){try{const u=new URL(url);return u.protocol==='https:'&&host.includes(u.hostname)?u.href:null;}catch{return null;}}
async function dslWikiApi(host,params){const url=new URL('https://'+host+'/w/api.php');for(const [k,v] of Object.entries({format:'json',formatversion:'2',origin:'*',...params}))url.searchParams.set(k,v);
  const c=new AbortController(),timer=setTimeout(()=>c.abort(),15000);
  try{const response=await fetch(url,{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!response.ok)throw Error('HTTP '+response.status);const data=await response.json();if(data.error)throw Error(data.error.code);return data;}finally{clearTimeout(timer);}}
const dslWikiCache=new Map();
async function dslFindCandidate(record){
  if(/\(parohy\)/i.test(record.name))return {error:'Požadováno paroží: konkrétní fotografii je nutné vybrat ručně.'};
  if(dslWikiCache.has(record.id))return dslWikiCache.get(record.id);
  const task=(async()=>{
    const title=DSL_WIKI_TITLES[record.name]||record.name;
    const w=await dslWikiApi('cs.wikipedia.org',{action:'query',prop:'pageimages|pageprops',piprop:'name',pilicense:'free',titles:title});
    const p=w.query?.pages?.[0];
    if(!p||p.missing||p.pageprops?.disambiguation!==undefined||!p.pageimage)return {error:'Přesný článek nemá dostupnou volně licencovanou hlavní fotografii. Vyber konkrétní soubor ručně.'};
    const m=await dslWikiApi('commons.wikimedia.org',{action:'query',prop:'imageinfo',titles:'File:'+p.pageimage,iiprop:'url|mime|extmetadata',iiurlwidth:'960'});
    const f=m.query?.pages?.[0],i=f?.imageinfo?.[0],e=i?.extmetadata;
    if(!i||!e||!['image/jpeg','image/png','image/webp'].includes(i.mime))return {error:'Na Commons není dostupný podporovaný obrazový soubor.'};
    const license=dslWikiPlain(e.LicenseShortName?.value),licenseUrl=dslWikiUrl(e.LicenseUrl?.value,['creativecommons.org']);
    const author=dslWikiPlain(e.Attribution?.value||e.Artist?.value);
    const url=dslWikiUrl(i.thumburl||i.url,['upload.wikimedia.org','thumb.wikimedia.org']);
    const source=dslWikiUrl(i.descriptionurl,['commons.wikimedia.org']);
    if(!/^(CC BY(?:-SA)? [1-4]\.0(?: [A-Za-z]+)?|CC BY-SA 2\.5|CC BY 2\.5|CC0(?: 1\.0)?)$/i.test(license)||!licenseUrl||!/^https:\/\/creativecommons\.org\/(?:licenses\/(?:by|by-sa)\/|publicdomain\/zero\/)/i.test(licenseUrl)||!author||!url||!source||e.Restrictions?.value)return {error:'Chybí bezpečně rozpoznatelná otevřená licence, autor, zdroj, nebo soubor má další omezení.'};
    return {id:record.id,article:p.title,articleUrl:'https://cs.wikipedia.org/wiki/'+encodeURIComponent(p.title.replaceAll(' ','_')),file:f.title.replace(/^File:/,''),url,source,author,license,licenseUrl,licenseChecked:new Date().toISOString().slice(0,10),modified:false,reviewed:false,description:dslWikiPlain(e.ImageDescription?.value).slice(0,800)};
  })();
  dslWikiCache.set(record.id,task);try{return await task;}catch(err){dslWikiCache.delete(record.id);throw err;}
}
