/* BPC-NEO – data for the shared parts of the guide (engine/guide.js) and the subject's widgets.
   Chapters are added one at a time (see materials/bpc-neo/plan.md); required/exam grow with them. */
Studovna.guide={
/* required (topics covered by the official exam question list): [group, [[item, anchor], …]] */
required:[
 ['Pasivní součástky',[
  ['Vyjmenovat katalogové parametry rezistoru (tolerance, jmenovité zatížení a napětí, TKR, teplotní rozsah) a co omezuje jeho použití','rezistory-param'],
  ['Porovnat konstrukce rezistorů: drátové, uhlíkové, hmotové, metalizované, metaloxidové, SMD tenko- a tlustovrstvé, fóliové','rezistory-druhy'],
  ['Vysvětlit parametry kondenzátoru: kapacita, napětí, izolační odpor, ztrátový činitel tg δ, ESR, ESL, TKK','kondenzatory'],
  ['Porovnat druhy kondenzátorů: fóliové, slídové, keramické třídy I a II, elektrolytické Al, polymerové, tantalové, superkapacitory, bezpečnostní X/Y','kondenzatory-druhy'],
  ['Vysvětlit parametry cívky: indukčnost, proud a sycení, odpor vinutí, činitel jakosti Q','civky'],
  ['Popsat materiály jader a konstrukce cívek (vzduch, plechy, prášková jádra, ferity Mn-Zn a Ni-Zn, toroid, perla)','civky-jadra'],
  ['Nakreslit náhradní model reálného R, C a L a vysvětlit kmitočtovou závislost impedance a vlastní rezonanci','parazity']]],
 ['Chlazení',[
  ['Vysvětlit, proč a jakými mechanismy se teplo odvádí (vedení, proudění, sálání) a jaké jsou způsoby chlazení','teplo'],
  ['Popsat analogii tepelného a elektrického obvodu: výkon ↔ proud, teplota ↔ napětí, tepelný odpor a kapacita','analogie'],
  ['Nakreslit tepelný obvod součástky na chladiči (R<sub>th jc</sub>, R<sub>th ch</sub>, R<sub>th ha</sub>) a spočítat teplotu čipu, pouzdra a chladiče','obvod'],
  ['Postupem krok za krokem spočítat dovolený výkon bez chladiče a největší tepelný odpor chladiče pro zadaný výkon','postup'],
  ['Vysvětlit derating – lineární pokles dovoleného výkonu s teplotou pouzdra','derating'],
  ['Popsat vliv styku pouzdra s chladičem (pasta, izolační podložka) a chlazení přes měď DPS','styk']]],
 ['Diody',[
  ['Nakreslit do jednoho grafu VA charakteristiky Si, Ge a Schottkyho diody v obou směrech s typickými hodnotami napětí a proudů','va'],
  ['Napsat Shockleyho rovnici, spočítat proud, napětí a dynamický odpor diody; popsat teplotní závislost','va-teplota'],
  ['Definovat průrazné napětí, vysvětlit Zenerův, lavinový a tepelný průraz a vyznačit průraz ve VA charakteristice','pruraz'],
  ['Vysvětlit dobu zotavení (t_s, t_r), její příčinu a důsledky a nakreslit průběh proudu a napětí','zotaveni'],
  ['Porovnat druhy diod podle konstrukce a použití (usměrňovací, rychlé, Schottky, Zener, varikap, transil)','typy']]],
 ['Usměrňovače a diodové obvody',[
  ['Nakreslit jednopulzní usměrňovač se sběrným kondenzátorem, vysvětlit činnost a načrtnout průběhy napětí a proudů','jednopulzni'],
  ['Totéž pro dvoupulzní uzlový usměrňovač; porovnat zapojení (zvlnění, závěrné napětí, počet diod, transformátor)','dvoupulzni'],
  ['Totéž pro můstkový usměrňovač','mustek'],
  ['Navrhnout sběrný kondenzátor pro dané zvlnění a vysvětlit proudové špičky diod a soft start','kondenzator'],
  ['Nakreslit kaskádní násobič napětí, vysvětlit postupné nabíjení a použití','nasobic'],
  ['Nakreslit diodový spínač signálu a spočítat jeho přenos z dynamického odporu diody','dspinac'],
  ['Navrhnout parametrický stabilizátor se Zenerovou diodou (R0, zatížení diody, činitel stabilizace)','zener']]],
 ['Bipolární tranzistor',[
  ['Nakreslit strukturu a značku NPN a PNP a vysvětlit tranzistorový jev (podmínky: tenká báze, silně dotovaný emitor)','princip'],
  ['Definovat pracovní režimy podle polarizace přechodů a vyznačit je ve výstupních charakteristikách','rezimy'],
  ['Nakreslit vstupní a výstupní charakteristiky s osami a typickými hodnotami','charakteristiky'],
  ['Vysvětlit Earlyho jev, nakreslit charakteristiky a uvést jeho vliv na model (r_CE)','early'],
  ['Nakreslit Darlingtonovo a Sziklaiovo zapojení a porovnat je','darlington'],
  ['Popsat první a druhý průraz a opatření proti nim','pruraz-bjt'],
  ['Uvést mezní parametry a nakreslit SOA','mezni'],
  ['Definovat mezní a tranzitní kmitočet a vztah mezi f_α, f_β a f_T','ft']]],
 ['Model BJT',[
  ['Vysvětlit h-parametry (rovnice, podmínky měření, význam, jednotky) a nakreslit hybridní model','hparam'],
  ['Nakreslit Π- a T-model a vysvětlit, z jakého fyzikálního jevu plyne každý prvek','pimodel'],
  ['Spočítat r_B, r_E, g_m a r_CE z pracovního bodu (VP-BJT)','pimodel'],
  ['Převést h-parametry na prvky Π-modelu (g_m = h21e/h11e, r_CE ≈ 1/h22e)','prepocty']]],
 ['Unipolární tranzistor',[
  ['Nakreslit strukturu N-JFET a vysvětlit řízení kanálu závěrně polarizovaným hradlem a jeho zaškrcení','jfet'],
  ['Nakreslit strukturu N-MOSFET, vysvětlit vznik indukovaného kanálu, rozdíl proti trvalému kanálu a body diodu','mosfet'],
  ['Načrtnout převodní charakteristiky N-JFET, D- a E-MOSFET s typickými hodnotami a popsat, čím se liší','fetchar'],
  ['Definovat režimy (uzavřený, odporový, saturační), hranici U<sub>DS sat</sub> a spočítat I<sub>D</sub> z kvadratické aproximace (VP-FET)','fetchar'],
  ['Spočítat pracovní bod JFET s odporem ve source a E-MOSFET se zpětnou vazbou z drainu (správný kořen kvadratické rovnice)','fetbod'],
  ['Nakreslit malosignálový model FET a spočítat g<sub>m</sub> a g<sub>DS</sub>','fetmodel'],
  ['Popsat průraz kanálu a průraz oxidu hradla a ochrany proti nim','mospruraz'],
  ['Načrtnout SOA MOSFET a BJT a vysvětlit jednotlivé meze','soa'],
  ['Porovnat FET a BJT: vstup, ztráty, buzení hradla, paralelní řazení','srovnani']]],
 ['Zesilovače',[
  ['Nastavit pracovní bod pevným proudem, vazbou z kolektoru a děličem s R<sub>E</sub> a vysvětlit, co ho stabilizuje','pracbod'],
  ['Spočítat zesilovač SE: pracovní bod, r<sub>vst</sub>, r<sub>výst</sub> a A<sub>U</sub> s C<sub>E</sub> i bez něj','vypocet'],
  ['Porovnat SE, SC, SB a SS, SD, SG: zesílení, odpory, fáze, použití','zapojeni'],
  ['Vysvětlit třídy A, B, AB: pracovní bod, účinnost, zkreslení a dvojčinné zapojení','tridy'],
  ['Vysvětlit aktivní zátěž, její vliv na zesílení a realizaci proudovým zrcadlem','aktivni'],
  ['Vysvětlit Millerovu kapacitu, její vliv na horní mezní kmitočet a způsoby potlačení','miller'],
  ['Nakreslit kaskodu SE–SB a vysvětlit, proč má velkou šířku pásma','kaskoda']]],
 ['Spínače a zdroje proudu',[
  ['Nakreslit spínač s BJT pro indukční zátěž a vysvětlit, proč se do báze dává víc proudu, než je nutné','bjtspinac'],
  ['Vysvětlit saturační zpoždění a obvody, které vypnutí zrychlí (C<sub>B</sub>, Schottkyho dioda)','bjtspinac'],
  ['Vysvětlit přepětí při vypnutí cívky a porovnat ochrany: nulová dioda, dioda se ZD, snubber RC','induktivni'],
  ['Nakreslit násobič kapacity, vysvětlit jeho princip, využití a rozdíl proti stabilizátoru','nasobickap'],
  ['Nakreslit stabilizátor proudu s BJT a ZD a odvodit proud i ztrátový výkon tranzistoru','zdrojproudu']]],
 ['Zpětná vazba',[
  ['Nakreslit blokové schéma zesilovače se zpětnou vazbou a odvodit Blackův vztah','blackuv'],
  ['Vysvětlit, jak záporná vazba ovlivní zesílení, jeho stálost, šířku pásma a zkreslení','vlivzv'],
  ['Rozlišit čtyři druhy vazby a jejich vliv na vstupní a výstupní odpor','druhyzv'],
  ['Vysvětlit kladnou vazbu a podmínku, kdy se obvod rozkmitá','kladnazv']]],
 ['Reálný operační zesilovač',[
  ['Nakreslit zjednodušený model OZ a porovnat ideální a reálný OZ s typickými hodnotami','idealni'],
  ['Vysvětlit offset, klidový proud, proudovou nesymetrii a drift a jejich vliv na výstup','realny'],
  ['Definovat CMR a PSR a uvést typické hodnoty','cmr'],
  ['Definovat šířku pásma a GBW a načrtnout charakteristiky pro zesílení 1, 10 a 100','gbw'],
  ['Definovat rychlost přeběhu a odvodit největší kmitočet nezkresleného sinusu','sr'],
  ['Vyjmenovat kategorie OZ a jejich určující parametry','kategorie']]],
 ['Lineární zapojení s OZ',[
  ['Nakreslit invertující a neinvertující zesilovač, odvodit přenos a určit vstupní impedanci','invertujici'],
  ['Vysvětlit virtuální zem a podmínky, za kterých platí pravidla ideálního OZ','ozpravidla'],
  ['Nakreslit invertující sumátor a odvodit výstupní napětí','sumator'],
  ['Odvodit výstup rozdílového zesilovače a podmínku potlačení souhlasného napětí','diferencni'],
  ['Nakreslit přístrojový zesilovač se třemi OZ a porovnat ho s rozdílovým','pristrojovy'],
  ['Nakreslit převodník proud/napětí, odvodit převod a zdůvodnit nulový vstupní odpor','prevodnik'],
  ['Nakreslit integrátor a odvodit jeho přenosovou funkci','integrator']]],
 ['Nelineární zapojení s OZ',[
  ['Nakreslit jednocestný usměrňovač s OZ, popsat funkci a průběhy v uzlech; vysvětlit, proč je lepší zapojení se dvěma diodami','ozusmer'],
  ['Nakreslit dvoucestný usměrňovač se dvěma OZ, popsat funkci a průběhy napětí ve všech uzlech','ozusmer2']]],
 ['Zdroje a stabilizátory',[
  ['Nakreslit blokové schéma stabilizovaného lineárního zdroje a popsat funkci každého bloku','blokove'],
  ['Navrhnout stabilizátor se Zenerovou diodou a emitorovým sledovačem (R, I<sub>B</sub>, ztráta tranzistoru)','parametricky'],
  ['Vysvětlit a spočítat zpětnovazební stabilizátor s T<sub>1</sub>, T<sub>2</sub> a ZD','zpetnovazebni'],
  ['Spočítat výstup stabilizátoru s OZ a odpor proudové pojistky','ochrana'],
  ['Vyjmenovat aplikační zásady 78xx/79xx a 317/337 a spočítat dělič 317','trisvorkove'],
  ['Nakreslit proudové posílení 78xx s omezením proudu a vysvětlit, kudy teče proud','posileni'],
  ['Nakreslit sledovací symetrický zdroj a vysvětlit, proč záporná větev kopíruje kladnou','sledovaci'],
  ['Nakreslit zdroj z 230 V bez transformátoru a vysvětlit význam součástek','sitovy']]],
 ['Oscilátory',[
  ['Nakreslit obecný zpětnovazební oscilátor a napsat fázovou a amplitudovou podmínku kmitů','podminky'],
  ['Vysvětlit princip tříbodového oscilátoru a nakreslit Hartleyův, Colpittsův a Clappův','lc'],
  ['Nakreslit oscilátor s OZ a Wienovým článkem, popsat funkci, rozběh a udržení kmitů','wien'],
  ['Vysvětlit regenerativní oscilátor: záporný diferenciální odpor a rezonanční obvod','regenerativni'],
  ['Nakreslit náhradní schéma krystalu, uvést typické Q a vlastnosti krystalového oscilátoru','krystal']]],
 ['Klopné obvody a generátory',[
  ['Nakreslit generátor obdélníku a trojúhelníku se dvěma OZ, popsat funkci a průběhy','tvarove'],
  ['Rozdělit klopné obvody podle počtu stabilních stavů a uvést jejich použití','ko'],
  ['Nakreslit vnitřní strukturu časovače 555 a popsat funkci jednotlivých částí','c555']]],
 ['Kmitočtové filtry',[
  ['Vysvětlit toleranční pole, nakreslit ho pro dolní propust a vyznačit pásma, zvlnění a potlačení','pole'],
  ['Vyjmenovat aproximační funkce a jejich typické vlastnosti','aproximace'],
  ['Vysvětlit, jak řád filtru souvisí s přenosovou funkcí a se strmostí charakteristiky, a nakreslit to','rad']]],
 ['Optoelektronika',[
  ['Vyjmenovat polovodičové detektory s vnitřním fotoefektem, jejich princip a vlastnosti','detektory'],
  ['Načrtnout VA charakteristiku fotodiody se zářením a bez něj a vyznačit tři režimy','fotodioda'],
  ['Vysvětlit princip LED, na čem závisí vlnová délka a jak se dělá bílá LED','led'],
  ['Popsat optron, jeho použití, konfigurace, parametry a CTR','optron'],
  ['Vysvětlit, co je SSR, k čemu slouží a jaká má základní zapojení','ssr']]],
 ['Speciální součástky',[
  ['Popsat strukturu, značku a VA charakteristiku tyristoru a podmínky sepnutí a vypnutí','tyristor'],
  ['Totéž pro triak a diak, uvést jejich použití','triak'],
  ['Vysvětlit vratnou pojistku polyswitch a její použití','polyswitch'],
  ['Vysvětlit varistor, nakreslit jeho VA charakteristiku','varistor'],
  ['Rozlišit termistory NTC a PTC, nakreslit charakteristiky a uvést použití','termistory'],
  ['Popsat princip a použití Peltierova článku','peltier'],
  ['Vysvětlit transil a rozdíl proti Zenerově diodě','tvs']]]
],
/* exam topics in own words: [topic, [[question, anchor], …]] */
exam:[
 ['Pasivní součástky',[
  ['(1) Důležité parametry lineárních rezistorů a vlastnosti, které omezují jejich použití','rezistory-param'],
  ['(2) Základní konstrukce lineárních rezistorů a jejich typické vlastnosti','rezistory-druhy'],
  ['(3) Důležité parametry kondenzátorů a vlastnosti, které omezují jejich použití','kondenzatory'],
  ['(4) Základní konstrukce kondenzátorů a jejich typické vlastnosti','kondenzatory-druhy'],
  ['(5) Důležité parametry cívek a vlastnosti, které omezují jejich použití','civky'],
  ['(6) Základní konstrukce cívek a jejich typické vlastnosti','civky-jadra']]],
 ['Chlazení',[
  ['(7) Postup výpočtu chlazení součástky pomocí analogie tepelného a elektrického obvodu, předvedený na jednoduchém příkladu','postup']]],
 ['Diody',[
  ['(8) VA charakteristiky křemíkové, germaniové a Schottkyho diody v propustném i závěrném směru s typickými hodnotami','va'],
  ['(9) Průrazné napětí diody, mechanismy průrazu a jejich místo ve VA charakteristice','pruraz'],
  ['(10) Doba zotavení diody v závěrném směru: příčina, důsledky, průběh napětí a proudu','zotaveni']]],
 ['Usměrňovače a diodové obvody',[
  ['(11) Jednopulzní usměrňovač se sběrným kondenzátorem: zapojení, činnost, průběhy napětí a proudů, srovnání s ostatními','jednopulzni'],
  ['(12) Dvoupulzní usměrňovač se sběrným kondenzátorem: zapojení, činnost, průběhy, srovnání','dvoupulzni'],
  ['(13) Můstkový usměrňovač se sběrným kondenzátorem: zapojení, činnost, průběhy, srovnání','mustek'],
  ['(14) Kaskádní násobič napětí: zapojení, princip, použití','nasobic'],
  ['(15) Diodový spínač signálu: zapojení a princip','dspinac']]],
 ['Bipolární tranzistor',[
  ['(16) Struktura a schematická značka NPN a PNP, princip tranzistorového jevu','princip'],
  ['(17) Pracovní režimy BJT a jejich vyznačení ve výstupních charakteristikách','rezimy'],
  ['(18) Vstupní a výstupní charakteristiky BJT s osami a typickými hodnotami','charakteristiky'],
  ['(23) Darlingtonova dvojice a Sziklaiovo zapojení: použití a rozdíl','darlington'],
  ['(27) Druhy průrazů struktury BJT a opatření proti nim','pruraz-bjt'],
  ['(28) Mezní parametry BJT a omezení využitelné oblasti charakteristik','mezni'],
  ['(29) Earlyho jev: projev, charakteristiky, promítnutí do modelu','early'],
  ['(30) Tranzitní kmitočet BJT','ft']]],
 ['Model BJT',[
  ['(19) h-parametry: co popisují a schéma odpovídajícího modelu tranzistoru','hparam'],
  ['(20) Malosignálový linearizovaný model BJT: význam prvků a souvislost s fyzikálními jevy','pimodel']]],
 ['Unipolární tranzistor',[
  ['(33) Struktura N-JFET a princip jeho činnosti','jfet'],
  ['(34) Struktura N-MOSFET a princip jeho činnosti','mosfet'],
  ['(35) Průrazy struktury MOS a opatření proti nim','mospruraz'],
  ['(36) Převodní charakteristiky N-JFET, E-MOSFET a D-MOSFET s osami a typickými hodnotami a jejich rozdíly','fetchar'],
  ['(37) SOA: co to je, jak vypadá pro MOSFET a pro BJT a co omezuje jednotlivé části','soa']]],
 ['Zesilovače',[
  ['(21) Třídy zesilovačů A, B a AB: vlastnosti a nastavení pracovního bodu','tridy'],
  ['(22) Aktivní zátěž v kolektoru: vliv na zesílení a realizace','aktivni'],
  ['(24) Millerova kapacita v zapojení SE: vliv a potlačení','miller'],
  ['(25) Kaskodové zapojení SE–SB: činnost a význam','kaskoda']]],
 ['Spínače a zdroje proudu',[
  ['(26) BJT jako spínač indukční zátěže: ochrana tranzistoru a zrychlení zapnutí i vypnutí','bjtspinac'],
  ['(31) Násobič kapacity: zapojení a využití','nasobickap'],
  ['(32) Stabilizátor proudu s BJT a Zenerovou diodou: zapojení, proud a ztrátový výkon tranzistoru','zdrojproudu']]],
 ['Zpětná vazba',[
  ['(81) Zpětná vazba: Blackův vztah, blokové schéma a vliv záporné vazby na vlastnosti zesilovače','blackuv']]],
 ['Reálný operační zesilovač',[
  ['(38) Zjednodušený model reálného OZ, rozdíly proti ideálnímu, parametry a typické hodnoty','idealni'],
  ['(39) Činitele CMR a PSR a jejich velikost','cmr'],
  ['(40) Rychlost přeběhu, typické hodnoty a vliv na největší kmitočet signálu','sr'],
  ['(41) Šířka pásma a GBW s grafem','gbw'],
  ['(42) Kmitočtové charakteristiky neinvertujícího zesilovače pro zesílení 1, 10 a 100','gbw'],
  ['(43) Kategorie OZ podle účelu a jejich určující parametry','kategorie']]],
 ['Lineární zapojení s OZ',[
  ['(44) Invertující zesilovač: zapojení, odvození přenosu, vstupní impedance','invertujici'],
  ['(45) Neinvertující zesilovač: zapojení, odvození přenosu, vstupní impedance','neinvertujici'],
  ['(46) Invertující sumátor se dvěma vstupy: zapojení a odvození výstupu','sumator'],
  ['(47) Rozdílový zesilovač: odvození a podmínka potlačení souhlasného napětí','diferencni'],
  ['(48) Přístrojový zesilovač se třemi OZ a srovnání s rozdílovým','pristrojovy'],
  ['(49) Převodník proud/napětí: zapojení, převod, vstupní odpor','prevodnik'],
  ['(50) Invertující integrátor: zapojení a přenosová funkce','integrator']]],
 ['Nelineární zapojení s OZ',[
  ['(51) Jednocestný usměrňovač s OZ: zapojení, funkce a průběhy v uzlech','ozusmer'],
  ['(52) Dvoucestný usměrňovač s OZ: zapojení, funkce a průběhy v uzlech','ozusmer2']]],
 ['Zdroje a stabilizátory',[
  ['(53) Symetrický zdroj ve sledovacím zapojení: schéma a funkce','sledovaci'],
  ['(77) Blokové schéma stabilizovaného lineárního zdroje a funkce bloků','blokove'],
  ['(78) Zásady použití třísvorkových stabilizátorů 78xx, 79xx, 317 a 337','trisvorkove'],
  ['(79) Proudové posílení 78xx s omezením výstupního proudu','posileni'],
  ['(80) Stabilizovaný zdroj přímo z 230 V bez transformátoru: schéma a význam součástek','sitovy']]],
 ['Oscilátory',[
  ['(54) Zpětnovazební oscilátor: obecné zapojení a obě podmínky kmitů','podminky'],
  ['(55) Tříbodové oscilátory: princip, zapojení a typy','lc'],
  ['(56) Oscilátor s OZ a Wienovým článkem: zapojení, funkce, vznik a udržení kmitů','wien'],
  ['(58) Regenerativní (parametrické) oscilátory a jejich princip','regenerativni'],
  ['(59) Krystalový oscilátor: vlastnosti, náhradní schéma krystalu a činitel jakosti','krystal']]],
 ['Klopné obvody a generátory',[
  ['(57) Generátor obdélníku a trojúhelníku se dvěma OZ: zapojení, funkce a průběhy','tvarove'],
  ['(60) Klopné obvody podle počtu stabilních stavů a jejich využití','ko'],
  ['(61) Časovač 555: vnitřní struktura a funkce jednotlivých částí','c555']]],
 ['Kmitočtové filtry',[
  ['(62) Toleranční pole filtru: význam a náčrt pro dolní propust','pole'],
  ['(63) Aproximační funkce a jejich vlastnosti','aproximace'],
  ['(64) Řád filtru, přenosová funkce a modulová charakteristika','rad']]],
 ['Optoelektronika',[
  ['(65) Polovodičové detektory záření s vnitřním fotoefektem','detektory'],
  ['(66) VA charakteristika fotodiody a její tři režimy','fotodioda'],
  ['(67) Princip LED, vlnová délka záření a bílá LED','led'],
  ['(68) Optron: použití, konfigurace, parametry a CTR','optron'],
  ['(69) SSR: použití a základní zapojení','ssr']]],
 ['Speciální součástky',[
  ['(70) Tyristor: struktura, značka, charakteristika, sepnutí a vypnutí, použití','tyristor'],
  ['(71) Triak a diak: značky, charakteristiky, sepnutí a vypnutí, použití','triak'],
  ['(72) Vratná pojistka polyswitch','polyswitch'],
  ['(73) Varistor a jeho VA charakteristika','varistor'],
  ['(74) Typy termistorů, charakteristiky a použití','termistory'],
  ['(75) Peltierův článek: princip a použití','peltier'],
  ['(76) Transil a rozdíl proti Zenerově diodě','tvs']]]
],
cardTopics:{zaklady:'Opakování obvodů',pasivni:'Pasivní součástky',chlazeni:'Chlazení',pn:'Přechod PN',diody:'Diody',usmernovace:'Usměrňovače',bjt:'Bipolární tranzistor',bjtmodel:'Model BJT',fet:'Unipolární tranzistor',zesilovace:'Zesilovače',spinace:'Spínače a zdroje proudu',zv:'Zpětná vazba',oz:'Reálný operační zesilovač',ozlin:'Lineární zapojení s OZ',oznelin:'Nelineární zapojení s OZ',zdroje:'Zdroje a stabilizátory',oscilatory:'Oscilátory',klopne:'Klopné obvody a generátory',filtry:'Kmitočtové filtry',opto:'Optoelektronika',specialni:'Speciální součástky',konstrukce:'Konstrukce a desky'},
/* flashcards: [topic, required 0/1, question, answer] */
cards:[
 ['zaklady',0,'Jak se dělí napětí na dvou rezistorech v sérii?','V poměru jejich odporů: \\( U_2 = U\\,R_2/(R_1 + R_2) \\). Víc napětí je na větším odporu.'],
 ['zaklady',0,'Jak se dělí proud mezi dva paralelní rezistory?','V poměru vodivostí: \\( I_2 = I\\,G_2/(G_1 + G_2) = I\\,R_1/(R_1 + R_2) \\). Víc proudu teče menším odporem.'],
 ['zaklady',0,'Jak najdeš Théveninův náhradní zdroj?','\\( U_i \\) = napětí naprázdno na svorkách, \\( R_i \\) = odpor mezi svorkami se zkratovanými napěťovými a rozpojenými proudovými zdroji. Kontrola: \\( I_k = U_i/R_i \\).'],
 ['zaklady',0,'Kdy se dělič chová jako zdroj stálého napětí?','Když je zátěž aspoň 10× (lépe 100×) větší než vnitřní odpor děliče \\( R_i = R_1 \\parallel R_2 \\). Pro zdroj stálého proudu naopak zátěž aspoň 10× menší než \\( R_i \\).'],
 ['zaklady',0,'Jaký odpor má předřadník a bočník pro n-násobný rozsah?','Předřadník k voltmetru \\( R_P = (n-1)R_V \\), bočník k ampérmetru \\( R_B = R_A/(n-1) \\).'],
 ['zaklady',0,'Co je zatěžovací přímka a pracovní bod?','Přímka \\( I = (U - U_D)/R \\) spojující bod naprázdno \\( (U;0) \\) a nakrátko \\( (0;U/R) \\) – všechny stavy, které dovolí lineární zbytek obvodu. Pracovní bod = průsečík s VA charakteristikou prvku.'],
 ['zaklady',0,'Co dělá linearizace nelineárního prvku a kdy platí?','Nahradí charakteristiku v pracovním bodě přímkou = zdroj \\( U_0 \\) v sérii s dynamickým odporem \\( R_d = \\dd u/\\dd i \\). Platí jen pro malé změny kolem pracovního bodu.'],
 ['zaklady',0,'Jaký je dynamický odpor diody?','\\( r_d = m\\,U_T/I \\) – při 10 mA a \\( m = 1 \\) asi 2,6 Ω. S rostoucím proudem klesá.'],
 ['zaklady',0,'Jaké jsou čtyři řízené zdroje a co modelují?','ZNŘN (\\( A \\), zesilovač napětí, OZ), ZPŘP (\\( B \\), BJT \\( I_C = \\beta I_B \\)), ZPŘN (\\( g_m \\) [S], FET), ZNŘP (\\( W \\) [Ω], převodník I/U).'],
 ['zaklady',0,'Jaké jsou ARV, RMS, \\( k_t \\) a \\( k_v \\) sinusu?','ARV \\( = 2U_m/\\pi \\), RMS \\( = U_m/\\sqrt2 \\), \\( k_t = 1{,}11 \\), \\( k_v = 1{,}41 \\). Střední hodnota je 0.'],
 ['zaklady',0,'Čím se liší integrační RC a derivační CR článek?','RC: výstup na C, dolní propust, \\( K_U = 1/(1 + \\j\\omega RC) \\). CR: výstup na R, horní propust, \\( K_U = \\j\\omega RC/(1 + \\j\\omega RC) \\). Oba mají \\( f_{mez} = 1/(2\\pi RC) \\), na něm −3 dB a fázi ∓45°.'],
 ['zaklady',0,'Jak zátěž změní časovou konstantu RC článku?','Kondenzátor „vidí“ odpor \\( R \\parallel R_Z \\), takže \\( T = (R \\parallel R_Z)\\,C \\) – zátěž konstantu zkrátí. U integračního článku navíc klesne ustálené napětí (dělič R – R_Z).'],
 ['pasivni',0,'Proč mají řady E právě 6, 12, 24… hodnot na dekádu?','Hodnoty jsou rozložené rovnoměrně v logaritmu (krok \\( \\sqrt[n]{10} \\)) a počet odpovídá toleranci: E6 ±20 %, E12 ±10 %, E24 ±5 %, E96 ±1 % – intervaly tolerance sousedních hodnot se zhruba dotýkají.'],
 ['pasivni',0,'Co znamená kód 4k7, 472 a 4701 u rezistoru?','Všechno 4,7 kΩ: v 4k7 je k desetinná čárka, 472 = 47 · 10², 4701 = 470 · 10¹ (čtyřmístný kód má tři platné číslice).'],
 ['pasivni',1,'Které parametry rezistoru omezují jeho použití?','Jmenovité zatížení (výkon, s deratingem nad jmenovitou teplotou), mezní napětí (u velkých R omezí dřív než výkon), TKR, rozsah teplot, šum a parazitní L a C na vysokých kmitočtech.'],
 ['pasivni',1,'Čím se liší drátový, metalizovaný a tlustovrstvý SMD rezistor?','Drátový: velký výkon a přesnost, ale indukční. Metalizovaný: TKR 50–100 ppm/K, stabilní, skoro bez indukčnosti. Tlustovrstvý SMD: nejlevnější a nejběžnější, tolerance 1–5 %, TKR do 200 ppm/K.'],
 ['pasivni',1,'Co je ztrátový činitel kondenzátoru?','\\( \\tg\\delta = I_R/I_C = 1/(\\omega R_p C) \\) – odchylka fáze od ideálních 90° kvůli ztrátám. Ideální kondenzátor má \\( \\tg\\delta = 0 \\); udává se pro konkrétní kmitočet.'],
 ['pasivni',1,'Co způsobuje ESR a ESL kondenzátoru?','ESR: ohřev a zvlnění napětí při střídavém proudu (u spínaných zdrojů klíčové). ESL: vlastní rezonance – nad ní se kondenzátor chová jako indukčnost, takže neblokuje vysoké kmitočty.'],
 ['pasivni',1,'Proč se k elektrolytu dává paralelně keramický kondenzátor 100 nF?','Elektrolyt má velkou kapacitu, ale velké ESR a ESL – na vysokých kmitočtech je indukční. Keramika s malou ESL přebírá vf složky.'],
 ['pasivni',1,'Co znamená X7R a C0G?','X7R: keramika třídy II, −55 až +125 °C, změna kapacity ±15 % (navíc závislost na napětí). C0G (NP0): třída I, TKK 0 ± 30 ppm/K, stabilní a lineární.'],
 ['pasivni',1,'Jaké jsou hlavní nevýhody hliníkových elektrolytů?','Polarizace (přepólování je zničí), velký zbytkový proud, velké ESR a ESL, tolerance −20/+100 %, omezená životnost (elektrolyt vysychá, hlavně za tepla).'],
 ['pasivni',1,'Co je činitel jakosti cívky?','\\( Q = \\omega L / R_s = 1/\\tg\\delta \\) – poměr jalového a činného výkonu. Ztráty tvoří odpor vinutí, ztráty v jádru (hystereze, vířivé proudy) a skin efekt.'],
 ['pasivni',1,'Čím se liší ferity Mn-Zn a Ni-Zn?','Mn-Zn: velká permeabilita (600–10 000), do stovek kHz – transformátory spínaných zdrojů. Ni-Zn: malá permeabilita (10–300), malé ztráty na vf – cívky a tlumivky do stovek MHz, feritové perly.'],
 ['pasivni',1,'Co je vlastní rezonance součástky?','Rezonance hlavní hodnoty s parazitním prvkem, \\( f_r = 1/(2\\pi\\sqrt{LC}) \\). Nad ní se kondenzátor chová induktivně a cívka kapacitně – součástka se používá jen pod ní.'],
 ['chlazeni',1,'Jaká je analogie tepelného a elektrického obvodu?','Výkon P [W] ↔ proud, teplota T [°C] ↔ napětí (potenciál), tepelný odpor R<sub>th</sub> [K/W] ↔ odpor, tepelná kapacita C<sub>th</sub> [J/K] ↔ kapacita. \\( \\Delta T = P R_{th} \\) je Ohmův zákon.'],
 ['chlazeni',1,'Jak se spočítá teplota čipu součástky na chladiči?','\\( T_j = T_a + P\\,(R_{th\\,jc} + R_{th\\,ch} + R_{th\\,ha}) \\) – tepelné odpory v sérii, teče jimi celý výkon.'],
 ['chlazeni',1,'Jaký výkon unese součástka bez chladiče?','\\( P_{max} = (T_{j\\,max} - T_a)/R_{th\\,ja} \\). Například 150 °C, 40 °C a 62 K/W → 1,77 W.'],
 ['chlazeni',1,'Jak se určí potřebný tepelný odpor chladiče?','\\( R_{th\\,ha} \\le \\dfrac{T_{j\\,max} - T_a}{P} - R_{th\\,jc} - R_{th\\,ch} \\); vybere se chladič s menším odporem a teploty se ověří zpětně.'],
 ['chlazeni',1,'Co znamená katalogový P<sub>tot</sub> a derating?','P<sub>tot</sub> platí pro pouzdro držené na 25 °C (nekonečný chladič). Dovolený výkon klesá lineárně \\( P_{max} = (T_{j\\,max} - T_c)/R_{th\\,jc} \\) až na nulu při T<sub>c</sub> = T<sub>j max</sub>; z P<sub>tot</sub> se dopočítá \\( R_{th\\,jc} = (T_{j\\,max} - 25)/P_{tot} \\).'],
 ['chlazeni',1,'Které tepelné odpory ovlivní konstruktér?','R<sub>th jc</sub> je dané součástkou (jen volba pouzdra). Konstruktér volí styk R<sub>th ch</sub> (pasta, podložka, utažení) a chladič R<sub>th ha</sub> (velikost, proudění vzduchu).'],
 ['chlazeni',1,'Proč se používá izolační podložka a co způsobí?','Základna pouzdra bývá spojená s kolektorem/drainem, chladič nesmí být pod napětím. Podložka (slída, kapton, silikon) izoluje elektricky, ale zvětší R<sub>th ch</sub>.'],
 ['chlazeni',1,'Proč pasta jen v tenké vrstvě?','Pasta vyplní vzduchové mezery mezi nerovnými plochami; silná vrstva je sama dalším tepelným odporem, protože vede teplo hůř než kov.'],
 ['chlazeni',1,'Jakými mechanismy se odvádí teplo?','Vedením (kondukce, pevnou látkou – chladič, měď), prouděním (konvekce, přirozená nebo nucená) a sáláním (radiace, uplatní se hlavně za vysokých teplot).'],
 ['chlazeni',1,'Jak funguje tepelná trubice a Peltierův článek?','Tepelná trubice: náplň se na teplém konci odpaří a na studeném zkondenzuje – vede teplo lépe než měď. Peltier: tepelné čerpadlo poháněné proudem, chladí i pod teplotu okolí, ale teplá strana musí odvést teplo i příkon článku.'],
 ['chlazeni',1,'Jak chladit SMD výkonové pouzdro?','Měděnou plochou DPS pod a kolem pouzdra, tepelnými prokovy do dalších vrstev, případně deskou s kovovým jádrem (MCPCB). R<sub>th ja</sub> pak závisí na ploše mědi.'],
 ['chlazeni',0,'Co popisuje tepelná kapacita?','\\( C_{th} = c\\,m \\) [J/K] – teplota se mění postupně s časovou konstantou \\( T_{th} = R_{th} C_{th} \\); krátké výkonové impulzy ohřejí čip méně než trvalý výkon.'],
 ['pn',0,'Čím se liší vodič, polovodič a izolant v pásovém modelu?','Vodič: pásy se překrývají, volných elektronů je tolik jako atomů. Polovodič: zakázaný pás pod 3 eV (Si 1,12 eV, Ge 0,66 eV), nosiče vytváří teplo. Izolant: zakázaný pás nad 3 eV.'],
 ['pn',0,'Proč odpor polovodiče s teplotou klesá a kovu roste?','V polovodiči teplo vytváří páry elektron–díra, nosičů přibývá zhruba jako \\( \\mathrm{e}^{-E_G/2kT} \\). V kovu je nosičů stále stejně a teplo jen zesílí kmitání mřížky, které je brzdí.'],
 ['pn',0,'Co je díra?','Chybějící elektron ve vazbě. Sousední elektron do ní přeskočí a díra se posune opačně – chová se jako pohyblivý kladný nosič.'],
 ['pn',0,'Jaké příměsi dělají polovodič typu N a P?','N: pětimocné donory (P, As, Sb), majoritní nosiče elektrony, \\( n \\approx N_D \\). P: trojmocné akceptory (B, Al), majoritní nosiče díry, \\( p \\approx N_A \\).'],
 ['pn',0,'Je polovodič typu N záporně nabitý?','Ne. Náboj volných elektronů přesně vyrovnávají kladné ionty donorů – celek je neutrální.'],
 ['pn',0,'Jak vznikne vyprázdněná oblast přechodu PN?','Elektrony z N a díry z P difundují přes rozhraní a rekombinují. Zůstanou nepohyblivé ionty (− v P, + v N), jejichž pole další difuzi zastaví.'],
 ['pn',0,'Jak se spočítá difuzní napětí?','\\( U_D = U_T \\ln\\dfrac{N_A N_D}{n_i^2} \\), \\( U_T \\approx 26\\unit{mV} \\), u Si \\( n_i \\approx 10^{10}\\unit{cm^{-3}} \\). Typicky Ge 0,2 V, Si 0,6–0,8 V, GaAs 1,3 V.'],
 ['pn',0,'Co se stane s vyprázdněnou oblastí v závěrném a v propustném směru?','Závěrný (+ na N): rozšíří se, bariéra vzroste, teče jen malý proud menšinových nosičů. Propustný (+ na P): zúží se a zanikne, teče velký proud.'],
 ['pn',0,'Do které strany přechodu sahá vyprázdněná oblast hlouběji?','Do slaběji dotované: náboj obou stran je stejný, \\( N_A x_p = N_D x_n \\).'],
 ['pn',0,'Čím se liší bariérová a difuzní kapacita?','Bariérová: závěrný směr, náboj iontů, \\( C_j \\sim 1/\\sqrt{U_D - U} \\) (varikap). Difuzní: propustný směr, náboj vstříknutých menšinových nosičů, roste s proudem.'],
 ['pn',0,'Čím se liší ohmický kontakt a Schottkyho přechod?','Ohmický: obohacená vrstva, vede oběma směry, lineární. Schottkyho: ochuzená vrstva s bariérou, usměrňuje, nesou ho jen majoritní nosiče – bez difuzní kapacity, proto velmi rychlý.'],
 ['diody',1,'Jak vypadá Shockleyho rovnice a její zjednodušené tvary?','\\( I = I_0(\\mathrm{e}^{U/(mU_T)} - 1) \\). Propustný směr \\( I_F \\approx I_0\\mathrm{e}^{U_F/(mU_T)} \\), závěrný \\( I_R \\approx -I_0 \\). Bez zadání \\( m = 1 \\), \\( U_T \\approx 26\\unit{mV} \\).'],
 ['diody',1,'Jaká jsou typická propustná napětí a závěrné proudy Si, Ge a Schottkyho diody?','Si 0,7 V a pA–nA; Ge 0,3 V a desítky nA–µA; Schottky 0,4 V (0,1–0,6 V) a 0,5–100 µA, menší závěrné napětí (10–150 V).'],
 ['diody',1,'Jaký je dynamický odpor diody?','\\( r_d = mU_T/I \\): při 1 mA 26 Ω, při 10 mA 2,6 Ω (m = 1).'],
 ['diody',1,'Jak se mění dioda s teplotou?','\\( U_F \\) při stálém proudu klesá asi o 2–2,5 mV/K, saturační proud se zdvojnásobí asi každých 6 K (Si), resp. 10 K (Ge).'],
 ['diody',1,'Čím se liší Zenerův a lavinový průraz?','Zenerův: silná dotace, úzká oblast, tunelování, pod ~6 V, záporný TK, velká kapacita. Lavinový: slabá dotace, nárazová ionizace, nad ~6 V, kladný TK, malá kapacita.'],
 ['diody',1,'Proč je tepelný průraz destruktivní?','Závěrný proud hřeje přechod, s teplotou proud roste a hřeje ještě víc – kladná zpětná vazba až do zničení.'],
 ['diody',1,'Co je doba zotavení diody a čím je způsobena?','\\( t_{rr} = t_s + t_r \\): po přepólování dioda vede velký závěrný proud, dokud se neodvede náboj menšinových nosičů (t_s), pak se obnoví vyprázdněná oblast (t_r). Příčina: akumulovaný náboj (difuzní kapacita).'],
 ['diody',1,'Jaké má doba zotavení praktické důsledky?','Spínací ztráty, oteplení a rušení ve spínaných zdrojích; přepětí v obvodech s indukčností (proto soft recovery). Řešení: rychlé nebo Schottkyho diody (t_rr ≈ 0).'],
 ['usmernovace',1,'Jak funguje usměrňovač se sběrným kondenzátorem?','Dioda nabije kondenzátor ve špičce skoro na amplitudu √2·U₁ − U_D, mezi špičkami kondenzátor napájí zátěž a napětí klesá (zvlnění). Dioda vede jen krátce, velkým proudem.'],
 ['usmernovace',1,'Jak se navrhne sběrný kondenzátor?','\\( C = I_{Rz}/(k f \\Delta U_2) \\), k = 1 pro jednopulzní, 2 pro dvoupulzní. Např. 50 mA, 1,2 V, 50 Hz, můstek → 417 µF → 470 µF.'],
 ['usmernovace',1,'Porovnej jednopulzní, uzlový a můstkový usměrňovač.','Jednopulzní: 1 dioda, velké zvlnění, U_R = 2√2·U₁, ss složka ve vinutí. Uzlový: 2 diody, vyvedený střed, U_R = 2√2·U₁. Můstek: 4 diody, úbytek 2U_D, U_R = √2·U₁, bez společné země.'],
 ['usmernovace',1,'Proč dioda v usměrňovači s kondenzátorem vede velké proudové špičky a co je soft start?','Celý náboj odebraný za periodu se dobíjí za krátký úhel otevření. Při zapnutí je C vybitý, proud omezuje jen odpor vinutí a diod – soft start vřadí ochranný odpor, který se po nabití přemostí.'],
 ['usmernovace',1,'Jak funguje kaskádní násobič a k čemu se používá?','Horní řada C kmitá se vstupem, dolní je ss sloupec; diody postupně přelévají náboj, každý stupeň přidá 2U₀: U_výst ≅ 2N(U₀ − U_D). Pro vysoké napětí a malé proudy (rentgen, obrazovky, ionizátory).'],
 ['usmernovace',1,'Jak funguje diodový spínač signálu?','Řídicí napětí přes R₀ otevře diodu, ta je pro malý signál odpor r_d = U_T/I_D: A_u = R/(R + r_d). Zavírá se záporným napětím; signál musí mít amplitudu menší než práh diody.'],
 ['usmernovace',1,'Jak se navrhne stabilizátor se Zenerovou diodou?','\\( R_0 = (U_{1\\,min} - U_Z)/(I_{Z\\,min} + I_{2\\,max}) \\), I_Zmin = I_Zmax/10; kontrola naprázdno při U₁max (I_Z ≤ I_Zmax) a výkonu R₀ při zkratu. K_u = r_Z/(R₀ + r_Z), S ≈ R₀U₂/(r_Z U₁).'],
 ['usmernovace',0,'Co dělá ořezávač a upínač?','Ořezávač (R v sérii, D paralelně) omezí napětí na práh diody (nebo U_Z + U_D). Upínač (C v sérii, D paralelně) přidá ss složku, aby špička seděla na −U_D; tvar se nemění.'],
 ['bjt',1,'Co je tranzistorový jev a jaké má podmínky?','Emitorový přechod (propustně) vstřikuje nosiče do báze, ta je tenká (w_B ≪ L), takže většina projde a závěrný kolektorový přechod je odsaje. Emitor dotovaný 10²–10⁴× víc než báze, kolektor slaběji než báze a s větší plochou.'],
 ['bjt',1,'Jaké jsou vztahy mezi proudy BJT?','\\( I_E = I_B + I_C \\), \\( I_C = \\beta I_B \\), \\( I_E = (1+\\beta) I_B \\), \\( \\alpha = \\beta/(1+\\beta) \\), \\( \\beta = \\alpha/(1-\\alpha) \\); \\( U_{BE} \\approx 0{,}7\\unit{V} \\).'],
 ['bjt',1,'Jaké jsou pracovní režimy BJT?','Aktivní: B–E propustně, B–C závěrně (zesilovač). Saturace: oba propustně, U_CE = U_CEsat. Závěrný: oba závěrně, I_B = 0. Inverzní: role E a C prohozené, malé β.'],
 ['bjt',1,'Jak vypadají vstupní a výstupní charakteristiky BJT?','Vstupní I_B(U_BE) jako dioda, otevírá se u 0,6–0,7 V. Výstupní I_C(U_CE) pro různé I_B: strmý náběh v saturaci (do U_CE ≈ U_BE), pak skoro vodorovné čáry I_C ≈ βI_B, mírně stoupající (Early).'],
 ['bjt',1,'Co je Earlyho jev?','S rostoucím U_CB se kolektorový přechod rozšiřuje do báze, efektivní šířka báze klesá a I_C roste. Charakteristiky se rozevírají, protnou se v −U_A. V modelu výstupní odpor r_CE ≈ (U_A + U_CE)/I_C.'],
 ['bjt',1,'Čím se liší Darlington a Sziklai?','Oba β ≈ β₁β₂. Darlington: dva stejné tranzistory, U_BE ≈ 1,4 V. Sziklai: NPN budí PNP, U_BE jen 0,7 V, menší zkreslení a teplotní závislost. Oba mají velké U_CEsat.'],
 ['bjt',1,'Jaký je první a druhý průraz BJT?','První: lavinový průraz přechodu B–C, vratný; U_(BR)CB0 > CES > CER > CE0. Druhý: nevratný – tepelný (horké místo) nebo proudový (vypínání indukční zátěže). Opatření: SOA, odlehčovací obvody, nulová dioda.'],
 ['bjt',1,'Co omezuje SOA a co je tranzitní kmitočet?','SOA: U_CEmax, I_Cmax, P_Cmax (hyperbola), u velkých napětí druhý průraz. f_T: kmitočet, kde |β| = 1; f_T = β₀f_β, f_α = (1 + β₀)f_β.'],
 ['bjtmodel',1,'Co jsou h-parametry a jak se měří?','Parametry hybridních rovnic u_BE = h11e·i_B + h12e·u_CE, i_C = h21e·i_B + h22e·u_CE. h11e (vstupní odpor) a h21e (β) při výstupu nakrátko, h12e (zpětný přenos, ~10⁻⁴) a h22e (výstupní vodivost) při vstupu naprázdno.'],
 ['bjtmodel',1,'Jak vypadá hybridní model BJT v zapojení SE?','Vstup: odpor h11e v sérii se zdrojem napětí h12e·u_CE. Výstup: zdroj proudu h21e·i_B paralelně s vodivostí h22e.'],
 ['bjtmodel',1,'Z čeho se skládá Π-model BJT?','Mezi B a E odpor r_B = U_T/I_B, mezi C a E zdroj proudu g_m·u_BE = β·i_B a paralelně r_CE = (U_A + U_CE)/I_C. T-model má místo r_B odpor r_E = U_T/I_E v emitoru.'],
 ['bjtmodel',1,'Jaký fyzikální jev stojí za prvky Π-modelu?','r_B, r_E: diferenciální odpor propustného přechodu B–E (exponenciála). g_m·u_BE: tranzistorový jev, g_m = I_C/U_T. r_CE: Earlyho jev (modulace šířky báze). h12e: Early na vstupu, zanedbává se.'],
 ['bjtmodel',1,'Jaké jsou vztahy mezi g_m, r_B, r_E a β?','g_m = I_C/U_T = β/r_B = α/r_E ≈ 1/r_E; r_B = (β + 1)·r_E; g_m·u_BE = β·i_B = α·i_E; U_T ≈ 26 mV.'],
 ['bjtmodel',0,'Co popisuje Ebersův–Mollův model?','Nelineární model pro všechny režimy: dvě diody (přechody B–E, B–C) a dva zdroje proudu α_N·I_F a α_I·I_R řízené proudem diody druhého přechodu. SPICE používá podrobnější Gummelův–Poonův model.'],
 ['fet',1,'Jak funguje N-JFET?','Kanál N mezi S a D, z boků oblasti P⁺ hradla polarizované závěrně (U_GS ≤ 0). Vyprázdněná oblast zužuje kanál; při U_GS = U_P < 0 je uzavřený. S rostoucím U_DS se kanál u drainu zaškrtí (U_DS = U_GS − U_P) – saturace, proud skoro konstantní.'],
 ['fet',1,'Jak funguje N-MOSFET s indukovaným a s trvalým kanálem?','Substrát P, oblasti N⁺ pro S a D, hradlo na oxidu SiO₂. E: kladné U_GS > U_P přitáhne elektrony a vytvoří inverzní vrstvu N. D: kanál N je vyrobený, vede i při U_GS = 0, záporné U_GS ho ochuzuje. Substrát spojený se S → body dioda.'],
 ['fet',1,'Jaké jsou režimy FET a jejich hranice?','Uzavřený: U_GS ≤ U_P, I_D = 0. Odporový: U_DS < U_DSsat = U_GS − U_P, řízený odpor R_DS ≈ 1/(2K(U_GS − U_P)). Saturační: U_DS ≥ U_DSsat, I_D = K(U_GS − U_P)² – zesilovač (= aktivní režim BJT!).'],
 ['fet',1,'Jak vypadají převodní charakteristiky JFET, D- a E-MOSFET?','Všechny parabola I_D = K(U_GS − U_P)². JFET: U_P −0,5 až −6 V, končí v I_DSS při U_GS = 0. D-MOSFET: U_P < 0, pokračuje i do kladných U_GS. E-MOSFET: při U_GS = 0 nevede, začíná až v U_P ≈ +1 až +4 V.'],
 ['fet',1,'Jak se počítá pracovní bod JFET s odporem R_S?','U_G = 0 → U_GS = −R_S·I_D; dosadit do I_D = I_DSS(1 − U_GS/U_P)² → kvadratická rovnice. Platí kořen U_P < U_GS ≤ 0. R_Dmax = (U_DD − U_DSsat − U_S)/I_D.'],
 ['fet',1,'Jak vypadá malosignálový model FET a jaké má vzorce?','Vstup naprázdno (i_G = 0), na výstupu zdroj g_m·u_GS paralelně s g_DS. g_m = 2K(U_GS − U_P) = 2√(K·I_D) = 2I_D/(U_GS − U_P); g_DS ≈ I_D/(U_A + U_DS).'],
 ['fet',1,'Jaké průrazy hrozí struktuře MOS a jak se jim brání?','Průraz kanálu: lavinový při velkém U_DS, přejde v tepelný. Průraz oxidu hradla: U_GSmax jen 10–20 V, nevratný, hrozí i od statické elektřiny. Ochrany: antistatická manipulace, Zener/transil a odpor mezi G a S, odpor do hradla, rezerva U_DS.'],
 ['fet',1,'Čím se liší SOA MOSFET a BJT?','Obě: I_max, P_max (v log osách přímka sklonu −1), U_max. MOSFET navíc šikmá mez R_DS(on) při malém napětí, nemá druhý průraz. BJT má mez druhého průrazu při velkých napětích. Derating s teplotou u obou.'],
 ['fet',1,'Proč se MOSFET dají řadit paralelně a BJT ne?','MOSFET mají při velkých proudech záporný teplotní součinitel – teplejší vede méně, proud se rozdělí. BJT kladný – teplejší převezme proud, potřebují emitorové odpory. U MOSFET se ale sčítají kapacity hradel.'],
 ['fet',0,'Co je IGBT a kde se používá?','VDMOS s vrstvou P⁺ pod drainem = PNP tranzistor buzený MOSFET. Buzení napětím, úbytek v sepnutí 1,5–3 V i při velkém napětí, spínání do desítek kHz. Pohony, svářečky, UPS.'],
 ['zesilovace',1,'Proč je pracovní bod s děličem a R_E stabilní?','Dělič drží napětí báze. Když vzroste I_E, vzroste úbytek na R_E, zmenší se U_BE a proud klesne zpět. \\( I_E \\approx (U_B - 0{,}7)/R_E \\) skoro nezávisí na β.'],
 ['zesilovace',1,'Jak se počítá zesilovač SE krok za krokem?','DC: I_B, I_C, I_E, U_CE. Parametry: \\( r_E = U_T/I_E \\), \\( r_B = U_T/I_B \\). AC (C a U_CC jako zkrat): \\( A_U = -(R_C \\parallel r_{CE})/r_E \\), \\( r_{vst} = R_{B1} \\parallel R_{B2} \\parallel r_B \\), \\( r_{výst} \\approx R_C \\).'],
 ['zesilovace',1,'Co se stane, když v zesilovači SE chybí C_E?','Zesílení klesne na \\( -R_C/(R_E + r_E) \\), vstupní odpor vzroste (k r_E se přičte R_E, celé krát β + 1) a zkreslení se zmenší. Pracovní bod se nezmění.'],
 ['zesilovace',1,'Porovnej SE, SC a SB.','SE: zesílí U i I, fáze 180°. SC: A ≈ 1, velký r_vst, malý r_výst. SB: zesílení jako SE bez otočení fáze, malý r_vst (≈ r_E), proudové zesílení α, nejvyšší kmitočty.'],
 ['zesilovace',1,'Čím se liší třídy A, B a AB?','A: bod uprostřed, vede celou periodu, malé zkreslení, η < 30 %. B: bod na hranici otevření, půl periody, η až 78 %, přechodové zkreslení. AB: malý klidový proud, zkreslení zmizí, η asi 50 %.'],
 ['zesilovace',1,'Co je aktivní zátěž a proč zvětší zesílení?','Zdroj proudu (zrcadlo PNP) místo R_C. Úbytek má malý, ale dynamický odpor r_CE velký: \\( A_U = -g_m(r_{CE1} \\parallel r_{CE2}) \\), přes 1000. S R_C je zesílení omezené napájením na asi 40·U_RC.'],
 ['zesilovace',1,'Co je Millerova kapacita a jak ji potlačit?','C_CB se na vstupu SE jeví \\( (1 + |A_U|) \\)-krát větší, protože kolektor se hýbe proti bázi. Snižuje f_h. Potlačení: kaskoda, SB, rozdílový zesilovač, menší odpor zdroje signálu.'],
 ['zesilovace',1,'Jak funguje kaskoda SE–SB?','T₁ (SE) budí proudem emitor T₂ (SB). Zátěž T₁ je jen r_E2, proto A₁ ≈ −1 a C_CB1 se nenásobí. Napětí vznikne na R_C u T₂, celkové zesílení je stejné jako u SE, šířka pásma mnohem větší.'],
 ['zesilovace',0,'Jaké jsou vazby mezi stupni zesilovače?','Přímá (přenese ss, body se ovlivňují), kapacitní (nezávislé body, horní propust), transformátorová (přizpůsobení, oddělení, omezené pásmo). Zesílení stupňů se násobí, vždy počítané se zátěží dalšího stupně.'],
 ['spinace',1,'Proč se báze spínače přebuzuje a co to stojí?','V saturaci β klesá a má rozptyl, proto \\( I_B = k\\,I_C/\\beta \\), k = 2–5. Cena: přebytečný náboj v bázi prodlouží vypnutí o saturační zpoždění t_s.'],
 ['spinace',1,'Jak se zrychlí vypnutí BJT?','Kondenzátor C_B paralelně k R_B odvede náboj báze impulzem, Schottkyho dioda B–C nepustí tranzistor hluboko do saturace, spínací tranzistor má rychlou rekombinaci (menší β).'],
 ['spinace',1,'Co se stane při vypnutí cívky a jak se tranzistor chrání?','Cívka udržuje proud, napětí kolektoru vyletí nad U_N až do průrazu. Nulová dioda: U_N + 0,7 V, pomalé odpadnutí. Dioda a ZD: rychlejší. Snubber RC: omezí i strmost napětí.'],
 ['spinace',1,'Jak funguje násobič kapacity a k čemu je?','Článek RC vyhladí napětí báze, emitorový sledovač ho zopakuje s velkým proudem. Chová se jako kondenzátor asi βC na výstupu. Odstraní zvlnění, ale nestabilizuje.'],
 ['spinace',1,'Jaký proud a ztrátu má stabilizátor proudu s BJT a ZD?','\\( I \\approx (U_Z - 0{,}7)/R_E \\), \\( P_T = U_{CE}I \\), \\( U_{CE} = U_{CC} - R_Z I - (U_Z - U_{BE}) \\). Největší ztráta je při zkratu zátěže.'],
 ['spinace',0,'Čím se liší MOSFET a BJT jako spínač?','MOSFET: ztráta \\( R_{DS(on)}I^2 \\), žádný trvalý řídicí proud, žádné saturační zpoždění, ale hradlo se musí nabít a vybít. BJT: ztráta \\( U_{CES}I \\), trvalý proud báze, saturační zpoždění.'],
 ['zv',1,'Odvoď Blackův vztah.','\\( u_2 = A(u_1 + \\beta u_2) \\), odtud \\( A\' = \\dfrac{A}{1 - \\beta A} \\). Záporná vazba: βA < 0, kladná: 0 < βA < 1, kmitání: βA = 1.'],
 ['zv',1,'Co zlepší záporná zpětná vazba a za jakou cenu?','Zesílení klesne (1 + |βA|)-krát. Ve stejném poměru se zmenší vliv změn A a zkreslení a rozšíří pásmo. Při silné vazbě |A′| ≈ 1/|β|.'],
 ['zv',1,'Jak druh záporné vazby ovlivní odpory zesilovače?','Na vstupu: sériová zvětší, paralelní zmenší vstupní odpor. Na výstupu: napěťová zmenší, proudová zvětší výstupní odpor.'],
 ['oz',1,'Čím se liší reálný OZ od ideálního?','Konečné zesílení (10⁵ a víc), konečný vstupní a nenulový výstupní odpor (30–200 Ω), klidové proudy a offset, omezená šířka pásma, rychlost přeběhu a konečné CMR.'],
 ['oz',1,'Co je offset a klidový proud a jak se projeví?','Offset: napětí mezi vstupy potřebné k nulovému výstupu, násobí se \\( 1 + R_2/R_1 \\). Klidový proud: průměr vstupních proudů, dá chybu \\( I_{IB}R_2 \\). Potlačí ji odpor \\( R_1 \\parallel R_2 \\) u druhého vstupu.'],
 ['oz',1,'Co je CMR a PSR?','CMR = 20·log(A_d/A_CM), potlačení souhlasného napětí, 85–140 dB. PSR: potlačení změn napájecího napětí, 100–140 dB.'],
 ['oz',1,'Co je GBW a jak určí šířku pásma?','Součin zesílení a šířky pásma, rovná se tranzitnímu kmitočtu. \\( BW = f_T/A_U \\): pro 1 MHz a zesílení 1, 10, 100 je to 1 MHz, 100 kHz, 10 kHz.'],
 ['oz',1,'Co je rychlost přeběhu a jak omezí kmitočet?','Největší strmost výstupu ve V/µs. Sinus potřebuje \\( SR \\ge 2\\pi f U_m \\), proto \\( f_{max} = SR/(2\\pi U_m) \\). Při překročení se sinus mění v trojúhelník.'],
 ['oz',1,'Jaké kategorie OZ znáš?','Obecné, precizní (offset), auto-zero, s velkou vstupní impedancí (klidový proud), nízkošumové, rychlé (GBW, SR), výkonové, pro vyšší napětí, rail-to-rail, s malou spotřebou.'],
 ['ozlin',1,'Jaká dvě pravidla platí pro ideální OZ a kdy?','\\( u_+ = u_- \\) a nulový proud do vstupů. Jen se zápornou zpětnou vazbou a mimo saturaci výstupu.'],
 ['ozlin',1,'Odvoď přenos invertujícího zesilovače. Jaký má vstupní odpor?','\\( u_- = 0 \\), proto \\( u_1/R_1 + u_2/R_2 = 0 \\) a \\( A_U = -R_2/R_1 \\). Vstupní odpor je R₁.'],
 ['ozlin',1,'Odvoď přenos neinvertujícího zesilovače. Jaký má vstupní odpor?','\\( u_1 = u_- = u_2 R_1/(R_1 + R_2) \\), proto \\( A_U = 1 + R_2/R_1 \\). Vstupní odpor je ideálně nekonečný.'],
 ['ozlin',1,'Co dělá invertující sumátor a proč se vstupy neovlivňují?','\\( U_2 = -R_2(U_{11}/R_{11} + U_{12}/R_{12}) \\). Proudy se sčítají ve virtuální zemi, kde je stále 0 V.'],
 ['ozlin',1,'Kdy rozdílový zesilovač potlačí souhlasné napětí?','Když \\( R_2/R_1 = R_4/R_3 \\). Pak \\( U_2 = (R_4/R_3)(U_A - U_B) \\).'],
 ['ozlin',1,'Čím je přístrojový zesilovač lepší než rozdílový?','Velký vstupní odpor obou vstupů, zesílení nastaví jediný odpor R₁, větší potlačení souhlasného napětí. \\( A = (1 + 2R_2/R_1)\\,R_4/R_3 \\).'],
 ['ozlin',1,'Jak funguje převodník proud/napětí s OZ?','Proud teče do virtuální země a celý pokračuje odporem R ve zpětné vazbě: \\( u_2 = -R\\,i_1 \\). Vstupní odpor je ideálně nulový.'],
 ['ozlin',1,'Jaká je přenosová funkce invertujícího integrátoru?','\\( F(p) = -Z_2/Z_1 = -1/(pRC) \\), tedy \\( u_2 = -\\frac{1}{RC}\\int u_1\\,\\mathrm{d}t \\). Pokles 20 dB na dekádu.'],
 ['oznelin',1,'Proč usměrňovač s OZ usměrní i signál 10 mV?','Dioda je uvnitř zpětné vazby. Výstup OZ se sám zvedne o její úbytek, takže se na výstupu obvodu neprojeví.'],
 ['oznelin',1,'Jednoduchý jednocestný usměrňovač s OZ: co se děje v obou půlvlnách?','Kladná: dioda vede, výstup OZ je \\( u_1 + 0{,}7 \\) V, \\( u_2 = u_1 \\). Záporná: dioda nevede, \\( u_2 = 0 \\), vazba je rozpojená a OZ je v záporné saturaci.'],
 ['oznelin',1,'Čím je jednocestný usměrňovač se dvěma diodami lepší?','Zpětná vazba je uzavřená v obou půlvlnách, OZ nejde do saturace a reaguje rychleji. Kladná půlvlna: \\( u_2 = 0 \\), záporná: \\( u_2 = -u_1 \\).'],
 ['oznelin',1,'Dvoucestný usměrňovač se dvěma OZ: napětí v uzlech?','Kladná půlvlna: všude \\( u_1 \\), i na výstupu. Záporná: uzel C má \\( 2u_1 \\), druhý OZ dá \\( u_2 = -u_1 \\). Výstup je \\( |u_1| \\), vstupní odpor velký.'],
 ['oznelin',0,'Jaké prahy má komparátor s hysterezí (R₁ na vstupu, R₂ z výstupu na vstup +)?','\\( \\pm U_{sat} R_1/R_2 \\). Hystereze je \\( 2U_{sat}R_1/R_2 \\) a šum s menším rozkmitem výstup nepřeklopí.'],
 ['zdroje',1,'Z jakých bloků je lineární síťový zdroj?','Transformátor (sníží napětí, oddělí od sítě) → usměrňovač → sběrný kondenzátor → stabilizátor (odstraní zvlnění, drží U₂) → zátěž. Stabilizátor uvnitř: reference, snímací dělič, zesilovač odchylky, regulační tranzistor.'],
 ['zdroje',1,'Jak se navrhne stabilizátor se ZD a emitorovým sledovačem?','\\( U_2 = U_Z - 0{,}7 \\), \\( I_B = I_2/(\\beta+1) \\), \\( R = (U_1 - U_Z)/(I_Z + I_B) \\), \\( P_T \\approx (U_1 - U_2)I_2 \\).'],
 ['zdroje',1,'Jak reguluje stabilizátor s T₁ (PNP) a T₂, když výstup stoupne?','ZD přenese celé zvýšení na R₁ (emitor T₂), dělič na bázi T₂ jen část → U_BE2 klesne, T₂ se přivře, zmenší se proud báze T₁, T₁ se přivře a výstup klesne.'],
 ['zdroje',1,'Jak funguje jednoduchá proudová pojistka?','Výstupní proud teče přes R_S. Při úbytku asi 0,7 V se otevře ochranný tranzistor a odvede proud báze regulačního tranzistoru: \\( I_{lim} \\approx 0{,}7/R_S \\).'],
 ['zdroje',1,'Jaké jsou zásady použití 78xx a 317?','U₁ ≥ U₂ + 3 V i v minimu zvlnění a pod maximem (35 V), kondenzátory 100 nF a víc těsně u vývodů, dioda z výstupu na vstup, chladič podle (U₁ − U₂)I₂. 317: R₁ ≈ 240 Ω, \\( U_2 = 1{,}25(1 + R_2/R_1) \\).'],
 ['zdroje',1,'Jak se proudově posílí 78xx?','Odpor R₁ na vstupu 78xx je paralelně k přechodu E–B tranzistoru PNP. Při úbytku 0,7 V se tranzistor otevře a vede zbytek proudu přímo na výstup. Omezení: R_S v emitoru a druhý tranzistor, \\( R_S \\approx 0{,}6/I_{SC} \\).'],
 ['zdroje',1,'Jak funguje sledovací symetrický zdroj?','Dva stejné odpory mezi +U₂ a −U₂ mají střed na nule jen při stejné velikosti obou napětí. OZ střed porovnává se zemí a řídí tranzistor v záporné větvi, takže −U₂ kopíruje +U₂.'],
 ['zdroje',1,'Co omezuje proud ve zdroji z 230 V bez transformátoru a na co pozor?','Reaktance srážecího kondenzátoru, bez činné ztráty: \\( I = 2\\pi f C U \\), jednopulzně do zátěže 0,45 z toho (32 mA na 1 µF). R₁ tlumí náraz, ZD pohltí přebytek. Výstup je galvanicky spojený se sítí!'],
 ['zdroje',0,'Proč má spínaný zdroj větší účinnost než lineární?','Tranzistor je buď plně sepnutý, nebo rozepnutý, takže je na něm malá ztráta. Napětí určuje střída: buck s, boost 1/(1 − s), invertující −s/(1 − s). Cena: rušení a složitost.'],
 ['oscilatory',1,'Jaké dvě podmínky musí splnit zpětnovazební oscilátor?','Fázová: \\( \\varphi_A + \\varphi_\\beta = k\\cdot2\\pi \\). Amplitudová: \\( |\\beta|\\cdot|A| = 1 \\). Pro rozběh musí být součin větší než 1.'],
 ['oscilatory',1,'Co je tříbodový oscilátor a jaké má typy?','Obvod LC spojený s aktivním prvkem ve třech bodech. Mezi vstupem a výstupem je opačná reaktance než u dvou zbývajících. Hartley (2 L + C), Colpitts (2 C + L), Clapp (Colpitts s C₃ v sérii s L).'],
 ['oscilatory',1,'Wienův oscilátor: kmitočet a zesílení?','\\( f_0 = 1/(2\\pi RC) \\), článek má přenos 1/3 a fázi 0°. Neinvertující zesilovač: \\( A = 1 + R_F/R_G = 3 \\), pro rozběh o něco víc. Amplitudu drží nelineární prvek v záporné vazbě.'],
 ['oscilatory',1,'Jak pracuje regenerativní oscilátor?','Prvek se záporným diferenciálním odporem (tunelová, Gunnova dioda) vyrovná ztráty rezonančního obvodu a ten kmitá netlumeně. Nemá zpětnovazební smyčku, používá se na mikrovlnách.'],
 ['oscilatory',1,'Náhradní schéma a jakost krystalu?','Sériové \\( L, C, R \\) a paralelně \\( C_0 \\); dvě blízké rezonance \\( f_s \\) a \\( f_p \\). \\( Q \\approx 10^4 \\) až \\( 10^6 \\), proto velká stabilita kmitočtu.'],
 ['oscilatory',0,'RC oscilátor s fázovacím článkem: podmínky?','Tři články otočí fázi o 180°, zbytek invertující zesilovač. Pro články CR \\( f_0 = 1/(2\\pi\\sqrt6\\,RC) \\), zesílení 29.'],
 ['klopne',1,'Jak pracuje generátor obdélníku a trojúhelníku se dvěma OZ?','Integrátor z obdélníku dělá trojúhelník. Když trojúhelník dojde k prahu, komparátor s hysterezí obdélník překlopí a směr se otočí. Amplituda \\( U_{sat}R_1/R_2 \\), \\( f = R_2/(4RC\\,R_1) \\).'],
 ['klopne',1,'Jak se dělí klopné obvody podle stabilních stavů?','Astabilní: žádný, generátor. Monostabilní: jeden, časovač. Bistabilní: dva, paměť jednoho bitu.'],
 ['klopne',1,'Z čeho se skládá časovač 555?','Dělič 3 × 5 kΩ (prahy 1/3 a 2/3 napájení), dva komparátory, klopný obvod RS, výstupní zesilovač a vybíjecí tranzistor.'],
 ['klopne',1,'Co udělají vstupy THRES a TRIG časovače 555?','THRES nad 2/3 napájení vynuluje klopný obvod, výstup jde dolů a tranzistor vybíjí. TRIG pod 1/3 ho nastaví, výstup jde nahoru. Mezi prahy se stav nemění.'],
 ['klopne',0,'555 v astabilním a monostabilním zapojení: časy?','Astabilní: nahoře \\( 0{,}693(R_1+R_2)C \\), dole \\( 0{,}693R_2C \\). Monostabilní: impuls \\( 1{,}1RC \\).'],
 ['filtry',1,'Co je toleranční pole filtru a k čemu slouží?','Přípustná oblast pro modulovou charakteristiku. Určují ji \\( F_M \\), \\( K_{zvl} \\), \\( F_P \\) a \\( K_{pot} \\). Je to zadání, podle kterého se volí aproximace a nejnižší řád.'],
 ['filtry',1,'Která pásma má toleranční pole dolní propusti?','Propustné do \\( F_M \\) (pokles nejvýš na \\( K_{zvl} \\)), přechodné mezi \\( F_M \\) a \\( F_P \\), nepropustné od \\( F_P \\) (přenos pod \\( K_{pot} \\)).'],
 ['filtry',1,'Které aproximace filtrů znáš a čím se liší?','Besselova: lineární fáze, malá strmost. Butterworthova: nejplošší modul. Čebyševova: zvlněné propustné pásmo, strmá. Inverzní Čebyševova: zvlněné nepropustné pásmo. Cauerova: zvlněná obě, nejstrmější, nejhorší fáze.'],
 ['filtry',1,'Jak souvisí řád filtru s přenosem a strmostí?','Řád \\( n \\) je nejvyšší mocnina \\( \\mathrm{j}\\omega \\) ve jmenovateli. Dolní propust bez nul přenosu klesá daleko za \\( F_M \\) strmostí \\( 20n \\) dB/dek.'],
 ['filtry',0,'Čím se liší filtry ARC a ASC?','ARC: rezistory, kondenzátory a OZ, spojitý signál, menší šum. ASC: rezistory nahrazené spínanými kondenzátory, ladí se spínacím kmitočtem, víc šumu a riziko aliasingu.'],
 ['opto',1,'Které polovodičové detektory využívají vnitřní fotoefekt?','Fotorezistor (klesá odpor, pomalý), fotodioda (fotoproud přechodu PN, lineární, rychlá), fototranzistor (fotoproud zesílí \\( \\beta \\)-krát), fototyristor (záření ho sepne).'],
 ['opto',1,'Jaké režimy má fotodioda?','Hradlový: bez zdroje, IV. kvadrant. Odporový: závěrné předpětí, III. kvadrant, proud úměrný osvětlení. Lavinový: těsně před průrazem, nosiče se násobí.'],
 ['opto',1,'Co udělá ozáření s VA charakteristikou fotodiody?','Posune ji o fotoproud \\( I_f \\) dolů, k záporným proudům. Fotoproud je úměrný osvětlení.'],
 ['opto',1,'Na čem závisí vlnová délka LED?','Na šířce zakázaného pásu: \\( \\lambda = hc/E_g \\). Širší pás dává kratší vlnovou délku a větší napětí v propustném směru.'],
 ['opto',1,'Jak se dělá bílá LED?','Modrá LED s luminoforem (nejčastěji), UV LED s luminoforem, nebo složení červené, zelené a modré.'],
 ['opto',1,'Co je optron a co udává CTR?','LED a fotodetektor v jednom pouzdře, galvanicky oddělí obvody. \\( CTR = I_C/I_F \\cdot 100\\,\\% \\) je poměr výstupního a vstupního proudu.'],
 ['opto',1,'Co je SSR a jaké má nevýhody proti relé?','Polovodičové relé s optickým oddělením; na výstupu MOSFET (stejnosměrné) nebo triak (střídavé). Nevýhody: úbytek napětí, svodový proud, zátěž bezpečně neodpojí, cena.'],
 ['specialni',1,'Kdy tyristor sepne a kdy vypne?','Sepne při \\( U_{AK} \\gt 0 \\) impulsem proudu do hradla a drží sám. Vypne, když proud klesne pod přídržný proud \\( I_H \\).'],
 ['specialni',1,'Jak se liší triak a diak?','Oba vedou oběma směry. Triak spíná hradlo, diak hradlo nemá a sepne překročením napětí \\( U_{BO} \\). Diak spouští triak.'],
 ['specialni',1,'Co je polyswitch?','Vratná pojistka z polymeru plněného uhlíkem. Nadproud ji ohřeje, odpor prudce vzroste; po vychladnutí zase vede. Zapojuje se do série.'],
 ['specialni',1,'Co je varistor?','Odpor závislý na napětí, \\( I = kU^{\\alpha} \\), se souměrnou charakteristikou. Paralelně k obvodu svádí přepětí.'],
 ['specialni',1,'Jaké jsou typy termistorů a k čemu slouží?','NTC: odpor s teplotou klesá; měření teploty, omezení nárazu proudu. PTC: nad \\( T_C \\) odpor prudce vzroste; teplotní a nadproudová ochrana.'],
 ['specialni',1,'Jak pracuje Peltierův článek?','Proud přenáší teplo: studená strana odebírá \\( Q_C \\), teplá odevzdává \\( Q_C + P \\). Chlazení bez pohyblivých částí, malá účinnost.'],
 ['specialni',1,'Čím se liší transil od Zenerovy diody?','Transil v klidu nevede a krátce svede velký impuls, je rychlejší a při zničení se zkratuje. Zenerova dioda pracuje trvale v průrazu a stabilizuje.'],
 ['specialni',0,'Co dělá snubber u triaku?','Sériový článek RC paralelně k triaku zpomalí nárůst napětí, aby triak s indukční zátěží nesepnul sám.'],
 ['konstrukce',0,'Proč nesmí proud zátěže téct zemí citlivého vstupu?','Spoj má odpor a úbytek \\( R_v I_z \\) se přičte k signálu. Pomůže samostatná cesta proudu ke zdroji, země se spojí v jednom bodě (hvězda).'],
 ['konstrukce',0,'K čemu je blokovací kondenzátor a kam patří?','Dodá součástce krátkou proudovou špičku, kterou přívod s indukčností nestihne. Keramický 100 nF co nejblíž napájecím vývodům.'],
 ['konstrukce',0,'Čím se liší kapacitní a induktivní parazitní vazba?','Kapacitní budí změna napětí, vadí u velkých odporů, pomůže vodivé stínění. Induktivní budí změna proudu, vadí u velkých smyček, pomůže malá plocha smyčky a magnetické stínění.'],
 ['konstrukce',0,'Proč je odrušovací tlumivka proudově kompenzovaná?','Toky pracovního proudu se v jádře odečtou, takže se jádro nepřesytí. Souhlasnému rušení se sečtou, a to se proto potlačí.'],
 ['konstrukce',0,'Jak ochránit vstup proti přepólování?','Dioda v sérii (úbytek a ztráty), pojistka s paralelní diodou (pojistka se přepálí), nebo MOSFET v sérii (malý úbytek).']
]
};

