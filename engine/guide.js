/* Studovna – shared parts of the guide: required topics, exam questions, flashcards,
   jumping to anchors (also from the drill), remembering the scroll position. Data comes from Studovna.guide. */
{
const S=Studovna,D=S.guide||{};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
/* header status indicator on the right side of the subject code tab (only when wip or empty) */
{const st=S.meta&&S.meta.status,tb=$('#top .tab');
 if(tb&&(st==='wip'||st==='empty')&&S.STATUS&&S.STATUS[st]){
  const row=document.createElement('div');row.className='tab-bar';
  tb.parentNode.insertBefore(row,tb);row.appendChild(tb);
  const sp=document.createElement('span');sp.className='status-tab '+st;sp.setAttribute('data-no-gloss','');sp.textContent=S.STATUS[st];
  row.appendChild(sp)}}

if(D.required&&$('#chk')){
/* ---------- Required-topics checklist ---------- */
const RQ=D.required;
let done=S.store.get('required',{});
/* legacy checkbox ids pz0_1 → rq0_1 */
for(const k of Object.keys(done))if(k.startsWith('pz')){done['rq'+k.slice(2)]=done[k];delete done[k]}
$('#chk').innerHTML=RQ.map((g,gi)=>`<div class="card"><h4>${g[0]}</h4>${g[1].map((it,ii)=>{const id=`rq${gi}_${ii}`;return `<label><input type="checkbox" id="${id}" ${done[id]?'checked':''}><span>${it[0].replace('&','&amp;')}</span><a href="#${it[1]}">výklad</a></label>`}).join('')}</div>`).join('');
function reqUpd(){const all=$$('#chk input'),n=all.filter(c=>c.checked).length;$('#reqBar i').style.width=(100*n/all.length)+'%';$('#reqTxt').textContent=`${n} / ${all.length}`}
$('#chk').addEventListener('change',e=>{if(e.target.type==='checkbox'){done[e.target.id]=e.target.checked;S.store.set('required',done);reqUpd()}});reqUpd();
}

if(D.exam&&$('#qList')){
/* ---------- Exam questions ---------- */
const QS=D.exam;
$('#qList').innerHTML=QS.map(g=>`<div><h4>${g[0]}</h4><ol>${g[1].map(q=>`<li><a href="#${q[1]}">${q[0]}</a></li>`).join('')}</ol></div>`).join('');
}

if(D.cards&&$('#cards')){
/* ---------- Flashcards ---------- */
const T=D.cardTopics||{};
const C=D.cards;
let known=S.store.get('cards',{}),flt='all';
function cards(){const list=C.map((c,i)=>[c,i]).filter(([c])=>flt==='all'||(flt==='req'?c[1]:c[0]===flt));
 $('#cards').innerHTML=list.map(([c,i])=>`<div class="fc ${known[i]?'known':''}" data-i="${i}" data-no-gloss><div class="t">${T[c[0]].replace('&','&amp;')}${c[1]&&!S.req().none?`<em>${S.req().tag}</em>`:''}</div><div class="q">${c[2]}</div><div class="a">${c[3]}</div><div class="b"><button type="button" data-a="o">Odpověď</button><button type="button" data-a="k">${known[i]?'Neumím':'Umím'}</button></div></div>`).join('');
 const n=list.filter(([,i])=>known[i]).length;$('#qStat').textContent=`${list.length} karet, umíš ${n}.`}
$('#qf').innerHTML=[['all','Vše'],...(S.req().none?[]:[['req',S.req().only]]),...Object.entries(T)].map(([k,v])=>`<button type="button" data-f="${k}">${v.replace('&','&amp;')}</button>`).join('');
$('#qf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;flt=b.dataset.f;$$('#qf button').forEach(x=>x.classList.toggle('on',x===b));cards()});
$('#cards').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const card=b.closest('.fc'),i=+card.dataset.i;
 if(b.dataset.a==='o'){card.classList.toggle('open');const op=card.classList.contains('open');b.textContent=op?'Skrýt':'Odpověď';
  /* glossary only once the answer is shown – same logic as the drill */
  if(op){card.removeAttribute('data-no-gloss');if(S.gloss)S.gloss(card)}
  else{card.setAttribute('data-no-gloss','');if(S.glossHide)S.glossHide();card.querySelectorAll('.gl').forEach(g=>g.replaceWith(g.textContent));card.normalize()}}
 else{known[i]=!known[i];S.store.set('cards',known);card.classList.toggle('known',known[i]);b.textContent=known[i]?'Neumím':'Umím';const vis=$$('#cards .fc'),n=vis.filter(x=>known[+x.dataset.i]).length;$('#qStat').textContent=`${vis.length} karet, umíš ${n}.`}});
$$('#qf button')[0].classList.add('on');cards();
}

