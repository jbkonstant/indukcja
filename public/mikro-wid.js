/* Mikrobiologia – interaktywne schematy i animacje. Napisane od zera dla Indukcji. */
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
/* ---------- 1. Skala wielkości ---------- */
W.m_size={t:'Jak duże są drobnoustroje? Przybliżaj obraz',f(el){
 el.innerHTML=slider('szZ','powiększenie',0,100,55,1)+`<p class="big" id="szR"></p><p class="note" id="szT"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');
 const O=[['komórka nabłonka',40,'#f7d9d2','#b9533f','cell'],['erytrocyt',7.5,'#f2b4ab','#b23a2c','rbc'],['drożdżak Candida',5,'#fff3c4','#b8931c','yeast'],['E. coli',2,'#e3edbf','#6f8a1e','rod'],['gronkowiec',1,'#e5e1f7','#5b4fa8','coc'],['Mycoplasma',.3,'#dcefd3','#4b8f35','coc'],['wirus ospy',.3,'#fde3c6','#cf7a26','brick'],['HIV',.12,'#fde3c6','#cf7a26','coc'],['wirus grypy',.1,'#fde3c6','#cf7a26','coc'],['poliowirus',.03,'#fde3c6','#cf7a26','coc'],['prion (agregat)',.01,'#e9ecee','#7b8890','coc']];
 const draw=()=>{const z=val(el,'szZ','',()=>'');const fw=Math.pow(10,2.3-z/100*4.3);/* pole widzenia: 200 µm → 0,01 µm */
  el.querySelector('#szZv').textContent='pole widzenia '+(fw>=1?fw.toFixed(fw<10?1:0)+' µm':(fw*1000).toFixed(0)+' nm');
  X.clearRect(0,0,540,250);X.fillStyle='#fbfbfa';X.fillRect(0,0,540,250);
  const s=500/fw;const base=150;let x=24,drawn=0;
  O.forEach(o=>{const d=o[1]*s;if(d<2||d>300)return;const w=o[4]==='rod'?d*1.8:d,h=o[4]==='rod'?d*.6:d;if(x+w>520)return;drawn++;
   X.fillStyle=o[2];X.strokeStyle=o[3];X.lineWidth=1.6;X.beginPath();
   if(o[4]==='rod'){const r=h/2;X.moveTo(x+r,base-h/2);X.lineTo(x+w-r,base-h/2);X.arc(x+w-r,base,r,-1.57,1.57);X.lineTo(x+r,base+h/2);X.arc(x+r,base,r,1.57,4.71)}
   else if(o[4]==='brick'){X.rect(x,base-h/2,w,h*.75)}
   else if(o[4]==='rbc'){X.ellipse(x+w/2,base,w/2,h/2*.92,0,0,6.283)}
   else X.ellipse(x+w/2,base,w/2,h/2*(o[4]==='yeast'?.85:1),0,0,6.283);
   X.fill();X.stroke();
   if(o[4]==='rbc'&&d>18){X.fillStyle='#e88f84';X.beginPath();X.ellipse(x+w/2,base,w*.22,h*.2,0,0,6.283);X.fill()}
   if(o[4]==='cell'&&d>40){X.fillStyle='#e3a597';X.beginPath();X.arc(x+w/2,base,d*.22,0,6.283);X.fill()}
   const lx=x+w/2;txt(X,o[0],lx,base+Math.max(22,h/2+18),ink,10,'center','600');txt(X,o[1]>=1?o[1]+' µm':(o[1]*1000)+' nm',lx,base+Math.max(34,h/2+30),mu,9,'center');
   x+=w+Math.max(22,w*.2)});
  const bar=Math.pow(10,Math.round(Math.log10(fw/4)));const bp=bar*s;
  line(X,[[24,232],[24+bp,232]],ink,3);line(X,[[24,226],[24,238]],ink,2);line(X,[[24+bp,226],[24+bp,238]],ink,2);
  txt(X,bar>=1?bar+' µm':(bar*1000)+' nm',28+bp,236,ink,11,'left','700');
  const tool=fw>200?'gołe oko':fw>2?'mikroskop świetlny':fw>.5?'granica mikroskopu świetlnego (ok. 0,2 µm)':'mikroskop elektronowy';
  el.querySelector('#szR').textContent='Widać przez: '+tool;
  el.querySelector('#szT').textContent='Bakterie mają zwykle 0,5–5 µm, wirusy 20–300 nm. Mikroskop świetlny rozróżnia szczegóły do ok. 0,2 µm – dlatego wirusy widać dopiero w mikroskopie elektronowym. Mykoplazmy, najmniejsze bakterie zdolne do samodzielnego życia, są wielkości dużego wirusa.'};
 el.querySelector('#szZ').oninput=draw;draw()}};

/* ---------- 2. Ściana Gram+ i Gram− a antybiotyki ---------- */
W.m_wall={t:'Ściana Gram-dodatnia i Gram-ujemna: który lek przejdzie?',f(el){
 el.innerHTML=btns('wg',['Gram-dodatnia','Gram-ujemna'])+btns('wd',['penicylina','wankomycyna','kolistyna','aztreonam'])+btns('wb',['bez β-laktamazy','z β-laktamazą'])+`<p class="big" id="wR"></p><p class="note" id="wT"></p>`;
 const X=cv(el,540,270),ink=css('--ink'),mu=css('--mute');let g=0,d=0,b=0,P=[];
 const reset=()=>{P=[];for(let i=0;i<14;i++)P.push({x:40+i*34,y:-10-Math.random()*60,v:30+Math.random()*20,dead:0,stop:0})};reset();
 pick(el,'wg',i=>{g=i;reset()});pick(el,'wd',i=>{d=i;reset()});pick(el,'wb',i=>{b=i;reset()});
 const L=()=>g===0?[['peptydoglikan (gruby) + kwasy tejchojowe',60,110,'#d9c6a5','#a0845a'],['błona cytoplazmatyczna',170,22,'#f3c7bf','#c0675a']]:[['błona zewnętrzna: LPS + poryny',60,22,'#cfe3f5','#2f6fb0'],['przestrzeń periplazmatyczna',82,50,'#f4f7f8','#c9d3d8'],['cienki peptydoglikan',132,14,'#d9c6a5','#a0845a'],['błona cytoplazmatyczna',170,22,'#f3c7bf','#c0675a']];
 loop(el,dt=>{X.clearRect(0,0,540,270);L().forEach(([l,y,h,f,s])=>{X.fillStyle=f;X.fillRect(0,y,540,h);X.strokeStyle=s;X.strokeRect(0,y,540,h);txt(X,l,8,y+h/2+4,ink,11,'left','600')});
  if(g===1)for(let x=30;x<540;x+=90){X.fillStyle='#fff';X.fillRect(x,60,14,22);X.strokeStyle='#2f6fb0';X.strokeRect(x,60,14,22)}
  for(let x=40;x<540;x+=60){dot(X,x,181,6,'#5b4fa8')}txt(X,'PBP',8,185,'#5b4fa8',10,'left','700');txt(X,'wnętrze komórki',8,225,mu,11);
  const col=[C.O,C.P,C.B,C.T][d];let reach=0,kill=0,blocked=0;
  P.forEach(p=>{if(p.dead){p.dead+=dt;return}if(!p.stop)p.y+=p.v*dt;
   const gate=(yy)=>p.y>yy;
   if(d===2){if(g===1&&gate(58)){p.stop=1;p.y=60;kill++}else if(g===0&&gate(56)){p.stop=1;p.y=56;blocked++}}
   else if(g===1&&gate(56)){const inPor=((p.x-30)%90)<14&&((p.x-30)%90)>=0;if(d===1||!inPor){p.stop=1;p.y=56;blocked++}}
   if(g===1&&d!==1&&d!==2&&b&&p.y>84&&p.y<120&&!p.stop){p.dead=.01}
   if(g===0&&d===3&&gate(168)){p.stop=1;p.y=168;blocked++}
   if(p.y>=176&&!p.stop){p.stop=1;p.y=178;reach++}
   if(p.y>300)p.y=-10;dot(X,p.x,p.y,5,p.dead?'#bbb':col)});
  if(P.every(p=>p.stop||p.dead)&&P.length)setTimeout(()=>{},0);
  const txtR=()=>{if(d===2)return g===1?['Kolistyna działa','Wiąże LPS i rozrywa błonę zewnętrzną – działa tylko na Gram-ujemne. Gram-dodatnie nie mają LPS, więc są naturalnie oporne.']:['Kolistyna nie działa','Bakterie Gram-dodatnie nie mają błony zewnętrznej z LPS – kolistyna nie ma punktu uchwytu.'];
   if(d===1)return g===0?['Wankomycyna dociera','Duża cząsteczka przechodzi przez porowatą warstwę mureiny i wiąże D-Ala-D-Ala – działa na Gram-dodatnie (MRSA, enterokoki).']:['Wankomycyna zatrzymana','Cząsteczka jest zbyt duża, by przejść przez poryny błony zewnętrznej – bakterie Gram-ujemne są naturalnie oporne.'];
   if(d===3)return g===0?['Aztreonam nie działa','Aztreonam wiąże PBP3 bakterii Gram-ujemnych; Gram-dodatnie nie mają odpowiedniego celu – naturalna oporność.']:b?['Aztreonam przechodzi','Przechodzi przez poryny; jest stabilny wobec metalo-β-laktamaz, ale ESBL i AmpC mogą go rozkładać.']:['Aztreonam dociera do PBP','Monobaktam działa tylko na tlenowe bakterie Gram-ujemne.'];
   return g===0?(b?['Penicylinaza rozkłada lek na zewnątrz','Gronkowce wydzielają penicylinazę na zewnątrz komórki – dlatego ok. 90% S. aureus jest opornych na penicylinę (leczymy kloksacyliną).']:['Penicylina dociera do PBP','Mureina Gram-dodatnich nie jest barierą – β-laktam łatwo dociera do PBP i hamuje syntezę ściany.']):b?['β-laktamaza w periplazmie','Lek przechodzi przez poryny, ale w przestrzeni periplazmatycznej czeka β-laktamaza – cząsteczki są rozkładane, zanim dotrą do PBP.']:['Tylko przez poryny','U Gram-ujemnych β-laktam musi przejść przez poryny; penicylina G przechodzi słabo, aminopenicyliny i nowsze cefalosporyny – lepiej.']};
  const [r,t]=txtR();el.querySelector('#wR').textContent=r;el.querySelector('#wT').textContent=t;
  if(P.every(p=>p.stop||p.dead>2))reset()})}};

/* ---------- 3. Biofilm ---------- */
W.m_biofilm={t:'Biofilm: dlaczego antybiotyk nie wystarcza',f(el){
 el.innerHTML=`<div class="row fzb"><button class="pri" id="bfA">Podaj antybiotyk</button><button class="sec" id="bfR">Od nowa</button></div><p class="big" id="bfR2"></p><p class="note" id="bfT"></p>`;
 const X=cv(el,540,240),ink=css('--ink'),mu=css('--mute');let t=0,ab=0,run=1,B=[];
 const init=()=>{t=0;ab=0;run=1;B=[];for(let i=0;i<30;i++)B.push({x:Math.random()*540,y:20+Math.random()*120,vx:(Math.random()-.5)*40,vy:20+Math.random()*20,s:0,alive:1,bio:0})};init();
 el.querySelector('#bfA').onclick=()=>{if(t<14){const d=14-t;t=14;B.forEach(b=>{if(b.s&&b.bio)return});for(let i=0;i<60;i++){const cx=Math.random()<.5?170:390;B.push({x:cx+(Math.random()-.5)*150,y:205-Math.random()*70,vx:0,vy:0,s:1,alive:1,bio:1})}}ab=.01};el.querySelector('#bfR').onclick=init;
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,240);X.fillStyle='#e9ecee';X.fillRect(0,210,540,30);txt(X,'powierzchnia cewnika / protezy',8,230,mu,11);
  const stage=t<4?'przyleganie':t<9?'mikrokolonie':t<16?'dojrzały biofilm z macierzą':'uwalnianie komórek';
  if(t>6){X.fillStyle='rgba(232,163,61,.18)';X.beginPath();X.moveTo(80,210);X.quadraticCurveTo(160,120-Math.min(40,(t-6)*5),260,210);X.moveTo(300,210);X.quadraticCurveTo(390,110-Math.min(40,(t-6)*5),480,210);X.fill()}
  B.forEach((b,i)=>{if(!b.alive){dot(X,b.x,b.y,3,'#ccc');return}
   if(!b.s){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<0||b.x>540)b.vx*=-1;if(b.y>202){b.y=202;b.s=1;b.bio=(b.x>80&&b.x<260)||(b.x>300&&b.x<480)}}
   if(b.s&&b.bio&&t>4&&B.length<140&&Math.random()<dt*.25){const cx=b.x<280?170:390;B.push({x:cx+(Math.random()-.5)*150*Math.min(1,(t-4)/10),y:205-Math.random()*Math.min(70,(t-4)*8),vx:0,vy:0,s:1,alive:1,bio:1})}
   if(t>16&&b.bio&&Math.random()<dt*.02){b.s=0;b.bio=0;b.vy=-30;b.vx=(Math.random()-.5)*40}
   if(ab){if(!b.bio&&Math.random()<dt*1.5)b.alive=0;if(b.bio&&Math.random()<dt*.02)b.alive=0}
   X.fillStyle=b.bio?C.O:C.T;X.beginPath();X.ellipse(b.x,b.y,5,3,i,0,6.283);X.fill()});
  if(ab)ab+=dt;const al=B.filter(b=>b.alive),bio=al.filter(b=>b.bio).length,pl=al.length-bio;
  el.querySelector('#bfR2').textContent=ab?`Przeżyło: ${bio} komórek w biofilmie, ${pl} wolnych`:`Etap: ${stage}`;
  el.querySelector('#bfT').textContent=ab?'Antybiotyk szybko zabija wolne (planktoniczne) bakterie, ale w biofilmie większość przeżywa: macierz spowalnia wnikanie leku, komórki w głębi dzielą się wolno, są persystery. Po odstawieniu leku biofilm znów uwalnia bakterie – stąd nawroty. Zakażenie implantu zwykle leczy się jego usunięciem.':'Niebieskie – bakterie wolne, pomarańczowe – w biofilmie. Bakterie przylegają do powierzchni, tworzą mikrokolonie, otaczają się macierzą (quorum sensing włącza geny biofilmu), a potem uwalniają komórki, które zasiedlają nowe miejsca.'})}};

/* ---------- 4. Barwienie Grama i Ziehla–Neelsena ---------- */
W.m_gram={t:'Barwienie metodą Grama i Ziehla–Neelsena krok po kroku',f(el){
 el.innerHTML=btns('gm',['metoda Grama','metoda Ziehla–Neelsena'])+btns('gs',['1','2','3','4'],0)+btns('ge',['prawidłowo','za długie odbarwianie'])+`<p class="big" id="gR"></p><p class="note" id="gT"></p>`;
 const X=cv(el,540,240),ink=css('--ink');let m=0,s=0,e=0;
 const cells=[];for(let i=0;i<26;i++)cells.push({x:30+Math.random()*480,y:30+Math.random()*180,k:i%2,a:Math.random()*3});
 const S=[[['fiolet krystaliczny','Wszystkie komórki barwią się na fioletowo.'],['płyn Lugola','Jod tworzy z fioletem duży kompleks – barwnik jest „utrwalony”.'],['alkohol (odbarwianie)','Gram-dodatnie zatrzymują fiolet (gruba mureina), Gram-ujemne tracą barwnik i są bezbarwne.'],['safranina (fuksyna)','Odbarwione Gram-ujemne dobarwiają się na różowo; Gram-dodatnie pozostają fioletowe.']],
  [['karbolfuksyna na gorąco','Czerwony barwnik wnika przez woskową ścianę – barwią się wszystkie komórki.'],['spłukanie i ostudzenie','Barwnik zostaje zamknięty w lipidach ściany prątków.'],['kwaśny alkohol','Kwasooporne prątki nie oddają barwnika, inne bakterie i komórki się odbarwiają.'],['błękit metylenowy','Tło i bakterie niekwasooporne barwią się na niebiesko; prątki pozostają czerwone.']]];
 const colr=(c)=>{if(m===0){if(s<2)return C.P;if(c.k===0)return e?(s===2?'#e9dff7':'#f2a7b8'):C.P;return s===2?'#f1f1f1':'#e0577a'}
  if(s<2)return '#d1344a';if(c.k===0)return '#d1344a';return s===2?'#f3e4e6':'#3b6fb8'};
 const draw=()=>{X.clearRect(0,0,540,240);X.fillStyle=m===1&&s===3?'#dbe9f8':'#fafafa';X.fillRect(0,0,540,240);
  cells.forEach(c=>{X.fillStyle=colr(c);X.save();X.translate(c.x,c.y);X.rotate(c.a);X.beginPath();
   if(m===0){if(c.k===0){for(let j=0;j<3;j++){X.moveTo(j*9+5,0);X.arc(j*9,0,5,0,6.283)}}else{X.ellipse(0,0,10,4,0,0,6.283)}}
   else{if(c.k===0){X.ellipse(0,0,13,2.4,0,0,6.283)}else{X.arc(0,0,5,0,6.283)}}X.fill();X.restore()});
  const [n,t]=S[m][s];el.querySelector('#gR').textContent=`Etap ${s+1}: ${n}`;
  el.querySelector('#gT').textContent=t+(m===0?(e&&s>=2?' Uwaga: zbyt długie odbarwianie wypłukało fiolet także z części Gram-dodatnich – wynik fałszywie Gram-ujemny.':' Ziarniaki w łańcuszkach – Gram-dodatnie, pałeczki – Gram-ujemne.'):' Długie, cienkie pałeczki – prątki; okrągłe – inne bakterie.')};
 pick(el,'gm',i=>{m=i;draw()});pick(el,'gs',i=>{s=i;draw()});pick(el,'ge',i=>{e=i;draw()});draw()}};

/* ---------- 5. Zapotrzebowanie na tlen ---------- */
W.m_o2={t:'Gdzie wyrośnie bakteria w probówce z tioglikolanem?',f(el){
 const O=[['P. aeruginosa','bezwzględny tlenowiec','Rośnie tylko tam, gdzie jest tlen – przy powierzchni, tworzy kożuch. Tlen jest ostatecznym akceptorem elektronów.',y=>Math.exp(-y*10)],
  ['E. coli','względny beztlenowiec','Rośnie w całej objętości, najgęściej przy powierzchni – z tlenem zyskuje więcej energii (oddychanie), bez tlenu fermentuje.',y=>.35+.65*Math.exp(-y*4)],
  ['Campylobacter','mikroaerofil','Rośnie w wąskiej strefie kilka milimetrów pod powierzchnią – potrzebuje ok. 5% O₂, a pełne stężenie tlenu jest dla niego toksyczne.',y=>Math.exp(-Math.pow((y-.15)/.06,2))],
  ['Lactobacillus','beztlenowiec aerotolerancyjny','Rośnie równomiernie – toleruje tlen, ale z niego nie korzysta (fermentacja).',y=>.6],
  ['Bacteroides','bezwzględny beztlenowiec','Rośnie tylko na dnie – brak katalazy i dysmutazy ponadtlenkowej, reaktywne formy tlenu są dla niego zabójcze.',y=>1/(1+Math.exp(-(y-.7)*18))]];
 el.innerHTML=btns('o2',O.map(o=>o[0]))+`<p class="big" id="o2R"></p><p class="note" id="o2T"></p>`;
 const X=cv(el,540,260),ink=css('--ink'),mu=css('--mute');let k=0;
 const draw=()=>{const o=O[k];X.clearRect(0,0,540,260);const x0=200,w=70,y0=30,h=200;
  X.strokeStyle=ink;X.lineWidth=2;X.beginPath();X.moveTo(x0,y0);X.lineTo(x0,y0+h);X.arc(x0+w/2,y0+h,w/2,3.14,0,true);X.lineTo(x0+w,y0);X.stroke();
  for(let i=0;i<220;i++){const yy=Math.random();if(Math.random()<o[3](yy)){dot(X,x0+6+Math.random()*(w-12),y0+6+yy*(h+20),2.2,C.O)}}
  const g=X.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'rgba(47,111,176,.35)');g.addColorStop(.35,'rgba(47,111,176,0)');X.fillStyle=g;X.fillRect(x0+300,y0,24,h);X.strokeStyle=mu;X.strokeRect(x0+300,y0,24,h);
  txt(X,'O₂',x0+312,y0-6,mu,11,'center');txt(X,'dużo',x0+330,y0+12,mu,10);txt(X,'brak',x0+330,y0+h,mu,10);
  el.querySelector('#o2R').textContent=o[0]+' – '+o[1];el.querySelector('#o2T').textContent=o[2]};
 pick(el,'o2',i=>{k=i;draw()});draw()}};

/* ---------- 6. Posiew redukcyjny ---------- */
W.m_streak={t:'Posiew redukcyjny w 4 taktach',f(el){
 el.innerHTML=btns('sm',['hodowla czysta','hodowla mieszana'])+btns('sf',['ezę wyżarzam między taktami','nie wyżarzam ezy'])+`<div class="row fzb"><button class="pri" id="stG">Posiej i inkubuj</button></div><p class="big" id="stR"></p><p class="note" id="stT"></p>`;
 const X=cv(el,540,300),ink=css('--ink'),mu=css('--mute');let mix=0,fl=0,t=-1,col=[];
 pick(el,'sm',i=>{mix=i;t=-1;draw(0)});pick(el,'sf',i=>{fl=i;t=-1;draw(0)});
 const cx=270,cy=150,R=130;
 const zone=(q,u)=>{/* punkty ścieżki w ćwiartce q, u∈[0,1] */const a0=[-2.6,-1.0,.6,2.2][q];const a=a0+(Math.sin(u*28)*.32);const r=R*(.25+.65*u);return [cx+Math.cos(a+u*.9)*r*.92,cy+Math.sin(a+u*.9)*r*.92]};
 const make=()=>{col=[];const N=fl?[600,500,420,360]:[600,90,16,4];for(let q=0;q<4;q++)for(let i=0;i<N[q];i++){const u=Math.random();const [x,y]=zone(q,u);col.push({x:x+(Math.random()-.5)*10,y:y+(Math.random()-.5)*10,q,k:mix&&Math.random()<.35?1:0})}};
 const draw=(p)=>{X.clearRect(0,0,540,300);X.fillStyle='#f6d9d4';X.beginPath();X.arc(cx,cy,R+8,0,6.283);X.fill();X.strokeStyle='#c0675a';X.stroke();
  for(let q=0;q<4;q++){const pts=[];for(let u=0;u<=1;u+=.01)pts.push(zone(q,u));line(X,pts,'rgba(0,0,0,.12)',1)}
  ['1','2','3','4'].forEach((n,q)=>{const [x,y]=zone(q,1.05);txt(X,n,x,y,ink,13,'center','700')});
  col.forEach(c=>{if(p<=0)return;const r=Math.min(4.5,p*4.5)*(c.q===3||!fl&&c.q===2?1.3:1);dot(X,c.x,c.y,r,c.k?'#f2f2f2':'#f3e39b');if(c.k){X.strokeStyle='#999';X.beginPath();X.arc(c.x,c.y,r,0,6.283);X.stroke()}})};
 el.querySelector('#stG').onclick=()=>{make();t=0};
 loop(el,dt=>{if(t<0){el.querySelector('#stR').textContent='Naciśnij „Posiej i inkubuj”';el.querySelector('#stT').textContent='Materiał rozprowadza się ezą na 1. ćwiartce, a potem przeciąga z poprzedniego taktu na kolejne ćwiartki.';return}t=Math.min(1,t+dt*.5);draw(t);
  if(t>=1){const iso=fl?'Brak pojedynczych kolonii – bez wyżarzania eza przenosiła za dużo bakterii i w każdym takcie wyrósł zwarty nalot.':mix?'W 4. takcie widać pojedyncze kolonie dwóch rodzajów (żółtawe i białe) – każdą można przesiać osobno i uzyskać czyste hodowle.':'W 3.–4. takcie wyrosły pojedyncze kolonie – z każdej można uzyskać czystą hodowlę.';
   el.querySelector('#stR').textContent='Po 18–24 h inkubacji w 35–37°C';el.querySelector('#stT').textContent=iso+' Liczba bakterii maleje z każdym taktem: 4 < 3 < 2 < 1.'}})}};

/* ---------- 7. Krzywa wzrostu ---------- */
W.m_growth={t:'Krzywa wzrostu bakterii i działanie antybiotyku',f(el){
 el.innerHTML=slider('grG','czas generacji',15,120,20,5,' min')+btns('grA',['bez antybiotyku','antybiotyk bakteriobójczy (β-laktam)','antybiotyk bakteriostatyczny'])+slider('grT','podanie antybiotyku po',1,10,3,.5,' h')+`<p class="big" id="grR"></p><p class="note" id="grN"></p>`;
 const X=cv(el,540,270),ink=css('--ink'),mu=css('--mute');let ab=0;pick(el,'grA',i=>{ab=i;draw()});
 const draw=()=>{const g=val(el,'grG',' min')/60,ta=val(el,'grT',' h');X.clearRect(0,0,540,270);const px=t=>50+t*20.5,py=l=>240-(l-2)*20;
  axes(X,50,240,540,10,'czas (h)','log₁₀ CFU/ml',mu);for(let t=0;t<=24;t+=4)txt(X,t,px(t),256,mu,10,'center');for(let l=3;l<=12;l+=3)txt(X,l,44,py(l)+4,mu,10,'right');
  const lag=1.5,max=9.5,sim=a=>{const pts=[];let L=5;for(let t=0;t<=24;t+=.05){let r=t<lag?0:Math.LN2/g/Math.LN10;r*=Math.max(0,1-(L-5)/(max-5));if(L>=max-.02&&t>12)r=-.03;
    if(a&&t>=ta){if(a===1)r=t-ta<6?-1.1*(L>4.5?1:.35):-.05;else r=Math.min(r,0)*0+(-.02)}L=Math.max(0,L+r*.05);pts.push([px(t),py(L)])}return pts};
  line(X,sim(0),ab?C.Gl:C.T,ab?1.5:2.4);if(ab){line(X,sim(ab),ab===1?C.R:C.O,2.4);line(X,[[px(ta),20],[px(ta),240]],mu,1,[4,4]);txt(X,'antybiotyk',px(ta)+4,30,mu,10)}
  if(!ab){txt(X,'zastój',px(.3),py(5)-8,mu,10);txt(X,'faza logarytmiczna',px(3.2),py(7),C.T,10);txt(X,'stacjonarna',px(14),py(9.6)-8,mu,10);txt(X,'zamierania',px(20.5),py(9.2)-8,mu,10)}
  const tl=lag+(Math.log2(Math.pow(10,max-5))*g);el.querySelector('#grR').textContent=`Z 10⁵ do ok. 10⁹·⁵ CFU/ml w ok. ${tl.toFixed(1)} h`;
  el.querySelector('#grN').textContent=ab===1?'β-laktam zabija bakterie aktywnie syntetyzujące ścianę – najskuteczniej w fazie logarytmicznej. Liczba żywych komórek szybko spada (działanie bójcze ≥ 99,9%).':ab===2?'Lek bakteriostatyczny zatrzymuje namnażanie – liczba komórek przestaje rosnąć, ale bakterie żyją. Resztę pracy wykonuje układ odpornościowy (dlatego w neutropenii i IZW preferuje się leki bójcze).':'Przy czasie generacji 20 min jedna komórka po 10 h daje ok. 10⁹ potomków – dlatego materiał trzeba szybko dostarczyć do laboratorium lub schłodzić.'};
 ['grG','grT'].forEach(i=>el.querySelector('#'+i).oninput=draw);draw()}};

/* ---------- 8. Serologia ---------- */
W.m_serol={t:'Przeciwciała w czasie: jak czytać serologię',f(el){
 el.innerHTML=slider('seD','czas od zakażenia',0,180,10,1,' dni')+btns('seM',['pierwsze zakażenie','ponowny kontakt (odpowiedź wtórna)'])+`<p class="big" id="seR"></p><p class="note" id="seT"></p>`;
 const X=cv(el,540,260),ink=css('--ink'),mu=css('--mute');let sec=0;pick(el,'seM',i=>{sec=i;draw()});
 const ag=t=>sec?0:Math.exp(-Math.pow((t-6)/5,2));
 const igm=t=>sec?.15*Math.exp(-Math.pow((t-8)/6,2)):(t<5?0:Math.min(1,(t-5)/6)*Math.exp(-Math.max(0,t-20)/25));
 const igg=t=>sec?(t<2?.35:Math.min(1,.35+(t-2)/6)*(.85+.15*Math.exp(-t/90))):(t<10?0:Math.min(.85,(t-10)/25*.85));
 const av=t=>sec?.9:Math.min(.9,.15+t/120);
 const draw=()=>{const d=val(el,'seD',' dni');X.clearRect(0,0,540,260);const px=t=>50+t*2.6,py=v=>220-v*180;
  axes(X,50,220,530,20,'dni','poziom',mu);for(let t=0;t<=180;t+=30)txt(X,t,px(t),236,mu,10,'center');
  const cur=(f,c,l,w)=>{const p=[];for(let t=0;t<=180;t+=1)p.push([px(t),py(f(t))]);line(X,p,c,w||2.4);};
  cur(ag,C.G,'',1.6);cur(igm,C.R);cur(igg,C.T);txt(X,'antygen / RNA',px(2),py(1.02),C.G,10,'left');txt(X,'IgM',px(18),py(igm(18))-8,C.R,11,'left','700');txt(X,'IgG',px(120),py(igg(120))-8,C.T,11,'left','700');
  line(X,[[px(d),20],[px(d),220]],ink,1,[4,4]);dot(X,px(d),py(igm(d)),5,C.R);dot(X,px(d),py(igg(d)),5,C.T);
  const M=igm(d)>.15,G=igg(d)>.15,A=av(d);let r,t;
  if(sec){r='IgG szybko rośnie, IgM prawie brak';t='Odpowiedź wtórna (reinfekcja, reaktywacja, dawka przypominająca) daje szybki wzrost IgG o wysokiej awidności; IgM zwykle nie pojawiają się lub są niskie.'}
  else if(!M&&!G){r=d<5?'Okienko serologiczne':'Brak przeciwciał';t=d<5?'Przeciwciał jeszcze nie ma, ale drobnoustrój jest – wykryją go tylko testy bezpośrednie (PCR, antygen). Przy podejrzeniu świeżego zakażenia powtórz badanie po 2–3 tygodniach.':'Brak przeciwciał.'}
  else if(M&&!G){r='IgM (+), IgG (−): wczesne zakażenie';t='Obecność samych IgM przemawia za świeżym zakażeniem – ale może być wynikiem fałszywie dodatnim; potwierdza się serokonwersją IgG w drugiej próbce.'}
  else if(M&&G){r=`IgM (+), IgG (+), awidność ${A<.4?'niska':A<.6?'pośrednia':'wysoka'}`;t=A<.4?'Niska awidność IgG oznacza zakażenie w ostatnich miesiącach (kluczowe w ciąży: CMV, toksoplazmoza).':'Wysoka awidność wskazuje, że zakażenie nastąpiło dawniej – IgM mogą utrzymywać się długo.'}
  else{r='IgM (−), IgG (+): zakażenie przebyte lub odporność';t='Same IgG świadczą o przebytym zakażeniu albo szczepieniu. Świeże zakażenie wykazałby dopiero ≥ 4-krotny wzrost miana w surowicach parzystych.'}
  el.querySelector('#seR').textContent=r;el.querySelector('#seT').textContent=t};
 el.querySelector('#seD').oninput=draw;draw()}};

/* ---------- 9. Real-time PCR ---------- */
W.m_pcr={t:'Real-time PCR: liczba kopii a cykl progowy (Ct)',f(el){
 el.innerHTML=slider('pcN','kopie w próbce (log₁₀)',1,8,5,.5)+`<div class="row fzb"><button class="pri" id="pcG">Uruchom 40 cykli</button></div><p class="big" id="pcR"></p><p class="note" id="pcT"></p>`;
 const X=cv(el,540,260),ink=css('--ink'),mu=css('--mute');let c=40;
 const curve=(lg,n)=>{const ct=38-3.32*lg;return 1/(1+Math.exp(-(n-ct-2)/1.6))};
 el.querySelector('#pcG').onclick=()=>{c=0};el.querySelector('#pcN').oninput=()=>{c=40};
 loop(el,dt=>{const lg=val(el,'pcN','',v=>'10^'+v);if(c<40)c=Math.min(40,c+dt*8);X.clearRect(0,0,540,260);const px=n=>50+n*12,py=v=>220-v*190;
  axes(X,50,220,540,20,'cykl','fluorescencja',mu);for(let n=0;n<=40;n+=5)txt(X,n,px(n),236,mu,10,'center');
  const th=.12;line(X,[[px(0),py(th)],[px(40),py(th)]],C.O,1.2,[5,4]);txt(X,'próg',px(40)-4,py(th)-5,C.O,10,'right');
  [2,4,6,8].forEach(l=>{const p=[];for(let n=0;n<=40;n+=.25)p.push([px(n),py(curve(l,n))]);line(X,p,C.Gl,1)});
  const p=[];for(let n=0;n<=c;n+=.25)p.push([px(n),py(curve(lg,n))]);line(X,p,C.T,2.6);line(X,[[px(0),py(.01)],[px(c),py(.01)]],C.G,1.2);
  const ct=38-3.32*lg+2-1.6*Math.log(1/th-1);if(c>=ct){dot(X,px(ct),py(th),5,C.R);txt(X,'Ct '+ct.toFixed(1),px(ct)+6,py(th)+16,C.R,11,'left','700')}
  el.querySelector('#pcR').textContent=c<40?`Cykl ${c.toFixed(0)}`:`Ct ≈ ${ct.toFixed(1)} przy 10^${lg} kopii`;
  el.querySelector('#pcT').textContent='W każdym cyklu liczba kopii prawie się podwaja. Im więcej materiału w próbce, tym wcześniej fluorescencja przekracza próg – 10 razy więcej kopii to ok. 3,3 cyklu mniej. Szara linia – kontrola ujemna (brak amplifikacji). Bardzo wysokie Ct (> 35) oznacza małą ilość materiału i wymaga ostrożnej interpretacji.'})}};

/* ---------- 10. Horyzontalny transfer genów ---------- */
W.m_hgt={t:'Transformacja, transdukcja i koniugacja',f(el){
 const M=[['transformacja','Bakteria w stanie kompetencji pobiera wolny fragment DNA z rozpadłej komórki i wbudowuje go przez rekombinację. Tak pneumokoki i meningokoki tworzą mozaikowe geny PBP (oporność na penicylinę).'],
  ['transdukcja','Bakteriofag namnażając się w dawcy przypadkowo pakuje fragment DNA bakterii, a potem wstrzykuje go biorcy. Działa między bakteriami tego samego gatunku (receptor faga).'],
  ['koniugacja','Dawca łączy się z biorcą pilusem płciowym i przekazuje kopię plazmidu. Najważniejsza droga szerzenia genów oporności w szpitalach (ESBL, KPC, NDM), także między różnymi gatunkami.']];
 el.innerHTML=btns('hg',M.map(m=>m[0]))+`<p class="big" id="hgR"></p><p class="note" id="hgT"></p>`;
 const X=cv(el,540,240),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'hg',i=>{k=i;t=0});
 const cell=(x,y,lab,gene,pl)=>{X.fillStyle='#d8e8f8';X.strokeStyle=C.T;X.lineWidth=2;X.beginPath();X.ellipse(x,y,80,46,0,0,6.283);X.fill();X.stroke();X.strokeStyle=C.G;X.lineWidth=1.5;X.beginPath();X.ellipse(x,y,40,20,0,0,6.283);X.stroke();
  if(gene){X.strokeStyle=C.R;X.lineWidth=5;X.beginPath();X.ellipse(x,y,40,20,0,-.5,.2);X.stroke()}if(pl){X.strokeStyle=C.O;X.lineWidth=3;X.beginPath();X.arc(x+52,y+14,10,0,6.283);X.stroke()}txt(X,lab,x,y+64,ink,11,'center','600')};
 loop(el,dt=>{t=(t+dt)%8;X.clearRect(0,0,540,240);const p=Math.min(1,t/5);
  if(k===0){X.strokeStyle=C.G;X.setLineDash([4,4]);X.beginPath();X.ellipse(110,100,80,46,0,0,6.283);X.stroke();X.setLineDash([]);txt(X,'komórka rozpadnięta',110,170,mu,11,'center');
   const x=110+p*300,y=100-Math.sin(p*3.14)*40;X.strokeStyle=C.R;X.lineWidth=5;X.beginPath();X.moveTo(x-14,y);X.lineTo(x+14,y);X.stroke();cell(420,100,'biorca (kompetentny)',t>5,0)}
  else if(k===1){cell(110,110,'dawca',1,0);cell(420,110,'biorca',t>5.5,0);const x=150+p*240,y=40-Math.sin(p*3.14)*20;
   X.fillStyle=C.P;X.beginPath();X.moveTo(x,y-14);X.lineTo(x+12,y-6);X.lineTo(x+12,y+8);X.lineTo(x,y+16);X.lineTo(x-12,y+8);X.lineTo(x-12,y-6);X.closePath();X.fill();line(X,[[x,y+16],[x,y+36]],C.P,3);X.strokeStyle=C.R;X.lineWidth=3;X.beginPath();X.moveTo(x-5,y);X.lineTo(x+5,y);X.stroke();txt(X,'fag z genem bakterii',x,y-22,C.P,10,'center')}
  else{cell(140,110,'dawca F⁺ (plazmid)',0,1);cell(400,110,t>5?'biorca – teraz też F⁺':'biorca F⁻',0,t>5);line(X,[[220,110],[320,110]],C.O,4);txt(X,'pilus płciowy',270,98,C.O,10,'center');
   if(t<5){const x=220+p*100;X.strokeStyle=C.O;X.lineWidth=3;X.beginPath();X.arc(x,110,6,0,6.283);X.stroke()}}
  el.querySelector('#hgR').textContent=M[k][0][0].toUpperCase()+M[k][0].slice(1);el.querySelector('#hgT').textContent=M[k][1]})}};

/* ---------- 11. Bakteriofag: cykl lityczny i lizogenny ---------- */
W.m_phage={t:'Bakteriofag: cykl lityczny, lizogenny i konwersja lizogenna',f(el){
 const S=[['adsorpcja','Fag przyłącza się do receptora na powierzchni bakterii.'],['wstrzyknięcie DNA','Kapsyd zostaje na zewnątrz, DNA faga wnika do komórki.'],['decyzja','Teraz fag „wybiera”: cykl lityczny (namnażanie) albo lizogenny (wbudowanie do chromosomu).']];
 const LY=[['synteza i składanie','Komórka produkuje DNA i białka faga, powstają setki nowych cząstek.'],['liza','Komórka pęka, nowe fagi zakażają kolejne bakterie.']];
 const LG=[['profag','DNA faga wbudowuje się w chromosom i replikuje razem z bakterią.'],['konwersja lizogenna','Geny profaga ulegają ekspresji – np. C. diphtheriae z fagiem β wytwarza toksynę błoniczą, V. cholerae z CTXφ – toksynę cholery, EHEC – toksyny Shiga.']];
 el.innerHTML=btns('phM',['cykl lityczny','cykl lizogenny'])+`<div class="row fzb"><button class="pri" id="phN">Dalej</button><button class="sec" id="phR">Od początku</button></div><p class="big" id="phT"></p><p class="note" id="phD"></p>`;
 const X=cv(el,540,240),ink=css('--ink'),mu=css('--mute');let m=0,s=0;pick(el,'phM',i=>{m=i;s=0;draw()});
 el.querySelector('#phN').onclick=()=>{s=Math.min(4,s+1);draw()};el.querySelector('#phR').onclick=()=>{s=0;draw()};
 const phage=(x,y,sc=1)=>{X.fillStyle=C.P;X.beginPath();for(let i=0;i<6;i++){const a=i*1.047;X.lineTo(x+Math.cos(a)*10*sc,y-14*sc+Math.sin(a)*10*sc)}X.fill();line(X,[[x,y-4*sc],[x,y+14*sc]],C.P,3*sc);line(X,[[x-8*sc,y+20*sc],[x,y+14*sc],[x+8*sc,y+20*sc]],C.P,1.5*sc)};
 const draw=()=>{X.clearRect(0,0,540,240);const lysed=m===0&&s===4;
  if(!lysed){X.fillStyle='#d8e8f8';X.strokeStyle=C.T;X.lineWidth=2;X.beginPath();X.ellipse(270,130,150,70,0,0,6.283);X.fill();X.stroke()}
  X.strokeStyle=C.G;X.lineWidth=2;if(!lysed){X.beginPath();X.ellipse(270,130,70,30,0,0,6.283);X.stroke()}
  if(s<=1)phage(270,s===0?34:40);if(s>=1&&!(m===1&&s>=3)&&!lysed){X.strokeStyle=C.R;X.lineWidth=3;X.beginPath();X.arc(250,110,12,0,6.283);X.stroke()}
  if(m===0&&s===3)for(let i=0;i<12;i++)phage(170+(i%6)*40,110+Math.floor(i/6)*40,.7);
  if(lysed){for(let i=0;i<12;i++)phage(60+i*38,60+Math.sin(i)*50+60,.7);txt(X,'liza komórki',270,220,C.R,12,'center','700')}
  if(m===1&&s>=3){X.strokeStyle=C.R;X.lineWidth=6;X.beginPath();X.ellipse(270,130,70,30,0,-.6,.1);X.stroke();txt(X,'profag',340,118,C.R,11,'left','700')}
  if(m===1&&s===4){for(let i=0;i<8;i++)dot(X,300+Math.cos(i)*110,130+Math.sin(i)*55,5,C.O);txt(X,'toksyna',420,70,C.O,11,'left','700')}
  const st=s<3?S[s]:(m?LG:LY)[s-3];el.querySelector('#phT').textContent=`${s+1}. ${st[0]}`;el.querySelector('#phD').textContent=st[1]};draw()}};

/* ---------- 12. Toksyny ---------- */
W.m_tox={t:'Jak działają toksyny bakteryjne',f(el){
 const T=[['toksyna cholery','ab','Gsα','↑ cAMP → kanał CFTR wydziela Cl⁻ i wodę → biegunka jak woda ryżowa','V. cholerae (podobnie LT u ETEC; toksyna krztuścowa – Giα, też ↑ cAMP)'],
  ['toksyna błonicza','ab','EF-2','ADP-rybozylacja czynnika elongacji 2 → zahamowanie syntezy białek → śmierć komórki, zapalenie mięśnia sercowego','C. diphtheriae (profag β; podobnie egzotoksyna A P. aeruginosa)'],
  ['toksyna Shiga','ab','28S rRNA','usunięcie adeniny z rRNA → zatrzymanie translacji → śmierć komórek śródbłonka nerek → HUS','S. dysenteriae, EHEC (werotoksyny Stx1, Stx2)'],
  ['toksyna tężcowa','syn','synaptobrewina','neuron hamujący nie uwalnia GABA i glicyny → stałe pobudzenie motoneuronów → porażenie spastyczne','C. tetani – toksyna wędruje wstecznie do rdzenia'],
  ['toksyna botulinowa','syn','SNARE','zakończenie ruchowe nie uwalnia acetylocholiny → porażenie wiotkie','C. botulinum – działa w złączu nerwowo-mięśniowym'],
  ['superantygen','sag','MHC II + Vβ','łączy komórkę prezentującą z limfocytem T poza rowkiem → aktywacja do 20% limfocytów → burza cytokin, wstrząs','TSST-1 i enterotoksyny S. aureus, toksyny pirogenne S. pyogenes'],
  ['endotoksyna (LPS)','lps','TLR4','lipid A → TLR4 makrofaga → TNF-α, IL-1, IL-6 → gorączka, wstrząs, DIC','składnik błony zewnętrznej bakterii Gram-ujemnych']];
 el.innerHTML=btns('tx',T.map(t=>t[0]))+`<p class="big" id="txR"></p><p class="note" id="txT"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'tx',i=>{k=i;t=0});
 loop(el,dt=>{t=(t+dt)%6;const p=Math.min(1,t/3);const o=T[k];X.clearRect(0,0,540,250);
  if(o[1]==='ab'){X.fillStyle='#fdf3ef';X.fillRect(0,90,540,160);line(X,[[0,90],[540,90]],C.R,3);txt(X,'komórka gospodarza',10,240,mu,11);
   const y=20+p*70;X.fillStyle=C.T;for(let i=0;i<5;i++){X.beginPath();X.arc(250+i*10,y,6,0,6.283);X.fill()}txt(X,'B (wiąże receptor)',306,y+4,C.T,10);
   const ya=p<1?y-16:90+Math.min(100,(t-3)*60);dot(X,270,ya,9,C.R);txt(X,'A (enzym)',256,ya+4,C.R,10,'right','700');
   X.fillStyle=C.Y;X.fillRect(230,196,80,26);txt(X,o[2],270,214,ink,11,'center','700');if(t>4.6){line(X,[[310,209],[360,209]],C.R,2);txt(X,'✕ '+(k===0?'stale aktywne':'zablokowane'),364,213,C.R,11,'left','700')}}
  else if(o[1]==='syn'){X.fillStyle='#e5e1f7';X.fillRect(150,20,240,90);txt(X,k===3?'neuron hamujący (rdzeń)':'zakończenie nerwu ruchowego',270,40,ink,11,'center','600');
   for(let i=0;i<5;i++){X.fillStyle='#fff';X.strokeStyle=C.P;X.beginPath();X.arc(190+i*40,80,12,0,6.283);X.fill();X.stroke();for(let j=0;j<3;j++)dot(X,186+i*40+j*4,80,2,C.P)}
   X.fillStyle=k===3?'#dcefd3':'#f5c9c3';X.fillRect(150,150,240,80);txt(X,k===3?'motoneuron α':'mięsień',270,200,ink,11,'center','600');
   const cut=t>2.5;if(!cut)for(let j=0;j<8;j++)dot(X,180+j*25,115+((t*40+j*11)%30),2.5,C.P);else{txt(X,'✂ '+o[2]+' przecięte – brak uwalniania',270,136,C.R,12,'center','700')}
   txt(X,k===3?'→ skurcz ciągły':'→ brak skurczu',400,200,C.R,12,'left','700')}
  else if(o[1]==='sag'){X.fillStyle='#fde3c6';X.beginPath();X.arc(150,130,70,0,6.283);X.fill();txt(X,'komórka prezentująca',150,215,ink,11,'center');X.fillStyle='#d8e8f8';X.beginPath();X.arc(400,130,70,0,6.283);X.fill();txt(X,'limfocyt T',400,215,ink,11,'center');
   X.fillStyle=C.O;X.fillRect(205,100,30,60);txt(X,'MHC II',220,94,C.O,10,'center');X.fillStyle=C.T;X.fillRect(315,100,30,60);txt(X,'TCR Vβ',330,94,C.T,10,'center');
   const x=240+p*40;X.fillStyle=C.R;X.beginPath();X.arc(x+15,80+p*20,14,0,6.283);X.fill();txt(X,'SAg',x+15,84+p*20,'#fff',10,'center','700');if(t>3.5)for(let i=0;i<10;i++)dot(X,400+Math.cos(i+t)*95,130+Math.sin(i+t)*95,4,C.Y)}
  else{X.fillStyle='#fde3c6';X.beginPath();X.arc(350,140,80,0,6.283);X.fill();txt(X,'makrofag',350,235,ink,11,'center');X.fillStyle=C.O;X.fillRect(265,110,16,60);txt(X,'TLR4',260,104,C.O,10,'center');
   const x=80+p*170;X.strokeStyle=C.T;X.lineWidth=3;for(let i=0;i<3;i++)line(X,[[x,120+i*12],[x+20,120+i*12]],C.T,3);txt(X,'lipid A',x+10,110,C.T,10,'center');if(t>3.5)for(let i=0;i<12;i++)dot(X,350+Math.cos(i*.52)*(90+(t-3.5)*20),140+Math.sin(i*.52)*(90+(t-3.5)*20),4,C.R)}
  el.querySelector('#txR').textContent=o[0][0].toUpperCase()+o[0].slice(1)+': cel – '+o[2];el.querySelector('#txT').textContent=o[3]+'. Źródło: '+o[4]+'.'})}};
