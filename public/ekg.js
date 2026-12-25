/* Indukcja – kurs EKG: generator zapisów do lekcji i quizów oraz okno z sercem 3D (serce-ekg.html).
   Model dydaktyczny: sygnał w odprowadzeniu = rzut wektora serca (dipola) na oś odprowadzenia. */
window.EKG=(()=>{
const $=id=>document.getElementById(id);
/* ---------- wektory ---------- */
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const g=(x,s)=>Math.exp(-(x*x)/(2*s*s));
/* układ: x – lewa strona pacjenta, y – w górę, z – do przodu */
/* ---------- elektrody i odprowadzenia ---------- */
const TOR={cx:-0.1,cz:-0.35,rx:2.05,rz:1.32,y0:-2.5,y1:2.1};
const onChest=(deg,y)=>{const a=deg*Math.PI/180;return [TOR.cx+TOR.rx*Math.sin(a),y,TOR.cz+TOR.rz*Math.cos(a)]};
const EL={
 RA:{p:[-2.25,1.95,-0.3],c:'#e5484d',t:'RA – prawe ramię (czerwona)'},
 LA:{p:[2.25,1.95,-0.3],c:'#f5c400',t:'LA – lewe ramię (żółta)'},
 LL:{p:[1.15,-2.75,-0.3],c:'#2fa34f',t:'LL – lewa noga (zielona)'},
 RL:{p:[-1.15,-2.75,-0.3],c:'#222',t:'RL – prawa noga (czarna, uziemienie)'},
 V1:{p:onChest(-13,0.62),c:'#e5484d',t:'V1 – 4. międzyżebrze przy prawym brzegu mostka'},
 V2:{p:onChest(13,0.62),c:'#f5c400',t:'V2 – 4. międzyżebrze przy lewym brzegu mostka'},
 V3:{p:onChest(32,0.33),c:'#2fa34f',t:'V3 – w połowie między V2 a V4'},
 V4:{p:onChest(50,0.05),c:'#8a5a2b',t:'V4 – 5. międzyżebrze w linii środkowo-obojczykowej'},
 V5:{p:onChest(72,0.05),c:'#222',t:'V5 – linia pachowa przednia, poziom V4'},
 V6:{p:onChest(96,0.05),c:'#8b5cf6',t:'V6 – linia pachowa środkowa, poziom V4'}};
const fr=deg=>{const a=deg*Math.PI/180;return [Math.cos(a),-Math.sin(a),0]};
const LEADS=[
 ['I',fr(0),'RA','LA','Dwubiegunowe: biegun ujemny RA, dodatni LA. Patrzy na serce z lewej strony (0°) – ściana boczna.'],
 ['II',fr(60),'RA','LL','Dwubiegunowe: RA (−) → LL (+), oś +60°. Najlepiej widać w nim załamek P i rytm – biegnie zgodnie z prawidłowym przewodzeniem.'],
 ['III',fr(120),'LA','LL','Dwubiegunowe: LA (−) → LL (+), oś +120°. Ściana dolna.'],
 ['aVR',fr(-150),'C','RA','Wzmocnione jednobiegunowe: od środka (centralny punkt Wilsona) do RA, oś −150°. Patrzy „od góry z prawej”, więc prawidłowo wszystko jest w nim ujemne.'],
 ['aVL',fr(-30),'C','LA','Wzmocnione jednobiegunowe: do LA, oś −30°. Wysoka ściana boczna.'],
 ['aVF',fr(90),'C','LL','Wzmocnione jednobiegunowe: do LL, oś +90°. Ściana dolna.'],
 ...['V1','V2','V3','V4','V5','V6'].map((k,i)=>[k,nrm(EL[k].p),'C',k,['Patrzy na prawą komorę i przegrodę.','Przegroda.','Przegroda i ściana przednia.','Ściana przednia, okolica koniuszka.','Ściana boczna.','Ściana boczna lewej komory.'][i]+' Biegun ujemny to centralny punkt Wilsona (średnia z RA, LA, LL).'])];

LEADS.forEach((l,i)=>l.g=i<6?0.62:1.4);
/* ---------- wzorce pobudzeń komór ---------- */
const V=(a,b,c)=>nrm([a,b,c]);
const KIND={
 N:{dur:92,lobes:[[16,7,V(-0.35,0.05,0.8),0.28],[46,11,V(0.72,-0.5,-0.32),1.65],[74,9,V(0.05,0.6,-0.8),0.45]],T:[290,52,V(0.62,-0.58,0.18),0.36]},
 LBBB:{dur:150,lobes:[[28,16,V(0.6,-0.1,-0.4),0.8],[82,24,V(0.75,-0.28,-0.6),1.9],[124,13,V(0.4,0.3,-0.6),0.45]],T:[320,60,V(-0.6,0.25,0.6),0.42]},
 RBBB:{dur:132,lobes:[[16,7,V(-0.35,0.05,0.8),0.28],[46,11,V(0.72,-0.5,-0.32),1.5],[74,9,V(0.05,0.6,-0.8),0.35],[110,14,V(-0.65,0.1,0.72),0.8]],T:[300,55,V(0.55,-0.5,-0.55),0.3]},
 LVH:{dur:100,lobes:[[16,7,V(-0.35,0.05,0.8),0.3],[50,13,V(0.6,-0.45,-0.6),2.9],[80,9,V(0.05,0.6,-0.8),0.5]],T:[300,55,V(-0.55,0.4,0.6),0.32],ST:[V(-0.6,0.4,0.5),0.12]},
 RVH:{dur:96,lobes:[[16,7,V(-0.3,0.0,0.8),0.3],[48,12,V(-0.45,-0.65,0.6),1.5],[76,9,V(0.4,0.2,-0.7),0.5]],T:[300,55,V(0.3,-0.6,-0.6),0.3]},
 K:{dur:108,lobes:[[18,8,V(-0.35,0.05,0.8),0.26],[52,13,V(0.72,-0.5,-0.32),1.45],[84,10,V(0.05,0.6,-0.8),0.4]],T:[255,26,V(0.5,-0.5,0.7),1.05]},
 WPW:{dur:128,lobes:[[16,16,V(0.62,-0.45,0.3),0.42],[62,11,V(0.72,-0.5,-0.32),1.6],[92,9,V(0.05,0.6,-0.8),0.4]],T:[320,55,V(-0.3,0.3,0.1),0.2]},
 VT:{dur:165,lobes:[[42,22,V(-0.3,-0.7,-0.65),1.9],[104,20,V(0.4,0.6,0.35),0.65]],T:[310,60,V(0.3,0.65,0.6),0.6]},
 STA:{dur:92,lobes:[[16,7,V(-0.35,0.05,0.8),0.28],[46,11,V(0.72,-0.5,-0.32),1.5],[74,9,V(0.05,0.6,-0.8),0.4]],T:[280,55,V(0.25,-0.3,0.92),0.75],ST:[V(0.1,-0.05,1),0.34]},
 STI:{dur:92,lobes:[[16,7,V(-0.35,0.05,0.8),0.28],[46,11,V(0.72,-0.5,-0.32),1.5],[74,9,V(0.05,0.6,-0.8),0.4]],T:[285,55,V(-0.15,-1,0.1),0.6],ST:[V(-0.2,-1,0.05),0.3]}};
/* ---------- rytmy i patologie ---------- */
const PAT=[
 ['N','Rytm zatokowy prawidłowy','Każde pobudzenie zaczyna się w węźle zatokowym: załamek P przed każdym QRS, odstęp PR 120–200 ms, QRS < 120 ms, rytm 60–100/min.','Wektor przedsionków kieruje się w lewo i w dół, więc P jest dodatnie w I, II i aVF, a ujemne w aVR. Wektor komór (QRS) biegnie w lewo, w dół i do tyłu: R rośnie od V1 do V5–V6.'],
 ['TACH','Tachykardia zatokowa','Rytm zatokowy > 100/min – gorączka, ból, odwodnienie, krwawienie, lęk, nadczynność tarczycy.','Kształt P, QRS i T jest prawidłowy, skracają się odstępy między pobudzeniami, a razem z nimi także odstęp QT.'],
 ['BRAD','Bradykardia zatokowa','Rytm zatokowy < 60/min – sportowcy, sen, β-blokery, hipotermia, niedoczynność tarczycy, wzrost ciśnienia śródczaszkowego.','Wektory są prawidłowe, wydłużają się przerwy między pobudzeniami.'],
 ['AF','Migotanie przedsionków','Chaotyczna aktywność wielu ognisk w przedsionkach (350–600/min). Węzeł AV przepuszcza bodźce przypadkowo.','Brak jednego wektora przedsionków – zamiast P drobne fale f (najlepiej widoczne w V1). Odstępy RR są całkowicie niemiarowe, QRS zwykle wąskie.'],
 ['AFL','Trzepotanie przedsionków','Fala pobudzenia krąży wokół zastawki trójdzielnej ok. 300 razy na minutę; zwykle co druga fala przechodzi do komór (ok. 150/min).','Wektor przedsionków obraca się wciąż w tę samą stronę, a w typowym trzepotaniu biegnie w górę – stąd ujemne „zęby piły” w II, III i aVF.'],
 ['AVB1','Blok AV I stopnia','Opóźnione przewodzenie przez węzeł AV, ale każde P przechodzi do komór.','PR > 200 ms i stały. Wektory P i QRS są prawidłowe – zmienia się tylko czas między nimi.'],
 ['W','Blok AV II stopnia – Wenckebach','Przewodzenie w węźle AV męczy się z każdym pobudzeniem, aż jedno P nie przejdzie.','PR wydłuża się z każdym cyklem, potem P bez QRS i cykl zaczyna się od nowa.'],
 ['M2','Blok AV II stopnia – Mobitz II','Nagłe, nieprzewidywalne zablokowanie pobudzenia poniżej węzła AV (pęczek Hisa, odnogi). Ryzyko bloku całkowitego – wskazanie do stymulatora.','PR jest stały, a niektóre P nagle nie dają QRS.'],
 ['AVB3','Blok AV III stopnia (całkowity)','Żadne pobudzenie z przedsionków nie dociera do komór. Komory pobudza wolny rytm zastępczy.','Załamki P i zespoły QRS biegną niezależnie (rozkojarzenie). Rytm zastępczy z komór ma szeroki QRS i częstość 20–40/min.'],
 ['LBBB','Blok lewej odnogi pęczka Hisa','Lewa komora pobudza się okrężną drogą przez mięsień z prawej strony – wolno.','Przegroda pobudza się od prawej do lewej (znika q w V6). Szeroki wektor kieruje się w lewo i do tyłu: QS lub rS w V1, szerokie, zazębione R w I, aVL, V5–V6. ST i T są przeciwne do QRS.'],
 ['RBBB','Blok prawej odnogi pęczka Hisa','Prawa komora pobudza się z opóźnieniem, przez mięsień z lewej strony.','Początek QRS jest prawidłowy, ale na końcu pojawia się dodatkowy wektor w prawo i do przodu: rsR′ („uszy królika”) w V1–V2 oraz szerokie S w I i V6.'],
 ['STA','STEMI ściany przedniej','Zamknięcie gałęzi przedniej zstępującej. Niedokrwiona ściana przednia tworzy prąd uszkodzenia.','Prąd uszkodzenia daje wektor odcinka ST skierowany do przodu – ST unosi się w V1–V4, a T staje się wysokie (ostre).'],
 ['STI','STEMI ściany dolnej','Zamknięcie zwykle prawej tętnicy wieńcowej. Uszkodzenie ściany dolnej.','Wektor ST skierowany w dół: uniesienie ST w II, III i aVF (zwykle najwyższe w III) i lustrzane obniżenie w aVL i I.'],
 ['LVH','Przerost lewej komory','Gruba ściana lewej komory, np. w nadciśnieniu lub zwężeniu aortalnym.','Większa masa daje dłuższy wektor w lewo i do tyłu: głębokie S w V1–V2 i wysokie R w V5–V6 (Sokolow-Lyon ≥ 35 mm). Do tego obniżenie ST i ujemne T w V5–V6 (przeciążenie).'],
 ['RVH','Przerost prawej komory','Gruba ściana prawej komory – nadciśnienie płucne, przewlekła choroba płuc, wady serca.','Wektor QRS obraca się w prawo i do przodu: odchylenie osi w prawo, wysokie R w V1, głębokie S w V5–V6.'],
 ['K','Hiperkaliemia','Wysokie stężenie potasu przyspiesza repolaryzację i zwalnia przewodzenie.','Wysokie, wąskie, „namiotowe” załamki T. Przy dalszym wzroście K⁺ spłaszcza się P i poszerza QRS – grozi migotaniem komór.'],
 ['WPW','Zespół WPW','Dodatkowa droga przewodzenia omija węzeł AV i pobudza część komory przedwcześnie.','Krótkie PR (< 120 ms) i fala delta – powolny początek QRS z obszaru pobudzonego wcześniej. QRS jest poszerzony.'],
 ['PVC','Pobudzenia przedwczesne komorowe','Ognisko w komorze wyzwala pobudzenie przed czasem.','Pobudzenie zaczyna się w mięśniu, nie w układzie przewodzącym, więc wektor biegnie nietypowo i wolno: szeroki, dziwny QRS bez P, T przeciwne do QRS, potem przerwa wyrównawcza.'],
 ['VT','Częstoskurcz komorowy','Szybki rytm (> 100/min) z ogniska lub pętli w komorze. Stan zagrożenia życia.','Szerokie QRS (> 120 ms) o jednakowym, nietypowym kształcie. Przedsionki pracują niezależnie.'],
 ['VF','Migotanie komór','Chaotyczna aktywność komór – brak skutecznego skurczu, zatrzymanie krążenia. Defibrylacja!','Brak jednego wektora – w każdej chwili kieruje się gdzie indziej. Zapis to nieregularna fala bez QRS.']];
const PD={};PAT.forEach(p=>PD[p[0]]=p);
function build(key,ax){const B=[];let atr=null,L=9000,k='N',hr=72;
 const sinus=(hr,kind,pr=160)=>{const rr=60000/hr;for(let t=60;t<L-500;t+=rr)B.push({p:t,q:t+pr,k:kind})};
 if(key==='N'||key==='AX')sinus(72,'N');
 else if(key==='TACH')sinus(125,'N',140);else if(key==='BRAD')sinus(46,'N',170);
 else if(['LBBB','RBBB','LVH','RVH','STA','STI','K'].includes(key))sinus(70,key);
 else if(key==='WPW'){const rr=60000/72;for(let t=60;t<L-500;t+=rr)B.push({p:t,q:t+96,k:'WPW'})}
 else if(key==='AVB1')sinus(66,'N',320);
 else if(key==='W'){let t=60,i=0;const prs=[170,260,330,null];while(t<L-500){const pr=prs[i%4];B.push({p:t,q:pr?t+pr:null,k:'N'});t+=760;i++}}
 else if(key==='M2'){let t=60,i=0;while(t<L-500){B.push({p:t,q:i%3===2?null:t+170,k:'N'});t+=760;i++}}
 else if(key==='AVB3'){for(let t=60;t<L-300;t+=640)B.push({p:t,q:null,k:'N'});for(let t=400;t<L-500;t+=1530)B.push({p:null,q:t,k:'ESC'})}
 else if(key==='PVC'){const rr=60000/70;let t=60,i=0;while(t<L-600){if(i%4===3){B.push({p:null,q:t-rr*0.3,k:'PVC'})}else B.push({p:t,q:t+160,k:'N'});t+=rr;i++}}
 else if(key==='VT'){for(let t=100;t<L-400;t+=360)B.push({p:null,q:t,k:'VT'});for(let t=40;t<L-300;t+=820)B.push({p:t,q:null,k:'N'})}
 else if(key==='AF'){let t=150;const r=mulberry(7);while(t<L-500){B.push({p:null,q:t,k:'N'});t+=420+r()*520}
  const ph=[0,1.3,2.1,0.7];atr=t=>{const s=0.07*Math.sin(t*0.042+ph[0])+0.05*Math.sin(t*0.037+ph[1])+0.04*Math.sin(t*0.051+ph[2]);return mul(V(-0.25,-0.35,0.9),s)}}
 else if(key==='AFL'){for(let t=180;t<L-500;t+=400)B.push({p:null,q:t,k:'N'});atr=t=>{const x=(t%200)/200;const s=x<0.7?-0.5*(x/0.7):-0.5+0.5*((x-0.7)/0.3);return mul(V(0.1,0.9,0.3),-(s+0.25)*0.5)}}
 else if(key==='VF'){const r=mulberry(3),c=[0,1,2,3].map(()=>[V(r()-0.5,r()-0.5,r()-0.5),0.024+r()*0.012,r()*6]);atr=null;
  return {B:[],L,key,vf:t=>c.reduce((a,[d,f,p],i)=>add(a,mul(d,0.55*Math.sin(t*f+p+Math.sin(t*0.0013*(i+1))*2))),[0,0,0])}}
 return {B,L,key,atr,ax}}
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const PV=V(0.55,-0.75,0.25);
function kindOf(R,k){if(R.key==='AX'&&k==='N'){const a=R.ax*Math.PI/180,m=nrm([Math.cos(a),-Math.sin(a),-0.32]);const o=KIND.N;return Object.assign({},o,{lobes:o.lobes.map((x,i)=>i===1?[x[0],x[1],m,x[3]]:x),T:[o.T[0],o.T[1],nrm([Math.cos(a),-Math.sin(a),0.18]),o.T[3]]})}return KIND[k]}
function H(R,t){if(R.vf)return R.vf(t);let h=[0,0,0];
 for(const b of R.B){
  if(b.p!=null){const d=t-b.p;if(d>-80&&d<200){const pa=R.key==='K'?0.04:0.16;h=add(h,mul(PV,pa*g(d-48,20)))}}
  if(b.q!=null){const d=t-b.q;if(d>-60&&d<700){const K=kindOf(R,b.k);for(const [tc,s,v,a] of K.lobes)h=add(h,mul(v,a*g(d-tc,s)));
   const [tt,ts,tv,ta]=K.T;h=add(h,mul(tv,ta*g(d-tt,ts)));
   if(K.ST&&d>K.dur-10&&d<tt+40){const e=Math.min(1,(d-K.dur+10)/30)*Math.min(1,(tt+40-d)/70);h=add(h,mul(K.ST[0],K.ST[1]*e))}}}}
 if(R.atr)h=add(h,R.atr(t));return h}
/* Statyczny zapis do quizów kursu: wybrane odprowadzenia, 25 mm/s, 10 mm/mV */
function sigOf(key){const R=build(key,45);return EKGW.sig(R.B,{L:R.L,step:2,atr:key==='AF'?'af':key==='AFL'?'fl':null,vf:key==='VF'})}
const SC={};
function drawStatic(c,key,leads=['I','II','III','aVF','V1','V5'],ms=5000){const S=SC[key]||(SC[key]=sigOf(key)),dpr=Math.min(2,devicePixelRatio||1),W=c.clientWidth||600;if(W<560)ms=Math.min(ms,3600);const pad=34,gn=key==='LVH'?5:10,mm=(W-pad-6)/(ms/40);
 let hi=0,lo=0;for(const n of leads){const s=S[n];if(!s)continue;for(let i=300;i<300+ms/2;i++){if(s[i]>hi)hi=s[i];if(s[i]<lo)lo=s[i]}}
 const top=Math.min(hi,3)*gn*mm+8,rh=Math.max(64,Math.min(gn===5?260:220,top+Math.min(-lo,3)*gn*mm+10)),H0=leads.length*rh;
 c.width=W*dpr;c.height=H0*dpr;c.style.height=H0+'px';const x=c.getContext('2d');x.scale(dpr,dpr);x.fillStyle='#fff';x.fillRect(0,0,W,H0);
 for(let i=0;i*mm<=W;i++){x.strokeStyle=i%5?'#fbe3e3':'#f4b9b9';x.lineWidth=i%5?0.5:0.9;x.beginPath();x.moveTo(pad+i*mm,0);x.lineTo(pad+i*mm,H0);x.stroke()}
 for(let j=0;j*mm<=H0;j++){x.strokeStyle=j%5?'#fbe3e3':'#f4b9b9';x.lineWidth=j%5?0.5:0.9;x.beginPath();x.moveTo(pad,j*mm);x.lineTo(W,j*mm);x.stroke()}
 leads.forEach((n,r)=>{const s=S[n];if(!s)return;const y0=r*rh+Math.min(top,rh-12);x.fillStyle='#555';x.font='700 12px system-ui,sans-serif';x.fillText(n,4,r*rh+16);if(gn!==10&&!r){x.font='600 11px system-ui,sans-serif';x.fillStyle='#b4232a';x.fillText('cecha 5 mm/mV – mierzone mm × 2',pad+4,r*rh+13)}
  x.save();x.beginPath();x.rect(0,r*rh,W,rh);x.clip();x.strokeStyle='#222';x.lineWidth=1.2;x.lineJoin='round';x.beginPath();for(let t=600,f=true;t<=600+ms;t+=4){const v=s[t/2|0];const px=pad+(t-600)/40*mm,py=y0-v*gn*mm;f?x.moveTo(px,py):x.lineTo(px,py);f=false}x.stroke();x.restore()})}

/* Serce 3D, patologie i gra: osobny dokument w ramce, wczytywany dopiero po wejściu do widoku. */
const NOWE={N:'sin',TACH:'tach',BRAD:'brad',AF:'af',AFL:'fl',AVB1:'av1',W:'wen',M2:'mob',AVB3:'av3',LBBB:'lbbb',RBBB:'rbbb',STA:'ste_a',STI:'ste_i',LVH:'lvh',RVH:'rvh',K:'hk',WPW:'wpw',PVC:'pvc',VT:'vt',VF:'vf'};
const WER='202612250400';let fr_=null;
// hash widoku: #ekg, #ekg/pat, #ekg/pat-av1, #ekg/przed, #ekg/os, #ekg/gra
function show(h){const v=$('v-ekg');if(!v)return;if(fr_)try{fr_.contentWindow.__pause=false}catch(x){}const c='#'+((h||'').split('/')[1]||'serce');
 if(fr_)fr_.contentWindow.location.replace(fr_.src.split('#')[0]+c); // pełny adres: sam #hash liczyłby się względem strony nadrzędnej
 else{v.innerHTML='<div class="wrap" style="padding-top:18px;padding-bottom:30px"><p class="note" role="status" id="ekLoad">Wczytuję serce…</p></div>';fr_=document.createElement('iframe');fr_.title='Serce 3D, patologie i gra';fr_.style.cssText='display:block;width:100%;height:640px;border:0';fr_.onload=()=>{const l=$('ekLoad');if(l)l.remove()};fr_.src='serce-ekg.html?v='+WER+c;v.firstChild.append(fr_)}
 if(window.KURS_PAGE)document.querySelectorAll('.nav a[data-ek]').forEach(a=>c.slice(1).split('-')[0]===a.dataset.ek||a.dataset.ek==='serce'&&/^#(os|przed|wektor)$/.test(c)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
function hide(){if(fr_)try{fr_.contentWindow.__pause=true}catch(x){}}
// zakładka laboratorium z lekcji -> część hasha
const lab=(t,p)=>p&&p!=='N'?'pat-'+NOWE[p]:({os:'os',przed:'przed'})[t]||'wektor';
// w lekcjach kursu: po cichu pobierz serce na zapas (nie przy oszczędzaniu danych ani wolnym łączu)
let pf=0;function prefetch(){const c=navigator.connection||{};if(pf||fr_||c.saveData||/2g|3g/.test(c.effectiveType||''))return;pf=1;const n=Math.min(screen.width,screen.height)<820||(navigator.deviceMemory||8)<=4?1024:2048;
 (window.requestIdleCallback||setTimeout)(()=>['serce-ekg.html?v='+WER,'serce-dane.js?v='+WER,'serce-kolor-'+n+'.webp','serce-normal-'+n+'.webp'].forEach(h=>{const l=document.createElement('link');l.rel='prefetch';l.href=h;document.head.appendChild(l)}),{timeout:4000})}
return {show,hide,drawStatic,PD,lab,prefetch,sigOf};
})();
