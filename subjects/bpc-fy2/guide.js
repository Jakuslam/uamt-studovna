/* BPC-FY2 – data for the shared parts of the guide (engine/guide.js), interactive parts below */
Studovna.guide={
/* required: [group, [[item, anchor], …]] – the author's choice of core principles, not an official list */
required:[
 ['Termodynamika',[
  ['Proč se teplota ledu ve vodě nemění, dokud neroztaje, a jak z toho poskládat kalorimetrickou rovnici','kalorimetrie'],
  ['Co je teplota z pohledu molekul a proč vnitřní energie ideálního plynu závisí jen na ní','plyn'],
  ['První zákon se znaménky: co znamená Q, W a ΔU a kdy je které nulové','deje'],
  ['Proč je adiabata v diagramu p–V strmější než izoterma','pv'],
  ['Proč teplo samo teče z teplého do studeného, vyložené počtem možností','molekuly-v-krabici'],
  ['Proč žádný motor nepřemění všechno teplo na práci','motor']]],
 ['Kmity a vlny',[
  ['Z jaké podmínky vznikne harmonický kmit a proč perioda nezávisí na amplitudě','oscilator'],
  ['Kde má kmitající těleso největší rychlost, zrychlení, kinetickou a potenciální energii','energie-kmitu'],
  ['Co přesně se ve vlně posouvá a čím se liší rychlost vlny od rychlosti bodu','postupna'],
  ['Kdy se dvě vlny zesílí, kdy zruší a kam se poděla energie','superpozice'],
  ['Proč se na strunu vejdou jen některé vlny','mody']]],
 ['Optika',[
  ['Co kmitá ve světle a jak na sobě závisí E, B a směr šíření','em-vlna'],
  ['Proč třetí filtr mezi dvěma zkříženými světlo zase pustí','malus'],
  ['Proč se paprsek na rozhraní zlomí a kdy se odrazí celý','snell'],
  ['Kdy odraz obrátí fázi a jak z toho určit barvu tenké vrstvy','tenka-vrstva'],
  ['Proč užší štěrbina dá širší obrazec a proč tentýž vzorec dává jednou tmu a podruhé světlo','sterbina']]],
 ['Moderní fyzika',[
  ['Proč klasická fyzika předpověděla nekonečné záření a co opravil Planck','cerne-teleso'],
  ['Čtyři pozorování u fotoefektu, která vlna nevysvětlí','fotoefekt'],
  ['Co znamená |ψ|² a proč elektrony po jednom vytvoří proužky','po-jednom'],
  ['Proč neurčitost není chyba přístroje','neurcitost'],
  ['Hladiny v jámě na tři řádky: půlvlny → hybnost → energie','jama'],
  ['Jak ze dvou hladin spočítat vlnovou délku a proč jsou energie v atomu záporné','hladiny-vodiku'],
  ['Pauliho princip a proč bez něj není periodická tabulka','pauli']]]
],
/* exam: topics in own words, mapped to the chapters */
exam:[
 ['Termodynamika',[['Teplota, teplo, skupenské změny, roztažnost a přenos tepla','teplo'],['Ideální plyn: stavová rovnice, tlak z nárazů molekul, Maxwellovo rozdělení','plyn'],['Stupně volnosti, tepelné kapacity plynu a proč je C<sub>p</sub> větší než C<sub>V</sub>','cp-cv'],['První zákon a čtyři základní děje: průběh, Q, W, ΔU','deje'],['Práce a teplo v uzavřeném cyklu z diagramu p–V','cyklus'],['Druhý zákon, vratné a nevratné děje, entropie a její výpočet','entropie'],['Entropie jako počet možností a třetí zákon','treti-zakon'],['Tepelné motory, chladničky, Carnotův cyklus a jeho účinnost','stroje']]],
 ['Kmity a vlny',[['Harmonický oscilátor: rovnice, výchylka, rychlost, zrychlení, energie','kmity'],['Pružina, matematické a fyzické kyvadlo, obvod LC','oscilatory'],['Tlumené kmity: slabé, kritické a silné tlumení','utlum'],['Nucené kmity a rezonance','rezonance'],['Postupná vlna: rovnice, vlnočet, fázová rychlost, energie a intenzita','vlny'],['Interference, stojaté vlny a vlastní kmity','skladani'],['Rázy (zázněje)','razy'],['Dopplerův jev a rázová vlna','doppler']]],
 ['Optika',[['Maxwellovy rovnice a elektromagnetická vlna','svetlo'],['Poyntingův vektor, hustota energie, tlak záření','poynting'],['Polarizace, Malusův a Brewsterův zákon, dvojlom','polarizace'],['Zákon lomu, úplný odraz, Fermatův princip, disperze','lom'],['Čočky, zrcadla a optické přístroje','cocky'],['Youngův pokus, koherence, intenzita proužků','interference'],['Tenké vrstvy, klín, Newtonovy kroužky, interferometry','tenka-vrstva'],['Difrakce na štěrbině, dvojštěrbině, mřížce a kruhovém otvoru','difrakce'],['Rozlišovací schopnost, holografie','rayleigh']]],
 ['Moderní fyzika',[['Záření černého tělesa a Planckova hypotéza','kvanta'],['Fotoelektrický a Comptonův jev','foton'],['De Broglieho vlny, vlnová funkce, relace neurčitosti','vlnacastice'],['Schrödingerova rovnice, nekonečná a konečná jáma','jama'],['Tunelový jev a jeho využití','tunel'],['Atom vodíku, spektrum, kvantová čísla, spin, Pauliho princip','atom'],['Absorpce, emise, laser','laser'],['Pásová teorie, vodivost, polovodiče','pasy']]]
],
cardTopics:{teplo:'Teplo a plyn',dva:'Děje, entropie, stroje',vlny:'Kmity a vlny',optika:'Optika',kvanta:'Kvanta a vlny hmoty',atom:'Atom a látka'},
/* cards: [topic, core 0/1, question, answer] */
cards:[
 ['teplo',1,'Jaký je rozdíl mezi teplotou, teplem a vnitřní energií?','Teplota říká, jakou energii má <b>průměrná</b> molekula. Vnitřní energie je energie <b>všech</b> molekul dohromady. Teplo je energie, která právě <b>přechází</b> kvůli rozdílu teplot; těleso žádné teplo „nemá“.'],
 ['teplo',1,'Led taje v teplé vodě. Proč se jeho teplota nemění?','Dodaná energie trhá vazby mezi molekulami a nezrychluje je. Teplota (pohyb molekul) proto stojí, dokud je co trhat.'],
 ['teplo',0,'Jak začneš příklad „led do vody“?','Porovnám dvě tepla: kolik voda vydá do 0 °C a kolik led potřebuje na ohřátí do 0 °C a na úplné roztátí. Teprve podle toho píšu rovnici. Když led neroztaje celý, výsledná teplota je 0 °C.'],
 ['teplo',0,'Deska má otvor a zahřeješ ji. Co se stane s otvorem?','Zvětší se, stejně jako kdyby byl z téhož materiálu. Všechny vzdálenosti rostou ve stejném poměru.'],
 ['teplo',0,'Tři způsoby přenosu tepla a co každý potřebuje?','Vedení: dotyk, látka stojí. Proudění: látka teče a teplo veze. Záření: nic, jde i vakuem, a roste s T⁴.'],
 ['teplo',1,'Odkud se bere tlak plynu?','Z nárazů molekul na stěnu. Rychlejší molekula narazí častěji a zároveň silněji, proto je tlak úměrný v², a tedy teplotě.'],
 ['teplo',1,'Na čem závisí vnitřní energie ideálního plynu?','Jen na teplotě a počtu molekul (a na počtu stupňů volnosti). Ne na objemu, tlaku ani na hmotnosti molekul, protože molekuly na sebe nepůsobí.'],
 ['teplo',0,'Vodík a kyslík mají stejnou teplotu. Co mají molekuly stejné a co ne?','Stejnou průměrnou posuvnou energii 3kT/2. Rychlost ne: vodík je 16krát lehčí, takže je 4krát rychlejší.'],
 ['teplo',0,'Co se stane s Maxwellovým rozdělením po ohřátí?','Vrchol se posune k větší rychlosti a sníží se, plocha pod křivkou zůstane 1. Přibude hlavně rychlých molekul.'],
 ['teplo',0,'Proč je C<sub>p</sub> větší než C<sub>V</sub>?','Při stálém tlaku se plyn rozpíná a část tepla odejde jako práce. Na jeden mol a kelvin je to přesně R: C<sub>p</sub> = C<sub>V</sub> + R.'],
 ['dva',1,'Co znamenají znaménka v ΔU = Q − W?','Q &gt; 0: teplo jde dovnitř. W &gt; 0: plyn koná práci (rozpíná se). ΔU &gt; 0: plyn se ohřál.'],
 ['dva',1,'Co je nulové při izochorickém, izotermickém a adiabatickém ději?','Izochorický: W = 0. Izotermický: ΔU = 0, takže Q = W. Adiabatický: Q = 0, takže práci platí vnitřní energie.'],
 ['dva',0,'Proč je adiabata strmější než izoterma?','Při rozpínání po adiabatě se plyn navíc ochladí. Tlak tedy klesá ze dvou důvodů: větší objem a nižší teplota.'],
 ['dva',1,'Co znamená plocha uvnitř cyklu v diagramu p–V?','Práce za jeden oběh. Po směru hodin ji plyn vykoná (motor), proti směru ji spotřebuje (chladnička). ΔU za cyklus je nula.'],
 ['dva',1,'Vlastními slovy: co je entropie?','Míra počtu způsobů, kterými se dá stav uspořádat: S = k ln W. Soustava skončí ve stavu s nejvíc možnostmi prostě proto, že jich je nejvíc.'],
 ['dva',0,'Plyn se ochladil a jeho entropie klesla. Porušil druhý zákon?','Ne. Druhý zákon mluví o <b>izolované</b> soustavě. Okolí teplo přijalo a jeho entropie vzrostla víc.'],
 ['dva',0,'Jak spočítáš změnu entropie u nevratného děje?','Entropie je stavová veličina, takže záleží jen na začátku a konci. Najdu <b>vratnou</b> cestu mezi stejnými stavy a po ní integruju dQ/T.'],
 ['dva',1,'Proč motor nemůže mít účinnost 100 %?','Z horké lázně si odebral teplo, a tím i entropii. Musí ji někam odložit, a to umí jen tak, že část tepla předá chladné lázni.'],
 ['dva',0,'Čím zvýšíš Carnotovu účinnost víc: ohřátím horké lázně o 50 K, nebo ochlazením studené o 50 K?','Ochlazením studené. Účinnost je 1 − T<sub>S</sub>/T<sub>H</sub> a stejná změna víc pohne menším číslem.'],
 ['vlny',1,'Jaká vlastnost síly dělá z pohybu harmonický kmit?','Síla vrací těleso zpět a je <b>přímo úměrná výchylce</b>: a = −ω²x. Kde tuhle rovnici uvidíš, tam ω přečteš u x.'],
 ['vlny',1,'Dvakrát zvětšíš amplitudu. Co se stane s periodou, rychlostí a energií?','Perioda se nezmění, největší rychlost se zdvojnásobí a energie se zčtyřnásobí.'],
 ['vlny',0,'Kde má těleso na pružině největší zrychlení?','V krajních polohách, tam je i největší síla. Rychlost je tam nulová. V rovnovážné poloze je to naopak.'],
 ['vlny',0,'Co je kritické tlumení a k čemu je?','Hranice mezi kmitáním a pomalým plížením (δ = ω). Soustava se vrátí nejrychleji bez překmitu: tlumiče aut, ručičky přístrojů.'],
 ['vlny',0,'Proč rezonance rozhoupe soustavu tak moc?','Síla působí ve fázi s rychlostí, takže energii pořád přidává. Růst zastaví až tlumení.'],
 ['vlny',1,'Čím se liší rychlost vlny a rychlost bodu na struně?','Vlna (tvar) běží stále stejnou rychlostí v = λf, kterou určuje prostředí. Bod kmitá na místě, jeho rychlost se mění a největší je ωy<sub>m</sub>.'],
 ['vlny',0,'Jak z rovnice y = y<sub>m</sub> sin(kx + ωt) poznáš směr?','Znaménka u x a t jsou stejná, takže vlna běží <b>doleva</b>. Aby fáze zůstala stejná, musí s rostoucím t klesat x.'],
 ['vlny',1,'Dvě stejné vlny se sejdou ve fázi. Kolikrát vzroste intenzita?','Čtyřikrát: amplituda dvakrát a intenzita je její druhá mocnina. Energie se nevytvořila, jinde zase chybí.'],
 ['vlny',1,'Čím se stojatá vlna liší od postupné?','Uzly stojí, energii nikam nepřenáší. Všechny body mezi dvěma uzly kmitají ve fázi, každý jinou amplitudou.'],
 ['vlny',0,'Jaké frekvence má píšťala na jednom konci zavřená?','Jen liché násobky v/4L: 1, 3, 5… U zavřeného konce je uzel, u otevřeného kmitna, vejde se lichý počet čtvrtvln.'],
 ['vlny',0,'Jedoucí houkačka zvýší výšku tónu před sebou. Mění se rychlost zvuku?','Ne, tu určuje vzduch. Zkrátí se vlnová délka, protože zdroj svoje vlny dohání.'],
 ['optika',1,'Jak spolu souvisí E a B ve světle?','Jsou na sebe kolmé, kolmé i na směr šíření, kmitají ve fázi a platí E = cB.'],
 ['optika',0,'Proč tlačí světlo na zrcadlo dvakrát víc než na černou plochu?','Od zrcadla se hybnost obrátí, takže změna je dvojnásobná: 2I/c proti I/c.'],
 ['optika',1,'Nepolarizované světlo projde dvěma filtry s úhlem 60° mezi osami. Kolik zbyde?','První filtr pustí polovinu, druhý cos²60° = 1/4. Zbyde osmina.'],
 ['optika',0,'Co platí pro odražený a lomený paprsek v Brewsterově úhlu?','Jsou na sebe kolmé. Odražené světlo je úplně polarizované, kolmo na rovinu dopadu.'],
 ['optika',1,'Světlo vejde do skla. Co se změní: frekvence, rychlost, vlnová délka?','Rychlost a vlnová délka se zmenší n-krát. Frekvence zůstane, protože ji určuje zdroj.'],
 ['optika',0,'Kdy může nastat úplný odraz?','Jen když světlo jde z hustšího prostředí do řidšího a úhel dopadu je větší než mezní.'],
 ['optika',1,'Proč spolu dvě žárovky neinterferují?','Nejsou koherentní. Rozdíl fází se mění náhodně asi stomilionkrát za sekundu a oko vidí jen průměr.'],
 ['optika',0,'Youngův pokus ponoříš do vody. Co udělají proužky?','Přiblíží se k sobě, protože vlnová délka se zkrátí 1,33krát.'],
 ['optika',1,'Kdy odraz obrátí vlnu?','Když se odráží od opticky <b>hustšího</b> prostředí. Lom fázi neobrací nikdy.'],
 ['optika',0,'Proč je velmi tenká mýdlová blána v odrazu černá?','Dráhový rozdíl je skoro nula, ale jeden ze dvou odrazů obrátil fázi. Paprsky se zruší pro všechny barvy.'],
 ['optika',1,'a sin θ = mλ a d sin θ = mλ. Co je tma a co světlo?','Jedna štěrbina (a): tma. Dvě štěrbiny nebo mřížka (d): světlo.'],
 ['optika',0,'Na čem závisí počet proužků uvnitř hlavního difrakčního maxima?','Jen na poměru d/a. Vlnová délka ani vzdálenost stínítka ho nezmění.'],
 ['optika',0,'Co udělá s mřížkou větší počet osvětlených vrypů?','Maxima zůstanou na místě, zúží se a zjasní. Mřížka rozliší bližší barvy (R = Nm).'],
 ['kvanta',1,'Co Planck předpokládal a proč to pomohlo?','Energie se předává jen po celých kouscích hf. Krátká vlna má kousek hf velký a tepelná energie kT na něj většinou nestačí. Proto těleso na krátkých vlnách skoro nezáří.'],
 ['kvanta',0,'Těleso zahřeješ z 3000 K na 6000 K. Co se stane se zářením?','Celkový výkon vzroste 16krát (T⁴) a vrchol se posune na poloviční vlnovou délku.'],
 ['kvanta',1,'Zdvojnásobíš intenzitu světla na fotokatodě. Co se změní?','Elektronů vyletí dvakrát víc. Jejich energie ani brzdné napětí se nezmění, protože každý foton je pořád stejný.'],
 ['kvanta',0,'Na čem závisí Comptonův posun?','Jen na úhlu rozptylu. Nezávisí na vlnové délce ani na látce. Největší je při odrazu zpět.'],
 ['kvanta',1,'Co se u elektronu vlní?','Nic hmotného. Vlnová funkce ψ slouží k výpočtu a měřit jde jen |ψ|², hustota pravděpodobnosti, kde elektron najdeš.'],
 ['kvanta',0,'Urychlíš elektrony. Co se stane s jejich difrakčním obrazcem?','Zúží se. Větší hybnost znamená kratší vlnu, a ta se ohýbá míň.'],
 ['kvanta',1,'Můžeš přesně znát x a zároveň p<sub>y</sub>?','Ano. Relace neurčitosti spojuje jen složky podél <b>stejné</b> osy.'],
 ['kvanta',1,'Proč nemůže mít částice v jámě nulovou energii?','Nulová energie by znamenala přesně nulovou hybnost, a přitom víme, že částice je v jámě. To odporuje relaci neurčitosti. A taky: nejmíň jedna půlvlna se vejít musí.'],
 ['kvanta',0,'Jámu zúžíš na polovinu. Co udělají hladiny a barva vyzářeného světla?','Energie i jejich rozdíly vzrostou čtyřikrát, vlnová délka fotonů klesne na čtvrtinu.'],
 ['kvanta',0,'Ztratí elektron při tunelování energii?','Ne. Za bariérou má stejnou energii i vlnovou délku. Menší je jen pravděpodobnost, že tam je.'],
 ['atom',1,'Proč jsou energie elektronu v atomu záporné?','Nula patří volnému elektronu. Vázaný má méně a rozdíl do nuly musíš dodat, abys ho utrhl.'],
 ['atom',1,'Jak vznikne čára ve spektru vodíku?','Elektron přeskočí mezi dvěma hladinami a rozdíl energií odnese jeden foton: hf = E<sub>vyšší</sub> − E<sub>nižší</sub>.'],
 ['atom',0,'Kolik různých fotonů může vyzářit vodík, který klesá z n = 4?','Šest: 4→3, 4→2, 4→1, 3→2, 3→1, 2→1.'],
 ['atom',0,'Jaká l a m<sub>l</sub> jsou možná pro n = 3?','l = 0, 1, 2. Pro každé l je m<sub>l</sub> od −l do +l, tedy 1 + 3 + 5 = 9 stavů a se spinem 18.'],
 ['atom',1,'Co říká Pauliho princip?','V jednom atomu nemají dva elektrony všechna čtyři kvantová čísla stejná.'],
 ['atom',1,'Čím se liší stimulovaná a spontánní emise?','Spontánní nastane sama, foton letí náhodně. Stimulovanou vyvolá jiný foton a nový je jeho přesná kopie.'],
 ['atom',0,'Proč laser nejde postavit na dvou hladinách?','Čerpání shazuje atomy stejně ochotně, jako je zvedá. Nejvýš dosáhneš poloviny nahoře, nikdy převahy.'],
 ['atom',1,'Proč plný pás nevede proud?','Aby elektron zrychlil, potřebuje volnou hladinu kousek nad sebou. V plném pásu žádná není.'],
 ['atom',0,'Proč odpor kovu s teplotou roste a polovodiče klesá?','V kovu je nosičů pořád stejně a mříž jim víc překáží. V polovodiči teplota vyrábí nové nosiče, a to převáží.'],
 ['atom',0,'Je polovodič typu N záporně nabitý?','Ne. Příměs přinesla elektron i proton navíc, celek je neutrální. N označuje většinové nosiče.']
]};

