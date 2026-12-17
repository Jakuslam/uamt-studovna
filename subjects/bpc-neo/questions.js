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

topics({zaklady:'Opakování obvodů',pasivni:'Pasivní součástky',chlazeni:'Chlazení',pn:'Přechod PN',diody:'Diody',usmernovace:'Usměrňovače',bjt:'Bipolární tranzistor',bjtmodel:'Model BJT',fet:'Unipolární tranzistor'});
sections({zaklady:'Opakování obvodů',delic:'Dělič napětí a proudu','delic-mer':'Bočník a předřadník',nahradni:'Náhradní zdroj','nahradni-postup':'Postup: náhradní zdroj',
 nelin:'Nelineární prvky',primka:'Zatěžovací přímka',linearizace:'Linearizace',zjednodus:'Obvod s více diodami',dvojbrany:'Dvojbrany a řízené zdroje',razitka:'Malosignálové schéma',
 prubehy:'Střední a efektivní hodnota','prubehy-sinus':'Odvození pro sinus',spektrum:'Průběh a spektrum',rc:'Článek RC a CR','rc-zatez':'Zátěž na výstupu článku',
 pasivni:'Pasivní součástky',rady:'Řady hodnot a značení','rady-znaceni':'Barevný kód a pouzdra',rezistory:'Rezistory','rezistory-param':'Parametry rezistorů','rezistory-druhy':'Konstrukce rezistorů','rezistory-promenne':'Potenciometry a trimry',
 kondenzatory:'Kondenzátory','kondenzatory-druhy':'Druhy kondenzátorů',keramika:'Kódy keramiky',civky:'Cívky','civky-jadra':'Jádra cívek','civky-konstrukce':'Konstrukce cívek',parazity:'Náhradní modely součástek',
 chlazeni:'Chlazení',teplo:'Mechanismy odvodu tepla',zpusoby:'Způsoby chlazení',analogie:'Analogie tepelného a elektrického obvodu','tepelna-kapacita':'Tepelná kapacita',obvod:'Tepelný obvod součástky',postup:'Postup výpočtu chlazení',derating:'Derating',chladice:'Chladiče',styk:'Styk pouzdra s chladičem',dps:'Chlazení přes DPS',
 pn:'Přechod PN',polovodice:'Vodič, polovodič, izolant',pasy:'Pásový model',vlastni:'Vlastní polovodič',primesi:'Příměsi: typ N a P','pn-rovnovaha':'Přechod PN bez napětí','difuzni-napeti':'Šířka vyprázdněné oblasti','pn-predpeti':'Přechod PN s předpětím',kapacity:'Kapacity přechodu','kov-polovodic':'Přechod kov–polovodič',
 diody:'Diody',va:'VA charakteristika diody','va-teplota':'Teplotní závislost diody',parametry:'Katalogové parametry diod',model:'Náhradní model diody',pruraz:'Průraz diody',zotaveni:'Doba zotavení',typy:'Druhy diod',
 usmernovace:'Usměrňovače',jednopulzni:'Jednopulzní usměrňovač',dvoupulzni:'Dvoupulzní uzlový usměrňovač',mustek:'Můstkový usměrňovač',kondenzator:'Sběrný kondenzátor',vyhlazeni:'Vyhlazovací filtry',nasobic:'Násobič napětí','nasobic-dalsi':'Další zapojení s diodami',dspinac:'Diodový spínač',tvarovace:'Ořezávače a upínače',zener:'Stabilizátor se ZD',
 bjt:'Bipolární tranzistor',princip:'Tranzistorový jev','zapojeni-bjt':'Zapojení SE, SB, SC',rezimy:'Pracovní režimy BJT',charakteristiky:'Charakteristiky BJT',early:'Earlyho jev',darlington:'Darlington a Sziklai','pruraz-bjt':'Průrazy BJT',mezni:'Mezní parametry a SOA',zbytkove:'Zbytkové proudy',ft:'Mezní a tranzitní kmitočet',
 bjtmodel:'Model BJT',hparam:'h-parametry',pimodel:'Π- a T-model',giacoletto:'Giacolettův model',ebers:'Ebersův–Mollův model',prepocty:'Přepočty parametrů','prepocty-sb':'Přepočet na SB a SC',
 fet:'Unipolární tranzistor',jfet:'JFET',mosfet:'MOSFET',fetchar:'Charakteristiky a režimy FET',fetbod:'Pracovní bod FET',fetmodel:'Malosignálový model FET',mospruraz:'Průrazy MOS',soa:'SOA MOSFET a BJT',srovnani:'FET proti BJT',igbt:'IGBT'});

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

/* ===== 3. cooling (thermal circuit) ===== */
const TJ=[125,150,175],TA=[25,30,35,40,45];
const Rt=(n,s='')=>String.raw`R_{th\,${n}}${s}`;             /* R<sub>th</sub>,jc etc. in TeX */
const kw=x=>`${tx(x,3)}\\unit{K/W}`,dc=x=>`${tx(x)}\\unit{°C}`;
const retry=(f,ok)=>{for(let i=0;i<200;i++){const r=f();if(ok(r))return r}return f()};

add('chlazeni',1,3,'obvod',()=>{const r=retry(()=>({P:pick([2,3,5,6,8,10,12,15,20,25]),Ta:pick(TA),jc:pick([0.5,1,1.5,2,2.5,3,4]),ch:pick([0.1,0.2,0.3,0.5,0.8]),ha:pick([1,1.5,2,2.5,3,4,5,6])}),r=>r.P*(r.jc+r.ch+r.ha)<=120);
 const {P,Ta,jc,ch,ha}=r,Th=Ta+P*ha,Tc=Th+P*ch,Tj=Tc+P*jc,q=pick(['j','j','c','h']);
 const what={j:['čipu (přechodu) \\( T_j \\)',Tj],c:['pouzdra \\( T_c \\)',Tc],h:['chladiče \\( T_h \\)',Th]}[q];
 return NU(String.raw`Součástka se ztrátovým výkonem \( P = ${tx(P)}\unit{W} \) je na chladiči: \( ${Rt('jc')} = ${kw(jc)} \), \( ${Rt('ch')} = ${kw(ch)} \), \( ${Rt('ha')} = ${kw(ha)} \), okolí \( T_a = ${dc(Ta)} \). Jaká je teplota ${what[0]}?`,sig(what[1]),tol(what[1]),'°C',
  String.raw`Teploty se počítají od okolí jako napětí v uzlech: \( T_h = T_a + P\,${Rt('ha')} = ${Ta} + ${tx(P)}\cdot${tx(ha)} = ${dc(Th)} \), \( T_c = T_h + P\,${Rt('ch')} = ${dc(Tc)} \), \( T_j = T_c + P\,${Rt('jc')} = ${dc(Tj)} \).`)});

add('chlazeni',1,3,'postup',()=>{const Tjm=pick(TJ),Ta=pick(TA),ja=pick([35,40,50,62.5,80,100,150,200,250]),P=(Tjm-Ta)/ja;
 if(R(2))return NU(String.raw`Součástka bez chladiče má \( T_{j\,max} = ${Tjm}\unit{°C} \) a \( ${Rt('ja')} = ${kw(ja)} \). Jaký nejvyšší ztrátový výkon smí trvale mít při teplotě okolí \( ${dc(Ta)} \)?`,sig(P,3),tol(P),'W',
  String.raw`\( P_{max} = \dfrac{T_{j\,max} - T_a}{${Rt('ja')}} = \dfrac{${Tjm} - ${Ta}}{${tx(ja)}} = ${tx(P,3)}\unit{W} \).`);
 const jc=pick([2,3,5,8,12,20]),ca=sig(ja-jc,3);
 return NU(String.raw`Katalog udává \( ${Rt('jc')} = ${kw(jc)} \) a \( ${Rt('ca')} = ${kw(ca)} \) (pouzdro–okolí bez chladiče), \( T_{j\,max} = ${Tjm}\unit{°C} \). Jaký výkon součástka bez chladiče unese při \( T_a = ${dc(Ta)} \)?`,sig((Tjm-Ta)/(jc+ca),3),tol((Tjm-Ta)/(jc+ca)),'W',
  String.raw`Bez chladiče jsou v sérii jen dva odpory: \( ${Rt('ja')} = ${tx(jc)} + ${tx(ca)} = ${kw(jc+ca)} \), \( P_{max} = \dfrac{${Tjm} - ${Ta}}{${tx(jc+ca)}} = ${tx((Tjm-Ta)/(jc+ca),3)}\unit{W} \).`)});

add('chlazeni',1,3,'postup',()=>{const r=retry(()=>({Tjm:pick(TJ),Ta:pick(TA),P:pick([5,8,10,12,15,20,25,30,40]),jc:pick([0.5,0.8,1,1.5,2,2.5,3]),ch:pick([0.1,0.2,0.3,0.5])}),r=>(r.Tjm-r.Ta)/r.P-r.jc-r.ch>=0.3);
 const {Tjm,Ta,P,jc,ch}=r,Rs=(Tjm-Ta)/P,ha=Rs-jc-ch;
 return NU(String.raw`Tranzistor bude mít ztrátový výkon \( ${P}\unit{W} \); \( T_{j\,max} = ${Tjm}\unit{°C} \), \( ${Rt('jc')} = ${kw(jc)} \), styk s chladičem \( ${Rt('ch')} = ${kw(ch)} \), okolí až \( ${dc(Ta)} \). Jaký největší tepelný odpor \( ${Rt('ha')} \) smí mít chladič?`,sig(ha,3),tol(ha),'K/W',
  String.raw`Dovolený celkový odpor \( R_{th} = \dfrac{T_{j\,max} - T_a}{P} = \dfrac{${Tjm} - ${Ta}}{${P}} = ${kw(Rs)} \). Na chladič zbývá \( ${Rt('ha')} \le ${tx(Rs,3)} - ${tx(jc)} - ${tx(ch)} = ${kw(ha)} \).`)});

add('chlazeni',1,2,'postup',()=>{const Uo=pick([3.3,5,9,12,15]),Ui=sig(Uo+pick([2,3,5,8,10,13]),3),I=pick([0.05,0.1,0.15,0.2,0.3,0.5,1]),P=(Ui-Uo)*I,Tjm=125,ja=pick([50,60,62.5,80]),Ta=pick(TA),Tj=Ta+P*ja;
 if(R(2))return NU(String.raw`Lineární stabilizátor \( ${tx(Uo)}\unit{V} \) je napájený \( ${tx(Ui)}\unit{V} \) a dodává \( ${tx(I)}\unit{A} \). Bez chladiče má \( ${Rt('ja')} = ${kw(ja)} \). Jaká bude teplota čipu při okolí \( ${dc(Ta)} \)?`,sig(Tj),tol(Tj),'°C',
  String.raw`\( P = (U_{vst} - U_{výst})\,I = (${tx(Ui)} - ${tx(Uo)})\cdot${tx(I)} = ${tx(P,3)}\unit{W} \), \( T_j = T_a + P\,${Rt('ja')} = ${Ta} + ${tx(P,3)}\cdot${tx(ja)} = ${dc(Tj)} \).`);
 const ok=Tj<=Tjm;
 return SA(String.raw`Lineární stabilizátor \( ${tx(Uo)}\unit{V} \) napájený \( ${tx(Ui)}\unit{V} \) dodává \( ${tx(I)}\unit{A} \); \( T_{j\,max} = ${Tjm}\unit{°C} \), bez chladiče \( ${Rt('ja')} = ${kw(ja)} \), okolí \( ${dc(Ta)} \). Může pracovat bez chladiče?`,
  ok?'Ano, teplota čipu zůstane pod mezí':'Ne, teplota čipu by překročila mez',['Ano, teplota čipu zůstane pod mezí','Ne, teplota čipu by překročila mez'],
  String.raw`\( P = (${tx(Ui)} - ${tx(Uo)})\cdot${tx(I)} = ${tx(P,3)}\unit{W} \), \( T_j = ${Ta} + ${tx(P,3)}\cdot${tx(ja)} = ${dc(Tj)} \) ${ok?'≤':'>'} ${Tjm} °C. Bez chladiče unese nejvýš \( (${Tjm} - ${Ta})/${tx(ja)} = ${tx((Tjm-Ta)/ja,3)}\unit{W} \).`,{keep:true})});

