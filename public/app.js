{
const KEY='anest-fiszki-v1';
const INTERVALS=[0,10*60e3,24*36e5,3*24*36e5,7*24*36e5,21*24*36e5];
const PASS=70,QN=15;
const ANEST_PATH=['Znieczulenie ogólne','Leki w znieczuleniu ogólnym','Znieczulenie przewodowe','Anestezjologia w położnictwie','Wkłucie centralne','Ocena parametrów oddechowych','Ostra niewydolność oddechowa','ARDS','Zaburzenia równowagi kwasowo-zasadowej','Zaburzenia elektrolitowe','Płynoterapia','Leczenie preparatami krwi','Wstrząs','Sepsa','Resuscytacja krążeniowo-oddechowa','Protokół śmierci mózgu','Podsumowanie i skale'];
const SUBJ={
 anest:{id:'anest',name:'Anestezjologia',sub:'i intensywna terapia',deck:'deck.json',icon:'mask',hero:'Anestezjologia, która wchodzi do głowy.',collage:['mallampati','heart','capno','lungs','bloodbag','brain'],src:'notatek „Anestezjologia – notatki”',
  PATH:ANEST_PATH,LESSONS:window.LESSONS,NUMX:window.NUMX,WINTRO:window.WINTRO,GLOSS:window.GLOSS,TERMS:window.TERMS,CASES:window.CASES,FIGS:window.LESSON_FIGS,forCard:ART.forCard},
 psych:{id:'psych',name:'Psychiatria',sub:'psychopatologia, neuropsychiatria i wywiad',deck:'psych.json',icon:'head',hero:'Psychiatria, którą da się zrozumieć.',collage:['eye','thought','memory','lobes','synapse','mood'],src:'skryptów „Psychopatologia ogólna + neuropsychiatria” i „Wywiad psychiatryczny”',
  PATH:PSY.PATH,LESSONS:PSY.LESSONS,NUMX:PSY.NUMX,WINTRO:PSY.WINTRO,GLOSS:PSY.GLOSS,TERMS:PSY.TERMS,CASES:PSY.CASES,FIGS:PSY.FIGS,forCard:PSY.forCard},
 onko:{id:'onko',name:'Onkologia',sub:'radioterapia, chemioterapia i nowotwory narządowe',deck:'onko.json',icon:'ribbon',hero:'Onkologia, która porządkuje wiedzę.',collage:['beam','ivbag','helix','ribbon','cells','target'],src:'notatek „Onkologia – notatki”',
  PATH:ONKO.PATH,LESSONS:ONKO.LESSONS,NUMX:ONKO.NUMX,WINTRO:ONKO.WINTRO,GLOSS:ONKO.GLOSS,TERMS:ONKO.TERMS,CASES:ONKO.CASES,FIGS:ONKO.FIGS,forCard:ONKO.forCard},
 ...(window.NEURO?{neuro:{id:'neuro',name:'Neurologia',sub:'badanie neurologiczne, udar, SM, padaczka, choroby nerwowo-mięśniowe',deck:'neuro.json',icon:'brain',hero:'Neurologia, w której wszystko się łączy.',collage:['brain','neu_eye','neu_reflex','neu_spine','neu_muscle','neu_bolt'],src:'wytycznych ESO, ILAE, EAN i kryteriów McDonalda oraz podręczników neurologii',
  PATH:NEURO.PATH,LESSONS:NEURO.LESSONS,NUMX:NEURO.NUMX,WINTRO:NEURO.WINTRO,GLOSS:NEURO.GLOSS,TERMS:NEURO.TERMS,CASES:NEURO.CASES,FIGS:NEURO.FIGS,forCard:NEURO.forCard}}:{}),
 ...(window.ZAK?{zak:{id:'zak',name:'Choroby zakaźne',sub:'WZW, HIV, neuroinfekcje, choroby odkleszczowe, tropikalne i szczepienia',deck:'zak.json',icon:'z_virus',hero:'Choroby zakaźne bez zgadywania.',collage:['z_virus','z_liver','z_tick','z_mosq','z_rash','z_vacc'],src:'wytycznych PTN AIDS, EASL, ESCMID, WHO, CDC i Programu Szczepień Ochronnych oraz podręczników chorób zakaźnych',
  PATH:ZAK.PATH,LESSONS:ZAK.LESSONS,NUMX:ZAK.NUMX,WINTRO:ZAK.WINTRO,GLOSS:ZAK.GLOSS,TERMS:ZAK.TERMS,CASES:ZAK.CASES,FIGS:ZAK.FIGS,forCard:ZAK.forCard}}:{}),
 ...(window.IMMU?{immu:{id:'immu',name:'Immunologia',sub:'odporność wrodzona i nabyta, nadwrażliwość, niedobory, przeszczepy, immunoterapia',deck:'immu.json',icon:'imm_shield',hero:'Immunologia, która ma sens.',collage:['imm_ab','imm_cell','imm_comp','imm_mhc','imm_shield','imm_target'],src:'podręczników Abbasa, Janewaya i Gołąba oraz wytycznych IUIS, EAACI i ESMO',
  PATH:IMMU.PATH,BRANCH:IMMU.BRANCH,LESSONS:IMMU.LESSONS,NUMX:IMMU.NUMX,WINTRO:IMMU.WINTRO,GLOSS:IMMU.GLOSS,TERMS:IMMU.TERMS,CASES:IMMU.CASES,FIGS:IMMU.FIGS,forCard:IMMU.forCard}}:{}),
 ...(window.MIKRO?{mikro:{id:'mikro',name:'Mikrobiologia',sub:'bakterie, grzyby, wirusy, diagnostyka, antybiotyki i oporność',deck:'mikro.json',icon:'m_cell',hero:'Mikrobiologia, którą widać.',collage:['m_cell','m_plate','m_cocci','m_fungic','z_virus','m_shield2'],src:'podręczników mikrobiologii lekarskiej (Murray, Sherris, Jawetz, Heczko) oraz wytycznych EUCAST, WHO, IDSA, ESCMID i EAU',
  PATH:MIKRO.PATH,LESSONS:MIKRO.LESSONS,NUMX:MIKRO.NUMX,WINTRO:MIKRO.WINTRO,GLOSS:MIKRO.GLOSS,TERMS:MIKRO.TERMS,CASES:MIKRO.CASES,FIGS:MIKRO.FIGS,forCard:MIKRO.forCard}}:{}),
 ...(window.FIZJO?{fizjo:{id:'fizjo',name:'Fizjologia',sub:'neuron, mięśnie, zmysły, serce, krążenie, oddychanie, krew, nerki i równowaga kwasowo-zasadowa',deck:'fizjo.json',icon:'fz_neuron',hero:'Fizjologia, którą widać.',collage:['fz_neuron','heart','lungs','kidney','fz_eye','fz_ph'],src:'podręczników fizjologii: Konturka, Guytona i Halla, Borona, Ganonga, Kandela i Westa',
  PATH:FIZJO.PATH,LESSONS:FIZJO.LESSONS,NUMX:FIZJO.NUMX,WINTRO:FIZJO.WINTRO,GLOSS:FIZJO.GLOSS,TERMS:FIZJO.TERMS,CASES:FIZJO.CASES,FIGS:FIZJO.FIGS,forCard:FIZJO.forCard}}:{}),
 ...(window.NUKL?{nukl:{id:'nukl',name:'Medycyna nuklearna',sub:'radiofarmaceutyki, scyntygrafia, PET i terapia izotopowa',deck:'nukl.json',icon:'n_trefoil',hero:'Medycyna nuklearna, która świeci jasno.',collage:['n_atom','n_camera','n_thyroid','heart','n_bone','n_pet'],src:'wytycznych EANM, SNMMI i ATA oraz podręczników medycyny nuklearnej',
  PATH:NUKL.PATH,LESSONS:NUKL.LESSONS,NUMX:NUKL.NUMX,WINTRO:NUKL.WINTRO,GLOSS:NUKL.GLOSS,TERMS:NUKL.TERMS,CASES:NUKL.CASES,FIGS:NUKL.FIGS,forCard:NUKL.forCard}}:{}),
 ...(window.LARYNG?{laryng:{id:'laryng',name:'Laryngologia',sub:'ucho, nos, gardło, krtań i ślinianki',deck:'laryng.json',icon:'l_ear',hero:'Laryngologia, która trafia do ucha.',collage:['l_ear','l_fork','l_nose','l_tonsil','l_larynx','l_saliva'],src:'notatek „Laryngologia – notatki”',
  PATH:LARYNG.PATH,LESSONS:LARYNG.LESSONS,NUMX:LARYNG.NUMX,WINTRO:LARYNG.WINTRO,GLOSS:LARYNG.GLOSS,TERMS:LARYNG.TERMS,CASES:LARYNG.CASES,FIGS:LARYNG.FIGS,forCard:LARYNG.forCard}}:{}),
 ...(window.SADOWA?{sadowa:{id:'sadowa',name:'Medycyna sądowa',sub:'tanatologia, traumatologia, toksykologia i genetyka',deck:'sadowa.json',icon:'s_magnify',hero:'Medycyna sądowa, która czyta ślady.',collage:['s_clock','s_magnify','s_target','s_dna','s_glass','s_gavel'],src:'skryptów „Medycyna sądowa” (9 części)',
  PATH:SADOWA.PATH,LESSONS:SADOWA.LESSONS,NUMX:SADOWA.NUMX,WINTRO:SADOWA.WINTRO,GLOSS:SADOWA.GLOSS,TERMS:SADOWA.TERMS,CASES:SADOWA.CASES,FIGS:SADOWA.FIGS,forCard:SADOWA.forCard}}:{})
};
if(window.TRESCI&&!TRESCI.pelna)for(const k in SUBJ)if(!TRESCI.publiczne.includes(k))delete SUBJ[k];
let S=SUBJ.anest,PATH=S.PATH,LESSONS=S.LESSONS,NUMX=S.NUMX,WINTRO=S.WINTRO,GLOSS=S.GLOSS,TERMS=S.TERMS,CASES=S.CASES,LESSON_FIGS=S.FIGS;
// uchwyt dla testów end-to-end (tylko odczyt)
window.__ind={pathOf:id=>SUBJ[id]?SUBJ[id].PATH.slice():[],nameOf:id=>SUBJ[id]?SUBJ[id].name:id,subjs:()=>Object.keys(SUBJ),subj:()=>S.id,path:()=>S.PATH.slice(),cases:()=>(S.CASES||[]).length,bank:()=>!!LEKSRC[S.id]};
const DECKS={};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const dkey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dkey(new Date());

let base=[],sections=[];
let st={prog:{},own:[],secs:null,cMode:'due',days:{},goal:30,cele:'',path:{},focus:null,cases:{},subj:'anest',bySub:{}};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)st=Object.assign(st,s)}catch(e){}
st.days=st.days||{};st.path=st.path||{};st.cases=st.cases||{};st.bySub=st.bySub||{};if(!SUBJ[st.subj])st.subj='anest';
let syncPush=()=>{},syncNow=async()=>false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}syncPush()};
window.KURS&&KURS.init({get st(){return st},save});

