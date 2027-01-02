/* Fizjologia – interaktywne schematy i animacje. Napisane od zera dla Indukcji. */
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
const axes=(x,x0,y0,x1,y1,lx,ly,ink)=>{x.strokeStyle=ink;x.lineWidth=1;x.beginPath();x.moveTo(x0,y1);x.lineTo(x0,y0);x.lineTo(x1,y0);x.stroke();x.fillStyle=ink;x.font='11px system-ui';x.textAlign='right';x.fillText(lx,x1,y0+16);x.save();x.translate(x0-26,(y0+y1)/2);x.rotate(-Math.PI/2);x.textAlign='center';x.fillText(ly,0,0);x.restore();x.textAlign='left'};
const txt=(x,s,a,b,col,size=11,al='left',wt='')=>{x.fillStyle=col;x.font=`${wt} ${size}px system-ui`;x.textAlign=al;x.fillText(s,a,b);x.textAlign='left'};
const line=(x,pts,col,w=2,dash)=>{x.strokeStyle=col;x.lineWidth=w;x.setLineDash(dash||[]);x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.setLineDash([])};
const dot=(x,a,b,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,6.283);x.fill()};
/* ---------- 1. Komórka nerwowa ---------- */
W.f_rest={t:'Potencjał spoczynkowy – równanie Nernsta i Goldmana',f(el){
 el.innerHTML=slider('rK','K⁺ na zewnątrz',2,10,4,.5,' mmol/l')+slider('rN','Na⁺ na zewnątrz',115,160,142,1,' mmol/l')+slider('rP','przepuszczalność Na⁺ względem K⁺ (pNa/pK)',.01,.5,.04,.01)+`<p class="big" id="rR"></p><p class="note" id="rT"></p>`;
 const X=cv(el,520,150),ink=css('--ink'),mu=css('--mute');
 const draw=()=>{const Ko=val(el,'rK',' mmol/l'),No=val(el,'rN',' mmol/l'),p=val(el,'rP','',v=>v.toFixed(2)),Ki=140,Ni=12,Clo=110,Cli=10,pCl=.45,k=61.5;
  const EK=k*Math.log10(Ko/Ki),ENa=k*Math.log10(No/Ni),Vm=k*Math.log10((Ko+p*No+pCl*Cli)/(Ki+p*Ni+pCl*Clo));
  X.clearRect(0,0,520,150);const sx=v=>30+(v+110)*2.6;line(X,[[sx(-110),80],[sx(70),80]],mu,1);
  for(let v=-100;v<=60;v+=20){line(X,[[sx(v),76],[sx(v),84]],mu,1);txt(X,v,sx(v),100,mu,10,'center')}txt(X,'mV',sx(70),100,mu,10,'center');
  const mk=(v,c,l,up)=>{line(X,[[sx(v),up?40:80],[sx(v),up?80:120]],c,2);txt(X,l+' '+v.toFixed(0),sx(v),up?34:134,c,11,'center','600')};
  mk(EK,C.T,'E(K⁺)',1);mk(ENa,C.R,'E(Na⁺)',1);mk(Vm,C.O,'Vm',0);dot(X,sx(Vm),80,6,C.O);
  el.querySelector('#rR').textContent=`Potencjał spoczynkowy ≈ ${Vm.toFixed(0)} mV`;
  el.querySelector('#rT').textContent=Ko>5.5?'Hiperkaliemia: mniejszy gradient K⁺ – błona ulega depolaryzacji. Początkowo pobudliwość rośnie, a przy dłuższej depolaryzacji kanały sodowe się inaktywują i pobudliwość spada (ryzyko zaburzeń rytmu serca).':Ko<3.5?'Hipokaliemia: potencjał spoczynkowy bardziej ujemny (hiperpolaryzacja) – do progu trzeba silniejszego bodźca; osłabienie mięśni.':p>.15?'Duża przepuszczalność dla Na⁺ przesuwa potencjał w stronę E(Na⁺) – tak działa otwarcie kanałów sodowych.':'W spoczynku błona przepuszcza głównie K⁺, dlatego potencjał leży blisko E(K⁺). Pompa Na⁺/K⁺ utrzymuje gradienty i sama dokłada ok. −3 do −5 mV (3 Na⁺ na zewnątrz, 2 K⁺ do środka).'};
 el.querySelectorAll('input').forEach(i=>i.oninput=draw);draw()}};

W.f_ap={t:'Potencjał czynnościowy – model Hodgkina i Huxleya',f(el){
 el.innerHTML=slider('aS','siła bodźca',0,30,10,1,' µA/cm²')+slider('aD','drugi bodziec po',2,25,12,1,' ms')+btns('aB',['bez leków','TTX – blok kanałów Na⁺','TEA – blok kanałów K⁺'])+`<div class="row fzb"><button class="pri" id="aGo">▶ Pobudź</button></div><p class="big" id="aR"></p><p class="note" id="aN"></p>`;
 const X=cv(el,540,300),ink=css('--ink'),mu=css('--mute');let blk=0,res=null,tt=0;
 const sim=()=>{const I0=+el.querySelector('#aS').value,d2=+el.querySelector('#aD').value;let V=-65,m=.053,h=.596,n=.318;const dt=.01,out=[];
  const gNa=blk===1?0:120,gK=blk===2?0:36;
  for(let i=0;i<=3500;i++){const t=i*dt,I=(t>=2&&t<3)||(t>=2+d2&&t<3+d2)?I0:0;
   const am=Math.abs(V+40)<1e-6?1:.1*(V+40)/(1-Math.exp(-(V+40)/10)),bm=4*Math.exp(-(V+65)/18),ah=.07*Math.exp(-(V+65)/20),bh=1/(1+Math.exp(-(V+35)/10)),an=Math.abs(V+55)<1e-6?.1:.01*(V+55)/(1-Math.exp(-(V+55)/10)),bn=.125*Math.exp(-(V+65)/80);
   m+=dt*(am*(1-m)-bm*m);h+=dt*(ah*(1-h)-bh*h);n+=dt*(an*(1-n)-bn*n);const gna=gNa*m*m*m*h,gk=gK*n**4;V+=dt*(I-gna*(V-50)-gk*(V+77)-.3*(V+54.4));
   if(i%5===0)out.push([t,V,gna,gk,I])}return out};
 const draw=k=>{X.clearRect(0,0,540,300);const px=t=>50+t*13.9,pv=v=>20+(60-v)*1.25,pg=g=>290-g*1.6;
  axes(X,50,200,535,10,'czas (ms)','mV',mu);[-80,-40,0,40].forEach(v=>{txt(X,v,44,pv(v)+4,mu,10,'right');line(X,[[50,pv(v)],[535,pv(v)]],mu,.3)});
  line(X,[[50,pv(-55)],[535,pv(-55)]],C.Y,1,[4,3]);txt(X,'próg ≈ −55',532,pv(-55)-4,C.Y,10,'right');
  line(X,[[50,290],[535,290]],mu,1);txt(X,'przewodność',52,218,mu,10);
  const s=res.slice(0,k);line(X,s.map(r=>[px(r[0]),pg(r[2])]),C.R,1.6);line(X,s.map(r=>[px(r[0]),pg(r[3])]),C.T,1.6);line(X,s.map(r=>[px(r[0]),pv(r[1])]),C.O,2.4);
  s.forEach(r=>{if(r[4])line(X,[[px(r[0]),200],[px(r[0]),194]],C.P,2)});
  txt(X,'gNa',500,232,C.R,11,'left','600');txt(X,'gK',500,248,C.T,11,'left','600');txt(X,'Vm',500,30,C.O,11,'left','600')};
 const run=()=>{res=sim();tt=0;const n=res.filter((r,i)=>i&&r[1]>0&&res[i-1][1]<=0).length;
  el.querySelector('#aR').textContent=blk===1?'Brak potencjału czynnościowego':n===0?'Bodziec podprogowy – tylko lokalna odpowiedź':n===1?'Jeden potencjał czynnościowy':'Dwa potencjały czynnościowe';
  el.querySelector('#aN').textContent=blk===1?'Tetrodotoksyna (jad ryby fugu) blokuje kanały Na⁺ – tak działają też miejscowo lidokaina i bupiwakaina.':blk===2?'Bez kanałów K⁺ repolaryzacja jest bardzo powolna – potencjał się wydłuża.':n===1&&+el.querySelector('#aS').value>=6?'Drugi bodziec w czasie refrakcji nie wywołał potencjału. Wydłuż odstęp, by zobaczyć refrakcję względną (potrzebny silniejszy bodziec), a potem pełny powrót pobudliwości.':'Faza depolaryzacji: szybkie otwarcie kanałów Na⁺ (czerwony). Repolaryzacja: inaktywacja Na⁺ i wolniejsze otwarcie K⁺ (niebieski), z krótką hiperpolaryzacją następczą.'};
 loop(el,dt=>{if(!res)return;if(tt<res.length){tt=Math.min(res.length,tt+Math.ceil(dt*500));draw(tt)}});
 pick(el,'aB',i=>{blk=i;run()});el.querySelector('#aGo').onclick=run;el.querySelectorAll('input').forEach(i=>i.oninput=()=>{val(el,'aS',' µA/cm²');val(el,'aD',' ms')});run()}};

W.f_cond={t:'Przewodzenie ciągłe i skokowe',f(el){
 el.innerHTML=btns('cB',['włókno C (bez mieliny)','włókno Aδ','włókno Aα (gruba mielina)'],2)+`<p class="note" id="cN"></p>`;
 const X=cv(el,540,210),ink=css('--ink'),mu=css('--mute');let ty=2,t=0;const V=[1,15,100],D=['0,4–1,2 µm · 0,5–2 m/s · ból tępy, AUN zazwojowe','2–5 µm · 12–30 m/s · ból ostry, zimno','12–20 µm · 70–120 m/s · motoneurony α, wrzecionka mięśniowe'];
 const info=()=>el.querySelector('#cN').textContent=D[ty]+'. Mielina izoluje aksolemę, więc potencjał powstaje tylko w przewężeniach Ranviera (kanały Na⁺ są tam skupione) – szybciej i taniej energetycznie.';
 pick(el,'cB',i=>{ty=i;t=0;info()});info();
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,210);const my=ty>0,L=500,x0=20,spd=V[ty]*2.2+6;const pos=(t*spd)%(L+80)-40;
  /* akson */
  X.fillStyle=C.Gl;X.fillRect(x0,92,L,26);if(my){for(let s=0;s<L;s+=60){X.fillStyle=C.Yl;X.strokeStyle=C.Y;X.lineWidth=1.2;X.beginPath();X.roundRect(x0+s+5,84,50,42,12);X.fill();X.stroke()}}
  let act=pos;if(my){act=Math.floor(Math.max(0,pos)/60)*60+2}
  for(let s=my?2:0;s<L;s+=my?60:4){const d=Math.abs(s-act);if(d<(my?1:30)){X.fillStyle=C.R;X.globalAlpha=my?.9:1-d/30;X.fillRect(x0+s-(my?2:2),88,my?6:4,34);X.globalAlpha=1}}
  txt(X,my?'przewężenia Ranviera – „skoki” potencjału':'fala depolaryzacji przesuwa się odcinek po odcinku',270,60,ink,12,'center','600');
  txt(X,'kierunek przewodzenia →',270,160,mu,11,'center');txt(X,`prędkość ~${V[ty]===1?'1':V[ty]===15?'15':'100'} m/s`,270,180,C.O,13,'center','700')})}};

/* ---------- 2. Synapsa ---------- */
W.f_syn={t:'Złącze nerwowo-mięśniowe krok po kroku (z lekami)',f(el){
 el.innerHTML=btns('sB',['bez leków','toksyna botulinowa','neostygmina','kurara (rokuronium)','sukcynylocholina'])+`<div class="row fzb"><button class="pri" id="sGo">▶ Wyślij impuls</button></div><p class="big" id="sR"></p><p class="note" id="sN"></p>`;
 const X=cv(el,540,370),ink=css('--ink'),mu=css('--mute');let drug=0,t=9,pts=[],epp=[];
 const N=['Potencjał dociera do zakończenia → otwierają się kanały Ca²⁺ → pęcherzyki uwalniają ACh → receptory nikotynowe (kanały Na⁺/K⁺) → potencjał płytki końcowej (EPP) przekracza próg → potencjał czynnościowy włókna mięśniowego. Acetylocholinoesteraza rozkłada ACh w ciągu milisekund.','Toksyna botulinowa tnie białka SNARE – pęcherzyki nie łączą się z błoną, ACh się nie uwalnia: porażenie wiotkie.','Neostygmina hamuje acetylocholinoesterazę: ACh działa dłużej, EPP jest większy i trwa dłużej – odwraca blok kurarą, leczy miastenię.','Kurara i rokuronium konkurują z ACh o receptor: EPP nie sięga progu – porażenie wiotkie bez depolaryzacji.','Sukcynylocholina działa jak ACh, ale nie jest rozkładana przez AChE: utrzymująca się depolaryzacja inaktywuje kanały Na⁺ (blok depolaryzacyjny, najpierw drżenia mięśniowe).'];
 const go=()=>{t=0;pts=[];epp=[];el.querySelector('#sR').textContent='';el.querySelector('#sN').textContent=N[drug]};
 pick(el,'sB',i=>{drug=i;go()});el.querySelector('#sGo').onclick=go;el.querySelector('#sN').textContent=N[0];
 const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(3);
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,370);
  /* zakończenie nerwowe */
  X.fillStyle=C.Tl;X.strokeStyle=C.T;X.lineWidth=1.6;X.beginPath();X.moveTo(60,0);X.lineTo(60,60);X.quadraticCurveTo(60,130,150,130);X.lineTo(330,130);X.quadraticCurveTo(420,130,420,60);X.lineTo(420,0);X.closePath();X.fill();X.stroke();
  txt(X,'zakończenie aksonu (motoneuron α)',240,22,C.T,11,'center','700');
  /* mięsień */
  X.fillStyle=C.Rl;X.strokeStyle=C.R;X.beginPath();X.moveTo(30,170);for(let x=30;x<=450;x+=30)X.lineTo(x+15,x%60?176:164);X.lineTo(450,170);X.lineTo(450,230);X.lineTo(30,230);X.closePath();X.fill();X.stroke();txt(X,'błona postsynaptyczna (płytka końcowa)',240,222,C.R,11,'center','700');
  /* receptory */
  const blocked=drug===3;for(let x=90;x<=390;x+=50){X.fillStyle=blocked?C.G:C.B;X.fillRect(x-5,160,10,14)}
  /* AP w aksonie */
  const ap=Math.min(1,t/0.8);if(t<1.2){dot(X,240,10+ap*80,8,C.O);txt(X,'impuls',256,14+ap*80,C.O,10)}
  /* kanały Ca i jony */
  if(t>0.8&&t<2){for(let i=0;i<3;i++)dot(X,70+i*160+ (t*30%20),120-(t-0.8)*20,3,C.Y)}
  /* pęcherzyki */
  const rel=drug!==1&&t>1.2;for(let i=0;i<8;i++){const vx=110+i*35,vy=70+(i%2)*20;const fy=rel&&t<2?vy+(t-1.2)*60*(i%3===0?1:.2):vy;X.strokeStyle=C.P;X.fillStyle=C.Pl;X.beginPath();X.arc(vx,Math.min(fy,118),10,0,6.283);X.fill();X.stroke();if(!(rel&&i%3===0&&t>1.8))for(let j=0;j<3;j++)dot(X,vx-4+j*4,Math.min(fy,118),1.8,C.P)}
  if(rel&&t>1.8&&!pts.length)for(let i=0;i<40;i++)pts.push({x:110+rnd()*240,y:132,vy:20+rnd()*30,life:drug===2||drug===4?3.5:1.2,bound:0});
  pts.forEach(p=>{p.life-=dt*(drug===2||drug===4?.35:1);if(p.life<=0)return;p.y=Math.min(160,p.y+p.vy*dt);dot(X,p.x,p.y,2.4,drug===4?C.K:C.P)});
  /* AChE */
  for(let x=115;x<=365;x+=50){X.fillStyle=drug===2?C.G:C.Y;X.fillRect(x-4,144,8,8)}txt(X,'AChE',470,150,mu,10);txt(X,'ACh',470,134,C.P,10);txt(X,'Ca²⁺',470,118,C.Y,10);txt(X,'receptor N',470,168,C.B,10);
  /* wykres EPP */
  const gx=30,gy=362,gw=480;line(X,[[gx,gy],[gx+gw,gy]],mu,1);line(X,[[gx,gy-70],[gx+gw,gy-70]],C.Y,1,[4,3]);txt(X,'próg',gx+gw,gy-74,C.Y,10,'right');txt(X,'potencjał płytki końcowej',gx,gy-84,mu,10);
  const amp={0:100,1:0,2:130,3:45,4:125}[drug],dur={0:.5,1:.5,2:1.2,3:.5,4:4}[drug];
  if(t>1.9){const k=t-1.9,tr=drug===2?.24:.12;epp.push([k,drug===4?amp*Math.min(1,k/.15):amp*(k/tr)*Math.exp(1-k/tr)])}
  line(X,epp.filter(e=>e[0]<2.4).map(([k,a])=>[gx+k*200,gy-a*.9]),C.O,2.2);
  if(t>2.6&&!el.querySelector('#sR').textContent)el.querySelector('#sR').textContent=drug===1||drug===3?'Skurcz nie nastąpił – porażenie wiotkie':drug===4?'Krótkie drżenia, potem blok depolaryzacyjny':'Potencjał czynnościowy mięśnia → skurcz'})}};

