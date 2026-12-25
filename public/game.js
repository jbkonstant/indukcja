/* Indukcja – warstwa gry: XP, poziomy, odznaki, combo, lekcje-sesje, ścieżka z blokadami, skrzynie, maskotka, dźwięki. */
(()=>{
let A;const $=id=>document.getElementById(id);
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const SESSION=10;
const PHASES=[['Preoksygenacja',3],['Indukcja',3],['Podtrzymanie',3],['Wybudzenie',1]];
const phaseOf=n=>{let a=0;for(const [nm,k] of PHASES){a+=k;if(n<a)return nm}return 'Wybudzenie'};

/* ---------- poziomy ---------- */
const LV=[[0,'Pierwszak'],[120,'Student II roku'],[300,'Student III roku'],[600,'Student IV roku'],[1000,'Student V roku'],[1500,'Student VI roku'],[2200,'Stażysta'],[3000,'Rezydent I roku'],[4000,'Rezydent III roku'],[5300,'Rezydent V roku'],[7000,'Specjalista'],[9000,'Starszy specjalista'],[11500,'Ordynator'],[14500,'Docent'],[18000,'Profesor']];
const lvOf=xp=>{let i=0;while(i+1<LV.length&&xp>=LV[i+1][0])i++;return {n:i+1,name:LV[i][1],from:LV[i][0],to:(LV[i+1]||[LV[i][0]+5000])[0],max:i===LV.length-1}};

/* ---------- stan ---------- */
const G=()=>{const st=A.st;st.g=st.g||{};const g=st.g;g.xp=g.xp||{};g.b=g.b||{};g.chest=g.chest||{};g.f=g.f||{};if(g.snd==null)g.snd=true;if(g.best==null)g.best=0;return g};
const today=()=>A.today();
const xpTotal=()=>Object.values(G().xp).reduce((a,v)=>a+v,0);
const xpToday=()=>G().xp[today()]||0;
let combo=0,spo2=94,sess={n:0,ok:0,xp:0,best:0,t0:0,sp:94},queue=[],showing=false,lastPt={x:innerWidth/2,y:innerHeight/2};
addEventListener('pointerdown',e=>{lastPt={x:e.clientX,y:e.clientY}},true);

/* ---------- dźwięki (Web Audio, bez plików) ---------- */
let ac=null;
function tone(seq){if(!G().snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime;
 seq.forEach(([f,d,at,type,v])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+at);g.gain.linearRampToValueAtTime(v||.09,t+at+.015);g.gain.exponentialRampToValueAtTime(.0001,t+at+d);o.connect(g).connect(ac.destination);o.start(t+at);o.stop(t+at+d+.05)})}catch(e){}}
const SFX={ok:()=>tone([[1047,.16,0,'sine',.08],[2094,.12,0,'sine',.015],[1568,.32,.075,'sine',.08],[3136,.2,.075,'sine',.015]]),mid:()=>tone([[520,.14,0,'triangle',.07]]),bad:()=>tone([[220,.18,0,'triangle',.06]]),
 combo:()=>tone([[784,.1,0],[988,.1,.07],[1319,.2,.14]]),
 win:()=>tone([[523,.16,0],[659,.16,.12],[784,.16,.24],[1047,.4,.36,'sine',.1]]),
 badge:()=>tone([[880,.12,0,'triangle'],[1175,.12,.1,'triangle'],[1568,.35,.2,'sine',.1]])};

/* ---------- maskotka (motyl z logo) ---------- */
const BF=`<svg class="gbf" viewBox="0 0 46 40" aria-hidden="true"><g class="w1"><path d="M21 20C17 8 6 5 4 11c-2 6 6 9 13 9-6 1-10 6-7 10 3 4 9 0 11-10z" fill="#7fd1c8"/></g><g class="w2"><path d="M25 20C29 8 40 5 42 11c2 6-6 9-13 9 6 1 10 6 7 10-3 4-9 0-11-10z" fill="#ffd21f"/></g><rect x="21.3" y="15" width="3.4" height="19" rx="1.7" fill="#fff"/><circle cx="23" cy="11.5" r="2.4" fill="#fff"/></svg>`;
const CHEER=['Synapsy pracują!','Neurony się łączą!','Parametry stabilne.','Rytm zatokowy, miarowy.','Coraz bliżej profesury!','Hipokamp zadowolony.','Saturacja wiedzy rośnie.','Tak wygląda dobra indukcja.'];
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- odznaki ---------- */
function ctx(){const st=A.st,g=G();let kn=0;const by={};
 for(const S of Object.values(A.SUBJ)){const d=A.DECKS[S.id];let k=0;if(d)for(const c of d.cards)if(A.known(st.prog[c.k]))k++;by[S.id]={k,n:d?d.cards.length:0};kn+=k}
 let read=0,done=0,full=0,perfect=0;
 for(const S of Object.values(A.SUBJ)){let all=true;for(const m of S.PATH){const p=st.path[m]||{};if(p.read)read++;if((p.test||0)>=100)perfect++;const dn=A.doneIn(S.id,m);if(dn)done++;else all=false}if(all&&S.PATH.length)full++}
 const lekOk=Object.values(st.lek||{}).filter(v=>v.l).length,cases=Object.values(st.cases||{}).filter(v=>v&&v.n).length;
 const goalDays=Object.values(st.days||{}).filter(v=>v>=+st.goal).length;
 return {kn,by,read,done,full,perfect,lekOk,cases,goalDays,streak:A.streak(),best:g.best,lv:lvOf(xpTotal()).n,subjTouched:Object.values(by).filter(x=>x.k>0).length,nSubj:Object.keys(by).length,f:g.f}}
