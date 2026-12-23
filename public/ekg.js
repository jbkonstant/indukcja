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
/* ---------- anatomia serca (własny model, wzorowany na atlasach anatomicznych) ---------- */
const MESH=[];                 // {pos,nor,col,idx,meta,kind,base}
const LOC=(a,b,y)=>add(add(mul(RVD,a*HS),mul(E3,b*HS)),mul(UP,y*HS));
const BC=mul(UP,0.98*HS);
const W3=(o)=>add(BC,mul(o,HS));
function meshFrom(nu,nv,f,kind,base,closeV){
 const P=[],N=[],meta=[],I=[];
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const [p,m]=f(i/nu,j/nv);P.push(p);meta.push(m||{})}
 const id=(i,j)=>i*(nv+1)+j;
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)I.push(id(i,j),id(i+1,j),id(i+1,j+1),id(i,j),id(i+1,j+1),id(i,j+1));
 const nn=P.map(()=>[0,0,0]);
 for(let t=0;t<I.length;t+=3){const a=P[I[t]],b=P[I[t+1]],c=P[I[t+2]],n=cross(sub(b,a),sub(c,a));for(const k of [I[t],I[t+1],I[t+2]])nn[k]=add(nn[k],n)}
 const cen=P.reduce((s,p)=>add(s,p),[0,0,0]).map(x=>x/P.length);
 for(let k=0;k<P.length;k++){let n=nrm(nn[k]);if(!f.tube&&dot(n,sub(P[k],cen))<0)n=mul(n,-1);N.push(n)}
 if(closeV)for(let i=0;i<=nu;i++){const a=id(i,0),b=id(i,nv);const n=nrm(add(N[a],N[b]));N[a]=n;N[b]=n}
 const m={P,N,I,meta,kind,base,cen};MESH.push(m);return m}
// komory: kształt serca z bruzdami międzykomorowymi i uwypukloną prawą komorą
const GROOVE=0.3;
function ventP(th,ph,k=1){const u=th/Math.PI,c=Math.cos(ph),s=Math.sin(ph);
 let r=0.96*Math.pow(Math.max(0,Math.sin(Math.min(th,Math.PI))),0.68)*(1-0.24*u);
 r*=1+0.26*Math.pow(Math.max(0,c),1.4)*(1-0.9*u);
 r*=1-0.06*Math.exp(-Math.pow((c-GROOVE)/0.08,2))*(1-0.4*u);
 const y=0.92*Math.cos(th)-0.2*u*u*u-0.02;
 return LOC((r*c-0.07*(1-u))*k,r*s*0.9*k,y)}
const VENT_=meshFrom(46,60,(u,v)=>{const th=0.16+u*(Math.PI-0.16),ph=v*2*Math.PI,c=Math.cos(ph);return [ventP(th,ph),{reg:'v',side:c>GROOVE?Math.min(1,(c-GROOVE)/0.5+0.2):-(GROOVE-c)/(1+GROOVE),lev:(Math.cos(th)+1)/2,ph}]},'myo',[0.76,0.33,0.37],true);
VENT_.vb=VENT_.meta.map(m=>{const t=Math.max(0,Math.min(1,(m.side+0.15)/0.4));return [0.68+0.13*t,0.25+0.16*t,0.30+0.12*t]});
// jamy serca (widoczne w przekroju) – wsierdzie pobudza się nieco wcześniej niż nasierdzie
function cav(cen,ra,rb,ry,top,base,reg,extra){return meshFrom(30,40,(u,v)=>{const th=top+u*(Math.PI-top),ph=v*2*Math.PI,uu=th/Math.PI;
 const k=1-0.35*uu*uu;const l=[cen[0]+ra*Math.sin(th)*Math.cos(ph)*k,cen[1]+rb*Math.sin(th)*Math.sin(ph)*k,cen[2]+ry*Math.cos(th)-0.08*uu*uu];
 const p=LOC(l[0],l[1],l[2]);return [p,Object.assign({reg,side:reg==='v'?(l[0]>0.3?0.7:-0.6):0,lev:(Math.cos(th)+1)/2,endo:1},extra||{})]},'cav',base,true)}
cav([-0.24,0,0.08],0.44,0.38,0.78,0.35,[0.74,0.32,0.35],'v');
cav([0.66,0.05,0.22],0.27,0.5,0.58,0.4,[0.78,0.36,0.38],'v');
// przedsionki i uszka
function blob(c,rx,ry,rz,tilt,nu,nv,kind,base,metaF){return meshFrom(nu,nv,(u,v)=>{const th=u*Math.PI,ph=v*2*Math.PI;let p=[rx*Math.sin(th)*Math.cos(ph),ry*Math.cos(th),rz*Math.sin(th)*Math.sin(ph)];
 if(tilt){const [ax,ay]=tilt,cx_=Math.cos(ax),sx_=Math.sin(ax),cy_=Math.cos(ay),sy_=Math.sin(ay);p=[p[0]*cy_+p[2]*sy_,p[1],-p[0]*sy_+p[2]*cy_];p=[p[0],p[1]*cx_-p[2]*sx_,p[1]*sx_+p[2]*cx_]}
 const w=add(c,mul(p,HS));return [w,metaF?metaF(w):{}]},kind,base,true)}
const RAc=W3([-0.46,0.1,0.1]),LAc=W3([0.22,0.16,-0.42]);
const SA=W3([-0.56,0.42,0.12]);
const am=p=>({reg:'a'});
blob(RAc,0.5,0.46,0.46,null,16,24,'myo',[0.80,0.40,0.43],am);
blob(LAc,0.48,0.36,0.4,[0.2,0.4],16,24,'myo',[0.80,0.40,0.43],am);
blob(W3([-0.2,0.22,0.46]),0.2,0.13,0.14,[0.5,-0.6],10,16,'myo',[0.82,0.42,0.44],am);   // uszko prawe
blob(W3([0.56,0.12,0.12]),0.2,0.1,0.13,[0.4,0.9],10,16,'myo',[0.82,0.42,0.44],am);    // uszko lewe
for(const [c,rx,ry,rz,t] of [[RAc,0.4,0.36,0.36,null],[LAc,0.38,0.27,0.31,[0.2,0.4]]])blob(c,rx,ry,rz,t,14,20,'cav',[0.78,0.36,0.38],am);
function ring(c,r,rt,nrmv,base){const a=nrm(cross(nrmv,[0,0,1])),b=cross(nrmv,a);return meshFrom(10,28,(u,v)=>{const A=v*2*Math.PI,B=u*2*Math.PI,d=add(mul(a,Math.cos(A)),mul(b,Math.sin(A))),q=add(mul(d,Math.cos(B)),mul(nrmv,Math.sin(B)));return [add(add(c,mul(d,r*HS)),mul(q,rt*HS)),{}]},'valve',base,true)}
ring(LOC(0.62,0.05,0.86),0.3,0.045,UP,[0.95,0.86,0.62]);ring(LOC(-0.22,0,0.88),0.27,0.045,UP,[0.95,0.86,0.62]);
let dmax=0;for(const m of MESH)m.P.forEach((p,k)=>{if(m.meta[k].reg==='a'){m.meta[k].da=len(sub(p,SA));dmax=Math.max(dmax,m.meta[k].da)}});
for(const m of MESH)m.meta.forEach(x=>{if(x.reg==='a')x.da/=dmax});
// naczynia – rury po gładkiej krzywej
function crPath(pts,n){const out=[];for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)];
 for(let s=0;s<n;s++){const t=s/n,t2=t*t,t3=t2*t;out.push([0,1,2].map(k=>0.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3)))}}out.push(pts[pts.length-1]);return out}
