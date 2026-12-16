/* BPC-NEO – drill questions.
   add(topic, required 0/1, weight, guide anchor, ()=>question); building blocks: engine/drill-api.js.
   Calculations follow the official VP-* sheets: U_D = 0,7 V (Si), U_T = 26 mV, results to 3–4 significant figures. */
{
const {R,pick,shuf,sample,uniq,fmt,texn,plotFig,esc,S,SA,M,TF,MT,OR,NU,cls,tfPool,svg,add,topics,sections}=Studovna.drill;

/* --- helpers --- */
const sig=(x,n=4)=>+(+x).toPrecision(n);                       /* round to n significant figures */
const cz=(x,n=4)=>String(sig(x,n)).replace('.',',').replace('-','−'); /* text: 4 significant figures, Czech comma */
const tx=(x,n=4)=>String(sig(x,n)).replace('.','{,}'); /* the same inside \( … \) */
const tol=(x,rel=0.01)=>Math.max(Math.abs(x)*rel,1e-12);      /* ±1 % */
const E12=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2];
const eR=(lo=2,hi=4)=>{const d=lo+R(hi-lo+1);return sig(pick(E12)*10**d,3)}; /* E12 value between 10^lo and 10^(hi+1) Ω */
const rT=r=>r>=1e6?`${tx(r/1e6,3)}\\unit{M\\Omega}`:r>=1000?`${tx(r/1000,3)}\\unit{k\\Omega}`:`${tx(r,3)}\\unit{\\Omega}`; /* resistor value in TeX */
const par=(a,b)=>a*b/(a+b);

topics({zaklady:'Opakování obvodů',pasivni:'Pasivní součástky'});
sections({zaklady:'Opakování obvodů',delic:'Dělič napětí a proudu','delic-mer':'Bočník a předřadník',nahradni:'Náhradní zdroj','nahradni-postup':'Postup: náhradní zdroj',
 nelin:'Nelineární prvky',primka:'Zatěžovací přímka',linearizace:'Linearizace',zjednodus:'Obvod s více diodami',dvojbrany:'Dvojbrany a řízené zdroje',razitka:'Malosignálové schéma',
 prubehy:'Střední a efektivní hodnota','prubehy-sinus':'Odvození pro sinus',spektrum:'Průběh a spektrum',rc:'Článek RC a CR','rc-zatez':'Zátěž na výstupu článku',
 pasivni:'Pasivní součástky',rady:'Řady hodnot a značení','rady-znaceni':'Barevný kód a pouzdra',rezistory:'Rezistory','rezistory-param':'Parametry rezistorů','rezistory-druhy':'Konstrukce rezistorů','rezistory-promenne':'Potenciometry a trimry',
 kondenzatory:'Kondenzátory','kondenzatory-druhy':'Druhy kondenzátorů',keramika:'Kódy keramiky',civky:'Cívky','civky-jadra':'Jádra cívek','civky-konstrukce':'Konstrukce cívek',parazity:'Náhradní modely součástek'});

/* ===== divider ===== */
add('zaklady',0,3,'delic',()=>{const U=pick([5,9,12,15,24,30]),R1=eR(2,4),R2=eR(2,4),U2=U*R2/(R1+R2);
 return NU(String.raw`Nezatížený dělič: \( U = ${U}\unit{V} \), \( R_1 = ${rT(R1)} \) (horní), \( R_2 = ${rT(R2)} \) (dolní). Jaké je napětí \( U_2 \) na \( R_2 \)?`,sig(U2),tol(U2),'V',
  String.raw`\( U_2 = U\dfrac{R_2}{R_1 + R_2} = ${U}\cdot\dfrac{${tx(R2)}}{${tx(R1)} + ${tx(R2)}} = ${tx(U2)}\unit{V} \).`)});

add('zaklady',0,3,'nahradni',()=>{const U=pick([10,12,15,24]),R1=eR(2,4),R2=eR(2,4),RZ=pick([R2/10,R2/2,R2,2*R2,10*R2].map(x=>sig(x,2)));
 const Ui=U*R2/(R1+R2),Ri=par(R1,R2),U2=Ui*RZ/(Ri+RZ);
 return NU(String.raw`Dělič \( U = ${U}\unit{V} \), \( R_1 = ${rT(R1)} \), \( R_2 = ${rT(R2)} \) je zatížený odporem \( R_Z = ${rT(RZ)} \) paralelně k \( R_2 \). Jaké je výstupní napětí \( U_2 \)?`,sig(U2),tol(U2),'V',
  String.raw`Náhradní zdroj: \( U_i = U\dfrac{R_2}{R_1+R_2} = ${tx(Ui)}\unit{V} \), \( R_i = R_1 \parallel R_2 = ${tx(Ri)}\unit{\Omega} \). Pak \( U_2 = U_i\dfrac{R_Z}{R_i + R_Z} = ${tx(Ui)}\cdot\dfrac{${tx(RZ)}}{${tx(Ri)} + ${tx(RZ)}} = ${tx(U2)}\unit{V} \). (Stejně vyjde dělič \( R_1 \) a \( R_2 \parallel R_Z \).)`)});

add('zaklady',0,2,'nahradni',()=>{const U=pick([5,10,12,24]),R1=eR(2,4),R2=eR(2,4),Ui=U*R2/(R1+R2),Ri=par(R1,R2);
 if(R(2))return NU(String.raw`Jaký vnitřní odpor \( R_i \) má náhradní zdroj děliče \( R_1 = ${rT(R1)} \), \( R_2 = ${rT(R2)} \) napájeného ze zdroje \( ${U}\unit{V} \) (výstup na \( R_2 \))? Odpověz v kΩ.`,sig(Ri/1000),tol(Ri/1000),'kΩ',
  String.raw`Zdroj nahradíme zkratem, oba rezistory jsou pak paralelně mezi výstupem a zemí: \( R_i = \dfrac{R_1R_2}{R_1+R_2} = ${tx(Ri/1000)}\unit{k\Omega} \).`);
 const Ik=Ui/Ri*1000;
 return NU(String.raw`Dělič \( R_1 = ${rT(R1)} \), \( R_2 = ${rT(R2)} \) ze zdroje \( ${U}\unit{V} \) napájí nelineární prvek (paralelně k \( R_2 \)). V jakém bodě protne zatěžovací přímka osu proudu – jaký je proud nakrátko \( I_k \)?`,sig(Ik),tol(Ik),'mA',
  String.raw`\( U_i = ${tx(Ui)}\unit{V} \), \( R_i = R_1 \parallel R_2 = ${tx(Ri)}\unit{\Omega} \), \( I_k = U_i/R_i = ${tx(Ik)}\unit{mA} \). Ověření: zkrat výstupu vyřadí \( R_2 \), proud teče jen přes \( R_1 \): \( ${U}/${tx(R1)} = ${tx(U/R1*1000)}\unit{mA} \).`)});