const B=[
 ['first','Pierwsze cięcie','Pierwsza fiszka oceniona na „Wiem”','🩺','#7fd1c8',c=>[c.kn,1]],
 ['k50','Rozgrzewka','50 fiszek na „Wiem”','🧠','#7fd1c8',c=>[c.kn,50]],
 ['k250','Pamięć operacyjna','250 fiszek na „Wiem”','💡','#ffd21f',c=>[c.kn,250]],
 ['k1000','Pamięć słonia','1000 fiszek na „Wiem”','🐘','#ff6b5b',c=>[c.kn,1000]],
 ['read1','Mól książkowy','Pierwsza przeczytana lekcja','📖','#7fd1c8',c=>[c.read,1]],
 ['read15','Bibliotekarz','15 przeczytanych lekcji','📚','#ffd21f',c=>[c.read,15]],
 ['mod1','Zaliczone!','Pierwszy ukończony moduł (tekst, fiszki, test)','✅','#7fd1c8',c=>[c.done,1]],
 ['mod10','Seria zaliczeń','10 ukończonych modułów','🏅','#ffd21f',c=>[c.done,10]],
 ['full','Mistrz przedmiotu','Wszystkie moduły jednego przedmiotu','👑','#ff6b5b',c=>[c.full,1]],
 ['perfect','Bez skazy','Test modułu na 100%','💯','#ffd21f',c=>[c.perfect,1]],
 ['combo10','Saturacja 100%','Seria 10 × „Wiem” z rzędu','⚡','#7fd1c8',c=>[c.best,10]],
 ['combo25','Rytm zatokowy','Seria 25 × „Wiem” z rzędu','🔥','#ff6b5b',c=>[c.best,25]],
 ['st3','Rytm serca','3 dni nauki z rzędu','❤️','#ff6b5b',c=>[c.streak,3]],
 ['st7','Tydzień dyżurów','7 dni nauki z rzędu','📅','#ffd21f',c=>[c.streak,7]],
 ['st30','Żelazna kondycja','30 dni nauki z rzędu','🏆','#ff6b5b',c=>[c.streak,30]],
 ['goal5','Pięć dyżurów','5 dni z przyjętą dzienną dawką','🎯','#7fd1c8',c=>[c.goalDays,5]],
 ['case1','Pierwszy pacjent','Ukończony przypadek kliniczny','🚑','#7fd1c8',c=>[c.cases,1]],
 ['case5','Detektyw kliniczny','5 ukończonych przypadków','🔎','#ffd21f',c=>[c.cases,5]],
 ['lek50','Bank pytań','50 trafnych odpowiedzi w bazach pytań','📝','#7fd1c8',c=>[c.lekOk,50]],
 ['lek300','Pogromca LEK-u','300 trafnych odpowiedzi w bazach pytań','🎓','#ff6b5b',c=>[c.lekOk,300]],
 ['inter','Interdyscyplinarny','Fiszki na „Wiem” we wszystkich przedmiotach','🧬','#ffd21f',c=>[c.subjTouched,c.nSubj]],
 ['night','Nocna zmiana','Nauka między 23:00 a 4:00','🌙','#7fd1c8',c=>[c.f.night?1:0,1]],
 ['early','Poranny obchód','Nauka między 5:00 a 7:30','🌅','#ffd21f',c=>[c.f.early?1:0,1]],
 ['lv5','Student V roku','Osiągnij 5. poziom','⭐','#ffd21f',c=>[c.lv,5]],
 ['lv11','Specjalista','Osiągnij 11. poziom','🌟','#ff6b5b',c=>[c.lv,11]],
];
const INK={'#7fd1c8':'#0b5258','#ffd21f':'#a86f00','#ff6b5b':'#c0392b'};
const medal=(b,on,big)=>`<span class="gmed ${on?'on':''} ${big?'big':''}" style="--mc:${INK[b[4]]||b[4]};--rot:${(b[0].length*7%13)-6}deg"><span>${b[3]}</span></span>`;
function checkBadges(silent){const g=G(),c=ctx(),got=[];
 for(const b of B){if(g.b[b[0]])continue;const [v,t]=b[5](c);if(v>=t){g.b[b[0]]=Date.now();got.push(b)}}
 if(got.length){A.save();if(!silent)got.forEach(b=>enqueue({type:'badge',b}))}return got}

