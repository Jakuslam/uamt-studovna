/* Studovna – core shared by every page.
   Studovna.subject   – subject id (from <html data-subject> or ?p=…)
   Studovna.store     – localStorage with keys namespaced per subject
   Studovna.post / onMessage – messages between the subject frame and the guide / drill
   Studovna.load      – sequential script loading (works from disk via file:// too);
                        onError(src) returning true = continue with the next file
   Studovna.theme     – light / dark mode (dark by default, shared by the whole site)
   Studovna.defineSubject – subject metadata: page title, subject colours */
(function(){
const S=window.Studovna=window.Studovna||{};
const ok=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9-]{0,40}$/.test(v);
let p=document.documentElement.dataset.subject;
if(!ok(p)){try{p=new URLSearchParams(location.search).get('p')}catch(e){p=''}}
S.subject=ok(p)?p:'';
S.key=n=>'studovna:'+(S.subject||'_')+':'+n;
/* storage keys renamed to English: read the legacy key once and move it */
const LEGACY={required:'penzum',cards:'karticky',scroll:'pozice'};
S.store={get(k,d){try{let v=localStorage.getItem(S.key(k));if(v==null&&LEGACY[k]){const o=localStorage.getItem(S.key(LEGACY[k]));if(o!=null){v=o;localStorage.setItem(S.key(k),o);localStorage.removeItem(S.key(LEGACY[k]))}}return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(S.key(k),JSON.stringify(v))}catch(e){}}};
S.inFrame=window.parent!==window;
/* self-heal after a deploy (see index.html): on the first script error refetch this page's files past the cache and reload, at most once a minute */
if(location.protocol!=='file:')addEventListener('error',e=>{if(!(e instanceof ErrorEvent))return;try{const k='studovna:heal',t=+sessionStorage.getItem(k)||0;if(Date.now()-t<6e4)return;sessionStorage.setItem(k,String(Date.now()))}catch(_){return}
 const u=[location.href.split('#')[0],...[...document.querySelectorAll('script[src],link[rel=stylesheet][href]')].map(n=>n.src||n.href).filter(x=>x.startsWith(location.origin))];
 Promise.all(u.map(x=>fetch(x,{cache:'reload'}).catch(()=>{}))).then(()=>location.reload())});
S.post=(type,data)=>{if(S.inFrame)parent.postMessage(Object.assign({studovna:type},data||{}),'*')};
const H={};S.onMessage=(type,fn)=>{(H[type]=H[type]||[]).push(fn)};
addEventListener('message',e=>{const d=e.data;if(!d||typeof d!=='object'||typeof d.studovna!=='string')return;if(S.inFrame&&e.source!==parent&&!(d.studovna==='issueCtx'&&[...document.querySelectorAll('iframe')].some(f=>f.contentWindow===e.source)))return;(H[d.studovna]||[]).forEach(f=>f(d,e))});
/* ---------- light / dark mode ---------- */
const TK='studovna:theme',root=document.documentElement;
const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
/* the visitor's own choice; before the first use of the switch the setting of the browser / system decides, live */
const sysLight=matchMedia('(prefers-color-scheme: light)');
const savedTheme=()=>{try{const v=localStorage.getItem(TK);return v==='light'||v==='dark'?v:''}catch(e){return ''}};
const readTheme=()=>savedTheme()||(sysLight.matches?'light':'dark');
function paint(){const t=root.dataset.theme==='light'?'light':'dark';document.querySelectorAll('[data-theme-toggle]').forEach(b=>{b.innerHTML=t==='dark'?SUN:MOON;const l=t==='dark'?'Přepnout na světlý režim':'Přepnout na tmavý režim';b.setAttribute('aria-label',l);b.title=l})}
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* all same-origin windows of this page (hub → subject → guide/drill), top first; on file:// only this one */
function topWin(){let w=window;try{while(w.parent!==w&&w.parent.document)w=w.parent}catch(e){}return w}
let sealed=false;/* a frame we cannot reach (file://, foreign page) – then no view transition: Chrome can crash on it */
function tree(w,out=[]){out.push(w);for(let i=0;i<w.frames.length;i++){try{if(w.frames[i].document)tree(w.frames[i],out);else sealed=true}catch(e){sealed=true}}return out}
S.theme={get:()=>root.dataset.theme==='light'?'light':'dark',
 /* local: this document only (used when a theme change spreads through the frames) */
 local(t){const ch=root.dataset.theme!==t;root.dataset.theme=t;paint();if(ch)document.dispatchEvent(new Event('studovna:theme'))},
 set(t,save){t=t==='light'?'light':'dark';if(save!==false){try{localStorage.setItem(TK,t)}catch(e){}}
  if(root.dataset.theme===t){paint();return}
  /* every frame switches in the same task, so the hub, the side panel, the guide and the drill change in one frame;
     a short cross-fade (View Transitions) over the top document makes it soft. Frames on file:// get it by message. */
  sealed=location.protocol==='file:';const top=topWin(),all=tree(top);if(top!==window.top)sealed=true;const run=()=>all.forEach(w=>{try{const th=w.Studovna&&w.Studovna.theme;if(th&&typeof th.local==='function')th.local(t);else if(w===window)S.theme.local(t);else w.document.documentElement.dataset.theme=t}catch(e){}});
  const d=top.document;if(!sealed&&d.startViewTransition&&!calm()&&!d.hidden&&!d.documentElement.classList.contains('vt-busy')){d.documentElement.classList.add('vt-busy');d.startViewTransition(run).finished.finally(()=>d.documentElement.classList.remove('vt-busy'))}else run()},
 toggle(){S.theme.set(S.theme.get()==='dark'?'light':'dark')}};
root.dataset.theme=readTheme();
if(S.inFrame)root.classList.add('in-frame');
/* inside the subject frame the frame controls the theme */
S.onMessage('theme',d=>S.theme.set(d.v||readTheme(),false));
addEventListener('storage',e=>{if(e.key===TK)S.theme.set(readTheme(),false)});
if(sysLight.addEventListener)sysLight.addEventListener('change',()=>{if(!savedTheme())S.theme.set(readTheme(),false)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-theme-toggle]');if(b){e.preventDefault();S.theme.toggle()}});
/* ---------- shared subject accent palettes ----------
   Each accent has light/dark shades. The default keeps the subject's own colours. */
const PK='studovna:palette',CK='studovna:customPalette';
/* Keep the brand hues in light mode; lift dark variants only when needed
   for contrast against the shared dark background. */
const palettes=[
 {name:'Původní barvy'},
 {name:'CEITEC',acc:['#7ac143','#7ac143'],acc2:['#e4002b','#e4002b']},
 {name:'ÚSI',acc:['#201547','#a598d7'],acc2:['#e4002b','#e4002b']},
 {name:'CESA',acc:['#009ca6','#009ca6'],acc2:['#e4002b','#e4002b']},
 {name:'VUT',acc:['#0066cc','#0e87ff'],acc2:['#e4002b','#e4002b']},
 /* Faculty light shades follow the VUT visual identity manual, chapter 02.02. */
 {name:"FA",acc:["#7a99ac","#7a99ac"],acc2:["#e4002b","#e4002b"]},
 {name:"FAST",acc:["#658d1b","#6b951c"],acc2:["#e4002b","#e4002b"]},
 {name:"FEKT",acc:["#003da5","#3b84ff"],acc2:["#e4002b","#e4002b"]},
 {name:"FSI",acc:["#004f71","#0091cf"],acc2:["#e4002b","#e4002b"]},
 {name:"FCH",acc:["#00ab8e","#00ab8e"],acc2:["#e4002b","#e4002b"]},
 {name:"FaVU",acc:["#e782a9","#e782a9"],acc2:["#e4002b","#e4002b"]},
 {name:"FIT",acc:["#00a9e0","#00a9e0"],acc2:["#e4002b","#e4002b"]},
 {name:"FP",acc:["#8246af","#a474c7"],acc2:["#e4002b","#e4002b"]}
];
const CUSTOM=palettes.length,defaultCustom={acc:['#673ab7','#c5a5ff'],acc2:['#ad354d','#ff91a4']};
const validCustom=c=>!!c&&['acc','acc2'].every(k=>Array.isArray(c[k])&&c[k].length===2&&c[k].every(v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)));
const validIndex=n=>Number.isInteger(n)&&n>=0&&n<=CUSTOM;
const readCustom=()=>{try{const c=JSON.parse(localStorage.getItem(CK)||'null');return validCustom(c)?c:defaultCustom}catch(e){return defaultCustom}};
const readPalette=()=>{try{const n=Number(localStorage.getItem(PK)||0);return validIndex(n)?n:0}catch(e){return 0}};
let paletteIndex=readPalette(),customPalette=readCustom();
root.classList.toggle('custom-palette',!!paletteIndex);
function luminance(hex){
 const c=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
 return .2126*c[0]+.7152*c[1]+.0722*c[2];
}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function inkOn(c){return contrast(c,'#ffffff')>=contrast(c,'#10191e')?'#ffffff':'#10191e'}
S.subjectColors=m=>{
 const p=paletteIndex===CUSTOM?customPalette:palettes[paletteIndex];
 return paletteIndex?{...(m&&m.colors||{}),acc:p.acc2,acc2:p.acc,onAcc:p.acc2.map(inkOn),onAcc2:p.acc.map(inkOn)}:(m&&m.colors||{});
};
function applyPalette(){
 root.classList.toggle('custom-palette',!!paletteIndex);
 if(S.meta){
  for(const k of ['--acc','--acc2','--on-acc','--on-acc2'])root.style.removeProperty(k);
  for(const [k,v] of S.colorDecls(S.subjectColors(S.meta),['acc','acc2','onAcc','onAcc2']))root.style.setProperty(k,v);
 }
 if(root.dataset.page==='hub'){
  for(const k of ['--acc','--acc2','--on-acc','--on-acc2'])root.style.removeProperty(k);
  if(paletteIndex)for(const [k,v] of S.colorDecls(S.subjectColors(null),['acc','acc2','onAcc','onAcc2']))root.style.setProperty(k,v);
 }
 document.dispatchEvent(new Event('studovna:palette'));
}
function forwardPalette(){
 for(let i=0;i<window.frames.length;i++)try{window.frames[i].postMessage({studovna:'paletteUpdate',v:paletteIndex,c:customPalette},'*')}catch(e){}
}
function receivePalette(v,c){
 if(!validIndex(v)||(v===CUSTOM&&!validCustom(c)))return;
 const changed=v!==paletteIndex||(v===CUSTOM&&JSON.stringify(c)!==JSON.stringify(customPalette));
 if(validCustom(c))customPalette=c;
 if(!changed)return;
 paletteIndex=v;applyPalette();forwardPalette();
}
function setPalette(v,c){
 if(!validIndex(v)||(v===CUSTOM&&!validCustom(c)))return;
 try{if(validCustom(c))localStorage.setItem(CK,JSON.stringify(c));localStorage.setItem(PK,String(v))}catch(e){}
 receivePalette(v,c);
}
S.palette={get:()=>paletteIndex,set(v,c){
 if(S.inFrame){S.post('paletteSet',{v,c});return}
 setPalette(v,c)
}};
S.onMessage('paletteSet',(d,e)=>{
 if(![...document.querySelectorAll('iframe')].some(f=>f.contentWindow===e.source))return;
 S.palette.set(d.v,d.c)
});
S.onMessage('paletteUpdate',(d,e)=>{if(S.inFrame&&e.source===parent)receivePalette(d.v,d.c)});
S.onMessage('paletteRequest',(d,e)=>{
 if([...document.querySelectorAll('iframe')].some(f=>f.contentWindow===e.source))
  try{e.source.postMessage({studovna:'paletteUpdate',v:paletteIndex,c:customPalette},'*')}catch(x){}
});
if(S.inFrame)S.post('paletteRequest');
addEventListener('storage',e=>{if(e.key===PK||e.key===CK||e.key===null)receivePalette(readPalette(),readCustom())});
/* Repaint custom canvas content at most once per frame on palette changes.
   Offscreen content is refreshed when it approaches the viewport. */
S.onPaletteFrame=(fn,element)=>{
 let frame=0,dirty=false,visible=!element||!window.IntersectionObserver;
 const schedule=()=>{
  dirty=true;if(!visible||frame)return;
  frame=requestAnimationFrame(()=>{frame=0;if(!visible||!dirty)return;dirty=false;fn()});
 };
 document.addEventListener('studovna:palette',schedule);
 if(element&&window.IntersectionObserver)new IntersectionObserver(entries=>{
  for(const e of entries){visible=e.isIntersecting;if(visible&&dirty)schedule()}
 }).observe(element);
};
/* ---------- full screen: any [data-fs-toggle] button ---------- */
const FS_IN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
const FS_OUT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
/* the subject page opened inside the hub asks the hub, so full screen survives going back to the hub */
const fsViaHub=()=>S.inFrame&&root.dataset.page==='shell';let fsRemote=false;
S.onMessage('fsState',d=>{fsRemote=!!d.on;fsPaint()});
function fsPaint(){const on=!!document.fullscreenElement||(fsViaHub()&&fsRemote),l=on?'Ukončit celou obrazovku':'Celá obrazovka';document.querySelectorAll('[data-fs-toggle]').forEach(b=>{b.innerHTML=on?FS_OUT:FS_IN;b.setAttribute('aria-label',l);b.title=l})}
S.toast=m=>{let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}
 t.textContent=m;t.classList.add('on');clearTimeout(S.toast.tm);S.toast.tm=setTimeout(()=>t.classList.remove('on'),5000)};
