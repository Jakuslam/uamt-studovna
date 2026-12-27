/* Data for the shared parts of the guide (rendered by engine/guide.js). */
Studovna.guide={
required:[],
exam:[
 ['Přenosy a ustálené stavy',[['Rozhodni, jestli zadaný přenos může být přenosem řízení, poruchy, odchylky nebo akční veličiny – a proč','limitni-vety'],['Spočítej ustálenou odchylku pro skok, rampu nebo poruchu; navrhni zesílení na předepsanou odchylku','odchylka'],['Napiš přenosy rozvětveného obvodu a podmínku invariantnosti vůči poruše','rozvetvene']]],
 ['Frekvenční charakteristiky',[['Do zadané amplitudové charakteristiky dokresli fázi a urči přenos i se zesílením','faze-z-amplitudy'],['Nakresli frekvenční charakteristiku v komplexní rovině pro ω od −∞ do ∞ a vyznač směr růstu ω','komplexni-rovina'],['Z fáze v jednom kmitočtu dopočítej dopravní zpoždění a dokresli fázi','bode-pravidla'],['Odečti z grafu kmitočet řezu, zásobu stability v amplitudě a ve fázi','zasoby']]],
 ['Stabilita',[['Hurwitzovým nebo Routh–Schurovým kritériem urči rozsah parametrů regulátoru, pro který je smyčka stabilní','stabilita'],['Nyquistovým kritériem rozhodni o stabilitě, i když má otevřená smyčka nestabilní póly','nyquist-kriterium'],['Přiřaď frekvenční charakteristiku k jednomu z nabízených přenosů a zdůvodni (znaménko, zpoždění)','nyquist-zjednodusene'],['Kořenovým hodografem urči, pro jaká zesílení je smyčka stabilní a kdy kmitavá','hodograf']]],
 ['Návrh regulátoru',[['Navrhni PID metodou Ziegler–Nicholse (kritické zesílení a perioda z modelu)','zn'],['Navrhni P, PD, PI nebo PID na předepsanou fázovou bezpečnost tvarováním frekvenční charakteristiky','navrh'],['Urči zesílení regulátoru metodou optimálního modulu','om'],['Navrhni regulátor metodou standardních tvarů charakteristického polynomu','whiteley'],['Spočítej lineární integrální kritérium z průběhu odchylky nebo akční veličiny','kriteria']]],
 ['Číslicová regulace',[['Převeď spojitý PID na PSD a napiš diferenční rovnici','psd'],['Z diferenční rovnice nebo odezvy urči typ regulátoru a jeho konstanty','psd-identifikace'],['Zvol periodu vzorkování podle dovoleného zhoršení fáze','perioda'],['Navrhni číslicový korekční člen s konečným počtem kroků','konecny-pozadavky']]],
 ['Vícerozměrové systémy',[['Navrhni regulátor, který zajistí autonomnost a předepsanou ustálenou odchylku','mimo']]]
],
cardTopics:{zaklady:'Smyčka a soustavy',frek:'Frekvenční charakteristiky',reg:'Regulátory a přenosy',stab:'Stabilita',navrh:'Návrh regulátoru',disk:'Číslicová regulace',rozv:'Rozvětvené a MIMO'},
cards:[
 ['zaklady',0,'Jaký je rozdíl mezi ovládáním a regulací?','Ovládání (přímé řízení) počítá zásah dopředu bez měření výstupu – neumí kompenzovat poruchy ani změny soustavy. Regulace měří výstup a reaguje na odchylku w − y.'],
 ['zaklady',0,'Co je regulační odchylka a kdy ji za rozdílovým členem nenajdeš?','e = w − y. Při nejednotkovém přenosu zpětné vazby F_Z je na výstupu rozdílového členu ε = w − F_Z·y, ne e.'],
 ['zaklady',0,'Jak se na přechodové charakteristice pozná soustava s neminimální fází?','Podkmitem – odezva se nejdřív vydá opačným směrem. Příčinou je nula v pravé polorovině.'],
 ['zaklady',0,'Co jsou doba průtahu T_u a doba náběhu T_n?','Úseky vytnuté tečnou v inflexním bodě přechodové charakteristiky: T_u od počátku po průsečík tečny s nulou, T_n mezi průsečíky tečny s nulou a s ustálenou hodnotou.'],
 ['zaklady',0,'Proč se dopravní zpoždění nahrazuje Padého aproximací?','e^(−τp) není podíl polynomů, takže s ním nejde počítat póly uzavřené smyčky ani hodograf. Padé ho nahradí všepropustným členem se stejnou amplitudou 1 a podobnou fází.'],
 ['frek',0,'Kolik dB a stupňů přidá na vysokých kmitočtech stabilní pól, nula, pól vpravo a nula vpravo?','Stabilní pól −20 dB/dek, −90°; nula +20 dB/dek, +90°; pól vpravo −20 dB/dek, +90°; nula vpravo +20 dB/dek, −90°.'],
 ['frek',0,'Jak se v Bodeho grafu z přednášek kreslí fáze?','Do stejného grafu jako amplituda, osa fáze vpravo je obrácená (zápornější výš) a −180° leží na 0 dB; 20 dB odpovídá 90°.'],
 ['frek',0,'Jakou fázi má setrvačný článek ve zlomovém kmitočtu a o kolik se tam skutečná amplituda liší od asymptoty?','−45° a −3 dB.'],
 ['frek',0,'Co určuje počáteční sklon amplitudové charakteristiky?','Počet integrátorů (−20 dB/dek na každý) nebo derivací (+20 dB/dek); bez nich je vodorovná ve výšce 20 log K.'],
 ['frek',0,'Jak se zesílení K určí z amplitudové charakteristiky?','Na úseku, kde platí jen počáteční člen K/(jω)^r: |F| ≈ K/ω^r. V bodě ω = 1 je tedy 20 log K přímo hodnota asymptoty.'],
 ['frek',0,'Kde začíná a končí frekvenční charakteristika ryze vlastního přenosu bez integrátoru v komplexní rovině?','Začíná v bodě K na reálné ose (ω → 0) a končí v počátku pod úhlem −90°·(n − m).'],
 ['frek',0,'Jak vypadá dopravní zpoždění v komplexní rovině a v Bodeho grafu?','V komplexní rovině jednotková kružnice obíhaná dokola (spirála, když je s ním setrvačný člen). V Bodeho grafu amplituda 0 dB a fáze −ωτ, v logaritmické ose čím dál strmější pokles.'],
 ['frek',0,'Fáze jako součet úhlů: jak?','Fáze = součet úhlů vektorů od nul k bodu jω minus součet úhlů vektorů od pólů k jω (+ 180° pro záporné zesílení).'],
 ['reg',0,'Co dělají složky P, I a D?','P reaguje úměrně odchylce, I odstraní trvalou odchylku (ale zpomalí a ubere fázi), D zrychlí a utlumí děj (ale zesílí šum).'],
 ['reg',0,'Přepočti r₀, rᵢ, r_d na K_R, T_I, T_D.','K_R = r₀, T_I = r₀/rᵢ, T_D = r_d/r₀.'],
 ['reg',0,'Kdy má PID regulátor reálné nuly?','Když T_I ≥ 4T_D; nuly jsou kořeny T_I·T_D·p² + T_I·p + 1.'],
 ['reg',0,'Proč reálný PD a PID potřebují realizační konstantu ε?','Ideální derivace má nekonečné zesílení na vysokých kmitočtech (nerealizovatelné, zesiluje šum). Člen 1/(εp + 1) zesílení nad 1/ε zastaví.'],
 ['reg',0,'Jak vypadá přechodová charakteristika reálného PD regulátoru?','Skok na K_R·T_D/ε, který exponenciálně (časová konstanta ε) klesne na K_R.'],
 ['reg',0,'Napiš přenos řízení, poruchy, odchylky a akční veličiny.','F_w = F_R F_S/(1+F_0), F_u = F_S/(1+F_0), F_e = 1/(1+F_0), F_a = F_R/(1+F_0), F_0 = F_R F_S F_Z.'],
 ['reg',0,'Čím se poznají přenosy smyčky podle limitních vět (odezva na skok)?','Řízení 0 → 1, odchylka 1 → 0, porucha 0 → 0 (s integrátorem v regulátoru), akční veličina okamžitě nenulová.'],
 ['reg',0,'Jaká je ustálená odchylka pro skok, rampu a parabolu podle řádu astatismu?','r+s = 0: w₁/(1+K₀), ∞, ∞; r+s = 1: 0, w₂/K₀, ∞; r+s = 2: 0, 0, w₃/K₀.'],
 ['reg',0,'Proč integrátor v soustavě nevyreguluje skokovou poruchu na jejím vstupu?','Leží za místem působení poruchy. K udržení vyrovnávacího zásahu je potřeba integrátor v regulátoru; jinak zbude −u₁/K_R.'],
 ['stab',0,'Kdy je zpětnovazební obvod stabilní?','Když všechny kořeny charakteristické rovnice 1 + F₀(p) = 0 leží v levé polorovině.'],
 ['stab',0,'Hurwitzova podmínka pro polynom třetího řádu?','Kladné koeficienty a a₂a₁ > a₃a₀. Na mezi stability a₂a₁ = a₃a₀ a ω² = a₁/a₃.'],
 ['stab',0,'Znění Nyquistova kritéria?','Uzavřený obvod je stabilní, když F₀(jω) pro ω ∈ (−∞, ∞) obíhá bod −1 v kladném směru tolikrát, kolik má otevřená smyčka pólů v pravé polorovině.'],
 ['stab',0,'Jak se uzavře frekvenční charakteristika, má-li F₀ r pólů v počátku?','Obloukem s nekonečným poloměrem z ω = 0⁻ do 0⁺ o r·180° po směru hodinových ručiček.'],
 ['stab',0,'Zjednodušené Nyquistovo kritérium v Bodeho grafu z přednášek?','Pro stabilní nebo astatickou F₀: v kmitočtu řezu musí být fáze kladnější než −180°, tj. pod čarou 0 dB.'],
 ['stab',0,'Co je podmíněně stabilní systém?','Systém, který může destabilizovat i snížení zesílení – fáze přechází −180° vícekrát.'],
 ['stab',0,'Definice amplitudové a fázové bezpečnosti?','M_G: kolikrát lze zvětšit zesílení do meze stability (1/x z průsečíku se zápornou reálnou osou). M_P: o kolik lze ubrat fázi v kmitočtu řezu (180° + φ(ω_ř)).'],
 ['stab',0,'Typické hodnoty zásob stability?','M_G ≥ 2 (6 dB), M_P 30–60°, M_M ≥ 0,5.'],
 ['stab',0,'Jak souvisí zásoba ve zpoždění s fázovou bezpečností?','M_D = M_P/ω_ř (M_P v radiánech).'],
 ['stab',0,'Které integrální kritérium dává kmitavé optimum a které se počítá jen simulací?','Kvadratické J_K dává kmitavé průběhy; ITAE (t·|e|) se počítá simulací a dává klidnější průběhy.'],
 ['stab',0,'Pravidlo pro úseky kořenového hodografu na reálné ose?','Bod reálné osy leží na hodografu, když je napravo od něj lichý počet reálných nul a pólů.'],
 ['stab',0,'Směry a těžiště asymptot kořenového hodografu?','φ = (180° + i·360°)/(n − m), σ = (Σ póly − Σ nuly)/(n − m).'],
 ['navrh',0,'Jaký tvar má mít |F₀| v okolí kmitočtu řezu a proč?','Sklon −20 dB/dek v co nejširším okolí – odpovídá fázi kolem −90°, tedy velké fázové bezpečnosti a malému překmitu.'],
 ['navrh',0,'Co je inverzní regulátor a kdy se nehodí?','F_R = (ω_ř/p)·F_S⁻¹, aby F₀ = ω_ř/p. Nehodí se pro nuly nebo póly v pravé polorovině a pro dopravní zpoždění.'],
 ['navrh',0,'Proč na nulách regulátoru záleží pro vyregulování poruchy?','F_u = (A_R/B_R)·F_w – nuly regulátoru jsou póly přenosu poruchy. Nula u počátku = pomalá složka.'],
 ['navrh',0,'Tabulka Ziegler–Nichols pro PID?','K_R = 0,6 K_krit, T_I = 0,5 T_krit, T_D = 0,125 T_krit; obě nuly v −4/T_krit.'],
 ['navrh',0,'Kritické parametry z přechodové charakteristiky?','K_krit ≐ (π/2)(T_n/T_u) + 1, T_krit ≐ 4 T_u.'],
 ['navrh',0,'Myšlenka metody optimálního modulu?','|F_w(jω)| = 1 do co nejvyšších kmitočtů a monotónní pokles; podmínky B_i/A_i = B₀/A₀.'],
 ['navrh',0,'K čemu je derivační (fázově předbíhající) korekční člen?','Přidá fázi kolem kmitočtu řezu: φ_max = arcsin((α−1)/(α+1)) v ω = 1/(T√α).'],
 ['navrh',0,'Jak souvisí tlumení ξ s polohou pólu?','Pól svírá se zápornou reálnou osou úhel arccos ξ; ξ = 0,707 odpovídá 45°.'],
 ['disk',0,'Proč se vzorkovač s tvarovačem nahrazuje zpožděním T/2?','Schodovitý signál je v průměru hladký signál posunutý o půl periody; přesně: fáze tvarovače je −ωT/2.'],
 ['disk',0,'Kdy se počítá se zpožděním 3T/2?','Když se akční zásah ze vzorku k vydá až v okamžiku k + 1 (synchronizace výpočtu) – přibude celá perioda.'],
 ['disk',0,'Koeficienty PSD regulátoru?','q₀ = K_R(1 + T/T_I + T_D/T), q₁ = −K_R(1 + 2T_D/T), q₂ = K_R·T_D/T; x(k) = x(k−1) + q₀e(k) + q₁e(k−1) + q₂e(k−2).'],
 ['disk',0,'Jak se z impulsní odezvy pozná sumační složka?','Odezva neodezní na nulu, ale skončí na nenulové konstantě (jmenovatel 1 − z⁻¹).'],
 ['disk',0,'Podmínka nulové ustálené odchylky v návrhu na konečný počet kroků?','1 − F_w(z) = (1 − z⁻¹)^(k+1)·G(z) pro vstup řádu k.'],
 ['disk',0,'Minimální tvary F_w pro skok, rampu a parabolu?','z⁻¹; 2z⁻¹ − z⁻²; 3z⁻¹ − 3z⁻² + z⁻³.'],
 ['disk',0,'Proč musí F_w obsahovat nestabilní nuly soustavy?','Krátit je nejde – při nepřesném modelu by vznikl nestabilní dipól.'],
 ['rozv',0,'K čemu je pomocná regulovaná veličina (kaskáda)?','Vnitřní rychlá smyčka vyreguluje poruchy uvnitř soustavy dřív, než se projeví na výstupu.'],
 ['rozv',0,'Podmínka invariantnosti při měření poruchy?','S_u + R₂·S = 0, tedy R₂ = −S_u/S; často nerealizovatelné, proto aspoň statická invariantnost.'],
 ['rozv',0,'Proč model soustavy pomáhá při dopravním zpoždění?','Regulátor řídí model bez zpoždění; při přesném modelu zpoždění zmizí z charakteristické rovnice.'],
 ['rozv',0,'Podmínka autonomnosti MIMO systému?','S·R = Δ (diagonální), tedy R = S⁻¹·Δ. Pozor na pořadí násobení.']
]
};

