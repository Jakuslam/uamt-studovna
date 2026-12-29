/* Studovna – state (phase) portraits of second-order systems with draggable initial states and linked time plots.
   Examples: engine/components.html (section „Stavové portréty“). Needs lti.js (live plot) and sim.js (controls, only for spec.controls).

   Studovna.phase(el, spec) → {set(patch), v, runs, plane, redraw()}
     One look for every portrait: thin grey streamlines with arrows = where the state is carried, coloured lines = trajectories
     from the points that can be dragged, equilibria: green dot = asymptotically stable, orange ring = centre (closed curves around),
     red ring = unstable, red cross = saddle, black square = other (non-isolated, not decided by the linearization).
     f:(x,y,v,q)=>[dx,dy]            right-hand sides; or two strings with x, y, v (['y','-sin(x)-0.2*y']) – JSON, drill questions
     x:[min,max], y:[min,max]        window (or a function of v); xl:'x_1', yl:'x_2' axis labels; equal, h, ratio, ml (left margin)
     controls:[…]                    see Studovna.ui.controls; v = current values, passed to every function below; ctlHost: own place
     init:[[x0,y0],…]                initial states – can be dragged, a click moves the nearest one; T = shown time, dt = step
     drag:false                      the initial state is given by the controls only; name:'…' = own legend text of the main trajectory
     traj:[[x0,y0],…]                fixed trajectories (static pictures); both:true also backwards in time
     alt:{f, label}                  second system from the same initial states (dashed), e.g. a linearization
     mem:(x,y,q,v)=>q, q0:(x,y,v)=>q memory of the nonlinearity (relay with hysteresis), q is the 4th argument of f
     stream:true|cell px|false       streamlines; field:true short arrows on a grid instead
     iso:[κ,…] | v=>[…]              isoclines f2/f1 = κ with the slope marked on them; nul:true both nullclines
     eq:true|'plain'|false|v=>[[x,y,type,label]]   equilibria: found and classified, all drawn alike (questions), none, own list;
                                     type: 'as' | 'c' | 'un' | 'sad' | 'other'
     curves:v=>[{f:(x,y)=>z, v:[levels]} | {pts:[[x,y],…]}], each {c, dash, thin, w, label, at:[x,y]}   switching lines, levels of V…
     regions:v=>[{f:(x,y)=>bool | pts:[…] polygon, c, a: opacity}] tinted areas;  layer:(P,v,inits)=>… own drawing with the live plot P (lti.js)
     run:false                       the dragged points are only points (no trajectories)
     dots:Δt                         marks after equal times (far apart = fast)
     time:[{label, y:[{f:(x,y,v,t,q)=>z, label, c, dash}], lines:[…], min, max}] | false   time plots; default x₁(t) and x₂(t),
                                     one curve for every initial state in its colour; y[].alt = formula for the second system, if it differs
     pic:{vb:'0 0 200 200', draw:(x,y,v,t,q,b)=>svg markup, title}   what the state means physically, moves with the time cursor;
                                     b = [x,y] of the second system (alt)
     anim:true|false                 play button and time slider (starts paused); legend:[[class or svg, text],…] extra legend items
     onTime:(t,runs,v)=>…            called when the time cursor moves (own linked view)
     out:(runs,v)=>html              result line (numbers via Studovna.nv, verdict via Studovna.verdict)
   Declarative: <div data-phase='{"f":["y","-x-0.4*y"],"x":[-3,3],"y":[-2,2],"traj":[[2,1]],"eq":"plain"}'></div>  (static, no controls)
   Studovna.phaseLib: classify(f,x,y,v), equilibria(f,X,Y,v), run(f,x0,y0,{…}), contour(P,f,level) */
