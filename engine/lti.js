/* Studovna – linear systems in the Czech control-course convention: live plots, a design tool and a drawing pad.
   Examples: engine/components.html (section „Řízení – živé grafy“). Notation: F(p), poles × , zeros ○, F_R regulator, F_S plant.

   System = { k, z:[[re,im],…], p:[[re,im],…], tau }   (time-constant form, as written by hand)
     F(p) = k · Π(zeros) / Π(poles) · e^(−τp),  a root r ≠ 0 stands for the factor (1 − p/r), a root at 0 for p;
     [re, im] with im > 0 is a complex PAIR re ± j·im (one entry, the conjugate is implied).
     So k is the gain read at low frequency: K/(Tp+1) → {k:K, p:[[-1/T,0]]},  K/p → {k:K, p:[[0,0]]}.
   Studovna.lti
     sys(spec) – accepts {k,z,p,tau} or {num,den,delay} (MATLAB style, highest power first); series(a,b,…)
     freq(G,ω) → [re,im],  bode(G,ω) → {db, deg}  (continuous phase, unstable roots and delay included)
     margins(G) → {pm, wgc, gm (dB), wpc, mm, dm, stable, P, N, Z}   Nyquist counting: P open-loop poles in the RHP,
       N encirclements of −1 in the positive (counter-clockwise) sense, Z = P − N closed-loop poles in the RHP
     closedPoles(G), step(G,{loop, t, n}) → {t:[…], y:[…]},  stepZ(num, den, n) (difference equation, z⁻¹ form)
     tex(G, 'F_S') → LaTeX in time-constant form;  poly(G) → {num, den} in the same form
     plot(el, spec) → {set(spec)}   one live plot; spec.kind:
       'bode'    combined Bode plot of the courses at FEKT: |F| [dB] on the left, phase on the right, phase axis REVERSED
                 (more negative = higher) and 0 dB aligned with −180°, 20 dB ↔ 90°. The phase margin is then the gap between
                 the phase curve and the 0 dB line at ω_ř; phase below the line at ω_ř = stable closed loop.
                 options: asym (dashed asymptotes), margins, mag:false / phase:false, w:[ω0, ω1], db:[min,max]
       'nyquist' F(jω) for ω>0 (solid, arrows) and ω<0 (dashed), −1 marked, closing arc through ∞ for poles at 0; info: P, N, Z
       'pz'      poles and zeros, stable half plane shaded; damping: ξ draws the sector of damping ≥ ξ
       'rlocus'  root locus of 1 + F(p) = 0 for the gain k ∈ (0, ∞) (k in time-constant form), closed-loop poles at the current k
       'step'    step response of F (loop:false) or of the closed loop F/(1+F) (loop:true)
       'xy'      plain axes for own curves: spec.curves = [{pts, c, dash, label}]
       every kind: curves (extra), marks [{x,y,shape:'x'|'o'|'dot'|'sq'|'+',c,label}], h, title, info
     Declarative (also in drill questions): <div data-lti='{"kind":"bode","num":[1],"den":[1,1,0],"margins":true}'></div>
   Studovna.sisotool(el, spec) – design tool in the spirit of MATLAB sisotool. On top the regulator and the plant with their
     formula and a list of what is in them (gain, zeros, poles; exact values can be typed in), exactly one of them is being
     edited. Its poles and zeros are dragged in the root locus or along ω in the Bode plot, the gain by the slider or by
     dragging the magnitude curve. The closed-loop poles are only shown. Four views form a grid of equal, aligned plots.
     spec = { plant:System, reg:System, loop:true (false = analyse one system: pz + bode + step), editPlant:true (the plant is
              the edited one at the start; false = it cannot be edited), views:['rlocus',
              'bode','step','nyquist'], presets:true, tau:true (delay slider),
              onEdit:changed=>… (called when the system starts / stops differing from the initial one) }
   Studovna.sketch(el, spec) – drawing pad for drill questions ('draw' type): the student draws a curve or places points,
     grade() compares with the reference within a tolerance band (shape and key points, not decibels).
     spec = { axes:{x,y,y2,equal}, given:[{pts,c,dash,axis}], target:{type:'fn'|'set'|'points', pts|branches, axis:'y'|'y2',
              tol, keys:[{x,y,tol,label}]}, mode:'free'|'points'|'poly' (corners joined by straight lines – asymptotes), n } – plain data, so drill sessions can be stored. */
