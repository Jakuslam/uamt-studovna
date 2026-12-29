/* Studovna – content components shared by all subjects.
   Examples of everything: engine/components.html. Rules: CONTRIBUTING.md → „Konvence obsahu“.

   Studovna.typeset(root)   – walks root and brings content to life: math, code, images,
                              declarative plots (.ctrl[data-plot]), block and timing diagrams.
                              Idempotent – safe to call repeatedly (the drill calls it after every question).
   Studovna.need(name)      – lazily loads a library ('katex' | 'hljs'), returns a Promise.
   Studovna.color(name)     – actual colour of a token (--ink, --c1 …) for <canvas>.
   Studovna.fmt(x, digits)  – number in Czech typography (decimal comma, minus sign).
   Studovna.blocks(el,spec) – block diagram (control loops etc.) as SVG.
   Studovna.wave(el,spec)   – timing diagram of logic signals (PLC, digital circuits).
   Studovna.logic(el,spec)  – logic diagram from gates (sch-and … ANSI, sch-and-iec … IEC) and blocks with pins.
   Studovna.kmap(el,spec)   – Karnaugh map (2–5 variables) with loops.
   Studovna.fsm(el,spec)    – state diagram of a finite state machine (Moore, Mealy).

   Order: content.js must run BEFORE the glossary (glossary.js) – math is first wrapped
   synchronously in <span class="tex"> so the glossary does not touch it. */
(()=>{
const S=window.Studovna,D=document;
const CS=D.currentScript,BASE=((CS&&CS.src)||'').replace(/[^/]*$/,''),IN_BODY=!!(CS&&D.body&&D.body.contains(CS));
S.base=BASE;S.typesetHooks=S.typesetHooks||[];

/* ---------- lazy library loading ---------- */
const jsP={},cssP={};
const js=src=>jsP[src]||(jsP[src]=new Promise((res,rej)=>{const s=D.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('Nepodařilo se načíst '+src));D.head.appendChild(s)}));
const css=href=>cssP[href]||(cssP[href]=new Promise(res=>{const l=D.createElement('link');l.rel='stylesheet';l.href=href;l.onload=l.onerror=res;D.head.appendChild(l)}));
const LIBS={
 katex:()=>Promise.all([css(BASE+'vendor/katex/katex.min.css'),js(BASE+'vendor/katex/katex.min.js')]).then(()=>Promise.all([js(BASE+'vendor/katex/mhchem.min.js'),js(BASE+'vendor/katex/copy-tex.min.js')])),
 hljs:()=>js(BASE+'vendor/highlight/highlight.min.js').then(regLangs)
};
const needP={};
S.need=name=>needP[name]||(needP[name]=LIBS[name]().catch(e=>{console.warn(e.message);delete needP[name];throw e}));

/* ---------- colours for canvas ---------- */
let probe=null,cCache={};
S.color=name=>{if(cCache[name])return cCache[name];
 if(!probe){probe=D.createElement('span');probe.style.cssText='position:absolute;width:0;height:0;overflow:hidden;visibility:hidden';(D.body||D.documentElement).appendChild(probe)}
 probe.style.color=name.startsWith('#')||name.startsWith('rgb')?name:'var(--'+name+')';return cCache[name]=getComputedStyle(probe).color};
D.addEventListener('studovna:theme',()=>{cCache={}});
D.addEventListener('studovna:palette',()=>{cCache={}});

/* ---------- numbers in Czech format ---------- */
/* Stable numbers for live results: always d decimals, Czech comma, true minus, never "−0".
   o.sign:true → explicit "+" for positive values (for quantities that are naturally ±, e.g. an error or an angle);
   o.w → pad to at least w characters with figure spaces, so the text after the number does not move.
   Thousands are grouped only from 10 000, with a figure space (as wide as a digit), so padding stays exact. */
S.num=(v,d=2,o={})=>{if(typeof v!=='number'||!isFinite(v))return S.fmt(v);let r=+v.toFixed(d);if(Object.is(r,-0)||r===0)r=0;
 let s=Math.abs(r).toFixed(d).replace('.',',');const [ip,fp]=s.split(',');s=(ip.length>4?ip.replace(/\B(?=(\d{3})+(?!\d))/g,'\u2007'):ip)+(fp!=null?','+fp:'');s=(r<0?'−':o.sign&&r>0?'+':o.sign?'\u2007':'')+s;
 return o.w&&s.length<o.w?'\u2007'.repeat(o.w-s.length)+s:s};
/* The same number as a value chip for result lines (HTML; assign with innerHTML): every number that changes with a control
   is shown this way, so the eye finds it and it stays at the same place. Never inside canvas/SVG text. */
S.nv=(v,d=2,o={})=>{const t=S.num(v,d,o);return `<b class="nv" style="min-width:${t.length}ch">${t}</b>`};
/* the box is at least as wide as its characters (in ch, right-aligned): even if a font draws some glyph narrower, the words around stay put */
S.nvNone=(w=4)=>`<b class="nv" style="min-width:${w}ch">\u2012</b>`;
/* Verdict chip: green when ok, red when not, amber for a limit case (ok = null). Every "stabilní / nestabilní" that depends on a control uses it. */
S.verdict=(ok,t)=>`<b class="nv siso-st ${ok==null?'mid':ok?'ok':'bad'}">${t||(ok==null?'na mezi stability':ok?'stabilní':'nestabilní')}</b>`;
/* Live results ([aria-live]) only grow: their height is kept at the largest seen until the width changes,
   so a line that wraps differently does not make the page below jump. */
(()=>{if(typeof MutationObserver==='undefined')return;
 const pending=new Set();let frame=0;
 const flush=()=>{frame=0;
  const sizes=[...pending].filter(el=>el.isConnected&&el.id!=='toast').map(el=>[el,el.offsetHeight]);pending.clear();
  for(const [el,h] of sizes)if(h<=160&&h>(+el.dataset.mh||0)){el.dataset.mh=h;el.style.minHeight=h+'px'}
 };
 const queue=el=>{if(!el||el.id==='toast')return;pending.add(el);if(!frame)frame=requestAnimationFrame(flush)};
 new MutationObserver(ms=>{for(const m of ms){const t=m.target.nodeType===1?m.target:m.target.parentElement;
  if(t)queue(t.closest('[aria-live]'))}}).observe(document.documentElement,{subtree:true,childList:true,characterData:true});
 let w=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-w)<4)return;w=innerWidth;
  const els=[...document.querySelectorAll('[aria-live][data-mh]')];
  for(const el of els){el.style.minHeight='';el.dataset.mh=0;queue(el)}
 })
})();
S.fmt=(v,dig=3)=>{if(typeof v!=='number'||isNaN(v))return '–';if(!isFinite(v))return (v<0?'−':'')+'∞';
 const a=Math.abs(v);let s;
 if(a!==0&&(a>=1e6||a<1e-3)){const e=Math.floor(Math.log10(a));let m=+(v/10**e).toPrecision(dig);s=String(m).replace('.',',')+' · 10^'+e}
 else s=String(+v.toPrecision(dig)).replace('.',',');
 return s.replace(/^-/,'−').replace(/\^-/,'^−')};

/* ---------- math (KaTeX) ----------
   In text:  \( … \) inline,  \[ … \] or $$ … $$ on a line of its own.
   Elements: <span class="tex">x^2</span>, <div class="tex d">…</div> (d = display).
   Macros:   shared ones below + Studovna.meta.texMacros from the subject's subject.js. */
/* \odv{id}{symbol}: a symbol derived elsewhere – dotted, hover shows where it comes from, click jumps there (with a way back).
   Only these two KaTeX commands are trusted; nothing else in a formula can add HTML. */