add('chlazeni',1,2,'derating',()=>{const Pt=pick([15,20,25,40,50,60,75,100,125,150]),Tjm=pick(TJ),Tc=pick([40,50,60,75,80,90,100,110]),jc=(Tjm-25)/Pt,P=(Tjm-Tc)/jc;
 if(R(3)===0)return NU(String.raw`Katalog tranzistoru: \( P_{tot} = ${Pt}\unit{W} \) při teplotě pouzdra 25 °C, \( T_{j\,max} = ${Tjm}\unit{°C} \). Jaký je jeho vnitřní tepelný odpor \( ${Rt('jc')} \)?`,sig(jc,3),tol(jc),'K/W',
  String.raw`\( ${Rt('jc')} = \dfrac{T_{j\,max} - 25}{P_{tot}} = \dfrac{${Tjm - 25}}{${Pt}} = ${kw(jc)} \).`);
 return NU(String.raw`Katalog tranzistoru: \( P_{tot} = ${Pt}\unit{W} \) při teplotě pouzdra 25 °C, \( T_{j\,max} = ${Tjm}\unit{°C} \). Jaký výkon smí ztrácet, když se pouzdro ohřeje na \( ${dc(Tc)} \)?`,sig(P,3),tol(P),'W',
  String.raw`\( ${Rt('jc')} = (${Tjm} - 25)/${Pt} = ${kw(jc)} \), dovolený výkon klesá lineárně: \( P_{max} = \dfrac{T_{j\,max} - T_c}{${Rt('jc')}} = \dfrac{${Tjm} - ${Tc}}{${tx(jc,3)}} = ${tx(P,3)}\unit{W} \).`)});

add('chlazeni',1,1,'obvod',()=>{const ja=pick([62.5,80,100,150,200]),jc=pick([3,5,10,20,40,83].filter(x=>x<ja/1.5)),P=pick([0.1,0.2,0.3,0.4,0.5]),Ta=pick(TA),Tc=Ta+P*(ja-jc);
 return NU(String.raw`Součástka bez chladiče: \( ${Rt('ja')} = ${kw(ja)} \), \( ${Rt('jc')} = ${kw(jc)} \), výkon \( ${tx(P)}\unit{W} \), okolí \( ${dc(Ta)} \). Jaká je teplota pouzdra \( T_c \)?`,sig(Tc),tol(Tc),'°C',
  String.raw`\( ${Rt('ca')} = ${Rt('ja')} - ${Rt('jc')} = ${kw(ja-jc)} \), \( T_c = T_a + P\,${Rt('ca')} = ${Ta} + ${tx(P)}\cdot${tx(ja-jc,3)} = ${dc(Tc)} \). Stejně vyjde \( T_j - P\,${Rt('jc')} \) s \( T_j = ${dc(Ta+P*ja)} \).`)});

add('chlazeni',1,2,'chladice',()=>{const HS=[0.8,1.5,2.5,3.5,6,10,21];
 const r=retry(()=>({Tjm:pick(TJ),Ta:pick(TA),P:pick([4,5,6,8,10,12,15,20,25]),jc:pick([1,1.5,2,3]),ch:0.5}),r=>{const m=(r.Tjm-r.Ta)/r.P-r.jc-r.ch;return m>=HS[0]&&m<HS[HS.length-1]&&!HS.some(h=>Math.abs(h-m)<0.1)});
 const {Tjm,Ta,P,jc,ch}=r,m=(Tjm-Ta)/P-jc-ch,best=Math.max(...HS.filter(h=>h<=m));
 return SA(String.raw`Součástka: \( P = ${P}\unit{W} \), \( T_{j\,max} = ${Tjm}\unit{°C} \), \( ${Rt('jc')} = ${kw(jc)} \), styk \( ${Rt('ch')} = ${kw(ch)} \), okolí \( ${dc(Ta)} \). Který chladič z nabídky (\( ${Rt('ha')} \)) je nejmenší, který ještě vyhoví?`,
  `${cz(best)} K/W`,HS.map(h=>`${cz(h)} K/W`),
  String.raw`\( ${Rt('ha')} \le \dfrac{${Tjm} - ${Ta}}{${P}} - ${tx(jc)} - ${tx(ch)} = ${kw(m)} \). Vyhoví každý chladič s menším odporem; nejmenší (největší \( ${Rt('ha')} \)) z nich je ${cz(best)} K/W.`,{keep:true})});

add('chlazeni',1,1,'analogie',()=>{const [mn,lam]=pick([['hliníku',237],['mědi',386]]),l=pick([20,30,50,80,100]),a=pick([10,15,20,30]),b=pick([2,3,4,5]),S0=a*b*1e-6,Rr=l*1e-3/(lam*S0);
 return NU(String.raw`Pásnice z ${mn} (\( \lambda = ${lam}\unit{W/(m\,K)} \)) je dlouhá ${l} mm a má průřez ${a} × ${b} mm. Jaký je její tepelný odpor po délce?`,sig(Rr,3),tol(Rr),'K/W',
  String.raw`\( R_{th} = \dfrac{l}{\lambda S} = \dfrac{${tx(l/1000)}}{${lam}\cdot${a*b}\cdot10^{-6}} = ${kw(Rr)} \) – stejný vzorec jako \( R = l/(\sigma S) \).`)});

add('chlazeni',0,1,'tepelna-kapacita',()=>{const [mn,c]=pick([['měděný',380],['hliníkový',900]]),m=pick([50,100,200,300,500]),Rr=pick([0.5,1,2,3,5]),C=c*m/1000,T=Rr*C;
 if(R(2))return NU(String.raw`Jakou tepelnou kapacitu má ${mn} blok o hmotnosti ${m} g (\( c = ${c}\unit{J/(kg\,K)} \))?`,sig(C,3),tol(C),'J/K',String.raw`\( C_{th} = c\,m = ${c}\cdot${tx(m/1000)} = ${tx(C,3)}\unit{J/K} \).`);
 return NU(String.raw`${mn[0].toUpperCase()+mn.slice(1)} chladič o hmotnosti ${m} g (\( c = ${c}\unit{J/(kg\,K)} \)) má vůči okolí \( R_{th} = ${kw(Rr)} \). Jaká je jeho tepelná časová konstanta?`,sig(T,3),tol(T),'s',
  String.raw`\( C_{th} = c\,m = ${tx(C,3)}\unit{J/K} \), \( T_{th} = R_{th} C_{th} = ${tx(Rr)}\cdot${tx(C,3)} = ${tx(T,3)}\unit{s} \). Ustálená teplota se ustaví asi za \( 5\,T_{th} \).`)});

add('chlazeni',1,2,'analogie',()=>{const P=[['ztrátový výkon P','proud I'],['teplota T','potenciál (napětí vůči zemi)'],['rozdíl teplot ΔT','úbytek napětí U'],['tepelný odpor R<sub>th</sub>','odpor R'],['tepelná kapacita C<sub>th</sub>','kapacita C'],['teplota okolí T<sub>a</sub>','zdroj napětí']];
 if(R(2))return MT('Přiřaď k tepelné veličině její elektrickou obdobu.',sample(P,4),P.map(x=>x.join(' ↔ ')).join('<br>'));
 const U=[['tepelný odpor','K/W'],['tepelná kapacita','J/K'],['ztrátový výkon','W'],['měrná tepelná kapacita','J/(kg·K)'],['tepelná vodivost materiálu λ','W/(m·K)']];
 return MT('Přiřaď k veličině její jednotku.',sample(U,4),U.map(x=>x.join(': ')).join('<br>'))});

add('chlazeni',1,1,'postup',()=>OR('Seřaď kroky návrhu chladiče pro výkonovou součástku.',
 ['spočítat ztrátový výkon v nejhorším provozním stavu','z katalogu zjistit T<sub>j max</sub>, R<sub>th jc</sub> a R<sub>th ja</sub>','zvolit nejhorší teplotu okolí','ověřit, zda stačí provoz bez chladiče','spočítat dovolený celkový tepelný odpor (T<sub>j max</sub> − T<sub>a</sub>)/P','odečíst R<sub>th jc</sub> a R<sub>th ch</sub> → největší R<sub>th ha</sub>','vybrat chladič s rezervou a zpětně ověřit T_j'],
 'Nejdřív výkon a katalogové údaje, pak test bez chladiče; jen když nevyhoví, počítá se dovolený odpor chladiče a výsledek se ověří zpětně od teploty okolí.'));

add('chlazeni',1,2,'obvod',()=>tfPool([
 ['Všemi tepelnými odpory na cestě čip–pouzdro–chladič–okolí teče stejný výkon.',1,'Jsou v sérii (paralelní cestu pouzdro–okolí s chladičem zanedbáváme), takže jako proud v sériovém obvodu.'],
 ['Tepelný odpor přechod–pouzdro lze zmenšit lepší montáží na chladič.',0,'R<sub>th jc</sub> je vnitřní vlastnost součástky a pouzdra; montáž ovlivní jen R<sub>th ch</sub>.'],
 ['Rozdíl teplot 10 K je totéž co rozdíl 10 °C.',1,'Stupně Celsia a kelviny mají stejný krok, proto se tepelný odpor udává v K/W.'],
 ['Katalogový výkon P<sub>tot</sub> lze dosáhnout na běžném chladiči.',0,'P<sub>tot</sub> platí pro pouzdro udržované na 25 °C (nekonečný chladič); reálně je dovolený výkon menší.'],
 ['Dovolený výkon součástky klesá s rostoucí teplotou okolí lineárně.',1,'P<sub>max</sub> = (T<sub>j max</sub> − T<sub>a</sub>)/ΣR<sub>th</sub> – přímka, nulová při T<sub>a</sub> = T<sub>j max</sub>.'],
 ['Teplota čipu je vždy nižší než teplota pouzdra.',0,'Teplo teče z čipu ven, takže čip je nejteplejší místo: T<sub>j</sub> = T<sub>c</sub> + P·R<sub>th jc</sub>.'],
 ['Bez chladiče je tepelný odpor přechod–okolí součtem R<sub>th jc</sub> a R<sub>th ca</sub>.',1,'Dva odpory v sérii: přechod–pouzdro a pouzdro–okolí.']]));

