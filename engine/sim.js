/* Studovna – interactive 2D simulations and 3D views. Examples: engine/components.html.

   Studovna.ui.controls(el, defs, onChange) → object with the current values
     defs: [{id, label, min, max, step, value, unit, digits}            slider – moves continuously; step = arrow keys
            {…, int:true}                                                slider over whole values (order n, count)
            {id, label, options:[[value,'label'],…], value}             select
            {id, label, type:'check', value:true}]                       checkbox
     label may contain \( … \) – typeset with KaTeX.

   Studovna.sim(el, spec) – 2D simulation / interactive drawing on <canvas>
     spec = { world:[xmin,xmax,ymin,ymax], h (px), controls:[…], dt:0.01, speed:1, tmax,
              init(p) → state, step(state, dt, p, t) → (mutates state or returns a new one), resetOnChange: true | ['id',…] (restart when that control changes),
              draw(g, state, p, t), trace:{label, y:[{label, f:(state,p,t)=>number, c}], window:10} }
     side:true → drawing on the left, controls on the right (one column on narrow screens); returned api.side = that
       right pane, append own buttons and status text there (good for square worlds, which would leave the sides empty)
     Without step = static drawing, redrawn whenever a control changes.
     g (world coordinates, y up): line, poly, circle, rect, arrow, text, frame, spring, ground, grid, dot
       style: {c:'ink'|'mut'|'acc'|'acc2'|'c1'…'c6'|'x'|'y'|'z', w:width, fill, dash:[…], size, align, alpha:0–1 (opacity)}

   Studovna.view3d(el, spec) – 3D view rotated by mouse / finger (z axis up)
     spec = { controls, draw(g, p, state, t), init, step (optional animation), view:{az, el, zoom, dist (perspective)},
              grid: floor size (0 = none), axes: world axis length }
     g: line(a,b,st), poly([…]), point(a,st), frame(T, length, label), box(T, sx,sy,sz, st),
        cyl(T, r, h, st), arrow(a,b,st), text(a,str,st)        (points = [x,y,z], T = 4×4 matrix)
        surface(f, {x:[a,b], y:[a,b], v:[lo,hi], at:(x,y,v)=>[X,Y,Z], n:56, colors:[[v,colour],…], levels:[{v:[…], c, w}],
          mark:{f:(x,y)=>number, c, a}, under:0.3})
          smooth shaded surface v = f(x,y), cut off cleanly at lo and hi. The colour is interpolated between the stops (a stop colour is
          a name or a mix [name, name, share of the second]), levels = contour lines, mark = tinted where mark.f > 0.
          Seen from above, the underside is see-through (under = its opacity), so one can look into a bowl through its front wall; seen from
          below it is the other way round. The change is gradual around the horizontal view, without a jump.

   Studovna.m3 – 4×4 matrices (row-major): I(), mul(A,B,…), rotX/rotY/rotZ(angle in rad), trans(x,y,z),
     apply(T,[x,y,z]), pos(T), dh(θ, d, a, α) – standard Denavit–Hartenberg, deg(°) → rad */
(()=>{
const S=window.Studovna,D=document,fmt=S.fmt;

/* ---------- controls ---------- */
S.ui=S.ui||{};
/* Continuous quantities get a continuous slider: the step from the definition is only the keyboard step, the thumb moves
   in ~1/500 of the range and the value is shown with a fixed number of decimals (nothing jumps while dragging).
   Discrete = int:true, or an integer step from an integer minimum without a unit (order, count, bits, threshold 0–255) or
   counted in pixels. int:false makes such a slider continuous again. */
S.ui.fine=d=>{const whole=Number.isInteger(d.step)&&Number.isInteger(d.min);
 if(d.int||d.int==null&&whole&&(!d.unit||/px|bit|krok/.test(d.unit)))return null;
 const R=d.max-d.min,e=Math.floor(Math.log10(R/400)),m=R/400/10**e,step=(m>=5?5:m>=2?2:1)*10**e,dec=R<.03?4:R<.3?3:R<=10?2:R<100?1:0;
 return {step:+step.toPrecision(1),dec:Math.max(dec,d.step&&!Number.isInteger(d.step)?Math.min(4,(String(d.step).split('.')[1]||'').length):0)}};
/* a control with when:(values)=>bool is shown only while it applies (e.g. a threshold slider only for the manual method) */
S.ui.controls=(host,defs,onChange0)=>{const v={},labs=[];host.classList.add('sim-ctl');host.replaceChildren();
 const vis=()=>{for(const [d,l] of labs)if(d.when)l.style.display=d.when(v)?'':'none'},onChange=(vv,id)=>{vis();onChange0&&onChange0(vv,id)};
 for(const d of defs){const lab=D.createElement('label');labs.push([d,lab]);v[d.id]=d.value;
  if(d.options){lab.innerHTML=`<span>${d.label}</span>`;const s=D.createElement('select');s.innerHTML=d.options.map(([k,t])=>`<option value="${k}">${t}</option>`).join('');s.value=d.value;
   s.addEventListener('change',()=>{const o=d.options.find(x=>String(x[0])===s.value);v[d.id]=o?o[0]:s.value;onChange&&onChange(v,d.id)});lab.appendChild(s)}
  else if(d.type==='check'){lab.className='chk';const c=D.createElement('input');c.type='checkbox';c.checked=!!d.value;lab.append(c);lab.insertAdjacentHTML('beforeend',`<span>${d.label}</span>`);
   c.addEventListener('change',()=>{v[d.id]=c.checked;onChange&&onChange(v,d.id)})}
  else{lab.innerHTML=`<span>${d.label}</span><output></output>`;const r=D.createElement('input');r.type='range';const F=S.ui.fine(d);
   Object.assign(r,{min:d.min,max:d.max,step:F?F.step:d.step||(d.max-d.min)/100,value:d.value});
   const out=lab.querySelector('output'),show=()=>out.textContent=(F?S.num(v[d.id],F.dec):fmt(v[d.id],d.digits||3))+(d.unit?' '+d.unit:'');show();
   const set=x=>{v[d.id]=x;show();onChange&&onChange(v,d.id)};r.addEventListener('input',()=>set(+r.value));
   /* mouse and finger move continuously, the arrow keys keep the coarse step from the definition */
   if(F)r.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!k||!d.step)return;e.preventDefault();
    r.value=Math.min(d.max,Math.max(d.min,Math.round((+r.value+k*d.step)/d.step)*d.step));set(+r.value)});
   lab.appendChild(r)}
  host.appendChild(lab)}
 vis();S.typeset&&S.typeset(host);
 /* controls with when: keep the room of the tallest choice, so switching does not move the page (a difference over one row stays – an empty gap would be worse) */
 if(labs.some(([d])=>d.when)&&window.ResizeObserver){let w0=0;const fit=()=>{const w=host.clientWidth;if(!w||w===w0)return;w0=w;host.style.minHeight='';const H=[host.offsetHeight],see=q=>{for(const [d,l] of labs)if(d.when)l.style.display=d.when(q)?'':'none';H.push(host.offsetHeight)};
   for(const [d] of labs)for(const o of d.options||(d.type==='check'?[[true],[false]]:[])){see({...v,[d.id]:o[0]})}vis();const hi=Math.max(...H),lo=Math.min(...H);
   if(hi-lo>3&&hi-lo<=75){host.style.boxSizing='border-box';host.style.alignContent='start';host.style.minHeight=hi+'px'}};let f0=0;new ResizeObserver(()=>{cancelAnimationFrame(f0);f0=requestAnimationFrame(fit)}).observe(host)}
 return v};

