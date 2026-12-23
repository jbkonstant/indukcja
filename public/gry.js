/* Gry utrwalające do kursu EKG: animacja elektrod, układanie kolejności, uzupełnianie luk, znajdź błąd,
   podpisywanie rysunków, mieszany trening zapisów i ocena pewności. Treść napisana od zera dla Indukcji. */
window.GRY=(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/,/g,'.').replace(/[\s°/]|min|mv|mm|s$/g,'').replace(/^\+/,'');
const same=(a,b)=>{a=norm(a);b=norm(b);if(a===b)return true;const x=Number(a),y=Number(b);return a!==''&&!isNaN(x)&&x===y};

/* ---------- treści gier (indeks = numer lekcji − 1) ---------- */
const ORDER={
 0:['Ułóż drogę pobudzenia od początku do końca',['węzeł zatokowy (SA)','przedsionki','węzeł przedsionkowo-komorowy (AV)','pęczek Hisa','odnogi pęczka Hisa','włókna Purkinjego'],'Pobudzenie zawsze startuje w węźle SA, przechodzi przez przedsionki, zwalnia w węźle AV, a potem szybką drogą (His → odnogi → Purkinje) rozchodzi się po komorach.'],
 1:['Ułóż elementy jednego pobudzenia w kolejności na zapisie',['załamek P','odcinek PR','zespół QRS','punkt J','odcinek ST','załamek T'],'Najpierw przedsionki (P), potem przerwa w węźle AV (PR), pobudzenie komór (QRS), koniec QRS (J), komory „w całości pobudzone” (ST) i powrót do spoczynku (T).'],
 3:['Ułóż kroki oceny każdego zapisu',['rytm','częstość','oś','odstęp PR','zespół QRS','ST i T','QT'],'Zawsze ta sama kolejność – dzięki niej niczego nie pominiesz, nawet w stresie.'],
 5:['Ułóż bloki AV od najłagodniejszego do najgroźniejszego',['I stopnia','II stopnia – Wenckebach','II stopnia – Mobitz II','III stopnia (całkowity)'],'Im więcej pobudzeń nie przechodzi i im niżej leży blok, tym groźniej. Mobitz II i blok całkowity zwykle wymagają stymulatora.'],
 7:['Ułóż zmiany w EKG, gdy potas rośnie coraz wyżej',['wysokie, wąskie T','płaskie P i dłuższy PR','szeroki QRS','zapis sinusoidalny','migotanie komór'],'Hiperkaliemia najpierw „wyostrza” T, potem psuje przewodzenie (P, PR, QRS), a na końcu grozi zatrzymaniem krążenia.']};
const CLOZE={
 0:[['Przy przesuwie 25 mm/s jedna duża kratka trwa','s.',['0,2','0,20']],['Przy cesze 10 mm/mV wychylenie o 10 mm to','mV.',['1']],['Fala biegnąca do dodatniej elektrody daje wychylenie w','.',['górę','gore','gora']]],
 1:[['Prawidłowy PR trwa od 0,12 do','s.',['0,2','0,20']],['QRS jest szeroki, gdy trwa co najmniej','s.',['0,12']],['Wzór Bazetta: QTc = QT podzielone przez pierwiastek z','.',['RR']]],
 2:[['Ścianę dolną oglądają odprowadzenia II, III i','.',['aVF']],['V1 przykleja się w','międzyżebrzu przy prawym brzegu mostka.',['4','IV','czwartym','4.']],['Ścianę przednią zaopatruje gałąź przednia','.',['zstępująca','zstepujaca']]],
 3:[['Rytm miarowy, 3 duże kratki między R, to','/min.',['100']],['Przy niemiarowym rytmie zespoły z 10 s mnożysz przez','.',['6']],['Tachykardia zatokowa to rytm zatokowy powyżej','/min.',['100']]],
 4:[['Prawidłowa oś mieści się od −30° do','°.',['90','+90']],['QRS dodatni w I, ujemny w aVF i ujemny w II to odchylenie osi w','.',['lewo']],['Przerost prawej komory odchyla oś w','.',['prawo']]],
 5:[['W bloku Wenckebacha PR z każdym cyklem się','.',['wydłuża','wydluza','wydłuża się']],['W WPW PR jest krótki, a QRS zaczyna się falą','.',['delta']],['W bloku III stopnia P i QRS są od siebie','.',['niezależne','niezalezne']]],
 6:[['W migotaniu przedsionków nie ma załamków','.',['P']],['Trzepotanie z przewodzeniem 2:1 daje rytm komór około','/min.',['150']],['Migotanie komór leczysz natychmiastową','.',['defibrylacją','defibrylacja']]],
 7:[['Sokolow-Lyon: S w V1 + R w V5 lub V6 ≥','mm.',['35']],['Pierwszy znak hiperkaliemii to wysokie, wąskie załamki','.',['T']],['Obniżenie ST naprzeciw uniesienia to obniżenie','.',['lustrzane']]]};