add('zaklady',0,2,'delic-mer',()=>{const n=pick([2,5,10,20,50,100]);
 if(R(2)){const RA=pick([0.5,1,2,5,10,50]),RB=RA/(n-1);return NU(String.raw`Ampérmetr má vnitřní odpor \( ${tx(RA)}\unit{\Omega} \). Jaký bočník zvětší jeho rozsah ${n}×?`,sig(RB),tol(RB),'Ω',
  String.raw`Bočníkem musí téct \( (n-1) \)-násobek proudu měřidla, při stejném napětí tedy \( R_B = \dfrac{R_A}{n-1} = \dfrac{${tx(RA)}}{${n-1}} = ${tx(RB)}\unit{\Omega} \).`)}
 const RV=pick([1,2,5,10,20,100])*1000,RP=(n-1)*RV;return NU(String.raw`Voltmetr má vnitřní odpor \( ${rT(RV)} \). Jaký předřadník zvětší jeho rozsah ${n}×? Odpověz v kΩ.`,sig(RP/1000),tol(RP/1000),'kΩ',
  String.raw`Na předřadníku musí zůstat \( (n-1) \)-násobek napětí měřidla: \( R_P = (n-1)R_V = ${n-1}\cdot ${tx(RV/1000)}\unit{k\Omega} = ${tx(RP/1000)}\unit{k\Omega} \).`)});

add('zaklady',0,2,'delic',()=>{const I=pick([10,20,50,100]),R1=eR(2,3),R2=eR(2,3),I2=I*R1/(R1+R2);
 return NU(String.raw`Proud \( I = ${I}\unit{mA} \) se dělí do dvou paralelních rezistorů \( R_1 = ${rT(R1)} \) a \( R_2 = ${rT(R2)} \). Jaký proud teče rezistorem \( R_2 \)?`,sig(I2),tol(I2),'mA',
  String.raw`Proudy se dělí v poměru vodivostí: \( I_2 = I\dfrac{G_2}{G_1+G_2} = I\dfrac{R_1}{R_1+R_2} = ${I}\cdot\dfrac{${tx(R1)}}{${tx(R1)}+${tx(R2)}} = ${tx(I2)}\unit{mA} \).`)});

add('zaklady',0,2,'nahradni',()=>tfPool([
 ['Dělič se chová jako zdroj stálého napětí, když je zátěž aspoň 10× větší než jeho vnitřní odpor.',1,'Pak výstup klesne nejvýš o 1/11 ≈ 9 %; pro 100× asi o 1 %.'],
 ['Dělič se chová jako zdroj stálého napětí, když je zátěž aspoň 10× menší než jeho vnitřní odpor.',0,'Naopak – malá zátěž by výstup téměř zkratovala. Zátěž 10× menší než \\( R_i \\) dává zdroj (přibližně) stálého proudu.'],
 ['Vnitřní odpor děliče \\( R_1, R_2 \\) napájeného ideálním zdrojem napětí je \\( R_1 \\parallel R_2 \\).',1,'Ideální zdroj napětí se nahradí zkratem, oba rezistory jsou pak paralelně.'],
 ['Vnitřní odpor děliče \\( R_1, R_2 \\) je \\( R_1 + R_2 \\).',0,'Zdroj napětí se při hledání \\( R_i \\) zkratuje, takže \\( R_1 \\) a \\( R_2 \\) jsou paralelně: \\( R_i = R_1 \\parallel R_2 \\).'],
 ['Při \\( R_Z = R_i \\) je výstupní napětí polovinou napětí naprázdno.',1,'\\( U_2 = U_i R_Z/(R_i+R_Z) = U_i/2 \\). Do zátěže jde v tomto bodě největší výkon (výkonové přizpůsobení).'],
 ['Při hledání \\( R_i \\) se ideální proudový zdroj nahradí zkratem.',0,'Proudový zdroj se rozpojí (nekonečný vnitřní odpor), zkratem se nahrazuje zdroj napětí.'],
 ['Théveninův a Nortonův náhradní zdroj téhož obvodu mají stejný vnitřní odpor.',1,'Liší se jen zdrojem: \\( U_i \\) v sérii s \\( R_i \\), nebo \\( I_k = U_i/R_i \\) paralelně s \\( R_i \\).']]));

add('zaklady',0,1,'nahradni-postup',()=>OR('Seřaď kroky výpočtu proudu zátěží metodou náhradního zdroje.',
 ['odpojit zátěž a označit svorky','spočítat napětí naprázdno U_i','zkratovat zdroje napětí a spočítat odpor mezi svorkami R_i','připojit zátěž k náhradnímu zdroji a spočítat proud'],
 'Napřed naprázdno (U_i), pak vnitřní odpor (R_i), nakonec zátěž: I = U_i/(R_i + R_Z).'));