(()=>{
const S=window.Studovna,D=document,{el,text:stext}=S.svg;
const PI=Math.PI,R2D=180/PI,LN10=Math.log(10),EPS=1e-12;
const L={};
let uid=0;
const finite=Number.isFinite;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

/* ================= numbers and polynomials ================= */
const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const cdv=(a,b)=>{const q=b[0]*b[0]+b[1]*b[1];return [(a[0]*b[0]+a[1]*b[1])/q,(a[1]*b[0]-a[0]*b[1])/q]};
const pval=(p,z)=>{let r=0,i=0;for(const c of p){const t=r*z[0]-i*z[1]+c;i=r*z[1]+i*z[0];r=t}return [r,i]};
const conv=(a,b)=>{const r=new Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r};
const padL=(a,n)=>a.length>=n?a:new Array(n-a.length).fill(0).concat(a);
const addP=(a,b)=>{const n=Math.max(a.length,b.length),A=padL(a,n),B=padL(b,n);return A.map((x,i)=>x+B[i])};
const trimP=p=>{const m=Math.max(...p.map(Math.abs))||1;let i=0;while(i<p.length-1&&Math.abs(p[i])<=1e-13*m)i++;return p.slice(i)};
const toNums=v=>typeof v==='string'?v.trim().split(/[\s,]+/).filter(Boolean).map(Number):Array.isArray(v)?v.map(Number):[Number(v)];
/* roots of a real polynomial (highest power first) – Aberth–Ehrlich; init = previous roots for smooth continuation */
function roots(p,init){p=trimP(toNums(p));const n=p.length-1;if(n<1)return [];
 const a=p.map(c=>c/p[0]);
 if(n===1)return [[-a[1],0]];
 if(n===2){const b=a[1],c=a[2],d=b*b-4*c;if(d>=0){const q=-(b+(b>=0?1:-1)*Math.sqrt(d))/2;const r1=q,r2=q!==0?c/q:0;return [[r1,0],[r2,0]]}
  return [[-b/2,Math.sqrt(-d)/2],[-b/2,-Math.sqrt(-d)/2]]}
 const da=a.slice(0,-1).map((c,i)=>c*(n-i));
 let x;
 if(init&&init.length===n&&init.every(r=>finite(r[0])&&finite(r[1])))x=init.map((r,i)=>[r[0]+1e-9*(i+1),r[1]+1e-9*(i%2?1:-1)]);
 else{let rad=0;for(let i=1;i<=n;i++)rad=Math.max(rad,Math.abs(a[i])**(1/i));rad=rad||1;
  x=Array.from({length:n},(_,k)=>{const t=2*PI*k/n+.4;return [rad*Math.cos(t),rad*Math.sin(t)]})}
 for(let it=0;it<300;it++){let mv=0;
  for(let k=0;k<n;k++){const v=pval(a,x[k]),dv=pval(da,x[k]);if(v[0]===0&&v[1]===0)continue;
   const ratio=cdv(v,dv);let s=[0,0];for(let j=0;j<n;j++)if(j!==k){const d=[x[k][0]-x[j][0],x[k][1]-x[j][1]],q=d[0]*d[0]+d[1]*d[1];if(q>0){s[0]+=d[0]/q;s[1]-=d[1]/q}}
   const den=[1-(ratio[0]*s[0]-ratio[1]*s[1]),-(ratio[0]*s[1]+ratio[1]*s[0])],w=cdv(ratio,den);
   if(!finite(w[0])||!finite(w[1]))continue;x[k]=[x[k][0]-w[0],x[k][1]-w[1]];mv=Math.max(mv,Math.hypot(w[0],w[1])/(1+Math.hypot(x[k][0],x[k][1])))}
  if(mv<1e-14)break}
 /* clean: nearly real → real; keep conjugate symmetry */
 return x.map(r=>[r[0],Math.abs(r[1])<1e-7*(1+Math.abs(r[0]))?0:r[1]])}
L.roots=roots;
/* root list (pairs as one entry with im>0) ↔ full list */
const expand=rs=>{const o=[];for(const r of rs){if(r[1]>EPS){o.push([r[0],r[1]],[r[0],-r[1]])}else o.push([r[0],0])}return o};
const compact=rs=>{const o=[];for(const r of rs){if(r[1]>EPS)o.push([r[0],r[1]]);else if(Math.abs(r[1])<=EPS)o.push([r[0],0])}return o};
/* polynomial in time-constant form from compact roots: Π (1 − p/r), p for r = 0 */
function polyTC(rs){let P=[1];for(const r of rs){const m2=r[0]*r[0]+r[1]*r[1];
  if(m2<EPS*EPS)P=conv(P,[1,0]);else if(r[1]>EPS)P=conv(P,[1/m2,-2*r[0]/m2,1]);else P=conv(P,[-1/r[0],1])}return P}
const nZero=rs=>rs.filter(r=>Math.hypot(r[0],r[1])<1e-12).length;

/* ================= systems ================= */
L.sys=sp=>{if(!sp)return {k:1,z:[],p:[],tau:0};if(sp.num!=null||sp.den!=null){const n=trimP(toNums(sp.num??1)),d=trimP(toNums(sp.den??1));
  const lo=q=>{for(let i=q.length-1;i>=0;i--)if(Math.abs(q[i])>1e-14)return q[i];return 0};
  return {k:lo(n)/lo(d),z:compact(roots(n)),p:compact(roots(d)),tau:+(sp.delay??sp.tau??0)}}
 return {k:sp.k??1,z:(sp.z||[]).map(r=>[+r[0],Math.abs(+r[1]||0)]),p:(sp.p||[]).map(r=>[+r[0],Math.abs(+r[1]||0)]),tau:+(sp.tau||0)}};
L.series=(...Gs)=>Gs.map(L.sys).reduce((A,B)=>({k:A.k*B.k,z:[...A.z,...B.z],p:[...A.p,...B.p],tau:(A.tau||0)+(B.tau||0)}));
L.poly=G=>({num:polyTC(G.z).map(c=>c*G.k),den:polyTC(G.p),delay:G.tau||0});
/* one factor (1 − jω/r) or a pair: [ln|·|, arg] – the argument is continuous in ω (a stable root never jumps) */
function fac(r,w){const m2=r[0]*r[0]+r[1]*r[1];
 if(m2<EPS*EPS)return [Math.log(w),PI/2];
 if(r[1]>EPS){const re=1-w*w/m2,im=-2*r[0]*w/m2;let ph=Math.atan2(im,re);if(Math.abs(r[0])<1e-12*Math.sqrt(m2))ph=w*w>m2?PI:0;else if(r[0]<0&&ph<0)ph+=2*PI;else if(r[0]>0&&ph>0)ph-=2*PI;return [.5*Math.log(re*re+im*im),ph]}
 const t=-w/r[0];return [.5*Math.log(1+t*t),Math.atan(t)]}
L.bode=(G,w)=>{if(!G.z||!G.p)G=L.sys(G);let lm=Math.log(Math.abs(G.k)||1e-300),ph=G.k<0?-PI:0;for(const r of G.z){const f=fac(r,w);lm+=f[0];ph+=f[1]}for(const r of G.p){const f=fac(r,w);lm-=f[0];ph-=f[1]}
 ph-=w*(G.tau||0);return {db:20*lm/LN10,deg:ph*R2D,mag:Math.exp(lm),ph}};
L.freq=(G,w)=>{const b=L.bode(G,w);return [b.mag*Math.cos(b.ph),b.mag*Math.sin(b.ph)]};
/* asymptotic magnitude in dB */
L.asym=(G,w)=>{if(!G.z||!G.p)G=L.sys(G);let d=20*Math.log10(Math.abs(G.k)||1e-300);const f=(r,s)=>{const m=Math.hypot(r[0],r[1]);if(m<1e-12)d+=s*20*Math.log10(w);else if(w>m)d+=s*(r[1]>EPS?40:20)*Math.log10(w/m)};
 for(const r of G.z)f(r,1);for(const r of G.p)f(r,-1);return d};
/* frequency range covering all break points */
L.wrange=(...Gs)=>{let lo=Infinity,hi=0;for(let G of Gs){if(!G.z||!G.p)G=L.sys(G);for(const r of [...G.z,...G.p]){const m=Math.hypot(r[0],r[1]);if(m>1e-9){lo=Math.min(lo,m);hi=Math.max(hi,m)}}if(G.tau)hi=Math.max(hi,2/G.tau)}
 if(!finite(lo)){lo=1;hi=1}return [10**(Math.floor(Math.log10(lo)+1e-9)-1),10**(Math.ceil(Math.log10(hi)-1e-9)+1)]};
const logs=(a,b,n)=>Array.from({length:n},(_,i)=>a*(b/a)**(i/(n-1)));
/* Padé approximation of e^(−τp) as extra compact roots (order 3) – only for closed-loop poles and the root locus */
function padeRoots(tau){if(!tau)return {z:[],p:[]};const q=x=>compact(roots(x));
 const N=[-(tau**3),12*tau**2,-60*tau,120],Dn=[tau**3,12*tau**2,60*tau,120];return {z:q(N),p:q(Dn)}}
const rational=G=>{if(!G.tau)return G;const P=padeRoots(G.tau);return {k:G.k,z:[...G.z,...P.z],p:[...G.p,...P.p],tau:0}};
/* closed-loop characteristic polynomial D + k·N (time-constant form) and its roots */
L.charPoly=G=>{G=rational(L.sys(G));return addP(polyTC(G.p),polyTC(G.z).map(c=>c*G.k))};
L.closedPoles=G=>roots(L.charPoly(G));
const rhp=rs=>rs.filter(r=>r[0]>1e-9).length;

/* margins and Nyquist counting */
L.margins=G=>{G=L.sys(G);const [w0,w1]=L.wrange(G),ws=logs(w0/100,w1*100,2400),d=ws.map(w=>L.bode(G,w));
 const lerp=(i,f)=>ws[i]*(ws[i+1]/ws[i])**f;
 let gc=[],pc=[];
 for(let i=0;i<d.length-1;i++){const a=d[i],b=d[i+1];
  if((a.db>=0)!==(b.db>=0)){const f=a.db/(a.db-b.db),w=lerp(i,f),B=L.bode(G,w);let pm=B.deg+180;pm=((pm%360)+540)%360-180;gc.push({w,pm})}
  const k0=Math.floor((a.deg+180)/360),k1=Math.floor((b.deg+180)/360);if(k0!==k1){const t=360*Math.max(k0,k1)-180,f=(a.deg-t)/(a.deg-b.deg),w=lerp(i,f),B=L.bode(G,w);pc.push({w,gm:-B.db})}}
 const r={pm:Infinity,wgc:NaN,gm:Infinity,wpc:NaN,gcs:gc,pcs:pc};
 if(gc.length){const g=gc.reduce((m,x)=>Math.abs(x.pm)<Math.abs(m.pm)?x:m);r.pm=g.pm;r.wgc=g.w}
 if(pc.length){const g=pc.reduce((m,x)=>Math.abs(x.gm)<Math.abs(m.gm)?x:m);r.gm=g.gm;r.wpc=g.w}
 r.mm=Math.min(...d.map(b=>Math.hypot(b.mag*Math.cos(b.ph)+1,b.mag*Math.sin(b.ph))));
 r.dm=r.pm>0&&finite(r.wgc)?r.pm/R2D/r.wgc:NaN;
 Object.assign(r,L.nyquistCount(G));return r};
/* colour of a closed-loop pole ■: green in the stable region, red outside (disc: the unit circle of the z plane) */
L.poleCls=(r,disc)=>(disc?Math.hypot(r[0],r[1])<1-1e-6:r[0]<-1e-6)?'c3':'c2';
L.nyquistCount=G=>{G=L.sys(G);const P=rhp(expand(G.p)),r=nZero(G.p)-nZero(G.z);
 const [w0,w1]=L.wrange(G),wa=w0/1e3,wb=w1*1e3*(G.tau?50:1),ang=w=>{const f=L.freq(G,w);return Math.atan2(f[1],f[0]+1)};
 const wrap=x=>{while(x>PI)x-=2*PI;while(x<=-PI)x+=2*PI;return x};
 let th=null,prev=null,acc=0;
 if(G.tau)for(const w of logs(wa,wb,9000)){const a=ang(w);if(prev!==null)acc+=wrap(a-prev);else th=a;prev=a}
 else{/* coarse grid, denser around lightly damped roots; an interval is halved while the angle seen from −1 turns too much */
  const ws=logs(wa,wb,600);for(const q of [...G.z,...G.p]){const m=Math.hypot(q[0],q[1]);if(q[1]>EPS)for(const c of [0,.3,1,2,4,8])for(const sg of [1,-1]){const x=m*(1+sg*c*Math.max(1e-4,Math.abs(q[0])/m));if(x>wa&&x<wb)ws.push(x)}}ws.sort((a,b)=>a-b);
  const turn=(u,au,v,av,d)=>{const t=wrap(av-au);if(Math.abs(t)<.35||d>22)return t;const m=Math.sqrt(u*v),am=ang(m);return turn(u,au,m,am,d+1)+turn(m,am,v,av,d+1)};
  prev=th=ang(ws[0]);for(let i=1;i<ws.length;i++){const a=ang(ws[i]);acc+=turn(ws[i-1],prev,ws[i],a,0);prev=a}}
 const arc=r>0?-PI*r+wrap(2*th+PI*r):0,N=Math.round((2*acc+arc)/(2*PI)),Z=P-N;
 let cl=null;try{cl=L.closedPoles(G)}catch(e){}
 return {P,N,Z,stable:G.tau?Z===0:(cl?rhp(cl)===0&&!cl.some(q=>Math.abs(q[0])<1e-9):Z===0)}};

/* ---------- time responses: exact ZOH discretisation (matrix exponential) ---------- */
function expm(A){const n=A.length;let nrm=0;for(const r of A)nrm=Math.max(nrm,r.reduce((s,x)=>s+Math.abs(x),0));
 let s=0;while(nrm>.5){nrm/=2;s++}const sc=2**-s,As=A.map(r=>r.map(x=>x*sc));
 const mul=(X,Y)=>X.map((r,i)=>Y[0].map((_,j)=>{let t=0;for(let k=0;k<n;k++)t+=r[k]*Y[k][j];return t}));
 let E=As.map((r,i)=>r.map((_,j)=>i===j?1:0)),T=E.map(r=>[...r]);for(let k=1;k<=14;k++){T=mul(T,As).map(r=>r.map(x=>x/k));E=E.map((r,i)=>r.map((x,j)=>x+T[i][j]))}
 for(let i=0;i<s;i++)E=mul(E,E);return E}
/* discretised state space of num/den (proper), sampling dt: x+ = Ad x + Bd u, y = C x + d u */
function dss(num,den,dt){den=trimP(den);num=trimP(num);const n=den.length-1;if(num.length>den.length)throw new Error('Nevlastní přenos');
 const a=den.map(c=>c/den[0]),b=padL(num,n+1).map(c=>c/den[0]),d=b[0],c=[];for(let i=1;i<=n;i++)c.push(b[i]-d*a[i]);
 if(!n)return {n:0,d,step:()=>{},y:u=>d*u};
 const M=Array.from({length:n+1},()=>new Array(n+1).fill(0));for(let i=0;i<n-1;i++)M[i][i+1]=dt;for(let j=0;j<n;j++)M[n-1][j]=-a[n-j]*dt;M[n-1][n]=dt;
 const E=expm(M),Ad=E.slice(0,n).map(r=>r.slice(0,n)),Bd=E.slice(0,n).map(r=>r[n]),C=c.slice().reverse();
 let x=new Array(n).fill(0);
 return {n,d,reset(){x=new Array(n).fill(0)},y(u){let s=d*u;for(let i=0;i<n;i++)s+=C[i]*x[i];return s},yx(){let s=0;for(let i=0;i<n;i++)s+=C[i]*x[i];return s},
  step(u){const nx=new Array(n);for(let i=0;i<n;i++){let s=Bd[i]*u;const r=Ad[i];for(let j=0;j<n;j++)s+=r[j]*x[j];nx[i]=s}x=nx}}}
/* step response: loop:true → closed loop F/(1+F) (with the delay inside the loop), otherwise of F itself */
L.step=(G,o={})=>{G=L.sys(G);const T=o.t||L.autoT(G,o.loop),N=o.n||(G.tau?1600:700),dt=T/N,t=[],y=[];
 const Np=polyTC(G.z).map(c=>c*G.k),Dp=polyTC(G.p);let blown=false;
 if(!G.tau||!o.loop){let sysd;
  try{sysd=o.loop?dss(Np,addP(Dp,Np),dt):dss(Np,Dp,dt)}catch(e){return {t:[0,T],y:[NaN,NaN],improper:true}}
  const m=o.loop?0:Math.round((G.tau||0)/dt);
  for(let i=0;i<=N;i++){const u=i>=m?1:0;let v=sysd.y(u);if(!finite(v)||Math.abs(v)>1e6){blown=true;v=NaN}t.push(i*dt);y.push(v);if(!blown)sysd.step(u)}
  return {t,y,T}}
 /* delay inside the loop: simulate e → L0 → delay → y */
 let L0;try{L0=dss(Np,Dp,dt)}catch(e){return {t:[0,T],y:[NaN,NaN],improper:true}}
 const m=Math.max(1,Math.round(G.tau/dt)),buf=new Array(m).fill(0);let bi=0;
 for(let i=0;i<=N;i++){const yv=buf[bi];t.push(i*dt);y.push(blown?NaN:yv);const e=1-yv;const out=L0.y(e);L0.step(e);buf[bi]=out;bi=(bi+1)%m;if(!finite(out)||Math.abs(out)>1e6)blown=true}
 return {t,y,T}};
/* time span: about 6 slowest time constants (stable) or a few growth times (unstable), a nice number */
L.autoT=(G,loop)=>{let ps;try{ps=loop?L.closedPoles(G):expand(G.p)}catch(e){ps=[]}
 const st=ps.filter(r=>r[0]<-1e-9),un=ps.filter(r=>r[0]>=-1e-9);let t=st.length?6/Math.min(...st.map(r=>-r[0])):10;
 const osc=ps.filter(r=>Math.abs(r[1])>1e-9).map(r=>2*PI/Math.abs(r[1]));if(osc.length)t=Math.max(t,Math.min(...osc)*1.5);
 if(un.length){const g=Math.max(...un.map(r=>r[0]));t=g>1e-6?Math.min(t,Math.max(4/g,st.length?1/Math.max(...st.map(r=>-r[0])):1)):Math.max(t,10)}
 t=Math.min(Math.max(t+(G.tau||0)*(loop?6:2),1e-3),1e5);const e=10**Math.floor(Math.log10(t)),m=t/e;return (m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*e};
L.stepInfo=(r,final)=>{const y=r.y,t=r.t;if(!finite(final)||y.some(v=>!finite(v)))return {};let mx=-Infinity,tp=0;y.forEach((v,i)=>{const s=v*Math.sign(final||1);if(s>mx){mx=s;tp=t[i]}});
 const os=Math.max(0,(mx-Math.abs(final))/Math.abs(final)*100);let ts=0;for(let i=y.length-1;i>=0;i--)if(Math.abs(y[i]-final)>.05*Math.abs(final)){ts=t[Math.min(i+1,y.length-1)];break}
 return {os,tp,ts}};
/* discrete: step response of b(z⁻¹)/a(z⁻¹) (coefficients of z⁰, z⁻¹, …) */
L.stepZ=(b,a,n=20,u=k=>1)=>{b=toNums(b);a=toNums(a);const y=[],us=[];for(let k=0;k<n;k++){us.push(u(k));let s=0;for(let i=0;i<b.length;i++)if(k-i>=0)s+=b[i]*us[k-i];for(let i=1;i<a.length;i++)if(k-i>=0)s-=a[i]*y[k-i];y.push(s/a[0])}return y};

/* ---------- LaTeX in time-constant form ---------- */
const tn=(x,d=3)=>{if(!finite(x))return x>0?'\\infty':'-\\infty';let s=String(+(+x).toPrecision(d));if(/e/.test(s)){const e=Math.floor(Math.log10(Math.abs(x)));s=String(+(x/10**e).toPrecision(d))+'\\cdot 10^{'+e+'}'}return s.replace('.','{,}')};
L.tn=tn;
function factTex(rs,v){const parts=[];const zr=nZero(rs);if(zr)parts.push(v+(zr>1?'^{'+zr+'}':''));
 const cnt=new Map();for(const r of rs){if(Math.hypot(r[0],r[1])<1e-12)continue;let s;
  if(r[1]>EPS){const m2=r[0]*r[0]+r[1]*r[1];s=`${tn(1/m2)}${v}^2${-2*r[0]/m2>=0?'+':'-'}${tn(Math.abs(2*r[0]/m2))}${v}+1`}
  else{const T=-1/r[0];s=(T<0?'-':'')+(Math.abs(Math.abs(T)-1)<1e-12?'':tn(Math.abs(T)))+v+'+1'}
  cnt.set(s,(cnt.get(s)||0)+1)}
 for(const [s,c] of cnt)parts.push('('+s+')'+(c>1?'^{'+c+'}':''));return parts.join('')}
L.tex=(G,name,v='p')=>{G=L.sys(G);const n=factTex(G.z,v),d=factTex(G.p,v),k=tn(G.k);
 const del=G.tau?' \\mathrm{e}^{-'+(Math.abs(G.tau-1)<1e-12?'':tn(G.tau))+v+'}':'';const body=d?`\\dfrac{${n||k}}{${d}}`:(n||'');
 const pre=d?(n?(Math.abs(G.k-1)<1e-12?'':Math.abs(G.k+1)<1e-12?'-':k+'\\,'):''):(n?(Math.abs(G.k-1)<1e-12?'':k+'\\,'):k);
 return (name?name+'('+v+') = ':'')+pre+body+del};

/* ================= live plot (retained SVG, cheap updates) ================= */
function nice(x){const e=Math.floor(Math.log10(x)),f=x/10**e;return (f<1.5?1:f<3?2:f<7?5:10)*10**e}
const tickLin=(a,b,st)=>{st=st||nice((b-a)/5);const t=[];for(let v=Math.ceil(a/st-1e-9)*st;v<=b+st*1e-9;v+=st)t.push(Math.abs(v)<st*1e-9?0:+v.toPrecision(12));return t};
const fmtTick=v=>S.num(v,Math.abs(v)>=10||Math.abs(v-Math.round(v))<1e-9?0:Math.abs(v)>=1?1:Math.min(4,Math.ceil(-Math.log10(Math.abs(v)||1))+1)).replace(/,?0+$/,m=>m.startsWith(',')?'':m);
const logLab=v=>{const e=Math.round(Math.log10(v));return '10^{'+String(e).replace('-','−')+'}'};
const still=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function LP(host,o={}){
 host.classList.add('pl','lp');host.replaceChildren();
 const svg=el('svg',{role:'img','aria-label':o.alt||'Graf'},host),defs=el('defs',{},svg),cid='lp'+(++uid),cp=el('clipPath',{id:cid},defs),crect=el('rect',{},cp);
 const gGrid=el('g',{},svg),gArea=el('g',{'clip-path':`url(#${cid})`},svg),gData=el('g',{'clip-path':`url(#${cid})`},svg),gMk=el('g',{},svg),gTop=el('g',{},svg);
 const P={svg,host,ax:null,W:0,H:0},items=new Map();let gen=0,sig='',info=null;
 P.layout=ax=>{tw=0;P.ax=ax;draw0()};
 /* animated change of the axis ranges (autoscale after a drag); frame() redraws the content in every step */
 let tw=0;P.tween=(ax,frame,ms=280)=>{const a=P.ax;const same=a&&['x','y'].every(k=>Math.abs(a[k].min-ax[k].min)<1e-9&&Math.abs(a[k].max-ax[k].max)<1e-9);
  if(same||!a||still||!!a.x.log!==!!ax.x.log){P.layout(ax);frame();return}
  const id=++uid,t0=performance.now(),mix=(u,v,k,lg)=>lg?u*(v/u)**k:u+(v-u)*k,ip=(k,u)=>({...ax[k],min:mix(a[k].min,ax[k].min,u,ax[k].log),max:mix(a[k].max,ax[k].max,u,ax[k].log)});tw=id;
  const st=now=>{if(tw!==id)return;const t=Math.min(1,(now-t0)/ms),u=t*t*(3-2*t);if(t<1){P.ax={...ax,x:ip('x',u),y:ip('y',u)};draw0();frame();requestAnimationFrame(st)}else{tw=0;P.ax=ax;draw0();frame()}};
  requestAnimationFrame(st)};
 function draw0(force){const ax=P.ax;if(!ax)return;const W=Math.max(280,Math.round(host.clientWidth||600));
  let H=ax.h||Math.round(clamp(W*(ax.ratio||.56),220,ax.hmax||380));
  const X=ax.x,Y=ax.y,Y2=ax.y2;
  const yt=Y.ticks||tickLin(Y.min,Y.max,Y.step),lw=Math.max(...yt.map(v=>(Y.fmt?Y.fmt(v):fmtTick(v)).length))*7;
  const Lm=Math.max(36,ax.ml||0,lw+(Y.label?26:12)),Rm=Math.max(ax.mr||0,Y2?Math.max(38,Math.max(...yt.map(v=>fmtTick(Y2.map(v)).length))*7+(Y2.label?26:12)):14),Tm=10,Bm=X.label?40:24;
  let x0=X.min,x1=X.max,y0=Y.min,y1=Y.max,pw=W-Lm-Rm,ph=H-Tm-Bm;
  if(ax.equal){const kx=pw/(x1-x0),ky=ph/(y1-y0);if(kx>ky){const c=(x0+x1)/2,h=pw/ky/2;x0=c-h;x1=c+h}else{const c=(y0+y1)/2,h=ph/kx/2;y0=c-h;y1=c+h}}
  const s2=JSON.stringify([W,H,x0,x1,y0,y1,X.log,X.label,Y.label,Y2&&Y2.label,ax.zero,ax.shade,ax.unit]);P.W=W;P.H=H;
  const lx0=Math.log10(x0),lx1=Math.log10(x1);
  P.fx=X.log?v=>Lm+pw*(Math.log10(v)-lx0)/(lx1-lx0):v=>Lm+pw*(v-x0)/(x1-x0);P.fy=v=>Tm+ph*(1-(v-y0)/(y1-y0));
  P.ix=X.log?p=>10**(lx0+(p-Lm)/pw*(lx1-lx0)):p=>x0+(p-Lm)/pw*(x1-x0);P.iy=p=>y0+(1-(p-Tm)/ph)*(y1-y0);
  Object.assign(P,{x0,x1,y0,y1,Lm,Tm,pw,ph});
  if(s2===sig&&!force)return;sig=s2;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);Object.entries({x:Lm,y:Tm,width:pw,height:ph}).forEach(([k,v])=>crect.setAttribute(k,v));
  gGrid.replaceChildren();
  if(ax.shade){const s=ax.shade;const a0=s.x0??x0,a1=s.x1??x1;el('rect',{x:P.fx(Math.max(a0,x0)),y:Tm,width:Math.max(0,P.fx(Math.min(a1,x1))-P.fx(Math.max(a0,x0))),height:ph,class:'pl-area c3'},gGrid)}
  if(ax.unit){const c=P.fx(0),r=Math.abs(P.fx(1)-P.fx(0)),ry=Math.abs(P.fy(1)-P.fy(0));el('ellipse',{cx:c,cy:P.fy(0),rx:r,ry,class:ax.unit==='zone'?'pl-area c3':'pl-grid','stroke-dasharray':ax.unit==='zone'?null:'4 3'},gGrid);if(ax.unit==='zone')el('ellipse',{cx:c,cy:P.fy(0),rx:r,ry,fill:'none',class:'pl-ann c3'},gGrid)}
  if(X.log){const e0=Math.floor(lx0+1e-9),e1=Math.ceil(lx1-1e-9);for(let e=e0;e<=e1;e++){const v=10**e;for(let k=2;k<10;k++){const m=k*v;if(m>x0&&m<x1){const p=P.fx(m);el('line',{x1:p,x2:p,y1:Tm,y2:Tm+ph,class:'pl-grid minor'},gGrid)}}
    if(v>=x0*.999&&v<=x1*1.001){const p=P.fx(v);el('line',{x1:p,x2:p,y1:Tm,y2:Tm+ph,class:'pl-grid'},gGrid);stext(gGrid,logLab(v),Y2&&p>Lm+pw-6?{x:p+3,y:Tm+ph+17,class:'pl-tk','text-anchor':'end'}:{x:p,y:Tm+ph+16,class:'pl-tk','text-anchor':'middle'})}}}
  else for(const v of X.ticks||tickLin(x0,x1,X.step)){const p=P.fx(v);el('line',{x1:p,x2:p,y1:Tm,y2:Tm+ph,class:'pl-grid'},gGrid);const lb=X.fmt?X.fmt(v):fmtTick(v),over=p+String(lb).length*3.6>W-2;stext(gGrid,lb,{x:over?W-2:p,y:Tm+ph+16,class:'pl-tk','text-anchor':over?'end':'middle'})}
  for(const v of (ax.equal?tickLin(y0,y1,Y.step):yt)){if(v<y0-1e-9||v>y1+1e-9)continue;const p=P.fy(v);el('line',{x1:Lm,x2:Lm+pw,y1:p,y2:p,class:'pl-grid'},gGrid);stext(gGrid,Y.fmt?Y.fmt(v):fmtTick(v),{x:Lm-6,y:p+4,class:'pl-tk','text-anchor':'end'});
   if(Y2)stext(gGrid,fmtTick(Y2.map(v)),{x:Lm+pw+6,y:p+4,class:'pl-tk c2',style:'fill:var(--cc)'})}
  if(ax.zero!==false){if(!X.log&&x0<0&&x1>0)el('line',{x1:P.fx(0),x2:P.fx(0),y1:Tm,y2:Tm+ph,class:'pl-zero'},gGrid);if(y0<0&&y1>0)el('line',{x1:Lm,x2:Lm+pw,y1:P.fy(0),y2:P.fy(0),class:Y2?'pl-zero lp-crit':'pl-zero'},gGrid)}
  el('rect',{x:Lm,y:Tm,width:pw,height:ph,class:'pl-frame'},gGrid);
  if(X.label)stext(gGrid,X.label,{x:Lm+pw/2,y:H-8,class:'pl-lb','text-anchor':'middle'});
  if(Y.label)stext(gGrid,Y.label,{x:-(Tm+ph/2),y:13,transform:'rotate(-90)',class:'pl-lb'+(Y2?' c1':''),'text-anchor':'middle',style:Y2?'fill:var(--cc)':null});
  if(Y2&&Y2.label)stext(gGrid,Y2.label,{x:Tm+ph/2,y:-(W-13),transform:'rotate(90)',class:'pl-lb c2','text-anchor':'middle',style:'fill:var(--cc)'});
  if(P.onLayout)P.onLayout()}
 /* retained items: key → element, re-used every frame, unused ones removed in end() */
 const get=(key,tag,g,cls)=>{let e=items.get(key);if(!e||e.tagName!==tag){if(e)e.remove();e=el(tag,{},g);items.set(key,e)}e._g=gen;if(cls!==undefined&&e._c!==cls){e.setAttribute('class',cls);e._c=cls}return e};
 P.begin=()=>{gen++};
 P.end=()=>{for(const [k,e] of items)if(e._g!==gen){e.remove();items.delete(k)}};
 const cx=v=>clamp(v,-3*P.W,4*P.W);
 /* polyline in pixels, clipped to a box around the plot (Liang–Barsky), so far points never bend the visible part */
 const clipSeg=(x0,y0,x1,y1)=>{const bx0=-P.W,bx1=2*P.W,by0=-P.H,by1=2*P.H;let t0=0,t1=1;const dx=x1-x0,dy=y1-y0;
  for(const [p,q] of [[-dx,x0-bx0],[dx,bx1-x0],[-dy,y0-by0],[dy,by1-y0]]){if(p===0){if(q<0)return null}else{const r=q/p;if(p<0){if(r>t1)return null;if(r>t0)t0=r}else{if(r<t0)return null;if(r<t1)t1=r}}}
  return [x0+t0*dx,y0+t0*dy,x0+t1*dx,y0+t1*dy,t0>0,t1<1]};
 P.pathD=(pts,yf)=>{yf=yf||P.fy;let d='',pen=false,prev=null;const lg=P.ax.x.log;
  for(const q of pts){const x=q[0],y=q[1];if(!finite(x)||!finite(y)||(lg&&x<=0)){pen=false;prev=null;continue}
   const px=P.fx(x),py=yf(y);if(!finite(px)||!finite(py)){pen=false;prev=null;continue}
   if(!prev){prev=[px,py];const inB=px>=-P.W&&px<=2*P.W&&py>=-P.H&&py<=2*P.H;if(inB){d+='M'+px.toFixed(1)+','+py.toFixed(1);pen=true}continue}
   const c=clipSeg(prev[0],prev[1],px,py);prev=[px,py];if(!c){pen=false;continue}
   if(!pen||c[4])d+='M'+c[0].toFixed(1)+','+c[1].toFixed(1);d+='L'+c[2].toFixed(1)+','+c[3].toFixed(1);pen=!c[5]}
  return d};
 P.path=(key,pts,cls,o={})=>{const e=get(key,'path',o.top?gMk:o.area?gArea:gData,cls);const d=o.d!=null?o.d:P.pathD(pts,o.yf);if(e._d!==d){e.setAttribute('d',d);e._d=d}if(o.style!==e._s){e.setAttribute('style',o.style||'');e._s=o.style}return e};
 P.mark=(key,x,y,shape,cls,o={})=>{const g=get(key,'g',gMk,'lp-mk '+(cls||''));const px=P.fx(x),py=(o.yf||P.fy)(y);
  if(!finite(px)||!finite(py)||px<P.Lm-8||px>P.Lm+P.pw+8||py<P.Tm-8||py>P.Tm+P.ph+8){g.style.display='none';return g}g.style.display='';
  const r=o.size||6,k=shape+r+(o.hit?'h':'');if(g._k!==k){g._k=k;/* the grab area is one lasting element: a finger resting on it would lose its target, and the page would scroll instead */
   const hit=o.hit?(g.querySelector('.lp-hit')||el('circle',{class:'lp-hit'},g)):null;[...g.childNodes].forEach(c=>c!==hit&&c.remove());if(hit)hit.setAttribute('r',Math.max(14,r+8));
   if(shape==='o')el('circle',{r,class:'pl-mk'},g);else if(shape==='dot')el('circle',{r:r*.6,class:'pl-mk dot'},g);else if(shape==='sq')el('rect',{x:-r*.8,y:-r*.8,width:r*1.6,height:r*1.6,class:'pl-mk dot'},g);
   else if(shape==='ring')el('circle',{r:r+5,class:'lp-sel'},g);
    else if(shape==='+')el('path',{d:`M${-r},0H${r}M0,${-r}V${r}`,class:'pl-mk',style:'stroke-width:1.6'},g);
   else el('path',{d:`M${-r},${-r}L${r},${r}M${r},${-r}L${-r},${r}`,class:'pl-mk',style:'stroke-width:2.4'},g)}
  g.setAttribute('transform',`translate(${px.toFixed(1)},${py.toFixed(1)})`);return g};
 P.text=(key,x,y,str,cls,o={})=>{const e=get(key,'text',o.under?gData:gTop,'pl-note '+(cls||''));if(e._t!==str){e.replaceChildren();e._t=str;const t=stext(gTop,str,{});while(t.firstChild)e.appendChild(t.firstChild);t.remove()}
  const px=o.px!=null?o.px:P.fx(x)+(o.dx||0),py=o.py!=null?o.py:(o.yf||P.fy)(y)+(o.dy||0);e.setAttribute('x',clamp(px,4,P.W-4).toFixed(1));e.setAttribute('y',clamp(py,12,P.H-4).toFixed(1));e.setAttribute('text-anchor',o.anchor||'start');e.style.display=finite(px)&&finite(py)?'':'none';return e};
 P.line=(key,x1,y1,x2,y2,cls,o={})=>{const yf=o.yf||P.fy;const e=get(key,'line',o.top?gMk:gData,cls);const a=[cx(P.fx(x1)),cx(yf(y1)),cx(P.fx(x2)),cx(yf(y2))].map(v=>v.toFixed(1));
  if(e._a!==a.join()){['x1','y1','x2','y2'].forEach((k,i)=>e.setAttribute(k,a[i]));e._a=a.join()}return e};
 P.vline=(key,x,cls)=>P.line(key,x,P.y0,x,P.y1,cls);P.hline=(key,y,cls,o)=>P.line(key,P.x0,y,P.x1,y,cls,o);
 P.info=html=>{if(!info){info=D.createElement('div');info.className='pl-info lp-info';info.setAttribute('aria-live','polite');host.appendChild(info)}if(info._h!==html){info.innerHTML=html;info._h=html;if(/\\\(|\\\[/.test(html)&&S.typeset)S.typeset(info)}};
 /* pointer → data coordinates */
 const pos=e=>{const r=svg.getBoundingClientRect(),k=P.W/r.width,px=(e.clientX-r.left)*k,py=(e.clientY-r.top)*k;return {px,py,x:P.ix(px),y:P.iy(py),k}};
 let drag=false;
 svg.addEventListener('pointerdown',e=>{if(!P.onDown||(e.pointerType==='mouse'&&e.button!==0))return;const q=pos(e);if(P.onDown(q,e)){drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}});
 svg.addEventListener('pointermove',e=>{const q=pos(e);if(drag){P.onMove&&P.onMove(q,e);e.preventDefault()}else P.onHover&&P.onHover(q,e)});
 /* Safari ignores touch-action on parts of an svg: a finger that has just grabbed something must not scroll the page (touchstart comes after pointerdown) */
 for(const t of ['touchstart','touchmove'])svg.addEventListener(t,e=>{if(drag&&e.cancelable)e.preventDefault()},{passive:false});
 const up=e=>{if(!drag)return;drag=false;P.onUp&&P.onUp(pos(e),e)};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 svg.addEventListener('pointerleave',e=>{if(!drag&&P.onLeave)P.onLeave(e)});
 P.pos=pos;P.dragging=()=>drag;
 if(window.ResizeObserver){let tm;new ResizeObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{const w=Math.round(host.clientWidth);if(w&&Math.abs(w-P.W)>8&&!drag){draw0();P.onResize&&P.onResize()}},90)}).observe(host)}
 return P}
L.LP=LP;

/* ================= views ================= */
const niceUp=(v,s)=>Math.ceil(v/s-1e-9)*s,niceDn=(v,s)=>Math.floor(v/s+1e-9)*s;
/* axis ranges for a system (kept while dragging, recomputed on release) */
function bodeAxes(Gs,o){const w=o.w||L.wrange(...Gs),ws=logs(w[0],w[1],160);let lo=Infinity,hi=-Infinity;
 for(const G of Gs)for(const x of ws){const b=L.bode(G,x);if(o.mag!==false&&finite(b.db)){lo=Math.min(lo,b.db);hi=Math.max(hi,b.db)}
  if(o.phase!==false&&finite(b.deg)){const e=-(b.deg+180)/4.5;lo=Math.min(lo,e);hi=Math.max(hi,e)}}
 if(!finite(lo)){lo=-40;hi=40}hi=Math.min(hi,100);lo=Math.max(lo,-100,hi-140);
 let a=niceDn(Math.min(lo,-5),20),b=niceUp(Math.max(hi,5),20);if(lo-a<1.5&&lo>-99)a-=20;if(b-hi<1.5&&hi<99)b+=20;/* a curve on the frame itself would not be visible */if(b-a<40){a-=20;b+=20}if(o.db){a=o.db[0];b=o.db[1]}
 return {x:{log:true,min:w[0],max:w[1],label:'ω [rad/s]'},y:{min:a,max:b,step:20,label:o.mag===false?'':'|F| [dB]'},y2:o.phase===false?null:{map:v=>-180-4.5*v,label:'φ [°]'},ratio:o.ratio||.56,h:o.h}}
const DB2PH=d=>-(d+180)/4.5;
function drawBode(P,G,o,pre='m'){const ws=logs(P.x0,P.x1,o.n||420),c=o.c||1;
 const B=ws.map(w=>L.bode(G,w));
 if(o.mag!==false)P.path(pre+'mag',ws.map((w,i)=>[w,B[i].db]),`pl-s c${c}`+(o.thin?' thin':'')+(o.dash?' dash':''));
 if(o.phase!==false)P.path(pre+'ph',ws.map((w,i)=>[w,DB2PH(B[i].deg)]),`pl-s c${o.cp||2}`+(o.thin?' thin':'')+(o.dash?' dash':''));
 if(o.asym&&o.mag!==false)P.path(pre+'as',ws.map(w=>[w,L.asym(G,w)]),`pl-s c${c} dash thin`);
 if(o.margins){const m=L.margins(G);
  if(finite(m.wgc)){P.vline(pre+'gcl',m.wgc,'pl-ann c3');const yph=DB2PH(L.bode(G,m.wgc).deg);P.line(pre+'pma',m.wgc,0,m.wgc,yph,'lp-gap c3',{top:true});
   const left=P.fx(m.wgc)-P.Lm>78&&!(finite(m.wpc)&&m.wpc<m.wgc);/* the two labels never point at each other */
   if(m.wgc>P.x0&&m.wgc<P.x1)P.text(pre+'pmt',m.wgc,yph/2,'M_P = '+S.num(m.pm,0)+'°',' c3',{dx:left?-7:7,dy:4,anchor:left?'end':'start'})}
  if(finite(m.wpc)){P.vline(pre+'pcl',m.wpc,'pl-ann c5');const ym=L.bode(G,m.wpc).db;P.line(pre+'gma',m.wpc,0,m.wpc,ym,'lp-gap c5',{top:true});
   const left=(finite(m.wgc)&&m.wpc<m.wgc&&P.fx(m.wpc)-P.Lm>100)||P.Lm+P.pw-P.fx(m.wpc)<100;
   /* on a narrow plot both labels can end up between the two lines: the second one goes below the first */
   const dy=finite(m.wgc)&&left&&P.fx(m.wpc)-P.fx(m.wgc)<100?P.fy(ym/2)-P.fy(DB2PH(L.bode(G,m.wgc).deg)/2):99,low=Math.abs(dy)<17?17-dy:0;
   if(m.wpc>P.x0&&m.wpc<P.x1)P.text(pre+'gmt',m.wpc,ym/2,'M_G = '+S.num(m.gm,1)+' dB',' c5',{dx:left?-6:6,dy:4+low,anchor:left?'end':'start'})}
  return m}}
/* Nyquist plot helpers.
   Sampling is adaptive: a segment is split until the phase step is ≤ 4° and the chord ≤ 3 px, so a dead time
   (phase falling linearly with ω while the grid is logarithmic) still draws as a smooth spiral. Once the spiral
   is within ~1.5 px of the origin it is joined to the origin and sampling stops.
   With r poles at the origin the plot is closed through ∞ by an arc of radius R around the origin: it starts
   exactly at the end of the ω < 0 branch and ends exactly at the start of the ω > 0 branch (both chosen where
   |F| = radius, below which |F| stays larger), turning clockwise by r·180° corrected for how far both ends still are from the asymptotic phase.
   More than half a turn shrinks the radius by 12 % per extra turn so the individual loops stay visible. */
const nyqInt=G=>nZero(G.p)-nZero(G.z);
/* largest ω so that |F(jω')| ≥ R for every ω' < ω (the tail towards ω → 0 lies outside the circle) */
function nyqCut(G,R){const ms=[...G.z,...G.p].map(r=>Math.hypot(r[0],r[1])).filter(x=>x>1e-9),w1=ms.length?Math.max(...ms)*100:100;
 let lo=(ms.length?Math.min(...ms):1)*1e-7,hi=lo;const mag=w=>L.bode(G,w).mag;if(mag(lo)<R)return lo;
 for(const w of logs(lo,w1,500)){if(mag(w)<R){hi=w;break}lo=w}if(hi===lo)return lo;
 for(let i=0;i<50;i++){const m=Math.sqrt(lo*hi);if(mag(m)>=R)lo=m;else hi=m}return lo}
/* the closing arc must stay outside every crossing of the real axis, otherwise the drawn encirclements of −1 would be wrong */
function nyqCross(G){const [w0,w1]=L.wrange(G);let m=0,p=null;for(const w of logs(w0/100,w1*10,500)){const f=L.freq(G,w);if(p&&(p[1]<0)!==(f[1]<0)){const a=Math.max(Math.abs(p[0]),Math.abs(f[0]));if(a<1e4)m=Math.max(m,a)}p=f}return m*1.3}
function nyqR(G,o){if(o.r)return o.r;const ms=[...G.z,...G.p].map(r=>Math.hypot(r[0],r[1])).filter(x=>x>1e-9),[,w1]=L.wrange(G);
 const wl=ms.length?Math.min(...ms):1,mx=Math.max(...logs(wl,w1*100,400).map(w=>L.bode(G,w).mag).filter(finite));return Math.max(1.5,mx*1.1)}
function nyqSamp(G,P,wa,o={}){const sc=Math.abs(P.fx(1)-P.fx(0))||1,[,w1]=L.wrange(G),tail=G.tau>0||G.p.length>G.z.length,lim=Math.max(P.x1-P.x0,P.y1-P.y0)*3;
 const f=w=>{const b=L.bode(G,w);return {w,x:b.mag*Math.cos(b.ph),y:b.mag*Math.sin(b.ph),ph:b.ph,m:b.mag}};
 const big=(a,b)=>Math.abs(a.ph-b.ph)>.07||Math.hypot(a.x-b.x,a.y-b.y)*sc>3;
 const out=[],base=logs(wa,w1*(G.tau?1e4:1e3),320).map(f),ph1=f(w1).ph;let a=base[0],stop=false;out.push(a);
 const add=(p,q,d)=>{if(stop)return;if(d<16&&big(p,q)&&(Math.min(p.m,q.m)<=lim||Math.abs(p.ph-q.ph)>.07)){const m=f(Math.sqrt(p.w*q.w));add(p,m,d+1);add(m,q,d+1);return}
  out.push(q);if(q.w>w1&&tail){
   /* dead time: once neighbouring turns of the spiral are < 2.5 px apart, finish with one turn shrinking into the origin */
   if(G.tau>0&&q.m>0&&(q.m*sc<1.5||(q.m-f(q.w+2*PI/G.tau).m)*sc<2.5)){for(let i=1;i<=72;i++){const t=i/72,rr=q.m*(1-t),an=q.ph-2*PI*t;out.push({x:rr*Math.cos(an),y:rr*Math.sin(an),m:rr})}stop=true}
   else if(!(G.tau>0)&&q.m*sc<1.5){out.push({x:0,y:0,m:0});stop=true}}
  if(!stop&&(G.tau&&ph1-q.ph>12*PI||out.length>9000))stop=true};
 for(let i=1;i<base.length&&!stop;i++){add(a,base[i],0);a=base[i]}
 return out.map(p=>p.m<=lim?[p.x,p.y]:[NaN,NaN])}
/* a marked point (o.marks, e.g. the running ω) outside the usual range enlarges the view and with it the closing arc */
/* does the outer part of the branch (0.6 R … R) still run more than 14° off its asymptotic direction? */
function nyqOff(G,R){const w0=L.wrange(G)[0],ph0=L.bode(G,w0*1e-9).ph,a=L.freq(G,nyqCut(G,R)),b=L.freq(G,nyqCut(G,R*.6)),d=Math.atan2(a[1]-b[1],a[0]-b[0])-ph0;return Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))>14*PI/180}
function nyqAxes(G,o){const mk=Math.max(0,...(o.marks||[]).map(m=>Math.hypot(m.x,m.y)).filter(finite))*1.06;const [w0,w1]=L.wrange(G),ms=[...G.z,...G.p].map(r=>Math.hypot(r[0],r[1])).filter(x=>x>1e-9);
 if(nyqInt(G)>0){const Rx=nyqCross(G);let R=Math.max(nyqR(G,o),mk,Rx);
  /* the plot should show where the curve comes from: the outer part of the branch (0.6 R … R) has to run within 14° of its
     asymptotic direction −r·90°, so the view grows with the gain. The radius b is searched from a size of the curve itself (crossing
     of the real axis), never from the current view: then b and the decision scale with the gain and the view cannot jump while the
     gain slider moves. Too far (the surroundings of −1 would be unreadable): the view stays close, nyqFar shows the direction.
     o.lim: a closer limit where the passage around −1 is what matters */
  const lim=o.lim||(o.unit?9:16),cap=Rx?Rx*lim/1.3:lim;let b=Rx||L.bode(G,ms.length?Math.min(...ms):1).mag,a=b;
  if(b>0&&finite(b)&&cap>R&&nyqOff(G,b)){let off=true;while(b<cap&&off){a=b;b=Math.min(cap,b*1.25);off=nyqOff(G,b)}
   if(off){if(!Rx)R=cap}else{for(let i=0;i<12;i++){const m=Math.sqrt(a*b);if(nyqOff(G,m))a=m;else b=m}R=Math.max(R,b)}}
  const e=R*1.12;return {x:{min:-e,max:e,label:'Re F(jω)'},y:{min:-e,max:e,label:'Im F(jω)'},equal:true,ratio:o.ratio||.62,h:o.h,R}}
 const ws=logs(w0/100,w1*100,900),pts=ws.map(w=>L.freq(G,w));
 const mx=Math.max(...pts.map(p=>Math.hypot(p[0],p[1])).filter(finite)),R=Math.max(o.r||Math.max(o.fit?0:1.5,mx*1.05),mk);
 const vis=pts.filter(p=>Math.hypot(p[0],p[1])<=R).concat((o.marks||[]).map(m=>[m.x,m.y]));/* o.fit: the view follows the curve alone, −1 need not be in it */
 let x0=Math.min(o.fit?-.12*mx:-1.2,...vis.map(p=>p[0])),x1=Math.max(o.fit?.12*mx:.3,...vis.map(p=>p[0])),y=Math.max(o.fit?.3*mx:.6,...vis.map(p=>Math.abs(p[1])));
 const pad=(x1-x0)*.08;return {x:{min:x0-pad,max:x1+pad,label:'Re F(jω)'},y:{min:-y*1.12,max:y*1.12,label:'Im F(jω)'},equal:true,ratio:o.ratio||.62,h:o.h,R}}