const ERR={
 0:[['Papier przesuwa się zwykle z prędkością 25 mm/s.','Jedna mała kratka to 0,04 s.','Prostokąt kalibracji pokazuje cechę napięcia.'],'Fala oddalająca się od elektrody daje wychylenie w górę.','Oddalająca się fala daje wychylenie w DÓŁ. W górę – gdy fala biegnie do elektrody.'],
 1:[['Załamek P to pobudzenie przedsionków.','Zespół QRS to pobudzenie komór.','QT skraca się, gdy serce bije szybciej.'],'Załamek T to pobudzenie przedsionków.','Załamek T to powrót komór do spoczynku (repolaryzacja).'],
 2:[['II, III i aVF patrzą na ścianę dolną.','V5 i V6 patrzą na ścianę boczną.','Zamiana elektrod rąk odwraca odprowadzenie I.'],'V1 przykleja się w 5. międzyżebrzu po lewej stronie.','V1 to 4. międzyżebrze przy PRAWYM brzegu mostka.'],
 3:[['W rytmie zatokowym przed każdym QRS jest P.','W rytmie zatokowym P jest dodatnie w II.','Tachykardia zatokowa to objaw, a nie choroba.'],'4 duże kratki między R to 60/min.','4 duże kratki to 75/min (300 : 4). 60/min to 5 kratek.'],
 4:[['Oś prawidłowa to od −30° do +90°.','QRS dodatni w I i w aVF to oś prawidłowa.','Przerost prawej komory może odchylić oś w prawo.'],'Blok przedniej wiązki odchyla oś w prawo.','Blok przedniej wiązki odchyla oś w LEWO.'],
 5:[['W bloku I stopnia każde P przechodzi do komór.','W Mobitz II PR jest stały.','W bloku lewej odnogi QRS trwa co najmniej 0,12 s.'],'W Wenckebachu PR jest za każdym razem taki sam.','W Wenckebachu PR wydłuża się z każdym cyklem, aż jedno P wypadnie.'],
 6:[['W migotaniu przedsionków RR są całkowicie nieregularne.','Trzepotanie daje fale piłokształtne.','Migotanie komór to zatrzymanie krążenia.'],'Częstoskurcz z szerokim QRS na początku traktujesz jak nadkomorowy.','Szeroki QRS: traktuj jak KOMOROWY, dopóki nie udowodnisz, że jest inaczej.'],
 7:[['W STEMI ST unosi się w dwóch sąsiednich odprowadzeniach.','Prawidłowe EKG nie wyklucza zawału.','Kryteria przerostu lewej komory są mało czułe.'],'Hiperkaliemia daje płaskie T i wyraźne fale U.','To obraz HIPOkaliemii. Hiperkaliemia daje wysokie, wąskie, namiotowe T.']};
