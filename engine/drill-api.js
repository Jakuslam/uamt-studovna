/* Studovna – question building blocks for the drill. Loaded before the subject's questions.js.
   See CONTRIBUTING.md, section on drill questions. */
(function(){
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,n)=>shuf(a).slice(0,n);
const uniq=a=>[...new Set(a)];
const fmt=(x,d=1)=>(+x).toFixed(d).replace('.',',');
/* number for a formula (decimal comma without extra space): \( T = ${texn(0.5)} \) */
const texn=(x,d=2)=>String(+(+x).toFixed(d)).replace('.','{,}');
/* plot for a question (engine/plot.js): fig: plotFig('pz', '1', '1 2 5') – kinds: bode, nyquist, step, impulse, pz, rlocus;
   live plot in the course convention (engine/lti.js): fig: ltiFig({kind:'bode', k:2, p:[[-1,0],[0,0]], margins:true}) */
const ltiFig=spec=>`<div data-lti='${JSON.stringify(spec).replace(/'/g,'&#39;')}'></div>`;
/* state portrait (engine/phase.js), static, all equilibria drawn alike: phaseFig({f:['y','-x-0.4*y'], x:[-3,3], y:[-2,2], traj:[[2,1]]}) */
const phaseFig=spec=>`<div data-phase='${JSON.stringify({eq:'plain',...spec}).replace(/'/g,'&#39;')}'></div>`;
const plotFig=(kind,num,den,attrs='')=>`<div class="ctrl" data-plot="${kind}" data-num="${num}" data-den="${den}" ${attrs}></div>`;
/* matrix for a question (KaTeX): mtx([[1,0],[-2,3]]) – every number is centred in its cell; a minus sign is only added in front and does not
   move the number: in a column with a negative number each entry gets an equal invisible \phantom{-} on the right (and the
   non-negative ones also on the left), so the digits stay centred under each other. d = decimals (none = as given).
   Use it inside math: `\\[ M = ${mtx(m)},\\quad F = ${mtx(f)} \\]`; in options `\\(${mtx(m)}\\)`. Non-numbers (strings) are left as they are. */
const mtx=(A,d)=>{const str=x=>typeof x!=='number'?null:(d==null?String(+x):(+x).toFixed(d)).replace('.','{,}'),cols=Math.max(...A.map(r=>r.length));
 const neg=[...Array(cols)].map((_,c)=>A.some(r=>{const t=str(r[c]);return t!==null&&t[0]==='-'}));
 const cell=(x,c)=>{const t=str(x);if(t===null)return x;if(!neg[c])return t;return (t[0]==='-'?t:'\\phantom{-}'+t)+'\\phantom{-}'};
 return '\\begin{bmatrix}'+A.map(r=>r.map(cell).join('&')).join('\\\\')+'\\end{bmatrix}'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* question builders */
/* single: ans may be a list of equally correct answers – one of them is shown each time; o.n = number of wrong ones shown (3) */
const S=(q,ans,wrong,expl,o={})=>{const a=Array.isArray(ans)?pick(ans):ans,al=Array.isArray(ans)?ans:[ans];return {type:'single',q,ans:a,opts:shuf([a,...sample(uniq(wrong).filter(w=>!al.includes(w)),o.n??3)]),expl,...o}};
const SA=(q,ans,all,expl,o={})=>({type:'single',q,ans,opts:o.keep?[...all]:shuf(all),expl,...o});/* show all options */
/* multi: with o.n only n options are shown, drawn from the pools – some correct ones may be left out, so a repeated question
   looks different; o.must = correct options that are always shown, o.minGood = at least this many correct (1), at least one wrong is shown */
const M=(q,good,bad,expl,o={})=>{if(!o.n)return {type:'multi',q,ans:[...good],opts:shuf([...good,...bad]),expl,...o};
 const must=(o.must||[]).filter(x=>good.includes(x)),rest=shuf(good.filter(x=>!must.includes(x))),n=Math.min(o.n,good.length+bad.length);
 const lo=Math.min(good.length,Math.max(must.length,o.minGood??1)),hi=Math.max(lo,Math.min(good.length,n-Math.min(1,bad.length))),k=lo+R(hi-lo+1);
 const g=[...must,...rest.slice(0,k-must.length)],b=sample(bad,n-g.length);return {type:'multi',q,ans:g,opts:shuf([...g,...b]),expl,...o}};
const TF=(st,v,expl,o={})=>({type:'single',q:'Pravda, nebo nepravda?',stmt:st,ans:v?'Pravda':'Nepravda',opts:['Pravda','Nepravda'],keep:true,expl,...o});
const MT=(q,pairs,expl,extra=[],o={})=>({type:'match',q,pairs,rights:shuf(uniq([...pairs.map(p=>p[1]),...extra])),expl,...o});
const OR=(q,items,expl,o={})=>{let st;do{st=shuf(items)}while(items.length>1&&st.every((x,i)=>x===items[i]));return {type:'order',q,items,start:st,expl,...o}};
const NU=(q,val,tol,unit,expl,o={})=>({type:'num',q,val,tol,unit,expl,...o});
/* table to fill in: several related numbers in one question (a calculation point by point, all controller constants at once).
   head = column titles (first one belongs to the row labels), rows = [[label, cell, cell…]], cell = {v, tol} (to fill in) or a string (given) */
const TB=(q,head,rows,expl,o={})=>({type:'table',q,head,rows,expl,...o});
/* drawing (engine/lti.js, Studovna.sketch): the student draws a curve or places points, the check compares the shape with
   the reference within a tolerance band – plain data only (axes, given curves, target points), see the header of lti.js */
const DR=(q,sketch,expl,o={})=>({type:'draw',q,sketch,expl,...o});
/* classify helper: pool [[item,cat]], ask single or match */
function cls(pool,cats,qf,ef,o={}){
 if(Math.random()<(o.pm??.3)){const it=[];const used=new Set();for(const p of shuf(pool)){if(!used.has(p[1])){used.add(p[1]);it.push(p)}if(it.length>=Math.min(4,cats.length))break}
  return MT(o.mq||'Přiřaď ke každé položce správnou kategorii.',it.map(p=>[p[0],p[1]]),ef?it.map(p=>ef(p)).join('<br>'):'',o.extra?cats:[])}
 const p=pick(pool);return cats.length<=5?SA(qf(p[0]),p[1],cats,ef?ef(p):'',{keep:!!o.keep}):S(qf(p[0]),p[1],cats,ef?ef(p):'')}
const tfPool=(pool)=>{const p=pick(pool);return TF(p[0],p[1],p[2]||'')};
const svg=(inner,vb='0 0 120 80',w=200)=>`<svg viewBox="${vb}" width="${w}" role="img" aria-label="obrázek k otázce">${inner}</svg>`;
const G=[],TOP={},SEC={};
/* add(topic, required 0/1, weight, guide anchor, generator) */
const add=(t,req,w,a,f)=>G.push({t,req,w,a,f});
Studovna.drill={R,pick,shuf,sample,uniq,fmt,texn,mtx,plotFig,ltiFig,phaseFig,esc,S,SA,M,TF,MT,OR,NU,TB,DR,cls,tfPool,svg,add,G,TOP,SEC,
 topics:o=>Object.assign(TOP,o),sections:o=>Object.assign(SEC,o)};
})();
