/* Mikrobiologia: schematy własne (SVG) w stylu atlasu. */
(()=>{if(!window.MIKRO||!window.FIGS)return;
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
const T={},S={};
/* pomocnicze dla mikrobiologii */
const bact={
 coccus:(x,y,r=9,c=K.P)=>C(x,y,r,c[0],c[1],1.4),
 rod:(x,y,w=34,h=14,c=K.BAC,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})">${R(-w/2,-h/2,w,h,c[0],c[1],h/2,1.4)}</g>`,
 spore:(x,y,w=34,h=14,c=K.BAC,pos=0,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})">${R(-w/2,-h/2,w,h,c[0],c[1],h/2,1.4)}${E(pos*w/2*0.85,0,h*.55,h*.55,'#fff7e0',K.L[1],1.6)}</g>`,
 yeast:(x,y,r=11,bud=1)=>E(x,y,r,r*.85,'#fff3c4',K.L[1],1.4)+(bud?E(x+r*1.15,y-r*.5,r*.5,r*.42,'#fff3c4',K.L[1],1.4):''),
 spiral:(x,y,w=40,n=3,c=K.N)=>{let d=`M${x-w/2} ${y}`;for(let i=0;i<n;i++){const s=w/n;d+=`q${s/4} -9 ${s/2} 0q${s/4} 9 ${s/2} 0`}return P(d,c[1],3.5)},
 comma:(x,y,c=K.T)=>P(`M${x-16} ${y+8}q14 -16 32 -12`,c[1],4)+P(`M${x+16} ${y-4}q8 -6 14 -12`,c[1],1.6)};

/* 1. mikrobiota */
T.k_biota=['Mikrobiota człowieka: gdzie mieszkają drobnoustroje','Jelito grube zawiera najwięcej bakterii, w ponad 99% beztlenowych. Krew, płyn mózgowo-rdzeniowy, dolne drogi oddechowe i jamy surowicze są prawidłowo jałowe – wyhodowanie z nich bakterii zawsze wymaga wyjaśnienia.'];
S.k_biota=sv(400,300,(()=>{let o='';
 o+=F('M200 14c26 0 44 20 44 44c0 16-8 26-8 34c0 6 16 10 30 18c22 12 34 26 38 56l10 86c2 14-2 22-14 24l-14 2l-6 22H110l-6-22l-14-2c-12-2-16-10-14-24l10-86c4-30 16-44 38-56c14-8 30-12 30-18c0-8-8-18-8-34c0-24 18-44 44-44Z','#f7fbfd','#c9d3d8',1.6);
 const spot=(x,y,lab,det,col)=>C(x,y,6,col[0],col[1],1.6)+lead(x,y,x<200?34:366,y,[lab,det],x<200?'end':'start',{s:8.8,dy:-2});
 o+=spot(200,30,'skóra','CoNS, C. acnes, Malassezia',K.DC);
 o+=spot(214,66,'jama ustna i gardło','paciorkowce zieleniejące, beztlenowce',K.B);
 o+=spot(176,118,'płuca poniżej krtani','JAŁOWE',K.R);
 o+=spot(216,150,'żołądek','mało bakterii (kwas), H. pylori',K.L);
 o+=spot(196,196,'jelito grube','> 99% beztlenowce, 10¹¹–10¹² / g',K.BAC);
 o+=spot(178,248,'pochwa','Lactobacillus, pH 3,8–4,5',K.P);
 o+=spot(232,118,'krew, PMR, stawy','JAŁOWE',K.R);
 o+=t(200,292,'Mikrobiota chroni przed kolonizacją patogenami (oporność na kolonizację).',{s:9.5,c:K.mute});
 return o})());

/* 2. komórka bakteryjna */
T.k_cell=['Komórka bakteryjna: elementy podstawowe i dodatkowe','Elementy podstawowe (ściana, błona, cytoplazma, rybosomy, nukleoid) ma każda typowa bakteria; elementy dodatkowe (otoczka, rzęski, fimbrie, plazmidy, przetrwalnik, inkluzje) – tylko część. Rybosom 70S, peptydoglikan i brak błony jądrowej to cele antybiotyków.'];
S.k_cell=sv(400,280,(()=>{let o='';
 o+=E(200,140,150,86,'#eaf4fb','#7aa8c9',2);o+=E(200,140,142,78,'#d8e8f8','#2f6fb0',2.4);o+=E(200,140,134,70,'#fdfbf5','#c0a06a',2.2);o+=E(200,140,128,64,'#f7fbfd','#c9d3d8',1.6);
 o+=P('M90 112q20 -18 48 -10q30 10 58 -4q24 -12 48 4q16 10 24 26q-16 26 -48 26q-30 0 -52 -12q-24 -12 -48 -4q-24 8 -36 -8Z',K.G[1],2.2);
 o+=t(200,120,'nukleoid (kolisty chromosom)',{s:9.5,w:700,c:K.G[1]});
 [[150,162],[176,170],[204,160],[232,168],[258,158],[130,150],[272,146]].forEach(([x,y])=>{o+=C(x,y,4.5,K.P[0],K.P[1],1)+C(x,y+5,3.2,'#c8bfee')});
 o+=t(204,192,'rybosomy 70S (30S + 50S)',{s:9,c:K.P[1]});
 o+=C(292,112,10,'none',K.O||K.DC[1],2.4)+t(292,116,'p',{s:9,w:700,c:K.DC[1]});
 o+=P('M58 140q-22 -16 -34 -2q-14 16 2 28q16 12 30 -4',K.line,3);
 [[66,96],[72,184],[96,80],[110,196]].forEach(([x,y])=>{o+=P(`M${x} ${y}L${x-22} ${y-10}`,K.mute,1.6)});
 o+=lead(200,58,200,20,['otoczka (polisacharyd)'],'middle',{s:9.5,dy:0});
 o+=lead(214,66,330,30,['ściana: peptydoglikan'],'start',{s:9.5});
 o+=lead(216,76,330,48,['błona cytoplazmatyczna z PBP'],'start',{s:9.5});
 o+=lead(24,150,20,210,['rzęska (flagelina)'],'start',{s:9.5});
 o+=lead(80,186,36,246,['fimbrie (pilina)'],'start',{s:9.5});
 o+=lead(292,112,352,92,['plazmid'],'start',{s:9.5});
 o+=lead(232,168,330,214,['cytoplazma z inkluzjami'],'start',{s:9.5});
 o+=R(6,252,184,22,K.BAC[0],K.BAC[1],8,1)+t(98,267,'podstawowe: ściana, błona, cytoplazma, rybosomy, nukleoid',{s:8.6,w:600});
 o+=R(200,252,194,22,K.DC[0],K.DC[1],8,1)+t(297,267,'dodatkowe: otoczka, rzęski, fimbrie, plazmidy, spory',{s:8.6,w:600});
 return o})());