/* podpisywanie: rysunek + miejsca [etykieta, x, y] w układzie viewBox */
const ZAL='<path d="M10 150h50 q20-34 40 0 h30 l8 14 l16-120 l16 140 l10-34 h40 q34-56 68 0 h60 q10-10 20 0h150" fill="none" stroke="#10201f" stroke-width="3"/><path d="M60 205h88M190 175h40" stroke="#bbb" stroke-width="3"/><path d="M148 26h158" stroke="#bbb" stroke-width="3"/>';
const KLAT='<path d="M70 20 q110-30 220 0 q40 120 10 270 h-240 q-30-150 10-270z" fill="#fde8df" stroke="#c98d79" stroke-width="2"/><path d="M180 30v140" stroke="#c98d79" stroke-width="10" stroke-linecap="round"/>'+[70,100,130,160,190].map((y,i)=>`<path d="M84 ${y+10} q96 ${-14+i*2} 192 0" fill="none" stroke="#e6b6a5" stroke-width="2"/>`).join('');
const OS=(()=>{let s='<circle cx="160" cy="150" r="120" fill="none" stroke="#cfe3e0" stroke-width="2"/>';for(const a of [0,60,120,90,-30,-150]){const r=a*Math.PI/180;s+=`<path d="M${160-Math.cos(r)*120} ${150-Math.sin(r)*120}L${160+Math.cos(r)*120} ${150+Math.sin(r)*120}" stroke="#9fb3ae" stroke-width="1.5"/>`}return s})();
const axP=a=>{const r=a*Math.PI/180;return [160+Math.cos(r)*120,150+Math.sin(r)*120]};
const LABEL={
 1:['Podpisz elementy zapisu','0 0 520 230',ZAL,[['P',80,112],['PR',104,205],['QRS',156,30],['ST',210,175],['T',264,92],['QT',227,26]]],
 2:['Przyklej elektrody we właściwych miejscach','0 0 360 300',KLAT,[['V1',164,132],['V2',196,132],['V3',214,152],['V4',232,170],['V5',262,170],['V6',290,170]]],
 4:['Postaw odprowadzenia na kole osi (biegun dodatni)','0 0 320 300',OS,[['I',...axP(0)],['II',...axP(60)],['III',...axP(120)],['aVF',...axP(90)],['aVL',...axP(-30)],['aVR',...axP(-150)]]]};