/* Every curve that comes from ∞ gets a small second view "z dálky", again in true scale and radius, zoomed out until the
   branch lies within 4° of its asymptote (and at least 5×): it shows from which side the curve comes and how it closes. It takes the free strip beside the closing
   circle, else a spot inside it that no branch crosses; without any room the direction is written at the branch start. */
function nyqFar(P,G,{pre,c,p0,r,w,R,pos,neg}){let wf=w;for(let i=0,v=w;i<60;i++,v/=1.4){const b=L.bode(G,v);if(Math.abs(b.ph-p0)>4*PI/180||b.mag<5*R)wf=v/1.4}/* the phase may cross the asymptotic value on the way, so the whole tail is checked */
 const cx=P.fx(0),cy=P.fy(0),rp=P.fx(R)-cx,bot=P.Tm+P.ph,pts=[...pos,...neg].filter(p=>finite(p[0])).map(p=>[P.fx(p[0]),P.fy(p[1])]);
 let s=Math.min(140,cx-rp-P.Lm-18,P.ph-60),box=s>=64?[P.Lm+8,bot-s-8]:null;
 if(!box){s=Math.min(100,rp*.62);const g=.1*rp;if(s>=46)box=[[cx+g,cy-s/2],[cx-g-s,cy-s/2],[cx-s/2,cy-g-s],[cx-s/2,cy+g]].find(b=>!pts.some(p=>p[0]>b[0]-5&&p[0]<b[0]+s+5&&p[1]>b[1]-16&&p[1]<b[1]+s+5))}
 if(!box){const q=pos[0];let g=Math.round(p0*R2D);while(g>0)g-=360;while(g<=-360)g+=360;P.text(pre+'dir',q[0],q[1],'z ∞ ze směru '+String(g).replace('-','−')+'°',' c'+c,{dx:8,dy:q[1]>0?-4:14});return}
 const [x,y]=box,X=x+s/2,Y=y+s/2,k=s*.42,b0=L.bode(G,wf),pt=(m,a)=>[X+k*m*Math.cos(a),Y-k*m*Math.sin(a)],d=a=>a.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');
 const br=logs(wf,Math.max(wf*1e3,L.wrange(G)[1]*10),260).map(v=>{const b=L.bode(G,v);return [b.mag/b0.mag,b.ph]}),a0=2*p0+r*PI-b0.ph,n=Math.max(40,Math.ceil(Math.abs(b0.ph-a0)/.06)),arc=Array.from({length:n+1},(_,i)=>a0+(b0.ph-a0)*i/n);
 const tri=(p,q)=>{const a=Math.atan2(q[1]-p[1],q[0]-p[0]),z=5.5,v=t=>(p[0]+z*Math.cos(a+t)).toFixed(1)+','+(p[1]+z*Math.sin(a+t)).toFixed(1);return `M${v(0)}L${v(2.5)}L${v(-2.5)}Z`};
 const T={top:true},m=br.findIndex(p=>p[0]<.55),h=Math.round(n*.3);
 P.path(pre+'fb',[],'pl-frame',{d:`M${x},${y}h${s}v${s}h${-s}Z`,top:true,style:'fill:var(--bg)'});
 P.path(pre+'fx',[],'pl-grid',{d:`M${x},${Y}h${s}M${X},${y}v${s}`,top:true});
 P.path(pre+'fc',[],`pl-s c${c} dot thin`,{d:d(arc.map(a=>pt(1,a))),...T});
 P.path(pre+'fn',[],`pl-s c${c} dash thin`,{d:d(br.map(p=>pt(p[0],-p[1]))),...T});
 P.path(pre+'fp',[],`pl-s c${c}`,{d:d(br.map(p=>pt(p[0],p[1]))),...T});
 P.path(pre+'fa',[],`pl-mk dot c${c}`,{d:tri(pt(br[m][0],br[m][1]),pt(br[m+2][0],br[m+2][1]))+tri(pt(1,arc[h]),pt(1,arc[h+1])),...T});
 P.text(pre+'ft',0,0,'z dálky',' c'+c,{px:X,py:y-5,anchor:'middle'})}