/* ---------- XP ---------- */
function addXP(n,at,label){if(n<=0)return;const g=G(),before=lvOf(xpTotal());g.xp[today()]=(g.xp[today()]||0)+n;A.save();
 floatXP(n,at,label);hud();const after=lvOf(xpTotal());if(after.n>before.n)enqueue({type:'level',lv:after})}
function floatXP(n,at,label){if(RM())return;const el=document.createElement('div');el.className='gfloat';el.textContent=`+${n} XP${label?' · '+label:''}`;
 const p=at||lastPt;el.style.left=p.x+'px';el.style.top=p.y+'px';document.body.appendChild(el);setTimeout(()=>el.remove(),1200)}
function flags(){const h=new Date().getHours(),m=new Date().getMinutes(),g=G();if(h>=23||h<4)g.f.night=1;if(h>=5&&(h<7||(h===7&&m<=30)))g.f.early=1}

/* ---------- zdarzenia z aplikacji ---------- */
function ev(type,d){d=d||{};flags();
 if(type==='card'){
  if(!sess.t0)sess.t0=Date.now();sess.n++;
  if(d.r===2){combo++;sess.ok++;spo2=Math.min(100,spo2+2);const bonus=combo>=5?2:0;addXP(10+bonus,null,combo>=5?`seria ×${combo}`:'');sess.xp+=10+bonus;
   if(combo>G().best){G().best=combo}if(combo===5||combo===10||combo===25||combo%50===0){SFX.combo();comboFlash()}else SFX.ok()}
  else{if(combo>=5)comboBreak(combo);combo=0;spo2=Math.max(82,spo2-(d.r===1?1:4));const x=d.r===1?6:2;addXP(x);sess.xp+=x;d.r===1?SFX.mid():SFX.bad()}
  sess.best=Math.max(sess.best,combo);drawSess();
  sess.sp=spo2;
  if(sess.n>=SESSION){const s=sess;sess={n:0,ok:0,xp:0,best:0,t0:0,sp:spo2};setTimeout(()=>enqueue({type:'session',s}),350);drawSess()}}
 else if(type==='lesson'){addXP(25,null,'lekcja');SFX.win()}
 else if(type==='quiz'){if(d.good){addXP(5);SFX.ok()}else SFX.bad()}
 else if(type==='test'){if(d.pass){const x=50+(d.pct>=100?25:0);addXP(x,{x:innerWidth/2,y:innerHeight/3},d.pct>=100?'perfekcyjnie':'moduł zaliczony');SFX.win()}}
 else if(type==='case'){addXP(10*(d.score||0)+10,{x:innerWidth/2,y:innerHeight/3},'przypadek');SFX.win()}
 else if(type==='xp'){addXP(d.n||0)}
 else if(type==='lek'){addXP(d.good?8:2);d.good?SFX.ok():SFX.bad()}
 else if(type==='goal'){addXP(20,{x:innerWidth/2,y:innerHeight/3},'cel dnia');enqueue({type:'goal'})}
 checkBadges();hud()}