/* ============================================================ interactive parts */
{
const S=window.Studovna,D=document,$=id=>D.getElementById(id),nv=S.nv,nf=S.num,PI=Math.PI;
const hot=(id,f)=>{const e=$(id);if(!e)return;S.whenHot?S.whenHot(e,()=>f(e)):f(e)};
const ctl=(id,defs,cb)=>S.ui.controls($(id),defs,cb);
const say=(id,h)=>{const e=$(id);if(!e)return;e.innerHTML=h;if(/\\\(/.test(h)&&S.typeset)S.typeset(e)};
const lin=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
const fnPts=(f,a,b,n=300)=>lin(a,b,n).map(x=>[x,f(x)]);
/* constants (SI) */
const R=8.314,kB=1.380649e-23,NA=6.022e23,h=6.62607e-34,hb=h/(2*PI),c0=2.998e8,me=9.109e-31,eV=1.602177e-19,HC=1239.84;
/* visible colour of a wavelength in nm as rgb – data colour, therefore not a theme token */
const wl=l=>{let r=0,g=0,b=0;if(l>=380&&l<440){r=(440-l)/60;b=1}else if(l<490&&l>=440){g=(l-440)/50;b=1}else if(l<510&&l>=490){g=1;b=(510-l)/20}else if(l<580&&l>=510){r=(l-510)/70;g=1}else if(l<645&&l>=580){r=1;g=(645-l)/65}else if(l>=645&&l<=780)r=1;
 const f=l<380||l>780?0:l<420?.35+.65*(l-380)/40:l>700?.35+.65*(780-l)/80:1;return [r*f,g*f,b*f]};
const rgb=(q,k=1)=>`rgb(${q.map(x=>Math.round(255*Math.min(1,Math.max(0,x*k))**.8)).join(',')})`;
const band=l=>l<10?'rentgenové':l<380?'ultrafialové':l<=750?'viditelné':l<1e6?'infračervené':'mikrovlny a delší';
const colName=l=>l<380?'ultrafialové':l<450?'fialová':l<495?'modrá':l<570?'zelená':l<590?'žlutá':l<620?'oranžová':l<=750?'červená':'infračervené';
/* S.sim whose world fills the canvas: spec.fit = [y0, y1], optional spec.minW = smallest world width; draw reads the width as A.X or g.WX */
function wide(host,spec){const [y0,y1]=spec.fit,H=spec.h,mw=spec.minW||0;let W=6;const world=()=>{const cv=host.querySelector('canvas'),w=cv&&cv.clientWidth||700,r=w/H;W=Math.max(mw,(y1-y0)*r);const e=mw&&(y1-y0)*r<mw?(mw/r-(y1-y0))/2:0;return spec.mid?[-W/2,W/2,y0-e,y1+e]:[0,W,y0-e,y1+e]};
 const d=spec.draw;Object.defineProperty(spec,'world',{get:world,set(){}});spec.draw=(g,s,p,t)=>{g.WX=W;d(g,s,p,t)};return S.sim(host,spec)}
/* light strip above a plot, aligned with its frame: f(x) in 0…1 across the plot width; col = rgb triple or function of x */
function strip(host,{h:H=54,f,col,plot}){const fr=plot.querySelector('.pl-frame'),sv=fr&&fr.ownerSVGElement,q=sv&&sv.viewBox.baseVal.width?(sv.clientWidth||sv.viewBox.baseVal.width)/sv.viewBox.baseVal.width:1,left=fr?+fr.getAttribute('x')*q:52,wd=fr?+fr.getAttribute('width')*q:0;let cv=host._cv;if(!cv){cv=host._cv=D.createElement('canvas');cv.style.cssText='display:block;width:100%;margin-top:10px';cv.setAttribute('role','img');cv.setAttribute('aria-label','Obraz na stínítku');host.appendChild(cv);
  if(window.ResizeObserver)new ResizeObserver(()=>{const w=cv.clientWidth;if(w&&w!==host._w)host._dr&&host._dr()}).observe(cv)}
 host._dr=()=>{const W=host._w=Math.max(200,cv.clientWidth||600);cv.width=W;cv.height=H;cv.style.height=H+'px';const x=cv.getContext('2d'),n=Math.round(wd||W-66);x.clearRect(0,0,W,H);
  for(let i=0;i<n;i++){const u=i/(n-1),v=f(u);x.fillStyle=Array.isArray(v)?rgb(v):rgb(col,Math.min(1,v));x.fillRect(left+i,0,1.2,H)}};host._dr()}
/* canvas text with a subscript: tx(g, x, y, 'Q', 'H', ' = 5 J', opts) */
function tx(g,x,y,a,b,r,o={}){const n=o.size||13,k=g.ctx,f=(w,q)=>{k.font=`${o.bold?600:400} ${q}px Inter,system-ui,sans-serif`;return k.measureText(w).width};k.save();const A=f(a,n),B=f(b,n*.75),C=f(r,n);k.restore();let dx=o.align==='center'?-(A+B+C)/2:o.align==='right'?-(A+B+C):0;const O={...o,align:'left',size:n};dx+=o.dx||0;g.text(x,y,a,{...O,dx});g.text(x,y,b,{...O,dx:dx+A,dy:n*.32,size:n*.75});if(r)g.text(x,y,r,{...O,dx:dx+A+B+1})}
/* thick arrow with a flat tail and a triangular head, w in px */
function pipe(g,x1,y1,x2,y2,w,c){const ax=g.px(x1),ay=g.py(y1),bx=g.px(x2),by=g.py(y2),L=Math.hypot(bx-ax,by-ay)||1,u=[(bx-ax)/L,(by-ay)/L],n=[-u[1],u[0]],h=w/2,H=Math.min(L*.5,9+w*.25),W=h+5,q=(s,o)=>[ax+u[0]*s+n[0]*o,ay+u[1]*s+n[1]*o],k=g.ctx;k.save();k.beginPath();[q(0,h),q(L-H,h),q(L-H,W),q(L,0),q(L-H,-W),q(L-H,-h),q(0,-h)].forEach((p,i)=>i?k.lineTo(...p):k.moveTo(...p));k.closePath();k.fillStyle=S.color(c);k.globalAlpha=.85;k.fill();k.restore()}
/* a·10^b as a live value of a fixed width */
const sc=(x,d=1,w=10)=>{let b=Math.floor(Math.log10(x)),a=x/10**b;if(+a.toFixed(d)>=10){a/=10;b++}return `<b class="nv" style="min-width:${w}ch">${nf(a,d)}·10<sup>${b<0?'−':''}${Math.abs(b)}</sup></b>`};
/* S.plot for this subject: straight segments between a few points are filled in, so that the hover readout moves
   smoothly along them instead of jumping from corner to corner (the corners stay exact) */
const dense=d=>{if(d.length>1&&d.every((p,i)=>!i||p[0]<=d[i-1][0])&&d[0][0]>d[d.length-1][0])d=[...d].reverse();if(d.length>350)return d;const w=Math.abs(d[d.length-1][0]-d[0][0])/300||1,o=[];d.forEach((p,i)=>{if(i){const q=d[i-1],n=Math.min(400,Math.floor(Math.abs(p[0]-q[0])/w));for(let k=1;k<n;k++)o.push([q[0]+(p[0]-q[0])*k/n,q[1]+(p[1]-q[1])*k/n])}o.push(p)});return o};
/* a curve that ends inside the picture has no value outside its ends: NaN right behind them hides it from the readout there */
const ends=(d,x)=>{if(d.length<2||!d.every((p,i)=>!i||p[0]>=d[i-1][0]))return d;const e=(x.max-x.min)*1e-6,a=d[0][0],b=d[d.length-1][0];return [...(a>x.min+e?[[a-e,NaN]]:[]),...d,...(b<x.max-e?[[b+e,NaN]]:[])]};
const plot=(host,sp)=>{const X=sp.series.flatMap(s=>s.data.map(p=>p[0])).filter(isFinite),x={min:sp.x.min??Math.min(...X),max:sp.x.max??Math.max(...X)};S.plot(host,{...sp,series:sp.series.map(s=>({...s,data:s.tip===false?s.data:ends(dense(s.data),x)}))})};
/* legend in the corner of a canvas, line spacing in px: leg(g, x, y, [[text, colour], …]) */
const leg=(g,x,y,L)=>L.forEach(([s,c],i)=>g.text(x,y,s,{c,bold:true,size:12,dy:10+i*16}));
/* plot labels pushed away from the middle of a closed path: out([[x, y, text, c], …]) → notes */
const out=P=>{const m=k=>P.map(p=>p[k]),sp=k=>[(Math.min(...m(k))+Math.max(...m(k)))/2,(Math.max(...m(k))-Math.min(...m(k)))||1],[cx,wx]=sp(0),[cy,wy]=sp(1);return P.map(([x,y,text,c])=>{const u=(x-cx)/wx,v=(y-cy)/wy,q=Math.hypot(u,v)||1;return {x,y,text,c,anchor:'middle',dx:14*u/q,dy:4-14*v/q}})};
/* energy bars around a common zero */
function bars(host,rows,max){host.classList.add('ebar');host.innerHTML=rows.map(r=>{const w=Math.min(50,Math.abs(r.v)/max*50);return `<div><span>${r.l}</span><i><u style="left:${r.v<0?50-w:50}%;width:${w}%;background:var(--c${r.c})"></u></i><b>${nv(r.v,r.d??0,{sign:true,w:6})} ${r.u||'J'}</b></div>`}).join('')}

/* ---------- header: standing wave as a motif ---------- */
hot('w-nit',host=>{const name=['','struna: základní tón','struna: 2. harmonická','struna: 3. harmonická','struna: 4. harmonická','struna: 5. harmonická'];
 const upd=p=>say('w-nit-out',`<b>${p.n}</b> ${p.n===1?'půlvlna':p.n<5?'půlvlny':'půlvln'}. Struna zní na ${nv(p.n,0)}násobku základní frekvence, elektron v jámě má ${nv(p.n*p.n,0,{w:2})}násobek nejnižší energie.`);
 const A=wide(host,{fit:[-.34,.34],h:170,alt:'Stojatá vlna mezi dvěma stěnami',controls:[{id:'n',label:'počet půlvln \\(n\\)',min:1,max:5,step:1,int:true,value:2}],step:()=>{},dt:.02,onControl:(s,p)=>upd(p),
  draw(g,s,p,t){const a=.24*Math.cos(2*PI*t*(.35+.12*p.n));const L=g.WX-.12,X=q=>.06+q*L,cv=f=>fnPts(f,0,1,160).map(q=>[X(q[0]),q[1]]);g.line(X(0),-.3,X(0),.3,{w:4,c:'mut'});g.line(X(1),-.3,X(1),.3,{w:4,c:'mut'});
   g.path(cv(x=>.24*Math.sin(p.n*PI*x)),{c:'mut',w:1,dash:[4,4]});g.path(cv(x=>-.24*Math.sin(p.n*PI*x)),{c:'mut',w:1,dash:[4,4]});g.path(cv(x=>a*Math.sin(p.n*PI*x)),{c:'acc',w:3});
   for(let i=0;i<=p.n;i++)g.dot(X(i/p.n),0,{c:'c4',size:4})}});upd(A.p)});

/* ============================================================ thermodynamics */
/* ---------- calorimeter: T(Q) of both bodies ---------- */
hot('w-kal',host=>{const cv=4.19,ci=2.22,Lt=333;/* kJ/(kg K), kJ/kg */
 const v=ctl('w-kal-ctl',[{id:'mv',label:'voda',min:100,max:500,step:10,value:200,unit:'g'},{id:'Tv',label:'teplota vody',min:5,max:90,step:1,value:25,unit:'°C'},{id:'ml',label:'led',min:10,max:300,step:5,value:50,unit:'g'},{id:'Tl',label:'teplota ledu',min:-30,max:0,step:1,value:-15,unit:'°C'}],()=>draw());
 function draw(){const mv=v.mv/1000,ml=v.ml/1000,Qw=mv*cv*v.Tv,Q1=ml*ci*-v.Tl,Q2=Q1+ml*Lt;let T,Q,rest;
  if(Qw>=Q2){T=(Qw-Q2)/((mv+ml)*cv);Q=mv*cv*(v.Tv-T);rest=0}else if(Qw>=Q1){T=0;Q=Qw;rest=ml-(Qw-Q1)/Lt}else{T=0;Q=Q1;rest=ml+(Q1-Qw)/Lt}
  const X=Math.max(Q2,Q)*1.12+2,wp=[[0,v.Tv],[Qw,0],[Math.max(X,Qw),0]],ip=[[0,v.Tl],[Q1,0],[Q2,0]];if(X>Q2)ip.push([X,(X-Q2)/(ml*cv)]);
  const top=v.Tv+6,clip=ip.length===4&&ip[3][1]>top?[Q2+top*ml*cv,top]:ip[3];if(clip)ip[3]=clip;const w=Qw>X?[[0,v.Tv],[X,v.Tv-X/(mv*cv)]]:wp;
  plot(host,{h:300,x:{label:'předané teplo [kJ]',min:0,max:X},y:{label:'teplota [°C]',min:Math.min(-5,v.Tl-3),max:top},legend:true,series:[{data:w,c:2,label:'voda chladne'},{data:ip,c:1,label:'led a voda z něj'}],marks:[{x:Q,y:T,shape:'dot',c:4,size:7,label:'konec'}]});
  say('w-kal-out',`Výsledná teplota ${nv(T,1,{w:4})} °C, předané teplo ${nv(Q,1,{w:5})} kJ, ledu zbude ${nv(rest*1000,0,{w:3})} g. Voda by do 0 °C vydala ${nv(Qw,1,{w:5})} kJ, celý led na roztátí chce ${nv(Q2,1,{w:5})} kJ.`)}
 draw()});

/* ---------- gas: molecules in a cylinder + Maxwell distribution ---------- */
hot('w-plyn',host=>{const GAS=[[4,'helium (4 g/mol)'],[18,'vodní pára (18 g/mol)'],[28,'dusík (28 g/mol)'],[44,'oxid uhličitý (44 g/mol)']],N=150,plotH=$('w-plyn-p');
 const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*PI*Math.random()),sg=p=>Math.sqrt(R*p.T/(p.M/1000));
 const P=(v,s)=>4*PI*(1/(2*PI*s*s))**1.5*v*v*Math.exp(-v*v/(2*s*s));
 const upd=p=>{const s=sg(p),s0=Math.sqrt(R*300/.028),vp=Math.SQRT2*s,vm=Math.sqrt(8/PI)*s,ve=Math.sqrt(3)*s,X=Math.max(1400,4*s);
  plot(plotH,{h:240,x:{label:'rychlost v [m/s]',min:0,max:X},y:{label:'P(v) [10⁻³ s/m]',unit:'·10⁻³ s/m',min:0},legend:true,tip:true,series:[{data:fnPts(q=>1e3*P(q,s0),0,X),c:3,dash:'dash',thin:true,label:'dusík při 300 K'},{data:fnPts(q=>1e3*P(q,s),0,X),c:1,area:true,label:'nastavený plyn'}],lines:[{x:vp,c:4},{x:ve,c:2}],notes:[{x:vp,y:1e3*P(vp,s)*.5,text:'v_p',c:4,anchor:'end',dx:-5},{x:ve,y:1e3*P(ve,s)*.5,text:'v_{ef}',c:2,dx:5}]});
  say('w-plyn-out',`Nejpravděpodobnější ${nv(vp,0,{w:4})}, střední ${nv(vm,0,{w:4})}, střední kvadratická ${nv(ve,0,{w:4})} m/s. Průměrná energie molekuly ${nv(1.5*kB*p.T/eV*1000,1,{w:5})} meV. Tlak 1 molu ${nv(R*p.T/p.V,0,{w:4})} kPa.`)};
 const A=wide(host,{fit:[-.05,1.15],h:220,dt:.02,alt:'Molekuly plynu ve válci s pístem',controls:[{id:'T',label:'teplota',min:100,max:1000,step:10,value:300,unit:'K'},{id:'M',label:'plyn',options:GAS,value:28},{id:'V',label:'objem',min:10,max:40,step:1,value:25,unit:'l'}],
  init:()=>Array.from({length:N},()=>({x:Math.random(),y:Math.random(),u:gauss(),v:gauss(),w:gauss()})),onControl:(s,p)=>upd(p),
  step(s,dt,p){const k=sg(p)/700,L=p.V/10;for(const q of s){q.x+=q.u*k*dt/L;q.y+=q.v*k*dt/1.1;if(q.x<0){q.x=-q.x;q.u=-q.u}if(q.x>1){q.x=2-q.x;q.u=-q.u}if(q.y<0){q.y=-q.y;q.v=-q.v}if(q.y>1){q.y=2-q.y;q.v=-q.v}q.x=Math.min(1,Math.max(0,q.x));q.y=Math.min(1,Math.max(0,q.y))}},
  draw(g,s,p){const F=(g.WX-.5)/4,L=.02+p.V/10*F,k=sg(p);g.rect(.02,0,L-.02,1.1,{c:'mut',w:2});g.rect(L,0,.12,1.1,{c:'mut',fill:'line',w:1.5});g.line(L+.12,.55,g.WX,.55,{c:'mut',w:5});
   for(const q of s){const V=k*Math.hypot(q.u,q.v,q.w);g.dot(.06+q.x*(L-.1),.04+q.y*1.02,{c:V<350?'c1':V<800?'c3':'c2',size:3})}}});
 upd(A.p);const n=D.createElement('p');n.className='src';n.textContent='Barva molekuly: modrá pod 350 m/s, zelená do 800 m/s, červená nad 800 m/s.';host.appendChild(n)});

/* ---------- processes in the p–V diagram ---------- */
hot('w-deje',host=>{const p1=100,V1=10,T1=300,n=p1*V1/(R*T1);
 const v=ctl('w-deje-ctl',[{id:'d',label:'děj',options:[['p','izobarický (stálý tlak)'],['T','izotermický (stálá teplota)'],['V','izochorický (stálý objem)'],['S','adiabatický (bez tepla)'],['F','volná expanze do vakua']],value:'T'},{id:'f',label:'plyn',options:[[3,'jednoatomový'],[5,'dvouatomový']],value:5},
  {id:'r',label:'konečný objem \\(V_2/V_1\\)',min:.4,max:2.5,step:.05,value:2,when:q=>q.d!=='V'&&q.d!=='F'},{id:'g',label:'konečný objem \\(V_2/V_1\\)',min:1.2,max:2.5,step:.05,value:2,when:q=>q.d==='F'},{id:'q',label:'konečný tlak \\(p_2/p_1\\)',min:.4,max:2.5,step:.05,value:2,when:q=>q.d==='V'}],()=>draw());
 function draw(){const Cv=v.f/2*R,gm=(v.f+2)/v.f,r=v.d==='F'?v.g:v.r;let V2=V1*r,p2,T2,W;
  if(v.d==='p'){p2=p1;T2=T1*r;W=p1*(V2-V1)}else if(v.d==='T'||v.d==='F'){T2=T1;p2=p1/r;W=v.d==='T'?n*R*T1*Math.log(r):0}else if(v.d==='V'){V2=V1;p2=p1*v.q;T2=T1*v.q;W=0}else{p2=p1*r**-gm;T2=T1*r**(1-gm);W=-n*Cv*(T2-T1)}
  const dU=n*Cv*(T2-T1),Q=dU+W,ym=Math.max(p1,p2)*1.22,iso=T=>fnPts(x=>n*R*T/x,Math.max(2,n*R*T/ym),28,160);
  const path=v.d==='F'?[]:v.d==='V'?[[V1,p1],[V1,p2]]:fnPts(x=>v.d==='p'?p1:v.d==='T'?p1*V1/x:p1*(V1/x)**gm,V1,V2,80),ser=[{data:iso(T1),c:6,dash:'dot',thin:true,label:'izoterma T₁'}];
  if(Math.abs(T2-T1)>.5)ser.push({data:iso(T2),c:3,dash:'dot',thin:true,label:'izoterma T₂'});if(path.length)ser.push({data:path,c:1,area:v.d!=='V',label:'děj'});
  plot(host,{h:330,x:{label:'objem V [l]',min:0,max:28},y:{label:'tlak p [kPa]',min:0,max:ym},legend:true,series:ser,marks:[{x:V1,y:p1,shape:'dot',c:4,size:6,label:'1'},{x:V2,y:p2,shape:'dot',c:2,size:6,label:'2'}]});
  bars($('w-deje-bar'),[{l:'teplo dovnitř Q',v:Q,c:2},{l:'práce ven W',v:W,c:1},{l:'změna vnitřní energie ΔU',v:dU,c:3}],Math.max(1500,Math.abs(Q),Math.abs(W),Math.abs(dU)));
  say('w-deje-out',`Konec: ${nv(p2,0,{w:3})} kPa, ${nv(V2,1,{w:4})} l, ${nv(T2,0,{w:3})} K. Kontrola: Q − W = ${nv(Q,0,{sign:true,w:5})} − (${nv(W,0,{sign:true,w:5})}) = ${nv(dU,0,{sign:true,w:5})} J.`)}
 draw()});

/* ---------- entropy: molecules in two halves ---------- */
hot('w-box',host=>{const lf=[0];for(let i=1;i<=300;i++)lf[i]=lf[i-1]+Math.log(i);const lnW=(N,k)=>lf[N]-lf[k]-lf[N-k];
 const out=(s,p)=>{const N=s.m.length,k=s.m.filter(q=>!q.r).length,mx=lnW(N,Math.floor(N/2)),w=lnW(N,k)/Math.LN10;say('w-box-out',`Vlevo ${nv(k,0,{w:3})} z ${N}. Způsobů, jak to uskutečnit: <b class="nv" style="min-width:9ch">${w<6?nf(Math.round(10**w),0,{w:7}):'10<sup>'+nf(w,0,{w:2})+'</sup>'}</b>. Entropie ln W = ${nv(lnW(N,k),1,{w:5})}, největší možná ${nv(mx,1,{w:5})}. Všechny vlevo: 1 ku 2<sup>${N}</sup>.`)};
 let last=0;const A=wide(host,{fit:[-.05,1.3],h:230,dt:.02,alt:'Molekuly v levé a pravé polovině nádoby',controls:[{id:'N',label:'počet molekul',options:[[6,'6'],[20,'20'],[100,'100'],[250,'250']],value:100}],resetOnChange:['N'],
  init:p=>({m:Array.from({length:p.N},()=>({r:0,x:Math.random(),y:Math.random()})),a:0}),
  step(s,dt,p){s.a+=dt*Math.max(6,p.N*.5);while(s.a>=1){s.a--;const q=s.m[Math.floor(Math.random()*s.m.length)];q.r=1-q.r;q.x=Math.random();q.y=Math.random()}},
  draw(g,s,p){const L=g.WX-.04,H=L/2+.02;g.rect(.02,0,L,1.2,{c:'mut',w:2});g.line(H,0,H,.45,{c:'mut',w:2});g.line(H,.75,H,1.2,{c:'mut',w:2});for(const q of s.m)g.dot(.09+(q.r?L/2:0)+q.x*(L/2-.14),.07+q.y*1.06,{c:q.r?'c4':'c1',size:p.N>100?3:4});const now=performance.now();if(now-last>90){last=now;out(s,p)}},
  trace:{label:'podíl vlevo [%]',min:0,max:100,window:12,h:150,y:[{label:'vlevo',c:1,f:s=>100*s.m.filter(q=>!q.r).length/s.m.length}]}});
 out(A.st,A.p)});

/* ---------- two blocks: total entropy over all energy-conserving states ---------- */
hot('w-dve',host=>{const mc=386,TA=400,TB=300,f=T=>mc*(Math.log(T/TA)+Math.log((TA+TB-T)/TB));
 const v=ctl('w-dve-ctl',[{id:'T',label:'teplota prvního bloku',min:270,max:430,step:1,value:380,unit:'K'}],()=>draw());
 function draw(){const T=v.T,U=TA+TB-T,d=f(T),a=mc*Math.log(T/TA),b=mc*Math.log(U/TB);
  plot(host,{h:270,x:{label:'teplota prvního bloku [K]',min:260,max:440},y:{label:'změna celkové entropie [J/K]',min:-24,max:14},series:[{data:fnPts(f,262,438),c:1}],lines:[{y:0,c:2}],marks:[{x:TA,y:0,shape:'dot',c:2,size:5,label:'začátek'},{x:350,y:f(350),shape:'dot',c:3,size:5,label:'rovnováha'},{x:T,y:d,shape:'dot',c:4,size:7}]});
  say('w-dve-out',`První blok ${nv(T,0,{w:3})} K, druhý ${nv(U,0,{w:3})} K. Změna entropie ${nv(a,1,{sign:true,w:6})} + ${nv(b,1,{sign:true,w:6})} = ${nv(d,1,{sign:true,w:6})} J/K: ${S.verdict(d>=-.02,d>=-.02?'samo může nastat':'samo nenastane')}`)}
 draw()});

/* ---------- engine / refrigerator: energy flow and entropy bill ---------- */
hot('w-motor',host=>{const mo=q=>q.m==='m',fr=q=>q.m==='c';
 const calc=p=>{if(p.m==='m'){const QH=1000,W=p.W,QS=QH-W;return {TH:p.TH,TS:p.TS,QH,W,QS,dS:-QH/p.TH+QS/p.TS,lim:1-p.TS/p.TH}}const QS=1000,W=p.W2,QH=QS+W;return {TH:p.TH2,TS:p.TS2,QH,W,QS,dS:-QS/p.TS2+QH/p.TH2,lim:p.TS2/(p.TH2-p.TS2)}};
 const upd=p=>{const q=calc(p),st=Math.abs(q.dS)<.004?null:q.dS>0;say('w-motor-out',(p.m==='m'?`Účinnost ${nv(q.W/q.QH*100,1,{w:4})} %, mez podle Carnota ${nv(q.lim*100,1,{w:4})} %.`:`Chladicí faktor ${q.W>0?nv(q.QS/q.W,2,{w:5}):S.nvNone(5)}, mez ${nv(q.lim,2,{w:5})}.`)+` Entropie lázní za cyklus ${nv(q.dS,2,{sign:true,w:5})} J/K: ${S.verdict(st,st==null?'na mezi, vratný':st?'jde to':'nejde')}`)};
 const A=S.sim(host,{world:[0,10,0,6],h:300,alt:'Toky energie v tepelném stroji',controls:[{id:'m',label:'stroj',options:[['m','motor'],['c','chladnička / tepelné čerpadlo']],value:'m'},{id:'TH',label:'horká lázeň \\(T_H\\)',min:400,max:1200,step:10,value:600,unit:'K',when:mo},{id:'TS',label:'studená lázeň \\(T_S\\)',min:200,max:390,step:5,value:300,unit:'K',when:mo},{id:'W',label:'získaná práce z 1000 J',min:0,max:1000,step:10,value:400,unit:'J',when:mo},
   {id:'TH2',label:'teplá místnost \\(T_H\\)',min:290,max:330,step:1,value:298,unit:'K',when:fr},{id:'TS2',label:'chlazený prostor \\(T_S\\)',min:230,max:285,step:1,value:258,unit:'K',when:fr},{id:'W2',label:'práce na 1000 J tepla',min:0,max:600,step:5,value:300,unit:'J',when:fr}],
  draw(g,s,p){const q=calc(p),m=p.m==='m',k=1.7/1600,w=x=>Math.max(1.5,x*k*g.k);g.rect(1.2,4.9,5.2,.9,{c:'c2',w:2,fill:'pan'});g.text(3.8,5.35,`horká lázeň ${nf(q.TH,0)} K`,{align:'center',bold:true,c:'c2'});g.rect(1.2,.2,5.2,.9,{c:'c1',w:2,fill:'pan'});g.text(3.8,.65,`studená lázeň ${nf(q.TS,0)} K`,{align:'center',bold:true,c:'c1'});
   const ar=(x1,y1,x2,y2,Q,c)=>{if(Q<1)return;pipe(g,x1,y1,x2,y2,w(Q),c)};
   m?ar(3.8,4.8,3.8,3.72,q.QH,'c2'):ar(3.8,3.75,3.8,4.85,q.QH,'c2');m?ar(3.8,2.3,3.8,1.18,q.QS,'c1'):ar(3.8,1.15,3.8,2.28,q.QS,'c1');m?ar(4.75,3,7,3,q.W,'c3'):ar(7,3,4.85,3,q.W,'c3');
   g.circle(3.8,3,.78,{c:'ink',w:2.5,fill:'bg'});g.text(3.8,3,'stroj',{align:'center',bold:true});tx(g,5.3,4.3,'Q','H',` = ${nf(q.QH,0)} J`,{c:'c2',bold:true});tx(g,5.3,1.7,'Q','S',` = ${nf(q.QS,0)} J`,{c:'c1',bold:true});g.text(7.2,3,`W = ${nf(q.W,0)} J`,{c:'c3',size:13,bold:true})},onControl:(s,p)=>upd(p)});upd(A.p)});

/* ---------- cycles in p–V and T–S ---------- */
hot('w-cyk-pv',host=>{const n=1,v=ctl('w-cyk-ctl',[{id:'c',label:'cyklus',options:[['C','Carnotův'],['O','Ottův (benzinový motor)'],['B','obdélník v p–V'],['T','izochora, izoterma, izobara']],value:'C'},{id:'f',label:'plyn',options:[[3,'jednoatomový'],[5,'dvouatomový']],value:5},
   {id:'TH',label:'horká lázeň',min:350,max:900,step:10,value:600,unit:'K',when:q=>q.c==='C'},{id:'TS',label:'studená lázeň',min:250,max:340,step:5,value:300,unit:'K',when:q=>q.c==='C'},{id:'k',label:'kompresní poměr',min:2,max:12,step:.5,value:8,when:q=>q.c==='O',int:false},{id:'r',label:'poměr tlaků',min:1.2,max:4,step:.1,value:2.5,when:q=>q.c==='B'||q.c==='T'},{id:'rev',label:'obrátit směr (chladnička)',type:'check',value:false}],()=>draw());
 /* label offsets in p–V, where two corners lie close together */
 const DX={C:[[-13,4],[13,0],[3,-11],[-10,-7]],O:[[14,8],[-13,8],[-13,0],[8,-10]]};
 const NM={V:'izochorický',p:'izobarický',T:'izotermický',S:'adiabatický'};
 function draw(){const Cv=v.f/2*R,gm=(v.f+2)/v.f,st=(V,T)=>({V,T,p:n*R*T/V});let a,L;/* V in l, p in kPa, T in K */
  if(v.c==='C'){const V1=8,V2=16,q=(v.TH/v.TS)**(1/(gm-1));a=[st(V1,v.TH),st(V2,v.TH),st(V2*q,v.TS),st(V1*q,v.TS)];L='TSTS'}
  else if(v.c==='O'){const V1=24,V2=24/v.k,T1=300,T2=T1*v.k**(gm-1);a=[st(V1,T1),st(V2,T2),st(V2,T2*2.2),st(V1,T1*2.2)];L='SVSV'}
  else if(v.c==='B'){const T1=300,V1=10;a=[st(V1,T1),st(V1,T1*v.r),st(2*V1,2*T1*v.r),st(2*V1,2*T1)];L='VpVp'}
  else{const T1=300,V1=10;a=[st(V1,T1),st(V1,T1*v.r),st(V1*v.r,T1*v.r)];L='VTp'}
  let legs=a.map((q,i)=>({a:q,b:a[(i+1)%a.length],t:L[i]}));if(v.rev)legs=legs.map(l=>({a:l.b,b:l.a,t:l.t})).reverse();
  let S0=0;for(const l of legs){const {a:x,b:y,t}=l;l.U=n*Cv*(y.T-x.T);l.W=t==='V'?0:t==='p'?x.p*(y.V-x.V):t==='T'?n*R*x.T*Math.log(y.V/x.V):-l.U;l.Q=l.U+l.W;l.s=n*Cv*Math.log(y.T/x.T)+n*R*Math.log(y.V/x.V);l.S0=S0;S0+=l.s;
   l.pv=t==='V'?[[x.V,x.p],[y.V,y.p]]:fnPts(V=>t==='p'?x.p:t==='T'?x.p*x.V/V:x.p*(x.V/V)**gm,x.V,y.V,60);l.ts=t==='S'?[[l.S0,x.T],[l.S0,y.T]]:t==='T'?[[l.S0,x.T],[l.S0+l.s,x.T]]:fnPts(T=>T,x.T,y.T,60).map(([T])=>[l.S0+n*(t==='V'?Cv:Cv+R)*Math.log(T/x.T),T])}
  const col=[2,4,1,3],W=legs.reduce((s,l)=>s+l.W,0),Qi=legs.reduce((s,l)=>s+Math.max(0,l.Q),0),Tm=Math.max(...a.map(q=>q.T)),Tn=Math.min(...a.map(q=>q.T));
  plot(host,{h:300,x:{label:'V [l]',min:0},y:{label:'p [kPa]',min:0},series:legs.map((l,i)=>({data:l.pv,c:col[i],label:`${i+1}→${(i+1)%legs.length+1}`,legend:false})),marks:legs.map((l,i)=>({x:l.a.V,y:l.a.p,shape:'dot',c:col[i],size:5})),notes:DX[v.c]?legs.map((l,i)=>{const k=a.indexOf(l.a);return {x:l.a.V,y:l.a.p,text:String(i+1),c:col[i],anchor:'middle',dx:DX[v.c][k][0],dy:DX[v.c][k][1]}}):out(legs.map((l,i)=>[l.a.V,l.a.p,String(i+1),col[i]]))});
  plot($('w-cyk-ts'),{h:300,x:{label:'S − S₁ [J/K]'},y:{label:'T [K]',min:0},series:legs.map((l,i)=>({data:l.ts,c:col[i],label:`${i+1}→${(i+1)%legs.length+1}`,legend:false})),marks:legs.map((l,i)=>({x:l.S0,y:l.a.T,shape:'dot',c:col[i],size:5})),notes:v.c==='B'?legs.map((l,i)=>{const [dx,dy]=[[-13,9],[-10,-8],[13,0],[12,14]][a.indexOf(l.a)];return {x:l.S0,y:l.a.T,text:String(i+1),c:col[i],anchor:'middle',dx,dy}}):out(legs.map((l,i)=>[l.S0,l.a.T,String(i+1),col[i]]))});
  const row=(t,l,c)=>`<tr><td>${c?`<b style="color:var(--c${c})">${t}</b>`:`<b>${t}</b>`}</td><td>${nv(l.Q,0,{sign:true,w:7})}</td><td>${nv(l.W,0,{sign:true,w:7})}</td><td>${nv(l.U,0,{sign:true,w:7})}</td><td>${nv(l.s,1,{sign:true,w:6})}</td></tr>`;
  $('w-cyk-tab').innerHTML=`<table><thead><tr><th>Úsek (1 mol plynu)</th><th>Q [J]</th><th>W [J]</th><th>ΔU [J]</th><th>ΔS [J/K]</th></tr></thead><tbody>${legs.map((l,i)=>row(`${i+1}→${(i+1)%legs.length+1} ${NM[l.t]}`,l,col[i])).join('')}${row('celý cyklus',{Q:W,W,U:0,s:0})}</tbody></table>`;
  const QS=Qi;say('w-cyk-out',W>0?`Motor: přijme ${nv(Qi,0,{w:6})} J, vykoná ${nv(W,0,{w:6})} J, účinnost ${nv(100*W/Qi,1,{w:4})} %. Carnotova mez mezi nejvyšší a nejnižší teplotou cyklu ${nv(100*(1-Tn/Tm),1,{w:4})} %.`:v.c==='C'?`Chladnička: přijme ${nv(QS,0,{w:6})} J ze studena, spotřebuje ${nv(-W,0,{w:6})} J, chladicí faktor ${nv(QS/-W,2,{w:5})}.`:`Obrácený běh: plyn práci nekoná, ale spotřebuje ${nv(-W,0,{w:6})} J za oběh a odevzdá o tolik víc tepla, než přijal.`)}
 draw()});

/* ============================================================ oscillations and waves */
/* ---------- mass on a spring, phasor, energy ---------- */
hot('w-osc',host=>{const W=p=>Math.sqrt(p.k/p.m);
 const upd=p=>{const w=W(p),A=p.A/100;say('w-osc-out',`ω = ${nv(w,2,{w:5})} rad/s, perioda ${nv(2*PI/w,2,{w:4})} s. Největší rychlost ${nv(w*A,2,{w:4})} m/s, největší zrychlení ${nv(w*w*A,1,{w:5})} m/s², energie ${nv(.5*p.k*A*A*1000,0,{w:4})} mJ.`)};
 const A=S.sim(host,{world:[0,10,0,5.3],h:330,dt:.01,alt:'Závaží na pružině a otáčející se ručička',resetOnChange:true,controls:[{id:'k',label:'tuhost \\(k\\)',min:5,max:60,step:1,value:20,unit:'N/m'},{id:'m',label:'hmotnost \\(m\\)',min:.2,max:2,step:.05,value:.5,unit:'kg'},{id:'A',label:'amplituda \\(x_m\\)',min:4,max:20,step:.5,value:12,unit:'cm'},{id:'f',label:'počáteční fáze \\(\\varphi\\)',min:0,max:360,step:5,value:0,unit:'°'}],
  step:()=>{},onControl:(s,p)=>upd(p),
  draw(g,s,p,t){const w=W(p),r=p.A/20*1.35,a=w*t+p.f*PI/180,cx=3.9,cy=3.65,x=r*Math.cos(a),v=-Math.sin(a),e=Math.cos(a)**2,y=1.05;
   g.circle(cx,cy,r,{c:'mut',w:1.2,dash:[4,4]});g.line(cx-1.6,cy,cx+1.6,cy,{c:'line',w:1});g.arrow(cx,cy,cx+x,cy+r*Math.sin(a),{c:'acc',w:3});g.line(cx+x,cy+r*Math.sin(a),cx+x,y+.35,{c:'c4',w:1.5,dash:[5,4]});g.dot(cx+x,cy,{c:'c4',size:4});
   g.line(.25,.35,.25,1.9,{w:4,c:'mut'});g.ground(.25,6.3,.7);g.spring(.25,y,cx+x-.4,y,{c:'ink',coils:9,width:.16});g.rect(cx+x-.4,.7,.8,.7,{c:'acc2',fill:'pan2',w:2});g.line(cx,.55,cx,1.75,{c:'mut',w:1,dash:[3,3]});g.text(cx,.38,'0',{align:'center',c:'mut',size:12});
   if(Math.abs(v)>.04)g.arrow(cx+x,1.72,cx+x+v*.9,1.72,{c:'c3',w:2.5});if(Math.abs(Math.cos(a))>.04)g.arrow(cx+x,2,cx+x-Math.cos(a)*.9,2,{c:'c2',w:2.5});
   const H=3.6,b=.8,bx=[7.2,8.4];[[1-e,'k','c3'],[e,'p','c4']].forEach(([q,l,c],i)=>{g.rect(bx[i],.8,b,H,{c:'mut',w:1.2,fill:'pan2'});g.rect(bx[i],.8,b,H*q,{c,fill:c,alpha:.75,w:1});tx(g,bx[i]+b/2,.42,'E',l,'',{align:'center',c,bold:true})});g.text(8.2,4.85,'podíl energie',{align:'center',c:'mut',size:12});
   leg(g,.3,5.3,[['rychlost','c3'],['zrychlení','c2']])},
  trace:{label:'podíl maxima',min:-1.05,max:1.05,window:5,h:190,y:[{label:'x / x_m',c:4,f:(s,p,t)=>Math.cos(W(p)*t+p.f*PI/180)},{label:'v / v_m',c:3,f:(s,p,t)=>-Math.sin(W(p)*t+p.f*PI/180)},{label:'a / a_m',c:2,f:(s,p,t)=>-Math.cos(W(p)*t+p.f*PI/180)}]}});upd(A.p)});

/* ---------- damping ---------- */
hot('w-tlum',host=>{const w=2*PI/2;const v=ctl('w-tlum-ctl',[{id:'q',label:'tlumení \\(\\delta/\\omega\\)',min:0,max:2.5,step:.05,value:.12}],()=>draw());
 function draw(){const q=v.q,d=q*w,crit=Math.abs(q-1)<.006,X=q<1&&!crit?t=>{const u=Math.sqrt(w*w-d*d);return Math.exp(-d*t)*(Math.cos(u*t)+d/u*Math.sin(u*t))}:crit?t=>Math.exp(-w*t)*(1+w*t):t=>{const s=Math.sqrt(d*d-w*w),a=-d+s,b=-d-s;return (b*Math.exp(a*t)-a*Math.exp(b*t))/(b-a)};
  const ser=[{data:fnPts(t=>Math.cos(w*t),0,12,400),c:6,dash:'dot',thin:true,label:'bez tlumení'}];if(q<1&&!crit&&q>0){const k=1/Math.sqrt(1-q*q);ser.push({data:fnPts(t=>k*Math.exp(-d*t),0,12),c:4,dash:'dash',thin:true,label:'obálka',tip:false},{data:fnPts(t=>-k*Math.exp(-d*t),0,12),c:4,dash:'dash',thin:true,tip:false})}ser.push({data:fnPts(X,0,12,500),c:1,label:'výchylka'});
  plot(host,{h:290,x:{label:'t [s]',min:0,max:12},y:{label:'x / x₀',min:-1.15,max:1.15},legend:true,series:ser});
  const T=q<1&&!crit?nv(2/Math.sqrt(1-q*q),2,{w:5}):S.nvNone(5);say('w-tlum-out',`Tlumení je <b class="nv" style="min-width:8ch">${q===0?'žádné':crit?'kritické':q<1?'slabé':'silné'}</b>. Perioda ${T} s (bez tlumení 2,00 s), obálka za 2 s klesne na ${q<1&&!crit?nv(100*Math.exp(-2*d),0,{w:3}):S.nvNone(3)} %.`)}
 draw()});

/* ---------- resonance ---------- */
hot('w-rez',host=>{const v=ctl('w-rez-ctl',[{id:'b',label:'frekvence buzení \\(\\omega_b/\\omega\\)',min:.05,max:2.5,step:.05,value:.9},{id:'d',label:'tlumení \\(\\delta/\\omega\\)',min:.03,max:.7,step:.01,value:.12}],()=>draw());
 const am=(b,d)=>1/Math.sqrt((1-b*b)**2+4*d*d*b*b),ph=(b,d)=>Math.atan2(2*d*b,1-b*b);
 function draw(){const a=am(v.b,v.d),f=ph(v.b,v.d),pk=1-2*v.d*v.d,top=Math.max(...lin(.02,2.5,400).map(b=>am(b,v.d)));
  plot(host,{h:290,x:{label:'ω_b / ω',min:0,max:2.5},y:{label:'zesílení výchylky',min:0,max:Math.max(2.2,top*1.1)},legend:true,series:[{data:fnPts(b=>am(b,.3),0,2.5),c:6,dash:'dot',thin:true,label:'pro δ/ω = 0,3'},{data:fnPts(b=>am(b,v.d),0,2.5,600),c:1,label:'nastavené tlumení'}],marks:[{x:v.b,y:a,shape:'dot',c:4,size:7}]});
  plot($('w-rez-t'),{h:290,x:{label:'čas [periody buzení]',min:0,max:2},y:{label:'podíl maxima',min:-1.1,max:1.1},legend:true,series:[{data:fnPts(t=>Math.cos(2*PI*t),0,2),c:2,dash:'dash',label:'budicí síla'},{data:fnPts(t=>Math.cos(2*PI*t-f),0,2),c:1,label:'výchylka'}]});
  say('w-rez-out',`Výchylka je ${nv(a,2,{w:5})}krát větší, než kdyby stejná síla působila pomalu. Zpožďuje se za silou o ${nv(f*180/PI,0,{w:3})}°. Vrchol leží v ω_b/ω = ${pk>0?nv(Math.sqrt(pk),2):nv(0,2)}.`.replace('ω_b/ω','ω<sub>b</sub>/ω'))}
 draw()});

/* ---------- travelling wave ---------- */
hot('w-vlna',host=>{const X0=1.5,ph=(p,x,t)=>2*PI*(x/p.l-p.s*t/p.T),upd=p=>{const v=p.l/p.T;say('w-vlna-out',`y = ${nv(p.A,1,{w:4})} cm · sin(${nv(2*PI/p.l,2,{w:5})} x ${p.s>0?'−':'+'} ${nv(2*PI/p.T,2,{w:5})} t). Vlna běží ${nv(v,2,{w:4})} m/s, bod kmitá nejvýš ${nv(2*PI/p.T*p.A/100,2,{w:4})} m/s.`)};
 const A=wide(host,{fit:[-1.25,1.35],h:250,dt:.01,alt:'Postupná vlna na struně s vyznačeným bodem',controls:[{id:'l',label:'vlnová délka \\(\\lambda\\)',min:.5,max:3,step:.1,value:1.6,unit:'m'},{id:'T',label:'perioda \\(T\\)',min:.6,max:4,step:.1,value:2,unit:'s'},{id:'A',label:'amplituda',min:1,max:10,step:.5,value:6,unit:'cm'},{id:'s',label:'směr',options:[[1,'doprava (+x)'],[-1,'doleva (−x)']],value:1}],
  step:()=>{},onControl:(s,p)=>upd(p),resetOnChange:['T','s','A','l'],draw(g,s,p,t){const F=g.WX/4,a=p.A/10*.95,f=x=>a*Math.sin(ph(p,x,t));g.line(0,0,g.WX,0,{c:'line',w:1});g.path(fnPts(f,0,4,200).map(q=>[q[0]*F,q[1]]),{c:'acc2',w:1.5,alpha:.6});for(let i=0;i<=50;i++)g.dot(i*.08*F,f(i*.08),{c:'acc2',size:3});
   g.line(X0*F,-a,X0*F,a,{c:'c4',w:1.5,dash:[4,3]});g.dot(X0*F,f(X0),{c:'c4',size:7});const y=1.13;if(p.l<3.9-.1){const l=p.l*F;g.arrow(.1,y,.1+l,y,{c:'mut',w:1.5});g.arrow(.1+l,y,.1,y,{c:'mut',w:1.5});g.text(.1+l/2,y+.12,'λ',{align:'center',bold:true})}},
  trace:{label:'výchylka bodu [cm]',min:-10.5,max:10.5,window:8,h:150,y:[{label:'oranžový bod',c:4,f:(s,p,t)=>p.A*Math.sin(ph(p,X0,t))}]}});upd(A.p)});

/* ---------- superposition: interference, standing wave, beats ---------- */
hot('w-sum',host=>{const TX={i:p=>{const a=2*Math.abs(Math.cos(p.f*PI/360));return `Rozdíl fází ${nv(p.f,0,{w:3})}° odpovídá rozdílu drah ${nv(p.f/360,2)} λ. Amplituda součtu ${nv(a,2)}krát, intenzita ${nv(a*a,2)}krát větší než u jedné vlny.`},s:()=>`Modrá běží doprava, zelená doleva. Součet nikam neběží: v uzlech (tečky) je pořád nula, uprostřed mezi nimi dvojnásobná amplituda.`,r:p=>`Poměr frekvencí ${nv(1+p.d/100,2)}. Na ${nv(100/p.d,0,{w:3})} kmitů připadá jeden ráz: čím bližší frekvence, tím pomalejší rázy. Tóny 440 a 444 Hz dají 4 rázy za sekundu.`};
 const upd=p=>say('w-sum-out',TX[p.m](p));
 const A=wide(host,{fit:[-3.1,2.5],h:330,dt:.01,alt:'Dvě vlny a jejich součet',controls:[{id:'m',label:'situace',options:[['i','stejný směr, posunuté: interference'],['s','proti sobě: stojatá vlna'],['r','blízké frekvence: rázy']],value:'i'},{id:'f',label:'rozdíl fází',min:0,max:360,step:5,value:60,unit:'°',when:q=>q.m==='i'},{id:'d',label:'rozdíl frekvencí',min:4,max:25,step:1,value:12,unit:'%',when:q=>q.m==='r'}],step:()=>{},onControl:(s,p)=>upd(p),
  draw(g,s,p,t){const l=p.m==='r'?.5:1.5,k=2*PI/l,w=2*PI*.35,a=.42,y1=x=>a*Math.sin(k*x-w*t),k2=k*(1+p.d/100),y2=p.m==='i'?x=>a*Math.sin(k*x-w*t-p.f*PI/180):p.m==='s'?x=>a*Math.sin(k*x+w*t):x=>a*Math.sin(k2*x-w*(1+p.d/100)*t),n=p.m==='r'?700:260;
   for(const [y,l1] of [[1.85,'vlna 1'],[.65,'vlna 2'],[-1.6,'součet']]){g.line(0,y,g.WX,y,{c:'line',w:1})}const F=g.WX/6,P=f=>fnPts(f,0,6,n).map(q=>[q[0]*F,q[1]]);g.path(P(x=>1.85+y1(x)),{c:'c1',w:2});g.path(P(x=>.65+y2(x)),{c:'c3',w:2});
   if(p.m==='s')for(const q of [1,-1])g.path(P(x=>-1.6+q*2*a*Math.sin(k*x)),{c:'mut',w:1,dash:[4,4]});g.path(P(x=>-1.6+y1(x)+y2(x)),{c:'acc',w:3});if(p.m==='s')for(let i=0;i<=8;i++)g.dot(i*.75*F,-1.6,{c:'c4',size:5});
   g.text(.05,2.4,'vlna 1',{c:'c1',size:12,bold:true});g.text(.05,1.22,'vlna 2',{c:'c3',size:12,bold:true});g.text(.05,-.45,'součet',{c:'acc',size:12,bold:true})}});upd(A.p)});

/* ---------- modes of a string / pipe ---------- */
hot('w-mody',host=>{const v=ctl('w-mody-ctl',[{id:'e',label:'konce',options:[['pp','oba pevné (struna)'],['vv','oba volné (otevřená píšťala)'],['pv','jeden pevný, druhý volný']],value:'pp'},{id:'n',label:'kolikátá možnost \\(n\\)',min:1,max:6,step:1,int:true,value:3},{id:'L',label:'délka \\(L\\)',min:.2,max:2,step:.05,value:.6,unit:'m'},{id:'v',label:'rychlost vlny',min:50,max:400,step:5,value:240,unit:'m/s'}],()=>draw());
 function draw(){const q=v.e==='pv'?2*v.n-1:v.n,l=v.e==='pv'?4*v.L/q:2*v.L/q,f=v.v/l,f1=v.e==='pv'?v.v/(4*v.L):v.v/(2*v.L),k=2*PI/l,g=v.e==='vv'?x=>Math.cos(k*x):x=>Math.sin(k*x),nodes=[];for(let i=0;;i++){const x=v.e==='vv'?(i+.5)*l/2:i*l/2;if(x>v.L*1.0001)break;nodes.push(x)}
  plot(host,{h:220,x:{label:'poloha [m]',min:0,max:v.L},y:{label:'výchylka',min:-1.2,max:1.2,ticks:[-1,0,1]},series:[{data:fnPts(x=>-g(x),0,v.L,240),c:1,dash:'dash',thin:true,tip:false},{data:fnPts(g,0,v.L,240),c:1}],marks:nodes.map(x=>({x,y:0,shape:'dot',c:4,size:5}))});
  say('w-mody-out',`Vejde se ${nv(q,0,{w:2})} ${v.e==='pv'?'čtvrtvln':'půlvln'}, λ = ${nv(l,3,{w:5})} m, frekvence ${nv(f,1,{w:6})} Hz = ${nv(q,0,{w:2})} × ${nv(f1,1,{w:6})} Hz. Oranžové tečky jsou uzly (${nv(nodes.length,0)}).`)}
 draw()});

/* ---------- Doppler effect ---------- */
hot('w-dopp',host=>{const f0=500,C=1.5,upd=p=>{const M=p.M,u=p.u,fr=M<1?f0*(1+u)/(1-M):null,bk=f0/(1+M);say('w-dopp-out',`Zdroj vysílá ${nv(f0,0)} Hz. Posluchač vpředu slyší ${fr?nv(fr,0,{w:5}):S.nvNone(5)} Hz, vzadu ${nv(bk,0,{w:5})} Hz. Poloviční úhel rázového kužele ${M>1?nv(Math.asin(1/M)*180/PI,0,{w:2}):S.nvNone(2)}°.`)};
 const A=wide(host,{fit:[-2.7,2.7],mid:true,minW:12,h:340,dt:.02,alt:'Vlnoplochy pohybujícího se zdroje zvuku',resetOnChange:true,controls:[{id:'M',label:'rychlost zdroje / zvuku',min:0,max:1.8,step:.05,value:.5},{id:'u',label:'přední posluchač jede proti',min:0,max:.5,step:.05,value:0}],
  init:p=>({x:p.M<.05?0:-4.5,w:[],a:0,x0:p.M<.05?0:-4.5,T:0}),onControl:(s,p)=>upd(p),step(s,dt,p){s.x+=p.M*C*dt;s.T+=dt;s.a+=dt;for(const q of s.w)q.r+=C*dt;if(s.a>=.4){s.a-=.4;s.w.push({x:s.x-p.M*C*s.a,r:C*s.a})}s.w=s.w.filter(q=>q.r<16);if(s.x>5.4){s.x=s.x0;s.w=[];s.T=0}},
  draw(g,s,p){for(const q of s.w)g.circle(q.x,0,q.r,{c:'acc2',w:1.6,alpha:Math.max(.25,1-q.r/16)});const xo=5.6-p.u*C*Math.min(s.T,6);g.dot(s.x,0,{c:'c2',size:8});if(p.M>1.02){const b=Math.asin(1/p.M),L=Math.min(9,s.x-s.x0);if(L>.3)for(const q of [1,-1])g.line(s.x,0,s.x-L*Math.cos(b)**2,q*L*Math.cos(b)*Math.sin(b),{c:'c2',w:1.5,dash:[6,5]})}if(p.M>.04)g.arrow(s.x+.15,0,s.x+.15+Math.max(.4,p.M*1.1),0,{c:'c2',w:3});g.dot(-5.6,0,{c:'c4',size:8});g.dot(xo,0,{c:'c3',size:8});g.text(-5.8,-.4,'vzadu',{c:'c4',bold:true,size:12});g.text(xo+.2,-.4,'vpředu',{c:'c3',bold:true,size:12,align:'right'});if(!s.w.length)g.text(s.x,.45,'zdroj',{c:'c2',bold:true,size:12,align:'center'})}});
 upd(A.p);for(let i=0;i<110;i++){const p=A.p,s=A.st;s.x+=p.M*C*.02;s.T+=.02;s.a+=.02;for(const q of s.w)q.r+=C*.02;if(s.a>=.4){s.a-=.4;s.w.push({x:s.x,r:0})}}A.paint()});

/* ============================================================ optics */
/* ---------- electromagnetic wave in space ---------- */
hot('w-em',host=>{S.view3d(host,{h:360,dt:.02,view:{az:-28,el:18,zoom:1.15,dist:5},grid:0,axes:0,alt:'Elektrické a magnetické pole rovinné vlny',controls:[{id:'l',label:'vlnová délka',min:.8,max:2.4,step:.1,value:1.5}],step:()=>{},
 draw(g,p,s,t){const L=1.5,k=2*PI/p.l,f=y=>.55*Math.sin(k*(y+L)-2*PI*.4*(t||0));g.arrow([0,-L,0],[0,L+.3,0],{c:'mut',w:1.5});g.text([0,L+.4,0],'šíření',{c:'mut',size:12});
  const n=44;let a,b;for(let i=0;i<=n;i++){const y=-L+2*L*i/n,v=f(y),e=[0,y,v],m=[v,y,0];if(i){g.line(a,e,{c:'c2',w:2.5});g.line(b,m,{c:'c1',w:2.5})}a=e;b=m;if(i%2===0&&Math.abs(v)>.05){g.line([0,y,0],e,{c:'c2',w:1.2,alpha:.7});g.line([0,y,0],m,{c:'c1',w:1.2,alpha:.7})}}
  g.arrow([0,-L,0],[0,-L,.8],{c:'c2',w:2.5});g.arrow([0,-L,0],[.8,-L,0],{c:'c1',w:2.5});g.text([0,-L,.92],'E (z)',{c:'c2',bold:true});g.text([.92,-L,0],'B (x)',{c:'c1',bold:true})}})});

/* ---------- polarizers in a row ---------- */
hot('w-pol',host=>{const cs=a=>Math.cos(a*PI/180)**2,calc=p=>{const i1=.5;if(!p.on){return [1,i1,i1,i1*cs(p.c-p.a)]}const i2=i1*cs(p.b-p.a);return [1,i1,i2,i2*cs(p.c-p.b)]};
 const pc=x=>nv(100*x,1,{w:5}),upd=p=>{const I=calc(p);say('w-pol-out',`Projde ${pc(I[1])} %`+(p.on?` → ${pc(I[2])} %`:'')+` → <b>${pc(I[3])} %</b> původní intenzity. Úhel mezi `+(p.on?`1. a 2. filtrem ${nv(Math.abs(p.b-p.a),0,{w:3})}°, mezi 2. a 3. ${nv(Math.abs(p.c-p.b),0,{w:3})}°.`:`krajními filtry je ${nv(Math.abs(p.c-p.a),0,{w:3})}°.`))};
 const an=(id,l,v,w)=>({id,label:l,min:0,max:180,step:5,value:v,unit:'°',when:w});
 const A=S.sim(host,{world:[0,12,0,3.6],h:240,alt:'Světlo procházející třemi polarizačními filtry',controls:[an('a','osa 1. filtru',0),{id:'on',label:'prostřední filtr zapnutý',type:'check',value:true},an('b','osa 2. filtru',45,q=>q.on),an('c','osa 3. filtru',90)],onControl:(s,p)=>upd(p),
  draw(g,s,p){const I=calc(p),X=[2.6,6,9.4],y=1.75,seg=[[.1,X[0]],[X[0],X[1]],[X[1],X[2]],[X[2],11.9]],an=[null,p.a,p.on?p.b:p.a,p.c];
   seg.forEach(([a,b],i)=>{const q=I[i];if(q>.0005)g.line(a,y,b,y,{c:'c4',w:2+14*q,alpha:.25+.55*Math.sqrt(q)})});
   X.forEach((x,i)=>{if(i===1&&!p.on){g.circle(x,y,.95,{c:'mut',w:1,dash:[4,4]});g.text(x,3.2,'vypnutý',{align:'center',c:'mut',size:12});return}const f=[p.a,p.b,p.c][i]*PI/180;g.circle(x,y,.95,{c:'acc2',w:2.5,fill:'pan2',alpha:.95});for(let j=-3;j<=3;j++){const o=j*.24,h=Math.sqrt(.88*.88-o*o),dx=Math.sin(f),dy=Math.cos(f);g.line(x+o*dy-h*dx,y-o*dx-h*dy,x+o*dy+h*dx,y-o*dx+h*dy,{c:'acc2',w:j?1:2.5,alpha:j?.5:1})}g.text(x,3.2,`${[p.a,p.b,p.c][i]}°`,{align:'center',c:'acc2',bold:true})});
   const M=[1.1,4.3,7.7,11.1];M.forEach((x,i)=>{if(i===2&&!p.on)return;const q=I[i];if(!i){for(let k=0;k<4;k++){const f=k*PI/4;g.line(x-.4*Math.sin(f),y-.4*Math.cos(f),x+.4*Math.sin(f),y+.4*Math.cos(f),{c:'ink',w:2})}}else if(q>.0005){const f=an[i]*PI/180,h=.65*Math.sqrt(q/.5);g.line(x-h*Math.sin(f),y-h*Math.cos(f),x+h*Math.sin(f),y+h*Math.cos(f),{c:'ink',w:3})}g.text(x,.35,`${nf(100*q,1)} %`,{align:'center',c:'c4',bold:true,size:13})})}});upd(A.p)});

/* ---------- Fresnel reflection, Brewster angle ---------- */
hot('w-brew',host=>{const v=ctl('w-brew-ctl',[{id:'a',label:'úhel dopadu',min:0,max:89,step:1,value:56,unit:'°'},{id:'n1',label:'\\(n_1\\) (odkud)',min:1,max:2.4,step:.01,value:1},{id:'n2',label:'\\(n_2\\) (kam)',min:1,max:2.4,step:.01,value:1.5}],()=>draw());
 const F=a=>{const t=a*PI/180,s=v.n1/v.n2*Math.sin(t);if(s>=1)return [1,1];const c1=Math.cos(t),c2=Math.sqrt(1-s*s);return [((v.n1*c1-v.n2*c2)/(v.n1*c1+v.n2*c2))**2,((v.n1*c2-v.n2*c1)/(v.n1*c2+v.n2*c1))**2]};
 function draw(){const same=Math.abs(v.n1-v.n2)<.005,B=Math.atan(v.n2/v.n1)*180/PI,M=v.n1>v.n2+.004?Math.asin(v.n2/v.n1)*180/PI:null,[s,p]=F(v.a);
  plot(host,{h:290,x:{label:'úhel dopadu [°]',min:0,max:90,ticks:[0,15,30,45,60,75,90]},y:{label:'odražená část',min:0,max:1.03},legend:true,series:[{data:fnPts(a=>F(a)[0],0,89.99,900),c:1,label:'E kolmo na rovinu dopadu'},{data:fnPts(a=>F(a)[1],0,89.99,900),c:2,label:'E v rovině dopadu'}],lines:[...(same?[]:[{x:B,c:4}]),...(M?[{x:M,c:3}]:[])],notes:[...(same?[]:[{x:B,y:.72,text:'Brewster',c:4,anchor:'end',dx:-5}]),...(M?[{x:M,y:.55,text:'mezní',c:3,...(M>75?{anchor:'end',dx:-5}:{dx:5})}]:[])],marks:[{x:v.a,y:s,shape:'dot',c:1,size:6},{x:v.a,y:p,shape:'dot',c:2,size:6}]});
  say('w-brew-out',same?`Prostředí jsou stejná, nic se neodrazí.`:`Odrazí se ${nv(100*s,1,{w:5})} % jedné a ${nv(100*p,1,{w:5})} % druhé polarizace. Brewsterův úhel je ${nv(B,1,{w:4})}°, mezní úhel ${M?nv(M,1,{w:4}):S.nvNone(4)}°.`)}
 draw()});

/* ---------- refraction with wavefronts ---------- */
hot('w-lom',host=>{const calc=p=>{const t=p.a*PI/180,s=p.n1/p.n2*Math.sin(t);if(s>=1)return {t,s,R:1};const c1=Math.cos(t),c2=Math.sqrt(1-s*s),r1=(p.n1*c1-p.n2*c2)/(p.n1*c1+p.n2*c2),r2=(p.n1*c2-p.n2*c1)/(p.n1*c2+p.n2*c1);return {t,s,t2:Math.asin(s),R:(r1*r1+r2*r2)/2}};
 const upd=p=>{const q=calc(p),M=p.n1>p.n2?Math.asin(p.n2/p.n1)*180/PI:null;say('w-lom-out',`sin θ₂ = ${nv(q.s,3,{w:5})}, úhel lomu ${q.t2!=null?nv(q.t2*180/PI,1,{w:4}):S.nvNone(4)}°, odrazí se ${nv(100*q.R,q.R===1?0:1,{w:4})} %. Mezní úhel ${M?nv(M,1,{w:4}):S.nvNone(4)}°. ${q.t2==null?S.verdict(null,'úplný odraz'):''}`)};
 const A=wide(host,{fit:[-2.4,2.4],mid:true,minW:7,h:360,dt:.02,alt:'Lom paprsku na rozhraní dvou prostředí',controls:[{id:'a',label:'úhel dopadu',min:0,max:89,step:1,value:45,unit:'°'},{id:'n1',label:'\\(n_1\\) nahoře',min:1,max:2.4,step:.01,value:1},{id:'n2',label:'\\(n_2\\) dole',min:1,max:2.4,step:.01,value:1.5}],step:()=>{},onControl:(s,p)=>upd(p),
  draw(g,s,p,t){const W=g.WX/2+.1,q=calc(p),b=.5,l0=.36,ph=(t*.5)%1;g.rect(-W,0,2*W,30,{c:'c1',fill:'c1',w:.01,alpha:.05+.13*(p.n1-1)});g.rect(-W,-30,2*W,30,{c:'c1',fill:'c1',w:.01,alpha:.05+.13*(p.n2-1)});g.line(-W,0,W,0,{c:'ink',w:2});g.line(0,-2.2,0,2.2,{c:'mut',w:1.2,dash:[5,5]});
   const beam=(d,w,l,sg,c,al)=>{const n=[-d[1],d[0]];if(al<.02)return;for(let m=-26;m<=26;m++){const S0=(m+ph)*l;let u0=-w,u1=w;/* keep the part of the front on its own side of the boundary */
     const y=u=>S0*d[1]+u*n[1];if(Math.abs(n[1])<1e-6){if(sg*y(0)<0)continue}else{const z=-S0*d[1]/n[1];if(sg*n[1]>0)u0=Math.max(u0,z);else u1=Math.min(u1,z)}if(u0>=u1)continue;g.line(S0*d[0]+u0*n[0],S0*d[1]+u0*n[1],S0*d[0]+u1*n[0],S0*d[1]+u1*n[1],{c,w:1.3,alpha:al*.75})}};
   const di=[Math.sin(q.t),-Math.cos(q.t)],dr=[Math.sin(q.t),Math.cos(q.t)],L=5;beam(di,b,l0/p.n1,1,'c4',1);beam(dr,b,l0/p.n1,1,'c2',Math.sqrt(q.R));g.line(-di[0]*L,-di[1]*L,0,0,{c:'c4',w:3});g.arrow(-di[0]*1.4,-di[1]*1.4,-di[0]*1.05,-di[1]*1.05,{c:'c4',w:3});
   g.line(0,0,dr[0]*L,dr[1]*L,{c:'c2',w:3,alpha:Math.max(.12,Math.sqrt(q.R))});g.arrow(dr[0]*1.05,dr[1]*1.05,dr[0]*1.4,dr[1]*1.4,{c:'c2',w:3,alpha:Math.max(.12,Math.sqrt(q.R))});
   if(q.t2!=null){const d2=[Math.sin(q.t2),-Math.cos(q.t2)];beam(d2,b*Math.cos(q.t2)/Math.max(.02,Math.cos(q.t)),l0/p.n2,-1,'c3',Math.sqrt(1-q.R));g.line(0,0,d2[0]*L,d2[1]*L,{c:'c3',w:3});g.arrow(d2[0]*1.05,d2[1]*1.05,d2[0]*1.4,d2[1]*1.4,{c:'c3',w:3})}
   const E=g.WX/2-.15;g.text(E,.3,`n₁ = ${nf(p.n1,2)}`,{bold:true,align:'right'});g.text(E,-.3,`n₂ = ${nf(p.n2,2)}`,{bold:true,align:'right'});leg(g,-E,-.1,[['dopadá','c4'],['odráží se','c2'],['láme se','c3']])}});upd(A.p)});

/* ---------- rainbow: one inner reflection in a drop (radius 1), b = impact parameter; water: red 1.331, violet 1.344 ---------- */
hot('w-duha',host=>{const NR=1.331,NV=1.344,CR=rgb([1,.12,.1]),ph=(b,n)=>(4*Math.asin(b/n)-2*Math.asin(b))*180/PI,mx=n=>{const c=Math.acos(Math.sqrt((n*n-1)/3));return ph(Math.sin(c),n)};let A;
 const v=ctl('w-duha-ctl',[{id:'b',label:'kam paprsek dopadne (0 = střed, 1 = okraj)',min:0,max:.99,step:.01,value:.5,digits:2}],()=>upd());
 /* entry, back and exit point, the direction of the outgoing ray */
 const path=(b,n)=>{const i=Math.asin(b),r=Math.asin(b/n),a1=PI-i,c=PI-2*r,q=[a1,a1-c,a1-2*c].map(a=>[Math.cos(a),Math.sin(a)]),f=4*r-2*i;return {q,d:[-Math.cos(f),-Math.sin(f)]}};
 /* share of the returned light in every degree below the largest angle; the amount of light that hits a ring grows with b */
 const hist=n=>{const m=mx(n),N=6000,H=new Array(Math.ceil(m)+1).fill(0);for(let i=0;i<N;i++){const b=(i+.5)/N,k=Math.floor(m-Math.min(m,Math.abs(ph(b,n))));H[k]+=200*b/N}const P=[[m,0]];H.forEach((y,k)=>{P.push([m-k,y],[Math.max(0,m-k-1),y])});return P.filter(q=>q[0]>=0)};
 const hR=hist(NR),hV=hist(NV);
 const upd=()=>{const R=ph(v.b,NR),V=ph(v.b,NV),d=mx(NR)-R;
  S.plot($('w-duha-h'),{h:innerWidth>779?385:330,x:{label:'úhel návratu [°]',min:0,max:50},y:{label:'světla v každém stupni [%]',min:0,max:25},legend:true,series:[{data:hR,c:2,area:true,label:'červená'},{data:hV,c:5,label:'fialová'}],lines:[{x:R,c:1,label:'tvůj paprsek'}]});
  S.plot($('w-duha-p'),{h:260,x:{label:'kam paprsek dopadne (1 = okraj kapky)',min:0,max:1},y:{label:'úhel návratu φ [°]',min:0,max:50},legend:true,series:[{fn:b=>ph(Math.min(b,.99999),NR),n:300,c:2,label:'červená'},{fn:b=>ph(Math.min(b,.99999),NV),n:300,c:5,label:'fialová'}],marks:[{x:v.b,y:R,shape:'dot',c:2,size:7},{x:v.b,y:V,shape:'dot',c:5,size:7}]});
  say('w-duha-out',`Tvůj paprsek se vrací pod ${nv(R,1,{w:4})}°. Duha je na ${nf(mx(NR),1)}° (červená) až ${nf(mx(NV),1)}° (fialová). ${S.verdict(d<.8?true:null,d<.8?'trefil ses do duhy':'mimo duhu')}`);if(A)A.paint()};
 A=wide(host,{fit:[-2.75,1.35],mid:true,minW:4.6,h:330,alt:'Průchod paprsků kapkou vody',draw(g){const n=NR,L=g.WX/2+.2,sx=.35,at=p=>[p[0]+sx,p[1]];g.circle(sx,0,1,{fill:'c1',c:'c1',w:1.5,alpha:.16});g.circle(sx,0,1,{c:'c1',w:2});
  const ray=(b,n,c,w,al)=>{const {q,d}=path(b,n),o={c,w,alpha:al};g.line(-L,b,...at(q[0]),o);g.line(...at(q[0]),...at(q[1]),o);g.line(...at(q[1]),...at(q[2]),o);g.line(...at(q[2]),q[2][0]+sx+6*d[0],q[2][1]+6*d[1],o)};
  for(let i=1;i<40;i++)ray(i/40,n,CR,1,.34);
  ray(v.b,n,'c1',3,1);const E=-L+.35;g.arrow(E+.5,v.b,E+.75,v.b,{c:'c1',w:3});g.text(E,1.18,'od Slunce',{size:12,c:'ink'});const {q,d}=path(v.b,n);g.text(q[2][0]+sx+.75*d[0],q[2][1]+.75*d[1],'k tobě',{size:12,c:'ink',dx:14,dy:12})}});
 upd()});

/* ---------- Fermat's principle ---------- */
hot('w-fer',host=>{const L=6,H=3,v=ctl('w-fer-ctl',[{id:'x',label:'kde překročí rozhraní',min:0,max:6,step:.05,value:2,unit:'m'},{id:'n',label:'\\(n\\) dole',min:1,max:2.4,step:.05,value:1.5}],()=>draw());let A;
 const T=x=>(Math.hypot(x,H)+v.n*Math.hypot(L-x,H))/.2998,opt=()=>{let a=0,b=L;for(let i=0;i<60;i++){const c=a+(b-a)/3,d=b-(b-a)/3;T(c)<T(d)?b=d:a=c}return (a+b)/2};
 A=S.sim(host,{world:[-.6,6.6,-3.4,3.4],h:270,alt:'Cesta světla přes rozhraní',draw(g){g.rect(-12,-4,30,4,{c:'c1',fill:'c1',w:.01,alpha:.05+.13*(v.n-1)});g.line(-12,0,18,0,{c:'ink',w:2});g.line(0,H,v.x,0,{c:'c4',w:3});g.line(v.x,0,L,-H,{c:'c3',w:3});g.line(v.x,-1.4,v.x,1.4,{c:'mut',w:1.2,dash:[4,4]});g.dot(0,H,{c:'ink',size:6});g.dot(L,-H,{c:'ink',size:6});g.dot(v.x,0,{c:'acc',size:6});g.text(.25,H,'start',{bold:true});g.text(L-.25,-H,'cíl',{bold:true,align:'right'})}});
 function draw(){A.paint();const o=opt(),s1=v.x/Math.hypot(v.x,H),s2=(L-v.x)/Math.hypot(L-v.x,H);plot($('w-fer-t'),{h:270,x:{label:'místo přechodu [m]',min:0,max:L},y:{label:'doba letu [ns]'},series:[{data:fnPts(T,0,L),c:1}],lines:[{x:o,c:3,label:'nejrychleji'}],marks:[{x:v.x,y:T(v.x),shape:'dot',c:4,size:7}]});
  say('w-fer-out',`Doba ${nv(T(v.x),2,{w:5})} ns, nejkratší možná ${nv(T(o),2,{w:5})} ns. Zákon lomu: 1 · sin θ₁ = ${nv(s1,3)}, n · sin θ₂ = ${nv(v.n*s2,3)}.`)}draw()});

/* ---------- thin lens ---------- */
hot('w-coc',host=>{const H=4,im=p=>{const f=p.t==='s'?p.f:-p.f,q=1/f-1/p.a;return {f,b:Math.abs(q)<1e-9?null:1/q}};
 const upd=p=>{const {b}=im(p);say('w-coc-out',b==null?`Předmět je přesně v ohnisku. Paprsky jdou za čočkou rovnoběžně a obraz nevznikne.`:`a′ = ${nv(b,1,{w:6})} cm, zvětšení β = ${nv(-b/p.a,2,{w:6})}. Obraz je ${b>0?'<b>skutečný</b>, převrácený':'<b>zdánlivý</b>, vzpřímený'} a ${Math.abs(Math.abs(b/p.a)-1)<.01?'stejně velký':Math.abs(b/p.a)>1?'zvětšený':'zmenšený'}.`)};
 const A=wide(host,{fit:[-11,11],mid:true,minW:56,h:320,alt:'Chod paprsků tenkou čočkou',controls:[{id:'t',label:'čočka',options:[['s','spojka'],['r','rozptylka']],value:'s'},{id:'f',label:'ohnisková vzdálenost',min:4,max:15,step:.5,value:8,unit:'cm'},{id:'a',label:'vzdálenost předmětu \\(a\\)',min:2,max:26,step:.5,value:18,unit:'cm'}],onControl:(s,p)=>upd(p),
  draw(g,s,p){const {f,b}=im(p),W=g.WX/2,a=p.a,af=Math.abs(f),Y=8.5;g.line(-W,0,W,0,{c:'mut',w:1.2});const s1=p.t==='s'?1:-1;g.arrow(0,0,0,Y,{c:'acc2',w:3,head:s1>0?10:0});g.arrow(0,0,0,-Y,{c:'acc2',w:3,head:s1>0?10:0});if(s1<0)for(const q of [1,-1]){g.line(0,q*Y,-.9,q*(Y+.9),{c:'acc2',w:3});g.line(0,q*Y,.9,q*(Y+.9),{c:'acc2',w:3})}
   for(const x of [-af,af]){g.dot(x,0,{c:'c4',size:5});g.text(x,-1.2,'F',{align:'center',c:'c4',bold:true})}
   const ray=(m,c)=>{/* from the tip to the lens at height m, then towards the image */g.line(-a,H,0,m,{c,w:2});const k=b==null?-H/a:(-b/a*H-m)/b;g.line(0,m,W,m+k*W,{c,w:2});if(b!=null&&b<0)g.line(0,m,Math.max(-W,b),m+k*Math.max(-W,b),{c,w:1.5,dash:[5,4]})};
   ray(H,'c2');ray(0,'c1');g.arrow(-a,0,-a,H,{c:'ink',w:3.5});const lx=a>W-6;g.text(lx?-W+.5:-a,b!=null&&b<0?-1.2:H,'předmět',{align:lx?'left':'center',size:12,dy:b!=null&&b<0?18:-10});if(b!=null&&Math.abs(b)<W-1){const h=-b/a*H;if(Math.abs(h)<12){g.arrow(b,0,b,h,{c:'c3',w:3.5});g.text(b,Math.max(-9.5,Math.min(9.5,h)),'obraz',{align:'center',c:'c3',bold:true,size:12,dy:h>0?-10:11})}}}});upd(A.p)});

/* ---------- wave field behind slits (Huygens sources) ---------- */
function field(host,spec){/* sources(p) → list of y in wavelengths-independent world units */
 const HX=9,HY=5;let key='',C,Q,w=0,h=0,im,cv=D.createElement('canvas');
 const prep=(p,W)=>{w=Math.min(420,Math.round(W/2));h=Math.round(w*HY/HX);cv.width=w;cv.height=h;im=cv.getContext('2d').createImageData(w,h);C=new Float32Array(w*h);Q=new Float32Array(w*h);const src=spec.sources(p),k=2*PI/p.l,n=src.length;let mx=0;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)/w*HX,y=(.5-(j+.5)/h)*HY;let a=0,b=0;for(const s of src){const r=Math.hypot(x,y-s)+.02,m=1/Math.sqrt(r+.15);a+=m*Math.cos(k*r);b+=m*Math.sin(k*r)}const u=Math.sqrt(x+.6)/n;a*=u;b*=u;C[j*w+i]=a;Q[j*w+i]=b}};
 const A=S.sim(host,{world:[-1.2,HX,-HY/2,HY/2],h:380,dt:.02,alt:spec.alt,controls:spec.controls,step:()=>{},onControl:(s,p)=>spec.upd(p),
  draw(g,s,p,t){const W=Math.round((g.px(HX)-g.px(0))),k2=JSON.stringify(p)+W;if(k2!==key){key=k2;prep(p,W)}const ct=Math.cos(2*PI*.7*t),st=Math.sin(2*PI*.7*t),d=im.data,rgbA=S.dark?1:0,base=[90,100,108];
   const dk=D.documentElement.dataset.theme!=='light',col=dk?[120,215,235]:[10,95,120],lo=dk?[16,24,28]:[250,252,252],mid=[(col[0]+lo[0])/2,(col[1]+lo[1])/2,(col[2]+lo[2])/2];
   for(let i=0;i<w*h;i++){let v=(C[i]*ct+Q[i]*st)*1.05;v=v>1?1:v<-1?-1:v;const c=v>0?col:lo,a=Math.abs(v),q=i*4;d[q]=mid[0]+(c[0]-mid[0])*a;d[q+1]=mid[1]+(c[1]-mid[1])*a;d[q+2]=mid[2]+(c[2]-mid[2])*a;d[q+3]=255}
   cv.getContext('2d').putImageData(im,0,0);g.ctx.imageSmoothingEnabled=true;g.ctx.drawImage(cv,g.px(0),g.py(HY/2),g.px(HX)-g.px(0),g.py(-HY/2)-g.py(HY/2));
   for(let i=0;i<4;i++){const x=-1.2+((t*.7+i)%4)*p.l;if(x>-1.15&&x<-.06)g.line(x,-HY/2,x,HY/2,{c:'acc2',w:2,alpha:.7})}
   let y0=-HY/2;for(const [a,b] of spec.holes(p)){g.line(0,y0,0,a,{c:'ink',w:5});y0=b}g.line(0,y0,0,HY/2,{c:'ink',w:5});spec.over&&spec.over(g,p,HX,HY)}});spec.upd(A.p);return A}
