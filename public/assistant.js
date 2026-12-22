/* Asystent AI Indukcji: rozmowa tekstowa i głosowa (Claude na koncie użytkownika) */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* bezpieczny, minimalny markdown: najpierw escape, potem pogrubienia, listy, akapity */
function md(t){const lines=esc(t).split('\n');let h='',ul=false,ol=false;const inl=x=>x.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s).,;:!?]|$)/g,'$1<i>$2</i>');
 const close=()=>{if(ul){h+='</ul>';ul=false}if(ol){h+='</ol>';ol=false}};
 for(const raw of lines){const l=raw.trim();let m;
  if(!l){close();continue}
  if(m=l.match(/^[-•*]\s+(.*)/)){if(ol)close();if(!ul){h+='<ul>';ul=true}h+=`<li>${inl(m[1])}</li>`;continue}
  if(m=l.match(/^\d+[.)]\s+(.*)/)){if(ul)close();if(!ol){h+='<ol>';ol=true}h+=`<li>${inl(m[1])}</li>`;continue}
  close();h+=`<p>${inl(l.replace(/^#+\s*/,''))}</p>`}
 close();return h}
const plain=t=>String(t).replace(/\*\*/g,'').replace(/^#+\s*/gm,'').replace(/^[-•*]\s+/gm,'').replace(/\n{2,}/g,'\n');

const RULES=voice=>`Jesteś „Asystentem Indukcji” – cierpliwym, rzeczowym korepetytorem dla polskiego studenta medycyny, który uczy się w aplikacji z fiszkami, lekcjami, testami i przypadkami klinicznymi.
Zasady:
- Odpowiadaj po polsku, precyzyjnie i zgodnie z aktualną wiedzą medyczną oraz wytycznymi (polskimi i międzynarodowymi). Gdy wytyczne się różnią albo nie masz pewności – powiedz to wprost.
- Gdy student jest w trakcie pytania i jeszcze nie odpowiedział, NIE zdradzaj odpowiedzi od razu: daj wskazówkę albo pytanie naprowadzające. Podaj odpowiedź dopiero, gdy wprost o nią poprosi.
- Wyjaśniaj mechanizmy („dlaczego”), a nie tylko fakty; dodawaj krótki sposób na zapamiętanie, gdy to pomaga.
- Gdy student poprosi o quiz, zadawaj jedno pytanie naraz i czekaj na odpowiedź.
- To pomoc w nauce, a nie porada kliniczna dla konkretnego pacjenta.
${voice?'- Rozmowa odbywa się GŁOSEM: odpowiadaj krótko (2–5 zdań), naturalnie, bez list, symboli, nawiasów i skrótów, które źle brzmią czytane na głos.':'- Pisz zwięźle: zwykle 3–8 zdań albo krótka lista. Formatowanie: akapity, listy zaczynane od „- ”, pogrubienie **tak**. Bez tabel i nagłówków.'}`;

let sample=null,dict=null,tts=null,lim=null;
let turns=[];try{turns=JSON.parse(sessionStorage.getItem('indukcja-ai')||'[]')}catch(e){}
const keep=()=>{try{sessionStorage.setItem('indukcja-ai',JSON.stringify(turns.slice(-30)))}catch(e){}};
let busy=false,ctl=null,voice=false,speakOn=false,web=false,listening=false,base='';

const ui=document.createElement('div');
ui.innerHTML=`<button type="button" id="aiFab" class="aifab hide" aria-haspopup="dialog" aria-controls="aiPanel"><span aria-hidden="true">✦</span><span class="aitx">Asystent</span></button>
<section id="aiPanel" class="aipanel hide" role="dialog" aria-label="Asystent AI">
 <header class="aihead"><div><b>Asystent Indukcji</b><small id="aiCtx">widzi to, nad czym pracujesz</small></div>
  <div class="aitools"><button type="button" id="aiSpk" class="aitg hide" aria-pressed="false" title="Czytaj odpowiedzi na głos">🔊</button><button type="button" id="aiClr" class="aitg" title="Nowa rozmowa">↺</button><button type="button" id="aiX" class="aitg" aria-label="Zamknij">✕</button></div></header>
 <div id="aiLog" class="ailog" aria-live="polite"></div>
 <div id="aiChips" class="aichips"></div>
 <form id="aiForm" class="aiform">
  <div class="aiopts"><label class="aisw hide" id="aiVoiceL"><input type="checkbox" id="aiVoice"> rozmowa głosowa</label><label class="aisw hide" id="aiWebL"><input type="checkbox" id="aiWeb"> sprawdź w źródłach</label></div>
  <div class="airow"><textarea id="aiIn" rows="2" placeholder="Zapytaj o to, nad czym pracujesz…" aria-label="Wiadomość do asystenta"></textarea>
   <button type="button" id="aiMic" class="aimic hide" aria-pressed="false" title="Mów zamiast pisać">🎤</button>
   <button type="submit" id="aiSend" class="pri">Wyślij</button><button type="button" id="aiStop" class="sec hide">Stop</button></div>
  <p class="aifoot">Odpowiada Claude na Twoim koncie (zużywa Twój limit). Materiał edukacyjny – w razie wątpliwości sprawdzaj w wytycznych.</p>
 </form>
</section>`;
document.body.append(...ui.children);

const CHIPS=un=>un?['Daj mi wskazówkę','Jak się za to zabrać?','Wyjaśnij pojęcia z pytania','Podaj odpowiedź z wyjaśnieniem']:['Wyjaśnij mi to prościej','Jak to zapamiętać?','Zrób mi szybki quiz z tego tematu','Jakie są najczęstsze pułapki na egzaminie?'];
function ctxNow(){return (window.__aiCtx&&window.__aiCtx())||{subject:'',label:'',text:'',unanswered:false}}
function drawChips(){const c=ctxNow();$('aiCtx').textContent=c.label?`widzi: ${c.label}${c.subject?' · '+c.subject:''}`:(c.subject?'przedmiot: '+c.subject:'widzi to, nad czym pracujesz');$('aiChips').innerHTML=CHIPS(c.unanswered).map(t=>`<button type="button" class="aichip">${esc(t)}</button>`).join('')}
function bubble(role,html,cls=''){const d=document.createElement('div');d.className='aimsg '+(role==='user'?'me':'ai')+' '+cls;d.innerHTML=html;$('aiLog').append(d);$('aiLog').scrollTop=$('aiLog').scrollHeight;return d}
function redraw(){$('aiLog').innerHTML='';if(!turns.length)bubble('ai','<p>Cześć! Widzę, nad czym pracujesz – fiszkę, pytanie testowe, lekcję albo przypadek. Pytaj śmiało, piórem albo głosem. Jeśli jesteś w trakcie pytania, najpierw podpowiem, a odpowiedź zdradzę dopiero na prośbę.</p>','hello');for(const t of turns){const b=bubble(t.role,t.role==='user'?`<p>${esc(t.content)}</p>`:md(t.content));if(t.src)b.insertAdjacentHTML('beforeend',srcHTML(t.src))}}
const srcHTML=src=>src&&src.length?`<div class="aisrc"><small>Źródła:</small>${src.filter(s=>/^https?:\/\//.test(s.url)).slice(0,6).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title||s.url)}</a>`).join('')}</div>`:'';
const ERR={not_granted:'Asystent jest wyłączony – nie zezwolono tej stronie na korzystanie z Claude.',sampling_disabled:'Claude nie jest dostępny na tym koncie.',rate_limited:'Za dużo zapytań albo wyczerpany limit – spróbuj za chwilę.',session_expired:'Sesja wygasła – zaloguj się ponownie.',refused:'Claude nie odpowiedział na to pytanie – spróbuj je sformułować inaczej.',prompt_too_large:'Rozmowa jest za długa – zacznij nową (↺).'};

async function send(text){text=String(text||'').trim();if(!text||busy||!sample)return;
 busy=true;$('aiSend').classList.add('hide');$('aiStop').classList.remove('hide');
 const c=ctxNow();turns.push({role:'user',content:text});keep();bubble('user',`<p>${esc(text)}</p>`);$('aiIn').value='';base='';
 const out=bubble('ai','<p class="aith">Myślę…</p>');ctl=new AbortController();
 const lead=RULES(voice)+`\n\nPrzedmiot: ${c.subject||'—'}. Widok: ${c.view||'—'}.\nCo student ma teraz na ekranie:\n${c.text||'—'}`;
 const hist=turns.slice(-14).map(t=>({role:t.role,content:t.content}));
 const opts={cache:false,signal:ctl.signal,onText:({text})=>{out.innerHTML=md(text);$('aiLog').scrollTop=$('aiLog').scrollHeight}};
 if(web&&lim&&lim.webSearch)opts.webSearch=true;
 try{const r=await sample([{role:'user',content:lead},...hist],opts);
  out.innerHTML=md(r.text);if(r.sources&&r.sources.length)out.insertAdjacentHTML('beforeend',srcHTML(r.sources));if(r.truncated)out.insertAdjacentHTML('beforeend','<p class="note">Odpowiedź ucięta – poproś o kontynuację.</p>');$('aiLog').scrollTop=$('aiLog').scrollHeight;
  turns.push({role:'assistant',content:r.text,src:r.sources||null});keep();
  if((voice||speakOn)&&tts)say(r.text);
 }catch(e){const code=e&&e.code;
  if(code==='cancelled'){out.innerHTML=e.text?md(e.text)+'<p class="note">Zatrzymano.</p>':'<p class="note">Zatrzymano.</p>';if(e.text){turns.push({role:'assistant',content:e.text});keep()}}
  else{out.innerHTML=(e&&e.text?md(e.text):'')+`<p class="note bad">${esc(ERR[code]||'Coś poszło nie tak. Spróbuj ponownie.')}</p>`;
   if(code==='not_granted'||code==='sampling_disabled'){$('aiForm').querySelectorAll('textarea,button').forEach(b=>b.disabled=true)}
   turns.pop();keep()}}
 busy=false;$('aiSend').classList.remove('hide');$('aiStop').classList.add('hide');drawChips()}

async function say(text){try{await tts.speak(plain(text).slice(0,1990),{language:'pl'})}catch(e){}}

function open(prefill){$('aiPanel').classList.remove('hide');$('aiFab').setAttribute('aria-expanded','true');document.body.classList.add('aiopen');drawChips();if(!$('aiLog').children.length)redraw();if(prefill)send(prefill);else setTimeout(()=>$('aiIn').focus(),50)}
function close(){$('aiPanel').classList.add('hide');$('aiFab').setAttribute('aria-expanded','false');document.body.classList.remove('aiopen');if(ctl&&busy){}}
$('aiFab').onclick=()=>$('aiPanel').classList.contains('hide')?open():close();
$('aiX').onclick=close;
$('aiClr').onclick=()=>{if(busy)return;turns=[];keep();redraw();drawChips()};
$('aiStop').onclick=()=>{ctl&&ctl.abort();tts&&tts.stop&&tts.stop()};
$('aiForm').addEventListener('submit',e=>{e.preventDefault();send($('aiIn').value)});
$('aiIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send($('aiIn').value)}});
$('aiChips').addEventListener('click',e=>{const b=e.target.closest('.aichip');if(b)send(b.textContent)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ai]');if(!b||!sample)return;e.preventDefault();e.stopPropagation();open(b.dataset.ai)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('aiPanel').classList.contains('hide')&&$('modal').classList.contains('hide'))close()});
addEventListener('hashchange',()=>{if(!$('aiPanel').classList.contains('hide'))drawChips()});
document.addEventListener('click',e=>{if(!$('aiPanel').classList.contains('hide')&&!e.target.closest('#aiPanel'))setTimeout(drawChips,0)});
$('aiSpk').onclick=()=>{speakOn=!speakOn;$('aiSpk').setAttribute('aria-pressed',String(speakOn));if(!speakOn&&tts)tts.stop()};
$('aiVoice').onchange=e=>{voice=e.target.checked;if(voice){speakOn=true;$('aiSpk').setAttribute('aria-pressed','true')}};
$('aiWeb').onchange=e=>{web=e.target.checked};

/* dyktowanie: start() musi paść bezpośrednio w kliknięciu */
$('aiMic').onclick=()=>{if(!dict)return;
 if(listening){dict.stop().catch(()=>{});return}
 if(tts&&tts.stop)tts.stop();
 base=$('aiIn').value?$('aiIn').value.replace(/\s*$/,' '):'';
 dict.start().catch(e=>{if(e&&e.code==='not_granted'){$('aiMic').classList.add('hide');$('aiVoiceL').classList.add('hide')}})};

(async()=>{
 try{sample=await window.claude?.use?.('sample')}catch(e){}
 if(!sample)return;
 $('aiFab').classList.remove('hide');document.body.classList.add('hasai');
 try{lim=await sample.limits()}catch(e){}
 if(lim&&lim.webSearch)$('aiWebL').classList.remove('hide');
 try{dict=await window.claude?.use?.('dictation')}catch(e){}
 if(dict){$('aiMic').classList.remove('hide');$('aiVoiceL').classList.remove('hide');
  dict.onPartial(({text})=>{$('aiIn').value=base+text});
  dict.onFinal(({text})=>{base=(base+text).replace(/\s*$/,' ');$('aiIn').value=base});
  dict.onState(({state})=>{const was=listening;listening=state==='listening';$('aiMic').setAttribute('aria-pressed',String(listening));$('aiMic').classList.toggle('on',listening);$('aiIn').placeholder=listening?'Słucham… kliknij 🎤, gdy skończysz':'Zapytaj o to, nad czym pracujesz…';
   if(was&&!listening&&voice&&$('aiIn').value.trim())send($('aiIn').value)})}
 try{tts=await window.claude?.use?.('tts')}catch(e){}
 if(tts){$('aiSpk').classList.remove('hide');tts.onState&&tts.onState(({state})=>{$('aiSpk').classList.toggle('on',state==='speaking')})}
})();
}
