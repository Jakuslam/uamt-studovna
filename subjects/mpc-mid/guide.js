/* Data for the shared parts of the guide (rendered by engine/guide.js) and the interactive demos of MPC-MID. */
Studovna.guide={
required:[],
exam:[
 ['Bez struktury modelu',[['Z odezvy na skok urči typ soustavy a její parametry','odecitani'],['Z překmitu urči tlumení a vlastní frekvenci','kmitava'],['Vysvětli, proč korelační metoda potlačí šum, a spočítej impulsní odezvu pro bílý vstup','wiener-hopf'],['Popiš frekvenční analýzu s násobením sinem a kosinem a dopočítej parametry','vylepsena'],['Vysvětli, proč se spektrální odhad musí vyhladit a co se tím ztratí','okno-ukazka']]],
 ['Vstupní signál',[['Ukaž, proč z konstantního vstupu nejde určit dynamika','udoli'],['Ukaž na příkladu, kdy jde určit jen součet nebo podíl parametrů','spolu-prehled'],['Urči stupeň perzistentního buzení zadaného signálu','stupen-pb'],['Vysvětli, který parametr prozradí pomalé a který rychlé změny vstupu','tempo'],['Nakresli generátor PRBS, urči periodu a střední hodnotu','generator'],['Zvol délku registru a takt pro danou dobu náběhu','prbs-volba']]],
 ['Nejmenší čtverce',[['Sestav matice pro zadaný model a data a spočítej odhad','mnc-zapis'],['Odvoď vzorec a vysvětli geometrický význam','geometrie'],['Vysvětli rozdíl mezi rozptylem a vychýlením','mrak'],['Ukaž, proč šum na snímači odhad vychýlí','proc-vychyleni']]],
 ['Modely a rekurze',[['Porovnej struktury ARX, ARMAX, ARARX a OE','struktury'],['Vysvětli rozdíl mezi lineární a pseudolineární regresí','regrese'],['Proveď jeden krok rekurzivních nejmenších čtverců','krokovani'],['Vysvětli zapomínání a navíjení matice P','zapominani'],['Vysvětli, proč se používá rozklad UD nebo odmocninová filtrace','odmocniny']]],
 ['Barevný šum',[['Uveď podmínky pro pomocné proměnné a obě volby pomocného signálu','iv-podminky'],['Sestav matici Z pro zpožděné výstupy','ivd'],['Spočítej odhad ručně, i když jeden vzorek chybí','rucni-vypocet'],['Porovnej metody založené na vybělení chyby predikce','vyb-prehled'],['Vyhodnoť test bělosti','bila-rezidua']]],
 ['Praxe a další přístupy',[['Navrhni celý postup identifikace od pokusu po ověření','postup'],['Vysvětli volbu periody vzorkování','vzorkovani'],['Uprav rovnice tak, aby neobsahovaly výpadky','vypadky'],['Vysvětli, proč v uzavřené smyčce nemusí být řešení jediné, a co s tím','smycka-reseni'],['Porovnej numerické metody hledání minima','hledani-ukazka'],['Poznej AR, MA a ARMA proces podle korelací','ar-ukazka'],['Převeď Hammersteinův model na nejmenší čtverce','hammerstein'],['Vysvětli rozdíl mezi předpovědí o krok a simulací','simulace-predikce']]]
],
cardTopics:{nepar:'Bez struktury',vstup:'Vstupní signál',mnc:'Nejmenší čtverce',rek:'Rekurze',sum:'Barevný šum',praxe:'Praxe',nelin:'Další přístupy'},
cards:[
 ['nepar',0,'Čím se liší neparametrická a parametrická metoda?','První dá křivku nebo tabulku bez předpokladu o struktuře, druhá pár čísel ve zvolené struktuře.'],
 ['nepar',0,'Jak z odezvy 1. řádu určíš časovou konstantu?','Čas, kdy výstup dosáhne 63 % ustálené hodnoty.'],
 ['nepar',0,'Proč je odečet inflexního bodu citlivý na šum?','Hledá se největší sklon. Derivace šum zesiluje.'],
 ['nepar',0,'Jak potlačit šum v odezvě na skok?','Opakovat pokus a průměrovat, nebo zvětšit skok. Vyhlazení jednoho záznamu změní i tvar odezvy.'],
 ['nepar',0,'Proč korelační metoda potlačí šum?','Šum nesouvisí se vstupem, takže jeho příspěvek se v průměru vyruší.'],
 ['nepar',0,'Kdy stačí k impulsní odezvě jen vydělit korelace?','Když je vstup bílý. Jinak se řeší soustava rovnic s autokorelacemi vstupu.'],
 ['nepar',0,'Proč se při frekvenční analýze integruje přes celé periody?','Necelá perioda nechá v integrálu zbytek i bez šumu.'],
 ['nepar',0,'Co se stane s hrubým podílem spekter, když přidáš data?','Nic. Přibudou frekvence, rozptyl na každé z nich zůstane.'],
 ['nepar',0,'Co udělá užší korelační okno?','Křivka je hladší, ale ostré rezonance se zploští.'],
 ['vstup',0,'Co jde zjistit z ustáleného konstantního vstupu?','Jen statické zesílení. Všechny dvojice se stejným b/(1 + a) sedí stejně.'],
 ['vstup',0,'Kdy je vstup perzistentně budící stupně n?','Když ze vstupu a jeho posunutých kopií nejde žádnou z prvních n složit z ostatních. Matice autokorelací R<sub>u</sub>(n) je pak pozitivně definitní.'],
 ['vstup',0,'Co znamená, že jsou sloupce Φ lineárně závislé?','Dva vlivy se v datech mění pořád spolu. Zjistíš jen jejich kombinaci, ne každý zvlášť.'],
 ['vstup',0,'Vozík s třením: co prozradí pomalá a co rychlá změna síly?','Pomalá tření, rychlá hmotnost. Oboje najednou frekvence kolem 1/T.'],
 ['vstup',0,'Jaký stupeň má skok, sinus a PRBS s periodou M?','1, 2 a M.'],
 ['vstup',0,'Jaký stupeň buzení potřebuje přenos n-tého řádu?','Bezpečně 2n, protože má 2n parametrů.'],
 ['vstup',0,'Jaká je nejdelší perioda PRBS z n registrů?','2<sup>n</sup> − 1. Stav samých nul se nesmí objevit.'],
 ['vstup',0,'Jaká je střední hodnota PRBS s hodnotami ±1?','1/M, jedniček je o jednu víc.'],
 ['vstup',0,'Podle čeho zvolíš délku a takt PRBS?','Nejdelší pulz n·p musí být delší než doba náběhu.'],
 ['mnc',0,'Vzorec nejmenších čtverců?','θ̂ = (Φ<sup>T</sup>Φ)<sup>−1</sup>Φ<sup>T</sup>Y.'],
 ['mnc',0,'V čem musí být model lineární?','V parametrech. Signály můžou být nelineární.'],
 ['mnc',0,'Jaký je geometrický význam?','Kolmý průmět vektoru měření do roviny sloupců Φ. Zbytek je na ně kolmý.'],
 ['mnc',0,'Rozdíl mezi rozptylem a vychýlením?','Rozptyl s počtem dat klesá, vychýlení zůstává.'],
 ['mnc',0,'Kdy jsou nejmenší čtverce v dynamickém modelu nevychýlené?','Když je šum v rovnici bílý, nebo když v regresoru nejsou staré výstupy.'],
 ['mnc',0,'Proč vadí bílý šum na snímači?','Po dosazení do rovnice je z něj barevná chyba e(k) + a·e(k−1), která souvisí s regresorem.'],
 ['mnc',0,'Proč neinvertovat Φ<sup>T</sup>Φ?','Součin zdvojnásobí ztrátu číslic. Použij QR rozklad.'],
 ['mnc',0,'Která struktura odpovídá šumu na snímači?','OE: šum se přičte až k výstupu.'],
 ['mnc',0,'Co je pseudolineární regrese?','Zápis φ<sup>T</sup>θ, kde regresor sám závisí na hledaných parametrech.'],
 ['rek',0,'Jak vypadá oprava v rekurzivní metodě?','Nový odhad = starý odhad + zisk · chyba předpovědi.'],
 ['rek',0,'Co znamená matice P?','Míru nejistoty odhadu. Velká P = velké opravy.'],
 ['rek',0,'Proč se v rekurzi nic neinvertuje?','Ve jmenovateli zisku je jediné číslo λ + φ<sup>T</sup>Pφ.'],
 ['rek',0,'Jak dlouhou paměť má λ = 0,98?','Zhruba 1/(1 − λ) = 50 vzorků.'],
 ['rek',0,'Zrychlíš vzorkování desetkrát a necháš stejné λ. Co se stane?','Paměť v sekundách se desetkrát zkrátí. Vzorec: λ = e<sup>−Ts/Tλ</sup>.'],
 ['rek',0,'Co je navíjení P?','Při zapomínání bez nové informace P exponenciálně roste a odhad pak vystřelí.'],
 ['rek',0,'Proč rozklad UD?','Matice P z něj nikdy nevyjde záporná, ani s krátkými čísly.'],
 ['sum',0,'Co musí splnit pomocná proměnná?','Souviset s regresorem a nesouviset s chybou rovnice.'],
 ['sum',0,'Dvě volby pomocné proměnné?','Zpožděné výstupy, nebo výstup pomocného modelu buzeného jen vstupem.'],
 ['sum',0,'Co se stane při moc velkém zpoždění výstupů?','Slabá souvislost s regresorem, velký rozptyl.'],
 ['sum',0,'Co pomocné proměnné nedají?','Model šumu.'],
 ['sum',0,'Co přidají rozšířené nejmenší čtverce do regresoru?','Staré chyby predikce jako náhradu za neměřitelný šum.'],
 ['sum',0,'Čím se od nich liší maximální věrohodnost?','Regresor se filtruje přenosem 1/Ĉ. Je přesnější, musí se hlídat stabilita Ĉ.'],
 ['sum',0,'Pro který model jsou zobecněné nejmenší čtverce?','ARARX. Hledá se filtr, který chybu rovnice vybělí.'],
 ['sum',0,'Co má v regresoru metoda chyby výstupu?','Výstup modelu místo změřeného výstupu.'],
 ['praxe',0,'Jak se provádí test bělosti?','Normovaná autokorelace chyb musí mimo nulu zůstat v pásu asi ±2/√N.'],
 ['praxe',0,'Proč se model ověřuje na jiných datech?','Na původních chyba s řádem jen klesá, model se učí šum.'],
 ['praxe',0,'Proč nestačí předpověď o jeden krok?','Dostává změřené výstupy, i špatný model pak vypadá dobře. Zkus simulaci jen ze vstupu.'],
 ['praxe',0,'Jaká perioda vzorkování?','Zhruba desetina doby náběhu.'],
 ['praxe',0,'Proč nevzorkovat co nejrychleji?','Sousední vzorky jsou skoro stejné, póly u jedničky, rozhoduje šum.'],
 ['praxe',0,'Jak filtrovat data před identifikací?','Vstup i výstup stejným filtrem.'],
 ['praxe',0,'Kolik rovnic zruší jeden špatný výstup u ARX 2. řádu?','Tři: jednou je vlevo a dvakrát v regresoru.'],
 ['praxe',0,'Co jde určit ve smyčce s u = −f·y bez dalšího buzení?','Jen součet a + b·f.'],
 ['praxe',0,'Jak identifikaci ve smyčce zachránit?','Známá změna žádané hodnoty, dvě nastavení regulátoru, nebo regulátor vyššího řádu.'],
 ['nelin',0,'Čím je výhodná metoda Levenberg–Marquardt?','Daleko od dna postupuje opatrně, blízko něj rychle jako Gauss–Newton.'],
 ['nelin',0,'Kdy sáhnout po Nelderově–Meadově metodě?','Když nemáš derivace nebo je kritérium zašuměné či lomené.'],
 ['nelin',0,'Proč Laguerrovy funkce místo FIR?','Popíšou pomalu klesající odezvu pár parametry a zůstanou bez vychýlení.'],
 ['nelin',0,'Jak podle korelací poznáš AR a MA?','AR: skončí parciální korelace. MA: skončí obyčejná korelace.'],
 ['nelin',0,'K čemu je Levinsonův–Durbinův algoritmus?','Řeší Yuleovy–Walkerovy rovnice postupně po řádech a ukáže, kdy stačí.'],
 ['nelin',0,'Rozdíl mezi Hammersteinovým a Wienerovým modelem?','Hammerstein má nelinearitu před dynamikou, Wiener za ní.'],
 ['nelin',0,'Proč na nelinearitu nestačí PRBS?','Má jen dvě úrovně a dvěma body projde každá přímka.'],
 ['nelin',0,'Jak poznáš přeučenou síť?','Trénovací chyba klesá, testovací roste.'],
 ['nelin',0,'Co je Takagiho–Sugenův model?','Několik místních lineárních modelů a váhy, které mezi nimi plynule přecházejí.']
]};

/* demos: every one simulates a known plant and runs the real algorithm, so the error of the estimate can be shown */
{
/* ================= identification toolbox (used by every demo) ================= */
/* seeded random numbers, so a redraw with the same settings gives the same picture */
const rng=seed=>{let s=(seed*7919+13)%2147483647;const u=()=>(s=s*48271%2147483647)/2147483647,g=()=>Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u());for(let i=0;i<6;i++)u();return {u,g}};
const randn=(n,r)=>Array.from({length:n},()=>r.g());
const mean=x=>x.reduce((a,b)=>a+b,0)/x.length,std=x=>{const m=mean(x);return Math.sqrt(x.reduce((a,b)=>a+(b-m)**2,0)/x.length)};
/* y = (b/a)·x in the backward shift operator, a[0] = 1 */
const filt=(b,a,x)=>{const y=new Array(x.length);for(let k=0;k<x.length;k++){let s=0;for(let i=0;i<b.length&&i<=k;i++)s+=b[i]*x[k-i];for(let i=1;i<a.length&&i<=k;i++)s-=a[i]*y[k-i];y[k]=Math.abs(s)<1e12?s:1e12*Math.sign(s)}return y};
const conv=(a,b)=>{const c=new Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((z,j)=>c[i+j]+=x*z));return c};
/* maximum-length feedback of the shift register (cells counted from 1) */
const TAPS={1:[1],2:[1,2],3:[1,3],4:[3,4],5:[3,5],6:[5,6],7:[4,7],8:[2,3,4,8],9:[5,9],10:[7,10]};
const prbs=(n,N,p=1)=>{const r=new Array(n).fill(1),o=[];while(o.length<N){for(let i=0;i<p&&o.length<N;i++)o.push(2*r[n-1]-1);const f=TAPS[n].reduce((a,t)=>a^r[t-1],0);r.pop();r.unshift(f)}return o};
/* linear equations A x = b (Gauss with pivoting); null when the matrix is singular */
const solve=(A,b)=>{const n=b.length,M=A.map((r,i)=>[...r,b[i]]),big=Math.max(...A.flat().map(Math.abs));for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;if(!(Math.abs(M[p][c])>1e-11*big))return null;[M[c],M[p]]=[M[p],M[c]];for(let r=0;r<n;r++)if(r!==c){const f=M[r][c]/M[c][c];if(f)for(let k=c;k<=n;k++)M[r][k]-=f*M[c][k]}}return M.map((r,i)=>r[n]/r[i])};
/* θ = (ZᵀΦ)⁻¹ZᵀY; Z = Φ gives least squares */
const normal=(Z,F,Y)=>{const n=F[0].length,A=Array.from({length:n},()=>new Array(n).fill(0)),b=new Array(n).fill(0);for(let k=0;k<Y.length;k++)for(let i=0;i<n;i++){const z=Z[k][i];b[i]+=z*Y[k];for(let j=0;j<n;j++)A[i][j]+=z*F[k][j]}return {A,b,x:solve(A,b)}};
const lsq=(F,Y)=>normal(F,F,Y).x;
const at=(x,k)=>k<0?0:x[k];
/* one row of the regression: [−y(k−1)…−y(k−na), u(k−1)…u(k−nb)] */
const row=(y,u,k,na,nb)=>{const r=[];for(let i=1;i<=na;i++)r.push(-at(y,k-i));for(let i=1;i<=nb;i++)r.push(at(u,k-i));return r};
const pack=(t,na,nb)=>t&&{a:[1,...t.slice(0,na)],b:[0,...t.slice(na,na+nb)],c:[1,...t.slice(na+nb)]};
const stable=a=>{let c=a.slice();while(c.length>1){const n=c.length-1,k=c[n]/c[0];if(Math.abs(k)>=1)return false;c=c.slice(0,n).map((x,i)=>(x-k*c[n-i])/(1-k*k))}return true};
/* pull the roots of an unstable polynomial back into the unit circle */
const tame=a=>{let c=a.slice(),g=1;while(!stable(c)&&g>.05){g*=.95;c=a.map((x,i)=>x*g**i)}return c};
const EST={
 ls(u,y,na,nb){const F=[],Y=[];for(let k=na;k<y.length;k++){F.push(row(y,u,k,na,nb));Y.push(y[k])}return pack(lsq(F,Y),na,nb)},
 ivd(u,y,na,nb,d=1){const F=[],Y=[],Z=[];for(let k=na+d;k<y.length;k++){const f=row(y,u,k,na,nb),z=f.slice();for(let i=1;i<=na;i++)z[i-1]=-at(y,k-d-i);F.push(f);Z.push(z);Y.push(y[k])}return pack(normal(Z,F,Y).x,na,nb)},
 ivm(u,y,na,nb,it=5){let m=EST.ls(u,y,na,nb);for(let q=0;q<it&&m;q++){const h=filt(m.b,tame(m.a),u),F=[],Y=[],Z=[];for(let k=na;k<y.length;k++){F.push(row(y,u,k,na,nb));Z.push(row(h,u,k,na,nb));Y.push(y[k])}m=pack(normal(Z,F,Y).x,na,nb)||m}return m},
 /* the same with u and y filtered by 1/A of the last model: the equation error of sensor noise becomes white */
 ivf(u,y,na,nb,it=5){let m=EST.ls(u,y,na,nb);for(let q=0;q<it&&m;q++){const A=tame(m.a),U=filt([1],A,u),X=filt([1],A,y),h=filt(m.b,A,U),F=[],Y=[],Z=[];for(let k=na;k<y.length;k++){F.push(row(X,U,k,na,nb));Z.push(row(h,U,k,na,nb));Y.push(X[k])}m=pack(normal(Z,F,Y).x,na,nb)||m}return m},
 /* extended least squares: the estimated prediction errors join the regressor (one recursive pass) */
 els(u,y,na,nb,nc=na){const q=recursive({kind:'els',na,nb,nc,start:8*(na+nb)});for(let k=0;k<y.length;k++)q.step(y[k],u[k]);const m=pack(q.th,na,nb);m.c=tame(m.c);return m},
 /* maximum likelihood = Gauss–Newton on the prediction error of ARMAX */
 ml(u,y,na,nb,nc=na,it=15){let m=EST.els(u,y,na,nb,nc);if(!m)return m;const res=m=>{const r=filt(m.a,[1],y),s=filt(m.b,[1],u);return filt([1],m.c,r.map((x,i)=>x-s[i]))},J=e=>e.reduce((a,b)=>a+b*b,0);let e=res(m),j=J(e);
  for(let q=0;q<it;q++){const yf=filt([1],m.c,y),uf=filt([1],m.c,u),ef=filt([1],m.c,e),F=[];for(let k=0;k<y.length;k++){const f=row(yf,uf,k,na,nb);for(let i=1;i<=nc;i++)f.push(at(ef,k-i));F.push(f)}const d=lsq(F,e);if(!d)break;let s=1,ok=false;for(let h=0;h<8;h++,s/=2){const t=[...m.a.slice(1),...m.b.slice(1),...m.c.slice(1)].map((x,i)=>x+s*d[i]),w=pack(t,na,nb);if(!stable(w.c))continue;const z=res(w),jz=J(z);if(jz<j){ok=j-jz>1e-9*j;m=w;e=z;j=jz;break}}if(!ok)break}return m},
 /* output error: Gauss–Newton on the simulated output */
 oe(u,y,na,nb,it=25){const er=m=>{const h=filt(m.b,m.a,u);return y.map((x,i)=>x-h[i])},J=e=>e.reduce((a,b)=>a+b*b,0),go=m=>{if(!m)return null;m={a:tame(m.a),b:m.b,c:[1]};let e=er(m),j=J(e);
  for(let q=0;q<it;q++){const h=filt(m.b,m.a,u),hf=filt([1],m.a,h),uf=filt([1],m.a,u),F=[];for(let k=0;k<y.length;k++)F.push(row(hf,uf,k,na,nb));const d=lsq(F,e);if(!d)break;let s=1,ok=false;for(let g=0;g<8;g++,s/=2){const w=pack([...m.a.slice(1),...m.b.slice(1)].map((x,i)=>x+s*d[i]),na,nb);if(!stable(w.a))continue;const z=er(w),jz=J(z);if(jz<j){ok=j-jz>1e-9*j;m=w;e=z;j=jz;break}}if(!ok)break}return {m,j}};
  /* two starts, the better result wins (the search may end in a local minimum) */
  const A=go(EST.ivm(u,y,na,nb,2)),B=go(EST.ls(u,y,na,nb)),w=!A?B:!B||A.j<=B.j?A:B;return w&&{...w.m,c:[1]}},
 /* generalised least squares: fit an AR filter to the residuals, filter u and y, repeat */
 gls(u,y,na,nb,nd=na,it=20){let m=EST.ls(u,y,na,nb),D=[1];if(!m)return m;for(let q=0;q<it;q++){const r=filt(m.a,[1],y),s=filt(m.b,[1],u),v=r.map((x,i)=>x-s[i]),F=[],Y=[];for(let k=na+nd;k<v.length;k++){const f=[];for(let i=1;i<=nd;i++)f.push(-v[k-i]);F.push(f);Y.push(v[k])}const t=lsq(F,Y);if(!t)break;D=[1,...t];const w=EST.ls(filt(D,[1],u),filt(D,[1],y),na,nb);if(!w)break;m=w}return {...m,d:D}}
};
/* noise added to the clean output y0: its shape decides which method is right. Returns noise with the given share of std(y0) */
const NOISE={arx:['bílý v rovnici (ARX)',a=>[[1],a]],oe:['bílý na snímači (OE)',()=>[[1],[1]]],armax:['barevný MA (ARMAX)',a=>[conv([1,.8],a.length>2?[1,.4]:[1]),a]],ararx:['barevný AR (ARARX)',a=>[[1],conv(a,[1,-.85])]]};
const data=({a,b,u,s,kind,r})=>{const y0=filt(b,a,u),[nb,na]=NOISE[kind][1](a),w=randn(u.length+60,r),v=filt(nb,na,w).slice(60),q=std(v),S0=std(y0)||1;return {u,y0,y:y0.map((x,k)=>x+v[k]/q*s*S0)}};
/* one-step prediction errors of a model */
const resid=(m,u,y,kind)=>{const r=filt(m.a,[1],y),s=filt(m.b,[1],u),v=r.map((x,i)=>x-s[i]);return kind==='oe'?filt([1],tame(m.a),v):filt(m.d||[1],m.c||[1],v)};
/* recursive estimator: kind ls | ivd | ivm | els | ml | oe | gls; step(y,u) after u(k−1) is known */
const recursive=({kind='ls',na=1,nb=1,nc=0,lam=1,P0=1e4,d=1,start=0,th=null})=>{const n=na+nb+nc,q={th:th?th.slice():new Array(n).fill(0),P:Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?P0:0)),k:0,eps:0,K:new Array(n).fill(0),phi:new Array(n).fill(0)};
 const Y=[],U=[],E=[],H=[],Fi=[],X=[];
 q.setLam=x=>{lam=x};
 q.step=(y,u)=>{const k=q.k,t=q.th,early=k<start,kd=early?'ls':kind,out=kd==='oe'?H:Y;const f=row(out,U,k,na,nb);
  if(kind==='gls')for(let i=1;i<=nc;i++)f.push(-at(X,k-i));else for(let i=1;i<=nc;i++)f.push(early&&kind==='els0'?0:at(E,k-i));
  let z=f;if(kd==='ivd')z=f.map((x,i)=>i<na?-at(Y,k-d-1-i):x);if(kd==='ivm')z=f.map((x,i)=>i<na?-at(H,k-1-i):x);
  if(kd==='ml'){const c=tame([1,...t.slice(na+nb)]);z=f.map((x,i)=>{let s=x;for(let j=1;j<c.length;j++)if(k-j>=0)s-=c[j]*Fi[k-j][i];return s})}
  const g=kd==='ml'?z:f,Pz=q.P.map(r=>r.reduce((s,x,j)=>s+x*z[j],0)),fP=q.P[0].map((_,j)=>g.reduce((s,x,i)=>s+x*q.P[i][j],0)),den=lam+g.reduce((s,x,i)=>s+x*Pz[i],0),eps=y-f.reduce((s,x,i)=>s+x*t[i],0),K=Pz.map(x=>x/den);
  if(Math.abs(den)>1e-9&&(k>=1)){q.th=t.map((x,i)=>x+K[i]*eps);q.P=q.P.map((r,i)=>r.map((x,j)=>Math.max(-1e9,Math.min(1e9,(x-K[i]*fP[j])/lam))))}
  if(kd==='ml'||kd==='els'){const c=tame([1,...q.th.slice(na+nb)]);for(let i=1;i<c.length;i++)q.th[na+nb+i-1]=c[i]}
  const pst=y-f.reduce((s,x,i)=>s+x*q.th[i],0);q.eps=eps;q.K=K;q.phi=f;q.den=den;
  const am=tame([1,...q.th.slice(0,na)]);let h=0;for(let i=1;i<=na;i++)h-=am[i]*at(H,k-i);for(let i=1;i<=nb;i++)h+=q.th[na+i-1]*at(U,k-i);
  H.push(h);Fi.push(z);Y.push(y);U.push(u);E.push(pst);let al=y;for(let i=1;i<=na;i++)al+=q.th[i-1]*at(Y,k-i);for(let i=1;i<=nb;i++)al-=q.th[na+i-1]*at(U,k-i);X.push(al);q.k++;return q};
 return q};