/* ===== Interactive guide widgets ===== */
{
const S=Studovna,D=document,$=s=>D.querySelector(s),nv=S.nv;
const kohm=r=>r>=1000?S.fmt(r/1000,3)+' kΩ':S.fmt(r,3)+' Ω';
/* result line: items never break inside, only between them */
const row=(...it)=>it.map(t=>`<span style="white-space:nowrap">${t}</span>`).join(' · ');

/* ===== 1. Loaded voltage divider and its Thevenin equivalent ===== */
{const c=$('#dvCtl');if(c){
 const RS=[100,220,470,1000,2200,4700,10000,22000,47000,100000].map(r=>[r,kohm(r)]);
 const v=S.ui.controls(c,[
  {id:'u',label:'Napětí U<sub>N</sub>',min:1,max:30,step:0.5,value:12,unit:'V',digits:3},
  {id:'r1',label:'R<sub>1</sub>',options:RS,value:10000},
  {id:'r2',label:'R<sub>2</sub>',options:RS,value:4700},
  {id:'rz',label:'Zátěž R<sub>Z</sub>',options:[...RS,[1000000,'1 MΩ'],[Infinity,'∞ (naprázdno)']],value:10000}],()=>draw());
 const draw=()=>{const U=v.u,R1=+v.r1,R2=+v.r2,RZ=+v.rz,Ui=U*R2/(R1+R2),Ri=R1*R2/(R1+R2);
  const u2=r=>Ui*r/(Ri+r),U2=isFinite(RZ)?u2(RZ):Ui,IZ=isFinite(RZ)?U2/RZ*1000:0;
  S.plot($('#dvPlot'),{h:230,legend:true,x:{label:'odpor zátěže [Ω]',log:true,min:10,max:1e6},y:{label:'U₂ [V]',min:0,max:Math.max(Ui*1.15,0.1)},
   series:[{fn:u2,c:1,label:'U₂ se zátěží'},{data:[[10,Ui],[1e6,Ui]],c:2,dash:'dash',label:'napětí naprázdno U_i'}],
   lines:[{x:Ri,c:3,label:'R_i'},{x:10*Ri,c:4,label:'10 R_i'}],
   marks:isFinite(RZ)&&RZ<=1e6?[{x:RZ,y:U2,shape:'o',c:1}]:[]});
  $('#dvOut').innerHTML=row(`U<sub>i</sub> = ${nv(Ui,2,{w:5})} V`,`R<sub>i</sub> = ${nv(Ri/1000,3,{w:6})} kΩ`)+'<br>'+row(`U<sub>2</sub> = ${nv(U2,2,{w:5})} V`,`U<sub>2</sub>/U<sub>i</sub> = ${nv(U2/Ui*100,1,{w:5})} %`);
  $('#dvOut2').innerHTML=row(`I<sub>Z</sub> = ${nv(IZ,3,{w:7})} mA`,`R<sub>Z</sub>/R<sub>i</sub> = ${isFinite(RZ)?nv(RZ/Ri,2,{w:9}):'<b class="nv" style="min-width:9ch">∞</b>'}`)};
 draw()}}

/* ===== 2. Load line of a diode (Shockley equation, U_T = 26 mV as in VP-diody) ===== */
{const c=$('#llCtl');if(c){const UT=0.026;
 const DI={si:{I0:1e-9,m:1.8,Up:0.7,n:'křemíková (Si)'},sch:{I0:1e-8,m:1.1,Up:0.4,n:'Schottkyho'},ge:{I0:2e-7,m:1,Up:0.3,n:'germaniová (Ge)'}};
 const v=S.ui.controls(c,[
  {id:'d',label:'Dioda',options:Object.entries(DI).map(([k,d])=>[k,d.n]),value:'si'},
  {id:'u',label:'Napětí zdroje U',min:0.2,max:10,step:0.1,value:3,unit:'V',digits:3},
  {id:'r',label:'Odpor R',min:10,max:1000,step:10,value:100,unit:'Ω',digits:4}],()=>draw());
 const draw=()=>{const d=DI[v.d],U=v.u,R=v.r,id=x=>d.I0*(Math.exp(x/(d.m*UT))-1);
  let a=0,b=U;for(let i=0;i<80;i++){const x=(a+b)/2;if(id(x)>(U-x)/R)b=x;else a=x}const Ud=(a+b)/2,Id=(U-Ud)/R;
  const Ik=U/R*1000,ymax=Ik*1.15,xmax=Math.max(1,U)*1.02,xe=d.m*UT*Math.log(ymax*1.3/1000/d.I0+1),pts=[];
  for(let i=0;i<=300;i++){const x=Math.min(xe,xmax)*i/300;pts.push([x,id(x)*1000])}
  const Im=Math.max(0,(U-d.Up)/R)*1000;
  S.plot($('#llPlot'),{h:250,legend:true,x:{label:'napětí diody [V]',min:0,max:xmax},y:{label:'proud diody [mA]',min:0,max:ymax},
   series:[{data:pts,c:1,label:'VA charakteristika diody'},{data:[[0,Ik],[U,0]],c:2,label:'zatěžovací přímka'},{data:[[d.Up,0],[d.Up,ymax]],c:3,dash:'dash',label:'model s konstantním úbytkem'}],
   marks:[{x:Ud,y:Id*1000,shape:'o',c:1,label:'P'}]});
  $('#llOut').innerHTML=row(`U<sub>D</sub> = ${nv(Ud,3)} V`,`I<sub>D</sub> = ${nv(Id*1000,2,{w:6})} mA`,`P<sub>D</sub> = ${nv(Ud*Id*1000,1,{w:5})} mW`);
  $('#llOut2').innerHTML=row(`model s U<sub>D</sub> = ${nv(d.Up,1)} V`,`I<sub>D</sub> = ${nv(Im,2,{w:6})} mA`)+'<br>'+row(`chyba modelu: ${nv((Im-Id*1000)/(Id*1000)*100,1,{sign:true,w:6})} %`)};
 draw()}}

/* ===== 3. AVG, ARV and RMS of periodic waveforms ===== */
{const c=$('#wfCtl');if(c){
 const W={sin:['sinus',x=>Math.sin(2*Math.PI*x)],full:['dvoucestně usměrněný sinus',x=>Math.abs(Math.sin(2*Math.PI*x))],half:['jednocestně usměrněný sinus',x=>Math.max(0,Math.sin(2*Math.PI*x))],
  tri:['trojúhelník',x=>x<.25?4*x:x<.75?2-4*x:4*x-4],sq:['obdélník ±U_m',x=>x<.5?1:-1],pulse:['impulzy se střídou D',(x,D)=>x<D?1:0]};
 const v=S.ui.controls(c,[
  {id:'w',label:'Průběh',options:Object.entries(W).map(([k,w])=>[k,w[0].replace('U_m','U<sub>m</sub>')]),value:'sin'},
  {id:'um',label:'Amplituda U<sub>m</sub>',min:1,max:10,step:0.5,value:5,unit:'V',digits:3},
  {id:'d',label:'Střída D',min:5,max:95,step:5,value:25,unit:'%',when:p=>p.w==='pulse'}],()=>draw());
 const draw=()=>{const f=W[v.w][1],Um=v.um,Dd=v.d/100,N=4000;let s=0,sa=0,s2=0;
  for(let i=0;i<N;i++){const u=Um*f((i+.5)/N,Dd);s+=u;sa+=Math.abs(u);s2+=u*u}
  const avg=s/N,arv=sa/N,rms=Math.sqrt(s2/N),T=20,pts=[];
  for(let i=0;i<=800;i++){const t=2*T*i/800,x=(t/T)%1;pts.push([t,Um*f(x===0&&i>0?1-1e-9:x,Dd)])}
  if(v.w==='sq'||v.w==='pulse'){pts.length=0;const e=v.w==='sq'?.5:Dd,lo=v.w==='sq'?-Um:0;for(let k=0;k<2;k++){const t0=k*T;pts.push([t0,Um],[t0+e*T,Um],[t0+e*T,lo],[t0+T,lo])}}
  const hl=(y,c,l)=>({data:[[0,y],[2*T,y]],c,dash:'dash',label:l});
  S.plot($('#wfPlot'),{h:230,legend:true,x:{label:'t [ms]',min:0,max:2*T,step:5},y:{label:'u [V]',min:-10.5,max:10.5},
   series:[{data:pts,c:1,label:'u(t), perioda 20 ms'},hl(avg,2,'AVG'),hl(arv,3,'ARV'),hl(rms,4,'RMS')]});
  $('#wfOut').innerHTML=row(`AVG = ${nv(avg,2,{w:5})} V`,`ARV = ${nv(arv,2,{w:5})} V`,`RMS = ${nv(rms,2,{w:5})} V`);
  $('#wfOut2').innerHTML=row(`k<sub>t</sub> = RMS/ARV = ${nv(rms/arv,3)}`,`k<sub>v</sub> = U<sub>m</sub>/RMS = ${nv(Um/rms,3)}`)};
 draw()}}

/* ===== 4. RC / CR network driven by a 1 kHz square wave (steady state) ===== */
{const c=$('#rcCtl');if(c){const Tp=1,U=10;/* period in ms, amplitude 0…10 V */
 const v=S.ui.controls(c,[
  {id:'k',label:'Článek',options:[['rc','integrační RC (výstup na C)'],['cr','derivační CR (výstup na R)']],value:'rc'},
  {id:'t',label:'Časová konstanta T = RC',min:0.02,max:2,step:0.01,value:0.2,unit:'ms',digits:3}],()=>draw());
 const draw=()=>{const T=v.t,h=Tp/2,a=Math.exp(-h/T);
  /* steady state: u_C at the start of the high half-period L = U·a/(1 + a), at its end H = U/(1 + a) */
  const uC0=U*a/(1+a);
  const pts=[],inp=[],n=120;
  for(let k=0;k<3;k++)for(let j=0;j<=1;j++){const t0=k*Tp+j*h,high=j===0,u1=high?U:0;
   const start=high?uC0:U+(uC0-U)*a;
   for(let i=0;i<=n;i++){const t=t0+h*i/n,uc=u1+(start-u1)*Math.exp(-(t-t0)/T);pts.push([t,v.k==='rc'?uc:u1-uc])}
   inp.push([t0,u1],[t0+h,u1])}
  const cr=v.k==='cr';
  S.plot($('#rcPlot'),{h:230,legend:true,x:{label:'t [ms]',min:0,max:3*Tp,step:0.5},y:{label:'u [V]',min:cr?-10.5:-0.5,max:10.5},
   series:[{data:inp,c:3,dash:'dash',thin:true,label:'vstup u₁'},{data:pts,c:1,label:cr?'výstup u₂ na R':'výstup u₂ na C'}]});
  const fm=1000/(2*Math.PI*T);
  $('#rcOut').innerHTML=row(`T = ${nv(T,2)} ms`,`f<sub>mez</sub> = ${nv(fm,0,{w:4})} Hz`)+'<br>'+row(`obdélník f = 1 kHz:`,`f/f<sub>mez</sub> = ${nv(1000/fm,2,{w:5})}`)};
 draw()}}

/* ===== 2a. Marking decoder (alphanumeric, 3/4-digit, EIA-96, capacitor codes) ===== */
{const c=$('#mkCtl'),inp=$('#mkIn');if(c&&inp){
 const E12=[10,12,15,18,22,27,33,39,47,56,68,82],E24=[10,11,12,13,15,16,18,20,22,24,27,30,33,36,39,43,47,51,56,62,68,75,82,91],E6=[10,15,22,33,47,68];
 const E96=[...Array(96)].map((_,i)=>Math.round(100*10**(i/96)));
 const TOL={B:'±0,1 %',C:'±0,25 %',D:'±0,5 %',F:'±1 %',G:'±2 %',H:'±3 %',J:'±5 %',K:'±10 %',M:'±20 %',P:'+100 / −0 %',Z:'+80 / −20 %'};
 const EIAM={Z:0.001,Y:0.01,R:0.01,X:0.1,S:0.1,A:1,B:10,H:10,C:100,D:1e3,E:1e4,F:1e5};
 const v=S.ui.controls(c,[{id:'t',label:'Součástka',options:[['r','rezistor (Ω)'],['c','kondenzátor (pF jako základ)']],value:'r'}],()=>draw());
 const pre=(x,u)=>{const P=u==='Ω'?[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,'']]:[[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p']];
  if(x===0)return '0 '+u;for(const [k,n] of P)if(x>=k*0.9999)return S.fmt(x/k,3)+' '+n+u;const k=P[P.length-1];return S.fmt(x/k[0],3)+' '+k[1]+u};
 const mant=x=>{if(!(x>0))return null;let m=x/10**Math.floor(Math.log10(x));return Math.round(m*100)/10}; /* 2–3 significant figures scaled to 10…99,9 */
 const series=x=>{const m=mant(x);if(m==null)return '–';const r=Math.round(m*10)/10;if(E6.includes(r))return 'E6';if(E12.includes(r))return 'E12';if(E24.includes(r))return 'E24';if(E96.includes(Math.round(r*10)))return 'E96';return 'mimo E6–E96'};
 const near=x=>{const m=mant(x);if(m==null)return null;const d=10**Math.floor(Math.log10(x))/10;let b=E24[0],e=1e9;for(const k of [...E24,100]){const q=Math.abs(Math.log(k/m));if(q<e){e=q;b=k}}return b*d};
 function parse(raw,t){let s=raw.trim().replace(',','.').replace(/\s+/g,'');if(!s)return {err:'Zadej kód.'};let tol=null;
  if(t==='r'){
   if(/^0+$/.test(s))return {v:0,tol,how:'0 nebo 000 = propojka 0 Ω.'};
   let m=s.match(/^(\d*)([RrKkMmGg])(\d*)$/);if(m&&(m[1]||m[3])){const k={r:1,k:1e3,m:1e6,g:1e9}[m[2].toLowerCase()];return {v:parseFloat((m[1]||'0')+'.'+(m[3]||'0'))*k,tol,how:`Alfanumerický kód: písmeno ${m[2]} = desetinná čárka a násobek ${k===1?'1 Ω':k===1e3?'kΩ':k===1e6?'MΩ':'GΩ'}.`}}
   m=s.match(/^(\d{2})([ZYRXSABHCDEF])$/i);if(m){const i=+m[1],k=EIAM[m[2].toUpperCase()];if(i>=1&&i<=96)return {v:E96[i-1]*k,tol:'±1 %',how:`EIA-96: index ${m[1]} → ${E96[i-1]} (řada E96), písmeno ${m[2].toUpperCase()} → ×${S.fmt(k,3)}.`}}
   m=s.match(/^(\d{3,4})([A-Za-z])?$/);if(m){if(m[2]){tol=TOL[m[2].toUpperCase()]||null}const d=m[1],n=d.length-1,mm=+d.slice(0,n),e=+d[n];return {v:mm*10**e,tol,how:`${d.length} číslice: ${n} platné (${d.slice(0,n)}) a exponent ${e} → ${d.slice(0,n)} · 10^${e} Ω.`}}
   return {err:'Kód nerozpoznán – zkus tvar 4k7, 4R7, 472, 4701 nebo 01C.'}}
  let m=s.match(/^(\d*)([pnuµm])(\d*)$/);if(m&&(m[1]||m[3])){const k={p:1e-12,n:1e-9,u:1e-6,'µ':1e-6,m:1e-3}[m[2]];return {v:parseFloat((m[1]||'0')+'.'+(m[3]||'0'))*k,tol,how:`Alfanumerický kód: ${m[2]} = desetinná čárka a předpona.`}}
  m=s.match(/^(\d{2})(\d)([A-Za-z])?$/);if(m){if(m[3])tol=TOL[m[3].toUpperCase()]||null;const e=+m[2],k=e===8?0.01:e===9?0.1:10**e;return {v:+m[1]*k*1e-12,tol,how:`Dvě platné číslice ${m[1]} a násobitel ${m[2]}${e>7?` (${e} = ×${S.fmt(k,2)})`:` (×10^${e})`} v pF${m[3]?`, písmeno ${m[3].toUpperCase()} = tolerance`:''}.`}}
  m=s.match(/^(\d{1,2})$/);if(m)return {v:+m[1]*1e-12,tol,how:'Jedno- nebo dvoumístné číslo = přímo pF (pozor, „220“ by se četlo jako 22 · 10⁰ pF).'};
  return {err:'Kód nerozpoznán – zkus tvar 104K, 472J, 4n7, 22p nebo 2u2.'}}
 const box=t=>`<b class="nv" style="min-width:11ch">${t}</b>`;
 const draw=()=>{const t=v.t,u=t==='r'?'Ω':'F',r=parse(inp.value,t);
  if(r.err){$('#mkOut').innerHTML=row(`hodnota ${box('–')}`,`tolerance ${box('–')}`);$('#mkOut2').innerHTML=row(`nejbližší E24 ${box('–')}`,`patří už do řady ${box('–')}`);$('#mkHow').textContent=r.err;return}
  const n=near(r.v);
  $('#mkOut').innerHTML=row(`hodnota ${box(pre(r.v,u))}`,`tolerance ${box(r.tol||'neuvedena')}`);
  $('#mkOut2').innerHTML=row(`nejbližší E24 ${box(n==null?'–':pre(n,u))}`,`patří už do řady ${box(r.v>0?series(r.v):"–")}`);
  $('#mkHow').textContent=r.how};
 inp.addEventListener('input',draw);draw()}}

/* ===== 2b. Impedance of a real R, C or L (typical parasitic values) ===== */
{const c=$('#zCtl');if(c){const PI2=2*Math.PI;
 const cx=(re,im=0)=>({re,im}),add=(a,b)=>cx(a.re+b.re,a.im+b.im),mul=(a,b)=>cx(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re),
  inv=a=>{const d=a.re*a.re+a.im*a.im;return cx(a.re/d,-a.im/d)},par=(a,b)=>inv(add(inv(a),inv(b))),jL=(w,L)=>cx(0,w*L),jC=(w,C)=>cx(0,-1/(w*C)),ab=a=>Math.hypot(a.re,a.im);
 const CP={mlcc100n:['keramický MLCC 100 nF',100e-9,0.03,0.6e-9,1e10],mlcc10u:['keramický MLCC 10 µF',10e-6,0.005,1e-9,1e9],film1u:['fóliový PP 1 µF',1e-6,0.01,10e-9,1e10],
  ta47:['tantalový 47 µF',47e-6,0.2,2.5e-9,1e6],al100:['Al elektrolyt 100 µF',100e-6,0.3,8e-9,1e6],al1000:['Al elektrolyt 1000 µF',1000e-6,0.05,15e-9,2e5]};
 const RT={smd:['SMD tlustovrstvý 0603',0.4e-9,0,0.05e-12],tht:['metalizovaný THT',8e-9,0,0.3e-12],wire:['drátový výkonový',8e-9,10e-6,5e-12]};
 const LP={air:['vzduchová 1 µH',1e-6,0.02,0.3e-12],smps:['výkonová tlumivka 10 µH',10e-6,0.02,3e-12],fer:['feritová tlumivka 100 µH',100e-6,0.5,5e-12],sit:['síťová tlumivka 10 mH',10e-3,5,30e-12]};
 const v=S.ui.controls(c,[
  {id:'k',label:'Součástka',options:[['c','kondenzátor'],['r','rezistor'],['l','cívka']],value:'c'},
  {id:'ct',label:'Typ kondenzátoru',options:Object.entries(CP).map(([k,x])=>[k,x[0]]),value:'al1000',when:p=>p.k==='c'},
  {id:'cp',label:'paralelně keramika 100 nF',type:'check',value:false,when:p=>p.k==='c'},
  {id:'rt',label:'Typ rezistoru',options:Object.entries(RT).map(([k,x])=>[k,x[0]]),value:'tht',when:p=>p.k==='r'},
  {id:'rv',label:'Odpor R',options:[[10,'10 Ω'],[1000,'1 kΩ'],[1e5,'100 kΩ'],[1e7,'10 MΩ']],value:1000,when:p=>p.k==='r'},
  {id:'lt',label:'Typ cívky',options:Object.entries(LP).map(([k,x])=>[k,x[0]]),value:'fer',when:p=>p.k==='l'}],()=>draw());
 const fq=f=>{const P=[[1e9,'GHz'],[1e6,'MHz'],[1e3,'kHz'],[1,'Hz']];for(const [k,n] of P)if(f>=k*0.9995)return S.fmt(f/k,3)+' '+n;return S.fmt(f,3)+' Hz'};
 const box=t=>`<b class="nv" style="min-width:9ch">${t}</b>`;
 const draw=()=>{let Z,Zi,lab;
  if(v.k==='c'){const [n,C,R,L,Rp]=CP[v.ct];lab=n;Z=w=>{let z=add(add(jL(w,L),cx(R)),par(jC(w,C),cx(Rp)));if(v.cp){const z2=add(add(jL(w,0.6e-9),cx(0.03)),jC(w,100e-9));z=par(z,z2)}return z};Zi=w=>1/(w*C)}
  else if(v.k==='r'){const [n,Ls,La,Ca]=RT[v.rt],R=+v.rv;lab=n;Z=w=>add(jL(w,Ls),par(add(cx(R),jL(w,La)),jC(w,Ca)));Zi=()=>R}
  else{const [n,L,Rs,Cp]=LP[v.lt];lab=n;Z=w=>par(add(cx(Rs),jL(w,L)),jC(w,Cp));Zi=w=>w*L}
  const N=700,fs=[...Array(N+1)].map((_,i)=>10**(1+9*i/N)),zr=fs.map(f=>ab(Z(PI2*f))),zi=fs.map(f=>Zi(PI2*f));
  let lo=null,hi=null;for(let i=0;i<=N;i++){const ok=Math.abs(zr[i]/zi[i]-1)<=0.1;if(ok&&lo==null)lo=i;if(ok&&lo!=null)hi=i;if(!ok&&lo!=null&&hi!=null&&i>hi)break}
  const ys=[...zr,...zi].filter(x=>x>0),ymin=Math.max(1e-3,Math.min(...ys)),ymax=Math.max(...ys);
  S.plot($('#zPlot'),{h:250,legend:true,x:{label:'f [Hz]',log:true,min:10,max:1e10},y:{label:'|Z| [Ω]',log:true,min:10**Math.floor(Math.log10(ymin)),max:10**Math.ceil(Math.log10(ymax))},
   series:[{data:fs.map((f,i)=>[f,zr[i]]),c:1,label:lab},{data:fs.map((f,i)=>[f,zi[i]]),c:2,dash:'dash',label:'ideální součástka'}],
   areas:lo!=null?[{x0:fs[lo],x1:fs[hi],c:3}]:[]});
  const ph=f=>{const z=Z(PI2*f);return Math.atan2(z.im,z.re)*180/Math.PI};
  $('#zOut').innerHTML=row(`ideální v ±10 %: od ${box(lo==null?'–':fq(fs[lo]))}`,`do ${box(hi==null?'–':fq(fs[hi]))}`);
  $('#zOut2').innerHTML=row(`fáze při 1 MHz ${nv(ph(1e6),1,{sign:true,w:6})}°`,`při 100 MHz ${nv(ph(1e8),1,{sign:true,w:6})}°`)};
 draw()}}

/* ===== 3a. Thermal circuit: temperatures along the heat path (typical package values) ===== */
{const c=$('#thCtl');if(c){
 const PK={to126:['TO-126',6,80],to220:['TO-220',3,50],to247:['TO-247',0.8,40],to3:['TO-3 (kovové)',1.5,35]};
 const MO={none:['bez chladiče',0],dry:['na chladiči, suchý kov',0.8],paste:['na chladiči s pastou',0.2],ins:['s pastou a izolační podložkou',0.5],sil:['se silikonovou podložkou',1.5]};
 const v=S.ui.controls(c,[
  {id:'p',label:'Ztrátový výkon P',min:0.5,max:40,step:0.5,value:8,unit:'W',digits:3},
  {id:'ta',label:'Teplota okolí T<sub>a</sub>',min:20,max:60,step:1,value:40,unit:'°C',digits:2},
  {id:'tj',label:'T<sub>j max</sub>',options:[[125,'125 °C'],[150,'150 °C'],[175,'175 °C']],value:125},
  {id:'pk',label:'Pouzdro (R<sub>th jc</sub> / R<sub>th ja</sub>)',options:Object.entries(PK).map(([k,x])=>[k,`${x[0]} (${S.fmt(x[1],2)} / ${x[2]} K/W)`]),value:'to220'},
  {id:'mo',label:'Montáž (R<sub>th ch</sub>)',options:Object.entries(MO).map(([k,x])=>[k,k==='none'?x[0]:`${x[0]} (${S.fmt(x[1],2)} K/W)`]),value:'ins'},
  {id:'rh',label:'Chladič R<sub>th ha</sub>',min:0.5,max:25,step:0.1,value:6,unit:'K/W',digits:3,when:p=>p.mo!=='none'}],()=>draw());
 const box=(t,w)=>`<b class="nv" style="min-width:${w}ch">${t}</b>`;
 const draw=()=>{const P=v.p,Ta=v.ta,Tjm=+v.tj,[,Rjc,Rja]=PK[v.pk],hs=v.mo!=='none',Rch=MO[v.mo][1],Rha=v.rh;
  const Rsum=hs?Rjc+Rch+Rha:Rja,Tj=Ta+P*Rsum,Th=hs?Ta+P*Rha:NaN,Tc=hs?Th+P*Rch:Ta+P*(Rja-Rjc),Pmax=(Tjm-Ta)/Rsum,Rall=(Tjm-Ta)/P;
  const pts=hs?[[0,Tj],[1,Tc],[2,Th],[3,Ta]]:[[0,Tj],[1,Tc],[3,Ta]],NM=['přechod j','pouzdro c','chladič h','okolí a'];
  const ymax=Math.min(450,Math.max(Tjm,Tj)*1.12);
  S.plot($('#thPlot'),{h:230,legend:true,x:{label:'místo na cestě tepla',min:-0.3,max:3.3,ticks:[0,1,2,3],fmt:i=>NM[Math.round(i)]||''},y:{label:'teplota [°C]',min:0,max:ymax},
   series:[{data:pts,c:1,label:hs?'teplota v uzlech (s chladičem)':'teplota v uzlech (bez chladiče)'}],
   lines:[{y:Tjm,c:2,label:'T_j max'}],areas:[{y0:Tjm,c:2}],
   marks:pts.map(p=>({x:p[0],y:p[1],shape:'o',c:1}))});
  $('#thOut').innerHTML=row(`T<sub>j</sub> = ${nv(Tj,1,{w:5})} °C`,`T<sub>c</sub> = ${nv(Tc,1,{w:5})} °C`,`T<sub>h</sub> = ${hs?nv(Th,1,{w:5}):box('–',5)} °C`)+'<br>'+row(`rezerva T<sub>j max</sub> − T<sub>j</sub> = ${nv(Tjm-Tj,1,{sign:true,w:6})} K`,`P<sub>max</sub> = ${nv(Pmax,2,{w:6})} W`);
  $('#thOut2').innerHTML=row(`R<sub>th</sub> celkem ≤ ${nv(Rall,2,{w:6})} K/W`,`R<sub>th ch</sub> + R<sub>th ha</sub> ≤ ${nv(Rall-Rjc,2,{sign:true,w:7})} K/W`);
  $('#thOk').textContent=Tj<=Tjm?'Teplota čipu je pod mezí – takhle součástka vydrží.':(hs?'Teplota čipu překračuje mez – potřebuješ chladič s menším R_th ha, lepší styk nebo menší výkon.':'Teplota čipu překračuje mez – bez chladiče to nejde.')};
 draw()}}

/* ===== 3b. Derating: allowed power vs. case / ambient temperature ===== */
{const c=$('#drCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'pt',label:'P<sub>tot</sub> (pouzdro na 25 °C)',min:5,max:150,step:5,value:50,unit:'W',digits:3},
  {id:'tj',label:'T<sub>j max</sub>',options:[[125,'125 °C'],[150,'150 °C'],[175,'175 °C']],value:150},
  {id:'rs',label:'Chladič a styk R<sub>th ch</sub> + R<sub>th ha</sub>',min:0.5,max:20,step:0.5,value:4,unit:'K/W',digits:3},
  {id:'ja',label:'Bez chladiče R<sub>th ja</sub>',min:20,max:120,step:1,value:62,unit:'K/W',digits:3},
  {id:'t',label:'Teplota T (pouzdra / okolí)',min:0,max:175,step:1,value:60,unit:'°C',digits:3}],()=>draw());
 const draw=()=>{const Pt=v.pt,Tjm=+v.tj,Rjc=(Tjm-25)/Pt,Rh=Rjc+v.rs,Ra=v.ja,T=v.t;
  const id=t=>t<=25?Pt:Math.max(0,(Tjm-t)/Rjc),wh=t=>Math.max(0,(Tjm-t)/Rh),na=t=>Math.max(0,(Tjm-t)/Ra);
  S.plot($('#drPlot'),{h:240,legend:true,x:{label:'teplota pouzdra / okolí [°C]',min:0,max:185},y:{label:'dovolený výkon [W]',min:0,max:Pt*1.12},
   series:[{data:[[0,Pt],[25,Pt],[Tjm,0]],c:1,label:'ideální chladič (osa = teplota pouzdra)'},{fn:wh,c:2,label:'s chladičem (osa = teplota okolí)'},{fn:na,c:3,label:'bez chladiče (osa = teplota okolí)'}],
   lines:[{x:T,c:4,label:'T'}],
   marks:[{x:T,y:id(T),shape:'o',c:1},{x:T,y:wh(T),shape:'o',c:2},{x:T,y:na(T),shape:'o',c:3}]});
  $('#drOut').innerHTML=row(`R<sub>th jc</sub> = ${nv(Rjc,3,{w:6})} K/W`,`při T = ${nv(T,0,{w:3})} °C`);
  $('#drOut2').innerHTML=row(`ideální chladič ${nv(id(T),2,{w:6})} W`,`s chladičem ${nv(wh(T),2,{w:6})} W`,`bez chladiče ${nv(na(T),2,{w:6})} W`)};
 draw()}}

