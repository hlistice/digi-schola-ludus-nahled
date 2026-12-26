/* Reusable SVG drawing primitives for trait and habitat visualizations. */
(function(root){
function S(tag,attrs={},text){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!=null)e.textContent=text;return e;}
function add(g,tag,attrs,text){const n=S(tag,attrs,text);g.append(n);return n;}
function plant(svg,traits,options={}){
 svg.replaceChildren();svg.setAttribute('viewBox','0 0 360 245');
 const dry=traits.moisture==='dry',wet=traits.moisture==='wet',breadth=traits.resources==='broad'?9:traits.resources==='narrow'?4:6,flowers=traits.reproduction==='fast'?7:traits.reproduction==='slow'?2:4,seeds=traits.dispersal==='far'?9:traits.dispersal==='near'?1:4,def=traits.defense==='high'?8:traits.defense==='low'?0:4;
 add(svg,'rect',{width:360,height:245,rx:9,fill:wet?'#e1ece5':dry?'#eee8d8':'#e9eee2'});add(svg,'path',{d:'M0 193Q90 182 180 193T360 191V245H0Z',fill:wet?'#a3a996':'#b9aa89'});add(svg,'ellipse',{cx:180,cy:196,rx:64,ry:7,fill:'#766a4e',opacity:.16});
 const roots=add(svg,'g',{fill:'none',stroke:'#887353','stroke-width':1.6,'stroke-linecap':'round'});
 add(roots,'path',{d:'M180 190Q180 213 172 235M180 200Q151 208 145 227M180 207Q201 214 211 235M173 216L160 229'});
 if(breadth===9)add(roots,'path',{d:'M171 202Q133 204 118 218M193 207Q228 211 243 226M152 210L138 237M215 217L221 237'});
 add(svg,'path',{d:'M180 193Q174 124 180 47',fill:'none',stroke:'#56794b','stroke-width':5,'stroke-linecap':'round'});
 for(let i=0;i<breadth;i++){const g=add(svg,'g',{transform:'translate(179 '+(177-i*12)+') scale('+(i%2?-1:1)+' 1)'}),len=dry?39:wet?62:53;add(g,'path',{d:'M0 0Q'+(len*.48)+' -'+(22+i%3*3)+' '+len+' -18Q'+len*.64+' 5 0 0Z',fill:i%2?'#91ab75':'#78975e',stroke:'#56794b','stroke-width':.8});add(g,'path',{d:'M0 0L'+(len-4)+' -18',stroke:'#56794b','stroke-width':1,fill:'none'});}
 for(let i=0;i<def;i++)add(svg,'path',{d:'M'+(179+i%2*4)+' '+(174-i*11)+'l'+(i%2?8:-8)+' -9l'+(i%2?-9:9)+' 4Z',fill:'#527748'});
 for(let i=0;i<flowers;i++){const x=180+(i-(flowers-1)/2)*20,y=35+i%2*13;add(svg,'path',{d:'M180 83Q180 61 '+x+' '+y,stroke:'#648354','stroke-width':2,fill:'none'});const g=add(svg,'g',{transform:'translate('+x+' '+y+')'});for(let j=0;j<5;j++)add(g,'ellipse',{cx:Math.cos(j*Math.PI*2/5)*6,cy:Math.sin(j*Math.PI*2/5)*6,rx:4,ry:5,fill:'#f1e7bc'});add(g,'circle',{r:4,fill:'#b39a53'});}
 for(let i=0;i<seeds;i++){const g=add(svg,'g',{transform:'translate('+(244+i*19%96)+' '+(31+i*23%100)+') rotate('+i*27+')'});add(g,'ellipse',{rx:2.5,ry:5,fill:'#9c8351'});add(g,'path',{d:'M0 -4l-7 -8M0 -4l0 -11M0 -4l7 -8',stroke:'#b6a57d','stroke-width':.9,fill:'none'});}
 add(svg,'text',{x:12,y:18,'font-size':9,'letter-spacing':1,fill:'#52674c'},'HYPOTETICKÝ DRUH');
}
const palettes={park:['#dfe7d4','#b9cc9d','#96b28c','#aec69a','#c6d3ac'],yard:['#e8e1d0','#d3c09d','#c8bc9e','#d7c9a8','#bfc4a2'],pond:['#dce8df','#a9c5a5','#9ebda4','#b7cba0','#a4c4bf']};
function landscape(svg,env,row,options={}){
 svg.replaceChildren();svg.setAttribute('viewBox','0 0 600 340');const colors=palettes[env.id]||palettes.park;
 const zones=[[12,12,270,144],[318,12,270,144],[12,184,270,144],[318,184,270,144]],centers=zones.map(([x,y,w,h])=>[x+w/2,y+h/2]);
 add(svg,'rect',{width:600,height:340,rx:8,fill:colors[0]});
 for(const [i,[x,y,w,h]] of zones.entries())add(svg,'path',{d:'M'+(x+3)+' '+(y+12)+'Q'+(x+w*.48)+' '+(y-5)+' '+(x+w-5)+' '+(y+9)+'L'+(x+w-8)+' '+(y+h-4)+'Q'+(x+w*.4)+' '+(y+h+6)+' '+(x+5)+' '+(y+h-6)+'Z',fill:colors[i+1],stroke:'#82937c','stroke-width':.6});
 if(env.id==='pond'){add(svg,'path',{d:'M0 167Q135 149 291 174T600 166',stroke:'#8fb6c0','stroke-width':19,fill:'none'});add(svg,'path',{d:'M498 253Q520 219 564 241T573 298Q532 324 502 291Z',fill:'#8fb6c0'});}else{add(svg,'path',{d:'M300 -5Q309 159 300 345M0 169Q290 176 600 169',stroke:'#a4a49a','stroke-width':20,fill:'none'});add(svg,'path',{d:'M300 -5Q309 159 300 345M0 169Q290 176 600 169',stroke:'#ece9d8','stroke-width':1.2,'stroke-dasharray':'7 8',fill:'none'});}
 for(const [i,j,pass] of env.links){const [x,y]=centers[i],[xx,yy]=centers[j];add(svg,'line',{x1:x,y1:y,x2:xx,y2:yy,stroke:pass>=.5?'#75925e':'#888c7f','stroke-width':pass>=.5?7:2,'stroke-dasharray':pass>=.5?'':'4 6',opacity:.85});}
 for(const [i,[x,y,w,h]] of zones.entries()){
  const p=env.patches[i],nx=row?row.n[i]:0,na=row?row.native[i]:p.native;
  // Decorative landmarks are fixed, population markers are calculated separately.
  if(env.id==='park'&&(i===1||i===3)){for(let j=0;j<5;j++){const xx=x+35+j*42,yy=y+45+(j*17)%47;add(svg,'ellipse',{cx:xx+4,cy:yy+5,rx:17,ry:12,fill:'#47633e',opacity:.18});add(svg,'circle',{cx:xx,cy:yy,r:15,fill:'#74956b'});add(svg,'circle',{cx:xx-4,cy:yy-4,r:10,fill:'#8ba780'});}}
  if(env.id==='yard'){for(let j=0;j<6;j++)add(svg,'path',{d:'M'+(x+20+j*38)+' '+(y+35+j%2*13)+'l8 3 -5 5 -10 -3Z',fill:'#a49d8a',opacity:.6});}
  const marks=Math.round(na/4),alien=Math.round(nx/4);for(let j=0;j<marks;j++){const xx=x+20+(j*47+11)%230,yy=y+57+(j*19)%58;add(svg,'path',{d:'M'+xx+' '+(yy+5)+'v-9m0 5l-4 -4m4 0l4 -4',stroke:'#466b43','stroke-width':1.5,fill:'none','stroke-linecap':'round',class:'colonizer-mark'});}
  for(let j=0;j<alien;j++){const xx=x+20+(j*41+5)%230,yy=y+50+(j*23+9)%68;add(svg,'circle',{cx:xx,cy:yy,r:4.7,fill:'#b96431',stroke:'#fff3df','stroke-width':1.1,class:'colonizer-mark'});}
  add(svg,'text',{x:x+12,y:y+24,'font-size':15,'font-weight':700,fill:'#263e2b',stroke:'#edf1e8','stroke-width':2.5,'stroke-linejoin':'round','paint-order':'stroke'},p.name+(i===0?' · místo zavlečení':''));
  if(row){add(svg,'rect',{x:x+7,y:y+h-27,width:w-14,height:22,rx:4,fill:'#f8f8ee',opacity:.96});add(svg,'text',{x:x+14,y:y+h-12,'font-size':12,fill:'#7c3d1c'},'Nepůvodní: '+options.format(nx));add(svg,'text',{x:x+w-14,y:y+h-12,'font-size':12,fill:'#365c37','text-anchor':'end'},'Původní: '+options.format(na));}
 }
}
root.DSLTraitBuilder={draw:plant};root.DSLHabitatMap={draw:landscape};
})(window);