function drawNyq(P,G,o,pre='n'){const [w0]=L.wrange(G),c=o.c||1,r=nyqInt(G);
 /* closing radius: from the layout (o.R), else the largest circle the current view shows; always around −1 */
 let R1=0,R2=0,sweep=0,ws1=w0/1e3,ws2=w0/1e3;
 if(r>0){R1=o.R||.9*Math.min(-P.x0,P.x1,-P.y0,P.y1);if(!(R1>1.1))R1=1.25;
  const turns=r/2;R2=R1*(1-.12*Math.max(0,turns-.5));ws1=nyqCut(G,R1);ws2=nyqCut(G,R2)}
 const pos=nyqSamp(G,P,ws2),neg=(r>0&&ws1!==ws2?nyqSamp(G,P,ws1):pos).map(p=>[p[0],-p[1]]);
 P.path(pre+'pos',pos,`pl-s c${c}`+(o.thin?' thin':''));P.path(pre+'neg',[...neg].reverse(),`pl-s c${c} dash thin`);
 /* arrows along the positive branch at ~25 % and ~60 % of the visible length, and on the mirrored branch */
 if(o.arrows!==false){const inV=p=>p[0]>P.x0&&p[0]<P.x1&&p[1]>P.y0&&p[1]<P.y1;const vis=[];pos.forEach((p,i)=>{if(finite(p[0])&&inV(p))vis.push(i)});
  let len=0;const cum=[0];for(let j=1;j<vis.length;j++){const a=pos[vis[j-1]],b=pos[vis[j]];len+=Math.hypot(P.fx(b[0])-P.fx(a[0]),P.fy(b[1])-P.fy(a[1]));cum.push(len)}
  [.3,.68].forEach((f,k)=>{const j=cum.findIndex(x=>x>=f*len);if(j<1||len<70){P.path(pre+'ar'+k,[],'');P.path(pre+'arn'+k,[],'');return}const i=vis[j],a=pos[Math.max(0,i-3)],b=pos[Math.min(pos.length-1,i+3)],m=pos[i];
   const ang=Math.atan2(-(P.fy(b[1])-P.fy(a[1])),P.fx(b[0])-P.fx(a[0])),X=P.fx(m[0]),Y=P.fy(m[1]),s=7;
   const tri=(X,Y,an)=>`M${X+s*Math.cos(an)},${Y-s*Math.sin(an)}L${X+s*Math.cos(an+2.5)},${Y-s*Math.sin(an+2.5)}L${X+s*Math.cos(an-2.5)},${Y-s*Math.sin(an-2.5)}Z`;
   P.path(pre+'ar'+k,[],`pl-mk dot c${c}`,{d:tri(X,Y,ang),top:true});P.path(pre+'arn'+k,[],`pl-mk dot c${c}`,{d:tri(X,P.fy(-m[1]),-ang+PI),top:true,style:'opacity:.55'})})}
 /* closing arc through infinity for poles at the origin: clockwise, touching both branch ends */
 if(r>0){/* φ0 = phase as ω → 0⁺; the ω < 0 end sits at φ0 + r·π minus the same deviation (mirror image) */
  const p0=L.bode(G,Math.min(ws1,ws2)*1e-6).ph,p1=L.bode(G,ws1).ph,p2=L.bode(G,ws2).ph,a0=2*p0+r*PI-p1;sweep=p2-a0;const n=Math.max(60,Math.ceil(Math.abs(sweep)/.03)),arc=[];
  for(let i=0;i<=n;i++){const t=i/n,ang=a0+sweep*t,rad=R1+(R2-R1)*t;arc.push([rad*Math.cos(ang),rad*Math.sin(ang)])}
  arc[0]=neg[0].slice();arc[n]=pos[0].slice();
  P.path(pre+'arc',arc,`pl-s c${c} dot thin`);
  const k=Math.round(n*Math.min(.5,.25/Math.max(.5,Math.abs(sweep)/(2*PI)))),A=arc[Math.max(1,k-2)],B=arc[k+2],M=arc[k],ang=Math.atan2(-(P.fy(B[1])-P.fy(A[1])),P.fx(B[0])-P.fx(A[0])),X=P.fx(M[0]),Y=P.fy(M[1]),s=6;
  P.path(pre+'arA',[],`pl-mk dot c${c}`,{d:`M${X+s*Math.cos(ang)},${Y-s*Math.sin(ang)}L${X+s*Math.cos(ang+2.5)},${Y-s*Math.sin(ang+2.5)}L${X+s*Math.cos(ang-2.5)},${Y-s*Math.sin(ang-2.5)}Z`,top:true,style:'opacity:.7'});
  /* label in the upper corner on the side of the arc – there is always room outside the circle */
  const lf=r===1&&arc[Math.round(n/2)][0]<0,lb=(k,t,y)=>P.text(pre+k,0,0,t,' c'+c,{px:lf?P.Lm+6:P.Lm+P.pw-6,py:P.Tm+y,anchor:lf?'start':'end'});lb('arct','uzavření',16);lb('arcu','přes ∞',30);
  nyqFar(P,G,{pre,c,p0,r,w:ws1,R:R1,pos,neg})}
 else{P.path(pre+'arc',[],'');P.path(pre+'arA',[],'');P.text(pre+'arct',0,0,'','')}
 if(P.x0<-1){P.mark(pre+'m1',-1,0,'+','');P.text(pre+'m1t',-1,0,'−1','',{dx:-4,dy:16,anchor:'end'})}
 if(o.unit)P.path(pre+'uc',Array.from({length:91},(_,i)=>[Math.cos(i*PI/45),Math.sin(i*PI/45)]),'lp-uc')}