/* ===== 4. PN junction: depletion region vs. bias (abrupt Si junction, 300 K, depletion approximation) ===== */
{const c=$('#pnCtl');if(c){const q=1.602e-19,eps=11.7*8.854e-14,ni=1e10,UT=0.026;/* cm-based units */
 const sup=e=>String(e).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
 const NS=[1e14,1e15,1e16,1e17,1e18].map(n=>[n,`10${sup(Math.round(Math.log10(n)))} cm⁻³`]);
 const v=S.ui.controls(c,[
  {id:'na',label:'Akceptory N<sub>A</sub> (strana P)',options:NS,value:1e16},
  {id:'nd',label:'Donory N<sub>D</sub> (strana N)',options:NS,value:1e15},
  {id:'u',label:'Napětí U (+ na P)',min:-10,max:0.4,step:0.05,value:0,unit:'V',digits:3}],()=>draw());
 const geo=(NA,ND,U)=>{const UD=UT*Math.log(NA*ND/ni/ni),W=Math.sqrt(2*eps*(UD-U)/q*(1/NA+1/ND));return {UD,W,xp:W*ND/(NA+ND),xn:W*NA/(NA+ND)}};
 const draw=()=>{const NA=+v.na,ND=+v.nd,U=v.u,g=geo(NA,ND,U),G=geo(NA,ND,-10),um=1e4;
  const X=1.15*Math.max(G.xp,G.xn)*um,xp=g.xp*um,xn=g.xn*um,k=Math.floor(Math.log10(Math.max(NA,ND))),s=10**k,Ub=g.UD-U;
  const phi=x=>{const t=x/um;if(t<=-g.xp)return 0;if(t>=g.xn)return Ub;return t<0?q*NA*(t+g.xp)**2/(2*eps):Ub-q*ND*(g.xn-t)**2/(2*eps)};
  S.plot($('#pnRho'),{h:170,legend:true,x:{label:'x [µm] (P vlevo, N vpravo)',min:-X,max:X},y:{label:`ρ/q [10${sup(k)} cm⁻³]`,min:-1.15*Math.max(NA,ND)/s,max:1.15*Math.max(NA,ND)/s},
   series:[{data:[[-X,0],[-xp,0],[-xp,-NA/s],[0,-NA/s],[0,ND/s],[xn,ND/s],[xn,0],[X,0]],c:1,area:true,label:'prostorový náboj iontů'}],
   lines:[{x:0,c:3}]});
  S.plot($('#pnPhi'),{h:170,legend:true,x:{label:'x [µm]',min:-X,max:X},y:{label:'potenciál [V]',min:0,max:1.1*(G.UD+10)},
   series:[{fn:phi,n:400,c:2,label:'potenciál (rozdíl stran = výška bariéry)'}],lines:[{x:0,c:3}]});
  $('#pnOut').innerHTML=row(`U<sub>D</sub> = ${nv(g.UD,3)} V`,`bariéra U<sub>D</sub> − U = ${nv(Ub,2,{w:5})} V`,`W = ${nv(g.W*um,3,{w:6})} µm`);
  $('#pnOut2').innerHTML=row(`x<sub>p</sub> = ${nv(xp,3,{w:6})} µm`,`x<sub>n</sub> = ${nv(xn,3,{w:6})} µm`,`C<sub>j</sub>/S = ${nv(eps/g.W*1e10,0,{w:5})} pF/mm²`,`E<sub>max</sub> = ${nv(q*NA*g.xp/eps/1000,1,{w:6})} kV/cm`)};
 draw()}}