hot('w-pole',host=>field(host,{alt:'Vlny za dvěma štěrbinami',controls:[{id:'d',label:'vzdálenost štěrbin \\(d\\)',min:.4,max:3,step:.1,value:1.6},{id:'l',label:'vlnová délka \\(\\lambda\\)',min:.25,max:1,step:.05,value:.45},{id:'c',label:'ukázat směry maxim',type:'check',value:false}],sources:p=>[-p.d/2,p.d/2],holes:p=>[[-p.d/2-.1,-p.d/2+.1],[p.d/2-.1,p.d/2+.1]],
 over(g,p,X,Y){if(!p.c)return;let py=1e9;for(let m=-20;m<=20;m++){const s=m*p.l/p.d;if(Math.abs(s)>=.995)continue;const c=Math.sqrt(1-s*s),r=Math.min(X/c,s?Y/2/Math.abs(s):1e9);g.line(0,0,r*c,r*s,{c:'c4',w:2,dash:[6,5]});const q=r*.9;if(q*c>1.2&&py-g.py(q*s)>16&&(py=g.py(q*s),1))g.text(q*c,q*s,'m = '+(m<0?'−':'')+Math.abs(m),{c:'c4',bold:true,size:12,align:'center'})}},
 upd:p=>{const q=p.d/p.l,m=Math.floor(q+1e-9)-(Math.abs(q-Math.round(q))<1e-6?1:0);say('w-pole-out',`d/λ = ${nv(q,2,{w:5})}, první vedlejší maximum je v úhlu ${q>1?nv(Math.asin(1/q)*180/PI,0,{w:2}):S.nvNone(2)}°. Směrů s maximem je ${nv(2*Math.max(0,m)+1,0,{w:2})}.`)}}));