/* ---------- 3. Mięśnie ---------- */
W.f_sarc={t:'Sarkomer: długość a siła skurczu',f(el){
 el.innerHTML=slider('mL','długość sarkomeru',1.4,3.8,2.2,.05,' µm')+`<div class="row fzb"><button class="pri" id="mGo">▶ Skurcz (cykl mostków)</button></div><p class="big" id="mR"></p><p class="note" id="mN"></p>`;
 const X=cv(el,540,300),ink=css('--ink'),mu=css('--mute');let anim=0,ph=0;
 const F=L=>L<1.27?0:L<1.67?(L-1.27)/.4*.5:L<2.0?.5+(L-1.67)/.33*.5:L<=2.25?1:L<3.65?1-(L-2.25)/1.4:0;
 el.querySelector('#mGo').onclick=()=>{anim=1.5};
 loop(el,dt=>{let L=+el.querySelector('#mL').value;if(anim>0){anim-=dt;ph+=dt*8;L=Math.max(1.9,L-(1.5-anim)*.2)}el.querySelector('#mLv').textContent=L.toFixed(2)+' µm';
  X.clearRect(0,0,540,300);const cx=270,s=95,half=L/2*s;
  /* linie Z */
  [cx-half,cx+half].forEach(x=>{line(X,[[x,20],[x,130]],C.G,4);txt(X,'Z',x,14,mu,11,'center','700')});line(X,[[cx,24],[cx,126]],C.G,1.5,[3,3]);txt(X,'M',cx,14,mu,11,'center','700');
  /* cienkie filamenty (aktyna) 1,0 µm każdy */
  for(const y of [40,70,100]){for(const sg of [-1,1]){const zx=cx+sg*half;line(X,[[zx,y],[zx-sg*1.0*s,y]],C.R,3)}}
  /* grube (miozyna) 1,6 µm */
  for(const y of [55,85]){X.strokeStyle=C.T;X.lineWidth=7;X.beginPath();X.moveTo(cx-.8*s,y);X.lineTo(cx+.8*s,y);X.stroke();for(let k=-7;k<=7;k++){if(Math.abs(k)<1)continue;const hx=cx+k*.105*s,wob=anim>0?Math.sin(ph+k)*4:0;line(X,[[hx,y],[hx+(k>0?6:-6)+wob*(k>0?1:-1),y+(k%2?-8:8)]],C.T,2)}}
  txt(X,'aktyna (cienkie)',cx+half-4,140,C.R,10,'right');txt(X,'miozyna (grube)',cx,150,C.T,10,'center');
  const ov=Math.max(0,Math.min(1.0,1.0-(half/s-.8)));
  /* krzywa długość–napięcie */
  const gx=60,gy=285,gw=440,gh=100,px=l=>gx+(l-1.2)/2.8*gw;axes(X,gx,gy,gx+gw,gy-gh,'długość sarkomeru (µm)','siła',mu);
  const pts=[];for(let l=1.2;l<=4;l+=.02)pts.push([px(l),gy-F(l)*gh]);line(X,pts,C.O,2.2);[1.6,2.0,2.5,3.0,3.5].forEach(l=>txt(X,l,px(l),gy+12,mu,9,'center'));
  dot(X,px(L),gy-F(L)*gh,6,C.R);
  el.querySelector('#mR').textContent=`Siła ≈ ${Math.round(F(L)*100)}% maksymalnej`;
  el.querySelector('#mN').textContent=L<2?'Za krótko: cienkie filamenty zachodzą na siebie, a grube opierają się o linie Z – mniej skutecznych mostków.':L<=2.25?'Optimum (ok. 2,0–2,2 µm): największa liczba głów miozyny może związać aktynę. Długość mięśnia w spoczynku jest zbliżona do optymalnej.':L<3.65?'Rozciągnięcie: maleje zachodzenie filamentów i liczba mostków. Dla serca ten sam mechanizm tłumaczy prawo Franka–Starlinga w zakresie fizjologicznym.':'Brak zachodzenia filamentów – mięsień nie wytworzy siły czynnej.'})}};

W.f_tet={t:'Sumowanie skurczów i skurcz tężcowy',f(el){
 el.innerHTML=slider('tF','częstotliwość pobudzeń',1,80,5,1,' Hz')+`<p class="big" id="tR"></p><p class="note">Pojedynczy skurcz trwa dłużej niż potencjał czynnościowy, więc kolejne pobudzenie może przyjść, zanim mięsień się rozkurczy. Wapń nie zdąży wrócić do siateczki – siła się sumuje. Przy dużej częstotliwości powstaje skurcz tężcowy zupełny (gładka linia), 3–4 razy silniejszy od pojedynczego.</p>`;
 const X=cv(el,540,230),mu=css('--mute');
 const draw=()=>{const f=val(el,'tF',' Hz');X.clearRect(0,0,540,230);axes(X,40,200,530,20,'czas (0–1 s)','siła',mu);
  const tw=t=>t<0?0:(t/.04)*Math.exp(1-t/.04),T=1/f,pts=[];let mx=0;
  for(let i=0;i<=600;i++){const t=i/600*1.0;let s=0;for(let k=0;k*T<=t&&k*T<.7;k++)s+=tw(t-k*T);const F=3.5*(1-Math.exp(-s/3.5));mx=Math.max(mx,F);pts.push([40+t*490,200-F*45])}
  for(let k=0;k*T<.7;k++)line(X,[[40+k*T*490,200],[40+k*T*490,193]],C.P,2);
  line(X,pts,C.R,2.4);txt(X,'bodźce',44,214,C.P,10);
  el.querySelector('#tR').textContent=f<8?'Pojedyncze skurcze':f<30?'Skurcz tężcowy niezupełny (ząbkowany)':'Skurcz tężcowy zupełny'};
 el.querySelector('#tF').oninput=draw;draw()}};

/* ---------- 4. Czucie i odruchy ---------- */
W.f_adapt={t:'Adaptacja receptorów – szybko i wolno adaptujące',f(el){
 el.innerHTML=slider('dA','siła ucisku',1,10,5,1)+`<p class="note">Receptory wolno adaptujące (np. ciałka Merkla, Ruffiniego, wrzecionka mięśniowe) informują o trwaniu i sile bodźca. Szybko adaptujące (ciałka Paciniego, Meissnera) odpowiadają tylko na zmianę – początek i koniec ucisku, wibrację. Siłę bodźca kodują częstotliwością potencjałów.</p>`;
 const X=cv(el,540,260),mu=css('--mute');
 const draw=()=>{const a=val(el,'dA');X.clearRect(0,0,540,260);const x0=60,x1=520,px=t=>x0+t*(x1-x0);
  txt(X,'bodziec',10,40,mu,11);line(X,[[x0,50],[px(.2),50],[px(.2),50-a*3],[px(.75),50-a*3],[px(.75),50],[x1,50]],C.G,2);
  const spikes=(y,col,lab,fn)=>{txt(X,lab,10,y-10,col,11,'left','600');line(X,[[x0,y],[x1,y]],mu,.6);let acc=0;for(let t=0;t<1;t+=.002){acc+=fn(t)*.002;if(acc>=1){acc-=1;line(X,[[px(t),y],[px(t),y-30]],col,1.6)}}};
  spikes(130,C.B,'Merkel (wolno)',t=>t>.2&&t<.75?a*28*(.55+.45*Math.exp(-(t-.2)/.05)):0);
  spikes(220,C.O,'Pacini (szybko)',t=>(t>.2&&t<.24)||(t>.75&&t<.79)?a*60:0)};
 el.querySelector('#dA').oninput=draw;draw()}};

W.f_reflex={t:'Łuk odruchu kolanowego i hamowanie reciprokalne',f(el){
 el.innerHTML=`<div class="row fzb"><button class="pri" id="kGo">▶ Uderz młoteczkiem w więzadło rzepki</button></div><p class="note" id="kN">Odruch monosynaptyczny: rozciągnięcie wrzecionek mięśnia czworogłowego → włókna Ia → bezpośrednio motoneuron α tego samego mięśnia (skurcz, wyprost podudzia). Równolegle przez interneuron hamujący zostaje wyhamowany motoneuron zginaczy (mięsień dwugłowy uda) – hamowanie reciprokalne.</p>`;
 const X=cv(el,540,340),ink=css('--ink'),mu=css('--mute');let t=9;el.querySelector('#kGo').onclick=()=>t=0;
 const path=(pts,k)=>{const L=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d}let r=k*tot;for(let i=1;i<pts.length;i++){if(r<=L[i-1]){const q=r/L[i-1];return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*q,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*q]}r-=L[i-1]}return pts[pts.length-1]};
 const aff=[[150,196],[170,130],[300,70],[378,70]],eff=[[394,96],[330,140],[240,180],[214,196]],inh=[[398,78],[412,104]],eff2=[[404,108],[330,200],[240,236],[214,250]];
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,340);
  X.fillStyle=C.Gl;X.strokeStyle=C.G;X.lineWidth=1.4;X.beginPath();X.ellipse(420,88,76,52,0,0,6.283);X.fill();X.stroke();X.fillStyle='#d5d8dc';X.beginPath();X.ellipse(420,88,40,30,0,0,6.283);X.fill();txt(X,'rdzeń kręgowy L2–L4',420,156,mu,10,'center','600');
  const k=t<.9?0:Math.min(1,(t-.9)/.25)*Math.max(0,1-(t-1.7)/.6);
  X.fillStyle='#ece5dc';X.fillRect(60,216,230,12);
  X.fillStyle=C.Rl;X.strokeStyle=C.R;X.lineWidth=1.4;X.beginPath();X.ellipse(170,198-k*3,100-k*6,16+k*3,0,0,6.283);X.fill();X.stroke();
  X.fillStyle='#f6e3de';X.beginPath();X.ellipse(170,246,100,14,0,0,6.283);X.fill();X.stroke();
  line(X,[[142,198],[146,192],[150,204],[154,192],[158,198]],C.T,1.6);
  X.save();X.translate(290,222);X.rotate(-k*.7);X.fillStyle='#ece5dc';X.fillRect(-7,0,14,96);X.fillStyle=C.Rl;X.beginPath();X.ellipse(-12,40,9,32,0,0,6.283);X.fill();X.restore();
  dot(X,296,212,8,C.G);if(t<.25)txt(X,'🔨',318,250-t*40,ink,20);
  line(X,aff,C.T,2.4);line(X,eff,C.R,2.4);line(X,inh,C.P,2.2);line(X,eff2,C.P,2.2,[6,4]);dot(X,404,106,6,C.P);dot(X,392,94,5,C.R);
  txt(X,'wrzecionko',122,178,C.T,10,'center','600');txt(X,'m. czworogłowy (prostownik)',170,176,C.R,10,'left','600');txt(X,'zginacze (dwugłowy uda)',170,276,C.R,10,'center','600');txt(X,'rzepka',312,206,mu,10);
  txt(X,'włókno Ia',236,96,C.T,10.5,'left','700');txt(X,'motoneuron α → skurcz',270,158,C.R,10.5,'left','700');txt(X,'interneuron hamujący',330,236,C.P,10.5,'left','700');txt(X,'→ rozluźnienie zginaczy',330,250,C.P,10,'left');
  const mv=(p,t0,dur,col)=>{if(t>t0&&t<t0+dur){const [a,b]=path(p,(t-t0)/dur);dot(X,a,b,6,col)}};
  mv(aff,.05,.4,C.T);mv(eff,.48,.4,C.R);mv([...inh,...eff2],.5,.5,C.P)})}};
/* ---------- 5. Regulacja czynności motorycznych ---------- */
W.f_bg={t:'Jądra podstawne: droga bezpośrednia i pośrednia',f(el){
 el.innerHTML=btns('gB',['zdrowy','choroba Parkinsona','choroba Huntingtona'])+slider('gL','lewodopa (w chorobie Parkinsona)',0,100,0,5,'%')+`<p class="big" id="gR"></p><p class="note" id="gN"></p>`;
 const X=cv(el,540,330),ink=css('--ink'),mu=css('--mute');let mode=0;
 const N={cx:[270,26,'kora ruchowa'],st:[270,96,'prążkowie'],snc:[470,96,'istota czarna (SNc)'],gpe:[150,170,'gałka blada boczna'],stn:[150,246,'j. niskowzgórzowe (STN)'],gpi:[390,210,'GPi / SNr'],th:[390,290,'wzgórze']};
 const draw=()=>{const L=val(el,'gL','%')/100,dopa=mode===1?.05+.8*L:1,D=.5+.5*dopa,I=mode===2?.1:1-.5*dopa,gpe=1-.8*I,stn=1-.8*gpe,gpi=Math.max(0,.3+.8*stn-.5*D),th=Math.max(0,1-gpi);
  const A={cx:.5+.5*th,st:(D+I)/2,snc:dopa,gpe,stn,gpi,th};X.clearRect(0,0,540,330);
  const ar=(a,b,exc,lab,off=0)=>{const [x1,y1]=N[a],[x2,y2]=N[b],an=Math.atan2(y2-y1,x2-x1),sx=x1+Math.cos(an)*26,sy=y1+Math.sin(an)*18,ex=x2-Math.cos(an)*30,ey=y2-Math.sin(an)*20;line(X,[[sx+off,sy],[ex+off,ey]],exc?C.B:C.R,2.2);if(exc){X.fillStyle=C.B;X.beginPath();X.moveTo(ex+off,ey);X.lineTo(ex+off-8*Math.cos(an-.4),ey-8*Math.sin(an-.4));X.lineTo(ex+off-8*Math.cos(an+.4),ey-8*Math.sin(an+.4));X.fill()}else{line(X,[[ex+off-7*Math.sin(an),ey+7*Math.cos(an)],[ex+off+7*Math.sin(an),ey-7*Math.cos(an)]],C.R,3)}if(lab)txt(X,lab,(sx+ex)/2+off+6,(sy+ey)/2,exc?C.B:C.R,9.5)};
  ar('cx','st',1);ar('snc','st',1);txt(X,'dopamina',362,86,C.B,9.5,'center','600');ar('st','gpi',0,'droga bezpośrednia (D1)');ar('st','gpe',0,'pośrednia (D2)');ar('gpe','stn',0);ar('stn','gpi',1);ar('gpi','th',0);
  line(X,[[430,290],[505,290],[505,26],[312,26]],C.B,2,[5,3]);txt(X,'pobudza',500,156,C.B,9.5,'right');txt(X,'korę',500,168,C.B,9.5,'right');
  for(const [k,[x,y,l]] of Object.entries(N)){const a=Math.min(1,A[k]);X.fillStyle=`rgba(232,163,61,${.15+.75*a})`;X.strokeStyle=C.O;X.lineWidth=1.4;X.beginPath();X.roundRect(x-62,y-16,124,32,10);X.fill();X.stroke();txt(X,l,x,y+4,ink,10.5,'center','600')}
  txt(X,'zielone – pobudzenie · czerwone – hamowanie · jaśniejsze tło = mniejsza aktywność',270,322,mu,10,'center');
  el.querySelector('#gR').textContent=th<.45?'Za mało ruchu: hipokineza, spowolnienie, sztywność':th>.9?'Za dużo ruchu: ruchy mimowolne (pląsawica)':'Ruch płynny i prawidłowy';
  el.querySelector('#gN').textContent=mode===1?'Brak dopaminy osłabia drogę bezpośrednią i odhamowuje pośrednią: GPi mocniej hamuje wzgórze. Lewodopa uzupełnia dopaminę i przywraca równowagę.':mode===2?'W chorobie Huntingtona najpierw giną neurony prążkowia drogi pośredniej: GPe zostaje odhamowana, STN i GPi milkną, wzgórze pobudza korę zbyt mocno – ruchy pląsawicze.':'Droga bezpośrednia „wypuszcza” ruch (hamuje GPi, które hamuje wzgórze), droga pośrednia go powstrzymuje. Dopamina wspiera pierwszą (D1) i hamuje drugą (D2).'};
 pick(el,'gB',i=>{mode=i;draw()});el.querySelector('#gL').oninput=draw;draw()}};

