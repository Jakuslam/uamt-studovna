/* Data for the shared parts of the guide (rendered by engine/guide.js). */
Studovna.guide={
required:[],
exam:[
 ['Popis a stavové portréty',[['Spočítej rovnovážné stavy, urči podmínku jejich existence a rozhodni, zda jsou izolované','rovnovaha'],['Linearizuj systém v okolí rovnovážných stavů a urči typ trajektorií','typy'],['Najdi operátorový přenos platný v zadaném pracovním bodě','postup-linearizace'],['Převeď popis na fázové rovnice a sestroj stavový portrét metodou izoklin','postup-izokliny'],['Rozhodni, zda některá izoklina může být zároveň trajektorií','izoklina-trajektorie'],['Nakresli portrét po částech lineárního systému (nasycení, relé, absolutní hodnota) a trajektorii ze zadaného bodu','po-castech']]],
 ['Mezní cykly',[['Bendixsonovým teorémem rozhodni, zda v oblasti může existovat mezní cyklus','bendixson'],['Indexovým teorémem posuď, zda zadaná křivka může být mezním cyklem','index'],['Odvoď ekvivalentní přenos relé','vypocet-ne'],['Metodou harmonické rovnováhy urči amplitudu, frekvenci a stabilitu kmitů','postup-harmonicka'],['Zdůvodni, proč metodu harmonické rovnováhy v daném obvodu použít nejde, a kmity spočítej přímo','kdy-selze']]],
 ['Stabilita',[['Posuď stabilitu I. Ljapunovovou metodou, i s parametrem','prvni-metoda'],['Ověř, zda je zadaná funkce Ljapunovova, a urči druh prokázané stability','druha-metoda'],['Najdi podmínku pro parametr, aby byl počátek globálně asymptoticky stabilní','parametr'],['Použij Krasovského metodu','krasovskij'],['Dokaž nestabilitu vhodnou větou','nestabilita'],['Popovovým kritériem urči dovolenou výseč nelinearity','postup-popov'],['Uprav nestabilní soustavu transformací pólů, aby šel Popov použít','transformace-polu']]],
 ['Řízení',[['Vysvětli wind-up a nakresli jeho potlačení, i když akční veličinu nejde měřit','anti-windup'],['Popiš návrh regulátoru metodou gain scheduling','gain-postup'],['Proveď zpětnovazební linearizaci vstup–stav','vstup-stav'],['Proveď linearizaci vstup–výstup, uveď podmínku platnosti a posuď skrytou dynamiku','vstup-vystup'],['Spočítej periodu spínání reléového regulátoru, uprav šířku hystereze zpětnou vazbou','on-off'],['Navrhni regulátor v klouzavém režimu pro soustavu s neznámým parametrem a naskicuj trajektorii','smc-postup'],['Vysvětli, jak odstranit neustálé přepínání akční veličiny','drnceni']]],
 ['Identifikace a simulace',[['Vysvětli metodu nejmenších čtverců a její průběžnou variantu','mnc'],['Vysvětli, kdy simulace nelineárního systému klame','dvojita-chyba']]]
],
cardTopics:{popis:'Popis a trajektorie',cykly:'Mezní cykly',stab:'Stabilita',riz:'Řízení',ident:'Identifikace'},
cards:[
 ['popis',0,'Čím se nelineární systém liší od lineárního?','Neplatí superpozice. Odezva závisí na velikosti vstupu i na počátečním stavu, může být víc rovnovážných stavů a mezní cykly.'],
 ['popis',0,'Které nelinearity mají paměť?','Relé s hysterezí a vůle v převodech. Výstup závisí i na tom, odkud vstup přišel.'],
 ['popis',0,'Co je stav systému?','Nejmenší sada hodnot, ze kterých se spolu se vstupem dá určit celé další chování. Ve schématu výstupy integrátorů.'],
 ['popis',0,'Čím je fázová rovina zvláštní proti obecné stavové?','Druhá osa je derivace první, x₂ = dx₁/dt. Nad osou se proto jede doprava a jde z ní určit čas.'],
 ['popis',0,'Proč se u smyčky volí osy e a ω?','Cíl regulace (nulová odchylka a klid) je pak vždy v počátku a konstantní žádaná hodnota z rovnic zmizí.'],
 ['popis',0,'Jak se spočítají rovnovážné stavy?','Všechny derivace stavů se položí rovny nule a soustava se vyřeší.'],
 ['popis',0,'Má kyvadlo izolované rovnovážné stavy?','Ano. Je jich nekonečně mnoho (kπ; 0), ale mezi sousedními je mezera.'],
 ['popis',0,'Kdy linearizace Taylorovou řadou nejde použít?','Když pravá strana nemá v bodě derivaci (relé, sign, |x|). A když vyjde na mezi stability, nejde z ní rozhodnout o stabilitě.'],
 ['popis',0,'Jaký typ má rovnovážný stav s vlastními čísly −1 a +3?','Sedlo, je nestabilní.'],
 ['popis',0,'Jaký typ má rovnovážný stav s vlastními čísly −1 ± 2j?','Stabilní ohnisko.'],
 ['popis',0,'Jak poznáš sedlo bez výpočtu vlastních čísel?','Determinant matice A je záporný.'],
 ['popis',0,'Co je izoklina?','Množina bodů stavové roviny, ve kterých mají trajektorie stejnou směrnici tečny κ = f₂/f₁.'],
 ['popis',0,'Kdy je izoklina zároveň trajektorií?','Když se její směrnice K rovná κ. U lineárních systémů jsou to směry reálných vlastních vektorů.'],
 ['popis',0,'Jak se z fázové trajektorie určí čas?','t = ∫ dx₁/x₂. Úseky, kde x₂ mění znaménko, se počítají zvlášť.'],
 ['popis',0,'Co je separatrisa?','Trajektorie vcházející do sedla. Odděluje oblasti, ze kterých systém dojede do různých cílů.'],
 ['cykly',0,'Čím se mezní cyklus liší od středu?','Je izolovaný. Kolem středu je uzavřených trajektorií nekonečně mnoho a amplitudu určí počáteční stav.'],
 ['cykly',0,'Co je polostabilní mezní cyklus?','Z jedné strany se na něj trajektorie namotávají, na druhé se od něj odmotávají.'],
 ['cykly',0,'Co říká Bendixsonův teorém?','Když divergence pole v jednoduše souvislé oblasti nemění znaménko (a není identicky nulová), neleží v ní žádná uzavřená trajektorie.'],
 ['cykly',0,'Co znamená, že divergence znaménko mění?','Nic. Cyklus existovat může i nemusí.'],
 ['cykly',0,'Co říká Poincaré–Bendixsonův teorém?','V uzavřené ohraničené oblasti bez rovnovážných stavů, ze které trajektorie neodcházejí, leží aspoň jedno periodické řešení.'],
 ['cykly',0,'Jaký index má sedlo, uzel, ohnisko a střed?','Sedlo −1, ostatní +1. Mezní cyklus musí obepínat součet přesně +1.'],
 ['cykly',0,'Může mít mezní cyklus systém bez rovnovážného stavu?','Nemůže. Uvnitř cyklu musí být součet indexů 1.'],
 ['cykly',0,'Co je ekvivalentní přenos?','Poměr první harmonické výstupu nelinearity a amplitudy sinusového vstupu. Závisí na amplitudě.'],
 ['cykly',0,'Ekvivalentní přenos ideálního relé?','4M/(πA).'],
 ['cykly',0,'Kdy je ekvivalentní přenos komplexní?','Když má nelinearita paměť. Výstup je pak fázově zpožděný.'],
 ['cykly',0,'Podmínka harmonické rovnováhy?','F(jω) = −1/N<sub>e</sub>(A). Z průsečíku se odečte ω a A.'],
 ['cykly',0,'Předpoklady metody harmonické rovnováhy?','Lineární část je dolní propust (dál projde jen první harmonická) a výstup nelinearity nemá stejnosměrnou složku.'],
 ['cykly',0,'Jak poznáš stabilní mezní cyklus v komplexní rovině?','Po zvětšení A leží bod −1/N<sub>e</sub>(A) vlevo od F(jω) procházené ve směru rostoucí ω. Kmity se pak zase zmenší.'],
 ['cykly',0,'Jak se z reléového experimentu určí kritické zesílení?','K_krit = 4M/(πA), T_krit je změřená perioda kmitů.'],
 ['stab',0,'Kdy je rovnovážný stav lokálně stabilní?','Ke každému ε existuje δ tak, že trajektorie začínající v δ nikdy neopustí ε.'],
 ['stab',0,'Co navíc znamená asymptotická stabilita?','Trajektorie se do rovnovážného stavu vrací.'],
 ['stab',0,'Proč při dvou rovnovážných stavech nemůže být žádný globálně asymptoticky stabilní?','Z druhého rovnovážného stavu by se do prvního nikdy nedojelo.'],
 ['stab',0,'Co řekne I. Ljapunovova metoda?','Kořeny vlevo: lokálně asymptoticky stabilní. Některý vpravo: nestabilní. Na imaginární ose: nelze rozhodnout.'],
 ['stab',0,'Co musí splňovat Ljapunovova funkce?','Být pozitivně definitní a její derivace podél trajektorií aspoň negativně semidefinitní.'],
 ['stab',0,'V je PD, W je NSD. Závěr?','Lokálně stabilní. Asymptotická stabilita, pokud na množině W = 0 neleží jiná celá trajektorie než počátek (LaSalle).'],
 ['stab',0,'V je PD, W je PD. Závěr?','Nestabilní podle první Ljapunovovy věty o nestabilitě.'],
 ['stab',0,'Co je potřeba navíc pro globální asymptotickou stabilitu?','W negativně definitní v celém prostoru a V → ∞ pro ‖x‖ → ∞.'],
 ['stab',0,'Je V = x₁² pozitivně definitní ve dvou proměnných?','Není, na ose x₂ je nulová. Je jen pozitivně semidefinitní.'],
 ['stab',0,'Krasovského metoda?','V = f<sup>T</sup>Lf, T = J<sup>T</sup>L + LJ. Je-li T negativně definitní pro všechna x a V → ∞, je počátek globálně asymptoticky stabilní.'],
 ['stab',0,'Jaká V se volí u mechanických systémů?','Energie, kinetická plus potenciální. V derivaci zůstane jen tření.'],
 ['stab',0,'Co předpokládá Popovovo kritérium o nelinearitě?','f(0) = 0 a 0 ≤ f(e)/e ≤ k, tedy že leží ve výseči.'],
 ['stab',0,'Co je F*(jω)?','Re F(jω) + jω·Im F(jω), upravená frekvenční charakteristika.'],
 ['stab',0,'Znění Popovova kritéria graficky?','Bodem −1/k jde vést přímku tak, že celá F*(jω) pro ω ≥ 0 leží vpravo od ní.'],
 ['stab',0,'Co dělat, když má soustava pól vpravo?','Transformace pólů: F_a = F/(1 + aF) a f_a(e) = f(e) − a·e.'],
 ['stab',0,'Co říká Četajevova věta?','Jsou-li libovolně blízko počátku body s V > 0 a všude tam je i dV/dt > 0, je počátek nestabilní.'],
 ['riz',0,'Kdy vzniká wind-up?','Když je akční veličina omezená a regulátor má integrační složku.'],
 ['riz',0,'Jak potlačit wind-up bez měření akční veličiny?','Výstup regulátoru vést přes necitlivost s hranou v mezi nasycení a zesílením zpátky na jeho vstup.'],
 ['riz',0,'Co je gain scheduling a kdy se nehodí?','Přepínání konstant regulátoru podle pracovního bodu. Nehodí se pro rychlé změny pracovního bodu.'],
 ['riz',0,'Rozdíl mezi Taylorovou a zpětnovazební linearizací?','Taylor je přibližný a lokální. Zpětnovazební nelinearitu přesně vyruší vstupem, potřebuje ale přesný model a měření stavů.'],
 ['riz',0,'Postup linearizace vstup–výstup?','Derivovat y, dokud se neobjeví u. Tuto derivaci položit rovnu v, vyjádřit u, napsat podmínku nenulového dělitele.'],
 ['riz',0,'Co je skrytá dynamika?','Stavy, které se po linearizaci vstup–výstup na výstupu neprojeví. Vznikne, když je relativní řád menší než řád systému.'],
 ['riz',0,'Rozdíl mezi on-off a bang-bang?','On-off: naplno, nebo nic. Bang-bang: naplno jedním, nebo druhým směrem.'],
 ['riz',0,'Jak zmenšit hysterezi relé, do kterého nejde zasáhnout?','Zápornou zpětnou vazbou s rychlým článkem K/(Tp+1). Šířka klesne o KM.'],
 ['riz',0,'Co udělá rychlostní zpětná vazba u reléového serva?','Nakloní přepínací čáry. Relé vypne s předstihem a servo nepřejíždí.'],
 ['riz',0,'Kdy dát přednost klouzavému režimu před Taylorovou linearizací?','Když parametry znáš jen v mezích, působí rušení nebo jezdíš daleko od pracovního bodu. Platí se za to drnčením.'],
 ['riz',0,'Z čeho se skládá řízení v klouzavém režimu?','Ekvivalentní řízení vyruší známé členy, spínaná část −β·sign z přetlačí nejistotu.'],
 ['riz',0,'Jaké tři fáze má klouzavý režim?','Pohyb k rozhraní bez přepínání, dosažení rozhraní v konečném čase, klouzání po rozhraní.'],
 ['riz',0,'Proč je klouzavý režim robustní?','Pohyb po rozhraní určuje jen jeho rovnice, ne neznámé parametry. Stačí znát jejich meze.'],
 ['riz',0,'Jak se odstraní drnčení?','Funkce sign se nahradí spojitou aproximací, obvykle nasycením s velkým sklonem.'],
 ['ident',0,'Co jsou bílá, šedá a černá skříňka?','Model známý celý z fyziky; známá struktura a neznámé parametry; neznámá struktura i parametry.'],
 ['ident',0,'Vzorec metody nejmenších čtverců?','θ = (Φ<sup>T</sup>Φ)<sup>−1</sup>Φ<sup>T</sup>y. Model musí být lineární v parametrech.'],
 ['ident',0,'Co dělá koeficient zapomínání λ?','Snižuje váhu starých dat. Menší λ rychleji sleduje změny, odhad je ale neklidnější.'],
 ['ident',0,'Proč nestačí konstantní vstup?','Matice Φ<sup>T</sup>Φ je (skoro) singulární, z dat jde zjistit jen statické zesílení.'],
 ['ident',0,'V čem je „dvojitá chyba“ simulace?','Zanedbáním rychlé dynamiky vznikne model bez řešení a ten se pak řeší numericky. Výsledek závisí na kroku výpočtu.']
]
};