/* ---------- HTML ćwiczeń w lekcji ---------- */
function html(i){const out=[];
 if(LABEL[i]){const [t,vb,bg,sl]=LABEL[i];out.push(`<div class="gx" data-g="label"><h3>🏷️ ${esc(t)}</h3><p class="gh">Dotknij podpisu, potem miejsca na rysunku.</p><div class="gchips">${shuf(sl).map(s=>`<button type="button" class="gchip" data-lab="${esc(s[0])}">${esc(s[0])}</button>`).join('')}</div>
  <svg viewBox="${vb}" class="glab" role="group" aria-label="${esc(t)}">${bg}${sl.map((s,k)=>`<g class="gslot" data-ans="${esc(s[0])}" tabindex="0" role="button" aria-label="Miejsce ${k+1}"><circle cx="${s[1]}" cy="${s[2]}" r="15"/><text x="${s[1]}" y="${s[2]+5}" text-anchor="middle">?</text></g>`).join('')}</svg><p class="gmsg" aria-live="polite"></p></div>`)}
 if(ORDER[i]){const [t,it,w]=ORDER[i];out.push(`<div class="gx" data-g="order"><h3>🔢 ${esc(t)}</h3><p class="gh">Dotykaj po kolei – od pierwszego do ostatniego.</p><ol class="gord"></ol><div class="gchips">${shuf(it.map((x,k)=>[x,k])).map(([x,k])=>`<button type="button" class="gchip" data-k="${k}">${esc(x)}</button>`).join('')}</div><p class="gmsg" aria-live="polite"></p><button type="button" class="lnk gagain" hidden>Jeszcze raz</button></div>`)}
 if(CLOZE[i])out.push(`<div class="gx" data-g="cloze"><h3>✍️ Uzupełnij z pamięci</h3><p class="gh">Wpisz brakujące słowo albo liczbę. Pisanie z pamięci utrwala mocniej niż wybieranie.</p>${CLOZE[i].map((c,k)=>`<div class="gcl"><label>${esc(c[0])} <span class="gnw"><input data-c="${k}" size="7" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Brakujące słowo">${c[1].startsWith(".")||c[1].startsWith("°")?"":" "}${esc(c[1])}</span></label><button type="button" class="sec" data-chk="${k}">Sprawdź</button><span class="gres" aria-live="polite"></span></div>`).join('')}</div>`);
 if(ERR[i]){const [ok,bad]=ERR[i];out.push(`<div class="gx" data-g="err"><h3>🔎 Znajdź błąd</h3><p class="gh">Jedno zdanie jest fałszywe. Które?</p><div class="kopts">${shuf([...ok.map(x=>[x,0]),[bad,1]]).map(([x,b])=>`<button type="button" data-bad="${b}">${esc(x)}</button>`).join('')}</div><p class="gmsg" aria-live="polite"></p></div>`)}
 return out.length?`<section class="gsec"><h2 class="kph">🎮 Ćwiczenia – utrwal, zanim zrobisz quiz</h2>${out.join('')}</section>`:''}
const done=(g,ok)=>{if(g._d)return;g._d=1;g.dispatchEvent(new CustomEvent('gdone',{bubbles:true,detail:{ok}}))};
function items(i){const out=[],x=document.createElement('div');x.innerHTML=html(i);
 x.querySelectorAll('.gx').forEach(g=>{const t=g.dataset.g,top=g.querySelector('h3').textContent.replace(/^\S+\s/,'');
  if(t==='cloze')g.querySelectorAll('.gcl').forEach((c,k)=>{out.push({key:'cl'+k,topic:'Uzupełnij: '+CLOZE[i][k][0].slice(0,50)+'…',html:`<div class="gx" data-g="cloze"><h3>✍️ Uzupełnij z pamięci</h3>${c.outerHTML}</div>`})});
  else out.push({key:t,topic:top,html:g.outerHTML})});return out}
function bind(i,root){root=root||document;
 root.querySelectorAll('.gx[data-g=label]').forEach(g=>{let sel=null;const msg=g.querySelector('.gmsg');
  g.querySelectorAll('.gchip').forEach(b=>b.onclick=()=>{if(b.disabled)return;g.querySelectorAll('.gchip').forEach(x=>x.classList.toggle('on',x===b));sel=b});
  const put=s=>{if(!sel||s.classList.contains('done'))return;g._e=g._e||0;if(s.dataset.ans===sel.dataset.lab){s.classList.add('done');s.querySelector('text').textContent=sel.dataset.lab;sel.disabled=true;sel.classList.remove('on');sel=null;msg.textContent='Dobrze!';
    if(!g.querySelector('.gchip:not(:disabled)')){msg.innerHTML='<b>Wszystko na miejscu ✓</b>';done(g,!g._e)}}else{g._e++;s.classList.add('bad');setTimeout(()=>s.classList.remove('bad'),600);msg.textContent=`To nie tu. Spróbuj inne miejsce dla „${sel.dataset.lab}”.`}};
  g.querySelectorAll('.gslot').forEach(s=>{s.onclick=()=>put(s);s.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();put(s)}}})});
 root.querySelectorAll('.gx[data-g=order]').forEach(g=>{const [,it,w]=ORDER[i];let n=0,err=0;const ol=g.querySelector('.gord'),msg=g.querySelector('.gmsg'),ag=g.querySelector('.gagain');
  g.querySelectorAll('.gchip').forEach(b=>b.onclick=()=>{if(b.disabled)return;if(+b.dataset.k===n){b.disabled=true;ol.insertAdjacentHTML('beforeend',`<li>${esc(it[n])}</li>`);n++;msg.textContent='';if(n===it.length){msg.innerHTML=`<b>${err?'Ułożone ('+err+' pomyłek).':'Bezbłędnie ✓'}</b> ${esc(w)}`;ag.hidden=false;done(g,!err)}}
   else{err++;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),500);msg.textContent=`Jeszcze nie „${b.textContent}”. Co jest wcześniej?`}});
  ag.onclick=()=>{const p=g.parentNode,x=document.createElement('div');x.innerHTML=html(i);const ng=x.querySelector('.gx[data-g=order]');g.replaceWith(ng);bind(i,ng.parentNode)}});
 root.querySelectorAll('.gx[data-g=cloze]').forEach(g=>g.querySelectorAll('[data-chk]').forEach(b=>{const k=+b.dataset.chk,c=CLOZE[i][k],inp=g.querySelector(`[data-c="${k}"]`),res=b.nextElementSibling;
  const chk=()=>{const v=inp.value.trim();if(!v){res.textContent='Wpisz odpowiedź.';return}const ok=c[2].some(a=>same(v,a));inp.classList.toggle('ok',ok);inp.classList.toggle('no',!ok);res.innerHTML=ok?'✓ Dobrze':`✗ Poprawnie: <b>${esc(c[2][0])}</b>`;done(g,ok)};
  b.onclick=chk;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();chk()}}}));
 root.querySelectorAll('.gx[data-g=err]').forEach(g=>g.querySelectorAll('[data-bad]').forEach(b=>b.onclick=()=>{if(g.dataset.done)return;g.dataset.done=1;const ok=b.dataset.bad==='1';
  g.querySelector('[data-bad="1"]').classList.add('no');if(!ok)b.classList.add('pick');done(g,ok);g.querySelector('.gmsg').innerHTML=`<b>${ok?'Trafione ✓':'To zdanie jest prawdziwe.'}</b> Błąd: „${esc(ERR[i][1])}”. ${esc(ERR[i][2])}`}));
 root.querySelectorAll('[data-anim=wektor]').forEach(anim)}

