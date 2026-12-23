/* Wygodne czytanie: ustawienia dla osób z dysleksją i ADHD, obrazki przy nagłówkach, linijka, czytanie na głos, tryb skupienia. */
(()=>{
const K='ind-czyt',D={font:'std',size:1,wide:0,bg:'std',ruler:0,calm:0,focus:0,pics:1,rate:1,voice:''};
let S;try{S=Object.assign({},D,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){S=Object.assign({},D)}
const H=document.documentElement;
function apply(){H.dataset.rdFont=S.font;H.dataset.rdSize=S.size;H.dataset.rdBg=S.bg;
 for(const k of ['wide','ruler','calm','focus','pics'])H.classList.toggle('rd-'+k,!!S[k]);
 try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}
 ruler.style.display=S.ruler?'block':'none';document.querySelectorAll('.rd-chunked').forEach(unchunk);if(S.focus)scan()}
/* ---------- obrazki: piktogram dobrany do treści nagłówka lub fiszki ---------- */
const PIC=[[/serc|ekg|wieńc|zawał|arytm|migotan|tętn|kardio/,'🫀'],[/płuc|oddech|wentyl|intubac|krtań|tchawic|astm|pneumo|duszn|tlen/,'🫁'],
 [/mózg|głow|neuro|świadom|śpiącz|padacz|drgawk|udar|czaszk/,'🧠'],[/depres|mani|schizo|psychoz|lęk|nastr|emocj|osobowo|urojen|halucyn|myślen|pamięć|spostrzeg|uwag/,'💭'],
 [/samobój|zgon|śmierć|zwłok|tanatolog|sekcj|stężen|plam/,'⚰️'],[/alkohol|etanol|upojen/,'🍺'],[/trucizn|toksy|zatruc|narkot|opioid|kokain|amfetamin|tlenek węgla/,'☠️'],
 [/lek|farmak|dawk|opioid|benzodiaz|antybiot|chemioterap|cytostat|przeciwdepres|neurolept/,'💊'],[/znieczul|anest|sedac|propofol|wziewn|zwiotcz|intubac/,'😴'],
 [/wkłucie|iniekc|wlew|płyn|infuz|kroplów|przetocz/,'💉'],[/krew|krwaw|krwotok|krzepn|hemoglob|anemi|niedokrwist/,'🩸'],[/kość|złaman|szkielet|kręgosł/,'🦴'],
 [/dna|genet|ojcost|gen\b|mutac|dziedzicz/,'🧬'],[/nowotw|rak|guz|onkolog|przerzut|chłoniak|białacz/,'🎗️'],[/radioter|napromien|promieniow|dawka gy/,'☢️'],
 [/postrzał|broń|pocisk|strzał/,'🎯'],[/ran|otarc|siniec|obrażen|uraz|cięt|kłut/,'🩹'],[/uduszen|powieszen|zadzierzg|dławien/,'🪢'],[/utonię|wod|nurk/,'💧'],
 [/pożar|oparzen|termicz|spalen/,'🔥'],[/hipoterm|wychłodz|zimn|odmroż/,'❄️'],[/prąd|elektr|piorun/,'⚡'],[/noworod|dzieck|dziec|pediatr|ciąż|poród|płod/,'👶'],
 [/prawo|kodeks|karn|sąd|biegł|opini|orzecz|ustaw/,'⚖️'],[/ucho|słuch|błona bęben|ucha/,'👂'],[/nos|zatok|węch/,'👃'],[/gardł|migdał|jama ustna|ślinian|głośn/,'👄'],
 [/oko|źrenic|wzrok/,'👁️'],[/gorączk|temperatur|termoreg/,'🌡️'],[/ból|analgez/,'🤕'],[/wstrząs|resuscyt|nzk|zatrzym|defibryl|rko/,'🚑'],
 [/nerk|mocz|diurez/,'🫘'],[/wątrob|żółtacz/,'🟤'],[/żołąd|jelit|wymiot|aspirac/,'🍽️'],[/bakteri|zakaż|sepsa|infekc/,'🦠'],
 [/badani|diagnost|ocena|skala|kryteri|rozpozn/,'🔍'],[/mikrosk|histolog|komórk/,'🔬'],[/czas|godzin|minut|okres|kiedy/,'⏱️'],
 [/monitor|pomiar|ciśnien|saturac|kapnograf/,'📈'],[/powikł|ryzyk|niebezpiecz|przeciwwskaz|ostrzeż/,'⚠️'],[/wywiad|rozmow|pacjent/,'🗣️']];
const pic=t=>{t=(t||'').toLowerCase();for(const [r,e] of PIC)if(r.test(t))return e;return ''};
function decorate(root){
 root.querySelectorAll('.para>h3:not([data-pic]),.kbody h3:not([data-pic]),.lkey>h2:not([data-pic]),.dbody h4:not([data-pic])').forEach(h=>{h.dataset.pic=1;const e=h.closest('.lkey')?'⭐':pic(h.textContent);if(e)h.insertAdjacentHTML('afterbegin',`<span class="rdpic" aria-hidden="true">${e}</span>`)});
 for(const id of ['fArt','bArt']){const a=document.getElementById(id);if(a&&!a.children.length){const e=pic(((document.getElementById('fQ')||{}).textContent||'')+' '+((document.getElementById('fSec')||{}).textContent||''));if(e)a.innerHTML=`<span class="rdbig" aria-hidden="true">${e}</span>`}}
 root.querySelectorAll('article.reading:not([data-tts]),.kbody:not([data-tts])').forEach(a=>{a.dataset.tts=1;a.insertAdjacentHTML('afterbegin',`<div class="rdbar"><button type="button" class="rdtts" aria-label="Czytaj ten tekst na głos">🔊 Czytaj na głos</button><button type="button" class="rdfoc" aria-pressed="${!!S.focus}">🎯 Po kawałku</button></div>`)});
 if(S.focus)scan()}
/* ---------- instalacja jako aplikacja ---------- */
let bip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e});
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const ios=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)&&!/crios|fxios/i.test(navigator.userAgent);
const instHTML=()=>standalone()||!(bip||ios())?'':`<h3>Aplikacja na telefonie</h3><button type="button" class="rdopt" id="appBtn">📲 ${bip?'Zainstaluj Indukcję':'Jak dodać do ekranu?'}</button>`;
function instBind(){const b=document.getElementById('appBtn');if(b)b.onclick=async()=>{if(bip){bip.prompt();await bip.userChoice;bip=null;b.remove()}else alert('Na iPhonie: dotknij przycisku Udostępnij (kwadrat ze strzałką) na dole Safari, potem „Do ekranu początkowego”. Indukcja pojawi się jako aplikacja z ikoną.')}}
/* ---------- tryb skupienia: tekst po jednym fragmencie ---------- */
function scan(){document.querySelectorAll('article.reading:not(.rd-chunked),.kbody:not(.rd-chunked)').forEach(chunk)}
function chunk(a){const parts=[...a.children].filter(x=>!x.classList.contains('rdbar')&&x.tagName!=='H2');if(parts.length<3)return;
 const g=[];let c=[];for(const x of parts){if((x.matches('section.para,h3')&&c.length)||c.length>=3){g.push(c);c=[]}c.push(x)}if(c.length)g.push(c);if(g.length<2)return;
 a.classList.add('rd-chunked');let i=0;const nav=document.createElement('div');nav.className='rdnav';a.appendChild(nav);
 const show=()=>{g.forEach((grp,j)=>grp.forEach(x=>x.classList.toggle('rd-hid',j!==i)));nav.innerHTML=`<span class="rdprog"><i style="width:${(i+1)/g.length*100}%"></i></span><small>Fragment ${i+1} z ${g.length}</small><div class="row">${i?'<button type="button" class="sec" data-rd="-1">← Wstecz</button>':''}${i<g.length-1?'<button type="button" class="pri" data-rd="1">Dalej →</button>':'<span class="rddone">Koniec tekstu ✓</span>'}</div>`;
  nav.querySelectorAll('[data-rd]').forEach(b=>b.onclick=()=>{i+=+b.dataset.rd;show();a.scrollIntoView({block:'start',behavior:S.calm?'auto':'smooth'})})};
 a._rdShow=show;show()}