document.addEventListener('fullscreenchange',fsPaint);
/* entering / leaving full screen resizes the page and everything reflows at once: a brief veil in the background colour
   (≈ 70 ms in, 220 ms out) hides the jump. View Transitions cannot do this – they stop when the viewport size changes. */
function veil(){let v=document.getElementById('fsVeil');if(!v){v=document.createElement('div');v.id='fsVeil';v.setAttribute('aria-hidden','true');document.body.appendChild(v)}return v}
const frames=n=>new Promise(r=>{const f=()=>--n<=0?r():requestAnimationFrame(f);requestAnimationFrame(f)});
S.fsToggle=async()=>{const v=calm()?null:veil();if(v){v.style.transition='opacity 70ms ease-out';v.classList.add('on')}
 try{if(document.fullscreenElement)await document.exitFullscreen();else{if(!root.requestFullscreen)throw 0;await root.requestFullscreen()}}
 catch(_){S.toast('Prohlížeč celou obrazovku nepovolil. Stiskni F11 (na Macu Ctrl+Cmd+F).')}
 fsPaint();if(v){await new Promise(r=>setTimeout(r,90));await frames(2);v.style.transition='opacity 220ms ease-out';v.classList.remove('on')}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fs-toggle]');if(!b)return;
 if(fsViaHub()){S.post('fs');return}S.fsToggle()});