/* step response of B/A */
const stepR=(m,N)=>filt(m.b,m.a,new Array(N).fill(1));
/* number rounded to a mantissa of the given number of bits (cheap arithmetic of a small processor) */
const rbits=(x,b)=>{if(!x||!isFinite(x))return x;const e=Math.floor(Math.log2(Math.abs(x))),q=2**(b-1-e);return Math.round(x*q)/q};
/* smallest eigenvalue of a symmetric matrix (Jacobi) */
const eigs=A0=>{const n=A0.length,A=A0.map((r,i)=>r.map((x,j)=>(x+A0[j][i])/2));for(let s=0;s<40;s++){let off=0;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){off+=Math.abs(A[p][q]);if(Math.abs(A[p][q])<1e-14)continue;const t=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(t),d=Math.sin(t);for(let k=0;k<n;k++){const x=A[k][p],y=A[k][q];A[k][p]=c*x-d*y;A[k][q]=d*x+c*y}for(let k=0;k<n;k++){const x=A[p][k],y=A[q][k];A[p][k]=c*x-d*y;A[q][k]=d*x+c*y}}if(off<1e-12)break}return A.map((r,i)=>r[i]).sort((a,b)=>a-b)};
/* recursive least squares computed with rounded numbers: directly with P, or with the factors P = U D Uᵀ (Bierman) */
const rounded=(na,nb,lam,P0,b,ud)=>{const n=na+nb,R=x=>rbits(x,b),I=v=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?v:0)),q={th:new Array(n).fill(0),P:I(P0),U:I(1),D:new Array(n).fill(P0)};
 q.step=(f,y)=>{f=f.map(R);let e=y;for(let i=0;i<n;i++)e=R(e-R(f[i]*q.th[i]));let K;
  if(!ud){const Pf=q.P.map(r=>r.reduce((s,x,j)=>R(s+R(x*f[j])),0));let den=lam;for(let i=0;i<n;i++)den=R(den+R(f[i]*Pf[i]));K=Pf.map(x=>R(x/den));q.den=den;for(let i=0;i<n;i++)for(let j=0;j<n;j++)q.P[i][j]=Math.max(-1e9,Math.min(1e9,R(R(q.P[i][j]-R(K[i]*Pf[j]))/lam)))}
  else{const U=q.U,D=q.D,F=[],G=[];for(let j=0;j<n;j++){let s=f[j];for(let i=0;i<j;i++)s=R(s+R(U[i][j]*f[i]));F.push(s);G.push(R(D[j]*s))}let al=lam;K=new Array(n).fill(0);for(let j=0;j<n;j++){const o=al;al=R(al+R(F[j]*G[j]));D[j]=R(R(D[j]*o)/R(al*lam));K[j]=G[j];const m=R(-F[j]/o);for(let i=0;i<j;i++){const w=U[i][j];U[i][j]=R(w+R(K[i]*m));K[i]=R(K[i]+R(w*K[j]))}}K=K.map(x=>R(x/al));q.den=al;q.P=I(0).map((r,i)=>r.map((_,j)=>{let s=0;for(let k=Math.max(i,j);k<n;k++)s+=U[i][k]*D[k]*U[j][k];return s}))}
  q.th=q.th.map((x,i)=>Math.max(-1e6,Math.min(1e6,R(x+R(K[i]*e)))));return q};return q};
const S=Studovna,D=document,$=id=>D.getElementById(id),nv=S.nv,vd=S.verdict,PI=Math.PI;
/* a demo is built only when its chapter is about to be seen */
const hot=(id,f)=>{const e=$(id);if(!e)return;S.whenHot?S.whenHot(e,()=>f(e)):f(e)};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),R0=Math.round;
const lin=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
const mk=(p,c,t='div')=>{const e=D.createElement(t);if(c)e.className=c;p.appendChild(e);return e};
/* result line; rows = room kept for the longest text, so the page below does not move */
/* phones: reserve the height of the tallest state, so that nothing below jumps */
const keep=(e,px)=>{if(innerWidth<620)e.style.minHeight=px+'px'};
const line=(host,rows=0)=>{const p=mk(host,'ph-out','p');p.setAttribute('aria-live','polite');if(rows)p.style.minHeight=rows*1.6+'em';return h=>{if(p._h!==h){p.innerHTML=h;p._h=h;S.typeset&&S.typeset(p)}}};
const xy=(y,k0=0,dt=1)=>y.map((v,k)=>[(k+k0)*dt,v]);
/* rounded axis limits from the data */
const rng2=(vals,inc=[],pad=.06)=>{const v=[...vals.filter(isFinite),...inc];let a=Math.min(...v),b=Math.max(...v);if(b-a<1e-9){a-=.5;b+=.5}const d=(b-a)*pad;a-=d;b+=d;const e=10**Math.floor(Math.log10((b-a)/5)),m=(b-a)/5/e,st=(m<1.5?1:m<3.5?2:m<7?5:10)*e;return {min:Math.floor(a/st+1e-9)*st,max:Math.ceil(b/st-1e-9)*st,step:st}};
const cut=(y,a,b)=>y.map(([x,v])=>[x,clamp(v,a,b)]);
const pl=(h,s)=>S.plot(h,{left:58,...s});
const TRUE={c:3,dash:'dash'};
/* sampled signals are drawn as stairs (value held until the next sample), only continuous ones as a smooth line */
const ST={step:true};
/* small multiples: every variant is on the page at once, nothing to click through. rows / cols = [[key, name], …]; cell(box, say, row, col, last)
   draws one panel. A phone picks the row (pick = label of the choice) or stacks everything; always:true picks the row on a computer too, starting with `start`. Cells are computed one after another so the page does not freeze. */
const panels=(host,{rows=[['','']],cols,h,note=1,pick=false,always=false,start=rows[0][0],cell})=>{const nar=innerWidth<760,one=(nar||always)&&pick&&rows.length>1,sel=one?S.ui.controls(mk(host),[{id:'r',label:pick,value:start,options:rows.map(([k,n])=>[k,n.replace(/<[^>]*>/g,'')])}],()=>run()):null,C=[];
 (one?[rows[0]]:rows).forEach(([,name])=>{if(name&&!one){const p=mk(host,'','p');p.style.cssText='margin:1.1em 0 .1em;max-width:none';p.innerHTML=`<b>${name}</b>`}const g=mk(host);g.style.cssText=nar?'':`display:grid;grid-template-columns:repeat(${cols.length},minmax(0,1fr));gap:0 16px`;
  C.push(cols.map(()=>{const d=mk(g),p=mk(d),q=mk(d,'','p');p.style.cssText=`margin:8px 0 0;min-height:${h+34}px`;q.style.cssText=`margin:0 0 .5em;font-size:14.5px;line-height:1.7;min-height:${note*2}em`;return [p,x=>{if(q._h!==x){q.innerHTML=x;q._h=x}}]}))});
 let job=0;const run=()=>{const id=++job,Q=[];C.forEach((r,i)=>r.forEach((c,j)=>Q.push(()=>cell(c[0],c[1],one?sel.r:rows[i][0],cols[j][0],i===C.length-1))));const next=()=>{if(id!==job||!host.isConnected)return;const f=Q.shift();if(f){f();setTimeout(next,0)}};next()};run();return run};
/* median and the band of the middle 80 % of repeated runs, in points denser at the start; R = runs, each a list of curves values[curve][point] */
const PTS=(N,n=40)=>[...new Set(Array.from({length:n+1},(_,i)=>R0(2+(N-3)*(i/n)**2)))];
const spread=(R,j)=>R[0][j].map((_,i)=>{const s=R.map(r=>r[j][i]).map(x=>isFinite(x)?x:0).sort((a,b)=>a-b),n=s.length;return {lo:s[R0(.1*(n-1))],mid:s[n>>1],hi:s[R0(.9*(n-1))]}});
const bandOf=(X,q,c,[y0,y1])=>[1,2].flatMap(()=>q.slice(1).map((s,i)=>({x0:X[i],x1:X[i+1],y0:clamp(s.lo,y0,y1),y1:clamp(s.hi,y0,y1),c})));
const midOf=(X,q)=>q.map((s,i)=>[X[i],clamp(s.mid,-3,3)]);
const legend=(host,L)=>{const p=mk(host,'','p');p.style.cssText='margin:.2em 0 .4em;max-width:none;font-size:14.5px';p.innerHTML=L.map(([c,t,d])=>`<span style="display:inline-flex;align-items:center;gap:7px;margin-right:18px"><span style="width:20px;border-top:${d?'2px dashed':'3px solid'} var(--c${c})"></span><span>${t}</span></span>`).join('')};
/* randomly switched ±1 input (p = probability of a change) */
const tele=(N,r,p=.35)=>{let c=1;return Array.from({length:N},()=>{if(r.u()<p)c=-c;return c})};
const S1={a:[1,-.8],b:[0,.5]},S2={a:[1,-1.5,.7],b:[0,.12,.08]};
/* playback over whole steps: back, forward, play / pause, restart, slider. Starts paused, stops off the screen. */
/* play:false = steps to read, only back and forward */
const player=(host,{max,ms=300,at:k0=0,draw,unit='krok',play=true})=>{const bar=mk(host,'sim-bar'),B=(t,l,w)=>{const b=mk(bar,'','button');b.type='button';b.textContent=t;if(l)b.setAttribute('aria-label',l);if(w)b.style.minWidth=w+'px';return b};
 const pb=B('▶ Přehrát','',112),bk=B('◀','O krok zpět'),fw=B(unit+' ▶','O krok vpřed'),rs=B('↺','Znovu od začátku'),r=mk(bar,'','input');Object.assign(r,{type:'range',min:0,step:1});r.setAttribute('aria-label','Pozice');r.style.cssText='flex:1 1 140px;min-width:120px;width:auto;padding:0;border:0;background:none;min-height:30px;accent-color:var(--acc2)';
 if(!play)pb.remove();
 const A={k:k0,max,run:false};let t=0;const show=()=>{r.max=A.max;r.value=A.k;bk.disabled=A.k<=0;fw.disabled=A.k>=A.max;draw(A.k)};
 A.set=k=>{A.k=clamp(R0(k),0,A.max);show()};A.stop=()=>{A.run=false;clearInterval(t);pb.textContent='▶ Přehrát'};
 A.play=()=>{if(A.k>=A.max)A.set(0);A.run=true;pb.textContent='❚❚ Pauza';t=setInterval(()=>{if(!pb.isConnected)return A.stop();A.set(A.k+1);if(A.k>=A.max)A.stop()},ms)};
 pb.onclick=()=>A.run?A.stop():A.play();bk.onclick=()=>{A.stop();A.set(A.k-1)};fw.onclick=()=>{A.stop();A.set(A.k+1)};rs.onclick=()=>{A.stop();A.set(0)};r.oninput=()=>{A.stop();A.set(+r.value)};
 if(window.IntersectionObserver)new IntersectionObserver(e=>{if(!e[0].isIntersecting&&A.run)A.stop()}).observe(host);
 A.show=show;return A};
const NOPT=Object.entries(NOISE).map(([k,v])=>[k,v[0]]);
const nst=x=>{const e=10**Math.floor(Math.log10(x)+1e-9),m=x/e;return +((m<1.5?1:m<3.5?2:m<7.5?5:10)*e).toPrecision(2)};
const sgl=(id,label,min,max,value,digits,o={})=>({id,label,min,max,value,step:nst((max-min)/20),digits,...o});
const pc=x=>S.num(100*x,0);

/* ================= map: one experiment, eight attempts ================= */
hot('w-pribeh',host=>{const nar=innerWidth<720,two=mk(host),nav=mk(two,'sim-bar'),right=mk(two),c=mk(right),info=mk(right),N=300,run=(seed,n=N,s=.3)=>{const r=rng(seed),u=tele(n,r,.2);return data({...S2,u,s,kind:'oe',r})},d=run(12),K=40,tr=stepR(S2,K);
 const one=seed=>{const q=rng(seed);return tr.map(v=>v+.3*std(d.y0)*q.g())};
 const cor=d=>{const M=30,F=[],Y=[];for(let k=M;k<N;k++){F.push(Array.from({length:M},(_,i)=>d.u[k-i]));Y.push(d.y[k])}let s=0;return lsq(F,Y).map(g=>s+=g)};
 /* what each attempt gives for one seed; the band = middle 80 % of 40 repeats, counted when first shown */
 const CALC=[one,k=>cor(run(k)),k=>stepR(EST.ls(...uy(run(k,N,0)),2,2),K),k=>stepR(EST.ls(...uy(run(k)),2,2),K),k=>stepR(EST.ls(...uy(run(k,10*N)),2,2),K),k=>stepR(EST.ivd(...uy(run(k)),2,2,2),K),k=>stepR(EST.ivm(...uy(run(k)),2,2),K),k=>stepR(EST.oe(...uy(run(k)),2,2),K)],uy=d=>[d.u,d.y],memo=[];
 const res=k=>memo[k]||(memo[k]=(()=>{const f=CALC[k],R=Array.from({length:40},(_,i)=>f(101+i)),y=f(12);return {y,band:y.map((_,i)=>{const c=R.map(q=>q[i]).sort((a,b)=>a-b);return [c[4],c[35]]})}})());
 const TRY=[['Pustíš do soustavy skok a čteš z grafu','Na výstupu je šum snímače. Průběh se vlní, tečnu ani ustálenou hodnotu nejde odečíst.','Pás je široký: zopakuješ skok a výsledek je jiný.','Skok opakovat a zprůměrovat, nebo budit déle a šum odstranit výpočtem.','prechodova'],
  ['Budíš náhodně a počítáš korelaci','Šum se průměruje, tvar odezvy je vidět. Výsledek je ale 30 čísel, ne přenos.','Pro návrh regulátoru potřebuješ pár parametrů, ne tabulku.','Zvolit strukturu modelu a hledat jen její parametry.','korelace'],
  ['Metoda nejmenších čtverců, data bez šumu','Žádný. Hledají se čtyři čísla, se kterými se model na datech nejmíň plete, a sedí přesně.','Zkouška na simulovaných datech, kde pravdu znáš.','Zkusit totéž na zašuměných datech.','mnc'],
  ['Stejná metoda, data se šumem snímače','Model je vedle: nekmitá a má jiné zesílení.','Skutečná odezva leží skoro všude mimo pás. Nešlo o jeden nepovedený pokus.','Napadne tě změřit víc dat.','vychyleni'],
  ['Desetkrát víc dat, pořád nejmenší čtverce','Vyjde skoro stejně špatně. Metoda míří pokaždé stejně vedle, říká se tomu vychýlení.','Pás se zúžil, ale pořád leží mimo skutečnou odezvu.','Změnit metodu. Tahle počítá ze starých výstupů, jako by byly přesné, a v nich je taky šum.','vychyleni'],
  ['Pomocné proměnné ze zpožděných výstupů','Už nemíří vedle, ale výsledek je rozkolísaný.','Skutečná odezva už leží v pásu, ale pás je široký.','Staré výstupy nahradit něčím, co se skutečnému výstupu podobá víc.','pomocne'],
  ['Pomocné proměnné z modelu','Jeden pokus se pořád může o pár procent netrefit, hlavně v ustálené hodnotě.','Pás leží kolem skutečné odezvy a je užší než minule.','Když víš, kde šum vzniká, jde to ještě přesněji.','pomocne'],
  ['Metoda na míru šumu (chyba výstupu)','Nejpřesnější. Musíš ale vědět, že šum vzniká až na snímači.','Pás je nejužší a skutečná odezva leží v něm.','Hotovo. Ověřit na jiných datech.','overeni']];
 info.style.minHeight=innerWidth<620?'19.5em':'12.5em';
 /* a list to pick from, not a playback: names beside the chart, only the numbers on a phone */
 const NAME=['Skok a čtení z grafu','Korelace','Nejmenší čtverce bez šumu','Nejmenší čtverce se šumem','Totéž, desetkrát víc dat','Zpožděné výstupy','Pomocný model','Chyba výstupu'];
 if(!nar)two.style.cssText='display:grid;grid-template-columns:250px minmax(0,1fr);gap:22px;align-items:start';
 nav.setAttribute('role','group');nav.setAttribute('aria-label','Pokusy');nav.style.cssText=nar?'gap:5px;margin:0 0 10px':'flex-direction:column;align-items:stretch;gap:6px;margin:0';
 const btn=NAME.map((t,k)=>{const b=mk(nav,'','button');b.type='button';b.setAttribute('aria-label',`${k+1}. ${t}`);b.style.cssText=nar?'flex:1 1 0;min-width:0;padding:4px 0;min-height:42px':'text-align:left;padding:7px 12px;line-height:1.3';b.textContent=nar?k+1:`${k+1}. ${t}`;b.onclick=()=>pick(k);return b});
 const pick=k=>{const s=TRY[k],q=res(k);btn.forEach((b,i)=>{const on=i===k;b.setAttribute('aria-pressed',on);b.style.background=on?'var(--acc)':'';b.style.color=on?'var(--on-acc)':'';b.style.borderColor=on?'var(--acc)':''});pl(c,{h:270,x:{label:'k (vzorek)',min:0,max:K-1},y:{label:'odezva na skok',min:-.3,max:1.8,step:.5},areas:[1,2,3].flatMap(()=>q.band.map(([a,b],i)=>({x0:i,x1:i+1,y0:clamp(a,-.3,1.8),y1:clamp(b,-.3,1.8),c:1}))),series:[{data:cut(xy(q.y),-.6,2.1),...ST,c:1,label:'jeden pokus (pás: 80 % opakování)'},{data:xy(tr),...ST,...TRUE,label:'skutečná soustava'}],legend:true});
  info.innerHTML=`<p style="margin:.4em 0"><b>${k+1}. ${s[0]}</b></p><div class="idea"><dl><dt>Problém</dt><dd>${s[1]}</dd><dt>Jak se pozná</dt><dd>${s[2]}</dd><dt>Co dál</dt><dd>${s[3]} <a href="#${s[4]}">Kapitola</a></dd></dl></div>`};pick(0)});

/* ================= first-order difference equation computed line by line ================= */
hot('w-dif',host=>{const box=mk(host),two=mk(host);two.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:6px 26px;align-items:center';const c=mk(two),t=mk(two),out=line(host,2),N=30;keep(host.children[2],74);const v=S.ui.controls(box,[sgl('p','co zbyde ze starého výstupu',0,.9,.8,2),sgl('b','co přidá vstup',.1,.5,.5,2)],()=>draw());
 function draw(){const p=v.p,b=v.b,y=[0];for(let k=1;k<=N;k++)y[k]=p*y[k-1]+b;const K=b/(1-p),n=x=>S.num(x,2);
  pl(c,{h:270,x:{label:'k (vzorek)',min:0,max:N},y:{label:'výstup y(k)',min:0,max:5,step:1},series:[{data:xy(y),...ST,c:1,label:'výstup'}],marks:y.slice(0,6).map((q,k)=>({x:k,y:q,shape:'dot',c:1,size:6})),lines:[{y:K,c:3}],legend:false});
  t.innerHTML=`<div class="scroll"><table style="font-variant-numeric:tabular-nums"><thead><tr><th>k</th><th>u(k)</th><th>výpočet</th><th>y(k)</th></tr></thead><tbody>${[0,1,2,3,4,5].map(k=>`<tr><td>${k}</td><td>1</td><td>${k?`${n(p)} · ${n(y[k-1])} + ${n(b)} · 1`:'začátek'}</td><td><b>${n(y[k])}</b></td></tr>`).join('')}</tbody></table></div>`;
  const T=p>.02?-1/Math.log(p):0;out(`Ustálí se na ${nv(K,2,{w:5})}. Na 63 % je asi za ${nv(T,1,{w:4})} vzorku, to je časová konstanta <i>T</i>/<i>T</i><sub>s</sub>.`)}draw()});

/* ================= step response ================= */
const RY=[[.30,0],[.28,.0435],[.26,.0837],[.24,.128],[.22,.1838],[.20,.2639],[.18,.4031],[.1611,1]];
const RN=[[2,.104,.264],[3,.218,.327],[4,.319,.353],[5,.41,.371],[6,.493,.384],[7,.57,.394],[8,.642,.401],[9,.709,.407],[10,.773,.413]];
const fact=n=>n<2?1:n*fact(n-1);
const RESP={r1:t=>1-Math.exp(-t/2),r2:t=>1-(3*Math.exp(-t/3)-.8*Math.exp(-t/.8))/2.2,rn:t=>{let s=0;for(let i=0;i<4;i++)s+=t**i/fact(i);return 1-Math.exp(-t)*s},os:t=>{const x=.25,w=1.2,wd=w*Math.sqrt(1-x*x);return 1-Math.exp(-x*w*t)*(Math.cos(wd*t)+x/Math.sqrt(1-x*x)*Math.sin(wd*t))}};
/* what is read (name, digits, unit, true value) */
const READ={r1:[['<i>K</i>',2,'',2],['<i>T</i>',2,'s',2]],r2:[['<i>K</i>',2,'',2],['<i>T</i><sub>1</sub>',2,'s',3],['<i>T</i><sub>2</sub>',2,'s',.8]],rn:[['<i>K</i>',2,'',2],['řád <i>n</i>',0,'',4],['<i>T</i>',2,'s',1]],os:[['<i>K</i>',2,'',2],['<i>ξ</i>',2,'',.25],['<i>ω</i><sub>0</sub>',2,'rad/s',1.2]]};
/* everything is read straight from the drawn samples, nothing is smoothed behind the scenes:
   the first sample that reaches a level, the highest and the lowest sample, the slope between two samples BASE seconds apart */
const BASE=2;
const readStep=(s,y,dt)=>{
  const n=y.length-1,K1=mean(y.slice(R0(n*(s==='os'?.7:.8)))),h=y.map(x=>x/K1),cross=q=>{const k=h.findIndex(x=>x>=q);return (k<0?n:Math.max(k,1))*dt};let val,mod,mark=[],lines=[{y:K1,c:0}],ex=[];
  if(s==='r1'){const T=cross(.632);mod=t=>1-Math.exp(-t/T);mark=[{x:T,y:.632*K1,shape:'dot',c:2,label:'63 %'}];lines.push({x:T,c:2});val=[K1,T]}
  if(s==='r2'){const t1=cross(.72),Ts=t1/1.2564,t2=.3574*Ts,y2=h[clamp(R0(t2/dt),0,n)],yy=clamp(y2,.1611,.3);let q=1;for(let i=1;i<RY.length;i++)if(yy>=RY[i][0]){const [a,p]=RY[i-1],[b,s]=RY[i];q=p+(s-p)*(a-yy)/(a-b);break}const T1=Ts/(1+q),T2=Ts-T1;mod=t=>Math.abs(T1-T2)<1e-3?1-Math.exp(-t/T1)*(1+t/T1):1-(T1*Math.exp(-t/T1)-T2*Math.exp(-t/Math.max(T2,1e-6)))/(T1-T2);mark=[{x:t1,y:.72*K1,shape:'dot',c:2,label:'72 %'},{x:t2,y:y2*K1,shape:'dot',c:2,label:'y₂'}];val=[K1,T1,T2]}
  if(s==='rn'){const m=R0(BASE/2/dt);let b=0,ki=m;for(let k=m;k<=.6*n;k++){const g=(h[k+m]-h[k-m])/(2*m*dt);if(g>b){b=g;ki=k}}const ti=ki*dt,yi=h[ki],Tu=Math.max(.001,ti-yi/b),Tn=1/b,ra=Tu/Tn;let q=RN[0];for(const e of RN)if(Math.abs(e[1]-ra)<Math.abs(q[1]-ra))q=e;const T=ti/(q[0]-1);mod=t=>{let s=0;for(let i=0;i<q[0];i++)s+=(t/T)**i/fact(i);return 1-Math.exp(-t/T)*s};ex=[{data:[[Tu,0],[Tu+Tn,K1]],c:2,thin:true,label:'tečna v inflexním bodě'}];mark=[{x:ti,y:yi*K1,shape:'dot',c:2,label:'inflexe'}];val=[K1,q[0],T]}
  if(s==='os'){let k1=0;for(let k=0;k<=n;k++)if(h[k]>h[k1])k1=k;let k2=k1;for(let k=k1;k<=Math.min(n,R0(2.6*k1));k++)if(h[k]<h[k2]||k===k1)k2=k;const M1=Math.max(.02,h[k1]-1),M2=Math.max(.001,1-h[k2]),M=clamp(M2/M1,.02,.98),l=Math.log(M),x=-l/Math.sqrt(PI*PI+l*l),Th=Math.max(dt,(k2-k1)*dt),w=Math.sqrt(PI*PI+l*l)/Th,wd=w*Math.sqrt(1-x*x);mod=t=>1-Math.exp(-x*w*t)*(Math.cos(wd*t)+x/Math.sqrt(1-x*x)*Math.sin(wd*t));mark=[{x:k1*dt,y:h[k1]*K1,shape:'dot',c:2,label:'maximum'},{x:k2*dt,y:h[k2]*K1,shape:'dot',c:2,label:'minimum'}];val=[K1,x,w]}
  return {K1,mod,mark,lines,ex,val}};