/* 3. ściana Gram+ i Gram− */
T.k_gram=['Ściana bakterii Gram-dodatnich i Gram-ujemnych','Gram-dodatnie mają grubą mureinę z kwasami tejchojowymi; Gram-ujemne – cienką mureinę, przestrzeń periplazmatyczną (tam działają β-laktamazy) i błonę zewnętrzną z LPS. Stąd różnice w barwieniu i w działaniu antybiotyków.'];
S.k_gram=sv(400,300,(()=>{let o='';
 const col=(x0,lab,gp)=>{let s=t(x0+90,20,lab,{s:12,w:700,c:gp?K.P[1]:K.R[1]});
  let y=30;
  if(!gp){s+=R(x0,y,180,26,'#cfe3f5','#2f6fb0',4,1.4);
   [0,1,2,3,4].forEach(i=>{s+=P(`M${x0+16+i*36} ${y+2}v22`,'#2f6fb0',1)});
   [0,1,2].forEach(i=>{s+=R(x0+26+i*60,y+4,16,18,'#fff','#2f6fb0',3,1.2)});
   s+=t(x0+90,y+17,'błona zewnętrzna + LPS',{s:8.6,w:700,c:'#1d4f80'});
   [0,1,2,3].forEach(i=>{s+=P(`M${x0+22+i*44} ${y}v-16`,K.red,2)+C(x0+22+i*44,y-20,4,K.red)});
   s+=t(x0+90,y-26,'antygen O (wielocukier)',{s:8.4,c:K.red});
   y+=26;s+=R(x0,y,180,34,'#f7fbfd','#c9d3d8',0,1)+t(x0+90,y+20,'przestrzeń periplazmatyczna',{s:8.6,c:K.mute});
   [0,1,2].forEach(i=>{s+=C(x0+40+i*52,y+16,8,'#f5c9c3','#b23a2c',1.2)+t(x0+40+i*52,y+19,'βL',{s:7,w:700,c:'#b23a2c'})});
   y+=34;s+=R(x0,y,180,12,'#e3d3b2','#a0845a',0,1.4)+t(x0+90,y+9,'peptydoglikan (cienki)',{s:8,w:700});y+=12}
  else{y=56;s+=R(x0,y,180,54,'#e3d3b2','#a0845a',0,1.6)+t(x0+90,y+22,'peptydoglikan (gruby)',{s:9,w:700});
   [0,1,2,3,4].forEach(i=>{s+=P(`M${x0+22+i*36} ${y+50}v-62`,K.L[1],2.2)+C(x0+22+i*36,y-14,4,K.L[1])});
   s+=t(x0+90,y-22,'kwasy tejchojowe',{s:8.6,c:K.L[1]});
   s+=t(x0+90,y+44,'(20–80 nm, wiele warstw)',{s:8,c:K.mute});y+=54}
  s+=R(x0,y,180,18,'#f3c7bf','#c0675a',0,1.4)+t(x0+90,y+13,'błona cytoplazmatyczna',{s:8.4,w:700});
  [0,1,2,3].forEach(i=>{s+=C(x0+30+i*40,y+9,6,'#fff','#c0675a',1.4)+t(x0+30+i*40,y+12,'PBP',{s:6,w:700,c:'#b23a2c'})});
  s+=R(x0,y+18,180,24,'#fdfbf5',null,0)+t(x0+90,y+34,'cytoplazma',{s:8.6,c:K.mute});
  return s};
 o+=col(6,'Gram-dodatnia (fioletowa)',1);o+=col(214,'Gram-ujemna (różowa)',0);
 o+=R(6,212,388,80,K.bg,'#dfe6e9',10,1);
 o+=t(16,230,'Tylko Gram+: gruba mureina, kwasy tejchojowe i lipotejchojowe, przetrwalniki.',{s:9.4,a:'start'});
 o+=t(16,248,'Tylko Gram−: błona zewnętrzna z LPS (lipid A = endotoksyna), poryny, wyraźna periplazma.',{s:9.4,a:'start'});
 o+=t(16,266,'Gram− są naturalnie oporne na wankomycynę (za duża cząsteczka), Gram+ – na aztreonam i kolistynę.',{s:9.4,a:'start'});
 o+=t(16,284,'Brak ściany: Mycoplasma, Ureaplasma – β-laktamy nie działają, metodą Grama się nie barwią.',{s:9.4,a:'start'});
 return o})());

/* 4. barwienie Grama */
T.k_stain=['Barwienie metodą Grama: cztery etapy','Fiolet krystaliczny barwi wszystkie komórki, jod tworzy z nim duży kompleks, alkohol odbarwia tylko Gram-ujemne (cienka mureina i rozpuszczona błona zewnętrzna), a safranina dobarwia je na różowo.'];
S.k_stain=sv(400,250,(()=>{let o='';
 const st=[['fiolet krystaliczny','#5b4fa8','#5b4fa8'],['płyn Lugola (jod)','#5b4fa8','#5b4fa8'],['alkohol','#5b4fa8','#f2f2f2'],['safranina','#5b4fa8','#d0486a']];
 st.forEach(([lab,cp,cn],i)=>{const x=10+i*97;
  o+=R(x,24,88,160,'#fff','#dfe6e9',10,1.2)+C(x+44,18,12,K.ink)+t(x+44,21.5,String(i+1),{s:10,c:'#fff',w:700});
  o+=t(x+44,44,lab,{s:8.8,w:700});
  [0,1,2].forEach(j=>{const cy=72+j*16;[0,1,2].forEach(k2=>o+=C(x+26+k2*12,cy,5,cp,i===2&&0?null:cp===cn?cp:cp,0))});
  o+=t(x+44,122,'Gram+',{s:8.4,c:K.mute});
  [0,1].forEach(j=>{o+=R(x+18,136+j*16,50,10,cn,cn==='#f2f2f2'?'#b9c4c8':cn,5,1)});
  o+=t(x+44,172,'Gram−',{s:8.4,c:K.mute})});
 o+=t(200,206,'Gram+ zatrzymują kompleks fiolet–jod w grubej mureinie; Gram− tracą barwnik i dobarwiają się safraniną.',{s:9.4});
 o+=t(200,226,'Za długie odbarwianie → fałszywie Gram-ujemny wynik. Grama nie barwią się: Mycoplasma, Chlamydia, Rickettsia, krętki, prątki.',{s:9.4,c:K.mute});
 return o})());

/* 5. kształty bakterii */
T.k_shapes=['Kształty i układy komórek bakteryjnych','Kształt i układ w preparacie to pierwsza wskazówka: grona – gronkowce, łańcuszki – paciorkowce, dwoinki nerkowate – Neisseria, lancetowate – pneumokok, maczugowce w palisadach – Corynebacterium.'];
S.k_shapes=sv(400,300,(()=>{let o='';
 const box=(x,y,w,h,lab,ex)=>R(x,y,w,h,'#fff','#dfe6e9',10,1.2)+t(x+w/2,y+16,lab,{s:9.6,w:700})+t(x+w/2,y+h-8,ex,{s:8.4,c:K.mute});
 o+=box(6,6,126,86,'grona','Staphylococcus');
 [[44,50],[56,44],[56,58],[68,50],[68,64],[44,64],[80,56]].forEach(([x,y])=>o+=bact.coccus(x,y,7,K.P));
 o+=box(138,6,126,86,'łańcuszki','Streptococcus');
 [0,1,2,3,4,5].forEach(i=>o+=bact.coccus(166+i*14,52+Math.sin(i)*8,7,K.B));
 o+=box(270,6,124,86,'dwoinki nerkowate','Neisseria');
 [[316,52],[344,52]].forEach(([x,y],i)=>o+=F(`M${x} ${y-9}a9 9 0 1 0 0 18a7 9 0 1 1 0 -18Z`,K.R[0],K.R[1],1.4)+'');
 o+=t(332,76,'jak ziarna kawy',{s:8,c:K.mute});
 o+=box(6,100,126,86,'pałeczki','Enterobacterales');
 [[50,136,10],[76,156,-14],[58,166,8]].forEach(([x,y,r])=>o+=bact.rod(x,y,38,14,K.BAC,r));
 o+=box(138,100,126,86,'laseczki z przetrwalnikiem','Bacillus, Clostridium');
 o+=bact.spore(190,140,40,15,K.BAC,0)+bact.spore(214,164,40,15,K.BAC,1,-10);
 o+=box(270,100,124,86,'maczugowce','Corynebacterium');
 [[310,140,70],[326,146,-70],[344,138,80],[356,150,-60]].forEach(([x,y,r])=>o+=`<g transform="translate(${x} ${y}) rotate(${r})">${F('M-5 -16q5 -4 10 0l3 30q-8 5 -16 0Z',K.DC[0],K.DC[1],1.3)}</g>`);
 o+=box(6,194,126,96,'przecinkowce','Vibrio');o+=bact.comma(64,238);
 o+=box(138,194,126,96,'spiralne','Campylobacter, Helicobacter');
 o+=P('M170 240q12 -16 26 0q14 16 26 0',K.T[1],4)+P('M190 252q14 -14 28 0',K.T[1],4);
 o+=box(270,194,124,96,'krętki','Treponema, Borrelia, Leptospira');
 o+=bact.spiral(332,242,92,6,K.N);
 return o})());