/* contents ribbon: highlight the section you are in and scroll it into view */
{const nav=document.querySelector('nav.sec');if(nav){
 const L=[...nav.querySelectorAll('a[href^="#"]')].map(a=>[a,document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))]).filter(x=>x[1]);
 let cur=null,raf=0,measureRaf=0,positions=[],off=0,docEnd=0,vertical=false;const INTRO=document.getElementById('top');
 /* during an anchor jump the smooth scroll passes the chapters in between: keep the highlight on the target until the scroll settles */
 let lock=false,lockT=null;const unlock=()=>{clearTimeout(lockT);if(lock){lock=false;upd()}};
 S.spyLock=()=>{lock=true;clearTimeout(lockT);lockT=setTimeout(unlock,400)};
 addEventListener('scroll',()=>{if(lock){clearTimeout(lockT);lockT=setTimeout(unlock,150)}},{passive:true});
 for(const ev of ['wheel','touchstart','keydown','mousedown'])addEventListener(ev,unlock,{passive:true});
 const upd=()=>{raf=0;if(lock||!L.length)return;const y=scrollY+off;let lo=0,hi=positions.length;
  while(lo<hi){const mid=(lo+hi)>>1;if(positions[mid].y<=y)lo=mid+1;else hi=mid}
  let act=lo?positions[lo-1].a:null;
  if(scrollY+innerHeight>=docEnd-4&&positions.length&&positions[positions.length-1].y<scrollY+innerHeight)act=positions[positions.length-1].a;
  if(act===cur)return;if(cur){cur.classList.remove('on');cur.removeAttribute('aria-current')}cur=act;
  if(act)S.post('tocActive',{a:decodeURIComponent(act.getAttribute('href').slice(1))});else if(INTRO)S.post('tocActive',{a:'top'});
  if(act){act.classList.add('on');act.setAttribute('aria-current','location');const r=act.getBoundingClientRect(),n=nav.getBoundingClientRect();
   /* keep the active link visible: vertical side list (components page) or horizontal ribbon */
   if(vertical){if(r.top<n.top+8||r.bottom>n.bottom-8)nav.scrollTo({top:act.offsetTop-(n.height-r.height)/2,behavior:'instant'})}
   else if(r.left<n.left+8||r.right>n.right-8)nav.scrollTo({left:act.offsetLeft-(n.width-r.width)/2,behavior:'instant'})}};
 const measure=()=>{measureRaf=0;vertical=getComputedStyle(nav).flexDirection==='column';
  const pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
  off=vertical?Math.max(90,pad+24):Math.max(nav.getBoundingClientRect().bottom,pad)+24;
  const y=scrollY;positions=L.map(([a,el])=>({a,y:el.getBoundingClientRect().top+y})).sort((a,b)=>a.y-b.y);
  docEnd=document.documentElement.scrollHeight;if(!raf)raf=requestAnimationFrame(upd)};
 const queueMeasure=()=>{if(!measureRaf)measureRaf=requestAnimationFrame(measure)};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});
 addEventListener('resize',queueMeasure);S.afterLoad(queueMeasure);
 /* Observe explicit chapter changes instead of every body resize. */
 document.addEventListener('toggle',queueMeasure,true);
 document.addEventListener('studovna:chapter-ready',queueMeasure);
 if(window.ResizeObserver){
  let resizeTimer;
  const ro=new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(queueMeasure,120)});
  for(const [,el] of L)ro.observe(el)
 }
 if(document.fonts)document.fonts.ready.then(queueMeasure);measure();
 /* inside the subject frame the chapter list lives in the frame's side panel */
 const toc=()=>{S.post('toc',{items:(INTRO?[{a:'top',t:'Úvod',req:false}]:[]).concat(L.map(([a])=>({a:decodeURIComponent(a.getAttribute('href').slice(1)),t:a.textContent.trim(),req:a.classList.contains('reql')}))),cur:cur?decodeURIComponent(cur.getAttribute('href').slice(1)):(INTRO?'top':'')})};
 S.onMessage('toc',toc);toc()}}