/* ---------- animacja: fala, elektroda i kreska na zapisie ---------- */
/* Wersja podręcznikowa: fala do plusa → wychylenie w górę, od plusa → w dół, prostopadle → małe w górę i w dół (dwufazowe). */
const PAN=[['DO plusa','fala jedzie do plusa → kreska w GÓRĘ',[16,96],[96,36],[112,24],s=>Math.sin(Math.PI*s)],
 ['OD plusa','fala ucieka od plusa → kreska w DÓŁ',[96,36],[16,96],[112,24],s=>-Math.sin(Math.PI*s)],
 ['PROSTOPADLE','najpierw trochę w górę, potem trochę w dół',[86,10],[86,110],[118,60],s=>0.45*Math.sin(2*Math.PI*s)]];
const NS=90;
function animHTML(){return `<div class="kanim" data-anim="wektor"><div class="kanp">${PAN.map((p,k)=>`<figure class="kan"><svg viewBox="0 0 140 200" aria-hidden="true"><defs><marker id="ka${k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d99a00"/></marker></defs>
 <rect x="2" y="2" width="136" height="196" rx="14" fill="#f3f8f7" stroke="#cfe3e0"/>
 <line x1="${p[2][0]}" y1="${p[2][1]}" x2="${p[3][0]}" y2="${p[3][1]}" stroke="#d99a00" stroke-width="2.5" stroke-dasharray="4 4" opacity=".6" marker-end="url(#ka${k})"/>
 <circle class="kel" cx="${p[4][0]}" cy="${p[4][1]}" r="12" fill="#e5484d"/><text x="${p[4][0]}" y="${p[4][1]+5}" text-anchor="middle" fill="#fff" font-weight="800" font-size="16">+</text>
 <circle class="kdot" r="8" fill="#ffd21f" stroke="#d99a00" stroke-width="3" cx="${p[2][0]}" cy="${p[2][1]}"/>
 <path d="M10 138h120" stroke="#cfd8d6" stroke-width="1.5"/><polyline class="ktr" fill="none" stroke="#10201f" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" points=""/>
 <text x="70" y="192" text-anchor="middle" font-size="14" font-weight="800" fill="#10201f">${p[0]}</text></svg><figcaption class="kcap">${p[1]}</figcaption></figure>`).join('')}</div>
 <p class="kbig">Fala <b>DO</b> plusa → kreska w <b>górę</b>. Fala <b>OD</b> plusa → kreska w <b>dół</b>. Fala <b>prostopadle</b> → trochę w górę i trochę w dół.</p>
 <div class="row"><button type="button" class="sec" data-a="play">⏸ Pauza</button><button type="button" class="sec" data-a="slow">🐢 Wolniej</button></div></div>`}