/* ---------- linki do pojęć i skrótów ---------- */
let G={},gre=/$^/g,TM={},TRE=[];
function buildLinks(){
 G={};for(const [k,v,d] of GLOSS)G[k]=[v,d];
 if(S.id==='anest')G.CO=['rzut serca','w kontekście zatruć: tlenek węgla'];
 gre=new RegExp('(?<![\\p{L}\\p{N}])('+Object.keys(G).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}])','gu');
 TM={};TRE=TERMS.map(([id,n,p,d])=>{TM[id]={n,d};return [id,new RegExp('(?<![\\p{L}])(?:'+p+')[\\p{L}]*','iu')]});
}
const cardArt=c=>S.forCard(c);
function deepHTML(d){const u=new Set();
 const B=(d.b||[]).map(([t,x])=>t==='h'?`<h4>${esc(x)}</h4>`:t==='p'?`<p>${ab(x,u)}</p>`:t==='ul'?`<ul>${x.map(i=>`<li>${ab(i,u)}</li>`).join('')}</ul>`:t==='note'?`<div class="dnote"><b>W praktyce</b>${ab(x,u)}</div>`:t==='warn'?`<div class="dwarn"><b>Uwaga – aktualizacja względem skryptu</b>${ab(x,u)}</div>`:t==='fig'?FIGS.render(x):t==='foto'?fotoHTML(x,1):t==='tab'?`<div class="dtab"><table><thead><tr>${x[0].map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${x.slice(1).map(r=>`<tr>${r.map((c,i)=>i?`<td>${ab(c,u)}</td>`:`<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:'').join('');
 return B+(d.src&&d.src.length?`<details class="dsrc"><summary>Źródła</summary><ol>${d.src.map(([t,l])=>`<li>${l?`<a href="${esc(l)}" target="_blank" rel="noopener">${esc(t)}</a>`:esc(t)}</li>`).join('')}</ol></details>`:'')}
let deepOf=(s,t)=>((window.DEEP||{})[s]||{})[t];
function ab(t,used=new Set()){
 let s=esc(t);const ph=[];
 for(const [id,re] of TRE){if(used.has(id))continue;const m=s.match(re);if(!m)continue;
  used.add(id);s=s.slice(0,m.index)+'\u0001'+ph.length+'\u0002'+s.slice(m.index+m[0].length);ph.push(`<a class="tm" href="#slownik" data-t="${id}">${m[0]}</a>`)}
 s=s.replace(gre,m=>`<button class="ab" data-k="${m}" type="button">${m}</button>`);
 return s.replace(/\u0001(\d+)\u0002/g,(_,i)=>ph[+i]);
}
const fmt=(a,used=new Set())=>{const p=String(a).split(' • ');return p.length>1?'<ul>'+p.map(x=>'<li>'+ab(x,used)+'</li>').join('')+'</ul>':ab(a,used)};
let popRef=null;
function pop(k,v,d,ref){popRef=ref;$('popK').textContent=k;$('popV').textContent=v;$('popD').textContent=d||'';$('pop').classList.remove('hide');clearTimeout(window._pt);window._pt=setTimeout(()=>$('pop').classList.add('hide'),9000)}
document.addEventListener('click',e=>{
 const b=e.target.closest('.ab'),t=e.target.closest('.tm');
 if(b){e.stopPropagation();e.preventDefault();const g=G[b.dataset.k];pop(b.dataset.k,g[0],g[1],{ab:b.dataset.k});return}
 if(t){e.stopPropagation();e.preventDefault();const x=TM[t.dataset.t];pop(x.n,x.d,'',{tm:t.dataset.t});return}
 if(!e.target.closest('#pop,#modal'))$('pop').classList.add('hide');
},true);
$('popX').onclick=()=>$('pop').classList.add('hide');
$('popMore').onclick=e=>{e.preventDefault();$('pop').classList.add('hide');if(popRef)openDef(popRef)};
function fotoHTML(ids,small){const P=window.PHOTOS||{};ids=(ids||[]).filter(i=>P[i]);if(!ids.length)return '';return `<section class="fotos${small?' sm':''}">${small?'':'<h2 class="rh">Zdjęcia: jak to wygląda</h2>'}<div class="fgrid">${ids.map(i=>{const p=P[i];return `<figure class="foto"><a href="${esc(p.f)}" target="_blank" rel="noopener"><img src="${esc(p.f)}" alt="${esc(p.t)}" loading="lazy"></a><figcaption><span class="fk ${p.k==='mikro'?'mi':'ma'}">${p.k==='mikro'?'mikroskopowe':p.k==='kliniczne'?'kliniczne':'makroskopowe'}</span><b>${esc(p.t)}</b>${p.d?`<span>${esc(p.d)}</span>`:''}<small>Autor: ${esc(p.a)} · licencja ${esc(p.l)} · <a href="${esc(p.u)}" target="_blank" rel="noopener">źródło</a></small></figcaption></figure>`}).join('')}</div></section>`}
function openDef(ref){
 let title,lead,sub='',re;
 if(ref.tm){const x=TM[ref.tm],t=TERMS.find(z=>z[0]===ref.tm);title=x.n;lead=x.d;re=new RegExp(t[2],'iu')}
 else{const g=G[ref.ab];title=ref.ab;lead=g[0];sub=g[1]||'';re=new RegExp('(?<![\\p{L}\\p{N}])'+ref.ab.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{N}])','u')}
 const cs=all().filter(c=>re.test(c.q+' '+c.a)),mods=[...new Set(cs.map(c=>c.s))];
 const cases=CASES.filter(c=>re.test(c.title+' '+c.intro+' '+c.steps.map(s=>s.t+' '+s.o.map(o=>o[0]+' '+o[2]).join(' ')).join(' ')));
 const L=LESSONS.map(l=>[l.s,l.c.find(([t,d])=>re.test(t+' '+d))]).filter(x=>x[1]);
 const u=new Set([ref.tm||'']);
 $('mBody').innerHTML=`<div class="mhead"><div class="mic">${cs[0]?cardArt(cs[0]):ART.svg('clipboard')}</div><div><small>${ref.tm?'Pojęcie':'Skrót'}</small><h2 id="mTitle">${esc(title)}</h2>${sub?`<p class="msub">${esc(lead)}</p>`:''}</div></div>
 <p class="mlead">${ab(sub||lead,u)}</p>
 ${fotoHTML((window.FOTO_T||{})[ref.tm||'ab:'+ref.ab],1)}
 ${(window.DEEPT||{})[ref.tm||'ab:'+ref.ab]?`<div class="mdeep">${deepHTML(window.DEEPT[ref.tm||'ab:'+ref.ab])}</div>`:''}
 ${L.length?`<h3>W lekcjach</h3>${L.slice(0,3).map(([s,[t,d]])=>{const D=deepOf(s,t);return `<div class="mbox"><small>${esc(s)}</small><b>${ab(t,u)}</b><div class="mpara">${paraHTML(d,u)}</div>${D?`<details class="deep"><summary><span class="dk">Pogłęb</span><span class="dsum">${esc(D.k||'szczegóły i źródła')}</span></summary><div class="dbody">${deepHTML(D)}</div></details>`:''}</div>`}).join('')}`:''}
 ${cs.length?`<h3>Powiązane fiszki <span class="note">(${cs.length})</span></h3>${cs.slice(0,5).map(c=>`<details class="mbox"><summary>${ab(c.q,u)}</summary>${fmt(c.a,u)}</details>`).join('')}`:''}
 ${mods.length?`<h3>Występuje w modułach</h3><div class="row">${mods.map(m=>`<span class="pill">${esc(m)}</span>`).join('')}</div>`:''}
 ${cases.length?`<h3>Przypadki kliniczne</h3><div class="row">${cases.map(c=>`<span class="pill">${esc(c.title)}</span>`).join('')}</div>`:''}`;
 $('modal').classList.remove('hide');document.body.style.overflow='hidden';$('mClose').focus();
}
function closeModal(){$('modal').classList.add('hide');document.body.style.overflow=''}
$('mClose').onclick=closeModal;$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').classList.contains('hide'))closeModal()});

/* ---------- dane ---------- */
const ownHere=()=>st.own.filter(o=>(o.sub||'anest')===S.id);
/* duże moduły (dużo fiszek) dzielimy na części I, II, III… – klucze kart (hash pytania) się nie zmieniają, a postęp modułu przechodzi na części */
const ROM=['I','II','III','IV','V','VI'],PARTS={};// PARTS[część]=moduł źródłowy
function splitBig(){for(const x of Object.values(SUBJ)){const d=DECKS[x.id];if(!d)continue;const P=x.PATH;
 for(const m of [...P]){const cs=d.cards.filter(c=>c.s===m);if(cs.length<=45)continue;const L=(x.LESSONS||[]).find(l=>l.s===m);
  let n=Math.ceil(cs.length/35);if(L)n=Math.min(n,L.c.length);if(n<2)continue;
  const nm=ROM.slice(0,n).map(r=>m+' '+r),cut=(a,i)=>{const z=Math.ceil(a.length/n);return a.slice(i*z,(i+1)*z)};
  nm.forEach((p,i)=>{PARTS[p]=m;cut(cs,i).forEach(c=>c.s=p)});
  P.splice(P.indexOf(m),1,...nm);const si=d.sections.indexOf(m);if(si>=0)d.sections.splice(si,1,...nm);
  if(L)x.LESSONS.splice(x.LESSONS.indexOf(L),1,...nm.map((p,i)=>({...L,s:p,lead:`Część ${i+1} z ${n}. `+(L.lead||''),c:cut(L.c,i),w:cut(L.w||[],i),key:L.key?cut(L.key,i):L.key,n:i?[]:L.n})));
  const al=(o,f)=>{if(o&&o[m]!=null)nm.forEach((p,i)=>{const v=f(o[m],i);if(v!=null)o[p]=v})};
  al(x.NUMX,(v,i)=>i?[]:v);al(x.FIGS,(v,i)=>cut(v,i));al(window.DEEP,v=>v);al(window.FOTO_S,(v,i)=>i===n-1?v:null);al(ART.SEC,v=>v);
  (x.CASES||[]).forEach(c=>{if(c.mod===m)c.mod=nm[n-1]})}}
 migrateParts()}
function migrateParts(){const map={};for(const [p,m] of Object.entries(PARTS))(map[m]=map[m]||[]).push(p);
 const fx=b=>{if(!b)return;for(const [m,ps] of Object.entries(map)){if(b.focus===m)b.focus=ps[0];if(b.secs&&b.secs.includes(m))b.secs=b.secs.flatMap(s=>s===m?ps:s)}};
 for(const [m,ps] of Object.entries(map)){const o=st.path[m];if(o)ps.forEach(p=>{const q=st.path[p]||{};st.path[p]={read:q.read||o.read,test:Math.max(q.test||0,o.test||0)}});
  for(const o of st.own)if(o.s===m)o.s=ps[0]}
 fx(st);Object.values(st.bySub||{}).forEach(fx)}
const modOf=m=>PATH.includes(m)?m:PATH.find(p=>PARTS[p]===m)||m;// stara nazwa modułu → pierwsza część
const all=()=>base.concat(ownHere().map(o=>({s:o.s,q:o.q,a:o.a,k:o.k,own:1})));
const allSecs=()=>{const s=PATH.filter(x=>sections.includes(x));for(const x of sections)if(!s.includes(x))s.push(x);for(const o of ownHere())if(!s.includes(o.s))s.push(o.s);return s};
const selSecs=()=>st.secs&&st.secs.length?st.secs.filter(x=>allSecs().includes(x)):allSecs();
const active=()=>{const sel=selSecs();return all().filter(c=>sel.includes(c.s))};
const P=c=>st.prog[c.k];
const icon=s=>ART.svg(ART.SEC[s]||'clipboard');
const known=p=>!!p&&(p.k!==undefined?p.k===1:p.b>=2);
const secStat=s=>{const cs=all().filter(c=>c.s===s);let m=0,l=0,kn=0;for(const c of cs){const p=P(c);if(p){p.b>=4?m++:l++;if(known(p))kn++}}return {n:cs.length,m,l,seen:kn}};
function bump(){const d=today();st.days[d]=(st.days[d]||0)+1;if(st.days[d]===+st.goal&&st.cele!==d){st.cele=d;confetti();setTimeout(()=>window.GAME&&GAME.ev('goal'),400)}}
function streak(){let n=0;const d=new Date();if(!st.days[today()])d.setDate(d.getDate()-1);while(st.days[dkey(d)]){n++;d.setDate(d.getDate()-1)}return n}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('div');c.className='conf';const cols=['#ffd21f','#ff6b5b','#7fd1c8','#ffffff','#0b5258'];c.innerHTML=Array.from({length:60},()=>`<i style="left:${Math.random()*100}%;background:${cols[Math.random()*5|0]};animation-delay:${Math.random()*.6}s"></i>`).join('');document.body.append(c);setTimeout(()=>c.remove(),3200)}

/* ---------- ścieżka ---------- */
function steps(s){const p=st.path[s]||{},x=secStat(s);const read=!!p.read,cards=x.n&&x.seen>=x.n,test=(p.test||0)>=PASS;return {read,cards,test,done:read&&cards&&test,x,best:p.test||0,step:!read?1:!cards?2:!test?3:4}}
const nextModule=()=>PATH.find(s=>!steps(s).done)||PATH[0];
function goStep(s,k){if(k===3)testMode='fiszki';
 if(k===1){openLesson(s);return}
 st.focus=s;st.secs=[s];seenPart=null;save();
 if(k===2){if(st.cMode!=='due'){st.cMode='due'}location.hash='fiszki'}
 else{location.hash='test';setTimeout(()=>{$('qN').value=String(QN);startQuiz()},0)}
}
function stepPills(s){const k=steps(s);return `<div class="pills">${[['Tekst',k.read,1],['Fiszki '+k.x.seen+'/'+k.x.n,k.cards,2],['Test'+(k.best?' '+k.best+'%':''),k.test,3]].map(([t,ok,i])=>`<button class="sp ${ok?'ok':k.step===i?'now':''}" data-s="${esc(s)}" data-k="${i}">${ok?'✓':i}. ${t}</button>`).join('<i>›</i>')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-s][data-k],a[data-s][data-k]');if(b){e.preventDefault();goStep(b.dataset.s,+b.dataset.k);return}const m=e.target.closest('.mod[data-m]');if(m)goStep(m.dataset.m,1)});

/* ---------- start ---------- */
function drawStats(){
 const cs=all(),now=Date.now();let m=0,l=0,d=0;
 for(const c of cs){const p=P(c);if(!p)continue;p.b>=4?m++:l++;if(p.d<=now)d++}
 $('kM').textContent=m;$('kL').textContent=l;$('kD').textContent=d;
 const td=st.days[today()]||0;$('rDone').textContent=td;$('rGoal').textContent=st.goal;$('ring').style.setProperty('--p',Math.min(100,td/st.goal*100));
 const sk=streak();$('stk').textContent=sk;$('stk').parentElement.classList.toggle('hide',!sk);$('stkL').textContent=sk===1?'dzień':'dni';$('revLink').textContent=d?`Powtórki (${d})`:'Powtórki';$('goal').value=String(st.goal);
}
function drawStart(){
 drawStats();
 const s=nextModule(),k=steps(s),i=PATH.indexOf(s)+1,doneN=PATH.filter(x=>steps(x).done).length;
 $('heroSub').textContent=doneN?`Ukończone moduły: ${doneN} z ${PATH.length}. Następny: ${s}.`:`${PATH.length} modułów, każdy w trzech krokach: tekst, fiszki, test.`;$('startPath').textContent=`${doneN} z ${PATH.length} ukończonych`;
 $('cta').textContent=k.step===1?`Moduł ${i}: zacznij od tekstu →`:k.step===2?`Moduł ${i}: fiszki →`:k.step===3?`Moduł ${i}: test →`:'Powtórki →';
 $('cta').dataset.s=s;$('cta').dataset.k=k.step===4?2:k.step;
 drawSubj();
 if($('collage').dataset.sub!==S.id){$('collage').dataset.sub=S.id;$('collage').innerHTML=S.collage.map(k=>`<div>${ART.svg(k,k==='mallampati'?2:undefined)}</div>`).join('')}
 $('secgrid').innerHTML=window.GAME?GAME.pathHTML():PATH.map((s,i)=>modCard(s,i)).join('');
}
function modCard(s,i){const k=steps(s),cur=s===nextModule(),seg=[k.read,k.cards,k.test].map((ok,j)=>`<i class="${ok?'d':k.step===j+1?'n':''}"></i>`).join(''),go=k.done?'✓ ukończony':['','Tekst','Fiszki '+k.x.seen+'/'+k.x.n,'Test'][k.step];return `<div class="mod ${k.done?'done':''} ${cur?'cur':''}" data-m="${esc(s)}" role="link" tabindex="0" title="${k.x.n} fiszek · ${k.x.m} opanowanych" aria-label="${esc(s)} – otwórz tekst modułu"><div class="mnum">${i+1}</div><div class="ic">${icon(s)}</div><div class="mb"><b>${esc(s)}</b><div class="stpd" aria-hidden="true">${seg}</div></div>${k.done||k.step===1?`<span class="mgo">${cur&&!k.done?go+' →':go}</span>`:`<button type="button" class="mgo" data-s="${esc(s)}" data-k="${k.step}" title="Przejdź od razu do: ${go}">${go} →</button>`}</div>`}
$('goal').onchange=e=>{st.goal=+e.target.value;st.goalAt=Date.now();save();drawStats()};

/* ---------- nauka (krok 1) ---------- */
let curLesson=null;
function drawLearn(){
 if(curLesson){showLesson(curLesson);return}
 $('lIndex').classList.remove('hide');$('lView').classList.add('hide');
 const doneN=PATH.filter(x=>steps(x).done).length;
 $('pathBar').style.width=(doneN/PATH.length*100)+'%';$('pathTxt').textContent=`${doneN} z ${PATH.length} modułów ukończonych`;
 $('lgrid').innerHTML=PATH.map((s,i)=>modCard(s,i)).join('');
}
function openLesson(s){curLesson=s;if(location.hash!=='#nauka')location.hash='nauka';else{drawLearn();scrollTo(0,0)}}
function paraHTML(d,u){
 const il=t=>ab(t,u).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
 const LI=/^(?:- |\d+\. )/,list=ls=>{const ol=/^\d+\. /.test(ls.find(l=>!/^ /.test(l))||'');let h=`<${ol?'ol':'ul'} class="plist">`,open=false;for(const l of ls){if(/^ {2,}- /.test(l)){if(!open){h=h.replace(/<\/li>$/,'');h+='<ul>';open=true}h+=`<li>${il(l.replace(/^ +- /,''))}</li>`}else{if(open){h+='</ul></li>';open=false}h+=`<li>${il(l.replace(LI,''))}</li>`}}if(open)h+='</ul></li>';return h+`</${ol?'ol':'ul'}>`};
 const table=ls=>{const r=ls.map(l=>l.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim()));return `<div class="dtab ltab"><table><thead><tr>${r[0].map(c=>`<th>${il(c)}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(x=>`<tr>${x.map((c,i)=>i?`<td>${il(c)}</td>`:`<th scope="row">${il(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`};
 return String(d).split(/\n\n+/).map(b=>{const ls=b.split('\n').filter(l=>l.trim());if(!ls.length)return '';
  if(/^\*\*Źródła:?\*\*:?/.test(ls[0]))return `<details class="srcd"><summary>Źródła</summary><p>${il(ls.join(' ').replace(/^\*\*Źródła:?\*\*:?\s*/,''))}</p></details>`;
  if(ls.every(l=>/^\|/.test(l.trim())))return table(ls);
  if(ls.every(l=>/^> /.test(l)))return `<div class="lnote">${ls.map(l=>il(l.slice(2))).join('<br>')}</div>`;
  if(ls.every(l=>/^ *- /.test(l)||LI.test(l)))return list(ls);
  if(ls.length>1&&ls.slice(1).every(l=>/^ *- /.test(l)||LI.test(l)))return `<p class="plead">${il(ls[0])}</p>${list(ls.slice(1))}`;
  if(ls.length>1&&ls.slice(1).every(l=>/^\|/.test(l.trim())))return `<p class="plead">${il(ls[0])}</p>${table(ls.slice(1))}`;
  return `<p>${ls.map(il).join('<br>')}</p>`}).join('')}
function showLesson(s){
 const L=LESSONS.find(l=>l.s===s);if(!L){curLesson=null;drawLearn();return}
 $('lIndex').classList.add('hide');const v=$('lView');v.classList.remove('hide');
 const k=steps(s),i=PATH.indexOf(s),u=new Set(),figs=(LESSON_FIGS[s]||[]);
 const half=Math.ceil(L.c.length/2);
 const sec=([t,d])=>{const D=deepOf(s,t);return `<section class="para"><h3>${ab(t,u)}</h3>${paraHTML(d,u)}${D?`<details class="deep"><summary><span class="dk">Pogłęb</span><span class="dsum">${esc(D.k||'szczegóły i źródła')}${D.ed?' · edytowane':''}</span></summary><div class="dbody">${deepHTML(D)}<button class="lnk eonly" data-edeep data-s="${esc(s)}" data-t="${esc(t)}">✎ Edytuj to pogłębienie</button></div></details>`:`<button class="lnk eonly" data-edeep data-s="${esc(s)}" data-t="${esc(t)}">＋ Dodaj pogłębienie</button>`}</section>`};
 v.innerHTML=`<div class="lhead"><div><button class="bk" id="lBack">← Wszystkie moduły</button><div class="eyebrow">Moduł ${i+1} z ${PATH.length}</div><h2>${esc(s)}</h2><p>${ab(L.lead,u)}</p>${(window.DEEP||{})[s]?`<div class="deepbadge">✦ Treść pogłębiona · ${Object.keys(window.DEEP[s]).length} rozwijanych sekcji „Pogłęb” · źródła przy każdej</div>`:''}${stepPills(s)}</div><div>${icon(s)}</div></div>
 ${L.key?`<div class="lkey"><h2>Najważniejsze przed fiszkami</h2><ul>${L.key.map(x=>`<li>${ab(x,new Set())}</li>`).join('')}</ul><p class="note">Najpierw przeczytaj tekst poniżej – te punkty zbierają to, o co najczęściej pytają fiszki i test.</p></div>`:''}${(NUMX[s]||L.n||[]).length?`<h2 class="rh" style="margin-top:8px">Liczby do zapamiętania</h2>`:''}<div class="nums2">${(NUMX[s]||(L.n||[]).map(([a,b])=>[a,b,''])).map(([a,b,c])=>{const w=new Set();return `<div><b>${esc(a)}</b><strong>${ab(b,w)}</strong><span>${ab(c,w)}</span></div>`}).join('')}</div>
 <article class="reading">
  <h2 class="rh">Krok 1 · Przeczytaj</h2>
  ${L.c.slice(0,half).map(sec).join('')}
  ${figs.slice(0,Math.ceil(figs.length/2)).map(FIGS.render).join('')}
  ${L.c.slice(half).map(sec).join('')}
  ${figs.slice(Math.ceil(figs.length/2)).map(FIGS.render).join('')}
  ${fotoHTML((window.FOTO_S||{})[s])}
  ${L.w.length?'<h2 class="rh">Zobacz, jak to działa</h2>':''}
  ${L.w.map((w,j)=>`<div class="wbox"><h3>${ab(WIDGETS[w].t)}</h3>${WINTRO[w]?`<p class="wintro">${ab(WINTRO[w])}</p>`:''}<div id="w${j}"></div></div>`).join('')}
 </article>
 ${(()=>{const DD=(window.DEEP||{})[s];if(!DD)return '';const seen=new Map();for(const v of Object.values(DD))for(const r of v.src||[])if(!seen.has(r[0]))seen.set(r[0],r);return `<details class="modsrc"><summary>Źródła modułu (${seen.size})</summary><ol>${[...seen.values()].map(([t,l])=>`<li>${l?`<a href="${esc(l)}" target="_blank" rel="noopener">${esc(t)}</a>`:esc(t)}</li>`).join('')}</ol></details>`})()}
 ${(()=>{const f=LEKSRC[S.id];const d=f&&LEKD[f];const n=d?d.q.filter(q=>(q.m===s||PARTS[s]===q.m&&modOf(q.m)===s)&&lekOk(q)).length:0;if(f&&!d)lekData().then(x=>{if(x&&curLesson===s&&x.q.some(q=>q.m===s&&lekOk(q)))showLesson(s)});return n?`<div class="casecta lekcta"><div class="ic">${ART.svg('clipboard')}</div><div><small>${BANK[S.id]?'Pytania z '+BANK[S.id][1]+' do tego modułu':'Pytania z bazy LEK do tego modułu'}</small><b>${n} ${n===1?'pytanie':n<5?'pytania':'pytań'} ${BANK[S.id]?'z kluczem odpowiedzi':'z wyjaśnieniami'}</b></div><button class="pri" data-lekmod="${esc(s)}">Rozwiąż →</button></div>`:''})()}
 ${CASES.filter(c=>c.mod===s).map(c=>`<div class="casecta"><div class="ic">${ART.svg(c.ic)}</div><div><small>Przypadek kliniczny do tego modułu</small><b>${esc(c.title)}</b></div><button class="pri" data-case="${c.id}">Rozwiąż →</button></div>`).join('')}
 <p class="kfoot">Aktualizacja: ${(window.KURS&&KURS.AKT)||''} · Źródła: ${esc((S.src||'notatki i podręczniki').replace(/^notatek/,'notatki').replace(/^skryptów/,'skrypty'))} · <a href="#kurs/recenzja">Kto sprawdził treść</a> · <button type="button" class="lnk" data-report="lekcja|${esc(S.id)}|${esc(s)}" data-rl="${esc(S.name)}: ${esc(s)}">Zgłoś błąd</button></p>
 <div class="nextstep"><div><b>${k.read?'Tekst przeczytany ✓':'Skończyłeś czytać?'}</b><span>Krok 2: utrwal wiedzę na ${k.x.n} fiszkach z tego modułu, potem krok 3: test (${QN} pytań, zaliczenie od ${PASS}%).</span></div><button class="pri" id="lDone">${k.read?'Przejdź do fiszek →':'Oznacz jako przeczytane i przejdź do fiszek →'}</button></div>`;
 L.w.forEach((w,j)=>{try{WIDGETS[w].f($('w'+j))}catch(e){$('w'+j).textContent='Nie udało się wczytać schematu.'}});
 $('lDone').onclick=()=>{const was=(st.path[s]||{}).read;st.path[s]=Object.assign(st.path[s]||{},{read:1});save();curLesson=null;if(!was)window.GAME&&GAME.ev('lesson',{s});goStep(s,2)};
 $('lBack').onclick=()=>{curLesson=null;location.hash='start'};
}

/* ---------- działy (chipy) ---------- */
function drawChips(){
 const sel=selSecs(),cnt={};for(const c of all())cnt[c.s]=(cnt[c.s]||0)+1;
 $('chips').innerHTML=allSecs().map(s=>`<button class="chip" aria-pressed="${!st.secs||sel.includes(s)}" data-s="${esc(s)}">${esc(s)} · ${cnt[s]||0}</button>`).join('');
 $('secSum').textContent=!st.secs?'wszystkie':sel.length===1?sel[0]:sel.length+' z '+allSecs().length;
 $('secList').innerHTML=allSecs().map(s=>`<option value="${esc(s)}">`).join('');
}
$('chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const s=b.dataset.s;let sel=st.secs?selSecs():allSecs();sel=sel.includes(s)?sel.filter(x=>x!==s):[...sel,s];st.secs=sel.length===allSecs().length?null:sel.length?sel:['\u0000none'];st.focus=null;save();drawChips();showCard()});
$('selAll').onclick=()=>{st.secs=null;st.focus=null;save();drawChips();showCard()};
$('selNone').onclick=()=>{st.secs=['\u0000none'];st.focus=null;save();drawChips();showCard()};

/* ---------- fiszki (krok 2) ---------- */
let cur=null,flipped=false,recent=[],weak=false;
/* krok 2 w małych partiach (ok. 10 kart), żeby duży moduł się nie dłużył */
function parts(m){const cs=all().filter(c=>c.s===m),n=Math.max(1,Math.ceil(cs.length/10)),z=Math.ceil(cs.length/n);return Array.from({length:n},(_,i)=>cs.slice(i*z,(i+1)*z))}
const bmode=()=>!weak&&st.cMode==='due'&&st.focus&&st.secs&&st.secs.length===1&&st.secs[0]===st.focus;
const curPart=B=>B.findIndex(b=>b.some(c=>!known(P(c))));
let seenPart=null;
function pick(){
 if(bmode()){const B=parts(st.focus),i=curPart(B);if(i>=0){const nr=c=>!recent.includes(c.k),f=B[i].filter(c=>!known(P(c))),g=f.filter(nr),from=g.length?g:f;return from[Math.random()*from.length|0]}}
 const cs=active(),now=Date.now(),nr=c=>!recent.includes(c.k);let pool;
 if(weak)pool=cs.filter(c=>{const p=P(c);return !p||p.b<4});
 else if(st.cMode==='new')pool=cs.filter(c=>!P(c));
 else if(st.cMode==='hard')pool=cs.filter(c=>{const p=P(c);return p&&(p.b<=1||p.w>=2)});
 else if(st.cMode==='random')pool=cs;
 else{const due=cs.filter(c=>{const p=P(c);return p&&p.d<=now});
  if(due.length){due.sort((a,b)=>P(a).b-P(b).b||P(a).d-P(b).d);const top=due.filter(nr).slice(0,8);if(top.length)return top[Math.random()*top.length|0]}
  pool=cs.filter(c=>!P(c))}
 const f=pool.filter(nr),from=f.length?f:pool;if(!from.length)return null;
 if(weak)from.sort((a,b)=>(P(a)||{b:-1}).b-(P(b)||{b:-1}).b);
 const sl=weak?from.slice(0,12):from;return sl[Math.random()*sl.length|0];
}
function drawFocus(){
 const s=st.focus,box=$('focus');if(!s||!st.secs||st.secs.length!==1||st.secs[0]!==s){box.classList.add('hide');return}
 const k=steps(s),i=PATH.indexOf(s);box.classList.remove('hide');
 const B=parts(s),pi=curPart(B),pt=B.length>1?` · partia ${pi<0?B.length:pi+1} z ${B.length}`:'',dots=B.length>1?`<span class="cpdots">${B.map((b,j)=>`<i class="${b.every(c=>known(P(c)))?'on':j===pi?'now':''}"></i>`).join('')}</span>`:'';
 box.innerHTML=`<div><small>Moduł ${i+1} · krok 2 z 3${pt}</small>${dots}<b>${esc(s)}: „Wiem” ${k.x.seen} z ${k.x.n}</b><div class="pb"><i style="width:${k.x.seen/k.x.n*100}%;background:var(--y)"></i></div></div><button class="${k.cards?'pri':'sec'}" data-s="${esc(s)}" data-k="3">${k.cards?'Wszystkie poznane – przejdź do testu →':'Przejdź do testu'}</button>`;
}
function showCard(){
 const bx=document.getElementById('cPart');if(bx)bx.remove();
 if(bmode()){const B=parts(st.focus),i=curPart(B),k=i<0?B.length:i;if(seenPart==null||seenPart>k)seenPart=k;
  if(k>seenPart&&B.length>1){const m=st.focus;drawFocus();$('cardWrap').classList.add('hide');$('rate').classList.add('hide');$('cEmpty').classList.add('hide');$('fX').classList.add('hide');
   $('cEmpty').insertAdjacentHTML('afterend',`<div class="empty cpart" id="cPart"><div class="cpbig">🎉</div><h2>Partia ${seenPart+1} z ${B.length} zaliczona!</h2><p>${k<B.length?`Zostało ${B.length-k} ${(r=>r===1?'partia':r%10>=2&&r%10<=4&&(r%100<12||r%100>14)?'partie':'partii')(B.length-k)} po ok. ${B[k].length} kart. Możesz zrobić krótką przerwę – postęp jest zapisany.`:'Wszystkie fiszki z modułu poznane. Czas na test!'}</p><div class="row">${k<B.length?`<button class="pri" id="cNext">Następna partia →</button><button class="sec" id="cBreak">☕ Przerwa</button>`:`<button class="pri" data-s="${esc(m)}" data-k="3">Przejdź do testu →</button>`}</div></div>`);
   try{GAME.SFX.win()}catch(e){}const n=$('cNext');if(n)n.onclick=()=>{seenPart=k;showCard()};const z=$('cBreak');if(z)z.onclick=()=>{seenPart=k;location.hash='nauka'};return}}
 cur=pick();flipped=false;$('fc').classList.remove('on');drawFocus();
 const cs=active(),now=Date.now();
 $('cLeft').textContent=`do powtórki ${cs.filter(c=>{const p=P(c);return p&&p.d<=now}).length} · nowe ${cs.filter(c=>!P(c)).length}`;
 $('cardWrap').classList.toggle('hide',!cur);$('rate').classList.add('hide');$('cEmpty').classList.toggle('hide',!!cur);
 if(!cur){$('cEmpty').querySelector('h2').textContent=cs.length?'Wszystko powtórzone 🎉':'Nie wybrano działów';$('cEmptyP').textContent=cs.length?'W tym trybie nie ma teraz kart. Kolejne powtórki pojawią się zgodnie z harmonogramem.':'Rozwiń „Działy” i zaznacz co najmniej jeden.';$('cMore').classList.toggle('hide',!cs.length);return}
 const p=P(cur),img=cardArt(cur);
 $('fArt').innerHTML=img;$('bArt').innerHTML=img;
 $('fSec').textContent=$('bSec').textContent=cur.s+(cur.own?' · własna':'');
 $('fBox').textContent=!p?'nowa':p.b>=4?'opanowana':'poziom '+p.b+'/5';
 const u=new Set();$('fQ').innerHTML=ab(cur.q,new Set());$('bA').innerHTML=`<div class="qsmall">${ab(cur.q,u)}</div>${fmt(cur.a,u)}`;
 drawCX();
}
window.__indShow=id=>{const c=base.find(z=>z.id===id);if(!c)return false;cur=c;flipped=false;$('fc').classList.remove('on');$('cardWrap').classList.remove('hide');$('cEmpty').classList.add('hide');const img=cardArt(cur);$('fArt').innerHTML=img;$('bArt').innerHTML=img;const u=new Set();$('fQ').innerHTML=ab(cur.q,new Set());$('bA').innerHTML=`<div class="qsmall">${ab(cur.q,u)}</div>${fmt(cur.a,u)}`;drawCX();return true};
function drawCX(){const x=cur&&cur.id!=null&&((window.CARDX||{})[S.id]||{})[cur.id];$('fX').innerHTML=x?`<h3>Wyjaśnienie</h3>${deepHTML(x)}`:'';$('fX').classList.toggle('hide',!x||!flipped)}
function flip(){if(!cur)return;flipped=!flipped;if(flipped&&!document.body.classList.contains('tapped')){try{localStorage.setItem('ind-tap','1')}catch(e){}setTimeout(()=>document.body.classList.add('tapped'),600)}$('fc').classList.toggle('on',flipped);$('rate').classList.toggle('hide',!flipped);drawCX()}
function rate(r){
 if(!cur||!flipped)return;const p=Object.assign({},P(cur)||{b:0,w:0,n:0});p.n++;p.t=Date.now();
 p.k=r===2?1:0;
 if(r===0){p.b=0;p.w++;p.d=Date.now()+60e3}
 else if(r===1){p.b=Math.max(1,Math.min(p.b,2));p.d=Date.now()+INTERVALS[p.b]}
 else{p.b=Math.min(5,p.b+(p.b===0&&p.n===1?2:1));p.d=Date.now()+INTERVALS[p.b]}
 st.prog[cur.k]=p;recent=[cur.k,...recent].slice(0,4);bump();save();drawStats();window.GAME&&GAME.ev('card',{r});
 $('fc').classList.remove('on');flipped=false;setTimeout(showCard,180);
}
$('fc').addEventListener('click',e=>{if(e.target.closest('a,.ab'))return;flip()});
$('rBad').onclick=()=>rate(0);$('rMid').onclick=()=>rate(1);$('rGood').onclick=()=>rate(2);
$('cMode').onchange=e=>{st.cMode=e.target.value;weak=false;save();showCard()};
$('cMore').onclick=()=>{weak=true;showCard()};

/* ---------- test (krok 3) ---------- */
let qs=[],qi=0,qok=0,qmiss=[],qsec=null,answered=false;
const dis=(c,pool)=>{const L=c.a.length,cs=pool.filter(x=>x.k!==c.k&&x.a!==c.a);cs.sort((x,y)=>Math.abs(x.a.length-L)-Math.abs(y.a.length-L));const o=[];for(const x of shuffle(cs.slice(0,14))){if(o.length===3)break;if(!o.includes(x.a))o.push(x.a)}return o};
const plain=a=>ab(String(a).split(' • ').join(' · '));
function startQuiz(){
 const cs=active();if(!cs.length){$('qInfo').textContent='Zaznacz co najmniej jeden dział w zakładce Fiszki.';return}
 qsec=st.secs&&st.secs.length===1&&st.focus===st.secs[0]?st.focus:null;
 let pool=shuffle([...cs]);if($('qPick').value==='weak')pool.sort((a,b)=>(P(a)||{b:-1}).b-(P(b)||{b:-1}).b);
 qs=pool.slice(0,+$('qN').value);qi=0;qok=0;qmiss=[];
 $('qSetup').classList.add('hide');$('qEnd').classList.add('hide');$('qRun').classList.remove('hide');showQ();
}
function showQ(){
 const c=qs[qi];answered=false;let d=dis(c,all().filter(x=>x.s===c.s));if(d.length<3)d=d.concat(dis(c,all()).filter(a=>!d.includes(a))).slice(0,3);
 const o=shuffle([c.a,...d]);
 $('qProg').textContent=(qsec?`Moduł ${PATH.indexOf(qsec)+1} · krok 3 · `:'')+`Pytanie ${qi+1} z ${qs.length} · poprawnie ${qok}`;$('qBar').style.width=(qi/qs.length*100)+'%';
 $('qArt').innerHTML=cardArt(c);$('qSec').textContent=c.s;$('qQ').innerHTML=ab(c.q);$('qVer').textContent='';$('qNext').classList.add('hide');
 $('qCh').innerHTML=o.map((a,i)=>`<div role="button" tabindex="0" data-ok="${a===c.a?1:0}"><span class="n">${i+1}</span><span>${plain(a)}</span></div>`).join('');
}
$('qCh').addEventListener('click',e=>{
 if(e.target.closest('.ab,.tm'))return;const b=e.target.closest('[data-ok]');if(!b||answered)return;const c=qs[qi],good=b.dataset.ok==='1';answered=true;
 for(const x of $('qCh').children){x.setAttribute('aria-disabled','true');if(x.dataset.ok==='1')x.classList.add('ok')}
 if(!good)b.classList.add('no');
 const p=Object.assign({},P(c)||{b:0,w:0,n:0,d:0});p.n++;p.t=Date.now();
 window.GAME&&GAME.ev('quiz',{good});
 if(good){qok++;$('qVer').innerHTML='<span class="okc">Dobrze!</span>';if(p.b<3){p.b++;p.d=Date.now()+INTERVALS[p.b]}}
 else{qmiss.push(c);p.b=0;p.w++;p.k=0;p.d=Date.now();$('qVer').innerHTML='<span class="badc">Niestety</span> – poprawna odpowiedź jest zaznaczona na zielono.'}
 st.prog[c.k]=p;bump();save();drawStats();$('qNext').classList.remove('hide');$('qNext').focus();
});
function nextQ(){qi++;qi>=qs.length?endQuiz():showQ()}
function endQuiz(){
 $('qRun').classList.add('hide');$('qEnd').classList.remove('hide');
 const n=Math.min(qi+(answered&&qi<qs.length?1:0),qs.length),pct=n?Math.round(qok/n*100):0;
 $('qScore').textContent=n?pct+'%':'–';
 let msg=`${qok} poprawnych z ${n}. `,mod='';
 if(qsec&&n===qs.length){const p=st.path[qsec]=st.path[qsec]||{};const prev=p.test||0;p.test=Math.max(prev,pct);save();if(pct>=PASS&&pct>prev)window.GAME&&GAME.ev('test',{s:qsec,pct,pass:true});
  const ns=PATH[PATH.indexOf(qsec)+1];
  if(pct>=PASS){msg+=`Moduł „${qsec}” zaliczony!`;confetti();if(ns)mod=`<button class="pri" data-s="${esc(ns)}" data-k="1">Następny moduł: ${esc(ns)} →</button>`}
  else{msg+=`Do zaliczenia modułu potrzebujesz ${PASS}%. Powtórz błędne fiszki i spróbuj ponownie.`;mod=`<button class="pri" data-s="${esc(qsec)}" data-k="3">Spróbuj ponownie</button>`}}
 else msg+=pct>=90?'Świetny wynik!':pct>=70?'Dobra robota – powtórz błędy poniżej.':'Warto wrócić do tekstu z tych modułów.';
 if(!qsec&&pct>=90&&n>=10)confetti();
 $('qScoreTxt').textContent=msg;$('qMod').innerHTML=mod;
 $('qToCards').classList.toggle('hide',!qmiss.length);
 $('qMissed').innerHTML=qmiss.map(c=>{const u=new Set();return `<div><b>${ab(c.q,u)}</b>${fmt(c.a,u)}</div>`}).join('');
}
$('qNext').onclick=nextQ;$('qStart').onclick=startQuiz;$('qStop').onclick=endQuiz;
$('qAgain').onclick=()=>{$('qEnd').classList.add('hide');$('qSetup').classList.remove('hide')};
$('qToCards').onclick=()=>{st.cMode='hard';$('cMode').value='hard';save();location.hash='fiszki'};

/* ---------- słownik ---------- */
let sT;
document.addEventListener('click',e=>{const b=e.target.closest('[data-opentm]');if(b){e.preventDefault();openDef({tm:b.dataset.opentm})}});
function drawSearch(){
 const q=$('sQ').value.trim().toLowerCase(),has=x=>!q||x.toLowerCase().includes(q);
 const cs=q?all().filter(c=>has(c.q+' '+c.a+' '+c.s)):[];
 $('sCount').textContent=q?`(${cs.length})`:'';document.querySelector('#v-slownik .cols').classList.toggle('noq',!q);
 $('sList').innerHTML=q?(cs.slice(0,120).map(c=>{const u=new Set();return `<div class="it"><small>${esc(c.s)}</small><b>${ab(c.q,u)}</b><div>${fmt(c.a,u)}</div></div>`}).join('')||'<p class="note">Brak wyników.</p>'):'<p class="note">Wpisz słowo, aby przeszukać wszystkie fiszki.</p>';
 const ts=TERMS.filter(([id,n,p,d])=>has(n+' '+d)).sort((a,b)=>a[1].localeCompare(b[1],'pl'));
 $('tCount').textContent=`(${ts.length})`;
 $('tList').innerHTML=ts.map(([id,n,p,d])=>`<button type="button" class="gi tg gbtn" data-opentm="${id}"><b>${esc(n)}${(window.FOTO_T||{})[id]?'<span class="cam" title="zdjęcie w opisie">📷</span>':''}</b><div>${esc(d)}</div></button>`).join('');
 const gs=GLOSS.filter(([k,v,d])=>has(k+' '+v+' '+d));
 $('gCount').textContent=`(${gs.length})`;
 $('gList').innerHTML=gs.map(([k,v,d])=>`<div class="gi"><b>${esc(k)}</b><div>${esc(v)}${d?`<small>${esc(d)}</small>`:''}</div></div>`).join('');
}
$('sQ').addEventListener('input',()=>{clearTimeout(sT);sT=setTimeout(drawSearch,120)});
addEventListener('claude:export',e=>e.detail.setRows('#sList',all().map(c=>({Dział:c.s,Pytanie:c.q,Odpowiedź:c.a}))));

/* ---------- własne ---------- */
function drawOwn(){
 const hid=Object.entries(OV.cards).filter(([k,o])=>o.hidden&&(DECKS[S.id]||{cards:[]}).cards.some(c=>c.k===k));
 if($('hidList'))$('hidList').innerHTML=hid.length?hid.map(([k,o])=>`<div class="own"><div><small>${esc(o.s||'')}</small><b>${esc(o.q||'')}</b></div><button class="lnk" data-unhide="${k}">Przywróć</button></div>`).join(''):'<p class="note">Brak ukrytych fiszek.</p>';
const mine=st.own.map((o,i)=>[o,i]).filter(([o])=>(o.sub||'anest')===S.id);
 $('oCount').textContent=mine.length;
 $('oList').innerHTML=mine.length?mine.map(([o,i])=>`<div class="it"><small>${esc(o.s)}</small><b>${esc(o.q)}</b><div>${fmt(o.a)}</div><button class="lnk" data-del="${i}">Usuń</button></div>`).join(''):'<p class="note">Nie masz jeszcze własnych fiszek.</p>';
}
$('oForm').addEventListener('submit',e=>{e.preventDefault();const s=$('oSec').value.trim(),q=$('oQ').value.trim(),a=$('oA').value.trim();if(!s||!q||!a)return;st.own.push({s,q,a,sub:S.id,k:'o'+hash(q+Date.now())});save();$('oQ').value='';$('oA').value='';$('oMsg').textContent='Zapisano – fiszka jest już w talii.';drawOwn();drawChips()});
$('oList').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;const o=st.own.splice(+b.dataset.del,1)[0];if(o)delete st.prog[o.k];save();drawOwn();drawChips()});
$('bCopy').onclick=async()=>{const t=JSON.stringify({prog:st.prog,own:st.own,days:st.days,path:st.path,cases:st.cases});try{await navigator.clipboard.writeText(t);$('bMsg').textContent='Skopiowano do schowka.'}catch(e){$('bIn').value=t;$('bIn').select();$('bMsg').textContent='Skopiuj ręcznie tekst z pola powyżej.'}};
$('bLoad').onclick=()=>{try{const d=JSON.parse($('bIn').value);if(d.prog)st.prog=d.prog;if(Array.isArray(d.own))st.own=d.own;if(d.days)st.days=d.days;if(d.path)st.path=d.path;save();$('bIn').value='';$('bMsg').textContent='Wczytano kopię.';drawOwn();drawChips();drawStats()}catch(e){$('bMsg').textContent='To nie wygląda na poprawną kopię.'}};
let arm=0;$('bReset').onclick=()=>{if(Date.now()-arm>4000){arm=Date.now();$('bMsg').textContent='Kliknij ponownie w ciągu 4 s, aby wyzerować postęp.';return}st.prog={};st.days={};st.path={};save();drawStats();$('bMsg').textContent='Postęp wyzerowany.'};

/* ---------- przypadki kliniczne ---------- */
let cc=null;
function drawCases(){
 if(cc){showCase();return}
 $('caseList').classList.remove('hide');$('casePlay').classList.add('hide');
 $('caseList').innerHTML=`<div class="h2row"><h2>Przypadki kliniczne</h2><span class="note">Interaktywne historie pacjentów oparte na aktualnych wytycznych</span></div><div class="casegrid">${CASES.map(c=>{const r=st.cases[c.id];return `<button class="casecard" data-case="${c.id}"><div class="ic">${ART.svg(c.ic)}</div><div><small>${esc(c.mod)}</small><b>${esc(c.title)}</b><span>${esc(c.intro)}</span>${r?`<em>${r.s}/${r.n} trafnych decyzji</em>`:'<em class="new">nowy</em>'}</div></button>`}).join('')}</div><p class="note" style="margin-bottom:40px">Historie pacjentów są fikcyjne i napisane na potrzeby nauki. Postępowanie opisano na podstawie wytycznych podanych pod każdym przypadkiem. Materiał edukacyjny – nie zastępuje decyzji klinicznej.</p>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(!b)return;e.preventDefault();cc={id:b.dataset.case,i:0,score:0,picked:null};if(location.hash!=='#przypadki')location.hash='przypadki';else{showCase();scrollTo(0,0)}});
function vit(v){const L={HR:['Tętno','/min'],BP:['Ciśnienie','mmHg'],SpO2:['SpO₂','%'],EtCO2:['EtCO₂','mmHg'],T:['Temp.',''],RR:['Oddechy','/min'],MAP:['MAP','mmHg'],K:['K⁺','mmol/l'],ORI:['Orientacja',''],NAP:['Napęd',''],SEN:['Sen',''],MASA:['Masa ciała','']};return `<div class="mon">${Object.entries(v).map(([k,x])=>{const l=L[k]||[k,''];return `<div class="mv mv-${k}${String(x).length>8?' txt':''}"><small>${ab(l[0])}</small><b>${esc(x)}</b><i>${l[1]}</i></div>`}).join('')}</div>`}
function showCase(){
 const C=CASES.find(x=>x.id===cc.id);if(!C){cc=null;drawCases();return}
 $('caseList').classList.add('hide');const p=$('casePlay');p.classList.remove('hide');
 const head=`<button class="bk2" id="cBack">← Wszystkie przypadki</button><div class="chead"><div class="ic">${ART.svg(C.ic)}</div><div><small>${esc(C.mod)} · przypadek kliniczny</small><h2>${esc(C.title)}</h2></div></div>`;
 if(cc.i>=C.steps.length){
  st.cases[C.id]={s:Math.max(cc.score,(st.cases[C.id]||{}).s||0),n:C.steps.length};save();if(!cc.xp){cc.xp=1;window.GAME&&GAME.ev('case',{score:cc.score,n:C.steps.length})}
  p.innerHTML=`${head}<div class="cbox"><div class="score">${cc.score}/${C.steps.length}</div><p>trafnych decyzji za pierwszym razem</p><h3>Najważniejsze wnioski</h3><p>${ab(C.sum)}</p><details class="srcd"><summary>Źródła</summary><ul class="srcs">${C.src.map(([t,u])=>u?`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`:`<li>${esc(t)}</li>`).join('')}</ul></details><div class="row"><button class="pri" data-case="${C.id}">Rozwiąż ponownie</button><button class="sec" data-s="${esc(C.mod)}" data-k="1">Wróć do lekcji: ${esc(C.mod)}</button></div></div>`;
  if(cc.score===C.steps.length)confetti();
 }else{
  const S=C.steps[cc.i],u=new Set();
  p.innerHTML=`${head}<div class="cprog">${C.steps.map((_,j)=>`<i class="${j<cc.i?'d':j===cc.i?'n':''}"></i>`).join('')}</div>
  ${cc.i===0?`<p class="cintro">${ab(C.intro,u)}</p>`:''}
  <div class="cgrid"><div class="cbox"><p class="ctext">${ab(S.t,u)}</p><h3>${ab(S.q,u)}</h3><div class="copts">${S.o.map((o,j)=>`<div role="button" tabindex="0" data-o="${j}" ${cc.picked!=null?'aria-disabled="true"':''} class="${cc.picked==null?'':o[1]?'ok':j===cc.picked?'no':''}"><span>${ab(o[0])}</span>${cc.picked!=null&&(o[1]||j===cc.picked)?`<span class="why">${o[1]?'✓ ':'✗ '}${ab(o[2])}</span>`:''}</div>`).join('')}</div>
  ${cc.picked!=null?`<div class="row" style="margin-top:14px"><button class="pri" id="cNext">${cc.i+1<C.steps.length?'Co dalej? →':'Podsumowanie →'}</button></div>`:''}</div>${vit(S.v)}</div>`;
  p.querySelectorAll('.copts [data-o]').forEach(b=>b.onclick=ev=>{if(ev.target.closest('.ab,.tm'))return;if(cc.picked!=null)return;cc.picked=+b.dataset.o;if(S.o[cc.picked][1])cc.score++;showCase()});
  const n=$('cNext');if(n)n.onclick=()=>{cc.i++;cc.picked=null;showCase();scrollTo(0,0)};
 }
 $('cBack').onclick=()=>{cc=null;drawCases();scrollTo(0,0)};
}

/* ---------- konto i synchronizacja ---------- */
/* Po wylogowaniu postęp zostaje na koncie, a ta przeglądarka wraca do stanu gościa; gdy zapis na konto się nie uda, lokalny postęp zostaje, żeby nic nie zginęło. */
const logOut=async()=>{const m=$('fbMsg');if(m)m.textContent='Zapisuję postęp na koncie…';if(await syncNow()){try{localStorage.removeItem(KEY)}catch(e){}}FBA.logout()};
/* Logowanie poza claude.ai: Firebase (Google). Konfiguracja w firebase-config.js. */
const FBA=(()=>{let P=null,fb=null;const V='10.12.2',load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
 const init=()=>P||(P=(async()=>{const C=window.INDUKCJA_FIREBASE;if(!C||!C.apiKey||window.claude)return null;
  try{for(const m of ['app','auth','firestore'])await load(`https://www.gstatic.com/firebasejs/${V}/firebase-${m}-compat.js`);
   const app=firebase.initializeApp(C),auth=firebase.auth(),db=firebase.firestore();
   const user=await new Promise(r=>{const un=auth.onAuthStateChanged(x=>{un();r(x)})});auth.getRedirectResult().catch(()=>{});if(user&&user.emailVerified){try{await user.getIdToken(true)}catch(e){}}
   fb={auth,db,user,unv:!!(user&&!user.emailVerified&&user.providerData.some(p=>p.providerId==='password'))};return fb}catch(e){return null}})());
 const VURL=()=>({url:location.origin+location.pathname});
 /* Przycisk Google Identity Services: okno otwiera sam Google, więc blokady wyskakujących okien go nie zatrzymują */
 const gis=(el,msg)=>{const id=window.INDUKCJA_FIREBASE&&window.INDUKCJA_FIREBASE.googleClientId;if(!id||!fb)return false;
  const go=()=>{google.accounts.id.initialize({client_id:id,callback:r=>{msg('Loguję…');fb.auth.signInWithCredential(firebase.auth.GoogleAuthProvider.credential(r.credential)).then(()=>location.reload()).catch(e=>msg('Logowanie nie powiodło się ('+((e&&e.code)||'błąd')+').'))}});
   google.accounts.id.renderButton(el,{theme:'filled_blue',size:'large',shape:'pill',text:'signin_with',locale:'pl'})};
  window.google&&google.accounts?go():load('https://accounts.google.com/gsi/client').then(go).catch(()=>msg('Nie udało się wczytać przycisku Google.'));return true};
 return {init,gis,unv:()=>fb&&fb.unv,resend:()=>fb.auth.currentUser.sendEmailVerification(VURL()).then(()=>'Wysłałem nowy link na '+fb.auth.currentUser.email+'.').catch(e=>e&&e.code==='auth/too-many-requests'?'Link był wysłany przed chwilą – sprawdź skrzynkę (także spam).':'Nie udało się wysłać linku.'),
  check:()=>fb.auth.currentUser.reload().then(()=>{if(fb.auth.currentUser.emailVerified){location.reload();return ''}return 'Konto nie jest jeszcze potwierdzone – kliknij link w mailu (sprawdź też folder spam).'}),on:()=>!!(window.INDUKCJA_FIREBASE&&window.INDUKCJA_FIREBASE.apiKey&&!window.claude),
  login:()=>{if(!fb)return Promise.resolve('Logowanie jeszcze się nie wczytało – spróbuj za chwilę.');const pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});
   /* okno otwieramy od razu w kliknięciu, żeby przeglądarka go nie zablokowała; Firebase dostaje je przy pierwszym window.open */
   const sw=window.open('about:blank','indukcja-login','width=500,height=640,left='+Math.max(0,(screen.width-500)/2)+',top='+Math.max(0,(screen.height-640)/2));
   if(sw){try{sw.document.write('<title>Logowanie…</title><p style="font:16px system-ui;padding:24px;color:#0b5258">Łączę z Google…</p>')}catch(_){}const orig=window.open;window.open=function(u,n,f){window.open=orig;if(!sw.closed){sw.location.href=u;return sw}return orig.call(window,u,n,f)};setTimeout(()=>{if(window.open!==orig)window.open=orig},15000)}
   return fb.auth.signInWithPopup(pr).then(()=>{location.reload();return ''}).catch(e=>{console.warn('login',e);try{if(sw&&!sw.closed&&String(sw.location.href).startsWith('about:'))sw.close()}catch(_){}const c=(e&&e.code)||'';return c==='auth/popup-blocked'?'Przeglądarka zablokowała okno logowania – zezwól na wyskakujące okna dla tej strony i spróbuj ponownie.':c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request'?'Okno logowania zostało zamknięte.':c==='auth/unauthorized-domain'?'Ta domena nie jest dopisana w Firebase (Authentication → Settings → Authorized domains).':c==='auth/operation-not-allowed'?'Logowanie Google nie jest włączone w Firebase (Authentication → Sign-in method).':'Logowanie nie powiodło się ('+(c||(e&&e.message)||'nieznany błąd')+').'})},
  email:(mode,em,pw)=>{if(!fb)return Promise.resolve('Logowanie jeszcze się nie wczytało – spróbuj za chwilę.');const a=fb.auth;
   const p=mode==='new'?a.createUserWithEmailAndPassword(em,pw).then(c=>c.user.sendEmailVerification(VURL())):mode==='reset'?a.sendPasswordResetEmail(em).then(()=>'sent'):a.signInWithEmailAndPassword(em,pw);
   return p.then(r=>{if(r==='sent')return 'Wysłałem link do ustawienia nowego hasła na '+em+'.';location.reload();return ''}).catch(e=>{const c=(e&&e.code)||'';return ({'auth/invalid-email':'Niepoprawny adres e-mail.','auth/missing-password':'Wpisz hasło.','auth/weak-password':'Hasło musi mieć co najmniej 6 znaków.','auth/email-already-in-use':'To konto już istnieje – zaloguj się.','auth/invalid-credential':'Zły e-mail lub hasło.','auth/wrong-password':'Złe hasło.','auth/user-not-found':'Nie ma takiego konta – załóż je.','auth/too-many-requests':'Za dużo prób – spróbuj za kilka minut.','auth/operation-not-allowed':'Logowanie e-mailem nie jest jeszcze włączone w Firebase.'})[c]||('Nie udało się ('+(c||'nieznany błąd')+').')})},
  logout:async()=>{const f=await init();if(f){await f.auth.signOut();location.reload()}},user:()=>fb&&fb.user,db:()=>fb&&fb.db}})();window.FBA=FBA;
(async()=>{
 const acc=$('acct');
 const set=(t,c)=>{acc.querySelector('span').textContent=t;acc.dataset.state=c};
 set('Gość','guest');
 let user,db,id,name='',ref;
 try{[user,db]=await Promise.all([window.claude?.use?.('user'),window.claude?.use?.('db')])}catch(e){}
 if(user&&db){try{id=await user.id()}catch(e){}
  if(id){try{const ps=await user.profiles([id]);name=(ps[id]&&ps[id].name)||''}catch(e){}try{ref=db.doc('data/users/'+id+'/progress')}catch(e){set('Tylko ta przeglądarka','local');return}}}
 if(!ref&&window.TRESCI&&TRESCI.konta===false){set('Tylko ta przeglądarka','local');acc.title='Postęp zapisuje się w tej przeglądarce. Konta ruszą wkrótce.';return}
 if(!ref){const fb=await FBA.init();if(!fb){set('Gość','guest');return}
  if(!fb.user){set('Zaloguj się','login');acc.title='Zaloguj się, żeby zapisywać postęp na koncie';return}
  if(fb.unv){set('Potwierdź e-mail','login');acc.title='Kliknij link w mailu, żeby potwierdzić konto';try{if(!sessionStorage.getItem('ind-v')){sessionStorage.setItem('ind-v','1');setTimeout(()=>acc.click(),400)}}catch(e){}return}
  id=fb.user.uid;name=fb.user.displayName||fb.user.email||'';const d=fb.db.doc('users/'+id);
  ref={get:()=>d.get({source:'server'}),set:o=>d.set(o)}}
 const nm=()=>name?name.split(' ')[0].split('@')[0]:'Twoje konto';
 set(nm(),'sync');acc.title='Synchronizacja…';
 const newer=(v,l)=>{if(!l)return true;if((v.t||0)!==(l.t||0))return (v.t||0)>(l.t||0);if((v.n||0)!==(l.n||0))return (v.n||0)>(l.n||0);return (v.d||0)>(l.d||0)};
 const merge=r=>{if(!r)return false;r=JSON.parse(JSON.stringify(r));const before=JSON.stringify([st.prog,st.days,st.path,st.cases,st.own,st.lek,st.goal,st.g,st.kurs]);if(window.GAME)GAME.merge(r.g);
  for(const [k,v] of Object.entries(r.prog||{}))if(newer(v,st.prog[k]))st.prog[k]=v;
  for(const [k,v] of Object.entries(r.days||{}))st.days[k]=Math.max(st.days[k]||0,v);
  for(const [k,v] of Object.entries(r.path||{})){const l=st.path[k]||{};st.path[k]={read:l.read||v.read,test:Math.max(l.test||0,v.test||0)}}migrateParts();
  for(const [k,v] of Object.entries(r.cases||{})){const l=st.cases[k];if(!l||v.s>l.s)st.cases[k]=v}
  const ks=new Set(st.own.map(o=>o.k));for(const o of r.own||[])if(!ks.has(o.k))st.own.push(o);
  st.lek=st.lek||{};for(const [k,v] of Object.entries(r.lek||{})){const l=st.lek[k];if(!l||(v.t||0)>(l.t||0))st.lek[k]=v}
  if(r.goal&&(r.at||0)>(st.goalAt||0))st.goal=r.goal;
  if(r.kurs){st.kurs=st.kurs||{};st.kurs.l=st.kurs.l||{};for(const [k,v] of Object.entries(r.kurs.l||{})){const l=st.kurs.l[k];if(!l||(v.q||0)>(l.q||0))st.kurs.l[k]=v}if(r.kurs.cert&&!st.kurs.cert)st.kurs.cert=r.kurs.cert}
  return JSON.stringify([st.prog,st.days,st.path,st.cases,st.own,st.lek,st.goal,st.g,st.kurs])!==before};
 const keepLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
 const redraw=()=>{if(view==='fiszki'&&flipped)return;if(view==='test'&&!$('qRun').classList.contains('hide'))return;if(lk&&lk.run)return;route()};
 let busy=false,again=false,ready=false,tm=null,lastAt=0;
 /* pobiera stan z konta (zawsze z serwera, nie z pamięci podręcznej) i scala go z lokalnym */
 const pull=async()=>{const s=await ref.get();if(s.metadata&&s.metadata.fromCache)throw new Error('cache');
  if(s.exists){const r=s.data();lastAt=r.at||0;if(merge(r)){keepLocal();return true}}return false};
 /* przed każdym zapisem dociąga zmiany z innych urządzeń, więc nic nie zostaje nadpisane */
 const push=async()=>{if(!ready)return;if(busy){again=true;return}busy=true;
  try{const ch=await pull();if(ch)redraw();lastAt=Date.now();
   await ref.set({prog:st.prog,days:st.days,path:st.path,cases:st.cases,own:st.own,goal:st.goal,lek:st.lek||{},kurs:st.kurs||{},g:window.GAME?GAME.out():{},at:lastAt,v:2});
   set(nm(),'sync');acc.title='Postęp zapisany na Twoim koncie · '+new Date().toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})}
  catch(e){set('Brak połączenia','local');acc.title='Nie udało się zapisać na koncie – postęp jest bezpieczny w tej przeglądarce i wyśle się przy następnej okazji';clearTimeout(tm);tm=setTimeout(push,20000)}
  busy=false;if(again){again=false;push()}};
 syncPush=()=>{clearTimeout(tm);tm=setTimeout(push,1500)};
 syncNow=async()=>{if(!ready)return false;clearTimeout(tm);tm=null;await push();return acc.dataset.state==='sync'};
 const start=async()=>{const to=setTimeout(()=>{if(!ready)set('Łączenie…','local')},10000);
  try{const ch=await pull();clearTimeout(to);ready=true;if(ch)redraw();push()}
  catch(e){clearTimeout(to);window.__syncErr=(e&&(e.code||e.message))||'?';if(!start.re&&/permission/.test(window.__syncErr)&&window.firebase&&firebase.auth&&firebase.auth().currentUser){start.re=1;try{await firebase.auth().currentUser.getIdToken(true)}catch(_){}return start()}set(/permission/.test(window.__syncErr)?'Brak dostępu do bazy':'Łączenie…','local');acc.title='Nie udało się połączyć z kontem – spróbuję ponownie';setTimeout(start,15000)}};
 start();
 /* po powrocie do karty lub co minutę sprawdza, czy inne urządzenie czegoś nie zapisało */
 const refresh=async()=>{if(!ready||busy||document.hidden)return;try{const s=await ref.get();if(s.metadata&&s.metadata.fromCache)return;if(s.exists){const r=s.data();if((r.at||0)>lastAt){lastAt=r.at||0;if(merge(r)){keepLocal();redraw()}}}}catch(e){}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(tm){clearTimeout(tm);push()}}else refresh()});
 addEventListener('focus',refresh);setInterval(refresh,60000);
 addEventListener('pagehide',()=>{if(tm){clearTimeout(tm);push()}});
})();
$('acct').onclick=()=>{const s=$('acct').dataset.state;
 if(window.TRESCI&&TRESCI.konta===false&&!window.claude){$('mBody').innerHTML=`<div class="mhead"><div class="mic">${ART.svg('konto')}</div><div><small>Konto</small><h2>Postęp zapisuje się w tej przeglądarce</h2></div></div><p class="mlead">Konta i synchronizacja między urządzeniami ruszą wkrótce. Do tego czasu fiszki, ścieżka, wyniki i poziom zostają zapisane na tym urządzeniu – nic nie znika.</p><div class="row" style="margin-top:14px"><button class="pri" type="button" onclick="document.getElementById('modal').classList.add('hide');document.body.style.overflow=''">Rozumiem</button></div>`;$('modal').classList.remove('hide');document.body.style.overflow='hidden';return}
 if(FBA.on()){const u=FBA.user();if(u&&FBA.unv()){$('mBody').innerHTML=`<div class="mhead"><div class="mic">${ART.svg('konto')}</div><div><small>Konto</small><h2>Potwierdź swój e-mail</h2></div></div><p class="mlead">Wysłałem link potwierdzający na <b>${esc(u.email||'')}</b>. Kliknij go w mailu (sprawdź też folder spam), a potem wróć tutaj. Dopiero potwierdzone konto zapisuje postęp.</p><div class="row" style="margin-top:14px"><button class="pri" id="fbChk" type="button">Potwierdziłem</button><button class="sec" id="fbRes" type="button">Wyślij link ponownie</button><button class="lnk" id="fbOut" type="button">Wyloguj się</button></div><p class="note" id="fbMsg"></p>`;
  $('modal').classList.remove('hide');document.body.style.overflow='hidden';$('fbChk').onclick=()=>{$('fbMsg').textContent='Sprawdzam…';FBA.check().then(t=>{if(t)$('fbMsg').textContent=t})};$('fbRes').onclick=()=>FBA.resend().then(t=>$('fbMsg').textContent=t);$('fbOut').onclick=logOut;return}
  $('mBody').innerHTML=`<div class="mhead"><div class="mic">${ART.svg('konto')}</div><div><small>Konto</small><h2>${u?'Postęp zapisuje się na Twoim koncie':'Zaloguj się do Indukcji'}</h2></div></div>
  <p class="mlead">${u?`Zalogowano jako <b>${esc(u.displayName||u.email||'')}</b>. Fiszki, ścieżka nauki, wyniki testów, poziom i seria dni synchronizują się automatycznie na każdym urządzeniu, na którym się zalogujesz.${window.__syncErr?`<br><br><b>Nie mogę połączyć się z bazą</b> (${esc(window.__syncErr)}). ${String(window.__syncErr).includes('permission')?'Sprawdź reguły Firestore – wygląda na to, że nie zostały opublikowane.':''}`:''}`:'Zaloguj się kontem Google – Twój postęp (fiszki, ścieżka, testy, poziom i seria dni) zapisze się na koncie i będzie dostępny na każdym urządzeniu. To, co zrobiłeś do tej pory w tej przeglądarce, zostanie dołączone.'}</p>
  <div class="row" style="margin-top:14px">${u?'<button class="sec" id="fbOut" type="button">Wyloguj się</button>':'<div id="gsiBtn"></div><button class="pri" id="fbIn" type="button">Zaloguj się przez Google</button>'}</div><p class="note" id="fbMsg"></p>
  ${u?'':`<details class="fbem"><summary>albo zaloguj się e-mailem</summary><form id="fbForm" class="form2" style="margin-top:10px"><label>E-mail<input type="email" id="fbE" autocomplete="email" required></label><label>Hasło (min. 6 znaków)<input type="password" id="fbP" autocomplete="current-password"></label></form>
  <div class="row" style="margin-top:10px"><button class="pri" type="button" data-fbm="in">Zaloguj się</button><button class="sec" type="button" data-fbm="new">Załóż konto</button><button class="lnk" type="button" data-fbm="reset">Nie pamiętam hasła</button></div></details>`}`;
  $('modal').classList.remove('hide');document.body.style.overflow='hidden';
  if(u&&window.STATY)STATY.adminLink($('mBody'));
  if($('gsiBtn')&&FBA.gis($('gsiBtn'),t=>$('fbMsg').textContent=t))$('fbIn').remove();
  if($('fbIn'))$('fbIn').onclick=()=>{$('fbMsg').textContent='Otwieram okno logowania Google…';FBA.login().then(m=>{if(m)$('fbMsg').textContent=m})};
  if($('fbOut'))$('fbOut').onclick=logOut;
  document.querySelectorAll('[data-fbm]').forEach(b=>b.onclick=()=>{const m=b.dataset.fbm,em=$('fbE').value.trim(),pw=$('fbP').value;if(!em){$('fbMsg').textContent='Wpisz adres e-mail.';return}$('fbMsg').textContent='Chwileczkę…';FBA.email(m,em,pw).then(t=>{if(t)$('fbMsg').textContent=t})});
  if($('fbForm'))$('fbForm').onsubmit=e=>{e.preventDefault();document.querySelector('[data-fbm=in]').click()};return}$('mBody').innerHTML=`<div class="mhead"><div class="mic">${ART.svg('konto')}</div><div><small>Konto</small><h2>${s==='sync'?'Postęp zapisuje się na Twoim koncie':'Postęp w tej przeglądarce'}</h2></div></div><p class="mlead">${s==='sync'?'Jesteś zalogowany przez konto Claude. Twoje fiszki, ścieżka nauki, wyniki testów i przypadków synchronizują się automatycznie – otworzysz je na każdym urządzeniu, na którym zalogujesz się tym samym kontem. Dane są prywatne: widzisz je tylko Ty.':'Postęp zapisuje się tylko w tej przeglądarce. Synchronizacja między urządzeniami działa, gdy otworzysz aplikację zalogowany na koncie Claude, które ma do niej dostęp z prawem zapisu. Możesz też przenieść postęp ręcznie: zakładka „Własne” → „Kopia zapasowa”.'}</p><div class="panel" style="margin-top:14px"><b>Tryb edycji treści</b><p class="note" style="margin:0">Pozwala poprawiać fiszki i sekcje „Pogłęb”. Zmiany właściciela aplikacji widzą wszyscy użytkownicy; zmiany innych osób zapisują się tylko w ich przeglądarce.</p><div class="row"><button class="pri" id="editOn">${editMode?'Wyłącz tryb edycji':'Włącz tryb edycji'}</button></div></div>`;$('editOn').onclick=()=>{editMode=!editMode;closeModal();drawEditBar();route()};$('modal').classList.remove('hide');$('mClose').focus()};

/* ---------- klawiatura ---------- */
document.addEventListener('keydown',e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&t.getAttribute&&t.getAttribute('role')==='button'&&t.tagName==='DIV'){e.preventDefault();e.stopPropagation();t.click()}},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('mod')){e.target.click();return}})
document.addEventListener('keydown',e=>{
 if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(view==='fiszki'&&e.key===' '&&$('cNext')){e.preventDefault();$('cNext').click();return}
 if(view==='fiszki'){if(e.key===' '||(e.key==='Enter'&&!/BUTTON|A/.test(e.target.tagName))){e.preventDefault();flip()}else if(flipped&&/^[123]$/.test(e.key))rate(+e.key-1)}
 else if(view==='test'&&!$('qRun').classList.contains('hide')){if((e.key==='Enter'||e.key===' ')&&!$('qNext').classList.contains('hide')){e.preventDefault();nextQ()}else if(/^[1-4]$/.test(e.key)){const b=$('qCh').children[+e.key-1];if(b&&!answered)b.click()}}
});


