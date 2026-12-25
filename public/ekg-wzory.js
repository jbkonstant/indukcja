/* Wzorce EKG w przestrzeni odprowadzeń (mV, ms).
   Każda morfologia opisuje 8 odprowadzeń niezależnych (I, II, V1–V6) jako sumę fal Gaussa
   o amplitudach i czasach typowych dla zapisów podręcznikowych (AHA/ACC/HRS 2009, ESC; Thaler, Hampton).
   III, aVR, aVL i aVF liczone z praw Einthovena i Goldbergera – zapis jest spójny jak u pacjenta. */
window.EKGW=(()=>{
const BASE=['I','II','V1','V2','V3','V4','V5','V6'],ALL=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
// fala: [czas od początku QRS w ms, sigma ms, amplituda mV]
const q=(a,t=10,s=5)=>[t,s,a],R=(a,t=40,s=9)=>[t,s,a],S=(a,t=66,s=8)=>[t,s,a];
/* Morfologia: dur – czas QRS; w – fale QRS; st – przesunięcie ST (mV, w punkcie J i dalej); T – amplituda T;
   tn – T wąski i symetryczny (hiperkaliemia); tw – szerokość T; wide – pobudzenie komorowe (T po dur+170 ms). */
const M={
 N:{dur:92,w:{I:[q(-.05),R(.8),S(-.1)],II:[q(-.06),R(1.2),S(-.15)],V1:[R(.2,22,7),S(-1,50,11)],V2:[R(.35,24,7),S(-1.5,54,11)],V3:[R(.8,38,9),S(-.9,62,9)],V4:[R(1.4,40,9),S(-.5,66,8)],V5:[q(-.08,12),R(1.5,40,9),S(-.25,68,8)],V6:[q(-.1,12),R(1.2,40,9),S(-.1,68,8)]},
  T:{I:.25,II:.35,V1:-.08,V2:.5,V3:.55,V4:.45,V5:.35,V6:.28}},
 // Blok lewej odnogi: QRS ≥ 120 ms, QS/rS w V1–V2, szeroki zazębiony R bez q w I, aVL, V5–V6, ST–T przeciwnie do QRS
 LBBB:{dur:150,w:{I:[R(.55,52,18),R(.68,100,19)],II:[R(.35,52,18),R(.42,100,19),S(-.05,140,8)],V1:[R(.08,20,7),S(-1.5,78,26)],V2:[R(.1,20,7),S(-2.1,80,27)],V3:[R(.2,24,8),S(-1.6,82,26)],V4:[R(.6,52,18),R(.5,100,17),S(-.3,135,9)],V5:[R(.95,54,18),R(1.15,102,19)],V6:[R(.9,54,18),R(1.05,102,19)]},
  st:{I:-.08,II:-.05,V1:.2,V2:.3,V3:.25,V4:0,V5:-.12,V6:-.12},T:{I:-.25,II:-.15,V1:.4,V2:.55,V3:.45,V4:.05,V5:-.35,V6:-.35},tw:1.15},
 // Blok prawej odnogi: rsR′ w V1–V2, szerokie końcowe S w I, V5–V6; wtórnie ujemne T w V1–V2
 RBBB:{dur:132,w:{I:[q(-.05),R(.75),S(-.38,98,20)],II:[q(-.05),R(1),S(-.18,96,15)],V1:[R(.25,20,7),S(-.55,48,9),R(.9,100,14)],V2:[R(.3,22,7),S(-.9,52,10),R(.7,102,14)],V3:[R(.75,38,9),S(-.75,64,10),R(.2,104,12)],V4:[R(1.2,40,9),S(-.5,94,16)],V5:[q(-.08,12),R(1.3,40,9),S(-.45,98,20)],V6:[q(-.1,12),R(1.1,40,9),S(-.42,100,20)]},
  st:{V1:-.05,V2:-.04},T:{I:.25,II:.3,V1:-.3,V2:-.15,V3:.3,V4:.4,V5:.35,V6:.3}},
 // Przerost lewej komory: S V1 + R V5 ≥ 3,5 mV (Sokolow-Lyon), R aVL ↑; „przeciążenie”: obniżenie ST i ujemne T w I, aVL, V5–V6
 LVH:{dur:104,w:{I:[q(-.05),R(1.5,42,10),S(-.1,70,8)],II:[q(-.05),R(.85,42,10),S(-.2,70,8)],V1:[R(.15,22,7),S(-2.1,54,12)],V2:[R(.25,24,7),S(-2.7,56,12)],V3:[R(.6,38,9),S(-1.8,62,10)],V4:[R(2,42,10),S(-.6,70,8)],V5:[q(-.08,12),R(2.5,44,10),S(-.15,72,8)],V6:[q(-.08,12),R(2.1,44,10)]},
  st:{I:-.1,II:-.03,V1:.1,V2:.15,V3:.08,V4:-.05,V5:-.15,V6:-.13},T:{I:-.2,II:.08,V1:.35,V2:.5,V3:.4,V4:-.1,V5:-.3,V6:-.28}},
 // Przerost prawej komory: oś w prawo, R/S > 1 w V1, głębokie S w V5–V6, ujemne T w V1–V3, P płucne
 RVH:{dur:96,P:{II:.26,I:.08,V1:.12},w:{I:[R(.15,24,7),S(-.6,54,10)],II:[R(.95,42,9),S(-.1,70,8)],V1:[q(-.05,10),R(1.1,42,10),S(-.2,72,8)],V2:[R(.9,42,10),S(-.5,68,9)],V3:[R(.7,40,9),S(-.8,64,9)],V4:[R(.55,40,9),S(-.95,64,9)],V5:[R(.45,38,9),S(-.85,62,9)],V6:[R(.35,36,8),S(-.6,60,9)]},
  st:{V1:-.08,V2:-.06},T:{I:.05,II:.15,V1:-.3,V2:-.25,V3:-.1,V4:.2,V5:.25,V6:.2}},
 // STEMI ściany przedniej (proksymalny odcinek LAD): uniesienie ST V1–V4 oraz I i aVL, zanik R w V1–V3, obniżenie ST w III i aVF
 STA:{dur:94,w:{I:[R(.7),S(-.1)],II:[q(-.05),R(1.1),S(-.15)],V1:[S(-.9,40,13)],V2:[R(.1,22,6),S(-1.2,52,11)],V3:[R(.3,32,8),S(-1,58,10)],V4:[R(.9,40,9),S(-.5,64,8)],V5:[q(-.08,12),R(1.3,40,9),S(-.25,68,8)],V6:[q(-.1,12),R(1.1,40,9)]},
  st:{I:.12,II:-.08,V1:.2,V2:.38,V3:.42,V4:.3,V5:.12,V6:.04},T:{I:.35,II:.15,V1:.3,V2:.85,V3:.9,V4:.75,V5:.45,V6:.3}},
 // STEMI ściany dolnej (zwykle RCA): uniesienie ST w II, III, aVF (III > II), lustrzane obniżenie w aVL i I, obniżenie ST V1–V3
 STI:{dur:94,w:{I:[R(.6),S(-.15)],II:[q(-.12,12,6),R(1),S(-.15)],V1:[R(.2,22,7),S(-1,50,11)],V2:[R(.35,24,7),S(-1.4,54,11)],V3:[R(.8,38,9),S(-.9,62,9)],V4:[R(1.3,40,9),S(-.5,66,8)],V5:[q(-.08,12),R(1.4,40,9),S(-.25,68,8)],V6:[q(-.1,12),R(1.1,40,9)]},
  st:{I:-.1,II:.2,V1:-.08,V2:-.12,V3:-.08,V4:0,V5:.03,V6:.05},T:{I:-.05,II:.55,V1:-.1,V2:.25,V3:.4,V4:.4,V5:.35,V6:.3}},
 // Hiperkaliemia (~6,5–7 mmol/l): wysokie, wąskie, symetryczne T; spłaszczone P, PR i QRS lekko wydłużone
 K:{dur:110,P:{I:.03,II:.05,V1:.02},w:{I:[q(-.05),R(.7,44,11),S(-.15,74,10)],II:[q(-.05),R(1,44,11),S(-.2,74,10)],V1:[R(.2,24,8),S(-1,56,13)],V2:[R(.3,26,8),S(-1.4,58,13)],V3:[R(.7,40,10),S(-.9,66,11)],V4:[R(1.2,44,11),S(-.6,72,10)],V5:[q(-.08,12),R(1.3,44,11),S(-.3,74,10)],V6:[q(-.1,12),R(1.1,44,11),S(-.15,74,10)]},
  T:{I:.55,II:.85,V1:.3,V2:1.25,V3:1.35,V4:1.2,V5:.9,V6:.7},tn:1},
 // WPW (droga lewostronna): PR < 120 ms, fala delta dodatnia w V1–V6 i II, ujemna w I/aVL; QRS > 110 ms; wtórne zmiany ST–T
 WPW:{dur:124,w:{I:[[28,17,-.12],R(.55,56,10),S(-.1,84,8)],II:[[28,17,.28],R(1,56,10),S(-.1,84,8)],V1:[[28,17,.3],R(.75,56,10),S(-.2,84,8)],V2:[[28,17,.32],R(1.1,56,10),S(-.3,84,8)],V3:[[28,17,.35],R(1.4,56,10),S(-.25,84,8)],V4:[[28,17,.35],R(1.6,56,10),S(-.2,84,8)],V5:[[28,17,.3],R(1.5,56,10)],V6:[[28,17,.25],R(1.2,56,10)]},
  T:{I:.3,II:-.05,V1:-.2,V2:-.12,V3:.15,V4:.25,V5:.2,V6:.18}},
 // Pobudzenie komorowe z drogi odpływu PK: obraz LBBB, oś w dół, T przeciwne do QRS
 PVC:{dur:150,wide:1,w:{I:[R(.35,60,26)],II:[R(1.5,68,28)],V1:[R(.05,18,8),S(-1.4,72,30)],V2:[S(-1.8,74,30)],V3:[R(.2,30,10),S(-1.1,78,28)],V4:[R(.8,62,24),S(-.5,118,14)],V5:[R(1.3,66,26)],V6:[R(1.2,68,26)]},
  T:{I:-.2,II:-.5,V1:.5,V2:.6,V3:.35,V4:-.15,V5:-.4,V6:-.4},tw:1.3},
 // Częstoskurcz komorowy z lewej komory: monofazowy R w V1, QS/rS w V6, oś w lewo i w górę, QRS ~160 ms
 VT:{dur:160,wide:1,w:{I:[R(.15,24,10),S(-.5,80,28)],II:[S(-1.3,80,30)],V1:[R(1.5,80,30)],V2:[R(1.3,80,30)],V3:[R(.7,70,26),S(-.6,120,18)],V4:[R(.3,40,14),S(-1,90,26)],V5:[R(.2,30,10),S(-1.1,84,28)],V6:[S(-1.2,82,30)]},
  T:{I:.15,II:.45,V1:-.5,V2:-.45,V3:-.1,V4:.25,V5:.35,V6:.4},tw:1.3},
 // Rytm zastępczy komorowy (blok III°): szeroki QRS, 20–40/min
 ESC:{dur:150,wide:1,w:{I:[R(.6,64,26)],II:[R(.5,64,26),S(-.1,128,10)],V1:[R(.1,18,8),S(-1.2,72,30)],V2:[S(-1.5,74,30)],V3:[R(.2,30,10),S(-1,78,28)],V4:[R(.6,62,24),S(-.4,118,14)],V5:[R(1,66,26)],V6:[R(1,68,26)]},
  T:{I:-.3,II:-.25,V1:.45,V2:.55,V3:.35,V4:-.1,V5:-.35,V6:-.35},tw:1.3}};
const PN={I:.08,II:.15,V2:.07,V3:.06,V4:.06,V5:.06,V6:.06};
const SQ3=Math.sqrt(3);
/* beats: [{p,q,k}] (czasy w ms, k – klucz M), opts: {L,step,wrap,atr:'af'|'fl',vf,axis (obrót płaszczyzny czołowej w stopniach)} */
function sig(beats,o={}){const L=o.L||9000,st=o.step||2,N=Math.round(L/st),wrap=!!o.wrap,A={};BASE.forEach(l=>A[l]=new Float32Array(N));
 const add=(l,t0,from,to,f)=>{const a=A[l];for(let i=Math.ceil((t0+from)/st);i<=(t0+to)/st;i++){let j=i;if(wrap)j=((i%N)+N)%N;else if(j<0||j>=N)continue;a[j]+=f(i*st-t0)}};
 const gs=(l,t0,m,s,amp)=>{if(amp)add(l,t0,m-4*s,m+4*s,t=>amp*Math.exp(-.5*((t-m)/s)**2))};
 const sg=x=>1/(1+Math.exp(-x));
 const qs=beats.filter(b=>b.q!=null).map(b=>b.q).sort((a,b)=>a-b);
 const rrOf=t=>{const i=qs.indexOf(t);let d=i>=0&&i<qs.length-1?qs[i+1]-t:i>0?t-qs[i-1]:833;if(wrap&&i===qs.length-1)d=qs[0]+L-t;return Math.max(300,Math.min(1600,d||833))};
 for(const b of beats){
  if(b.p!=null){const m=M[b.k]||M.N,P=m.P||PN;for(const l of BASE){if(l==='V1'){const v=P.V1||.06;gs(l,b.p,34,14,v);gs(l,b.p,74,14,-v*.9)}else gs(l,b.p,50,21,P[l]||0)}}
  if(b.q!=null){const m=M[b.k]||M.N,rr=rrOf(b.q),tp=m.wide?m.dur+Math.min(175,Math.max(110,rr*.42)):Math.max(200,Math.min(330,265*Math.sqrt(rr/833)))+(m.dur-92),tw=m.tw||1;
   for(const l of BASE){for(const [t,s,a] of m.w[l]||[])gs(l,b.q,t,s,a);
    const T=m.T[l]||0;if(T){if(m.tn){gs(l,b.q,tp-6,21,T)}else{gs(l,b.q,tp-26,44*tw*Math.min(1,tp/265),T*.62);gs(l,b.q,tp+8,26*tw,T*.55)}}
    const s=(m.st||{})[l];if(s)add(l,b.q,m.dur-40,tp+160,t=>s*sg((t-m.dur+6)/4)*sg((tp+30-t)/24))}}}
 const w=2*Math.PI;
 if(o.atr==='af'){const ph=[.3,1.7,2.9,4.1],wt={I:.25,II:.45,V1:1,V2:.7,V3:.4,V4:.3,V5:.25,V6:.2};for(let i=0;i<N;i++){const t=i*st;let f=0;[[6.1,.045],[7.3,.035],[5.4,.03],[8.2,.022]].forEach(([hz,a],k)=>f+=a*Math.sin(w*hz*t/1000+ph[k]+Math.sin(t/900+k)));for(const l of BASE)A[l][i]+=f*wt[l]}}
 if(o.atr==='fl'){/* fala F: powolny spadek i szybki powrót – ujemne „zęby piły” w II, III, aVF, dodatnie F w V1 */const wt={I:.05,II:1,V1:-.6,V2:-.35,V3:-.1,V4:.05,V5:.15,V6:.2};for(let i=0;i<N;i++){const t=i*st,u=(t%200)/200,f=(u<.7?.5-u/.7:-.5+(u-.7)/.3)*.3;for(const l of BASE)A[l][i]+=f*wt[l]}}
 if(o.vf){const ph={};BASE.forEach((l,k)=>ph[l]=[k*1.3,k*2.1+.5,k*.7+1.1]);for(let i=0;i<N;i++){const t=i*st/1000,e=.45+.25*Math.sin(w*.33*t)+.15*Math.sin(w*.71*t+1);for(const l of BASE){const p=ph[l],sc=l[0]==='V'?1:.7;A[l][i]+=sc*e*(.5*Math.sin(w*4.6*t+p[0])+.35*Math.sin(w*5.9*t+p[1])+.25*Math.sin(w*3.7*t+p[2]))}}}
 if(o.axis!=null){const d=-(o.axis-50)*Math.PI/180,c=Math.cos(d),s=Math.sin(d);for(let i=0;i<N;i++){const x=A.I[i],y=(2*A.II[i]-A.I[i])/SQ3,x2=x*c-y*s,y2=x*s+y*c;A.I[i]=x2;A.II[i]=x2*.5+y2*SQ3/2}}
 const O={I:A.I,II:A.II};['III','aVR','aVL','aVF'].forEach(l=>O[l]=new Float32Array(N));
 for(let i=0;i<N;i++){const a=A.I[i],b=A.II[i];O.III[i]=b-a;O.aVR[i]=-(a+b)/2;O.aVL[i]=a-b/2;O.aVF[i]=b-a/2}
 for(const l of BASE.slice(2))O[l]=A[l];return O}
return {sig,M,ALL};
})();
