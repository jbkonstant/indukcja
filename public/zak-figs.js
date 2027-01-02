/* Choroby zakaźne: schematy własne (SVG) w stylu atlasu. */
(()=>{if(!window.ZAK||!window.FIGS)return;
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
/* 1. serologia WZW B */
T.q_hbv=['Serologia WZW B: jak czytać wyniki','HBsAg oznacza trwające zakażenie, anty-HBc IgM – zakażenie świeże, anty-HBc całkowite – kontakt z wirusem kiedykolwiek, anty-HBs – odporność. Sam anty-HBs bez anty-HBc to odporność poszczepienna.'];
S.q_hbv=sv(400,300,(()=>{let o='';
 const col=[['zdrowy, nieszczepiony','−','−','−','−'],['po szczepieniu','−','−','−','+'],['ostre WZW B','+','+','+','−'],['przewlekłe WZW B','+','−','+','−'],['przebyte, wyleczone','−','−','+','+'],['„okienko serologiczne”','−','+','+','−']];
 const hdr=['sytuacja','HBsAg','anty-HBc IgM','anty-HBc całk.','anty-HBs'];
 o+=R(6,6,388,26,K.T[0],K.T[1],8,1.2);
 const xs=[96,212,280,348];
 o+=t(12,24,hdr[0],{s:9.4,a:'start',w:700});hdr.slice(1).forEach((h,i)=>o+=t(xs[i],24,h,{s:8.4,w:700}));
 col.forEach((r,i)=>{const y=34+i*38;o+=R(6,y,388,34,i%2?K.bg:'#fff',null,6);
  o+=t(12,y+21,r[0],{s:9,a:'start',w:600});
  r.slice(1).forEach((v,j)=>{const c=v==='+'?K.R:K.G;o+=C(xs[j],y+17,10,c[0],c[1],1.4)+t(xs[j],y+21,v,{s:11,w:700,c:c[1]})})});
 o+=R(6,268,388,26,K.bg,'#dfe6e9',8,1)+t(200,285,'HBeAg i HBV DNA określają zakaźność i fazę zakażenia przewlekłego.',{s:9});
 return o})());

/* 2. historia naturalna HIV */
T.q_hiv=['Historia naturalna zakażenia HIV','Po ostrej chorobie retrowirusowej liczba CD4 powoli spada, a wiremia rośnie. Poniżej 200 komórek/µl pojawiają się choroby wskaźnikowe AIDS. Leczenie antyretrowirusowe zaczyna się dziś u każdego, niezależnie od liczby CD4.'];
S.q_hiv=sv(400,280,(()=>{let o='';
 const px=w=>30+w*0.0215,py=v=>210-v*0.16;/* tygodnie 0-16000 skalowane */
 o+=P('M30 20V210H384',K.mute,1.2);
 o+=t(20,120,'CD4',{s:9.5,a:'end',c:K.T[1]})+t(392,60,'wiremia',{s:9.5,a:'end',c:K.R[1]});
 let d='M30 210';/* CD4 */
 const cd=[[0,1000],[150,300],[400,700],[1500,600],[4000,480],[8000,330],[11000,200],[14000,80]];
 d='M'+cd.map(([w,v])=>px(w)+' '+py(v)).join('L');
 o+=P(d,K.T[1],2.6);
 const vl=[[0,20],[120,900],[300,200],[900,120],[4000,160],[8000,320],[11000,600],[14000,900]];
 o+=P('M'+vl.map(([w,v])=>px(w)+' '+py(v)).join('L'),K.R[1],2.6,'stroke-dasharray="6 4"');
 o+=P(`M30 ${py(200)}H384`,K.red,1.2,'stroke-dasharray="4 4"')+t(384,py(200)-5,'CD4 200/µl – próg AIDS',{s:8.6,a:'end',c:K.red});
 [[60,'ostra choroba','retrowirusowa'],[160,'faza utajenia','(lata)'],[330,'AIDS','']].forEach(([x,a,b])=>{o+=t(x,232,a,{s:9,w:700,c:K.mute})+t(x,244,b,{s:8.4,c:K.mute})});
 o+=t(200,262,'Choroby wskaźnikowe: < 200 – PCP; < 100 – toksoplazmoza, kryptokokoza; < 50 – CMV, MAC.',{s:8.4,c:K.mute});
 o+=t(200,276,'Cel leczenia: wiremia poniżej progu wykrywalności = brak zakaźności (U=U).',{s:8.4,c:K.mute});
 return o})());

/* 3. drogi przenoszenia */
T.q_trans=['Drogi przenoszenia zakażeń i środki ostrożności','Rodzaj izolacji wynika z drogi przenoszenia: kontaktowa, kropelkowa albo powietrzna. Tylko trzy choroby wymagają w szpitalu pokoju z podciśnieniem i maski FFP2/FFP3: gruźlica, odra i ospa wietrzna (oraz półpasiec rozsiany).'];
S.q_trans=sv(400,300,(()=>{let o='';
 const card=(x,y,w,h,ttl,col,lines)=>R(x,y,w,h,'#fff',col[1],10,1.3)+R(x,y,w,24,col[0],null,10)+t(x+w/2,y+17,ttl,{s:9.6,w:700,c:col[1]})+tl(x+10,y+42,lines,{s:8.4,a:'start'});
 o+=card(6,6,188,136,'Kontaktowa',K.B,['rękawiczki i fartuch','MRSA, VRE, CPE','C. difficile (mycie rąk wodą','z mydłem – alkohol nie','niszczy przetrwalników)','norowirus, świerzb, RSV']);
 o+=card(206,6,188,136,'Kropelkowa',K.T,['maska chirurgiczna,','dystans ok. 1–2 m','grypa, COVID-19','meningokoki, krztusiec','Mycoplasma, różyczka,','świnka, paciorkowce gr. A']);
 o+=card(6,152,188,142,'Powietrzna',K.R,['pokój z podciśnieniem,','maska FFP2 / FFP3','GRUŹLICA','ODRA','OSPA WIETRZNA','i rozsiany półpasiec']);
 o+=card(206,152,188,142,'Inne drogi',K.DC,['krew: HBV, HCV, HIV','płciowa: HIV, kiła, HBV','pokarmowa: HAV, HEV,','Salmonella, norowirus','wektory: kleszcze (borelioza,','KZM), komary (malaria)','wertykalna: TORCH']);
 return o})());

/* 4. kleszcze */
T.q_tick=['Choroby odkleszczowe w Polsce','Kleszcz Ixodes ricinus przenosi boreliozę (bakteria, kilkadziesiąt tysięcy zachorowań rocznie), kleszczowe zapalenie mózgu (wirus, jest szczepionka) i rzadziej anaplazmozę oraz babeszjozę. Ryzyko przeniesienia boreliozy rośnie po 24–48 h żerowania.'];
S.q_tick=sv(400,300,(()=>{let o='';
 o+=E(200,52,34,26,'#8a6d2e','#5a4718',1.6)+E(200,32,14,12,'#5a4718',null,0);
 [[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]].forEach(([sx,i])=>{o+=P(`M${200+sx*30} ${46+i*12}l${sx*24} ${i*8-6}`,'#5a4718',2.4)});
 o+=t(200,96,'Ixodes ricinus',{s:9.5,w:700,it:1});
 const row=(y,n,col,lines)=>R(6,y,388,52,col[0],col[1],10,1.2)+t(18,y+20,n,{s:10,w:700,a:'start'})+tl(18,y+34,lines,{s:8.4,a:'start'});
 o+=row(110,'Borelioza (Borrelia burgdorferi s.l.)',K.B,['rumień wędrujący → neuroborelioza, zapalenie stawów; rumień rozpoznaje się','klinicznie, dalej serologia dwuetapowa; leczenie doksycykliną']);
 o+=row(168,'Kleszczowe zapalenie mózgu (wirus KZM)',K.T,['przebieg dwufazowy: objawy grypopodobne, potem zapalenie opon i mózgu;','brak leczenia przyczynowego – jest skuteczna szczepionka']);
 o+=row(226,'Anaplazmoza i babeszjoza',K.DC,['anaplazmoza: gorączka, leukopenia, małopłytkowość, wzrost aminotransferaz;','babeszjoza: hemoliza, groźna po splenektomii']);
 o+=t(200,292,'Kleszcza usuwa się pęsetą przy skórze; nie smaruje się go tłuszczem.',{s:8.6,c:K.mute});
 return o})());

/* 5. TORCH */
T.q_torch=['Zakażenia wrodzone (TORCH)','Te zakażenia przechodzą przez łożysko i uszkadzają płód. Im wcześniejszy okres ciąży, tym cięższe wady. Część z nich można wykryć badaniami przesiewowymi i części zapobiec (szczepienie przeciw różyczce, leczenie kiły, profilaktyka HIV).'];
S.q_torch=sv(400,300,(()=>{let o='';
 const L=[['T','Toksoplazmoza',K.B,'wodogłowie, zwapnienia rozsiane, zapalenie siatkówki i naczyniówki'],
  ['O','Inne: kiła, HIV, HBV, parwowirus B19, VZV, Listeria',K.DC,'kiła wrodzona: sapka, zmiany kostne; parwowirus: obrzęk płodu'],
  ['R','Różyczka',K.T,'triada Gregga: wada serca, głuchota, zaćma'],
  ['C','Cytomegalia',K.P,'najczęstsze zakażenie wrodzone; głuchota, zwapnienia okołokomorowe'],
  ['H','HSV (opryszczka)',K.R,'zakażenie okołoporodowe: zmiany skórne, zapalenie mózgu']];
 L.forEach(([ltr,n,col,d],i)=>{const y=10+i*56;
  o+=R(6,y,388,50,'#fff',col[1],10,1.3)+C(34,y+25,18,col[0],col[1],1.6)+t(34,y+30,ltr,{s:15,w:700,c:col[1]});
  o+=t(62,y+20,n,{s:9.6,w:700,a:'start'})+t(62,y+38,d,{s:8.4,a:'start',c:K.mute})});
 o+=t(200,296,'Zwapnienia: rozsiane – toksoplazmoza, okołokomorowe – cytomegalia.',{s:9,c:K.mute});
 return o})());

/* 6. wysypki */
T.q_rash=['Choroby wysypkowe wieku dziecięcego','Kolejność pojawiania się wysypki, jej wygląd i objawy towarzyszące pozwalają je odróżnić. Odra, różyczka, ospa wietrzna i świnka mają szczepionki.'];
S.q_rash=sv(400,300,(()=>{let o='';
 const row=(y,n,col,a,b)=>R(6,y,388,44,col[0],col[1],10,1.2)+t(18,y+19,n,{s:9.8,w:700,a:'start'})+t(18,y+34,a,{s:8.4,a:'start'})+t(386,y+34,b,{s:8.4,a:'end',c:K.mute});
 o+=row(8,'Odra',K.R,'plamki Koplika, wysypka od głowy w dół','powikłania: zapalenie płuc i mózgu');
 o+=row(58,'Różyczka',K.T,'drobna wysypka, węzły karkowe i zauszne','groźna w ciąży');
 o+=row(108,'Ospa wietrzna',K.B,'pęcherzyki w różnych stadiach','reaktywacja: półpasiec');
 o+=row(158,'Rumień zakaźny (parwowirus B19)',K.DC,'„spoliczkowane” policzki, koronkowa wysypka','przełom aplastyczny');
 o+=row(208,'Rumień nagły (HHV-6)',K.P,'3 dni gorączki, wysypka po jej ustąpieniu','drgawki gorączkowe');
 o+=row(258,'Płonica (S. pyogenes)',K.Y?[K.L[0],K.L[1]]:K.DC,'szorstka wysypka, język malinowy','leczenie penicyliną');
 return o})());

/* 7. malaria */
T.q_mal=['Malaria: cykl i zasady postępowania','Każda gorączka u osoby wracającej z tropiku to malaria, dopóki się jej nie wykluczy. Rozstrzyga rozmaz grubej kropli i cienki rozmaz krwi lub szybki test; P. falciparum może dać ciężką malarię mózgową.'];
S.q_mal=sv(400,290,(()=>{let o='';
 o+=E(70,54,26,14,'#5a4718','#3a2d0f',1.4)+P('M44 54l-16-10M96 54l16-10',  '#3a2d0f',2)+t(70,84,'komar Anopheles',{s:9,c:K.mute});
 o+=A(106,54,170,54,K.line,0,1.6)+t(138,44,'sporozoity',{s:8.4,c:K.mute});
 const box=(x,y,w,h,lab,col,det)=>R(x,y,w,h,col[0],col[1],10,1.3)+t(x+w/2,y+20,lab,{s:9.6,w:700})+tl(x+10,y+36,det,{s:8.2,a:'start'});
 o+=box(176,26,218,60,'Wątroba (faza przedkrwinkowa)',K.DC,['P. vivax i P. ovale tworzą hipnozoity –','nawroty po miesiącach; konieczna prymachina']);
 o+=A(285,86,285,112,K.line,0,1.6);
 o+=box(106,112,288,66,'Krwinki czerwone (faza krwinkowa)',K.R,['rozpad krwinek co 48 h (P. vivax, ovale, falciparum) lub 72 h','(P. malariae) – napady gorączki z dreszczami','P. falciparum zakaża krwinki w każdym wieku: wysoka parazytemia']);
 o+=A(250,178,250,204,K.line,0,1.6);
 o+=box(36,204,358,50,'Ciężka malaria (P. falciparum)',K.P,['malaria mózgowa, niewydolność nerek, ARDS, hipoglikemia, kwasica;','leczenie: artesunat dożylnie']);
 o+=t(200,274,'Profilaktyka: repelenty, moskitiery, chemioprofilaktyka (atowakwon z proguanilem).',{s:8.4,c:K.mute});
 return o})());

/* 8. antybiotyki w zakażeniach */
T.q_sep=['Sepsa: rozpoznanie i pierwsza godzina','Sepsa to zagrażająca życiu dysfunkcja narządów wywołana zakażeniem. Liczy się czas: posiewy, antybiotyk o szerokim spektrum, płyny i opanowanie źródła zakażenia.'];
S.q_sep=sv(400,280,(()=>{let o='';
 const step=(y,n,ttl,det)=>C(30,y,14,K.R[1])+t(30,y+4,n,{s:10,c:'#fff',w:700})+t(54,y-2,ttl,{s:9.8,w:700,a:'start'})+t(54,y+14,det,{s:8.4,a:'start',c:K.mute});
 o+=step(24,'1','Rozpoznaj','gorączka, tachykardia, przyspieszony oddech, splątanie, spadek ciśnienia');
 o+=step(74,'2','Pobierz posiewy','2–3 zestawy krwi z osobnych wkłuć i materiał z ogniska – przed antybiotykiem');
 o+=step(124,'3','Podaj antybiotyk','we wstrząsie septycznym w ciągu 1 godziny, empirycznie wg miejsca zakażenia');
 o+=step(174,'4','Płyny i wazopresory','krystaloidy 30 ml/kg, noradrenalina do MAP ≥ 65 mmHg, pomiar mleczanów');
 o+=step(224,'5','Opanuj źródło','drenaż ropnia, usunięcie cewnika; po antybiogramie zawęź spektrum');
 return o})());

const PATH=ZAK.PATH;
Object.assign(FIGS.F,Object.fromEntries(Object.keys(S).map(k=>[k,{t:T[k][0],c:T[k][1],h:S[k],src:'Schemat własny na podstawie wytycznych PTN AIDS, EASL, ESCMID, WHO i CDC oraz podręczników chorób zakaźnych'}])));
Object.assign(ZAK.FIGS,Object.fromEntries(PATH.map((p,i)=>[p,[['q_sep'],[],['q_hbv'],[],['q_hiv'],[],[],['q_tick'],[],[],['q_rash'],['q_torch'],['q_mal'],[],['q_trans']][i]||[]])));
})();