/* ===== nonlinear elements ===== */
add('zaklady',0,1,'nelin',()=>cls([
 ['křemíková dioda','monotónní'],['Zenerova dioda','monotónní'],['varistor','monotónní'],['žárovka','monotónní'],['termistor NTC','monotónní'],
 ['tunelová dioda','typ N'],['tyristor','typ S'],['diak','typ S'],['elektrický oblouk','typ S']],['monotónní','typ N','typ S'],
 x=>`Jaký tvar má VA charakteristika prvku <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}));

add('zaklady',0,2,'nelin',()=>tfPool([
 ['V obvodu s jediným nelineárním prvkem už neplatí princip superpozice.',1,'Superpozice platí jen pro lineární obvody; stačí jeden nelineární prvek.'],
 ['Charakteristika typu N má oblast záporného dynamického odporu.',1,'V této oblasti proud s rostoucím napětím klesá – typicky tunelová dioda.'],
 ['U charakteristiky typu S odpovídá jednomu proudu víc hodnot napětí.',0,'U typu S je to obráceně: jednomu napětí odpovídá víc proudů (tyristor „sepne“). Víc napětí k jednomu proudu má typ N.'],
 ['Odpor vlákna žárovky s rostoucím proudem roste, proto je její charakteristika nelineární.',1,'Vlákno se ohřívá a kov má kladný teplotní součinitel odporu.']]));

add('zaklady',0,3,'primka',()=>{const U=pick([3,5,9,12]),Rr=pick([47,100,220,330,470,1000]),Ik=U/Rr*1000;
 const ask=R(2);return NU(ask?String.raw`Dioda je napájena ze zdroje \( ${U}\unit{V} \) přes odpor \( ${rT(Rr)} \). V jakém bodě protne zatěžovací přímka osu proudu? (proud nakrátko)`:String.raw`Dioda je napájena ze zdroje \( ${U}\unit{V} \) přes odpor \( ${rT(Rr)} \). Jaký proud teče diodou, uvažuješ-li \( U_D = 0{,}7\unit{V} \)?`,
  ask?sig(Ik):sig((U-0.7)/Rr*1000),ask?tol(Ik):tol((U-0.7)/Rr*1000),'mA',
  ask?String.raw`Přímka \( I = (U - U_D)/R \) protíná osu proudu při \( U_D = 0 \): \( I_k = U/R = ${U}/${tx(Rr)} = ${tx(Ik)}\unit{mA} \). Osu napětí protíná v bodě naprázdno \( U_D = ${U}\unit{V} \).`
   :String.raw`\( I_D = \dfrac{U - U_D}{R} = \dfrac{${U} - 0{,}7}{${tx(Rr)}} = ${tx((U-0.7)/Rr*1000)}\unit{mA} \) – průsečík přímky se svislou čarou \( U_D = 0{,}7\unit{V} \).`)});

add('zaklady',0,2,'primka',()=>{const c=pick([
 ['zvýší se napětí zdroje U','posune se rovnoběžně směrem od počátku, pracovní bod se posune po charakteristice nahoru'],
 ['sníží se napětí zdroje U','posune se rovnoběžně směrem k počátku, pracovní bod se posune po charakteristice dolů'],
 ['zvětší se odpor R','otočí se kolem bodu naprázdno a bude plošší, proud klesne'],
 ['zmenší se odpor R','otočí se kolem bodu naprázdno a bude strmější, proud vzroste']]);
 return S(`Dioda je napájena ze zdroje U přes odpor R. Co se stane se zatěžovací přímkou, když se ${c[0]}?`,c[1],
  ['posune se rovnoběžně směrem od počátku, pracovní bod se posune po charakteristice nahoru','posune se rovnoběžně směrem k počátku, pracovní bod se posune po charakteristice dolů','otočí se kolem bodu naprázdno a bude plošší, proud klesne','otočí se kolem bodu naprázdno a bude strmější, proud vzroste','otočí se kolem bodu nakrátko, proud se nezmění'],
  'Přímka prochází body (U; 0) a (0; U/R). Změna U posune oba body stejně (rovnoběžný posun), změna R pohne jen bodem nakrátko U/R – přímka se otočí kolem bodu naprázdno.')});

add('zaklady',0,3,'linearizace',()=>{const U0=pick([0.55,0.6,0.62,0.65]),Rd=pick([0.2,0.3,0.5,1,2]),U=pick([2,3,5,6,9]),Rr=pick([2,5,10,15,22,47]);
 const I=(U-U0)/(Rr+Rd),Ud=U0+Rd*I,askU=R(2);
 return NU(String.raw`Linearizovaný model diody: \( U_0 = ${tx(U0)}\unit{V} \), \( R_d = ${tx(Rd)}\unit{\Omega} \). Dioda je napájena ze zdroje \( ${U}\unit{V} \) přes odpor \( ${rT(Rr)} \). ${askU?'Jaké je napětí na diodě?':'Jaký proud teče diodou?'}`,
  askU?sig(Ud):sig(I),askU?tol(Ud,0.005):tol(I),askU?'V':'A',
  String.raw`Smyčka: \( U = R I + U_0 + R_d I \) → \( I = \dfrac{U - U_0}{R + R_d} = \dfrac{${U} - ${tx(U0)}}{${tx(Rr)} + ${tx(Rd)}} = ${tx(I)}\unit{A} \), \( U_D = U_0 + R_d I = ${tx(Ud)}\unit{V} \).`)});

add('zaklady',0,2,'linearizace',()=>{const I=pick([0.5,1,2,5,10,20]),m=pick([1,1,1.5,2]),rd=m*0.026/I*1000;
 return NU(String.raw`Jaký je dynamický odpor diody v pracovním bodě \( I_D = ${tx(I)}\unit{mA} \), je-li emisní koeficient \( m = ${tx(m)} \)? (\( U_T = 26\unit{mV} \))`,sig(rd),tol(rd),'Ω',
  String.raw`\( r_d = \dfrac{m U_T}{I_D} = \dfrac{${tx(m)}\cdot 26\unit{mV}}{${tx(I)}\unit{mA}} = ${tx(rd)}\unit{\Omega} \).`)});

add('zaklady',0,2,'zjednodus',()=>{const U=pick([9,12,15,20,24]),R1=eR(3,3),R2=eR(2,3);const I=(U-1.4)/R1,IR2=0.7/R2,ID2=I-IR2;
 if(ID2<=0)return NU(String.raw`Zdroj \( ${U}\unit{V} \), odpor \( ${rT(R1)} \) a dvě křemíkové diody v sérii (propustný směr). Jaký proud teče obvodem? (\( U_D = 0{,}7\unit{V} \))`,sig(I*1000),tol(I*1000),'mA',
  String.raw`\( I = \dfrac{U - 2\cdot 0{,}7}{R} = \dfrac{${U} - 1{,}4}{${tx(R1)}} = ${tx(I*1000)}\unit{mA} \).`);
 return NU(String.raw`Zdroj \( ${U}\unit{V} \) napájí přes \( R_1 = ${rT(R1)} \) dvě křemíkové diody v sérii (propustný směr). Paralelně ke druhé diodě je \( R_2 = ${rT(R2)} \). Jaký proud teče druhou diodou? (\( U_D = 0{,}7\unit{V} \))`,sig(ID2*1000),tol(ID2*1000),'mA',
  String.raw`Obě diody vedou: \( I_{R1} = \dfrac{${U} - 0{,}7 - 0{,}7}{${tx(R1)}} = ${tx(I*1000)}\unit{mA} \), \( I_{R2} = \dfrac{0{,}7}{${tx(R2)}} = ${tx(IR2*1000)}\unit{mA} \), diodou D2 teče zbytek \( ${tx(ID2*1000)}\unit{mA} \).`)});

/* ===== two-ports and controlled sources ===== */
add('zaklady',0,2,'dvojbrany',()=>{const P=[['ZNŘN','napěťové zesílení A [–]'],['ZPŘP','proudové zesílení B [–]'],['ZPŘN','strmost gm [S]'],['ZNŘP','přenosový odpor W [Ω]']];
 return R(2)?MT('Přiřaď k řízenému zdroji jeho převod.',P,'ZNŘN: U₂ = A·U₁; ZPŘP: I₂ = B·I₁; ZPŘN: I₂ = g_m·U₁; ZNŘP: U₂ = W·I₁.')
  :cls([['malosignálový model FET','ZPŘN'],['bipolární tranzistor jako zesilovač proudu báze','ZPŘP'],['ideální zesilovač napětí (OZ)','ZNŘN'],['převodník proudu fotodiody na napětí','ZNŘP'],['Π-model BJT se strmostí g_m','ZPŘN']],['ZNŘN','ZPŘP','ZPŘN','ZNŘP'],
   x=>`Kterým řízeným zdrojem se modeluje <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true})});