function unchunk(a){a.classList.remove('rd-chunked');a.querySelectorAll('.rd-hid').forEach(x=>x.classList.remove('rd-hid'));const n=a.querySelector('.rdnav');if(n)n.remove()}
/* ---------- czytanie na głos (mowa wbudowana w przeglądarkę) ---------- */
let speaking=null;
// najprzyjemniejsze polskie głosy na górze: neuronowe (Edge, Android), Google, rozszerzone Apple
function voices(){const ss=window.speechSynthesis;if(!ss)return [];
 const sc=v=>(/natural|neural|online/i.test(v.name)?50:0)+(/google/i.test(v.name)?30:0)+(/premium|enhanced|rozszerz|ulepsz/i.test(v.name)?40:0)+(/zofia|agnieszka|zosia|ewa|marek|krzysztof/i.test(v.name)?8:0)-(/espeak|compact/i.test(v.name)?60:0)+(v.localService?0:5);
 return ss.getVoices().filter(v=>/^pl/i.test(v.lang)).sort((a,b)=>sc(b)-sc(a))}
const pick=()=>{const L=voices();return L.find(v=>v.name===S.voice)||L[0]};
function utt(t){const u=new SpeechSynthesisUtterance(t),v=pick();u.lang='pl-PL';if(v)u.voice=v;u.rate=S.rate*.95;u.pitch=1;return u}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{const v=document.getElementById('rdVoice');if(v&&!v.options.length)panel()};
let cps=13,gotB=false,tm=null;// znaki na sekundę – dopasowuje się do głosu; gotB: głos sam podaje słowa
function say(a,btn){const ss=window.speechSynthesis;if(!ss){alert('Ta przeglądarka nie umie czytać na głos.');return}
 const stop=()=>{clearInterval(tm);word(null);document.querySelectorAll('.rd-now').forEach(x=>x.classList.remove('rd-now'))};
 if(speaking===a){ss.cancel();speaking=null;stop();btn.textContent='🔊 Czytaj na głos';return}ss.cancel();stop();
 const vis=[...a.querySelectorAll('h2,h3,h4,p,li,td,th,.kn,.kbox')].filter(x=>!x.closest('.rd-hid,.rdbar,.rdnav,details:not([open]),button')&&x.offsetParent!==null&&x.textContent.trim());
 document.querySelectorAll('.rdtts').forEach(b=>b.textContent='🔊 Czytaj na głos');speaking=a;btn.textContent='⏹ Zatrzymaj';
 // zdanie po zdaniu: krótsze wypowiedzi, a słowo da się śledzić nawet gdy głos nie podaje pozycji
 const Q=[];vis.forEach(el=>{const f=el.textContent,re=/[^.!?…]+[.!?…]*\s*/g;let m;while((m=re.exec(f))){if(m[0].trim())Q.push([el,m.index,m[0]])}});
 Q.forEach(([el,base,t],k)=>{const u=utt(t),W=[...t.matchAll(/[^\s.,;:!?()„”"–-]+/g)];let t0=0,bs=false;
  u.onstart=()=>{if(!el.classList.contains('rd-now')){document.querySelectorAll('.rd-now').forEach(x=>x.classList.remove('rd-now'));el.classList.add('rd-now');
    const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-20)el.scrollIntoView({block:'center',behavior:S.calm?'auto':'smooth'})}
   t0=performance.now();clearInterval(tm);if(W[0])word(el,base+W[0].index,W[0][0].length);else mark(el);
   if(!gotB)tm=setInterval(()=>{if(bs)return;const c=(performance.now()-t0)/1000*cps;let w=W[0];for(const x of W){if(x.index<=c)w=x;else break}if(w)word(el,base+w.index,w[0].length)},90)};
  u.onboundary=e=>{if(e.name&&e.name!=='word')return;bs=gotB=true;clearInterval(tm);word(el,base+e.charIndex,e.charLength)};
  u.onend=()=>{clearInterval(tm);const d=(performance.now()-t0)/1000;if(!bs&&d>.8&&t.length>20)cps=cps*.6+t.length/d*.4;
   if(k===Q.length-1){stop();speaking=null;btn.textContent='🔊 Czytaj na głos'}};ss.speak(u)})}
// śledzenie słowa: zaznaczenie bieżącego słowa (CSS Custom Highlight – bez zmian w treści strony)
const HL=window.CSS&&CSS.highlights&&window.Highlight;
const mk=document.createElement('div');mk.className='rdmark';mk.setAttribute('aria-hidden','true');mk.innerHTML='<i></i><i></i><i></i>';
function mark(el,r){if(!el){mk.remove();return}if(!mk.isConnected)document.body.appendChild(mk);r=r||el.getClientRects()[0]||el.getBoundingClientRect();
 const box=(el.closest('[data-tts]')||el).getBoundingClientRect();mk.style.top=(r.top+scrollY+r.height/2-11)+'px';mk.style.left=Math.max(4,box.left+scrollX-34)+'px'}
function word(el,off,n){mark(el);if(!HL)return;if(!el){CSS.highlights.delete('rdword');return}
 if(!n){const m=el.textContent.slice(off).match(/^[^\s.,;:!?()„”"]+/);n=m?m[0].length:0}if(!n)return;
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let pos=0,sN,sO,eN,eO,x;
 while((x=w.nextNode())){const L=x.data.length;if(sN==null&&off<pos+L){sN=x;sO=off-pos}if(sN!=null&&off+n<=pos+L){eN=x;eO=off+n-pos;break}pos+=L}
 if(!sN||!eN)return;const r=new Range();r.setStart(sN,sO);r.setEnd(eN,eO);CSS.highlights.set('rdword',new Highlight(r));mark(el,r.getClientRects()[0]);H.classList.add('rd-words')}
document.addEventListener('click',e=>{const t=e.target.closest('.rdtts');if(t){say(t.closest('[data-tts]'),t);return}
 const f=e.target.closest('.rdfoc');if(f){S.focus=S.focus?0:1;apply();document.querySelectorAll('.rdfoc').forEach(b=>b.setAttribute('aria-pressed',!!S.focus))}});
addEventListener('hashchange',()=>{if(window.speechSynthesis)speechSynthesis.cancel();speaking=null;word(null)});
/* ---------- linijka do czytania ---------- */
const ruler=document.createElement('div');ruler.className='rdruler';ruler.setAttribute('aria-hidden','true');
addEventListener('pointermove',e=>{if(S.ruler)ruler.style.top=(e.clientY-22)+'px'},{passive:true});
addEventListener('pointerdown',e=>{if(S.ruler)ruler.style.top=(e.clientY-22)+'px'},{passive:true});
/* ---------- panel ustawień ---------- */
const opt=(k,v,l)=>`<button type="button" class="rdopt" data-k="${k}" data-v="${v}" aria-pressed="${String(S[k])===String(v)}">${l}</button>`;
const tog=(k,l,d)=>`<label class="rdtog"><input type="checkbox" data-t="${k}" ${S[k]?'checked':''}><span><b>${l}</b><small>${d}</small></span></label>`;
function panel(){const mb=document.getElementById('mBody');
 mb.innerHTML=`<div class="mhead"><div><small>Dla osób z dysleksją, ADHD i każdego, kto czyta zmęczony</small><h2 id="mTitle">Wygodne czytanie</h2></div></div>
 <div class="rdset"><h3>Czcionka</h3><div class="row">${opt('font','std','Standardowa')}${opt('font','atk','<span style="font-family:Atk">Atkinson – bardzo czytelna</span>')}${opt('font','od','<span style="font-family:OpenDys">OpenDyslexic</span>')}</div>
 <h3>Wielkość tekstu</h3><div class="row">${opt('size',1,'A')}${opt('size',2,'<span style="font-size:1.15em">A</span>')}${opt('size',3,'<span style="font-size:1.3em">A</span>')}${opt('size',4,'<span style="font-size:1.45em">A</span>')}</div>
 <h3>Tło</h3><div class="row">${opt('bg','std','Białe')}${opt('bg','cream','<span style="background:#fbf3dc;padding:2px 8px;border-radius:6px">Kremowe</span>')}${opt('bg','blue','<span style="background:#e6f0fb;padding:2px 8px;border-radius:6px">Błękitne</span>')}</div>
 <h3>Pomoc w czytaniu</h3>
 ${tog('wide','Większe odstępy','więcej miejsca między literami, słowami i wierszami')}
 ${tog('pics','Obrazki przy tekście','piktogram przy każdym nagłówku i fiszce')}
 ${tog('focus','Tekst po kawałku','lekcja w krótkich fragmentach z przyciskiem „Dalej” – łatwiej się skupić')}
 ${tog('ruler','Linijka do czytania','jasny pasek prowadzi wzrok za kursorem lub palcem')}
 ${tog('calm','Spokojny ekran','bez animacji i migających efektów')}
 <h3>Czytanie na głos</h3><div class="row">${opt('rate',0.8,'Wolno')}${opt('rate',1,'Normalnie')}${opt('rate',1.2,'Szybciej')}</div>
 ${voices().length?`<div class="row rdvoice"><label>Głos <select id="rdVoice">${voices().map((v,i)=>`<option value="${v.name.replace(/"/g,'&quot;')}" ${v===pick()?'selected':''}>${v.name.replace(/</g,'&lt;')}${i?'':' ★ polecany'}</option>`).join('')}</select></label><button type="button" class="sec" id="rdHear">▶ Posłuchaj</button></div>`:'<p class="note">Twoja przeglądarka nie ma jeszcze polskiego głosu – najładniej brzmią Edge („Zofia/Marek – Natural”) i Chrome („Google polski”).</p>'}
 ${instHTML()}
 <p class="note">Przycisk 🔊 jest nad każdą lekcją. Ustawienia zapisują się na tym urządzeniu.</p>
 <div class="row"><button type="button" class="sec" id="rdReset">Przywróć domyślne</button><button type="button" class="pri" id="rdOk">Gotowe</button></div></div>`;
 document.getElementById('modal').classList.remove('hide');document.body.style.overflow='hidden';
 mb.querySelectorAll('.rdopt').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S[k]=isNaN(+b.dataset.v)?b.dataset.v:+b.dataset.v;apply();mb.querySelectorAll(`.rdopt[data-k="${k}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b))});
 mb.querySelectorAll('[data-t]').forEach(c=>c.onchange=()=>{S[c.dataset.t]=c.checked?1:0;apply()});
 const vs=document.getElementById('rdVoice');if(vs)vs.onchange=()=>{S.voice=vs.value;apply()};
 const hr=document.getElementById('rdHear');if(hr)hr.onclick=()=>{speechSynthesis.cancel();speechSynthesis.speak(utt('Cześć! Tak brzmię, gdy czytam Ci lekcję. Fala P to pobudzenie przedsionków.'))};
 instBind();document.getElementById('rdReset').onclick=()=>{S=Object.assign({},D);apply();panel()};
 document.getElementById('rdOk').onclick=()=>{document.getElementById('modal').classList.add('hide');document.body.style.overflow=''}}
function boot(){document.body.appendChild(ruler);const a=document.getElementById('acct');
 if(a&&!document.getElementById('rdBtn')){a.insertAdjacentHTML('beforebegin','<button type="button" id="rdBtn" class="rdbtn" aria-label="Wygodne czytanie: czcionka, odstępy, obrazki, czytanie na głos" title="Wygodne czytanie">Aa</button>');document.getElementById('rdBtn').onclick=panel}
 apply();decorate(document);let q=0;new MutationObserver(()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;decorate(document)})}}).observe(document.querySelector('main')||document.body,{childList:true,subtree:true})}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
window.CZYT={panel,pic};
})();