add('chlazeni',1,2,'zpusoby',()=>cls([
 ['přenos tepla z procesoru notebooku na vzdálený chladič','tepelná trubice'],['chlazení vzorku pod teplotu okolí','Peltierův článek'],['tichý zdroj s výkonovou ztrátou 20 W','přirozené vzduchové'],
 ['výkonový měnič se ztrátami několika set wattů v malé skříni','nucené vzduchové'],['měnič s ztrátami desítek kW','kapalinové']],['přirozené vzduchové','nucené vzduchové','kapalinové','tepelná trubice','Peltierův článek'],
 x=>`Jaký způsob chlazení se nejlépe hodí pro: <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}));

add('chlazeni',1,1,'teplo',()=>cls([
 ['teplo prochází hliníkovým profilem chladiče','vedení'],['teplo se šíří měděnou plochou DPS','vedení'],['ohřátý vzduch stoupá mezi žebry','proudění'],['ventilátor fouká vzduch přes chladič','proudění'],
 ['rozžhavené vlákno žárovky ztrácí teplo i ve vakuu','sálání'],['tmavý povrch chladiče vyzařuje infračervené záření','sálání']],['vedení','proudění','sálání'],
 x=>`Jakým mechanismem se odvádí teplo: <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}));

add('chlazeni',1,2,'styk',()=>tfPool([
 ['Teplovodivá pasta zlepší styk jen v tenké vrstvě; tlustá vrstva tepelný odpor zvětší.',1,'Pasta vyplňuje vzduchové mezery, ale sama vede teplo hůř než kov.'],
 ['Izolační podložka mezi pouzdrem a chladičem zmenší tepelný odpor styku.',0,'Izoluje elektricky, ale R<sub>th ch</sub> zvětší; používá se, když chladič nesmí být pod napětím.'],
 ['Nedotažený šroub nebo otřepy na chladiči zvětší tepelný odpor pouzdro–chladič.',1,'Plochy se dotýkají jen v několika bodech, zbytek mezery tvoří vzduch.'],
 ['Základna výkonového pouzdra TO-220 bývá elektricky spojená s jedním z vývodů.',1,'Obvykle s kolektorem nebo drainem – proto izolace, pokud chladič nese víc součástek nebo je na kostře.'],
 ['Izolované plastové pouzdro má menší tepelný odpor přechod–pouzdro než kovová základna.',0,'Izolace je uvnitř pouzdra, takže R<sub>th jc</sub> je naopak větší.']]));

add('chlazeni',1,1,'dps',()=>tfPool([
 ['SMD výkonové pouzdro odvádí teplo hlavně do měděné plochy desky.',1,'Základna se pájí na měď, která funguje jako chladič; R<sub>th ja</sub> proto závisí na ploše mědi.'],
 ['Zdvojnásobení plochy mědi vždy zmenší tepelný odpor na polovinu.',0,'Zlepšení se s plochou zmenšuje – vzdálená tenká měď teplo vede špatně.'],
 ['Tepelné prokovy pod pouzdrem přenesou teplo do dalších vrstev desky.',1,'Pole prokovených otvorů vede teplo na spodní stranu nebo do vnitřních vrstev.'],
 ['Deska s kovovým jádrem (MCPCB) má pod měděnými spoji hliníkovou desku s tenkou izolací.',1,'Typické pro výkonové LED.']]));

/* ===== 4. semiconductors and the PN junction (Si, 300 K, n_i = 10^10 cm^-3, U_T = 26 mV) ===== */
const SUP=e=>String(e).replace('-','⁻').split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]??d).join('');
const pw=e=>`10${SUP(e)}`;                      /* 10^e in plain text */

add('pn',0,2,'primesi',()=>cls([
 ['fosfor (P)','typ N'],['arsen (As)','typ N'],['antimon (Sb)','typ N'],['bor (B)','typ P'],['hliník (Al)','typ P'],['galium (Ga)','typ P']],['typ N','typ P'],
 x=>`Jaký typ polovodiče vznikne, když se do křemíku přidá <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}));

add('pn',0,2,'primesi',()=>tfPool([
 ['V polovodiči typu N jsou majoritními nosiči elektrony.',1,'Donory dodají volné elektrony, díry jsou menšinové.'],
 ['V polovodiči typu P jsou majoritními nosiči elektrony.',0,'Majoritní jsou díry; akceptory přijmou elektrony z vazeb.'],
 ['Polovodič typu N je jako celek záporně nabitý.',0,'Je neutrální – náboj volných elektronů vyrovnávají kladné ionty donorů.'],
 ['Atom donoru po uvolnění elektronu zůstane v mřížce jako kladný iont.',1,'Iont je nepohyblivý; právě tyto ionty tvoří prostorový náboj přechodu na straně N.'],
 ['Koncentrace elektronů v typu N je přibližně rovna koncentraci donorů.',1,'Prakticky každý donor je při pokojové teplotě ionizovaný: n ≈ N<sub>D</sub>.'],
 ['Hladina akceptorů leží těsně pod vodivostním pásem.',0,'Těsně nad valenčním pásem; těsně pod vodivostním pásem je hladina donorů.']]));

add('pn',0,3,'pn-rovnovaha',()=>{const a=pick([14,15,16,17,18]),d=pick([14,15,16,17,18]),UD=0.026*Math.log(10**a*10**d/1e20);
 return NU(String.raw`Křemíkový přechod PN má \( N_A = 10^{${a}}\unit{cm^{-3}} \) a \( N_D = 10^{${d}}\unit{cm^{-3}} \); \( n_i = 10^{10}\unit{cm^{-3}} \), \( U_T = 26\unit{mV} \). Jaké je difuzní napětí \( U_D \)?`,sig(UD,3),tol(UD),'V',
  String.raw`\( U_D = U_T \ln\dfrac{N_A N_D}{n_i^2} = 0{,}026 \cdot \ln 10^{${a+d-20}} = 0{,}026 \cdot ${tx((a+d-20)*Math.LN10,4)} = ${tx(UD,3)}\unit{V} \).`)});

add('pn',0,2,'primesi',()=>{const N=pick([14,15,16,17,18]),t=pick(['N','P']),m=20-N;
 return NU(`Křemík typu ${t} má koncentraci ${t==='N'?'donorů':'akceptorů'} ${pw(N)} cm⁻³ (n<sub>i</sub> = 10¹⁰ cm⁻³). Kolik je v něm ${t==='N'?'děr':'elektronů'} (menšinových nosičů)? Odpověz jako exponent k: koncentrace = 10<sup>k</sup> cm⁻³.`,m,0.01,'',
  `Zákon působících hmot n · p = n<sub>i</sub>² = 10²⁰ cm⁻⁶. Majoritních je ${pw(N)}, menšinových tedy 10²⁰ / ${pw(N)} = <b>${pw(m)} cm⁻³</b> (k = ${m}).`)});

add('pn',0,2,'pn-predpeti',()=>tfPool([
 ['V závěrném směru se vyprázdněná oblast rozšíří.',1,'Vnější napětí se přičte k difuznímu, bariéra vzroste.'],
 ['V propustném směru je plus na straně P.',1,'Kladný pól na P (anoda) snižuje bariéru.'],
 ['Závěrný proud přechodu PN tvoří majoritní nosiče.',0,'Bariéru nepřekonají; malý závěrný proud nesou menšinové nosiče, které pole přenáší.'],
 ['V propustném směru se vstřikují menšinové nosiče do opačné oblasti.',1,'Elektrony z N do P a díry z P do N, kde rekombinují.'],
 ['Bez vnějšího napětí přechodem PN neteče žádný difuzní proud.',0,'Teče, ale je přesně vyrovnaný driftovým proudem menšinových nosičů – výsledný proud je nulový.'],
 ['Difuzní napětí přechodu lze změřit voltmetrem na jeho vývodech.',0,'Nelze – kontaktní napětí na kontaktech kov–polovodič ho přesně vyrovnají.']]));

add('pn',0,2,'difuzni-napeti',()=>{const [na,nd]=pick([[16,14],[17,15],[18,15],[15,17],[14,16],[16,16]]),r=10**(na-nd),fn=r/(1+r);
 return NU(String.raw`Přechod PN má \( N_A = 10^{${na}}\unit{cm^{-3}} \) a \( N_D = 10^{${nd}}\unit{cm^{-3}} \). Jaký podíl celkové šířky vyprázdněné oblasti leží na straně N? (v %)`,sig(fn*100,4),tol(fn*100),'%',
  String.raw`Náboj obou stran je stejný: \( N_A x_p = N_D x_n \), takže \( \dfrac{x_n}{W} = \dfrac{N_A}{N_A + N_D} = ${tx(fn*100,4)}\unit{\%} \). Oblast sahá hlouběji do slaběji dotované strany.`)});

add('pn',0,2,'kapacity',()=>{const UD=pick([0.6,0.7,0.8]),U1=pick([0,1,2,3]),U2=pick([5,8,10,15,20,30]),C1=pick([10,20,47,100]),C2=C1*Math.sqrt((UD+U1)/(UD+U2));
 return NU(String.raw`Bariérová kapacita přechodu (\( U_D = ${tx(UD)}\unit{V} \)) je při závěrném napětí ${U1} V rovna ${C1} pF. Jaká bude při závěrném napětí ${U2} V?`,sig(C2,3),tol(C2),'pF',
  String.raw`\( C_j \sim 1/\sqrt{U_D - U} \), závěrné napětí se dosadí jako záporné \( U \): \( C_2 = C_1\sqrt{\dfrac{U_D + ${U1}}{U_D + ${U2}}} = ${C1}\cdot\sqrt{\dfrac{${tx(UD+U1)}}{${tx(UD+U2)}}} = ${tx(C2,3)}\unit{pF} \).`)});

add('pn',0,2,'kapacity',()=>{const P=[['bariérová kapacita','závěrný směr, závisí na napětí, varikap'],['difuzní kapacita','propustný směr, roste s proudem'],['zotavovací doba diody','odvedení náboje vstříknutých nosičů'],['Schottkyho přechod','bez difuzní kapacity, velmi rychlý']];
 return MT('Přiřaď k pojmu jeho popis.',P,P.map(x=>x.join(': ')).join('<br>'))});

add('pn',0,1,'pn-rovnovaha',()=>OR('Seřaď děje, které vedou ke vzniku vyprázdněné oblasti po spojení P a N.',
 ['elektrony z N a díry z P difundují přes rozhraní','na druhé straně rekombinují','u rozhraní zůstanou nepohyblivé ionty (− v P, + v N)','prostorový náboj iontů vytvoří elektrické pole','pole brzdí další difuzi, až se difuzní a driftový proud vyrovnají'],
 'Difuze → rekombinace → prostorový náboj → pole → rovnováha difuzního a driftového proudu.'));

add('pn',0,2,'polovodice',()=>cls([
 ['měď','vodič'],['hliník','vodič'],['křemík (E<sub>G</sub> = 1,12 eV)','polovodič'],['germanium (E<sub>G</sub> = 0,66 eV)','polovodič'],['arsenid galia','polovodič'],['sklo','izolant'],['porcelán','izolant']],['vodič','polovodič','izolant'],
 x=>`Do které skupiny patří <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}));