/* ===== 5a. VA characteristics of Si, Ge and Schottky diodes (Shockley, typical model parameters) ===== */
{const c=$('#vaCtl');if(c){
 const DI={si:{n:'křemíková (Si)',I0:2.7e-9,m:1.8,dbl:7,ubr:100},ge:{n:'germaniová (Ge)',I0:1e-7,m:1,dbl:10,ubr:60},sch:{n:'Schottkyho',I0:1.2e-8,m:1,dbl:8,ubr:40}};
 const v=S.ui.controls(c,[
  {id:'d',label:'Výsledky a model pro diodu',options:Object.entries(DI).map(([k,d])=>[k,d.n]),value:'si'},
  {id:'t',label:'Teplota přechodu T',min:-25,max:125,step:5,value:25,unit:'°C',digits:3},
  {id:'lm',label:'lineární model v bodě 10 mA',type:'check',value:false}],()=>draw());
 const sup=e=>String(e).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(d)]).join('');
 const ex=x=>{const e=Math.floor(Math.log10(x)),m=x/10**e;return `<b class="nv" style="min-width:10ch">${S.fmt(m,2)} · 10${sup(e)}</b>`};
 const par=(d,T)=>({UT:8.617e-5*(T+273.15),I0:d.I0*2**((T-25)/d.dbl)});
 const uf=(d,T,I)=>{const p=par(d,T);return d.m*p.UT*Math.log(I/p.I0+1)};
 const draw=()=>{const T=v.t,keys=Object.keys(DI),IP=0.01,d=DI[v.d],p=par(d,T);
  const fw=keys.map((k,i)=>{const q=DI[k],r=par(q,T);return {fn:u=>Math.min(60,r.I0*(Math.exp(u/(q.m*r.UT))-1)*1000),n:400,c:i+1,label:q.n}});
  const UF=uf(d,T,IP),rd=d.m*p.UT/(IP+p.I0),UP=UF-rd*IP;
  if(v.lm)fw.push({data:[[UP,0],[UP+rd*0.06,60]],c:4,dash:'dash',label:'lineární model'});
  S.plot($('#vaF'),{h:220,legend:true,x:{label:'propustné napětí [V]',min:0,max:1},y:{label:'propustný proud [mA]',min:0,max:50},series:fw,
   marks:[{x:UF,y:IP*1000,shape:'o',c:keys.indexOf(v.d)+1}]});
  const rv=keys.map((k,i)=>{const q=DI[k],r=par(q,T),pts=[];
   for(let j=0;j<=80;j++)pts.push(q.ubr*0.98*j/80);for(let j=2;j<=7;j+=0.25)pts.push(q.ubr*(1-10**-j));
   return {data:pts.sort((a,b)=>a-b).map(u=>[u,Math.min(1e-2,r.I0/(1-(u/q.ubr)**4))]),c:i+1,label:`${q.n}, průraz ${q.ubr} V`}});
  S.plot($('#vaR'),{h:220,legend:true,x:{label:'závěrné napětí [V]',min:0,max:110},y:{label:'závěrný proud [A]',log:true,min:1e-10,max:1e-2},series:rv});
  $('#vaOut').innerHTML=row(`U<sub>F</sub> při 10 mA = ${nv(UF,3)} V`,`r<sub>d</sub> = ${nv(rd,2,{w:5})} Ω`,`TK U<sub>F</sub> = ${nv((uf(d,T+1,IP)-UF)*1000,2,{sign:true,w:5})} mV/K`);
  $('#vaOut2').innerHTML=row(`I<sub>0</sub> = ${ex(p.I0)} A`,`U<sub>T</sub> = ${nv(p.UT*1000,1)} mV`,`U<sub>P</sub> modelu = ${nv(UP,3)} V`)};
 draw()}}

/* ===== 5b. Reverse recovery of a diode (charge-control model, own simplification) ===== */
{const c=$('#trCtl');if(c){const UR=50;
 const TY={slow:['usměrňovací (pomalá)',4e-6,1e-6],fast:['rychlá (fast recovery)',200e-9,50e-9],ultra:['ultrarychlá',30e-9,8e-9],sch:['Schottkyho',0,2e-9]};
 const v=S.ui.controls(c,[
  {id:'k',label:'Dioda',options:Object.entries(TY).map(([k,x])=>[k,x[0]]),value:'fast'},
  {id:'f',label:'Propustný proud I<sub>F</sub>',min:0.1,max:2,step:0.1,value:1,unit:'A',digits:2},
  {id:'r',label:'Závěrný proud I<sub>R</sub>',min:0.1,max:2,step:0.1,value:0.5,unit:'A',digits:2}],()=>draw());
 const draw=()=>{const [,tau,tr]=TY[v.k],IF=v.f,IR=v.r,ts=tau*Math.log(1+IF/IR),trr=ts+tr*Math.log(4),us=v.k==='slow',k=us?1e6:1e9,un=us?'µs':'ns';
  const span=1.1*(tau*Math.log(21)+5*tr),x0=-0.15*span;/* fixed per diode type, so the sliders visibly move t_s */
  const it=t=>t<0?IF:t<ts?-IR:-IR*Math.exp(-(t-ts)/tr),ut=t=>t<ts?0.7:-UR*(1-Math.exp(-(t-ts)/tr));
  const N=500,ti=[...Array(N+1)].map((_,i)=>x0+(span-x0)*i/N).concat([0,-1e-15,ts,ts-1e-15]).sort((a,b)=>a-b);
  const xs={label:`t [${un}]`,min:x0*k,max:span*k};
  S.plot($('#trI'),{h:190,legend:true,x:xs,y:{label:'proud diodou [A]',min:-2.2,max:2.2},series:[{data:ti.map(t=>[t*k,it(t)]),c:1,label:'proud'}],
   lines:[{x:0,c:3},{x:ts*k,c:4},{x:trr*k,c:2}]});
  S.plot($('#trU'),{h:170,legend:true,x:xs,y:{label:'napětí na diodě [V]',min:-55,max:10},series:[{data:ti.map(t=>[t*k,ut(t)]),c:2,label:`napětí (zdroj závěrného napětí ${UR} V)`}],lines:[{x:0,c:3}]});
  $('#trOut').innerHTML=row(`t<sub>s</sub> = ${nv(ts*k,2,{w:6})} ${un}`,`t<sub>r</sub> = ${nv(tr*Math.log(4)*k,2,{w:6})} ${un}`,`t<sub>rr</sub> = ${nv(trr*k,2,{w:6})} ${un}`)+'<br>'+row(`náboj zotavení Q<sub>rr</sub> ≈ ${nv(IR*(ts+tr)*k,2,{w:7})} ${us?'µC':'nC'}`)};
 draw()}}