/* ================= interactive widgets ================= */
{
const S=Studovna,L=S.lti,PH=S.phaseLib,D=document,$=id=>D.getElementById(id),nv=S.nv,vd=S.verdict;
const hot=(id,f)=>{const e=$(id);if(!e)return;S.whenHot?S.whenHot(e,()=>f(e)):f(e)};
const finite=Number.isFinite,PI=Math.PI,sgn=x=>x>0?1:x<0?-1:0,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lin=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
const mk=(p,c,t='div')=>{const e=D.createElement(t);if(c)e.className=c;p.appendChild(e);return e};
const tk=v=>String(+v.toPrecision(5)).replace('.',',').replace('-','−');
/* result line below a widget */
const line=host=>{const p=mk(host,'ph-out','p');p.setAttribute('aria-live','polite');return h=>{if(p._h!==h){p.innerHTML=h;p._h=h;S.typeset&&S.typeset(p)}}};
/* round axis range that contains the data */
const rng=(vals,inc=[0],pad=.06)=>{let a=Math.min(...inc),b=Math.max(...inc);for(const v of vals)if(finite(v)){if(v<a)a=v;if(v>b)b=v}if(b-a<1e-9){a-=1;b+=1}const st=L.nice?L.nice((b-a)/4):(b-a)/4;return {min:Math.floor((a-(a<0?pad*(b-a):0))/st+1e-9)*st,max:Math.ceil((b+pad*(b-a))/st-1e-9)*st,step:st,fmt:tk}};
const circle=(r,cx=0,cy=0,n=120)=>lin(0,2*PI,n+1).map(a=>[cx+r*Math.cos(a),cy+r*Math.sin(a)]);

/* ---------- nonlinearities: value (or value with memory) ---------- */
const NLF={sat:{n:'nasycení',f:x=>clamp(x,-1,1),t:'f(e)'},dz:{n:'necitlivost',f:x=>x>.5?x-.5:x<-.5?x+.5:0},relay:{n:'ideální relé',f:x=>sgn(x)},
 relay3:{n:'třístavové relé',f:x=>x>.5?1:x<-.5?-1:0},hyst:{n:'relé s hysterezí',m:(x,q)=>x>.5?1:x<-.5?-1:q,q0:-1},backlash:{n:'vůle v převodech',m:(x,q)=>clamp(q,x-.5,x+.5),q0:0},
 fric:{n:'suché a viskózní tření',f:x=>.6*sgn(x)+.4*x},gen:{n:'obecná funkce (odpor vzduchu e·|e|)',f:x=>.6*x*Math.abs(x)}};
const nlRun=(k,us)=>{const N=NLF[k];if(N.f)return us.map(N.f);let q=N.q0;for(const u of us)q=N.m(u,q);return us.map(u=>q=N.m(u,q))};
/* response to the samples us drawn over ts with vertical jumps: the switching instant is interpolated and gets both one-sided values */
const NLJ={relay:[0],fric:[0],relay3:[-.5,.5],hyst:[-.5,.5]};
const nlLine=(k,us,ts)=>{const N=NLF[k],J=NLJ[k]||[],h=1e-9;/* a sample exactly on the edge belongs to the side the input goes to (the last one to the side it came from) */us=us.map((u,i)=>J.some(c=>Math.abs(u-c)<h)?u+2*h*sgn((us[i+1]??us[i-1])-u):u);
 const y=nlRun(k,us),o=[];us.forEach((u,i)=>{const p=us[i-1];if(i&&y[i]!==y[i-1])for(const c of J)if((p<c)!==(u<c)){const t=ts[i-1]+(ts[i]-ts[i-1])*(c-p)/(u-p),d=u>p?h:-h;o.push([t,N.f?N.f(c-d):y[i-1]],[t,N.f?N.f(c+d):y[i]])}o.push([ts[i],y[i]])});return o};
/* small pictures of the characteristics for tables */
const NLP={sat:'M-36,16H-14L14,-16H36',dz:'M-36,18L-12,0H12L36,-18',relay:'M-36,15H0V-15H36',relay3:'M-36,15H-13V0H13V-15H36',hyst:'M-36,15H12V-15M36,-15H-12V15',backlash:'M-32,16H8L32,-16H-8Z',fric:'M-36,20L0,9V-9L36,-20',gen:'M-34,20C-16,18 -10,0 0,0S16,-18 34,-20'};
for(const c of D.querySelectorAll('[data-nl]')){const k=c.dataset.nl;c.innerHTML=`<svg viewBox="-44 -26 88 52" width="106" height="62" role="img" aria-label="Charakteristika: ${NLF[k].n}"><path d="M-42,0H42M0,24V-24" class="pl-zero"/><path d="${NLP[k]}" class="pl-s c1"/>${k==='hyst'?'<path d="M12,-4l-4,7h8zM-12,4l-4,-7h8z" class="ph-hd" style="fill:var(--c1)"/>':k==='backlash'?'<path d="M20,0l-7,2 6,6zM-20,0l7,-2 -6,-6z" class="ph-hd" style="fill:var(--c1)"/>':''}</svg>`}

/* ---------- 0: legend of the portraits ---------- */
hot('w-legenda',h=>S.phase(h,{f:(x,y)=>[y,x-x*x*x-.35*y],x:[-2,2],y:[-1.5,1.5],init:[[-1.6,1.1]],time:false,T:22,h:270,alt:null,legend:()=>[['c1','trajektorie (bod jde přetáhnout)'],['<svg viewBox="-10 -8 20 16" width="20" height="16" aria-hidden="true"><path d="M-9,3L7,-3" class="pl-s thin" style="stroke:var(--mut)"/><path d="M4,-7L10,-4L5,1Z" style="fill:var(--mut)"/></svg>','kam to stav táhne']]}));

/* ---------- 1: nonlinearities ---------- */
hot('w-nel',host=>{const box=mk(host),g=mk(host,'ph-grid'),a=mk(g),b=mk(g),out=line(host);const P=L.LP(a,{alt:'Statická převodní charakteristika'}),Q=L.LP(b,{alt:'Vstup a výstup v čase'}),lg=mk(b,'pl-leg ph-leg');lg.innerHTML='<span><i class="c4"></i>vstup e(t)</span><span><i class="c1"></i>výstup f(e)</span>';
 const v=S.ui.controls(box,[{id:'k',label:'nelinearita',value:'sat',options:Object.entries(NLF).map(([k,n])=>[k,n.n])},{id:'A',label:'amplituda vstupu \\(A\\)',min:.2,max:3,step:.1,value:.8,digits:2}],()=>draw());
 function draw(){const ts=lin(0,4*PI,601),e=ts.map(t=>v.A*Math.sin(t)),y=nlRun(v.k,e),m=Math.max(1.3,v.A*1.12),ym=Math.max(1.3,...y.map(Math.abs))*1.08;
  P.layout({x:{min:-m,max:m,label:'vstup e',fmt:tk},y:{min:-ym,max:ym,label:'výstup f(e)',fmt:tk},h:300,ml:58});P.begin();const N=NLF[v.k];if(N.f){const xs=lin(-m,m,500);P.path('ch',nlLine(v.k,xs,xs),'pl-s c1',{style:'stroke-opacity:.3'})}const w=e.slice(300);P.path('w',nlLine(v.k,w,w),'pl-s c1',{style:'stroke-width:3.4'});P.mark('p',e[375],y[375],'dot','c4',{size:8});P.end();
  const mm=Math.max(m,ym);Q.layout({x:{min:0,max:4*PI,label:'ωt',ticks:[0,PI,2*PI,3*PI,4*PI],fmt:x=>['0','π','2π','3π','4π'][Math.round(x/PI)]},y:{min:-mm,max:mm,label:'signál',fmt:tk},h:300,ml:58});Q.begin();Q.path('e',ts.map((t,i)=>[t,e[i]]),'pl-s c4');Q.path('y',nlLine(v.k,e,ts),'pl-s c1');Q.end();
  const mx=Math.max(...y.slice(300).map(Math.abs));out(`Amplituda vstupu ${nv(v.A,2)}, největší výstup ${nv(mx,2)}, poměr výstup / vstup ${nv(mx/v.A,2)}. U lineárního bloku by se poměr s <i>A</i> neměnil.`)}
 P.onResize=Q.onResize=draw;draw()});

/* ---------- 2: pendulum in three views ---------- */
const pend=(x,y,l=52)=>{const cx=120,cy=74,a=cx+l*Math.sin(x),b=cy+l*Math.cos(x);return `<path d="M96,${cy}H144" class="pl-ann" /><line x1="${cx}" y1="${cy}" x2="${a.toFixed(1)}" y2="${b.toFixed(1)}" class="pl-s c1"/><circle cx="${cx}" cy="${cy}" r="3.5" class="pl-mk dot"/><circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="9" class="pl-mk dot c1"/>`};
hot('w-stav',h=>S.phase(h,{f:(x,y,v)=>[y,-Math.sin(x)-v.b*y],x:[-7.4,7.4],y:[-3.2,3.2],xl:'x_1 [rad]',yl:'x_2 [rad/s]',init:[[-2,0]],T:24,sec:12,controls:[{id:'b',label:'tlumení \\(b\\)',min:0,max:1,step:.05,value:.2,digits:2}],
 pic:{vb:'0 0 240 142',title:'Skutečné kyvadlo',draw:(x,y)=>pend(x,y)},time:[{label:'x_1(t) [rad]',y:[{f:x=>x}]},{label:'x_2(t) [rad/s]',y:[{f:(x,y)=>y}]}]}));

/* ---------- 3: first order system – graph of f(x) ---------- */
hot('w-1d',host=>{const box=mk(host),g=mk(host,'ph-grid'),a=mk(g),b=mk(g),out=line(host);const P=L.LP(a,{alt:'Graf f(x) se šipkami na ose'}),Q=L.LP(b,{alt:'Časový průběh x(t)'});let x0=.3;
 const SY={ku:{t:'ẋ = x − x³ + u',f:(x,u)=>x-x*x*x+u,X:[-2,2],Y:[-1.6,1.6],T:10,u:[-.8,.8,0]},li:{t:'ẋ = −x + u (lineární)',f:(x,u)=>-x+u,X:[-2,2],Y:[-2.4,2.4],T:6,u:[-1,1,.5]},lo:{t:'ẋ = x(1 − x) − u (rybník: růst minus výlov)',f:(x,u)=>x*(1-x)-u,X:[-.4,1.6],Y:[-.6,.5],T:16,u:[0,.35,.1]}};
 let v=S.ui.controls(box,[{id:'s',label:'systém',value:'ku',options:Object.entries(SY).map(([k,s])=>[k,s.t])},{id:'u',label:'vstup \\(u\\)',min:-.8,max:.8,step:.05,value:0,digits:2}],(w,id)=>{v=w;if(id==='s'){const s=SY[v.s],r=box.querySelector('input[type=range]');r.min=s.u[0];r.max=s.u[1];r.value=s.u[2];x0=s.X[0]+(s.X[1]-s.X[0])*.58;r.dispatchEvent(new Event('input'))}draw()});
 function draw(){const s=SY[v.s],f=x=>s.f(x,v.u),xs=lin(s.X[0],s.X[1],400);P.layout({x:{min:s.X[0],max:s.X[1],label:'x',fmt:tk},y:{min:s.Y[0],max:s.Y[1],label:'f(x) = dx/dt',fmt:tk},h:300,ml:58});P.begin();
  P.path('f',xs.map(x=>[x,f(x)]),'pl-s c4');let d='';const n=Math.floor(P.pw/38);for(let i=0;i<n;i++){const x=P.ix(P.Lm+(i+.5)*P.pw/n),k=f(x);if(Math.abs(k)<.02)continue;const q=P.fx(x),y=P.fy(0),z=k>0?1:-1;d+=`M${q+8*z},${y}l${-11*z},-5.5v11z`}P.path('ar',null,'ph-hd',{d,style:'fill:var(--mut)',top:true});
  const eq=[];for(let i=1;i<xs.length;i++){const p=f(xs[i-1]),q=f(xs[i]);if(p===0||p*q<0){const x=xs[i-1]+(xs[i]-xs[i-1])*p/(p-q);eq.push([x,q<p])}}eq.forEach((e,i)=>P.mark('e'+i,e[0],0,e[1]?'dot':'o',e[1]?'c3':'c2',{size:e[1]?10:6}));
  P.line('v',x0,0,x0,f(x0),'pl-ann c1');P.mark('x',x0,0,'dot','lp-drag c1',{size:13,hit:true});P.end();
  const ts=[],T=s.T,N=600;let x=x0;for(let i=0;i<=N;i++){ts.push([i*T/N,x]);for(let k=0;k<4;k++){const h=T/N/4,a1=f(x),a2=f(x+h/2*a1),a3=f(x+h/2*a2),a4=f(x+h*a3);x+=h/6*(a1+2*a2+2*a3+a4);if(!(Math.abs(x)<20))x=NaN}}
  Q.layout({x:{min:0,max:T,label:'t [s]',fmt:tk},y:{min:s.X[0],max:s.X[1],label:'x(t)',fmt:tk},h:300,ml:58});Q.begin();eq.forEach((e,i)=>Q.hline('q'+i,e[0],'pl-ann '+(e[1]?'c3':'c2')));Q.path('x',ts,'pl-s c1',{style:'stroke-width:2.6'});Q.mark('x0',0,x0,'dot','c1',{size:9});Q.end();
  out(`Počet rovnovážných stavů ${nv(eq.length,0)}, z toho stabilních ${nv(eq.filter(e=>e[1]).length,0)}. V bodě \\(x\\) = ${nv(x0,2,{sign:true})} je rychlost změny ${nv(f(x0),2,{sign:true})}.`)}
 P.onDown=(q,e)=>{if(e.pointerType!=='mouse'&&Math.hypot(P.fx(x0)-q.px,P.fy(0)-q.py)>30)return false;P.onMove(q);return true};P.onMove=q=>{x0=clamp(q.x,P.x0,P.x1);draw()};P.onResize=Q.onResize=draw;draw()});

/* ---------- 3b: two nullclines, bifurcation ---------- */
hot('w-rov',h=>S.phase(h,{f:(x,y,v)=>[y,-2*y+v.a*x-x*x*x],x:[-2.2,2.2],y:[-2,2],init:[[.4,1.6],[-1.9,-.4]],T:10,nul:true,controls:[{id:'a',label:'parametr \\(a\\)',min:-1.5,max:2.5,step:.1,value:1.5,digits:2}],
 out:(r,v,o)=>`Rovnovážných stavů: ${nv(v.a>0?3:1,0)}. Krajní leží v \\(x_1\\) = ± ${v.a>0?nv(Math.sqrt(v.a),2):S.nvNone(4)}.`}));

/* ---------- 4: tangent ---------- */
/* tunnel diode: load line against the characteristic; the state remembers which branch it is on */
hot('w-dioda',host=>{const box=mk(host),bar=mk(host,'siso-btns'),g=mk(host,'ph-grid'),a=mk(g),b=mk(g),out=line(host);bar.style.margin='2px 0 8px';
 const H=u=>((31.25*u-37.5)*u+11.55)*u,F=u=>u+H(u)/* supply voltage that holds the diode at u, R = 1 kΩ */,U1=.238,U2=.562;let u=.1;
 const roots=U=>{const R=[];let p=-.001,q=F(p)-U;for(let i=1;i<=1300;i++){const x=i/1000,y=F(x)-U;if(q<0!==y<0)R.push(p+(x-p)*q/(q-y));p=x;q=y}return R};
 /* the voltage moves monotonically to the next equilibrium in the direction of the current surplus */
 const settle=U=>{const R=roots(U),up=F(u)<U;u=up?R.filter(r=>r>=u-1e-6)[0]:R.filter(r=>r<=u+1e-6).pop();if(u==null)u=up?R[R.length-1]:R[0]};
 const v=S.ui.controls(box,[{id:'U',label:'napětí zdroje \\(U\\)',min:.5,max:1.55,step:.01,value:1,unit:'V',digits:3}],()=>{settle(v.U);draw()});
 for(const [t,U] of [['krátký impulz nahoru',1.5],['krátký impulz dolů',.55]]){const k=mk(bar,'','button');k.type='button';k.textContent=t;k.onclick=()=>{settle(U);settle(v.U);draw()}}
 const br=(lo,hi)=>lin(lo,hi,80).map(x=>[F(x),x]),hs=innerWidth>779?330:270;
 function draw(){const R=roots(v.U),mk3=R.map(r=>[r,H(r),r>U1&&r<U2]);
  S.plot(a,{h:hs,left:46,x:{label:'napětí na diodě [V]',min:0,max:1},y:{label:'proud [mA]',min:0,max:1.6},series:[{data:lin(0,.86,200).map(x=>[x,H(x)]),c:1,label:'tunelová dioda'},{data:[[0,v.U],[1,v.U-1]],c:4,label:'zdroj s odporem 1 kΩ'}],marks:[...mk3.map(m=>({x:m[0],y:m[1],shape:m[2]?'o':'dot',c:m[2]?2:3,size:m[2]?6:7})),{x:u,y:H(u),shape:'o',c:1,size:11}],legend:true});
  S.plot(b,{h:hs,left:46,x:{label:'napětí zdroje U [V]',min:.5,max:1.55},y:{label:'napětí na diodě [V]',min:0,max:1},series:[{data:br(.03,U1),c:3,label:'stabilní'},{data:br(U1,U2),c:2,dash:'dash',label:'nestabilní'},{data:br(U2,.86),c:3}],marks:[{x:v.U,y:u,shape:'o',c:1,size:11}],legend:true});
  out(`Rovnovážných stavů: ${nv(R.length,0,{w:1})}. Napětí na diodě ${nv(u,2,{w:4})} V. Stav obvodu: ${vd(R.length>1?true:null,(R.length>1?'zapamatovaná ':'vynucená ')+(u<.4?'nula':'jednička'))}`)}
 settle(v.U);draw()});

hot('w-tecna',host=>{const box=mk(host),c=mk(host),out=line(host);const v=S.ui.controls(box,[{id:'h',label:'pracovní bod \\(h_0\\)',min:.1,max:4,step:.1,value:1,unit:'m',digits:2}],()=>draw());
 function draw(){const h=v.h,k=.5/Math.sqrt(h),q=Math.sqrt(h);S.plot(c,{h:270,x:{label:'hladina h [m]',min:0,max:5},y:{label:'odtok q [l/s]',min:0,max:3},series:[{data:lin(0,5,300).map(x=>[x,Math.sqrt(x)]),c:1,label:'skutečný odtok √h'},{data:[[0,q-k*h],[5,q+k*(5-h)]],c:4,dash:'dash',label:'tečna = lineární náhrada'}],marks:[{x:h,y:q,shape:'dot',c:4,size:8}],legend:true});
  const e=1.0,re=Math.sqrt(h+e),le=q+k*e;out(`Sklon tečny ${nv(k,2)} (l/s)/m. O metr výš vyjde podle tečny ${nv(le,2)} l/s, ve skutečnosti ${nv(re,2)} l/s.`)}draw()});

/* ---------- 4b: pendulum against its linearization ---------- */
hot('w-linz',h=>S.phase(h,{f:(x,y)=>[y,-Math.sin(x)-.1*y],alt:{f:(x,y)=>[y,-x-.1*y],label:'linearizace v (0; 0)'},x:[-4.2,4.2],y:[-3,3],xl:'x_1 [rad]',yl:'x_2 [rad/s]',init:[[1.2,0]],T:16}));

/* ---------- 5: eigenvalues ---------- */
hot('w-typy',host=>{const bar=mk(host,'siso-btns');bar.style.marginBottom='8px';let r=[[-.4,1.5],[-.4,-1.5]],drag=-1;
 const PRE=[['stabilní ohnisko',[[-.4,1.5],[-.4,-1.5]]],['stabilní uzel',[[-.6,0],[-1.8,0]]],['střed',[[0,1.4],[0,-1.4]]],['sedlo',[[1,0],[-1.3,0]]],['nestabilní ohnisko',[[.25,1.5],[.25,-1.5]],[-.3,.3]],['nestabilní uzel',[[.5,0],[1.5,0]],[-.3,-.1]]];
 for(const [n,q,i=[-1.6,1.8]] of PRE){const b=mk(bar,'','button');b.type='button';b.textContent=n;b.onclick=()=>{r=q.map(z=>[...z]);upd({init:[i],...span(i)})}}
 const tr=()=>r[0][0]+r[1][0],dt=()=>r[0][1]?r[0][0]**2+r[0][1]**2:r[0][0]*r[1][0];
 const F=(x,y)=>[y,-dt()*x+tr()*y];
 /* shown time: 12 s, or until the state leaves the window for good, so the time never runs on without the moving point */
 const span=i=>{const q=PH.run(F,i[0],i[1],{T:12,X:[-3,3],Y:[-3,3]});let k=q.t.length-1;const far=j=>Math.max(Math.abs(q.x[j]),Math.abs(q.y[j]))>3;if(!far(k))return {T:12,sec:8};while(k>0&&far(k))k--;const T=clamp(Math.floor(q.t[k]*20)/20,.1,12);return {T,sec:Math.max(3,T/1.5)}};
 let T0=12;const fit=()=>{const o=span(A.inits[0]);if(o.T!==T0)set(o)},set=o=>{if(o.T)T0=o.T;A.set(o)};
 const w=mk(host),A=S.phase(w,{f:F,x:[-3,3],y:[-3,3],init:[[-1.6,1.8]],T:12,time:[{label:'x_1(t)',y:[{f:x=>x}],lim:[-12,12]}]});
 const e=D.createElement('div');A.right.prepend(e);const P=L.LP(e,{alt:'Rovina vlastních čísel'}),out=line(host);
 const name=()=>{const t=tr(),d=dt(),z=1e-3;if(d<-z)return ['sedlo',false];if(Math.abs(d)<=z)return ['neizolované stavy',null];const s=Math.abs(t)<z?0:t<0?1:-1;if(r[0][1])return s===0?['střed',null]:s>0?['stabilní ohnisko',true]:['nestabilní ohnisko',false];return s>0?['stabilní uzel',true]:['nestabilní uzel',false]};
 function pl(){P.layout({x:{min:-2.6,max:2.6,label:'Re vlastních čísel (křížky jde přetáhnout)',fmt:tk},y:{min:-2.2,max:2.2,label:'Im',fmt:tk},h:230,shade:{x0:-9,x1:0},ml:58});P.begin();r.forEach((q,i)=>P.mark('r'+i,q[0],q[1],'x','lp-drag '+(q[0]<-1e-3?'c3':q[0]>1e-3?'c2':'c4'),{size:7,hit:true}));P.end()}
 /* a new system starts paused from t = 0, like after any control */
 function upd(o={}){pl();set(o);const [n,s]=name();out(`Vlastní čísla ${r[0][1]?nv(r[0][0],2,{sign:true})+' ± j ·'+nv(Math.abs(r[0][1]),2):nv(r[0][0],2,{sign:true})+' a '+nv(r[1][0],2,{sign:true})}, stopa ${nv(tr(),2,{sign:true})}, determinant ${nv(dt(),2,{sign:true})}: ${vd(s,n)}`)}
 const snap=x=>Math.abs(x)<.06?0:x;
 P.onDown=q=>{let b=-1,m=30;r.forEach((z,i)=>{const d=Math.hypot(P.fx(z[0])-q.px,P.fy(z[1])-q.py);if(d<m){m=d;b=i}});if(b<0)return false;drag=b;return true};
 P.onMove=q=>{if(drag<0)return;const x=snap(clamp(q.x,-2.4,2.4)),y=Math.abs(q.y)<.14?0:clamp(q.y,-2,2),o=1-drag;if(y){r[drag]=[x,y];r[o]=[x,-y]}else{if(r[drag][1])r[o]=[r[o][0],0];r[drag]=[x,0]}upd()};P.onUp=()=>{drag=-1;fit()};P.onResize=pl;for(const e of ['pointerup','click'])A.plane.svg.addEventListener(e,fit);upd()});

/* ---------- 5b: separatrices of the pendulum ---------- */
hot('w-separatrisa',h=>{const f=(x,y)=>[y,-Math.sin(x)-.25*y],l=-.125-Math.sqrt(.125*.125+1),o={X:[-7.4,7.4],Y:[-3.4,3.4],T:14,back:true,far:.8};
 const man=c=>{const e=1e-3,a=PH.run(f,c-e,-l*e,o),b=PH.run(f,c+e,l*e,o);return [...a.x.map((x,i)=>[x,a.y[i]]).reverse(),...b.x.map((x,i)=>[x,b.y[i]])]};const R=man(PI),Q=man(-PI);
 S.phase(h,{f,x:[-7.4,7.4],y:[-3.4,3.4],xl:'x_1 [rad]',yl:'x_2 [rad/s]',init:[[-3.4,1.9]],T:26,curves:()=>[{pts:R,c:2,leg:'separatrisa (trajektorie do sedla)'},{pts:Q,c:2}],regions:()=>[{pts:[...R,...[...Q].reverse()],c:'c3'}]})});

/* ---------- 6: isoclines step by step ---------- */
hot('w-izo',h=>{const SY={os:{t:'tlumený oscilátor: ẋ₂ = −x₁ − x₂',f:(x,y)=>[y,-x-y]},uz:{t:'přetlumený: ẋ₂ = −2x₁ − 3x₂',f:(x,y)=>[y,-2*x-3*y],K:[-1,-2]},se:{t:'sedlo: ẋ₂ = x₁ − 0,5x₂',f:(x,y)=>[y,x-.5*y],K:[(-.5+Math.sqrt(4.25))/2,(-.5-Math.sqrt(4.25))/2]},ab:{t:'absolutní hodnota: ẋ₂ = −|x₁| − x₂',f:(x,y)=>[y,-Math.abs(x)-y]},ky:{t:'kyvadlo: ẋ₂ = −2 sin 2x₁ − 0,5x₂',f:(x,y)=>[y,-2*Math.sin(2*x)-.5*y]}};
 const KS=[0,Infinity,1,-1,2,-2,.5,-.5,4,-4,.25,-.25,-3,-1.5];
 S.phase(h,{f:(x,y,v)=>SY[v.s].f(x,y),x:[-3,3],y:[-3,3],init:[[2,1.5]],T:14,stream:v=>v.g,iso:v=>KS.slice(0,Math.round(v.n)),
  controls:[{id:'s',label:'systém',value:'os',options:Object.entries(SY).map(([k,s])=>[k,s.t])},{id:'n',label:'počet izoklin',min:1,max:14,step:1,value:6,int:true},{id:'g',label:'ukázat všechny trajektorie šedě',type:'check',value:false},{id:'k',label:'přímé trajektorie (K = κ)',type:'check',value:false}],
  curves:v=>v.k&&SY[v.s].K?SY[v.s].K.map((k,i)=>({pts:[[-9,-9*k],[9,9*k]],c:4,w:3.4,leg:i?null:'přímá trajektorie K = κ'})):[],
  out:(r,v)=>`Naposledy přidaná izoklina má sklon \\(\\kappa\\) = ${KS[Math.round(v.n)-1]===Infinity?'<b class="nv" style="min-width:5ch;text-align:center">∞</b>':nv(KS[Math.round(v.n)-1],2,{sign:true,w:5})}. Reálných řešení \\(K=\\kappa\\): ${nv((SY[v.s].K||[]).length,0)}.`})});

/* ---------- 6b: loop with saturation in three bands ---------- */
hot('w-pasma',h=>{const sat=(e,v)=>v.M*clamp(e/v.e,-1,1);S.phase(h,{f:(e,w,v)=>[w,-sat(e,v)-w],x:[-4,4],y:[-3,3],xl:'e',yl:'ω',init:[[3.4,0]],T:14,controls:[{id:'M',label:'omezení \\(M\\)',min:.5,max:2.5,step:.1,value:1.5,digits:2},{id:'e',label:'mez lineárního pásma \\(e_1\\)',min:.2,max:2.5,step:.1,value:.6,digits:2},{id:'i',label:'ukázat izokliny',type:'check',value:false}],
 stream:v=>!v.i,iso:v=>v.i?[0,-.5,-2,-4,1,3]:[],regions:v=>[{f:e=>Math.abs(e)>v.e,c:'c4',a:.1}],curves:v=>[{pts:[[v.e,-9],[v.e,9]],c:4,dash:true,thin:true},{pts:[[-v.e,-9],[-v.e,9]],c:4,dash:true,thin:true},{pts:[[v.e,-v.M],[9,-v.M]],c:2,dash:true,leg:'největší rychlost ω = ∓M'},{pts:[[-9,v.M],[-v.e,v.M]],c:2,dash:true}],legend:()=>[['<svg viewBox="0 0 20 14" width="20" height="14" aria-hidden="true"><rect width="20" height="14" style="fill:var(--c4);fill-opacity:.25"/></svg>','pásmo nasycení']],
 time:[{label:'e(t), ω(t)',y:[{f:e=>e},{f:(e,w)=>w,c:6,dash:true}]},{label:'f(e)',y:[{f:(e,w,v)=>sat(e,v),c:4}]}],out:()=>'V horním grafu plně odchylka <i>e</i>, čárkovaně rychlost ω. Dole akční zásah: dokud je na mezi, regulátor nemůže přidat.'})});

/* ---------- 6c: equal time marks ---------- */
hot('w-cas',h=>S.phase(h,{f:(x,y)=>[y,-x-.4*y],x:[-3,3],y:[-3,3],init:[[-2.5,.6]],T:9,dots:v=>v.d,controls:[{id:'d',label:'tečka každých',min:.1,max:1,step:.1,value:.4,unit:'s',digits:2}],stream:36,
 out:r=>{const q=r[0];let i=1;while(i<q.y.length&&q.y[i]*q.y[0]>0)i++;const ok=i<q.y.length;let s=0;for(let k=1;k<i;k++)s+=(q.x[k]-q.x[k-1])/((q.y[k]+q.y[k-1])/2);return `Do prvního průsečíku s vodorovnou osou: z časového průběhu ${ok?nv(q.t[i],2):S.nvNone(4)} s, součtem \\(\\Delta x_1/\\bar x_2\\) ${ok?nv(s,2):S.nvNone(4)} s.`}}));

/* ---------- 7: limit cycles ---------- */
const tail=(f,x,y,T,back,X)=>{const r=PH.run(f,x,y,{T,X,Y:X,back,dt:.01}),n=r.t.length,te=r.t[n-1];let i=n-1;const out=[];while(i>0&&te-r.t[i]<9)out.push([r.x[i],r.y[i--]]);return out};
hot('w-mc',h=>{const vdp=(x,y)=>[y,(1-x*x)*y-x],rv=(x,y)=>[-y,-((1-x*x)*y-x)],po=g=>(x,y)=>{const k=g(x*x+y*y);return [y+x*k,-x+y*k]};
 const SY={s:{t:'stabilní',f:vdp,i:[[.3,.1],[-3,3]],c:tail(vdp,1,1,40,false,[-4,4]),T:22},n:{t:'nestabilní',f:(x,y)=>[y,-(1-x*x)*y-x],i:[[1,1],[-2.2,2.6]],T:12},p:{t:'polostabilní',f:po(r=>-.35*(r/2-1)**2),i:[[2.4,1.2],[-.9,.9]],c:circle(Math.SQRT2),T:26},c:{t:'střed (pro srovnání)',f:(x,y)=>[y,-x],i:[[1,0],[-2.4,0]],T:20}};
 SY.n.c=tail((x,y)=>{const a=SY.n.f(x,y);return [-a[0],-a[1]]},1,1,40,false,[-4,4]);
 S.phase(h,{f:(x,y,v)=>SY[v.s].f(x,y),x:[-3.4,3.4],y:[-3.6,3.6],init:SY.s.i,T:v=>SY[v.s].T,controls:[{id:'s',label:'typ',value:'s',options:Object.entries(SY).map(([k,s])=>[k,s.t])}],onControl:v=>({init:SY[v.s].i}),
  curves:v=>SY[v.s].c?[{pts:SY[v.s].c,c:2,w:3.4,dash:v.s!=='s',leg:'mezní cyklus'}]:[],time:[{label:'x_1(t)',y:[{f:x=>x}],lim:[-6,6]},{label:'x_2(t)',y:[{f:(x,y)=>y}],lim:[-6,6]}]})});

/* ---------- 7b: divergence ---------- */
const chip=(c,o=.28)=>`<svg viewBox="0 0 20 14" width="20" height="14" aria-hidden="true"><rect width="20" height="14" style="fill:var(--${c});fill-opacity:${o}"/></svg>`;
hot('w-bend',h=>{const SY={v:{t:'ẋ₁ = x₂, ẋ₂ = (1 − x₁²)x₂ − x₁',f:(x,y)=>[y,(1-x*x)*y-x],d:x=>1-x*x,i:[[.4,.2]],r:'divergence mění znaménko, Bendixson nic neříká',ok:null},c:{t:'ẋ₁ = sin x₂, ẋ₂ = cos x₁ − 3x₂',f:(x,y)=>[Math.sin(y),Math.cos(x)-3*y],d:()=>-3,i:[[-2.6,2.6]],r:'divergence je všude záporná, cyklus neexistuje',ok:true},k:{t:'ẋ₁ = x₂ + x₁³ − x₁, ẋ₂ = x₂³ − x₁',f:(x,y)=>[y+x*x*x-x,y*y*y-x],d:(x,y)=>3*x*x+3*y*y-1,i:[[.35,.2]],r:'uvnitř zelené oblasti celý cyklus ležet nemůže',ok:null}};
 S.phase(h,{f:(x,y,v)=>SY[v.s].f(x,y),x:v=>v.s==='k'?[-1.6,1.6]:[-3.2,3.2],y:v=>v.s==='k'?[-1.4,1.4]:[-3.2,3.2],init:SY.v.i,T:20,controls:[{id:'s',label:'systém',value:'v',options:Object.entries(SY).map(([k,s])=>[k,s.t])}],onControl:v=>({init:SY[v.s].i}),
  regions:v=>[{f:(x,y)=>SY[v.s].d(x,y)<0,c:'c3',a:.13},{f:(x,y)=>SY[v.s].d(x,y)>0,c:'c2',a:.13}],legend:()=>[[chip('c3'),'divergence záporná (stlačuje se)'],[chip('c2'),'divergence kladná (rozpíná se)']],time:[{label:'x_1(t)',y:[{f:x=>x}],lim:[-5,5]},{label:'x_2(t)',y:[{f:(x,y)=>y}],lim:[-5,5]}],
  out:(r,v)=>`Závěr: ${vd(SY[v.s].ok,SY[v.s].r)}`})});

/* arrows of the field along a closed curve; good(dot product with the outward normal) decides the colour */
function rim(P,key,f,r,cx,cy,n,cls){let a='',b='';for(let i=0;i<n;i++){const t=2*PI*(i+.5)/n,x=cx+r*Math.cos(t),y=cy+r*Math.sin(t),q=f(x,y),u=q[0]*(P.fx(1)-P.fx(0)),w=q[1]*(P.fy(1)-P.fy(0)),m=Math.hypot(u,w)||1,c=u/m,s=w/m,px=P.fx(x),py=P.fy(y),l=17;const d=`M${px.toFixed(1)},${py.toFixed(1)}l${(l*c).toFixed(1)},${(l*s).toFixed(1)}M${(px+(l+4)*c).toFixed(1)},${(py+(l+4)*s).toFixed(1)}l${(-8*c-4*s).toFixed(1)},${(-8*s+4*c).toFixed(1)}M${(px+(l+4)*c).toFixed(1)},${(py+(l+4)*s).toFixed(1)}l${(-8*c+4*s).toFixed(1)},${(-8*s-4*c).toFixed(1)}`;if(cls(q[0]*Math.cos(t)+q[1]*Math.sin(t)))a+=d;else b+=d}
 P.path(key+'a',null,'pl-s c3',{d:a,style:'stroke-width:2.2',top:true});P.path(key+'b',null,'pl-s c2',{d:b,style:'stroke-width:2.2',top:true});return !b}
/* ---------- 7c: Poincaré–Bendixson ring ---------- */
hot('w-pb',h=>{const f=(x,y)=>{const k=1-x*x-2*y*y;return [y+x*k,-x+y*k]};let ok=[false,false];S.phase(h,{f,x:[-1.9,1.9],y:[-1.7,1.7],equal:true,init:[[1.6,1.2]],T:16,controls:[{id:'a',label:'vnitřní poloměr',min:.2,max:1,step:.05,value:.4,digits:2},{id:'b',label:'vnější poloměr',min:.6,max:1.6,step:.05,value:1.3,digits:2}],
  curves:v=>[{pts:circle(v.a),c:4},{pts:circle(Math.max(v.b,v.a+.05)),c:4,leg:'hranice mezikruží'}],stream:40,layer:(P,v)=>{ok=[rim(P,'i',f,v.a,0,0,16,d=>d>0),rim(P,'o',f,Math.max(v.b,v.a+.05),0,0,24,d=>d<0)]},legend:()=>[['c3','šipka míří do mezikruží'],['c2','šipka míří ven']],
  out:()=>`Vnitřní hranice: ${vd(ok[0],ok[0]?'všechny dovnitř':'některé ven')}, vnější: ${vd(ok[1],ok[1]?'všechny dovnitř':'některé ven')}. Závěr: ${vd(ok[0]&&ok[1]?true:null,ok[0]&&ok[1]?'cyklus v mezikruží je':'věta neplatí')}`})});

/* ---------- 7d: index of a curve ---------- */
hot('w-index',host=>{const box=mk(host),g=mk(host,'ph-grid'),a=mk(g),b=mk(g);const Q=L.LP(mk(b),{alt:'Úhel šipky podél kružnice'}),out=line(host);const SY={k:{t:'kyvadlo: středy a sedla',f:(x,y)=>[y,-Math.sin(x)]},b:{t:'dvě ohniska a sedlo',f:(x,y)=>[y,x-x*x*x/4-.3*y]}};
 const f=(x,y,v)=>SY[v.s].f(x,y);const A=S.phase(a,{f,x:[-5,5],y:[-4,4],equal:true,init:[[0,0]],run:false,time:false,h:360,ml:58,ctlHost:box,controls:[{id:'s',label:'systém',value:'k',options:Object.entries(SY).map(([k,s])=>[k,s.t])},{id:'r',label:'poloměr kružnice',min:.5,max:3.8,step:.1,value:1.5,digits:2}],
  layer:(P,v,I)=>{P.path('ci',circle(v.r,I[0][0],I[0][1]),'pl-s c1',{style:'stroke-width:2.6'});rim(P,'w',(x,y)=>f(x,y,v),v.r,I[0][0],I[0][1],20,()=>true)},out:(r,v,o)=>{ang(v,o.inits[0]);return ''}});
 function ang(v,c){const pts=[];let p=null,s=0,bad=false;for(let i=0;i<=720;i++){const t=2*PI*i/720,q=f(c[0]+v.r*Math.cos(t),c[1]+v.r*Math.sin(t),v),a0=Math.atan2(q[1],q[0]);if(Math.hypot(...q)<.02)bad=true;if(p===null)s=a0;else{let d=a0-p;d-=2*PI*Math.round(d/2/PI);s+=d}p=a0;pts.push([t*180/PI,s*180/PI])}const st=pts[0][1],y=pts.map(q=>[q[0],q[1]-st]),n=Math.round(y[720][1]/360);
  Q.layout({x:{min:0,max:360,ticks:[0,90,180,270,360],label:'poloha na kružnici [°]',fmt:tk},y:{min:-540,max:540,ticks:[-360,-180,0,180,360],label:'otočení šipky [°]',fmt:tk},h:360,ml:58});Q.begin();Q.hline('p',360,'pl-ann c3');Q.hline('m',-360,'pl-ann c2');Q.path('a',y,'pl-s c1');Q.mark('e',360,y[720][1],'dot','c4',{size:9});Q.end();
  out(`Šipka se otočí o ${nv(n*360,0,{sign:true,w:4})}°, index kružnice je ${nv(n,0,{sign:true,w:2})}. Mohla by být mezním cyklem? ${vd(bad?null:n===1?null:false,bad?'prochází rovnováhou':n===1?'nelze vyloučit':'nemůže')}`)}
 Q.onResize=()=>A.redraw()});

/* ---------- 8: describing function ---------- */
/* first harmonic of the output for e = A sin α: [a1, b1] */
/* equivalent transfer [real, imaginary] of the unit nonlinearities (limits 0.5, saturation at 1) in closed form, checked against the Fourier integral */
const satN=r=>r>=1?1:2/PI*(Math.asin(r)+r*Math.sqrt(1-r*r));
const EKV={relay:A=>[4/PI/A,0],relay3:A=>A>.5?[4/PI/A*Math.sqrt(1-.25/A/A),0]:[0,0],hyst:A=>A>.5?[4/PI/A*Math.sqrt(1-.25/A/A),-2/PI/A/A]:[0,0],sat:A=>[satN(1/A),0],dz:A=>[1-satN(.5/A),0],
 backlash:A=>{if(A<=.5)return [0,0];const r=.5/A;return [(PI/2+Math.asin(1-2*r)+2*(1-2*r)*Math.sqrt(r*(1-r)))/PI,-4/PI*r*(1-r)]}};
const EKN={relay:()=>'Výstup je pořád ±1: pro \\(A \\to 0\\) roste \\(N_e\\) nade všechny meze.',relay3:A=>A>.5?'\\(A\\) je nad mezí 0,5: relé přepíná.':'\\(A\\) je pod mezí 0,5: relé se vůbec nesepne.',
 hyst:A=>A>.5?'\\(A\\) je nad mezí 0,5: relé přepíná.':'\\(A\\) je pod mezí 0,5: relé se nepřepne.',sat:A=>A>1?'\\(A\\) je za mezí 1: výstup se ořezává.':'\\(A\\) je do meze 1: výstup = vstup.',
 dz:A=>A>.5?'\\(A\\) je nad mezí 0,5: projde jen zbytek.':'\\(A\\) je pod mezí 0,5: neprojde nic.',backlash:A=>A>.5?'\\(A\\) je nad vůlí 0,5: výstup se zpožďuje.':'\\(A\\) je pod vůlí 0,5: výstup se nepohne.'};
hot('w-ekv',host=>{const box=mk(host),g=mk(host,'ph-grid'),a=mk(g),b=mk(g),out=line(host);const Q=L.LP(a,{alt:'Vstup, výstup a první harmonická'}),lg=mk(a,'pl-leg ph-leg');lg.innerHTML='<span><i class="c6 dash"></i>vstup e</span><span><i class="c1"></i>výstup</span><span><i class="c4"></i>první harmonická výstupu</span>';const P=L.LP(b,{alt:'Velikost ekvivalentního přenosu podle amplitudy'}),note=line(host);
 const v=S.ui.controls(box,[{id:'k',label:'nelinearita',value:'relay',options:['relay','relay3','hyst','sat','dz','backlash'].map(k=>[k,NLF[k].n])},{id:'A',label:'amplituda vstupu \\(A\\)',min:.2,max:4,step:.1,value:1.5,digits:2}],()=>draw());
 function draw(){const ts=lin(0,4*PI,721),e=ts.map(t=>v.A*Math.sin(t)),y=nlRun(v.k,e),[p,q]=EKV[v.k](v.A).map(x=>x*v.A),h=ts.map(t=>p*Math.sin(t)+q*Math.cos(t)),m=Math.max(1.45,v.A,...y.map(Math.abs))*1.08;
  Q.layout({x:{min:0,max:4*PI,label:'ωt',ticks:[0,PI,2*PI,3*PI,4*PI],fmt:x=>['0','π','2π','3π','4π'][Math.round(x/PI)]},y:{min:-m,max:m,label:'signál',fmt:tk},h:300,ml:58});Q.begin();Q.path('e',ts.map((t,i)=>[t,e[i]]),'pl-s c6 dash thin');Q.path('y',ts.map((t,i)=>[t,y[i]]),'pl-s c1');Q.path('h',ts.map((t,i)=>[t,h[i]]),'pl-s c4',{style:'stroke-width:2.6'});Q.end();
  /* the curve is sampled densely just above the limit; the axis grows with the point so that it never leaves the curve */
  const lim={relay:.02,sat:0,hyst:.5+1e-9}[v.k]??.5,C=lin(0,1,200).map(s=>{const A=Math.max(1e-3,lim+(4-lim)*s*s);return [A,Math.hypot(...EKV[v.k](A))]}),N=Math.hypot(p,q)/v.A,ym=Math.max({relay:3,hyst:2.8}[v.k]||1.4,N*1.15);
  P.layout({x:{min:0,max:4,label:'amplituda A',fmt:tk},y:{min:0,max:ym,label:'|N_e(A)|',fmt:tk},h:300,ml:58});P.begin();P.path('n',lim>=.5&&v.k!=='hyst'?[[0,0],...C]:C,'pl-s c1');if(v.k==='hyst'){P.path('n0',[[0,0],[.5,0]],'pl-s c1');P.line('nj',.5,0,.5,8/PI,'pl-ann c1')}P.vline('v',v.A,'pl-ann');P.mark('p',v.A,N,'dot','c4',{size:9});P.end();
  out(`Amplituda první harmonické ${nv(Math.hypot(p,q),2)}, \\(|N_e(A)|\\) = ${nv(N,2)}, fáze ${nv(N>1e-6?Math.atan2(q,p)*180/PI:0,0,{sign:true,w:3})}°.`);note(EKN[v.k](v.A))}
 P.onResize=Q.onResize=draw;draw()});

/* ---------- 9: harmonic balance and simulation ---------- */
hot('w-har',host=>{const box=mk(host),g=mk(host,'ph-grid'),a=mk(g),b=mk(g,'ph-r'),out=line(host);const P=L.LP(a,{alt:'Frekvenční charakteristika a křivka −1/Ne(A)'}),lg=mk(a,'pl-leg ph-leg');lg.innerHTML='<span><i class="c1"></i>F(jω)</span><span><i class="c4"></i><b style="font-weight:inherit">−1/N<sub>e</sub>(A)</b></span><span><i class="c2"></i>průsečík = mezní cyklus</span>';
 const Q=L.LP(mk(b),{alt:'Simulace odchylky'}),R=L.LP(mk(b),{alt:'Výstup nelinearity'});
 /* plants as a chain of first-order blocks: time constant, 0 = integrator */
 const PL={a:{t:'K/(p+1)³',T:[1,1,1],K:2},b:{t:'K/(p(p+1)(0,5p+1))',T:[0,1,.5],K:2},c:{t:'K/((p+1)(0,5p+1)(0,2p+1))',T:[1,.5,.2],K:6},d:{t:'K/(p+1)²  – jen 2. řád',T:[1,1],K:2}};
 const v=S.ui.controls(box,[{id:'n',label:'nelinearita',value:'relay',options:[['relay','ideální relé'],['relay3','třístavové relé'],['hyst','relé s hysterezí']]},{id:'p',label:'soustava \\(F(p)\\)',value:'a',options:Object.entries(PL).map(([k,p])=>[k,p.t])},{id:'M',label:'výška relé \\(M\\)',min:.5,max:3,step:.1,value:1,digits:2},{id:'K',label:'zesílení soustavy \\(K\\)',min:.5,max:8,step:.1,value:3,digits:2},{id:'a',label:'necitlivost / hystereze \\(a\\)',min:.05,max:1.2,step:.05,value:.2,digits:2,when:v=>v.n!=='relay'},{id:'y',label:'počáteční výchylka',min:.02,max:3,step:.05,value:1,digits:2}],()=>draw());
 const Fw=(w)=>{let r=v.K,f=0;for(const T of PL[v.p].T){if(T){r/=Math.hypot(1,w*T);f-=Math.atan(w*T)}else{r/=w;f-=PI/2}}return [r*Math.cos(f),r*Math.sin(f)]};
 const inv=A=>{const k=PI/(4*v.M);if(v.n==='relay')return [-k*A,0];if(A<=v.a)return null;const s=Math.sqrt(A*A-v.a*v.a);return v.n==='hyst'?[-k*s,-k*v.a]:[-k*A*A/s,0]};
 function solve(){const im=v.n==='hyst'?-PI*v.a/(4*v.M):0,ws=L.logs(.05,40,1600),S2=[];let p=Fw(ws[0])[1]-im;for(let i=1;i<ws.length;i++){const F=Fw(ws[i]),c=F[1]-im;if(p*c<0&&F[0]<0){let lo=ws[i-1],hi=ws[i];for(let k=0;k<40;k++){const m=(lo+hi)/2,q=Fw(m)[1]-im;if(q*p>0)lo=m;else hi=m}const w=(lo+hi)/2,X=-Fw(w)[0],k=PI/(4*v.M);
   if(v.n==='relay')S2.push({w,A:X/k,s:true});else if(v.n==='hyst')S2.push({w,A:Math.hypot(X/k,v.a),s:true});else{const q=X/k,d=q*q-4*v.a*v.a;if(d>0){const r=Math.sqrt(d);S2.push({w,A:Math.sqrt(q*(q-r)/2),s:false},{w,A:Math.sqrt(q*(q+r)/2),s:true})}}}p=c}return S2}
 function sim(T){const TT=PL[v.p].T,n=TT.length,dt=T/9000,x=TT.map(q=>q===0?0:-v.y);/* the last block is the output */if(TT[0]===0)x.fill(-v.y);let q=v.y>0?1:-1;const e=[],u=[];for(let k=0;k<=9000;k++){const er=-x[n-1];const s=v.n==='relay'?sgn(er):v.n==='relay3'?(er>v.a?1:er<-v.a?-1:0):(q=er>v.a?1:er<-v.a?-1:q);if(k%6===0){e.push([k*dt,er]);u.push([k*dt,s*v.M])}let inp=v.K*s*v.M;for(let i=0;i<n;i++){const o=x[i];x[i]+=dt*(TT[i]?(inp-o)/TT[i]:inp);inp=o}}return [e,u]}
 function draw(){const Sx=solve(),st=Sx.find(s=>s.s);const T=st?Math.max(10,Math.min(60,9*2*PI/st.w)):14,[e,u]=sim(T);
  const X=Math.max(.35,...Sx.map(s=>-Fw(s.w)[0]*2.1),v.n==='hyst'?PI*v.a/(4*v.M)*2.2:0,v.n==='relay3'?PI*v.a/(2*v.M)*1.6:0,PL[v.p].T[0]?v.K*.16:.6);
  P.layout({x:{min:-X,max:X*.45,label:'Re',fmt:tk},y:{min:-X*.75,max:X*.45,label:'Im',fmt:tk},equal:true,h:400,ml:58});P.begin();const ws=L.logs(.03,60,900);P.path('F',ws.map(Fw),'pl-s c1');
  const wa=ws.find(w=>Math.hypot(...Fw(w))<X*.9)||1;const p1=Fw(wa),p2=Fw(wa*1.04),an=Math.atan2(P.fy(p2[1])-P.fy(p1[1]),P.fx(p2[0])-P.fx(p1[0]));P.path('Fa',null,'ph-hd c1',{d:`M${P.fx(p1[0])+7*Math.cos(an)},${P.fy(p1[1])+7*Math.sin(an)}l${-11*Math.cos(an)-5*Math.sin(an)},${-11*Math.sin(an)+5*Math.cos(an)}l${10*Math.sin(an)},${-10*Math.cos(an)}z`,style:'fill:var(--cc)',top:true});
  const As=v.n==='relay'?lin(0,8*X*v.M/PI,60):lin(v.a*1.0005,v.a+8*X*v.M/PI,400);P.path('N',As.map(inv).filter(Boolean),'pl-s c4',{style:'stroke-width:3'});P.text('Nl',0,0,'A roste ←',' c4',{px:P.Lm+10,py:P.fy(v.n==='hyst'?-PI*v.a/(4*v.M):0)-10});
  Sx.forEach((s,i)=>{const q=inv(s.A);P.mark('x'+i,q[0],q[1],s.s?'dot':'o','c2',{size:s.s?11:6})});P.end();
  const Y=rng(e.map(q=>q[1]).concat(st?[st.A,-st.A]:[]));Q.layout({x:{min:0,max:T,label:'t [s]',fmt:tk},y:{...Y,label:'odchylka e(t)'},h:230,ml:58});Q.begin();if(st){Q.hline('p',st.A,'pl-ann c2');Q.hline('m',-st.A,'pl-ann c2')}Q.path('e',e,'pl-s c1');Q.end();
  R.layout({x:{min:0,max:T,label:'t [s]',fmt:tk},y:{min:-v.M*1.25,max:v.M*1.25,label:'výstup relé',fmt:tk},h:166,ml:58});R.begin();R.path('u',u,'pl-s c4 thin');R.end();
  const tail=e.slice(Math.floor(e.length*.6)),As2=Math.max(...tail.map(q=>Math.abs(q[1])));const cr=[];for(let i=1;i<tail.length;i++)if(tail[i-1][1]<0&&tail[i][1]>=0)cr.push(tail[i][0]);const Tp=cr.length>1?(cr[cr.length-1]-cr[0])/(cr.length-1):NaN,on=As2>.02&&finite(Tp)&&(v.n==='relay'||As2>v.a);
  out(`Výpočet: ${vd(st?null:true,st?'mezní cyklus':'kmity nevyjdou')} \\(A\\) = ${st?nv(st.A,2):S.nvNone(4)}, \\(\\omega\\) = ${st?nv(st.w,2):S.nvNone(4)} rad/s. Simulace: amplituda ${on?nv(As2,2):nv(0,2)}, \\(\\omega\\) = ${on?nv(Math.min(99,2*PI/Tp),2,{w:5}):S.nvNone(5)} rad/s.`)}
 P.onResize=Q.onResize=R.onResize=draw;draw()});

/* ---------- 10: definitions with ε and δ ---------- */
hot('w-defs',h=>{const SY={as:{t:'asymptoticky stabilní (s tlumením)',f:(x,y)=>[y,-x-.5*y],i:[[.7,.5]]},st:{t:'stabilní, ne asymptoticky (střed)',f:(x,y)=>[.5*y,-2*x],i:[[0,1.4]]},un:{t:'nestabilní, kolem mezní cyklus',f:(x,y)=>[y,1.2*(1-x*x)*y-x],i:[[.15,.1]]},lo:{t:'asymptoticky stabilní jen lokálně',f:(x,y)=>[y,-(1-x*x)*y-x],i:[[1,.6]]}};
 const max=r=>Math.max(...r.x.map((x,i)=>Math.hypot(x,r.y[i])));
 S.phase(h,{f:(x,y,v)=>SY[v.s].f(x,y),x:[-3.2,3.2],y:[-3,3],equal:true,init:SY.as.i,T:20,controls:[{id:'s',label:'rovnovážný stav',value:'as',options:Object.entries(SY).map(([k,s])=>[k,s.t])},{id:'e',label:'dovolená vzdálenost \\(\\varepsilon\\)',min:.4,max:2.5,step:.1,value:1.5,digits:2},{id:'d',label:'počáteční oblast \\(\\delta\\)',min:.1,max:2.5,step:.1,value:1,digits:2}],onControl:(v,id)=>id==='s'?{init:SY[v.s].i}:null,
 snap:(q,v)=>{const r=Math.hypot(...q);return r>v.d?q.map(z=>z*v.d/r):q},curves:v=>[{pts:circle(v.e),c:2,w:2.6,leg:'kružnice ε: ven se nesmí'},{pts:circle(v.d),c:3,w:2.6,leg:'kružnice δ: odtud se začíná'}],
 time:[{label:'vzdálenost od počátku',y:[{f:(x,y)=>Math.hypot(x,y)}],lines:v=>[{y:v.e,c:2,label:'ε'}],lim:[0,6],h:290}],
 out:(r,v)=>{const m=max(r[0]),n=Math.hypot(r[0].x[r[0].x.length-1],r[0].y[r[0].y.length-1]);return `Největší vzdálenost ${nv(Math.min(m,99),2,{w:5})}: ${vd(m<=v.e,m<=v.e?'uvnitř ε':'opustil ε')}, vrací se k nule: ${vd(n<.12*Math.max(.3,m)?true:false,n<.12*Math.max(.3,m)?'ano':'ne')}`}})});

/* 3D bowl z = V(x,y) with the trajectory on it */
function bowl(host,o){const sp={h:240,grid:0,axes:0,view:{az:-52,el:30,...(o.view||{})},target:o.target,alt:'Plocha funkce V ve 3D',draw:(g,p)=>o.draw(g)},A=S.view3d(host,sp);
 /* o.H = height of the whole box with its border, so it ends on the same line as the plot beside it */
 const f=()=>{const e=host.offsetHeight-A.cv.offsetHeight;if(e>0&&o.H-e!==sp.h){sp.h=Math.max(140,o.H-e);A.paint()}};f();return A}
/* smooth surface z = F(x,y) scaled into the unit box, with the frame of the plane z = 0; returns the scales for things drawn on it */
const surf=(g,F,X,Y,Z,o)=>{const sx=x=>2*(x-X[0])/(X[1]-X[0])-1,sy=y=>2*(y-Y[0])/(Y[1]-Y[0])-1,both=Z[0]<0,sz=z=>both?z/Z[1]*.8:z/Z[1]*1.2-.6,b=sz(0)-.012,c={c:'mut',w:1};
 g.surface(F,{x:X,y:Y,v:Z,at:(x,y,v)=>[sx(x),sy(y),sz(v)],...o});
 for(const q of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])g.line([q[0],q[1],b],[q[2],q[3],b],c);g.line([-1,0,b],[1,0,b],c);g.line([0,-1,b],[0,1,b],c);
 g.text([1.1,0,b],'x₁',{c:'ink',bold:true,align:'center'});g.text([0,1.1,b],'x₂',{c:'ink',bold:true,align:'center'});return {sx,sy,sz}};