/* ---------- link to the repository ----------
   <a data-repo-link></a> becomes a round GitHub button (next to the theme switch);
   on pages with <html data-repo-links>, <code> naming a repo file (CONTRIBUTING.md, engine/sim.js, …) links to it on GitHub. */
S.repo='https://github.com/uamt-studenti/uamt-studovna';
S.repoFile=p=>S.repo+(/\/$/.test(p)?'/tree/main/'+p.replace(/\/$/,''):'/blob/main/'+p);
const GH='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
const ROOTF=new Set(['README.md','CONTRIBUTING.md','AGENTS.md','CLAUDE.md','index.html','subject.html']);
const ENGF=new Set(['core.js','content.js','content.css','plot.js','sim.js','guide.css','drill.js','drill-api.js','drill.html','glossary.js','search.js','tokens.css','check.html','components.html']);
const repoPath=t=>{if(/[<>*\s]|&lt;/.test(t))return null;if(ROOTF.has(t))return t;
 if(/^(engine|subjects|templates|tools)(\/[\w.-]+)*\/?$/.test(t))return t;
 if(root.dataset.page==='components'&&ENGF.has(t))return 'engine/'+t;return null};
S.repoLinks=(r=document)=>{r.querySelectorAll('[data-repo-link]').forEach(a=>{a.href=S.repo;a.target='_blank';a.rel='noopener';if(!a.innerHTML.trim())a.innerHTML=GH;a.setAttribute('aria-label','Repozitář na GitHubu');a.title='Repozitář na GitHubu'});
 if(!root.hasAttribute('data-repo-links'))return;
 r.querySelectorAll('code').forEach(c=>{if(c.closest('a,pre'))return;const p=repoPath(c.textContent.trim());if(!p)return;const a=document.createElement('a');a.href=S.repoFile(p);a.target='_blank';a.rel='noopener';a.className='repo-file';a.title='Otevřít '+p+' na GitHubu';c.replaceWith(a);a.appendChild(c)})};
/* ---------- report an issue ----------
   <a data-issue-link></a> becomes a round button that opens a new GitHub issue pre-filled with the page, the section the reader is looking at
   (in the subject shell: the visible guide/drill frame) and a short template – the reader only describes the problem. */