/* ===== 6a. Rectifier with a reservoir capacitor (time-stepped: diode = 0,7 V + 1 Ω incl. winding) ===== */
{const c=$('#urCtl');if(c){const f=50,T=1/f,UD=0.7,RF=1,NS=1000;
 const v=S.ui.controls(c,[
  {id:'z',label:'Zapojení',options:[['j','jednopulzní'],['u','dvoupulzní uzlový'],['m','můstkový']],value:'m'},
  {id:'u',label:'Napětí vinutí U<sub>1</sub> (efektivní)',min:6,max:24,step:1,value:12,unit:'V',digits:2},
  {id:'c',label:'Sběrný kondenzátor C',options:[[100,'100 µF'],[220,'220 µF'],[470,'470 µF'],[1000,'1000 µF'],[2200,'2200 µF'],[4700,'4700 µF']],value:470},
  {id:'r',label:'Zátěž R<sub>Z</sub>',min:20,max:500,step:10,value:100,unit:'Ω',digits:3},
  {id:'on',label:'zobrazit od zapnutí (C vybitý)',type:'check',value:false}],()=>draw());
 const draw=()=>{const z=v.z,Um=Math.SQRT2*v.u,C=+v.c*1e-6,RL=v.r,k=z==='j'?1:2,nD=z==='m'?2:1,dt=T/NS,P=v.on?5:30;
  let u=0;const ts=[],us=[],vs=[],i1=[],i2=[];
  for(let n=0;n<=P*NS;n++){const t=n*dt,s=Um*Math.sin(2*Math.PI*f*t);
   const a=Math.max(0,(s-nD*UD-u)/RF),b=z==='j'?0:Math.max(0,(-s-nD*UD-u)/RF);
   u+=(a+b-u/RL)*dt/C;ts.push(t);us.push(u);vs.push(s);i1.push(a);i2.push(b)}
  const w0=v.on?0:(P-3)*NS,sl=a=>a.slice(w0),T0=ts[w0];
  const L=(P-1)*NS,last=us.slice(L),ia=i1.slice(L),ib=i2.slice(L);
  const umax=Math.max(...last),umin=Math.min(...last),uav=last.reduce((s,x)=>s+x,0)/last.length,du=umax-umin;
  const ipk=Math.max(...ia),on=ia.filter(x=>x>1e-6).length/NS*360,UR=z==='m'?Um:umax+Um;
  const xs={label:'t [ms]',min:0,max:(v.on?P:3)*T*1000};
  const tt=sl(ts).map(t=>(t-T0)*1000);
  S.plot($('#urU'),{h:200,legend:true,x:xs,y:{label:'napětí [V]',min:-36,max:36},
   series:[{data:tt.map((t,j)=>[t,sl(vs)[j]]),c:3,dash:'dash',label:'vstup u₁'},{data:tt.map((t,j)=>[t,sl(us)[j]]),c:1,label:'výstup u₂'}]});
  const Imax=v.on?Math.max(...i1,...i2):Math.max(ipk,Math.max(...ib));
  const ser=[{data:tt.map((t,j)=>[t,sl(i1)[j]]),c:2,label:z==='m'?'D₁ + D₄':z==='u'?'D₁':'D'}];
  if(z!=='j')ser.push({data:tt.map((t,j)=>[t,sl(i2)[j]]),c:4,label:z==='m'?'D₂ + D₃':'D₂'});
  ser.push({data:[[0,uav/RL],[xs.max,uav/RL]],c:1,dash:'dash',label:'proud zátěže'});
  S.plot($('#urI'),{h:170,legend:true,x:xs,y:{label:'proud diodou [A]',min:0,max:Math.max(0.5,Imax*1.1)},series:ser});
  $('#urOut').innerHTML=row(`U<sub>2AV</sub> = ${nv(uav,2,{w:5})} V`,`ΔU<sub>2</sub> = ${nv(du,2,{w:5})} V`,`δ = ${nv(du/uav*100,1,{w:4})} %`,`vzorec I/(kfC) = ${nv(uav/RL/(k*f*C),2,{w:5})} V`);
  $('#urOut2').innerHTML=row(`špička i<sub>D</sub> = ${nv(ipk,2,{w:5})} A`,`úhel otevření ${nv(on,0,{w:3})}°`,`závěrné napětí diody ${nv(UR,1,{w:4})} V`)};
 draw()}}

/* ===== 6b. Cockcroft–Walton multiplier, charging step by step (equal C, diode 0,7 V + 10 Ω) ===== */
{const c=$('#mnCtl');if(c){const f=50,T=1/f,UD=0.7,RD=10,C=10e-6,NS=2000,HP=60;
 const v=S.ui.controls(c,[
  {id:'n',label:'Počet stupňů N',options:[[1,'1 (zdvojovač)'],[2,'2'],[3,'3'],[4,'4']],value:2},
  {id:'u',label:'Amplituda vstupu U<sub>0</sub>',min:5,max:20,step:1,value:10,unit:'V',digits:2},
  {id:'i',label:'Odběr ze zátěže I',options:[[0,'0 (naprázdno)'],[0.2,'0,2 mA'],[1,'1 mA'],[3,'3 mA']],value:0},
  {id:'k',label:'Krok – počet půlperiod od zapnutí',min:0,max:HP,step:1,value:4,digits:2}],()=>draw());
 let cache='',res=null;
 const sim=(N,U0,I)=>{const dt=T/NS,M=2*N,Vc=new Array(M).fill(0),out=[],src=[],ts=[];
  /* node voltages: A_k = u + sum of odd caps up to k, B_k = sum of even caps up to k (B_0 = ground) */
  for(let n=0;n<=HP/2*NS;n++){const t=n*dt,u=-U0*Math.sin(2*Math.PI*f*t);/* start with the negative half-period */
   const A=[],B=[0];let sa=u,sb=0;for(let k=0;k<N;k++){sa+=Vc[2*k];A.push(sa);sb+=Vc[2*k+1];B.push(sb)}
   const id=[];for(let k=0;k<N;k++){id.push(Math.max(0,(B[k]-A[k]-UD)/RD));id.push(Math.max(0,(A[k]-B[k+1]-UD)/RD))}
   const inA=[],inB=[];for(let k=0;k<N;k++){inA.push(id[2*k]-id[2*k+1]);inB.push(id[2*k+1]-(k+1<N?id[2*k+2]:0)-(k===N-1?I:0))}
   for(let k=0;k<N;k++){let qa=0,qb=0;for(let j=k;j<N;j++){qa+=inA[j];qb+=inB[j]}Vc[2*k]+=qa*dt/C;Vc[2*k+1]+=qb*dt/C}
   if(n%20===0){ts.push(t*1000);src.push(u);out.push(B.slice(1))}}
  return {ts,src,out}};
 const draw=()=>{const N=+v.n,U0=v.u,I=+v.i*1e-3,key=[N,U0,I].join();if(key!==cache){res=sim(N,U0,I);cache=key}
  const {ts,src,out}=res,tk=v.k*T/2*1000,j=Math.min(ts.length-1,Math.round(tk/(T*1000/NS*20)));
  const ser=[{data:ts.map((t,q)=>[t,src[q]]),c:6,dash:'dash',label:'vstup'}];
  for(let s=0;s<N;s++)ser.push({data:ts.map((t,q)=>[t,out[q][s]]),c:s+1,label:`stupeň ${s+1}`});
  S.plot($('#mnPlot'),{h:260,legend:true,x:{label:'t [ms]',min:0,max:HP*T/2*1000},y:{label:'napětí proti zemi [V]',min:-U0*1.1,max:2*N*U0*1.05},series:ser,lines:[{x:tk,c:3}],
   marks:[{x:tk,y:out[j][N-1],shape:'o',c:N}]});
  const ideal=2*N*(U0-UD),uo=out[j][N-1];
  $('#mnOut').innerHTML=row(`po ${nv(v.k,0,{w:2})} půlperiodách`,`U<sub>výst</sub> = ${nv(uo,1,{w:5})} V`,`${nv(uo/ideal*100,0,{w:3})} % ideálu`);
  $('#mnOut2').innerHTML=row(`ideál 2N(U<sub>0</sub> − U<sub>D</sub>) = ${nv(ideal,1,{w:5})} V`,`zvlnění ≈ ${nv(N*(N+1)*I/(2*f*C),2,{w:5})} V`)};
 draw()}}

/* ===== 6c. Diode signal switch: A_u = R/(R + r_d) ===== */
{const c=$('#dsCtl');if(c){const UD=0.7,UT=0.026;
 const v=S.ui.controls(c,[
  {id:'un',label:'Řídicí napětí U<sub>N</sub>',min:-5,max:15,step:0.5,value:10,unit:'V',digits:3},
  {id:'r0',label:'Odpor R<sub>0</sub>',options:[[10e3,'10 kΩ'],[47e3,'47 kΩ'],[100e3,'100 kΩ'],[220e3,'220 kΩ']],value:100e3},
  {id:'r',label:'Odpor R',options:[[1e3,'1 kΩ'],[2e3,'2 kΩ'],[4.7e3,'4,7 kΩ'],[10e3,'10 kΩ']],value:2e3}],()=>draw());
 const Au=(un,r0,r)=>{const id=(un-UD)/(r0+r);return id>0?r/(r+UT/id):0};
 const draw=()=>{const r0=+v.r0,r=+v.r,id=(v.un-UD)/(r0+r),on=id>0;
  S.plot($('#dsPlot'),{h:190,x:{label:'řídicí napětí [V]',min:-5,max:15},y:{label:'přenos [–]',min:0,max:1},series:[{fn:u=>Au(u,r0,r),n:300,c:1}],marks:[{x:v.un,y:Au(v.un,r0,r),shape:'o',c:2}]});
  const dash=w=>`<b class="nv" style="min-width:${w}ch">–</b>`;
  $('#dsOut').innerHTML=row(`I<sub>D</sub> = ${on?nv(id*1e6,1,{w:5}):nv(0,1,{w:5})} µA`,`r<sub>d</sub> = ${on?nv(UT/id,0,{w:6}):dash(6)} Ω`,`A<sub>u</sub> = ${nv(Au(v.un,r0,r),3)}`)};
 draw()}}

/* ===== 6d. Clippers and a clamper (ideal diode with a 0,7 V threshold, Zener 4,7 V) ===== */
{const c=$('#tvCtl');if(c){const UD=0.7,UZ=4.7;
 const v=S.ui.controls(c,[
  {id:'o',label:'Obvod',options:[['p','ořezávač kladných špiček (R + D)'],['b','obousměrný omezovač (2 D antiparalelně)'],['z','omezovač se 2 ZD proti sobě'],['u','upínač (C + D)']],value:'p'},
  {id:'a',label:'Amplituda vstupu',min:0.2,max:10,step:0.1,value:5,unit:'V',digits:2}],()=>draw());
 const fo={p:(u)=>Math.min(u,UD),b:u=>Math.max(-UD,Math.min(u,UD)),z:u=>Math.max(-UZ-UD,Math.min(u,UZ+UD)),u:(u,a)=>u+Math.max(0,a-UD)};
 const draw=()=>{const a=v.a,g=fo[v.o],N=400,d=[...Array(N+1)].map((_,i)=>i/N*40),out=d.map(t=>g(a*Math.sin(2*Math.PI*t/20),a));
  S.plot($('#tvPlot'),{h:200,legend:true,x:{label:'t [ms]',min:0,max:40},y:{label:'napětí [V]',min:-11,max:21},
   series:[{data:d.map(t=>[t,a*Math.sin(2*Math.PI*t/20)]),c:3,dash:'dash',label:'vstup'},{data:d.map((t,i)=>[t,out[i]]),c:1,label:'výstup'}]});
  $('#tvOut').innerHTML=row(`výstup max ${nv(Math.max(...out),2,{sign:true,w:6})} V`,`min ${nv(Math.min(...out),2,{sign:true,w:6})} V`)};
 draw()}}

/* ===== 6e. Zener stabilizer design (VP-diody: I_Zmin = I_Zmax/10) ===== */
{const c=$('#zdCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'u',label:'Vstupní napětí U<sub>1</sub>',min:18,max:30,step:1,value:20,unit:'V',digits:2},
  {id:'du',label:'Kolísání ±ΔU<sub>1</sub>',min:0,max:3,step:0.5,value:1,unit:'V',digits:2},
  {id:'z',label:'Zenerova dioda',options:[['5.1','5,1 V'],['6.8','6,8 V'],['10','10 V'],['12','12 V']],value:'10'},
  {id:'p',label:'P<sub>Z max</sub> diody',options:[['0.5','0,5 W'],['1.3','1,3 W']],value:'0.5'},
  {id:'i',label:'Největší odběr I<sub>2 max</sub>',min:5,max:60,step:1,value:21,unit:'mA',digits:2},
  {id:'rz',label:'Dynamický odpor r<sub>Z</sub>',min:1,max:20,step:1,value:5,unit:'Ω',digits:2}],()=>draw());
 const draw=()=>{const UZ=+v.z,IZM=+v.p/UZ,IZm=IZM/10,I2=v.i*1e-3,U1n=v.u-v.du,U1x=v.u+v.du,R=(U1n-UZ)/(IZm+I2),I0=(U1x-UZ)/R;
  S.plot($('#zdPlot'),{h:200,legend:true,x:{label:'odběr I₂ [mA]',min:0,max:v.i},y:{label:'proud diodou [mA]',min:0,max:Math.max(IZM,I0)*1100},
   series:[{fn:i=>((U1x-UZ)/R-i/1000)*1000,c:2,label:'U₁ max'},{fn:i=>((U1n-UZ)/R-i/1000)*1000,c:1,label:'U₁ min'}],
   lines:[{y:IZM*1000,c:4,dash:'dash'},{y:IZm*1000,c:3,dash:'dash'}]});
  $('#zdOut').innerHTML=row(`I<sub>Z max</sub> = ${nv(IZM*1000,1,{w:5})} mA`,`I<sub>Z min</sub> = ${nv(IZm*1000,1,{w:4})} mA`,`R<sub>0</sub> = ${nv(R,0,{w:5})} Ω`,`naprázdno I<sub>Z</sub> = ${nv(I0*1000,1,{w:5})} mA`);
  $('#zdOut2').innerHTML=row(`P<sub>R</sub> při zkratu = ${nv(U1x*U1x/R,2,{w:5})} W`,`K<sub>u</sub> = ${nv(v.rz/(R+v.rz),3)}`,`S ≈ ${nv(R*UZ/(v.rz*v.u),1,{w:5})}`,`R<sub>i</sub> ≈ ${nv(v.rz,0,{w:2})} Ω`)};
 draw()}}

/* ===== 7a. BJT output characteristics, load line, operating point and mode (own simple model) ===== */
{const c=$('#bjCtl');if(c){const US=0.25,IBS=[0,10,20,30,40,50];
 const v=S.ui.controls(c,[
  {id:'ib',label:'Proud báze I<sub>B</sub>',min:0,max:50,step:1,value:20,unit:'µA',digits:2},
  {id:'b',label:'Proudový zesilovací činitel β',min:50,max:400,step:10,value:200,digits:3},
  {id:'ua',label:'Earlyho napětí U<sub>A</sub>',min:20,max:200,step:10,value:100,unit:'V',digits:3},
  {id:'ucc',label:'Napájení U<sub>CC</sub>',min:5,max:20,step:1,value:12,unit:'V',digits:2},
  {id:'rc',label:'Odpor v kolektoru R<sub>C</sub>',options:[[470,'470 Ω'],[1000,'1 kΩ'],[2200,'2,2 kΩ'],[4700,'4,7 kΩ']],value:1000}],()=>draw());
 const ic=(ib,u,b,ua)=>b*ib*1e-6*(1+u/ua)*(1-Math.exp(-u/US));/* A */
 const draw=()=>{const b=v.b,ua=v.ua,ucc=v.ucc,rc=+v.rc,ib=v.ib;
  /* operating point: U = Ucc - Rc*Ic(U), bisection on [0, Ucc] */
  let lo=0,hi=ucc;for(let k=0;k<60;k++){const m=(lo+hi)/2;(m+rc*ic(ib,m,b,ua)-ucc>0)?hi=m:lo=m}
  const U=(lo+hi)/2,I=ic(ib,U,b,ua),ymax=Math.ceil(b*50e-6*(1+20/ua)*1000*1.08);
  const ser=IBS.map((x,i)=>({fn:u=>ic(x,u,b,ua)*1000,n:200,c:5,thin:true,label:i===0?'proud báze 0 … 50 µA po 10 µA':undefined}));
  ser.push({fn:u=>ic(ib,u,b,ua)*1000,n:200,c:1,label:'zvolený proud báze'});
  ser.push({data:[[0,ucc/rc*1000],[ucc,0]],c:2,dash:'dash',label:'zatěžovací přímka'});
  S.plot($('#bjPlot'),{h:260,legend:true,x:{label:'napětí C–E [V]',min:0,max:20},y:{label:'I_C [mA]',min:0,max:ymax},series:ser,
   areas:[{x0:0,x1:0.7,y0:0,y1:ymax,c:4},{x0:0,x1:20,y0:0,y1:ymax*0.025,c:3}],marks:[{x:U,y:I*1000,shape:'o',c:2}]});
  const mode=ib===0?'závěrný':U<0.7?'saturace':'aktivní normální';
  $('#bjOut').innerHTML=row(`I<sub>C</sub> = ${nv(I*1000,2,{w:5})} mA`,`U<sub>CE</sub> = ${nv(U,2,{w:5})} V`,`U<sub>CB</sub> = ${nv(ib===0?U:U-0.7,2,{sign:true,w:6})} V`)+'<br>'+row(`I<sub>C</sub>/I<sub>B</sub> = ${ib?nv(I/(ib*1e-6),0,{w:3}):`<b class="nv" style="min-width:3ch">–</b>`}`,`P<sub>C</sub> = ${nv(U*I*1000,1,{w:5})} mW`);
  $('#bjOut2').innerHTML=`režim: <b class="nv" style="min-width:16ch">${mode}</b>`};
 draw()}}

/* ===== 7b. Early voltage: extrapolated output characteristics meet at −U_A ===== */
{const c=$('#eaCtl');if(c){
 const v=S.ui.controls(c,[{id:'ua',label:'Earlyho napětí U<sub>A</sub>',min:20,max:150,step:5,value:60,unit:'V',digits:3},
  {id:'u',label:'Pracovní napětí U<sub>CE</sub>',min:1,max:20,step:1,value:10,unit:'V',digits:2}],()=>draw());
 const IC=[1,2,3,4];/* mA at U_CE = 0 (extrapolated) */
 const draw=()=>{const ua=v.ua,ser=[];
  IC.forEach((i0,k)=>{ser.push({data:[[-ua,0],[0,i0]],c:5,dash:'dot',label:k===0?'prodloužení':undefined});
   ser.push({data:[[0.6,i0*(1+0.6/ua)],[20,i0*(1+20/ua)]],c:1,label:k===0?'výstupní charakteristiky':undefined})});
  S.plot($('#eaPlot'),{h:220,legend:true,x:{label:'napětí C–E [V]',min:-160,max:25},y:{label:'I_C [mA]',min:0,max:12},series:ser,
   marks:[{x:-ua,y:0,shape:'o',c:2},{x:v.u,y:2*(1+v.u/ua),shape:'dot',c:2}],lines:[{x:0,c:5}]});
  const i=2*(1+v.u/ua);
  $('#eaOut').innerHTML=row(`I<sub>C</sub> = ${nv(i,2)} mA`,`r<sub>CE</sub> = (U<sub>A</sub> + U<sub>CE</sub>)/I<sub>C</sub> = ${nv((ua+v.u)/i,1,{w:5})} kΩ`)};
 draw()}}

/* ===== 8. Small-signal model parameters from the operating point (VP-BJT) ===== */
{const c=$('#bmCtl');if(c){
 const UT=0.026,IC=[[1e-5,'10 µA'],[1e-4,'100 µA'],[5e-4,'0,5 mA'],[1e-3,'1 mA'],[2e-3,'2 mA'],[5e-3,'5 mA'],[1e-2,'10 mA'],[5e-2,'50 mA'],[0.1,'100 mA'],[1,'1 A']];
 const v=S.ui.controls(c,[
  {id:'i',label:'Kolektorový proud I<sub>C</sub>',options:IC,value:2e-3},
  {id:'b',label:'Proudový zesilovací činitel β',min:20,max:500,step:10,value:150,unit:'',digits:3},
  {id:'ua',label:'Earlyho napětí U<sub>A</sub>',min:20,max:200,step:5,value:60,unit:'V',digits:3},
  {id:'u',label:'Napětí U<sub>CE</sub>',min:1,max:30,step:1,value:8,unit:'V',digits:2}],()=>draw());
 /* unit prefix depends only on I_C (value at β = 100, U_A + U_CE = 100 V), so sliders change numbers, not units */
 const PF={'-9':'n','-6':'µ','-3':'m',0:'',3:'k',6:'M'};
 const val=(x,ref,u)=>{const e=Math.floor(Math.log10(ref)/3+1e-9)*3;return `${nv(x/10**e,2,{w:7})} ${PF[e]}${u}`};
 const draw=()=>{const ic=v.i,b=v.b,ib=ic/b,ie=ic+ib,gm=ic/UT,rb=UT/ib,re=UT/ie,rce=(v.ua+v.u)/ic;
  S.plot($('#bmPlot'),{h:220,legend:true,x:{label:'kolektorový proud [A]',log:true,min:1e-5,max:1},y:{label:'r [Ω]',log:true,min:0.01,max:1e8},
   series:[{fn:I=>b*UT/I,n:120,c:1,label:'r<sub>B</sub> = U<sub>T</sub>/I<sub>B</sub>'},{fn:I=>UT/(I*(1+1/b)),n:120,c:2,label:'r<sub>E</sub> = U<sub>T</sub>/I<sub>E</sub>'},{fn:I=>(v.ua+v.u)/I,n:120,c:3,label:'r<sub>CE</sub> = (U<sub>A</sub> + U<sub>CE</sub>)/I<sub>C</sub>'}],
   lines:[{x:ic,c:5}],marks:[{x:ic,y:rb,shape:'o',c:1},{x:ic,y:re,shape:'o',c:2},{x:ic,y:rce,shape:'o',c:3}]});
  $('#bmOut').innerHTML=row(`I<sub>B</sub> = ${val(ib,ic/100,'A')}`,`I<sub>E</sub> = ${val(ie,ic,'A')}`,`g<sub>m</sub> = ${val(gm,gm,'S')}`)+'<br>'+
   row(`r<sub>B</sub> = ${val(rb,100*UT/ic,'Ω')}`,`r<sub>E</sub> = ${val(re,UT/ic,'Ω')}`,`r<sub>CE</sub> = ${val(rce,100/ic,'Ω')}`);
  $('#bmOut2').innerHTML=row(`h<sub>11e</sub> = r<sub>B</sub>`,`h<sub>21e</sub> = g<sub>m</sub>·r<sub>B</sub> = ${nv(gm*rb,0,{w:3})}`,`h<sub>22e</sub> = 1/r<sub>CE</sub> = ${val(1/rce,ic/100,'S')}`)};
 draw()}}

/* ===== 7c. Safe operating area of a few catalogue transistors (second-breakdown slope is an own estimate) ===== */
{const c=$('#soCtl');if(c){
 const TR={bc547:['BC547 (malý signálový)',0.1,45,0.625],t2219:['2N2219A',0.8,40,3],tip122:['TIP122 (Darlington)',5,100,65],t6488:['2N6488 (výkonový)',15,80,75]};
 const v=S.ui.controls(c,[
  {id:'t',label:'Tranzistor',options:Object.entries(TR).map(([k,x])=>[k,x[0]]),value:'tip122'},
  {id:'u',label:'Pracovní bod: U<sub>CE</sub> (% U<sub>CE max</sub>)',min:2,max:100,step:1,value:40,unit:'%',digits:3},
  {id:'i',label:'Pracovní bod: I<sub>C</sub> (% I<sub>C max</sub>)',min:1,max:100,step:1,value:30,unit:'%',digits:3},
  {id:'lg',label:'logaritmické osy',type:'check',value:false},
  {id:'sb',label:'naznačit mez druhého průrazu',type:'check',value:false,when:x=>x.lg}],()=>draw());
 const draw=()=>{const [,IM,UM,PM]=TR[v.t],lg=v.lg,U=UM*v.u/100,I=IM*v.i/100,P=U*I;
  const us=UM*0.45;/* second breakdown starts at ~45 % of U_max (own estimate) */
  const edge=u=>Math.min(IM,PM/u,v.sb&&lg&&u>us?PM/us*(us/u)**2:Infinity);
  const N=300,us0=lg?UM/100:0.01,ux=UM,pts=[...Array(N+1)].map((_,k)=>lg?us0*(ux/us0)**(k/N):us0+(ux-us0)*k/N).map(u=>[u,edge(u)]);
  S.plot($('#soPlot'),{h:240,legend:true,x:{label:'napětí C–E [V]',log:lg,min:lg?UM/100:0,max:UM*1.1},y:{label:'I_C [A]',log:lg,min:lg?IM/1000:0,max:IM*1.2},
   series:[{data:pts.concat([[UM,0.0001*IM]]),c:1,area:true,label:'hranice SOA'},{fn:u=>PM/u,n:300,c:4,dash:'dash',label:'největší výkon (hyperbola)'}],
   lines:[{x:UM,c:2},{y:IM,c:3}],marks:[{x:U,y:I,shape:'o',c:2}]});
  const ok=U<=UM&&I<=edge(U);
  $('#soOut').innerHTML=row(`U<sub>CE</sub> = ${nv(U,1,{w:5})} V`,`I<sub>C</sub> = ${nv(I,3,{w:6})} A`,`<b class="nv" style="min-width:10ch">${ok?'uvnitř SOA':'mimo SOA'}</b>`)+`<br>`+row(`P = ${nv(P,1,{w:6})} W`,`${nv(P/PM*100,0,{w:4})} % P<sub>C max</sub>`)+`<br>`+row(`meze: U<sub>CE max</sub> ${nv(UM,0,{w:3})} V`,`I<sub>C max</sub> ${nv(IM,2,{w:5})} A`,`P<sub>C max</sub> ${nv(PM,1,{w:4})} W`)};
 draw()}}

/* ===== 7d. Frequency dependence of beta and alpha (single-pole model) ===== */
{const c=$('#ftCtl');if(c){
 const v=S.ui.controls(c,[{id:'b',label:'Nízkofrekvenční β<sub>0</sub>',min:20,max:500,step:10,value:200,digits:3},
  {id:'ft',label:'Tranzitní kmitočet f<sub>T</sub>',options:[[5e6,'5 MHz'],[70e6,'70 MHz'],[300e6,'300 MHz'],[1e9,'1 GHz']],value:300e6}],()=>draw());
 const draw=()=>{const b0=v.b,fT=+v.ft,fb=fT/b0,a0=b0/(1+b0),fa=(1+b0)*fb;
  S.plot($('#ftPlot'),{h:230,legend:true,x:{label:'f [Hz]',log:true,min:1e3,max:1e10},y:{label:'|β|, |α| [–]',log:true,min:0.1,max:1000},
   series:[{fn:f=>b0/Math.sqrt(1+(f/fb)**2),n:300,c:1,label:'|β| (SE)'},{fn:f=>a0/Math.sqrt(1+(f/fa)**2),n:300,c:2,label:'|α| (SB)'}],
   lines:[{x:fb,c:1},{x:fT,c:3},{y:1,c:5}],marks:[{x:fT,y:1,shape:'o',c:3}]});
  $('#ftOut').innerHTML=row(`f<sub>β</sub> = f<sub>T</sub>/β<sub>0</sub> = ${nv(fb/1e6,3,{w:6})} MHz`,`f<sub>α</sub> = (1 + β<sub>0</sub>) f<sub>β</sub> = ${nv(fa/1e6,0,{w:4})} MHz`)};
 draw()}}