hot('w-pole1',host=>field(host,{alt:'Vlna za jednou štěrbinou',controls:[{id:'a',label:'šířka štěrbiny \\(a\\)',min:.15,max:3.5,step:.05,value:1.2},{id:'l',label:'vlnová délka \\(\\lambda\\)',min:.25,max:1,step:.05,value:.4}],sources:p=>{const n=Math.max(3,Math.ceil(p.a/p.l*7));return Array.from({length:n},(_,i)=>-p.a/2+p.a*(i+.5)/n)},holes:p=>[[-p.a/2,p.a/2]],
 over(g,p,X){const s=p.l/p.a;if(s>=.995)return;const t=s/Math.sqrt(1-s*s);for(const q of [1,-1]){const x=Math.min(X,2.45/t);g.line(0,0,x,q*x*t,{c:'c4',w:2,dash:[6,5]})}},
 upd:p=>{const s=p.l/p.a;say('w-pole1-out',`λ/a = ${nv(s,2,{w:4})}. `+(s<1?`První minimum je v úhlu ${nv(Math.asin(s)*180/PI,0,{w:2})}° (oranžová čára).`:`Štěrbina je užší než vlnová délka: minimum neexistuje, vlna jde do všech stran.`))}}));

/* ---------- Young's experiment: the set-up in space, both paths side by side, the screen ---------- */
hot('w-young',host=>{const X=15;let v,B=null;
 const calc=p=>{const lam=p.l/p.n,dy=lam*1e-9*p.L/(p.d*1e-3)*1e3,q=p.y/dy;return {lam,dy,q,I:p.c?1:4*Math.cos(PI*q)**2}};
 const hex=(q,k)=>'#'+q.map(x=>Math.round(255*Math.min(1,Math.max(0,x*k))**.8).toString(16).padStart(2,'0')).join('');
 const A=S.view3d(host,{view:{az:-52,el:27,zoom:Math.min(1.18,Math.max(.8,(host.clientWidth||900)/450)),dist:6},grid:0,axes:0,target:[.05,-.12,-.05],alt:'Laser svítí na destičku se dvěma štěrbinami, za ní je stínítko s proužky',
  controls:[{id:'d',label:'vzdálenost štěrbin \\(d\\)',min:.1,max:1,step:.05,value:.3,unit:'mm'},{id:'L',label:'vzdálenost stínítka \\(L\\)',min:.5,max:4,step:.1,value:2,unit:'m'},{id:'l',label:'vlnová délka \\(\\lambda\\)',min:400,max:700,step:5,value:550,unit:'nm'},{id:'y',label:'vybrané místo \\(y\\)',min:0,max:14,step:.1,value:5.5,unit:'mm'},{id:'n',label:'kde to stojí',options:[[1,'ve vzduchu'],[1.33,'ve vodě (n = 1,33)']],value:1},{id:'c',label:'zakrýt jednu štěrbinu',type:'check',value:false}],
  onControl:(s,p)=>{v=p;rest()},
  draw(g,p){const T=S.m3.trans,q=calc(p),col=wl(p.l),C=hex(col,1),yp=-.7,ys=.1+1.05*(p.L-.5)/3.5,sd=.05+.1*p.d,w=1.15,hh=.42,f=y=>p.c?.25:Math.cos(PI*y/q.dy)**2,O=[-sd,sd].slice(0,p.c?1:2);
   g.box(T(0,-1.42,0),.2,.42,.2,{fill:'pan2',c:'ink'});g.poly([[-.03,-1.2,0],[.03,-1.2,0],[sd+.05,yp-.012,0],[-sd-.05,yp-.012,0]],{fill:C,c:C,w:0,alpha:.55});g.text([0,-1.42,.2],'laser',{align:'center',bold:true,size:13});
   /* the plate: three opaque pieces with two gaps */
   const gw=.018,e=[[-.42,-sd-gw],[-sd+gw,sd-gw],[sd+gw,.42]];for(const [a,b] of e)g.box(T((a+b)/2,yp,0),b-a,.02,.5,{fill:'mut',c:'ink',w:1});if(p.c)g.box(T(sd,yp-.03,0),.09,.02,.5,{fill:'c2',c:'ink',w:1});
   for(const x of O)g.line([x,yp,-.2],[x,yp,.2],{c:C,w:3,bias:-.02});
   g.text([-.1,yp,.36],'destička se štěrbinami',{align:'center',bold:true,size:13});
   g.poly([[O[0],yp+.02,0],[-w,ys-.01,0],[w,ys-.01,0],[O[O.length-1],yp+.02,0]],{fill:C,c:C,w:0,alpha:.2});
   /* the screen: as many strips as needed, brightness at the middle of each */
   const N=Math.min(220,Math.max(110,Math.round(2*X/q.dy*14)));for(let i=0;i<N;i++){const a=-w+2*w*i/N,b=a+2*w/N+.001,m=1/3*(f(-X+2*X*(i+.17)/N)+f(-X+2*X*(i+.5)/N)+f(-X+2*X*(i+.83)/N));g.poly([[a,ys,-hh],[b,ys,-hh],[b,ys,hh],[a,ys,hh]],{fill:hex(col,m),c:hex(col,m),w:0})}
   g.poly([[-w,ys,-hh],[w,ys,-hh],[w,ys,hh],[-w,ys,hh]],{c:'ink',w:1.5});g.text([w*.55,ys,hh+.12],'stínítko (zeď)',{align:'center',bold:true,size:13});
   const P=[w*p.y/X,ys-.01,0];for(const x of O)g.line([x,yp,0],P,{c:'c4',w:2.2,bias:-.03});g.point(P,{c:'c4',size:6,bias:-.05});
   /* distances */
   const xl=.62,zl=-hh-.05;g.line([xl,yp,zl],[xl,ys,zl],{c:'mut',w:1.3});for(const y of [yp,ys])g.line([xl-.05,y,zl],[xl+.05,y,zl],{c:'mut',w:1.3});g.text([xl,(yp+ys)/2,zl],'L',{c:'mut',bold:true,dx:8,dy:10,size:14});
   g.line([-sd,yp-.03,-.31],[sd,yp-.03,-.31],{c:'mut',w:1.3});g.text([0,yp-.03,-.31],'d',{c:'mut',bold:true,align:'center',dy:12,size:14});
   if(P[0]>.12){g.line([0,ys-.01,-hh-.08],[P[0],ys-.01,-hh-.08],{c:'c4',w:1.5});g.text([P[0]/2,ys-.01,-hh-.08],'y',{c:'c4',bold:true,align:'center',dy:12,size:14})}}});
 v=A.p;
 /* the two paths drawn straight, aligned at the screen; the part that is longer is on the left */
 B=wide($('w-young-u'),{fit:[0,3.5],h:250,dt:.02,alt:'Dvě vlny po dráhách různé délky a jejich součet na stínítku',step:()=>{},
  draw(g,s,_,t){const p=v,q=calc(p),W=g.WX,Sx=W-1.55,ex=q.q>3?2+q.q%1:q.q,lv=(Sx-.35)/7.1,w=2*PI*.55*t,a=.33,R=[2.45,1.05],wave=(y,len)=>{const n=Math.round(len*26)+2;return lin(0,len,n).map(z=>[Sx-(len-z)*lv,y+a*Math.cos(2*PI*(z-len)+2*PI*len-w)])};
   g.line(Sx,.35,Sx,3.05,{c:'ink',w:4});g.text(Sx,3.28,'stínítko',{align:'center',size:12,bold:true});
   const x1=Sx-4*lv,x2=Sx-(4+ex)*lv;g.line(x1,R[0],Sx,R[0],{c:'line',w:1});g.path(wave(R[0],4),{c:'c1',w:2.5});g.dot(x1,R[0]+a*Math.cos(w),{c:'c1',size:4});g.text(.15,3.12,'bližší štěrbina',{c:'c1',bold:true,size:12});
   if(p.c)g.text(.15,R[1]+.68,'vzdálenější štěrbina je zakrytá',{c:'mut',size:12});
   else{const L=wave(R[1],4+ex),k=L.findIndex(z=>z[0]>=x1);g.line(x2,R[1],Sx,R[1],{c:'line',w:1});if(ex>.02)g.path(L.slice(0,k+1),{c:'c2',w:3});g.path(L.slice(Math.max(0,k)),{c:'c3',w:2.5});g.dot(x2,R[1]+a*Math.cos(w),{c:'c3',size:4});g.text(.15,R[1]+.68,'vzdálenější štěrbina',{c:'c3',bold:true,size:12});if(ex>.02){g.line(x2,.45,x1,.45,{c:'c2',w:1.5});for(const x of [x2,x1])g.line(x,.38,x,.52,{c:'c2',w:1.5});g.text(Math.max(.75,(x1+x2)/2),.18,`navíc ${nf(q.q,2)} λ`,{c:'c2',bold:true,size:12,align:'center'})}}
   const e1=Math.cos(2*PI*4-w),e2=p.c?0:Math.cos(2*PI*(4+q.q)-w),X0=Sx+.85,m=1.75,am=p.c?a:2*a*Math.abs(Math.cos(PI*q.q));g.dot(Sx,R[0]+a*e1,{c:'c1',size:5});if(!p.c)g.dot(Sx,R[1]+a*e2,{c:'c3',size:5});
   g.line(X0-.3,m,X0+.3,m,{c:'line',w:1});g.rect(X0-.13,m-am,.26,2*am,{c:'c4',w:1.2,fill:'c4',alpha:.3});g.dot(X0,m+a*(e1+e2),{c:'c4',size:6});g.text(X0,3.12,'součet',{c:'c4',bold:true,size:12,align:'center'})}});
 function rest(){if(!B)return;const p=v,q=calc(p),dy=q.dy,f=y=>p.c?1:4*Math.cos(PI*y/dy)**2,mk=[];if(!p.c)for(let m=-3;m<=3;m++)if(Math.abs(m*dy)<X*.97)mk.push({x:m*dy,y:4,shape:'dot',c:6,size:3,label:dy>2.4?(m<0?'−':'')+Math.abs(m):''});mk.push({x:p.y,y:q.I,shape:'dot',c:4,size:7});B.paint();
  const H=$('w-young-p');plot(H,{h:220,x:{label:'místo na stínítku y [mm]',min:-X,max:X},y:{label:'I / I₀',min:0,max:4.9,ticks:[0,1,2,3,4]},series:[{data:fnPts(f,-X,X,2400),c:1}],marks:mk});strip($('w-young-pr'),{h:52,plot:H,col:wl(p.l),f:u=>f(-X+2*X*u)/4});
  const st=q.I>3.6?'světlo':q.I<.4?'tma':'něco mezi';
  say('w-young-out',p.c?`Svítí jen bližší štěrbina, nemá s čím interferovat. Proužky zmizely a stínítko je osvětlené všude stejně.`:`Delší cesta má navíc ${nv(p.d*p.y/p.L*1e3,0,{w:6})} nm, to je ${nv(q.q,2,{w:5})} vlny. Vybrané místo: <b class="nv" style="min-width:10ch">${st}</b>. Proužky jsou od sebe ${nv(dy,2,{w:5})} mm.`)}
 rest()});