const ISS='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2.75 1h10.5C14.22 1 15 1.78 15 2.75v7.5c0 .97-.78 1.75-1.75 1.75H8.06l-2.57 2.57A1.46 1.46 0 0 1 3 13.54V12h-.25A1.75 1.75 0 0 1 1 10.25v-7.5C1 1.78 1.78 1 2.75 1Zm0 1.5a.25.25 0 0 0-.25.25v7.5c0 .14.11.25.25.25h1c.41 0 .75.34.75.75v2.19l2.72-2.72a.75.75 0 0 1 .53-.22h5.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"/><path d="M8 3.6c.41 0 .75.34.75.75v2.6a.75.75 0 0 1-1.5 0v-2.6c0-.41.34-.75.75-.75Z"/><circle cx="8" cy="8.9" r=".9"/></svg>';
/* what the reader is looking at in window w (a page, or the guide/drill frame): title and the „Kde“ field */
S.issueCtx=(w=window)=>{
 const d=w.document,L=w.location,cl=t=>(t||'').replace(/\s+/g,' ').trim(),cut=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t,pg=d.documentElement.dataset.page||'',m=L.pathname.match(/(?:^|\/)((?:subjects|engine)\/.*|[\w-]+\.html)$/);
 const WS=w.Studovna||S,meta=WS.meta||(WS.subjects||{})[WS.subject]||null;let id=meta&&meta.id||(L.pathname.match(/\/subjects\/([^/]+)\//)||[])[1];if(!id)try{id=new URLSearchParams(location.search).get('p')}catch(e){}
 const code=meta&&meta.code||(id?id.toUpperCase():''),subj=code?code+(meta&&meta.name?' – '+meta.name:''):'';
 let where='',anchor=L.hash,lines=[];
 if(pg==='drill'){
  /* the drill: topic, type, the question as shown (also generated numbers), its options and, if answered, the feedback */
  const c=w.__drill&&w.__drill.cur,mt=[...d.querySelectorAll('#meta span')].map(x=>cl(x.textContent)),q=d.getElementById('q'),ans=d.getElementById('ans'),fb=d.getElementById('fb');
  where='Drill'+(mt[0]?' › '+mt[0]:'');anchor='';
  lines.push(`**Otázka:** ${cut(cl(q&&q.textContent),400)}`);
  /* options as shown; the reader's answer: chosen options marked ✓, each match row with the picked right side, the order as arranged */
  const O=ans?[...ans.querySelectorAll('.opt')]:[],M=ans?[...ans.querySelectorAll('.mrow')]:[],R=ans?[...ans.querySelectorAll('.orow')]:[];
  if(O.length){lines.push('**Možnosti:** '+O.map((o,i)=>`${i+1}) ${cut(cl(o.lastElementChild?o.lastElementChild.textContent:o.textContent),120)}`).join(' · '));
   /* the chosen options: from the drill's own state (after checking, the „selected“ look is replaced by ok/bad colours) */
   let ch=[];try{const sl=w.__drill&&w.__drill.sel;if(Array.isArray(sl))ch=sl.map(i=>i+1)}catch(x){}if(!ch.length)ch=O.map((o,i)=>o.classList.contains('sel')?i+1:0).filter(Boolean);if(ch.length)lines.push('**Moje odpověď:** '+ch.join(', '))}
  if(M.length){const all=M.every(r=>{const x=r.querySelector('select');return x?!x.value:!r.querySelector('.mpick')});
   lines.push((all?'**Přiřaď:**\n':'**Moje přiřazení:**\n')+M.map(r=>{const l=r.querySelector(':scope>div'),x=r.querySelector('select'),pk=r.querySelector('.mpick'),v=x&&x.value?cl(x.options[x.selectedIndex].text):pk?cl(pk.textContent):'—';return `- ${cut(cl(l&&l.textContent),100)}${all?'':' → '+cut(v,100)}`}).join('\n'));
   {const x=M[0].querySelector('select'),rt=x?[...x.options].slice(1).map(o=>o.text):(c&&c.rights)||[];if(rt.length)lines.push('**Nabídka:** '+rt.map(o=>cut(cl(o),80)).join(' · '))}}
  if(R.length)lines.push('**Moje pořadí:** '+R.map((o,i)=>`${i+1}. ${cut(cl((o.querySelector('span')||o).textContent),100)}`).join(' · '));
  if(mt[1])lines.push(`**Typ:** ${mt.slice(1).join(', ')}`);
  const ni=d.getElementById('numIn');if(ni&&ni.value)lines.push(`**Moje odpověď:** ${cut(ni.value,40)}`);
  if(fb&&cl(fb.textContent))lines.push(`**Vyhodnocení:** ${cut(cl(fb.innerText),300)}`);
  if(c)lines.push(`**ID:** téma \`${c.t}\`, otázka č. ${c.gi} v questions.js`)}
 else{
  /* the guide or another page: the heading path (h2 › h3 › h4) above the top edge of the view; above the first chapter = the intro */
  const H=[...d.querySelectorAll('h1,h2,h3,h4')].filter(h=>h.offsetParent&&!h.closest('nav,aside,header.band .corner'));let path=[],idh=null;
  /* the hub: card titles are subjects side by side, not sections – report just the hub */
  if(pg!=='hub')for(const h of H){if(h.getBoundingClientRect().top>120)break;const lv=+h.tagName[1];path=path.filter(x=>x.lv<lv);const sc=h.closest('section[id]');path.push({lv,t:cut(cl(h.textContent),80),id:h.id||(lv===2&&sc?sc.id:'')})}
  if(path.length&&path[path.length-1].lv>1){path=path.filter(x=>x.lv>1);for(const x of path)if(x.id)idh=x;anchor=idh?'#'+idh.id:''}else{path=[];anchor=''}
  const kind=pg==='hub'?'Rozcestník':/guide\.html$/.test(L.pathname)?'Příručka':pg==='components'?'Komponenty':cl(d.title);
  where=[kind+(path.length||pg==='hub'?'':' › úvod'),...path.map(x=>x.t)].join(' › ')}
 const web=/^https?:$/.test(L.protocol)&&!/^(localhost|127\.|\[::1\])/.test(L.hostname),link=(web?L.origin+L.pathname:(m?m[1]:L.pathname))+L.search+anchor;
 const last=where.split(' › ').filter(x=>x!=='úvod').pop().replace(/ › úvod$/,''),title=(code?'['+code+'] ':'')+cut(last,70)+': ';
 /* the form .github/ISSUE_TEMPLATE/report.yml: fields are prefilled by their id; the type stays empty on purpose (required, the reporter picks it) */
 const ctx=(subj?`**Předmět:** ${subj}\n`:'')+`**Kde:** ${where}\n`+(lines.length?lines.join('\n')+'\n':'')+`**Odkaz:** ${link}\n**Prostředí:** ${S.envInfo()}`;
 return {title,where:ctx}};
/* the reader's environment for bug reports – only what can break the page: browser and version, system, phone/tablet/computer,
   window size and pixel density, theme, opened from disk. Nothing personal; the reader sees it in the form and can delete it. */
S.envInfo=()=>{const ua=navigator.userAgent||'',m=(re,i=1)=>(ua.match(re)||[])[i];let br='?';
 if(m(/Edg\/(\d+)/))br='Edge '+m(/Edg\/(\d+)/);else if(m(/OPR\/(\d+)/))br='Opera '+m(/OPR\/(\d+)/);else if(m(/Firefox\/(\d+)/))br='Firefox '+m(/Firefox\/(\d+)/);
 else if(m(/SamsungBrowser\/(\d+)/))br='Samsung Internet '+m(/SamsungBrowser\/(\d+)/);else if(m(/(?:Chrome|CriOS)\/(\d+)/))br='Chrome '+m(/(?:Chrome|CriOS)\/(\d+)/);
 else if(m(/Version\/([\d.]+).*Safari/))br='Safari '+m(/Version\/([\d.]+).*Safari/);
 const os=/Windows NT 10/.test(ua)?'Windows 10/11':/Windows/.test(ua)?'Windows':/Android ([\d.]+)/.test(ua)?'Android '+m(/Android ([\d.]+)/):/iPhone|iPad|iPod/.test(ua)?'iOS '+(m(/OS (\d+)_/)||''):/Mac OS X/.test(ua)?(navigator.maxTouchPoints>1?'iPadOS':'macOS'):/CrOS/.test(ua)?'ChromeOS':/Linux/.test(ua)?'Linux':'?';
 const touch=matchMedia('(pointer: coarse)').matches,dev=/iPad|Tablet/.test(ua)||(os==='iPadOS')?'tablet':/Mobi|iPhone|Android/.test(ua)?'mobil':touch?'dotykové zařízení':'počítač';
 const dpr=(window.devicePixelRatio||1),th=root.dataset.theme==='light'?'světlý':'tmavý';
 return `${br} · ${os} · ${dev} · okno ${innerWidth} × ${innerHeight} px · zvětšení ${String(+dpr.toFixed(2)).replace('.',',')}× · ${th} motiv`+(location.protocol==='file:'?' · otevřeno ze souboru':'')};
/* in the subject shell the visible frame is read directly; where the browser forbids that (pages opened from disk, file://)
   the frame describes itself by a message – asked for when the pointer reaches the button, answered within milliseconds */
const visFrame=()=>document.querySelector('iframe[role=tabpanel]:not([aria-hidden=true])');let frameCtx=null;
S.issueUrl=()=>{const f=visFrame();let c=null;
 if(f){try{if(f.contentDocument&&f.contentWindow.location.href!=='about:blank')c=S.issueCtx(f.contentWindow)}catch(e){}if(!c&&frameCtx&&frameCtx.src===f.contentWindow)c=frameCtx.c}
 c=c||S.issueCtx(window);return S.repo+'/issues/new?'+new URLSearchParams({template:'report.yml',...c})};
S.onMessage('issueCtx?',(d,e)=>{try{e.source.postMessage({studovna:'issueCtx',c:S.issueCtx(window)},'*')}catch(x){}});
S.onMessage('issueCtx',(d,e)=>{if(!d.c||typeof d.c.title!=='string')return;frameCtx={src:e.source,c:{title:d.c.title,where:String(d.c.where||'')}};});
const askFrame=()=>{const f=visFrame();if(f)try{f.contentWindow.postMessage({studovna:'issueCtx?'},'*')}catch(e){}};
S.issueLinks=(r=document)=>r.querySelectorAll('[data-issue-link]').forEach(a=>{a.href=S.repo+'/issues/new?template=report.yml';a.target='_blank';a.rel='noopener';if(!a.innerHTML.trim())a.innerHTML=ISS;
 a.setAttribute('aria-label','Nahlásit chybu nebo nápad (GitHub issue)');a.title='Nahlásit chybu nebo nápad (GitHub issue)';
 /* the link itself stays short (the status bar shows just the repo's issue form); the prefilled address is built only on click.
    Hover/focus only asks a framed guide/drill (file://) to describe itself, so the answer is ready by the click. */
 const go=e=>{if(e.type==='auxclick'&&e.button!==1)return;let u;try{u=S.issueUrl()}catch(x){return}e.preventDefault();window.open(u,'_blank','noopener')};
 ['pointerenter','focus'].forEach(ev=>a.addEventListener(ev,askFrame));a.addEventListener('click',go);a.addEventListener('auxclick',go)});
const PALETTE_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.6-3.9 1.7 1.7 0 0 1 1.2-2.9h1.5A3.5 3.5 0 0 0 21 10.7C21 6.4 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/></svg>';
function paletteControls(){
 document.querySelectorAll('[data-theme-toggle]').forEach(theme=>{
  const b=document.createElement('button');b.type='button';b.className=theme.className;b.dataset.paletteToggle='';
  b.innerHTML=PALETTE_ICON;b.title='Výběr akcentových barev';b.setAttribute('aria-label',b.title);
  b.setAttribute('aria-expanded','false');theme.before(b);
  b.addEventListener('click',()=>openPalette(b));
 });
}
let palettePanel=null,paletteButton=null;
function closePalette(focus=false){
 if(!palettePanel)return;
 palettePanel.querySelector('.palette-editor')?.dispatchEvent(new Event('palette:dispose'));
 palettePanel.remove();palettePanel=null;paletteButton.setAttribute('aria-expanded','false');
 if(focus)paletteButton.focus();paletteButton=null;
}
function placePalette(){
 if(!palettePanel||!paletteButton)return;
 const r=paletteButton.getBoundingClientRect(),side=paletteButton.closest('#side,.foot')?.closest('#side');
 const bounds=side?side.getBoundingClientRect():{left:0,right:innerWidth,top:0,bottom:innerHeight};
 const left=Math.max(8,bounds.left+8),right=Math.min(innerWidth-8,bounds.right-8);
 const top=Math.max(8,bounds.top+8),bottom=Math.min(innerHeight-8,r.top-8);
 palettePanel.style.width=Math.max(0,Math.min(260,right-left))+'px';
 palettePanel.style.maxHeight=Math.max(48,bottom-top)+'px';
 const box=palettePanel.getBoundingClientRect();
 palettePanel.style.left=Math.max(left,Math.min(right-box.width,r.left+(r.width-box.width)/2))+'px';
 palettePanel.style.top=Math.max(top,bottom-box.height)+'px';
}
function markPalette(panel,index){
 panel.querySelectorAll('.palette-option').forEach(b=>{
  const selected=Number(b.dataset.index)===index;
  b.setAttribute('aria-pressed',String(selected));b.querySelector('.palette-swatch').classList.toggle('chosen',selected);
 });
}
function customEditor(panel){
 panel.querySelector('.palette-editor')?.remove();
 const editor=document.createElement('div');editor.className='palette-editor';
 const header=document.createElement('div');header.className='palette-editor-row';
 const heading=document.createElement('strong');heading.textContent='Vlastní akcenty';header.append(heading);
 for(const [icon,label] of [[SUN,'Světlý režim'],[MOON,'Tmavý režim']]){
  const cell=document.createElement('span');cell.className='palette-mode-icon';cell.innerHTML=icon;
  cell.setAttribute('role','img');cell.setAttribute('aria-label',label);cell.title=label;header.append(cell);
 }
 editor.append(header);
 const draft={acc:[...customPalette.acc],acc2:[...customPalette.acc2]},buttons=[];
 let pending=0,picker=null;
 function dismissPicker(e){
  if(e.target.closest?.('[data-theme-toggle]'))return;
  if(picker&&!picker.contains(e.target)){
   picker.remove();picker=null;
   buttons.forEach(b=>b.setAttribute('aria-pressed','false'));
  }
  if(editor.contains(e.target)){placePalette();return}
  editor.dispatchEvent(new Event('palette:dispose'));editor.remove();placePalette();
 }
 document.addEventListener('click',dismissPicker,true);
 editor.addEventListener('palette:dispose',()=>{
  if(pending){cancelAnimationFrame(pending);pending=0}
  document.removeEventListener('click',dismissPicker,true);
 });
 function applyDraft(){
  if(pending){cancelAnimationFrame(pending);pending=0}
  S.palette.set(CUSTOM,{acc:[...draft.acc],acc2:[...draft.acc2]});markPalette(panel,CUSTOM);
 }
 function queueDraft(){if(!pending)pending=requestAnimationFrame(()=>{pending=0;applyDraft()})}
 const toRGB=hex=>hex.slice(1).match(/../g).map(x=>parseInt(x,16));
 function toHSV(hex){
  const [r,g,b]=toRGB(hex).map(v=>v/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
  let h=0;
  if(d){if(max===r)h=((g-b)/d)%6;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4}
  return [(h*60+360)%360,max?d/max:0,max];
 }
 function toHex(h,s,v){
  const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;
  const rgb=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
  return '#'+rgb.map(n=>Math.round((n+m)*255).toString(16).padStart(2,'0')).join('');
 }
 function openRGB(k,i,button){
  const mode=i?'dark':'light';if(S.theme.get()!==mode)S.theme.set(mode);
  if(picker)picker.remove();
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
  picker=document.createElement('div');picker.className='palette-rgb';
  let [h,s,v]=toHSV(draft[k][i]);
  const area=document.createElement('div');area.className='palette-sv';area.tabIndex=0;
  area.setAttribute('role','slider');area.setAttribute('aria-label','Sytost a jas barvy');
  area.setAttribute('aria-valuemin','0');area.setAttribute('aria-valuemax','100');
  const marker=document.createElement('span');marker.className='palette-sv-marker';area.append(marker);
  const hue=document.createElement('input');hue.type='range';hue.className='palette-hue';
  hue.min='0';hue.max='359';hue.value=h;hue.setAttribute('aria-label','Odstín');
  const hex=document.createElement('input');hex.type='text';hex.className='palette-hex';
  hex.maxLength=7;hex.setAttribute('aria-label','HEX barva');
  function paint(apply){
   const color=toHex(h,s,v);area.style.setProperty('--hue',String(h));
   marker.style.left=(s*100)+'%';marker.style.top=((1-v)*100)+'%';
   area.setAttribute('aria-valuenow',String(Math.round(v*100)));
   area.setAttribute('aria-valuetext','Sytost '+Math.round(s*100)+' %, jas '+Math.round(v*100)+' %');
   hue.value=Math.round(h);hex.value=color;
   if(apply){draft[k][i]=color;button.style.backgroundColor=color;queueDraft()}
  }
  function point(e){
   const r=area.getBoundingClientRect();
   s=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
   v=1-Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));paint(true);
  }
  area.addEventListener('pointerdown',e=>{e.preventDefault();area.setPointerCapture(e.pointerId);point(e)});
  area.addEventListener('pointermove',e=>{if(area.hasPointerCapture(e.pointerId))point(e)});
  area.addEventListener('keydown',e=>{
   const step=e.shiftKey?.1:.01;
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();s=Math.max(0,Math.min(1,s+(e.key==='ArrowRight'?step:e.key==='ArrowLeft'?-step:0)));
   v=Math.max(0,Math.min(1,v+(e.key==='ArrowUp'?step:e.key==='ArrowDown'?-step:0)));paint(true);
  });
  hue.oninput=()=>{h=Number(hue.value);paint(true)};hue.onchange=applyDraft;
  hex.onchange=()=>{
   let value=hex.value.trim();if(!value.startsWith('#'))value='#'+value;
   if(/^#[0-9a-f]{6}$/i.test(value)){[h,s,v]=toHSV(value);paint(true);applyDraft()}else paint(false);
  };
  picker.append(area,hue,hex);editor.prepend(picker);paint(false);placePalette();panel.scrollTop=0;
 }
 for(const [k,label] of [['acc2','První akcent'],['acc','Druhý akcent']]){
  const row=document.createElement('div');row.className='palette-editor-row';
  const name=document.createElement('span');name.textContent=label;row.append(name);
  for(let i=0;i<2;i++){
   const button=document.createElement('button');button.type='button';button.className='palette-color-field';
   button.style.backgroundColor=draft[k][i];button.setAttribute('aria-label',label+(i?' v tmavém režimu':' ve světlém režimu'));
   button.setAttribute('aria-pressed','false');button.onclick=()=>openRGB(k,i,button);
   buttons.push(button);row.append(button);
  }
  editor.append(row);
 }
 panel.prepend(editor);placePalette();panel.scrollTop=0;
}
function openPalette(button){
 if(paletteButton===button){closePalette();return}
 closePalette();paletteButton=button;
 const panel=document.createElement('div');palettePanel=panel;panel.className='palette-panel';
 panel.setAttribute('role','group');panel.setAttribute('aria-label','Akcentové barvy');
 /* Keep stored palette indices stable while ordering the choices by prominence. */
 const order=[0,4,...Array.from({length:CUSTOM-5},(_,i)=>i+5),3,2,1,CUSTOM];
 order.forEach(i=>{
  const p=i===CUSTOM?{...customPalette,name:'Vlastní barvy'}:palettes[i];
  const b=document.createElement('button');b.type='button';b.className='palette-option';
  b.dataset.index=String(i);
  b.title=p.name;b.setAttribute('aria-label',p.name);b.setAttribute('aria-pressed',String(i===paletteIndex));
  const swatch=document.createElement('span');swatch.className='palette-swatch';
  const dark=S.theme.get()==='dark'?1:0;
  swatch.style.background=i?'linear-gradient(135deg,'+p.acc2[dark]+' 50%,'+p.acc[dark]+' 50%)':
   'conic-gradient(var(--vut),var(--fekt),#009e73,#e69f00,var(--vut))';
  if(i>0&&i!==CUSTOM)swatch.dataset.paletteIndex=String(i);
  if(i===0||i===CUSTOM){
   swatch.classList.add('palette-action');
   swatch.innerHTML=i===0
    ?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6V4h12v12h-2"/><rect x="4" y="8" width="12" height="12" rx="1.5"/><path d="M7 16h6"/></svg>'
    :'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h8m4 0h4M4 17h4m4 0h8"/><circle cx="14" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
  }
  if(i===paletteIndex)swatch.classList.add('chosen');
  b.append(swatch);panel.append(b);
  b.onclick=()=>{
   if(i===CUSTOM){
    S.palette.set(CUSTOM,customPalette);markPalette(panel,CUSTOM);
    if(!panel.querySelector('.palette-editor'))customEditor(panel);
    return;
   }
   const editor=panel.querySelector('.palette-editor');
   if(editor){editor.dispatchEvent(new Event('palette:dispose'));editor.remove();placePalette()}
   S.palette.set(i);markPalette(panel,i);
  };
 });
 panel.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||!e.target.matches('.palette-option'))return;
  e.preventDefault();const opts=[...panel.querySelectorAll('.palette-option')],i=opts.indexOf(e.target);
  opts[e.key==='Home'?0:e.key==='End'?opts.length-1:(i+(e.key==='ArrowRight'?1:-1)+opts.length)%opts.length].focus();
 });
 document.body.append(panel);button.setAttribute('aria-expanded','true');placePalette();
 panel.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
}
function dismissPaletteOutside(e){
 if(e.target.closest?.('[data-theme-toggle]'))return;
 if(palettePanel&&!palettePanel.contains(e.target)&&!paletteButton.contains(e.target))closePalette();
}
document.addEventListener('studovna:theme',()=>{
 if(!palettePanel)return;
 const dark=S.theme.get()==='dark'?1:0;
 palettePanel.querySelectorAll('[data-palette-index]').forEach(swatch=>{
  const p=palettes[Number(swatch.dataset.paletteIndex)];
  if(p)swatch.style.background='linear-gradient(135deg,'+p.acc2[dark]+' 50%,'+p.acc[dark]+' 50%)';
 });
});
document.addEventListener('pointerdown',dismissPaletteOutside,true);
document.addEventListener('click',dismissPaletteOutside,true);
document.addEventListener('focusin',dismissPaletteOutside,true);
window.addEventListener('blur',()=>setTimeout(()=>{if(!document.activeElement?.matches('input[type=color]'))closePalette()},0));
document.addEventListener('keydown',e=>{if(palettePanel&&e.key==='Escape'){e.preventDefault();e.stopPropagation();closePalette(true)}},true);
addEventListener('resize',placePalette);
addEventListener('scroll',e=>{if(palettePanel&&e.target!==palettePanel&&!palettePanel.contains(e.target))placePalette()},true);
if(window.visualViewport)window.visualViewport.addEventListener('resize',placePalette);
const fab=()=>{fsPaint();if(!S.inFrame&&!document.querySelector('[data-theme-toggle]')&&root.dataset.page!=='check'){const w=document.createElement('div');w.className='fab-stack';
  w.innerHTML='<a class="theme-btn" data-repo-link></a><a class="theme-btn" data-issue-link></a><button type="button" class="theme-btn" data-theme-toggle></button>';document.body.appendChild(w)}paletteControls();paint();S.repoLinks();S.issueLinks()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fab);else fab();