(()=>{
const S=window.Studovna,D=document,fin=Number.isFinite,LIB={};
const comp=f=>{if(typeof f==='function')return f;const g=f.map(e=>new Function('x','y','v','q','const {sin,cos,tan,abs,sign,exp,sqrt,max,min,atan,PI}=Math;return ('+e+')'));return (x,y,v,q)=>[g[0](x,y,v,q),g[1](x,y,v,q)]};
LIB.compile=comp;
/* Jacobian by central differences and the type of an equilibrium */
const jac=(f,x,y,v,hx=1e-5,hy=1e-5)=>{const a=f(x+hx,y,v),b=f(x-hx,y,v),c=f(x,y+hy,v),d=f(x,y-hy,v);return [[(a[0]-b[0])/2/hx,(c[0]-d[0])/2/hy],[(a[1]-b[1])/2/hx,(c[1]-d[1])/2/hy]]};
LIB.jac=jac;
LIB.eig=J=>{const t=J[0][0]+J[1][1],d=J[0][0]*J[1][1]-J[0][1]*J[1][0],q=t*t/4-d;return q>=0?[[t/2-Math.sqrt(q),0],[t/2+Math.sqrt(q),0]]:[[t/2,Math.sqrt(-q)],[t/2,-Math.sqrt(-q)]]};
LIB.classify=(f,x,y,v)=>{const J=jac(f,x,y,v),t=J[0][0]+J[1][1],d=J[0][0]*J[1][1]-J[0][1]*J[1][0],n=Math.hypot(...J[0],...J[1])||1,e=1e-4;
 if(d<-e*n*n)return 'sad';if(Math.abs(d)<=e*n*n)return 'other';if(Math.abs(t)<=e*n)return 'c';return t<0?'as':'un'};
LIB.equilibria=(f,X,Y,v)=>{const R=[],w=X[1]-X[0],h=Y[1]-Y[0],n=9;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){let x=X[0]+w*(i+.013)/n,y=Y[0]+h*(j+.017)/n,ok=false;
  for(let k=0;k<30;k++){const F=f(x,y,v),J=jac(f,x,y,v),d=J[0][0]*J[1][1]-J[0][1]*J[1][0];if(!fin(F[0]+F[1])||Math.abs(d)<1e-12)break;
   let dx=(F[0]*J[1][1]-F[1]*J[0][1])/d,dy=(J[0][0]*F[1]-J[1][0]*F[0])/d;const m=Math.max(Math.abs(dx)/w,Math.abs(dy)/h);if(m>.2){dx*=.2/m;dy*=.2/m}x-=dx;y-=dy;if(m<1e-10){ok=Math.hypot(...f(x,y,v))<1e-7*(1+Math.hypot(...J[0],...J[1]));break}}
  if(ok&&x>=X[0]&&x<=X[1]&&y>=Y[0]&&y<=Y[1]&&!R.some(r=>Math.abs(r[0]-x)<w*1e-4&&Math.abs(r[1]-y)<h*1e-4))R.push([Math.abs(x)<1e-9?0:x,Math.abs(y)<1e-9?0:y,LIB.classify(f,x,y,v)])}
 return R};
/* RK4; the step is limited by time and by the distance travelled in the window, a run that leaves far away ends there */
LIB.run=(f,x,y,{v,T=10,dt=T/1500,X=[-1,1],Y=[-1,1],mem,q0,back=false,far=3}={})=>{const w=X[1]-X[0],h=Y[1]-Y[0],cx=(X[0]+X[1])/2,cy=(Y[0]+Y[1])/2,s=back?-1:1;let q=q0?q0(x,y,v):undefined,t=0;
 const o={t:[0],x:[x],y:[y],q:[q],end:'T'};let n=0;const g=(a,b)=>f(a,b,v,q);
 while(t<T-1e-12&&n++<30000){if(mem)q=mem(x,y,q,v);const k1=g(x,y),sp=Math.hypot(k1[0]/w,k1[1]/h);let d=Math.min(dt,T-t);if(sp*d>.02)d=.02/sp;if(d<1e-9)break;const e=s*d;
  const k2=g(x+e/2*k1[0],y+e/2*k1[1]),k3=g(x+e/2*k2[0],y+e/2*k2[1]),k4=g(x+e*k3[0],y+e*k3[1]);
  x+=e/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);y+=e/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);t+=d;if(!fin(x)||!fin(y)){o.end='far';break}
  o.t.push(t);o.x.push(x);o.y.push(y);o.q.push(q);if(Math.abs(x-cx)>far*w||Math.abs(y-cy)>far*h){o.end='far';break}}
 return o};
const at=(r,t)=>{const a=r.t;let lo=0,hi=a.length-1;if(t>=a[hi])return hi;while(hi-lo>1){const m=(lo+hi)>>1;if(a[m]<=t)lo=m;else hi=m}return lo};
LIB.at=at;
/* contour f = c as an SVG path (marching squares with linear interpolation) */
LIB.contour=(P,f,c,nx=96,ny=72)=>{const xs=[],ys=[],Z=[];for(let i=0;i<=nx;i++)xs.push(P.x0+(P.x1-P.x0)*i/nx);for(let j=0;j<=ny;j++)ys.push(P.y0+(P.y1-P.y0)*j/ny);
 for(let i=0;i<=nx;i++){Z.push([]);for(let j=0;j<=ny;j++)Z[i].push(f(xs[i],ys[j])-c)}
 const E=[],px=(x,y)=>P.fx(x).toFixed(1)+','+P.fy(y).toFixed(1);
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=Z[i][j],b=Z[i+1][j],e=Z[i+1][j+1],g=Z[i][j+1];if(!fin(a+b+e+g))continue;const pt=[];
  const cut=(u,w,x0,y0,x1,y1)=>{if((u>0)!==(w>0)){const k=u/(u-w);pt.push(px(x0+(x1-x0)*k,y0+(y1-y0)*k))}};
  cut(a,b,xs[i],ys[j],xs[i+1],ys[j]);cut(b,e,xs[i+1],ys[j],xs[i+1],ys[j+1]);cut(e,g,xs[i+1],ys[j+1],xs[i],ys[j+1]);cut(g,a,xs[i],ys[j+1],xs[i],ys[j]);
  if(pt.length>=2)E.push([pt[0],pt[1]]);if(pt.length===4)E.push([pt[2],pt[3]])}
 /* join the segments into polylines, so dashes run along the whole curve */
 const M=new Map(),used=new Set();E.forEach((e,i)=>e.forEach(q=>{if(!M.has(q))M.set(q,[]);M.get(q).push(i)}));let d='';
 const grow=(q,l)=>{for(;;){const i=(M.get(q)||[]).find(k=>!used.has(k));if(i==null)return l;used.add(i);q=E[i][0]===q?E[i][1]:E[i][0];l.push(q)}};
 E.forEach((e,i)=>{if(used.has(i))return;used.add(i);const a=grow(e[1],[]),b=grow(e[0],[]);d+='M'+[...b.reverse(),e[0],e[1],...a].join('L')});return d};
