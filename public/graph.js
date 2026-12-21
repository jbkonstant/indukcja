/* Mapa wiedzy – graf w stylu Obsidian Graph View.
   Budowany na bieżąco z danych przedmiotów (moduły, pojęcia, fiszki), więc rośnie razem z treścią.
   Postęp: jasność i poświata węzła = odsetek fiszek ocenionych „Wiem”. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const TAU=Math.PI*2;
const COL={dim:[86,141,140],mid:[127,209,200],hi:[255,210,31],line:[207,233,229],coral:[255,107,91]};
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const rgba=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
const progCol=p=>p<=0?COL.dim:p<.75?mix(COL.dim,COL.mid,Math.min(1,p/.75)):mix(COL.mid,COL.hi,(p-.75)/.25);

let ORDER=[],frame=0,A,root,cv,ctx,W=0,H=0,DPR=1,nodes=[],edges=[],byId={},adj=new Map();
let cam={x:0,y:0,k:.62},camT={x:0,y:0,k:.62},alpha=1,hover=null,sel=null,drag=null,pan=null,pinch=null,ptrs=new Map();
let running=false,visible=true,t0=performance.now(),built=false,filter=null,raf=0,lastSig='';
const sprites={};

/* ---------- dane ---------- */
function build(){
 const {SUBJ,DECKS}=A;nodes=[];edges=[];byId={};adj=new Map();
 const add=n=>{n.x=n.x??0;n.y=n.y??0;n.vx=0;n.vy=0;n.deg=0;n.born=0;byId[n.id]=n;nodes.push(n);return n};
 const link=(a,b,kind)=>{if(!a||!b||a===b)return;const key=a.id<b.id?a.id+'|'+b.id:b.id+'|'+a.id;if(adj.has(key))return;adj.set(key,1);edges.push({a,b,kind});a.deg++;b.deg++};
 const subs=Object.values(SUBJ),R0=260;
 subs.forEach((S,i)=>{
  const ang=-Math.PI/2+i*TAU/subs.length,sx=Math.cos(ang)*R0,sy=Math.sin(ang)*R0;
  const sn=add({id:'s:'+S.id,type:'s',sid:S.id,label:S.name,x:sx,y:sy,order:0});
  const cards=(DECKS[S.id]||{cards:[]}).cards;
  let prev=null;
  S.PATH.forEach((m,j)=>{
   const a2=ang+(j/S.PATH.length-.5)*1.6,rr=R0+110+(j%3)*26;
   const mn=add({id:'m:'+S.id+':'+m,type:'m',sid:S.id,label:m,x:Math.cos(a2)*rr,y:Math.sin(a2)*rr,order:1+j*.04});
   mn.cards=cards.filter(c=>c.s===m);
   const L=(S.LESSONS||[]).find(l=>l.s===m);mn.text=L?L.c.map(c=>c[0]+' '+c[1]).join(' '):'';mn.lead=L&&L.lead||'';
   link(sn,mn,'sm');if(prev)link(prev,mn,'mm');prev=mn});
  const mods=nodes.filter(n=>n.type==='m'&&n.sid===S.id);
  (S.TERMS||[]).forEach((t,j)=>{
   let re;try{re=new RegExp(t[2],'iu')}catch(e){return}
   const hits=mods.filter(m=>re.test(m.text)||m.cards.some(c=>re.test(c.q+' '+c.a)));
   const base=hits[0]||sn,jit=(j*137.5)%360*Math.PI/180;
   const tn=add({id:'t:'+S.id+':'+t[0],type:'t',sid:S.id,tm:t[0],label:t[1],def:t[3],re,x:base.x+Math.cos(jit)*40,y:base.y+Math.sin(jit)*40,order:2+j*.004});
   tn.cards=cards.filter(c=>re.test(c.q+' '+c.a));
   if(hits.length)hits.slice(0,4).forEach(m=>link(m,tn,'mt'));else link(sn,tn,'st')});
  const terms=nodes.filter(n=>n.type==='t'&&n.sid===S.id);
  for(const a of terms)for(const b of terms)if(a!==b&&b.re.test(a.def||''))link(a,b,'tt');
 });
 /* mosty między przedmiotami: to samo pojęcie w dwóch przedmiotach */
 const byName={};for(const n of nodes)if(n.type==='t'){const k=n.label.toLowerCase();(byName[k]=byName[k]||[]).push(n)}
 for(const g of Object.values(byName))for(let i=1;i<g.length;i++)if(g[i].sid!==g[0].sid)link(g[0],g[i],'x');
 for(const n of nodes)n.r=n.type==='s'?13:n.type==='m'?6.2+Math.min(4,n.cards.length/25):2.6+Math.min(3.4,n.deg*.45);
 nodes.forEach((n,i)=>{n.born=n.order*260+(n.type==='t'?(i%40)*6:0)});
 ORDER=nodes.slice().sort((a,b)=>(a.type==='t'?0:a.type==='m'?1:2)-(b.type==='t'?0:b.type==='m'?1:2));
 progress();built=true;alpha=1;
}
function progress(){
 const {DECKS,known,prog}=A,P=prog();
 const frac=cs=>{if(!cs||!cs.length)return null;let k=0;for(const c of cs)if(known(P[c.k]))k++;return k/cs.length};
 for(const n of nodes){if(n.type==='m'||n.type==='t'){n.p=frac(n.cards);n.kn=n.cards?n.cards.filter(c=>known(P[c.k])).length:0}}
 for(const n of nodes)if(n.type==='s'){const cs=(DECKS[n.sid]||{cards:[]}).cards;n.cards=cs;n.p=frac(cs)||0;n.kn=cs.filter(c=>known(P[c.k])).length}
 for(const n of nodes)if(n.type==='t'&&n.p==null){const ms=neighbors(n).filter(x=>x.type==='m'&&x.p!=null);n.p=ms.length?ms.reduce((a,x)=>a+x.p,0)/ms.length:0}
 for(const n of nodes){if(n.p==null)n.p=0;n.pv=n.pv??n.p}
}
const neighbors=n=>{const out=[];for(const e of edges){if(e.a===n)out.push(e.b);else if(e.b===n)out.push(e.a)}return out};

