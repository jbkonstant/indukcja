/* Fizjologia: schematy własne (SVG) w stylu atlasu. */
(()=>{if(!window.FIZJO||!window.FIGS)return;
const K={ink:'#1f2a30',mute:'#5d6b73',line:'#3d4b54',red:'#c0392b',bg:'#f3f6f7',
 T:['#d8e8f8','#2f6fb0'],B:['#dcefd3','#4b8f35'],DC:['#fde3c6','#cf7a26'],M:['#f7d9d2','#b9533f'],N:['#ece0f5','#8257a8'],E:['#fbd9e6','#b44c79'],
 P:['#e5e1f7','#5b4fa8'],NK:['#d6f0ee','#2c8c84'],TU:['#efd2df','#9b3f6d'],BAC:['#e3edbf','#6f8a1e'],R:['#f5c9c3','#b23a2c'],G:['#e9ecee','#7b8890'],
 H:['#f0a46d','#b8612a'],L:['#f6d66b','#b8931c'],Y:'#e8a33d'};
const f1=n=>+n.toFixed(1);
const sv=(w,h,b)=>`<svg class="il fig tb" viewBox="0 0 ${w} ${h}" role="img" style="font-family:'Plus Jakarta Sans',system-ui,sans-serif">${b}</svg>`;
/* tekst: o = {s:rozmiar, a:wyrównanie, w:grubość, c:kolor} */
const t=(x,y,s,o={})=>`<text x="${f1(+x)}" y="${f1(+y)}" font-size="${o.s||10.5}" fill="${o.c||K.ink}" font-weight="${o.w||500}" text-anchor="${o.a||'middle'}"${o.it?' font-style="italic"':''}>${s}</text>`;
const tl=(x,y,ls,o={})=>ls.map((l,i)=>t(x,y+i*((o.s||10.5)*1.25),l,i&&o.w2?Object.assign({},o,{w:o.w2}):o)).join('');
const P=(d,c=K.line,w=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const F=(d,f,s,w=1.2)=>`<path d="${d}" fill="${f}" stroke="${s||'none'}" stroke-width="${w}" stroke-linejoin="round"/>`;
const C=(x,y,r,f,s,w=1.4)=>`<circle cx="${f1(+x)}" cy="${f1(+y)}" r="${r}" fill="${f}" stroke="${s||'none'}" stroke-width="${w}"/>`;
const E=(x,y,rx,ry,f,s,w=1.4,rot=0)=>`<ellipse cx="${f1(+x)}" cy="${f1(+y)}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s||'none'}" stroke-width="${w}"${rot?` transform="rotate(${rot} ${x} ${y})"`:''}/>`;
const R=(x,y,w,h,f,s,r=6,sw=1.2)=>`<rect x="${f1(+x)}" y="${f1(+y)}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s||'none'}" stroke-width="${sw}"/>`;
/* strzałka; c – kolor, k – wygięcie (przesunięcie punktu kontrolnego) */
const A=(x1,y1,x2,y2,c=K.line,k=0,w=1.6)=>{const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,cx=mx-dy/l*k,cy=my+dx/l*k;
 const an=Math.atan2(y2-cy,x2-cx),L=7,W=3.6,bx=x2-L*Math.cos(an),by=y2-L*Math.sin(an);
 return P(k?`M${f1(x1)} ${f1(y1)}Q${f1(cx)} ${f1(cy)} ${f1(bx)} ${f1(by)}`:`M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}`,c,w)+F(`M${f1(x2)} ${f1(y2)}L${f1(bx-W*Math.sin(an))} ${f1(by+W*Math.cos(an))}L${f1(bx+W*Math.sin(an))} ${f1(by-W*Math.cos(an))}Z`,c)};
const I=(x1,y1,x2,y2,c=K.red)=>{const an=Math.atan2(y2-y1,x2-x1),px=-Math.sin(an)*6,py=Math.cos(an)*6;return P(`M${x1} ${y1}L${x2} ${y2}`,c,2)+P(`M${f1(x2+px)} ${f1(y2+py)}L${f1(x2-px)} ${f1(y2-py)}`,c,2.6)};
/* odnośnik: linia od punktu do opisu */
const lead=(x1,y1,x2,y2,ls,a='start',o={})=>P(`M${x1} ${y1}L${x2} ${y2}`,K.mute,.9)+C(x1,y1,1.6,K.mute)+tl(x2+(a==='start'?3:a==='end'?-3:0),y2+(o.dy!=null?o.dy:3.5),[].concat(ls),Object.assign({a,s:10},o));
const num=(x,y,n,f=K.ink)=>C(x,y,7.5,f)+t(x,y+3.6,n,{s:9.5,c:'#fff',w:700});
const panel=(x,y,w,h,l,ti)=>R(x,y,w,h,K.bg,null,10)+(l?C(x+13,y+13,8,K.ink)+t(x+13,y+16.5,l,{s:10,c:'#fff',w:700}):'')+(ti?t(x+(l?26:10),y+17,ti,{s:11,a:'start',w:700}):'');
const box=(x,y,w,h,col,ls,o={})=>R(x,y,w,h,col[0],col[1],7,1.3)+tl(x+w/2,y+h/2-((ls.length-1)*((o.s||10.5)*1.25))/2+(o.s||10.5)*.36,ls,Object.assign({s:10.5,w:700,w2:500},o));
/* ---------- ikony komórek ---------- */
const cell={
 T:(x,y,r=18,lab)=>C(x,y,r,K.T[0],K.T[1])+C(x,y,r*.62,'#a9c8ea')+(lab?t(x,y+3.5,lab,{s:9.5,w:700,c:K.T[1]}):''),
 B:(x,y,r=18,lab)=>C(x,y,r,K.B[0],K.B[1])+C(x,y,r*.62,'#b5dca6')+(lab?t(x,y+3.5,lab,{s:9.5,w:700,c:K.B[1]}):''),
 NK:(x,y,r=18,lab)=>C(x,y,r,K.NK[0],K.NK[1])+C(x-r*.1,y,r*.55,'#9fd8d2')+[[.45,-.45],[.55,.25],[-.2,.6]].map(([a,b])=>C(x+a*r,y+b*r,1.8,K.NK[1])).join('')+(lab?t(x,y+r+11,lab,{s:9.5}):''),
 P:(x,y,r=18)=>E(x,y,r*1.2,r*.9,K.P[0],K.P[1])+C(x-r*.5,y,r*.45,'#b9b1e6')+P(`M${x} ${y-r*.5}q${r*.3} ${r*.5} 0 ${r}M${x+r*.35} ${y-r*.45}q${r*.3} ${r*.45} 0 ${r*.9}`,K.P[1],1),
 N:(x,y,r=18)=>C(x,y,r,K.N[0],K.N[1])+[[-.35,-.2],[.05,-.38],[.36,-.05],[.05,.3]].map(([a,b])=>C(x+a*r,y+b*r,r*.22,'#b597d1')).join('')+P(`M${x-r*.35} ${y-r*.2}L${x+.05*r} ${y-.38*r}L${x+.36*r} ${y-.05*r}L${x+.05*r} ${y+.3*r}`,'#b597d1',r*.12),
 E:(x,y,r=18)=>C(x,y,r,K.E[0],K.E[1])+C(x-r*.35,y,r*.26,'#d58aab')+C(x+r*.35,y,r*.26,'#d58aab')+[[0,-.6],[.2,.55],[-.2,.55],[.6,-.4],[-.6,-.4]].map(([a,b])=>C(x+a*r,y+b*r,1.8,'#c0567f')).join(''),
 BA:(x,y,r=18)=>C(x,y,r,'#e2e0f2','#5c5a9c')+[[-.4,-.4],[.3,-.5],[.5,.2],[-.5,.3],[0,.55],[.1,-.1],[-.15,.15]].map(([a,b])=>C(x+a*r,y+b*r,2.4,'#5c5a9c')).join(''),
 MAST:(x,y,r=22)=>C(x,y,r,'#f5e6c8','#b07d26')+C(x,y,r*.38,'#e0c28a')+[...Array(12)].map((_,i)=>{const an=i*.52+.3,rr=r*(.58+.18*(i%2));return C(x+rr*Math.cos(an),y+rr*Math.sin(an),2.2,'#8a5a14')}).join(''),
 M:(x,y,r=22)=>F(`M${x-r} ${y}C${x-r} ${y-r*.9} ${x-r*.2} ${y-r*1.1} ${x+r*.4} ${y-r*.9}C${x+r*1.1} ${y-r*.7} ${x+r*1.05} ${y+r*.2} ${x+r*.8} ${y+r*.6}C${x+r*.5} ${y+r*1.1} ${x-r*.3} ${y+r} ${x-r*.7} ${y+r*.7}C${x-r*1.1} ${y+r*.4} ${x-r} ${y+r*.2} ${x-r} ${y}Z`,K.M[0],K.M[1],1.4)
  +F(`M${x-r*.35} ${y-r*.3}c${r*.3} ${-r*.2} ${r*.6} ${-r*.1} ${r*.55} ${r*.15}c${-r*.05} ${r*.15} ${-r*.25} ${r*.1} ${-r*.25} ${r*.3}c0 ${r*.2} ${-r*.35} ${r*.25} ${-r*.45} ${r*.05}c${-r*.1} ${-r*.2} 0 ${-r*.35} ${r*.15} ${-r*.5}Z`,'#e3a597'),
 DC:(x,y,r=18)=>{let d='';for(let i=0;i<7;i++){const an=i*2*Math.PI/7+.3,l=r*(1.7+.25*(i%3)),bx=x+r*.8*Math.cos(an),by=y+r*.8*Math.sin(an),ex=x+l*Math.cos(an+.12),ey=y+l*Math.sin(an+.12);d+=`M${f1(bx-4*Math.sin(an))} ${f1(by+4*Math.cos(an))}Q${f1((bx+ex)/2)} ${f1((by+ey)/2)} ${f1(ex)} ${f1(ey)}Q${f1((bx+ex)/2+3)} ${f1((by+ey)/2-2)} ${f1(bx+4*Math.sin(an))} ${f1(by-4*Math.cos(an))}Z`}
  return F(d,K.DC[0],K.DC[1],1.2)+C(x,y,r,K.DC[0],K.DC[1])+F(`M${x-r*.45} ${y-r*.1}c0 ${-r*.4} ${r*.6} ${-r*.5} ${r*.75} ${-r*.1}c${r*.1} ${r*.3} ${-r*.2} ${r*.3} ${-r*.1} ${r*.55}c${-r*.2} ${r*.25} ${-r*.65} ${r*.15} ${-r*.65} ${-r*.45}Z`,'#f2bd86')},
 TU:(x,y,r=22)=>F(`M${x-r} ${y-r*.2}L${x-r*.5} ${y-r}L${x+r*.4} ${y-r*.9}L${x+r} ${y-r*.1}L${x+r*.7} ${y+r*.8}L${x-r*.3} ${y+r}L${x-r*.95} ${y+r*.5}Z`,K.TU[0],K.TU[1],1.4)+C(x,y,r*.48,'#d79bb8')+C(x+r*.1,y-r*.05,r*.14,'#9b3f6d'),
 RBC:(x,y,r=12)=>E(x,y,r,r*.92,'#f2b4ab','#b23a2c',1.2)+E(x,y,r*.45,r*.4,'#e88f84'),
 PLT:(x,y)=>[[-6,-3],[4,-5],[0,5],[8,3]].map(([a,b])=>E(x+a,y+b,3.6,2.4,'#f3d0a4','#b9822f',1)).join(''),
 BAC:(x,y,s=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${R(-12,-6,24,12,K.BAC[0],K.BAC[1],6,1.3)}${P('M-6 0h12',K.BAC[1],1)}</g>`,
 VIR:(x,y,r=6)=>[...Array(8)].map((_,i)=>{const an=i*Math.PI/4;return P(`M${f1(x+r*Math.cos(an))} ${f1(y+r*Math.sin(an))}L${f1(x+(r+3.5)*Math.cos(an))} ${f1(y+(r+3.5)*Math.sin(an))}`,'#7a2f8f',1.3)}).join('')+C(x,y,r,'#e3c4ee','#7a2f8f',1.2)
};
/* przeciwciało: ramiona z łańcuchem ciężkim (pomarańczowy) i lekkim (żółty); s – skala, r – obrót */
const AB=(x,y,s=1,r=0,hc=K.H[1],lc=K.L[1])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M-1.6 14V0L-10 -10M1.6 14V0L10 -10',hc,2.4)}${P('M-13.5 -7.5L-7 -1M13.5 -7.5L7 -1',lc,2.4)}</g>`;
const antigen=(x,y,c=K.red,r=4.5)=>`<polygon points="${[0,1,2,3,4].map(i=>{const an=-Math.PI/2+i*2*Math.PI/5;return f1(x+r*Math.cos(an))+','+f1(y+r*Math.sin(an))}).join(' ')}" fill="${c}"/>`;
const legend=(x,y,items,o={})=>items.map(([col,l],i)=>{const yy=y+i*(o.dy||15),xx=x;return R(xx,yy-8,10,10,col[0]||col,col[1]||'none',2,1)+t(xx+15,yy+.5,l,{a:'start',s:o.s||10})}).join('');
const SRC='Schemat własny na podstawie podręczników fizjologii (Konturek; Guyton i Hall; Boron i Boulpaep)';
const S={},T={};
/* 1. neuron */
T.z_neuron=['Neuron i jego cztery strefy','Informacja płynie od dendrytów przez ciało komórki do wzgórka aksonu, gdzie powstaje potencjał czynnościowy, a dalej aksonem do zakończeń. Mielinę tworzą w OUN oligodendrocyty, w nerwach obwodowych komórki Schwanna.'];
S.z_neuron=sv(400,230,(()=>{let o='';
 [[70,60,24,40],[60,150,30,178],[40,100,12,96],[110,40,118,14],[120,170,140,206]].forEach(([x1,y1,x2,y2])=>{o+=P(`M92 105L${x1} ${y1}L${x2} ${y2}`,'#b8931c',3)});
 o+=C(92,105,26,'#fff3c4','#b8931c',1.6)+C(92,105,10,'#e8c86a');
 o+=F('M116 98L140 100L140 110L116 112Z','#f6d66b','#b8931c');
 o+=P('M140 105H350',K.line,3);[0,1,2,3].forEach(i=>{o+=R(150+i*50,94,42,22,'#fde3c6','#cf7a26',11,1.2)});[192,242,292].forEach(x=>o+=C(x+4,105,2.6,K.red));
 [[350,105,380,80],[350,105,386,105],[350,105,380,130]].forEach(([a,b,c,d])=>{o+=P(`M${a} ${b}L${c} ${d}`,K.line,2)+C(c,d,6,'#d8e8f8','#2f6fb0',1.2)});
 o+=tl(60,26,['1 wejście','dendryty, ciało'],{s:9.5,w:700,w2:500,a:'start'}).replace(/x="60"/g,'x="4"');
 o+=lead(128,112,128,150,['2 integracja','wzgórek aksonu'],'middle',{s:9.5,dy:12,w:700,w2:500});
 o+=lead(220,116,220,150,['3 przewodzenie: akson','osłonka mielinowa'],'middle',{s:9.5,dy:12,w:700,w2:500});
 o+=lead(246,105,262,64,'przewężenie Ranviera','start',{s:9.3});
 o+=lead(380,130,360,170,['4 wyjście','zakończenia'],'middle',{s:9.5,dy:12,w:700,w2:500});
 o+=legend(10,206,[[['#fde3c6','#cf7a26'],'mielina (OUN: oligodendrocyt, obwód: komórka Schwanna)'],[[K.red,K.red],'kanały Na⁺ skupione w przewężeniach']],{s:9.3});
 return o})());
/* 2. synapsa */
T.z_synapse=['Synapsa chemiczna – kolejność zdarzeń','Potencjał czynnościowy otwiera kanały wapniowe, wapń wywołuje fuzję pęcherzyków (SNARE), przekaźnik wiąże receptory błony postsynaptycznej, a następnie jest rozkładany lub wychwytywany zwrotnie.'];
S.z_synapse=sv(400,240,(()=>{let o='';
 o+=A(149,2,149,22,K.line,0,1.6)+R(30,24,238,96,'#d8e8f8','#2f6fb0',14,1.6)+t(149,42,'zakończenie presynaptyczne',{s:10,w:700,c:K.T[1]});
 [[70,70],[112,88],[150,64],[192,86],[232,68]].forEach(([x,y])=>{o+=C(x,y,12,'#e5e1f7','#5b4fa8',1.2)+[[-4,0],[0,-4],[4,2]].map(([a,b])=>C(x+a,y+b,1.8,'#5b4fa8')).join('')});
 o+=F('M138 120A12 12 0 0 1 162 120Z','#e5e1f7','#5b4fa8',1.2);
 [[60,114],[96,114]].forEach(([x,y])=>o+=R(x-7,y,14,12,'#fde3c6','#cf7a26',2,1.2));[[60,104],[66,98],[96,102]].forEach(([x,y])=>o+=C(x,y,2.2,'#e8a33d'));
 o+=R(244,114,14,12,'#eadff5','#7d3c98',2,1.2)+A(236,138,248,126,'#7d3c98',0,1.1);
 [[140,132],[150,140],[160,130],[172,138],[130,141],[184,132]].forEach(([x,y])=>o+=C(x,y,2.4,'#5b4fa8'));
 o+=R(206,132,16,9,'#fff3c4','#b8931c',2,1);
 o+=R(20,152,258,66,'#f5c9c3','#b23a2c',6,1.6);[130,160,190].forEach(x=>o+=R(x-7,146,14,12,'#dcefd3','#4b8f35',2,1.2));
 o+=t(149,206,'błona postsynaptyczna',{s:10,w:700,c:K.R[1]});
 o+=num(166,12,'1')+num(42,138,'2')+num(176,108,'3')+num(160,178,'4')+num(214,152,'5')+num(278,100,'6');
 [['1',['potencjał','czynnościowy']],['2',['kanały Ca²⁺,','napływ Ca²⁺']],['3',['SNARE →','egzocytoza']],['4',['receptory →','EPSP / IPSP']],['5',['rozkład','(np. AChE)']],['6',['wychwyt','zwrotny']]].forEach(([n,l],i)=>{const y=30+i*36;o+=num(304,y,n)+tl(316,y+3.5,l,{s:9.3,a:'start'})});
 return o})());
/* 3. sarkomer */
T.z_sarc=['Sarkomer w rozkurczu i w skurczu','W skurczu filamenty się nie skracają – wsuwają się między siebie. Prążek A (długość miozyny) pozostaje stały, a prążek I i strefa H się skracają, linie Z zbliżają się do siebie.'];
S.z_sarc=sv(400,250,(()=>{let o='';const sm=(y,half,lab)=>{let g='';g+=t(8,y-30,lab,{s:10.5,w:700,a:'start'});
  [200-half,200+half].forEach(x=>{g+=P(`M${x} ${y-26}V${y+26}`,K.G[1],3)+t(x,y+40,'Z',{s:9.5,w:700})});g+=P(`M200 ${y-24}V${y+24}`,K.G[1],1,'stroke-dasharray="3 3"')+t(200,y+40,'M',{s:9.5,w:700});
  for(const yy of [y-18,y,y+18])for(const sg of [-1,1]){const zx=200+sg*half;g+=P(`M${zx} ${yy}L${zx-sg*95} ${yy}`,K.R[1],2.4)}
  for(const yy of [y-9,y+9]){g+=P(`M120 ${yy}H280`,K.T[1],5);for(let k=-7;k<=7;k++){if(!k)continue;const hx=200+k*11;g+=P(`M${hx} ${yy}l${k>0?5:-5} ${k%2?-5:5}`,K.T[1],1.6)}}
  const a1=120,a2=280;g+=P(`M${a1} ${y+52}H${a2}`,K.DC[1],1.4)+t(200,y+64,'prążek A (stały)',{s:9,c:K.DC[1]});
  g+=P(`M${200-half} ${y+52}H${a1}M${a2} ${y+52}H${200+half}`,K.mute,1.2,'stroke-dasharray="3 2"');if(half>95)g+=t((200-half+a1)/2,y+64,'I',{s:9,c:K.mute})+t(200,y-32,'strefa H',{s:9,c:K.mute});return g};
 o+=sm(50,112,'Rozkurcz')+sm(170,92,'Skurcz');
 o+=legend(300,14,[[K.R,'aktyna (cienkie)'],[K.T,'miozyna (grube)']],{s:9.3});
 return o})());
/* 4. drogi czuciowe */
T.z_paths=['Dwie główne drogi czucia i miejsce ich skrzyżowania','Dotyk, wibracja i czucie ułożenia biegną po tej samej stronie rdzenia w sznurach tylnych i krzyżują się dopiero w rdzeniu przedłużonym. Ból i temperatura krzyżują się od razu na poziomie wejścia do rdzenia. Dlatego połowicze uszkodzenie rdzenia daje rozszczepienie czucia.'];
S.z_paths=sv(400,330,(()=>{let o='';const lv=[['kora czuciowa',30],['wzgórze',84],['rdzeń przedłużony',150],['rdzeń kręgowy',236]];
 lv.forEach(([l,y])=>{o+=R(0,y-16,400,32,K.bg,null,6)+t(8,y+4,l,{s:9.5,w:700,a:'start',c:K.mute})});
 o+=P('M60 270C60 240 170 240 180 236C184 200 182 170 184 152C200 146 214 150 222 140C228 110 226 96 222 86C226 60 230 44 230 32',K.T[1],2.6);
 o+=P('M340 270C340 252 250 250 232 240C214 236 214 230 210 226C206 190 208 120 214 90C216 60 212 42 214 32',K.R[1],2.6,'stroke-dasharray="6 3"');
 o+=C(60,272,6,K.T[1])+C(340,272,6,K.R[1])+t(60,292,'dotyk, wibracja (prawa)',{s:9})+t(340,292,'ból, temperatura (lewa)',{s:9});
 o+=lead(186,156,290,176,['sznury tylne:','skrzyżowanie tu'],'start',{s:9,c:K.T[1]});
 o+=lead(216,236,282,222,['rdzeniowo-wzgórzowa:','skrzyżowanie od razu'],'start',{s:9,c:K.R[1]});
 o+=legend(10,312,[[K.T,'sznury tylne – wstęga przyśrodkowa']],{s:9.3})+legend(215,312,[[K.R,'rdzeniowo-wzgórzowa boczna']],{s:9.3});
 return o})());
/* 5. hierarchia ruchu */
T.z_motor=['Hierarchia sterowania ruchem','Kora planuje i wykonuje ruch, pień mózgu i rdzeń utrzymują postawę i odruchy. Jądra podstawne (wybór i uruchomienie ruchu) i móżdżek (koordynacja) nie mają bezpośrednich połączeń z rdzeniem – działają przez pętle zwrotne do kory przez wzgórze.'];
S.z_motor=sv(400,280,(()=>{let o='';
 const b=(x,y,w,l,col,s)=>box(x,y,w,38,col,l,{s:s||10});
 o+=b(120,8,160,['kora przedczołowa','decyzja, cel'],K.G)+A(200,46,200,62);
 o+=b(120,62,160,['kora przedruchowa i SMA','plan ruchu'],K.T)+A(200,100,200,116);
 o+=b(120,116,160,['kora ruchowa (pole 4)','wykonanie'],K.T)+A(200,154,200,170);
 o+=b(120,170,160,['pień mózgu','postawa, równowaga'],K.P)+A(200,208,200,224);
 o+=b(120,224,160,['rdzeń kręgowy','motoneurony, odruchy'],K.R)+A(200,262,200,278);
 o+=b(6,96,100,['jądra podstawne','wybór ruchu'],K.DC)+b(294,96,100,['móżdżek','koordynacja'],K.B);
 o+=A(120,80,70,96,K.DC[1],8)+A(70,134,120,138,K.DC[1],8)+A(280,80,330,96,K.B[1],-8)+A(330,134,280,138,K.B[1],-8);
 o+=t(56,160,'pętla przez wzgórze',{s:8.8,c:K.DC[1]})+t(344,160,'pętla przez wzgórze',{s:8.8,c:K.B[1]})+A(344,176,280,200,K.B[1],-10,1.2)+t(364,200,'proprioceptory',{s:8.8,c:K.mute});
 return o})());
/* 6. AUN */
T.z_aunpath=['Drogi współczulne i przywspółczulne – przekaźniki i receptory','W obu częściach neuron przedzwojowy wydziela acetylocholinę na receptory nikotynowe. Różnią się neuronem zazwojowym: współczulny wydziela noradrenalinę (wyjątek – gruczoły potowe), przywspółczulny – acetylocholinę na receptory muskarynowe. Rdzeń nadnerczy działa jak zwój i wydziela adrenalinę do krwi.'];
S.z_aunpath=sv(400,300,(()=>{let o='';const row=(y,lab,l1,l2,tx,rc,col,note)=>{o+=t(8,y-26,lab,{s:10.5,w:700,a:'start',c:col[1]});o+=R(8,y-12,46,24,K.bg,'#c9d3d8',6,1)+t(31,y+4,'OUN',{s:9,w:700});
  o+=P(`M54 ${y}H${54+l1}`,col[1],2.6)+C(54+l1+8,y,8,col[0],col[1],1.3)+t(54+l1/2,y-6,'ACh → N',{s:8.5,c:K.mute});
  o+=P(`M${70+l1} ${y}H${70+l1+l2}`,col[1],2.6,'stroke-dasharray="6 3"')+R(70+l1+l2,y-14,60,28,'#fff','#7b8890',8,1.2)+t(100+l1+l2,y+4,'narząd',{s:9,w:700});
  o+=t(70+l1+l2/2,y-6,tx+' → '+rc,{s:8.5,c:K.mute})+(note?t(8,y+26,note,{s:8.8,a:'start',c:K.mute}):'')};
 row(40,'Współczulny','krótkie','',0,0,K.DC);
 o='';row(40,'Współczulny',40,170,'NA','α, β',K.DC,'zwój blisko rdzenia (pień współczulny)');row(116,'Przywspółczulny',170,40,'ACh','M',K.T,'zwój przy narządzie lub w jego ścianie');
 row(192,'Gruczoły potowe',40,170,'ACh','M3',K.DC,'wyjątek: współczulne, ale cholinergiczne');
 o+=t(8,246,'Rdzeń nadnerczy',{s:10.5,w:700,a:'start',c:K.DC[1]})+R(8,260,46,24,K.bg,'#c9d3d8',6,1)+t(31,276,'OUN',{s:9,w:700})+P('M54 272H110',K.DC[1],2.6)+R(110,256,70,32,'#fde3c6','#cf7a26',8,1.2)+t(145,276,'rdzeń nadn.',{s:8.5,w:700})+A(180,272,240,272,K.red)+t(300,276,'adrenalina do krwi',{s:9.5,w:700,c:K.red});
 return o})());
/* 7. oko */
T.z_eye=['Przekrój gałki ocznej','Najsilniej światło załamuje rogówka, soczewka dostraja ostrość (akomodacja). Ciecz wodnista powstaje w ciele rzęskowym i odpływa przez kąt przesączania i kanał Schlemma. Obraz pada na siatkówkę, najostrzej w dołku środkowym plamki.'];
S.z_eye=sv(400,250,(()=>{let o='';
 o+=E(210,125,120,105,'#f7fbfd','#7b8890',2)+P('M210 20A120 105 0 0 1 210 230',K.R[1],4)+P('M112 64A120 105 0 0 0 112 186','#b8931c',3);
 o+=P('M96 80Q70 125 96 170',K.T[1],4)+E(138,125,14,40,'#d8e8f8','#2f6fb0',1.6);
 o+=P('M112 80L124 92M112 170L124 158','#8c7a5b',5)+P('M124 92L132 102M124 158L132 148','#8c7a5b',1.2);
 o+=P('M60 110L96 110L138 118L326 125M60 140L96 140L138 132L326 125','#e8a33d',1.4);
 o+=C(328,125,4,K.red)+P('M326 160L360 190','#e8c86a',8);
 o+=lead(86,100,40,60,'rogówka','end',{s:9.5})+lead(138,160,120,214,'soczewka','middle',{s:9.5,dy:12})+lead(118,86,80,28,['ciało rzęskowe,','więzadełka'],'end',{s:9.5});
 o+=lead(106,120,60,176,['komora przednia','(ciecz wodnista)'],'end',{s:9.3,dy:12}).replace(/x2=/,'');
 o+=lead(300,60,330,20,'siatkówka','start',{s:9.5})+lead(328,125,360,110,['dołek','środkowy'],'start',{s:9.3})+lead(350,182,360,220,['tarcza n. II','(plamka ślepa)'],'start',{s:9.3,dy:12});
 o+=lead(220,150,230,200,'ciało szkliste','middle',{s:9.3,dy:12});
 return o})()).replace('viewBox="0 0 400 250"','viewBox="-46 0 486 250"');
/* 8. układ przewodzący */
T.z_conduct=['Układ bodźcoprzewodzący serca i kształt potencjałów','Węzeł zatokowy ma najszybszą spontaniczną depolaryzację i narzuca rytm. W węźle przedsionkowo-komorowym przewodzenie zwalnia, w układzie Hisa–Purkinjego jest najszybsze. Potencjały węzłowe wznoszą się łagodnie (Ca²⁺), komorowe – gwałtownie (Na⁺) z długim plateau.'];
S.z_conduct=sv(400,300,(()=>{let o='';
 o+=F('M90 60Q60 90 70 150Q80 230 160 280Q220 250 240 190Q260 120 220 70Q170 30 120 40Z','#fbe5e1','#b23a2c',1.6);
 o+=C(104,70,8,'#fff3c4','#b8931c')+C(148,144,7,'#fff3c4','#b8931c');
 o+=P('M104 70Q124 110 148 144',K.DC[1],2)+P('M104 70Q160 64 200 80',K.DC[1],1.6,'stroke-dasharray="4 3"');
 o+=P('M148 144L158 170',K.T[1],3.4)+P('M158 170Q140 210 150 256M158 170Q196 200 208 240',K.T[1],2.6);
 o+=P('M150 256q-10 10 -20 4M150 256q6 12 18 8M208 240q-4 14 -18 18M208 240q14 0 20 -12',K.T[1],1.4);
 const ap=(x,y,ty)=>{const w=90,h=36;let d;if(ty==='n')d=`M${x} ${y+h*.6}Q${x+30} ${y+h*.35} ${x+38} ${y+h*.2}L${x+46} ${y}Q${x+60} ${y+h*.2} ${x+66} ${y+h*.6}Q${x+80} ${y+h*.4} ${x+w} ${y+h*.2}`;else d=`M${x} ${y+h}L${x+8} ${y+h}L${x+10} ${y}L${x+14} ${y+6}L${x+50} ${y+10}L${x+62} ${y+h}L${x+w} ${y+h}`;return R(x-6,y-10,w+12,h+18,'#fff','#dfe6e9',6,1)+P(d,ty==='n'?K.DC[1]:K.R[1],2)};
 o+=ap(290,20,'n')+lead(104,70,284,34,'','start')+t(335,72,'węzeł SA · 60–100/min',{s:9,w:700});
 o+=ap(290,100,'n')+lead(148,144,284,114,'','start')+t(335,152,'węzeł AV · 40–60/min',{s:9,w:700});
 o+=ap(290,190,'v')+lead(206,236,284,206,'','start')+t(335,242,'Purkinje / komora',{s:9,w:700});
 o+=t(335,256,'20–40/min',{s:9,c:K.mute});
 o+=lead(160,72,150,18,'pęczek Bachmanna','middle',{s:9,dy:-4})+lead(156,166,60,200,['pęczek Hisa,','odnogi'],'end',{s:9});
 return o})());
/* 9. EKG */
T.z_ecgwave=['Prawidłowy zespół EKG z odcinkami i odstępami','Załamek P to depolaryzacja przedsionków, zespół QRS – komór, załamek T – repolaryzacja komór. Odstęp PQ obejmuje głównie opóźnienie w węźle AV, odstęp QT – cały potencjał czynnościowy komór.'];
S.z_ecgwave=sv(400,250,(()=>{let o='';for(let x=10;x<=390;x+=10)o+=P(`M${x} 10V190`,x%50===10?'#f3b9b0':'#fbe2de',x%50===10?1:.6);for(let y=10;y<=190;y+=10)o+=P(`M10 ${y}H390`,y%50===10?'#f3b9b0':'#fbe2de',y%50===10?1:.6);
 const b=140;o+=P(`M10 ${b}H60Q75 ${b-22} 90 ${b}H125L132 ${b+10}L146 ${b-100}L156 ${b+28}L164 ${b}H200Q235 ${b-45} 265 ${b}H300Q310 ${b-10} 320 ${b}H390`,'#1f2a30',2.2);
 o+=t(75,b-30,'P',{s:12,w:700})+t(132,b+24,'Q',{s:11,w:700})+t(146,b-106,'R',{s:12,w:700})+t(160,b+40,'S',{s:11,w:700})+t(232,b-50,'T',{s:12,w:700})+t(310,b-16,'U',{s:10,c:K.mute});
 const br=(x1,x2,y,l,c)=>P(`M${x1} ${y}H${x2}M${x1} ${y-4}V${y+4}M${x2} ${y-4}V${y+4}`,c,1.4)+t((x1+x2)/2,y+13,l,{s:9.3,w:700,c});
 o+=br(60,125,176,'PQ 0,12–0,20 s',K.T[1])+br(125,164,206,'QRS ≤ 0,10 s',K.R[1])+br(125,265,230,'QT',K.P[1])+br(164,200,160,'ST',K.B[1]);
 o+=t(360,30,'1 mm = 0,04 s',{s:9,c:K.mute})+t(360,42,'10 mm = 1 mV',{s:9,c:K.mute});
 return o})());
/* 10. Wiggers */
T.z_wiggers=['Cykl pracy serca (diagram Wiggersa)','Zastawki otwierają się i zamykają tam, gdzie krzyżują się ciśnienia. I ton – zamknięcie zastawki mitralnej na początku skurczu izowolumetrycznego, II ton – zamknięcie aortalnej na początku rozkurczu izowolumetrycznego. Objętość stała w obu fazach izowolumetrycznych.'];
S.z_wiggers=sv(400,330,(()=>{let o='';const x0=50,x1=390,X=f=>x0+f*(x1-x0);
 const ph=[[0,.07,'IVC'],[.07,.36,'wyrzut'],[.36,.45,'IVR'],[.45,1,'napełnianie']];ph.forEach(([a,b,l],i)=>{o+=R(X(a),8,X(b)-X(a),14,i%2?'#eef3f5':'#e3eaed',null,0)+t((X(a)+X(b))/2,19,l,{s:8.8,w:700})});
 [.07,.36,.45].forEach(f=>o+=P(`M${X(f)} 24V300`,K.mute,.8,'stroke-dasharray="3 3"'));
 const py=p=>150-p*1.0;
 o+=P(`M${X(0)} ${py(8)}L${X(.07)} ${py(80)}Q${X(.2)} ${py(128)} ${X(.36)} ${py(95)}L${X(.45)} ${py(5)}Q${X(.6)} ${py(2)} ${X(.85)} ${py(6)}L${X(.93)} ${py(10)}L${X(1)} ${py(8)}`,K.R[1],2.4);
 o+=P(`M${X(0)} ${py(80)}L${X(.07)} ${py(80)}Q${X(.2)} ${py(122)} ${X(.36)} ${py(98)}L${X(.38)} ${py(92)}L${X(.4)} ${py(96)}Q${X(.7)} ${py(86)} ${X(1)} ${py(80)}`,K.T[1],2,'stroke-dasharray="6 3"');
 o+=P(`M${X(0)} ${py(10)}Q${X(.2)} ${py(4)} ${X(.36)} ${py(14)}L${X(.45)} ${py(16)}Q${X(.6)} ${py(8)} ${X(.86)} ${py(8)}L${X(.92)} ${py(13)}L${X(1)} ${py(10)}`,K.P[1],1.8);
 o+=t(x0-6,py(120)+4,'120',{s:9,a:'end',c:K.mute})+t(x0-6,py(0)+4,'0',{s:9,a:'end',c:K.mute})+t(x0-6,py(60)+4,'mmHg',{s:8.5,a:'end',c:K.mute});
 o+=legend(56,166,[[K.R,'lewa komora'],[K.T,'aorta'],[K.P,'lewy przedsionek']],{s:9});
 const vy=v=>290-v*.7;o+=P(`M${X(0)} ${vy(120)}L${X(.07)} ${vy(120)}Q${X(.15)} ${vy(70)} ${X(.36)} ${vy(50)}L${X(.45)} ${vy(50)}Q${X(.52)} ${vy(100)} ${X(.65)} ${vy(108)}L${X(.85)} ${vy(112)}L${X(.93)} ${vy(120)}L${X(1)} ${vy(120)}`,K.B[1],2.2);
 o+=t(x0-6,vy(120)+4,'120 ml',{s:8.5,a:'end',c:K.mute})+t(x0-6,vy(50)+4,'50 ml',{s:8.5,a:'end',c:K.mute})+t(300,vy(112)-8,'objętość LK',{s:9,w:700,c:K.B[1]});
 o+=t(X(.07),316,'I ton',{s:9.5,w:700})+t(X(.36),316,'II ton',{s:9.5,w:700})+t(X(.9),316,'skurcz przedsionka',{s:8.8,c:K.mute});
 return o})());
/* 11. łożysko naczyniowe */
T.z_press=['Ciśnienie, prędkość i pole przekroju w łożysku naczyniowym','Największy spadek ciśnienia następuje w tętniczkach (naczynia oporowe). Prędkość przepływu jest odwrotnie proporcjonalna do całkowitego pola przekroju – najmniejsza w kapilarach, gdzie zachodzi wymiana.'];
S.z_press=sv(400,260,(()=>{let o='';const seg=['aorta','tętnice','tętniczki','kapilary','żyłki','żyły','ż. główne'],x=i=>50+i*54;
 seg.forEach((s,i)=>{o+=t(x(i),250,s,{s:9})});
 o+=P(`M${x(0)} 30L${x(0)+8} 20L${x(0)+16} 40L${x(0)+24} 22L${x(0)+32} 40L${x(1)} 30L${x(1)+20} 44L${x(2)} 58L${x(2)+30} 96L${x(3)} 104L${x(4)} 112L${x(5)} 116L${x(6)} 120`,K.R[1],2.4)+t(392,70,'ciśnienie',{s:10,w:700,a:'end',c:K.R[1]})+t(392,82,'od ~100 do ~0 mmHg',{s:9,a:'end',c:K.mute});
 o+=P(`M${x(0)} 150L${x(1)} 158L${x(2)} 180L${x(3)} 196L${x(4)} 186L${x(5)} 170L${x(6)} 156`,K.T[1],2.2)+t(10,146,'prędkość',{s:10,w:700,a:'start',c:K.T[1]});
 o+=P(`M${x(0)} 230L${x(1)} 226L${x(2)} 200L${x(3)} 150L${x(4)} 196L${x(5)} 222L${x(6)} 228`,K.B[1],2.2,'stroke-dasharray="6 3"')+t(300,160,'pole przekroju',{s:10,w:700,c:K.B[1]});
 o+=R(x(2)-22,8,44,232,'rgba(192,57,43,.06)',null,6)+t(x(2),72,'największy',{s:8.5,c:K.R[1]})+t(x(2),82,'spadek',{s:8.5,c:K.R[1]});
 return o})());
/* 12. RAA */
T.z_raa=['Układ renina–angiotensyna–aldosteron','Spadek perfuzji nerki, mało NaCl w plamce gęstej i pobudzenie β1 uwalniają reninę. Angiotensyna II obkurcza naczynia, zwiększa wydzielanie aldosteronu i ADH, wywołuje pragnienie – objętość i ciśnienie rosną. Leki działają na każdym etapie.'];
S.z_raa=sv(400,300,(()=>{let o='';const b=(x,y,w,l,c)=>box(x,y,w,34,c,l,{s:9.8});
 o+=b(4,8,180,['↓ ciśnienie perfuzji nerki,','↓ NaCl w plamce gęstej, β1'],K.G)+A(94,42,94,58);
 o+=b(34,58,120,['renina (nerka)'],K.DC)+A(154,75,200,75);o+=b(202,58,190,['angiotensynogen → angiotensyna I'],K.G)+A(296,92,296,108);
 o+=b(202,108,190,['ACE (płuca) → angiotensyna II'],K.R)+A(296,142,296,158);
 o+=[[['skurcz','tętniczek'],8],[['aldosteron','→ Na⁺ i woda'],104],[['ADH,','pragnienie'],200],[['skurcz t.','odprowadzającej'],296]].map(([l,x])=>A(296,160,x+46,186,K.R[1],0,1.2)+box(x,188,92,40,K.R,l,{s:8.8,w:600,w2:600})).join('');
 o+=A(200,232,200,252)+box(120,254,160,34,K.B,['↑ objętość i ciśnienie'],{s:10});
 o+=t(160,68,'',{})+tl(8,118,['leki:','aliskiren (renina)','ACE-I: -pryle','sartany: AT1','spironolakton'],{s:9,a:'start',c:K.red,w:700,w2:500});
 return o})());
/* 13. krążenie wieńcowe */
T.z_coron=['Fazowy przepływ wieńcowy','W lewej tętnicy wieńcowej krew płynie głównie w rozkurczu, bo w skurczu mięsień lewej komory uciska naczynia śródścienne. W prawej tętnicy wieńcowej przepływ jest bardziej wyrównany. Tachykardia skraca rozkurcz i zmniejsza dopływ do lewej komory.'];
S.z_coron=sv(400,220,(()=>{let o='';const x0=40,x1=390,X=f=>x0+f*(x1-x0);o+=R(X(0),10,X(.35)-X(0),190,'#eef3f5',null,0)+t(X(.17),24,'skurcz',{s:9.5,w:700})+t(X(.67),24,'rozkurcz',{s:9.5,w:700});
 o+=P(`M${x0} 180H390`,K.mute,1);o+=P(`M${X(0)} 150L${X(.05)} 120L${X(.1)} 178L${X(.33)} 160L${X(.38)} 70Q${X(.5)} 60 ${X(.7)} 96Q${X(.9)} 120 ${X(1)} 130`,K.R[1],2.4)+t(X(.6),56,'lewa tętnica wieńcowa',{s:9.5,w:700,c:K.R[1]});
 o+=P(`M${X(0)} 140L${X(.1)} 110Q${X(.25)} 104 ${X(.35)} 116L${X(.45)} 106Q${X(.7)} 116 ${X(1)} 134`,K.T[1],2.2,'stroke-dasharray="6 3"')+t(X(.82),146,'prawa',{s:9.5,w:700,c:K.T[1]});
 o+=t(x0+4,44,'przepływ',{s:9,a:'start',c:K.mute})+t(215,212,'czas (jeden cykl)',{s:9,c:K.mute});
 return o})());
/* 14. wymiana gazowa */
T.z_gas=['Ciśnienia parcjalne O₂ i CO₂ w drodze z powietrza do tkanek','Gazy płyną zawsze od wyższego do niższego ciśnienia parcjalnego. Wymiana w płucach kończy się w ok. ⅓ czasu przejścia krwinki przez kapilarę, co daje zapas przy wysiłku.'];
S.z_gas=sv(400,220,(()=>{let o='';const st=[['powietrze','160','0,3'],['pęcherzyk','100','40'],['krew tętnicza','95','40'],['tkanka','~20–40','~46+'],['krew żylna','40','46']],x=i=>44+i*78;
 st.forEach(([l,o2,co2],i)=>{o+=R(x(i)-36,60,72,90,i===1?'#eef6fa':i===3?'#fbe5e1':'#fff','#c9d3d8',10,1.2)+t(x(i),80,l,{s:9.3,w:700})+t(x(i),108,'O₂ '+o2,{s:10,w:700,c:K.R[1]})+t(x(i),130,'CO₂ '+co2,{s:10,w:700,c:K.T[1]})});
 for(let i=0;i<4;i++)o+=A(x(i)+36,90,x(i+1)-36,90,K.R[1],0,1.3);for(let i=4;i>0;i--)if(i!==1)o+=A(x(i)-36,140,x(i-1)+36,140,K.T[1],0,1.3);
 o+=t(200,30,'mmHg',{s:9.5,c:K.mute})+t(200,180,'O₂ płynie w prawo (do tkanek), CO₂ w lewo (do pęcherzyków)',{s:9.5,c:K.mute});
 return o})());
/* 15. ośrodek oddechowy */
T.z_resp=['Sterowanie oddychaniem','Rytm wytwarza kompleks pre-Bötzingera w rdzeniu przedłużonym. Chemoreceptory ośrodkowe reagują na H⁺ w płynie mózgowo-rdzeniowym (CO₂), obwodowe w kłębkach szyjnych i aortalnych – na hipoksję. Receptory płuc przez nerw błędny hamują wdech.'];
S.z_resp=sv(400,280,(()=>{let o='';const b=(x,y,w,l,c,s)=>box(x,y,w,38,c,l,{s:s||9.6});
 o+=b(130,6,140,['kora','oddychanie dowolne'],K.G)+A(200,44,200,62);
 o+=b(110,62,180,['most','ośrodek pneumotaksyczny'],K.P)+A(200,100,200,118);
 o+=b(100,118,200,['rdzeń przedłużony','grupa grzbietowa i brzuszna, pre-Bötzinger'],K.T)+A(200,156,200,176);
 o+=b(110,176,180,['motoneurony C3–C5, Th','nerw przeponowy, międzyżebrowe'],K.R)+A(200,214,200,232)+b(140,232,120,['przepona, mięśnie'],K.R);
 o+=b(4,110,88,['chemorec.','ośrodkowe: H⁺'],K.B,9)+A(92,137,100,137,K.B[1]);
 o+=b(308,80,88,['kłębki','↓PaO₂, ↑CO₂'],K.DC,9)+A(308,110,300,130,K.DC[1]);o+=b(308,150,88,['rozciąganie','płuc (X)'],K.G,9)+I(308,168,300,150,K.red);
 return o})());
/* 16. hemostaza */
T.z_hemost=['Etapy hemostazy','Po uszkodzeniu naczynie się obkurcza, płytki przylegają do kolagenu przez czynnik von Willebranda i agregują przez GPIIb/IIIa i fibrynogen. Czynnik tkankowy uruchamia krzepnięcie – trombina zamienia fibrynogen w fibrynę, która stabilizuje czop. Plazmina rozpuszcza skrzep.'];
S.z_hemost=sv(400,230,(()=>{let o='';const pn=(x,l,ti)=>panel(x,4,94,222,l,ti);
 ['1','2','3','4'].forEach((n,i)=>{o+=pn(4+i*99,n,'')});['skurcz','czop płytkowy','fibryna','fibrynoliza'].forEach((l,i)=>o+=t(4+i*99+24,21,l,{s:9.5,w:700,a:'start'}));
 for(let i=0;i<4;i++){const x=10+i*99;o+=R(x,120,82,12,'#f3c7bf','#c0675a',3,1)+R(x,160,82,12,'#f3c7bf','#c0675a',3,1);if(i===0){o+=R(x+30,118,22,56,'#fff',null,0)}}
 o+=P('M16 100Q51 130 86 100M16 196Q51 166 86 196',K.R[1],2)+t(51,214,'endotelina, TXA₂',{s:8.5,c:K.mute});
 [[128,136],[140,146],[152,138],[164,150],[146,156]].forEach(([x,y])=>o+=E(x,y,7,4,'#f3d0a4','#b9822f',1));o+=t(150,200,'vWF–GPIb, ADP,',{s:8.5,c:K.mute})+t(150,211,'TXA₂, GPIIb/IIIa',{s:8.5,c:K.mute});
 [[226,136],[238,146],[250,138],[262,150],[246,156]].forEach(([x,y])=>o+=E(x,y,7,4,'#f3d0a4','#b9822f',1));o+=P('M214 132L282 158M214 160L282 134M220 146H278',K.B[1],1.4)+[[234,142],[256,150]].map(([x,y])=>cell.RBC(x,y,5)).join('')+t(249,200,'trombina:',{s:8.5,c:K.mute})+t(249,211,'fibrynogen → fibryna',{s:8.5,c:K.mute});
 o+=P('M316 140L340 146M352 136L376 150',K.B[1],1.2,'stroke-dasharray="3 3"')+[[330,138],[366,146]].map(([x,y])=>C(x,y,3,'#7d3c98')).join('')+t(348,200,'t-PA → plazmina',{s:8.5,c:K.mute})+t(348,211,'→ D-dimery',{s:8.5,c:K.mute});
 return o})());
/* 17. przeciwprąd */
T.z_counter=['Osmolalność wzdłuż nefronu (mOsm/kg)','Grube ramię wstępujące wypompowuje sól bez wody, ramię zstępujące traci wodę – w rdzeniu powstaje gradient do ok. 1200 mOsm/kg. Z ADH woda wychodzi z cewki zbierającej i mocz się zagęszcza; bez ADH mocz pozostaje rozcieńczony.'];
S.z_counter=sv(400,280,(()=>{let o='';o+=R(0,0,400,70,'#f7f9fa',null,0);for(let i=0;i<5;i++)o+=R(0,70+i*42,400,42,`rgba(232,163,61,${.08+i*.11})`,null,0);
 ['300','600','800','1000','1200'].forEach((v,i)=>o+=t(390,98+i*42,v,{s:9.5,a:'end',w:700,c:'#8a5a14'}));o+=t(390,40,'kora 300',{s:9.5,a:'end',w:700,c:K.mute});
 o+=P('M60 40V250Q80 270 100 250V50',K.T[1],8)+A(60,40,60,240,'#fff',0,1.2)+A(100,240,100,60,'#fff',0,1.2);
 o+=P('M200 30V260',K.DC[1],10);
 const nums=[[40,110,'600'],[40,190,'1000'],[40,250,'1200'],[120,110,'400'],[120,190,'800'],[120,50,'100']];nums.forEach(([x,y,v])=>o+=t(x,y,v,{s:9,w:700,a:x<60?'end':'start'}));
 o+=t(80,22,'pętla Henlego',{s:10,w:700,c:K.T[1]})+t(200,22,'cewka zbierająca',{s:10,w:700,c:K.DC[1]});
 o+=A(106,130,140,130,K.R[1],0,1.3)+t(144,134,'NaCl (NKCC2)',{s:9,a:'start',c:K.R[1]})+A(54,150,24,150,K.T[1],0,1.3)+t(20,164,'H₂O',{s:9,a:'end',c:K.T[1]}).replace('x="20"','x="30"');
 o+=A(206,180,240,180,K.T[1],0,1.3)+t(244,184,'H₂O (z ADH, AQP2)',{s:9,a:'start',c:K.T[1]});
 o+=t(200,276,'mocz: 50–1200 mOsm/kg',{s:9.5,w:700});
 return o})());
/* 18. schemat gazometrii */
T.z_abflow=['Interpretacja gazometrii w czterech krokach','Najpierw pH, potem wskaźnik pierwotny (PaCO₂ czy HCO₃⁻), następnie sprawdzenie, czy kompensacja jest taka, jakiej się spodziewamy, a w kwasicy metabolicznej – luka anionowa.'];
S.z_abflow=sv(400,300,(()=>{let o='';const b=(x,y,w,l,c,s)=>box(x,y,w,40,c,l,{s:s||9.6});
 o+=b(130,6,140,['1. pH?'],K.G,11);o+=A(170,46,90,66)+A(230,46,310,66);
 o+=b(20,66,140,['< 7,35 kwasica'],K.R,10)+b(240,66,140,['> 7,45 zasadowica'],K.T,10);
 o+=A(60,106,40,126)+A(120,106,140,126)+A(280,106,260,126)+A(340,106,360,126);
 o+=b(2,126,96,['↓ HCO₃⁻','metaboliczna'],K.R,9)+b(102,126,96,['↑ PaCO₂','oddechowa'],K.R,9)+b(202,126,96,['↑ HCO₃⁻','metaboliczna'],K.T,9)+b(302,126,96,['↓ PaCO₂','oddechowa'],K.T,9);
 o+=A(50,166,50,186);o+=b(2,186,196,['3. kompensacja:','PaCO₂ = 1,5 × HCO₃⁻ + 8 ± 2'],K.G,9)+b(202,186,196,['3. kompensacja:','ΔHCO₃⁻ ostra/przewlekła'],K.G,9);
 o+=A(100,226,100,246)+b(2,246,196,['4. luka anionowa','Na⁺ − (Cl⁻ + HCO₃⁻), norma 8–12'],K.DC,9);
 o+=tl(214,258,['Prawidłowe pH przy złych','PaCO₂ i HCO₃⁻ → mieszane'],{s:9.3,a:'start',c:K.mute});
 return o})());
for(const [k,s] of Object.entries(S))FIGS.F[k]={t:T[k][0],c:T[k][1],s,src:SRC};
Object.assign(FIZJO.FIGS,Object.fromEntries(FIZJO.PATH.map((p,i)=>[p,[['z_neuron'],['z_synapse'],['z_sarc'],['z_paths'],['z_motor'],['z_aunpath'],['z_eye'],['z_conduct'],['z_ecgwave'],['z_wiggers'],['z_press'],['z_raa'],['z_coron'],['z_gas'],['z_resp'],['z_hemost'],['z_counter'],['z_abflow']][i]])));
})();
