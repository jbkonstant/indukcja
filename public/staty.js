/* Statystyki strony: anonimowe, zbiorcze liczniki dnia (bez cookies, bez identyfikatorów, nic nie zapisuje się na urządzeniu).
   Zapis przez REST Firestore do staty/RRRR-MM-DD; odczyt tylko dla administratora (reguły Firestore). */
window.STATY=(()=>{
const C=window.INDUKCJA_FIREBASE||{},TZ='Europe/Warsaw';
let off=false;try{off=localStorage.getItem('ind-nostat')==='1'}catch(e){}
const ON=!!(C.apiKey&&C.projectId)&&/(^|\.)indukcjamed\.pl$/.test(location.hostname)&&!navigator.webdriver&&!window.claude&&!off;
const day=(d=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:TZ}).format(d);
const hour=()=>+new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'2-digit',hourCycle:'h23'}).format(new Date());
const key=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,48)||'x';
let Q={},t=null;
const add=(k,n=1)=>{if(!ON)return;k=key(k);Q[k]=(Q[k]||0)+n;if(!t)t=setTimeout(flush,15000)};
function flush(){t=null;const ks=Object.keys(Q);if(!ks.length)return;const send=Q;Q={};
 for(let i=0;i<ks.length;i+=50){const part=ks.slice(i,i+50),doc=`projects/${C.projectId}/databases/(default)/documents/staty/${day()}`;
  const body=JSON.stringify({writes:[{update:{name:doc,fields:{}},updateMask:{fieldPaths:[]},updateTransforms:part.map(k=>({fieldPath:k,increment:{integerValue:String(send[k])}}))}]});
  try{fetch(`https://firestore.googleapis.com/v1/projects/${C.projectId}/databases/(default)/documents:commit?key=${C.apiKey}`,{method:'POST',body,keepalive:true,headers:{'Content-Type':'text/plain;charset=UTF-8'}}).catch(()=>{})}catch(e){}}}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});addEventListener('pagehide',flush);
const ind=()=>window.__ind;
const SUBV=['start','nauka','fiszki','test','lek','przypadki','slownik'];
function view(){const h=location.hash.slice(1)||(window.KURS_PAGE?'kurs':'home'),[v,r]=h.split('/');add('pv');add('v_'+(v||'home'));
 const s=ind()&&ind().subj();if(s&&SUBV.includes(v))add('s_'+s);
 if(v==='kurs'&&r)add('k_'+r);if(v==='ekg')add('e_'+(r||'serce').split('-')[0]+((r||'').includes('-')?'_'+r.split('-')[1]:''))}
if(ON){const nav=(performance.getEntriesByType('navigation')[0]||{}).type;if(nav!=='reload'){add('wiz');add('h_'+hour());
 const w=Math.min(innerWidth,screen.width||innerWidth);add('d_'+(w<640?'tel':w<1024?'tablet':'komp'));
 let r='bezposrednio';try{if(document.referrer){const u=new URL(document.referrer);if(u.hostname!==location.hostname)r=u.hostname.replace(/^www\./,'').replace(/^m\./,'')}}catch(e){}add('r_'+r);
 if(window.KURS_PAGE)add('wiz_kurs');if(matchMedia('(display-mode: standalone)').matches)add('d_aplikacja')}
 addEventListener('hashchange',view);setTimeout(view,1200);
 const hook=()=>{if(!window.GAME||GAME.__st)return !!(window.GAME&&GAME.__st);const o=GAME.ev;GAME.ev=function(type,d={}){try{const s=ind()&&ind().subj();
  if(type==='card')add(d.r>=2||d.r==='good'?'c_ok':'c_zle');
  else if(type==='lesson'){add('lr_'+s+'_'+ind().path().indexOf(d.s));add('lr')}
  else if(type==='test'){add('t_'+s);add(d.pass?'t_zal':'t_nzal')}
  else if(type==='quiz')add(d.good?'q_ok':'q_zle');
  else if(type==='case'){add('cs_'+s)}
  else if(type==='lek')add('b_'+s);
  else if(type==='goal')add('cel');
  else if(type==='xp')add('kurs_xp',d.n||0)}catch(e){}return o.apply(this,arguments)};GAME.__st=1;return true};
 let tries=0;const iv=setInterval(()=>{if(hook()||++tries>40)clearInterval(iv)},500)}