add('pn',0,2,'polovodice',()=>tfPool([
 ['Měrný odpor polovodiče s rostoucí teplotou silně klesá.',1,'Teplo vytváří nové páry elektron–díra.'],
 ['Měrný odpor kovu s rostoucí teplotou klesá.',0,'Mírně roste – nosičů je stále stejně, ale silnější kmity mřížky je brzdí.'],
 ['Izolant má zakázaný pás širší než asi 3 eV.',1,'Elektrony ho při běžných teplotách nepřeskočí.'],
 ['U vodiče se valenční a vodivostní pás překrývají.',1,'Volné elektrony jsou k dispozici bez dodání energie.'],
 ['Germanium má širší zakázaný pás než křemík.',0,'Ge 0,66 eV, Si 1,12 eV – proto má Ge větší závěrný proud a menší propustné napětí.'],
 ['Ve vlastním polovodiči je stejně elektronů jako děr.',1,'Vznikají v párech: n = p = n<sub>i</sub>.']]));

add('pn',0,1,'vlastni',()=>{const P=[['tepelné kmity mřížky','tepelná generace párů'],['foton s energií nad E<sub>G</sub>','fotogenerace (fotorezistor, fotodioda)'],['elektron zaplní díru','rekombinace']];
 const p=pick(P);return S(`Jaký děj popisuje: <i>${p[0]}</i>?`,p[1],P.map(x=>x[1]).concat(['difuze nosičů']),P.map(x=>x.join(' → ')).join('<br>'))});

add('pn',0,2,'kov-polovodic',()=>tfPool([
 ['Schottkyho dioda nemá difuzní kapacitu, protože proud nesou jen majoritní nosiče.',1,'Nevstřikují se menšinové nosiče, není co akumulovat.'],
 ['Schottkyho dioda má větší napětí v propustném směru než křemíková dioda PN.',0,'Menší, asi 0,2–0,4 V – proto se hodí pro usměrňovače malých napětí.'],
 ['Ohmický kontakt kov–polovodič vede proud oběma směry stejně.',1,'Obohacená vrstva u rozhraní, lineární charakteristika.'],
 ['Schottkyho dioda má menší závěrný proud než dioda PN.',0,'Větší; je také citlivější na přetížení a statickou elektřinu.'],
 ['Výšku bariéry Schottkyho přechodu určuje volba kovu.',1,'Rozdíl výstupních prací kovu a polovodiče.']]));

/* ===== 5. diodes (VP-diody: m = 1 unless given, U_T = 26 mV) – only exam topics Q8–Q10 ===== */
add('diody',1,3,'va',()=>{const m=pick([1,1,1.5,2]),I0=pick([1e-12,1e-11,1e-10,1e-9,1e-8]),mt=m===1?'':String.raw`, \( m = ${tx(m)} \)`,e=Math.log10(I0);
 if(R(2)){const I=pick([0.1,0.5,1,2,5,10,20,50]),U=m*0.026*Math.log(I*1e-3/I0+1);
  return NU(String.raw`Dioda má saturační proud \( I_0 = 10^{${e}}\unit{A} \)${mt}. Jaké je na ní napětí při propustném proudu \( ${tx(I)}\unit{mA} \)?`,sig(U,3),tol(U),'V',
   String.raw`\( U_F = mU_T\ln\left(\dfrac{I_F}{I_0} + 1\right) = ${tx(m)}\cdot0{,}026\cdot\ln\dfrac{${tx(I)}\cdot10^{-3}}{10^{${e}}} = ${tx(U,3)}\unit{V} \).`)}
 const U=Math.round(m*0.026*Math.log(pick([0.2,0.5,1,2,5,10,20])*1e-3/I0)*100)/100,I=I0*(Math.exp(U/(m*0.026))-1)*1000;
 return NU(String.raw`Dioda má saturační proud \( I_0 = 10^{${e}}\unit{A} \)${mt}. Jaký proud jí teče při napětí \( ${tx(U)}\unit{V} \) v propustném směru? (v mA)`,sig(I,3),tol(I),'mA',
  String.raw`\( I_F = I_0\left(\mathrm{e}^{U_F/(mU_T)} - 1\right) = 10^{${e}}\cdot\left(\mathrm{e}^{${tx(U)}/(${tx(m)}\cdot0{,}026)} - 1\right) = ${tx(I,3)}\unit{mA} \).`)});

add('diody',1,2,'model',()=>{const I=pick([0.5,1,2,5,10,20,50]),m=pick([1,1,1.5,2]),rd=m*26/I;
 return NU(String.raw`Jaký je dynamický odpor diody při proudu \( ${tx(I)}\unit{mA} \)${m===1?'':String.raw` (\( m = ${tx(m)} \))`}?`,sig(rd,3),tol(rd),'Ω',
  String.raw`\( r_d = \dfrac{mU_T}{I} = \dfrac{${tx(m)}\cdot26\unit{mV}}{${tx(I)}\unit{mA}} = ${tx(rd,3)}\unit{\Omega} \).`)});

add('diody',1,2,'va',()=>{const P=[['křemíková (Si)','asi 0,7 V'],['germaniová (Ge)','asi 0,3 V'],['Schottkyho','asi 0,4 V']],Q=[['křemíková (Si)','nejmenší závěrný proud (pA–nA)'],['germaniová (Ge)','největší závěrný proud (desítky nA–µA) a nejmenší tepelná odolnost'],['Schottkyho','skoro nulová doba zotavení, menší závěrné napětí']];
 return R(2)?MT('Přiřaď k diodě typické propustné napětí (model pro výpočty).',P,P.map(x=>x.join(': ')).join('<br>')):MT('Přiřaď k diodě typickou vlastnost.',Q,Q.map(x=>x.join(': ')).join('<br>'))});

add('diody',1,1,'va-teplota',()=>{const U0=pick([0.6,0.62,0.65,0.68,0.7]),T1=pick([20,25]),T2=pick([-20,0,50,75,85,100,125]),tk=pick([-2,-2.2,-2.5]),U=U0+tk*1e-3*(T2-T1);
 return NU(String.raw`Křemíková dioda má při \( ${T1}\unit{°C} \) a stálém proudu \( U_F = ${tx(U0)}\unit{V} \). Jaké bude napětí při \( ${T2}\unit{°C} \), je-li teplotní součinitel \( ${tx(tk)}\unit{mV/K} \)?`,sig(U,3),tol(U),'V',
  String.raw`\( U_F = ${tx(U0)} + (${tx(tk)}\cdot10^{-3})\cdot(${T2} - ${T1}) = ${tx(U,3)}\unit{V} \). S teplotou propustné napětí klesá.`)});

add('diody',1,2,'pruraz',()=>tfPool([
 ['Zenerův (tunelový) průraz nastává u silně dotovaných přechodů s úzkou vyprázdněnou oblastí.',1,'Úzká bariéra a obrovské pole umožní tunelování.'],
 ['Lavinový průraz má kladný teplotní součinitel průrazného napětí.',1,'S teplotou rostou kmity mřížky, elektron se mezi srážkami méně urychlí – lavina potřebuje větší napětí.'],
 ['Zenerův průraz nastává u křemíku spíš nad 6 V.',0,'Pod asi 6 V; nad 6 V převládá lavinový průraz.'],
 ['Kolem 6 V mají stabilizační diody nejmenší teplotní závislost.',1,'Záporný TK Zenerova jevu a kladný TK laviny se vyruší.'],
 ['Elektrický průraz přechodu sám o sobě vždy diodu zničí.',0,'Zenerův i lavinový průraz jsou vratné; diodu zničí až přehřátí (tepelný průraz), pokud se výkon U·I nestihne odvést.'],
 ['Tepelný průraz vzniká kladnou zpětnou vazbou mezi teplotou a závěrným proudem.',1,'Proud hřeje, teplota zvyšuje proud…'],
 ['Lavinová usměrňovací dioda snese přepěťové špičky lépe než běžná dioda.',1,'Lavina probíhá rovnoměrně po celé ploše, nevznikne lokální přehřátí.']]));

add('diody',1,2,'zotaveni',()=>tfPool([
 ['Doba zotavení diody je způsobená nábojem menšinových nosičů nahromaděným v propustném směru.',1,'Ten se musí po přepólování odvést, teprve pak se obnoví vyprázdněná oblast.'],
 ['Během doby akumulace t<sub>s</sub> teče diodou velký závěrný proud.',1,'Omezený jen vnějším obvodem; napětí na diodě je stále malé kladné.'],
 ['Schottkyho dioda má mnohem delší dobu zotavení než usměrňovací dioda PN.',0,'Prakticky nulovou – proud nesou majoritní nosiče, nemá difuzní kapacitu.'],
 ['Větší propustný proud před vypnutím prodlouží dobu zotavení.',1,'Nahromadí se víc náboje.'],
 ['Pomalá usměrňovací dioda je vhodná do spínaného zdroje 100 kHz.',0,'Zotavení v µs by při každém vypnutí způsobilo velké ztráty a rušení – patří tam rychlá nebo Schottkyho dioda.'],
 ['Diody s měkkým zotavením omezují přepětí v obvodech s indukčností.',1,'Závěrný proud klesá pozvolna, indukčnost nevytvoří velkou napěťovou špičku.'],
 ['Doba zotavení t<sub>rr</sub> je součtem doby akumulace a doby doběhu.',1,'t<sub>rr</sub> = t<sub>s</sub> + t<sub>r</sub>.']]));

/* ===== 6. rectifiers and diode circuits (VP-diody) – exam topics Q11–Q15 and test examples ===== */
const RECT=[['jednopulzní',1,1,String.raw`2\sqrt{2}\,U_1`],['dvoupulzní uzlový',2,2,String.raw`2\sqrt{2}\,U_1`],['můstkový',2,4,String.raw`\sqrt{2}\,U_1`]];
add('usmernovace',1,3,'kondenzator',()=>{const [n,k]=pick(RECT),I=pick([20,50,100,150,200,300,500,1000]),f=pick([50,50,60,100]);
 if(R(2)){const dU=pick([0.5,1,1.2,1.5,2,3]),C=I*1e-3/(k*f*dU)*1e6;
  return NU(String.raw`Z ${n}ho usměrňovače se odebírá \( ${I}\unit{mA} \) při kmitočtu sítě \( ${f}\unit{Hz} \). Jak velký sběrný kondenzátor je potřeba pro zvlnění nejvýš \( ${tx(dU)}\unit{V} \)? (v µF)`,sig(C,3),tol(C),'µF',
   String.raw`\( C = \dfrac{I_{Rz}}{k f \Delta U_2} = \dfrac{${tx(I/1000)}}{${k}\cdot${f}\cdot${tx(dU)}} = ${tx(C,3)}\unit{µF} \) (\( k = ${k} \) – ${k===1?'jedno':'dvou'}pulzní).`)}
 const C=pick([220,470,1000,2200,4700,10000]),dU=I*1e-3/(k*f*C*1e-6);
 return NU(String.raw`${n[0].toUpperCase()+n.slice(1)} usměrňovač (síť \( ${f}\unit{Hz} \)) se sběrným kondenzátorem \( ${C}\unit{µF} \) napájí zátěž proudem \( ${I}\unit{mA} \). Jaké je zvlnění výstupního napětí (špička–špička)?`,sig(dU,3),tol(dU),'V',
  String.raw`\( \Delta U_2 = \dfrac{I}{k f C} = \dfrac{${tx(I/1000)}}{${k}\cdot${f}\cdot${C}\cdot10^{-6}} = ${tx(dU,3)}\unit{V} \).`)});

