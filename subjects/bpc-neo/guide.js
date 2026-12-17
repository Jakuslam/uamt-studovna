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
  ['Porovnat FET a BJT: vstup, ztráty, buzení hradla, paralelní řazení','srovnani']]]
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
  ['(37) SOA: co to je, jak vypadá pro MOSFET a pro BJT a co omezuje jednotlivé části','soa']]]
],
cardTopics:{zaklady:'Opakování obvodů',pasivni:'Pasivní součástky',chlazeni:'Chlazení',pn:'Přechod PN',diody:'Diody',usmernovace:'Usměrňovače',bjt:'Bipolární tranzistor',bjtmodel:'Model BJT',fet:'Unipolární tranzistor'},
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
 ['fet',0,'Co je IGBT a kde se používá?','VDMOS s vrstvou P⁺ pod drainem = PNP tranzistor buzený MOSFET. Buzení napětím, úbytek v sepnutí 1,5–3 V i při velkém napětí, spínání do desítek kHz. Pohony, svářečky, UPS.']
]
};

/* ===== Interactive guide widgets ===== */
{
const S=Studovna,D=document,$=s=>D.querySelector(s),nv=S.nv;
const kohm=r=>r>=1000?S.fmt(r/1000,3)+' kΩ':S.fmt(r,3)+' Ω';
const theme=f=>D.addEventListener('studovna:theme',f);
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
   series:[{fn:u2,c:1,label:'U₂ se zátěží'},{data:[[10,Ui],[1e6,Ui]],c:2,dash:'dash',label:'napětí naprázdno Uᵢ'}],
   lines:[{x:Ri,c:3,label:'Rᵢ'},{x:10*Ri,c:4,label:'10 Rᵢ'}],
   marks:isFinite(RZ)&&RZ<=1e6?[{x:RZ,y:U2,shape:'o',c:1}]:[]});
  $('#dvOut').innerHTML=row(`U<sub>i</sub> = ${nv(Ui,2,{w:5})} V`,`R<sub>i</sub> = ${nv(Ri/1000,3,{w:6})} kΩ`)+'<br>'+row(`U<sub>2</sub> = ${nv(U2,2,{w:5})} V`,`U<sub>2</sub>/U<sub>i</sub> = ${nv(U2/Ui*100,1,{w:5})} %`);
  $('#dvOut2').innerHTML=row(`I<sub>Z</sub> = ${nv(IZ,3,{w:7})} mA`,`R<sub>Z</sub>/R<sub>i</sub> = ${isFinite(RZ)?nv(RZ/Ri,2,{w:9}):'<b class="nv" style="min-width:9ch">∞</b>'}`)};
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
   lines:[{y:Tjm,c:2,label:'Tⱼ max'}],areas:[{y0:Tjm,c:2}],
   marks:pts.map(p=>({x:p[0],y:p[1],shape:'o',c:1}))});
  $('#thOut').innerHTML=row(`T<sub>j</sub> = ${nv(Tj,1,{w:5})} °C`,`T<sub>c</sub> = ${nv(Tc,1,{w:5})} °C`,`T<sub>h</sub> = ${hs?nv(Th,1,{w:5}):box('–',5)} °C`)+'<br>'+row(`rezerva T<sub>j max</sub> − T<sub>j</sub> = ${nv(Tjm-Tj,1,{sign:true,w:6})} K`,`P<sub>max</sub> = ${nv(Pmax,2,{w:6})} W`);
  $('#thOut2').innerHTML=row(`R<sub>th</sub> celkem ≤ ${nv(Rall,2,{w:6})} K/W`,`R<sub>th ch</sub> + R<sub>th ha</sub> ≤ ${nv(Rall-Rjc,2,{sign:true,w:7})} K/W`);
  $('#thOk').textContent=Tj<=Tjm?'Teplota čipu je pod mezí – takhle součástka vydrží.':(hs?'Teplota čipu překračuje mez – potřebuješ chladič s menším R_th ha, lepší styk nebo menší výkon.':'Teplota čipu překračuje mez – bez chladiče to nejde.')};
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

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
 draw();theme(draw)}}

/* ===== 7d. Frequency dependence of beta and alpha (single-pole model) ===== */
{const c=$('#ftCtl');if(c){
 const v=S.ui.controls(c,[{id:'b',label:'Nízkofrekvenční β<sub>0</sub>',min:20,max:500,step:10,value:200,digits:3},
  {id:'ft',label:'Tranzitní kmitočet f<sub>T</sub>',options:[[5e6,'5 MHz'],[70e6,'70 MHz'],[300e6,'300 MHz'],[1e9,'1 GHz']],value:300e6}],()=>draw());
 const draw=()=>{const b0=v.b,fT=+v.ft,fb=fT/b0,a0=b0/(1+b0),fa=(1+b0)*fb;
  S.plot($('#ftPlot'),{h:230,legend:true,x:{label:'f [Hz]',log:true,min:1e3,max:1e10},y:{label:'|β|, |α| [–]',log:true,min:0.1,max:1000},
   series:[{fn:f=>b0/Math.sqrt(1+(f/fb)**2),n:300,c:1,label:'|β| (SE)'},{fn:f=>a0/Math.sqrt(1+(f/fa)**2),n:300,c:2,label:'|α| (SB)'}],
   lines:[{x:fb,c:1},{x:fT,c:3},{y:1,c:5}],marks:[{x:fT,y:1,shape:'o',c:3}]});
  $('#ftOut').innerHTML=row(`f<sub>β</sub> = f<sub>T</sub>/β<sub>0</sub> = ${nv(fb/1e6,3,{w:6})} MHz`,`f<sub>α</sub> = (1 + β<sub>0</sub>) f<sub>β</sub> = ${nv(fa/1e6,0,{w:4})} MHz`)};
 draw();theme(draw)}}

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
  $('#fcOut').innerHTML=row(`I<sub>D</sub> = ${nv(I,2,{w:6})} mA`,`U<sub>DS sat</sub> = ${nv(x,2,{sign:true,w:6})} V`,`K = ${nv(p.K,3,{w:5})} mA/V²`)+'<br>'+
   row(`g<sub>m</sub> = 2K(U<sub>GS</sub> − U<sub>P</sub>) = ${nv(gm,2,{w:6})} mS`,`R<sub>DS</sub> ≈ ${isFinite(rds)?nv(rds,0,{w:6}):'<b class="nv" style="min-width:6ch">∞</b>'} Ω`);
  $('#fcOut2').innerHTML=`režim: <b class="nv" style="min-width:23ch">${mode}</b>`};
 draw();theme(draw)}}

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
   row(`druhý kořen U<sub>GS</sub> = ${nv(ugs2,2,{sign:true,w:7})} V (za prahem, neplatí)`)};
 draw();theme(draw)}}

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
 draw();theme(draw)}}
}