function anim(box){if(box._on)return;box._on=1;const fs=[...box.querySelectorAll('.kan')],D=[3600,7200];let dur=D[0],t0=performance.now(),paused=false,pt=0;
 const draw=f=>{fs.forEach((fig,k)=>{const P=PAN[k],n=Math.round(f*NS),pts=[];
  // kreska: płasko – wychylenie w czasie, gdy fala biegnie – płasko
  for(let j=0;j<=n;j++){const s=j/NS;pts.push(`${10+s*120},${138-P[5](s)*32}`)}
  const x=P[2][0]+(P[3][0]-P[2][0])*f,y=P[2][1]+(P[3][1]-P[2][1])*f,v=P[5](f);
  fig.querySelector('.kdot').setAttribute('cx',x);fig.querySelector('.kdot').setAttribute('cy',y);fig.querySelector('.ktr').setAttribute('points',pts.join(' '));
  fig.querySelector('.kel').setAttribute('r',12+Math.max(0,v)*5);const c=fig.querySelector('.kcap');c.classList.toggle('up',v>0.1&&f<1);c.classList.toggle('dn',v<-0.1&&f<1)})};
 // zawsze w ruchu; krótki postój na końcu pokazuje cały zapis
 const loop=now=>{if(!box.isConnected)return;if(!paused){const f=((now-t0)%(dur+900))/dur;draw(Math.min(1,f))}requestAnimationFrame(loop)};
 const btn=a=>box.querySelector(`[data-a=${a}]`);
 btn('play').onclick=()=>{paused=!paused;if(paused)pt=performance.now();else t0+=performance.now()-pt;btn('play').textContent=paused?'▶ Odtwórz':'⏸ Pauza'};
 btn('slow').onclick=()=>{const f=((performance.now()-t0)%(dur+900))/dur;dur=dur===D[0]?D[1]:D[0];t0=performance.now()-f*dur;btn('slow').textContent=dur===D[0]?'🐢 Wolniej':'🐇 Szybciej'};
 requestAnimationFrame(loop)}

/* ---------- mieszany trening zapisów ---------- */
const TK=['N','TACH','BRAD','AF','AFL','AVB1','W','M2','AVB3','LBBB','RBBB','STA','STI','LVH','RVH','K','WPW','PVC','VT','VF'];
function trening(st,save){const PD=window.EKG&&EKG.PD;if(!PD)return '<div class="wrap klesson"><p>Wczytuję…</p></div>';
 const pb=st.pb||{},pool=shuf(TK),pri=TK.filter(k=>pb[k]),set=[...new Set([...shuf(pri),...pool])].slice(0,10);
 return `<div class="wrap klesson"><a class="kback" href="#kurs">← Kurs EKG</a><div class="klh"><small>Trening mieszany</small><h1>10 zapisów z różnych tematów</h1>
 <p class="kmeta">Mieszane zapisy uczą rozróżniać podobne obrazy – tak jak na egzaminie i przy pacjencie. Zapisy, przy których pomyliłeś się „na pewno”, wracają tu częściej.</p></div>
 ${set.map((k,j)=>{const opts=shuf([k,...shuf(TK.filter(x=>x!==k)).slice(0,3)]);return `<div class="kq" id="tq${j}" data-k="${k}"><p class="kqq"><b>Zapis ${j+1}.</b> Co to jest?</p><div class="kstrip"><canvas data-ekg="${k}" data-l="I,II,III,aVF,V1,V5" data-ms="5000" aria-label="Zapis EKG do oceny"></canvas><small>25 mm/s · 10 mm/mV</small></div>
 ${conf()}<div class="kopts">${opts.map(o=>`<button type="button" data-t="${o}">${esc(PD[o][1])}</button>`).join('')}</div><div class="kexp" aria-live="polite"></div></div>`}).join('')}
 <div id="tRes" aria-live="polite"></div><p><button type="button" class="pri" id="tNew">Nowa seria</button></p></div>`}