/* ================= interactive widgets ================= */
{
const S=Studovna,L=S.lti,D=document,$=id=>D.getElementById(id),nv=S.nv;
const hot=(id,f)=>{const e=$(id);if(!e)return;S.whenHot?S.whenHot(e,()=>f(e)):f(e)};
const finite=Number.isFinite,PI=Math.PI;
const lin=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
/* slider on a logarithmic scale with a value chip */
function logCtl(host,{label,min,max,value,unit='',w=6},cb){host.classList.add('sim-ctl');const lab=D.createElement('label');lab.innerHTML=`<span>${label}</span><output></output>`;
 const r=D.createElement('input');r.type='range';r.min=Math.log10(min);r.max=Math.log10(max);r.step='any';r.value=Math.log10(value);
 const out=lab.querySelector('output'),dig=v=>v<0.1?3:v<1?2:v<100?2:0,show=()=>{const v=10**+r.value;out.innerHTML=nv(v,dig(v),{w})+(unit?' '+unit:'')};
 r.addEventListener('input',()=>{show();cb&&cb(10**+r.value)});
 r.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!k)return;e.preventDefault();r.value=+r.value+k*(r.max-r.min)/60;show();cb&&cb(10**+r.value)});
 lab.appendChild(r);host.appendChild(lab);show();return {get v(){return 10**+r.value}}}
const ctl=(id,defs,cb)=>{const h=$(id);return h?S.ui.controls(h,defs,cb):{}};
/* PID with a derivative filter as num/den (highest power first); TI = Infinity → no I, TD = 0 → no D */
function pidND(KR,TI,TD,eps=0.05){if(!finite(TI)){return TD?[[KR*(TD+eps),KR],[eps,1]]:[[KR],[1]]}
 return TD?[[KR*(TI*eps+TD*TI),KR*(TI+eps),KR],[TI*eps,TI,0]]:[[KR*TI,KR],[TI,0]]}
/* loop simulation: strictly proper plant S, regulator R (num/den), delay in front of the plant, disturbance u on the plant input */
function loop({S:Sp,R,T,dt,w=()=>1,u=()=>0,tau=0}){const Ps=L.ss(Sp[0],Sp[1],dt),Pr=L.ss(R[0],R[1],dt),N=Math.round(T/dt),m=Math.round(tau/dt),buf=new Array(Math.max(1,m)).fill(0);let bi=0;
 const o={t:[],y:[],x:[],e:[]};for(let k=0;k<=N;k++){const t=k*dt,y=Ps.yx(),e=w(t)-y,x=Pr.y(e);o.t.push(t);o.y.push(Math.abs(y)<1e4?y:NaN);o.x.push(x);o.e.push(e);
  let xi=x;if(m){xi=buf[bi];buf[bi]=x;bi=(bi+1)%m}Ps.step(xi+u(t));Pr.step(e)}return o}
const ser=(o,key,c,label,extra={})=>({data:o.t.map((t,i)=>[t,o[key][i]]),c,label,...extra});
const pick=(sel,map)=>map[sel];
/* y axis that always shows what happens: fitted to the data on round steps; inc = values that stay in view,
   lo/hi = limits for diverging runs (the curve then leaves the plot instead of flattening everything else) */
function yr(arrs,{inc=[0,1],lo=-1e9,hi=1e9}={}){let a=Infinity,b=-Infinity;for(const y of arrs)for(const v of y)if(finite(v)){if(v<a)a=v;if(v>b)b=v}
 a=Math.max(lo,Math.min(a,...inc));b=Math.min(hi,Math.max(b,...inc));const st=L.nice((b-a)/4.5||1);return {min:Math.floor(a/st-(a<0?.12:-1e-9))*st,max:Math.ceil(b/st+.08)*st,step:st}}

/* ---------- 1: open loop vs feedback ---------- */
hot('w-ovl',host=>{const ch=D.createElement('div');host.appendChild(ch);const box=D.createElement('div');host.prepend(box);
 const v=S.ui.controls(box,[{id:'K',label:'zesílení soustavy \\(K_S\\)',min:.5,max:1.5,step:.05,value:1,digits:2},{id:'u',label:'porucha \\(u\\) od 25 s',min:-.5,max:.5,step:.05,value:.3,digits:2}],()=>draw());
 function draw(){const K=v.K,T=60,dt=.02,Sp=[[K],[5,6,1]],uu=t=>t>=25?v.u:0;
  const reg=loop({S:Sp,R:pidND(3,4,0),T,dt,u:uu}),ovl=loop({S:Sp,R:[[0],[1]],T,dt,u:t=>1+uu(t)});
  S.plot(ch,{h:260,x:{label:'t [s]',min:0,max:T},y:{label:'y(t)',...yr([ovl.y,reg.y])},lines:[{y:1,c:0,label:'w'}],series:[ser(ovl,'y',2,'ovládání (bez zpětné vazby)'),ser(reg,'y',1,'regulace (PI)')],legend:true})}
 draw()});

/* ---------- 2: plant types ---------- */
const PLANTS={pret:{k:1,p:[[-1,0],[-2,0],[-5,0]]},kmit:{k:1,p:[[-.3,Math.sqrt(1-.09)],[-10,0]]},ast:{k:1,p:[[0,0],[-1,0]]},nmf:{k:1,z:[[.5,0]],p:[[-1,0],[-2,0]]},dz:{k:1,p:[[-.5,0]],tau:1}};
hot('w-sous',host=>{const sel=$('w-sous-sel');const make=()=>{const P=PLANTS[sel.value];S.sisotool(host,{loop:false,plant:P,views:['pz','step','bode'],tau:sel.value==='dz'?true:false,tauMax:3})};
 sel.addEventListener('change',make);make()});

