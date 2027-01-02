/* Immunologia – interaktywne schematy i animacje. Napisane od zera dla Indukcji. */
(()=>{if(!window.WIDGETS)return;
const W={};
const css=n=>{const e=document.createElement('span');e.style.color=`var(${n})`;document.body.appendChild(e);const c=getComputedStyle(e).color;e.remove();return c||'#53625f'};
const cv=(el,w,h)=>{const c=document.createElement('canvas'),d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;c.style.width='100%';c.style.maxWidth=w+'px';c.style.aspectRatio=w+'/'+h;c.style.display='block';c.style.margin='6px auto';const x=c.getContext('2d');x.scale(d,d);el.appendChild(c);x.W=w;x.H=h;x.cnv=c;return x};
/* pętla animacji, która sama się kończy, gdy widżet zniknie ze strony */
const loop=(el,f)=>{let last=performance.now();const go=t=>{if(!el.isConnected)return;f(Math.min(50,t-last)/1000,t/1000);last=t;requestAnimationFrame(go)};requestAnimationFrame(go)};
const C={T:'#2f6fb0',Tl:'#d8e8f8',B:'#4b8f35',Bl:'#dcefd3',O:'#cf7a26',Ol:'#fde3c6',R:'#c0392b',Rl:'#f5c9c3',P:'#5b4fa8',Pl:'#e5e1f7',Y:'#e8a33d',Yl:'#fff3c4',G:'#7b8890',Gl:'#e9ecee',K:'#2c8c84',Kl:'#d6f0ee'};
const slider=(id,lab,min,max,val,step=1,unit='')=>`<label class="fzs">${lab}: <b id="${id}v">${val}${unit}</b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const btns=(name,opts,on=0)=>`<div class="row fzb" role="group">${opts.map((o,i)=>`<button class="sec${i===on?' on':''}" data-${name}="${i}">${o}</button>`).join('')}</div>`;
const pick=(el,name,cb)=>el.querySelectorAll(`[data-${name}]`).forEach(b=>b.onclick=()=>{el.querySelectorAll(`[data-${name}]`).forEach(x=>x.classList.toggle('on',x===b));cb(+b.dataset[name])});
const val=(el,id,unit='',fmt=v=>v)=>{const i=el.querySelector('#'+id);const v=+i.value;el.querySelector('#'+id+'v').textContent=fmt(v)+unit;return v};
const axes=(x,x0,y0,x1,y1,lx,ly,ink)=>{x.strokeStyle=ink;x.lineWidth=1;x.beginPath();x.moveTo(x0,y1);x.lineTo(x0,y0);x.lineTo(x1,y0);x.stroke();x.fillStyle=ink;x.font='11px system-ui';x.textAlign='right';x.fillText(lx,x1,y0-6);x.save();x.translate(x0-26,(y0+y1)/2);x.rotate(-Math.PI/2);x.textAlign='center';x.fillText(ly,0,0);x.restore();x.textAlign='left'};
const txt=(x,s,a,b,col,size=11,al='left',wt='')=>{x.fillStyle=col;x.font=`${wt} ${size}px system-ui`;x.textAlign=al;x.fillText(s,a,b);x.textAlign='left'};
const line=(x,pts,col,w=2,dash)=>{x.strokeStyle=col;x.lineWidth=w;x.setLineDash(dash||[]);x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.setLineDash([])};
const dot=(x,a,b,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,6.283);x.fill()};


/* 1. bariery i zapalenie */
W.i_infl={t:'Zapalenie krok po kroku: od skaleczenia do gojenia',f(el){
 const S=[['uszkodzenie i rozpoznanie','Uszkodzona tkanka i bakterie uwalniają wzorce PAMP i DAMP. Makrofagi tkankowe i komórki tuczne rozpoznają je receptorami (TLR) i wydzielają histaminę, TNF-α, IL-1 i IL-6.'],
  ['rozszerzenie naczyń i przesięk','Naczynie rozszerza się (zaczerwienienie, ocieplenie), a jego śródbłonek staje się przepuszczalny – białka i płyn wychodzą do tkanki (obrzęk). To pierwsze trzy z pięciu objawów: rubor, calor, tumor.'],
  ['marginacja i diapedeza','Na śródbłonku pojawiają się selektyny – neutrofile „toczą się” po ścianie, potem integryny przytwierdzają je mocno i komórki przeciskają się między komórkami śródbłonka.'],
  ['chemotaksja i fagocytoza','Neutrofile wędrują po gradiencie chemokin (IL-8, C5a, fMLP) do bakterii, opsonizują je (IgG, C3b) i pochłaniają; w fagolizosomie działa wybuch tlenowy i enzymy.'],
  ['ropa i gojenie','Martwe neutrofile i bakterie tworzą ropę. Makrofagi sprzątają resztki i wydzielają czynniki wzrostu – zaczyna się gojenie. Ból (dolor) i upośledzenie czynności (functio laesa) ustępują.']];
 el.innerHTML=btns('inS',S.map((s,i)=>String(i+1)),0)+`<p class="big" id="inR"></p><p class="note" id="inN"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let s=0,t=0;pick(el,'inS',i=>{s=i;t=0});
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,250);
  X.fillStyle='#fdf3ef';X.fillRect(0,0,540,250);
  const w=s>=1?54:34;X.fillStyle='#f3c7bf';X.fillRect(0,110-w/2,540,w);X.fillStyle='#fbe4df';X.fillRect(0,110-w/2+6,540,w-12);
  txt(X,'naczynie',8,110-w/2-6,mu,10);
  X.fillStyle='#fde8df';X.fillRect(0,110+w/2,540,140);txt(X,'tkanka',8,244,mu,10);
  if(s===0){X.strokeStyle=C.R;X.lineWidth=3;line(X,[[300,250],[330,150]],C.R,3);
   [[310,210],[330,190],[318,230]].forEach(([x,y])=>{X.fillStyle=C.BAC||'#e3edbf';X.strokeStyle='#6f8a1e';X.beginPath();X.ellipse(x,y,9,5,.3,0,6.283);X.fill();X.stroke()});
   for(let i=0;i<5;i++)dot(X,300+Math.cos(t*2+i)*40,200+Math.sin(t*2+i)*26,3,C.O);
   X.fillStyle='#f7d9d2';X.strokeStyle='#b9533f';X.beginPath();X.arc(200,200,18,0,6.283);X.fill();X.stroke();txt(X,'makrofag',200,232,mu,9.5,'center')}
  if(s>=1&&s<=3){for(let i=0;i<9;i++){const ph=(t*(s===2?.25:.5)+i/9)%1;let x,y;
    if(s===1){x=ph*540;y=110+Math.sin(i*2)*8;dot(X,x,y,6,'#e0c5c0')}
    else if(s===2){x=ph*540;y=110+w/2-8+(ph>.6?(ph-.6)*90:0);dot(X,x,y,7,'#dfe7ef');X.strokeStyle='#8aa0b4';X.beginPath();X.arc(x,y,7,0,6.283);X.stroke()}
    else{x=40+ph*380;y=140+ph*70;dot(X,x,y,7,'#dfe7ef')}}
   if(s===1)txt(X,'rozszerzenie i przeciek – obrzęk',270,60,C.R,11,'center','700');
   if(s===2)txt(X,'toczenie się (selektyny) → przyleganie (integryny) → diapedeza',270,60,C.T,11,'center','700');
   if(s===3){txt(X,'chemotaksja: IL-8, C5a',120,70,C.T,11,'left','700');[[420,210],[440,190]].forEach(([x,y])=>{X.fillStyle='#e3edbf';X.strokeStyle='#6f8a1e';X.beginPath();X.ellipse(x,y,9,5,.3,0,6.283);X.fill();X.stroke()})}}
  if(s===4){X.fillStyle='rgba(240,220,120,.5)';X.beginPath();X.arc(300,200,40,0,6.283);X.fill();txt(X,'ropa',300,204,'#7a6a1e',11,'center','700');
   X.fillStyle='#f7d9d2';X.strokeStyle='#b9533f';X.beginPath();X.arc(200,200,18,0,6.283);X.fill();X.stroke();txt(X,'makrofag sprząta',200,232,mu,9.5,'center')}
  el.querySelector('#inR').textContent=`${s+1}. ${S[s][0]}`;el.querySelector('#inN').textContent=S[s][1]})}};