/* ---------- 11: definiteness ---------- */
hot('w-def',host=>{const bar=mk(host,'siso-btns'),box=mk(host),eq=line(host),g=mk(host,'ph-grid'),a=mk(g),b=mk(g,'ph-r'),out=line(host);bar.style.marginBottom='8px';let P=null,B=null;
 const v=S.ui.controls(box,[{id:'a',label:'\\(a\\): prohnutí podél \\(x_1\\)',min:-2,max:2,step:.1,value:1,digits:2},{id:'b',label:'\\(b\\): zkroucení',min:-2,max:2,step:.1,value:.4,digits:2},{id:'c',label:'\\(c\\): prohnutí podél \\(x_2\\)',min:-2,max:2,step:.1,value:1,digits:2}],()=>upd());
 for(const [n,q] of [['miska',[1,.4,1]],['žlab',[1,-1,1]],['kopec',[-1,.4,-1]],['převrácený žlab',[0,0,-1]],['sedlo',[1,0,-1]]]){const e=mk(bar,'','button');e.type='button';e.textContent=n;e.onclick=()=>[...box.querySelectorAll('input')].forEach((r,i)=>{r.value=q[i];r.dispatchEvent(new Event('input'))})}
 const z=q=>Math.abs(q)<.03?0:q,V=(x,y)=>v.a*x*x+2*v.b*x*y+v.c*y*y;
 P=S.phase(a,{f:()=>[0,0],eq:false,stream:false,x:[-2,2],y:[-2,2],equal:true,curves:()=>[{f:V,v:[.25,1,2.25,4,6.25],c:3},{f:V,v:[-.25,-1,-2.25,-4,-6.25],c:2,dash:true},{f:V,v:[1e-9],c:4,thin:true}],legend:()=>[['c3','V > 0'],['c2 dash','V < 0'],['c4','V = 0']],h:360,ml:58});
 const bh=mk(b),LV=[.25,1,2.25,4,6.25];B=bowl(bh,{H:310,view:{zoom:1},draw:g=>surf(g,V,[-2,2],[-2,2],[-7,7],{colors:[[-7,'c2'],[-2.5,['pan','c2',.75]],[0,'pan'],[2.5,['pan','c3',.75]],[7,'c3']],levels:[{v:LV,c:'c3',w:1.6},{v:LV.map(x=>-x),c:'c2',w:1.6},{v:v.a*v.c-v.b*v.b<-.03?[0]:[],c:'c4',w:1.6}]})});
 function upd(){if(!P)return;P.redraw();B.paint();const A=z(v.a),C=z(v.c),b2=z(v.b),dd=A*C-b2*b2,d=Math.abs(dd)<.03?0:dd;let n;if(d>0)n=A>0?'pozitivně definitní':'negativně definitní';else if(d<0)n='indefinitní';else n=A+C>0?'pozitivně semidefinitní':A+C<0?'negativně semidefinitní':'nulová';
  eq(`\\(V =\\) ${nv(A,2,{sign:true})} \\(x_1^2\\) ${b2<0?'−':'+'} 2·${nv(Math.abs(b2),2)} \\(x_1x_2\\) ${C<0?'−':'+'} ${nv(Math.abs(C),2)} \\(x_2^2\\)`);
  out(`\\(a\\) = ${nv(A,2,{sign:true})}, determinant \\(ac-b^2\\) = ${nv(d,2,{sign:true,w:5})}: forma je <b class="nv" style="min-width:12.5em;text-align:center">${n}</b>`)}upd()});