/* 6. podłoża */
T.k_media=['Najważniejsze podłoża mikrobiologiczne','Podłoże wzbogacone dodaje czynniki wzrostowe, wybiórcze hamuje niepożądane bakterie, a różnicujące pokazuje cechę metaboliczną (np. fermentację laktozy) zmianą barwy.'];
S.k_media=sv(400,320,(()=>{let o='';
 const plate=(x,y,bg,lab,det,cols)=>{let s=C(x,y,40,bg,'#c0675a',1.6);
  (cols||[]).forEach(([dx,dy,r,c,st])=>{s+=C(x+dx,y+dy,r,c,st||null,1)});
  s+=t(x,y+54,lab,{s:9.4,w:700})+tl(x,y+66,det,{s:8.2,c:K.mute});return s};
 o+=plate(64,50,'#f6d9d4','agar krwawy',['β-hemoliza: przejrzysta strefa','α: zielenienie, γ: brak'],[[-14,-8,9,'#fdf6f5'],[-14,-8,4,'#f3e39b'],[10,8,5,'#9fc49a'],[16,-14,4,'#f3e39b']]);
 o+=plate(200,50,'#c8a06a','agar czekoladowy',['czynniki X (hemina) i V (NAD)','Haemophilus, Neisseria'],[[-10,-6,4,'#e8d9b8'],[8,6,4,'#e8d9b8'],[14,-12,4,'#e8d9b8']]);
 o+=plate(336,50,'#f2ddd2','Chapmana (mannitol + 7,5% NaCl)',['S. aureus: żółte pole','inne gronkowce: bez zmiany'],[[-8,-6,14,'#f6e96a'],[-8,-6,5,'#e8c23d'],[14,10,5,'#f3e39b']]);
 o+=plate(64,190,'#d8b9a0','MacConkeya',['lac+ różowe: E. coli, Klebsiella','lac− bezbarwne: Salmonella, Shigella'],[[-12,-8,6,'#e0577a'],[4,6,6,'#e0577a'],[16,-10,6,'#f2ece2'],[-6,16,6,'#f2ece2']]);
 o+=plate(200,190,'#e6dcc2','Sabourauda',['niskie pH + antybiotyk','grzyby'],[[-8,-4,10,'#fff3c4','#b8931c'],[12,10,8,'#e9e2cf','#8a6d2e']]);
 o+=plate(336,190,'#dfe9d6','z cetrymidem',['P. aeruginosa','zielony barwnik, fluorescencja'],[[0,0,24,'#bcd9a8'],[-8,-6,5,'#8fb97a']]);
 o+=t(200,300,'Inne wybiórcze: Thayer–Martin (Neisseria), Löwenstein–Jensen (prątki), BCYE (Legionella), TCBS (Vibrio), SS i XLD (Salmonella, Shigella).',{s:9,c:K.mute});
 return o})());

/* 7. pobieranie materiału */
T.k_spec=['Pobieranie materiału: co, skąd i jak szybko','Wynik jest tak dobry jak próbka: materiał pobiera się przed antybiotykiem, z ogniska zakażenia i dostarcza szybko. Mocz można schłodzić, płynu mózgowo-rdzeniowego nigdy się nie chłodzi.'];
S.k_spec=sv(400,320,(()=>{let o='';
 const row=(y,lab,det,col)=>R(8,y,384,44,col[0],col[1],10,1.2)+t(20,y+19,lab,{s:10,w:700,a:'start'})+t(20,y+34,det,{s:8.6,a:'start',c:K.mute});
 o+=row(8,'Krew na posiew','2–3 zestawy (tlenowa + beztlenowa) z osobnych wkłuć, 8–10 ml na butelkę, skóra 2% chlorheksydyna w alkoholu, nie do lodówki',K.R);
 o+=row(58,'Płyn mózgowo-rdzeniowy','2–3 probówki po 1–2 ml, NATYCHMIAST w ok. 37°C; osad – preparat i posiew, supernatant – antygeny',K.P);
 o+=row(108,'Mocz','środkowy strumień, ≥ 4 h w pęcherzu; do 2 h w temperaturze pokojowej albo 4°C do 24 h; z cewnika z portu, nie z worka',K.L);
 o+=row(158,'Dolne drogi oddechowe','najlepiej BAL lub aspirat; plwocina tylko gdy > 25 granulocytów i < 10 nabłonków w polu widzenia',K.T);
 o+=row(208,'Materiał na beztlenowce','aspirat ropy lub tkanka w podłożu beztlenowym – nie wymaz ze skóry',K.G);
 o+=row(258,'Zawsze','przed pierwszą dawką antybiotyku; opis skierowania: rozpoznanie, leki, podejrzewany drobnoustrój',K.B);
 return o})());

/* 8. transfer genów */
T.k_hgt=['Trzy drogi przekazywania genów między bakteriami','Transformacja to pobranie nagiego DNA, transdukcja – przeniesienie przez bakteriofaga, koniugacja – przekazanie plazmidu przez pilus. Koniugacja najczęściej odpowiada za szerzenie genów oporności w szpitalach.'];
S.k_hgt=sv(400,280,(()=>{let o='';
 const cellb=(x,y,lab,extra)=>E(x,y,42,26,K.BAC[0],K.BAC[1],1.6)+P(`M${x-18} ${y}q10 -8 18 0q8 8 18 0`,K.G[1],1.6)+t(x,y+40,lab,{s:8.8,c:K.mute})+(extra||'');
 o+=t(200,16,'1. Transformacja',{s:10.5,w:700,c:K.T[1]});
 o+=E(90,46,42,26,'none',K.G[1],1.4)+P('M72 46q10 -8 18 0q8 8 18 0',K.red,2.4)+t(90,84,'komórka rozpadnięta',{s:8.8,c:K.mute});
 o+=A(140,46,250,46,K.T[1],0,1.6)+P('M186 36q8 -6 14 0',K.red,2.6)+t(196,28,'wolne DNA',{s:8.4,c:K.red});
 o+=cellb(300,46,'biorca kompetentny',P('M288 46q8 -6 12 0',K.red,2.2));
 o+=t(200,110,'2. Transdukcja',{s:10.5,w:700,c:K.P[1]});
 o+=cellb(90,140,'dawca',P('M78 140q8 -6 12 0',K.red,2.2));
 const phage=(x,y)=>`<g transform="translate(${x} ${y}) scale(.9)">${F('M0 -12L9 -6L9 5L0 11L-9 5L-9 -6Z',K.P[0],K.P[1],1.4)}${P('M0 11v10M-7 27L0 21L7 27',K.P[1],1.6)}${P('M-4 -2h8',K.red,2.2)}</g>`;
 o+=A(140,134,250,134,K.P[1],0,1.6)+phage(196,126)+t(196,106,'fag z fragmentem DNA',{s:8.4,c:K.P[1]});
 o+=cellb(300,140,'biorca');
 o+=t(200,204,'3. Koniugacja',{s:10.5,w:700,c:K.DC[1]});
 o+=cellb(90,236,'dawca F⁺',C(110,236,9,'none',K.DC[1],2.4));
 o+=cellb(300,236,'biorca F⁻');
 o+=R(132,232,136,8,K.DC[0],K.DC[1],4,1.2)+t(200,226,'pilus płciowy',{s:8.4,c:K.DC[1]});
 o+=C(200,236,7,'none',K.DC[1],2.2);
 o+=t(200,272,'Plazmidy R niosą geny ESBL, KPC, NDM – przechodzą także między gatunkami.',{s:9,c:K.mute});
 return o})());

