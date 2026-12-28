/* Studovna – drill (engine). Questions come from the subject's questions.js via Studovna.drill. */
{
const {G,TOP,SEC,R,pick,shuf,sample,uniq,fmt,esc}=Studovna.drill;
/* a correct value: at least three significant digits and always as many as the tolerance needs, no zeros at the end
   (3 instead of 3,00; 0,046 instead of 0,05) */
const val=(v,tol=Infinity)=>{let d=v?Math.max(0,Math.min(6,2-Math.floor(Math.log10(Math.abs(v))+1e-9))):0;while(d<6&&Math.abs(+v.toFixed(d)-v)>tol/4)d++;
 const t=fmt(v,d);return (t.includes(',')?t.replace(/0+$/,'').replace(/,$/,''):t).replace('-','−')};
const META=Studovna.meta||{};
const GUIDE='../subjects/'+Studovna.subject+'/guide.html';
document.getElementById('dTitle').textContent=(META.code?META.code+': ':'')+'jedna otázka za druhou';
document.getElementById('dGuide').href=GUIDE;
if((META.status==='wip'||META.status==='empty')&&Studovna.STATUS&&Studovna.STATUS[META.status]){
 const sp=document.createElement('span');sp.className='status-pill '+META.status;sp.textContent=Studovna.STATUS[META.status];
 document.getElementById('dTitle').insertAdjacentElement('afterend',sp);
}

/* ===== LINK TO THE GUIDE ===== */
function guideLink(){if(!cur)return;const g=G[cur.gi],a=g?g.a:cur.t;$('#fb').insertAdjacentHTML('beforeend',`<p data-no-gloss style="margin:.7em 0 0;font-size:14px"><a href="${GUIDE}#${a}" target="_blank" rel="noopener">Výklad v příručce: ${esc(SEC[a]||TOP[cur.t])} →</a></p>`)}

/* ===== ENGINE ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store=Studovna.store;
const saved=store.get('drill',{});
let topics=new Set(saved.topics&&saved.topics.length?saved.topics:Object.keys(TOP)),reqOnly=!!(saved.req??saved.pz);
let st=saved.st||{ok:0,n:0,streak:0,per:{}};
let queue=[],recent=[],hist=[],cur=null,done=false,sel=new Set(),ord=[],sk=null,skRes=null;
const save=()=>store.set('drill',{topics:[...topics],req:reqOnly,st});
const TYP={single:'Vyber jednu',multi:'Vyber více',match:'Přiřaď',order:'Seřaď',num:'Vypočítej',table:'Doplň',draw:'Nakresli'};
if(Studovna.req().none)reqOnly=false;
function eligible(){return G.filter(g=>topics.has(g.t)&&(!reqOnly||g.req))}
function reshuf(q){q=JSON.parse(JSON.stringify(q));if((q.type==='single'&&!q.keep)||q.type==='multi')q.opts=shuf(q.opts);if(q.type==='match')q.rights=shuf(q.rights);if(q.type==='order'){let s;do{s=shuf(q.items)}while(s.every((x,i)=>x===q.items[i]));q.start=s}return q}
/* what the student typed: decimal comma, a typographic minus, a fraction (3/4) and a unit behind the number are fine */
const parseNum=s=>{const m=String(s||'').replace(/[−–]/g,'-').replace(/\s/g,'').replace(/,/g,'.').match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?:\/(\d+\.?\d*))?/i);return m?parseFloat(m[1])/(m[2]?parseFloat(m[2]):1):NaN};
/* a wrong number that is a well-known slip: say which one */
const slip=(v,q)=>{const n=x=>Math.abs(x-q.val)<=q.tol+1e-9,u=q.unit||'';if(!v||!isFinite(v))return '';if(n(-v))return 'Velikost sedí, máš opačné znaménko.';
 if(u==='°'&&n(v*180/Math.PI))return 'Výsledek máš v radiánech, převeď ho na stupně.';if(u!=='°'&&n(v*Math.PI/180))return 'Počítal jsi se stupni; úhel je potřeba převést na radiány.';
 if(u==='dB'&&v>0&&n(20*Math.log10(v)))return 'To je poměr, převeď ho na dB: 20 log.';if(u==='dB'&&n(2*v))return 'U amplitudy je 20 log, ne 10 log.';
 if(q.val&&[10,100,1000,.1,.01,.001].some(k=>n(v*k)))return 'Číslice sedí, zkontroluj řád.';return ''};