/* ---------- thin film ---------- */
hot('w-film',host=>{const PR={m:[1,1.33,1],a:[1,1.38,1.52],v:[1.5,1,1.5],o:[1,1.45,1.33]},N=p=>p.s==='x'?[p.n1,p.n2,p.n3]:PR[p.s],refl=(n,h,l)=>{const a=(n[0]-n[1])/(n[0]+n[1]),b=(n[1]-n[2])/(n[1]+n[2]);return a*a+b*b+2*a*b*Math.cos(4*PI*n[1]*h/l)};
 const color=(n,h)=>{let q=[0,0,0],m=[0,0,0];const a=Math.abs((n[0]-n[1])/(n[0]+n[1]))+Math.abs((n[1]-n[2])/(n[1]+n[2])),M=a*a||1;for(let l=390;l<=700;l+=5){const c=wl(l),r=refl(n,h,l)/M;for(let i=0;i<3;i++){q[i]+=c[i]*r;m[i]+=c[i]}}return q.map((x,i)=>x/m[i])};
 const upd=p=>{const n=N(p),f1=n[1]>n[0]+1e-9,f2=n[2]>n[1]+1e-9,k=(f1?1:0)+(f2?1:0),d=2*n[1]*p.h/p.l,ph=(d+(k%2?.5:0))%1,u=Math.min(ph,1-ph),st=n[0]===n[1]||n[1]===n[2]?-1:u<.08?1:u>.42?0:2;
  say('w-film-out',`Obrácení: nahoře ${f1?'ano':'ne'}, dole ${f2?'ano':'ne'}, celkem <b>${k}</b>. Optická dráha navíc 2n₂h = ${nv(2*n[1]*p.h,0,{w:4})} nm = ${nv(d,2,{w:4})} λ. Odraz světla ${nv(p.l,0)} nm: <b class="nv" style="min-width:9ch">${st<0?'jen 1 paprsek':st===1?'zesílený':st===0?'zeslabený':'něco mezi'}</b>`);
  const Y=Math.max(4,...lin(380,750,60).map(l=>100*refl(n,p.h,l)))*1.12;plot($('w-film-p'),{h:210,x:{label:'vlnová délka [nm]',min:380,max:750},y:{label:'odraz [%]',min:0,max:Y},series:[{data:fnPts(l=>100*refl(n,p.h,l),380,750),c:1,area:true}],marks:[{x:p.l,y:100*refl(n,p.h,p.l),shape:'dot',c:4,size:7}]})};
 const A=S.sim(host,{world:[0,12,0,5.2],h:300,alt:'Dva odražené paprsky od tenké vrstvy',controls:[{id:'s',label:'situace',options:[['m','mýdlová blána ve vzduchu'],['a','antireflexní vrstva na skle'],['v','vzduchová mezera mezi skly'],['o','olej na vodě'],['x','vlastní']],value:'m'},{id:'h',label:'tloušťka \\(h\\)',min:0,max:800,step:5,value:310,unit:'nm'},{id:'l',label:'vlnová délka ve vakuu',min:400,max:700,step:5,value:550,unit:'nm'},{id:'n1',label:'\\(n_1\\) nad',min:1,max:2.4,step:.01,value:1,when:q=>q.s==='x'},{id:'n2',label:'\\(n_2\\) vrstva',min:1,max:2.4,step:.01,value:1.5,when:q=>q.s==='x'},{id:'n3',label:'\\(n_3\\) pod',min:1,max:2.4,step:.01,value:1.7,when:q=>q.s==='x'}],onControl:(s,p)=>upd(p),
  draw(g,s,p){const n=N(p),T=3.1,h=.25+1.55*p.h/800,B=T-h,a=.45,c=rgb(wl(p.l)),fill=(y0,y1,v)=>g.rect(-9,y0,30,y1-y0,{c:'c1',fill:'c1',w:.01,alpha:.04+.16*(v-1)});fill(T,9,n[0]);fill(B,T,n[1]);fill(-4,B,n[2]);g.line(-9,T,21,T,{c:'ink',w:1.5});g.line(-9,B,21,B,{c:'ink',w:1.5});
   const x1=2.6,tb=h*.32,ray=(xa,ya,xb,yb,o={})=>g.arrow(xa,ya,xb,yb,{c:o.c||'c4',w:2.5});ray(x1-2*a,T+2,x1,T);ray(x1,T,x1+2*a,T+2,{c:'c2'});g.line(x1,T,x1+tb,B,{c:'c4',w:2.5});g.line(x1+tb,B,x1+2*tb,T,{c:'c3',w:2.5});ray(x1+2*tb,T,x1+2*tb+2*a,T+2,{c:'c3'});
   const f1=n[1]>n[0]+1e-9,f2=n[2]>n[1]+1e-9,mid=(T+B)/2;g.text(4.6,T+.35,`nahoře: ${f1?'obrátí se':'neobrátí se'}`,{c:'c2',bold:true,size:13});g.text(4.6,B-.35,`dole: ${f2?'obrátí se':'neobrátí se'}`,{c:'c3',bold:true,size:13});
   g.text(.2,T+.35,`n₁ = ${nf(n[0],2)}`,{size:13,bold:true});g.text(.2,mid,`n₂ = ${nf(n[1],2)}`,{size:13,bold:true});g.text(.2,B-.35,`n₃ = ${nf(n[2],2)}`,{size:13,bold:true});g.text(4.6,mid,'dráha navíc 2n₂h',{size:12,c:'mut'});
   g.text(4.6,.45,'laser',{size:12,c:'mut'});g.rect(6,.1,1,.7,{c:'mut',w:1.5,fill:c});g.text(7.4,.45,'bílé světlo',{size:12,c:'mut'});g.rect(10.1,.1,1.6,.7,{c:'mut',w:1.5,fill:rgb(color(n,p.h))})}});upd(A.p)});