add('usmernovace',1,2,'mustek',()=>{const [n,,nd,ur]=pick(RECT),U1=pick([6,9,12,15,18,24]),UD=0.7,k=n==='můstkový'?2:1;
 if(R(2)){const U=Math.SQRT2*U1-k*UD;
  return NU(String.raw`${n[0].toUpperCase()+n.slice(1)} usměrňovač se sběrným kondenzátorem je napájen z vinutí s efektivním napětím \( ${U1}\unit{V} \)${n==='dvoupulzní uzlový'?' (každá polovina)':''}. Jaké je výstupní napětí naprázdno? (Si diody, \( U_D = 0{,}7\unit{V} \))`,sig(U,3),tol(U),'V',
   String.raw`Kondenzátor se nabije na špičku zmenšenou o úbytek ${k===2?'dvou diod (v můstku vedou vždy dvě)':'jedné diody'}: \( U_{20} = \sqrt{2}\cdot${U1} - ${k}\cdot0{,}7 = ${tx(U,3)}\unit{V} \).`)}
 const P=RECT.map(r=>[r[0],`${r[2]} ${r[2]===1?'dioda':'diody'}, závěrné napětí ${r[2]===4?'√2·U₁':'2√2·U₁'}`]);
 return MT('Přiřaď k zapojení usměrňovače se sběrným kondenzátorem počet diod a závěrné napětí, které musí dioda vydržet.',P,P.map(x=>x.join(': ')).join('<br>'))});

add('usmernovace',1,2,'dvoupulzni',()=>tfPool([
 ['Dvoupulzní usměrňovač potřebuje pro stejné zvlnění poloviční kapacitu než jednopulzní.',1,'Kondenzátor se dobíjí dvakrát za periodu, Δt je poloviční.'],
 ['Dioda v jednopulzním usměrňovači se sběrným kondenzátorem musí vydržet závěrné napětí až 2√2·U₁.',1,'V záporné špičce vstupu je na katodě nabitý kondenzátor √2·U₁, na anodě −√2·U₁.'],
 ['V můstkovém usměrňovači musí každá dioda vydržet 2√2·U₁.',0,'Jen √2·U₁ – v závěru jsou vždy dvě diody v sérii.'],
 ['Dvoupulzní uzlový usměrňovač potřebuje transformátor s vyvedeným středem vinutí.',1,'Střed je záporný pól výstupu, každá polovina vinutí napájí jednu půlvlnu.'],
 ['Můstkový usměrňovač má společný vodič vstupu a výstupu.',0,'Nemá – vstup i výstup jsou připojené k různým uzlům můstku.'],
 ['Větší sběrný kondenzátor zmenší zvlnění, ale zvětší špičkový proud diodou.',1,'Dioda dobíjí stejný náboj za kratší úhel otevření.'],
 ['V jednopulzním usměrňovači teče vinutím transformátoru proud se stejnosměrnou složkou.',1,'Proud teče jen v jedné půlvlně – jádro se stejnosměrně předmagnetizuje, rostou ztráty.'],
 ['V můstkovém usměrňovači je v cestě proudu vždy jen jedna dioda.',0,'Vždy dvě – úbytek je 2U_D, proto se u malých napětí používají Schottkyho diody.'],
 ['Soft start omezuje proudový náraz při nabíjení vybitého sběrného kondenzátoru po zapnutí.',1,'Ochranný odpor se po nabití přemostí relé.']]));

add('usmernovace',1,2,'nasobic',()=>{const N=pick([1,2,3,4,5]),Uv=pick([10,12,24,50,100,230]),U0=Math.SQRT2*Uv,U=2*N*(U0-0.7);
 if(R(3)){const I=pick([0.1,0.5,1,2]),f=pick([50,1000,10000]),dU=pick([1,2,5,10]),C=N*(N+1)*I*1e-3/(2*f*dU)*1e6;
  return NU(String.raw`Kaskádní násobič má \( N = ${N} \) stupňů, pracuje na kmitočtu \( ${f}\unit{Hz} \) a odebírá se z něj \( ${tx(I)}\unit{mA} \). Jakou nejmenší kapacitu musí mít kondenzátory pro zvlnění \( ${dU}\unit{V} \)? (v µF)`,sig(C,3),tol(C),'µF',
   String.raw`\( C_n > \dfrac{N(N+1)I}{2f\delta U} = \dfrac{${N}\cdot${N+1}\cdot${tx(I/1000)}}{2\cdot${f}\cdot${dU}} = ${tx(C,3)}\unit{µF} \).`)}
 return NU(String.raw`Kaskádní násobič napětí s \( N = ${N} \) stupni (${2*N} diod, ${2*N} kondenzátorů) je napájen střídavým napětím \( ${Uv}\unit{V} \) (efektivní hodnota). Jaké je výstupní napětí naprázdno? (Si diody)`,sig(U,3),tol(U),'V',
  String.raw`\( U_0 = \sqrt{2}\cdot${Uv} = ${tx(U0,4)}\unit{V} \); \( U_{výst} \cong 2N(U_0 - U_D) = ${2*N}\cdot(${tx(U0,4)} - 0{,}7) = ${tx(U,3)}\unit{V} \).`)});

add('usmernovace',1,2,'dspinac',()=>{const UN=pick([5,6,9,10,12,15]),R0=pick([10,22,47,100,220])*1e3,Rr=pick([1,2,2.2,4.7,10])*1e3,ID=(UN-0.7)/(R0+Rr),rd=0.026/ID,A=Rr/(Rr+rd);
 return NU(String.raw`Diodový spínač: řídicí napětí \( U_N = ${UN}\unit{V} \) otevírá diodu přes \( R_0 = ${rT(R0)} \), dioda je zatížena odporem \( R = ${rT(Rr)} \) a vazební kondenzátor má zanedbatelnou reaktanci. Jaký je přenos \( A_u = u_2/u_1 \) pro malý signál?`,sig(A,3),tol(A),'',
  String.raw`\( I_D = \dfrac{U_N - U_D}{R_0 + R} = \dfrac{${UN} - 0{,}7}{${tx(R0+Rr)}} = ${tx(ID*1e6,3)}\unit{µA} \), \( r_d = \dfrac{U_T}{I_D} = ${tx(rd,3)}\unit{\Omega} \), \( A_u = \dfrac{R}{R + r_d} = ${tx(A,3)} \).`)});

add('usmernovace',1,2,'zener',()=>{const UZ=pick([5.1,6.8,10,12]),U1=pick([18,20,24,30]),dU=pick([1,2,3]),I2=pick([10,15,20,30,40]),IZM=pick([30,50,80,100,130]);
 const IZm=IZM/10,R0=(U1-dU-UZ)/((IZm+I2)*1e-3);
 if(R(3)){const t=R(2);
  if(t){const I0=(U1+dU-UZ)/R0*1000;return NU(String.raw`Stabilizátor se ZD: \( U_Z = ${tx(UZ)}\unit{V} \), \( R_0 = ${tx(sig(R0,3))}\unit{\Omega} \), vstup \( ${U1} \pm ${dU}\unit{V} \). Jaký proud poteče diodou při největším vstupním napětí a odpojené zátěži? (\( r_Z \) zanedbej)`,sig((U1+dU-UZ)/sig(R0,3)*1000,3),tol(I0),'mA',
   String.raw`Bez zátěže teče celý proud diodou: \( I_Z = \dfrac{U_{1\,max} - U_Z}{R_0} = \dfrac{${U1+dU} - ${tx(UZ)}}{${tx(sig(R0,3))}} = ${tx((U1+dU-UZ)/sig(R0,3)*1000,3)}\unit{mA} \). Musí být menší než \( I_{Z\,max} \).`)}
  const rz=pick([2,5,7,10,15]),Rv=pick([100,150,220,330,470]),K=rz/(Rv+rz);
  return NU(String.raw`Stabilizátor se ZD má předřadný odpor \( R_0 = ${Rv}\unit{\Omega} \) a dioda dynamický odpor \( r_Z = ${rz}\unit{\Omega} \). Jaký je činitel potlačení zvlnění \( K_u = \Delta U_2/\Delta U_1 \)?`,sig(K,3),tol(K),'',
   String.raw`\( K_u = \dfrac{r_Z}{R_0 + r_Z} = \dfrac{${rz}}{${Rv} + ${rz}} = ${tx(K,3)} \) – zvlnění se zmenší asi \( ${tx(1/K,3)} \)×.`)}
 return NU(String.raw`Navrhni předřadný odpor stabilizátoru se Zenerovou diodou: vstup \( ${U1} \pm ${dU}\unit{V} \), \( U_Z = ${tx(UZ)}\unit{V} \), \( I_{Z\,max} = ${IZM}\unit{mA} \), největší odběr zátěže \( ${I2}\unit{mA} \). Minimální proud diodou ber \( I_{Z\,max}/10 \).`,sig(R0,3),tol(R0),'Ω',
  String.raw`Nejhorší případ: nejmenší vstup a největší odběr. \( R_0 = \dfrac{U_{1\,min} - U_Z}{I_{Z\,min} + I_{2\,max}} = \dfrac{${U1-dU} - ${tx(UZ)}}{(${tx(IZm)} + ${I2})\cdot10^{-3}} = ${tx(R0,3)}\unit{\Omega} \).`)});

/* ===== 7. bipolar transistor (VP-BJT) – exam topics Q16–Q18, Q23, Q27–Q30 ===== */
add('bjt',1,3,'princip',()=>{const b=pick([50,80,100,150,200,250,300,400]),t=R(4);
 if(t===0){const IE=pick([0.5,1,2,5,10,100,1000]),IB=IE/(1+b),IC=IE-IB;
  return NU(String.raw`Tranzistor má \( \beta = ${b} \) a emitorový proud \( I_E = ${tx(IE)}\unit{mA} \). Jaký je proud báze? (v µA)`,sig(IB*1000,3),tol(IB*1000),'µA',
   String.raw`\( I_B = \dfrac{I_E}{1+\beta} = \dfrac{${tx(IE)}}{${b+1}} = ${tx(IB*1000,3)}\unit{µA} \); \( I_C = I_E - I_B = ${tx(IC,4)}\unit{mA} \).`)}
 if(t===1){const IB=pick([5,10,20,50,100,200]),IE=(1+b)*IB/1000;
  return NU(String.raw`Tranzistor s \( \beta = ${b} \) má proud báze \( ${IB}\unit{µA} \). Jaký je emitorový proud? (v mA)`,sig(IE,4),tol(IE),'mA',
   String.raw`\( I_E = (1+\beta) I_B = ${b+1}\cdot${IB}\unit{µA} = ${tx(IE,4)}\unit{mA} \).`)}
 if(t===2){const a=b/(1+b);return NU(String.raw`Jaký je proudový zesilovací činitel \( \alpha \) v zapojení SB, je-li \( \beta = ${b} \)?`,sig(a,4),Math.max(tol(a,0.0005),1e-4),'',
  String.raw`\( \alpha = \dfrac{\beta}{1+\beta} = \dfrac{${b}}{${b+1}} = ${tx(a,4)} \).`)}
 const a=pick([0.98,0.99,0.995,0.996,0.998]),bb=a/(1-a);
 return NU(String.raw`Tranzistor má v zapojení SB \( \alpha = ${tx(a)} \). Jaký je \( \beta \) v zapojení SE?`,sig(bb,4),tol(bb),'',String.raw`\( \beta = \dfrac{\alpha}{1-\alpha} = \dfrac{${tx(a)}}{${tx(1-a,3)}} = ${tx(bb,4)} \).`)});