function nextQ(){advance();const t=$('#card').getBoundingClientRect().top;if(t<0)$('#card').scrollIntoView({block:'start'})}
function advance(){queue.forEach(x=>x.due--);const qi=queue.findIndex(x=>x.due<=0&&topics.has(x.q.t)&&(!reqOnly||x.q.req));
 if(qi>=0){const it=queue.splice(qi,1)[0];
  /* a repeated question is generated again: same generator, newly drawn options and numbers – to think it through, not to remember the answer */
  let q0=it.q;const g0=G[it.q.gi];if(g0)try{const n=g0.f();n.t=g0.t;n.req=g0.req;n.gi=it.q.gi;q0=n}catch(e){}
  const q={...reshuf(q0),rep:1};hist.push({gi:q.gi,t:q.t,ty:q.type});if(hist.length>10)hist.shift();render(q);return}
 const el=eligible();if(!el.length){topics=new Set(Object.keys(TOP));reqOnly=false;chips();return advance()}
 /* weights from recent history: the same question type or topic right after each other is less likely */
 const multi=new Set(el.map(g=>g.t)).size>1;
 const ws=el.map(g=>{const gi=G.indexOf(g);let w=g.w,d=0;for(let j=hist.length-1,k=1;j>=0;j--,k++){if(hist[j].gi===gi){d=k;break}}
  if(d)w*=d===1?.08:d===2?.2:d<=4?.4:d<=7?.7:1;if(multi){const tl=hist.slice(-3).filter(h=>h.t===g.t).length;w*=[1,.75,.5,.35][tl]}return w});
 const tw=ws.reduce((a,b)=>a+b,0);let q,key,tries=0,g;
 do{let r=Math.random()*tw;g=el[el.length-1];for(let i=0;i<el.length;i++){r-=ws[i];if(r<=0){g=el[i];break}}q=g.f();q.t=g.t;q.req=g.req;q.gi=G.indexOf(g);key=(q.q||'')+(q.stmt||'')+JSON.stringify(q.ans??q.pairs??q.items??q.rows??q.val);tries++}
 while(tries<12&&(recent.includes(key)||(q.type==='num'&&hist.slice(-3).some(h=>h.ty==='num')&&Math.random()<.7)));
 recent.push(key);if(recent.length>25)recent.shift();hist.push({gi:q.gi,t:q.t,ty:q.type});if(hist.length>10)hist.shift();render(q)}