/* ---------- shared core: canvas, loop, buttons ---------- */
const col=n=>S.color(n==='x'?'ax-x':n==='y'?'ax-y':n==='z'?'ax-z':n||'ink');
/* text halo in the canvas colour, so labels stay readable over links and axes (same idea as .halo in SVG) */
const halo=(ctx,t,x,y)=>{ctx.save();ctx.strokeStyle=S.color('bg');ctx.lineWidth=3.5;ctx.lineJoin='round';ctx.fillStyle='transparent';ctx.strokeText(t,x,y);ctx.restore()};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function core(host,spec,mode){host.classList.add('sim');if(mode==='3d')host.classList.add('s3d');host.replaceChildren();
 const cv=D.createElement('canvas');cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label',spec.alt||(mode==='3d'?'3D zobrazení – táhni myší pro otočení':'Simulace'));host.appendChild(cv);
 const ctx=cv.getContext('2d');const anim=!!spec.step;let st=null,t=0,run=false,raf=0,last=0,W=0,H=0,dpr=1;
 const bar=D.createElement('div');bar.className='sim-bar';host.appendChild(bar);
 let tr=null,trData=[],trPlot=null,trLast=0;
 const ctlHost=D.createElement('div');let p={};
 if(spec.controls&&spec.controls.length){host.appendChild(ctlHost);p=S.ui.controls(ctlHost,spec.controls,(v,id)=>{if(spec.onControl)spec.onControl(st,v,id);const roc=spec.resetOnChange;if(!anim||roc===true||(Array.isArray(roc)&&roc.includes(id)))reset();else if(!run)paint()})}
 if(spec.trace&&S.plot){tr=D.createElement('div');host.appendChild(tr)}
 function size(){const w=Math.round(cv.clientWidth||host.clientWidth||600);dpr=Math.min(2,window.devicePixelRatio||1);
  const h=spec.h||(mode==='3d'?Math.round(Math.min(420,Math.max(260,w*.62))):Math.round(Math.min(380,Math.max(220,w*((spec.world[3]-spec.world[2])/(spec.world[1]-spec.world[0]))))));
  if(w===W&&h===H)return;W=w;H=h;cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px'}
 function reset(){t=0;st=spec.init?spec.init(p):{};trData=[];trLast=-1;paint();traceUpd(true);tlab()}
 const tlab=()=>{if(tl)tl.textContent=anim?'t = '+fmt(t,3).replace(/(,\d)$/,'$1')+' s':''};
 function traceUpd(force){if(!tr||!spec.trace)return;const T=spec.trace,win=T.window||10;
  if(force||t-trLast>=(T.every||win/300)){trLast=t;trData.push([t,...T.y.map(s=>s.f(st,p,t))]);while(trData.length>2&&trData[0][0]<t-win)trData.shift()}
  const now=performance.now();if(!force&&now-(traceUpd.l||0)<120)return;traceUpd.l=now;
  const sp={h:T.h||170,x:{label:'t [s]',min:Math.max(0,t-win),max:Math.max(win,t)},y:{label:T.label,min:T.min,max:T.max},tip:!run,legend:T.y.length>1,
   series:T.y.map((s,i)=>({data:trData.map(r=>[r[0],r[i+1]]),c:s.c||i+1,label:s.label}))};
  if(trPlot)trPlot.update(sp);else trPlot=S.plot(tr,sp)}
 function frame(ts){if(!run)return;const dt=spec.dt||.01,sp=(spec.speed||1)*(p.speed||1);let el=Math.min(.1,(ts-last)/1000)*sp;last=ts;
  while(el>1e-9){const h=Math.min(dt,el);const r=spec.step(st,h,p,t);if(r!==undefined&&r!==null)st=r;t+=h;el-=h;if(tr)traceUpd()}
  if(spec.tmax&&t>=spec.tmax){stop();}paint();tlab();traceUpd();raf=requestAnimationFrame(frame)}
 function start(){if(run)return;if(spec.tmax&&t>=spec.tmax)reset();run=true;last=performance.now();pb.textContent='❚❚';pb.setAttribute('aria-label','Pozastavit');raf=requestAnimationFrame(frame)}
 function stop(){run=false;cancelAnimationFrame(raf);pb.textContent='▶';pb.setAttribute('aria-label','Spustit');traceUpd(true)}
 let pb=null,tl=null;
 if(anim){pb=D.createElement('button');pb.type='button';pb.textContent='▶';pb.setAttribute('aria-label','Spustit');pb.onclick=()=>run?stop():start();
  const rb=D.createElement('button');rb.type='button';rb.textContent='↺';rb.setAttribute('aria-label','Znovu od začátku');rb.title='Znovu od začátku';rb.onclick=()=>{stop();reset()};
  const sb=D.createElement('button');sb.type='button';sb.textContent='+1 krok';sb.onclick=()=>{stop();const n=Math.max(1,Math.round(.05/(spec.dt||.01)));for(let i=0;i<n;i++){const r=spec.step(st,spec.dt||.01,p,t);if(r!=null)st=r;t+=spec.dt||.01;traceUpd()}paint();tlab();traceUpd(true)};
  bar.append(pb,rb,sb)}
 if(mode==='3d'){const rv=D.createElement('button');rv.type='button';rv.textContent='Výchozí pohled';rv.onclick=()=>{api.resetView()};bar.appendChild(rv);
  const h=D.createElement('span');h.className='sim-hint';h.textContent='táhni = otočit, kolečko / dva prsty = přiblížit';bar.appendChild(h)}
 tl=D.createElement('span');tl.className='sim-t';bar.appendChild(tl);
 bar.hidden=!anim&&mode!=='3d';
 const api={cv,ctx,get W(){return W},get H(){return H},get dpr(){return dpr},get p(){return p},get st(){return st},get t(){return t},paint:()=>paint(),reset,start,stop,resetView(){}};
 /* in a cold guide chapter (content.js) the first paint waits until the chapter is heated */
 let paint=()=>{},wait=false;api.setPaint=f=>{const real=()=>{size();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);f()};
  paint=()=>{if(S.cold&&S.cold(cv)){if(!wait){wait=true;S.whenHot(cv,()=>{wait=false;real()})}return}real()}};
 if(window.ResizeObserver)new ResizeObserver(()=>{const w=Math.round(cv.clientWidth);if(w&&w!==W)paint()}).observe(cv);
 /* theme switch: repaint now only when on or near the screen, otherwise when it scrolls near
    (repainting every canvas of a long guide in the click made the switch lag) */
 let vis=true,dirty=false,paletteFrame=0,paletteTimer=0,lastPalettePaint=0;
 function refresh(){if(!vis){dirty=true;return}if(!run)paint();traceUpd(true)}
 function cancelPalette(){
  if(paletteFrame){cancelAnimationFrame(paletteFrame);paletteFrame=0}
  if(paletteTimer){clearTimeout(paletteTimer);paletteTimer=0}
 }
 function flushPalette(){paletteFrame=0;lastPalettePaint=performance.now();refresh()}
 D.addEventListener('studovna:theme',()=>{
  cancelPalette();
  if(vis){paint();traceUpd(true)}else dirty=true;
 });
 D.addEventListener('studovna:palette',()=>{
  if(!vis){dirty=true;return}
  if(paletteFrame||paletteTimer)return;
  /* Canvas redraws are expensive. Keep CSS live and cap palette-only
     canvas work at 30 Hz, with a trailing redraw for the final colour. */
  const delay=Math.max(0,1000/30-(performance.now()-lastPalettePaint));
  if(delay)paletteTimer=setTimeout(()=>{paletteTimer=0;paletteFrame=requestAnimationFrame(flushPalette)},delay);
  else paletteFrame=requestAnimationFrame(flushPalette);
 });
 if(window.IntersectionObserver)new IntersectionObserver(es=>{for(const e of es){vis=e.isIntersecting;if(vis&&dirty){dirty=false;paint();traceUpd(true)}}}).observe(cv);
 /* stop when the simulation scrolls off screen */
 if(window.IntersectionObserver)new IntersectionObserver(es=>{for(const e of es)if(!e.isIntersecting&&run)stop()}).observe(cv);
 /* side:true – drawing on the left, controls and api.side (own buttons, text) on the right; one column when narrow */
 if(spec.side){host.classList.add('sim-side');const main=D.createElement('div');main.className='sim-main';main.append(cv,bar);if(tr)main.append(tr);
  const pane=D.createElement('div');pane.className='sim-pane';if(ctlHost.parentNode===host)pane.append(ctlHost);host.append(main,pane);api.side=pane}
 api.init=()=>{reset();if(anim&&spec.autoplay&&!reduce)start()};
 return api}