const region=(P,f)=>{const s=3,nx=Math.ceil(P.pw/s),ny=Math.ceil(P.ph/s);let d='';for(let j=0;j<ny;j++){const y=P.iy(P.Tm+(j+.5)*s);let a=-1;for(let i=0;i<=nx;i++){const on=i<nx&&f(P.ix(P.Lm+(i+.5)*s),y);if(on&&a<0)a=i;if(!on&&a>=0){d+=`M${P.Lm+a*s},${P.Tm+j*s}h${(i-a)*s}v${s}h${-(i-a)*s}z`;a=-1}}}return d};
const head=(x,y,a,r=5.5)=>{const c=Math.cos(a),s=Math.sin(a);return `M${(x+r*c).toFixed(1)},${(y+r*s).toFixed(1)}L${(x-r*.7*c-r*.62*s).toFixed(1)},${(y-r*.7*s+r*.62*c).toFixed(1)}L${(x-r*.7*c+r*.62*s).toFixed(1)},${(y-r*.7*s-r*.62*c).toFixed(1)}Z`};
/* evenly spaced streamlines (in pixels) with one arrow in the middle */
function streams(P,f,v,eqs,cell){const lines=[],near=new Map(),key=(x,y)=>Math.floor(x/cell)+','+Math.floor(y/cell);
 const X0=P.Lm,X1=P.Lm+P.pw,Y0=P.Tm,Y1=P.Tm+P.ph,kx=P.fx(1)-P.fx(0),ky=P.fy(1)-P.fy(0),E=eqs.map(e=>[P.fx(e[0]),P.fy(e[1])]);
 const vel=(x,y)=>{const r=f(P.ix(x),P.iy(y),v),a=r[0]*kx,b=r[1]*ky,m=Math.hypot(a,b);return fin(m)&&m>1e-7*Math.abs(kx)?[a/m,b/m]:null};
 const dist=(x,y,own,i)=>{let m=1e9;const a=Math.floor(x/cell),b=Math.floor(y/cell);for(let p=a-1;p<=a+1;p++)for(let q=b-1;q<=b+1;q++)for(const z of near.get(p+','+q)||[]){if(z[2]===own&&Math.abs(z[3]-i)<14)continue;const d=Math.hypot(z[0]-x,z[1]-y);if(d<m)m=d}return m};
 const put=(x,y,id,i)=>{const k=key(x,y);if(!near.has(k))near.set(k,[]);near.get(k).push([x,y,id,i])};
 const st=4,go=(x,y,s,id)=>{const o=[];let i=0;while(i<420){const a=vel(x,y);if(!a)break;const b=vel(x+s*st/2*a[0],y+s*st/2*a[1]);if(!b)break;if(a[0]*b[0]+a[1]*b[1]<-.2)break;x+=s*st*b[0];y+=s*st*b[1];i++;
   if(x<X0||x>X1||y<Y0||y>Y1){o.push([x,y]);break}if(E.some(e=>Math.hypot(e[0]-x,e[1]-y)<7))break;if(dist(x,y,id,s*i)<cell*.42)break;o.push([x,y]);put(x,y,id,s*i)}return o};
 const cand=[],gx=Math.max(3,Math.round(P.pw/cell)),gy=Math.max(3,Math.round(P.ph/cell));for(let i=0;i<gx;i++)for(let j=0;j<gy;j++)cand.push([X0+(i+.5)*P.pw/gx,Y0+(j+.5)*P.ph/gy,(i*7+j*13)%17]);cand.sort((a,b)=>a[2]-b[2]);
 let id=0;for(const c of cand){id++;if(dist(c[0],c[1],-1,0)<cell*.85||E.some(e=>Math.hypot(e[0]-c[0],e[1]-c[1])<10))continue;put(c[0],c[1],id,0);const a=go(c[0],c[1],1,id),b=go(c[0],c[1],-1,id),l=[...b.reverse(),[c[0],c[1]],...a];if(l.length*st>26)lines.push(l)}
 let d='',ar='';for(const l of lines){d+='M'+l.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join('L');const n=l.length>90?[.3,.72]:[.55];for(const q of n){const i=Math.min(l.length-2,Math.max(0,Math.floor(l.length*q)));const p=l[i];if(p[0]>X0+4&&p[0]<X1-4&&p[1]>Y0+4&&p[1]<Y1-4)ar+=head(p[0],p[1],Math.atan2(l[i+1][1]-p[1],l[i+1][0]-p[0]),4.6)}}
 return [d,ar]}