S.texTrust=c=>c.command==='\\htmlData'||c.command==='\\htmlClass';
S.texMacros={'\\odv':'\\htmlClass{odv}{\\htmlData{odv=#1}{#2}}',
 '\\R':'\\mathbb{R}','\\C':'\\mathbb{C}','\\N':'\\mathbb{N}','\\Z':'\\mathbb{Z}',
 '\\e':'\\mathrm{e}','\\j':'\\mathrm{j}','\\dd':'\\mathrm{d}','\\diff':'\\,\\mathrm{d}',
 '\\Lap':'\\mathcal{L}','\\Ztr':'\\mathcal{Z}','\\Fou':'\\mathcal{F}',
 '\\tg':'\\operatorname{tg}','\\cotg':'\\operatorname{cotg}','\\arctg':'\\operatorname{arctg}','\\sgn':'\\operatorname{sgn}',
 '\\vb':'\\boldsymbol{#1}','\\mat':'\\mathbf{#1}','\\T':'^{\\mathsf{T}}',
 '\\unit':'\\,\\mathrm{#1}','\\abs':'\\left|#1\\right|','\\norm':'\\left\\lVert#1\\right\\rVert',
 '\\dB':'\\,\\mathrm{dB}'
};
const NOTEX='script,style,textarea,pre,code,select,option,svg,.tex,.katex,[data-no-tex],kbd';
const OPEN=[['\\(','\\)',false],['\\[','\\]',true],['$$','$$',true]];
function wrapMath(root){
 if(!root||!/\\\(|\\\[|\$\$/.test(root.textContent||''))return;
 const w=D.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest(NOTEX))return NodeFilter.FILTER_REJECT;return /\\\(|\\\[|\$\$/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 for(const n of nodes){const t=n.nodeValue,frag=D.createDocumentFragment();let i=0,last=0,hit=false;
  while(i<t.length){let best=null;for(const o of OPEN){const k=t.indexOf(o[0],i);if(k>=0&&(!best||k<best[0]))best=[k,o]}
   if(!best)break;const [k,[op,cl,disp]]=best,e=t.indexOf(cl,k+op.length);if(e<0)break;
   if(k>last)frag.appendChild(D.createTextNode(t.slice(last,k)));
   const sp=D.createElement('span');sp.className='tex'+(disp?' d':'');sp.textContent=t.slice(k+op.length,e);frag.appendChild(sp);
   last=i=e+cl.length;hit=true}
  if(!hit)continue;if(last<t.length)frag.appendChild(D.createTextNode(t.slice(last)));n.parentNode.replaceChild(frag,n)}
}
/* One formula. The HTML is cached: live results are rewritten on every slider move with mostly the same formulas. */
const mathCache=new Map();
function mathOne(el){const d=el.classList.contains('d'),t=el.dataset.tex,k=(d?'D':'I')+t;let h=mathCache.get(k);
 if(h==null){try{h=katex.renderToString(t,{displayMode:d,throwOnError:false,strict:'ignore',macros:Object.assign({},S.texMacros,(S.meta&&S.meta.texMacros)||{}),trust:S.texTrust})}catch(e){h=''}
  if(mathCache.size>3000)mathCache.clear();mathCache.set(k,h)}
 if(h)el.innerHTML=h;else el.textContent=t;
 /* a full stop or comma right after an inline formula must not start the next line: it moves into the last unbreakable piece */
 const nx=!d&&h&&el.nextSibling,pm=nx&&nx.nodeType===3&&nx.nodeValue.match(/^[.,;:!?)]+/),bs=pm&&el.querySelectorAll('.katex-html>.katex-base');
 if(bs&&bs.length){const s=D.createElement('span');s.className='tex-p';s.textContent=pm[0];bs[bs.length-1].append(s);nx.nodeValue=nx.nodeValue.slice(pm[0].length)}
 el.dataset.done='1';const err=el.querySelector('.katex-error');if(err){el.classList.add('tex-err');console.warn('Chyba v matematice:',t,err.title)}}
/* Yield between formulas so the browser can paint and handle input. */
const mathQueue=new Set();let mathScheduled=false,mathReady=false;
const scheduleMath=()=>setTimeout(flushMath,0);
function flushMath(){
 const start=performance.now();
 while(mathQueue.size){
  const el=mathQueue.values().next().value;mathQueue.delete(el);
  if(el.isConnected&&!el.dataset.done){
   mathOne(el);
  }
  if(performance.now()-start>4)break;
 }
 if(mathQueue.size)scheduleMath();
 else{mathScheduled=false;D.dispatchEvent(new Event('studovna:chapter-ready'))}
}
function renderMath(root){
 const els=[...root.querySelectorAll('.tex:not([data-done])')];if(root.matches&&root.matches('.tex:not([data-done])'))els.push(root);
 if(!els.length){if(root.querySelector&&root.querySelector('.katex'))S.need('katex').catch(()=>{});return}
 for(const el of els)if(!el.dataset.tex)el.dataset.tex=el.textContent;
 /* a few formulas in a live result: typeset in the same task, so the raw LaTeX is never painted while dragging */
 if(mathReady&&els.length<=24&&!(root.matches&&root.matches('section,body'))){for(const el of els)mathOne(el);return}
 S.need('katex').then(()=>{mathReady=true;
  for(const el of els)if(!el.dataset.done)mathQueue.add(el);
  if(!mathScheduled&&mathQueue.size){mathScheduled=true;scheduleMath()}
 }).catch(()=>{for(const el of els)el.classList.add('tex-raw')});
}

/* ---------- code (highlight.js) ----------
   <pre><code class="language-python" data-file="regulator.py">…</code></pre>
   Languages: c, cpp, csharp, python, matlab, st (IEC 61131-3), vhdl, verilog, bash, json, …
   Without a language-… class the language is not guessed (plaintext). */
const LANG={c:'C',cpp:'C++',csharp:'C#',cs:'C#',python:'Python',py:'Python',matlab:'MATLAB',m:'MATLAB',scilab:'Scilab',julia:'Julia',
 st:'ST (IEC 61131-3)',iecst:'ST (IEC 61131-3)',scl:'SCL',vhdl:'VHDL',verilog:'Verilog',arduino:'Arduino',armasm:'ARM asm',x86asm:'x86 asm',
 bash:'Bash',shell:'Shell',json:'JSON',yaml:'YAML',xml:'XML',sql:'SQL',javascript:'JavaScript',js:'JavaScript',java:'Java',rust:'Rust',latex:'LaTeX',cmake:'CMake',plaintext:'Text',text:'Text'};
function regLangs(){const h=window.hljs;if(!h||h.getLanguage('st'))return;
 h.registerLanguage('st',x=>({name:'Structured Text',aliases:['iecst','scl'],case_insensitive:true,
  keywords:{keyword:'IF THEN ELSIF ELSE END_IF CASE OF END_CASE FOR TO BY DO END_FOR WHILE END_WHILE REPEAT UNTIL END_REPEAT EXIT RETURN CONTINUE PROGRAM END_PROGRAM FUNCTION END_FUNCTION FUNCTION_BLOCK END_FUNCTION_BLOCK METHOD END_METHOD VAR VAR_INPUT VAR_OUTPUT VAR_IN_OUT VAR_GLOBAL VAR_TEMP VAR_STAT VAR_EXTERNAL CONSTANT RETAIN PERSISTENT END_VAR AT TYPE END_TYPE STRUCT END_STRUCT ARRAY',
   literal:'TRUE FALSE',type:'BOOL BYTE WORD DWORD LWORD SINT INT DINT LINT USINT UINT UDINT ULINT REAL LREAL TIME LTIME DATE TOD DT STRING WSTRING',
   built_in:'AND OR XOR NOT MOD TON TOF TP CTU CTD CTUD R_TRIG F_TRIG SR RS ABS SQRT SIN COS TAN ASIN ACOS ATAN EXP LN LOG MIN MAX LIMIT SEL MUX MOVE'},
  contains:[x.COMMENT('\\(\\*','\\*\\)'),x.C_LINE_COMMENT_MODE,x.C_BLOCK_COMMENT_MODE,x.APOS_STRING_MODE,x.QUOTE_STRING_MODE,
   {className:'variable',begin:/%[IQM][XBWDL]?\d+(?:\.\d+)?/},
   {className:'number',begin:/\b(?:T|TIME|LT)#[\w.]+|\b\d+#[0-9A-Fa-f_]+|\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b/},
   {className:'operator',begin:/:=|=>|<>|>=|<=/}]}))}
function code(root){
 const els=[...root.querySelectorAll('pre>code:not([data-done])')];if(!els.length)return;
 let todo=[];
 for(const c of els){c.dataset.done='1';const pre=c.parentElement;
  const m=(c.className.match(/language-([\w+#-]+)/)||[])[1]||'plaintext';
  if(!pre.parentElement.classList.contains('code')){const box=D.createElement('div');box.className='code';box.setAttribute('data-no-gloss','');
   const bar=D.createElement('div');bar.className='code-bar';
   bar.innerHTML=`<span class="code-lang">${LANG[m]||m}</span>${c.dataset.file?`<span class="code-file">${c.dataset.file.replace(/[<>&"]/g,'')}</span>`:''}<button type="button" class="code-copy">Kopírovat</button>`;
   pre.replaceWith(box);box.append(bar,pre)}
  if(m!=='plaintext'&&m!=='text')todo.push([c,m])}
 if(todo.length)S.need('hljs').then(()=>{for(const [c,m] of todo){if(hljs.getLanguage(m)){c.classList.add('language-'+m);hljs.highlightElement(c)}else console.warn('Neznámý jazyk kódu:',m)}}).catch(()=>{});
}
D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.code-copy');if(!b)return;
 const t=b.closest('.code').querySelector('pre code').textContent;
 const ok=()=>{b.textContent='Zkopírováno';setTimeout(()=>b.textContent='Kopírovat',1400)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,()=>{});
 else{const a=D.createElement('textarea');a.value=t;D.body.appendChild(a);a.select();try{D.execCommand('copy');ok()}catch(_){}a.remove()}});

/* ---------- images ---------- */
let lb=null;
function figs(root){for(const img of root.querySelectorAll('figure.fig img:not([data-done])')){img.dataset.done='1';
 if(/\/guide\.html$/.test(location.pathname))img.loading='eager';
 else if(!img.hasAttribute('loading'))img.loading='lazy';img.decoding='async';
 if(!img.hasAttribute('alt'))console.warn('Obrázek bez alt:',img.getAttribute('src'));
 if(!img.closest('.nozoom')){img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Zvětšit: '+(img.alt||'obrázek'))}}}
function zoom(img){if(!lb){lb=D.createElement('dialog');lb.className='lb';lb.innerHTML='<button type="button" class="lb-x" aria-label="Zavřít">×</button><img alt=""><p></p>';D.body.appendChild(lb);
 lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.lb-x')||e.target.tagName==='IMG')lb.close()})}
 const f=img.closest('figure'),cap=f&&f.querySelector('figcaption');const im=lb.querySelector('img');im.src=img.currentSrc||img.src;im.alt=img.alt;
 lb.querySelector('p').innerHTML=cap?cap.innerHTML:'';lb.classList.toggle('paper',!!(f&&f.classList.contains('paper')));lb.classList.toggle('inv',!!(f&&f.classList.contains('inv')));lb.showModal()}
D.addEventListener('click',e=>{const i=e.target.closest&&e.target.closest('figure.fig img');if(i&&!i.closest('.nozoom'))zoom(i)});
D.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('figure.fig img[role=button]')){e.preventDefault();zoom(e.target)}});

/* ---------- SVG helpers ---------- */
const NS='http://www.w3.org/2000/svg';
const el=(n,a,p)=>{const e=D.createElementNS(NS,n);for(const k in a||{})if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
/* text with simple notation: F_R(p), x^2, \omega_n, K_{p} */
const GREEK={alpha:'α',beta:'β',gamma:'γ',delta:'δ',Delta:'Δ',epsilon:'ε',zeta:'ζ',eta:'η',theta:'θ',lambda:'λ',mu:'μ',xi:'ξ',pi:'π',rho:'ρ',sigma:'σ',Sigma:'Σ',tau:'τ',phi:'φ',varphi:'φ',psi:'ψ',omega:'ω',Omega:'Ω'};
function stext(parent,str,attrs){const t=el('text',attrs,parent);str=String(str).replace(/\\([A-Za-z]+)/g,(m,g)=>GREEK[g]||m);
 /* recursive, so an index inside an exponent works too: e^{-\tau p}, \omega_n^2 */
 const put=(host,s)=>{let i=0;while(i<s.length){const c=s[i];
   if((c==='_'||c==='^')&&i+1<s.length){let v,j;if(s[i+1]==='{'){let d=1;j=i+2;while(j<s.length&&d){if(s[j]==='{')d++;else if(s[j]==='}')d--;j++}v=s.slice(i+2,j-1)}else{v=s[i+1];j=i+2}
    put(el('tspan',{'baseline-shift':c==='_'?'sub':'super','font-size':'72%'},host),v);i=j;continue}
   let j=i;while(j<s.length&&s[j]!=='_'&&s[j]!=='^')j++;if(j===i)j++;const ts=el('tspan',{},host);ts.textContent=s.slice(i,j);i=j}};
 put(t,str);return t}
S.svg={el,text:stext};

/* ---------- block diagram ----------
   Studovna.blocks(el,{w:640,h:220,
     nodes:{w:{x:30,y:90,t:'io',label:'w(t)'}, s:{x:110,y:90,t:'sum'}, R:{x:230,y:90,label:'F_R(p)'},
            S:{x:400,y:90,label:'F_S(p)'}, b:{x:520,y:90,t:'pt'}, y:{x:610,y:90,t:'io',label:'y(t)',side:'right'}},
     edges:[['w','s',{sign:'+'}],['s','R',{label:'e'}],['R','S',{label:'u'}],['S','b'],['b','y'],
            ['b','s',{via:[[520,170],[110,170]],sign:'−'}]]})
   t: 'blk' (default, optional w/h) | 'sum' | 'pt' (branch point) | 'io' (input/output without a box)
      Simulink-like blocks (label = caption above the block):
      'int' integrator 1/p | 'der' derivative p | 'tf' transfer function (num, den) | 'gain' gain in a box like the lectures (k)
      'sat' saturation | 'dz' dead zone | 'relay' relay with hysteresis | 'step' step source | 'const' constant (text)
      'scope' scope | 'mul' product | 'delay' transport delay (text, default e^{-τp}) | 'zoh' zero-order hold
      'adc' A/D converter | 'dac' D/A converter
   hot:true on a node or an edge ({hot:true}) draws it in the accent colour – the branch the text is about.
   label, num, den, text may contain _ and ^ (F_R(p)) and Greek letters (\omega).
   Look (as in the FEKT lectures): every plain block of one diagram has the same size; a subtracted input of a summing
   junction is a black sector of the ⊗ on its side, an added one has no mark (signs:'text' puts +/− beside the arrows);
   signal names sit above the line, the input / output names above their stubs (io pos:'side' puts them beside). */
S.blocks=(host,spec)=>{
 const W=spec.w||640,H=spec.h||220,N=spec.nodes||{};host.classList.add('dg-host');
 const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'dg blocks',role:'img','aria-label':spec.alt||'Blokové schéma'});
 host.replaceChildren(svg);const id='ar'+Math.random().toString(36).slice(2,8);
 const defs=el('defs',{},svg),mk=el('marker',{id,viewBox:'0 0 10 10',refX:9.5,refY:5,markerWidth:9,markerHeight:9,orient:'auto-start-reverse'},defs);el('path',{d:'M0,1 L10,5 L0,9 L2.6,5 z',class:'dg-arrow'},mk);
 const mh=mk.cloneNode(true);mh.id=id+'h';for(const k of ['markerWidth','markerHeight'])mh.setAttribute(k,6.6);/* the thicker line would scale the arrowhead up */mh.firstChild.setAttribute('class','dg-arrow hot');defs.appendChild(mh);
 const tl=v=>String(v==null?'':v).replace(/\\[A-Za-z]+/g,'x').replace(/[_^{}]/g,'').length;
 const ICON={sat:'M-14,9H-6L6,-9H14',dz:'M-14,9L-5,0H5L14,-9',relay:'M-14,8H4V-8M-4,8V-8H14',step:'M-13,9H-2V-9H13',zoh:'M-14,9H-7V3H0V-3H7V-9H14',scope:'M-12,-9H12V9H-12ZM-9,4L-4,-3L1,2L5,-5L9,0'};
 /* sizes: one standard block (52×44) for everything short – integrator, derivative, gain, icons, constant, product –
    and a block grows only when its text needs it. Text is measured in the page (fallback: estimate), so a letter
    with an index (K_p, T_d) always fits inside. */
 const meas=str=>{const t=stext(svg,str,{class:'dg-txt',x:0,y:-999});let w=0;try{w=t.getBBox().width}catch(e){}t.remove();return w>0?w:tl(str)*9};
 const MW={},mw=(k,str)=>MW[k]!=null?MW[k]:(MW[k]=meas(str));
 const BW=52,BH=44,txt=(n,t)=>t==='der'?(n.text||'p'):t==='mul'?'×':t==='delay'?(n.text||'e^{-\\tau p}'):t==='const'?(n.text!=null?n.text:'1'):t==='gain'?(n.k!=null?n.k:'K'):'';
 /* plain blocks: one common size for the whole diagram (the widest text decides) – a row of equal boxes reads calmer */
 let BLK=0;const blkW=()=>BLK||(BLK=Math.max(76,...Object.entries(N).filter(([,n])=>(n.t||'blk')==='blk'&&!n.w).map(([k,n])=>mw(k,n.label!=null?n.label:k)+28)));
 const box=n=>{const t=n.t||'blk',k=n.id;if(t==='sum')return {r:13};if(t==='pt'||t==='io')return {r:0};let w=BW,h=BH;
  if(t==='blk'){w=blkW();h=48}
  else if(t==='int'||t==='tf'){const a=mw(k+'n',n.num!=null?n.num:'1'),c=mw(k+'d',n.den||'p');w=Math.max(t==='tf'?60:BW,Math.max(a,c)+24);h=t==='tf'?56:52}
  else if(txt(n,t))w=Math.max(BW,mw(k,txt(n,t))+22);
  return {w:n.w||w,h:n.h||h}};
 for(const [k,n] of Object.entries(N))n.id=n.id||k;
 const clip=(n,px,py)=>{const b=box(n),dx=px-n.x,dy=py-n.y;if(!dx&&!dy)return [n.x,n.y];
  if(b.r!=null){const L=Math.hypot(dx,dy);return [n.x+dx/L*b.r,n.y+dy/L*b.r]}
  const sx=dx?(b.w/2)/Math.abs(dx):1e9,sy=dy?(b.h/2)/Math.abs(dy):1e9,s=Math.min(sx,sy);return [n.x+dx*s,n.y+dy*s]};
 const sect=[];
 for(const [a,b,o={}] of spec.edges||[]){const A=N[a],B=N[b];if(!A||!B){console.warn('blocks: neznámý uzel',a,b);continue}
  const via=o.via||[];const p0=clip(A,...(via[0]||[B.x,B.y])),p1=clip(B,...(via.length?via[via.length-1]:[A.x,A.y]));
  const pts=[p0,...via,p1];el('polyline',{points:pts.map(p=>p.join(',')).join(' '),class:'dg-wire'+(o.dash?' dash':'')+(o.hot?' hot':''),'marker-end':B.t==='pt'?null:`url(#${id}${o.hot?'h':''})`},svg);
  if(o.label){let bi=0,bl=-1;for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);if(l>bl){bl=l;bi=i}}
   const [x1,y1]=pts[bi],[x2,y2]=pts[bi+1],hor=Math.abs(y2-y1)<Math.abs(x2-x1);
   stext(svg,o.label,{x:(x1+x2)/2+(hor?0:12),y:(y1+y2)/2+(hor?-14:5),class:'dg-lbl','text-anchor':hor?'middle':'start'})}
  if(o.sign&&B.t==='sum'){const q=pts[pts.length-2],dx=q[0]-B.x,dy=q[1]-B.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,r=13,neg=/^[-−]/.test(o.sign);
   if(spec.signs==='text'){/* sign beside the arrowhead, never on it: above a horizontal input, right of a vertical one */
    const hor=Math.abs(ux)>=Math.abs(uy);el('text',{x:hor?B.x+ux*(r+9):B.x+11,y:hor?B.y-9:B.y+uy*(r+9)+5,class:'dg-sign','text-anchor':'middle'},svg).textContent=o.sign.replace('-','−')}
   else if(neg){/* black sector of the ⊗ between the two diagonals on the side the subtracted signal comes from */
    const a=Math.atan2(uy,ux),p=t=>[B.x+r*Math.cos(t),B.y+r*Math.sin(t)],[ax,ay]=p(a-Math.PI/4),[bx,by]=p(a+Math.PI/4);
    sect.push(`M${B.x},${B.y}L${ax},${ay}A${r},${r} 0 0 1 ${bx},${by}Z`)}}}
 for(const [k,n] of Object.entries(N)){const t=n.t||'blk',b=box(n);
  if(t==='blk'){el('rect',{x:n.x-b.w/2,y:n.y-b.h/2,width:b.w,height:b.h,rx:2,class:'dg-blk'+(n.hot?' hot':'')},svg);stext(svg,n.label!=null?n.label:k,{x:n.x,y:n.y+6,class:'dg-txt','text-anchor':'middle'})}
  else if(t!=='sum'&&t!=='pt'&&t!=='io'){el('rect',{x:n.x-b.w/2,y:n.y-b.h/2,width:b.w,height:b.h,rx:3,class:'dg-blk'+(n.hot?' hot':'')},svg);
   const fr=(num,den)=>{stext(svg,num,{x:n.x,y:n.y-8,class:'dg-txt','text-anchor':'middle'});el('path',{d:`M${n.x-b.w/2+7},${n.y+1}H${n.x+b.w/2-7}`,class:'dg-wire thin'},svg);stext(svg,den,{x:n.x,y:n.y+19,class:'dg-txt','text-anchor':'middle'})};
   if(t==='int')fr(n.num||'1',n.den||'p');else if(t==='tf')fr(n.num!=null?n.num:'1',n.den||'p');
   else if(t==='der'||t==='const'||t==='delay'||t==='mul'||t==='gain')stext(svg,txt(n,t),{x:n.x,y:n.y+6,class:'dg-txt','text-anchor':'middle'});
   else if(t==='adc'||t==='dac'){el('path',{d:`M${n.x-b.w/2},${n.y+b.h/2}L${n.x+b.w/2},${n.y-b.h/2}`,class:'dg-wire thin'},svg);
    [...(t==='adc'?'AD':'DA')].forEach((s,i)=>stext(svg,s,{x:n.x+(i?1:-1)*b.w*.27,y:n.y+(i?1:-1)*b.h*.2+6,class:'dg-txt','text-anchor':'middle'}))}
   else if(ICON[t]){if(t!=='scope'&&t!=='step'&&t!=='zoh')el('path',{d:'M-15,0H15M0,-12V12',class:'dg-grid',transform:`translate(${n.x},${n.y})`},svg);el('path',{d:ICON[t],class:'dg-wire',transform:`translate(${n.x},${n.y})`},svg)}}
  else if(t==='sum'){el('circle',{cx:n.x,cy:n.y,r:b.r,class:'dg-blk'},svg);for(const d of sect.filter(d=>d.startsWith(`M${n.x},${n.y}L`)))el('path',{d,class:'dg-neg'},svg);const d=b.r*.7071;el('path',{d:`M${n.x-d},${n.y-d}L${n.x+d},${n.y+d}M${n.x+d},${n.y-d}L${n.x-d},${n.y+d}`,class:'dg-wire thin'},svg)}
  else if(t==='pt')el('circle',{cx:n.x,cy:n.y,r:3.5,class:'dg-dot'},svg);
  if(t==='io'&&n.label!=null){const r=n.side==='right';
   if(n.pos==='side')stext(svg,n.label,{x:n.x+(r?6:-6),y:n.y+5,class:'dg-txt','text-anchor':r?'start':'end'});
   else{/* a vertical stub (input from above or below): name beside its end instead of above it */
    const e=(spec.edges||[]).find(e=>e[0]===k||e[1]===k),o=e&&N[e[0]===k?e[1]:e[0]],v=o&&Math.abs(o.y-n.y)>Math.abs(o.x-n.x);
    if(v)stext(svg,n.label,{x:n.x+8,y:n.y+(o.y>n.y?12:-2),class:'dg-txt','text-anchor':'start'});
    else stext(svg,n.label,{x:n.x+(r?-2:2),y:n.y-13,class:'dg-txt','text-anchor':r?'end':'start'})}}
  else if(t!=='blk'&&n.label)stext(svg,n.label,{x:n.x,y:(b.r!=null?n.y-b.r:n.y-b.h/2)-7,class:'dg-lbl','text-anchor':'middle'})}
 return svg};

/* ---------- timing diagram ----------
   Studovna.wave(el,{tick:'t [s]', signals:[{name:'START',d:'0111000011'},{name:'Q',d:'0011111000',c:2},
                                          {name:'CV',d:'=.=..=....',data:['0','1','2']}]})
   characters: 0 / 1 level, x unknown, z high impedance, = new bus value (labels in data), . continues the previous one,
   p one clock period per cell (high, then low), n the same inverted, space = nothing yet (a live trace that is still filling).
   marks:[{at:4, label:'t_{su}', c:2}] = dashed vertical lines across all signals (at = cell boundary, may be fractional). */
S.wave=(host,spec)=>{const sig=spec.signals||[],n=Math.max(...sig.map(s=>s.d.length),1),cw=spec.cell||34,lw=spec.labelW||90,rh=34,mk=spec.marks||[],top=mk.some(m=>m.label)?18:0,H=top+sig.length*rh+(spec.tick?26:8),W=lw+n*cw+8;
 const svg0=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'dg wave',role:'img','aria-label':spec.alt||'Časový diagram'}),svg=el('g',{transform:top?`translate(0 ${top})`:null},svg0);
 for(let i=0;i<=n;i++)el('line',{x1:lw+i*cw,x2:lw+i*cw,y1:2,y2:sig.length*rh,class:'dg-grid'},svg);
 sig.forEach((s,r)=>{const y0=r*rh+rh-8,y1=r*rh+8,cls='dg-sig c'+(s.c||1);stext(svg,s.name,{x:lw-10,y:r*rh+rh/2+5,class:'dg-txt','text-anchor':'end'});
  let prev=null,path='',di=0,bus=[];
  for(let i=0;i<s.d.length;i++){let ch=s.d[i];if(ch===' '){if(path){el('path',{d:path,class:cls},svg);path=''}prev=null;continue}if(ch==='.')ch=prev==='='?'B':prev||'x';const x=lw+i*cw;
   if(ch==='0'||ch==='1'||ch==='z'){const y=ch==='1'?y1:ch==='z'?(y0+y1)/2:y0;path+=(path?`L${x},${y}`:`M${x},${y}`)+`L${x+cw},${y}`}
   else if(ch==='p'||ch==='n'){const [a,b]=ch==='p'?[y1,y0]:[y0,y1];path+=(path?`L${x},${a}`:`M${x},${a}`)+`L${x+cw/2},${a}L${x+cw/2},${b}L${x+cw},${b}`}
   else{if(ch==='=')bus.push([x,s.data?s.data[di++]:'']);if(bus.length&&ch!=='x')bus[bus.length-1][2]=x+cw;
    if(ch==='x')el('rect',{x,y:y1,width:cw,height:y0-y1,class:'dg-x'},svg);path&&(el('path',{d:path,class:cls},svg),path='')}
   prev=ch==='B'?'=':ch}
  if(path)el('path',{d:path,class:cls},svg);
  for(const [a,t,b] of bus){const e=b||a+cw,m=(y0+y1)/2,k=5;el('path',{d:`M${a},${m}L${a+k},${y1}L${e-k},${y1}L${e},${m}L${e-k},${y0}L${a+k},${y0}Z`,class:cls+' bus'},svg);
   el('text',{x:(a+e)/2,y:m+5,class:'dg-lbl','text-anchor':'middle'},svg).textContent=t}});
 for(const m of mk){const x=lw+m.at*cw;el('line',{x1:x,x2:x,y1:-4,y2:sig.length*rh,class:'dg-mark c'+(m.c||2)},svg);
  if(m.label)stext(svg,m.label,{x,y:-6,class:'dg-lbl','text-anchor':'middle'})}
 if(spec.tick){for(let i=0;i<=n;i+=spec.every||1)el('text',{x:lw+i*cw,y:H-top-6,class:'dg-lbl','text-anchor':'middle'},svg).textContent=String(i*(spec.dt||1)).replace('.',',');
  el('text',{x:lw-10,y:H-top-6,class:'dg-lbl','text-anchor':'end'},svg).textContent=spec.tick}
 host.replaceChildren(svg0);return svg0};

/* ---------- electrical symbols (ČSN EN 60617) ----------
   One shared set for every <svg class="sch">: <use href="#sch-no" x="400" y="116"/> puts the symbol with its upper pin at (400,116).
   Every symbol is drawn vertically, 40 units long, pins at y = 0 and y = 40 (except sch-gnd and sch-term); rotate the <use> for horizontal ones.
   Colours come from the <use> (CSS in content.css), so symbols follow the light / dark mode. */
/* the two light arrows of LED, photodiode and phototransistor: start point, direction in degrees */
const schLight=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path fill="none" stroke-width="1.5" d="M0 -4H7M0 4H7"/><path fill="currentColor" stroke="none" d="M13 -4L6 -6.8V-1.2ZM13 4L6 1.2V6.8Z"/></g>`;
const SCH={
 'sch-no':'<path fill="none" d="M0 0V12M0 40V28L-10 13"/>',
 'sch-nc':'<path fill="none" d="M0 0V12H9M0 40V28L11 10"/>',
 'sch-btn-no':'<path fill="none" d="M0 0V12M0 40V28L-10 13"/><path fill="none" stroke-dasharray="3 2.5" d="M-5 20.5H-17"/><path fill="none" d="M-20 15V26M-20 15H-17M-20 26H-17"/>',
 'sch-btn-nc':'<path fill="none" d="M0 0V12H9M0 40V28L11 10"/><path fill="none" stroke-dasharray="3 2.5" d="M5 19H-12"/><path fill="none" d="M-15 14V24M-15 14H-12M-15 24H-12"/>',
 'sch-coil':'<path fill="none" d="M0 0V11M0 29V40"/><rect x="-12" y="11" width="24" height="18"/>',
 'sch-fuse':'<rect x="-5" y="8" width="10" height="24"/><path fill="none" d="M0 0V40"/>',
 'sch-ol':'<path fill="none" d="M0 0V11M0 29V40"/><rect x="-10" y="11" width="20" height="18"/><path fill="none" d="M0 11V15H-4V20H4V25H0V29"/>',
 'sch-lamp':'<path fill="none" d="M0 0V10M0 30V40"/><circle cy="20" r="10"/><path fill="none" d="M-7 13L7 27M7 13L-7 27"/>',
 'sch-res':'<path fill="none" d="M0 0V8M0 32V40"/><rect x="-5" y="8" width="10" height="24"/>',
 'sch-cap':'<path fill="none" d="M0 0V18M0 22V40M-10 18H10M-10 22H10"/>',
 'sch-diode':'<path fill="none" d="M0 0V40M-8 26H8"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>',
 'sch-motor':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/>',
 /* measuring instruments: sch-meter and sch-osc are vertical two-pins. The letter of sch-meter and sch-watt (V, A₁, Ω, G, W₁) is a <text>
    in the middle of the circle, so it stays upright and can have an index. sch-watt is horizontal: current coil (0,0) → (40,0),
    voltage coil (20,-20) → (20,20), asterisks at the starts of both coils, centre (20,0). */
 'sch-meter':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/>',
 'sch-osc':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/><path fill="none" stroke-width="1.5" d="M-10 26H-5V12C-3 21 2 26 10 26"/>',
 'sch-watt':'<path fill="none" d="M0 0H4M36 0H40M20 -20V-16M20 16V20"/><circle cx="20" r="16"/><path fill="none" stroke-width="1.4" d="M0 -11V-5M-2.6 -9.5L2.6 -6.5M2.6 -9.5L-2.6 -6.5M12 -24V-18M9.4 -22.5L14.6 -19.5M14.6 -22.5L9.4 -19.5"/>',
 /* overlay: adjustable – same x, y (and rotation) as the sch-res, sch-cap or sch-ind under it */
 'sch-var':'<path fill="none" d="M-13 31L8.5 12.7"/><path fill="currentColor" stroke="none" d="M14 8L9.4 16.5L4.9 11.1Z"/>',
 'sch-gnd':'<path fill="none" d="M0 0V10M-11 10H11M-7 15H7M-3 20H3"/>',
 'sch-term':'<circle r="3.2"/>',
 /* sources: + / − and the current arrow sit inside the symbol, + and the arrow point to the upper pin (x, y).
    The -h variants are for horizontal use (rotate ±90): their − and ~ are pre-rotated so they read correctly. */
 'sch-vsrc':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/><path fill="none" stroke-width="1.5" d="M-3.5 12H3.5M0 8.5V15.5"/><path fill="none" stroke-width="1.5" d="M-3.5 28H3.5"/>',
 'sch-vsrc-h':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/><path fill="none" stroke-width="1.5" d="M-3.5 12H3.5M0 8.5V15.5"/><path fill="none" stroke-width="1.5" d="M0 24.5V31.5"/>',
 'sch-isrc':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/><path fill="none" d="M0 30V15"/><path fill="currentColor" stroke-width="1" d="M0 9L-4.5 17H4.5Z"/>',
 'sch-acsrc':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/><path fill="none" d="M-8 20C-6 13 -2 13 0 20S6 27 8 20"/>',
 'sch-acsrc-h':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/><path fill="none" d="M0 12C-7 14 -7 18 0 20S7 26 0 28"/>',
 'sch-dvsrc':'<path fill="none" d="M0 0V4M0 36V40"/><path d="M0 4L16 20L0 36L-16 20Z"/><path fill="none" stroke-width="1.5" d="M-3.5 12H3.5M0 8.5V15.5"/><path fill="none" stroke-width="1.5" d="M-3.5 28H3.5"/>',
 'sch-dvsrc-h':'<path fill="none" d="M0 0V4M0 36V40"/><path d="M0 4L16 20L0 36L-16 20Z"/><path fill="none" stroke-width="1.5" d="M-3.5 12H3.5M0 8.5V15.5"/><path fill="none" stroke-width="1.5" d="M0 24.5V31.5"/>',
 'sch-disrc':'<path fill="none" d="M0 0V4M0 36V40"/><path d="M0 4L16 20L0 36L-16 20Z"/><path fill="none" d="M0 30V15"/><path fill="currentColor" stroke-width="1" d="M0 9L-4.5 17H4.5Z"/>',
 /* semiconductors and op amps. Not vertical two-pins: npn/pnp have the origin on the base bar, pins B (-30,0),
    collector and emitter (22,∓40), the arrow marks the emitter (npn at the bottom, pnp at the top). Op amp: origin in the middle
    of the left edge, inputs (0,-15) and (0,15), output (52,0); -p has + at the top. Mirror with transform="matrix(-1 0 0 1 x y)". */
 'sch-npn':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M-30 0H0M0 -6L22 -22V-40M0 6L22 22V40"/><path fill="currentColor" stroke="none" d="M-1.5 -15H2V15H-1.5ZM20.2 20.7L10.6 18.7L15.3 12.2Z"/>',
 'sch-pnp':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M-30 0H0M0 -6L22 -22V-40M0 6L22 22V40"/><path fill="currentColor" stroke="none" d="M-1.5 -15H2V15H-1.5ZM4 -8.9L8.9 -17.4L13.6 -10.9Z"/>',
 'sch-opamp':'<path d="M0 -30V30L52 0Z"/><path fill="none" stroke-width="1.5" d="M4.5 -15H11.5M4.5 15H11.5M8 11.5V18.5"/>',
 'sch-opamp-p':'<path d="M0 -30V30L52 0Z"/><path fill="none" stroke-width="1.5" d="M4.5 -15H11.5M8 -18.5V-11.5M4.5 15H11.5"/>',
 'sch-ind':'<path fill="none" d="M0 0V4a4 4 0 0 1 0 8a4 4 0 0 1 0 8a4 4 0 0 1 0 8a4 4 0 0 1 0 8V40"/>',
 'sch-zener':'<path fill="none" d="M0 0V40M-8 31V26H8V21"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>',
 /* thyristors, diodes: vertical two-pins like sch-diode (anode at the top); the gate pin of scr and triac is (-20,35), triac A2 at the top, A1 at the bottom */
 'sch-scr':'<path fill="none" d="M0 0V40M-8 26H8M-4 26L-13 35H-20"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>',
 'sch-triac':'<path fill="none" d="M0 0V14M0 26V40M-14 14H14M-14 26H14M-7 26L-16 35H-20"/><path fill="currentColor" d="M-14 14H0L-7 26ZM0 26H14L7 14Z"/>',
 'sch-diac':'<path fill="none" d="M0 0V14M0 26V40M-14 14H14M-14 26H14"/><path fill="currentColor" d="M-14 14H0L-7 26ZM0 26H14L7 14Z"/>',
 'sch-led':'<path fill="none" d="M0 0V40M-8 26H8"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>'+schLight(13,19,-45),
 'sch-photodiode':'<path fill="none" d="M0 0V40M-8 26H8"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>'+schLight(23,9,135),
 'sch-schottky':'<path fill="none" d="M0 0V40M-7 31H-10V26H10V21H7"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>',
 'sch-varicap':'<path fill="none" d="M0 0V26M0 30V40M-8 26H8M-8 30H8"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>',
 'sch-tvs':'<path fill="none" d="M0 0V40M-12 30L-8 26H8L12 22"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>',
 'sch-tvs-bi':'<path fill="none" d="M0 0V40M-12 24L-8 20H8L12 16"/><path fill="currentColor" d="M-8 8H8L0 20ZM-8 32H8L0 20Z"/>',
 /* field-effect transistors, IGBT, phototransistor: origin and pins as npn/pnp, gate (-30,0), the other two (22,∓40);
    source (emitter) at the bottom, for the P types at the top. sch-phototr has no base pin. */
 'sch-njfet':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M-30 0H0M0 -10H22V-40M0 10H22V40"/><path fill="currentColor" stroke="none" d="M-1.5 -15H2V15H-1.5ZM-2.5 0L-11.5 -4V4Z"/>',
 'sch-pjfet':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M-30 0H0M0 -10H22V-40M0 10H22V40"/><path fill="currentColor" stroke="none" d="M-1.5 -15H2V15H-1.5ZM-12 0L-3 -4V4Z"/>',
 'sch-nmos':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M-30 0H-6M-6 -12V12M0 -12H22V-40M0 12H22V40M0 0H22V12"/><path fill="currentColor" stroke="none" d="M-1.5 -16H2V-7.7H-1.5ZM-1.5 -4.2H2V4.2H-1.5ZM-1.5 7.7H2V16H-1.5ZM3 0L12 -4V4Z"/><circle cx="22" cy="12" r="2.6" fill="currentColor" stroke="none"/>',
 'sch-nmos-dep':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M-30 0H-6M-6 -12V12M0 -12H22V-40M0 12H22V40M0 0H22V12"/><path fill="currentColor" stroke="none" d="M-1.5 -16H2V16H-1.5ZM3 0L12 -4V4Z"/><circle cx="22" cy="12" r="2.6" fill="currentColor" stroke="none"/>',
 'sch-pmos':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M-30 0H-6M-6 -12V12M0 -12H22V-40M0 12H22V40M0 0H22V-12"/><path fill="currentColor" stroke="none" d="M-1.5 -16H2V-7.7H-1.5ZM-1.5 -4.2H2V4.2H-1.5ZM-1.5 7.7H2V16H-1.5ZM17 0L8 -4V4Z"/><circle cx="22" cy="-12" r="2.6" fill="currentColor" stroke="none"/>',
 'sch-igbt':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M-30 0H-6M-6 -12V12M0 -6L22 -22V-40M0 6L22 22V40"/><path fill="currentColor" stroke="none" d="M-1.5 -15H2V15H-1.5ZM20.2 20.7L10.6 18.7L15.3 12.2Z"/>',
 'sch-phototr':'<circle fill="none" cx="9" r="23"/><path fill="none" d="M0 -6L22 -22V-40M0 6L22 22V40"/><path fill="currentColor" stroke="none" d="M-1.5 -15H2V15H-1.5ZM20.2 20.7L10.6 18.7L15.3 12.2Z"/>'+schLight(-19,-28,45),
 /* passive: wiper of sch-pot (-20,20); sch-xfmr primary (0,0) (0,40), secondary (30,0) (30,40) */
 'sch-pot':'<path fill="none" d="M0 0V8M0 32V40M-20 20H-12"/><rect x="-5" y="8" width="10" height="24"/><path fill="currentColor" stroke="none" d="M-6 20L-15 16V24Z"/>',
 'sch-varistor':'<path fill="none" d="M0 0V8M0 32V40"/><rect x="-5" y="8" width="10" height="24"/><path fill="none" d="M-14 31H-9L10 9"/>',
 'sch-xfmr':'<path fill="none" d="M0 0V4a4 4 0 0 1 0 8a4 4 0 0 1 0 8a4 4 0 0 1 0 8a4 4 0 0 1 0 8V40M30 0V4a4 4 0 0 0 0 8a4 4 0 0 0 0 8a4 4 0 0 0 0 8a4 4 0 0 0 0 8V40M12.5 4V36M17.5 4V36"/>',
 'sch-crystal':'<path fill="none" d="M0 0V11M0 29V40M-8 11H8M-8 29H8"/><rect x="-10" y="15.5" width="20" height="9"/>',
 'sch-breaker':'<path fill="none" d="M0 0V12M0 40V28L-10 13M-3.5 8.5L3.5 15.5M3.5 8.5L-3.5 15.5"/>',
 'sch-limit-no':'<path fill="none" d="M0 0V12M0 40V28L-10 13M-6 19L-15 14V25Z"/>',
 'sch-limit-nc':'<path fill="none" d="M0 0V12H9M0 40V28L11 10M5 20.5L14 16V25Z"/>',
 'sch-prox-no':'<path fill="none" d="M0 0V12M0 40V28L-10 13"/><path fill="none" stroke-dasharray="3 2.5" d="M-5 20.5H-13"/><path fill="none" d="M-21 13.5L-14 20.5L-21 27.5L-28 20.5Z"/>',
 /* pneumatic symbols (ISO 1219-1), same <svg class="sch">; anchor points are listed on the components page */
 'pn-cyl2':'<rect x="-10" y="-40" width="100" height="30"/><path fill="none" d="M0 -10V0M80 -10V0"/><rect x="18" y="-40" width="6" height="30"/><rect x="24" y="-28" width="96" height="6"/>',
 'pn-cyl1':'<rect x="-10" y="-40" width="100" height="30"/><path fill="none" d="M0 -10V0"/><rect x="18" y="-40" width="6" height="30"/><rect x="24" y="-28" width="96" height="6"/><path fill="none" d="M27 -25L33 -37L41 -13L49 -37L57 -13L65 -37L73 -13L81 -37L87 -25"/><path fill="none" d="M80 -40V-46"/><path fill="none" d="M74 -46H86L80 -53Z"/>',
 'pn-v32':'<rect x="0" y="0" width="40" height="40"/><rect x="40" y="0" width="40" height="40"/><path fill="none" d="M60 0V-10M52 40V50M68 40V50"/><path fill="none" d="M12 40L18.3 8.3M60 0L66.3 31.7M28 40V31M23 31H33M52 40V31M47 31H57"/><path fill="currentColor" d="M19.8 1L21.6 9.5L14.9 8.2Z"/><path fill="currentColor" d="M67.8 39L62.9 31.8L69.6 30.5Z"/>',
 'pn-v52':'<rect x="0" y="0" width="50" height="40"/><rect x="50" y="0" width="50" height="40"/><path fill="none" d="M62 0V-10M88 0V-10M58 40V50M75 40V50M92 40V50"/><path fill="none" d="M25 40L14.6 8.1M38 0L41.2 31.5M75 40L85.4 8.1M62 0L58.8 31.5M8 40V32M3 32H13M92 40V32M87 32H97"/><path fill="currentColor" d="M12.3 1L18 7.5L11.5 9.6Z"/><path fill="currentColor" d="M41.9 39L37.7 31.4L44.5 30.7Z"/><path fill="currentColor" d="M87.7 1L88.5 9.6L82 7.5Z"/><path fill="currentColor" d="M58.1 39L55.5 30.7L62.3 31.4Z"/>',
 'pn-sol':'<path fill="none" d="M0 12H-12V28H0M-12 28L0 12"/>',
 'pn-spring':'<path fill="none" d="M0 20L-3 12L-7 28L-11 12L-15 28L-18 20"/>',
 'pn-btn':'<path fill="none" d="M0 20H-10M-10 11V29M-10 11A9 9 0 0 0 -10 29"/>',
 'pn-roller':'<path fill="none" d="M0 20H-8L-13 12"/><circle cx="-15.5" cy="8" r="4.5"/>',
 'pn-src':'<path fill="none" d="M0 0V8"/><circle cy="18" r="10"/><circle cy="18" r="2.6" fill="currentColor"/>',
 'pn-exh':'<path fill="none" d="M0 0V3M-7 3H7L0 14Z"/>',
 'pn-throttle':'<path fill="none" d="M0 0V40M-5 13Q0 20 -5 27M5 13Q0 20 5 27M0 5H22V11.5M22 21V35H0M16 27L22 21L28 27"/><circle cx="22" cy="16.5" r="4.5"/><path fill="none" d="M-12 31L6.1 14.4"/><path fill="currentColor" d="M11.6 9.3L8 17.2L3.4 12.2Z"/><rect x="-16" y="1" width="50" height="38" fill="none" stroke-dasharray="6 3 2 3"/>'};
/* logic gates in two sets with identical pins: ANSI/IEEE 91 (shapes) sch-and … and IEC 60617 (box + symbol) sch-and-iec …
   Horizontal like the op amp: origin = pin of the middle input row on the left, inputs at x = 0 every 20 units
   (2 inputs ∓10, 3 inputs −20/0/20, 4 inputs ∓10/∓30), output (60, 0), enable of sch-tri (30, −30).
   sch-and3, sch-and4-iec … = 3 and 4 inputs (and, or, nand, nor, xor, xnor; XOR with more inputs = odd parity, IEC „2k+1“).
   Negation is a bubble in both sets; a negated input = <use href="#sch-neg"> placed at the body edge (Studovna.gateEdge). */
const GATE_SYM={and:'&',or:'≥1',xor:'=1',not:'1',buf:'1',tri:'1'};
const gateIn=(n,i)=>(i-(n-1)/2)*20;
/* x where an input lead meets the body: ANSI OR/XOR have a curved back */
S.gateEdge=(t,y,iec)=>{if(iec||!/or/.test(t))return 10;
 const x=Math.abs(y)<20?10+4*(1-(y/20)**2):10;return /xn?or/.test(t)?x-6:x};
const gateSvg=(t,n,iec)=>{const base={nand:'and',nor:'or',xnor:'xor'}[t]||t,neg=/^(nand|nor|xnor|not)$/.test(t),one=/^(not|buf|tri)$/.test(t);
 const ys=[...Array(n)].map((_,i)=>gateIn(n,i)),m=Math.max(20,...ys.map(Math.abs).map(v=>v+10)),out=neg?'<circle cx="54" r="4"/><path fill="none" d="M58 0H60"/>':'<path fill="none" d="M50 0H60"/>';
 const leads='<path fill="none" d="'+ys.map(y=>`M0 ${y}H${S.gateEdge(t,y,iec)}`).join('')+'"/>';let body;
 if(iec){const hh=one?20:m,sym=base==='xor'&&n>2?'2k+1':GATE_SYM[base],fs=sym.length>2?11:14;
  body=`<rect x="10" y="${-hh}" width="40" height="${2*hh}"/><text x="${t==='tri'?24:30}" y="5" text-anchor="middle" fill="currentColor" stroke="none" font-size="${fs}">${sym}</text>`+(t==='tri'?'<text x="42" y="5" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">▽</text><path fill="none" d="M30 -30V-20"/>':'')}
 else{const x0=base==='xor'?4:10,ext=m>20?`<path fill="none" d="M${x0} ${-m+4}V-20M${x0} 20V${m-4}"/>`:'';
  if(one)body='<path d="M10 -18L50 0L10 18Z"/>'+(t==='tri'?'<path fill="none" d="M30 -30V-9"/>':'');
  else if(base==='and')body='<path d="M10 -20H30A20 20 0 0 1 30 20H10Z"/>'+ext;
  else body='<path d="M10 -20Q24 -20 34 -14Q44 -8 50 0Q44 8 34 14Q24 20 10 20Q18 0 10 -20Z"/>'+(base==='xor'?'<path fill="none" d="M4 -20Q12 0 4 20"/>':'')+ext}
 return leads+body+out};
for(const iec of [0,1]){const s=iec?'-iec':'';
 for(const t of ['and','or','nand','nor','xor','xnor'])for(const n of [2,3,4])SCH[`sch-${t}${n>2?n:''}${s}`]=gateSvg(t,n,iec);
 for(const t of ['not','buf','tri'])SCH[`sch-${t}${s}`]=gateSvg(t,1,iec)}
SCH['sch-neg']='<circle cx="-4" r="4"/>';
S.SCH=Object.keys(SCH);
S.schematic=()=>{if(D.getElementById('sch-defs'))return;const h=D.createElementNS(NS,'svg');h.id='sch-defs';h.setAttribute('aria-hidden','true');
 h.setAttribute('style','position:absolute;width:0;height:0;overflow:hidden');
 h.innerHTML='<defs>'+Object.entries(SCH).map(([id,g])=>`<symbol id="${id}" overflow="visible">${g}</symbol>`).join('')+'</defs>';(D.body||D.documentElement).appendChild(h)};
S.typesetHooks.push(root=>{if(root.querySelector&&root.querySelector('svg.sch'))S.schematic()});

/* ---------- logic diagram ----------
   Studovna.logic(el,{w:420,h:160, style:'ansi'|'iec',
     nodes:{a:{t:'in',x:20,y:40,label:'a'}, g1:{t:'nand',x:120,y:50,n:2,neg:[1]}, y:{t:'out',x:400,y:50,label:'y'},
            p:{t:'pt',x:80,y:40}, M:{t:'box',x:220,y:20,w:80,title:'MUX',l:['D0','D1'],b:['S'],r:['Y']}},
     wires:[['a','g1.0'],['g1','y',{label:'s',hot:true}],['p','M.D0',{via:[[80,30]]}]]})
   Gates (and or nand nor xor xnor, n = 2–4 inputs; not buf tri) use the sch-* symbols: x, y = their origin (input row middle),
   pins g.0 … g.(n−1), output g (or g.o), enable g.en; neg:[0,'en'] = negated inputs. One spec draws both styles.
   in / out: terminal with its name (pin at x, y); pt: junction dot. box: block with pins, x, y = top left corner,
   l / r / top / b = pin names on the left / right / top / bottom, every 20 units; '>C' = clock (dynamic input, triangle),
   '!Q' = negated (bubble); pin id = name without the prefix (M.Q), a negated pin named like an earlier one gets …n (M.Qn). title = text at the top inside.
   Wires: from a pin to a pin, horizontal and vertical only: straight, via points, or a bend at x = mid (default halfway).
   hot:true on a node or a wire = highlight (acc). label = name above the wire (on its longest horizontal part).
   sim:true = interactive simulation (clickable inputs, gate delays, Krok / Spustit / Reset, trace), see lsim below. */
S.logic=(host,spec)=>{S.schematic();const W=spec.w||480,H=spec.h||200,N=spec.nodes||{},iec=spec.style==='iec';host.classList.add('dg-host');
 const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'dg sch logic',role:'img','aria-label':spec.alt||'Logické schéma'});host.replaceChildren(svg);
 const wg=el('g',{},svg),ng=el('g',{},svg),GT=/^(n?and|n?or|xn?or|not|buf|tri)$/,wireEls=[],badges=[];
 const pin=p=>{const [k,q]=String(p).split('.'),n=N[k];if(!n){console.warn('logic: neznámý uzel',p);return null}const t=n.t;
  if(GT.test(t)){const m=/^(not|buf|tri)$/.test(t)?1:n.n||2;
   if(q==null||q==='o')return [n.x+60,n.y,1];if(q==='en')return [n.x+30,n.y-30,0];return [n.x,n.y+gateIn(m,+q),-1]}
  if(t==='box'){const bp=boxPins(n),f=bp.find(b=>b.id===q);if(!f){console.warn('logic: neznámý vývod',p);return null}return [f.x,f.y,f.d]}
  return [n.x,n.y,t==='in'?1:t==='out'?-1:0]};
 const boxPins=n=>{const w=n.w||80,L=n.l||[],R=n.r||[],T=n.top||[],B=n.b||[],tp=T.length?16:0,h=n.h||Math.max(L.length,R.length,1)*20+(n.title?28:20)+tp+(B.length?16:0),y0=n.y+(n.title?28:20)+tp,o=[];
  const add=(arr,side)=>arr.forEach((s,i)=>{const clk=/^>/.test(s),neg=/^!/.test(s.replace(/^>/,'')),name=s.replace(/^[>!]+/,'');
   const p=side==='l'?{x:n.x-16,y:y0+i*20,ex:n.x,d:-1}:side==='r'?{x:n.x+w+16,y:y0+i*20,ex:n.x+w,d:1}:side==='t'?{x:n.x+20+i*20,y:n.y-16,ey:n.y,d:0}:{x:n.x+20+i*20,y:n.y+h+16,ey:n.y+h,d:0};
   const id=neg&&o.some(x=>x.id===name)?name+'n':name;o.push(Object.assign(p,{id,name,clk,neg,side}))});
  add(L,'l');add(R,'r');add(T,'t');add(B,'b');return Object.assign(o,{w,h})};
 for(const [k,n] of Object.entries(N)){const t=n.t||'in',hot=n.hot?' hot':'';
  if(GT.test(t)){const m=/^(not|buf|tri)$/.test(t)?1:n.n||2;el('use',{href:`#sch-${t}${m>2?m:''}${iec?'-iec':''}`,x:n.x,y:n.y,class:hot.trim()||null},ng);
   for(const q of n.neg||[]){const y=q==='en'?(iec?-20:-9):gateIn(m,+q),x=q==='en'?30:S.gateEdge(t,y,iec);
    el('use',{href:'#sch-neg',x:n.x+x,y:n.y+y,class:hot.trim()||null,transform:q==='en'?`rotate(90 ${n.x+x} ${n.y+y})`:null},ng)}
   if(n.label)el('text',{x:n.x+30,y:n.y-(m>2?m*10+6:26)-(t==='tri'?10:0),class:'sch-tag','text-anchor':'middle'},ng).textContent=n.label}
  else if(t==='box'){const bp=boxPins(n);el('rect',{x:n.x,y:n.y,width:bp.w,height:bp.h,class:'sch-f'+hot},ng);
   if(n.title)stext(ng,n.title,{x:n.x+bp.w/2,y:n.y+18,class:'sch-tag','text-anchor':'middle'});
   for(const p of bp){const vert=p.side==='t'||p.side==='b',[ex,ey]=vert?[p.x,p.ey]:[p.ex,p.y];
    el('path',{d:`M${p.x},${p.y}L${ex},${ey}`,class:'sch-w'+hot},ng);
    if(p.neg){const c=vert?[p.x,ey+(p.side==='t'?-4:4)]:[ex+p.d*4,p.y];el('circle',{cx:c[0],cy:c[1],r:4,class:'sch-f'+hot},ng)}
    if(p.clk){const s=p.side==='l'?1:-1;el('path',{d:`M${ex},${p.y-5}L${ex+s*8},${p.y}L${ex},${p.y+5}`,class:'sch-w'+hot},ng)}
    const lx=vert?p.x:p.side==='l'?ex+(p.clk?11:5):ex-5,ly=vert?(p.side==='t'?ey+14:ey-6):p.y+4;
    stext(ng,p.name,{x:lx,y:ly,class:'sch-note','text-anchor':vert?'middle':p.side==='l'?'start':'end'})}}
  else if(t==='pt')el('circle',{cx:n.x,cy:n.y,r:3,class:'sch-n'},ng);
  else if(t==='in'||t==='out'){const r=t==='out',o=spec.sim?28:6;stext(ng,n.label!=null?n.label:k,{x:n.x+(r?o:-o),y:n.y+5,class:'dg-txt','text-anchor':r?'start':'end'});
   if(spec.sim){const g=el('g',{class:'lsim-io'+(r?' out':''),'data-k':k},ng);el('rect',{x:r?n.x+4:n.x-22,y:n.y-9,width:18,height:18,rx:3},g);el('text',{x:r?n.x+13:n.x-13,y:n.y+5,'text-anchor':'middle'},g);badges.push([g,k,t,n])}}}
 for(const [a,b,o={}] of spec.wires||[]){const p=pin(a),q=pin(b);if(!p||!q)continue;let pts=[[p[0],p[1]],...(o.via||[])];
  const last=pts[pts.length-1];
  if(!o.via&&last[1]!==q[1]&&last[0]!==q[0]){const mx=o.mid!=null?o.mid:(last[0]+q[0])/2;pts.push([mx,last[1]],[mx,q[1]])}
  else if(o.via&&last[0]!==q[0]&&last[1]!==q[1])pts.push([q[0],last[1]]);
  pts.push([q[0],q[1]]);
  wireEls.push([el('polyline',{points:pts.map(p=>p.join(',')).join(' '),class:'sch-w'+(o.hot?' hot':'')},wg),a]);
  if(o.label){let bi=-1,bl=0;for(let i=0;i<pts.length-1;i++){const l=Math.abs(pts[i+1][0]-pts[i][0]);if(pts[i][1]===pts[i+1][1]&&l>bl){bl=l;bi=i}}
   if(bi>=0)stext(svg,o.label,{x:(pts[bi][0]+pts[bi+1][0])/2,y:pts[bi][1]-7,class:'dg-lbl','text-anchor':'middle'})}}
 if(spec.sim)svg.sim=lsim(host,svg,spec,N,GT,boxPins,wireEls,badges);
 return svg};

/* ---------- logic simulation (Studovna.logic with sim:true) ----------
   Event-driven, transport delay: every gate (and box with f) has a delay d (default 1 time unit); a change of its inputs
   schedules the new output value d units later, so a step (Krok = +1 unit) shows how a change travels through the circuit.
   Values 0, 1, x (unknown), z (tri-state off); several drivers on one net: one value wins, two different ones give x.
   Feedback works (RS latch from NAND); init:0|1 on a gate = its output before the first step. A circuit that keeps changing
   for more than spec.limit steps (default 100) after the last input change is stopped with a message (oscillation).
   in nodes: v = initial value, click toggles; clk:true = clock input, click or the „Impuls“ button gives a pulse of spec.pulse units (4).
   box nodes: f(inputs, state, t) → outputs, by pin id ({D:1,C:0} → {Q:1,Qn:0}); state = object kept between calls.
   trace:['a',['g3','y']] = pins to plot below with Studovna.wave (last spec.window units, 32). speed = ms per unit when running (350).
   The returned svg has .sim = {step, start, stop, reset, set(id, v), pulse(id)}. */
function lsim(host,svg,spec,N,GT,boxPins,wireEls,badges){
 const key=p=>{const [k,q]=String(p).split('.'),n=N[k];if(!n)return p;if(GT.test(n.t))return k+'.'+(q==null?'o':q);return n.t==='box'?k+'.'+q:k};
 const par={},find=k=>{if(par[k]==null)par[k]=k;while(par[k]!==k){par[k]=par[par[k]];k=par[k]}return k};
 for(const [a,b] of spec.wires||[])par[find(key(a))]=find(key(b));
 const BASE={nand:'and',nor:'or',xnor:'xor',not:'buf'},dev=[],outs=[];
 for(const [k,n] of Object.entries(N)){const t=n.t||'in';
  if(GT.test(t)){const m=/^(not|buf|tri)$/.test(t)?1:n.n||2;dev.push({k,t,base:BASE[t]||t,inv:!!BASE[t],ins:[...Array(m)].map((_,i)=>k+'.'+i),en:k+'.en',neg:new Set((n.neg||[]).map(String)),outs:[k+'.o'],d:n.d||1,init:n.init});outs.push(k+'.o')}
  else if(t==='box'&&n.f){const bp=boxPins(n);dev.push({k,t,box:n,ins:bp.filter(p=>p.side!=='r').map(p=>p.id),outs:bp.filter(p=>p.side==='r').map(p=>p.id),d:n.d||1,st:{}});
   for(const p of bp.filter(p=>p.side==='r'))outs.push(k+'.'+p.id)}
  else if(t==='in')outs.push(k)}
 const drivers={},readers={};for(const o of outs)(drivers[find(o)]=drivers[find(o)]||[]).push(o);
 for(const d of dev)for(const i of d.box?d.ins.map(x=>d.k+'.'+x):[...d.ins,d.en])(readers[find(i)]=readers[find(i)]||new Set()).add(d);
 const X='x',bit=v=>v===0||v===1?v:X,inv=v=>v===0?1:v===1?0:X;
 let drv={},net={},Q=[],t=0,busy=0,hist=[],stopped=false,run=false,timer=0;
 const resolve=n=>{const v=(drivers[n]||[]).map(o=>drv[o]).filter(v=>v!=='z'&&v!=null);if(!v.length)return 'z';return v.every(x=>x===v[0])?v[0]:X};
 const rd=k=>net[find(k)]!=null?net[find(k)]:'z';
 const evalD=d=>{if(d.box){const inp={};for(const p of d.ins)inp[p]=rd(d.k+'.'+p);const r=d.box.f(inp,d.st,t)||{};return d.outs.map(o=>[d.k+'.'+o,r[o]==null?X:r[o]])}
  const I=d.ins.map((k,i)=>{const v=bit(rd(k));return d.neg.has(String(i))?inv(v):v});let r;
  if(d.base==='and')r=I.includes(0)?0:I.every(v=>v===1)?1:X;else if(d.base==='or')r=I.includes(1)?1:I.every(v=>v===0)?0:X;
  else if(d.base==='xor')r=I.includes(X)?X:I.reduce((a,v)=>a^v,0);else r=I[0];
  if(d.base==='tri'){let e=bit(rd(d.en));if(d.neg.has('en'))e=inv(e);return [[d.outs[0],e===1?r:e===0?'z':X]]}
  return [[d.outs[0],d.inv?inv(r):r]]};
 /* apply the events due now, re-evaluate whatever reads a changed net, schedule its outputs d later */
 const process=evs=>{const ch=new Set();for(const e of evs)if(drv[e.k]!==e.v){drv[e.k]=e.v;ch.add(find(e.k))}
  const todo=new Set();for(const n of ch){const v=resolve(n);if(v!==net[n]){net[n]=v;for(const d of readers[n]||[])todo.add(d)}}
  for(const d of todo)for(const [k,v] of evalD(d))Q.push({t:t+d.d,k,v});return ch.size>0};
 const tick=()=>{t++;const due=Q.filter(e=>e.t<=t);Q=Q.filter(e=>e.t>t);const user=due.some(e=>e.user);
  const changed=process(due);busy=user?0:changed||Q.length?busy+1:0;record();
  if(busy>(spec.limit||100)){Q=[];stopped=true;stop()}};
 const record=same=>{if(!tr.length)return;if(same)hist.pop();hist.push(tr.map(([p])=>{const v=rd(key(p));return v===0||v===1?String(v):v==='z'?'z':'x'}));const w=spec.window||32;if(hist.length>w)hist.shift()};
 const tr=(spec.trace||[]).map(e=>Array.isArray(e)?e:[e,(N[e]&&N[e].label)||e]);
 /* controls: same bar and buttons as Studovna.sim */
 const bar=D.createElement('div');bar.className='sim-bar';const B=(txt,lab,f)=>{const b=D.createElement('button');b.type='button';b.textContent=txt;if(lab){b.setAttribute('aria-label',lab);b.title=lab}b.onclick=f;bar.appendChild(b);return b};
 const pb=B('▶','Spustit',()=>run?stop():start());B('Krok',null,()=>{stop();if(!stopped)tick();paint()});B('↺','Reset',()=>{stop();reset()});
 const clks=Object.entries(N).filter(([,n])=>n.t==='in'&&n.clk);for(const [k,n] of clks)B('Impuls '+(n.label||k),null,()=>pulse(k));
 const st=D.createElement('span');st.className='sim-t';st.setAttribute('aria-live','polite');bar.appendChild(st);
 const msg=D.createElement('p');msg.className='lsim-msg';msg.setAttribute('aria-live','polite');
 const wv=D.createElement('div');host.append(bar,msg);if(tr.length)host.appendChild(wv);
 function paint(){for(const [w,a] of wireEls){const v=rd(key(a));w.setAttribute('class','sch-w lv'+(v===1?1:v===0?0:v==='z'?'z':'x'))}
  for(const [g,k,ty,n] of badges){const v=rd(k),s=v===0||v===1?String(v):v==='z'?'Z':'X';g.querySelector('text').textContent=s;
   g.setAttribute('class','lsim-io'+(ty==='out'?' out':'')+' lv'+(v===1?1:v===0?0:'x'));
   if(ty==='in')g.setAttribute('aria-label',`Vstup ${n.label||k} = ${s}`+(n.clk?', impuls':', přepnout'))}
  for(const tg of tags){const v=rd(tg.k);tg.el.textContent=v===0||v===1?v:v==='z'?'Z':'X'}
  st.innerHTML=`t = ${S.nv(t,0,{w:4})} · naplánováno ${S.nv(Q.length,0,{w:3})}`;
  msg.textContent=stopped?`Obvod se neustálil ani po ${spec.limit||100} krocích (kmitá), simulace je zastavená. Změň vstup nebo dej Reset.`:'\u00a0';
  if(tr.length){const w=spec.window||32;S.wave(wv,{cell:spec.cell||18,labelW:spec.labelW||60,signals:tr.map(([,nm],i)=>({name:nm,d:hist.map(h=>h[i]).join('').padEnd(w,' '),c:i%6+1}))})}}
 /* small 0/1 next to every gate output: the value is readable without colour */
 const tags=dev.filter(d=>!d.box).map(d=>{const n=N[d.k];return {k:d.outs[0],el:el('text',{x:n.x+55,y:n.y-7,class:'lsim-tag halo'},svg)}});
 function set(k,v){stopped=false;busy=0;process([{k,v}]);record(true);paint()}
 function pulse(k){set(k,1);Q.push({t:t+(spec.pulse||4),k,v:0,user:true});paint()}
 function reset(){drv={};net={};Q=[];t=0;busy=0;stopped=false;hist=[];for(const d of dev){d.st={};if(d.init!=null)drv[d.outs[0]]=d.init}
  for(const [k,n] of Object.entries(N))if(n.t==='in')drv[k]=n.v?1:0;
  for(const n of new Set(outs.map(find)))net[n]=resolve(n);for(const d of dev)for(const [k,v] of evalD(d))Q.push({t:d.d,k,v});
  /* settle silently, then start the clock at 0 */
  let i=0;while(Q.length&&i++<(spec.limit||100)){t++;const due=Q.filter(e=>e.t<=t);Q=Q.filter(e=>e.t>t);process(due)}
  if(Q.length){Q=[];stopped=true}t=0;record();paint()}
 let vis=true;
 function loop(){if(run&&vis&&!stopped)tick();paint();if(stopped)stop()}
 function start(){if(run)return;if(stopped){reset();if(stopped)return}run=true;pb.textContent='❚❚';pb.setAttribute('aria-label','Pozastavit');pb.title='Pozastavit';clearInterval(timer);timer=setInterval(loop,spec.speed||350)}
 function stop(){run=false;clearInterval(timer);pb.textContent='▶';pb.setAttribute('aria-label','Spustit');pb.title='Spustit'}
 if(window.IntersectionObserver)new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(host);
 for(const [g,k,ty,n] of badges)if(ty==='in'){g.setAttribute('tabindex','0');g.setAttribute('role','button');
  const act=()=>n.clk?pulse(k):set(k,inv(bit(rd(k)))===X?1:inv(bit(rd(k))));g.addEventListener('click',act);
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}})}
 reset();return {step:()=>{tick();paint()},start,stop,reset,set:(k,v)=>set(k,v),pulse}}