/* ---------- 6. Autonomiczny układ nerwowy ---------- */
W.f_aun={t:'Współczulny czy przywspółczulny? Przesuń suwak',f(el){
 el.innerHTML=slider('uS','przewaga: ← przywspółczulny · współczulny →',-100,100,0,5)+`<p class="note" id="uN"></p>`;
 const X=cv(el,540,290),ink=css('--ink'),mu=css('--mute');let ph=0;
 loop(el,dt=>{const s=+el.querySelector('#uS').value/100;el.querySelector('#uSv').textContent=s>0?'współczulny '+Math.round(s*100)+'%':s<0?'przywspółczulny '+Math.round(-s*100)+'%':'równowaga';
  const hr=70+(s>0?s*90:s*25);ph+=dt*hr/60*6.283;X.clearRect(0,0,540,290);
  const box=(x,y,t,sub)=>{X.fillStyle='rgba(127,140,150,.08)';X.beginPath();X.roundRect(x,y,170,136,12);X.fill();txt(X,t,x+85,y+18,ink,11.5,'center','700');txt(X,sub,x+85,y+128,mu,9.5,'center')};
  /* serce */
  box(4,4,'Serce',`${Math.round(hr)}/min · ${s>0?'β1 (NA)':'M2 (ACh)'}`);const b=1+.12*Math.max(0,Math.sin(ph))**8*(1+Math.max(0,s));X.save();X.translate(89,72);X.scale(b,b);X.fillStyle=C.R;X.beginPath();X.moveTo(0,28);X.bezierCurveTo(-40,0,-26,-28,0,-10);X.bezierCurveTo(26,-28,40,0,0,28);X.fill();X.restore();
  /* źrenica */
  box(185,4,'Źrenica',s>0?'rozszerzona – α1, m. rozwieracz':'zwężona – M3, m. zwieracz');const pr=14+s*9;dot(X,270,72,32,'#5b8db8');dot(X,270,72,Math.max(5,pr),'#1f2a30');
  /* oskrzela */
  box(366,4,'Oskrzela',s>0?'rozkurcz – β2 (adrenalina)':'skurcz + śluz – M3');X.strokeStyle=C.Rl;X.lineWidth=14;X.beginPath();X.arc(451,72,26,0,6.283);X.stroke();dot(X,451,72,Math.max(6,18+s*8),'#fbfbfb');
  /* jelito */
  box(4,150,'Przewód pokarmowy',s>0?'motoryka ↓, zwieracze ↑':'perystaltyka ↑, wydzielanie ↑');const amp=6*(1-s*.9);const pts=[];for(let x=20;x<=160;x+=3)pts.push([x,218+amp*Math.sin(x/12-ph*.5)]);line(X,pts,C.O,10);
  /* ślinianki */
  box(185,150,'Ślinianki',s>0?'mało, gęsta ślina':'dużo wodnistej śliny');const n=Math.round(6*(1-s)/2)+1;for(let i=0;i<n;i++){const y=(ph*8+i*20)%60;X.fillStyle='#5b8db8';X.beginPath();X.ellipse(250+(i%3)*20,186+y,4,6,0,0,6.283);X.fill()}
  /* pęcherz */
  box(366,150,'Pęcherz moczowy',s>0?'wypieracz ↓ (β3), zwieracz ↑ (α1)':'wypieracz ↑ (M3) – mikcja');X.fillStyle=C.Yl;X.strokeStyle=C.Y;X.lineWidth=2;X.beginPath();X.ellipse(451,214,30-(s<0?-s*10:0),26-(s<0?-s*8:0),0,0,6.283);X.fill();X.stroke();
  el.querySelector('#uN').textContent=s>.3?'„Walcz lub uciekaj”: noradrenalina z zakończeń zazwojowych i adrenalina z rdzenia nadnerczy. Wyjątki: gruczoły potowe mają włókna współczulne cholinergiczne (M3).':s<-.3?'„Odpoczywaj i traw”: acetylocholina na receptorach muskarynowych. Przedawkowanie inhibitorów cholinoesterazy (np. związki fosforoorganiczne) daje bradykardię, zwężenie źrenic, skurcz oskrzeli i ślinotok.':'Większość narządów ma podwójne unerwienie i stałe, toniczne pobudzenie z obu stron. Naczynia krwionośne są unerwione niemal wyłącznie współczulnie.'})}};

/* ---------- 7. Zmysły ---------- */
W.f_eye={t:'Optyka oka: wady wzroku, akomodacja i korekcja',f(el){
 el.innerHTML=btns('eB',['oko miarowe','krótkowzroczność','nadwzroczność'])+btns('eO',['przedmiot daleko','przedmiot z bliska (25 cm)'])+btns('eA',['20 lat','45 lat','65 lat'])+slider('eK','akomodacja',0,10,0,.5,' D')+slider('eC','soczewka korekcyjna',-5,5,0,.5,' D')+`<p class="big" id="eR"></p><p class="note" id="eN"></p>`;
 const X=cv(el,540,220),ink=css('--ink'),mu=css('--mute');let ty=0,ob=0,age=0;const LEN=[22.3,24.3,20.5],AMP=[10,3,1];
 const draw=()=>{const mx=AMP[age];const ki=el.querySelector('#eK');ki.max=mx;if(+ki.value>mx)ki.value=mx;const acc=val(el,'eK',' D'),cor=val(el,'eC',' D',v=>(v>0?'+':'')+v);
  const V0=ob?-4:0,P=60+acc+cor,Vi=V0+P,d=Vi>0?1336/Vi:999,len=LEN[ty];X.clearRect(0,0,540,220);const lx=150,sc=11,cy=110;
  /* gałka */
  X.strokeStyle=C.G;X.lineWidth=2;X.fillStyle='rgba(127,140,150,.08)';X.beginPath();X.ellipse(lx+len*sc/2-6,cy,len*sc/2+14,88,0,0,6.283);X.fill();X.stroke();
  line(X,[[lx+len*sc,cy-70],[lx+len*sc,cy+70]],C.R,4);txt(X,'siatkówka',lx+len*sc,cy+86,C.R,10,'center','600');
  X.fillStyle=C.Tl;X.strokeStyle=C.T;X.beginPath();X.ellipse(lx,cy,8+acc*.6,34,0,0,6.283);X.fill();X.stroke();txt(X,'soczewka',lx,cy-42,C.T,10,'center');
  if(cor){X.strokeStyle=C.P;X.lineWidth=3;X.beginPath();if(cor<0){X.moveTo(lx-60,cy-36);X.quadraticCurveTo(lx-50,cy,lx-60,cy+36);X.moveTo(lx-44,cy-36);X.quadraticCurveTo(lx-54,cy,lx-44,cy+36)}else{X.moveTo(lx-52,cy-36);X.quadraticCurveTo(lx-64,cy,lx-52,cy+36);X.quadraticCurveTo(lx-40,cy,lx-52,cy-36)}X.stroke();txt(X,(cor>0?'skupiająca +':'rozpraszająca ')+cor+' D',lx-52,cy+54,C.P,10,'center')}
  const fx=lx+d*sc;for(const h of [-26,-13,13,26]){const sx=ob?20:10,sy=ob?cy:cy+h;const hx=lx,hy=cy+h;line(X,[[sx,sy],[hx,hy]],C.Y,1.4);
   const k=(fx-hx);const rx=lx+len*sc,ry=hy+(cy-hy)*(rx-hx)/Math.max(k,1e-3);line(X,[[hx,hy],[rx,Math.max(cy-80,Math.min(cy+80,ry))]],C.Y,1.4)}
  if(ob){dot(X,20,cy,5,C.O);txt(X,'przedmiot',20,cy-10,C.O,10,'center')}else txt(X,'promienie równoległe',10,cy-34,mu,10);
  if(fx>lx&&fx<lx+len*sc+200)dot(X,Math.min(fx,535),cy,4,C.O);
  const err=d-len;el.querySelector('#eR').textContent=Math.abs(err)<.25?'Obraz ostry na siatkówce':err<0?'Obraz przed siatkówką – nieostro':'Obraz za siatkówką – nieostro';
  el.querySelector('#eN').textContent=ty===1?'Krótkowzroczność: gałka jest za długa (lub układ optyczny za silny). Dali nie poprawi akomodacja – potrzebna soczewka rozpraszająca (minus). Z bliska osoba krótkowzroczna widzi dobrze bez okularów.':ty===2?'Nadwzroczność: gałka za krótka. Młoda osoba nadrabia akomodacją (zmęczenie oczu), z wiekiem przestaje wystarczać – pomaga soczewka skupiająca (plus).':age>0&&ob?'Prezbiopia: soczewka z wiekiem twardnieje, a zakres akomodacji maleje (ok. 10 D w wieku 20 lat, 1 D po 60.). Do czytania potrzebna soczewka plus.':'Akomodacja: skurcz mięśnia rzęskowego (przywspółczulnie, M3) rozluźnia więzadełka Zinna, soczewka się uwypukla i jej moc rośnie. Do tego zwężenie źrenic i zbieżność – triada bliży.'};
 pick(el,'eB',i=>{ty=i;draw()});pick(el,'eO',i=>{ob=i;draw()});pick(el,'eA',i=>{age=i;draw()});el.querySelectorAll('input').forEach(i=>i.oninput=draw);draw()}};

W.f_coch={t:'Ślimak: gdzie drga błona podstawna (tonotopia)',f(el){
 el.innerHTML=slider('hF','częstotliwość dźwięku',0,100,50,1)+`<p class="big" id="hR"></p><p class="note">Fala wędrująca biegnie od okienka owalnego. Przy podstawie błona jest wąska i sztywna – rezonują tony wysokie; przy szczycie szeroka i wiotka – tony niskie. Komórki rzęsate zewnętrzne wzmacniają drgania (dlatego badamy otoemisję u noworodków), wewnętrzne przekazują sygnał do nerwu. Hałas i aminoglikozydy niszczą najpierw podstawę – wypada słyszenie wysokich tonów.</p>`;
 const X=cv(el,540,200),mu=css('--mute'),ink=css('--ink');let ph=0;
 loop(el,dt=>{const s=+el.querySelector('#hF').value,f=20*Math.pow(1000,s/100);el.querySelector('#hFv').textContent=f<1000?Math.round(f)+' Hz':(f/1000).toFixed(1)+' kHz';
  const xa=Math.log10(f/165.4+.88)/2.1,xb=1-xa;ph+=dt*8;X.clearRect(0,0,540,200);const x0=40,x1=510,px=q=>x0+q*(x1-x0);
  X.fillStyle='rgba(127,140,150,.1)';X.beginPath();X.moveTo(px(0),100-8);X.lineTo(px(1),100-30);X.lineTo(px(1),100+30);X.lineTo(px(0),100+8);X.closePath();X.fill();
  const pts=[],env=[];for(let q=0;q<=1;q+=.004){const a=q<xb?Math.exp(-(((q-xb)/(.35*xb+.02))**2)):Math.exp(-(((q-xb)/.03)**2));const A=40*a,w=Math.sin(q*60/(xb+.15)-ph)*A;pts.push([px(q),100+w]);env.push([px(q),100-A])}
  line(X,env,C.O,1,[3,3]);line(X,env.map(([a,b])=>[a,200-b]),C.O,1,[3,3]);line(X,pts,C.T,2.4);dot(X,px(xb),100-40,5,C.R);
  txt(X,'podstawa (okienko owalne) – tony wysokie',x0,190,mu,10);txt(X,'szczyt – tony niskie',x1,190,mu,10,'right');
  el.querySelector('#hR').textContent=`Maksimum drgań ok. ${Math.round(xb*35)} mm od podstawy`})}};

/* ---------- 8. Elektrofizjologia serca ---------- */
W.f_cap={t:'Potencjał czynnościowy serca i wpływ układu autonomicznego',f(el){
 el.innerHTML=btns('pB',['kardiomiocyt roboczy (komora)','węzeł zatokowy'])+slider('pA','← nerw błędny · współczulny →',-100,100,0,5)+`<p class="big" id="pR"></p><div class="note" id="pN"></div>`;
 const X=cv(el,540,250),mu=css('--mute'),ink=css('--ink');let ty=0,tt=0;
 const sa=a=>{const mdp=a<0?-60+a*.04:-60+a*.03,slope=a<0?.03*(1+a/100*.4):.03*(1+a/100),th=-40,tdi=(th-mdp)/slope,ap=200;return {mdp,tdi,ap,T:tdi+ap}};
 const vW=(u,a)=>{const apd=300*(1-Math.max(0,a)/100*.25);if(u<2)return -90+u/2*110;if(u<10)return 20-(u-2)*2;if(u<apd*.75)return 4-(u-10)/(apd*.75)*10;if(u<apd)return -6-(u-apd*.75)/(apd*.25)*84;return -90};
 const vS=(u,p)=>{if(u<p.tdi){const q=u/p.tdi;return p.mdp+(-40-p.mdp)*(q*.8+.2*q*q*q)}const w=u-p.tdi;if(w<50)return -40+w/50*50;if(w<p.ap)return 10-(w-50)/(p.ap-50)*(10-p.mdp);return p.mdp};
 pick(el,'pB',i=>{ty=i});
 loop(el,dt=>{const a=+el.querySelector('#pA').value;el.querySelector('#pAv').textContent=a>0?'współczulny '+a+'%':a<0?'błędny '+(-a)+'%':'spoczynek';tt+=dt*1000;
  const p=sa(a),T=ty?p.T:60000/(60000/p.T),hr=60000/p.T;X.clearRect(0,0,540,250);const px=t=>40+t*.19,pv=v=>30+(30-v)*1.6;
  axes(X,40,pv(-100),535,10,'czas (2,5 s)','mV',mu);[-90,-60,-40,0].forEach(v=>{txt(X,v,34,pv(v)+4,mu,10,'right');line(X,[[40,pv(v)],[535,pv(v)]],mu,.25)});
  const pts=[];for(let t=0;t<=2600;t+=2){const u=((t+tt)%p.T);pts.push([px(t),pv(ty?vS(u,p):vW(u,a))])}line(X,pts,ty?C.O:C.R,2.2);
  el.querySelector('#pR').textContent=`Częstość rytmu zatokowego ≈ ${Math.round(hr)}/min`;
  el.querySelector('#pN').innerHTML=ty?'<b>Faza 4</b> – powolna depolaryzacja spoczynkowa: prąd I<sub>f</sub> (kanały HCN, Na⁺, „funny”), potem kanały Ca²⁺ typu T. <b>Faza 0</b> – napływ Ca²⁺ przez kanały typu L (nie Na⁺!). <b>Faza 3</b> – wypływ K⁺. Współczulny (β1, cAMP) przyspiesza I<sub>f</sub>, nerw błędny (M2, otwarcie kanałów K<sub>ACh</sub>) hiperpolaryzuje i zwalnia. Iwabradyna blokuje I<sub>f</sub>.':'<b>Faza 0</b> – szybki napływ Na⁺. <b>1</b> – krótka repolaryzacja (I<sub>to</sub>, K⁺). <b>2</b> – plateau: Ca²⁺ przez kanały typu L równoważy wypływ K⁺ – wapń uruchamia skurcz, a długa refrakcja chroni przed skurczem tężcowym. <b>3</b> – repolaryzacja (I<sub>Kr</sub>, I<sub>Ks</sub>). <b>4</b> – stały potencjał −90 mV (I<sub>K1</sub>). Leki blokujące I<sub>Kr</sub> wydłużają QT.'})}};