hot('w-skok',host=>{const box=mk(host),c=mk(host),tab=mk(host),MAX=40,G={},SEED={r1:147,r2:334,rn:13,os:378};keep(c,innerWidth<620?396:372);tab.style.minHeight=(innerWidth<620?165:168)+'px';
 const v=S.ui.controls(box,[{id:'s',label:'soustava',value:'r1',options:[['r1','1. řád'],['r2','dvě různé časové konstanty'],['rn','čtyři stejné časové konstanty'],['os','kmitavá']]},sgl('z','šum snímače',0,.15,.1,3),{id:'n',label:'počet zprůměrovaných skoků',min:1,max:MAX,value:1,int:true,step:1}],()=>draw());
 function draw(){const s=v.s,K=2,E={r1:12,r2:18,rn:14,os:18}[s],dt=.05,n=R0(E/dt),f=RESP[s];
  /* G[s][N−1] = noise left after averaging the first N recorded steps (every step has its own noise) */
  if(!G[s]){const r=rng(SEED[s]),sum=new Array(n+1).fill(0);G[s]=Array.from({length:MAX},(_,i)=>sum.map((_,k)=>(sum[k]+=r.g())/(i+1)))}
  const y=G[s][R0(v.n)-1].map((x,k)=>K*(f(k*dt)+v.z*x)),{K1,mod,mark,lines,ex,val}=readStep(s,y,dt);
  pl(c,{h:320,x:{label:'t [s]',min:0,max:E},y:{label:'y',min:-.5,max:s==='os'?4:3,step:.5},series:[{data:xy(y,0,dt),...ST,c:4,thin:true,label:'měření'},{data:lin(0,E,220).map(t=>[t,K1*mod(t)]),c:1,label:'model z odečtených hodnot'},{data:lin(0,E,220).map(t=>[t,K*f(t)]),...TRUE,label:'skutečná odezva'},...ex],marks:mark,lines,legend:true});
  const td='style="text-align:center"';
  tab.innerHTML=`<table style="width:auto;margin:.6em 0"><thead><tr><th>Parametr</th><th ${td}>odečteno z grafu</th><th ${td}>správně</th></tr></thead><tbody>${READ[s].map(([a,d,u,ok],i)=>`<tr><th>${a}${u?` <small>[${u}]</small>`:''}</th><td ${td}>${nv(val[i],d)}</td><td ${td}>${S.num(ok,d)}</td></tr>`).join('')}</tbody></table>`}draw()});

/* ================= correlation ================= */
hot('w-korel',host=>{const box=mk(host),c=mk(host),out=line(host,2);keep(host.children[2],74);const v=S.ui.controls(box,[{id:'u',label:'vstup',value:'b',options:[['b','bílý šum'],['p','PRBS, takt = vzorek'],['s','PRBS, takt = 4 vzorky']]},{id:'m',label:'výpočet',value:'w',options:[['w','zkrácený, jen pro bílý vstup'],['f','celá soustava rovnic']]},{id:'N',label:'počet vzorků \\(N\\)',min:60,max:3000,value:500,step:60,int:true},sgl('z','šum / signál',0,2,.5,2)],()=>draw());
 function draw(){const N=R0(v.N),M=25,r=rng(33),u=v.u==='b'?randn(N,r):prbs(9,N,v.u==='s'?4:1),d=data({...S2,u,s:v.z,kind:'oe',r}),g=filt(S2.b,S2.a,[1,...new Array(M).fill(0)]),um=mean(u),ym=mean(d.y),uu=[],uy=[];
  for(let m=0;m<=M;m++){let a=0,b=0;for(let k=m;k<N;k++){a+=(u[k]-um)*(u[k-m]-um);b+=(d.y[k]-ym)*(u[k-m]-um)}uu.push(a/(N-m));uy.push(b/(N-m))}
  const h=v.m==='w'?uy.map(x=>x/uu[0]):solve(uu.map((_,i)=>uu.map((_,j)=>uu[Math.abs(i-j)])),uy)||uy,e=Math.sqrt(h.reduce((s,x,i)=>s+(x-g[i])**2,0)/g.reduce((s,x)=>s+x*x,0));
  pl(c,{h:280,x:{label:'k (vzorek)',min:0,max:M},y:{label:'g(k)',...rng2([-.15,.35,...h.map(x=>clamp(x,-.6,1.2))],[],0)},series:[{data:xy(g),...ST,...TRUE,label:'skutečná impulsní odezva'},{data:xy(h),...ST,c:1,label:'odhad z korelace'}],legend:true});
  out(`Chyba odhadu ${nv(100*e,0,{w:4})} %. ${v.u==='s'&&v.m==='w'?vd(false,'sousední vzorky vstupu spolu souvisí, zkrácený vzorec odezvu rozmaže'):vd(e<.25?true:null,e<.25?'tvar odezvy je dobře vidět':'šum je moc velký, přidej vzorky')}`)}draw()});

/* ================= sine and cosine correlation ================= */
hot('w-sincos',host=>{const box=mk(host),a=mk(host),b=mk(host),out=line(host,2);const v=S.ui.controls(box,[sgl('z','šum / signál',0,3,1,2),{id:'n',label:'počet period',min:1,max:40,value:10,step:1,int:true}],()=>draw());
 function draw(){const n=R0(v.n),L=60,r=rng(8),w=1,T=1.2,A=1,G=1/(1+T*T),re=2*G,im=-2*T*G,am=Math.hypot(re,im),ph=Math.atan2(im,re),y=[],cl=[],I=[],Q=[];let s=0,c=0,mx=0;for(let k=0;k<n*L;k++){const x=2*PI*k/L,q=am*Math.sin(x+ph),yy=q+v.z*am*.707*r.g();cl.push([k/L,q]);y.push([k/L,yy]);mx=Math.max(mx,Math.abs(yy));s+=yy*Math.sin(x)*2/L;c+=yy*Math.cos(x)*2/L;if((k+1)%L===0){I.push([(k+1)/L,s/((k+1)/L)]);Q.push([(k+1)/L,c/((k+1)/L)])}}
  const show=Math.min(n,6);pl(a,{h:210,x:{label:'periody (zobrazeno nejvýš 6)',min:0,max:show},y:{label:'výstup y',...rng2(y.filter(p=>p[0]<=show).map(p=>p[1]),[-1.5,1.5],0)},series:[{data:y.filter(p=>p[0]<=show),...ST,c:4,thin:true,label:'měření'},{data:cl.filter(p=>p[0]<=show),...TRUE,label:'bez šumu'}],legend:true});
  const all=[...I,...Q].map(p=>p[1]);pl(b,{h:230,x:{label:'zpracované periody',min:1,max:Math.max(2,n)},y:{label:'složky přenosu',...rng2(all,[-1.5,1.2],0)},series:[{data:I,...ST,c:1,label:'reálná část'},{data:Q,...ST,c:4,label:'imaginární část'}],lines:[{y:re,c:1},{y:im,c:4}],marks:n<8?[...I.map(p=>({x:p[0],y:p[1],shape:'dot',c:1})),...Q.map(p=>({x:p[0],y:p[1],shape:'dot',c:4}))]:[],legend:true});
  const x=s/n,z=c/n;out(`Amplituda z největší výchylky: ${nv(mx,2,{w:5})}, z integrálů: ${nv(Math.hypot(x,z),2)} (správně ${S.num(am,2)}). Fáze z integrálů ${nv(Math.atan2(z,x)*180/PI,0,{sign:true,w:4})}° (správně ${S.num(ph*180/PI,0)}°).`)}draw()});

/* ================= spectral estimate ================= */
const WIN={rect:['obdélníkové',()=>1],bart:['Bartlettovo',x=>1-Math.abs(x)],hamm:['Hammingovo–Tukeyovo',x=>.5*(1+Math.cos(PI*x))]};
hot('w-spek',host=>{const box=mk(host),c=mk(host),out=line(host,2);const v=S.ui.controls(box,[{id:'t',label:'odhad',value:'v',options:[['h','hrubý: podíl spekter'],['v','vyhlazený korelačním oknem']]},{id:'N',label:'počet vzorků \\(N\\)',min:128,max:2048,value:512,step:128,int:true},sgl('z','šum / signál',0,1,.3,2),{id:'w',label:'okno',value:'hamm',options:Object.entries(WIN).map(([k,w])=>[k,w[0]]),when:v=>v.t==='v'},{id:'M',label:'šířka okna \\(M\\)',min:5,max:200,value:60,step:5,int:true,when:v=>v.t==='v'}],()=>draw());
 const sy={a:[1,-1.7,.86],b:[0,.09,.07]},fr=(b,a,w)=>{const f=p=>{let x=0,y=0;p.forEach((c,i)=>{x+=c*Math.cos(w*i);y-=c*Math.sin(w*i)});return Math.hypot(x,y)};return f(b)/f(a)};
 function draw(){const N=R0(v.N),M=Math.min(R0(v.M),N>>1),r=rng(17),u=randn(N,r),d=data({...sy,u,s:v.z,kind:'oe',r}),W=lin(.05,3.1,110),db=x=>20*Math.log10(Math.max(x,1e-4));let est;
  if(v.t==='h')est=W.map(w=>{let a=0,b=0,e=0,f=0;for(let k=0;k<N;k++){const C=Math.cos(w*k),Z=Math.sin(w*k);a+=u[k]*C;b+=u[k]*Z;e+=d.y[k]*C;f+=d.y[k]*Z}return [w,db(Math.hypot(e,f)/Math.hypot(a,b))]});
  else{const cr=(x,y,m)=>{let s=0;for(let k=Math.max(0,-m);k<Math.min(N,N-m);k++)s+=x[k]*y[k+m];return s/N},uy=[],uu=[],f=WIN[v.w][1];for(let m=-M;m<=M;m++){const q=f(m/M);uy.push(q*cr(u,d.y,m));uu.push(q*cr(u,u,m))}est=W.map(w=>{let a=0,b=0,e=0;for(let m=-M;m<=M;m++){const C=Math.cos(w*m),Z=Math.sin(w*m);a+=uy[m+M]*C;b+=uy[m+M]*Z;e+=uu[m+M]*C}return [w,db(Math.hypot(a,b)/Math.max(Math.abs(e),1e-3))]})}
  const tr=W.map(w=>[w,db(fr(sy.b,sy.a,w))]),er=Math.sqrt(mean(est.map((p,i)=>(clamp(p[1],-40,30)-tr[i][1])**2).filter((_,i)=>W[i]<1.2))),pk=Math.max(...tr.map(p=>p[1])),pe=Math.max(...est.filter(p=>p[0]<1).map(p=>p[1]));
  pl(c,{h:290,x:{label:'úhlová frekvence [rad/vzorek]',min:0,max:3.2},y:{label:'zesílení [dB]',min:-40,max:20,step:10},series:[{data:cut(est,-50,30),c:1,label:'odhad'},{data:tr,...TRUE,label:'skutečnost'}],legend:true});
  out(`Průměrná chyba do 1,2 rad/vzorek ${nv(er,1,{w:4})} dB. Rezonanční vrchol v odhadu ${nv(pe,1,{sign:true,w:5})} dB, ve skutečnosti ${S.num(pk,1,{sign:true})} dB.`)}draw()});
/* ================= error valley over the parameters (a, b) ================= */
/* contour J = level of the quadratic form with matrix Q around the minimum m: two branches b(a) */
/* ================= constant against switching input: three models of the same gain ================= */
hot('w-udoli',host=>{const nar=innerWidth<760,N=80,M=[['A',-.5,1.25,6,null],['C',-.95,.125,2,'dash'],['B',-.8,.5,1,'dot']],lab={A:'model A (rychlý)',B:'model B (střední)',C:'model C (pomalý)'},e=randn(N,rng(3)),on=k=>k<10||(k>=30&&k<42)||(k>=50&&k<70)?1:0;
 /* every run starts settled at u = 1, y = 2.5 */
 const sim=(a,b,u)=>{const y=[b/(1+a)];for(let k=1;k<N;k++)y[k]=-a*y[k-1]+b*u[k-1];return y};
 legend(host,[[4,'změřený výstup (tečky)'],...[...M].sort((p,q)=>p[0]<q[0]?-1:1).map(q=>[q[3],lab[q[0]],q[4]])]);
 const g=mk(host);g.style.cssText=nar?'':'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px';
 [['Vstup stojí',()=>1,false,'čáry leží na sobě, správný nepoznáš'],['Vstup se mění',on,true,'sedí jen model B']].forEach(([t,f,ok,say])=>{const d=mk(g),u=Array.from({length:N},(_,k)=>f(k)),y=sim(-.8,.5,u);
  mk(d,'','p').innerHTML=`<b>${t}</b>`;const cu=mk(d),cy=mk(d);
  pl(cu,{h:105,x:{min:0,max:N,step:20,label:''},y:{label:'vstup u',min:-.25,max:1.25,ticks:[0,1]},series:[{data:xy(u),c:4,step:true}],tip:false});
  pl(cy,{h:nar?210:240,x:{label:'k (vzorek)',min:0,max:N,step:20},y:{label:'výstup y',min:-.3,max:3,step:1},series:M.map(([n,a,b,c,dash])=>({data:xy(sim(a,b,u)),...ST,c,...(dash?{dash}:{}),tip:false})),marks:y.map((v,k)=>({x:k,y:v+.05*e[k],shape:'dot',c:4,size:2.6})).filter((_,k)=>k%2===0),tip:false});
  mk(d,'','p').innerHTML=vd(ok,say)})});

/* ================= line fit: vertical against perpendicular distances, the same points side by side ================= */
hot('w-tls',host=>{const n=14,X=lin(-3,3,n),SD=.9,ME=[['ls','Nejmenší čtverce'],['tls','Úplné nejmenší čtverce']],memo={};
 const pts=(k,s)=>{const r=rng(s),ex=randn(n,r),ey=randn(n,r);return X.map((x,i)=>[x+(k==='xy'?SD*ex[i]:0),x+SD*ey[i]])};
 const fit=(P,m)=>{const mx=mean(P.map(p=>p[0])),my=mean(P.map(p=>p[1]));let a=0,b=0,c=0;for(const [x,y] of P){a+=(x-mx)**2;b+=(x-mx)*(y-my);c+=(y-my)**2}const s=m==='ls'?b/a:(c-a+Math.sqrt((c-a)**2+4*b*b))/(2*b);return {s,q:my-s*mx}};
 const typ=(k,m)=>memo[k+m]||(memo[k+m]=Array.from({length:300},(_,i)=>fit(pts(k,500+i),m).s).sort((p,q)=>p-q)[150]);
 legend(host,[[4,'změřené body (tečky)'],[2,'chyba, kterou metoda zmenšuje'],[1,'proložená přímka'],[3,'správná přímka',1]]);
 panels(host,{rows:[['xy','v obou souřadnicích'],['y','jen ve svislém směru']],cols:ME,h:300,note:3,pick:'kde je šum',always:true,start:'xy',cell(c,say,k,m){const P=pts(k,236),f=fit(P,m),L=6,seg=[];for(const [x,y] of P){const e=y-f.s*x-f.q,t=m==='ls'?[x,y-e]:[x+f.s*e/(1+f.s**2),y-e/(1+f.s**2)];seg.push([x,y],t,[NaN,NaN])}
  pl(c,{title:ME.find(q=>q[0]===m)[1]+(m==='ls'?': svislé vzdálenosti':': kolmé vzdálenosti'),h:300,equal:true,x:{label:'x',min:-4.6,max:4.6,step:2},y:{label:'y',min:-4.6,max:4.6,step:2},series:[{data:seg,c:2,tip:false},{data:[[-L,-L],[L,L]],c:3,dash:'dash',tip:false},{data:[[-L,f.q-L*f.s],[L,f.q+L*f.s]],c:1,tip:false}],marks:P.map(([x,y])=>({x,y,shape:'dot',c:4,size:4})),tip:false});
  const z=typ(k,m),ok=Math.abs(z-1)<.05;say(`Sklon tady ${nv(f.s,2,{w:4})}, správně je 1,00.<br>Typicky ze 300 pokusů ${nv(z,2,{w:4})}: ${vd(ok,ok?'míří správně':z<1?'přímka je moc plochá':'přímka je moc strmá')}`)}})});

/* ================= two unknowns seen only together: receipts for coffee and cake (50 and 30 Kč) ================= */
const crossing=(p,q)=>{const d=p[0]*q[1]-p[1]*q[0];return Math.abs(d)<1e-9?null:[(p[2]*q[1]-p[1]*q[2])/d,(p[0]*q[2]-p[2]*q[0])/d]};
hot('w-ucet',host=>{const box=mk(host),c=mk(host),txt=mk(host),out=line(txt,3.2),SET={s:[[1,1],[3,3]],n:[[10,10],[10,11]],r:[[1,1],[3,1]]};keep(txt,178);
 const v=S.ui.controls(box,[{id:'p',label:'co je na účtenkách',value:'s',options:[['s','vždy stejný poměr'],['n','skoro stejný poměr'],['r','pokaždé jinak']]},sgl('e','2. účtenka přečtená vedle o [%]',0,4,0,1)],()=>draw());
 function draw(){const [n1,n2]=SET[v.p],A=[...n1,n1[0]*50+n1[1]*30],B=[...n2,(n2[0]*50+n2[1]*30)*(1+v.e/100)],L=q=>lin(0,100,101).map(x=>[x,(q[2]-q[0]*x)/q[1]]).filter(p=>p[1]>-20&&p[1]<120),x=crossing(A,B),same=!x&&v.e<1e-9,item=(n,a,b)=>`${n} ${n===1?a:b}`,rc=q=>`${item(q[0],'káva',q[0]<5?'kávy':'káv')} + ${item(q[1],'koláč',q[1]<5?'koláče':'koláčů')} = ${S.num(q[2],0)} Kč`;
  pl(c,{h:320,x:{label:'cena kávy [Kč]',min:0,max:100,step:20},y:{label:'cena koláče [Kč]',min:0,max:100,step:20},series:[{data:L(A),c:4,label:'1. účtenka',tip:false},{data:L(B),c:1,dash:'dash',label:'2. účtenka',tip:false}],marks:[{x:50,y:30,shape:'x',c:3,size:9,label:'skutečné ceny'},...(x?[{x:x[0],y:x[1],shape:'dot',c:1,size:7}]:[])],legend:true,tip:false});
  const far=x&&Math.hypot(x[0]-50,x[1]-30)>12;
  out(`1. účtenka: ${rc(A)}<br>2. účtenka: ${rc(B)}<br>${x?`Z průsečíku vychází káva ${nv(x[0],0,{w:3})} Kč a koláč ${nv(x[1],0,{w:3})} Kč. ${vd(far?false:true,far?'malá chyba, úplně jiné ceny':'ceny sedí')}`:same?vd(false,'přímky leží na sobě, vyhoví každý jejich bod'):vd(false,'přímky jsou rovnoběžné, nevyhoví žádné ceny')}`)}draw()});