function tube(pts,r,base,kind='vessel',taper=1,seg=8){const P=crPath(pts,seg);const T=P.map((p,i)=>nrm(sub(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)])));
 let nref=Math.abs(T[0][1])<0.9?[0,1,0]:[1,0,0];let N0=nrm(cross(T[0],nref));const fr=[];let n=N0;
 for(let i=0;i<P.length;i++){if(i){const b=cross(T[i-1],T[i]);if(len(b)>1e-5){n=nrm(sub(n,mul(T[i],dot(n,T[i]))))}}fr.push([n,cross(T[i],n)])}
 const f=(u,v)=>{const i=Math.round(u*(P.length-1)),a=v*2*Math.PI,[nn,bb]=fr[i],rr=r*HS*(1-(1-taper)*u),d=add(mul(nn,Math.cos(a)),mul(bb,Math.sin(a)));return [add(P[i],mul(d,rr)),{d}]};f.tube=1;
 const m=meshFrom(P.length-1,14,f,kind,base,true);m.N=m.meta.map(x=>x.d);return m}
const AO=[W3([0.02,-0.02,0.06]),W3([-0.02,0.42,0.16]),W3([0.06,0.86,0.04]),W3([0.32,0.98,-0.26]),W3([0.55,0.72,-0.5]),W3([0.6,0.1,-0.56]),W3([0.6,-0.9,-0.56])];
tube(AO,0.2,[0.80,0.22,0.24]);
tube([W3([0.1,0.9,0.02]),W3([-0.1,1.25,0.05]),W3([-0.2,1.55,0.05])],0.07,[0.80,0.22,0.24],'vessel',0.8);
tube([W3([0.26,0.97,-0.18]),W3([0.24,1.35,-0.15]),W3([0.24,1.6,-0.15])],0.055,[0.80,0.22,0.24],'vessel',0.8);
tube([W3([0.42,0.9,-0.36]),W3([0.62,1.25,-0.4]),W3([0.8,1.45,-0.4])],0.055,[0.80,0.22,0.24],'vessel',0.8);
const PTe=W3([0.36,0.62,0.12]);
tube([W3([0.18,-0.1,0.42]),W3([0.2,0.3,0.44]),PTe],0.17,[0.33,0.44,0.82]);
tube([PTe,W3([0.62,0.62,-0.12]),W3([0.9,0.5,-0.32])],0.11,[0.33,0.44,0.82],'vessel',0.7);
tube([PTe,W3([0.1,0.58,-0.2]),W3([-0.45,0.55,-0.3]),W3([-0.85,0.45,-0.35])],0.11,[0.33,0.44,0.82],'vessel',0.7);
tube([W3([-0.55,0.4,0.05]),W3([-0.58,0.95,0.02]),W3([-0.58,1.5,0.0])],0.14,[0.38,0.38,0.74]);
tube([W3([-0.5,-0.25,-0.08]),W3([-0.48,-0.65,-0.15]),W3([-0.45,-1.2,-0.2])],0.15,[0.38,0.38,0.74]);
for(const [x,y] of [[0.55,0.32],[0.55,0.02],[-0.08,0.32],[-0.08,0.02]])tube([W3([x*0.75+0.05,y+0.1,-0.55]),W3([x*1.2,y+0.1,-0.82]),W3([x*1.55,y+0.08,-0.95])],0.06,[0.82,0.34,0.36],'vessel',0.8);
// tętnice wieńcowe na powierzchni
const phA=(()=>{const a=Math.acos(GROOVE);return ventP(1.5,a)[2]>ventP(1.5,-a)[2]?a:-a})(),phP=-phA;
tube(Array.from({length:12},(_,i)=>ventP(0.25+i*0.22,phA,1.0)),0.075,[0.92,0.8,0.48],'fat',0.4,4);
tube(Array.from({length:10},(_,i)=>ventP(0.24,phA+(phP-phA)*i/9,1.0)),0.08,[0.92,0.8,0.48],'fat',1,4);
tube(Array.from({length:12},(_,i)=>ventP(0.25+i*0.24,phA,1.02)),0.035,[0.9,0.18,0.18],'cor',0.6,4);
tube(Array.from({length:12},(_,i)=>ventP(0.45+i*0.2,phP,1.02)),0.03,[0.9,0.18,0.18],'cor',0.6,4);
tube(Array.from({length:10},(_,i)=>ventP(0.28,phA+(phP-phA)*i/9,1.03)),0.034,[0.9,0.18,0.18],'cor',0.9,4);
{const d=phP-phA,sp=-Math.sign(d)*(2*Math.PI-Math.abs(d));tube(Array.from({length:10},(_,i)=>ventP(0.28,phA+sp*i/9,1.03)),0.033,[0.9,0.18,0.18],'cor',0.8,4)}
/* Prawdziwa anatomia: siatki z BodyParts3D (serce.js). Model proceduralny zostaje jako zapas. */
const SR=window.SERCE;
if(SR){MESH.length=0;
 const dec=(b,T)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new T(u.buffer)};
 for(const o of SR.m){const q=dec(o.p,Int16Array),I=Array.from(dec(o.i,o.u32?Uint32Array:Uint16Array)),P=[];for(let k=0;k<q.length;k+=3)P.push([q[k]*SR.scale,q[k+1]*SR.scale,q[k+2]*SR.scale]);
  const nn=P.map(()=>[0,0,0]);for(let t=0;t<I.length;t+=3){const a=P[I[t]],b=P[I[t+1]],c=P[I[t+2]],n=cross(sub(b,a),sub(c,a));for(const k of [I[t],I[t+1],I[t+2]])nn[k]=add(nn[k],n)}
  let meta=P.map(()=>({}));
  if(o.reg){const rg=dec(o.reg,Uint8Array),lv=dec(o.lev,Uint8Array),sd=dec(o.side,Uint8Array),A=SR.an;
   meta=P.map((p,k)=>{const side=sd[k]/127.5-1,c=rg[k]?(side>0?A.ra:A.la):(side>0?A.rv:A.lv);return {reg:rg[k]?'a':'v',side,lev:lv[k]/255,endo:dot(nn[k],sub(p,c))<0?1:0}})}
  const m={P,N:nn.map(nrm),I,meta,kind:o.k,base:o.c,cen:[0,0,0]};
  if(o.reg)m.vb=meta.map(x=>x.reg==='a'?[0.70,0.30,0.30]:x.side>0?[0.66,0.24,0.24]:[0.60,0.19,0.20]);
  MESH.push(m)}
 const W0=MESH[0];let dm=0;W0.meta.forEach((x,k)=>{if(x.reg==='a'){x.da=len(sub(W0.P[k],SR.an.sa));dm=Math.max(dm,x.da)}});W0.meta.forEach(x=>{if(x.reg==='a')x.da/=dm})}
// układ bodźcoprzewodzący (ścieżki dla iskier)
const AVN=W3([-0.12,-0.04,-0.02]),HISe=LOC(0.16,0,0.7);
const PATH3={
 ant:[SA,W3([-0.35,0.42,0.36]),W3([-0.12,0.18,0.3]),AVN],
 mid:[SA,W3([-0.32,0.3,0.05]),W3([-0.2,0.12,0.0]),AVN],
 post:[SA,W3([-0.82,0.2,0.0]),W3([-0.72,-0.1,-0.05]),W3([-0.38,-0.12,-0.02]),AVN],
 bach:[W3([-0.35,0.42,0.36]),W3([0.0,0.45,0.12]),W3([0.3,0.42,-0.1]),W3([0.55,0.25,-0.3])],
 his:[AVN,W3([-0.05,-0.2,0.04]),HISe],
 rbb:[HISe,LOC(0.27,0.02,0.45),LOC(0.3,0.02,0.0),LOC(0.32,0.0,-0.4),LOC(0.55,0.12,-0.45),LOC(0.78,0.2,-0.3)],
 lbb:[HISe,LOC(0.06,0,0.55),LOC(-0.02,0,0.38)],
 laf:[LOC(-0.02,0,0.38),LOC(-0.15,0.25,0.1),LOC(-0.35,0.45,-0.3),LOC(-0.45,0.4,-0.6)],
 lpf:[LOC(-0.02,0,0.38),LOC(-0.15,-0.25,0.1),LOC(-0.35,-0.45,-0.3),LOC(-0.45,-0.4,-0.6)]};