/* ---------- N slits with the diffraction envelope ---------- */
hot('w-mr',host=>{const v=ctl('w-mr-ctl',[{id:'N',label:'počet štěrbin \\(N\\)',min:1,max:8,step:1,int:true,value:2},{id:'a',label:'šířka štěrbiny \\(a\\)',min:4,max:20,step:.5,value:9,unit:'µm'},{id:'d',label:'vzdálenost štěrbin \\(d\\)',min:5,max:60,step:1,value:40,unit:'µm'},{id:'l',label:'vlnová délka \\(\\lambda\\)',min:400,max:700,step:5,value:600,unit:'nm'}],()=>draw());
 function draw(){const d=Math.max(v.d,v.a*1.1),l=v.l/1000,X=.14,env=s=>{const q=PI*v.a*s/l;return Math.abs(q)<1e-6?1:(Math.sin(q)/q)**2},gr=s=>{const b=PI*d*s/l,k=Math.sin(b);return Math.abs(k)<1e-5?1:(Math.sin(v.N*b)/(v.N*k))**2},I=s=>env(s)*gr(s);
  plot(host,{h:270,x:{label:'sin θ',min:-X,max:X},y:{label:'I / I_{max}',min:0,max:1.05},legend:true,series:[{data:fnPts(env,-X,X,600),c:4,dash:'dash',label:'obálka (jedna štěrbina)'},{data:fnPts(I,-X,X,3000),c:1,label:'výsledek'}],lines:l/v.a<X?[{x:l/v.a,c:2,label:'kraj'}]:[]});strip($('w-mr-pr'),{h:46,plot:host,col:wl(v.l),f:u=>Math.pow(I(-X+2*X*u),.6)});
  const q=d/v.a,int=Math.abs(q-Math.round(q))<1e-6,m=Math.ceil(q-1e-6)-1;say('w-mr-out',v.N===1?`Jedna štěrbina: jen obálka. První minimum pro sin θ = λ/a = ${nv(l/v.a,3,{w:5})}.`:(d>v.d+1e-9?`Štěrbiny se nesmí překrývat, počítám s d = ${nv(d,1,{w:4})} µm. `:'')+`d/a = ${nv(q,2,{w:5})}, v centrálním maximu je ${nv(2*m+1,0,{w:2})} proužků (řády −${m} až ${m})${int?`, řád ${Math.round(q)} chybí`:''}. Sousední maxima dělí sin θ = λ/d = ${nv(l/d,3,{w:5})}.`)}
 draw()});

/* ---------- Rayleigh criterion ---------- */
hot('w-ray',host=>{const J1=x=>{let s=0;const n=64;for(let i=0;i<n;i++){const t=PI*(i+.5)/n;s+=Math.cos(t-x*Math.sin(t))}return s/n},TB=lin(0,60,3001).map(x=>x<1e-6?1:(2*J1(x)/x)**2),airy=x=>{x=Math.abs(x)*50;const i=Math.floor(x);return i>=3000?0:TB[i]+(TB[i+1]-TB[i])*(x-i)};
 const v=ctl('w-ray-ctl',[{id:'D',label:'průměr otvoru \\(D\\)',min:1,max:12,step:.5,value:4,unit:'mm'},{id:'l',label:'vlnová délka',min:400,max:700,step:10,value:550,unit:'nm'},{id:'s',label:'úhel mezi zdroji',min:20,max:600,step:10,value:200,unit:'µrad'}],()=>draw());
 const pic=D.createElement('div'),gr=D.createElement('div');host.append(pic,gr);const cv=D.createElement('canvas');cv.style.cssText='display:block;width:100%;border-radius:6px;background:rgb(0,0,0)';cv.setAttribute('role','img');cv.setAttribute('aria-label','Obraz dvou bodů za kruhovým otvorem');pic.append(cv);
 function draw(){const X=700,k=PI*v.D*1e-3/(v.l*1e-9)*1e-6,f=x=>airy(k*(x-v.s/2)),g=x=>airy(k*(x+v.s/2)),W=700,H=150,c=wl(v.l);cv.width=W;cv.height=H;const x=cv.getContext('2d'),im=x.createImageData(W,H);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const px=(i-W/2)*2,py=(j-H/2)*2,I=Math.min(1,airy(k*Math.hypot(px-v.s/2,py))+airy(k*Math.hypot(px+v.s/2,py)))**.55,q=4*(j*W+i);for(let m=0;m<3;m++)im.data[q+m]=255*Math.min(1,c[m]*I*.95+Math.max(0,I-.85));im.data[q+3]=255}x.putImageData(im,0,0);
  const R=1.22*v.l*1e-9/(v.D*1e-3)*1e6;plot(gr,{h:220,x:{label:'úhel [µrad]',min:-X,max:X},y:{label:'intenzita',min:0,max:2.05},legend:true,series:[{data:fnPts(f,-X,X,700),c:2,dash:'dash',thin:true,label:'zdroj 1'},{data:fnPts(g,-X,X,700),c:3,dash:'dash',thin:true,label:'zdroj 2'},{data:fnPts(x=>f(x)+g(x),-X,X,700),c:1,label:'součet'}]});
  say('w-ray-out',`Rayleighova mez θ<sub>R</sub> = ${nv(R,0,{w:3})} µrad, zdroje jsou ${nv(v.s,0,{w:3})} µrad od sebe: ${S.verdict(Math.abs(v.s/R-1)<.03?null:v.s>R,Math.abs(v.s/R-1)<.03?'právě na mezi':v.s>R?'rozlišíš je':'splývají')}`)}
 draw()});

/* ============================================================ modern physics */
/* ---------- black body ---------- */
hot('w-cern',host=>{const v=ctl('w-cern-ctl',[{id:'T',label:'teplota',min:2000,max:8000,step:100,value:5800,unit:'K'},{id:'k',label:'ukázat klasickou předpověď (Rayleigh–Jeans)',type:'check',value:true}],()=>draw());
 function draw(){const T=v.T,P=l=>{const L=l*1e-6,x=h*c0/(L*kB*T);return x>300?0:2*PI*h*c0*c0/L**5/(Math.exp(x)-1)*1e-12},J=l=>2*PI*c0*kB*T/(l*1e-6)**4*1e-12,lm=2.898e3/T,top=P(lm)*1.25,s=[{data:fnPts(P,.02,3,600),c:1,area:true,label:'skutečnost = Planck'}];if(v.k)s.push({data:fnPts(J,.05,3,600).map(q=>[q[0],q[1]>top*1.5?NaN:q[1]]),c:2,dash:'dash',label:'klasická teorie'});
  plot(host,{h:300,x:{label:'vlnová délka [µm]',min:0,max:3},y:{label:'vyzařování [MW/m² na µm]',min:0,max:top},legend:true,series:s,lines:[{x:.38,c:6},{x:.75,c:6,label:'← viditelné'}],marks:[{x:lm,y:P(lm),shape:'dot',c:4,size:6}]});
  say('w-cern-out',`Vrchol na ${nv(lm*1000,0,{w:4})} nm (${lm<.38?'ultrafialové':lm<=.75?'viditelné':'infračervené'} světlo). Z metru čtverečního jde ${nv(5.67e-8*T**4/1e6,1,{w:5})} MW. Rozsah svislé osy se s teplotou mění.`)}
 draw()});