function arrows(P,f,v){let d='',ar='';const s=30,nx=Math.floor(P.pw/s),ny=Math.floor(P.ph/s),kx=P.fx(1)-P.fx(0),ky=P.fy(1)-P.fy(0);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=P.Lm+(i+.5)*P.pw/nx,y=P.Tm+(j+.5)*P.ph/ny,r=f(P.ix(x),P.iy(y),v),a=r[0]*kx,b=r[1]*ky,m=Math.hypot(a,b);if(!(m>1e-6*Math.abs(kx)))continue;const c=a/m,e=b/m;d+=`M${(x-8*c).toFixed(1)},${(y-8*e).toFixed(1)}L${(x+7*c).toFixed(1)},${(y+7*e).toFixed(1)}`;ar+=head(x+7*c,y+7*e,Math.atan2(e,c),4)}return [d,ar]}
/* isocline: dashed line and short strokes with the slope κ */
function iso(P,f,v,k){const g=(x,y)=>{const r=f(x,y,v);return k===Infinity?r[0]:r[1]-k*r[0]};const d=LIB.contour(P,g,0,120,90);const kx=P.fx(1)-P.fx(0),ky=P.fy(1)-P.fy(0),a=k===Infinity?Math.PI/2:Math.atan2(k*ky,kx),c=Math.cos(a),s=Math.sin(a);
 let t='';const seg=d.split(/[ML]/).filter(Boolean).map(z=>z.split(',').map(Number)),used=[];for(const p of seg){if(used.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1])<27))continue;used.push(p);t+=`M${(p[0]-8*c).toFixed(1)},${(p[1]-8*s).toFixed(1)}L${(p[0]+8*c).toFixed(1)},${(p[1]+8*s).toFixed(1)}`}return [d,t]}