/* ---------- combo ---------- */
function comboFlash(){const el=$('gCombo');if(!el)return;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
function comboBreak(n){const el=$('gCombo');if(el){el.classList.add('broke');setTimeout(()=>el.classList.remove('broke'),700)}}

/* ---------- sesja fiszek (lekcja jak w Duolingo) ---------- */
function drawSess(){const el=$('gSess');if(!el)return;let a=0;
 const segs=PHASES.map(([nm,k])=>{let h='';for(let i=0;i<k;i++,a++)h+=`<i class="${a<sess.n?'on':''}"></i>`;return `<div class="gph ${phaseOf(sess.n)===nm?'now':''}"><small>${nm}</small><div>${h}</div></div>`}).join('');
 const low=spo2<90,full=spo2>=100;
 el.innerHTML=`<div class="gsbar" role="progressbar" aria-label="Postęp sesji: ${phaseOf(sess.n)}" aria-valuemin="0" aria-valuemax="${SESSION}" aria-valuenow="${sess.n}">${segs}</div>
  <div class="gmon ${low?'low':''} ${full?'full':''}" id="gCombo" aria-live="polite" title="Saturacja wiedzy: rośnie z każdym „Wiem”, spada przy „Nie wiem”"><small>SpO₂</small><b>${spo2}<em>%</em></b><svg viewBox="0 0 60 18" aria-hidden="true"><path d="M0 10h14l3-3 3 3h4l3-9 4 16 3-7h6l3-2 3 2h14"/></svg>${combo>=3?`<span class="gser">seria ×${combo}</span>`:''}</div>`}

/* ---------- kolejka okienek (świętowanie) ---------- */
let held=[];
function enqueue(o){if(sess.n>0&&(o.type==='level'||o.type==='goal')){held.push(o);return}queue.push(o);if(o.type==='session'){queue.push(...held);held=[]}if(!showing)next()}
function flush(){if(held.length){const h=held;held=[];h.forEach(enqueue)}}
addEventListener('keydown',e=>{const ov=document.querySelector('.gover');if(ov&&!ov.contains(e.target)&&e.key!=='Tab'&&e.key!=='Escape'){e.stopImmediatePropagation();e.preventDefault()}},true);
function next(){const o=queue.shift();if(!o){showing=false;return}showing=true;
 if(o.type==='badge'){toast(o.b);return}
 if(o.type==='level'){note('Awans · poziom '+o.lv.n,o.lv.name);SFX.win();return}
 if(o.type==='goal'){note('Cel dnia osiągnięty','+20 XP · 🔥 '+A.streak());return}
 const ov=document.createElement('div');ov.className='gover';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
 let h='';
 if(o.type==='session'){const s=o.s,acc=s.ok/Math.max(1,s.n),ald=Math.round(acc*10),min=Math.max(1,Math.round((Date.now()-s.t0)/60000));
  const verdict=ald>=9?['Wybudzenie bez powikłań','Gotowy na oddział – wiedza stabilna.']:ald>=7?['Stabilny na sali budzeń','Jeszcze kilka powtórek i wypis.']:['Wymaga obserwacji','Wróć do tych fiszek – utrwalą się przy kolejnej sesji.'];
  h=`<div class="gcard">${BF}<small>Wybudzenie</small><div class="gald"><b>${ald}</b><span>/10</span><em>skala Aldretego</em></div><h2>${verdict[0]}</h2>
   <p class="gsay">+${s.xp} XP · ${verdict[1]}</p><div class="gbtns"><button class="pri" data-go="more">Kolejna sesja</button><button class="sec" data-go="path">Wróć do ścieżki</button></div></div>`;
  if(ald>=9)A.confetti();SFX.win()}
 else if(o.type==='level'){h=`<div class="gcard lvl">${BF}<small>Awans</small><div class="glvbig">${o.lv.n}</div><h2>${o.lv.name}</h2><p class="gsay"><b>Psyche:</b> nowy stopień w karierze. ${pick(CHEER)}</p><div class="gbtns"><button class="pri" data-go="ok">Dalej</button></div></div>`;A.confetti();SFX.win()}
 else if(o.type==='goal'){h=`<div class="gcard">${BF}<small>Dyżur zaliczony</small><h2>Dzienna dawka przyjęta!</h2><p class="gsay">+20 XP premii. Ciągłość dyżurów: 🔥 ${A.streak()} ${A.streak()===1?'dzień':'dni'}.</p><div class="gbtns"><button class="pri" data-go="ok">Super</button><button class="sec" data-go="more">Uczę się dalej</button></div></div>`}
 else if(o.type==='chest'){h=`<div class="gcard">${BF}<small>Apteczka</small><div class="gchestbig">🧰</div><h2>+${o.x} XP</h2><p class="gsay"><b>Psyche:</b> zapas na kolejny etap ścieżki.</p><div class="gbtns"><button class="pri" data-go="ok">Odbierz</button></div></div>`;A.confetti();SFX.badge()}
 else if(o.type==='lock'){h=`<div class="gcard">${BF}<small>Jeszcze płaska linia</small><h2>🔒 ${A.esc(o.m)}</h2><p class="gsay"><b>Psyche:</b> najpierw ukończ „${A.esc(o.prev)}”. Znasz już ten materiał? Zdaj test kwalifikacyjny (od 70%), a moduł się odblokuje.</p>
  <div class="gbtns"><button class="pri" data-go="jump">Test kwalifikacyjny</button><button class="sec" data-go="peek">Zajrzyj do tekstu</button><button class="sec" data-go="ok">Wróć</button></div></div>`}
 ov.innerHTML=h;document.body.appendChild(ov);requestAnimationFrame(()=>ov.classList.add('in'));
 const close=()=>{ov.classList.remove('in');setTimeout(()=>{ov.remove();next()},200);removeEventListener('keydown',esc)};
 const esc=e=>{if(e.key==='Escape')close()};addEventListener('keydown',esc);
 ov.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b){if(e.target===ov)close();return}const g=b.dataset.go;close();
  if(g==='path')location.hash='start';if(g==='more'&&location.hash!=='#fiszki')location.hash='fiszki';
  if(g==='jump')A.goStep(o.m,3);if(g==='peek')A.goStep(o.m,1)});
 const f=ov.querySelector('.pri');f&&f.focus()}