/* ---------- 2D ---------- */
S.sim=(host,spec)=>{spec.world=spec.world||[-1,1,-1,1];const A=core(host,spec,'2d'),ctx=A.ctx;
 const view=()=>{const [x0,x1,y0,y1]=spec.world,k=Math.min(A.W/(x1-x0),A.H/(y1-y0)),ox=(A.W-(x1-x0)*k)/2,oy=(A.H-(y1-y0)*k)/2;return {k,X:x=>ox+(x-x0)*k,Y:y=>A.H-oy-(y-y0)*k}};
 let V=null;
 const sty=(o={})=>{ctx.globalAlpha=o.alpha!=null?o.alpha:1;ctx.strokeStyle=col(o.c);ctx.fillStyle=o.fill===true?col(o.c):o.fill?col(o.fill):'transparent';ctx.lineWidth=o.w||2;ctx.setLineDash(o.dash||[]);ctx.lineJoin='round';ctx.lineCap='round'};
 const g={
  get k(){return V.k},px:x=>V.X(x),py:y=>V.Y(y),ctx,
  line(x1,y1,x2,y2,o){sty(o);ctx.beginPath();ctx.moveTo(V.X(x1),V.Y(y1));ctx.lineTo(V.X(x2),V.Y(y2));ctx.stroke()},
  poly(pts,o={}){if(!pts.length)return;sty(o);ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(V.X(x),V.Y(y)):ctx.moveTo(V.X(x),V.Y(y)));if(o.close!==false&&o.fill)ctx.closePath();if(o.fill)ctx.fill();if(o.stroke!==false)ctx.stroke()},
  path(pts,o={}){g.poly(pts,{...o,close:false,fill:null})},
  circle(x,y,r,o={}){sty(o);ctx.beginPath();ctx.arc(V.X(x),V.Y(y),Math.max(.5,r*V.k),0,2*Math.PI);if(o.fill)ctx.fill();if(o.stroke!==false)ctx.stroke()},
  dot(x,y,o={}){sty({...o,fill:o.c||'ink'});ctx.beginPath();ctx.arc(V.X(x),V.Y(y),o.size||4,0,2*Math.PI);ctx.fill()},
  rect(x,y,w,h,o={}){g.poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],{...o,close:true})},
  arrow(x1,y1,x2,y2,o={}){sty(o);const a=V.X(x1),b=V.Y(y1),c=V.X(x2),d=V.Y(y2),an=Math.atan2(d-b,c-a),hl=o.head||10;
   ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c-Math.cos(an)*hl*.6,d-Math.sin(an)*hl*.6);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=col(o.c);
   ctx.beginPath();ctx.moveTo(c,d);ctx.lineTo(c-hl*Math.cos(an-.4),d-hl*Math.sin(an-.4));ctx.lineTo(c-hl*Math.cos(an+.4),d-hl*Math.sin(an+.4));ctx.closePath();ctx.fill()},
  text(x,y,s,o={}){ctx.fillStyle=col(o.c);ctx.font=`${o.bold?'600 ':''}${o.size||14}px ${o.serif?'"Source Serif 4",Georgia,serif':'Inter,system-ui,sans-serif'}`;ctx.textAlign=o.align||'left';ctx.textBaseline=o.base||'middle';halo(ctx,s,V.X(x)+(o.dx||0),V.Y(y)+(o.dy||0));ctx.fillText(s,V.X(x)+(o.dx||0),V.Y(y)+(o.dy||0))},
  frame(x,y,a=0,len=.3,o={}){g.arrow(x,y,x+len*Math.cos(a),y+len*Math.sin(a),{c:'x',w:2.5});g.arrow(x,y,x-len*Math.sin(a),y+len*Math.cos(a),{c:'y',w:2.5});
   if(o.label)g.text(x,y,o.label,{c:'mut',dx:-6,dy:12,align:'right',size:12})},
  spring(x1,y1,x2,y2,o={}){const n=o.coils||8,wd=o.width||.08,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,e=.12,pts=[[x1,y1],[x1+dx*e,y1+dy*e]];
   for(let i=0;i<=2*n;i++){const f=e+(1-2*e)*i/(2*n),s=i===0||i===2*n?0:(i%2?1:-1)*wd;pts.push([x1+dx*f+nx*s,y1+dy*f+ny*s])}pts.push([x2,y2]);g.path(pts,{w:1.6,...o})},
  damper(x1,y1,x2,y2,o={}){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,wd=o.width||.07,m=x1+dx*.45,n=y1+dy*.45;
   g.line(x1,y1,m,n,o);g.path([[m+nx*wd+ux*.0,n+ny*wd],[m-nx*wd,n-ny*wd]],o);const p=x1+dx*.4,q=y1+dy*.4,r=x1+dx*.62,s=y1+dy*.62;
   g.path([[r+nx*wd*1.3,s+ny*wd*1.3],[p+nx*wd*1.3,q+ny*wd*1.3],[p-nx*wd*1.3,q-ny*wd*1.3],[r-nx*wd*1.3,s-ny*wd*1.3]],o);g.line(x1+dx*.52,y1+dy*.52,x2,y2,o)},
  ground(x1,x2,y,o={}){g.line(x1,y,x2,y,{w:2,...o});const st=(x2-x1)/Math.max(4,Math.round((x2-x1)*V.k/12));for(let x=x1;x<x2-1e-9;x+=st)g.line(x+st,y,x+st*.3,y-st*.7,{w:1,c:'mut'})},
  grid(step=1,o={}){const [x0,x1,y0,y1]=spec.world;for(let x=Math.ceil(x0/step)*step;x<=x1;x+=step)g.line(x,y0,x,y1,{c:'line',w:1,...o});for(let y=Math.ceil(y0/step)*step;y<=y1;y+=step)g.line(x0,y,x1,y,{c:'line',w:1,...o})},
  color:col};
 A.setPaint(()=>{V=view();spec.draw(g,A.st,A.p,A.t)});A.init();return A};