/* ---------- 9. EKG ---------- */
W.f_axis={t:'Oś elektryczna serca i odprowadzenia kończynowe',f(el){
 el.innerHTML=slider('xA','kierunek wektora QRS',-180,180,60,5,'°')+`<p class="big" id="xR"></p><p class="note">Załamek jest dodatni, gdy pobudzenie biegnie w stronę dodatniej elektrody odprowadzenia, ujemny – gdy od niej ucieka, a dwufazowy i najmniejszy – gdy biegnie prostopadle. Szybka ocena: QRS dodatni w I i w aVF = oś prawidłowa.</p>`;
 const X=cv(el,540,290),ink=css('--ink'),mu=css('--mute');const Ld=[['I',0],['II',60],['III',120],['aVR',-150],['aVL',-30],['aVF',90]];
 const draw=()=>{const a=val(el,'xA','°');X.clearRect(0,0,540,290);const cx=130,cy=145,R=105;
  X.fillStyle='rgba(47,111,176,.08)';X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,R,-30*Math.PI/180,90*Math.PI/180);X.fill();
  Ld.forEach(([n,g])=>{const r=g*Math.PI/180;line(X,[[cx-R*Math.cos(r),cy-R*Math.sin(r)],[cx+R*Math.cos(r),cy+R*Math.sin(r)]],mu,1);txt(X,n+' +',cx+(R+14)*Math.cos(r),cy+(R+14)*Math.sin(r)+4,ink,10.5,'center','700')});
  const r=a*Math.PI/180;line(X,[[cx,cy],[cx+R*.85*Math.cos(r),cy+R*.85*Math.sin(r)]],C.R,4);dot(X,cx+R*.85*Math.cos(r),cy+R*.85*Math.sin(r),6,C.R);
  Ld.forEach(([n,g],i)=>{const p=Math.cos((a-g)*Math.PI/180),x0=280+(i%2)*130,y0=50+Math.floor(i/2)*90;txt(X,n,x0,y0-22,ink,11,'left','700');line(X,[[x0,y0+10],[x0+110,y0+10]],mu,.6);
   const Rh=Math.max(0,p)*40,S=Math.max(0,-p)*40;line(X,[[x0+10,y0+10],[x0+40,y0+10],[x0+46,y0+14],[x0+54,y0+10-Rh],[x0+62,y0+10+S],[x0+68,y0+10],[x0+110,y0+10]],p>0?C.T:C.R,2)});
  const ax=((a+180)%360)-180;el.querySelector('#xR').textContent=ax>=-30&&ax<=90?'Oś prawidłowa (−30° do +90°)':ax<-30&&ax>=-90?'Odchylenie w lewo (np. blok przedniej wiązki lewej odnogi, przerost LK)':ax>90&&ax<=180?'Odchylenie w prawo (np. przerost prawej komory, zatorowość płucna, u dzieci fizjologicznie)':'Oś nieokreślona (−90° do −180°, „ziemia niczyja”)'};
 el.querySelector('#xA').oninput=draw;draw()}};
/* ---------- 10. Czynność skurczowa serca ---------- */
W.f_pv={t:'Pętla ciśnienie–objętość lewej komory (Frank–Starling)',f(el){
 el.innerHTML=slider('vE','obciążenie wstępne – objętość końcoworozkurczowa',80,200,120,5,' ml')+slider('vA','obciążenie następcze (opór tętniczy)',.8,4,1.6,.1)+slider('vC','kurczliwość (nachylenie ESPVR)',1,5,2.5,.1)+`<p class="big" id="vR"></p><p class="note" id="vN"></p><p class="note" id="vP"></p>`;
 const X=cv(el,540,320),ink=css('--ink'),mu=css('--mute');let ph=0;const V0=10,edp=v=>2*(Math.exp(.018*(v-V0))-1);
 const loopPts=(EDV,Ea,Ees)=>{const ESV=(Ea*EDV+Ees*V0)/(Ees+Ea),ESP=Ees*(ESV-V0),Pad=ESP*.72,P=[];
  for(let i=0;i<=20;i++){const v=ESV+(EDV-ESV)*i/20;P.push([v,edp(v),'napełnianie: zastawka mitralna otwarta'])}
  for(let i=1;i<=10;i++)P.push([EDV,edp(EDV)+(Pad-edp(EDV))*i/10,'skurcz izowolumetryczny: obie zastawki zamknięte (S1)']);
  for(let i=1;i<=24;i++){const q=i/24,v=EDV-(EDV-ESV)*q;P.push([v,Pad+(ESP*1.12-Pad)*Math.sin(q*Math.PI*.8)+ (ESP-Pad)*q*.1,'wyrzut: zastawka aortalna otwarta'])}
  P[P.length-1][1]=ESP;for(let i=1;i<=10;i++)P.push([ESV,ESP+(edp(ESV)-ESP)*i/10,'rozkurcz izowolumetryczny: obie zamknięte (S2)']);return {P,ESV,ESP,SV:EDV-ESV}};
 const base=loopPts(120,1.6,2.5);
 loop(el,dt=>{const EDV=val(el,'vE',' ml'),Ea=val(el,'vA','',v=>v.toFixed(1)),Ees=val(el,'vC','',v=>v.toFixed(1));const L=loopPts(EDV,Ea,Ees);ph=((ph+(dt||0)*1.2)%1+1)%1||0;
  X.clearRect(0,0,540,320);const px=v=>50+v*2.3,py=p=>290-p*1.65;axes(X,50,290,535,20,'objętość LK (ml)','ciśnienie (mmHg)',mu);
  [50,100,150].forEach(v=>txt(X,v,px(v),303,mu,10,'center'));[40,80,120,160].forEach(p=>txt(X,p,44,py(p)+4,mu,10,'right'));
  line(X,[[px(V0),py(0)],[px(V0+170/Ees),py(170)]],C.P,1.4,[5,4]);txt(X,'ESPVR (kurczliwość)',px(V0+150/Ees)+6,py(150),C.P,10);
  const ed=[];for(let v=V0;v<=215;v+=3)ed.push([px(v),py(edp(v))]);line(X,ed,C.G,1.4,[5,4]);txt(X,'EDPVR (podatność)',px(205),py(edp(205))-6,mu,10,'right');
  line(X,base.P.map(([v,p])=>[px(v),py(p)]),mu,1.2);line(X,[...L.P,L.P[0]].map(([v,p])=>[px(v),py(p)]),C.R,2.6);
  const k=Math.min(L.P.length-1,Math.floor(ph*L.P.length)),[cv2,cp,lab]=L.P[k];dot(X,px(cv2),py(cp),7,C.O);
  line(X,[[px(L.ESV),300],[px(EDV),300]],C.O,3);txt(X,'SV',px((L.ESV+EDV)/2),314,C.O,10,'center','700');
  el.querySelector('#vP').textContent='Teraz: '+lab;
  const EF=L.SV/EDV*100;el.querySelector('#vR').textContent=`SV ${Math.round(L.SV)} ml · EF ${Math.round(EF)}% · ESV ${Math.round(L.ESV)} ml · ciśnienie końcowoskurczowe ${Math.round(L.ESP)} mmHg`;
  el.querySelector('#vN').textContent=EDV>140&&Ees>=2?'Większe wypełnienie (obciążenie wstępne) → silniejszy skurcz i większa objętość wyrzutowa: prawo Franka–Starlinga.':Ea>2.4?'Większy opór (np. nadciśnienie, stenoza aortalna): komora wyrzuca mniej krwi przy wyższym ciśnieniu.':Ees>3.2?'Większa kurczliwość (np. pobudzenie β1, dobutamina, naparstnica): ESPVR bardziej stroma, mniejsze ESV, większa frakcja wyrzutowa.':Ees<1.8?'Osłabiona kurczliwość (niewydolność skurczowa): spada EF, rośnie ESV i ciśnienie napełniania.':'Szara pętla to stan wyjściowy. Pole pętli = praca wyrzutowa serca.'})}};

/* ---------- 11. Krążenie ---------- */
W.f_pois={t:'Prawo Poiseuille’a: promień naczynia rządzi przepływem',f(el){
 el.innerHTML=slider('oR','promień naczynia',50,150,100,5,'%')+slider('oH','hematokryt',20,65,45,1,'%')+`<p class="big" id="oV"></p><p class="note">Przepływ = Δp / R, a opór R = 8ηl / (πr⁴). Zmniejszenie promienia o połowę zwiększa opór 16 razy – dlatego tętniczki, zmieniając średnicę, najsilniej regulują przepływ i ciśnienie. Lepkość krwi rośnie głównie z hematokrytem (czerwienica, odwodnienie).</p>`;
 const X=cv(el,540,170),mu=css('--mute');const parts=Array.from({length:60},(_,i)=>({x:Math.random()*540,y:Math.random()*2-1}));
 loop(el,dt=>{const r=val(el,'oR','%')/100,h=val(el,'oH','%');const eta=Math.exp(.024*(h-45)),Q=r**4/eta;X.clearRect(0,0,540,170);const hh=36*r;
  X.fillStyle=C.Rl;X.fillRect(0,85-hh,540,hh*2);line(X,[[0,85-hh],[540,85-hh]],C.R,2);line(X,[[0,85+hh],[540,85+hh]],C.R,2);
  parts.forEach(p=>{const v=Q*(1-p.y*p.y)*120;p.x=(p.x+v*dt)%540;X.fillStyle=C.R;X.beginPath();X.ellipse(p.x,85+p.y*hh*.9,4,2.6,0,0,6.283);X.fill()});
  el.querySelector('#oV').textContent=`Przepływ ${Math.round(Q*100)}% · opór ${Math.round(100/Q)}% wartości wyjściowej`;txt(X,'profil paraboliczny: najszybciej w osi naczynia',270,160,mu,10,'center')})}};

W.f_starl={t:'Siły Starlinga w naczyniu włosowatym',f(el){
 el.innerHTML=btns('qB',['prawidłowo','niewydolność serca','hipoalbuminemia','zapalenie'])+slider('qA','ciśnienie hydrostatyczne – koniec tętniczy',20,60,35,1,' mmHg')+slider('qV','ciśnienie hydrostatyczne – koniec żylny',5,40,15,1,' mmHg')+slider('qO','ciśnienie onkotyczne osocza',8,35,25,1,' mmHg')+slider('qI','ciśnienie onkotyczne płynu śródmiąższowego',0,15,3,1,' mmHg')+`<p class="big" id="qR"></p><p class="note" id="qN"></p>`;
 const X=cv(el,540,200),mu=css('--mute'),ink=css('--ink');const PR=[[35,15,25,3],[38,28,25,3],[35,15,12,3],[37,17,25,12]];
 const set=i=>{[['qA',0],['qV',1],['qO',2],['qI',3]].forEach(([id,k])=>el.querySelector('#'+id).value=PR[i][k]);draw()};
 const draw=()=>{const A=val(el,'qA',' mmHg'),V=val(el,'qV',' mmHg'),O=val(el,'qO',' mmHg'),I=val(el,'qI',' mmHg'),Pi=1;X.clearRect(0,0,540,200);
  X.fillStyle=C.Rl;X.beginPath();X.roundRect(40,70,460,50,25);X.fill();txt(X,'tętniczka →',40,62,C.R,10);txt(X,'→ żyłka',500,62,C.R,10,'right');
  let net=0;for(let i=0;i<=8;i++){const q=i/8,P=A+(V-A)*q,f=(P-Pi)-(O-I),x=60+q*420;net+=f/9;const L=Math.max(-40,Math.min(40,f*2.2));
   const y0=f>0?125:175,y1=f>0?125+Math.abs(L):175-Math.abs(L);line(X,[[x,y0],[x,y1]],f>0?C.T:C.B,3);X.fillStyle=f>0?C.T:C.B;X.beginPath();X.moveTo(x,y1+(f>0?6:-6));X.lineTo(x-5,y1);X.lineTo(x+5,y1);X.fill()}
  txt(X,'niebieskie w dół – filtracja do tkanki · zielone w górę – resorpcja',270,196,mu,10,'center');txt(X,`efektywne ciśnienie: ${(A-Pi-(O-I)).toFixed(0)} → ${(V-Pi-(O-I)).toFixed(0)} mmHg`,270,30,ink,12,'center','600');
  el.querySelector('#qR').textContent=net>6?'Filtracja przewyższa odpływ chłonki – obrzęk':net>0?'Przewaga filtracji – nadmiar odprowadza chłonka (ok. 2–4 l/dobę)':'Przewaga resorpcji';
  el.querySelector('#qN').textContent='Na końcu tętniczym przeważa ciśnienie hydrostatyczne (płyn wychodzi), na żylnym – onkotyczne osocza (płyn wraca). Obrzęk powstaje przy wzroście ciśnienia żylnego (niewydolność serca), spadku albumin (marskość, zespół nerczycowy, niedożywienie), przecieku białek (zapalenie, oparzenia) lub niedrożności chłonki.'};
 pick(el,'qB',set);el.querySelectorAll('input').forEach(i=>i.oninput=draw);draw()}};

/* ---------- 12. Regulacja krążenia ---------- */
W.f_baro={t:'Odruch z baroreceptorów: co się dzieje, gdy wstajesz',f(el){
 el.innerHTML=btns('bB',['zdrowy','neuropatia autonomiczna (np. cukrzyca)','β-bloker'])+`<div class="row fzb"><button class="pri" id="bGo">▶ Wstań z pozycji leżącej</button></div><p class="big" id="bR"></p><p class="note" id="bN"></p>`;
 const X=cv(el,540,300),mu=css('--mute'),ink=css('--ink');let ty=0,t=-1;const G=[[1,1],[0,0],[.25,1]];
 const N=['Po pionizacji ok. 500–800 ml krwi przemieszcza się do żył kończyn dolnych, spada powrót żylny, objętość wyrzutowa i ciśnienie. Baroreceptory zatoki szyjnej i łuku aorty zmniejszają częstotliwość wyładowań → ośrodek w rdzeniu przedłużonym zwiększa aktywność współczulną i hamuje nerw błędny: serce przyspiesza, naczynia się zwężają, ciśnienie wraca w kilkanaście sekund.','Uszkodzone włókna autonomiczne nie przenoszą odruchu: ciśnienie spada i nie wraca, serce nie przyspiesza – hipotonia ortostatyczna (spadek skurczowego ≥ 20 lub rozkurczowego ≥ 10 mmHg w ciągu 3 min), zawroty głowy, omdlenie.','β-bloker hamuje przyspieszenie serca; ciśnienie wraca wolniej i głównie dzięki skurczowi naczyń (receptory α1).'];
 pick(el,'bB',i=>{ty=i;t=-1;el.querySelector('#bN').textContent=N[i]});el.querySelector('#bN').textContent=N[0];el.querySelector('#bGo').onclick=()=>t=0;
 loop(el,dt=>{if(t>=0&&t<30)t+=dt*3;X.clearRect(0,0,540,300);const [gh,gv]=G[ty];
  const mp=s=>{if(s<0)return 93;const drop=22*(1-Math.exp(-s/1.2)),comp=s>1?(.55*gh+.45*gv)*drop*.95*(1-Math.exp(-(s-1)/3)):0;return 93-drop+comp},
   hr=s=>s<.5?65:65+28*gh*(1-Math.exp(-(s-.5)/2))*(1-.35*(1-Math.exp(-Math.max(0,s-8)/8))),br=s=>Math.max(5,60+(mp(s)-93)*3.2),sy=s=>Math.max(5,30-(mp(s)-93)*2.2*((gh+gv)/2||.02));
  const rows=[['ciśnienie średnie (mmHg)',mp,60,100,C.R],['wyładowania baroreceptorów',br,0,70,C.T],['aktywność współczulna',sy,0,80,C.O],['częstość serca (/min)',hr,55,100,C.P]];
  rows.forEach(([l,f,lo,hi],i)=>{const y0=20+i*70,h=52;txt(X,l,44,y0+8,mu,10);line(X,[[40,y0+h],[530,y0+h]],mu,.5);const pts=[];for(let s=-2;s<=Math.min(t<0?-2:t,30);s+=.2)pts.push([40+(s+2)/32*490,y0+h-(Math.max(lo,Math.min(hi,f(s)))-lo)/(hi-lo)*h]);if(pts.length>1)line(X,pts,rows[i][4],2.2);if(i===0&&t<0)line(X,[[40,y0+h-(93-lo)/(hi-lo)*h],[530,y0+h-(93-lo)/(hi-lo)*h]],C.R,2)});
  if(t>=0){const x=40+(Math.min(t,30)+2)/32*490;line(X,[[x,14],[x,290]],ink,.6,[3,3]);txt(X,'wstanie',40+2/32*490,296,ink,10,'center')}
  if(t>=30&&!el.querySelector('#bR').textContent.startsWith('P'))el.querySelector('#bR').textContent=`Po 30 s: ciśnienie ${Math.round(mp(30))} mmHg, HR ${Math.round(hr(30))}/min`;if(t<0)el.querySelector('#bR').textContent=''})}};

