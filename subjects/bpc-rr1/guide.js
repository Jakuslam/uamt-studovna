/* Data for the shared parts of the guide (rendered by engine/guide.js). */
Studovna.guide={
required:[],
exam:[
 ['Přenosy a ustálené stavy',[['Rozhodni, jestli zadaný přenos může být přenosem řízení, poruchy, odchylky nebo akční veličiny – a proč','limitni-vety'],['Spočítej ustálenou odchylku pro skok, rampu nebo poruchu; navrhni zesílení na předepsanou odchylku','odchylka'],['Napiš přenosy rozvětveného obvodu a podmínku invariantnosti vůči poruše','rozvetvene']]],
 ['Frekvenční charakteristiky',[['Do zadané amplitudové charakteristiky dokresli fázi a urči přenos i se zesílením','faze-z-amplitudy'],['Nakresli frekvenční charakteristiku v komplexní rovině pro ω od −∞ do ∞ a vyznač směr růstu ω','komplexni-rovina'],['Z fáze v jednom kmitočtu dopočítej dopravní zpoždění a dokresli fázi','bode-pravidla'],['Odečti z grafu kmitočet řezu, zásobu stability v amplitudě a ve fázi','zasoby']]],
 ['Stabilita',[['Hurwitzovým nebo Routh–Schurovým kritériem urči rozsah parametrů regulátoru, pro který je smyčka stabilní','stabilita'],['Nyquistovým kritériem rozhodni o stabilitě, i když má otevřená smyčka nestabilní póly','nyquist-kriterium'],['Přiřaď frekvenční charakteristiku k jednomu z nabízených přenosů a zdůvodni (znaménko, zpoždění)','nyquist-zjednodusene'],['Kořenovým hodografem urči, pro jaká zesílení je smyčka stabilní a kdy kmitavá','hodograf']]],
 ['Návrh regulátoru',[['Navrhni PID metodou Ziegler–Nicholse (kritické zesílení a perioda z modelu)','zn'],['Navrhni P, PD, PI nebo PID na předepsanou fázovou bezpečnost tvarováním frekvenční charakteristiky','navrh'],['Urči zesílení regulátoru metodou optimálního modulu','om'],['Navrhni regulátor metodou standardních tvarů charakteristického polynomu','whiteley'],['Spočítej lineární integrální kritérium z průběhu odchylky nebo akční veličiny','kriteria']]],
 ['Diskrétní regulace',[['Převeď spojitý PID na PSD a napiš diferenční rovnici','psd'],['Z diferenční rovnice nebo odezvy urči typ regulátoru a jeho konstanty','psd-identifikace'],['Zvol periodu vzorkování podle dovoleného zhoršení fáze','perioda'],['Navrhni diskrétní korekční člen s konečným počtem kroků','konecny-pozadavky']]],
 ['Vícerozměrové systémy',[['Navrhni regulátor, který zajistí autonomnost a předepsanou ustálenou odchylku','mimo']]]
],
cardTopics:{zaklady:'Smyčka a soustavy',frek:'Frekvenční charakteristiky',reg:'Regulátory a přenosy',stab:'Stabilita',navrh:'Návrh regulátoru',disk:'Diskrétní regulace',rozv:'Rozvětvené a MIMO'},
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
 ['reg',0,'Přepočti r₀, r<sub>i</sub>, r_d na K_R, T_I, T_D.','K_R = r₀, T_I = r₀/r<sub>i</sub>, T_D = r_d/r₀.'],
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
 ['stab',0,'Směry a těžiště asymptot kořenového hodografu?','σ = (Σ póly − Σ nuly)/(počet pólů − počet nul), φ = (180° + i·360°)/(počet pólů − počet nul).'],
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
 lab.appendChild(r);host.appendChild(lab);show();return {get v(){return 10**+r.value},set(v){r.value=Math.log10(v);show()}}}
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
hot('w-sous',host=>{const sel=$('w-sous-sel');const make=()=>{const id=sel.value,P=PLANTS[id];if(!P)return;/* any change of the system turns the choice into „vlastní“, „Výchozí“ brings it back */
  S.sisotool(host,{loop:false,plant:P,views:['pz','step','bode'],tau:id==='dz',tauMax:3,onEdit:own=>{sel.value=own?'own':id}})};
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
const NBS={a:{k:5,p:[[0,0],[-1,0]],t:'5/(p(p+1))'},b:{k:2,p:[[-1,0],[-1,0],[-1,0]],t:'2/(p+1)³'},c:{k:.1,z:[[0,0]],p:[[-1,0],[-10,0]],t:'0,1p/((p+1)(0,1p+1))',fit:true},d:{k:1,p:[[-.5,0]],tau:1,t:'e^(−p)/(2p+1)'}};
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
 const v=ctl('w-pid-ctl',[{id:'typ',label:'regulátor',value:'PID',options:[['P','P'],['I','I'],['PI','PI'],['PD','PD (reálný)'],['PID','PID (reálný)']]},{id:'K',label:'\\(K_R\\)',min:.5,max:5,step:.1,value:2,digits:2,when:v=>v.typ!=='I'},/* the I regulator is 1/(T_I p), it has no K_R */
  {id:'TI',label:'\\(T_I\\)',min:.5,max:10,step:.1,value:4,unit:'s',digits:2,when:v=>v.typ!=='P'&&v.typ!=='PD'},{id:'TD',label:'\\(T_D\\)',min:.1,max:3,step:.05,value:.5,unit:'s',digits:2,when:v=>v.typ==='PD'||v.typ==='PID'},{id:'N',label:'\\(N\\) (\\(\\varepsilon = T_D/N\\))',min:2,max:50,step:1,value:8,int:false,when:v=>v.typ==='PD'||v.typ==='PID'}],()=>draw());
 function nd(){const K=v.K,TI=v.TI,TD=v.TD,e=TD/v.N;switch(v.typ){case'P':return pidND(K,Infinity,0);case'I':return [[1],[TI,0]];case'PI':return pidND(K,TI,0);case'PD':return pidND(K,Infinity,TD,e);default:return pidND(K,TI,TD,e)}}
 function draw(){const [n,d]=nd(),G=L.sys({num:n,den:d}),r=L.step(G,{t:10,n:2000});
  S.plot(T,{h:250,title:'Odezva regulátoru na skok odchylky',x:{label:'t [s]',min:0,max:10},y:{label:'x(t)',...yr([r.y],{inc:[0,2]})},series:[{data:r.t.map((t,i)=>[t,r.y[i]]),c:5}]});
  B.set({kind:'bode',...G,asym:true,w:[.01,1000]})}
 draw()});