/* ---------- wspólny silnik: identyfikacja nieznanego szczepu ---------- */
const keyGame=(el,O,T,intro)=>{
 el.innerHTML=`<p class="note">${intro}</p><div class="row fzb" id="kgT"></div><div id="kgRes" class="mk-res"></div><p class="big" id="kgQ">Jaki to drobnoustrój?</p><div class="row fzb" id="kgA"></div><p class="note" id="kgF"></p><div class="row fzb"><button class="sec" id="kgN">Nowy szczep</button></div>`;
 let cur,done=[];
 const start=()=>{cur=O[Math.floor(Math.random()*O.length)];done=[];el.querySelector('#kgRes').innerHTML='<p class="note">Wybierz badania – wyniki pojawią się tutaj.</p>';el.querySelector('#kgF').textContent='';
  el.querySelectorAll('#kgA button').forEach(b=>b.disabled=false);el.querySelectorAll('#kgT button').forEach(b=>b.classList.remove('on'))};
 el.querySelector('#kgT').innerHTML=T.map(([id,l])=>`<button class="sec" data-kt="${id}">${l}</button>`).join('');
 el.querySelector('#kgA').innerHTML=O.map((o,i)=>`<button class="sec" data-ka="${i}"><i>${o.n}</i></button>`).join('');
 el.querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{const id=b.dataset.kt;if(done.includes(id))return;done.push(id);b.classList.add('on');
  el.querySelector('#kgRes').innerHTML=done.map(d=>`<div class="mk-row"><span>${T.find(t=>t[0]===d)[1]}</span><b>${cur.r[d]}</b></div>`).join('')});
 el.querySelectorAll('[data-ka]').forEach(b=>b.onclick=()=>{const o=O[+b.dataset.ka];const ok=o===cur;
  el.querySelector('#kgF').innerHTML=(ok?`<b>Dobrze – to <i>${cur.n}</i>.</b> `:`<b>Nie – to <i>${cur.n}</i>.</b> `)+cur.d+(ok?` Wykonałeś ${done.length} ${done.length===1?'badanie':done.length<5?'badania':'badań'}.`:'');
  if(ok)el.querySelectorAll('[data-ka]').forEach(x=>x.disabled=true)});
 el.querySelector('#kgN').onclick=start;start()};