/* ---------- symulacja sił ---------- */
const LEN={sm:95,mm:62,mt:42,st:70,tt:58,x:150},STR={sm:.05,mm:.06,mt:.04,st:.02,tt:.012,x:.004};
function tick(){
 const N=nodes.length,cut=340*340;
 for(let i=0;i<N;i++){const a=nodes[i];for(let j=i+1;j<N;j++){const b=nodes[j];let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;if(d2>cut)continue;if(d2<1){dx=Math.random()-.5;dy=Math.random()-.5;d2=1}
  const f=(a.type==='s'||b.type==='s'?2600:a.type==='m'||b.type==='m'?700:380)/d2*alpha,d=Math.sqrt(d2),fx=dx/d*f,fy=dy/d*f;a.vx-=fx;a.vy-=fy;b.vx+=fx;b.vy+=fy}}
 for(const e of edges){const a=e.a,b=e.b;let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;const f=(d-LEN[e.kind])*STR[e.kind]*alpha,fx=dx/d*f,fy=dy/d*f;a.vx+=fx;a.vy+=fy;b.vx-=fx;b.vy-=fy}
 for(const n of nodes){const g=n.type==='s'?.0022:.0007;n.vx-=n.x*g*alpha;n.vy-=n.y*g*alpha;
  if(n===drag?.n){n.vx=n.vy=0;continue}n.vx*=.58;n.vy*=.58;n.x+=Math.max(-30,Math.min(30,n.vx));n.y+=Math.max(-30,Math.min(30,n.vy))}
 alpha=Math.max(alpha*.985,drag?.3:0);
}