function pzAxes(Gs,o,extra=[]){const all=[...Gs.flatMap(G=>[...expand(G.p),...expand(G.z)]),...extra];let m=Math.max(1,...all.map(r=>Math.max(Math.abs(r[0]),Math.abs(r[1]))))*1.35;if(o.r)m=o.r;
 /* o.flat: roots only, no branches – real roots do not need a tall plane */
 const ym=o.flat&&!o.r?Math.max(m*.42,...all.map(r=>Math.abs(r[1])*1.25)):o.r?m*.8:Math.max(m*.8,...all.map(r=>Math.abs(r[1])*1.25));
 const xr=Math.max(m*.35,...all.map(r=>r[0]*1.3+.2));
 return {x:{min:-m,max:o.disc?Math.max(1.4,xr):xr,label:o.disc?'Re z':'Re p'},y:{min:-ym,max:ym,label:o.disc?'Im z':'Im p'},equal:true,ratio:o.ratio||.7,h:o.h,shade:o.disc?null:{x1:0},unit:o.disc?'zone':null,hmax:o.hmax||420}}
/* multiplicity: a small number at the lower right of a mark that stands for several equal roots */
L.mult=(P,key,roots,cls)=>{const g=[];roots.forEach(r=>{const q=g.find(q=>Math.hypot(q.r[0]-r[0],q.r[1]-r[1])<1e-6);if(q)q.n++;else g.push({r,n:1})});g.forEach((q,i)=>{if(q.n>1)P.text(key+i,q.r[0],q.r[1],String(q.n),' '+cls,{dx:8,dy:15})})};
function drawPZ(P,G,o,pre='z',cls){const ps=expand(G.p),zs=expand(G.z);ps.forEach((r,i)=>P.mark(pre+'p'+i,r[0],r[1],'x',cls||'c2',{size:o.size||6}));zs.forEach((r,i)=>P.mark(pre+'z'+i,r[0],r[1],'o',cls||'c1',{size:o.size||6}));L.mult(P,pre+'mp',ps,cls||'c2');L.mult(P,pre+'mz',zs,cls||'c1')}
function drawDamping(P,xi,pre='dm'){if(!xi){P.path(pre,[],'');return}const a=Math.acos(clamp(xi,0,1)),R=Math.max(-P.x0,P.y1)*3;
 P.path(pre,[[-R*Math.cos(a),R*Math.sin(a)],[0,0],[-R*Math.cos(a),-R*Math.sin(a)]],'pl-ann c4');const t=Math.min(.6*P.y1/Math.max(Math.sin(a),1e-3),.62*-P.x0/Math.max(Math.cos(a),1e-3));/* stays inside the view for a narrow sector too */
 P.text(pre+'t',-t*Math.cos(a),t*Math.sin(a),'ξ = '+S.num(xi,2),' c4',a<.6?{dy:-9,anchor:'middle'}:{dx:-6,anchor:'end'})}
/* points where branches of the root locus meet: double roots of D + k·N, i.e. D'N = DN' with k = −D/N real and of the right
   sign; b = number of branches meeting there. k in time-constant form, pairs off the real axis once (im > 0) */
L.meet=G=>{const R=rational(G),B=polyTC(R.z),A=polyTC(R.p),sgn=Math.sign(G.k)||1,der=q=>q.slice(0,-1).map((c,i)=>c*(q.length-1-i));
 const ev=(q,x)=>q.reduce((u,c)=>[u[0]*x[0]-u[1]*x[1]+c,u[0]*x[1]+u[1]*x[0]],[0,0]),out=[];if(A.length<2)return out;
 for(const x of roots(addP(L.conv(der(A),B),B.length>1?L.conv(A,der(B)).map(c=>-c):[0]))){const a=ev(A,x),b=ev(B,x),w=b[0]*b[0]+b[1]*b[1];if(w<1e-12)continue;
  const k=-sgn*(a[0]*b[0]+a[1]*b[1])/w,ki=(a[1]*b[0]-a[0]*b[1])/w,e=1e-2*Math.max(1e-3,Math.hypot(x[0],x[1]));if(!(k>1e-7)||Math.abs(ki)>1e-3*k||x[1]<-e)continue;
  const o=out.find(q=>Math.hypot(q.x-x[0],q.y-x[1])<2*e);if(o)o.b++;else out.push({x:x[0],y:Math.abs(x[1])<e?0:x[1],k,b:2})}
 return out.sort((p,q)=>p.k-q.k)};
/* root locus by continuation in the gain: warm-started roots keep the branches apart, the step adapts to the motion */
L.rlocus=(G,o={})=>{/* a pole cancelled exactly by a zero does not move: a constant branch, the rest is computed without the pair */
 for(let i=0;i<G.p.length;i++){const j=G.z.findIndex(z=>Math.hypot(z[0]-G.p[i][0],z[1]-G.p[i][1])<1e-9);if(j<0)continue;const r=G.p[i],q=L.rlocus({...G,p:G.p.filter((_,k)=>k!==i),z:G.z.filter((_,k)=>k!==j)},o);
  if(!q.ks.length)q.ks=[0,1];for(const y of r[1]?[r[1],-r[1]]:[0])q.br.push(q.ks.map(()=>[r[0],y]));return q}
 const R=rational(G),Nn=polyTC(R.z),Dd=polyTC(R.p),sgn=Math.sign(G.k)||1,n=Dd.length-1;
 const ch=K=>addP(Dd,Nn.map(c=>c*K*sgn));const start=expand(R.p);if(start.length!==n)return {br:[],ks:[]};
 let scale=Math.max(1,...[...expand(R.p),...expand(R.z)].map(r=>Math.hypot(r[0],r[1])));const view=o.view||scale*4;
 const br=start.map(r=>[[r[0],r[1]]]),ks=[0];let cur=start.map(r=>[...r]),u=-7,du=.06,K0=Math.abs(G.k)||1,guard=0;
 const Kof=u=>K0*10**u;
 while(u<7&&guard++<4000){let un=u+du,nx=roots(ch(Kof(un)),cur);
  if(nx.length!==n)break;
  let mv=0;nx.forEach((r,i)=>{if(Math.min(Math.hypot(r[0],r[1]),Math.hypot(cur[i][0],cur[i][1]))<view*1.5)mv=Math.max(mv,Math.hypot(r[0]-cur[i][0],r[1]-cur[i][1]))});
  let dmin=Infinity;for(let i=0;i<n;i++)if(Math.hypot(cur[i][0],cur[i][1])<view*1.5)for(let j=i+1;j<n;j++)dmin=Math.min(dmin,Math.hypot(cur[i][0]-cur[j][0],cur[i][1]-cur[j][1]));
  if((mv>view*.025||mv>.5*dmin&&mv>view*1e-4)&&du>2e-4){du/=2;continue}
  nx.forEach((r,i)=>br[i].push(r));ks.push(Kof(un));cur=nx;u=un;if(mv<view*.008)du=Math.min(du*1.6,.25)}
 /* the steps jump over the exact meeting points, which would leave a small notch: add them (br and ks stay aligned) */
 for(const q of L.meet(G)){const i=ks.findIndex(k=>k>q.k);if(i<1)continue;const to=new Map();
  for(const y of q.y?[q.y,-q.y]:[0])br.map((b,n)=>[Math.max(...[i-1,i].map(j=>Math.hypot(b[j][0]-q.x,b[j][1]-y))),n]).sort((u,v)=>u[0]-v[0]).slice(0,q.b).forEach(([d,n])=>{if(d<view*.08)to.set(n,[q.x,y])});
  br.forEach((b,n)=>b.splice(i,0,to.get(n)||[(b[i-1][0]+b[i][0])/2,(b[i-1][1]+b[i][1])/2]));ks.splice(i,0,q.k)}
 return {br,ks,sgn}};