/* ---------- chapters, position line ---------- */
const R=document.documentElement,SECS=[...document.querySelectorAll('body>section.band[id]')];
const pad=()=>parseFloat(getComputedStyle(R).scrollPaddingTop)||0;
const LINE=()=>pad()+16;/* the reading line: a chapter crossing it is the one being read */
const secAt=y=>{for(const s of SECS)if(s.getBoundingClientRect().bottom>y)return s;return null};
/* heat a chapter (content.js); one above the reading line changes height and would move the text being read –
   keep it in place by hand (browser scroll anchoring does not catch every case and Safari has none) */
const heatKeep=sec=>{if(!S.heat||!sec||sec.dataset.hot)return;
 if(sec.getBoundingClientRect().top>LINE()){S.heat(sec);return}
 const a=secAt(LINE()),t0=a?a.getBoundingClientRect().top:0;S.heat(sec);if(!a)return;
 const fix=()=>{const d=a.getBoundingClientRect().top-t0;if(Math.abs(d)>.5)scrollBy({top:d,behavior:'instant'})};
 fix();S.need('katex').then(fix,fix);requestAnimationFrame(fix);
 /* formulas are typeset in chunks (content.js): correct again once that chapter's math is done */
 document.addEventListener('studovna:chapter-ready',fix,{once:true})};
/* after a smooth jump: chapters heated on the way may have moved the target, so check where it landed and correct
   (not when the reader has started scrolling meanwhile) */
let settleT=null;const userMove=()=>{clearInterval(settleT);settleT=null};
for(const ev of ['wheel','touchstart','keydown','mousedown'])addEventListener(ev,userMove,{passive:true});
const settle=el=>{clearInterval(settleT);let last=-1,n=0;settleT=setInterval(()=>{const y=scrollY;if(y!==last){last=y;n=0;return}if(++n<2)return;userMove();
 const off=el.getBoundingClientRect().top-pad(),end=innerHeight+scrollY>=R.scrollHeight-2;if(Math.abs(off)>3&&!(end&&off>0))el.scrollIntoView({block:'start',behavior:'instant'})},80)};

/* animated jump that aims at where the target is NOW in every frame: chapters heated on the way change heights,
   so a jump to a position computed at the start (native smooth scroll) landed off and then had to correct itself */
let glideId=0;
const glide=el=>{const id=++glideId,y0=scrollY,dest=()=>Math.min(el.getBoundingClientRect().top+scrollY-pad(),R.scrollHeight-innerHeight);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){scrollTo({top:dest(),behavior:'instant'});return}
 const dur=Math.min(700,300+Math.abs(dest()-y0)/60),t0=performance.now(),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const stop=()=>{glideId++};for(const ev of ['wheel','touchstart','keydown','mousedown'])addEventListener(ev,stop,{passive:true,once:true});
 const step=now=>{if(id!==glideId)return;const t=Math.min(1,(now-t0)/dur);scrollTo({top:y0+(dest()-y0)*ease(t),behavior:'instant'});
  if(t<1)requestAnimationFrame(step);else settle(el)};requestAnimationFrame(step)};

/* jump to an anchor: open the details block holding the target and briefly highlight it */
const go=instant=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const el=document.getElementById(id);if(!el)return;
 for(let p=el;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
 if(S.heat)S.heat(el.closest('section.band'));
 const tg=el.tagName==='SECTION'?(el.querySelector('h2')||el):el.tagName==='DETAILS'?el.querySelector('summary'):el;
 if(S.spyLock)S.spyLock();
 const jump=()=>{instant===true?el.scrollIntoView({block:'start',behavior:'instant'}):glide(el);tg.classList.remove('hlx');void tg.offsetWidth;tg.classList.add('hlx')};
 instant===true?jump():setTimeout(jump,80)};