const PURK=[];for(let k=0;k<12;k++){const ph=k/12*2*Math.PI;PURK.push([2.9,2.6,2.25,1.9,1.55].map(th=>ventP(th,ph,0.86)))}
const CPTS={};for(const [k,v] of Object.entries(PATH3))CPTS[k]=crPath(v,6);
const PK=PURK.map(p=>crPath(p,4));
const ACC=[W3([0.45,0.05,-0.15]),LOC(-0.62,-0.2,0.72),LOC(-0.75,-0.25,0.5)];   // droga dodatkowa (WPW)
const CUTN=(()=>{let n=E3;if(n[2]<0)n=mul(n,-1);return n})();
const LBL4=[[LOC(-0.24,0,0.1),'lewa komora'],[LOC(0.66,0.05,0.2),'prawa komora'],[LOC(0.45,-0.2,0.0),'przegroda'],[RAc,'prawy przedsionek'],[LAc,'lewy przedsionek'],[LOC(0.62,0.05,0.86),'zastawka trójdzielna'],[LOC(-0.22,0,0.88),'zastawka mitralna']];
const LBL=[[SA,'węzeł SA'],[AVN,'węzeł AV'],[HISe,'pęczek Hisa'],[PATH3.rbb[3],'prawa odnoga'],[PATH3.laf[2],'wiązka przednia'],[PATH3.lpf[2],'wiązka tylna'],[PATH3.bach[2],'pęczek Bachmanna'],
 [AO[2],'aorta'],[PTe,'pień płucny'],[W3([-0.58,1.3,0]),'ż. główna górna'],[W3([-0.46,-1.0,-0.18]),'ż. główna dolna'],[W3([-0.72,0.0,0.3]),'prawy przedsionek'],[W3([0.45,0.3,-0.55]),'lewy przedsionek'],[LOC(0.85,0.0,0.1),'prawa komora'],[LOC(-0.7,0.0,-0.1),'lewa komora'],[LOC(0,0,-1.2),'koniuszek']];
if(SR){const A=SR.an,M={'aorta':A.ao,'pień płucny':A.pt,'ż. główna górna':A.svc,'ż. główna dolna':A.ivc,'prawy przedsionek':A.ra,'lewy przedsionek':A.la,'prawa komora':A.rv,'lewa komora':A.lv,'koniuszek':A.apex,'zastawka trójdzielna':A.tv,'zastawka mitralna':A.mv};
 for(const L of [LBL,LBL4])for(const e of L)if(M[e[1]])e[0]=M[e[1]]}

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
function state(R,t){let a=null,v=null;for(const b of R.B){if(b.p!=null&&b.p<=t&&(!a||b.p>a.p))a=b;if(b.q!=null&&b.q<=t&&(!v||b.q>v.q))v=b}return {ta:a?t-a.p:1e9,tv:v?t-v.q:1e9,k:v?v.k:'N',tq:v?v.q:0,beat:a}}

/* ---------- widok ---------- */
let root,cv,gv,cx,sc,sx,R,raf=0,on=false,T=0,last=0,speed=1,play=true,yaw=-0.35,pitch=0.12,zoom=1.15,drag=null,lead='II',opt={con:true,vec:true,tor:true,glass:false,lab:false,cut:false,mini:true},tab='serce',trail=[];
const TABS=[['serce','Przewodzenie'],['konczyny','Elektrody kończynowe'],['przed','Elektrody przedsercowe'],['os','Wektor i oś'],['pat','Patologie'],['quiz','Rozpoznaj']];
const TXT={
 serce:`<h3>Skąd bierze się zapis EKG</h3><p>Serce pobudza się po kolei. Bodziec powstaje w <b>węźle zatokowym</b>, rozchodzi się po przedsionkach (<b>załamek P</b>), zwalnia w <b>węźle przedsionkowo-komorowym</b> (odcinek PR), a potem błyskawicznie biegnie <b>pęczkiem Hisa, odnogami i włóknami Purkinjego</b> do komór (<b>zespół QRS</b>). Powrót komórek do spoczynku to <b>załamek T</b>.</p><p>W każdej chwili pobudzona i niepobudzona część serca tworzą razem jeden <b>wektor</b> (żółta strzałka). Elektrody nie widzą serca – „widzą” tylko ten wektor.</p><ul class="ekl"><li><b>P</b> ≤ 120 ms – przedsionki</li><li><b>PR</b> 120–200 ms – przejście przez węzeł AV</li><li><b>QRS</b> &lt; 120 ms – komory</li><li><b>QT</b> zależy od rytmu (QTc &lt; ok. 450 ms)</li></ul><p class="ekn">Zwolnij tempo do ⅒ albo 1/25 lub przesuwaj suwak czasu – zobaczysz, jak fala biegnie po sercu. Włącz <b>Przekrój</b>, żeby zajrzeć do czterech jam. Elektrody świecą, gdy fala zbliża się do nich, a mały monitor pokazuje, który fragment zapisu właśnie powstaje.</p>`,
 konczyny:`<h3>Elektrody kończynowe</h3><p>Cztery elektrody: <b class="cR">RA</b> prawa ręka, <b class="cL">LA</b> lewa ręka, <b class="cF">LL</b> lewa noga i <b>RL</b> prawa noga (uziemienie). Tu narysowano je na tułowiu, jak przy monitorowaniu – elektrycznie to to samo.</p><p>Tworzą <b>trójkąt Einthovena</b> i sześć odprowadzeń w płaszczyźnie czołowej. Każde to oś z biegunem ujemnym i dodatnim. Kliknij odprowadzenie, żeby zobaczyć jego oś na modelu.</p><p class="ekn"><b>Zasada:</b> wektor zwrócony ku biegunowi dodatniemu daje wychylenie w górę, ku ujemnemu – w dół, prostopadły – zapis dwufazowy lub płaski.</p>`,
 przed:`<h3>Elektrody przedsercowe</h3><p>Sześć elektrod na klatce piersiowej patrzy na serce w <b>płaszczyźnie poziomej</b>. Biegunem ujemnym jest <b>centralny punkt Wilsona</b> – średnia z RA, LA i LL, czyli elektryczny środek serca.</p><ul class="ekl"><li><b class="cR">V1</b> 4. międzyżebrze, prawy brzeg mostka</li><li><b class="cL">V2</b> 4. międzyżebrze, lewy brzeg mostka</li><li><b class="cF">V3</b> między V2 a V4</li><li><b>V4</b> 5. międzyżebrze, linia środkowo-obojczykowa</li><li><b>V5</b> linia pachowa przednia</li><li><b>V6</b> linia pachowa środkowa</li></ul><p class="ekn">Główny wektor komór biegnie w lewo i do tyłu – oddala się od V1 (głębokie S) i zbliża do V6 (wysokie R). Strefa przejściowa leży zwykle w V3–V4.</p>`,
 os:`<h3>Wektor i oś serca</h3><p><b>Oś elektryczna</b> to kierunek średniego wektora QRS w płaszczyźnie czołowej. Przesuń suwak i zobacz, jak zmienia się zapis w odprowadzeniach kończynowych.</p><div class="ekax"><input type="range" min="-120" max="180" value="45" id="ekAx" aria-label="Oś serca w stopniach"><b id="ekAxV"></b></div><p class="ekn"><b>Szybka metoda:</b> QRS dodatni w I i aVF – oś prawidłowa. Dodatni w I, ujemny w aVF (i II) – oś w lewo. Ujemny w I, dodatni w aVF – oś w prawo.</p>`,
 quiz:''};