/* the public one-shot plot */
L.plot=(host,spec)=>{const P=LP(host,{alt:spec.alt});let sp=null,G=null;
 const api={P,set(s){sp=Object.assign({},s);G=L.sys(sp.sys||sp);const k=sp.kind||'bode';
   const Gs=[G,...(sp.more||[]).map(L.sys)];
   const ax=k==='bode'?bodeAxes(Gs,sp):k==='nyquist'?nyqAxes(G,sp):k==='pz'||k==='rlocus'?pzAxes(Gs,sp):k==='step'?null:sp.axes;if(ax&&ax.R)sp._R=ax.R;
   if(k==='step'){const r=L.step(G,{loop:sp.loop,t:sp.t});api.resp=r;const ys=r.y.filter(finite);let lo=Math.min(0,...ys),hi=Math.max(1.05,...ys);if(sp.ycap){lo=Math.max(lo,sp.ycap[0]);hi=Math.min(hi,sp.ycap[1])}if(sp.ymax!=null)hi=sp.ymax;if(sp.ymin!=null)lo=sp.ymin;const st=nice((hi-lo)/5);
    P.layout({x:{min:0,max:r.T,label:'t [s]'},y:{min:niceDn(lo,st),max:niceUp(hi,st),label:sp.ylabel||'y(t)'},ratio:.5,h:sp.h})}
   else P.layout(Object.assign(ax,{h:sp.h||ax.h}));
   draw();return api}};
 function draw(){P.begin();const k=sp.kind||'bode';let info=sp.info||'';
  if(k==='bode'){const m=drawBode(P,G,sp);(sp.more||[]).forEach((g,i)=>drawBode(P,L.sys(g),{...sp,margins:false,c:i+3,cp:i+3,thin:true,dash:true},'b'+i));
   if(sp.margins&&m&&!sp.info)info=`Fázová bezpečnost ${finite(m.pm)?S.num(m.pm,1)+'°':'∞'}${finite(m.wgc)?' při ω<sub>ř</sub> = '+S.fmt(m.wgc,3)+' rad/s':''}, amplitudová bezpečnost ${finite(m.gm)?S.num(m.gm,1)+' dB':'∞'}${finite(m.wpc)?' při ω = '+S.fmt(m.wpc,3)+' rad/s':''}.`}
  else if(k==='nyquist'){drawNyq(P,G,{...sp,R:sp._R});if(sp.count){const c=L.nyquistCount(G);info=info||`P = ${c.P} (nestabilní póly otevřené smyčky), N = ${String(c.N).replace('-','−')} (oběhy kolem −1 v kladném směru) → Z = P − N = ${c.Z}: uzavřená smyčka je ${S.verdict(c.Z===0)}`}}
  else if(k==='pz'){drawPZ(P,G,sp);(sp.more||[]).forEach((g,i)=>drawPZ(P,L.sys(g),sp,'m'+i,'c'+(i+3)));drawDamping(P,sp.damping)}
  else if(k==='rlocus'){const rl=L.rlocus(G,{view:Math.max(P.x1-P.x0,P.y1-P.y0)});rl.br.forEach((b,i)=>P.path('br'+i,b,'pl-s c1'));drawPZ(P,{...G,z:G.z,p:G.p},sp);
   if(sp.asym){const n=expand(G.p).length,m=expand(G.z).length,d=n-m;if(d>0){const sg=(expand(G.p).reduce((s,r)=>s+r[0],0)-expand(G.z).reduce((s,r)=>s+r[0],0))/d,R=Math.max(P.x1-P.x0,P.y1-P.y0)*2;
    for(let i=0;i<d;i++){const a=((rl.sgn>0?180:0)+360*i)/d/R2D;P.line('as'+i,sg,0,sg+R*Math.cos(a),R*Math.sin(a),'pl-ann c4')}P.mark('asc',sg,0,'dot','c4',{size:5});P.text('asct',sg,0,'σ = '+S.num(sg,2),' c4',{dy:-10,anchor:'middle'})}}
   if(sp.gain!=null){const cl=roots(L.charPoly({...G,k:sp.gain}));cl.forEach((r,i)=>P.mark('cl'+i,r[0],r[1],'sq',L.poleCls(r),{size:5}))}
   drawDamping(P,sp.damping)}
  else if(k==='step'){const r=api.resp;if(sp.ref!==false)P.hline('ref',sp.loop?1:L.sys(sp.sys||sp).k,'pl-ann c0');P.path('y',r.t.map((t,i)=>[t,r.y[i]]),'pl-s c1');
   (sp.more||[]).forEach((g,i)=>{const q=L.step(L.sys(g),{loop:sp.loop,t:r.T});P.path('ym'+i,q.t.map((t,j)=>[t,q.y[j]]),`pl-s c${i+3}`)})}
  for(const [i,c] of (sp.curves||[]).entries())P.path('cv'+i,c.pts,`pl-s c${c.c||1}`+(c.dash?' dash':'')+(c.thin?' thin':''),{yf:c.axis==='y2'?v=>P.fy(DB2PH(v)):null});
  for(const [i,m] of (sp.marks||[]).entries()){P.mark('mk'+i,m.x,m.axis==='y2'?DB2PH(m.y):m.y,m.shape||'dot','c'+(m.c||0));if(m.label)P.text('mkt'+i,m.x,m.axis==='y2'?DB2PH(m.y):m.y,m.label,' c'+(m.c||0),{dx:m.dx??8,dy:m.dy??-8,anchor:m.anchor})}
  for(const [i,n] of (sp.notes||[]).entries())P.text('nt'+i,n.x,n.axis==='y2'?DB2PH(n.y):n.y,n.text,' c'+(n.c||0),{anchor:n.anchor,dx:n.dx,dy:n.dy});
  P.end();if(info)P.info(info)}
 P.onResize=()=>draw();
 if(spec)api.set(spec);return api};
L.DB2PH=DB2PH;