/* ---------- photoelectric effect: the tube with two plates, then both graphs ---------- */
hot('w-foto',host=>{const K=[['Cs','cesium',2.1],['Na','sodík',2.3],['Zn','zinek',4.3],['Pt','platina',5.6]];
 const ek=p=>HC/p.l-K[p.m][2],cur=(p,U)=>{const E=ek(p);if(E<=0)return 0;const s=Math.min(1,Math.max(0,(U+E)/(E+1)));return p.I*(1-(1-s)**2)};
 const XL=-2,XR=2,PY=.62,SRC=[.35,2.05],HIT=[XL+.06,PY],dir=(()=>{const a=HIT[0]-SRC[0],b=HIT[1]-SRC[1],l=Math.hypot(a,b);return [a/l,b/l,l]})();
 /* e-energies in eV, v² = energy; the voltage acts evenly along the way between the plates */
 /* own random numbers with a fixed start: the picture changes smoothly with the sliders even when paused */
 const rnd=s=>(s.n=(s.n*16807)%2147483647)/2147483647;
 const step=(s,dt,p)=>{const E=ek(p);s.a+=dt*4.5*p.I;while(s.a>=1){s.a--;s.ph.push({r:.25,o:(rnd(s)-.5)*.55,k:rnd(s)})}
  for(const f of s.ph)f.r+=2.6*dt;s.ph=s.ph.filter(f=>{if(f.r<dir[2])return true;if(E>0&&s.el.length<90)s.el.push({x:XL+.08,y:PY+f.o*.75,v:Math.sqrt(E*(.08+.92*f.k))});return false});
  for(const e of s.el){e.v+=p.U/(2*(XR-XL))*1.5*dt;e.x+=1.5*e.v*dt}s.el=s.el.filter(e=>e.x<XR-.06&&e.x>XL+.05)};
 const A=wide(host,{fit:[-1.95,2.45],mid:true,minW:5.9,h:370,dt:.02,alt:'Baňka se dvěma destičkami, světlo dopadá na levou a uvolňuje elektrony',
  controls:[{id:'l',label:'vlnová délka \\(\\lambda\\)',min:150,max:700,step:5,value:400,unit:'nm'},{id:'I',label:'počet fotonů za sekundu',min:.2,max:2,step:.1,value:1,unit:'×'},{id:'U',label:'napětí \\(U\\)',min:-7,max:4,step:.1,value:0,unit:'V'},{id:'m',label:'kov levé destičky',options:K.map((k,i)=>[i,`${k[1]} (${nf(k[2],1)} eV)`]),value:0}],
  init(p){const s={ph:[],el:[],a:0,n:7919};for(let i=0;i<130;i++)step(s,.02,p);return s},step,resetOnChange:true,onControl:()=>draw(),
  draw(g,s,p){const vis=p.l>=390,C=vis?rgb(wl(p.l)):'c5',y0=-1.35;
   /* wires, source and meter */
   g.path([[XL,PY-.6],[XL,y0],[XR,y0],[XR,PY-.6]],{c:'mut',w:2});g.circle(1.1,y0,.33,{c:'ink',w:2,fill:'bg'});g.text(1.1,y0,'A',{align:'center',bold:true});g.text(1.1,y0-.5,`proud ${nf(cur(p,p.U),2)}`,{align:'center',size:12,c:'c4',bold:true});
   g.rect(-1.45,y0-.24,.9,.48,{c:'ink',w:2,fill:'bg'});g.text(-1,y0,`${p.U<0?'−':p.U>.04?'+':''}${nf(Math.abs(p.U),1)} V`,{align:'center',size:12,bold:true});g.text(-1,y0-.5,'zdroj napětí',{align:'center',size:12,c:'mut'});
   /* the tube */
   const T=[];for(let i=0;i<=80;i++){const a=2*PI*i/80,c=Math.cos(a),q=Math.sin(a);T.push([Math.sign(c)*Math.abs(c)**.55*2.55,PY+Math.sign(q)*Math.abs(q)**.55*.98])}g.poly(T,{c:'mut',w:1.5,fill:'acc2',alpha:.07,stroke:false});g.path(T,{c:'mut',w:1.5});g.text(0,PY-.8,'vakuum',{align:'center',size:12,c:'mut'});
   /* light */
   const n=[-dir[1],dir[0]],at=(r,o)=>[SRC[0]+dir[0]*r+n[0]*o,SRC[1]+dir[1]*r+n[1]*o];g.poly([at(.1,-.12),at(dir[2],-.34),at(dir[2],.34),at(.1,.12)],{c:C,fill:C,alpha:.14,stroke:false});
   for(const f of s.ph){const P=[];for(let i=0;i<=26;i++){const z=-.2+.4*i/26;if(f.r+z>dir[2])break;const q=.07*Math.cos(PI*z/.4)*Math.sin(2*PI*z/(.07+.1*(p.l-150)/550));P.push(at(f.r+z,f.o*f.r/dir[2]+q))}if(P.length>2)g.path(P,{c:C,w:2})}
   g.poly([at(-.35,-.2),at(.12,-.2),at(.12,.2),at(-.35,.2)],{c:'ink',w:2,fill:'pan2'});g.text(SRC[0]+.5,SRC[1]+.12,vis?'světlo':'světlo (ultrafialové)',{size:12,bold:true});
   /* plates and electrons */
   g.line(XL,PY-.6,XL,PY+.6,{c:'ink',w:8});g.line(XR,PY-.6,XR,PY+.6,{c:'ink',w:8});for(const e of s.el)g.dot(e.x,e.y,{c:'c1',size:4});
   g.text(XL+.12,PY-.8,K[p.m][1],{size:12,bold:true});g.text(.35,PY+.72,'elektrony',{c:'c1',bold:true,size:12,align:'left',dx:18})}});
 function draw(){const v=A.p,W=K[v.m][2],E=HC/v.l,f=c0/(v.l*1e-9)/1e14,Ek=E-W,HF=h*1e14/eV,X=21;
  plot($('w-foto-f'),{h:290,x:{label:'frekvence f [10¹⁴ Hz]',unit:'·10¹⁴ Hz',min:0,max:X},y:{label:'E_{k,max} [eV]',min:-6,max:6.5},legend:true,series:[...K.filter((k,i)=>i!==+v.m).map((k,i)=>({data:[[k[2]/HF,0],[X,X*HF-k[2]]],c:6,dash:'dot',thin:true,tip:false,label:i?undefined:'ostatní kovy'})),{data:[[0,-W],[W/HF,0]],c:1,dash:'dash',thin:true,tip:false},{data:[[W/HF,0],[X,X*HF-W]],c:1,label:K[v.m][1]}],lines:[{y:0,c:6}],marks:[{x:W/HF,y:0,shape:'dot',c:2,size:5,label:'práh'},{x:0,y:-W,shape:'dot',c:3,size:5,label:'−Φ'},{x:f,y:Ek,shape:'dot',c:4,size:7}]});
  plot($('w-foto-u'),{h:290,x:{label:'napětí U [V]',min:-7,max:4},y:{label:'proud (poměrně)',min:0,max:2.2},legend:true,series:[{data:fnPts(U=>cur(v,U),-7,4,500),c:4,label:'proud elektronů'}],lines:[{x:0,c:6}],marks:[...(Ek>0?[{x:-Ek,y:0,shape:'dot',c:2,size:6,label:'−U_b'}]:[]),{x:v.U,y:cur(v,v.U),shape:'dot',c:4,size:7}]});
  say('w-foto-out',`Foton nese ${nv(E,2,{w:4})} eV, vytržení stojí ${nv(W,1)} eV. `+(Ek>0?`Zbyde E<sub>k,max</sub> = ${nv(Ek,2,{w:4})} eV, brzdné napětí ${nv(Ek,2,{w:4})} V, rychlost ${sc(Math.sqrt(2*Ek*eV/me),1,8)} m/s.`:`<b>Nestačí to</b>, neuvolní se nic, ať svítíš sebevíc. Prahová vlnová délka je ${nv(HC/W,0,{w:3})} nm.`))}
 draw()});

/* ---------- Compton scattering: one collision in three stages, energy account below, momentum in its own picture ---------- */
hot('w-comp',host=>{const calc=p=>{const f=p.f*PI/180,l=HC/p.E,dl=2.4263*(1-Math.cos(f)),l2=l+dl,E2=HC/l2,al=p.E/511,ps=p.f<1?PI/2:Math.atan(1/((1+al)*Math.tan(f/2)));return {f,l,l2,dl,E2,K:p.E-E2,ps,d2:[Math.cos(f),Math.sin(f)],de:[Math.cos(ps),-Math.sin(ps)]}};
 const T1=1.7,T2=2,T3=3.4,LS=.3,kev=x=>nf(x,x>.004&&x<9.95?1:0)+' keV';let B=null;
 const upd=p=>{const q=calc(p);say('w-comp-out',`Vlna se prodloužila z ${nv(q.l,2,{w:6})} pm na ${nv(q.l2,2,{w:6})} pm, tedy o ${nv(q.dl,2,{w:4})} pm. Foton předal elektronu ${nv(100*q.K/p.E,0,{w:2})} % své energie.`);say('w-comp-u-out',`Foton odletěl pod úhlem ${nv(p.f,0,{w:3})}° nahoru, elektron pod úhlem ${q.K>.01?nv(Math.abs(q.ps*180/PI),0,{w:3}):S.nvNone(3)}° dolů.`);B&&B.paint()};
 /* photon: 2.4 waves around the distance c0 on the ray d; bracket with the wavelength on one side, the energy on the other */
 const ph=(g,d,c0,l,c,sym,en,al,off=.55)=>{const k=d[0]<-.33?-1:1,n=[-d[1]*k,d[0]*k],H=1.2*l,at=(r,o)=>[d[0]*r+n[0]*o,d[1]*r+n[1]*o],P=[];for(let i=0;i<=110;i++){const z=-H+2*H*i/110;P.push(at(c0+z,.26*Math.cos(PI*z/H/2)**.6*Math.cos(2*PI*z/l)))}g.path(P,{c,w:2.5,alpha:al});
  const a=at(c0-l/2,-.4),b=at(c0+l/2,-.4);g.line(...a,...b,{c,w:1.5,alpha:al});for(const r of [-l/2,l/2])g.line(...at(c0+r,-.33),...at(c0+r,-.47),{c,w:1.5,alpha:al});const m=at(c0,-.66);g.text(...m,sym,{c,bold:true,size:14,align:'center'});
  const e=at(c0,off);g.text(...e,en,{c,bold:true,size:12,align:k<0?'left':n[0]<-.35?'right':'center'})};
 const A=wide(host,{fit:[-3.75,3.15],mid:true,minW:8.4,h:(host.clientWidth||900)<520?330:430,dt:.02,tmax:T3,alt:'Srážka fotonu s elektronem: před, náraz, po',controls:[{id:'E',label:'energie fotonu',min:20,max:500,step:10,value:200,unit:'keV'},{id:'f',label:'úhel rozptylu \\(\\varphi\\)',min:0,max:180,step:5,value:90,unit:'°'}],step:()=>{},onControl:(s,p)=>upd(p),
  draw(g,s,p,t){t=t||0;const q=calc(p),miss=p.f<1,after=t>=T2-1e-6,hit=t>=T1&&!after,u=Math.min(1,Math.max(0,(t-T2)/(T3-T2-.15))),l2=LS*q.l2/q.l,cap=after&&miss?'3. Úhel 0°: foton proletěl a nic nepředal':after?'3. Po srážce: foton má delší vlnu, elektron letí pryč':hit&&!miss?'2. Náraz: foton předává elektronu energii':'1. Před srážkou: foton letí zleva, elektron stojí';
   g.text(0,2.88,cap,{align:'center',bold:true,size:g.WX*g.k<420?12:14});
   /* the set-up around: tube, piece of graphite, detector */
   g.rect(-.8,-.8,1.6,1.6,{c:'mut',w:1,fill:'pan2',alpha:.6});if(!after)g.text(-.76,-.98,'kousek grafitu',{c:'mut',size:11});
   g.rect(-4.1,-.28,.75,.56,{c:'ink',w:1.5,fill:'pan2'});g.text(-4.1,-.5,'rentgenka',{size:11,c:'mut'});
   const D=2.25,n=[-q.d2[1],q.d2[0]],c=(r,o)=>[q.d2[0]*r+n[0]*o,q.d2[1]*r+n[1]*o];g.line(-3.35,0,2.6,0,{c:'mut',w:1,dash:[5,5]});g.line(0,0,...c(D,0),{c:'c2',w:1,dash:[5,5]});
   g.poly([c(D,-.3),c(D,.3),c(D+.28,.3),c(D+.28,-.3)],{c:'ink',w:1.5,fill:'pan2'});const dl=q.f<1.2?c(D+.45,0):q.f<1.9?[q.d2[0]*(D+.14)+.42,q.d2[1]*(D+.14)]:q.f<2.25?[q.d2[0]*(D+.14)-.42,q.d2[1]*(D+.14)]:q.f<2.75?[q.d2[0]*(D+.14),q.d2[1]*(D+.14)+.5]:[q.d2[0]*(D+.14),-.95];g.text(...dl,'detektor',{size:11,c:'mut',align:q.f<1.9?'left':q.f<2.25?'right':'center'});
   if(p.f>=15)g.path(lin(0,q.f,40).map(z=>[.52*Math.cos(z),.52*Math.sin(z)]),{c:'mut',w:1.5});if(p.f>=30&&(!after||u>=1))g.text(.7*Math.cos(q.f/2),.7*Math.sin(q.f/2),'φ',{align:'center',bold:true,size:13});
   const x0=-2.35,x1=-1.2*LS-.12,inc=x0+(x1-x0)*Math.min(1,t/T1);
   if(!after)ph(g,[1,0],inc,LS,'c4','λ','foton '+kev(p.E));else if(p.f<140)ph(g,[1,0],x0,LS,'c4','λ','foton před: '+kev(p.E),.55,-.95);
   if(hit&&!miss)for(let i=0;i<8;i++){const a=PI/8+i*PI/4;g.line(.22*Math.cos(a),.22*Math.sin(a),.42*Math.cos(a),.42*Math.sin(a),{c:'c4',w:2.5})}
   if(after){const H=1.2*l2,r=Math.min(H+.15,D-.05-H)+(Math.max(D-.05-H,H*.75)-Math.min(H+.15,D-.05-H))*u;ph(g,q.d2,r,l2,'c2','λ′','foton po: '+kev(q.E2),1,q.f>2.5?.95:.55);const v=Math.sqrt(1-1/(1+q.K/511)**2),R=(q.K>.01?.25+1.75*v:0)*u,e=[q.de[0]*R,q.de[1]*R];if(R>.05)g.arrow(...e,e[0]+q.de[0]*.6,e[1]+q.de[1]*.6,{c:'c3',w:2.5});g.dot(...e,{c:'c3',size:9});const tx=e[0]+q.de[0]*.7+.1,fit=g.px(tx)+108<g.px(g.WX/2);if(miss)g.text(0,-.5,'elektron stojí dál',{c:'c3',bold:true,size:12,align:'center'});else if(fit)g.text(tx,e[1]+q.de[1]*.7-.12,'elektron: '+kev(q.K),{c:'c3',bold:true,size:12});else g.text(g.WX/2-.1,e[1]+q.de[1]*.7-.5,'elektron: '+kev(q.K),{c:'c3',bold:true,size:12,align:'right'})}
   else{g.dot(0,0,{c:'c3',size:9});if(!hit)g.text(.22,-.3,'elektron stojí',{c:'c3',bold:true,size:12})}
   /* where the energy is */
   const W=Math.min(g.WX/2-.35,3.9),y=-3.05,h=.3,k=after?q.E2/p.E:1;g.text(-W,y+.5,'kdo má energii',{size:12,c:'mut'});g.rect(-W,y,2*W*k,h,{c:after?'c2':'c4',w:1,fill:after?'c2':'c4'});if(k<.9995)g.rect(-W+2*W*k,y,2*W*(1-k),h,{c:'c3',w:1,fill:'c3'});
   g.text(-W,y-.28,'foton '+kev(after?q.E2:p.E),{c:after?'c2':'c4',bold:true,size:12});g.text(W,y-.28,'elektron '+kev(after?q.K:0),{c:'c3',bold:true,size:12,align:'right'})}});
 B=wide($('w-comp-u'),{fit:[-1.95,2.05],mid:true,minW:5.4,h:290,alt:'Hybnost fotonu a elektronu po srážce, rozdělená na směr doprava a nahoru',
  draw(g){const p=A.p,q=calc(p),sc=1.6,ox=-.45,r=q.E2/p.E*sc,b=[ox+q.d2[0]*r,q.d2[1]*r],e=[ox+sc-q.d2[0]*r,-q.d2[1]*r],v=b[1],o=v<.12?.13:0,wx=g.WX/2;g.line(-wx+.1,0,wx-.1,0,{c:'line',w:1});
   if(v>.12){g.line(b[0],0,...b,{c:'c2',w:1.5,dash:[4,4]});g.line(e[0],0,...e,{c:'c3',w:1.5,dash:[4,4]})}
   if(v>.42){const L=q.d2[0]<-.05;g.text(b[0]+(L?-.1:.1),v*.5,'nahoru',{c:'c2',size:12,bold:true,align:L?'right':'left'});const w=g.px(e[0])+84<g.px(wx);g.text(w?e[0]+.1:wx-.1,w?-v*.5:e[1]-.24,'stejně dolů',{c:'c3',size:12,bold:true,align:w?'left':'right'})}
   g.arrow(ox,0,ox+sc,0,{c:'c4',w:3.5});g.arrow(ox,o,b[0],b[1]+o,{c:'c2',w:3});if(q.K>.01)g.arrow(ox,-o,e[0],e[1]-o,{c:'c3',w:3});g.dot(ox,0,{c:'ink',size:4});
   leg(g,-wx+.12,2,[['foton před','c4'],['foton po','c2'],['elektron po','c3']])}});
 upd(A.p)});

/* ---------- electrons one by one ---------- */
hot('w-elek',host=>{const D0=.3,I=(x,p)=>{const dl=D0*Math.sqrt(100/p.E),z=PI*x/dl,e=z/4,n=Math.abs(e)<1e-6?1:(Math.sin(e)/e)**2;return n*(p.det?.5:Math.cos(z)**2)},NB=60;
 const upd=(p,n)=>say('w-elek-out',`Dopadlo ${nv(n,0,{w:4})} elektronů, každý má λ = ${nv(1.2264/Math.sqrt(p.E),3)} nm. ${p.det?'Víš, kudy letěly: proužky nejsou.':'Nevíš, kudy letěly: proužky vznikají.'}`);
 const A=wide(host,{fit:[0,4.3],h:330,dt:.02,tmax:1e9,alt:'Body na stínítku a jejich četnost',resetOnChange:['det','E'],controls:[{id:'E',label:'energie elektronů',min:50,max:400,step:10,value:100,unit:'eV'},{id:'r',label:'elektronů za sekundu',min:5,max:400,step:5,value:60},{id:'det',label:'detektor u štěrbin',type:'check',value:false}],
  init:()=>({q:[],b:new Array(NB).fill(0),a:0,n:0}),step(s,dt,p){s.a+=p.r*dt;while(s.a>=1&&s.n<4000){s.a--;let x;do x=2*Math.random()-1;while(Math.random()>I(x,p));s.n++;s.q.push([x,Math.random()]);s.b[Math.min(NB-1,Math.floor((x+1)/2*NB))]++}},onControl:(s,p)=>upd(p,s.n),
  draw(g,s,p){const L=g.WX-.2,X=x=>.1+(x+1)/2*L;g.rect(.1,2.05,L,2.15,{c:'mut',w:1.5,fill:'pan2'});for(const [x,y] of s.q)g.dot(X(x),2.12+2*y,{c:'acc2',size:1.8});
   let m=0,sum=0;for(let i=0;i<NB;i++)sum+=I(-1+(i+.5)*2/NB,p);const th=i=>s.n*I(-1+(i+.5)*2/NB,p)/sum;for(let i=0;i<NB;i++)m=Math.max(m,s.b[i],th(i));m=Math.max(m,4);const w=L/NB;for(let i=0;i<NB;i++)if(s.b[i])g.rect(.1+i*w,.08,w*.86,1.75*s.b[i]/m,{c:'acc2',fill:'acc2',w:.01,alpha:.55});
   g.path(fnPts(x=>.08+1.75*(s.n||0)*I(x,p)/sum/m,-1,1,300).map(q=>[X(q[0]),q[1]]),{c:'c4',w:2});g.line(.1,.08,.1+L,.08,{c:'mut',w:1.2});g.text(.2,1.8,'počet dopadů',{c:'mut',size:12});g.text(X(1)-.1,1.8,'|ψ|²',{c:'c4',size:13,bold:true,align:'right'});if(s.n!==s.sh){s.sh=s.n;upd(p,s.n)}}});upd(A.p,0)});

/* ---------- wave packet ---------- */
hot('w-bal-x',host=>{const K0=12,v=ctl('w-bal-ctl',[{id:'s',label:'neurčitost polohy \\(\\Delta x\\)',min:.1,max:2,step:.05,value:.6,unit:'nm'}],()=>draw());
 function draw(){const s=v.s,sk=1/(2*s),A=Math.sqrt(1/(s*Math.sqrt(2*PI))),e=x=>A*Math.exp(-x*x/4/s/s),Y=A*1.15;
  plot(host,{h:260,x:{label:'poloha x [nm]',min:-5,max:5},y:{label:'vlna ψ',min:-Y,max:Y},series:[{data:fnPts(e,-5,5,300),c:4,dash:'dash',thin:true,tip:false},{data:fnPts(x=>-e(x),-5,5,300),c:4,dash:'dash',thin:true,tip:false},{data:fnPts(x=>e(x)*Math.cos(K0*x),-5,5,1200),c:1}]});
  const P=k=>1/(sk*Math.sqrt(2*PI))*Math.exp(-((k-K0)**2)/2/sk/sk);plot($('w-bal-p'),{h:260,x:{label:'hybnost p [ħ/nm]',min:0,max:24},y:{label:'pravděpodobnost',min:0,max:P(K0)*1.15},series:[{data:fnPts(P,0,24,900),c:3,area:true}]});
  say('w-bal-out',`Δx = ${nv(s,2,{w:4})} nm, Δp = ${nv(sk,2,{w:5})} ħ/nm. Součin je pořád ${nv(.5,1)} ħ, to je nejlepší možný případ. Rychlost elektronu je tak neurčitá o ${nv(hb*sk*1e9/me/1000,0,{w:4})} km/s.`)}
 draw()});

/* ---------- potential well ---------- */
hot('w-jama',host=>{const C=hb*hb/2/me/eV*1e18;/* ħ²/2m in eV·nm² */
 const v=ctl('w-jama-ctl',[{id:'L',label:'šířka jámy \\(L\\)',min:.3,max:1.2,step:.01,value:.6,unit:'nm'},{id:'t',label:'stěny',options:[['n','nekonečně vysoké'],['k','konečné']],value:'n'},{id:'V',label:'hloubka jámy',min:2,max:28,step:.5,value:15,unit:'eV',when:q=>q.t==='k'},{id:'s',label:'kreslit',options:[['p','vlnu ψ'],['q','pravděpodobnost |ψ|²']],value:'p'},{id:'j',label:'skok ze základního stavu na',options:[[2,'n = 2'],[3,'n = 3'],[4,'n = 4']],value:2}],()=>draw());
 const levels=()=>{const o=[];if(v.t==='n'){for(let n=1;n<=6;n++)o.push({n,E:C*(n*PI/v.L)**2,k:n*PI/v.L});return o}const z0=Math.sqrt(v.V/C)*v.L/2;for(let n=1;(n-1)*PI/2<z0;n++){let a=(n-1)*PI/2,b=Math.min(z0,n*PI/2);for(let i=0;i<60;i++){const z=(a+b)/2;z-(n*PI/2-Math.asin(Math.min(1,z/z0)))>0?b=z:a=z}const k=2*a/v.L;o.push({n,E:C*k*k,k,q:Math.sqrt(Math.max(0,v.V-C*k*k)/C)})}return o};
 function draw(){const Lv=levels(),Y=30,X=1,H=v.L/2,see=Lv.filter(l=>l.E<Y*.97),gap=see.length>1?see[1].E-see[0].E:4,a=Math.min(2.2,Math.max(.45,gap*.32));
  const psi=l=>x=>{const f=l.n%2?Math.cos:Math.sin;if(Math.abs(x)<=H)return f(l.k*x);if(v.t==='n')return 0;return f(l.k*H)*Math.exp(-l.q*(Math.abs(x)-H))*(x<0&&l.n%2===0?-1:1)};
  const ser=[v.t==='n'?{data:[[-H,Y],[-H,0],[H,0],[H,Y]],c:6}:{data:[[-X,v.V],[-H,v.V],[-H,0],[H,0],[H,v.V],[X,v.V]],c:6}];
  for(const l of see){const f=psi(l),w=v.t==='n'?H:X;ser.push({data:[[-H,l.E],[H,l.E]],c:6,dash:'dot',thin:true},{data:fnPts(x=>l.E+a*(v.s==='p'?f(x):f(x)**2),-w,w,240),c:1})}
  const b=Lv.find(l=>l.n===+v.j);if(b&&b.E<Y)ser.push({data:[[H*.72,Lv[0].E],[H*.72,b.E]],c:4});
  plot(host,{h:400,tip:false,x:{label:'poloha [nm]',min:-X,max:X},y:{label:'energie [eV]',min:0,max:Y},series:ser,marks:[...see.map(l=>({x:v.t==='n'?H:.84,y:l.E,shape:'dot',c:1,size:2,label:gap>1||l.n>2||l.n===1?`n = ${l.n}`:''})),...(b&&b.E<Y?[{x:H*.72,y:b.E,shape:'dot',c:4,size:6}]:[])]});
  const d=b?b.E-Lv[0].E:0;say('w-jama-out',`E₁ = ${nv(Lv[0].E,2,{w:5})} eV. `+(v.t==='k'?`Vázaných stavů je ${nv(Lv.length,0,{w:2})}, nad ${nv(v.V,1,{w:4})} eV je elektron volný. `:'')+(b?`Skok 1 → ${v.j} pohltí foton ${nv(d,2,{w:5})} eV, λ = ${nv(HC/d,0,{w:4})} nm (${band(HC/d)}).`:`Hladina n = ${v.j} v téhle jámě není.`))}
 draw()});