/* ---------- 13. Krążenie narządowe ---------- */
W.f_auto={t:'Autoregulacja przepływu mózgowego i rola CO₂',f(el){
 el.innerHTML=slider('zP','ciśnienie tętnicze średnie',30,200,90,5,' mmHg')+slider('zC','PaCO₂',20,80,40,1,' mmHg')+`<p class="big" id="zR"></p><p class="note" id="zN"></p>`;
 const X=cv(el,540,240),mu=css('--mute');
 const cbf=(m,c)=>{const k=Math.max(.45,Math.min(2.1,1+(c-40)*.03));const lo=60,hi=150;const f=m<lo?m/lo:m>hi?1+(m-hi)/hi*1.3:1;return 50*k*f};
 const draw=()=>{const m=val(el,'zP',' mmHg'),c=val(el,'zC',' mmHg');X.clearRect(0,0,540,240);const px=v=>50+(v-20)*2.6,py=q=>210-q*1.5;axes(X,50,210,535,20,'ciśnienie średnie (mmHg)','przepływ (ml/100 g/min)',mu);
  [40,60,100,150,200].forEach(v=>txt(X,v,px(v),223,mu,10,'center'));[25,50,75,100].forEach(q=>txt(X,q,44,py(q)+4,mu,10,'right'));
  X.fillStyle='rgba(75,143,53,.08)';X.fillRect(px(60),20,px(150)-px(60),190);txt(X,'zakres autoregulacji',px(105),34,C.B,10,'center','600');
  [[40,C.G],[c,C.R]].forEach(([cc,col],j)=>{const pts=[];for(let v=20;v<=200;v+=2)pts.push([px(v),py(cbf(v,cc))]);line(X,pts,col,j?2.6:1.2,j?[]:[5,4])});
  dot(X,px(m),py(cbf(m,c)),6,C.O);el.querySelector('#zR').textContent=`Przepływ mózgowy ≈ ${Math.round(cbf(m,c))} ml/100 g/min`;
  el.querySelector('#zN').textContent=c<35?'Hiperwentylacja obniża PaCO₂ → skurcz naczyń mózgowych i spadek przepływu (i objętości krwi w czaszce) – stąd krótkotrwałe obniżenie ciśnienia śródczaszkowego, ale też ryzyko niedokrwienia.':c>45?'Hiperkapnia silnie rozszerza naczynia mózgowe: rośnie przepływ i ciśnienie śródczaszkowe.':m<60?'Poniżej dolnej granicy autoregulacji przepływ zależy biernie od ciśnienia – grozi niedokrwienie mózgu.':m>150?'Powyżej górnej granicy naczynia nie nadążają ze skurczem – hiperperfuzja, obrzęk (encefalopatia nadciśnieniowa). U chorych z przewlekłym nadciśnieniem cała krzywa przesuwa się w prawo.':'Mózg utrzymuje stały przepływ (ok. 50 ml/100 g/min, 15% rzutu serca) mimo zmian ciśnienia – mechanizm miogenny i metaboliczny.'};
 el.querySelectorAll('input').forEach(i=>i.oninput=draw);draw()}};
/* ---------- 14. Oddychanie ---------- */
W.f_spiro={t:'Spirometria: objętości płuc, obturacja i restrykcja',f(el){
 el.innerHTML=btns('yB',['prawidłowo','obturacja (POChP, astma)','restrykcja (włóknienie płuc)'])+`<p class="big" id="yR"></p><p class="note" id="yN"></p>`;
 const X=cv(el,540,300),ink=css('--ink'),mu=css('--mute');let ty=0,t=0;
 const M=[{TLC:5.8,RV:1.2,FRC:2.3,TV:.5,tau:.55},{TLC:6.6,RV:2.6,FRC:3.6,TV:.5,tau:1.6},{TLC:3.8,RV:1,FRC:1.6,TV:.45,tau:.35}];
 const N=['FEV1/FVC ≥ 0,7 (dolna granica normy wg wieku). Objętość zalegająca (RV) i czynnościowa pojemność zalegająca (FRC) nie są mierzalne zwykłą spirometrią – potrzebna pletyzmografia lub rozcieńczanie gazu.','Obturacja: opór dróg oddechowych rośnie, wydech się wydłuża – FEV1/FVC < 0,7, krzywa przepływ–objętość „wklęsła”. Pułapka powietrzna: rośnie RV i FRC (rozdęcie). W astmie obturacja jest zwykle odwracalna po leku rozszerzającym oskrzela.','Restrykcja: płuca mniej podatne (włóknienie) lub ograniczona klatka piersiowa. Maleją TLC i FVC, FEV1/FVC prawidłowe lub podwyższone. Rozpoznanie potwierdza obniżona TLC.'];
 pick(el,'yB',i=>{ty=i;t=0;el.querySelector('#yN').textContent=N[i]});el.querySelector('#yN').textContent=N[0];
 loop(el,dt=>{t=(t+dt)%22;const m=M[ty],FVC=m.TLC-m.RV,ERV=m.FRC-m.RV,IRV=m.TLC-m.FRC-m.TV;X.clearRect(0,0,540,300);
  const V=s=>{if(s<12)return m.FRC+m.TV/2*(1-Math.cos(s/4*6.283));if(s<14)return m.FRC+(m.TLC-m.FRC)*Math.sin((s-12)/2*Math.PI/2);if(s<19)return m.TLC-FVC*(1-Math.exp(-(s-14)/m.tau));return m.RV+(m.FRC-m.RV)*Math.min(1,(s-19)/3)};
  const px=s=>50+s*12.5,py=v=>270-v*36;axes(X,50,270,330,20,'czas (s)','objętość (l)',mu);[1,2,3,4,5,6].forEach(v=>txt(X,v,44,py(v)+4,mu,10,'right'));
  const pts=[];for(let s=0;s<=Math.max(.1,t);s+=.05)pts.push([px(s),py(V(s))]);
  const br=(x,a,b,l,col)=>{line(X,[[x,py(a)],[x,py(b)]],col,2);line(X,[[x-4,py(a)],[x+4,py(a)]],col,2);line(X,[[x-4,py(b)],[x+4,py(b)]],col,2);txt(X,l,x+6,(py(a)+py(b))/2+4,col,10,'left','600')};
  const all=[];for(let s=0;s<=22;s+=.1)all.push([px(s),py(V(s))]);line(X,all,C.Tl,1.2);line(X,pts,C.T,2.4);
  br(336,0,m.RV,'RV',C.G);br(336,m.RV,m.FRC,'ERV',C.O);br(336,m.FRC,m.FRC+m.TV,'TV',C.T);br(336,m.FRC+m.TV,m.TLC,'IRV',C.P);br(372,0,m.TLC,'TLC',C.G);
  line(X,[[50,py(m.FRC)],[330,py(m.FRC)]],C.O,1,[3,3]);txt(X,'FRC',54,py(m.FRC)-4,C.O,9);
  /* krzywa przepływ–objętość */
  const qx=v=>400+(m.TLC-v)*22,qy=f=>150-f*13;line(X,[[396,150],[536,150]],mu,1);line(X,[[400,20],[400,260]],mu,1);txt(X,'przepływ',404,30,mu,10);txt(X,'objętość →',536,164,mu,10,'right');
  const pef=ty===1?5:ty===2?7:9.5,ex=[],ins=[];for(let i=0;i<=40;i++){const q=i/40,v=m.TLC-FVC*q;const f=q<.12?pef*q/.12:pef*(ty===1?Math.pow(1-(q-.12)/.88,2.2):(1-(q-.12)/.88));ex.push([qx(v),qy(f)]);ins.push([qx(v),qy(-Math.sin(q*Math.PI)*(ty===2?4.5:6))])}line(X,ex,C.R,2.2);line(X,ins,C.G,1.6);
  const fev1=FVC*(1-Math.exp(-1/m.tau));el.querySelector('#yR').textContent=`FVC ${FVC.toFixed(1)} l · FEV1 ${fev1.toFixed(1)} l · FEV1/FVC ${(fev1/FVC).toFixed(2)} · TLC ${m.TLC} l`})}};

W.f_hb={t:'Krzywa dysocjacji oksyhemoglobiny',f(el){
 el.innerHTML=slider('oP','pH',7.1,7.7,7.4,.01)+slider('oT','temperatura',34,41,37,.5,' °C')+slider('oB','2,3-BPG',3,8,5,.5,' mmol/l')+slider('oC','karboksyhemoglobina (CO)',0,50,0,5,'%')+btns('oF',['HbA (dorosły)','HbF (płód)'])+`<p class="big" id="oR"></p><p class="note" id="oN"></p>`;
 const X=cv(el,540,270),mu=css('--mute'),ink=css('--ink');let fet=0;
 const draw=()=>{const pH=val(el,'oP','',v=>v.toFixed(2)),T=val(el,'oT',' °C'),B=val(el,'oB',' mmol/l'),co=val(el,'oC','%')/100;
  let P50=(fet?19:26.8)*Math.pow(10,.48*(7.4-pH)+.024*(T-37))*(1+.08*(B-5));P50*=1-.45*co;const n=2.7,S=p=>Math.pow(p,n)/(Math.pow(p,n)+Math.pow(P50,n));const Sm=p=>S(p)*(1-co);
  X.clearRect(0,0,540,270);const px=p=>50+p*4.6,py=s=>240-s*210;axes(X,50,240,530,20,'PO₂ (mmHg)','wysycenie Hb O₂ (%)',mu);[20,40,60,80,100].forEach(p=>txt(X,p,px(p),253,mu,10,'center'));[25,50,75,100].forEach(s=>txt(X,s,44,py(s/100)+4,mu,10,'right'));
  const ref=[],cur=[];for(let p=0;p<=104;p+=1){ref.push([px(p),py(Math.pow(p,n)/(Math.pow(p,n)+Math.pow(26.8,n)))]);cur.push([px(p),py(Sm(p))])}line(X,ref,mu,1.2,[5,4]);line(X,cur,C.R,2.6);
  line(X,[[px(P50),py(0)],[px(P50),py(.5*(1-co))]],C.O,1,[3,3]);txt(X,'P50 = '+P50.toFixed(1),px(P50)+4,py(.06),C.O,10,'left','600');
  const sa=Sm(100),sv=Sm(40);dot(X,px(100),py(sa),5,C.R);dot(X,px(40),py(sv),5,C.T);txt(X,'krew tętnicza',px(100),py(sa)-10,C.R,10,'right');txt(X,'krew żylna',px(40)+6,py(sv)+14,C.T,10);
  const Hb=15,ca=1.34*Hb*sa+.003*100,cvv=1.34*Hb*sv+.003*40;el.querySelector('#oR').textContent=`P50 ${P50.toFixed(1)} mmHg · SaO₂ ${Math.round(sa*100)}% · SvO₂ ${Math.round(sv*100)}% · tkanki pobierają ${(ca-cvv).toFixed(1)} ml O₂/dl`;
  el.querySelector('#oN').textContent=co>0?'Tlenek węgla wiąże Hb ok. 240 razy silniej niż tlen: zmniejsza pojemność tlenową i przesuwa krzywę w lewo (Hb trudniej oddaje O₂). Pulsoksymetr zwykle tego nie wykryje – PaO₂ bywa prawidłowe.':fet?'HbF słabo wiąże 2,3-BPG, więc ma większe powinowactwo do tlenu – płód „zabiera” tlen z krwi matki w łożysku.':P50>29?'Przesunięcie w prawo (efekt Bohra: ↓pH, ↑CO₂, ↑temperatury, ↑2,3-BPG) ułatwia oddawanie tlenu w pracujących tkankach.':P50<24?'Przesunięcie w lewo (zasadowica, hipotermia, ↓2,3-BPG np. w długo przechowywanej krwi) – Hb mocniej trzyma tlen.':'Płaski górny odcinek chroni wysycenie mimo spadku PO₂ (np. w górach), stromy środkowy pozwala oddać dużo tlenu przy niewielkim spadku PO₂ w tkankach.'};
 pick(el,'oF',i=>{fet=i;draw()});el.querySelectorAll('input').forEach(i=>i.oninput=draw);draw()}};

/* ---------- 15. Regulacja oddychania ---------- */
W.f_chemo={t:'Chemoreceptory: wentylacja a CO₂ i O₂',f(el){
 el.innerHTML=slider('kC','PaCO₂',30,70,40,1,' mmHg')+slider('kO','PaO₂',35,120,95,1,' mmHg')+btns('kB',['zdrowy','przewlekła hiperkapnia (ciężka POChP)'])+`<p class="big" id="kR"></p><p class="note" id="kN"></p>`;
 const X=cv(el,540,250),mu=css('--mute');let cr=0;
 const VE=(c,o)=>{const sc=cr?.08:.35,base=Math.max(.15,1+sc*(c-40));const hyp=1+18/Math.max(4,o-25);return Math.min(80,7*base*hyp/1.24)};
 const draw=()=>{const c=val(el,'kC',' mmHg'),o=val(el,'kO',' mmHg');X.clearRect(0,0,540,250);const px=v=>50+(v-30)*11.5,py=w=>220-w*3.6;axes(X,50,220,520,20,'PaCO₂ (mmHg)','wentylacja (l/min)',mu);
  [30,40,50,60,70].forEach(v=>txt(X,v,px(v),233,mu,10,'center'));[10,20,30,40,50].forEach(w=>txt(X,w,44,py(w)+4,mu,10,'right'));
  [[100,C.T,'PaO₂ 100'],[50,C.R,'PaO₂ 50']].forEach(([oo,col,l])=>{const p=[];for(let v=30;v<=70;v+=1)p.push([px(v),py(VE(v,oo))]);line(X,p,col,1.8);txt(X,l,px(66),py(VE(66,oo))-6,col,10,'right','600')});
  dot(X,px(c),py(VE(c,o)),6,C.O);el.querySelector('#kR').textContent=`Wentylacja minutowa ≈ ${VE(c,o).toFixed(1)} l/min`;
  el.querySelector('#kN').textContent=cr?'Przy przewlekłej hiperkapnii chemoreceptory ośrodkowe „przyzwyczajają się” (płyn mózgowo-rdzeniowy wyrównuje pH), a napęd zależy bardziej od hipoksji. Tlen podaje się tak, by SpO₂ wynosiło 88–92% – nadmiar O₂ może nasilić hiperkapnię.':o<60?'PaO₂ poniżej ok. 60 mmHg silnie pobudza kłębki szyjne (nerw IX) i aortalne (nerw X). Hipoksja i hiperkapnia wzmacniają się nawzajem – krzywa staje się bardziej stroma.':'W warunkach prawidłowych oddychanie reguluje głównie CO₂ przez chemoreceptory ośrodkowe na brzusznej powierzchni rdzenia przedłużonego (reagują na H⁺ w płynie mózgowo-rdzeniowym). Wzrost PaCO₂ o 1 mmHg zwiększa wentylację o ok. 2–3 l/min.'};
 pick(el,'kB',i=>{cr=i;draw()});el.querySelectorAll('input').forEach(i=>i.oninput=draw);draw()}};