/* ================= sisotool ================= */
S.sisotool=(host,spec={})=>{host.classList.add('siso');host.replaceChildren();
 const loop=spec.loop!==false,init=()=>({plant:L.sys(spec.plant||{k:1,p:[[-1,0]]}),reg:L.sys(spec.reg||{k:1}),tau:+(spec.plant&&spec.plant.tau||0)});
 let st=init();st.plant.tau=0;
 const views=spec.views||(loop?['rlocus','bode','step','nyquist']:['pz','bode','step']);
 const cards=D.createElement('div');cards.className='siso-cards'+(loop?' n2':'');host.appendChild(cards);
 /* toolbar */
 const bar=D.createElement('div');bar.className='siso-bar';host.appendChild(bar);
 const grid=D.createElement('div');grid.className='siso-grid n'+views.length;host.appendChild(grid);
 const out=D.createElement('div');out.className='siso-out';out.setAttribute('aria-live','polite');host.appendChild(out);
 const cells={},P={};for(const v of views){const c=D.createElement('div');c.className='siso-cell';const t=D.createElement('div');t.className='siso-h';
  t.textContent={rlocus:'Kořenový hodograf, ■ póly uzavřené smyčky',pz:'Póly × a nuly ○ v rovině p',bode:`${loop?'Bode otevřené smyčky':'Bodeho charakteristika'}: |F| modře, φ červeně`,step:loop?'Přechodová charakteristika uzavřené smyčky':'Přechodová charakteristika',nyquist:'Otevřená smyčka v komplexní rovině'}[v];
  const h=D.createElement('div');c.append(t,h);grid.appendChild(c);cells[v]=h;P[v]=LP(h,{alt:t.textContent})}
 const LOOP=()=>loop?L.series(st.reg,st.plant,{k:1,z:[],p:[],tau:st.tau}):L.series(st.plant,{k:1,z:[],p:[],tau:st.tau});
 /* the edited part: 'reg' or 'plant' */
 let tgt=loop&&!(spec.editPlant===true)?'reg':'plant';const part=w=>w==='reg'?st.reg:st.plant,owner=()=>part(tgt);
 /* controls: gain (log), delay, preset, add/remove */
 const mk=(tag,attrs,txt)=>{const e=D.createElement(tag);Object.assign(e,attrs||{});if(txt!=null)e.textContent=txt;return e};
 const gl=mk('label',{className:'siso-k'});gl.innerHTML='<span></span>';const gk=mk('input',{type:'range',min:-3,max:3,step:.001});const go=mk('output');gl.append(go,gk);bar.appendChild(gl);
 let tl=null,tk=null,to=null;if(spec.tau!==false){tl=mk('label',{className:'siso-k'});tl.innerHTML='<span>Dopravní zpoždění τ</span>';tk=mk('input',{type:'range',min:0,max:spec.tauMax||2,step:.005,value:0});to=mk('output');tl.append(to,tk);bar.appendChild(tl)}
 const row=mk('div',{className:'siso-btns'});bar.appendChild(row);
 let preset=null;if(loop&&spec.presets!==false){preset=mk('select',{'aria-label':'Typ regulátoru'});preset.innerHTML=[['','Regulátor…'],['P','P'],['I','I'],['PI','PI'],['PD','PD (reálný)'],['PID','PID (reálný)'],['lead','korekční člen – derivační'],['lag','korekční člen – integrační']].map(([v,t])=>`<option value="${v}">${t}</option>`).join('');row.appendChild(preset);
  preset.addEventListener('change',()=>{const t=preset.value;if(!t)return;tgt='reg';const ms=st.plant.p.map(r=>Math.hypot(r[0],r[1])).filter(x=>x>1e-9).sort((a,b)=>a-b);
   const a=ms[0]||1,ast=nZero(st.plant.p)>nZero(st.plant.z),b=ast?a/10:ms[1]||a*2,f=ms[ms.length-1]||a;/* zeros cancel the slowest poles, realisation poles 10× faster than the fastest one;
    with an integrator in the plant the zero that goes with the I part lies a decade below, two cancelled poles would leave a bare double integrator */
   const R={P:[[],[]],I:[[],[[0,0]]],PI:[[[ast?-a/10:-a,0]],[[0,0]]],PD:[[[-a,0]],[[-10*f,0]]],PID:[[[-a,0],[-b,0]],[[0,0],[-10*f,0]]],lead:[[[-a,0]],[[-6*a,0]]],lag:[[[-a/2,0]],[[-a/10,0]]]}[t];
   /* the gain is recalculated so that the crossover stays where it was; tuning is up to the user */
   const w=L.margins(LOOP()).wgc,m=w>0&&finite(w)?L.bode(st.reg,w).mag:0,nr={k:st.reg.k,z:R[0],p:R[1],tau:0};if(m>0)nr.k*=m/L.bode(nr,w).mag;st.reg=nr;sel=null;relayout();render()})}
 const btn=(t,f,title)=>{const b=mk('button',{type:'button',title:title||''},t);b.addEventListener('click',f);row.appendChild(b);return b};
 const scaleR=()=>Math.max(.5,...[...st.plant.p,...st.plant.z].map(r=>Math.hypot(r[0],r[1])))/2;
 const add=(k,r)=>()=>{owner()[k].push(r());if(preset)preset.value='';sel={who:tgt,kind:k,i:owner()[k].length-1};relayout();render()};
 btn('+ nula',add('z',()=>[-scaleR(),0]),'Přidat reálnou nulu');btn('+ pól',add('p',()=>[-scaleR(),0]),'Přidat reálný pól');
 btn('+ pár nul',add('z',()=>[-scaleR(),scaleR()]),'Komplexně sdružené nuly');btn('+ pár pólů',add('p',()=>[-scaleR(),scaleR()]),'Komplexně sdružené póly');
 btn('+ integrátor',add('p',()=>[0,0]),'Pól v počátku');
 btn('Výchozí',()=>{st=init();st.plant.tau=0;if(tk)tk.value=st.tau;if(preset)preset.value='';sel=null;relayout();render()});
 const setGainUI=()=>{const k=owner().k,t=!loop?'Zesílení K':tgt==='reg'?'Zesílení regulátoru K<sub>R</sub>':'Zesílení soustavy K<sub>S</sub>';if(gl._t!==t)gl.firstChild.innerHTML=gl._t=t;gk.value=clamp(Math.log10(Math.abs(k)||1e-3),-3,3);go.innerHTML=S.nv(k,Math.abs(k)>=100?0:Math.abs(k)>=10?1:Math.abs(k)>=1?2:3,{w:6});if(tk){tk.value=st.tau;to.innerHTML=S.nv(st.tau,2,{w:4})+' s'}};
 gk.addEventListener('input',()=>{owner().k=(owner().k<0?-1:1)*10**(+gk.value);render()});gk.addEventListener('change',()=>relayout(true,true));
 if(tk){tk.addEventListener('input',()=>{st.tau=+tk.value;render()});tk.addEventListener('change',()=>relayout(true,true))}
 /* selection and dragging */
 let sel=null,drag=null;
 const roots_of=()=>{const o=[];const add=(G,who)=>{G.p.forEach((r,i)=>o.push({who,kind:'p',i,r}));G.z.forEach((r,i)=>o.push({who,kind:'z',i,r}))};if(loop)add(st.reg,'reg');add(st.plant,'plant');return o};
 const editable=q=>q.who===tgt,FIX=5;/* marks of the other part: smaller, and dimmed by .lp-fixed */
 /* new axis ranges for the current system; anim → the view zooms smoothly to them */
 /* the same height and the same side margins, so all the frames are equal and in line (the third of three views is wide) */
 const even=v=>{if(views.length<3||views.length===3&&v===views[2])return null;const w=cells[views[0]].clientWidth||560,two=getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length>1;return {h:Math.round(clamp(w*.62,230,370)),ml:62,mr:two&&views.length===4?56:14}};
 function relayout(after,anim){const G=LOOP();
  for(const v of views){const ev=even(v);const p={layout:ax=>{if(ev)ax={...ax,...ev};if(anim)P[v].tween(ax,render);else P[v].layout(ax)}};
   if(v==='bode')p.layout(bodeAxes([G],{w:L.wrange(G)}));
   else if(v==='nyquist')p.layout(nyqAxes(G,{ratio:.72,unit:true}));
   else if(v==='rlocus'){let cl=[];try{cl=compact(L.closedPoles(G))}catch(e){}const m=r=>Math.hypot(r[0],r[1]),far=2.5*Math.max(1,...[...expand(G.p),...expand(G.z)].map(m));cl=cl.filter(r=>m(r)<far);
    /* fast real poles far to the left (realisation constants) would squeeze the interesting part around the origin into one spot:
       cut the view at a gap of 4× or more in the distances; draw() notes them at the edge */
    const all=[...G.p,...G.z,...cl].filter(r=>m(r)>1e-9).sort((a,b)=>m(b)-m(a));let lim=Infinity;for(let i=0;i<all.length-1&&!all[i][1]&&all[i][0]<0;i++)if(m(all[i])>4*m(all[i+1])&&m(all[i])>4){lim=m(all[i+1])*1.001;break}
    const cut=q=>q.filter(r=>m(r)<=lim);p.layout(pzAxes([{...G,p:cut(G.p),z:cut(G.z)}],{ratio:.62,hmax:380},cut(cl)))}
   else if(v==='pz'){let cl=[];const far=2.5*Math.max(1,...[...expand(G.p),...expand(G.z)].map(r=>Math.hypot(r[0],r[1])));p.layout(pzAxes([G],{ratio:.62,hmax:380,flat:v==='pz'},cl.filter(r=>Math.hypot(r[0],r[1])<far)))}
   else if(v==='step'){const r=L.step(G,{loop});const ys=r.y.filter(finite);let lo=Math.min(0,...ys),hi=Math.max(1.1,...ys);hi=Math.min(hi,loop?3:Math.max(3,hi));lo=Math.max(lo,-2);const s=nice((hi-lo)/5);
    p.layout({x:{min:0,max:r.T,label:'t [s]'},y:{min:niceDn(lo,s),max:niceUp(hi,s),label:'y(t)'},ratio:.56,hmax:330})}}}
 let raf=0;const render=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
 /* spec.onEdit(changed): tells the page whether the system still is the one it was started with */
 const keyOf=s=>JSON.stringify([s.plant,s.reg].map(g=>[g.k,g.z,g.p]).concat(s.tau),(k,v)=>typeof v==='number'?+v.toFixed(9)+0:v),key0=keyOf(init());let edited=false;
 function draw(){const G=LOOP(),key=keyOf(st);if(spec.onEdit){const e=key!==key0;if(e!==edited)spec.onEdit(edited=e)}setGainUI();list();if(key!==texKey)setTex(key);let m=null;const ring=sel||null;
  /* root locus / pz */
  for(const v of ['rlocus','pz'])if(P[v]){const p=P[v];p.begin();
   if(v==='rlocus'){const view=Math.max(p.x1-p.x0,p.y1-p.y0);L.rlocus(G,{view}).br.forEach((b,i)=>p.path('br'+i,b,'pl-s c1 thin'));
    let cl=[];try{cl=L.closedPoles(G)}catch(e){}cl.forEach((r,i)=>p.mark('cl'+i,r[0],r[1],'sq',L.poleCls(r),{size:4.5}))}
   roots_of().sort((a,b)=>editable(a)-editable(b)).forEach(q=>{const ed=editable(q),cls=(q.kind==='p'?'c2':'c1')+(ed?' lp-drag':' lp-fixed');[q.r,...(q.r[1]>EPS?[[q.r[0],-q.r[1]]]:[])].forEach((r,h)=>p.mark(`r${q.who}${q.kind}${q.i}_${h}${ed?'e':''}`,r[0],r[1],q.kind==='p'?'x':'o',cls,{size:ed?7.5:FIX,hit:ed}))});
   for(const k of ['p','z'])L.mult(p,'mu'+k,roots_of().filter(q=>q.kind===k).flatMap(q=>q.r[1]>EPS?[q.r,[q.r[0],-q.r[1]]]:[q.r]),k==='p'?'c2':'c1');
   if(v==='rlocus')roots_of().filter(q=>q.r[0]<p.x0).forEach((q,i)=>p.text('off'+i,0,0,`← ${q.kind==='p'?'×':'○'} v ${inp(q.r[0],3)}`,(q.kind==='p'?'c2':'c1')+(editable(q)?'':' lp-fixed'),{px:p.Lm+8,py:p.fy(0)-10-16*i}));
   if(ring){const r=(ring.who==='reg'?st.reg:st.plant)[ring.kind][ring.i];if(r){p.mark('sel',r[0],r[1],'ring','c4');if(r[1]>EPS)p.mark('selc',r[0],-r[1],'ring','c4')}}
   p.end()}
  if(P.bode){const p=P.bode;p.begin();m=drawBode(p,G,{margins:loop},'m');
   p.path('hitmag',logs(p.x0,p.x1,200).map(w=>[w,L.bode(G,w).db]),'lp-hitline');
   /* break points of all the roots on the magnitude curve; only those of the edited part can be dragged, so they are drawn on top */
   const bk=roots_of().map(q=>({...q,w:Math.hypot(q.r[0],q.r[1])})).filter(q=>q.w>1e-9).map(q=>({...q,db:L.bode(G,q.w).db})).sort((a,b)=>editable(a)-editable(b));
   bk.forEach(q=>{const ed=editable(q);p.mark(`bk${q.who}${q.kind}${q.i}${ed?'e':''}`,q.w,q.db,q.kind==='p'?'x':'o',(q.kind==='p'?'c2':'c1')+(ed?' lp-drag':' lp-fixed'),{size:ed?7:FIX,hit:ed});
    if(ring&&ring.who===q.who&&ring.kind===q.kind&&ring.i===q.i){p.vline('selw',q.w,'pl-ann c4');p.mark('selb',q.w,q.db,'ring','c4')}});
   for(const k of ['p','z'])L.mult(p,'bm'+k,bk.filter(q=>q.kind===k).map(q=>[q.w,q.db]),k==='p'?'c2':'c1');
   p.end()}
  if(P.nyquist){const p=P.nyquist;p.begin();drawNyq(p,G,{unit:true});p.end()}
  if(P.step){const p=P.step;p.begin();const r=L.step(G,{loop,t:p.x1,n:loop&&st.tau?1200:600});p.hline('w',loop?1:G.k,'pl-ann c0');p.path('y',r.t.map((t,i)=>[t,r.y[i]]),'pl-s c1');p.end();st.resp=r}
  /* readout: fixed words, numbers in value chips */
  if(!m)m=loop?L.margins(G):null;const cnt=loop?L.nyquistCount(G):null;let cl=[];try{cl=loop?L.closedPoles(G):expand(G.p)}catch(e){}
  const stab=loop?cnt.stable:cl.every(r=>r[0]<-1e-9);const r=st.resp;const fin=loop?(stab?(nZero(G.p)>nZero(G.z)?1:(()=>{const k=G.k;return k/(1+k)})()):NaN):(stab?G.k:NaN);const si=r&&stab?L.stepInfo(r,fin):{};
  const dash=w=>S.nvNone(w);
  out.innerHTML=(loop?`<span>ω<sub>ř</sub> ${finite(m.wgc)?S.nv(m.wgc,3,{w:7}):dash(7)} rad/s</span><span>fázová bezpečnost ${finite(m.pm)?S.nv(m.pm,1,{sign:true,w:6}):dash(6)}°</span><span>amplitudová bezpečnost ${finite(m.gm)?S.nv(m.gm,1,{sign:true,w:6}):dash(6)} dB</span>`:'')+
   `<span>${loop?'uzavřená smyčka':'systém'} ${S.verdict(stab)}</span><span>překmit ${finite(si.os)?S.nv(si.os,1,{w:5}):dash(5)} %</span><span>${loop?'doba regulace':'doba ustálení'} (5 %) ${finite(si.ts)?si.ts>=r.t[r.t.length-1]*.999?`&gt; ${S.nv(si.ts,0,{w:6})}`:S.nv(si.ts,2,{w:7}):dash(7)} s</span>`+
   (loop?`<span>ustálená odchylka ${stab?S.nv(1-fin,3,{w:6}):dash(6)}</span>`:'');
 }
 /* hit testing in the pole–zero planes */
 const hitRoot=(p,q,list)=>{let best=null,bd=18;for(const o of list){for(const r of [o.r,...(o.r[1]>EPS?[[o.r[0],-o.r[1]]]:[])]){const d=Math.hypot(p.fx(r[0])-q.px,p.fy(r[1])-q.py);if(d<bd){bd=d;best={...o,neg:r[1]<0}}}}return best};
 /* the dragged root follows the pointer, clamped to the visible part of the plane */
 const moveRoot=(p,q)=>{const G=drag.h.who==='reg'?st.reg:st.plant,arr=G[drag.h.kind],r=arr[drag.h.i];if(!r)return;
  const x=p.ix(clamp(q.px,p.Lm+4,p.Lm+p.pw-4)),y=p.iy(clamp(q.py,p.Tm+4,p.Tm+p.ph-4));
  arr[drag.h.i]=r[1]>EPS?[x,Math.max(Math.abs(y),1e-3)]:[Math.abs(x)<.02*(p.x1-p.x0)?0:x,0];render()};
 let zoomT=0;const zoomOut=p=>{zoomT=0;if(!drag||!drag.h||!drag.out)return;const a=p.ax,f=1.018;
  if(p.x1-p.x0<2e4){p.layout({...a,x:{...a.x,min:a.x.min*f,max:a.x.max*f},y:{...a.y,min:a.y.min*f,max:a.y.max*f}});moveRoot(p,drag.out)}zoomT=requestAnimationFrame(()=>zoomOut(p))};
 /* end of a drag: the highlight goes away (a plain click keeps it, the item stays marked in the list too) and all views zoom to fit */
 const release=()=>{const d=drag;drag=null;if(d&&(d.moved||!d.h&&!d.bk))sel=null;relayout(true,true);render()};
 for(const v of ['rlocus','pz'])if(P[v]){const p=P[v];
  p.onDown=q=>{const h=hitRoot(p,q,roots_of().filter(editable));if(h){sel={who:h.who,kind:h.kind,i:h.i};drag={v,h,x:q.px,y:q.py};render();return true}
   if(sel){sel=null;render()}return false};
  p.onMove=q=>{if(!drag)return;
   if(Math.hypot(q.px-drag.x,q.py-drag.y)>3)drag.moved=true;moveRoot(p,q);
   /* pointer outside the plot: the root stays at the edge and the view keeps zooming out, so it is never lost */
   drag.out=q.px<p.Lm||q.px>p.Lm+p.pw||q.py<p.Tm||q.py>p.Tm+p.ph?q:null;if(drag.out&&!zoomT)zoomT=requestAnimationFrame(()=>zoomOut(p))};
  p.onUp=release;
  p.onHover=q=>{const h=hitRoot(p,q,roots_of().filter(editable));p.svg.style.cursor=h?'grab':''}}
 if(P.bode){const p=P.bode;
  p.onDown=q=>{const G=LOOP();for(const o of roots_of().filter(editable)){const w=Math.hypot(o.r[0],o.r[1]);if(w<1e-9)continue;if(Math.hypot(p.fx(w)-q.px,p.fy(L.bode(G,w).db)-q.py)<16){sel={who:o.who,kind:o.kind,i:o.i};drag={bk:o,ang:Math.atan2(o.r[1],o.r[0]),x:q.px};render();return true}}
   const db=L.bode(G,q.x).db;if(Math.abs(p.fy(db)-q.py)<14){drag={gain:true,y0:q.y,k0:owner().k};return true}return false};
  p.onMove=q=>{if(!drag)return;if(drag.gain){owner().k=drag.k0*10**((q.y-drag.y0)/20);render();return}
   if(Math.abs(q.px-drag.x)>3)drag.moved=true;const o=drag.bk,G=o.who==='reg'?st.reg:st.plant,w=clamp(q.x,p.x0,p.x1);G[o.kind][o.i]=[w*Math.cos(drag.ang),Math.max(0,w*Math.sin(drag.ang))];render()};
  p.onUp=release;
  p.onHover=q=>{const G=LOOP();let c='';for(const o of roots_of().filter(editable)){const w=Math.hypot(o.r[0],o.r[1]);if(w>1e-9&&Math.hypot(p.fx(w)-q.px,p.fy(L.bode(G,w).db)-q.py)<16)c='ew-resize'}if(!c&&Math.abs(p.fy(L.bode(G,q.x).db)-q.py)<14)c='ns-resize';p.svg.style.cursor=c}}
 /* ---- the two cards: formula and list of the gain, zeros and poles; rebuilt when the structure changes, else only the numbers */
 const inp=(v,n=4)=>String(+(+v).toPrecision(n)).replace('.',',').replace('-','−'),num=t=>{const x=parseFloat(String(t).trim().replace(/[−–]/g,'-').replace(',','.'));return Number.isFinite(x)?x:null};
 const nvS=v=>S.nv(v,Math.abs(v)>=10?1:Math.abs(v)>=1?2:3,{w:6}),done=()=>{relayout(true,true);render()};let sig='',upd=[],F={},texKey=null,texT=0;
 const field=(box,get,set,name)=>{const e=mk('input',{type:'text',inputMode:'decimal',autocomplete:'off'});e.setAttribute('aria-label',name);box.append(e);upd.push(()=>{if(D.activeElement!==e||e._ok){e.value=inp(get());e._ok=false}});
  e.addEventListener('change',()=>{const x=num(e.value);if(x!==null)set(x);e._ok=true;done()});e.addEventListener('keydown',k=>{if(k.key==='Enter')e.blur()});return e};
 const card=who=>{const G=part(who),on=who===tgt,c=mk('div',{className:'siso-card'+(on&&loop?' on':'')}),h=mk('div',{className:'siso-ch'});h.append(mk('b',{},who==='reg'?'Regulátor':loop?'Soustava':'Systém'));
  if(loop&&spec.editPlant!==false){const b=mk('button',{type:'button'},on?'upravuješ':'upravit');b.setAttribute('aria-pressed',on);b.addEventListener('click',()=>{tgt=who;sel=null;render()});h.append(b)}
  const f=F[who]=mk('div',{className:'siso-f'}),l=mk('dl');c.append(h,f,l);const row=t=>{const d=mk('dd');l.append(mk('dt',{},t),d);return d};
  const g=row('Zesílení'),gc=mk('span',{className:'siso-chip'});gc.append(mk('span',{},who==='reg'?'K_R':loop?'K_S':'K'));gc.firstChild.innerHTML=who==='reg'?'K<sub>R</sub>':loop?'K<sub>S</sub>':'K';g.append(gc);
  if(on)field(gc,()=>part(who).k,x=>{if(x)part(who).k=x},'Zesílení');else{const v=mk('span');gc.append(v);upd.push(()=>{v.textContent=inp(part(who).k)})}
  if(who==='plant'&&tk){const t=mk('span',{className:'siso-chip'});g.append(t);upd.push(()=>{t.style.display=st.tau>0?'':'none';t.innerHTML='τ '+S.nv(st.tau,2,{w:4})+' s'})}
  for(const k of ['z','p']){const d=row(k==='z'?'Nuly':'Póly');if(!G[k].length)d.append(mk('span',{className:'siso-no'},'žádné'));
   G[k].forEach((r0,i)=>{const e=mk('span',{className:'siso-chip'}),get=()=>part(who)[k][i]||r0,set=v=>{part(who)[k][i]=v},ic=mk('i',{className:k==='z'?'z':'p'},k==='z'?'○':'×');ic.style.color=`var(--c${k==='p'?2:1})`;e.append(ic);
    if(r0[1]>EPS){if(on){field(e,()=>get()[0],x=>set([x,get()[1]]),'Reálná část');e.append('±');field(e,()=>get()[1],x=>{if(x)set([get()[0],Math.abs(x)])},'Imaginární část');e.append('j')}else{const v=mk('span');e.append(v);upd.push(()=>{const r=get();v.textContent=inp(r[0])+' ± '+inp(r[1])+'j'})}}
    else if(Math.abs(r0[0])<1e-12)e.append(k==='p'?'0 (integrátor)':'0 (derivace)');
    else{const at=mk('span'),t=mk('span',{className:'siso-at'},'T =');e.append(at,t);
     if(on){field(e,()=>-1/get()[0],x=>{if(x)set([-1/x,0])},'Časová konstanta v sekundách');upd.push(()=>{at.innerHTML=nvS(get()[0])})}else{const v=mk('span');e.append(v);upd.push(()=>{at.textContent=inp(get()[0],3);v.textContent=inp(-1/get()[0],3)})}e.append('s')}
    if(on){const b=mk('button',{type:'button',title:k==='z'?'Odebrat nulu':'Odebrat pól'},'✕');b.setAttribute('aria-label',b.title);b.addEventListener('click',ev=>{ev.stopPropagation();part(who)[k].splice(i,1);if(preset)preset.value='';sel=null;relayout();render()});e.append(b)}
    const mark=()=>{sel={who,kind:k,i};render()};e.addEventListener('click',mark);e.addEventListener('focusin',ev=>{if(ev.target.tagName==='INPUT')mark()});
    upd.push(()=>e.classList.toggle('sel',!!sel&&sel.who===who&&sel.kind===k&&sel.i===i));d.append(e)})}
  return c};
 function list(){const parts=loop?['plant','reg']:['plant'],k=JSON.stringify([tgt,parts.map(w=>['z','p'].map(q=>part(w)[q].map(r=>r[1]>EPS?2:Math.abs(r[0])<1e-12?0:1)))]);
  if(k!==sig){sig=k;upd=[];cards.replaceChildren(...parts.map(card));texKey=null}upd.forEach(f=>f())}
 /* the formula follows a drag about ten times per second */
 function setTex(key){const go=()=>{texT=performance.now();texKey=keyOf(st);const put=(w,t)=>{if(!F[w])return;F[w].innerHTML=`\\(${t}\\)`;S.typeset&&S.typeset(F[w])};if(loop)put('reg',L.tex(st.reg,'F_R'));put('plant',L.tex({...st.plant,tau:st.tau},loop?'F_S':'F'))};
  clearTimeout(setTex.t);if(texKey===null||performance.now()-texT>90)go();else setTex.t=setTimeout(go,100)}
 for(const v of views)P[v].onResize=()=>{relayout(false);draw()};
 st.tau=+(spec.plant&&spec.plant.tau||0);if(tk)tk.value=st.tau;
 const start=()=>{relayout();draw()};
 if(S.whenHot)S.whenHot(host,start);else start();
 return {get state(){return st},render,relayout}};