/* ---------- panel administratora ---------- */
async function adminLink(el){const db=window.FBA&&FBA.db&&FBA.db();if(!db||!el)return;
 try{await db.doc('staty/'+day()).get()}catch(e){return} // brak uprawnień = nie administrator
 const row=document.createElement('div');row.className='row';row.style.marginTop='12px';
 row.innerHTML=`<button class="dark" type="button" id="stOpen">📊 Statystyki strony</button><label class="note" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="stOff" ${off?'checked':''}> nie licz moich wejść na tym urządzeniu</label>`;
 el.appendChild(row);row.querySelector('#stOpen').onclick=()=>panel(db,30);
 row.querySelector('#stOff').onchange=e=>{try{e.target.checked?localStorage.setItem('ind-nostat','1'):localStorage.removeItem('ind-nostat')}catch(x){}}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('pl-PL');
const VN={home:'Strona główna',start:'Przedmiot – start',nauka:'Nauka (lekcje)',fiszki:'Fiszki',test:'Test',lek:'Baza pytań',przypadki:'Przypadki',slownik:'Słownik',wlasne:'Własne fiszki',odznaki:'Odznaki',ekg:'Serce 3D / patologie',kurs:'Kurs EKG'};
async function panel(db,N){let box=document.getElementById('stPanel');if(!box){box=document.createElement('div');box.id='stPanel';box.className='stp';document.body.appendChild(box)}
 box.innerHTML='<div class="stin"><p>Wczytuję statystyki…</p></div>';document.body.style.overflow='hidden';
 const days=[];for(let i=N-1;i>=0;i--)days.push(day(new Date(Date.now()-i*864e5)));
 let docs={};try{const fp=firebase.firestore.FieldPath.documentId(),q=await db.collection('staty').where(fp,'>=',days[0]).where(fp,'<=',days[days.length-1]).get();q.forEach(d=>docs[d.id]=d.data())}catch(e){box.innerHTML=`<div class="stin"><p>Nie mogę wczytać statystyk: ${esc(e.message||e)}</p><button class="sec" id="stX">Zamknij</button></div>`;box.querySelector('#stX').onclick=close;return}
 const S={};for(const d of days)for(const [k,v] of Object.entries(docs[d]||{}))S[k]=(S[k]||0)+(+v||0);
 const ser=k=>days.map(d=>+((docs[d]||{})[k]||0)),grp=p=>Object.entries(S).filter(([k])=>k.startsWith(p)).map(([k,v])=>[k.slice(p.length),v]).sort((a,b)=>b[1]-a[1]);
 const prevN=0;const W=ser('wiz'),PV=ser('pv');
 const chart=(a,b)=>{const w=720,h=180,m=Math.max(1,...a,...b),x=i=>20+i*(w-40)/Math.max(1,a.length-1),y=v=>h-22-v/m*(h-40),pl=s=>s.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  const lab=[0,Math.floor(a.length/2),a.length-1].map(i=>`<text x="${x(i)}" y="${h-4}" text-anchor="middle">${days[i].slice(5)}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="stch" role="img" aria-label="Wizyty i odsłony dziennie"><text x="20" y="12">maks. ${fmt(m)}</text><path d="${pl(b)}" class="pv"/><path d="${pl(a)}" class="wz"/>${a.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="2.5" class="wz"><title>${days[i]}: ${v} wizyt, ${b[i]} odsłon</title></circle>`).join('')}${lab}</svg><p class="stleg"><i class="wz"></i>wizyty <i class="pv"></i>odsłony</p>`};
 const bars=(t,rows,nm=x=>x,lim=12)=>{const m=Math.max(1,...rows.map(r=>r[1]));return `<section><h3>${t}</h3>${rows.length?rows.slice(0,lim).map(([k,v])=>`<div class="stbar"><span>${esc(nm(k))}</span><b>${fmt(v)}</b><i style="width:${(v/m*100).toFixed(1)}%"></i></div>`).join(''):'<p class="note">Brak danych.</p>'}</section>`};
 const sn=id=>window.__ind?__ind.nameOf(id):id;
 const lessons=grp('lr_').map(([k,v])=>{const m=k.match(/^(.*)_(\d+)$/);if(!m)return null;const p=window.__ind?__ind.pathOf(m[1]):[];return [`${sn(m[1])}: ${p[+m[2]]||'moduł '+(+m[2]+1)}`,v]}).filter(Boolean);
 const hours=Array.from({length:24},(_,i)=>+(S['h_'+i]||0)),hm=Math.max(1,...hours);
 const kp=(l,v,s='')=>`<div class="stk"><b>${fmt(v)}</b><span>${l}</span>${s?`<small>${s}</small>`:''}</div>`;
 const cOk=S.c_ok||0,cAll=cOk+(S.c_zle||0),tz=S.t_zal||0,tn=tz+(S.t_nzal||0);
 box.innerHTML=`<div class="stin"><div class="sthead"><div><small>Tylko dla administratora</small><h2>Statystyki Indukcji</h2></div><div class="row"><select id="stN" aria-label="Zakres">${[7,30,90,365].map(n=>`<option value="${n}" ${n===N?'selected':''}>ostatnie ${n} dni</option>`).join('')}</select><button class="sec" id="stX" type="button">Zamknij</button></div></div>
 <div class="stks">${kp('wizyty',S.wiz||0,`śr. ${fmt((S.wiz||0)/N)} dziennie`)}${kp('odsłony widoków',S.pv||0,S.wiz?`${((S.pv||0)/S.wiz).toFixed(1)} na wizytę`:'')}${kp('przeczytane lekcje',S.lr||0)}${kp('odpowiedzi na fiszki',cAll,cAll?`${Math.round(cOk/cAll*100)}% „umiem”`:'')}${kp('ukończone testy',tn,tn?`${Math.round(tz/tn*100)}% zaliczonych`:'')}${kp('przypadki kliniczne',grp('cs_').reduce((a,r)=>a+r[1],0))}${kp('wejścia na kurs EKG',S.v_kurs||0)}${kp('XP zdobyte w kursie EKG',S.kurs_xp||0)}</div>
 <section><h3>Wizyty i odsłony dziennie</h3>${chart(W,PV)}</section>
 <section><h3>Godziny wizyt (czas polski)</h3><div class="sthr">${hours.map((v,i)=>`<i style="height:${(v/hm*100).toFixed(0)}%" title="${i}:00 – ${v}"></i>`).join('')}</div><div class="sthrl"><span>0</span><span>6</span><span>12</span><span>18</span><span>23</span></div></section>
 <div class="stg">${bars('Przedmioty (wejścia w widoki przedmiotu)',grp('s_'),sn)}${bars('Widoki',grp('v_'),k=>VN[k]||k)}${bars('Najczęściej czytane lekcje',lessons,x=>x,15)}${bars('Skąd przychodzą (strona poprzednia)',grp('r_'),k=>k==='bezposrednio'?'wejście bezpośrednie':k.replace(/_/g,'.'))}${bars('Urządzenia',grp('d_'),k=>({tel:'telefon',tablet:'tablet',komp:'komputer',aplikacja:'zainstalowana aplikacja'}[k]||k))}${bars('Testy z fiszek wg przedmiotu',grp('t_').filter(([k])=>k!=='zal'&&k!=='nzal'),sn)}${bars('Bazy pytań – odpowiedzi',grp('b_'),sn)}${bars('Kurs EKG – lekcje',grp('k_'),k=>/^\d+$/.test(k)?'Lekcja '+k:k==='test'?'Test z odczytu':k)}${bars('Serce 3D i patologie',grp('e_'),k=>k.replace(/^pat_?/,'patologia: ').replace(/_/g,' '))}</div>
 <p class="note">Liczniki są anonimowe i zbiorcze: bez cookies, bez identyfikatorów i bez danych osobowych, więc nie da się policzyć unikalnych osób – „wizyta” to otwarcie strony (bez odświeżeń). Nie liczą się wejścia robotów automatyzujących przeglądarkę ani urządzenia z zaznaczonym „nie licz moich wejść”.</p></div>`;
 box.querySelector('#stX').onclick=close;box.querySelector('#stN').onchange=e=>panel(db,+e.target.value);box.onkeydown=e=>{if(e.key==='Escape')close()};box.tabIndex=-1;box.focus()}
function close(){const b=document.getElementById('stPanel');if(b)b.remove();document.body.style.overflow=''}
return {add,flush,adminLink,on:ON};
})();