add('bjt',1,3,'rezimy',()=>{const M=[['aktivní normální',[0.7,pick([-1,-3,-5,-10])],'B–E propustně, B–C závěrně.'],['saturace',[0.7,pick([0.4,0.5,0.6])],'oba přechody propustně.'],
  ['závěrný (uzavřený)',[pick([0,-0.5,-2]),pick([-5,-10])],'oba přechody závěrně (nebo U_BE ≈ 0).'],['inverzní aktivní',[pick([-2,-5]),0.7],'B–E závěrně, B–C propustně – role emitoru a kolektoru jsou prohozené.']];
 const [m,[ube,ubc],why]=pick(M),uce=+(ube-ubc).toFixed(2);
 return S(String.raw`Křemíkový NPN tranzistor má \( U_{BE} = ${tx(ube)}\unit{V} \) a \( U_{BC} = ${tx(ubc)}\unit{V} \) (\( U_{CE} = ${tx(uce)}\unit{V} \)). V jakém je režimu?`,m,M.map(x=>x[0]),
  `${m[0].toUpperCase()+m.slice(1)}: ${why}`)});

add('bjt',1,2,'charakteristiky',()=>{const P=[['vstupní charakteristika','I_B v závislosti na U_BE – exponenciála jako u diody'],['výstupní charakteristika','I_C v závislosti na U_CE pro různé I_B'],['proudová převodní charakteristika','I_C v závislosti na I_B – skoro přímka se sklonem β'],['oblast u svislé osy výstupních charakteristik (U_CE < U_BE)','saturace'],['čára I_B = 0 u vodorovné osy','závěrný režim'],['skoro vodorovné části výstupních charakteristik','aktivní režim – kolektor jako zdroj proudu']];
 const p=sample(P,4);return MT('Přiřaď k charakteristice nebo oblasti charakteristik BJT, co popisuje.',p,p.map(x=>x.join(': ')).join('<br>'))});

add('bjt',1,2,'early',()=>{const UA=pick([40,60,80,100,120,150,200]),UCE=pick([2,5,10,12,15,20]),IC=pick([0.1,0.5,1,2,5,10,100,1000]),r=(UA+UCE)/(IC/1000);
 return NU(String.raw`Tranzistor má Earlyho napětí \( U_A = ${UA}\unit{V} \) a pracuje v bodě \( U_{CE} = ${UCE}\unit{V} \), \( I_C = ${tx(IC)}\unit{mA} \). Jaký je jeho výstupní odpor \( r_{CE} \)?`,sig(r,3),tol(r),'Ω',
  String.raw`\( r_{CE} \approx \dfrac{U_A + U_{CE}}{I_C} = \dfrac{${UA} + ${UCE}}{${tx(IC/1000)}} = ${tx(r,3)}\unit{\Omega} \).`)});

add('bjt',1,2,'darlington',()=>{if(R(2)){const b1=pick([80,100,150,200,300]),b2=pick([10,15,20,30,50]),IC=pick([1,2,3,5,10]),IB=IC/(b1*b2)*1e6;
  return NU(String.raw`Darlingtonova dvojice: budicí tranzistor má \( \beta_1 = ${b1} \), výkonový \( \beta_2 = ${b2} \). Jaký proud báze je potřeba pro kolektorový proud \( ${IC}\unit{A} \)? (v µA, \( \beta \approx \beta_1\beta_2 \))`,sig(IB,3),tol(IB),'µA',
   String.raw`\( \beta \approx \beta_1\beta_2 = ${b1*b2} \), \( I_B = I_C/\beta = ${IC}/${b1*b2} = ${tx(IB,3)}\unit{µA} \). Jeden výkonový tranzistor by potřeboval \( ${tx(IC/b2*1000,3)}\unit{mA} \).`)}
 return tfPool([
  ['Darlingtonovo zapojení má zesílení přibližně β₁·β₂.',1,'První tranzistor budí bázi druhého, jeho emitorový proud se znovu zesílí.'],
  ['Napětí U_BE Darlingtonovy dvojice je asi 1,4 V.',1,'Dvě U_BE v sérii.'],
  ['Sziklaiovo zapojení používá dva tranzistory stejného typu.',0,'Opačného typu – NPN budí PNP (komplementární Darlington).'],
  ['Sziklaiovo zapojení má vstupní U_BE jen asi 0,7 V.',1,'Mezi vstupem a výstupním emitorem je jen přechod B–E budiče.'],
  ['Darlingtonova dvojice je vhodná pro spínače díky malému saturačnímu napětí.',0,'Naopak – U_CEsat = U_CEsat1 + U_BE2, jednotky V.'],
  ['Sziklaiovo zapojení má menší zkreslení a stabilnější zesílení při změnách teploty než Darlington.',1,'Proto se používá v koncových stupních.']])});

add('bjt',1,2,'pruraz-bjt',()=>tfPool([
 ['První průraz BJT je lavinový průraz přechodu báze–kolektor.',1,'Je vratný, pokud se nepřekročí výkon.'],
 ['Tranzistor s odpojenou bází snese vyšší napětí C–E než s bází spojenou s emitorem.',0,'Naopak: U_(BR)CE0 je nejnižší, zkrat nebo odpor mezi B a E průrazné napětí zvyšuje.'],
 ['Druhý průraz je nevratné poškození struktury.',1,'Proud se soustředí do horkého místa nebo nastane nárazová ionizace.'],
 ['Proudový druhý průraz vzniká typicky při vypínání indukční zátěže.',1,'U_CE vyskočí při ještě velkém I_C.'],
 ['Proti druhému průrazu pomáhá zrychlit nárůst kolektorového napětí.',0,'Naopak – nárůst se zpomaluje (odlehčovací obvody RC, RCD mezi C a E).'],
 ['Tepelný druhý průraz je způsoben kladnou zpětnou vazbou mezi teplotou a proudem v místě s vyšší proudovou hustotou.',1,'Vznikne horké místo.']]));

add('bjt',1,2,'mezni',()=>{const PM=pick([0.625,3,25,40,65,75,115]),IM=pick([0.1,0.8,3,5,8,15]),UM=pick([40,60,80,100,140]),U=+(UM*pick([0.2,0.3,0.5,0.7,0.9])).toFixed(1),I=Math.min(IM,PM/U);
 return NU(String.raw`Tranzistor má \( U_{CE\,max} = ${UM}\unit{V} \), \( I_{C\,max} = ${tx(IM)}\unit{A} \) a \( P_{C\,max} = ${tx(PM)}\unit{W} \). Jaký největší trvalý kolektorový proud smí téct při \( U_{CE} = ${tx(U)}\unit{V} \)? (mez druhého průrazu zanedbej)`,sig(I,3),tol(I),'A',
  String.raw`Mez výkonu: \( P_{C\,max}/U_{CE} = ${tx(PM)}/${tx(U)} = ${tx(PM/U,3)}\unit{A} \); ${PM/U>IM?String.raw`to je víc než \( I_{C\,max} \), platí proudová mez \( ${tx(IM)}\unit{A} \)`:String.raw`menší než \( I_{C\,max} = ${tx(IM)}\unit{A} \), platí tedy výkonová mez`}.`)});

add('bjt',1,2,'ft',()=>{const b0=pick([50,100,150,200,300,400]),fT=pick([5,30,70,150,300,600]);
 if(R(2)){const fb=fT/b0*1000;return NU(String.raw`Tranzistor má \( f_T = ${fT}\unit{MHz} \) a \( \beta_0 = ${b0} \). Jaký je mezní kmitočet \( f_\beta \) v zapojení SE? (v kHz)`,sig(fb,3),tol(fb),'kHz',
  String.raw`\( f_\beta = \dfrac{f_T}{\beta_0} = \dfrac{${fT}\unit{MHz}}{${b0}} = ${tx(fb,3)}\unit{kHz} \).`)}
 const fb=fT/b0,fa=(1+b0)*fb;return NU(String.raw`Tranzistor má \( \beta_0 = ${b0} \) a mezní kmitočet v zapojení SE \( f_\beta = ${tx(sig(fb,3))}\unit{MHz} \). Jaký je mezní kmitočet \( f_\alpha \) v zapojení SB? (v MHz)`,sig((1+b0)*sig(fb,3),3),tol(fa),'MHz',
  String.raw`\( f_\alpha = (1 + \beta_0) f_\beta = ${b0+1}\cdot${tx(sig(fb,3))} = ${tx((1+b0)*sig(fb,3),3)}\unit{MHz} \) – zapojení SB je mnohem rychlejší.`)});

/* ===== 8. small-signal model of BJT (VP-BJT: U_T = 26 mV) – exam topics Q19–Q20 ===== */
add('bjtmodel',1,3,'pimodel',()=>{const b=pick([50,80,100,120,150,200,250,300]),UA=pick([40,60,80,100,120]),UCE=pick([5,8,10,12,15]),t=R(4);
 const byE=R(2),I=pick(byE?[0.5,1,2,5,10,1000]:[0.2,0.5,1,2,3,5,10]),IE=byE?I:I*(b+1)/b,IB=IE/(b+1),IC=IE-IB;
 const giv=byE?String.raw`emitorový proud \( I_E = ${tx(I)}\unit{mA} \)`:String.raw`kolektorový proud \( I_C = ${tx(I)}\unit{mA} \)`;
 const base=String.raw`Křemíkový tranzistor s \( \beta = ${b} \) má za pokojové teploty ${giv}, \( U_A = ${UA}\unit{V} \), \( U_{CE} = ${UCE}\unit{V} \).`;
 const ibT=byE?String.raw`\( I_B = I_E/(\beta+1) = ${tx(IB*1000,4)}\unit{µA} \)`:String.raw`\( I_B = I_C/\beta = ${tx(IB*1000,4)}\unit{µA} \)`;
 if(t===0){const r=26/IB;return NU(base+String.raw` Jaký je dynamický odpor báze \( r_B \)?`,sig(r,3),tol(r),'Ω',ibT+String.raw`, \( r_B = U_T/I_B = ${tx(r,4)}\unit{\Omega} \).`)}
 if(t===1){const r=26/IE;return NU(base+String.raw` Jaký je dynamický odpor emitoru \( r_E \)?`,sig(r,3),tol(r),'Ω',String.raw`\( I_E = ${tx(IE,4)}\unit{mA} \), \( r_E = U_T/I_E = 26\unit{mV}/${tx(IE,4)}\unit{mA} = ${tx(r,4)}\unit{\Omega} \).`)}
 if(t===2){const g=IC/26*1000;return NU(base+String.raw` Jaká je strmost \( g_m \)? (v mS)`,sig(g,3),tol(g),'mS',String.raw`\( I_C = ${tx(IC,4)}\unit{mA} \), \( g_m = I_C/U_T = ${tx(IC,4)}/0{,}026 = ${tx(g,4)}\unit{mS} \) (\( = \beta/r_B \)).`)}
 const r=(UA+UCE)/IC;return NU(base+String.raw` Jaký je dynamický výstupní odpor \( r_{CE} \)? (v kΩ)`,sig(r,3),tol(r),'kΩ',String.raw`\( I_C = ${tx(IC,4)}\unit{mA} \), \( r_{CE} = \dfrac{U_A + U_{CE}}{I_C} = \dfrac{${UA+UCE}\unit{V}}{${tx(IC,4)}\unit{mA}} = ${tx(r,4)}\unit{k\Omega} \).`)});