function note(t1,t2){const t=document.createElement('div');t.className='gtoast';t.setAttribute('role','status');t.innerHTML=`<div><small>${t1}</small><b>${A.esc(t2)}</b></div>`;document.body.appendChild(t);requestAnimationFrame(()=>t.classList.add('in'));setTimeout(()=>{t.classList.remove('in');setTimeout(()=>{t.remove();next()},300)},2600)}
function toast(b){const t=document.createElement('div');t.className='gtoast';t.setAttribute('role','status');
 t.innerHTML=`${medal(b,true)}<div><small>Nowa pieczątka w indeksie</small><b>${b[1]}</b><span>${b[2]}</span></div>`;document.body.appendChild(t);
 requestAnimationFrame(()=>t.classList.add('in'));SFX.badge();
 setTimeout(()=>{t.classList.remove('in');setTimeout(()=>{t.remove();next()},300)},3200)}

/* ---------- HUD w nagłówku ---------- */
function hud(){const el=$('gHud');if(!el||!A)return;const lv=lvOf(xpTotal());
 const xp=xpTotal(),pct=lv.max?100:Math.round((xp-lv.from)/(lv.to-lv.from)*100);const up=hud.last!=null&&xp>hud.last;hud.last=xp;
 el.innerHTML=`<span class="glvn${up?' up':''}" title="Poziom ${lv.n} · ${xp} XP łącznie · dziś ${xpToday()} XP"><b>${lv.name}</b><span class="glvrow"><span class="glvbar"><i style="width:${pct}%"></i></span><small class="glvxp">${lv.max?xp+' XP':`${xp-lv.from}/${lv.to-lv.from} XP`}</small></span></span>`;
 el.setAttribute('aria-label',`Poziom ${lv.n}, ${lv.name}. Dziś ${xpToday()} XP. Otwórz profil i odznaki`)}