/* ---------- rysowanie ---------- */
function sprite(c,r){const key=c.join()+r;if(sprites[key])return sprites[key];const s=Math.ceil(r*2*DPR),o=document.createElement('canvas');o.width=o.height=s;const g=o.getContext('2d'),gr=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);gr.addColorStop(0,rgba(c,.55));gr.addColorStop(.35,rgba(c,.16));gr.addColorStop(1,rgba(c,0));g.fillStyle=gr;g.fillRect(0,0,s,s);return sprites[key]=o}
const FONT=()=>getComputedStyle(document.body).fontFamily;let font='system-ui';
function draw(now){
 const t=(now-t0);ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
 cam.k+=(camT.k-cam.k)*.18;cam.x+=(camT.x-cam.x)*.18;cam.y+=(camT.y-cam.y)*.18;
 const k=cam.k,ox=W/2+cam.x,oy=H/2+cam.y,X=n=>ox+n.x*k,Y=n=>oy+n.y*k;
 const focus=sel||hover,nb=focus?new Set(neighbors(focus).concat(focus)):null;
 const shown=n=>t>=n.born&&(!filter||n.sid===filter||(nb&&nb.has(n)));
 /* krawędzie */
 ctx.lineCap='round';
 for(const e of edges){if(!shown(e.a)||!shown(e.b))continue;{const ax=X(e.a),bx=X(e.b),ay=Y(e.a),by=Y(e.b);if((ax<0&&bx<0)||(ax>W&&bx>W)||(ay<0&&by<0)||(ay>H&&by>H))continue}const hot=focus&&(e.a===focus||e.b===focus);
  const base=e.kind==='x'?.16:e.kind==='sm'?.2:e.kind==='mm'?.22:.09;let a=nb&&!hot?base*.25:hot?.75:base;
  const grow=Math.min(1,(t-Math.max(e.a.born,e.b.born))/700);if(grow<=0)continue;a*=grow;
  ctx.strokeStyle=hot?rgba(COL.hi,a):e.kind==='x'?rgba(COL.coral,a):rgba(COL.line,a);ctx.lineWidth=hot?1.4:e.kind==='mm'||e.kind==='sm'?1:.6;
  if(e.kind==='x')ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(X(e.a),Y(e.a));ctx.lineTo(X(e.b),Y(e.b));ctx.stroke();if(e.kind==='x')ctx.setLineDash([])}
 /* węzły */
 const LABS=[];
 for(const n of ORDER){if(!shown(n))continue;n.pv+=(n.p-n.pv)*.05;
  const x0=X(n),y0=Y(n);if(x0<-60||y0<-60||x0>W+60||y0>H+60)continue;
  const g=Math.min(1,(t-n.born)/600),e2=1-Math.pow(1-g,3);const x=X(n),y=Y(n),dimmed=nb&&!nb.has(n);
  const breathe=RM.matches?0:Math.sin(t/1400+n.x*.02)*.12;
  let r=n.r*Math.max(.55,Math.min(1.6,Math.sqrt(k)))*e2*(n===focus?1.35:1);
  const c=progCol(n.pv),glowA=dimmed?.12:1;
  if(n.pv>.05||n.type!=='t'){const gr=r*(3.2+n.pv*2.2+breathe);ctx.globalAlpha=glowA*(.35+n.pv*.65);ctx.drawImage(sprite(c,32),x-gr,y-gr,gr*2,gr*2);ctx.globalAlpha=1}
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);
  if(n.type==='s'){ctx.fillStyle=rgba(COL.hi,dimmed?.25:.95);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=rgba([7,58,62],1);ctx.stroke();ctx.beginPath();ctx.arc(x,y,r+5,0,TAU);ctx.strokeStyle=rgba(COL.hi,dimmed?.1:.35);ctx.lineWidth=1;ctx.stroke()}
  else{ctx.fillStyle=rgba(c,dimmed?.25:n.type==='m'?.95:.85);ctx.fill();if(n.type==='m'){ctx.lineWidth=1.2;ctx.strokeStyle=rgba([7,58,62],.9);ctx.stroke();
   if(n.pv>0&&n.pv<1){ctx.beginPath();ctx.arc(x,y,r+3,-Math.PI/2,-Math.PI/2+TAU*n.pv);ctx.strokeStyle=rgba(COL.hi,dimmed?.2:.85);ctx.lineWidth=1.6;ctx.stroke()}}}
  /* etykiety */
  const lab=n.type==='s'||(n.type==='m'&&k>.72)||(n.type==='t'&&k>1.55)||n===focus||(nb&&nb.has(n)&&k>.45);
  if(lab&&g>.6)LABS.push({n,x,y,r,dimmed,pri:n===focus?0:n.type==='s'?1:nb&&nb.has(n)?(n.type==='m'?2:3):n.type==='m'?4:5});
  if(false){const fs=n.type==='s'?15:n.type==='m'?12:11;ctx.font=`${n.type==='s'?700:n.type==='m'?600:500} ${fs}px ${font}`;ctx.textAlign='center';ctx.textBaseline='top';
   const txt=n.label.length>34&&n!==focus?n.label.slice(0,32)+'…':n.label,ly=y+r+(n.type==='s'?9:5);
   ctx.globalAlpha=dimmed?.25:(n.type==='t'&&n!==focus&&!(nb&&nb.has(n))?.7:1);ctx.lineWidth=3.5;ctx.strokeStyle='rgba(11,82,88,.85)';ctx.strokeText(txt,x,ly);ctx.fillStyle=n===focus?'#ffd21f':n.type==='s'?'#ffffff':'#e8f6f3';ctx.fillText(txt,x,ly);ctx.globalAlpha=1}}

 LABS.sort((a,b)=>a.pri-b.pri);const boxes=[];
 for(const L of LABS){const n=L.n,fs=n.type==='s'?15:n.type==='m'?12:11;ctx.font=`${n.type==='s'?700:n.type==='m'?600:500} ${fs}px ${font}`;
  const txt=n.label.length>34&&L.pri!==0?n.label.slice(0,32)+'…':n.label,w=ctx.measureText(txt).width,ly=L.y+L.r+(n.type==='s'?9:5);
  const bx={x0:L.x-w/2-3,x1:L.x+w/2+3,y0:ly-2,y1:ly+fs+3};
  if(L.pri>0&&boxes.some(b=>bx.x0<b.x1&&bx.x1>b.x0&&bx.y0<b.y1&&bx.y1>b.y0))continue;boxes.push(bx);
  ctx.textAlign='center';ctx.textBaseline='top';ctx.globalAlpha=L.dimmed?.25:(n.type==='t'&&L.pri>3?.7:1);
  ctx.lineWidth=3.5;ctx.strokeStyle='rgba(11,82,88,.85)';ctx.strokeText(txt,L.x,ly);ctx.fillStyle=L.pri===0?'#ffd21f':n.type==='s'?'#ffffff':'#e8f6f3';ctx.fillText(txt,L.x,ly);ctx.globalAlpha=1}
}
function loop(now){raf=0;if(!visible||!running)return;if(autoFit&&!userMoved&&alpha<.08&&performance.now()-t0>1200){autoFit=false;fit()}
 const steps=alpha>.02?(alpha>.5?3:1):0;for(let i=0;i<steps;i++)tick();
 const idle=!steps&&Math.abs(camT.k-cam.k)<.001&&Math.abs(camT.x-cam.x)<.3&&Math.abs(camT.y-cam.y)<.3&&now-t0>4000;
 if(!idle||RM.matches||(frame++%3===0))draw(now);
 if(idle&&RM.matches){raf=0;return}
 raf=requestAnimationFrame(loop)}