/* ---------- 7b: realisation constant ε = T1·T2/((T1+T2)·N) ---------- */
hot('w-eps-b',()=>{const B=L.plot($('w-eps-b'),{kind:'bode',k:1}),Tp=$('w-eps-t'),out=$('w-eps-out');
 const box=$('w-eps-ctl');const t1=logCtl(box,{label:'\\(T_1\\)',min:.2,max:20,value:5,unit:'s'},()=>draw()),t2=logCtl(box,{label:'\\(T_2\\)',min:.2,max:20,value:1,unit:'s'},()=>draw()),nc=logCtl(box,{label:'\\(N\\)',min:2,max:100,value:10},()=>draw());S.typeset&&S.typeset(box);
 function draw(){const T1=t1.v,T2=t2.v,N=nc.v,e=T1*T2/(T1+T2)/N,k=1/(T1+T2),z=[[-1/T1,0],[-1/T2,0]],R=L.sys({k,z,p:[[0,0],[-1/e,0]]}),I=L.sys({k,z,p:[[0,0]]}),near=Math.abs(Math.log(T1/T2))<.35,sum=1/T1+1/T2,fast=Math.max(1/T1,1/T2);
  const db=w=>L.bode(R,w).db;
  B.set({kind:'bode',...R,w:[.01,1000],db:[-60,60],more:[I],ratio:.72,info:'Plně reálný PID, čárkovaně ideální. ○ nuly regulátoru, × realizační pól.',marks:[{x:1/T1,y:db(1/T1),shape:'o',c:1,label:near?'1/T_1, 1/T_2':'1/T_1',dy:20,...(near?{}:T1>T2?{dx:-8,anchor:'end'}:{})},{x:1/T2,y:db(1/T2),shape:'o',c:1,label:near?'':'1/T_2',dy:20,...(T2>T1?{dx:-8,anchor:'end'}:{})},{x:1/e,y:db(1/e),shape:'x',c:5,label:'1/ε',dy:-12}]});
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
hot('w-odchylka',host=>{const mk=t=>{const e=D.createElement(t);host.appendChild(e);return e};const box=mk('div'),cy=mk('div'),ce=mk('div'),out=mk('p');out.setAttribute('aria-live','polite');out.style.minHeight='3.2em';
 const v=S.ui.controls(box,[{id:'rs',label:'řád astatismu \\(r+s\\)',value:1,options:[[0,'0 – bez integrátoru'],[1,'1 – jeden integrátor'],[2,'2 – dva integrátory']]},{id:'w',label:'žádaná hodnota',value:1,options:[[0,'skok w(t) = 1'],[1,'rampa w(t) = t'],[2,'parabola w(t) = t²/2']]},{id:'K',label:'zesílení smyčky \\(K_0\\)',min:.5,max:10,step:.1,value:2,digits:2}],()=>draw());
 /* top: w and y; below: their difference e = w − y (no filled areas – the area only matters for the integral criteria) */
 function draw(){const K=v.K,rs=+v.rs,k=+v.w,T=[15,12,8][k];const L0=rs===0?{k:K,p:[[-1,0],[-2,0]]}:rs===1?{k:K,p:[[0,0],[-1,0]]}:{k:K,z:[[-.5,0]],p:[[0,0],[0,0],[-5,0]]};
  const P=L.poly(L.sys(L0)),den=L.addP(P.den,P.num);let num=P.den.slice(),dd=den.slice();for(let i=0;i<k;i++)dd=L.conv(dd,[1,0]);
  const r=L.step(L.sys({num,den:dd}),{t:T,n:1200});const th=k<rs?0:k===rs?(rs===0?1/(1+K):1/K):Infinity;
  const w=t=>[1,t,t*t/2][k],E=r.t.map((t,i)=>[t,r.y[i]]),Y=E.map(([t,e])=>[t,w(t)-e]);
  const ry=yr([Y.map(q=>q[1])],{inc:[0,w(T)]});if(Math.min(...Y.map(q=>q[1]))>-.02)ry.min=0;
  S.plot(cy,{h:260,left:70,title:'Odezva řízení: výstup y(t) sleduje žádanou hodnotu w(t)',x:{min:0,max:T},y:{label:'w(t), y(t)',...ry},legend:true,
   series:[{data:k?r.t.map(t=>[t,w(t)]):[[0,1],[T,1]],c:4,dash:'dash',label:'žádaná hodnota w(t)'},{data:Y,c:1,label:'výstup y(t)'}]});
  S.plot(ce,{h:210,left:70,title:'Odchylka e(t) = w(t) − y(t): o kolik se křivky nahoře liší',x:{label:'t [s]',min:0,max:T},y:{label:'e(t)',...yr([r.y],{inc:[0,finite(th)?th*1.25:0]})},series:[{data:E,c:2,label:'odchylka'}],lines:finite(th)?[{y:th,c:4,label:'e(∞)'}]:[]});
  const num1=finite(th)?S.nv(th,3,{w:6}):'<b class="nv" style="min-width:6ch">∞</b>';
  out.innerHTML=`Ustálená odchylka \\(e(\\infty)\\) = ${num1}. `+(k<rs?'Výstup žádanou hodnotu dožene.':k>rs?'Výstup nestačí a zaostává čím dál víc.':k===0?'Výstup se ustálí kousek vedle žádané hodnoty.':'Výstup jede stejně rychle jako žádaná hodnota, ale pořád o stejný kus pozadu.');S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 9b: Routh–Schur reduction written step by step, as on paper ---------- */
hot('w-rs',host=>{const EX=[['1 6 11 6 5','4. řád: p⁴ + 6p³ + 11p² + 6p + 5'],['1 6 11 6 15','4. řád: totéž s posledním členem 15'],['2 4 10 12 9 2','5. řád: 2p⁵ + 4p⁴ + 10p³ + 12p² + 9p + 2'],['1 2 4 4 5 4','5. řád: p⁵ + 2p⁴ + 4p³ + 4p² + 5p + 4'],['1 1 2 5 3 1','5. řád, chyták: druhý řád vypadá dobře'],['','vlastní koeficienty']];
 const mk=(t,c,p)=>{const e=D.createElement(t);if(c)e.className=c;(p||host).appendChild(e);return e};
 const box=mk('div','sim-ctl');box.innerHTML=`<label style="display:block"><span style="display:block;font-weight:700;color:var(--ink)">koeficienty od nejvyšší mocniny, s mezerami</span><input type="text" style="display:block;width:100%;box-sizing:border-box;margin-top:4px;font-size:18px;font-weight:600;border:2px solid var(--acc)" inputmode="text" autocomplete="off" spellcheck="false"></label><label><span>nebo hotový příklad</span><select>${EX.map((e,i)=>`<option value="${i}">${e[1]}</option>`).join('')}</select></label>`;
 const sel=box.querySelector('select'),inp=box.querySelector('input'),pol=mk('p'),bar=mk('div','sim-bar'),wrap=mk('div','scroll'),txt=mk('p');txt.setAttribute('aria-live','polite');txt.style.minHeight='4.6em';wrap.style.margin='10px 0';
 let step=0,plan=null;const f=x=>S.num(Math.abs(x)<1e-9?0:+x.toFixed(3),Math.abs(x-Math.round(x))<1e-9?0:Math.abs(x*10-Math.round(x*10))<1e-6?1:3);
 /* rows of the reduction down to the second order; only a zero divisor ends it earlier. Stable ⟺ every α and the last row positive
    (a non-positive number in an earlier row always shows up in one of them) */
 const pos=x=>x>1e-9;
 function solve(c){const R=[];let a=c.slice();for(;;){if(a.length<=3||Math.abs(a[1])<1e-9){R.push({a});break}const al=a[0]/a[1],sub=a.map((_,i)=>i%2===0&&i+1<a.length?al*a[i+1]:null);R.push({a,al,sub});a=a.map((x,i)=>sub[i]==null?x:x-sub[i]).slice(1)}
  return {R,zero:a.length>3,bad:R.some(r=>r.a.some(x=>!pos(x)))}}
 const parse=()=>{const c=inp.value.trim().replace(/−/g,'-').split(/[\s;]+/).map(x=>+x.replace(',','.'));return c.length>=3&&c.length<=9&&c.every(finite)&&c[0]!==0?c.map(x=>x*Math.sign(c[0])):null};
 const btn=(t,g)=>{const b=mk('button','',bar);b.type='button';b.textContent=t;b.addEventListener('click',g);return b};
 const last=()=>plan?2*(plan.R.length-1):0,prev=btn('◀ Zpět',()=>{step--;draw()}),next=btn('Další krok ▶',()=>{step++;draw()}),all=btn('Celý postup',()=>{step=last();draw()}),reset=btn('Od začátku',()=>{step=0;draw()});
 function load(){const c=parse();plan=c?solve(c):null;pol.innerHTML=plan?`\\(\\Delta(p) = ${c.map((x,i)=>{const e=c.length-1-i,m=Math.abs(x);return m<1e-12?'':(x<0?'-':'+')+(m===1&&e?'':f(m).replace(',','{,}'))+(e?e>1?`p^{${e}}`:'p':'')}).join('').replace(/^\+/,'')}\\)`:'';S.typeset&&S.typeset(pol);step=0;wrap.style.minHeight=34*(2*Math.max(4,plan?plan.R.length:0)-1)+'px';/* room for the whole table of a fifth-order polynomial, so nothing jumps while stepping or changing the example */draw()}
 function draw(){prev.disabled=!plan||step<=0;reset.disabled=!plan||step<=0;next.disabled=all.disabled=!plan||step>=last();
  if(!plan){wrap.innerHTML='';txt.textContent='Zadej tři až devět čísel oddělených mezerou, první nesmí být nula. Chybějící mocninu zapiš jako 0.';return}
  const n=plan.R[0].a.length,dec=x=>(f(x).split(',')[1]||'').length,/* columns are aligned on the decimal comma: missing decimals are added invisibly */
   D0=Array.from({length:n},(_,i)=>Math.max(...plan.R.flatMap(r=>{const j=i-(n-r.a.length);return j<0?[0]:[dec(r.a[j]),r.sub&&r.sub[j]!=null?dec(r.sub[j]):0]}))),
   gap=(i,x)=>{const m=D0[i]-dec(x);return m>0?`<span aria-hidden="true" style="visibility:hidden">${(dec(x)?'':',')+'0'.repeat(m)}</span>`:''},td=(h,st='')=>`<td style="padding:5px 7px 5px 15px;text-align:right;border:0;white-space:nowrap;font-variant-numeric:tabular-nums;${st}">${h}</td>`;let h='';
  const shown=Math.floor(step/2);/* full reductions written so far; an odd step = underlining and α of the current row */
  plan.R.forEach((r,k)=>{if(k>shown)return;const off=n-r.a.length,cur=k===shown,mark=r.al!=null&&(!cur||step%2===1),fin=k===plan.R.length-1;
   h+=`<tr${k?' style="border-top:1.5px solid var(--ink)"':''}>`+Array.from({length:n},(_,i)=>{const j=i-off;if(j<0)return td(j===-1?'<span style="color:var(--mut)">0</span>'+gap(i,0):'');const x=r.a[j],u=mark&&j%2===1,neg=!(x>1e-9);
     return td(u?`<span style="position:relative;border-bottom:2px solid var(--red)">${f(x)}<span aria-hidden="true" style="position:absolute;left:-13px;bottom:-15px;color:var(--red);font-size:15px">↙</span></span>`+gap(i,x):f(x)+gap(i,x),(neg?'color:var(--no);font-weight:700;':fin&&!plan.bad?'color:var(--ok);font-weight:700;':'')+(cur?'':''))}).join('')+td(mark?`α<sub>${k+1}</sub> = ${f(r.a[0])} / ${f(r.a[1])} = <b${r.al<0?' style="color:var(--no)"':''}>${f(r.al)}</b>`:'','text-align:left;padding-left:18px;color:var(--mut)')+'</tr>';
   if(k<shown)h+='<tr>'+Array.from({length:n},(_,i)=>{const j=i-off;return td(j>=0&&r.sub[j]!=null?(r.sub[j]<0?'+'+f(-r.sub[j]):'−'+f(r.sub[j]))+gap(i,r.sub[j]):'','color:var(--red);padding-bottom:9px')}).join('')+td('odečteme','text-align:left;padding-left:18px;color:var(--mut)')+'</tr>'});
  wrap.innerHTML=`<table style="border-collapse:collapse;width:auto;margin:0" aria-label="Routh–Schurova redukce"><tbody>${h}</tbody></table>`;
  const r=plan.R[shown],ord=r.a.length-1,end=step===last();let t;
  if(end){const rs=L.roots(plan.R[0].a),cz=rs.filter(q=>q[0]>1e-7).length,no=cz||!rs.some(q=>Math.abs(q[0])<=1e-7)?false:null,chip=ok=>`<span style="white-space:nowrap">${S.verdict(ok)}.</span>`;
   const q=plan.R[shown].a,aneg=plan.R.some(z=>z.al<0),cestou=plan.R.slice(0,-1).some(z=>z.a.some(x=>!pos(x)));
   t=!plan.bad?`Zbyl druhý řád a všechno je kladné. Smyčka je ${chip(true)}`
    :plan.zero?`Druhý koeficient vyšel nula a tou se dělit nedá, postup končí. Smyčka je ${chip(no)}`
    :q.every(pos)||aneg&&q.every(x=>!pos(x))?`V druhém řádu mají čísla stejné znaménko, ale cestou vyšla záporná α. Smyčka je ${chip(no)}`
    :`V druhém řádu není všechno kladné${cestou?' (mínus nebo nula se objevily už cestou)':''}. Smyčka je ${chip(no)}`;
   t+=` Kontrola kořenů: ${cz?`${cz} ${cz===1?'leží':cz<5?'leží':'leží'} vpravo`:rs.some(q=>Math.abs(q[0])<=1e-7)?'některé leží přímo na imaginární ose':'všechny leží vlevo'}, největší reálná část je ${f(Math.max(...rs.map(q=>q[0])))}.`}
  else if(step%2===0)t=(step?'První koeficient se vyrušil, ':'Koeficienty vedle sebe, ')+`${step?'zbyl':'je to'} ${ord}. řád. `+(r.a.every(pos)?step?'Všechno je kladné, pokračuj. ':'':'<b style="color:var(--no)">Není tu všechno kladné, stabilní už nebude.</b> Můžeš skončit, nebo dopočítat: projeví se to v druhém řádu, nebo zápornou α. ')+'Teď podtrhni každý druhý.';
  else t=`α<sub>${shown+1}</sub> = první / druhý = ${f(r.al)}. Podtržené vynásob α, napiš je o jedno místo doleva a odečti.`;
  txt.innerHTML=t}
 sel.addEventListener('change',()=>{const e=EX[+sel.value][0];if(e)inp.value=e;else inp.focus();load()});
 inp.addEventListener('input',()=>{const i=EX.findIndex(e=>e[0]&&e[0]===inp.value.trim());sel.value=i<0?EX.length-1:i;load()});
 inp.value=EX[0][0];load()});

/* ---------- 10: stability region of the PD example ---------- */
hot('w-stab-m',()=>{const M=$('w-stab-m'),St=$('w-stab-s');const out=D.createElement('p');out.setAttribute('aria-live','polite');St.after(out);
 const v=ctl('w-stab-ctl',[{id:'K',label:'zesílení \\(K\\)',min:.5,max:30,step:.5,value:4,digits:2},{id:'T',label:'derivační konstanta \\(T\\)',min:0,max:5,step:.05,value:1,unit:'s',digits:2}],()=>draw());
 const Ts=lin(0,2.49,120);
 function draw(){const K=v.K,T=v.T,stab=K*(2*T-5)>-10;
  S.plot(M,{h:260,title:'Oblast stability v rovině (T, K)',x:{label:'T [s]',min:0,max:5},y:{label:'K',min:0,max:30},series:[{data:[...Ts.map(t=>[t,Math.min(40,10/(5-2*t))]),[2.5,40],[5,40]],c:3,area:true,label:'hranice stability',tip:false}],
   marks:[{x:T,y:K,shape:'o',c:stab?3:2,size:7}],notes:[{x:3.7,y:15,text:'stabilní pro každé K',c:3,anchor:'middle'},{x:.9,y:26,text:'nestabilní',c:2,anchor:'middle'}]});
  const G={k:.2*K,z:T>0?[[-1/T,0]]:[],p:[[0,0],[-.2,0],[-.2,0]]};L.plot(St,{kind:'step',...G,loop:true,t:80,ycap:[-1.5,3.5],ylabel:'y(t)'});
  out.innerHTML=`Hurwitz: \\(10(1+0{,}2KT) - 25\\cdot 0{,}2K\\) = ${nv(10*(1+.2*K*T)-5*K,2,{sign:true,w:8})} → smyčka je ${S.verdict(stab)}`;S.typeset&&S.typeset(out)}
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
  /* arrow on a part of the curve that is inside the view */
  const vis=k=>cs[k][0]>-4.8&&cs[k][0]<1.8&&Math.abs(cs[k][1])<Pp.y1*.93,ka=[N/8,3*N/8,N/2,N/16,7*N/16].find(vis)??N/8;Pp.path('ar',[],'pl-mk dot c4',{d:arrowD(Pp,cs[ka],cs[ka+3]),top:true});Pp.end();
  const fin=fs.filter(q=>finite(q[0])&&Math.hypot(...q)<60),ex=Math.max(.6,...fin.map(q=>Math.max(Math.abs(q[0]),Math.abs(q[1]))))*1.15;
  Pf.layout({x:{min:-ex,max:ex,label:'Re F'},y:{min:-ex,max:ex,label:'Im F'},equal:true,ratio:.8});Pf.begin();Pf.path('f',fs,'pl-s c4');Pf.mark('o',0,0,'dot','c2',{size:6});const fa=fs[ka],fb=fs[ka+3];Pf.path('ar',[],'pl-mk dot c4',{d:arrowD(Pf,fa,fb),top:true});Pf.end();
  const hit=[...Z.map(q=>[q,'nulou']),...Pl.map(q=>[q,'pólem'])].find(([q])=>Math.abs(Math.hypot(q[0]-v.cx,q[1]-v.cy)-v.r)<.012);
  if(hit){out.innerHTML=`Křivka vede přímo ${hit[1]} v bodě ${nv(hit[0][0],1,{w:4})}. Počet oběhů tu není definovaný, křivku kousek posuň.`;return}
  out.innerHTML=`Uvnitř křivky: nul \\(n_B\\) = ${nv(nB,0,{w:1})}, pólů \\(n_A\\) = ${nv(nA,0,{w:1})}. Obraz obíhá počátek ${nv(turns,0,{sign:true,w:2})}× po směru hodinových ručiček (\\(n_B - n_A\\) = ${nv(nB-nA,0,{sign:true,w:2})}).`;S.typeset&&S.typeset(out)}
 Pp.onResize=Pf.onResize=draw;draw()});
function arrowD(P,a,b){const X=P.fx(a[0]),Y=P.fy(a[1]),an=Math.atan2(-(P.fy(b[1])-Y),P.fx(b[0])-X),s=7;return `M${X+s*Math.cos(an)},${Y-s*Math.sin(an)}L${X+s*Math.cos(an+2.5)},${Y-s*Math.sin(an+2.5)}L${X+s*Math.cos(an-2.5)},${Y-s*Math.sin(an-2.5)}Z`}

/* ---------- 12: Nyquist with gain ---------- */
const NQ={a:{t:'K/(p(p+1)²) – stabilní pro K < 2',G:K=>({k:K,p:[[0,0],[-1,0],[-1,0]]}),K:1,r:3},b:{t:'K(p+1)/(p(p−1)) – jeden pól vpravo, stabilní pro K > 1',G:K=>({k:-K,z:[[-1,0]],p:[[0,0],[1,0]]}),K:.6,r:4},
 c:{t:'K(p+1)²/(p²(3p+1)(0,1p+1)²) – podmíněně stabilní',G:K=>({k:K,z:[[-1,0],[-1,0]],p:[[0,0],[0,0],[-1/3,0],[-10,0],[-10,0]]}),K:5,r:3},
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
  out.innerHTML=`<span>\\(\\omega_ř\\) ${finite(m.wgc)?nv(m.wgc,3,{w:6}):S.nvNone(6)} rad/s</span><span>\\(M_P\\) ${finite(m.pm)?nv(m.pm,1,{sign:true,w:6}):S.nvNone(6)}°</span><span>\\(M_G\\) ${finite(m.gm)?nv(m.gm,1,{sign:true,w:6}):S.nvNone(6)} dB (${finite(m.gm)?nv(10**(m.gm/20),2,{w:5}):S.nvNone(5)}×)</span><span>\\(M_M\\) ${nv(m.mm,2,{w:5})}</span><span>\\(M_D\\) ${finite(m.dm)?nv(m.dm,2,{w:5}):S.nvNone(5)} s</span><span>uzavřená smyčka ${S.verdict(m.stable)}</span>`;S.typeset&&S.typeset(out)}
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
/* s.z, s.p: roots [re, im] with im ≥ 0 (a complex pair is written once); s.neg: K enters with a minus sign (zero on the right) */
const conjAll=rs=>rs.flatMap(r=>r[1]?[r,[r[0],-r[1]]]:[r]);
const monic=rs=>rs.reduce((P,r)=>L.conv(P,r[1]?[1,-2*r[0],r[0]*r[0]+r[1]*r[1]]:[1,-r[0]]),[1]);
/* K in monic form → sign of the time-constant form used by the engine: every real root on the right turns it over */
const locG=s=>({k:(s.neg?-1:1)*(-1)**[...s.z,...s.p].filter(r=>!r[1]&&r[0]>0).length,z:s.z,p:s.p}),locus=(s,view)=>L.rlocus(locG(s),{view}).br;
const kMon=s=>{const f=q=>conjAll(q).reduce((x,r)=>x*(Math.hypot(r[0],r[1])||1),1);return f(s.p)/f(s.z)};/* K (monic) = kMon · k (time constants) */
const closed=(s,K)=>L.roots(L.addP(monic(s.p),monic(s.z).map(c=>c*K*(s.neg?-1:1))));
/* gains for which the loop is stable, and where the branches cross the boundary; disc: unit circle instead of the imaginary axis */
const shK=x=>S.num(+x.toFixed(2),(String(+x.toFixed(2)).split('.')[1]||'').length);
function stabK(s,disc){const out=r=>disc?Math.hypot(r[0],r[1])-1:r[0],bad=K=>closed(s,K).filter(r=>out(r)>1e-7).length,Ks=L.logs(1e-3,1e5,700),iv=[],cross=[];
 let c0=bad(Ks[0]),from=c0?null:0;
 for(let i=1;i<Ks.length;i++){const c1=bad(Ks[i]);if(c1===c0)continue;let lo=Ks[i-1],hi=Ks[i];for(let k=0;k<50;k++){const m=Math.sqrt(lo*hi);if(bad(m)===c0)lo=m;else hi=m}
  const r=closed(s,hi).sort((a,b)=>Math.abs(out(a))-Math.abs(out(b)))[0];cross.push({K:hi,x:r[0],w:Math.abs(r[1])<1e-3?0:Math.abs(r[1])});
  if(!c1)from=hi;else if(!c0){iv.push([from,hi]);from=null}c0=c1}
 if(from!==null)iv.push([from,Infinity]);
 return {cross,text:!iv.length?'žádné K':iv.map(([a,b])=>a?b<Infinity?`${shK(a)} < K < ${shK(b)}`:`K > ${shK(a)}`:b<Infinity?`K < ${shK(b)}`:'každé K > 0').join(' nebo ')}}
const groupSel=(label,G)=>{const l=D.createElement('label');l.innerHTML=`<span>${label}</span><select>${G.map(([g,o])=>`<optgroup label="${g}">${Object.entries(o).map(([k,s])=>`<option value="${k}">${s.t}</option>`).join('')}</optgroup>`).join('')}</select>`;const all=Object.assign({},...G.map(g=>g[1]));return {el:l,sel:l.querySelector('select'),get s(){return all[this.sel.value]}}};
const RL=[['Základ',{
 A:{t:'K/((p+1)(p+3))',z:[],p:[[-1,0],[-3,0]],n:'dva póly se potkají přesně uprostřed a dál jedou kolmo nahoru a dolů.'},
 B:{t:'K(p+4)/(p(p+2))',z:[[-4,0]],p:[[0,0],[-2,0]],n:'větve obkrouží nulu po kružnici. Střed má v nule, poloměr je odmocnina ze součinu vzdáleností nuly od obou pólů: √(4·2) ≈ 2,83.'},
 C:{t:'K/(p(p+2)(p+4))',z:[],p:[[0,0],[-2,0],[-4,0]],K:20,n:'bez nul míří dvě větve ze tří vždycky doprava, takže velké K smyčku rozkmitá.'}}],
['Komplexní póly a nuly',{
 Dd:{t:'K/((p+0,5)(p²+12p+40))',z:[],p:[[-.5,0],[-6,2]],r:10.4,K:40,n:'komplexní pár leží daleko, přesto o stabilitě rozhodne on: do pravé poloroviny jedou jeho větve.'},
 E:{t:'K(p²+2p+5)/(p(p+2))',z:[[-1,2]],p:[[0,0],[-2,0]],r:3.4,K:1,n:'stejně pólů jako nul, takže žádná asymptota. Větve jdou z osy rovně do komplexních nul a kmitání s růstem K nikdy nezmizí.'},
 F:{t:'K/(p(p+2)(p²+2p+2))',z:[],p:[[0,0],[-2,0],[-1,1]],r:2.6,K:1,n:'hvězda. Všechny čtyři větve se potkají v jediném bodě −1 a odejdou přesně po asymptotách ±45° a ±135°.'},
 G:{t:'K/(p(p+2)(p²+2p+5))',z:[],p:[[0,0],[-2,0],[-1,2]],r:3.2,K:5,n:'oproti hvězdě jsou komplexní póly dál. Větve se potkají dvakrát: jednou na ose a jednou mimo ni, v −1 ± 1,22j.'}}],
['Násobné póly a integrátory',{
 H:{t:'K/(p+1)³',z:[],p:[[-1,0],[-1,0],[-1,0]],r:3,K:2,n:'z násobného pólu vyjdou větve rovnou po asymptotách. Nemusíš počítat nic dalšího.'},
 I:{t:'K(p+1)/p²',z:[[-1,0]],p:[[0,0],[0,0]],r:2.6,K:2,n:'dvojitý integrátor zachrání až nula (PD regulátor). Větve vyjdou kolmo a po kružnici se vrátí do −2.'},
 J:{t:'K(p+1)/(p²(p+9))',z:[[-1,0]],p:[[0,0],[0,0],[-9,0]],r:7,K:27,n:'v bodě −3 se potkají tři větve najednou (K = 27) a rozejdou se po 60°. S pólem o kousek blíž než −9 by se větve na ose nepotkaly vůbec.'},
 Kk:{t:'K(p+1)²/p³',z:[[-1,0],[-1,0]],p:[[0,0],[0,0],[0,0]],x:[-5.4,3],y:2.4,K:2,n:'dvě větve nejdřív odejdou doprava a dvojitá nula je stáhne zpátky. Malé zesílení je tu nestabilní, velké stabilní.'}}],
['Exotika: póly a nuly vpravo nebo na ose',{
 Ll:{t:'K(p+1)/(p(p−1))',z:[[-1,0]],p:[[0,0],[1,0]],x:[-4.6,3],y:2.1,K:2,n:'nestabilní pól musí nejdřív přejet doleva, proto smyčka potřebuje dost velké K. Kružnice má střed v nule a poloměr √(1·2) ≈ 1,41.'},
 M:{t:'K(p+2)/((p−1)(p+1))',z:[[-2,0]],p:[[1,0],[-1,0]],x:[-6,3],y:2.5,K:3,n:'obrácené kyvadlo s PD regulátorem. Pól vpravo přejde do levé poloroviny přímo počátkem, bez kmitání.'},
 N:{t:'K(2−p)/((p+1)(p+3))',neg:true,z:[[2,0]],p:[[-1,0],[-3,0]],x:[-8,8],y:4.9,K:2,n:'soustava, která se nejdřív rozjede na opačnou stranu. Kvůli mínusu u p platí všechna pravidla obráceně (sudý počet, úhly od 0°) a obě větve skončí vpravo.'},
 O:{t:'K(p+1)(p²+4)/(p²(p²+9))',z:[[-1,0],[0,2]],p:[[0,0],[0,0],[0,3]],r:5,K:3,n:'pružný mechanismus s PD. Na imaginární ose se póly a nuly střídají, každý oblouk se proto vyklene doleva a smyčka je stabilní vždy.'},
 Pp:{t:'K(p+1)(p²+9)/(p²(p²+4))',z:[[-1,0],[0,3]],p:[[0,0],[0,0],[0,2]],r:4.6,K:3,n:'totéž s prohozeným pořadím 2j a 3j. Oblouk se vyklene doprava a smyčka je nestabilní vždy. O všem rozhodl výstupní úhel.'}}]];
hot('w-gmk',host=>{const box=$('w-gmk-ctl');const pickS=groupSel('Otevřená smyčka',RL),sel=pickS.sel;box.classList.add('sim-ctl');box.appendChild(pickS.el);
 const kh=D.createElement('div');box.appendChild(kh);let kc=logCtl(kh,{label:'zesílení K',min:.1,max:1000,value:5},()=>draw());box.append(...kh.children);kh.remove();
 const bar=$('w-gmk-bar'),txt=$('w-gmk-txt');let step=0,s,a;
 const mkb=(t,f)=>{const b=D.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',f);bar.appendChild(b);return b};
 const prev=mkb('◀ Zpět',()=>{step=Math.max(0,step-1);draw()}),next=mkb('Další krok ▶',()=>{step=Math.min(a.steps.length-1,step+1);draw()});const solve=mkb('Ukázat řešení',()=>{step=a.steps.length-1;draw()}),reset=mkb('Od začátku',()=>{step=0;draw()}),lab=D.createElement('span');lab.style.cssText='font-size:14px;color:var(--mut)';bar.appendChild(lab);
 const P=L.LP(host,{alt:'Konstrukce kořenového hodografu'});
 sel.addEventListener('change',()=>{step=0;load();draw()});
 function load(){s=pickS.s;a=analysis(s);kc.set(s.K||5);view()}
 let slim=null;
 /* a narrow screen: cut the empty strip on the left and make the picture taller */
 function view(){const m=s.r||Math.max(3,...[...s.p,...s.z].map(r=>Math.max(Math.abs(r[0]),Math.abs(r[1]))))*1.5,y=s.y||m*.75;let [x0,x1]=s.x||[-m*1.9,m*.5];slim=host.clientWidth<500;
  if(slim){const X=[...a.ps.map(r=>r[0]),...a.zs.map(r=>r[0]),...a.br.map(q=>q.x),a.sig,0],lo=Math.min(...X),hi=Math.max(...X),d=Math.max(hi-lo,y);x0=Math.max(x0,lo-.3*d);x1=Math.max(hi+.3*d,x0+y*1.6)}
  P.layout({x:{min:x0,max:x1,label:'Re p'},y:{min:-y,max:y,label:'Im p'},equal:true,ratio:slim?.86:.62,shade:{x1:0}})}
 function analysis(s){const ps=conjAll(s.p),zs=conjAll(s.z),n=ps.length,m=zs.length,d=n-m,base=s.neg?0:180,sum=(q,r)=>q.reduce((x,y)=>x+y[r],0),sig=(sum(ps,0)-sum(zs,0))/(d||1);
  const real=[...ps,...zs].filter(r=>!r[1]).map(r=>r[0]),xs=[...new Set([1e3,...real,-1e3])].sort((a,b)=>b-a),seg=[];
  for(let i=0;i<xs.length-1;i++){const mid=(xs[i]+xs[i+1])/2;if((real.filter(x=>x>mid).length%2===1)!==!!s.neg)seg.push([xs[i+1],xs[i]])}
  const br=L.meet(locG(s)).map(q=>({...q,K:q.k*kMon(s)}));
  /* departure angle from a complex pole, arrival angle at a complex zero */
  const an=(u,v)=>Math.atan2(u[1]-v[1],u[0]-v[0])*180/PI,nr=x=>{x=((x%360)+360)%360;return x>180?x-360:x},ang=[];
  for(const q of s.p)if(q[1])ang.push({r:q,pole:true,g:nr(base-ps.filter(r=>r!==q).reduce((x,r)=>x+an(q,r),0)+zs.reduce((x,r)=>x+an(q,r),0))});
  for(const q of s.z)if(q[1])ang.push({r:q,g:nr(base+ps.reduce((x,r)=>x+an(q,r),0)-zs.filter(r=>r!==q).reduce((x,r)=>x+an(q,r),0))});
  return {multi:[s.p,s.z].some(q=>q.some((r,i)=>!r[1]&&q.some((u,j)=>j<i&&u[0]===r[0]&&!u[1]))),ps,zs,n,m,d,sig,sp:sum(ps,0),sz:sum(zs,0),seg,br,ang,as:Array.from({length:d},(_,i)=>(base+360*i)/d),st:stabK(s),steps:['roots','real','asym','cross','br',...(ang.length?['ang']:[]),'all']}}
 const sh=shK,jm=y=>Math.abs(y-1)<.005?'j':sh(y)+'j',cj=(x,y)=>(Math.abs(x)<.005?'':sh(x)+' + ')+jm(y);
 const STEP={roots:'Póly × a nuly ○ (pravidla 1 až 3)',real:'Reálná osa (pravidlo 4)',asym:'Asymptoty a těžiště (pravidlo 5)',ang:'Úhly u komplexních pólů a nul (pravidlo 8)',br:'Kde se větve potkají (pravidlo 7)',cross:'Průsečík s imaginární osou (pravidlo 6)',all:'Celý hodograf a póly uzavřené smyčky ■'};
 const cx=(x,y)=>sh(x)+(y?' ± '+jm(y):''),inf=x=>Math.abs(x)>=1e3?(x<0?'−∞':'∞'):sh(x),many=b=>['','','dvě větve','tři větve','čtyři větve'][b]||b+' větví';
 function draw(){const K=kc.v,on=k=>step>=a.steps.indexOf(k)&&a.steps.includes(k),w=P.x1-P.x0;P.begin();
  if(on('real'))a.seg.forEach((g,i)=>P.line('sg'+i,Math.max(g[0],P.x0-1),0,Math.min(g[1],P.x1+1),0,'lp-gap c1'));
  if(on('asym')&&a.d){const R=w*2;a.as.forEach((g,i)=>P.line('as'+i,a.sig,0,a.sig+R*Math.cos(g*PI/180),R*Math.sin(g*PI/180),'pl-ann c4'));P.mark('sig',a.sig,0,'dot','c4',{size:5});P.text('sigt',a.sig,0,'σ = '+sh(a.sig),' c4',{dy:-10,anchor:'middle'})}
  if(on('ang'))a.ang.forEach((q,i)=>{const l=w*.045,c=Math.cos(q.g*PI/180),e=Math.sin(q.g*PI/180);for(const u of [1,-1])P.line('an'+i+u,q.r[0],u*q.r[1],q.r[0]+l*c,u*(q.r[1]+l*e),'lp-gap c3');P.text('ant'+i,q.r[0],q.r[1],S.num(q.g,0)+'°',' c3',{dx:c>0?-12:12,dy:a.ang.some(u=>u.r[1]>q.r[1])?18:-10,anchor:c>0?'end':'start'})});
  if(on('br'))a.br.forEach((q,i)=>{const near=a.br.some((u,j)=>j<i&&!u.y&&Math.abs(P.fx(u.x)-P.fx(q.x))<40);for(const u of q.y?[1,-1]:[1])P.mark('br'+i+u,q.x,u*q.y,'o','c6',{size:5});P.text('brt'+i,q.x,q.y,cx(q.x,q.y),' c6',q.y?{dx:-12,dy:4,anchor:'end'}:{dy:near?34:20,anchor:'middle'})});
  if(on('cross'))a.st.cross.forEach((q,i)=>{for(const u of q.w?[1,-1]:[1])P.mark('cr'+i+u,0,u*q.w,'dot','c5',{size:6});const t=(q.w?'±'+jm(q.w)+', ':'')+'K = '+sh(q.K),left=P.fx(0)+8+t.length*6.6>P.W-4;P.text('crt'+i,0,q.w,t,' c5',{dx:left?-8:8,dy:-8,anchor:left?'end':'start'})});
  if(on('all')){locus(s,w).forEach((b,i)=>P.path('lb'+i,b,'pl-s c1'));closed(s,K).forEach((r,i)=>P.mark('cl'+i,r[0],r[1],'sq',L.poleCls(r),{size:5}))}
  a.ps.forEach((r,i)=>P.mark('p'+i,r[0],r[1],'x','c2',{size:7}));a.zs.forEach((r,i)=>P.mark('z'+i,r[0],r[1],'o','c1',{size:7}));L.mult(P,'mp',a.ps,'c2');L.mult(P,'mz',a.zs,'c1');P.end();
  const N=a.steps.length,k=a.steps[step];
  lab.textContent=`Krok ${step+1}/${N}: ${STEP[k]}`;prev.disabled=step===0;next.disabled=solve.disabled=step===N-1;reset.disabled=step===0;box.querySelectorAll('input[type=range]').forEach(i=>i.disabled=step<N-1);
  const T={roots:()=>`Hodograf má ${a.n} ${a.n===1?'větev':a.n<5?'větve':'větví'} (tolik, kolik je pólů). Začínají v pólech (K = 0)${a.m?a.m===a.n?' a všechny končí v nulách':` a ${a.m} z nich ${a.m===1?'končí v nule':'končí v nulách'}`:''}${a.d?a.m?`, ${a.d} ${a.d===1?'odchází':'odcházejí'} do nekonečna`:', všechny odcházejí do nekonečna':''}.${a.multi?' Číslo u značky říká, kolikrát tam pól nebo nula leží.':''}`,
   real:()=>a.seg.length?`Na hodografu je každý bod reálné osy, napravo od kterého je ${s.neg?'sudý (kvůli mínusu u p)':'lichý'} počet reálných pólů a nul: ${a.seg.map(g=>`(${inf(g[0])}; ${inf(g[1])})`).join(', ')}.${a.multi?' Násobný kořen počítej tolikrát, kolikrát tam je.':''}`:'Na reálné ose neleží žádná větev.',
   asym:()=>a.d?`Těžiště σ = (součet pólů − součet nul)/(počet pólů − počet nul) = (${sh(a.sp)} − ${a.sz<0?`(${sh(a.sz)})`:sh(a.sz)})/(${a.n} − ${a.m}) = ${sh(a.sig)}, úhly asymptot (${s.neg?'0°':'180°'} + i·360°)/${a.d}: ${a.as.map(g=>S.num(g,0)+'°').join(', ')}.`:'Žádné asymptoty, každá větev končí v nule.',
   ang:()=>a.ang.map(q=>q.pole?`Z pólu ${cj(...q.r)} vyjde větev pod úhlem ${S.num(q.g,0)}°.`:`Do nuly ${cj(...q.r)} větev přijde ze směru ${S.num(q.g,0)}°.`).join(' ')+` U pólu: ${s.neg?'0°':'180°'} − úhly od ostatních pólů + úhly od nul. U nuly mají součty opačná znaménka. Dolní polovina je zrcadlo.`,
   br:()=>a.br.length?`Podmínka Σ 1/(x − α) = Σ 1/(x − β) vyjde pro ${a.br.map(q=>`x ≈ ${cx(q.x,q.y)} (${many(q.b)}, K ≈ ${sh(q.K)})`).join(', ')}. ${a.br.some(q=>q.b>2)?'Větve se tam srazí a rozejdou pod stejnými rozestupy.':'Větve se tam srazí a odbočí kolmo.'}`:'Žádné dvě větve se cestou nepotkají.',
   cross:()=>(a.st.cross.length?`Přes imaginární osu větve přejdou ${a.st.cross.map(q=>(q.w?`v ±${jm(q.w)}`:'v počátku')+` pro K ≈ ${sh(q.K)}`).join(', ')}. `:'Větve imaginární osu nepřejdou. ')+(a.st.cross.length?'Stejné K dá Hurwitz. ':''),
   all:()=>`Čeho si všimnout: ${s.n} Posuvníkem měň K a sleduj póly uzavřené smyčky ■ (zelené jsou stabilní, červené ne).${closed(s,K).some(r=>r[0]<P.x0||r[0]>P.x1||Math.abs(r[1])>P.y1)?' Pro tohle K už některé leží mimo graf.':''}`};
  const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),no=a.st.text==='žádné K',rng=`Smyčka je ${S.verdict(!no)} pro ${no?'každé K':esc(a.st.text)}.`;
  txt.innerHTML=k==='cross'?esc(T[k]())+rng:k==='all'?`Pro K = ${nv(K,K<10?2:K<100?1:0,{w:4})} je smyčka ${S.verdict(closed(s,K).every(r=>r[0]<-1e-6))}. ${esc(T[k]())}`:esc(T[k]())}
 P.onResize=()=>{if(host.clientWidth<500!==slim)view();draw()};load();draw()});

/* ---------- 15b: the same root locus read in p and in z ---------- */
hot('w-gmkz',host=>{const SY=[['Základ',{
  d:{t:'K/(q−0,6)',z:[],p:[[.6,0]],K:1,n:'jediný pól jede po ose doleva. Spojitě tím smyčku stabilizuješ, diskrétně v −1 vyjede z kružnice.'},
  a:{t:'K/((q+0,2)(q+0,8))',z:[],p:[[-.2,0],[-.8,0]],n:'spojitě stabilní vždy, diskrétně jen dokud svislé větve neprotnou kružnici.'},
  b:{t:'K(q+0,9)/(q(q+0,5))',z:[[-.9,0]],p:[[0,0],[-.5,0]],n:'dvě větve kolem nuly. Diskrétně vadí ta, která po ose odchází doleva.'},
  c:{t:'K/((q−1)(q−0,5))',z:[],p:[[1,0],[.5,0]],K:.2,n:'diskrétní integrátor má pól v 1. V rovině p by stejný pól byl beznadějně vpravo.'}}],
 ['Typické diskrétní smyčky',{
  e:{t:'K(q+0,8)/((q−1)(q−0,6))',z:[[-.8,0]],p:[[1,0],[.6,0]],K:.2,n:'takhle vypadá navzorkovaná soustava s integrátorem: vzorkování přidalo nulu poblíž −1. Větve ji obkrouží, ale kružnici opustí už na začátku oblouku.'},
  f:{t:'K/(q(q−0,8))',z:[],p:[[0,0],[.8,0]],n:'pól v počátku je zpoždění o jeden krok. Součin pólů je K, kružnici tedy protnou přesně pro K = 1.'},
  g:{t:'K/(q²(q−0,8))',z:[],p:[[0,0],[0,0],[.8,0]],n:'zpoždění o dva kroky. Stabilní rozsah K se proti jednomu kroku znovu zmenší.'},
  h:{t:'K(q−0,7)/(q−1)²',z:[[.7,0]],p:[[1,0],[1,0]],K:.6,n:'dvojitý integrátor s PD. Celá malá kružnice kolem nuly leží uvnitř jednotkové, meze dosáhne až větev v −1.'}}],
 ['Exotika',{
  i:{t:'K/(q²−1,2q+0,72)',z:[],p:[[.6,.6]],K:.1,n:'rezonance u kraje kružnice. Zesílení ji vytlačí kolmo ven skoro hned.'},
  j:{t:'K(q²−q+0,5)/((q−1)(q²−1,2q+0,85))',z:[[.5,.5]],p:[[1,0],[.6,.7]],K:.5,n:'stejná potíž, ale regulátor má komplexní nuly uvnitř kružnice. Rezonanci si přitáhnou k sobě a meze dosáhne až reálný pól v −1.'},
  k:{t:'K/(q(q−1)(q²−q+0,5))',z:[],p:[[0,0],[1,0],[.5,.5]],K:.06,n:'hvězda jako nahoře, jen posunutá a poloviční. Čtyři větve se potkají v 0,5 pro K = 0,0625.'},
  l:{t:'K/(q−0,5)³',z:[],p:[[.5,0],[.5,0],[.5,0]],K:.2,n:'trojný pól: větve jsou přímo asymptoty. Kružnici první protnou dvě šikmé.'},
  m:{t:'K(q+0,5)/((q−1,2)(q−0,3))',z:[[-.5,0]],p:[[1.2,0],[.3,0]],K:.4,n:'nestabilní soustava. Diskrétně je stabilní jen v okně: malé K pól do kružnice nedotáhne, velké ho z ní zase vyžene.'}}]];
 const box=$('w-gmkz-ctl'),pickS=groupSel('Otevřená smyčka (<i>q</i> = <i>p</i>, nebo <i>z</i>)',SY),sel=pickS.sel;box.appendChild(pickS.el);
 const kh=D.createElement('div');box.appendChild(kh);const kc=logCtl(kh,{label:'zesílení K',min:.01,max:20,value:.4},()=>draw());box.append(...kh.children);kh.remove();
 const out=D.createElement('div');out.className='siso-out';out.setAttribute('aria-live','polite');host.closest('.siso-grid').after(out);const note=D.createElement('p');note.setAttribute('aria-live','polite');note.style.minHeight='3.2em';out.after(note);
 const A=L.LP(host,{alt:'Kořenový hodograf v rovině p'}),B=L.LP($('w-gmkz-z'),{alt:'Stejný kořenový hodograf v rovině z'});
 const ax=v=>({x:{min:-2.3,max:1.5,step:.5,label:'Re '+v},y:{min:-1.5,max:1.5,step:.5,label:'Im '+v},equal:true,ratio:.8,...(v==='p'?{shade:{x1:0}}:{unit:'zone'})});
 let s,br,ps,zs,tp,tz;
 function load(){s=pickS.s;kc.set(s.K||.4);br=locus(s,4);ps=conjAll(s.p);zs=conjAll(s.z);tp=stabK(s).text;tz=stabK(s,true).text;note.innerHTML='<b>Čeho si všimnout:</b> '+s.n}
 function draw(){const cl=closed(s,kc.v),re=Math.max(...cl.map(r=>r[0])),ab=Math.max(...cl.map(r=>Math.hypot(r[0],r[1]))),okP=re<-1e-6,okZ=ab<1-1e-6;
  for(const P of [A,B]){P.begin();br.forEach((b,i)=>P.path('b'+i,b,'pl-s c1'));ps.forEach((r,i)=>P.mark('p'+i,r[0],r[1],'x','c2',{size:7}));zs.forEach((r,i)=>P.mark('z'+i,r[0],r[1],'o','c1',{size:7}));L.mult(P,'mp',ps,'c2');L.mult(P,'mz',zs,'c1');cl.forEach((r,i)=>P.mark('c'+i,r[0],r[1],'sq',L.poleCls(r,P===B),{size:6}));P.end()}
  const w=S.verdict,rng=t=>` <span style="color:var(--mut)">(${t==='žádné K'?'stabilitu nedá':'stabilitu dá'} ${t.replace(/</g,'&lt;').replace(/>/g,'&gt;')})</span>`;
  out.innerHTML=`<span>spojitě: největší Re p = ${nv(re,2,{w:5})} → ${w(okP)}${rng(tp)}</span><span>diskrétně: největší |z| = ${nv(ab,2,{w:4})} → ${w(okZ)}${rng(tz)}</span>`+(cl.some(c=>Math.abs(c[1])>1.5||c[0]<-2.4)?'<span style="color:var(--mut)">póly ■ už jsou mimo graf</span>':'')}
 const lay=()=>{A.layout(ax('p'));B.layout(ax('z'))};A.onResize=B.onResize=()=>draw();sel.addEventListener('change',()=>{load();draw()});lay();load();draw()});

/* ---------- 16: design tool ---------- */
hot('w-siso',host=>S.sisotool(host,{plant:{k:.1,p:[[0,0],[-1/3,0],[-1.25,0]]},reg:{k:2.5},tauMax:2}));

/* ---------- 17: lead and lag compensator ---------- */
hot('w-lead-k',()=>{const A=L.plot($('w-lead-k'),{kind:'bode',k:1}),B=L.plot($('w-lead-0'),{kind:'bode',k:1});const out=D.createElement('div');out.className='siso-out';out.setAttribute('aria-live','polite');$('w-lead-0').parentNode.parentNode.after(out);
 const box=$('w-lead-ctl'),sel=D.createElement('label');sel.innerHTML='<span>Korekční člen</span><select><option value="lead">derivační (α)</option><option value="lag">integrační (β)</option><option value="both">oba za sebou (α i β)</option></select>';box.appendChild(sel);
 const add=(on,o)=>{const c=logCtl(box,o,()=>draw());c.el=box.lastElementChild;c.on=on;return c};
 const ac=add('lead',{label:'poměr α',min:1,max:20,value:6}),wc=add('lead',{label:'střed \\(\\omega_m\\)',min:.05,max:5,value:.6,unit:'rad/s'}),bc=add('lag',{label:'poměr β',min:1,max:20,value:10}),zc=add('lag',{label:'zlom nuly \\(1/T\\)',min:.002,max:2,value:.02,unit:'rad/s'});S.typeset&&S.typeset(box);
 const Fs={k:.25,p:[[0,0],[-1/3,0],[-1.25,0]]},type=()=>sel.querySelector('select').value,has=t=>type()===t||type()==='both';
 const show=()=>[ac,wc,bc,zc].forEach(c=>{c.el.style.display=has(c.on)?'':'none'});sel.querySelector('select').addEventListener('change',()=>{show();draw()});if(innerWidth>600){box.style.boxSizing='border-box';box.style.alignContent='start';box.style.minHeight=box.offsetHeight+'px'}/* room for all four sliders, so the choice does not move the page */show();
 function draw(){const a=has('lead')?ac.v:1,b=has('lag')?bc.v:1,T=1/(wc.v*Math.sqrt(a)),z=zc.v,K={k:b,z:[],p:[]},marks=[],w=has('lag')?[1e-4,has('lead')?100:10]:[.01,100],ph=r=>Math.asin((r-1)/(r+1))*180/PI;
  if(has('lead')){K.z.push([-1/(a*T),0]);K.p.push([-1/T,0])}
  if(has('lag')){K.z.push([-z,0]);K.p.push([-z/b,0])}/* with the gain β: raises the low frequencies, leaves the high ones */
  if(has('lead'))marks.push({x:wc.v,y:L.bode(K,wc.v).deg,axis:'y2',shape:'o',c:2,label:type()==='lead'?'φ_{max} = '+S.num(ph(a),0)+'°':''});
  if(has('lag'))marks.push({x:z/Math.sqrt(b),y:L.bode(K,z/Math.sqrt(b)).deg,axis:'y2',shape:'o',c:2,label:type()==='lag'?'φ_{min} = '+S.num(-ph(b),0)+'°':''});
  A.set({kind:'bode',...K,asym:true,w,marks});
  const G=L.series(Fs,K);B.set({kind:'bode',...G,margins:true,info:' ',w,more:[Fs]});const m0=L.margins(Fs),m1=L.margins(G);
  out.innerHTML=`<span>bez členu: \\(\\omega_ř\\) ${nv(m0.wgc,3,{w:6})} rad/s, \\(M_P\\) ${nv(m0.pm,1,{sign:true,w:6})}°</span><span>s členem: \\(\\omega_ř\\) ${finite(m1.wgc)?nv(m1.wgc,3,{w:6}):S.nvNone(6)} rad/s, \\(M_P\\) ${finite(m1.pm)?nv(m1.pm,1,{sign:true,w:6}):S.nvNone(6)}°</span><span>nízké kmitočty ${nv(20*Math.log10(b),1,{sign:true,w:5})} dB</span><span>vysoké kmitočty ${nv(20*Math.log10(a),1,{sign:true,w:5})} dB</span>`;S.typeset&&S.typeset(out)}
 draw()});

/* ---------- 18, 19: optimum modulus and Ziegler–Nichols on various plants: worked calculation + comparison ---------- */
/* polynomials are ascending; a coefficient is a linear form [constant, k_p, k_i, k_d] (for Z–N: [constant, K_R]) */
const TX=(x,d=4)=>L.tn(Math.abs(x)<1e-10?0:x,d),zero=v=>v.every(x=>Math.abs(x)<1e-10),isC=v=>v.slice(1).every(x=>Math.abs(x)<1e-10),nTerm=v=>v.filter(x=>Math.abs(x)>1e-10).length;
const lfTex=(v,sy)=>{let s='';v.forEach((x,i)=>{if(Math.abs(x)<1e-10)return;const a=Math.abs(x),m=i?(Math.abs(a-1)<1e-10?'':TX(a))+sy[i]:TX(a);s+=(x<0?'-':s?'+':'')+m});return s||'0'};
/* Σ c·var^k with linear-form coefficients; ks = [[coefficient, power], …] in the order of writing */
const sumTex=(ks,sy,vr)=>{let s='';for(const [v,k] of ks){if(zero(v))continue;const pw=k?vr+(k>1?'^{'+k+'}':''):'';let t;if(nTerm(v)>1&&pw){const m=v.find(x=>Math.abs(x)>1e-10)<0;t=(m?'-(':'(')+lfTex(m?neg(v):v,sy)+')'+pw}else{t=lfTex(v,sy);if(pw&&/^-?1$/.test(t))t=t.replace('1','');t+=pw}s+=(s&&t[0]!=='-'?'+':'')+t}return s||'0'};
const desc=(q,sy,vr='p')=>sumTex(q.map((v,k)=>[v,k]).reverse(),sy,vr),neg=v=>v.map(x=>-x);
/* p = jω: even powers are real, odd ones imaginary, the sign alternates */
const reim=q=>{const re=[],im=[];q.forEach((v,k)=>{const s=(k>>1)%2?neg(v):v;(k%2?im:re).push([s,k])});return [re,im]};
const jwTex=(q,sy)=>{const [re,im]=reim(q),a=sumTex(re,sy,'\\omega'),b=sumTex(im,sy,'\\omega'),top=t=>{let d=0;for(let i=0;i<t.length;i++){if(t[i]==='('||t[i]==='{')d++;else if(t[i]===')'||t[i]==='}')d--;else if(i&&!d&&(t[i]==='+'||t[i]==='-'))return true}return false},br=t=>top(t)?'['+t+']':t;return b==='0'?a:a==='0'?'\\mathrm{j}'+br(b):br(a)+(br(b)[0]==='-'?'-\\mathrm{j}'+br(b).slice(1):'+\\mathrm{j}'+br(b))};
/* coefficient of ω^{2i} in Re² + Im²: q_i² − 2q_{i−1}q_{i+1} + 2q_{i−2}q_{i+2} − … ; value for given parameters and TeX */
const sqTerms=(q,i)=>{const o=[];for(let d=0;d<=i;d++){const a=q[i-d],b=q[i+d];if(a&&b&&!zero(a)&&!zero(b))o.push([(d?2:1)*(d%2?-1:1),a,b])}return o};
const at=(v,x)=>v[0]+v.slice(1).reduce((s,c,i)=>s+c*(x[i]||0),0),sqVal=(q,i,x)=>sqTerms(q,i).reduce((s,[c,a,b])=>s+c*at(a,x)*at(b,x),0);
const sqTex=(q,i,sy)=>{let c0=0,s='';for(let [c,a,b] of sqTerms(q,i)){if(isC(a)&&isC(b)){c0+=c*a[0]*b[0];continue}if(isC(a)){c*=a[0];a=null}else if(isC(b)){c*=b[0];b=null}
  /* numeric factors go in front, a single symbol needs no brackets */
  const f=v=>{if(nTerm(v)>1){const m=v.find(x=>Math.abs(x)>1e-10)<0;if(m)c=-c;return '('+lfTex(m?neg(v):v,sy)+')'}const j=v.findIndex(x=>Math.abs(x)>1e-10);c*=v[j];return sy[j]},same=a&&b&&a.every((x,k)=>Math.abs(x-b[k])<1e-10),A=a&&f(a),B=b&&f(b),t=same?A+'^{2}':(A||'')+(B||'');
  s+=(c<0?'-':s?'+':'')+(Math.abs(Math.abs(c)-1)<1e-10?'':TX(Math.abs(c)))+t}
 return Math.abs(c0)<1e-10&&s?s:s?TX(c0)+(s[0]==='-'?'':'+')+s:TX(c0)};
const solveLin=(M,r)=>{const n=r.length,A=M.map((m,i)=>[...m,r[i]]);for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;if(Math.abs(A[p][i])<1e-9)return null;[A[i],A[p]]=[A[p],A[i]];for(let k=0;k<n;k++)if(k!==i){const f=A[k][i]/A[i][i];for(let j=i;j<=n;j++)A[k][j]-=f*A[i][j]}}return A.map((a,i)=>a[n]/a[i])};
const PLT={
 d2:{t:'1/((4p+1)(p+1))',b:[1],a:[1,5,4],T:40},
 d3:{t:'2/((5p+1)(2p+1)(p+1))',b:[2],a:[1,8,17,10],T:80},
 t3:{t:'2/(2p+1)³',b:[2],a:[1,6,12,8],T:60},
 d4:{t:'1/(p+1)⁴',b:[1],a:[1,4,6,4,1],T:40},
 nm:{t:'(1−p)/((4p+1)(2p+1)(p+1)), rozjede se opačně',b:[1,-1],a:[1,7,14,8],T:80},
 nm2:{t:'(1−p)/((4p+1)(2p+1)), rozjede se opačně',b:[1,-1],a:[1,6,8],T:60},
 k1:{t:'1/((p²+p+1)(0,5p+1)), mírně kmitavá',b:[1],a:[1,1.5,1.5,.5],T:30},
 k2:{t:'1/((p²+0,8p+1)(2p+1)), víc kmitavá',b:[1],a:[1,2.8,2.6,2],T:60},
 a3:{t:'0,1/(p(3p+1)(0,8p+1)), s integrátorem',b:[.1],a:[0,1,3.8,2.4],T:80},
 a2:{t:'1/(p(2p+1)), s integrátorem',b:[1],a:[0,1,2],T:40},
 dz:{t:'e^(−p)/(3p+1), dopravní zpoždění',b:[1],a:[1,3],tau:1,T:30},
 /* the table fails here; bad = why */
 sv:{t:'1/(p(10p+1)(0,1p+1)), poloha motoru: PI selže',b:[1],a:[0,1,10.1,1],T:60,bad:{PI:'Fáze téhle soustavy je v širokém pásmu jen pár stupňů od −180°. I složka v řezu ubere ještě asi 15° a smyčka přejde mez.'}},
 dd:{t:'e^(−p)/(0,1p+1), zpoždění převládá: PID selže',b:[1],a:[1,.1],tau:1,T:12,bad:{PID:'Setrvačnost je malá, takže amplituda s kmitočtem skoro neklesá. D složka ji ještě zvedne a |F₀| zůstane nad 1 i na vysokých kmitočtech, kde zpoždění fázi dávno otočilo přes −180°.'}}};
const RC={P:1,I:6,PI:3,PD:5,PID:2},revT=q=>[...q].reverse();
/* k_p, k_i, k_d → num/den (highest power first); the derivative gets a small realisation constant */
const kND=({kp=0,ki=0,kd=0})=>{const e=kd?Math.max(.01,Math.abs(kd/(kp||1))/20):0;return ki?kd?[[kd+e*kp,kp+e*ki,ki],[e,1,0]]:[[kp,ki],[1,0]]:kd?[[kd+e*kp,kp],[e,1]]:[[kp],[1]]};
/* finely simulated, but only some 800 points are kept: the plots are redrawn while a slider moves */
const simK=(P,k,o={})=>{const r=loop({S:[revT(P.b),revT(P.a)],R:kND(k),T:P.T,dt:P.T/8000,tau:P.tau||0,...o}),n=Math.max(1,Math.round((r.t.length-1)/800)),f=a=>a.filter((_,i)=>i%n===0);return {t:f(r.t),y:f(r.y)}};
const selBox=(box,label,opts,val,cb)=>{const l=D.createElement('label');l.innerHTML=`<span>${label}</span><select>${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`;box.classList.add('sim-ctl');box.appendChild(l);const s=l.querySelector('select');s.value=val;s.addEventListener('change',cb);return s};
const mth=t=>`\\(${t}\\)`,dsp=t=>`<span class="calc-f">\\(\\displaystyle ${t}\\)</span>`,verd=S.verdict;
const putCalc=(h,steps)=>{h.innerHTML=`<ol class="steps">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>`;S.typeset&&S.typeset(h)};
const cmpTable=(h,head,rows,sel)=>{h.innerHTML=`<div class="scroll"><table><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr${r[0]===sel?' class="calc-on"':''}><td><b style="color:var(--c${RC[r[0]]})">${r[0]}</b></td>${r.slice(1).map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;S.typeset&&S.typeset(h)};
const tsT=(x,T)=>x>.998*T?'&gt; '+T+' s':shw(x)+' s',shw=x=>x==null?'–':finite(x)?S.num(+x.toPrecision(3),Math.max(0,Math.min(4,2-Math.floor(Math.log10(Math.abs(x)||1))))).replace(/(,\d*?)0+$/,'$1').replace(/,$/,''):'–';

/* the optimum-modulus design: |N|² and |D + N|² of F_w = N/(D + N) are compared power by power */
const OMR={P:['kp'],I:['ki'],PI:['kp','ki'],PD:['kp','kd'],PID:['kp','ki','kd']},OMI={kp:1,ki:2,kd:3},OMS=['','k_p','k_i','k_d'];
function omDesign(P,typ){const nm=OMR[typ],int=nm.includes('ki'),ast=P.a[0]===0,sh=int?{kp:1,ki:0,kd:2}:{kp:0,kd:1},len=Math.max(P.a.length+(int?1:0),P.b.length+2);
 const N=Array.from({length:len},()=>[0,0,0,0]),A=N.map(v=>[...v]);P.a.forEach((c,k)=>A[k+(int?1:0)][0]+=c);nm.forEach(n=>P.b.forEach((c,k)=>{N[k+sh[n]][OMI[n]]+=c;A[k+sh[n]][OMI[n]]+=c}));
 for(const q of [N,A])while(q.length>1&&zero(q[q.length-1]))q.pop();
 const r={typ,nm,int,ast,N,A,m:nm.length};if(!int&&!ast&&typ==='PD')return {...r,why:'pd'};
 const full=x=>{const v=[0,0,0];nm.forEach((n,i)=>v[OMI[n]-1]=x[i]);return v},one=!int&&!ast;/* no integrator in the loop: |F_w(0)| ≠ 1, the ratio of the coefficients is kept instead */
 const g=(i,x)=>{const v=full(x);return one?(sqVal(A,1,v)*sqVal(N,0,v)-sqVal(N,1,v)*sqVal(A,0,v))/(v[0]*v[0])/(P.b[0]*P.b[0]):sqVal(A,i,v)-sqVal(N,i,v)};
 /* the equations are linear in the parameters */
 r.eq=nm.map((_,i)=>{const z=one?[2*g(1,[1])-g(1,[2])]:[g(i+1,nm.map(()=>0))],c0=z[0];return [c0,...nm.map((_,j)=>one?g(1,[2])-g(1,[1]):g(i+1,nm.map((_,k)=>k===j?1:0))-c0)]});
 r.one=one;const x=solveLin(r.eq.map(e=>e.slice(1)),r.eq.map(e=>-e[0]));if(!x)return {...r,why:int&&ast?'ii':'inf'};if(int&&ast)return {...r,why:'ii'};
 r.k=Object.fromEntries(nm.map((n,i)=>[n,x[i]]));const v=full(x);r.poles=L.roots(revT(A.map(c=>at(c,v))));r.ok=r.poles.every(q=>q[0]<-1e-9);r.v=v;return r}
const omMag=(r,w,m=1)=>{const v=r.v.map(x=>x*m),f=q=>{const [re,im]=reim(q),s=t=>t.reduce((a,[c,k])=>a+at(c,v)*w**k,0);return Math.hypot(s(re),s(im))};return f(r.N)/f(r.A)};
hot('w-om-f',()=>{const box=$('w-om-ctl'),ids=['d2','d3','d4','nm','k1','k2','a3','a2'];
 const ps=selBox(box,'Soustava',ids.map(i=>[i,PLT[i].t]),'d3',()=>load()),rs=selBox(box,'Regulátor',Object.keys(OMR).map(r=>[r,r]),'PI',()=>load());
 const mc=logCtl(box,{label:'zesílení proti vypočtenému',min:.3,max:3,value:1,unit:'×'},()=>draw());let P,all,cur,ws,base;
 function calc(r){const s=OMS,o=[],pw=i=>'\\omega^{'+2*i+'}';
  if(r.why==='pd')return ['PD se na soustavu bez integrátoru tímhle postupem nenavrhuje. Nechá trvalou odchylku, modul nezačíná na 1 a rovnice nevyjdou lineární. Vezmi PI nebo PID, nebo vyber soustavu s integrátorem.'];
  o.push('<b>Uzavři smyčku:</b> '+dsp(`F_w(p) = \\dfrac{${desc(r.N,s)}}{${desc(r.A,s)}}`));
  o.push('<b>Dosaď</b> '+mth('p=\\mathrm{j}\\omega')+' a odděl reálnou a imaginární část: '+dsp(`F_w(\\mathrm{j}\\omega) = \\dfrac{${jwTex(r.N,s)}}{${jwTex(r.A,s)}}`));
  const n=Math.min(r.A.length-1,r.m+1);let rows='';for(let i=0;i<=n;i++)rows+=`<tr${i&&i<=r.m?' class="calc-on"':''}><td>${i?mth(pw(i)):'1'}</td><td>${mth(sqTex(r.N,i,s))}</td><td>${mth(sqTex(r.A,i,s))}</td></tr>`;
  o.push('<b>Umocni modul</b> (reálná² + imaginární²) a seřaď podle mocnin ω:<div class="scroll"><table><thead><tr><th>u mocniny</th><th>čitatel |F<sub>w</sub>|²</th><th>jmenovatel |F<sub>w</sub>|²</th></tr></thead><tbody>'+rows+'</tbody></table></div>');
  const es=r.eq.map((e,i)=>{const v=[e[0],0,0,0];r.nm.forEach((q,j)=>v[OMI[q]]=e[j+1]);return (r.one?'':mth(pw(i+1))+': ')+mth(lfTex(v,s)+' = 0')});
  o.push(r.one?`<b>Srovnej poměry.</b> Ve smyčce není integrátor, ${mth('|F_w(0)|')} není 1. Aspoň ať modul zůstane stejný: poměr čitatele a jmenovatele u ${mth('\\omega^2')} má být jako u 1. Po úpravě ${es[0]}.`:`<b>Srovnej čitatel a jmenovatel</b> u stejných mocnin, ${r.m===1?'jeden parametr = jedna rovnice':`${r.m} parametry = ${r.m} rovnice`}. Po odečtení zbyde:<br>${es.join('<br>')}`);
  if(r.why==='ii')o.push(`${verd(false,'nejde')} Soustava má integrátor a regulátor přidá druhý. První rovnice chce ${mth('k_i = 0')}, tedy žádnou I složku. Modul má u dvou integrátorů převýšení vždycky.`);
  else if(r.why==='inf')o.push(`${verd(false,'nejde')} Poslední rovnice nemá konečné řešení. Regulátor umí víc, než soustava potřebuje, a metoda by chtěla nekonečné zesílení. Vezmi jednodušší regulátor.`);
  else{const sol=r.nm.map(q=>mth(`${OMS[OMI[q]]} = ${TX(r.k[q])}`)).join(', '),mn=r.nm.some(q=>r.k[q]<0),pk=base.pk[r.typ];
   o.push(`<b>Vyřeš:</b> ${sol}.`+(mn?' Záporné zesílení je znamení, že metoda na tuhle soustavu nesedí.':''));
   o.push(`<b>Ověř stabilitu</b> polynomu ${mth(desc(r.A.map(c=>[at(c,r.v)]),['']))}: smyčka je ${verd(r.ok)}${r.ok&&pk>1.02?`, ale modul má mimo počátek převýšení ${mth(TX(pk,3)+'\\times')}. Rovnice hlídají jen okolí ${mth('\\omega = 0')}`:''}.`)}
  return o}
 function load(){P=PLT[ps.value];all=Object.fromEntries(Object.keys(OMR).map(t=>[t,omDesign(P,t)]));cur=all[rs.value];mc.set(1);ws=L.logs(.01,10,260);
  base={mag:{},y:{},pk:{},info:{}};for(const t in all){const r=all[t];if(!r.k)continue;const m0=r.one?omMag(r,1e-5):1;base.mag[t]=ws.map(w=>[w,omMag(r,w)]);base.pk[t]=Math.max(...base.mag[t].map(q=>q[1]))/m0;base.y[t]=simK(P,r.k);base.info[t]=r.ok?L.stepInfo(base.y[t],r.one?at(r.N[0],r.v)/at(r.A[0],r.v):1):{}}
  putCalc($('w-om-calc'),calc(cur));
  cmpTable($('w-om-tab'),['Regulátor',mth('k_p'),mth('k_i'),mth('k_d'),'převýšení |F<sub>w</sub>|','překmit','doba regulace (5 %)','smyčka'],Object.values(all).filter(r=>r.why!=='pd').map(r=>r.k?[r.typ,shw(r.k.kp),shw(r.k.ki),shw(r.k.kd),r.ok?base.pk[r.typ]<1.01?'žádné':shw(base.pk[r.typ])+'×':'–',r.ok?shw(+base.info[r.typ].os.toFixed(1))+' %':'–',r.ok?tsT(base.info[r.typ].ts,P.T):'–',verd(r.ok)]:[r.typ,'–','–','–','–','–','–',r.why==='ii'?'dva integrátory':'moc jednoduchá soustava']),rs.value);
  draw()}
 function draw(){const m=mc.v,ts=rs.value,off=Math.abs(m-1)>.005&&cur.k,M=[],Y=[],ys=[];
  /* the modulus of an unstable loop looks fine but means nothing: shown only when chosen, and marked */
  for(const t in base.mag){const me=t===ts,ok=all[t].ok;if(me&&off||!ok&&!me)continue;const lb=ok?t:t+' (<span style="color:var(--no)">nestabilní</span>)',d=ok?{}:{dash:'dash'};M.push({data:base.mag[t],c:RC[t],thin:!me,label:lb,...d});Y.push(ser(base.y[t],'y',RC[t],lb,{thin:!me,...d}));if(all[t].ok)ys.push(base.y[t].y)}
  if(off){const k=Object.fromEntries(Object.entries(cur.k).map(([q,x])=>[q,x*m])),o=simK(P,k);M.push({data:base.mag[ts],c:RC[ts],thin:true,dash:'dash',label:ts+' vypočtený'},{data:ws.map(w=>[w,omMag(cur,w,m)]),c:RC[ts],label:ts+' upravený'});Y.push(ser(base.y[ts],'y',RC[ts],ts+' vypočtený',{thin:true,dash:'dash'}),ser(o,'y',RC[ts],ts+' upravený'));ys.push(o.y)}
  S.plot($('w-om-f'),{h:290,title:'|F_w(jω)|: má zůstat rovná co nejdéle',x:{log:true,min:.01,max:10,label:'ω [rad/s]'},y:{label:'|F_w|',min:0,max:Math.max(1.6,Math.min(4,Math.ceil(Math.max(...M.filter(q=>!/nestab/.test(q.label)).flatMap(q=>q.data.map(p=>p[1])),1)*5.25)/5))},lines:[{y:1,c:0}],series:M,legend:true});
  S.plot($('w-om-s'),{h:290,title:'Odezva na skok žádané hodnoty',x:{label:'t [s]',min:0,max:P.T},y:{label:'y(t)',...yr(ys.length?ys:[[0,1]],{lo:-1,hi:2.5})},lines:[{y:1,c:0}],series:Y,legend:true})}
 load()});

/* ---------- 19: Ziegler–Nichols experiment ---------- */
hot('w-zn',host=>{const out=D.createElement('div');out.className='siso-out';out.setAttribute('aria-live','polite');host.after(out);
 const v=ctl('w-zn-ctl',[{id:'K',label:'zesílení P regulátoru \\(K_R\\)',min:.5,max:6,step:.05,value:2,digits:2}],()=>draw());const Kk=4;
 function draw(){const o=loop({S:[[2],[8,12,6,1]],R:pidND(v.K,Infinity,0),T:60,dt:.01}),d=v.K-Kk;S.plot(host,{h:260,x:{label:'t [s]',min:0,max:60},y:{label:'y(t)',...yr([o.y],{lo:-1.5,hi:3.5})},lines:[{y:1,c:0}],series:[ser(o,'y',1,'výstup')]});
  out.innerHTML=`<span>\\(K_R\\) = ${nv(v.K,2,{w:5})}: kmity ${Math.abs(d)<.026?S.verdict(null,'zůstávají stejné')+' tohle je <b>\\(K_{krit}\\)</b>':d<0?S.verdict(true,'doznívají')+' přidej':S.verdict(false,'rostou')+' uber'}</span>`;S.typeset&&S.typeset(out)}
 draw()});
/* ---------- 19b: Z–N on various plants ---------- */
/* ultimate gain and frequency: first crossing of the negative real axis by F_S(jω) */
function znCrit(P){const G=w=>{let r=[0,0],a=[0,0];const ev=(q)=>{let x=0,y=0;q.forEach((c,k)=>{const s=(k>>1)%2?-1:1;if(k%2)y+=s*c*w**k;else x+=s*c*w**k});return [x,y]};r=ev(P.b);a=ev(P.a);const d=a[0]**2+a[1]**2,x=(r[0]*a[0]+r[1]*a[1])/d,y=(r[1]*a[0]-r[0]*a[1])/d,c=Math.cos(-w*(P.tau||0)),s=Math.sin(-w*(P.tau||0));return [x*c-y*s,x*s+y*c]};
 const W=L.logs(.005,50,1500);for(let i=1;i<W.length;i++){const a=G(W[i-1]),b=G(W[i]);if(a[1]*b[1]<0&&a[0]<0){let lo=W[i-1],hi=W[i];for(let k=0;k<60;k++){const m=Math.sqrt(lo*hi);if(G(m)[1]*a[1]>0)lo=m;else hi=m}const g=G(lo);return {w:lo,K:-1/g[0],T:2*PI/lo}}}return null}
const ZNT={P:(K,T)=>({K:.5*K}),PI:(K,T)=>({K:.45*K,I:.85*T}),PID:(K,T)=>({K:.6*K,I:.5*T,D:.125*T})};
hot('w-znn-s',()=>{const box=$('w-znn-ctl'),ids=['t3','d3','d4','nm2','k2','a3','dz','sv','dd','d2'];
 const ps=selBox(box,'Soustava',ids.map(i=>[i,PLT[i].t]),'d3',()=>load()),rs=selBox(box,'Regulátor',Object.keys(ZNT).map(r=>[r,r]),'PID',()=>load());
 const mc=logCtl(box,{label:'zesílení proti tabulce',min:.3,max:2,value:1,unit:'×'},()=>draw());let P,c,all,base;
 const toK=z=>({kp:z.K,ki:z.I?z.K/z.I:0,kd:z.D?z.K*z.D:0}),stab=k=>{const R=kND(k);return L.nyquistCount(L.sys({num:L.conv(revT(P.b),R[0]),den:L.conv(revT(P.a),R[1]),delay:P.tau||0})).stable};
 function calc(){const s=['','K_R'],q=P.a.map(x=>[x,0]);P.b.forEach((x,k)=>q[k][1]+=x);const o=[],[re,im]=reim(q),im1=im.map(([v,k])=>[v,k-1]);
  const T1=TX(P.a[1]),T2=TX(P.a[1]**2);
  if(P.tau){o.push('<b>Mez stability</b> znamená, že křivka prochází bodem −1: '+dsp('F_0(\\mathrm{j}\\omega) = K_R\\,\\dfrac{\\e^{-\\mathrm{j}\\omega}}{'+T1+'\\mathrm{j}\\omega+1} = -1'));
   o.push('Kvůli zpoždění nevyjde polynom, proto <b>zvlášť fáze a amplituda</b>: '+dsp('-\\arctan '+T1+'\\omega - \\omega = -\\pi,\\qquad \\dfrac{K_R}{\\sqrt{'+T2+'\\omega^2+1}} = 1'));
   o.push(`Rovnice pro fázi nejde vyřešit vzorcem, <b>zkusmo nebo kalkulačkou</b> ${mth(`\\omega_{krit} \\doteq ${TX(c.w)}`)} rad/s. Z amplitudy ${mth(`K_{krit} = \\sqrt{${T2}\\omega_{krit}^2+1} \\doteq ${TX(c.K)}`)}.`)}
  else{o.push('<b>Charakteristický polynom</b> s P regulátorem: '+dsp(`\\Delta(p) = ${desc(q,s)}`));
   o.push('<b>Dosaď</b> '+mth('p=\\mathrm{j}\\omega')+'. Na mezi stability leží pár pólů na imaginární ose, takže '+mth('\\Delta(\\mathrm{j}\\omega) = 0')+': '+dsp(`${jwTex(q,s)} = 0`));
   const R=sumTex(re,s,'\\omega')+' = 0',I=sumTex(im1,s,'\\omega')+' = 0';
   if(!c){o.push(`Imaginární část (vydělená ω) chce ${mth(I)}. <b>To nejde splnit žádným kmitočtem.</b>`,`${verd(false,'nejde')} Soustavu druhého řádu bez zpoždění P regulátorem nerozkmitáš, takže není co odečíst. Metoda na ni nefunguje.`);return o}
   const kf=im1.some(([v])=>Math.abs(v[1])>1e-10);
   o.push(kf?`<b>Imaginární část</b> (vydělená ω): ${mth(I)} ⇒ ${mth(`K_{krit} = ${TX(c.K)}`)}`:`<b>Imaginární část</b> (vydělená ω) dá kmitočet: ${mth(I)} ⇒ ${mth(`\\omega_{krit} = ${TX(c.w)}`)} rad/s`,
    kf?`<b>Reálná část</b> po dosazení dá kmitočet: ${mth(R)} ⇒ ${mth(`\\omega_{krit} = ${TX(c.w)}`)} rad/s`:`<b>Reálná část</b> po dosazení dá zesílení: ${mth(R)} ⇒ ${mth(`K_{krit} = ${TX(c.K)}`)}`)}
  o.push(`<b>Perioda:</b> ${mth(`T_{krit} = \\dfrac{2\\pi}{\\omega_{krit}} = ${TX(c.T)}`)} s`);
  const z=all[rs.value].z,t=rs.value,F={P:`${TX(z.K)}`,PI:`${TX(z.K)}\\left(1+\\dfrac{1}{${TX(z.I||1)}\\,p}\\right)`,PID:`${TX(z.K)}\\left(1+\\dfrac{1}{${TX(z.I||1)}\\,p}+${TX(z.D||1)}\\,p\\right)`}[t];
  o.push(`<b>Tabulka pro ${t}:</b> ${[mth(`K_R = ${{P:'0{,}5',PI:'0{,}45',PID:'0{,}6'}[t]}\\,K_{krit} = ${TX(z.K)}`),z.I&&mth(`T_I = ${t==='PI'?'0{,}85':'0{,}5'}\\,T_{krit} = ${TX(z.I)}\\ \\mathrm{s}`),z.D&&mth(`T_D = 0{,}125\\,T_{krit} = ${TX(z.D)}\\ \\mathrm{s}`)].filter(Boolean).join(', ')}. `+dsp(`F_R(p) = ${F}`));
  o.push(`<b>Ověř stabilitu:</b> smyčka je ${verd(all[t].ok)}. ${all[t].ok?'':(P.bad||{})[t]||''}`);
  return o}
 function load(){P=PLT[ps.value];c=znCrit(P);all={};base={y:{},u:{},info:{}};mc.set(1);const E=$('w-znn-tab');
  if(c)for(const t in ZNT){const z=ZNT[t](c.K,c.T),k=toK(z);all[t]={z,k,ok:stab(k)};base.y[t]=simK(P,k);base.u[t]=simK(P,k,{w:()=>0,u:()=>1});const fin=t==='P'&&P.a[0]?z.K*P.b[0]/(1+z.K*P.b[0]):1;base.info[t]=all[t].ok?L.stepInfo(base.y[t],fin):{}}
  putCalc($('w-znn-calc'),calc());
  if(c)cmpTable(E,['Regulátor',mth('K_R'),mth('T_I')+' [s]',mth('T_D')+' [s]','překmit','doba regulace (5 %)','smyčka'],Object.entries(all).map(([t,r])=>[t,shw(r.z.K),shw(r.z.I),shw(r.z.D),r.ok?shw(+base.info[t].os.toFixed(1))+' %':'–',r.ok?tsT(base.info[t].ts,P.T):'–',verd(r.ok)]),rs.value);else E.innerHTML='';
  draw()}
 function draw(){const m=mc.v,ts=rs.value,off=c&&Math.abs(m-1)>.005,mk=(b,key)=>{const s=[],ys=[];if(c)for(const t in all){const me=t===ts;if(me&&off)continue;s.push(ser(b[t],'y',RC[t],t,{thin:!me}));ys.push(b[t].y)}
   if(off){const o=simK(P,toK({...all[ts].z,K:all[ts].z.K*m}),key==='u'?{w:()=>0,u:()=>1}:{});s.push(ser(b[ts],'y',RC[ts],ts+' podle tabulky',{thin:true,dash:'dash'}),ser(o,'y',RC[ts],ts+' upravený'));ys.push(o.y)}return [s,ys]};
  const [a,ay]=mk(base.y,'y'),[u,uy]=mk(base.u,'u');
  S.plot($('w-znn-s'),{h:290,title:'Skok žádané hodnoty',x:{label:'t [s]',min:0,max:P.T},y:{label:'y(t)',...yr(ay.length?ay:[[0,1]],{lo:-1,hi:2.5})},lines:[{y:1,c:0}],series:a,legend:true});
  S.plot($('w-znn-u'),{h:290,title:'Skok poruchy na vstupu soustavy',x:{label:'t [s]',min:0,max:P.T},y:{label:'y(t)',...yr(uy.length?uy:[[0,1]],{inc:[0],lo:-2,hi:6})},lines:[{y:0,c:0}],series:u,legend:true})}
 load()});

/* ---------- 19c: relay experiment, describing function 4M/(πA) ---------- */
hot('w-rele',host=>{const out=$('w-rele-out'),T=30,dt=.005;const v=ctl('w-rele-ctl',[{id:'M',label:'velikost zásahu relé \\(M\\)',min:.2,max:2,step:.05,value:1,digits:2}],()=>draw());
 function draw(){const M=v.M,S1=L.ss([2],[8,12,6,1],dt),t=[],y=[],x=[],up=[];let A=0;
  for(let k=0;k<=60/dt;k++){const q=S1.yx(),u=q<=0?M:-M;if(k&&y[k-1]<0&&q>=0)up.push((k-1+y[k-1]/(y[k-1]-q))*dt);t.push(k*dt);y.push(q);x.push(u);if(k*dt>40)A=Math.max(A,Math.abs(q));S1.step(u)}
  /* amplitude and period from the settled part; the fundamental is drawn in phase with the relay output */
  const n=up.length,P=(up[n-1]-up[n-5])/4,m=Math.round(T/dt),i0=up.findIndex(q=>q>2*P),s=k=>-4*M/PI*Math.sin(2*PI*(t[k]-up[i0])/P),pts=a=>Array.from({length:601},(_,i)=>{const k=Math.round(i*m/600);return [t[k],typeof a==='function'?a(k):a[k]]});
  const sq=[[0,x[0]]];for(let k=1;k<=m;k++)if(x[k]!==x[k-1])sq.push([t[k],x[k-1]],[t[k],x[k]]);sq.push([T,x[m]]);
  S.plot(host,{h:270,x:{label:'t [s]',min:0,max:T},y:{label:'',min:-3,max:3},series:[{data:sq,c:2,thin:true,label:'výstup relé ±M'},{data:pts(s).filter(q=>q[0]>=up.find(w=>w>1.5*P)),c:4,dash:'dash',thin:true,label:'jeho základní harmonická 4M/π (až od ustálení)'},{data:pts(y),c:1,label:'výstup soustavy y(t)'}],legend:true});
  out.innerHTML=`Z grafu: \\(A\\) = ${nv(A,3,{w:5})}, perioda ${nv(P,2,{w:4})} s. Odtud \\(K_{krit} \\doteq \\dfrac{4M}{\\pi A}\\) = ${nv(4*M/(PI*A),2,{w:4})}.`;S.typeset&&S.typeset(out)}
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

/* ---------- 21b: sampled control loop – two synchronous samplers, the result leaves at the next closing ---------- */
hot('w-takt',host=>{const out=$('w-takt-out'),bar=$('w-takt-bar'),{el,text}=S.svg,CL=.14,IN=.34,CE=.68;/* phases of one period: closed, sample on its way in, computing, waiting */
 let t=1,run=false,raf=0,last=0,G=null;
 /* fixed geometry for a wide and a narrow screen; xb = border between the computer and the plant, both samplers sit on it */
 const geo=()=>(host.clientWidth||700)<560?{W:400,H:236,xb:205,sum:36,R:[64,130],hd:[238,294],S:[314,360],dot:376,y1:84,y2:180,tw:38,wait:162,sw:14,fs:12}:{W:800,H:262,xb:380,sum:74,R:[132,232],hd:[438,518],S:[586,666],dot:712,y1:92,y2:200,tw:48,wait:290,sw:20,fs:14};
 const col=k=>[1,3,5][k%3];
 function build(){const g=geo(),{W,H,xb,y1,y2}=g;host.classList.add('dg-host');const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,class:'dg blocks takt',style:'--dg-max:900px',role:'img','aria-label':'Regulační smyčka s počítačem: vzorkovač na výstupu regulátoru a vzorkovač měření y spínají ve stejný okamžik'});host.replaceChildren(svg);
  const id='tk'+Math.random().toString(36).slice(2,8),mk=el('marker',{id,viewBox:'0 0 10 10',refX:9.5,refY:5,markerWidth:9,markerHeight:9,orient:'auto'},el('defs',{},svg));el('path',{d:'M0,1 L10,5 L0,9 L2.6,5 z',class:'dg-arrow'},mk);
  const wire=(p,ar)=>el('polyline',{points:p.map(q=>q.join(',')).join(' '),class:'dg-wire','marker-end':ar?`url(#${id})`:null},svg),cap=(s,x,y,a='middle',c='dg-lbl',fs=g.fs)=>text(svg,s,{x,y,class:c,'text-anchor':a,style:`font-size:${fs}px`});
  el('rect',{x:g.sum-22,y:24,width:xb-g.sum+22,height:H-34,rx:8,class:'dg-fill'},svg);cap(W>500?'počítač: pracuje po krocích':'počítač',g.sum-14,42,'start');cap(W>500?'soustava: běží pořád':'soustava',W-6,42,'end');
  wire([[4,y1],[g.sum-13,y1]],1);cap('w',10,y1-9,'middle','dg-txt',g.fs+2);wire([[g.sum+13,y1],[g.R[0],y1]],1);wire([[g.R[1],y1],[xb-g.sw,y1]]);wire([[xb+g.sw,y1],[g.hd[0],y1]],1);wire([[g.hd[1],y1],[g.S[0],y1]],1);wire([[g.S[1],y1],[W-4,y1]],1);cap('y(t)',W-6,y1-10,'end','dg-txt',g.fs+2);
  wire([[g.dot,y1],[g.dot,y2],[xb+g.sw,y2]]);wire([[xb-g.sw,y2],[g.sum,y2],[g.sum,y1+13]],1);el('circle',{cx:g.dot,cy:y1,r:3.5,class:'dg-dot'},svg);
  /* summing junction, y is subtracted */
  const r=13,d=r*.7071;el('circle',{cx:g.sum,cy:y1,r,class:'dg-blk'},svg);el('path',{d:`M${g.sum},${y1}L${g.sum+d},${y1+d}A${r},${r} 0 0 1 ${g.sum-d},${y1+d}Z`,class:'dg-neg'},svg);el('path',{d:`M${g.sum-d},${y1-d}L${g.sum+d},${y1+d}M${g.sum+d},${y1-d}L${g.sum-d},${y1+d}`,class:'dg-wire thin'},svg);
  const blk=([a,b],s,sub)=>{el('rect',{x:a,y:y1-26,width:b-a,height:52,rx:2,class:'dg-blk'},svg);cap(s,(a+b)/2,y1+(sub?-7:5),'middle','dg-txt',g.fs+2);return sub?cap('',(a+b)/2,y1+13,'middle','dg-lbl',g.fs):null};
  const o={g,svg};
  o.rt=blk(g.R,W>500?'regulátor':'F_R',1);o.pb=el('rect',{x:g.R[0]+3,y:y1+19,width:0,height:4,rx:2},svg);o.ht=blk(g.hd,'drží',1);blk(g.S,'F_S');
  /* the link: both samplers are driven by one clock */
  el('path',{d:`M${xb},30V${H-12}`,class:'dg-wire dash takt-link'},svg);cap(W>500?'spínají zároveň, vždy po T':'zároveň, po T',xb,(y1+y2)/2+7,'middle','dg-lbl takt-cap');
  const sw=y=>{for(const x of [xb-g.sw,xb+g.sw])el('circle',{cx:x,cy:y,r:3.5,class:'dg-dot'},svg);return el('path',{class:'dg-wire takt-sw'},svg)};o.s1=sw(y1);o.s2=sw(y2);
  if(W>500){cap('vzorkovač výstupu',xb,y1-32,'middle');cap('vzorkovač měření',xb,y2+30,'middle')}
  o.wt=cap('čeká',g.wait,y1-20);
  const tok=()=>{const q=el('g',{},svg);q.r=el('rect',{x:-g.tw/2,y:-12,width:g.tw,height:24,rx:12},q);q.t=text(q,'',{x:0,y:5,'text-anchor':'middle',style:`font:600 ${g.fs}px Inter,system-ui,sans-serif;fill:var(--bg);stroke:none`});return q};
  o.y=tok();o.xo=tok();o.xn=tok();G=o;draw()}
 const put=(q,p,s,k)=>{q.style.display=p?'':'none';if(!p)return;q.setAttribute('transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);q.r.setAttribute('style',`fill:var(--c${col(k)})`);if(q._s!==s){q.t.textContent=s;q._s=s}};
 const along=(pts,u)=>{const L=pts.slice(1).map((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]));let s=Math.max(0,Math.min(1,u))*L.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++){if(s<=L[i])return [0,1].map(j=>pts[i][j]+(pts[i+1][j]-pts[i][j])*s/(L[i]||1));s-=L[i]}return pts[pts.length-1]};
 function draw(){if(!G)return;const {g}=G,{xb,y1,y2}=g,k=Math.floor(t+1e-9),f=t-k,cl=f<CL,ang=cl?0:Math.min(1,(f-CL)/.05)*.5,W2=2*g.sw;
  for(const [s,y] of [[G.s1,y1],[G.s2,y2]]){s.setAttribute('d',`M${xb-g.sw},${y}L${xb-g.sw+W2*Math.cos(ang)},${y-W2*Math.sin(ang)}`);s.classList.toggle('on',cl)}
  /* the index is the step: y(k) goes in and x(k) goes out at the same closing; x(k) was computed from y(k − 1) */
  const gap=g.sw+g.tw/2+4;
  put(G.y,f<IN?f<CL?[xb+gap-2*gap*f/CL,y2]:along([[xb-gap,y2],[g.sum,y2],[g.sum,y1],[g.R[0]+g.tw/2,y1]],(f-CL)/(IN-CL)):null,`y(${k})`,k);
  put(G.xo,f<.24?along([[g.wait,y1],[g.hd[0]+g.tw/2,y1]],f/.24):null,`x(${k})`,k);
  put(G.xn,f>=CE?along([[g.R[1]-g.tw/2,y1],[g.wait,y1]],(f-CE)/.06):null,`x(${k+1})`,k+1);
  G.wt.style.display=f>CE+.06?'':'none';
  const hk=f<.24?k-1:k,busy=f>=IN&&f<CE;G.ht.textContent=hk<0?'':`x(${hk})`;G.ht.setAttribute('style',`font-size:${g.fs}px;font-weight:700;font-style:normal;fill:var(--c${col(hk+3)})`);
  G.rt.textContent=busy?`počítá x(${k+1})`.slice(0,g.W>500?20:6):'';const w=g.R[1]-g.R[0]-6;G.pb.setAttribute('width',busy?w*(f-IN)/(CE-IN):0);G.pb.setAttribute('style',`fill:var(--c${col(k+1)})`);
  out.innerHTML=`<b>${cl?`Krok ${k}, sepnuto:</b> dovnitř jde y(${k}), ven x(${k}). Regulátor ho ale spočítal už z y(${k-1}).`:f<CE?`Krok ${k}, rozepnuto:</b> regulátor počítá x(${k+1}) z y(${k}). Soustava jede podle x(${k}).`:`Krok ${k}, rozepnuto:</b> x(${k+1}) je hotové a čeká na krok ${k+1}. Soustava pořád jede podle x(${k}).`}<br>Údaj, podle kterého soustava jede, je starý ${nv(1+f,1,{w:3})} T.`}
 const btn=(txt,f)=>{const b=D.createElement('button');b.type='button';b.textContent=txt;b.addEventListener('click',f);bar.appendChild(b);return b};
 const stop=()=>{run=false;cancelAnimationFrame(raf);pb.textContent='▶ Spustit'},frame=n=>{if(!run)return;t+=Math.min(.1,(n-last)/1000)/5;last=n;if(t>=90)t=t-Math.floor(t)+3;draw();raf=requestAnimationFrame(frame)},start=()=>{run=true;last=performance.now();pb.textContent='❚❚ Pozastavit';raf=requestAnimationFrame(frame)};
 const pb=btn('▶ Spustit',()=>run?stop():start());pb.style.minWidth='9.5em';
 btn('Další fáze',()=>{stop();const k=Math.floor(t+1e-9);t=[CL/2,(IN+CE)/2,.86,1+CL/2].map(q=>k+q).find(q=>q>t+1e-6);draw()});
 btn('Od začátku',()=>{t=1;draw()});/* back to step 1; keeps running or stays paused */
 /* starts paused; pauses again when it leaves the screen */
 if(window.IntersectionObserver)new IntersectionObserver(es=>{if(run&&!es[es.length-1].isIntersecting)stop()}).observe(host);
 let nar=null;const re=()=>{const n=(host.clientWidth||700)<560;if(n!==nar){nar=n;build()}};if(window.ResizeObserver)new ResizeObserver(re).observe(host);re()});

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
  let verdict;if(grow||o.stopped)verdict='<b style="color:var(--no)">Nefunguje:</b> akční zásah roste nade všechny meze'+(o.stopped?` (simulace zastavena v ${nv(o.t[o.t.length-1],1)} s, výstup už byl daleko mimo).`:'.');
  else if(!settled){const ea=ek.map(Math.abs),e1=ea[np-1],e0=ea[Math.floor(np/2)];
   verdict='<b>Konečný děj se nekoná:</b> '+(e1<.2*e0?'odchylka ve vzorcích jen postupně klesá k nule, jako u spojitého regulátoru.':e1>1.5*e0?'<span style="color:var(--no)">odchylka ve vzorcích roste</span>.':`odchylka ve vzorcích se ustálí na ${nv(ek[np-1],3,{w:5})}.`)}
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