/* typeset math, code and plots (engine/content.js) – always before the glossary */
const TS=r=>{if(Studovna.typeset)Studovna.typeset(r);fit()};
/* a formula wider than the card (phones) is made smaller instead of running out of it */
const fit=()=>{for(const t of $$('#q .tex,#ans .tex,#fb .tex')){const box=t.parentElement.closest('#q,.opt>span:last-child,td,#fb p,#fb');if(!box||t.classList.contains('d')||t.style.fontSize)continue;const w=t.getBoundingClientRect().width,m=box.clientWidth||box.getBoundingClientRect().width;if(w>m+1&&m>60)t.style.fontSize=Math.max(.6,m/w*.98).toFixed(3)+'em'}};
document.addEventListener('studovna:chapter-ready',fit);
function render(q){cur=q;done=false;sel=new Set();sk=null;skRes=null;Studovna.glossHide&&Studovna.glossHide();
 $('#meta').innerHTML=`<span class="t">${esc(TOP[q.t])}</span><span>${TYP[q.type]}</span>${q.req&&!Studovna.req().none?`<span class="p">${esc(Studovna.req().tag)}</span>`:''}${q.rep?'<span class="r">↻ opakování chyby</span>':''}`;
 $('#q').innerHTML=q.stmt?esc(q.stmt):q.q;
 $('#hint').textContent=hintText=q.stmt?'Pravda, nebo nepravda?':{single:'Jedna odpověď je správná.',multi:'Více správných odpovědí – vyber všechny.',match:'Ke každé položce vyber odpovídající možnost (některé možnosti mohou přebývat).',order:'Seřaď šipkami ↑ ↓.',table:'Doplň všechna políčka, Enter skočí na další.',num:`Zadej číslo${q.unit?' v '+q.unit:''}${q.type!=='num'||Number.isInteger(q.val)&&q.tol<=.01?'':`; tolerance ±${q.tol<.1?val(+q.tol.toPrecision(1)):val(+q.tol.toPrecision(2))}`}.`,draw:q.sketch&&q.sketch.mode==='poly'?'Poloha stačí přibližně, zhruba na 5 dB.':q.sketch&&q.sketch.mode==='points'?'Vyznač body do grafu, pak zkontroluj. Tolerance je volná – jde o polohu, ne o přesné číslo.':'Nakresli průběh do grafu, pak zkontroluj. Nejde o přesnost na decibel, ale o tvar a klíčové body.'}[q.type];
 $('#fig').innerHTML=q.fig||'';
 const A=$('#ans');
 if(q.type==='single'||q.type==='multi')A.innerHTML=q.opts.map((o,i)=>`<button type="button" class="opt" data-i="${i}"><span class="k">${i+1}</span><span>${o}</span></button>`).join('');
 if(q.type==='match')A.innerHTML=q.pairs.map((p,i)=>`<div class="mrow" data-i="${i}"><div>${p[0]}</div><div><select id="m${i}" aria-label="Přiřazení ${i+1}"><option value="">— vyber —</option>${q.rights.map((r,j)=>`<option value="${j}">${esc(r)}</option>`).join('')}</select></div></div>`).join('');
 if(q.type==='order'){ord=[...q.start];drawOrd()}
 if(q.type==='draw'){A.innerHTML='<div id="sk"></div>';if(Studovna.sketch)sk=Studovna.sketch($('#sk'),q.sketch)}
 if(q.type==='num')A.innerHTML=`<div class="num"><button type="button" class="pm" data-pm aria-label="Změnit znaménko">±</button><input id="numIn" inputmode="decimal" autocomplete="off" aria-label="Výsledek"><span>${q.unit||''}</span></div>`;
 if(q.type==='table')A.innerHTML=`<div class="tq"><table><thead><tr>${q.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${q.rows.map(r=>`<tr>${r.map((c,i)=>`<td>${c&&typeof c==='object'?`<input class="ti" inputmode="decimal" autocomplete="off" aria-label="${esc(String(r[0]).replace(/<[^>]*>|\\[()]/g,''))}, sloupec ${i+1}"><small></small>`:c}</td>`).join('')}</tr>`).join('')}</tbody></table></div><button type="button" class="pm" data-pm aria-label="Změnit znaménko">±</button>`;
 $('#fb').className='';$('#fb').innerHTML='';buttons();
 TS($('#card'));
 Studovna.post('numeric',{active:q.type==='num'||q.type==='table'});lastIn=null;
 if(q.type==='num'||q.type==='table')setTimeout(()=>$('#numIn,.ti')?.focus({preventScroll:true}),0)}