/* ===== 9a. FET transfer and output characteristics (VP-FET quadratic model, no Early effect) ===== */
{const c=$('#fcCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'t',label:'Zvolený tranzistor',options:[['j','N-JFET'],['d','N-MOSFET, trvalý kanál (D)'],['e','N-MOSFET, indukovaný kanál (E)']],value:'j'},
  {id:'up',label:'Prahové napětí |U<sub>P</sub>|',min:1,max:5,step:0.5,value:3,unit:'V',digits:2},
  {id:'idss',label:'I<sub>DSS</sub> (JFET, D-MOSFET)',min:2,max:20,step:1,value:10,unit:'mA',digits:2},
  {id:'k',label:'Proudový faktor K (E-MOSFET)',min:0.2,max:2,step:0.1,value:0.5,unit:'mA/V²',digits:2},
  {id:'ugs',label:'Napětí U<sub>GS</sub>',min:-6,max:8,step:0.1,value:-1,unit:'V',digits:2},
  {id:'uds',label:'Napětí U<sub>DS</sub>',min:0,max:15,step:0.1,value:6,unit:'V',digits:3}],()=>draw());
 /* per type: threshold U_P, current factor K [mA/V²], top of the drawn U_GS family */
 const par=t=>{const up=v.up;return t==='e'?{UP:up,K:v.k,top:up+5}:{UP:-up,K:v.idss/(up*up),top:t==='j'?0:up}};
 const id=(p,ugs,uds)=>{const x=ugs-p.UP;if(x<=0)return 0;return uds>=x?p.K*x*x:2*p.K*(x*uds-uds*uds/2)};/* mA */
 const draw=()=>{const t=v.t,p=par(t),ugs=v.ugs,uds=v.uds,x=ugs-p.UP,I=id(p,ugs,uds);
  const tr=k=>{const q=par(k),lo=q.UP,hi=k==='j'?0:8;return u=>u<lo?0:u>hi?NaN:q.K*(u-lo)**2};
  const ytr=Math.max(2.5*Math.max(v.idss,v.k*v.up*v.up),1.1*p.K*Math.max(x,0)**2);
  S.plot($('#fcPlot'),{h:200,legend:true,x:{label:'napětí G–S [V]',min:-6,max:8},y:{label:'I_D [mA]',min:0,max:ytr},
   series:[['j','N-JFET',1],['d','D-MOSFET',2],['e','E-MOSFET',3]].map(([k,l,cc])=>({fn:tr(k),n:300,c:cc,thin:k!==t,dash:k===t?undefined:'dash',label:l})),
   lines:[{x:0,c:5}],marks:[{x:ugs,y:p.K*Math.max(x,0)**2,shape:'o',c:4}]});
  const fam=[0.2,0.4,0.6,0.8,1].map(f=>p.UP+(p.top-p.UP)*f),ymax=1.15*p.K*Math.max(p.top-p.UP,x)**2;
  const ser=fam.map((g,i)=>({fn:u=>id(p,g,u),n:200,c:5,thin:true,label:i===0?'pět napětí G–S v rozsahu':undefined}));
  ser.push({fn:u=>id(p,ugs,u),n:200,c:1,label:'zvolené napětí G–S'});
  const xb=Math.max(p.top-p.UP,x);ser.push({fn:u=>u<=xb?p.K*u*u:NaN,n:200,c:2,dash:'dash',label:'hranice saturace'});
  S.plot($('#fcPlot2'),{h:220,legend:true,x:{label:'napětí D–S [V]',min:0,max:15},y:{label:'I_D [mA]',min:0,max:ymax},series:ser,marks:[{x:uds,y:I,shape:'o',c:4}]});
  const mode=x<=0?'uzavřený (OFF)':t==='j'&&ugs>0?'propustné hradlo (ne!)':uds<x?'odporový (řízený odpor)':'saturační (zesilovač)';
  const gm=x>0?2*p.K*x:0,rds=x>0?1000/(2*p.K*x):Infinity;
  $('#fcOut').innerHTML=row(`I<sub>D</sub> = ${nv(I,2,{w:6})} mA`,`U<sub>DS sat</sub> = ${nv(x,2,{sign:true,w:6})} V`,`K = ${nv(p.K,3,{w:6})} mA/V²`)+'<br>'+
   row(`g<sub>m</sub> = 2K(U<sub>GS</sub> − U<sub>P</sub>) = ${nv(gm,2,{w:6})} mS`,`R<sub>DS</sub> ≈ ${isFinite(rds)?nv(rds,0,{w:6}):'<b class="nv" style="min-width:6ch">∞</b>'} Ω`);
  $('#fcOut2').innerHTML=`režim: <b class="nv" style="min-width:23ch">${mode}</b>`};
 draw()}}

/* ===== 9b. JFET operating point with a source resistor (self-bias), VP-FET ===== */
{const c=$('#fbCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'idss',label:'Saturační proud I<sub>DSS</sub>',min:2,max:20,step:1,value:10,unit:'mA',digits:2},
  {id:'up',label:'Prahové napětí U<sub>P</sub>',min:-6,max:-1,step:0.5,value:-3,unit:'V',digits:2},
  {id:'rs',label:'Odpor ve source R<sub>S</sub>',options:[[47,'47 Ω'],[100,'100 Ω'],[220,'220 Ω'],[470,'470 Ω'],[1000,'1 kΩ'],[2200,'2,2 kΩ']],value:220},
  {id:'udd',label:'Napájení U<sub>DD</sub>',min:8,max:30,step:1,value:12,unit:'V',digits:2}],()=>draw());
 const draw=()=>{const I0=v.idss/1000,UP=v.up,RS=+v.rs;
  /* U_GS + R_S·I_DSS(1 − U_GS/U_P)² = 0 → a·x² + b·x + c = 0, the root between U_P and 0 */
  const a=RS*I0/UP**2,b=1-2*RS*I0/UP,cc=RS*I0,ugs=(-b+Math.sqrt(b*b-4*a*cc))/(2*a),ugs2=(-b-Math.sqrt(b*b-4*a*cc))/(2*a);
  const ID=-ugs/RS,usat=ugs-UP,US=RS*ID,rd=(v.udd-usat-US)/ID,gm=2*I0/UP**2*(ugs-UP);
  S.plot($('#fbPlot'),{h:220,legend:true,x:{label:'napětí G–S [V]',min:-6.5,max:0.5},y:{label:'I_D [mA]',min:0,max:22},
   series:[{fn:u=>u<UP?0:u>0?NaN:v.idss*(1-u/UP)**2,n:300,c:1,label:'převodní charakteristika'},{data:[[0,0],[-6.5,6.5/RS*1000]],c:2,dash:'dash',label:'přímka odporu ve source'}],
   lines:[{x:UP,c:5}],marks:[{x:ugs,y:ID*1000,shape:'o',c:2},{x:ugs2,y:-ugs2/RS*1000,shape:'x',c:5}]});
  $('#fbOut').innerHTML=row(`U<sub>GS</sub> = ${nv(ugs,3,{sign:true,w:7})} V`,`I<sub>D</sub> = ${nv(ID*1000,3,{w:6})} mA`,`g<sub>m</sub> = ${nv(gm*1000,3,{w:6})} mS`);
  $('#fbOut2').innerHTML=row(`U<sub>S</sub> = ${nv(US,2,{w:5})} V`,`U<sub>DS sat</sub> = ${nv(usat,2,{w:5})} V`,`R<sub>D max</sub> = ${nv(rd/1000,3,{w:7})} kΩ`)+'<br>'+
   `druhý kořen U<sub>GS</sub> = ${nv(ugs2,2,{sign:true,w:7})} V (za prahem, neplatí)`};
 draw()}}

/* ===== 9c. SOA of a MOSFET and a BJT of the same rating (100 V, 160 W; second-breakdown edge is an own estimate) ===== */
{const c=$('#sfCtl');if(c){const UM=100,PM=160;
 const v=S.ui.controls(c,[
  {id:'r',label:'R<sub>DS(on)</sub> MOSFET',options:[[0.01,'10 mΩ'],[0.04,'40 mΩ'],[0.1,'100 mΩ'],[0.5,'0,5 Ω']],value:0.04},
  {id:'u',label:'Pracovní bod: napětí',min:1,max:100,step:1,value:30,unit:'V',digits:3},
  {id:'i',label:'Pracovní bod: proud',min:0.2,max:40,step:0.2,value:4,unit:'A',digits:3}],()=>draw());
 const us=40;/* second breakdown from ~40 V, I ∝ U^-2 (own estimate) */
 const mos=u=>Math.min(40,u/v.r,PM/u),bjt=u=>Math.min(20,PM/u,u>us?PM/us*(us/u)**2:Infinity);
 const draw=()=>{const N=300,pts=f=>[...Array(N+1)].map((_,k)=>{const u=0.5*(UM/0.5)**(k/N);return [u,f(u)]}).concat([[UM,0.05]]);
  S.plot($('#sfPlot'),{h:250,legend:true,x:{label:'napětí D–S, C–E [V]',log:true,min:0.5,max:200},y:{label:'I [A]',log:true,min:0.1,max:100},
   series:[{data:pts(mos),c:1,area:true,label:'SOA MOSFET'},{data:pts(bjt),c:2,label:'SOA BJT'},{fn:u=>PM/u,n:200,c:5,dash:'dot',label:'P = 160 W'}],
   lines:[{x:UM,c:5}],marks:[{x:v.u,y:v.i,shape:'o',c:4}]});
  const U=v.u,I=v.i,ok=f=>U<=UM&&I<=f(U),tag=b=>`<b class="nv" style="min-width:5ch">${b?'uvnitř':'mimo'}</b>`;
  $('#sfOut').innerHTML=row(`P = ${nv(U*I,0,{w:5})} W`,`MOSFET: ${tag(ok(mos))}`,`BJT: ${tag(ok(bjt))}`)};
 draw()}}

/* ===== 10a. CE amplifier: divider bias, gain, clipping (linear model, U_CC 15 V, R_B1 47 kΩ, r_CE neglected) ===== */
{const c=$('#zeCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'rb',label:'R<sub>B2</sub>',min:5,max:20,step:0.5,value:10,unit:'kΩ',digits:3},
  {id:'rc',label:'R<sub>C</sub>',min:0.5,max:8,step:0.1,value:3.3,unit:'kΩ',digits:2},
  {id:'re',label:'R<sub>E</sub>',min:0.2,max:2,step:0.1,value:1,unit:'kΩ',digits:2},
  {id:'b',label:'β',min:50,max:400,step:10,value:100,unit:'',digits:3},
  {id:'u',label:'Amplituda vstupu',min:1,max:50,step:1,value:10,unit:'mV',digits:2},
  {id:'ce',label:'Kondenzátor C<sub>E</sub>',options:[['1','zapojený'],['0','bez C_E']],value:'1'}],()=>draw());
 const UCC=15,RB1=47e3,UT=0.026,US=0.2;
 const draw=()=>{const RB2=v.rb*1e3,RC=v.rc*1e3,RE=v.re*1e3,Ri=RB1*RB2/(RB1+RB2),Ui=UCC*RB2/(RB1+RB2),IB=(Ui-0.7)/(Ri+(v.b+1)*RE);
  let IC=v.b*IB,IE=IC+IB;const sat=UCC-RC*IC-RE*IE<US;
  if(sat){IC=(UCC-US)/(RC+RE);IE=IC}/* saturation: β no longer applies */
  const UE=RE*IE,UC=UCC-RC*IC,UCE=UC-UE,rE=UT/IE,rB=UT/IB,on=v.ce==='1',A=sat?0:on?-RC*IC/UT:-RC/(RE+rE),rv=on?1/(1/Ri+1/rB):1/(1/Ri+1/((v.b+1)*(RE+rE)));
  const up=UCC-UC,dn=Math.max(0,(UCE-US)*(on?1:RC/(RC+RE))),Um=Math.abs(A)*v.u/1000,lo=UC-dn,cut=Um>up||Um>dn;
  S.plot($('#zePlot'),{h:230,legend:true,x:{label:'čas [periody]',min:0,max:2},y:{label:'kolektor [V]',min:0,max:16},
   series:[{fn:t=>Math.min(UCC,Math.max(lo,UC+A*v.u/1000*Math.sin(2*Math.PI*t))),n:400,c:1,label:'napětí kolektoru'},{fn:()=>UC,c:5,dash:'dot',label:'klidová hodnota'}],
   lines:[{y:UCC,c:4,dash:'dash'},{y:lo,c:3,dash:'dash'}]});
  const tag=t=>`<b class="nv" style="min-width:10ch">${t}</b>`;
  $('#zeOut').innerHTML=row(`I<sub>C</sub> = ${nv(IC*1000,2,{w:5})} mA`,`U<sub>CE</sub> = ${nv(UCE,2,{w:5})} V`,`r<sub>E</sub> = ${nv(rE,1,{w:5})} Ω`,`signál ${tag(sat?'saturace':cut?'ořezaný':'prochází')}`);
  $('#zeOut2').innerHTML=row(`A<sub>U</sub> = ${nv(A,1,{sign:true,w:7})}`,`r<sub>vst</sub> = ${nv(rv/1000,2,{w:5})} kΩ`,`r<sub>výst</sub> = ${nv(RC/1000,1)} kΩ`,`rozkmit nahoru ${nv(up,1,{w:4})} V`,`dolů ${nv(dn,1,{w:4})} V`)};
 draw()}}

/* ===== 10b. Push-pull stage from class B to A: exponential transistors (100 mA at 0,7 V), ±12 V, 8 Ω ===== */
{const c=$('#tdCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'b',label:'Předpětí jednoho tranzistoru',min:0,max:0.78,step:0.01,value:0,unit:'V',digits:2},
  {id:'u',label:'Amplituda vstupu',min:1,max:11,step:0.5,value:4,unit:'V',digits:2}],()=>draw());
 const UT=0.026,RL=8,UCC=12,N=360;
 const draw=()=>{const Iq=0.1*Math.exp((v.b-0.7)/UT),o=[],a=[],d=[];let s2=0,si=0,b1=0,pk=0;
  for(let k=0;k<=N;k++){const s=Math.sin(2*Math.PI*k/N),u=v.u*s;let lo=-Math.abs(u),hi=Math.abs(u);
   for(let j=0;j<40;j++){const x=(lo+hi)/2;if(2*RL*Iq*Math.sinh(x/UT)<u-x)lo=x;else hi=x}/* x = u1 − u2 */
   const u2=u-(lo+hi)/2,i=u2/RL,i1=i/2+Math.sqrt(i*i/4+Iq*Iq),i2=i1-i;/* i1·i2 = Iq² */
   o.push([k/N,u2]);a.push([k/N,i1*1000]);d.push([k/N,-i2*1000]);pk=Math.max(pk,i);
   if(k<N){s2+=u2*u2/N;si+=(i1+i2)/N;b1+=2*u2*s/N}}
  const thd=Math.sqrt(Math.max(0,s2-b1*b1/2))/(b1/Math.SQRT2)*100,P2=s2/RL,PN=UCC*si,cl=Iq<1e-3?'B':Iq<pk/2?'AB':'A';
  S.plot($('#tdPlot'),{h:190,legend:true,x:{label:'čas [periody]',min:0,max:1},y:{label:'napětí [V]',min:-12,max:12},series:[{fn:t=>v.u*Math.sin(2*Math.PI*t),n:200,c:5,dash:'dot',label:'vstup'},{data:o,c:1,label:'výstup'}]});
  S.plot($('#tdPlot2'),{h:190,legend:true,x:{label:'čas [periody]',min:0,max:1},y:{label:'proud [mA]'},series:[{data:a,c:2,label:'T₁ (NPN)'},{data:d,c:3,label:'T₂ (PNP)'}]});
  $('#tdOut').innerHTML=row(`třída <b class="nv" style="min-width:4ch">${cl}</b>`,`klidový proud ${nv(Iq*1000,1,{w:6})} mA`,`zkreslení ${nv(thd,1,{w:4})} %`);
  $('#tdOut2').innerHTML=row(`P<sub>2</sub> = ${nv(P2,2,{w:4})} W`,`příkon ${nv(PN,2,{w:5})} W`,`účinnost ${nv(P2/PN*100,0,{w:2})} %`)};
 draw()}}

/* ===== 10c. Miller effect: CE against cascode (C_BE 20 pF, β 100, I_C 1 mA; output pole R_C·C_CB included) ===== */
{const c=$('#miCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'rc',label:'R<sub>C</sub>',min:0.5,max:10,step:0.1,value:4.7,unit:'kΩ',digits:2},
  {id:'cb',label:'C<sub>CB</sub>',min:1,max:10,step:0.5,value:4,unit:'pF',digits:2},
  {id:'rg',label:'Odpor zdroje R<sub>G</sub>',options:[[50,'50 Ω'],[600,'600 Ω'],[10000,'10 kΩ']],value:600}],()=>draw());
 const gm=1/26,rB=2626,CBE=20;
 const draw=()=>{const RC=v.rc*1e3,RG=+v.rg,A=gm*RC,R=RG*rB/(RG+rB),k=rB/(RG+rB),CM=v.cb*(1+A),f1=1/(2*Math.PI*R*(CBE+CM)*1e-12),f2=1/(2*Math.PI*R*(CBE+2*v.cb)*1e-12),fo=1/(2*Math.PI*RC*v.cb*1e-12);
  const g=f=>x=>20*Math.log10(k*A/Math.hypot(1,x/f)/Math.hypot(1,x/fo));
  /* −3 dB of the two cascaded poles */
  const f3=f=>{const p=1/f**2+1/fo**2,q=1/(f*fo)**2;return Math.sqrt((-p+Math.sqrt(p*p+4*q))/(2*q))};
  S.plot($('#miPlot'),{h:230,legend:true,x:{log:true,min:1e3,max:1e9,label:'kmitočet [Hz]'},y:{label:'zesílení [dB]',min:-20,max:60},
   series:[{fn:g(f1),n:240,c:2,label:'SE'},{fn:g(f2),n:240,c:1,label:'kaskoda'}]});
  $('#miOut').innerHTML=row(`A<sub>U</sub> = ${nv(-A,0,{sign:true,w:4})}`,`C<sub>M</sub> = ${nv(CM,0,{w:4})} pF`,`se zdrojem A = ${nv(-k*A,0,{sign:true,w:4})}`);
  $('#miOut2').innerHTML=row(`f<sub>h</sub> SE = ${nv(f3(f1)/1e6,3,{w:7})} MHz`,`f<sub>h</sub> kaskody = ${nv(f3(f2)/1e6,2,{w:6})} MHz`)};
 draw()}}

/* ===== 11a. BJT switch: base charge and switching times (charge-control model, own simplification, tau 1 us) ===== */
{const c=$('#spCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'k',label:'Přebuzení k (ODF)',min:1.5,max:6,step:0.5,value:3,unit:'×',digits:2},
  {id:'z',label:'Zrychlení',options:[['none','žádné'],['cb','kondenzátor C<sub>B</sub>'],['ds','Schottkyho dioda D<sub>S</sub>']],value:'none'}],()=>draw());
 const dt=0.005,TOFF=3,TB=0.05,TC=0.03;/* µs */
 const draw=()=>{const k=v.k,q=[],ic=[];let x=0,y=0;
  for(let i=0;i<=1400;i++){const t=i*dt,on=t<TOFF,s=on?t:t-TOFF;q.push([t,x*100]);ic.push([t,y*100]);
   /* after switch-off R_B drains the base: 0,7 V against 4,3 V while driving */
   let ib=on?k:-k*0.7/4.3;if(v.z==='cb')ib+=(on?1:-1)*0.9*k/TB*Math.exp(-s/TB);
   x=Math.max(0,x+(ib-x)*dt);if(v.z==='ds')x=Math.min(x,1);y+=(Math.min(x,1)-y)*dt/TC}
  const off=ic.filter(p=>p[0]>=TOFF),tr=ic.find(p=>p[1]>=90)[0],ts=off.find(p=>p[1]<90)[0]-TOFF,tf=off.find(p=>p[1]<10)[0]-TOFF-ts;
  S.plot($('#spPlot'),{h:240,legend:true,x:{label:'čas [µs]',min:0,max:7},y:{label:'podíl [%]',min:0,max:620},
   series:[{data:q,c:5,dash:'dash',label:'náboj báze'},{data:ic,c:1,label:'proud kolektoru'}],lines:[{x:TOFF,c:4,dash:'dot'}]});
  $('#spOut').innerHTML=row(`t<sub>r</sub> = ${nv(tr,2)} µs`,`t<sub>s</sub> = ${nv(ts,2)} µs`,`t<sub>f</sub> = ${nv(tf,2)} µs`,`t<sub>OFF</sub> = ${nv(ts+tf,2)} µs`)};
 draw()}}

/* ===== 11b. Switching off a relay coil: 24 V, breakdown 80 V, Zener 24 V, snubber 100 Ω + 1 µF ===== */
{const c=$('#ivCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'o',label:'Ochrana',options:[['none','žádná'],['d','nulová dioda'],['z','dioda a ZD 24 V'],['rc','snubber RC']],value:'d'},
  {id:'l',label:'Indukčnost L',min:50,max:300,step:10,value:100,unit:'mH',digits:3},
  {id:'r',label:'Odpor cívky',options:[[50,'50 Ω'],[100,'100 Ω'],[200,'200 Ω']],value:100}],()=>draw());
 const UN=24,UBR=80,RS=100,CS=1e-6,N=4000;
 const draw=()=>{const L=v.l/1000,R=+v.r,I0=UN/R,tm=4*L/R,dt=tm/N,lim={none:UBR,d:UN+0.7,z:UN+24.7,rc:UBR}[v.o];
  const pu=[[-tm/8*1e3,0.3],[0,0.3]],pi=[[-tm/8*1e3,I0*1e3],[0,I0*1e3]];let i=I0,uc=0,um=0,t10=null,br=false;
  for(let n=0;n<=N;n++){let u;
   if(v.o==='rc'){u=uc+RS*i;if(u>lim){u=lim;br=true}uc+=(u-uc)/RS/CS*dt}
   else{u=i>0?lim:UN;br=br||v.o==='none'}
   um=Math.max(um,u);if(n%10===0){pu.push([n*dt*1e3,u]);pi.push([n*dt*1e3,i*1e3])}
   if(t10===null&&i<=0.1*I0)t10=n*dt;
   i+=(UN-R*i-u)/L*dt;if(v.o!=='rc')i=Math.max(0,i)}
  const x={label:'čas od vypnutí [ms]',min:-tm/8*1e3,max:tm*1e3};
  S.plot($('#ivPlot'),{h:190,x,y:{label:'napětí C–E [V]',min:0,max:100},series:[{data:pu,c:2}],lines:[{y:UBR,c:4,dash:'dash',label:'průraz'}]});
  S.plot($('#ivPlot2'),{h:170,x,y:{label:'proud cívky [mA]',min:-400,max:500},series:[{data:pi,c:1}]});
  $('#ivOut').innerHTML=row(`I před vypnutím = ${nv(I0*1e3,0,{w:3})} mA`,`energie cívky = ${nv(L*I0*I0/2*1e3,1,{w:4})} mJ`);
  $('#ivOut2').innerHTML=row(`u<sub>CE max</sub> = ${nv(um,1,{w:4})} V`,`pokles na 10 % za ${nv(t10*1e3,2,{w:5})} ms`,`tranzistor <b class="nv" style="min-width:9ch">${br?'v průrazu':'v pořádku'}</b>`)};
 draw()}}

/* ===== 11c. Current source with BJT and Zener diode (U_BE 0,7 V, U_CES 0,3 V, base current neglected in saturation) ===== */
{const c=$('#izCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'u',label:'Napájení U<sub>CC</sub>',min:10,max:30,step:1,value:15,unit:'V',digits:2},
  {id:'z',label:'Zenerova dioda',options:[['3.3','3,3 V'],['5.6','5,6 V'],['6.8','6,8 V']],value:'5.6'},
  {id:'re',label:'R<sub>E</sub>',min:100,max:500,step:10,value:240,unit:'Ω',digits:3},
  {id:'rz',label:'Zátěž R<sub>Z</sub>',min:0,max:1500,step:20,value:200,unit:'Ω',digits:4},
  {id:'b',label:'β',options:[[50,'50'],[100,'100'],[300,'300']],value:100}],()=>draw());
 const US=0.3;
 const draw=()=>{const b=+v.b,UE=+v.z-0.7,I0=b/(b+1)*UE/v.re,RM=(v.u-US-UE)/I0,cur=r=>r<=RM?I0:(v.u-US-UE)/r,I=cur(v.rz),sat=v.rz>RM,UCE=sat?US:v.u-UE-v.rz*I;
  S.plot($('#izPlot'),{h:220,x:{label:'odpor zátěže [Ω]',min:0,max:1500},y:{label:'proud zátěže [mA]',min:0,max:65},
   series:[{fn:r=>cur(r)*1e3,n:400,c:1}],marks:[{x:v.rz,y:I*1e3,shape:'o',c:4}]});
  $('#izOut').innerHTML=row(`I = ${nv(I*1e3,1,{w:4})} mA`,`U<sub>CE</sub> = ${nv(UCE,1,{w:4})} V`,`P<sub>T</sub> = ${nv(UCE*I*1e3,0,{w:4})} mW`);
  $('#izOut2').innerHTML=row(`R<sub>Z max</sub> = ${nv(RM,0,{w:4})} Ω`,`P<sub>T</sub> při zkratu = ${nv((v.u-UE)*I0*1e3,0,{w:4})} mW`,`tranzistor <b class="nv" style="min-width:11ch">${sat?'v saturaci':'stabilizuje'}</b>`)};
 draw()}}

/* ===== 13a. Output error from offset and bias current (741 from lecture data, the others typical values) ===== */
{const c=$('#ofCtl');if(c){
 const TY={b:['bipolární 741',2e-3,80e-9,20e-9],j:['vstup FET',3e-3,30e-12,10e-12],p:['precizní bipolární',50e-6,2e-9,0.5e-9],z:['s automatickým nulováním',2e-6,100e-12,50e-12]};
 const v=S.ui.controls(c,[
  {id:'t',label:'Operační zesilovač',options:Object.entries(TY).map(([k,x])=>[k,x[0]]),value:'b'},
  {id:'a',label:'R<sub>2</sub>/R<sub>1</sub>',options:[[10,'10'],[100,'100']],value:100},
  {id:'r',label:'R<sub>1</sub>',options:[[100,'100 Ω'],[1000,'1 kΩ'],[10000,'10 kΩ'],[100000,'100 kΩ']],value:10000},
  {id:'c',label:'odpor R<sub>3</sub> = R<sub>1</sub> ∥ R<sub>2</sub>',type:'check',value:false}],()=>draw());
 const draw=()=>{const [,U,IB,I0]=TY[v.t],a=+v.a,R1=+v.r,I=v.c?I0:IB,eu=U*(1+a)*1e3,ei=r=>I*a*r*1e3;
  S.plot($('#ofPlot'),{h:230,legend:true,x:{log:true,min:100,max:1e5,label:'odpor R₁ [Ω]'},y:{log:true,min:1e-5,max:1e4,label:'chyba výstupu [mV]'},
   series:[{fn:()=>eu,c:2,label:'od offsetu'},{fn:ei,n:60,c:1,label:'od klidového proudu'}],lines:[{x:R1,c:4,dash:'dot'}]});
  $('#ofOut').innerHTML=row(`od offsetu ${nv(eu,3,{w:7})} mV`,`od proudu ${nv(ei(R1),3,{w:7})} mV`);
  $('#ofOut2').innerHTML=row(`celkem nejvýš ${nv(eu+ei(R1),2,{w:7})} mV`,`převládá <b class="nv" style="min-width:6ch">${eu>=ei(R1)?'offset':'proud'}</b>`)};
 draw()}}

/* ===== 13b. Closed-loop gains 1, 10, 100 on the open-loop characteristic (single pole, A0 = 1e5) ===== */
{const c=$('#gbCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'t',label:'Tranzitní kmitočet f<sub>T</sub>',options:[[1e5,'100 kHz'],[1e6,'1 MHz'],[1e7,'10 MHz']],value:1e6},
  {id:'f',label:'Kmitočet signálu',options:[[1e2,'100 Hz'],[1e3,'1 kHz'],[1e4,'10 kHz'],[1e5,'100 kHz'],[1e6,'1 MHz']],value:1e5}],()=>draw());
 const A0=1e5;
 const draw=()=>{const fT=+v.t,f=+v.f,g=A=>x=>1/Math.hypot(1/A+1/A0,x/fT),o=x=>1/Math.hypot(1/A0,x/fT),db=h=>x=>20*Math.log10(h(x));
  S.plot($('#gbPlot'),{h:260,legend:true,x:{log:true,min:1,max:1e8,label:'kmitočet [Hz]'},y:{label:'zesílení [dB]',min:-20,max:110},
   series:[{fn:db(o),n:300,c:5,dash:'dash',label:'samotný OZ'},{fn:db(g(100)),n:300,c:2,label:'A = 100'},{fn:db(g(10)),n:300,c:3,label:'A = 10'},{fn:db(g(1)),n:300,c:1,label:'A = 1'}],lines:[{x:f,c:4,dash:'dot'}]});
  $('#gbOut').innerHTML='zesílení na kmitočtu signálu: '+row(...[1,10,100].map(A=>`A = ${A}: ${nv(g(A)(f),2,{w:6})}`));
  $('#gbOut2').innerHTML='šířka pásma: '+row(...[1,10,100].map(A=>`A = ${A}: ${nv(fT/A/1e3,0,{w:6})} kHz`))};
 draw()}}

/* ===== 13c. Slew-rate limiting of a sine (follower, steady state, slew limit only) ===== */
{const c=$('#srCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'s',label:'Rychlost přeběhu SR',options:[[0.5,'0,5 V/µs (741)'],[5,'5 V/µs'],[50,'50 V/µs']],value:0.5},
  {id:'u',label:'Amplituda výstupu U<sub>m</sub>',min:1,max:10,step:1,value:5,unit:'V',digits:2},
  {id:'f',label:'Kmitočet',min:5,max:100,step:5,value:30,unit:'kHz',digits:3}],()=>draw());
 const N=800;
 const draw=()=>{const T=1000/v.f,dt=T/N,w=2*Math.PI/N,st=+v.s*dt,a=[],b=[];let y=0,pk=0;
  for(let n=-10*N;n<=2*N;n++){const x=v.u*Math.sin(w*n);y+=Math.max(-st,Math.min(st,x-y));if(n>=0){pk=Math.max(pk,Math.abs(y));if(n%4===0){a.push([n*dt,x]);b.push([n*dt,y])}}}
  const need=2*Math.PI*v.f*v.u/1000,fm=+v.s/(2*Math.PI*v.u)*1000;
  S.plot($('#srPlot'),{h:240,legend:true,x:{label:'čas [µs]',min:0,max:2*T},y:{label:'výstup [V]',min:-12,max:12},
   series:[{data:a,c:5,dash:'dash',label:'ideální'},{data:b,c:1,label:'skutečný'}]});
  $('#srOut').innerHTML=row(`potřebná strmost = ${nv(need,2)} V/µs`,`f<sub>max</sub> = ${nv(fm,1,{w:6})} kHz`);
  $('#srOut2').innerHTML=row(`amplituda = ${nv(pk,2,{w:5})} V`,`signál <b class="nv" style="min-width:10ch">${need>+v.s?'zkreslený':'v pořádku'}</b>`)};
 draw()}}