/* ---------- Karnaugh map ----------
   Studovna.kmap(el,{vars:['d','c','b','a'], f:'y', values:'0110x…' (by minterm, index = binary of vars, first = MSB)
                   or ones:[1,3,5], dc:[7] (the rest 0), groups:[{cells:[1,3,5,7], c:2}], idx:true, hot:[5], onCell:m=>…})
   2–5 variables. Rows = the first ⌊n/2⌋ variables (5: vars[1..2]), columns = the rest, Gray order on both edges.
   5 variables = two 4-variable maps side by side for vars[0] = 0 / 1 (a loop over the same cells of both is one group).
   A loop over the edge of a map is drawn open towards the edge; loops of one map are nested a little so lines never merge.
   c = colour 1–6 (default by order); groups of 0s (MKNF) are drawn the same way. idx:true shows minterm numbers. */
S.kmap=(host,spec)=>{const V=spec.vars||['b','a'],n=V.length;if(n<2||n>5){host.textContent='kmap: 2–5 proměnných';return}
 const N=1<<n,val=Array(N).fill('0');
 if(typeof spec.values==='string')[...spec.values.replace(/\s/g,'')].forEach((c,i)=>{if(i<N)val[i]=c.toLowerCase()});
 else{for(const m of spec.ones||[])val[m]='1';for(const m of spec.dc||[])val[m]='x'}
 const inner=n===5?4:n,rv=Math.floor(inner/2),cv=inner-rv,R=1<<rv,C=1<<cv,cs=44,gray=i=>i^(i>>1),bits=(v,k)=>v.toString(2).padStart(k,'0');
 const RV=V.slice(n-inner,n-inner+rv),CV=V.slice(n-inner+rv),lw=30+rv*9,th=38,gap=lw+14,mw=C*cs,maps=n===5?2:1;
 const top=(n===5||spec.f?22:0)+th,W=lw+maps*mw+(maps-1)*gap+10,H=top+R*cs+10;host.classList.add('dg-host');
 const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'dg kmap',role:'img','aria-label':spec.alt||'Karnaughova mapa'});host.replaceChildren(svg);
 const cid='km'+Math.random().toString(36).slice(2,8),hot=new Set(spec.hot||[]);
 for(let k=0;k<maps;k++){const x0=lw+k*(mw+gap),y0=top,pre=n===5?k<<4:0;
  if(n===5)stext(svg,`${V[0]} = ${k}`,{x:x0+mw/2,y:14,class:'dg-txt','text-anchor':'middle'});
  /* corner: row variables bottom left, column variables top right, diagonal between */
  el('path',{d:`M${x0-lw+4},${y0-th+4}L${x0},${y0}`,class:'dg-grid'},svg);
  stext(svg,RV.join(''),{x:x0-lw+6,y:y0-2,class:'dg-lbl'});stext(svg,CV.join(''),{x:x0-2,y:y0-th+14,class:'dg-lbl','text-anchor':'end'});
  if(k===0&&spec.f)stext(svg,spec.f,{x:x0-lw+2,y:14,class:'dg-txt'});
  for(let c=0;c<C;c++)el('text',{x:x0+c*cs+cs/2,y:y0-8,class:'dg-lbl','text-anchor':'middle'},svg).textContent=bits(gray(c),cv);
  for(let r=0;r<R;r++)el('text',{x:x0-8,y:y0+r*cs+cs/2+5,class:'dg-lbl','text-anchor':'end'},svg).textContent=bits(gray(r),rv);
  const cp=el('clipPath',{id:cid+k},svg);el('rect',{x:x0,y:y0,width:mw,height:R*cs},cp);
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const m=pre|(gray(r)<<cv)|gray(c),x=x0+c*cs,y=y0+r*cs;
   const rc=el('rect',{x,y,width:cs,height:cs,class:'km-c'+(hot.has(m)?' hot':'')+(spec.onCell?' km-click':'')},svg);
   if(spec.onCell)rc.addEventListener('click',()=>spec.onCell(m));
   el('text',{x:x+cs/2,y:y+cs/2+6,class:'km-v'+(val[m]==='x'?' dc':''),'text-anchor':'middle'},svg).textContent=val[m]==='x'?'X':val[m];
   if(spec.idx)el('text',{x:x+cs-4,y:y+11,class:'km-i halo','text-anchor':'end'},svg).textContent=m}
  el('rect',{x:x0,y:y0,width:mw,height:R*cs,class:'km-frame'},svg);
  /* loops: positions of the group's cells in this map → cyclic runs of rows and columns */
  const pos=v=>{for(let r=0;r<R;r++)for(let c=0;c<C;c++)if(((gray(r)<<cv)|gray(c))===v)return [r,c]};
  (spec.groups||[]).forEach((g,gi)=>{const cells=g.cells.filter(m=>(m>>4)===k||n<5).map(m=>pos(n===5?m&15:m));if(!cells.length)return;
   const runs=(set,L)=>{const s=[...new Set(set)].sort((a,b)=>a-b);if(s.length===L)return [[0,L-1,0,0]];const o=[];let a=s[0],p=s[0];
    for(const v of s.slice(1)){if(v===p+1){p=v;continue}o.push([a,p]);a=p=v}o.push([a,p]);
    if(o.length===2&&o[0][0]===0&&o[1][1]===L-1)return [[o[0][0],o[0][1],1,0],[o[1][0],o[1][1],0,1]];return o.map(r=>[r[0],r[1],0,0])};
   const ins=4+(gi%4)*3,cl=g.c||gi%6+1,ext=cs*.6;
   for(const [r0,r1,rOpenTop,rOpenBot] of runs(cells.map(p=>p[0]),R))for(const [c0,c1,cOpenL,cOpenR] of runs(cells.map(p=>p[1]),C)){
    const x1=x0+c0*cs+ins-(cOpenL?ext:0),x2=x0+(c1+1)*cs-ins+(cOpenR?ext:0),y1=y0+r0*cs+ins-(rOpenTop?ext:0),y2=y0+(r1+1)*cs-ins+(rOpenBot?ext:0);
    el('rect',{x:x1,y:y1,width:x2-x1,height:y2-y1,rx:12,class:'km-g c'+cl,'clip-path':`url(#${cid+k})`},svg)}})}
 return svg};