add('bjtmodel',1,2,'hparam',()=>{const H=[['h11e','vstupní odpor při výstupu nakrátko [Ω]'],['h12e','zpětný napěťový přenos při vstupu naprázdno [–]'],['h21e','proudový zesilovací činitel při výstupu nakrátko [–]'],['h22e','výstupní vodivost při vstupu naprázdno [S]']];
 if(R(2))return MT('Přiřaď k h-parametru tranzistoru v zapojení SE jeho význam.',shuf(H),'u_BE = h11e·i_B + h12e·u_CE, i_C = h21e·i_B + h22e·u_CE. Výstup nakrátko: u_CE = 0, vstup naprázdno: i_B = 0.');
 const P=[['h11e','r_B = U_T/I_B'],['h21e','β'],['h22e','1/r_CE'],['h12e','zanedbává se (≈ 10⁻⁴)']],k=R(4);
 return S(`Kterému prvku Π-modelu odpovídá parametr ${P[k][0]}?`,P[k][1],P.map(x=>x[1]),`h11e = r_B, h21e = β, h22e = 1/r_CE; h12e (Earlyho jev na vstupu) je tak malý, že se v Π-modelu vynechává.`)});

add('bjtmodel',1,2,'pimodel',()=>{const P=[['r_B','diferenciální odpor propustného přechodu B–E viděný z báze'],['r_E','diferenciální odpor přechodu B–E viděný z emitoru'],['g_m·u_BE','tranzistorový jev – kolektor odsává nosiče vstříknuté emitorem'],['r_CE','Earlyho jev – modulace šířky báze napětím U_CE'],['h12e','zpětné působení U_CE na vstupní charakteristiku']];
 const p=sample(P,4);return MT('Přiřaď k prvku malosignálového modelu BJT fyzikální jev, ze kterého vychází.',p,p.map(x=>x.join(': ')).join('<br>'))});

add('bjtmodel',1,2,'prepocty',()=>{const h11=pick([800,1200,1500,2200,2700,3300,4700]),h21=pick([80,100,150,200,250,300]),h22=pick([10,15,20,25,40,50]),t=R(3);
 const gv=String.raw`Katalog udává pro zapojení SE \( h_{11e} = ${tx(h11)}\unit{\Omega} \), \( h_{21e} = ${h21} \), \( h_{22e} = ${h22}\unit{µS} \).`;
 if(t===0){const g=h21/h11*1000;return NU(gv+String.raw` Jaká je strmost \( g_m \) Π-modelu? (v mS)`,sig(g,3),tol(g),'mS',String.raw`\( g_m = h_{21e}/h_{11e} = ${h21}/${tx(h11)} = ${tx(g,4)}\unit{mS} \).`)}
 if(t===1){const r=1000/h22;return NU(gv+String.raw` Jaký je výstupní odpor \( r_{CE} \)? (v kΩ, \( h_{12e} \) zanedbej)`,sig(r,3),tol(r),'kΩ',String.raw`\( r_{CE} \approx 1/h_{22e} = 1/${h22}\unit{µS} = ${tx(r,4)}\unit{k\Omega} \).`)}
 const r=h11/(1+h21);return NU(gv+String.raw` Jaký je vstupní odpor v zapojení SB \( h_{11b} \) (\( = r_E \))?`,sig(r,3),tol(r),'Ω',String.raw`\( h_{11b} = \dfrac{h_{11e}}{1 + h_{21e}} = \dfrac{${tx(h11)}}{${h21+1}} = ${tx(r,4)}\unit{\Omega} \) – v SB teče vstupem celý emitorový proud.`)});

add('bjtmodel',0,1,'ebers',()=>tfPool([
 ['Ebersův–Mollův model popisuje tranzistor ve všech čtyřech režimech.',1,'Je nelineární – dvě diody a dva řízené zdroje proudu.'],
 ['Malosignálový Π-model platí pro libovolně velké změny napětí a proudů.',0,'Jen pro malé změny kolem jednoho pracovního bodu; pro jiný bod se prvky přepočítají.'],
 ['Zdroje proudu v Ebersově–Mollově modelu jsou řízené proudem diody druhého přechodu.',1,'α_N·I_F u kolektoru, α_I·I_R u emitoru – „do kříže“.'],
 ['Simulátory SPICE používají pro BJT Gummelův–Poonův model.',1,'Je přesnější a má desítky parametrů (IS, BF, VAF, CJE…).'],
 ['T-model je výhodnější než Π-model, když je emitor přímo na zemi.',0,'Naopak – T-model se hodí, když je v emitoru odpor nebo v zapojení SB.'],
 ['Strmost g_m závisí jen na kolektorovém proudu, ne na typu tranzistoru.',1,'g_m = I_C/U_T, při 1 mA asi 38 mS.']]));

/* ===== 9. unipolar transistors (VP-FET: I_D = I_DSS(1 − U_GS/U_P)² = K(U_GS − U_P)², U_DSsat = U_GS − U_P) – exam topics Q33–Q37 ===== */
add('fet',1,3,'fetchar',()=>{const t=R(3);
 if(t<2){const d=t===1,idss=pick([4,6,8,10,12,15,20]),up=-pick([2,2.5,3,4,5,6]);
  const ugs=d?pick([-1.5,-1,-0.5,0.5,1,1.5]):sig(up*pick([0.2,0.25,0.4,0.5,0.6,0.75]),3),id=idss*(1-ugs/up)**2;
  return NU(String.raw`${d?'N-MOSFET s trvalým kanálem':'Tranzistor N-JFET'} má \( I_{DSS} = ${idss}\unit{mA} \) a \( U_P = ${tx(up)}\unit{V} \). Jaký proud drainu teče v saturačním režimu při \( U_{GS} = ${tx(ugs)}\unit{V} \)? (v mA)`,sig(id,3),tol(id),'mA',
   String.raw`\( I_D = I_{DSS}\left(1 - \dfrac{U_{GS}}{U_P}\right)^2 = ${idss}\left(1 - \dfrac{${tx(ugs)}}{${tx(up)}}\right)^2 = ${tx(id,4)}\unit{mA} \).`+(d&&ugs>0?String.raw` Kladné \( U_{GS} \) kanál obohacuje – proud je větší než \( I_{DSS} \).`:''))}
 const K=pick([0.1,0.2,0.25,0.5,1,2]),up=pick([1,1.5,2,2.5,3,4]);
 if(R(2)){const ugs=up+pick([1,1.5,2,3,4,5]),id=K*(ugs-up)**2;
  return NU(String.raw`N-MOSFET s indukovaným kanálem má \( U_P = ${tx(up)}\unit{V} \) a proudový faktor \( K = ${tx(K)}\unit{mA/V^2} \). Jaký proud drainu teče v saturaci při \( U_{GS} = ${tx(ugs)}\unit{V} \)? (v mA)`,sig(id,3),tol(id),'mA',
   String.raw`\( I_D = K (U_{GS} - U_P)^2 = ${tx(K)} \cdot ${tx(ugs-up)}^2 = ${tx(id,4)}\unit{mA} \).`)}
 const id=pick([0.5,1,2,4,5,10]),ugs=up+Math.sqrt(id/K);
 return NU(String.raw`N-MOSFET s indukovaným kanálem má \( U_P = ${tx(up)}\unit{V} \) a \( K = ${tx(K)}\unit{mA/V^2} \). Jaké napětí \( U_{GS} \) je potřeba pro proud \( I_D = ${tx(id)}\unit{mA} \) v saturaci?`,sig(ugs,3),tol(ugs),'V',
  String.raw`\( U_{GS} = U_P + \sqrt{I_D/K} = ${tx(up)} + \sqrt{${tx(id)}/${tx(K)}} = ${tx(ugs,4)}\unit{V} \). Tranzistor je v saturaci, když \( U_{DS} \ge U_{GS} - U_P = ${tx(ugs-up,3)}\unit{V} \).`)});

add('fet',1,2,'fetchar',()=>{const T=pick([['N-JFET',-pick([2,3,4,5]),'j'],['N-MOSFET s indukovaným kanálem',pick([1.5,2,2.5,3]),'e'],['N-MOSFET s trvalým kanálem',-pick([2,3,4]),'d']]);
 const [n,up,k]=T,m=R(3);let ugs,uds;
 if(m===0){ugs=sig(up-pick([0.5,1,1.5]),3);uds=pick([2,5,10])}
 else{ugs=k==='j'?sig(up*pick([0.25,0.5,0.75]),3):k==='e'?up+pick([1,2,3]):pick([-1,0,1]);const s=ugs-up;uds=m===1?sig(s*pick([0.2,0.4,0.6]),2):sig(s+pick([1,2,4]),3)}
 const s=sig(ugs-up,3),M=['uzavřený (OFF)','odporový – řízený odpor','saturační – zesilovač'];
 const why=[String.raw`\( U_{GS} \le U_P \) – kanál je uzavřený, \( I_D = 0 \).`,String.raw`\( U_{DS\,sat} = U_{GS} - U_P = ${tx(s)}\unit{V} \gt U_{DS} \) – odporový režim, kanál není zaškrcený.`,String.raw`\( U_{DS\,sat} = U_{GS} - U_P = ${tx(s)}\unit{V} \le U_{DS} \) – kanál je zaškrcený, saturace (odpovídá aktivnímu režimu BJT).`][m];
 return S(String.raw`${n} má prahové napětí \( U_P = ${tx(up)}\unit{V} \). V jakém režimu pracuje při \( U_{GS} = ${tx(ugs)}\unit{V} \) a \( U_{DS} = ${tx(uds)}\unit{V} \)?`,M[m],M,why)});

add('fet',1,2,'fetchar',()=>{const P=[['N-JFET','vede při U_GS = 0 (I_DSS), zavírá se záporným U_GS až do U_P < 0'],['N-MOSFET s trvalým kanálem','vede při U_GS = 0, pracuje se zápornými i kladnými U_GS'],['N-MOSFET s indukovaným kanálem','při U_GS = 0 nevede, proud teče až od U_GS > U_P > 0'],['P-JFET','vede při U_GS = 0, zavírá se kladným U_GS až do U_P > 0'],['P-MOSFET s indukovaným kanálem','při U_GS = 0 nevede, proud teče až od U_GS < U_P < 0']];
 const p=sample(P,4);return MT('Přiřaď k tranzistoru tvar jeho převodní charakteristiky I_D(U_GS).',p,p.map(x=>x.join(': ')).join('<br>'))});

