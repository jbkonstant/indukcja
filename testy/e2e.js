// E2E Indukcji: node e2e.js <baseURL> <pub|priv>
const {chromium,devices}=require('playwright');
const BASE=process.argv[2]||'http://localhost:8766/',MODE=process.argv[3]||'pub';
const R=[];const ok=(n,c,d='')=>{R.push([n,!!c,d]);if(!c)console.log('FAIL',n,d)};
const BAD=/undefined|NaN|\[object |\$\{|null<|>null/;
(async()=>{const b=await chromium.launch({channel:'chrome'});
for(const [dev,o] of [['pc',{viewport:{width:1300,height:900}}],['tel',devices['iPhone 13']]]){
 const ctx=await b.newContext(o);const p=await ctx.newPage();const er=[];
 p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/403|Failed to load|ERR_|net::|favicon|fonts\.g/.test(m.text()))er.push('c:'+m.text())});
 const go=async(h,w=900)=>{await p.goto(BASE+h,{waitUntil:'domcontentloaded'});await p.waitForTimeout(w)};
 await go('#start',2000);
 const subs=await p.evaluate(()=>__ind.subjs());ok(`${dev} lista przedmiotów`,subs.length>=6,subs.join(','));
 for(const s of subs){const T=`${dev} ${s}`;
  await go('#start',600);await p.evaluate(s=>setSubject(s),s);await p.waitForTimeout(1500);
  const sid=await p.evaluate(()=>__ind.subj());ok(`${T} przełączenie`,sid===s,sid);
  const st=await p.evaluate(()=>({h:document.querySelector('#heroH').textContent,n:document.querySelectorAll('#secgrid .gnode,#secgrid .gbrn').length,q:document.querySelector('#cytT').textContent,hud:document.querySelector('#gHud').textContent,P:__ind.path().length}));
  ok(`${T} start`,st.h&&st.n>0&&st.q.length>10&&/XP/.test(st.hud),JSON.stringify(st).slice(0,160));
  // lekcje
  let lerr=[];for(const m of await p.evaluate(()=>__ind.path())){await p.evaluate(m=>openLesson(m),m);await p.waitForTimeout(250);
   const t=await p.evaluate(()=>{const v=document.querySelector('#lView');return v?v.innerText:''});if(t.length<300||BAD.test(t))lerr.push(m+':'+(t.length<300?'krótka':t.match(BAD)[0]))}
  ok(`${T} lekcje (${st.P})`,!lerr.length,lerr.slice(0,3).join(' | '));
  // fiszki
  await go('#fiszki',1200);let fx='';
  try{for(let i=0;i<3;i++){await p.click('#fc',{timeout:7000});await p.waitForTimeout(150);await p.click('#rGood',{timeout:7000});await p.waitForTimeout(200)}}catch(e){fx=e.message.slice(0,80)}
  const fq=await p.evaluate(()=>{const e=document.querySelector('#fQ');return e?e.innerText:''});ok(`${T} fiszki`,!fx&&!BAD.test(fq),fx||fq.slice(0,60));
  // test z fiszek
  await go('#test',1200);let qx='';
  try{await p.click('[data-tm="fiszki"]',{timeout:2000}).catch(()=>{});await p.waitForTimeout(300);await p.click('#qStart',{timeout:7000});await p.waitForTimeout(300);await p.click('#qCh > *:first-child .n',{timeout:7000});await p.waitForTimeout(200)}catch(e){qx=e.message.slice(0,80)}
  const qv=await p.evaluate(()=>(document.querySelector('#qVer')||{}).innerText||'');ok(`${T} test`,!qx&&qv.length>0,qx||qv.slice(0,50));
  const lekVis=await p.evaluate(()=>{const e=document.querySelector('#tmLek');return e&&!e.hidden&&e.offsetParent!==null});
  const hasBank=await p.evaluate(()=>__ind.bank());ok(`${T} zakładka bazy`,lekVis===hasBank,`widoczna=${lekVis} baza=${hasBank}`);
  if(hasBank){await go('#lek',2500);const tx=await p.evaluate(()=>document.querySelector('#v-test').innerText);ok(`${T} baza pytań`,!/Dołącz w czacie/.test(tx)&&/\d/.test(tx),tx.slice(0,80).replace(/\n/g,' '))}
  // przypadki
  const nc=await p.evaluate(()=>__ind.cases());
  if(nc){await go('#przypadki',1000);let cx='';try{await p.click('.casecard >> nth=0',{timeout:7000});for(let i=0;i<8;i++){await p.waitForTimeout(200);if(!await p.$('.copts [data-o]'))break;await p.click('.copts [data-o] >> nth=0');await p.waitForTimeout(150);const n=await p.$('#cNext');if(!n)break;await n.click()}}catch(e){cx=e.message.slice(0,80)}
   const ct=await p.evaluate(()=>document.querySelector('#casePlay').innerText);ok(`${T} przypadek`,!cx&&!BAD.test(ct)&&ct.length>50,cx||ct.slice(0,60))}
  // słownik
  await go('#slownik',800);const sl=await p.evaluate(()=>document.querySelector('#v-slownik').innerText.length);ok(`${T} słownik`,sl>200,sl);
 }
 // kurs EKG
 await go('#kurs',1500);ok(`${dev} kurs EKG ścieżka`,await p.$('a.gnode[href="#kurs/1"]'));
 await go('#kurs/1',1200);let n=0;
 for(;n<60;n++){const dis=await p.$eval('#dlNext',b=>b.disabled).catch(()=>null);if(dis===null)break;
  if(dis){if(await p.$('#dlCard .kopts [data-k="0"]'))await p.click('#dlCard .kopts [data-k="0"]');else if(await p.$('#dlCard [data-g=err]'))await p.click('#dlCard [data-bad="1"]');
   else if(await p.$('#dlCard [data-g=order]')){const k=await p.$$eval('#dlCard .gchip',x=>x.length);for(let j=0;j<k;j++)await p.click(`#dlCard .gchip[data-k="${j}"]`)}
   else if(await p.$('#dlCard [data-g=cloze]')){await p.fill('#dlCard input','x');await p.click('#dlCard [data-chk]')}
   else if(await p.$('#dlCard [data-g=label]')){const l=await p.$$eval('#dlCard .gslot',x=>x.map(e=>e.dataset.ans));for(const a of l){await p.click(`#dlCard .gchip[data-lab="${a}"]`);await p.click(`#dlCard .gslot[data-ans="${a}"]`)}}
   await p.waitForTimeout(120)}
  const t=await p.$eval('#dlNext',b=>b.textContent);if(/Lekcja 2|Powtórz/.test(t))break;await p.click('#dlNext');await p.waitForTimeout(100)}
 ok(`${dev} kurs EKG lekcja 1`,n>5&&n<60,`kroków ${n}`);
 await go('#kurs/test',1500);let ex='';try{for(let i=0;i<12;i++){await p.click('#e1 button >> nth=0');await p.waitForTimeout(120);await p.click('#e2 button >> nth=0');await p.waitForTimeout(120);await p.keyboard.press(' ');await p.waitForTimeout(200)}}catch(e){ex=e.message.slice(0,80)}
 ok(`${dev} test z odczytu EKG`,!ex&&await p.$('.dlend'),ex);
 // XP: kurs → wspólne XP
 const xp=await p.evaluate(()=>{const g=JSON.parse(localStorage.getItem('anest-fiszki-v1')||'{}');return 1});
 // model serca i patologie (ramka)
 await p.goto(BASE+'serce-ekg.html#pat-sin',{waitUntil:'domcontentloaded'});await p.waitForTimeout(1500);
 const pats=await p.evaluate(()=>__hp.pats());let pe=[];
 for(const k of pats){await p.evaluate(k=>{location.hash='pat-'+k},k);await p.waitForTimeout(350);const bad=await p.evaluate(()=>{const g=__hp.sig(),s=g&&g.S;if(!s)return 'brak sygnału';for(const l of ['I','II','V1','V6'])for(const v of s[l])if(!isFinite(v))return 'NaN '+l;return ''});if(bad)pe.push(k+':'+bad)}
 ok(`${dev} serce 3D – ${pats.length} wzorców`,!pe.length,pe.join(' | '));
 await p.evaluate(()=>{location.hash='pat-rbbb'});await p.waitForTimeout(3200);const lg=await p.evaluate(()=>(document.querySelector('#pmk')||{}).innerText||'');ok(`${dev} legenda cech`,/rSR/.test(lg),lg.replace(/\n/g,' ').slice(0,80));
 // stabilność zapisów w ćwiczeniu (osadzona ramka, kurs-ekg)
 await p.goto(BASE+(MODE==='pub'?'kurs-ekg.html':'')+'#ekg/gra',{waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);
 const hs=[];for(let i=0;i<12;i++){hs.push(await p.evaluate(()=>{const f=document.querySelector('iframe');return f?Math.round(f.getBoundingClientRect().height):-1}));await p.waitForTimeout(250)}
 ok(`${dev} ramka serca stabilna`,hs[0]>0&&new Set(hs.slice(4)).size===1,hs.join(','));
 // konto
 await go('#start',1200);if(await p.isVisible('#acct')){await p.click('#acct');await p.waitForTimeout(400);const acc=await p.evaluate(()=>{const m=document.querySelector('#modal');return m?m.innerHTML:''});ok(`${dev} okno konta`,/Konto/.test(acc)&&/konto/.test(acc)&&!/'gcs'/.test(acc),acc.length);await p.keyboard.press('Escape')}else R.push([`${dev} okno konta (pominięte: logowanie Google niedostępne w środowisku testowym)`,true,'']);
 // cytat
 const c1=await p.textContent('#cytT');await p.click('#cyt');await p.waitForTimeout(600);const c2=await p.textContent('#cytT');ok(`${dev} cytat zmienia się`,c1!==c2,c1.slice(0,30)+' → '+c2.slice(0,30));
 ok(`${dev} brak błędów JS`,!er.length,[...new Set(er)].slice(0,4).join(' | '));
 await ctx.close()}
// migracja XP kursu EKG
{const ctx=await b.newContext({viewport:{width:1200,height:900}});const p=await ctx.newPage();
 await p.goto(BASE+'#start',{waitUntil:'domcontentloaded'});await p.waitForTimeout(1500);
 const before=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('anest-fiszki-v1')||'{}');s.kurs=Object.assign(s.kurs||{},{xp:680});delete s.kurs.xv;localStorage.setItem('anest-fiszki-v1',JSON.stringify(s));return 1});
 await p.reload();await p.waitForTimeout(4000);
 const r=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('anest-fiszki-v1')||'{}');const g=s.game||s.g||{};return {kurs:s.kurs&&s.kurs.xp,xv:s.kurs&&s.kurs.xv,keys:Object.keys(s).join(',')}});
 ok('migracja XP kursu (680 → 136)',r.kurs===136&&r.xv===2,JSON.stringify(r).slice(0,160));await ctx.close()}
await b.close();
const f=R.filter(x=>!x[1]);console.log(`\n${MODE}: ${R.length-f.length}/${R.length} OK`);f.forEach(x=>console.log(' ✗',x[0],'—',x[2]));
require('fs').writeFileSync(`/home/claude/t/e2e_${MODE}.json`,JSON.stringify(R));
})();