/* ---------- 16. Krew ---------- */
W.f_coag={t:'Kaskada krzepnięcia: leki, niedobory i badania',f(el){
 el.innerHTML=btns('gB',['bez zmian','heparyna niefrakcjonowana','warfaryna / niedobór wit. K','rywaroksaban, apiksaban','dabigatran','hemofilia A','hemofilia B','choroba von Willebranda'])+`<div class="row fzb" id="gT"></div><p class="note" id="gN"></p>`;
 const X=cv(el,540,300),ink=css('--ink'),mu=css('--mute');let s=0;
 const F={XII:[60,30],XI:[60,80],IX:[60,130],VIII:[130,130],TF:[340,60],VII:[440,60],X:[250,180],V:[330,180],II:[250,230],I:[250,280],IIa:[380,230],XIII:[470,280]};
 const lab={IIa:'trombina',I:'fibrynogen',TF:'TF',II:'protrombina'};
 const E=[['XII','XI'],['XI','IX'],['IX','X'],['VIII','X'],['TF','VII'],['VII','X'],['X','II'],['V','II'],['II','IIa'],['IIa','I'],['IIa','XIII'],['XIII','I']];
 const S=[{h:[],pt:0,ap:0,n:'Droga wewnątrzpochodna (XII, XI, IX, VIII) mierzona jest czasem APTT, zewnątrzpochodna (czynnik tkankowy + VII) – czasem protrombinowym (PT, INR). Obie zbiegają się na czynniku X; Xa z Va zamienia protrombinę w trombinę, a trombina – fibrynogen w fibrynę. In vivo krzepnięcie startuje od czynnika tkankowego, a trombina wzmacnia je, aktywując V, VIII, XI i płytki.'},
  {h:['IIa','X'],pt:.3,ap:1,n:'Heparyna wzmaga działanie antytrombiny (ok. 1000×) – hamuje trombinę i Xa. Monitorowanie: APTT lub anty-Xa. Odtrutka: siarczan protaminy. Powikłanie: małopłytkowość poheparynowa (HIT).'},
  {h:['II','VII','IX','X'],pt:1,ap:.5,n:'Warfaryna blokuje reduktazę epoksydu witaminy K – wątroba wytwarza niedziałające czynniki II, VII, IX, X (oraz białka C i S). Najkrótszy okres półtrwania ma VII, więc najpierw rośnie PT/INR. Odwracanie: witamina K, koncentrat czynników zespołu protrombiny.'},
  {h:['X'],pt:.5,ap:.3,n:'Inhibitory Xa (ksabany) działają bezpośrednio, bez antytrombiny. Rutynowe testy słabo oddają ich stężenie – wiarygodny jest test anty-Xa skalibrowany dla leku. Odtrutka: andeksanet alfa.'},
  {h:['IIa'],pt:.3,ap:.8,n:'Dabigatran bezpośrednio hamuje trombinę; wydłuża APTT i bardzo silnie czas trombinowy (TT). Wydalany przez nerki. Odtrutka: idarucyzumab.'},
  {h:['VIII'],pt:0,ap:1,n:'Hemofilia A (niedobór VIII, dziedziczenie sprzężone z X): krwawienia do stawów i mięśni, APTT wydłużony, PT i liczba płytek prawidłowe. Leczenie: koncentrat VIII, emicizumab.'},
  {h:['IX'],pt:0,ap:1,n:'Hemofilia B (niedobór IX): obraz jak w hemofilii A – wydłużony APTT przy prawidłowym PT. Dostępna terapia genowa.'},
  {h:['VIII'],pt:0,ap:.5,n:'Czynnik von Willebranda łączy płytki z kolagenem (GPIb) i chroni czynnik VIII. Niedobór: krwawienia śluzówkowe (nosy, miesiączki), wydłużony czas krwawienia / PFA-100, czasem APTT. Leczenie: desmopresyna, koncentrat vWF.'}];
 const draw=()=>{const sc=S[s];X.clearRect(0,0,540,300);E.forEach(([a,b])=>{const [x1,y1]=F[a],[x2,y2]=F[b];line(X,[[x1,y1],[x2,y2]],mu,1.4)});
  for(const [k,[x,y]] of Object.entries(F)){const hit=sc.h.includes(k);X.fillStyle=hit?C.Rl:(['XII','XI','IX','VIII'].includes(k)?C.Tl:['TF','VII'].includes(k)?C.Ol:C.Gl);X.strokeStyle=hit?C.R:mu;X.lineWidth=hit?2.4:1;X.beginPath();X.roundRect(x-34,y-14,68,28,9);X.fill();X.stroke();txt(X,lab[k]||k,x,y+4,ink,(lab[k]||k).length>8?8.8:10.5,'center','700');if(hit){line(X,[[x-28,y-10],[x+28,y+10]],C.R,2);line(X,[[x+28,y-10],[x-28,y+10]],C.R,2)}}
  txt(X,'droga wewnątrzpochodna → APTT',20,14,C.T,10,'left','700');txt(X,'zewnątrzpochodna → PT/INR',520,34,C.O,10,'right','700');txt(X,'wspólna',200,156,mu,10);txt(X,'TF – czynnik tkankowy',530,14,mu,9.5,'right');
  const tag=(n,v)=>`<span class="fzt ${v>.7?'hi':v>.2?'md':''}">${n}: ${v>.7?'wydłużony':v>.2?'nieco wydłużony':'prawidłowy'}</span>`;
  el.querySelector('#gT').innerHTML=tag('PT / INR',sc.pt)+tag('APTT',sc.ap);el.querySelector('#gN').textContent=sc.n};
 pick(el,'gB',i=>{s=i;draw()});draw()}};

/* ---------- 17. Nerki ---------- */
W.f_neph={t:'Nefron: co się dzieje w każdym odcinku (kliknij)',f(el){
 const D={g:['Kłębuszek','Filtracja ok. 180 l/dobę (GFR ~ 120 ml/min). Bariera: śródbłonek z okienkami, błona podstawna (ładunek ujemny), podocyty ze szczelinami. Nie przechodzą białka > ok. 70 kDa ani komórki.'],
  p:['Kanalik proksymalny','Resorpcja ok. 65–70% Na⁺ i wody (izoosmotycznie), prawie 100% glukozy (SGLT2, SGLT1) i aminokwasów, ok. 80% HCO₃⁻ (anhydraza węglanowa), fosforany (hamuje PTH). Wydzielanie leków i kwasów organicznych. Leki: inhibitory SGLT2 (flozyny), acetazolamid.'],
  d:['Ramię zstępujące pętli','Przepuszczalne dla wody (akwaporyna 1), nieprzepuszczalne dla soli – płyn zagęszcza się, idąc w głąb rdzenia (do ok. 1200 mOsm/kg).'],
  a:['Grube ramię wstępujące','Nieprzepuszczalne dla wody; transporter NKCC2 (Na⁺-K⁺-2Cl⁻) wypompowuje sól do rdzenia – płyn się rozcieńcza („segment rozcieńczający”), ok. 25% Na⁺. Resorpcja Ca²⁺ i Mg²⁺. Leki: furosemid, torasemid (diuretyki pętlowe – najsilniejsze).'],
  t:['Kanalik dalszy','Kotransporter NCC (Na⁺-Cl⁻), ok. 5% Na⁺; resorpcja Ca²⁺ regulowana przez PTH. Plamka gęsta wyczuwa NaCl (sprzężenie kanalikowo-kłębuszkowe). Leki: tiazydy (hydrochlorotiazyd, indapamid) – zmniejszają wydalanie wapnia.'],
  c:['Cewka zbiorcza','Komórki główne: kanały ENaC i ROMK pod wpływem aldosteronu (resorpcja Na⁺, wydzielanie K⁺); akwaporyna 2 pod wpływem ADH. Komórki wstawkowe: wydzielanie H⁺ lub HCO₃⁻. Leki: spironolakton, eplerenon (antagoniści aldosteronu), amiloryd (ENaC) – oszczędzają potas.']};
 el.innerHTML=`<svg viewBox="0 0 540 300" style="width:100%;max-width:540px;display:block;margin:auto">
 <rect x="0" y="0" width="540" height="110" fill="rgba(127,140,150,.08)"/><rect x="0" y="110" width="540" height="190" fill="url(#fzgr)"/><defs><linearGradient id="fzgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".2"/><stop offset="1" stop-color="#e8a33d" stop-opacity=".55"/></linearGradient></defs>
 <text x="10" y="20" font-size="11" fill="currentColor">KORA ~300 mOsm/kg</text><text x="10" y="290" font-size="11" fill="currentColor">RDZEŃ do ~1200 mOsm/kg</text>
 <g data-s="g" style="cursor:pointer"><circle cx="90" cy="60" r="28" fill="#f5c9c3" stroke="#c0392b" stroke-width="2"/><path d="M76 52q14-14 28 0q-14 14-28 0M74 66q16 12 32 0" fill="none" stroke="#c0392b" stroke-width="2"/></g>
 <path data-s="p" d="M118 60C160 40 150 90 190 70C220 55 200 100 230 90" fill="none" stroke="#2f6fb0" stroke-width="12" stroke-linecap="round" style="cursor:pointer"/>
 <path data-s="d" d="M230 90C240 140 236 220 250 262" fill="none" stroke="#5b8db8" stroke-width="10" stroke-linecap="round" style="cursor:pointer"/>
 <path data-s="a" d="M250 262Q262 286 276 262C284 220 284 150 290 100" fill="none" stroke="#4b8f35" stroke-width="12" stroke-linecap="round" style="cursor:pointer"/>
 <path data-s="t" d="M290 100C300 60 340 90 352 56C360 36 380 50 392 60" fill="none" stroke="#5b4fa8" stroke-width="12" stroke-linecap="round" style="cursor:pointer"/>
 <path data-s="c" id="fzcd" d="M392 60C420 60 440 60 450 80V290" fill="none" stroke="#cf7a26" stroke-width="14" stroke-linecap="round" style="cursor:pointer"/>
 <text x="300" y="300" font-size="10" fill="currentColor"></text></svg>`+btns('nB',['ADH obecna (odwodnienie)','brak ADH (dużo wody, moczówka)'])+`<p class="big" id="nT">Kliknij odcinek nefronu</p><p class="note" id="nI"></p><p class="note" id="nU"></p>`;
 el.querySelectorAll('[data-s]').forEach(g=>g.onclick=()=>{const [a,b]=D[g.dataset.s];el.querySelector('#nT').textContent=a;el.querySelector('#nI').textContent=b;el.querySelectorAll('[data-s]').forEach(x=>x.style.opacity=x===g?1:.45)});
 const adh=i=>{el.querySelector('#fzcd').setAttribute('stroke-dasharray',i?'':'');el.querySelector('#nU').textContent=i?'Bez ADH cewka zbiorcza jest nieprzepuszczalna dla wody: mocz rozcieńczony do ok. 50–100 mOsm/kg, do kilkunastu litrów na dobę (moczówka prosta ośrodkowa lub nerkowa).':'Z ADH (receptor V2 → akwaporyna 2) woda przechodzi do hipertonicznego rdzenia: mocz zagęszcza się do ok. 1200 mOsm/kg, objętość spada do ok. 0,5 l/dobę.'};
 pick(el,'nB',adh);adh(0)}};

W.f_gfr={t:'Filtracja kłębuszkowa: tętniczka doprowadzająca i odprowadzająca',f(el){
 el.innerHTML=btns('fB',['wyjściowo','NLPZ (skurcz doprowadzającej)','inhibitor ACE (rozkurcz odprowadzającej)','kamica – niedrożność moczowodu','angiotensyna II (skurcz odprowadzającej)'])+slider('fA','opór tętniczki doprowadzającej',50,200,100,5,'%')+slider('fE','opór tętniczki odprowadzającej',50,200,100,5,'%')+slider('fP','ciśnienie w torebce Bowmana',5,40,10,1,' mmHg')+`<p class="big" id="fR"></p><p class="note" id="fN"></p>`;
 const X=cv(el,540,150),mu=css('--mute'),ink=css('--ink');const PR=[[100,100,10],[160,100,10],[100,65,10],[100,100,30],[100,160,10]];
 const draw=()=>{const Ra=val(el,'fA','%')/100,Re=val(el,'fE','%')/100,Pb=val(el,'fP',' mmHg');const Pa=93,Pv=10,Pg=Pa-(Pa-Pv)*Ra/(Ra+Re),RPF=650*2/(Ra+Re);let G=120;for(let i=0;i<20;i++){const FF=Math.min(.6,G/RPF),pi=25*(1+.5*FF/(1-FF));G=Math.max(0,8.7*(Pg-Pb-pi))}
  X.clearRect(0,0,540,150);const w1=14/Math.sqrt(Ra),w2=14/Math.sqrt(Re);X.fillStyle=C.Rl;X.fillRect(10,60-w1/2,180,w1);X.fillRect(350,60-w2/2,180,w2);X.beginPath();X.arc(270,60,52,0,6.283);X.fillStyle=C.Rl;X.fill();X.strokeStyle=C.R;X.lineWidth=2;X.stroke();X.strokeStyle=C.Y;X.lineWidth=3;X.beginPath();X.arc(270,60,62,.3,2.84);X.stroke();
  txt(X,'doprowadzająca',100,40-w1/2,C.R,10,'center','600');txt(X,'odprowadzająca',440,40-w2/2,C.R,10,'center','600');txt(X,`Pkł ${Pg.toFixed(0)} mmHg`,270,64,ink,11,'center','700');txt(X,'torebka Bowmana',270,140,C.Y,10,'center');
  el.querySelector('#fR').textContent=`GFR ≈ ${Math.round(G)} ml/min · przepływ osocza ${Math.round(RPF)} ml/min · frakcja filtracyjna ${Math.round(G/RPF*100)}%`;
  el.querySelector('#fN').textContent=Ra>1.3?'Skurcz tętniczki doprowadzającej obniża ciśnienie w kłębuszku i GFR. NLPZ blokują rozszerzające prostaglandyny – u odwodnionych grozi to ostrym uszkodzeniem nerek.':Re<.8?'Rozkurcz tętniczki odprowadzającej (ACE-I, sartany) obniża ciśnienie w kłębuszku: mniej hiperfiltracji i białkomoczu (nefroprotekcja), ale w obustronnym zwężeniu tętnic nerkowych GFR może gwałtownie spaść.':Re>1.3?'Skurcz odprowadzającej (angiotensyna II) podnosi ciśnienie w kłębuszku i frakcję filtracyjną – tak nerka broni GFR przy niskim ciśnieniu.':Pb>20?'Wzrost ciśnienia w torebce Bowmana (niedrożność dróg moczowych) zmniejsza filtrację – pozanerkowa przyczyna niewydolności nerek.':'GFR = Kf × [(Pkł − PBowmana) − πkł]. Autoregulacja (odruch miogenny i sprzężenie kanalikowo-kłębuszkowe) utrzymuje GFR przy ciśnieniu średnim ok. 80–180 mmHg.'};
 pick(el,'fB',i=>{el.querySelector('#fA').value=PR[i][0];el.querySelector('#fE').value=PR[i][1];el.querySelector('#fP').value=PR[i][2];draw()});el.querySelectorAll('input').forEach(i=>i.oninput=draw);draw()}};