/* before the answer: check · show · skip (nothing is graded before the student asks for it, whatever the question type); after it: only „Další otázka“ in the same place */
function buttons(){const c=$('#check');c.textContent=done?'Další otázka':'Zkontrolovat';$('#show').hidden=$('#next').hidden=done}
let lastIn=null,hintText='';
$('#ans').addEventListener('focusin',e=>{if(e.target.matches('#numIn,.ti'))lastIn=e.target});
/* cells of a table question in reading order */
const cells=q=>q.rows.flatMap(r=>r.filter(c=>c&&typeof c==='object'));
function drawOrd(){$('#ans').innerHTML=ord.map((x,i)=>`<div class="orow" data-i="${i}"><b>${i+1}.</b><span>${x}</span><button type="button" data-m="-1" aria-label="Posunout nahoru" ${i===0?'disabled':''}>↑</button><button type="button" data-m="1" aria-label="Posunout dolů" ${i===ord.length-1?'disabled':''}>↓</button></div>`).join('')}
$('#ans').addEventListener('click',e=>{if(done)return;const b=e.target.closest('button');if(!b)return;
 if('pm' in b.dataset){const i=lastIn||$('#numIn,.ti');if(i){i.value=/^\s*[-−]/.test(i.value)?i.value.replace(/^\s*[-−]/,''):'-'+i.value;i.focus({preventScroll:true})}return}
 if(cur.type==='order'){const i=+b.closest('.orow').dataset.i,j=i+ +b.dataset.m,R0=$$('#ans .orow').map(r=>r.getBoundingClientRect().top);[ord[i],ord[j]]=[ord[j],ord[i]];drawOrd();
  /* the two rows slide into their new places (FLIP, 100 ms, smooth start and stop) so the swap is easy to follow */
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const rs=$$('#ans .orow');[[j,i],[i,j]].forEach(([to,from])=>{const r=rs[to];if(r&&r.animate)r.animate([{transform:`translateY(${R0[from]-r.getBoundingClientRect().top}px)`},{transform:'none'}],{duration:100,easing:'cubic-bezier(.45,0,.2,1)'})})}const nb=$$('#ans .orow')[j]?.querySelector(`button[data-m="${b.dataset.m}"]`);if(nb&&!nb.disabled)nb.focus();return}
 if(!b.classList.contains('opt'))return;toggle(+b.dataset.i)});
function toggle(i){if(done||i>=cur.opts.length)return;if(cur.type==='single')sel=new Set([i]);else sel.has(i)?sel.delete(i):sel.add(i);$('#hint').textContent=hintText;/* clears „Nejdřív vyber odpověď.“ */$$('#ans .opt').forEach(b=>b.classList.toggle('sel',sel.has(+b.dataset.i)))}
function record(ok){st.n++;if(ok){st.ok++;st.streak++}else{st.streak=0;queue.push({q:cur,due:3+R(4)})}const p=st.per[cur.t]||(st.per[cur.t]={ok:0,n:0});p.n++;if(ok)p.ok++;save();stats()}
function solution(){const q=cur;if(q.type==='table')return 'Správné hodnoty jsou zeleně v tabulce.';if(q.type==='draw')return skRes?skRes.msg:'Správný průběh je v grafu zeleně.';if(q.type==='single')return `Správná odpověď: <b>${q.ans}</b>`;if(q.type==='multi')return `Správné odpovědi: <b>${q.ans.join(' · ')}</b>`;
 if(q.type==='match')return 'Správně: <br>'+q.pairs.map(p=>`${p[0]} → <b>${esc(p[1])}</b>`).join('<br>');if(q.type==='order')return 'Správné pořadí: <b>'+q.items.join(' → ')+'</b>';return `Správný výsledek: <b>${val(q.val,q.tol)}${q.unit?' '+q.unit:''}</b>`}