/* ---------- tunnelling ---------- */
hot('w-tun',host=>{const C=hb*hb/2/me/eV*1e18,v=ctl('w-tun-ctl',[{id:'E',label:'energie elektronu \\(E\\)',min:.5,max:12,step:.1,value:3,unit:'eV'},{id:'V',label:'výška bariéry \\(E_{p0}\\)',min:1,max:12,step:.1,value:5,unit:'eV'},{id:'L',label:'tloušťka \\(L\\)',min:.05,max:1.2,step:.01,value:.25,unit:'nm'}],()=>draw());
 const cx=(a,b)=>[a,b],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],inv=a=>{const m=a[0]*a[0]+a[1]*a[1];return [a[0]/m,-a[1]/m]};
 function draw(){const E=Math.abs(v.E-v.V)<.001?v.E+.002:v.E,k=Math.sqrt(E/C),un=E<v.V,q=Math.sqrt(Math.abs(v.V-E)/C),L=v.L;
  /* go backwards from the transmitted wave e^{ik(x−L)}: ψ(L) = 1, ψ′(L) = ik */
  const inside=x=>{const u=x-L,c=un?Math.cosh(q*u):Math.cos(q*u),s=un?Math.sinh(q*u):Math.sin(q*u);return [c,k*s/q]},p0=inside(0),dp=[(un?1:-1)*q*(un?Math.sinh(q*-L):Math.sin(q*-L)),k*(un?Math.cosh(q*-L):Math.cos(q*-L))];
  const A=mul([.5,0],add(p0,mul([0,-1/k],dp))),B=mul([.5,0],add(p0,mul([0,1/k],dp))),n=inv(A),T=n[0]*n[0]+n[1]*n[1];
  const psi=x=>{let z;if(x<0)z=add(mul(A,[Math.cos(k*x),Math.sin(k*x)]),mul(B,[Math.cos(k*x),-Math.sin(k*x)]));else if(x<=L)z=inside(x);else z=[Math.cos(k*(x-L)),Math.sin(k*(x-L))];return mul(z,n)};
  const X0=-1.5,X1=2.7;plot(host,{h:310,x:{label:'poloha [nm]',min:X0,max:X1},y:{label:'ψ (dopadající vlna má výšku 1)',min:-2.2,max:4.2},legend:true,areas:[],series:[{data:[[0,-2.2],[0,4.2],[L,4.2],[L,-2.2]],c:4,area:true,tip:false,label:'bariéra'},{data:fnPts(x=>{const z=psi(x);return z[0]**2+z[1]**2},X0,X1,900),c:2,dash:'dash',thin:true,label:'|ψ|²'},{data:fnPts(x=>psi(x)[0],X0,X1,900),c:1,label:'vlna ψ'}]});
  const pr=2*q*Math.sqrt(1836)*L/Math.LN10,pw=x=>x>.001?nv(100*x,x>.1?1:2,{w:6})+' %':sc(x,1,9);say('w-tun-out',un?`Projde ${pw(T)} elektronů, odhad e<sup>−2κL</sup> dává ${pw(Math.exp(-2*q*L))}. Vlna v bariéře slábne na 1/e za ${nv(1/q,3,{w:5})} nm. Proton by prošel s pravděpodobností řádu 10<sup>−${nf(pr,0)}</sup>.`:`Elektron má energie dost, a přesto se část odrazí: projde ${pw(T)}. Klasicky by prošly všechny.`)}
 draw()});

/* ---------- hydrogen levels ---------- */
hot('w-vod',host=>{const E=n=>n>=99?0:-13.6/n/n,o=[1,2,3,4,5,6],name=n=>n===1?'Lymanova':n===2?'Balmerova':n===3?'Paschenova':'vzdálená infračervená';
 const upd=p=>{const a=+p.a,b=+p.b,d=Math.abs(E(a)-E(b)),lo=Math.min(a,b);if(a===b){say('w-vod-out','Stejná hladina, nic se nestane.');return}if(Math.max(a,b)>=99){say('w-vod-out',b>=99?`Ionizace z n = ${a}: foton musí mít aspoň ${nv(d,2,{w:5})} eV, tedy λ nejvýš ${nv(HC/d,0,{w:4})} nm.`:`Volný elektron se zachytil na n = ${b}: vyzáří aspoň ${nv(d,2,{w:5})} eV, λ nejvýš ${nv(HC/d,0,{w:4})} nm.`);return}say('w-vod-out',`${a>b?'Vyzáří':'Pohltí'} foton ${nv(d,2,{w:5})} eV, λ = ${nv(HC/d,0,{w:4})} nm: ${band(HC/d)}${HC/d>=380&&HC/d<=750?` (${colName(HC/d)})`:''}. ${name(lo)} série.`)};
 const opt=[...o.map(n=>[n,`n = ${n}`]),[99,'volný elektron']],A=wide(host,{fit:[-14.8,1.6],minW:14,h:420,alt:'Hladiny atomu vodíku a vyznačený přechod',controls:[{id:'a',label:'z hladiny',options:opt,value:3},{id:'b',label:'na hladinu',options:opt,value:2}],onControl:(s,p)=>upd(p),
  draw(g,s,p){const X0=.5,X1=Math.max(6,g.WX-9),xa=(X0+X1)/2,a=+p.a,b=+p.b;g.rect(X0,0,X1-X0,1.4,{c:'mut',fill:'pan2',w:.01});g.line(X0,0,X1,0,{c:'mut',w:1.2,dash:[4,4]});g.text(X1+.2,.35,'0 eV: volný elektron',{size:12,c:'mut'});
   for(const n of o){const on=n===a||n===b;g.line(X0,E(n),X1,E(n),{c:on?'c1':'ink',w:on?3:1.5});if(n<4)g.text(X1+.2,E(n),`n = ${n}:  ${nf(E(n),1)} eV`,{bold:true,size:13,c:on?'c1':'ink'})}g.text(X1+.2,-.62,'n = 4, 5, 6…',{bold:true,size:12});
   const l=a===b?0:HC/Math.abs(E(a)-E(b)),vis=l>=380&&l<=750,c=vis?rgb(wl(l)):'c4';
   if(a!==b){g.arrow(xa,a>=99?.9:E(a),xa,b>=99?.9:E(b),{c,w:4});g.text(xa+.3,(E(a)+E(b))/2+(Math.abs(E(a)-E(b))<1.4?-1.1:0),`${nf(l,0)} nm`,{c:vis?c:'c4',bold:true})}}});upd(A.p)});

/* ---------- quantum numbers ---------- */
hot('w-kvc',host=>{const NL='spdfg',v=ctl('w-kvc-ctl',[{id:'n',label:'hlavní číslo \\(n\\)',min:1,max:5,step:1,int:true,value:3},{id:'l',label:'vedlejší číslo \\(l\\)',min:0,max:4,step:1,int:true,value:2}],()=>draw());
 host.innerHTML='<div class="g2 kvc"><div class="scroll"></div><div></div></div>';const tb=host.firstChild.children[0],vw=host.firstChild.children[1];let L=2;
 const A=S.sim(vw,{world:[-1,5.6,-4.9,4.9],h:300,alt:'Možná natočení momentu hybnosti',draw(g){const r=Math.sqrt(L*(L+1));g.arrow(0,-4.7,0,4.7,{c:'mut',w:1.5});g.text(-.15,4.5,'osa z',{c:'mut',size:12,align:'right'});if(!L){g.dot(0,0,{c:'c4',size:7});g.text(.3,0,'L = 0, jediná možnost',{size:13});return}
   g.path(fnPts(z=>z,-PI/2,PI/2,80).map(z=>[r*Math.cos(z[0]),r*Math.sin(z[0])]),{c:'mut',w:1,dash:[4,4]});for(let m=-L;m<=L;m++){const x=Math.sqrt(r*r-m*m);g.line(0,m,x,m,{c:'line',w:1});g.arrow(0,0,x,m,{c:'c4',w:2.5});g.text(x+.12,m,`${m<0?'−':m>0?'+':''}${Math.abs(m)} ħ`,{size:12,bold:true})}}});
 function draw(){L=Math.min(v.l,v.n-1);let h='<table class="formulas"><thead><tr><th>Podslupka</th><th>Stavy (každý ↑ a ↓)</th><th>Elektronů</th></tr></thead><tbody>';for(let l=0;l<v.n;l++)h+=`<tr${l===L?' style="background:var(--pan2)"':''}><td><b>${v.n}${NL[l]}</b> (l = ${l})</td><td>${Array.from({length:2*l+1},(_,i)=>{const m=i-l;return (m<0?'−':m>0?'+':'')+Math.abs(m)}).join(' &nbsp;')}</td><td>${2*(2*l+1)}</td></tr>`;tb.innerHTML=h+`<tr><td><b>celá slupka</b></td><td>${v.n*v.n} stavů</td><td><b>${2*v.n*v.n}</b></td></tr></tbody></table>`;A.paint();
  say('w-kvc-out',(v.l>=v.n?`Pro n = ${v.n} může být l nejvýš ${v.n-1}, ukazuji l = ${L}. `:'')+(L?`Moment hybnosti má velikost ${nv(Math.sqrt(L*(L+1)),2)} ħ, ale jeho složka do osy z nejvýš ${nv(L,0)} ħ. Šipka tedy nikdy nemíří přesně podél osy.`:`Pro l = 0 je moment hybnosti nulový a orbital je kulový.`))}
 draw()});

/* ---------- radial probability ---------- */
hot('w-orb',host=>{const Rn={'1s':r=>2*Math.exp(-r),'2s':r=>(1-r/2)*Math.exp(-r/2)/Math.SQRT2,'2p':r=>r*Math.exp(-r/2)/Math.sqrt(24),'3s':r=>2/Math.sqrt(27)*(1-2*r/3+2*r*r/27)*Math.exp(-r/3),'3p':r=>8/27/Math.sqrt(6)*r*(1-r/6)*Math.exp(-r/3),'3d':r=>4/81/Math.sqrt(30)*r*r*Math.exp(-r/3)},v=ctl('w-orb-ctl',[{id:'s',label:'stav',options:Object.keys(Rn).map(k=>[k,k]),value:'1s'}],()=>draw());
 function draw(){const f=r=>(r*Rn[v.s](r))**2,d=fnPts(f,0,26,1300),m=d.reduce((a,q)=>q[1]>a[1]?q:a);plot(host,{h:250,x:{label:'vzdálenost od jádra r [a₀]',min:0,max:26},y:{label:'P(r) [1/a₀]',min:0,max:m[1]*1.2},series:[{data:d,c:1,area:true}],marks:[{x:m[0],y:m[1],shape:'dot',c:4,size:6,label:`nejspíš v ${nf(m[0],1)} a₀`}]})}
 draw()});

/* ---------- pumping of a laser ---------- */
hot('w-las',host=>{const N=60,FA=14,SY={2:{y:[.6,3.2],up:[0,1],las:[1,0],t:['dolní','horní']},3:{y:[.6,2.7,4],up:[0,2],las:[1,0],t:['základní','metastabilní','krátká']},4:{y:[.6,1.5,3,4.1],up:[0,3],las:[2,1],t:['základní','dolní laserová','metastabilní','krátká']}};
 const steady=p=>{const W=p.W;if(+p.m===2)return [W/(2*W+1),(W+1)/(2*W+1)];if(+p.m===3){/* n3 = W n1/(W+F), n2 = F n3 */const a=W/(W+FA),b=FA*a,s=1+a+b;return [b/s,1/s]}const a=W/(W+FA),b=FA*a,c=b/FA,s=1+a+b+c;return [b/s,c/s]};
 const upd=p=>{const [u,d]=steady(p);say('w-las-out',`Ustálí se ${nv(100*u,0,{w:2})} % atomů v horní a ${nv(100*d,0,{w:3})} % v dolní laserové hladině: ${S.verdict(u>d+.005,u>d+.005?'inverze':'bez inverze')}`)};
 const A=wide(host,{fit:[0,4.7],h:300,dt:.02,alt:'Obsazení hladin při čerpání',resetOnChange:['m'],controls:[{id:'m',label:'počet hladin',options:[[2,'dvě'],[3,'tři (rubín)'],[4,'čtyři (He-Ne, Nd:YAG)']],value:3},{id:'W',label:'síla čerpání',min:0,max:5,step:.1,value:.6}],
  init:()=>({l:new Array(N).fill(0),y:new Array(N).fill(null)}),onControl:(s,p)=>upd(p),step(s,dt,p){const m=+p.m,top=m-1,go=r=>Math.random()<r*dt;for(let i=0;i<N;i++){const l=s.l[i];if(l===0){if(go(p.W))s.l[i]=top}else if(m===2){if(go(p.W+1))s.l[i]=0}else if(l===top){if(go(FA))s.l[i]=top-1;else if(go(p.W))s.l[i]=0}else if(m===3){if(go(1))s.l[i]=0}else if(l===2){if(go(1))s.l[i]=1}else if(go(FA))s.l[i]=0}},
  draw(g,s,p){const q=SY[p.m],x0=2.3,L=g.WX-x0-.3;q.y.forEach((y,i)=>{const c=i===q.las[0]?'c2':i===q.las[1]?'c1':'mut';g.line(x0,y-.13,x0+L,y-.13,{c,w:2.5});g.text(x0-.15,y,q.t[i],{align:'right',c,bold:true,size:12})});
   for(let i=0;i<N;i++){const y=q.y[Math.min(s.l[i],q.y.length-1)];s.y[i]=s.y[i]==null?y:s.y[i]+(y-s.y[i])*.5;g.dot(x0+L*(i+.5)/N,s.y[i]+.02,{c:s.l[i]===q.las[0]?'c2':s.l[i]===q.las[1]?'c1':'mut',size:4.5})}},
  trace:{label:'podíl atomů',min:0,max:1,window:15,h:150,y:[{label:'horní laserová hladina',c:2,f:(s,p)=>s.l.filter(l=>l===SY[p.m].las[0]).length/N},{label:'dolní laserová hladina',c:1,f:(s,p)=>s.l.filter(l=>l===SY[p.m].las[1]).length/N}]}});upd(A.p)});

/* ---------- levels merge into bands ---------- */
hot('w-pas',host=>{const v=ctl('w-pas-ctl',[{id:'N',label:'počet atomů',min:1,max:20,step:1,int:true,value:4},{id:'a',label:'vzdálenost atomů',min:.15,max:1,step:.01,value:.35,unit:'nm'}],()=>draw());
 function draw(){const N=v.N,t1=a=>1.1*Math.exp(-(a-.25)/.13),t2=a=>2*Math.exp(-(a-.25)/.16),c=j=>Math.cos(j*PI/(N+1)),E1=(a,j)=>-9+2*t1(a)*c(j),E2=(a,j)=>-3+2*t2(a)*c(j),ser=[];for(let j=1;j<=N;j++)ser.push({data:fnPts(a=>E1(a,j),.15,1,70),c:1,thin:N>6,label:j===1?'nižší hladina':undefined},{data:fnPts(a=>E2(a,j),.15,1,70),c:2,thin:N>6,label:j===1?'vyšší hladina':undefined});
  plot(host,{h:320,tip:false,x:{label:'vzdálenost atomů [nm]',min:.15,max:1},y:{label:'energie [eV]',min:-13,max:3},legend:true,series:ser,lines:[{x:v.a,c:4}]});
  const top=E1(v.a,1),bot=E2(v.a,N),w=E1(v.a,1)-E1(v.a,N);say('w-pas-out',`${N===1?'Jeden atom má dvě ostré hladiny.':`Z každé hladiny je ${nv(N,0,{w:2})} hladin. Nižší skupina je široká ${nv(w,2,{w:5})} eV, mezi skupinami je `+(bot>top?`mezera ${nv(bot-top,1,{w:4})} eV.`:'překryv, zakázaný pás zmizel.')} Čísla jsou jen model.`)}
 draw()});

/* ---------- semiconductor: temperature and doping ---------- */
hot('w-dot',host=>{const EG=1.12,calc=p=>{const k=8.617e-5*p.T,ni=1e10*(p.T/300)**1.5*Math.exp(-EG/2*(1/k-1/(8.617e-5*300))),D=p.t==='i'?0:10**p.c,m=D/2+Math.sqrt(D*D/4+ni*ni),n=p.t==='p'?ni*ni/m:m,h=p.t==='p'?m:ni*ni/m;return {k,ni,n:p.t==='i'?ni:n,h:p.t==='i'?ni:h,EF:k*Math.log((p.t==='i'?ni:n)/ni)}};
 const upd=p=>{const q=calc(p);say('w-dot-out',`Elektronů ${sc(q.n,1,9)}, děr ${sc(q.h,1,9)} v cm³. Vlastních nosičů při téhle teplotě ${sc(q.ni,1,9)}.`+(p.t!=='i'&&q.ni>.3*10**p.c?' Teplota už přebila příměsi.':''))};
 const A=wide(host,{fit:[-.4,6.2],minW:9,h:330,alt:'Pásový diagram křemíku s nosiči',controls:[{id:'t',label:'křemík',options:[['i','čistý'],['n','typ N (fosfor)'],['p','typ P (hliník)']],value:'n'},{id:'T',label:'teplota',min:250,max:700,step:10,value:300,unit:'K'},{id:'c',label:'příměsí: řád počtu v cm³',min:12,max:17,step:1,int:true,value:15,when:q=>q.t!=='i'}],onControl:(s,p)=>upd(p),
  draw(g,s,p){const q=calc(p),X=.8,W=g.WX-4,Ev=1.5,Ec=4.3,mid=(Ev+Ec)/2,F=mid+q.EF/EG*(Ec-Ev);g.rect(X,Ec,W,1.6,{c:'c1',fill:'c1',w:.01,alpha:.12});g.rect(X,-.1,W,Ev+.1,{c:'c2',fill:'c2',w:.01,alpha:.2});g.line(X,Ec,X+W,Ec,{c:'c1',w:2});g.line(X,Ev,X+W,Ev,{c:'c2',w:2});
   g.text(X+W+.2,Ec+.8,'vodivostní pás',{c:'c1',bold:true,size:13});g.text(X+W+.2,Ev-.8,'valenční pás',{c:'c2',bold:true,size:13});g.text(X+W+.2,mid,'zakázaný 1,1 eV',{c:'mut',size:12});
   const cnt=x=>Math.max(0,Math.min(44,Math.round((Math.log10(x)-7)*4))),rnd=i=>{const z=Math.sin(i*91.7)*43758.5;return z-Math.floor(z)};for(let i=0;i<cnt(q.n);i++)g.dot(X+.2+rnd(i+1)*(W-.4),Ec+.2+rnd(i+77)**2*1.2,{c:'c1',size:5});for(let i=0;i<cnt(q.h);i++)g.circle(X+.2+rnd(i+31)*(W-.4),Ev-.2-rnd(i+133)**2*1.2,5/g.k,{c:'c2',w:2,fill:'bg'});
   if(p.t!=='i'){const y=p.t==='n'?Ec-.28:Ev+.28,m=(p.c-11)*2;g.line(X,y,X+W,y,{c:'c3',w:1.5,dash:[6,6]});for(let i=0;i<m;i++)g.text(X+W*(i+.5)/m,y,p.t==='n'?'+':'−',{align:'center',c:'c3',bold:true,size:16});g.text(X+W+.2,y+(p.t==='n'?-.12:.12),p.t==='n'?'donory':'akceptory',{c:'c3',bold:true,size:12})}
   {g.line(X,F,X+W,F,{c:'c4',w:1.5,dash:[2,4]});tx(g,X-.12,F,'E','F','',{c:'c4',bold:true,align:'right'})}}});upd(A.p)});
}