add('zaklady',0,2,'dvojbrany',()=>tfPool([
 ['Ideální řízený zdroj neodebírá ze vstupního obvodu žádnou energii.',1,'Energii do zátěže dodává napájecí zdroj; řízený zdroj jen určuje její velikost podle vstupu.'],
 ['Převod zdroje proudu řízeného napětím má rozměr vodivosti.',1,'I₂ = S·U₁, S = g_m [S] – strmost.'],
 ['Převod zdroje napětí řízeného proudem je bezrozměrný.',0,'U₂ = W·I₁, W má rozměr odporu [Ω] (přenosový odpor).'],
 ['Index 0 u \\( K_{U0} \\) znamená přenos naprázdno, bez zátěže na výstupu.',1,'Se zátěží je přenos obecně menší (výstupní odpor + zátěž tvoří dělič).'],
 ['V náhradním schématu pro malý signál se napájecí zdroj nahrazuje rozpojením.',0,'Ideální napájecí zdroj má pro střídavý signál nulový vnitřní odpor – nahrazuje se zkratem.']]));

add('zaklady',0,2,'razitka',()=>{const gm=pick([2,4,5,8,10,20]),RD=pick([1,2.2,3.3,4.7,10]),K=-gm*RD;
 return NU(String.raw`Zesilovač s FET: v malosignálovém modelu je ZPŘN se strmostí \( g_m = ${gm}\unit{mS} \), v drainu je odpor \( R_D = ${tx(RD)}\unit{k\Omega} \), výstup naprázdno. Jaký je napěťový přenos \( K_{U0} \)? (se znaménkem)`,sig(K),tol(K),'',
  String.raw`Proud \( g_m u_{GS} \) teče přes \( R_D \) ze země do výstupu, proto \( u_2 = -g_m R_D\,u_{GS} \): \( K_{U0} = -${gm}\unit{mS}\cdot ${tx(RD)}\unit{k\Omega} = ${tx(K)} \). Minus = invertující zesilovač.`)});

/* ===== periodic waveforms ===== */
const WF=[['sinus',{avg:0,arv:2/Math.PI,rms:1/Math.SQRT2},'AVG = 0, ARV = 2U<sub>m</sub>/π, RMS = U<sub>m</sub>/√2'],
 ['dvoucestně usměrněný sinus',{avg:2/Math.PI,arv:2/Math.PI,rms:1/Math.SQRT2},'AVG = ARV = 2U<sub>m</sub>/π, RMS = U<sub>m</sub>/√2'],
 ['jednocestně usměrněný sinus',{avg:1/Math.PI,arv:1/Math.PI,rms:0.5},'AVG = ARV = U<sub>m</sub>/π, RMS = U<sub>m</sub>/2'],
 ['souměrný trojúhelník',{avg:0,arv:0.5,rms:1/Math.sqrt(3)},'AVG = 0, ARV = U<sub>m</sub>/2, RMS = U<sub>m</sub>/√3'],
 ['souměrný obdélník ±U<sub>m</sub>',{avg:0,arv:1,rms:1},'AVG = 0, ARV = RMS = U<sub>m</sub>']];
const QN={avg:'střední hodnotu (AVG)',arv:'střední absolutní hodnotu (ARV)',rms:'efektivní hodnotu (RMS)'};
add('zaklady',0,3,'prubehy',()=>{const [n,k,e]=pick(WF),Um=pick([2,5,10,12,15,24,100,325]),q=pick(['arv','rms','rms','avg']),val=Um*k[q];
 return NU(`Průběh: <b>${n}</b> s amplitudou U<sub>m</sub> = ${Um} V. Urči jeho ${QN[q]}.`,sig(val),val?tol(val):0.01,'V',`${e}. Pro U<sub>m</sub> = ${Um} V: <b>${cz(val)} V</b>.`)});

add('zaklady',0,2,'prubehy',()=>{const P=[['sinus','1,11'],['jednocestně usměrněný sinus','1,57'],['souměrný trojúhelník','1,15'],['souměrný obdélník','1,00']];
 if(R(2))return MT('Přiřaď k průběhu jeho činitel tvaru k_t = RMS/ARV.',P,'sinus π/(2√2) ≈ 1,11; jednocestně usměrněný π/2 ≈ 1,57; trojúhelník 2/√3 ≈ 1,15; obdélník 1.');
 const c=pick([['sinus','1,41'],['jednocestně usměrněný sinus','2,00'],['souměrný trojúhelník','1,73'],['souměrný obdélník','1,00']]);
 return S(`Jaký činitel výkyvu k<sub>v</sub> = U<sub>m</sub>/RMS má průběh <b>${c[0]}</b>?`,c[1],['1,41','2,00','1,73','1,00','1,11','1,57'],'sinus √2 ≈ 1,41; jednocestně usměrněný 2; trojúhelník √3 ≈ 1,73; obdélník 1.')});

add('zaklady',0,2,'prubehy-sinus',()=>{if(R(2)){const U=pick([12,24,50,110,230,400]),Um=U*Math.SQRT2;
  return NU(`Jakou amplitudu má sinusové napětí s efektivní hodnotou ${U} V?`,sig(Um),tol(Um),'V',`U<sub>m</sub> = √2 · U = 1,414 · ${U} = <b>${cz(Um)} V</b>.`)}
 const Um=pick([5,10,12,24]),Dd=pick([10,20,25,40,50]),rms=Um*Math.sqrt(Dd/100);
 return NU(`Obdélníkové impulzy 0 / ${Um} V se střídou ${Dd} %. Jaká je jejich efektivní hodnota?`,sig(rms),tol(rms),'V',`RMS = U<sub>m</sub>·√D = ${Um} · √${fmt(Dd/100,2)} = <b>${cz(rms)} V</b> (střední hodnota je jen D·U<sub>m</sub> = ${cz(Um*Dd/100)} V).`)});