/* ---------- 18. Równowaga kwasowo-zasadowa ---------- */
W.f_ab={t:'Gazometria krok po kroku – zinterpretuj wynik',f(el){
 el.innerHTML=btns('aB',['norma','wymioty','kwasica ketonowa','biegunka','przewlekła POChP','atak paniki'])+slider('aC','PaCO₂',15,90,40,1,' mmHg')+slider('aH','HCO₃⁻',4,50,24,1,' mmol/l')+slider('aN','Na⁺',120,160,140,1,' mmol/l')+slider('aL','Cl⁻',80,125,104,1,' mmol/l')+`<p class="big" id="aR"></p><ol class="note" id="aS"></ol>`;
 const PR=[[40,24,140,104],[48,36,136,88],[22,8,136,98],[31,15,138,112],[58,33,140,96],[27,21,140,105]];
 const draw=()=>{const c=val(el,'aC',' mmHg'),h=val(el,'aH',' mmol/l'),na=val(el,'aN',' mmol/l'),cl=val(el,'aL',' mmol/l');const pH=6.1+Math.log10(h/(.03*c)),ag=na-cl-h;const st=[];let dx='';
  st.push(`pH = 6,1 + log(HCO₃⁻ / 0,03·PaCO₂) = <b>${pH.toFixed(2)}</b> → ${pH<7.35?'kwasica':pH>7.45?'zasadowica':'w normie (7,35–7,45)'}`);
  if(pH<7.35){if(h<22){dx='Kwasica metaboliczna';const e=1.5*h+8;st.push(`HCO₃⁻ obniżone → pierwotnie metaboliczna. Oczekiwane PaCO₂ (wzór Wintersa) = 1,5·HCO₃⁻ + 8 = ${e.toFixed(0)} ± 2 → ${c>e+2?'PaCO₂ za wysokie: współistnieje kwasica oddechowa':c<e-2?'PaCO₂ za niskie: współistnieje zasadowica oddechowa':'kompensacja oddechowa prawidłowa'}`);
    st.push(`Luka anionowa = Na⁺ − (Cl⁻ + HCO₃⁻) = <b>${ag}</b> mmol/l → ${ag>12?'podwyższona: ketony, mleczany, mocznica, zatrucia (metanol, glikol, salicylany)':'prawidłowa (hiperchloremiczna): biegunka, kwasica kanalikowa, nadmiar NaCl 0,9%'}`)}
   else if(c>45){dx='Kwasica oddechowa';const a=24+(c-40)/10,ch=24+3.5*(c-40)/10;st.push(`PaCO₂ podwyższone → pierwotnie oddechowa. HCO₃⁻ oczekiwane: ostra ${a.toFixed(0)}, przewlekła ${ch.toFixed(0)} mmol/l → ${h>=ch-2?'obraz przewlekły (nerki zatrzymały HCO₃⁻)':h<=a+2?'obraz ostry':'pośredni'}`)}}
  else if(pH>7.45){if(h>26){dx='Zasadowica metaboliczna';const e=40+.7*(h-24);st.push(`HCO₃⁻ podwyższone → pierwotnie metaboliczna. Oczekiwane PaCO₂ = 40 + 0,7·(HCO₃⁻ − 24) = ${e.toFixed(0)} ± 2 → ${Math.abs(c-e)<=3?'kompensacja prawidłowa (hipowentylacja)':c>e?'dodatkowo kwasica oddechowa':'dodatkowo zasadowica oddechowa'}`);st.push(`Przyczyny: wymioty lub odsysanie treści żołądka (utrata HCl, chlorkowrażliwa), diuretyki, hiperaldosteronizm. Cl⁻ ${cl} mmol/l ${cl<98?'– hipochloremia':''}`)}
   else if(c<35){dx='Zasadowica oddechowa';const a=24-2*(40-c)/10,ch=24-5*(40-c)/10;st.push(`PaCO₂ obniżone → hiperwentylacja (lęk, ból, hipoksja, zatorowość, ciąża, salicylany). HCO₃⁻ oczekiwane: ostra ${a.toFixed(0)}, przewlekła ${ch.toFixed(0)} mmol/l`)}}
  else{dx=Math.abs(c-40)>5||Math.abs(h-24)>3?'pH prawidłowe przy nieprawidłowych PaCO₂ i HCO₃⁻ – podejrzyj zaburzenie mieszane':'Gazometria prawidłowa'}
  el.querySelector('#aR').textContent=dx;el.querySelector('#aS').innerHTML=st.map(s=>`<li>${s}</li>`).join('')};
 pick(el,'aB',i=>{['aC','aH','aN','aL'].forEach((id,k)=>el.querySelector('#'+id).value=PR[i][k]);draw()});el.querySelectorAll('input').forEach(i=>i.oninput=draw);draw()}};

/* ---------- dodatkowe widżety fizjologii ---------- */
W.f_npump={t:'Pompa sodowo-potasowa i transport przez błonę',f(el){
 const M=[['pompa Na⁺/K⁺-ATPaza','pierwotnie czynny','3 Na⁺ na zewnątrz, 2 K⁺ do środka na 1 ATP – tworzy gradienty i niewielki prąd elektrogenny (ok. −3 do −5 mV). Hamuje ją digoksyna.'],
  ['wymiennik Na⁺/Ca²⁺','wtórnie czynny (antyport)','Wykorzystuje gradient sodu: 3 Na⁺ do środka, 1 Ca²⁺ na zewnątrz. Po zahamowaniu pompy sodowej (digoksyna) działa słabiej, w komórce zostaje więcej Ca²⁺ – stąd dodatni efekt inotropowy.'],
  ['kotransporter SGLT','wtórnie czynny (symport)','Glukoza wchodzi razem z sodem wbrew własnemu gradientowi: SGLT2 w kanaliku proksymalnym (cel flozyn), SGLT1 w jelicie.'],
  ['dyfuzja ułatwiona (GLUT)','bierna','Transport zgodny z gradientem przez białko nośnikowe, bez ATP; GLUT4 w mięśniach i tkance tłuszczowej zależy od insuliny.'],
  ['kanał jonowy','bierna','Przepływ jonów zgodnie z gradientem elektrochemicznym, bardzo szybki; bramkowany napięciem, ligandem lub rozciągnięciem.'],
  ['osmoza przez akwaporyny','bierna','Woda przechodzi tam, gdzie wyższa osmolalność; AQP2 w cewce zbiorczej jest wbudowywana pod wpływem wazopresyny.']];
 el.innerHTML=btns('npM',M.map(m=>m[0]))+`<p class="big" id="npR"></p><p class="note" id="npN"></p>`;
 const X=cv(el,540,230),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'npM',i=>{k=i;t=0});
 loop(el,dt=>{t=(t+dt*.6)%1;X.clearRect(0,0,540,230);
  X.fillStyle='#f3c7bf';X.fillRect(0,95,540,42);X.fillStyle='#fbe4df';X.fillRect(0,103,540,26);
  txt(X,'na zewnątrz',8,40,mu,11);txt(X,'wnętrze komórki',8,206,mu,11);
  const prot=(x,w,col)=>{X.fillStyle=col[0]||col;X.strokeStyle=col[1]||mu;X.lineWidth=2;X.beginPath();X.roundRect(x-w/2,88,w,56,8);X.fill();X.stroke()};
  const ion=(x,y,lab,col)=>{dot(X,x,y,9,col);txt(X,lab,x,y+3.5,'#fff',8.5,'center','700')};
  if(k===0){prot(270,70,[C.Yl,C.Y]);txt(X,'ATP',270,82,C.Y,10,'center','700');
   for(let i=0;i<3;i++){const y=116-t*80;ion(240+i*12,Math.max(36,y),'Na',C.R)}
   for(let i=0;i<2;i++){const y=116+t*80;ion(292+i*12,Math.min(196,y),'K',C.T)}
   txt(X,'3 Na⁺ →',160,50,C.R,11,'right','700');txt(X,'← 2 K⁺',160,190,C.T,11,'right','700')}
  else if(k===1){prot(270,70,[C.Tl,C.T]);
   for(let i=0;i<3;i++)ion(246+i*14,116+t*70,'Na',C.R);ion(292,116-t*70,'Ca',C.B);
   txt(X,'gradient Na⁺ napędza wyrzut Ca²⁺',380,60,ink,10.5,'center','700')}
  else if(k===2){prot(270,70,[C.Bl,C.B]);ion(250,116+t*70,'Na',C.R);ion(290,116+t*70,'Glu',C.O);
   txt(X,'glukoza wbrew gradientowi',390,60,ink,10.5,'center','700')}
  else if(k===3){prot(270,70,[C.Ol,C.O]);ion(270,116+t*70,'Glu',C.O);txt(X,'zgodnie z gradientem',390,60,mu,10.5,'center')}
  else if(k===4){prot(250,16,[C.Pl,C.P]);prot(290,16,[C.Pl,C.P]);
   for(let i=0;i<5;i++)ion(270,40+((t*160+i*32)%160),'Na',C.R);txt(X,'kanał – bardzo szybki przepływ',400,60,mu,10.5,'center')}
  else{prot(270,44,[C.Kl,C.K]);for(let i=0;i<4;i++)dot(X,258+i*8,40+((t*150+i*30)%150),5,C.T);txt(X,'woda idzie za osmolalnością',400,60,mu,10.5,'center')}
  el.querySelector('#npR').textContent=M[k][0]+' – transport '+M[k][1];el.querySelector('#npN').textContent=M[k][2]})}};

W.f_endo={t:'Sprzężenie zwrotne hormonalne: oś podwzgórze–przysadka–tarczyca',f(el){
 const S=[['zdrowa','Prawidłowa oś: TRH → TSH → T4 i T3; wolne hormony hamują podwzgórze i przysadkę (ujemne sprzężenie zwrotne).'],
  ['niedoczynność pierwotna','Uszkodzona tarczyca (np. choroba Hashimoto): mało T4, brak hamowania → TSH bardzo wysokie. To najczęstsza postać – dlatego przesiewowo oznacza się TSH.'],
  ['nadczynność pierwotna','Tarczyca produkuje za dużo hormonów (choroba Gravesa-Basedowa, wole guzkowe toksyczne): TSH zahamowane do wartości nieoznaczalnych, fT4 wysokie.'],
  ['niedoczynność wtórna','Uszkodzona przysadka: TSH niskie lub prawidłowe mimo niskiego fT4 – samo TSH nie wystarcza do rozpoznania.'],
  ['leczenie lewotyroksyną','Zbyt duża dawka daje obraz jak w nadczynności (TSH zahamowane); dawkę dobiera się właśnie według TSH.']];
 el.innerHTML=btns('enS',['zdrowa','niedoczynność pierwotna','nadczynność pierwotna','niedoczynność wtórna','za duża dawka L-tyroksyny'])+`<p class="big" id="enR"></p><div id="enL" class="mk-res"></div><p class="note" id="enN"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'enS',i=>{k=i;t=0});
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,250);
  const V=[[1,1,1],[1,3.2,.15],[.2,.05,3],[.3,.25,.3],[.2,.05,2.6]][k];
  const gl=(x,y,w,h,lab,col,lvl)=>{X.fillStyle=col[0];X.strokeStyle=col[1];X.lineWidth=2;X.beginPath();X.roundRect(x,y,w,h,10);X.fill();X.stroke();txt(X,lab,x+w/2,y+h/2+4,ink,10.5,'center','700')};
  gl(40,20,130,44,'podwzgórze',[C.Pl,C.P]);gl(40,100,130,44,'przysadka',[C.Tl,C.T]);gl(40,184,130,46,'tarczyca',[C.Bl,C.B]);
  const flow=(y1,y2,val,lab,col)=>{const on=val>.2;X.strokeStyle=on?col:'#dde3e5';X.lineWidth=Math.max(1.5,Math.min(8,val*3.2));X.beginPath();X.moveTo(105,y1);X.lineTo(105,y2);X.stroke();
   if(on)for(let i=0;i<Math.ceil(val*3);i++){const p=((t*.6+i/3)%1);dot(X,105,y1+(y2-y1)*p,4+val,col)}
   txt(X,lab,118,(y1+y2)/2+4,on?col:mu,10.5,'left','700')};
  flow(64,100,V[0],'TRH',C.P);flow(144,184,V[1],'TSH',C.T);
  X.strokeStyle=V[2]>.2?C.O:'#dde3e5';X.lineWidth=Math.max(1.5,Math.min(8,V[2]*2.6));X.beginPath();X.moveTo(180,206);X.lineTo(300,206);X.lineTo(300,42);X.lineTo(180,42);X.stroke();
  txt(X,'fT4, fT3',312,120,V[2]>.2?C.O:mu,11,'left','700');
  if(V[2]>.2){txt(X,'hamowanie',312,138,mu,9.5,'left');for(let i=0;i<3;i++){const p=((t*.4+i/3)%1);const px2=p<.5?180+(120)*(p*2):300,py2=p<.5?206:206-(164)*((p-.5)*2);dot(X,px2,py2,5,C.O)}}
  const lab=[['TSH',['w normie','↑↑','↓↓ (nieoznaczalne)','↓ lub w normie','↓↓']],['fT4',['w normie','↓','↑','↓','↑ lub górna granica']],['objawy',['–','zmęczenie, przyrost masy, zaparcia, nietolerancja zimna, bradykardia','chudnięcie, kołatania, potliwość, drżenie, nietolerancja ciepła','jak w niedoczynności + objawy z innych osi','jak w nadczynności, ryzyko migotania przedsionków i osteoporozy']]];
  el.querySelector('#enL').innerHTML=lab.map(([n,v])=>`<div class="mk-row"><span>${n}</span><b>${v[k]}</b></div>`).join('');
  el.querySelector('#enR').textContent=S[k][0][0].toUpperCase()+S[k][0].slice(1);el.querySelector('#enN').textContent=S[k][1]})}};

W.f_gluc={t:'Regulacja glikemii: insulina i glukagon',f(el){
 el.innerHTML=btns('glS',['zdrowa osoba','cukrzyca typu 1','cukrzyca typu 2','długi wysiłek'])+`<div class="row fzb"><button class="pri" id="glE">Zjedz posiłek</button><button class="sec" id="glR0">Od nowa</button></div><p class="big" id="glR"></p><p class="note" id="glN"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let k=0,t=0,H=[],meal=-99;
 const reset=()=>{t=0;H=[];meal=-99};pick(el,'glS',i=>{k=i;reset()});
 el.querySelector('#glE').onclick=()=>{meal=t};el.querySelector('#glR0').onclick=reset;
 loop(el,dt=>{t+=dt*6;/* minuty */
  const since=t-meal;
  const base=[90,190,135,78][k];
  const absorb=since>0&&since<120?Math.exp(-Math.pow((since-35)/30,2)):0;
  const ins=[1,0,.45,.7][k];
  const peak=[60,150,115,50][k];
  const g=base+absorb*peak*(k===1?1.25:1)-(k===3?Math.min(18,t/12):0);
  const i2=ins*(18+absorb*70*(k===2?.9:1));
  const gn=g<80?18:g>140?3:8;
  H.push([t,g,i2,gn]);if(H.length>900)H.shift();
  X.clearRect(0,0,540,250);const px=m=>50+m*1.6,py=v=>210-v*.62;
  axes(X,50,210,530,14,'minuty','mg/dl',mu);[0,60,120,180,240].forEach(m=>txt(X,m,px(m),226,mu,10,'center'));
  [70,100,140,200].forEach(v=>txt(X,v,44,py(v)+4,mu,9.5,'right'));
  X.fillStyle='rgba(75,143,53,.10)';X.fillRect(px(0),py(100),px(300)-px(0),py(70)-py(100));
  line(X,H.map(h=>[px(h[0]),py(h[1])]),C.R,2.6);
  line(X,H.map(h=>[px(h[0]),py(60+h[2]*1.6)]),C.T,2);
  line(X,H.map(h=>[px(h[0]),py(60+h[3]*1.6)]),C.O,2,[5,4]);
  txt(X,'glikemia',px(0)+6,py(H.length?H[H.length-1][1]:base)-8,C.R,11,'left','700');
  txt(X,'insulina',360,36,C.T,10.5,'left','700');txt(X,'glukagon',440,36,C.O,10.5,'left','700');
  if(meal>-90)line(X,[[px(meal),14],[px(meal),210]],mu,1,[4,4]);
  const cur=H.length?H[H.length-1][1]:base;
  const D=[['Zdrowa osoba','Po posiłku glikemia rośnie do ok. 140 mg/dl i wraca do normy w 2 godziny: insulina hamuje wątrobową produkcję glukozy i wprowadza ją do mięśni i tkanki tłuszczowej (GLUT4), a glukagon jest zahamowany.'],
   ['Cukrzyca typu 1','Brak insuliny (autoimmunologiczne zniszczenie komórek β): glikemia na czczo wysoka, po posiłku rośnie jeszcze bardziej i nie wraca do normy. Glukagon nie jest hamowany, nasila glukoneogenezę i ketogenezę – ryzyko kwasicy ketonowej. Leczenie to insulinoterapia.'],
   ['Cukrzyca typu 2','Insulinooporność i upośledzone wydzielanie insuliny: wydzielanie jest opóźnione i nadmierne, glikemia poposiłkowa długo pozostaje podwyższona. Leczenie zaczyna się od zmiany stylu życia i metforminy.'],
   ['Długi wysiłek','Mięśnie zużywają glukozę, w części niezależnie od insuliny (GLUT4 uruchamiany przez skurcz). Glikemia powoli spada, glukagon i katecholaminy pobudzają glikogenolizę i glukoneogenezę. U osoby leczonej insuliną to sytuacja ryzyka hipoglikemii.']];
  el.querySelector('#glR').textContent=`Glikemia ${cur.toFixed(0)} mg/dl`+(cur<70?' – hipoglikemia':cur>180?' – hiperglikemia':'');
  el.querySelector('#glN').textContent=D[k][1]})}};

