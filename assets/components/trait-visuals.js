/* Reusable SVG drawing primitives for trait and habitat visualizations. */
(function(root){
function S(tag,attrs={},text){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!=null)e.textContent=text;return e;}
function add(g,tag,attrs,text){const n=S(tag,attrs,text);g.append(n);return n;}
function plant(svg,traits,options={}){
 svg.replaceChildren();svg.setAttribute('viewBox','0 0 360 245');
 const dry=traits.moisture==='dry',wet=traits.moisture==='wet',breadth=traits.resources==='broad'?9:traits.resources==='narrow'?4:6,flowers=traits.reproduction==='fast'?7:traits.reproduction==='slow'?2:4,seeds=traits.dispersal==='far'?9:traits.dispersal==='near'?1:4,def=traits.defense==='high'?8:traits.defense==='low'?0:4;
 // Original botanical-style illustration; all morphological cues are symbolic.
 const bg=wet?'#e1ece5':dry?'#eee8d8':'#e9eee2',soil=wet?'#aab3a0':'#bdb092';
 add(svg,'rect',{width:360,height:245,rx:9,fill:bg});
 add(svg,'ellipse',{cx:180,cy:103,rx:106,ry:84,fill:'#fffdf3',opacity:.28});
 add(svg,'path',{d:'M0 193C48 188 85 194 125 191S217 187 268 191S327 188 360 191V245H0Z',fill:soil});
 add(svg,'path',{d:'M0 202Q54 197 98 202T190 201T278 203T360 200V245H0Z',fill:'#8e8067',opacity:.12});
 add(svg,'path',{d:'M0 193C48 188 85 194 125 191S217 187 268 191S327 188 360 191',fill:'none',stroke:'#9d9076','stroke-width':.8});
 for(let i=0;i<25;i++){const x=9+i*14,y=206+(i*13)%31;add(svg,'path',{d:'M'+x+' '+y+'q3 -1 6 0',stroke:'#736b59','stroke-width':.65,opacity:.2,fill:'none'});}
 add(svg,'ellipse',{cx:180,cy:194,rx:48,ry:4,fill:'#5c533d',opacity:.13});
 const roots=add(svg,'g',{fill:'none',stroke:'#877151','stroke-linecap':'round','stroke-linejoin':'round'});
 add(roots,'path',{d:'M180 190C179 203 183 213 172 239', 'stroke-width':2.2});
 const rootPaths=['M180 200C167 205 149 207 143 226','M180 209C192 211 209 222 211 238','M176 219Q165 226 161 237','M165 207Q151 217 151 234','M193 214Q204 215 220 225','M171 229Q165 233 166 241','M151 217Q138 219 133 232','M207 228Q221 230 225 240'];
 for(let i=0;i<(breadth===4?4:6);i++)add(roots,'path',{d:rootPaths[i],'stroke-width':i<2?1.35:.65,opacity:i<2?.92:.72});
 if(breadth===9){for(const d of [rootPaths[6],rootPaths[7],'M169 202C153 200 126 210 116 224','M191 207C211 207 235 215 243 229','M136 212Q126 219 127 238','M228 219Q233 231 231 240'])add(roots,'path',{d,'stroke-width':.95,opacity:.82});}
 // The stem is a tapered, gently curved silhouette with a subtle light edge.
 add(svg,'path',{d:'M177.5 193C182 153 170 117 177 83Q181 64 180 47L181.5 47Q183 65 179.5 84C174 119 185 155 182.3 193Z',fill:'#54764b',stroke:'#496b44','stroke-width':.5});
 add(svg,'path',{d:'M179 190C183 153 173 117 179 83Q182 64 181 49',fill:'none',stroke:'#a1b58b','stroke-width':.9,'stroke-linecap':'round',opacity:.8});
 // Alternate leaf positions, taper, asymmetry and secondary veins.
 const leafPositions=[177,165,150,137,123,110,96,84,72],angles=[-8,5,-12,7,-4,12,-10,3,-7],sizes=[1,.94,1.04,.89,.92,.78,.72,.62,.56],greens=['#75955c','#8ca875','#6f925e','#9bb382'];
 for(let i=0;i<breadth;i++){
  const y=leafPositions[i],x=179+Math.sin(y*.045)*2.1,sign=i%2?-1:1,len=(dry?41:wet?66:55)*sizes[i],width=(dry?9:wet?16:12)*(1-i*.035);
  const g=add(svg,'g',{transform:'translate('+x+' '+y+') scale('+sign+' 1) rotate('+angles[i]+')'});
  add(g,'path',{d:'M0 0Q5 -2 12 -5',stroke:'#638051','stroke-width':1.7,fill:'none','stroke-linecap':'round'});
  const blade='M9 -4 C'+(len*.29)+' '+(-width-6)+' '+(len*.72)+' '+(-width-11)+' '+len+' -19 C'+(len*.77)+' -7 '+(len*.43)+' 5 9 -4Z';
  add(g,'path',{d:blade,fill:greens[i%greens.length],stroke:'#58764d','stroke-width':.65,'stroke-linejoin':'round'});
  add(g,'path',{d:'M10 -4Q'+(len*.6)+' -10 '+len+' -19Q'+(len*.72)+' '+(-width-11)+' '+(len*.29)+' '+(-width-6)+' 10 -4Z',fill:'#d9e3b9',opacity:.22});
  add(g,'path',{d:'M9 -4Q'+(len*.60)+' -10 '+(len-2)+' -18',stroke:'#526f49','stroke-width':.72,fill:'none',opacity:.8});
  for(let j=1;j<=3;j++){const f=j/4,vx=9+(len-9)*f,vy=-4-14*f;add(g,'path',{d:'M'+vx+' '+vy+'q'+(len*.09)+' -4 '+(len*.12)+' '+(-width*.55)+'M'+vx+' '+vy+'q'+(len*.08)+' 3 '+(len*.12)+' '+(width*.31),fill:'none',stroke:'#55754d','stroke-width':.48,opacity:.55,'stroke-linecap':'round'});}
 }
 // Fine curved defensive structures, not a literal species character.
 for(let i=0;i<def;i++){const y=178-i*13,x=179+Math.sin(y*.045)*2.1,s=i%2?1:-1;add(svg,'path',{d:'M'+(x+s*1.6)+' '+y+'q'+(s*4)+' -2 '+(s*6)+' -8q'+(-s*1)+' 6 '+(-s*6)+' 11Z',fill:'#55774a',stroke:'#46653f','stroke-width':.4});}
 const flowerPoints=[];
 for(let i=0;i<flowers;i++){
  const x=180+(i-(flowers-1)/2)*20,y=36+(i%2)*12+Math.abs(i-(flowers-1)/2)*2.1;
  flowerPoints.push([x,y]);add(svg,'path',{d:'M179 82Q'+(178+(x-180)*.38)+' '+(65+i%2*4)+' '+x+' '+(y+3),stroke:'#668451','stroke-width':1.5,fill:'none','stroke-linecap':'round'});
 }
 for(const [i,[x,y]] of flowerPoints.entries()){
  const g=add(svg,'g',{transform:'translate('+x+' '+y+') rotate('+(i*17-12)+') scale('+(i%3===0?1:.87)+')'});
  add(g,'path',{d:'M-4 3Q0 9 4 3L0 1Z',fill:'#82945b'});
  for(let j=0;j<5;j++){
   const petal=add(g,'g',{transform:'rotate('+(j*72)+')'});
   add(petal,'path',{d:'M0 1C-5 -2 -5 -8 -1 -10C3 -12 6 -7 4 -3Q2 0 0 1Z',fill:j%2?'#f7efcf':'#f0e5b7',stroke:'#c8b87d','stroke-width':.42});
   add(petal,'path',{d:'M0 -1Q1 -5 0 -8',stroke:'#e0d1a0','stroke-width':.45,fill:'none'});
  }
  add(g,'circle',{r:3.6,fill:'#c3a45b',stroke:'#9b8142','stroke-width':.5});
  for(let j=0;j<6;j++)add(g,'circle',{cx:Math.cos(j*Math.PI/3)*2.1,cy:Math.sin(j*Math.PI/3)*2.1,r:.55,fill:'#967a3e'});
  add(g,'circle',{cx:-.7,cy:-.8,r:.65,fill:'#e8d59b'});
 }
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
