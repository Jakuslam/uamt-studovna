/* Finds the interface faults that engine/check.html cannot see. It only reads and moves the controls, nothing is saved.
   Use: open subjects/<id>/guide.html over http (python -m http.server 8000), paste this file into the browser console, or run it with
   Playwright: page.add_script_tag(path='tools/ui_sweep.js'), then page.evaluate('uiSweep()'). Run it at widths 1300 and 390.
   Every line of the result is "kind | place | detail":
     overflow     something reaches past the right edge of the window (body cuts it off, so it is easy to miss)
     height       a demo changes its height while a slider or a select moves, the page below jumps
     value        NaN, Infinity, undefined or -0 is visible
     frames       plots next to each other differ in the top, bottom or height of their frames
     raw          source of a formula or a tag is visible as text
     glyph        letters as sub/superscript characters (ᵀ ₑ ᵢ) outside a formula: the page font does not have them
     error        an exception while the controls moved
   A finding is a hint, not a verdict: look at the place before you change anything. */
window.uiSweep=async()=>{
 const S=window.Studovna,out=new Set(),wait=ms=>new Promise(r=>setTimeout(r,ms)),frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const add=(kind,e,detail)=>out.add(`${kind} | ${place(e)} | ${detail}`),text=e=>(e.textContent||'').replace(/\s+/g,' ').trim();
 const place=e=>{const d=e&&e.closest&&e.closest('[id]'),s=e&&e.closest&&e.closest('section[id]');return s&&d&&s!==d?`#${s.id} #${d.id}`:d?'#'+d.id:'?'};
 const err=e=>out.add(`error | ? | ${e.message}`);addEventListener('error',err);
 document.querySelectorAll('details').forEach(d=>{d.open=true});if(S&&S.heatAll)S.heatAll();await wait(3000);
 const W=document.documentElement.clientWidth;
 /* a box that scrolls sideways inside the window is fine */
 const scrolls=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o!=='visible'&&p.getBoundingClientRect().right<=W+1)return true}return false};
 const overflow=root=>{for(const e of root.querySelectorAll('*')){if(e.closest('.katex-mathml,svg svg')||e.closest('.katex')&&!e.matches('.katex'))continue;const r=e.getBoundingClientRect();
  if(r.width&&r.right>W+1&&e.parentElement.getBoundingClientRect().right<=W+1&&!scrolls(e))add('overflow',e,`${Math.round(r.right-W)} px: ${text(e).slice(0,50)}`)}};
 /* only what the visitor sees: no scripts, no hidden source of the formulas, no code samples */
 const words=(root,fn)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const p=n.parentElement;if(p&&!p.closest('script,style,.katex-mathml,pre,code,option')&&n.data.trim())fn(n.data,p)}};
 const values=root=>words(root,(t,p)=>{const m=t.match(/\bNaN\b|\bInfinity\b|\bundefined\b|(^|[^\d,.])[−-]0(,0+)?(?![\d,.])/);if(m&&!p.closest('.katex'))add('value',p,text(p).slice(0,60))});
 for(const s of document.querySelectorAll('main section,body>section,section.band')){overflow(s);const G=[];
  words(s,(t,p)=>{if(p.closest('.katex'))return;if(/\\(d?frac|sqrt|mathbf|cdot|omega)|<\/?su[bp]>/.test(t))add('raw',p,t.trim().slice(0,60));if(/[ᵀᵢᵣᵤᵥₐₑₒₓₕₖₗₘₙₚₛₜⱼˡ]/.test(t))G.push(t.trim().slice(0,40))});if(G.length)add('glyph',s,`${G.length}×, first: ${G[0]}`)}
 /* plots next to each other: compare the frames of two neighbours that start in the same row */
 const F=[...document.querySelectorAll('.pl-frame')].map(e=>({e,r:e.getBoundingClientRect(),g:e.closest('[id]')})).filter(x=>x.r.width);
 for(const a of F)for(const b of F)if(a.g===b.g&&b.r.left>a.r.right&&Math.abs(a.r.top-b.r.top)<60){const col=F.filter(c=>c.g===a.g&&Math.abs(c.r.left-b.r.left)<30&&c.r.top>=b.r.top-1&&c.r.top<a.r.bottom),bot=Math.max(...col.map(c=>c.r.bottom));
  if(Math.abs(a.r.top-b.r.top)>2||Math.abs(a.r.bottom-bot)>3)add('frames',a.e,`top ${Math.round(b.r.top-a.r.top)} px, bottom ${Math.round(bot-a.r.bottom)} px`)}
 /* every slider over its range, every select over its options; the original value comes back */
 const host=c=>{let h=c.closest('[id]');return h&&h.tagName!=='SECTION'?h:c.parentElement},send=c=>{for(const t of ['input','change'])c.dispatchEvent(new Event(t,{bubbles:true}))};
 for(const c of document.querySelectorAll('section input[type=range],section select')){const h=host(c);if(!c.isConnected||!h||!h.offsetHeight)continue;
  const old=c.value,range=c.tagName==='INPUT',a=+c.min,b=+c.max,list=range?[0,.02,.25,.5,.75,.98,1].map(k=>a+(b-a)*k):[...c.options].map(o=>o.value),H=new Set;
  for(const v of list){c.value=v;send(c);await frame();H.add(Math.round(h.offsetHeight));values(h);overflow(h)}
  c.value=old;send(c);await frame();const lo=Math.min(...H),hi=Math.max(...H);
  if(hi-lo>3)add('height',c,`${range?'slider':'select'} "${text(c.closest('label')||c.previousElementSibling||h).slice(0,30)}" ${lo}–${hi} px`)}
 removeEventListener('error',err);return [...out]};
if(!window.uiSweepQuiet)console.log('uiSweep() is ready: uiSweep().then(r=>console.log(r.join("\\n")))');