/* ---------- ścieżka jak w grze ---------- */
const BEAT=(cls)=>`<svg class="gecg ${cls}" viewBox="0 0 40 70" aria-hidden="true"><path d="${cls==='lock'?'M20 0V70':'M20 0V12Q29 15.5 20 19V26L16 28L38 31.5L6 36L20 38.5V44Q31 49.5 20 55V70'}"/></svg>`;
// jedna zasada z zakładką „Nauka”: wszystkie moduły są otwarte, ścieżka tylko podpowiada kolejność
function unlocked(){return true}
function pathHTML(){const S=A.S(),BR=S.BRANCH,PATH=BR?S.PATH.filter(m=>!BR.mods.includes(m)):S.PATH,g=G();let firstOpen=-1,h='';
 PATH.forEach((m,i)=>{const k=A.steps(m),open=unlocked(S.id,PATH,i);if(firstOpen<0&&open&&!k.done)firstOpen=i});
 PATH.forEach((m,i)=>{const k=A.steps(m),open=unlocked(S.id,PATH,i),cur=i===firstOpen,side=i%2?'r':'l';
  const pct=(+k.read+(k.x.n?Math.min(1,k.x.seen/k.x.n):0)+ +k.test)/3*100;
  const cls=k.done?'done':cur?'cur':open?'open':'lock';
  const ticks=[['tekst',k.read],['fiszki',k.cards],['test',k.test]].map(([t,v])=>`<i class="${v?'on':''}">${v?'✓':'·'} ${t}</i>`).join('');
  if(i)h+=`<div class="gseg ${A.doneIn(S.id,PATH[i-1])?'done':open?'open':'lock'}">${BEAT(A.doneIn(S.id,PATH[i-1])?'done':open?'open':'lock')}</div>`;
  h+=`<div class="gprow ${side}">
   <div class="gplab ${cls}"><small>Moduł ${i+1}${cur?' · <b class="gnow">tu jesteś</b>':''}</small><b>${A.esc(m)}</b>${cur||(cls!=='lock'&&!k.done&&(k.read||k.x.seen))?`<span class="gticks">${ticks}</span>`:''}</div>
   <button type="button" class="mod gnode ${cls}" data-m="${A.esc(m)}" ${open?'':'data-lock="1"'} style="--p:${pct}" aria-label="Moduł ${i+1}: ${A.esc(m)}${k.done?' – ukończony':open?'':' – zablokowany'}">
    <span class="gdisc">${k.done?'<svg class="gchk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':open?A.icon(m):'<span class="glock">🔒</span>'}</span></button>
   <div class="gpgap"></div></div>`;
  if(BR&&m===BR.at)h+=`<div class="gbr" role="group" aria-label="Odnoga: ${A.esc(BR.name)}"><div class="gbrh">↳ Odnoga: ${A.esc(BR.name)} <span>– moduły dodatkowe</span></div><div class="gbrl">${BR.mods.map((b,j)=>{const kb=A.steps(b);return `<button type="button" class="mod gbrn${kb.done?' done':''}" data-m="${A.esc(b)}"><span class="gdi">${kb.done?'<svg class="gchk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':A.icon(b)}</span><span><small>R${j+1}</small><b>${A.esc(b)}</b></span></button>`}).join('')}</div></div>`;
  if((i+1)%4===0&&i<PATH.length-1){const key=S.id+':'+i,ready=PATH.slice(0,i+1).every(z=>A.doneIn(S.id,z)),got=g.chest[key];
   h+=`<div class="gseg kit">${BEAT(ready?'done':'lock')}<button type="button" class="gchest ${got?'got':ready?'ready':''}" data-chest="${key}" aria-label="${got?'Apteczka otwarta':ready?'Otwórz apteczkę z nagrodą':'Apteczka – ukończ wcześniejsze moduły'}" title="Apteczka: nagroda za ukończenie etapu">${got?'✓':'🧰'}</button></div>`}});
 const all=PATH.every(m=>A.doneIn(S.id,m));
 h+=`<div class="gseg ${all?'done':'lock'}">${BEAT(all?'done':'lock')}</div><div class="gprow fin"><span class="gtrophy">${all?'🎓':'🏥'}</span><b>${all?'Przedmiot zaliczony – wpis w indeksie':'Meta: egzamin z przedmiotu „'+A.esc(S.name)+'”'}</b></div>`;
 return `<div class="gpath" data-seed="${A.esc(S.id)}">${h}</div>`}