addEventListener('hashchange',()=>go());
/* the address gets the anchor without the browser's own jump to it: its smooth scroll started first and the animated
   jump then took over from a different spot – a small jump back at the start */
S.goto=a=>{if(!a)return;if(location.hash!=='#'+a)try{history.pushState(null,'','#'+a)}catch(e){location.hash=a;return}go()};
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const l=e.target.closest&&e.target.closest('a[href^="#"]');if(!l)return;const id=decodeURIComponent(l.getAttribute('href').slice(1));
 if(!id||!document.getElementById(id))return;e.preventDefault();S.goto(id)});
S.onMessage('goto',d=>S.goto(d.a));
/* links to derivations: \odv{id}{symbol} in a formula or <a class="odv" href="#id"> in text.
   Hover shows where the value comes from, click jumps there (S.goto) and leaves a "back" button to the formula. */
{const doc=document,tip=doc.createElement('div');tip.id='odvTip';tip.setAttribute('role','tooltip');doc.body.appendChild(tip);
 const bk=doc.createElement('button');bk.type='button';bk.id='odvBack';bk.textContent='↩ Zpět k rovnici';bk.hidden=true;doc.body.appendChild(bk);
 let back=null,cur=null,tm=null;
 const src=e=>e&&e.closest?e.closest('[data-odv],a.odv'):null;
 const tid=el=>el.dataset.odv||(el.getAttribute('href')||'').replace(/^#/,'');
 const head=t=>{for(let n=t;n&&n!==doc.body;n=n.previousElementSibling||n.parentElement){if(/^H[23]$/.test(n.tagName))return n.textContent.trim();
   const h=n.querySelector&&n!==t?[...n.querySelectorAll('h2,h3')].pop():null;if(h)return h.textContent.trim()}return ''};
 const prev=t=>(t.dataset.odvText||(t.querySelector('h4')||{}).textContent||t.textContent).replace(/\s+/g,' ').trim().slice(0,160);
 const show=el=>{const t=doc.getElementById(tid(el));if(!t){tip.classList.remove('on');return}cur=el;const c=t.closest('.card,details'),h4=c&&c!==t&&c.querySelector('h4,summary'),h=[head(t),h4&&h4.textContent.trim()].filter(Boolean).join(' › ');
  tip.innerHTML=(h?'<b>Odvozeno v části „'+h.replace(/</g,'&lt;')+'“</b><br>':'<b>Odvozeno jinde v příručce</b><br>')+prev(t).replace(/</g,'&lt;')+'… <i>klikni pro přechod</i>';tip.classList.add('on');
  const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;let x=Math.min(Math.max(8,r.left+r.width/2-tw/2),innerWidth-tw-8),y=r.top-th-8;if(y<8)y=r.bottom+8;tip.style.left=x+'px';tip.style.top=y+'px'};
 const hide=()=>{clearTimeout(tm);cur=null;tip.classList.remove('on')};
 doc.addEventListener('mouseover',e=>{const el=src(e.target);clearTimeout(tm);if(el){if(el!==cur)tm=setTimeout(()=>show(el),120)}else if(cur)hide()});
 doc.addEventListener('click',e=>{const el=src(e.target);if(!el)return;const id=tid(el);if(!doc.getElementById(id))return;e.preventDefault();hide();
  back={y:scrollY,el};bk.hidden=false;S.goto(id)});
 bk.addEventListener('click',()=>{if(!back)return;const {y,el}=back;back=null;bk.hidden=true;scrollTo({top:y,behavior:'instant'});const t=el.closest('.katex-display,.katex,p,li')||el;t.classList.remove('hlx');void t.offsetWidth;t.classList.add('hlx')});
 doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&!bk.hidden){bk.hidden=true;back=null}})}
/* remember the reading position as chapter + distance into it (not pixels: chapters above may not be laid out
   in their final height yet when the page opens) */
let syT=null;addEventListener('scroll',()=>{clearTimeout(syT);syT=setTimeout(()=>{const y=LINE(),s=secAt(y),r=s&&s.getBoundingClientRect();
 S.store.set('scroll',r&&r.top<=y?{s:s.id,d:Math.round(y-r.top)}:Math.round(scrollY))},250)},{passive:true});