W.m_idgp={t:'Laboratorium: zidentyfikuj ziarniaka Gram-dodatniego',f(el){
 const T=[['g','preparat Grama'],['kat','katalaza'],['koag','koagulaza'],['hem','hemoliza'],['bac','bacytracyna'],['opt','optochina'],['bile','rozpuszczalność w żółci'],['camp','test CAMP'],['esc','żółć–eskulina'],['nacl','wzrost w 6,5% NaCl'],['now','nowobiocyna'],['man','mannitol (Chapman)']];
 const na='nie dotyczy';
 const O=[
  {n:'Staphylococcus aureus',r:{g:'ziarniaki w gronach',kat:'+',koag:'+',hem:'β',bac:na,opt:na,bile:na,camp:na,esc:'−',nacl:'+',now:'wrażliwy',man:'+ (żółte pole)'},d:'Gronkowiec (katalaza +) koagulazo-dodatni, fermentuje mannitol.'},
  {n:'Staphylococcus epidermidis',r:{g:'ziarniaki w gronach',kat:'+',koag:'−',hem:'brak (γ)',bac:na,opt:na,bile:na,camp:na,esc:'−',nacl:'+',now:'wrażliwy',man:'−'},d:'Gronkowiec koagulazo-ujemny wrażliwy na nowobiocynę; biofilm na cewnikach i protezach.'},
  {n:'Staphylococcus saprophyticus',r:{g:'ziarniaki w gronach',kat:'+',koag:'−',hem:'brak (γ)',bac:na,opt:na,bile:na,camp:na,esc:'−',nacl:'+',now:'oporny',man:'zmiennie'},d:'Gronkowiec koagulazo-ujemny oporny na nowobiocynę – ZUM u młodych kobiet.'},
  {n:'Streptococcus pyogenes',r:{g:'ziarniaki w łańcuszkach',kat:'−',koag:na,hem:'β (szeroka)',bac:'wrażliwy',opt:'oporny',bile:'nierozpuszczalny',camp:'−',esc:'−',nacl:'−',now:na,man:'brak wzrostu'},d:'Paciorkowiec (katalaza −) β-hemolizujący, wrażliwy na bacytracynę – grupa A.'},
  {n:'Streptococcus agalactiae',r:{g:'ziarniaki w łańcuszkach',kat:'−',koag:na,hem:'β (wąska)',bac:'oporny',opt:'oporny',bile:'nierozpuszczalny',camp:'+',esc:'−',nacl:'zmiennie',now:na,man:'brak wzrostu'},d:'β-hemolizujący paciorkowiec CAMP-dodatni – grupa B (GBS).'},
  {n:'Streptococcus pneumoniae',r:{g:'lancetowate dwoinki z otoczką',kat:'−',koag:na,hem:'α (zielenienie)',bac:na,opt:'wrażliwy',bile:'rozpuszczalny',camp:'−',esc:'−',nacl:'−',now:na,man:'brak wzrostu'},d:'α-hemolizujący, wrażliwy na optochinę i rozpuszczalny w żółci – pneumokok.'},
  {n:'paciorkowce zieleniejące',r:{g:'ziarniaki w łańcuszkach',kat:'−',koag:na,hem:'α (zielenienie)',bac:na,opt:'oporny',bile:'nierozpuszczalny',camp:'−',esc:'−',nacl:'−',now:na,man:'brak wzrostu'},d:'α-hemolizujące, oporne na optochinę i nierozpuszczalne w żółci – paciorkowce jamy ustnej (podostre IZW).'},
  {n:'Enterococcus faecalis',r:{g:'ziarniaki w parach i krótkich łańcuszkach',kat:'−',koag:na,hem:'brak (γ)',bac:'oporny',opt:'oporny',bile:'nierozpuszczalny',camp:'−',esc:'+ (czernieje)',nacl:'+',now:na,man:'słaby wzrost'},d:'Katalaza −, żółć–eskulina + i wzrost w 6,5% NaCl – enterokok (naturalnie oporny na cefalosporyny).'}];
 keyGame(el,O,T,'Masz nieznany szczep z posiewu. Zleć jak najmniej badań: zwykle wystarczy Gram, katalaza, a potem koagulaza albo hemoliza z testem różnicującym.')}};