add('zaklady',0,1,'spektrum',()=>tfPool([
 ['Strmější hrany průběhu znamenají ve spektru více vyšších harmonických.',1,'Ostrý skok se dá složit jen z mnoha vysokých kmitočtů.'],
 ['Sinusový průběh má ve spektru jen jednu složku.',1,'Čistý sinus = jen 1. harmonická (případně i stejnosměrná složka, je-li posunutý).'],
 ['Souměrný obdélník obsahuje jen sudé harmonické.',0,'Obsahuje liché harmonické (1., 3., 5. …) s amplitudou klesající jako 1/k.'],
 ['Spektrum signálu se měří osciloskopem v časové oblasti.',0,'Osciloskop měří časový průběh; spektrum ukáže spektrální analyzátor nebo funkce FFT.']]));

/* ===== RC / CR ===== */
add('zaklady',0,2,'rc',()=>{const Rr=eR(2,4),C=pick([1,2.2,4.7,10,22,47,100]),u=pick(['nF','nF','µF']),Cv=C*(u==='nF'?1e-9:1e-6),f=1/(2*Math.PI*Rr*Cv);
 return NU(String.raw`Integrační článek RC má \( R = ${rT(Rr)} \) a \( C = ${tx(C)}\unit{${u==='nF'?'nF':'\mu F'}} \). Jaký je jeho mezní kmitočet \( f_{mez} \)?`,sig(f),tol(f),'Hz',
  String.raw`\( f_{mez} = \dfrac{1}{2\pi RC} = \dfrac{1}{2\pi\cdot ${tx(Rr)}\cdot ${tx(Cv)}} = ${tx(f)}\unit{Hz} \). Časová konstanta \( T = RC = ${tx(Rr*Cv*1000)}\unit{ms} \).`)});

add('zaklady',0,2,'rc-zatez',()=>{const Rr=pick([1,2.2,4.7,10])*1000,k=pick([0.5,1,2,10]),RZ=Rr*k,C=pick([10,22,47,100]),T0=Rr*C*1e-3,T=par(Rr,RZ)*C*1e-3,cr=R(2);
 return NU(String.raw`${cr?'Derivační článek CR':'Integrační článek RC'} má \( R = ${rT(Rr)} \), \( C = ${C}\unit{nF} \) a na výstupu zátěž \( R_Z = ${rT(RZ)} \). Jaká je časová konstanta se zátěží? Odpověz v µs.`,sig(T),tol(T),'µs',
  String.raw`Bez zátěže \( T = RC = ${tx(T0)}\unit{\mu s} \). Zátěž je paralelně k ${cr?'odporu R':'kondenzátoru, kondenzátor „vidí“ Théveninův odpor'} \( R \parallel R_Z = ${tx(par(Rr,RZ))}\unit{\Omega} \), takže \( T = (R \parallel R_Z)C = ${tx(T)}\unit{\mu s} \).`)});

add('zaklady',0,2,'rc',()=>tfPool([
 ['Integrační článek RC je dolní propust.',1,'Výstup na kondenzátoru: nízké kmitočty projdou, nad f_mez přenos klesá −20 dB/dek.'],
 ['Derivační článek CR propouští stejnosměrnou složku.',0,'Kondenzátor v sérii stejnosměrnou složku nepropustí – CR je horní propust (vazební článek).'],
 ['Na mezním kmitočtu je přenos obou článků 0,707 (−3 dB).',1,'|K_U| = 1/√2; fáze −45° u RC a +45° u CR.'],
 ['Kondenzátor se přes odpor nabije za jednu časovou konstantu na 63 %.',1,'1 − e⁻¹ ≈ 0,632; za 5T je nabitý prakticky úplně (99,3 %).'],
 ['Obdélník s periodou mnohem kratší než T = RC změní integrační článek přibližně v trojúhelník.',1,'Kondenzátor se v každé půlperiodě nabíjí a vybíjí jen začátkem exponenciály, která je skoro přímka.'],
 ['Obdélník s periodou mnohem delší než T = RC změní derivační článek přibližně v trojúhelník.',0,'Derivační článek z něj udělá krátké špičky v místech hran; trojúhelník dává integrační článek při periodě mnohem kratší než T.'],
 ['Zátěž připojená na výstup článku RC prodlouží jeho časovou konstantu.',0,'Zkrátí ji: kondenzátor se nabíjí přes R ∥ R_Z, což je menší odpor než R.']]));

/* ===================== 2. PASSIVE COMPONENTS ===================== */
const E24=[1,1.1,1.2,1.3,1.5,1.6,1.8,2,2.2,2.4,2.7,3,3.3,3.6,3.9,4.3,4.7,5.1,5.6,6.2,6.8,7.5,8.2,9.1];
const rTxt=r=>r>=1e6?`${cz(r/1e6,3)} MΩ`:r>=1e3?`${cz(r/1e3,3)} kΩ`:`${cz(r,3)} Ω`;   /* plain-text resistor value */
const cTxt=c=>c>=1e-6?`${cz(c*1e6,3)} µF`:c>=1e-9?`${cz(c*1e9,3)} nF`:`${cz(c*1e12,3)} pF`;

add('pasivni',0,2,'rady',()=>{const P=[['E6','±20 %'],['E12','±10 %'],['E24','±5 %'],['E48','±2 %'],['E96','±1 %']];
 if(R(2))return MT('Přiřaď k řadě jmenovitých hodnot její toleranci.',sample(P,4),'E6 ±20 %, E12 ±10 %, E24 ±5 %, E48 ±2 %, E96 ±1 %, E192 ±0,5 % – čím víc hodnot v dekádě, tím menší tolerance.');
 const p=pick(P);return S(`Jakou toleranci mají součástky řady <b>${p[0]}</b>?`,p[1],P.map(x=>x[1]).concat(['±0,5 %']),'Počet hodnot v dekádě a tolerance jsou svázané tak, aby se intervaly sousedních hodnot zhruba dotýkaly.')});

add('pasivni',0,2,'rady',()=>{const E12=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2],good=pick(E12),dec=pick([1,10,100,1000,10000]);
 const bad=sample([1.1,1.3,1.6,2,2.4,3,3.6,4.3,5.1,6.2,7.5,9.1,2.5,4,5,6,8],3);
 return S('Která hodnota odporu patří do řady E12?',rTxt(good*dec),bad.map(b=>rTxt(b*dec)),`E12: 1,0 1,2 1,5 1,8 2,2 2,7 3,3 3,9 4,7 5,6 6,8 8,2 (× dekáda). Hodnoty jako 1,1, 1,3, 2,0, 5,1 jsou až v E24; 2,5, 4, 5 a 8 nejsou v řadách E vůbec.`)});