/* ---------- 11b: Lyapunov function along a trajectory, bowl in 3D ---------- */
/* satellite: Euler's equations with braking k on every axis; the whole run is computed at once, the 3D view and the time line read it */
hot('w-druz',host=>{const J=[1,1.6,2.4],T=20,dt=.01,N=T/dt,M=S.m3,box=mk(host),g=mk(host,'ph-grid'),l=mk(g),r=mk(g,'ph-r'),pa=mk(r),pb=mk(r),out=line(host);let W=[],R=[],pw=null,pe=null,tl=-1;
 const v=S.ui.controls(box,[{id:'o',label:'roztočená kolem',value:'1',options:[['0','podélné osy panelů (nejmenší J)'],['1','prostřední osy'],['2','osy s anténou (největší J)']]},{id:'k',label:'brzdění \\(k\\)',min:0,max:.6,step:.02,value:0,digits:2}],()=>{run();A.reset()});
 const d=w=>[((J[1]-J[2])*w[1]*w[2]-v.k*w[0])/J[0],((J[2]-J[0])*w[0]*w[2]-v.k*w[1])/J[1],((J[0]-J[1])*w[0]*w[1]-v.k*w[2])/J[2]],ad=(a,b,h)=>a.map((x,i)=>x+h*b[i]),En=w=>.5*(J[0]*w[0]**2+J[1]*w[1]**2+J[2]*w[2]**2);
 const rot=(w,h)=>{const n=Math.hypot(...w),a=n*h;if(n<1e-9)return M.I();const [x,y,z]=w.map(q=>q/n),c=Math.cos(a),s=Math.sin(a),C=1-c;return [c+x*x*C,x*y*C-z*s,x*z*C+y*s,0,y*x*C+z*s,c+y*y*C,y*z*C-x*s,0,z*x*C-y*s,z*y*C+x*s,c+z*z*C,0,0,0,0,1]};
 /* body axis of the spin points up at the start */
 const R0=[[0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1],[0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1],M.I()];
 function run(){const o=+v.o;let w=[.05,.05,.05],Q=R0[o];w[o]=3;W=[w];R=[Q];for(let i=0;i<N;i++){const a=d(w),b=d(ad(w,a,dt/2)),c=d(ad(w,b,dt/2)),e=d(ad(w,c,dt)),n=w.map((x,j)=>x+dt/6*(a[j]+2*b[j]+2*c[j]+e[j]));Q=M.mul(Q,rot(w.map((x,j)=>(x+n[j])/2),dt));w=n;W.push(w);R.push(Q)}tl=-1;
  const f=Math.min(...W.map(q=>q[o]))<-1,E=En(W[N]);out(`Energie za ${T} s: ${nv(En(W[0]),2,{w:5})} → ${nv(E,2,{w:5})} J. Pohyb: ${vd(v.k>0?true:f?false:null,v.k>0?'energie klesá, družice se zastaví':f?'převrací se':'točí se klidně dál')}`)}
 const pick=f=>W.filter((_,i)=>i%5===0).map((w,i)=>[i*5*dt,f(w)]);
 function plots(t){if(tl>=0&&Math.abs(t-tl)<.08&&t>0)return;const cur=[{x:t,c:6}],x={min:0,max:T};if(tl<0||!pw){const a={h:innerWidth>779?255:210,left:46,x:{...x,label:''},y:{label:'rychlosti ω [rad/s]',min:-4,max:4,step:2},series:[0,1,2].map(j=>({data:pick(w=>w[j]),c:[1,4,3][j],label:'ω_'+(j+1)})),legend:true,lines:cur},b={h:innerWidth>779?200:150,left:46,x:{...x,label:'t [s]'},y:{label:'energie V [J]',min:0,max:12},series:[{data:pick(En),c:2}],lines:cur};plots.a=a;plots.b=b;pw=S.plot(pa,a);pe=S.plot(pb,b)}else{pw.update({...plots.a,lines:cur});pe.update({...plots.b,lines:cur})}tl=t}
 run();const o3=()=>+v.o;
 const A=S.view3d(l,{h:innerWidth>779?350:290,dt,tmax:T,step:()=>{},view:{az:-32,el:16,zoom:.98,dist:6},grid:0,axes:0,alt:'Družice s panely a anténou, táhni pro otočení',draw:(q,p,st,t)=>{const i=Math.min(N,Math.round(t/dt)),Q=R[i],at=(x,y,z)=>M.mul(Q,M.trans(x,y,z)),e=[0,0,0];e[o3()]=.95;
  q.line([0,0,-1.12],[0,0,1.12],{c:'mut',w:1.4,dash:[5,5]});q.text([0,0,1.12],'původní směr osy',{c:'mut',size:12,dx:8,dy:-2});
  q.box(Q,.42,.44,.3);q.box(at(.62,0,0),.72,.4,.03,{fill:'c1'});q.box(at(-.62,0,0),.72,.4,.03,{fill:'c1'});q.cyl(at(0,0,.15),.13,.1,{fill:'c4'});q.arrow([0,0,0],M.apply(Q,e),{c:'c2',w:3.5});plots(t)}})});