function bindTrening(st,save,redraw){const PD=EKG.PD;let n=0,ok=0;const tot=document.querySelectorAll('[id^=tq]').length;
 document.querySelectorAll('#v-kurs canvas[data-ekg]').forEach(c=>EKG.drawStatic(c,c.dataset.ekg,c.dataset.l.split(','),+c.dataset.ms));
 document.querySelectorAll('[id^=tq]').forEach(q=>{bindConf(q);q.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(q.dataset.done)return;q.dataset.done=1;const k=q.dataset.k,good=b.dataset.t===k,sure=!q.querySelector('.gconf.on');
  b.classList.add(good?'ok':'no');q.querySelector(`[data-t="${k}"]`).classList.add('ok');n++;if(good)ok++;st.pb=st.pb||{};
  if(!good&&sure)st.pb[k]=(st.pb[k]||0)+1;else if(good&&sure&&st.pb[k])st.pb[k]--;if(st.pb[k]<=0)delete st.pb[k];save();
  q.querySelector('.kexp').innerHTML=`${!good&&sure?'<p class="gwarn">Byłeś pewny, a to pomyłka – ten zapis wróci w kolejnym treningu.</p>':''}<p><b>${esc(PD[k][1])}.</b> ${esc(PD[k][3])}</p>`;
  if(n===tot)document.getElementById('tRes').innerHTML=`<div class="kres ${ok>=8?'ok':''}"><b>${ok}/${tot}</b><span>${ok>=8?'Świetnie rozróżniasz zapisy.':'Przejrzyj wyjaśnienia i zrób nową serię.'}</span></div>`})});
 document.getElementById('tNew').onclick=()=>{redraw();scrollTo(0,0)}}