/* ---------- 4×4 matrices ---------- */
const M={I:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 mul:(...Ms)=>Ms.reduce((A,B)=>{const R=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=A[i*4+k]*B[k*4+j];R[i*4+j]=s}return R}),
 rotX:a=>{const c=Math.cos(a),s=Math.sin(a);return [1,0,0,0,0,c,-s,0,0,s,c,0,0,0,0,1]},
 rotY:a=>{const c=Math.cos(a),s=Math.sin(a);return [c,0,s,0,0,1,0,0,-s,0,c,0,0,0,0,1]},
 rotZ:a=>{const c=Math.cos(a),s=Math.sin(a);return [c,-s,0,0,s,c,0,0,0,0,1,0,0,0,0,1]},
 trans:(x,y,z)=>[1,0,0,x,0,1,0,y,0,0,1,z,0,0,0,1],
 apply:(T,[x,y,z])=>[T[0]*x+T[1]*y+T[2]*z+T[3],T[4]*x+T[5]*y+T[6]*z+T[7],T[8]*x+T[9]*y+T[10]*z+T[11]],
 pos:T=>[T[3],T[7],T[11]],
 dh:(th,d,a,al)=>M.mul(M.rotZ(th),M.trans(0,0,d),M.trans(a,0,0),M.rotX(al)),
 deg:x=>x*Math.PI/180};
S.m3=M;