/* 9. toksyny */
T.k_tox=['Egzotoksyny i endotoksyna – porównanie','Egzotoksyny to białka o ściśle określonym celu, silnie toksyczne, przeciw którym można zrobić toksoid. Endotoksyna to lipid A w błonie Gram-ujemnych – działa zawsze tak samo: gorączka, wstrząs, DIC.'];
S.k_tox=sv(400,300,(()=>{let o='';
 const hdr=(x,lab,col)=>R(x,8,188,28,col[0],col[1],8,1.4)+t(x+94,27,lab,{s:11,w:700});
 o+=hdr(6,'Egzotoksyny',K.B)+hdr(206,'Endotoksyna (LPS)',K.R);
 const rows=[['źródło','Gram+ i Gram−','tylko Gram−'],['budowa','białko','lipid A (część LPS)'],['wydzielanie','na zewnątrz komórki','uwalniana przy rozpadzie'],['ciepło','zwykle nietrwałe','termostabilna'],['działanie','swoiste dla toksyny','gorączka, wstrząs, DIC'],['toksyczność','bardzo wysoka','umiarkowana'],['toksoid','tak (tężec, błonica)','nie']];
 rows.forEach(([a,b,c],i)=>{const y=44+i*26;o+=R(6,y,188,22,i%2?K.bg:'#fff',null,6)+R(206,y,188,22,i%2?K.bg:'#fff',null,6);
  o+=t(14,y+15,a,{s:8.4,a:'start',c:K.mute})+t(188,y+15,b,{s:8.8,a:'end',w:600})+t(386,y+15,c,{s:8.8,a:'end',w:600})});
 o+=R(6,232,388,62,K.bg,'#dfe6e9',10,1);
 o+=t(16,250,'Toksyny A-B: B wiąże receptor, A jest enzymem – błonicza i egzotoksyna A (EF-2),',{s:9,a:'start'});
 o+=t(16,266,'cholery i LT (↑cAMP), Shiga (28S rRNA), tężcowa i botulinowa (białka SNARE).',{s:9,a:'start'});
 o+=t(16,282,'Superantygeny (TSST-1, toksyny pirogenne) aktywują do 20% limfocytów T.',{s:9,a:'start'});
 return o})());

/* 10. gronkowce i paciorkowce */
T.k_gpos=['Ziarniaki Gram-dodatnie: klucz identyfikacyjny','Katalaza dzieli gronkowce od paciorkowców, koagulaza – S. aureus od gronkowców koagulazo-ujemnych, a hemoliza z testem dodatkowym (bacytracyna, CAMP, optochina, żółć–eskulina) wskazuje gatunek paciorkowca.'];
S.k_gpos=sv(400,320,(()=>{let o='';
 const node=(x,y,w,lab,col,s=9.2)=>R(x-w/2,y-14,w,28,col[0],col[1],8,1.3)+t(x,y+4,lab,{s,w:700});
 const lab=(x,y,txt2,col)=>t(x,y,txt2,{s:8.4,w:700,c:col||K.mute});
 o+=node(200,20,210,'ziarniaki Gram-dodatnie',K.G,10);
 o+=A(200,34,110,56,K.line,0,1.4)+A(200,34,290,56,K.line,0,1.4);
 o+=lab(138,48,'katalaza +');o+=lab(262,48,'katalaza −');
 o+=node(110,70,150,'Staphylococcus',K.P);o+=node(290,70,150,'Streptococcus / Enterococcus',K.B,8.4);
 o+=A(110,84,58,112,K.line,0,1.3)+A(110,84,166,112,K.line,0,1.3);
 o+=lab(62,102,'koagulaza +');o+=lab(172,102,'koagulaza −');
 o+=node(58,126,104,'S. aureus',K.R);o+=node(170,126,108,'CoNS',K.G);
 o+=t(58,150,'mannitol +, DNaza +',{s:7.8,c:K.mute});o+=t(170,150,'nowobiocyna:',{s:7.8,c:K.mute});
 o+=t(170,160,'wrażliwy – S. epidermidis',{s:7.8,c:K.mute});o+=t(170,170,'oporny – S. saprophyticus',{s:7.8,c:K.mute});
 o+=A(290,84,250,112,K.line,0,1.3)+A(290,84,330,112,K.line,0,1.3)+A(290,84,380,150,K.line,0,1.3);
 o+=lab(238,104,'β');o+=lab(330,104,'α');o+=lab(376,128,'γ');
 o+=node(250,126,92,'β-hemoliza',K.R,8.6);o+=node(340,126,92,'α-hemoliza',K.B,8.6);
 o+=t(250,150,'bacytracyna wrażliwy:',{s:7.8,c:K.mute});o+=t(250,160,'S. pyogenes (gr. A)',{s:8,w:700,c:K.R[1]});
 o+=t(250,174,'CAMP +: S. agalactiae (B)',{s:8,w:700,c:K.R[1]});
 o+=t(340,150,'optochina wrażliwy,',{s:7.8,c:K.mute});o+=t(340,160,'rozpuszczalny w żółci:',{s:7.8,c:K.mute});
 o+=t(340,172,'S. pneumoniae',{s:8,w:700,c:K.B[1]});o+=t(340,186,'oporny: zieleniejące',{s:7.8,c:K.mute});
 o+=node(200,212,196,'żółć–eskulina +, 6,5% NaCl +',K.DC,8.6)+t(200,234,'Enterococcus (grupa D)',{s:9,w:700,c:K.DC[1]});
 o+=R(6,248,388,66,K.bg,'#dfe6e9',10,1);
 o+=t(16,266,'MRSA: gen mecA → PBP2a; wykrycie krążkiem z cefoksytyną.',{s:9,a:'start'});
 o+=t(16,282,'Pneumokok oporny na penicylinę: zmieniony PBP, nie β-laktamaza.',{s:9,a:'start'});
 o+=t(16,298,'VRE: D-Ala-D-Lac; VanA – także teikoplanina, VanB – teikoplanina działa.',{s:9,a:'start'});
 return o})());

/* 11. pałeczki Gram-ujemne */
T.k_gneg=['Pałeczki Gram-ujemne: oksydaza, laktoza, H₂S','Oksydaza dzieli pałeczki jelitowe (ujemna) od niefermentujących (dodatnia). Wśród Enterobacterales pierwsze pytanie brzmi: laktoza na MacConkeyu, a następne – H₂S, ureaza i ruch.'];
S.k_gneg=sv(400,300,(()=>{let o='';
 const node=(x,y,w,lab,col,s=8.8)=>R(x-w/2,y-13,w,26,col[0],col[1],8,1.3)+t(x,y+4,lab,{s,w:700});
 o+=node(200,18,220,'pałeczki Gram-ujemne',K.G,10);
 o+=A(200,31,96,58,K.line,0,1.4)+A(200,31,304,58,K.line,0,1.4);
 o+=t(128,50,'oksydaza −',{s:8.4,w:700,c:K.mute});o+=t(276,50,'oksydaza +',{s:8.4,w:700,c:K.mute});
 o+=node(96,70,168,'Enterobacterales (fermentują)',K.BAC,8);
 o+=node(304,70,168,'niefermentujące / spiralne',K.T,8);
 o+=A(96,83,48,110,K.line,0,1.2)+A(96,83,150,110,K.line,0,1.2);
 o+=t(36,102,'lac +',{s:8.2,w:700,c:K.red});o+=t(160,102,'lac −',{s:8.2,w:700,c:K.mute});
 o+=node(48,122,86,'E. coli',K.R,8.6)+t(48,142,'indol +',{s:7.6,c:K.mute});
 o+=node(48,158,86,'Klebsiella',K.R,8.6)+t(48,178,'nieruchliwa, śluzowa, ureaza +',{s:7.2,c:K.mute});
 o+=node(150,122,104,'H₂S +',K.DC,8.6);
 o+=t(150,142,'Salmonella (ruchliwa)',{s:7.8,c:K.mute});o+=t(150,154,'Proteus (ureaza +, swarming)',{s:7.8,c:K.mute});
 o+=node(150,176,104,'H₂S −',K.DC,8.6);
 o+=t(150,196,'Shigella (nieruchliwa)',{s:7.8,c:K.mute});o+=t(150,208,'Yersinia (ureaza +, 25°C)',{s:7.8,c:K.mute});
 o+=t(304,92,'P. aeruginosa – barwnik, 42°C, cetrymid',{s:7.8,c:K.mute});
 o+=t(304,106,'Vibrio – przecinkowiec, TCBS, pH zasadowe',{s:7.8,c:K.mute});
 o+=t(304,120,'Campylobacter – 42°C, mikroaerofil',{s:7.8,c:K.mute});
 o+=t(304,134,'Helicobacter – ureaza, żołądek',{s:7.8,c:K.mute});
 o+=t(304,148,'Neisseria, Moraxella – dwoinki',{s:7.8,c:K.mute});
 o+=node(304,176,168,'Acinetobacter: oksydaza −,',K.G,8)+t(304,196,'niefermentujący, nieruchliwy',{s:7.8,c:K.mute});
 o+=R(6,218,388,76,K.bg,'#dfe6e9',10,1);
 o+=t(16,236,'Antygeny: O (LPS), H (rzęski), K (otoczka; Vi u S. Typhi).',{s:9,a:'start'});
 o+=t(16,252,'Naturalna oporność: Klebsiella – ampicylina; Proteus – kolistyna, nitrofurantoina;',{s:9,a:'start'});
 o+=t(16,268,'P. aeruginosa – ertapenem, kotrimoksazol; Stenotrophomonas – karbapenemy.',{s:9,a:'start'});
 o+=t(16,286,'Indukowalna AmpC: Enterobacter, Citrobacter freundii, Serratia, Morganella.',{s:9,a:'start'});
 return o})());