W.m_idgn={t:'Laboratorium: zidentyfikuj pałeczkę Gram-ujemną',f(el){
 const T=[['oks','oksydaza'],['lac','laktoza (MacConkey)'],['glu','fermentacja glukozy'],['h2s','H₂S'],['ure','ureaza'],['ruch','ruch'],['ind','indol'],['kol','wygląd kolonii']];
 const O=[
  {n:'Escherichia coli',r:{oks:'−',lac:'+ (różowe)',glu:'+',h2s:'−',ure:'−',ruch:'+',ind:'+',kol:'różowe, płaskie, suche'},d:'Oksydaza −, lac +, indol + – E. coli.'},
  {n:'Klebsiella pneumoniae',r:{oks:'−',lac:'+ (różowe)',glu:'+',h2s:'−',ure:'+',ruch:'− (nieruchliwa)',ind:'−',kol:'różowe, duże, śluzowe'},d:'Lac +, nieruchliwa, ureaza +, śluzowe kolonie (otoczka) – Klebsiella.'},
  {n:'Proteus mirabilis',r:{oks:'−',lac:'−',glu:'+',h2s:'+',ure:'+ (silnie)',ruch:'+ (swarming)',ind:'−',kol:'bezbarwne; na agarze krwawym pełznie po całej płytce'},d:'Lac −, H₂S +, ureaza +, swarming – Proteus mirabilis.'},
  {n:'Salmonella enterica',r:{oks:'−',lac:'−',glu:'+',h2s:'+',ure:'−',ruch:'+',ind:'−',kol:'bezbarwne; czarne centrum na SS / XLD'},d:'Lac −, H₂S +, ureaza −, ruchliwa – Salmonella (potwierdzenie serotypowaniem).'},
  {n:'Shigella',r:{oks:'−',lac:'−',glu:'+',h2s:'−',ure:'−',ruch:'− (nieruchliwa)',ind:'zmiennie',kol:'bezbarwne'},d:'Lac −, H₂S −, nieruchliwa – Shigella.'},
  {n:'Yersinia enterocolitica',r:{oks:'−',lac:'−',glu:'+',h2s:'−',ure:'+',ruch:'− w 37°C, + w 25°C',ind:'zmiennie',kol:'drobne, bezbarwne; lepiej rośnie w 25–30°C'},d:'Lac −, ureaza +, ruch tylko w 25°C – Yersinia enterocolitica.'},
  {n:'Pseudomonas aeruginosa',r:{oks:'+',lac:'−',glu:'− (niefermentujący)',h2s:'−',ure:'zmiennie',ruch:'+',ind:'−',kol:'metaliczny połysk, zielony barwnik, zapach winogron'},d:'Oksydaza + i brak fermentacji – pałeczka niefermentująca; barwnik i zapach – P. aeruginosa.'},
  {n:'Acinetobacter baumannii',r:{oks:'−',lac:'− lub słabo +',glu:'− (niefermentujący)',h2s:'−',ure:'−',ruch:'− (nieruchliwy)',ind:'−',kol:'bezbarwne, gładkie; w preparacie ziarniako-pałeczki'},d:'Oksydaza −, niefermentujący, nieruchliwy – Acinetobacter.'}];
 keyGame(el,O,T,'Nieznana pałeczka Gram-ujemna wyrosła na MacConkeyu. Pierwsze pytanie: oksydaza i fermentacja – pałeczka jelitowa czy niefermentująca?')}};