add('fet',1,3,'fetmodel',()=>{const t=R(3);
 if(t===0){const idss=pick([4,6,8,10,12,15,20]),up=-pick([2,3,4,5,6]),ugs=sig(up*pick([0,0.2,0.25,0.5,0.6]),3)||0,g=2*idss/up**2*(ugs-up);
  return NU(String.raw`N-JFET má \( I_{DSS} = ${idss}\unit{mA} \), \( U_P = ${tx(up)}\unit{V} \) a pracuje v saturaci při \( U_{GS} = ${tx(ugs)}\unit{V} \). Jaká je strmost \( g_m \)? (v mS)`,sig(g,3),tol(g),'mS',
   String.raw`\( g_m = \dfrac{2 I_{DSS}}{U_P^2}(U_{GS} - U_P) = \dfrac{2\cdot${idss}}{${up*up}}\cdot${tx(ugs-up,3)} = ${tx(g,4)}\unit{mS} \)`+(ugs===0?String.raw` – při \( U_{GS} = 0 \) je strmost největší, \( g_{m0} = 2I_{DSS}/|U_P| \).`:'.'))}
 if(t===1){const K=pick([0.1,0.2,0.5,1,2,5]),id=pick([0.5,1,2,5,10,20]),g=2*Math.sqrt(K*id);
  return NU(String.raw`E-MOSFET s proudovým faktorem \( K = ${tx(K)}\unit{mA/V^2} \) pracuje v saturaci s proudem \( I_D = ${tx(id)}\unit{mA} \). Jaká je strmost \( g_m \)? (v mS)`,sig(g,3),tol(g),'mS',
   String.raw`\( g_m = 2\sqrt{K I_D} = 2\sqrt{${tx(K)}\cdot${tx(id)}} = ${tx(g,4)}\unit{mS} \) (rozměr: \( \sqrt{\mathrm{mA/V^2}\cdot\mathrm{mA}} = \mathrm{mA/V} \)).`)}
 const id=pick([0.5,1,2,4,5,10]),UA=pick([20,40,50,80,100]),uds=pick([5,8,10,12,15]),r=(UA+uds)/id;
 return NU(String.raw`FET v saturaci: \( I_D = ${tx(id)}\unit{mA} \), \( U_{DS} = ${uds}\unit{V} \), Earlyho napětí \( U_A = ${UA}\unit{V} \). Jaký je dynamický výstupní odpor \( r_{DS} = 1/g_{DS} \)? (v kΩ)`,sig(r,3),tol(r),'kΩ',
  String.raw`\( g_{DS} \approx \dfrac{I_D}{U_A + U_{DS}} \Rightarrow r_{DS} = \dfrac{${UA+uds}\unit{V}}{${tx(id)}\unit{mA}} = ${tx(r,4)}\unit{k\Omega} \).`)});

add('fet',1,2,'fetbod',()=>{
 if(R(2)){const idss=pick([6,8,10,12,15,20]),up=-pick([2,3,4,5]),RS=pick([100,150,220,330,470]),I0=idss/1000;
  const a=RS*I0/up**2,b=1-2*RS*I0/up,c=RS*I0,D=Math.sqrt(b*b-4*a*c),u1=(-b+D)/(2*a),u2=(-b-D)/(2*a),ID=-u1/RS*1000,t=R(3);
  const base=String.raw`N-JFET má \( I_{DSS} = ${idss}\unit{mA} \), \( U_P = ${tx(up)}\unit{V} \). Hradlo je přes \( R_G = 1\unit{M\Omega} \) na zemi, source přes \( R_S = ${RS}\unit{\Omega} \). Tranzistor je v saturaci.`;
  const sol=String.raw`\( U_G = 0 \Rightarrow U_{GS} = -R_S I_D \); dosazení do \( I_D = I_{DSS}(1 - U_{GS}/U_P)^2 \) dá kvadratickou rovnici s kořeny \( ${tx(u1,4)}\unit{V} \) a \( ${tx(u2,4)}\unit{V} \). Druhý je za prahem (\( U_{GS} \lt U_P \)), platí \( U_{GS} = ${tx(u1,4)}\unit{V} \), \( I_D = -U_{GS}/R_S = ${tx(ID,4)}\unit{mA} \).`;
  if(t===0)return NU(base+String.raw` Jaké je napětí \( U_{GS} \)?`,sig(u1,3),tol(u1),'V',sol);
  if(t===1)return NU(base+String.raw` Jaký je proud drainu? (v mA)`,sig(ID,3),tol(ID),'mA',sol);
  const udd=pick([9,12,15,18,24]),rd=(udd+up)/ID;
  return NU(base+String.raw` Jaký největší odpor \( R_D \) smí být v drainu při \( U_{DD} = ${udd}\unit{V} \), aby tranzistor zůstal v saturaci? (v kΩ)`,sig(rd,3),tol(rd),'kΩ',
   sol+String.raw` \( U_{DS\,sat} = U_{GS} - U_P = ${tx(u1-up,3)}\unit{V} \), \( U_S = ${tx(-u1,3)}\unit{V} \); \( R_{D\,max} = \dfrac{U_{DD} - U_{DS\,sat} - U_S}{I_D} = \dfrac{${udd} - ${tx(-up)}}{${tx(ID,4)}\unit{mA}} = ${tx(rd,4)}\unit{k\Omega} \).`)}
 const udd=pick([12,15,20,24]),RD=pick([4.7,10,16,22]),K=pick([0.04,0.05,0.1,0.2]),up=pick([1.5,2,2.5,3]),rk=RD*K,x=(-1+Math.sqrt(1+4*rk*(udd-up)))/(2*rk),ugs=up+x,id=K*x*x,t=R(3);
 const base=String.raw`E-MOSFET (\( U_P = ${tx(up)}\unit{V} \), \( K = ${tx(K)}\unit{mA/V^2} \)) má v drainu \( R_D = ${tx(RD)}\unit{k\Omega} \) na \( U_{DD} = ${udd}\unit{V} \) a hradlo spojené s drainem přes \( R_G = 2\unit{M\Omega} \).`;
 const sol=String.raw`Hradlem neteče proud, takže \( U_{GS} = U_{DS} = U_{DD} - R_D K (U_{GS} - U_P)^2 \). Pro \( x = U_{GS} - U_P \): \( ${tx(rk,3)}\,x^2 + x - ${tx(udd-up)} = 0 \), kladný kořen \( x = ${tx(x,4)}\unit{V} \), \( U_{GS} = ${tx(ugs,4)}\unit{V} \), \( I_D = K x^2 = ${tx(id,4)}\unit{mA} \).`;
 if(t===0)return NU(base+String.raw` Jaké je napětí \( U_{GS} \) (\( = U_{DS} \))?`,sig(ugs,3),tol(ugs),'V',sol);
 if(t===1)return NU(base+String.raw` Jaký je proud drainu? (v mA)`,sig(id,3),tol(id),'mA',sol);
 const g=2*K*x;return NU(base+String.raw` Jaká je strmost v pracovním bodě? (v mS)`,sig(g,3),tol(g),'mS',sol+String.raw` \( g_m = 2Kx = ${tx(g,4)}\unit{mS} \).`)});

add('fet',1,1,'jfet',()=>tfPool([
 ['Hradlo JFET s kanálem N tvoří oblasti P⁺, jejichž přechod s kanálem je polarizovaný závěrně.',1,'Proto hradlem teče jen nepatrný závěrný proud.'],
 ['U N-JFET se zápornějším U_GS vyprázdněná oblast zužuje a kanál rozšiřuje.',0,'Naopak – větší závěrné napětí vyprázdněnou oblast rozšíří a kanál zúží.'],
 ['Vyprázdněná oblast JFET je u drainu širší než u source.',1,'U drainu je mezi hradlem a kanálem větší závěrné napětí (U_DG > U_SG).'],
 ['Saturace JFET nastane, když se kanál u drainu zaškrtí, tj. při U_DS = U_GS − U_P.',1,'Další zvětšování U_DS už proud skoro nemění.'],
 ['N-MOSFET s indukovaným kanálem vede už při U_GS = 0.',0,'Nevede – kanál (inverzní vrstva) vznikne až při U_GS > U_P > 0. Při U_GS = 0 vede D-MOSFET a JFET.'],
 ['Inverzní vrstva E-MOSFET vzniká z menšinových elektronů substrátu P přitažených kladným hradlem.',1,'Kladné hradlo odpudí díry a přitáhne elektrony – pod oxidem vznikne vrstva typu N.'],
 ['Body dioda MOSFET je přechod mezi substrátem (spojeným se source) a drainem.',1,'Proto MOSFET vede i při obrácené polaritě U_DS.'],
 ['D-MOSFET smí pracovat se zápornými i kladnými U_GS.',1,'Hradlo je izolované; záporné U_GS kanál ochuzuje, kladné obohacuje.']]));

add('fet',1,1,'mospruraz',()=>tfPool([
 ['Oxid pod hradlem MOSFET prorazí už při napětí U_GS řádově 10–20 V.',1,'Oxid je tenký (pod 1 µm); proto se hradlo chrání Zenerovou diodou nebo transilem.'],
 ['Průraz oxidu hradla je vratný – po odeznění přepětí tranzistor funguje dál.',0,'Je nevratný – v oxidu vznikne vodivý kanálek.'],
 ['Statická elektřina je pro MOSFET nebezpečná, protože hradlo má obrovský izolační odpor a malou kapacitu.',1,'Malý náboj na něm vytvoří velké napětí; chrání se zkratovací pružinkou, antistatickým obalem, uzemněním.'],
 ['Průraz kanálu při velkém U_DS začíná lavinovou ionizací a může přejít v tepelný průraz.',1,'U výkonových tranzistorů až s mechanickým poškozením pouzdra.'],
 ['Odpor mezi G a S chrání MOSFET tím, že hradlo nezůstane „plovoucí“.',1,'Bez něj se hradlo může nabít na neznámé napětí a tranzistor se samovolně otevře nebo prorazí.'],
 ['Sériový odpor do hradla zvyšuje napětí U_GS při statickém výboji.',0,'Omezuje proud a zákmity; napětí omezí Zenerova dioda nebo transil mezi G a S.']]));

add('fet',1,1,'soa',()=>tfPool([
 ['MOSFET na rozdíl od BJT nemá v SOA mez druhého průrazu.',1,'Při velkých proudech má záporný teplotní součinitel, proud se nesoustředí do horkého místa.'],
 ['V SOA MOSFET je při malém napětí šikmá hranice daná odporem R_DS(on).',1,'I_D = U_DS/R_DS(on) – víc proudu plně otevřený kanál nepropustí.'],
 ['Mez největšího výkonu je v logaritmických osách přímka se sklonem −1.',1,'Hyperbola U·I = P se v log–log osách zobrazí jako přímka.'],
 ['Pro krátké impulzy je dovolený výkon v SOA menší než pro trvalý provoz.',0,'Větší – tepelná kapacita přechodu krátký impulz pohltí.'],
 ['Bipolární tranzistory lze řadit paralelně bez emitorových odporů, protože se proud rozdělí sám.',0,'BJT mají kladný teplotní součinitel – teplejší převezme proud. Bez obtíží se řadí paralelně MOSFET.'],
 ['Katalogová SOA platí pro pouzdro na 25 °C; při vyšší teplotě se meze snižují (derating).',1,'Stejně jako u výkonu v kap. chlazení.']]));
}