/* 12. patotypy E. coli */
T.k_ecoli=['Patotypy biegunkowe Escherichia coli','ETEC to biegunka podróżnych (toksyny LT i ST), EPEC – zmiany „przyleganie i zacieranie” u niemowląt, EHEC – krwawa biegunka i HUS (toksyny Shiga), EIEC – czerwonka, EAEC – biegunka przewlekła.'];
S.k_ecoli=sv(400,300,(()=>{let o='';
 const panel2=(x,y,w,h,ttl,col)=>R(x,y,w,h,'#fff','#dfe6e9',10,1.2)+R(x,y,w,22,col[0],null,10)+t(x+w/2,y+15,ttl,{s:9.4,w:700,c:col[1]});
 const epi=(x,y,w)=>{let s='';for(let i=0;i<w/18;i++)s+=R(x+i*18,y,17,24,'#fde8df','#d9a794',4,1);return s};
 o+=panel2(6,6,188,136,'ETEC – biegunka wodnista',K.T);
 o+=epi(14,96,172);o+=bact.rod(60,84,28,11,K.BAC)+bact.rod(120,84,28,11,K.BAC);
 [[60,96],[120,96]].forEach(([x,y])=>{o+=P(`M${x} ${y}v12`,K.T[1],1.6)});
 [[80,60],[100,52],[140,60]].forEach(([x,y])=>o+=C(x,y,5,K.T[0],K.T[1],1.2));
 o+=t(100,44,'LT (↑cAMP), ST (↑cGMP)',{s:8,c:K.T[1]});o+=t(100,134,'woda i Cl⁻ do światła jelita',{s:8,c:K.mute});
 o+=panel2(206,6,188,136,'EHEC / STEC – krwawa biegunka, HUS',K.R);
 o+=epi(214,96,172);o+=bact.rod(260,84,28,11,K.BAC);
 o+=P('M300 96q14 -10 26 0',K.R[1],2);o+=t(300,84,'przyleganie i zacieranie',{s:7.6,c:K.mute});
 [[250,56],[276,48],[302,56]].forEach(([x,y])=>o+=antigen(x,y,K.red,5));
 o+=t(276,38,'toksyny Shiga (Stx1, Stx2)',{s:8,c:K.red});
 o+=P('M330 112L360 130',K.red,1.6)+C(364,134,14,K.R[0],K.R[1],1.4)+t(364,137,'nerka',{s:7,w:700,c:K.R[1]});
 o+=t(300,134,'HUS: hemoliza, małopłytkowość, ONN',{s:7.6,c:K.red});
 o+=panel2(6,152,188,142,'EPEC i EAEC',K.B);
 o+=epi(14,238,172);o+=t(100,176,'EPEC – niemowlęta: intymina,',{s:8.2});o+=t(100,188,'zmiany „przyleganie i zacieranie”',{s:8.2});
 [[60,226],[96,226],[132,226]].forEach(([x,y])=>o+=bact.rod(x,y,24,10,K.BAC));
 o+=t(100,206,'EAEC – układ „ułożonych cegieł”, biofilm',{s:8.2,c:K.mute});
 o+=t(100,278,'biegunka przewlekła u dzieci i chorych z HIV',{s:7.8,c:K.mute});
 o+=panel2(206,152,188,142,'EIEC – czerwonka',K.DC);
 o+=epi(214,238,172);
 o+=bact.rod(250,250,24,10,K.BAC)+bact.rod(288,250,24,10,K.BAC);
 o+=P('M266 238v-12M304 238v-12',K.DC[1],1.6);
 o+=t(300,182,'inwazja nabłonka jelita grubego',{s:8.2});o+=t(300,196,'jak Shigella: krew i śluz w stolcu,',{s:8.2});o+=t(300,210,'bolesne parcie, gorączka',{s:8.2});
 return o})());

/* 13. odporność na antybiotyki */
T.k_res=['Mechanizmy oporności i ich najczęstsze przykłady','Bakteria rozkłada lek, zmienia jego cel, nie wpuszcza go do środka albo wypompowuje. Geny oporności krążą na plazmidach i transpozonach między gatunkami.'];
S.k_res=sv(400,300,(()=>{let o='';
 const card=(x,y,w,h,ttl,col,lines)=>R(x,y,w,h,'#fff',col[1],10,1.4)+R(x,y,w,24,col[0],null,10)+t(x+w/2,y+17,ttl,{s:9.6,w:700,c:col[1]})+tl(x+10,y+40,lines,{s:8.4,a:'start',c:K.ink});
 o+=card(6,6,188,136,'1. Rozkład enzymatyczny',K.R,['β-laktamazy:','• penicylinazy (S. aureus)','• ESBL (CTX-M) – E. coli,','  K. pneumoniae','• AmpC – Enterobacter','• karbapenemazy: KPC, NDM,','  VIM, OXA-48','Enzymy modyfikujące','aminoglikozydy']);
 o+=card(206,6,188,136,'2. Zmiana celu',K.P,['• PBP2a (mecA) – MRSA','• mozaikowe PBP – pneumokok','• D-Ala-D-Lac – VRE','• metylacja 23S rRNA (erm)','  – fenotyp MLSB','• mutacje gyrA, parC','  – fluorochinolony','• mutacje rpoB – ryfampicyna']);
 o+=card(6,152,188,142,'3. Utrudnione wnikanie',K.T,['• utrata poryny OprD','  – P. aeruginosa, imipenem','• OmpK35/36 – Klebsiella','• woskowa ściana prątków','• brak wnikania wankomycyny','  przez błonę zewnętrzną']);
 o+=card(206,152,188,142,'4. Pompy efflux',K.DC,['• MexAB-OprM','  – P. aeruginosa','• AcrAB-TolC – E. coli','• Tet(A) – tetracykliny','• Mef – makrolidy (fenotyp M)','• NorA – S. aureus']);
 return o})());

/* 14. antybiotyki: cele */
T.k_abx=['Antybiotyki według punktu uchwytu','Każda grupa leków uderza w strukturę, której komórka człowieka nie ma lub ma inną – to zasada toksyczności wybiórczej.'];
S.k_abx=sv(400,320,(()=>{let o='';
 const row=(y,ttl,col,items)=>R(8,y,384,58,col[0],col[1],10,1.3)+t(20,y+20,ttl,{s:9.8,w:700,a:'start',c:col[1]})+tl(20,y+36,items,{s:8.4,a:'start'});
 o+=row(6,'Ściana komórkowa',K.BAC,['β-laktamy (PBP): penicyliny, cefalosporyny, karbapenemy, aztreonam','glikopeptydy (D-Ala-D-Ala): wankomycyna, teikoplanina · fosfomycyna, bacytracyna']);
 o+=row(70,'Błony',K.DC,['polimyksyny (kolistyna) – wiążą LPS, tylko Gram-ujemne','daptomycyna – depolaryzuje błonę Gram-dodatnich (nie w zapaleniu płuc)']);
 o+=row(134,'Synteza białek',K.P,['30S: aminoglikozydy (bójczo), tetracykliny i tygecyklina (statycznie)','50S: makrolidy, klindamycyna, linezolid, chloramfenikol, streptograminy']);
 o+=row(198,'Kwasy nukleinowe',K.T,['fluorochinolony – gyraza i topoizomeraza IV · ryfampicyna – polimeraza RNA','metronidazol – rodniki uszkadzające DNA beztlenowców']);
 o+=row(262,'Szlak folianów',K.B,['sulfonamidy – syntetaza dihydropterynianowa; trimetoprim – reduktaza dihydrofolianowa','razem kotrimoksazol: synergizm, działanie bakteriobójcze']);
 return o})());