/* ---------- mikrobiota i C. difficile ---------- */
W.m_gut={t:'Antybiotyk, mikrobiota i Clostridioides difficile',f(el){
 el.innerHTML=btns('guA',['amoksycylina','cefalosporyna III gen.','klindamycyna'])+`<div class="row fzb"><button class="pri" id="guS">Start: 7 dni antybiotyku</button><button class="sec" id="guV">wankomycyna doustnie</button><button class="sec" id="guF">fidaksomycyna</button><button class="sec" id="guT">przeszczep mikrobioty (FMT)</button></div><p class="big" id="guR"></p><p class="note" id="guN"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let a=0,run=0,day=0,D=100,Cd=0,H=[],tr=null,trEnd=0,msg='';
 pick(el,'guA',i=>{a=i});
 const reset=()=>{day=0;D=100;Cd=0;H=[];tr=null;msg=''};
 el.querySelector('#guS').onclick=()=>{reset();run=1};
 const treat=(k)=>{if(!run)return;tr=k;trEnd=day+10;if(k==='f'){msg='Fidaksomycyna działa wąsko – zabija C. difficile, a oszczędza resztę mikrobioty, dlatego rzadziej dochodzi do nawrotów.'}else if(k==='v'){msg='Wankomycyna doustnie zabija C. difficile, ale dodatkowo uszkadza mikrobiotę – po odstawieniu spory mogą znów wykiełkować (nawrót).'}else{D=Math.max(D,85);Cd*=.2;tr=null;msg='Przeszczep mikrobioty odtwarza różnorodność bakterii jelitowych – przywraca oporność na kolonizację; stosowany po nawrotach.'}};
 el.querySelector('#guV').onclick=()=>treat('v');el.querySelector('#guF').onclick=()=>treat('f');el.querySelector('#guT').onclick=()=>treat('t');
 loop(el,dt=>{if(run&&day<60){day+=dt*3;const onAb=day<7;const hit=[3.5,6,9][a];
   if(onAb)D-=hit*dt*3;else D+=(tr==='v'&&day<trEnd?-2:1.6)*dt*3;D=Math.max(8,Math.min(100,D));
   const kill=tr&&day<trEnd?(tr==='f'||tr==='v'?2.5:0):0;Cd+=((D<55?(55-D)/25:-.4)-kill)*dt*3;Cd=Math.max(0,Math.min(8,Cd));if(tr==='f'&&day<trEnd)D+=1.2*dt*3;
   H.push([day,D,Cd])}
  X.clearRect(0,0,540,250);const px=d=>50+d*8,pyD=v=>220-v*1.9,pyC=v=>220-v*22;axes(X,50,220,540,20,'dzień','',mu);for(let d=0;d<=60;d+=10)txt(X,d,px(d),236,mu,10,'center');
  X.fillStyle='rgba(232,163,61,.12)';X.fillRect(px(0),20,px(7)-px(0),200);txt(X,'antybiotyk',px(3.5),32,C.O,10,'center');
  line(X,H.map(h=>[px(h[0]),pyD(h[1])]),C.B,2.4);line(X,H.map(h=>[px(h[0]),pyC(h[2])]),C.R,2.4);
  txt(X,'różnorodność mikrobioty',330,34,C.B,11,'left','600');txt(X,'C. difficile (toksyny)',330,50,C.R,11,'left','600');line(X,[[50,pyC(4)],[540,pyC(4)]],C.R,1,[3,4]);txt(X,'objawy',536,pyC(4)-4,C.R,10,'right');
  const sym=Cd>4;el.querySelector('#guR').textContent=!run?'Wybierz antybiotyk i naciśnij Start':sym?`Dzień ${day.toFixed(0)}: biegunka – zakażenie C. difficile`:`Dzień ${day.toFixed(0)}: różnorodność mikrobioty ${D.toFixed(0)}%`;
  el.querySelector('#guN').textContent=msg||'Antybiotyk niszczy bakterie jelitowe, które hamują kiełkowanie spor C. difficile. Klindamycyna, cefalosporyny i fluorochinolony niosą największe ryzyko. Gdy pojawi się biegunka, wybierz leczenie.'})}};

/* ---------- Chlamydia ---------- */
W.m_chlam={t:'Cykl rozwojowy Chlamydia: ciałka elementarne i siateczkowate',f(el){
 el.innerHTML=slider('chT','czas od zakażenia komórki',0,72,0,1,' h')+btns('chD',['bez leku','doksycyklina od 12. godziny'])+`<div class="row fzb"><button class="pri" id="chP">Odtwórz</button></div><p class="big" id="chR"></p><p class="note" id="chN"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let dx=0,play=0;pick(el,'chD',i=>{dx=i});el.querySelector('#chP').onclick=()=>{el.querySelector('#chT').value=0;play=1};
 loop(el,dt=>{const s=el.querySelector('#chT');if(play){s.value=Math.min(72,+s.value+dt*8);if(+s.value>=72)play=0}const h=val(el,'chT',' h');X.clearRect(0,0,540,250);
  const lysed=h>66&&!dx;X.fillStyle=lysed?'#f5f5f5':'#fde9e4';X.strokeStyle=C.R;X.lineWidth=2;X.beginPath();X.ellipse(270,125,200,100,0,0,6.283);X.fill();if(!lysed)X.stroke();else{X.setLineDash([5,5]);X.stroke();X.setLineDash([])}
  X.fillStyle='#f2c6bd';X.beginPath();X.arc(390,125,32,0,6.283);X.fill();txt(X,'jądro',390,129,mu,10,'center');
  const stop=dx&&h>12;const grow=stop?12:h;const r=Math.min(80,12+grow*1.1);X.fillStyle='#fff';X.strokeStyle=C.P;X.beginPath();X.arc(230,125,r,0,6.283);X.fill();X.stroke();
  const nRB=stop?4:h<8?1:Math.min(40,Math.pow(2,(h-8)/6));const nEB=stop?0:h>36?Math.min(60,(h-36)*2.2):0;let i=0;
  for(;i<Math.min(40,nRB);i++){const a=i*2.4,rr=Math.sqrt(i)*r/7;dot(X,230+Math.cos(a)*rr,125+Math.sin(a)*rr,h<2?3:6,stop?C.G:C.O)}
  for(let j=0;j<nEB;j++){const a=j*1.9,rr=Math.sqrt(j)*r/8.5;dot(X,230+Math.cos(a)*rr*(lysed?3:1),125+Math.sin(a)*rr*(lysed?3:1),2.6,C.P)}
  if(h<2)dot(X,100+h*60,60+h*30,3,C.P);
  let t1,t2;if(h<2){t1='Ciałko elementarne (EB) wnika do komórki';t2='EB – małe, zakaźne, metabolicznie mało aktywne, oporne na warunki zewnętrzne. Przyłącza się do komórki nabłonka i jest wchłaniane przez endocytozę.'}
  else if(h<8){t1='EB przekształca się w ciałko siateczkowate (RB)';t2='W wakuoli, która nie łączy się z lizosomem, EB zmienia się w duże, aktywne RB.'}
  else if(stop){t1='Doksycyklina zatrzymała podziały RB';t2='Antybiotyki działają na aktywnie dzielące się ciałka siateczkowate (tetracykliny, makrolidy); β-laktamy nie są skuteczne. Dlatego chlamydiozę leczy się doksycykliną.'}
  else if(h<36){t1='RB dzielą się we wtręcie';t2='Ciałka siateczkowate nie są zakaźne; namnażają się przez podział, wtręt (widoczny w barwieniu Giemsy) rośnie.'}
  else if(h<66){t1='RB przekształcają się z powrotem w EB';t2='Powstają setki nowych, zakaźnych ciałek elementarnych.'}
  else{t1='Uwolnienie EB – zakażenie kolejnych komórek';t2='Komórka pęka (lub wtręt jest wyrzucany), EB zakażają sąsiednie komórki. Cały cykl trwa 48–72 h.'}
  el.querySelector('#chR').textContent=t1;el.querySelector('#chN').textContent=t2})}};

/* ---------- morfologia grzybów ---------- */
W.m_fungi={t:'Co widać w preparacie? Morfologia grzybów',f(el){
 const O=[['Candida albicans','Drożdżaki (pączkujące komórki) i pseudostrzępki. Test filamentacji: w surowicy w 37°C po 2–3 h powstają rurki kiełkowe (bez przewężenia u podstawy).'],
  ['Cryptococcus neoformans (tusz)','Okrągłe drożdżaki z grubą otoczką – w tuszu chińskim widać jasne „aureole” na ciemnym tle. Pączek na wąskiej szyjce.'],
  ['Aspergillus','Strzępki septowane (z przegrodami), o równej szerokości, rozgałęzione dychotomicznie pod kątem ostrym ok. 45°. W hodowli – główki konidialne.'],
  ['Mucorales','Strzępki szerokie, wstążkowate, prawie bez przegród, rozgałęzione pod kątem prostym. Worykonazol i echinokandyny nie działają.'],
  ['dermatofit (KOH)','W zeskrobinie skóry lub paznokcia po KOH – cienkie septowane strzępki, często rozpadające się na artrospory.'],
  ['grzyb dimorficzny','Przełącz temperaturę: w 25°C rośnie jako pleśń (strzępki z zarodnikami), w 37°C i w tkankach – jako drożdże.']];
 el.innerHTML=btns('fu',O.map(o=>o[0]))+`<div id="fuTw">`+btns('fuT',['25°C','37°C'],1)+`</div><p class="note" id="fuN"></p>`;
 const X=cv(el,540,260),ink=css('--ink');let k=0,T=1;pick(el,'fu',i=>{k=i;draw()});pick(el,'fuT',i=>{T=i;draw()});
 const hyph=(x,y,a,len,w,sep,branch,depth)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;X.strokeStyle='#8a6d2e';X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(x,y);X.lineTo(x2,y2);X.stroke();
  X.strokeStyle='#fff7e0';X.lineWidth=w-2.5;X.beginPath();X.moveTo(x,y);X.lineTo(x2,y2);X.stroke();
  if(sep)for(let s=sep;s<len;s+=sep){const sx=x+Math.cos(a)*s,sy=y+Math.sin(a)*s;line(X,[[sx-Math.sin(a)*w/2,sy+Math.cos(a)*w/2],[sx+Math.sin(a)*w/2,sy-Math.cos(a)*w/2]],'#8a6d2e',1.2)}
  if(depth>0){hyph(x2,y2,a-branch/2,len*.75,w,sep,branch,depth-1);hyph(x2,y2,a+branch/2,len*.75,w,sep,branch,depth-1)}};
 const yeast=(x,y,r,bud)=>{X.fillStyle='#fff3c4';X.strokeStyle='#8a6d2e';X.lineWidth=1.5;X.beginPath();X.ellipse(x,y,r,r*.8,0,0,6.283);X.fill();X.stroke();if(bud){X.beginPath();X.ellipse(x+r*1.15,y-r*.4,r*.5,r*.4,0,0,6.283);X.fill();X.stroke()}};
 const draw=()=>{X.clearRect(0,0,540,260);X.fillStyle=k===1?'#2b2b2b':'#f7f3ea';X.fillRect(0,0,540,260);el.querySelector('#fuTw').style.display=k===5?'':'none';
  if(k===0){for(let i=0;i<9;i++)yeast(40+i*28,40+(i%3)*22,7,i%2);let x=200,y=170;for(let i=0;i<6;i++){yeast(x,y,8,0);x+=15;y-=5}for(let i=0;i<5;i++){X.fillStyle='#fff3c4';X.strokeStyle='#8a6d2e';X.beginPath();X.ellipse(360+i*0,60+i*0,0,0,0,0,1);X.fill()}
   hyph(380,200,-1.2,60,8,0,0,0);yeast(380,204,9,0);txt(X,'rurka kiełkowa',400,130,'#8a6d2e',11);txt(X,'pseudostrzępka',180,200,'#8a6d2e',11);txt(X,'pączkujące drożdżaki',40,110,'#8a6d2e',11)}
  else if(k===1){for(let i=0;i<7;i++){const x=70+i*68,y=90+(i%2)*70;X.fillStyle='rgba(255,255,255,.95)';X.beginPath();X.arc(x,y,28,0,6.283);X.fill();yeast(x,y,10,i%3===0)}txt(X,'otoczka widoczna jako jasna strefa w tuszu',270,240,'#fff',11,'center')}
  else if(k===2){hyph(60,220,-0.9,70,9,18,.8,3);hyph(300,240,-1.3,70,9,18,.8,3);txt(X,'septy, kąt ok. 45°',330,30,'#8a6d2e',11)}
  else if(k===3){hyph(60,200,-0.3,110,18,0,1.57,2);txt(X,'szerokie, bez przegród, kąt ok. 90°',300,240,'#8a6d2e',11)}
  else if(k===4){X.fillStyle='#f0e6e1';for(let i=0;i<6;i++){X.beginPath();X.moveTo(30+i*90,20);X.lineTo(110+i*90,30);X.lineTo(100+i*90,240);X.lineTo(20+i*90,230);X.closePath();X.fill();X.strokeStyle='#d8c6bd';X.stroke()}hyph(40,200,-0.4,120,6,14,.6,2)}
  else{if(T===0){hyph(80,230,-1.2,70,6,16,.9,3);for(let i=0;i<14;i++)dot(X,120+Math.cos(i)*140,100+Math.sin(i*1.3)*70,4,'#8a6d2e');txt(X,'25°C: pleśń – strzępki i zarodniki (postać zakaźna, wdychana)',270,248,'#8a6d2e',11,'center')}
   else{for(let i=0;i<12;i++)yeast(60+(i%6)*80,80+Math.floor(i/6)*90,10,i%2);txt(X,'37°C / tkanki: drożdże (lub sferule u Coccidioides)',270,248,'#8a6d2e',11,'center')}}
  el.querySelector('#fuN').textContent=O[k][1]};draw()}};

/* ---------- wspólny silnik: mapa celów leków ---------- */
const targetMap=(el,base,I,intro)=>{
 el.innerHTML=`<p class="note">${intro}</p>`+btns('tm',I.map(i=>i[0]),-1)+`<p class="big" id="tmR"></p><p class="note" id="tmN"></p>`;
 const X=cv(el,540,280);let k=-1;
 const draw=()=>{X.clearRect(0,0,540,280);base(X,k);if(k>=0){I[k][1](X);el.querySelector('#tmR').textContent=I[k][0]+': '+I[k][2];el.querySelector('#tmN').textContent=I[k][3]}else{el.querySelector('#tmR').textContent='Kliknij grupę leków';el.querySelector('#tmN').textContent=''}};
 pick(el,'tm',i=>{k=i;draw()});draw()};
const ring=(X,x,y,r,c,w=4)=>{X.strokeStyle=c;X.lineWidth=w;X.setLineDash([6,4]);X.beginPath();X.arc(x,y,r,0,6.283);X.stroke();X.setLineDash([])};

W.m_abx={t:'Gdzie uderzają antybiotyki? Mapa celów w komórce bakteryjnej',f(el){
 const ink=css('--ink'),mu=css('--mute');
 const base=(X)=>{X.fillStyle='#d9c6a5';X.beginPath();X.ellipse(270,140,240,120,0,0,6.283);X.fill();X.fillStyle='#cfe3f5';X.beginPath();X.ellipse(270,140,228,110,0,0,6.283);X.fill();X.fillStyle='#f7fbfd';X.beginPath();X.ellipse(270,140,218,102,0,0,6.283);X.fill();
  txt(X,'ściana (peptydoglikan)',270,14,'#8a6d2e',11,'center','600');
  X.strokeStyle=C.G;X.lineWidth=2;X.beginPath();for(let a=0;a<6.3;a+=.1){const r=55+8*Math.sin(a*5);X.lineTo(200+Math.cos(a)*r,140+Math.sin(a)*r*.55)}X.stroke();txt(X,'DNA',200,144,mu,11,'center');
  for(let i=0;i<5;i++){dot(X,360+i*22,100,8,'#e5e1f7');dot(X,360+i*22,112,6,'#c8bfee')}txt(X,'rybosomy 70S (50S + 30S)',400,84,mu,10,'center');
  X.fillStyle='#fff3c4';X.fillRect(350,170,120,34);txt(X,'PABA → folian',410,192,ink,10,'center');
  X.fillStyle='#fde3c6';X.fillRect(120,200,80,20);txt(X,'polimeraza RNA',160,214,ink,9.5,'center')};
 const I=[['β-laktamy','PBP – synteza peptydoglikanu',(X)=>ring(X,270,140,236,C.R),'Penicyliny, cefalosporyny, karbapenemy, aztreonam wiążą białka PBP i hamują sieciowanie mureiny – komórka pęka. Działają bójczo na dzielące się bakterie. Oporność: β-laktamazy, zmiana PBP (MRSA), utrata poryn.'],
  ['glikopeptydy','D-Ala-D-Ala prekursora mureiny',(X)=>ring(X,270,140,232,C.P),'Wankomycyna i teikoplanina przyłączają się do końcówki D-Ala-D-Ala i blokują budowę ściany. Tylko Gram-dodatnie (nie przechodzą przez błonę zewnętrzną). Oporność VRE: D-Ala-D-Lac.'],
  ['polimyksyny i daptomycyna','błony',(X)=>ring(X,270,140,224,C.O),'Kolistyna wiąże LPS i rozrywa błony bakterii Gram-ujemnych; daptomycyna depolaryzuje błonę Gram-dodatnich.'],
  ['aminoglikozydy, tetracykliny','podjednostka 30S',(X)=>ring(X,410,112,18,C.R,3),'Aminoglikozydy (bójczo) powodują błędne odczytywanie mRNA; tetracykliny (statycznie) blokują przyłączanie aminoacylo-tRNA.'],
  ['makrolidy, linkozamidy, linezolid, chloramfenikol','podjednostka 50S',(X)=>ring(X,410,100,20,C.T,3),'Hamują różne etapy syntezy białka na 50S (wyjście peptydu, tworzenie wiązania peptydowego, kompleks inicjacyjny). Zwykle bakteriostatyczne. Oporność MLSB – metylacja 23S rRNA.'],
  ['fluorochinolony','gyraza i topoizomeraza IV',(X)=>ring(X,200,140,70,C.R),'Blokują enzymy rozplątujące DNA – pęknięcia nici, śmierć komórki. Oporność: mutacje gyrA i parC, pompy.'],
  ['ryfampicyna','polimeraza RNA',(X)=>ring(X,160,210,46,C.O),'Hamuje podjednostkę β polimerazy RNA (rpoB). Nigdy w monoterapii – oporność powstaje jedną mutacją.'],
  ['sulfonamidy + trimetoprim','synteza kwasu foliowego',(X)=>ring(X,410,187,66,C.B),'Sulfametoksazol (analog PABA) i trimetoprim blokują dwa kolejne etapy syntezy folianów – razem synergistycznie (kotrimoksazol). Człowiek pobiera foliany z pożywienia, dlatego szlak jest dobrym celem.'],
  ['metronidazol','DNA (wolne rodniki)',(X)=>ring(X,200,140,62,C.P),'W komórkach beztlenowców redukowany do reaktywnych rodników, które uszkadzają DNA. Działa na beztlenowce i pierwotniaki.']];
 targetMap(el,base,I,'Kliknij grupę leków – zobaczysz, w co uderza. Te struktury nie występują (albo są inne) w komórkach człowieka.')}};