hot('w-ljap',h=>{const SY={
 nd:{t:'W negativně definitní',n:'ẋ₁ = −x₁ + 2x₂, ẋ₂ = −2x₁ − x₂³, V = ½(x₁² + x₂²)',f:(x,y)=>[-x+2*y,-2*x-y*y*y],V:(x,y)=>(x*x+y*y)/2,W:(x,y)=>-x*x-y**4,lv:[.12,.5,1.12,2,3.1,4.5],i:[[2.3,1.6]],T:6,r:'globálně asymptoticky stabilní',ok:true},
 nsd:{t:'W jen negativně semidefinitní (kyvadlo, V = energie)',f:(x,y)=>[y,-Math.sin(x)-.3*y],V:(x,y)=>y*y/2+1-Math.cos(x),W:(x,y)=>-.3*y*y,lv:[.1,.4,.9,1.5,2,3,4.5],i:[[2.4,.6]],T:20,r:'lokálně stabilní, LaSalle přidá asymptoticky',ok:true},
 lok:{t:'jen lokálně: W je záporná jen pro |x₁| < 1',f:(x,y)=>[y,-(1-x*x)*y-x],V:(x,y)=>(x*x+y*y)/2,W:(x,y)=>-(1-x*x)*y*y,lv:[.12,.5,1.12,2,3.1,4.5],i:[[.6,.7]],T:14,r:'jen lokálně stabilní (kruh o poloměru 1)',ok:true},
 ind:{t:'špatně zvolená V: W indefinitní',f:(x,y)=>[y,-4*x-.8*y],V:(x,y)=>(x*x+y*y)/2,W:(x,y)=>-3*x*y-.8*y*y,lv:[.12,.5,1.12,2,3.1,4.5],i:[[1.1,.4]],T:9,r:'touhle V nerozhodneš, zkus 2x₁² + ½x₂²',ok:null},
 dob:{t:'tentýž systém, lepší V = 2x₁² + ½x₂²',f:(x,y)=>[y,-4*x-.8*y],V:(x,y)=>2*x*x+y*y/2,W:(x,y)=>-.8*y*y,lv:[.15,.6,1.35,2.4,4,6],i:[[1.1,.4]],T:9,r:'lokálně stabilní, LaSalle přidá asymptoticky',ok:true},
 pd:{t:'W pozitivně definitní',f:(x,y)=>[y+.35*x*(x*x+y*y),-x+.35*y*(x*x+y*y)],V:(x,y)=>(x*x+y*y)/2,W:(x,y)=>.35*(x*x+y*y)**2,lv:[.12,.5,1.12,2,3.1,4.5],i:[[.6,.3]],T:3.3,r:'nestabilní (I. věta o nestabilitě)',ok:false}};
 const X=[-3,3],Y=[-2.8,2.8];let cur='nd',B=null,A=null,rq=0;/* the 3D surface is repainted at most once per frame */const later=()=>{if(B&&!rq)rq=requestAnimationFrame(()=>{rq=0;B.paint()})};const Zm=()=>SY[cur].V(0,2.6);
 A=S.phase(h,{f:(x,y,v)=>SY[v.s].f(x,y),x:X,y:Y,init:SY.nd.i,T:v=>SY[v.s].T,sec:6,controls:[{id:'s',label:'systém a volba V',value:'nd',options:Object.entries(SY).map(([k,s])=>[k,s.t])}],onControl:v=>{cur=v.s;return {init:SY[v.s].i}},stream:36,
  curves:v=>[{f:SY[v.s].V,v:SY[v.s].lv,c:4,thin:true,leg:'vrstevnice V = konst'}],regions:v=>[{f:(x,y)=>SY[v.s].W(x,y)>1e-9,c:'c2',a:.17}],legend:()=>[[chip('c2'),'W > 0: tady by V rostla']],
  time:[{label:'V(t)',y:[{f:(x,y,v)=>SY[v.s].V(x,y)}],lim:[0,8],h:200}],onTime:()=>later(),out:(r,v)=>{later();return `Závěr z tabulky: ${vd(SY[v.s].ok,SY[v.s].r)}`}});
 const bh=D.createElement('div');A.right.prepend(bh);B=bowl(bh,{H:240,view:{zoom:1},target:[0,0,-.27],draw:g=>{const s=SY[cur],m=Zm(),M=surf(g,s.V,X,Y,[0,m],{colors:[[0,['pan','c4',.15]],[m,['pan','c4',.8]]],levels:[{v:s.lv.filter(l=>l<m),c:'c4',w:1.6}],mark:{f:(x,y)=>s.W(x,y)-1e-9,c:'c2',a:.55}}),r=A.runs[0];if(!r)return;const V=(x,y)=>s.V(x,y);let p=null;const st=Math.max(1,Math.floor(r.x.length/400));for(let i=0;i<r.x.length;i+=st){const x=r.x[i],y=r.y[i],z=V(x,y);if(z>m||Math.abs(x)>3||Math.abs(y)>2.8){p=null;continue}const q=[M.sx(x),M.sy(y),M.sz(z)+.04];if(p)g.line(p,q,{c:'c1',w:3});p=q}
  const tc=A.t||0,j=PH.at(r,tc),z=V(r.x[j],r.y[j]);if(z<=m&&Math.abs(r.x[j])<=3)g.point([M.sx(r.x[j]),M.sy(r.y[j]),M.sz(z)+.03],{c:'c1',r:6})}});A.redraw()});