document.addEventListener('click',e=>{
 const n=e.target.closest('.gnode[data-lock]');if(n){e.stopImmediatePropagation();e.preventDefault();const PATH=A.S().PATH,i=PATH.indexOf(n.dataset.m);enqueue({type:'lock',m:n.dataset.m,prev:PATH[i-1]});return}
 const c=e.target.closest('.gchest');if(c){const g=G(),key=c.dataset.chest;if(g.chest[key])return;if(!c.classList.contains('ready')){c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');return}
  g.chest[key]=Date.now();const x=40+Math.floor(Math.random()*4)*10;addXP(x,null,'skrzynia');enqueue({type:'chest',x});checkBadges();A.redraw()}},true);

/* ---------- profil gracza (strona główna) ---------- */
function homeHTML(){const xp=xpTotal(),lv=lvOf(xp),st=A.st,td=st.days[today()]||0,goal=+st.goal,sk=A.streak();
 const pct=lv.max?100:Math.round((xp-lv.from)/(lv.to-lv.from)*100);
 return `<a class="gstrip" href="#odznaki" aria-label="Poziom ${lv.n}: ${lv.name}. Otwórz Indeks">${BF}<span class="gsl"><b>${lv.name}</b><span class="gxpbar"><i style="width:${pct}%"></i></span></span><span class="gsn" title="Dni nauki z rzędu">🔥 ${sk}</span><span class="gsn" title="Fiszki dziś / cel dnia">${Math.min(td,goal)}/${goal}</span><span class="gsgo" aria-hidden="true">→</span></a>`}
function tipHTML(){const Ss=Object.values(A.SUBJ),d=new Date(),seed=d.getFullYear()*400+d.getMonth()*31+d.getDate();const S=Ss[seed%Ss.length],T=S.TERMS||[];if(!T.length)return '';const t=T[(seed*7)%T.length];
 return `<p class="gtip"><b>Psyche podpowiada</b> · ${A.esc(S.name)}: <span><b>${A.esc(t[1])}</b> – ${A.esc(t[3])}</span></p>`}

/* ---------- widok: profil i odznaki ---------- */
function badgesHTML(){const xp=xpTotal(),lv=lvOf(xp),g=G(),c=ctx();
 const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=A.dkey(d);days.push([d.toLocaleDateString('pl-PL',{weekday:'short'}),g.xp[k]||0])}
 const mx=Math.max(50,...days.map(x=>x[1]));
 const got=B.filter(b=>g.b[b[0]]).length;
 return `<div class="wrap gview">
  <div class="gvhead">${BF}<div><small>Indeks studenta · Indukcja</small><h1>Poziom ${lv.n} · ${lv.name}</h1><div class="gxpbar big"><i style="width:${lv.max?100:Math.round((xp-lv.from)/(lv.to-lv.from)*100)}%"></i></div><p>${xp} XP łącznie${lv.max?'':` · ${lv.to-xp} XP do poziomu ${lv.n+1}`}</p></div></div>
  <div class="gvgrid">
   <section class="gpanel"><h2>Ostatnie 7 dni</h2><div class="gchart">${days.map(([d,v])=>`<div><span style="height:${Math.round(v/mx*100)}%" title="${v} XP"></span><em>${v}</em><small>${d}</small></div>`).join('')}</div></section>
   <section class="gpanel"><h2>Statystyki</h2><ul class="gsl"><li><b>🔥 ${c.streak}</b> dni serii</li><li><b>⚡ ${c.best}</b> najdłuższa seria „Wiem”</li><li><b>🧠 ${c.kn}</b> fiszek na „Wiem”</li><li><b>✅ ${c.done}</b> ukończonych modułów</li><li><b>🚑 ${c.cases}</b> przypadków</li><li><b>📝 ${c.lekOk}</b> trafnych pytań</li></ul>
    <label class="gsnd"><input type="checkbox" id="gSnd" ${g.snd?'checked':''}> Dźwięki</label></section></div>
  <h2 class="gbh">Wpisy zaliczeń</h2><div class="gidx">${Object.values(A.SUBJ).map(S=>{const dn=S.PATH.filter(m=>A.doneIn(S.id,m)).length;return `<details class="gisub"><summary><b>${A.esc(S.name)}</b><span>${dn} / ${S.PATH.length} zaliczeń</span><span class="gibar"><i style="width:${dn/S.PATH.length*100}%"></i></span></summary><table><tbody>${S.PATH.map((m,i)=>{const p=A.st.path[m]||{},ok=A.doneIn(S.id,m);return `<tr><td>${i+1}.</td><td>${A.esc(m)}</td><td>${p.test?p.test+'%':'–'}</td><td>${ok?'<span class="gzal">zal.</span>':''}</td></tr>`}).join('')}</tbody></table></details>`}).join('')}</div>
  <h2 class="gbh">Pieczątki <span>${got} z ${B.length}</span></h2>
  <div class="gbadges">${B.map(b=>{const on=!!g.b[b[0]],[v,t]=b[5](c);return `<div class="gbadge ${on?'on':''}">${medal(b,on,true)}<b>${b[1]}</b><small>${b[2]}</small>${on?`<em>przybita ${new Date(g.b[b[0]]).toLocaleDateString('pl-PL')}</em>`:`<span class="gbp"><i style="width:${Math.min(100,v/t*100)}%"></i></span><em>${Math.min(v,t)} / ${t}</em>`}</div>`}).join('')}</div>
  <h2 class="gbh">Ścieżka kariery</h2><ol class="glvls">${LV.map(([x,n],i)=>`<li class="${i+1<=lv.n?'on':''}"><b>${i+1}</b><span>${n}</span><small>${x} XP</small></li>`).join('')}</ol></div>`}

/* ---------- API ---------- */
window.GAME={
 credit(n){if(!A)return false;if(n>0){const g=G();g.xp['0000-00-00']=(g.xp['0000-00-00']||0)+n;A.save();A.redraw&&A.redraw()}return true},
 init(api){A=api;const g=G();
  if(!g.init){/* jednorazowe przeliczenie dotychczasowych postępów na XP */
   const c=ctx();const legacy=c.kn*10+c.read*25+c.done*50+c.cases*20+c.lekOk*8;if(legacy>0)g.xp['0000-00-00']=legacy;g.init=1;checkBadges(true);A.save()}
  hud();
  $('gHud').onclick=()=>{location.hash='odznaki'};
 },
 ev,hud,SFX,pathHTML,homeHTML,badgesHTML,lvOf,xpTotal,BEAT,
 drawSess,
 leave(){if(sess.n){sess={n:0,ok:0,xp:0,best:0,t0:0,sp:spo2}}flush()},
 bindBadges(){const s=$('gSnd');if(s)s.onchange=()=>{G().snd=s.checked;A.save();if(s.checked)SFX.ok()}},
 resetCombo(){combo=0;drawSess()},
 merge(r){if(!r)return;const g=G();for(const [k,v] of Object.entries(r.xp||{}))g.xp[k]=Math.max(g.xp[k]||0,v);
  for(const [k,v] of Object.entries(r.b||{}))if(!g.b[k]||v<g.b[k])g.b[k]=v;for(const [k,v] of Object.entries(r.chest||{}))if(!g.chest[k])g.chest[k]=v;
  g.best=Math.max(g.best||0,r.best||0);for(const k in r.f||{})g.f[k]=1;if(r.init)g.init=1},
 out(){const g=G();return {xp:g.xp,b:g.b,chest:g.chest,best:g.best,f:g.f,init:g.init||0}}
};
})();