function css(){if($('ekgcss'))return;const s=document.createElement('style');s.id='ekgcss';s.textContent=`
#v-ekg{background:var(--soft,#f3f7f6)}#v-ekg .wrap{padding-top:22px;padding-bottom:40px}
.ekh{display:flex;align-items:end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:14px}.ekh h1{margin:0;font-size:clamp(26px,4vw,38px)}.ekh p{margin:4px 0 0;color:var(--mute)}
.ektabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}.ektabs button{border:1px solid var(--line);background:var(--card,#fff);border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;color:inherit}.ektabs button[aria-pressed=true]{background:var(--t);border-color:var(--t);color:#fff}
.ekg2{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start}@media(max-width:860px){.ekg2{grid-template-columns:minmax(0,1fr)}}
.ek3d{position:relative;background:radial-gradient(circle at 50% 40%,#11636a,#07393e);border-radius:22px;overflow:hidden;aspect-ratio:1/1;touch-action:none;cursor:grab}.ek3d:active{cursor:grabbing}.ek3d canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.ekctl{position:absolute;left:10px;right:10px;bottom:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center}.ekctl button{border:0;border-radius:999px;background:#ffffff1f;color:#fff;font:inherit;font-size:12px;font-weight:600;padding:5px 9px;cursor:pointer}.ekctl button[aria-pressed=true]{background:var(--y);color:#0b3b3f}
@media(max-width:640px){.ek3d{aspect-ratio:4/5}.ekctl{gap:4px;left:6px;right:6px;bottom:6px}}
.ekhint{position:absolute;top:10px;left:12px;color:#cfe9e5;font-size:12px;opacity:.8}
.ektx{background:var(--card,#fff);border:1px solid var(--line);border-radius:20px;padding:18px 20px}.ektx h3{margin:0 0 8px;font-size:19px}.ektx p{margin:0 0 10px;line-height:1.55}.ekl{margin:0 0 10px;padding-left:18px;line-height:1.6}.ekn{font-size:14px;background:color-mix(in srgb,var(--y) 18%,transparent);border-radius:12px;padding:9px 12px}
.cR{color:#d43a40}.cL{color:#b58f00}.cF{color:#23873f}
.ekleads{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.ekleads button{border:1px solid var(--line);background:transparent;border-radius:10px;padding:5px 10px;font:inherit;font-weight:700;font-size:13px;cursor:pointer;color:inherit}.ekleads button[aria-pressed=true]{background:var(--y);border-color:var(--y);color:#0b3b3f}
.ekld{font-size:14px;color:var(--mute);min-height:42px}
.ekpl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-bottom:12px}.ekpl button{text-align:left;border:1px solid var(--line);background:transparent;border-radius:12px;padding:8px 10px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;color:inherit}.ekpl button[aria-pressed=true]{background:var(--t);color:#fff;border-color:var(--t)}
.ekax{display:flex;align-items:center;gap:12px;margin:6px 0 12px}.ekax input{flex:1}.ekax b{min-width:150px;font-size:14px}
.ekstrip{margin-top:16px;background:#fff;border-radius:20px;border:1px solid var(--line);padding:12px}.ekstrip canvas{width:100%;display:block;cursor:pointer}
.ekbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px;font-size:13px;color:var(--mute)}.ekbar button{border:1px solid var(--line);background:transparent;border-radius:999px;padding:5px 12px;font:inherit;font-weight:600;cursor:pointer;color:var(--ink,inherit)}.ekbar button[aria-pressed=true]{background:var(--t);color:#fff;border-color:var(--t)}.ekbar .sp{flex:1}.eklg{font-size:12px;color:#8a6d00;background:#fff4c2;border-radius:999px;padding:3px 9px}
.ektime{display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap}.ektime #ekPlay{width:40px;height:40px;border-radius:50%;border:0;background:var(--t);color:#fff;font-size:14px;cursor:pointer}
.ekspd{display:flex;background:var(--card,#fff);border:1px solid var(--line);border-radius:999px;padding:3px}.ekspd button{border:0;background:transparent;border-radius:999px;padding:5px 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;color:inherit}.ekspd button[aria-pressed=true]{background:var(--y);color:#0b3b3f}
#ekScrub{flex:1;min-width:120px;accent-color:#0b5258}.ekph{width:100%;font-size:13.5px;color:var(--mute);min-height:20px}.ekph b{color:var(--ink,#10201f)}
.ekcred{font-size:12px;color:var(--mute);margin:10px 2px 0}.ekq .opts{display:grid;gap:6px;margin:10px 0}.ekq .opts button{text-align:left;border:1px solid var(--line);background:transparent;border-radius:12px;padding:9px 12px;font:inherit;cursor:pointer;color:inherit}.ekq .opts button.ok{background:#d9f3e2;border-color:#2fa34f}.ekq .opts button.no{background:#fde2e1;border-color:#e5484d}
`;document.head.append(s)}
function html(){return `<div class="wrap"><div class="ekh"><div><h1>Kurs EKG</h1><p>Obracaj serce, przełączaj elektrody i patrz, jak powstaje zapis.</p></div></div>
 <div class="ektabs" role="group" aria-label="Części kursu">${TABS.map(([k,t])=>`<button type="button" data-tab="${k}" aria-pressed="${k===tab}">${t}</button>`).join('')}</div>
 <div class="ekg2"><div><div class="ek3d" id="ek3d"><canvas id="ekG" aria-hidden="true"></canvas><canvas id="ekC" aria-label="Model serca 3D z elektrodami – przeciągnij, aby obrócić"></canvas>
  <div class="ekctl"><button type="button" data-o="con" aria-pressed="true">Układ przewodzący</button><button type="button" data-o="vec" aria-pressed="true">Wektor</button><button type="button" data-o="tor" aria-pressed="true">Elektrody</button><button type="button" data-o="glass" aria-pressed="false">Przezroczyste</button><button type="button" data-o="cut" aria-pressed="false">Przekrój</button><button type="button" data-o="lab" aria-pressed="false">Nazwy</button><button type="button" data-view="front">Przód</button><button type="button" data-view="top">Z góry</button></div></div>
  <div class="ektime"><button type="button" id="ekPlay" aria-pressed="true">❚❚</button><div class="ekspd" role="group" aria-label="Tempo">${[[1,'1×'],[0.5,'½'],[0.25,'¼'],[0.1,'⅒'],[0.04,'1/25']].map(([v,t])=>`<button type="button" data-spd="${v}" aria-pressed="${v===1}">${t}</button>`).join('')}</div><input type="range" id="ekScrub" min="0" max="1000" value="0" aria-label="Przewiń w czasie"><span id="ekPh" class="ekph"></span></div>
  </div><div class="ektx" id="ekTx"></div></div>
 <div class="ekstrip"><div class="ekbar"><b>12 odprowadzeń</b><span class="sp"></span><span class="eklg">świeci, gdy fala zbliża się do elektrody</span><span id="ekInfo">25 mm/s · 10 mm/mV</span></div><canvas id="ekS" aria-label="Zapis 12 odprowadzeń EKG"></canvas></div><p class="ekcred">Anatomia serca: model BodyParts3D, © The Database Center for Life Science, licencja <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.pl" target="_blank" rel="noopener">CC BY-SA 2.1 JP</a> (uproszczony dla Indukcji, udostępniany na tej samej licencji).</p></div>`}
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

/* ---------- rysowanie 3D: WebGL (serce) + nakładka 2D (elektrody, iskry, opisy) ---------- */
function proj(p,W,Hh){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 let x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1];const y2=y*cp-z*sp,z2=y*sp+z*cp;const d=9,f=Math.min(W,Hh)*1.45*zoom/(d-z2);return [W/2+x*f,Hh*0.47-y2*f,z2,x,y2]}
const FRESH=[1,0.88,0.3],DEP=[1,0.56,0.2];
function actColor(m,k,s,vf,out,o){const me=m.meta[k],b=m.vb?m.vb[k]:m.base;let a=-1;
 if(m.kind==='myo'||m.kind==='cav'){
  if(me.reg==='a'){if(R.key==='AF')a=(Math.sin(T*0.05+m.P[k][0]*9+m.P[k][1]*7)+Math.sin(T*0.037+m.P[k][2]*11))>1.1?12:-1;
   else if(R.key==='AFL'){const q=sub(m.P[k],RAc),ang=Math.atan2(q[2],q[0]);a=((T/200-ang/(2*Math.PI))%1+1)%1*200;a=a<55?a:-1}
   else a=s.ta-me.da*85;
   if(a>=0&&a<110){const t=a<30?a/30:1,f=a<30?1:1-(a-30)/80;mixc(out,o,a<30?FRESH:DEP,b,a<30?1:Math.max(0,f));out[o+3]=a<30?1:0.45*f;return}}
  else{if(vf)a=(Math.sin(T*0.03+m.P[k][0]*6+me.side*4)+Math.sin(T*0.021+me.lev*9))>0.9?20:-1;else a=s.tv-vAct(me,s.k)+(me.endo?10:0);
   if(a>=0&&a<300){if(a<40){mixc(out,o,FRESH,DEP,a/40);out[o+3]=1-a/80;return}const f=a<220?1:1-(a-220)/80;mixc(out,o,DEP,b,f*0.55);out[o+3]=0.18*f;return}}}
 out[o]=b[0];out[o+1]=b[1];out[o+2]=b[2];out[o+3]=0}
