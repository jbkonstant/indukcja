/* Indukcja – interaktywny kurs EKG: obracane serce 3D, elektrody, odprowadzenia i patologie.
   Model dydaktyczny: sygnał w odprowadzeniu = rzut wektora serca (dipola) na oś odprowadzenia. */
window.EKG=(()=>{
const $=id=>document.getElementById(id);
/* ---------- wektory ---------- */
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const g=(x,s)=>Math.exp(-(x*x)/(2*s*s));
/* układ: x – lewa strona pacjenta, y – w górę, z – do przodu */
const AP=nrm([0.55,-0.62,0.48]);                 // kierunek koniuszka
const UP=mul(AP,-1);
const RVD=nrm(sub([-0.75,0,0.6],mul(AP,dot([-0.75,0,0.6],AP)))); // strona prawej komory
const E3=cross(UP,RVD);
const HS=0.95;                                   // skala serca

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
/* ---------- siatka serca ---------- */
const tris=[],verts=[];
function vtx(p,o){const v=Object.assign({p},o);verts.push(v);return v}
function grid(f,nu,nv,o){const G=[];for(let i=0;i<=nu;i++){G[i]=[];for(let j=0;j<=nv;j++)G[i][j]=vtx(...f(i/nu,j/nv))}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=G[i][j],b=G[i+1][j],c=G[i+1][j+1],d=G[i][j+1];tris.push({v:[a,b,c],o},{v:[a,c,d],o})}}
// komory
grid((u,v)=>{const th=0.08+u*(Math.PI-0.08),ph=v*2*Math.PI,cx=Math.cos(ph),sz=Math.sin(ph);
 const side=cx;let r=Math.sin(th)*(0.62+0.3*(Math.cos(th)+1)/2);if(side>0)r*=1+0.14*side;
 const yl=Math.cos(th)*1.12-0.05;const p=add(add(mul(UP,yl*HS),mul(RVD,cx*r*HS)),mul(E3,sz*r*HS*0.9));
 return [p,{reg:'v',side,lev:(Math.cos(th)+1)/2}]},22,34,'v');
// przedsionki
const RAc=add(add(mul(UP,1.2*HS),mul(RVD,0.48*HS)),[0,0.05,-0.28]),LAc=add(add(mul(UP,1.15*HS),mul(RVD,-0.42*HS)),[0,0.08,-0.5]);
const SA=add(RAc,[-0.08,0.34*HS*1.2,0.05]);
function sphere(c,r,tag){grid((u,v)=>{const th=u*Math.PI,ph=v*2*Math.PI;return [add(c,[r*Math.sin(th)*Math.cos(ph),r*Math.cos(th)*0.9,r*Math.sin(th)*Math.sin(ph)]),{reg:'a',side:tag}]},12,18,'a')}
sphere(RAc,0.44*HS,1);sphere(LAc,0.4*HS,-1);
let dmax=0;for(const v of verts)if(v.reg==='a'){v.da=len(sub(v.p,SA));dmax=Math.max(dmax,v.da)}for(const v of verts)if(v.reg==='a')v.da/=dmax;
// układ bodźcoprzewodzący
const AVN=add(mul(UP,0.95*HS),mul(RVD,0.12*HS)),HIS=add(mul(UP,0.72*HS),mul(RVD,0.05*HS));
const bb=(sd)=>Array.from({length:7},(_,i)=>{const t=0.6-i*0.27;return add(add(mul(UP,t*HS),mul(RVD,sd*HS)),mul(E3,0.02))});
const RBB=bb(0.22),LBB=bb(-0.18);
const PURK=[[-0.5,0.55],[-0.3,-0.75],[0.0,0.0],[0.35,-0.6],[0.45,0.6]].map(([a,b])=>[LBB[5],add(add(mul(UP,a*HS),mul(RVD,(b>0?-0.55:-0.45)*HS)),mul(E3,b*0.55*HS))]).concat([[RBB[5],add(add(mul(UP,-0.2*HS),mul(RVD,0.62*HS)),mul(E3,0.3*HS))],[RBB[4],add(add(mul(UP,0.1*HS),mul(RVD,0.66*HS)),mul(E3,-0.3*HS))]]);

/* ---------- wzorce pobudzeń komór ---------- */
const V=(a,b,c)=>nrm([a,b,c]);
const KIND={
 N:{dur:92,lobes:[[16,7,V(-0.35,0.05,0.8),0.28],[46,11,V(0.72,-0.5,-0.32),1.65],[74,9,V(0.05,0.6,-0.8),0.45]],T:[290,52,V(0.62,-0.58,0.18),0.36]},
 LBBB:{dur:150,lobes:[[28,16,V(0.6,-0.1,-0.4),0.8],[82,24,V(0.75,-0.28,-0.6),1.9],[124,13,V(0.4,0.3,-0.6),0.45]],T:[320,60,V(-0.6,0.25,0.6),0.42]},
 RBBB:{dur:132,lobes:[[16,7,V(-0.35,0.05,0.8),0.28],[46,11,V(0.72,-0.5,-0.32),1.5],[74,9,V(0.05,0.6,-0.8),0.35],[110,14,V(-0.65,0.1,0.72),0.8]],T:[300,55,V(0.55,-0.5,-0.55),0.3]},
 LVH:{dur:100,lobes:[[16,7,V(-0.35,0.05,0.8),0.3],[50,13,V(0.6,-0.45,-0.6),2.9],[80,9,V(0.05,0.6,-0.8),0.5]],T:[300,55,V(-0.55,0.4,0.6),0.32]},
 RVH:{dur:96,lobes:[[16,7,V(-0.3,0.0,0.8),0.3],[48,12,V(-0.45,-0.65,0.6),1.5],[76,9,V(0.4,0.2,-0.7),0.5]],T:[300,55,V(0.3,-0.6,-0.6),0.3]},
 K:{dur:108,lobes:[[18,8,V(-0.35,0.05,0.8),0.26],[52,13,V(0.72,-0.5,-0.32),1.45],[84,10,V(0.05,0.6,-0.8),0.4]],T:[255,26,V(0.5,-0.5,0.7),1.05]},
 WPW:{dur:128,lobes:[[16,16,V(0.62,-0.45,0.3),0.42],[62,11,V(0.72,-0.5,-0.32),1.6],[92,9,V(0.05,0.6,-0.8),0.4]],T:[320,55,V(-0.3,0.3,0.1),0.2]},
 VT:{dur:165,lobes:[[42,22,V(-0.3,-0.7,-0.65),1.9],[104,20,V(0.4,0.6,0.35),0.65]],T:[310,60,V(0.3,0.65,0.6),0.6]},
 STA:{dur:92,lobes:[[16,7,V(-0.35,0.05,0.8),0.28],[46,11,V(0.72,-0.5,-0.32),1.5],[74,9,V(0.05,0.6,-0.8),0.4]],T:[280,55,V(0.25,-0.3,0.92),0.75],ST:[V(0.1,-0.05,1),0.34]},
 STI:{dur:92,lobes:[[16,7,V(-0.35,0.05,0.8),0.28],[46,11,V(0.72,-0.5,-0.32),1.5],[74,9,V(0.05,0.6,-0.8),0.4]],T:[285,55,V(-0.15,-1,0.1),0.6],ST:[V(-0.2,-1,0.05),0.3]}};
function vAct(v,k){const s=v.side,l=v.lev;
 if(k==='LBBB')return 12+34*l+(s<0?62+40*-s:8*s);
 if(k==='RBBB')return 10+38*l+(s>0?50+42*s:20*-s);
 if(k==='WPW'){const n=12+40*l+(s<0?20*-s:10*s),d=Math.hypot(1-l,(s+1)/2);return Math.min(n+24,4+95*d)}
 if(k==='VT'){const d=Math.hypot(l-0.25,(s+0.8)/1.4);return 4+120*d}
 return 8+40*l+(s<0?22*-s:12*s)}

/* ---------- rytmy i patologie ---------- */
const PAT=[
 ['N','Rytm zatokowy prawidłowy','Każde pobudzenie zaczyna się w węźle zatokowym: załamek P przed każdym QRS, odstęp PR 120–200 ms, QRS < 120 ms, rytm 60–100/min.','Wektor przedsionków kieruje się w lewo i w dół, więc P jest dodatnie w I, II i aVF, a ujemne w aVR. Wektor komór (QRS) biegnie w lewo, w dół i do tyłu: R rośnie od V1 do V5–V6.'],
 ['TACH','Tachykardia zatokowa','Rytm zatokowy > 100/min – gorączka, ból, odwodnienie, krwawienie, lęk, nadczynność tarczycy.','Kształt P, QRS i T jest prawidłowy, skracają się tylko odstępy między pobudzeniami.'],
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
 else if(key==='AVB3'){for(let t=60;t<L-300;t+=640)B.push({p:t,q:null,k:'N'});for(let t=400;t<L-500;t+=1600)B.push({p:null,q:t,k:'VT'})}
 else if(key==='PVC'){const rr=60000/70;let t=60,i=0;while(t<L-600){if(i%4===3){B.push({p:null,q:t-rr*0.45,k:'VT'});t+=rr*0.6}else B.push({p:t,q:t+160,k:'N'});t+=rr;i++}}
 else if(key==='VT'){for(let t=100;t<L-400;t+=350)B.push({p:null,q:t,k:'VT'});for(let t=40;t<L-300;t+=820)B.push({p:t,q:null,k:'N'})}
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
function state(R,t){let a=null,v=null;for(const b of R.B){if(b.p!=null&&b.p<=t&&(!a||b.p>a.p))a=b;if(b.q!=null&&b.q<=t&&(!v||b.q>v.q))v=b}return {ta:a?t-a.p:1e9,tv:v?t-v.q:1e9,k:v?v.k:'N',tq:v?v.q:0}}

/* ---------- widok ---------- */
let root,cv,cx,sc,sx,R,raf=0,on=false,T=0,last=0,speed=1,play=true,yaw=-0.35,pitch=0.12,zoom=1.15,drag=null,lead='II',opt={con:true,vec:true,tor:true},tab='serce',trail=[];
const TABS=[['serce','Przewodzenie'],['konczyny','Elektrody kończynowe'],['przed','Elektrody przedsercowe'],['os','Wektor i oś'],['pat','Patologie'],['quiz','Rozpoznaj']];
const TXT={
 serce:`<h3>Skąd bierze się zapis EKG</h3><p>Serce pobudza się po kolei. Bodziec powstaje w <b>węźle zatokowym</b>, rozchodzi się po przedsionkach (<b>załamek P</b>), zwalnia w <b>węźle przedsionkowo-komorowym</b> (odcinek PR), a potem błyskawicznie biegnie <b>pęczkiem Hisa, odnogami i włóknami Purkinjego</b> do komór (<b>zespół QRS</b>). Powrót komórek do spoczynku to <b>załamek T</b>.</p><p>W każdej chwili pobudzona i niepobudzona część serca tworzą razem jeden <b>wektor</b> (żółta strzałka). Elektrody nie widzą serca – „widzą” tylko ten wektor.</p><ul class="ekl"><li><b>P</b> ≤ 120 ms – przedsionki</li><li><b>PR</b> 120–200 ms – przejście przez węzeł AV</li><li><b>QRS</b> &lt; 120 ms – komory</li><li><b>QT</b> zależy od rytmu (QTc &lt; ok. 450 ms)</li></ul><p class="ekn">Zwolnij animację i obracaj serce: kolor pokazuje, która część jest właśnie pobudzona.</p>`,
 konczyny:`<h3>Elektrody kończynowe</h3><p>Cztery elektrody: <b class="cR">RA</b> prawa ręka, <b class="cL">LA</b> lewa ręka, <b class="cF">LL</b> lewa noga i <b>RL</b> prawa noga (uziemienie). Tu narysowano je na tułowiu, jak przy monitorowaniu – elektrycznie to to samo.</p><p>Tworzą <b>trójkąt Einthovena</b> i sześć odprowadzeń w płaszczyźnie czołowej. Każde to oś z biegunem ujemnym i dodatnim. Kliknij odprowadzenie, żeby zobaczyć jego oś na modelu.</p><p class="ekn"><b>Zasada:</b> wektor zwrócony ku biegunowi dodatniemu daje wychylenie w górę, ku ujemnemu – w dół, prostopadły – zapis dwufazowy lub płaski.</p>`,
 przed:`<h3>Elektrody przedsercowe</h3><p>Sześć elektrod na klatce piersiowej patrzy na serce w <b>płaszczyźnie poziomej</b>. Biegunem ujemnym jest <b>centralny punkt Wilsona</b> – średnia z RA, LA i LL, czyli elektryczny środek serca.</p><ul class="ekl"><li><b class="cR">V1</b> 4. międzyżebrze, prawy brzeg mostka</li><li><b class="cL">V2</b> 4. międzyżebrze, lewy brzeg mostka</li><li><b class="cF">V3</b> między V2 a V4</li><li><b>V4</b> 5. międzyżebrze, linia środkowo-obojczykowa</li><li><b>V5</b> linia pachowa przednia</li><li><b>V6</b> linia pachowa środkowa</li></ul><p class="ekn">Główny wektor komór biegnie w lewo i do tyłu – oddala się od V1 (głębokie S) i zbliża do V6 (wysokie R). Strefa przejściowa leży zwykle w V3–V4.</p>`,
 os:`<h3>Wektor i oś serca</h3><p><b>Oś elektryczna</b> to kierunek średniego wektora QRS w płaszczyźnie czołowej. Przesuń suwak i zobacz, jak zmienia się zapis w odprowadzeniach kończynowych.</p><div class="ekax"><input type="range" min="-120" max="180" value="45" id="ekAx" aria-label="Oś serca w stopniach"><b id="ekAxV"></b></div><p class="ekn"><b>Szybka metoda:</b> QRS dodatni w I i aVF – oś prawidłowa. Dodatni w I, ujemny w aVF (i II) – oś w lewo. Ujemny w I, dodatni w aVF – oś w prawo.</p>`,
 quiz:''};
function css(){if($('ekgcss'))return;const s=document.createElement('style');s.id='ekgcss';s.textContent=`
#v-ekg{background:var(--soft,#f3f7f6)}#v-ekg .wrap{padding-top:22px;padding-bottom:40px}
.ekh{display:flex;align-items:end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:14px}.ekh h1{margin:0;font-size:clamp(26px,4vw,38px)}.ekh p{margin:4px 0 0;color:var(--mute)}
.ektabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}.ektabs button{border:1px solid var(--line);background:var(--card,#fff);border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;color:inherit}.ektabs button[aria-pressed=true]{background:var(--t);border-color:var(--t);color:#fff}
.ekg2{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start}@media(max-width:860px){.ekg2{grid-template-columns:minmax(0,1fr)}}
.ek3d{position:relative;background:radial-gradient(circle at 50% 40%,#11636a,#07393e);border-radius:22px;overflow:hidden;aspect-ratio:1/1;touch-action:none;cursor:grab}.ek3d:active{cursor:grabbing}.ek3d canvas{width:100%;height:100%;display:block}
.ekctl{position:absolute;left:10px;right:10px;bottom:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center}.ekctl button{border:0;border-radius:999px;background:#ffffff1f;color:#fff;font:inherit;font-size:12.5px;font-weight:600;padding:6px 11px;cursor:pointer}.ekctl button[aria-pressed=true]{background:var(--y);color:#0b3b3f}
.ekhint{position:absolute;top:10px;left:12px;color:#cfe9e5;font-size:12px;opacity:.8}
.ektx{background:var(--card,#fff);border:1px solid var(--line);border-radius:20px;padding:18px 20px}.ektx h3{margin:0 0 8px;font-size:19px}.ektx p{margin:0 0 10px;line-height:1.55}.ekl{margin:0 0 10px;padding-left:18px;line-height:1.6}.ekn{font-size:14px;background:color-mix(in srgb,var(--y) 18%,transparent);border-radius:12px;padding:9px 12px}
.cR{color:#d43a40}.cL{color:#b58f00}.cF{color:#23873f}
.ekleads{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.ekleads button{border:1px solid var(--line);background:transparent;border-radius:10px;padding:5px 10px;font:inherit;font-weight:700;font-size:13px;cursor:pointer;color:inherit}.ekleads button[aria-pressed=true]{background:var(--y);border-color:var(--y);color:#0b3b3f}
.ekld{font-size:14px;color:var(--mute);min-height:42px}
.ekpl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-bottom:12px}.ekpl button{text-align:left;border:1px solid var(--line);background:transparent;border-radius:12px;padding:8px 10px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;color:inherit}.ekpl button[aria-pressed=true]{background:var(--t);color:#fff;border-color:var(--t)}
.ekax{display:flex;align-items:center;gap:12px;margin:6px 0 12px}.ekax input{flex:1}.ekax b{min-width:150px;font-size:14px}
.ekstrip{margin-top:16px;background:#fff;border-radius:20px;border:1px solid var(--line);padding:12px}.ekstrip canvas{width:100%;display:block;cursor:pointer}
.ekbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px;font-size:13px;color:var(--mute)}.ekbar button{border:1px solid var(--line);background:transparent;border-radius:999px;padding:5px 12px;font:inherit;font-weight:600;cursor:pointer;color:var(--ink,inherit)}.ekbar button[aria-pressed=true]{background:var(--t);color:#fff;border-color:var(--t)}.ekbar .sp{flex:1}
.ekq .opts{display:grid;gap:6px;margin:10px 0}.ekq .opts button{text-align:left;border:1px solid var(--line);background:transparent;border-radius:12px;padding:9px 12px;font:inherit;cursor:pointer;color:inherit}.ekq .opts button.ok{background:#d9f3e2;border-color:#2fa34f}.ekq .opts button.no{background:#fde2e1;border-color:#e5484d}
`;document.head.append(s)}
function html(){return `<div class="wrap"><div class="ekh"><div><h1>Kurs EKG</h1><p>Obracaj serce, przełączaj elektrody i patrz, jak powstaje zapis.</p></div></div>
 <div class="ektabs" role="group" aria-label="Części kursu">${TABS.map(([k,t])=>`<button type="button" data-tab="${k}" aria-pressed="${k===tab}">${t}</button>`).join('')}</div>
 <div class="ekg2"><div class="ek3d" id="ek3d"><canvas id="ekC" aria-label="Model serca 3D z elektrodami – przeciągnij, aby obrócić"></canvas><span class="ekhint">przeciągnij, aby obrócić · kółko – przybliż</span>
  <div class="ekctl"><button type="button" data-o="con" aria-pressed="true">Układ przewodzący</button><button type="button" data-o="vec" aria-pressed="true">Wektor</button><button type="button" data-o="tor" aria-pressed="true">Tułów i elektrody</button><button type="button" data-view="front">Przód</button><button type="button" data-view="top">Z góry</button></div></div>
  <div class="ektx" id="ekTx"></div></div>
 <div class="ekstrip"><div class="ekbar"><button type="button" id="ekPlay" aria-pressed="true">❚❚ Pauza</button><button type="button" data-spd="1" aria-pressed="true">1×</button><button type="button" data-spd="0.25" aria-pressed="false">wolno ×¼</button><span class="sp"></span><span id="ekInfo">25 mm/s · 10 mm/mV</span></div><canvas id="ekS" aria-label="Zapis 12 odprowadzeń EKG"></canvas></div></div>`}
let pat='N',axis=45,quiz=null;
function setRhythm(){R=build(tab==='os'?'AX':tab==='quiz'&&quiz?quiz.k:pat,axis);T=0;trail=[];drawStripBase()}
function txt(){const el=$('ekTx');
 if(tab==='pat'){const p=PD[pat];el.innerHTML=`<div class="ekpl">${PAT.map(x=>`<button type="button" data-pat="${x[0]}" aria-pressed="${x[0]===pat}">${x[1]}</button>`).join('')}</div><h3>${p[1]}</h3><p>${p[2]}</p><p class="ekn"><b>Wektor i elektrody:</b> ${p[3]}</p>`}
 else if(tab==='quiz')quizHTML();
 else el.innerHTML=TXT[tab]+(tab==='konczyny'||tab==='przed'||tab==='os'?leadBtns(tab==='przed'?6:0,tab==='przed'?12:6):'');
 if(tab==='os'){const s=$('ekAx');s.value=axis;const f=()=>{axis=+s.value;$('ekAxV').textContent=`${axis}° – ${axis<-90?'oś skrajna':axis<-30?'odchylenie w lewo':axis<=90?'oś prawidłowa':'odchylenie w prawo'}`;R.ax=axis};s.oninput=f;f()}
 bindLeads()}
function leadBtns(a,b){return `<div class="ekleads">${LEADS.slice(a,b).map(l=>`<button type="button" data-lead="${l[0]}" aria-pressed="${l[0]===lead}">${l[0]}</button>`).join('')}</div><p class="ekld" id="ekLd"></p>`}
function bindLeads(){const d=LEADS.find(l=>l[0]===lead),el=$('ekLd');if(el&&d)el.textContent=`${d[0]}: ${d[4]}`;
 root.querySelectorAll('[data-lead]').forEach(b=>b.onclick=()=>{lead=b.dataset.lead;root.querySelectorAll('[data-lead]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.lead===lead));bindLeads();drawStripBase()});
 root.querySelectorAll('[data-pat]').forEach(b=>b.onclick=()=>{pat=b.dataset.pat;setRhythm();txt()})}
function quizHTML(){if(!quiz)newQuiz();const el=$('ekTx'),p=PD[quiz.k];
 el.innerHTML=`<div class="ekq"><h3>Co widzisz w zapisie?</h3><p>Przyjrzyj się 12 odprowadzeniom (i sercu, jeśli chcesz podpowiedzi).</p><div class="opts">${quiz.o.map(k=>`<button type="button" data-qa="${k}">${PD[k][1]}</button>`).join('')}</div><div id="ekQf" aria-live="polite"></div><p class="note">Trafione: ${quiz.ok} z ${quiz.n}</p></div>`;
 el.querySelectorAll('[data-qa]').forEach(b=>b.onclick=()=>{if(quiz.done)return;quiz.done=1;quiz.n++;const g=b.dataset.qa===quiz.k;if(g)quiz.ok++;b.classList.add(g?'ok':'no');el.querySelector(`[data-qa="${quiz.k}"]`).classList.add('ok');
  $('ekQf').innerHTML=`<p><b>${g?'Dobrze!':'To: '+p[1]+'.'}</b> ${p[3]}</p><button class="pri" type="button" id="ekQn">Następny zapis →</button>`;$('ekQn').onclick=()=>{newQuiz(quiz);setRhythm();txt()}})}
function newQuiz(prev){const ks=PAT.map(p=>p[0]).filter(k=>!['TACH','BRAD'].includes(k)||Math.random()<0.4);let k;do k=ks[Math.random()*ks.length|0];while(prev&&k===prev.k);
 const o=[k];while(o.length<4){const x=ks[Math.random()*ks.length|0];if(!o.includes(x))o.push(x)}o.sort(()=>Math.random()-0.5);quiz={k,o,ok:prev?prev.ok:0,n:prev?prev.n:0,done:0}}

/* ---------- rysowanie 3D ---------- */
function proj(p,W,Hh){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 let x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1];const y2=y*cp-z*sp,z2=y*sp+z*cp;const d=9,f=Math.min(W,Hh)*1.45*zoom/(d-z2);return [W/2+x*f,Hh*0.47-y2*f,z2,x,y2]}
const lerp=(a,b,t)=>a.map((x,i)=>Math.round(x+(b[i]-x)*t));
const COL={rest:[38,150,150],arest:[70,170,165],fresh:[255,214,40],dep:[255,110,90]};
function frame3d(){const W=cv.width,Hh=cv.height,s=state(R,T);cx.clearRect(0,0,W,Hh);
 const vf=!!R.vf;
 for(const v of verts){const P=proj(v.p,W,Hh);v.s=P;let c;
  if(v.reg==='a'){let a=-1;if(R.key==='AF')a=(Math.sin(T*0.05+v.p[0]*9+v.p[1]*7)+Math.sin(T*0.037+v.p[2]*11))>1.1?10:-1;else if(R.key==='AFL'){const ang=Math.atan2(v.p[2]-RAc[2],v.p[0]-RAc[0]);a=((T/200-ang/(2*Math.PI))%1+1)%1*200;a=a<60?a:-1}else a=s.ta-v.da*85;
   c=a>=0&&a<110?(a<35?lerp(COL.fresh,COL.dep,a/35):lerp(COL.dep,COL.arest,(a-35)/75)):COL.arest}
  else{let a;if(vf)a=(Math.sin(T*0.03+v.p[0]*6+v.side*4)+Math.sin(T*0.021+v.lev*9))>0.9?20:-1;else a=s.tv-vAct(v,s.k);
   c=a>=0&&a<300?(a<45?lerp(COL.fresh,COL.dep,a/45):lerp(COL.dep,COL.rest,Math.max(0,(a-220)/80))):COL.rest}
  v.c=c}
 const L=nrm([0.35,0.55,0.75]);const list=[];
 for(const t of tris){const [a,b,c]=t.v;const ux=b.s[3]-a.s[3],uy=b.s[4]-a.s[4],uz=b.s[2]-a.s[2],wx=c.s[3]-a.s[3],wy=c.s[4]-a.s[4],wz=c.s[2]-a.s[2];
  let n=[uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx];const nl=len(n)||1;n=[n[0]/nl,n[1]/nl,n[2]/nl];if(n[2]<0)n=mul(n,-1);
  const sh=0.45+0.55*Math.max(0,dot(n,L));list.push([(a.s[2]+b.s[2]+c.s[2])/3,t,sh])}
 list.sort((p,q)=>p[0]-q[0]);
 const back=[],front=[];
 if(opt.tor)torso(W,Hh,'back');
 drawVessels(W,Hh);
 for(const [,t,sh] of list){const [a,b,c]=t.v,col=[0,1,2].map(i=>Math.min(255,(a.c[i]+b.c[i]+c.c[i])/3*sh));
  cx.fillStyle=`rgba(${col[0]|0},${col[1]|0},${col[2]|0},${opt.con?0.78:0.96})`;cx.beginPath();cx.moveTo(a.s[0],a.s[1]);cx.lineTo(b.s[0],b.s[1]);cx.lineTo(c.s[0],c.s[1]);cx.closePath();cx.fill();cx.strokeStyle=cx.fillStyle;cx.lineWidth=0.6;cx.stroke()}
 if(opt.con)conduction(W,Hh,s);
 if(opt.tor){torso(W,Hh,'front');electrodes(W,Hh)}
 leadAxis(W,Hh);
 if(opt.vec)vector(W,Hh)}
function line3(a,b,W,Hh,st,w){const A=proj(a,W,Hh),B=proj(b,W,Hh);cx.strokeStyle=st;cx.lineWidth=w;cx.beginPath();cx.moveTo(A[0],A[1]);cx.lineTo(B[0],B[1]);cx.stroke()}
function drawVessels(W,Hh){const k=Math.min(W,Hh)/600;cx.lineCap='round';
 const ao=[add(mul(UP,0.95*HS),[0.05,0,0.05]),add(mul(UP,1.55*HS),[0.05,0.1,0]),[0.05,1.75*HS,-0.25],[0.4,1.75*HS,-0.45],[0.6,1.3*HS,-0.6]];
 const pt=[add(mul(UP,0.8*HS),add(mul(RVD,0.25),[0,0,0.25])),[0.25,1.45*HS,0.2],[0.45,1.55*HS,-0.1]];
 for(const [P,c,w] of [[pt,'rgba(90,140,220,.85)',22],[ao,'rgba(225,80,80,.85)',24]]){cx.strokeStyle=c;cx.lineWidth=w*k*zoom;cx.beginPath();P.forEach((p,i)=>{const s=proj(p,W,Hh);i?cx.lineTo(s[0],s[1]):cx.moveTo(s[0],s[1])});cx.stroke()}}
function conduction(W,Hh,s){const k=Math.min(W,Hh)/600;const on=(ms,a,b)=>ms>=a&&ms<b;
 const ta=s.ta,tv=s.tv,vk=s.k,glow=x=>x?'#ffe066':'rgba(255,255,255,.55)';
 cx.lineCap='round';
 const seg=(a,b,lit)=>line3(a,b,W,Hh,glow(lit),(lit?4.5:2.2)*k*zoom);
 seg(SA,AVN,on(ta,0,90));seg(AVN,HIS,R.key!=='AF'&&on(tv,-60,0)||on(ta,90,150));
 const lb=vk==='LBBB'?false:on(tv,-30,30),rb=vk==='RBBB'?false:on(tv,-30,30);
 seg(HIS,RBB[0],rb||lb);for(let i=0;i<RBB.length-1;i++)seg(RBB[i],RBB[i+1],rb);for(let i=0;i<LBB.length-1;i++)seg(i?LBB[i]:HIS,LBB[i+1],lb);
 for(const [a,b] of PURK)line3(a,b,W,Hh,'rgba(255,240,170,'+((vk==='N'||vk==='STA'||vk==='STI'||vk==='K'||vk==='LVH'||vk==='RVH')&&on(tv,10,45)?'.95)':'.35)'),1.6*k*zoom);
 for(const [p,lab,lit] of [[SA,'SA',on(ta,0,40)],[AVN,'AV',on(ta,60,150)]]){const q=proj(p,W,Hh);cx.fillStyle=lit?'#ffd21f':'#fff';cx.beginPath();cx.arc(q[0],q[1],6*k*zoom,0,7);cx.fill();cx.fillStyle='#fff';cx.font=`700 ${12*k+2}px system-ui,sans-serif`;cx.fillText(lab,q[0]+9,q[1]-6)}}
function torso(W,Hh,which){const k=Math.min(W,Hh)/600;cx.lineWidth=1.2*k;
 for(const y of [-2.5,-1.5,-0.5,0.5,1.5,2.1]){cx.beginPath();for(let i=0;i<=48;i++){const a=i/48*2*Math.PI,p=[TOR.cx+TOR.rx*Math.sin(a),y,TOR.cz+TOR.rz*Math.cos(a)],s=proj(p,W,Hh);
  const fr=s[2]>proj([TOR.cx,y,TOR.cz],W,Hh)[2];if((which==='front')!==fr){cx.moveTo(s[0],s[1]);continue}i?cx.lineTo(s[0],s[1]):cx.moveTo(s[0],s[1])}cx.strokeStyle=which==='front'?'rgba(255,255,255,.22)':'rgba(255,255,255,.08)';cx.stroke()}}
function electrodes(W,Hh){const k=Math.min(W,Hh)/600,d=LEADS.find(l=>l[0]===lead);
 for(const [n,e] of Object.entries(EL)){const s=proj(e.p,W,Hh),act=d&&(d[2]===n||d[3]===n);const r=(act?11:8)*k*zoom;
  cx.globalAlpha=s[2]<-0.6?0.45:1;cx.fillStyle=e.c;cx.strokeStyle=act?'#ffd21f':'#fff';cx.lineWidth=(act?3:1.5)*k;cx.beginPath();cx.arc(s[0],s[1],r,0,7);cx.fill();cx.stroke();
  cx.fillStyle='#fff';cx.font=`700 ${(act?14:11)*k+2}px system-ui,sans-serif`;cx.fillText(n,s[0]+r+3,s[1]+4);cx.globalAlpha=1}}
function leadAxis(W,Hh){const d=LEADS.find(l=>l[0]===lead);if(!d||tab==='serce')return;const k=Math.min(W,Hh)/600;
 const P=n=>n==='C'?[0,0,0]:EL[n].p;let a=P(d[2]),b=P(d[3]);if(d[2]!=='C'){a=mul(d[1],-2.4);b=mul(d[1],2.4)}
 cx.setLineDash([8*k,6*k]);line3(a,b,W,Hh,'rgba(255,210,31,.9)',2.5*k);cx.setLineDash([]);
 const B=proj(b,W,Hh),A=proj(a,W,Hh);cx.fillStyle='#ffd21f';cx.font=`800 ${15*k+2}px system-ui,sans-serif`;cx.fillText('+',B[0]+8,B[1]-8);cx.fillText('−',A[0]-16,A[1]-8);
 const h=H(R,T),pr=dot(h,d[1]),q=proj(mul(d[1],pr*1.1),W,Hh);cx.fillStyle='#fff';cx.beginPath();cx.arc(q[0],q[1],5*k,0,7);cx.fill()}
function vector(W,Hh){const k=Math.min(W,Hh)/600,h=mul(H(R,T),1.1);trail.push(h);if(trail.length>40)trail.shift();
 cx.strokeStyle='rgba(255,214,40,.35)';cx.lineWidth=2*k;cx.beginPath();trail.forEach((p,i)=>{const s=proj(p,W,Hh);i?cx.lineTo(s[0],s[1]):cx.moveTo(s[0],s[1])});cx.stroke();
 if(len(h)<0.05)return;const O=proj([0,0,0],W,Hh),E=proj(h,W,Hh);cx.strokeStyle='#ffd21f';cx.lineWidth=5*k;cx.beginPath();cx.moveTo(O[0],O[1]);cx.lineTo(E[0],E[1]);cx.stroke();
 const an=Math.atan2(E[1]-O[1],E[0]-O[0]);cx.fillStyle='#ffd21f';cx.beginPath();cx.moveTo(E[0]+Math.cos(an)*12*k,E[1]+Math.sin(an)*12*k);cx.lineTo(E[0]+Math.cos(an+2.4)*12*k,E[1]+Math.sin(an+2.4)*12*k);cx.lineTo(E[0]+Math.cos(an-2.4)*12*k,E[1]+Math.sin(an-2.4)*12*k);cx.fill()}

/* ---------- zapis 12 odprowadzeń ---------- */
const WIN=3000;let base=null,geo=null;
function drawStripBase(){if(!sx)return;const dpr=Math.min(2,devicePixelRatio||1),W=sc.clientWidth;const rows=6,rh=Math.max(52,Math.min(80,W/13));sc.width=W*dpr;sc.height=rows*rh*dpr;sc.style.height=rows*rh+'px';
 const c=document.createElement('canvas');c.width=sc.width;c.height=sc.height;const x=c.getContext('2d');x.scale(dpr,dpr);
 const colW=W/2,pad=34,mm=(colW-pad-8)/(WIN/40);geo={W,rh,colW,pad,mm,dpr};
 x.fillStyle='#fff';x.fillRect(0,0,W,rows*rh);
 for(let col=0;col<2;col++){const x0=col*colW+pad;for(let i=0;i*mm<=colW-pad-8;i++){x.strokeStyle=i%5?'#fbe3e3':'#f4b9b9';x.lineWidth=i%5?0.5:0.9;x.beginPath();x.moveTo(x0+i*mm,0);x.lineTo(x0+i*mm,rows*rh);x.stroke()}
  for(let j=0;j*mm<=rows*rh;j++){x.strokeStyle=j%5?'#fbe3e3':'#f4b9b9';x.lineWidth=j%5?0.5:0.9;x.beginPath();x.moveTo(x0,j*mm);x.lineTo(col*colW+colW-8,j*mm);x.stroke()}}
 base=c;sx.setTransform(1,0,0,1,0,0)}
function strip(){if(!base||!geo)return;const {W,rh,colW,pad,mm,dpr}=geo;sx.setTransform(1,0,0,1,0,0);sx.drawImage(base,0,0);sx.setTransform(dpr,0,0,dpr,0,0);
 const t0=Math.floor(T/WIN)*WIN;
 LEADS.forEach((l,i)=>{const col=i<6?0:1,row=i%6,x0=col*colW+pad,y0=row*rh+rh*0.58,hl=l[0]===lead;
  sx.fillStyle=hl?'#0b5258':'#555';sx.font=`${hl?800:700} 12px system-ui,sans-serif`;sx.fillText(l[0],col*colW+4,y0-rh*0.22);
  if(hl){sx.fillStyle='rgba(255,210,31,.18)';sx.fillRect(col*colW,row*rh+1,colW-4,rh-2)}
  sx.strokeStyle=hl?'#0b3b3f':'#222';sx.lineWidth=hl?1.6:1.15;sx.beginPath();
  for(let t=t0,first=true;t<=t0+WIN;t+=8){const fut=t>T;if(fut)break;const v=dot(H(R,t),l[1])*l.g;const px=x0+(t-t0)/40*mm,py=y0-v*10*mm;first?sx.moveTo(px,py):sx.lineTo(px,py);first=false}sx.stroke();
  const prev=t0-WIN;if(prev>=0){sx.strokeStyle=hl?'rgba(11,59,63,.55)':'rgba(34,34,34,.5)';sx.beginPath();let f=true;for(let t=T+60;t<=t0+WIN;t+=8){const v=dot(H(R,t-WIN),l[1])*l.g;const px=x0+(t-t0)/40*mm,py=y0-v*10*mm;f?sx.moveTo(px,py):sx.lineTo(px,py);f=false}sx.stroke()}});
 const cxp=(T-t0)/40*mm;for(let c=0;c<2;c++){sx.fillStyle='rgba(11,82,88,.25)';sx.fillRect(c*colW+pad+cxp,0,2,6*rh)}}
function loop(ts){if(!on)return;const dt=last?Math.min(60,ts-last):16;last=ts;if(play)T=(T+dt*speed)%R.L;
 if(!drag&&play&&tab!=='quiz')yaw+=0.0006*dt*(tab==='serce'?1:0.4);
 frame3d();strip();raf=requestAnimationFrame(loop)}
function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;drawStripBase()}
function bind(){
 root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;root.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(tab==='konczyny'&&!LEADS.slice(0,6).some(l=>l[0]===lead))lead='II';if(tab==='przed'&&!/^V/.test(lead))lead='V1';if(tab==='os')lead='I';
  if(tab==='quiz'){opt.vec=false}else opt.vec=true;root.querySelector('[data-o=vec]').setAttribute('aria-pressed',opt.vec);
  if(tab==='konczyny'||tab==='os'){yaw=0;pitch=0.05}if(tab==='przed'){yaw=0.2;pitch=0.9}
  setRhythm();txt()});
 root.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=b.dataset.o;opt[k]=!opt[k];b.setAttribute('aria-pressed',opt[k])});
 root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{if(b.dataset.view==='front'){yaw=0;pitch=0.05}else{yaw=0;pitch=1.35}});
 $('ekPlay').onclick=()=>{play=!play;$('ekPlay').textContent=play?'❚❚ Pauza':'▶ Odtwarzaj';$('ekPlay').setAttribute('aria-pressed',play)};
 root.querySelectorAll('[data-spd]').forEach(b=>b.onclick=()=>{speed=+b.dataset.spd;root.querySelectorAll('[data-spd]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 const box=$('ek3d');
 box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={x:e.clientX,y:e.clientY,yaw,pitch};box.setPointerCapture(e.pointerId)});
 box.addEventListener('pointermove',e=>{if(!drag)return;if(e.buttons===0){drag=null;return}yaw=drag.yaw+(e.clientX-drag.x)*0.01;pitch=Math.max(-1.45,Math.min(1.45,drag.pitch+(e.clientY-drag.y)*0.01))});
 const end=()=>{drag=null};box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);box.addEventListener('lostpointercapture',end);
 box.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(0.6,Math.min(2.2,zoom*(e.deltaY<0?1.08:0.93)))},{passive:false});
 sc.addEventListener('click',e=>{if(!geo)return;const r=sc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,col=x<geo.colW?0:1,row=Math.min(5,Math.floor(y/geo.rh));lead=LEADS[col*6+row][0];
  root.querySelectorAll('[data-lead]').forEach(z=>z.setAttribute('aria-pressed',z.dataset.lead===lead));bindLeads()});
 addEventListener('resize',()=>{if(on)size()})}
function show(){const v=$('v-ekg');if(!v)return;css();if(!root){root=v;v.innerHTML=html();cv=$('ekC');cx=cv.getContext('2d');sc=$('ekS');sx=sc.getContext('2d');bind();R=build('N',axis);txt()}
 on=true;last=0;requestAnimationFrame(()=>{size();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)})}
function hide(){on=false;cancelAnimationFrame(raf)}
return {show,hide,_t:()=>({T,R,lead,tab,yaw})};
})();