/* ---------- state diagram (finite state machine) ----------
   Studovna.fsm(el,{w:460,h:220, init:'S0', hot:'S1', hotEdge:2,
     states:{S0:{x:80,y:110,out:'0'}, S1:{x:240,y:110,out:'1'}},           out = Moore output (shown under the name)
     edges:[['S0','S1','1'], ['S1','S0','0'], ['S1','S1','1',{loop:'top'}]]})  label = input (Moore) or 'x/y' (Mealy)
   Two opposite edges bend apart automatically; bend:0.3 sets the bend, loop:'top'|'bottom'|'left'|'right' or an angle in degrees.
   init = initial state (arrow from the left, initFrom:'top' …). Labels sit beside the arrow, never on it. */
S.fsm=(host,spec)=>{const W=spec.w||460,H=spec.h||220,ST=spec.states||{},r=spec.r||26,E=spec.edges||[];host.classList.add('dg-host');
 const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'dg fsm',role:'img','aria-label':spec.alt||'Stavový diagram'});host.replaceChildren(svg);
 const id='fa'+Math.random().toString(36).slice(2,8),defs=el('defs',{},svg);
 for(const [k,c] of [['','dg-arrow'],['h','fsm-arrow-hot']]){const mk=el('marker',{id:id+k,viewBox:'0 0 10 10',refX:9.5,refY:5,markerWidth:8,markerHeight:8,orient:'auto-start-reverse'},defs);el('path',{d:'M0,1 L10,5 L0,9 L2.6,5 z',class:c},mk)}
 const DIR={top:-90,bottom:90,left:180,right:0},lbl=(x,y,nx,ny,t)=>stext(svg,t,{x,y:y+4+(ny>.5?6:ny<-.5?-2:0),class:'dg-lbl','text-anchor':nx>.4?'start':nx<-.4?'end':'middle'});
 E.forEach(([a,b,t,o={}],i)=>{const A=ST[a],B=ST[b];if(!A||!B){console.warn('fsm: neznámý stav',a,b);return}
  const hot=spec.hotEdge===i||o.hot,cls='dg-wire'+(hot?' fsm-hot':''),mk=`url(#${id}${hot?'h':''})`;
  if(a===b){const g=(typeof o.loop==='number'?o.loop:DIR[o.loop||'top'])*Math.PI/180,s=.45,p=(an,d)=>[A.x+d*Math.cos(an),A.y+d*Math.sin(an)];
   const [x1,y1]=p(g-s,r),[x2,y2]=p(g+s,r),[c1x,c1y]=p(g-.6,r*2.9),[c2x,c2y]=p(g+.6,r*2.9);
   el('path',{d:`M${x1},${y1}C${c1x},${c1y} ${c2x},${c2y} ${x2},${y2}`,class:cls,'marker-end':mk},svg);
   const [lx,ly]=p(g,r*2.45+8);if(t!=null)lbl(lx,ly,Math.cos(g),Math.sin(g),t);return}
  const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy),nx=dy/L,ny=-dx/L;
  const bend=o.bend!=null?o.bend:E.some(e=>e[0]===b&&e[1]===a)?.18:0,mx=(A.x+B.x)/2+nx*bend*L,my=(A.y+B.y)/2+ny*bend*L;
  const at=(P,Q)=>{const ux=Q[0]-P.x,uy=Q[1]-P.y,l=Math.hypot(ux,uy);return [P.x+ux/l*r,P.y+uy/l*r]};
  const [sx,sy]=at(A,[mx,my]),[ex,ey]=at(B,[mx,my]);
  el('path',{d:`M${sx},${sy}Q${mx},${my} ${ex},${ey}`,class:cls,'marker-end':mk},svg);
  /* label beside the curve's apex, on the outer side (left of the direction for straight edges) */
  const px=.25*sx+.5*mx+.25*ex,py=.25*sy+.5*my+.25*ey,s=bend<0?-1:1;if(t!=null)lbl(px+s*nx*10,py+s*ny*10,s*nx,s*ny,t)});
 if(spec.init&&ST[spec.init]){const A=ST[spec.init],g=DIR[spec.initFrom||'left']*Math.PI/180;
  el('path',{d:`M${A.x+(r+34)*Math.cos(g)},${A.y+(r+34)*Math.sin(g)}L${A.x+r*Math.cos(g)},${A.y+r*Math.sin(g)}`,class:'dg-wire','marker-end':`url(#${id})`},svg)}
 for(const [k,s] of Object.entries(ST)){const h=spec.hot===k||s.hot;el('circle',{cx:s.x,cy:s.y,r,class:'dg-blk'+(h?' fsm-hot':'')},svg);
  if(s.final)el('circle',{cx:s.x,cy:s.y,r:r-4,class:'dg-wire thin'+(h?' fsm-hot':'')},svg);
  if(s.out!=null){stext(svg,s.label||k,{x:s.x,y:s.y-3,class:'dg-txt','text-anchor':'middle'});el('path',{d:`M${s.x-r+6},${s.y+2}H${s.x+r-6}`,class:'dg-wire thin'},svg);stext(svg,s.out,{x:s.x,y:s.y+17,class:'dg-txt','text-anchor':'middle'})}
  else stext(svg,s.label||k,{x:s.x,y:s.y+5,class:'dg-txt','text-anchor':'middle'})}
 return svg};