/* 2. dopełniacz */
W.i_comp={t:'Trzy drogi aktywacji dopełniacza',f(el){
 const P=[['klasyczna','kompleks antygen–przeciwciało (IgM lub dwie IgG) wiąże C1q','C1q → C1r, C1s → C4 i C2 → konwertaza C4b2a'],
  ['lektynowa','lektyna wiążąca mannozę (MBL) rozpoznaje cukry na powierzchni drobnoustroju','MBL + MASP → C4 i C2 → konwertaza C4b2a'],
  ['alternatywna','spontaniczna hydroliza C3 („tick-over”) na powierzchni bez białek ochronnych','C3b + czynnik B i D → konwertaza C3bBb']];
 el.innerHTML=btns('cmP',P.map(p=>p[0]))+btns('cmD',['bez niedoborów','niedobór C3','niedobór C5–C9','niedobór C1-inhibitora'])+`<p class="big" id="cmR"></p><p class="note" id="cmN"></p>`;
 const X=cv(el,540,270),ink=css('--ink'),mu=css('--mute');let k=0,d=0,t=0;pick(el,'cmP',i=>{k=i;t=0});pick(el,'cmD',i=>{d=i;t=0});
 loop(el,dt=>{t=Math.min(12,t+dt*1.4);X.clearRect(0,0,540,270);
  const box=(x,y,w,h,lab,col,on,s=10)=>{X.fillStyle=on?col[0]:'#f4f6f7';X.strokeStyle=on?col[1]:'#c9d3d8';X.lineWidth=on?2:1.2;X.beginPath();X.roundRect(x,y,w,h,8);X.fill();X.stroke();txt(X,lab,x+w/2,y+h/2+4,on?ink:mu,s,'center','700')};
  const arr=(x1,y1,x2,y2,on)=>{X.strokeStyle=on?C.R:'#d6dde0';X.lineWidth=on?2.2:1.2;X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.stroke();if(on){const a=Math.atan2(y2-y1,x2-x1);X.beginPath();X.moveTo(x2,y2);X.lineTo(x2-8*Math.cos(a-.4),y2-8*Math.sin(a-.4));X.lineTo(x2-8*Math.cos(a+.4),y2-8*Math.sin(a+.4));X.fillStyle=C.R;X.fill()}};
  const blockC3=d===1,blockMAC=d===2;
  box(20,14,180,34,P[k][0]==='alternatywna'?'C3 (hydroliza)':P[k][0]==='lektynowa'?'MBL + MASP':'C1q → C1r, C1s',[C.Tl,C.T],t>1,9.6);
  arr(110,48,110,76,t>2);
  box(20,76,180,34,k===2?'czynniki B i D':'C4 i C2',[C.Tl,C.T],t>3,9.6);
  arr(110,110,110,138,t>4);
  box(20,138,180,34,k===2?'konwertaza C3bBb':'konwertaza C4b2a',[C.Ol,C.O],t>5,9.4);
  arr(200,155,250,155,t>6&&!blockC3);
  box(250,138,120,34,'C3 → C3a + C3b',[C.Rl,C.R],t>7&&!blockC3,9.6);
  if(blockC3&&t>6){X.strokeStyle=C.R;X.lineWidth=4;line(X,[[214,142],[236,168]],C.R,4);line(X,[[236,142],[214,168]],C.R,4)}
  arr(310,138,310,110,t>8&&!blockC3);box(250,76,120,34,'C5 → C5b',[C.Rl,C.R],t>9&&!blockC3&&!blockMAC,9.6);
  arr(370,93,410,93,t>10&&!blockC3&&!blockMAC);box(410,76,118,34,'MAC C5b-9',[C.Pl,C.P],t>11&&!blockC3&&!blockMAC,9.6);
  arr(370,155,410,155,t>8&&!blockC3);box(410,138,118,34,'opsonizacja C3b',[C.Bl,C.B],t>9&&!blockC3,9.4);
  arr(250,172,250,200,t>8&&!blockC3);box(190,200,160,30,'C3a, C5a – anafilatoksyny',[C.Yl,C.Y],t>9&&!blockC3,8.8);
  if(blockMAC&&t>9){X.strokeStyle=C.R;X.lineWidth=4;line(X,[[382,82],[402,104]],C.R,4);line(X,[[402,82],[382,104]],C.R,4)}
  let r,n;
  if(d===1){r='Niedobór C3 – najcięższy';n='Blokada na poziomie C3 wyłącza jednocześnie opsonizację, anafilatoksyny i MAC: ciężkie, nawracające zakażenia bakteriami ropotwórczymi (pneumokoki, Haemophilus) już w dzieciństwie.'}
  else if(d===2){r='Niedobór składowych C5–C9 – brak MAC';n='Opsonizacja działa, ale nie powstaje kompleks atakujący błonę – charakterystyczne są nawracające zakażenia Neisseria (meningokokowe). Takie samo ryzyko niesie leczenie ekulizumabem, dlatego wymaga szczepienia przeciw meningokokom.'}
  else if(d===3){r='Niedobór C1-inhibitora – obrzęk naczynioruchowy';n='Brak hamulca prowadzi do nadmiernego wytwarzania bradykininy: napadowy obrzęk bez pokrzywki i bez świądu, niereagujący na leki przeciwhistaminowe i adrenalinę. Leczenie: koncentrat C1-INH, ikatybant.'}
  else{r=P[k][0][0].toUpperCase()+P[k][0].slice(1)+' droga aktywacji';n=P[k][1]+'. Przebieg: '+P[k][2]+'. Wszystkie drogi zbiegają się na C3; dalej powstają C3b (opsonizacja), C3a i C5a (anafilatoksyny, chemotaksja) oraz MAC C5b-9 (liza).'}
  el.querySelector('#cmR').textContent=r;el.querySelector('#cmN').textContent=n})}};