W.m_afg={t:'Gdzie działają leki przeciwgrzybicze?',f(el){
 const ink=css('--ink'),mu=css('--mute');
 const base=(X)=>{X.fillStyle='#e8dcc0';X.beginPath();X.ellipse(170,140,150,120,0,0,6.283);X.fill();X.fillStyle='#fff7e0';X.beginPath();X.ellipse(170,140,136,106,0,0,6.283);X.fill();
  txt(X,'ściana: β-glukan, chityna',170,14,'#8a6d2e',11,'center','600');txt(X,'błona z ergosterolem',170,48,mu,10,'center');X.fillStyle='#f2c6bd';X.beginPath();X.arc(150,160,34,0,6.283);X.fill();txt(X,'jądro (DNA, RNA)',150,164,ink,10,'center');
  const st=[['skwalen',400,40],['epoksyd skwalenu',400,100],['lanosterol',400,160],['ergosterol',400,220]];st.forEach(([l,x,y],i)=>{X.fillStyle='#f7fbfd';X.strokeStyle=C.G;X.fillRect(x-68,y-16,136,30);X.strokeRect(x-68,y-16,136,30);txt(X,l,x,y+4,ink,10.5,'center','600');if(i<3)line(X,[[x,y+14],[x,y+44]],C.G,2)});
  txt(X,'epoksydaza',394,70,mu,9,'right');txt(X,'skwalenu',394,80,mu,9,'right');txt(X,'14α-demetylaza',394,190,mu,9,'right');txt(X,'(CYP51)',394,200,mu,9,'right')};
 const I=[['echinokandyny','syntaza β-1,3-D-glukanu (ściana)',(X)=>ring(X,170,140,146,C.R),'Kaspofungina, mikafungina, anidulafungina – ściana traci glukan. Candida (bójczo), Aspergillus (statycznie). Nie działają na Cryptococcus i Mucorales. Tylko dożylnie.'],
  ['polieny','ergosterol w błonie',(X)=>ring(X,170,140,134,C.P),'Amfoterycyna B i nystatyna wiążą ergosterol i tworzą pory – jony wyciekają. Najszersze spektrum; amfoterycyna jest nefrotoksyczna (postacie lipidowe mniej).'],
  ['azole','14α-demetylaza lanosterolu',(X)=>ring(X,400,190,52,C.T),'Flukonazol, worykonazol, posakonazol, izawukonazol – brak ergosterolu i gromadzenie toksycznych steroli. Flukonazol nie działa na pleśnie i C. krusei.'],
  ['alliloaminy','epoksydaza skwalenu',(X)=>ring(X,400,70,52,C.O),'Terbinafina – kumuluje się w naskórku i paznokciach; lek z wyboru w dermatofitozach.'],
  ['flucytozyna','synteza DNA i RNA',(X)=>ring(X,150,160,42,C.B),'W komórce grzyba przekształcana w 5-fluorouracyl. Nigdy w monoterapii; z amfoterycyną B w kryptokokozie.'],
  ['gryzeofulwina','mikrotubule (wrzeciono)',(X)=>ring(X,150,160,54,C.Y),'Hamuje podziały komórek dermatofitów; dawniej podstawowy lek w grzybicy owłosionej skóry głowy.']];
 targetMap(el,base,I,'Grzyby to eukarionty – cele leków muszą odróżniać je od komórek człowieka: ściana z glukanu i ergosterol zamiast cholesterolu.')}};

/* ---------- PK/PD ---------- */
W.m_pkpd={t:'Czas czy stężenie? Dawkowanie a MIC',f(el){
 el.innerHTML=btns('pkD',['β-laktam (zależny od czasu)','aminoglikozyd (zależny od stężenia)'])+btns('pkS',['dawki przerywane','wlew ciągły (β-laktam)'])+slider('pkI','odstęp między dawkami',4,24,8,2,' h')+slider('pkM','MIC drobnoustroju',.25,16,2,.25,' mg/l')+`<p class="big" id="pkR"></p><p class="note" id="pkN"></p>`;
 const X=cv(el,540,260),ink=css('--ink'),mu=css('--mute');let d=0,cont=0;pick(el,'pkD',i=>{d=i;draw()});pick(el,'pkS',i=>{cont=i;draw()});
 const draw=()=>{const tau=val(el,'pkI',' h'),mic=val(el,'pkM',' mg/l');X.clearRect(0,0,540,260);
  const hl=d?2.5:1,k=Math.LN2/hl,daily=d?24:60;const dose=daily*tau/24;const C0=d?dose*1.2:dose*.9;
  const conc=t=>{if(!d&&cont)return daily/24*0.9/k;let c=0;for(let n=0;n*tau<=t;n++)c+=C0*Math.exp(-k*(t-n*tau));return c};
  const ymax=d?40:Math.max(30,C0*1.2);const px=t=>50+t*20.4,py=c=>230-Math.min(1,c/ymax)*200;
  axes(X,50,230,540,20,'czas (h)','stężenie (mg/l)',mu);for(let t=0;t<=24;t+=4)txt(X,t,px(t),246,mu,10,'center');
  line(X,[[px(0),py(mic)],[px(24),py(mic)]],C.R,1.4,[5,4]);txt(X,'MIC',px(24)-4,py(mic)-5,C.R,10,'right','700');
  const pts=[];let above=0,cmax=0;for(let t=0;t<=24;t+=.05){const c=conc(t);pts.push([px(t),py(c)]);if(c>mic)above+=.05;cmax=Math.max(cmax,c)}
  X.fillStyle='rgba(47,111,176,.12)';X.beginPath();X.moveTo(px(0),py(0));pts.forEach(p=>X.lineTo(p[0],p[1]));X.lineTo(px(24),py(0));X.fill();line(X,pts,C.T,2.4);
  const ft=above/24*100,cr=cmax/mic;
  if(d===0){el.querySelector('#pkR').textContent=`Czas powyżej MIC: ${ft.toFixed(0)}% odstępu (cel ok. 50–70%)`;
   el.querySelector('#pkN').textContent=(ft>=60?'Cel osiągnięty. ':'Za krótko powyżej MIC – bakterie odrastają między dawkami. ')+'Dla β-laktamów liczy się czas, przez który stężenie przekracza MIC; wyższa dawka pomaga mniej niż częstsze podawanie, wlew przedłużony lub ciągły.';}
  else{el.querySelector('#pkR').textContent=`Cmax/MIC = ${cr.toFixed(1)} (cel ≥ 8–10)`;
   el.querySelector('#pkN').textContent=(cr>=8?'Cel osiągnięty. ':'Za niskie stężenie szczytowe. ')+'Aminoglikozydy zabijają tym szybciej, im wyższe stężenie szczytowe, a efekt poantybiotykowy hamuje wzrost po spadku poniżej MIC – dlatego całą dawkę dobową podaje się raz na 24 h (mniejsza nefrotoksyczność przy niskim stężeniu minimalnym).'}};
 ['pkI','pkM'].forEach(i=>el.querySelector('#'+i).oninput=draw);draw()}};
/* ---------- mechanizmy oporności ---------- */
W.m_res={t:'Cztery sposoby, w jakie bakteria broni się przed antybiotykiem',f(el){
 const M=[['rozkład enzymatyczny','β-laktamazy (penicylinazy, ESBL, AmpC, karbapenemazy), enzymy modyfikujące aminoglikozydy. Przykład: ESBL u E. coli i K. pneumoniae. Przeciwdziałanie: inhibitory (klawulanian, tazobaktam, awibaktam) lub lek stabilny wobec enzymu.'],
  ['zmiana celu','Zmieniony cel nie wiąże leku: PBP2a u MRSA (gen mecA), D-Ala-D-Lac u VRE, metylacja 23S rRNA (MLSB – makrolidy), mutacje gyrazy (fluorochinolony), rpoB (ryfampicyna).'],
  ['utrudnione wnikanie','Utrata poryn (OprD u P. aeruginosa – oporność na imipenem; OmpK35/36 u Klebsiella) albo gruba, nieprzepuszczalna ściana prątków.'],
  ['wypompowanie leku','Pompy efflux wyrzucają lek z komórki: MexAB-OprM (P. aeruginosa), AcrAB-TolC (E. coli), Tet(A) (tetracykliny), Mef (makrolidy).']];
 el.innerHTML=btns('rs',M.map(m=>m[0]))+`<div id="rsIw">`+btns('rsI',['bez inhibitora','+ inhibitor β-laktamaz'],0)+`</div>`+`<p class="big" id="rsR"></p><p class="note" id="rsN"></p>`;
 const X=cv(el,540,240),ink=css('--ink'),mu=css('--mute');let k=0,inh=0,P=[];
 const reset=()=>{P=[];for(let i=0;i<12;i++)P.push({x:30+i*42,y:-20-Math.random()*80,dead:0,stop:0,in:0})};reset();
 pick(el,'rs',i=>{k=i;reset()});pick(el,'rsI',i=>{inh=i;reset()});
 loop(el,dt=>{X.clearRect(0,0,540,240);el.querySelector('#rsIw').style.display=k===0?'':'none';
  X.fillStyle='#cfe3f5';X.fillRect(0,60,540,18);X.fillStyle='#f7fbfd';X.fillRect(0,78,540,42);X.fillStyle='#f3c7bf';X.fillRect(0,120,540,16);X.fillStyle='#fdf6ef';X.fillRect(0,136,540,104);
  txt(X,'błona zewnętrzna',534,54,mu,10,'right');txt(X,'periplazma',534,100,mu,10,'right');txt(X,'błona z PBP',534,152,mu,10,'right');txt(X,'cytoplazma',534,232,mu,10,'right');
  if(k===2){for(let x=40;x<500;x+=120){X.fillStyle='#b9ccd9';X.fillRect(x,60,18,18)}txt(X,'poryny zamknięte (utrata)',250,50,C.R,11,'center','700')}
  else{for(let x=40;x<500;x+=120){X.fillStyle='#fff';X.fillRect(x,60,18,18);X.strokeStyle=C.T;X.strokeRect(x,60,18,18)}}
  if(k===0)for(let i=0;i<4;i++){X.fillStyle=inh?'#ddd':C.R;X.beginPath();X.arc(90+i*120,98,12,0,6.283);X.fill();txt(X,'βL',90+i*120,102,'#fff',9,'center','700');if(inh){dot(X,90+i*120,82,5,C.B)}}
  if(k===3)for(let i=0;i<3;i++){X.fillStyle=C.P;X.fillRect(150+i*120,58,16,80);txt(X,'pompa',158+i*120,150,C.P,9.5,'center')}
  for(let x=30;x<500;x+=70)dot(X,x,128,6,k===1?C.R:C.B);if(k===1)txt(X,'PBP2a – nie wiąże β-laktamu',270,170,C.R,11,'center','700');
  P.forEach(p=>{if(p.dead){p.dead+=dt;if(p.dead>1.6){p.dead=0;p.y=-20;p.stop=0;p.in=0}return}
   if(!p.stop)p.y+=55*dt;
   const porin=((p.x-40)%120)<18&&((p.x-40)%120)>=0;
   if(k===2&&p.y>58&&!porin){p.stop=1;p.y=58}
   if(k===0&&!inh&&p.y>86&&p.y<110&&Math.abs((p.x-90)%120)<26){p.dead=.01}
   if(k===3&&p.y>120&&Math.abs((p.x-158)%120)<30){p.y-=140;p.x+=0}
   if(p.y>118&&!p.stop){p.stop=1;p.y=120}
   if(p.y>300)p.y=-20;dot(X,p.x,p.y,5,p.dead?'#ccc':C.O)});
  const reached=P.filter(p=>p.stop&&!p.dead).length;
  el.querySelector('#rsR').textContent=M[k][0][0].toUpperCase()+M[k][0].slice(1)+(k===0&&inh?' – inhibitor chroni lek':'');
  el.querySelector('#rsN').textContent=M[k][1]+(k===0&&inh?' Inhibitor (niebieski) blokuje enzym, więc cząsteczki leku docierają do PBP. Uwaga: inhibitory nie działają na metalo-β-laktamazy ani na oporność przez zmianę PBP.':'')})}};