add('pasivni',0,3,'rady',()=>{const m=pick(E24),e=R(7),r=sig(m*10**e,3);
 const kind=pick(['alfa','3','4']);
 let code,how;
 if(kind==='alfa'){const pfx=r>=1e6?['M',1e6]:r>=1e3?['k',1e3]:['R',1];const x=String(sig(r/pfx[1],3));code=x.includes('.')?x.replace('.',pfx[0]):x+pfx[0];if(code.startsWith('0'))code=code.slice(1);how=`Písmeno ${pfx[0]} stojí na místě desetinné čárky a určuje násobek.`}
 else if(kind==='3'){const d=Math.round(m*10),ex=Math.round(Math.log10(r/d));if(ex<0){code=String(m).replace('.','R');how='R = desetinná čárka v ohmech.'}else{code=`${d}${ex}`;how=`Dvě platné číslice ${d} a exponent ${ex}: ${d} · 10^${ex} Ω.`}}
 else{const d=Math.round(m*100),ex=Math.round(Math.log10(r/d));if(ex<0){code=(String(m*10).includes('.')?String(m*10).replace('.','R'):String(m*10)+'R0');how='R = desetinná čárka v ohmech, čtyři znaky.'}else{code=`${d}${ex}`;how=`Tři platné číslice ${d} a exponent ${ex}: ${d} · 10^${ex} Ω.`}}
 const wrong=uniq([r*10,r/10,r*100,r/100,m*10**((e+2)%7)].map(x=>rTxt(sig(x,3)))).filter(x=>x!==rTxt(r));
 return S(`Rezistor je označen kódem <b>${esc(code)}</b>. Jaký má odpor?`,rTxt(r),wrong,`${how} Výsledek: <b>${rTxt(r)}</b>.`)});

add('pasivni',0,2,'rady',()=>{const d=pick([10,15,22,33,47,68,12,18,27,39,56,82]),e=pick([0,1,2,3,4,5]),t=pick([['J','±5 %'],['K','±10 %'],['M','±20 %'],['Z','+80 / −20 %']]),Cp=d*10**e;
 if(R(2))return NU(`Keramický kondenzátor je označen <b>${d}${e}${t[0]}</b>. Jaká je jeho kapacita v nF?`,Cp/1000,Math.max(Cp/1000*0.005,1e-6),'nF',`Dvě platné číslice ${d}, násobitel 10^${e}, základ pF: ${d} · 10^${e} pF = ${cz(Cp,3)} pF = <b>${cz(Cp/1000,3)} nF</b>; ${t[0]} = tolerance ${t[1]}.`);
 return S(`Co znamená písmeno <b>${t[0]}</b> v kódu kondenzátoru ${d}${e}${t[0]}?`,`tolerance ${t[1]}`,['tolerance ±5 %','tolerance ±10 %','tolerance ±20 %','tolerance +80 / −20 %','jmenovité napětí 50 V','teplotní součinitel C0G'],`Písmeno za číselným kódem je tolerance: J ±5 %, K ±10 %, M ±20 %, Z +80/−20 %.`)});

add('pasivni',0,2,'rady-znaceni',()=>{const C=['černá','hnědá','červená','oranžová','žlutá','zelená','modrá','fialová','šedá','bílá'];
 const a=1+R(9),b=R(10),mul=R(6),tol=pick([['zlatá','±5 %'],['stříbrná','±10 %'],['hnědá','±1 %']]),r=(a*10+b)*10**mul;
 const wrong=uniq([r*10,r/10,(b*10+a)*10**mul,(a*10+b)*10**((mul+1)%6)].filter(x=>x>=1).map(x=>rTxt(x)+' '+tol[1])).filter(x=>x!==rTxt(r)+' '+tol[1]);
 return S(`Rezistor má proužky <b>${C[a]} – ${C[b]} – ${C[mul]} – ${tol[0]}</b>. Jaká je jeho hodnota?`,rTxt(r)+' '+tol[1],wrong,`1. a 2. proužek = číslice ${a} a ${b}, 3. = násobitel 10^${mul}, 4. = tolerance ${tol[1]}: ${a}${b} · 10^${mul} Ω = <b>${rTxt(r)}</b>.`)});

add('pasivni',0,1,'rady-znaceni',()=>{const P=[['0402','1,0 × 0,5 mm'],['0603','1,6 × 0,8 mm'],['0805','2,0 × 1,25 mm'],['1206','3,2 × 1,6 mm'],['2512','6,3 × 3,2 mm']];
 return R(2)?MT('Přiřaď ke kódu velikosti SMD pouzdra (v palcích) jeho rozměr.',sample(P,4),'Kód = délka a šířka v setinách palce: 0603 = 0,06 × 0,03 in ≈ 1,6 × 0,8 mm.')
  :MT('Přiřaď k teplotnímu rozsahu jeho označení.',[['0 až +70 °C','spotřební (commercial)'],['−40 až +85 °C','průmyslový (industrial)'],['−55 až +125 °C','vojenský (military, extended)']],'Spotřební elektronika 0–70 °C, průmyslová −40 (−25) až +85 °C, vojenská −55 až +125 °C.')});

add('pasivni',1,3,'rezistory-param',()=>{const Rr=pick([10,22,47,100,220,470,1000,2200]),U=pick([5,9,12,15,24]),P=U*U/Rr,Ps=[0.125,0.25,0.5,1,2,5,10];
 const need=Ps.find(p=>p>=2*P);
 if(!need||R(2))return NU(`Na rezistoru ${rTxt(Rr)} je trvale napětí ${U} V. Jaký výkon se na něm ztrácí?`,sig(P,3),tol(P),'W',`P = U²/R = ${U}² / ${Rr} = <b>${cz(P,3)} W</b>. Jmenovité zatížení se volí s rezervou (aspoň 1,5–2×).`);
 return S(`Na rezistoru ${rTxt(Rr)} je trvale napětí ${U} V. Jaké nejmenší jmenovité zatížení zvolíš, chceš-li rezervu aspoň 2×?`,`${cz(need)} W`,Ps.map(p=>`${cz(p)} W`),`P = U²/R = ${cz(P,3)} W, s rezervou 2× aspoň ${cz(2*P,3)} W → nejbližší vyšší řada: <b>${cz(need)} W</b>.`)});

add('pasivni',1,2,'rezistory-param',()=>{const R0=pick([100,1000,4700,10000,100000]),a=pick([25,50,100,200]),dT=pick([20,40,50,60,80]),dR=R0*a*1e-6*dT;
 return NU(`Rezistor ${rTxt(R0)} má TKR ${a} ppm/K. O kolik ohmů se změní jeho odpor, ohřeje-li se o ${dT} K?`,sig(dR,3),tol(dR),'Ω',`ΔR = R · α · Δϑ = ${R0} · ${a}·10⁻⁶ · ${dT} = <b>${cz(dR,3)} Ω</b> (${cz(a*dT*1e-4,3)} %).`)});