function mixc(out,o,c1,c2,t){out[o]=c1[0]*t+c2[0]*(1-t);out[o+1]=c1[1]*t+c2[1]*(1-t);out[o+2]=c1[2]*t+c2[2]*(1-t)}
/* --- WebGL --- */
let gl=null,glp=null,glB=[];
function glInit(){try{gl=gv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false})}catch(e){gl=null}if(!gl)return false;
 const vs=`attribute vec3 p;attribute vec3 n;attribute vec4 c;uniform vec3 u;uniform vec2 wh;varying vec3 vn;varying vec4 vc;varying vec3 wp;
 void main(){float cy=cos(u.x),sy=sin(u.x),cp=cos(u.y),sp=sin(u.y);vec3 q=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);float y2=q.y*cp-q.z*sp,z2=q.y*sp+q.z*cp;
 vec3 m=vec3(n.x*cy+n.z*sy,n.y,-n.x*sy+n.z*cy);vn=vec3(m.x,m.y*cp-m.z*sp,m.y*sp+m.z*cp);float S=min(wh.x,wh.y)*1.45*u.z,w=9.0-z2;
 gl_Position=vec4(q.x*S/(wh.x*0.5),0.06*w+2.0*y2*S/wh.y,-z2/6.0*w,w);vc=c;wp=p;}`;
 const fs=`precision mediump float;varying vec3 vn;varying vec4 vc;varying vec3 wp;uniform float al;uniform vec4 cl;uniform float cap;
 void main(){if(cl.w>0.5&&dot(wp,cl.xyz)>0.0)discard;vec3 N=normalize(vn);vec3 V=vec3(0.,0.,1.);float back=1.0;if(dot(N,V)<0.0){if(cap>0.5){vec3 cc=mix(vec3(0.82,0.42,0.43),vc.rgb,0.55)+vc.rgb*vc.a*0.6;gl_FragColor=vec4(cc,1.0);return;}N=-N;back=cap<-0.5?0.95:0.55;}
 vec3 L1=normalize(vec3(0.45,0.65,0.6)),L2=normalize(vec3(-0.7,-0.25,0.4));float d=max(dot(N,L1),0.)*0.8+max(dot(N,L2),0.)*0.3;
 float s=pow(max(dot(N,normalize(L1+V)),0.),36.)*0.32;float rim=pow(1.-max(dot(N,V),0.),2.2);
 vec3 col=vc.rgb*(0.28+0.8*d)*back+vec3(s)+vc.rgb*vc.a*0.75+vec3(0.55,0.85,0.9)*rim*0.18;
 gl_FragColor=vec4(col,al>0.99?1.0:al*(0.75+0.25*rim)+vc.a*0.25*(1.0-al));}`;
 const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
 try{glp=gl.createProgram();gl.attachShader(glp,sh(gl.VERTEX_SHADER,vs));gl.attachShader(glp,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(glp);if(!gl.getProgramParameter(glp,gl.LINK_STATUS))throw 0}catch(e){gl=null;return false}
 gl.getExtension('OES_element_index_uint');
 for(const m of MESH){const n=m.P.length,pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*4);
  m.P.forEach((p,k)=>{pos.set(p,k*3);nor.set(m.N[k],k*3);col.set([...m.base,0],k*4)});m.col=col;
  const b={m,pb:gl.createBuffer(),nb:gl.createBuffer(),cb:gl.createBuffer(),ib:gl.createBuffer(),idx:new Uint32Array(m.I),n:m.I.length};
  gl.bindBuffer(gl.ARRAY_BUFFER,b.pb);gl.bufferData(gl.ARRAY_BUFFER,pos,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,b.nb);gl.bufferData(gl.ARRAY_BUFFER,nor,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,b.cb);gl.bufferData(gl.ARRAY_BUFFER,col,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,b.idx,gl.DYNAMIC_DRAW);
  b.tz=new Float32Array(m.I.length/3);b.ord=new Uint32Array(m.I.length/3);glB.push(b)}
 return true}
function sortIdx(b){const m=b.m,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),P=m.P,I=m.I,nt=I.length/3;
 for(let t=0;t<nt;t++){let z=0;for(let j=0;j<3;j++){const p=P[I[t*3+j]];z+=p[1]*sp+(-p[0]*sy+p[2]*cy)*cp}b.tz[t]=z;b.ord[t]=t}
 const o=Array.from(b.ord).sort((a,c)=>b.tz[a]-b.tz[c]);for(let t=0;t<nt;t++){const s=o[t];b.idx[t*3]=I[s*3];b.idx[t*3+1]=I[s*3+1];b.idx[t*3+2]=I[s*3+2]}
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,b.idx,gl.DYNAMIC_DRAW)}
let lastSort='';
function glFrame(s){const W=gv.width,Hh=gv.height;gl.viewport(0,0,W,Hh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(glp);
 const L=k=>gl.getAttribLocation(glp,k);gl.uniform3f(gl.getUniformLocation(glp,'u'),yaw,pitch,zoom);gl.uniform2f(gl.getUniformLocation(glp,'wh'),W,Hh);
 const aP=L('p'),aN=L('n'),aC=L('c'),uA=gl.getUniformLocation(glp,'al'),vf=!!R.vf;
 const key=(yaw*50|0)+':'+(pitch*50|0)+':'+opt.glass;
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 const cut=opt.cut;gl.uniform4f(gl.getUniformLocation(glp,'cl'),CUTN[0],CUTN[1],CUTN[2],cut?1:0);
 const draw=(b,alpha,depthW)=>{const m=b.m;if(m.kind==='myo'||m.kind==='cav'){for(let k=0;k<m.P.length;k++)actColor(m,k,s,vf,m.col,k*4);gl.bindBuffer(gl.ARRAY_BUFFER,b.cb);gl.bufferSubData(gl.ARRAY_BUFFER,0,m.col)}
  gl.depthMask(depthW);gl.uniform1f(uA,alpha);gl.uniform1f(gl.getUniformLocation(glp,'cap'),cut?(m.kind==='myo'?1:m.kind==='cav'?-1:0):0);
  gl.bindBuffer(gl.ARRAY_BUFFER,b.pb);gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,b.nb);gl.enableVertexAttribArray(aN);gl.vertexAttribPointer(aN,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,b.cb);gl.enableVertexAttribArray(aC);gl.vertexAttribPointer(aC,4,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.ib);gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_INT,0)};
 for(const b of glB)if(b.m.kind!=='myo'&&b.m.kind!=='cav'&&(b.m.kind!=='valve'||cut))draw(b,1,true);
 if(cut)for(const b of glB)if(b.m.kind==='cav')draw(b,1,true);
 if(opt.glass&&!cut){if(key!==lastSort){for(const b of glB)if(b.m.kind==='myo')sortIdx(b);lastSort=key}gl.disable(gl.CULL_FACE);for(const b of glB)if(b.m.kind==='myo')draw(b,0.5,false)}
 else{for(const b of glB)if(b.m.kind==='myo')draw(b,1,true)}
 gl.depthMask(true)}
