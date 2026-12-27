/* Data for the shared parts of the guide (rendered by engine/guide.js). */
Studovna.guide = {
  required: [
    ['1. Logické funkce a minimalizace<br><small>vzorový příklad: <a href="#funkce-zkus">logické funkce</a>, <a href="#minimalizace-zkus">minimalizace</a></small>', [
      ['Vysvětlit logickou funkci a určit počet stavů a funkcí pro n proměnných', 'funkce-hradla'],
      ['Zapsat stejnou funkci tabulkou, výrazem i mapou, včetně neurčených stavů', 'funkce-zapis'],
      ['Upravit výraz zákony Booleovy algebry a zákon dokázat', 'funkce-algebra'],
      ['Přečíst z tabulky úplný součtový a součinový tvar', 'funkce-udnf'],
      ['Převést funkci na samé členy NAND nebo NOR', 'funkce-nand'],
      ['Vysvětlit princip minimalizace, implikant, inhibent, MDNF a MKNF', 'minimalizace-algebra'],
      ['Sestavit Karnaughovu mapu a určit sousední pole', 'minimalizace-mapa'],
      ['Minimalizovat funkci mapou z jedniček i z nul', 'minimalizace-smycky'],
      ['Využít při minimalizaci neurčené stavy', 'minimalizace-dc'],
      ['Popsat postup metody Quine–McCluskey', 'minimalizace-qm']
    ]],
    ['2. Kombinační obvody a funkční bloky<br><small>vzorový příklad: <a href="#bloky-zkus">bloky</a>, <a href="#aritmetika-zkus">aritmetika</a>, <a href="#sbernice-zkus">sběrnice</a></small>', [
      ['Popsat dekodér 1 z N, povolovací vstup, spínač a řízený invertor', 'bloky-dekoder'],
      ['Popsat multiplexor, demultiplexor a skupinový multiplexor', 'bloky-mux'],
      ['Realizovat funkci multiplexorem nebo dekodérem', 'bloky-funkce'],
      ['Vysvětlit prioritní kodér a výstup platnosti', 'bloky-koder'],
      ['Navrhnout číslicový komparátor', 'bloky-komparator'],
      ['Navrhnout převodník kódu, například pro sedmisegmentový displej', 'bloky-prevodnik'],
      ['Zapsat záporné číslo dvojkovým doplňkem, určit rozsah a rozšířit ho', 'aritmetika-doplnek'],
      ['Odlišit přenos od přetečení', 'aritmetika-preteceni'],
      ['Popsat poloviční a úplnou sčítačku a postupný přenos', 'aritmetika-scitacka'],
      ['Udělat ze sčítačky odčítačku', 'aritmetika-odcitacka'],
      ['Vysvětlit generátor přenosů a proč je rychlejší', 'aritmetika-cla'],
      ['Porovnat výstup totem-pole, CMOS, otevřený kolektor a třístavový výstup', 'sbernice-tristav'],
      ['Vysvětlit otevřený kolektor, montážní součin a pull-up rezistor', 'sbernice-kolektor'],
      ['Popsat připojení zařízení na sběrnici a vyloučit konflikt', 'sbernice-pripojeni'],
      ['Vysvětlit dominantní a recesivní úroveň na sběrnici I²C', 'sbernice-i2c']
    ]],
    ['3. Přechodné děje a hazardy<br><small><a href="#hazardy-zkus">vzorový příklad</a></small>', [
      ['Vysvětlit zpoždění hradla, délku cesty a rozdíl mezi setrvačným a dopravním zpožděním', 'hazardy-zpozdeni'],
      ['Ukázat, proč při přechodu vznikne falešný impuls', 'hazardy-glitch'],
      ['Rozlišit souběhový, statický a dynamický hazard', 'hazardy-druhy'],
      ['Najít statický hazard v mapě a říct, za jakých předpokladů metoda platí', 'hazardy-mapa'],
      ['Najít hazard rozkladem výrazu a odstranit ho konsensem', 'hazardy-konsensus'],
      ['Vysvětlit, proč hazardy řeší registr a kdy falešný impuls vadí', 'hazardy-potlaceni']
    ]],
    ['4. Klopné obvody a metastabilita<br><small><a href="#klopne-zkus">vzorový příklad</a></small>', [
      ['Rozlišit kombinační a sekvenční obvod, stabilní a nestabilní stav, AKO, MKO a BKO', 'klopne-sekvencni'],
      ['Popsat RS z hradel NOR a NAND a zakázanou kombinaci', 'klopne-rs'],
      ['Vysvětlit latch D, jeho průhlednost a hazard', 'klopne-hladinove'],
      ['Vysvětlit obvod řízený hranou a princip master–slave', 'klopne-hranove'],
      ['Odlišit asynchronní a synchronní vstupy', 'klopne-reset'],
      ['Popsat obvody JK a T, jejich rovnice a převody', 'klopne-jkt'],
      ['Sestavit budicí tabulky RS, D, JK a T', 'klopne-budici'],
      ['Vysvětlit předstih, přesah a vznik metastability, určit nejvyšší kmitočet', 'klopne-metastabilita'],
      ['Ošetřit asynchronní vstup dvojitým vzorkovačem a detekovat hranu', 'klopne-vzorkovac']
    ]],
    ['5. Registry, čítače a jejich popis v HDL<br><small>vzorový příklad: <a href="#procesy-zkus">procesy</a>, <a href="#registry-zkus">registry</a>, <a href="#citace-zkus">čítače</a></small>', [
      ['Vysvětlit rozdíl mezi souběžným a sekvenčním příkazem', 'procesy-proces'],
      ['Vysvětlit odložené a okamžité přiřazení, signál a proměnnou', 'procesy-prirazeni'],
      ['Říct, kdy se proces spustí a co patří do citlivostního seznamu', 'procesy-proces'],
      ['Přiřadit sekvenčním příkazům jejich souběžné protějšky', 'procesy-prikazy'],
      ['Vysvětlit implicitní paměť a zabránit nechtěnému latchi', 'procesy-latch'],
      ['Napsat registr s asynchronním i synchronním resetem a s povolením', 'procesy-sablony'],
      ['Popsat posuvný registr, jeho použití a časové podmínky', 'registry-posuvny'],
      ['Zapsat ve VHDL posun, směr a paralelní načtení', 'registry-varianty'],
      ['Porovnat kruhový registr, Johnsonův čítač a LFSR podle zpětné vazby a počtu stavů', 'registry-zpetna'],
      ['Vysvětlit nepracovní stavy Johnsonova čítače a návrat z nich', 'registry-johnson'],
      ['Vysvětlit polynom, periodu a zakázaný stav LFSR', 'registry-lfsr'],
      ['Odlišit LFSR typu Fibonacci a Galois', 'registry-galois'],
      ['Rozdělit čítače a určit počet klopných obvodů pro dané modulo', 'citace-druhy'],
      ['Vysvětlit asynchronní čítač, jeho zpoždění a mezistavy', 'citace-asynchronni'],
      ['Navrhnout synchronní čítač z klopných obvodů D a popsat ho ve VHDL', 'citace-synchronni'],
      ['Zkrátit cyklus čítače a ošetřit nepracovní stavy', 'citace-modulo'],
      ['Spojit čítače do kaskády, vysvětlit CE, TC a CEO', 'citace-kaskada'],
      ['Vysvětlit výhodu Grayova čítače', 'citace-gray'],
      ['Popsat PWM z čítače a komparátoru', 'citace-pwm']
    ]],
    ['6. Konečné automaty<br><small><a href="#automaty-zkus">vzorový příklad</a></small>', [
      ['Nakreslit obecný (Huffmanův) model a popsat jeho části', 'automaty-huffman'],
      ['Odlišit přechodovou, výstupní a budicí funkci', 'automaty-funkce'],
      ['Porovnat Mooreův, Mealyho a autonomní automat', 'automaty-typy'],
      ['Sestavit stavový diagram ze slovního zadání', 'automaty-diagram'],
      ['Přepsat diagram do tabulky přechodů a tabulky výstupů', 'automaty-tabulky'],
      ['Sestavit návrhovou tabulku a budicí funkce pro obvody D, T a JK', 'automaty-navrh']
    ]]
  ],
  exam: [
    ['Booleova algebra', [
      ['Pravidla Booleovy algebry a De Morganovy zákony', 'funkce-algebra']
    ]],
    ['Kombinační obvody', [
      ['Úplné normální formy ÚDNF a ÚKNF', 'funkce-udnf'],
      ['Mapy, minimalizace, MDNF a MKNF', 'minimalizace-smycky'],
      ['Nalezení a odstranění hazardů', 'hazardy-mapa'],
      ['Dekodér, multiplexor, kodér, komparátor', 'bloky'],
      ['Sčítačka, odčítačka a dvojkový doplněk', 'aritmetika']
    ]],
    ['Sekvenční obvody', [
      ['Klopné obvody RS, D, JK a T', 'klopne'],
      ['Řízení úrovní a hranou', 'klopne-hranove'],
      ['Metastabilita a její omezení', 'klopne-metastabilita'],
      ['Posuvné registry, kruhový a Johnsonův čítač, LFSR', 'registry'],
      ['Asynchronní a synchronní čítač, návrh čítače', 'citace'],
      ['Kaskáda čítačů a dělička kmitočtu', 'citace-kaskada'],
      ['Mooreův a Mealyho automat', 'automaty-typy'],
      ['Návrh automatu od zadání po zapojení', 'automaty-navrh'],
      ['Ekvivalence stavů a jejich redukce', 'upravy-ekvivalence'],
      ['Převody mezi Mooreovým a Mealyho automatem', 'upravy-prevody']
    ]],
    ['Programovatelné logické obvody', [
      ['PLA, PAL, FPLA a GAL: co jde programovat', 'pld-pole'],
      ['CPLD a FPGA: stavba a rozdíly', 'pld-fpga'],
      ['Syntéza, implementace a konfigurace', 'pld-navrh'],
      ['Funkční a časová simulace', 'pld-simulace'],
      ['Soubor .xdc', 'pld-xdc']
    ]],
    ['Jazyk VHDL', [
      ['Entita, architektura a režimy portů', 'vhdl-stavba'],
      ['Datové typy a hodnoty std_logic', 'vhdl-logic'],
      ['Převody typů a výpočty s vektory', 'vhdl-konverze'],
      ['Od kódu ke schématu: WHEN–ELSE a WITH–SELECT', 'popis-soubezne'],
      ['Strukturální popis a hierarchie', 'popis-hierarchie'],
      ['Parametry a GENERATE', 'popis-generic'],
      ['Testbench', 'popis-testbench'],
      ['Proces, signál a proměnná', 'procesy-prirazeni'],
      ['Od kódu ke klopnému obvodu a zpět', 'procesy-sablony'],
      ['Funkce, procedury a balíky', 'procesy-funkce'],
      ['Automat popsaný třemi, dvěma nebo jedním procesem', 'automaty-vhdl'],
      ['Pochopit a upravit hotový kód většího obvodu', 'projekt-vhdl']
    ]]
  ],
  cardTopics: { funkce: 'Logické funkce', minimalizace: 'Minimalizace', bloky: 'Kombinační bloky', aritmetika: 'Aritmetika', sbernice: 'Výstupy a sběrnice', hazardy: 'Hazardy', pld: 'Programovatelné obvody', vhdl: 'Základy VHDL', popis: 'Popis obvodů ve VHDL', klopne: 'Klopné obvody', procesy: 'Procesy ve VHDL', registry: 'Posuvné registry', citace: 'Čítače', automaty: 'Konečné automaty', upravy: 'Úpravy automatů' },
  cards: [
    ['funkce', 1, 'Čím se liší kombinační a sekvenční obvod?', 'Výstup kombinačního závisí jen na současných vstupech. Sekvenční má paměť, takže závisí i na minulých vstupech.'],
    ['funkce', 1, 'Kolik je stavů a kolik logických funkcí n proměnných?', '2ⁿ stavů a 2^(2ⁿ) funkcí. Pro dvě proměnné 4 stavy a 16 funkcí.'],
    ['funkce', 1, 'Jak zní De Morganovy zákony?', 'Negace součtu je součin negací a negace součinu je součet negací.'],
    ['funkce', 1, 'Jak z tabulky sestavíš ÚDNF?', 'Sečteš mintermy řádků, kde y = 1. V mintermu se negují proměnné s hodnotou 0.'],
    ['funkce', 1, 'Jak z tabulky sestavíš ÚKNF?', 'Vynásobíš maxtermy řádků, kde y = 0. V maxtermu se negují proměnné s hodnotou 1.'],
    ['funkce', 1, 'Co je úplný soubor funkcí a které jsou minimální?', 'Sada, ze které lze složit každou logickou funkci. Minimální jsou samotný NAND a samotný NOR.'],
    ['funkce', 1, 'Jak převedeš funkci na samé NAND a jak na samé NOR?', 'Pro NAND vyjdi ze součtového tvaru, pro NOR ze součinového. Pak dvojí negace a De Morganův zákon.'],
    ['funkce', 1, 'Co znamená pomlčka v pravdivostní tabulce?', 'Na hodnotě výstupu nezáleží (neurčený stav). Při návrhu si ji zvolíš tak, aby zapojení vyšlo co nejjednodušší.'],
    ['funkce', 1, 'Proč třívstupový NAND nenahradí dva dvouvstupové za sebou?', 'NAND není asociativní, negace zůstane uprostřed. Mezi hradla patří invertor.'],
    ['minimalizace', 1, 'Co je skupinová minimalizace?', 'Společná minimalizace víc výstupů. Sdílený term se vyrobí jednou, i když jednotlivé výrazy pak nejsou minimální.'],
    ['minimalizace', 1, 'Kdy je zápis funkce minimální?', 'Když má co nejmíň termů, potom co nejmíň proměnných v termech a co nejmíň negací.'],
    ['minimalizace', 1, 'Co je implikant a co inhibent?', 'Implikant je součin vzniklý spojením mintermů, inhibent součet vzniklý spojením maxtermů. Oběma chybí některé proměnné.'],
    ['minimalizace', 1, 'Proč jsou řádky a sloupce Karnaughovy mapy v pořadí 00, 01, 11, 10?', 'Je to Grayův kód: sousední pole se liší v jediné proměnné, a proto se jejich termy dají spojit.'],
    ['minimalizace', 1, 'Která pole v mapě sousedí?', 'Ta, která se dotýkají hranou, a pole na protějších okrajích. Rohem dotýkající se pole ne.'],
    ['minimalizace', 1, 'Jaká jsou pravidla pro smyčky?', 'Jen pole se stejnou hodnotou (nebo X), počet 2ᵏ, smyčky co největší a co nejmíň smyček. Překrývat se smějí.'],
    ['minimalizace', 1, 'Jak přečteš smyčku z nul?', 'Jako součet: měnící se proměnné vypadnou, stálá hodnota 1 dá negovanou a stálá 0 přímou proměnnou. Smyčky se vynásobí.'],
    ['minimalizace', 1, 'Co je nesporný přímý implikant?', 'Přímý implikant, který jako jediný pokrývá některou jedničku. Ve výsledku být musí.'],
    ['minimalizace', 1, 'Jaké jsou kroky metody Quine–McCluskey?', 'Seřadit mintermy podle počtu jedniček, opakovaně slučovat, v tabulce pokrytí vybrat nesporné implikanty a zbytek dokrýt co nejlevněji.'],
    ['bloky', 1, 'Co dělá dekodér 1 z N a co vstup E?', 'Aktivuje výstup, jehož číslo je na vstupu, N = 2ᵏ. Když E není aktivní, jsou neaktivní všechny výstupy.'],
    ['bloky', 1, 'Co je demultiplexor a jak ho uděláš z dekodéru?', 'Pošle jeden vstup na výstup vybraný adresou. Stačí data přivést na vstup E dekodéru.'],
    ['bloky', 1, 'Čím se liší číslicový a analogový multiplexor?', 'Číslicový přenáší jen 0 a 1 a jen ze vstupu na výstup. Analogový má spínače CMOS a přenáší spojitý signál oběma směry.'],
    ['bloky', 1, 'Jaký MUX stačí pro funkci n proměnných?', 'S n − 1 adresami. Na datové vstupy přijde 0, 1, zbylá proměnná, nebo její negace.'],
    ['bloky', 1, 'Co říká Shannonův rozklad?', 'Funkci lze rozdělit podle proměnné x na část pro x = 0 a část pro x = 1. Je to rovnice multiplexoru 2 : 1 s adresou x.'],
    ['bloky', 1, 'Jak realizuješ funkci dekodérem?', 'Sečteš hradlem OR výstupy s čísly mintermů, kde y = 1. Při výstupech aktivních v nule použiješ NAND.'],
    ['bloky', 1, 'Proč má prioritní kodér výstup platnosti?', 'Aby šlo rozlišit, že je aktivní vstup x₀, od stavu, kdy není aktivní žádný vstup.'],
    ['bloky', 1, 'Jak komparátor pozná A > B?', 'Jde od nejvyššího bitu. První bit, ve kterém se čísla liší, rozhodne: větší je to, které v něm má 1.'],
    ['bloky', 1, 'Kdy svítí segment displeje se společnou anodou?', 'Když je na jeho katodě 0. U společné katody svítí při 1.'],
    ['aritmetika', 1, 'Jak změníš znaménko čísla v dvojkovém doplňku?', 'Neguješ všechny bity a přičteš 1. Platí oběma směry, jen nejmenší záporné číslo opačné nemá.'],
    ['aritmetika', 1, 'Proč se používá dvojkový doplněk, a ne znaménko a velikost?', 'Má jedinou nulu a kladná i záporná čísla sčítá stejná sčítačka bez úprav.'],
    ['aritmetika', 1, 'Jaký je rozsah n bitů v dvojkovém doplňku?', 'Od −2ⁿ⁻¹ do 2ⁿ⁻¹ − 1. Pro 8 bitů −128 až 127.'],
    ['aritmetika', 1, 'Jak rozšíříš číslo se znaménkem na víc bitů?', 'Vlevo zopakuješ znaménkový bit. Nuly se doplňují jen u čísel bez znaménka.'],
    ['aritmetika', 1, 'Čím se liší přenos a přetečení?', 'Přenos Cₙ hlásí překročení rozsahu při sčítání bez znaménka. Přetečení V = Cₙ ⊕ Cₙ₋₁ platí pro čísla se znaménkem.'],
    ['aritmetika', 1, 'Z čeho složíš úplnou sčítačku?', 'Ze dvou polovičních a hradla OR. Součet je XOR tří vstupů, přenos je 1 při aspoň dvou jedničkách.'],
    ['aritmetika', 1, 'Jak ze sčítačky uděláš odčítačku?', 'Bity B neguješ hradly XOR řízenými signálem M a stejný signál přivedeš na C₀.'],
    ['aritmetika', 1, 'Proč je ripple-carry pomalá?', 'Přenos prochází postupně všemi stupni, zpoždění roste lineárně s počtem bitů.'],
    ['aritmetika', 1, 'Co znamenají G a P u generátoru přenosů?', 'G = A·B: bit přenos vytvoří sám. P = A ⊕ B: bit propustí přenos zdola. Platí Cₙ₊₁ = Gₙ + Pₙ·Cₙ.'],
    ['sbernice', 1, 'Kdy vede N-MOS a kdy P-MOS?', 'N-MOS při 1 a táhne výstup k zemi, P-MOS při 0 a táhne ho k napájení.'],
    ['sbernice', 1, 'Jak jsou zapojené tranzistory v hradle NAND CMOS?', 'P-MOS paralelně k napájení, N-MOS v sérii k zemi. U NOR je to obráceně.'],
    ['sbernice', 1, 'Proč nejde spojit dva běžné výstupy?', 'Když jeden dává 1 a druhý 0, vznikne přes otevřené tranzistory zkrat z napájení na zem.'],
    ['sbernice', 1, 'Co je montážní součin?', 'Spojené výstupy s otevřeným kolektorem a pull-up. Vodič je 1, jen když ho pustí všechny, vznikne tedy AND bez hradla.'],
    ['sbernice', 1, 'Co omezuje velikost pull-up rezistoru?', 'Zdola proud, který unese tranzistor při nule. Shora doba náběžné hrany, protože přes rezistor se nabíjí kapacita vodiče.'],
    ['sbernice', 1, 'Co znamená stav Z?', 'Výstup je odpojený, oba jeho tranzistory jsou zavřené. Hodnotu vodiče určí někdo jiný.'],
    ['sbernice', 1, 'Jak se na třístavové sběrnici vyloučí konflikt?', 'Povolení budičů řídí dekodér, aktivní je nejvýš jeden. Při předání se nejdřív všechny odpojí.'],
    ['sbernice', 1, 'Kdo budí datové vodiče SRAM při čtení a kdo při zápisu?', 'Při čtení paměť (/OE = 0), při zápisu procesor (/WE = 0).'],
    ['sbernice', 1, 'Proč na I²C vyhrává nula?', 'Výstupy umějí jen stáhnout vodič k zemi. Nula je dominantní, jednička z pull-up recesivní.'],
    ['hazardy', 1, 'Čím se liší setrvačné a dopravní zpoždění?', 'Dopravní průběh jen posune. Setrvačné navíc pohltí impulsy kratší, než je samo.'],
    ['hazardy', 1, 'Proč a + ā na okamžik není 1?', 'Invertor je pozadu. Po sestupné hraně a jsou chvíli oba signály 0.'],
    ['hazardy', 1, 'Jaké jsou druhy hazardů?', 'Souběhový: mění se víc vstupů. Statický: mění se jeden, výstup měl zůstat. Dynamický: mění se jeden, výstup se místo jednou změní třikrát i víckrát.'],
    ['hazardy', 1, 'Jak poznáš statický hazard v mapě?', 'Dvě sousední pole se stejnou hodnotou nemají žádnou společnou smyčku, smyčky se jen dotýkají.'],
    ['hazardy', 1, 'Za jakých předpokladů platí metoda s mapou?', 'Mění se jediná proměnná a obvod je dvoustupňový, například NAND–NAND.'],
    ['hazardy', 1, 'Co je konsensus?', 'K výrazu x̄A + xB se přidá term AB. Hodnotu funkce nezmění a drží výstup v 1, když se mění x.'],
    ['hazardy', 1, 'Proč nejde souběhový hazard odstranit přidaným termem?', 'Mezistav je skutečné pole mapy s jinou hodnotou, term by změnil funkci. Pomůže registr nebo změna jen jednoho vstupu.'],
    ['hazardy', 1, 'Kam glitch nesmí?', 'Na hodinový vstup, asynchronní reset nebo set a na zápis asynchronní paměti. Na vstupu D synchronního registru nevadí.'],
    ['pld', 0, 'Která pole jsou programovatelná v PROM, PAL a PLA?', 'PROM: jen OR. PAL: jen AND. PLA: obě.'],
    ['pld', 0, 'Co je LUT?', 'Malá paměť, ve které je uložená pravdivostní tabulka. S k vstupy má 2ᵏ bitů a zvládne každou funkci k proměnných.'],
    ['pld', 0, 'Jak se liší CPLD a FPGA?', 'CPLD: pole AND–OR, centrální matice, konfigurace zůstane bez napájení. FPGA: LUT rozeseté po čipu, konfigurace obvykle v SRAM, mnohem větší.'],
    ['pld', 0, 'Co dělá syntéza a co implementace?', 'Syntéza převede VHDL na netlist z prvků obvodu. Implementace prvky rozmístí na čipu a propojí.'],
    ['pld', 0, 'Čím se liší funkční a časová simulace?', 'Funkční ověřuje logiku bez zpoždění. Časová probíhá po implementaci a počítá se skutečnými zpožděními čipu.'],
    ['vhdl', 0, 'Co popisuje entita a co architektura?', 'Entita vývody obvodu (jména, směry, typy), architektura jeho vnitřek. K jedné entitě může být víc architektur.'],
    ['vhdl', 0, 'Jak se liší přiřazení &lt;= a :=?', '&lt;= přiřazuje do signálu a projeví se odloženě. := přiřazuje do proměnné okamžitě a píše se i u počátečních hodnot.'],
    ['vhdl', 0, 'K čemu je rozlišovací funkce typu std_logic?', 'Z hodnot více zdrojů jednoho signálu určí jednu. Silná přebije slabou, slabá Z, neshoda silných dá X.'],
    ['vhdl', 0, 'Jak převedeš std_logic_vector na integer?', 'Přes výklad bitů: to_integer(unsigned(v)), nebo to_integer(signed(v)).'],
    ['vhdl', 0, 'Jakou šířku má součet dvou unsigned a jak zachováš přenos?', 'Šířku delšího operandu. Operandy předem rozšíříš funkcí resize o jeden bit.'],
    ['popis', 0, 'Jaký obvod popisuje WHEN–ELSE a jaký WITH–SELECT?', 'WHEN–ELSE řetěz multiplexorů, první splněná podmínka má přednost. WITH–SELECT jeden multiplexor podle hodnoty jednoho výrazu, bez priority.'],
    ['popis', 0, 'Co se stane, když ve WHEN–ELSE chybí poslední ELSE?', 'Pro nesplněné podmínky se výstup nemění, obvod si ho musí pamatovat a vznikne latch.'],
    ['popis', 0, 'Co je v PORT MAP vlevo a co vpravo od šipky =&gt;?', 'Vlevo port vložené součástky, vpravo připojený signál. Stejně u vstupů i výstupů.'],
    ['popis', 0, 'Čím se testbench liší od běžné entity?', 'Nemá porty, sám budí testovaný obvod a kontroluje výstupy. Slouží jen k simulaci, smí používat WAIT FOR, AFTER a ASSERT.'],
    ['klopne', 1, 'Proč je u RS zakázaná kombinace S = R = 1?', 'Q a Q* nejsou opačné a po současném uvolnění obou vstupů nejde výsledný stav předpovědět.'],
    ['klopne', 1, 'Čím se liší latch D a klopný obvod D řízený hranou?', 'Latch je po celou dobu E = 1 průhledný. Obvod řízený hranou přečte D jen v okamžiku hrany.'],
    ['klopne', 1, 'Jak funguje master–slave?', 'Dva latche za sebou s opačným řízením. První sleduje D při C = 0, s hranou se zavře a druhý jeho hodnotu pustí na výstup.'],
    ['klopne', 1, 'Charakteristické rovnice D, T a JK?', 'D: \\(Q_t=D\\). T: \\(Q_t=T\\oplus Q_{t-1}\\). JK: \\(Q_t=J\\,\\overline{Q_{t-1}}+\\overline{K}\\,Q_{t-1}\\).'],
    ['klopne', 1, 'Budicí tabulka JK pro přechody 00, 01, 10, 11?', 'J K = 0 –, 1 –, – 1, – 0. Při Q = 0 rozhoduje jen J, při Q = 1 jen K.'],
    ['klopne', 1, 'Co je předstih a přesah?', 'Předstih (setup) je doba před hranou a přesah (hold) doba po hraně, kdy se D nesmí měnit. Jinak hrozí metastabilita.'],
    ['klopne', 1, 'Jak se určí nejvyšší kmitočet hodin?', '\\(f_{max}=1/(t_{pd}+t_{komb}+t_{su})\\), rozhoduje nejdelší cesta. Přesah na periodě nezávisí.'],
    ['klopne', 1, 'Co dělá dvojitý vzorkovač a co nezaručí?', 'Dá prvnímu klopnému obvodu takt na ustálení. Pravděpodobnost metastability na výstupu výrazně sníží, ale nevyloučí ji.'],
    ['procesy', 1, 'Čím se liší souběžný a sekvenční příkaz?', 'Souběžné jsou v architektuře, platí současně a na pořadí nezáleží. Sekvenční jsou v procesu, funkci nebo proceduře a provádějí se postupně. Proces jako celek je souběžný.'],
    ['procesy', 1, 'Co je odložené a okamžité přiřazení?', 'Signál (&lt;=) se změní, až když se proces zastaví, a platí jen poslední přiřazení. Proměnná (:=) se změní hned.'],
    ['procesy', 1, 'Co patří do citlivostního seznamu?', 'Kombinační obvod: všechny čtené signály. Registr: jen hodiny a případný asynchronní reset. Latch: povolení i data.'],
    ['procesy', 1, 'Co způsobí neúplný citlivostní seznam?', 'Simulace na zapomenutý signál nereaguje, syntéza ale vytvoří úplný obvod. Simulace a čip se liší.'],
    ['procesy', 1, 'Kdy v kombinačním procesu vznikne latch a jak mu zabránit?', 'Když výstup při některém průchodu nedostane hodnotu. Pomůže výchozí hodnota na začátku, nebo přiřazení ve všech větvích.'],
    ['procesy', 1, 'Jak se v šabloně liší asynchronní a synchronní reset?', 'Asynchronní se testuje před hranou a je v citlivostním seznamu. Synchronní je až uvnitř podmínky s hranou.'],
    ['procesy', 1, 'Kdy se z proměnné v procesu s hranou stane klopný obvod?', 'Když se čte dřív, než se do ní zapíše. Potřebuje pak hodnotu z minulé hrany. Signál přiřazený na hraně je klopný obvod vždy.'],
    ['procesy', 1, 'Čím se liší funkce a procedura?', 'Funkce vrací jednu hodnotu a je součástí výrazu, má jen vstupy a nesmí čekat. Procedura je příkaz, může mít víc výstupů i WAIT.'],
    ['registry', 1, 'Co je posuvný registr a k čemu slouží?', 'Řada klopných obvodů D se společnými hodinami, na hraně každý převezme hodnotu souseda. Převádí sériová data na paralelní a zpět, zpožďuje, násobí dvěma.'],
    ['registry', 1, 'Jaké časové podmínky platí v posuvném registru?', 'Zpoždění klopného obvodu aspoň jako přesah a perioda aspoň zpoždění + předstih. Délka registru nerozhoduje.'],
    ['registry', 1, 'Jak ve VHDL zapíšeš posun doleva a doprava?', 'Doleva: q_i(N−2 DOWNTO 0) &amp; sd. Doprava: sd &amp; q_i(N−1 DOWNTO 1).'],
    ['registry', 1, 'Kolik stavů má kruhový registr, Johnsonův čítač a LFSR?', 'N, 2N a nejvýš 2ᴺ − 1.'],
    ['registry', 1, 'Jak jde za sebou tříbitový Johnsonův čítač a co jsou jeho nepracovní stavy?', '000, 001, 011, 111, 110, 100. Nepracovní 010 a 101 přecházejí jeden do druhého.'],
    ['registry', 1, 'Proč LFSR nesmí začít ze samých nul?', 'XOR nul je zase nula, stav se nezmění. Reset proto nastaví například samé jedničky.'],
    ['registry', 1, 'Co říká polynom x⁴ + x³ + 1?', 'Registr má 4 bity a na vstup jde q3 ⊕ q2. Exponent k je odbočka za k-tým klopným obvodem.'],
    ['registry', 1, 'Čím se liší LFSR typu Fibonacci a Galois?', 'Fibonacci má hradla XOR ve zpětné vazbě, Galois mezi klopnými obvody, takže je rychlejší. Výstup mohou mít stejný.'],
    ['citace', 1, 'Čím se liší asynchronní a synchronní čítač?', 'V asynchronním taktuje výstup jednoho klopného obvodu další, bity se mění postupně. V synchronním mají všechny společné hodiny a příští stav připraví logika.'],
    ['citace', 1, 'Kterými stavy projde asynchronní čítač při přechodu 011 → 100?', '011 → 010 → 000 → 100. Celé číslo platí nejpozději za N · t_pd.'],
    ['citace', 1, 'Jak navrhneš synchronní čítač z obvodů D?', 'Tabulka současný stav → příští stav, příští stav je přímo D. Pro každé D mapa, nepracovní stavy jsou neurčené, nakonec jejich kontrola.'],
    ['citace', 1, 'Kdy se v binárním čítači vpřed překlopí bit?', 'Když jsou všechny nižší bity 1.'],
    ['citace', 1, 'Proč na konci cyklu porovnávat &lt; 9, a ne = 9?', 'V pracovních stavech je to stejné. Z nepracovního stavu se ale čítač s &lt; vrátí na nulu hned na další hraně.'],
    ['citace', 1, 'Čím se liší TC a CEO?', 'TC hlásí nejvyšší stav. CEO = TC · CE, tedy že čítač na příští hraně opravdu přeteče. Na další řád vede CEO.'],
    ['citace', 1, 'K čemu je Grayův čítač?', 'Mění se jediný bit, takže obvod s jinými hodinami přečte starou, nebo novou hodnotu, nikdy nesmysl. Použití: fronty FIFO.'],
    ['citace', 1, 'Jak vznikne PWM a jaká je střída?', 'Čítač modulo M se porovnává s d, výstup je 1, dokud je stav menší. Střída d/M, kmitočet f_clk/M.'],
    ['automaty', 1, 'Z čeho se skládá Huffmanův model?', 'Kombinační část počítá ze vstupů a stavu výstupy a budicí signály. Paměťová část (klopné obvody) uloží nový stav a vrací ho zpět na vstup kombinační části.'],
    ['automaty', 1, 'Co určuje přechodová, výstupní a budicí funkce?', 'Přechodová δ: příští stav. Výstupní λ: současný výstup. Budicí γ: hodnoty na vstupech klopných obvodů, závisí na jejich typu a na kódování stavů.'],
    ['automaty', 1, 'Čím se liší Mooreův a Mealyho automat?', 'Moore: výstup závisí jen na stavu a mění se jen po hraně. Mealy: závisí na stavu i vstupu, reaguje ještě v témže taktu a může se změnit i mezi hranami.'],
    ['automaty', 1, 'Co je autonomní automat?', 'Automat bez vstupu (hodiny se nepočítají), příští stav závisí jen na současném. Například prostý čítač nebo LFSR.'],
    ['automaty', 1, 'Jak poznáš úplný stavový diagram?', 'Z každého stavu vede pro každý vstupní symbol právě jeden přechod, případně smyčka zpět do téhož stavu.'],
    ['automaty', 1, 'Jak jde za sebou návrh automatu?', 'Diagram, tabulky přechodů a výstupů, kódování stavů, návrhová tabulka, budicí signály podle klopného obvodu, minimalizace, kontrola nepracovních stavů a reset.'],
    ['automaty', 1, 'Co patří do tří procesů automatu ve VHDL?', 'Příští stav (čte stav a vstupy), registr (hodiny a reset) a výstup (Moore čte stav, Mealy i vstupy).'],
    ['automaty', 1, 'Kdy rozpoznávací automat přijme slovo?', 'Když po posledním symbolu skončí v některém z koncových stavů.'],
    ['upravy', 0, 'Jak najdeš ekvivalentní stavy?', 'Rozděl stavy do skupin podle výstupů. Pak z každé skupiny odděluj stavy, které pro některý vstup míří do jiné skupiny než ostatní. Co po posledním dělení zůstane spolu, se sloučí.'],
    ['upravy', 0, 'Čím se liší prostá ekvivalence a pseudoekvivalence?', 'Prostá: oba řádky tabulky jsou stejné. Pseudo: shodují se jen tam, kde jsou oba určené, zbytek jsou pomlčky. Nepřenáší se přes třetí stav.'],
    ['upravy', 0, 'Jak se převádí Moore na Mealyho?', 'Každá šipka dostane výstup stavu, do kterého vede. Stavy, které pak mají stejné řádky, se sloučí.'],
    ['upravy', 0, 'Jak se převádí Mealy na Moora?', 'Stav dostane výstup šipek, které do něj vedou. Přicházejí-li různé výstupy, rozštěpí se na kopie se stejným pokračováním.'],
    ['upravy', 0, 'Kdy zvolit kód 1 z N a kdy binární?', '1 z N v FPGA: klopných obvodů je dost a logika je krátká a rychlá. Binární tam, kde je klopných obvodů málo, třeba v CPLD.'],
    ['upravy', 0, 'Proč se registr na výstup hodí hlavně k Mealymu?', 'Registr odstraní hazardy, ale zdrží o takt. Mealyho výstup je hotový už před hranou, takže vyjde ve stejnou chvíli jako u Moora bez registru.']
  ]
};

/* Interactive widgets */
{
const S = Studovna, $ = s => document.querySelector(s);
/* two hosts inside a widget: controls and output */
const parts = (id, n) => { const h = $(id); if (!h) return null; return [...Array(n)].map(() => h.appendChild(document.createElement('div'))) };
const srcLine = id => { const p = document.createElement('p'); p.className = 'src'; $(id).append(p); return p };
const chk = (id, label, value = false) => ({ id, label, type: 'check', value });
const nvb = v => `<b class="nv">${+v}</b>`;
const and = a => a.every(Boolean), or = a => a.some(Boolean), xor = a => a.filter(Boolean).length % 2 === 1;
const GATE = { and, or, xor, nand: a => !and(a), nor: a => !or(a), xnor: a => !xor(a), not: a => !a[0] };
const bits = (s, n) => [...Array(n)].map((_, i) => s >> (n - 1 - i) & 1);

/* ---------- one gate: symbol, value on wires, active row of the table ---------- */
{ const P = parts('#fnGate', 3);
  if (P) {
    const WHY = { and: 'všechny vstupy jsou 1', or: 'aspoň jeden vstup je 1', nand: 'aspoň jeden vstup je 0', nor: 'všechny vstupy jsou 0', xor: 'počet jedniček je lichý', xnor: 'počet jedniček je sudý' };
    P[1].className = 'g2'; P[1].innerHTML = '<div></div><div></div>'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const [fig, tab] = P[1].children;
    const draw = v => { const n = v.n, x = [v.a, v.b, v.c].slice(0, n), y = GATE[v.g](x), row = x.reduce((s, b) => 2 * s + +b, 0), L = ['a', 'b', 'c'];
      const nodes = { g: { t: v.g, x: 120, y: 50, n, hot: y }, y: { t: 'out', x: 240, y: 50, label: 'y = ' + +y } }, wires = [['g', 'y', { hot: y }]];
      x.forEach((b, i) => { const yy = n === 2 ? 40 + 20 * i : 30 + 20 * i; nodes[L[i]] = { t: 'in', x: 60, y: yy, label: `${L[i]} = ${+b}` }; wires.push([L[i], 'g.' + i, { hot: b }]) });
      S.logic(fig, { w: 300, h: 100, style: 'iec', nodes, wires, alt: `Hradlo ${v.g.toUpperCase()}` });
      tab.innerHTML = `<table class="truth"><thead><tr>${L.slice(0, n).map(l => `<th>${l}</th>`).join('')}<th class="sep">y</th></tr></thead><tbody>${[...Array(2 ** n)].map((_, s) => { const b = bits(s, n); return `<tr${s === row ? ' class="hi"' : ''}>${b.map(q => `<td>${q}</td>`).join('')}<td class="sep">${+GATE[v.g](b)}</td></tr>` }).join('')}</tbody></table>`;
      P[2].innerHTML = `y = ${nvb(y)}`;
      note.textContent = `${v.g.toUpperCase()} dává 1, právě když ${WHY[v.g]}.` };
    const note = document.createElement('p'); note.className = 'src'; $('#fnGate').append(note);
    const v = S.ui.controls(P[0], [{ id: 'g', label: 'Hradlo', value: 'nand', options: ['and', 'or', 'nand', 'nor', 'xor', 'xnor'].map(g => [g, g.toUpperCase()]) },
      { id: 'n', label: 'Počet vstupů', value: 2, options: [[2, '2'], [3, '3']] }, chk('a', 'a', true), chk('b', 'b'), { ...chk('c', 'c'), when: q => q.n === 3 }], draw);
    draw(v);
  }
}

/* ---------- proof of a law by a truth table ---------- */
{ const P = parts('#fnLaw', 3);
  if (P) {
    const LAWS = [
      ['De Morgan: negace součtu', 2, '\\overline{a+b}', '\\overline{a}\\cdot\\overline{b}', (a, b) => !(a || b), (a, b) => !a && !b],
      ['De Morgan: negace součinu', 2, '\\overline{a\\cdot b}', '\\overline{a}+\\overline{b}', (a, b) => !(a && b), (a, b) => !a || !b],
      ['Absorpce', 2, 'a+a\\cdot b', 'a', (a, b) => a || (a && b), a => a],
      ['Absorpce negace', 2, 'a+\\overline{a}\\cdot b', 'a+b', (a, b) => a || (!a && b), (a, b) => a || b],
      ['Distributivnost součtu', 3, 'a+b\\cdot c', '(a+b)\\cdot(a+c)', (a, b, c) => a || (b && c), (a, b, c) => (a || b) && (a || c)],
      ['Konsensus', 3, 'a\\cdot b+\\overline{a}\\cdot c+b\\cdot c', 'a\\cdot b+\\overline{a}\\cdot c', (a, b, c) => (a && b) || (!a && c) || (b && c), (a, b, c) => (a && b) || (!a && c)],
      ['Častá chyba: negace jen po členech', 2, '\\overline{a+b}', '\\overline{a}+\\overline{b}', (a, b) => !(a || b), (a, b) => !a || !b]
    ];
    P[1].className = 'scroll'; P[2].className = 'src'; P[2].setAttribute('aria-live', 'polite');
    const draw = v => { const [, n, l, r, f, g] = LAWS[v.k]; let bad = 0;
      const rows = [...Array(2 ** n)].map((_, s) => { const b = bits(s, n), p = +!!f(...b), q = +!!g(...b); if (p !== q) bad++;
        return `<tr${p !== q ? ' class="hi"' : ''}>${b.map(x => `<td>${x}</td>`).join('')}<td class="sep">${p}</td><td>${q}</td><td class="sep">${p === q ? 'ano' : 'ne'}</td></tr>` }).join('');
      P[1].innerHTML = `<table class="truth"><thead><tr>${['a', 'b', 'c'].slice(0, n).map(x => `<th>${x}</th>`).join('')}<th class="sep">\\(${l}\\)</th><th>\\(${r}\\)</th><th class="sep">stejné?</th></tr></thead><tbody>${rows}</tbody></table>`;
      P[2].innerHTML = bad ? `<b>Výsledek: neplatí.</b> Ve zvýrazněných řádcích vyšla každá strana jinak, \\(${l}\\) tedy není totéž co \\(${r}\\).` : `<b>Výsledek: platí.</b> Obě strany vyšly ve všech řádcích stejně, \\(${l}=${r}\\).`; S.typeset(P[1]); S.typeset(P[2]) };
    draw(S.ui.controls(P[0], [{ id: 'k', label: 'Zákon', value: 0, options: LAWS.map((x, i) => [i, x[0]]) }], draw));
  }
}

/* ---------- contacts: nc = normally closed, on = conducts; the lever shows the current position (library symbols show only the idle one) ---------- */
const kCon = (x, y, nc, name, on) => `<g transform="translate(${x} ${y})">${kW(`M0,0V12${nc ? 'H9' : ''}M0,40V28L${nc ? (on ? '11,10' : '20,14') : on ? '0,12' : '-10,13'}`, on)}${kDot(nc ? 9 : 0, 12)}${kDot(0, 28)}</g><text class="sch-tag" x="${x + (nc ? 26 : 16)}" y="${y + 25}">${name}</text>`;
const kW = (d, on) => `<path class="sch-w${on ? ' hot' : ''}" d="${d}"/>`, kDot = (x, y) => `<circle class="sch-n" cx="${x}" cy="${y}" r="3"/>`;

/* ---------- absorption of negation with contacts ---------- */
{ const P = parts('#fnCont', 3);
  if (P) {
    P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const draw = ({ a, b }) => { const L = a || (!a && b), con = kCon, w = kW, dot = kDot;
      const net = (x, title, second) => `<text class="sch-tag" x="${x + 40}" y="16" text-anchor="middle">${title}</text>` + w(`M${x},45V35H${x + 80}V45M${x + 40},35V25`, true) + dot(x + 40, 35)
        + con(x, 45, false, 'a', a) + w(`M${x},85V135`, a) + second(x + 80) + w(`M${x},135H${x + 40}`, a) + w(`M${x + 80},135H${x + 40}V145`, L) + dot(x + 40, 135)
        + `<use href="#sch-lamp" x="${x + 40}" y="145" class="${L ? 'hot' : ''}"/>`;
      P[1].innerHTML = `<svg class="sch" viewBox="0 0 340 195" width="340" role="img" aria-label="Dvě kontaktové zapojení téže funkce">`
        + net(40, 'a + ā·b', x => con(x, 45, true, 'ā', !a) + w(`M${x},85V95`, !a) + con(x, 95, false, 'b', b)) + `<text class="sch-big" x="178" y="95" text-anchor="middle">≡</text>`
        + net(220, 'a + b', x => con(x, 45, false, 'b', b) + w(`M${x},85V135`, b)) + '</svg>'; S.schematic();
      P[2].innerHTML = `levá žárovka ${nvb(L)}, pravá žárovka ${nvb(a || b)}` };
    draw(S.ui.controls(P[0], [chk('a', 'a = 1'), chk('b', 'b = 1', true)], draw));
  }
}

/* ---------- staircase light: two changeover contacts ---------- */
{ const P = parts('#fnStair', 3);
  if (P) {
    P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite'); const note = srcLine('#fnStair');
    const draw = ({ a, b, k }) => { const x = k === 'xnor', p1 = !a && (x ? !b : b), p2 = a && (x ? b : !b), L = p1 || p2;
      P[1].innerHTML = `<svg class="sch" viewBox="0 0 240 235" width="240" role="img" aria-label="Schodišťové zapojení dvou přepínacích kontaktů">`
        + kW('M100,10V25M60,45V25H140V45', true) + kDot(100, 25) + kCon(60, 45, true, 'ā', !a) + kCon(140, 45, false, 'a', a)
        + kW('M60,85V115', !a) + kW('M140,85V115', a) + kCon(60, 115, x, x ? 'b̄' : 'b', x ? !b : b) + kCon(140, 115, !x, x ? 'b' : 'b̄', x ? b : !b)
        + kW('M60,155V175H100', p1) + kW('M140,155V175H100', p2) + kW('M100,175V185', L) + kDot(100, 175) + `<use href="#sch-lamp" x="100" y="185" class="${L ? 'hot' : ''}"/></svg>`; S.schematic();
      P[2].innerHTML = `levá cesta ${nvb(p1)}, pravá cesta ${nvb(p2)}, žárovka ${nvb(L)}`;
      note.textContent = 'Zvýrazněné kontakty jsou sepnuté a vedou. ' + (x ? 'Levá cesta je ā·b̄, pravá a·b. Svítí při stejné poloze obou vypínačů.' : 'Levá cesta je ā·b, pravá a·b̄. Svítí při různé poloze vypínačů.') };
    draw(S.ui.controls(P[0], [chk('a', 'dole přepnuto (a = 1)'), chk('b', 'nahoře přepnuto (b = 1)', true), { id: 'k', label: 'Propojení', value: 'xor', options: [['xor', 'a ⊕ b'], ['xnor', 'opačné']] }], draw));
  }
}

/* ---------- truth table editor → canonical forms ---------- */
{ const P = parts('#fnForms', 2);
  if (P) {
    let y = [0, 1, 0, 0, 1, 0, 1, 0]; const neg = (i, n) => n ? `\\overline{x_${i}}` : `x_${i}`;
    P[0].className = 'scroll'; P[1].className = 'los-eq'; P[1].setAttribute('aria-live', 'polite');
    P[0].innerHTML = `<table class="truth"><thead><tr><th>s</th><th class="sep">\\(x_2\\)</th><th>\\(x_1\\)</th><th>\\(x_0\\)</th><th class="sep">y</th><th class="sep">do které formy</th></tr></thead><tbody>${y.map((_, s) => `<tr><td>${s}</td>${bits(s, 3).map((b, i) => `<td${i ? '' : ' class="sep"'}>${b}</td>`).join('')}<td class="sep"><button type="button" class="los-tg" data-s="${s}"></button></td><td class="sep"></td></tr>`).join('')}</tbody></table>`;
    const draw = () => { const one = [], zero = []; y.forEach((v, s) => (v ? one : zero).push(s));
      P[0].querySelectorAll('tbody tr').forEach((tr, s) => { tr.className = y[s] ? 'hi' : ''; const b = tr.querySelector('button'); b.textContent = y[s]; b.setAttribute('aria-label', `řádek ${s}, y = ${y[s]}, přepnout`); tr.lastElementChild.textContent = y[s] ? 'minterm do ÚDNF' : 'maxterm do ÚKNF' });
      const mi = s => bits(s, 3).map((b, i) => neg(2 - i, !b)).join('\\,'), ma = s => '(' + bits(s, 3).map((b, i) => neg(2 - i, b)).join('+') + ')';
      const four = (a, sep) => a.length > 4 ? `\\begin{aligned}&${a.slice(0, 4).join(sep)}\\\\&${sep}${a.slice(4).join(sep)}\\end{aligned}` : a.join(sep);
      P[1].innerHTML = `\\[ \\text{ÚDNF: }y=\\sum(${one.join(',')})=${one.length ? four(one.map(mi), '+') : '0'} \\]\\[ \\text{ÚKNF: }y=\\prod(${zero.join(',')})=${zero.length ? four(zero.map(ma), '\\cdot') : '1'} \\]`; S.typeset(P[1]) };
    P[0].addEventListener('click', e => { const b = e.target.closest('button'); if (b) { y[b.dataset.s] ^= 1; draw() } });
    S.typeset(P[0]); draw();
  }
}

/* ---------- majority function in four realisations ---------- */
{ const P = parts('#fnReal', 2);
  if (P) {
    const R = { nand: ['nand', 'nand', 'samé NAND (ze součtového tvaru)'], ao: ['and', 'or', 'AND a OR (součtový tvar)'], nor: ['nor', 'nor', 'samé NOR (ze součinového tvaru)'], oa: ['or', 'and', 'OR a AND (součinový tvar)'] };
    let svg;
    const draw = v => { const [g, f] = R[v.r]; if (svg) svg.sim.stop();
      svg = S.logic(P[1], { w: 500, h: 220, style: 'iec', sim: true, alt: 'Hlasování dva ze tří, ' + R[v.r][2], trace: ['a', 'b', 'c', ['g1', 'p₁'], ['g2', 'p₂'], ['g3', 'p₃'], 'y'],
        nodes: { a: { t: 'in', x: 60, y: 40, label: 'x₂', v: 1 }, b: { t: 'in', x: 60, y: 60, label: 'x₁', v: 1 }, c: { t: 'in', x: 60, y: 180, label: 'x₀' },
          pa: { t: 'pt', x: 90, y: 40 }, pb: { t: 'pt', x: 120, y: 60 }, pc: { t: 'pt', x: 150, y: 180 },
          g1: { t: g, x: 200, y: 50 }, g2: { t: g, x: 200, y: 110 }, g3: { t: g, x: 200, y: 170 }, gf: { t: f, n: 3, x: 330, y: 110 }, y: { t: 'out', x: 420, y: 110 } },
        wires: [['a', 'pa'], ['pa', 'g1.0'], ['pa', 'g2.0', { via: [[90, 100]] }], ['b', 'pb'], ['pb', 'g1.1'], ['pb', 'g3.0', { via: [[120, 160]] }],
          ['c', 'pc'], ['pc', 'g3.1'], ['pc', 'g2.1', { via: [[150, 120]] }], ['g1', 'gf.0', { mid: 300 }], ['g2', 'gf.1'], ['g3', 'gf.2', { mid: 300 }], ['gf', 'y']] }) };
    draw(S.ui.controls(P[0], [{ id: 'r', label: 'Realizace', value: 'nand', options: Object.entries(R).map(([k, x]) => [k, x[2]]) }], draw));
  }
}

/* exact two-level minimiser for up to 5 variables; cube {d: bits that vary (dropped variables), v: fixed bits}.
   Kept identical in guide.js and questions.js (the two pages share no subject script). */
const pc = x => { let c = 0; while (x) { c += x & 1; x >>= 1 } return c };
const has = (c, m) => (m & ~c.d) === c.v;
const cellsOf = (c, n) => [...Array(1 << n).keys()].filter(m => has(c, m));
const primesOf = (on, dc, n) => { const ok = new Set([...on, ...dc]), good = (d, v) => cellsOf({ d, v }, n).every(m => ok.has(m)), P = [];
  for (let d = 0; d < 1 << n; d++) for (let v = 0; v < 1 << n; v++) if (!(v & d) && good(d, v) && ![...Array(n).keys()].some(b => !(d >> b & 1) && good(d | 1 << b, v & ~(1 << b))) && on.some(m => has({ d, v }, m))) P.push({ d, v });
  return P.sort((a, b) => pc(b.d) - pc(a.d) || a.v - b.v) };
/* all covers with the fewest terms and then the fewest literals; fewest negations first (neg = bit value that is negated) */
const coversOf = (on, P, n, neg = 0) => { if (!on.length) return [[]];
  for (let k = 1; k <= P.length; k++) { const R = []; (function go(i, s) { if (s.length === k) { if (on.every(m => s.some(c => has(c, m)))) R.push(s); return } for (let j = i; j < P.length; j++) go(j + 1, [...s, P[j]]) })(0, []);
    if (R.length) { const lit = s => s.reduce((a, c) => a + n - pc(c.d), 0), ng = s => s.reduce((a, c) => a + (neg ? pc(c.v) : n - pc(c.d) - pc(c.v)), 0), b = Math.min(...R.map(lit)); return R.filter(s => lit(s) === b).sort((p, q) => ng(p) - ng(q)) } } };
/* TeX of a cube: product (loop of ones) or sum (loop of zeros, knf) */
const termTex = (c, n, knf) => { const L = []; for (let b = n - 1; b >= 0; b--) if (!(c.d >> b & 1)) L.push((c.v >> b & 1) === (knf ? 1 : 0) ? `\\overline{x_${b}}` : `x_${b}`); return L.length ? L.join(knf ? '+' : '\\,') : knf ? '0' : '1' };
const formTex = (s, n, knf) => !s.length ? (knf ? '1' : '0') : knf && s.length > 1 ? s.map(c => pc(c.d) < n - 1 ? `(${termTex(c, n, 1)})` : termTex(c, n, 1)).join('\\,') : s.map(c => termTex(c, n, knf)).join('+');
const cubeStr = (c, n) => [...Array(n)].map((_, i) => { const b = n - 1 - i; return c.d >> b & 1 ? '-' : c.v >> b & 1 }).join('');

/* Zpět / Krok / Reset bar; draw(i) for i = 0 … total() */
const stepper = (host, total, draw) => { let i = 0; const bar = host.appendChild(document.createElement('div')); bar.className = 'sim-bar';
  const go = k => { i = Math.max(0, Math.min(total(), k)); draw(i); back.disabled = !i; next.disabled = i === total(); st.innerHTML = `krok ${S.nv(i, 0)} / ${S.nv(total(), 0)}` };
  const B = (t, f) => { const b = bar.appendChild(document.createElement('button')); b.type = 'button'; b.textContent = t; b.onclick = f; return b };
  const back = B('Zpět', () => go(i - 1)), next = B('Krok', () => go(i + 1)); B('Reset', () => go(0));
  const st = bar.appendChild(document.createElement('span')); st.className = 'sim-t'; return go };
/* clickable map that also works from the keyboard */
const mapBtn = (host, spec) => { const at = [...host.querySelectorAll('.km-click')].indexOf(document.activeElement); S.kmap(host, spec);
  host.querySelectorAll('.km-click').forEach((r, k) => { r.setAttribute('tabindex', '0'); r.setAttribute('role', 'button'); r.setAttribute('aria-label', `pole mapy s hodnotou ${r.nextSibling.textContent}`);
    r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); r.dispatchEvent(new MouseEvent('click')) } }); if (k === at) r.focus() }) };
const XS = n => ['x₄', 'x₃', 'x₂', 'x₁', 'x₀'].slice(5 - n);
const split = str => { const on = [], dc = [], off = []; [...str].forEach((c, m) => (c === '1' ? on : c === '0' ? off : dc).push(m)); return { on, dc, off } };
const poli = k => k === 1 ? '1 pole' : k < 5 ? k + ' pole' : k + ' polí';

/* ---------- neighbours in the map ---------- */
{ const P = parts('#mnNeigh', 3);
  if (P) {
    let at = 0; P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const draw = v => { const n = v.n; at %= 1 << n; const nb = [...Array(n).keys()].map(b => at ^ 1 << b).sort((a, b) => a - b);
      mapBtn(P[1], { vars: XS(n), values: '0'.repeat(1 << n).replace(/0/g, (_, i) => i === at ? '1' : '0'), idx: true, hot: [at, ...nb], onCell: m => { at = m; draw(v) }, alt: `Sousedé pole ${at}` });
      P[2].innerHTML = `pole ${S.nv(at, 0, { w: 2 })} sousedí s poli ${nb.map(x => S.nv(x, 0, { w: 2 })).join(' ')}` };
    const v = S.ui.controls(P[0], [{ id: 'n', label: 'Počet proměnných', value: 4, options: [[3, '3'], [4, '4'], [5, '5']] }], draw); draw(v);
  }
}

/* ---------- stepping through the loops ---------- */
{ const P = parts('#mnMap', 2);
  if (P) {
    const F = { ex: ['příklad kapitoly', '1010000111110001'], dc: ['BCD větší než 4, neurčené stavy', '0000011111xxxxxx'], bcd: ['BCD větší než 4, místo X nuly', '0000011111000000'] };
    P[1].className = 'g2'; P[1].innerHTML = '<div class="scroll"></div><div><div class="los-eq"></div><p class="los-step" aria-live="polite"></p></div>';
    const map = P[1].firstChild, eq = P[1].querySelector('.los-eq'), tx = P[1].querySelector('.los-step'); let v, pr, sol, on;
    const load = () => { const s = split(F[v.f][1]); on = v.k ? s.off : s.on; pr = primesOf(on, s.dc, 4); sol = coversOf(on, pr, 4, v.k)[0]; go(0) };
    const draw = i => { const c = sol[i - 1], x = XS(4);
      S.kmap(map, { vars: x, f: 'y', values: F[v.f][1], idx: true, groups: sol.slice(0, i).map((q, j) => ({ cells: cellsOf(q, 4), c: j + 1 })), hot: c ? cellsOf(c, 4) : [], alt: 'Karnaughova mapa, krok ' + i });
      eq.innerHTML = `\\[ y=${i ? (v.k ? sol.slice(0, i).map(q => pc(q.d) < 3 ? `(${termTex(q, 4, 1)})` : termTex(q, 4, 1)).join('\\,') : formTex(sol.slice(0, i), 4, 0)) : '\\;?'}${i && i < sol.length ? (v.k ? '\\cdots' : '+\\cdots') : ''} \\]`; S.typeset(eq);
      if (!c) { tx.innerHTML = `Hledej smyčky z ${v.k ? 'nul' : 'jedniček'}. Začni polem, které má nejmíň možností.`; return }
      const ch = [], st = []; x.forEach((nm, k) => (c.d >> (3 - k) & 1 ? ch.push(nm) : st.push(`${nm} = ${c.v >> (3 - k) & 1}`)));
      const only = on.filter(m => pr.filter(q => has(q, m)).length === 1 && has(c, m));
      tx.innerHTML = `Smyčka má ${poli(1 << pc(c.d))}. Stálé hodnoty: ${st.join(', ')}.${ch.length ? ` Vypadne: ${ch.join(', ')}.` : ''}<br>${only.length ? `Nesporná: pole ${only.join(', ')} jiná největší smyčka nepokryje.` : 'Dokrývá zbylá pole.'}${i === sol.length ? '<br><b>Hotovo</b>, všechna pole jsou pokrytá.' : ''}` };
    v = S.ui.controls(P[0], [{ id: 'f', label: 'Funkce', value: 'ex', options: Object.entries(F).map(([k, q]) => [k, q[0]]) }, { id: 'k', label: 'Tvar', value: 0, options: [[0, 'MDNF (z jedniček)'], [1, 'MKNF (z nul)']] }], () => load());
    const go = stepper($('#mnMap'), () => sol.length, draw); load();
  }
}

/* ---------- own function ---------- */
{ const P = parts('#mnTrain', 3);
  if (P) {
    let val = [...'0110011000x1101x'], n = 4, k = 0, show = false;
    P[1].className = 'scroll'; P[2].className = 'los-eq los-step'; P[2].setAttribute('aria-live', 'polite');
    const draw = () => { const s = split(val.join('')), on = k ? s.off : s.on, sol = coversOf(on, primesOf(on, s.dc, n), n, k), a = sol[0];
      mapBtn(P[1], { vars: XS(n), f: 'y', values: val.join(''), idx: true, groups: show ? a.map(c => ({ cells: cellsOf(c, n) })) : [], onCell: m => { val[m] = { 0: '1', 1: 'x', x: '0' }[val[m]]; draw() }, alt: 'Vlastní Karnaughova mapa' });
      P[2].innerHTML = show ? `\\[ y=${formTex(a, n, k)} \\]<p class="src">Počet stejně krátkých řešení: ${sol.length}.</p>` : '<p class="src">Najdi řešení sám a pak ho zobraz.</p>'; S.typeset(P[2]) };
    const v = S.ui.controls(P[0], [{ id: 'n', label: 'Počet proměnných', value: 4, options: [[3, '3'], [4, '4']] }, { id: 'k', label: 'Tvar', value: 0, options: [[0, 'MDNF (z jedniček)'], [1, 'MKNF (z nul)']] }, chk('s', 'zobrazit řešení')],
      (q, id) => { k = q.k; show = q.s; if (id === 'n') { n = q.n; val = Array(1 << n).fill('0') } draw() });
    const bar = $('#mnTrain').appendChild(document.createElement('div')); bar.className = 'sim-bar';
    for (const [t, f] of [['Náhodná funkce', () => { val = val.map(() => { const r = Math.random(); return r < .45 ? '1' : r < .85 ? '0' : 'x' }) }], ['Vymazat', () => { val = val.map(() => '0') }]]) { const b = bar.appendChild(document.createElement('button')); b.type = 'button'; b.textContent = t; b.onclick = () => { f(); draw() } }
    draw();
  }
}

/* ---------- Quine–McCluskey ---------- */
{ const P = parts('#mnQm', 2);
  if (P) {
    const F = { ex: ['příklad kapitoly', '1010000111110001'], dc: ['BCD větší než 4, neurčené stavy', '0000011111xxxxxx'], cy: ['bez nesporných implikantů, 3 proměnné', '11100111'] };
    P[1].innerHTML = '<p class="los-step" aria-live="polite"></p><div class="scroll"><div class="los-qm"></div></div>'; const tx = P[1].firstChild, out = P[1].querySelector('.los-qm');
    let v, n, on, dc, cols, pr, ess, rest, sol; const key = c => c.d + ',' + c.v;
    const load = () => { const str = F[v.f][1]; ({ on, dc } = split(str)); n = Math.log2(str.length); cols = [[...on, ...dc].map(m => ({ d: 0, v: m }))];
      for (;;) { const cur = cols[cols.length - 1], nx = new Map(); for (const a of cur) for (const b of cur) if (a.d === b.d && pc(b.v) === pc(a.v) + 1 && pc(a.v ^ b.v) === 1) { a.use = b.use = true; const c = { d: a.d | (a.v ^ b.v), v: a.v & b.v }; nx.set(key(c), c) } if (!nx.size) break; cols.push([...nx.values()]) }
      const uns = cols.flat().filter(c => !c.use); pr = primesOf(on, dc, n).filter(p => uns.some(q => key(q) === key(p))); pr.forEach((p, i) => p.L = 'ABCDEFGHIJKL'[i]);
      ess = pr.filter(p => on.some(m => has(p, m) && pr.filter(q => has(q, m)).length === 1)); rest = on.filter(m => !ess.some(p => has(p, m))); sol = coversOf(on, pr, n); go(0) };
    const total = () => cols.length + 2;
    const colT = (c, i, done) => { const g = [...c].sort((a, b) => pc(a.v) - pc(b.v) || a.v - b.v); let last = null;
      return `<div><h4>${i ? `Po ${i}. slučování` : 'Seřazené mintermy'}</h4><table class="truth"><thead><tr><th>jedniček</th><th class="sep">term</th><th>pokrývá</th><th class="sep">spojeno ✓</th></tr></thead><tbody>${g.map(q => { const k = pc(q.v), f = k !== last; last = k; const L = done && !q.use && pr.find(p => key(p) === key(q)); return `<tr${L ? ' class="hi"' : ''}><td>${f ? k : ''}</td><td class="sep">${cubeStr(q, n)}</td><td>${cellsOf(q, n).join(', ')}</td><td class="sep">${done ? q.use ? '✓' : L ? L.L : '×' : ''}</td></tr>` }).join('')}</tbody></table></div>` };
    const cov = (rows, c, mark) => `<div><h4>Tabulka pokrytí</h4><table class="truth"><thead><tr><th></th><th>term</th>${c.map((m, i) => `<th${i ? '' : ' class="sep"'}>${m}</th>`).join('')}</tr></thead><tbody>${rows.map(p => `<tr${mark.includes(p) ? ' class="hi"' : ''}><td><b>${p.L}</b></td><td>${cubeStr(p, n)}</td>${c.map((m, i) => `<td${i ? '' : ' class="sep"'}>${has(p, m) ? '●' : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const draw = i => { const K = cols.length;
      if (i < K) { out.innerHTML = cols.slice(0, i + 1).map((c, j) => colT(c, j, j < i)).join('');
        tx.innerHTML = i ? `<b>Slučování ${i}.</b> Spojily se řádky ze sousedních skupin, které se liší v jednom bitu. Spojené mají ✓.` : `<b>Seřazení.</b> Mintermy jsou ve skupinách podle počtu jedniček.${dc.length ? ` Neurčené stavy ${dc.join(', ')} se slučování účastní také.` : ''}` }
      else if (i === K) { out.innerHTML = cols.map((c, j) => colT(c, j, true)).join(''); tx.innerHTML = '<b>Konec slučování.</b> Dál už spojit nejde nic. Zvýrazněné řádky bez ✓ jsou přímé implikanty a dostaly písmena.' }
      else if (i === K + 1) { out.innerHTML = cov(pr, on, ess); tx.innerHTML = (ess.length ? `<b>Nesporné implikanty: ${ess.map(p => p.L).join(', ')}.</b> Jako jediné pokrývají některý sloupec (${on.filter(m => pr.filter(q => has(q, m)).length === 1).join(', ')}).` : '<b>Žádný nesporný implikant.</b> Každý sloupec má aspoň dvě značky.') + (dc.length ? ' Neurčené stavy ve sloupcích nejsou, pokrýt se nemusí.' : '') }
      else { out.innerHTML = (rest.length ? cov(pr.filter(p => !ess.includes(p)), rest, []) : '') + `<div class="los-eq">${sol.map(s => `\\[ y=${s.map(p => p.L).join('+')}=${formTex(s, n, 0)} \\]`).join('')}</div>`; S.typeset(out);
        tx.innerHTML = rest.length ? `<b>Zbylé pokrytí.</b> Zbývají sloupce ${rest.join(', ')}. Stejně krátká řešení: ${sol.length}.` : `<b>Hotovo.</b> Nesporné implikanty pokryly všechny sloupce.${pr.length > ess.length ? ` ${pr.filter(p => !ess.includes(p)).map(p => p.L).join(', ')} je zbytečný.` : ''}` } };
    v = S.ui.controls(P[0], [{ id: 'f', label: 'Funkce', value: 'ex', options: Object.entries(F).map(([k, q]) => [k, q[0]]) }], () => load());
    const go = stepper($('#mnQm'), total, draw); load();
  }
}

/* ==================== 3. combinational blocks ==================== */
/* AND per address, address on vertical rails; extra(i) = third input of gate i */
const rows = [0, 1, 2, 3].map(i => 60 + 70 * i);
const addrRails = (a1, a0) => { const nodes = { a1: { t: 'in', x: 60, y: 40, label: a1 }, a0: { t: 'in', x: 60, y: 60, label: a0 } }, wires = [];
  rows.forEach((y, i) => { nodes['g' + i] = { t: 'and', x: 180, y, n: 3, neg: [i < 2 && 0, !(i & 1) && 1].filter(q => q !== false) };
    [['a1', 100, y - 20], ['a0', 120, y]].forEach(([k, x, yy], j) => { if (i < 3) nodes[k + 'p' + i] = { t: 'pt', x, y: yy }; const from = i ? k + 'p' + (i - 1) : k; if (i < 3) { wires.push([from, k + 'p' + i], [k + 'p' + i, `g${i}.${j}`]) } else wires.push([from, `g${i}.${j}`, { via: [[x, yy]] }]) }) });
  return { nodes, wires } };

/* ---------- decoder 1 of 4 with enable ---------- */
{ const h = $('#blDec');
  if (h) { const { nodes, wires } = addrRails('x₁', 'x₀'); Object.assign(nodes, { E: { t: 'in', x: 60, y: 80, v: 1 } }); nodes.a1.v = 1;
    rows.forEach((y, i) => { nodes['y' + i] = { t: 'out', x: 280, y, label: 'y' + '₀₁₂₃'[i] }; wires.push(['g' + i, 'y' + i]); if (i < 3) nodes['Ep' + i] = { t: 'pt', x: 140, y: y + 20 }; const from = i ? 'Ep' + (i - 1) : 'E'; if (i < 3) wires.push([from, 'Ep' + i], ['Ep' + i, `g${i}.2`]); else wires.push([from, 'g3.2', { via: [[140, y + 20]] }]) });
    S.logic(h, { w: 380, h: 310, style: 'iec', sim: true, trace: ['a1', 'a0', 'E', 'y0', 'y1', 'y2', 'y3'], nodes, wires, alt: 'Dekodér 1 ze 4 s povolovacím vstupem E' }) }
}
/* ---------- multiplexer 4 : 1 ---------- */
{ const h = $('#blMux');
  if (h) { const { nodes, wires } = addrRails('a₁', 'a₀'); nodes.a0.v = 1;
    rows.forEach((y, i) => { nodes['x' + i] = { t: 'in', x: 60, y: y + 20, label: 'x' + '₀₁₂₃'[i], v: i & 1 }; wires.push(['x' + i, `g${i}.2`], ['g' + i, 'or.' + i, { mid: i % 3 ? 262 : 280 }]) });
    nodes.or = { t: 'or', x: 300, y: 165, n: 4 }; nodes.y = { t: 'out', x: 380, y: 165 }; wires.push(['or', 'y']);
    S.logic(h, { w: 440, h: 310, style: 'iec', sim: true, trace: ['a1', 'a0', 'x0', 'x1', 'x2', 'x3', 'y'], nodes, wires, alt: 'Multiplexor 4 : 1 z hradel AND a OR' }) }
}
/* ---------- barrel shifter: 3 rows of 2 : 1 multiplexers, arithmetic shift right ---------- */
{ const P = parts('#blShift', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite'); const note = srcLine('#blShift'), X = b => 170 + 60 * (7 - b), Y = [30, 100, 185, 300];
    const draw = v => { const rows = [bits(v.d & 255, 8).reverse()], sel = [0, 1, 2].map(j => v.s >> j & 1), src = (b, j) => Math.min(7, b + (1 << j)); sel.forEach((on, j) => rows.push(rows[j].map((_, b) => rows[j][on ? src(b, j) : b])));
      const line = (j, from, to, on) => `<path class="${on ? 'dg-acc' : 'dg-wire thin'}" d="M${X(from)},${Y[j] + 13}L${X(to)},${Y[j + 1] - 13}"/>`, B = [0, 1, 2, 3, 4, 5, 6, 7];
      const path = on => sel.map((s, j) => B.map(b => on ? line(j, s ? src(b, j) : b, b, 1) : line(j, s ? b : src(b, j), b, 0)).join('')).join('');
      P[1].innerHTML = `<svg class="dg los-shift" viewBox="0 -6 620 326" width="620" style="min-width:560px" role="img" aria-label="Posouvač ze tří stupňů po osmi multiplexorech">${path(0) + path(1)}${B.map(b => `<text x="${X(b)}" y="10" text-anchor="middle">${b}</text>`).join('')}${rows.map((r, j) => `<text x="8" y="${Y[j] + 5}">${j ? `o ${1 << j - 1}: s${'₀₁₂'[j - 1]} = ${sel[j - 1]}` : 'vstup d'}</text>` + r.map((q, b) => `<rect class="${q ? 'on' : 'off'}" x="${X(b) - 17}" y="${Y[j] - 13}" width="34" height="26"/><text x="${X(b)}" y="${Y[j] + 5}" text-anchor="middle">${q}</text>`).join('')).join('')}</svg>`;
      P[2].innerHTML = `d = ${S.nv(v.d, 0, { sign: true, w: 4 })}, po posunu o ${S.nv(v.s, 0)} je y = ${S.nv(v.d >> v.s, 0, { sign: true, w: 4 })}` };
    note.textContent = 'Každý čtvereček pod horní řadou je multiplexor 2 : 1. Vedou do něj dva vodiče, zvýrazněný je ten, který vybírá řídicí bit.';
    draw(S.ui.controls(P[0], [{ id: 'd', label: 'Číslo d', min: -128, max: 127, step: 1, value: -90 }, { id: 's', label: 'Posun s', min: 0, max: 7, step: 1, value: 5 }], draw));
  }
}

/* ---------- priority encoder 4 → 2 ---------- */
{ const h = $('#blPri');
  if (h) S.logic(h, { w: 400, h: 285, style: 'iec', sim: true, trace: ['x3', 'x2', 'x1', 'x0', 'y1', 'y0', 'z'], alt: 'Prioritní kodér 4 na 2 s výstupem platnosti',
    nodes: { x3: { t: 'in', x: 60, y: 40, label: 'x₃' }, x2: { t: 'in', x: 60, y: 60, label: 'x₂', v: 1 }, x1: { t: 'in', x: 60, y: 160, label: 'x₁', v: 1 }, x0: { t: 'in', x: 60, y: 260, label: 'x₀' },
      o1: { t: 'or', x: 260, y: 50 }, n: { t: 'and', x: 170, y: 150, neg: [0] }, o0: { t: 'or', x: 260, y: 130 }, oz: { t: 'or', x: 260, y: 230, n: 4 },
      a: { t: 'pt', x: 100, y: 40 }, b: { t: 'pt', x: 100, y: 120 }, c: { t: 'pt', x: 120, y: 60 }, d: { t: 'pt', x: 120, y: 140 }, e: { t: 'pt', x: 140, y: 160 },
      y1: { t: 'out', x: 350, y: 50, label: 'y₁' }, y0: { t: 'out', x: 350, y: 130, label: 'y₀' }, z: { t: 'out', x: 350, y: 230 } },
    wires: [['x3', 'a'], ['a', 'o1.0'], ['a', 'b'], ['b', 'o0.0'], ['b', 'oz.0', { via: [[100, 200]] }], ['x2', 'c'], ['c', 'o1.1'], ['c', 'd'], ['d', 'n.0'], ['d', 'oz.1', { via: [[120, 220]] }],
      ['x1', 'e'], ['e', 'n.1'], ['e', 'oz.2', { via: [[140, 240]] }], ['x0', 'oz.3'], ['n', 'o0.1', { mid: 245 }], ['o1', 'y1'], ['o0', 'y0'], ['oz', 'z']] });
}
/* ---------- 2-bit comparator ---------- */
{ const h = $('#blCmp');
  if (h) S.logic(h, { w: 690, h: 280, style: 'iec', sim: true, trace: ['a1', 'a0', 'b1', 'b0', 'G', 'L', 'Q'], alt: 'Komparátor dvou dvoubitových čísel',
    nodes: { a1: { t: 'in', x: 60, y: 40, label: 'a₁', v: 1 }, b1: { t: 'in', x: 60, y: 60, label: 'b₁', v: 1 }, a0: { t: 'in', x: 60, y: 170, label: 'a₀', v: 1 }, b0: { t: 'in', x: 60, y: 190, label: 'b₀' },
      g1: { t: 'and', x: 200, y: 50, neg: [1] }, e1: { t: 'xnor', x: 200, y: 110 }, g0: { t: 'and', x: 310, y: 170, n: 3, neg: [2] }, e0: { t: 'xnor', x: 200, y: 240 },
      gt: { t: 'or', x: 420, y: 100 }, eq: { t: 'and', x: 420, y: 230 }, lt: { t: 'nor', x: 530, y: 170 },
      p1: { t: 'pt', x: 100, y: 40 }, p2: { t: 'pt', x: 120, y: 60 }, p3: { t: 'pt', x: 140, y: 170 }, p4: { t: 'pt', x: 160, y: 190 }, p5: { t: 'pt', x: 285, y: 150 }, p6: { t: 'pt', x: 505, y: 100 }, p7: { t: 'pt', x: 505, y: 230 },
      G: { t: 'out', x: 610, y: 100, label: 'A > B' }, L: { t: 'out', x: 610, y: 170, label: 'A < B' }, Q: { t: 'out', x: 610, y: 230, label: 'A = B' } },
    wires: [['a1', 'p1'], ['p1', 'g1.0'], ['p1', 'e1.0', { via: [[100, 100]] }], ['b1', 'p2'], ['p2', 'g1.1'], ['p2', 'e1.1', { via: [[120, 120]] }], ['a0', 'p3'], ['p3', 'g0.1'], ['p3', 'e0.0', { via: [[140, 230]] }], ['b0', 'p4'], ['p4', 'g0.2'], ['p4', 'e0.1', { via: [[160, 250]] }],
      ['e1', 'p5', { via: [[285, 110]] }], ['p5', 'g0.0'], ['p5', 'eq.0', { via: [[285, 220]] }], ['e0', 'eq.1'], ['g1', 'gt.0', { mid: 390 }], ['g0', 'gt.1', { mid: 395 }],
      ['gt', 'p6'], ['p6', 'G'], ['p6', 'lt.0', { via: [[505, 160]] }], ['eq', 'p7'], ['p7', 'Q'], ['p7', 'lt.1', { via: [[505, 180]] }], ['lt', 'L']] });
}

/* ---------- any function with a multiplexer or a decoder ---------- */
{ const P = parts('#blFn', 3);
  if (P) {
    const y = [...'1010000111110001'].map(Number), D = i => ({ '00': ['0', '0'], '11': ['1', '1'], '01': ['x₀', 'x_0'], '10': ['x̄₀', '\\overline{x_0}'] })['' + y[2 * i] + y[2 * i + 1]];
    P[0].className = 'g2'; P[0].innerHTML = '<div class="scroll"></div><div class="fig"></div>'; P[1].className = 'los-step'; P[2].className = 'scroll'; P[1].setAttribute('aria-live', 'polite'); const [tb, fig] = P[0].children;
    tb.innerHTML = `<table class="truth"><thead><tr><th>\\(x_3x_2x_1\\)</th><th class="sep">y pro \\(x_0=0\\)</th><th>y pro \\(x_0=1\\)</th><th class="sep">vstup MUX</th></tr></thead><tbody>${[...Array(8).keys()].map(i => `<tr><td>${bits(i, 3).join('')}</td>${[0, 1].map(b => `<td${b ? '' : ' class="sep"'}><button type="button" class="los-tg" data-m="${2 * i + b}"></button></td>`).join('')}<td class="sep"></td></tr>`).join('')}</tbody></table>`; S.typeset(tb);
    const draw = () => { tb.querySelectorAll('button').forEach(b => { const m = +b.dataset.m; b.textContent = y[m]; b.setAttribute('aria-label', `řádek ${m}, y = ${y[m]}, přepnout`) });
      const nodes = { M: { t: 'box', x: 150, y: 10, w: 100, title: 'MUX', l: [0, 1, 2, 3, 4, 5, 6, 7].map(i => 'D' + i), b: ['A2', 'A1', 'A0'], r: ['Y'] }, y: { t: 'out', x: 300, y: 38 } }, wires = [['M.Y', 'y']];
      for (let i = 0; i < 8; i++) { nodes['d' + i] = { t: 'in', x: 90, y: 38 + 20 * i, label: D(i)[0] }; wires.push(['d' + i, 'M.D' + i]) }
      ['x₃', 'x₂', 'x₁'].forEach((n, i) => { nodes['a' + i] = { t: 'in', x: 90, y: 275 - 20 * i, label: n }; wires.push(['a' + i, 'M.A' + (2 - i), { via: [[170 + 20 * i, 275 - 20 * i]] }]) });
      S.logic(fig, { w: 330, h: 290, style: 'iec', nodes, wires, alt: 'Funkce realizovaná multiplexorem 8 : 1' });
      tb.querySelectorAll('tbody tr').forEach((r, i) => { r.lastChild.innerHTML = `D${i} = \\(${D(i)[1]}\\)` }); S.typeset(tb);
      S.wave(P[2], { cell: 30, labelW: 40, signals: ['x₃', 'x₂', 'x₁', 'x₀', 'y'].map((name, i) => ({ name, c: i + 1, d: y.map((q, m) => i < 4 ? bits(m, 4)[i] : q).join('') })) });
      const on = y.map((v, m) => v ? m : -1).filter(m => m >= 0);
      P[1].innerHTML = `<p><b>Dekodérem 1 ze 16:</b> ${!on.length ? 'funkce je stále 0, dekodér není potřeba.' : on.length === 16 ? 'funkce je stále 1, dekodér není potřeba.' : `sečti hradlem OR výstupy ${on.join(', ')}.${on.length > 8 ? ` Úspornější je hradlo NOR s výstupy ${y.map((v, m) => v ? -1 : m).filter(m => m >= 0).join(', ')}.` : ''}`}</p>` };
    tb.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { y[b.dataset.m] ^= 1; draw() } }); draw();
  }
}

/* ---------- seven-segment display ---------- */
{ const P = parts('#blSeg', 2);
  if (P) {
    const SEG = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'], R = { a: [42, 24, 50, 10, 67, 18], b: [94, 36, 10, 44, 114, 62], c: [94, 92, 10, 44, 114, 118], d: [42, 138, 50, 10, 67, 162], e: [30, 92, 10, 44, 20, 118], f: [30, 36, 10, 44, 20, 62], g: [42, 81, 50, 10, 67, 76] };
    P[1].className = 'g2'; P[1].innerHTML = '<div class="dg-host"></div><div class="scroll"></div>';
    const draw = v => { const on = SEG[v.d], b = bits(v.d, 4);
      P[1].firstChild.innerHTML = `<svg class="dg los-seg" viewBox="0 0 134 170" width="200" role="img" aria-label="Číslice ${v.d} na sedmisegmentovém displeji">${Object.entries(R).map(([k, r]) => `<rect class="${on.includes(k) ? 'on' : 'off'}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="4"/><text class="dg-lbl" x="${r[4]}" y="${r[5]}" text-anchor="middle">${k}</text>`).join('')}</svg>`;
      P[1].lastChild.innerHTML = `<p>vstup x₃x₂x₁x₀ = <b class="nv">${b.join('')}</b></p><table class="truth"><thead><tr><th>segment</th><th class="sep">svítí</th><th class="sep">úroveň na vývodu</th></tr></thead><tbody>${[...'abcdefg'].map(k => `<tr${on.includes(k) ? ' class="hi"' : ''}><td>${k}</td><td class="sep">${on.includes(k) ? 'ano' : 'ne'}</td><td class="sep">${+(on.includes(k) !== !!v.a)}</td></tr>`).join('')}</tbody></table>` };
    draw(S.ui.controls(P[0], [{ id: 'd', label: 'Číslice', value: 2, options: [...Array(10).keys()].map(i => [i, String(i)]) }, { id: 'a', label: 'Displej', value: 1, options: [[1, 'společná anoda'], [0, 'společná katoda']] }], draw));
  }
}

/* ==================== 4. binary arithmetic ==================== */
const bin = (v, n) => bits(v & (1 << n) - 1, n).join(''), sgn = (v, n) => (v &= (1 << n) - 1) >> (n - 1) ? v - (1 << n) : v, SUB = '₀₁₂₃₄₅₆';

/* ---------- number circle: 4-bit addition and subtraction ---------- */
{ const P = parts('#arRing', 3);
  if (P) {
    P[1].className = 'g2'; P[1].innerHTML = '<div class="dg-host"></div><div class="scroll"></div>'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const pt = (k, r) => [170 + r * Math.sin(k * Math.PI / 8), 160 - r * Math.cos(k * Math.PI / 8)], L = (k, r0, r1) => `M${pt(k, r0)}L${pt(k, r1)}`;
    const draw = v => { const a = v.a & 15, b = v.b & 15, y = v.m ? ~b & 15 : b, s = a + y + v.m, r = s & 15, c4 = s >> 4, c3 = (a & 7) + (y & 7) + v.m >> 3, step = v.m ? -v.b : v.b, exact = v.a + step;
      const [x0, y0] = pt(v.a, 104), [x1, y1] = pt(exact, 104);
      P[1].firstChild.innerHTML = `<svg class="dg los-ring" viewBox="0 0 340 320" width="340" role="img" aria-label="Kruh čtyřbitových čísel: z ${v.a} na ${sgn(r, 4)}"><path class="dg-wire thin dash" d="${L(7.5, 50, 122)}"/><path class="dg-wire thin dash" d="${L(15.5, 50, 122)}"/>`
        + `<path class="arc" d="M${x0},${y0}A104,104 0 0 ${step < 0 ? 0 : 1} ${x1},${y1}"/>`
        + [...Array(16).keys()].map(k => { const [x, yy] = pt(k, 104), [u, w] = pt(k, 80), [o, q] = pt(k, 134); return `<circle class="${k === r ? 's' : k === a ? 'a' : 'n'}" cx="${x}" cy="${yy}" r="${k === r || k === a ? 7 : 4}"/><text class="dg-txt halo" x="${u}" y="${w + 5}" text-anchor="middle">${S.num(sgn(k, 4), 0)}</text><text class="dg-lbl" x="${o}" y="${q + 4}" text-anchor="middle">${bin(k, 4)}</text>` }).join('') + '</svg>';
      const row = (n, x, u, w, hi) => `<tr${hi ? ' class="hi"' : ''}><td>${n}</td>${[...x].map((q, i) => `<td${i ? '' : ' class="sep"'}>${q}</td>`).join('')}<td class="sep">${u}</td><td>${w}</td></tr>`, dec = (n, x, hi) => row(n, bin(x, 4), x, S.num(sgn(x, 4), 0), hi);
      P[1].lastChild.innerHTML = `<table class="truth"><thead><tr><th></th><th class="sep" colspan="4">bity</th><th class="sep">bez znaménka</th><th>se znaménkem</th></tr></thead><tbody>${dec('A', a)}${dec('B', b)}${row(v.m ? 'přičítá se B̄' : 'přičítá se B', bin(y, 4), '', '')}${row('C₀', '   ' + v.m, '', '')}${dec('výsledek', r, 1)}</tbody></table><p class="src">Modrý bod je A, barevný oblouk je posun a na jeho konci je výsledek.</p>`;
      P[2].innerHTML = `C₄ = ${nvb(c4)}, C₃ = ${nvb(c3)}, přetečení V = ${nvb(c4 ^ c3)}, přesný výsledek se znaménkem ${S.nv(exact, 0, { sign: true, w: 3 })}, ve čtyřech bitech ${S.nv(sgn(r, 4), 0, { sign: true, w: 3 })}` };
    draw(S.ui.controls(P[0], [{ id: 'm', label: 'Operace', value: 1, options: [[0, 'A + B'], [1, 'A − B']] }, { id: 'a', label: 'A', min: -8, max: 7, step: 1, value: -6 }, { id: 'b', label: 'B', min: -8, max: 7, step: 1, value: 5 }], draw));
  }
}

/* ---------- full adder from two half adders ---------- */
{ const h = $('#arFa');
  if (h) S.logic(h, { w: 560, h: 200, style: 'iec', sim: true, trace: ['A', 'B', 'C', 'S', 'D'], alt: 'Úplná sčítačka ze dvou polovičních a hradla OR',
    nodes: { A: { t: 'in', x: 60, y: 40, label: 'Aₙ', v: 1 }, B: { t: 'in', x: 60, y: 60, label: 'Bₙ' }, C: { t: 'in', x: 60, y: 110, label: 'Cₙ', v: 1 },
      x1: { t: 'xor', x: 150, y: 50 }, a1: { t: 'and', x: 150, y: 165 }, x2: { t: 'xor', x: 290, y: 60 }, a2: { t: 'and', x: 290, y: 120 }, o: { t: 'or', x: 400, y: 140 },
      p1: { t: 'pt', x: 100, y: 40 }, p2: { t: 'pt', x: 120, y: 60 }, p3: { t: 'pt', x: 230, y: 50 }, p4: { t: 'pt', x: 255, y: 110 },
      S: { t: 'out', x: 490, y: 60, label: 'Sₙ' }, D: { t: 'out', x: 490, y: 140, label: 'Cₙ₊₁' } },
    wires: [['A', 'p1'], ['p1', 'x1.0'], ['p1', 'a1.0', { via: [[100, 155]] }], ['B', 'p2'], ['p2', 'x1.1'], ['p2', 'a1.1', { via: [[120, 175]] }], ['x1', 'p3'], ['p3', 'x2.0'], ['p3', 'a2.1', { via: [[230, 130]] }],
      ['C', 'p4'], ['p4', 'x2.1', { via: [[255, 70]] }], ['p4', 'a2.0'], ['a2', 'o.0', { mid: 375 }], ['a1', 'o.1', { mid: 375 }], ['x2', 'S'], ['o', 'D']] });
}

/* ---------- 4-bit adder / subtractor with ripple carry ---------- */
{ const h = $('#arAdd');
  if (h) {
    const nodes = { M: { t: 'in', x: 60, y: 20, v: 1 }, m: { t: 'pt', x: 100, y: 20 } }, wires = [['M', 'm'], ['m', 'F0.Ci', { via: [[240, 20], [240, 68]] }]];
    const fa = i => { if ([i.Ci, i.A, i.B].some(q => q !== 0 && q !== 1)) return {}; const s = i.Ci + i.A + i.B; return { S: s & 1, C: s >> 1 } };
    for (let i = 0; i < 4; i++) { const y = 40 + 120 * i, last = i === 3;
      Object.assign(nodes, { ['a' + i]: { t: 'in', x: 60, y: y + 28, label: 'a' + SUB[i], v: 3 >> i & 1 }, ['b' + i]: { t: 'in', x: 60, y: y + 58, label: 'b' + SUB[i], v: 7 >> i & 1 },
        ['x' + i]: { t: 'xor', x: 150, y: y + 68 }, ['F' + i]: { t: 'box', x: 270, y, w: 70, title: 'FA', l: ['Ci', 'A', 'B'], r: ['S', 'C'], d: 2, f: fa }, ['s' + i]: { t: 'out', x: 490, y: y + 28, label: 'S' + SUB[i] } });
      wires.push(['a' + i, `F${i}.A`, { via: [[225, y + 28], [225, y + 48]] }], ['b' + i, `x${i}.0`], ['x' + i, `F${i}.B`], [`F${i}.S`, 's' + i]);
      const from = i ? 'm' + (i - 1) : 'm';
      if (last) wires.push([from, `x${i}.1`, { via: [[100, y + 78]] }]); else { nodes['m' + i] = { t: 'pt', x: 100, y: y + 78 }; wires.push([from, 'm' + i], ['m' + i, `x${i}.1`]) }
      if (i < 2) wires.push([`F${i}.C`, `F${i + 1}.Ci`, { via: [[380, y + 48], [380, y + 104], [240, y + 104], [240, y + 148]] }]);
      if (i === 2) { nodes.c3 = { t: 'pt', x: 380, y: y + 104 }; wires.push(['F2.C', 'c3', { via: [[380, y + 48]] }], ['c3', 'F3.Ci', { via: [[240, y + 104], [240, y + 148]] }], ['c3', 'v.0', { via: [[400, y + 104], [400, 500]] }]) }
      if (last) { nodes.c4 = { t: 'pt', x: 380, y: y + 48 }; nodes.v = { t: 'xor', x: 420, y: 510 }; nodes.C4 = { t: 'out', x: 490, y: y + 48, label: 'C₄' }; nodes.V = { t: 'out', x: 490, y: 510 }; wires.push(['F3.C', 'c4'], ['c4', 'C4'], ['c4', 'v.1', { via: [[380, 520]] }], ['v', 'V']) }
    }
    S.logic(h, { w: 560, h: 540, style: 'iec', sim: true, nodes, wires, alt: 'Čtyřbitová sčítačka a odčítačka s postupným přenosem a detekcí přetečení',
      trace: ['M', ['F0.C', 'C₁'], ['F1.C', 'C₂'], ['F2.C', 'C₃'], ['F3.C', 'C₄'], 's0', 's1', 's2', 's3', 'V'] });
  }
}

/* ---------- delay: ripple carry × chained CLA groups ---------- */
{ const P = parts('#arDelay', 3);
  if (P) { P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const rip = n => 2 * n + 1, cla = n => n / 2 + 2, N = [4, 8, 12, 16, 20, 24, 28, 32], data = f => N.map(n => [n, f(n)]);
    const draw = v => { S.plot(P[1], { h: 260, legend: true, x: { label: 'počet bitů n', min: 0, max: 34 }, y: { label: 'zpoždění [hradel]', min: 0, max: 70 },
        series: [{ data: data(rip), c: 1, label: 'postupný přenos' }, { data: data(cla), c: 2, label: 'skupiny CLA po 4 bitech za sebou' }], marks: [{ x: v.n, y: rip(v.n), shape: 'dot', c: 1 }, { x: v.n, y: cla(v.n), shape: 'dot', c: 2 }] });
      P[2].innerHTML = `n = ${S.nv(v.n, 0, { w: 2 })}: postupný přenos ${S.nv(rip(v.n), 0, { w: 2 })} hradel, skupiny CLA ${S.nv(cla(v.n), 0, { w: 2 })} hradel` };
    draw(S.ui.controls(P[0], [{ id: 'n', label: 'Počet bitů', min: 4, max: 32, step: 4, value: 16 }], draw));
  }
}

/* ---------- multiplication: shift and add ---------- */
{ const P = parts('#arMul', 2);
  if (P) { let v; P[1].innerHTML = '<p class="los-step" style="min-height:3.5em" aria-live="polite"></p><div class="scroll"></div>'; const [tx, out] = P[1].children;
    const draw = i => { const b = bits(v.b, 3).reverse(), part = k => b[k] ? v.a << k : 0, sum = k => [0, 1, 2].slice(0, k).reduce((s, q) => s + part(q), 0);
      const row = (n, s, d, hi) => `<tr${hi ? ' class="hi"' : ''}><td>${n}</td>${[...s.padStart(6)].map((q, j) => `<td${j ? '' : ' class="sep"'}>${q}</td>`).join('')}<td class="sep">${d}</td></tr>`;
      out.innerHTML = `<table class="truth los-mul"><thead><tr><th></th><th class="sep" colspan="6">bity</th><th class="sep">desítkově</th></tr></thead><tbody>${row('A', bin(v.a, 3), v.a)}${row('B', bin(v.b, 3), v.b)}${[0, 1, 2].map(k => k < i ? row(`A · b${SUB[k]}, posun ${k}`, bin(b[k] ? v.a : 0, 3) + ' '.repeat(k), part(k), k === i - 1) : row(`A · b${SUB[k]}, posun ${k}`, '', '')).join('')}${row('průběžný součet', bin(sum(i), 6), sum(i), i === 3)}</tbody></table>`;
      tx.innerHTML = !i ? '<b>Začátek.</b> Součet je 0. Bity násobitele B se berou od nejnižšího.' : `<b>Bit b${SUB[i - 1]} = ${b[i - 1]}.</b> ${b[i - 1] ? `Přičte se A posunuté o ${i - 1}, tedy ${part(i - 1)}.` : 'Přičte se nula.'} Součet je ${sum(i)}.${i === 3 ? ` To je výsledek ${v.a} · ${v.b}, potřebuje až 3 + 3 = 6 bitů.` : ''}` };
    const O = [...Array(8).keys()].map(k => [k, String(k)]);
    v = S.ui.controls(P[0], [{ id: 'a', label: 'A', value: 6, options: O }, { id: 'b', label: 'B', value: 5, options: O }], () => go(0));
    const go = stepper($('#arMul'), () => 3, draw); go(0);
  }
}

/* ==================== 5. outputs and buses ==================== */
/* transistor-level schematic pieces: symbol (on = conducting), wire, node, text */
const sy = (t, x, y, on, rot) => `<use href="#sch-${t}" x="${x}" y="${y}"${on ? ' class="hot"' : ''}${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`, wr = d => `<path class="sch-w" d="${d}"/>`, nd = (x, y) => `<circle class="sch-n" cx="${x}" cy="${y}" r="3"/>`;
const tx = (x, y, s, a = 'start', c = 'sch-tag') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`, sub = (a, b) => `${a}<tspan dy="3" font-size="9">${b}</tspan>`;
const schem = (h, box, w, alt, body) => { h.innerHTML = `<svg class="sch los-sch" viewBox="${box}" style="max-width:${w}px" role="img" aria-label="${alt}">${body}</svg>`; S.schematic() };
const state = (x, y, on) => tx(x, y, on ? 'vede' : 'nevede', 'start', 'sch-note');

/* ---------- CMOS gates: which transistors conduct ---------- */
{ const P = parts('#sbCmos', 4);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const mos = (n, type, x, y, name, v) => { const on = type === 'pmos' ? !v : v; return sy(type, x, y, on) + tx(x - 34, y + 4, `${name} = ${+v}`, 'end') + tx(x + 40, y - 2, 'T' + n) + state(x + 40, y + 13, on) };
    const draw = v => { const { a, b } = v, two = v.g !== 'not', y = GATE[v.g](two ? [a, b] : [a]); let s, out, up, dn;
      if (v.g === 'not') { out = 150; s = mos(1, 'pmos', 130, 90, 'a', a) + mos(2, 'nmos', 130, 210, 'a', a) + wr('M152 30V50M152 130V170M152 250V260') + sy('gnd', 152, 260); up = ['T1']; dn = ['T2'] }
      else if (v.g === 'nand') { out = 150; s = mos(1, 'pmos', 130, 90, 'a', a) + mos(2, 'pmos', 290, 90, 'b', b) + mos(3, 'nmos', 130, 210, 'a', a) + mos(4, 'nmos', 130, 300, 'b', b) + wr('M152 30V50M312 30V50M312 130V150M152 130V170M152 250V260M152 340V350') + sy('gnd', 152, 350) + nd(312, 150); up = [!a && 'T1', !b && 'T2']; dn = ['T3 a T4'] }
      else { out = 240; s = mos(1, 'pmos', 130, 90, 'a', a) + mos(2, 'pmos', 130, 180, 'b', b) + mos(3, 'nmos', 130, 300, 'a', a) + mos(4, 'nmos', 290, 300, 'b', b) + wr('M152 30V50M152 130V140M152 220V260M312 240V260M152 340V350M312 340V350') + sy('gnd', 152, 350) + sy('gnd', 312, 350) + nd(312, 240); up = ['T1 a T2']; dn = [a && 'T3', b && 'T4'] }
      schem(P[1], '0 0 460 380', 460, `Hradlo ${v.g.toUpperCase()} v technologii CMOS`, s + wr(`M110 30H340M152 ${out}H400`) + nd(152, out) + nd(152, 30) + (v.g === 'nand' ? nd(312, 30) : '') + `<use href="#sch-term" x="403" y="${out}"/>` + tx(412, out + 4, 'y = ' + +y) + tx(104, 34, sub('+U', 'DD'), 'end'));
      P[2].innerHTML = `y = ${nvb(y)}`;
      note.textContent = y ? `Výstup je připojený k napájení přes ${up.filter(Boolean).join(' i ')}. Cesta k zemi je přerušená.` : `Výstup je připojený k zemi přes ${dn.filter(Boolean).join(' i ')}. Cesta k napájení je přerušená.`;
      const n = two ? 2 : 1; S.wave(P[3], { cell: 60, labelW: 40, signals: [...['a', 'b'].slice(0, n), 'y'].map((name, i) => ({ name, c: i + 1, d: [...Array(2 ** n).keys()].map(q => +(i < n ? bits(q, n)[i] : GATE[v.g](bits(q, n)))).join('') })) }) };
    const note = document.createElement('p'); note.className = 'src'; $('#sbCmos').insertBefore(note, P[3]);
    draw(S.ui.controls(P[0], [{ id: 'g', label: 'Hradlo', value: 'nand', options: [['not', 'NOT'], ['nand', 'NAND'], ['nor', 'NOR']] }, chk('a', 'a', true), { ...chk('b', 'b'), when: q => q.g !== 'not' }], draw));
  }
}

/* ---------- DTL NAND ---------- */
{ const h = $('#sbDtl');
  if (h) { h.className = 'scroll'; schem(h, '0 0 390 230', 390, 'Dvouvstupový NAND v technologii DTL',
    wr('M130 20H330M150 60V150M60 110H100M60 150H100M140 110H150M140 150H170M210 150H240M220 150V165M292 60V110M292 90H340M292 190V200') + sy('res', 150, 20) + sy('res', 292, 20) + sy('diode', 140, 110, 0, 90) + sy('diode', 140, 150, 0, 90) + sy('res', 170, 150, 0, -90) + sy('res', 220, 165) + sy('gnd', 220, 205) + sy('npn', 270, 150) + sy('gnd', 292, 200)
    + nd(150, 20) + nd(292, 20) + nd(150, 110) + nd(150, 150) + nd(220, 150) + nd(292, 90) + '<use href="#sch-term" x="57" y="110"/><use href="#sch-term" x="57" y="150"/><use href="#sch-term" x="343" y="90"/>'
    + tx(46, 114, 'a', 'end') + tx(46, 154, 'b', 'end') + tx(352, 94, 'y') + tx(338, 24, sub('+U', 'CC')) + tx(162, 44, 'R₁') + tx(304, 44, 'R₂') + tx(190, 138, 'R₃', 'middle') + tx(208, 189, 'R₄', 'end') + tx(120, 97, 'D₁', 'middle') + tx(120, 175, 'D₂', 'middle') + tx(310, 154, 'V₁')) }
}

/* ---------- TTL output stage: totem-pole × open collector ---------- */
{ const P = parts('#sbTtl', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const draw = v => { const on = v.a && v.b, oc = v.t === 'oc';
      schem(P[1], '0 0 460 365', 460, `Hradlo NAND TTL, výstup ${oc ? 'otevřený kolektor' : 'totem-pole'}`,
        wr('M150 20H340M20 160H40M20 180H40M100 170H120M172 60V130M172 210V285M172 270H260M312 210V230M312 310V325M312 210H390') + '<rect class="sch-f" x="40" y="145" width="60" height="50"/>' + tx(70, 167, 'vstup', 'middle') + tx(70, 183, 'AND', 'middle')
        + sy('res', 172, 20) + sy('res', 172, 285) + sy('gnd', 172, 325) + sy('gnd', 312, 325) + sy('npn', 150, 170, on) + sy('npn', 290, 270, on) + nd(172, 20) + nd(312, 20) + nd(172, 270) + nd(312, 210) + '<use href="#sch-term" x="393" y="210"/>'
        + tx(16, 164, 'a', 'end') + tx(16, 184, 'b', 'end') + tx(402, 214, `y = ${+!on}`) + tx(348, 24, sub('+U', 'CC')) + tx(184, 44, 'R₂') + tx(184, 309, 'R₄') + tx(190, 168, 'V₂') + state(190, 183, on) + tx(330, 268, 'V₄') + state(330, 283, on)
        + (oc ? wr('M312 20V100M312 140V210') + sy('res', 312, 100) + tx(326, 118, sub('R', 'P')) + tx(326, 133, 'mimo obvod', 'start', 'sch-note')
          : wr('M312 60V70M312 150V155M312 195V210M172 110H260') + nd(172, 110) + sy('res', 312, 20) + sy('npn', 290, 110, !on) + sy('diode', 312, 155, !on) + tx(324, 44, 'R₃') + tx(330, 108, 'V₃') + state(330, 123, !on) + tx(328, 179, 'V₅')));
      P[2].innerHTML = `a = ${nvb(v.a)}, b = ${nvb(v.b)}, y = ${nvb(!on)}`;
      note.textContent = on ? 'V₂ a V₄ vedou, výstup je připojený k zemi.' : oc ? 'V₂ ani V₄ nevedou, obvod vodič pustil. Jedničku dodává jen rezistor.' : 'V₂ a V₄ nevedou, R₂ otevřel V₃ a ten připojil výstup k napájení.' };
    const note = document.createElement('p'); note.className = 'src'; $('#sbTtl').append(note);
    draw(S.ui.controls(P[0], [{ id: 't', label: 'Výstup', value: 'tp', options: [['tp', 'totem-pole'], ['oc', 'otevřený kolektor']] }, chk('a', 'a', true), chk('b', 'b', true)], draw));
  }
}

/* ---------- wired AND on an open-drain line ---------- */
{ const P = parts('#sbWand', 4);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const draw = v => { const x = [v.x1, v.x2, v.x3], n = x.filter(Boolean).length, X = i => 170 + 155 * i;
      schem(P[1], '0 0 620 210', 620, 'Tři výstupy s otevřeným kolektorem na společném vodiči s pull-up rezistorem', wr('M50 15H90M70 60V80H560') + sy('res', 70, 20) + wr('M70 15V20') + nd(70, 15) + nd(70, 80) + tx(98, 19, sub('+U', 'DD')) + tx(82, 44, sub('R', 'P')) + '<use href="#sch-term" x="563" y="80"/>' + tx(572, 84, 'y = ' + +!n)
        + x.map((q, i) => sy('nmos', X(i), 140, q) + wr(`M${X(i) + 22} 80V100`) + nd(X(i) + 22, 80) + sy('gnd', X(i) + 22, 180) + tx(X(i) - 34, 144, `x${SUB[i + 1]} = ${+q}`, 'end') + state(X(i) + 38, 144, q)).join(''));
      P[2].innerHTML = `vodič stahuje k zemi ${S.nv(n, 0)} ze 3 zařízení, y = ${nvb(!n)}`;
      S.wave(P[3], { cell: 50, labelW: 40, signals: ['x₁', 'x₂', 'x₃', 'y'].map((name, i) => ({ name, c: i + 1, d: [...Array(8).keys()].map(q => i < 3 ? bits(q, 3)[i] : +!q).join('') })) }) };
    draw(S.ui.controls(P[0], [chk('x1', 'x₁'), chk('x2', 'x₂', true), chk('x3', 'x₃')], draw));
  }
}

/* ---------- pull-up: rise time × current ---------- */
{ const P = parts('#sbRp', 3);
  if (P) { P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const U = 3.3, draw = v => { const tau = v.r * v.c / 1000, th = tau * Math.log(1 / .3), t2 = tau * Math.log(7 / 3);
      S.plot(P[1], { h: 260, x: { label: 't [µs]', min: 0, max: 4 }, y: { label: 'u [V]', min: 0, max: 3.6 }, series: [{ fn: t => U * (1 - Math.exp(-t / tau)), c: 1 }], lines: [{ y: .7 * U, c: 2, label: 'mez pro 1' }], marks: [{ x: th, y: .7 * U, shape: 'dot', c: 2 }] });
      P[2].innerHTML = `jedničky (70 % napájení) dosáhne za ${S.nv(th, 2)} µs, hrana z 30 % na 70 % trvá ${S.nv(t2, 2)} µs, proud při nule ${S.nv(U / v.r, 2)} mA` };
    draw(S.ui.controls(P[0], [{ id: 'r', label: 'Rezistor [kΩ]', min: 1, max: 10, step: .1, value: 4.7 }, { id: 'c', label: 'Kapacita vodiče [pF]', min: 50, max: 200, step: 10, value: 100 }], draw));
  }
}

/* ---------- two tri-state buffers on one line ---------- */
{ const h = $('#sbTri');
  if (h) S.logic(h, { w: 460, h: 220, style: 'iec', sim: true, trace: ['E1', 'D1', 'E2', 'D2', 'Y'], alt: 'Dva třístavové budiče na společném vodiči',
    nodes: { E1: { t: 'in', x: 70, y: 20, label: 'E₁', v: 1 }, D1: { t: 'in', x: 70, y: 70, label: 'd₁', v: 1 }, E2: { t: 'in', x: 70, y: 130, label: 'E₂' }, D2: { t: 'in', x: 70, y: 180, label: 'd₂' },
      t1: { t: 'tri', x: 170, y: 70 }, t2: { t: 'tri', x: 170, y: 180 }, m: { t: 'pt', x: 310, y: 125 }, Y: { t: 'out', x: 380, y: 125, label: 'vodič' } },
    wires: [['E1', 't1.en', { via: [[200, 20]] }], ['D1', 't1.0'], ['E2', 't2.en', { via: [[200, 130]] }], ['D2', 't2.0'], ['t1', 'm', { via: [[310, 70]] }], ['t2', 'm', { via: [[310, 180]] }], ['m', 'Y']], labelW: 60 });
}

/* ---------- three devices selected by an address decoder ---------- */
{ const h = $('#sbDec');
  if (h) S.logic(h, { w: 540, h: 345, style: 'iec', sim: true, trace: ['A1', 'A0', 'E', ['D.Y0', 'Y₀'], ['D.Y1', 'Y₁'], ['D.Y2', 'Y₂'], 'B'], alt: 'Dekodér adresy povoluje jeden ze tří třístavových budičů',
    nodes: { A1: { t: 'in', x: 60, y: 38, label: 'A₁' }, A0: { t: 'in', x: 60, y: 58, label: 'A₀' }, E: { t: 'in', x: 60, y: 78, v: 1 },
      D: { t: 'box', x: 110, y: 10, w: 80, title: '1 ze 4', l: ['A1', 'A0', 'E'], r: ['Y0', 'Y1', 'Y2', 'Y3'], f: i => { if ([i.A1, i.A0, i.E].some(q => q !== 0 && q !== 1)) return {}; const k = 2 * i.A1 + i.A0; return Object.fromEntries([0, 1, 2, 3].map(j => ['Y' + j, +(i.E === 1 && j === k)])) } },
      d0: { t: 'in', x: 160, y: 150, label: 'd₀', v: 1 }, d1: { t: 'in', x: 160, y: 230, label: 'd₁' }, d2: { t: 'in', x: 160, y: 310, label: 'd₂', v: 1 }, t0: { t: 'tri', x: 300, y: 150 }, t1: { t: 'tri', x: 300, y: 230 }, t2: { t: 'tri', x: 300, y: 310 },
      p1: { t: 'pt', x: 410, y: 230 }, B: { t: 'out', x: 460, y: 230, label: 'data' } },
    wires: [['A1', 'D.A1'], ['A0', 'D.A0'], ['E', 'D.E'], ['D.Y0', 't0.en', { via: [[330, 38]] }], ['D.Y1', 't1.en', { via: [[260, 58], [260, 200]] }], ['D.Y2', 't2.en', { via: [[230, 78], [230, 280]] }],
      ['d0', 't0.0'], ['d1', 't1.0'], ['d2', 't2.0'], ['t0', 'p1', { via: [[410, 150]] }], ['t2', 'p1', { via: [[410, 310]] }], ['t1', 'p1'], ['p1', 'B']] });
}

/* ---------- SRAM read and write, step by step ---------- */
{ const P = parts('#sbSram', 3);
  if (P) { let v; P[1].className = 'los-step'; P[1].setAttribute('aria-live', 'polite'); P[2].className = 'scroll';
    const T = { r: { s: ['x=.......x', '1100000011', '1110000111', '1111111111', 'zzzxx=.zzz'], st: [[0, 'Klid.', 'Paměť není vybraná, datové vodiče nikdo nebudí.'], [1, 'Adresa.', 'Procesor vystaví adresu.'], [2, '/CS = 0.', 'Dekodér z horních bitů adresy vybere tuto paměť.'], [3, '/OE = 0.', 'Paměť začne budit datové vodiče. Data ale ještě neplatí, běží přístupová doba.'], [5, 'Data platí.', 'Přístupová doba uplynula, na vodičích je obsah adresy A1.'], [7, 'Převzetí.', 'Procesor si data uloží a vrátí /OE do 1. Paměť vodiče pustí, zase jsou ve stavu Z.'], [8, '/CS = 1.', 'Konec přenosu. Sběrnice je volná pro další zařízení.']] },
      w: { s: ['x=.......x', '1100000011', '1111111111', '1111001111', 'zzz=....zz'], st: [[0, 'Klid.', 'Paměť není vybraná, datové vodiče nikdo nebudí.'], [1, 'Adresa.', 'Procesor vystaví adresu. Musí být stálá dřív, než začne zápis.'], [2, '/CS = 0.', 'Paměť je vybraná. /OE zůstává 1, takže její výstupy jsou odpojené.'], [3, 'Data.', 'Datové vodiče teď budí procesor. Paměť jen poslouchá, konflikt nehrozí.'], [4, '/WE = 0.', 'Začíná zápisový pulz.'], [6, '/WE = 1.', 'Na náběžné hraně /WE se data uloží na adresu A1. Adresa i data ještě chvíli zůstávají.'], [8, 'Uvolnění.', 'Procesor vodiče pustí a zruší výběr paměti.']] } };
    const draw = i => { const q = T[v.m], [at, n, t] = q.st[i]; P[1].innerHTML = `<p><b>${n}</b> ${t}</p>`;
      S.wave(P[2], { cell: 48, labelW: 70, marks: [{ at, c: 2 }], signals: ['adresa', '/CS', '/OE', '/WE', 'data'].map((name, k) => ({ name, c: k + 1, d: q.s[k], data: k ? ['D1'] : ['A1'] })), alt: v.m === 'r' ? 'Čtení z paměti SRAM' : 'Zápis do paměti SRAM' }) };
    v = S.ui.controls(P[0], [{ id: 'm', label: 'Přenos', value: 'r', options: [['r', 'čtení'], ['w', 'zápis']] }], () => go(0));
    const go = stepper($('#sbSram'), () => T[v.m].st.length - 1, draw); go(0);
  }
}

/* ---------- I2C: address byte with acknowledge ---------- */
{ const P = parts('#sbI2c', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const draw = v => { const b = [...bits(v.a, 7), 0], m = 'zz00' + b.map(q => (q ? 'z' : '0').repeat(4)).join('') + 'zzzz' + '00zz', s = 'z'.repeat(36) + (v.k ? '0000' : 'zzzz') + 'zzzz', bus = [...m].map((q, i) => +(q === 'z' && s[i] === 'z')).join('');
      S.wave(P[1], { cell: 15, labelW: 90, alt: 'Přenos adresy po sběrnici I²C', signals: [{ name: 'bit', d: '=...'.repeat(11), data: ['START', 'A6', 'A5', 'A4', 'A3', 'A2', 'A1', 'A0', 'W', 'ACK', 'STOP'], c: 6 }, { name: 'SCL', d: '1110' + '0110'.repeat(9) + '0111', c: 1 }, { name: 'řídicí', d: m, c: 3 }, { name: 'podřízené', d: s, c: 4 }, { name: 'SDA', d: bus, c: 2 }] });
      P[2].innerHTML = `adresa <b class="nv">${bits(v.a, 7).join('')}</b>, devátý bit na SDA = ${nvb(!v.k)}`;
      note.textContent = v.k ? 'Zařízení s touto adresou stáhlo SDA k nule: ACK, přenos může pokračovat.' : 'SDA nikdo nestáhl, drží ho pull-up: NACK, zařízení s touto adresou chybí.' };
    const note = document.createElement('p'); note.className = 'src'; $('#sbI2c').append(note);
    draw(S.ui.controls(P[0], [{ id: 'a', label: 'Adresa', value: 80, options: [[80, '1010000'], [39, '0100111'], [104, '1101000']] }, chk('k', 'zařízení je připojené', true)], draw));
  }
}

/* ---------- bidirectional pin ---------- */
{ const h = $('#sbIob');
  if (h) S.logic(h, { w: 540, h: 285, style: 'iec', sim: true, trace: ['T', 'I', ['X', 'D₂'], ['EX', 'E₂'], 'Q', 'O'], alt: 'Vstupně-výstupní buňka a druhé zařízení na stejném vodiči',
    nodes: { T: { t: 'in', x: 70, y: 20, v: 1 }, I: { t: 'in', x: 70, y: 70 }, EX: { t: 'in', x: 70, y: 190, label: 'E₂', v: 1 }, X: { t: 'in', x: 70, y: 240, label: 'D₂', v: 1 },
      t1: { t: 'tri', x: 160, y: 70, neg: ['en'] }, t2: { t: 'tri', x: 160, y: 240 }, p: { t: 'pt', x: 290, y: 130 }, q: { t: 'pt', x: 340, y: 130 }, b: { t: 'buf', x: 370, y: 70 }, O: { t: 'out', x: 460, y: 70 }, Q: { t: 'out', x: 460, y: 130, label: 'IO' } },
    wires: [['T', 't1.en', { via: [[190, 20]] }], ['I', 't1.0'], ['EX', 't2.en', { via: [[190, 190]] }], ['X', 't2.0'], ['t1', 'p', { via: [[290, 70]] }], ['t2', 'p', { via: [[290, 240]] }], ['p', 'q'], ['q', 'b.0', { via: [[340, 70]] }], ['q', 'Q'], ['b', 'O']] });
}

/* ==================== 6. hazards ==================== */
/* neighbouring cells of the set that no single loop of the cover A holds together = static hazards */
const hazPairs = (A, set, n) => set.flatMap(m => [...Array(n).keys()].filter(b => !(m >> b & 1) && set.includes(m | 1 << b)).map(b => [m, m | 1 << b])).filter(([p, q]) => !A.some(c => has(c, p) && has(c, q)));

/* ---------- path length ---------- */
{ const h = $('#hzPath');
  if (h) S.logic(h, { w: 500, h: 145, style: 'iec', sim: true, trace: ['a', 'b', 'c', 'd', 'y'], alt: 'Tři hradla NAND za sebou, vstupy a, b vedou přes tři hradla, c přes dvě a d přes jedno',
    nodes: { a: { t: 'in', x: 60, y: 30, v: 0 }, b: { t: 'in', x: 60, y: 50, v: 1 }, c: { t: 'in', x: 60, y: 85, v: 1 }, d: { t: 'in', x: 60, y: 120, v: 1 },
      g1: { t: 'nand', x: 120, y: 40 }, g2: { t: 'nand', x: 225, y: 50 }, g3: { t: 'nand', x: 330, y: 60 }, y: { t: 'out', x: 435, y: 60 } },
    wires: [['a', 'g1.0'], ['b', 'g1.1'], ['g1', 'g2.0'], ['c', 'g2.1', { mid: 205 }], ['g2', 'g3.0'], ['d', 'g3.1', { mid: 310 }], ['g3', 'y']] });
}

/* ---------- inertial × transport delay ---------- */
{ const P = parts('#hzDelay', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const note = srcLine('#hzDelay'), pulse = (at, w) => [...Array(20).keys()].map(i => +(i >= at && i < at + w)).join('');
    const draw = v => { const ok = v.w >= v.d;
      S.wave(P[1], { cell: 24, labelW: 90, tick: 't [ns]', every: 2, alt: 'Impuls po dopravním a setrvačném zpoždění', signals: [{ name: 'vstup', d: pulse(3, v.w), c: 1 }, { name: 'dopravní', d: pulse(3 + v.d, v.w), c: 3 }, { name: 'setrvačné', d: ok ? pulse(3 + v.d, v.w) : '0'.repeat(20), c: 2 }] });
      P[2].innerHTML = `impuls ${S.nv(v.w, 0)} ns, zpoždění ${S.nv(v.d, 0)} ns`;
      note.textContent = ok ? 'Impuls není kratší než zpoždění, projde oběma.' : 'Impuls je kratší než zpoždění: setrvačné ho pohltí, dopravní jen posune.' };
    draw(S.ui.controls(P[0], [{ id: 'w', label: 'Délka impulsu [ns]', min: 1, max: 8, step: 1, value: 2 }, { id: 'd', label: 'Zpoždění [ns]', min: 1, max: 6, step: 1, value: 4 }], draw));
  }
}

/* ---------- a + not a, a · not a ---------- */
{ const P = parts('#hzGlitch', 4);
  if (P) { P[2].className = 'scroll'; P[3].className = 'out'; P[3].setAttribute('aria-live', 'polite');
    const n = 22, a = i => +(i >= 4 && i < 13);
    const draw = v => { const or = v.g === 'or', nm = or ? 'a + ā' : 'a · ā';
      S.logic(P[1], { w: 340, h: 120, style: 'iec', alt: `Hradlo ${or ? 'OR' : 'AND'} se vstupy a a negované a`, nodes: { a: { t: 'in', x: 40, y: 40 }, p: { t: 'pt', x: 70, y: 40 }, i: { t: 'not', x: 90, y: 90 }, g: { t: v.g, x: 190, y: 50 }, y: { t: 'out', x: 280, y: 50 } },
        wires: [['a', 'p'], ['p', 'g.0'], ['p', 'i.0', { via: [[70, 90]] }], ['i', 'g.1', { mid: 170 }], ['g', 'y']] });
      const at = or ? 13 : 4, sig = f => [...Array(n).keys()].map(f).join(''), na = i => 1 - a(i - v.d);
      S.wave(P[2], { cell: 22, labelW: 60, marks: [{ at, c: 2 }, { at: at + v.d, c: 2 }], alt: `Průběhy a, negovaného a a výstupu ${nm}`, signals: [{ name: 'a', d: sig(a), c: 1 }, { name: 'ā', d: sig(na), c: 3 }, { name: nm, d: sig(i => or ? a(i) | na(i) : a(i) & na(i)), c: 2 }] });
      P[3].innerHTML = `zpoždění invertoru ${S.nv(v.d, 0)}, délka glitche ${S.nv(v.d, 0)}`;
      note.textContent = or ? 'Glitch 1→0→1 vznikl na sestupné hraně a. Zpoždění samotného hradla OR je pro přehlednost nulové.' : 'Glitch 0→1→0 vznikl na vzestupné hraně a. Zpoždění samotného hradla AND je pro přehlednost nulové.' };
    const note = srcLine('#hzGlitch');
    draw(S.ui.controls(P[0], [{ id: 'g', label: 'Hradlo', value: 'or', options: [['or', 'OR: a + ā'], ['and', 'AND: a · ā']] }, { id: 'd', label: 'Zpoždění invertoru', min: 1, max: 5, step: 1, value: 2 }], draw));
  }
}

/* ---------- race of two inputs ---------- */
{ const P = parts('#hzRace', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const note = srcLine('#hzRace'), n = 20, F = { or: (a, b) => a | b, xor: (a, b) => a ^ b, nand: (a, b) => 1 - (a & b) }, sig = f => [...Array(n).keys()].map(f).join('');
    const draw = v => { const a = i => +(i >= 9), b = i => +(i < 9 + v.s), f = F[v.f], mid = v.s > 0 ? '11' : v.s < 0 ? '00' : '–', ym = f(+mid[0], +mid[1]);
      S.wave(P[1], { cell: 24, labelW: 50, alt: 'Závod signálů a a b', signals: [{ name: 'a', d: sig(a), c: 1 }, { name: 'b', d: sig(b), c: 3 }, { name: 'y', d: sig(i => f(a(i), b(i))), c: 2 }] });
      P[2].innerHTML = `posun b proti a ${S.nv(v.s, 0, { sign: true })}, mezistav ab = <b class="nv" style="min-width:2ch;display:inline-block;text-align:center">${mid}</b>`;
      note.textContent = !v.s ? 'Přesný souběh je jen teoretický, ve skutečnosti vždy jeden signál vyhraje.' : ym ? `V mezistavu ${mid} má funkce také hodnotu 1, glitch nevznikne.` : `V mezistavu ${mid} má funkce hodnotu 0, výstup na chvíli spadne.` };
    draw(S.ui.controls(P[0], [{ id: 'f', label: 'Funkce', value: 'xor', options: [['xor', 'XOR'], ['or', 'OR'], ['nand', 'NAND']] }, { id: 's', label: 'Posun b proti a', min: -4, max: 4, step: 1, value: 2 }], draw));
  }
}

/* ---------- dynamic hazard ---------- */
{ const h = $('#hzDyn');
  if (h) S.logic(h, { w: 490, h: 190, style: 'iec', sim: true, trace: ['a', ['i', 'ā'], ['g', 'a · ā'], ['s', 'pomalá'], 'y'], labelW: 70, alt: 'Tři cesty signálu a na výstup: přímo, přes invertor a přes pomalou větev',
    nodes: { a: { t: 'in', x: 60, y: 40 }, p: { t: 'pt', x: 85, y: 40 }, q: { t: 'pt', x: 85, y: 90 }, i: { t: 'not', x: 110, y: 90 }, g: { t: 'and', x: 215, y: 50 }, s: { t: 'buf', x: 150, y: 160, d: 3, label: 'zpoždění 3' }, o: { t: 'or', x: 325, y: 60 }, y: { t: 'out', x: 425, y: 60 } },
    wires: [['a', 'p'], ['p', 'g.0'], ['p', 'q'], ['q', 'i.0'], ['q', 's.0', { via: [[85, 160]] }], ['i', 'g.1', { mid: 195 }], ['g', 'o.0'], ['s', 'o.1', { mid: 300 }], ['o', 'y']] });
}

/* ---------- static hazards in the map, step by step ---------- */
{ const P = parts('#hzMap', 4);
  if (P) { let v, A, set, T;
    const F = { a: ['x₃x̄₂ + x₂x₀', fill(['10--', '-1-1'])], b: ['tři hazardy', fill(['-0-0', '0-01', '011-'])], c: ['přes okraj mapy', fill(['00--', '1--0', '1-1-'])], d: ['bez hazardu', fill(['--01', '1--1', '11--'])] };
    function fill(t) { return [...Array(16).keys()].map(m => +t.some(c => [...c].every((q, i) => q === '-' || +q === (m >> (3 - i) & 1)))).join('') }
    P[1].className = 'los-step'; P[1].setAttribute('aria-live', 'polite'); P[2].className = 'scroll'; P[3].className = 'los-eq';
    /* one step = one hazardous pair and the largest loop that covers it */
    const load = () => { const s = split(F[v.f][1]); set = v.k ? s.off : s.on; const pr = primesOf(set, s.dc, 4); A = coversOf(set, pr, 4, v.k)[0]; T = [];
      for (;;) { const cov = [...A, ...T.map(t => t.c)], left = hazPairs(cov, set, 4); if (!left.length) break;
        const [p, q] = left[0], hit = c => left.filter(([x, y]) => has(c, x) && has(c, y)).length; T.push({ p, q, c: pr.filter(c => has(c, p) && has(c, q)).sort((x, y) => hit(y) - hit(x))[0] }) }
      go(0) };
    const draw = i => { const t = T[(i - 1) >> 1], fixed = i && !(i % 2), last = i && i === 2 * T.length + (T.length ? 0 : 1), add = T.slice(0, i >> 1).map(x => x.c), w = v.k ? 'nuly' : 'jedničky';
      S.kmap(P[2], { vars: XS(4), f: 'y', idx: true, values: F[v.f][1], hot: t && !fixed ? [t.p, t.q] : [], groups: [...A, ...add].map((c, j) => ({ cells: cellsOf(c, 4), c: j % 6 + 1 })), alt: 'Karnaughova mapa se smyčkami' });
      P[1].innerHTML = '<p>' + (!i ? `<b>Minimální tvar.</b> Smyčky pokrývají všechny ${w}. Teď se hledají sousední pole, která nemají společnou smyčku.`
        : !t ? `<b>Hazard tu není.</b> Každá dvojice sousedních polí s hodnotou ${v.k ? 0 : 1} leží celá aspoň v jedné smyčce.`
        : !fixed ? `<b>Pole ${t.p} a ${t.q}.</b> Sousedí, ale žádná smyčka je nemá obě. Liší se v ${'x' + SUB[Math.log2(t.p ^ t.q)]}: při její změně jedno hradlo předává výstup druhému a může vzniknout glitch ${v.k ? '0→1→0' : '1→0→1'}.`
        : `<b>Přidaná smyčka ${cellsOf(t.c, 4).join(', ')}.</b> Drží obě pole najednou, takže výstup při přechodu nikdo nepustí.${last ? ' Další nepokrytá dvojice už není, obvod nemá statický hazard.' : ''}`) + '</p>';
      P[3].innerHTML = `\\[ y=${formTex([...A, ...add], 4, v.k)} \\]`; S.typeset(P[3]) };
    v = S.ui.controls(P[0], [{ id: 'f', label: 'Funkce', value: 'a', options: Object.entries(F).map(([k, q]) => [k, q[0]]) }, { id: 'k', label: 'Smyčky', value: 0, options: [[0, 'z jedniček'], [1, 'z nul']] }], () => load());
    const go = stepper($('#hzMap'), () => 2 * T.length || 1, draw); load();
  }
}

/* ---------- expansion y = x̄A + xB + C ---------- */
{ const P = parts('#hzShan', 2);
  if (P) { P[1].setAttribute('aria-live', 'polite'); P[1].className = 'los-eq';
    const base = [{ d: 3, v: 8 }, { d: 10, v: 5 }], cons = { d: 6, v: 9 }, sum = a => a.length ? a.map(c => termTex(c, 4, 0)).join('+') : '0';
    const draw = v => { const T = v.c ? [...base, cons] : base, b = v.x, cut = val => T.filter(c => !(c.d >> b & 1) && (c.v >> b & 1) === val).map(c => ({ d: c.d | 1 << b, v: c.v & ~(1 << b) })), A = cut(0), B = cut(1), C = T.filter(c => c.d >> b & 1), any = (s, m) => s.some(c => has(c, m));
      const bad = [...Array(16).keys()].filter(m => !(m >> b & 1) && any(A, m) && any(B, m) && !any(C, m));
      P[1].innerHTML = `\\[ y=${sum(T)} \\]\\[ A=${sum(A)},\\qquad B=${sum(B)},\\qquad C=${sum(C)} \\]<p style="min-height:3em">${bad.length ? `<b>Hazard při změně \\(x_${b}\\).</b> Podmínka \\(A\\cdot B\\cdot\\overline{C}=1\\) platí pro přechody mezi poli ${bad.map(m => `${m} a ${m | 1 << b}`).join(', ')}.` : !A.length || !B.length ? `<b>Bez hazardu při změně \\(x_${b}\\).</b> Ve výrazu není \\(x_${b}\\) zároveň přímo i negovaně, součin \\(A\\cdot B\\) je 0.` : `<b>Bez hazardu při změně \\(x_${b}\\).</b> Kdykoli je \\(A\\cdot B=1\\), je i \\(C=1\\) a drží výstup v 1.`}</p>`; S.typeset(P[1]) };
    draw(S.ui.controls(P[0], [{ id: 'x', label: 'Mění se', value: 2, options: [3, 2, 1, 0].map(b => [b, 'x' + SUB[b]]) }, chk('c', 'přidat konsensus x₃x₀')], draw));
  }
}

/* ---------- the same expansion for every variable in turn, with the condition of the hazard ---------- */
{ const P = parts('#hzAll', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'los-eq'; P[2].setAttribute('aria-live', 'polite'); let v;
    const F = { a: ['0-1--', '1--10', '-1--1'], b: ['01--', '0-1-', '1--1'], c: ['01-', '1-1', '-11'] };
    /* cubes as strings, highest variable first */
    const cb = s => ({ d: parseInt(s.replace(/[01]/g, '0').replace(/-/g, '1'), 2), v: parseInt(s.replace(/-/g, '0'), 2) });
    const calc = () => { const T = F[v.f].map(cb), n = F[v.f][0].length, on = [...Array(1 << n).keys()].filter(m => T.some(c => has(c, m))), H = hazPairs(T, on, n);
      return { T, n, rows: [...Array(n).keys()].reverse().map(b => { const cut = val => T.filter(c => !(c.d >> b & 1) && (c.v >> b & 1) === val).map(c => ({ d: c.d | 1 << b, v: c.v & ~(1 << b) })), set = H.filter(([p, q]) => (p ^ q) === 1 << b).flat(); return { b, A: cut(0), B: cut(1), C: T.filter(c => c.d >> b & 1), h: set.length ? coversOf(set, primesOf(set, [], n), n)[0].sort((p, q) => q.v - p.v) : [] } }) } };
    const cond = (c, b, n) => [...Array(n).keys()].reverse().map(i => i === b ? `x_${i}{\\updownarrow}` : c.d >> i & 1 ? `\\tilde{x}_${i}` : c.v >> i & 1 ? `x_${i}` : `\\overline{x_${i}}`).join('\\,');
    const draw = i => { const { T, n, rows } = calc(), sum = a => a.length ? a.map(c => termTex(c, n, 0)).join('+') : '0', t = s => `\\(${s}\\)`, all = rows.flatMap(r => r.h), k = i - 1, r = rows[k];
      P[1].innerHTML = `<table class="truth"><thead><tr><th>mění se</th><th class="sep">A</th><th>B</th><th>C</th><th class="sep">${t('A\\cdot B\\cdot\\overline{C}')}</th><th>podmínka</th></tr></thead><tbody>${rows.map((q, j) => `<tr${j === k ? ' class="hi"' : ''}><td>${t('x_' + q.b)}</td>${(j < i ? [sum(q.A), sum(q.B), sum(q.C), sum(q.h), q.h.length ? q.h.map(c => cond(c, q.b, n)).join('\\)<br>\\(') : '\\text{–}'] : Array(5).fill('\\phantom{0}')).map((s, c) => `<td${c === 0 || c === 3 ? ' class="sep"' : ''}>${t(s)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      P[2].innerHTML = `\\[ y=${sum(T)}${i > n && all.length ? `+${all.map(c => `\\boldsymbol{${termTex(c, n, 0)}}`).join('+')}` : ''} \\]<p style="min-height:4.8em">` + (!i ? 'Pro každou proměnnou se výraz roztřídí na A (u negované), B (u přímé) a C (bez ní).'
        : i > n ? (all.length ? `<b>Hotovo.</b> Tučné jsou opravné termy, počet: ${all.length}. Každý drží výstup v 1 při jednom z nalezených přechodů.` : '<b>Hotovo.</b> Žádný řádek podmínku nesplnil, obvod statický hazard nemá.')
        : r.h.length ? `<b>Hazard při změně ${t('x_' + r.b)}.</b> Opraví ho ${r.h.map(c => t(termTex(c, n, 0))).join(' a ')}, tedy podmínka bez měněné proměnné a bez proměnných s vlnovkou.${r.h.length > 1 ? ' Součin A · B se roznásobil na dva termy a potřeba jsou oba.' : ''}`
        : !r.A.length || !r.B.length ? `<b>Bez hazardu.</b> ${t('x_' + r.b)} je ve výrazu jen v jednom tvaru, takže součin A · B je 0.` : `<b>Bez hazardu.</b> A · B sice vyjde 1, ale tehdy je 1 i C a výstup drží.`) + '</p>'; S.typeset(P[1]); S.typeset(P[2]) };
    const go = stepper($('#hzAll'), () => F[v.f][0].length + 1, draw); v = S.ui.controls(P[0], [{ id: 'f', label: 'Funkce', value: 'a', options: [['a', 'pět proměnných'], ['b', 'dva opravné termy'], ['c', 'C drží výstup']] }], x => { v = x; go(0) }); go(0);
  }
}

/* ---------- static hazard and its repair ---------- */
{ const P = parts('#hzSim', 2);
  if (P) { let old;
    const draw = v => { if (old) old.stop(); const k = v.c;
      old = S.logic(P[1], { w: 520, h: k ? 250 : 175, style: 'iec', sim: true, labelW: 60, trace: ['a', 'b', 'c', ['g1', 'a · b'], ['g2', 'b̄ · c'], ...(k ? [['g3', 'a · c']] : []), 'y'], alt: `Obvod y = ab + b̄c ${k ? 's konsensem ac' : 'bez konsensu'}`,
        nodes: { a: { t: 'in', x: 50, y: 40, v: 1 }, b: { t: 'in', x: 50, y: 80, v: 1 }, c: { t: 'in', x: 50, y: 150, v: 1 }, p: { t: 'pt', x: 95, y: 80 }, i: { t: 'not', x: 130, y: 120, d: v.d }, g1: { t: 'and', x: 240, y: 50 }, g2: { t: 'and', x: 240, y: 140 }, o: { t: 'or', x: 370, y: 95, n: k ? 3 : 2 }, y: { t: 'out', x: 455, y: 95 },
          ...(k ? { pa: { t: 'pt', x: 72, y: 40 }, pc: { t: 'pt', x: 110, y: 150 }, g3: { t: 'and', x: 240, y: 220 } } : {}) },
        wires: [...(k ? [['a', 'pa'], ['pa', 'g1.0'], ['c', 'pc'], ['pc', 'g2.1'], ['pa', 'g3.0', { via: [[72, 210]] }], ['pc', 'g3.1', { via: [[110, 230]] }], ['g3', 'o.2', { mid: 350 }]] : [['a', 'g1.0'], ['c', 'g2.1']]),
          ['b', 'p'], ['p', 'g1.1', { via: [[95, 60]] }], ['p', 'i.0', { via: [[95, 120]] }], ['i', 'g2.0', { mid: 215 }], ['g1', 'o.0', { mid: 335 }], ['g2', 'o.1', { mid: k ? 325 : 335 }], ['o', 'y']] }).sim };
    draw(S.ui.controls(P[0], [{ id: 'd', label: 'Zpoždění invertoru', value: 2, options: [[1, '1'], [2, '2'], [4, '4']] }, chk('c', 'přidat konsensus ac')], draw));
  }
}

/* ---------- register that samples a settled output ---------- */
{ const P = parts('#hzReg', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const note = srcLine('#hzReg'), V = [1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1], N = 32;
    /* half-unit cells; edge at the start of every period, y: old value, false pulse in the third unit, then settled */
    const draw = v => { const t = v.t, y = u => { const k = Math.floor(u / t), w = u % t, now = V[k], was = V[k - 1] ?? now; return w < 2 ? was : w < 3 ? (was === now ? 1 - now : was) : now };
      const clk = [], ys = [], q = []; let bad = 0; for (let h = 0; h < 2 * N; h++) { const u = Math.floor(h / 2); clk.push(+(h % (2 * t) < t)); ys.push(y(u)); const e = Math.floor((h - 1) / (2 * t)); q.push(e < 1 ? 'x' : y(e * t - 1)) }
      const edges = []; for (let e = t; e <= N - 1; e += t) { edges.push(e); if (y(e - 1) !== V[e / t - 1]) bad++ }
      S.wave(P[1], { cell: 9, labelW: 60, marks: edges.map(e => ({ at: 2 * e, c: 4 })), alt: 'Hodiny, výstup kombinačního obvodu a výstup registru', signals: [{ name: 'clk', d: clk.join(''), c: 1 }, { name: 'y', d: ys.join(''), c: 2 }, { name: 'q', d: q.join(''), c: 3 }] });
      P[2].innerHTML = `perioda ${S.nv(t, 0)}, ustálení za ${S.nv(3, 0)}, chybně uložených hodnot ${S.nv(bad, 0, { w: 2 })} z ${S.nv(edges.length, 0, { w: 2 })}`;
      note.textContent = bad ? 'Hrana přišla dřív, než se y ustálilo. Registr uložil falešný impuls nebo starou hodnotu a drží ji celou periodu.' : 'Na každé náběžné hraně je y ustálené. Výstup registru q je čistý, jen o periodu zpožděný.' };
    draw(S.ui.controls(P[0], [{ id: 't', label: 'Perioda hodin', min: 3, max: 8, step: 1, value: 6 }], draw));
  }
}

/* ==================== 7. programmable logic ==================== */
/* ---------- AND / OR arrays of PROM, PAL, PLA ---------- */
{ const P = parts('#pdArr', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    /* term = literals on x2 x1 x0 ('-' = missing) and the outputs it feeds (y1, y0) */
    const T = { prom: [...Array(8).keys()].map(m => [bin(m, 3), +(m >> 1 === 3 || !(m & 1)), +(m >> 1 === 3 || (m & 3) === 1)]), pal: [['11-', 1, 0], ['--0', 1, 0], ['11-', 0, 1], ['-01', 0, 1]], pla: [['11-', 1, 1], ['--0', 1, 0], ['-01', 0, 1]] };
    const NOTE = { prom: 'Pole AND je pevné a obsahuje všech 8 mintermů. Programuje se jen, které z nich se sečtou.', pal: 'Každý výstup má své dva termy, pole OR je pevné. Společný term se proto musí vytvořit dvakrát.', pla: 'Programují se obě pole. Společný term stačí vytvořit jednou.' }, note = srcLine('#pdArr');
    const X = i => 50 + 28 * i, OX = k => 285 + 60 * k;
    const draw = v => { const t = T[v.t], val = [v.c, v.b, v.a].map(Number), and = v.t !== 'prom', or = v.t !== 'pal', Y = r => 62 + 30 * r, bot = Y(t.length - 1) + 32;
      const pt = (x, y, on, prog) => on ? prog ? `<path class="prg" d="M${x - 5},${y - 5}L${x + 5},${y + 5}M${x - 5},${y + 5}L${x + 5},${y - 5}"/>` : `<circle class="fix" cx="${x}" cy="${y}" r="4.5"/>` : prog ? `<circle class="free" cx="${x}" cy="${y}" r="3"/>` : '';
      const act = t.map(([c]) => [...c].every((q, i) => q === '-' || +q === val[i])), y = [0, 1].map(k => act.some((a, r) => a && t[r][k + 1]));
      let s = '', dots = '';
      for (let i = 0; i < 6; i++) { const n = i >> 1, neg = i & 1, on = neg ? !val[n] : val[n]; s += `<path class="l${on ? ' on' : ''}" d="M${X(i)},36V${bot - 16}"/><text x="${X(i)}" y="26" text-anchor="middle">${neg ? 'x̄' : 'x'}${SUB[2 - n]}</text>` }
      t.forEach(([c, ...o], r) => { const w = act[r] ? ' on' : ''; s += `<path class="l${w}" d="M36,${Y(r)}H210M242,${Y(r)}H${OX(1) + 14}"/><rect class="b${w}" x="210" y="${Y(r) - 11}" width="32" height="22"/><text x="226" y="${Y(r) + 5}" text-anchor="middle">&amp;</text>`;
        for (let i = 0; i < 6; i++) dots += pt(X(i), Y(r), c[i >> 1] === (i & 1 ? '0' : '1'), and); o.forEach((q, k) => dots += pt(OX(k), Y(r), q, or)) });
      y.forEach((q, k) => { const w = q ? ' on' : ''; s += `<path class="l${w}" d="M${OX(k)},46V${bot}M${OX(k)},${bot + 24}V${bot + 34}"/><rect class="b${w}" x="${OX(k) - 17}" y="${bot}" width="34" height="24"/><text x="${OX(k)}" y="${bot + 17}" text-anchor="middle">≥1</text><text x="${OX(k)}" y="${bot + 50}" text-anchor="middle">y${SUB[1 - k]} = ${+q}</text>` });
      P[1].innerHTML = `<svg class="dg los-arr" viewBox="0 -8 400 ${bot + 68}" width="400" style="display:block;margin:0 auto" role="img" aria-label="Pole AND a OR obvodu ${v.t.toUpperCase()}"><text x="120" y="10" text-anchor="middle">pole AND</text><text x="${(OX(0) + OX(1)) / 2}" y="10" text-anchor="middle">pole OR</text>${s}${dots}</svg>`;
      P[2].innerHTML = `termů ${S.nv(t.length, 0)}, y₁ = ${nvb(y[0])}, y₀ = ${nvb(y[1])}`; note.textContent = NOTE[v.t] };
    draw(S.ui.controls(P[0], [{ id: 't', label: 'Obvod', value: 'pal', options: [['prom', 'PROM'], ['pal', 'PAL'], ['pla', 'PLA / FPLA']] }, chk('c', 'x₂', true), chk('b', 'x₁', true), chk('a', 'x₀', true)], draw));
  }
}

/* ---------- FPGA fabric (static) ---------- */
{ const h = $('#pdFab');
  if (h) { h.className = 'scroll'; const c = [70, 170, 270], g = [120, 220]; let s = '';
    for (const x of g) s += `<path class="w" d="M${x - 5},52V288M${x + 5},52V288M52,${x - 5}H288M52,${x + 5}H288"/>`;
    for (const x of c) for (const y of c) { s += [x - 50, x + 50].filter(q => g.includes(q)).map(q => `<path class="w" d="M${x},${y}H${q}"/>`).join('') }
    for (const x of c) for (const q of g) s += `<path class="w" d="M${x},30V${q}M30,${x}H${q}M${x},310V${q}M310,${x}H${q}"/>`;
    for (const x of c) for (const y of c) s += `<rect class="clb" x="${x - 24}" y="${y - 24}" width="48" height="48" rx="3"/><text x="${x}" y="${y + 4}" text-anchor="middle">CLB</text>`;
    for (const x of g) for (const y of g) s += `<rect class="sm" x="${x - 12}" y="${y - 12}" width="24" height="24"/>`;
    for (const x of c) for (const [a, b] of [[x, 18], [x, 322], [18, x], [322, x]]) s += `<rect class="iob" x="${a - 14}" y="${b - 12}" width="28" height="24"/><text x="${a}" y="${b + 4}" text-anchor="middle">IO</text>`;
    h.innerHTML = `<svg class="dg los-fab" viewBox="0 0 340 340" width="340" style="display:block;margin:0 auto" role="img" aria-label="Struktura FPGA: logické bloky, propojovací uzly a vstupně-výstupní buňky">${s}</svg>` }
}

/* ---------- editable look-up table ---------- */
{ const P = parts('#pdLut', 3);
  if (P) { let y; const F = { maj: ['většina ze tří', '00010111'], xor: ['XOR tří vstupů', '01101001'], and: ['AND tří vstupů', '00000001'], mux: ['multiplexor (x₂ vybírá x₁ nebo x₀)', '01010011'] };
    P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const show = () => { const s = 4 * v.c + 2 * v.b + +v.a; P[1].querySelectorAll('button').forEach((b, m) => { b.textContent = y[m]; b.setAttribute('aria-label', `bit na adrese ${m} = ${y[m]}, přepnout`); b.closest('tr').className = m === s ? 'hi' : '' });
      P[2].innerHTML = `adresa <b class="nv">${bin(s, 3)}</b>, výstup LUT = ${nvb(y[s])}, uložené bity (7 až 0) <b class="nv">${[...y].reverse().join('')}</b>` };
    P[1].innerHTML = `<table class="truth"><thead><tr><th>adresa</th><th class="sep">x₂</th><th>x₁</th><th>x₀</th><th class="sep">uložený bit</th></tr></thead><tbody>${[...Array(8).keys()].map(m => `<tr><td>${m}</td>${bits(m, 3).map((b, i) => `<td${i ? '' : ' class="sep"'}>${b}</td>`).join('')}<td class="sep"><button type="button" class="los-tg"></button></td></tr>`).join('')}</tbody></table>`;
    P[1].querySelectorAll('button').forEach((b, m) => b.onclick = () => { y[m] = +!y[m]; show() });
    let last = 'maj'; y = [...F.maj[1]].map(Number);
    const v = S.ui.controls(P[0], [{ id: 'f', label: 'Nahrát funkci', value: 'maj', options: Object.entries(F).map(([k, q]) => [k, q[0]]) }, chk('c', 'x₂', true), chk('b', 'x₁'), chk('a', 'x₀', true)], q => { if (q.f !== last) { last = q.f; y = [...F[last][1]].map(Number) } show() });
    show();
  }
}

/* ---------- logic cell: LUT, D flip-flop (rising edge), output multiplexer ---------- */
{ const h = $('#pdCell'), ok = a => a.every(q => q === 0 || q === 1);
  if (h) S.logic(h, { w: 590, h: 185, style: 'iec', sim: true, labelW: 60, trace: ['x2', 'x1', 'x0', 'clk', ['L.F', 'LUT'], ['D.Q', 'Q'], 'Y'], alt: 'Logická buňka: LUT, klopný obvod D a multiplexor výstupu',
    nodes: { x2: { t: 'in', x: 60, y: 38, label: 'x₂' }, x1: { t: 'in', x: 60, y: 58, label: 'x₁' }, x0: { t: 'in', x: 60, y: 78, label: 'x₀' }, clk: { t: 'in', x: 60, y: 122, clk: true }, S: { t: 'in', x: 60, y: 164, v: 1 },
      L: { t: 'box', x: 110, y: 10, w: 80, title: 'LUT', l: ['2', '1', '0'], r: ['F'], f: i => ok([i[2], i[1], i[0]]) ? { F: i[2] ^ i[1] ^ i[0] } : {} }, p: { t: 'pt', x: 235, y: 38 },
      D: { t: 'box', x: 290, y: 74, w: 70, title: 'KO', l: ['D', '>C'], r: ['Q'], f: (i, s) => { if (i.C === 1 && s.c === 0) s.q = i.D; s.c = i.C; return { Q: s.q ?? 0 } } },
      M: { t: 'box', x: 420, y: 10, w: 60, title: 'MUX', l: ['0', '1'], b: ['S'], r: ['Y'], f: i => i.S === 0 ? { Y: i[0] } : i.S === 1 ? { Y: i[1] } : {} }, Y: { t: 'out', x: 530, y: 38 } },
    wires: [['x2', 'L.2'], ['x1', 'L.1'], ['x0', 'L.0'], ['L.F', 'p'], ['p', 'M.0'], ['p', 'D.D', { via: [[235, 102]] }], ['clk', 'D.C'], ['D.Q', 'M.1', { mid: 390 }], ['S', 'M.S', { via: [[440, 164]] }], ['M.Y', 'Y']] });
}

/* ---------- design flow, step by step ---------- */
{ const P = parts('#pdFlow', 2);
  if (P) { P[0].className = 'los-step'; P[0].setAttribute('aria-live', 'polite'); P[1].className = 'scroll';
    const T = [['Popis', 'zadání', 'soubory VHDL', 'Zapíšeš entitu a architekturu, k tomu testbench, který obvod v simulaci budí.'],
      ['Funkční simulace', 'VHDL a testbench', 'průběhy signálů', 'Ověří se logika bez zpoždění. Chyba nalezená tady stojí nejméně času.'],
      ['Syntéza', 'VHDL', 'netlist', 'Z popisu vznikne netlist, tedy seznam prvků (LUT, klopné obvody) a jejich spojů. Nadbytečná logika se odstraní.'],
      ['Implementace', 'netlist, .xdc', 'rozmístěný a propojený návrh', 'Prvkům z netlistu se přidělí konkrétní místa na čipu (place) a mezi nimi se najdou spoje (route). U CPLD se tomu říká fitting.'],
      ['Časová kontrola', 'rozmístěný návrh', 'zpoždění cest', 'Teprve teď jsou známé délky spojů. Časová analýza nebo simulace ukáže, jestli se vše stihne ustálit během periody hodin.'],
      ['Generování bitstreamu', 'rozmístěný návrh', 'soubor .bit', 'Návrh se převede na posloupnost bitů: obsahy LUT, nastavení multiplexorů a spojů.'],
      ['Konfigurace', 'soubor .bit', 'běžící obvod', 'Bitstream se nahraje do čipu, obvykle přes JTAG. Do SRAM je to do vypnutí napájení, do flash natrvalo.']];
    const go = stepper($('#pdFlow'), () => T.length - 1, i => { P[0].innerHTML = `<p><b>${T[i][0]}.</b> ${T[i][3]}</p>`;
      P[1].innerHTML = `<table class="truth"><thead><tr><th>krok</th><th class="sep">vstup</th><th class="sep">výstup</th></tr></thead><tbody>${T.map((t, k) => `<tr${k === i ? ' class="hi"' : ''}><td>${t[0]}</td><td class="sep">${t[1]}</td><td class="sep">${t[2]}</td></tr>`).join('')}</tbody></table>` }); go(0);
  }
}

/* ==================== 8. VHDL: types ==================== */
/* ---------- the alarm entity as a circuit (ˍ is U+02CD, a plain _ would start a subscript) ---------- */
{ const h = $('#vhAlarm');
  if (h) S.logic(h, { w: 500, h: 125, style: 'iec', sim: true, labelW: 70, trace: ['door', 'window', 'armed', ['o', 'openˍi'], ['siren_L', 'sirenˍL']], alt: 'Schéma entity Alarm: OR a za ním NAND',
    nodes: { door: { t: 'in', x: 95, y: 30, v: 1 }, window: { t: 'in', x: 95, y: 55 }, armed: { t: 'in', x: 95, y: 95 }, o: { t: 'or', x: 165, y: 42 }, n: { t: 'nand', x: 305, y: 52 }, siren_L: { t: 'out', x: 400, y: 52, label: 'sirenˍL' } },
    wires: [['door', 'o.0', { mid: 140 }], ['window', 'o.1', { mid: 140 }], ['o', 'n.0', { label: 'openˍi' }], ['armed', 'n.1', { mid: 285 }], ['n', 'siren_L']] });
}

/* ---------- resolution function of std_logic ---------- */
{ const P = parts('#vhRes', 3), V = [...'UX01ZWLH-'], R9 = ['UUUUUUUUU', 'UXXXXXXXX', 'UX0X0000X', 'UXX11111X', 'UX01ZWLHX', 'UX01WWWWX', 'UX01LWLWX', 'UX01HWWHX', 'UXXXXXXXX'];
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite'); const note = srcLine('#vhRes');
    const draw = v => { const i = V.indexOf(v.a), j = V.indexOf(v.b), r = R9[i][j];
      P[1].innerHTML = `<table class="truth los-res"><thead><tr><th></th>${V.map((q, k) => `<th class="${k ? '' : 'sep'}${k === j ? ' rc' : ''}">${q}</th>`).join('')}</tr></thead><tbody>${V.map((q, k) => `<tr><th class="${k === i ? 'rc' : ''}">${q}</th>${[...R9[k]].map((c, m) => `<td class="${m ? '' : 'sep'}${k === i && m === j ? ' hi' : k === i || m === j ? ' rc' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      P[2].innerHTML = `zdroj 1 = <b class="nv">${v.a}</b>, zdroj 2 = <b class="nv">${v.b}</b>, signál = <b class="nv">${r}</b>`;
      const has2 = c => v.a === c || v.b === c, weak = c => 'WLH'.includes(c);
      note.textContent = has2('U') ? 'Neinicializovaný zdroj přebije všechno.' : has2('X') || has2('-') ? 'Neznámá silná hodnota nebo pomlčka dá X.' : v.a === v.b ? 'Oba zdroje se shodují.' : has2('Z') ? 'Odpojený zdroj o hodnotě nerozhoduje, platí ten druhý.' : weak(v.a) && weak(v.b) ? 'Dvě slabé hodnoty se neshodují, výsledek je neznámá slabá W.' : weak(v.a) || weak(v.b) ? 'Silná hodnota přebije slabou, stejně jako výstup hradla přetlačí pull-up rezistor.' : 'Dvě silné hodnoty proti sobě: konflikt.' };
    const O = V.map(c => [c, `'${c}'`]); draw(S.ui.controls(P[0], [{ id: 'a', label: 'Zdroj 1', value: '0', options: O }, { id: 'b', label: 'Zdroj 2', value: 'H', options: O }], draw));
  }
}

/* ---------- shifts and rotations ---------- */
{ const P = parts('#vhShift', 2);
  if (P) { P[1].className = 'scroll'; const note = srcLine('#vhShift'), one = { SLL: s => s.slice(1) + '0', SRL: s => '0' + s.slice(0, -1), SLA: s => s.slice(1) + s.at(-1), SRA: s => s[0] + s.slice(0, -1), ROL: s => s.slice(1) + s[0], ROR: s => s.at(-1) + s.slice(0, -1) };
    const T = { SLL: 'Zprava se doplňují nuly. Násobí číslo bez znaménka dvěma, dokud nevypadne jednička.', SRL: 'Zleva se doplňují nuly. Dělí číslo bez znaménka dvěma.', SLA: 'Zprava se opakuje nejnižší bit. V praxi se nepoužívá, násobení dvěma to není.', SRA: 'Zleva se opakuje znaménkový bit. Dělí dvěma i záporná čísla, zaokrouhluje dolů.', ROL: 'Bit, který vlevo vypadne, se vrátí zprava.', ROR: 'Bit, který vpravo vypadne, se vrátí zleva.' };
    const draw = v => { let s = v.d; for (let i = 0; i < v.n; i++) s = one[v.o](s); const left = 'SLL SLA ROL'.includes(v.o), fresh = i => left ? i >= 8 - v.n : i < v.n, row = (n, x, f) => `<tr><td>${n}</td>${[...x].map((q, i) => `<td class="${i ? '' : 'sep'}${f && f(i) ? ' hi' : ''}">${q}</td>`).join('')}<td class="sep">${parseInt(x, 2)}</td><td>${S.num(sgn(parseInt(x, 2), 8), 0)}</td></tr>`;
      P[1].innerHTML = `<table class="truth los-res"><thead><tr><th></th>${[7, 6, 5, 4, 3, 2, 1, 0].map((k, i) => `<th${i ? '' : ' class="sep"'}>${k}</th>`).join('')}<th class="sep">bez znaménka</th><th>se znaménkem</th></tr></thead><tbody>${row('před', v.d)}${row('po', s, fresh)}</tbody></table>`; note.textContent = `${T[v.o]} Zvýrazněné bity jsou doplněné.` };
    draw(S.ui.controls(P[0], [{ id: 'd', label: 'Vektor', value: '10110100', options: ['10110100', '00010110', '11110001'].map(q => [q, q]) }, { id: 'o', label: 'Operace', value: 'SRA', options: Object.keys(T).map(q => [q, q]) }, { id: 'n', label: 'O kolik', min: 0, max: 7, step: 1, value: 2 }], draw));
  }
}

/* ---------- conversions between vector, unsigned, signed and integer ---------- */
{ const P = parts('#vhConv', 4);
  if (P) { P[1].className = 'scroll'; P[2].setAttribute('aria-live', 'polite'); P[3].className = 'out';
    const N = { v: ['std_logic_vector', 100, 120], u: ['unsigned', 300, 40], s: ['signed', 300, 200], i: ['integer', 480, 120] }, E = ['vu', 'vs', 'us', 'ui', 'si'];
    const call = (to, x, from) => from === 'i' ? `to_${N[to][0]}(${x}, 8)` : to === 'i' ? `to_integer(${x})` : `${N[to][0]}(${x})`;
    const draw = v => { const { f, t } = v, mid = v.m, path = f === t ? [f] : (f + t === 'vi' || f + t === 'iv') ? [f, mid, t] : [f, t]; let x = f; for (let k = 1; k < path.length; k++) x = call(path[k], x, path[k - 1]);
      const on = (a, b) => path.some((q, k) => k && [q + path[k - 1], path[k - 1] + q].includes(a + b));
      P[1].innerHTML = `<svg class="dg los-cv" viewBox="0 0 560 240" width="560" style="display:block;margin:0 auto" role="img" aria-label="Převody mezi typy std_logic_vector, unsigned, signed a integer">${E.map(e => `<path${on(e[0], e[1]) ? ' class="on"' : ''} d="M${N[e[0]][1]},${N[e[0]][2]}L${N[e[1]][1]},${N[e[1]][2]}"/>`).join('')}${Object.entries(N).map(([k, [n, a, b]]) => `<rect${path.includes(k) ? ' class="on"' : ''} x="${a - 68}" y="${b - 18}" width="136" height="36" rx="6"/><text x="${a}" y="${b + 5}">${n}</text>`).join('')}<text class="cap" x="236" y="124">přetypování</text><text class="cap" x="356" y="124">funkce</text></svg>`;
      P[2].innerHTML = `<p class="vh"><code>${t} &lt;= ${x};</code></p>`;
      const num = path.includes('s') ? sgn(v.x, 8) : path.includes('u') ? v.x : null; P[3].innerHTML = `bity <b class="nv">${bin(v.x, 8)}</b>, jako unsigned ${S.nv(v.x, 0, { w: 3 })}, jako signed ${S.nv(sgn(v.x, 8), 0, { sign: true, w: 4 })}`;
      note.textContent = f === t ? 'Stejný typ, převod není potřeba.' : num === null ? '' : path.length === 3 ? 'Přímý převod není. Mezikrok rozhodne, jestli mají bity znaménko.' : path.includes('i') ? 'Převodní funkce z balíku numeric_std. Směrem k bitům potřebuje šířku, tady 8.' : 'Přetypování nemění žádný bit, jen jejich výklad.' };
    const note = srcLine('#vhConv'), O = Object.entries(N).map(([k, q]) => [k, `${q[0]} (${k})`]);
    draw(S.ui.controls(P[0], [{ id: 'f', label: 'Z typu', value: 'v', options: O }, { id: 't', label: 'Na typ', value: 'i', options: O }, { id: 'm', label: 'Bity jsou', value: 'u', options: [['u', 'bez znaménka'], ['s', 'se znaménkem']], when: q => q.f + q.t === 'vi' || q.f + q.t === 'iv' }, { id: 'x', label: 'Hodnota bitů', min: 0, max: 255, step: 1, value: 200 }], draw));
  }
}

/* ---------- the same bits added as unsigned and signed ---------- */
{ const P = parts('#vhAdd', 2);
  if (P) { P[1].className = 'scroll'; const note = srcLine('#vhAdd');
    const draw = v => { const ext = q => v.t === 's' ? sgn(q, 4) & 31 : q, val = (q, n) => v.t === 's' ? sgn(q, n) : q, r4 = v.a + v.b & 15, r5 = ext(v.a) + ext(v.b) & 31, T = v.t === 's' ? 'signed' : 'unsigned', ok = val(r4, 4) === val(r5, 5), f = q => S.num(q, 0);
      const row = (n, q, w, hi) => `<tr${hi ? ' class="hi"' : ''}><td><code>${n}</code></td><td class="sep">${bin(q, w)}</td><td class="sep">${f(val(q, w))}</td></tr>`;
      P[1].innerHTML = `<table class="truth"><thead><tr><th>výraz</th><th class="sep">bity</th><th class="sep">hodnota</th></tr></thead><tbody>${row('a', v.a, 4)}${row('b', v.b, 4)}${row('a + b', r4, 4)}${row('a + b po resize', r5, 5, 1)}</tbody></table>`;
      note.textContent = ok ? 'Výsledek se vešel do čtyř bitů, oba součty mají stejnou hodnotu.' : 'Do čtyř bitů se výsledek nevešel, správnou hodnotu má jen součet po rozšíření.' };
    draw(S.ui.controls(P[0], [{ id: 't', label: 'Typ', value: 'u', options: [['u', 'unsigned'], ['s', 'signed']] }, { id: 'a', label: 'a (bity jako číslo)', min: 0, max: 15, step: 1, value: 14 }, { id: 'b', label: 'b (bity jako číslo)', min: 0, max: 15, step: 1, value: 3 }], draw));
  }
}

/* ==================== 9. Describing circuits in VHDL ==================== */
const codeBox = (h, lines, on) => { h.innerHTML = `<div class="pp-code">${lines.map((l, i) => `<div${on.includes(i) ? ' class="on"' : ''}>${l.replace(/&/g, '&amp;').replace(/</g, '&lt;') || ' '}</div>`).join('')}</div>` };

/* ---------- priority encoder: WHEN–ELSE and WITH–SELECT side by side with the circuit ---------- */
{ const P = parts('#ppPri', 4);
  if (P) { P[2].className = 'scroll'; P[3].className = 'out'; P[3].setAttribute('aria-live', 'polite'); const C = ['"11"', '"10"', '"01"', '"00"'];
    const draw = v => { const x = [v.i3, v.i2, v.i1, v.i0].map(Number), k = x[0] ? 0 : x[1] ? 1 : x[2] ? 2 : 3, chain = v.z === 'w';
      codeBox(P[1], chain ? ['code  <= "11" WHEN input(3) = \'1\' ELSE', '         "10" WHEN input(2) = \'1\' ELSE', '         "01" WHEN input(1) = \'1\' ELSE', '         "00";', 'valid <= OR input;'] : ['WITH input SELECT?                -- VHDL-2008', '    code <= "11" WHEN "1---",', '            "10" WHEN "01--",', '            "01" WHEN "001-",', '            "00" WHEN OTHERS;', 'valid <= OR input;'], [chain ? k : k + 1]);
      const nodes = {}, wires = [];
      if (chain) { nodes.c3 = { t: 'in', x: 60, y: 138, label: C[3] };
        [2, 1, 0].forEach((j, q) => { const X = 110 + q * 150, Y = 90 - q * 20; nodes['m' + j] = { t: 'box', x: X, y: Y, w: 64, title: 'MUX', l: ['1', '0'], b: ['S'], r: ['Y'], hot: k === j }; nodes['c' + j] = { t: 'in', x: X - 30, y: Y + 28, label: C[j] }; nodes['s' + j] = { t: 'in', x: X + 20, y: 205, label: `input(${3 - j}) = ${x[j]}` };
          wires.push(['c' + j, `m${j}.1`, { hot: k === j }], ['s' + j, `m${j}.S`, { hot: !!x[j] }], [q ? `m${j + 1}.Y` : 'c3', `m${j}.0`, { hot: k > j }]) });
        nodes.code = { t: 'out', x: 510, y: 78 }; wires.push(['m0.Y', 'code', { hot: true }]) }
      else { const pat = ['1---', '01--', '001-', 'OTHERS']; nodes.M = { t: 'box', x: 200, y: 20, w: 120, title: 'MUX', l: pat, b: ['S'], r: ['Y'] }; pat.forEach((p, j) => { nodes['c' + j] = { t: 'in', x: 130, y: 48 + 20 * j, label: C[j] }; wires.push(['c' + j, 'M.' + p, { hot: k === j }]) });
        nodes.s = { t: 'in', x: 220, y: 205, label: `input = "${x.join('')}"` }; nodes.code = { t: 'out', x: 400, y: 48 }; wires.push(['s', 'M.S'], ['M.Y', 'code', { hot: true }]) }
      S.logic(P[2], { w: 570, h: 220, style: 'iec', nodes, wires, alt: chain ? 'Tři multiplexory 2 : 1 za sebou, poslední má nejvyšší prioritu' : 'Jeden multiplexor řízený celým vstupem' });
      P[3].innerHTML = `input = <b class="nv">${x.join('')}</b>, code = <b class="nv">${C[k].slice(1, 3)}</b>, valid = ${nvb(x.some(Boolean))}`;
      note.textContent = chain ? 'První podmínka v textu řídí poslední multiplexor, ten nejblíž výstupu. Proto má nejvyšší prioritu.' : 'Všechny vzory se porovnávají najednou a žádné dva se nepřekrývají, na pořadí řádků proto nezáleží.' };
    const note = srcLine('#ppPri');
    draw(S.ui.controls(P[0], [{ id: 'z', label: 'Zápis', value: 'w', options: [['w', 'WHEN–ELSE'], ['s', 'WITH–SELECT']] }, chk('i3', 'input(3)'), chk('i2', 'input(2)', true), chk('i1', 'input(1)', true), chk('i0', 'input(0)')], draw));
  }
}

/* ---------- full adder from two half adders ---------- */
{ const h = $('#ppFa'), ha = i => [i.a, i.b].every(q => q === 0 || q === 1) ? { sum: i.a ^ i.b, cout: i.a & i.b } : { sum: 'x', cout: 'x' };
  if (h) { h.classList.add('scroll'); S.logic(h, { w: 600, h: 130, style: 'iec', sim: true, labelW: 50, trace: ['a', 'b', 'cin', 'sum', 'cout'], alt: 'Úplná sčítačka: dvě půlsčítačky a hradlo OR',
    nodes: { cin: { t: 'in', x: 65, y: 22 }, a: { t: 'in', x: 65, y: 68, v: 1 }, b: { t: 'in', x: 65, y: 92, v: 1 }, h1: { t: 'box', x: 130, y: 40, w: 90, title: 'h1', l: ['a', 'b'], r: ['sum', 'cout'], f: ha }, h2: { t: 'box', x: 310, y: 20, w: 90, h: 58, title: 'h2', l: ['a', 'b'], r: ['sum', 'cout'], f: ha }, o: { t: 'or', x: 450, y: 78 }, sum: { t: 'out', x: 530, y: 48 }, cout: { t: 'out', x: 530, y: 78 } },
    wires: [['cin', 'h2.a', { via: [[285, 22], [285, 48]] }], ['a', 'h1.a'], ['b', 'h1.b', { mid: 95 }], ['h1.sum', 'h2.b', { label: 's1ˍi' }], ['h1.cout', 'o.1', { label: 'c1ˍi', via: [[245, 88], [245, 114], [430, 114], [430, 88]] }], ['h2.cout', 'o.0'], ['h2.sum', 'sum'], ['o', 'cout']] }) }
}

/* ---------- FOR–GENERATE unrolled ---------- */
{ const P = parts('#ppGen', 3);
  if (P) { P[2].className = 'scroll'; const note = srcLine('#ppGen');
    const draw = v => { const n = v.n, W = 150 * (n - 1) + 170, nodes = { d0: { t: 'in', x: 70, y: 40, label: 'd(0)', v: 1 } }, wires = [['d0', 'x1.0']];
      codeBox(P[1], ['t_i(0) <= d(0);', ...[...Array(n - 1)].map((_, i) => `t_i(${i + 1}) <= t_i(${i}) XOR d(${i + 1});   -- n = ${i + 1}`), `odd <= t_i(${n - 1});`], [...Array(n - 1).keys()].map(i => i + 1));
      for (let k = 1; k < n; k++) { const x = 150 * k - 50, y = 40 + 10 * k; nodes['x' + k] = { t: 'xor', x, y }; nodes['d' + k] = { t: 'in', x: k > 1 ? x - 14 : 70, y: y + 10 + (k > 1 ? 0 : 4), label: `d(${k})` }; wires.push(['d' + k, `x${k}.1`]); if (k > 1) wires.push(['x' + (k - 1), `x${k}.0`]) }
      nodes.odd = { t: 'out', x: 150 * (n - 1) + 40, y: 40 + 10 * (n - 1) }; wires.push(['x' + (n - 1), 'odd']);
      P[2].style.setProperty('--w', W + 'px'); S.logic(P[2], { w: W, h: 80 + 10 * n, style: 'iec', sim: true, nodes, wires, alt: 'Řetěz hradel XOR' });
      note.innerHTML = `Počet hradel XOR: ${S.nv(n - 1, 0)}. Každý průchod cyklem přidal jedno.` };
    draw(S.ui.controls(P[0], [{ id: 'n', label: 'BITS', min: 2, max: 6, step: 1, value: 4 }], draw));
  }
}

/* ---------- testbench step by step ---------- */
{ const P = parts('#ppTb', 5);
  if (P) { P[2].className = 'scroll'; P[3].className = 'pp-con'; P[3].setAttribute('aria-live', 'polite');
    const DUT = { ok: ['siren_L <= (door OR window) NAND armed', (d, w, a) => +!((d | w) & a)], and: ['siren_L <= (door OR window) AND armed', (d, w, a) => (d | w) & a], both: ['siren_L <= (door AND window) NAND armed', (d, w, a) => +!(d & w & a)], win: ['siren_L <= door NAND armed', (d, w, a) => +!(d & a)] };
    const set = (n, x) => [`${n} <= '${x}';`, s => { s.next[n] = x; return `Hodnota ${n} se jen naplánuje. Projeví se, až se proces zastaví na WAIT.` }], wait = ['WAIT FOR 10 ns;', s => { s.t += 10; return 'Proces čeká, naplánované hodnoty platí a obvod na ně reaguje. V průběhu přibylo 10 ns.' }], ask = (x, m) => [`ASSERT siren_L = '${x}' REPORT "${m}" SEVERITY error;`, s => { const ok = s.y === x; s.log.push(`${s.t} ns: ${ok ? 'v pořádku, nic se nevypíše' : `<b>Error: ${m}</b>`}`); return `Kontrola: siren_L má být '${x}' a je '${s.y}'.` }];
    const L = [set('door', 0), set('window', 0), set('armed', 1), wait, ask(1, 'v klidu houka'), set('door', 1), wait, ask(0, 'dvere nehlasi'), set('armed', 0), wait, ask(1, 'vypnuty alarm houka'), ['WAIT;', () => 'Proces navždy čeká, test skončil.']]; let v;
    const draw = i => { const s = { next: {}, cur: { door: 'x', window: 'x', armed: 'x' }, y: 'x', t: 0, log: [] }, h = { door: '', window: '', armed: '', siren_L: '' }; let m = 'Všechny signály mají zatím hodnotu U, čas je 0 ns.';
      L.slice(0, i).forEach(l => { const t0 = s.t; m = l[1](s); if (s.t > t0) { Object.assign(s.cur, s.next); s.y = DUT[v.f][1](s.cur.door, s.cur.window, s.cur.armed); for (const n of ['door', 'window', 'armed']) h[n] += `${s.cur[n]}`.repeat(2); h.siren_L += `${s.y}`.repeat(2) } });
      codeBox(P[1], L.map(l => l[0]), i ? [i - 1] : []);
      S.wave(P[2], { cell: 60, labelW: 76, tick: 'dílek', marks: [2, 4, 6].map(at => ({ at, label: `${at * 5} ns` })), signals: Object.keys(h).map((n, k) => ({ name: n.replace('_', 'ˍ'), c: k + 1, d: h[n].padEnd(7, ' ') })), alt: 'Průběh signálů v testbenchi' });
      P[3].innerHTML = `<p class="src">${m}</p><p class="src">Výpis kontrol: ${s.log.join(' · ') || 'zatím nic'}</p>` };
    const go = stepper(P[4], () => L.length, i => draw(i)); v = S.ui.controls(P[0], [{ id: 'f', label: 'Testovaný obvod', value: 'ok', options: [['ok', 'správný'], ['and', 'AND místo NAND'], ['both', 'door AND window'], ['win', 'zapomenuté okno']] }], q => { v = q; go(0) }); go(0);
  }
}

/* ==================== 10. Flip-flops ==================== */
/* Waveforms in small cells, one output delay = 1 cell: out[i] shows the state after everything up to cell i − 1.
   An edge at cell i samples the data of cell i − 1 (just before the edge). */
const ckW = (n, p) => [...Array(n).keys()].map(i => +(i % p >= p / 2));
const seqW = (D, C, { mode = 'rise', clr, sclr, q0 = 0 } = {}) => { let q = q0; const out = [q0];
  for (let i = 0; i < C.length - 1; i++) { const p = i ? C[i - 1] : C[0], d = i ? D[i - 1] : D[0];
    if (mode === 'latch') { if (C[i]) q = D[i] } else if (mode === 'rise' ? C[i] && !p : !C[i] && p) q = sclr && sclr[i - 1] ? 0 : d;
    if (clr && clr[i]) q = 0; out.push(q) } return out };
const edgesOf = (C, up = 1) => C.flatMap((c, i) => i && c === up && C[i - 1] !== up ? [i] : []);
const dff = (i, s) => { if (i.C === 1 && s.c === 0) s.q = i.D; s.c = i.C; s.q ??= 0; return { Q: s.q, Qn: s.q === 0 ? 1 : s.q === 1 ? 0 : 'x' } };

/* ---------- RS latch from NOR or NAND, with the race after releasing both inputs ---------- */
{ const P = parts('#klRs', 3);
  if (P) { P[1].className = 'sim-bar'; let sim, act, a, b; const B = (t, f) => { const q = P[1].appendChild(document.createElement('button')); q.type = 'button'; q.textContent = t; q.onclick = () => { f(); sim.start() } };
    B('Set', () => { sim.set(b, 1 - act); sim.set(a, act) }); B('Reset obvodu', () => { sim.set(a, 1 - act); sim.set(b, act) }); B('Oba do klidu', () => { sim.set(a, 1 - act); sim.set(b, 1 - act) }); B('Oba aktivní', () => { sim.set(a, act); sim.set(b, act) });
    const draw = v => { const nor = v.g === 'nor'; if (sim) sim.stop(); act = nor ? 1 : 0; const top = nor ? 'R' : '/S', bot = nor ? 'S' : '/R'; [a, b] = nor ? ['bot', 'top'] : ['top', 'bot'];
      sim = S.logic(P[2], { w: 540, h: 180, style: 'iec', sim: true, limit: 28, labelW: 50, trace: [['bot', bot], ['top', top], 'Q', 'Q*'], alt: `Klopný obvod RS ze dvou hradel ${nor ? 'NOR' : 'NAND'}`,
        nodes: { top: { t: 'in', x: 100, y: 40, label: top, v: 1 - act }, bot: { t: 'in', x: 100, y: 140, label: bot, v: 1 - act }, g1: { t: v.g, x: 210, y: 50, init: 0 }, g2: { t: v.g, x: 210, y: 130, init: 1 }, p1: { t: 'pt', x: 310, y: 50 }, p2: { t: 'pt', x: 310, y: 130 }, Q: { t: 'out', x: 400, y: 50 }, 'Q*': { t: 'out', x: 400, y: 130 } },
        wires: [['top', 'g1.0'], ['bot', 'g2.1'], ['g1', 'p1'], ['g2', 'p2'], ['p1', 'Q'], ['p2', 'Q*'], ['p1', 'g2.0', { via: [[310, 74], [180, 106], [180, 120]] }], ['p2', 'g1.1', { via: [[310, 106], [180, 74], [180, 60]] }]] }).sim };
    draw(S.ui.controls(P[0], [{ id: 'g', label: 'Hradla', value: 'nor', options: [['nor', 'NOR (vstupy aktivní v 1)'], ['nand', 'NAND (vstupy aktivní v 0)']] }], draw));
  }
}

/* ---------- master–slave D flip-flop from two latches ---------- */
{ const h = $('#klMs'), latch = low => (i, s) => { if (i.E === (low ? 0 : 1)) s.q = i.D; return { Q: s.q ?? 0 } };
  if (h) { h.classList.add('scroll'); S.logic(h, { w: 560, h: 150, style: 'iec', sim: true, labelW: 50, trace: ['D', 'clk', ['m.Q', 'q'], 'Q'], alt: 'Klopný obvod D ze dvou latchů, první je průhledný při clk = 0, druhý při clk = 1',
    nodes: { D: { t: 'in', x: 80, y: 48, v: 1 }, clk: { t: 'in', x: 80, y: 120 }, p: { t: 'pt', x: 130, y: 120 }, m: { t: 'box', x: 170, y: 20, w: 90, title: 'řídicí', l: ['D', '!E'], r: ['Q'], f: latch(1) }, s: { t: 'box', x: 340, y: 20, w: 90, title: 'podřízený', l: ['D', 'E'], r: ['Q'], f: latch(0) }, Q: { t: 'out', x: 490, y: 48 } },
    wires: [['D', 'm.D'], ['clk', 'p'], ['p', 'm.E', { via: [[130, 68]] }], ['p', 's.E', { via: [[305, 120], [305, 68]] }], ['m.Q', 's.D', { label: 'q' }], ['s.Q', 'Q']] }) }
}

/* ---------- latch D from four NAND gates and the master–slave flip-flop from two of them ----------
   one latch: x = left edge of the input gates, d / e = sources of D and E, p = prefix of the node names */
const nandLatch = (p, x, d, e) => ({
  nodes: { [p + 'e']: { t: 'pt', x: x - 70, y: 140 }, [p + '1']: { t: 'nand', x, y: 50, init: 1 }, [p + '2']: { t: 'nand', x, y: 130, init: 1 }, [p + 's']: { t: 'pt', x: x + 85, y: 50 }, [p + '3']: { t: 'nand', x: x + 160, y: 60, init: 0 }, [p + '4']: { t: 'nand', x: x + 160, y: 120, init: 1 }, [p + 'q']: { t: 'pt', x: x + 250, y: 60 } },
  wires: [d, e, [p + 'e', p + '2.1'], [p + 'e', p + '1.1', { via: [[x - 70, 60]] }], [p + '1', p + 's'], [p + 's', p + '3.0'], [p + 's', p + '2.0', { via: [[x + 85, 90], [x - 30, 90], [x - 30, 120]] }], [p + '2', p + '4.1'], [p + '3', p + 'q'], [p + 'q', p + '4.0', { via: [[x + 250, 78], [x + 135, 102], [x + 135, 110]] }]] });
{ const h = $('#klNand');
  if (h) { h.classList.add('scroll'); const L = nandLatch('a', 190, ['D', 'a1.0'], ['E', 'ae']); S.logic(h, { w: 560, h: 170, style: 'iec', sim: true, labelW: 50, trace: ['D', 'E', ['a1', '/S'], ['a2', '/R'], 'Q', 'Q*'], alt: 'Latch D ze čtyř hradel NAND, druhé vstupní hradlo bere výstup prvního',
    nodes: { D: { t: 'in', x: 80, y: 40, v: 1 }, E: { t: 'in', x: 80, y: 140 }, ...L.nodes, an: { t: 'pt', x: 440, y: 120 }, Q: { t: 'out', x: 490, y: 60 }, 'Q*': { t: 'out', x: 490, y: 120 } },
    wires: [...L.wires.map(w => w[1] === 'a3.0' ? [...w, { label: '/S' }] : w[1] === 'a4.1' ? [...w, { label: '/R' }] : w), ['aq', 'Q'], ['a4', 'an'], ['an', 'Q*'], ['an', 'a3.1', { via: [[440, 102], [325, 78], [325, 70]] }]] });
    srcLine('#klNand').textContent = 'Horní vstupní hradlo dává /S, dolní /R. Pravá dvojice je paměť RS z hradel NAND.' }
}
{ const h = $('#klGate');
  if (h) { h.classList.add('scroll'); const fb = (p, x) => [p + '4', p + '3.1', { via: [[x + 250, 120], [x + 250, 102], [x + 135, 78], [x + 135, 70]] }], A = nandLatch('a', 230, ['D', 'a1.0'], ['i', 'ae', { via: [[160, 170]] }]), B = nandLatch('b', 590, ['aq', 'b1.0', { via: [[480, 40]], label: 'q' }], ['c', 'be', { via: [[520, 200]] }]);
    S.logic(h, { w: 940, h: 220, style: 'iec', sim: true, labelW: 50, trace: ['D', 'clk', ['a1', '/S₁'], ['a2', '/R₁'], ['a3', 'q'], ['b1', '/S₂'], ['b2', '/R₂'], 'Q'], alt: 'Klopný obvod D typu master–slave z osmi hradel NAND a invertoru',
      nodes: { D: { t: 'in', x: 60, y: 40, v: 1 }, clk: { t: 'in', x: 60, y: 200 }, c: { t: 'pt', x: 85, y: 200 }, i: { t: 'not', x: 95, y: 170 }, ...A.nodes, ...B.nodes, Q: { t: 'out', x: 880, y: 60 } },
      wires: [['clk', 'c'], ['c', 'i.0', { via: [[85, 170]] }], ...[...A.wires, ...B.wires].map(w => ({ 'a3.0': '/S₁', 'a4.1': '/R₁', 'b3.0': '/S₂', 'b4.1': '/R₂' })[w[1]] ? [w[0], w[1], { label: ({ 'a3.0': '/S₁', 'a4.1': '/R₁', 'b3.0': '/S₂', 'b4.1': '/R₂' })[w[1]] }] : w), fb('a', 230), fb('b', 590), ['bq', 'Q']] }) }
}
/* ---------- table of the inner signals, one column per step ---------- */
{ const P = parts('#klTab', 2);
  if (P) { P[0].className = 'scroll'; P[1].className = 'src'; P[1].setAttribute('aria-live', 'polite'); P[1].style.minHeight = '4.8em'; const q = 'q_{t-1}', nq = '\\overline{q_{t-1}}', Q = 'Q_{t-1}';
    const K = [['\\overline{clk}', ['1', '1', '0'], 'Povolení prvního latche. Druhý bere přímo clk, takže je vždy otevřený jen jeden.'],
      ['/S_1', ['1', '0', '1'], 'NAND(D, clk̄). Při clk = 0 je to opak D, při clk = 1 vždy 1.'], ['/R_1', ['0', '1', '1'], 'NAND(/S₁, clk̄). Při clk = 0 vyjde D, při clk = 1 vždy 1.'],
      ['q', ['0', '1', q], 'Paměť z hradel NAND: /S₁ = 0 nastaví 1, /R₁ = 0 nastaví 0. Když jsou oba 1, drží. Do řádku paměti proto patří předchozí hodnota téhož výstupu.'],
      ['/S_2', ['1', '1', nq], 'NAND(q, clk). Při clk = 0 vždy 1, při clk = 1 opak q.'], ['/R_2', ['1', '1', q], 'NAND(/S₂, clk). Při clk = 0 vždy 1, při clk = 1 totéž co q.'],
      ['Q', [Q, Q, q], 'Při clk = 0 druhý latch drží, zapíše se předchozí hodnota Q. Při clk = 1 opisuje q, a to je hodnota D těsně před náběžnou hranou.']];
    const draw = i => { P[0].innerHTML = `<table class="truth"><thead><tr><th>clk</th><th>D</th>${K.map(([n], j) => `<th${[0, 1, 4].includes(j) ? ' class="sep"' : ''}>\\(${n}\\)</th>`).join('')}</tr></thead><tbody>${[['0', '0'], ['0', '1'], ['1', '–']].map((r, y) => `<tr><td>${r[0]}</td><td>${r[1]}</td>${K.map(([, c], j) => `<td class="${[0, 1, 4].includes(j) ? 'sep' : ''}${j === i - 1 ? ' hi' : ''}">\\(${j < i ? c[y] : '\\phantom{Q_{t-1}}'}\\)</td>`).join('')}</tr>`).join('')}</tbody></table>`; S.typeset(P[0]);
      P[1].textContent = i ? K[i - 1][2] : 'Nejdřív doplň sloupec sám podle schématu, potom dej Krok. Pomlčka u D znamená, že na něm nezáleží.' };
    stepper($('#klTab'), () => K.length, draw)(0) }
}

/* ---------- clock input marks ---------- */
{ const h = $('#klMarks');
  if (h) { h.classList.add('scroll'); const M = [['E', 'úroveň 1'], ['!E', 'úroveň 0'], ['>C', 'náběžná hrana'], ['>!C', 'sestupná hrana']]; S.logic(h, { w: 600, h: 100, style: 'iec', alt: 'Čtyři značky vstupu hodin: úroveň 1, úroveň 0, náběžná a sestupná hrana', nodes: Object.fromEntries(M.map(([c], i) => ['k' + i, { t: 'box', x: 45 + 145 * i, y: 8, w: 70, title: '', l: ['D', c], r: ['Q'], h: 58 }])), wires: [] });
    const g = h.querySelector('svg'); M.forEach(([, t], i) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'text'); Object.entries({ x: 80 + 145 * i, y: 90, class: 'dg-txt', 'text-anchor': 'middle' }).forEach(a => e.setAttribute(...a)); e.textContent = t; g.append(e) }) }
}

/* ---------- the same D into a latch and two edge-triggered flip-flops ---------- */
{ const P = parts('#klCmp', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'sim-bar'; const n = 40, C = ckW(n, 8); let D = '0011100000011110001000011011111110011110', v;
    const show = q => { v = q; const d = [...D].map(Number), sg = [{ name: 'C', d: C.join(''), c: 1 }, { name: 'D', d: D, c: 2 }]; if (v.l) sg.push({ name: 'latch', d: seqW(d, C, { mode: 'latch' }).join(''), c: 3 }); if (v.r) sg.push({ name: 'hrana ↑', d: seqW(d, C).join(''), c: 4 }); if (v.f) sg.push({ name: 'hrana ↓', d: seqW(d, C, { mode: 'fall' }).join(''), c: 5 });
      S.wave(P[1], { cell: 14, labelW: 70, signals: sg, marks: [...edgesOf(C).map(at => ({ at, c: 4 })), ...edgesOf(C, 0).map(at => ({ at, c: 5 }))], alt: 'Průběhy výstupu latche a obvodů řízených hranou' });
      note.textContent = 'Čárkované čáry jsou hrany hodin. Latch kopíruje D po celou dobu C = 1, obvody řízené hranou se změní nejvýš jednou za takt, těsně po své hraně. Všechny výstupy začínají v 0.' };
    const b = P[2].appendChild(document.createElement('button')), note = srcLine('#klCmp'); b.type = 'button'; b.textContent = 'Jiný průběh D';
    b.onclick = () => { let q = 0, left = 2; D = [...Array(n).keys()].map(i => { if (!left-- && i % 4) { q = 1 - q; left = 1 + Math.floor(Math.random() * 5) } else if (left < 0) left = 0; return q }).join(''); show(v) };
    show(S.ui.controls(P[0], [chk('l', 'latch (E = C)'), chk('r', 'náběžná hrana'), chk('f', 'sestupná hrana')], show));
  }
}

/* ---------- asynchronous clear and synchronous reset ---------- */
{ const P = parts('#klClr', 2);
  if (P) { P[1].className = 'scroll'; const n = 40, C = ckW(n, 8), one = Array(n).fill(1), note = srcLine('#klClr');
    const draw = v => { const R = [...Array(n).keys()].map(i => +(i >= v.at && i < v.at + v.w)), a = seqW(one, C, { clr: R, q0: 1 }), s = seqW(one, C, { sclr: R, q0: 1 }), hit = edgesOf(C).some(e => R[e - 1]);
      S.wave(P[1], { cell: 14, labelW: 90, marks: edgesOf(C).map(at => ({ at, c: 1 })), alt: 'Asynchronní Clear a synchronní reset na stejném signálu', signals: [{ name: 'clk', d: C.join(''), c: 1 }, { name: 'R', d: R.join(''), c: 2 }, { name: 'Q, async.', d: a.join(''), c: 3 }, { name: 'Q, sync.', d: s.join(''), c: 4 }] });
      note.textContent = hit ? 'Asynchronní Clear vynuloval výstup hned, synchronní reset až na náběžné hraně, která ho zastihla.' : 'Reset skončil dřív, než přišla náběžná hrana. Synchronní obvod si ho vůbec nevšiml, asynchronní ano.' };
    draw(S.ui.controls(P[0], [{ id: 'at', label: 'Začátek resetu', min: 6, max: 26, step: 1, value: 15 }, { id: 'w', label: 'Délka resetu', min: 1, max: 10, step: 1, value: 7 }], draw));
  }
}

/* ---------- JK and T, also built from D and JK ---------- */
{ const P = parts('#klJkt', 2);
  if (P) { P[1].className = 'scroll'; const jk = (i, s) => { if (i.C === 1 && s.c === 0) s.q = i.J === 1 && i.K === 1 ? 1 - (s.q ?? 0) : i.J === 1 ? 1 : i.K === 1 ? 0 : s.q ?? 0; s.c = i.C; s.q ??= 0; return { Q: s.q, Qn: 1 - s.q } }, clk = { t: 'in', clk: true };
    const V = { jk: { h: 140, trace: ['J', 'K', 'clk', 'Q'], nodes: { J: { t: 'in', x: 90, y: 38, v: 1 }, clk: { ...clk, x: 90, y: 62 }, K: { t: 'in', x: 90, y: 86, v: 1 }, F: { t: 'box', x: 230, y: 14, w: 80, title: 'JK', l: ['J', '>C', 'K'], r: ['Q', '!Q'], f: jk }, Q: { t: 'out', x: 400, y: 42 } }, wires: [['J', 'F.J', { mid: 150 }], ['clk', 'F.C'], ['K', 'F.K', { mid: 150 }], ['F.Q', 'Q']] },
      tjk: { h: 130, trace: ['T', 'clk', 'Q'], nodes: { T: { t: 'in', x: 90, y: 42, v: 1 }, clk: { ...clk, x: 90, y: 112 }, p: { t: 'pt', x: 150, y: 42 }, F: { t: 'box', x: 230, y: 14, w: 80, title: 'JK', l: ['J', '>C', 'K'], r: ['Q', '!Q'], f: jk }, Q: { t: 'out', x: 400, y: 42 } }, wires: [['T', 'p'], ['p', 'F.J'], ['p', 'F.K', { via: [[150, 82]] }], ['clk', 'F.C', { via: [[185, 112], [185, 62]] }], ['F.Q', 'Q']] },
      td: { h: 160, trace: ['T', 'clk', ['x', 'D'], 'Q'], nodes: { T: { t: 'in', x: 80, y: 50, v: 1 }, clk: { ...clk, x: 80, y: 110 }, x: { t: 'xor', x: 150, y: 60 }, F: { t: 'box', x: 280, y: 32, w: 80, title: 'D', l: ['D', '>C'], r: ['Q', '!Q'], f: dff }, p: { t: 'pt', x: 410, y: 60 }, Q: { t: 'out', x: 450, y: 60 } }, wires: [['T', 'x.0'], ['x', 'F.D'], ['clk', 'F.C', { via: [[240, 110], [240, 80]] }], ['F.Q', 'p'], ['p', 'Q'], ['p', 'x.1', { via: [[410, 140], [125, 140], [125, 70]] }]] },
      jkd: { h: 185, trace: ['J', 'K', 'clk', ['o', 'D'], 'Q'], nodes: { J: { t: 'in', x: 70, y: 40, v: 1 }, K: { t: 'in', x: 70, y: 100, v: 1 }, clk: { ...clk, x: 270, y: 145 }, a: { t: 'and', x: 140, y: 50 }, b: { t: 'and', x: 140, y: 110, neg: [0] }, o: { t: 'or', x: 240, y: 80 }, F: { t: 'box', x: 360, y: 52, w: 70, title: 'D', l: ['D', '>C'], r: ['Q', '!Q'], f: dff }, p: { t: 'pt', x: 475, y: 80 }, Q: { t: 'out', x: 500, y: 80 } }, wires: [['J', 'a.0'], ['K', 'b.0'], ['a', 'o.0'], ['b', 'o.1'], ['o', 'F.D'], ['clk', 'F.C', { via: [[320, 145], [320, 100]] }], ['F.Q', 'p'], ['p', 'Q'], ['p', 'b.1', { via: [[475, 172], [115, 172], [115, 120]] }], ['F.Qn', 'a.1', { via: [[455, 100], [455, 14], [115, 14], [115, 60]] }]] } };
    let g; const draw = v => { if (g) g.sim.stop(); g = S.logic(P[1], { w: 550, style: 'iec', sim: true, labelW: 50, alt: 'Klopný obvod řízený náběžnou hranou', ...V[v.z] }) };
    draw(S.ui.controls(P[0], [{ id: 'z', label: 'Zapojení', value: 'jk', options: [['jk', 'JK'], ['tjk', 'T z JK'], ['td', 'T z D'], ['jkd', 'JK z D']] }], draw)); const s = srcLine('#klJkt'); s.textContent = 'Tlačítko Impuls přidá jeden takt hodin. Všechny obvody jsou řízené náběžnou hranou, výstup se změní jeden krok po ní.';
  }
}

/* ---------- setup and hold window ---------- */
{ const P = parts('#klMeta', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite'); const note = srcLine('#klMeta'), n = 34, e = 14, su = 4, ho = 2;
    const draw = v => { const at = e + v.x, k = v.x <= -su ? 1 : v.x >= ho ? 0 : 2, q = [...Array(n).keys()].map(i => i < e + 3 ? '0' : k < 2 ? k : i < e + 13 ? 'x' : ' ').join('');
      S.wave(P[1], { cell: 15, labelW: 50, marks: [{ at: e - su, c: 3, label: 't_{su}' }, { at: e, c: 1 }, { at: e + ho, c: 3, label: 't_h' }], alt: 'Změna D vůči hraně hodin', signals: [{ name: 'clk', d: [...Array(n).keys()].map(i => +(i >= e && i < e + 12)).join(''), c: 1 }, { name: 'D', d: [...Array(n).keys()].map(i => +(i >= at)).join(''), c: 2 }, { name: 'Q', d: q, c: 4 }] });
      P[2].innerHTML = `D se mění ${S.nv(v.x, 0, { sign: true, w: 3 })} ns od hrany, t<sub>su</sub> = ${su} ns, t<sub>h</sub> = ${ho} ns, Q = <b class="nv">${k < 2 ? k : '?'}</b>`;
      note.textContent = k === 1 ? 'Předstih je dodržený, uloží se nová hodnota 1.' : k === 0 ? 'Změna přišla až po uplynutí přesahu, uloží se stará hodnota 0.' : 'Změna padla do zakázaného okna. Výstup může být metastabilní, výslednou hodnotu ani dobu ustálení nejde předpovědět.' };
    draw(S.ui.controls(P[0], [{ id: 'x', label: 'Změna D vůči hraně [ns]', min: -10, max: 10, step: 1, value: -6 }], draw));
  }
}

/* ---------- register – logic – register: does the period suffice? ---------- */
{ const P = parts('#klFmax', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite'); const note = srcLine('#klFmax'), e = 6, n = 32;
    const draw = v => { const sum = v.p + v.k + v.s, bus = (a, x) => [...Array(n).keys()].map(i => i === 0 || i === a + x ? '=' : i < a ? '.' : i < a + x ? 'x' : '.').join('');
      S.wave(P[1], { cell: 17, labelW: 90, tick: 't [ns]', every: 2, marks: [{ at: e, c: 1, label: 'hrana' }, { at: e + v.T - v.s, c: 3 }, { at: e + v.T, c: 1, label: 'další hrana' }], alt: 'Cesta dat mezi dvěma registry v jedné periodě', signals: [{ name: 'clk', d: [...Array(n).keys()].map(i => +(i >= e && (i - e) % v.T < v.T / 2)).join(''), c: 1 }, { name: 'výstup 1', d: bus(e + v.p, 0), data: ['staré', 'nové'], c: 2 }, { name: 'vstup 2', d: bus(e + v.p, v.k), data: ['staré', 'nové'], c: 4 }] });
      P[2].innerHTML = `t<sub>pd</sub> + t<sub>komb</sub> + t<sub>su</sub> = ${S.nv(sum, 0, { w: 2 })} ns, rezerva = ${S.nv(v.T - sum, 0, { sign: true, w: 3 })} ns, f<sub>max</sub> = ${S.nv(1000 / sum, 1, { w: 5 })} MHz`;
      note.textContent = (v.T >= sum ? 'Data jsou ustálená před začátkem předstihu (čára před další hranou). Obvod funguje.' : 'Data se ustálí pozdě, druhý registr může uložit špatnou hodnotu. Pomůže delší perioda nebo kratší logika.') + ' Čas 0 je začátek obrázku, první hrana je v 6 ns.' };
    draw(S.ui.controls(P[0], [{ id: 'p', label: 't_pd [ns]', min: 1, max: 4, step: 1, value: 2 }, { id: 'k', label: 't_komb [ns]', min: 1, max: 12, step: 1, value: 6 }, { id: 's', label: 't_su [ns]', min: 1, max: 3, step: 1, value: 2 }, { id: 'T', label: 'Perioda [ns]', min: 6, max: 20, step: 1, value: 12 }], draw));
  }
}

/* ---------- length of a button press in clock periods ---------- */
{ const P = parts('#klPress', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite'); const note = srcLine('#klPress'), n = 88, C = ckW(n, 8), E = edgesOf(C);
    const draw = v => { const a = 9 + v.o, X = C.map((_, i) => +(i >= a && i < a + v.l)), W = { q1: [], q2: [], q3: [], rise: [], fall: [] }, cnt = [], len = []; let q1 = 0, q2 = 0, q3 = 0, c = 0, m = 0;
      for (let i = 0; i < n; i++) { if (E.includes(i)) { const r = q2 && !q3, f = !q2 && q3; if (f) m = c; c = r ? 1 : q2 ? c + 1 : c; [q1, q2, q3] = [X[i - 1], q1, q2] }
        W.q1.push(q1); W.q2.push(q2); W.q3.push(q3); W.rise.push(+(q2 && !q3)); W.fall.push(+(!q2 && q3)); cnt.push(c); len.push(m) }
      const bus = d => ({ d: d.map((x, i) => !i || x !== d[i - 1] ? '=' : '.').join(''), data: d.filter((x, i) => !i || x !== d[i - 1]) });
      S.wave(P[1], { cell: 8, labelW: 90, marks: E.filter(i => X[i - 1]).map(at => ({ at, c: 2 })), alt: 'Měření délky stisku tlačítka', signals: [{ name: 'clk', d: C.join(''), c: 1 }, { name: 'tlačítko', d: X.join(''), c: 2 }, { name: 'Q₂', d: W.q2.join(''), c: 3 }, { name: 'Q₃', d: W.q3.join(''), c: 3 }, { name: 'náběžná', d: W.rise.join(''), c: 4 }, { name: 'sestupná', d: W.fall.join(''), c: 4 }, { name: 'čítač', ...bus(cnt), c: 5 }, { name: 'výsledek', ...bus(len), c: 6 }] });
      P[2].innerHTML = `stisk trval ${S.nv(v.l / 8, 2)} periody, naměřeno ${S.nv(m, 0)}` };
    note.textContent = 'Čárkované jsou hrany, při kterých bylo tlačítko stisknuté. Měň jen začátek: délka je stejná, výsledek se může o jedničku lišit. Stisk kratší než perioda se může ztratit úplně.';
    draw(S.ui.controls(P[0], [{ id: 'l', label: 'Délka stisku (osminy periody)', min: 4, max: 44, step: 1, value: 28 }, { id: 'o', label: 'Začátek (osminy periody)', min: 0, max: 7, step: 1, value: 2 }], draw));
  }
}

/* ---------- two-stage synchronizer and edge detector ---------- */
{ const P = parts('#klSync', 2);
  if (P) { P[1].className = 'scroll'; const note = srcLine('#klSync'), n = 48, p = 8, C = ckW(n, p), E = edgesOf(C);
    const stage = (inp, hit, len, val) => { const q = Array(n).fill('0'); let s = '0'; for (let i = 0; i < n; i++) { q[i] = s; if (E.includes(i)) { if (hit === i) { const end = Math.min(n, i + 1 + len); for (let j = i + 1; j < end; j++) q[j] = 'x'; const nx = E.find(e => e > i); if (end > nx) { i = nx; s = '1'; for (let j = i + 1; j < end; j++) q[j] = 'x'; i = Math.max(i, end - 1); continue } i = end - 1; s = val } else s = inp[i - 1] } } return q };
    const draw = v => { const D = [...Array(n).keys()].map(i => String(+(i >= v.at))), hit = E.find(e => Math.abs(v.at - e) <= 1) ?? -1, q0 = stage(D, hit, v.m, v.r), h1 = E.find(e => q0[e - 1] === 'x') ?? -1, q1 = stage(q0, h1, 3, '1'), q2 = stage(q1, -1), re = q1.map((q, i) => q === 'x' ? 'x' : +(q === '1' && q2[i] === '0'));
      S.wave(P[1], { cell: 13, labelW: 70, marks: E.map(at => ({ at, c: 1 })), alt: 'Dvojitý vzorkovač a detektor náběžné hrany', signals: [['clk', C], ['vstup', D], ['Q₀', q0], ['Q₁', q1], ['Q₂', q2], ['hrana', re]].map(([name, d], i) => ({ name, d: d.join(''), c: i + 1 })) });
      note.textContent = hit < 0 ? 'Vstup se změnil mimo zakázané okno. Q₀ ho zachytí na nejbližší hraně, Q₁ o takt později a detektor dá impuls na jeden takt.' : h1 < 0 ? `První obvod je chvíli metastabilní, do další hrany se ale ustálí. Q₁ je čistý, jen může přijít o takt později.` : 'Ustálení trvalo déle než do další hrany a metastabilita prošla i do druhého obvodu. Je to málo pravděpodobné, ale možné.' };
    draw(S.ui.controls(P[0], [{ id: 'at', label: 'Okamžik změny vstupu', min: 5, max: 20, step: 1, value: 12 }, { id: 'm', label: 'Doba ustálení', min: 1, max: 9, step: 1, value: 4 }, { id: 'r', label: 'Q₀ se ustálí na', value: '1', options: [['1', '1 (nová hodnota)'], ['0', '0 (stará hodnota)']] }], draw));
  }
}

/* ==================== 11. Processes ==================== */
/* two-row table: values valid now and values waiting for the end of the process */
const planTab = (h, cur, plan) => { const K = Object.keys(cur), c = (v, on) => `<td${on ? ' class="hi"' : ''}>${v ?? '–'}</td>`;
  h.innerHTML = `<table class="truth pr-tab"><thead><tr><th></th>${K.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody><tr><td>platí teď</td>${K.map(k => c(cur[k])).join('')}</tr><tr><td>naplánováno</td>${K.map(k => c(plan[k], k in plan)).join('')}</tr></tbody></table>` };

/* ---------- one process with a signal and with a variable, line by line ---------- */
{ const P = parts('#prRun', 5);
  if (P) { P[2].className = 'scroll'; P[3].className = 'pr-msg src'; P[3].setAttribute('aria-live', 'polite'); let v, E, L;
    const build = () => { const isV = v.z === 'v', op = isV ? ':=' : '<=', inp = { a: +v.a, b: +v.b, c: +v.c }, cur = { a: 0, b: 0, c: 0, t: 0, x: 0, y: 0 };
      L = [`PROCESS(a, b, c${v.z === 'l' ? ', t' : ''})`, ...(isV ? ['    VARIABLE t: std_logic;'] : []), 'BEGIN', `    t ${op} a AND b;`, '    x <= t XOR c;', `    t ${op} a OR b;`, '    y <= t XOR c;', 'END PROCESS;'];
      const f = L.indexOf('BEGIN') + 1, ops = [['t', () => cur.a & cur.b], ['x', () => cur.t ^ cur.c], ['t', () => cur.a | cur.b], ['y', () => cur.t ^ cur.c]]; let plan = {};
      E = []; const push = (on, m) => E.push({ on, m, cur: { ...cur }, plan: { ...plan } }); push([], 'Klid: vstupy jsou 0 a všechny výstupy jsou ustálené.');
      const changed = Object.keys(inp).filter(k => inp[k]); Object.assign(cur, inp);
      if (!changed.length) { push([], 'Žádný vstup se nezměnil, proces se nespustí. Zvol aspoň jeden vstup 1.'); return }
      for (let run = 1, why = changed.join(', '); why; run++) { push([0], `${run}. spuštění. Změnilo se: ${why}.`);
        ops.forEach(([n, g], i) => { const val = g(), old = plan[n]; if (n === 't' && isV) { cur.t = val; push([f + i], `Proměnná t se mění okamžitě, další řádek už čte ${val}.`) }
          else { plan[n] = val; push([f + i], old !== undefined ? `Do ${n} se plánuje ${val}. Předchozí plán (${old}) se tím zahodil.` : `Do ${n} se plánuje ${val}. Zatím pořád platí ${n} = ${cur[n]}.${n === 't' ? '' : ` Výraz použil t = ${cur.t}.`}`) } });
        const ch = Object.keys(plan).filter(k => plan[k] !== cur[k]); Object.assign(cur, plan); plan = {}; why = v.z === 'l' && ch.includes('t') ? 't' : '';
        push([L.length - 1], `Proces skončil, naplánované hodnoty platí. ${why ? 'Změnilo se t a to je v seznamu, proces se spustí znovu.' : isV ? 'Stačil jeden průchod.' : ch.includes('t') ? 'Změnilo se t, v seznamu ale není. Proces se už nespustí a x i y zůstanou spočítané ze starého t.' : 'Signál t se nezměnil, další spuštění není potřeba.'}`) } };
    const draw = i => { const e = E[i]; codeBox(P[1], L, e.on); planTab(P[2], e.cur, e.plan); P[3].textContent = e.m };
    const go = stepper(P[4], () => E.length - 1, draw);
    v = S.ui.controls(P[0], [{ id: 'z', label: 't je', value: 's', options: [['s', 'signál, v seznamu chybí'], ['l', 'signál, je v seznamu'], ['v', 'proměnná']] }, chk('a', 'a', true), chk('b', 'b'), chk('c', 'c')], q => { v = q; build(); go(0) }); build(); go(0);
  }
}

/* ---------- counting ones in a loop: variable × signal ---------- */
{ const P = parts('#prLoop', 5);
  if (P) { P[2].className = 'scroll'; P[3].className = 'pr-msg src'; P[3].setAttribute('aria-live', 'polite'); let v, E, L;
    const build = () => { const isV = v.z === 'v', a = [v.a3, v.a2, v.a1, v.a0].map(Number), A = a.join('');
      L = isV ? ['PROCESS(a)', '    VARIABLE n_v: natural;', 'BEGIN', '    n_v := 0;', "    FOR i IN a'range LOOP", "        IF a(i) = '1' THEN", '            n_v := n_v + 1;', '        END IF;', '    END LOOP;', '    n <= n_v;', 'END PROCESS;']
        : ['PROCESS(a)', 'BEGIN', '    n <= 0;', "    FOR i IN a'range LOOP", "        IF a(i) = '1' THEN", '            n <= n + 1;', '        END IF;', '    END LOOP;', 'END PROCESS;'];
      const at = s => L.findIndex(l => l.includes(s)), cur = isV ? { a: A, i: '–', 'a(i)': '–', n_v: '–', n: 0 } : { a: A, i: '–', 'a(i)': '–', n: 0 }; let plan = {};
      E = []; const push = (on, m) => E.push({ on, m, cur: { ...cur }, plan: { ...plan } }); push([0], 'Změnil se vektor a, proces se spustil. Signál n má zatím hodnotu 0.');
      if (isV) { cur.n_v = 0; push([at('n_v := 0')], 'Proměnná se nuluje hned.') } else { plan.n = 0; push([at('n <= 0')], 'Nula se do n jen naplánuje.') }
      a.forEach((b, j) => { cur.i = 3 - j; cur['a(i)'] = b; if (b) { if (isV) cur.n_v++; else plan.n = cur.n + 1 }
        push([at('IF a(i)'), ...(b ? [at('+ 1;')] : [])], !b ? 'Bit je 0, přičtení se přeskočí.' : isV ? `Bit je 1, n_v se hned zvýší na ${cur.n_v}.` : `Bit je 1. Čte se ale stále staré n = ${cur.n}, takže se znovu plánuje ${plan.n}.`) });
      if (isV) { plan.n = cur.n_v; push([at('n <= n_v')], 'Hotový součet se jednou naplánuje do signálu.') }
      Object.assign(cur, plan, { i: '–', 'a(i)': '–' }); plan = {}; const ok = a.filter(Boolean).length;
      push([L.length - 1], `Konec procesu: n = ${cur.n}, jedniček je ${ok}. ${cur.n === ok ? isV ? 'Souhlasí.' : 'Tentokrát to souhlasí jen náhodou, zkus víc jedniček.' : 'Všechna přičtení vycházela ze stejné staré hodnoty.'}`) };
    const draw = i => { const e = E[i]; codeBox(P[1], L, e.on); planTab(P[2], e.cur, e.plan); P[3].textContent = e.m };
    const go = stepper(P[4], () => E.length - 1, draw);
    v = S.ui.controls(P[0], [{ id: 'z', label: 'Počítá se v', value: 's', options: [['s', 'signálu'], ['v', 'proměnné']] }, chk('a3', 'a(3)', true), chk('a2', 'a(2)'), chk('a1', 'a(1)', true), chk('a0', 'a(0)', true)], q => { v = q; build(); go(0) }); build(); go(0);
  }
}

/* ---------- unwanted latch ---------- */
{ const P = parts('#prLatch', 3);
  if (P) { P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite'); const note = srcLine('#prLatch'); let y = 0;
    const core = ['    IF s = "00" THEN', '        y <= a;', '    ELSIF s = "01" THEN', '        y <= b;'], V = { miss: [...core, '    END IF;'], els: [...core, '    ELSE', "        y <= '0';", '    END IF;'], def: ["    y <= '0';", ...core, '    END IF;'] };
    const draw = v => { const L = ['PROCESS(ALL)', 'BEGIN', ...V[v.z], 'END PROCESS;'], o = v.z === 'def' ? 3 : 2, k = v.s === '00' ? 0 : v.s === '01' ? 1 : 2, keep = k === 2 && v.z === 'miss';
      if (k < 2) y = +(k ? v.b : v.a); else if (!keep) y = 0;
      codeBox(P[1], L, [...(v.z === 'def' ? [2] : []), ...(k < 2 ? [o + 2 * k + 1] : v.z === 'els' ? [o + 5] : [])]);
      P[2].innerHTML = `s = <b class="nv">${v.s}</b>, a = ${nvb(v.a)}, b = ${nvb(v.b)}, y = ${nvb(y)}`;
      note.textContent = keep ? 'Neproběhlo žádné přiřazení. Výstup drží poslední hodnotu, ať se vstupy a, b mění jakkoli. Syntéza vloží latch.' : k === 2 ? 'Žádná z podmínek neplatí a výstup má přesto určenou hodnotu. Obvod je kombinační.' : 'Proběhla zvýrazněná větev, výstup sleduje vybraný vstup.' };
    draw(S.ui.controls(P[0], [{ id: 'z', label: 'Zápis', value: 'miss', options: [['miss', 'bez ELSE'], ['els', 's větví ELSE'], ['def', 's výchozí hodnotou']] }, { id: 's', label: 's', value: '00', options: ['00', '01', '10', '11'].map(x => [x, x]) }, chk('a', 'a', true), chk('b', 'b')], draw));
  }
}

/* ---------- flip-flop templates: code, symbol, waveform ---------- */
{ const P = parts('#prTpl', 4);
  if (P) { P[2].className = P[3].className = 'scroll'; const note = srcLine('#prTpl'), n = 40, C = ckW(n, 8), D = [...'0011111111100111111111111111000000011111'].map(Number), pulse = (a, b) => [...Array(n).keys()].map(i => +(i >= a && i < b));
    const T = {
      latch: { c: 'en', L: ['PROCESS(en, d)', 'BEGIN', "    IF en = '1' THEN", '        q <= d;', '    END IF;', 'END PROCESS;'], m: 'Seznam obsahuje i d: dokud je en = 1, výstup kopíruje každou změnu.' },
      reg: { L: ['PROCESS(clk)', 'BEGIN', '    IF rising_edge(clk) THEN', '        q <= d;', '    END IF;', 'END PROCESS;'], m: 'Výstup se mění jen na náběžné hraně, mezi hranami drží.' },
      arst: { x: 'arst', X: pulse(23, 31), L: ['PROCESS(clk, arst)', 'BEGIN', "    IF arst = '1' THEN", "        q <= '0';", '    ELSIF rising_edge(clk) THEN', '        q <= d;', '    END IF;', 'END PROCESS;'], m: 'Reset vynuluje q hned a přebije i hranu, která přijde během něj.' },
      srst: { x: 'rst', X: pulse(23, 31), L: ['PROCESS(clk)', 'BEGIN', '    IF rising_edge(clk) THEN', "        IF rst = '1' THEN", "            q <= '0';", '        ELSE', '            q <= d;', '        END IF;', '    END IF;', 'END PROCESS;'], m: 'Stejný reset jako u asynchronní šablony, q se ale vynuluje až na hraně.' },
      ce: { x: 'ce', X: pulse(9, 26), L: ['PROCESS(clk)', 'BEGIN', '    IF rising_edge(clk) THEN', "        IF ce = '1' THEN", '            q <= d;', '        END IF;', '    END IF;', 'END PROCESS;'], m: 'Hrany při ce = 0 se přeskočí a q drží hodnotu. Dvě vnořené IF bez ELSE jsou tu správně.' } };
    /* same timing model as seqW: an edge at cell i samples cell i − 1, the output follows one cell later */
    const run = (t, X) => { let q = 0; const o = [0]; for (let i = 0; i < n - 1; i++) { const j = i - 1; if (t === 'latch') { if (C[i]) q = D[i] } else if (i && C[i] && !C[j]) q = t === 'srst' && X[j] ? 0 : t === 'ce' && !X[j] ? q : D[j]; if (t === 'arst' && X[i]) q = 0; o.push(q) } return o };
    const show = v => { const t = T[v.t], c = t.c || 'clk', pin = { arst: 'AR', rst: 'R', ce: 'CE' }[t.x], lt = v.t === 'latch'; codeBox(P[1], t.L, []);
      const nodes = { d: { t: 'in', x: 130, y: 48 }, c: { t: 'in', x: 130, y: 68, label: c }, F: { t: 'box', x: 210, y: 20, w: 90, h: 86, title: lt ? 'latch' : 'registr', l: ['D', lt ? 'E' : '>C', ...(pin ? [pin] : [])], r: ['Q'] }, q: { t: 'out', x: 380, y: 48 } }, wires = [['d', 'F.D'], ['c', lt ? 'F.E' : 'F.C'], ['F.Q', 'q']];
      if (pin) { nodes.x = { t: 'in', x: 130, y: 88, label: t.x }; wires.push(['x', 'F.' + pin]) }
      S.logic(P[2], { w: 480, h: 116, style: 'iec', nodes, wires, alt: `Značka: ${lt ? 'latch' : 'registr'} se vstupy ${['D', c, t.x].filter(Boolean).join(', ')}` });
      S.wave(P[3], { cell: 14, labelW: 56, marks: lt ? [] : edgesOf(C).map(at => ({ at, c: 1 })), alt: 'Průběh výstupu q zvolené šablony', signals: [[c, C], ['d', D], ...(t.x ? [[t.x, t.X]] : []), ['q', run(v.t, t.X)]].map(([name, d], i, A) => ({ name, d: d.join(''), c: i === A.length - 1 ? 4 : i + 1 })) });
      note.textContent = t.m };
    show(S.ui.controls(P[0], [{ id: 't', label: 'Šablona', value: 'reg', options: [['latch', 'latch'], ['reg', 'registr'], ['arst', 'asynchronní reset'], ['srst', 'synchronní reset'], ['ce', 'povolení ce']] }], show));
  }
}

/* ---------- two assignments in a clocked process: one or two flip-flops ---------- */
{ const P = parts('#prSync', 4);
  if (P) { P[2].className = P[3].className = 'scroll'; const note = srcLine('#prSync'), n = 40, C = ckW(n, 8), D = [...Array(n).keys()].map(i => +(i >= 9 && i < 25)), Q1 = seqW(D, C), Q2 = seqW(Q1, C);
    const V = { s: { two: 1, b: ['q1 <= d;', 'q2 <= q1;'], m: 'Druhý řádek čte q1 z doby před hranou. Vzniknou dva klopné obvody a q2 je o takt pozadu.' }, r: { two: 1, b: ['q2 <= q1;', 'q1 <= d;'], m: 'Prohozené řádky, stejný obvod. U signálů se na hraně vždy čtou staré hodnoty.' },
      v: { two: 0, b: ['q1_v := d;', 'q2 <= q1_v;'], m: 'Proměnná se změnila hned, do q2 jde rovnou d. Vzorkovač přišel o jeden klopný obvod a nechrání.' }, w: { two: 1, b: ['q2 <= q1_v;', 'q1_v := d;'], m: 'Proměnná se čte dřív, než se zapíše, takže drží hodnotu z minulé hrany. Druhý klopný obvod je zpátky a rozhodlo o tom pořadí řádků.' } };
    const draw = v => { const t = V[v.z], isV = v.z > 's', q1 = isV ? 'q1ˍv' : 'q1';
      codeBox(P[1], ['PROCESS(clk)', ...(isV ? ['    VARIABLE q1_v: std_logic;'] : []), 'BEGIN', '    IF rising_edge(clk) THEN', ...t.b.map(l => '        ' + l), '    END IF;', 'END PROCESS;'], [isV ? 4 : 3, isV ? 5 : 4]);
      const box = x => ({ t: 'box', x, y: 20, w: 80, title: 'registr', l: ['D', '>C'], r: ['Q'] });
      S.logic(P[2], t.two ? { w: 500, h: 130, style: 'iec', alt: 'Dva klopné obvody za sebou', nodes: { d: { t: 'in', x: 70, y: 48 }, clk: { t: 'in', x: 70, y: 115 }, p: { t: 'pt', x: 110, y: 115 }, A: box(140), B: box(300), q2: { t: 'out', x: 430, y: 48 } }, wires: [['d', 'A.D'], ['clk', 'p'], ['p', 'A.C', { via: [[110, 68]] }], ['p', 'B.C', { via: [[270, 115], [270, 68]] }], ['A.Q', 'B.D', { label: q1 }], ['B.Q', 'q2']] }
        : { w: 500, h: 130, style: 'iec', alt: 'Jediný klopný obvod', nodes: { d: { t: 'in', x: 70, y: 48 }, clk: { t: 'in', x: 70, y: 115 }, B: box(300), q2: { t: 'out', x: 430, y: 48 } }, wires: [['d', 'B.D'], ['clk', 'B.C', { via: [[270, 115], [270, 68]] }], ['B.Q', 'q2']] });
      S.wave(P[3], { cell: 14, labelW: 56, marks: edgesOf(C).map(at => ({ at, c: 1 })), alt: 'Průběhy vzorkovače', signals: [['clk', C, 1], ['d', D, 2], ...(t.two ? [[q1, Q1, 3]] : []), ['q2', t.two ? Q2 : Q1, 4]].map(([name, d, c]) => ({ name, d: d.join(''), c })) });
      note.textContent = `Počet klopných obvodů: ${t.two ? 2 : 1}. ${t.m}` };
    draw(S.ui.controls(P[0], [{ id: 'z', label: 'Zápis', value: 's', options: [['s', 'signály'], ['r', 'signály, prohozené řádky'], ['v', 'proměnná'], ['w', 'proměnná, prohozené řádky']] }], draw));
  }
}

/* ---------- the same converter written in five ways ---------- */
{ const P = parts('#prFive', 5);
  if (P) { P[2].className = 'kl-tabs'; const [fig, tab] = [0, 1].map(() => P[2].appendChild(document.createElement('div'))); fig.className = 'scroll'; fig.style.cssText = 'flex:1 1 420px;min-width:0'; P[3].className = 'src'; P[3].setAttribute('aria-live', 'polite'); const OUT = ['000', '001', '011', '111'];
    /* l = code, on(k) = active lines for lvl = k and en, bad = typical mistake */
    const Z = {
      r: { l: ['led(2) <= en AND lvl(1) AND lvl(0);', 'led(1) <= en AND lvl(1);', 'led(0) <= en AND (lvl(1) OR lvl(0));'], on: () => [], bad: ['led(1) = en AND lvl(1);'], why: '<code>=</code> je porovnání, ne přiřazení. Do signálu se přiřazuje <code>&lt;=</code>, tady překlad skončí chybou.' },
      w: { l: ['led <= "000" WHEN en = \'0\'   ELSE', '       "111" WHEN lvl = "11" ELSE', '       "011" WHEN lvl = "10" ELSE', '       "001" WHEN lvl = "01" ELSE', '       "000";'], on: (e, k) => [e ? 4 - k : 0], bad: ['led <= "000" WHEN en = \'0\'   ELSE', '       "111" WHEN lvl = "11" ELSE', '       "011" WHEN lvl = "10" ELSE', '       "001" WHEN lvl = "01";'], why: 'Chybí poslední hodnota bez podmínky. Kód se přeloží, ale pro lvl = "00" si led drží starou hodnotu a vznikne <a href="#procesy-latch">latch</a>.' },
      s: { l: ['adr <= en & lvl;                 -- pomocný signál, 3 bity', 'WITH adr SELECT', '    led <= "001" WHEN "101",', '           "011" WHEN "110",', '           "111" WHEN "111",', '           "000" WHEN OTHERS;'], on: (e, k) => [e && k ? k + 1 : 5], bad: ['WITH adr SELECT', '    led <= "000" WHEN "0--",', '           "001" WHEN "101",', '           "011" WHEN "110",', '           "111" WHEN OTHERS;'], why: 'Obyčejný <code>SELECT</code> bere pomlčku doslova jako hodnotu <code>\'-\'</code>. Vzor "0--" se proto nikdy nevybere a při en = 0 svítí všechny LED. Pomlčka jako „cokoli“ platí jen v <code>SELECT?</code>.' },
      i: { l: ['PROCESS(ALL)', 'BEGIN', '    IF en = \'0\' THEN       led <= "000";', '    ELSIF lvl = "11" THEN  led <= "111";', '    ELSIF lvl = "10" THEN  led <= "011";', '    ELSIF lvl = "01" THEN  led <= "001";', '    ELSE                   led <= "000";', '    END IF;', 'END PROCESS;'], on: (e, k) => [e ? 6 - k : 2], bad: ['ARCHITECTURE Chyba OF Bar_led IS', 'BEGIN', '    IF en = \'0\' THEN led <= "000";', '    ELSE led <= "111";', '    END IF;', 'END Chyba;'], why: '<code>IF</code> i <code>CASE</code> jsou sekvenční příkazy. Přímo v architektuře stát nesmí, patří dovnitř <code>PROCESS</code>.' },
      c: { l: ['adr <= en & lvl;                 -- mimo proces', 'PROCESS(ALL)', 'BEGIN', '    CASE adr IS', '        WHEN "101"  => led <= "001";', '        WHEN "110"  => led <= "011";', '        WHEN "111"  => led <= "111";', '        WHEN OTHERS => led <= "000";', '    END CASE;', 'END PROCESS;'], on: (e, k) => [e && k ? k + 3 : 7], bad: ['CASE lvl IS', '    WHEN "00" => led <= "000";', '    WHEN "01" => led <= "001";', '    WHEN "10" => led <= "011";', '    WHEN "11" => led <= "111";', 'END CASE;'], why: 'Vypadá to úplně, ale <code>std_logic</code> má devět hodnot, takže dvoubitový vektor jich má 81. Bez <code>WHEN OTHERS</code> překlad skončí chybou.' } };
    const draw = v => { const e = +v.en, k = 2 * v.l1 + +v.l0, z = Z[v.z], o = e ? OUT[k] : '000', a = +v.l1, b = +v.l0;
      codeBox(P[1], z.l, z.on(e, k)); const I = (y, n, q) => ({ t: 'in', x: 95, y, label: `${n} = ${q}` }), O = (y, i) => ({ t: 'out', x: 420, y, label: `led(${i}) = ${o[2 - i]}` });
      S.logic(fig, { w: 510, h: 235, style: 'iec', alt: 'Převodník ze dvou bitů na sloupec tří LED z hradel AND a OR', nodes: { en: I(40, 'en', e), l1: I(120, 'lvl(1)', a), l0: I(210, 'lvl(0)', b), e0: { t: 'pt', x: 120, y: 40 }, e1: { t: 'pt', x: 120, y: 100 }, pa: { t: 'pt', x: 145, y: 120 }, pb: { t: 'pt', x: 170, y: 210 },
          g2: { t: 'and', n: 3, x: 300, y: 40, hot: +o[0] }, g1: { t: 'and', x: 300, y: 110, hot: +o[1] }, o: { t: 'or', x: 200, y: 200, hot: a | b }, g0: { t: 'and', x: 300, y: 190, hot: +o[2] }, y2: O(40, 2), y1: O(110, 1), y0: O(190, 0) },
        wires: [['en', 'e0', { hot: e }], ['e0', 'g2.0', { via: [[120, 20]], hot: e }], ['e0', 'e1', { hot: e }], ['e1', 'g1.0', { hot: e }], ['e1', 'g0.0', { via: [[120, 180]], hot: e }], ['l1', 'pa', { hot: a }], ['pa', 'g1.1', { hot: a }], ['pa', 'g2.1', { via: [[145, 40]], hot: a }], ['pa', 'o.0', { via: [[145, 190]], hot: a }], ['l0', 'pb', { hot: b }], ['pb', 'o.1', { hot: b }], ['pb', 'g2.2', { via: [[170, 60]], hot: b }], ['o', 'g0.1', { hot: a | b }], ['g2', 'y2', { hot: +o[0] }], ['g1', 'y1', { hot: +o[1] }], ['g0', 'y0', { hot: +o[2] }]] });
      tab.innerHTML = `<table class="truth"><thead><tr><th>en</th><th>lvl</th><th class="sep">led</th></tr></thead><tbody>${[...Array(8).keys()].map(m => `<tr${m === 4 * e + k ? ' class="hi"' : ''}><td>${m >> 2}</td><td>${m >> 1 & 1}${m & 1}</td><td class="sep">${m >> 2 ? OUT[m & 3] : '000'}</td></tr>`).join('')}</tbody></table>`;
      P[3].innerHTML = `<b>Typická chyba.</b> ${z.why}`; codeBox(P[4], z.bad, []) };
    draw(S.ui.controls(P[0], [{ id: 'z', label: 'Zápis', value: 'r', options: [['r', 'logické rovnice'], ['w', 'WHEN–ELSE'], ['s', 'WITH–SELECT'], ['i', 'IF–ELSIF–ELSE'], ['c', 'CASE']] }, chk('en', 'en', true), chk('l1', 'lvl(1)', true), chk('l0', 'lvl(0)')], draw));
  }
}

/* ==================== 12. Shift registers ==================== */
/* bits are numbers written q(N−1)…q0, a shift moves them to higher positions, the new bit enters at q0 */
const bstr = (s, n) => s.toString(2).padStart(n, '0'), parity = s => { let p = 0; for (; s; s &= s - 1) p ^= 1; return p };
const lfsr = (s, n, taps) => (s << 1 | parity(s & taps)) & (1 << n) - 1;
const nvs = s => `<b class="nv">${s}</b>`;

/* ---------- three flip-flops in a row ---------- */
{ const h = $('#rgShift'), box = (x, t) => ({ t: 'box', x, y: 20, w: 70, title: t, l: ['D', '>C'], r: ['Q'], f: dff });
  if (h) { h.classList.add('scroll'); S.logic(h, { w: 600, h: 140, style: 'iec', sim: true, labelW: 50, trace: ['clk', 'sd', ['F0.Q', 'q0'], ['F1.Q', 'q1'], ['F2.Q', 'q2']], alt: 'Tři klopné obvody D za sebou se společnými hodinami',
    nodes: { sd: { t: 'in', x: 60, y: 48, v: 1 }, clk: { t: 'in', x: 60, y: 120, clk: true }, p0: { t: 'pt', x: 100, y: 120 }, p1: { t: 'pt', x: 250, y: 120 }, F0: box(130, 'KO 0'), F1: box(280, 'KO 1'), F2: box(430, 'KO 2'), q2: { t: 'out', x: 540, y: 48 } },
    wires: [['sd', 'F0.D'], ['clk', 'p0'], ['p0', 'F0.C', { via: [[100, 68]] }], ['p0', 'p1'], ['p1', 'F1.C', { via: [[250, 68]] }], ['p1', 'F2.C', { via: [[400, 120], [400, 68]] }], ['F0.Q', 'F1.D', { label: 'q0' }], ['F1.Q', 'F2.D', { label: 'q1' }], ['F2.Q', 'q2']] });
    srcLine('#rgShift').textContent = 'Tlačítko Impuls přidá jeden takt hodin. Hodnotu sd přepneš kliknutím.' }
}

/* ---------- load, direction and reset: which branch runs on the next edge ---------- */
{ const P = parts('#rgVar', 4);
  if (P) { P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite'); P[3].className = 'sim-bar'; const note = srcLine('#rgVar'), d = 10; let q = 5, v;
    const L = ["IF arst = '1' THEN", "    q_i <= (OTHERS => '0');", 'ELSIF rising_edge(clk) THEN', "    IF load = '1' THEN", '        q_i <= d;', "    ELSIF dir = '1' THEN", '        q_i <= q_i(2 DOWNTO 0) & sd;      -- k vyšším bitům', '    ELSE', '        q_i <= sd & q_i(3 DOWNTO 1);      -- k nižším bitům', '    END IF;', 'END IF;'];
    const next = () => v.arst ? 0 : v.load ? d : v.dir ? (q << 1 | +v.sd) & 15 : +v.sd << 3 | q >> 1;
    const draw = () => { if (v.arst) q = 0; codeBox(P[1], L, [v.arst ? 1 : v.load ? 4 : v.dir ? 6 : 8]); P[2].innerHTML = `d = ${nvs(bstr(d, 4))}, q_i teď = ${nvs(bstr(q, 4))}, q_i po hraně = ${nvs(bstr(next(), 4))}`;
      note.textContent = v.arst ? 'Asynchronní reset nečeká na hodiny a drží nulu, dokud je aktivní.' : v.load ? 'Načtení má přednost před posunem, sd ani dir teď nerozhodují.' : v.dir ? 'Posun k vyšším bitům: nejvyšší bit při hraně vypadne, sd přijde na místo nejnižšího.' : 'Posun k nižším bitům: nejnižší bit při hraně vypadne, sd přijde na místo nejvyššího.' };
    const b = P[3].appendChild(document.createElement('button')); b.type = 'button'; b.textContent = 'Hrana hodin'; b.onclick = () => { q = next(); draw() };
    v = S.ui.controls(P[0], [chk('arst', 'arst'), chk('load', 'load'), chk('dir', 'dir (1 = k vyšším bitům)', true), chk('sd', 'sd', true)], x => { v = x; draw() }); draw();
  }
}

/* ---------- feedback: circuit, cycles of all eight states, waveform ---------- */
{ const P = parts('#rgFb', 6);
  if (P) { P[2].className = P[3].className = P[4].className = 'scroll'; const note = srcLine('#rgFb'), N = 3; let v;
    const F = { ring: { f: s => (s << 1 | s >> 2) & 7, c: 'q_i <= q_i(1 DOWNTO 0) & q_i(2);', s: 1 }, john: { f: s => (s << 1 | 1 - (s >> 2)) & 7, c: 'q_i <= q_i(1 DOWNTO 0) & NOT q_i(2);', s: 0 },
      fix: { f: s => { const [a, b, c] = bits(s, 3); return (b & (c | a)) << 2 | c << 1 | 1 - a }, c: 'q_i <= (q_i(1) AND (q_i(0) OR q_i(2))) & q_i(0) & NOT q_i(2);', s: 0 }, lfsr: { f: s => lfsr(s, 3, 6), c: 'q_i <= q_i(1 DOWNTO 0) & (q_i(2) XOR q_i(1));', s: 1 } };
    /* states on cycles, then the ones that only lead into a cycle */
    const cyc = f => { const out = [], seen = new Set; for (let a = 0; a < 8; a++) { let s = a; for (let i = 0; i < 8; i++) s = f(s); if (seen.has(s)) continue; const c = []; while (!seen.has(s)) { seen.add(s); c.push(s); s = f(s) } out.push(c) } return [out.sort((a, b) => b.length - a.length), [...Array(8).keys()].filter(s => !seen.has(s))] };
    const circuit = q => { const [q2, q1, q0] = bits(q, 3).map(Boolean), box = (x, t) => ({ t: 'box', x, y: 60, w: 70, title: t, l: ['D', '>C'], r: ['Q'] }), k = v.k, fb = k === 'ring' ? q2 : k === 'lfsr' ? q2 !== q1 : !q2;
      const nodes = { F0: box(170, 'q0'), F1: box(310, 'q1'), F2: box(450, 'q2'), clk: { t: 'in', x: 60, y: 160 }, c0: { t: 'pt', x: 145, y: 160 }, c1: { t: 'pt', x: 285, y: 160 }, e: { t: 'pt', x: 545, y: 88 }, q: { t: 'out', x: 575, y: 88, label: 'q2' } };
      const wires = [['clk', 'c0'], ['c0', 'F0.C', { via: [[145, 108]] }], ['c0', 'c1'], ['c1', 'F1.C', { via: [[285, 108]] }], ['c1', 'F2.C', { via: [[425, 160], [425, 108]] }], ['F2.Q', 'e', { hot: q2 }], ['e', 'q', { hot: q2 }], ['F0.Q', 'F1.D', { hot: q0 }]];
      if (k === 'ring') wires.push(['e', 'F0.D', { hot: q2, via: [[545, 20], [40, 20], [40, 88]] }]);
      else { const g = nodes.g = { t: k === 'lfsr' ? 'xor' : 'not', x: 75, y: 88, hot: fb }; wires.push(['g', 'F0.D', { hot: fb }], ['e', k === 'lfsr' ? 'g.1' : 'g', { hot: q2, via: [[545, 20], [k === 'lfsr' ? 40 : 45, 20], [k === 'lfsr' ? 40 : 45, k === 'lfsr' ? 98 : 88]] }]) }
      if (k === 'lfsr') { nodes.m = { t: 'pt', x: 415, y: 88 }; wires.push(['F1.Q', 'm', { hot: q1 }], ['m', 'F2.D', { hot: q1 }], ['m', 'g.0', { hot: q1, via: [[415, 38], [56, 38], [56, 78]] }]) } else wires.push(['F1.Q', 'F2.D', { hot: q1 }]);
      S.logic(P[2], { w: 620, h: 175, style: 'iec', nodes, wires, alt: 'Posuvný registr se zpětnou vazbou' }) };
    const draw = i => { const { f, c } = F[v.k], seq = [parseInt(v.s, 2)]; while (seq.length < 9) seq.push(f(seq.at(-1))); const q = seq[i], [C, rest] = cyc(f), states = {}, edges = []; let x = rest.length ? 90 : 0;
      const H = 270, nm = s => bstr(s, 3); for (const c of C) { const R = [0, 0, 45, 62, 0, 0, 96, 100][c.length], w = 2 * R + 78, cx = x + w / 2; c.forEach((s, j) => { const a = (j / c.length) * 2 * Math.PI + (c.length === 2 ? 0 : -Math.PI / 2); states[nm(s)] = { x: cx + R * Math.cos(a), y: H / 2 + R * Math.sin(a) }; edges.push([nm(s), nm(c[(j + 1) % c.length]), '', c.length === 1 ? { loop: 'top' } : {}]) }); x += w }
      /* 101 → 010 → 001 in the repaired counter */
      rest.sort((a, b) => (f(a) === b ? -1 : 1)).forEach((s, j) => { states[nm(s)] = { x: 40, y: j ? 87 : 200 }; edges.push([nm(s), nm(f(s)), '']) });
      P[3].style.setProperty('--w', Math.max(x, 340) + 'px');
      codeBox(P[1], [c], []); if (v.k === 'fix') P[2].replaceChildren(); else circuit(q);
      S.fsm(P[3], { w: Math.max(x, 340), h: H, r: 24, hot: nm(q), hotEdge: i ? edges.findIndex(e => e[0] === nm(seq[i - 1])) : -1, states, edges, alt: 'Přechody mezi všemi osmi stavy' });
      S.wave(P[4], { cell: 44, labelW: 40, tick: 'takt', signals: [2, 1, 0].map((b, k) => ({ name: 'q' + b, c: k + 1, d: seq.slice(0, i + 1).map(s => s >> b & 1).join('').padEnd(9, ' ') })), alt: 'Průběh bitů registru' });
      const start = seq[0], my = C.find(c => c.includes(start)); note.innerHTML = my ? `Počáteční stav leží v cyklu, který má délku ${S.nv(my.length, 0)}.${my.length === 1 ? ' Obvod stojí na místě.' : my === C[0] ? '' : ' Není to pracovní cyklus.'}` : `Počáteční stav je nepracovní, oprava z něj vede do cyklu délky ${S.nv(C[0].length, 0)}.` };
    const ctl = P[0], go = stepper(P[5], () => 8, draw), ui = (k, s) => { ctl.replaceChildren(); v = S.ui.controls(ctl, [{ id: 'k', label: 'Zpětná vazba', value: k, options: [['ring', 'kruhový registr'], ['john', 'Johnsonův čítač'], ['fix', 'Johnson s opravou'], ['lfsr', 'LFSR x³ + x² + 1']] }, { id: 's', label: 'Počáteční stav q2 q1 q0', value: bstr(s, 3), options: [...Array(8).keys()].map(x => [bstr(x, 3), bstr(x, 3)]) }], x => { const old = v.k; v = { ...x }; if (x.k !== old) { ui(x.k, F[x.k].s); ctl.querySelector('select')?.focus() } go(0) }); v = { ...v } }; ui('john', 0); go(0);
  }
}

/* ---------- LFSR: taps and the period ---------- */
{ const P = parts('#rgPer', 3), SUP = '⁰¹²³⁴⁵⁶⁷⁸';
  if (P) { P[1].className = 'out'; P[1].setAttribute('aria-live', 'polite'); P[2].className = 'rg-stream'; const note = srcLine('#rgPer');
    const draw = v => { const n = v.n, T = [n, ...[7, 6, 5, 4, 3, 2, 1].filter(k => k < n && v['t' + k])], taps = T.reduce((m, k) => m | 1 << k - 1, 0), st = []; let s = 1; do { st.push(s); s = lfsr(s, n, taps) } while (s !== 1); const max = 2 ** n - 1;
      P[1].innerHTML = `perioda ${S.nv(st.length, 0, { w: 3 })} z nejvýš ${S.nv(max, 0, { w: 3 })}`;
      P[2].innerHTML = `<div>polynom: ${T.map(k => 'x' + (k > 1 ? SUP[k] : '')).join(' + ')} + 1</div><div>d = ${T.map(k => 'q' + (k - 1)).join(' ⊕ ')}</div><div>výstup q${n - 1}: ${st.slice(0, 64).map(x => x >> n - 1).join('')}${st.length > 64 ? '…' : ''}</div>`;
      note.textContent = st.length === max ? 'Největší možná perioda: registr projde všechny nenulové stavy.' : T.length === 1 ? 'Bez další odbočky je to obyčejný kruhový registr.' : 'Zbylé nenulové stavy leží v jiných cyklech. Zkus jiné odbočky.' };
    draw(S.ui.controls(P[0], [{ id: 'n', label: 'Počet bitů N', min: 3, max: 8, step: 1, value: 4 }, ...[1, 2, 3, 4, 5, 6, 7].map(k => ({ ...chk('t' + k, `odbočka ${k} (q${k - 1})`, k === 3), when: v => k < v.n }))], draw));
  }
}

/* ---------- Fibonacci and Galois side by side: x⁴ + x³ + 1 ---------- */
{ const C = parts('#rgGal', 1), P = parts('#rgGal', 4), gal = s => (s << 1 & 15) ^ (s >> 3 ? 3 : 0);
  if (P) { P[0].className = P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const box = (x, t) => ({ t: 'box', x, y: 50, w: 60, title: t, l: ['D'], r: ['Q'] }); let start = 15;
    /* Galois start that gives the same output stream */
    const out = (s, f) => [...Array(15)].map(() => { const b = s >> 3; s = f(s); return b }).join(''), fib = s => lfsr(s, 4, 12), same = () => [...Array(16).keys()].find(s => out(s, gal) === out(start, fib)); let g0 = same();
    const draw = i => { let a = start, b = g0, o = '', p = ''; for (let k = 0; k < i; k++) { o += a >> 3; p += b >> 3; a = fib(a); b = gal(b) } const A = bits(a, 4).reverse().map(Boolean), B = bits(b, 4).reverse().map(Boolean), fb = A[3] !== A[2];
      S.logic(P[0], { w: 620, h: 130, style: 'iec', alt: 'Fibonacciho LFSR: XOR ve zpětné vazbě', nodes: { g: { t: 'xor', x: 70, y: 78, hot: fb }, F0: box(160, 'q0'), F1: box(260, 'q1'), F2: box(360, 'q2'), m: { t: 'pt', x: 440, y: 78 }, F3: box(460, 'q3'), e: { t: 'pt', x: 545, y: 78 }, o: { t: 'out', x: 570, y: 78, label: 'výst.' } },
        wires: [['g', 'F0.D', { hot: fb }], ['F0.Q', 'F1.D', { hot: A[0] }], ['F1.Q', 'F2.D', { hot: A[1] }], ['F2.Q', 'm', { hot: A[2] }], ['m', 'F3.D', { hot: A[2] }], ['F3.Q', 'e', { hot: A[3] }], ['e', 'o', { hot: A[3] }], ['m', 'g.0', { hot: A[2], via: [[440, 34], [50, 34], [50, 68]] }], ['e', 'g.1', { hot: A[3], via: [[545, 16], [34, 16], [34, 88]] }]] });
      S.logic(P[1], { w: 620, h: 130, style: 'iec', alt: 'Galoisův LFSR: XOR mezi klopnými obvody', nodes: { F0: box(72, 'q0'), g: { t: 'xor', x: 185, y: 88, hot: B[0] !== B[3] }, F1: { ...box(270, 'q1'), y: 60 }, F2: { ...box(365, 'q2'), y: 60 }, F3: { ...box(460, 'q3'), y: 60 }, e: { t: 'pt', x: 545, y: 88 }, o: { t: 'out', x: 570, y: 88, label: 'výst.' }, r: { t: 'pt', x: 165, y: 16 } },
        wires: [['F0.Q', 'g.1', { hot: B[0], via: [[155, 78], [155, 98]] }], ['g', 'F1.D', { hot: B[0] !== B[3] }], ['F1.Q', 'F2.D', { hot: B[1] }], ['F2.Q', 'F3.D', { hot: B[2] }], ['F3.Q', 'e', { hot: B[3] }], ['e', 'o', { hot: B[3] }], ['e', 'r', { hot: B[3], via: [[545, 16]] }], ['r', 'g.0', { hot: B[3], via: [[165, 78]] }], ['r', 'F0.D', { hot: B[3], via: [[40, 16], [40, 78]] }]] });
      P[2].innerHTML = `Fibonacci: stav ${nvs(bstr(a, 4))}, vysunuto ${nvs(o.padEnd(15, '·'))}<br>Galois: stav ${nvs(bstr(b, 4))}, vysunuto ${nvs(p.padEnd(15, '·'))}` };
    srcLine('#rgGal').textContent = 'Hodiny nejsou nakreslené, jsou společné všem klopným obvodům. Zvýrazněné vodiče mají hodnotu 1.'; const go = stepper(P[3], () => 15, draw); S.ui.controls(C[0], [{ id: 's', label: 'Počáteční stav Fibonacciho q3 q2 q1 q0', value: '1111', options: ['1111', '1001', '0110', '0001'].map(s => [s, s]) }], v => { start = parseInt(v.s, 2); g0 = same(); go(0) }); go(0);
  }
}

/* ==================== 13. Counters ==================== */
const flip = q0 => (i, s) => { s.q ??= q0; return dff(i, s) };
const clkIn = (x, y) => ({ t: 'in', x, y, clk: true, label: 'clk' });
/* synchronous 3-bit counter: state on the rails q2 q1 q0, logic from cfg, D flip-flops on the right.
   cfg.taps[b] = gate pins fed from the rail of bit b as [pin, y]; cfg.Y = tops of the flip-flops 0–2, cfg.clkY = clock wire */
const syncCnt = (cfg, q0) => { const Y = cfg.Y ?? [10, 100, 200], K = cfg.clkY ?? 300, RX = [115, 100, 85], CX = 340, H = K + 72, nodes = { clk: clkIn(60, K), ...cfg.nodes }, wires = [...cfg.wires];
  Y.forEach((y, b) => { Object.assign(nodes, { ['F' + b]: { t: 'box', x: 370, y, w: 70, title: 'KO ' + b, l: ['D', '>C'], r: ['Q'], f: flip(q0 >> b & 1) }, ['e' + b]: { t: 'pt', x: 492 - 14 * b, y: y + 28 }, ['Q' + b]: { t: 'out', x: 515, y: y + 28, label: 'q' + b } }); wires.push([`F${b}.Q`, 'e' + b], ['e' + b, 'Q' + b]);
    let from = 'e' + b, via = [[492 - 14 * b, K + 22 + 16 * b], [RX[b], K + 22 + 16 * b]]; const T = [...cfg.taps[b]].sort((p, q) => q[1] - p[1]);
    T.forEach(([pin, ty], i) => { if (i === T.length - 1) wires.push([from, pin, { via: [...via, [RX[b], ty]] }]); else { const k = `t${b}${i}`; nodes[k] = { t: 'pt', x: RX[b], y: ty }; wires.push([from, k, { via }], [k, pin]); from = k; via = [] } }) });
  nodes.c2 = { t: 'pt', x: CX, y: Y[2] + 48 }; nodes.c1 = { t: 'pt', x: CX, y: Y[1] + 48 };
  wires.push(['clk', 'c2', { via: [[CX, K]] }], ['c2', 'F2.C'], ['c2', 'c1'], ['c1', 'F1.C'], ['c1', 'F0.C', { via: [[CX, Y[0] + 48]] }]);
  return { w: 590, h: H, nodes, wires } };
/* asynchronous 3-bit counter: the next stage is clocked by Q* (up) or Q (down) */
const asyncCnt = (up, q0) => { const nodes = { clk: clkIn(50, 98) }, wires = [['clk', 'F0.C']];
  for (let b = 0; b < 3; b++) { const x = 110 + 205 * b; Object.assign(nodes, { ['F' + b]: { t: 'box', x, y: 50, w: 70, title: 'KO ' + b, l: ['D', '>C'], r: ['Q', '!Q'], f: flip(q0 >> b & 1) }, ['Q' + b]: { t: 'out', x: x + 112, y: 78, label: 'q' + b } });
    const last = b === 2, fb = { via: [[x + 92, 98], [x + 92, 142], [x - 26, 142], [x - 26, 78]] };
    if (up && !last) { nodes['n' + b] = { t: 'pt', x: x + 92, y: 98 }; wires.push([`F${b}.Qn`, 'n' + b], ['n' + b, `F${b}.D`, { via: fb.via.slice(1) }], ['n' + b, `F${b + 1}.C`]) } else wires.push([`F${b}.Qn`, `F${b}.D`, fb]);
    if (!up && !last) { nodes['m' + b] = { t: 'pt', x: x + 102, y: 78 }; wires.push([`F${b}.Q`, 'm' + b], ['m' + b, 'Q' + b], ['m' + b, `F${b + 1}.C`, { via: [[x + 102, 98]] }]) } else wires.push([`F${b}.Q`, 'Q' + b]) }
  return { w: 690, h: 160, nodes, wires } };

/* ---------- asynchronous × synchronous counter ---------- */
{ const P = parts('#ctSim', 2);
  if (P) { P[1].className = 'scroll'; let g; const note = srcLine('#ctSim'), full = { nodes: { g0: { t: 'not', x: 250, y: 38 }, x1: { t: 'xor', x: 250, y: 128 }, a: { t: 'and', x: 150, y: 253 }, x2: { t: 'xor', x: 250, y: 228 } }, wires: [['g0', 'F0.D'], ['x1', 'F1.D'], ['a', 'x2.1', { mid: 230 }], ['x2', 'F2.D']],
      taps: [[['g0.0', 38], ['x1.1', 138], ['a.1', 263]], [['x1.0', 118], ['a.0', 243]], [['x2.0', 218]]] };
    const draw = v => { if (g) g.sim.stop(); g = S.logic(P[1], { style: 'iec', sim: true, labelW: 50, trace: ['clk', ['F0.Q', 'q0'], ['F1.Q', 'q1'], ['F2.Q', 'q2']], alt: 'Tříbitový čítač z klopných obvodů D', ...(v.z === 's' ? syncCnt(full, 3) : asyncCnt(v.z === 'u', v.z === 'u' ? 3 : 4)) });
      note.textContent = v.z === 'u' ? 'Z 011 jde čítač přes 010 a 000 na 100. Každý stupeň čeká na předchozí.' : v.z === 'd' ? 'Čítač teď začíná na 100 a jde vzad: přes 101 a 111 na 011.' : 'Hodiny jdou do všech obvodů. Bity se změní ve stejném kroku, teprve potom logika spočítá další stav.' };
    draw(S.ui.controls(P[0], [{ id: 'z', label: 'Zapojení', value: 'u', options: [['u', 'asynchronní vpřed'], ['d', 'asynchronní vzad'], ['s', 'synchronní vpřed']] }], draw));
  }
}

/* ---------- intermediate states of the ripple ---------- */
const ripple = (s, n) => { const out = [s]; for (let b = 0; b < n; b++) { s ^= 1 << b; out.push(s); if (s >> b & 1) break } return out };
{ const P = parts('#ctGlitch', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const draw = v => { const a = +v.s, W = ripple(a, 3), at = i => W[Math.min(W.length - 1, i < 4 ? 0 : 1 + Math.floor((i - 4) / 3))], n = 18, cells = [...Array(n).keys()], b = W.at(-1), first = i => i === 0 || at(i) !== at(i - 1);
      S.wave(P[1], { cell: 26, labelW: 98, marks: [{ at: 1, c: 1, label: 'hrana' }], alt: 'Přechod asynchronního a synchronního čítače do dalšího stavu', signals: [{ name: 'clk', d: cells.map(i => +(i >= 1 && i < 11)).join(''), c: 1 }, ...[0, 1, 2].map(k => ({ name: `q${SUB[k]} (async.)`, d: cells.map(i => at(i) >> k & 1).join(''), c: k + 2 })),
        { name: 'async.', d: cells.map(i => first(i) ? '=' : '.').join(''), data: W.map(x => bstr(x, 3)), c: 5 }, { name: 'sync.', d: cells.map(i => i === 0 || i === 4 ? '=' : '.').join(''), data: [bstr(a, 3), bstr(b, 3)], c: 6 }] });
      P[2].innerHTML = `průchod: ${nvs(W.map(x => bstr(x, 3)).join(' → ').padEnd(21, ' ').replace(/ /g, '\u00a0'))}, doba ustálení ${S.nv(W.length - 1, 0)} · t<sub>pd</sub>` };
    draw(S.ui.controls(P[0], [{ id: 's', label: 'Výchozí stav', value: '3', options: [...Array(8).keys()].map(x => [String(x), `${bstr(x, 3)} (${x})`]) }], draw));
  }
}

/* excitation of a flip-flop (q → n) and its next state from the inputs */
const EXC = { D: (q, n) => [n], T: (q, n) => [q ^ n], JK: (q, n) => q ? ['–', 1 - n] : [n, '–'] }, NEXT = { D: (q, [d]) => d, T: (q, [t]) => q ^ t, JK: (q, [j, k]) => q ? 1 - k : j };

/* ---------- design of a synchronous counter: order of states, type of flip-flops ---------- */
{ const P = parts('#ctDesign', 3);
  if (P) { P[1].className = 'kl-tabs'; const [tab, map] = [0, 1].map(() => P[1].appendChild(document.createElement('div'))), eq = document.createElement('div'); tab.className = 'scroll'; eq.className = 'ct-eq'; const note = srcLine('#ctDesign'), OWN = [0, 3, 5, 1, 6, 2]; let v;
    const model = () => { const seq = v.o === 'own' ? OWN : [...Array(v.M).keys()], nx = s => seq[(seq.indexOf(s) + 1) % seq.length], all = [...Array(8).keys()], ok = s => seq.includes(s), dc = all.filter(s => !ok(s));
      const F = [0, 1, 2].flatMap(b => [...v.k].map((L, j) => { const f = s => ok(s) ? EXC[v.k](s >> b & 1, nx(s) >> b & 1)[j] : '–', on = all.filter(s => f(s) === 1), x = all.filter(s => f(s) === '–'); return { b, j, n: L + SUB[b], tex: `${L}_${b}`, f, on, dc: x, sol: coversOf(on, primesOf(on, x, 3), 3)[0] } }));
      return { seq, nx, all, ok, dc, F, ev: s => [0, 1, 2].reduce((r, b) => r | NEXT[v.k](s >> b & 1, F.filter(f => f.b === b).map(f => +f.sol.some(c => has(c, s)))) << b, 0) } };
    const draw = i => { const { seq, nx, all, ok, dc, F, ev } = model(), k = i - 2, L = v.k.length, cols = [2, 1, 0].flatMap(b => F.slice(b * L, b * L + L)), cur = F[Math.max(0, Math.min(F.length - 1, k))], end = i === F.length + 2;
      tab.innerHTML = `<table class="truth"><thead><tr><th>q₂q₁q₀</th><th class="sep">příště</th>${cols.map(f => `<th${f.j ? '' : ' class="sep"'}>${f.n}</th>`).join('')}</tr></thead><tbody>${[...seq, ...dc].map(s => `<tr><td>${bstr(s, 3)}</td><td class="sep${!i ? ' hi' : ''}">${ok(s) ? bstr(nx(s), 3) : end ? bstr(ev(s), 3) : '–'}</td>${cols.map(f => `<td class="${f.j ? '' : 'sep'}${i === 1 || f === F[k] ? ' hi' : ''}">${i ? f.f(s) : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      S.kmap(map, { vars: ['q₂', 'q₁', 'q₀'], f: cur.n, ones: cur.on, dc: cur.dc, idx: true, groups: i > 1 ? cur.sol.map(c => ({ cells: cellsOf(c, 3) })) : [], alt: 'Karnaughova mapa funkce ' + cur.n }); map.appendChild(eq);
      eq.innerHTML = F.slice(0, Math.max(0, i - 1)).map(f => `\\[ ${f.tex}=${formTex(f.sol, 3).replace(/x_/g, 'q_')} \\]`).join(''); S.typeset(eq);
      note.textContent = !i ? 'Řádky jdou v pořadí, v jakém čítač stavy prochází. Příští stav je tedy vždy v dalším řádku a poslední vede na první.' + (dc.length ? ' Dole jsou nepracovní stavy.' : '')
        : i === 1 ? { D: 'Obvod D: budicí signál je přímo příští hodnota bitu.', T: 'Obvod T: jednička patří tam, kde se bit mění.', JK: 'Obvod JK: při q = 0 rozhoduje jen J, při q = 1 jen K. Druhý vstup je neurčený, odtud pomlčky.' }[v.k]
        : !end ? `Mapa pro ${cur.n}. Neurčené stavy (v mapě X) se do smyčky berou, jen když ji zvětší.` : !dc.length ? 'Všech osm stavů je pracovních, není co kontrolovat.'
        : 'Kontrola nepracovních stavů: rovnice jim nějaký příští stav přidělily. ' + dc.map(s => { const w = [s]; while (!ok(w.at(-1)) && w.length < 9) w.push(ev(w.at(-1))); return w.map(x => bstr(x, 3)).join(' → ') + (ok(w.at(-1)) ? '' : ' (nevrátí se!)') }).join(', ') + '.' };
    const go = stepper(P[2], () => 3 * v.k.length + 2, draw); v = S.ui.controls(P[0], [{ id: 'k', label: 'Klopné obvody', value: 'D', options: [['D', 'D'], ['T', 'T'], ['JK', 'JK']] }, { id: 'o', label: 'Pořadí stavů', value: 'bin', options: [['bin', 'binární'], ['own', '0, 3, 5, 1, 6, 2']] }, { id: 'M', label: 'Modulo M', min: 5, max: 8, step: 1, value: 6, when: x => x.o === 'bin' }], x => { v = x; go(0) }); go(0);
  }
}

/* ---------- modulo 6 counter as a circuit ---------- */
{ const h = $('#ctMod6');
  if (h) { h.classList.add('scroll'); S.logic(h, { style: 'iec', sim: true, labelW: 50, trace: ['clk', ['F0.Q', 'q0'], ['F1.Q', 'q1'], ['F2.Q', 'q2']], alt: 'Synchronní čítač modulo 6 z klopných obvodů D a hradel', ...syncCnt({
      nodes: { g0: { t: 'not', x: 250, y: 38 }, a1: { t: 'and', n: 3, x: 150, y: 100, neg: [0, 1] }, a2: { t: 'and', x: 150, y: 158, neg: [1] }, o1: { t: 'or', x: 250, y: 128 }, a3: { t: 'and', x: 150, y: 212 }, a4: { t: 'and', x: 150, y: 262, neg: [1] }, o2: { t: 'or', x: 250, y: 228 } },
      wires: [['g0', 'F0.D'], ['a1', 'o1.0', { mid: 230 }], ['a2', 'o1.1', { mid: 230 }], ['o1', 'F1.D'], ['a3', 'o2.0', { mid: 230 }], ['a4', 'o2.1', { mid: 230 }], ['o2', 'F2.D']],
      taps: [[['g0.0', 38], ['a1.2', 120], ['a2.1', 168], ['a3.1', 222], ['a4.1', 272]], [['a1.1', 100], ['a2.0', 148], ['a3.0', 202]], [['a1.0', 80], ['a4.0', 252]]] }, 4) });
    srcLine('#ctMod6').textContent = 'Čítač začíná na 100. Druhý impuls ho z 101 vrátí na 000.' }
}

/* ---------- two counters modulo 4 in cascade ---------- */
{ const P = parts('#ctCas', 4);
  if (P) { P[1].className = P[2].className = 'scroll'; P[3].className = 'out'; P[3].setAttribute('aria-live', 'polite'); const note = srcLine('#ctCas');
    const draw = v => { const ck = v.z === 'clk', n = 56, C = ckW(n, 4), A = [], B = [], E = [], tc1 = [], ceo1 = []; let a = 0, b = 0, e = 1, late = false, cnt = 0;
      for (let i = 0; i < n; i++) { A.push(a); B.push(b); E.push(e); tc1.push(+(a === 3)); ceo1.push(+(a === 3 && e)); if (late) { b = (b + 1) % 4; late = false }
        if (i && C[i] && !C[i - 1]) { const go = v.z === 'ceo' ? ceo1[i - 1] : tc1[i - 1]; if (!ck && go) b = (b + 1) % 4; if (E[i - 1]) { a = (a + 1) % 4; cnt++; if (ck && a === 3) late = true } if (v.ce === 'half') e = 1 - e } }
      const box = (x, t) => ({ t: 'box', x, y: 30, w: 90, title: t, l: ['CE', '>C'], r: ['TC', 'CEO'] }), wires = [['ce', 'A.CE'], ['clk', 'k'], ['k', 'A.C', { via: [[130, 78]] }]], nodes = { ce: { t: 'in', x: 70, y: 58 }, clk: { t: 'in', x: 70, y: 140 }, k: { t: 'pt', x: 130, y: 140 }, A: box(170, 'q₁ (mod 4)'), B: box(400, 'q₂ (mod 4)') };
      if (ck) { nodes.one = { t: 'in', x: 360, y: 24, label: '1' }; wires.pop(); wires.pop(); delete nodes.k; wires.push(['clk', 'A.C', { via: [[130, 140], [130, 78]] }], ['one', 'B.CE', { via: [[372, 24], [372, 58]] }], ['A.TC', 'B.C', { hot: true, via: [[320, 58], [320, 78]] }]) }
      else wires.push(['k', 'B.C', { via: [[355, 140], [355, 78]] }], [v.z === 'ceo' ? 'A.CEO' : 'A.TC', 'B.CE', { hot: true, via: v.z === 'ceo' ? [[320, 78], [320, 58]] : [] }]);
      S.logic(P[1], { w: 560, h: 160, style: 'iec', nodes, wires, alt: 'Dva čítače v kaskádě' });
      const bus = d => ({ d: d.map((x, i) => !i || x !== d[i - 1] ? '=' : '.').join(''), data: d.filter((x, i) => !i || x !== d[i - 1]) });
      S.wave(P[2], { cell: 12, labelW: 60, marks: edgesOf(C).filter(i => B[i] !== (B[i + 2] ?? B[i])).map(at => ({ at, c: 1 })), alt: 'Průběhy kaskády dvou čítačů', signals: [{ name: 'clk', d: C.join(''), c: 1 }, { name: 'CE₁', d: E.join(''), c: 2 }, { name: 'q₁', ...bus(A), c: 3 }, { name: 'TC₁', d: tc1.join(''), c: 4 }, { name: 'CEO₁', d: ceo1.join(''), c: 5 }, { name: 'q₂', ...bus(B), c: 6 }] });
      const want = cnt % 16, got = 4 * B.at(-1) + A.at(-1); P[3].innerHTML = `na konci má být ${S.nv(want, 0, { w: 2 })}, čítač ukazuje 4 · q₂ + q₁ = ${S.nv(got, 0, { w: 2 })}`;
      note.textContent = (v.z === 'ceo' ? 'Správně: q₂ se změní na stejné hraně, na které q₁ přeteče, a jen jednou.' : v.z === 'tc' ? (v.ce === 'half' ? 'Chyba: TC₁ trvá dva takty, protože q₁ čeká na povolení. Druhý čítač se posune dvakrát.' : 'Když je CE₁ trvale 1, je TC₁ totéž co CEO₁ a chyba není vidět.') : 'Chyba: q₂ se posune, už když q₁ dosáhne trojky, a ne až při jeho přetečení. Navíc má vlastní, zpožděné hodiny.') + ' Čárkované čáry jsou hrany, po kterých se mění q₂.' };
    draw(S.ui.controls(P[0], [{ id: 'z', label: 'Druhý čítač', value: 'ceo', options: [['ceo', 'CE₂ = CEO₁'], ['tc', 'CE₂ = TC₁'], ['clk', 'hodiny z TC₁']] }, { id: 'ce', label: 'CE₁', value: 'half', options: [['half', 'každý druhý takt'], ['all', 'trvale 1']] }], draw));
  }
}

/* ---------- reversible counter modulo 6: tables, maps, circuit ---------- */
{ const P = parts('#ctRev', 2);
  if (P) { P[1].className = 'kl-tabs'; const [tab, map] = [0, 1].map(() => P[1].appendChild(document.createElement('div'))), eq = document.createElement('div'); tab.className = 'scroll'; const note = srcLine('#ctRev'), nx = (u, q) => (q + (u ? 1 : 5)) % 6, st = [0, 1, 2, 3, 4, 5];
    const FN = { TC: ['TC', (u, q) => +(q === (u ? 5 : 0))], ...Object.fromEntries([0, 1, 2].map(b => ['D' + b, ['D' + SUB[b], (u, q) => nx(u, q) >> b & 1]])) };
    const draw = v => { const [nm, f] = FN[v.f], on = [0, 1].flatMap(u => st.filter(q => f(u, q)).map(q => 8 * u + q)), dc = [6, 7, 14, 15], sol = coversOf(on, primesOf(on, dc, 4), 4)[0];
      tab.innerHTML = `<table class="truth"><thead><tr><th rowspan="2">q₂q₁q₀</th><th class="sep" colspan="2">dir = 1 (nahoru)</th><th class="sep" colspan="2">dir = 0 (dolů)</th></tr><tr><th class="sep">příště</th><th>${nm}</th><th class="sep">příště</th><th>${nm}</th></tr></thead><tbody>${st.map(q => `<tr><td>${bstr(q, 3)}</td>${[1, 0].map(u => `<td class="sep">${bstr(nx(u, q), 3)}</td><td class="hi">${f(u, q)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      S.kmap(map, { vars: ['dir ', 'q₂', 'q₁', 'q₀'], f: nm, ones: on, dc, idx: true, groups: sol.map(c => ({ cells: cellsOf(c, 4) })), alt: 'Karnaughova mapa funkce ' + nm }); map.appendChild(eq);
      eq.innerHTML = `\\[ ${v.f === 'TC' ? 'TC' : 'D_' + v.f[1]}=${formTex(sol, 4).replace(/x_3/g, 'dir').replace(/x_/g, 'q_')} \\]`; S.typeset(eq) };
    note.textContent = 'Stavy 110 a 111 nenastanou, v mapě jsou neurčené (X). Když se do nich obvod přesto dostane, vrátí se do cyklu nejvýš po dvou hranách.';
    draw(S.ui.controls(P[0], [{ id: 'f', label: 'Funkce', value: 'D2', options: [['D2', 'D₂'], ['D1', 'D₁'], ['D0', 'D₀'], ['TC', 'TC']] }], draw));
  }
}
{ const h = $('#ctRevC');
  if (h) { h.classList.add('scroll'); const and = (y, n, neg) => ({ t: 'and', n, x: 150, y, neg }), U = [['a1.0', 80], ['a2.0', 160], ['a3.0', 220], ['a4.0', 280], ['b1.0', 350], ['b2.0', 410], ['b3.0', 470], ['b4.0', 530], ['t1.0', 610]], un = {}, uw = [];
    /* rail of dir: junctions going down, the last pin ends it */
    U.forEach(([pin, y], i) => { const from = i ? 'u' + (i - 1) : 'dir'; if (i === U.length - 1) uw.push([from, pin, { via: [[70, y]] }]); else { un['u' + i] = { t: 'pt', x: 70, y }; uw.push([from, 'u' + i, i ? {} : { via: [[70, 20]] }], ['u' + i, pin]) } });
    S.logic(h, { style: 'iec', sim: true, labelW: 50, trace: ['clk', 'dir', ['F2.Q', 'q2'], ['F1.Q', 'q1'], ['F0.Q', 'q0'], ['tc', 'TC']], alt: 'Vratný čítač modulo 6 z klopných obvodů D a hradel', ...syncCnt({ Y: [10, 182, 432], clkY: 680,
      nodes: { ...un, dir: { t: 'in', x: 50, y: 20, v: 1 }, g0: { t: 'not', x: 250, y: 38 }, a1: and(110, 4, [1, 2]), a2: and(180, 3, [2]), a3: and(240, 3, [0]), a4: and(300, 3, [0, 2]), o1: { t: 'or', n: 4, x: 255, y: 210 },
        b1: and(370, 3, []), b2: and(430, 3, [2]), b3: and(490, 3, [0]), b4: and(560, 4, [0, 1, 2, 3]), o2: { t: 'or', n: 4, x: 255, y: 460 }, p: { t: 'pt', x: 236, y: 560 }, t1: and(630, 3, []), tc: { t: 'or', x: 255, y: 620 }, TC: { t: 'out', x: 405, y: 620 } },
      wires: [...uw, ['g0', 'F0.D'], ['a1', 'o1.0', { mid: 236 }], ['a2', 'o1.1', { mid: 222 }], ['a3', 'o1.2', { mid: 222 }], ['a4', 'o1.3', { mid: 236 }], ['o1', 'F1.D'], ['b1', 'o2.0', { mid: 236 }], ['b2', 'o2.1', { mid: 222 }], ['b3', 'o2.2', { mid: 222 }], ['b4', 'p'], ['p', 'o2.3', { via: [[236, 490]] }], ['o2', 'F2.D'], ['p', 'tc.0', { via: [[236, 610]] }], ['t1', 'tc.1'], ['tc', 'TC']],
      taps: [[['g0.0', 38], ['a1.3', 140], ['a2.2', 200], ['a3.2', 260], ['a4.2', 320], ['b1.2', 390], ['b2.2', 450], ['b3.2', 510], ['b4.3', 590], ['t1.2', 650]], [['a1.2', 120], ['a2.1', 180], ['a3.1', 240], ['b1.1', 370], ['b4.2', 570]], [['a1.1', 100], ['a4.1', 300], ['b2.1', 430], ['b3.1', 490], ['b4.1', 550], ['t1.1', 630]]] }, 4) });
    srcLine('#ctRevC').textContent = 'Svislé vodiče vlevo jsou zleva dir, q₂, q₁ a q₀. Čítač začíná na 100.' }
}

/* ---------- binary × Gray counter read by foreign clocks ---------- */
{ const P = parts('#ctGray', 3), gr = x => x ^ x >> 1;
  if (P) { P[1].className = 'out'; P[1].setAttribute('aria-live', 'polite'); const note = srcLine('#ctGray');
    /* values that differ from a only in bits that change on the way to b */
    const seen = (a, b) => [...Array(8).keys()].filter(x => !((x ^ a) & ~(a ^ b))), pad = L => L.map(x => nvs(bstr(x, 3))).join(' ');
    const draw = i => { const a = i, b = (i + 1) % 8, row = (x, f) => bstr(f(x), 3).split('').map((c, k) => ((f(a) ^ f(b)) >> 2 - k & 1) && (x === a || x === b) ? `<td class="hi">${c}</td>` : `<td>${c}</td>`).join('');
      P[0].innerHTML = `<table class="truth" style="width:auto"><thead><tr><th>číslo</th><th class="sep" colspan="3">binárně</th><th class="sep" colspan="3">Grayův kód</th></tr></thead><tbody>${[...Array(8).keys()].map(x => `<tr><td${x === a || x === b ? ' class="hi"' : ''}>${x}</td>${row(x, y => y).replace('<td class="', '<td class="sep ').replace(/^<td>/, '<td class="sep">')}${row(x, gr).replace('<td class="', '<td class="sep ').replace(/^<td>/, '<td class="sep">')}</tr>`).join('')}</tbody></table>`;
      P[1].innerHTML = `binárně lze přečíst: ${pad(seen(a, b))}<br>Grayův kód lze přečíst: ${pad(seen(gr(a), gr(b)))}`;
      note.textContent = `Přechod ${a} → ${b}. Zvýrazněné bity se mění. V binárním kódu jich je ${pc(a ^ b)}, v Grayově vždy jeden.` };
    stepper(P[2], () => 7, draw)(3);
  }
}

/* ---------- PWM: counter, comparator, optional holding register ---------- */
{ const P = parts('#ctPwm', 4);
  if (P) { P[2].className = 'scroll'; P[3].className = 'out'; P[3].setAttribute('aria-live', 'polite'); const note = srcLine('#ctPwm');
    const draw = v => { const M = v.M, n = 4 * M, ch = M + (M >> 1), T = [...Array(n).keys()], cnt = T.map(t => t % M), d = T.map(t => (v.reg ? t - t % M : t) >= ch ? v.d2 : v.d1), y = T.map(t => +(cnt[t] < d[t])), st = a => a.flatMap((q, t) => [[t, q], [t + 1, q]]);
      S.plot(P[1], { h: 230, legend: true, x: { label: 'čas [takty]', min: 0, max: n }, y: { label: 'hodnota [–]', min: 0, max: 9 }, series: [{ data: st(cnt), c: 1, label: 'čítač' }, { data: st(d), c: 2, label: 'd u komparátoru' }] });
      S.wave(P[2], { cell: Math.max(16, Math.round(560 / n)), labelW: 60, tick: 'takt', every: M, marks: [{ at: ch, c: 2, label: 'nové d' }], signals: [{ name: 'PWM', d: y.join(''), c: 3 }], alt: 'Výstup pulzně šířkové modulace' });
      const pct = x => S.nv(100 * Math.min(1, x / M), 1, { w: 5 }), p2 = y.slice(M, 2 * M), up = p2.filter((q, i) => q && !(i ? p2[i - 1] : 0)).length;
      P[3].innerHTML = `střída před změnou ${pct(v.d1)} %, po změně ${pct(v.d2)} %, při f<sub>clk</sub> = 1 MHz je f<sub>PWM</sub> = ${S.nv(1000 / M, 1, { w: 5 })} kHz`;
      note.textContent = v.reg ? 'Registr převzal nové d až na začátku třetí periody, každá perioda je celá podle jediné hodnoty.' : up > 1 ? 'Druhá perioda obsahuje dva impulsy: jeden podle starého d, druhý podle nového.' : 'Nové d platí hned. V druhé periodě se míchá stará a nová hodnota, i když tady to na tvaru impulsu nemusí být vidět.' };
    draw(S.ui.controls(P[0], [{ id: 'M', label: 'Modulo M', min: 4, max: 8, step: 1, value: 8 }, { id: 'd1', label: 'd před změnou', min: 0, max: 8, step: 1, value: 2 }, { id: 'd2', label: 'd po změně', min: 0, max: 8, step: 1, value: 6 }, chk('reg', 'záchytný registr')], draw));
  }
}

/* ==================== 14. Finite state machines ==================== */
/* detector of 101 with overlap; nx[state][x] = next state, out(state, x) */
const FSA = { moore: { nx: [[0, 1], [2, 1], [0, 3], [2, 1]], out: s => +(s === 3), pos: [[90, 150], [255, 90], [255, 215], [420, 150]], w: 470 }, mealy: { nx: [[0, 1], [2, 1], [0, 1]], out: (s, x) => +(s === 2 && x === 1), pos: [[90, 150], [280, 90], [280, 215]], w: 370 } };
/* edges are ordered by state and input: index = 2 · state + x */
const fsaFig = (h, t, o = {}) => { const A = FSA[t], nm = s => 'S' + SUB[s]; h.classList.add('scroll'); return S.fsm(h, { w: A.w, h: 260, init: nm(0), states: Object.fromEntries(A.pos.map(([x, y], s) => [nm(s), { x, y, ...(t === 'moore' ? { out: String(A.out(s)) } : {}) }])),
  edges: A.nx.flatMap((r, s) => r.map((q, x) => [nm(s), nm(q), t === 'moore' ? String(x) : `${x}/${A.out(s, x)}`, q === s ? { loop: 'top' } : s === 3 && x ? { bend: -.2 } : {}])), alt: `Stavový diagram detektoru 101, ${t === 'moore' ? 'Mooreův' : 'Mealyho'} automat`, ...o }) };
const FSA_T = { id: 't', label: 'Automat', value: 'moore', options: [['moore', 'Moore'], ['mealy', 'Mealy']] };

/* ---------- Huffman model and its special cases ---------- */
{ const P = parts('#auHuf', 2);
  if (P) { P[1].className = 'scroll'; const note = srcLine('#auHuf');
    const TX = { gen: 'Obecný model: jedna kombinační část počítá výstupy Y i budicí signály E, stav Q se vrací na její vstup.', moore: 'Moore: kombinační část je rozdělená na dvě. Výstupní logika vidí jen stav.', mealy: 'Mealy: od Moora se liší jediným spojem, vstup X vede i do výstupní logiky.', auto: 'Autonomní automat: vstup chybí, příští stav závisí jen na současném.' };
    const draw = v => { const k = v.k, box = (x, y, w, title, l, r) => ({ t: 'box', x, y, w, title, l, r }); let nodes, wires, h = 195, w = 740;
      if (k === 'gen') { nodes = { X: { t: 'in', x: 90, y: 88 }, K: box(170, 60, 150, 'kombinační část', ['X', 'Q'], ['Y', 'E']), M: box(430, 80, 130, 'klopné obvody', ['E', '>clk'], ['Q']), clk: { t: 'in', x: 370, y: 150 }, Y: { t: 'out', x: 680, y: 40 } };
        wires = [['X', 'K.X'], ['K.Y', 'Y', { via: [[355, 88], [355, 40]] }], ['K.E', 'M.E', { hot: true }], ['clk', 'M.clk', { via: [[395, 150], [395, 128]] }], ['M.Q', 'K.Q', { hot: true, via: [[605, 108], [605, 180], [120, 180], [120, 108]] }]] }
      else { const a = k === 'auto', m = k === 'mealy', qy = a ? 88 : 108; nodes = { L1: box(135, 60, 105, 'příští stav', a ? ['Q'] : ['X', 'Q'], ['E']), M: box(330, 60, 95, 'registr', ['E', '>clk'], ['Q']), L2: box(530, 60, 95, 'výstup', m ? ['X', 'Q'] : ['Q'], ['Y']), clk: { t: 'in', x: 275, y: 150 }, e: { t: 'pt', x: 465, y: 88 }, Y: { t: 'out', x: 670, y: 88 } };
        wires = [['L1.E', 'M.E'], ['clk', 'M.clk', { via: [[295, 150], [295, 108]] }], ['M.Q', 'e', { hot: true }], ['e', 'L1.Q', { hot: true, via: [[465, 180], [95, 180], [95, qy]] }], ['e', 'L2.Q', { hot: true, mid: 485 }], ['L2.Y', 'Y']];
        if (!a) nodes.X = { t: 'in', x: 50, y: 88 };
        if (m) { nodes.p = { t: 'pt', x: 75, y: 88 }; wires.push(['X', 'p'], ['p', 'L1.X'], ['p', 'L2.X', { via: [[75, 28], [500, 28], [500, 88]] }]) } else if (!a) wires.push(['X', 'L1.X']) }
      S.logic(P[1], { w, h, style: 'iec', nodes, wires, alt: TX[k] }); note.textContent = TX[k] + ' Zvýrazněná je zpětná vazba přes paměť.' };
    draw(S.ui.controls(P[0], [{ id: 'k', label: 'Model', value: 'gen', options: [['gen', 'obecný (Huffman)'], ['moore', 'Moore'], ['mealy', 'Mealy'], ['auto', 'autonomní']] }], draw));
  }
}

/* ---------- Moore × Mealy on the same input, also changing between edges ---------- */
{ const P = parts('#auTyp', 2);
  if (P) { P[1].className = 'scroll'; const note = srcLine('#auTyp'), n = 48, C = ckW(n, 8), E = edgesOf(C), W = [1, 0, 1, 0, 0, 1, 1];
    const draw = v => { const X = C.map((_, i) => W[i + 2 >> 3]); if (v.g) { X[16] = X[17] = 0; X[31] = X[32] = X[33] = 1 }
      const run = t => { let q = 0; return C.map((_, i) => { const s = q; if (E.includes(i)) q = FSA[t].nx[q][X[i - 1]]; return s }) }, bus = d => ({ d: d.map((x, i) => !i || x !== d[i - 1] ? '=' : '.').join(''), data: d.filter((x, i) => !i || x !== d[i - 1]).map(s => 'S' + SUB[s]) });
      const a = run('moore'), b = run('mealy');
      S.wave(P[1], { cell: 13, labelW: 105, marks: E.map(at => ({ at, c: 1 })), alt: 'Výstup Mooreova a Mealyho automatu na stejném vstupu', signals: [{ name: 'clk', d: C.join(''), c: 1 }, { name: 'x', d: X.join(''), c: 2 }, { name: 'stav Moore', ...bus(a), c: 3 }, { name: 'y Moore', d: a.map(s => FSA.moore.out(s)).join(''), c: 3 }, { name: 'stav Mealy', ...bus(b), c: 4 }, { name: 'y Mealy', d: b.map((s, i) => FSA.mealy.out(s, X[i])).join(''), c: 4 }] });
      note.textContent = v.g ? 'Stavy zůstaly stejné, protože na hranách má x stejné hodnoty. Mooreův výstup se nezměnil. Mealyho výstup se ve stavu S₂ na chvíli přerušil a o dva takty později ukázal falešnou jedničku.' : 'Mealy ohlásí posloupnost, jakmile ve stavu S₂ přijde 1. Moore musí počkat na hranu, která ho přesune do S₃.' };
    draw(S.ui.controls(P[0], [chk('g', 'x se mění i mezi hranami')], draw));
  }
}

/* ---------- diagram, tables and waveform driven by an input word ---------- */
{ const P = parts('#auRun', 4);
  if (P) { P[1].className = 'kl-tabs'; const tab = P[1].appendChild(document.createElement('div')), fig = P[1].appendChild(document.createElement('div')); fig.className = 'au-side'; P[2].className = 'pr-msg src'; P[2].setAttribute('aria-live', 'polite'); P[3].className = 'scroll'; let v;
    const draw = i => { const t = v.t, A = FSA[t], mo = t === 'moore', w = [...v.w].map(Number), st = [0]; w.forEach(x => st.push(A.nx[st.at(-1)][x])); const s = st[i], x = w[i], end = x === undefined, nm = q => 'S' + SUB[q], hi = (q, y) => !end && q === s && y === x ? ' hi' : '';
      fsaFig(fig, t, { hot: nm(s), hotEdge: i ? 2 * st[i - 1] + w[i - 1] : -1 });
      tab.innerHTML = `<table class="truth"><thead><tr><th>stav</th><th class="sep">x = 0</th><th>x = 1</th>${mo ? '<th class="sep">y</th>' : '<th class="sep">y při 0</th><th>y při 1</th>'}</tr></thead><tbody>${A.nx.map((r, q) => `<tr><td${q === s ? ' class="hi"' : ''}>${nm(q)}</td><td class="sep${hi(q, 0)}">${nm(r[0])}</td><td class="${hi(q, 1)}">${nm(r[1])}</td>${mo ? `<td class="sep${q === s ? ' hi' : ''}">${A.out(q)}</td>` : `<td class="sep${hi(q, 0)}">${A.out(q, 0)}</td><td class="${hi(q, 1)}">${A.out(q, 1)}</td>`}</tr>`).join('')}</tbody></table>`;
      const y = mo || !end ? A.out(s, x) : null;
      P[2].textContent = `Automat je ve stavu ${nm(s)}. ` + (end ? `Slovo skončilo${mo ? `, výstup je ${y}` : ''}.` : `Na vstupu je ${x}, výstup je ${y}. Na příští hraně ${A.nx[s][x] === s ? 'zůstane, kde je' : `přejde do ${nm(A.nx[s][x])}`}.`) + (y ? ' Posloupnost 101 je nalezená.' : '');
      const cut = st.slice(0, i + 1), n = w.length + 1; S.wave(P[3], { cell: 48, labelW: 50, tick: 'takt', alt: 'Průběh vstupu, stavu a výstupu', signals: [{ name: 'clk', d: 'p'.repeat(i + 1).padEnd(n, ' '), c: 1 }, { name: 'x', d: w.slice(0, i + 1).join('').padEnd(n, ' '), c: 2 }, { name: 'stav', d: '='.repeat(i + 1).padEnd(n, ' '), data: cut.map(nm), c: 3 }, { name: 'y', d: cut.map((q, k) => mo || k < w.length ? A.out(q, w[k]) : ' ').join('').padEnd(n, ' '), c: 4 }] }) };
    const go = stepper(P[2].parentNode.insertBefore(document.createElement('div'), P[2]), () => v.w.length, draw);
    v = S.ui.controls(P[0], [FSA_T, { id: 'w', label: 'Vstupní slovo', value: '11010100', options: ['11010100', '10010110', '01101011'].map(w => [w, w]) }], q => { v = q; go(0) }); go(0);
  }
}

/* ---------- Moore detector of 011 or 110, without and with overlap ---------- */
{ const P = parts('#auTwo', 4);
  if (P) { P[1].className = 'scroll'; P[2].className = 'pr-msg src'; P[2].setAttribute('aria-live', 'polite'); P[3].className = 'scroll'; let v;
    const A = { no: { nx: [[1, 3], [1, 2], [1, 5], [1, 4], [5, 4], [1, 3]], pos: [[60, 185], [200, 95], [350, 95], [200, 275], [350, 275], [490, 185]] }, ov: { nx: [[1, 3], [1, 2], [1, 5], [1, 4], [6, 4], [6, 4], [1, 2]], pos: [[60, 185], [200, 95], [350, 95], [200, 275], [350, 275], [490, 95], [490, 275]] } };
    const MEM = ['nic', 'konec 0', 'konec 01', 'konec 1', 'konec 11'], nm = s => 'S' + SUB[s], out = s => +(s > 4), LOOP = ['', 'top', '', '', 'bottom'];
    const draw = i => { const { nx, pos } = A[v.m], w = [...v.w].map(Number), st = [0]; w.forEach(x => st.push(nx[st.at(-1)][x])); const s = st[i], cut = st.slice(0, i + 1), n = w.length + 1;
      S.fsm(P[1], { w: 560, h: 370, init: nm(0), hot: nm(s), hotEdge: i ? 2 * st[i - 1] + w[i - 1] : -1, states: Object.fromEntries(pos.map(([x, y], q) => [nm(q), { x, y, out: String(out(q)) }])), edges: nx.flatMap((r, q) => r.map((t, x) => [nm(q), nm(t), String(x), t === q ? { loop: LOOP[q] } : q > 4 && x ? { bend: v.m === 'no' ? -.12 : q === 5 ? -.25 : .25 } : {}])), alt: 'Stavový diagram detektoru posloupností 011 a 110' });
      const mem = s < 5 ? `Pamatuje si: ${MEM[s]}.` : v.m === 'no' ? 'Posloupnost je nalezená, hledání začíná znovu.' : `Posloupnost ${s === 5 ? '011' : '110'} je nalezená, z ní se dál použije konec ${s === 5 ? '11' : '0'}.`;
      P[2].innerHTML = `Stav ${nm(s)}, výstup ${nvs(out(s))}, nálezů zatím ${nvs(cut.filter(out).length)}. ${mem}`;
      S.wave(P[3], { cell: 48, labelW: 50, tick: 'takt', alt: 'Průběh vstupu, stavu a výstupu', signals: [{ name: 'clk', d: 'p'.repeat(i + 1).padEnd(n, ' '), c: 1 }, { name: 'x', d: w.slice(0, i + 1).join('').padEnd(n, ' '), c: 2 }, { name: 'stav', d: '='.repeat(i + 1).padEnd(n, ' '), data: cut.map(nm), c: 3 }, { name: 'y', d: cut.map(out).join('').padEnd(n, ' '), c: 4 }] }) };
    const go = stepper(P[2].parentNode.insertBefore(document.createElement('div'), P[2]), () => v.w.length, draw);
    v = S.ui.controls(P[0], [{ id: 'm', label: 'Hledání', value: 'no', options: [['no', 'bez překryvu'], ['ov', 's překryvem']] }, { id: 'w', label: 'Vstupní slovo', value: '0110110', options: ['0110110', '11001101', '01111010'].map(w => [w, w]) }], q => { v = q; go(0) }); go(0);
  }
}

/* ---------- design table: next state, excitation, maps ---------- */
{ const P = parts('#auDes', 3);
  if (P) { P[1].className = 'kl-tabs'; const [tab, map] = [0, 1].map(() => P[1].appendChild(document.createElement('div'))), eq = document.createElement('div'); tab.className = 'scroll'; map.className = 'au-side'; eq.className = 'ct-eq'; const note = srcLine('#auDes'); let v;
    const fns = () => { const A = FSA[v.t], cell = f => m => { const s = m >> 1; return s < A.nx.length ? f(s, m & 1) : '–' };
      return [...[1, 0].flatMap(b => [...v.k].map((L, j) => ({ n: L + SUB[b], tex: `${L}_${b}`, f: cell((s, x) => EXC[v.k](s >> b & 1, A.nx[s][x] >> b & 1)[j]) }))), { n: 'y', tex: 'y', f: cell(A.out) }].map(F => { const all = [...Array(8).keys()], on = all.filter(m => F.f(m) === 1), dc = all.filter(m => F.f(m) === '–'); return { ...F, on, dc, sol: coversOf(on, primesOf(on, dc, 3), 3)[0] } }) };
    const total = () => 2 + 2 * v.k.length + 1 + (v.t === 'mealy' ? 1 : 0);
    const draw = i => { const A = FSA[v.t], M = A.nx.length, F = fns(), k = i - 3, cur = F[Math.min(k, F.length - 1)], td = (x, c) => `<td class="${c}">${x}</td>`;
      tab.innerHTML = `<table class="truth"><thead><tr><th>stav</th><th class="sep">q₁q₀</th><th>x</th><th class="sep">q₁q₀ příště</th>${F.map((f, j) => `<th${j === 0 || f.n === 'y' ? ' class="sep"' : ''}>${f.n}</th>`).join('')}</tr></thead><tbody>${[...Array(8).keys()].map(m => { const s = m >> 1, x = m & 1, ok = s < M; return `<tr>${td(ok ? 'S' + SUB[s] : '–', '')}${td(bstr(s, 2), 'sep')}${td(x, '')}${td(i < 1 ? '' : ok ? bstr(A.nx[s][x], 2) : '– –', 'sep' + (i === 1 ? ' hi' : ''))}${F.map((f, j) => td(i < 2 ? '' : f.f(m), (j === 0 || f.n === 'y' ? 'sep' : '') + (i === 2 || j === k ? ' hi' : ''))).join('')}</tr>` }).join('')}</tbody></table>`;
      if (k < 0) fsaFig(map, v.t); else { map.classList.remove('scroll'); S.kmap(map, { vars: ['q₁', 'q₀', 'x'], f: cur.n, ones: cur.on, dc: cur.dc, idx: true, groups: cur.sol.map(c => ({ cells: cellsOf(c, 3) })), alt: 'Karnaughova mapa funkce ' + cur.n }); map.appendChild(eq);
        eq.innerHTML = F.slice(0, k + 1).map(f => `\\[ ${f.tex}=${formTex(f.sol, 3).replace(/x_(\d)/g, (_, d) => ['x', 'q_0', 'q_1'][d])} \\]`).join(''); S.typeset(eq) }
      note.textContent = i === 0 ? 'Vlevo jsou všechny kombinace současného stavu a vstupu.' + (M < 4 ? ' Kód 11 nepatří žádnému stavu.' : '') : i === 1 ? 'Příští stav se opíše z diagramu a zakóduje.' : i === 2 ? (v.k === 'D' ? 'U obvodu D jsou budicí signály totéž co příští stav.' : v.k === 'T' ? 'T je 1 tam, kde se bit mění.' : 'JK: při q = 0 rozhoduje jen J, při q = 1 jen K. Odtud pomlčky.') + ' Výstup y je z diagramu.' : k < F.length ? `Mapa pro ${cur.n}. Pomlčky (v mapě X) se do smyčky berou, jen když ji zvětší.` : 'Kontrola nepracovního stavu 11 dosazením do rovnic: ' + [0, 1].map(x => { const val = F.map(f => +f.sol.some(c => has(c, 6 | x))), L = v.k.length; return `při x = ${x} přejde do ${[0, 1].map(b => NEXT[v.k](1, val.slice(b * L, b * L + L))).join('')} a výstup je ${val.at(-1)}` }).join(', ') + '.' };
    const go = stepper(P[2], total, draw); v = S.ui.controls(P[0], [FSA_T, { id: 'k', label: 'Klopné obvody', value: 'D', options: [['D', 'D'], ['T', 'T'], ['JK', 'JK']] }], x => { v = x; go(0) }); go(0);
  }
}

/* ---------- the detector from two D flip-flops ---------- */
{ const P = parts('#auCir', 2);
  if (P) { P[1].className = 'scroll'; let g; const note = srcLine('#auCir'), F = (x, y, title) => ({ t: 'box', x, y, w: 70, title, l: ['D', '>C'], r: ['Q'], f: flip(0) });
    const V = { mealy: { w: 710, h: 205, nodes: { x: { t: 'in', x: 70, y: 60 }, clk: clkIn(70, 185), px: { t: 'pt', x: 110, y: 60 }, F0: F(170, 32, 'KO 0'), a: { t: 'and', x: 310, y: 70, neg: [1] }, r: { t: 'pt', x: 290, y: 130 }, F1: F(410, 42, 'KO 1'), u: { t: 'and', x: 550, y: 80 }, y: { t: 'out', x: 640, y: 80 }, c: { t: 'pt', x: 135, y: 185 } },
        wires: [['x', 'px'], ['px', 'F0.D'], ['px', 'r', { via: [[110, 130]] }], ['r', 'a.1', { via: [[290, 80]] }], ['r', 'u.1', { via: [[530, 130], [530, 90]] }], ['F0.Q', 'a.0', { label: 'q0' }], ['a', 'F1.D'], ['F1.Q', 'u.0', { label: 'q1' }], ['u', 'y'], ['clk', 'c'], ['c', 'F0.C', { via: [[135, 80]] }], ['c', 'F1.C', { via: [[382, 185], [382, 90]] }]] },
      moore: { w: 850, h: 280, nodes: { x: { t: 'in', x: 70, y: 60 }, clk: clkIn(70, 255), px: { t: 'pt', x: 110, y: 60 }, F0: F(170, 32, 'KO 0'), e0: { t: 'pt', x: 270, y: 60 }, a: { t: 'and', x: 340, y: 70, neg: [1] }, b: { t: 'and', n: 3, x: 340, y: 150, neg: [1] }, r: { t: 'pt', x: 315, y: 170 }, o: { t: 'or', x: 440, y: 110 }, F1: F(530, 82, 'KO 1'), e1: { t: 'pt', x: 635, y: 110 }, u: { t: 'and', x: 710, y: 120 }, y: { t: 'out', x: 790, y: 120 }, c: { t: 'pt', x: 135, y: 255 } },
        wires: [['x', 'px'], ['px', 'F0.D'], ['px', 'r', { via: [[110, 200], [315, 200]] }], ['r', 'b.2'], ['r', 'a.1', { via: [[315, 80]] }], ['F0.Q', 'e0'], ['e0', 'a.0', { label: 'q0' }], ['e0', 'b.1', { via: [[270, 150]] }], ['e0', 'u.1', { via: [[270, 16], [692, 16], [692, 130]] }], ['a', 'o.0', { mid: 420 }], ['b', 'o.1', { mid: 420 }], ['o', 'F1.D'], ['F1.Q', 'e1'], ['e1', 'u.0', { label: 'q1' }], ['e1', 'b.0', { via: [[635, 225], [290, 225], [290, 130]] }], ['u', 'y'], ['clk', 'c'], ['c', 'F0.C', { via: [[135, 80]] }], ['c', 'F1.C', { via: [[507, 255], [507, 130]] }]] } };
    const draw = v => { if (g) g.sim.stop(); g = S.logic(P[1], { style: 'iec', sim: true, labelW: 50, trace: ['clk', 'x', ['F1.Q', 'q1'], ['F0.Q', 'q0'], 'y'], alt: 'Detektor posloupnosti 101 z klopných obvodů D', ...V[v.t] });
      note.textContent = v.t === 'moore' ? 'Výstup se počítá jen z q1 a q0, změna x bez hodin ho neovlivní.' : 'Do posledního hradla vede přímo x. Ve stavu 10 proto výstup kopíruje vstup i bez hodin.' };
    draw(S.ui.controls(P[0], [FSA_T], draw));
  }
}

/* ---------- complete tasks on paper: diagrams, maps and circuits of the solutions ---------- */
{ const fig = (id, f) => { const h = $(id); if (h) { if (id !== '#apB2' && id !== '#apB3') h.classList.add('scroll'); f(h) } };
  /* flip-flop of any type: nx(inputs, q) = next state */
  const ffT = nx => (i, s) => { s.q ??= 0; if (i.C === 1 && s.c === 0) s.q = nx(i, s.q); s.c = i.C; return { Q: s.q } };
  const jk = ffT((i, q) => q ? 1 - i.K : i.J), tff = ffT((i, q) => q ^ i.T);
  fig('#apA1', h => S.fsm(h, { w: 420, h: 190, init: 'S₀', states: { 'S₀': { x: 110, y: 110, out: '0' }, 'S₁': { x: 310, y: 110, out: '1' } }, edges: [['S₀', 'S₁', '00'], ['S₁', 'S₀', '11'], ['S₀', 'S₀', '10, 11', { loop: 'top' }], ['S₁', 'S₁', '00, 10', { loop: 'top' }]], alt: 'Stavový diagram čerpadla' }));
  fig('#apA2', h => S.logic(h, { w: 580, h: 200, style: 'iec', sim: true, labelW: 40, trace: ['clk', 'd', 'h', ['F.Q', 'y']], alt: 'Zapojení řízení čerpadla s klopným obvodem D',
    nodes: { d: { t: 'in', x: 60, y: 40 }, h: { t: 'in', x: 60, y: 90 }, a: { t: 'and', x: 170, y: 100, neg: [0] }, o: { t: 'or', x: 270, y: 50, neg: [0] }, F: { t: 'box', x: 380, y: 22, w: 70, title: 'KO', l: ['D', '>C'], r: ['Q'], f: dff }, clk: clkIn(60, 180), e: { t: 'pt', x: 480, y: 50 }, y: { t: 'out', x: 515, y: 50 } },
    wires: [['d', 'o.0'], ['h', 'a.0'], ['a', 'o.1', { mid: 245 }], ['o', 'F.D'], ['clk', 'F.C', { via: [[350, 180], [350, 70]] }], ['F.Q', 'e'], ['e', 'y'], ['e', 'a.1', { via: [[480, 150], [130, 150], [130, 110]] }]] }));
  fig('#apB1', h => S.fsm(h, { w: 560, h: 260, init: 'S₀', states: { 'S₀': { x: 100, y: 130, out: '0' }, 'S₁': { x: 290, y: 130, out: '0' }, 'S₂': { x: 480, y: 130, out: '1' } }, edges: [['S₀', 'S₁', '–1'], ['S₁', 'S₀', '1–'], ['S₁', 'S₂', '01'], ['S₂', 'S₁', '–1'], ['S₂', 'S₀', '–0', { bend: .32 }], ['S₀', 'S₀', '–0', { loop: 'top' }], ['S₁', 'S₁', '00', { loop: 'top' }]], alt: 'Stavový diagram výdejníku' }));
  for (const [id, f, on, dc] of [['#apB2', 'J₁', [5], [8, 9, 10, 11, 12, 13, 14, 15]], ['#apB3', 'K₀', [5, 6, 7], [0, 1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15]]]) fig(id, h => S.kmap(h, { vars: ['q₁', 'q₀', 'v', 'z'], f, ones: on, dc, idx: true, groups: coversOf(on, primesOf(on, dc, 4), 4)[0].map(c => ({ cells: cellsOf(c, 4) })), alt: 'Karnaughova mapa funkce ' + f }));
  fig('#apB4', h => { const box = (y, t) => ({ t: 'box', x: 370, y, w: 70, title: t, l: ['J', '>C', 'K'], r: ['Q'], f: jk }); S.logic(h, { w: 600, h: 310, style: 'iec', sim: true, labelW: 40, trace: ['clk', 'z', 'v', ['F1.Q', 'q1'], ['F0.Q', 'q0']], alt: 'Zapojení výdejníku s klopnými obvody JK',
    nodes: { z: { t: 'in', x: 60, y: 28 }, v: { t: 'in', x: 60, y: 48 }, one: { t: 'in', x: 310, y: 88, v: 1, label: '1' }, clk: clkIn(60, 290), a: { t: 'and', n: 3, x: 200, y: 48, neg: [1] }, o: { t: 'or', x: 200, y: 218 }, F1: box(20, 'KO 1'), F0: box(150, 'KO 0'), z1: { t: 'pt', x: 100, y: 28 }, z2: { t: 'pt', x: 100, y: 178 }, v1: { t: 'pt', x: 120, y: 48 }, c: { t: 'pt', x: 340, y: 198 }, e: { t: 'pt', x: 480, y: 178 }, y: { t: 'out', x: 520, y: 48 }, q0: { t: 'out', x: 520, y: 178 } },
    wires: [['z', 'z1'], ['z1', 'a.0'], ['z1', 'z2'], ['z2', 'F0.J'], ['z2', 'o.0', { via: [[100, 208]] }], ['v', 'v1'], ['v1', 'a.1'], ['v1', 'o.1', { via: [[120, 228]] }], ['a', 'F1.J'], ['one', 'F1.K'], ['o', 'F0.K'], ['clk', 'c', { via: [[340, 290]] }], ['c', 'F0.C'], ['c', 'F1.C', { via: [[340, 68]] }], ['F1.Q', 'y'], ['F0.Q', 'e'], ['e', 'q0'], ['e', 'a.2', { via: [[480, 262], [150, 262], [150, 68]] }]] });
    srcLine('#apB4').textContent = 'Jednička u K obvodu KO 1 je konstanta, nech ji zapnutou.' });
  fig('#apC1', h => S.fsm(h, { w: 460, h: 200, init: 'S₀', states: { 'S₀': { x: 120, y: 120 }, 'S₁': { x: 330, y: 120 } }, edges: [['S₀', 'S₁', '11/0'], ['S₁', 'S₀', '00/1'], ['S₀', 'S₀', '00/0, 01/1, 10/1', { loop: 'top' }], ['S₁', 'S₁', '01/0, 10/0, 11/1', { loop: 'top' }]], alt: 'Stavový diagram sériové sčítačky' }));
  fig('#apC2', h => S.logic(h, { w: 620, h: 330, style: 'iec', sim: true, labelW: 40, trace: ['clk', 'a', 'b', ['F.Q', 'q'], ['x', 's']], alt: 'Zapojení sériové sčítačky s klopným obvodem T',
    nodes: { a: { t: 'in', x: 60, y: 40 }, b: { t: 'in', x: 60, y: 60 }, clk: clkIn(60, 310), g: { t: 'and', n: 3, x: 220, y: 60, neg: [2] }, k: { t: 'and', n: 3, x: 220, y: 140, neg: [0, 1] }, o: { t: 'or', x: 310, y: 100 }, x: { t: 'xor', n: 3, x: 220, y: 230 }, F: { t: 'box', x: 410, y: 72, w: 70, title: 'KO', l: ['T', '>C'], r: ['Q'], f: tff },
      a1: { t: 'pt', x: 100, y: 40 }, a2: { t: 'pt', x: 100, y: 120 }, b1: { t: 'pt', x: 125, y: 60 }, b2: { t: 'pt', x: 125, y: 140 }, e: { t: 'pt', x: 510, y: 100 }, e1: { t: 'pt', x: 150, y: 250 }, e2: { t: 'pt', x: 150, y: 160 }, q: { t: 'out', x: 550, y: 100 }, s: { t: 'out', x: 550, y: 230 } },
    wires: [['a', 'a1'], ['a1', 'g.0'], ['a1', 'a2'], ['a2', 'k.0'], ['a2', 'x.0', { via: [[100, 210]] }], ['b', 'b1'], ['b1', 'g.1'], ['b1', 'b2'], ['b2', 'k.1'], ['b2', 'x.1', { via: [[125, 230]] }], ['g', 'o.0', { mid: 290 }], ['k', 'o.1', { mid: 290 }], ['o', 'F.T'], ['clk', 'F.C', { via: [[385, 310], [385, 120]] }], ['F.Q', 'e'], ['e', 'q'], ['e', 'e1', { via: [[510, 280], [150, 280]] }], ['e1', 'x.2'], ['e1', 'e2'], ['e2', 'k.2'], ['e2', 'g.2', { via: [[150, 80]] }], ['x', 's']] }));
}

/* ==================== 15. FSM transformations ==================== */
/* splitting of states into groups: list of partitions (label per state); the first subgroup keeps its label */
const partitions = (nx, out) => { const norm = k => { const m = [...new Set(k)]; return k.map(q => m.indexOf(q)) }; let g = norm(out.map(o => o.join())); const H = [g];
  for (;;) { const seen = {}; let n = new Set(g).size; const h = g.map((q, s) => { const m = seen[q] ??= new Map(), k = nx[s].map(t => g[t]).join(); if (!m.has(k)) m.set(k, m.size ? n++ : q); return m.get(k) }); if (new Set(h).size === new Set(g).size) return H; H.push(g = h) } };
/* state diagram of any small automaton: A = {names, nx, out (by state, or by state and input), me, pos, w}, hot = states to highlight */
const autFig = (h, A, hot = []) => { h.classList.add('scroll'); S.fsm(h, { w: A.w, h: 260, init: A.names[0], states: Object.fromEntries(A.pos.map(([x, y], s) => [A.names[s], { x, y, hot: hot.includes(s), ...(A.me ? {} : { out: String(A.out[s]) }) }])),
  edges: A.nx.flatMap((r, s) => r.map((q, x) => [A.names[s], A.names[q], A.me ? `${x}/${A.out[s][x]}` : String(x), q === s ? { loop: 'top' } : s === 3 && x ? { bend: -.2 } : {}])), alt: `Stavový diagram, ${A.me ? 'Mealyho' : 'Mooreův'} automat` }) };

/* ---------- equivalence of states ---------- */
{ const P = parts('#upEk', 4), EX = { det: { nx: [[1, 2], [3, 4], [5, 6], [3, 4], [5, 6], [3, 4], [5, 6]], out: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 1], [0, 0]] }, gen: { nx: [[1, 4], [2, 1], [1, 1], [5, 3], [6, 4], [5, 1], [0, 3]], out: [[0, 1], [1, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 0]] } };
  if (P) { P[2].className = 'up-msg src'; P[2].setAttribute('aria-live', 'polite'); P[3].className = 'kl-tabs'; const [tab, fig] = [0, 1].map(() => P[3].appendChild(document.createElement('div'))); tab.className = 'scroll'; fig.className = 'au-side'; let v, H;
    const N = s => 'ABCDEFG'[s], gl = g => 'abcdefg'[g], chip = (t, g) => `<span class="up-g" style="background:color-mix(in srgb,var(--c${g + 1}) 26%,transparent)">${t}</span>`;
    const draw = i => { const A = EX[v.a], G = H[Math.max(0, Math.min(i - 1, H.length - 1))], ng = new Set(G).size, all = [...A.nx.keys()], mem = g => all.filter(s => G[s] === g), grp = [...Array(ng).keys()]; fig.replaceChildren(); fig.classList.remove('scroll');
      const head = '<thead><tr><th>stav</th><th class="sep">x = 0</th><th>x = 1</th></tr></thead>';
      if (i > H.length) { grp.sort((a, b) => mem(a)[0] - mem(b)[0]); const nm = g => v.a === 'det' ? 'S' + SUB[grp.indexOf(g)] : N(grp.indexOf(g)) + '′', r = g => mem(g)[0];
        tab.innerHTML = `<table class="truth"><thead><tr><th>původní</th><th>nový</th><th class="sep">x = 0</th><th>x = 1</th></tr></thead><tbody>${grp.map(g => `<tr><td>${mem(g).map(N).join(', ')}</td><td>${chip(nm(g), g)}</td>${[0, 1].map(x => `<td class="${x ? '' : 'sep'}">${nm(G[A.nx[r(g)][x]])}/${A.out[r(g)][x]}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
        if (v.a === 'det') fsaFig(fig, 'mealy');
        P[2].textContent = `Každá skupina se stala jedním stavem. Do nové tabulky stačí opsat kterýkoli řádek ze skupiny a jména nahradit novými. Ze 7 stavů zbylo ${ng}.`; return }
      if (!i) { tab.innerHTML = `<table class="truth">${head}<tbody>${all.map(s => `<tr><td>${N(s)}</td>${[0, 1].map(x => `<td class="${x ? '' : 'sep'}">${N(A.nx[s][x])}/${A.out[s][x]}</td>`).join('')}</tr>`).join('')}</tbody></table>`; P[2].textContent = 'Výchozí tabulka, 7 stavů. V poli je příští stav / výstup.'; return }
      const bad = (s, x) => G[A.nx[s][x]] !== G[A.nx[mem(G[s])[0]][x]], off = all.filter(s => bad(s, 0) || bad(s, 1));
      tab.innerHTML = `<table class="truth">${head}<tbody>${grp.flatMap(g => mem(g).map((s, j) => `<tr${j ? '' : ' class="top"'}><td>${chip(`${N(s)}<sub>${gl(g)}</sub>`, g)}</td>${[0, 1].map(x => { const q = A.nx[s][x]; return `<td class="${x ? '' : 'sep'}${bad(s, x) ? ' hi' : ''}">${chip(`${N(q)}<sub>${gl(G[q])}</sub>`, G[q])}/${A.out[s][x]}</td>` }).join('')}</tr>`)).join('')}</tbody></table>`;
      const list = grp.map(g => `${gl(g)} = {${mem(g).map(N).join(', ')}}`).join(', ');
      P[2].textContent = `Krok ${i}: ${i === 1 ? 'skupiny podle výstupů' : 'nové skupiny'} ${list}. ` + (off.length ? `Orámovaná pole míří do jiné skupiny než první řádek jejich skupiny. Oddělí se: ${off.map(N).join(', ')}.` : 'V každé skupině míří všechny řádky do stejných skupin. Dál se nic nedělí, hotovo.') };
    const go = stepper(P[1], () => H.length + 1, draw);
    v = S.ui.controls(P[0], [{ id: 'a', label: 'Automat', value: 'det', options: [['det', 'detektor 101, 7 stavů'], ['gen', 'obecný, víc kroků']] }], q => { v = q; H = partitions(EX[v.a].nx, EX[v.a].out); go(0) }); H = partitions(EX[v.a].nx, EX[v.a].out); go(0);
  }
}

/* ---------- Moore <-> Mealy ---------- */
{ const P = parts('#upPre', 4);
  if (P) { P[2].className = 'up-msg src'; P[2].setAttribute('aria-live', 'polite'); P[3].className = 'kl-tabs'; const [tab, fig] = [0, 1].map(() => P[3].appendChild(document.createElement('div'))); tab.className = 'scroll'; fig.className = 'au-side'; let v;
    const nm = [0, 1, 2, 3].map(s => 'S' + SUB[s]), mo = { names: nm, nx: FSA.moore.nx, out: [0, 0, 0, 1], pos: FSA.moore.pos, w: 470 }, me = { names: nm, nx: FSA.mealy.nx, out: [[0, 0], [0, 0], [0, 1]], me: 1, pos: FSA.mealy.pos, w: 370 };
    const me4 = { ...mo, me: 1, out: mo.nx.map(r => r.map(q => mo.out[q])) }, sp = { ...mo, names: ['S₀/0', 'S₁/0', 'S₂/0', 'S₁/1'] };
    const T = (H, R, hi = []) => tab.innerHTML = `<table class="truth"><thead><tr>${H.map((h, j) => `<th${j === 1 || h === 'y' ? ' class="sep"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${R.map((r, i) => `<tr>${r.map((c, j) => `<td class="${j === 1 || H[j] === 'y' ? 'sep' : ''}${hi.some(([a, b]) => a === i && b === j) ? ' hi' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const X = ['stav', 'x = 0', 'x = 1'], rows = (A, slash) => A.nx.map((r, s) => [A.names[s], ...r.map((q, x) => A.names[q] + (slash ? '/' + A.out[s][x] : ''))]), withY = (A, R) => R.map((r, s) => [...r, A.out[s]]);
    const ST = { a: [
      [() => { T([...X, 'y'], withY(mo, rows(mo))); autFig(fig, mo) }, 'Mooreův automat: výstup je u stavu, v tabulce má vlastní sloupec.'],
      [() => { T([...X, 'y'], withY(mo, rows(me4, 1)), [[2, 2], [3, 3]]); autFig(fig, mo, [3]) }, 'Ke každému příštímu stavu připiš jeho výstup ze sloupce y. Jedničku má jen S₃, a vede do něj jediná šipka: z S₂ při x = 1.'],
      [() => { T(X, rows(me4, 1), [[1, 0], [1, 1], [1, 2], [3, 0], [3, 1], [3, 2]]); autFig(fig, me4, [1, 3]) }, 'Sloupec y zmizí, výstup je teď na šipkách. Řádky S₁ a S₃ jsou stejné, tedy prostě ekvivalentní.'],
      [() => { T(X, rows(me, 1), [[2, 2]]); autFig(fig, me) }, 'S₃ se sloučil s S₁, odkaz na S₃ se přepsal na S₁. Vyšel Mealyho automat se třemi stavy.']],
      b: [
      [() => { T(X, rows(me, 1)); autFig(fig, me) }, 'Mealyho automat: výstup je na šipkách.'],
      [() => { T(['stav', 'přichází z', 's výstupem'], [['S₀', 'S₀, S₂', '0'], ['S₁', 'S₀, S₁, S₂', '0, 0, 1'], ['S₂', 'S₁', '0']], [[1, 2]]); autFig(fig, me, [1]) }, 'U každého stavu vypiš výstupy šipek, které do něj vedou. Do S₁ přichází 0 i 1, jeden Mooreův stav na to nestačí.'],
      [() => { T([...X, 'y'], withY(sp, rows(sp)), [[1, 0], [3, 0]]); autFig(fig, sp, [1, 3]) }, 'S₁ se rozštěpil na S₁/0 a S₁/1. Obě kopie mají stejný řádek přechodů. Šipka z S₂ při x = 1 měla výstup 1, míří tedy do S₁/1.'],
      [() => { T([...X, 'y'], withY(mo, rows(mo))); autFig(fig, mo) }, 'Zbývá stavy přejmenovat, S₁/1 je S₃. Vyšel Mooreův automat se čtyřmi stavy.']] };
    const go = stepper(P[1], () => 3, i => { const [f, t] = ST[v.d][i]; f(); P[2].textContent = t });
    v = S.ui.controls(P[0], [{ id: 'd', label: 'Směr', value: 'a', options: [['a', 'Moore → Mealy'], ['b', 'Mealy → Moore']] }], q => { v = q; go(0) }); go(0);
  }
}

/* ---------- state encoding of the Moore detector ---------- */
{ const P = parts('#upKod', 3);
  if (P) { P[1].className = 'out'; P[1].setAttribute('aria-live', 'polite'); P[2].className = 'kl-tabs'; const [tab, eq] = [0, 1].map(() => P[2].appendChild(document.createElement('div'))), note = srcLine('#upKod'); eq.className = 'au-side up-eq';
    const K = { bin: [2, [0, 1, 2, 3], 'Bit q₀ jen opisuje poslední symbol, proto je D₀ tak jednoduché.'], gray: [2, [0, 1, 3, 2], 'Stejně bitů jako binární kód, ale výrazy vyšly nejdelší. Přechody detektoru nejdou jen mezi sousedy.'], hot: [4, [1, 2, 4, 8], 'Výrazy využívají toho, že svítí vždy právě jeden bit. Výstup je přímo q₃.'], two: [4, [3, 5, 6, 9], 'Čtyři bity by stačily až na šest stavů, pro čtyři se to tedy nevyplatí.'], out: [3, [0, 1, 2, 4], 'Nejvyšší bit je přímo výstup y. Zbylé dva rozlišují stavy, které mají y = 0.'] };
    const draw = v => { const [n, code, txt] = K[v.k], N = n + 1, A = FSA.moore, w = 1 << n;
      const F = [...[...Array(n).keys()].reverse().map(b => [`D_${b}`, (s, x) => code[A.nx[s][x]] >> b & 1]), ['y', s => A.out(s)]].map(([t, f]) => { const on = [], dc = []; for (let m = 0; m < 2 * w; m++) { const s = code.indexOf(m >> 1); s < 0 ? dc.push(m) : f(s, m & 1) && on.push(m) } return [t, coversOf(on, primesOf(on, dc, N), N)[0]] });
      const lit = F.reduce((a, [, c]) => a + c.reduce((p, q) => p + N - pc(q.d), 0), 0);
      tab.innerHTML = `<table class="truth"><thead><tr><th>stav</th><th class="sep">${n === 2 ? 'q₁q₀' : `q${SUB[n - 1]}…q₀`}</th><th class="sep">y</th></tr></thead><tbody>${code.map((c, s) => `<tr><td>S${SUB[s]}</td><td class="sep">${bstr(c, n)}</td><td class="sep">${A.out(s)}</td></tr>`).join('')}</tbody></table>`;
      P[1].innerHTML = `klopné obvody ${S.nv(n, 0, { w: 2 })} · nepracovní stavy ${S.nv(w - 4, 0, { w: 2 })} · proměnné ve výrazech celkem ${S.nv(lit, 0, { w: 2 })}`;
      eq.innerHTML = F.map(([t, c]) => `\\[ ${t}=${formTex(c, N).replace(/x_(\d)/g, (_, d) => +d ? `q_${d - 1}` : 'x')} \\]`).join(''); S.typeset(eq); note.textContent = txt };
    draw(S.ui.controls(P[0], [{ id: 'k', label: 'Kód', value: 'bin', options: [['bin', 'binární'], ['gray', 'Grayův'], ['hot', '1 z N'], ['two', '2 z N'], ['out', 'podle výstupu']] }], draw));
  }
}

/* ---------- registered output ---------- */
{ const h = $('#upSch'), box = (x, title, l, r) => ({ t: 'box', x, y: 60, w: 100, title, l, r });
  if (h) S.logic(h, { w: 890, h: 200, style: 'iec', alt: 'Mealyho automat s registrem na výstupu', nodes: { X: { t: 'in', x: 50, y: 88 }, p: { t: 'pt', x: 75, y: 88 }, L1: box(135, 'příští stav', ['X', 'Q'], ['E']), M: box(335, 'registr stavu', ['E', '>clk'], ['Q']), e: { t: 'pt', x: 465, y: 88 }, L2: box(530, 'výstup', ['X', 'Q'], ['Y']), R: box(710, 'registr výstupu', ['Y', '>clk'], ['Y′']), Y: { t: 'out', x: 845, y: 88, label: 'Y′' }, clk: { t: 'in', x: 275, y: 155 }, c: { t: 'pt', x: 300, y: 155 } },
    wires: [['X', 'p'], ['p', 'L1.X'], ['p', 'L2.X', { hot: true, via: [[75, 28], [500, 28], [500, 88]] }], ['L1.E', 'M.E'], ['M.Q', 'e'], ['e', 'L1.Q', { via: [[465, 185], [100, 185], [100, 108]] }], ['e', 'L2.Q', { mid: 485 }], ['L2.Y', 'R.Y'], ['R.Y′', 'Y'], ['clk', 'c'], ['c', 'M.clk', { via: [[300, 108]] }], ['c', 'R.clk', { via: [[680, 155], [680, 108]] }]] });
  const P = parts('#upPip', 2);
  if (P) { P[1].className = 'scroll'; const note = srcLine('#upPip'), n = 48, C = ckW(n, 8), E = edgesOf(C), W = [1, 0, 1, 0, 0, 1, 1];
    const draw = v => { const X = C.map((_, i) => W[i + 2 >> 3]); if (v.g) { X[16] = X[17] = 0; X[31] = X[32] = X[33] = 1 }
      const run = t => { let q = 0; return C.map((_, i) => { const s = q; if (E.includes(i)) q = FSA[t].nx[q][X[i - 1]]; return s }) }, a = run('moore'), b = run('mealy');
      /* code 01 → 10 passes through 11 = S3 for one cell */
      const yo = a.map((s, i) => +(s === 3 || s === 2 && a[i - 1] === 1)), ye = b.map((s, i) => FSA.mealy.out(s, X[i])), sig = (name, d, c) => ({ name, d: d.join(''), c });
      S.wave(P[1], { cell: 13, labelW: 130, marks: E.map(at => ({ at, c: 1 })), alt: 'Výstupy Mooreova a Mealyho automatu bez registru a s registrem', signals: [sig('clk', C, 1), sig('x', X, 2), sig('Moore', yo, 3), sig('Moore + registr', seqW(yo, C), 3), sig('Mealy', ye, 4), sig('Mealy + registr', seqW(ye, C), 4)] });
      note.textContent = v.g ? 'Zakolísání vstupu mezi hranami se dostalo jen na Mealyho výstup bez registru. Oba registry vzorkují až na hraně, takže ho neviděly.' : 'Krátký impuls na Mooreově výstupu je hazard při přechodu z S₁ do S₂. Mealy s registrem dává stejný průběh jako Moore, jen bez něj. Moore s registrem je o takt později.' };
    draw(S.ui.controls(P[0], [chk('g', 'x se mění i mezi hranami')], draw));
  }
}

/* ---------- BCD counter: priority of the control inputs ---------- */
{ const P = parts('#upCit', 3);
  if (P) { P[1].className = 'scroll'; P[2].className = 'out'; P[2].setAttribute('aria-live', 'polite');
    const draw = v => { const up = v.q < 9 ? v.q + 1 : 0, dn = v.q > 0 ? v.q - 1 : 9, R = [['srst = 1', 'nulování', 0], ['load = 1', 'načtení d', v.d], ['ce = 0', 'drž stav', v.q], ['dir = 1', 'nahoru', up], ['jinak', 'dolů', dn]], k = v.srst ? 0 : v.load ? 1 : !v.ce ? 2 : v.dir ? 3 : 4;
      P[1].innerHTML = `<table class="truth"><thead><tr><th>priorita</th><th>podmínka</th><th class="sep">co se stane</th><th>příští q</th></tr></thead><tbody>${R.map((r, i) => `<tr${i === k ? ' class="hi"' : ''}><td>${i + 1}</td><td>${r[0]}</td><td class="sep">${r[1]}</td><td>${S.nv(r[2], 0, { w: 2 })}</td></tr>`).join('')}</tbody></table>`;
      P[2].innerHTML = `q teď ${S.nv(v.q, 0, { w: 2 })} · po příští hraně ${S.nv(R[k][2], 0, { w: 2 })}` };
    draw(S.ui.controls(P[0], [chk('srst', 'srst'), chk('load', 'load'), chk('ce', 'ce', true), chk('dir', 'dir', true), { id: 'q', label: 'Současný stav q', min: 0, max: 9, step: 1, value: 9 }, { id: 'd', label: 'Vstup d', min: 0, max: 9, step: 1, value: 4 }], draw));
  }
}

/* ---------- project: block diagram ---------- */
{ const h = $('#pjMap'), U = 'ˍ';
  if (h) S.logic(h, { w: 1000, h: 270, alt: 'Blokové schéma parkoviště: čidla, automat směru, počet aut, komparátor, odčítačka a závora', nodes: {
    sa: { t: 'in', x: 70, y: 60, label: `sens${U}a` }, sb: { t: 'in', x: 70, y: 160, label: `sens${U}b` },
    A: { t: 'box', x: 120, y: 32, w: 90, title: 'Sensor', l: ['raw'], r: ['clean'] }, B: { t: 'box', x: 120, y: 132, w: 90, title: 'Sensor', l: ['raw'], r: ['clean'] },
    D: { t: 'box', x: 280, y: 32, w: 110, title: 'Direction', l: ['a', 'b'], r: ['enter', 'leave', 'leaving'] },
    N: { t: 'box', x: 460, y: 32, w: 90, title: 'Počet', l: ['+1', '−1'], r: ['n'] }, p: { t: 'pt', x: 590, y: 60 },
    K: { t: 'box', x: 630, y: 32, w: 70, title: '= 12', l: ['n'], r: ['p'] }, F: { t: 'box', x: 630, y: 207, w: 70, title: '12 − n', l: ['n'], r: ['m'] }, q: { t: 'pt', x: 730, y: 60 },
    a: { t: 'in', x: 780, y: 158, label: 'a' }, b: { t: 'in', x: 780, y: 178, label: 'b' }, l: { t: 'in', x: 780, y: 138, label: 'leaving' },
    Z: { t: 'box', x: 820, y: 90, w: 80, title: 'Závora', l: ['p', 'leaving', 'a', 'b'], r: ['z'] },
    full: { t: 'out', x: 940, y: 60 }, gate: { t: 'out', x: 940, y: 118 }, free: { t: 'out', x: 940, y: 235 }, lv: { t: 'out', x: 430, y: 170, label: 'leaving' } },
    wires: [['sa', 'A.raw'], ['sb', 'B.raw'], ['A.clean', 'D.a'], ['B.clean', 'D.b'], ['D.enter', 'N.+1'], ['D.leave', 'N.−1'], ['D.leaving', 'lv'], ['N.n', 'p'], ['p', 'K.n'], ['p', 'F.n', { via: [[590, 235]] }], ['K.p', 'q'], ['q', 'full'], ['q', 'Z.p', { via: [[730, 118]] }], ['l', 'Z.leaving'], ['a', 'Z.a'], ['b', 'Z.b'], ['Z.z', 'gate'], ['F.m', 'free']] });
}

/* ---------- project: direction automaton driven by the two sensors ---------- */
{ const P = parts('#pjSim', 5);
  if (P) { P[1].className = P[2].className = 'scroll'; P[4].className = 'pr-msg src'; P[4].setAttribute('aria-live', 'polite'); let v;
    const NX = { Idle: { 10: 'In1', '01': 'Out1' }, In1: { 10: 'In1', 11: 'In2' }, In2: { 11: 'In2', '01': 'In3', 10: 'In1' }, In3: { '01': 'In3', 11: 'In2' }, Out1: { '01': 'Out1', 11: 'Out2' }, Out2: { 11: 'Out2', 10: 'Out3', '01': 'Out1' }, Out3: { 10: 'Out3', 11: 'Out2' } };
    const E = [['Idle', 'In1', '10'], ['In1', 'In2', '11'], ['In2', 'In1', '10'], ['In2', 'In3', '01'], ['In3', 'In2', '11'], ['In1', 'Idle', '00', { bend: .06 }], ['In3', 'Idle', '00/+1'], ['Idle', 'Out1', '01'], ['Out1', 'Out2', '11'], ['Out2', 'Out1', '01'], ['Out2', 'Out3', '10'], ['Out3', 'Out2', '11'], ['Out1', 'Idle', '00', { bend: .06 }], ['Out3', 'Idle', '00/−1']];
    const SC = { vjezd: ['00', '10', '11', '01', '00'], couvnuti: ['00', '10', '11', '10', '00'], vyjezd: ['00', '01', '11', '10', '00'] };
    const lane = (ab, side) => { const x = ab === '10' ? 105 : ab === '11' ? 170 : ab === '01' ? 235 : side ? 350 : 5;
      return `<svg class="dg pj-lane" viewBox="0 0 460 130" width="460" role="img" aria-label="Auto nad čidly a = ${ab[0]}, b = ${ab[1]}"><rect x="0" y="22" width="460" height="58" style="fill:color-mix(in srgb,var(--mut) 12%,var(--bg))"/>${[['a', 180], ['b', 270]].map(([n, q], i) => `<rect x="${q - 7}" y="22" width="14" height="58" style="fill:${+ab[i] ? 'var(--acc)' : 'var(--line)'}"/><text x="${q}" y="100" text-anchor="middle">${n} = ${ab[i]}</text>`).join('')}<rect x="${x}" y="34" width="105" height="34" rx="9" style="fill:color-mix(in srgb,var(--c2) 45%,var(--bg));stroke:var(--ink)" stroke-width="1.4"/><text x="40" y="122" text-anchor="middle">venku</text><text x="420" y="122" text-anchor="middle">uvnitř</text></svg>` };
    const draw = i => { const full = v.s === 'plno', w = SC[full ? 'vyjezd' : v.s]; let s = 'Idle', from = null, n = full ? 12 : 5, d = 0;
      for (let k = 1; k <= i; k++) { from = s; d = w[k] === '00' ? (s === 'In3' ? 1 : s === 'Out3' ? -1 : 0) : 0; n += d; s = NX[s][w[k]] || 'Idle' }
      const ab = w[i], a = ab[0] === '1', b = ab[1] === '1', pl = n === 12, lv = s.startsWith('Out'), z1 = a && !pl || b, z2 = z1 || lv, start = w[1] === '01', gone = i === w.length - 1;
      P[1].innerHTML = lane(ab, v.s === 'couvnuti' ? 0 : gone ? !start : start);
      S.fsm(P[2], { w: 640, h: 470, r: 30, init: 'Idle', states: { Idle: { x: 320, y: 235 }, In1: { x: 110, y: 60 }, In2: { x: 320, y: 60 }, In3: { x: 530, y: 60 }, Out1: { x: 530, y: 410 }, Out2: { x: 320, y: 410 }, Out3: { x: 110, y: 410 } }, edges: E, hot: s, hotEdge: from ? E.findIndex(e => e[0] === from && e[1] === s) : -1, alt: 'Stavový diagram směru průjezdu' });
      P[3].innerHTML = `<div class="out">Stav ${nvs(s)}, obsazeno ${S.nv(n, 0, { w: 2 })}, volno ${S.nv(12 - n, 0, { w: 2 })}. Závora podle a·p̄ + b: ${nvb(z1)}, i se signálem <i>vyjíždí</i>: ${nvb(z2)}</div>`;
      P[4].textContent = i === 0 ? 'Před závorou ani za ní nikdo není.' : d ? (d > 0 ? 'Auto prošlo celou řadu 10, 11, 01, 00. Teprve teď se počet zvětší.' : 'Auto prošlo celou řadu 01, 11, 10, 00. Počet se zmenší.') : gone ? 'Auto vycouvalo. Řada nebyla celá, počet se nezměnil.' : z1 !== z2 ? 'Tady jednoduché pravidlo selže: čidla vypadají jako auto, které chce dovnitř na plné parkoviště. Závoru drží nahoře jen to, že si automat pamatuje výjezd.' : ab === '11' ? 'Auto zakrývá obě čidla. Vstupy jsou stejné při vjezdu i výjezdu, směr drží stav.' : 'Automat se posunul o jeden krok v řadě.' };
    const go = stepper(P[4].parentNode.insertBefore(document.createElement('div'), P[1]), () => 4, i => draw(i));
    v = S.ui.controls(P[0], [{ id: 's', label: 'Situace', value: 'vjezd', options: [['vjezd', 'vjezd'], ['couvnuti', 'couvnutí při vjezdu'], ['vyjezd', 'výjezd'], ['plno', 'výjezd z plného']] }], q => { v = q; go(0) }); go(0);
  }
}
}