/* ---------- nadpisania treści (edytor) ---------- */
const OVKEY='indukcja-ovr-v1';
let OV={cards:{},deep:{}};try{const o=JSON.parse(localStorage.getItem(OVKEY)||'null');if(o&&o.cards)OV=o}catch(e){}
let ovDb=null,editMode=false;
const saveOvLocal=()=>{try{localStorage.setItem(OVKEY,JSON.stringify(OV))}catch(e){}};
const effCards=id=>{const d=DECKS[id];if(!d)return [];const out=[];for(const c of d.cards){const o=OV.cards[c.k];if(o&&o.hidden)continue;out.push(o?{s:c.s,k:c.k,id:c.id,q:o.q||c.q,a:o.a||c.a,ed:1}:c)}return out};
const deepKey=(s,t)=>'d'+hash(s+'||'+t);
const _deepBase=deepOf;
deepOf=(s,t)=>{const o=OV.deep[deepKey(s,t)];if(o&&o.b)return {k:o.k||'treść edytowana',b:o.b,src:o.src||[],ed:1};return _deepBase(s,t)};
function refreshOv(){if(!S)return;base=effCards(S.id);saveOvLocal();if(view==='fiszki'&&cur){const c=base.find(x=>x.k===cur.k);if(c){cur=c;const u=new Set();$('fQ').innerHTML=ab(cur.q,new Set());$('bA').innerHTML=`<div class="qsmall">${ab(cur.q,u)}</div>${fmt(cur.a,u)}`}else showCard()}else if(view!=='fiszki')route();drawEditBar()}
/* zapis: konto właściciela → wszyscy; inaczej → ta przeglądarka */
async function ovWrite(col,id,val){
 if(val)OV[col==='ovr_cards'?'cards':'deep'][id]=val;else delete OV[col==='ovr_cards'?'cards':'deep'][id];
 refreshOv();
 if(!ovDb)return 'local';
 try{const ref=ovDb.doc(col+'/'+id);if(val)await ref.set(Object.assign({},val,{at:Date.now()}));else await ref.delete();return 'shared'}catch(e){return 'local'}
}
/* tekst ⇄ bloki pogłębienia */
function deepToText(d){const L=[];for(const [t,x] of d.b||[]){if(t==='h')L.push('## '+x);else if(t==='p')L.push(x);else if(t==='ul')x.forEach(i=>L.push('- '+i));else if(t==='note')L.push('! '+x);else if(t==='warn')L.push('!! '+x);else if(t==='tab')x.forEach(r=>L.push('| '+r.join(' | ')+' |'));L.push('')}
 if((d.src||[]).length){L.push('Źródła:');for(const [a,u] of d.src)L.push('* '+a+(u?' | '+u:''))}return L.join('\n').replace(/\n{3,}/g,'\n\n').trim()}