/* --- zapas: rysowanie bez WebGL --- */
function painter(s){const W=cv.width,Hh=cv.height,vf=!!R.vf,list=[],tmp=new Float32Array(4);const Lv=nrm([0.35,0.55,0.75]);
 for(const m of MESH){if(m.kind==='cav'||m.kind==='valve')continue;const S=m.P.map(p=>proj(p,W,Hh)),C=m.P.map((p,k)=>{if(m.kind!=='myo')return [...m.base,0];actColor(m,k,s,vf,tmp,0);return [tmp[0],tmp[1],tmp[2],tmp[3]]});
  for(let t=0;t<m.I.length;t+=3){const a=m.I[t],b=m.I[t+1],c=m.I[t+2],A=S[a],B=S[b],Cc=S[c];
   let n=cross([B[3]-A[3],B[4]-A[4],B[2]-A[2]],[Cc[3]-A[3],Cc[4]-A[4],Cc[2]-A[2]]);n=nrm(n);if(n[2]<0){if(!opt.glass&&m.kind!=='x')continue;n=mul(n,-1)}
   const sh=0.35+0.7*Math.max(0,dot(n,Lv)),col=[0,1,2].map(i=>Math.min(255,255*((C[a][i]+C[b][i]+C[c][i])/3*sh+(C[a][3]+C[b][3]+C[c][3])/3*0.6)));
   list.push([(A[2]+B[2]+Cc[2])/3,A,B,Cc,col,m.kind==='myo'&&opt.glass?0.4:1])}}
 list.sort((p,q)=>p[0]-q[0]);for(const [,A,B,Cc,c,al] of list){cx.fillStyle=`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${al})`;cx.beginPath();cx.moveTo(A[0],A[1]);cx.lineTo(B[0],B[1]);cx.lineTo(Cc[0],Cc[1]);cx.closePath();cx.fill();if(al===1){cx.strokeStyle=cx.fillStyle;cx.lineWidth=0.5;cx.stroke()}}}
function frame3d(){const W=cv.width,Hh=cv.height,s=state(R,T);cx.clearRect(0,0,W,Hh);
 if(opt.tor)torso(W,Hh,'back');
 if(gl)glFrame(s);else painter(s);
 if(opt.con)conduction(W,Hh,s);
 if(opt.lab)labels(W,Hh);
 if(opt.tor){torso(W,Hh,'front');electrodes(W,Hh)}
 leadAxis(W,Hh);
 if(opt.vec)vector(W,Hh);
 if(opt.mini)miniEcg(W,Hh)}
function line3(a,b,W,Hh,st,w){const A=proj(a,W,Hh),B=proj(b,W,Hh);cx.strokeStyle=st;cx.lineWidth=w;cx.beginPath();cx.moveTo(A[0],A[1]);cx.lineTo(B[0],B[1]);cx.stroke()}
function poly(P,W,Hh,st,w,from=0,to=1){if(to<=from)return;const n=P.length-1,i0=Math.floor(from*n),i1=Math.ceil(to*n);cx.strokeStyle=st;cx.lineWidth=w;cx.beginPath();
 const at=f=>{const x=f*n,i=Math.min(n-1,Math.floor(x)),t=x-i;return add(mul(P[i],1-t),mul(P[i+1],t))};
 let q=proj(at(from),W,Hh);cx.moveTo(q[0],q[1]);for(let i=i0+1;i<i1;i++){q=proj(P[i],W,Hh);cx.lineTo(q[0],q[1])}q=proj(at(to),W,Hh);cx.lineTo(q[0],q[1]);cx.stroke();return q}
/* iskry: [ścieżka, odniesienie (a – od P, v – od QRS), start ms, koniec ms] */
function sparks(s){const b=s.beat||{},k=s.k,out=[];const pr=b.q!=null&&b.p!=null?b.q-b.p:null;
 if(!R.vf&&!['AF','AFL'].includes(R.key)&&s.ta<400){out.push(['ant','a',0,38],['mid','a',0,42],['post','a',0,46],['bach','a',8,52]);
  const avEnd=pr!=null?pr-40:170;out.push(['his','a',44,avEnd,pr==null?'block':'']);
  if(R.key==='WPW')out.push(['acc','a',28,50])}
 if(!R.vf&&s.tv<300&&k!=='VT'){const lb=k==='LBBB',rb=k==='RBBB';
  out.push(['rbb','v',-22,10,rb?'block':''],['lbb','v',-22,-10,lb?'block':'']);if(!lb)out.push(['laf','v',-10,10],['lpf','v',-10,12]);
  for(let i=0;i<PK.length;i++){const lv=Math.cos(i/12*2*Math.PI)<GROOVE;if((lv&&lb)||(!lv&&rb))continue;out.push(['pk'+i,'v',8+(i%3)*3,40+(i%4)*4])}}
 return out}
const PTH=k=>k.startsWith('pk')?PK[+k.slice(2)]:k==='acc'?crPath(ACC,6):CPTS[k];
function conduction(W,Hh,s){const k=Math.min(W,Hh)/600;cx.lineCap='round';cx.lineJoin='round';
 for(const P of Object.values(CPTS))poly(P,W,Hh,'rgba(255,245,200,.42)',2*k*zoom);for(const P of PK)poly(P,W,Hh,'rgba(255,245,200,.2)',1.2*k*zoom);
 if(R.key==='WPW')poly(crPath(ACC,6),W,Hh,'rgba(255,120,120,.6)',2*k*zoom);
 for(const [key,ref,t0,t1,flag] of sparks(s)){const t=ref==='a'?s.ta:s.tv;if(t<t0)continue;const P=PTH(key);if(!P)continue;
  const dur=Math.max(1,t1-t0),f=Math.min(1,(t-t0)/dur),done=t>t1;
  if(done&&t>t1+120)continue;
  const lit=done?'rgba(255,214,40,'+Math.max(0,0.8-(t-t1)/150)+')':'rgba(255,214,40,.9)';
  if(flag==='block'){const end=poly(P,W,Hh,lit,3*k*zoom,0,Math.min(f,0.35));if(f>=0.35&&end){cx.strokeStyle='#ff4d4d';cx.lineWidth=3.5*k;const r=7*k*zoom;cx.beginPath();cx.moveTo(end[0]-r,end[1]-r);cx.lineTo(end[0]+r,end[1]+r);cx.moveTo(end[0]+r,end[1]-r);cx.lineTo(end[0]-r,end[1]+r);cx.stroke()}continue}
  const q=poly(P,W,Hh,lit,(key.startsWith('pk')?2:3.4)*k*zoom,Math.max(0,f-0.45),f);
  if(!done&&q){const g=cx.createRadialGradient(q[0],q[1],0,q[0],q[1],14*k*zoom);g.addColorStop(0,'rgba(255,255,230,1)');g.addColorStop(0.35,'rgba(255,214,40,.8)');g.addColorStop(1,'rgba(255,214,40,0)');cx.fillStyle=g;cx.beginPath();cx.arc(q[0],q[1],14*k*zoom,0,7);cx.fill()}}
 if(R.key==='AF'){for(let i=0;i<7;i++){const c=i%2?RAc:LAc,a=T*0.004*(1+i*0.37)+i*2,p=add(c,[Math.cos(a)*0.3*HS,Math.sin(a*1.3)*0.25*HS,Math.sin(a)*0.3*HS]),q=proj(p,W,Hh);cx.fillStyle='rgba(255,214,40,.75)';cx.beginPath();cx.arc(q[0],q[1],4*k*zoom,0,7);cx.fill()}}
 if(R.key==='AFL'){const a=T/200*2*Math.PI,c=W3([-0.3,-0.02,0.12]),p=add(c,[Math.cos(a)*0.32*HS,Math.sin(a)*0.12*HS,Math.sin(a)*0.25*HS]),q=proj(p,W,Hh);const g=cx.createRadialGradient(q[0],q[1],0,q[0],q[1],14*k*zoom);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,214,40,0)');cx.fillStyle=g;cx.beginPath();cx.arc(q[0],q[1],14*k*zoom,0,7);cx.fill()}
 if(s.k==='VT'&&s.tv<200){const q=proj(LOC(-0.6,-0.3,-0.55),W,Hh),r=(8+s.tv*0.25)*k*zoom;cx.strokeStyle=`rgba(255,214,40,${Math.max(0,1-s.tv/200)})`;cx.lineWidth=3*k;cx.beginPath();cx.arc(q[0],q[1],r,0,7);cx.stroke()}
 for(const [p,lab,lit] of [[SA,'SA',s.ta>=0&&s.ta<40&&!['AF','AFL'].includes(R.key)],[AVN,'AV',s.ta>=40&&s.ta<160]]){const q=proj(p,W,Hh);cx.fillStyle=lit?'#ffd21f':'#fff';cx.beginPath();cx.arc(q[0],q[1],5.5*k*zoom,0,7);cx.fill();if(!opt.lab){cx.font=`700 ${12*k+2}px system-ui,sans-serif`;cx.fillText(lab,q[0]+8,q[1]-6)}}}