add('pasivni',1,2,'rezistory-param',()=>{const Rr=pick([100e3,220e3,470e3,1e6,2.2e6]),Pn=pick([0.25,0.5,0.6]),Un=pick([200,250,350]),Up=Math.sqrt(Pn*Rr),Um=Math.min(Up,Un);
 return NU(`Rezistor ${rTxt(Rr)} má jmenovité zatížení ${cz(Pn)} W a mezní napětí ${Un} V. Jaké nejvyšší trvalé napětí na něj smíš přiložit?`,sig(Um,3),tol(Um),'V',`Z výkonu: U = √(P·R) = √(${cz(Pn)} · ${Rr}) = ${cz(Up,3)} V. Mezní napětí je ${Un} V → platí menší z obou: <b>${cz(Um,3)} V</b>.${Up>Un?' U velkých odporů omezí dřív napětí než výkon.':''}`)});

const RTYPES=[['drátový','velký výkon, ale indukční – nevhodný pro vyšší kmitočty'],['uhlíkový vrstvový','levný, horší stabilita, vyšší TKR a šum'],['hmotový','odolný energetickým impulzům, nestabilní hodnota'],
 ['metalizovaný','TKR 50–100 ppm/K, stabilní, skoro bez indukčnosti'],['metaloxidový','vysoká provozní teplota a odolnost impulzům'],['SMD tlustovrstvý','nejlevnější a nejběžnější, tolerance 1–5 %'],
 ['SMD tenkovrstvý','tolerance až 0,05 %, nízký šum'],['fóliový','tolerance 0,01 %, TKR pod 1 ppm/K']];
add('pasivni',1,3,'rezistory-druhy',()=>R(2)?MT('Přiřaď ke konstrukci rezistoru typickou vlastnost.',sample(RTYPES,4),RTYPES.map(x=>x.join(': ')).join('<br>'))
 :(()=>{const p=pick(RTYPES);return S(`Která vlastnost je typická pro rezistor <b>${p[0]}</b>?`,p[1],RTYPES.map(x=>x[1]),RTYPES.map(x=>x.join(': ')).join('<br>'))})());

add('pasivni',0,1,'rezistory-promenne',()=>{const P=[['B (N)','lineární'],['A (G)','logaritmický'],['C (E)','exponenciální']];const p=pick(P);
 return S(`Jaký průběh odporu má potenciometr s písmenem <b>${p[0]}</b>?`,p[1],P.map(x=>x[1]),'B (N) lineární, A (G) logaritmický (hlasitost – ucho vnímá logaritmicky), C (E) exponenciální.',{keep:false})});

add('pasivni',1,2,'kondenzatory',()=>{const er=pick([2.2,3,4,10,100]),S0=pick([1,2,5,10,20])*1e-4,d=pick([5,10,20,50])*1e-6,C=8.854e-12*er*S0/d;
 return NU(`Deskový kondenzátor: plocha ${cz(S0*1e4)} cm², dielektrikum tloušťky ${cz(d*1e6)} µm s ε<sub>r</sub> = ${cz(er)}. Jaká je jeho kapacita v nF? (ε₀ = 8,854 · 10⁻¹² F/m)`,sig(C*1e9,3),tol(C*1e9),'nF',
  `C = ε₀ε<sub>r</sub> S/d = 8,854·10⁻¹² · ${cz(er)} · ${cz(S0)} / ${cz(d)} = <b>${cz(C*1e9,3)} nF</b>.`)});

add('pasivni',1,2,'kondenzatory',()=>{const C=pick([100e-9,1e-6,10e-6,100e-6]),Rp=pick([1e6,1e7,1e8,1e9]),f=pick([50,100,1000]),t=1/(2*Math.PI*f*Rp*C);
 return NU(`Kondenzátor ${cTxt(C)} má (paralelní) izolační odpor ${rTxt(Rp)}. Jaký je jeho ztrátový činitel tg δ při ${f} Hz?`,sig(t,3),tol(t),'',`tg δ = 1/(ωR<sub>p</sub>C) = 1/(2π · ${f} · ${cz(Rp)} · ${cz(C)}) = <b>${cz(t,3)}</b>.`)});

add('pasivni',1,3,'parazity',()=>{const [n,C,L]=pick([['MLCC 100 nF',100e-9,0.6e-9],['MLCC 1 µF',1e-6,0.8e-9],['elektrolyt 100 µF',100e-6,8e-9],['elektrolyt 1000 µF',1000e-6,15e-9],['tantal 10 µF',10e-6,2e-9]]),f=1/(2*Math.PI*Math.sqrt(L*C));
 return NU(`Kondenzátor ${n} má ESL ${cz(L*1e9)} nH. Na jakém kmitočtu je jeho vlastní rezonance (v kHz)? Co se děje nad ní?`,sig(f/1000,3),tol(f/1000),'kHz',`f<sub>r</sub> = 1/(2π√(ESL·C)) = <b>${cz(f/1000,3)} kHz</b>. Nad f<sub>r</sub> převládne ESL – kondenzátor se chová jako indukčnost a jeho impedance roste.`)});

add('pasivni',1,2,'civky',()=>{const L=pick([1e-6,10e-6,100e-6,1e-3]),Rs=pick([0.01,0.05,0.2,1,5]),f=pick([1e3,1e4,1e5,1e6]),Q=2*Math.PI*f*L/Rs;
 return NU(`Cívka ${L>=1e-3?cz(L*1e3)+' mH':cz(L*1e6)+' µH'} má odpor vinutí ${cz(Rs)} Ω. Jaký je její činitel jakosti při ${f>=1e6?cz(f/1e6)+' MHz':cz(f/1e3)+' kHz'}?`,sig(Q,3),tol(Q),'',`Q = ωL/R<sub>s</sub> = 2π · ${cz(f)} · ${cz(L)} / ${cz(Rs)} = <b>${cz(Q,3)}</b>.`)});

add('pasivni',1,2,'civky',()=>{const L=pick([1e-6,10e-6,100e-6,1e-3]),Cp=pick([0.5,2,5,20])*1e-12,f=1/(2*Math.PI*Math.sqrt(L*Cp));
 return NU(`Cívka ${L>=1e-3?cz(L*1e3)+' mH':cz(L*1e6)+' µH'} má mezizávitovou kapacitu ${cz(Cp*1e12)} pF. Do jakého kmitočtu (vlastní rezonance, v MHz) se chová jako indukčnost?`,sig(f/1e6,3),tol(f/1e6),'MHz',`f<sub>r</sub> = 1/(2π√(LC<sub>p</sub>)) = <b>${cz(f/1e6,3)} MHz</b>; nad ní je reaktance cívky kapacitní.`)});