/* ---------- 13: Popov ---------- */
hot('w-popov',host=>{const box=mk(host),g=mk(host,'ph-grid'),a=mk(g),b=mk(g),out=line(host);const P=L.LP(a,{alt:'Upravená frekvenční charakteristika a Popovova přímka'}),lg=mk(a,'pl-leg ph-leg');lg.innerHTML='<span><i class="c1"></i>F*(jω)</span><span><i class="c6 dash"></i>F(jω)</span><span><i class="c4"></i>Popovova přímka</span>';const Q=L.LP(b,{alt:'Nelinearita ve výseči'}),lq=mk(b,'pl-leg ph-leg');lq.innerHTML='<span><i class="c1"></i>nelinearita f(e)</span><span><i class="c4"></i>mez výseče k·e</span>';
 const PL={a:{t:'1/(p+1)³',T:[1,1,1],K:1},b:{t:'2/((p+1)(0,5p+1)(0,2p+1))',T:[1,.5,.2],K:2},c:{t:'1/(p+1)² – 2. řád',T:[1,1],K:1},d:{t:'1/(p(p+1)) – s integrátorem',T:[0,1],K:1}};
 const NF={sat:{t:'nasycení se sklonem 3',f:x=>clamp(3*x,-1.5,1.5),k:3,s:true},exp:{t:'sign(e)·4(1 − e^(−|e|))',f:x=>sgn(x)*4*(1-Math.exp(-Math.abs(x))),k:4,s:true},r3:{t:'třístavové relé M = 2, a = 0,4',f:x=>x>.4?2:x<-.4?-2:0,k:5,s:false},rel:{t:'ideální relé M = 1',f:x=>sgn(x),k:Infinity,s:true}};
 const v=S.ui.controls(box,[{id:'p',label:'soustava \\(F(p)\\)',value:'a',options:Object.entries(PL).map(([k,p])=>[k,p.t])},{id:'n',label:'nelinearita',value:'sat',options:Object.entries(NF).map(([k,p])=>[k,p.t])},{id:'k',label:'mez výseče \\(k\\)',min:.5,max:16,step:.5,value:5,digits:2},{id:'s',label:'úhel přímky',min:5,max:175,step:5,value:60,unit:'°'}],()=>draw());
 const Fw=w=>{let r=PL[v.p].K,f=0;for(const T of PL[v.p].T){if(T){r/=Math.hypot(1,w*T);f-=Math.atan(w*T)}else{r/=w;f-=PI/2}}return [r*Math.cos(f),r*Math.sin(f)]};
 function draw(){const ws=[0.0001,...L.logs(.01,200,900)],F=ws.map(Fw),FS=F.map((q,i)=>[q[0],q[1]*ws[i]]);const x0=-1/v.k,th=v.s*PI/180,nx=Math.sin(th),ny=-Math.cos(th);/* right-hand normal of the line */
  const marg=(x,al)=>{const a1=Math.sin(al),b1=-Math.cos(al);let m=1e9;for(const q of FS)m=Math.min(m,(q[0]-x)*a1+q[1]*b1);return m};const ok=marg(x0,th)>1e-6;
  const best=x=>{let m=-1e9;for(let i=1;i<180;i++)m=Math.max(m,marg(x,i*PI/180));return m};let km=Infinity;if(best(-1/60)<=1e-7){let lo=.2,hi=60;for(let i=0;i<22;i++){const m=(lo+hi)/2;if(best(-1/m)>1e-7)lo=m;else hi=m}km=lo}
  const X=PL[v.p].T[0]===0?Math.max(1.4,1.35/v.k):Math.max(.5,1.7/v.k),R=PL[v.p].T[0]===0?.6:Math.max(X*.55,.35);const Y=PL[v.p].T[0]===0?1.3:X*.85;
  P.layout({x:{min:-X,max:R,label:'Re F',fmt:tk},y:{min:-Y,max:Y*.6,label:'ω·Im F',fmt:tk},equal:true,h:360,ml:58});P.begin();P.path('F',F,'pl-s c6 dash thin');P.path('S',FS,'pl-s c1');const t=20;P.path('L',[[x0-t*Math.cos(th),-t*Math.sin(th)],[x0+t*Math.cos(th),t*Math.sin(th)]],'pl-s c4');P.mark('k',x0,0,'dot','c4',{size:9});P.text('kt',x0,0,'−1/k',' c4',{dx:-8,dy:-10,anchor:'end'});P.end();
  const N=NF[v.n],xs=lin(-3,3,601);Q.layout({x:{min:-3,max:3,label:'e',fmt:tk},y:{min:-5,max:5,label:'f(e)',fmt:tk},h:360,ml:58});Q.begin();/* the sector is cut to the window here: pathD would split a polygon that reaches far outside and the fill would vanish */const se=[[0,0],...(3*v.k>5?[[5/v.k,5],[3,5]]:[[3,3*v.k]]),[3,0]];Q.path('se',null,'pl-area c4',{d:Q.pathD(se)+'Z'+Q.pathD(se.map(q=>[-q[0],-q[1]]))+'Z',area:true});Q.path('k',[[-9,-9*v.k],[9,9*v.k]],'pl-s c4');Q.path('f',xs.map(x=>[x,N.f(x)]),'pl-s c1');Q.end();
  const inS=N.k<=v.k+1e-9&&(PL[v.p].T[0]!==0||N.s);
  out(`Přímka: ${vd(ok?true:null,ok?'F* celá vpravo':'F* ji protíná')}, nelinearita: ${vd(inS?true:null,inS?'ve výseči':'mimo výseč')}. Závěr: ${vd(ok&&inS?true:null,ok&&inS?'glob. as. stabilní':'zatím nevíš')}, největší \\(k\\) ${finite(km)?nv(km,1,{w:4}):'<b class="nv" style="min-width:4ch;text-align:center">∞</b>'}`)}
 P.onResize=Q.onResize=draw;draw()});

/* ---------- 14: Chetaev ---------- */
hot('w-cet',h=>S.phase(h,{f:(x,y)=>[x+y*y*.5,-y],x:[-2.2,2.2],y:[-2,2],equal:true,init:[[.25,.1],[-.5,1.6]],T:3.2,regions:()=>[{f:(x,y)=>x*x>y*y,c:'c3',a:.16}],curves:()=>[{pts:[[-9,-9],[9,9]],c:4,dash:true,leg:'V = 0'},{pts:[[-9,9],[9,-9]],c:4,dash:true}],legend:()=>[[chip('c3'),'V > 0']],time:[{label:'V(t)',y:[{f:(x,y)=>(x*x-y*y)/2}],lim:[-3,6],h:290}]}));

/* ---------- 15: overview of the methods ---------- */
hot('w-prehled',host=>{const OK='ok',NO='no',NE='warn';const M=[
 {n:'I. Ljapunovova metoda',s:'rovnovážný stav → linearizace → vlastní čísla',a:'prvni-metoda',r:[['všechna vlevo','lokálně asymptoticky stabilní',OK,'Lineární část přitahuje silněji než zahozené členy. O globální stabilitě nevíš nic.'],['aspoň jedno vpravo','nestabilní',NO,'V jednom směru lineární část odpuzuje, malé okolí stačí.'],['některé na imaginární ose, žádné vpravo','nelze rozhodnout',NE,'Rozhodují členy, které jsi linearizací zahodil. Pokračuj II. metodou.']]},
 {n:'II. Ljapunovova metoda',s:'zvol V pozitivně definitní → spočítej W = dV/dt',a:'druha-metoda',r:[['W pozitivně definitní','nestabilní',NO,'První věta o nestabilitě: energie roste ve všech směrech.'],['W indefinitní','nelze rozhodnout',NE,'S touhle V to nejde. Zkus jinou (konstanta, energie, Krasovskij).'],['W negativně semidefinitní','lokálně stabilní',OK,'Energie neroste. Leží-li na množině W = 0 jen počátek jako celá trajektorie, je (LaSalle) i asymptoticky stabilní.'],['W negativně definitní','lokálně asymptoticky stabilní',OK,'Energie klesá všude kolem, systém dojede do počátku.'],['W negativně definitní všude a V → ∞','globálně asymptoticky stabilní',OK,'Miska nemá konec, dojede se odkudkoli.']]},
 {n:'Krasovského metoda',s:'V = f<sup>T</sup>f, T = J<sup>T</sup> + J  (obecně J<sup>T</sup>L + LJ)',a:'krasovskij',r:[['T negativně definitní pro všechna x a V → ∞','globálně asymptoticky stabilní',OK,'Rychlost pohybu pořád klesá, systém se musí zastavit.'],['T negativně definitní jen v okolí počátku','lokálně asymptoticky stabilní',OK,'Stejný důkaz, platí jen v tom okolí.'],['T není negativně definitní','nelze rozhodnout',NE,'Zkus jinou matici L nebo jinou V.']]},
 {n:'Popovovo kritérium',s:'smyčka f(e) a F(p), výseč 0 ≤ f(e)/e ≤ k',a:'popov',r:[['F* leží vpravo od přímky bodem −1/k','globálně asymptoticky stabilní',OK,'Platí pro každou nelinearitu z výseče.'],['žádná taková přímka neexistuje','nelze rozhodnout',NE,'Podmínka je jen postačující.']]},
 {n:'Četajevova věta',s:'V je kladná aspoň v jedné výseči, která sahá k počátku',a:'cetajev',r:[['kde V > 0, tam i dV/dt > 0','nestabilní',NO,'Existuje úniková cesta, a ta stačí.']]}];
 const w=mk(host,'stab-map'),bx=line(host);const st=D.createElement('style');st.textContent='.stab-map{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr));align-items:start}.stab-map>div{border:1px solid var(--line);border-radius:12px;padding:10px 14px 12px;background:var(--pan)}.stab-map h4{margin:0;font-size:17px}.stab-map h4 a{color:inherit}.stab-map .s{font-size:13.5px;color:var(--mut);margin:2px 0 8px}.stab-map button{display:grid;grid-template-columns:minmax(0,1fr) 22px minmax(0,1.05fr);gap:4px;align-items:center;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:7px 0;font:500 14.5px Inter,system-ui,sans-serif;color:var(--ink);cursor:pointer;min-height:44px}.stab-map button i{font-style:normal;color:var(--mut)}.stab-map button b{border-radius:14px;padding:4px 11px;text-align:center;font-weight:700;font-size:14px;color:var(--q);background:color-mix(in srgb,var(--q) 17%,transparent);border:2px solid transparent}.stab-map button.on b{border-color:var(--q)}.stab-map button.on span{font-weight:700}@media(hover:hover){.stab-map button:hover b{border-color:var(--q)}}';D.head.appendChild(st);
 let on=null;const sel=(b,m,r)=>{if(on)on.classList.remove('on');on=b;b.classList.add('on');bx(`<b>${m.n}, ${r[0]}:</b> <b style="color:var(--${r[2]})">${r[1]}</b>. ${r[3]} <a href="#${m.a}">Výklad</a>`)};
 M.forEach((m,k)=>{const d=mk(w),h4=mk(d,'','h4');h4.innerHTML=`<a href="#${m.a}">${m.n}</a>`;mk(d,'s','p').innerHTML=m.s;m.r.forEach((r,i)=>{const b=mk(d,'','button');b.type='button';b.innerHTML=`<span>${r[0]}</span><i aria-hidden="true">→</i><b style="--q:var(--${r[2]})">${r[1]}</b>`;b.onclick=()=>sel(b,m,r);if(!k&&!i)sel(b,m,r)})})});

/* ---------- 16: wind-up ---------- */
hot('w-wind',host=>{const box=mk(host),c1=mk(host),c2=mk(host);const v=S.ui.controls(box,[{id:'m',label:'mez akční veličiny \\(m\\)',min:.8,max:5,step:.1,value:1,digits:2},{id:'T',label:'integrační konstanta \\(T_I\\)',min:.5,max:5,step:.1,value:.8,unit:'s',digits:2},{id:'a',label:'ochrana proti wind-upu',type:'check',value:false}],()=>draw());
 const run=aw=>{const dt=.01,o=[];let x1=0,x2=0,I=0;const K=2;for(let k=0;k<=3000;k++){const t=k*dt,w=t<12?1:0,y=x2,e=w-y,x=K*e+I,u=clamp(x,-v.m,v.m);if(k%6===0)o.push([t,y,x,u,w]);I+=dt*(K/v.T*e-(aw?6*(x-u):0));x1+=dt*(u-x1)/2;x2+=dt*(x1-x2)/.6}return o};
 function draw(){const A=run(v.a),B=run(!v.a),X={label:'t [s]',min:0,max:30};S.plot(c1,{h:210,left:62,x:X,y:{label:'výstup y',...rng([...A,...B].map(q=>q[1]),[0,1])},series:[{data:A.map(q=>[q[0],q[4]]),c:6,dash:'dash',thin:true,label:'žádaná hodnota'},{data:B.map(q=>[q[0],q[1]]),c:2,dash:'dot',thin:true,label:v.a?'pro srovnání bez ochrany':'pro srovnání s ochranou'},{data:A.map(q=>[q[0],q[1]]),c:1,label:'výstup y'}],legend:true});
  S.plot(c2,{h:210,left:62,x:X,y:{label:'zásah',...rng(A.map(q=>q[2]))},series:[{data:A.map(q=>[q[0],q[2]]),c:4,dash:'dash',label:'co regulátor chce'},{data:A.map(q=>[q[0],q[3]]),c:1,label:'co akční člen dá'}],lines:[{y:v.m,c:0},{y:-v.m,c:0}],legend:true})}draw()});

/* ---------- 17: gain scheduling ---------- */
hot('w-gain',host=>{const box=mk(host),c1=mk(host),c2=mk(host),out=line(host);const v=S.ui.controls(box,[{id:'h',label:'pracovní hladina \\(\\alpha\\)',min:.3,max:3,step:.1,value:2.4,unit:'m',digits:2},{id:'d',label:'velikost skoku',min:.05,max:.5,step:.05,value:.2,unit:'m',digits:2}],()=>draw());
 const Sf=h=>.4+h*h,c=.5,w0=1,xi=.8,gains=al=>{const a=-c/(Sf(al)*Math.sqrt(2*al)),b=1/Sf(al);return [(2*xi*w0+a)/b,w0*w0/b]};
 const run=sch=>{const dt=.005,o=[];let h=v.h,I=c*Math.sqrt(2*h);const T=20;for(let k=0;k<=T/dt;k++){const t=k*dt,w=t<1?v.h:v.h+v.d,[k1,k2]=gains(sch?w:1),e=w-h,u=k1*e+I;if(k%20===0)o.push([t,h,u,w]);I+=dt*k2*e;h=Math.max(.001,h+dt/Sf(h)*(u-c*Math.sqrt(2*h)))}return o};
 function draw(){const A=run(true),B=run(false),X={label:'t [s]',min:0,max:20};S.plot(c1,{h:220,left:62,x:X,y:{label:'hladina [m]',...(()=>{const ys=[...A,...B].map(q=>q[1]);const a=Math.min(...ys),b=Math.max(...ys,v.h+v.d*1.1),s=L.nice((b-a)/4);return {min:Math.floor(a/s-.3)*s,max:Math.ceil(b/s+.2)*s,step:s}})()},series:[{data:A.map(q=>[q[0],q[3]]),c:6,dash:'dash',thin:true,label:'žádaná hodnota'},{data:B.map(q=>[q[0],q[1]]),c:4,label:'pevný regulátor (pro h = 1 m)'},{data:A.map(q=>[q[0],q[1]]),c:1,label:'gain scheduling'}],legend:true});
  S.plot(c2,{h:190,left:62,x:X,y:{label:'přítok u',...rng([...A,...B].map(q=>q[2]))},series:[{data:B.map(q=>[q[0],q[2]]),c:4,label:'pevný'},{data:A.map(q=>[q[0],q[2]]),c:1,label:'gain scheduling'}],legend:false});
  const g=gains(v.h+v.d),f=gains(1);out(`Konstanty pro tuto hladinu: \\(k_1\\) = ${nv(g[0],1,{w:4})}, \\(k_2\\) = ${nv(g[1],1,{w:4})}. Pevný regulátor má stále ${nv(f[0],1,{w:4})} a ${nv(f[1],1,{w:4})}.`)}draw()});