/* ---------- headings ----------
   The heading font has no ₀–₉ and ⁻¹: the browser borrowed them from another font and they looked out of place.
   Real <sub>/<sup> keep the heading's own digits, so „F₀“ can be written normally in the text. */
const SUBD='₀₁₂₃₄₅₆₇₈₉',SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹';
S.typesetHooks.push(root=>{if(!root.querySelectorAll)return;for(const h of root.querySelectorAll('h1,h2,h3')){if(!/[₀-₉⁰¹²³⁴-⁹⁻⁺]/.test(h.textContent))continue;
 const w=D.createTreeWalker(h,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())if(!w.currentNode.parentElement.closest('.tex,.katex,sub,sup,code'))ns.push(w.currentNode);
 for(const n of ns){const ps=n.nodeValue.split(/([₀-₉]+|[⁰¹²³⁴-⁹⁻⁺]+)/);if(ps.length<2)continue;const f=D.createDocumentFragment();
  ps.forEach((t,i)=>{if(!t)return;if(i%2===0){f.append(t);return}const sb=SUBD.includes(t[0]),e=D.createElement(sb?'sub':'sup');e.textContent=[...t].map(c=>c==='⁻'?'−':c==='⁺'?'+':(sb?SUBD:SUPD).indexOf(c)).join('');f.append(e)});n.replaceWith(f)}}});