/* 3. przeciwciała */
W.i_ab={t:'Przeciwciało: budowa i klasy',f(el){
 const IG=[['IgG','75% przeciwciał surowicy; jedyna przechodząca przez łożysko; opsonizuje, aktywuje dopełniacz, neutralizuje; odpowiedź wtórna','monomer'],
  ['IgM','pierwsza w odpowiedzi pierwotnej; pentamer – bardzo silnie aktywuje dopełniacz; nie przechodzi przez łożysko','pentamer'],
  ['IgA','wydzielnicza (dimer z fragmentem wydzielniczym) – śluzówki, ślina, łzy, mleko; chroni przed przyleganiem drobnoustrojów','dimer'],
  ['IgE','związana z komórkami tucznymi i bazofilami; alergia i obrona przed pasożytami; najniższe stężenie w surowicy','monomer'],
  ['IgD','na powierzchni dojrzałych limfocytów B jako receptor; rola w surowicy słabo poznana','monomer']];
 el.innerHTML=btns('abK',IG.map(i=>i[0]))+btns('abP',['cała cząsteczka','po trawieniu papainą','po trawieniu pepsyną'])+`<p class="big" id="abR"></p><p class="note" id="abN"></p>`;
 const X=cv(el,540,260),ink=css('--ink'),mu=css('--mute');let k=0,p=0;pick(el,'abK',i=>{k=i;draw()});pick(el,'abP',i=>{p=i;draw()});
 const Y=(cx,cy,sc,split)=>{const H='#cf7a26',L='#b8931c';
  X.lineCap='round';X.lineWidth=7*sc;
  X.strokeStyle=H;X.beginPath();X.moveTo(cx-4*sc,cy+(split===1?54:46)*sc);X.lineTo(cx-4*sc,cy);X.lineTo(cx-34*sc,cy-34*sc);X.moveTo(cx+4*sc,cy+(split===1?54:46)*sc);X.lineTo(cx+4*sc,cy);X.lineTo(cx+34*sc,cy-34*sc);X.stroke();
  X.strokeStyle=L;X.lineWidth=6*sc;X.beginPath();X.moveTo(cx-46*sc,cy-24*sc);X.lineTo(cx-24*sc,cy-2*sc);X.moveTo(cx+46*sc,cy-24*sc);X.lineTo(cx+24*sc,cy-2*sc);X.stroke();
  X.fillStyle=C.R;[[-40,-30],[40,-30]].forEach(([dx,dy])=>{X.beginPath();X.arc(cx+dx*sc,cy+dy*sc,5*sc,0,6.283);X.fill()})};
 function draw(){X.clearRect(0,0,540,260);const sh=IG[k][2];
  if(p===0&&sh==='pentamer'){for(let i=0;i<5;i++){const a=-1.57+i*1.257;X.save();X.translate(270+Math.cos(a)*58,120+Math.sin(a)*58);X.rotate(a+1.57);Y(0,0,.7,0);X.restore()}
   X.fillStyle='#fff';X.strokeStyle=mu;X.beginPath();X.arc(270,120,16,0,6.283);X.fill();X.stroke();txt(X,'J',270,124,mu,11,'center','700');txt(X,'pentamer (10 miejsc wiązania)',270,220,mu,11,'center')}
  else if(p===0&&sh==='dimer'){Y(180,120,.9,0);Y(360,120,.9,0);line(X,[[222,150],[318,150]],mu,3);txt(X,'łańcuch J',270,168,mu,10,'center');
   X.strokeStyle=C.B;X.lineWidth=3;X.setLineDash([5,4]);X.beginPath();X.ellipse(270,120,150,66,0,0,6.283);X.stroke();X.setLineDash([]);txt(X,'fragment wydzielniczy (chroni przed proteazami)',270,212,C.B,10,'center')}
  else{Y(270,110,1.25,p===1?1:0);
   if(p===1){line(X,[[150,110],[390,110]],C.R,2,[6,4]);txt(X,'papaina: 2 × Fab + Fc',270,232,C.R,11,'center','700');txt(X,'Fab',200,86,ink,11,'center','700');txt(X,'Fab',340,86,ink,11,'center','700');txt(X,'Fc',270,186,ink,11,'center','700')}
   else if(p===2){line(X,[[150,126],[390,126]],C.R,2,[6,4]);txt(X,'pepsyna: F(ab′)₂ + pocięty Fc',270,232,C.R,11,'center','700');txt(X,'F(ab′)₂ – dwuwartościowy',270,80,ink,11,'center','700')}
   else{txt(X,'region zmienny (V) – wiąże antygen',270,54,C.R,10.5,'center','700');txt(X,'łańcuch ciężki (H)',360,150,'#cf7a26',10,'left');txt(X,'łańcuch lekki (L)',160,66,'#b8931c',10,'right');txt(X,'fragment Fc – receptory i dopełniacz',270,204,mu,10.5,'center')}}
  el.querySelector('#abR').textContent=IG[k][0]+(p?'':' – '+(sh==='pentamer'?'pentamer':sh==='dimer'?'dimer wydzielniczy':'monomer'));
  el.querySelector('#abN').textContent=p===1?'Papaina tnie powyżej mostków dwusiarczkowych zawiasu: powstają dwa fragmenty Fab (każdy wiąże antygen jednowartościowo) i jeden Fc. Na tej zasadzie działają np. abciksimab i fragmenty Fab w odtrutkach.':p===2?'Pepsyna tnie poniżej zawiasu: powstaje F(ab′)₂, który wciąż wiąże dwa antygeny i może je zlepiać (aglutynacja), ale nie aktywuje dopełniacza ani receptorów Fc.':IG[k][1]+'.'}
 draw()}};

/* 4. MHC i prezentacja */
W.i_mhc={t:'MHC klasy I i II: kto co prezentuje',f(el){
 el.innerHTML=btns('mhK',['MHC klasy I (endogenna)','MHC klasy II (egzogenna)','prezentacja krzyżowa'])+`<p class="big" id="mhR"></p><p class="note" id="mhN"></p>`;
 const X=cv(el,540,260),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'mhK',i=>{k=i;t=0});
 loop(el,dt=>{t=Math.min(10,t+dt*1.3);X.clearRect(0,0,540,260);
  X.fillStyle='#fdf3ef';X.beginPath();X.roundRect(10,30,300,210,18);X.fill();X.strokeStyle='#e0bcb0';X.stroke();
  txt(X,k===0?'każda komórka jądrzasta':'komórka prezentująca antygen (APC)',160,52,ink,10.5,'center','700');
  X.fillStyle='#f2c6bd';X.beginPath();X.arc(80,150,30,0,6.283);X.fill();txt(X,'jądro',80,154,mu,9.5,'center');
  if(k===0||k===2){X.fillStyle=C.Pl;X.beginPath();X.roundRect(130,110,70,36,8);X.fill();txt(X,'proteasom',165,132,ink,9,'center','700');
   if(t>2)for(let i=0;i<4;i++)dot(X,150+i*14,166+Math.sin(t*3+i)*4,3.5,C.P);
   X.fillStyle=C.Tl;X.beginPath();X.roundRect(132,178,66,26,8);X.fill();txt(X,'TAP',165,195,ink,9,'center','700')}
  if(k===1||k===2){X.fillStyle=C.Bl;X.beginPath();X.arc(200,80,26,0,6.283);X.fill();X.strokeStyle=C.B;X.stroke();txt(X,'fagosom',200,84,ink,9,'center','700');
   if(t>1)for(let i=0;i<3;i++)dot(X,186+i*14,112+Math.sin(t*3+i)*4,3.5,C.B)}
  const mx=300,my=k===1?140:170;
  X.strokeStyle=ink;X.lineWidth=3;line(X,[[310,40],[310,240]],'#e0bcb0',3);
  X.fillStyle=k===1?C.Bl:C.Pl;X.strokeStyle=k===1?C.B:C.P;X.lineWidth=2;X.beginPath();X.roundRect(296,my-26,28,52,6);X.fill();X.stroke();
  txt(X,k===1?'MHC II':'MHC I',310,my+44,k===1?C.B:C.P,10,'center','700');
  if(t>5)dot(X,310,my-34,6,k===1?C.B:C.P);
  X.fillStyle=k===1?'#dcefd3':'#d8e8f8';X.beginPath();X.arc(440,my,54,0,6.283);X.fill();X.strokeStyle=k===1?C.B:C.T;X.lineWidth=2;X.stroke();
  txt(X,k===1?'limfocyt T CD4+':'limfocyt T CD8+',440,my+4,ink,10,'center','700');
  if(t>7){line(X,[[324,my-20],[386,my-20]],C.R,2.4);txt(X,'TCR',356,my-28,C.R,9.5,'center','700')}
  const D=[['MHC klasy I – droga endogenna','Białka z cytoplazmy (wirusowe, nowotworowe, własne) są cięte w proteasomie, peptydy (8–10 aminokwasów) wędrują przez TAP do siateczki i łączą się z MHC I. Rozpoznają je limfocyty T CD8+ (cytotoksyczne). MHC I jest na każdej komórce jądrzastej – brak MHC I jest z kolei sygnałem dla komórek NK.'],
   ['MHC klasy II – droga egzogenna','Antygeny pochłonięte z zewnątrz są trawione w fagolizosomie, a peptydy (13–25 aminokwasów) łączą się z MHC II (łańcuch niezmienniczy i CLIP są wymieniane w przedziale MIIC). MHC II mają tylko komórki prezentujące: komórki dendrytyczne, makrofagi i limfocyty B. Rozpoznają je limfocyty T CD4+ (pomocnicze).'],
   ['Prezentacja krzyżowa','Komórki dendrytyczne potrafią przenieść antygen pochłonięty z zewnątrz (np. z komórki zakażonej wirusem lub nowotworowej) na szlak MHC klasy I i pobudzić limfocyty T CD8+. Dzięki temu można wytworzyć odpowiedź cytotoksyczną przeciw patogenowi, który nie zakaża samej komórki dendrytycznej – to podstawa działania wielu szczepionek przeciwnowotworowych.']];
  el.querySelector('#mhR').textContent=D[k][0];el.querySelector('#mhN').textContent=D[k][1]})}};