function kick(a){alpha=Math.max(alpha,a||.25);if(!raf&&running&&visible)raf=requestAnimationFrame(loop)}

/* ---------- interakcja ---------- */
const toWorld=(sx,sy)=>({x:(sx-W/2-cam.x)/cam.k,y:(sy-H/2-cam.y)/cam.k});
function pick(sx,sy){const w=toWorld(sx,sy),t=performance.now()-t0;let best=null,bd=1e9;for(const n of nodes){if(t<n.born||(filter&&n.sid!==filter))continue;const d=Math.hypot(n.x-w.x,n.y-w.y),rr=(n.r+6)/Math.min(1,cam.k);if(d<rr&&d<bd){bd=d;best=n}}return best}
function rel(e){const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
function setZoom(k,sx,sy){k=Math.max(.25,Math.min(4,k));const w=toWorld(sx,sy);camT.k=k;camT.x=sx-W/2-w.x*k;camT.y=sy-H/2-w.y*k;kick(0)}
function bind(){
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);const [x,y]=rel(e);ptrs.set(e.pointerId,{x,y});
  if(ptrs.size===2){const [p1,p2]=[...ptrs.values()];pinch={d:Math.hypot(p1.x-p2.x,p1.y-p2.y),k:camT.k};drag=null;pan=null;return}
  const n=pick(x,y);if(n){drag={n,x,y,moved:false};kick(.3)}else userMoved=true;pan={x,y,cx:camT.x,cy:camT.y,moved:false}});
 cv.addEventListener('pointermove',e=>{const [x,y]=rel(e);if((drag||pan)&&e.buttons===0&&e.pointerType==='mouse'){drag=null;pan=null;ptrs.clear()}if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x,y});
  if(pinch&&ptrs.size===2){const [p1,p2]=[...ptrs.values()];setZoom(pinch.k*Math.hypot(p1.x-p2.x,p1.y-p2.y)/pinch.d,(p1.x+p2.x)/2,(p1.y+p2.y)/2);return}
  if(drag){if(Math.hypot(x-drag.x,y-drag.y)>4)drag.moved=true;if(drag.moved){const w=toWorld(x,y);drag.n.x=w.x;drag.n.y=w.y;kick(.3)}return}
  if(pan){const dx=x-pan.x,dy=y-pan.y;if(Math.hypot(dx,dy)>3)pan.moved=true;camT.x=pan.cx+dx;camT.y=pan.cy+dy;cam.x=camT.x;cam.y=camT.y;kick(0);return}
  const n=pick(x,y);if(n!==hover){hover=n;cv.style.cursor=n?'pointer':'grab';tip(n,x,y);kick(0)}else if(n)tip(n,x,y)});
 const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;
  if(drag){const n=drag.n;if(!drag.moved){select(n);center(n)}drag=null;kick(.15)}
  else if(pan){if(!pan.moved)reset();pan=null}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('lostpointercapture',e=>{ptrs.delete(e.pointerId);if(!ptrs.size){if(drag)drag=null;if(pan)pan=null}});
 cv.addEventListener('pointerleave',()=>{if(!drag&&!pan){hover=null;tip(null);kick(0)}});
 cv.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=rel(e);userMoved=true;setZoom(camT.k*Math.exp(-e.deltaY*.0015),x,y)},{passive:false});
 cv.addEventListener('dblclick',e=>{const [x,y]=rel(e);setZoom(camT.k*1.8,x,y)});
 cv.addEventListener('keydown',e=>{const s=60;if(e.key==='+'||e.key==='=')setZoom(camT.k*1.25,W/2,H/2);else if(e.key==='-')setZoom(camT.k/1.25,W/2,H/2);else if(e.key==='ArrowLeft')camT.x+=s;else if(e.key==='ArrowRight')camT.x-=s;else if(e.key==='ArrowUp')camT.y+=s;else if(e.key==='ArrowDown')camT.y-=s;else if(e.key==='Escape')reset();else return;e.preventDefault();kick(0)});
 root.querySelector('.km-fit').onclick=()=>fit();
 root.querySelector('.km-in').onclick=()=>setZoom(camT.k*1.3,W/2,H/2);
 root.querySelector('.km-out').onclick=()=>setZoom(camT.k/1.3,W/2,H/2);
 root.querySelector('.km-chips').addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(!b)return;filter=b.dataset.f||null;
  root.querySelectorAll('.km-chips button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));select(null);setTimeout(()=>fit(),30);kick(0)});
 const q=root.querySelector('.km-q');q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();const dl=root.querySelector('#kmList');
  dl.innerHTML=v.length<2?'':nodes.filter(n=>n.label.toLowerCase().includes(v)).slice(0,12).map(n=>`<option value="${A.esc(n.label)}">`).join('')});
 q.addEventListener('change',()=>{const v=q.value.trim().toLowerCase();const n=nodes.find(n=>n.label.toLowerCase()===v)||nodes.find(n=>n.label.toLowerCase().includes(v));if(n){if(filter&&n.sid!==filter){filter=null;root.querySelectorAll('.km-chips button').forEach(x=>x.setAttribute('aria-pressed',String(!x.dataset.f)))}select(n);center(n)}});
 root.querySelector('.km-panel').addEventListener('click',onPanel);
 new ResizeObserver(resize).observe(root.querySelector('.km-stage'));
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)kick(0)}).observe(root);
 document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(visible)kick(0)});
}
function tip(n,x,y){const el=root.querySelector('.km-tip');if(!n){el.classList.add('hide');return}
 const tp={s:'Przedmiot',m:'Moduł',t:'Pojęcie'}[n.type],sub=A.SUBJ[n.sid].name;
 el.innerHTML=`<small>${tp}${n.type!=='s'?' · '+A.esc(sub):''}</small><b>${A.esc(n.label)}</b>${n.cards&&n.cards.length?`<span>„Wiem” ${n.kn} z ${n.cards.length} fiszek</span>`:''}`;
 el.classList.remove('hide');const bw=root.querySelector('.km-stage').clientWidth;el.style.left=Math.min(bw-230,x+14)+'px';el.style.top=(y+14)+'px'}