function mark(reveal){const q=cur;let ok=true;
 if(q.type==='num'||q.type==='table')Studovna.post('numeric',{active:false});
 if(q.type==='single'||q.type==='multi'){const good=new Set(q.opts.map((o,i)=>[o,i]).filter(([o])=>q.type==='single'?o===q.ans:q.ans.includes(o)).map(x=>x[1]));
  $$('#ans .opt').forEach(b=>{const i=+b.dataset.i,s=sel.has(i),g=good.has(i);b.classList.remove('sel');if(s&&g)b.classList.add('ok');else if(s&&!g){b.classList.add('bad');ok=false}else if(!s&&g){b.classList.add(reveal?'ok':'miss');ok=false}})}
 if(q.type==='match')q.pairs.forEach((p,i)=>{const s=$('#m'+i),v=s.value===''?null:q.rights[+s.value],g=v===p[1];if(!g)ok=false;const row=s.closest('.mrow');row.classList.add(g?'ok':'bad');/* the chosen answer becomes plain text (not a greyed-out disabled select), so abbreviations in it get glossary tooltips */
  const pk=document.createElement('span');pk.className='mpick';pk.textContent=v===null?'— nevybráno —':v;s.replaceWith(pk);if(!g)row.lastElementChild.insertAdjacentHTML('beforeend',`<small>→ ${esc(p[1])}</small>`)});
 if(q.type==='order'){$$('#ans .orow').forEach((r,i)=>{const g=ord[i]===q.items[i];if(!g)ok=false;r.classList.add(g?'ok':'bad');r.querySelectorAll('button').forEach(b=>b.disabled=true)})}
 if(q.type==='draw'){if(!sk)return false;if(reveal){sk.reveal();skRes=null;ok=false}else{skRes=sk.grade();ok=skRes.ok}}
 if(q.type==='num'){const inp=$('#numIn'),v=parseNum(inp.value);ok=!isNaN(v)&&Math.abs(v-q.val)<=q.tol+1e-9;inp.closest('.num').classList.add(ok?'ok':'bad');inp.disabled=true}
 if(q.type==='table')cells(q).forEach((c,i)=>{const inp=$$('#ans .ti')[i],v=parseNum(inp.value),g=!isNaN(v)&&Math.abs(v-c.v)<=c.tol+1e-9;if(!g)ok=false;inp.classList.add(g?'ok':'bad');inp.disabled=true;if(!g)inp.nextElementSibling.textContent=val(c.v,c.tol)});
 return ok}
function check(){if(done)return nextQ();const q=cur;
 if((q.type==='single'||q.type==='multi')&&!sel.size){$('#hint').innerHTML='<b style="color:var(--red)">Nejdřív vyber odpověď.</b>';return}
 if(q.type==='table'&&$$('#ans .ti').some(i=>isNaN(parseNum(i.value)))){$('#hint').innerHTML='<b style="color:var(--red)">Doplň všechna políčka, nebo si nech ukázat řešení.</b>';$$('#ans .ti').find(i=>isNaN(parseNum(i.value))).focus();return}
 if(q.type==='num'&&isNaN(parseNum($('#numIn').value))){$('#hint').innerHTML='<b style="color:var(--red)">Zadej číslo.</b>';return}
 if(q.type==='draw'&&sk&&!sk.strokes.length){$('#hint').innerHTML='<b style="color:var(--red)">Nejdřív něco nakresli.</b>';return}
 const ok=mark(false),sl=!ok&&q.type==='num'?slip(parseNum($('#numIn').value),q):'';done=true;record(ok);
 $('#fb').className=ok?'ok':'bad';$('#fb').innerHTML=`<h3>${ok?'Správně.':'Špatně.'}</h3>${sl?`<p style="margin:.2em 0"><b>${sl}</b></p>`:''}${(ok&&q.type!=='num'&&q.type!=='draw')||q.type==='match'?'':'<p style="margin:.2em 0">'+solution()+'</p>'}${q.expl?'<p style="margin:.4em 0 0">'+q.expl+'</p>':''}`;
 finish()}