/* 15. sterylizacja */
T.k_ster=['Oporność drobnoustrojów a metody dekontaminacji','Im wyżej w piramidzie, tym trudniej zniszczyć drobnoustrój. Alkohol nie niszczy przetrwalników, a prionów nie inaktywuje zwykła sterylizacja.'];
S.k_ster=sv(400,320,(()=>{let o='';
 const L=[['priony','autoklaw 134°C 18 min + NaOH lub podchloryn',K.R],['przetrwalniki bakterii','sterylizacja; chlor, kwas nadoctowy, aldehyd',K.DC],['oocysty pierwotniaków','filtracja wody, chlor w wysokim stężeniu',K.DC],['prątki','dezynfekcja wysokiego poziomu, chlor',K.L],['małe wirusy bezotoczkowe','chlor, aldehydy (alkohol słabo)',K.L],['grzyby','alkohol, chlor, aldehydy',K.B],['formy wegetatywne bakterii','alkohol, chlorheksydyna, chlor',K.B],['wirusy osłonkowe','alkohol, detergenty – najłatwiej',K.T]];
 L.forEach(([n,m,c],i)=>{const w=120+i*32,x=200-w/2,y=8+i*36;
  o+=R(x,y,w,28,c[0],c[1],8,1.3)+t(200,y+19,n,{s:9,w:700});
  o+=t(392,y+19,m,{s:8,a:'end',c:K.mute})});
 o+=t(200,308,'Sterylizacja niszczy wszystko, dezynfekcja – formy wegetatywne; antyseptyka dotyczy żywych tkanek.',{s:9,c:K.mute});
 return o})());

/* 16. wirus */
T.k_virus=['Budowa wirionu i klasyfikacja Baltimore’a','Wirus osłonkowy jest wrażliwy na alkohol i wysychanie, bezotoczkowy – oporny i szerzy się drogą fekalno-oralną. Rodzaj genomu decyduje o tym, jak powstaje mRNA.'];
S.k_virus=sv(400,320,(()=>{let o='';
 o+=t(100,18,'wirus osłonkowy',{s:10,w:700,c:K.P[1]});
 o+=C(100,84,52,'rgba(91,79,168,.18)',K.P[1],2);
 for(let i=0;i<12;i++){const a=i*.523;o+=P(`M${100+Math.cos(a)*52} ${84+Math.sin(a)*52}L${100+Math.cos(a)*62} ${84+Math.sin(a)*62}`,K.P[1],2.4)+C(100+Math.cos(a)*64,84+Math.sin(a)*64,3,K.P[1])}
 o+=`<polygon points="${[0,1,2,3,4,5].map(i=>{const a=i*1.047;return (100+Math.cos(a)*34).toFixed(1)+','+(84+Math.sin(a)*34).toFixed(1)}).join(' ')}" fill="${K.N[0]}" stroke="${K.N[1]}" stroke-width="1.6"/>`;
 o+=P('M82 84q10 -12 18 0q8 12 18 0',K.red,2.6);
 o+=lead(132,52,178,28,['glikoproteiny'],'start',{s:8.4});o+=lead(100,32,40,24,['osłonka lipidowa'],'end',{s:8.4});
 o+=lead(112,100,178,118,['kapsyd'],'start',{s:8.4});o+=lead(100,84,40,134,['genom'],'end',{s:8.4});
 o+=t(300,18,'wirus bezotoczkowy',{s:10,w:700,c:K.B[1]});
 o+=`<polygon points="${[0,1,2,3,4,5].map(i=>{const a=i*1.047;return (300+Math.cos(a)*44).toFixed(1)+','+(84+Math.sin(a)*44).toFixed(1)}).join(' ')}" fill="${K.B[0]}" stroke="${K.B[1]}" stroke-width="2"/>`;
 o+=P('M282 84q10 -12 18 0q8 12 18 0',K.red,2.6);
 o+=t(300,146,'norowirus, rotawirus, enterowirusy, HAV, HPV',{s:8,c:K.mute});
 o+=t(100,146,'HIV, HBV, grypa, SARS-CoV-2, HSV',{s:8,c:K.mute});
 const R2=[['I','dsDNA','Herpes, Adeno, HPV, Pox'],['II','ssDNA','Parwowirus B19'],['III','dsRNA','rotawirusy'],['IV','ssRNA(+)','polio, HAV, HCV, noro, SARS-CoV-2'],['V','ssRNA(−)','grypa, odra, RSV, wścieklizna'],['VI','ssRNA-RT','HIV, HTLV'],['VII','dsDNA-RT','HBV']];
 R2.forEach(([g,k,ex],i)=>{const y=170+i*20;o+=R(6,y,388,18,i%2?K.bg:'#fff',null,6);
  o+=t(20,y+13,g,{s:9,w:700,c:K.T[1]})+t(44,y+13,k,{s:8.6,a:'start'})+t(386,y+13,ex,{s:8.4,a:'end',c:K.mute})});
 o+=t(200,316,'RNA(+) działa jak mRNA; RNA(−) wnosi własną polimerazę; VI i VII mają odwrotną transkryptazę.',{s:8.6,c:K.mute});
 return o})());

/* 17. zakażenia wg układów */
T.k_sites=['Najczęstsze czynniki etiologiczne według miejsca zakażenia','To zestawienie warto znać na pamięć: od niego zaczyna się leczenie empiryczne, zanim przyjdzie wynik posiewu.'];
S.k_sites=sv(400,330,(()=>{let o='';
 const row=(y,ttl,col,lines)=>R(8,y,384,50,col[0],col[1],10,1.2)+t(20,y+18,ttl,{s:9.6,w:700,a:'start',c:col[1]})+tl(20,y+32,lines,{s:8.2,a:'start'});
 o+=row(6,'Zapalenie opon',K.P,['noworodki: GBS, E. coli K1, Listeria · dzieci i młodzi: meningokok, pneumokok','dorośli: pneumokok · > 50 lat i immunosupresja: pneumokok + Listeria']);
 o+=row(62,'Zapalenie płuc',K.T,['pozaszpitalne: S. pneumoniae, Mycoplasma, Chlamydophila, Legionella, wirusy','szpitalne i VAP: P. aeruginosa, Klebsiella, Acinetobacter, S. aureus (MRSA)']);
 o+=row(118,'Zakażenie układu moczowego',K.L,['niepowikłane: E. coli (75–95%), S. saprophyticus','cewnikowe: Klebsiella, Proteus, Enterococcus, P. aeruginosa, Candida']);
 o+=row(174,'Biegunka',K.BAC,['zapalna: Shigella, Salmonella, Campylobacter, C. difficile, EIEC','wodnista: V. cholerae, ETEC, rotawirus, norowirus · toksyny: S. aureus, B. cereus']);
 o+=row(230,'Zakażenie krwi i wsierdzia',K.R,['S. aureus, CoNS (cewniki), Enterobacterales, Enterococcus, Candida','IZW: S. aureus (ostre), paciorkowce zieleniejące (podostre), HACEK']);
 o+=row(286,'Skóra i tkanki miękkie',K.DC,['S. aureus (ropnie), S. pyogenes (róża, martwicze zapalenie powięzi)','rany po ugryzieniu: Pasteurella; woda morska: Vibrio vulnificus']);
 return o})());