/* ---------- 18: feedback linearization ---------- */
hot('w-fbl',h=>S.phase(h,{f:(x,y,v)=>[y,-x-2*y+(1-v.m)*x*x],alt:{f:(x,y)=>[y,-x-2*y+x*x],label:'lineární regulátor (z Taylora)'},x:[-3,3],y:[-3,3],init:[[1.4,.6]],T:9,controls:[{id:'m',label:'kolik z \\(x_1^2\\) regulátor odečte',min:0,max:1.5,step:.05,value:1,digits:2}],
 time:[{label:'x_1(t)',y:[{f:x=>x}],lim:[-4,6]},{label:'x_2(t)',y:[{f:(x,y)=>y}],lim:[-4,6]}],out:(r,v)=>`Řízení \\(u = -x_1 - m\\,x_1^2 + v\\), \\(v = -x_1 - 2x_2\\). Odečteno ${nv(v.m*100,0,{w:3})} % nelinearity.`}));

/* ---------- 19: thermostat ---------- */
hot('w-onoff',host=>{const box=mk(host),c=mk(host),c2=mk(host),out=line(host);const v=S.ui.controls(box,[{id:'w',label:'žádaná teplota',min:25,max:60,step:1,value:40,unit:'°C'},{id:'h',label:'šířka hystereze \\(h\\)',min:.5,max:10,step:.5,value:4,unit:'°C',digits:2},{id:'m',label:'největší dosažitelná teplota',min:65,max:150,step:5,value:80,unit:'°C'}],()=>draw());
 const T=20,t0=20;function draw(){const up=v.w,lo=v.w-v.h,o=[];let y=t0,q=1;const dt=.02;for(let k=0;k<=6000;k++){if(y>=up)q=0;else if(y<=lo)q=1;if(k%8===0)o.push([k*dt,y,q]);y+=dt/T*((q?v.m:t0)-y)}
  S.plot(c,{h:240,left:46,x:{label:'t [min]',min:0,max:120},y:{label:'teplota [°C]',min:15,max:65},series:[{data:o.map(p=>[p[0],p[1]]),c:1,label:'teplota'}],lines:[{y:up,c:4},{y:lo,c:4}]});S.plot(c2,{h:110,left:46,x:{label:'',min:0,max:120},y:{label:'relé',min:-.2,max:1.2,ticks:[0,1]},series:[{data:o.map(p=>[p[0],p[2]]),c:4,step:true}]});
  const a=T*Math.log((v.m-lo)/(v.m-up)),b=T*Math.log((up-t0)/Math.max(.01,lo-t0)),ok=lo>t0+.02;out(`Topí ${nv(a,1,{w:4})} min, chladne ${ok?nv(b,1,{w:5}):S.nvNone(5)} min, sepnutí za hodinu ${ok?nv(60/(a+b),1,{w:4}):S.nvNone(4)}.`)}draw()});

/* ---------- 19a: dither against dry friction: m = 1 kg, dry friction 1 N, viscous 10 N·s/m; triangular dither with the period T ---------- */
hot('w-dith',host=>{const box=mk(host),g=mk(host,'ph-grid'),l=mk(g),r=mk(g,'ph-r'),a=mk(r),b=mk(r),out=line(host),T=.4,B=10,E=3.2,dt=.001,wide=innerWidth>779;
 const tri=t=>{const s=(t/T)%1;return s<.25?4*s:s<.75?2-4*s:4*s-4},step=(x,F)=>{if(x===0&&Math.abs(F)<=1)return 0;const y=x+dt*(F-(x?sgn(x):sgn(F))-B*x);return y*x<0?0:y};
 /* mean speed [cm/s] in the steady state */
 const mean=(F,A)=>{let x=0,s=0;const n=Math.round(T/dt);for(let k=0;k<5*n;k++){x=step(x,F+A*tri(k*dt));if(k>=3*n)s+=x}return 50*s/n};
 let key=null,ch=[];const FS=lin(0,4,41),sym=q=>[...q.slice(1).reverse().map(p=>[-p[0],-p[1]]),...q],free=[[-4,-40],[4,40]],still=[[-4,-30],[-1,0],[1,0],[4,30]];
 const v=S.ui.controls(box,[{id:'A',label:'síla kmitání',min:0,max:4,step:.1,value:3,unit:'N',digits:2},{id:'F',label:'řídicí síla \\(F_0\\)',min:-4,max:4,step:.05,value:.4,unit:'N',digits:2}],()=>draw());
 function draw(){if(key!==v.A){key=v.A;ch=sym(FS.map(F=>[F,mean(F,v.A)]))}
  const f=[],p=[],q=[],n=[];/* n: no dry friction, only the control force and the viscous friction */let x=0,y=0,z=0,u=0;for(let k=0;k<=E/dt;k++){const F=v.F+v.A*tri(k*dt),t=k*dt;if(k%10===0){f.push([t,F]);p.push([t,100*y]);q.push([t,100*u]);n.push([t,100*v.F/B*(t-(1-Math.exp(-B*t))/B)])}x=step(x,F);y+=x*dt;z=step(z,v.F);u+=z*dt}
  const now=mean(v.F,v.A),old=Math.abs(v.F)>1?10*(v.F-sgn(v.F)):0,M=8.4;
  S.plot(l,{h:wide?439:290,left:60,x:{label:'řídicí síla F_0 [N]',min:-4,max:4,step:2},y:{label:'průměrná rychlost [cm/s]',min:-34,max:34,step:10},series:[{data:free,c:4,dash:'dot',label:'kdyby suché tření nebylo'},{data:still,c:2,dash:'dash',label:'bez kmitání'},{data:ch,c:3,label:'s kmitáním'}],marks:[{x:v.F,y:old,shape:'o',c:2,size:7},{x:v.F,y:now,shape:'dot',c:3,size:9}],legend:true});
  S.plot(a,{h:wide?205:200,left:60,x:{label:'',min:0,max:E},y:{label:'celková síla [N]',min:-M,max:M,step:4},series:[{data:f,c:1,label:'celková síla'},{data:[[0,1],[E,1]],c:4,dash:'dash',label:'mez tření ± 1 N'},{data:[[0,-1],[E,-1]],c:4,dash:'dash'}],legend:true});
  S.plot(b,{h:wide?205:200,left:60,x:{label:'t [s]',min:0,max:E},y:{label:'dráha [cm]',...rng([...p,...q,...n].map(w=>w[1]),[0,v.F<0?-5:5])},series:[{data:n,c:4,dash:'dot',label:'kdyby suché tření nebylo'},{data:q,c:2,dash:'dash',label:'bez kmitání'},{data:p,c:3,label:'s kmitáním'}]});
  const go=Math.abs(now)>.02,ov=Math.abs(v.F)>1;out(`Průměrná rychlost: bez kmitání ${nv(old,1,{sign:true,w:5})} cm/s, s kmitáním ${nv(now,1,{sign:true,w:5})} cm/s. Těleso ${vd(go?true:Math.abs(v.F)<.001?null:false,ov?'jede i bez kmitání':go?'jede jen díky kmitání':Math.abs(v.F)<.001?'stojí, nikdo netlačí':'stojí, tření ho drží')}`)}draw()});

/* ---------- 19b: positional servomechanism with a three-state relay ---------- */
const CUT=(c,v)=>[[-9,9]].map(()=>v.K<1e-6?[[c,-9],[c,9]]:[[c-9*v.K*1,9],[c+9*v.K,-9]])[0];
hot('w-servo',h=>S.phase(h,{f:(e,w,v,q)=>{if(q===undefined){const s=e+v.K*w;q=s>v.e?1:s<-v.e?-1:0}return [w,-(w+1.5*q)]},mem:(e,w,q,v)=>{const s=e+v.K*w,d=v.e*.8;return s>v.e?1:s<-v.e?-1:q>0&&s>d?1:q<0&&s<-d?-1:0},q0:()=>0,x:[-3.2,3.2],y:[-2,2],xl:'e',yl:'ω',init:[[2.6,0]],T:14,dt:.004,eq:false,stream:true,
 controls:[{id:'e',label:'necitlivost \\(e_1\\)',min:.1,max:1.2,step:.05,value:.9,digits:2},{id:'K',label:'rychlostní vazba \\(K\\)',min:0,max:1.6,step:.05,value:0,digits:2}],
 curves:v=>[{pts:CUT(v.e,v),c:4,dash:true,leg:'přepínací čáry e + Kω = ± e₁'},{pts:CUT(-v.e,v),c:4,dash:true},{pts:[[-v.e,0],[v.e,0]],c:3,w:5,leg:'tady motor stojí (rovnovážné stavy)'}],
 regions:v=>[{f:(e,w)=>Math.abs(e+v.K*w)>v.e,c:'c4',a:.08}],legend:()=>[[chip('c4',.2),'motor běží naplno']],
 time:[{label:'e(t)',y:[{f:e=>e}]},{label:'relé',y:[{f:(e,w,v,t,q)=>q||0,c:4}],min:-1.3,max:1.3,h:140}],
 out:(r,v)=>{const m=2*v.e+v.K*1.5-1.5,n=r[0].x.length,te=r[0].t[n-1];let sw=0;for(let i=1;i<n;i++)if(r[0].t[i]>te*.6&&r[0].q[i]!==r[0].q[i-1])sw++;return `Podmínka \\(2e_1 + K\\omega_{max} \\gt \\omega_{max}T\\): ${nv(2*v.e+v.K*1.5,2)} proti ${nv(1.5,2)}, ${vd(m>0?true:null,m>0?'zastaví napoprvé':'může přejíždět')}. Na konci simulace: ${vd(sw<1,sw<1?'motor stojí':'ještě přepíná')}`}}));

/* ---------- 19c: time-optimal control ---------- */
/* two carts with the same motor (|a| <= 1): braking on the parabola against a PD whose braking point (Td = √2/2) fits a move of 2 m */
hot('w-opt',h=>{const pd=(x,s)=>-clamp(20*(x+Math.SQRT1_2*s),-1,1),near=(x,s)=>Math.abs(x)+Math.abs(s)<.03,W=innerWidth>779?440:240,px=(x,L)=>20+(W-40)*(x+1.12*L)/(1.74*L),
  op=(x,s)=>{if(near(x,s))return -9*x-6*s;/* the last centimetres: calm stop */const z=x+s*Math.abs(s)/2;return -(Math.abs(z)<.01?sgn(s):sgn(z))};
 const cart=(x,L,y,u,s,name,dash)=>{const X=px(x,L),st=Math.abs(s)<.04&&Math.abs(x)<.03*Math.max(1,L)?'stojí v cíli':Math.abs(s)<.04||u*s>0?(u<0?'plyn zpátky':'plný plyn'):Math.abs(u)>.95?'plná brzda':'přibrzďuje';
  return `<path d="M8,${y}H${W-8}" class="pl-zero"/><g transform="translate(${X.toFixed(1)} ${y})"><rect x="-11" y="-17" width="22" height="12" rx="2" class="pl-s c1${dash?' dash':''}" style="${dash?'fill:none;stroke-width:1.6':'fill:var(--c1);fill-opacity:.35'}"/><circle cx="-6" cy="-3" r="3" style="fill:var(--ink)"/><circle cx="6" cy="-3" r="3" style="fill:var(--ink)"/></g><text x="8" y="${y+13}" style="font-size:10.5px;fill:var(--ink)">${name}</text><text x="${W-8}" y="${y+13}" text-anchor="end" style="font-size:10.5px;font-weight:600;fill:var(--ink)">${st}</text>`};
 S.phase(h,{f:(x,s)=>[s,op(x,s)],alt:{f:(x,s)=>[s,pd(x,s)],label:'PD regulátor'},name:'podle brzdné dráhy',drag:false,x:v=>[-1.12*v.L,.62*v.L],y:v=>[-1.05*Math.sqrt(v.L),1.35*Math.sqrt(v.L)],xl:'poloha vůči cíli [m]',yl:'rychlost [m/s]',init:[[-8,0]],T:v=>4.8*Math.sqrt(v.L),dt:.003,eq:false,stream:false,
 controls:[{id:'L',label:'jak daleko je cíl',min:.5,max:9,step:.5,value:8,unit:'m',digits:2}],onControl:v=>({init:[[-v.L,0]]}),
 curves:v=>{const m=1.4*Math.sqrt(v.L);return [{pts:lin(0,m,60).map(s=>[-s*s/2,s]),c:4,w:2.2,dash:true,leg:'odtud plná brzda skončí přesně v cíli'}]},
 pic:{vb:`0 0 ${W} 142`,title:'Dva vozíky se stejným motorem',alt:'Vozík podle brzdné dráhy a vozík s PD regulátorem na cestě k cíli',draw:(x,s,v,t,q,b)=>{const X=px(0,1);b=b||[x,s];return `<path d="M${X.toFixed(1)},14V116" class="pl-s c3" style="stroke-width:2"/><text x="${(X+5).toFixed(1)}" y="20" style="font-size:11px;font-weight:700;fill:var(--c3)">cíl</text>`+cart(x,v.L,54,op(x,s),s,'podle brzdné dráhy')+cart(b[0],v.L,112,pd(b[0],b[1]),b[1],'PD regulátor',true)}},
 time:[{label:'poloha [m]',y:[{f:x=>x}],inc:[0],lines:[{y:0,c:3}]}],
 out:(r,v,{alts})=>{const T=2*Math.sqrt(v.L),tol=.02*Math.max(1,v.L),q=alts[0];let i=q.x.length-1;while(i>0&&Math.abs(q.x[i])<tol&&Math.abs(q.y[i])<.05+tol)i--;
  return `Podle brzdné dráhy je v cíli za ${nv(T,1,{w:4})} s, s PD za ${nv(Math.max(T,q.t[i]),1,{w:4})} s. PD cíl přejede o ${nv(Math.max(0,...q.x),1)} m.`}})});

/* ---------- 19d: variable structure ---------- */
hot('w-vss',h=>S.phase(h,{f:(e,w,v)=>[w,-(v.s==='1'?v.a:v.s==='2'?v.b:v.s==='x'?(e*w>=0?v.a:v.b):(e*w>=0?v.b:v.a))*e],x:[-3,3],y:[-3,3],xl:'e',yl:'ω',init:[[1.4,0]],T:14,eq:()=>[[0,0,'other']],eqLegend:false,controls:[{id:'s',label:'regulátor',value:'x',options:[['1','jen velké zesílení k₁'],['2','jen malé zesílení k₂'],['x','přepínaný: k₁ když se vzdaluje, k₂ když se vrací'],['o','přepínaný obráceně']]},{id:'a',label:'velké zesílení \\(k_1\\)',min:1,max:5,step:.1,value:3,digits:2},{id:'b',label:'malé zesílení \\(k_2\\)',min:.1,max:1,step:.05,value:.4,digits:2}],
 regions:v=>v.s==='x'||v.s==='o'?[{f:(e,w)=>e*w>0,c:'c4',a:.1}]:[],legend:v=>v.s==='x'||v.s==='o'?[[chip('c4',.2),'odchylka se zvětšuje (eω > 0)']]:[],
 out:(r,v)=>`Každý regulátor zvlášť: ${vd(null,'netlumené kmity')}. Zvolené zapojení: ${vd(v.s==='x'?true:v.s==='o'?false:null,v.s==='x'?'stabilní':v.s==='o'?'nestabilní':'netlumené kmity')}`,time:[{label:'e(t)',y:[{f:e=>e}],lim:[-6,6]},{label:'ω(t)',y:[{f:(e,w)=>w}],lim:[-9,9]}]}));