/* ===== 12a. Feedback loop diagram, closed-loop gain and bandwidth (single pole at 10 kHz) ===== */
{const h=$('#zvBlk');if(h)S.blocks(h,{w:480,h:170,
 nodes:{i:{x:25,y:55,t:'io',label:'u₁'},s:{x:110,y:55,t:'sum'},A:{x:240,y:55,label:'A'},b:{x:370,y:55,t:'pt'},o:{x:455,y:55,t:'io',label:'u₂',side:'right'},B:{x:240,y:130,label:'β'}},
 edges:[['i','s',{sign:'+'}],['s','A'],['A','b'],['b','o'],['b','B',{via:[[370,130]]}],['B','s',{via:[[110,130]],sign:'+'}]]});
 const c=$('#zvCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'a',label:'Zesílení A',options:[[10,'10'],[100,'100'],[1000,'1 000'],[10000,'10 000']],value:1000},
  {id:'b',label:'Velikost |β|',options:[[0.001,'0,001'],[0.01,'0,01'],[0.02,'0,02'],[0.1,'0,1'],[1,'1']],value:0.02},
  {id:'d',label:'Změna A',min:-50,max:50,step:5,value:0,unit:'%',digits:2}],()=>draw());
 const FH=1e4;
 const draw=()=>{const A0=+v.a,A=A0*(1+v.d/100),b=+v.b,F=1+b*A,Ac=A/F,Ac0=A0/(1+b*A0),db=x=>20*Math.log10(x);
  S.plot($('#zvPlot'),{h:240,legend:true,x:{log:true,min:100,max:1e8,label:'kmitočet [Hz]'},y:{label:'zesílení [dB]',min:-20,max:90},
   series:[{fn:f=>db(A/Math.hypot(1,f/FH)),n:240,c:5,dash:'dash',label:'bez vazby'},{fn:f=>db(Ac/Math.hypot(1,f/FH/F)),n:240,c:1,label:'se zápornou vazbou'}]});
  $('#zvOut').innerHTML=row(`1 + |βA| = ${nv(F,2,{w:9})}`,`A′ = ${nv(Ac,2,{w:7})}`,`1/|β| = ${nv(1/b,0,{w:4})}`);
  $('#zvOut2').innerHTML=row(`f<sub>h</sub>′ = ${nv(FH*F/1000,0,{w:7})} kHz`,`změna A′ = ${nv((Ac/Ac0-1)*100,2,{sign:true,w:6})} %`)};
 draw()}}

/* ===== 12b. Transfer curve with feedback: u2 = 10·tanh(2·e), e = u1 + βu2; input scaled by the closed-loop gain ===== */
{const c=$('#znCtl');if(c){
 const v=S.ui.controls(c,[{id:'l',label:'Zesílení smyčky βA',min:-20,max:0.9,step:0.1,value:-5,digits:3}],()=>draw());
 const A=20,M=10;
 const draw=()=>{const l=v.l,b=l/A,Ac=A/(1-l),cur=b=>{const o=[],k=A/(1-b*A);for(let i=-400;i<=400;i++){const u2=M*Math.tanh(4*(i/400)),e=M/A*4*(i/400);o.push([k*(e-b*u2),u2])}return o};
  const e8=M/A*Math.atanh(0.8),x8=Ac*(e8-b*8);
  const ext=(d)=>[[-25,d[0][1]],...d,[25,d[d.length-1][1]]];
  S.plot($('#znPlot'),{h:240,legend:true,x:{label:'vstup krát zesílení [V]',min:-20,max:20},y:{label:'výstup [V]',min:-12,max:12},
   series:[{data:ext(cur(0)),c:5,dash:'dash',label:'bez vazby'},{data:ext(cur(b)),c:1,label:'s vazbou'}]});
  $('#znOut').innerHTML=row(`A′ = ${nv(Ac,2,{w:6})}`,`vazba <b class="nv" style="min-width:8ch">${l<-1e-9?'záporná':l>1e-9?'kladná':'žádná'}</b>`,`odchylka od přímky = ${nv((1-8/x8)*100,1,{w:4})} %`)};
 draw()}}

/* ===== 14a. Inverting / non-inverting amplifier: transfer characteristic with saturation ±13 V (ideal op-amp) ===== */
{const c=$('#ozCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'z',label:'Zapojení',options:[['i','invertující'],['n','neinvertující'],['s','sledovač']],value:'i'},
  {id:'r1',label:'R<sub>1</sub>',min:1,max:50,step:1,value:10,unit:'kΩ',digits:2,when:p=>p.z!=='s'},
  {id:'r2',label:'R<sub>2</sub>',min:0,max:100,step:1,value:47,unit:'kΩ',digits:3,when:p=>p.z!=='s'},
  {id:'u',label:'Vstup u<sub>1</sub>',min:-5,max:5,step:0.1,value:0.5,unit:'V',digits:2}],()=>draw());
 const US=13;
 const draw=()=>{const z=v.z,q=v.r2/v.r1,A=z==='i'?-q:z==='n'?1+q:1,f=u=>Math.max(-US,Math.min(US,A*u)),u2=f(v.u),sat=Math.abs(A*v.u)>US;
  const up=z==='i'?0:v.u,um=z==='i'?(v.u*v.r2+u2*v.r1)/(v.r1+v.r2):z==='n'?u2/(1+q):u2;
  S.plot($('#ozPlot'),{h:240,x:{label:'vstup [V]',min:-5,max:5},y:{label:'výstup [V]',min:-15,max:15},
   series:[{fn:f,n:400,c:1}],marks:[{x:v.u,y:u2,shape:'o',c:4}]});
  $('#ozOut').innerHTML=row(`A<sub>U</sub> = ${nv(A,2,{sign:true,w:7})}`,`u<sub>2</sub> = ${nv(u2,2,{sign:true,w:6})} V`,`r<sub>vst</sub> = <b class="nv" style="min-width:5ch">${z==='i'?S.num(v.r1,0)+' kΩ':'∞'}</b>`);
  $('#ozOut2').innerHTML=row(`u<sub>+</sub> = ${nv(up,2,{sign:true})} V`,`u<sub>−</sub> = ${nv(um,2,{sign:true})} V`,`výstup <b class="nv" style="min-width:10ch">${sat?'v saturaci':'lineární'}</b>`)};
 draw()}}

/* ===== 14b. Difference amplifier: common-mode voltage and a mismatch of R2 (ideal op-amp, no saturation) ===== */
{const c=$('#dzCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'a',label:'Zesílení R<sub>4</sub>/R<sub>3</sub>',options:[[1,'1'],[10,'10'],[100,'100']],value:10},
  {id:'d',label:'Odchylka R<sub>2</sub>',options:[[0,'0 %'],[0.1,'0,1 %'],[1,'1 %'],[5,'5 %']],value:1},
  {id:'ud',label:'Rozdíl U<sub>d</sub>',min:-50,max:50,step:5,value:50,unit:'mV',digits:2},
  {id:'us',label:'Souhlasné napětí U<sub>s</sub>',min:0,max:10,step:0.5,value:2.5,unit:'V',digits:2}],()=>draw());
 const draw=()=>{const A=+v.a,r=A*(1+v.d/100),ka=r/(1+r)*(1+A),ud=v.ud/1000,f=s=>ka*(s+ud/2)-A*(s-ud/2),id=A*ud,acm=ka-A,ad=(ka+A)/2,m=Math.max(0.1,A*0.05)*1.4;
  S.plot($('#dzPlot'),{h:230,legend:true,x:{label:'souhlasné napětí [V]',min:0,max:10},y:{label:'výstup [V]',min:-m,max:m},
   series:[{fn:()=>id,c:5,dash:'dash',label:'správný výstup'},{fn:f,c:1,label:'skutečný výstup'}],marks:[{x:v.us,y:f(v.us),shape:'o',c:4}]});
  $('#dzOut').innerHTML=row(`U<sub>2</sub> = ${nv(f(v.us),3,{sign:true})} V`,`správně ${nv(id,3,{sign:true})} V`,`chyba ${nv((f(v.us)-id)*1000,0,{sign:true,w:4})} mV`);
  $('#dzOut2').innerHTML=row(`souhlasné zesílení = ${nv(acm,4)}`,`CMRR = <b class="nv" style="min-width:5ch">${+v.d?S.num(20*Math.log10(ad/acm),0)+' dB':'∞'}</b>`)};
 draw()}}

/* ===== 14c. Ideal integrator (square input) and differentiator (triangle input), 1 V, steady state, saturation ±13 V ===== */
{const c=$('#inCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'z',label:'Zapojení',options:[['i','integrátor'],['d','derivátor']],value:'i'},
  {id:'t',label:'Součin RC',min:0.1,max:2,step:0.1,value:0.5,unit:'ms',digits:2},
  {id:'f',label:'Kmitočet',options:[[200,'200 Hz'],[500,'500 Hz'],[1000,'1 kHz'],[2000,'2 kHz']],value:1000}],()=>draw());
 const US=13;
 const draw=()=>{const f=+v.f,T=1000/f,k=4*f*v.t/1000,int=v.z==='i',a=int?1/k:k,am=Math.min(a,US),tri=[],sq=[];
  /* sq: +1 in the first half-period; tri falls there (inverted integral) */
  for(let n=0;n<4;n++){const s=n%2?-1:1,t=n*T/2;tri.push([t,s]);sq.push([t,s],[t+T/2,s])}tri.push([2*T,1]);
  const cl=d=>{const o=[];for(let i=0;i<=800;i++){const t=2*T*i/800,j=Math.min(d.length-2,Math.floor(t/(T/2)*(1-1e-12)));const [t0,y0]=d[j],[t1,y1]=d[j+1];o.push([t,Math.max(-US,Math.min(US,a*(y0+(y1-y0)*(t-t0)/(t1-t0))))])}return o};
  const m=Math.max(1,am)*1.25;
  S.plot($('#inPlot'),{h:240,legend:true,x:{label:'čas [ms]',min:0,max:2*T},y:{label:'napětí [V]',min:-m,max:m},
   /* differentiator: input falls -> inverted output is positive */
   series:[{data:int?sq:tri,c:5,dash:'dash',label:'vstup u₁'},{data:int?cl(tri):sq.map(([t,y])=>[t,y*am]),c:1,label:'výstup u₂'}]});
  $('#inOut').innerHTML=row(`amplituda výstupu = ${nv(am,2,{w:5})} V`,`výstup <b class="nv" style="min-width:10ch">${a>US?'v saturaci':'lineární'}</b>`)};
 draw()}}

/* ===== 15a. Rectifiers with op-amps: node waveforms (diode 0,7 V, saturation ±13 V, slew rate 0,5 V/us, second op-amp ideal) ===== */
{const c=$('#ouCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'z',label:'Zapojení',options:[['d','samotná dioda'],['j','jednocestný jednoduchý'],['v','jednocestný vylepšený'],['c','dvoucestný']],value:'j'},
  {id:'a',label:'Amplituda vstupu',min:0.1,max:6,step:0.1,value:2,unit:'V',digits:2},
  {id:'f',label:'Kmitočet',options:[[100,'100 Hz'],[1000,'1 kHz'],[10000,'10 kHz']],value:1000,when:p=>p.z!=='d'}],()=>draw());
 const UF=0.7,US=13,SR=0.5e6;
 const draw=()=>{const z=v.z,f=z==='d'?1000:+v.f,N=2000,dt=1/f/N,st=SR*dt,k=f>=1e4?1e6:1e3,d1=[],d2=[],dA=[];let w=0,mx=0,mo=0;
  const tg={j:u=>u>0?u+UF:-US,v:u=>u>0?-UF:UF-u,c:u=>u>0?u+UF:2*u-UF}[z];
  for(let i=-N;i<=2*N;i++){const u=v.a*Math.sin(2*Math.PI*i/N);let o;
   if(z==='d')o=Math.max(0,u-UF);
   else{const g=Math.max(-US,Math.min(US,tg(u)));w+=Math.max(-st,Math.min(st,g-w));
    if(z==='c'){const C=u<0?Math.max(2*u,Math.min(u,w+UF)):u;o=3*u-2*C}else o=Math.max(0,w-UF)}
   if(i<0)continue;
   mx=Math.max(mx,o);mo=Math.min(mo,w);
   if(i%5===0){const t=i*dt*k;d1.push([t,u]);d2.push([t,o]);dA.push([t,w])}}
  const hi=Math.max(1,v.a*1.2+(z==='d'?0:UF)),lo=z==='d'?-hi:Math.min(-hi,mo*1.1);
  S.plot($('#ouPlot'),{h:260,legend:true,x:{label:k===1e6?'čas [µs]':'čas [ms]',min:0,max:2*N*dt*k},y:{label:'napětí [V]',min:lo,max:hi},
   series:[{data:d1,c:5,dash:'dash',label:'vstup u₁'},...(z==='d'?[]:[{data:dA,c:3,thin:true,label:'výstup OZ₁'}]),{data:d2,c:1,label:'výstup u₂'}]});
  $('#ouOut').innerHTML=row(`špička výstupu = ${nv(mx,2)} V`,`výstup OZ₁ nejníž = <b class="nv" style="min-width:6ch">${z==='d'?'–':S.num(mo,2,{sign:true})}</b> V`)};
 draw()}}

/* ===== 15b. Comparator with hysteresis: noisy 4 V sine, thresholds ±13·R1/R2 ===== */
{const c=$('#koCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'r1',label:'R<sub>1</sub>',min:0,max:20,step:1,value:1,unit:'kΩ',digits:2},
  {id:'r2',label:'R<sub>2</sub>',min:100,max:200,step:10,value:130,unit:'kΩ',digits:3},
  {id:'n',label:'Amplituda šumu',min:0,max:1,step:0.1,value:0.6,unit:'V',digits:2}],()=>draw());
 const US=13;
 const draw=()=>{const h=US*v.r1/v.r2,N=2000,a=[],b=[];let s=-1,cnt=0;
  /* two periods of the input, the first one only settles the state; "noise" = fixed sum of sines, so the picture is repeatable */
  for(let i=-N;i<=N;i++){const x=i/N,u=4*Math.sin(2*Math.PI*x-0.6)+v.n*(Math.sin(2*Math.PI*61*x)+0.7*Math.sin(2*Math.PI*97*x+1)+0.5*Math.sin(2*Math.PI*151*x+2))/2.2,p=s;
   if(s<0&&u>h)s=1;else if(s>0&&u<-h)s=-1;
   if(i<0)continue;if(s!==p&&i>0){cnt++;b.push([x*10,p*US])}
   a.push([x*10,u]);b.push([x*10,s*US])}
  S.plot($('#koPlot'),{h:260,legend:true,x:{label:'čas [s]',min:0,max:10},y:{label:'napětí [V]',min:-15,max:15},
   series:[{data:a,c:5,thin:true,label:'vstup u₁'},{data:b,c:1,label:'výstup u₂'}],lines:[{y:h,c:4},{y:-h,c:4}]});
  $('#koOut').innerHTML=row(`prahy = ±${nv(h,2)} V`,`hystereze = ${nv(2*h,2)} V`,`přepnutí za periodu = ${nv(cnt,0,{w:2})}`)};
 draw()}}

/* ===== 17. Oscillators: loop diagram, phase slopes, tunnel diode, crystal impedance ===== */
{const h=$('#oscBlk');if(h){S.blocks(h,{w:400,h:170,alt:'Smyčka oscilátoru: zesilovač A a zpětnovazební obvod beta bez vstupního signálu',
 nodes:{A:{x:180,y:55,label:'A'},b:{x:310,y:55,t:'pt'},o:{x:385,y:55,t:'io',label:'u₂',side:'right'},B:{x:180,y:130,label:'β'}},
 edges:[['A','b'],['b','o'],['b','B',{via:[[310,130]]}],['B','A',{via:[[60,130],[60,55]]}]]});
 const ph=Q=>x=>-Math.atan(Q*(x-1/x))*180/Math.PI;
 S.plot($('#oscPhase'),{h:230,legend:true,x:{label:'f/f₀ [–]',min:0.5,max:1.5},y:{label:'fáze [°]',min:-90,max:90,step:45},
  series:[{fn:ph(1/3),c:1,label:'Wienův článek'},{fn:ph(10),n:400,c:2,label:'LC, Q = 10'},{fn:ph(100),n:800,c:3,label:'LC, Q = 100'}]});
 const i=u=>5*u/0.07*Math.exp(1-u/0.07)+2e-5*Math.exp(u/0.035);
 S.plot($('#oscN'),{h:220,x:{label:'napětí [V]',min:0,max:0.45},y:{label:'proud [mA]',min:0,max:8},
  series:[{fn:i,n:300,c:1}],areas:[{x0:0.07,x1:0.32,y0:0,y1:8,c:4}],marks:[{x:0.15,y:i(0.15),shape:'o',c:4}],notes:[{x:0.195,y:6.8,text:'záporný odpor',anchor:'middle'}]});
 const L=0.1,C=15e-15,Rs=100,C0=5e-12,fs=1/(2*Math.PI*Math.sqrt(L*C)),
  Z=d=>{const w=2*Math.PI*(fs+d*1e3),X=w*L-1/(w*C),b=w*C0;return Math.hypot(Rs,X)/Math.hypot(1-b*X,b*Rs)};
 S.plot($('#oscX'),{h:240,x:{label:'odchylka od sériové rezonance [kHz]',min:-10,max:15},y:{label:'|Z| [Ω]',log:true,min:10,max:1e7},
  series:[{fn:Z,n:1500,c:1}],lines:[{x:0,c:4,label:'sériová'},{x:fs*(Math.sqrt(1+C/C0)-1)/1e3,c:2,label:'paralelní'}]})}}

/* ===== 17a. Wien network: gain and phase ===== */
{const c=$('#wcCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'r',label:'R',min:1,max:100,step:1,value:10,unit:'kΩ',digits:3},
  {id:'c',label:'C',options:[[1,'1 nF'],[4.7,'4,7 nF'],[16,'16 nF'],[47,'47 nF'],[100,'100 nF']],value:16},
  {id:'x',label:'Zkoušený kmitočet f/f<sub>0</sub>',min:0.1,max:10,step:0.1,value:1,digits:3}],()=>draw());
 const g=x=>1/Math.hypot(3,x-1/x),p=x=>-Math.atan((x-1/x)/3)*180/Math.PI;
 const draw=()=>{const f0=1/(2*Math.PI*v.r*1e3*v.c*1e-9),f=f0*v.x,x={label:'kmitočet [Hz]',log:true,min:1,max:1e6};
  S.plot($('#wcMag'),{h:180,x,y:{label:'přenos |β| [–]',min:0,max:0.4},series:[{fn:q=>g(q/f0),n:300,c:1}],lines:[{x:f0,c:5}],marks:[{x:f,y:g(v.x),shape:'o',c:4}]});
  S.plot($('#wcPha'),{h:180,x,y:{label:'fáze [°]',min:-90,max:90,step:45},series:[{fn:q=>p(q/f0),n:300,c:2}],lines:[{x:f0,c:5}],marks:[{x:f,y:p(v.x),shape:'o',c:4}]});
  $('#wcOut').innerHTML=row(`f<sub>0</sub> = ${nv(f0/1e3,3,{w:7})} kHz`,`f = ${nv(f/1e3,3,{w:8})} kHz`);
  $('#wcOut2').innerHTML=row(`|β| = ${nv(g(v.x),3)}`,`fáze = ${nv(p(v.x),1,{sign:true,w:5})}°`,`zesílení pro |βA| = 1: ${nv(1/g(v.x),2,{w:5})}`)};
 draw()}}

/* ===== 17b. Start-up of the Wien oscillator: R = 10 kOhm, C = 16 nF, RF1 = RF2, diodes 0.6 V, saturation ±13 V ===== */
{const c=$('#woCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'a',label:'Zesílení A pro malý signál',min:2.8,max:4,step:0.05,value:3.3,digits:3},
  {id:'s',label:'Stabilizace',options:[['n','žádná'],['d','diody']],value:'d'}],()=>draw());
 const T=0.16,UF=0.6,US=13,DT=2e-3,END=30;/* ms */
 const draw=()=>{const h=(v.a-1)/2,e=v.a-3,
  out=u=>{const d=u*h,o=u+d+(v.s==='d'?Math.max(-UF,Math.min(UF,d)):d);return Math.max(-US,Math.min(US,o))},
  /* s, p = voltages of the series and the parallel capacitor */
  fs=(s,p)=>(out(p)-s-p)/T,fp=(s,p)=>(out(p)-s-2*p)/T,a=[];
  let s=0,p=0.1,end=0;const n=Math.round(END/DT);
  for(let i=0;i<=n;i++){const t=i*DT,o=out(p);if(i%10===0)a.push([t,o]);if(t>END-3)end=Math.max(end,Math.abs(o));
   const s2=s+DT/2*fs(s,p),p2=p+DT/2*fp(s,p);s+=DT*fs(s2,p2);p+=DT*fp(s2,p2)}
  const ax=m=>m>5?15:m>1?5:1,top=ax(Math.max(...a.map(q=>Math.abs(q[1])))),b=ax(end);
  S.plot($('#woAll'),{h:200,x:{label:'čas [ms]',min:0,max:END},y:{label:'výstup [V]',min:-top,max:top},series:[{data:a,c:1,thin:true}]});
  S.plot($('#woEnd'),{h:180,x:{label:'čas [ms]',min:END-3,max:END},y:{label:'výstup [V]',min:-b,max:b},series:[{data:a.filter(q=>q[0]>=END-3),c:1}]});
  const st=e<-1e-6?'zanikají':e<1e-6?'beze změny':end>=US-0.01?'ořezané':v.s==='d'?'ustálené':'rostou';
  $('#woOut').innerHTML=row(`|βA| na začátku = ${nv(v.a/3,2)}`,`amplituda na konci = ${nv(end,2,{w:5})} V`,`kmity <b class="nv" style="min-width:11ch">${st}</b>`)};
 draw()}}

/* ===== 18a. Square/triangle generator with two op-amps: saturation ±13 V, R2 = 20 kOhm ===== */
{const c=$('#gvCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'r',label:'R',min:10,max:50,step:1,value:20,unit:'kΩ',digits:2},
  {id:'c',label:'C',options:[[10,'10 nF'],[22,'22 nF']],value:22},
  {id:'r1',label:'R<sub>1</sub>',min:5,max:19,step:1,value:10,unit:'kΩ',digits:2}],()=>draw());
 const US=13,END=5;
 const draw=()=>{const k=v.r1/20,A=US*k,T=4*v.r*v.c*1e-3*k,tr=[[0,0]],sq=[[0,-US]];/* T in ms; starts at zero, rising */
  for(let t=T/4,s=1;t<=END+T;t+=T/2,s=-s){tr.push([t,s*A]);sq.push([t,-s*US],[t,s*US])}
  S.plot($('#gvPlot'),{h:260,legend:true,x:{label:'čas [ms]',min:0,max:END},y:{label:'napětí [V]',min:-15,max:15},
   series:[{data:sq,c:5,thin:true,label:'obdélník u₂'},{data:tr,c:1,label:'trojúhelník u₁'}],lines:[{y:A,c:4},{y:-A,c:4}]});
  $('#gvOut').innerHTML=row(`prahy = ±${nv(A,2,{w:5})} V`,`f = ${nv(1/T,2,{w:5})} kHz`);
  $('#gvOut2').innerHTML=row(`perioda = ${nv(T,2)} ms`,`strmost = ${nv(4*A/T,1,{w:5})} V/ms`)};
 draw()}}

/* ===== 18b. Output of the three kinds of flip-flops ===== */
{const D=(id,out,trg)=>{const h=$(id);if(h)S.plot(h,{h:150,x:{label:'čas',min:0,max:10,ticks:[]},y:{label:'výstup',min:-0.2,max:1.4,ticks:[0,1]},
  series:[...(trg?[{data:trg.map(p=>[p[0],p[1]/2]),c:4,dash:'dot'}]:[]),{data:out,c:1}]})},
 P=(...e)=>{const r=[[0,0]];let y=0;for(const t of e){r.push([t,y]);y=1-y;r.push([t,y])}r.push([10,y]);return r};
 D('#kaPlot',P(1,3,4.5,6.5,8));D('#kmPlot',P(2,6),P(2,2.4));D('#kbPlot',P(2,7),P(2,2.4,7,7.4))}

/* ===== 18c. Timer 555, astable circuit, step by step (U_CC = 12 V) ===== */
{const c=$('#nfCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'k',label:'Krok',min:1,max:8,step:1,value:1,digits:1},
  {id:'r1',label:'R<sub>1</sub>',min:1,max:100,step:1,value:10,unit:'kΩ',digits:3},
  {id:'r2',label:'R<sub>2</sub>',min:1,max:100,step:1,value:33,unit:'kΩ',digits:3},
  {id:'c',label:'C',options:[[1,'1 nF'],[10,'10 nF'],[100,'100 nF']],value:10}],()=>draw());
 const U=12,tag=(t,w)=>`<b class="nv" style="min-width:${w}ch">${t}</b>`,TXT=[
  'Zapnutí: kondenzátor je prázdný, napětí je pod 1/3 napájení. K₂ dává povel S, výstup je nahoře a vybíjecí tranzistor je zavřený.',
  'Nabíjení přes R₁ + R₂. Napětí je mezi prahy, žádný komparátor nedává povel a klopný obvod drží stav.',
  'Napětí dosáhlo 2/3 napájení. K₁ dává povel R, výstup spadne dolů a tranzistor se otevře.',
  'Vybíjení přes R₂ do vývodu 7. Napětí je mezi prahy, klopný obvod drží výstup dole.',
  'Napětí kleslo na 1/3 napájení. K₂ dává povel S, výstup skočí nahoru a tranzistor se zavře.',
  'Další nabíjení, tentokrát už od 1/3. Trvá proto kratší dobu než první po zapnutí.',
  'Znovu 2/3 napájení: povel R, výstup dolů. Od této chvíle se děj pravidelně opakuje.',
  'Vybíjení přes R₂. Jedna perioda je od jednoho dosažení 2/3 k dalšímu.'];
 const draw=()=>{const a=(v.r1+v.r2)*v.c*1e-3,b=v.r2*v.c*1e-3,l2=Math.LN2,t1=a*l2,t2=b*l2,t0=a*Math.log(3),/* ms */
  end=t0+2*(t1+t2)+t2,uc=t=>{if(t<t0)return U*(1-Math.exp(-t/a));t=(t-t0)%(t1+t2);return t<t2?U*2/3*Math.exp(-t/b):U-U*2/3*Math.exp(-(t-t2)/a)},
  o=[[0,U],[t0,U],[t0,0]];
  for(let t=t0;t<end;t+=t1+t2)o.push([t,U],[t,0],[t+t2,0],[t+t2,U]);
  const tk=[0,(t0+a*Math.log(1.5))/2,t0,t0+t2/2,t0+t2,t0+t2+t1/2,t0+t2+t1,t0+1.5*t2+t1][v.k-1],d=[];
  for(let i=0;i<=800;i++)d.push([end*i/800,uc(end*i/800)]);
  const s=v.k===1||v.k===5,r=v.k===3||v.k===7,h=[1,2,5,6].includes(v.k),y=v.k===1?0:r?U*2/3:v.k===5?U/3:uc(tk);
  S.plot($('#nfPlot'),{h:250,legend:true,x:{label:'čas [ms]',min:0,max:end},y:{label:'napětí [V]',min:0,max:14},
   series:[{data:o,c:5,thin:true,label:'výstup OUT'},{data:d,c:1,label:'napětí kondenzátoru'}],lines:[{y:U/3,c:4,label:'1/3'},{y:U*2/3,c:4,label:'2/3'}],marks:[{x:tk,y,shape:'o',c:2}]});
  $('#nfOut').innerHTML=row(`R = ${tag(+r,2)}`,`S = ${tag(+s,2)}`,`OUT ${tag(h?'nahoře':'dole',7)}`,`tranzistor ${tag(h?'zavřený':'otevřený',9)}`);
  $('#nfOut2').innerHTML=row(`f = ${nv(1/(t1+t2),3,{w:7})} kHz`,`střída = ${nv(100*t1/(t1+t2),1)} %`);
  $('#nfTxt').textContent=TXT[v.k-1]};
 draw()}}

/* ===== 19a. Filter types: ideal (solid) and real (dashed) ===== */
{const lp=x=>1/Math.sqrt(1+x**8),D=(id,ideal,real,ticks)=>{const h=$(id);if(h)S.plot(h,{h:150,tip:false,x:{label:'kmitočet',min:0,max:10,ticks},y:{label:'přenos',min:0,max:1.2,ticks:[0,1]},
  series:[{data:ideal,c:1},{fn:real,c:2,dash:'dash'}]})};
 D('#ftDP',[[0,1],[5,1],[5,0],[10,0]],x=>lp(x/5),[]);
 D('#ftHP',[[0,0],[5,0],[5,1],[10,1]],x=>x?lp(5/x):0,[]);
 D('#ftPP',[[0,0],[3.5,0],[3.5,1],[6.5,1],[6.5,0],[10,0]],x=>lp(Math.abs(x-5)/1.5),[]);
 D('#ftPZ',[[0,1],[3.5,1],[3.5,0],[6.5,0],[6.5,1],[10,1]],x=>x===5?0:lp(1.5/Math.abs(x-5)),[])}