function reset(){select(null);hover=null;tip(null);cv.style.cursor='grab';userMoved=false;fit()}
function focusOn(n,z){camT.k=Math.max(camT.k,z||1.25);camT.x=-n.x*camT.k;camT.y=-n.y*camT.k;kick(0)}
let userMoved=false,autoFit=true;
function fit(){if(W<50){setTimeout(fit,200);return}const vs=nodes.filter(n=>!filter||n.sid===filter);if(!vs.length)return;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const n of vs){x0=Math.min(x0,n.x);y0=Math.min(y0,n.y);x1=Math.max(x1,n.x);y1=Math.max(y1,n.y)}
 const k=Math.min(2,Math.max(.25,Math.min((W-60)/(x1-x0||1),(H-60)/(y1-y0||1))));camT.k=k;camT.x=-(x0+x1)/2*k;camT.y=-(y0+y1)/2*k;kick(0)}
function resize(){const st=root.querySelector('.km-stage');W=st.clientWidth;H=st.clientHeight;DPR=Math.min(2,devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';kick(0)}

/* ---------- panel szczegółów ---------- */
function select(n){sel=n;const p=root.querySelector('.km-panel');tip(null);
 if(!n){p.classList.add('hide');kick(0);return}
 const {esc,SUBJ}=A,S=SUBJ[n.sid],tp={s:'Przedmiot',m:'Moduł',t:'Pojęcie'}[n.type];
 const cs=(n.cards||[]),pct=cs.length?Math.round(n.kn/cs.length*100):0;
 const nbs=neighbors(n).filter(x=>x.type!=='s'||n.type==='s').sort((a,b)=>(a.type==='m'?0:1)-(b.type==='m'?0:1)).slice(0,14);
 const desc=n.type==='t'?n.def:n.type==='m'?n.lead:S.sub;
 const sample=cs.slice().sort((a,b)=>{const P=A.prog();return (A.known(P[a.k])?1:0)-(A.known(P[b.k])?1:0)}).slice(0,4);
 const btn=n.type==='s'?`<button class="pri" data-act="subj">Wejdź do przedmiotu →</button>`
  :n.type==='m'?`<button class="pri" data-act="lesson">Czytaj lekcję</button><button class="sec" data-act="cards">Fiszki (${cs.length})</button>`
  :`<button class="pri" data-act="def">Definicja i powiązania</button>${neighbors(n).find(x=>x.type==='m')?`<button class="sec" data-act="mcards">Fiszki z modułu</button>`:''}`;
 p.innerHTML=`<button class="km-x" data-act="close" aria-label="Zamknij">✕</button>
  <small class="km-tp">${tp}${n.type!=='s'?' · '+esc(S.name):''}</small><h3>${esc(n.label)}</h3>
  ${desc?`<p class="km-d">${esc(desc)}</p>`:''}
  ${cs.length?`<div class="km-pr"><span><i style="width:${pct}%"></i></span><em>„Wiem” ${n.kn} z ${cs.length} fiszek</em></div>`:'<p class="km-d" style="opacity:.7">Brak fiszek bezpośrednio o tym pojęciu.</p>'}
  <div class="km-act">${btn}</div>
  ${sample.length&&n.type!=='s'?`<h4>Fiszki</h4><div class="km-cards">${sample.map(c=>`<details><summary>${esc(c.q)}</summary><p>${esc(c.a)}</p></details>`).join('')}</div>`:''}
  ${nbs.length?`<h4>Powiązania</h4><div class="km-nb">${nbs.map(x=>`<button data-go="${esc(x.id)}" class="${x.type}">${esc(x.label)}</button>`).join('')}</div>`:''}`;
 p.classList.remove('hide');p.scrollTop=0;kick(0)}
function center(n){const wide=W>700,off=wide?Math.min(340,W*.3)/2+10:0;camT.k=Math.max(camT.k,1.1);camT.x=-n.x*camT.k-off;camT.y=-n.y*camT.k-(wide?0:H*.18);userMoved=true;kick(0)}
function onPanel(e){const go=e.target.closest('[data-go]');if(go){const n=byId[go.dataset.go];if(n){select(n);center(n)}return}
 const b=e.target.closest('[data-act]');if(!b||!sel)return;const n=sel,a=b.dataset.act;
 if(a==='close')return reset();
 const mod=n.type==='m'?n:neighbors(n).find(x=>x.type==='m');
 if(a==='subj')A.enter(n.sid);
 else if(a==='lesson')A.lesson(n.sid,n.label);
 else if(a==='cards')A.cards(n.sid,n.label);
 else if(a==='mcards'&&mod)A.cards(n.sid,mod.label);
 else if(a==='def')A.def(n.sid,n.tm)}

/* ---------- API ---------- */
window.KMAP={
 init(api,el){A=api;root=el;font=FONT();
  root.innerHTML=`<div class="km-head"><div><h2>Mapa wiedzy</h2></div>
   <div class="km-tools"><input class="km-q" type="search" list="kmList" placeholder="Szukaj pojęcia…" aria-label="Szukaj na mapie"><datalist id="kmList"></datalist></div></div>
   <div class="km-chips" role="group" aria-label="Pokaż przedmiot"><button data-f="" aria-pressed="true">Wszystko</button>${Object.values(A.SUBJ).map(s=>`<button data-f="${s.id}" aria-pressed="false">${A.esc(s.name)}</button>`).join('')}</div>
   <div class="km-stage"><canvas tabindex="0" aria-label="Interaktywna mapa wiedzy: przeciągaj, przybliżaj kółkiem myszy, kliknij punkt, aby zobaczyć materiały i fiszki"></canvas>
    <div class="km-tip hide" aria-hidden="true"></div>
    <div class="km-zoom"><button class="km-in" aria-label="Przybliż">+</button><button class="km-out" aria-label="Oddal">−</button><button class="km-fit" aria-label="Pokaż całą mapę">⤢</button></div>
    <div class="km-legend" aria-hidden="true"><span><i class="l0"></i>nieodkryte</span><span><i class="l1"></i>w trakcie</span><span><i class="l2"></i>opanowane</span><span><i class="lx"></i>wspólne pojęcie</span></div>
    <aside class="km-panel hide" aria-live="polite"></aside></div>`;
  cv=root.querySelector('canvas');ctx=cv.getContext('2d');bind();resize();
 },
 show(){if(!root)return;const sig=Object.values(A.SUBJ).map(s=>s.id+s.PATH.length+(s.TERMS||[]).length+((A.DECKS[s.id]||{cards:[]}).cards.length)).join();
  if(!built||sig!==lastSig){lastSig=sig;build();t0=performance.now();if(RM.matches){for(let i=0;i<260;i++)tick();t0-=1e5}for(let i=0;i<80;i++)tick();cam={x:0,y:0,k:.5};camT={x:0,y:0,k:.5};autoFit=true;userMoved=false;setTimeout(fit,RM.matches?0:700)}
  else{progress();if(sel)select(sel)}
  running=true;resize();kick(.05)},
 hide(){running=false;if(raf)cancelAnimationFrame(raf);raf=0}
};
})();
