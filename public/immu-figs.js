/* Immunologia: schematy własne w stylu atlasu (jasna plansza, spójne ikony komórek, opisy z odnośnikami).
   Rysowane od zera; konwencje (kolory typów komórek, panele a/b, numerowane etapy) jak w podręcznikach, bez kopiowania ich grafik. */
(()=>{if(!window.IMMU||!window.FIGS)return;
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
const SRC='Schemat własny. Konwencje rysunku i treść według standardowych podręczników: Murphy i Weaver „Janeway’s Immunobiology”, Abbas i wsp. „Cellular and Molecular Immunology”, Gołąb i wsp. „Immunologia”';
const S={};
/* 1. wrodzona i nabyta w czasie */
S.i_arms=sv(400,250,`${[60,100,140,180].map(y=>P(`M44 ${y}H392`,'#e3e8ea',1)).join('')}${P('M44 200H394',K.line,1.4)}${P('M44 200V16',K.line,1.4)}
 ${[[44,'0'],[95,'6 h'],[135,'12 h'],[170,'1 d'],[225,'3 d'],[262,'5 d'],[298,'7 d'],[372,'14 d']].map(([x,s])=>P(`M${x} 200v4`,K.line,1.2)+t(x,216,s,{s:10,c:K.mute})).join('')}
 <text transform="rotate(-90 22 108)" x="22" y="108" font-size="10" fill="${K.mute}" text-anchor="middle">nasilenie odpowiedzi</text>
 <path d="M44 198C70 80 122 54 166 62S240 166 392 186V200H44Z" fill="${K.DC[0]}" fill-opacity=".55"/><path d="M44 198C70 80 122 54 166 62S240 166 392 186" fill="none" stroke="${K.DC[1]}" stroke-width="2.4"/>
 <path d="M206 199C238 197 262 58 304 52S368 110 392 122V200H206Z" fill="${K.T[0]}" fill-opacity=".55"/><path d="M206 199C238 197 262 58 304 52S368 110 392 122" fill="none" stroke="${K.T[1]}" stroke-width="2.4"/>
 ${tl(52,20,['Odporność wrodzona','bariery · neutrofile · makrofagi','komórki NK · dopełniacz'],{a:'start',s:10.5,w:700,w2:500,c:K.DC[1]})}
 ${tl(394,22,['Odporność nabyta','limfocyty T i B','przeciwciała · pamięć'],{a:'end',s:10.5,w:700,w2:500,c:K.T[1]})}
 ${t(218,236,'czas od zakażenia (skala nieliniowa)',{s:10,c:K.mute})}`);
/* 2. wynaczynienie leukocytu */
S.i_extrav=sv(400,272,`${R(0,8,400,84,'#fbeaea',null,0)}${t(8,24,'światło naczynia',{a:'start',s:10,c:K.mute})}${A(300,22,388,22,K.mute)}${t(344,18,'przepływ krwi',{s:9,c:K.mute})}
 ${R(0,108,400,164,'#fdf8ef',null,0)}${t(8,262,'tkanka',{a:'start',s:10,c:K.mute})}
 ${[0,1,2,3,4,5,6,7].map(i=>{const x=i*50+2,w=i===5?40:46;return R(x,92,w,16,'#f3c7bf','#c0675a',8,1)+E(x+w/2,100,7,3.5,'#d98f84')}).join('')}
 ${cell.N(52,72,15)}${[0,1,2,3,4,5].map(i=>{const an=Math.PI*.15+i*.55;return P(`M${f1(52+15*Math.cos(an))} ${f1(72+15*Math.sin(an))}l${f1(4*Math.cos(an))} ${f1(4*Math.sin(an))}`,K.N[1],1.4)}).join('')}${A(30,50,72,48,K.N[1],-10,1.3)}
 ${cell.N(132,78,14)}${[118,128,138,148].map(x=>C(x,89.5,2,'#d35400')).join('')}
 <g>${E(212,84,24,9,K.N[0],K.N[1],1.4)}${C(204,84,3,'#b597d1')}${C(214,82,3,'#b597d1')}${C(222,86,3,'#b597d1')}</g>${P('M198 92v4M212 93v3M226 92v4','#2c6e49',2)}
 ${F('M292 80c12 0 14 10 11 18-2 5-1 12 4 17 6 6 3 14-6 14-11 0-15-7-13-14 2-7-6-12-4-22 1-8 4-13 8-13Z',K.N[0],K.N[1])}
 ${cell.N(330,198,14)}${A(314,140,326,180,K.N[1],6,1.3)}${cell.BAC(372,236,.8,20)}${cell.BAC(384,252,.8,-15)}${A(346,210,360,226,K.mute,0,1.2)}
 ${[[52,'1'],[132,'2'],[212,'3'],[296,'4']].map(([x,n])=>num(x,40,n)).join('')}${num(352,184,'5')}
 ${tl(52,128,['Toczenie','selektyny E/P','↔ sialyl-Lewis X'],{s:9.8,w:700,w2:500})}
 ${tl(132,128,['Aktywacja','chemokiny','(np. CXCL8)'],{s:9.8,w:700,w2:500})}
 ${tl(212,128,['Przyleganie','LFA-1, VLA-4','↔ ICAM-1, VCAM-1'],{s:9.8,w:700,w2:500})}
 ${tl(266,176,['Diapedeza','PECAM-1 (CD31)'],{s:9.8,w:700,w2:500,a:'end'})}
 ${tl(394,150,['Chemotaksja','C5a, CXCL8, LTB4, fMLP'],{s:9.8,w:700,w2:500,a:'end'})}`);
/* 3. dopełniacz */
S.i_compl=sv(400,388,(()=>{const ini=(x,ti,ls,ic)=>panel(x,6,126,110,null,null)+t(x+63,22,ti,{s:11,w:700})+ic+tl(x+63,90,ls,{s:9.5,c:K.mute});
 const surf=(x)=>P(`M${x+16} 66Q${x+63} 54 ${x+110} 66`,K.BAC[1],2.4)+F(`M${x+16} 66Q${x+63} 54 ${x+110} 66L${x+110} 76Q${x+63} 64 ${x+16} 76Z`,K.BAC[0]);
 const c1q=(x,y)=>P(`M${x} ${y-4}V${y+2}`,'#5b4fa8',2.2)+[...Array(6)].map((_,i)=>{const dx=(i-2.5)*7;return P(`M${x} ${y+2}L${x+dx} ${y+11}`,'#5b4fa8',1.3)+C(x+dx,y+12.5,2.4,'#5b4fa8')}).join('');
 let o=ini(6,'Klasyczna',['C1q wiąże IgG/IgM','związane z antygenem'],surf(6)+AB(46,52,.9,180)+AB(80,50,.9,180)+c1q(63,29))
 +ini(137,'Lektynowa',['MBL lub fikoliny','wiążą cukry ściany'],surf(137)+[[168,56],[200,54],[232,56]].map(([x,y])=>C(x,y,2.6,'#2c8c84')).join('')+P('M200 52V38M200 38L188 30M200 38L212 30M200 38V26','#2c8c84',1.8)+C(188,30,2.6,'#2c8c84')+C(212,30,2.6,'#2c8c84')+C(200,25,2.6,'#2c8c84'))
 +ini(268,'Alternatywna',['spontaniczna hydroliza C3,','czynniki B i D, properdyna'],surf(268)+E(318,50,8,5,K.H[0],K.H[1])+t(318,53,'C3b',{s:7,w:700})+E(340,48,7,5,'#a9cce3','#2f6fb0')+t(340,51,'Bb',{s:7,w:700}));
 o+=A(69,118,160,150,K.line,-8)+A(200,118,190,148)+A(331,118,232,150,K.line,8);
 o+=R(116,150,168,40,'#fff6dd','#b8931c',8,1.4)+t(200,166,'konwertaza C3',{s:11,w:700})+t(200,181,'C4b2a  ·  C3bBb',{s:9.8,c:K.mute});
 o+=A(200,190,200,210)+t(200,224,'C3  →  C3a  +  C3b',{s:11.5,w:700});
 o+=A(232,214,300,170,'#2f6fb0',-14)+t(318,198,'pętla',{s:9,c:'#2f6fb0'})+t(318,209,'wzmocnienia',{s:9,c:'#2f6fb0'});
 o+=A(200,230,200,248)+R(112,248,176,30,'#fff6dd','#b8931c',8,1.4)+t(200,267,'konwertaza C5 → C5a + C5b',{s:10,w:700});
 o+=A(168,232,70,292,K.line,8)+A(200,278,200,292)+A(232,278,330,292,K.line,-8);
 /* efekty */
 o+=panel(6,292,126,92,null,null)+t(69,308,'Opsonizacja',{s:11,w:700})+cell.M(48,342,17)+cell.BAC(86,338,.9,0)+[[76,330],[96,331],[78,346],[97,346]].map(([x,y])=>C(x,y,2.2,K.H[1])).join('')+t(69,376,'C3b → fagocytoza',{s:9.5,c:K.mute});
 o+=panel(137,292,126,92,null,null)+t(200,308,'Zapalenie',{s:11,w:700})+cell.N(228,342,14)+[[160,330],[172,346],[184,334],[166,356]].map(([x,y])=>C(x,y,2.4,K.red)).join('')+A(190,342,208,342,K.red,0,1.3)+t(200,376,'C3a, C5a – anafilatoksyny',{s:9.5,c:K.mute});
 o+=panel(268,292,126,92,null,null)+t(331,308,'Liza (MAC)',{s:11,w:700})+R(286,330,90,14,K.BAC[0],K.BAC[1],3,1.2)+R(323,320,16,34,'#e5e1f7','#5b4fa8',3,1.3)+P('M331 322V352','#fff',3)+t(331,376,'C5b-6-7-8-9 → pora',{s:9.5,c:K.mute});
 return o})());
/* 4. krwiotworzenie */
S.i_hemat=sv(400,300,(()=>{const lab=(x,y,s)=>t(x,y,s,{s:9.5});let o='';
 o+=C(200,30,17,'#fff3c4','#b8931c')+C(200,30,10,'#f2dc8a')+lab(200,60,'HSC (szpik)');
 o+=A(186,42,112,80)+A(214,42,290,80);
 o+=C(104,94,15,K.DC[0],K.DC[1])+C(104,94,9,'#f2bd86')+t(104,122,'progenitor mieloidalny',{s:9.5,w:700});
 o+=C(298,94,15,K.T[0],K.T[1])+C(298,94,9,'#a9c8ea')+t(298,122,'progenitor limfoidalny',{s:9.5,w:700});
 const my=[[22,cell.RBC(22,176,11),'erytrocyt'],[64,cell.PLT(64,176),'płytki'],[106,cell.N(106,176,13),'neutrofil'],[148,cell.E(148,176,13),'eozynofil'],[190,cell.BA(190,176,13),'bazofil']];
 my.forEach(([x,ic,l])=>{o+=A(104,128,x,158,K.line,0,1.2)+ic+lab(x,204,l)});
 o+=A(104,128,60,232,K.line,-18,1.2)+C(60,246,13,K.M[0],K.M[1])+F('M54 242c4-4 10-2 10 3s-6 5-8 3',`#e3a597`)+lab(60,272,'monocyt');
 o+=A(74,246,112,246,K.line,0,1.2)+cell.M(132,246,15)+lab(132,272,'makrofag')+A(74,252,168,252,K.line,14,1.2)+cell.DC(188,248,9)+lab(192,276,'kom. dendr.');
 o+=cell.MAST(262,246,14)+lab(264,272,'kom. tuczna')+A(112,128,254,232,K.line,-12,1.2);
 o+=[[262,'B',cell.B],[310,'T',cell.T]].map(([x,l,f])=>A(298,128,x,158,K.line,0,1.2)+f(x,176,13,l)).join('')+A(298,128,358,158,K.line,0,1.2)+cell.NK(358,176,13)+lab(262,204,'limf. B')+lab(310,204,'limf. T')+lab(358,204,'NK');
 o+=t(310,220,'dojrzewa w grasicy',{s:9,c:K.mute,it:1});
 return o})());
/* 5. węzeł chłonny */
S.i_lnode=sv(400,290,(()=>{const sc=.74,ox=118-120*sc,oy=12,Tr=(x,y)=>[f1(ox+x*sc),f1(oy+y*sc)];let g='';const cx=228,cy=145;
 g+=F(`M${cx} 22C330 22 384 82 384 145C384 208 330 268 ${cx} 268C164 268 128 236 120 200C148 192 158 170 158 145C158 120 148 98 120 90C128 54 164 22 ${cx} 22Z`,'#f6efe4','#8c7a5b',2.4);
 g+=F(`M${cx} 34C322 34 372 88 372 145C372 202 322 256 ${cx} 256C172 256 140 230 132 202C162 194 170 170 170 145C170 120 162 96 132 88C140 60 172 34 ${cx} 34Z`,'#fbf7f0','#c9b99a',1.2);
 g+=F(`M${cx} 66C300 66 340 102 340 145C340 188 300 224 ${cx} 224C192 224 170 206 164 190C182 180 190 164 190 145C190 126 182 110 164 100C170 84 192 66 ${cx} 66Z`,K.T[0],null);
 g+=F(`M226 104C262 104 296 122 296 145C296 168 262 186 226 186C212 186 204 174 202 145C204 116 212 104 226 104Z`,'#efe3cf','#c9a46b',1.2);
 g+=P('M210 126Q250 116 288 134M210 145Q250 140 292 146M210 164Q250 174 288 156','#c9a46b',3.4);
 [-70,-40,-10,20,50,80,110].forEach(d=>{const r=d*Math.PI/180,x=cx+20+124*Math.sin(r),y=cy-100*Math.cos(r);g+=C(x,y,17,K.B[0],K.B[1],1.4)+C(x+3*Math.sin(r),y-3*Math.cos(r),8,'#b5dca6')});
 [[226,82],[318,150],[266,206]].forEach(([x,y])=>{g+=C(x,y,6,'#fff','#b23a2c',2)});
 [-48,-14,20,54].forEach(d=>{const r=d*Math.PI/180,x1=cx+20+170*Math.sin(r),y1=cy-138*Math.cos(r),x2=cx+20+150*Math.sin(r),y2=cy-121*Math.cos(r);g+=P(`M${f1(x1+(x1-x2)*1.3)} ${f1(y1+(y1-y2)*1.3)}L${f1(x1)} ${f1(y1)}`,'#8fb7a5',5)+A(x1,y1,x2,y2,'#4f8a74',0,2)});
 g+=P('M158 136H84','#e8c86a',6)+A(100,136,76,136,'#b8931c',0,2.2)+P('M78 152H158',K.R[0],5)+A(140,152,160,152,K.R[1],0,2)+P('M158 168H84','#a9c8ea',5)+A(100,168,76,168,'#2f6fb0',0,2);
 let o=`<g transform="translate(${f1(ox)} ${oy}) scale(${sc})">${g}</g>`;
 const L=(px,py,x2,y2,ls,a,op)=>{const [x1,y1]=Tr(px,py);return lead(x1,y1,x2,y2,ls,a,op)};
 o+=L(300,46,318,16,['naczynia','doprowadzające'],'start',{s:9.5});
 o+=L(150,64,104,22,['torebka i zatoka','brzeżna'],'end',{s:9.5});
 o+=L(186,58,104,62,['grudka (strefa B),','ośrodek rozmnażania'],'end',{s:9.5});
 o+=L(200,96,104,88,['strefa przykorowa','(strefa T)'],'end',{s:9.5});
 o+=L(318,150,322,124,['HEV – żyłka','z wysokim','śródbłonkiem'],'start',{s:9.5});
 o+=L(270,170,322,196,['rdzeń: sznury','i zatoki,','plazmocyty'],'start',{s:9.5});
 
 o+=legend(14,246,[[['#e8c86a','#b8931c'],'chłonka odpływająca'],[K.R,'tętnica']],{s:9.5})+legend(160,246,[[['#a9c8ea','#2f6fb0'],'żyła'],[['#fff','#b23a2c'],'HEV']],{s:9.5})+legend(260,246,[[K.B,'strefa B'],[K.T,'strefa T']],{s:9.5});
 o+=t(14,284,'Wnęka węzła po lewej: tu wchodzą tętnica, wychodzą żyła i naczynie odprowadzające.',{a:'start',s:9,c:K.mute});
 return o})());
/* 6. budowa IgG */
S.i_ab=sv(400,300,(()=>{const hx=200,hy=136;let o='',L='';
 const dom=(cx,cy,ang,col)=>`<rect x="${f1(cx-8.5)}" y="${f1(cy-19)}" width="17" height="38" rx="8" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.3" transform="rotate(${ang} ${f1(cx)} ${f1(cy)})"/>`;
 for(const sg of [-1,1]){const th=sg*45*Math.PI/180,ux=Math.sin(th),uy=-Math.cos(th),px=-uy*sg,py=ux*sg,Q=(d,off)=>[hx+ux*d+px*off,hy+uy*d+py*off];
  const [k1,k2]=Q(25,-9.5);o+=P(`M${hx+sg*9} ${hy}L${f1(k1)} ${f1(k2)}`,K.H[1],4);
  for(const [d,nm] of [[44,'C'],[88,'V']]){const [a1,b1]=Q(d,-9.5),[a2,b2]=Q(d,9.5);o+=dom(a1,b1,sg*45,K.H)+dom(a2,b2,sg*45,K.L);
   const [l1,m1]=Q(d,30);L+=t(l1,m1+3.5,nm+'L',{s:10,w:700,c:'#8a6d12'});const [l2,m2]=Q(d,-30);L+=t(l2,m2+3.5,nm==='C'?'CH1':'VH',{s:nm==='C'?8.5:10,w:700,c:K.H[1]})}
  const [s1,s2]=Q(30,-9.5),[s3,s4]=Q(30,9.5);o+=P(`M${f1(s1)} ${f1(s2)}L${f1(s3)} ${f1(s4)}`,'#2c3e50',1.6,'stroke-dasharray="2 1.6"');
  const [tx,ty]=Q(118,0);o+=antigen(tx,ty-2,K.red,8)}
 o+=dom(190.5,176,0,K.H)+dom(209.5,176,0,K.H)+dom(190.5,220,0,K.H)+dom(209.5,220,0,K.H)+P('M190.5 136V157M209.5 136V157',K.H[1],4)+P('M191 144H209M191 151H209','#2c3e50',1.6,'stroke-dasharray="2 1.6"');
 o+=L+t(226,180,'CH2',{s:10,w:700,c:K.H[1],a:'start'})+t(226,224,'CH3',{s:10,w:700,c:K.H[1],a:'start'});
 o+=lead(200,147,262,150,['zawias – miejsce','cięcia papainy'],'start',{s:9.5});
 o+=lead(130,46,150,16,'antygen wiązany przez pętle CDR','start',{s:9.5});
 o+=lead(186,148,120,170,'mostki disiarczkowe','end',{s:9.5});
 o+=P('M60 64Q44 100 70 132',K.mute,1.2)+t(40,98,'Fab',{s:11,w:700})+P('M340 64Q356 100 330 132',K.mute,1.2)+t(360,98,'Fab',{s:11,w:700});
 o+=P('M176 158Q160 198 176 240',K.mute,1.2)+tl(152,194,['Fc','FcγR, C1q,','FcRn'],{s:10,w:700,w2:500,a:'end'});
 o+=legend(262,264,[[K.H,'łańcuch ciężki (H)'],[K.L,'łańcuch lekki (L)']]);
 return o})());
/* 7. klasy Ig */
S.i_igcls=sv(400,300,(()=>{let o='';const rows=[['IgM','pentamer + łańcuch J','pierwsza w odpowiedzi pierwotnej; najsilniej wiąże C1q'],['IgA','dimer + J + fragment wydzielniczy','wydzieliny (ślina, łzy, mleko); niedobór IgA – najczęstszy'],['IgG','monomer, 4 podklasy','~75% Ig surowicy; jako jedyna przechodzi przez łożysko (FcRn)'],['IgE','monomer','wiąże FcεRI mastocytów i bazofili: alergia, pasożyty'],['IgD','monomer','z IgM receptor naiwnych limfocytów B']];
 rows.forEach(([a,b,c],i)=>{const y=6+i*58;o+=R(4,y,392,52,i%2?'#fff':K.bg,null,8)+t(96,y+20,a,{s:13,w:700,a:'start'})+t(132,y+20,b,{s:10,a:'start',c:K.mute})+t(96,y+38,c,{s:9.8,a:'start'})});
 [0,72,144,216,288].forEach(r=>{o+=`<g transform="rotate(${r} 46 32)">${AB(46,14,.75,180)}</g>`});o+=C(46,32,4,'#7d3c98');
 o+=AB(34,92,.8,90)+AB(58,92,.8,-90)+C(46,92,3.5,'#7d3c98')+P('M30 102Q46 112 62 102','#2c8c84',2.4);
 o+=AB(46,154,1)+AB(46,212,1)+P('M42 223H50','#2c3e50',1)+AB(46,270,1);
 return o})());
/* 8. MHC I i II */
S.i_mhc=sv(400,436,(()=>{let o='',hd='';
 const cellBody=(x)=>F(`M${x+8} 92Q${x+8} 64 ${x+36} 64H${x+160}Q${x+188} 64 ${x+188} 92V286Q${x+188} 314 ${x+160} 314H${x+36}Q${x+8} 314 ${x+8} 286Z`,'#fbf8f3','#9c8f7a',1.6)+E(x+98,282,40,18,'#e8e0d0','#9c8f7a',1.2)+t(x+98,286,'jądro',{s:9,c:K.mute});
 const er=(x,y)=>F(`M${x} ${y}q14 -10 28 0t28 0t28 0t28 0v18q-14 10 -28 0t-28 0t-28 0t-28 0Z`,'#f2e3f0','#a46a9a',1.2);
 const mhc1=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M0 0V-12',K.T[1],2.4)}${P('M-5 -12h10M-5 -12v-5M5 -12v-5',K.T[1],2.4)}${C(-8,-6,3,'#7fb3d5')}</g>`;
 const mhc2=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M-3 0V-17M3 0V-17',K.B[1],2.4)}</g>`;
 /* MHC I */
 hd+=t(98,16,'MHC klasy I',{s:12.5,w:700,c:K.T[1]})+t(98,30,'każda komórka jądrzasta → CD8+',{s:9.5,c:K.mute});
 o+=cellBody(2)+cell.T(98,40,14,'CD8')+P('M98 54V62',K.T[1],2)+mhc1(98,66,180);
 o+=cell.VIR(36,104,5)+P('M50 112q6 4 12 0t12 0',K.red,2)+num(30,126,'1');
 o+=[0,1,2,3].map(i=>E(56,148+i*7,10,3.6,'#d5d8dc','#5d6d7e',1)).join('')+num(30,156,'2')+A(62,118,58,138,K.line,0,1.2);
 o+=[[76,150],[82,160],[74,170]].map(([x,y])=>R(x,y,7,3,K.red,null,1)).join('')+A(80,176,100,212,K.line,0,1.2);
 o+=er(40,214)+R(98,206,10,14,'#d5d8dc','#5d6d7e',2,1)+t(118,206,'TAP',{s:9,w:700,a:'start'})+num(122,192,'3');
 o+=mhc1(144,224,0)+mhc1(72,224,0)+num(166,248,'4')+A(150,206,170,104,K.line,-10,1.2)+C(170,120,8,'none','#a46a9a',1.2)+mhc1(170,124,0)+num(178,144,'5');
 o+=mhc1(140,66,180)+mhc1(56,66,180);
 /* MHC II */
 const X=204;hd+=t(X+98,16,'MHC klasy II',{s:12.5,w:700,c:K.B[1]})+t(X+98,30,'komórki prezentujące → CD4+',{s:9.5,c:K.mute});
 o+=cellBody(X)+cell.T(X+98,40,14,'CD4')+P(`M${X+98} 54V62`,K.T[1],2)+mhc2(X+98,66,180);
 o+=cell.BAC(X+36,100,.75,0)+num(X+20,118,'1')+F(`M${X+20} 92q16 -4 30 4`,`none`,K.mute)+C(X+44,138,13,'#fde8d4','#cf7a26',1.3)+cell.BAC(X+44,138,.5,30)+A(X+38,108,X+42,124,K.line,0,1.2);
 o+=C(X+84,158,15,'#fde8d4','#cf7a26',1.3)+[[-5,-4],[3,2],[-2,6]].map(([a,b])=>R(X+84+a,158+b,6,3,K.red,null,1)).join('')+A(X+58,144,X+70,152,K.line,0,1.2)+num(X+84,136,'2');
 o+=er(X+40,214)+mhc2(X+60,228,0)+R(X+56,208,8,5,'#9b59b6',null,2)+mhc2(X+132,228,0)+R(X+128,208,8,5,'#9b59b6',null,2)+num(X+28,252,'3')+t(X+100,248,'MHC II + Ii',{s:9,w:700});
 o+=A(X+132,206,X+112,176,K.line,0,1.2)+C(X+116,164,15,'#fbe2ee','#a46a9a',1.3)+mhc2(X+116,172,0)+R(X+112,152,8,4,K.red,null,1)+num(X+142,164,'4')+t(X+116,196,'HLA-DM',{s:9,w:700});
 o+=A(X+120,148,X+150,96,K.line,-6,1.2)+mhc2(X+150,66,180)+mhc2(X+56,66,180)+num(X+168,100,'5');
 /* legenda kroków */
 o+=tl(6,334,['1  białko powstaje w cytozolu (np. wirusa)','2  proteasom tnie je na peptydy 8–10 aa','3  TAP wprowadza peptydy do ER','4  w ER peptyd wiąże MHC I (α + β2m)','5  kompleks wędruje na powierzchnię'],{a:'start',s:9.3});
 o+=tl(206,334,['1  fagocytoza lub endocytoza antygenu','2  w endosomie katepsyny tną białko','3  w ER MHC II wiąże łańcuch Ii (CLIP)','4  HLA-DM wymienia CLIP na peptyd','5  kompleks wędruje na powierzchnię'],{a:'start',s:9.3});
 return hd+`<g transform="translate(0 16)">${o}</g>`})());
/* 9. grasica */
S.i_thymus=sv(400,310,(()=>{let o='';
 o+=F('M14 40Q120 4 226 40Q250 150 226 270Q120 306 14 270Q-8 150 14 40Z','#ece4f3','#8a6aa8',1.6)+F('M54 120Q120 96 186 120Q200 190 186 252Q120 274 54 252Q40 190 54 120Z','#f8f4fb','#b39cc7',1.2);
 o+=t(22,110,'kora',{a:'start',s:10.5,w:700,c:'#6d4f8f'})+t(120,262,'rdzeń',{s:10.5,w:700,c:'#6d4f8f'});
 /* komórki nabłonka (gwiaździste) */
 const tec=(x,y,c)=>{let d='';for(let i=0;i<5;i++){const an=i*1.257+.4;d+=`M${x} ${y}L${f1(x+16*Math.cos(an))} ${f1(y+16*Math.sin(an))}`}return P(d,c,3)+C(x,y,5,c)};
 o+=tec(160,70,'#c39bd3')+tec(150,180,'#a569bd')+cell.DC(92,196,7);
 o+=cell.T(46,232,9)+A(48,220,40,88,K.line,-20,1.2)+num(24,240,'1');
 o+=cell.T(50,74,9)+t(50,77,'DN',{s:7,w:700,c:K.T[1]})+num(36,58,'2')+A(62,70,100,58,K.line,0,1.2);
 o+=cell.T(112,58,9)+t(112,61,'DP',{s:7,w:700,c:K.T[1]})+num(112,40,'3')+A(124,60,146,66,K.line,0,1.2);
 o+=C(196,96,8,'#ddd','#999')+P('M190 90l12 12M202 90l-12 12','#999',1.4)+A(166,80,186,92,K.mute,0,1)+num(212,112,'4');
 o+=A(160,90,148,160,K.line,10,1.2)+cell.T(124,150,8)+cell.T(150,150,8)+num(176,150,'5');
 o+=A(140,196,112,214,K.line,0,1.2)+C(96,226,7,'#ddd','#999')+P('M91 221l10 10M101 221l-10 10','#999',1.3)+num(160,214,'6');
 o+=A(160,232,226,286,K.line,-6,1.4)+cell.T(238,292,8)+num(212,276,'7');
 o+=tl(250,24,['1  progenitor ze szpiku','     wchodzi przez naczynia','2  DN: CD4− CD8−,','     przebudowa genów TCR','3  DP: CD4+ CD8+','4  brak wiązania MHC →','     śmierć z zaniedbania','5  selekcja pozytywna (kora):','     słabe wiązanie MHC → CD4','     lub CD8 (SP)','6  selekcja negatywna (rdzeń,','     AIRE): silne wiązanie →','     apoptoza lub Treg','7  naiwny limfocyt T → krew'],{a:'start',s:9.3});
 o+=legend(250,214+6+40,[[['#c39bd3','#c39bd3'],'nabłonek kory (cTEC)'],[['#a569bd','#a569bd'],'nabłonek rdzenia (mTEC)']]);
 return o})());
/* 10. trzy sygnały */
S.i_3sig=sv(400,300,(()=>{let o='';
 o+=panel(4,4,392,198,'a','Aktywacja naiwnego limfocytu T');
 o+=F('M10 34Q50 28 84 44Q96 110 84 190Q50 198 10 194Z',K.DC[0],K.DC[1],1.5)+tl(46,112,['komórka','dendry-','tyczna'],{s:9.5,w:700,c:K.DC[1]});
 o+=F('M390 34Q350 28 316 44Q304 110 316 190Q350 198 390 194Z',K.T[0],K.T[1],1.5)+tl(354,116,['limfocyt T','CD4+'],{s:9.5,w:700,c:K.T[1]});
 o+=P('M88 66h18M96 60v6M102 60v6',K.B[1],2.6)+antigen(99,56,K.red,4)+P('M312 66h-18M304 60v6M298 60v6',K.T[1],2.6)+P('M314 80H292L284 72',K.T[1],2.2)+t(278,90,'CD4',{s:8.5,c:K.T[1],w:700});
 o+=num(200,38,'1')+t(200,62,'MHC II + peptyd ↔ TCR',{s:10,w:700})+t(200,75,'rozpoznanie antygenu',{s:9.2,c:K.mute});
 o+=P('M88 124h20',K.DC[1],3)+C(110,124,3.5,K.DC[1])+P('M312 124h-20',K.T[1],3)+C(290,124,3.5,K.T[1]);
 o+=num(200,100,'2')+t(200,124,'CD80/CD86 ↔ CD28',{s:10,w:700})+t(200,137,'kostymulacja',{s:9.2,c:K.mute});
 o+=num(200,154,'3')+[0,1,2].map(i=>A(90,166+i*7,308,166+i*7,'#b9822f',0,1.1)).join('')+[[130,165],[200,172],[262,179]].map(([x,y])=>C(x,y,2.6,'#e8a33d')).join('')+t(200,196,'cytokiny (IL-12, IL-4, IL-6, TGF-β)',{s:9.2,c:K.mute});
 o+=panel(4,208,192,88,'b','Hamulce');o+=tl(14,244,['CTLA-4 wiąże CD80/86 silniej','niż CD28 i odbiera sygnał 2;','PD-1 ↔ PD-L1 hamuje w tkankach'],{a:'start',s:9.3});
 o+=panel(204,208,192,88,'c','Tylko sygnał 1');o+=tl(214,244,['bez kostymulacji limfocyt','przechodzi w anergię –','mechanizm tolerancji'],{a:'start',s:9.3});
 return o})());
/* 11. subpopulacje Th */
S.i_th=sv(400,330,(()=>{let o='';o+=cell.T(46,165,22)+t(46,162,'naiwny',{s:8.5,w:700,c:K.T[1]})+t(46,172,'CD4+',{s:8.5,w:700,c:K.T[1]});
 const rows=[['Th1','T-bet','IL-12','IFN-γ','aktywuje makrofagi; gruźlica',['#fde0d6','#c0563a']],['Th2','GATA3','IL-4','IL-4, IL-5, IL-13','pasożyty, IgE, eozynofile; alergia',['#dcefd3','#4b8f35']],['Th17','RORγt','IL-6 + TGF-β','IL-17, IL-22','neutrofile, grzyby; łuszczyca',['#fde9c8','#c27b12']],['Treg','FOXP3','TGF-β + IL-2','IL-10, TGF-β','tolerancja; brak FOXP3 → IPEX',['#e5e1f7','#5b4fa8']],['Tfh','BCL6','IL-6, IL-21','IL-21, CD40L','pomoc limfocytom B',['#d6f0ee','#2c8c84']]];
 rows.forEach(([n,tf,ind,pr,fn,col],i)=>{const y=34+i*66,w=ind.length*4.9+10;o+=A(70,165,166,y,K.line,0,1.4)+(()=>{const px=70+.58*96,py=165+.58*(y-165);return R(px-w/2,py-8,w,16,'#fff',K.G[1],8,.8)+t(px,py+3.5,ind,{s:8.8,c:K.mute,it:1})})();
  o+=C(190,y,21,col[0],col[1],1.5)+t(190,y-1,n,{s:10.5,w:700,c:col[1]})+t(190,y+10,tf,{s:7.5,w:700,c:col[1]});
  o+=A(212,y,236,y,col[1],0,1.3)+t(240,y-3,pr,{s:10.5,w:700,a:'start',c:col[1]})+t(240,y+11,fn,{s:9.3,a:'start'})});
 return o})());
/* 12. ośrodek rozmnażania */
S.i_gc=sv(400,300,(()=>{let o='';
 o+=E(200,150,122,102,'#eef6ea','#4b8f35',1.4)+t(200,40,'strefa płaszcza – naiwne limfocyty B',{s:9.5,c:K.B[1],w:700});
 o+=F('M200 80A92 76 0 0 0 200 232Z','#d4e8c9')+F('M200 80A92 76 0 0 1 200 232Z','#f7fbf4');
 o+=t(158,100,'strefa ciemna',{s:10,w:700})+t(244,100,'strefa jasna',{s:10,w:700});
 [[146,130],[176,138],[136,160],[170,170],[150,198],[184,206]].forEach(([x,y],i)=>{o+=cell.B(x,y,10)+(i%2?P(`M${x-4} ${y}h8M${x} ${y-4}v8`,'#2c6e1c',1.3):'')});
 let d='';for(let i=0;i<6;i++){const an=i*1.05+.2;d+=`M242 162L${f1(242+28*Math.cos(an))} ${f1(162+24*Math.sin(an))}`}o+=P(d,'#cf7a26',2.6)+C(242,162,7,K.DC[0],K.DC[1])+[0,1,2,3,4,5].map(i=>{const an=i*1.05+.2;return antigen(242+28*Math.cos(an),162+24*Math.sin(an),K.red,3.2)}).join('');
 o+=cell.B(226,124,10)+cell.B(266,126,10)+cell.T(224,206,10,'Tfh')+cell.B(272,200,10)+P('M266 194l12 12M278 194l-12 12',K.red,1.6);
 o+=A(186,112,218,110,K.line,-10,1.3)+A(216,220,190,222,K.line,-8,1.3);
 o+=cell.B(36,150,13)+A(54,150,84,150)+tl(36,178,['aktywowany B','+ pomoc Tfh','(CD40L, IL-21)'],{s:9,c:K.mute});
 o+=A(300,106,340,78)+cell.P(362,64,12)+t(362,44,'plazmocyt',{s:9.5,w:700});
 o+=A(304,196,344,232)+cell.B(364,244,12)+tl(364,270,['limfocyt B','pamięci'],{s:9.5,w:700});
 o+=lead(140,204,96,268,['podziały i hipermutacja','somatyczna (AID)'],'middle',{s:9.2,dy:10});
 o+=lead(242,170,214,268,['FDC pokazują antygen;','wygrywa najlepsze wiązanie'],'middle',{s:9.2,dy:10});
 o+=lead(278,206,316,168,['słabo wiążące','→ apoptoza'],'start',{s:9.2});
 return o})());
/* 13. odpowiedź pierwotna i wtórna */
S.i_resp=sv(400,240,`${[60,100,140,180].map(y=>P(`M44 ${y}H392`,'#e3e8ea',1)).join('')}${P('M44 200H394',K.line,1.4)}${P('M44 200V16',K.line,1.4)}
 <text transform="rotate(-90 22 108)" x="22" y="108" font-size="10" fill="${K.mute}" text-anchor="middle">miano przeciwciał (log)</text>
 ${P('M62 200V24','#b8931c',1.2,'stroke-dasharray="4 3"')}${P('M224 200V24','#b8931c',1.2,'stroke-dasharray="4 3"')}${t(62,18,'1. kontakt z antygenem',{s:9.5,w:700,a:'start'})}${t(224,18,'2. kontakt',{s:9.5,w:700,a:'start'})}
 <path d="M62 198C92 198 98 120 118 124S152 190 204 194" fill="none" stroke="${K.DC[1]}" stroke-width="2.4"/>
 <path d="M62 199C102 199 112 142 134 148S178 172 224 174" fill="none" stroke="${K.T[1]}" stroke-width="2.4"/>
 <path d="M224 198C240 198 242 162 254 168S292 196 382 198" fill="none" stroke="${K.DC[1]}" stroke-width="2.4"/>
 <path d="M224 174C234 174 238 42 262 46S322 72 390 98" fill="none" stroke="${K.T[1]}" stroke-width="2.4"/>
 ${t(110,116,'IgM',{s:10,w:700,c:K.DC[1]})}${t(152,142,'IgG',{s:10,w:700,c:K.T[1]})}${t(276,38,'IgG',{s:10.5,w:700,c:K.T[1]})}${t(262,160,'IgM',{s:9.5,w:700,c:K.DC[1]})}
 ${tl(296,120,['szybciej (1–3 dni)','więcej, głównie IgG','wyższe powinowactwo'],{a:'start',s:9.2,c:K.mute})}
 ${tl(70,224,['opóźnienie 5–10 dni'],{a:'start',s:9.5,c:K.mute})}${t(340,224,'czas (tygodnie)',{s:9.5,c:K.mute})}`);
/* 14. nazwy przeciwciał */
S.i_mab=sv(400,220,(()=>{let o='';const ms=['#f0a46d','#b8612a'],hu=['#d6e4f0','#5b7a99'];
 [['-omab','mysie','muromonab',0],['-ximab','chimeryczne','rytuksymab',1],['-zumab','humanizowane','trastuzumab',2],['-umab','ludzkie','adalimumab',3]].forEach(([a,b,c,i])=>{const x=52+i*98;
  const blk=(cx,cy,ang,col)=>`<rect x="${f1(cx-6)}" y="${f1(cy-12)}" width="12" height="24" rx="5" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.1" transform="rotate(${ang} ${f1(cx)} ${f1(cy)})"/>`;
  const vC=i===0?ms:hu,vV=i<2?ms:hu,cdr=i===2;
  for(const sg of [-1,1]){const th=sg*34*Math.PI/180,ux=Math.sin(th),uy=-Math.cos(th),px=-uy*sg,py=ux*sg,Q=(d,off)=>[x+ux*d+px*off,98+uy*d+py*off];o+=P(`M${x+sg*6.5} 96L${f1(Q(14,0)[0])} ${f1(Q(14,0)[1])}`,i===0?ms[1]:hu[1],2.4);
   for(const [d,v] of [[26,0],[52,1]])for(const off of [-6.5,6.5]){const [cx,cy]=Q(d,off);o+=blk(cx,cy,sg*34,v?vV:(i===0?ms:hu));if(v&&cdr){const [qx,qy]=Q(d+10,off);o+=C(qx,qy,3,ms[0],ms[1],1)}}}
  o+=blk(x-6.5,108,0,i===0?ms:hu)+blk(x+6.5,108,0,i===0?ms:hu)+blk(x-6.5,134,0,i===0?ms:hu)+blk(x+6.5,134,0,i===0?ms:hu);
  o+=t(x,170,a,{s:13,w:700})+t(x,185,b,{s:10,c:K.mute})+t(x,200,c,{s:9.5,it:1})});
 o+=legend(286,14,[[ms,'białko mysie'],[hu,'białko ludzkie']]);
 return o})());
/* 15. tolerancja */
S.i_tol=sv(400,320,(()=>{let o='';
 o+=panel(4,4,190,312,'a','Centralna');o+=t(30,36,'grasica (T) i szpik (B)',{s:9.5,a:'start',c:K.mute});
 const item=(x,y,ic,ls)=>ic+tl(x+46,y,ls,{a:'start',s:9.5,w:700,w2:500});
 o+=item(14,62,cell.T(32,70,12)+P('M22 60l20 20M42 60l-20 20',K.red,1.8),['Selekcja negatywna','AIRE: białka narządowe','w rdzeniu grasicy']);
 o+=item(14,132,cell.B(32,140,12)+A(18,128,46,128,K.line,-8,1.1),['Edycja receptora (B)','ponowna rearanżacja','łańcucha lekkiego']);
 o+=item(14,202,C(32,210,12,K.P[0],K.P[1])+t(32,213,'Treg',{s:7.5,w:700,c:K.P[1]}),['Treg z grasicy','FOXP3+, rozpoznają','autoantygeny']);
 o+=R(12,250,174,58,'#fbe5e1','#c0392b',8,1)+tl(20,266,['Gdy zawiedzie:','AIRE → APECED (APS-1)','FOXP3 → IPEX'],{a:'start',s:9.5,w:700,w2:500,c:'#8e2c20'});
 o+=panel(204,4,192,312,'b','Obwodowa');o+=t(230,36,'węzły chłonne i tkanki',{s:9.5,a:'start',c:K.mute});
 o+=item(214,62,cell.DC(228,70,7)+cell.T(246,74,8),['Anergia','sygnał 1 bez','kostymulacji']);
 o+=item(214,132,C(230,140,12,K.P[0],K.P[1])+t(230,143,'Treg',{s:7.5,w:700,c:K.P[1]})+I(242,140,254,140),['Supresja przez Treg','IL-10, TGF-β, CTLA-4']);
 o+=item(214,192,C(232,200,12,'#eee','#999',1.2)+[[-5,-4],[4,-3],[0,5]].map(([a,b])=>C(232+a,200+b,3,'#999')).join(''),['Delecja','apoptoza Fas–FasL','(defekt → ALPS)']);
 o+=item(214,252,E(232,260,14,9,'#fff','#5d6b73',1.3)+C(232,260,5,'#5d6b73'),['Ignorancja','miejsca uprzywilejowane:','oko, jądro, mózg']);
 return o})());
/* 16. nadwrażliwość */
S.i_hyp=sv(400,380,(()=>{let o='';
 o+=panel(4,4,194,184,'I','Natychmiastowa (IgE)');
 o+=cell.MAST(60,100,26)+AB(48,64,.8,-28)+AB(72,64,.8,28)+antigen(60,48,K.red,5.5)+[0,1,2,3].map(i=>C(102+i*9,86+i*7,2.6,'#8a5a14')).join('')+t(118,118,'histamina',{s:9.3,a:'start'})+t(118,129,'tryptaza',{s:9.3,a:'start'});
 o+=tl(14,150,['minuty: anafilaksja, astma,','pyłkowica, pokrzywka'],{a:'start',s:9.5});
 o+=panel(202,4,194,184,'II','Cytotoksyczna (IgG/IgM)');
 o+=cell.RBC(262,96,24)+AB(240,74,.75,-45)+AB(284,74,.75,45)+AB(262,124,.75,180)+R(268,70,10,18,'#e5e1f7','#5b4fa8',2,1)+cell.M(342,98,20)+A(320,98,292,98,K.M[1],0,1.3)+t(342,132,'FcγR',{s:9,c:K.mute})+t(282,64,'MAC',{s:8.5,a:'start',c:'#5b4fa8'});
 o+=tl(212,150,['AIHA, reakcja poprzetoczeniowa,','Goodpasture, Graves, miastenia'],{a:'start',s:9.5});
 o+=panel(4,192,194,184,'III','Kompleksy immunologiczne');
 o+=R(14,262,174,12,'#f3c7bf','#c0675a',4,1)+R(14,274,174,6,'#d7ccc8',null,2)+t(100,296,'ściana naczynia (błona podstawna)',{s:8.5,c:K.mute});
 o+=[30,62,94,126,158].map(x=>AB(x,246,.6,0)+antigen(x,236,K.red,3.5)).join('')+cell.N(76,226,10)+cell.N(140,224,10);
 o+=tl(14,322,['odkładanie w naczyniach, kłębuszkach,','stawach: toczeń, choroba posurowicza,','kłębuszkowe zapalenie nerek'],{a:'start',s:9.5});
 o+=panel(202,192,194,184,'IV','Późna (komórkowa)');
 o+=cell.T(246,250,18,'Th1')+cell.M(334,252,22)+A(266,250,308,252,K.line,0,1.4)+t(286,242,'IFN-γ',{s:9,w:700})+cell.T(256,300,13,'CD8')+A(272,300,300,300,K.red,0,1.2)+cell.TU(318,300,12);
 o+=tl(212,334,['po 48–72 h: odczyn tuberkulinowy,','kontaktowe zapalenie skóry (nikiel)'],{a:'start',s:9.5});
 return o})());
/* 17. niedobory */
S.i_pid=sv(400,320,(()=>{let o='';const blk=(x,y,ls,a='middle',dy=-14)=>P(`M${x} ${y-9}V${y+9}`,K.red,4)+tl(x,y+dy,[].concat(ls),{s:9.5,w:700,c:K.red,a});
 o+=C(36,160,18,'#fff3c4','#b8931c')+C(36,160,11,'#f2dc8a')+t(36,192,'HSC',{s:10,w:700});
 o+=A(56,160,100,160)+blk(78,160,'SCID',undefined,-14)+C(118,160,15,K.T[0],K.T[1])+t(118,186,'CLP',{s:10,w:700});
 o+=A(132,152,182,112)+cell.B(200,104,14)+t(200,84,'pre-B',{s:9.5})+A(216,104,250,104)+blk(233,104,'XLA (BTK)',undefined,26)+cell.B(266,104,14,'B')+A(282,104,314,104)+cell.P(334,104,12)+t(334,86,'IgM',{s:9.5,w:700});
 o+=A(334,118,334,150)+P('M325 134H343',K.red,4)+tl(318,131,['hiper-IgM','(CD40L, AID)'],{a:'end',s:9.5,w:700,c:K.red})+cell.P(334,166,12)+t(334,192,'IgG / IgA / IgE',{s:9.5,w:700});
 o+=A(132,168,182,226)+E(204,236,20,13,'#ece4f3','#8a6aa8',1.4)+t(204,239,'grasica',{s:8.5,w:700,c:'#6d4f8f'})+P('M186 256H222',K.red,4)+t(204,274,'DiGeorge (22q11.2)',{s:9.5,w:700,c:K.red});
 o+=A(226,236,262,236)+cell.T(278,236,14,'T');
 o+=A(28,142,60,64,K.line,10)+cell.N(80,50,15)+t(80,80,'neutrofil',{s:9.5})+A(98,50,132,50)+cell.M(156,52,16)+t(156,80,'makrofag',{s:9.5});
 o+=tl(186,28,['CGD – oksydaza NADPH:','ropnie, Aspergillus','LAD-1 – CD18:','brak ropy, późne odpadnięcie pępowiny'],{a:'start',s:9.3,w:700,w2:500,c:K.red});
 o+=tl(14,226,['SCID: IL2RG (γc), JAK3,','RAG1/2, ADA'],{a:'start',s:9.3,c:K.red,w:700,w2:500});
 o+=tl(14,300,['CVID – obniżone IgG i IgA, słaba odpowiedź na szczepienia'],{a:'start',s:9.3,c:K.mute});
 return o})());
/* 18. odrzucanie */
S.i_rej=sv(400,250,(()=>{let o='';const x0=120,X=v=>x0+v*(388-x0);
 o+=P(`M${x0} 214H392`,K.line,1.4)+[[0,'minuty'],[.3,'dni'],[.55,'tygodnie'],[.78,'miesiące'],[1,'lata']].map(([v,s])=>P(`M${f1(X(v))} 214v4`,K.line,1.2)+t(X(v),230,s,{s:9.5,c:K.mute})).join('');
 const bar=(y,a,b,col,n,ls)=>R(X(a),y,X(b)-X(a),16,col[0],col[1],8,1.3)+t(8,y+12,n,{a:'start',s:10.5,w:700})+t(Math.min(X(a),250),y+30,ls,{a:'start',s:9.3,c:K.mute});
 o+=bar(14,0,.1,K.R,'Nadostre','gotowe przeciwciała (ABO, HLA) → zakrzepica');
 o+=bar(64,.22,.7,K.T,'Ostre komórkowe','limfocyty T; zwykle reaguje na pulsy GKS');
 o+=bar(114,.25,.8,K.P,'Ostre humoralne','przeciwciała DSA, C4d+ w biopsji');
 o+=bar(164,.62,1,K.G,'Przewlekłe','waskulopatia i włóknienie');
 return o})());
/* 19. immunosupresja */
S.i_isup=sv(400,330,(()=>{let o='';
 o+=F('M30 30Q30 14 46 14H270Q286 14 286 30V306Q286 322 270 322H46Q30 322 30 306Z',K.T[0],K.T[1],1.6)+t(158,32,'limfocyt T',{s:11,w:700,c:K.T[1]});
 o+=F('M46 196Q46 186 56 186H174Q184 186 184 196V246Q184 256 174 256H56Q46 256 46 246Z','#c9def3','#2f6fb0',1)+t(60,250,'jądro',{s:9,a:'start',c:K.T[1]});
 const pill=(x,y,w,s,col=['#fff',K.T[1]])=>R(x,y,w,24,col[0],col[1],12,1.3)+t(x+w/2,y+16,s,{s:10,w:700});
 o+=pill(52,46,76,'TCR + CD3')+pill(150,46,70,'CD28');o+=A(90,70,90,92)+pill(52,92,80,'kalcyneuryna',['#fff6dd','#b8931c'])+A(92,116,92,138)+pill(62,138,60,'NFAT',['#fff6dd','#b8931c'])+A(92,162,92,198)+pill(58,200,110,'transkrypcja IL-2',['#fff','#2f6fb0']);
 o+=A(168,212,214,180,K.line,-10)+pill(196,154,74,'IL-2R CD25')+A(233,178,233,200)+pill(206,200,56,'mTOR',['#fff6dd','#b8931c'])+A(234,224,234,248)+pill(190,248,88,'cykl G1 → S',['#fff6dd','#b8931c'])+A(234,272,234,290)+pill(178,290,100,'synteza DNA',['#fff6dd','#b8931c']);
 const drug=(x1,y1,x2,y2,ls)=>I(x1,y1,x2,y2)+tl(x1+4,y1-4-(ls.length-1)*6,ls,{a:'start',s:9.5,w:700,c:K.red});
 o+=drug(296,104,134,104,['cyklosporyna,','takrolimus']);
 o+=drug(296,166,272,166,['bazyliksymab']);
 o+=drug(296,212,264,212,['syrolimus,','ewerolimus']);
 o+=drug(296,302,280,302,['mykofenolan,','azatiopryna']);
 o+=drug(296,58,222,58,['belatacept,','abatacept']);
 o+=tl(296,250,['ATG – usuwa','limfocyty T'],{a:'start',s:9.5,w:700,c:K.red});
 o+=tl(4,286,['GKS hamują','NF-κB i wiele','cytokin naraz'],{a:'start',s:9,c:K.red,w:700}).replace(/x="4"/g,'x="36"').replace(/y="286"/,'y="282"');
 return o})());
/* 20. cykl przeciwnowotworowy */
S.i_cycle=sv(400,330,(()=>{let o='';const cx=200,cy=150,r=92;
 o+=C(cx,cy,r,'none','#b9c6cc',8)+[...Array(7)].map((_,i)=>{const a1=-Math.PI/2+(i+.22)*2*Math.PI/7,a2=-Math.PI/2+(i+.78)*2*Math.PI/7;return A(cx+r*Math.cos(a1),cy+r*Math.sin(a1),cx+r*Math.cos(a2),cy+r*Math.sin(a2),'#7f9aa6',Math.max(4,r*.09),1.6)}).join('');
 const st=[['Uwolnienie','antygenów guza'],['Prezentacja','przez DC'],['Aktywacja','T w węźle'],['Migracja T','do guza'],['Naciekanie','guza'],['Rozpoznanie','komórek raka'],['Zabicie','komórek raka']];
 st.forEach(([a,b],i)=>{const an=-Math.PI/2+i*2*Math.PI/7,x=cx+r*Math.cos(an),y=cy+r*Math.sin(an),lx=cx+(r+22)*Math.cos(an),ly=cy+(r+22)*Math.sin(an),al=Math.cos(an)>.25?'start':Math.cos(an)<-.25?'end':'middle';
  o+=num(x,y,String(i+1),i===2||i===6?K.red:K.ink)+tl(lx,ly+(Math.sin(an)<-.5?-14:Math.sin(an)>.5?10:0),[a,b],{a:al,s:9.5,w:700,w2:500})});
 o+=cell.TU(184,146,18)+cell.T(222,156,12,'T')+A(209,151,200,149,K.red,0,1.3);
 o+=R(108,282,184,40,'#fbe5e1','#c0392b',8,1)+t(200,298,'anty-CTLA-4 → etap 3',{s:9.8,w:700,c:'#8e2c20'})+t(200,313,'anty-PD-1 / PD-L1 → etap 7',{s:9.8,w:700,c:'#8e2c20'});
 return o})());
/* 21. punkty kontrolne */
S.i_icb=sv(400,250,(()=>{let o='';
 o+=panel(4,4,194,242,'a','Węzeł chłonny: CTLA-4');o+=panel(202,4,194,242,'b','Guz: PD-1 / PD-L1');
 o+=F('M10 40Q46 32 62 50Q70 100 60 160Q40 170 10 164Z',K.DC[0],K.DC[1],1.4)+t(32,108,'DC',{s:10,w:700,c:K.DC[1]});
 o+=C(140,100,44,K.T[0],K.T[1],1.5)+t(150,104,'T',{s:12,w:700,c:K.T[1]});
 o+=P('M64 66h14',K.DC[1],3)+C(80,66,3,K.DC[1])+P('M112 66h-16',K.T[1],3)+C(94,66,3,K.T[1])+t(86,56,'B7 ↔ CD28',{s:8.8,w:700});
 o+=P('M64 138h14',K.DC[1],3)+C(80,138,3,K.DC[1])+P('M118 138h-22',K.red,3)+C(94,138,3,K.red)+t(86,128,'B7 ↔ CTLA-4',{s:8.8,w:700,c:K.red});
 o+=AB(104,172,1,0)+t(100,204,'ipilimumab',{s:10,w:700})+t(100,217,'(anty-CTLA-4)',{s:9,c:K.mute});
 o+=cell.TU(352,108,32)+C(258,108,36,K.T[0],K.T[1],1.5)+t(252,112,'T',{s:12,w:700,c:K.T[1]});
 o+=P('M294 96h12',K.T[1],3)+C(308,96,3,K.T[1])+P('M322 96h-10',K.TU[1],3)+C(312,96,3,K.TU[1])+t(310,62,'PD-1 ↔ PD-L1',{s:8.8,w:700});
 o+=AB(298,140,1,0)+AB(326,140,1,0,'#5b7a99','#93b1cc');
 o+=tl(300,184,['niwolumab, pembrolizumab','(anty-PD-1)','atezolizumab, durwalumab','(anty-PD-L1)'],{s:9.3,w:700,w2:500});
 return o})());
/* 22. CAR-T */
S.i_car=sv(400,330,(()=>{let o='';
 o+=panel(4,4,150,322,'a','Receptor CAR');
 let g='';
 g+=R(10,150,138,14,'#f3d9c6','#b8612a',4,1)+t(146,145,'błona',{s:8.5,a:'end',c:K.mute});
 g+=E(64,50,13,10,K.H[0],K.H[1])+E(90,50,13,10,K.L[0],K.L[1])+t(64,53,'VH',{s:8,w:700})+t(90,53,'VL',{s:8,w:700})+P('M77 50h0',K.ink,1);
 g+=R(73,62,8,86,'#fff','#7b8890',3,1.2)+R(71,148,12,18,'#5d6b73',null,2)+R(66,168,22,30,K.T[0],K.T[1],6,1.3)+R(66,202,22,42,'#cfe8d7','#2e8b57',6,1.3);
 g+=lead(100,50,108,32,'scFv','start',{s:9.3,w:700})+lead(81,100,96,100,'zawias','start',{s:9.3})+lead(83,157,96,178,'TM','start',{s:9.3}).replace('M83 157L96 178','M83 157L96 176');
 g+=lead(88,183,96,198,['CD28 / 4-1BB','(sygnał 2)'],'start',{s:9}).replace('M88 183L96 198','M88 183L96 196')+lead(88,223,96,232,['CD3ζ','(sygnał 1)'],'start',{s:9});
 g+=antigen(78,30,K.red,6)+t(64,34,'CD19',{s:9,a:'end',w:700,c:K.red})+tl(14,276,['rozpoznaje antygen','bez udziału MHC'],{a:'start',s:9.3,c:K.mute});
 o+=`<g transform="translate(0 18)">${g}</g>`;
 o+=panel(160,4,236,322,'b','Leczenie');
 const step=(y,n,a,b,ic)=>num(178,y,n)+ic+tl(240,y-2,[a,b],{a:'start',s:9.8,w:700,w2:500});
 o+=step(44,'1','Leukafereza','pobranie limfocytów T',cell.T(210,44,12));
 o+=step(100,'2','Modyfikacja genetyczna','wektor lentiwirusowy',cell.T(210,100,12)+cell.VIR(224,88,4));
 o+=step(156,'3','Namnażanie','w laboratorium, tygodnie',[0,1,2].map(i=>cell.T(200+i*12,156+(i%2)*4,7)).join(''));
 o+=step(212,'4','Limfodeplecja','fludarabina + cyklofosfamid',R(200,200,20,26,'#fff','#7b8890',4,1.2)+R(204,208,12,14,'#f6d66b',null,2));
 o+=step(268,'5','Wlew CAR-T','monitorowanie CRS i ICANS',R(198,256,24,28,'#fff','#7b8890',5,1.2)+R(202,262,16,18,K.T[0],null,3));
 [64,120,176,232].forEach(y=>{o+=A(178,y-12,178,y+12,K.mute,0,1.2)});
 o+=tl(170,308,['CRS → tocilizumab; ICANS → GKS'],{a:'start',s:9.3,c:K.red,w:700});
 return o})());
/* 23. cytometr */
S.i_flow=sv(400,270,(()=>{let o='';
 o+=F('M64 14H116V70L98 116H82L64 70Z','#e9f1f5','#7b8890',1.3)+[0,1,2].map(i=>C(90,34+i*12,4,'#e8a33d')).join('')+t(90,10,'próbka',{s:9.5,w:700});
 o+=A(34,42,66,70,'#5b8db8')+A(146,42,114,70,'#5b8db8')+t(10,36,'płyn osłonowy',{s:9.3,a:'start',c:'#2f6fb0'});
 o+=P('M84 116V262M96 116V262','#7b8890',1.2)+[148,226].map(y=>C(90,y,4,'#e8a33d')).join('')+C(90,186,5,'#e8a33d')+C(90,186,11,'#fdecc8',null)+C(90,186,5,'#e8a33d');
 o+=P('M8 186H80',K.red,4)+t(10,178,'laser',{s:10,a:'start',w:700,c:K.red});
 o+=P('M100 186H214',K.red,1.2,'stroke-dasharray="4 3"')+R(216,170,60,32,'#fff','#2f6fb0',6,1.3)+t(246,184,'FSC',{s:10,w:700})+t(246,196,'wielkość',{s:9,c:K.mute});
 o+=P('M98 180L160 120','#2e8b57',1.2,'stroke-dasharray="4 3"')+R(150,92,74,32,'#fff','#2e8b57',6,1.3)+t(187,106,'SSC',{s:10,w:700})+t(187,118,'ziarnistość',{s:9,c:K.mute});
 o+=P('M98 192L148 236','#8257a8',1.2,'stroke-dasharray="4 3"')+R(140,232,102,30,'#fff','#8257a8',6,1.3)+t(191,246,'FL1…FLn',{s:10,w:700})+t(191,257,'filtry barw',{s:9,c:K.mute});
 o+=A(278,186,296,186)+P('M308 30V200H396',K.line,1.3)+t(352,216,'FSC →',{s:9.5,c:K.mute})+`<text transform="rotate(-90 300 115)" x="300" y="115" font-size="9.5" fill="${K.mute}" text-anchor="middle">SSC →</text>`;
 const dots=(cx,cy,n,col,sx,sy)=>{let s='',a=1;for(let i=0;i<n;i++){a=(a*9301+49297)%233280;const u=a/233280;a=(a*9301+49297)%233280;const v=a/233280;s+=C(cx+(u-.5)*sx,cy+(v-.5)*sy,1.8,col)}return s};
 o+=dots(330,176,26,K.T[1],26,22)+dots(356,140,22,'#2e8b57',22,22)+dots(376,72,26,'#8257a8',26,30);
 o+=E(330,176,18,15,'none',K.T[1],1.2)+t(330,204,'limfocyty',{s:8.5,c:K.T[1],w:700});
 o+=t(356,120,'monocyty',{s:8.5,c:'#2e8b57',w:700})+t(372,48,'granulocyty',{s:8.5,c:'#8257a8',w:700});
 return o})());
/* 24. ELISA */
S.i_elisa=sv(400,210,(()=>{let o='';const ti=['Przeciwciało','Antygen','Przeciwciało','Substrat →'],t2=['wychwytujące','z próbki','z enzymem (HRP)','barwny produkt'];
 [0,1,2,3].forEach(i=>{const x=6+i*98;o+=num(x+43,14,String(i+1));o+=(i===3?R(x+3,64,80,70,'#f9e79f',null,6):'')+P(`M${x} 40V128Q${x} 140 ${x+12} 140H${x+74}Q${x+86} 140 ${x+86} 128V40`,'#7b8890',2.2);
  for(const dx of [24,62]){o+=AB(x+dx,122,1,0,'#5b7a99','#93b1cc');if(i>0)o+=antigen(x+dx,104,K.red,6);if(i>1){o+=AB(x+dx,80,1,180);o+=C(x+dx,62,5,'#27ae60','#1e8449',1)}}
  if(i===3)o+=[[30,74],[54,70],[68,78],[42,82]].map(([a,b])=>C(x+a,b,2.6,'#d4ac0d')).join('');
  o+=t(x+43,160,ti[i],{s:9.8,w:700})+t(x+43,173,t2[i],{s:9.3,c:K.mute})});
 o+=t(200,200,'między etapami płukanie; intensywność barwy porównuje się z krzywą wzorcową',{s:9.3,c:K.mute,it:1});
 return o})());
/* 25. PCR */
S.i_pcrc=sv(400,240,(()=>{let o='';
 o+=P('M40 160V20',K.line,1.3)+P('M40 160H262',K.line,1.3)+[[40,'95 °C'],[74,'72 °C'],[108,'55 °C']].map(([y,s])=>P(`M40 ${y}H262`,'#e3e8ea',1)+t(34,y+3.5,s,{s:9.3,a:'end',c:K.mute})).join('');
 o+=P('M40 126L54 40H118L128 108H178L184 74H246L254 40','#c0392b',2.4);
 o+=t(86,32,'denaturacja',{s:9.5,w:700})+t(153,124,'przyłączanie',{s:9.5,w:700})+t(153,136,'starterów',{s:9.5,w:700})+t(214,66,'wydłużanie',{s:9.5,w:700});
 o+=t(150,180,'jeden cykl (ok. 1–2 min) × 30–40',{s:9.8,c:K.mute});
 o+=[1,2,4,8].map((n,i)=>{let s=t(296+i*28,22,String(n),{s:10,w:700});for(let k=0;k<n;k++){const y=34+k*16;s+=R(286+i*28,y,20,3.5,i&&k>=2?'#c0392b':'#5b7a99',null,1.5)+R(286+i*28,y+5.5,20,3.5,i?'#c0392b':'#5b7a99',null,1.5)}return s}).join('');
 o+=t(338,180,'po n cyklach ~2ⁿ kopii',{s:10,w:700})+legend(286,206,[[['#5b7a99','#5b7a99'],'nić matrycy'],[['#c0392b','#c0392b'],'nowa nić']],{s:9.3,dy:14});
 return o})());
/* 26. CRISPR */
S.i_crispr=sv(400,300,(()=>{let o='';
 o+=P('M10 64H390M10 88H390','#5b7a99',3)+[...Array(26)].map((_,i)=>P(`M${18+i*14.6} 66V86`,'#a9bccd',1.4)).join('');
 o+=F('M120 70Q120 22 190 20Q262 22 268 70Q262 118 190 118Q120 116 120 70Z','#d6f0ee','#2c8c84',1.6)+t(140,40,'Cas9',{s:12,w:700,c:'#2c8c84',a:'start'});
 o+=P('M140 60H226Q246 60 250 44Q254 32 240 32',`#d35400`,2.6)+t(176,54,'sgRNA (20 nt)',{s:9.3,w:700,c:'#a04000'});
 o+=R(240,90,40,14,'#fde3c6','#cf7a26',3,1.2)+t(260,101,'PAM',{s:8.5,w:700})+t(300,102,'NGG',{s:9.3,a:'start',c:K.mute});
 o+=P('M224 54V98',K.red,2,'stroke-dasharray="4 3"')+t(224,134,'cięcie obu nici ~3 nt przed PAM',{s:9.5,w:700,c:K.red});
 o+=A(150,146,90,176)+A(250,146,310,176);
 o+=panel(4,178,192,118,null,null)+t(100,196,'NHEJ',{s:11.5,w:700})+P('M24 220H92M108 220H176',K.line,3)+P('M24 230H92M108 230H176',K.line,3)+F('M92 212l8 8-8 8Z',K.red)+t(100,250,'małe insercje / delecje',{s:9.5})+t(100,264,'→ wyłączenie genu',{s:9.5,w:700})+t(100,284,'szybkie, działa zawsze',{s:9,c:K.mute});
 o+=panel(204,178,192,118,null,null)+t(300,196,'HDR',{s:11.5,w:700})+P('M224 220H376M224 230H376',K.line,3)+R(286,216,28,18,'#d5f5e3','#27ae60',3,1.3)+P('M262 208H338','#27ae60',2,'stroke-dasharray="3 2"')+t(300,250,'naprawa według matrycy',{s:9.5})+t(300,264,'→ precyzyjna zmiana',{s:9.5,w:700})+t(300,284,'tylko komórki dzielące się',{s:9,c:K.mute});
 return o})());
/* 27. potencjał komórek macierzystych */
S.i_potency=sv(400,300,(()=>{let o='',g='';
 g+=C(44,60,18,'#fff3c4','#b8931c')+C(44,60,7,'#f2dc8a')+t(44,96,'zygota',{s:9.3})+A(66,60,122,60);
 g+=C(150,60,24,'#fff3c4','#b8931c')+F('M134 50Q150 34 166 50Q160 66 150 66Q140 66 134 50Z','#f0c75e')+t(150,96,'blastocysta',{s:9.3});
 g+=A(176,54,226,40)+cell.T(246,36,13)+t(246,14,'ES / iPSC',{s:9.5,w:700});
 g+=A(246,52,190,128)+A(246,52,246,128)+A(246,52,302,128);
 g+=[[190,'ektoderma','#d6eaf8'],[246,'mezoderma','#fadbd8'],[302,'endoderma','#fcf3cf']].map(([x,l,c])=>C(x,142,13,c,'#7b8890',1.2)+t(x,168,l,{s:9})).join('');
 g+=A(246,176,246,204)+C(246,218,13,K.R[0],K.R[1])+t(246,244,'np. HSC, MSC',{s:9.3});
 g+=A(246,232,214,262)+A(246,232,278,262)+cell.RBC(206,274,10)+cell.N(282,274,11)+t(246,296,'komórki zróżnicowane',{s:9.3,w:700});
 o+=`<g transform="translate(-6 0)">${g}</g>`;
 o+=P('M290 278C392 268 396 56 262 36',K.red,1.8,'stroke-dasharray="5 4"')+A(270,38,256,35,K.red,0,1.6)+tl(342,180,['przeprogramowanie','OCT4, SOX2,','KLF4, c-MYC'],{a:'end',s:9.3,w:700,w2:500,c:K.red});
 o+=tl(8,140,['totipotencjalne:','zygota (też łożysko)'],{a:'start',s:9.3,w:700,w2:500});
 o+=tl(8,186,['pluripotencjalne:','ES, iPSC – każda','komórka ciała'],{a:'start',s:9.3,w:700,w2:500});
 o+=tl(8,240,['multipotencjalne:','komórki macierzyste','tkankowe'],{a:'start',s:9.3,w:700,w2:500});
 return o})());
/* 28. inżynieria tkankowa */
S.i_te=sv(400,240,(()=>{let o='';
 o+=panel(4,6,122,70,null,null)+cell.T(30,40,12)+cell.B(52,30,9)+t(98,34,'Komórki',{s:10.5,w:700})+t(98,48,'własne, MSC,',{s:9})+t(98,60,'iPSC',{s:9});
 o+=panel(4,84,122,70,null,null)+P('M16 98l28 28M16 112l20 20M28 98l16 16M44 98l-28 28M44 112l-20 20M36 98l-16 16','#8c7a5b',1.4)+t(90,112,'Rusztowanie',{s:10.5,w:700})+t(90,126,'kolagen, PLGA,',{s:9})+t(90,138,'tkanka odkomórk.',{s:9});
 o+=panel(4,162,122,70,null,null)+[[22,186],[32,200],[46,190],[24,210]].map(([x,y])=>C(x,y,3,'#e8a33d')).join('')+t(90,190,'Sygnały',{s:10.5,w:700})+t(90,204,'czynniki wzrostu,',{s:9})+t(90,216,'bodźce mechaniczne',{s:9});
 o+=A(128,40,178,104)+A(128,120,178,120)+A(128,198,178,136);
 o+=R(180,62,110,116,'#eef6fa','#5b7a99',14,1.6)+P('M196 96H274M196 120H274M196 144H274M214 78V164M236 78V164M258 78V164','#c9b99a',1.2);
 o+=[...Array(9)].map((_,i)=>cell.T(214+(i%3)*22,96+Math.floor(i/3)*24,6)).join('')+P('M188 170q10-8 20 0t20 0t20 0t20 0t20 0','#5b8db8',1.6)+t(235,196,'bioreaktor',{s:10,w:700})+t(235,209,'przepływ, tlen, obciążenie',{s:9,c:K.mute});
 o+=A(292,120,318,120)+panel(320,84,76,72,null,null)+t(358,112,'implantacja',{s:9.8,w:700})+t(358,126,'lub model',{s:9.3})+t(358,138,'badawczy',{s:9.3});
 return o})());
/* 29. ATMP */
S.i_atmp=sv(400,250,(()=>{let o='';
 const q=(x,y,l,ti,ic,ls)=>panel(x,y,192,118,l,ti)+ic+tl(x+70,y+48,ls,{a:'start',s:9.3});
 o+=q(4,4,'1','Terapia genowa',cell.VIR(28,62,7)+P('M40 64q8-10 16 0t16 0',K.red,2.2),['zmienia lub dodaje gen','Zolgensma (SMA, AAV9)','Luxturna (RPE65)','CAR-T (limfocyty T)']);
 o+=q(204,4,'2','Komórki somatyczne',cell.NK(240,64,14),['komórki istotnie zmienione','działają farmakologicznie,','immunologicznie lub','metabolicznie']);
 o+=q(4,128,'3','Inżynieria tkankowa',P('M16 172l24 24M16 186l16 16M28 172l12 12M40 172l-24 24','#8c7a5b',1.3)+cell.T(28,184,6),['odtwarza tkankę','Holoclar (rąbek rogówki)','Spherox (chrząstka)']);
 o+=q(204,128,'4','Produkty złożone',R(224,166,30,30,'#e9ecee','#7b8890',5,1.2)+cell.T(239,181,8),['ATMP + wyrób medyczny,','np. komórki na matrycy','lub implancie']);
 return o})());
/* 30. terapia genowa in vivo / ex vivo */
S.i_gt=sv(400,250,(()=>{let o='';const man=(x,y,c='#d5dde3')=>C(x,y-26,11,c,'#7b8890',1.2)+F(`M${x-20} ${y+12}C${x-20} ${y-14} ${x+20} ${y-14} ${x+20} ${y+12}Z`,c,'#7b8890',1.2);
 o+=panel(4,4,192,242,'a','In vivo');o+=panel(204,4,192,242,'b','Ex vivo');
 o+=`<polygon points="40,74 54,66 68,74 68,90 54,98 40,90" fill="#fde3c6" stroke="#cf7a26" stroke-width="1.3"/>`+t(54,116,'wektor AAV',{s:9.5,w:700})+A(74,84,118,96)+man(146,110);
 o+=tl(100,160,['podanie do krwi, oka','lub płynu mózgowo-','-rdzeniowego'],{s:9.3,c:K.mute})+tl(100,212,['np. SMA (AAV9),','dystrofia siatkówki (RPE65)'],{s:9.3,w:700});
 o+=man(240,110)+A(262,84,296,66,K.line,-6)+t(282,58,'pobranie',{s:9,c:K.mute})+R(300,46,70,40,'#eef6fa','#5b7a99',8,1.3)+t(335,62,'modyfikacja',{s:9,w:700})+t(335,75,'(lentiwirus, CRISPR)',{s:7.8,c:K.mute});
 o+=A(335,88,335,118)+cell.T(335,134,10)+A(322,140,266,112,K.line,-8)+t(300,150,'podanie',{s:9,c:K.mute});
 o+=tl(300,186,['np. CAR-T, eksagamglogen','autotemcel (anemia','sierpowata, β-talasemia)'],{s:9.3,w:700});
 return o})());
/* ---------- rejestracja ---------- */
const CAPS={"i_arms": ["Odporność wrodzona i nabyta w czasie zakażenia", "Odporność wrodzona działa od pierwszych minut i godzin, ale „rozpoznaje” tylko wspólne wzorce drobnoustrojów. Odporność nabyta potrzebuje kilku dni na namnożenie swoistych klonów limfocytów, za to jest precyzyjna i zostawia pamięć – przy ponownym kontakcie zadziała szybciej i silniej."], "i_extrav": ["Jak leukocyt wychodzi z naczynia do miejsca zapalenia", "Najpierw selektyny śródbłonka spowalniają leukocyt (toczenie), chemokiny aktywują jego integryny, które wiążą ICAM-1 i zatrzymują komórkę. Potem leukocyt przeciska się między komórkami śródbłonka i podąża za gradientem chemoatraktantów. Brak integryny β2 (CD18) to niedobór adhezji leukocytów typu 1 (LAD-1): zakażenia bez ropy i opóźnione odpadnięcie pępowiny."], "i_compl": ["Trzy drogi aktywacji dopełniacza i ich wspólny finał", "Wszystkie drogi prowadzą do konwertazy C3, która tnie C3 na C3a i C3b. C3b opłaszcza drobnoustrój (opsonizacja) i tworzy konwertazę C5. C5b zapoczątkowuje kompleks atakujący błonę (C5b–9). Konwertazę C3 drogi klasycznej i lektynowej oznacza się tradycyjnie C4b2a (w nowszej nomenklaturze C4b2b). Niedobory C5–C9: nawracające zakażenia Neisseria; niedobór C1-INH: obrzęk naczynioruchowy (bradykinina)."], "i_hemat": ["Krwiotworzenie – skąd pochodzą komórki odpornościowe", "Wszystkie komórki krwi pochodzą z krwiotwórczej komórki macierzystej (HSC) w szpiku. Linia mieloidalna daje komórki odporności wrodzonej (granulocyty, monocyty, komórki tuczne) oraz erytrocyty i płytki; linia limfoidalna – limfocyty B, T i komórki NK. Limfocyty T kończą dojrzewanie w grasicy."], "i_lnode": ["Budowa węzła chłonnego", "Antygen i komórki dendrytyczne przypływają naczyniami chłonnymi doprowadzającymi. Limfocyty B skupiają się w grudkach kory (z ośrodkami rozmnażania po aktywacji), limfocyty T – w strefie przykorowej, do której wnikają z krwi przez żyłki z wysokim śródbłonkiem (HEV). W rdzeniu leżą komórki plazmatyczne; chłonka odpływa naczyniem odprowadzającym we wnęce."], "i_ab": ["Budowa przeciwciała (IgG)", "Każde przeciwciało ma dwa łańcuchy ciężkie i dwa lekkie połączone mostkami disiarczkowymi. Domeny zmienne (VH i VL) na końcach ramion tworzą miejsce wiązania antygenu – ich hiperzmienne pętle (CDR) decydują o swoistości. Fragment Fc wiąże receptory Fc na komórkach, dopełniacz (C1q) i FcRn (przejście przez łożysko, długi okres półtrwania IgG). Papaina tnie powyżej mostków w zawiasie i daje dwa Fab i jeden Fc."], "i_igcls": ["Pięć klas immunoglobulin", "IgG stanowi większość przeciwciał surowicy i jako jedyna przechodzi przez łożysko. IgM (pentamer z łańcuchem J) pojawia się pierwsza i najsilniej aktywuje dopełniacz. IgA w wydzielinach to dimer z łańcuchem J i fragmentem wydzielniczym. IgE wiąże się z FcεRI na mastocytach (alergia, pasożyty). IgD z IgM jest receptorem naiwnych limfocytów B."], "i_mhc": ["Dwie drogi prezentacji antygenu", "MHC klasy I jest na wszystkich komórkach jądrzastych i pokazuje limfocytom T CD8+ peptydy z białek powstających w cytoplazmie (np. wirusowych). MHC klasy II mają głównie komórki prezentujące (dendrytyczne, makrofagi, limfocyty B); pokazują limfocytom T CD4+ peptydy z białek wchłoniętych z zewnątrz. Komórki dendrytyczne potrafią też umieścić antygen zewnętrzny na MHC I (prezentacja krzyżowa)."], "i_thymus": ["Dojrzewanie limfocytów T w grasicy", "Tymocyty wędrują od kory do rdzenia. W korze przeżywają tylko te, których receptor TCR słabo rozpoznaje własne MHC (selekcja pozytywna) – one „wybierają” CD4 lub CD8. W rdzeniu komórki nabłonkowe dzięki AIRE pokazują białka narządowe; tymocyty reagujące z nimi zbyt silnie giną albo stają się limfocytami Treg (selekcja negatywna). Większość tymocytów obumiera."], "i_3sig": ["Trzy sygnały aktywacji limfocytu T", "Sam sygnał 1 (TCR rozpoznaje peptyd na MHC) bez kostymulacji wywołuje anergię – to jeden z mechanizmów tolerancji. Sygnał 2 dają cząsteczki B7 (CD80/CD86) komórki dendrytycznej wiążące CD28. Cytokiny (sygnał 3) kierują różnicowaniem. CTLA-4 i PD-1 hamują odpowiedź – ich blokada to podstawa immunoterapii nowotworów."], "i_th": ["Subpopulacje limfocytów T pomocniczych", "Naiwny limfocyt CD4+ różnicuje się zależnie od cytokin obecnych podczas aktywacji. Każda subpopulacja ma swój „główny” czynnik transkrypcyjny i zestaw wydzielanych cytokin. Nadmiar Th1/Th17 sprzyja chorobom autoimmunologicznym, Th2 – alergii, a niedobór Treg (mutacja FOXP3) daje zespół IPEX."], "i_gc": ["Ośrodek rozmnażania – gdzie przeciwciała „uczą się” lepiej wiązać", "Limfocyt B, który związał antygen, dostaje pomoc od limfocytu Tfh (CD40L–CD40, IL-21). W strefie ciemnej ośrodka rozmnażania intensywnie się dzieli, a enzym AID wprowadza mutacje do genów regionów zmiennych (hipermutacja somatyczna). W strefie jasnej komórki z najlepiej wiążącym receptorem dostają sygnał przeżycia – to dojrzewanie powinowactwa. AID odpowiada też za przełączanie klas (brak CD40L lub AID → zespół hiper-IgM)."], "i_resp": ["Odpowiedź pierwotna i wtórna", "Przy pierwszym kontakcie przeciwciała pojawiają się po 5–10 dniach, najpierw IgM. Przy ponownym kontakcie limfocyty pamięci reagują w 1–3 dni, wytwarzają głównie IgG o wyższym powinowactwie i w znacznie większej ilości. Na tym opierają się dawki przypominające szczepionek. Wykryte IgM świadczą zwykle o świeżym zakażeniu."], "i_mab": ["Jak czytać nazwy przeciwciał monoklonalnych", "Końcówka mówi, ile białka jest ludzkiego: im więcej, tym mniejsze ryzyko przeciwciał przeciw lekowi. Ten system obowiązywał dla leków nazwanych przed 2017 r. – nowsze przeciwciała mają końcówki -tug, -bart, -mig lub -ment i nazwa nie zdradza już pochodzenia. Białka fuzyjne z receptorem mają końcówkę -cept (etanercept, abatacept)."], "i_bio": ["Leki biologiczne – cel i przykłady", "Przed lekami anty-TNF i innymi silnymi immunosupresantami wyklucza się utajoną gruźlicę (IGRA lub próba tuberkulinowa) i WZW B. Rytuksymab usuwa limfocyty B na wiele miesięcy – szczepienia najlepiej podać przed leczeniem."], "i_tol": ["Tolerancja centralna i obwodowa", "Tolerancja centralna usuwa najbardziej autoreaktywne limfocyty już w grasicy i szpiku, ale część z nich zawsze ucieka. Pilnują ich mechanizmy obwodowe. Defekt pojedynczego genu tych mechanizmów daje ciężką autoimmunizację: AIRE – APECED (APS-1), FOXP3 – IPEX, Fas lub FasL – ALPS, CTLA-4 – haploniewydolność CTLA-4."], "i_hyp": ["Cztery typy nadwrażliwości (Gell i Coombs)", "Typy I–III zależą od przeciwciał, typ IV od limfocytów T. W typie II przeciwciało wiąże antygen utrwalony na komórce lub tkance; w typie III krążące kompleksy odkładają się w ścianach naczyń, kłębuszkach i stawach. Typ IV rozwija się po 48–72 godzinach."], "i_pid": ["Gdzie „psuje się” odporność – mapa wrodzonych niedoborów", "Miejsce bloku tłumaczy obraz kliniczny. Blok przed rozdzieleniem linii T i B (SCID) daje ciężkie zakażenia od pierwszych miesięcy życia, w tym oportunistyczne. Brak limfocytów B (XLA) to zakażenia bakteriami otoczkowymi po 6. miesiącu, gdy znikają przeciwciała matki. Defekt fagocytów (CGD) – ropnie gronkowcowe i grzybice (Aspergillus)."], "i_rej": ["Rodzaje odrzucania przeszczepu w czasie", "Nadostremu odrzucaniu zapobiega zgodność ABO i próba krzyżowa (cross-match) przed przeszczepieniem. Ostre odrzucanie komórkowe zwykle dobrze odpowiada na pulsy glikokortykosteroidów. Przewlekła waskulopatia i włóknienie są dziś główną przyczyną utraty narządu po latach."], "i_isup": ["Gdzie działają leki immunosupresyjne – aktywacja limfocytu T", "Inhibitory kalcyneuryny (cyklosporyna, takrolimus) blokują NFAT i transkrypcję IL-2. Inhibitory mTOR (syrolimus, ewerolimus) blokują przekazywanie sygnału z receptora IL-2, czyli przejście do proliferacji. Mykofenolan i azatiopryna hamują syntezę puryn potrzebnych do podziałów. Bazyliksymab blokuje CD25 (receptor IL-2), belatacept – kostymulację, a globulina antytymocytarna (ATG) usuwa limfocyty T."], "i_abo": ["Układ ABO – co komu można przetoczyć", "Naturalne przeciwciała anty-A i anty-B (klasy IgM) pojawiają się w pierwszych miesiącach życia bez kontaktu z obcą krwią. Dlatego niezgodność ABO grozi ostrą hemolizą już przy pierwszym przetoczeniu. Przed każdą transfuzją wykonuje się badanie zgodności serologicznej (próbę krzyżową), a przy łóżku chorego – sprawdzenie grupy biorcy."], "i_cycle": ["Cykl odporności przeciwnowotworowej", "Odporność przeciwnowotworowa to powtarzający się cykl. Nowotwór może go przerwać na każdym etapie, np. tracąc MHC I, wydzielając TGF-β lub wystawiając PD-L1. Inhibitory CTLA-4 działają głównie w fazie aktywacji w węźle, a inhibitory PD-1/PD-L1 – w guzie, gdzie limfocyty mają zabić komórki nowotworowe. Schemat według koncepcji Chen i Mellman (Immunity, 2013)."], "i_icb": ["Jak działają inhibitory punktów kontrolnych", "CTLA-4 konkuruje z CD28 o cząsteczki B7 i wygasza aktywację limfocytów w węźle. PD-1 na zmęczonym limfocycie po związaniu PD-L1 komórki nowotworowej hamuje jego działanie. Przeciwciała blokujące „zwalniają hamulec”. Skutkiem ubocznym są immunologiczne działania niepożądane (irAE): zapalenie jelita grubego, skóry, wątroby, tarczycy, przysadki, płuc."], "i_car": ["Limfocyt CAR-T – budowa receptora i droga leczenia", "Chimeryczny receptor antygenowy łączy fragment przeciwciała (scFv) rozpoznający antygen na powierzchni komórki, np. CD19 lub BCMA, z domenami sygnałowymi limfocytu T. Dzięki temu limfocyt zabija komórkę nowotworową bez udziału MHC. Groźne działania niepożądane to zespół uwalniania cytokin (CRS – leczony tocilizumabem) i neurotoksyczność (ICANS – glikokortykosteroidy)."], "i_vtab": ["Rodzaje szczepionek", "Szczepionki żywe (atenuowane) dają silną i długą odporność, ale są przeciwwskazane w ciąży i w ciężkich niedoborach odporności. Szczepionki skoniugowane łączą cukier otoczki z białkiem nośnikowym, dzięki czemu odpowiedź staje się T-zależna i działa u niemowląt poniżej 2. roku życia."], "i_flow": ["Jak działa cytometr przepływowy", "Płyn osłonowy ustawia komórki jedna za drugą (ogniskowanie hydrodynamiczne). Każda przecina wiązkę lasera: światło rozproszone do przodu (FSC) odpowiada wielkości komórki, rozproszone pod kątem prostym (SSC) – jej ziarnistości. Przeciwciała znakowane fluorochromami (np. anty-CD4) świecą w innych kolorach, a filtry kierują je do osobnych detektorów. Wynik to wykres punktowy, na którym zaznacza się populacje (bramkowanie)."], "i_elisa": ["ELISA kanapkowa krok po kroku", "Przeciwciało wychwytujące jest przytwierdzone do dna studzienki. Po dodaniu próbki wiąże badany antygen; nadmiar się wypłukuje. Drugie przeciwciało, sprzężone z enzymem (np. peroksydazą chrzanową), wiąże inny epitop antygenu. Enzym zmienia bezbarwny substrat w barwny produkt – intensywność barwy, porównana z krzywą wzorcową, odpowiada stężeniu antygenu."], "i_pcrc": ["PCR – jeden cykl i wykładniczy przyrost", "Każdy cykl składa się z trzech temperatur: rozdzielenie nici (ok. 95°C), przyłączenie starterów (zwykle 50–65°C, zależnie od starterów) i wydłużanie przez termostabilną polimerazę (72°C). Liczba kopii w każdym cyklu w przybliżeniu się podwaja, więc po 30 cyklach z jednej cząsteczki powstaje ok. 10⁹ kopii. W real-time PCR wartość Ct to cykl, w którym fluorescencja przekracza próg – im mniej materiału, tym wyższe Ct."], "i_crispr": ["Edycja genów CRISPR-Cas9", "Krótkie RNA prowadzące (sgRNA) jest komplementarne do wybranego fragmentu DNA i kieruje tam nukleazę Cas9. Cas9 przecina obie nici kilka nukleotydów przed sekwencją PAM (dla Cas9 ze S. pyogenes: NGG). Komórka naprawia pęknięcie łączeniem niehomologicznych końców (NHEJ), co zwykle wyłącza gen przez małe insercje lub delecje, albo – gdy podamy matrycę – naprawą homologiczną (HDR), która wprowadza precyzyjną zmianę. Ex vivo zastosowano to np. w terapii eksagamglogen autotemcel (anemia sierpowata, β-talasemia)."], "i_potency": ["Potencjał komórek macierzystych", "Im wyżej na schemacie, tym więcej typów komórek może powstać. Zygota i najwcześniejsze blastomery są totipotencjalne (dają też łożysko). Komórki zarodkowe i indukowane pluripotencjalne (iPSC) mogą dać każdą komórkę ciała. Komórki macierzyste dorosłych są multi- lub unipotencjalne. iPSC uzyskuje się, wprowadzając do zróżnicowanych komórek cztery czynniki transkrypcyjne (Yamanaka, Nagroda Nobla 2012)."], "i_te": ["Inżynieria tkankowa – trzy składniki", "Klasyczna triada to komórki, rusztowanie (biomateriał nadający kształt i podparcie) i sygnały – czynniki wzrostu oraz bodźce mechaniczne. Konstrukt dojrzewa w bioreaktorze, który zapewnia przepływ pożywki, tlen i obciążenia. Rusztowanie powinno być biozgodne, mieć odpowiednią porowatość i rozkładać się w tempie, w jakim powstaje nowa tkanka."], "i_atmp": ["Produkty lecznicze terapii zaawansowanej (ATMP) w UE", "Rozporządzenie (WE) nr 1394/2007 dzieli ATMP na cztery grupy; rejestruje je centralnie Europejska Agencja Leków po opinii Komitetu ds. Terapii Zaawansowanych (CAT). CAR-T w UE są produktami terapii genowej, bo komórki modyfikuje się genetycznie. Przykłady na schemacie to leki dopuszczone w UE; aktualny status pozwolenia warto sprawdzić w rejestrze EMA."], "i_gt": ["Terapia genowa in vivo i ex vivo", "In vivo wektor (najczęściej AAV) podaje się bezpośrednio choremu – do krwi, oka lub płynu mózgowo-rdzeniowego. Ex vivo pobiera się komórki chorego (np. krwiotwórcze lub limfocyty T), modyfikuje je w laboratorium (lentiwirus, CRISPR) i podaje z powrotem. Wektory AAV rzadko integrują się z genomem; lentiwirusy integrują się, więc teoretycznie niosą ryzyko mutagenezy insercyjnej."]};
for(const [k,s] of Object.entries(S))FIGS.F[k]={t:CAPS[k][0],c:CAPS[k][1],s,src:SRC};
FIGS.F.i_bio={t:'Leki biologiczne – cel i przykłady',c:'Przed lekami anty-TNF i innymi silnymi immunosupresantami wyklucza się utajoną gruźlicę (IGRA lub próba tuberkulinowa) i WZW B. Rytuksymab usuwa limfocyty B na wiele miesięcy – szczepienia najlepiej podać przed leczeniem.',
 h:`<table class="ptab"><thead><tr><th>Cel</th><th>Leki</th><th>Główne wskazania</th></tr></thead><tbody>
 <tr><th>TNF-α</th><td>infliksymab, adalimumab, etanercept (białko fuzyjne), certolizumab, golimumab</td><td>RZS, ZZSK, łuszczyca, choroba Leśniowskiego-Crohna, WZJG</td></tr>
 <tr><th>receptor IL-6</th><td>tocilizumab, sarilumab</td><td>RZS, olbrzymiokomórkowe zapalenie tętnic, zespół uwalniania cytokin</td></tr>
 <tr><th>IL-1</th><td>anakinra, kanakinumab</td><td>choroby autozapalne (CAPS), choroba Stilla</td></tr>
 <tr><th>IL-17A / IL-23 / IL-12+23 (p40)</th><td>sekukinumab, iksekizumab / guselkumab, risankizumab / ustekinumab</td><td>łuszczyca, ŁZS, ZZSK; IL-23 i p40 także Crohn</td></tr>
 <tr><th>IL-4Rα / IL-5 / IgE</th><td>dupilumab / mepolizumab, benralizumab (IL-5R) / omalizumab</td><td>AZS, astma eozynofilowa, pokrzywka przewlekła</td></tr>
 <tr><th>CD20</th><td>rytuksymab, okrelizumab, ofatumumab</td><td>chłoniaki B, RZS, zapalenia naczyń ANCA, SM</td></tr>
 <tr><th>kostymulacja CD80/86</th><td>abatacept (CTLA-4-Ig), belatacept</td><td>RZS; zapobieganie odrzucaniu nerki</td></tr>
 <tr><th>integryna α4β7 / α4</th><td>wedolizumab / natalizumab</td><td>WZJG, Crohn / SM (ryzyko PML)</td></tr>
 <tr><th>BAFF (BLyS)</th><td>belimumab</td><td>toczeń rumieniowaty układowy</td></tr>
 <tr><th>JAK (małe cząsteczki)</th><td>tofacytynib, baricytynib, upadacytynib</td><td>RZS, AZS, WZJG</td></tr></tbody></table>`};
FIGS.F.i_abo={t:'Układ ABO – co komu można przetoczyć',c:'Naturalne przeciwciała anty-A i anty-B (klasy IgM) pojawiają się w pierwszych miesiącach życia bez kontaktu z obcą krwią. Dlatego niezgodność ABO grozi ostrą hemolizą już przy pierwszym przetoczeniu. Przed każdą transfuzją wykonuje się badanie zgodności serologicznej (próbę krzyżową), a przy łóżku chorego – sprawdzenie grupy biorcy.',
 h:`<table class="ptab"><thead><tr><th>Grupa</th><th>Antygen na krwinkach</th><th>Przeciwciała w osoczu</th><th>Może dostać KKCz</th><th>Może dostać osocze</th></tr></thead><tbody>
 <tr><th>0</th><td>brak</td><td>anty-A i anty-B</td><td>0</td><td>0, A, B, AB</td></tr>
 <tr><th>A</th><td>A</td><td>anty-B</td><td>A, 0</td><td>A, AB</td></tr>
 <tr><th>B</th><td>B</td><td>anty-A</td><td>B, 0</td><td>B, AB</td></tr>
 <tr><th>AB</th><td>A i B</td><td>brak</td><td>AB, A, B, 0</td><td>AB</td></tr></tbody></table>
 <p class="note" style="margin-top:8px">Uniwersalny dawca krwinek: 0 Rh−. Uniwersalny dawca osocza: AB. KKCz – koncentrat krwinek czerwonych.</p>`};
FIGS.F.i_vtab={t:'Rodzaje szczepionek',c:'Szczepionki żywe (atenuowane) dają silną i długą odporność, ale są przeciwwskazane w ciąży i w ciężkich niedoborach odporności. Szczepionki skoniugowane łączą cukier otoczki z białkiem nośnikowym, dzięki czemu odpowiedź staje się T-zależna i działa u niemowląt poniżej 2. roku życia.',
 h:`<table class="ptab"><thead><tr><th>Rodzaj</th><th>Jak działa</th><th>Przykłady</th></tr></thead><tbody>
 <tr><th>Żywe atenuowane</th><td>osłabiony drobnoustrój namnaża się w organizmie</td><td>MMR, ospa wietrzna, BCG, rotawirusy, żółta gorączka</td></tr>
 <tr><th>Inaktywowane (całe)</th><td>zabity drobnoustrój</td><td>IPV (polio), WZW A, wścieklizna, kleszczowe zapalenie mózgu</td></tr>
 <tr><th>Podjednostkowe / rekombinowane</th><td>wybrane białko, często z adiuwantem</td><td>WZW B (HBsAg), HPV (VLP), półpasiec (gE, rekombinowana), krztusiec bezkomórkowy</td></tr>
 <tr><th>Toksoidy (anatoksyny)</th><td>unieczynniona toksyna</td><td>tężec, błonica</td></tr>
 <tr><th>Skoniugowane</th><td>polisacharyd + białko nośnikowe → odpowiedź T-zależna</td><td>Hib, pneumokoki (PCV), meningokoki ACWY</td></tr>
 <tr><th>mRNA i wektorowe</th><td>komórki chorego same wytwarzają antygen</td><td>COVID-19, RSV (mRNA); Ebola (wektor)</td></tr></tbody></table>`};

for(const k of ['i_bio','i_abo','i_vtab'])FIGS.F[k].src=SRC;
Object.assign(IMMU.FIGS,{
 'Odporność wrodzona i zapalenie':['i_arms','i_extrav'],'Układ dopełniacza':['i_compl'],'Narządy limfatyczne i komórki układu odpornościowego':['i_hemat','i_lnode'],
 'Przeciwciała':['i_ab','i_igcls'],'MHC i prezentacja antygenu':['i_mhc'],'Limfocyty T':['i_thymus','i_3sig','i_th'],'Limfocyty B i odpowiedź humoralna':['i_gc','i_resp'],
 'Cytokiny i leki biologiczne':['i_mab','i_bio'],'Tolerancja i choroby autoimmunologiczne':['i_tol'],'Nadwrażliwość i anafilaksja':['i_hyp'],'Niedobory odporności':['i_pid'],
 'Transplantologia i immunologia krwi':['i_rej','i_isup','i_abo'],'Immunologia nowotworów i immunoterapia':['i_cycle','i_icb','i_car'],'Szczepienia i diagnostyka immunologiczna':['i_vtab'],
 'Technologie w medycynie: cytometria, ELISA, PCR, sekwencjonowanie':['i_flow','i_elisa','i_pcrc','i_crispr'],'Komórki macierzyste i regeneracja tkanek':['i_potency'],
 'Inżynieria tkankowa, biomateriały i organoidy':['i_te'],'Terapie komórkowe i genowe (ATMP)':['i_atmp','i_gt','i_car']});
})();