/* first screen: heat the chapter being opened (anchor or saved position), put it on screen, heat its neighbours,
   then tell the subject page it may show the guide; the other chapters follow near the screen or when idle */
const near=()=>{const vh=innerHeight;for(const s of SECS){const r=s.getBoundingClientRect();if(r.bottom>-vh*.5&&r.top<vh*1.5)heatKeep(s)}};
/* the position is restored here (chapter + offset); the browser's own restoring of the pixel offset would fight it */
try{history.scrollRestoration='manual'}catch(e){}
let touched=false;for(const ev of ['wheel','touchstart','keydown','mousedown'])addEventListener(ev,()=>{touched=true},{passive:true,once:true});
const start=()=>{const h=decodeURIComponent(location.hash.slice(1)),pos=S.store.get('scroll',0);let place=()=>{};
 if(h&&document.getElementById(h)){go(true);const el=document.getElementById(h);place=()=>el.scrollIntoView({block:'start',behavior:'instant'})}
 else if(pos&&typeof pos==='object'&&document.getElementById(pos.s)){const t=document.getElementById(pos.s);if(S.heat)S.heat(t);
  place=()=>scrollTo({top:t.getBoundingClientRect().top+scrollY-LINE()+(+pos.d||0),behavior:'instant'})}
 else if(+pos>0)place=()=>scrollTo({top:+pos,behavior:'instant'});
 place();if(S.lazy)near();
 /* formulas (KaTeX, async) and web fonts change heights: put the reader back on the same line once they are in,
    unless they have started scrolling */
 const again=()=>{if(!touched)place()};
 /* show the guide only once the chapters on screen have their formulas typeset (KaTeX runs in batches) and the web
    fonts are in – otherwise the first frames flashed raw TeX and the fallback font. Capped, so a slow font never blocks. */
 const hotTex=()=>[...document.querySelectorAll('.tex:not([data-done])')].some(e=>{const r=e.getBoundingClientRect();return r.bottom>-innerHeight&&r.top<2*innerHeight});
 const t1=performance.now(),fontsIn=document.fonts?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,700))]):Promise.resolve();
 const wait=()=>{if(hotTex()&&performance.now()-t1<1500)return requestAnimationFrame(wait);fontsIn.then(()=>{again();requestAnimationFrame(()=>S.post('ready'))})};
 const up=()=>wait();
 if(document.querySelector('.tex:not([data-done])'))S.need('katex').then(up,up);else up();
 if(document.fonts)document.fonts.ready.then(()=>requestAnimationFrame(again));
 /* math is typeset in chunks: put the reader back each time a batch is done, for the first seconds only */
 const t0=Date.now(),ch=()=>{if(Date.now()-t0>6000||touched)return document.removeEventListener('studovna:chapter-ready',ch);again()};
 document.addEventListener('studovna:chapter-ready',ch)};
start();
const idle=f=>'requestIdleCallback' in window?requestIdleCallback(f,{timeout:3000}):setTimeout(f,80);
let allHot;const hotP=new Promise(r=>allHot=r);
if(S.lazy){
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);heatKeep(e.target)}},{rootMargin:'100% 0px'}):null;
 if(io)SECS.forEach(s=>{if(!s.dataset.hot)io.observe(s)});
 const dist=s=>{const r=s.getBoundingClientRect();return r.top>innerHeight?r.top-innerHeight:r.bottom<0?-r.bottom:0};
 const pump=()=>{const c=SECS.filter(s=>!s.dataset.hot);if(!c.length){if(io)io.disconnect();allHot();return}c.sort((a,b)=>dist(a)-dist(b));heatKeep(c[0]);idle(pump)};
 S.afterLoad(()=>setTimeout(()=>idle(pump),150));
 addEventListener('beforeprint',()=>S.heatAll())}
else allHot();
/* skip off-screen chapters (html.cv, see guide.css) – only once every chapter is heated and the fonts are in, so every
   chapter has a remembered real height; a width change re-measures everything once before skipping again */
{let rt=null,lw=innerWidth;
 const on=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>R.classList.add('cv')));
 Promise.all([hotP,document.fonts&&document.fonts.ready||0]).then(()=>setTimeout(on,300));
 addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;R.classList.remove('cv');clearTimeout(rt);rt=setTimeout(on,400)})}
}