const CTYPES=[['hliníkový elektrolyt','velká kapacita, polarizovaný, omezená životnost'],['keramický C0G (třída I)','stabilní, lineární, malá kapacita'],['keramický X7R (třída II)','kapacita závisí na napětí a teplotě (±15 %)'],
 ['tantalový','malé ESR v SMD, citlivý na přepětí'],['fóliový polypropylenový','malé ztráty, vysoké napětí, samoregenerace (metalizovaný)'],['slídový','velmi stabilní, do 10 nF, pro rezonanční obvody'],
 ['superkapacitor','tisíce F při 2,7 V, krátkodobá záloha'],['bezpečnostní třídy Y','mezi fází a ochranným vodičem, vydrží rázy kV']];
add('pasivni',1,3,'kondenzatory-druhy',()=>R(2)?MT('Přiřaď k druhu kondenzátoru typickou vlastnost.',sample(CTYPES,4),CTYPES.map(x=>x.join(': ')).join('<br>'))
 :(()=>{const p=pick(CTYPES);return S(`Která vlastnost je typická pro kondenzátor <b>${p[0]}</b>?`,p[1],CTYPES.map(x=>x[1]),CTYPES.map(x=>x.join(': ')).join('<br>'))})());

add('pasivni',1,2,'keramika',()=>{const P=[['X7R','−55 až +125 °C, změna kapacity ±15 %'],['X5R','−55 až +85 °C, změna kapacity ±15 %'],['Y5V','−30 až +85 °C, změna kapacity +22 / −82 %'],['C0G (NP0)','teplotní součinitel 0 ± 30 ppm/K']];
 const p=pick(P);return S(`Co znamená označení keramiky <b>${p[0]}</b>?`,p[1],P.map(x=>x[1]).concat(['−25 až +70 °C, změna kapacity ±5 %']),'Třída II: dolní teplota, horní teplota, změna kapacity (X7R, X5R, Y5V). Třída I: kód teplotního součinitele (C0G = 0 ± 30 ppm/K).')});

add('pasivni',1,3,'kondenzatory',()=>tfPool([
 ['Hliníkový elektrolytický kondenzátor se při přepólování může zničit.',1,'Je polarizovaný – oxidová vrstva (dielektrikum) je jen na anodě.'],
 ['Keramický kondenzátor X7R má stejnou kapacitu bez ohledu na stejnosměrné napětí.',0,'Feroelektrická keramika třídy II ztrácí kapacitu se stejnosměrným napětím (DC bias), nezávislá je jen třída I (C0G).'],
 ['Nad vlastní rezonancí se kondenzátor chová jako indukčnost.',1,'Převládne ESL, impedance s kmitočtem roste.'],
 ['ESR kondenzátoru způsobuje jeho ohřev a zvlnění napětí při průchodu střídavého proudu.',1,'Ztráty I²·ESR; ve spínaných zdrojích je ESR často důležitější než kapacita.'],
 ['Čím větší ztrátový činitel tg δ, tím kvalitnější kondenzátor.',0,'Naopak – ideální kondenzátor má tg δ = 0.'],
 ['Metalizovaný fóliový kondenzátor se po průrazu může sám obnovit.',1,'Průraz vypálí tenké pokovení v okolí místa poruchy a izolace se obnoví (za cenu malého úbytku kapacity).'],
 ['Kondenzátor třídy X se zapojuje mezi fázi a ochranný vodič.',0,'Mezi fázi a PE patří třída Y (její vada by mohla způsobit úraz); X se zapojuje mezi fáze nebo fázi a nulový vodič.'],
 ['Elektrolytické kondenzátory stárnou – elektrolyt vysychá a roste ESR.',1,'Proto mají životnost v hodinách při 85 nebo 105 °C a bývají nejčastější příčinou poruch zdrojů.']]));

add('pasivni',1,2,'civky-jadra',()=>cls([
 ['síťový transformátor 50 Hz','křemíková ocel (plechy)'],['transformátor spínaného zdroje 100 kHz','ferit Mn-Zn'],['širokopásmová vf tlumivka 100 MHz','ferit Ni-Zn'],['feritová perla proti rušení','ferit Ni-Zn'],
 ['laděná cívka vf oscilátoru s malou indukčností','vzduch'],['tlumivka spínaného zdroje s rozloženou mezerou','práškové jádro']],['křemíková ocel (plechy)','ferit Mn-Zn','ferit Ni-Zn','vzduch','práškové jádro'],
 x=>`Jaký materiál jádra je vhodný pro <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`));

add('pasivni',1,2,'civky',()=>tfPool([
 ['Při překročení proudu, kdy se jádro nasytí, indukčnost cívky prudce klesne.',1,'Nasycené jádro už nezvyšuje magnetický tok – permeabilita klesá k µ₀.'],
 ['Činitel jakosti cívky je převrácená hodnota ztrátového činitele.',1,'Q = 1/tg δ = ωL/R_s.'],
 ['Skin efekt snižuje odpor vodiče na vysokých kmitočtech.',0,'Zvyšuje ho – proud teče jen tenkou vrstvou u povrchu, efektivní průřez klesá. Proto se používá vf lanko.'],
 ['Toroidní cívka má menší rozptylové pole než válcová.',1,'Magnetické pole zůstává převážně uvnitř prstencového jádra.'],
 ['Nad vlastní rezonancí se cívka chová jako kondenzátor.',1,'Převládne mezizávitová kapacita C_p.'],
 ['Ferit Mn-Zn je vhodný pro tlumivky do stovek MHz.',0,'Mn-Zn má velkou permeabilitu, ale je pro desítky až stovky kHz; na stovky MHz je Ni-Zn.']]));

add('pasivni',1,2,'parazity',()=>{const c=pick([
 ['rezistor 10 Ω na kmitočtu 1 GHz','indukčnost přívodů'],['rezistor 10 MΩ na kmitočtu 10 MHz','paralelní kapacita'],['elektrolyt 1000 µF na kmitočtu 1 MHz','sériová indukčnost ESL'],
 ['cívka 10 mH na kmitočtu 10 MHz','mezizávitová kapacita'],['keramický C 100 nF na nízkém kmitočtu 50 Hz','vlastní kapacita (chová se ideálně)']]);
 return S(`Co nejvíc určí impedanci součástky <b>${c[0]}</b>?`,c[1],['indukčnost přívodů','paralelní kapacita','sériová indukčnost ESL','mezizávitová kapacita','vlastní kapacita (chová se ideálně)','izolační odpor dielektrika'],
  'Malé R na vf: ωL přívodů převýší R. Velké R: 1/(ωC) parazitní kapacity klesne pod R. Velký elektrolyt nad rezonancí: ESL. Velká cívka nad rezonancí: C_p.')});
}