/* ---------- metoda krążkowo-dyfuzyjna ---------- */
W.m_disk={t:'Antybiogram krążkowo-dyfuzyjny: zmierz strefę',f(el){
 const S=[{n:'Staphylococcus aureus (MSSA)',d:{P:6,FOX:26,E:24,DA:23,VA:17,SXT:26,CIP:24},t:'Szczep wrażliwy na cefoksytynę (MSSA) – lekiem z wyboru jest kloksacylina lub cefazolina. Oporność na samą penicylinę wynika z penicylinazy.'},
  {n:'Staphylococcus aureus (MRSA)',d:{P:6,FOX:8,E:6,DA:22,VA:17,SXT:25,CIP:12},t:'Brak strefy wokół cefoksytyny = MRSA: oporność na wszystkie β-laktamy (poza ceftaroliną). Erytromycyna oporna, klindamycyna pozornie wrażliwa – wykonaj D-test.'},
  {n:'Escherichia coli z ESBL',d:{AMP:6,AMC:14,CTX:9,CAZ:12,FEP:16,MEM:28,CIP:12,SXT:10},t:'Małe strefy wokół cefalosporyn, duża wokół meropenemu – obraz typowy dla ESBL. Potwierdzenie: test synergii z klawulanianem. W ciężkim zakażeniu lekiem z wyboru jest karbapenem.'},
  {n:'Klebsiella pneumoniae z karbapenemazą',d:{AMP:6,AMC:6,CTX:6,CAZ:6,FEP:6,MEM:8,CIP:6,SXT:8},t:'Brak stref wokół wszystkich β-laktamów, także meropenemu – podejrzenie karbapenemazy (KPC, NDM, OXA-48). Potwierdź testem Carba NP, mCIM lub immunochromatograficznym i zgłoś jako patogen alarmowy.'},
  {n:'Pseudomonas aeruginosa',d:{AMP:6,AMC:6,CAZ:24,FEP:22,MEM:26,CIP:28,SXT:6,TZP:24},t:'Naturalna oporność na ampicylinę, amoksycylinę z klawulanianem i kotrimoksazol; aktywne: ceftazydym, cefepim, meropenem, cyprofloksacyna, piperacylina z tazobaktamem.'}];
 const NM={P:'penicylina',FOX:'cefoksytyna',E:'erytromycyna',DA:'klindamycyna',VA:'wankomycyna',SXT:'kotrimoksazol',CIP:'cyprofloksacyna',AMP:'ampicylina',AMC:'amoksycylina/klawulanian',CTX:'cefotaksym',CAZ:'ceftazydym',FEP:'cefepim',MEM:'meropenem',TZP:'piperacylina/tazobaktam'};
 const BR={P:26,FOX:22,E:18,DA:17,VA:0,SXT:14,CIP:22,AMP:14,AMC:19,CTX:20,CAZ:19,FEP:24,MEM:22,TZP:18};
 el.innerHTML=btns('dk',S.map(s=>s.n))+`<p class="big" id="dkR"></p><div id="dkL" class="mk-res"></div><p class="note" id="dkN"></p>`;
 const X=cv(el,540,330),ink=css('--ink'),mu=css('--mute');let k=0,sel=-1;
 const pos=(i,n)=>{const a=-1.57+i*6.283/n;return [270+Math.cos(a)*95,160+Math.sin(a)*95]};
 X.cnv.onclick=e=>{const r=X.cnv.getBoundingClientRect(),mx=(e.clientX-r.left)/r.width*540,my=(e.clientY-r.top)/r.height*330;const K=Object.keys(S[k].d);
  sel=-1;K.forEach((key,i)=>{const [x,y]=pos(i,K.length);if(Math.hypot(mx-x,my-y)<28)sel=i});draw()};
 const draw=()=>{const s=S[k],K=Object.keys(s.d);X.clearRect(0,0,540,330);
  X.fillStyle='#f6d9d4';X.beginPath();X.arc(270,160,150,0,6.283);X.fill();X.strokeStyle='#c0675a';X.lineWidth=2;X.stroke();
  for(let i=0;i<900;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*148,x=270+Math.cos(a)*r,y=160+Math.sin(a)*r;
   let ok=1;K.forEach((key,j)=>{const [dx,dy]=pos(j,K.length);if(Math.hypot(x-dx,y-dy)<s.d[key]*2.6)ok=0});if(ok)dot(X,x,y,1.6,'#c9a23a')}
  K.forEach((key,i)=>{const [x,y]=pos(i,K.length),d=s.d[key];X.fillStyle='#fff';X.strokeStyle=sel===i?C.T:'#999';X.lineWidth=sel===i?3:1;X.beginPath();X.arc(x,y,13,0,6.283);X.fill();X.stroke();txt(X,key,x,y+4,ink,9.5,'center','700');
   if(sel===i){X.strokeStyle=C.T;X.setLineDash([5,4]);X.beginPath();X.arc(x,y,d*2.6,0,6.283);X.stroke();X.setLineDash([]);line(X,[[x,y],[x+d*2.6,y]],C.T,2);txt(X,d+' mm',x+d*1.3,y-8,C.T,11,'center','700')}});
  el.querySelector('#dkR').textContent=sel<0?'Kliknij krążek, żeby zmierzyć strefę':`${NM[K[sel]]}: ${s.d[K[sel]]} mm`;
  el.querySelector('#dkL').innerHTML=sel<0?'':`<div class="mk-row"><span>punkt odcięcia (przykładowy)</span><b>${BR[K[sel]]?'≥ '+BR[K[sel]]+' mm = S':'metoda krążkowa niemiarodajna – oznacz MIC'}</b></div><div class="mk-row"><span>interpretacja</span><b>${BR[K[sel]]?(s.d[K[sel]]>=BR[K[sel]]?'wrażliwy (S)':'oporny (R)'):'—'}</b></div>`;
  el.querySelector('#dkN').textContent=s.t+' Im większa strefa zahamowania, tym mniejsze MIC. Inokulum 0,5 McFarlanda, podłoże Mueller–Hinton, odczyt po 16–20 h.'};
 pick(el,'dk',i=>{k=i;sel=-1;draw()});draw()}};

/* ---------- MIC ---------- */
W.m_mic={t:'Oznaczanie MIC: mikrorozcieńczenia i E-test',f(el){
 el.innerHTML=btns('mcM',['mikrorozcieńczenia w bulionie','E-test'])+slider('mcV','MIC badanego szczepu',0.125,64,2,0,' mg/l')+btns('mcB',['punkt odcięcia S ≤ 2 mg/l','punkt odcięcia S ≤ 8 mg/l'])+`<p class="big" id="mcR"></p><p class="note" id="mcN"></p>`;
 const X=cv(el,540,240),ink=css('--ink'),mu=css('--mute');let m=0,br=0;
 const steps=[0.125,0.25,0.5,1,2,4,8,16,32,64];
 const sl=el.querySelector('#mcV');sl.min=0;sl.max=steps.length-1;sl.step=1;sl.value=4;
 pick(el,'mcM',i=>{m=i;draw()});pick(el,'mcB',i=>{br=i;draw()});sl.oninput=draw;
 function draw(){const idx=+sl.value,mic=steps[idx];el.querySelector('#mcVv').textContent=mic+' mg/l';X.clearRect(0,0,540,240);
  if(m===0){steps.forEach((s,i)=>{const x=30+i*49,y=90;const grow=s<mic;X.fillStyle=grow?'#e8dcae':'#f7fbfd';X.strokeStyle='#b9c4c8';X.lineWidth=2;X.beginPath();X.arc(x,y,20,0,6.283);X.fill();X.stroke();
    if(grow)for(let j=0;j<16;j++)dot(X,x+(Math.random()-.5)*28,y+(Math.random()-.5)*28,1.6,'#c9a23a');
    txt(X,s<1?s+'':s+'',x,y+44,mu,10,'center');if(s===mic){X.strokeStyle=C.R;X.lineWidth=3;X.beginPath();X.arc(x,y,24,0,6.283);X.stroke();txt(X,'MIC',x,y-34,C.R,11,'center','700')}});
   txt(X,'stężenie antybiotyku (mg/l)',270,152,mu,11,'center');txt(X,'mętny dołek = wzrost bakterii; pierwszy przejrzysty = MIC',270,176,mu,11,'center')}
  else{X.fillStyle='#f6d9d4';X.beginPath();X.arc(270,120,110,0,6.283);X.fill();
   const top=30,h=180,x0=262;X.fillStyle='#fff';X.strokeStyle='#999';X.fillRect(x0,top,16,h);X.strokeRect(x0,top,16,h);
   steps.slice().reverse().forEach((s,i)=>{txt(X,s+'',x0-4,top+12+i*(h/10),ink,8.5,'right')});
   const pos=top+(steps.length-1-idx)*(h/10)+10;X.fillStyle='#fff';X.beginPath();X.moveTo(x0-60,120);X.quadraticCurveTo(x0-10,pos,x0,pos);X.lineTo(x0+16,pos);X.quadraticCurveTo(x0+26,pos,x0+76,120);X.quadraticCurveTo(x0+26,240-pos+0,x0+16,Math.min(top+h,240-pos+40));X.lineTo(x0,Math.min(top+h,240-pos+40));X.quadraticCurveTo(x0-10,240-pos,x0-60,120);X.fill();
   for(let i=0;i<500;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*108,x=270+Math.cos(a)*r,y=120+Math.sin(a)*r;if(Math.abs(x-270)>70||y<pos-6)dot(X,x,y,1.6,'#c9a23a')}
   line(X,[[x0+20,pos],[x0+120,pos]],C.R,2);txt(X,'MIC '+mic+' mg/l',x0+124,pos+4,C.R,11,'left','700')}
  const cut=br?8:2,S=mic<=cut;
  el.querySelector('#mcR').textContent=`MIC ${mic} mg/l → ${S?'wrażliwy (S)':mic<=cut*2?'wrażliwy przy zwiększonej ekspozycji (I)':'oporny (R)'}`;
  el.querySelector('#mcN').textContent='MIC to najmniejsze stężenie hamujące widoczny wzrost. Metoda mikrorozcieńczeń w bulionie jest referencyjna (jedyna wiarygodna dla kolistyny); E-test daje MIC tam, gdzie elipsa przecina pasek. Kategoria „I” wg EUCAST oznacza: wrażliwy przy zwiększonej ekspozycji (większa dawka lub lek zagęszczający się w miejscu zakażenia), a nie „średnio wrażliwy”.'}
 draw()}};

/* ---------- zabijanie drobnoustrojów ---------- */
W.m_kill={t:'Dezynfekcja i sterylizacja: co przeżyje?',f(el){
 const A=[['alkohol 70%','al'],['chlorheksydyna','chx'],['podchloryn (chlor)','cl'],['aldehyd glutarowy','ald'],['pasteryzacja 72°C','past'],['autoklaw 121°C','aut'],['autoklaw 134°C 18 min + NaOH','prion'],['UV-C','uv']];
 const M=[['wirusy osłonkowe (HIV, grypa)',{al:1,chx:1,cl:1,ald:1,past:1,aut:1,prion:1,uv:1}],
  ['formy wegetatywne bakterii',{al:1,chx:1,cl:1,ald:1,past:1,aut:1,prion:1,uv:1}],
  ['grzyby',{al:1,chx:.5,cl:1,ald:1,past:1,aut:1,prion:1,uv:1}],
  ['małe wirusy bezotoczkowe (norowirus)',{al:0,chx:0,cl:1,ald:1,past:.5,aut:1,prion:1,uv:1}],
  ['prątki',{al:.5,chx:0,cl:1,ald:1,past:1,aut:1,prion:1,uv:.5}],
  ['przetrwalniki (C. difficile)',{al:0,chx:0,cl:1,ald:.5,past:0,aut:1,prion:1,uv:0}],
  ['priony',{al:0,chx:0,cl:0,ald:0,past:0,aut:0,prion:1,uv:0}]];
 el.innerHTML=btns('kl',A.map(a=>a[0]))+`<div id="klL" class="mk-res"></div><p class="big" id="klR"></p><p class="note" id="klN"></p>`;
 const N={al:'Alkohol 60–80% denaturuje białka i rozpuszcza lipidy – szybko niszczy wirusy osłonkowe i formy wegetatywne. Nie działa na przetrwalniki (stąd mycie rąk wodą z mydłem przy C. difficile) i słabo na małe wirusy bezotoczkowe.',
  chx:'Chlorheksydyna uszkadza błonę; działa głównie na bakterie Gram-dodatnie, ma przedłużone działanie na skórze (2% w alkoholu – przed wkłuciem centralnym i posiewem krwi). Nie niszczy spor i prątków.',
  cl:'Związki chloru utleniają białka – szerokie spektrum, w wysokim stężeniu sporobójcze (powierzchnie po C. difficile, norowirus). Inaktywowane przez materiał organiczny, korozyjne.',
  ald:'Aldehyd glutarowy alkiluje białka i kwasy nukleinowe – dezynfekcja wysokiego poziomu sprzętu termowrażliwego (endoskopy); sporobójczy przy długim czasie kontaktu. Drażniący i toksyczny.',
  past:'Pasteryzacja (72°C przez 15 s lub 63°C przez 30 min) niszczy patogeny wegetatywne w mleku (Listeria, Brucella, Coxiella, M. bovis), ale nie przetrwalniki – to nie jest sterylizacja.',
  aut:'Autoklaw: para wodna pod ciśnieniem, 121°C przez 15–20 min lub 134°C przez 3–4 min – niszczy także przetrwalniki. Kontrola biologiczna sporami Geobacillus stearothermophilus. Prionów nie inaktywuje w pełni.',
  prion:'Priony wymagają skrajnych warunków: 1 N NaOH lub podchloryn 20 000 ppm + autoklaw, albo autoklaw próżniowy 134°C przez 18 min. Narzędzia po zabiegach u chorych z CJD najlepiej zniszczyć.',
  uv:'UV-C (ok. 254 nm) uszkadza DNA – dezynfekcja powierzchni i powietrza, ale ma słabą penetrację (cień, materiał organiczny) i nie działa na przetrwalniki.'};
 let k=0;const draw=()=>{const key=A[k][1];
  el.querySelector('#klL').innerHTML=M.map(([n,r])=>{const v=r[key];return `<div class="mk-row"><span>${n}</span><b style="color:${v===1?'#2c8c84':v?'#cf7a26':'#c0392b'}">${v===1?'zniszczone':v?'częściowo':'przeżywa'}</b></div>`}).join('');
  const sur=M.filter(([n,r])=>r[key]<1).map(m=>m[0]);
  el.querySelector('#klR').textContent=sur.length?'Przeżywa: '+sur.join(', '):'Niszczy wszystko, łącznie z prionami';
  el.querySelector('#klN').textContent=N[key]};
 pick(el,'kl',i=>{k=i;draw()});draw()}};