/* 5. limfocyty T */
W.i_th={t:'Różnicowanie limfocytów T pomocniczych',f(el){
 const S=[['Th1','IL-12, IFN-γ','IFN-γ','makrofagi, odporność komórkowa','bakterie wewnątrzkomórkowe, wirusy · nadmiar: choroby autoimmunologiczne narządowe'],
  ['Th2','IL-4','IL-4, IL-5, IL-13','eozynofile, IgE, komórki tuczne','pasożyty · nadmiar: astma i alergia'],
  ['Th17','TGF-β, IL-6, IL-23','IL-17, IL-22','neutrofile, nabłonek','grzyby i bakterie zewnątrzkomórkowe · nadmiar: łuszczyca, ZZSK, choroba Leśniowskiego-Crohna'],
  ['Treg','TGF-β, IL-2','IL-10, TGF-β','hamowanie odpowiedzi','tolerancja obwodowa · niedobór: IPEX, autoimmunizacja'],
  ['Tfh','IL-6, IL-21','IL-21','limfocyty B w grudkach chłonnych','przełączanie klas i dojrzewanie powinowactwa']];
 el.innerHTML=btns('thK',S.map(s=>s[0]))+`<p class="big" id="thR"></p><div id="thL" class="mk-res"></div><p class="note" id="thN"></p>`;
 const X=cv(el,540,230),ink=css('--ink'),mu=css('--mute');let k=0;
 const draw=()=>{const s=S[k];X.clearRect(0,0,540,230);
  X.fillStyle=C.Tl;X.strokeStyle=C.T;X.lineWidth=2;X.beginPath();X.arc(70,115,36,0,6.283);X.fill();X.stroke();txt(X,'Th0',70,119,ink,12,'center','700');txt(X,'dziewiczy CD4+',70,170,mu,9.5,'center');
  S.forEach((o,i)=>{const y=34+i*40,on=i===k;
   X.strokeStyle=on?C.O:'#e0e6e8';X.lineWidth=on?2.6:1.2;X.beginPath();X.moveTo(110,115);X.quadraticCurveTo(170,115,210,y);X.stroke();
   if(on)txt(X,s[1],160,Math.min(y+(y<115?-6:14),200),C.O,9,'center','700');
   X.fillStyle=on?C.Bl:'#f4f6f7';X.strokeStyle=on?C.B:'#c9d3d8';X.lineWidth=on?2:1;X.beginPath();X.roundRect(210,y-15,70,30,8);X.fill();X.stroke();
   txt(X,o[0],245,y+4,on?ink:mu,11,'center','700');
   if(on){X.strokeStyle=C.R;X.lineWidth=2;X.beginPath();X.moveTo(280,y);X.lineTo(330,y);X.stroke();
    txt(X,o[2],336,y-4,C.R,10,'left','700');txt(X,'→ '+o[3],336,y+12,mu,9.5,'left')}})};
 pick(el,'thK',i=>{k=i;draw();upd()});
 const upd=()=>{const s=S[k];el.querySelector('#thR').textContent=s[0]+' – kluczowa cytokina: '+s[2].split(',')[0];
  el.querySelector('#thL').innerHTML=[['indukcja (cytokiny)',s[1]],['wydziela',s[2]],['pobudza',s[3]]].map(([a,b])=>`<div class="mk-row"><span>${a}</span><b>${b}</b></div>`).join('');
  el.querySelector('#thN').textContent=s[4]+'.'};
 draw();upd()}};