/* ---------- ścieżka-wąż: każdy przedmiot ma własny kształt (z ziarna) ---------- */
(function(){
 const hs=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
 const NS='http://www.w3.org/2000/svg';
 function snake(el){if(!el.offsetParent)return;const sd=hs(el.dataset.seed||'x'),r=n=>((sd>>>n)%1000)/1000;
  const f=.55+r(0)*.6,ph=r(10)*6.28,b=r(20)*.4,f2=1.7+r(5);el.classList.add('snk');
  const mob=innerWidth<=560,W=el.clientWidth,A=mob?32:Math.min(120,W*.18);
  const items=[...el.children].filter(c=>c.matches('.gprow,.gseg.kit'));
  const X=items.map((c,k)=>{const t=k*.5;return (Math.sin(t*f*2+ph)+b*Math.sin(t*f2*2))/(1+b)*A+(mob?A:0)});
  // podpis po tej stronie, z której droga nie nadchodzi
  items.forEach((c,k)=>{const x=X[k];c.style.transform=`translateX(${x.toFixed(1)}px)`;
   if(!mob&&c.matches('.gprow:not(.fin)')){const o=x-((X[k-1]??x)+(X[k+1]??x))/2,s=Math.abs(o)>4?o>0:x>=0;c.classList.toggle('r',s);c.classList.toggle('l',!s)}});
  requestAnimationFrame(()=>{const R=el.getBoundingClientRect(),P=[];let cur=-1;
   items.forEach(c=>{const n=c.querySelector('.gnode,.gchest,.gtrophy');if(!n)return;const q=n.getBoundingClientRect();
    if(n.matches('.cur')||(cur<0&&n.matches('.lock')))cur=cur<0?P.length:cur;P.push([q.left+q.width/2-R.left,q.top+q.height/2-R.top])});
   if(P.length<2)return;const d=a=>a.map((p,i)=>{if(!i)return `M${p}`;const p0=a[i-2]||a[i-1],p1=a[i-1],p3=a[i+1]||p;
    return `C${p1[0]+(p[0]-p0[0])/6},${p1[1]+(p[1]-p0[1])/6} ${p[0]-(p3[0]-p1[0])/6},${p[1]-(p3[1]-p1[1])/6} ${p}`}).join('');
   let sv=el.querySelector(':scope>svg.groad');if(!sv){sv=document.createElementNS(NS,'svg');sv.setAttribute('class','groad');sv.setAttribute('aria-hidden','true');el.prepend(sv)}
   sv.setAttribute('width',R.width);sv.setAttribute('height',R.height);const all=d(P),rest=cur>=0?d(P.slice(cur)):'';
   const done=cur>=0?d(P.slice(0,cur+1)):all,w2=mob?12:14;
   // linia infuzyjna: przezroczysty dren, w przebytej części płynie lek (kropelki)
   sv.innerHTML=`<path d="${all}" stroke="#0b4f53" stroke-opacity=".26" stroke-width="${w2+3}"/><path d="${all}" stroke="#f6faf9" stroke-width="${w2}"/>`+
    (cur!==0?`<path d="${done}" stroke="#7fd1c8" stroke-width="${w2-5}"/><path class="gdrip" d="${done}" stroke="#0e5b5f" stroke-width="${w2-8}" stroke-dasharray="2 16" stroke-linecap="round"/>`:'');
   sv.querySelectorAll('path').forEach(p=>{p.setAttribute('fill','none');p.hasAttribute('stroke-linecap')||p.setAttribute('stroke-linecap','round')})})}
 const run=()=>document.querySelectorAll('.gpath').forEach(snake);let tm;const later=()=>{clearTimeout(tm);tm=setTimeout(run,60)};
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.nodeType==1&&(n.matches('.gpath')||n.querySelector&&n.querySelector('.gpath')))))later()}).observe(document.documentElement,{childList:true,subtree:true});
 addEventListener('resize',later);addEventListener('hashchange',later);document.fonts&&document.fonts.ready.then(later);later();
})();
