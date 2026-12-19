/* Studovna – glossary: hovering an abbreviation shows a short definition.
   Data: Studovna.glossary (the subject's glossary.js).
   data-mode="auto" – marks the whole page and watches for changes (guide);
   otherwise call Studovna.gloss(element) manually (drill after answering). */
{
const S=Studovna,D=S.glossary||{};
const MODE=(document.currentScript&&document.currentScript.dataset.mode)||'manual';
const st=document.createElement('div');st.id='glTip';st.setAttribute('role','tooltip');st.setAttribute('aria-hidden','true');document.body.appendChild(st);
const SKIP='svg,script,style,pre,code,select,option,input,textarea,canvas,.gl,#glTip,[data-no-gloss],.tex,.katex,.code,.dg,.pl,.sim,.lb'+(MODE==='auto'?',nav,button,h1,h2,h3':'')+(S.lazy?',section.band:not([data-hot])':'');/* cold chapters: done by Studovna.heat */
const keys=Object.keys(D).sort((a,b)=>b.length-a.length);
const escR=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const RX=new RegExp('(?<![\\p{L}\\p{N}_-])('+keys.map(escR).join('|')+')(?![\\p{L}\\p{N}_])','gu');
/* empty glossary: the regex would match the empty string and loop forever */
function run(root){if(!keys.length||!root||root.nodeType!==1||root.closest(SKIP))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>{
  if(n.nodeType===1)return n.matches(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP;
  RX.lastIndex=0;return RX.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
 const list=[];while(w.nextNode())list.push(w.currentNode);
 for(const n of list){const t=n.nodeValue;RX.lastIndex=0;let m,last=0,frag=null;
  while((m=RX.exec(t))){const k=m[1];frag=frag||document.createDocumentFragment();frag.append(t.slice(last,m.index));const s=document.createElement('span');s.className='gl';s.dataset.k=k;s.textContent=k;frag.append(s);last=m.index+k.length}
  if(frag){frag.append(t.slice(last));n.replaceWith(frag)}}}
const tip=document.getElementById('glTip');let cur=null,tmr=null,sy=0;
function show(el){cur=el;sy=scrollY;tip.innerHTML='<b>'+el.dataset.k.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</b> – '+D[el.dataset.k];tip.classList.add('on');
 const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;let x=Math.min(Math.max(8,r.left+r.width/2-tw/2),innerWidth-tw-8),y=r.top-th-8;if(y<8)y=r.bottom+8;tip.style.left=x+'px';tip.style.top=y+'px'}
function hide(){clearTimeout(tmr);cur=null;tip.classList.remove('on')}
/* hover only for a real mouse: on a phone the tap would first fake a hover (delayed show) and then click (toggle) – the two fought
   and the tip sometimes needed several taps. Touch uses the click alone. */
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const g=e.target.closest&&e.target.closest('.gl');clearTimeout(tmr);if(g){if(g!==cur)tmr=setTimeout(()=>show(g),120)}else if(cur)hide()});
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('.gl');if(g){e.stopPropagation();g===cur?hide():show(g)}else if(cur)hide()},true);
/* hide on a real scroll, not on the small shift a tap or the phone's address bar can cause */
addEventListener('scroll',()=>{if(cur&&Math.abs(scrollY-sy)>40)hide()},{passive:true});
S.gloss=run;S.glossHide=hide;
if(MODE==='auto'){
if(S.typeset)S.typeset(document.body);/* wrap math first so the glossary does not touch it */
run(document.body);
/* later changes (outputs of demos, drill questions): only the changed parts are typeset and scanned, not the whole page –
   a full pass over a long guide took tens of ms per update (e.g. when a theme switch redraws all demos) */
let pend=null;const opt={childList:true,subtree:true,characterData:true};
const mo=new MutationObserver(recs=>{
 for(const r of recs){
  const target=r.target.nodeType===1?r.target:r.target.parentElement;
  if(!target||target.closest(SKIP))continue;
  if(r.type==='characterData'){if(r.target.parentElement) (pend=pend||new Set()).add(r.target.parentElement);continue}
  for(const n of r.addedNodes)if(n.nodeType===1&&!n.matches(SKIP))(pend=pend||new Set()).add(n);
  else if(n.nodeType===3&&n.parentElement)(pend=pend||new Set()).add(n.parentElement);
 }
 if(!pend||pend.scheduled)return;
 pend.scheduled=true;
 requestAnimationFrame(()=>{const set=pend;pend=null;mo.disconnect();mo.takeRecords();
  const roots=[...set].filter(e=>e.isConnected&&!e.closest(SKIP));
  const top=roots.filter(e=>!roots.some(o=>o!==e&&o.contains(e)));
  for(const e of top){if(S.typeset)S.typeset(e);run(e)}mo.takeRecords();mo.observe(document.body,opt)
 })});
mo.observe(document.body,opt);
}
}