function phase(s){
 if(R.vf)return '<b>Migotanie komór</b> – chaotyczne, niezorganizowane pobudzenia; komory nie kurczą się skutecznie.';
 const K=KIND[s.k]||KIND.N,tv=s.tv,ta=s.ta;
 if(tv>=0&&tv<K.dur)return s.k==='VT'?'<b>Szeroki QRS</b> – pobudzenie startuje w mięśniu komory i szerzy się wolno, poza układem przewodzącym.':'<b>Zespół QRS</b> – depolaryzacja komór: najpierw przegroda (od lewej do prawej), potem koniuszek i ściany boczne, na końcu podstawa.';
 if(tv>=K.dur&&tv<K.T[0]-K.T[1]*1.3)return '<b>Odcinek ST</b> – całe komory są pobudzone (faza plateau): wektor jest prawie zerowy, więc zapis wraca do linii izoelektrycznej.';
 if(tv>=K.T[0]-K.T[1]*1.3&&tv<K.T[0]+K.T[1]*1.6)return '<b>Załamek T</b> – repolaryzacja komór. Biegnie od nasierdzia do wsierdzia, dlatego T ma zwykle ten sam kierunek co QRS.';
 if(R.key==='AF')return '<b>Fale f</b> – przedsionki migoczą chaotycznie, brak załamka P; do komór przechodzą przypadkowe pobudzenia.';
 if(R.key==='AFL')return '<b>Fale trzepotania</b> – fala krąży wokół zastawki trójdzielnej ok. 300 razy na minutę.';
 if(ta>=0&&ta<110)return '<b>Załamek P</b> – depolaryzacja przedsionków: fala rusza z węzła zatokowego, a pęczkiem Bachmanna przechodzi do lewego przedsionka.';
 const b=s.beat;if(b&&ta>=110&&ta<450&&(b.q==null||b.q>T))return b.q==null?'<b>Zablokowane pobudzenie</b> – impuls z przedsionków nie przechodzi do komór (blok AV).':'<b>Odcinek PR</b> – impuls zwalnia w węźle przedsionkowo-komorowym, żeby komory zdążyły się napełnić krwią.';
 return '<b>Linia izoelektryczna</b> – rozkurcz: serce odpoczywa, a komory napełniają się krwią.'}
function miniEcg(W,Hh){const k=Math.min(W,Hh)/600,x0=W*0.025,y0=Hh*0.025,w=W*0.42,h=Hh*0.17,l=LEADS.find(z=>z[0]===(tab==='serce'?'II':lead))||LEADS[1],span=2400;
 cx.fillStyle='rgba(4,30,33,.72)';cx.beginPath();cx.roundRect?cx.roundRect(x0,y0,w,h,12*k):cx.rect(x0,y0,w,h);cx.fill();
 cx.strokeStyle='rgba(255,120,120,.12)';cx.lineWidth=1;for(let i=1;i<12;i++){cx.beginPath();cx.moveTo(x0+i*w/12,y0+4);cx.lineTo(x0+i*w/12,y0+h-4);cx.stroke()}
 const mid=y0+h*0.62,amp=h*0.3,X=t=>x0+8+(w-16)*(1-(T-t)/span);
 cx.strokeStyle='#7fffd4';cx.lineWidth=2*k;cx.shadowColor='#7fffd4';cx.shadowBlur=6*k;cx.beginPath();let first=true;
 for(let t=Math.max(0,T-span);t<=T;t+=6){const v=dot(H(R,t),l[1])*l.g;const y=mid-Math.max(-1.6,Math.min(1.6,v))*amp;first?cx.moveTo(X(t),y):cx.lineTo(X(t),y);first=false}cx.stroke();cx.shadowBlur=0;
 const v=dot(H(R,T),l[1])*l.g,yy=mid-Math.max(-1.6,Math.min(1.6,v))*amp;const g=cx.createRadialGradient(X(T),yy,0,X(T),yy,10*k);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(127,255,212,0)');cx.fillStyle=g;cx.beginPath();cx.arc(X(T),yy,10*k,0,7);cx.fill();
 cx.fillStyle='#cfe9e5';cx.font=`700 ${11*k+2}px system-ui,sans-serif`;cx.fillText('EKG · '+l[0],x0+10*k,y0+16*k)}
function labels(W,Hh){const k=Math.min(W,Hh)/600,fs=11*k+2.5,gap=fs+8*k;cx.font=`600 ${fs}px system-ui,sans-serif`;
 const it=(opt.cut?LBL4:LBL).map(([p,t])=>{const q=proj(p,W,Hh);return {q,t,L:q[0]<proj([0,0,0],W,Hh)[0]}});
 for(const side of [true,false]){const g=it.filter(x=>x.L===side).sort((a,b)=>a.q[1]-b.q[1]);let y=side&&opt.mini?Hh*0.22:-1e9;for(const x of g){x.y=Math.max(x.q[1],y+gap);y=x.y}
  const over=y-(Hh*0.9);if(over>0)for(const x of g)x.y-=over;
  for(const x of g){const w=cx.measureText(x.t).width,tx=side?W*0.03:W*0.97-w,lx=side?tx+w+6:tx-6;
   cx.strokeStyle='rgba(255,255,255,.45)';cx.lineWidth=1;cx.beginPath();cx.moveTo(lx,x.y);cx.lineTo(x.q[0],x.q[1]);cx.stroke();
   cx.fillStyle='rgba(6,40,44,.78)';cx.fillRect(tx-5,x.y-fs*0.85,w+10,fs*1.5);cx.fillStyle='#fff';cx.fillText(x.t,tx,x.y+fs*0.35);
   cx.fillStyle='#ffd21f';cx.beginPath();cx.arc(x.q[0],x.q[1],2.5*k+1,0,7);cx.fill()}}}
function torso(W,Hh,which){const k=Math.min(W,Hh)/600;cx.lineWidth=1.2*k;
 for(const y of [-2.5,-1.5,-0.5,0.5,1.5,2.1]){cx.beginPath();for(let i=0;i<=48;i++){const a=i/48*2*Math.PI,p=[TOR.cx+TOR.rx*Math.sin(a),y,TOR.cz+TOR.rz*Math.cos(a)],s=proj(p,W,Hh);
  const fr=s[2]>proj([TOR.cx,y,TOR.cz],W,Hh)[2];if((which==='front')!==fr){cx.moveTo(s[0],s[1]);continue}i?cx.lineTo(s[0],s[1]):cx.moveTo(s[0],s[1])}cx.strokeStyle=which==='front'?'rgba(255,255,255,.2)':'rgba(255,255,255,.08)';cx.stroke()}}