/* ---------- 3D ---------- */
S.view3d=(host,spec)=>{const A=core(host,spec,'3d'),ctx=A.ctx,v0={az:spec.view&&spec.view.az!=null?spec.view.az:-35,el:spec.view&&spec.view.el!=null?spec.view.el:22,dist:spec.view&&spec.view.dist||4,zoom:spec.view&&spec.view.zoom||1};
 let cam={...v0},prims=[],surfs=[],tgt=spec.target||[0,0,0];A.resetView=()=>{cam={...v0};A.paint()};
 const proj=p=>{const az=M.deg(cam.az),el=M.deg(cam.el),x=p[0]-tgt[0],y=p[1]-tgt[1],z=p[2]-tgt[2];
  const x1=x*Math.cos(az)-y*Math.sin(az),y1=x*Math.sin(az)+y*Math.cos(az);/* y1 = depth before the elevation rotation */
  const d=y1*Math.cos(el)-z*Math.sin(el),up=y1*Math.sin(el)+z*Math.cos(el),dep=cam.dist+d,f=Math.min(A.W,A.H)*.9/2.2*cam.zoom*cam.dist/Math.max(.1,dep);/* zoom scales the image; dist only sets the (mild) perspective */
  return [A.W/2+x1*f,A.H/2-up*f,dep]};
 const push=(kind,pts,o={})=>{const P=pts.map(proj);if(P.some(q=>q[2]<=.05))return;prims.push({kind,P,o,z:(o.z!=null?o.z:P.reduce((s,q)=>s+q[2],0)/P.length)+(o.bias||0)})};
 /* camera position in world coordinates (for back-face culling) */
 const camPos=()=>{const az=M.deg(cam.az),el=M.deg(cam.el),y1=-cam.dist*Math.cos(el);return [tgt[0]+y1*Math.sin(az),tgt[1]+y1*Math.cos(az),tgt[2]+cam.dist*Math.sin(el)]};
 const g={line:(a,b,o)=>push('l',[a,b],o),poly:(pts,o)=>push('p',pts,o),point:(a,o)=>push('d',[a],o),text:(a,s,o={})=>push('t',[a],{...o,s,bias:-.01}),
  arrow(a,b,o={}){push('l',[a,b],o);push('h',[a,b],o)},
  frame(T,len=.3,label,o={}){const p=M.pos(T);for(const [k,c] of [[0,'x'],[1,'y'],[2,'z']]){const e=[T[k],T[4+k],T[8+k]];g.arrow(p,[p[0]+e[0]*len,p[1]+e[1]*len,p[2]+e[2]*len],{c,w:o.w||2.5,bias:o.bias})}if(label)g.text(p,label,{c:'mut',dx:6,dy:-6,size:12,bias:o.bias})},
  /* Opaque boxes cull rear faces; the renderer depth-tests their faces and edges per pixel. */
  box(T,sx,sy,sz,o={}){const h=[sx/2,sy/2,sz/2],V=[];for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])V.push(M.apply(T,[i*h[0],j*h[1],k*h[2]]));
   const F=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],st={fill:o.fill||'pan',c:o.c||'ink',w:o.w||1.3,alpha:o.alpha,bias:o.bias};
   if(o.alpha!=null&&o.alpha<1){for(const f of F)g.poly(f.map(i=>V[i]),st);return}
   const E=camPos();
   for(const f of F){const [a,b,c]=f.map(i=>V[i]),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-b[0],c[1]-b[1],c[2]-b[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    const m=f.reduce((s,i)=>s.map((x,k)=>x+V[i][k]/4),[0,0,0]);if(n[0]*(E[0]-m[0])+n[1]*(E[1]-m[1])+n[2]*(E[2]-m[2])<=0)continue;g.poly(f.map(i=>V[i]),st)}},
  cyl(T,r,h,o={}){const n=o.n||18,a=[],b=[];for(let i=0;i<n;i++){const t=2*Math.PI*i/n;a.push(M.apply(T,[r*Math.cos(t),r*Math.sin(t),0]));b.push(M.apply(T,[r*Math.cos(t),r*Math.sin(t),h]))}
   for(let i=0;i<n;i++){const j=(i+1)%n;g.poly([a[i],a[j],b[j],b[i]],{fill:o.fill||'pan',c:o.fill||'pan',w:.5,alpha:o.alpha})}g.poly(a,{fill:o.fill||'pan',c:o.c||'ink',w:1.2});g.poly(b,{fill:o.fill||'pan',c:o.c||'ink',w:1.2})},
  surface:(f,o)=>surfs.push({f,o}),
  color:col};
 const draw=()=>{prims=[];surfs=[];
  if(spec.grid!==0){const n=spec.grid||1,st=n/4;for(let i=-4;i<=4;i++){g.line([i*st,-n,0],[i*st,n,0],{c:'line',w:1,bias:50});g.line([-n,i*st,0],[n,i*st,0],{c:'line',w:1,bias:50})}}
  if(spec.axes!==0){const L=spec.axes||.5;for(const [k,c] of [[0,'x'],[1,'y'],[2,'z']]){const e=[0,0,0];e[k]=L;g.arrow([0,0,0],e,{c,w:2});g.text(e,c,{c,bold:true,dx:4,dy:-4})}}
  spec.draw(g,A.p,A.st,A.t);
  const scale=Math.max(A.dpr,Math.min(1.5,Math.sqrt(2000000/(A.W*A.H))));
  const rw=Math.max(1,Math.ceil(A.W*scale)),rh=Math.max(1,Math.ceil(A.H*scale));
  if(!draw.buffer||draw.buffer.width!==rw||draw.buffer.height!==rh){
   draw.buffer=D.createElement('canvas');draw.buffer.width=rw;draw.buffer.height=rh;draw.bufferCtx=draw.buffer.getContext('2d');
   draw.image=draw.bufferCtx.createImageData(rw,rh);draw.depth=new Float32Array(rw*rh);draw.transDepth=new Float32Array(rw*rh)}
  const {buffer,bufferCtx,image,depth,transDepth}=draw,data=image.data;
  depth.fill(Infinity);transDepth.fill(Infinity);data.fill(0);
  const colors=new Map(),transLayers=new Map(),rgba=name=>{const key=String(name||'ink');if(colors.has(key))return colors.get(key);
   ctx.fillStyle=col(key);const s=ctx.fillStyle;let c;
   if(s[0]==='#'){let h=s.slice(1);if(h.length===3)h=h.split('').map(x=>x+x).join('');c=[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),1]}
   else{const m=s.match(/rgba?\(([^)]+)\)/i),v=m?m[1].split(/[\s,\/]+/).filter(Boolean).map(Number):[];c=[v[0]||0,v[1]||0,v[2]||0,v[3]==null?1:v[3]]}
   colors.set(key,c);return c};
  const alpha=o=>Math.max(0,Math.min(1,o.alpha==null?1:o.alpha));
  /* smooth surfaces get a layer for each side (upper, lower) and are merged with the rest of the picture by distance at the end */
  const F32=n=>new Float32Array(n),N0=rw*rh;if(surfs.length&&(!draw.sides||draw.zb.length!==N0||draw.sides[0].z.length!==N0)){draw.zb=F32(N0);draw.sides=[0,1].map(()=>({z:F32(N0),c:F32(N0*4)}))}
  const zb=surfs.length?draw.zb.fill(Infinity):null,sides=zb&&draw.sides;if(sides)for(const s of sides)s.z.fill(Infinity);
  const tolerance=z=>Math.max(1e-5,Math.abs(z)*1e-6);
  const pixel=(x,y,z,c,a,mode='all',write=true)=>{
   if(x<0||x>=rw||y<0||y>=rh||a<=0)return;const i=y*rw+x,eps=tolerance(z);
   if(z>depth[i]+eps)return;
   if(mode==='capture'){const sa=Math.min(1,a*c[3]);if(sa<=0)return;let layers=transLayers.get(i);if(!layers)transLayers.set(i,layers=[]);
    layers.push({z,c,a});if(z<transDepth[i])transDepth[i]=z;return}
   if(mode==='behind'&&z<transDepth[i]-eps)return;
   if(mode==='front'&&z>=transDepth[i]-eps)return;
   const k=i*4,da=data[k+3]/255,sa=Math.min(1,a*c[3]),oa=sa+da*(1-sa);
   if(oa<=0)return;
   data[k]=(c[0]*sa+data[k]*da*(1-sa))/oa;data[k+1]=(c[1]*sa+data[k+1]*da*(1-sa))/oa;
   data[k+2]=(c[2]*sa+data[k+2]*da*(1-sa))/oa;data[k+3]=oa*255;if(zb&&z<zb[i])zb[i]=z;
   if(write&&sa>=.999)dataDepth(i,z)};
  const dataDepth=(i,z)=>{if(z<depth[i])depth[i]=z};
  const triangle=(a,b,c,color,op,mode='all',write=true)=>{
   const area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(area)<1e-9)return;
   const x0=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),x1=Math.min(rw-1,Math.ceil(Math.max(a[0],b[0],c[0])));
   const y0=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),y1=Math.min(rh-1,Math.ceil(Math.max(a[1],b[1],c[1])));
   const eps=1e-7;
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5,py=y+.5;
    const u=((b[0]-px)*(c[1]-py)-(b[1]-py)*(c[0]-px))/area;
    const v=((c[0]-px)*(a[1]-py)-(c[1]-py)*(a[0]-px))/area,w=1-u-v;
    if(u< -eps||v< -eps||w< -eps)continue;
    const iz=u/a[2]+v/b[2]+w/c[2];if(iz<=0)continue;
    const z=1/iz+(op.bias||0);pixel(x,y,z,color,op.alpha==null?1:op.alpha,mode,write)}
  };
  const tris=points=>{if(points.length<3)return[];if(points.length===3)return[[points[0],points[1],points[2]]];
   let area=0;for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];area+=a[0]*b[1]-b[0]*a[1]}
   const sign=area>=0?1:-1,ids=points.map((_,i)=>i),out=[],cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
   const inside=(p,a,b,c)=>{const x=cross(a,b,p)*sign,y=cross(b,c,p)*sign,z=cross(c,a,p)*sign;return x>=-1e-8&&y>=-1e-8&&z>=-1e-8};
   let guard=ids.length*ids.length;
   while(ids.length>3&&guard--){let cut=false;for(let j=0;j<ids.length;j++){const ia=ids[(j+ids.length-1)%ids.length],ib=ids[j],ic=ids[(j+1)%ids.length],a=points[ia],b=points[ib],c=points[ic];
     if(cross(a,b,c)*sign<=1e-8)continue;let contains=false;
     for(const k of ids)if(k!==ia&&k!==ib&&k!==ic&&inside(points[k],a,b,c)){contains=true;break}
     if(!contains){out.push([a,b,c]);ids.splice(j,1);cut=true;break}}
    if(!cut)return points.slice(1,-1).map((p,i)=>[points[0],p,points[i+2]])}
   if(ids.length===3)out.push(ids.map(i=>points[i]));return out};
  const projected=q=>q.P.map(p=>[p[0]*scale,p[1]*scale,p[2]]);
  const polyFill=(q,mode='all',write=true)=>{const o=q.o,fill=o.fill===true?o.c:o.fill;if(!fill)return;
   const c=rgba(fill),P=projected(q);for(const t of tris(P))triangle(t[0],t[1],t[2],c,{...o,alpha:alpha(o)},mode,write)};
  const line=(a,b,o,mode='all',write=true,colorName=o.c)=>{
   const x=a[0]*scale,y=a[1]*scale,dx=(b[0]-a[0])*scale,dy=(b[1]-a[1])*scale,len2=dx*dx+dy*dy,len=Math.sqrt(len2),r=Math.max(.5,(o.w||2)*scale/2);
   const x0=Math.max(0,Math.floor(Math.min(x,x+dx)-r-1)),x1=Math.min(rw-1,Math.ceil(Math.max(x,x+dx)+r+1));
   const y0=Math.max(0,Math.floor(Math.min(y,y+dy)-r-1)),y1=Math.min(rh-1,Math.ceil(Math.max(y,y+dy)+r+1));
   const c=rgba(colorName),dash=o.dash||[],period=dash.reduce((s,v)=>s+v,0),bias=o.bias||0,al=alpha(o);
   for(let py=y0;py<=y1;py++)for(let px=x0;px<=x1;px++){const t=len2?Math.max(0,Math.min(1,((px+.5-x)*dx+(py+.5-y)*dy)/len2)):0;
    const dist=Math.hypot(px+.5-(x+t*dx),py+.5-(y+t*dy));if(dist>r+.5)continue;
    const along=len*t/scale;if(period){let d=along%period,on=false;for(let i=0;i<dash.length;i++){if(d<dash[i]){on=i%2===0;break}d-=dash[i]}if(!on)continue}
    const iz=(1-t)/a[2]+t/b[2],z=1/iz+bias,coverage=Math.min(1,r+.5-dist);
    pixel(px,py,z,c,al*coverage,mode,write)}
  };
  const strokePoly=(q,mode='all',write=true)=>{const P=q.P,o=q.o;if(o.w===0||o.stroke===false)return;
   for(let i=0;i<P.length;i++)line(P[i],P[(i+1)%P.length],o,mode,write)};
  const point=(q,mode='all',write=true)=>{const p=q.P[0],r=Math.max(.5,(q.o.size||4)*scale),c=rgba(q.o.c),o=q.o;
   const x=p[0]*scale,y=p[1]*scale,x0=Math.max(0,Math.floor(x-r-1)),x1=Math.min(rw-1,Math.ceil(x+r+1)),y0=Math.max(0,Math.floor(y-r-1)),y1=Math.min(rh-1,Math.ceil(y+r+1)),z=p[2]+(o.bias||0);
   for(let py=y0;py<=y1;py++)for(let px=x0;px<=x1;px++){const d=Math.hypot(px+.5-x,py+.5-y);if(d<=r+.5)pixel(px,py,z,c,alpha(o)*Math.min(1,r+.5-d),mode,write)}};
  const head=(q,mode='all',write=true)=>{const [a,b]=q.P,dx=b[0]-a[0],dy=b[1]-a[1],an=Math.atan2(dy,dx),h=(q.o.head||9),p=[b,[b[0]-h*Math.cos(an-.4),b[1]-h*Math.sin(an-.4),b[2]],[b[0]-h*Math.cos(an+.4),b[1]-h*Math.sin(an+.4),b[2]]].map(v=>[v[0]*scale,v[1]*scale,v[2]]);
   triangle(p[0],p[1],p[2],rgba(q.o.c),{...q.o,alpha:alpha(q.o)},mode,write)};
  /* smooth surfaces: colour, shade and contour lines are evaluated in every pixel */
  const surfMesh=({f,o})=>{const n=o.n||56,m=n+1,[lo,hi]=o.v,at=o.at||((x,y,v)=>[x,y,v]),N=m*m,W=new Float64Array(N*3),V=new Float64Array(N*6),rgb=c=>Array.isArray(c)?rgba(c[0]).map((x,i)=>x+(rgba(c[1])[i]-x)*c[2]):rgba(c);
   for(let j=0,k=0;j<m;j++)for(let i=0;i<m;i++,k++){const x=o.x[0]+(o.x[1]-o.x[0])*i/n,y=o.y[0]+(o.y[1]-o.y[0])*j/n,v=f(x,y),w=at(x,y,v),q=proj(w);W.set(w,k*3);V.set([q[0]*scale,q[1]*scale,q[2],v,1,o.mark?o.mark.f(x,y):0],k*6)}
   for(let j=0,k=0;j<m;j++)for(let i=0;i<m;i++,k++){const a=(i<n?k+1:k)*3,b=(i?k-1:k)*3,c=(j<n?k+m:k)*3,d=(j?k-m:k)*3,ux=W[a]-W[b],uy=W[a+1]-W[b+1],uz=W[a+2]-W[b+2],vx=W[c]-W[d],vy=W[c+1]-W[d+1],vz=W[c+2]-W[d+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
    V[k*6+4]=.66+.4*Math.max(0,(-.45*nx-.35*ny+.82*nz)/(Math.hypot(nx,ny,nz)||1))}
   const st=o.colors.map(([v,c])=>[v,rgb(c)]),lut=new Float32Array(256*3);for(let i=0;i<256;i++){const v=lo+(hi-lo)*i/255;let s=0;while(s<st.length-2&&v>st[s+1][0])s++;const A0=st[s],B0=st[s+1]||A0,u=B0===A0?0:Math.min(1,Math.max(0,(v-A0[0])/(B0[0]-A0[0])));for(let c=0;c<3;c++)lut[i*3+c]=A0[1][c]+(B0[1][c]-A0[1][c])*u}
   return {n,m,V,lo,hi,lut,mk:o.mark&&{c:rgba(o.mark.c),a:o.mark.a==null?.5:o.mark.a},lv:(o.levels||[]).flatMap(l=>l.v.map(v=>({v,c:rgba(l.c),w:(l.w||1.4)*scale/2+.5}))),under:o.under==null?.3:o.under}};
  const surfTri=(M,a,b,c)=>{const V=M.V,ax=V[a],ay=V[a+1],bx=V[b],by=V[b+1],cx=V[c],cy=V[c+1],ar=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(Math.abs(ar)<1e-9||V[a+2]<=.05||V[b+2]<=.05||V[c+2]<=.05)return;
   const {lo,hi}=M,va=V[a+3],vb=V[b+3],vc=V[c+3];if(Math.min(va,vb,vc)>hi||Math.max(va,vb,vc)<lo)return;
   const gr=Math.max(1e-9,Math.hypot(((vb-va)*(cy-ay)-(vc-va)*(by-ay))/ar,((vc-va)*(bx-ax)-(vb-va)*(cx-ax))/ar)),{z:lz,c:lc}=sides[ar<0?0:1],op=ar<0?M.top:M.low;
   const x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(rw-1,Math.ceil(Math.max(ax,bx,cx))),y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(rh-1,Math.ceil(Math.max(ay,by,cy)));
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5,py=y+.5,u=((bx-px)*(cy-py)-(by-py)*(cx-px))/ar,v=((cx-px)*(ay-py)-(cy-py)*(ax-px))/ar,w=1-u-v;if(u< -1e-7||v< -1e-7||w< -1e-7)continue;
    const p=u/V[a+2],q=v/V[b+2],s=w/V[c+2],z=1/(p+q+s),i=y*rw+x;if(z>lz[i])continue;
    const val=(p*va+q*vb+s*vc)*z,cut=Math.min(1,(hi-val)/gr+.5,(val-lo)/gr+.5);if(cut<=0)continue;
    const h=Math.max(0,Math.min(255,Math.round((val-lo)/(hi-lo)*255)))*3,sh=(p*V[a+4]+q*V[b+4]+s*V[c+4])*z;let R=M.lut[h],G=M.lut[h+1],B=M.lut[h+2];
    if(M.mk&&(p*V[a+5]+q*V[b+5]+s*V[c+5])>0){const k=M.mk.a,c0=M.mk.c;R+=(c0[0]-R)*k;G+=(c0[1]-G)*k;B+=(c0[2]-B)*k}
    R*=sh;G*=sh;B*=sh;for(const l of M.lv){const k=Math.min(1,l.w-Math.abs(val-l.v)/gr);if(k>0){R+=(l.c[0]-R)*k;G+=(l.c[1]-G)*k;B+=(l.c[2]-B)*k}}
    const k=i*4,A1=op*cut,q0=lz[i]===Infinity?0:1-cut;lc[k]=R*A1+lc[k]*q0;lc[k+1]=G*A1+lc[k+1]*q0;lc[k+2]=B*A1+lc[k+2]*q0;lc[k+3]=A1+lc[k+3]*q0;if(cut>.5)lz[i]=z;else if(lz[i]===Infinity)lz[i]=z+1e-3}};
  const surfDraw=M=>{const {n,m}=M;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*m+i,a=k*6,b=(k+1)*6,c=(k+m+1)*6,d=(k+m)*6;surfTri(M,a,b,c);surfTri(M,a,c,d)}};
  /* back to front in every pixel: lines (data), upper side, lower side (premultiplied) */
  const merge=()=>{const [T,U]=sides,o=[0,0,0,0],over=(c,k)=>{const s=1-c[k+3];o[0]=c[k]+o[0]*s;o[1]=c[k+1]+o[1]*s;o[2]=c[k+2]+o[2]*s;o[3]=c[k+3]+o[3]*s},ln=[0,0,0,0];
   for(let i=0,k=0;i<rw*rh;i++,k+=4){const zt=T.z[i],zu=U.z[i];if(zt===Infinity&&zu===Infinity)continue;const al=data[k+3]/255,zl=al>0?zb[i]-tolerance(zb[i]):Infinity;
    o[0]=o[1]=o[2]=o[3]=0;const [F,N,zf,zn]=zt>zu?[T,U,zt,zu]:[U,T,zu,zt],put=()=>{ln[0]=data[k]*al;ln[1]=data[k+1]*al;ln[2]=data[k+2]*al;ln[3]=al;over(ln,0)};
    if(al>0&&zl>zf)put();if(zf!==Infinity)over(F.c,k);if(al>0&&zl<=zf&&zl>zn)put();over(N.c,k);if(al>0&&zl<=zn)put();
    const a=o[3]||1;data[k]=o[0]/a;data[k+1]=o[1]/a;data[k+2]=o[2]/a;data[k+3]=o[3]*255}};
  const drawEdges=(q,mode,write)=>{if(q.kind==='p')strokePoly(q,mode,write);
   else if(q.kind==='l')line(q.P[0],q.P[1],q.o,mode,write);
   else if(q.kind==='h'){line(q.P[0],q.P[1],q.o,mode,write);head(q,mode,write)}
   else if(q.kind==='d')point(q,mode,write)};
  const fillPrims=prims.filter(q=>q.kind==='p'&&q.o.fill&&alpha(q.o)>=1&&!(q.o.bias<0));
  for(const q of fillPrims)polyFill(q);
  const translucent=prims.filter(q=>q.kind==='p'&&q.o.fill&&alpha(q.o)<1&&!(q.o.bias<0));
  for(const q of translucent){polyFill(q,'capture',false);strokePoly(q,'capture',false)}
  const opaqueEdges=prims.filter(q=>q.kind!=='t'&&!(q.kind==='p'&&q.o.fill&&alpha(q.o)<1)&&!(q.o.bias<0));
  for(const q of opaqueEdges)drawEdges(q,'behind');
  for(const [i,layers] of transLayers){layers.sort((a,b)=>b.z-a.z);const x=i%rw,y=Math.floor(i/rw);
   for(const q of layers)pixel(x,y,q.z,q.c,q.a,'all',false)}
  for(const q of opaqueEdges)drawEdges(q,'front');
  if(zb){const u=Math.max(-1,Math.min(1,cam.el/20)),up=.5+u*(3-u*u)/4;for(const s of surfs){const M=surfMesh(s);M.top=M.under+(1-M.under)*up;M.low=M.under+(1-M.under)*(1-up);surfDraw(M)}merge()}
  for(const q of prims)if(q.o.bias<0&&q.kind!=='t')drawEdges(q,'all',false);
  bufferCtx.putImageData(image,0,0);ctx.drawImage(buffer,0,0,A.W,A.H);
  ctx.globalAlpha=1;
  for(const q of prims)if(q.kind==='t'){const o=q.o,x=q.P[0][0]+(o.dx||0),y=q.P[0][1]+(o.dy||0);ctx.fillStyle=col(o.c);ctx.font=`${o.bold?'700 ':''}${o.size||13}px Inter,system-ui,sans-serif`;ctx.textAlign=o.align||'left';ctx.textBaseline='middle';halo(ctx,o.s,x,y);ctx.fillText(o.s,x,y)}
 };
 A.setPaint(draw);
 /* rotation and zoom */
 const cv=A.cv,pts=new Map();let pinch=0;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const pr=pts.get(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){cam.zoom=Math.min(6,Math.max(.25,cam.zoom*d/pinch))}pinch=d}
  else{/* grab-and-turn: the side facing you follows the pointer */cam.az+=(e.clientX-pr[0])*.4;cam.el=Math.max(-89,Math.min(89,cam.el+(e.clientY-pr[1])*.4))}A.paint()});
 const up=e=>{pts.delete(e.pointerId);pinch=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();cam.zoom=Math.min(6,Math.max(.25,cam.zoom*(e.deltaY>0?1/1.1:1.1)));A.paint()},{passive:false});
 cv.addEventListener('dblclick',()=>A.resetView());
 cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,5],ArrowDown:[0,-5]}[e.key];if(k){e.preventDefault();cam.az+=k[0];cam.el=Math.max(-89,Math.min(89,cam.el+k[1]));A.paint()}
  else if(e.key==='+'||e.key==='-'){cam.zoom=Math.min(6,Math.max(.25,cam.zoom*(e.key==='+'?1.1:1/1.1)));A.paint()}});
 A.init();return A};
})();