function textToDeep(t){const b=[],src=[];let ul=null,tab=null,inSrc=false;const flush=()=>{if(ul){b.push(['ul',ul]);ul=null}if(tab){b.push(['tab',tab]);tab=null}};
 for(let line of t.split('\n')){line=line.trim();if(!line){flush();continue}
  if(/^źródła:?$/i.test(line)){flush();inSrc=true;continue}
  if(inSrc&&line.startsWith('* ')){const [a,u]=line.slice(2).split(/\s+\|\s+/);src.push([a.trim(),u&&/^https:\/\//.test(u.trim())?u.trim():'']);continue}
  inSrc=false;
  if(line.startsWith('|')){if(ul){b.push(['ul',ul]);ul=null}tab=tab||[];tab.push(line.replace(/^\||\|$/g,'').split('|').map(c=>c.trim()));continue}
  if(tab){b.push(['tab',tab]);tab=null}
  if(line.startsWith('- ')){ul=ul||[];ul.push(line.slice(2));continue}
  if(ul){b.push(['ul',ul]);ul=null}
  if(line.startsWith('## '))b.push(['h',line.slice(3)]);else if(line.startsWith('!! '))b.push(['warn',line.slice(3)]);else if(line.startsWith('! '))b.push(['note',line.slice(2)]);else b.push(['p',line])}
 flush();return {b,src}}
function openEditor(html,onSave){$('mBody').innerHTML=html;$('modal').classList.remove('hide');document.body.style.overflow='hidden';const f=$('mBody').querySelector('form');f.addEventListener('submit',async e=>{e.preventDefault();const msg=f.querySelector('.emsg');msg.textContent='Zapisuję…';const r=await onSave(e.submitter&&e.submitter.value,f);msg.textContent=r==='shared'?'Zapisano – zmianę widzą wszyscy użytkownicy.':r==='local'?'Zapisano tylko w tej przeglądarce (zmiany dla wszystkich może zapisywać właściciel aplikacji).':'';if(r)setTimeout(closeModal,900)});setTimeout(()=>{const x=f.querySelector('textarea');if(x)x.focus()},50)}
function editCard(c){const o0=(DECKS[S.id].cards.find(x=>x.k===c.k))||c;
 openEditor(`<div class="mhead"><div class="mic">${ART.svg('clipboard')}</div><div><small>Edycja fiszki · ${esc(c.s)}</small><h2>Popraw fiszkę</h2></div></div>
 <form class="eform"><label>Pytanie<textarea name="q" rows="3" required>${esc(c.q)}</textarea></label><label>Odpowiedź<textarea name="a" rows="6" required>${esc(c.a)}</textarea></label><p class="note">Kolejne punkty odpowiedzi oddziel znakiem „ • ”. Postęp nauki tej fiszki zostaje zachowany.</p>
 <div class="row"><button class="pri" type="submit" value="save">Zapisz</button>${c.ed?'<button type="submit" value="reset" class="sec">Przywróć oryginał</button>':''}<button type="submit" value="hide" class="lnk">Ukryj fiszkę</button></div><p class="emsg note" aria-live="polite"></p>
 ${c.ed?`<details class="orig"><summary>Wersja oryginalna</summary><p><b>${esc(o0.q)}</b></p><p>${esc(o0.a)}</p></details>`:''}</form>`,
 async(act,f)=>{if(act==='reset')return ovWrite('ovr_cards',c.k,null);if(act==='hide'){if(!confirm('Ukryć tę fiszkę we wszystkich trybach nauki? Możesz ją później przywrócić w zakładce „Własne”.'))return '';return ovWrite('ovr_cards',c.k,{hidden:1,s:c.s,q:o0.q})}
  const q=f.q.value.trim(),a=f.a.value.trim();if(!q||!a)return '';return ovWrite('ovr_cards',c.k,{s:c.s,q,a})})}
function editDeep(s,t){const d=deepOf(s,t)||{b:[],src:[]};const id=deepKey(s,t),has=!!OV.deep[id];
 openEditor(`<div class="mhead"><div class="mic">${ART.svg('clipboard')}</div><div><small>Edycja pogłębienia · ${esc(s)}</small><h2>${esc(t)}</h2></div></div>
 <form class="eform"><label>Podtytuł (krótko, co zawiera)<input name="k" value="${esc(d.k||'')}"></label><label>Treść<textarea name="b" rows="16" class="mono">${esc(deepToText(d))}</textarea></label>
 <details class="note"><summary>Jak formatować</summary><p>„## ” – nagłówek · „- ” – punkt listy · „! ” – ramka „W praktyce” · „!! ” – ramka „Uwaga – aktualizacja” · „| a | b |” – wiersz tabeli (pierwszy wiersz to nagłówki) · pusta linia – nowy akapit · na końcu „Źródła:”, a pod nim „* Tytuł | https://adres”.</p></details>
 <div class="row"><button class="pri" type="submit" value="save">Zapisz</button>${has?'<button type="submit" value="reset" class="sec">Przywróć oryginał</button>':''}</div><p class="emsg note" aria-live="polite"></p></form>`,
 async(act,f)=>{if(act==='reset')return ovWrite('ovr_deep',id,null);const v=textToDeep(f.b.value);if(!v.b.length)return '';return ovWrite('ovr_deep',id,{s,t,k:f.k.value.trim(),b:v.b,src:v.src})})}
function drawEditBar(){document.body.classList.toggle('editing',editMode);const b=$('editBar');if(b)b.classList.toggle('hide',!editMode)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-edeep]');if(b){e.preventDefault();e.stopPropagation();editDeep(b.dataset.s,b.dataset.t);return}
 if(e.target.closest('#fEdit')){e.stopPropagation();if(cur)editCard(cur)}
 if(e.target.closest('#editOff')){editMode=false;drawEditBar();route()}
 const h=e.target.closest('[data-unhide]');if(h){ovWrite('ovr_cards',h.dataset.unhide,null).then(()=>drawOwn())}},true);
(async()=>{try{const db=await window.claude?.use?.('db');if(!db)return;ovDb=db;
 const [a,b]=await Promise.all([db.collection('ovr_cards').get(),db.collection('ovr_deep').get()]);
 if(a.metadata&&a.metadata.fromCache)return;
 const c={},d={};for(const x of a.docs)c[x.id]=x.data();for(const x of b.docs)d[x.id]=x.data();
 OV={cards:c,deep:d};refreshOv()}catch(e){}})();

/* ---------- pytania LEK ---------- */
const LEKSRC={anest:'lek-mr.json',psych:null,nukl:'nukl-baza.json',neuro:'neuro-baza.json',zak:'zak-baza.json',onko:'onko-baza.json',laryng:'laryng-gielda.json',sadowa:'sad-baza.json'};
const BANK={onko:['Onkobaza','Onkobazy','ob-'],nukl:['Giełda','Giełdy','nm-'],neuro:['Neurobaza','Neurobazy','nb-'],zak:['Baza zakaźna','Bazy zakaźnej','zb-'],laryng:['Giełda','Giełdy','lg-'],sadowa:['Sądobaza','Sądobazy','sb-']};
if(window.TRESCI&&!TRESCI.pelna)for(const k in LEKSRC)if(LEKSRC[k]&&!TRESCI.bazyPubliczne.includes(LEKSRC[k]))LEKSRC[k]=null;
const lekLab=()=>BANK[S.id]?BANK[S.id][0]:'Pytania LEK';const lekSrcT=q=>{const b=Object.values(BANK).find(x=>q.id.startsWith(x[2]));return b?b[0]+' · nr '+q.n:'Baza CEM · '+(q.p===2?'cz. 2 · ':'')+'nr '+q.n};
const lekE=q=>q.e||'Klucz odpowiedzi pochodzi z '+(BANK[S.id]?BANK[S.id][1]:'bazy')+'. Szczegółowe wyjaśnienie tego pytania jest w przygotowaniu – zajrzyj do wskazanego modułu.';
const lekKey=()=>BANK[S.id]?'klucz '+BANK[S.id][1]:'klucz CEM';const LEKD={};
st.lek=st.lek||{};
let lk=null;
async function lekData(){const f=LEKSRC[S.id];if(!f)return null;if(!LEKD[f])LEKD[f]=await fetch(f).then(r=>r.json()).catch(()=>null);return LEKD[f]}
const lekOk=q=>q.a!=null&&q.a!==undefined&&!q.x;
async function drawLek(){const v=$('v-lek');const d=await lekData();
 if(!d){v.innerHTML=`<div class="lekhead"><div><small>${lekLab()}</small><h2>${esc(S.name)}</h2><p>Dla tego przedmiotu nie ma jeszcze pytań. Dołącz w czacie pliki z bazy CEM dla działu „${S.id==='psych'?'Psychiatria':S.name}”, a zostaną dodane.</p></div></div>`;return}
 if(lk&&lk.run){drawLekQ();return}
 const Q=d.q,ok=Q.filter(lekOk),mods=[...new Set(ok.map(q=>q.m))].sort((a,b)=>(PATH.indexOf(a)+99*(PATH.indexOf(a)<0))-(PATH.indexOf(b)+99*(PATH.indexOf(b)<0)));
 const done=ok.filter(q=>st.lek[q.id]),good=ok.filter(q=>{const r=st.lek[q.id];return r&&r.l===1}),bad=ok.filter(q=>{const r=st.lek[q.id];return r&&r.l===0});
 lk=lk||{};const fm=lk.mod||'';
 v.innerHTML=`<div class="lekhead"><div><small>${lekLab()} · ${esc(d.name)}</small><h2>${esc(d.title||'Baza pytań z Lekarskiego Egzaminu Końcowego')}</h2><p>Kliknij odpowiedź, którą uważasz za prawidłową – zobaczysz, czy masz rację, i krótkie wyjaśnienie. ${BANK[S.id]?`Każde z ${ok.length} pytań ma klucz odpowiedzi; szczegółowe wyjaśnienia gotowe dla ${ok.filter(q=>q.e).length}, kolejne partie są w przygotowaniu.`:`Opracowano ${ok.length} z ${Q.length} pytań, kolejne partie są w przygotowaniu.`}</p></div>
 <div class="lekk"><div><b id="lkDone">${done.length}</b><small>rozwiązane</small></div><div><b id="lkPct">${done.length?Math.round(good.length/done.length*100):0}%</b><small>poprawnie</small></div><div><b id="lkBad">${bad.length}</b><small>do powtórki</small></div></div></div>
 <div class="lekctl panel"><div class="lekrow"><label>Temat<select id="lMod"><option value="">Wszystkie tematy (${ok.length})</option>${mods.map(m=>`<option value="${esc(m)}" ${m===fm?'selected':''}>${esc(m)} (${ok.filter(q=>q.m===m).length})</option>`).join('')}</select></label>
 <label>Pokaż<select id="lShow"><option value="all">wszystkie opracowane</option><option value="new">tylko nierozwiązane</option><option value="bad">tylko błędne</option></select></label>
 <label>Szukaj<input id="lFind" type="search" placeholder="słowo z pytania…"></label></div>
 <div class="row"><button class="sec" id="lExam">Egzamin – 20 losowych pytań na czas</button><button class="lnk" id="lMix">Wymieszaj kolejność</button></div>
 <p class="note">${BANK[S.id]?'Klucz odpowiedzi pochodzi z '+BANK[S.id][1]+' (studenckiej bazy pytań); wyjaśnienia to opracowanie Indukcji na podstawie aktualnych wytycznych. Gdy klucz rozmija się z aktualną wiedzą, pytanie ma żółtą ramkę.':'Wyjaśnienia to opracowanie Indukcji na podstawie aktualnych wytycznych, a nie oficjalny klucz CEM. Pytania oparte na nieaktualnych wytycznych mają żółtą ramkę.'}</p></div>
 <div id="lList" class="leklist"></div><div class="row" style="justify-content:center"><button class="sec hide" id="lMore">Pokaż kolejne pytania</button></div>`;
 let order=ok.slice(),shown=15;
 const filt=()=>{const f=$('lFind').value.trim().toLowerCase(),m=$('lMod').value,sh=$('lShow').value;return order.filter(q=>(!m||q.m===m)&&(!f||(q.q+' '+q.o.join(' ')).toLowerCase().includes(f))&&(sh==='all'||(sh==='new'&&!st.lek[q.id])||(sh==='bad'&&st.lek[q.id]&&st.lek[q.id].l===0)))};
 const list=()=>{const R=filt();$('lList').innerHTML=R.slice(0,shown).map(q=>lekCard(q)).join('')||'<p class="note">Brak pytań dla tych filtrów.</p>';$('lMore').classList.toggle('hide',R.length<=shown);$('lMore').textContent=`Pokaż kolejne pytania (${R.length-shown} zostało)`};
 $('lFind').oninput=()=>{shown=15;list()};$('lMod').onchange=()=>{lk.mod=$('lMod').value;shown=15;list()};$('lShow').onchange=()=>{shown=15;list()};
 $('lMore').onclick=()=>{shown+=15;list()};$('lMix').onclick=()=>{order=shuffle(order.slice());shown=15;list()};
 $('lExam').onclick=()=>{const pool=ok.filter(q=>!$('lMod').value||q.m===$('lMod').value);if(!pool.length)return;lk={run:1,exam:1,mod:$('lMod').value,qs:shuffle(pool.slice()).slice(0,20),i:0,pick:null,score:0,t0:Date.now(),ans:[]};drawLekQ();scrollTo(0,0)};
 $('lList').onclick=e=>{const o=e.target.closest('[data-pick]');if(!o||e.target.closest('.ab,.tm,a,button'))return;const card=o.closest('.lcard');if(card.dataset.done)return;
  const q=ok.find(x=>x.id===card.dataset.id),pick=+o.dataset.pick,good=pick===q.a;
  st.lek[q.id]={l:good?1:0,n:((st.lek[q.id]||{}).n||0)+1,t:Date.now()};bump();save();
  card.outerHTML=lekCard(q,pick);const nc=$('lList').querySelector(`.lcard[data-id="${q.id}"]`);
  if(good){const b=nc.querySelector('.copts .ok');b.classList.add('ppop');burst(b)}else nc.querySelector('.copts .no').classList.add('shake');
  const D=ok.filter(q=>st.lek[q.id]),G=D.filter(q=>st.lek[q.id].l===1);$('lkDone').textContent=D.length;$('lkPct').textContent=(D.length?Math.round(G.length/D.length*100):0)+'%';$('lkBad').textContent=D.length-G.length};
 $('lList').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.pick!=null){e.preventDefault();e.target.click()}});
 list();
}
function lekCard(q,pick){const u=new Set(),r=st.lek[q.id],ans=pick!=null;
 return `<article class="lcard" data-id="${q.id}" ${ans?'data-done="1"':''}><div class="lmeta"><span>${lekSrcT(q)}</span><span class="lchip">${esc(q.m)}</span>${r&&!ans?`<span class="lprev ${r.l?'okc':'badc'}">ostatnio ${r.l?'✓ dobrze':'✗ źle'}</span>`:''}</div>
 <h3 class="lekq">${ab(q.q,u).replace(/\n/g,'<br>')}</h3>
 <div class="copts">${q.o.map((o,j)=>`<div ${ans?'':`role="button" tabindex="0" data-pick="${j}"`} data-x="${j}" class="${ans?(q.a===j?'ok':j===pick?'no':'dim'):''}"><span><b>${'ABCDE'[j]}.</b> ${ab(o,u)}</span>${ans&&q.a===j?'<i class="mk">✓</i>':ans&&j===pick?'<i class="mk">✗</i>':''}</div>`).join('')}</div>
 ${ans?`<div class="lekexp ${pick===q.a?'good':'bad'}" aria-live="polite"><b>${pick===q.a?'Dobrze!':'Prawidłowa odpowiedź: '+'ABCDE'[q.a]+'.'}</b> ${ab(lekE(q),u)} <button type="button" class="aiask" data-ai="Wyjaśnij mi dokładniej to pytanie: dlaczego prawidłowa jest ta odpowiedź, a pozostałe są błędne? Podaj też, jak to zapamiętać.">✦ Dopytaj asystenta</button></div>
 ${q.w?`<div class="dwarn"><b>Uwaga – aktualność</b>${ab(q.w,u)}</div>`:''}${q.u?`<p class="note">Pytanie niejednoznaczne – ${lekKey()} może przyjmować inną odpowiedź.</p>`:''}${!q.u&&!q.e&&!q.k?'<p class="note">Klucz niesprawdzony – odpowiedź pochodzi z bazy i nie ma jeszcze wyjaśnienia.</p>':''}
 ${PATH.includes(modOf(q.m))?`<a class="lnk lekgo" href="#nauka" data-gomod="${esc(modOf(q.m))}">📖 Przeczytaj w module „${esc(q.m)}” →</a>`:''}`:''}</article>`}