/* ================= sketch (drawing pad) ================= */
S.sketch=(host,spec)=>{host.classList.add('sketch');host.replaceChildren();
 const wrap=D.createElement('div');host.appendChild(wrap);const P=LP(wrap,{alt:spec.alt||'Kreslicí plocha'});
 const ax=spec.axes;const toY2=ax.y2?v=>DB2PH(v):null;/* phase values are drawn on the dB axis through the 20 dB ↔ 90° mapping */
 const layout=()=>P.layout({x:ax.x,y:ax.y,y2:ax.y2?{map:v=>-180-4.5*v,label:ax.y2.label||'φ [°]'}:null,equal:ax.equal,ratio:ax.ratio||(ax.equal?.75:.58),h:ax.h,shade:ax.shade,unit:ax.unit});
 const tg=spec.target,yAxis=tg.axis==='y2',poly=spec.mode==='poly';/* poly: corners of a broken line (asymptotes), kept sorted by x in one stroke */
 const bar=D.createElement('div');bar.className='sketch-bar';host.appendChild(bar);
 const tip=D.createElement('span');tip.className='sketch-tip';tip.textContent=spec.mode==='points'?`Klikni na ${spec.n||1} ${(spec.n||1)===1?'bod':'body'} (bod jde přetáhnout).`:poly?'Klikáním přidávej body, čára je spojí sama. Bod jde přetáhnout.':tg.type==='fn'?'Kresli myší nebo prstem. Část opravíš tím, že ji překreslíš.':'Kresli myší nebo prstem; křivku můžeš skládat z více tahů.';
 const undo=D.createElement('button');undo.type='button';undo.textContent='Zpět';const clr=D.createElement('button');clr.type='button';clr.textContent='Smazat';bar.append(undo,clr,tip);
 let strokes=spec.strokes?JSON.parse(JSON.stringify(spec.strokes)):[],cur=null,locked=false,shown=null,past=[];
 const remember=()=>{past.push(JSON.stringify(strokes));if(past.length>60)past.shift()},undoStep=()=>{if(locked)return;if(past.length)strokes=JSON.parse(past.pop());else if(poly&&strokes[0]&&strokes[0].length>1)strokes[0].pop();else strokes.pop();cur=null;draw();changed()};
 /* stored coordinates: x in axis units, y in left-axis units (phase converted) */
 const conv=pt=>yAxis?[pt[0],-180-4.5*pt[1]]:pt;/* left (dB) → target units */
 function draw(){P.begin();
  (spec.given||[]).forEach((g,i)=>P.path('g'+i,g.pts,`pl-s c${g.c||1}`+(g.dash?' dash':'')+(g.thin?' thin':''),{yf:g.axis==='y2'?v=>P.fy(DB2PH(v)):null}));
  (spec.givenMarks||[]).forEach((m,i)=>{const c=m.c===0?'':'c'+(m.c||2);P.mark('gm'+i,m.x,m.axis==='y2'?DB2PH(m.y):m.y,m.shape||'x',c);if(m.label)P.text('gmt'+i,m.x,m.axis==='y2'?DB2PH(m.y):m.y,m.label,' '+c,m.shape==='+'?{dx:-4,dy:16,anchor:'end'}:{dx:8,dy:-8})});
  if(shown){const yf=yAxis?v=>P.fy(DB2PH(v)):null;
   if(tg.type==='fn'){const band=[...shown.ref.map(p=>[p[0],p[1]+shown.tol(p[0])]),...shown.ref.slice().reverse().map(p=>[p[0],p[1]-shown.tol(p[0])])];P.path('band',band,'lp-band',{yf,area:true});P.path('ref',shown.ref,'pl-s c3',{yf})}
   else if(tg.type==='set')(tg.branches||[tg.pts]).forEach((b,i)=>P.path('ref'+i,b,'pl-s c3 lp-refset'));
   (tg.keys||[]).forEach((k,i)=>{P.mark('k'+i,k.x,yAxis?DB2PH(k.y):k.y,'o','c3',{size:5});if(k.label)P.text('kt'+i,k.x,yAxis?DB2PH(k.y):k.y,k.label,' c3',P.fx(k.x)>P.W*.6?{dx:-8,dy:18,anchor:'end'}:{dx:8,dy:-8})});
   if(tg.type==='points')tg.pts.forEach((k,i)=>P.mark('tp'+i,k[0],k[1],'o','c3',{size:7}))}
  if(spec.mode==='points')strokes.forEach((s,i)=>P.mark('u'+i,s[0][0],s[0][1],'dot',shown?(shown.okPts&&shown.okPts[i]?'c3':'c2'):'c4',{size:8,hit:!locked}));
  else strokes.forEach((s,i)=>P.path('u'+i,s,'pl-s lp-user'+(shown?(shown.okStroke?' ok':' bad'):'')));
  if(poly&&strokes[0])strokes[0].forEach((p,i)=>P.mark('v'+i,p[0],p[1],'dot',shown?(shown.okStroke?'c3':'c2'):'c4',{size:6,hit:!locked}));
  P.end()}
 P.onDown=q=>{if(locked)return false;remember();
  if(poly){if(!strokes.length)strokes=[[]];const s=strokes[0];let i=s.findIndex(p=>Math.hypot(P.fx(p[0])-q.px,P.fy(p[1])-q.py)<16);if(i<0){i=s.findIndex(p=>p[0]>q.x);if(i<0)i=s.length;s.splice(i,0,[Math.min(P.x1,Math.max(P.x0,q.x)),q.y])}cur=i;draw();return true}
  if(spec.mode==='points'){const i=strokes.findIndex(s=>Math.hypot(P.fx(s[0][0])-q.px,P.fy(s[0][1])-q.py)<16);if(i>=0){cur=i;return true}if(strokes.length>=(spec.n||1))strokes.shift();strokes.push([[q.x,q.y]]);cur=strokes.length-1;draw();changed();return true}
  cur=[[q.x,q.y]];strokes.push(cur);draw();return true};
 P.onMove=q=>{if(locked||cur==null)return;
  if(poly){const s=strokes[0],lo=cur?s[cur-1][0]:P.x0,hi=cur<s.length-1?s[cur+1][0]:P.x1;s[cur]=[Math.min(hi,Math.max(lo,q.x)),q.y];draw();return}if(spec.mode==='points'){strokes[cur]=[[q.x,q.y]];draw();return}const l=cur[cur.length-1];if(Math.hypot(P.fx(l[0])-q.px,P.fy(l[1])-q.py)>=2.5){cur.push([q.x,q.y]);draw()}};
 P.onUp=()=>{
  /* a mere tap draws nothing; a new stroke replaces the older ones in its x range, so a part is corrected by drawing it again */
  if(Array.isArray(cur)){if(cur.length<2){strokes.pop();past.pop()}else if(tg.type==='fn'){const xs=cur.map(p=>p[0]),lo=Math.min(...xs),hi=Math.max(...xs),keep=[];for(const s of strokes)if(s!==cur){let part=[];for(const p of s){if(p[0]<lo||p[0]>hi)part.push(p);else{if(part.length>1)keep.push(part);part=[]}}if(part.length>1)keep.push(part)}strokes=[...keep,cur]}draw()}
  cur=null;changed()};
 undo.addEventListener('click',undoStep);clr.addEventListener('click',()=>{if(locked)return;if(strokes.length)remember();strokes=[];draw();changed()});
 const changed=()=>{if(spec.onChange)spec.onChange(strokes)};
 P.onResize=draw;layout();draw();wrap.querySelector('svg').classList.add('sketch-svg');
 /* ---- grading ---- */
 const tolF=x=>{const t=tg.tol;if(typeof t==='number')return t;if(Array.isArray(t)){for(const [x1,v] of t)if(x<=x1)return v;return t[t.length-1][1]}return 1};
 const interp=(pts,x)=>{for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];if((a[0]-x)*(b[0]-x)<=0&&a[0]!==b[0]){const f=ax.x.log?(Math.log(x)-Math.log(a[0]))/(Math.log(b[0])-Math.log(a[0])):(x-a[0])/(b[0]-a[0]);return a[1]+f*(b[1]-a[1])}}return NaN};
 function userY(x){let v=NaN;for(const s of strokes){if(s.length<2)continue;const y=interp(s,x);if(finite(y))v=y}return v}
 function grade(){const res={ok:false,score:0,msg:''};
  if(spec.mode==='points'){const ok=tg.pts.map(t=>{const sx=(P.x1-P.x0),sy=(P.y1-P.y0);return strokes.some(s=>{const u=s[0];return ax.x.log?Math.abs(Math.log10(u[0]/t[0]))<=(t[2]??tg.tol??.15)&&Math.abs(u[1]-t[1])<=(t[3]??tg.tolY??sy*.06):Math.hypot((u[0]-t[0])/sx,(u[1]-t[1])/sy)<=(tg.tol||.05)})});
   const okPts=strokes.map(s=>tg.pts.some(t=>{const u=s[0];const sx=(P.x1-P.x0),sy=(P.y1-P.y0);return ax.x.log?Math.abs(Math.log10(u[0]/t[0]))<=(t[2]??tg.tol??.15)&&Math.abs(u[1]-t[1])<=(t[3]??tg.tolY??sy*.06):Math.hypot((u[0]-t[0])/sx,(u[1]-t[1])/sy)<=(tg.tol||.05)}));
   res.ok=ok.every(Boolean)&&strokes.length>=tg.pts.length;res.score=ok.filter(Boolean).length/tg.pts.length;res.msg=`Správně umístěné body: ${ok.filter(Boolean).length} z ${tg.pts.length}.`;shown={okPts};return res}
  if(!strokes.some(s=>s.length>1)){res.msg='Nic nenakresleno.';shown={ref:tg.pts,tol:tolF,okStroke:false};return res}
  if(tg.type==='fn'){const ref=tg.pts,x0=Math.max(ref[0][0],P.x0),x1=Math.min(ref[ref.length-1][0],P.x1),M=80,vis=v=>{const y=yAxis?DB2PH(v):v;return y>=P.y0-1&&y<=P.y1+1};let cov=0,good=0,n=0;/* only where the reference is inside the plot */
   for(let i=0;i<=M;i++){const x=ax.x.log?x0*(x1/x0)**(i/M):x0+(x1-x0)*i/M,r=interp(ref,x);if(!finite(r)||!vis(r))continue;n++;const u0=userY(x);if(!finite(u0))continue;cov++;const u=conv([x,u0])[1];if(Math.abs(u-r)<=tolF(x))good++}
   const keys=(tg.keys||[]).filter(k=>vis(k.y)).map(k=>{const u0=userY(k.x),u=finite(u0)?conv([k.x,u0])[1]:NaN;return {...k,ok:finite(u)&&Math.abs(u-k.y)<=(k.tol??tolF(k.x))}});
   const c=n?cov/n:0,a=cov?good/cov:0;res.score=c*a;res.ok=c>=.85&&a>=.8&&keys.every(k=>k.ok);
   res.msg=`Pokrytý rozsah ${Math.round(c*100)} %, v toleranci ${Math.round(a*100)} % nakreslené části.`+(keys.length?' Klíčové body: '+keys.map(k=>`${k.label||'bod'} ${k.ok?'✓':'✗'}`).join(', ')+'.':'');
   shown={ref,tol:tolF,okStroke:res.ok};return res}
  /* a set of curves (Nyquist, root locus): both ways – the reference is covered and nothing extra is drawn */
  const sx=P.x1-P.x0,sy=P.y1-P.y0,tol=tg.tol||.06,nd=(a,b)=>Math.hypot((a[0]-b[0])/sx,(a[1]-b[1])/sy);
  const inV=p=>p[0]>=P.x0&&p[0]<=P.x1&&p[1]>=P.y0&&p[1]<=P.y1;
  const rs=(pts)=>{const o=[];for(let i=0;i<pts.length;i++){const p=pts[i];if(!finite(p[0])||!finite(p[1])||!inV(p))continue;if(!o.length||nd(o[o.length-1],p)>.012)o.push(p)}return o};
  const ref=(tg.branches||[tg.pts]).flatMap(rs),usr=strokes.flatMap(rs);
  const rec=ref.filter(r=>usr.some(u=>nd(u,r)<=tol)).length/Math.max(1,ref.length),pre=usr.filter(u=>ref.some(r=>nd(u,r)<=tol*1.2)).length/Math.max(1,usr.length);
  const keys=(tg.keys||[]).map(k=>({...k,ok:usr.some(u=>nd(u,[k.x,k.y])<=(k.tol||tol*1.3))}));
  res.score=rec*pre;res.ok=rec>=.8&&pre>=.8&&keys.every(k=>k.ok);
  res.msg=`Nakreslená křivka pokrývá ${Math.round(rec*100)} % správného průběhu, mimo něj leží ${Math.round((1-pre)*100)} % tvé kresby.`+(keys.length?' Klíčové body: '+keys.map(k=>`${k.label||'bod'} ${k.ok?'✓':'✗'}`).join(', ')+'.':'');
  shown={okStroke:res.ok};return res}
 return {undo:undoStep,grade(){const r=grade();locked=true;bar.hidden=true;draw();return r},reveal(){if(tg.type==='fn')shown={ref:tg.pts,tol:tolF,okStroke:false};else if(tg.type==='points')shown={okPts:strokes.map(()=>false)};else shown={okStroke:false};locked=true;bar.hidden=true;draw()},
  get strokes(){return strokes},set strokes(s){strokes=s||[];draw()},lock(){locked=true}}};

/* ---------- declarative ---------- */
L.ss=dss;L.conv=conv;L.addP=addP;L.polyTC=polyTC;L.expand=expand;L.compact=compact;L.logs=logs;L.nice=nice;
S.lti=L;
S.typesetHooks.push(root=>{for(const e of root.querySelectorAll('[data-lti]:not([data-done])')){e.dataset.done='1';
 try{const sp=JSON.parse(e.getAttribute('data-lti'));const go=()=>{if(sp.kind==='siso')S.sisotool(e,sp);else L.plot(e,sp)};S.whenHot?S.whenHot(e,go):go()}
 catch(err){console.warn('Graf data-lti:',err);e.textContent='Chyba grafu: '+err.message}}});
if(D.body&&S.typeset)S.typeset(D.body);
})();