/* ================= the real weight and three models on springs: a slow sine cannot tell A from B, a fast one B from C ================= */
hot('w-pruzina',host=>{const nar=innerWidth<620,sw=mk(host),anim=mk(host),tab=mk(host),out=line(host,nar?3:2),F=[4.2,2.6],TM=2*PI,B={m:2,k:50},C={m:1,k:34},A={m:1,k:46},M=[[A,'A','c1'],[B,'B','c6'],[C,'C','c2']],seen={},on=[0,0],mode=()=>on[0]&&on[1]?'b':on[0]?'s':on[1]?'f':'';
 /* steady motion under the two sine forces, always below resonance; g = how far each sine is switched on (0–1) */
 const amp=(s,w)=>1/(s.k-s.m*w*w),mot=(s,g,t)=>g[0]*F[0]*amp(s,2)*Math.sin(2*t)+g[1]*F[1]*amp(s,4)*Math.sin(4*t),fits=(s,e)=>[2,4].every((w,i)=>e===(i?'s':'f')||Math.abs(amp(s,w)/amp(B,w)-1)<.02);
 const EX=[['s','pomalý sinus'],['f','rychlý sinus'],['b','oba najednou']];let key=null;
 /* 1 = highlighted (keeps up), −1 = faded, 0 = everything at rest */
 const mark=()=>M.map(([s])=>mode()?fits(s,mode())?1:-1:0);
 const say=()=>{const e0=mode();if(e0===key)return;key=e0;if(e0)seen[e0]=1;const td='style="text-align:center"';
  tab.innerHTML=`<table style="width:auto;margin:.6em 0"><thead><tr><th>${nar?'Drží krok?':'Drží krok se skutečným závažím?'}</th><th ${td}>Model A</th><th ${td}>Model B</th><th ${td}>Model C</th></tr></thead><tbody>${EX.map(([e,n])=>`<tr><th>${n}</th>${[A,B,C].map(s=>`<td ${td}>${seen[e]?vd(fits(s,e),fits(s,e)?'ano':'ne'):'<b class="nv siso-st" style="text-align:center">?</b>'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  out({'':'Všechna závaží visí v klidu. Zapni pomalý sinus.',s:'Stejně se houpou modely <b>A a B</b>, i když každý váží jinak. Takových dvojic závaží a pružiny je nekonečně mnoho.',f:'Teď se stejně houpou modely <b>B a C</b>. Model A, který předtím seděl, se rozchází.',b:'Zbyl jediný: model <b>B</b>. Jen on sedí na oba sinusy.'}[e0])};
 const L=nar?{H:13.65,top:12.4,mid:9.3,am:1.75,q:1.35,n1:6.55,n2:6,cx:[1.17,3.87,6.27,8.67],hd:13.1,real:[.05,5.55,2.24,8.05],mod:[2.6,5.55,7.35,8.05]}:{H:5.15,top:4.4,mid:3,am:.78,q:.62,n1:1.79,n2:1.59,cx:[1.7,5.72,9.12,12.52],hd:4.84,real:[.04,.04,3.32,5.07],mod:[3.86,.04,10.5,5.07]},WX=nar?10:14.4;
 const api=S.sim(anim,{world:[0,WX,0,L.H],...(nar?{h:474}:{}),alt:'Vlevo skutečné závaží, které se měří, vpravo tři modely; všechny na pružinách kmitají pod stejnou silou, pod nimi průběh polohy v čase',dt:.02,resetOnChange:false,init:()=>({g:on.slice(),h:mark()}),step(st,dt){const q=Math.min(1,9*dt),m=mark();st.g=st.g.map((x,i)=>x+(on[i]-x)*q);st.h=st.h.map((x,i)=>x+(m[i]-x)*q)},
  draw(g,st,p,t){say();const e=st.g,T=t+.55,y0=L.mid+mot(B,e,T)/.3*L.am;
   const hang=(cx,s,n,c)=>{const y=L.mid+(s?mot(s,e,T):mot(B,e,T))/.3*L.am,r=L.q*Math.sqrt((s?s.m:1.5)/2.3)/2,f=s?clamp((s.k-34)/17.2,0,1):.5;
    g.ground(cx-.6,cx+.6,L.top,{});g.spring(cx,L.top,cx,y+r,{coils:7,width:(nar?1.5:1)*(.09+.09*f),w:1.1+2.2*f,c:s?'ink':'mut'});g.rect(cx-r*1.3,y-r,r*2.6,2*r,{c,fill:'line'});g.text(cx,y,n,{align:'center',bold:true,size:nar?14:16,c});
    g.text(cx,L.n1,s?`${S.num(s.m,1)} kg`:'? kg',{align:'center',size:13});g.text(cx,L.n2-(nar?0:.02),s?`${S.num(s.k,0)} N/m`:'? N/m',{align:'center',size:13})};
   const area=i=>nar?[[L.cx[i+1]-1.13,5.7,2.26,6.95],[.05,4.55-1.75*i-.83,9.9,1.66]]:[[L.cx[i+1]-1.62,.12,3.24,4.44]],each=(f,s)=>st.h.forEach((x,i)=>{if(x*s>.01)area(i).forEach(a=>f(a,x*s))});
   /* left = the thing we measure, right = models we compute */
   const box=([X,Y,w,l],c,o)=>{if(o)g.rect(X,Y,w,l,{fill:c,stroke:false,alpha:o});g.poly([[X,Y],[X+w,Y],[X+w,Y+l],[X,Y+l],[X,Y]],{c,w:1.5})},hd=([X,,w],s,c)=>g.text(X+w/2,L.hd,s,{align:'center',bold:true,size:14,c});
   box(L.real,'c4',.1);box(L.mod,'line');hd(L.real,nar?'měříme':'skutečnost, kterou měříme','c4');hd(L.mod,nar?'modely':'modely, které k ní zkoušíme','ink');
   each((a,x)=>{g.rect(...a,{fill:'c3',stroke:false,alpha:.1*x});const [X,Y,w,l]=a;g.poly([[X,Y],[X+w,Y],[X+w,Y+l],[X,Y+l],[X,Y]],{c:'c3',w:2.5,alpha:x})},1);
   hang(L.cx[0],null,'?','c4');M.forEach(([s,n,c],i)=>hang(L.cx[i+1],s,n,c));
   g.line(L.cx[0],y0,WX-.2,y0,{c:'c4',w:1.6,dash:[6,5]});
   /* position in time: orange dots = the real weight, line = the model */
   const gr=(gx,gw,gy,gh,s,c)=>{const X=u=>gx+gw*u/TM,Y=x=>gy+x/.3*gh,n=nar?26:28;g.line(gx,gy,gx+gw,gy,{c:'line',w:1});if(s)g.path(Array.from({length:127},(_,i)=>[X(i*TM/126),Y(mot(s,e,i*TM/126))]),{c,w:2.4});
    for(let i=0;i<=n;i++){const u=i*TM/n;g.dot(X(u),Y(mot(B,e,u)),{c:'c4',size:nar?2.6:2.8})}const u=T%TM;g.line(X(u),gy-gh,X(u),gy+gh,{c:'mut',w:1})};
   if(nar)M.forEach(([s,n,c],i)=>{const gy=4.55-1.75*i;g.text(.35,gy,n,{align:'center',bold:true,size:14,c});gr(.9,8.9,gy,.8,s,c)});
   else{gr(L.cx[0]-1.45,2.9,.77,.62,null);M.forEach(([s,n,c],i)=>gr(L.cx[i+1]-1.45,2.9,.77,.62,s,c))}
   each((a,x)=>g.rect(...a,{fill:'bg',stroke:false,alpha:.6*x}),-1)}});
 sw.style.cssText='display:flex;flex-wrap:wrap;gap:10px;margin:.4em 0 .8em';
 [['pomalý sinus','M1,9C6,-3 11,-3 16,9S26,21 31,9'],['rychlý sinus','M1,9C3.5,-3 6,-3 8.5,9S13.5,21 16,9S21,-3 23.5,9S28.5,21 31,9']].forEach(([n,d],i)=>{const b=mk(sw,'','button');b.type='button';
  b.innerHTML=`<svg viewBox="0 0 32 18" width="32" height="18" aria-hidden="true" style="flex:none"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>${n}</span>`;
  const look=()=>{b.setAttribute('aria-pressed',on[i]?'true':'false');b.style.cssText=`display:inline-flex;align-items:center;gap:9px;padding:9px 16px;border-radius:9px;font:600 15px Inter,sans-serif;cursor:pointer;border:2px solid var(--${on[i]?'acc2':'line'});background:${on[i]?'color-mix(in srgb,var(--acc2) 18%,var(--bg))':'var(--bg)'};color:var(--${on[i]?'ink':'mut'})`};
  b.onclick=()=>{on[i]=1-on[i];look();api.start();api.paint()};look()})});

/* ================= cart F = m·a + b·v, three inputs of different pace: input with response, convergence of the estimates below ================= */
hot('w-tempo',host=>{const nar=innerWidth<760,box=mk(host),M=20,B=20,F0=10,T=120,dt=.1,TOL=.1,X=[['Pomalý vstup',.1,40],['Akorát',1,4],['Rychlý vstup',10,.4]],HD=['<b>Vstup a odezva</b>','<b>Odhad po každém vzorku</b> (zelený pás: ±10 % od správné hodnoty)'];
 const v=nar?S.ui.controls(box,[{id:'x',label:'vstup',value:'0',options:X.map((x,i)=>[String(i),x[0]])}],()=>draw()):null;
 const rows=HD.map((h,i)=>{const p=mk(host,'','p');p.style.cssText=`margin:${i?'.7em':'.4em'} 0 .3em;max-width:none`;p.innerHTML=h;const g=mk(host);g.style.cssText=nar?'':'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 18px';return (nar?[0]:X).map(()=>{const d=mk(g);return [mk(d),mk(d,'','p')]})});
 /* steady motion under F = F0·cos(ωt) */
 const mo=(w,t)=>{const V=F0/Math.hypot(B,w*M),f=w*t-Math.atan2(w*M,B);return {v:V*Math.cos(f),a:-V*w*Math.sin(f)}};
 /* recursive least squares on clean data, started from zero with a finite P: every sample pulls the estimate towards the truth by as much as it says about the parameter, so the curves are smooth */
 const run=w=>{let P=[[10,0],[0,10]],t=[0,0];const m=[[0,0]],b=[[0,0]];for(let k=0;k<T/dt;k++){const q=mo(w,k*dt),y=M*q.a+B*q.v,p=P.map(z=>z[0]*q.a+z[1]*q.v),d=1+q.a*p[0]+q.v*p[1],e=y-q.a*t[0]-q.v*t[1];t=t.map((z,i)=>z+p[i]/d*e);P=P.map((z,i)=>z.map((u,j)=>u-p[i]*p[j]/d));m.push([(k+1)*dt,t[0]]);b.push([(k+1)*dt,t[1]])}return {m,b}};
 /* time after which the estimate stays within the tolerance */
 const settle=s=>{let k=s.length-1;while(k>=0&&Math.abs(s[k][1]/20-1)<=TOL)k--;return k===s.length-1?null:s[k+1][0]};
 function draw(){(nar?[+v.x]:[0,1,2]).forEach((i,j)=>{const [name,w,st]=X[i],E=4*PI/w,ts=lin(0,E,161),f=h=>ts.map(t=>[t,h(mo(w,t))]),q=run(w);
   pl(rows[0][j][0],{h:200,title:name,x:{label:'čas [s]',min:0,max:E,step:st},y:{label:'',min:-15,max:15,step:5},series:[{data:f(z=>M*z.a+B*z.v),c:4,label:'síla F [N]'},{data:f(z=>10*z.v),c:1,label:'rychlost v [dm/s]'}],legend:true});
   pl(rows[1][j][0],{h:230,x:{label:'čas [s]',min:0,max:T,step:40},y:{label:'',min:0,max:25,step:5},areas:[1,2,3].map(()=>({y0:20*(1-TOL),y1:20*(1+TOL),c:3})),series:[{data:q.m,c:6,label:'hmotnost m [kg]'},{data:q.b,c:5,label:'tření b [N·s/m]'}],lines:[{y:20,c:3}],legend:true});
   const o=rows[1][j][1],tx=(n,s)=>{const t=settle(s);return `${n} ustálená ${t==null?vd(false,'nestihne se'):`za ${nv(t,t<10?1:0,{w:4})} s`}`};o.style.cssText='margin:.3em 0 0;font-size:15px;line-height:1.7';o.innerHTML=tx('hmotnost',q.m)+'<br>'+tx('tření',q.b).replace('ustálená','ustálené')})}draw()});

/* ================= persistent excitation: matrix R_u(n) ================= */
const PB={k:['konstanta (skok)',m=>1,()=>1],i:['jeden impuls',m=>0,k=>k===3?1:0],s:['jedna sinusovka',m=>.5*Math.cos(1*m),k=>Math.sin(k)],d:['dvě sinusovky',m=>.5*Math.cos(.7*m)+.5*Math.cos(2*m),k=>Math.sin(.7*k)+Math.sin(2*k)],p:['PRBS s periodou 3',m=>m%3===0?1:-1/3,k=>[1,1,-1][k%3]],b:['bílý šum',m=>m?0:1,(k,x)=>x[k]]};
/* the matrix always stays 6 x 6; frames mark its leading blocks (green = largest full-rank one, red = the next one) */
hot('w-pb',host=>{const NM=6,U=100/6.7,RH=32,box=mk(host),a=mk(host),mx=mk(host),out=line(host,3);const v=S.ui.controls(box,[{id:'u',label:'vstup',value:'s',options:Object.entries(PB).map(([k,x])=>[k,x[0]])}],()=>draw());
 const w=randn(60,rng(2)).map(x=>clamp(x,-2.4,2.4)),fx=x=>(Math.abs(x)<.005?0:x).toFixed(2).replace('.',',').replace('-','−');
 const at=(l,t,ww,hh,css,html='')=>`<span style="position:absolute;left:${l}%;top:${t}px;width:${ww}%;height:${hh}px;box-sizing:border-box;${css}">${html}</span>`,cell='display:flex;align-items:center;';
 mx.style.cssText='max-width:440px;margin:14px auto 16px';
 function draw(){const [,R,f]=PB[v.u],low=k=>eigs(Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>R(Math.abs(i-j)))))[0],E=Array.from({length:NM},(_,i)=>low(i+1)),bad=E.findIndex(x=>x<1e-6),g=bad<0?NM:bad,open=bad<0,T=26,H=NM*RH;let q='';
  pl(a,{h:180,x:{label:'k (vzorek)',min:0,max:50},y:{label:'u(k)',min:-2.5,max:2.5,step:1},series:[{data:Array.from({length:51},(_,k)=>[k,f(k,w)]),c:1,step:true}]});
  /* frames first, numbers above them */
  if(open)q+=at(0,T,100,H+24,'border:3px solid var(--c3);border-right:0;border-bottom:0;border-radius:8px 0 0 0;background:color-mix(in srgb,var(--c3) 14%,transparent);-webkit-mask:linear-gradient(90deg,#000 82%,transparent),linear-gradient(#000 80%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,#000 82%,transparent) intersect,linear-gradient(#000 80%,transparent)');
  else{q+=at(0,T,U*(g+1),RH*(g+1),'border:2px dashed var(--c2);border-radius:8px');if(g)q+=at(0,T,U*g,RH*g,'border:3px solid var(--c3);border-radius:8px;background:color-mix(in srgb,var(--c3) 14%,transparent)')}
  for(let i=0;i<NM;i++){const ok=i<g;q+=at(i*U,0,U,T-4,cell+`justify-content:center;font-size:13px;font-weight:700;color:var(--${ok?'c3':'c2'})`,`${i+1} ${ok?'✓':'✗'}`);
   for(let j=0;j<NM;j++)q+=at(j*U,T+i*RH,U,RH,cell+`justify-content:flex-end;padding-right:${U*.13}%;font-size:13.5px;font-variant-numeric:tabular-nums;${Math.max(i,j)<g?'font-weight:600':'color:var(--mut)'}`,fx(R(Math.abs(i-j))));
   q+=at(NM*U,T+i*RH,.7*U,RH,cell+'justify-content:center;color:var(--mut)','⋯')+at(i*U,T+H,U,24,cell+'justify-content:center;color:var(--mut)','⋮')}
  q+=at(NM*U,T+H,.7*U,24,cell+'justify-content:center;color:var(--mut)','⋱');
  const br=s=>`<span style="position:absolute;top:${T-4}px;bottom:-4px;${s}:0;width:7px;border:2px solid var(--ink);border-${s==='left'?'right':'left'}:0"></span>`;
  mx.innerHTML=`<p style="margin:0 0 4px;font-size:13px;color:var(--mut);text-align:center">velikost bloku <i>n</i> a jestli má plnou hodnost</p><div style="position:relative;padding:0 13px" role="img" aria-label="Matice autokorelací 6 × 6">${br('left')}${br('right')}<div style="position:relative;height:${T+H+24}px">${q}</div></div>`;
  const bl=k=>`${k} × ${k}`,ev=k=>nv(E[k-1],2,{w:4});
  out(`Stupeň buzení: <b class="nv" style="min-width:9ch">${open?'libovolný':g}</b><br>`+(open?'Zelený rámeček se nikdy neuzavře. I kdybys matici zvětšoval dál, plnou hodnost má pořád.':g?`Zelený blok ${bl(g)} má plnou hodnost (nejmenší vlastní číslo ${ev(g)}). Blok ${bl(g+1)} už ne (${ev(g+1)}): jeho poslední sloupec jde složit z předchozích.`:'Všechny autokorelace jsou nulové. Plnou hodnost nemá ani blok 1 × 1.'))}draw()});

/* ================= PRBS generator ================= */
hot('w-prbs',host=>{const box=mk(host),cells=mk(host),c=mk(host),bar=mk(host),out=line(host,3);cells.style.cssText='overflow-x:auto;margin-top:8px;min-height:200px';let P;
 const v=S.ui.controls(box,[{id:'n',label:'počet registrů \\(n\\)',min:3,max:6,value:4,step:1,int:true},{id:'t',label:'zpětná vazba',value:'g',options:[['g','ze správných registrů'],['b','z registrů 1 a 2']]},{id:'s',label:'start',value:'1',options:[['1','samé jedničky'],['0','samé nuly']]}],()=>re());
 let st=[],per=0,T=[];
 const re=()=>{const n=R0(v.n);T=v.t==='g'?TAPS[n]:[1,2];let r=new Array(n).fill(+v.s);st=[r];const L=2*(2**n)+6;for(let k=0;k<L;k++){const f=T.reduce((a,t)=>a^r[t-1],0);r=[f,...r.slice(0,n-1)];st.push(r)}per=0;const a=st[n].join();for(let k=1;k<st.length-n;k++)if(st[n+k].join()===a){per=k;break}if(!P)P=player(bar,{max:0,ms:380,unit:'takt',draw});P.stop();P.max=Math.min(L-1,48);P.set(Math.min(6,P.max))};
 /* shift register drawn as in the lecture: z^-1 chain, coefficients a_i, modulo-2 adders; the bits sit right on the wires */
 function scheme(n,r){const D=94,W=104+(n-1)*D+72,X=i=>104+i*D,Y1=56,YA=108,YX=162,on=i=>T.includes(i+1),sub=(s,i,t='')=>`${s}<tspan dy="4" font-size="11">${i}</tspan>${t?`<tspan dy="-4">${t}</tspan>`:''}`;
  const w=(d,h='',m=true)=>`<path d="${d}" class="dg-wire${h?' hot':''}"${m?` marker-end="url(#prbsar${h})"`:''}/>`,tx=(x,y,t,s='')=>`<text x="${x}" y="${y}" class="dg-txt" text-anchor="middle" ${s}>${t}</text>`,num='style="font:700 15px Inter,sans-serif"';
  const chip=(x,y,b)=>`<rect x="${x-12}" y="${y-13}" width="24" height="26" rx="6" fill="${b?'color-mix(in srgb,var(--acc) 28%,var(--bg))':'var(--bg)'}" stroke="var(--acc)" stroke-width="1.6"/>`+tx(x,y+5.5,b,num);
  const sum=new Array(n+1).fill(0);for(let i=n-1;i>=0;i--)sum[i]=sum[i+1]^(on(i)?r[i]:0);
  let q='';for(let i=0;i<n;i++){const x=X(i),last=i===n-1,h=on(i)?'h':'';
   q+=w(`M${i?X(i-1)+12:22},${Y1}H${x-64}`)+`<rect x="${x-64}" y="${Y1-20}" width="40" height="40" rx="2" class="dg-blk"/>`+tx(x-44,Y1+6,'z<tspan dy="-6" font-size="11">−1</tspan>')+w(`M${x-24},${Y1}H${x-12}`,'',false)+tx(x,Y1-26,sub('x',i+1,'(k)'));
   q+=`<g${h?'':' opacity=".38"'}>`+w(`M${x},${Y1+13}V${YA-15}`,h,false)+(last?w(`M${x},${YA+15}V${YX}H${X(i-1)+15}`,h):w(`M${x},${YA+15}V${YX-15}`,h))+`<circle cx="${x}" cy="${YA}" r="15" class="dg-blk${h?' hot':''}"/>`+tx(x,YA+5,h?1:0,num)+tx(x+27,YA+5,sub('a',i+1))+'</g>';
   if(!last){q+=`<circle cx="${x}" cy="${YX}" r="15" class="dg-blk"/><g class="dg-wire" style="stroke-width:1.4"><circle cx="${x}" cy="${YX}" r="7"/><path d="M${x-7},${YX}h14M${x},${YX-7}v14"/></g>`;
    if(i)q+=w(`M${x-15},${YX}H${X(i-1)+15}`);q+=tx(x+D/2,YX-8,sum[i+1],'style="font:600 13px Inter,sans-serif;fill:var(--mut)"')}
   q+=chip(x,Y1,r[i])}
  q+=w(`M${X(0)-15},${YX}H22V${Y1}`,'',false)+chip(22,YA,sum[0])+w(`M${X(n-1)+12},${Y1}H${W-10}`)+tx(W-30,Y1-12,'u(k)');
  const mk=(id,c)=>`<marker id="prbsar${id}" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="${id?6.6:9}" markerHeight="${id?6.6:9}" orient="auto"><path d="M0,1 L10,5 L0,9 L2.6,5 z" class="dg-arrow${c}"/></marker>`;
  return `<svg class="dg blocks" viewBox="0 0 ${W} 190" width="${W}" height="190" style="display:block;margin:0 auto;max-width:100%;min-width:${R0(W*.78)}px;height:auto" role="img" aria-label="Generátor PRBS: posuvný registr se zpětnou vazbou přes sčítačky modulo 2"><defs>${mk('','')}${mk('h',' hot')}</defs>${q}</svg>`}
 function draw(k){const n=R0(v.n),r=st[k];cells.innerHTML=scheme(n,r);
  const s=st.slice(0,k+1).map((q,i)=>[i,q[n-1]]);s.push([k+1,r[n-1]]);pl(c,{h:190,x:{label:'takt',min:0,max:P.max+1},y:{label:'výstup',min:-.25,max:1.25,ticks:[0,1]},series:[{data:s,c:1,step:true}],marks:[{x:k+.5,y:r[n-1],shape:'dot',c:2}],lines:per>1&&per<P.max?[{x:n,c:4},{x:n+per,c:4,label:'perioda'}]:[]});
  const M=2**n-1;out(`Číslo úplně vlevo vejde s dalším taktem do prvního registru.<br>Perioda ${nv(per,0,{w:2})} taktů, nejdelší možná ${nv(M,0,{w:2})}: ${vd(per===M,per===M?'správná PRBS':v.s==='0'?'generátor stojí':'zkrácená posloupnost')}`)}
 re()});

/* ================= choosing PRBS for a plant ================= */
hot('w-prbsvolba',host=>{const box=mk(host),c=mk(host),out=line(host,3);const v=S.ui.controls(box,[{id:'n',label:'počet registrů \\(n\\)',min:1,max:9,value:4,step:1,int:true},{id:'p',label:'takt [vzorků] \\(p\\)',min:1,max:12,value:1,step:1,int:true}],()=>draw());
 function draw(){const n=R0(v.n),p=R0(v.p),a=[1,-.9],b=[0,.1],rise=Math.log(9)/-Math.log(.9),N=260,u=prbs(n,N,p),y=filt(b,a,u),tm=n*p,per=(2**n-1)*p;
  pl(c,{h:270,x:{label:'k (vzorek)',min:0,max:N},y:{label:'u, y',min:-1.4,max:1.4,step:.5},series:[{data:xy(u),c:4,thin:true,step:true,label:'vstup'},{data:xy(y),...ST,c:1,label:'výstup soustavy'}],legend:true});
  if(n===1)return out(`Perioda 2<sup>1</sup> − 1 = 1 je jediný takt, vstup se proto nikdy nezmění: ${vd(null,'konstanta')}<br>Výstup se ustálí, ale zjistíš z něj jen zesílení, dynamiku ne.`);
  out(`Nejdelší pulz ${nv(tm,0,{w:3})} vzorků, doba náběhu soustavy ${S.num(rise,0)} vzorků: ${vd(tm>rise,tm>rise?'výstup se stihne ustálit':'výstup nikdy nedojede k ustálené hodnotě')}<br>Celá perioda trvá ${nv(per,0,{w:4})} vzorků, tak dlouhý musí být aspoň pokus.`)}draw()});

/* ================= least squares by hand ================= */
hot('w-rucne',host=>{const box=mk(host),c=mk(host),out=line(host,2);const N=50,r=rng(15),u=tele(N,r,.3),d=data({...S1,u,s:.12,kind:'arx',r}),J=(a,b)=>{let s=0;for(let k=1;k<N;k++)s+=(d.y[k]+a*d.y[k-1]-b*u[k-1])**2;return s},m=EST.ls(u,d.y,1,1),Jm=J(m.a[1],m.b[1]);
 const v=S.ui.controls(box,[sgl('a','parametr \\(a\\)',-1,0,-.3,2),sgl('b','parametr \\(b\\)',0,1,.9,2),{id:'m',type:'check',label:'ukázat řešení nejmenších čtverců',value:false}],()=>draw());
 function draw(){const f=(a,b)=>Array.from({length:N-1},(_,i)=>[i+1,-a*d.y[i]+b*u[i]]);const s=[{data:xy(d.y),...ST,c:4,thin:true,label:'změřený výstup'},{data:f(v.a,v.b),...ST,c:1,label:'tvoje předpověď'}];if(v.m)s.push({data:f(m.a[1],m.b[1]),...ST,c:3,dash:'dash',label:'nejmenší čtverce'});
  pl(c,{h:280,x:{label:'k (vzorek)',min:0,max:N-1},y:{label:'y',min:-5,max:5,step:2},series:s,legend:true});const j=J(v.a,v.b);
  out(`Součet čtverců chyb: tvůj ${nv(j,2,{w:6})}, nejmenší možný ${nv(Jm,2,{w:6})}. ${vd(j<1.5*Jm?true:j<6*Jm?null:false,j<1.5*Jm?'skoro minimum':j<6*Jm?'už jsi blízko':'předpověď ještě nesedí')}`)}draw()});

/* ================= projection in 3D ================= */
hot('w-projekce',host=>{const box=mk(host),out=line(host,2),p1=[1,.15,.05],p2=[.1,1,.25],Y=[.55,.5,.95],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),lc=(x,y)=>p1.map((q,i)=>x*q+y*p2[i]),t=solve([[dot(p1,p1),dot(p1,p2)],[dot(p1,p2),dot(p2,p2)]],[dot(p1,Y),dot(p2,Y)]),Yh=lc(...t),jm=Math.hypot(...Y.map((x,i)=>x-Yh[i]));
 S.view3d(box,{h:340,grid:0,axes:0,target:[.4,.4,.35],view:{az:-55,el:20,dist:2.6},controls:[sgl('a','\\(\\theta_1\\)',0,1,.95,2),sgl('b','\\(\\theta_2\\)',0,1,.1,2)],draw(g,p){const e=lc(p.a,p.b),j=Math.hypot(...Y.map((x,i)=>x-e[i]));g.poly([lc(-.15,-.15),lc(1.1,-.15),lc(1.1,1.1),lc(-.15,1.1)],{c:'c6',fill:'c6',alpha:.16});g.arrow([0,0,0],p1,{c:'c6',w:2});g.arrow([0,0,0],p2,{c:'c6',w:2});g.text(p1.map(x=>x*1.16),'sloupec 1',{c:'c6'});g.text(p2.map(x=>x*1.14),'sloupec 2',{c:'c6'});g.arrow([0,0,0],Y,{c:'ink',w:3});g.text([Y[0],Y[1],Y[2]+.06],'měření Y',{c:'ink'});g.arrow([0,0,0],e,{c:'c1',w:3});g.line(e,Y,{c:'c2',w:3});g.point(Yh,{c:'c3',size:6});
  const cs=x=>Math.abs(dot(Y.map((q,i)=>q-e[i]),x))/(j*Math.hypot(...x)),an=90-Math.asin(clamp(Math.max(cs(p1),cs(p2)),0,1))*180/PI;out(`Délka zbytku ${nv(j,3)}, nejkratší možná ${S.num(jm,3)}. Úhel zbytku ke sloupcům ${nv(an,0,{w:2})}°: ${vd(j<jm*1.01?true:null,j<jm*1.01?'kolmo, to je řešení nejmenších čtverců':'není kolmo, jde to zkrátit')}`)}})});

/* ================= cloud of estimates from repeated experiments ================= */
const MET={ls:['nejmenší čtverce',2],ivd:['pomocné proměnné, zpožděné výstupy',4],ivm:['pomocné proměnné z modelu',5],els:['rozšířené nejmenší čtverce',6],ml:['maximální věrohodnost',1],oe:['chyba výstupu (OE)',1],gls:['zobecněné nejmenší čtverce',6]};
const cloudData=(m,{N,s,kind,runs=100,d=2,sys=S1})=>{const P=[];for(let i=0;i<runs;i++){const r=rng(100+i),u=tele(N,r),D0=data({...sys,u,s,kind,r}),e=EST[m](u,D0.y,1,1,...(m==='ivd'?[d]:[]));if(e)P.push([e.a[1],e.b[1]])}return P};
const cloudPlot=(c,sets,h=330,win=[-1,-.5,.3,.8])=>{const [x0,x1,y0,y1]=win;pl(c,{h,x:{label:'odhad a',min:x0,max:x1,step:.1},y:{label:'odhad b',min:y0,max:y1,step:.1},series:sets.map(q=>({data:[[x0-5,y0-5]],c:q.c,label:q.label,tip:false})).concat([{data:[[x0-5,y0-5]],c:3,dash:true,label:'skutečnost',tip:false}]),marks:[...sets.flatMap(q=>q.P.filter(p=>p[0]>x0&&p[0]<x1&&p[1]>y0&&p[1]<y1).map(p=>({x:p[0],y:p[1],shape:'dot',c:q.c,size:3.6}))),{x:-.8,y:.5,shape:'x',c:3,size:9}],lines:[{x:-.8,c:3},{y:.5,c:3}],legend:true,tip:false})};
const stat=P=>{const a=P.map(p=>p[0]),b=P.map(p=>p[1]);return {ma:mean(a),mb:mean(b),sa:std(a),sb:std(b),bias:Math.hypot(mean(a)+.8,mean(b)-.5),spread:Math.hypot(std(a),std(b))}};
hot('w-rozptyl',host=>{const box=mk(host),c=mk(host),out=line(host,2);const v=S.ui.controls(box,[{id:'N',label:'počet vzorků \\(N\\)',min:30,max:1500,value:100,step:50,int:true},sgl('z','šum / signál',0.05,1,.4,2)],()=>draw());
 function draw(){const P=cloudData('ls',{N:R0(v.N),s:v.z,kind:'arx'}),q=stat(P);cloudPlot(c,[{P,c:1,label:'100 opakovaných pokusů'}],330);out(`Průměr odhadů: <i>a</i> = ${nv(q.ma,3,{sign:true})}, <i>b</i> = ${nv(q.mb,3,{sign:true})} (správně −0,800 a +0,500). Rozptýlení mraku ${nv(q.spread,3)}.`)}draw()});
hot('w-mrak',host=>{const box=mk(host);const v=S.ui.controls(box,[sgl('z','šum / signál',0,1,.4,2),{id:'N',label:'počet vzorků \\(N\\)',min:50,max:1500,value:200,step:50,int:true}],()=>go());
 legend(host,[[2,'100 odhadů nejmenšími čtverci'],[3,'skutečnost',1]]);
 const go=panels(host,{cols:NOPT.map(([k])=>[k]),h:270,cell(c,say,_,k){const P=cloudData('ls',{N:R0(v.N),s:v.z,kind:k}),q=stat(P),W=[-1,-.3,.3,.8],big=k!=='arx'&&v.z>0,n=NOPT.find(x=>x[0]===k)[1];
  pl(c,{h:270,title:n[0].toUpperCase()+n.slice(1),x:{label:'odhad a',min:W[0],max:W[1],step:.2},y:{label:'odhad b',min:W[2],max:W[3],step:.1},series:[],marks:[...P.filter(p=>p[0]>W[0]&&p[0]<W[1]&&p[1]>W[2]&&p[1]<W[3]).map(p=>({x:p[0],y:p[1],shape:'dot',c:2,size:3.2})),{x:-.8,y:.5,shape:'x',c:3,size:9}],lines:[{x:-.8,c:3},{y:.5,c:3}],legend:false,tip:false});
  say(`Střed vedle o ${nv(q.bias,3)} ${vd(!big,big?'vychýlený':'míří správně')}`)}})});

/* ================= model structures ================= */
const STR={arx:{n:'ARX',e:'A\\,y = B\\,u + e',g:'\\frac BA',h:'\\frac1A',w:'Šum prochází stejnou dynamikou jako vstup, třeba náhodné poruchy uvnitř procesu.',m:'nejmenší čtverce',a:'mnc'},
 armax:{n:'ARMAX',e:'A\\,y = B\\,u + C\\,e',g:'\\frac BA',h:'\\frac CA',w:'Porucha uvnitř procesu, ale s vlastní barvou.',m:'rozšířené nejmenší čtverce, maximální věrohodnost',a:'els'},
 ararx:{n:'ARARX',e:'A\\,y = B\\,u + \\frac1D\\,e',g:'\\frac BA',h:'\\frac1{A\\,D}',w:'Pomalá porucha (drift, kolísání teploty) uvnitř procesu.',m:'zobecněné nejmenší čtverce',a:'gls'},
 oe:{n:'OE',e:'y = \\frac BF\\,u + e',g:'\\frac BF',h:'1',w:'Bílý šum až na snímači. Soustava sama je čistá.',m:'chyba výstupu, pomocné proměnné',a:'oe'},
 bj:{n:'Box–Jenkins',e:'y = \\frac BF\\,u + \\frac CD\\,e',g:'\\frac BF',h:'\\frac CD',w:'Šum na výstupu s libovolnou barvou, nezávislou na soustavě.',m:'numerická optimalizace (toolbox)',a:'optimalizace'},
 fir:{n:'FIR',e:'y = B\\,u + e',g:'B',h:'1',w:'Model bez zpětné vazby. V regresoru jsou jen vstupy, šum měření proto nevadí.',m:'nejmenší čtverce (bez vychýlení)',a:'laguerre'}};
hot('w-modely',host=>{const box=mk(host),d=mk(host,'dia'),t=mk(host);d.style.marginTop=t.style.marginTop='14px';t.style.minHeight=innerWidth<620?'19em':'10em';const v=S.ui.controls(box,[{id:'s',label:'struktura modelu',value:'armax',options:Object.entries(STR).map(([k,x])=>[k,x.n])}],()=>draw());
 /* one grid for all structures: e above u, noise filter above the input block, so nothing moves when the structure changes */
 function draw(){const q=STR[v.s],X={io:40,F:190,S:340,A:470,y:590},io=(x,y,label,o)=>({x,y,t:'io',label,...o}),tf=(x,y,num,den,hot)=>({x,y,t:'tf',num,den,hot,...Z}),Z={w:76,h:56},eq=['arx','armax','ararx'].includes(v.s);
  const s={u:io(X.io,150,'u'),e:io(X.io,50,'e'),G:eq||v.s==='fir'?{x:X.F,y:150,label:'B',...Z}:tf(X.F,150,'B','F'),S:{x:X.S,y:150,t:'sum'},y:io(X.y,150,'y',{side:'right'})},E=[['u','G'],['G','S',{sign:'+'}]];
  const H={armax:{x:X.F,y:50,label:'C',hot:true,...Z},ararx:tf(X.F,50,'1','D',true),bj:tf(X.F,50,'C','D',true)}[v.s];if(H){s.H=H;E.push(['e','H'])}E.push([H?'H':'e','S',{via:[[X.S,50]],sign:'+',hot:!!H}]);
  if(eq){s.A=tf(X.A,150,'1','A');E.push(['S','A'],['A','y'])}else E.push(['S','y']);
  S.blocks(d,{w:620,h:200,nodes:s,edges:E,alt:'Struktura modelu '+q.n});
  t.innerHTML=`<div class="idea"><dl><dt>Rovnice</dt><dd>\\( ${q.e} \\)</dd><dt>Přenos vstupu</dt><dd>\\( ${q.g} \\)</dd><dt>Přenos šumu</dt><dd>\\( ${q.h} \\)</dd><dt>Kdy odpovídá</dt><dd>${q.w}</dd><dt>Metoda</dt><dd><a href="#${q.a}">${q.m}</a></dd></dl></div>`;S.typeset&&S.typeset(t)}draw()});
/* ================= recursive least squares, step by step ================= */
hot('w-rmnc',host=>{const box=mk(host),bar=mk(host),t=mk(host),a=mk(host),b=mk(host),N=60;let H=[],d,u,P;t.style.marginTop='12px';t.style.minHeight=innerWidth<620?'24.5em':'13em';
 const v=S.ui.controls(box,[sgl('z','šum / signál',0,.6,.1,2),{id:'p',label:'počáteční nejistota \\(P(0)\\)',value:'1000',options:[['1000','1000 (nevím nic)'],['1','1 (věřím startu)'],['0.05','0,05 (skoro jistota)']]}],()=>re());
 const re=()=>{const r=rng(14);u=tele(N+1,r,.3);d=data({...S1,u,s:v.z,kind:'arx',r});const q=recursive({kind:'ls',P0:+v.p});q.step(d.y[0],u[0]);H=[{th:[0,0],P:[[+v.p,0],[0,+v.p]],K:[0,0],phi:[0,0],eps:0}];for(let k=1;k<=N;k++){const old=q.th.slice();q.step(d.y[k],u[k]);H.push({old,th:q.th.slice(),P:q.P.map(r=>r.slice()),K:q.K.slice(),phi:q.phi.slice(),eps:q.eps,y:d.y[k]})}if(!P)P=player(bar,{max:N,ms:120,draw});P.stop();P.set(P.k||3)};
 function draw(k){const h=H[k],n=(x,d=3)=>nv(x,d,{sign:true,w:7}),pr=k?h.phi[0]*h.old[0]+h.phi[1]*h.old[1]:0;
  t.innerHTML=k?`<div class="idea"><dl><dt>1. Co vím</dt><dd>minulý výstup a vstup: \\( \\varphi \\) = [ ${n(h.phi[0],2)} ; ${n(h.phi[1],2)} ]</dd><dt>2. Předpověď</dt><dd>${n(pr)}, změřeno ${n(h.y)}</dd><dt>3. Chyba</dt><dd>\\( \\varepsilon \\) = ${n(h.eps)}</dd><dt>4. Zisk</dt><dd>\\( K \\) = [ ${n(h.K[0])} ; ${n(h.K[1])} ]</dd><dt>5. Oprava</dt><dd><i>a</i>: ${n(h.old[0])} → ${n(h.th[0])}, <i>b</i>: ${n(h.old[1])} → ${n(h.th[1])}</dd><dt>6. Nejistota</dt><dd>na diagonále \\( P \\): ${nv(h.P[0][0],4,{w:9})} ; ${nv(h.P[1][1],4,{w:9})}</dd></dl></div>`:'<div class="idea"><dl><dt>Start</dt><dd>Odhad je nula, nejistota velká. Klikni na „krok ▶“.</dd></dl></div>';S.typeset&&S.typeset(t);
  const s=H.slice(0,k+1),R=rng2(H.flatMap(x=>x.th).map(x=>clamp(x,-2,2)),[-1,1],0);pl(a,{h:220,x:{label:'k (vzorek)',min:0,max:N},y:{label:'odhad',...R},series:[{...ST,data:cut(s.map((x,i)=>[i,x.th[0]]),-9,9),c:1,label:'a'},{...ST,data:cut(s.map((x,i)=>[i,x.th[1]]),-9,9),c:4,label:'b'}],lines:[{y:-.8,c:1},{y:.5,c:4}],marks:[{x:k,y:h.th[0],shape:'dot',c:1},{x:k,y:h.th[1],shape:'dot',c:4}],legend:true});
  pl(b,{h:180,x:{label:'k (vzorek)',min:0,max:N},y:{label:'nejistota P',log:true,min:1e-4,max:1e3,ticks:[1e-4,1e-2,1,100]},series:[{...ST,data:s.map((x,i)=>[i,clamp(x.P[0][0],1e-4,1e3)]),c:1,label:'u parametru a'},{...ST,data:s.map((x,i)=>[i,clamp(x.P[1][1],1e-4,1e3)]),c:4,label:'u parametru b'}],legend:true})}
 re()});

/* ================= forgetting ================= */
/* four ways of forgetting on the same rare-step input, 40 noise records each; lambda drawn for the first record */
hot('w-zap',host=>{const N=1000,CH=500,SW=[60,170,250,370,460,530,650,720,840,930],X=[...new Set([...PTS(200,20),...Array.from({length:160},(_,i)=>200+5*i),N-1])],memo={},inp=mk(host);
 const ME=[['1','Nezapomíná: λ = 1'],['c','Stálé: λ = 0,95'],['v','Proměnné: skok vstupu vrátí λ na 0,95'],['e','Podle chyby: λ klesne, když chyba skočí']];
 const uOf=w=>{let c=1;return Array.from({length:N},(_,k)=>{if(SW.includes(k)&&!(w==='w'&&k>300&&k<800))c=-c;return c})},aOf=(w,k)=>w==='j'&&k>=CH?.5:.8;
 const run=(w,m,s)=>{const u=uOf(w),r=rng(s),A=[],L=[];let y=0,yo=0,l=.95,v=1,P=0,ta=0,tb=0,p=1e4,q=0,z=1e4;/* plain 2 × 2 recursion, 160 000 steps have to stay quick */
  for(let k=0;k<N;k++){yo=y;if(k)y=aOf(w,k)*y+.5*u[k-1]+.1*r.g();const f=k?-yo:0,g=k?u[k-1]:0,e=k?y-f*ta-g*tb:0;
   if(m==='1')l=1;else if(m==='v')l=k&&u[k]!==u[k-1]?.95:.99*l+.01;else if(m==='e'){l=k>30&&Math.abs(e)>4*Math.sqrt(v)?.8:.95*l+.05;if(k>5)v=.98*v+.02*Math.min(e*e,9*v)}
   if(k){const a=p*f+q*g,b=q*f+z*g,d=l+f*a+g*b;ta+=a/d*e;tb+=b/d*e;p=(p-a*a/d)/l;q=(q-a*b/d)/l;z=(z-b*b/d)/l}A.push(ta);L.push([k,l]);if(k>200)P=Math.max(P,p+z)}return {A,L,P}};
 const go=panels(host,{rows:[['j','soustava se v půlce změní'],['w','vstup na dlouho ztuhne']],cols:ME,h:350,note:3,pick:'co se stane',always:true,start:'j',cell(c,say,w,m){
  const R=memo[w+m]||(memo[w+m]=Array.from({length:40},(_,i)=>run(w,m,41+i))),B=spread(R.map(r=>[X.map(k=>r.A[k])]),0),zone=w==='w'?[{x0:370,x1:840,c:4}]:[],ln=w==='j'?[{x:CH,c:2}]:[];
  if(!c._a){c._a=mk(c);c._b=mk(c)}
  const u=uOf(w);if(inp._w!==w){inp._w=w;pl(inp,{h:125,x:{min:0,max:N,step:100},y:{label:'vstup u',min:-1.4,max:2.6,ticks:[-1,1]},series:[{...ST,data:xy(u),c:4}],areas:zone,lines:w==='j'?[{x:CH,c:2,label:'soustava se změní'}]:[],tip:false})}
  pl(c._a,{title:ME.find(q=>q[0]===m)[1],h:215,x:{min:0,max:N,step:250},y:{label:'odhad a',min:-1.05,max:-.35,step:.1},series:[{...ST,data:[[0,-.8],[CH,-aOf(w,CH)],[N,-aOf(w,N)]],...TRUE,label:undefined},{data:X.map((k,i)=>[k,B[i].mid]),c:1}],areas:[...zone,...bandOf(X,B,1,[-1.05,-.35])],lines:ln,tip:false});
  pl(c._b,{h:105,x:{label:'k (vzorek)',min:0,max:N,step:250},y:{label:'λ',min:.78,max:1.02,ticks:[.8,.9,1]},series:[{data:R[0].L,c:6}],areas:zone,lines:ln,tip:false});
  const wd=(a,b)=>{let s=0,n=0;X.forEach((k,i)=>{if(k>=a&&k<b){s+=B[i].hi-B[i].lo;n++}});return s/n/2};
  if(w==='j'){let t=0;X.forEach((k,i)=>{if(k>=CH&&Math.abs(B[i].mid+.5)>.1)t=k-CH});const ok=t<450;say(`V klidu kolísá o ± ${nv(wd(250,CH),3,{w:5})}.<br>${ok?`Změnu dožene za ${nv(t,0,{w:3})} vzorků.`:vd(false,'změnu nezachytí')}`)}
  else{const P=R.map(r=>r.P).sort((a,b)=>a-b)[20];say(`Bez pohybu kolísá o ± ${nv(wd(500,840),3,{w:5})}.<br>Nejistota <b>P</b> naroste nejvýš na ${nv(P,2,{w:5})}.`)}}});host.insertBefore(inp.nextSibling,inp)});

/* ================= finite word length: P against U D Uᵀ ================= */
hot('w-odm',host=>{const box=mk(host),a=mk(host),b=mk(host),out=line(host,3),N=200;const v=S.ui.controls(box,[{id:'b',label:'bity mantisy',min:8,max:24,value:12,step:1,int:true},{id:'l',label:'zapomínání \\(\\lambda\\)',value:'0.98',options:[['1','1 (nezapomíná)'],['0.98','0,98']]}],()=>draw());
 function draw(){const sy={a:[1,-1.8,.82],b:[0,.012,.008]},r=rng(3),u=prbs(7,N,4),d=data({...sy,u,s:.02,kind:'arx',r}),X=[false,true].map(ud=>{const q=rounded(2,2,+v.l,1e4,R0(v.b),ud),A=[],E=[];let neg=0;for(let k=2;k<N;k++){q.step(row(d.y,u,k,2,2),d.y[k]);A.push([k,q.th[0]]);const e=eigs(q.P)[0];E.push([k,e]);if(e<=0&&!neg)neg=k}return {A,E,neg}});
  pl(a,{h:220,x:{label:'k (vzorek)',min:0,max:N},y:{label:'odhad a₁',min:-3.2,max:.4,step:.8},series:[{...ST,data:cut(X[0].A,-5,5),c:2,label:'přímý výpočet P'},{...ST,data:cut(X[1].A,-5,5),c:1,label:'rozklad UD'},{data:[[0,-1.8],[N,-1.8]],...TRUE,label:'skutečnost'}],legend:true});
  const ps=x=>x>0?clamp(Math.log10(x)+4,0,8):x<0?-clamp(Math.log10(-x)+4,0,8):0;pl(b,{h:190,x:{label:'k (vzorek)',min:0,max:N},y:{label:'min. vlastní číslo P',min:-8,max:8,ticks:[-6,0,6],fmt:x=>Math.abs(x)<.5?'0':x>5?'+100':x<-5?'−100':''},series:[{...ST,data:X[0].E.map(([k,e])=>[k,ps(e)]),c:2,label:'přímý výpočet P'},{...ST,data:X[1].E.map(([k,e])=>[k,ps(e)]),c:1,label:'rozklad UD'}],lines:[{y:0,c:0}],tip:false,legend:false});
  out(`Přímý výpočet: ${vd(!X[0].neg,X[0].neg?'nejistota vyšla záporná, to nedává smysl':'matice P zůstala v pořádku')}<br>Rozklad UD: ${vd(!X[1].neg,X[1].neg?'nejistota vyšla záporná':'matice P zůstala v pořádku')}`)}draw()});

/* ================= instrumental variables ================= */
/* equation error of the demo system y(k)=0.8y(k−1)+0.5u(k−1)+ν(k) for each kind of noise */
const NU={arx:['\\nu(k)=e(k)','jen dnešní šum, stačí i obyčejné nejmenší čtverce'],oe:['\\nu(k)=e(k)-0{,}8\\,e(k-1)','dnešní a včerejší šum, stačí \\(d=1\\)'],armax:['\\nu(k)=e(k)+0{,}8\\,e(k-1)','dnešní a včerejší šum, stačí \\(d=1\\)'],ararx:['\\nu(k)=0{,}85\\,\\nu(k-1)+e(k)','všechny staré šumy, žádné \\(d\\) nestačí úplně']};
/* exact correlations of the instrument y(k−1−d) with the equation error ν(k) and with the regressor y(k−1), from impulse responses */
const ivCor=(kind,s,D)=>{const n=400,imp=Array.from({length:n},(_,k)=>k?0:1),ac=(f,g,m)=>{let q=0;for(let i=0;i+m<n;i++)q+=f[i]*g[i+m];return q},x=filt(S1.b,conv(S1.a,[1,-.3]),imp),[nb,na]=NOISE[kind][1](S1.a),h=filt(nb,na,imp),nu=filt(S1.a,[1],h),Vx=ac(x,x,0),g=s*s*Vx/ac(h,h,0),Vy=Vx*(1+s*s),Vn=g*ac(nu,nu,0);
 return Array.from({length:D+1},(_,d)=>({d,e:g*ac(h,nu,d+1)/Math.sqrt(Vy*Vn),r:(ac(x,x,d)+g*ac(h,h,d))/Vy}))};
hot('w-iv',host=>{const box=mk(host),eq=line(host,2),cor=mk(host),say=line(host,2),c=mk(host),out=line(host,4);keep(host.children[1],80);const v=S.ui.controls(box,[{id:'k',label:'odkud je šum',value:'oe',options:NOPT},sgl('z','šum / signál',.05,1.5,.6,2),{id:'d',label:'zpoždění výstupů \\(d\\)',min:1,max:12,value:1,step:1,int:true},{id:'N',label:'počet vzorků \\(N\\)',min:100,max:1500,value:400,step:100,int:true}],()=>draw());
 function draw(){const d=R0(v.d),o={N:R0(v.N),s:v.z,kind:v.k,d,runs:70},L=cloudData('ls',o),V=cloudData('ivd',o),M=cloudData('ivm',o),C=ivCor(v.k,v.z,12),e=Math.abs(C[d].e/C[d].r); /* what matters is the ratio of both correlations */
  eq(`Chyba rovnice: \\(${NU[v.k][0]}\\)<br>Obsahuje ${NU[v.k][1]}.`);
  const stem=(q,o,c,label)=>C.map((p,i)=>({data:[[p.d+o,0],[p.d+o,p[q]]],c,tip:false,...(i?{}:{label})}));
  pl(cor,{h:230,x:{label:'zpoždění d (0 = nejmenší čtverce)',min:-.6,max:12.6,ticks:C.map(p=>p.d)},y:{label:'korelace',min:-.6,max:1.05,ticks:[-.5,0,.5,1]},series:[...stem('r',-.13,1,'s regresorem (má být velká)'),...stem('e',.13,2,'s chybou rovnice (má být 0)')],marks:C.flatMap(p=>[{x:p.d-.13,y:p.r,shape:'dot',c:1},{x:p.d+.13,y:p.e,shape:'dot',c:2}]),areas:[{x0:d-.45,x1:d+.45,c:4}],legend:true,tip:false});
  say(`Pro <i>d</i> = ${nv(d,0,{w:2})} je korelace \\(y(k-1-d)\\) s chybou rovnice ${nv(C[d].e,2,{sign:true,w:5})}: ${vd(e<1e-6?true:e<.05?null:false,e<1e-6?'nekorelované, zpoždění stačí':e<.05?'slabě korelované, malé vychýlení':'korelované, odhad se vychýlí')}`);
  cloudPlot(c,[{P:L,c:2,label:'nejmenší čtverce'},{P:V,c:4,label:'zpožděné výstupy'},{P:M,c:1,label:'pomocný model'}],340,[-1.1,-.1,.2,.8]);const f=P=>{const q=stat(P);return `posun ${nv(q.bias,3,{w:6})}, rozptýlení ${nv(q.spread,3,{w:6})}`};
  out(`Nejmenší čtverce: ${f(L)}<br>Zpožděné výstupy: ${f(V)}<br>Pomocný model: ${f(M)}`)}draw()});

/* ================= repeated refinement of the auxiliary model ================= */
hot('w-ivit',host=>{const box=mk(host),c=mk(host),out=line(host,3);const v=S.ui.controls(box,[{id:'k',label:'odkud je šum',value:'oe',options:NOPT},sgl('z','šum / signál',.05,.6,.4,2),{id:'N',label:'počet vzorků \\(N\\)',min:200,max:1500,value:300,step:100,int:true}],()=>draw());
 function draw(){const RUNS=40,IT=6,K=40,h0=stepR(S2,K),nh=Math.hypot(...h0),A=Array.from({length:IT+1},()=>[]),B=A.map(()=>[]);for(let i=0;i<RUNS;i++){const r=rng(500+i),u=tele(R0(v.N),r,.25),d=data({...S2,u,s:v.z,kind:v.k,r}),e=m=>{const h=m&&stepR(m,K),x=h?100*Math.hypot(...h.map((q,j)=>q-h0[j]))/nh:300;return x<300?x:300};for(let q=0;q<=IT;q++){A[q].push(e(EST.ivm(u,d.y,2,2,q)));B[q].push(e(EST.ivf(u,d.y,2,2,q)))}}
  const md=X=>X.map((x,q)=>{const s=x.slice().sort((a,b)=>a-b);return [q,(s[RUNS/2-1]+s[RUNS/2])/2]}),a=md(A),b=md(B);
  pl(c,{h:250,x:{label:'kolo (0 = nejmenší čtverce)',min:-.2,max:IT+.2,ticks:[0,1,2,3,4,5,6]},y:{label:'typická chyba [%]',log:true,min:.2,max:50,ticks:[.2,.5,1,2,5,10,20,50],fmt:x=>String(+x.toPrecision(3)).replace('.',',')},series:[{data:a,c:1,label:'pomocný model'},{data:b,c:4,label:'pomocný model a filtr'}],marks:[...a.map(p=>({x:p[0],y:p[1],shape:'dot',c:1})),...b.map(p=>({x:p[0],y:p[1],shape:'dot',c:4}))],legend:true});
  const n=x=>nv(x,1,{w:5});out(`Typická chyba odezvy na skok: nejmenší čtverce ${n(a[0][1])} %, po 1. kole ${n(a[1][1])} %, po 3. kole ${n(a[3][1])} %, po 6. kole ${n(a[6][1])} %. S filtrem po 6. kole ${n(b[6][1])} %.`)}draw()});

/* ================= recursive instrumental variables ================= */
hot('w-rekurze',host=>{const box=mk(host),N=600,X=PTS(N);const v=S.ui.controls(box,[{id:'k',label:'odkud je šum',value:'oe',options:NOPT},sgl('z','šum / signál',0,1.5,.6,2),{id:'s',label:'rozběh nejmenšími čtverci [vzorků]',min:0,max:100,value:20,step:5,int:true}],()=>go());
 legend(host,[[1,'typický odhad <i>a</i>, pás: 80 % ze 40 pokusů'],[3,'skutečnost −0,8',1]]);
 const go=panels(host,{cols:['ls','ivd','ivm'].map(k=>[k]),h:240,cell(c,say,_,m){const R=[];for(let i=0;i<40;i++){const r=rng(41+i),u=tele(N,r),d=data({...S1,u,s:v.z,kind:v.k,r}),q=recursive({kind:m,d:1,start:R0(v.s)}),A=[];for(let k=0;k<N;k++){q.step(d.y[k],u[k]);A.push(q.th[0])}R.push([X.map(k=>A[k])])}
  const q=spread(R,0),e=q[q.length-1],W=[-1.4,.2];pl(c,{h:240,title:{ls:'Nejmenší čtverce',ivd:'Zpožděné výstupy',ivm:'Pomocný model'}[m],x:{label:'k (vzorek)',min:0,max:N,step:200},y:{label:'odhad a',min:-1.4,max:.2,step:.4},areas:bandOf(X,q,1,W),series:[{data:midOf(X,q),c:1}],lines:[{y:-.8,c:3}],legend:false});
  say(`Na konci <i>a</i> = ${nv(e.mid,2,{sign:true})} ± ${nv((e.hi-e.lo)/2,2,{w:4})}`)}})});

/* ================= whitening: parameters of the noise model ================= */
hot('w-vyb',host=>{const N=1500,X=PTS(N),ME=[['els','Rozšířené nejmenší čtverce'],['ml','Maximální věrohodnost'],['oe','Chyba výstupu'],['gls','Zobecněné nejmenší čtverce']],TN={arx:[0,0],oe:[-.8,null],armax:[.8,null],ararx:[null,-.85]},W=[-1.2,1.2],memo={};
 legend(host,[[1,'<i>a</i>'],[4,'<i>b</i>'],[6,'parametr šumu'],[3,'správné hodnoty',1]]);
 panels(host,{rows:NOPT,cols:ME,h:250,pick:'odkud je šum',always:true,start:'oe',cell(c,say,k,m){const nc=m==='oe'?0:1,R=memo[k+m]||(memo[k+m]=[]);for(let i=R.length;i<40;i++){const r=rng(71+i),u=tele(N,r),d=data({...S1,u,s:.6,kind:k,r}),q=recursive({kind:m,nc,start:24}),T=[[],[],[]];let p=0;for(let j=0;j<N;j++){q.step(d.y[j],u[j]);if(j===X[p]){q.th.forEach((x,n)=>T[n].push(x));p++}}R.push(T.slice(0,2+nc))}
  const Q=R[0].map((_,j)=>spread(R,j)),ct=nc?TN[k][m==='gls'?1:0]:null,e=Q[0][Q[0].length-1],ok=e.lo<=-.8&&e.hi>=-.8;
  pl(c,{h:250,left:40,title:ME.find(x=>x[0]===m)[1],x:{label:'k (vzorek)',min:0,max:N,step:500},y:{label:'',min:-1.2,max:1.2,step:.4},areas:Q.flatMap((q,j)=>bandOf(X,q,[1,4,6][j],W)),series:Q.map((q,j)=>({data:midOf(X,q),c:[1,4,6][j]})),lines:[{y:-.8,c:3},{y:.5,c:3},...(ct==null?[]:[{y:ct,c:3}])],legend:false,tip:false});
  say(`<i>a</i> = ${S.num(e.mid,2,{sign:true})} ± ${S.num((e.hi-e.lo)/2,2)} ${vd(ok,ok?'sedí':`vedle o ${S.num(100*Math.abs(e.mid+.8)/.8,0)} %`)}`)}})});

/* ================= whiteness test ================= */
hot('w-bel',host=>{const N=600,b=1.8/Math.sqrt(N),M=20,ME=[['els','Rozšířené nejmenší čtverce: šum odhadují'],['gls','Zobecněné nejmenší čtverce: šum odhadují'],['ls','Nejmenší čtverce: čekají bílý šum v rovnici'],['oe','Chyba výstupu: čeká bílý šum na snímači'],['ivm','Pomocný model: šum neřeší vůbec']],
 /* noises for which a, b come out right (property of the method, not of this one record) */
 GOOD={els:['arx','oe','armax'],gls:['arx','ararx'],ls:['arx'],oe:['arx','oe','armax','ararx'],ivm:['arx','oe','armax','ararx']};
 legend(host,[[1,'autokorelace chyby predikce'],[2,'hodnota mimo mez'],[3,'mez pro bílý šum']]);
 panels(host,{rows:ME,cols:NOPT,h:165,note:2,pick:'metoda',cell(c,say,m,k,last){const r=rng(55),u=tele(2*N,r),d=data({...S1,u,s:.4,kind:k,r}),t=EST[m](u.slice(0,N),d.y.slice(0,N),1,1),e=resid(t,u.slice(N),d.y.slice(N),m==='oe'?'oe':''),me=mean(e),R=q=>{let s=0;for(let k=q;k<N;k++)s+=(e[k]-me)*(e[k-q]-me);return s},r0=R(0),A=Array.from({length:M+1},(_,q)=>[q,R(q)/r0]),bad=A.slice(1).filter(p=>Math.abs(p[1])>b).length,far=A.slice(1).some(p=>Math.abs(p[1])>2*b),no=far||bad>4;
  pl(c,{h:165,left:40,title:'Šum: '+NOPT.find(x=>x[0]===k)[1],x:{label:last?'posun i (vzorek)':'',min:0,max:M+.5,step:5},y:{label:'',min:-.6,max:1.05,step:.4,ticks:[-.5,0,.5,1]},series:A.map(p=>({data:[[p[0],0],p],c:p[0]&&Math.abs(p[1])>b?2:1,tip:false})),areas:[1,2].map(()=>({y0:-b,y1:b,c:3})),legend:false,tip:false});
  const g=GOOD[m].includes(k);say(`chyba predikce ${vd(no?null:bad<=2?true:null,no?'není bílá':bad<=2?'bílá':'hraniční')}<br>odhad <i>a</i>, <i>b</i> ${vd(g,g?'sedí':'vychýlený')}`)}})});

/* ================= choice of the order ================= */
hot('w-rad',host=>{const box=mk(host),a=mk(host),b=mk(host),out=line(host,2);keep(host.children[1],282);const v=S.ui.controls(box,[{id:'n',label:'řád modelu \\(n\\)',min:1,max:12,value:2,step:1,int:true},sgl('z','šum / signál',.02,.6,.25,2),{id:'N',label:'počet vzorků na odhad',min:40,max:600,value:70,step:20,int:true}],()=>draw());
 function draw(){const N=R0(v.N),r=rng(29),u=tele(N+500,r,.3),sy={a:[1,-1.5,.7],b:[0,.12,.08]},d=data({...sy,u,s:v.z,kind:'arx',r}),ut=u.slice(0,N),yt=d.y.slice(0,N),uv=u.slice(N),yv=d.y.slice(N),J=[],V=[];let sel=null;
  for(let n=1;n<=12;n++){const m=EST.ls(ut,yt,n,n);const f=(u,y)=>{const e=resid(m,u,y,'').slice(12);return Math.sqrt(mean(e.map(x=>x*x)))};J.push([n,f(ut,yt)]);V.push([n,f(uv,yv)]);if(n===R0(v.n))sel=m}
  const A=[...J,...V].map(p=>p[1]).filter(x=>x>0&&x<9),G=[.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10],y0=G.filter(q=>q<=Math.min(...A)*.97).pop()||.001,y1=G.find(q=>q>=Math.max(...A)*1.05)||10;pl(a,{h:230,x:{label:'řád modelu',min:.5,max:12.5,ticks:[1,2,3,4,5,6,7,8,9,10,11,12]},y:{label:'chyba predikce (log)',name:'chyba predikce',log:true,min:y0,max:y1,ticks:G.filter(q=>q>=y0&&q<=y1),fmt:x=>G.includes(x)?String(x).replace('.',','):S.num(x,3)},series:[{data:J,c:4,label:'na datech pro odhad'},{data:V,c:1,label:'na jiných datech'}],marks:[...J.map(p=>({x:p[0],y:p[1],shape:'dot',c:4})),...V.map(p=>({x:p[0],y:p[1],shape:'dot',c:1}))],lines:[{x:R0(v.n),c:2,label:'zvolený řád'}],legend:true});
  const K=50,t=stepR(sy,K),e=stepR(sel,K);pl(b,{h:210,x:{label:'k (vzorek)',min:0,max:K},y:{label:'odezva na skok',min:-1,max:2.5,step:.5},series:[{...ST,data:xy(t),...TRUE,label:'skutečnost (2. řád)'},{...ST,data:cut(xy(e),-1,3),c:1,label:'model zvoleného řádu'}],legend:true});
  let bi=0;V.forEach((p,i)=>{if(p[1]<V[bi][1])bi=i});out(`Na datech pro odhad chyba s řádem jen klesá. Na jiných datech je nejmenší pro řád ${nv(V[bi][0],0,{w:2})}. Zvolený řád má chybu ${nv(J[R0(v.n)-1][1],3)} a na jiných datech ${nv(V[R0(v.n)-1][1],3,{w:6})}.`)}draw()});

/* ================= one-step prediction against simulation ================= */
hot('w-volny',host=>{const box=mk(host);const v=S.ui.controls(box,[sgl('z','šum snímače / signál',0,.1,.05,3)],()=>go());
 legend(host,[[4,'měření'],[1,'model']]);
 const go=panels(host,{rows:[['p','Předpověď o jeden krok'],['s','Simulace jen ze vstupu']],cols:[['ls',MET.ls[0]],['oe',MET.oe[0]]],h:205,cell(c,say,w,meth,last){const N=400,r=rng(4),u=tele(2*N,r,.05),d=data({a:[1,-1.8,.82],b:[0,.012,.008],u,s:v.z,kind:'oe',r}),m=EST[meth](u.slice(0,N),d.y.slice(0,N),2,2),uv=u.slice(N),yv=d.y.slice(N),z=w==='p'?yv.map((_,k)=>{let s=0;for(let i=1;i<=2;i++)s+=-m.a[i]*at(yv,k-i)+m.b[i]*at(uv,k-i);return s}):filt(m.b,tame(m.a),uv),K=120,R=rng2(yv.slice(40,40+K),[-2.5,2.5],0);
  pl(c,{h:205,title:'Model: '+MET[meth][0],x:{label:last?'k (vzorek)':'',min:0,max:K},y:{label:'y',...R},series:[{...ST,data:xy(yv.slice(40,40+K)),c:4,thin:true,label:'měření'},{...ST,data:xy(z.slice(40,40+K)),c:1,label:'model'}],legend:false});
  say(`Chyba ${nv(100*std(z.map((x,k)=>x-yv[k]).slice(20))/std(yv),0,{w:3})} % rozkmitu signálu`)}})});

/* ================= one complete hand calculation, also with a sensor dropout ================= */
hot('w-ruc',host=>{const box=mk(host),bar=mk(host),two=mk(host),L0=mk(two),t1=mk(L0,'scroll'),t2=mk(L0,'scroll'),info=mk(two),out=line(info),nar=innerWidth<620;two.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:4px 28px;margin-top:10px';info.style.minHeight=nar?'300px':'0';L0.style.minHeight=nar?'398px':'445px';t2.style.marginTop='14px';
 const SET={1:{u:[2,2,0,2,1,0,2,0],y:[0,1.9,2.9,1.4,2.7,2.3,1.1,2.6],a:-.5,b:1},2:{u:[2,2,1,1,1,2,0,0],y:[0,2,3.2,2.9,2.5,2.7,3.5,2.1],a:-.6,b:1},3:{u:[1,2,1,1,2,2,0,0],y:[0,1.4,3.5,2.9,2.9,4.2,4.7,1.8],a:-.4,b:1.5}};
 const fx=(x,d=1)=>((+x.toFixed(d))||0).toFixed(d).replace('.',',').replace('-','−'),tx=(x,d=2)=>((+x.toFixed(d))||0).toFixed(d).replace('.','{,}');
 const mat=(A,d=2)=>`\\left[\\begin{array}{${'r'.repeat(A[0].length)}}${A.map(r=>r.map(x=>tx(x,d)).join('&')).join('\\\\')}\\end{array}\\right]`;
 let st=[],P,cur;const v=S.ui.controls(box,[{id:'m',label:'metoda',value:'ls',options:[['ls','nejmenší čtverce'],['ivd','zpožděné výstupy, d = 1'],['ivm','pomocný model']]},{id:'x',label:'výpadek snímače',value:'3',options:[['0','žádný'],['3','chybí y(3)'],['4','chybí y(4)']]},{id:'s',label:'zadání',value:'1',options:[['1','1'],['2','2'],['3','3']]}],()=>re());
 const CSS='padding:5px 4px;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums',red='color:var(--c2);font-weight:700';
 function re(){const D=SET[v.s],X=+v.x,m=v.m,y=D.y,u=D.u,ks=lin(m==='ivd'?2:1,7,m==='ivd'?6:7).map(R0),bad=k=>X&&(k===X||k-1===X||(m==='ivd'&&k-2===X)),use=ks.filter(k=>!bad(k)),F=k=>[-y[k-1],u[k-1]];
  const sol=(Z)=>normal(use.map(Z),use.map(F),use.map(k=>y[k])),L=sol(F),ym=[0];for(let k=1;k<8;k++)ym.push(-L.x[0]*ym[k-1]+L.x[1]*u[k-1]);
  const Z=m==='ls'?F:m==='ivd'?k=>[-y[k-2],u[k-1]]:k=>[-ym[k-1],u[k-1]],Q=sol(Z),z=m==='ls'?'\\Phi':'Z',dz=m==='ivm'?2:1;
  const sum=use.map(k=>{const p=[Z(k)[0],F(k)[0]].map((q,i)=>{const s=fx(q,i?1:dz);return q<0?`(${s})`:s});return p.join('·')}).join(' + ');
  const cell=(k,h)=>h===k?'v rovnici '+k+' jako Y':h===k-1?`v rovnici ${k} ve Φ`:`v rovnici ${k} v Z`;
  const prod=(z,A,b)=>`\\[ ${z}^{\\mathsf T}\\Phi=${mat(A)}${nar?' \\]\\[ ':',\\quad '}${z}^{\\mathsf T}Y=${mat(b.map(q=>[q]))} \\]`,inv=(A,b,x,t)=>{const d=A[0][0]*A[1][1]-A[0][1]*A[1][0];return `\\[ ${t}=\\frac{1}{${tx(d)}}${mat([[A[1][1],-A[0][1]],[-A[1][0],A[0][0]]])}${mat(b.map(q=>[q]))} \\]\\[ ${t}=${mat(x.map(q=>[q]))} \\]`};
  st=[[0,`<b>Zadání.</b> Hledá se model \\( y(k)=-a\\,y(k-1)+b\\,u(k-1) \\).${X?` Červený křížek je vzorek, ve kterém vypadl snímač.`:''}<br>Metody dají na osmi vzorcích skoro stejné číslo. Tady jde o postup, ne o přesnost.`],
   [1,`<b>Sepiš všechny rovnice, i ty vadné.</b> Vlevo je změřený výstup. Ve Φ je předchozí výstup s opačným znaménkem a předchozí vstup.<br>${m==='ivd'?'Začíná se od <i>k</i> = 2, protože <i>Z</i> potřebuje výstup o dva vzorky zpátky.':'Začíná se od <i>k</i> = 1, protože <i>k</i> = 0 nemá předchozí vzorek.'}${m==='ivd'?' První sloupec <i>Z</i> je první sloupec Φ posunutý o řádek.':m==='ivm'?' Sloupce <i>Z</i> zatím neznáš.':''}`],
   [2,X?`<b>Vyškrtni rovnice s výpadkem.</b> Chybějící <i>y</i>(${X}) je ${ks.filter(bad).map(k=>cell(k,X)).join(', ')}.<br>Zbylo ${use.length} rovnic z ${ks.length}. Řádky na sebe nemusí navazovat, nic se nedoplňuje ani neodhaduje.`:`<b>Vyškrtni rovnice s výpadkem.</b> Nic nechybí, zůstávají všechny rovnice (${use.length}). Zkus nahoře výpadek přidat.`]];
  if(m==='ivm')st.push([2,`<b>Najdi pomocný model.</b> Ze zbylých rovnic spočítej obyčejné nejmenší čtverce:${inv(L.A,L.b,L.x,'\\theta_m')}`],[3,`<b>Odsimuluj ho.</b> \\( y_m(k)=${tx(-L.x[0])}\\,y_m(k-1)+${tx(L.x[1])}\\,u(k-1) \\), začíná se z nuly.<br>Do modelu jde jen vstup. Ten je celý, takže \\( y_m \\) nemá mezeru ani v místě výpadku.`],[4,`<b>Doplň Z.</b> Místo změřeného výstupu je v ní výstup pomocného modelu, znaménko zůstává opačné. Sloupec se vstupem je stejný jako ve Φ.<br>Rovnice se škrtají stejné, <i>Z</i> žádnou další nezkazila.`]);
  const e=m==='ivm'?4:2,kc=use[use.length-1],yh=-Q.x[0]*y[kc-1]+Q.x[1]*u[kc-1];
  st.push([e,`<b>Vynásob matice.</b> Prvek vlevo nahoře je součet přes zbylé řádky, první sloupec ${m==='ls'?'Φ':'<i>Z</i>'} krát první sloupec Φ:<br>${sum} = <b>${fx(Q.A[0][0],2)}</b>${prod(z,Q.A,Q.b)}`],
   [e,`<b>Vyřeš soustavu.</b> Matici 2 × 2 obrátíš prohozením prvků na diagonále, změnou znamének mimo ni a vydělením determinantem:${inv(Q.A,Q.b,Q.x,'\\hat\\theta')}`],
   [e,`<b>Zapiš model a zkontroluj ho.</b> \\( a=${tx(Q.x[0])},\\ b=${tx(Q.x[1])} \\), tedy \\( y(k)=${tx(-Q.x[0])}\\,y(k-1)+${tx(Q.x[1])}\\,u(k-1) \\).<br>Pro <i>k</i> = ${kc} předpoví ${fx(yh,2)}, změřeno bylo ${fx(y[kc],1)}.<br>Data vznikla z modelu <i>a</i> = ${fx(D.a,1)}, <i>b</i> = ${fx(D.b,1)} a malého šumu. Kdyby <i>a</i> vyšlo kladné, nejspíš chybí minus ve Φ.`]);
  const T=(rows,h)=>`<table style="width:auto;margin:0">${h}<tbody>${rows}</tbody></table>`;
  const show=k=>{const [lv,txt]=st[k],YM=lv>=3,ZZ=m==='ivd'?lv>=1:lv>=4;
   t1.innerHTML=T([['k',i=>i],['u(k)',i=>u[i]],['y(k)',i=>i===X&&X?`<b style="${red}">×</b>`:fx(y[i])],...(m==='ivm'?[['y<sub>m</sub>(k)',i=>YM?fx(ym[i],2):'·']]:[])].map(([h,f],r)=>`<tr><th style="${CSS};text-align:left">${h}</th>${D.y.map((_,i)=>`<td style="${CSS};min-width:${innerWidth<620?31:44}px${r?'':';color:var(--mut)'}">${f(i)}</td>`).join('')}</tr>`).join(''),'');
   const CUT=';color:var(--mut);opacity:.6;text-decoration:line-through;text-decoration-color:var(--c2)';let cu=false;const c=(x,o,b)=>`<td style="${CSS};min-width:${innerWidth<620?46:56}px${b?';'+red:cu?CUT:''}">${o?x:'·'}</td>`;
   t2.innerHTML=T([1,2,3,4,5,6,7].map(k=>{const on=ks.includes(k),o=lv>=1&&on,cut=lv>=2&&on&&bad(k),q=(i,x)=>i===X&&X?'×':x;cu=cut;return `<tr><td style="${CSS};color:var(--mut)">${k}</td>${c(q(k,fx(y[k])),o,o&&k===X)}${c(q(k-1,fx(-y[k-1])),o,o&&k-1===X)}${c(u[k-1],o)}${m==='ls'?'':c(m==='ivd'?(k>1?q(k-2,fx(-y[k-2])):'·'):fx(-ym[k-1],2),o&&ZZ,o&&m==='ivd'&&k-2===X)+c(u[k-1],o&&ZZ)}</tr>`}).join(''),`<thead><tr><th style="${CSS}">k</th><th style="${CSS}">Y</th><th style="${CSS}" colspan="2">Φ</th>${m==='ls'?'':`<th style="${CSS}" colspan="2">Z</th>`}</tr></thead>`);
   out(txt)};
  cur=show;if(!P)P=player(bar,{max:0,play:false,draw:k=>cur(k)});P.stop();P.max=st.length-1;P.set(0)}
 re()});
/* ================= sampling period ================= */
/* two time constants 1 s and 0.3 s behind a zero-order hold */
const hc=t=>1-(1*Math.exp(-t)-.3*Math.exp(-t/.3))/.7;
const disc=Ts=>{const p=Math.exp(-Ts),q=Math.exp(-Ts/.3),a1=-(p+q),a2=p*q,y1=hc(Ts),y2=hc(2*Ts);return {a:[1,a1,a2],b:[0,y1,y2+a1*y1-y1]}};
hot('w-vzork',host=>{const box=mk(host),a=mk(host),out=line(host,3);const v=S.ui.controls(box,[{id:'T',label:'perioda vzorkování',min:.03,max:2.5,value:.25,step:.05,unit:'s',digits:2},{id:'z',label:'šum snímače',min:0,max:.1,value:.02,step:.01,digits:3}],()=>draw());
 function draw(){const Ts=v.T,m=disc(Ts),N=clamp(R0(60/Ts),24,2000),hold=Math.max(1,R0(.8/Ts)),E=8,X=[],t1=[],t2=[];let bad=0;for(let i=0;i<12;i++){const r=rng(200+i);let c=1;const u=[];for(let k=0;k<N;k++){if(k%hold===0&&r.u()<.5)c=-c;u.push(c)}const y=filt(m.b,m.a,u).map(x=>x+v.z*r.g()),e=EST.ls(u,y,2,2);if(!e)continue;X.push(stepR(e,Math.ceil(E/Ts)+2));const q=e.a[1]**2-4*e.a[2],z1=(-e.a[1]+Math.sqrt(Math.max(q,0)))/2,z2=(-e.a[1]-Math.sqrt(Math.max(q,0)))/2;if(q<0||z2<=0||z1>=1)bad++;else{t1.push(-Ts/Math.log(z1));t2.push(-Ts/Math.log(z2))}}const med=x=>x.length?x.sort((a,b)=>a-b)[x.length>>1]:NaN
  pl(a,{h:290,x:{label:'t [s]',min:0,max:E},y:{label:'odezva na skok',min:-.2,max:1.4,step:.2},series:[...X.map((h,i)=>({...ST,data:cut(xy(h,0,Ts),-1,2),c:1,thin:true,label:i?undefined:'12 opakovaných odhadů',tip:false})),{data:lin(0,E,120).map(t=>[t,hc(t)]),...TRUE,label:'skutečnost'}],legend:true});
  const p1=Math.exp(-Ts),p2=Math.exp(-Ts/.3);out(`Póly v rovině z: ${nv(p1,3)} a ${nv(p2,3)}. Během doby náběhu (2,4 s) se změří ${nv(2.4/Ts,0,{w:2})} vzorků, za celý pokus ${nv(N,0,{w:4})}. <br>Časové konstanty z odhadu: ${t1.length?nv(med(t1),2,{w:5}):'<b class="nv" style="min-width:5ch">    –</b>'} s a ${t2.length?nv(med(t2),2,{w:5}):'<b class="nv" style="min-width:5ch">    –</b>'} s (správně 1,00 s a 0,30 s). Vůbec je nejde spočítat v ${nv(bad,0,{w:2})} z 12 pokusů.`)}draw()});

/* ================= DC component ================= */
hot('w-dc',host=>{const box=mk(host),c=mk(host),out=line(host,3);const v=S.ui.controls(box,[{id:'o',label:'posun výstupu',min:0,max:8,value:3,step:.5,digits:1},sgl('z','šum / signál',0,.4,.1,2)],()=>draw());
 function draw(){const N=400,K=30,r=rng(61),u=tele(N,r,.25),d=data({...S1,u,s:v.z,kind:'arx',r}),y=d.y.map(x=>x+v.o),um=mean(u),ym=mean(y),df=x=>x.slice(1).map((q,k)=>q-x[k]),F=[],Y=[];for(let k=1;k<N;k++){F.push([-y[k-1],u[k-1],1]);Y.push(y[k])}const t=lsq(F,Y);
  const M=[['nic neupravit',EST.ls(u,y,1,1),2],['odečíst průměry',EST.ls(u.map(x=>x-um),y.map(x=>x-ym),1,1),1],['diference',EST.ls(df(u),df(y),1,1),6],['přidat konstantu do modelu',pack(t.slice(0,2),1,1),4,'dash']];
  pl(c,{h:290,x:{label:'k (vzorek)',min:0,max:K},y:{label:'odezva na skok',min:0,max:4,step:.5},series:[...M.map(m=>({...ST,data:cut(xy(stepR(m[1],K+1)),-1,9),c:m[2],dash:m[3],label:m[0]})),{...ST,data:xy(stepR(S1,K+1)),...TRUE,label:'skutečnost'}],legend:true});
  const g=m=>nv(clamp(m.b[1]/(1+m.a[1]),-99,99),2,{w:6});out(`Zesílení modelu (správně 2,50): ${M.map(m=>`${m[0]} ${g(m[1])}`).join(', ')}.`)}draw()});

/* ================= sensor outages ================= */
hot('w-vyp',host=>{const box=mk(host),a=mk(host),b=mk(host),out=line(host,3);const v=S.ui.controls(box,[{id:'n',label:'počet výpadků',min:0,max:20,value:6,step:1,int:true},{id:'l',label:'délka výpadku [vzorků]',min:1,max:12,value:3,step:1,int:true}],()=>draw());
 function draw(){const N=300,K=30,r=rng(71),u=tele(N,r,.25),d=data({...S1,u,s:.05,kind:'arx',r}),y=d.y.slice(),bad=new Array(N).fill(false),n=R0(v.n),l=R0(v.l);for(let i=0;i<n;i++){const s=12+R0(i*(N-30)/20*1)+R0(3*r.u());for(let j=0;j<l;j++)if(s+j<N){bad[s+j]=true;y[s+j]=4}}
  const fit=f=>{const F=[],Y=[];for(let k=1;k<N;k++)if(f(k)){F.push(row(y,u,k,1,1));Y.push(y[k])}return [pack(lsq(F,Y),1,1),Y.length]},M=[['nechat, jak to je',fit(()=>true),2],['vyškrtnout jen řádky s chybějícím y(k)',fit(k=>!bad[k]),4],['vyškrtnout i řádky, kde výpadek zůstal v regresoru',fit(k=>!bad[k]&&!bad[k-1]),1]];
  const ar=[];for(let k=0;k<100;k++)if(bad[k]&&!bad[k-1]){let e=k;while(bad[e])e++;ar.push({x0:k,x1:e,c:2})}
  pl(a,{h:190,x:{label:'k (prvních 100 vzorků)',min:0,max:100},y:{label:'y',min:-4,max:4.5,step:2},series:[{...ST,data:xy(y.slice(0,101)),c:4}],areas:ar});
  pl(b,{h:260,x:{label:'k (vzorek)',min:0,max:K},y:{label:'odezva na skok',min:0,max:3,step:.5},series:[...M.map(m=>({...ST,data:cut(xy(stepR(m[1][0],K+1)),-1,9),c:m[2],dash:m[3],label:m[0]})),{...ST,data:xy(stepR(S1,K+1)),...TRUE,label:'skutečnost'}],legend:true});
  const e=m=>nv(Math.hypot(m[1][0].a[1]+.8,m[1][0].b[1]-.5),3);out(`Chyba parametrů: nechat ${e(M[0])}, jen chybějící y(k) ${e(M[1])}, chytré škrtání ${e(M[2])}. Zbylo ${nv(M[2][1][1],0,{w:3})} rovnic z ${N-1}.`)}draw()});

/* ================= closed loop ================= */
/* closed loop: left the measured pairs [y(k−1), u(k−1)], right the models that fit them; 60 repeated experiments show the scatter */
hot('w-smycka',host=>{const box=mk(host),two=mk(host);two.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:0 18px';const h1=mk(two),h2=mk(two),txt=mk(host),out=line(txt,4),A0=-.8,B0=.5,N=300,RUNS=60;keep(txt,176);
 const v=S.ui.controls(box,[{id:'m',label:'co se ve smyčce děje navíc',value:'0',options:[['0','nic, regulátor je pořád stejný'],['w','měním žádanou hodnotu w'],['2','přepínám dvě zesílení regulátoru'],['d','regulátor používá i předminulý výstup']]},sgl('f','zesílení regulátoru \\(f\\)',.2,1.4,.8,2),sgl('w','velikost změn \\(w\\)',0,1,.5,2,{when:q=>q.m==='w'}),sgl('g','druhé zesílení \\(f_2\\)',.2,1.4,1.4,2,{when:q=>q.m==='2'}),sgl('h','váha předminulého výstupu \\(h\\)',0,.6,.3,2,{when:q=>q.m==='d'})],()=>draw());
 const run=s=>{const r=rng(500+s),y=[0],u=[],G=[];let w=1;for(let k=0;k<N;k++){if(k)y[k]=-A0*y[k-1]+B0*u[k-1]+.3*r.g();if(r.u()<.15)w=-w;G[k]=v.m==='2'&&(k/30|0)%2;const f=G[k]?v.g:v.f;u[k]=f*((v.m==='w'?v.w*w:0)-y[k])-(v.m==='d'?v.h*at(y,k-1):0)}return {y,u,G}};
 const est=({y,u})=>{const F=[],Y=[];for(let k=2;k<N;k++){F.push(row(y,u,k,1,1));Y.push(y[k])}return lsq(F,Y)};
 function draw(){const flat=v.m==='0'||(v.m==='w'&&v.w<1e-6)||(v.m==='2'&&Math.abs(v.g-v.f)<1e-6)||(v.m==='d'&&v.h<1e-6),d=run(0),two2=v.m==='2'&&!flat;
  pl(h1,{h:300,title:'Naměřená data',x:{label:'předchozí výstup y(k−1)',min:-2,max:2,step:1},y:{label:'předchozí vstup u(k−1)',min:-2,max:2,step:1},series:[{data:[[-2,2*v.f],[2,-2*v.f]],c:2,label:'u = −f·y'},...(two2?[{data:[[-2,2*v.g],[2,-2*v.g]],c:6,label:'u = −f₂·y'}]:[])],marks:d.y.slice(0,200).map((y,k)=>({x:y,y:d.u[k],shape:'dot',c:4,size:3})),legend:true,tip:false});
  const q=flat?[]:lin(0,RUNS-1,RUNS).map(s=>est(run(R0(s)))).filter(Boolean),x0=-1.6,x1=0,L=f=>[[A0+(B0+.5)*f,-.5],[A0+(B0-1.5)*f,1.5]],inn=q.filter(p=>p[0]>=x0&&p[0]<=x1&&p[1]>=-.5&&p[1]<=1.5);
  pl(h2,{h:300,title:'Modely, které datům odpovídají',x:{label:'parametr a',min:x0,max:x1,step:.4},y:{label:'parametr b',min:-.5,max:1.5,step:.5},series:[{data:L(v.f),c:2,label:'vyhoví při zesílení f'},...(two2?[{data:L(v.g),c:6,label:'při f₂'}]:[])],marks:[...inn.map(p=>({x:p[0],y:p[1],shape:'dot',c:1,size:3})),{x:A0,y:B0,shape:'x',c:3,size:9,label:'skutečnost'},...(flat?[1,0].map(b=>({x:A0+(B0-b)*v.f,y:b,shape:'dot',c:2,size:5})):[])],notes:flat?[{x:A0-.5*v.f,y:1,text:'vstup má 2× větší vliv',c:2,dx:9,dy:-5},{x:A0+.5*v.f,y:0,text:'vstup nedělá nic',c:2,dx:-8,dy:17,anchor:'end'}]:[],legend:true,tip:false});
  const sb=q.length?Math.sqrt(q.reduce((s,p)=>s+(p[1]-B0)**2,0)/q.length):0,bad=sb>.15;
  const W={0:'Všechny body leží na jedné přímce. Vstup a výstup se mění vždycky spolu, takže nejde poznat, co způsobil který z nich.',w:'Změny <i>w</i> posouvají vstup, i když je výstup stejný. Body vystoupí z přímky a vliv vstupu je vidět zvlášť.',2:'Ke stejnému výstupu teď patří dva různé vstupy. Vpravo má každé zesílení svou přímku a oběma vyhoví jen průsečík.',d:'Vstup závisí i na <i>y</i>(<i>k</i>−2), které v rovnici soustavy není. Pro stejné <i>y</i>(<i>k</i>−1) proto vychází různý.'}[flat?0:v.m];
  out(`${W}<br>${flat?vd(false,'parametry nejde určit'):bad?vd(null,'jde určit, ale jen hrubě'):vd(true,'parametry jde určit')} ${flat?'Správně může být kterýkoli bod červené přímky.':`Modré tečky jsou výsledky ${RUNS} opakovaných měření, <i>b</i> se liší typicky o ${nv(sb,2)}.${inn.length<q.length?` Mimo graf jich leží ${q.length-inn.length}.`:''}`}`)}draw()});

/* ================= instrumental variables in closed loop, sensor noise, u = f·(w − y) ================= */
hot('w-ivsm',host=>{const box=mk(host),c=mk(host),txt=mk(host),out=line(txt,3),f=.8;keep(txt,150);const v=S.ui.controls(box,[sgl('z','šum / signál',0,1.4,.8,2),sgl('w','velikost změn \\(w\\)',.2,2,1,1),{id:'N',label:'počet vzorků \\(N\\)',min:100,max:1500,value:300,step:50,int:true}],()=>draw());
 const fit=(y,u,h,g)=>{const F=[],Y=[],Z=[];for(let k=1;k<y.length;k++){F.push(row(y,u,k,1,1));Z.push(row(h,g,k,1,1));Y.push(y[k])}return pack(normal(Z,F,Y).x,1,1)};
 function draw(){const N=R0(v.N),A=[],B=[],C=[];for(let i=0;i<100;i++){const r=rng(700+i),w=tele(N,r,.2).map(x=>x*v.w),y=[],u=[];let x=0;for(let k=0;k<N;k++){if(k)x=.8*x+.5*u[k-1];y[k]=x+.5*v.z*r.g();u[k]=f*(w[k]-y[k])}
   const l=EST.ls(u,y,1,1);let m=l,q=l;for(let j=0;j<4;j++){m=fit(y,u,filt(m.b,tame(m.a),u),u)||m;const h=[0],g=[f*w[0]];for(let k=1;k<N;k++){h[k]=clamp(-q.a[1]*h[k-1]+q.b[1]*g[k-1],-50,50);g[k]=f*(w[k]-h[k])}q=fit(y,u,h,g)||q}
   for(const [P,e] of [[A,l],[B,m],[C,q]])P.push([e.a[1],e.b[1]])}
  cloudPlot(c,[{P:A,c:2,label:'nejmenší čtverce'},{P:B,c:4,label:'pomocný model ze změřeného u'},{P:C,c:1,label:'simulace celé smyčky z w'}],340);
  const g=P=>nv(mean(P.map(p=>p[1])),2,{w:4});out(`Průměrné <i>b</i> (správně 0,50): nejmenší čtverce ${g(A)}, pomocný model ze změřeného <i>u</i> ${g(B)}, simulace celé smyčky ${g(C)}.`)}draw()});

/* ================= numerical optimisation on the error surface ================= */
/* contour lines on a grid (marching squares) as one broken line */
const contour=(Z,X,Y,l)=>{const o=[];for(let i=0;i<X.length-1;i++)for(let j=0;j<Y.length-1;j++){const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],p=[];for(let e=0;e<4;e++){const [a,b]=c[e],[d,f]=c[(e+1)%4],s=Z[a][b],t=Z[d][f];if(s<l!==t<l){const q=(l-s)/(t-s);p.push([X[a]+q*(X[d]-X[a]),Y[b]+q*(Y[f]-Y[b])])}}for(let e=0;e+1<p.length;e+=2)o.push(p[e],p[e+1],[NaN,NaN])}return o};
const COST={a:(()=>{const N=120,u=prbs(6,N,2),y=filt([0,.5],[1,-.8],u),h=p=>filt([0,p[1]],[1,clamp(p[0],-.999,.999)],u);return {t0:xy(y.slice(0,61)),tm:p=>xy(h(p).slice(0,61)),tx:{label:'k (prvních 60 vzorků)',min:0,max:60},ty:[-4,4,2],say:p=>`<i>a</i> = ${nv(p[0],2,{sign:true})}, <i>b</i> = ${nv(p[1],2,{sign:true})}`,x:[-.98,-.2],y:[.05,1.2],xl:'parametr a',yl:'parametr b',t:[-.8,.5],st:{a:[-.35,.25],b:[-.45,1],c:[-.95,1]},res:p=>{const q=h(p);return y.map((v,i)=>v-q[i])}}})(),
 o:(()=>{const T=lin(0,20,101),f=(w,A,t)=>A*Math.sin(w*t),y=T.map(t=>f(1.5,1,t)),TT=lin(0,20,301);return {t0:TT.map(t=>[t,f(1.5,1,t)]),tm:p=>TT.map(t=>[t,f(p[0],p[1],t)]),smooth:true,tx:{label:'t [s]',min:0,max:20},ty:[-1.5,1.5,.5],say:p=>`amplituda ${nv(p[1],2,{sign:true})}, frekvence ${nv(p[0],2)} rad/s, jeden kmit trvá ${nv(2*PI/Math.max(.05,Math.abs(p[0])),1,{w:4})} s`,x:[.6,2.8],y:[-.6,1.4],xl:'frekvence ω [rad/s]',yl:'amplituda A',t:[1.5,1],st:{a:[1.65,.3],b:[2.5,.9],c:[.75,1]},res:p=>y.map((v,i)=>v-f(p[0],p[1],T[i]))}})()};
const optim=(C,m,x0)=>{const J=p=>{ev++;return C.res(p).reduce((s,x)=>s+x*x,0)};let ev=0;const L=[],jac=p=>{const r=C.res(p),h=1e-5,g=[0,1].map(i=>{const q=p.slice();q[i]+=h;return C.res(q).map((x,k)=>(x-r[k])/h)});ev+=3;return {r,g}};
 if(m==='nm'){let s=[x0,[x0[0]+.12*(C.x[1]-C.x[0]),x0[1]],[x0[0],x0[1]+.15*(C.y[1]-C.y[0])]].map(p=>[p,J(p)]);L.push({T:s.map(q=>q[0]),p:x0,J:s[0][1],w:'počáteční trojúhelník',ev});s.sort((a,b)=>a[1]-b[1]);
  for(let k=0;k<45;k++){const c=[0,1].map(i=>(s[0][0][i]+s[1][0][i])/2),go=t=>{const p=[0,1].map(i=>c[i]+t*(c[i]-s[2][0][i]));return [p,J(p)]};let r=go(1),w;if(r[1]<s[0][1]){const e=go(2);if(e[1]<r[1]){s[2]=e;w='protažení'}else{s[2]=r;w='překlopení'}}else if(r[1]<s[1][1]){s[2]=r;w='překlopení'}else{const e=go(r[1]<s[2][1]?.5:-.5);if(e[1]<Math.min(r[1],s[2][1])){s[2]=e;w='zkrácení'}else{s=s.map((q,i)=>{if(!i)return q;const p=q[0].map((x,j)=>(x+s[0][0][j])/2);return [p,J(p)]});w='smrštění k nejlepšímu bodu'}}s.sort((a,b)=>a[1]-b[1]);L.push({T:s.map(q=>q[0]),p:s[0][0],J:s[0][1],w,ev})}return L}
 let p=x0.slice(),j=J(p),mu=1;L.push({p,J:j,w:'start',ev});for(let k=0;k<45;k++){const {r,g}=jac(p),G=g.map(q=>q.reduce((s,x,i)=>s+x*r[i],0)),H=g.map(a=>g.map(b=>a.reduce((s,x,i)=>s+x*b[i],0)));let w='krok přijat',ok=false;
  if(m==='lm'){for(let h=0;h<12&&!ok;h++){const d=solve([[H[0][0]*(1+mu),H[0][1]],[H[1][0],H[1][1]*(1+mu)]],G.map(x=>-x));if(!d){mu*=4;continue}const n=p.map((x,i)=>x+d[i]),z=J(n);if(z<j){p=n;j=z;mu=Math.max(mu/4,1e-6);ok=true;w='krok přijat, tlumení klesá'}else mu*=4}}
  else{let d=m==='gn'?solve(H,G.map(x=>-x)):(()=>{const q=Math.hypot(...G)||1,s=.35*Math.min(C.x[1]-C.x[0],C.y[1]-C.y[0]);return G.map(x=>-x/q*s)})();if(d)for(let s=1,h=0;h<(m==='gn'?1:18);h++,s/=2){const n=p.map((x,i)=>x+s*d[i]),z=J(n);if(m==='gn'||z<j){ok=z<j;w=z<j?'krok přijat':'krok přestřelil, chyba stoupla';p=n.map((x,i)=>clamp(x,[C.x,C.y][i][0]-.3,[C.x,C.y][i][1]+.3));j=z;break}}if(m==='gn')ok=!!d}
  L.push({p,J:j,w:ok?w:'dál už to neklesá',ev});if(!ok||j<1e-10)break}return L};
hot('w-nm',host=>{const box=mk(host),bar=mk(host),c=mk(host),t=mk(host),out=line(host,4);let P,L=[],C,Z,S0,drag=false,raf=0;const own={};keep(host.children[4],178);const cache={};const v=S.ui.controls(box,[{id:'m',label:'metoda',value:'nm',options:[['nm','Nelder–Mead (bez derivací)'],['sd','největší spád'],['gn','Gauss–Newton'],['lm','Levenberg–Marquardt']]},{id:'c',label:'plocha chyby',value:'a',options:[['a','soustava 1. řádu, jedno minimum'],['o','frekvence a amplituda kmitů, víc minim']]},{id:'s',label:'start',value:'a',options:[['a','A'],['b','B'],['c','C'],['x','vlastní (přetáhni bod)']]}],()=>re());const sel=box.querySelectorAll('select')[2];
 const re=()=>{C=COST[v.c];S0=v.s==='x'?own[v.c]||(own[v.c]=S0&&C.x[0]<=S0[0]&&S0[0]<=C.x[1]?S0:C.st.a):C.st[v.s];if(!cache[v.c]){const X=lin(...C.x,111),Y=lin(...C.y,61),z=X.map(a=>Y.map(b=>C.res([a,b]).reduce((s,x)=>s+x*x,0))),all=z.flat().sort((a,b)=>a-b);cache[v.c]=[.015,.05,.12,.24,.4,.6,.8].map(q=>contour(z,X,Y,all[R0(q*(all.length-1))]))}Z=cache[v.c];L=optim(C,v.m,S0);if(!P)P=player(bar,{max:0,ms:420,draw});P.stop();P.max=L.length-1;P.set(0)};
 function draw(k){const s=L[k],T=s.T;pl(c,{h:340,x:{label:C.xl,min:C.x[0],max:C.x[1]},y:{label:C.yl,min:C.y[0],max:C.y[1]},series:[...Z.map((d,i)=>({data:d,c:1,thin:true,tip:false,...(i?{}:{label:'vrstevnice chyby'})})),{data:L.slice(0,k+1).map(q=>q.p),c:2,label:'cesta nejlepšího bodu',tip:false},...(T?[{data:[...T,T[0]],c:4,label:'trojúhelník',tip:false}]:[])],marks:[{x:C.t[0],y:C.t[1],shape:'x',c:3,size:8,label:'skutečnost'},{x:S0[0],y:S0[1],shape:'o',c:0,size:10,label:Math.hypot((S0[0]-C.t[0])/(C.x[1]-C.x[0]),(S0[1]-C.t[1])/(C.y[1]-C.y[0])*.5)<.15?'':'start'},{x:s.p[0],y:s.p[1],shape:'dot',c:2,size:8}],legend:true,tip:false});
  const sm=C.smooth?{}:ST;pl(t,{h:190,x:C.tx,y:{label:'y',min:C.ty[0],max:C.ty[1],step:C.ty[2]},series:[{...sm,data:C.tm(s.p),c:2,label:'model v červeném bodě'},{...sm,data:C.t0,...TRUE,label:'měření'}],legend:true});
  const e=Math.hypot((s.p[0]-C.t[0])/(C.x[1]-C.x[0]),(s.p[1]-C.t[1])/(C.y[1]-C.y[0]));out(`Model v červeném bodě: ${C.say(s.p)}.<br>Krok: <b>${s.w}</b>. Součet čtverců chyb ${nv(s.J,4,{w:8})}, model se zatím počítal ${nv(s.ev,0,{w:3})}krát.<br>${k===P.max?vd(e<.02,e<.02?'nalezeno správné minimum':'uvázlo mimo správné minimum'):vd(null,k?'hledá se':'čeká na Přehrát')}`)}
 /* the start can be dragged; a mouse may also grab anywhere in the frame, a finger only near the point, so the page still scrolls (a tap moves it) */
 const at=e=>{const g=c.querySelector('svg');if(!g||!c._pl.fx)return null;const b=g.getBoundingClientRect(),z=g.viewBox.baseVal.width/b.width,X=(e.clientX-b.left)*z,Y=(e.clientY-b.top)*z,F=c._pl,x0=F.fx(C.x[0]),x1=F.fx(C.x[1]),y0=F.fy(C.y[0]),y1=F.fy(C.y[1]);
  return {in:X>=x0&&X<=x1&&Y>=y1&&Y<=y0,near:Math.hypot(X-F.fx(S0[0]),Y-F.fy(S0[1]))<30*z,p:[[X,x0,x1,C.x],[Y,y0,y1,C.y]].map(([q,a,b,R])=>R[0]+clamp((q-a)/(b-a),.01,.99)*(R[1]-R[0]))}};
 const put=p=>{own[v.c]=p;v.s='x';sel.value='x';cancelAnimationFrame(raf);raf=requestAnimationFrame(re)};
 c.style.userSelect='none';c.style.webkitUserSelect='none';
 let off=[0,0];
 c.addEventListener('pointerdown',e=>{const a=at(e),ms=e.pointerType==='mouse';if(!a||e.button>0||!(a.near||(ms&&a.in)))return;drag=true;off=a.near?[S0[0]-a.p[0],S0[1]-a.p[1]]:[0,0];c.setPointerCapture(e.pointerId);c.style.cursor='grabbing';if(!a.near)put(a.p)});
 c.addEventListener('pointermove',e=>{const a=at(e);if(!a)return;if(drag)put(a.p.map((x,i)=>{const R=[C.x,C.y][i],m=.01*(R[1]-R[0]);return clamp(x+off[i],R[0]+m,R[1]-m)}));else c.style.cursor=a.near?'grab':a.in?'crosshair':''});
 for(const n of ['pointerup','pointercancel'])c.addEventListener(n,()=>{drag=false;c.style.cursor=''});
 c.addEventListener('touchstart',e=>{if(drag&&e.cancelable)e.preventDefault()},{passive:false});
 /* a finger moves the start by a tap, the mouse already did in pointerdown */
 let touch=false;c.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse'},true);c.addEventListener('click',e=>{const a=at(e);if(touch&&a&&a.in)put(a.p)});
 re()});

/* ================= FIR, Laguerre and Kautz ================= */
/* orthonormal basis filters, all with one sample of delay; Laguerre with p = 0 is FIR, Kautz has the pole pair p·e^(±jw) */
const lagB=(p,n,x)=>{const L=[];let f=filt([0,Math.sqrt(1-p*p)],[1,-p],x);for(let i=0;i<n;i++){L.push(f);f=filt([-p,1],[1,-p],f)}return L};
const kauB=(p,w,n,x)=>{const c=-p*p,b=2*p*Math.cos(w)/(1+p*p),A=[1,b*(c-1),-c],q=Math.sqrt(1-c*c),L=[];for(let i=0;i<n;i+=2){L.push(filt([0,q,-b*q],A,x),filt([0,0,q*Math.sqrt(1-b*b)],A,x));x=filt([-c,b*(c-1),1],A,x)}return L};
hot('w-lag',host=>{const box=mk(host),c=mk(host),two=mk(host);two.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:0 18px';const h1=mk(two),h2=mk(two),out=line(host,3),N=600,M=40,im=[1,...new Array(M).fill(0)],PP=lin(0,.95,39);keep(host.children[3],130);let D={},E={};box.style.gridTemplateColumns='repeat(auto-fit,minmax(min(100%,190px),1fr))';
 const v=S.ui.controls(box,[{id:'s',label:'soustava',value:'t',options:[['t','pomalá tlumená'],['k','kmitavá']]},{id:'b',label:'tvary',value:'l',options:[['l','Laguerre'],['k','Kautz']]},{id:'n',label:'počet parametrů',min:2,max:20,value:4,step:2,int:true},{id:'p',label:'pól \\(p\\)',min:0,max:.95,value:.7,step:.05,digits:2},{id:'w',label:'frekvence tvarů \\(\\omega\\)',min:.1,max:1.5,value:.7,step:.1,digits:2,when:q=>q.b==='k'}],()=>draw());
 const sys=s=>D[s]||(D[s]=(()=>{const r=rng(91),u=randn(N,r),a=s==='t'?conv(conv([1,-.55],[1,-.65]),[1,-.75]):conv([1,-2*.84*Math.cos(.7),.84*.84],[1,-.3]),g0=filt([0,1],a,im),k=1/Math.max(...g0),d=data({a,b:[0,k],u,s:.2,kind:'oe',r});return {u,y:d.y,g:g0.map(x=>x*k)}})());
 const fit=(q,B)=>{const U=B(q.u),I=B(im),F=[],Y=[];for(let k=40;k<N;k++){F.push(U.map(x=>x[k]));Y.push(q.y[k])}const t=lsq(F,Y),h=q.g.map((_,k)=>I.reduce((s,x,i)=>s+t[i]*x[k],0));return {h,I,e:100*Math.sqrt(h.reduce((s,x,i)=>s+(x-q.g[i])**2,0)/q.g.reduce((s,x)=>s+x*x,0))}};
 function draw(){const n=R0(v.n),kz=v.b==='k',nm=kz?'Kautz':'Laguerre',q=sys(v.s),B=p=>x=>kz?kauB(p,v.w,n,x):lagB(p,n,x),f=fit(q,x=>lagB(0,n,x)),l=fit(q,B(v.p)),key=[v.s,v.b,n,kz?v.w:0].join();if(E.key!==key)E={key,c:PP.map(p=>[p,fit(q,B(p)).e])};const best=E.c.reduce((a,b)=>b[1]<a[1]?b:a);
  pl(c,{h:270,x:{label:'k (vzorek)',min:0,max:M},y:{label:'impulsní odezva g(k)',min:-.8,max:1.2,step:.4},series:[{...ST,data:xy(f.h),c:4,label:'FIR'},{...ST,data:xy(l.h),c:1,label:nm},{...ST,data:xy(q.g),...TRUE,label:'skutečnost'}],legend:true});
  pl(h1,{h:200,x:{label:'k (vzorek)',min:0,max:M},y:{label:'první tvary',min:-1,max:1,step:.5},series:l.I.slice(0,3).map((x,i)=>({...ST,data:xy(x),c:[1,4,2][i],label:`${i+1}. tvar`})),legend:true});
  pl(h2,{h:200,x:{label:'pól p',min:0,max:.95,step:.2},y:{label:'chyba odezvy [%]',min:0,max:120,step:20},series:[{data:[[0,f.e],[.95,f.e]],c:4,label:'FIR'},{data:E.c,c:1,label:nm}],marks:[{x:v.p,y:l.e,shape:'dot',c:1,size:8}],legend:true});
  out(`Počet parametrů ${nv(n,0,{w:2})}: FIR má chybu ${nv(f.e,1,{w:5})} % a ${nm} ${nv(l.e,1,{w:5})} %.<br>Nejlepší by tu byl pól ${nv(best[0],2)} s chybou ${nv(best[1],1,{w:5})} %. ${vd(l.e<5?true:l.e<20?null:false,l.e<5?'odezva sedí':l.e<20?'jen přibližně':'odezva nesedí')}`)}draw()});

/* ================= AR, MA, ARMA ================= */
hot('w-ar',host=>{const box=mk(host),a=mk(host),b=mk(host),e=mk(host),out=line(host,2);const v=S.ui.controls(box,[{id:'t',label:'proces',value:'ar',options:[['w','bílý šum'],['ar','AR 2. řádu'],['ma','MA 2. řádu'],['arma','ARMA 1. a 1. řádu']]},{id:'N',label:'počet vzorků \\(N\\)',min:100,max:3000,value:800,step:100,int:true}],()=>draw());
 const PR={w:[[1],[1]],ar:[[1],[1,-1.5,.8]],ma:[[1,.9,.6],[1]],arma:[[1,.7],[1,-.8]]};
 const lev=(r,p)=>{let a=[1],V=r[0];const K=[],W=[V];for(let m=1;m<=p;m++){let s=0;for(let i=0;i<m;i++)s+=a[i]*r[m-i];const k=-s/V,n=[...a,0];for(let i=1;i<=m;i++)n[i]=(a[i]||0)+k*(a[m-i]);a=n;V*=1-k*k;K.push(-k);W.push(V)}return {K,W}};
 function draw(){const N=R0(v.N),r=rng(95),[c,d]=PR[v.t],M=16,x=filt(c,d,randn(N+100,r)).slice(100),m=mean(x),R=Array.from({length:M+1},(_,q)=>{let s=0;for(let k=q;k<N;k++)s+=(x[k]-m)*(x[k-q]-m);return s/N}),b0=1.96/Math.sqrt(N),{K,W}=lev(R,M);
  pl(a,{h:170,x:{label:'k (prvních 100 vzorků)',min:0,max:100},y:{label:'signál',...rng2(x.slice(0,100),[],0)},series:[{...ST,data:xy(x.slice(0,101)),c:1}]});
  const bar=(h,A,l,t)=>pl(h,{h:180,x:{label:t,min:0,max:M+.5,step:2},y:{label:l,min:-1,max:1.05,step:.5},series:A.map(p=>({data:[[p[0],0],p],c:Math.abs(p[1])>b0?4:1,tip:false})),marks:A.map(p=>({x:p[0],y:p[1],shape:'dot',c:Math.abs(p[1])>b0?4:1})),areas:[{y0:-b0,y1:b0,c:3}],legend:false,tip:false});
  bar(b,R.map((q,i)=>[i,q/R[0]]),'korelace','posun i (vzorek)');bar(e,K.map((q,i)=>[i+1,q]),'parciální korelace','řád modelu AR');
  out(`Rozptyl chyby předpovědi klesne z ${nv(1,2)} na ${nv(W[1]/W[0],2)} pro řád 1, ${nv(W[2]/W[0],2)} pro řád 2 a ${nv(W[8]/W[0],2)} pro řád 8.`)}draw()});
/* ================= Hammerstein ================= */
const NLF={sat:['nasycení',u=>clamp(1.6*u,-1,1)],sq:['kvadratická (ventil)',u=>.6*u+.45*u*u],dz:['necitlivost',u=>u>.5?1.4*(u-.5):u<-.5?1.4*(u+.5):0]};
hot('w-ham',host=>{const box=mk(host),a=mk(host),b=mk(host),out=line(host,2);const v=S.ui.controls(box,[{id:'f',label:'nelinearita na vstupu',value:'sat',options:Object.entries(NLF).map(([k,x])=>[k,x[0]])},{id:'m',label:'stupeň polynomu',min:1,max:7,value:1,step:1,int:true}],()=>draw());
 function draw(){const f=NLF[v.f][1],N=500,q=R0(v.m),r=rng(105);let c=0;const u=Array.from({length:N},()=>{if(r.u()<.3)c=3*r.u()-1.5;return c}),x=u.map(f),y0=filt([0,.5],[1,-.8],x),y=[0];for(let k=1;k<N;k++)y[k]=.8*y[k-1]+.5*x[k-1]+.03*r.g();
  const F=[],Y=[];for(let k=1;k<N;k++){F.push([-y[k-1],1,...Array.from({length:q},(_,i)=>u[k-1]**(i+1))]);Y.push(y[k])}const t=lsq(F,Y),g=z=>{let s=t[1];for(let i=1;i<=q;i++)s+=t[i+1]*z**i;return s},w=u.map(g),h=filt([0,1],[1,t[0]],w),K=100,o=250;
  pl(a,{h:230,x:{label:'vstup u',min:-1.5,max:1.5,step:.5},y:{label:'vstup do dynamiky',min:-1.5,max:2.2,step:.5},series:[{data:lin(-1.5,1.5,120).map(z=>[z,f(z)]),...TRUE,label:'skutečná nelinearita'},{data:cut(lin(-1.5,1.5,120).map(z=>[z,g(z)/.5]),-3,4),c:1,label:'odhad'}],legend:true});
  pl(b,{h:220,x:{label:'k (vzorek)',min:0,max:K},y:{label:'y',...rng2(y0.slice(o,o+K),[],.25)},series:[{...ST,data:xy(y0.slice(o,o+K)),...TRUE,label:'skutečnost'},{...ST,data:xy(h.slice(o,o+K)),c:1,label:'simulace modelu'}],legend:true});
  const e=std(h.map((z,k)=>z-y0[k]).slice(30))/std(y0);out(`${q===1?'Stupeň 1 je obyčejný lineární model.':'Model má víc koeficientů, ale pořád je lineární v parametrech.'} Dynamika <i>a</i> = ${nv(t[0],3,{sign:true})} (správně −0,800), chyba simulace ${nv(100*e,1,{w:4})} %.`)}draw()});

/* ================= small neural network ================= */
/* one hidden layer of tanh neurons, trained by Levenberg–Marquardt; returns the weights after every epoch */
const trainNN=(X,Y,h,r,ep)=>{let w=Array.from({length:3*h+1},(_,i)=>i<h?(2+2*r.u())*(r.u()<.5?-1:1):i<2*h?2*(2*r.u()-1):.4*(2*r.u()-1));const f=(w,x)=>{let s=w[3*h];for(let i=0;i<h;i++)s+=w[2*h+i]*Math.tanh(w[i]*x+w[h+i]);return s},J=w=>X.reduce((s,x,k)=>s+(Y[k]-f(w,x))**2,0);let mu=1,j=J(w);const W=[w];
 for(let e=0;e<ep;e++){const F=X.map(x=>{const g=[],b=[],o=[];for(let i=0;i<h;i++){const t=Math.tanh(w[i]*x+w[h+i]);g.push(w[2*h+i]*(1-t*t)*x);b.push(w[2*h+i]*(1-t*t));o.push(t)}return [...g,...b,...o,1]}),E=X.map((x,k)=>Y[k]-f(w,x)),{A,b}=normal(F,F,E);for(let q=0;q<9;q++){const d=solve(A.map((z,i)=>z.map((x,l)=>i===l?x+mu:x)),b);if(!d){mu*=5;continue}const n=w.map((x,i)=>x+d[i]),z=J(n);if(z<j){w=n;j=z;mu=Math.max(mu/3,1e-7);break}mu*=3}W.push(w)}return {W,f}};
hot('w-nn',host=>{const box=mk(host),bar=mk(host),a=mk(host),b=mk(host),out=line(host,2),E=80;let P,W,f,X,Y,T,tr,te;const G=x=>Math.sin(2.2*x)*.7+.35*x;
 const v=S.ui.controls(box,[{id:'h',label:'počet neuronů',min:1,max:14,value:4,step:1,int:true},{id:'z',label:'šum v datech',min:0,max:.4,value:.15,step:.05,digits:2},{id:'n',label:'počet měření',min:10,max:60,value:20,step:5,int:true}],()=>re());
 const re=()=>{const r=rng(115),n=R0(v.n);X=lin(-2,2,n).map(x=>x+.06*r.g());Y=X.map(x=>G(x)+v.z*r.g());T=lin(-1.95,1.95,60).map(x=>[x,G(x)+v.z*r.g()]);const q=trainNN(X,Y,R0(v.h),rng(7),E);W=q.W;f=q.f;tr=W.map((w,i)=>[i,Math.sqrt(mean(X.map((x,k)=>(Y[k]-f(w,x))**2)))]);te=W.map((w,i)=>[i,Math.sqrt(mean(T.map(p=>(p[1]-f(w,p[0]))**2)))]);if(!P)P=player(bar,{max:E,ms:120,unit:'epocha',draw});P.stop();P.set(P.k||E)};
 function draw(k){pl(a,{h:270,x:{label:'vstup',min:-2.2,max:2.2,step:1},y:{label:'výstup',min:-1.8,max:1.8,step:.6},series:[{data:lin(-2.2,2.2,120).map(x=>[x,G(x)]),...TRUE,label:'skutečná závislost'},{data:cut(lin(-2.2,2.2,240).map(x=>[x,f(W[k],x)]),-4,4),c:1,label:'síť'}],marks:X.map((x,i)=>({x,y:Y[i],shape:'dot',c:4,size:5})),legend:true});
  pl(b,{h:190,x:{label:'epocha učení',min:0,max:E},y:{label:'chyba',min:0,max:.8,step:.2},series:[{...ST,data:cut(tr,0,2),c:4,label:'na trénovacích datech'},{...ST,data:cut(te,0,2),c:1,label:'na testovacích datech'}],lines:[{x:k,c:2}],legend:true});let m=0;te.forEach((p,i)=>{if(p[1]<te[m][1])m=i});
  out(`Vah v síti: ${nv(3*R0(v.h)+1,0,{w:2})}, měření: ${nv(X.length,0,{w:2})}. Chyba na trénovacích datech ${nv(tr[k][1],3)}, na testovacích ${nv(te[k][1],3,{w:6})}. Testovací chyba byla nejmenší v epoše ${nv(m,0,{w:2})}.`)}re()});

/* ================= Takagi–Sugeno ================= */
hot('w-ts',host=>{const box=mk(host),a=mk(host),b=mk(host),out=line(host,2);const v=S.ui.controls(box,[{id:'n',label:'počet pravidel',min:1,max:8,value:3,step:1,int:true},{id:'w',label:'překryv oblastí',min:.15,max:1.5,value:.5,step:.05,digits:2}],()=>draw());const G=x=>1.4*Math.tanh(1.6*x)+.25*x*x-.5;
 function draw(){const n=R0(v.n),c=n===1?[0]:lin(-2,2,n),dl=n===1?4:4/(n-1),mu=x=>{const m=c.map(q=>Math.exp(-.5*((x-q)/(v.w*dl))**2)),s=m.reduce((p,q)=>p+q,0)||1;return m.map(q=>q/s)},r=rng(125),X=Array.from({length:120},()=>4.4*r.u()-2.2),Y=X.map(x=>G(x)+.05*r.g()),L=c.map((_,i)=>{const F=[],Z=[],Q=[];X.forEach((x,k)=>{const m=mu(x)[i];F.push([1,x]);Z.push([m,m*x]);Q.push(Y[k])});return normal(Z,F,Q).x||[0,0]}),gx=lin(-2.2,2.2,160),h=x=>mu(x).reduce((s,m,i)=>s+m*(L[i][0]+L[i][1]*x),0);
  pl(a,{h:270,x:{label:'pracovní bod',min:-2.2,max:2.2,step:1},y:{label:'výstup',min:-2,max:2.5,step:1},series:[...L.map((l,i)=>({data:cut([c[i]-.55*dl,c[i]+.55*dl].map(x=>[x,l[0]+l[1]*x]),-9,9),c:4,thin:true,tip:false,...(i?{}:{label:'místní lineární modely'})})),{data:gx.map(x=>[x,G(x)]),...TRUE,label:'skutečnost'},{data:cut(gx.map(x=>[x,h(x)]),-9,9),c:1,label:'složený model'}],legend:true});
  pl(b,{h:150,x:{label:'pracovní bod',min:-2.2,max:2.2,step:1},y:{label:'váha pravidla',min:0,max:1.05,step:.5},series:c.map((_,i)=>({data:gx.map(x=>[x,mu(x)[i]]),c:[1,4,3,2][i%4],tip:false})),legend:false});
  out(`Parametrů: ${nv(2*n,0,{w:2})}. Průměrná chyba ${nv(Math.sqrt(mean(gx.map(x=>(h(x)-G(x))**2))),3)}.`)}draw()});

/* ================= arena: all methods on the same experiments ================= */
const AR=[['ls','nejmenší čtverce'],['ivd','zpožděné výstupy'],['ivm','pomocný model'],['ivf','pomocný m. a filtr'],['els','rozšířené NČ'],['ml','max. věrohodnost'],['gls','zobecněné NČ'],['oe','chyba výstupu']];
/* biased = the error stays for any number of samples. A property of the method and the kind of noise (not of its level), so it comes from theory;
   checked on records of 12000 samples for both systems. Sensor noise counts as ARMAX with C = A, so els and ml fit it too. */
const BIASED={ls:['oe','armax','ararx'],ivd:['ararx'],ivm:[],ivf:[],els:['ararx'],ml:['ararx'],gls:['oe','armax'],oe:[]};
/* families: [title, number of rows]; YA = height of every method row, YG = height of the family titles */
const FAM=[['Základ: šum neřeší',1],['Pomocné proměnné: šum obejdou',3],['S modelem šumu: šum popíšou',3],['Simulace: porovná celý výstup',1]],YA=[],YG=[],YM=(()=>{const n=AR.length+FAM.length;let y=n;for(const [,k] of FAM){YG.push(y--);for(let i=0;i<k;i++)YA.push(y--)}return n})();
hot('w-arena',host=>{const box=mk(host),c=mk(host),key=mk(host,'pl-leg'),out=line(host,1),RUNS=100,FIRST=20;key.style.marginLeft='0';c.style.minHeight='440px';keep(host.children[3],82);key.innerHTML='<span><i class="c2"></i><b>míří vedle (vychýlená)</b></span><span><i class="c1"></i><b>míří správně (nevychýlená)</b></span><span><b>| střed 100 pokusů</b></span>';
 const v=S.ui.controls(box,[{id:'k',label:'odkud je šum',value:'oe',options:NOPT},sgl('z','šum / signál',.05,1,.5,2),{id:'N',label:'počet vzorků \\(N\\)',min:80,max:1600,value:400,step:40,int:true}],()=>{clearTimeout(t);t=setTimeout(start,90)});let t=0;
 /* the experiments run in small batches, so that a slider never freezes the page; a new setting cancels the old run.
    The first 20 runs are drawn at once and also set the axis, the rest is added when done, so nothing rescales */
 /* e = signed size error of the step response in % (projection on the true response): 0 = correct, minus = the model responds less */
 function start(){const N=R0(v.N),z=v.z,kind=v.k,K=40,h0=stepR(S1,K),n2=h0.reduce((s,x)=>s+x*x,0),R=AR.map(()=>[]);let i=0,W=0;
  const go=()=>{const t0=performance.now();const end=W?RUNS:FIRST;while(i<end&&performance.now()-t0<25){const r=rng(300+i++),u=tele(N,r,.25),d=data({...S1,u,s:z,kind,r});AR.forEach(([m],j)=>{const m1=EST[m](u,d.y,1,1),e=m1?100*stepR(m1,K).reduce((s,x,q)=>s+(x-h0[q])*h0[q],0)/n2:999;R[j].push(isFinite(e)?clamp(e,-999,999):999)})}
   if(i===FIRST&&!W){const all=R.flat().map(Math.abs).sort((a,b)=>a-b);W=[2,5,10,20,50,100].find(q=>q>=all[Math.floor(.96*all.length)])||100;show(R,kind,W)}else if(i===RUNS)show(R,kind,W);
   if(i<RUNS)t=setTimeout(go,0)};go()}
 const mid=x=>{const s=x.slice().sort((a,b)=>a-b);const n=s.length/2;return (s[n-1]+s[n])/2};
 function show(R,kind,W){const md=R.map(mid),ty=R.map(x=>mid(x.map(Math.abs))),isB=j=>BIASED[AR[j][0]].includes(kind),col=j=>isB(j)?2:1,nar=host.clientWidth<520,st=W/2,tk=[-W,-st,0,st,W],in1=x=>clamp(x,-W*1.04,W*1.04);
  pl(c,{h:440,left:nar?120:150,x:{label:nar?'chyba odezvy na skok [%]':'o kolik je odezva modelu menší (−) nebo větší (+) než správná [%]',min:-W*1.08,max:W*(nar?1.75:1.35),ticks:tk,fmt:q=>(q>0?'+':'')+S.num(q,q%1?1:0)},y:{min:.4,max:YM+.6,ticks:YA,fmt:q=>(AR[YA.indexOf(Math.round(q))]||['',''])[1]},series:md.map((m,j)=>({data:[[in1(m),YA[j]-.48],[in1(m),YA[j]+.48]],c:col(j),tip:false})),marks:R.flatMap((x,j)=>x.map((q,i)=>({x:in1(q),y:YA[j]+((i*.618)%1-.5)*.62,shape:'dot',c:col(j),size:3}))),lines:[{x:0,c:3}],areas:YG.map(q=>({y0:q-.42,y1:q+.42,c:6})),notes:[...YG.map((q,i)=>({x:-W*1.08,y:q,text:nar?FAM[i][0].split(':')[0]:FAM[i][0],c:0,dx:8,dy:4})),{x:W*(nar?1.75:1.35),y:YG[0],text:nar?'běžně':'běžná chyba',c:0,dx:-8,dy:4,anchor:'end'},{x:0,y:YG[0],text:'správně',c:3,dy:4,anchor:'middle'},...md.map((m,j)=>({x:in1(m),y:YA[j],text:'|',c:0,dy:6,anchor:'middle'})),...ty.map((q,j)=>({x:W*(nar?1.75:1.35),y:YA[j],text:(q>99?'> 99':S.num(q,q<9.95?1:0))+' %',c:0,dx:-8,dy:4,anchor:'end'}))],legend:false,tip:false});
  c.querySelectorAll('.pl-note').forEach(e=>{if(e.textContent==='|')e.style.fontSize='21px'});
  const bad=AR.filter((_,j)=>isB(j)).map(q=>q[1]);out(`Vedle míří: <b>${bad.length?bad.join(', '):'žádná metoda'}</b>.`)}start()});

/* ================= which method ================= */
hot('w-rozhod',host=>{const box=mk(host),o=mk(host);o.style.marginTop='14px';o.style.minHeight=innerWidth<620?'17em':'10em';const v=S.ui.controls(box,[{id:'c',label:'co potřebuješ',value:'p',options:[['r','rychlý hrubý odhad'],['t','tvar odezvy nebo frekvenční charakteristiku'],['p','přenos s pár parametry'],['s','sledovat soustavu, která se mění'],['n','popsat nelineární soustavu']]},{id:'z',label:'jaký je šum',value:'q',options:[['0','skoro žádný'],['w','bílý, uvnitř procesu'],['q','nevím, nejspíš na snímači'],['m','chci znát i model šumu']],when:v=>v.c==='p'||v.c==='s'},{id:'l',label:'kde se měří',value:'o',options:[['o','v otevřené smyčce'],['c','při zapnutém regulátoru']],when:v=>v.c==='p'}],()=>draw());
 function draw(){let r;const c=v.c,z=v.z;if(c==='r')r=['Odezva na skok','Stačí jeden pokus a pravítko. Dostaneš zesílení, časové konstanty a zpoždění.','Šum: skok zopakuj a zprůměruj. Je to dobrý start pro přesnější metody.','prechodova'];else if(c==='t')r=['Korelační metoda nebo spektrální analýza','Nemusíš nic předpokládat o struktuře. Výsledkem je tabulka nebo křivka.','Potřebuješ hodně dat. Pro jednu frekvenci vezmi integraci se sinem a kosinem.','korelace'];else if(c==='n')r=['Nejdřív Hammerstein, potom teprve síť','Nelinearita bývá v akčním členu a model zůstane lineární v parametrech.','Neuronovou síť zkus, když strukturu neznáš a máš hodně dat. Mimo naučenou oblast jí nevěř.','nelinearni'];
  else if(c==='s')r=z==='0'||z==='w'?['Rekurzivní nejmenší čtverce se zapomínáním','Po každém vzorku jedna levná oprava. Zapomínání obvykle 0,95 až 0,99.','Hlídej nejistotu <i>P</i>, když se vstup dlouho nemění.','zapominani']:z==='q'?['Rekurzivní pomocné proměnné se zapomínáním','Oprava po vzorku a bez vychýlení od šumu snímače.','Prvních pár desítek vzorků nech běžet nejmenší čtverce.','iv-rekurze']:['Rekurzivní rozšířené nejmenší čtverce','Zároveň odhadují parametry šumu.','Parametry šumu se ustalují nejpomaleji. Hlídej stabilitu odhadnutého <i>C</i>.','els'];
  else if(v.l==='c')r=['Identifikace v uzavřené smyčce','Přidej známou změnu žádané hodnoty, nebo střídej dvě nastavení regulátoru.','Bez toho může vyjít přímka stejně dobrých řešení. Potom stejné metody jako v otevřené smyčce.','uzavrena'];
  else r={0:['Metoda nejmenších čtverců','Jeden výpočet, žádné nastavování.','Zkontroluj, že chyby predikce jsou bílé.','mnc'],w:['Metoda nejmenších čtverců','Pro bílý šum v rovnici je nevychýlená a nemá smysl hledat nic složitějšího.','Ověř to testem bělosti.','mnc'],q:['Pomocné proměnné z modelu','Nevychýlené pro skoro jakýkoli šum, stále jen lineární rovnice.','Nedají model šumu. Když víš, že šum je bílý na snímači, je přesnější metoda chyby výstupu.','ivm'],m:['Maximální věrohodnost nebo zobecněné nejmenší čtverce','Odhadnou soustavu i šum. První pro ARMAX, druhá pro ARARX.','Iterace může uváznout, start si připrav jednodušší metodou.','ml']}[z];
  o.innerHTML=`<div class="idea"><dl><dt>Začni tímhle</dt><dd><b><a href="#${r[3]}">${r[0]}</a></b></dd><dt>Proč</dt><dd>${r[1]}</dd><dt>Pozor</dt><dd>${r[2]}</dd></dl></div>`}draw()});
}