/* Ctrl+K / ⌘K / "/" opens search: on the page itself (S.openSearch) or via the subject frame */
addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase(),t=e.target,typing=t&&(/^(input|textarea|select)$/i.test(t.tagName)||t.isContentEditable);
 if(e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.code==='KeyC'){
  if(S.toggleCalculator){e.preventDefault();if(!e.repeat)S.toggleCalculator()}
  else if(S.inFrame&&['guide','drill'].includes(root.dataset.page)){e.preventDefault();if(!e.repeat)S.post('toggleCalculator')}
  return}
 if(((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&k==='k')||(e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey)){
  if(S.openSearch){e.preventDefault();e.stopPropagation();S.openSearch()}else if(S.inFrame){e.preventDefault();e.stopPropagation();S.post('search')}}},true);
/* subject metadata (subjects/<id>/subject.js) */
S.subjects=S.subjects||{};
/* subject colours: colors:{acc:'#…' or ['#light','#dark'], …}; allowed keys ↓ */
S.colorVars={acc:'--acc',acc2:'--acc2',onAcc:'--on-acc',onAcc2:'--on-acc2',bg:'--bg',ink:'--ink',mut:'--mut',pan:'--pan',pan2:'--pan2',line:'--line'};
const okHex=v=>(Array.isArray(v)&&v.length===2?v:[v]).every(x=>typeof x==='string'&&/^#[0-9a-fA-F]{3,8}$/.test(x));
const cv=v=>Array.isArray(v)?'light-dark('+v[0]+','+v[1]+')':v;
S.colorDecls=(c,only)=>Object.entries(c||{}).filter(([k,v])=>S.colorVars[k]&&(!only||only.includes(k))&&okHex(v)).map(([k,v])=>[S.colorVars[k],cv(v)]);
if(root.dataset.page==='hub'&&paletteIndex)applyPalette();
/* study attributes of a subject (subject.js → study:{…}); keys are code, labels are what the hub shows.
   Every field is optional; S.studyChips gives the labels in a fixed order, S.studyErrors lists invalid values. */
S.STUDY={
 level:{bc:'bakalářské studium',mgr:'navazující magisterské studium'},
 semester:{winter:'zimní semestr',summer:'letní semestr'},
 kind:{required:'povinný','elective-required':'povinně volitelný',elective:'volitelný'}};
/* subject content status (subject.js → status) */
S.STATUS={done:'Vypracovaný',wip:'Rozpracovaný',empty:'Nevypracovaný'};
/* subject groups (subject.js → group), shown as the first chip on the hub tile */
S.GROUPS={'industrial-automation':'Průmyslová automatizace',control:'Řízení',vision:'Počítačové vidění',measurement:'Měření',robotics:'Robotika'};
S.studyErrors=m=>{const s=m&&m.study,e=[];if(m&&m.status!=null&&!S.STATUS[m.status])e.push(`status: „${m.status}“ (povolené: ${Object.keys(S.STATUS).join(', ')})`);if(m&&m.group!=null&&!S.GROUPS[m.group])e.push(`group: „${m.group}“ (povolené: ${Object.keys(S.GROUPS).join(', ')})`);if(!s)return e;if(typeof s!=='object')return e.concat('study musí být objekt');
 for(const k of ['level','semester','kind'])if(s[k]!=null&&!S.STUDY[k][s[k]])e.push(`study.${k}: „${s[k]}“ (povolené: ${Object.keys(S.STUDY[k]).join(', ')})`);
 if(s.year!=null&&!(Number.isInteger(s.year)&&s.year>=1&&s.year<=3))e.push(`study.year: „${s.year}“ (1–3)`);
 if(s.state!=null&&typeof s.state!=='boolean')e.push('study.state: true nebo false');
 for(const k of Object.keys(s))if(!['level','year','semester','kind','state'].includes(k))e.push(`study.${k}: neznámý klíč`);return e};
/* order on the hub tile (most telling first, the tile shows 2 lines): state-exam, level + year in one chip, kind, group, semester.
   s = extra text for the hub search (the full level name behind „Bc.“ / „Ing.“ – the follow-up master's programme at FEKT gives the Ing. title) */
S.studyChips=m=>{const s=(m&&m.study)||{},c=[],lv=S.STUDY.level[s.level],yr=Number.isInteger(s.year)?s.year+'. ročník':'';
 if(s.state===true)c.push({k:'state',t:'státnicový'});
 const sx=lv+(s.level==='mgr'?' inženýrské Ing.':' Bc.');
 if(lv&&yr)c.push({k:'level',t:{bc:'Bc.',mgr:'Ing.'}[s.level]+' '+yr,s:sx});else if(lv)c.push({k:'level',t:lv,s:sx});else if(yr)c.push({k:'year',t:yr});
 if(S.STUDY.kind[s.kind])c.push({k:'kind',t:S.STUDY.kind[s.kind]});
 if(m&&S.GROUPS[m.group])c.push({k:'group',t:S.GROUPS[m.group]});
 if(S.STUDY.semester[s.semester])c.push({k:'semester',t:S.STUDY.semester[s.semester]});return c};
/* name of the subject's must-know set (guide.js required, drill add(…, required, …)): penzum by default,
   a subject may rename it in subject.js → required:{name:'Laboratoře', tag:'laboratoř'} */
S.req=()=>{if(S.meta&&S.meta.required===false)return {none:true,name:'',tag:'',only:'',dot:''};/* required:false = no highlighted set */const r=(S.meta&&S.meta.required)||{};const name=r.name||'Penzum',tag=r.tag||name.toLowerCase();
 return {name,tag,only:'Jen '+name.charAt(0).toLowerCase()+name.slice(1),dot:'obsahuje '+(r.dotTitle||tag)}};
S.defineSubject=m=>{S.subjects[m.id]=m;for(const e of S.studyErrors(m))console.warn(m.id+': '+e);if(m.id!==S.subject)return;S.meta=m;
 for(const [k,v] of S.colorDecls(S.subjectColors(m)))root.style.setProperty(k,v);
 if(m.colors)document.dispatchEvent(new Event('studovna:theme'));
 const pg=root.dataset.page;if(pg&&pg!=='hub')document.title='UAMT studovna: '+m.name+(pg==='drill'?' – drill':pg==='check'?' – kontrola':'');
 if(pg==='shell')S.post('title',{t:document.title})};
/* sequential script loading */
/* all scripts download at once (async=false still runs them in the given order); one after another took a round trip
   each – with tens of subjects the hub waited seconds. onError returning true skips the file, anything else stops onDone. */
S.load=(srcs,onError,onDone)=>{let left=srcs.length,stop=false;const end=()=>{if(--left===0&&!stop&&onDone)onDone()};
 if(!left){if(onDone)onDone();return}
 for(const src of srcs){const s=document.createElement('script');s.src=src;s.async=false;s.onload=end;s.onerror=()=>{if(onError&&onError(src)===true)end();else stop=true};document.body.appendChild(s)}};
S.afterLoad=fn=>{if(document.readyState==='complete')setTimeout(fn,0);else addEventListener('load',fn)};
/* Label only newly inserted table cells. Avoid scanning the entire guide on every DOM update.
   A header with math sets the plain-text label in data-l (the label is taken before KaTeX runs). */
{const label=c=>{if(c.hasAttribute('data-l'))return;const table=c.closest('table');if(!table||!table.rows.length)return;
 let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const h=table.rows[0].cells[i];c.dataset.l=h?(h.dataset.l??h.textContent):''};
 const visit=n=>{if(n.nodeType!==1||n.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
  if(n.matches('.stack td'))label(n);
  for(const c of n.querySelectorAll('.stack td:not([data-l])'))label(c);
  if(n.matches('tr')&&n.closest('.stack'))for(const c of n.querySelectorAll('td:not([data-l])'))label(c);
  if(n.matches('td')&&n.closest('.stack'))label(n)};
 visit(document.documentElement);
 new MutationObserver(ms=>{for(const m of ms){
  const t=m.target.nodeType===1?m.target:m.target.parentElement;
  if(t&&t.closest('.katex,svg,pre,code'))continue;
  for(const n of m.addedNodes)visit(n)
 }}).observe(document,{childList:true,subtree:true})
}
})();