/* the explanation comes into view and the main button gets the focus, so Enter goes on */
function finish(){buttons();$$('#ans [data-pm]').forEach(b=>b.remove());TS($('#card'));Studovna.gloss&&Studovna.gloss($('#card'));guideLink();$('#check').focus({preventScroll:true});requestAnimationFrame(()=>{const f=$('#fb').getBoundingClientRect(),d=Math.min(f.bottom-innerHeight+10,f.top-90);if(d>0)scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})})}
function reveal(){if(done)return;mark(true);done=true;record(false);$('#fb').className='sh';$('#fb').innerHTML=`<h3>Řešení</h3>${cur.type==='match'?'':'<p style="margin:.2em 0">'+solution()+'</p>'}${cur.expl?'<p style="margin:.4em 0 0">'+cur.expl+'</p>':''}`;finish()}
$('#check').addEventListener('click',check);$('#show').addEventListener('click',reveal);$('#next').addEventListener('click',()=>nextQ());
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&sk&&!done){e.preventDefault();sk.undo();return}if(e.altKey||e.ctrlKey||e.metaKey)return;const tag=e.target.tagName;
 if(e.key==='Enter'){
  if(!done&&e.target.classList.contains('ti')){const a=$$('#ans .ti'),n=a.slice(a.indexOf(e.target)+1).find(i=>!i.value.trim())||a.find(i=>!i.value.trim());if(n&&n!==e.target){e.preventDefault();n.focus();return}}
  if(tag==='BUTTON'&&e.target.id!=='check'&&!e.target.classList.contains('opt'))return;if(tag==='SELECT')return;e.preventDefault();done?nextQ():check();return}
 if(tag==='INPUT'||tag==='SELECT')return;if(/^[1-9]$/.test(e.key)&&cur&&(cur.type==='single'||cur.type==='multi')){toggle(+e.key-1)}});
function stats(){$('#sOk').textContent=st.ok;$('#sN').textContent=st.n;$('#sP').textContent=st.n?Math.round(100*st.ok/st.n)+' %':'–';$('#sStreak').textContent=st.streak;$('#sQ').textContent=queue.length;publish();
 $('#tstat').innerHTML=Object.keys(TOP).map(t=>{const p=st.per[t]||{ok:0,n:0},pc=p.n?p.ok/p.n:0;return `<div class="tb"><span>${esc(TOP[t])}</span><span><i style="width:${pc*100}%;background:${pc<.6?'var(--red)':'var(--sl)'}"></i></span><span>${p.n?Math.round(pc*100)+' %':'–'} (${p.ok}/${p.n})</span></div>`}).join('')+`<p style="font-size:13px;color:var(--mut)">V generátoru je ${G.length} typů otázek; konkrétní položky, čísla a pořadí odpovědí se pokaždé losují.</p>`}
function chips(){$('#chips').innerHTML=`<button type="button" data-c="all">Vše</button>`+Object.entries(TOP).map(([k,v])=>`<button type="button" data-c="${k}" class="${topics.has(k)?'on':''}" aria-pressed="${topics.has(k)}">${esc(v)}</button>`).join('')+(Studovna.req().none?'':`<button type="button" data-c="req" class="req ${reqOnly?'on':''}" aria-pressed="${reqOnly}">${esc(Studovna.req().only)}</button>`);publish()}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pickTopic(b.dataset.c)});
/* topic filter: 'all' | 'req' | topic key; also driven from the frame's side panel */
function pickTopic(c){if(c!=='all'&&c!=='req'&&!TOP[c])return;
 if(c==='all'){topics=new Set(Object.keys(TOP));reqOnly=false}else if(c==='req'){reqOnly=!reqOnly}else{if(topics.size===Object.keys(TOP).length){topics=new Set([c])}else{topics.has(c)?topics.delete(c):topics.add(c);if(!topics.size)topics=new Set(Object.keys(TOP))}}
 save();chips();if(!cur||!topics.has(cur.t)||(reqOnly&&!cur.req)||done)nextQ()}
Studovna.onMessage('topic',d=>pickTopic(String(d.c)));
/* The calculator lives in the outer shell. Only transfer a user-selected result,
   never a solution or a request to grade the current question. */