/* ---------- 3: Tu and Tn ---------- */
hot('w-tutn',host=>{const box=D.createElement('div');host.appendChild(box);const ch=D.createElement('div');host.appendChild(ch);const out=D.createElement('p');out.setAttribute('aria-live','polite');host.appendChild(out);
 const v=S.ui.controls(box,[{id:'T1',label:'časová konstanta \\(T_1\\)',min:.2,max:5,step:.1,value:3,unit:'s',digits:2},{id:'T2',label:'časová konstanta \\(T_2\\)',min:.2,max:5,step:.1,value:1,unit:'s',digits:2}],()=>draw());
 /* 1/((T1p+1)(T2p+1)): step response h, its slope g, inflection time ti; equal constants are the limit case */
 const sys=(a,b)=>Math.abs(a-b)<1e-3?{h:t=>1-Math.exp(-t/a)*(1+t/a),g:t=>t*Math.exp(-t/a)/(a*a),ti:a}
  :{h:t=>1-(a*Math.exp(-t/a)-b*Math.exp(-t/b))/(a-b),g:t=>(Math.exp(-t/a)-Math.exp(-t/b))/(a-b),ti:a*b/(a-b)*Math.log(a/b)};
 function draw(){const a=v.T1,b=v.T2,{h,g,ti}=sys(a,b),tmax=Math.max(8,5*Math.max(a,b)+2*Math.min(a,b)),hi=h(ti),gi=g(ti),Tu=ti-hi/gi,Tn=1/gi;
  const ts=lin(0,tmax,300);
  S.plot(ch,{h:260,x:{label:'t [s]',min:0,max:tmax},y:{label:'h(t)',min:-.05,max:1.15},series:[{data:ts.map(t=>[t,h(t)]),c:1,label:'přechodová charakteristika'},{data:[[Tu,0],[Tu+Tn,1]],c:4,label:'tečna v inflexním bodě'},],lines:[{y:1,c:0}],
   marks:[{x:ti,y:hi,shape:'o',c:4,label:'inflexní bod'},{x:Tu,y:0,shape:'dot',c:2},{x:Tu+Tn,y:1,shape:'dot',c:2}],notes:[{x:Tu/2,y:.06,text:'T_u',c:2,anchor:'middle'},{x:Tu+Tn/2,y:1.07,text:'T_n',c:2,anchor:'middle'}],legend:true});
  out.innerHTML=`\\(T_u\\) = ${nv(Tu,2,{w:5})} s, \\(T_n\\) = ${nv(Tn,2,{w:5})} s, poměr \\(T_n/T_u\\) = ${Tu>1e-9?nv(Tn/Tu,2,{w:6}):S.nvNone(6)}, výška inflexního bodu ${nv(hi,3,{w:5})}`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 3b: Padé approximation – roots, step, frequency response side by side ---------- */
hot('w-pade-z',()=>{for(const [i,t] of [['w-pade-z','Nuly ○ a póly × aproximace'],['w-pade-b','Fáze: skutečné zpoždění proti aproximaci']]){const h=D.createElement('div');h.className='siso-h';h.textContent=t;$(i).before(h)}
 const Z=L.plot($('w-pade-z'),{kind:'pz',k:1}),B=L.plot($('w-pade-b'),{kind:'bode',k:1}),Tp=$('w-pade-t'),out=$('w-pade-out');
 const v=ctl('w-pade-ctl',[{id:'n',label:'řád aproximace \\(n\\)',min:1,max:6,step:1,value:3,int:true},{id:'tau',label:'dopravní zpoždění \\(\\tau\\)',min:.2,max:3,step:.1,value:1,unit:'s'},
  {id:'m',label:'odezva na skok',value:'l',options:[['d','samotné zpoždění'],['l','zpoždění a setrvačný článek 1/(p+1)'],['c','uzavřená smyčka, F₀ = 0,5·e^(−τp)/(p(p+1))']]}],()=>draw());
 const phErr=(A,w)=>Math.abs(L.bode(A,w).deg+w*v.tau*180/PI);
 function draw(){const P=S.ctrl.pade(v.tau,v.n),A=L.sys({num:P.num,den:P.den});Z.set({kind:'pz',...A,info:' ',ratio:.7});
  B.set({kind:'bode',k:1,z:[],p:[],tau:v.tau,w:[.1,100],db:[-40,100],more:[A],ratio:.4,info:'Plně skutečné zpoždění, čárkovaně Padé. Amplituda obou je 0 dB, liší se jen fáze.'});
  const G=v.m==='d'?{k:1}:v.m==='l'?{k:1,p:[[-1,0]]}:{k:.5,p:[[0,0],[-1,0]]},loop=v.m==='c',T=v.m==='d'?Math.max(4,2.5*v.tau):v.m==='l'?8:30;
  const e=v.m==='d'?null:L.step({...G,tau:v.tau},{loop,t:T,n:2000}),a=L.step(L.series(L.sys(G),A),{loop,t:T,n:2000}),ye=e?e.y:[0,1];
  S.plot(Tp,{h:300,title:'Odezva na skok',x:{label:'t [s]',min:0,max:T},y:{label:'y(t)',...yr([ye,a.y],{lo:-2,hi:3})},series:[{data:e?e.t.map((t,i)=>[t,e.y[i]]):[[0,0],[v.tau,0],[v.tau,1],[T,1]],c:1,label:'skutečné zpoždění'},{data:a.t.map((t,i)=>[t,a.y[i]]),c:3,dash:'dash',label:'Padé'}],legend:true});
  let lo=.01/v.tau,hi=20/v.tau;for(let i=0;i<40;i++){const m=Math.sqrt(lo*hi);if(phErr(A,m)<5)lo=m;else hi=m}
  out.innerHTML=`Fáze sedí na 5° do ω = ${nv(lo,2,{w:5})} rad/s, tedy do \\(\\omega\\tau\\) = ${nv(lo*v.tau,1,{w:4})}.`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 4: basic elements ---------- */
hot('w-cleny',()=>{const B=L.plot($('w-cleny-b'),{kind:'bode',k:1,asym:true}),N=L.plot($('w-cleny-n'),{kind:'nyquist',k:1,ratio:.8});
 const v=ctl('w-cleny-ctl',[{id:'typ',label:'člen',value:'S1',options:[['K','zesílení K'],['I','integrátor K/p'],['D','derivace Kp'],['S1','setrvačný K/(Tp+1)'],['Z1','nula K(Tp+1)'],['KM','kmitavý K/(T²p²+2ξTp+1)'],['PR','pól vpravo K/(−Tp+1)'],['NR','nula vpravo K(−Tp+1)'],['DZ','dopravní zpoždění K·e^(−τp)']]},
  {id:'K',label:'zesílení \\(K\\)',min:.1,max:10,step:.1,value:1,digits:2},{id:'T',label:'časová konstanta \\(T\\)',min:.1,max:10,step:.1,value:1,unit:'s',digits:2,when:v=>!['K','I','D','DZ'].includes(v.typ)},
  {id:'xi',label:'poměrné tlumení \\(\\xi\\)',min:.05,max:1,step:.01,value:.3,digits:2,when:v=>v.typ==='KM'},{id:'tau',label:'zpoždění \\(\\tau\\)',min:.1,max:3,step:.05,value:1,unit:'s',digits:2,when:v=>v.typ==='DZ'}],()=>draw());
 function sys(){const K=v.K,T=v.T,a=1/T;switch(v.typ){case'K':return {k:K};case'I':return {k:K,p:[[0,0]]};case'D':return {k:K,z:[[0,0]]};case'S1':return {k:K,p:[[-a,0]]};case'Z1':return {k:K,z:[[-a,0]]};
  case'KM':return v.xi>.999?{k:K,p:[[-a,0],[-a,0]]}:{k:K,p:[[-v.xi*a,Math.sqrt(1-v.xi*v.xi)*a]]};case'PR':return {k:K,p:[[a,0]]};case'NR':return {k:K,z:[[a,0]]};case'DZ':return {k:K,tau:v.tau}}}
 function draw(){const G=sys(),w=v.typ==='DZ'?[.1,100]:v.typ==='K'||v.typ==='I'||v.typ==='D'?[.01,100]:null;B.set({kind:'bode',...G,asym:true,w,db:v.typ==='KM'?[-60,40]:null});N.set({kind:'nyquist',...G,ratio:.8,r:v.typ==='I'||v.typ==='D'?4*v.K:null})}
 draw()});

/* ---------- 5: phase as a sum of vector angles ---------- */
const VSYS={a:{z:[[-2,0]],p:[[-.5,0],[-5,0]],t:'(p+2)/((p+0,5)(p+5))'},b:{z:[],p:[[-1,0],[2,0]],t:'1/((p+1)(p−2)) – pól vpravo'},c:{z:[[1,0]],p:[[-2,0],[-3,0]],t:'(p−1)/((p+2)(p+3)) – nula vpravo'},d:{z:[],p:[[-.4,1.5],[-.4,-1.5]],t:'1/(p²+0,8p+2,41) – kmitavý'}};
hot('w-vektory',host=>{host.classList.add('siso-grid','n2');const a=D.createElement('div'),b=D.createElement('div');host.append(a,b);const box=D.createElement('div');host.before(box);const out=D.createElement('p');out.setAttribute('aria-live','polite');host.after(out);
 const sel=D.createElement('label');sel.innerHTML='<span>Přenos</span><select>'+Object.entries(VSYS).map(([k,s])=>`<option value="${k}">${s.t}</option>`).join('')+'</select>';box.classList.add('sim-ctl');box.appendChild(sel);
 const wc=logCtl(box,{label:'kmitočet ω',min:.05,max:20,value:.8,unit:'rad/s'},()=>draw());sel.querySelector('select').addEventListener('change',()=>{lay();draw()});
 const P=L.LP(a,{alt:'Vektory od nul a pólů k bodu jω'}),Q=L.LP(b,{alt:'Fáze jako funkce ω'});
 const cur=()=>VSYS[sel.querySelector('select').value];
 const ang=(r,w)=>Math.atan2(w-r[1],-r[0])*180/PI;
 const phase=(s,w)=>s.z.reduce((t,r)=>t+ang(r,w),0)-s.p.reduce((t,r)=>t+ang(r,w),0);
 /* the plane grows with ω, so the point jω never leaves it */
 function plane(w){const s=cur(),m=Math.max(2.5,...[...s.z,...s.p].map(r=>Math.max(Math.abs(r[0]),Math.abs(r[1]))))*1.25,k=Math.max(1,w*1.12/m);P.layout({x:{min:-m*k,max:m*.7*k,label:'Re p'},y:{min:-m*.5*k,max:m*k,label:'Im p'},equal:true,ratio:.8})}
 function lay(){const s=cur();
  const ws=L.logs(.05,20,200),ph=ws.map(w=>phase(s,w)),lo=Math.floor(Math.min(...ph,-90)/45)*45,hi=Math.ceil(Math.max(...ph,0)/45)*45;Q.layout({x:{log:true,min:.05,max:20,label:'ω [rad/s]'},y:{min:lo,max:hi,step:45,label:'φ [°]'},ratio:.8})}
 function draw(){const s=cur(),w=wc.v;plane(w);P.begin();const jw=[0,w];
  /* labels of neighbouring roots go to separate rows once the plane has grown and they would overlap */
  const all=[...s.z.map((r,i)=>['z'+i,r]),...s.p.map((r,i)=>['p'+i,r])].filter(a=>a[1][1]<=0).sort((a,b)=>a[1][0]-b[1][0]),row={},end=[];
  all.forEach(([k,r])=>{const x=P.fx(r[0]);let q=0;while(end[q]!=null&&x-end[q]<58)q++;end[q]=x;row[k]=22+q*16});
  s.z.forEach((r,i)=>{P.line('vz'+i,r[0],r[1],jw[0],jw[1],'pl-s c1');P.mark('z'+i,r[0],r[1],'o','c1');P.text('tz'+i,r[0],r[1],(ang(r,w)>=0?'+':'')+S.num(ang(r,w),0)+'°',' c1',{dy:row['z'+i],anchor:'middle'})});
  s.p.forEach((r,i)=>{P.line('vp'+i,r[0],r[1],jw[0],jw[1],'pl-s c2');P.mark('p'+i,r[0],r[1],'x','c2');P.text('tp'+i,r[0],r[1],'−('+S.num(ang(r,w),0)+'°)',' c2',{dy:r[1]>0?-12:row['p'+i],anchor:'middle'})});
  P.mark('jw',jw[0],jw[1],'dot','c4',{size:7});P.text('jwt',jw[0],jw[1],'jω',' c4',{dx:8,dy:-6});P.end();
  const ws=L.logs(.05,20,240);Q.begin();Q.path('ph',ws.map(x=>[x,phase(s,x)]),'pl-s c2');Q.vline('cur',w,'pl-ann c4');Q.mark('pt',w,phase(s,w),'dot','c4',{size:6});Q.end();
  const sum=[...s.z.map(r=>`+ ${nv(ang(r,w),1,{w:6})}°`),...s.p.map(r=>`− ${nv(ang(r,w),1,{w:6})}°`)].join(' ').replace(/^\+ /,'');out.innerHTML=`Fáze = nuly − póly = ${sum} = ${nv(phase(s,w),1,{w:6})}°`;S.typeset&&S.typeset(out)}
 P.onResize=Q.onResize=draw;lay();draw()});

/* ---------- 6: Bode ↔ complex plane, linked frequency ---------- */
const NBS={a:{k:5,p:[[0,0],[-1,0]],t:'5/(p(p+1))'},b:{k:2,p:[[-1,0],[-1,0],[-1,0]],t:'2/(p+1)³'},c:{k:.1,z:[[0,0]],p:[[-1,0],[-10,0]],t:'0,1p/((p+1)(0,1p+1))'},d:{k:1,p:[[-.5,0]],tau:1,t:'e^(−p)/(2p+1)'}};
hot('w-nb-b',()=>{const box=$('w-nb-ctl');const sel=D.createElement('label');sel.innerHTML='<span>Přenos</span><select>'+Object.entries(NBS).map(([k,s])=>`<option value="${k}">${s.t}</option>`).join('')+'</select>';box.classList.add('sim-ctl');box.appendChild(sel);
 const wc=logCtl(box,{label:'kmitočet ω',min:.01,max:100,value:1,unit:'rad/s'},()=>draw());sel.querySelector('select').addEventListener('change',()=>draw());
 const out=D.createElement('p');out.setAttribute('aria-live','polite');$('w-nb-n').after(out);
 const B=L.plot($('w-nb-b'),{kind:'bode',k:1}),N=L.plot($('w-nb-n'),{kind:'nyquist',k:1,ratio:.8});
 function draw(){const s=NBS[sel.querySelector('select').value],w=wc.v,b=L.bode(s,w),f=L.freq(s,w);
  B.set({kind:'bode',...s,w:[.01,100],marks:[{x:w,y:b.db,shape:'o',c:1},{x:w,y:b.deg,axis:'y2',shape:'o',c:2}],curves:[]});
  N.set({kind:'nyquist',...s,ratio:.8,r:s.p.some(r=>r[0]===0&&r[1]===0)?12:null,marks:[{x:f[0],y:f[1],shape:'o',c:4}]});
  out.innerHTML=`\\(|F(\\mathrm{j}\\omega)|\\) = ${nv(b.mag,3,{w:7})} (${nv(b.db,1,{sign:true,w:6})} dB), \\(\\varphi\\) = ${nv(b.deg,1,{sign:true,w:7})}°, Re = ${nv(f[0],3,{sign:true,w:7})}, Im = ${nv(f[1],3,{sign:true,w:7})}`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 7: regulators ---------- */
hot('w-pid-t',()=>{const B=L.plot($('w-pid-b'),{kind:'bode',k:1});const T=$('w-pid-t');
 const v=ctl('w-pid-ctl',[{id:'typ',label:'regulátor',value:'PID',options:[['P','P'],['I','I'],['PI','PI'],['PD','PD (reálný)'],['PID','PID (reálný)']]},{id:'K',label:'\\(K_R\\)',min:.5,max:5,step:.1,value:2,digits:2},
  {id:'TI',label:'\\(T_I\\)',min:.5,max:10,step:.1,value:4,unit:'s',digits:2,when:v=>v.typ!=='P'&&v.typ!=='PD'},{id:'TD',label:'\\(T_D\\)',min:.1,max:3,step:.05,value:.5,unit:'s',digits:2,when:v=>v.typ==='PD'||v.typ==='PID'},{id:'N',label:'\\(N\\) (\\(\\varepsilon = T_D/N\\))',min:2,max:50,step:1,value:8,int:false,when:v=>v.typ==='PD'||v.typ==='PID'}],()=>draw());
 function nd(){const K=v.K,TI=v.TI,TD=v.TD,e=TD/v.N;switch(v.typ){case'P':return pidND(K,Infinity,0);case'I':return [[1],[TI,0]];case'PI':return pidND(K,TI,0);case'PD':return pidND(K,Infinity,TD,e);default:return pidND(K,TI,TD,e)}}
 function draw(){const [n,d]=nd(),G=L.sys({num:n,den:d}),r=L.step(G,{t:10,n:2000});
  S.plot(T,{h:250,title:'Odezva regulátoru na skok odchylky',x:{label:'t [s]',min:0,max:10},y:{label:'x(t)',...yr([r.y],{inc:[0,2]})},series:[{data:r.t.map((t,i)=>[t,r.y[i]]),c:5}]});
  B.set({kind:'bode',...G,asym:true,w:[.01,1000]})}
 draw()});

/* ---------- 7b: realisation constant ε = T1·T2/((T1+T2)·N) ---------- */
hot('w-eps-b',()=>{const B=L.plot($('w-eps-b'),{kind:'bode',k:1}),Tp=$('w-eps-t'),out=$('w-eps-out');
 const box=$('w-eps-ctl');const t1=logCtl(box,{label:'\\(T_1\\)',min:.2,max:20,value:5,unit:'s'},()=>draw()),t2=logCtl(box,{label:'\\(T_2\\)',min:.2,max:20,value:1,unit:'s'},()=>draw()),nc=logCtl(box,{label:'\\(N\\)',min:2,max:100,value:10},()=>draw());S.typeset&&S.typeset(box);
 function draw(){const T1=t1.v,T2=t2.v,N=nc.v,e=T1*T2/(T1+T2)/N,k=1/(T1+T2),z=[[-1/T1,0],[-1/T2,0]],R=L.sys({k,z,p:[[0,0],[-1/e,0]]}),I=L.sys({k,z,p:[[0,0]]}),sum=1/T1+1/T2,fast=Math.max(1/T1,1/T2);
  const db=w=>L.bode(R,w).db;
  B.set({kind:'bode',...R,w:[.01,1000],db:[-60,60],more:[I],ratio:.72,info:'Plně reálný PID, čárkovaně ideální. ○ nuly regulátoru, × realizační pól.',marks:[{x:1/T1,y:db(1/T1),shape:'o',c:1,label:'1/T_1',dy:20},{x:1/T2,y:db(1/T2),shape:'o',c:1,label:'1/T_2',dy:20},{x:1/e,y:db(1/e),shape:'x',c:5,label:'1/ε',dy:-12}]});
  const r=L.step(R,{t:8,n:6000});
  S.plot(Tp,{h:300,title:'Zásah po skoku odchylky (K_R = 1)',x:{label:'t [s]',min:0,max:8},y:{label:'x(t)',...yr([r.y],{inc:[0,2]})},series:[{data:r.t.map((t,i)=>[t,r.y[i]]),c:5}],notes:[{x:.4,y:N,dy:4,text:'špička N = '+S.num(N,0),c:5}]});
  out.innerHTML=`Rychlejší nula ${nv(fast,2,{w:5})} rad/s, součet zlomů ${nv(sum,2,{w:5})} rad/s (${nv(sum/fast,2)}× rychlejší nula). Krát \\(N\\) = ${nv(N,0,{w:3})} dá realizační pól v ${nv(1/e,1,{w:6})} rad/s, \\(\\varepsilon\\) = ${nv(e,3,{w:5})} s.`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 8: the four closed-loop transfers ---------- */
/* four small plots, each with its own axis: the spike of the control action must not flatten the other three */
hot('w-prenosy',host=>{const box=D.createElement('div');host.appendChild(box);const g=D.createElement('div');g.className='siso-grid n4';g.style.marginBottom='1.2em';host.appendChild(g);
 const NM={w:['F_w řízení: w → y',1],e:['F_e odchylka: w → e',2],u:['F_u porucha: u → y',4],a:['F_a akční veličina: w → x',5]};
 const cell=Object.fromEntries(Object.keys(NM).map(k=>{const c=D.createElement('div'),p=D.createElement('div'),o=D.createElement('p');o.style.cssText='margin:0;font-size:14px';o.setAttribute('aria-live','polite');c.append(p,o);g.appendChild(c);return [k,[p,o]]}));
 const v=S.ui.controls(box,[{id:'s',label:'soustava',value:'st',options:[['st','statická 1/((p+1)(2p+1))'],['as','astatická 1/(p(p+1))']]},{id:'r',label:'regulátor',value:'P',options:[['P','P (K = 2)'],['PI','PI (K = 1, T_I = 2 s)'],['PD','PD reálný (K = 2, T_D = 1 s)']]}],()=>draw());
 function draw(){const Sp=L.poly(L.sys(v.s==='st'?{k:1,p:[[-1,0],[-.5,0]]}:{k:1,p:[[0,0],[-1,0]]})),[rn,rd]=v.r==='P'?pidND(2,Infinity,0):v.r==='PI'?pidND(1,2,0):pidND(2,Infinity,1,.1);
  const c=L.conv,a=L.addP,den=a(c(rd,Sp.den),c(rn,Sp.num));
  const F={w:[c(rn,Sp.num),den],u:[c(rd,Sp.num),den],e:[c(rd,Sp.den),den],a:[c(rn,Sp.den),den]};
  const res=Object.fromEntries(Object.entries(F).map(([k,[n,d]])=>[k,L.step(L.sys({num:n,den:d}),{t:40,n:4000})]));
  /* common time axis: until the slowest of them settles */
  let ts=0;for(const r of Object.values(res)){const ye=r.y[r.y.length-1],sp=Math.max(...r.y.map(y=>Math.abs(y-ye)))||1;for(let i=r.y.length-1;i>=0;i--)if(Math.abs(r.y[i]-ye)>.015*sp){ts=Math.max(ts,r.t[i]);break}}
  const T=[5,8,10,15,20,30,40].find(x=>x>=ts*1.15)||40;
  for(const k of Object.keys(NM)){const r=res[k],n=r.t.findIndex(t=>t>T),t=r.t.slice(0,n<0?undefined:n),y=r.y.slice(0,n<0?undefined:n),y0=y[0],ye=r.y[r.y.length-1];
   /* a short initial spike (real derivative) is cut: its height is written into the plot */
   const body=y.slice(Math.round(y.length*.03)).map(Math.abs),pk=Math.max(...y.map(Math.abs)),lim=Math.max(1,Math.max(...body))*1.6,cut=pk>2.5*lim;
   const ax=yr([y.map(q=>cut?Math.min(q,lim):q)],{inc:k==='w'||k==='e'?[0,1]:[0]});
   S.plot(cell[k][0],{h:190,title:NM[k][0],x:{label:'t [s]',min:0,max:T},y:ax,series:[{data:t.map((q,i)=>[q,y[i]]),c:NM[k][1]}],lines:[{y:ye,c:0}],marks:cut?[]:[{x:0,y:y0,shape:'dot',c:NM[k][1],size:6}],
    notes:cut?[{x:T*.03,y:ax.max,dy:16,text:'↑ špička '+S.num(pk,0),c:NM[k][1]}]:[]});
   cell[k][1].innerHTML=`začátek ${nv(y0,2,{w:5})}, konec ${nv(ye,2,{w:5})}`}}
 draw()});

/* ---------- 9: steady-state error ---------- */
hot('w-odchylka',host=>{const box=D.createElement('div');host.appendChild(box);const ch=D.createElement('div');host.appendChild(ch);const out=D.createElement('p');out.setAttribute('aria-live','polite');host.appendChild(out);
 const v=S.ui.controls(box,[{id:'rs',label:'řád astatismu \\(r+s\\)',value:1,options:[[0,'0 – bez integrátoru'],[1,'1 – jeden integrátor'],[2,'2 – dva integrátory']]},{id:'w',label:'žádaná hodnota',value:1,options:[[0,'skok w(t) = 1'],[1,'rampa w(t) = t'],[2,'parabola w(t) = t²/2']]},{id:'K',label:'zesílení smyčky \\(K_0\\)',min:.5,max:10,step:.1,value:2,digits:2}],()=>draw());
 function draw(){const K=v.K,rs=+v.rs,k=+v.w;const L0=rs===0?{k:K,p:[[-1,0],[-2,0]]}:rs===1?{k:K,p:[[0,0],[-1,0]]}:{k:K,z:[[-.5,0]],p:[[0,0],[0,0],[-5,0]]};
  const P=L.poly(L.sys(L0)),den=L.addP(P.den,P.num);let num=P.den.slice(),dd=den.slice();for(let i=0;i<k;i++)dd=L.conv(dd,[1,0]);
  const r=L.step(L.sys({num,den:dd}),{t:30,n:1500});const th=k<rs?0:k===rs?(rs===0?1/(1+K):1/K):Infinity;
  S.plot(ch,{h:250,x:{label:'t [s]',min:0,max:30},y:{label:'e(t)',...yr([r.y],{inc:[0,1,finite(th)?th:0]})},series:[{data:r.t.map((t,i)=>[t,r.y[i]]),c:2,label:'odchylka'}],lines:finite(th)?[{y:th,c:4,label:'e(∞) podle tabulky'}]:[]});
  out.innerHTML=`Ustálená odchylka podle tabulky: ${finite(th)?S.nv(th,3,{w:6}):'<b class="nv" style="min-width:6ch">∞</b>'}`}
 draw()});

/* ---------- 10: stability region of the PD example ---------- */
hot('w-stab-m',()=>{const M=$('w-stab-m'),St=$('w-stab-s');const out=D.createElement('p');out.setAttribute('aria-live','polite');St.after(out);
 const v=ctl('w-stab-ctl',[{id:'K',label:'zesílení \\(K\\)',min:.5,max:30,step:.5,value:4,digits:2},{id:'T',label:'derivační konstanta \\(T\\)',min:0,max:5,step:.05,value:1,unit:'s',digits:2}],()=>draw());
 const Ts=lin(0,2.49,120);
 function draw(){const K=v.K,T=v.T,stab=K*(2*T-5)>-10;
  S.plot(M,{h:260,title:'Oblast stability v rovině (T, K)',x:{label:'T [s]',min:0,max:5},y:{label:'K',min:0,max:30},series:[{data:[...Ts.map(t=>[t,Math.min(40,10/(5-2*t))]),[2.5,40],[5,40]],c:3,area:true,label:'hranice stability',tip:false}],
   marks:[{x:T,y:K,shape:'o',c:stab?3:2,size:7}],notes:[{x:3.7,y:15,text:'stabilní pro každé K',c:3,anchor:'middle'},{x:.9,y:26,text:'nestabilní',c:2,anchor:'middle'}]});
  const G={k:.2*K,z:T>0?[[-1/T,0]]:[],p:[[0,0],[-.2,0],[-.2,0]]};L.plot(St,{kind:'step',...G,loop:true,t:80,ycap:[-1.5,3.5],ylabel:'y(t)'});
  out.innerHTML=`Hurwitz: \\(10(1+0{,}2KT) - 25\\cdot 0{,}2K\\) = ${nv(10*(1+.2*K*T)-5*K,2,{sign:true,w:8})} → smyčka je <b class="nv siso-st ${stab?'ok':'bad'}">${stab?'stabilní':'nestabilní'}</b>`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 11: Cauchy mapping ---------- */
hot('w-map-p',()=>{const Pp=L.LP($('w-map-p'),{alt:'Křivka v rovině p'}),Pf=L.LP($('w-map-f'),{alt:'Obraz křivky v rovině F'});const out=D.createElement('p');out.setAttribute('aria-live','polite');$('w-map-f').after(out);
 const v=ctl('w-map-ctl',[{id:'cx',label:'střed křivky Re',min:-4,max:1,step:.05,value:-.6,digits:2},{id:'cy',label:'střed křivky Im',min:-1.5,max:1.5,step:.05,value:0,digits:2},{id:'r',label:'poloměr',min:.2,max:4,step:.05,value:1,digits:2}],()=>draw());
 const Z=[[-.5,0]],Pl=[[-2,0],[-3,0]],F=p=>{let n=[1,0];for(const z of Z){const t=[p[0]-z[0],p[1]-z[1]];n=[n[0]*t[0]-n[1]*t[1],n[0]*t[1]+n[1]*t[0]]}let d=[1,0];for(const q of Pl){const t=[p[0]-q[0],p[1]-q[1]];d=[d[0]*t[0]-d[1]*t[1],d[0]*t[1]+d[1]*t[0]]}const m=d[0]*d[0]+d[1]*d[1];return [(n[0]*d[0]+n[1]*d[1])/m,(n[1]*d[0]-n[0]*d[1])/m]};
 Pp.layout({x:{min:-5,max:2,label:'Re p'},y:{min:-2.5,max:2.5,label:'Im p'},equal:true,ratio:.8});
 function draw(){const N=480,cs=Array.from({length:N+1},(_,i)=>{const a=-2*PI*i/N;return [v.cx+v.r*Math.cos(a),v.cy+v.r*Math.sin(a)]});/* clockwise */
  const fs=cs.map(F);let acc=0;for(let i=1;i<fs.length;i++){let d=Math.atan2(fs[i][1],fs[i][0])-Math.atan2(fs[i-1][1],fs[i-1][0]);while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;acc+=d}
  const turns=Math.round(-acc/(2*PI)),inside=r=>Math.hypot(r[0]-v.cx,r[1]-v.cy)<v.r,nB=Z.filter(inside).length,nA=Pl.filter(inside).length;
  Pp.begin();Pp.path('c',cs,'pl-s c4');Z.forEach((z,i)=>Pp.mark('z'+i,z[0],z[1],'o',inside(z)?'c1':'c0'));Pl.forEach((p,i)=>Pp.mark('p'+i,p[0],p[1],'x',inside(p)?'c2':'c0'));
  const a=cs[N/8],b=cs[N/8+3];Pp.path('ar',[],'pl-mk dot c4',{d:arrowD(Pp,a,b),top:true});Pp.end();
  const fin=fs.filter(q=>finite(q[0])&&Math.hypot(...q)<60),ex=Math.max(.6,...fin.map(q=>Math.max(Math.abs(q[0]),Math.abs(q[1]))))*1.15;
  Pf.layout({x:{min:-ex,max:ex,label:'Re F'},y:{min:-ex,max:ex,label:'Im F'},equal:true,ratio:.8});Pf.begin();Pf.path('f',fs,'pl-s c4');Pf.mark('o',0,0,'dot','c2',{size:6});const fa=fs[N/8],fb=fs[N/8+3];Pf.path('ar',[],'pl-mk dot c4',{d:arrowD(Pf,fa,fb),top:true});Pf.end();
  out.innerHTML=`Uvnitř křivky: nul \\(n_B\\) = ${nv(nB,0,{w:1})}, pólů \\(n_A\\) = ${nv(nA,0,{w:1})}. Obraz obíhá počátek ${nv(turns,0,{sign:true,w:2})}× po směru hodinových ručiček (\\(n_B - n_A\\) = ${nv(nB-nA,0,{sign:true,w:2})}).`;S.typeset&&S.typeset(out)}
 Pp.onResize=Pf.onResize=draw;draw()});
function arrowD(P,a,b){const X=P.fx(a[0]),Y=P.fy(a[1]),an=Math.atan2(-(P.fy(b[1])-Y),P.fx(b[0])-X),s=7;return `M${X+s*Math.cos(an)},${Y-s*Math.sin(an)}L${X+s*Math.cos(an+2.5)},${Y-s*Math.sin(an+2.5)}L${X+s*Math.cos(an-2.5)},${Y-s*Math.sin(an-2.5)}Z`}

/* ---------- 12: Nyquist with gain ---------- */
const NQ={a:{t:'K/(p(p+1)²) – stabilní pro K < 2',G:K=>({k:K,p:[[0,0],[-1,0],[-1,0]]}),K:1,r:3},b:{t:'K(p+1)/(p(p−1)) – jeden pól vpravo, stabilní pro K > 1',G:K=>({k:-K,z:[[-1,0]],p:[[0,0],[1,0]]}),K:.6,r:4},
 c:{t:'K(p+1)²/(p²(10p+1)(0,1p+1)²) – podmíněně stabilní',G:K=>({k:K,z:[[-1,0],[-1,0]],p:[[0,0],[0,0],[-.1,0],[-10,0],[-10,0]]}),K:30,r:3},
 d:{t:'−0,1K(8p+1)²/((p+1)(−2p+1)) – úloha z testu',G:K=>({k:-.1*K,z:[[-.125,0],[-.125,0]],p:[[-1,0],[.5,0]]}),K:1,r:null},e:{t:'K·e^(−p)/(2p+1) – dopravní zpoždění',G:K=>({k:K,p:[[-.5,0]],tau:1}),K:1,r:null}};
hot('w-nyq',host=>{const box=$('w-nyq-ctl');const sel=D.createElement('label');sel.innerHTML='<span>Otevřená smyčka</span><select>'+Object.entries(NQ).map(([k,s])=>`<option value="${k}">${s.t}</option>`).join('')+'</select>';box.classList.add('sim-ctl');box.appendChild(sel);
 let kc=null;const s=()=>NQ[sel.querySelector('select').value];const mkK=()=>{if(kc)kc.el.remove();const holder=D.createElement('div');box.appendChild(holder);const c=logCtl(holder,{label:'zesílení K',min:s().K/20,max:s().K*20,value:s().K},()=>draw());kc={el:holder,c}};
 const P=L.plot(host,{kind:'nyquist',k:1,count:true,ratio:.6});sel.querySelector('select').addEventListener('change',()=>{mkK();draw()});mkK();
 function draw(){const q=s();P.set({kind:'nyquist',...q.G(kc.c.v),count:true,r:q.r,ratio:.72})}
 draw()});

/* ---------- 13: stability margins ---------- */
hot('w-zas-b',()=>{const B=L.plot($('w-zas-b'),{kind:'bode',k:1}),N=L.plot($('w-zas-n'),{kind:'nyquist',k:1});const out=D.createElement('div');out.className='siso-out';out.setAttribute('aria-live','polite');$('w-zas-n').parentNode.parentNode.after(out);
 const box=$('w-zas-ctl');const kc=logCtl(box,{label:'zesílení K',min:.2,max:10,value:1.2},()=>draw());const tl=D.createElement('div');box.appendChild(tl);const v=S.ui.controls(tl,[{id:'tau',label:'dopravní zpoždění \\(\\tau\\)',min:0,max:1.5,step:.05,value:0,unit:'s',digits:2}],()=>draw());box.append(...tl.children);tl.remove();
 function draw(){const G={k:kc.v,p:[[0,0],[-1,0],[-5,0]],tau:v.tau},m=L.margins(G);
  B.set({kind:'bode',...G,margins:true,info:' ',w:[.01,100]});
  const circ=finite(m.mm)?Array.from({length:91},(_,i)=>[-1+m.mm*Math.cos(i*PI/45),m.mm*Math.sin(i*PI/45)]):[];
  N.set({kind:'nyquist',...G,unit:true,r:3,ratio:.85,curves:[{pts:circ,c:6,thin:true,dash:true}]});
  out.innerHTML=`<span>\\(\\omega_ř\\) ${finite(m.wgc)?nv(m.wgc,3,{w:6}):S.nvNone(6)} rad/s</span><span>\\(M_P\\) ${finite(m.pm)?nv(m.pm,1,{sign:true,w:6}):S.nvNone(6)}°</span><span>\\(M_G\\) ${finite(m.gm)?nv(m.gm,1,{sign:true,w:6}):S.nvNone(6)} dB (${finite(m.gm)?nv(10**(m.gm/20),2,{w:5}):S.nvNone(5)}×)</span><span>\\(M_M\\) ${nv(m.mm,2,{w:5})}</span><span>\\(M_D\\) ${finite(m.dm)?nv(m.dm,2,{w:5}):S.nvNone(5)} s</span><span>uzavřená smyčka <b class="nv siso-st ${m.stable?'ok':'bad'}">${m.stable?'stabilní':'nestabilní'}</b></span>`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 14: integral criteria ---------- */
hot('w-krit',cj=>{const ch=$('w-krit-e');const out=D.createElement('div');out.className='siso-out';out.setAttribute('aria-live','polite');cj.closest('.siso-grid').after(out);
 const v=ctl('w-krit-ctl',[{id:'K',label:'zesílení P regulátoru \\(K_R\\)',min:.5,max:9,step:.1,value:2.5,digits:2}],()=>draw());
 /* run long enough for the tail to vanish (small damping near the stability limit), otherwise the curves get bumps */
 const crit=K=>{const T=K>6?400:160,N=T*20,r=L.step({k:.1*K,p:[[0,0],[-1/3,0],[-1.25,0]]},{loop:true,t:T,n:N}),dt=r.t[1]-r.t[0];let JL=0,JUL=0,JK=0,IT=0;
  for(let i=0;i<=N;i++){const e=1-r.y[i],w=i===0||i===N?.5:1,a=Math.abs(e);JL+=w*e;JUL+=w*a;JK+=w*e*e;IT+=w*r.t[i]*a}return {r,JL:JL*dt,JUL:JUL*dt,JK:JK*dt,IT:IT*dt}};
 const Ks=lin(.5,9,171),C=Ks.map(crit),ref=a=>{const m=Math.min(...a);return a.map((x,i)=>[Ks[i],x/m])};const cJK=ref(C.map(c=>c.JK)),cI=ref(C.map(c=>c.IT)),cU=ref(C.map(c=>c.JUL)),at=(a,k)=>{const i=Math.min(a.length-2,Math.max(0,Math.floor((k-.5)/8.5*170))),f=(k-Ks[i])/(Ks[i+1]-Ks[i]);return a[i][1]+f*(a[i+1][1]-a[i][1])};
 function draw(){const c=crit(v.K),r=c.r,T=60,n=r.t.findIndex(t=>t>T),e=r.y.slice(0,n).map(y=>1-y);
  S.plot(ch,{h:270,title:'Odchylka po skoku žádané hodnoty',x:{label:'t [s]',min:0,max:T},y:{label:'e(t)',...yr([e],{inc:[0,1]})},series:[{data:e.map((q,i)=>[r.t[i],q]),c:2,area:true,label:'odchylka'}]});
  S.plot(cj,{h:270,title:'Kolikrát je kritérium horší než jeho minimum',x:{label:'K_R',min:.5,max:9},y:{label:'J / J_{min}',min:.9,max:4},series:[{data:cJK,c:1,label:'J_K'},{data:cI,c:3,label:'ITAE'},{data:cU,c:4,label:'J_UL'}],lines:[{x:v.K,c:5}],
   marks:[[cJK,1],[cI,3],[cU,4]].map(([a,q])=>({x:v.K,y:at(a,v.K),shape:'dot',c:q,size:6})),legend:true});
  out.innerHTML=`<span>\\(J_L\\) ${nv(c.JL,2,{w:6})}</span><span>\\(J_{UL}\\) ${nv(c.JUL,2,{w:6})}</span><span>\\(J_K\\) ${nv(c.JK,2,{w:6})}</span><span>ITAE ${nv(c.IT,1,{w:7})}</span>`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 15: root locus step by step ---------- */
const RL={A:{t:'K/((p+1)(p+3))',z:[],p:[[-1,0],[-3,0]]},B:{t:'K(p+4)/(p(p+2))',z:[[-4,0]],p:[[0,0],[-2,0]]},C:{t:'K/(p(p+2)(p+4))',z:[],p:[[0,0],[-2,0],[-4,0]]},Dd:{t:'K/((p+0,5)(p²+12p+40))',z:[],p:[[-.5,0],[-6,2],[-6,-2]]}};
hot('w-gmk',host=>{const box=$('w-gmk-ctl');const sel=D.createElement('label');sel.innerHTML='<span>Otevřená smyčka</span><select>'+Object.entries(RL).map(([k,s])=>`<option value="${k}">${s.t}</option>`).join('')+'</select>';box.classList.add('sim-ctl');box.appendChild(sel);
 const kh=D.createElement('div');box.appendChild(kh);let kc=logCtl(kh,{label:'zesílení K',min:.1,max:1000,value:5},()=>draw());box.append(...kh.children);kh.remove();
 const bar=$('w-gmk-bar'),txt=$('w-gmk-txt');let step=0;const NS=6;
 const mkb=(t,f)=>{const b=D.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',f);bar.appendChild(b);return b};
 const prev=mkb('◀ Zpět',()=>{step=Math.max(0,step-1);draw()}),next=mkb('Další krok ▶',()=>{step=Math.min(NS-1,step+1);draw()});const reset=mkb('Od začátku',()=>{step=0;draw()}),lab=D.createElement('span');lab.style.cssText='font-size:14px;color:var(--mut)';bar.appendChild(lab);
 const P=L.LP(host,{alt:'Konstrukce kořenového hodografu'});
 const sys=()=>RL[sel.querySelector('select').value];
 const polyM=rs=>rs.reduce((P,r)=>L.conv(P,[1,-r[0]]),[1]);/* monic, real roots only in Z; complex pairs come as two entries with ±im */
 const polyC=rs=>{let P=[1];for(const r of rs){if(r[1]>0)P=L.conv(P,[1,-2*r[0],r[0]*r[0]+r[1]*r[1]]);else if(r[1]===0)P=L.conv(P,[1,-r[0]])}return P};
 sel.querySelector('select').addEventListener('change',()=>{step=0;lay();draw()});
 function lay(){const s=sys(),m=Math.max(3,...s.p.map(r=>Math.max(Math.abs(r[0]),Math.abs(r[1]))),...s.z.map(r=>Math.abs(r[0])))*1.5;P.layout({x:{min:-m*1.9,max:m*.5,label:'Re p'},y:{min:-m*.75,max:m*.75,label:'Im p'},equal:true,ratio:.62,shade:{x1:0}})}
 function analysis(s){const n=s.p.length,m=s.z.length,ps=s.p,zs=s.z;const sig=(ps.reduce((a,r)=>a+r[0],0)-zs.reduce((a,r)=>a+r[0],0))/(n-m||1);
  const real=[...ps.filter(r=>r[1]===0).map(r=>r[0]),...zs.map(r=>r[0])].sort((a,b)=>b-a);
  const seg=[];const xs=[...new Set([1e9,...real,-1e9])].sort((a,b)=>b-a);for(let i=0;i<xs.length-1;i++){const mid=(Math.min(xs[i],1e6)+Math.max(xs[i+1],-1e6))/2;const cnt=real.filter(x=>x>mid).length;if(cnt%2===1)seg.push([Math.max(xs[i+1],-1e3),Math.min(xs[i],1e3)])}
  /* breakaway: Σ1/(x−αi) − Σ1/(x−βj) = 0 on the real-axis segments */
  const f=x=>ps.reduce((a,r)=>a+(x-r[0])/((x-r[0])**2+r[1]**2),0)-zs.reduce((a,r)=>a+1/(x-r[0]),0);const br=[];
  for(const [a,b] of seg){const lo=Math.max(a,-60),hi=b;const N=600;let px=null,pv=null;for(let i=1;i<N;i++){const x=lo+(hi-lo)*i/N,fv=f(x);if(pv!==null&&finite(fv)&&finite(pv)&&Math.sign(fv)!==Math.sign(pv)&&Math.abs(fv-pv)<50){let u=px,w=x;for(let k=0;k<50;k++){const c=(u+w)/2;if(Math.sign(f(c))===Math.sign(f(u)))u=c;else w=c}br.push((u+w)/2)}px=x;pv=fv}}
  /* jω crossing: scan K */
  const A=polyC(ps),B=polyC(zs);let cross=null;let prevMax=null;for(let i=0;i<=400;i++){const K=10**(-2+7*i/400),rs=L.roots(L.addP(A,B.map(c=>c*K))),mx=Math.max(...rs.map(r=>r[0]));if(prevMax!==null&&prevMax<0&&mx>=0){let lo=10**(-2+7*(i-1)/400),hi=K;for(let k=0;k<60;k++){const c=Math.sqrt(lo*hi),r2=L.roots(L.addP(A,B.map(q=>q*c)));if(Math.max(...r2.map(r=>r[0]))<0)lo=c;else hi=c}const rs2=L.roots(L.addP(A,B.map(q=>q*hi)));cross={K:hi,w:Math.max(...rs2.map(r=>Math.abs(r[1])))};break}prevMax=mx}
  return {n,m,sig,seg,br,cross,A,B}}
 const STEP=['Póly × a nuly ○ otevřené smyčky','Úseky na reálné ose','Asymptoty a jejich těžiště','Odbočení z reálné osy (nebo návrat)','Průsečík s imaginární osou','Celý hodograf a póly uzavřené smyčky ■'];
 function draw(){const s=sys(),a=analysis(s),K=kc.v;P.begin();
  if(step>=1)a.seg.forEach((g,i)=>P.line('sg'+i,Math.max(g[0],P.x0-1),0,Math.min(g[1],P.x1+1),0,'lp-gap c1'));
  if(step>=2&&a.n>a.m){const d=a.n-a.m,R=(P.x1-P.x0)*2;for(let i=0;i<d;i++){const an=(180+360*i)/d*PI/180;P.line('as'+i,a.sig,0,a.sig+R*Math.cos(an),R*Math.sin(an),'pl-ann c4')}P.mark('sig',a.sig,0,'dot','c4',{size:5});P.text('sigt',a.sig,0,'σ = '+S.num(a.sig,2),' c4',{dy:-10,anchor:'middle'})}
  if(step>=3)a.br.forEach((x,i)=>{P.mark('br'+i,x,0,'o','c6',{size:5});P.text('brt'+i,x,0,S.num(x,2),' c6',{dy:20,anchor:'middle'})});
  if(step>=4&&a.cross){P.mark('cr1',0,a.cross.w,'dot','c5',{size:6});P.mark('cr2',0,-a.cross.w,'dot','c5',{size:6});P.text('crt',0,a.cross.w,'±j'+S.num(a.cross.w,2)+', K = '+S.num(a.cross.K,2),' c5',{dx:8,dy:-6})}
  if(step>=5){const tc={k:1,z:s.z.filter(r=>r[1]>=0).map(r=>[r[0],Math.abs(r[1])]),p:s.p.filter(r=>r[1]>=0).map(r=>[r[0],Math.abs(r[1])])};const rl=L.rlocus(tc,{view:P.x1-P.x0});rl.br.forEach((b,i)=>P.path('lb'+i,b,'pl-s c1'));
   L.roots(L.addP(a.A,a.B.map(c=>c*K))).forEach((r,i)=>P.mark('cl'+i,r[0],r[1],'sq','c4',{size:5}))}
  s.p.forEach((r,i)=>P.mark('p'+i,r[0],r[1],'x','c2',{size:7}));s.z.forEach((r,i)=>P.mark('z'+i,r[0],r[1],'o','c1',{size:7}));P.end();
  lab.textContent=`Krok ${step+1}/${NS}: ${STEP[step]}`;prev.disabled=step===0;next.disabled=step===NS-1;reset.disabled=step===0;
  const T=[`Hodograf má ${a.n} ${a.n===1?'větev':a.n<5?'větve':'větví'} (tolik, kolik je pólů). Začínají v pólech (K = 0)${a.m?` a ${a.m} z nich končí v ${a.m===1?'nule':'nulách'}`:''}; ${a.n-a.m} ${a.n-a.m===1?'odchází':'odcházejí'} do nekonečna.`,
   `Na hodografu je každý bod reálné osy, napravo od kterého je lichý počet reálných pólů a nul: ${a.seg.map(g=>'('+(g[0]<-100?'−∞':S.num(g[0],2))+'; '+S.num(g[1],2)+')').join(', ')}.`,
   a.n>a.m?`Těžiště σ = (součet pólů − součet nul)/(n − m) = ${S.num(a.sig,2)}, úhly asymptot (180° + i·360°)/${a.n-a.m}: ${Array.from({length:a.n-a.m},(_,i)=>S.num((180+360*i)/(a.n-a.m),0)+'°').join(', ')}.`:'Žádné asymptoty – každá větev končí v nule.',
   a.br.length?`Řešení Σ 1/(x − α) − Σ 1/(x − β) = 0 na úsecích reálné osy: x ≈ ${a.br.map(x=>S.num(x,2)).join(', ')}. Tam se dvě větve potkají a odbočí kolmo (nebo se na osu vrátí).`:'Na úsecích reálné osy se žádné dvě větve nepotkají.',
   a.cross?`Pro K ≈ ${S.num(a.cross.K,2)} přejdou větve přes imaginární osu v ±j${S.num(a.cross.w,2)} – nad tímto zesílením je smyčka nestabilní (stejné číslo dá Hurwitz).`:'Větve imaginární osu nepřekročí – smyčka je stabilní pro každé kladné K.',
   `Hotovo. Posuvníkem měň K a sleduj póly uzavřené smyčky ■ (kořeny A(p) + K·B(p)); dvojice mimo reálnou osu znamená kmitavou odezvu.`][step];
  txt.textContent=T}
 P.onResize=draw;lay();draw()});

/* ---------- 16: design tool ---------- */
hot('w-siso',host=>S.sisotool(host,{plant:{k:.1,p:[[0,0],[-1/3,0],[-1.25,0]]},reg:{k:2.5},tauMax:2}));

/* ---------- 17: lead compensator ---------- */
hot('w-lead-k',()=>{const A=L.plot($('w-lead-k'),{kind:'bode',k:1}),B=L.plot($('w-lead-0'),{kind:'bode',k:1});const out=D.createElement('div');out.className='siso-out';out.setAttribute('aria-live','polite');$('w-lead-0').parentNode.parentNode.after(out);
 const box=$('w-lead-ctl');const ac=logCtl(box,{label:'poměr α',min:1,max:20,value:6},()=>draw()),wc=logCtl(box,{label:'střed \\(\\omega_m\\)',min:.05,max:5,value:.6,unit:'rad/s'},()=>draw());S.typeset&&S.typeset(box);
 const Fs={k:.25,p:[[0,0],[-1/3,0],[-1.25,0]]};
 function draw(){const a=ac.v,T=1/(wc.v*Math.sqrt(a)),K={k:1,z:[[-1/(a*T),0]],p:[[-1/T,0]]},phm=Math.asin((a-1)/(a+1))*180/PI;
  A.set({kind:'bode',...K,asym:true,w:[.01,100],marks:[{x:wc.v,y:phm,axis:'y2',shape:'o',c:2,label:'φ_{max} = '+S.num(phm,0)+'°'}]});
  const G=L.series(Fs,K);B.set({kind:'bode',...G,margins:true,info:' ',w:[.01,100],more:[Fs]});const m0=L.margins(Fs),m1=L.margins(G);
  out.innerHTML=`<span>bez členu: \\(\\omega_ř\\) ${nv(m0.wgc,3,{w:6})} rad/s, \\(M_P\\) ${nv(m0.pm,1,{sign:true,w:6})}°</span><span>s členem: \\(\\omega_ř\\) ${finite(m1.wgc)?nv(m1.wgc,3,{w:6}):S.nvNone(6)} rad/s, \\(M_P\\) ${finite(m1.pm)?nv(m1.pm,1,{sign:true,w:6}):S.nvNone(6)}°</span>`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 18: optimum modulus ---------- */
hot('w-om-f',()=>{const F=$('w-om-f'),St=$('w-om-s');const out=D.createElement('p');out.setAttribute('aria-live','polite');St.after(out);
 const v=ctl('w-om-ctl',[{id:'K',label:'zesílení P regulátoru \\(K_R\\)',min:.3,max:5,step:.02,value:3,digits:2}],()=>draw());
 const mag=(K,w)=>{const re=.1*K-3.8*w*w,im=w-2.4*w*w*w;return .1*K/Math.hypot(re,im)};
 function draw(){const K=v.K,ws=L.logs(.01,3,300),m=ws.map(w=>mag(K,w)),mo=ws.map(w=>mag(1/.76,w)),pk=Math.max(...m);
  S.plot(F,{h:250,title:'|F_w(jω)| (lineárně)',x:{log:true,min:.01,max:3,label:'ω [rad/s]'},y:{label:'|F_w|',min:0,max:Math.max(1.5,Math.ceil(pk*10)/10)},series:[{data:ws.map((w,i)=>[w,m[i]]),c:1,label:'zvolené K_R'},{data:ws.map((w,i)=>[w,mo[i]]),c:3,dash:'dash',label:'optimální modul K_R = 1,32'}],legend:true});
  const G={k:.1*K,p:[[0,0],[-1/3,0],[-1.25,0]]};L.plot(St,{kind:'step',...G,loop:true,t:60,ycap:[-1,3],ylabel:'y(t)',more:[{k:.1/.76,p:[[0,0],[-1/3,0],[-1.25,0]]}]});
  out.innerHTML=`Maximum \\(|F_w|\\) = ${nv(pk,2,{w:5})} (rezonanční převýšení ${nv(Math.max(0,20*Math.log10(pk)),1,{w:5})} dB). Optimální modul: \\(K_R = 1/0{,}76 \\approx 1{,}32\\).`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 19: Ziegler–Nichols experiment ---------- */
hot('w-zn',host=>{const out=D.createElement('div');out.className='siso-out';out.setAttribute('aria-live','polite');host.after(out);
 const v=ctl('w-zn-ctl',[{id:'m',label:'regulátor',value:'P',options:[['P','P – hledej mez stability'],['PI','PI podle Z–N'],['PID','PID podle Z–N']]},{id:'K',label:'zesílení P regulátoru \\(K_R\\)',min:.5,max:6,step:.05,value:2,digits:2,when:v=>v.m==='P'}],()=>draw());
 const Kk=4,Tk=4*PI/Math.sqrt(3),Sp=[[2],[8,12,6,1]];
 function draw(){let R,txt;if(v.m==='P'){R=pidND(v.K,Infinity,0);txt=`P: \\(K_R\\) = ${nv(v.K,2,{w:5})}`}else if(v.m==='PI'){R=pidND(.45*Kk,.85*Tk,0);txt=`PI: \\(K_R\\) = ${nv(.45*Kk,2,{w:5})}, \\(T_I\\) = ${nv(.85*Tk,2,{w:5})} s`}else{R=pidND(.6*Kk,.5*Tk,.125*Tk,.05);txt=`PID: \\(K_R\\) = ${nv(.6*Kk,2,{w:5})}, \\(T_I\\) = ${nv(.5*Tk,2,{w:5})} s, \\(T_D\\) = ${nv(.125*Tk,2,{w:5})} s`}
  const o=loop({S:Sp,R,T:60,dt:.01});S.plot(host,{h:260,x:{label:'t [s]',min:0,max:60},y:{label:'y(t)',...yr([o.y],{lo:-1.5,hi:3.5})},lines:[{y:1,c:0}],series:[ser(o,'y',1,'výstup')]});
  out.innerHTML=`<span>\\(K_{krit}\\) = ${nv(Kk,2,{w:5})}, \\(T_{krit}\\) = ${nv(Tk,2,{w:5})} s</span><span>${txt}</span>`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 20: damping and pole position ---------- */
hot('w-poly-p',()=>{const Pp=L.plot($('w-poly-p'),{kind:'pz',k:1}),St=$('w-poly-s');const out=D.createElement('p');out.setAttribute('aria-live','polite');St.after(out);
 const v=ctl('w-poly-ctl',[{id:'xi',label:'tlumení pólů \\(\\xi\\)',min:.05,max:1,step:.01,value:.4,digits:2},{id:'wn',label:'vlastní frekvence \\(\\omega_n\\)',min:.3,max:3,step:.05,value:1.5,unit:'rad/s',digits:2},{id:'req',label:'požadované tlumení (výseč)',min:.3,max:.95,step:.01,value:.707,digits:2}],()=>draw());
 function draw(){const x=v.xi,w=v.wn,G=x>.999?{k:1,p:[[-w,0],[-w,0]]}:{k:1,p:[[-x*w,w*Math.sqrt(1-x*x)]]};
  Pp.set({kind:'pz',...G,damping:v.req,r:4,ratio:.8,info:' '});L.plot(St,{kind:'step',...G,t:20,ylabel:'y(t)'});
  const os=x<1?100*Math.exp(-PI*x/Math.sqrt(1-x*x)):0,ok=x>=v.req-1e-9;
  out.innerHTML=`Překmit ${nv(os,1,{w:5})} %, doba regulace (5 %) ≈ \\(3/(\\xi\\omega_n)\\) = ${nv(3/(x*w),2,{w:6})} s, póly jsou <b class="nv siso-st ${ok?'ok':'bad'}">${ok?'ve výseči':'mimo výseč'}</b>`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 21: sample and hold ---------- */
/* the smoothed staircase is its fundamental: amplitude sinc(πT/P), delay T/2 */
hot('w-zoh',host=>{const out=$('w-zoh-out');const v=ctl('w-zoh-ctl',[{id:'r',label:'kolik periody sinusovky trvá jedna \\(T\\)',min:.02,max:.4,step:.01,value:.12,digits:2},{id:'sync',label:'výstup až v dalším taktu (krok navíc)',type:'check',value:false}],()=>draw());
 function draw(){const T=v.r,d=v.sync?T:0,ts=lin(0,2,600),sq=[];for(let k=v.sync?-1:0;k*T<=2+1e-9;k++)sq.push([k*T+d,Math.sin(2*PI*k*T)]);
  const eq=(v.sync?1.5:.5)*T,am=Math.sin(PI*T)/(PI*T),pk=1.25;
  S.plot(host,{h:280,x:{label:'t / perioda sinusovky',min:0,max:2},y:{label:'signál',min:-1.4,max:1.4},series:[{data:ts.map(t=>[t,Math.sin(2*PI*t)]),c:1,label:'co chceme'},{data:sq,c:2,step:true,label:'co jde ven (schody)'},{data:ts.map(t=>[t,am*Math.sin(2*PI*(t-eq))]),c:3,dash:'dash',label:'co z toho zbude po vyhlazení'}],
   marks:sq.filter(p=>p[0]-d>=0).map(p=>({x:p[0]-d,y:p[1],shape:'dot',c:1,size:5})).concat([{x:pk,y:1,shape:'o',c:1,size:5},{x:pk+eq,y:am,shape:'o',c:3,size:5}]),
   notes:[{x:pk+eq/2,y:1.2,text:v.sync?'posun 3T/2':'posun T/2',c:3,anchor:'middle'}],lines:[{x:pk,c:1},{x:pk+eq,c:3}],legend:true});
  out.innerHTML=`Sinusovka přijde o ${nv(eq*100,1,{w:4})} % své periody později, tedy s fází ${nv(-eq*360,1,{sign:true,w:6})}°.`}
 draw()});

/* ---------- 21b: one control period on a time axis – read, compute, wait, write ---------- */
hot('w-takt',host=>{const out=$('w-takt-out'),bar=$('w-takt-bar'),NT=5,H0=6.35;/* lanes from the top: e, regulator, x, age of the value */
 const v=ctl('w-takt-ctl',[{id:'m',label:'kdy jde výsledek ven',value:'s',options:[['s','až v dalším taktu'],['h','hned po výpočtu']]},{id:'c',label:'doba výpočtu (zlomek \\(T\\))',min:.05,max:.95,step:.05,value:.35}],()=>draw());
 const P=L.LP(host,{alt:'Časová osa číslicového regulátoru: vzorek, výpočet, čekání, výstup'});let t=NT,run=false,raf=0,last=0;
 const e=q=>4.95+1.1*(.5+.5*Math.sin(1.25*q-1.1)),xo=e(0)-4.95,Y0=1.55,X=q=>Y0+(e(q)-4.95),col=k=>['c1','c3','c5'][((k%3)+3)%3];
 const lay=()=>P.layout({x:{min:-.02,max:NT,label:'čas [periody T]',ticks:[0,1,2,3,4,5],fmt:q=>q?(q>1?q:'')+'T':'0'},y:{min:0,max:H0,ticks:[],label:''},h:Math.max(330,Math.min(400,(host.clientWidth||700)*.5)),zero:false});
 const dim=on=>on?'':'opacity:.16';
 const rect=(key,a,b,y0,y1,cls,o)=>P.path(key,[[a,y0],[b,y0],[b,y1],[a,y1],[a,y0]],cls,o);
 function draw(){const d=v.m==='s'?1:v.c,full=t>=NT-1e-6;P.begin();const narrow=P.pw<520;
  P.text('l1',0,H0,'vstup: odchylka e(t) a její vzorky','',{px:P.Lm+6,dy:15});P.text('l2',0,4.55,'regulátor','',{px:P.Lm+6,dy:-3});P.text('l3',0,3.05,'výstup: zásah x(t)','',{px:P.Lm+6,dy:-3});P.text('l4',0,1.3,'jak starý je údaj na výstupu','',{px:P.Lm+6,dy:-3});
  P.path('e',lin(0,NT,160).map(q=>[q,e(q)]),'pl-s c0 thin');P.path('ew',lin(0,NT,160).map(q=>[q,X(q)]),'pl-s c0 dot thin');
  for(let k=0;k<=NT;k++)P.vline('g'+k,k,'pl-ann c0');
  for(let k=-2;k<NT;k++){const c=col(k),on=k<=t+1e-9,cEnd=k+v.c,w0=k+d,w1=k+1+d;
   if(k>=0){P.mark('s'+k,k,e(k),'dot',c,{size:8}).style.opacity=on?1:.16;
    rect('c'+k,k,Math.min(cEnd,NT),3.75,4.4,'pl-area '+c,{area:true,style:on?'fill-opacity:.55':'fill-opacity:.1'});if(!narrow&&v.c>.22||v.c>.5)P.text('ct'+k,k+v.c/2,4.07,'počítá','',{dy:4,anchor:'middle'}).style.opacity=on?1:.16;
    P.path('cl'+k,[[k,e(k)],[k,4.4]],'pl-ann '+c,{style:dim(on)});
    rect('w'+k,cEnd,k+1,3.75,4.4,'pl-ann c0',{style:dim(cEnd<=t)});if(!narrow&&v.c<.78||v.c<.45)P.text('wt'+k,(cEnd+k+1)/2,4.07,v.m==='s'?'čeká':'volno','',{dy:4,anchor:'middle'}).style.opacity=cEnd<=t?.75:.16}
   if(w0<NT&&w1>0){const a=Math.max(0,w0),b=Math.min(NT,w1),o=w0<=t+1e-9;P.path('x'+k,[[a,X(k)],[b,X(k)]],'pl-s '+c,{style:(o?'':'opacity:.16;')+'stroke-width:4'});
    /* the way of the result out, and the age of the held value: grows from d to d + 1 periods */
    if(k>=0)P.path('xl'+k,[[w0,v.m==='s'?4.07:3.75],[w0,X(k)]],'pl-ann '+c,{style:dim(o)});
    const s=q=>(q-k)/2*1.0;P.path('a'+k,[[a,s(a)*.95],[b,s(b)*.95]],'pl-s '+c,{style:dim(o)})}}
  const mean=d+.5;P.hline('am',mean/2*.95,'pl-ann c4');P.text('amt',0,mean/2*.95,'průměr '+(v.m==='s'?'3T/2':S.num(mean,2)+' T'),' c4',{px:P.Lm+P.pw-6,dy:-5,anchor:'end'});
  if(!full)P.line('now',t,0,t,H0,'lp-gap c4',{top:true});P.end();
  const tt=Math.min(t,NT-1e-4),k=Math.floor(tt+1e-9),ph=tt-k,kx=Math.floor(tt-d+1e-9);
  out.innerHTML=`Čas ${nv(t,2)} T: regulátor <b class="nv" style="min-width:7ch">${ph<v.c?'počítá':v.m==='s'?'čeká':'má volno'}</b>, na výstupu je zásah ze vzorku <b class="nv" style="min-width:3ch">${kx<0?'‒':kx}</b>, starý ${kx<0?S.nvNone(4):nv(tt-kx,2)} T.`}
 const btn=(txt,f)=>{const b=D.createElement('button');b.type='button';b.textContent=txt;b.addEventListener('click',f);bar.appendChild(b);return b};
 const stop=()=>{run=false;cancelAnimationFrame(raf);pb.textContent='▶ Spustit'},frame=n=>{if(!run)return;t+=Math.min(.1,(n-last)/1000)*.55;last=n;if(t>=NT){t=NT;stop()}draw();if(run)raf=requestAnimationFrame(frame)};
 const pb=btn('▶ Spustit',()=>{if(run){stop();return}if(t>=NT-1e-6)t=0;run=true;last=performance.now();pb.textContent='❚❚ Pozastavit';raf=requestAnimationFrame(frame)});pb.style.minWidth='9.5em';
 btn('Krok',()=>{stop();const st=[...Array(NT+1).keys()].flatMap(k=>[k,k+v.c]).filter(q=>q<=NT).sort((a,b)=>a-b);t=t>=NT-1e-6?0:st.find(q=>q>t+1e-6)??NT;draw()});btn('Celý průběh',()=>{stop();t=NT;draw()});
 const set=q=>{stop();t=Math.min(NT,Math.max(0,q.x));draw()};P.onDown=q=>{set(q);return true};P.onMove=set;P.onHover=()=>{P.svg.style.cursor='ew-resize'};
 if(window.IntersectionObserver)new IntersectionObserver(es=>{for(const q of es)if(!q.isIntersecting&&run)stop()}).observe(host);
 P.onResize=()=>{lay();draw()};lay();draw()});

/* ---------- 22: PID vs PSD ---------- */
hot('w-psd',host=>{const out=D.createElement('p');out.setAttribute('aria-live','polite');host.after(out);
 const v=ctl('w-psd-ctl',[{id:'T',label:'perioda vzorkování \\(T\\)',min:.05,max:1.5,step:.05,value:.4,unit:'s',digits:2}],()=>draw());
 const KR=4,TI=5,TD=.5,Sp=[[1],[5,6,1]];
 function psd(T,sync,Tend=15,dt=.005){const M=Math.ceil(T/dt);dt=T/M;const Ps=L.ss(Sp[0],Sp[1],dt),N=Math.round(Tend/dt);const q0=KR*(1+T/TI+TD/T),q1=-KR*(1+2*TD/T),q2=KR*TD/T;
  let e1=0,e2=0,x=0,held=0,pend=0;const o={t:[],y:[]};
  for(let k=0;k<=N;k++){const t=k*dt,y=Ps.yx();if(k%M===0){const e=1-y;x=x+q0*e+q1*e1+q2*e2;e2=e1;e1=e;if(sync){held=pend;pend=x}else held=x}o.t.push(t);o.y.push(y);Ps.step(held)}return o}
 function draw(){const T=v.T,c=loop({S:Sp,R:pidND(KR,TI,TD,.02),T:15,dt:.005}),a=psd(T,false),b=psd(T,true);
  S.plot(host,{h:270,x:{label:'t [s]',min:0,max:15},y:{label:'y(t)',...yr([c.y,a.y,b.y],{lo:-1.5,hi:3.5})},lines:[{y:1,c:0}],series:[ser(c,'y',1,'spojitý PID'),ser(a,'y',3,'PSD, výstup hned'),ser(b,'y',2,'PSD, výstup v dalším kroku')],legend:true});
  const os=o=>Math.max(0,(Math.max(...o.y)-1)*100);
  out.innerHTML=`Překmit: spojitý ${nv(os(c),1,{w:5})} %, PSD ${nv(os(a),1,{w:5})} %, PSD se synchronizací ${nv(os(b),1,{w:5})} %. Ekvivalentní zpoždění \\(T/2\\) = ${nv(T/2,2,{w:5})} s, \\(3T/2\\) = ${nv(1.5*T,2,{w:5})} s.`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 23: dead-beat ---------- */
hot('w-db',host=>{const out=D.createElement('p');out.setAttribute('aria-live','polite');host.after(out);
 const FW={s:{b:[0,1],t:'F_w = z⁻¹ (minimální pro skok)'},r:{b:[0,2,-1],t:'F_w = 2z⁻¹ − z⁻² (minimální pro rampu)'},rg:{b:[0,1.5,0,-.5],t:'F_w = 1,5z⁻¹ − 0,5z⁻³ (rampa, g₁ = 0,5)'},p:{b:[0,3,-3,1],t:'F_w = 3z⁻¹ − 3z⁻² + z⁻³ (minimální pro parabolu)'}};
 const v=ctl('w-db-ctl',[{id:'f',label:'přenos řízení',value:'r',options:Object.entries(FW).map(([k,s])=>[k,s.t])},{id:'w',label:'vstup',value:'skok',options:[['skok','skok w(k) = 1'],['rampa','rampa w(k) = k'],['parabola','parabola w(k) = k²/2']]}],()=>draw());
 function draw(){const f=FW[v.f],n=9,wf=v.w==='skok'?k=>1:v.w==='rampa'?k=>k:k=>k*k/2,y=L.stepZ(f.b,[1],n,wf),w=Array.from({length:n},(_,k)=>wf(k)),e=w.map((x,k)=>x-y[k]);
  const mx=Math.max(...y,...w)*1.15;S.plot(host,{h:250,x:{label:'k (perioda)',min:0,max:n-1,step:1},y:{label:'výstup',min:Math.min(0,...y)-.2,max:mx},series:[{data:w.map((x,k)=>[k,x]),c:6,step:true,dash:'dash',label:'w(k)'},{data:y.map((x,k)=>[k,x]),c:1,step:true,label:'y(k)'}],marks:y.map((x,k)=>({x:k,y:x,shape:'dot',c:1,size:4})),legend:true});
  const last=e.slice(-3);out.innerHTML=`Odchylka \\(e(k)\\): ${e.map(x=>S.num(x,2)).join('; ')} → ${last.every(x=>Math.abs(x)<1e-9)?'po konečném počtu kroků nulová':'neustálí se na nule'}.`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 23b: dead-beat on a continuous plant, between the samples ---------- */
/* Polynomials in x = z⁻¹, ascending powers. The plant is discretised exactly with ZOH: Ac(x) = Π(1 − e^{pT}x),
   Bc = Ac · (differences of the sampled step response), truncated to the plant order. */
hot('w-dbs',host=>{const out=D.createElement('p');out.setAttribute('aria-live','polite');const top=D.createElement('div'),bot=D.createElement('div');host.append(top,bot);host.after(out);
 const PL={A:{t:'1/(p+1) – setrvačná 1. řádu',num:[1],den:[1,1],p:[-1]},B:{t:'1/(p(p+1)) – astatická (motor)',num:[1],den:[1,1,0],p:[0,-1]},
  C:{t:'1/((2p+1)(p+1)) – dvě setrvačnosti',num:[1],den:[2,3,1],p:[-.5,-1]},E:{t:'1/(p+1)³ – třetí řád',num:[1],den:[1,3,3,1],p:[-1,-1,-1]}};
 const DS={ms:{t:'minimální pro skok F_w = z⁻¹ (krátí čitatel)'},rs:{t:'bez vlnění pro skok F_w = z⁻¹b(z)/b(1)'},mr:{t:'minimální pro rampu F_w = 2z⁻¹ − z⁻² (krátí čitatel)'},rr:{t:'bez vlnění pro rampu F_w = z⁻¹b(z)(r₀ + r₁z⁻¹)'},
  bad:{t:'bez vlnění pro skok, model má o 30 % větší zesílení'}};
 const v=ctl('w-dbs-ctl',[{id:'pl',label:'spojitá soustava',value:'B',options:Object.entries(PL).map(([k,o])=>[k,o.t])},{id:'ds',label:'korekční člen',value:'ms',options:Object.entries(DS).map(([k,o])=>[k,o.t])},
  {id:'w',label:'vstup',value:'s',options:[['s','skok w = 1'],['r','rampa w = t/(5T)']]},{id:'T',label:'perioda vzorkování \\(T\\)',min:.2,max:2,step:.05,value:.5,unit:'s',digits:2}],()=>draw());
 const mul=(a,b)=>{const r=new Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>r[i+j]+=x*y));return r},sub=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)-(b[i]||0));
 function plantZ(P,T,g=1){const n=P.p.length;let Ac=[1];for(const p of P.p)Ac=mul(Ac,[1,-Math.exp(p*T)]);
  const Ps=L.ss(P.num,P.den,T),st=[0];for(let k=1;k<=n;k++){Ps.step(1);st.push(Ps.yx())}const h=st.map((x,k)=>k?x-st[k-1]:0);
  const Bc=mul(Ac,h).slice(0,n+1).map(x=>x*g);return {Ac,Bc,b:Bc.slice(1)}}
 /* controller D = num/den in x; returns also Fw */
 function design(ds,Z){const {Ac,b}=Z,B1=b.reduce((s,x)=>s+x,0),x1=[0,1];
  if(ds==='ms'||ds==='mr'){const P=ds==='ms'?[1]:[2,-1],Fw=mul(x1,P);return {num:mul(P,Ac),den:mul(b,sub([1],Fw)),Fw}}
  let R;if(ds==='rr'){const g1=B1+b.reduce((s,x,i)=>s+i*x,0),r1=-g1/(B1*B1);R=[1/B1-r1,r1]}else R=[1/B1];
  const Fw=mul(mul(x1,b),R);return {num:mul(R,Ac),den:sub([1],Fw),Fw}}
 function sim(P,C,T,wf,np=14,m=40){const dt=T/m,Ps=L.ss(P.num,P.den,dt),e=[],x=[],o={t:[],y:[],w:[],tk:[],yk:[],xk:[]};let held=0;
  for(let k=0;k<=np*m;k++){const t=k*dt,y=Ps.yx();if(k%m===0){const j=k/m,ek=wf(t)-y;e.unshift(ek);let s=0;C.num.forEach((c,i)=>s+=c*(e[i]||0));C.den.forEach((c,i)=>{if(i)s-=c*(x[i-1]||0)});held=s/C.den[0];x.unshift(held);
    o.tk.push(t);o.yk.push(y);o.xk.push(held)}o.t.push(t);o.y.push(y);o.w.push(wf(t));
   /* a diverging run stops once the output is far off, so the autoscaled plot still shows how it grows */
   if(Math.abs(y)>5*Math.max(1,Math.abs(wf(t)))&&o.tk.length>3){o.stopped=true;break}Ps.step(held)}return o}
 function draw(){const P=PL[v.pl],T=v.T,Z=plantZ(P,T),C=design(v.ds,v.ds==='bad'?plantZ(P,T,1.3):Z),wf=v.w==='s'?t=>1:t=>t/(5*T),o=sim(P,C,T,wf),np=o.tk.length;
  const ek=o.yk.map((y,k)=>wf(o.tk[k])-y),sc=Math.max(1,...o.w.map(Math.abs)),tol=1e-7*sc;let ks=np;while(ks>0&&Math.abs(ek[ks-1])<tol)ks--;const settled=ks<=np-4;
  let rip=0;if(settled)o.t.forEach((t,i)=>{if(t>=o.tk[ks]-1e-9)rip=Math.max(rip,Math.abs(o.y[i]-o.w[i]))});
  const xa=o.xk.map(Math.abs),grow=xa[np-1]>3*Math.max(1e-9,...xa.slice(2,6))&&xa[np-1]>1;
  S.plot(top,{h:230,x:{label:'t [s]',min:0,max:o.t[o.t.length-1]},y:{label:'y(t)',...yr([o.y,o.w],{inc:[0]})},series:[{data:o.t.map((t,i)=>[t,o.w[i]]),c:6,dash:'dash',label:'w(t)'},ser(o,'y',1,'y(t) spojitě')],
   marks:o.tk.map((t,k)=>({x:t,y:o.yk[k],shape:'dot',c:3,size:5})),legend:true});
  S.plot(bot,{h:170,x:{label:'t [s]',min:0,max:o.t[o.t.length-1]},y:{label:'x(t)',...yr([o.xk],{inc:[0]})},series:[{data:o.tk.map((t,k)=>[t,o.xk[k]]).concat([[o.t[o.t.length-1],o.xk[np-1]]]),c:2,step:true,label:'akční zásah (tvarovač)'}],legend:true});
  const zr=Z.b.length>1?-Z.b[1]/Z.b[0]:null;
  const zeros=Z.b.length===2?[zr]:Z.b.length===3?(()=>{const [c0,c1,c2]=Z.b,dd=c1*c1-4*c2*c0;return dd>=0?[(-c1+Math.sqrt(dd))/(2*c0),(-c1-Math.sqrt(dd))/(2*c0)]:[]})():[];
  /* zeros of b(z): b0 z^k + b1 z^(k-1) + … = 0 */
  const zt=zeros.length?'Nuly čitatele \\(b(z)\\) soustavy s tvarovačem: '+zeros.map(z=>`\\(z = ${S.num(z,2).replace(',','{,}')}\\)`).join(', ')+(zeros.some(z=>Math.abs(z)>1)?' – jedna je <b>mimo jednotkovou kružnici</b>.':'.'):'Čitatel \\(b(z)\\) nemá žádnou nulu (soustava 1. řádu).';
  let verdict;if(grow||o.stopped)verdict='<b>Nefunguje:</b> akční zásah roste nade všechny meze'+(o.stopped?` (simulace zastavena v ${nv(o.t[o.t.length-1],1)} s, výstup už byl daleko mimo).`:'.');
  else if(!settled){const ea=ek.map(Math.abs),e1=ea[np-1],e0=ea[Math.floor(np/2)];
   verdict='<b>Konečný děj se nekoná:</b> '+(e1<.2*e0?'odchylka ve vzorcích jen postupně klesá k nule, jako u spojitého regulátoru.':e1>1.5*e0?'odchylka ve vzorcích roste.':`odchylka ve vzorcích se ustálí na ${nv(ek[np-1],3,{w:5})}.`)}
  else if(rip>.02*sc)verdict=`Ve vzorcích je odchylka nulová od kroku ${ks}, ale <b>mezi vzorky výstup kmitá</b> až o ${nv(rip,3,{w:5})}.`;
  else verdict=`Odchylka je nulová od kroku ${ks} <b>i mezi vzorky</b>.`;
  out.innerHTML=`${verdict} Největší akční zásah ${nv(Math.max(...xa),1,{w:7})}. ${zt}`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 24: cascade ---------- */
hot('w-kask',host=>{const out=D.createElement('p');out.setAttribute('aria-live','polite');host.after(out);
 const v=ctl('w-kask-ctl',[{id:'kde',label:'kde působí porucha',value:'in',options:[['in','uvnitř vnitřní smyčky (před S₁)'],['out','za vnitřní smyčkou (před S₂)']]},{id:'u',label:'velikost poruchy od 30 s',min:-1,max:1,step:.05,value:.5,digits:2}],()=>draw());
 const dt=.01,Tend=80;
 function sim(cas){const S1=L.ss([1],[1,1],dt),S2=L.ss([1],[10,7,1],dt),R1=cas?L.ss(...pidND(1.2,6,0),dt):L.ss(...pidND(1.6,6,0),dt),R2=L.ss([4],[1],dt);const o={t:[],y:[]};
  for(let k=0;k<=Tend/dt;k++){const t=k*dt,uu=t>=30?v.u:0,y=S2.yx(),s1=S1.yx(),e=1-y,x1=R1.y(e);let x2=cas?R2.y(x1-s1):x1;o.t.push(t);o.y.push(y);
   S1.step(x2+(v.kde==='in'?uu:0));S2.step(s1+(v.kde==='out'?uu:0));R1.step(e);if(cas)R2.step(x1-s1)}return o}
 function draw(){const a=sim(false),b=sim(true);S.plot(host,{h:260,x:{label:'t [s]',min:0,max:Tend},y:{label:'y(t)',...yr([a.y,b.y])},lines:[{y:1,c:0}],series:[ser(a,'y',2,'jednoduchá smyčka (PI)'),ser(b,'y',1,'kaskáda (PI + vnitřní P)')],legend:true});
  const dev=o=>Math.max(...o.y.map((y,i)=>o.t[i]>=30?Math.abs(y-1):0));out.innerHTML=`Největší odchylka po poruše: jednoduchá smyčka ${nv(dev(a),3,{w:5})}, kaskáda ${nv(dev(b),3,{w:5})}.`}
 draw()});

/* ---------- 25: model-based delay compensation ---------- */
hot('w-smith',host=>{const v=ctl('w-smith-ctl',[{id:'tau',label:'dopravní zpoždění \\(\\tau\\)',min:0,max:3,step:.05,value:1,unit:'s',digits:2},{id:'err',label:'chyba odhadu zpoždění v modelu',min:-.5,max:.5,step:.05,value:0,digits:2}],()=>draw());
 const dt=.005,Tend=25;
 function sim(smith){const Pl=L.ss([1],[2,1],dt),Mo=L.ss([1],[2,1],dt),R=L.ss(...pidND(2,2,0),dt);const m=Math.round(v.tau/dt),mm=Math.round(Math.max(0,v.tau*(1+v.err))/dt);
  const bp=new Array(Math.max(1,m)).fill(0),bm=new Array(Math.max(1,mm)).fill(0);let ip=0,im=0;const o={t:[],y:[]};
  for(let k=0;k<=Tend/dt;k++){const t=k*dt;let yp=m?bp[ip]:Pl.yx();const ym=Mo.yx(),ymd=mm?bm[im]:ym;const fb=smith?ym+(yp-ymd):yp;const e=1-fb,x=R.y(e);o.t.push(t);o.y.push(Math.abs(yp)<50?yp:NaN);
   if(m){bp[ip]=Pl.yx();ip=(ip+1)%m}if(mm){bm[im]=ym;im=(im+1)%mm}Pl.step(x);Mo.step(x);R.step(e)}return o}
 function draw(){const a=sim(false),b=sim(true);S.plot(host,{h:260,x:{label:'t [s]',min:0,max:Tend},y:{label:'y(t)',...yr([a.y,b.y],{lo:-1.5,hi:3.5})},lines:[{y:1,c:0}],series:[ser(a,'y',2,'PI bez modelu'),ser(b,'y',1,'PI s modelem (Smithův prediktor)')],legend:true})}
 draw()});
}