/* ---------- 20: sliding mode ---------- */
/* what stands for sign z: value from z, the band φ and (hysteresis only) the last state q */
const SW={sign:z=>sgn(z),hyst:(z,f,q)=>z>f?1:z<-f?-1:q==null?sgn(z):q,sat:(z,f)=>clamp(z/f,-1,1),tanh:(z,f)=>Math.tanh(z/f),frac:(z,f)=>z/(Math.abs(z)+f)};
hot('w-smc',h=>{const zf=(x,y,v)=>v.K*x+y,sg=(x,y,v,q)=>v.s==='hyst'&&q!=null?q/* only mem() may switch it */:SW[v.s](zf(x,y,v),v.f),U=(x,y,v,q)=>-v.K*(2*x+y)-x*x-(3*Math.abs(Math.sin(y))+v.b)*sg(x,y,v,q);
 const W=innerWidth>779?440:240,X=z=>W/2+z*(W/2-16)/1.6,Y=s=>76-44*s,pt=(z,s)=>X(z).toFixed(1)+','+Y(s).toFixed(1);
 const shape=v=>{const f=v.f;return v.s==='sign'?`M${pt(-1.6,-1)}L${pt(0,-1)}L${pt(0,1)}L${pt(1.6,1)}`:v.s==='hyst'?`M${pt(-1.6,-1)}L${pt(f,-1)}L${pt(f,1)}M${pt(1.6,1)}L${pt(-f,1)}L${pt(-f,-1)}`:'M'+lin(-1.6,1.6,160).map(z=>pt(z,SW[v.s](z,f))).join('L')};
 const nl=v=>v.s==='hyst'?`<path d="M${X(v.f)},${Y(0)-5}l-4,8h8zM${X(-v.f)},${Y(0)+5}l-4,-8h8z" style="fill:var(--c4)"/>`:'';
 S.phase(h,{f:(x,y,v,q)=>[2*x+y,x*x+v.a*Math.sin(y)+U(x,y,v,q)],mem:(x,y,q,v)=>v.s==='hyst'?SW.hyst(zf(x,y,v),v.f,q):q,q0:(x,y,v)=>sgn(zf(x,y,v)),stream:true,x:[-2,2],y:[-5,5],init:[[1,2]],T:4,sec:7,dt:.003,eq:()=>[],
 controls:[{id:'s',label:'co dosadit za \\(\\operatorname{sign} z\\)',value:'sign',options:[['sign','sign: tvrdý skok'],['hyst','hystereze: přepne až za pásmem'],['sat','nasycení: v pásmu rampa'],['tanh','tanh: hladký přechod'],['frac','zlomek z/(|z| + φ)']]},{id:'f',label:'šířka pásma \\(\\varphi\\) (sign ho nemá)',min:.05,max:1,step:.05,value:.3,digits:2},
  {id:'K',label:'sklon rozhraní \\(K\\)',min:1,max:6,step:.1,value:3.5,digits:2},{id:'b',label:'rezerva \\(b_0\\)',min:.5,max:8,step:.5,value:3,digits:2},{id:'a',label:'skutečný parametr \\(a\\)',min:-3,max:3,step:.1,value:2,digits:2}],
 curves:v=>[{pts:[[-9,9*v.K],[9,-9*v.K]],c:4,w:2.6,dash:true,leg:'rozhraní z = Kx₁ + x₂ = 0'}],regions:v=>v.s!=='sign'?[{f:(x,y)=>Math.abs(zf(x,y,v))<v.f,c:'c4',a:.22}]:[],
 pic:{vb:`0 0 ${W} 142`,title:'Co se dosadí za sign z',alt:'Přepínací funkce a okamžitá hodnota',draw:(x,y,v,t,q)=>{const z=zf(x,y,v),s=sg(x,y,v,q);return `<path d="M10,${Y(0)}H${W-10}M${W/2},24V130" class="pl-zero"/><path d="${shape(v)}" class="pl-s c4"/>${nl(v)}<text x="${W-10}" y="${Y(0)-6}" text-anchor="end" style="font-size:11px;fill:var(--ink)">z</text><circle cx="${X(clamp(z,-1.6,1.6)).toFixed(1)}" cy="${Y(s).toFixed(1)}" r="5.5" style="fill:var(--c1)"/>`}},
 time:[{label:'z(t)',y:[{f:zf}],lim:[-12,12],h:150},{label:'zásah u(t)',y:[{f:(x,y,v,t,q)=>U(x,y,v,q),c:6}],lim:[-60,60],h:170}],
 out:(r,v)=>{const q=r[0],n=q.x.length,Z=i=>zf(q.x[i],q.y[i],v),lm=v.s==='sign'?.03:v.f;let i=0;while(i<n&&Math.abs(Z(i))>lm)i++;let sw=0,mz=0,p=null;for(let k=0;k<n;k++){const s=sg(q.x[k],q.y[k],v,q.q[k]);if(p!=null&&Math.abs(s-p)>1)sw++;p=s;if(q.t[k]>2)mz=Math.max(mz,Math.abs(Z(k)))}
  const ok=v.K>2;return `Rozhraní dosaženo za ${i<n?nv(q.t[i],2):S.nvNone(4)} s. Skoků v zásahu: ${nv(sw,0,{w:4})}, od rozhraní se pak vzdálí nejvýš o ${nv(mz,2,{w:5})}. Pohyb po rozhraní: ${vd(ok?(v.s==='hyst'?null:true):false,ok?(v.s==='hyst'?'krouží kolem počátku':'do počátku'):'pryč od cíle')}`}})});

/* ---------- 20b: unknown load, sliding mode against a linear regulator from the Taylor model ---------- */
hot('w-smct',h=>{const A0=3,DEG=180/PI,lin1=(x,y)=>-7*x-4*y,sm=(x,y)=>-2*y-A0*Math.sin(x)-(6*Math.abs(Math.sin(x))+4)*clamp((2*x+y)/.05,-1,1),F=U=>(x,y,v)=>[y,v.a*Math.sin(x)+v.d+U(x,y)];
 const arm=(x,a,dash)=>{const s=9+a*1.5;return `<g transform="translate(120 128) rotate(${(x*DEG).toFixed(2)})"${dash?' opacity=".75"':''}><path d="M0,0V-88" class="pl-s c1${dash?' dash':''}" style="stroke-width:${dash?2.2:5}"/><rect x="${-s/2}" y="${-88-s}" width="${s}" height="${s}" rx="2" class="pl-s c1${dash?' dash':''}" style="${dash?'fill:none;stroke-width:1.8':'fill:var(--c1);fill-opacity:.35'}"/></g>`};
 S.phase(h,{f:F(sm),alt:{f:F(lin1),label:'lineární regulátor podle Taylora'},x:[-1.6,1.6],y:[-4,4],xl:'φ [rad]',yl:'ω [rad/s]',init:[[.9,0]],T:5,sec:6,dt:.002,
  controls:[{id:'a',label:'skutečný náklad \\(a\\) (regulátory počítají se 3)',min:1,max:9,step:.1,value:5,digits:2},{id:'d',label:'stálé rušení \\(d\\) (třeba vítr)',min:-2,max:2,step:.1,value:1,digits:2}],
  curves:()=>[{pts:[[-4,8],[4,-8]],c:4,w:2.2,dash:true,leg:'rozhraní z = 2φ + ω = 0'}],
  pic:{vb:'0 0 240 142',title:'Rameno (čárkovaně to s Taylorem)',alt:'Rameno s nákladem pro oba regulátory',draw:(x,y,v,t,q,b)=>`<path d="M80,130H160" class="pl-zero"/><path d="M120,128V8" class="pl-ann"/>${b?arm(b[0],v.a,true):''}${arm(x,v.a)}<circle cx="120" cy="128" r="5" style="fill:var(--ink)"/>`},
  time:[{label:'náklon φ [°]',y:[{f:x=>x*DEG}],inc:[0]},{label:'zásah u(t)',y:[{f:sm,alt:lin1}]}],
  out:(r,v,{alts})=>{const e=q=>Math.abs(q.x[q.x.length-1]*DEG),s=e(r[0]),l=e(alts[0]);return `Náklon po 5 s: klouzavé ${nv(s,1)}°, Taylor ${nv(l,1)}°. Taylor: ${vd(l<2?true:v.a>=7?false:null,l<2?'stojí nahoře':v.a>=7?'náklad neudrží':Math.abs(v.d)<.05?'dojíždí pomalu':'zůstal nakloněný')}`}})});

/* ---------- 20c: curved switching interfaces; e = the part without the input is made to obey ė = −K e ---------- */
hot('w-smck',h=>{const B=2,F=.05,UM=30,ab=Math.abs,sn=Math.sin;
 /* z, dz = [∂z/∂x₁, ∂z/∂x₂] for the curve (c) and the plain line (l); g = the equation without the input, r = bound of the unknown term, d = the unknown term, ax = axis of the input */
 const SY={
  p:{t:'ẋ₁ = x₁² + x₂ (parabola)',ax:1,g:(x,y)=>x*x+y,d:(x,y,a)=>a*sn(x),r:x=>2*ab(sn(x)),c:[(x,y,K)=>y+x*x+K*x,(x,y,K)=>[2*x+K,1]],l:[(x,y,K)=>y+K*x,(x,y,K)=>[K,1]],i:[1.4,1],n:'x₂ = −x₁² − Kx₁',X:[-3,3],Y:[-6,4]},
  o:{t:'ẋ₁ = x₁ + x₂³ (třetí odmocnina)',ax:1,g:(x,y)=>x+y*y*y,d:(x,y,a)=>a*x,r:x=>2*ab(x),c:[(x,y,K)=>y*y*y+(K+1)*x,(x,y,K)=>[K+1,3*y*y]],l:[(x,y,K)=>y+K*x,(x,y,K)=>[K,1]],i:[1.5,1.3],n:'x₂³ = −(K + 1)x₁',X:[-3,3],Y:[-3,3]},
  s:{t:'ẋ₂ = x₂² + x₁ (ležatá parabola)',ax:0,g:(x,y)=>y*y+x,d:(x,y,a)=>a*sn(y),r:(x,y)=>2*ab(sn(y)),c:[(x,y,K)=>x+y*y+K*y,(x,y,K)=>[1,2*y+K]],l:[(x,y,K)=>x+K*y,(x,y,K)=>[1,K]],i:[1,1.4],n:'x₁ = −x₂² − Kx₂',X:[-6,4],Y:[-3,3]},
  h:{t:'ẋ₁ = −x₁³ + x₂ (člen, který pomáhá)',ax:1,g:(x,y)=>-x*x*x+y,d:(x,y,a)=>a*sn(x),r:x=>2*ab(sn(x)),c:[(x,y,K)=>y-x*x*x+K*x,(x,y,K)=>[K-3*x*x,1]],l:[(x,y,K)=>y+K*x,(x,y,K)=>[K,1]],i:[1.5,2],n:'x₂ = x₁³ − Kx₁',X:[-2,2],Y:[-4,4]}};
 const Z=(x,y,v)=>SY[v.s][v.r][0](x,y,v.K);
 const U=(x,y,v)=>{const q=SY[v.s],D=q[v.r][1](x,y,v.K),b=Math.max(D[q.ax],1e-4)/* 3x₂² may vanish */;return clamp(-D[1-q.ax]*q.g(x,y)/b-(q.r(x,y)+B)*clamp(Z(x,y,v)/F,-1,1),-UM,UM)};
 const ln=v=>v.s==='s'?'x₁ = −Kx₂':'x₂ = −Kx₁';
 S.phase(h,{f:(x,y,v)=>{const q=SY[v.s],a=q.d(x,y,v.a)+U(x,y,v),b=q.g(x,y);return q.ax?[b,a]:[a,b]},stream:true,x:v=>SY[v.s].X,y:v=>SY[v.s].Y,init:[SY.p.i],T:10,sec:8,dt:.002,eq:()=>[],
  controls:[{id:'s',label:'rovnice bez vstupu',value:'p',options:Object.entries(SY).map(([k,s])=>[k,s.t])},{id:'r',label:'rozhraní',value:'c',options:[['c','křivka podle návrhu'],['l','obyčejná přímka']]},{id:'K',label:'rychlost klouzání \\(K\\)',min:.6,max:2,step:.1,value:1,digits:2},{id:'a',label:'skutečný parametr \\(a\\)',min:-2,max:2,step:.1,value:1,digits:2}],
  onControl:(v,id)=>id==='s'?{init:[SY[v.s].i]}:null,
  curves:v=>[{f:(x,y)=>Z(x,y,v),c:4,w:2.6,dash:true,leg:'rozhraní z = 0'}],
  time:[{label:'x_1(t)',y:[{f:x=>x}],lim:[-6,6]},{label:'x_2(t)',y:[{f:(x,y)=>y}],lim:[-6,6]},{label:'zásah u(t)',y:[{f:U,c:6}],lim:[-32,32]}],
  out:(r,v)=>{const q=r[0],n=q.x.length-1,e=Math.hypot(q.x[n],q.y[n]),away=q.end==='far'||e>4,ok=!away&&e<.5;return `Rozhraní: ${v.r==='c'?SY[v.s].n:ln(v)}. Stav: ${vd(ok?true:away?false:null,ok?'dojel do počátku':away?'utekl':'zastavil se vedle počátku')}`}})});

/* ---------- 21: step of the solver ---------- */
hot('w-solv',host=>{const box=mk(host),c=mk(host),out=line(host);const v=S.ui.controls(box,[{id:'h',label:'krok výpočtu',min:.02,max:.4,step:.01,value:.2,unit:'s',digits:2}],()=>draw());
 function draw(){const f=h=>{const o=[];let x=1,t=0;while(t<=5){o.push([t,x]);x+=h*(-sgn(x)+.3);t+=h}return o},A=f(v.h);S.plot(c,{h:240,x:{label:'t [s]',min:0,max:5},y:{label:'x(t)',min:-.6,max:1.2},series:[{data:A,c:1,label:'zvolený krok'},{data:f(.01),c:4,thin:true,label:'krok 0,01 s'}],legend:true});
  const t=A.filter(q=>q[0]>2.5).map(q=>q[1]);out(`Rozkmit na konci ${nv(Math.max(...t)-Math.min(...t),2)}. Poloviční krok dá zhruba poloviční kmity, takže je vyrobil výpočet.`)}draw()});

/* ---------- 22: recursive least squares; everything is sampled, so it is drawn as stairs. P(0) is small on purpose: with the usual 1000 the start would take three samples ---------- */
hot('w-ident',host=>{const box=mk(host),c1=mk(host),c2=mk(host),c3=mk(host),out=line(host),N=160,CH=80,P0=.2;const v=S.ui.controls(box,[{id:'l',label:'zapomínání \\(\\lambda\\)',min:.85,max:1,step:.005,value:.95,digits:3},{id:'s',label:'velikost šumu',min:0,max:.1,step:.005,value:.03,digits:3},{id:'u',label:'vstup',value:'r',options:[['r','náhodně přepínaný (pestrý)'],['k','konstantní']]}],()=>draw());
 function draw(){let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,g=()=>R()+R()+R()+R()-2;const A=[],B=[],U=[],Y=[],k1=v.u==='k';let y=0,u=1,a=0,b=0,P=[P0,0,0,P0];
  for(let k=0;k<=N;k++){if(k){const f=[-y,u];y=(k<CH?.8:.6)*y+.5*u+v.s*2*g();const Pf=[P[0]*f[0]+P[1]*f[1],P[2]*f[0]+P[3]*f[1]],d=v.l+f[0]*Pf[0]+f[1]*Pf[1],e=y-f[0]*a-f[1]*b;a+=Pf[0]/d*e;b+=Pf[1]/d*e;P=[(P[0]-Pf[0]*Pf[0]/d)/v.l,(P[1]-Pf[0]*Pf[1]/d)/v.l,(P[2]-Pf[1]*Pf[0]/d)/v.l,(P[3]-Pf[1]*Pf[1]/d)/v.l].map(z=>clamp(z,-1e7,1e7));if(!k1&&R()<.3)u=-u}A.push([k,a]);B.push([k,b]);U.push([k,u]);Y.push([k,y])}
  const x={min:0,max:N,step:20},ln=[{x:CH,c:2}];
  S.plot(c1,{h:120,left:58,x:{label:'',...x},y:{label:'vstup u(k)',min:-1.5,max:1.5,step:1},lines:ln,series:[{data:U,c:6,step:true}]});
  S.plot(c2,{h:190,left:58,x:{label:'',...x},y:{label:'výstup y(k)',min:k1?-.4:-2.5,max:k1?3.2:2.5,step:1},lines:ln,series:[{data:Y,c:3,step:true}]});
  S.plot(c3,{h:290,left:58,x:{label:'číslo vzorku k',...x},y:{label:'odhad parametrů',min:k1?-1.7:-1.2,max:k1?2.6:1.1,step:k1?1:.5},lines:[{x:CH,c:2,label:'soustava se změní'}],series:[{data:[[0,-.8],[CH,-.6],[N,-.6]],c:1,dash:'dash',thin:true,step:true,label:'skutečné a₁'},{data:A,c:1,step:true,label:'odhad a₁'},{data:[[0,.5],[N,.5]],c:4,dash:'dash',thin:true,label:'skutečné b₁'},{data:B,c:4,step:true,label:'odhad b₁'}],legend:true});
  out(`Na konci: \\(a_1\\) = ${nv(a,3,{sign:true,w:6})} (správně −0,6), \\(b_1\\) = ${nv(b,3,{sign:true,w:6})} (správně +0,5).`)}draw()});
}