/* 18. zakażenia szpitalne */
T.k_hai=['Zakażenia szpitalne: postacie, patogeny i zapobieganie','Zakażenie szpitalne rozpoznaje się, gdy wystąpiło co najmniej 48 h po przyjęciu. Najskuteczniejsze działania to higiena rąk, pakiety procedur i rozsądna antybiotykoterapia.'];
S.k_hai=sv(400,300,(()=>{let o='';
 const card=(x,y,w,h,ttl,col,lines)=>R(x,y,w,h,'#fff',col[1],10,1.3)+R(x,y,w,22,col[0],null,10)+t(x+w/2,y+15,ttl,{s:9.2,w:700,c:col[1]})+tl(x+10,y+38,lines,{s:8.2,a:'start'});
 o+=card(6,6,188,126,'Postacie',K.T,['• zapalenie płuc (VAP)','• zakażenie układu moczowego','  (cewnikowe – CAUTI)','• zakażenie miejsca operowanego','• zakażenie krwi (odcewnikowe)','• zakażenie C. difficile']);
 o+=card(206,6,188,126,'Patogeny',K.R,['ESKAPE:','E. faecium, S. aureus (MRSA),','K. pneumoniae (ESBL, KPC, NDM),','A. baumannii, P. aeruginosa,','Enterobacter','oraz C. difficile, Candida auris']);
 o+=card(6,142,188,152,'Zapobieganie',K.B,['• higiena rąk – 5 momentów','• pakiety procedur (bundles)','• usuwanie cewników tak szybko,','  jak to możliwe','• izolacja: kontaktowa, kropelkowa,','  powietrzna','• badania przesiewowe (MRSA, CPE)','• nadzór nad antybiotykoterapią']);
 o+=card(206,142,188,152,'Izolacja',K.DC,['kontaktowa: MRSA, VRE, CPE,','C. difficile, norowirus, świerzb','kropelkowa: grypa, meningokoki,','krztusiec, RSV','powietrzna (podciśnienie, FFP2/3):','gruźlica, odra, ospa wietrzna']);
 return o})());


/* 19. klostridia i laseczki */
T.k_clos=['Laseczki przetrwalnikujące: spory i toksyny','Przetrwalniki wytwarzają tylko Bacillus (tlenowe) i Clostridium (beztlenowe). Położenie przetrwalnika pomaga w identyfikacji, a chorobę wywołuje zwykle toksyna, nie sama bakteria.'];
S.k_clos=sv(400,290,(()=>{let o='';
 const card=(x,y,w,h,ttl,col,lines,draw)=>R(x,y,w,h,'#fff',col[1],10,1.3)+R(x,y,w,22,col[0],null,10)+t(x+w/2,y+15,ttl,{s:9.2,w:700,c:col[1]})+(draw||'')+tl(x+10,y+74,lines,{s:8.2,a:'start'});
 o+=card(6,6,188,136,'C. tetani – tężec',K.P,['spory końcowe („pałeczka dobosza”)','tetanospazmina tnie synaptobrewinę','→ brak GABA i glicyny','porażenie SPASTYCZNE: szczękościsk,','opistotonus, uśmiech sardoniczny'],bact.spore(100,52,56,18,K.BAC,1,0));
 o+=card(206,6,188,136,'C. botulinum – botulizm',K.T,['spory podkońcowe; konserwy domowe','toksyna tnie białka SNARE','→ brak acetylocholiny','porażenie WIOTKIE zstępujące,','podwójne widzenie, opadanie powiek'],bact.spore(300,52,56,18,K.BAC,0.6,0));
 o+=card(6,152,188,132,'C. perfringens – zgorzel gazowa',K.R,['α-toksyna (lecytynaza) niszczy błony','trzeszczenia (gaz), brązowy wyciek','leczenie: chirurgia + penicylina','z klindamycyną','zatrucia pokarmowe: sosy, 8–24 h'],bact.rod(100,198,56,20,K.BAC));
 o+=card(206,152,188,132,'C. difficile i B. anthracis',K.DC,['C. difficile: toksyny A i B po antybiotyku','(klindamycyna, cefalosporyny, chinolony)','alkohol nie niszczy spor – woda z mydłem','B. anthracis: otoczka białkowa, toksyna','PA + EF + LF; czarny niebolesny strup'],bact.spore(300,198,56,20,K.BAC,0.6,0));
 return o})());

/* 20. Pseudomonas i niefermentujące */
T.k_pseudo=['Pseudomonas aeruginosa: dlaczego jest tak trudny',''];
T.k_pseudo[1]='Mała przepuszczalność błony zewnętrznej, pompy efflux i chromosomalna AmpC dają naturalną oporność na wiele leków; do tego dochodzą karbapenemazy i utrata poryny OprD.';
S.k_pseudo=sv(400,280,(()=>{let o='';
 o+=E(120,90,78,44,'#dcefd3','#4b8f35',2)+P('M198 90q22 -10 40 4',K.B[1],2.6)+t(120,94,'P. aeruginosa',{s:9.6,w:700,c:K.B[1]});
 o+=t(120,146,'oksydaza +, niefermentujący, 42°C,',{s:8.2,c:K.mute})+t(120,158,'piocyjanina, zapach winogron',{s:8.2,c:K.mute});
 const box2=(x,y,w,lab,col,s=8.6)=>R(x,y,w,26,col[0],col[1],8,1.2)+t(x+w/2,y+17,lab,{s,w:700});
 o+=t(300,24,'Oporność naturalna',{s:9.4,w:700,c:K.R[1]});
 o+=tl(214,42,['• ampicylina, amoksycylina/klawulanian','• cefalosporyny I–II i ceftriakson','• ERTAPENEM','• tetracykliny, tygecyklina','• kotrimoksazol'],{s:8.2,a:'start'});
 o+=t(300,136,'Leki aktywne',{s:9.4,w:700,c:K.B[1]});
 o+=tl(214,154,['• piperacylina/tazobaktam','• ceftazydym, cefepim, aztreonam','• meropenem, imipenem','• cyprofloksacyna, lewofloksacyna','• aminoglikozydy, kolistyna'],{s:8.2,a:'start'});
 o+=R(6,218,388,56,K.bg,'#dfe6e9',10,1);
 o+=t(16,238,'Zakażenia: VAP, oparzenia, mukowiscydoza (szczepy śluzowe), ucho zewnętrzne,',{s:8.8,a:'start'});
 o+=t(16,254,'rogówka u noszących soczewki, ecthyma gangrenosum w neutropenii.',{s:8.8,a:'start'});
 o+=t(16,270,'Oporność na karbapenemy: utrata OprD (imipenem) lub MBL (VIM, IMP) – aztreonam stabilny.',{s:8.8,a:'start'});
 return o})());

/* 21. krętki */
T.k_spiro=['Kiła i borelioza: przebieg w czasie','Obie choroby mają okresy: w kile wrzód twardy, osutka i zmiany późne; w boreliozie rumień wędrujący, neuroborelioza i zapalenie stawów. Diagnostyka opiera się na serologii (w rumieniu wędrującym – na obrazie klinicznym).'];
S.k_spiro=sv(400,280,(()=>{let o='';
 const tl2=(y,ttl,col,st)=>{let s=t(8,y-14,ttl,{s:10,w:700,a:'start',c:col[1]})+P(`M16 ${y+16}H384`,col[1],2.4);
  st.forEach(([x,lab,det],i)=>{s+=C(16+x*368,y+16,7,col[0],col[1],2)+t(16+x*368,y+6,lab,{s:8.6,w:700})+tl(16+x*368,y+32,det,{s:7.8,c:K.mute})});return s};
 o+=tl2(30,'Kiła (Treponema pallidum)',K.R,[[0.04,'3 tygodnie',['wrzód twardy','niebolesny']],[0.33,'6–12 tygodni',['osutka, także','dłonie i stopy']],[0.6,'utajona',['tylko serologia']],[0.9,'lata',['kilaki, aorta,','OUN']]]);
 o+=t(8,112,'Testy niekrętkowe (VDRL, RPR) – monitorowanie leczenia; krętkowe (TPHA, FTA-ABS) – dodatnie na całe życie.',{s:8.4,a:'start',c:K.mute});
 o+=t(8,128,'Leczenie: penicylina benzatynowa 2,4 mln j. i.m.',{s:8.4,a:'start',c:K.mute});
 o+=tl2(170,'Borelioza (Borrelia burgdorferi s.l., kleszcz Ixodes)',K.B,[[0.04,'dni–tygodnie',['rumień wędrujący','rozpoznanie kliniczne']],[0.38,'tygodnie–miesiące',['neuroborelioza (n. VII),','bloki serca']],[0.78,'miesiące–lata',['zapalenie stawów,','ACA']]]);
 o+=t(8,252,'Serologia dwuetapowa: ELISA → Western blot. Leczenie: doksycyklina (u dzieci i w ciąży amoksycylina).',{s:8.4,a:'start',c:K.mute});
 o+=t(8,268,'Ryzyko transmisji boreliozy rośnie po 24–48 h żerowania kleszcza – usuń go jak najszybciej.',{s:8.4,a:'start',c:K.mute});
 return o})());