/* 6. limfocyty B i grudka chłonna */
W.i_b={t:'Odpowiedź humoralna: pierwotna i wtórna',f(el){
 el.innerHTML=btns('bK',['pierwszy kontakt z antygenem','dawka przypominająca (odpowiedź wtórna)'])+slider('bD','dzień',0,60,0,1)+`<div class="row fzb"><button class="pri" id="bP">Odtwórz</button></div><p class="big" id="bR"></p><p class="note" id="bN"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let sec=0,play=0;pick(el,'bK',i=>{sec=i;el.querySelector('#bD').value=0});
 el.querySelector('#bP').onclick=()=>{el.querySelector('#bD').value=0;play=1};
 const igm=(t,s)=>s?.25*Math.exp(-Math.pow((t-6)/6,2)):(t<5?0:Math.exp(-Math.pow((t-12)/7,2)));
 const igg=(t,s)=>s?(t<2?.25:Math.min(1,.25+(t-2)/4)*(.9+.1*Math.exp(-t/60))):(t<9?0:Math.min(.42,(t-9)/14*.42)*(t>28?Math.exp(-(t-28)/60):1));
 loop(el,dt=>{const sl=el.querySelector('#bD');if(play){sl.value=Math.min(60,+sl.value+dt*10);if(+sl.value>=60)play=0}
  const d=val(el,'bD','',v=>v+' dzień');X.clearRect(0,0,540,250);const px=t=>50+t*7.6,py=v=>200-v*170;
  axes(X,50,200,530,14,'dzień','stężenie przeciwciał',mu);for(let t=0;t<=60;t+=10)txt(X,t,px(t),216,mu,10,'center');
  const cur=(f,c,w)=>{const p=[];for(let t=0;t<=60;t+=.5)p.push([px(t),py(f(t,sec))]);line(X,p,c,w)};
  cur(igm,C.R,2.4);cur(igg,C.T,2.6);
  txt(X,'IgM',px(14),py(igm(14,sec))-10,C.R,11,'center','700');txt(X,'IgG',px(34),py(igg(34,sec))-10,C.T,11,'center','700');
  line(X,[[px(d),14],[px(d),200]],ink,1,[4,4]);dot(X,px(d),py(igm(d,sec)),5,C.R);dot(X,px(d),py(igg(d,sec)),5,C.T);
  txt(X,'antygen',px(0)+4,232,C.O,10,'left','700');line(X,[[px(0),206],[px(0),226]],C.O,3);
  let r,n;
  if(sec){r=d<3?'Odpowiedź wtórna rusza po 1–3 dniach':'Wysokie, trwałe miano IgG';n='Limfocyty B pamięci nie potrzebują pełnej aktywacji od zera: odpowiedź jest szybsza, silniejsza, to głównie IgG o wyższym powinowactwie (dojrzewanie powinowactwa w ośrodkach rozmnażania) i utrzymuje się długo. Na tym polega działanie dawek przypominających.'}
  else{r=d<5?'Faza utajenia (5–10 dni)':d<18?'Najpierw pojawia się IgM':'Przełączenie klas – przewaga IgG';n='W odpowiedzi pierwotnej limfocyt B rozpoznaje antygen, dostaje pomoc limfocytu Tfh (CD40L i cytokiny) i w ośrodku rozmnażania przełącza klasy oraz dojrzewa powinowactwo. Pierwsze pojawiają się IgM (niskie powinowactwo, ale pentamer), potem IgG. Powstają komórki plazmatyczne i limfocyty B pamięci.'}
  el.querySelector('#bR').textContent=r;el.querySelector('#bN').textContent=n})}};

/* 7. nadwrażliwość */
W.i_hyp={t:'Cztery typy nadwrażliwości (Gell i Coombs)',f(el){
 const H=[['I – natychmiastowa','IgE','minuty','Antygen łączy IgE na komórkach tucznych → degranulacja (histamina, leukotrieny, tryptaza).','anafilaksja, pokrzywka, astma atopowa, alergiczny nieżyt nosa'],
  ['II – cytotoksyczna','IgG, IgM przeciw antygenom komórek','godziny–dni','Przeciwciała wiążą antygen na powierzchni komórki → dopełniacz, fagocytoza, ADCC.','niedokrwistość autoimmunohemolityczna, konflikt Rh, zespół Goodpasture’a, miastenia (blokowanie receptora)'],
  ['III – kompleksy immunologiczne','IgG + rozpuszczalny antygen','godziny–dni','Krążące kompleksy odkładają się w naczyniach, kłębuszkach i stawach → dopełniacz i neutrofile → zapalenie naczyń.','choroba posurowicza, toczeń, popaciorkowcowe kłębuszkowe zapalenie nerek'],
  ['IV – komórkowa (późna)','limfocyty T, makrofagi','24–72 godziny','Uczulone limfocyty T wydzielają cytokiny, aktywują makrofagi; brak udziału przeciwciał.','próba tuberkulinowa, kontaktowe zapalenie skóry (nikiel), odrzucanie przeszczepu, celiakia']];
 el.innerHTML=btns('hyK',H.map(h=>h[0].split(' ')[0]))+`<p class="big" id="hyR"></p><div id="hyL" class="mk-res"></div><p class="note" id="hyN"></p>`;
 const X=cv(el,540,200),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'hyK',i=>{k=i;t=0});
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,200);const p=Math.min(1,t/3);
  if(k===0){X.fillStyle='#f5e6c8';X.strokeStyle='#b07d26';X.lineWidth=2;X.beginPath();X.arc(160,110,46,0,6.283);X.fill();X.stroke();txt(X,'komórka tuczna',160,176,mu,10,'center');
   if(t<=2)for(let i=0;i<14;i++){const an=i*.9,rr=12+(i%3)*11;dot(X,160+Math.cos(an)*rr,110+Math.sin(an)*rr,3.6,'#b07d26')}
   for(let i=0;i<5;i++){const a=-2.2+i*.45;const bx=160+Math.cos(a)*46,by=110+Math.sin(a)*46;X.strokeStyle='#cf7a26';X.lineWidth=3;X.beginPath();X.moveTo(bx,by);X.lineTo(bx+Math.cos(a)*14,by+Math.sin(a)*14);X.stroke()}
   if(t>2)for(let i=0;i<14;i++)dot(X,160+Math.cos(i)*(60+(t-2)*40),110+Math.sin(i)*(50+(t-2)*30),4,C.R);
   txt(X,'histamina, leukotrieny',340,110,C.R,11,'left','700')}
  else if(k===1){X.fillStyle='#f3c7bf';X.strokeStyle='#c0675a';X.beginPath();X.arc(180,110,44,0,6.283);X.fill();X.stroke();txt(X,'komórka docelowa',180,176,mu,10,'center');
   for(let i=0;i<4;i++){const a=-2.4+i*.6;const bx=180+Math.cos(a)*44,by=110+Math.sin(a)*44;X.strokeStyle='#cf7a26';X.lineWidth=3;X.beginPath();X.moveTo(bx,by);X.lineTo(bx+Math.cos(a)*16,by+Math.sin(a)*16);X.stroke()}
   if(t>2){txt(X,'dopełniacz, fagocytoza, ADCC',320,104,C.R,11,'left','700');txt(X,'→ zniszczenie komórki',320,122,mu,10,'left')}}
  else if(k===2){X.fillStyle='#fbe4df';X.fillRect(0,130,540,70);line(X,[[0,130],[540,130]],C.R,2);txt(X,'ściana naczynia / kłębuszek',10,192,mu,10);
   for(let i=0;i<8;i++){const x=40+i*60,y=t>2?126:60+Math.sin(t*2+i)*20;X.strokeStyle=C.P;X.lineWidth=2;X.beginPath();X.moveTo(x-8,y);X.lineTo(x+8,y);X.moveTo(x,y-8);X.lineTo(x,y+8);X.stroke()}
   if(t>3)txt(X,'dopełniacz i neutrofile → zapalenie naczyń',270,160,C.R,11,'center','700')}
  else{X.fillStyle='#d8e8f8';X.strokeStyle=C.T;X.beginPath();X.arc(130,100,30,0,6.283);X.fill();X.stroke();txt(X,'limfocyt T',130,146,mu,10,'center');
   if(t>1.5){line(X,[[162,100],[230,100]],C.R,2);txt(X,'IFN-γ',196,92,C.R,10,'center','700')}
   if(t>2.5){X.fillStyle='#f7d9d2';X.strokeStyle='#b9533f';X.beginPath();X.arc(280,100,34,0,6.283);X.fill();X.stroke();txt(X,'makrofag',280,150,mu,10,'center');
    if(t>3.5)txt(X,'naciek, ziarniniak – reakcja po 24–72 h',400,104,ink,10.5,'center','700')}}
  const h=H[k];el.querySelector('#hyR').textContent='Typ '+h[0];
  el.querySelector('#hyL').innerHTML=[['mediator',h[1]],['czas reakcji',h[2]],['przykłady',h[4]]].map(([a,b])=>`<div class="mk-row"><span>${a}</span><b>${b}</b></div>`).join('');
  el.querySelector('#hyN').textContent=h[3]})}};

/* 8. niedobory odporności */
W.i_def={t:'Niedobory odporności: gdzie leży usterka',f(el){
 const D=[['niedobór przeciwciał (np. CVID, agammaglobulinemia Brutona)','B','nawracające zakażenia bakteriami otoczkowymi (pneumokok, Haemophilus), zatoki i płuca, przewlekłe biegunki (Giardia); początek po 6. miesiącu życia, gdy znikają przeciwciała matczyne'],
  ['niedobór limfocytów T (np. zespół DiGeorge’a)','T','zakażenia wirusowe i grzybicze (Candida, CMV), Pneumocystis; rozpoznanie wcześnie; u DiGeorge’a dodatkowo tężyczka i wada serca'],
  ['ciężki złożony niedobór odporności (SCID)','TB','zakażenia wszystkimi rodzajami drobnoustrojów od pierwszych miesięcy życia, biegunka, brak przyrostu masy; stan naglący – przeszczep szpiku; nie wolno podawać żywych szczepionek'],
  ['zaburzenia fagocytów (przewlekła choroba ziarniniakowa)','F','ropnie i ziarniniaki wywołane przez katalazo-dodatnie drobnoustroje (S. aureus, Serratia, Burkholderia, Aspergillus); test wybuchu tlenowego (DHR)'],
  ['niedobory dopełniacza C5–C9','C','nawracające zakażenia Neisseria (meningokoki); konieczne szczepienia']];
 el.innerHTML=btns('dfK',['przeciwciała','limfocyty T','SCID','fagocyty','dopełniacz'])+`<p class="big" id="dfR"></p><p class="note" id="dfN"></p>`;
 const X=cv(el,540,220),ink=css('--ink'),mu=css('--mute');let k=0;
 const draw=()=>{const d=D[k];X.clearRect(0,0,540,220);
  const on=(c)=>d[1].includes(c);
  const node=(x,y,lab,col,broken)=>{X.fillStyle=broken?'#f2f2f2':col[0];X.strokeStyle=broken?C.R:col[1];X.lineWidth=broken?3:1.8;X.beginPath();X.arc(x,y,34,0,6.283);X.fill();X.stroke();
   txt(X,lab,x,y+4,broken?mu:ink,10,'center','700');
   if(broken){X.strokeStyle=C.R;X.lineWidth=3;line(X,[[x-24,y-24],[x+24,y+24]],C.R,3);line(X,[[x+24,y-24],[x-24,y+24]],C.R,3)}};
  X.fillStyle='#f4f6f7';X.beginPath();X.roundRect(10,10,250,200,14);X.fill();txt(X,'odporność wrodzona',135,30,mu,10.5,'center','700');
  node(80,90,'fagocyty',[C.Ol,C.O],on('F'));node(190,90,'dopełniacz',[C.Yl,C.Y],on('C'));node(135,170,'NK',[C.Kl,C.K],on('TB'));
  X.fillStyle='#f4f6f7';X.beginPath();X.roundRect(280,10,250,200,14);X.fill();txt(X,'odporność nabyta',405,30,mu,10.5,'center','700');
  node(350,90,'limfocyty T',[C.Tl,C.T],on('T'));node(460,90,'limfocyty B',[C.Bl,C.B],on('B'));node(405,170,'przeciwciała',[C.Pl,C.P],on('B')||on('TB'));
  if(on('T')||on('TB')){X.strokeStyle=C.R;X.setLineDash([5,4]);X.lineWidth=2;X.beginPath();X.moveTo(384,90);X.lineTo(426,90);X.stroke();X.setLineDash([]);txt(X,'brak pomocy dla B',405,72,C.R,9,'center')}
  el.querySelector('#dfR').textContent=d[0];el.querySelector('#dfN').textContent=d[2]+'.'};
 pick(el,'dfK',i=>{k=i;draw()});draw()}};

/* 9. grupy krwi */
W.i_abo={t:'Grupy krwi: kto komu może oddać krew',f(el){
 const G=['0','A','B','AB'];const AG={'0':[],'A':['A'],'B':['B'],'AB':['A','B']};const AB2={'0':['anty-A','anty-B'],'A':['anty-B'],'B':['anty-A'],'AB':[]};
 el.innerHTML=btns('aoD',G.map(g=>'dawca '+g))+btns('aoB',G.map(g=>'biorca '+g))+btns('aoR',['Rh+ → Rh+','Rh− → Rh+','Rh+ → Rh−'])+`<p class="big" id="aoR2"></p><p class="note" id="aoN"></p>`;
 const X=cv(el,540,220),ink=css('--ink'),mu=css('--mute');let d=0,b=1,rh=0;
 pick(el,'aoD',i=>{d=i;draw()});pick(el,'aoB',i=>{b=i;draw()});pick(el,'aoR',i=>{rh=i;draw()});
 const rbc=(x,y,ags,r=26)=>{X.fillStyle='#f2b4ab';X.strokeStyle='#b23a2c';X.lineWidth=1.6;X.beginPath();X.ellipse(x,y,r,r*.92,0,0,6.283);X.fill();X.stroke();X.fillStyle='#e88f84';X.beginPath();X.ellipse(x,y,r*.42,r*.38,0,0,6.283);X.fill();
  ags.forEach((a,i)=>{const an=-1.9+i*1.2;const bx=x+Math.cos(an)*r,by=y+Math.sin(an)*r;X.strokeStyle=a==='A'?C.T:C.B;X.lineWidth=3;X.beginPath();X.moveTo(bx,by);X.lineTo(bx+Math.cos(an)*12,by+Math.sin(an)*12);X.stroke();txt(X,a,bx+Math.cos(an)*20,by+Math.sin(an)*20+4,a==='A'?C.T:C.B,10,'center','700')})};
 function draw(){X.clearRect(0,0,540,220);const D=G[d],B=G[b];
  const conflict=AG[D].some(a=>AB2[B].includes('anty-'+a));const rhBad=rh===2;
  txt(X,'krwinki dawcy ('+D+')',120,30,ink,11,'center','700');rbc(120,100,AG[D]);
  txt(X,'osocze biorcy ('+B+')',410,30,ink,11,'center','700');
  X.fillStyle='#fff7e0';X.strokeStyle='#d9c68a';X.beginPath();X.roundRect(330,50,160,120,14);X.fill();X.stroke();
  AB2[B].forEach((a,i)=>{const y=86+i*40;X.strokeStyle='#cf7a26';X.lineWidth=3;X.beginPath();X.moveTo(380,y+12);X.lineTo(380,y);X.lineTo(368,y-10);X.moveTo(380,y);X.lineTo(392,y-10);X.stroke();txt(X,a,412,y+4,ink,10.5,'left','700')});
  if(!AB2[B].length)txt(X,'brak przeciwciał anty-A i anty-B',410,116,mu,10,'center');
  if(conflict||rhBad){for(let i=0;i<5;i++)rbc(180+i*26,100+Math.sin(i)*10,AG[D],12);
   txt(X,'aglutynacja i hemoliza',255,178,C.R,12,'center','700')}
  let r,n;
  if(conflict){r=`Krew ${D} → biorca ${B}: NIEZGODNA`;n=`Osocze biorcy ${B} zawiera przeciwciała ${AB2[B].join(' i ')}, które rozpoznają antygen ${AG[D].join(' i ')} na krwinkach dawcy – dochodzi do aglutynacji i hemolizy wewnątrznaczyniowej.`}
  else if(rhBad){r=`Krew ${D} Rh+ → biorca ${B} Rh−: niezgodność w układzie Rh`;n='Biorca Rh-ujemny może wytworzyć przeciwciała anty-D. U kobiety w wieku rozrodczym grozi to chorobą hemolityczną płodu w kolejnej ciąży; stąd profilaktyka immunoglobuliną anty-D.'}
  else{r=`Krew ${D} → biorca ${B}: zgodna`;n=(D==='0'?'Grupa 0 Rh− to „uniwersalny dawca” krwinek – brak antygenów A, B i D. ':'')+(B==='AB'?'Grupa AB to „uniwersalny biorca” krwinek – brak przeciwciał anty-A i anty-B. ':'')+'Przeciwciała układu ABO są naturalne (IgM), powstają w pierwszych miesiącach życia; anty-D pojawia się dopiero po kontakcie z antygenem D (odpornościowe IgG).'}
  el.querySelector('#aoR2').textContent=r;el.querySelector('#aoN').textContent=n}
 draw()}};

/* 10. przeszczepy */
W.i_tx={t:'Odrzucanie przeszczepu i leki immunosupresyjne',f(el){
 const R=[['nadostre','minuty–godziny','gotowe przeciwciała biorcy przeciw antygenom dawcy (po przetoczeniach, ciążach, wcześniejszym przeszczepie) – zakrzepica naczyń przeszczepu','zapobiega mu próba krzyżowa (cross-match) przed zabiegiem; leczenia brak – narząd trzeba usunąć'],
  ['ostre komórkowe','dni–miesiące','limfocyty T biorcy rozpoznają obce MHC dawcy – naciek komórkowy w przeszczepie','wysokie dawki glikokortykosteroidów, przeciwciała anty-T (ATG)'],
  ['ostre humoralne','dni–miesiące','przeciwciała przeciw antygenom dawcy (DSA) i dopełniacz – złogi C4d w naczyniach','plazmafereza, immunoglobuliny, rytuksymab'],
  ['przewlekłe','miesiące–lata','powolne włóknienie i waskulopatia – mechanizmy immunologiczne i nieimmunologiczne','brak skutecznego leczenia – kluczowa jest profilaktyka i zgodność HLA'],
  ['GvHD (przeszczep przeciw gospodarzowi)','po przeszczepie szpiku','limfocyty T DAWCY atakują tkanki biorcy – skóra, wątroba, jelito','profilaktyka: metotreksat z inhibitorem kalcyneuryny; leczenie: steroidy, ruksolitynib']];
 el.innerHTML=btns('txK',R.map(r=>r[0].split(' ')[0]))+`<p class="big" id="txR"></p><div id="txL" class="mk-res"></div><p class="note" id="txN"></p>`;
 const X=cv(el,540,180),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'txK',i=>{k=i;t=0});
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,180);const p=Math.min(1,t/3);
  const dam=k===0?p:k===3?p*.6:p*.8;
  X.fillStyle=`rgb(${242-dam*40},${198-dam*80},${189-dam*80})`;X.strokeStyle='#b9533f';X.lineWidth=2;X.beginPath();X.ellipse(270,92,110,62,0,0,6.283);X.fill();X.stroke();
  txt(X,k===4?'tkanki biorcy':'przeszczep',270,96,ink,12,'center','700');
  if(k===0){for(let i=0;i<10;i++){const a=i*.628;const x=270+Math.cos(a)*(110+20-p*20),y=92+Math.sin(a)*(62+20-p*20);X.strokeStyle='#cf7a26';X.lineWidth=3;X.beginPath();X.moveTo(x,y);X.lineTo(x-Math.cos(a)*10,y-Math.sin(a)*10);X.stroke()}
   if(p>.8)txt(X,'zakrzepica – natychmiastowa utrata',270,168,C.R,11,'center','700')}
  else if(k===1||k===4){for(let i=0;i<12;i++){const a=i*.52,d2=p*(k===4?0:1);dot(X,270+Math.cos(a)*(110-p*70),92+Math.sin(a)*(62-p*38),7,C.T)}
   txt(X,k===4?'limfocyty T dawcy atakują biorcę':'naciek limfocytów T biorcy',270,168,C.T,11,'center','700')}
  else if(k===2){for(let i=0;i<8;i++){const x=120+i*42;X.strokeStyle='#cf7a26';X.lineWidth=3;X.beginPath();X.moveTo(x,60);X.lineTo(x,50);X.lineTo(x-8,40);X.moveTo(x,50);X.lineTo(x+8,40);X.stroke()}
   if(p>.6)txt(X,'złogi C4d w naczyniach',270,168,C.O,11,'center','700')}
  else{X.strokeStyle='#8a7f6a';X.lineWidth=2;for(let i=0;i<7;i++)line(X,[[180+i*30,50+Math.sin(i)*8],[180+i*30,134+Math.cos(i)*8]],'rgba(120,110,90,'+(p*.5)+')',3);
   txt(X,'włóknienie i waskulopatia',270,168,mu,11,'center','700')}
  const r=R[k];el.querySelector('#txR').textContent='Odrzucanie '+r[0];
  el.querySelector('#txL').innerHTML=[['czas',r[1]]].map(([a,b])=>`<div class="mk-row"><span>${a}</span><b>${b}</b></div>`).join('');
  el.querySelector('#txN').textContent='Mechanizm: '+r[2]+'. Postępowanie: '+r[3]+'. Podstawą leczenia podtrzymującego po przeszczepie narządu jest zwykle schemat trójlekowy: inhibitor kalcyneuryny (takrolimus), antymetabolit (mykofenolan) i glikokortykosteroid.'})}};

/* 11. immunoterapia nowotworów */
W.i_onc={t:'Immunoterapia nowotworów: punkty kontrolne i CAR-T',f(el){
 el.innerHTML=btns('onK',['prawidłowe rozpoznanie','ucieczka nowotworu','inhibitor PD-1 / PD-L1','inhibitor CTLA-4','komórki CAR-T'])+`<p class="big" id="onR"></p><p class="note" id="onN"></p>`;
 const X=cv(el,540,230),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'onK',i=>{k=i;t=0});
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,230);const p=Math.min(1,t/3);
  const kill=(k===0||k>=2)&&p>.6;
  X.fillStyle=kill?'#efd9e2':'#efd2df';X.strokeStyle='#9b3f6d';X.lineWidth=2;X.beginPath();X.arc(390,115,kill?58-p*10:58,0,6.283);X.fill();X.stroke();
  txt(X,'komórka nowotworowa',390,196,mu,10,'center');if(kill)txt(X,'apoptoza',390,119,'#9b3f6d',11,'center','700');
  X.fillStyle='#d8e8f8';X.strokeStyle=C.T;X.beginPath();X.arc(130,115,52,0,6.283);X.fill();X.stroke();txt(X,k===4?'komórka CAR-T':'limfocyt T CD8+',130,188,mu,10,'center');
  if(k===4){X.strokeStyle=C.P;X.lineWidth=4;X.beginPath();X.moveTo(182,100);X.lineTo(200,100);X.moveTo(182,130);X.lineTo(200,130);X.stroke();
   txt(X,'receptor CAR (anty-CD19)',130,56,C.P,10,'center','700');
   if(p>.5){line(X,[[200,115],[330,115]],C.R,2.4);txt(X,'rozpoznanie bez MHC',265,104,C.R,10,'center','700')}}
  else{X.fillStyle=C.Tl;X.strokeStyle=C.T;X.beginPath();X.roundRect(182,96,20,38,6);X.fill();X.stroke();txt(X,'TCR',192,88,C.T,9,'center','700');
   X.fillStyle=C.Pl;X.strokeStyle=C.P;X.beginPath();X.roundRect(330,96,20,38,6);X.fill();X.stroke();txt(X,'MHC I + antygen',340,88,C.P,9,'center','700');
   line(X,[[202,115],[330,115]],k===1?'#ccc':C.R,2.4);
   if(k>=1&&k<=2){X.fillStyle=k===2?'#f2f2f2':C.Rl;X.strokeStyle=k===2?'#bbb':C.R;X.beginPath();X.roundRect(182,146,20,34,6);X.fill();X.stroke();txt(X,'PD-1',192,196,k===2?mu:C.R,9,'center','700');
    X.fillStyle=k===2?'#f2f2f2':C.Rl;X.strokeStyle=k===2?'#bbb':C.R;X.beginPath();X.roundRect(330,146,20,34,6);X.fill();X.stroke();txt(X,'PD-L1',340,196,k===2?mu:C.R,9,'center','700');
    if(k===1)line(X,[[202,163],[330,163]],C.R,2.4);
    if(k===2){X.fillStyle=C.B;X.beginPath();X.arc(266,163,14,0,6.283);X.fill();txt(X,'Ab',266,167,'#fff',9,'center','700')}}
   if(k===3){X.fillStyle='#f2f2f2';X.strokeStyle='#bbb';X.beginPath();X.roundRect(182,146,26,34,6);X.fill();X.stroke();txt(X,'CTLA-4',195,196,mu,9,'center','700');
    X.fillStyle=C.B;X.beginPath();X.arc(240,163,14,0,6.283);X.fill();txt(X,'Ab',240,167,'#fff',9,'center','700')}}
  const D=[['Prawidłowe rozpoznanie nowotworu','Limfocyt T CD8+ rozpoznaje antygen nowotworowy prezentowany w MHC klasy I i zabija komórkę (perforyna, granzymy, FasL). Na tym polega nadzór immunologiczny.'],
   ['Ucieczka spod nadzoru','Nowotwór wystawia PD-L1, który przez receptor PD-1 wyłącza limfocyt T; traci MHC I (ale wtedy atakują go komórki NK), wydziela TGF-β i IL-10, przyciąga limfocyty Treg i komórki supresorowe. To jeden z „hallmarks of cancer”.'],
   ['Inhibitory PD-1 i PD-L1','Przeciwciała (niwolumab, pembrolizumab – anty-PD-1; atezolizumab, durwalumab – anty-PD-L1) przerywają ten hamulec i przywracają aktywność limfocytów T. Działania niepożądane mają charakter autoimmunologiczny: zapalenie jelita, wątroby, tarczycy, przysadki, płuc – leczy się je glikokortykosteroidami.'],
   ['Inhibitory CTLA-4','Ipilimumab blokuje CTLA-4, który konkuruje z CD28 o cząsteczki kostymulujące w węźle chłonnym – odblokowuje wczesny etap aktywacji limfocytów T. Skojarzenie z anty-PD-1 jest skuteczniejsze, ale bardziej toksyczne.'],
   ['Komórki CAR-T','Limfocyty T pobrane od chorego wyposaża się w receptor chimerowy (CAR), który rozpoznaje antygen powierzchniowy (np. CD19) bez udziału MHC. Stosowane w opornych chłoniakach i ostrej białaczce limfoblastycznej. Powikłania: zespół uwalniania cytokin (leczony tocilizumabem) i neurotoksyczność (ICANS).']];
  el.querySelector('#onR').textContent=D[k][0];el.querySelector('#onN').textContent=D[k][1]})}};

/* 12. szczepionki */
W.i_vacc={t:'Rodzaje szczepionek i odporność zbiorowiskowa',f(el){
 el.innerHTML=btns('vcK',['żywa atenuowana','inaktywowana','podjednostkowa / rekombinowana','skoniugowana','mRNA i wektorowa'])+slider('vcP','odsetek zaszczepionych',0,100,60,1,'%')+slider('vcR','zakaźność choroby (R₀)',1.5,18,12,.5)+`<p class="big" id="vcR2"></p><p class="note" id="vcN"></p>`;
 const X=cv(el,540,230),ink=css('--ink'),mu=css('--mute');let k=0;pick(el,'vcK',i=>{k=i;draw()});
 ['vcP','vcR'].forEach(i=>el.querySelector('#'+i).oninput=draw);
 const P=[];for(let i=0;i<120;i++)P.push([24+(i%15)*34,24+Math.floor(i/15)*24]);
 function draw(){const pc=val(el,'vcP','%'),R0=val(el,'vcR','',v=>v.toFixed(1));X.clearRect(0,0,540,230);
  const thr=(1-1/R0)*100,ok=pc>=thr;
  const vax=new Set();for(let i=0;i<Math.round(120*pc/100);i++)vax.add((i*7)%120);
  const Re=R0*(1-pc/100);
  P.forEach(([x,y],i)=>{const v=vax.has(i);X.fillStyle=v?'#d6f0ee':'#f3c7bf';X.strokeStyle=v?'#2c8c84':'#c0675a';X.lineWidth=1.2;X.beginPath();X.arc(x,y,8,0,6.283);X.fill();X.stroke();
   if(v){X.strokeStyle='#2c8c84';X.lineWidth=2;X.beginPath();X.moveTo(x-3.5,y);X.lineTo(x-1,y+3);X.lineTo(x+4,y-3);X.stroke()}});
  el.querySelector('#vcR2').textContent=`R efektywne = ${Re.toFixed(1)} · próg odporności zbiorowiskowej ≈ ${thr.toFixed(0)}%`;
  const D=[['Żywa atenuowana (MMR, ospa wietrzna, rotawirus, żółta gorączka, BCG, doustna polio)','Osłabiony, ale żywy drobnoustrój – silna i długa odporność, często po jednej lub dwóch dawkach. Przeciwwskazana w ciąży i w ciężkiej immunosupresji; wymaga łańcucha chłodniczego.'],
   ['Inaktywowana (polio IPV, wścieklizna, WZW A, kleszczowe zapalenie mózgu, grypa)','Zabity drobnoustrój – bezpieczna w immunosupresji, ale odporność słabsza, konieczne dawki przypominające i często adiuwant.'],
   ['Podjednostkowa i rekombinowana (WZW B, HPV, półpasiec, krztusiec bezkomórkowy)','Tylko wybrane antygeny – bardzo dobry profil bezpieczeństwa, zwykle z adiuwantem i w kilku dawkach.'],
   ['Skoniugowana (pneumokoki PCV, Hib, meningokoki ACWY)','Polisacharyd otoczki połączony z białkiem nośnikowym – dzięki temu włącza się odpowiedź zależna od limfocytów T: działa u niemowląt, daje pamięć immunologiczną i ogranicza nosicielstwo.'],
   ['mRNA i wektorowa (COVID-19, Ebola)','Do komórek dostarczana jest informacja o antygenie (mRNA w nanocząstkach lipidowych albo gen w wektorze adenowirusowym); antygen powstaje w organizmie i pobudza odpowiedź humoralną i komórkową.']];
  el.querySelector('#vcN').textContent=D[k][0]+'. '+D[k][1]+' '+(ok?`Przy ${pc}% zaszczepionych i R₀ = ${R0} epidemia wygasa (R efektywne < 1) – chronione są także osoby, których nie można zaszczepić.`:`Przy ${pc}% zaszczepionych i R₀ = ${R0} zakażenie wciąż się szerzy (R efektywne ≥ 1) – potrzeba co najmniej ${thr.toFixed(0)}% zaszczepionych.`)}
 draw()}};
Object.assign(WIDGETS,W);})();