function electrodes(W,Hh){const k=Math.min(W,Hh)/600,d=LEADS.find(l=>l[0]===lead);
 const h=H(R,T);for(const [n,e] of Object.entries(EL)){const s=proj(e.p,W,Hh),act=d&&tab!=='serce'&&(d[2]===n||d[3]===n);const r=(act?11:8)*k*zoom;
  if(n!=='RL'){const pot=dot(h,nrm(e.p))*(n[0]==='V'?1.4:0.62);if(pot>0.05){const R2=r*(1.8+Math.min(2.5,pot*3)),gg=cx.createRadialGradient(s[0],s[1],r*0.6,s[0],s[1],R2);gg.addColorStop(0,`rgba(255,226,90,${Math.min(0.95,pot*1.6)})`);gg.addColorStop(1,'rgba(255,214,40,0)');cx.fillStyle=gg;cx.beginPath();cx.arc(s[0],s[1],R2,0,7);cx.fill()}}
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
  const vn=dot(H(R,T),l[1])*l.g;if(vn>0.08){sx.fillStyle=`rgba(255,200,0,${Math.min(0.9,vn*1.2)})`;sx.beginPath();sx.roundRect?sx.roundRect(col*colW+1,y0-rh*0.22-12,30,17,8):sx.rect(col*colW+1,y0-rh*0.22-12,30,17);sx.fill()}
  sx.fillStyle=hl?'#0b5258':'#555';sx.font=`${hl?800:700} 12px system-ui,sans-serif`;sx.fillText(l[0],col*colW+4,y0-rh*0.22);
  if(hl){sx.fillStyle='rgba(255,210,31,.18)';sx.fillRect(col*colW,row*rh+1,colW-4,rh-2)}
  sx.strokeStyle=hl?'#0b3b3f':'#222';sx.lineWidth=hl?1.6:1.15;sx.beginPath();
  for(let t=t0,first=true;t<=t0+WIN;t+=8){const fut=t>T;if(fut)break;const v=dot(H(R,t),l[1])*l.g;const px=x0+(t-t0)/40*mm,py=y0-v*10*mm;first?sx.moveTo(px,py):sx.lineTo(px,py);first=false}sx.stroke();
  const prev=t0-WIN;if(prev>=0){sx.strokeStyle=hl?'rgba(11,59,63,.55)':'rgba(34,34,34,.5)';sx.beginPath();let f=true;for(let t=T+60;t<=t0+WIN;t+=8){const v=dot(H(R,t-WIN),l[1])*l.g;const px=x0+(t-t0)/40*mm,py=y0-v*10*mm;f?sx.moveTo(px,py):sx.lineTo(px,py);f=false}sx.stroke()}});
 const cxp=(T-t0)/40*mm;for(let c=0;c<2;c++){sx.fillStyle='rgba(11,82,88,.25)';sx.fillRect(c*colW+pad+cxp,0,2,6*rh)}}
function loop(ts){if(!on)return;const dt=last?Math.min(60,ts-last):16;last=ts;if(play)T=(T+dt*speed)%R.L;
 if(!drag&&play&&tab!=='quiz'&&!opt.cut&&speed>=0.5)yaw+=0.0006*dt*(tab==='serce'?1:0.4);
 frame3d();strip();uiTime();raf=requestAnimationFrame(loop)}
let lastPh='';function uiTime(){const sc_=$('ekScrub');if(sc_&&play)sc_.value=Math.round(T/R.L*1000);const p=phase(state(R,T));if(p!==lastPh){lastPh=p;$('ekPh').innerHTML=p}}
function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=gv.width=r.width*d;cv.height=gv.height=r.height*d;lastSort='';drawStripBase()}
function bind(){
 root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;root.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(tab==='konczyny'&&!LEADS.slice(0,6).some(l=>l[0]===lead))lead='II';if(tab==='przed'&&!/^V/.test(lead))lead='V1';if(tab==='os')lead='I';
  if(tab==='quiz'){opt.vec=false}else opt.vec=true;root.querySelector('[data-o=vec]').setAttribute('aria-pressed',opt.vec);
  if(tab==='konczyny'||tab==='os'){yaw=0;pitch=0.05}if(tab==='przed'){yaw=0.2;pitch=0.9}
  setRhythm();txt()});
 root.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=b.dataset.o;opt[k]=!opt[k];b.setAttribute('aria-pressed',opt[k]);if(k==='cut'&&opt.cut){yaw=Math.atan2(-CUTN[0],CUTN[2]);pitch=Math.atan2(CUTN[1],Math.hypot(CUTN[0],CUTN[2]));lastSort=''}});
 root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{if(b.dataset.view==='front'){yaw=0;pitch=0.05}else{yaw=0;pitch=1.35}});
 $('ekPlay').onclick=()=>{play=!play;$('ekPlay').textContent=play?'❚❚':'▶';$('ekPlay').setAttribute('aria-label',play?'Pauza':'Odtwarzaj');$('ekPlay').setAttribute('aria-pressed',play)};
 const sc_=$('ekScrub');sc_.oninput=()=>{play=false;$('ekPlay').textContent='▶';T=sc_.value/1000*R.L;trail=[]};
 root.querySelectorAll('[data-spd]').forEach(b=>b.onclick=()=>{speed=+b.dataset.spd;root.querySelectorAll('[data-spd]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 const box=$('ek3d');
 box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={x:e.clientX,y:e.clientY,yaw,pitch};box.setPointerCapture(e.pointerId)});
 box.addEventListener('pointermove',e=>{if(!drag)return;if(e.buttons===0){drag=null;return}yaw=drag.yaw+(e.clientX-drag.x)*0.01;pitch=Math.max(-1.45,Math.min(1.45,drag.pitch+(e.clientY-drag.y)*0.01))});
 const end=()=>{drag=null};box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);box.addEventListener('lostpointercapture',end);
 box.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(0.6,Math.min(2.2,zoom*(e.deltaY<0?1.08:0.93)))},{passive:false});
 sc.addEventListener('click',e=>{if(!geo)return;const r=sc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,col=x<geo.colW?0:1,row=Math.min(5,Math.floor(y/geo.rh));lead=LEADS[col*6+row][0];
  root.querySelectorAll('[data-lead]').forEach(z=>z.setAttribute('aria-pressed',z.dataset.lead===lead));bindLeads()});
 addEventListener('resize',()=>{if(on)size()})}
function show(){const v=$('v-ekg');if(!v)return;css();if(!root){root=v;v.innerHTML=html();cv=$('ekC');gv=$('ekG');cx=cv.getContext('2d');glInit();sc=$('ekS');sx=sc.getContext('2d');bind();setRhythm();txt()}
 on=true;last=0;requestAnimationFrame(()=>{size();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)})}
function hide(){on=false;cancelAnimationFrame(raf)}
/* Statyczny zapis do quizów kursu: wybrane odprowadzenia, 25 mm/s, 10 mm/mV */
function drawStatic(c,key,leads=['I','II','III','aVF','V1','V5'],ms=5000){const R0=build(key,45),dpr=Math.min(2,devicePixelRatio||1),W=c.clientWidth||600;if(W<560)ms=Math.min(ms,3600);const pad=34,mm=(W-pad-6)/(ms/40),rh=Math.max(64,Math.min(110,16*mm)),H0=leads.length*rh;
 c.width=W*dpr;c.height=H0*dpr;c.style.height=H0+'px';const x=c.getContext('2d');x.scale(dpr,dpr);x.fillStyle='#fff';x.fillRect(0,0,W,H0);
 for(let i=0;i*mm<=W;i++){x.strokeStyle=i%5?'#fbe3e3':'#f4b9b9';x.lineWidth=i%5?0.5:0.9;x.beginPath();x.moveTo(pad+i*mm,0);x.lineTo(pad+i*mm,H0);x.stroke()}
 for(let j=0;j*mm<=H0;j++){x.strokeStyle=j%5?'#fbe3e3':'#f4b9b9';x.lineWidth=j%5?0.5:0.9;x.beginPath();x.moveTo(pad,j*mm);x.lineTo(W,j*mm);x.stroke()}
 leads.forEach((n,r)=>{const l=LEADS.find(z=>z[0]===n);if(!l)return;const y0=r*rh+rh*0.6;x.fillStyle='#555';x.font='700 12px system-ui,sans-serif';x.fillText(n,4,y0-rh*0.2);
  x.save();x.beginPath();x.rect(0,r*rh,W,rh);x.clip();x.strokeStyle='#222';x.lineWidth=1.2;x.beginPath();for(let t=600,f=true;t<=600+ms;t+=6){const v=dot(H(R0,t),l[1])*l.g;const px=pad+(t-600)/40*mm,py=y0-v*10*mm;f?x.moveTo(px,py):x.lineTo(px,py);f=false}x.stroke();x.restore()})}
function open(t,p){tab=t||'serce';if(p)pat=p;if(root){root.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tab===tab));setRhythm();txt()}}
return {show,hide,drawStatic,open,PD,_t:()=>({T,R,lead,tab,yaw,gl:!!gl,tris:MESH.reduce((a,m)=>a+m.I.length/3,0)})};
})();