/* 22. gruźlica */
T.k_tb=['Gruźlica: od zakażenia do reaktywacji','Po wdychaniu prątków powstaje ziarniniak z martwicą serowatą. U ok. 90–95% zakażonych choroba nie rozwija się (zakażenie latentne), ale prątki przeżywają i mogą się uaktywnić.'];
S.k_tb=sv(400,300,(()=>{let o='';
 o+=t(200,18,'Zakażenie drogą powietrzną (jądra kropli 1–5 µm)',{s:9.6,w:700});
 const st=(x,y,w,ttl,col,lines)=>R(x,y,w,64,col[0],col[1],10,1.3)+t(x+w/2,y+18,ttl,{s:9.2,w:700})+tl(x+10,y+32,lines,{s:7.8,a:'start'});
 o+=st(60,30,280,'Ognisko pierwotne w płucu',K.T,['ognisko Ghona + węzeł wnęki = zespół pierwotny','makrofagi, odpowiedź Th1, IFN-γ → ziarniniak']);
 o+=A(200,94,200,116,K.line,0,1.6);
 o+=st(20,120,170,'Zakażenie latentne (90–95%)',K.B,['żywe prątki w ziarniniakach','bez objawów, IGRA lub Mantoux +','ok. 1/4 ludzi na świecie']);
 o+=st(210,120,170,'Choroba pierwotna (5–10%)',K.R,['małe dzieci, HIV, niedożywienie','prosówka, gruźlicze zapalenie opon']);
 o+=A(105,186,105,212,K.line,0,1.4)+t(148,202,'reaktywacja 5–10% w ciągu życia',{s:8,c:K.red});
 o+=st(20,214,360,'Gruźlica reaktywacyjna (popierwotna)',K.DC,['kaszel > 2–3 tygodni, krwioplucie, poty nocne, utrata masy ciała; jamy w szczytach płuc','czynniki: HIV, leki anty-TNF, steroidy, cukrzyca, alkoholizm, przeszczepy']);
 o+=t(200,292,'Rozpoznanie: preparat (Ziehl–Neelsen), hodowla (złoty standard), Xpert MTB/RIF. Leczenie: 2 m. HRZE + 4 m. HR.',{s:8.6,c:K.mute});
 return o})());

/* 23. grzyby */
T.k_fungi=['Grzyby: budowa, postacie i punkty uchwytu leków','Ściana z chityny i β-glukanów oraz ergosterol w błonie to cele leków przeciwgrzybiczych: echinokandyn, polienów i azoli.'];
S.k_fungi=sv(400,300,(()=>{let o='';
 o+=C(110,96,76,'#e8dcc0','#a0845a',3)+C(110,96,66,'#fff7e0','#c0a06a',2.4)+C(110,96,58,'#fffdf7','#dfd3b8',1.4);
 o+=C(96,108,26,'#f2c6bd','#b9533f',1.6)+t(96,112,'jądro',{s:8.4,w:700});
 o+=lead(110,20,196,24,['ściana: chityna + β-glukan'],'start',{s:8.6});
 o+=lead(110,30,196,44,['→ echinokandyny'],'start',{s:8.6,c:K.R[1]});
 o+=lead(168,96,196,96,['błona z ergosterolem'],'start',{s:8.6});
 o+=lead(168,106,196,116,['→ polieny (amfoterycyna B), azole'],'start',{s:8.6,c:K.R[1]});
 o+=lead(96,134,196,160,['DNA i RNA → flucytozyna'],'start',{s:8.6,c:K.R[1]});
 const card=(x,y,w,h,ttl,col,lines)=>R(x,y,w,h,'#fff',col[1],10,1.2)+R(x,y,w,20,col[0],null,10)+t(x+w/2,y+14,ttl,{s:8.8,w:700,c:col[1]})+tl(x+8,y+34,lines,{s:7.8,a:'start'});
 o+=card(6,188,126,106,'Drożdże',K.L,['pączkowanie','Candida: pseudostrzępki,','rurki kiełkowe','Cryptococcus: otoczka']);
 o+=card(138,188,124,106,'Pleśnie',K.B,['Aspergillus: strzępki','septowane, kąt 45°','Mucorales: szerokie,','bez przegród, kąt 90°']);
 o+=card(268,188,126,106,'Dimorficzne',K.DC,['25°C – pleśń','37°C – drożdże','Histoplasma, Blastomyces,','Coccidioides (sferule)']);
 return o})());

/* 24. sepsa i posiew krwi */
T.k_sep=['Posiew krwi i sepsa: kolejność działań','Posiewy pobiera się przed antybiotykiem, ale nie wolno przez nie opóźniać leczenia: przy wstrząsie septycznym antybiotyk podaje się w ciągu godziny.'];
S.k_sep=sv(400,300,(()=>{let o='';
 const step=(y,n,ttl,det,col)=>C(30,y,14,col[1])+t(30,y+4,n,{s:10,c:'#fff',w:700})+t(54,y-2,ttl,{s:9.6,w:700,a:'start'})+t(54,y+14,det,{s:8.2,a:'start',c:K.mute});
 o+=step(26,'1','Podejrzenie sepsy','gorączka lub hipotermia, tachykardia, splątanie, hipotonia, wzrost SOFA ≥ 2',K.R);
 o+=step(76,'2','Posiewy krwi i z ogniska','2–3 zestawy z osobnych wkłuć, 8–10 ml na butelkę; mocz, PMR, plwocina, ropa',K.T);
 o+=step(126,'3','Antybiotyk empiryczny','we wstrząsie w ciągu 1 h; wg miejsca zakażenia i lokalnej oporności; dawka nasycająca',K.DC);
 o+=step(176,'4','Płyny i wazopresory','krystaloidy 30 ml/kg w hipoperfuzji, noradrenalina do MAP ≥ 65 mmHg, mleczany',K.B);
 o+=step(226,'5','Kontrola źródła i deeskalacja','drenaż ropnia, usunięcie cewnika; po antybiogramie zawęź spektrum',K.P);
 o+=R(6,262,388,32,K.bg,'#dfe6e9',10,1);
 o+=t(16,282,'S. aureus, S. pneumoniae, pałeczki Gram-ujemne i Candida we krwi to zawsze zakażenie; CoNS w jednej butelce – zwykle zanieczyszczenie.',{s:8.4,a:'start'});
 return o})());

const PATH=MIKRO.PATH;
Object.assign(FIGS.F,Object.fromEntries(Object.keys(S).map(k=>[k,{t:T[k][0],c:T[k][1],h:S[k],src:'Schemat własny na podstawie podręczników mikrobiologii lekarskiej (Murray; Sherris; Jawetz; Heczko)'}])));
Object.assign(MIKRO.FIGS,Object.fromEntries(PATH.map((p,i)=>[p,[['k_biota'],['k_cell','k_gram'],['k_stain','k_shapes'],['k_media'],['k_spec'],['k_hgt'],['k_tox'],['k_gpos'],['k_clos'],['k_gneg','k_ecoli'],['k_pseudo'],[],['k_spiro'],['k_tb'],['k_fungi'],['k_abx'],['k_res'],['k_ster'],['k_virus'],['k_sites'],['k_sep','k_hai']][i]])));
})();