const tick=v=>String(+v.toPrecision(5)).replace('.',',').replace('-','−');
const MUT='stroke:var(--mut);',COLS=[1,5,4,6],EQ={as:['dot','c3','stabilní rovnovážný stav'],c:['o','c4','střed (uzavřené křivky)'],un:['o','c2','nestabilní rovnovážný stav'],sad:['x','c2','sedlo (nestabilní)'],other:['sq','','rovnovážný stav, linearizace nerozhodne']};
const swatch=(sh,c)=>`<svg viewBox="-8 -8 16 16" width="16" height="16" aria-hidden="true" class="lp-mk ${c}">${sh==='dot'?'<circle r="5" class="pl-mk dot"/>':sh==='sq'?'<rect x="-4.5" y="-4.5" width="9" height="9" class="pl-mk dot"/>':sh==='o'?'<circle r="5" class="pl-mk"/>':'<path d="M-5,-5L5,5M5,-5L-5,5" class="pl-mk"/>'}</svg>`;
const LN=(c,dash)=>`<i class="${c}${dash?' dash':''}"></i>`;
const nice=S.lti&&S.lti.nice?S.lti.nice:x=>{const e=Math.floor(Math.log10(x)),f=x/10**e;return (f<1.5?1:f<3?2:f<7?5:10)*10**e};
S.phaseLib=LIB;
S.phase=(host,spec)=>{const L=S.lti;host.classList.add('ph');host.replaceChildren();
 const mk=(c,t='div',p=host)=>{const e=D.createElement(t);if(c)e.className=c;p.appendChild(e);return e};
 const still=!spec.init,v0=spec.v||{};let v=v0;
 const cb=spec.controls?mk('ph-ctl','div',spec.ctlHost||host):null;const live=!!spec.init&&spec.time!==false,g=mk(live||spec.pic?'ph-grid':'ph-one');
 const left=mk('ph-l','div',g),ph=mk('','div',left),P=L.LP(ph,{alt:spec.alt||'Stavový portrét'});const leg=mk('pl-leg ph-leg','div',left);
 const right=live||spec.pic?mk('ph-r','div',g):null;let pic=null;
 if(spec.pic){const b=mk('ph-pic','div',right);if(spec.pic.title)mk('siso-h','div',b).textContent=spec.pic.title;pic=D.createElementNS('http://www.w3.org/2000/svg','svg');pic.setAttribute('viewBox',spec.pic.vb);pic.setAttribute('role','img');pic.setAttribute('aria-label',spec.pic.alt||spec.pic.title||'Fyzikální význam stavu');b.appendChild(pic)}
 let TS=spec.time;const of=s=>s.replace(/^(\S+)/,'$1(t)');if(live&&!TS)TS=[{label:of(spec.xl||'x_1'),y:[{f:(x,y)=>x}]},{label:of(spec.yl||'x_2'),y:[{f:(x,y)=>y}]}];if(!live)TS=[];
 const tp=TS.map(t=>{const e=mk('','div',right);return {t,P:L.LP(e,{alt:'Časový průběh'}),R:null}});
 let tc=0,playing=false,raf=0,sl=null,pb=null,to=null;const V=x=>typeof x==='function'?x(v):x;
 if(live&&spec.anim!==false){const b=mk('sim-bar ph-bar');pb=mk('','button',b);pb.type='button';pb.textContent='▶';pb.setAttribute('aria-label','Spustit');sl=mk('','input',b);sl.type='range';sl.min=0;sl.max=1;sl.step='any';sl.value=0;sl.setAttribute('aria-label','Čas');to=mk('sim-t','span',b);
  sl.addEventListener('input',()=>{stop();tc=+sl.value*T();cur()});pb.onclick=()=>playing?stop():play()}
 const out=spec.out?mk('ph-out','p'):null;if(out)out.setAttribute('aria-live','polite');
 const inits=(spec.init||[]).map(a=>[...a]);let runs=[],alts=[],f=comp(spec.f),drag=-1,eqs=[];
 const T=()=>V(spec.T)||10,X=()=>V(spec.x),Y=()=>V(spec.y);
 function play(){if(tc>=T()-1e-9)tc=0;playing=true;pb.textContent='❚❚';pb.setAttribute('aria-label','Pozastavit');let l=performance.now();const sp=T()/(spec.sec||8);const fr=n=>{if(!playing)return;tc+=Math.min(.1,(n-l)/1000)*sp;l=n;if(tc>=T()){tc=T();cur();stop();return}cur();raf=requestAnimationFrame(fr)};raf=requestAnimationFrame(fr)}
 function stop(){if(!playing)return;playing=false;cancelAnimationFrame(raf);pb.textContent='▶';pb.setAttribute('aria-label','Spustit')}
 if(window.IntersectionObserver&&pb)new IntersectionObserver(e=>{for(const x of e)if(!x.isIntersecting)stop()}).observe(host);
 /* side by side: both columns are equally wide, the plane and the stack on the right start and end on the same lines
    (everything else on the right – picture, own plots – keeps its height, the time plots share the rest by t.h as a weight) */
 let wide=null,TH=[];const two=()=>!!right&&right.offsetTop<left.offsetTop+left.offsetHeight-20&&right.offsetLeft>left.offsetLeft+50;
 function heights(){wide=two();if(!wide){TH=tp.map(q=>q.t.h||(tp.length>1?185:260));return V(spec.h)}
  const oth=[...right.children].filter(c=>!tp.some(q=>q.P.host===c)),used=oth.reduce((s,c)=>{const m=getComputedStyle(c);return s+c.offsetHeight+(parseFloat(m.marginTop)||0)+(parseFloat(m.marginBottom)||0)},0)+4*(right.children.length-1);
  const w=tp.map(q=>q.t.h||185),sw=w.reduce((a,b)=>a+b,0)||1,H=Math.max(V(spec.h)||420,used+tp.length*150);TH=w.map(a=>Math.floor((H-used)*a/sw));if(TH.length)TH[TH.length-1]+=Math.floor(H-used)-TH.reduce((a,b)=>a+b,0);return H}
 function lay(){const x=X(),y=Y(),H=heights();P.layout({ml:spec.ml||(right?(wide?58:54):0),x:{min:x[0],max:x[1],label:spec.xl||'x_1',fmt:tick},y:{min:y[0],max:y[1],label:spec.yl||'x_2',fmt:tick},equal:spec.equal,h:H,ratio:spec.ratio||(live?.86:.62),hmax:spec.hmax||(live?430:380)})}
 /* everything that does not depend on the dragged points */
 let bg=null;function back(){f=comp(spec.f);const x=X(),y=Y();const E=V(spec.eq===undefined?true:spec.eq===true||spec.eq==='plain'?undefined:spec.eq);
  eqs=Array.isArray(E)?E:E===false?[]:LIB.equilibria(f,[P.x0,P.x1],[P.y0,P.y1],v);
  const s=spec.stream===undefined?!spec.mem&&!spec.field:V(spec.stream);
  bg={s:s?streams(P,(a,b,w)=>f(a,b,w),v,eqs,typeof s==='number'?s:Math.max(24,Math.min(34,P.pw/14))):null,a:V(spec.field)?arrows(P,f,v):null,
   iso:(V(spec.iso)||[]).map(k=>[k,iso(P,f,v,k)]),nul:V(spec.nul)?[LIB.contour(P,(a,b)=>f(a,b,v)[0],0,120,90),LIB.contour(P,(a,b)=>f(a,b,v)[1],0,120,90)]:null,
   cur:(V(spec.curves)||[]).map(c=>({...c,d:c.pts?P.pathD(c.pts):(c.v||[0]).map(z=>LIB.contour(P,c.f,z)).join('')})),reg:(V(spec.regions)||[]).map(r=>({...r,d:r.pts?P.pathD(r.pts)+'Z':region(P,r.f)})),
   tr:(V(spec.traj)||[]).map(q=>{const o={v,T:T(),X:[P.x0,P.x1],Y:[P.y0,P.y1],dt:spec.dt,mem:spec.mem,q0:spec.q0,far:.7};return [LIB.run(f,q[0],q[1],o),spec.both?LIB.run(f,q[0],q[1],{...o,back:true}):null,q]})}}
 function sim(){const o={v,T:T(),X:X(),Y:Y(),dt:V(spec.dt),mem:spec.mem,q0:spec.q0};runs=spec.run===false?[]:inits.map(a=>LIB.run(f,a[0],a[1],o));alts=spec.alt?inits.map(a=>LIB.run(comp(spec.alt.f),a[0],a[1],{...o,mem:undefined,q0:undefined})):[]}
 const line=r=>r.x.map((x,i)=>[x,r.y[i]]);
 /* arrowheads of a trajectory at given parts of its visible length */
 function heads(r,parts){let L0=0,s=[0],a=[];const w=P;for(let i=0;i<r.x.length;i++)a.push([P.fx(r.x[i]),P.fy(r.y[i])]);let n=a.length;for(let i=1;i<n;i++){const o=a[i];if(o[0]<w.Lm-2||o[0]>w.Lm+w.pw+2||o[1]<w.Tm-2||o[1]>w.Tm+w.ph+2){n=i;break}L0+=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]);s.push(L0)}if(L0<24)return '';
  let d='';for(const q of parts){const z=Math.min(q*L0,L0-2);let i=1;while(i<n-1&&s[i]<z)i++;let j=i-1;while(j>0&&s[i]-s[j]<4)j--;d+=head(a[i][0],a[i][1],Math.atan2(a[i][1]-a[j][1],a[i][0]-a[j][0]),7)}return d}
 function draw(){if(!bg)return;P.begin();
  bg.reg.forEach((r,i)=>P.path('rg'+i,null,'pl-area '+(r.c||'c4'),{d:r.d,area:true,style:'fill-opacity:'+(r.a||.13)}));
  if(bg.s||bg.a){const b=bg.s||bg.a;P.path('st',null,'pl-s thin',{d:b[0],style:MUT+'stroke-opacity:.55;stroke-width:1.15'});P.path('sa',null,'ph-hd',{d:b[1],style:'fill:var(--mut);fill-opacity:.75'})}
  if(bg.nul){P.path('n1',null,'pl-s thin c4',{d:bg.nul[0],style:'stroke-dasharray:7 4;stroke-width:1.7'});P.path('n2',null,'pl-s thin c6',{d:bg.nul[1],style:'stroke-dasharray:2 4;stroke-width:2'})}
  bg.iso.forEach(([k,q],i)=>{P.path('is'+i,null,'pl-s thin c6',{d:q[0],style:'stroke-dasharray:4 4;stroke-width:1.2;stroke-opacity:.8'});P.path('it'+i,null,'pl-s c6',{d:q[1],style:'stroke-width:2'})});
  bg.cur.forEach((c,i)=>{P.path('cv'+i,null,`pl-s c${c.c||4}`+(c.dash?' dash':'')+(c.thin?' thin':''),{d:c.d,style:(c.w?`stroke-width:${c.w};`:'')+(c.o?`stroke-opacity:${c.o}`:'')});if(c.label&&c.at)P.text('cl'+i,c.at[0],c.at[1],c.label,` c${c.c||4}`,{anchor:c.anchor||'start'})});
  bg.tr.forEach(([a,b,q],i)=>{const c=spec.trajC||1;P.path('tr'+i,line(a),`pl-s c${c}`);P.path('th'+i,null,'ph-hd c'+c,{d:heads(a,spec.heads||[.35,.8]),top:true,style:'fill:var(--cc)'});if(b)P.path('tb'+i,line(b),`pl-s c${c}`);if(spec.start!==false)P.mark('ts'+i,q[0],q[1],'dot','c'+c,{size:7})});
  alts.forEach((r,i)=>P.path('al'+i,line(r),`pl-s dash c${COLS[i%4]}`,{style:'stroke-width:1.9'}));
  runs.forEach((r,i)=>{const c='c'+COLS[i%4];P.path('rn'+i,line(r),'pl-s '+c,{style:'stroke-width:2.6'});P.path('rh'+i,null,'ph-hd '+c,{d:heads(r,spec.heads||[.22,.6]),top:true,style:'fill:var(--cc)'});
   const dd=V(spec.dots);if(dd)for(let k=1;k*dd<=r.t[r.t.length-1]&&k<200;k++){const j=at(r,k*dd);P.mark('d'+i+'-'+k,r.x[j],r.y[j],'dot',c,{size:4.6})}});
  eqs.forEach((e,i)=>{const s=spec.eq==='plain'?['dot','']:EQ[e[2]]||EQ.other;P.mark('eq'+i,e[0],e[1],s[0],s[1],{size:s[0]==='dot'?9:6});if(e[3])P.text('et'+i,e[0],e[1],e[3],'',{dx:9,dy:-9})});
  inits.forEach((a,i)=>P.mark('in'+i,a[0],a[1],'dot',(spec.drag===false?'c':'lp-drag c')+COLS[i%4],{size:drag===i?14:12,hit:spec.drag!==false}));
  if(spec.layer)spec.layer(P,v,inits);
  runs.forEach((r,i)=>{if(tc>0){const j=at(r,tc);P.mark('cu'+i,r.x[j],r.y[j],'o','c'+COLS[i%4],{size:7})}});
  P.end()}
 function legend(){const it=[];if(live&&spec.run!==false)it.push([LN('c1'),spec.name?spec.name:inits.length>1?'trajektorie (body jde přetáhnout)':'trajektorie (bod jde přetáhnout)']);if(spec.alt)it.push([LN('c1',1),spec.alt.label||'druhý systém']);
  if(bg.nul)it.push([LN('c4',1),'ẋ₁ = 0'],[LN('c6',1),'ẋ₂ = 0']);if(bg.iso.length)it.push([LN('c6',1),'izoklina se směrnicí trajektorie']);
  if(spec.eq!=='plain'&&spec.eqLegend!==false)for(const k of ['as','c','un','sad','other'])if(eqs.some(e=>e[2]===k))it.push([swatch(EQ[k][0],EQ[k][1]),EQ[k][2]]);
  for(const c of bg.cur)if(c.leg)it.push([LN('c'+(c.c||4),c.dash),c.leg]);for(const x of V(spec.legend)||[])it.push([/</.test(x[0])?x[0]:LN(x[0].replace(' dash',''),/dash/.test(x[0])),x[1]]);
  const h=it.map(x=>`<span>${x[0]}${S.subs?S.subs(x[1]):x[1]}</span>`).join('');if(leg._h!==h){leg.innerHTML=h;leg._h=h;S.typeset&&/\\\(/.test(h)&&S.typeset(leg)}leg.hidden=!it.length||spec.legend===false;/* the legend never shrinks, so the page below does not jump with a slider */if(cb){const w=leg.clientWidth;if(w!==leg._w){leg._w=w;leg.style.minHeight=''}leg.style.minHeight=Math.max(parseFloat(leg.style.minHeight)||49,leg.offsetHeight)+'px'}}
 /* time plots: axis from the data on round steps; while a point is dragged it only grows (fit=false), on release it is fitted
    with a short transition (true), a slider fits it at once ('now') */
 function times(fit){const Tm=T();for(const q of tp){const t=q.t;q.S=[];runs.forEach((r,i)=>t.y.forEach((s,k)=>{if(s.only!=null&&s.only!==i)return;q.S.push({c:s.c||COLS[i%4],dash:s.dash,d:r.t.map((z,j)=>[z,s.f(r.x[j],r.y[j],v,z,r.q[j])])})}));
   if(spec.alt&&t.alt!==false)alts.forEach((r,i)=>t.y.forEach(s=>q.S.push({c:s.c||COLS[i%4],dash:true,d:r.t.map((z,j)=>[z,(s.alt||s.f)(r.x[j],r.y[j],v,z,r.q[j])])})));
   let a=Infinity,b=-Infinity;const lim=t.lim||[-1e9,1e9];for(const s of q.S)for(const z of s.d)if(fin(z[1])){a=Math.min(a,z[1]);b=Math.max(b,z[1])}for(const l of V(t.lines)||[]){a=Math.min(a,l.y);b=Math.max(b,l.y)}
   const inc=t.inc||[0];a=Math.max(lim[0],Math.min(a,...inc));b=Math.min(lim[1],Math.max(b,...inc));if(!(b-a>1e-6)){a-=1;b+=1}const st=nice((b-a)/3.2);let R=[Math.floor(a/st+1e-6)*st,Math.ceil(b/st-1e-6)*st];if(b-a>0&&R[1]-b<.06*(R[1]-R[0]))R[1]+=st/2;if(a-R[0]<.06*(R[1]-R[0])&&a<0)R[0]-=st/2;
   if(t.min!=null)R[0]=t.min;if(t.max!=null)R[1]=t.max;if(!fit&&q.R)R=[Math.min(R[0],q.R[0]),Math.max(R[1],q.R[1])];const ax={x:{min:0,max:Tm,label:'t [s]',fmt:tick},y:{min:R[0],max:R[1],label:t.label,step:st,fmt:tick},h:TH[tp.indexOf(q)],ml:wide?58:54};
   const ch=!q.R||q.R[0]!==R[0]||q.R[1]!==R[1];q.R=R;q.st=st;if(fit===true&&ch&&q.P.ax)q.P.tween(ax,()=>tdraw(q));else{q.P.layout(ax);tdraw(q)}}}
 function tdraw(q){const p=q.P;if(!q.S)return;p.begin();(V(q.t.lines)||[]).forEach((l,i)=>{p.hline('l'+i,l.y,'pl-ann c'+(l.c||4));if(l.label)p.text('lt'+i,p.x1,l.y,l.label,' c'+(l.c||4),{anchor:'end',dx:-6,dy:-6})});q.S.forEach((s,i)=>p.path('s'+i,s.d,`pl-s c${s.c}`+(s.dash?' dash':'')));if(tc>0)p.vline('c',tc,'pl-cross');p.end()}
 function cur(){draw();tp.forEach(tdraw);if(spec.onTime)spec.onTime(tc,runs,v);if(sl){sl.value=tc/T();to.textContent='t = '+S.num(tc,T()>=20?0:1)+' s'}if(pic){const r=runs[0],s=inits[0]||[0,0];const j=r?at(r,tc):0;const al=alts[0],k=al?at(al,tc):0,h=r?spec.pic.draw(r.x[j],r.y[j],v,tc,r.q[j],al&&[al.x[k],al.y[k]]):spec.pic.draw(s[0],s[1],v,0);if(pic._h!==h){pic.innerHTML=h;pic._h=h}}}
 function res(){if(out){const h=spec.out(runs,v,{alts,eqs,inits});if(out._h!==h){out.innerHTML=h;out._h=h;S.typeset&&S.typeset(out)}}}
 function all(fit=true){lay();back();sim();legend();times(fit);cur();res()}
 P.onResize=()=>{if(two()!==wide)all('now');else{back();draw()}};for(const q of tp){q.P.onResize=()=>tdraw(q);q.P.onHover=e=>{if(!playing&&e.x>=0&&e.x<=T()&&sl){tc=e.x;cur()}}}
 const nearest=q=>{let b=-1,m=1e9;inits.forEach((a,i)=>{const d=Math.hypot(P.fx(a[0])-q.px,P.fy(a[1])-q.py);if(d<m){m=d;b=i}});return [b,m]};
 const put=(i,q)=>{inits[i]=[Math.min(P.x1,Math.max(P.x0,q.x)),Math.min(P.y1,Math.max(P.y0,q.y))];if(spec.snap)inits[i]=spec.snap(inits[i],v);tc=0;sim();times(drag<0);cur();res()};
 if(inits.length&&spec.drag!==false){P.onDown=(q,e)=>{const [i,m]=nearest(q);if(m>(e.pointerType==='mouse'?1e9:34*q.k))return false;/* a finger has to start near the point, elsewhere it scrolls */stop();drag=i;put(i,q);return true};P.onMove=q=>drag>=0&&put(drag,q);P.onUp=()=>{drag=-1;times(true);cur()};
  P.svg.addEventListener('click',e=>{const q=P.pos(e),[i,m]=nearest(q);if(m>26&&q.px>P.Lm&&q.px<P.Lm+P.pw&&q.py>P.Tm&&q.py<P.Tm+P.ph){stop();put(i,q)}});P.svg.style.cursor='crosshair'}
 if(cb)v=S.ui.controls(cb,spec.controls,(w,id)=>{v=w;stop();if(spec.onControl){const r=spec.onControl(w,id,api);if(r&&r.init)r.init.forEach((a,i)=>inits[i]=[...a]);if(r&&r.spec)Object.assign(spec,r.spec)}tc=0;all('now')});
 const api={get v(){return v},get t(){return tc},get runs(){return runs},get eqs(){return eqs},inits,plane:P,host,right,left,redraw:()=>all(),set(o){if(o.v)Object.assign(v,o.v);if(o.init){inits.length=0;o.init.forEach(a=>inits.push([...a]))}Object.assign(spec,{...o,v:spec.v,init:spec.init});tc=0;stop();all()}};
 all();return api};
S.typesetHooks.push(root=>{for(const e of root.querySelectorAll('[data-phase]:not([data-done])')){e.dataset.done='1';
 try{const sp=JSON.parse(e.getAttribute('data-phase'));const go=()=>S.phase(e,{legend:false,...sp});S.whenHot?S.whenHot(e,go):go()}catch(err){console.warn('Portrét data-phase:',err);e.textContent='Chyba portrétu: '+err.message}}});
})();