/* ---------- typeset ---------- */
const core=root=>{wrapMath(root);renderMath(root);code(root);figs(root);
 for(const h of S.typesetHooks)try{h(root)}catch(e){console.warn(e)}};
/* Prepare all chapters before the guide is shown. Subject demos may register
   callbacks before the guide script starts preparation. */
const LAZY=/\/guide\.html$/.test(location.pathname)&&!!D.body&&D.querySelectorAll('body>section.band[id]').length>1;
const COLD='section.band:not([data-hot])';
S.lazy=LAZY;
S.cold=el=>LAZY&&!!(el&&el.closest&&el.closest(COLD));
const waitQ=new Map();
S.whenHot=(el,f)=>{const sec=LAZY&&el&&el.closest&&el.closest(COLD);if(!sec)return f();
 const q=waitQ.get(sec)||[];q.push(f);waitQ.set(sec,q)};
S.heat=sec=>{if(!LAZY||!sec||sec.dataset.hot)return;sec.dataset.hot='1';core(sec);
 const q=waitQ.get(sec);if(q){waitQ.delete(sec);for(const f of q)try{f()}catch(e){console.warn(e)}}
 if(S.gloss)S.gloss(sec)
};
S.heatAll=()=>{if(LAZY)for(const sec of D.querySelectorAll('body>'+COLD))S.heat(sec)};
S.whenPrepared=async()=>{
 if(needP.katex)await needP.katex.catch(()=>{});
 if(needP.hljs)await needP.hljs.catch(()=>{});
 while(mathScheduled||mathQueue.size)await new Promise(r=>setTimeout(r,16));
 await Promise.all([...D.querySelectorAll('figure.fig img')].map(img=>img.decode?img.decode().catch(()=>{}):Promise.resolve()));
 if(D.fonts)await D.fonts.ready;
};
S.typeset=root=>{root=root||D.body;if(!root)return;
 if(LAZY){if(S.cold(root))return;
  /* a root holding cold chapters (the whole page): only the parts outside them */
  if(root.querySelector&&root.querySelector(COLD)){for(const ch of [...root.children])S.typeset(ch);return}}
 core(root)};
/* declarative, no JS: <div data-blocks='{…JSON…}'></div>, data-wave, data-logic, data-kmap, data-fsm the same way */
S.typesetHooks.push(root=>{for(const [a,f] of [['blocks',S.blocks],['wave',S.wave],['logic',S.logic],['kmap',S.kmap],['fsm',S.fsm]])for(const e of root.querySelectorAll(`[data-${a}]:not([data-done])`)){e.dataset.done='1';try{f(e,JSON.parse(e.getAttribute('data-'+a)))}catch(err){console.warn('Chybný data-'+a,err.message);e.textContent='Chyba v data-'+a+': '+err.message}}});
/* script at the end of <body> → the content above already exists, process it now (before the glossary) */
if(IN_BODY||D.readyState!=='loading')S.typeset(D.body);
D.addEventListener('DOMContentLoaded',()=>S.typeset(D.body));
})();