/* ---------- wirusy: replikacja ---------- */
W.m_virus={t:'Cykl replikacyjny wirusa i punkty uchwytu leków',f(el){
 const V=[['wirus osłonkowy RNA(+) (SARS-CoV-2)','env'],['wirus osłonkowy RNA(−) (grypa)','flu'],['retrowirus (HIV)','hiv'],['wirus bezotoczkowy (poliowirus)','naked']];
 const S=['adsorpcja','wnikanie','odpłaszczenie','synteza białek i genomu','składanie','uwolnienie'];
 el.innerHTML=btns('vi',V.map(v=>v[0]))+btns('vs',S.map((s,i)=>String(i+1)),0)+`<p class="big" id="viR"></p><p class="note" id="viN"></p>`;
 const X=cv(el,540,260),ink=css('--ink'),mu=css('--mute');let k=0,s=0;
 const D={env:['ACE2','Przyłączenie białka S do receptora ACE2.','Fuzja osłonki z błoną komórki lub wnikanie przez endosom.','Uwolnienie RNA(+) do cytoplazmy.','RNA(+) działa od razu jako mRNA: powstają białka i nowe kopie genomu (polimeraza RNA – cel remdesiwiru, proteaza – cel nirmatrelwiru).','Składanie w siateczce i aparacie Golgiego.','Uwolnienie przez egzocytozę lub pączkowanie.'],
  flu:['kwas sjalowy','Hemaglutynina wiąże kwas sjalowy na powierzchni komórki nabłonka.','Endocytoza; zakwaszenie endosomu zmienia kształt hemaglutyniny i pozwala na fuzję (kanał M2 – dawniej cel amantadyny).','Nukleokapsyd z 8 segmentami RNA(−) wędruje do jądra.','Wirusowa polimeraza (z własną endonukleazą „cap snatching” – cel baloksawiru) przepisuje RNA(−) na mRNA i nowe genomy.','Segmenty są pakowane przy błonie komórkowej – tu może dojść do reasortacji z innym szczepem (skok antygenowy).','Neuraminidaza odcina kwas sjalowy i uwalnia wiriony – to cel oseltamiwiru i zanamiwiru.'],
  hiv:['CD4 + CCR5/CXCR4','gp120 wiąże CD4 i koreceptor CCR5 lub CXCR4 (marawirok blokuje CCR5).','Fuzja osłonki z błoną komórki (gp41).','Odpłaszczenie; kapsyd chroni genom podczas transportu (cel lenakapawiru).','Odwrotna transkryptaza przepisuje RNA na DNA (cel NRTI i NNRTI), integraza wbudowuje je w chromosom komórki (cel dolutegrawiru), powstaje prowirus.','Translacja poliprotein i składanie; proteaza tnie poliproteiny – bez tego wiriony są niedojrzałe (cel inhibitorów proteazy).','Pączkowanie z błony limfocytu.'],
  naked:['CD155','Przyłączenie do receptora CD155.','Wstrzyknięcie RNA przez błonę (bez osłonki do fuzji).','Genom jest gotowym mRNA.','Jedna poliproteina cięta przez wirusowe proteazy; replikacja w cytoplazmie.','Składanie kapsydów w cytoplazmie.','Liza komórki – wirus bezotoczkowy jest oporny na wysychanie i kwas żołądkowy, szerzy się drogą fekalno-oralną.']};
 pick(el,'vi',i=>{k=i;draw()});pick(el,'vs',i=>{s=i;draw()});
 const virion=(x,y,r,env,col)=>{if(env){X.fillStyle='rgba(91,79,168,.25)';X.beginPath();X.arc(x,y,r,0,6.283);X.fill();X.strokeStyle=C.P;X.lineWidth=2;X.stroke();for(let i=0;i<10;i++){const a=i*.628;line(X,[[x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a)*(r+7),y+Math.sin(a)*(r+7)]],C.P,2.5);dot(X,x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8),2.5,C.P)}}
  else{X.fillStyle='#e5e1f7';X.strokeStyle=C.P;X.lineWidth=2;X.beginPath();for(let i=0;i<6;i++){const a=i*1.047;X.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}X.closePath();X.fill();X.stroke()}
  X.strokeStyle=col||C.R;X.lineWidth=2.5;X.beginPath();for(let t=0;t<6.3;t+=.2)X.lineTo(x+Math.cos(t*3)*r*.45*Math.cos(t),y+Math.sin(t*3)*r*.45);X.stroke()};
 const draw=()=>{const kind=V[k][1],d=D[kind];X.clearRect(0,0,540,260);
  X.fillStyle='#fdf3ef';X.fillRect(0,70,540,190);line(X,[[0,70],[540,70]],C.R,3);txt(X,'komórka gospodarza',10,252,mu,11);
  if(kind!=='naked'){X.fillStyle='#f2c6bd';X.beginPath();X.ellipse(400,170,70,48,0,0,6.283);X.fill();txt(X,'jądro',400,174,mu,11,'center')}
  X.fillStyle=C.O;X.fillRect(250,62,40,10);txt(X,d[0],270,54,C.O,10,'center','700');
  const env=kind!=='naked';
  if(s===0)virion(270,24,16,env);
  else if(s===1)virion(270,72,16,env);
  else if(s===2){X.strokeStyle=C.P;X.setLineDash([4,3]);X.beginPath();X.arc(250,110,18,0,6.283);X.stroke();X.setLineDash([]);X.strokeStyle=C.R;X.lineWidth=3;X.beginPath();for(let t=0;t<6.3;t+=.2)X.lineTo(290+Math.cos(t*3)*10*Math.cos(t),110+Math.sin(t*3)*10);X.stroke()}
  else if(s===3){if(kind==='hiv'){txt(X,'RNA → DNA (odwrotna transkryptaza)',150,110,C.R,11,'left','700');line(X,[[150,120],[330,150]],C.R,2);txt(X,'integracja (prowirus)',330,160,C.R,11,'left','700')}
   else if(kind==='flu'){txt(X,'8 segmentów RNA(−) w jądrze',330,140,C.T,11,'center','700')}
   else{for(let i=0;i<5;i++){X.strokeStyle=C.R;X.lineWidth=2;X.beginPath();for(let t=0;t<6.3;t+=.2)X.lineTo(120+i*40+Math.cos(t*3)*9*Math.cos(t),120+Math.sin(t*3)*9);X.stroke()}txt(X,'replikacja w cytoplazmie',270,170,mu,11,'center')}}
  else if(s===4){for(let i=0;i<6;i++)virion(90+i*70,150,13,env)}
  else{for(let i=0;i<6;i++)virion(60+i*80,kind==='naked'?40+(i%2)*20:30,13,env);if(kind==='naked'){X.strokeStyle=C.R;X.setLineDash([6,5]);X.lineWidth=3;X.beginPath();X.moveTo(0,70);X.lineTo(540,70);X.stroke();X.setLineDash([]);txt(X,'liza komórki',270,100,C.R,12,'center','700')}}
  el.querySelector('#viR').textContent=`${s+1}. ${S[s]}`;el.querySelector('#viN').textContent=d[s+1]};draw()}};

/* ---------- płyn mózgowo-rdzeniowy ---------- */
W.m_csf={t:'Płyn mózgowo-rdzeniowy: bakteryjne czy wirusowe zapalenie opon?',f(el){
 const C2=[{n:'prawidłowy',w:'wodojasny',c:3,t:'limfocyty',b:30,g:.65,l:1.8,d:'Wartości prawidłowe: < 5 komórek/µl, białko 15–45 mg/dl, glukoza ok. 60% stężenia w surowicy.'},
  {n:'bakteryjne',w:'mętny, ropny',c:3200,t:'neutrofile 90%',b:280,g:.18,l:8.5,d:'Ropny płyn, tysiące neutrofilów, wysokie białko, niska glukoza i wysokie mleczany. Natychmiast antybiotyk (cefalosporyna III gen. + ampicylina u > 50 lat) i deksametazon; preparat Grama i posiew, PCR.'},
  {n:'wirusowe',w:'przejrzysty',c:180,t:'limfocyty 85%',b:60,g:.6,l:2.2,d:'Umiarkowana pleocytoza limfocytarna, prawidłowa glukoza – najczęściej enterowirusy. W pierwszych godzinach mogą przeważać neutrofile. PCR z płynu rozstrzyga; przy podejrzeniu HSV – acyklowir.'},
  {n:'gruźlicze',w:'opalizujący, „pajęczynka”',c:250,t:'limfocyty 80%',b:320,g:.2,l:6,d:'Podostry początek, limfocyty, bardzo wysokie białko i niska glukoza. Rozpoznanie: PCR (Xpert), hodowla, duża objętość płynu; leczenie przeciwprątkowe + steroidy.'},
  {n:'kryptokokowe',w:'przejrzysty, wysokie ciśnienie',c:40,t:'limfocyty',b:90,g:.35,l:3.2,d:'Chory z AIDS (CD4 < 100/µl); bardzo wysokie ciśnienie płynu. Antygen kryptokokowy, tusz chiński; amfoterycyna B z flucytozyną i nakłucia odbarczające.'},
  {n:'po częściowym leczeniu',w:'lekko mętny',c:600,t:'neutrofile 60%',b:120,g:.4,l:4,d:'Wcześniejszy antybiotyk zaciera obraz i „odcina” posiew – pomagają PCR i oznaczanie antygenów w supernatancie.'}];
 el.innerHTML=btns('cs',C2.map(c=>c.n))+`<div id="csL" class="mk-res"></div><p class="big" id="csR"></p><p class="note" id="csN"></p>`;
 const X=cv(el,540,180),ink=css('--ink'),mu=css('--mute');let k=0;
 const draw=()=>{const c=C2[k];X.clearRect(0,0,540,180);
  X.fillStyle=k===1?'#efe9cf':k===3||k===5?'#f7f5ee':'#f2f8fb';X.strokeStyle='#b9c4c8';X.lineWidth=2;X.beginPath();X.moveTo(180,20);X.lineTo(190,150);X.quadraticCurveTo(220,172,250,150);X.lineTo(260,20);X.closePath();X.fill();X.stroke();
  const n=Math.min(90,Math.round(Math.sqrt(c.c)*1.6));for(let i=0;i<n;i++){const x=192+Math.random()*56,y=30+Math.random()*115;const neut=c.t.includes('neutro')&&Math.random()<.8;
   X.fillStyle=neut?'#f3c7bf':'#cfe3f5';X.strokeStyle=neut?'#c0392b':'#2f6fb0';X.lineWidth=1;X.beginPath();X.arc(x,y,3.4,0,6.283);X.fill();X.stroke()}
  txt(X,c.w,330,60,ink,13,'left','700');txt(X,'komórki: '+c.c+'/µl',330,86,mu,12,'left');txt(X,c.t,330,108,mu,12,'left');
  el.querySelector('#csL').innerHTML=[['wygląd',c.w],['komórki',c.c+'/µl ('+c.t+')'],['białko',c.b+' mg/dl (norma 15–45)'],['glukoza PMR / surowica',c.g.toFixed(2)+(c.g<.4?' ↓':'')],['mleczany',c.l+' mmol/l'+(c.l>3.5?' ↑':'')]].map(([a,b])=>`<div class="mk-row"><span>${a}</span><b>${b}</b></div>`).join('');
  el.querySelector('#csR').textContent=k===0?'Płyn prawidłowy':'Obraz: '+c.n+' zapalenie opon';el.querySelector('#csN').textContent=c.d};
 pick(el,'cs',i=>{k=i;draw()});draw()}};

/* ---------- posiew krwi ---------- */
W.m_blood={t:'Posiew krwi: zakażenie czy zanieczyszczenie?',f(el){
 const K=[{n:'S. aureus w 3 z 4 butelek po 12 h',v:1,d:'S. aureus we krwi zawsze traktuje się jako zakażenie – nawet z jednej butelki. Konieczne: kontrolne posiewy po 48–72 h, echokardiografia, poszukiwanie ogniska i co najmniej 14 dni leczenia dożylnego.'},
  {n:'CoNS w 1 z 4 butelek po 3 dniach',v:0,d:'Gronkowiec koagulazo-ujemny w jednej butelce, z długim czasem do uzyskania wyniku dodatniego, u chorego bez ciała obcego – najpewniej zanieczyszczenie z mikrobioty skóry. Ocena kliniczna i powtórzenie posiewu.'},
  {n:'CoNS w 3 z 4 butelek u chorego z cewnikiem centralnym',v:1,d:'Ten sam szczep w kilku zestawach u chorego z cewnikiem przemawia za zakażeniem odcewnikowym – rozważ usunięcie cewnika.'},
  {n:'E. coli w 2 z 2 butelek u chorej z odmiedniczkowym zapaleniem nerek',v:1,d:'Pałeczka Gram-ujemna we krwi to zawsze zakażenie; obraz zgodny z urosepsą.'},
  {n:'Cutibacterium acnes w 1 butelce po 5 dniach',v:0,d:'Typowe zanieczyszczenie ze skóry – chyba że chory ma protezę barku, zastawkę lub zastawkę komorową, gdzie bywa prawdziwym patogenem.'},
  {n:'Candida albicans w 1 butelce',v:1,d:'Kandydemia – zawsze znacząca. Usuń cewnik, podaj echinokandynę, zbadaj dno oka, powtarzaj posiewy.'},
  {n:'Bacillus (nie anthracis) w 1 butelce',v:0,d:'Zwykle zanieczyszczenie ze środowiska – chyba że chory ma cewnik lub bakteria rośnie w kilku zestawach.'},
  {n:'posiew z cewnika dodatni 3 h przed posiewem z żyły obwodowej',v:1,d:'Różnica czasu do dodatniego wyniku (DTP) ≥ 2 h wskazuje, że źródłem jest cewnik naczyniowy.'}];
 el.innerHTML=`<p class="note">Oceń wynik: zakażenie czy zanieczyszczenie? Kliknij przypadek, a potem odpowiedz.</p>`+btns('bl',K.map((k,i)=>'przypadek '+(i+1)))+`<p class="big" id="blQ"></p><div class="row fzb"><button class="sec" data-ba="1">zakażenie</button><button class="sec" data-ba="0">zanieczyszczenie</button></div><p class="note" id="blN"></p>`;
 let k=0;const draw=()=>{el.querySelector('#blQ').textContent=K[k].n;el.querySelector('#blN').textContent='';el.querySelectorAll('[data-ba]').forEach(b=>b.classList.remove('on'))};
 pick(el,'bl',i=>{k=i;draw()});
 el.querySelectorAll('[data-ba]').forEach(b=>b.onclick=()=>{const v=+b.dataset.ba;b.classList.add('on');
  el.querySelector('#blN').innerHTML=(v===K[k].v?'<b>Dobrze.</b> ':'<b>Nie.</b> ')+K[k].d});draw()}};

/* ---------- ZUM ---------- */
W.m_uti={t:'Posiew moczu: czy to znamienna bakteriuria?',f(el){
 el.innerHTML=btns('utP',['kobieta z objawami zapalenia pęcherza','bezobjawowa kobieta','kobieta w ciąży bez objawów','mężczyzna z objawami','chory z cewnikiem','mocz z nakłucia nadłonowego'])+
  slider('utC','liczba bakterii (log₁₀ CFU/ml)',2,6,5,1)+btns('utB',['jeden gatunek uropatogenu','trzy różne gatunki w małej liczbie'])+`<p class="big" id="utR"></p><p class="note" id="utN"></p>`;
 const X=cv(el,540,220),ink=css('--ink'),mu=css('--mute');let p=0,mix=0;
 pick(el,'utP',i=>{p=i;draw()});pick(el,'utB',i=>{mix=i;draw()});el.querySelector('#utC').oninput=draw;
 const TH=[3,5,5,3,3,0];
 function draw(){const lg=val(el,'utC','',v=>'10^'+v);X.clearRect(0,0,540,220);
  X.fillStyle='#f6d9d4';X.beginPath();X.arc(160,110,95,0,6.283);X.fill();X.strokeStyle='#c0675a';X.stroke();
  const n=Math.min(300,Math.round(Math.pow(10,lg)/Math.pow(10,2)*1.2));
  for(let i=0;i<n;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*90;dot(X,160+Math.cos(a)*r,110+Math.sin(a)*r,mix?2.6:3.2,mix&&i%3===1?'#f2f2f2':mix&&i%3===2?'#dfe8c9':'#f3e39b')}
  txt(X,'posiew ezą kalibrowaną 1 µl',160,218,mu,10,'center');
  txt(X,'wynik: 10^'+lg+' CFU/ml',300,60,ink,15,'left','700');txt(X,'próg dla tej sytuacji: '+(TH[p]?'≥ 10^'+TH[p]:'każda liczba'),300,90,mu,12,'left');
  const znam=mix?false:lg>=TH[p];
  let r,t;
  if(mix){r='Prawdopodobne zanieczyszczenie próbki';t='Wzrost kilku gatunków w małej liczbie zwykle oznacza zanieczyszczenie mikrobiotą okolicy cewki – powtórz badanie z prawidłowo pobranej próbki (środkowy strumień, po umyciu).'}
  else if(p===2){r=znam?'Znamienna bakteriuria – w ciąży wymaga leczenia':'Poniżej progu';t='Bezobjawową bakteriurię leczy się tylko u kobiet w ciąży i przed zabiegami urologicznymi naruszającymi błonę śluzową (ryzyko odmiedniczkowego zapalenia nerek i porodu przedwczesnego).'}
  else if(p===1){r=znam?'Bezobjawowa bakteriuria (potwierdź drugą próbką)':'Poniżej progu';t='U osoby bez objawów dodatni posiew nie jest wskazaniem do antybiotyku (poza ciążą i zabiegami urologicznymi). Leczenie zwiększa ryzyko oporności i zakażenia C. difficile.'}
  else if(p===5){r='Każda liczba bakterii jest znamienna';t='Mocz pobrany przez nakłucie nadłonowe jest jałowy – każdy wzrost oznacza zakażenie.'}
  else{r=znam?'Znamienna bakteriuria – rozpoznanie ZUM':'Poniżej progu dla tej sytuacji';t=p===0?'U kobiety z objawami zapalenia pęcherza wystarcza już ≥ 10³ CFU/ml uropatogenu; klasyczny próg Kassa (10⁵) był ustalony dla bezobjawowej bakteriurii. Leczenie: fosfomycyna jednorazowo, nitrofurantoina 5 dni lub piwmecylinam.':p===3?'U mężczyzny z objawami próg jest niższy (10³–10⁴); rozważ zajęcie gruczołu krokowego i dłuższe leczenie.':'U chorego z cewnikiem dodatni posiew bez objawów to zwykle kolonizacja – nie leczy się jej. Mocz pobiera się z portu cewnika, nigdy z worka.'}
  el.querySelector('#utR').textContent=r;el.querySelector('#utN').textContent=t}
 draw()}};
Object.assign(WIDGETS,W);})();