/* ---------- test z odczytu EKG: 12 zapisów, rozpoznanie + cecha, która je potwierdza ---------- */
function egzamin(st,save,redraw){const PD=window.EKG&&EKG.PD,v=document.getElementById('v-kurs');if(!PD){v.innerHTML='<div class="wrap klesson"><p>Wczytuję…</p></div>';return}
 const pb=st.pb||{},N=12,set=[...new Set([...shuf(TK.filter(k=>pb[k])),...shuf(TK)])].slice(0,N),R=[];let i=0;
 const f1=k=>String(PD[k][3]).split(/(?<=\.)\s/)[0];
 const sfx=ok=>{try{ok?GAME.SFX.ok():GAME.SFX.bad()}catch(e){}},xp=n=>{try{KURS.xp(n)}catch(e){}};
 function q(){const k=set[i],o1=shuf([k,...shuf(TK.filter(x=>x!==k)).slice(0,3)]),o2=shuf([k,...shuf(TK.filter(x=>x!==k&&f1(x)!==f1(k))).slice(0,2)]),r={k,a:null,b:null};R.push(r);
  v.innerHTML=`<div class="wrap klesson etest"><a class="kback" href="#kurs">← Kurs EKG</a><div class="ettop"><b>Test z odczytu EKG</b><span>Zapis ${i+1} z ${N}</span></div><div class="dlbar"><i style="width:${i/N*100}%"></i></div>
  <div class="etgrid"><div class="kstrip"><canvas data-l="I,II,III,aVR,aVL,aVF" aria-label="Odprowadzenia kończynowe"></canvas></div><div class="kstrip"><canvas data-l="V1,V2,V3,V4,V5,V6" aria-label="Odprowadzenia przedsercowe"></canvas></div></div>
  <small class="etsc">25 mm/s · 10 mm/mV</small>
  <div class="kq"><p class="kqq"><b>1.</b> Co pokazuje ten zapis?</p><div class="kopts" id="e1">${o1.map(x=>`<button type="button" data-t="${x}">${esc(PD[x][1])}</button>`).join('')}</div></div>
  <div class="kq hide" id="e2w"><p class="kqq"><b>2.</b> Która cecha na zapisie to potwierdza?</p><div class="kopts etf" id="e2">${o2.map(x=>`<button type="button" data-t="${x}">${esc(f1(x))}</button>`).join('')}</div></div>
  <div class="kexp" id="eExp" aria-live="polite"></div><p class="etnext hide"><button type="button" class="pri" id="dlNext">${i<N-1?'Następny zapis →':'Zobacz wynik →'}</button></p></div>`;
  v.querySelectorAll('canvas[data-l]').forEach(c=>EKG.drawStatic(c,k,c.dataset.l.split(','),4000));
  v.querySelectorAll('#e1 button').forEach(b=>b.onclick=()=>{if(r.a!=null)return;r.a=b.dataset.t===k;b.classList.add(r.a?'ok':'no');v.querySelector(`#e1 [data-t="${k}"]`).classList.add('ok');sfx(r.a);if(r.a)xp(10);
   v.querySelector('#e2w').classList.remove('hide');v.querySelector('#e2w').scrollIntoView({block:'nearest',behavior:'smooth'})});
  v.querySelectorAll('#e2 button').forEach(b=>b.onclick=()=>{if(r.b!=null||r.a==null)return;r.b=b.dataset.t===k;b.classList.add(r.b?'ok':'no');v.querySelector(`#e2 [data-t="${k}"]`).classList.add('ok');sfx(r.b);if(r.b)xp(5);
   v.querySelector('#eExp').innerHTML=`<p><b>${esc(PD[k][1])}.</b> ${esc(PD[k][2])} ${esc(PD[k][3])}</p>`;const nx=v.querySelector('.etnext');nx.classList.remove('hide');nx.scrollIntoView({block:'nearest',behavior:'smooth'})});
  v.querySelector('#dlNext').onclick=()=>{i++;i<N?q():end()};scrollTo(0,0)}
 function end(){const pts=R.reduce((a,r)=>a+(r.a?2:0)+(r.b?1:0),0),max=N*3,pc=Math.round(pts/max*100),bad=R.filter(r=>!r.a||!r.b);
  st.pb=st.pb||{};R.forEach(r=>{if(!r.a)st.pb[r.k]=(st.pb[r.k]||0)+1});const o=st.et||{};st.et={best:Math.max(o.best||0,pc),last:pc,at:Date.now(),n:(o.n||0)+1};save();
  if(pc>=80)try{GAME.SFX.win()}catch(e){}
  v.innerHTML=`<div class="wrap klesson etest"><a class="kback" href="#kurs">← Kurs EKG</a><div class="dlend"><div class="cpbig">${pc>=80?'🏆':pc>=60?'👍':'📚'}</div><h1>${pc}%</h1>
  <p>${R.filter(r=>r.a).length} z ${N} rozpoznań trafnych · ${R.filter(r=>r.b).length} z ${N} cech wskazanych dobrze · najlepszy wynik: ${st.et.best}%</p>
  <p class="note">Punktacja: rozpoznanie 2 pkt, właściwa cecha 1 pkt. ${pc>=80?'Poziom egzaminacyjny – tak trzymaj.':'Pomylone zapisy częściej wrócą w treningu.'}</p></div>
  ${bad.length?`<div class="dlweak"><b>Do powtórki:</b><ul>${bad.map(r=>`<li><b>${esc(PD[r.k][1])}</b> – ${esc(f1(r.k))}</li>`).join('')}</ul></div>`:''}
  <p class="row"><button type="button" class="pri" id="dlNext">Nowy test</button><a class="sec" href="#kurs/trening">Trening słabych punktów</a></p></div>`;
  v.querySelector('#dlNext').onclick=()=>redraw();scrollTo(0,0)}
 q()}
/* ---------- ocena pewności ---------- */
const conf=()=>`<div class="gconfw"><button type="button" class="gconf" aria-pressed="false">🤔 Zgaduję</button><small>Zaznacz przed odpowiedzią, jeśli nie jesteś pewny.</small></div>`;
function bindConf(q){const b=q.querySelector('.gconf');if(b)b.onclick=()=>{if(q.dataset.done)return;b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'))}}
return {html,items,bind,animHTML,anim,trening,bindTrening,egzamin,conf,bindConf};
})();