W.f_temp={t:'Termoregulacja: gorączka, przegrzanie i wychłodzenie',f(el){
 el.innerHTML=btns('tpS',['ciepły dzień','wysiłek','gorączka (pirogeny)','podanie leku przeciwgorączkowego','zimno'])+`<p class="big" id="tpR"></p><p class="note" id="tpN"></p>`;
 const X=cv(el,540,240),ink=css('--ink'),mu=css('--mute');let k=0,t=0,T=36.8,set=37,H=[];
 pick(el,'tpS',i=>{k=i;t=0;H=[]});
 loop(el,dt=>{t+=dt;
  const target=[37,37,39.2,37,37][k];set+=(target-set)*Math.min(1,dt*(k===3?1.2:.5));
  const load=[0.2,1.4,0,0,-1.1][k];
  T+=((set-T)*.5+load*.12)*dt;H.push([t,T,set]);if(H.length>600)H.shift();
  X.clearRect(0,0,540,240);const px=s=>50+s*12,py=v=>200-(v-35)*38;
  axes(X,50,200,530,14,'czas (s)','°C',mu);[35,36,37,38,39,40].forEach(v=>txt(X,v,44,py(v)+4,mu,9.5,'right'));
  line(X,H.map(h=>[px(h[0]),py(h[2])]),C.O,2,[6,4]);line(X,H.map(h=>[px(h[0]),py(h[1])]),C.R,2.6);
  txt(X,'nastawa podwzgórza',360,40,C.O,10.5,'left','700');txt(X,'temperatura ciała',360,58,C.R,10.5,'left','700');
  const mech=k===2&&T<set-.15?'dreszcze i skurcz naczyń skóry – organizm „grzeje” do nowej nastawy':T>set+.1?'rozszerzenie naczyń skóry i pocenie – oddawanie ciepła':T<set-.1?'skurcz naczyń, dreszcze, piloerekcja – oszczędzanie i wytwarzanie ciepła':'równowaga: produkcja ciepła = utrata ciepła';
  const D=['Skóra oddaje ciepło przez promieniowanie, przewodzenie, konwekcję i parowanie potu. W wysokiej wilgotności parowanie jest mniej skuteczne – stąd groźne udary cieplne.',
   'Podczas wysiłku produkcja ciepła rośnie kilkakrotnie; skóra się rozszerza, pot paruje, temperatura rdzenia ustala się nieco wyżej.',
   'Pirogeny (LPS, IL-1, IL-6, TNF-α) pobudzają wytwarzanie PGE₂ w podwzgórzu i podnoszą NASTAWĘ. Dopóki temperatura nie dogoni nastawy, chory odczuwa zimno i ma dreszcze – to różni gorączkę od przegrzania, w którym nastawa jest prawidłowa.',
   'Leki przeciwgorączkowe (paracetamol, NLPZ) hamują cyklooksygenazę i obniżają nastawę; temperatura spada przez rozszerzenie naczyń i pocenie. W udarze cieplnym są nieskuteczne – tam trzeba chłodzić fizycznie.',
   'W zimnie zmniejsza się przepływ skórny, pojawiają się dreszcze (do 5 razy większa produkcja ciepła) i termogeneza bezdrżeniowa (brunatna tkanka tłuszczowa, zwłaszcza u noworodków).'];
  el.querySelector('#tpR').textContent=`Temperatura ${T.toFixed(1)}°C · nastawa ${set.toFixed(1)}°C – ${mech}`;
  el.querySelector('#tpN').textContent=D[k]})}};

W.f_ecgstrip={t:'Rozpoznaj rytm: EKG krok po kroku',f(el){
 const R=[['rytm zatokowy',75,1,0,''],['bradykardia zatokowa',45,1,0,''],['tachykardia zatokowa',130,1,0,''],['migotanie przedsionków',110,0,1,''],['blok AV I°',70,1,0,'pq'],['blok AV II° typu Mobitz I',60,1,0,'wenck'],['blok AV III°',38,1,0,'complete'],['częstoskurcz komorowy',180,0,0,'vt']];
 el.innerHTML=btns('esR',R.map(r=>r[0]))+`<p class="big" id="esR2"></p><p class="note" id="esN"></p>`;
 const X=cv(el,540,230),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'esR',i=>{k=i;t=0});
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,230);
  for(let x=0;x<=540;x+=10)line(X,[[x,10],[x,190]],x%50===0?'#f3b9b0':'#fbe2de',x%50===0?1:.6);
  for(let y=10;y<=190;y+=10)line(X,[[0,y],[540,y]],y%50===0?'#f3b9b0':'#fbe2de',y%50===0?1:.6);
  const r=R[k],hr=r[1],base=120,mmPerS=72;/* 25 mm/s → 50 px/s przy 2 px/mm */
  const beats=[];const rr=60/hr;
  if(r[4]==='vt'){const pts=[];for(let x=0;x<540;x+=2){const ph=((x/mmPerS)+t)%(60/180);const v=Math.sin(ph/(60/180)*6.283)*40;pts.push([x,base-v])}line(X,pts,'#1f2a30',2.2);}
  else{const pts=[];let drop=0;
   for(let x=0;x<540;x+=1){const time=x/mmPerS+t*1;let y=base;
    const n=Math.floor(time/rr),ph=time-n*rr;
    let pq=r[4]==='pq'?.26:.16;
    if(r[4]==='wenck')pq=.16+((n%4)*.07);
    const skip=(r[4]==='wenck'&&n%4===3);
    if(r[2]){const pt=ph-.02;if(pt>0&&pt<.09)y-=16*Math.sin(pt/.09*3.14)}
    if(r[3]){y-=3*Math.sin(time*40)+2*Math.sin(time*67)}
    const q=ph-pq;
    if(!skip&&r[4]!=='complete'&&q>0&&q<.1){y+= q<.02?10*(q/.02):q<.05?-90*((q-.02)/.03):28*(1-(q-.05)/.05)}
    if(r[4]==='complete'){const vr=60/38;const nv=Math.floor(time/vr),pv=time-nv*vr;if(pv>0&&pv<.14){y+=pv<.03?10:pv<.08?-70*((pv-.03)/.05):24*(1-(pv-.08)/.06)}}
    const tw=ph-pq-.22;if(!skip&&tw>0&&tw<.18)y-=22*Math.sin(tw/.18*3.14);
    pts.push([x,y])}
   line(X,pts,'#1f2a30',2.2)}
  txt(X,'25 mm/s · 10 mm/mV',534,206,mu,10,'right');
  const D=[['Rytm zatokowy 60–100/min','Przed każdym zespołem QRS jest załamek P, odstęp PQ stały 0,12–0,20 s, QRS wąskie.'],
   ['Bradykardia zatokowa < 60/min','Prawidłowa u sportowców i we śnie; wymaga uwagi przy objawach, po lekach (β-blokery) i w niedoczynności tarczycy.'],
   ['Tachykardia zatokowa > 100/min','Odpowiedź na gorączkę, ból, hipowolemię, niedokrwistość, nadczynność tarczycy – szuka się przyczyny, a nie „leczy” samego rytmu.'],
   ['Migotanie przedsionków','Brak załamków P (fala f), rytm komór całkowicie niemiarowy. Przedsionki nie kurczą się skutecznie – zastój krwi i ryzyko zatorowości.'],
   ['Blok przedsionkowo-komorowy I°','Odstęp PQ > 0,20 s, ale każdy załamek P jest przewiedziony – zwykle bezobjawowy.'],
   ['Blok AV II° typu Mobitz I (periodyka Wenckebacha)','PQ wydłuża się z uderzenia na uderzenie, aż jeden załamek P nie zostaje przewiedziony. Blok w węźle AV, zwykle łagodny.'],
   ['Blok AV III° (całkowity)','Przedsionki i komory pracują niezależnie; rytm zastępczy jest wolny. Wskazanie do stymulacji serca.'],
   ['Częstoskurcz komorowy','Szerokie zespoły QRS, szybki rytm, brak załamków P. Stan zagrożenia życia – przy braku tętna defibrylacja.']];
  el.querySelector('#esR2').textContent=D[k][0];el.querySelector('#esN').textContent=D[k][1]})}};

W.f_resp={t:'Mechanika oddychania: ciśnienia i objętości',f(el){
 el.innerHTML=btns('rsM',['spokojny oddech','głęboki wdech','wysiłek (oddech wymuszony)','odma opłucnowa'])+`<p class="big" id="rsR"></p><p class="note" id="rsN"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let k=0,t=0;pick(el,'rsM',i=>{k=i;t=0});
 loop(el,dt=>{t+=dt;X.clearRect(0,0,540,250);
  const T=[4,6,2,4][k],ph=(t%T)/T,insp=ph<.45;
  const amp=[1,2.6,2,0][k];
  const v=k===3?0:(insp?Math.sin(ph/.45*1.57):Math.cos((ph-.45)/.55*1.57))*amp;
  const Ppl=k===3?0:-5-v*3.2,Palv=k===3?0:(insp?-1.2*Math.sin(ph/.45*3.14):1.2*Math.sin((ph-.45)/.55*3.14));
  X.fillStyle='#f7fbfd';X.strokeStyle='#c9d3d8';X.lineWidth=2;X.beginPath();X.roundRect(40,20,250,190,16);X.fill();X.stroke();
  const lung=(x,sc,collapsed)=>{X.fillStyle=collapsed?'#e9ecee':'#d8e8f8';X.strokeStyle=collapsed?'#9aa6ab':C.T;X.lineWidth=2;X.beginPath();X.ellipse(x,110,(collapsed?22:42)*sc,(collapsed?34:62)*sc,0,0,6.283);X.fill();X.stroke()};
  const sc=1+v*.07;lung(105,sc,k===3);lung(225,sc,0);
  line(X,[[165,24],[165,60]],mu,5);line(X,[[130,60],[200,60]],mu,4);
  const dia=190+(k===3?0:v*10);X.strokeStyle='#b9533f';X.lineWidth=5;X.beginPath();X.moveTo(50,dia);X.quadraticCurveTo(165,dia+(insp&&k!==3?6:20),280,dia);X.stroke();txt(X,'przepona',165,226,mu,10,'center');
  if(k===3){X.fillStyle='rgba(0,0,0,.08)';X.beginPath();X.ellipse(105,110,60,86,0,0,6.283);X.fill();txt(X,'powietrze w jamie opłucnej',105,210,C.R,10,'center','700')}
  const bar=(x,lab,val,min,max,col)=>{const h=140,y0=40;X.strokeStyle=mu;X.lineWidth=1;line(X,[[x,y0],[x,y0+h]],mu,1);
   const py=v2=>y0+h-(v2-min)/(max-min)*h;line(X,[[x-14,py(0)],[x+14,py(0)]],'#c9d3d8',1);
   X.fillStyle=col;X.fillRect(x-12,Math.min(py(0),py(val)),24,Math.abs(py(val)-py(0)));
   txt(X,lab,x,y0+h+18,ink,10,'center','700');txt(X,val.toFixed(1),x,y0+h+32,col,10.5,'center','700')};
  bar(355,'opłucnowe',Ppl,-12,4,C.T);bar(470,'pęcherzykowe',Palv,-12,4,C.R);
  txt(X,'ciśnienia (cmH₂O)',412,32,mu,10,'center');
  const D=[['Spokojny oddech','Wdech jest czynny: przepona i mięśnie międzyżebrowe zewnętrzne zwiększają objętość klatki, ciśnienie opłucnowe spada z −5 do ok. −8 cmH₂O, ciśnienie pęcherzykowe staje się ujemne i powietrze wpływa. Wydech jest bierny – dzięki sprężystości płuc.'],
   ['Głęboki wdech','Większy ruch przepony i mięśnie dodatkowe (mostkowo-obojczykowo-sutkowe, pochyłe) – ciśnienie opłucnowe spada jeszcze bardziej, objętość oddechowa rośnie.'],
   ['Oddech wymuszony','Wydech staje się czynny: mięśnie brzucha i międzyżebrowe wewnętrzne podnoszą ciśnienie opłucnowe powyżej zera. U chorych z obturacją sprzyja to zapadaniu się oskrzeli (dlatego wydychają przez zasznurowane usta).'],
   ['Odma opłucnowa','Powietrze w jamie opłucnej znosi podciśnienie – płuco zapada się, bo nie ma co utrzymać go rozprężonym. W odmie prężnej ciśnienie rośnie, przesuwa śródpiersie i upośledza powrót żylny: konieczne natychmiastowe odbarczenie.']];
  el.querySelector('#rsR').textContent=D[k][0]+(k===3?'':` · ciśnienie opłucnowe ${Ppl.toFixed(1)} cmH₂O`);
  el.querySelector('#rsN').textContent=D[k][1]})}};

W.f_diur={t:'Diuretyki: gdzie działają i jakie dają skutki',f(el){
 const D=[['acetazolamid','kanalik proksymalny','hamuje anhydrazę węglanową – utrata HCO₃⁻','kwasica metaboliczna, hipokaliemia; jaskra, choroba wysokościowa'],
  ['flozyny (SGLT2)','kanalik proksymalny','blokują kotransporter sodowo-glukozowy','glukozuria, ochrona nerek i serca; zakażenia układu moczowo-płciowego, euglikemiczna kwasica ketonowa'],
  ['diuretyki pętlowe','grube ramię wstępujące','blokują NKCC2 – najsilniejsze działanie moczopędne','hipokaliemia, hipomagnezemia, hipokalcemia, zasadowica, ototoksyczność'],
  ['tiazydy','kanalik dalszy','blokują NCC','hipokaliemia, hiponatremia, hiperkalcemia (zmniejszają kalciurię – stąd w kamicy wapniowej), hiperurykemia, hiperglikemia'],
  ['antagoniści aldosteronu','cewka zbiorcza','blokują receptor mineralokortykoidowy','oszczędzają potas: hiperkaliemia; spironolakton – ginekomastia'],
  ['mannitol','cała kanalik + pętla','diuretyk osmotyczny','obrzęk mózgu, jaskra; ryzyko przewodnienia i obrzęku płuc'],
  ['antagoniści wazopresyny','cewka zbiorcza','blokują receptor V2','akwareza – wydalanie samej wody; w hiponatremii z SIADH']];
 el.innerHTML=btns('dcK',D.map(d=>d[0]))+`<p class="big" id="dcR"></p><div id="dcL" class="mk-res"></div><p class="note" id="dcN"></p>`;
 const X=cv(el,540,250),ink=css('--ink'),mu=css('--mute');let k=0;
 const draw=()=>{X.clearRect(0,0,540,250);
  X.strokeStyle='#2f6fb0';X.lineWidth=12;X.lineCap='round';X.beginPath();
  X.moveTo(90,36);X.lineTo(170,36);X.lineTo(200,150);X.lineTo(230,190);X.lineTo(270,150);X.lineTo(300,36);X.lineTo(400,36);X.stroke();
  X.strokeStyle='#cf7a26';X.lineWidth=14;X.beginPath();X.moveTo(400,36);X.lineTo(400,220);X.stroke();
  X.fillStyle='#f5c9c3';X.strokeStyle='#b23a2c';X.lineWidth=2;X.beginPath();X.arc(60,36,22,0,6.283);X.fill();X.stroke();txt(X,'kłębuszek',60,74,mu,9.5,'center');
  const lab=(x,y,s,on)=>{txt(X,s,x,y,on?C.R:mu,on?10.5:9.5,'center',on?'700':'')};
  const POS={'kanalik proksymalny':[130,22],'grube ramię wstępujące':[300,128],'kanalik dalszy':[340,22],'cewka zbiorcza':[470,120],'cała kanalik + pętla':[230,232]};
  Object.entries(POS).forEach(([n,[x,y]])=>lab(x,y,n.replace('cała kanalik + pętla','kanalik i pętla'),D[k][1]===n));
  const RP={'kanalik proksymalny':[130,40],'grube ramię wstępujące':[252,160],'kanalik dalszy':[330,44],'cewka zbiorcza':[400,130],'cała kanalik + pętla':[230,170]};const [cx2,cy2]=RP[D[k][1]];X.strokeStyle=C.R;X.lineWidth=3;X.setLineDash([6,4]);X.beginPath();X.arc(cx2,cy2,34,0,6.283);X.stroke();X.setLineDash([]);
  txt(X,'mocz →',430,238,mu,10,'center');
  el.querySelector('#dcR').textContent=D[k][0]+' – '+D[k][1];
  el.querySelector('#dcL').innerHTML=[['mechanizm',D[k][2]]].map(([a,b])=>`<div class="mk-row"><span>${a}</span><b>${b}</b></div>`).join('');
  el.querySelector('#dcN').textContent='Skutki i zastosowanie: '+D[k][3]+'.'};
 pick(el,'dcK',i=>{k=i;draw()});draw()}};
Object.assign(WIDGETS,W);
})();