/* ===== 19b. Low-pass approximations against the tolerance field =====
   att(kind,n,ap,as) returns attenuation in dB as a function of w = f/F_M; every kind has exactly ap at w = 1,
   the kinds with transmission zeros have the stopband ripple as. */
{const c=$('#flCtl');if(c){
 const ch=(n,x)=>x<=1?Math.cos(n*Math.acos(x)):Math.cosh(n*Math.acosh(x)),dB=x=>10*Math.log10(1+x),
 agm=(a,b)=>{for(let i=0;i<30;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];return a},
 sum=f=>{let s=0;for(let i=0;i<12;i++)s+=f(i);return s};
 const att=(kind,n,ap,as)=>{const e2=10**(ap/10)-1,L2=(10**(as/10)-1)/e2;
  if(kind==='bu')return w=>dB(e2*w**(2*n));
  if(kind==='ch')return w=>dB(e2*ch(n,w)**2);
  if(kind==='ic'){const x=Math.cosh(Math.acosh(Math.sqrt(L2))/n);return w=>w<=0?0:dB(e2*L2/ch(n,x/w)**2)}
  if(kind==='be'){const a=[1];for(let k=n-1;k>=0;k--)a[n-k]=a[n-k-1]*(2*n-k)*(k+1)/(2*(n-k));/* from the highest power */
   const g=w=>{let re=0,im=0;for(const q of a)[re,im]=[-im*w+q,re*w];return 20*Math.log10(Math.hypot(re,im)/a[n])};
   let lo=0,hi=1;while(g(hi)<ap)hi*=2;for(let i=0;i<60;i++){const m=(lo+hi)/2;g(m)<ap?lo=m:hi=m}
   return w=>g(w*hi)}
  /* Cauer: degree equation solved through the nome, zeros from theta functions */
  const k1=1/Math.sqrt(L2),q=Math.exp(-Math.PI*agm(1,Math.sqrt(1-k1*k1))/agm(1,k1)/n),
   t2=2*sum(i=>q**((i+.5)**2)),t3=1+2*sum(i=>q**((i+1)**2)),k=(t2/t3)**2,
   sn=z=>t3/t2*2*sum(i=>(-1)**i*q**((i+.5)**2)*Math.sin((2*i+1)*z))/(1+2*sum(i=>(-1)**(i+1)*q**((i+1)**2)*Math.cos(2*(i+1)*z))),
   z2=Array.from({length:n>>1},(_,i)=>sn(n%2?Math.PI*(i+1)/n:Math.PI*(2*i+1)/(2*n))**2),
   R=w=>z2.reduce((s,z)=>s*(w*w-z)/(1-k*k*z*w*w),n%2?w:1),r1=R(1);
  return w=>dB(e2*(R(w)/r1)**2)};
 const v=S.ui.controls(c,[
  {id:'k',label:'Aproximace',options:[['be','Besselova'],['bu','Butterworthova'],['ch','Čebyševova'],['ic','inverzní Čebyševova'],['ca','Cauerova']],value:'bu'},
  {id:'n',label:'Řád n',min:1,max:10,step:1,value:3,digits:2},
  {id:'ap',label:'Dovolené zvlnění',options:[[0.5,'0,5 dB'],[1,'1 dB'],[3,'3 dB']],value:3},
  {id:'as',label:'Potlačení',min:20,max:80,step:5,value:50,unit:'dB',digits:2},
  {id:'r',label:'F<sub>P</sub>/F<sub>M</sub>',min:1.2,max:5,step:0.1,value:3,digits:2}],()=>draw());
 const tag=(t,w)=>`<b class="nv" style="min-width:${w}ch">${t}</b>`;
 const draw=()=>{const ap=+v.ap,as=v.as,ok=n=>att(v.k,n,ap,as)(v.r)>=as-1e-6,A=att(v.k,v.n,ap,as);
  let m=1;while(m<=20&&!ok(m))m++;
  const line=(a,b,n,f)=>Array.from({length:n+1},(_,i)=>{const x=f(a+(b-a)*i/n);return [x,-Math.min(A(x),150)]});
  S.plot($('#flPlot'),{h:300,x:{label:'kmitočet / mezní kmitočet',log:true,min:0.1,max:10},y:{label:'přenos [dB]',min:-100,max:5,step:20},
   series:[{data:line(-1,1,900,x=>10**x),c:1}],areas:[{x1:1,y1:-ap,c:4},{x0:v.r,y0:-as,c:4}],marks:[{x:v.r,y:-Math.min(A(v.r),99),shape:'o',c:2}]});
  S.plot($('#flDet'),{h:300,x:{label:'kmitočet / mezní kmitočet',min:0,max:1.2},y:{label:'přenos [dB]',min:-2*ap,max:ap/4},
   series:[{data:line(0,1.2,500,x=>x),c:1}],areas:[{x1:1,y1:-ap,c:4}]});
  $('#flOut').innerHTML=row(`přenos na F<sub>P</sub> = ${nv(-Math.min(A(v.r),150),1,{w:6})} dB`,`dovoleno ${nv(-as,0)} dB`,`toleranční pole ${tag(ok(v.n)?'splněno':'nesplněno',9)}`);
  $('#flOut2').innerHTML=row(`nejmenší řád: ${tag(m>20?'nad 20':m,6)}`)};
 draw()}}

/* ===== 19c. Butterworth low-pass, orders 1–4; 19d. fourth order as a cascade of two blocks ===== */
{const h=$('#frPlot'),g=$('#fkPlot');
 if(h)S.plot(h,{h:300,legend:true,x:{label:'kmitočet / mezní kmitočet',log:true,min:0.1,max:100},y:{label:'přenos [dB]',min:-80,max:5,step:20},
  series:[1,2,3,4].map(n=>({fn:w=>-10*Math.log10(1+w**(2*n)),c:n,label:`n = ${n}: ${20*n} dB/dek`}))});
 const b=Q=>w=>-10*Math.log10((1-w*w)**2+(w/Q)**2),b1=b(0.5412),b2=b(1.3066);
 if(g)S.plot(g,{h:260,legend:true,x:{label:'kmitočet / mezní kmitočet',log:true,min:0.1,max:10},y:{label:'přenos [dB]',min:-40,max:10,step:10},
  series:[{fn:b1,c:2,dash:'dash',label:'blok Q = 0,54'},{fn:b2,c:4,dash:'dash',label:'blok Q = 1,31'},{fn:w=>b1(w)+b2(w),c:1,label:'kaskáda 4. řádu'}]})}

/* ===== 20a. Photodiode characteristic: sketch with the three modes (not to scale) ===== */
{const h=$('#fvPlot'),i=(u,f)=>Math.exp((u-1.6)*3)-Math.exp(-(u+8.6)*3)-f;
 if(h)S.plot(h,{h:300,legend:true,tip:false,x:{label:'napětí U',min:-10,max:3,ticks:[]},y:{label:'proud I',min:-7,max:5,ticks:[]},
  series:[{fn:u=>i(u,0.15),c:5,label:'bez záření'},{fn:u=>i(u,1.8),c:1,dash:'dash',label:'menší ozáření'},{fn:u=>i(u,3.5),c:1,label:'větší ozáření'}],
  lines:[{x:0},{y:0}],areas:[{x0:-10,x1:-7.6,y1:0,c:2},{x0:-7.6,x1:0,y1:0,c:3},{x0:0,x1:1.95,y0:-3.5,y1:0,c:4}],
  notes:[{x:-8.8,y:0.7,text:'lavinový',anchor:'middle'},{x:-3.8,y:0.7,text:'odporový',anchor:'middle'},{x:1.2,y:-4.4,text:'hradlový',anchor:'middle'},{x:-3.8,y:-6,text:'III. kvadrant',anchor:'middle'},{x:1.2,y:-6,text:'IV. kvadrant',anchor:'middle'}]})}

/* ===== 20b. Photodiode working point: 70 µA at 1000 lx, I0 = 2 nA, nUT = 33.6 mV, bias 0 or 5 V ===== */
{const c=$('#fdCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'m',label:'Režim',options:[['o','odporový, předpětí 5 V'],['h','hradlový, bez zdroje']],value:'o'},
  {id:'e',label:'Osvětlení',min:0,max:2000,step:100,value:1000,unit:'lx',digits:4},
  {id:'r',label:'Odpor',options:[[1,'1 kΩ'],[2.2,'2,2 kΩ'],[4.7,'4,7 kΩ'],[10,'10 kΩ'],[22,'22 kΩ'],[47,'47 kΩ'],[100,'100 kΩ']],value:10}],()=>draw());
 const draw=()=>{const UB=v.m==='o'?5:0,R=+v.r,f=0.07*v.e,i=u=>2e-3*(Math.exp(Math.min(u/0.0336,60))-1)-f,/* µA */
  ln=u=>-(u+UB)/R*1000;
  let a=-UB-0.01,b=0.6;for(let k=0;k<60;k++){const m=(a+b)/2;i(m)>ln(m)?b=m:a=m}
  const u=(a+b)/2,I=ln(u),x0=v.m==='o'?-6:-0.2,x1=v.m==='o'?1:0.5;
  S.plot($('#fdPlot'),{h:270,legend:true,x:{label:'napětí diody [V]',min:x0,max:x1},y:{label:'proud diody [µA]',min:-160,max:40},
   series:[{fn:w=>i(w),n:800,c:1,label:'fotodioda'},{fn:ln,c:4,dash:'dash',label:'zatěžovací přímka'}],lines:[{x:0},{y:0}],marks:[{x:u,y:I,shape:'o',c:2}]});
  $('#fdOut').innerHTML=row(`napětí diody = ${nv(u,2,{sign:true})} V`,`proud = ${nv(I,1,{sign:true,w:6})} µA`);
  $('#fdOut2').innerHTML=row(`napětí na odporu = ${nv(u+UB,2)} V`,`dodaný výkon = ${nv(Math.max(0,-u*I),1,{w:4})} µW`)};
 draw()}}

/* ===== 20c. Band gap to wavelength ===== */
{const c=$('#lbCtl');if(c){
 const v=S.ui.controls(c,[{id:'g',label:'Šířka zakázaného pásu E<sub>g</sub>',min:0.6,max:4,step:0.01,value:1.9,unit:'eV',digits:3}],()=>draw());
 const B=[[380,'ultrafialová'],[430,'fialová'],[490,'modrá'],[570,'zelená'],[600,'žlutá'],[630,'oranžová'],[780,'červená'],[1e9,'infračervená']],
 M=[[0.66,'Ge'],[1.12,'Si'],[1.42,'GaAs'],[2.26,'GaP'],[3.4,'GaN']];
 const draw=()=>{const l=1240/v.g;
  S.plot($('#lbPlot'),{h:270,x:{label:'šířka zakázaného pásu [eV]',min:0.5,max:4},y:{label:'vlnová délka [nm]',min:0,max:2000,step:400},
   series:[{fn:g=>1240/g,c:1}],areas:[{y0:380,y1:780,c:3}],marks:[...M.map(([g])=>({x:g,y:1240/g,shape:'dot',c:5})),{x:v.g,y:l,shape:'o',c:2}],
   notes:M.map(([g,t])=>({x:g,y:1240/g,text:t,dx:8,dy:-8}))});
  $('#lbOut').innerHTML=row(`λ = ${nv(l,0,{w:4})} nm`,`oblast: <b class="nv" style="min-width:12ch">${B.find(b=>l<b[0])[1]}</b>`)};
 draw()}}

/* ===== 21a. Characteristics of thyristor, triac, diac, varistor, thermistors (sketches, not to scale) ===== */
{const seq=(a,b,n,f)=>Array.from({length:n+1},(_,i)=>{const u=a+(b-a)*i/n;return [u,f(u)]}),neg=d=>d.map(([x,y])=>[-x,-y]),
 block=U=>seq(0,U,60,u=>0.35*(1-Math.exp(-u*2))+0.5*Math.exp((u-U)*4)),on=[[0.8,0],[0.85,0.9],[1,1.6],[1.8,9]],fall=U=>[[U,0.85],[0.85,0.9]],
 P=(id,series,notes,x,y,h=280)=>{const e=$(id);if(e)S.plot(e,{h,legend:series.some(s=>s.label),tip:false,x:{label:'napětí U',min:x[0],max:x[1],ticks:[]},y:{label:'proud I',min:y[0],max:y[1],ticks:[]},series,lines:[{x:0},{y:0}],notes})};
 const rev=seq(0,-9,120,u=>-0.35*(1-Math.exp(u*2))-Math.exp(-(u+8.3)*4));
 P('#tyPlot',[{data:on.slice(1),c:1,label:'sepnutý'},{data:block(8),c:5,label:'blokovací, bez proudu hradla'},{data:block(5),c:4,label:'blokovací, s proudem hradla'},
  {data:fall(8),c:5,dash:'dot'},{data:fall(5),c:4,dash:'dot'},{data:rev,c:2,label:'závěrný'}],
  [{x:2.1,y:8,text:'sepnutý stav'},{x:5,y:1.9,text:'sepnutí',anchor:'middle'},{x:-8.1,y:1,text:'U_{BR}',anchor:'middle'},{x:-0.4,y:1,text:'I_H',anchor:'end'}],[-10,10],[-5,10]);
 P('#trPlot',[{data:on.slice(1),c:1},{data:neg(on.slice(1)),c:1},{data:block(7),c:5},{data:neg(block(7)),c:5},{data:fall(7),c:5,dash:'dot'},{data:neg(fall(7)),c:5,dash:'dot'}],
  [{x:2.2,y:7,text:'sepnutý'},{x:-2.2,y:-7.6,text:'sepnutý',anchor:'end'},{x:6,y:2,text:'blokovací',anchor:'middle'},{x:-6,y:-2.8,text:'blokovací',anchor:'middle'}],[-9,9],[-10,10],240);
 const dk=[...seq(0,6,40,u=>0.2+0.4*Math.exp((u-6)*4)-0.2*Math.exp(-u*3)),[5.6,1.4],[5,2.6],[4.5,4],[4.3,5.5],[4.3,9]];
 P('#dkPlot',[{data:dk,c:1},{data:neg(dk),c:1}],[{x:7.4,y:1.2,text:'U_{BO}',anchor:'middle'},{x:-7.4,y:-2,text:'−U_{BO}',anchor:'middle'}],[-9,9],[-10,10],240);
 const vr=seq(-8,8,400,u=>Math.sign(u)*(Math.abs(u)/6)**9);
 P('#vrPlot',[{data:vr,c:1}],[{x:6,y:-1.6,text:'U_N',anchor:'middle'},{x:-6,y:1,text:'−U_N',anchor:'middle'}],[-9,9],[-10,10],260);
 const h=$('#ntcPlot');if(h)S.plot(h,{h:300,legend:true,x:{label:'teplota [°C]',min:-20,max:180},y:{label:'odpor [Ω]',log:true,min:10,max:1e6},
  series:[{fn:t=>1e4*Math.exp(3950*(1/(t+273.15)-1/298.15)),c:1,label:'NTC'},
   {fn:t=>10**(2+3.2/(1+Math.exp(-(t-132)/6))),c:2,label:'PTC'}],lines:[{x:120,c:4,label:'T_C'}]})}

/* ===== 21b. Phase control of a resistive load: 230 V, 1000 W ===== */
{const c=$('#frCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'s',label:'Spínač',options:[[2,'triak, obě půlvlny'],[1,'tyristor, jedna půlvlna']],value:2},
  {id:'a',label:'Úhel otevření α',min:0,max:180,step:5,value:60,unit:'°',digits:3}],()=>draw());
 const draw=()=>{const a=v.a*Math.PI/180,k=(1-a/Math.PI+Math.sin(2*a)/(2*Math.PI))*v.s/2,Um=230*Math.SQRT2,d=[],
  t0=v.a/18;/* ms after the zero crossing */
  for(let i=0;i<4;i++){const z=i*10,on=v.s>1||i%2===0;d.push([z,0]);if(!on)continue;d.push([z+t0,0]);
   for(let j=0;j<=60;j++){const t=t0+(10-t0)*j/60;d.push([z+t,Um*Math.sin(Math.PI*(z+t)/10)])}}
  d.push([40,0]);
  S.plot($('#faPlot'),{h:260,legend:true,x:{label:'čas [ms]',min:0,max:40},y:{label:'napětí [V]',min:-400,max:400,step:200},
   series:[{fn:t=>Um*Math.sin(Math.PI*t/10),c:5,dash:'dot',label:'síť'},{data:d,c:1,area:true,label:'na zátěži'}]});
  $('#frOut').innerHTML=row(`výkon = ${nv(1000*k,0,{w:4})} W`,`U<sub>ef</sub> = ${nv(230*Math.sqrt(Math.max(0,k)),0,{w:3})} V`)};
 draw()}}

/* ===== 21c. NTC thermistor 10 kOhm at 25 °C ===== */
{const c=$('#ntCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'t',label:'Teplota',min:-40,max:125,step:1,value:60,unit:'°C',digits:3},
  {id:'b',label:'Konstanta B',options:[[3435,'3435 K'],[3950,'3950 K'],[4300,'4300 K']],value:3950}],()=>draw());
 const draw=()=>{const R=t=>10*Math.exp(v.b*(1/(t+273.15)-1/298.15)),r=R(v.t);
  S.plot($('#ntPlot'),{h:250,x:{label:'teplota [°C]',min:-40,max:125},y:{label:'odpor [kΩ]',log:true,min:0.1,max:1000},series:[{fn:R,c:1}],marks:[{x:v.t,y:r,shape:'o',c:2}]});
  $('#ntOut').innerHTML=row(`R = ${nv(r,2,{w:6})} kΩ`,`citlivost = ${nv(-100*v.b/(v.t+273.15)**2,1)} %/°C`)};
 draw()}}

/* ===== 22. Shared ground trace: 35 um copper, 10 mV signal, 1 uA input current ===== */
{const c=$('#zmCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'l',label:'Délka spoje',min:10,max:200,step:10,value:60,unit:'mm',digits:3},
  {id:'w',label:'Šířka spoje',options:[[0.2,'0,2 mm'],[0.3,'0,3 mm'],[0.5,'0,5 mm'],[1,'1 mm'],[3,'3 mm']],value:0.3},
  {id:'i',label:'Proud zátěže I<sub>z</sub>',min:0,max:500,step:10,value:20,unit:'mA',digits:3}],()=>draw());
 const draw=()=>{const R=0.0175*v.l/1000/(v.w*0.035),u=R*v.i;/* Ω · mA = mV */
  S.plot($('#zmPlot'),{h:240,legend:true,x:{label:'proud zátěže [mA]',min:0,max:500},y:{label:'rušivé napětí [mV]',min:0,max:Math.max(20,R*500)},
   series:[{fn:i=>R*i,c:1,label:'společná zem'},{fn:()=>R*1e-3,c:2,label:'oddělená zem'},{fn:()=>10,c:5,dash:'dash',label:'signál 10 mV'}],marks:[{x:v.i,y:u,shape:'o',c:4}]});
  $('#zmOut').innerHTML=row(`R<sub>v</sub> = ${nv(R*1000,0,{w:3})} mΩ`,`společná zem: ${nv(u,1,{w:5})} mV`,`chyba ${nv(u*10,0,{w:4})} % signálu`);
  $('#zmOut2').innerHTML=row(`oddělená zem: ${nv(R,3)} µV`)};
 draw()}}

/* ===== 16a. Feedback regulator with T1 (PNP) and T2 (exercise 11, VP conventions) ===== */
{const c=$('#stCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'u1',label:'Vstupní napětí U<sub>1</sub>',min:18,max:30,step:1,value:18,unit:'V',digits:2},
  {id:'u2',label:'Výstupní napětí U<sub>2</sub>',min:8,max:15,step:1,value:12,unit:'V',digits:2},
  {id:'z',label:'Zenerova dioda',options:[['3.3','3,3 V'],['5.1','5,1 V'],['6.8','6,8 V']],value:'5.1'},
  {id:'i',label:'Odběr I<sub>2</sub>',min:0.1,max:2,step:0.1,value:1,unit:'A',digits:2},
  {id:'b',label:'β<sub>1</sub>',options:[['20','20'],['50','50'],['100','100'],['1000','1000 (Darlington)']],value:'50'}],()=>draw());
 const IZ=0.01;
 const draw=()=>{const UZ=+v.z,IB=v.i/+v.b,UR=v.u2-UZ,R1=UR/(IZ+IB),UCE2=v.u1-0.7-UR,k=(UR+0.7)/v.u2;
  S.plot($('#stPlot'),{h:210,legend:true,x:{label:'odběr [A]',min:0,max:2},y:{label:'výkon [W]',min:0,max:60},
   series:[{fn:i=>v.u1*i,c:2,label:'ze vstupu U₁·I₂'},{fn:i=>v.u2*i,c:1,label:'do zátěže U₂·I₂'}],lines:[{x:v.i,c:4,dash:'dash'}]});
  $('#stOut').innerHTML=row(`U<sub>EC1</sub> = ${nv(v.u1-v.u2,0,{w:2})} V`,`P<sub>C1</sub> = ${nv((v.u1-v.u2)*v.i,1,{w:4})} W`,`I<sub>B1</sub> = ${nv(IB*1000,1,{w:5})} mA`,`R<sub>1</sub> = ${nv(R1,0,{w:4})} Ω`);
  $('#stOut2').innerHTML=row(`U<sub>CE2</sub> = ${nv(UCE2,1,{w:4})} V`,`P<sub>C2</sub> = ${nv(UCE2*IB,3,{w:5})} W`,`U<sub>běžec</sub> = ${nv(UR+0.7,1,{w:4})} V`,`poloha běžce ${nv(k*100,0,{w:2})} %`,`účinnost ≤ ${nv(v.u2/v.u1*100,0,{w:2})} %`)};
 draw()}}

/* ===== 16b. LM317: output voltage, dropout, power loss (dropout 2 V, I_ADJ 50 µA, ambient 25 °C) ===== */
{const c=$('#lmCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'r1',label:'R<sub>1</sub>',options:[['120','120 Ω'],['240','240 Ω']],value:'240'},
  {id:'r2',label:'R<sub>2</sub>',min:0,max:4000,step:50,value:2000,unit:'Ω',digits:4},
  {id:'u1',label:'Vstupní napětí U<sub>1</sub>',min:5,max:35,step:0.5,value:18,unit:'V',digits:3},
  {id:'i',label:'Odběr I<sub>2</sub>',min:0.1,max:1.5,step:0.1,value:0.5,unit:'A',digits:2},
  {id:'h',label:'Chlazení (R<sub>th ja</sub>)',options:[['60','bez chladiče, 60 K/W'],['15','malý chladič, 15 K/W'],['6','velký chladič, 6 K/W']],value:'60'}],()=>draw());
 const DO=2,TA=25;
 const draw=()=>{const set=1.25*(1+v.r2/+v.r1)+50e-6*v.r2,out=u=>Math.max(0,Math.min(set,u-DO)),U2=out(v.u1),P=(v.u1-U2)*v.i,Tj=TA+P*+v.h;
  const tag=(t,w)=>`<b class="nv" style="min-width:${w}ch">${t}</b>`;
  S.plot($('#lmPlot'),{h:210,legend:true,x:{label:'vstupní napětí [V]',min:0,max:35},y:{label:'výstup [V]',min:0,max:35},
   series:[{fn:out,n:400,c:1,label:'výstup U₂'},{fn:u=>u,c:5,dash:'dot',label:'U₂ = U₁'}],marks:[{x:v.u1,y:U2,shape:'o',c:4}]});
  $('#lmOut').innerHTML=row(`nastaveno ${nv(set,2,{w:5})} V`,`výstup ${nv(U2,2,{w:5})} V`,`obvod ${tag(v.u1-DO>=set?'reguluje':'nereguluje',10)}`);
  $('#lmOut2').innerHTML=row(`P = ${nv(P,1,{w:4})} W`,`T<sub>j</sub> = ${nv(Tj,0,{w:4})} °C`,`tepelná ochrana ${tag(Tj>125?'vypíná':'v klidu',7)}`)};
 draw()}}

/* ===== 16b2. Buck converter in the steady state (ideal switch and diode, 12 V, 100 kHz, 4 Ω, smooth output voltage) ===== */
{const c=$('#bkCtl');if(c){const U1=12,f=.1/* MHz */,R=4,T=1/f;
 const v=S.ui.controls(c,[{id:'s',label:'Střída s',min:.1,max:.9,step:.01,value:.5,digits:2},{id:'L',label:'Cívka L',min:4,max:100,step:1,value:33,unit:'µH',int:false}],()=>draw());
 const draw=()=>{const s=v.s,L=v.L,K=2*L*f/R,cont=K>=1-s,U2=cont?s*U1:U1*2/(1+Math.sqrt(1+4*K/s/s)),I=U2/R,dI=(U1-U2)*s*T/L,lo=cont?I-dI/2:0,hi=lo+dI,s2=cont?1-s:dI*L/(U2*T),u=[],i=[];
  for(let k=0;k<3;k++){const t=k*T;u.push([t,U1],[t+s*T,U1],[t+s*T,0],[t+(s+s2)*T,0]);i.push([t,lo],[t+s*T,hi],[t+(s+s2)*T,lo]);if(!cont){u.push([t+(s+s2)*T,U2],[t+T,U2]);i.push([t+T,0])}if(k<2)u.push([t+T,U1])}
  const x={min:0,max:3*T},top=Math.max(3,Math.ceil(hi+.2));
  S.plot($('#bkPlot'),{h:180,left:46,legend:true,x:{...x,label:''},y:{label:'napětí [V]',min:0,max:14,step:4},series:[{data:u,c:1,label:'před cívkou'},{data:[[0,U2],[3*T,U2]],c:4,label:'výstup U₂'}]});
  S.plot($('#bkPlot2'),{h:180,left:46,legend:true,x:{...x,label:'t [µs]'},y:{label:'proud [A]',min:0,max:top},series:[{data:i,c:3,label:'cívkou'},{data:[[0,I],[3*T,I]],c:4,dash:'dash',label:'zátěží I₂'}]});
  const tag=(t,w)=>`<b class="nv" style="min-width:${w}ch">${t}</b>`;
  $('#bkOut').innerHTML=row(`U<sub>2</sub> = ${nv(U2,2,{w:5})} V`,`I<sub>2</sub> = ${nv(I,2,{w:4})} A`,`ΔI = ${nv(dI,2,{w:4})} A`,`proud cívkou ${tag(cont?'nepřetržitý':'přerušovaný',12)}`);
  $('#bkOut2').innerHTML='Lineární stabilizátor: '+row(`ztráta ${nv((U1-U2)*I,1,{w:4})} W`,`účinnost ${nv(U2/U1*100,0,{w:2})} %`)};
 draw()}}

/* ===== 16c. Transformerless supply: current of the series capacitor (230 V, 50 Hz, single-pulse rectifier, 12 V Zener) ===== */
{const c=$('#bzCtl');if(c){
 const v=S.ui.controls(c,[
  {id:'c',label:'Kondenzátor C<sub>1</sub>',options:[[0.1,'100 nF'],[0.22,'220 nF'],[0.33,'330 nF'],[0.47,'470 nF'],[0.68,'680 nF'],[1,'1 µF'],[1.5,'1,5 µF'],[2.2,'2,2 µF']],value:1},
  {id:'r',label:'Ochranný odpor R<sub>1</sub>',options:[[47,'47 Ω'],[100,'100 Ω'],[220,'220 Ω'],[470,'470 Ω']],value:100},
  {id:'i',label:'Odběr I<sub>2</sub>',min:0,max:40,step:1,value:20,unit:'mA',digits:2}],()=>draw());
 const W=2*Math.PI*50*230,UZ=12,av=C=>Math.SQRT2/Math.PI*W*C*1e-3;/* C in µF -> mA */
 const draw=()=>{const C=+v.c,Ief=W*C*1e-3,I=av(C),iz=I-v.i,ok=iz>=0;
  S.plot($('#bzPlot'),{h:200,legend:true,x:{label:'kapacita [µF]',min:0,max:2.4},y:{label:'proud [mA]',min:0,max:80},
   series:[{fn:av,c:1,label:'největší odběr'},{fn:()=>v.i,c:2,dash:'dash',label:'požadovaný odběr I₂'}],marks:[{x:C,y:I,shape:'o',c:4}]});
  $('#bzOut').innerHTML=row(`I<sub>ef</sub> = ${nv(Ief,1,{w:5})} mA`,`I<sub>2 max</sub> = ${nv(I,1,{w:4})} mA`,`zbývá pro ZD ${nv(iz,1,{sign:true,w:5})} mA`,`odběr <b class="nv" style="min-width:9ch">${ok?'vyhoví':'nevyhoví'}</b>`);
  $('#bzOut2').innerHTML=row(`P<sub>ZD</sub> naprázdno = ${nv(UZ*I*1e-3,2)} W`,`P<sub>R1</sub> = ${nv((Ief*1e-3)**2*+v.r,2,{w:5})} W`,`náraz ≤ ${nv(Math.SQRT2*230/+v.r,1)} A`)};
 draw()}}
}