Studovna.onMessage('calculatorOpen',()=>{
 const question=$('#q');
 if(!question)return;
 const q=question.getBoundingClientRect();
 if(q.bottom>innerHeight||q.top<0)question.scrollIntoView({block:'start'});
});
Studovna.onMessage('calculatorResult',(d,e)=>{
 const input=cur?.type==='table'?(lastIn||$('.ti')):$('#numIn');
 const localFile=location.protocol==='file:'&&e.origin==='null';
 if(!Studovna.inFrame||e.source!==parent||(!localFile&&e.origin!==location.origin)||!Number.isFinite(d.value))return;
 if(done||(cur?.type!=='num'&&cur?.type!=='table')||!input||input.disabled)return;
 input.value=String(Number(d.value.toPrecision(12))).replace('.',',');
 input.dispatchEvent(new Event('input',{bubbles:true}));
 if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
 input.scrollIntoView({block:'nearest'});
});
function publish(){if(!Studovna.inFrame)return;Studovna.post('topics',{all:topics.size===Object.keys(TOP).length,req:reqOnly,items:Object.entries(TOP).map(([k,v])=>{const p=st.per[k]||{ok:0,n:0};return {k,t:v,on:topics.has(k),ok:p.ok,n:p.n}})})}
Studovna.onMessage('topics',publish);
let armed=0;$('#reset').addEventListener('click',()=>{const b=$('#reset');if(!armed){b.textContent='Opravdu vynulovat?';armed=setTimeout(()=>{armed=0;b.textContent='Vynulovat statistiku'},3000);return}clearTimeout(armed);armed=0;b.textContent='Vynulovat statistiku';st={ok:0,n:0,streak:0,per:{}};queue=[];save();stats()});
/* ===== subject frame: remember the question in progress ===== */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="'+GUIDE+'"]');if(!a||!Studovna.inFrame)return;e.preventDefault();Studovna.post('open',{a:(a.getAttribute('href').split('#')[1]||'')})});
function saveSess(){if(!cur)return;store.set('drill-sess',{cur,done,sel:[...sel],ord,queue,recent,hist,num:$('#numIn')?$('#numIn').value:null,tv:$$('#ans .ti').map(i=>i.value),sk:sk?sk.strokes:null,mv:$$('#ans select').map(s=>s.value),fb:done?{c:$('#fb').className,h:$('#fb').innerHTML}:null})}
function restore(){const v=store.get('drill-sess',null);if(!v||!v.cur||!TOP[v.cur.t])return false;
 /* legacy sessions stored the required-flag as pz */
 for(const q of [v.cur,...(v.queue||[]).map(x=>x.q)])if(q&&q.req==null&&q.pz!=null)q.req=q.pz;
 queue=v.queue||[];recent=v.recent||[];hist=v.hist||[];render(v.cur);sel=new Set(v.sel||[]);
 if(cur.type==='order'&&v.ord&&v.ord.length===cur.items.length){ord=v.ord;drawOrd()}
 if(cur.type==='num'&&v.num!=null&&$('#numIn'))$('#numIn').value=v.num;
 if(cur.type==='table')(v.tv||[]).forEach((x,i)=>{const s=$$('#ans .ti')[i];if(s)s.value=x});
 if(cur.type==='draw'&&sk&&v.sk)sk.strokes=v.sk;
 if(cur.type==='match')(v.mv||[]).forEach((x,i)=>{const s=$('#m'+i);if(s)s.value=x});
 $$('#ans .opt').forEach(b=>b.classList.toggle('sel',sel.has(+b.dataset.i)));
 if(v.done&&v.fb){mark(v.fb.c==='sh');done=true;$('#fb').className=v.fb.c;$('#fb').innerHTML=v.fb.h;buttons()}
 return true}
['click','input','change','keyup'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(saveSess,0)));document.addEventListener('pointerup',()=>setTimeout(saveSess,0));
addEventListener('pagehide',saveSess);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveSess()});
Studovna.afterLoad(()=>{TS($('#card'));if(done&&Studovna.gloss)Studovna.gloss($('#card'))});
/* a subject without questions yet: say so instead of looping */
if(!G.length){$('#card').innerHTML='<p style="margin:0;font-size:17px">Otázky do drillu k tomuto předmětu zatím nejsou.</p>';chips();stats()}
else{chips();if(!restore())nextQ();stats();saveSess()}
/* first question is on screen: the subject page may show the drill now (it waits for this, not for every file) */
requestAnimationFrame(()=>Studovna.post('ready'));
window.__drill={G,TOP,R,get cur(){return cur},get sel(){return [...sel].sort((a,b)=>a-b)},get sk(){return sk},show(gi){const g=G[gi];const q=g.f();q.t=g.t;q.req=g.req;q.gi=gi;render(q)}};
}