function burst(el){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=el.getBoundingClientRect(),c=['#ffd21f','#7fd1c8','#ff6b5b','#0b5258'];for(let i=0;i<14;i++){const d=document.createElement('i');d.className='lconf';const a=Math.random()*Math.PI*2,dist=40+Math.random()*50;d.style.cssText=`left:${r.left+30+Math.random()*40}px;top:${r.top+r.height/2}px;background:${c[i%4]};--x:${Math.cos(a)*dist}px;--y:${Math.sin(a)*dist-20}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),700)}}
function lekAnswerHTML(q,pick){const u=new Set();
 return `<div class="copts">${q.o.map((o,j)=>`<div class="${q.a===j?'ok':j===pick?'no':''}" data-x="${j}"><span><b>${'ABCDE'[j]}.</b> ${ab(o,u)}</span></div>`).join('')}</div>
 ${q.a==null?`<p class="note">${esc(q.e||'Odpowiedź w przygotowaniu.')}</p>`:`<div class="lekexp"><b>Odpowiedź ${'ABCDE'[q.a]}.</b> ${ab(lekE(q),u)}</div>`}
 ${q.w?`<div class="dwarn"><b>Uwaga – aktualność</b>${ab(q.w,u)}</div>`:''}${q.u?`<p class="note">Pytanie niejednoznaczne – ${lekKey()} może przyjmować inną odpowiedź.</p>`:''}${!q.u&&!q.e&&!q.k?'<p class="note">Klucz niesprawdzony – odpowiedź pochodzi z bazy i nie ma jeszcze wyjaśnienia.</p>':''}
 ${PATH.includes(modOf(q.m))?`<button class="lnk" data-gomod="${esc(modOf(q.m))}">Doczytaj w module „${esc(q.m)}” →</button>`:''}`}
function drawLekQ(){const v=$('v-lek'),q=lk.qs[lk.i],u=new Set();
 if(!q){const t=Math.round((Date.now()-lk.t0)/60000);const pct=Math.round(lk.score/lk.qs.length*100);
  v.innerHTML=`<div class="lekhead"><div><small>${lk.exam?'Egzamin':'Nauka'} zakończony</small><h2>${lk.score} z ${lk.qs.length} (${pct}%)</h2><p>${lk.exam?`Czas: ${t} min (na LEK-u to średnio 72 s na pytanie). Próg zdania LEK to 56%.`:''} ${pct>=56?'Dobry wynik.':'Wróć do błędnych pytań i doczytaj wskazane moduły.'}</p></div></div>
  ${lk.exam?`<h3 class="lekh3">Przegląd odpowiedzi</h3>${lk.ans.map(([qq,p])=>`<details class="lq"><summary><span class="lqs ${p===qq.a?'okc':'badc'}">${p===qq.a?'✓':'✗'}</span><span class="lqt">${esc(qq.q.length>150?qq.q.slice(0,150)+'…':qq.q)}</span></summary>${lekAnswerHTML(qq,p)}</details>`).join('')}`:''}
  <div class="row"><button class="pri" id="lAgain">Wróć do bazy pytań</button></div>`;$('lAgain').onclick=()=>{lk={mod:lk.mod};drawLek();scrollTo(0,0)};return}
 const show=!lk.exam&&lk.pick!=null;
 v.innerHTML=`<div class="lekrun"><div class="lekbar"><span>${lk.exam?'Egzamin':'Nauka'} · pytanie ${lk.i+1} z ${lk.qs.length}</span><span>${esc(q.m)}</span><button class="lnk" id="lQuit">Zakończ</button></div><div class="qprog"><i style="width:${lk.i/lk.qs.length*100}%"></i></div>
 <div class="cbox"><small class="note">${lekSrcT(q)} · <button type="button" class="lnk" data-report="pytanie|${esc(q.id)}" data-rl="${esc(q.q.slice(0,140))}">Zgłoś błąd</button></small><h3 class="lekq">${ab(q.q,u).replace(/\n/g,'<br>')}</h3>
 ${show?lekAnswerHTML(q,lk.pick):`<div class="copts">${q.o.map((o,j)=>`<div role="button" tabindex="0" data-lo="${j}"><span><b>${'ABCDE'[j]}.</b> ${ab(o,u)}</span></div>`).join('')}</div>`}
 ${show||lk.exam&&lk.pick!=null?`<div class="row"><button class="pri" id="lNext">${lk.i+1<lk.qs.length?'Następne pytanie →':'Wynik →'}</button></div>`:''}</div></div>`;
 v.querySelectorAll('[data-lo]').forEach(b=>b.onclick=ev=>{if(ev.target.closest('.ab,.tm'))return;if(lk.pick!=null)return;lk.pick=+b.dataset.lo;const good=lk.pick===q.a;if(good)lk.score++;st.lek[q.id]={l:good?1:0,n:((st.lek[q.id]||{}).n||0)+1,t:Date.now()};lk.ans.push([q,lk.pick]);bump();save();window.GAME&&GAME.ev('lek',{good});if(lk.exam){lk.i++;lk.pick=null}drawLekQ()});
 const n=$('lNext');if(n){n.onclick=()=>{lk.i++;lk.pick=null;drawLekQ();scrollTo(0,0)};n.focus()}
 $('lQuit').onclick=()=>{lk.qs=lk.qs.slice(0,lk.ans.length);lk.i=lk.qs.length;drawLekQ()};
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gomod]');if(b){e.preventDefault();lk=null;goStep(b.dataset.gomod,1);return}
 const l=e.target.closest('[data-lekmod]');if(l){e.preventDefault();lk={mod:l.dataset.lekmod};testMode='lek';if(location.hash==='#test')route();else location.hash='test';return}
 const t=e.target.closest('.tsw [data-tm]');if(t){testMode=t.dataset.tm;route()}});


/* ---------- kontekst dla asystenta AI ---------- */
let aiLek=null;document.addEventListener('pointerdown',e=>{const c=e.target.closest('.lcard');if(c)aiLek=c.dataset.id},true);
const VLAB={home:'wybór przedmiotu',start:'strona przedmiotu',nauka:'ścieżka nauki',fiszki:'fiszki',test:'testy',przypadki:'przypadki kliniczne',slownik:'słownik',wlasne:'własne fiszki'};
const clip=(t,n)=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n)+'…':t};
const ABC='ABCDE';
window.__aiCtx=()=>{const o={subject:S?S.name:'',view:VLAB[view]||view,label:'',text:'',unanswered:false};
 try{
 if(view==='nauka'&&curLesson){const L=LESSONS.find(l=>l.s===curLesson);o.label='Lekcja: '+curLesson;
  o.text=`Student czyta lekcję „${curLesson}”.\nWstęp: ${clip(L&&L.lead,400)}\nNajważniejsze punkty: ${L&&L.key?L.key.join(' | '):'—'}\nTreść lekcji (skrót): ${clip(L?L.c.map(([t,d])=>t+': '+d).join('\n'):'',3500)}`}
 else if(view==='fiszki'&&cur){o.label='Fiszka';o.text=`Student przerabia fiszkę z działu „${cur.s}”.\nPytanie: ${cur.q}\n`+(flipped?`Odpowiedź z fiszki (student już ją odkrył): ${cur.a}`:'Student jeszcze NIE odkrył odpowiedzi – nie zdradzaj jej, chyba że wprost poprosi.');o.unanswered=!flipped}
 else if(view==='test'&&testMode==='lek'){const d=LEKD[LEKSRC[S.id]];let q=null,pick=null,done=false;
  if(lk&&lk.qs&&lk.qs[lk.i]){q=lk.qs[lk.i];done=false}
  else if(d&&aiLek){q=d.q.find(x=>x.id===aiLek);const el=document.querySelector(`.lcard[data-id="${aiLek}"]`);done=!!(el&&el.dataset.done);const r=st.lek[aiLek];if(done&&r)pick=null}
  if(q){o.label='Pytanie '+lekSrcT(q);o.text=`Student rozwiązuje pytanie testowe (${lekSrcT(q)}, moduł: ${q.m}).\n${q.q}\n${q.o.map((x,j)=>ABC[j]+') '+x).join('\n')}\n`+(done?`Student już odpowiedział. Klucz: ${ABC[q.a]}.${q.e?' Wyjaśnienie w aplikacji: '+q.e:''}${q.w?' Uwaga: '+q.w:''}`:'Student jeszcze NIE zaznaczył odpowiedzi – nie podawaj klucza, daj wskazówkę, chyba że wprost poprosi o odpowiedź.');o.unanswered=!done}
  else{o.label='Baza pytań';o.text='Student przegląda bazę pytań testowych (nie wybrał jeszcze konkretnego pytania).'}}
 else if(view==='test'&&!$('qRun').classList.contains('hide')){const ch=[...$('qCh').children].map((x,j)=>ABC[j]+') '+x.textContent.trim());o.label='Test z fiszek';o.text=`Student rozwiązuje test modułowy.\nPytanie: ${$('qQ').textContent}\nOdpowiedzi:\n${ch.join('\n')}\n`+(answered?`Student już odpowiedział: ${$('qVer').textContent}`:'Student jeszcze NIE odpowiedział – nie zdradzaj odpowiedzi.');o.unanswered=!answered}
 else if(view==='przypadki'&&cc){const C=CASES.find(x=>x.id===cc.id);const st_=C&&C.steps[cc.i];if(C){o.label='Przypadek: '+C.title;o.text=`Student rozwiązuje przypadek kliniczny „${C.title}”.\nWstęp: ${C.intro}\n`+(st_?`Etap ${cc.i+1}: ${st_.t}\nPytanie: ${st_.q}\nOpcje: ${st_.o.map(x=>x[0]).join(' | ')}\n`+(cc.picked!=null?`Student wybrał: ${st_.o[cc.picked][0]} (${st_.o[cc.picked][1]?'poprawnie':'błędnie'}).`:'Student jeszcze nie wybrał – nie zdradzaj odpowiedzi.'):`Podsumowanie: ${C.sum}`);o.unanswered=!!st_&&cc.picked==null}}
 else if(view==='slownik'){o.label='Słownik';o.text=`Student przegląda słownik pojęć.${$('sQ').value?' Szuka: '+$('sQ').value:''}`}
 else{o.label=VLAB[view]||'';o.text=`Student jest w widoku: ${VLAB[view]||view}.`}
 }catch(e){}
 return o};

/* ---------- routing ---------- */
const VIEWS=['home','start','nauka','fiszki','test','przypadki','slownik','wlasne','odznaki','ekg','kurs'];let testMode='fiszki';let view='start';
function route(){
 let h=location.hash.slice(1);const hf=h;h=h.split('/')[0];if(h==='szukaj')h='slownik';if(h==='lek'){h='test';testMode='lek'}if(testMode==='lek'&&!LEKSRC[S.id])testMode='fiszki';
 view=VIEWS.includes(h)?h:window.KURS_PAGE?'kurs':'home';document.body.classList.toggle('onhome',view==='home');
 for(const v of VIEWS)$('v-'+v).classList.toggle('hide',v!==view);
 {const ek=view==='kurs'||view==='ekg',fs=document.querySelector('.fsub');if(fs)fs.innerHTML=ek?'Kurs EKG · treść napisana od zera dla Indukcji. ':'Indukcja · treści opracowane na podstawie <span id="footSrc">'+esc(S.src||'')+'</span>. '}
 for(const a of document.querySelectorAll('.nav a,.moremenu a'))(a.dataset.v||'').split(' ').includes(view)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');$('moreBtn').classList.toggle('cur',['przypadki','slownik','wlasne','odznaki','ekg'].includes(view));document.body.classList.toggle('onkurs',view==='kurs');closeMore();
 if(view==='odznaki'&&window.GAME){$('v-odznaki').innerHTML=GAME.badgesHTML();GAME.bindBadges()}if(view==='fiszki')window.GAME&&GAME.drawSess();else window.GAME&&GAME.leave();window.GAME&&GAME.hud();if(view==='kurs')window.KURS&&KURS.draw(hf);if(view==='ekg')window.EKG&&EKG.show(hf);else window.EKG&&EKG.hide();if(view==='home'){drawSubj();window.KMAP&&KMAP.show()}else window.KMAP&&KMAP.hide();if(view==='start')drawStart();if(view==='nauka')drawLearn();if(view==='fiszki'){drawChips();showCard()}if(view==='slownik')drawSearch();if(view==='przypadki')drawCases();if(view==='wlasne')drawOwn();if(view==='test'){for(const b of document.querySelectorAll('.tsw button'))b.setAttribute('aria-selected',String(b.dataset.tm===testMode));$('testFlash').classList.toggle('hide',testMode!=='fiszki');$('v-lek').classList.toggle('hide',testMode!=='lek');if(testMode==='lek')drawLek()}drawEditBar();
 if(view==='test'){drawChips();const n=active().length;$('qInfo').textContent=st.focus&&st.secs&&st.secs[0]===st.focus?`Test modułu „${st.focus}” – ${QN} pytań, zaliczenie od ${PASS}%.`:`Pytania z ${st.secs?selSecs().length+' wybranych działów':'wszystkich działów'} (${n}). Błędy trafiają do powtórek jako „trudne”.`}
}
addEventListener('hashchange',()=>{route();scrollTo(0,0)});
function closeMore(){$('moreMenu').classList.add('hide');$('moreBtn').setAttribute('aria-expanded','false')}
$('moreBtn').onclick=e=>{e.stopPropagation();const o=$('moreMenu').classList.toggle('hide');$('moreBtn').setAttribute('aria-expanded',String(!o));if(!o)$('moreMenu').querySelector('a').focus()};
document.addEventListener('click',e=>{if(!e.target.closest('.morew'))closeMore()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('moreMenu').classList.contains('hide')){closeMore();$('moreBtn').focus()}});
try{if(localStorage.getItem('ind-tap'))document.body.classList.add('tapped')}catch(e){}
$('moreMenu').addEventListener('click',e=>{const l=e.target.closest('a');if(!l)return;curLesson=null;cc=null;if(l.getAttribute('href')===location.hash){e.preventDefault();route();scrollTo(0,0)}});
document.querySelector('.nav').addEventListener('click',e=>{const l=e.target.closest('a');if(!l)return;curLesson=null;cc=null;if(l.getAttribute('href')===location.hash){e.preventDefault();route();scrollTo(0,0)}});

/* ---------- przedmioty ---------- */
function subjStats(id){const d=DECKS[id];if(!d)return {n:0,m:0,done:0,mods:SUBJ[id].PATH.length};let m=0,kn=0;for(const c of d.cards){const p=st.prog[c.k];if(p&&p.b>=4)m++;if(known(p))kn++}
 const done=SUBJ[id].PATH.filter(s=>{const p=st.path[s]||{};return p.read&&(p.test||0)>=PASS}).length;return {n:d.cards.length,m,kn,done,mods:SUBJ[id].PATH.length}}
function drawSubj(){
 {const sk=streak();$('stk').textContent=sk;$('stk').parentElement.classList.remove('hide');$('stkL').textContent=sk===1?'dzień':'dni'}
 if($('kHome')&&window.KURS)$('kHome').innerHTML=KURS.heroHTML();
 if($('gHome')){const nm=nextModule(),k=steps(nm),i=PATH.indexOf(nm),doneN=PATH.filter(x=>steps(x).done).length,started=Object.keys(st.path||{}).length||Object.keys(st.prog||{}).length;
  const what=k.step===1?'zacznij od tekstu':k.step===2?`fiszki ${k.x.seen}/${k.x.n}`:k.step===3?'test modułu':'powtórki';
  $('gHome').innerHTML=`<button type="button" class="hcont" id="hCont"><span class="ic">${icon(nm)}</span><span class="hcb"><small>${started?'Kontynuuj':'Zacznij'} · ${esc(S.name)}</small><b>${esc(nm)}</b><span class="hcm">Moduł ${i+1} z ${PATH.length} · ${what}</span><span class="sjp"><i style="width:${doneN/PATH.length*100}%"></i></span></span><span class="hcgo">${started?'Dalej':'Start'} <i aria-hidden="true">→</i></span></button>`;
  $('hCont').onclick=()=>goStep(nm,k.step===4?2:k.step)}
 $('subjPick').innerHTML=Object.values(SUBJ).map(x=>{const k=subjStats(x.id),on=x.id===S.id,pct=k.n?Math.round(k.kn/k.n*100):0;return `<button type="button" class="sj ${on?'on':''}" data-subj="${x.id}" aria-pressed="${on}"><span class="ic">${ART.svg(x.icon)}</span><span class="sjb"><b>${esc(x.name)}</b><small>${esc(x.sub)}</small><span class="sjrow"><span class="sjp"><i style="width:${pct}%"></i></span><em>${k.kn?pct+'%':k.mods+' modułów'}</em></span></span><span class="sjgo" aria-hidden="true">→</span></button>`}).join('')
  ;
}
function setSubject(id,keepView){
 if(!SUBJ[id])id='anest';
 if(S&&S.id!==id&&DECKS[S.id]){st.bySub[S.id]={secs:st.secs,focus:st.focus}}
 S=SUBJ[id];st.subj=id;
 ({PATH,LESSONS,NUMX,WINTRO,GLOSS,TERMS,CASES}=S);LESSON_FIGS=S.FIGS||{};
 const b=st.bySub[id]||{};st.secs=b.secs||null;st.focus=b.focus||null;
 const d=DECKS[id];sections=d?d.sections:[];base=d?effCards(id):[];lk=null;
 buildLinks();curLesson=null;cc=null;cur=null;recent=[];weak=false;
 // test rozpoczęty w innym przedmiocie nie może przejść do nowego
 if(!$('qRun').classList.contains('hide')||!$('qEnd').classList.contains('hide')){qs=[];$('qRun').classList.add('hide');$('qEnd').classList.add('hide');$('qSetup').classList.remove('hide')}
 document.documentElement.dataset.subject=id;
 {const k=(window.TRESCI||{}).kawa,e=$('kawa');if(e&&/^https:\/\/[^\s"<>]+$/.test(k||'')){e.href=k;e.hidden=false}}
 $('heroH').textContent=S.hero;$('subjName').textContent=S.name;$('footSrc').textContent=S.src;
 if(!window.KURS_PAGE)document.title='Indukcja – '+S.name.toLowerCase()+' w fiszkach';$('tmLek').textContent=lekLab();$('tmLek').hidden=!LEKSRC[S.id];
 save();if(!keepView)route();
}
document.addEventListener('click',e=>{const f=e.target.closest('#fRep,#qRep');if(!f)return;const c=f.id==='fRep'?cur:qs&&qs[qi];if(!c){e.stopImmediatePropagation();return}f.dataset.report=(f.id==='fRep'?'fiszka':'test')+'|'+S.id+'|'+(c.id||c.k);f.dataset.rl=String(c.q).slice(0,160)},true);
document.addEventListener('click',e=>{const b=e.target.closest('button[data-subj]');if(!b)return;e.preventDefault();const id=b.dataset.subj;closeModal();setSubject(id,true);if(location.hash!=='#start')location.hash='start';else route();scrollTo(0,0)});
$('subjBtn').onclick=()=>{$('mBody').innerHTML=`<div class="mhead"><div class="mic">${ART.svg(S.icon)}</div><div><small>Przedmiot</small><h2>Wybierz przedmiot</h2></div></div><p class="mlead">Każdy przedmiot ma własną ścieżkę nauki, fiszki, testy, przypadki kliniczne i słownik. Postęp zapisuje się osobno dla każdego.</p><div class="subjpick" style="margin-top:14px">${Object.values(SUBJ).map(x=>{const k=subjStats(x.id);return `<button type="button" class="sj ${x.id===S.id?'on':''}" data-subj="${x.id}"><span class="ic">${ART.svg(x.icon)}</span><span class="sjb"><b>${esc(x.name)}</b><small>${esc(x.sub)}</small><em>${k.n} fiszek · ${k.done}/${k.mods} modułów</em></span></button>`}).join('')}</div>`;$('modal').classList.remove('hide');document.body.style.overflow='hidden';$('mClose').focus()};

Promise.all(Object.values(SUBJ).map(x=>fetch(x.deck).then(r=>r.json()).then(d=>{DECKS[x.id]={sections:d.sections,cards:d.cards.map(c=>({s:c.s,q:c.q,a:c.a,k:hash(c.ok||c.q),id:c.id}))}}))).then(()=>{
 splitBig();
 $('cMode').value=st.cMode||'due';
 if(window.KMAP)KMAP.init({SUBJ,DECKS,esc,known,prog:()=>st.prog,
  enter:id=>{closeModal();setSubject(id,true);location.hash='start';scrollTo(0,0)},
  lesson:(id,m)=>{closeModal();setSubject(id,true);goStep(m,1);scrollTo(0,0)},
  cards:(id,m)=>{closeModal();setSubject(id,true);goStep(m,2);scrollTo(0,0)},
  def:(id,tm)=>{setSubject(id,true);openDef({tm})}},$('kmap'));
 if(window.GAME)GAME.init({st,save,SUBJ,DECKS,known,esc,today,dkey,streak,confetti,goStep,icon,steps,S:()=>S,redraw:()=>route(),
  doneIn:(sid,m)=>{const p=st.path[m]||{};if(!p.read||(p.test||0)<PASS)return false;const d=DECKS[sid];const cs=d?d.cards.filter(c=>c.s===m):[];return cs.every(c=>known(st.prog[c.k]))}});
 setSubject(st.subj);
}).catch(()=>{$('heroSub').textContent='Nie udało się wczytać talii. Odśwież stronę.'});
}
