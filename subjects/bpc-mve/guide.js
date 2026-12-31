/* BPC-MVE – data for the shared parts of the guide (engine/guide.js) and the subject's widgets.
   Chapters are added one at a time. */
Studovna.guide = {
  required: [
    ['1. Chyby a nejistoty měření', [
      ['Rozdělit chyby na soustavné, náhodné a hrubé a říct, co se s nimi dělá', 'chyby-druhy'],
      ['Spočítat absolutní a relativní chybu a korekci', 'chyby-absolutni'],
      ['Určit chybu analogového přístroje z třídy přesnosti', 'chyby-analog'],
      ['Určit chybu číslicového přístroje ze specifikace', 'chyby-cislicovy'],
      ['Vysvětlit chybu metody a opravit o ni výsledek', 'chyba-metody-zapojeni'],
      ['Spočítat nejistotu typu A z opakovaných měření', 'nejistoty-a'],
      ['Spočítat nejistotu typu B z údajů o přístroji', 'nejistoty-b'],
      ['Určit kombinovanou a rozšířenou nejistotu a zapsat výsledek', 'nejistoty-c'],
      ['Spočítat nejistotu nepřímého měření pomocí koeficientů citlivosti', 'nejistoty-neprime']
    ]],
    ['2. A/D převodníky', [
      ['Popsat vzorkování, kvantování a kódování', 'ad-prevod-kroky'],
      ['Rozdělit převodníky podle rychlosti a rozlišení a vybrat typ pro dané použití', 'ad-prevod-typy'],
      ['Vysvětlit paralelní převodník', 'ad-prevod-flash'],
      ['Vysvětlit postupnou aproximaci', 'ad-prevod-sar'],
      ['Vysvětlit dvojí integraci a proč potlačuje rušení', 'ad-prevod-dvoji'],
      ['Vysvětlit převodník sigma-delta', 'ad-prevod-sigma'],
      ['Vyložit parametry převodníku: rozlišení, SNR, SINAD, ENOB', 'ad-prevod-parametry'],
      ['Popsat chyby převodní charakteristiky', 'ad-prevod-chyby']
    ]],
    ['3. Měření napětí a proudu', [
      ['Zapojit voltmetr a vysvětlit vliv jeho vnitřního odporu', 'napeti-voltmetr'],
      ['Změnit rozsah voltmetru předřadným odporem', 'napeti-rozsah'],
      ['Popsat měřicí transformátor napětí', 'napeti-mtn'],
      ['Vysvětlit měření střídavého napětí a True RMS', 'napeti-ac'],
      ['Vybrat způsob měření proudu podle velikosti a druhu', 'proud-prehled'],
      ['Změnit rozsah ampérmetru bočníkem', 'proud-bocnik'],
      ['Popsat měřicí transformátor proudu a jeho zakázaný stav', 'proud-mtp'],
      ['Změřit proud kleštěmi bez rozpojení obvodu', 'proud-kleste'],
      ['Rozlišit sériové a souhlasné rušení a vyjádřit jeho potlačení', 'napeti-ruseni'],
      ['Zvolit integrační dobu podle kmitočtu rušení', 'napeti-integrace']
    ]],
    ['4. Měření výkonu', [
      ['Definovat činný, jalový a zdánlivý výkon a účiník', 'vykon-stridavy'],
      ['Vysvětlit princip wattmetru a rozdíl mezi průchozím a pohlcovacím', 'vykon-wattmetr'],
      ['Zapojit wattmetr a opravit údaj o spotřebu přístrojů', 'vykon-zapojeni'],
      ['Změřit jalový výkon v jednofázové síti', 'vykon-jalovy'],
      ['Určit výkon třemi voltmetry nebo třemi ampérmetry', 'vykon-tri'],
      ['Použít Blondelův teorém', 'trifazovy-vykon-blondel'],
      ['Změřit výkon souměrné zátěže jedním wattmetrem', 'trifazovy-vykon-jeden'],
      ['Změřit výkon nesouměrné zátěže třemi wattmetry', 'trifazovy-vykon-tri'],
      ['Vysvětlit Aronovo zapojení', 'trifazovy-vykon-aron'],
      ['Změřit jalový výkon v trojfázové síti', 'trifazovy-vykon-jalovy']
    ]],
    ['5. Číslicové osciloskopy', [
      ['Nakreslit blokové schéma a popsat cestu signálu', 'osciloskop-schema'],
      ['Vysvětlit šířku pásma a její volbu', 'osciloskop-pasmo'],
      ['Dát do souvislosti vzorkovací kmitočet, paměť a délku záznamu', 'osciloskop-vzorkovani'],
      ['Porovnat vzorkování v reálném a ekvivalentním čase', 'osciloskop-typy-vzorkovani'],
      ['Popsat režimy sběru dat', 'osciloskop-sber'],
      ['Popsat způsoby spouštění', 'osciloskop-spousteni'],
      ['Rozlišit DSO, DPO a MSO', 'osciloskop-druhy'],
      ['Vysvětlit napěťovou sondu a její kompenzaci', 'sonda-kompenzace'],
      ['Vybrat vhodný typ sondy', 'sonda-typy']
    ]],
    ['6. Kmitočet, časový interval a fáze', [
      ['Nakreslit blokové schéma univerzálního čítače', 'kmitocet-schema'],
      ['Změřit čítačem kmitočet', 'kmitocet-citani'],
      ['Změřit čítačem periodu', 'kmitocet-perioda'],
      ['Změřit čítačem časový interval', 'kmitocet-interval'],
      ['Vysvětlit chyby čítače a volbu mezi kmitočtem a periodou', 'kmitocet-kvantovani'],
      ['Uvést další metody měření kmitočtu', 'kmitocet-metody'],
      ['Určit fázový posuv osciloskopem z časového posunu', 'faze-cas'],
      ['Určit fázový posuv z Lissajousova obrazce', 'faze-lissajous'],
      ['Změřit fázový posuv čítačem', 'faze-citac']
    ]],
    ['7. Odpor, indukčnost, kapacita a impedance', [
      ['Porovnat metody měření odporu', 'odpor-prehled'],
      ['Změřit odpor Ohmovou metodou', 'odpor-ohmova'],
      ['Změřit odpor srovnávací metodou', 'odpor-srovnavaci'],
      ['Vysvětlit čtyřvodičové připojení', 'odpor-ctyrvodic'],
      ['Odvodit rovnováhu Wheatstoneova můstku', 'odpor-wheatstone'],
      ['Vysvětlit, proč se malé odpory měří Thomsonovým můstkem', 'odpor-thomson'],
      ['Popsat ztráty součástky náhradním schématem', 'impedance-schemata'],
      ['Vysvětlit dvě podmínky rovnováhy střídavého můstku', 'impedance-mustky'],
      ['Určit L nebo C rezonanční metodou', 'impedance-rezonance'],
      ['Popsat LCR metr', 'impedance-lcr'],
      ['Změřit vzájemnou indukčnost', 'vzajemna-indukcnost-diferencni']
    ]],
    ['8. Magnetická měření', [
      ['Vysvětlit veličiny H a B a jejich vztah', 'magneticka-pole'],
      ['Porovnat převodníky podle rozsahu a kmitočtu', 'magneticka-prevodniky'],
      ['Vysvětlit měřicí cívku a určit z jejího napětí indukci', 'magneticka-civka'],
      ['Vysvětlit Hallovu sondu', 'magneticka-hall'],
      ['Popsat hysterezní smyčku, remanenci a koercitivní sílu', 'magneticka-hystereze'],
      ['Zobrazit hysterezní smyčku osciloskopem', 'magneticka-smycka'],
      ['Rozlišit uzavřený a otevřený vzorek', 'magneticka-vzorky'],
      ['Změřit ztráty ve feromagnetiku', 'magneticka-ztraty']
    ]]
  ],
  exam: [
    ['Chyby a volba přístroje', [
      ['Z údaje a specifikace číslicového nebo analogového přístroje spočítej absolutní a relativní chybu', 'chyby-cislicovy'],
      ['Porovnej několik rozsahů nebo přístrojů a vyber nejvhodnější pro danou hodnotu', 'chyby-rozsah'],
      ['Z kalibračních údajů spočítej chyby a korekce a nakresli korekční křivku', 'chyby-korekce'],
      ['Z největší chyby na stupnici urči třídu přesnosti analogového přístroje', 'chyby-analog'],
      ['Spočítej chybu metody pro obě zapojení voltmetru a ampérmetru, uveď i znaménko a zapojení vyber', 'chyba-metody-volba']
    ]],
    ['Nejistoty', [
      ['Z opakovaného měření urči průměr, nejistoty typu A a B, kombinovanou a rozšířenou nejistotu a výsledek zapiš', 'nejistoty-priklad'],
      ['Rozhodni, kdy se nejistota typu A násobí koeficientem pro malý počet měření', 'nejistoty-a'],
      ['Spočítej nejistotu výkonu nebo odporu z údajů dvou přístrojů pomocí koeficientů citlivosti', 'nejistoty-neprime'],
      ['Posuď, jestli jsou dva výsledky měření kompatibilní', 'nejistoty-kompatibilita']
    ]],
    ['A/D převodníky a voltmetry', [
      ['Nakresli a vysvětli převodník: paralelní, s postupnou aproximací, s dvojí integrací nebo sigma-delta. Uveď vlastnosti a použití', 'ad-prevod-typy'],
      ['Spočítej kvantizační krok a největší kvantizační chybu', 'ad-prevod-kvantovani'],
      ['Vysvětli vzorkovací teorém a co se stane při jeho porušení', 'ad-prevod-vzorkovani'],
      ['Porovnej, co ukáže pro nesinusový průběh True RMS voltmetr a levný multimetr', 'napeti-ac'],
      ['Spočítej činitel potlačení sériového rušení z kolísání údaje', 'napeti-ruseni'],
      ['Zdůvodni volbu integrační doby při rušení 50 Hz', 'napeti-integrace'],
      ['Nakresli zapojení měřicího transformátoru napětí a řekni, který stav sekundáru je zakázaný', 'napeti-mtn']
    ]],
    ['Osciloskop a sonda', [
      ['Doplň chybějící blok ve schématu číslicového osciloskopu', 'osciloskop-schema'],
      ['Porovnej vzorkování v reálném a ekvivalentním čase (SRS, RRS)', 'osciloskop-typy-vzorkovani'],
      ['Popiš režimy sběru dat a ke každému najdi vhodný signál', 'osciloskop-sber'],
      ['Navrhni odpor a kapacitu sondy 1 : 10 a nakresli její zapojení', 'sonda-vypocet'],
      ['Nakresli obdélník zobrazený správně kompenzovanou, překompenzovanou a podkompenzovanou sondou', 'sonda-kompenzace']
    ]],
    ['Úrovně, spektrum a modulace', [
      ['Převeď napětí na úroveň v dBm, dBµ, dBV nebo dBmV', 'urovne-napeti'],
      ['Z úrovně v dBm vypočítej efektivní hodnotu napětí', 'urovne-zpet'],
      ['Z úrovní harmonických složek spočítej THD', 'spektrum-zkresleni'],
      ['Urči hloubku AM z průběhu nebo z lichoběžníku a nakresli spektrum', 'spektrum-am'],
      ['Poznej heterodynní analyzátor podle blokového schématu a doplň chybějící blok', 'spektrum-heterodyn'],
      ['Vysvětli, jak pracuje zkresloměr', 'spektrum-zkreslomer']
    ]],
    ['Kmitočet a fáze', [
      ['Nakresli blokové schéma čítače při měření kmitočtu a vysvětli funkci hradla', 'kmitocet-schema'],
      ['Vyjmenuj chyby čítače a rozhodni, kdy je lepší měřit periodu', 'kmitocet-kvantovani'],
      ['Urči fázový posuv z posunu dvou průběhů', 'faze-cas'],
      ['Urči fázový posuv z Lissajousova obrazce', 'faze-lissajous'],
      ['Vysvětli měření fázového posuvu čítačem', 'faze-citac']
    ]],
    ['Proud a výkon', [
      ['Vyber způsob měření velkého stejnosměrného nebo střídavého proudu', 'proud-prehled'],
      ['Nakresli zapojení měřicího transformátoru proudu a vysvětli, proč se sekundár nesmí rozpojit', 'proud-mtp'],
      ['Spočítej trojfázový výkon z údajů dvou wattmetrů včetně nejistoty a zápisu', 'trifazovy-vykon-nejistota'],
      ['Nakresli Aronovo zapojení s ampérmetry a voltmetry a vysvětli záporný údaj', 'trifazovy-vykon-aron'],
      ['Podle počtu vodičů a souměrnosti zátěže urči, kolik wattmetrů je potřeba', 'trifazovy-vykon-blondel'],
      ['Nakresli zapojení tří wattmetrů v síti s nulovým vodičem', 'trifazovy-vykon-tri'],
      ['Navrhni zapojení wattmetru pro měření jalového výkonu trojfázové zátěže', 'trifazovy-vykon-jalovy']
    ]],
    ['Odpor, impedance a indukčnost', [
      ['Vypočítej neznámý odpor z vyváženého Wheatstoneova můstku a jeho meze z tolerancí rezistorů', 'odpor-wheatstone'],
      ['Z rovnováhy střídavého můstku urči modul, fázi a charakter neznámé impedance', 'impedance-mustky'],
      ['Přepočítej ztrátový činitel a činitel jakosti na prvky náhradního schématu', 'impedance-schemata'],
      ['Doplň chybějící blok ve schématu LCR metru', 'impedance-lcr'],
      ['Vypočítej vzájemnou indukčnost ze dvou sériových zapojení cívek', 'vzajemna-indukcnost-diferencni'],
      ['Vypočítej vzájemnou indukčnost z měření naprázdno a nakrátko', 'vzajemna-indukcnost-nakratko']
    ]],
    ['Generátory', [
      ['Nakresli blokové schéma generátoru DDS a vysvětli fázový akumulátor', 'generatory-dds'],
      ['Vysvětli, jak fázový závěs (PLL) násobí kmitočet', 'generatory-pll'],
      ['Popiš analogový funkční generátor', 'generatory-funkcni'],
      ['Vysvětli, čím se arbitrary generátor liší od DDS', 'generatory-arbitrary']
    ]],
    ['Magnetická měření', [
      ['Vypočítej indukci z napětí rotující cívky, nebo naopak napětí ze známé indukce', 'magneticka-rotujici'],
      ['Vypočítej indukci střídavého pole z napětí měřicí cívky', 'magneticka-civka'],
      ['Vypočítej Hallovo napětí nebo indukci a popiš princip sondy', 'magneticka-hall'],
      ['Vyjmenuj převodníky magnetického pole a přiřaď jim rozsah a kmitočet', 'magneticka-prevodniky'],
      ['Popiš měření ztrát ve feromagnetiku wattmetrem', 'magneticka-ztraty']
    ]]
  ],
  cardTopics: { zaklady: 'Základy měření', chyby: 'Chyby měření', nejistoty: 'Nejistoty měření', chybaMetody: 'Chyba metody', adPrevod: 'A/D a D/A převod', napeti: 'Voltmetry a multimetry', osciloskop: 'Osciloskop', sonda: 'Osciloskopická sonda', urovne: 'Úrovně v dB', spektrum: 'Spektrum a zkreslení', kmitocet: 'Měření kmitočtu', faze: 'Fázový posuv', proud: 'Měření proudu', vykon: 'Výkon', trojfaz: 'Trojfázový výkon', odpor: 'Měření odporu', impedance: 'Impedance', vzajemna: 'Vzájemná indukčnost', generatory: 'Zdroje a generátory', magneticka: 'Magnetická měření' },
  /* [topic, required 0/1, question, answer] */
  cards: [
    ['zaklady', 0, "Jaký je rozdíl mezi přímým a nepřímým měřením?", "Přímé: výsledek se odečte z přístroje. Nepřímé: vypočítá se z jiných naměřených veličin."],
    ['zaklady', 0, "Které metody využívají známou hodnotu?", "Srovnávací, substituční, diferenční a nulová."],
    ['zaklady', 0, "Co má číslicový přístroj navíc proti analogovému?", "A/D převodník a logický obvod. Řetězec: měřicí převodník, A/D převodník, logický obvod, indikátor."],
    ['zaklady', 0, "Co je efektivní hodnota a jak se počítá?", "Stejnosměrné napětí se stejným tepelným účinkem: \\( U_{ef} = \\sqrt{\\frac1T\\int_0^T u^2(t)\\,\\mathrm{d}t} \\)."],
    ['zaklady', 0, "Kdy platí \\( U_{ef} = U_m/\\sqrt2 \\)?", "Jen pro sinusový průběh bez stejnosměrné složky."],
    ['chyby', 1, 'Jaký je rozdíl mezi soustavnou a náhodnou chybou?', 'Soustavná má při opakování stejnou velikost i znaménko a jde opravit korekcí. Náhodná je pokaždé jiná a zmenší ji průměr z více měření.'],
    ['chyby', 1, 'Jaký je rozdíl mezi správností a přesností?', 'Správnost: průměr je blízko pravé hodnotě (kazí ji soustavná chyba). Přesnost: údaje jsou blízko u sebe (kazí ji náhodná chyba).'],
    ['chyby', 1, 'Jak souvisí korekce s absolutní chybou?', 'Má opačné znaménko: \\( K_X = X_P - X_M = -\\Delta_X \\). Přičítá se k naměřenému údaji.'],
    ['chyby', 1, 'Co udává třída přesnosti a proč se měří v poslední třetině stupnice?', 'Největší dovolenou chybu v procentech z rozsahu. Absolutní chyba je na celé stupnici stejná, takže relativní chyba je u malých údajů velká.'],
    ['chyby', 1, 'Jak spočítáš chybu ±(% z údaje + digity)?', '\\( \\Delta_X = \\delta_M X_M/100 + d\\cdot\\text{rozlišení} \\), rozlišení = rozsah / počet kroků displeje.'],
    ['chyby', 1, 'Kolik kroků má displej 3½, 3¾ a 4½ místa?', '2 000, 4 000 a 20 000.'],
    ['chyby', 1, 'Jak se sčítají chyby u součtu a u součinu?', 'U součtu a rozdílu absolutní chyby, u součinu a podílu relativní chyby.'],
    ['chyby', 1, 'V jakých jednotkách jsou \\( \\Delta_X \\), \\( \\delta_X \\) a \\( u_A(x) \\)?', '\\( \\Delta_X \\) a všechny nejistoty mají jednotku měřené veličiny \\( X \\), \\( \\delta_X \\) je v procentech.'],
    ['chyby', 1, 'Jak se zaokrouhlí chyba výsledku?', 'Nahoru na 1 platnou číslici; začíná-li 1 nebo 2, na 2 platné číslice. Hodnota pak na stejný řád.'],
    ['chyby', 1, 'Jak se spočítá absolutní a relativní chyba?', '\\( \\Delta_X = X_M - X_P \\) v jednotkách veličiny, \\( \\delta_X = \\Delta_X/X_P\\cdot100 \\) v procentech.'],
    ['chyby', 1, 'Jak se z třídy přesnosti spočítá chyba údaje?', '\\( \\Delta_X = \\pm\\delta_{TP}\\cdot X_R/100 \\), kde \\( X_R \\) je rozsah. Relativní chyba vznikne dělením údajem.'],
    ['nejistoty', 1, "Z čeho se určí nejistota typu A a typu B?", "Typ A z rozptylu opakovaných měření, typ B z jiných údajů, hlavně z chyby přístroje."],
    ['nejistoty', 1, "Jak se z chyby běžného přístroje spočítá nejistota typu B?", "\\( u_B(x) = \\Delta_{max}/\\sqrt3 \\), předpokládá se rovnoměrné rozdělení."],
    ['nejistoty', 1, "Kdy se používá koeficient \\( k_s \\)?", "Při méně než 10 měřeních: \\( u_A(x) = k_s\\cdot s_{\\bar{x}} \\)."],
    ['nejistoty', 1, "Jak se spočítá kombinovaná a rozšířená nejistota?", "\\( u_C = \\sqrt{u_A^2 + u_B^2} \\), \\( U = k_r\\cdot u_C \\), pro 95 % je \\( k_r = 2 \\)."],
    ['nejistoty', 1, "Jak se počítá nejistota nepřímého měření?", "\\( u_C(y) = \\sqrt{\\sum A_i^2 u_C^2(x_i)} \\), kde \\( A_i = \\partial f/\\partial x_i \\) je koeficient citlivosti."],
    ['nejistoty', 1, "Kdy jsou dvě měření kompatibilní?", "Když se intervaly \\( x \\pm U(x) \\) překrývají nebo dotýkají aspoň v jednom bodě."],
    ['nejistoty', 1, 'Jak se zapíše výsledek s nejistotou?', 'Rozšířená nejistota nahoru na 2 platné číslice, hodnota na stejný počet desetinných míst, jednotka a \\( k_r \\).'],
    ['chybaMetody', 1, "Co je příčinou chyby metody při měření voltmetrem a ampérmetrem?", "Vnitřní odpory přístrojů: voltmetr odebírá proud, na ampérmetru vzniká úbytek napětí."],
    ['chybaMetody', 1, "Které zapojení je vhodné pro malé odpory?", "Voltmetr přímo u zátěže. Ampérmetr měří navíc proud voltmetru \\( U/R_V \\), ten je proti proudu zátěže malý."],
    ['chybaMetody', 1, "Které zapojení je vhodné pro velké odpory?", "Ampérmetr přímo u zátěže. Voltmetr měří navíc úbytek \\( R_A I \\), ten je proti napětí zátěže malý."],
    ['chybaMetody', 1, "Jaké znaménko má chyba metody u odporu a u výkonu?", "Odpor: záporné s voltmetrem u zátěže, kladné s ampérmetrem u zátěže. Výkon: vždy kladné."],
    ['chybaMetody', 1, "Při jakém odporu mají obě zapojení stejnou chybu?", "Přibližně \\( R_X = \\sqrt{R_A R_V} \\)."],
    ['adPrevod', 1, "Jaké jsou kroky A/D převodu?", "Vzorkování, kvantování, kódování. Před nimi je antialiasingový filtr."],
    ['adPrevod', 1, "Co říká vzorkovací teorém?", "\\( f_{vz} > 2f_{max} \\), jinak vznikne aliasing."],
    ['adPrevod', 1, "Co je kvantizační krok a jak velká je kvantizační chyba?", "\\( q = U_{ADC}/(2^N - 1) \\), chyba je v mezích \\( \\pm q/2 \\)."],
    ['adPrevod', 1, "Jaké chyby má A/D převodník?", "Chyba nuly, chyba zesílení, diferenciální nelinearita (DNL) a integrální nelinearita (INL)."],
    ['adPrevod', 1, "Jak pracuje paralelní převodník?", "Porovná napětí se všemi úrovněmi najednou, potřebuje \\( 2^N - 1 \\) komparátorů. Nejrychlejší, 6 až 8 bitů, osciloskopy."],
    ['adPrevod', 1, "Jak pracuje postupná aproximace (SAR)?", "Půlí interval: zkouší bity od nejvyššího, D/A převodník vytvoří napětí a komparátor ho porovná se vstupem. N bitů za N taktů."],
    ['adPrevod', 1, "Jak pracuje dvojí integrace?", "Pevnou dobu integruje měřené napětí, pak referenční do nuly: \\( U_X = U_{ref}\\,T_2/T_1 \\). Přesná, pomalá, potlačí 50 Hz."],
    ['adPrevod', 1, "Jak pracuje sigma-delta?", "Rychlá smyčka dává jednobitový signál, hustota jedniček odpovídá napětí. Decimační filtr odstraní šum. Až 24 bitů."],
    ['adPrevod', 1, "Jaký je rozdíl mezi SNR a SINAD?", "SNR počítá jen šum, SINAD šum i zkreslení. Ze SINAD se počítá ENOB."],
    ['adPrevod', 1, 'Jak se spočítá efektivní počet bitů?', '\\( \\mathrm{ENOB} = (\\mathrm{SINAD} - 1{,}76)/6{,}02 \\), SINAD se dosadí v decibelech.'],
    ['napeti', 1, "Jak se vypočítá předřadný odpor?", "\\( R_P = R_V(n - 1) \\), kde \\( n = U_N/U_V \\) je zvětšení rozsahu."],
    ['napeti', 1, "V jakém režimu pracuje měřicí transformátor napětí?", "Téměř naprázdno. Sekundární vinutí se nesmí zkratovat. Přenáší jen střídavé napětí."],
    ['napeti', 1, "Proč levný multimetr měří správně jen sinus?", "Měří střední hodnotu usměrněného napětí a násobí ji konstantou 1,111, která platí jen pro sinus."],
    ['napeti', 1, "Co je True RMS?", "Skutečná efektivní hodnota vypočítaná ze vzorků, platí pro každý průběh."],
    ['napeti', 1, "Jaký je rozdíl mezi sériovým a souhlasným rušením?", "Sériové se přičítá k signálu mezi vodiči. Souhlasné působí na oba vodiče stejně proti zemi."],
    ['napeti', 1, "Jak se vyjadřuje potlačení rušení?", "\\( \\mathrm{SMRR} = 20\\log(U_{SM}/\\Delta U) \\), \\( \\mathrm{CMRR} = 20\\log(U_{CM}/\\Delta U) \\), v decibelech."],
    ['napeti', 1, "Proč je integrační doba násobkem 20 ms?", "Průměr rušení 50 Hz za celý počet period je nula."],
    ['napeti', 1, "K čemu je svorka GUARD?", "Vyvádí vnitřní stínění plovoucí části přístroje, potlačuje souhlasné rušení."],
    ['osciloskop', 1, "Co je šířka pásma osciloskopu?", "Kmitočet, při kterém se sinus zobrazí se 70,7 % velikosti (pokles o 3 dB). Volí se aspoň 5× větší než nejvyšší harmonická."],
    ['osciloskop', 1, "Jak souvisí paměť a vzorkovací kmitočet?", "\\( f_{vz} = N/(t\\cdot a) \\): počet vzorků dělený délkou záznamu."],
    ['osciloskop', 1, "Které vzorkování zachytí jednorázový děj?", "Jen vzorkování v reálném čase. Ekvivalentní vyžaduje periodický signál."],
    ['osciloskop', 1, "Jaký je rozdíl mezi SRS a RRS?", "SRS bere po každém spuštění jeden vzorek s rostoucím zpožděním a neukáže děj před spuštěním. RRS bere vzorky náhodně a ukáže ho."],
    ['osciloskop', 1, "Jaké jsou režimy sběru dat?", "Standardní, detekce špiček, vysoké rozlišení, průměrování, obálka."],
    ['osciloskop', 1, "Jaké jsou způsoby spouštění?", "Normální, automatické a jednorázové."],
    ['osciloskop', 1, "Jaký je rozdíl mezi DSO, DPO a MSO?", "DSO zpracovává data postupně, DPO souběžně a ukazuje četnost jasem, MSO má navíc číslicové vstupy."],
    ['sonda', 1, "Jaká je podmínka kompenzace sondy?", "\\( R_1 C_1 = R_i(C_i + C_K) \\)."],
    ['sonda', 1, "Jaký odpor má sonda 1 : 10?", "\\( R_1 = 9R_i \\), pro vstup 1 MΩ tedy 9 MΩ."],
    ['sonda', 1, "Jak se pozná překompenzovaná a podkompenzovaná sonda?", "Na obdélníku 1 kHz: překmit znamená velkou kapacitu (překompenzovaná), zaoblená hrana malou (podkompenzovaná)."],
    ['sonda', 1, "Která proudová sonda měří stejnosměrný proud?", "Aktivní s Hallovou sondou, nebo kombinovaná. Pasivní s transformátorem proudu ne."],
    ['sonda', 1, 'Čím je dán dělicí poměr sondy na nízkých a na vysokých kmitočtech?', 'Na nízkých odpory: \\( R_i/(R_1 + R_i) \\). Na vysokých kapacitami: \\( C_1/(C_1 + C_i + C_K) \\).'],
    ['urovne', 0, "Kdy je v decibelech 10 log a kdy 20 log?", "10 log pro poměr výkonů, 20 log pro poměr napětí nebo proudů."],
    ['urovne', 0, "Kolik je +3 dB a +6 dB?", "+3 dB je dvojnásobný výkon, +6 dB dvojnásobné napětí."],
    ['urovne', 0, "Jaká je vztažná hodnota dBm, dBµ, dBV a dBmV?", "1 mW, 1 µW, 1 V a 1 mV. První dvě jsou výkonové, druhé dvě napěťové úrovně."],
    ['urovne', 0, "Jak převést dBm na napětí?", "Přes výkon: \\( U = \\sqrt{10^{L/10}\\cdot10^{-3}\\cdot R} \\)."],
    ['spektrum', 0, "Na čem závisí rozlišení FFT?", "\\( \\Delta f = f_{vz}/N \\), tedy na délce záznamu."],
    ['spektrum', 0, "Jaké bloky má heterodynní analyzátor?", "Vstupní filtr, směšovač s laditelným oscilátorem, mezifrekvenční filtr, detektor obálky, video filtr, displej."],
    ['spektrum', 0, "Čím se liší RBW a VBW?", "RBW je šířka mezifrekvenčního filtru a určuje rozlišení. VBW je šířka video filtru a jen vyhlazuje."],
    ['spektrum', 0, "Co umí FFT analyzátor navíc proti heterodynnímu?", "Měří i fázi a zachytí jednorázový děj. Má ale menší kmitočtový rozsah."],
    ['spektrum', 0, "Jak se určí hloubka AM z průběhu?", "\\( m = \\frac{U_{max}-U_{min}}{U_{max}+U_{min}}\\cdot100 \\) %."],
    ['spektrum', 0, "Jak vypadá spektrum AM?", "Nosná \\( U_n \\) na \\( f_n \\) a dvě postranní čáry \\( mU_n/2 \\) na \\( f_n \\pm f_m \\)."],
    ['spektrum', 0, "Co je THD?", "\\( \\sqrt{U_2^2+U_3^2+\\dots}/U_1 \\) v procentech. Napětí ve voltech, ne v dB."],
    ['spektrum', 0, "Jak pracuje zkresloměr?", "Změří celý signál, pak pásmovou zádrží odstraní základní harmonickou a změří zbytek."],
    ['kmitocet', 1, "Jak čítač měří kmitočet?", "Počítá periody signálu po známou dobu hradla: \\( f_x = N/T_H \\)."],
    ['kmitocet', 1, "Jak čítač měří periodu?", "Během jedné periody signálu počítá impulzy oscilátoru: \\( T_x = N/f_0 \\)."],
    ['kmitocet', 1, "Kdy měřit kmitočet přes periodu?", "Pod hraničním kmitočtem \\( f_h = \\sqrt{f_0/T_H} \\), protože se napočítá víc impulzů."],
    ['kmitocet', 1, "Jaké chyby má čítač?", "Časové základny, kvantovací (±1 impulz), spouštění a systematickou."],
    ['kmitocet', 1, "Které chyby se neuplatní při měření kmitočtu?", "Chyba spouštění a systematická."],
    ['kmitocet', 1, "Z jakých bloků se skládá čítač?", "Vstupní obvody, krystalový oscilátor, dělič kmitočtu, ovládání hradla, hradlo, čítač, displej."],
    ['faze', 1, "Jak se určí fázový posuv z času?", "\\( \\varphi = \\Delta t/T\\cdot360^\\circ \\), signály musí mít stejný kmitočet."],
    ['faze', 1, "Jak se určí fázový posuv z elipsy?", "\\( \\sin\\varphi = Y_0/Y_m \\). Nakloněná doleva: \\( 180^\\circ - \\arcsin(Y_0/Y_m) \\)."],
    ['faze', 1, "Jak měří fázový posuv čítač?", "\\( \\varphi = N_{\\Delta t}/N_T\\cdot360^\\circ \\): impulzy za posun dělené impulzy za periodu."],
    ['faze', 1, "Proč čítač neměří dobře fázi na vysokých kmitočtech?", "Za periodu se napočítá málo impulzů, jeden impulz pak odpovídá velkému úhlu."],
    ['proud', 1, "Jak se vypočítá bočník?", "\\( R_B = R_A/(n-1) \\), kde \\( n = I_N/I_A \\). Zapojuje se paralelně k ampérmetru."],
    ['proud', 1, "Proč se nesmí rozpojit sekundár transformátoru proudu?", "Celý primární proud by magnetoval jádro: přehřátí a nebezpečné napětí na svorkách."],
    ['proud', 1, "Jaký je převod transformátoru proudu?", "\\( p_I = I_1/I_2 = N_2/N_1 \\)."],
    ['proud', 1, "Čím změřit velký stejnosměrný proud bez rozpojení obvodu?", "Kleštěmi s Hallovou sondou."],
    ['proud', 1, "Jak se měří velmi malý proud?", "Převodníkem proudu na napětí s operačním zesilovačem, \\( U_2 = -R I_X \\)."],
    ['vykon', 1, "Jaké jsou vztahy a jednotky činného, jalového a zdánlivého výkonu?", "\\( P = UI\\cos\\varphi \\) [W], \\( Q = UI\\sin\\varphi \\) [var], \\( S = UI \\) [VA], \\( S^2 = P^2 + Q^2 \\)."],
    ['vykon', 1, "Co je účiník?", "\\( \\lambda = P/S \\), pro sinusové průběhy \\( \\cos\\varphi \\)."],
    ['vykon', 1, "Z jakých bloků se skládá wattmetr?", "Úprava napětí, převodník proudu na napětí, násobička, střední hodnota, displej."],
    ['vykon', 1, "Proč se k wattmetru zapojuje ampérmetr a voltmetr?", "Přetížení proudové nebo napěťové části není z údaje wattmetru vidět."],
    ['vykon', 1, "Které zapojení wattmetru patří k malé impedanci zátěže?", "Napěťová část u zátěže. Odečítá se spotřeba napěťové části a voltmetru."],
    ['vykon', 1, "Jak se určí rozsah wattmetru?", "\\( P_R = U_R\\cdot I_R \\), u analogového krát jmenovitý \\( \\cos\\varphi_R \\)."],
    ['vykon', 1, "Jak měří jalový výkon wattmetr?", "Napěťová část dostane napětí posunuté o 90°."],
    ['vykon', 1, "Kdy použít tři voltmetry a kdy tři ampérmetry?", "Tři voltmetry pro malou, tři ampérmetry pro velkou impedanci zátěže, vždy pro malé výkony."],
    ['vykon', 1, 'Jak se výchylka analogového wattmetru přepočítá na výkon?', '\\( P = C_W\\cdot\\alpha \\), konstanta \\( C_W = U_R I_R\\cos\\varphi_R/\\alpha_{max} \\) je ve W/dílek.'],
    ['trojfaz', 1, "Co říká Blondelův teorém?", "V síti s \\( n \\) vodiči změří činný výkon správně nejméně \\( n - 1 \\) wattmetrů."],
    ['trojfaz', 1, "Kdy stačí jeden wattmetr?", "Při souměrné síti i zátěži, \\( P = 3N_1 \\). Bez nulového vodiče je potřeba umělá nula."],
    ['trojfaz', 1, "Jak se vypočítá výkon souměrné trojfázové zátěže?", "\\( P = \\sqrt{3}\\,U_s I\\cos\\varphi = 3\\,U_f I_f\\cos\\varphi \\)."],
    ['trojfaz', 1, "Jak je zapojené Aronovo zapojení?", "Dva wattmetry s proudovými částmi ve dvou vodičích, napěťové části na sdružená napětí proti třetímu vodiči."],
    ['trojfaz', 1, "Kdy je jeden údaj v Aronově zapojení záporný?", "Při souměrné zátěži pro \\( |\\varphi| > 60^\\circ \\), tedy \\( \\cos\\varphi < 0{,}5 \\). Údaj se odečte."],
    ['trojfaz', 1, "Jaké napětí patří k proudu první fáze při měření jalového výkonu?", "Sdružené napětí \\( U_{23} \\), je zpožděné o 90° za \\( U_1 \\)."],
    ['odpor', 1, "Jaká je podmínka rovnováhy Wheatstoneova můstku?", "Součiny protilehlých ramen jsou stejné: \\( R_X R_4 = R_2 R_3 \\)."],
    ['odpor', 1, "Kdy použít Thomsonův můstek?", "Pro odpory pod 1 Ω. Potlačí odpor přívodů a svorek."],
    ['odpor', 1, "Jak se liší sériová a paralelní srovnávací metoda?", "Sériová: stejný proud, malé odpory, \\( R_X = R_N U_X/U_N \\). Paralelní: stejné napětí, velké odpory, \\( R_X = R_N I_N/I_X \\)."],
    ['odpor', 1, "Proč se používá čtyřvodičové připojení?", "Přívody voltmetru téměř neteče proud, odpor přívodů se neprojeví."],
    ['odpor', 1, "Jak se určí největší chyba můstku z tolerancí?", "Relativní tolerance tří známých rezistorů se sečtou."],
    ['impedance', 1, "Co znamená znaménko fáze impedance?", "Kladná fáze: induktivní. Záporná fáze: kapacitní."],
    ['impedance', 1, "Jaký je vztah ztrátového činitele a činitele jakosti?", "\\( D = 1/Q \\), oba jsou bez jednotky."],
    ['impedance', 1, "Jaké jsou podmínky rovnováhy střídavého můstku?", "\\( |Z_1||Z_4| = |Z_2||Z_3| \\) a \\( \\varphi_1 + \\varphi_4 = \\varphi_2 + \\varphi_3 \\)."],
    ['impedance', 1, "Jak rezonanční metoda určí kapacitu?", "Ze známé indukčnosti a rezonančního kmitočtu, \\( C = 1/(4\\pi^2 f_0^2 L) \\)."],
    ['impedance', 1, "Co se musí uvést k naměřené kapacitě?", "Kmitočet a úroveň signálu, použité náhradní schéma, případně teplota."],
    ['impedance', 1, "Jak pracuje LCR metr?", "Budí součástku sinusovým signálem, změří napětí, proud a fázi a z nich vypočítá L, C, R, Q a D."],
    ['vzajemna', 1, "Jak se vzájemná indukčnost změří přímo?", "\\( M = U_2/(2\\pi f I_1) \\), proud první cívkou a napětí na druhé."],
    ['vzajemna', 1, "Jak pracuje diferenční metoda?", "Dvě sériová zapojení, toky se sčítají a odečítají: \\( M = (L_a - L_b)/4 \\)."],
    ['vzajemna', 1, "Která tři měření potřebuje metoda naprázdno a nakrátko?", "\\( L_1 \\) a \\( L_2 \\) při rozpojené druhé cívce, \\( L_{1k} \\) při zkratované. \\( M^2 = L_2(L_1 - L_{1k}) \\)."],
    ['generatory', 0, "Proč osciloskop s 1 MΩ ukáže dvojnásobek nastaveného napětí?", "Displej generátoru počítá se zátěží 50 Ω, která tvoří s výstupní impedancí dělič 1 : 2. Velká zátěž napětí nezmenší."],
    ['generatory', 0, "Z jakých bloků se skládá stabilizovaný zdroj?", "Transformátor, usměrňovač, filtr, stabilizátor."],
    ['generatory', 0, "Co udělá laboratorní zdroj při překročení nastaveného proudu?", "Přejde do režimu zdroje proudu: sníží napětí tak, aby tekl jen nastavený proud."],
    ['generatory', 0, "Jak vznikají průběhy v analogovém funkčním generátoru?", "Komparátor dává obdélník, integrátor z něj trojúhelník a tvarovač z trojúhelníku sinus."],
    ['generatory', 0, "Z jakých bloků se skládá generátor DDS?", "Delta registr, fázový akumulátor, paměť průběhu, D/A převodník, dolní propust."],
    ['generatory', 0, "Jaký je kmitočet a krok ladění DDS?", "\\( f_0 = \\Delta\\varphi\\cdot f_{ref}/2^n \\), krok \\( \\Delta f = f_{ref}/2^n \\)."],
    ['generatory', 0, "Jak pracuje fázový závěs?", "Fázový detektor porovná referenční a vydělený výstupní kmitočet, přes dolní propust řídí VCO. Po ustálení \\( f_{out} = N\\cdot f_{ref}/M \\)."],
    ['generatory', 0, "Kdy DDS a kdy PLL?", "DDS pro libovolný tvar, jemné ladění a rychlé přeladění do stovek MHz. PLL pro kmitočty až desítky GHz."],
    ['generatory', 0, "Co je arbitrary generátor?", "Generátor, který čte z paměti průběh zadaný uživatelem."],
    ['generatory', 0, "Jak vzniká pseudonáhodný binární šum?", "Posuvným registrem, na jehož vstup se vrací součet modulo 2 vybraných bitů. Opakuje se nejpozději po \\( 2^n - 1 \\) taktech."],
    ['magneticka', 1, "Jak se z napětí měřicí cívky určí magnetická indukce?", "Pro sinusový průběh \\( B_m = U_{ef}/(4{,}44\\cdot f\\cdot N\\cdot S) \\)."],
    ['magneticka', 1, "Proč nehybná cívka nezměří stejnosměrné pole?", "Napětí vzniká jen při změně magnetického toku. Stejnosměrné pole změří cívka rotující."],
    ['magneticka', 1, "Na čem závisí Hallovo napětí?", "\\( U_H = R_H\\cdot I\\cdot B/d \\): na proudu, indukci, tloušťce destičky a Hallově konstantě."],
    ['magneticka', 1, "Jak pracuje fluxgate se dvěma jádry?", "Jádra jsou buzená proti sobě. Vnější pole poruší souměrnost jejich přesycování a na společné cívce vznikne napětí."],
    ['magneticka', 1, "Kdy fluxgate a kdy Hallova sonda?", "Fluxgate pro slabá pole do 200 µT, Hallova sonda od 1 mT do desítek tesla."],
    ['magneticka', 1, "Co mění magnetorezistor AMR?", "Odpor, a to o 2 až 3 % podle úhlu mezi proudem a magnetizací."],
    ['magneticka', 1, "Co jsou remanentní indukce a koercitivní síla?", "Remanentní indukce zůstane při nulové intenzitě. Koercitivní síla je opačná intenzita, při které je indukce nulová."],
    ['magneticka', 1, "Jak se na osciloskopu zobrazí hysterezní smyčka?", "Na X napětí na rezistoru v magnetizačním obvodu (úměrné H), na Y integrované napětí měřicího vinutí (úměrné B)."],
    ['magneticka', 1, "Jak se měří ztráty ve feromagnetiku?", "Wattmetrem s napěťovou částí na měřicím vinutí: \\( P_{Fe} = P^*\\cdot N_1/N_2 \\) minus spotřeba voltmetru a wattmetru. Pro plechy slouží Epsteinův přístroj."],
    ['magneticka', 1, "Z čeho se skládají ztráty v jádře?", "Ze ztrát hysterezních, ztrát vířivými proudy a zbytkových."],
    ['magneticka', 1, 'Jaké napětí dává rotující cívka?', 'Amplitudu \\( U_{max} = N\\cdot2\\pi f\\cdot S\\cdot B \\), kde \\( f = n/60 \\) pro otáčky \\( n \\) v ot/min. Změří i stejnosměrné pole.']
  ]
};

{
const S = Studovna, nv = S.nv, $ = s => document.querySelector(s);

/* accuracy vs. precision: eight readings of 5 V, same scale in all four plots */
const SPREAD = [0.4, -0.7, 0.9, -0.2, -1, 0.6, 0.3, -0.3];
for (const [id, off, sp] of [['spPP', 0, 0.05], ['spNP', 0.3, 0.05], ['spPN', 0, 0.3], ['spNN', 0.25, 0.3]]) {
  const el = $('#' + id);
  if (el) S.plot(el, { h: 190, tip: false, x: { label: 'číslo měření', min: 0, max: 9, step: 1 }, y: { label: 'U [V]', min: 4.4, max: 5.6, step: 0.2 },
    series: [{ data: [[0, 5], [9, 5]], c: 2, dash: 'dash' }],
    marks: SPREAD.map((e, i) => ({ x: i + 1, y: 5 + off + sp * e, shape: 'dot', c: 1 })) });
}

/* correction curve of the calibrated voltmeter */
{ const el = $('#korPlot'), K = [[2, -0.03], [4, -0.02], [6, 0.03], [8, 0.06], [10, 0.02]];
  if (el) S.plot(el, { h: 230, x: { label: 'U_M [V]', min: 0, max: 11, step: 2 }, y: { label: 'K [V]', min: -0.06, max: 0.08, step: 0.02 },
    series: [{ data: K, c: 1 }, { data: [[7, -0.06], [7, 0.045]], c: 2, dash: 'dash', tip: false }],
    marks: [...K.map(([x, y]) => ({ x, y, shape: 'dot', c: 1 })), { x: 7, y: 0.045, shape: 'o', c: 2 }] });
}

/* relative error of an analog and a digital voltmeter, both with the 20 V range */
{ const c = $('#relCtl');
  if (c) {
    const XR = 20, dA = () => 1 * XR / 100, dD = u => 0.5 * u / 100 + 2 * XR / 2000, rel = (d, u) => 100 * d / u;
    const draw = () => {
      const u = v.u, a = dA(), d = dD(u);
      S.plot($('#relPlot'), { h: 270, legend: true, x: { label: 'údaj [V]', min: 0, max: XR, step: 2 }, y: { label: '|δ| [%]', min: 0, max: 22, step: 5 },
        series: [{ data: S.linspace(0.95, XR, 300).map(x => [x, rel(dA(), x)]), c: 1, label: 'analogový' }, { data: S.linspace(0.95, XR, 300).map(x => [x, rel(dD(x), x)]), c: 2, label: 'číslicový' }],
        marks: [{ x: u, y: rel(a, u), shape: 'dot', c: 1 }, { x: u, y: rel(d, u), shape: 'dot', c: 2 }] });
      $('#relOut').innerHTML = `analogový: Δ = ±${nv(a, 3)} V, δ = ±${nv(rel(a, u), 1, { w: 4 })} %`;
      $('#relOut2').innerHTML = `číslicový: Δ = ±${nv(d, 3)} V, δ = ±${nv(rel(d, u), 1, { w: 4 })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'u', label: 'Údaj obou voltmetrů', min: 1, max: 20, step: 0.5, value: 4, unit: 'V' }], draw);
    draw();
  }
}

/* ---- basics: waveforms with the same amplitude, dashed = effective value ---- */
{ const X = S.linspace(0, 20, 401), tri = t => 10 * (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * t / 10));
  const sq = [[0, 10], [5, 10], [5, -10], [10, -10], [10, 10], [15, 10], [15, -10], [20, -10]];
  for (const [id, d, ef] of [['wvR', sq, 10], ['wvS', X.map(t => [t, 10 * Math.sin(2 * Math.PI * t / 10)]), 7.07], ['wvT', X.map(t => [t, tri(t)]), 5.77]]) {
    const el = $('#' + id);
    if (el) S.plot(el, { h: 190, x: { label: 't [ms]', min: 0, max: 20, step: 5 }, y: { label: 'u [V]', min: -12, max: 12, step: 4 },
      series: [{ data: d, c: 1 }, { data: [[0, ef], [20, ef]], c: 2, dash: 'dash' }] });
  }
}

/* pulses: mean and effective value against the duty cycle */
{ const c = $('#stCtl');
  if (c) {
    const Um = 10, T = 10;
    const draw = () => {
      const s = v.s / 100, a = s * T, us = s * Um, ue = Um * Math.sqrt(s);
      S.plot($('#stPlot'), { h: 240, legend: true, x: { label: 't [ms]', min: 0, max: 20, step: 5 }, y: { label: 'u [V]', min: 0, max: 12, step: 2 },
        series: [{ data: [0, T].flatMap(o => [[o, 0], [o, Um], [o + a, Um], [o + a, 0], [o + T, 0]]), c: 1, label: 'u(t)' }, { data: [[0, ue], [20, ue]], c: 2, dash: 'dash', label: 'efektivní hodnota' }, { data: [[0, us], [20, us]], c: 3, dash: 'dot', label: 'střední hodnota' }] });
      $('#stOut').innerHTML = `střední: ${nv(us, 2, { w: 4 })} V, efektivní: ${nv(ue, 2, { w: 4 })} V`;
    };
    const v = S.ui.controls(c, [{ id: 's', label: 'Střída', min: 5, max: 95, step: 5, value: 25, unit: '%' }], draw);
    draw();
  }
}

/* ---- uncertainties: distributions of the error inside ±Δmax, dashed = ±u_B ---- */
{ const X = S.linspace(-1, 1, 201), g = x => Math.exp(-x * x * 2) * 2 / Math.sqrt(2 * Math.PI);
  for (const [id, d, u] of [['pdR', [[-1, 0], [-1, 0.5], [1, 0.5], [1, 0]], 1 / Math.sqrt(3)], ['pdN', S.linspace(-1.4, 1.4, 281).map(x => [x, g(x)]), 0.5], ['pdT', X.map(x => [x, 1 - Math.abs(x)]), 1 / Math.sqrt(6)]]) {
    const el = $('#' + id);
    if (el) S.plot(el, { h: 190, tip: false, x: { label: 'chyba přístroje', min: -1.5, max: 1.5, ticks: [-1, 0, 1], fmt: x => (x ? (x < 0 ? '−' : '+') + 'Δ_{max}' : '0') }, y: { label: 'hustota [-]', min: 0, max: 1.2, step: 0.4 },
      series: [{ data: d, c: 1, area: true }], lines: [{ x: -u, c: 2 }, { x: u, c: 2 }] });
  }
}

/* coverage factor: probability = area under the normal curve */
const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
{ const c = $('#krCtl');
  if (c) {
    const prob = k => { const n = 400, h = 2 * k / n; let s = 0; for (let i = 0; i < n; i++) s += pdf(-k + (i + 0.5) * h) * h; return 100 * s };
    console.assert([[1, 68.3], [2, 95.4], [2.58, 99], [3, 99.7]].every(([k, p]) => Math.abs(prob(k) - p) < 0.06), 'prob');
    const draw = () => {
      const k = v.k;
      S.plot($('#krPlot'), { h: 240, tip: false, x: { label: '(X − x) / u_C [-]', min: -4, max: 4, step: 1 }, y: { label: 'hustota [-]', min: 0, max: 0.5, step: 0.1 },
        series: [{ data: S.linspace(-4, 4, 321).map(x => [x, pdf(x)]), c: 1 }, { data: S.linspace(-k, k, 201).map(x => [x, pdf(x)]), c: 1, area: true }], lines: [{ x: -k, c: 2 }, { x: k, c: 2 }] });
      $('#krOut').innerHTML = `pravděpodobnost: ${nv(prob(k), 1, { w: 4 })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'k', label: 'Koeficient rozšíření', min: 0.5, max: 3.5, step: 0.1, value: 2 }], draw);
    draw();
  }
}

/* number of readings: type A falls, type B stays */
{ const c = $('#nCtl');
  if (c) {
    const KS = { 3: 2.3, 4: 1.7, 5: 1.4, 6: 1.3, 7: 1.3, 8: 1.2, 9: 1.2 }, uB = 2, uA = n => (KS[n] || 1) * 6 / Math.sqrt(n), uC = n => Math.hypot(uA(n), uB);
    const N = Array.from({ length: 38 }, (_, i) => i + 3);
    const draw = () => {
      const n = Math.round(v.n);
      S.plot($('#nPlot'), { h: 260, legend: true, x: { label: 'počet měření n [-]', min: 0, max: 40, step: 5 }, y: { label: 'nejistota [mV]', min: 0, max: 9, step: 1 },
        series: [{ data: N.map(k => [k, uA(k)]), c: 1, step: true, label: 'typ A' }, { data: [[3, uB], [40, uB]], c: 3, dash: 'dash', label: 'typ B' }, { data: N.map(k => [k, uC(k)]), c: 2, step: true, label: 'kombinovaná' }],
        marks: [{ x: n, y: uA(n), shape: 'dot', c: 1 }, { x: n, y: uC(n), shape: 'dot', c: 2 }] });
      $('#nOut').innerHTML = `typ A: ${nv(uA(n), 2)} mV, typ B: ${nv(uB, 2)} mV, kombinovaná: ${nv(uC(n), 2)} mV`;
    };
    const v = S.ui.controls(c, [{ id: 'n', label: 'Počet měření', min: 3, max: 40, step: 1, value: 6, int: true }], draw);
    draw();
  }
}

/* compatibility of three results */
{ const el = $('#kompPlot'), D = [[3, 99.82, 0.05], [2, 100.1, 0.4], [1, 99.95, 0.03]];
  if (el) S.plot(el, { h: 200, tip: false, x: { label: 'R [Ω]', min: 99.6, max: 100.65, step: 0.2 }, y: { label: 'přístroj', min: 0.4, max: 3.6, ticks: [1, 2, 3], fmt: y => ' CBA'[y] },
    series: D.map(([y, r, u], i) => ({ data: [[r - u, y], [r + u, y]], c: i + 1 })), marks: D.map(([y, r], i) => ({ x: r, y, shape: 'dot', c: i + 1 })) });
}

/* ---- method error against the measured resistance, ammeter 1 Ω, voltmeter 1 MΩ ---- */
{ const c = $('#cmCtl');
  if (c) {
    const RA = 1, RV = 1e6, eA = r => 100 * RA / r, eV = r => 100 * r / (r + RV);
    const draw = () => {
      const r = v.r;
      S.plot($('#cmPlot'), { h: 280, legend: true, x: { label: 'R_X [kΩ]', log: true, min: 0.01, max: 100 }, y: { label: 'velikost chyby [%]', log: true, min: 0.001, max: 10, ticks: [0.001, 0.01, 0.1, 1, 10], fmt: y => String(y).replace('.', ',') },
        series: [{ fn: x => eV(1000 * x), c: 1, label: 'voltmetr u zátěže' }, { fn: x => eA(1000 * x), c: 2, label: 'ampérmetr u zátěže' }], marks: [{ x: r / 1000, y: eV(r), shape: 'dot', c: 1 }, { x: r / 1000, y: eA(r), shape: 'dot', c: 2 }] });
      $('#cmOut').innerHTML = `voltmetr u zátěže: ${nv(-eV(r), 3, { sign: true })} %`;
      $('#cmOut2').innerHTML = `ampérmetr u zátěže: ${nv(eA(r), 3, { sign: true })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'r', label: 'Měřený odpor', min: 100, max: 5000, step: 100, value: 300, unit: 'Ω', int: true }], draw);
    draw();
  }
}

/* ---- A/D conversion: resolution, 0–7 V, one sample per ms ---- */
{ const c = $('#kvCtl');
  if (c) {
    const u = t => 3.5 + 3.2 * Math.sin(2 * Math.PI * t / 20) - 0.3 * Math.sin(2 * Math.PI * t / 6);
    const draw = () => {
      const q = 7 / (2 ** v.n - 1);
      S.plot($('#kvPlot'), { h: 260, legend: true, x: { label: 't [ms]', min: 0, max: 20, step: 5 }, y: { label: 'u [V]', min: 0, max: 8, step: 1 },
        series: [{ fn: u, c: 1, label: 'vstupní napětí' }, { data: Array.from({ length: 21 }, (_, i) => [i, Math.round(u(i) / q) * q]), c: 2, step: true, label: 'po převodu' }] });
      $('#kvOut').innerHTML = `úrovní: ${nv(2 ** v.n, 0, { w: 3 })}, kvantizační krok: ${nv(q, 3)} V`;
    };
    const v = S.ui.controls(c, [{ id: 'n', label: 'Počet bitů', min: 1, max: 8, step: 1, value: 3, int: true }], draw);
    draw();
  }
}

/* aliasing: the sine of frequency f − k·fs passes through the same samples */
{ const c = $('#alCtl');
  if (c) {
    const fs = 10, X = S.linspace(0, 1, 901), w = (f, t) => Math.sin(2 * Math.PI * f * t + 0.6);
    const draw = () => {
      const fa = v.f - Math.round(v.f / fs) * fs;
      S.plot($('#alPlot'), { h: 260, legend: true, tip: false, x: { label: 't [ms]', min: 0, max: 1, step: 0.2 }, y: { label: 'u [V]', min: -1.2, max: 1.2, step: 0.4 },
        series: [{ data: X.map(t => [t, w(v.f, t)]), c: 1, thin: true, label: 'signál' }, { data: X.map(t => [t, w(fa, t)]), c: 2, dash: 'dash', label: 'průběh sestavený ze vzorků' }],
        marks: Array.from({ length: 11 }, (_, i) => ({ x: i / fs, y: w(v.f, i / fs), shape: 'dot', c: 2 })) });
      $('#alOut').innerHTML = `zdánlivý kmitočet: ${nv(Math.abs(fa), 1)} kHz`;
    };
    const v = S.ui.controls(c, [{ id: 'f', label: 'Kmitočet signálu', min: 1, max: 19, step: 0.5, value: 7, unit: 'kHz' }], draw);
    draw();
  }
}

/* 3-bit characteristic from the thresholds t[k] = input at which code k starts */
const stair = t => { const d = [[0, 0]]; let y = 0; t.forEach((x, i) => { if (x < 7) { d.push([x, y], [x, i + 1]); y = i + 1 } }); d.push([7, y]); return d };
const K7 = [1, 2, 3, 4, 5, 6, 7], IDEAL = K7.map(k => k - 0.5);
if ($('#qChar')) {
  S.plot($('#qChar'), { h: 240, tip: false, left: 60, legend: true, x: { min: 0, max: 7, step: 1 }, y: { label: 'kód [-]', min: 0, max: 7, step: 1 }, series: [{ data: [[0, 0], [7, 7]], c: 3, dash: 'dash', label: 'ideální přímka' }, { data: stair(IDEAL), c: 1, label: 'převodník' }] });
  S.plot($('#qErr'), { h: 160, tip: false, left: 60, x: { label: 'vstupní napětí [V]', min: 0, max: 7, step: 1 }, y: { label: 'chyba [V]', min: -1, max: 1, step: 0.5 }, series: [{ data: stair(IDEAL).map(([x, y]) => [x, y - x]), c: 2 }], lines: [{ y: 0.5, c: 3 }, { y: -0.5, c: 3 }] });
}
for (const [id, t] of [['adOff', IDEAL.map(x => x + 0.9)], ['adGain', IDEAL.map(x => x * 1.3)], ['adDnl', [0.5, 1.5, 2.5, 4.5, 4.5, 5.5, 6.5]], ['adInl', K7.map(k => k - 0.5 + 1.1 * Math.sin(Math.PI * k / 7.5))]]) {
  const el = $('#' + id);
  if (el) S.plot(el, { h: 220, tip: false, x: { label: 'U/q [-]', min: 0, max: 7, step: 1 }, y: { label: 'kód [-]', min: 0, max: 7, step: 1 }, series: [{ data: [[0, 0], [7, 7]], c: 3, dash: 'dash' }, { data: stair(t), c: 1 }] });
}

/* successive approximation, 4 bits, weights 8-4-2-1 V */
const sar = (U, n = 4) => { let acc = 0; return Array.from({ length: n }, (_, i) => { const w = 2 ** (n - 1 - i), tr = acc + w, b = tr <= U ? 1 : 0; acc += b * w; return { tr, b, acc } }) };
console.assert(sar(11.3).map(s => s.b).join('') === '1011', 'sar');
{ const c = $('#sarCtl');
  if (c) {
    const draw = () => {
      const s = sar(v.u), k = Math.round(v.k), d = s.slice(0, k);
      S.plot($('#sarPlot'), { h: 260, legend: true, tip: false, x: { label: 'krok [-]', min: 0, max: 4, step: 1 }, y: { label: 'napětí [V]', min: 0, max: 16, step: 4 },
        series: [{ data: [[0, v.u], [4, v.u]], c: 2, dash: 'dash', label: 'měřené napětí' }, { data: d.flatMap((r, i) => [[i, r.tr], [i + 1, r.tr]]), c: 1, label: 'napětí D/A převodníku' }] });
      $('#sarTab').innerHTML = s.map((r, i) => i < k ? `<tr><td>${i + 1}</td><td>${nv(r.tr, 0, { w: 2 })}</td><td>${r.b ? 'není větší, bit zůstane' : 'je větší, bit se vrátí'}</td><td><b class="nv">${r.b}</b></td></tr>` : `<tr><td>${i + 1}</td><td>–</td><td>–</td><td>–</td></tr>`).join('');
      $('#sarOut').innerHTML = `kód: <b class="nv">${s.map((r, i) => i < k ? r.b : '–').join(' ')}</b>, odpovídá ${nv(k ? d[k - 1].acc : 0, 0, { w: 2 })} V`;
    };
    const v = S.ui.controls(c, [{ id: 'u', label: 'Měřené napětí', min: 0, max: 15.9, step: 0.1, value: 11.3, unit: 'V' }, { id: 'k', label: 'Krok', min: 0, max: 4, step: 1, value: 2, int: true }], draw);
    draw();
  }
}

/* dual slope: 20 ms up with U_X, down with the reference 10 V */
{ const c = $('#dsCtl');
  if (c) {
    const draw = () => {
      const T2 = 20 * v.u / 10;
      S.plot($('#dsPlot'), { h: 260, tip: false, x: { label: 't [ms]', min: 0, max: 40, step: 5 }, y: { label: 'napětí integrátoru [V]', min: 0, max: 10, step: 2 },
        series: [{ data: [[0, 0], [20, v.u]], c: 1 }, { data: [[20, v.u], [20 + T2, 0]], c: 2 }, { data: [[20 + T2, 0], [40, 0]], c: 1 }], lines: [{ x: 20, c: 3 }] });
      $('#dsOut').innerHTML = `druhá integrace: ${nv(T2, 1, { w: 4 })} ms, měřené napětí: ${nv(v.u, 2)} V`;
    };
    const v = S.ui.controls(c, [{ id: 'u', label: 'Měřené napětí', min: 1, max: 9.9, step: 0.1, value: 6, unit: 'V' }], draw);
    draw();
  }
}

/* first-order sigma-delta modulator */
const sigDel = (x, n) => { let i = 0, y = 0; return Array.from({ length: n }, () => { i += x - y; y = i >= 0 ? 1 : -1; return y > 0 ? 1 : 0 }) };
console.assert(Math.abs(sigDel(0.5, 4000).reduce((a, b) => a + b, 0) / 4000 - 0.75) < 0.002, 'sigDel');
{ const c = $('#sdCtl');
  if (c) {
    const draw = () => {
      const b = sigDel(v.u, 33);
      S.plot($('#sdPlot'), { h: 180, tip: false, x: { label: 'takt [-]', min: 0, max: 32, step: 4 }, y: { label: 'bit [-]', min: 0, max: 1.2, ticks: [0, 1] }, series: [{ data: b.map((y, i) => [i, y]), c: 1, step: true, area: true }] });
      $('#sdOut').innerHTML = `podíl jedniček v dlouhém průměru: ${nv(50 * (1 + v.u), 1, { w: 4 })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'u', label: 'Měřené napětí', min: -0.9, max: 0.9, step: 0.1, value: 0.5, unit: 'V' }], draw);
    draw();
  }
}

/* ---- series interference 50 Hz left after averaging over Ti ---- */
{ const c = $('#smCtl');
  if (c) {
    const rest = T => { const x = Math.PI * 0.05 * T; return 100 * Math.abs(Math.sin(x) / x) };
    const draw = () => {
      S.plot($('#smPlot'), { h: 260, x: { label: 'integrační doba [ms]', min: 0, max: 100, step: 20 }, y: { label: 'zbytek rušení [%]', min: 0, max: 100, step: 20 },
        series: [{ data: S.linspace(1, 100, 991).map(T => [T, rest(T)]), c: 1 }], marks: [{ x: v.T, y: rest(v.T), shape: 'dot', c: 2 }] });
      $('#smOut').innerHTML = `zbytek rušení: ${nv(rest(v.T), 1, { w: 4 })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'T', label: 'Integrační doba', min: 5, max: 100, step: 1, value: 30, unit: 'ms', int: true }], draw);
    draw();
  }
}

/* ---- oscilloscope screen 10 × 8 divisions; o.lab = axis labels ---- */
const screen = (el, series, o = {}) => S.plot(el, { h: 300, tip: false, x: { label: 'čas [dílek]', min: 0, max: 10, step: 1 }, y: { label: 'napětí [dílek]', min: -4, max: 4, step: 1 }, series, ...o });
if ($('#osRead')) screen($('#osRead'), [{ data: S.linspace(0, 10, 501).map(x => [x, 3 * Math.sin(2 * Math.PI * x / 4)]), c: 1 }]);
{ const c = $('#osCtl');
  if (c) {
    const draw = () => {
      const h = 8 / v.v, T = 1 / v.t, y = x => Math.max(-4, Math.min(4, h / 2 * Math.sin(2 * Math.PI * x / T)));
      screen($('#osPlot'), [{ data: S.linspace(0, 10, 1601).map(x => [x, y(x)]), c: 1 }]);
      $('#osOut').innerHTML = `výška průběhu: ${nv(h, 1, { w: 4 })} dílku, perioda: ${nv(T, 1, { w: 4 })} dílku`;
    };
    const v = S.ui.controls(c, [{ id: 'v', label: 'Citlivost', options: [[0.5, '0,5 V/dílek'], [1, '1 V/dílek'], [2, '2 V/dílek'], [5, '5 V/dílek']], value: 5 }, { id: 't', label: 'Časová základna', options: [[0.05, '50 µs/dílek'], [0.1, '100 µs/dílek'], [0.2, '200 µs/dílek'], [0.5, '500 µs/dílek'], [1, '1 ms/dílek'], [2, '2 ms/dílek']], value: 2 }], draw);
    draw();
  }
}

/* bandwidth: steady 10 MHz square wave behind a first-order low-pass */
{ const c = $('#bwCtl');
  if (c) {
    const H = 50, half = (t, tau) => 1 - 2 * Math.exp(-t / tau) / (1 + Math.exp(-H / tau));
    const draw = () => {
      const tau = 1000 / (2 * Math.PI * v.b), y = t => (Math.floor(t / H) % 2 ? -1 : 1) * half(t % H, tau);
      S.plot($('#bwPlot'), { h: 260, legend: true, tip: false, x: { label: 't [ns]', min: 0, max: 200, step: 50 }, y: { label: 'u [V]', min: -1.2, max: 1.2, step: 0.4 },
        series: [{ data: [[0, 1], [50, 1], [50, -1], [100, -1], [100, 1], [150, 1], [150, -1], [200, -1]], c: 3, dash: 'dash', label: 'skutečný signál' }, { data: S.linspace(0, 199.99, 1200).map(t => [t, y(t)]), c: 1, label: 'na obrazovce' }] });
      $('#bwOut').innerHTML = `doba náběhu osciloskopu: ${nv(350 / v.b, 1, { w: 4 })} ns`;
    };
    const v = S.ui.controls(c, [{ id: 'b', label: 'Šířka pásma', min: 10, max: 300, step: 10, value: 50, unit: 'MHz', int: true }], draw);
    draw();
  }
}

/* sequential equivalent-time sampling: one sample per period, each 1/12 of the period later */
if ($('#eqTop')) {
  const u = t => Math.sin(2 * Math.PI * t) + 0.4 * Math.sin(4 * Math.PI * t), P = Array.from({ length: 13 }, (_, k) => k), y = { label: 'u [V]', min: -1.5, max: 1.5, step: 0.5 };
  S.plot($('#eqTop'), { h: 200, tip: false, left: 60, x: { label: 'čas [perioda]', min: 0, max: 14, step: 1 }, y, series: [{ data: S.linspace(0, 14, 1401).map(t => [t, u(t)]), c: 1, thin: true }], marks: P.map(k => ({ x: k + k / 12, y: u(k / 12), shape: 'dot', c: 2 })) });
  S.plot($('#eqBot'), { h: 200, tip: false, left: 60, x: { label: 'čas od začátku periody [perioda]', min: 0, max: 1, step: 0.25 }, y, series: [{ data: P.map(k => [k / 12, u(k / 12)]), c: 2, thin: true }], marks: P.map(k => ({ x: k / 12, y: u(k / 12), shape: 'dot', c: 2 })) });
}

/* acquisition modes: 60 screen points, 40 samples behind each; a glitch only in the first record */
if ($('#acS')) {
  let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, M = 60, K = 40;
  const rec = (g, off) => Array.from({ length: M * K }, (_, i) => off + 2 * Math.sin(2 * Math.PI * i / (M * K)) + 1.1 * (rnd() - 0.5) + (g && i >= 1512 && i < 1518 ? 4.2 : 0));
  const R16 = Array.from({ length: 16 }, (_, j) => rec(j === 0, 0.8 * Math.sin(2 * Math.PI * j / 16))), X = Array.from({ length: M }, (_, i) => (i + 0.5) * 10 / M), bin = (r, i) => r.slice(i * K, (i + 1) * K), avg = a => a.reduce((s, x) => s + x, 0) / a.length;
  const band = f => X.flatMap((x, i) => { const [a, b] = f(i); return i % 2 ? [[x, b], [x, a]] : [[x, a], [x, b]] });
  const raw = R16[0], one = f => X.map((x, i) => [x, f(i)]), ext = a => [Math.min(...a), Math.max(...a)];
  for (const [id, d] of [['acS', one(i => raw[i * K])], ['acP', band(i => ext(bin(raw, i)))], ['acH', one(i => avg(bin(raw, i)))], ['acA', one(i => avg(R16.map(r => r[i * K])))], ['acE', band(i => ext(R16.flatMap(r => bin(r, i))))]])
    screen($('#' + id), [{ data: d, c: 1, thin: true }], { h: 220, x: { label: 'čas [dílek]', min: 0, max: 10, step: 2 }, y: { label: 'napětí [dílek]', min: -4, max: 4, step: 2 } });
}

/* trigger: the crossing of the level lies in the middle of the screen */
{ const c = $('#trCtl');
  if (c) {
    const A = 3, T = 4, X = S.linspace(0, 10, 501);
    const draw = () => {
      const ok = Math.abs(v.l) < A, a = Math.asin(Math.max(-1, Math.min(1, v.l / A))), ph = v.e === 'up' ? a : Math.PI - a;
      screen($('#trPlot'), (ok ? [ph] : [0.3, 1.7, 2.9, 4.4]).map(p => ({ data: X.map(x => [x, A * Math.sin(2 * Math.PI * (x - 5) / T + p)]), c: 1, thin: !ok })), { lines: [{ y: v.l, c: 2 }], marks: ok ? [{ x: 5, y: v.l, shape: 'dot', c: 2 }] : [] });
      $('#trOut').innerHTML = `obraz: ${S.verdict(ok, ok ? 'stojí' : 'běží, úroveň je mimo průběh')}`;
    };
    const v = S.ui.controls(c, [{ id: 'l', label: 'Spouštěcí úroveň', min: -3.8, max: 3.8, step: 0.2, value: 1, unit: 'dílku' }, { id: 'e', label: 'Hrana', options: [['up', 'vzestupná'], ['down', 'sestupná']], value: 'up' }], draw);
    draw();
  }
}

/* probe 1:10, R1 = 9 MΩ, Ri = 1 MΩ, Ci + CK = 75 pF; square ±1 V, 1 kHz, steady state */
{ const c = $('#soCtl');
  if (c) {
    const draw = () => {
      const kh = 10 * v.c / (v.c + 75), tau = 0.9 * (v.c + 75) / 1000 /* ms */, q = Math.exp(-0.5 / tau), A = 2 * (kh - 1) / (1 + q), D = [];
      for (let h = 0; h < 4; h++) for (const t of S.linspace(0, 0.5, 80)) D.push([h * 0.5 + t, (h % 2 ? -1 : 1) * (1 + A * Math.exp(-t / tau))]);
      S.plot($('#soPlot'), { h: 260, legend: true, tip: false, x: { label: 't [ms]', min: 0, max: 2, step: 0.5 }, y: { label: 'u [V]', min: -2, max: 2, step: 0.5 },
        series: [{ data: [[0, 1], [0.5, 1], [0.5, -1], [1, -1], [1, 1], [1.5, 1], [1.5, -1], [2, -1]], c: 3, dash: 'dash', label: 'skutečný signál' }, { data: D, c: 1, label: 'na obrazovce' }] });
      $('#soOut').innerHTML = `amplituda sinusu 1 MHz: ${nv(100 * kh, 0, { w: 3 })} % skutečné hodnoty`;
    };
    const v = S.ui.controls(c, [{ id: 'c', label: 'Kapacita v sondě', min: 4, max: 13, step: 0.1, value: 11, unit: 'pF' }], draw);
    draw();
  }
}


/* level in dBm on 50 Ω */
{ const c = $('#dbCtl');
  if (c) {
    const U = l => Math.sqrt(10 ** (l / 10) * 50 / 1000) * 1000;
    const draw = () => {
      S.plot($('#dbPlot'), { h: 240, tip: false, x: { label: 'úroveň [dBm]', min: -20, max: 20, step: 5 }, y: { label: 'U [mV]', log: true, min: 10, max: 10000 }, series: [{ data: [[-20, U(-20)], [20, U(20)]], c: 1 }], marks: [{ x: v.l, y: U(v.l), shape: 'dot', c: 2 }] });
      $('#dbOut').innerHTML = `P = ${nv(10 ** (v.l / 10), 2, { w: 6 })} mW, U = ${nv(U(v.l), 0, { w: 4 })} mV`;
    };
    const v = S.ui.controls(c, [{ id: 'l', label: 'Úroveň', min: -20, max: 20, step: 1, value: 0, unit: 'dBm' }], draw);
    draw();
  }
}

/* line spectrum: one vertical line per component [f, value], drawn from the bottom of the axis */
const lineSpec = (el, L, x, y, o = {}) => S.plot(el, { h: 240, tip: false, x, y, series: L.map(([f, a, c = 1]) => ({ data: [[f, y.min], [f, Math.max(a, y.min)]], c })), ...o });
if ($('#spT')) {
  S.plot($('#spT'), { h: 240, tip: false, x: { label: 't [ms]', min: 0, max: 2, step: 0.5 }, y: { label: 'u [V]', min: -1.5, max: 1.5, step: 0.5 }, series: [{ data: S.linspace(0, 2, 801).map(t => [t, Math.sin(2 * Math.PI * t) + 0.01 * Math.sin(10 * Math.PI * t)]), c: 1 }] });
  lineSpec($('#spF'), [[1, 0], [5, 20 * Math.log10(0.01), 2]], { label: 'f [kHz]', min: 0, max: 6, step: 1 }, { label: 'vůči 1 V [dB]', min: -60, max: 10, step: 10 });
}

/* amplitude modulation: time, trapezoid, spectrum */
{ const c = $('#amCtl');
  if (c) {
    const Un = 2, y = { label: 'u [V]', min: -4, max: 4, step: 2 };
    const draw = () => {
      const m = v.m / 100, tr = [];
      for (let i = 0; i <= 240; i++) { const s = i / 120 - 1; tr.push([s, (i % 2 ? -1 : 1) * Un * (1 + m * s)]) }
      S.plot($('#amT'), { h: 240, tip: false, x: { label: 't [µs]', min: 0, max: 400, step: 100 }, y, series: [{ data: S.linspace(0, 400, 1601).map(t => [t, Un * (1 + m * Math.sin(2 * Math.PI * t / 200)) * Math.sin(2 * Math.PI * t / 10)]), c: 1, thin: true }] });
      S.plot($('#amX'), { h: 240, tip: false, x: { label: 'modulační signál [-]', min: -1.5, max: 1.5, step: 0.5 }, y, series: [{ data: tr, c: 1 }] });
      lineSpec($('#amF'), [[95, m * Un / 2, 2], [100, Un], [105, m * Un / 2, 2]], { label: 'f [kHz]', min: 90, max: 110, step: 5 }, { label: 'U [V]', min: 0, max: 2.5, step: 0.5 });
      $('#amOut').innerHTML = `U<sub>max</sub> = ${nv(Un * (1 + m), 2)} V, U<sub>min</sub> = ${nv(Un * (1 - m), 2)} V, postranní čáry: ${nv(m * Un / 2, 2)} V`;
    };
    const v = S.ui.controls(c, [{ id: 'm', label: 'Hloubka modulace', min: 0, max: 100, step: 1, value: 50, unit: '%', int: true }], draw);
    draw();
  }
}
if ($('#fmT')) S.plot($('#fmT'), { h: 200, tip: false, x: { label: 't [µs]', min: 0, max: 400, step: 100 }, y: { label: 'u [V]', min: -1.5, max: 1.5, step: 0.5 }, series: [{ data: S.linspace(0, 400, 2401).map(t => [t, Math.sin(2 * Math.PI * t / 12 - 7 * Math.cos(2 * Math.PI * t / 200))]), c: 1, thin: true }] });

/* swept analyser: Gaussian IF filter of width RBW (−3 dB), noise floor −60 dBm at 1 kHz */
{ const c = $('#rbCtl');
  if (c) {
    const draw = () => {
      const g = (f, f0) => Math.exp(-Math.LN2 * (2 * (f - f0) / v.b) ** 2), n = 10 ** -6 * v.b;
      const lv = f => 10 * Math.log10(g(f, 1000) + 0.01 * g(f, 1030) + n), X = S.linspace(900, 1100, 801), D = X.map(f => [f, lv(f)]);
      const p = lv(1030), dip = Math.min(...S.linspace(1000, 1030, 121).map(lv)), ok = p - dip > 3;
      S.plot($('#rbPlot'), { h: 280, tip: false, x: { label: 'f [kHz]', min: 900, max: 1100, step: 50 }, y: { label: 'úroveň [dBm]', min: -70, max: 10, step: 10 }, series: [{ data: D, c: 1 }] });
      $('#rbOut').innerHTML = `šumové pozadí: ${nv(10 * Math.log10(n), 0, { w: 3 })} dBm, složky: ${S.verdict(ok, ok ? 'rozlišené' : 'splynuly')}`;
    };
    const v = S.ui.controls(c, [{ id: 'b', label: 'RBW', min: 1, max: 60, step: 1, value: 40, unit: 'kHz', int: true }], draw);
    draw();
  }
}

/* harmonics: waveform, spectrum, k1 and k2 */
{ const c = $('#thCtl');
  if (c) {
    const draw = () => {
      const a = v.a / 100, b = v.b / 100, h = a * a + b * b, u = t => Math.sin(2 * Math.PI * t) + a * Math.sin(4 * Math.PI * t) + b * Math.sin(6 * Math.PI * t);
      S.plot($('#thT'), { h: 240, tip: false, x: { label: 'čas [perioda]', min: 0, max: 2, step: 0.5 }, y: { label: 'u [V]', min: -2, max: 2, step: 1 }, series: [{ data: S.linspace(0, 2, 601).map(t => [t, u(t)]), c: 1 }] });
      lineSpec($('#thF'), [[1, 1], [2, a, 2], [3, b, 2]], { label: 'harmonická [-]', min: 0, max: 4, step: 1 }, { label: 'U [V]', min: 0, max: 1.2, step: 0.2 });
      $('#thOut').innerHTML = `THD = k<sub>1</sub> = ${nv(100 * Math.sqrt(h), 1, { w: 4 })} %, k<sub>2</sub> = ${nv(100 * Math.sqrt(h / (1 + h)), 1, { w: 4 })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'a', label: '2. harmonická', min: 0, max: 50, step: 1, value: 0, unit: '%', int: true }, { id: 'b', label: '3. harmonická', min: 0, max: 50, step: 1, value: 30, unit: '%', int: true }], draw);
    draw();
  }
}


/* counter timing: what is counted and what opens the gate */
if ($('#cnF')) {
  S.wave($('#cnF'), { labelW: 130, cell: 30, alt: 'Měření kmitočtu: hradlo propustí periody signálu po dobu T_H', signals: [{ name: 'signál', d: 'pppppppppppp' }, { name: 'hradlo', d: '001111111100', c: 2 }, { name: 'do čítače', d: '00pppppppp00', c: 3 }], marks: [{ at: 2, label: 'START', c: 2 }, { at: 10, label: 'STOP', c: 2 }] });
  S.wave($('#cnT'), { labelW: 130, cell: 30, alt: 'Měření periody: hradlo je otevřené jednu periodu signálu a propouští impulzy oscilátoru', signals: [{ name: 'signál', d: '001111000011' }, { name: 'oscilátor', d: 'pppppppppppp' }, { name: 'hradlo', d: '001111111100', c: 2 }, { name: 'do čítače', d: '00pppppppp00', c: 3 }], marks: [{ at: 2, label: 'START', c: 2 }, { at: 10, label: 'STOP', c: 2 }] });
}

/* quantisation error of both modes, f0 = 10 MHz */
{ const c = $('#ctCtl');
  if (c) {
    const f0 = 1e7, big = x => x >= 1e6 ? [x / 1e6, 'MHz'] : x >= 1e3 ? [x / 1e3, 'kHz'] : [x, 'Hz'];
    const draw = () => {
      const f = 10 ** v.f, a = 100 / (f * v.t), b = 100 * f / f0, ok = a < b, [q, u] = big(f);
      S.plot($('#ctPlot'), { h: 300, legend: true, tip: false, x: { label: 'měřený kmitočet [Hz]', log: true, min: 1, max: 1e7 }, y: { label: 'kvantovací chyba [%]', log: true, min: 1e-7, max: 1e5 },
        series: [{ data: [[1, 100 / v.t], [1e7, 100 / (1e7 * v.t)]], c: 1, label: 'měření kmitočtu' }, { data: [[1, 1e-5], [1e7, 100]], c: 3, label: 'měření periody' }], marks: [{ x: f, y: a, shape: 'dot', c: 1 }, { x: f, y: b, shape: 'dot', c: 3 }], lines: [{ x: f, c: 2 }] });
      $('#ctOut').innerHTML = `f = ${nv(q, 1, { w: 5 })} <span style="display:inline-block;width:2.4em">${u}</span> lépe měřit: <b class="nv">${ok ? 'kmitočet' : 'periodu'}</b>`;
    };
    const v = S.ui.controls(c, [{ id: 'f', label: 'Měřený kmitočet', min: 0, max: 7, step: 0.1, value: 1.7 }, { id: 't', label: 'Doba hradla', options: [[0.001, '1 ms'], [0.1, '100 ms'], [1, '1 s'], [10, '10 s']], value: 1 }], draw);
    c.querySelector('output').hidden = true; /* the slider holds log10 f, the result line shows f */
    draw();
  }
}

/* Lissajous figures: x = sin(a t), y = sin(b t + p) */
for (const [id, a, b, p] of [['li1', 1, 1, 0.9], ['li2', 1, 2, 0.6], ['li3', 2, 3, 0.4]]) if ($('#' + id)) S.plot($('#' + id), { h: 260, equal: true, tip: false, x: { label: 'X [dílek]', min: -4, max: 4, step: 2 }, y: { label: 'Y [dílek]', min: -4, max: 4, step: 2 }, series: [{ data: S.linspace(0, 2 * Math.PI, 601).map(t => [3 * Math.sin(a * t), 3 * Math.sin(b * t + p)]), c: 1 }] });

/* phase shift: time and XY */
{ const c = $('#phCtl');
  if (c) {
    const draw = () => {
      const p = v.p * Math.PI / 180, X = S.linspace(0, 2, 401), ax = l => ({ label: l, min: -4, max: 4, step: 2 }), Y0 = 3 * Math.sin(p);
      S.plot($('#phT'), { h: 300, legend: true, tip: false, x: { label: 'čas [perioda]', min: 0, max: 2, step: 0.5 }, y: ax('napětí [dílek]'), series: [{ data: X.map(t => [t, 3 * Math.sin(2 * Math.PI * t)]), c: 1, label: 'u1' }, { data: X.map(t => [t, 3 * Math.sin(2 * Math.PI * t - p)]), c: 2, label: 'u2' }] });
      S.plot($('#phX'), { h: 300, equal: true, tip: false, x: ax('X [dílek]'), y: ax('Y [dílek]'), series: [{ data: X.map(t => [3 * Math.sin(2 * Math.PI * t), 3 * Math.sin(2 * Math.PI * t - p)]), c: 1 }], marks: [{ x: 0, y: Y0, shape: 'dot', c: 2 }] });
      $('#phOut').innerHTML = `Δt = ${nv(v.p / 360, 3)} T, Y<sub>0</sub> = ${nv(Y0, 2)} dílku, Y<sub>m</sub> = 3 dílky`;
    };
    const v = S.ui.controls(c, [{ id: 'p', label: 'Zpoždění u2', min: 0, max: 180, step: 1, value: 30, unit: '°', int: true }], draw);
    draw();
  }
}


/* power: instantaneous u, i and p for a phase shift */
{ const c = $('#pwCtl');
  if (c) {
    const X = S.linspace(0, 40, 401), w = 2 * Math.PI / 20, x = { label: 't [ms]', min: 0, max: 40, step: 10 };
    const draw = () => {
      const f = v.f * Math.PI / 180, u = t => 230 * Math.SQRT2 * Math.sin(w * t), i = t => 2 * Math.SQRT2 * Math.sin(w * t - f), P = 460 * Math.cos(f);
      S.plot($('#pwU'), { h: 210, left: 62, legend: true, tip: false, x, y: { label: 'u [V], 100·i [A]', min: -400, max: 400, step: 200 }, series: [{ data: X.map(t => [t, u(t)]), c: 1, label: 'napětí u' }, { data: X.map(t => [t, 100 * i(t)]), c: 2, label: 'proud i (stokrát zvětšený)' }] });
      S.plot($('#pwP'), { h: 240, left: 62, tip: false, x, y: { label: 'p [W]', min: -500, max: 1000, step: 250 }, series: [{ data: X.map(t => [t, u(t) * i(t)]), c: 3 }], lines: [{ y: P, c: 2 }] });
      $('#pwOut').innerHTML = `P = ${nv(P, 0, { w: 3 })} W, Q = ${nv(460 * Math.sin(f), 0, { sign: true, w: 4 })} var, S = 460 VA`;
    };
    const v = S.ui.controls(c, [{ id: 'f', label: 'Fázový posuv', min: -90, max: 90, step: 5, value: 45, unit: '°', int: true }], draw);
    draw();
  }
}


/* three-phase power: readings of the two wattmeters in the Aron circuit */
{ const c = $('#arCtl');
  if (c) {
    const cos = x => 2000 * Math.cos(x * Math.PI / 180), n1 = f => cos(f - 30), n2 = f => cos(f + 30), X = S.linspace(-90, 90, 181), ln = (fn, c, label) => ({ data: X.map(f => [f, fn(f)]), c, label });
    const draw = () => {
      const f = v.f, a = n1(f), b = n2(f);
      S.plot($('#arPlot'), { h: 300, left: 62, legend: true, tip: false, x: { label: 'φ [°]', min: -90, max: 90, step: 30 }, y: { label: 'N, P [W]', min: -2000, max: 4000, step: 1000 },
        series: [ln(n1, 1, 'údaj N_1'), ln(n2, 2, 'údaj N_2'), ln(x => n1(x) + n2(x), 3, 'součet P')], lines: [{ x: f, c: 4 }], marks: [[a, 1], [b, 2], [a + b, 3]].map(([y, c]) => ({ x: f, y, shape: 'dot', c })) });
      const o = x => nv(x, 0, { sign: true, w: 5 });
      $('#arOut').innerHTML = `N<sub>1</sub> = ${o(a)} W, N<sub>2</sub> = ${o(b)} W, P = N<sub>1</sub> + N<sub>2</sub> = ${o(a + b)} W`;
    };
    const v = S.ui.controls(c, [{ id: 'f', label: 'Fázový posuv φ', min: -90, max: 90, step: 5, value: 70, unit: '°', int: true }], draw);
    draw();
  }
}

/* Wheatstone bridge: indicator voltage over the decade box; the unknown resistor is 68.2 Ω */
{ const c = $('#wbCtl');
  if (c) {
    const ud = r => 5000 * (100 / 168.2 - 1000 / (r + 1000)), X = S.linspace(600, 760, 81);
    const draw = () => {
      const y = ud(v.r);
      S.plot($('#wbPlot'), { h: 260, left: 62, tip: false, x: { label: 'R_2 [Ω]', min: 600, max: 760, step: 20 }, y: { label: 'napětí [mV]', min: -200, max: 200, step: 100 }, series: [{ data: X.map(r => [r, ud(r)]), c: 1 }], marks: [{ x: v.r, y, shape: 'dot', c: 2 }] });
      $('#wbOut').innerHTML = `Napětí na indikátoru ${nv(y, 1, { sign: true, w: 6 })} mV, R<sub>2</sub>·R<sub>3</sub>/R<sub>4</sub> = ${nv(v.r / 10, 1)} Ω, můstek je ${S.verdict(Math.abs(y) < 0.05, Math.abs(y) < 0.05 ? 'vyvážený' : 'nevyvážený')}`;
    };
    const v = S.ui.controls(c, [{ id: 'r', label: 'Odpor dekády', min: 600, max: 760, step: 1, value: 640, unit: 'Ω', int: true }], draw);
    draw();
  }
}

/* impedance of a real capacitor: 1 µF, 20 mΩ, 20 nH */
{ const el = $('#zfPlot');
  if (el) {
    const F = S.logspace(4, 8, 401), xc = f => 1 / (2 * Math.PI * f * 1e-6), z = f => Math.hypot(0.02, 2 * Math.PI * f * 20e-9 - xc(f));
    S.plot(el, { h: 300, legend: true, x: { label: 'f [Hz]', log: true, min: 1e4, max: 1e8 }, y: { label: '|Z| [Ω]', log: true, min: 0.001, max: 100 }, series: [{ data: F.map(f => [f, z(f)]), c: 1, label: 'skutečný kondenzátor' }, { data: F.map(f => [f, xc(f)]).filter(p => p[1] >= 0.001), c: 2, dash: 'dash', label: 'ideální kondenzátor' }] });
  }
}

/* mutual inductance: aiding and opposing series connection */
{ const c = $('#viCtl');
  if (c) {
    const g = Math.sqrt(96), X = S.linspace(0, 1, 51);
    const draw = () => {
      const M = v.k * g, a = 20 + 2 * M, b = 20 - 2 * M;
      S.plot($('#viPlot'), { h: 260, left: 62, legend: true, tip: false, x: { label: 'k [-]', min: 0, max: 1, step: 0.2 }, y: { label: 'L [mH]', min: 0, max: 40, step: 10 }, series: [{ data: X.map(k => [k, 20 + 2 * k * g]), c: 1, label: 'součet toků L_a' }, { data: X.map(k => [k, 20 - 2 * k * g]), c: 2, label: 'rozdíl toků L_b' }], lines: [{ x: v.k, c: 4 }], marks: [{ x: v.k, y: a, shape: 'dot', c: 1 }, { x: v.k, y: b, shape: 'dot', c: 2 }] });
      $('#viOut').innerHTML = `L<sub>a</sub> = ${nv(a, 1, { w: 4 })} mH, L<sub>b</sub> = ${nv(b, 1, { w: 4 })} mH, M = (L<sub>a</sub> − L<sub>b</sub>)/4 = ${nv(M, 1, { w: 4 })} mH`;
    };
    const v = S.ui.controls(c, [{ id: 'k', label: 'Činitel vazby k', min: 0, max: 1, step: 0.01, value: 0.61 }], draw);
    draw();
  }
}



/* generator output: 2 V set on the display, 50 Ω output resistance */
{ const c = $('#gzCtl');
  if (c) {
    const u = r => 4 * r / (r + 50);
    const draw = () => {
      S.plot($('#gzPlot'), { h: 250, legend: true, tip: false, x: { label: 'R_Z [Ω]', min: 0, max: 500, step: 50 }, y: { label: 'U_2 [V]', min: 0, max: 4, step: 1 }, series: [{ data: S.linspace(0, 500, 251).map(r => [r, u(r)]), c: 1, label: 'skutečné napětí' }, { data: [[0, 2], [500, 2]], c: 2, dash: 'dash', label: 'nastavené napětí' }], marks: [{ x: v.r, y: u(v.r), shape: 'dot', c: 1 }] });
      $('#gzOut').innerHTML = `R<sub>Z</sub> = ${nv(v.r, 0, { w: 3 })} Ω, U<sub>2</sub> = ${nv(u(v.r), 2)} V, rozdíl proti nastavení ${nv((u(v.r) / 2 - 1) * 100, 0, { sign: true, w: 3 })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'r', label: 'Odpor zátěže', min: 10, max: 500, step: 5, value: 200, unit: 'Ω' }], draw);
    draw();
  }
}

/* bench supply: 12 V with current limit */
{ const c = $('#vaCtl');
  if (c) {
    const draw = () => {
      const cc = 12 / v.r > v.i, I = cc ? v.i : 12 / v.r, U = I * v.r, e = Math.min(2.5, 14 / v.r);
      S.plot($('#vaPlot'), { h: 260, legend: true, tip: false, x: { label: 'I [A]', min: 0, max: 2.5, step: 0.5 }, y: { label: 'U [V]', min: 0, max: 14, step: 2 }, series: [{ data: [[0, 12], [v.i, 12], [v.i, 0]], c: 1, label: 'zdroj' }, { data: [[0, 0], [e, e * v.r]], c: 2, dash: 'dash', label: 'zátěž' }], marks: [{ x: I, y: U, shape: 'dot', c: 4 }] });
      $('#vaOut').innerHTML = `U = ${nv(U, 2, { w: 5 })} V, I = ${nv(I, 2)} A, pracuje jako <b class="nv">${cc ? 'zdroj proudu' : 'zdroj napětí'}</b>`;
    };
    const v = S.ui.controls(c, [{ id: 'r', label: 'Odpor zátěže', min: 2, max: 50, step: 0.5, value: 20, unit: 'Ω' }, { id: 'i', label: 'Omezení proudu', min: 0.3, max: 2, step: 0.1, value: 1, unit: 'A' }], draw);
    draw();
  }
}

/* analog function generator: comparator ±5 V, integrator with C = 10 nF, thresholds ±5 V → T = 4RC */
{ const c = $('#fgCtl');
  if (c) {
    const draw = () => {
      const T = 4 * v.r * 0.01, sq = [], tr = [];
      for (let k = 0; k * T / 2 < 2; k++) {
        const a = k * T / 2, b = a + T / 2, s = k % 2 ? -1 : 1, e = Math.min(b, 2);
        sq.push([a, 5 * s], [e, 5 * s]);
        tr.push([a, 5 * s], [e, 5 * s * (1 - 4 * (e - a) / T)]);
      }
      S.plot($('#fgPlot'), { h: 250, legend: true, tip: false, x: { label: 't [ms]', min: 0, max: 2, step: 0.5 }, y: { label: 'u [V]', min: -6, max: 6, step: 2 }, series: [{ data: sq, c: 2, label: 'komparátor' }, { data: tr, c: 1, label: 'integrátor' }] });
      $('#fgOut').innerHTML = `Perioda ${nv(T, 2)} ms, kmitočet ${nv(1 / T, 2)} kHz`;
    };
    const v = S.ui.controls(c, [{ id: 'r', label: 'Odpor R₁', min: 5, max: 50, step: 0.5, value: 20, unit: 'kΩ' }], draw);
    draw();
  }
}

/* DDS: 5-bit phase accumulator, clock 3.2 MHz */
{ const c = $('#ddCtl');
  if (c) {
    const draw = () => {
      const K = v.k, X = Array.from({ length: 33 }, (_, i) => i), x = { min: 0, max: 32, step: 4 }, sin = p => Math.sin(2 * Math.PI * p / 32);
      S.plot($('#ddA'), { h: 190, tip: false, left: 62, x, y: { label: 'akumulátor [-]', min: 0, max: 32, step: 8 }, series: [{ data: X.map(i => [i, K * i % 32]), c: 2, step: true }] });
      S.plot($('#ddB'), { h: 230, tip: false, left: 62, legend: true, x: { ...x, label: 'takt [-]' }, y: { label: 'u [-]', min: -1.2, max: 1.2, step: 0.4 }, series: [{ data: X.map(i => [i, sin(K * i)]), c: 1, step: true, label: 'D/A převodník' }, { data: S.linspace(0, 32, 641).map(t => [t, sin(K * (t - 0.5))]), c: 3, dash: 'dash', label: 'za dolní propustí' }] });
      $('#ddOut').innerHTML = `Δφ = ${nv(K, 0, { w: 2 })}, vzorků na periodu ${nv(32 / K, 1, { w: 4 })}, f<sub>0</sub> = ${nv(K / 10, 1)} MHz`;
    };
    const v = S.ui.controls(c, [{ id: 'k', label: 'Δφ v delta registru', min: 1, max: 12, step: 1, value: 2, int: true }], draw);
    draw();
  }
}

/* PLL: second-order response of the output frequency to a change of N (damping 0.6) */
{ const c = $('#plCtl');
  if (c) {
    const z = 0.6, w = 0.06, wd = w * Math.sqrt(1 - z * z), h = t => t < 0 ? 0 : 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t));
    const draw = () => {
      S.plot($('#plPlot'), { h: 260, legend: true, tip: false, x: { label: 't [µs]', min: 0, max: 200, step: 20 }, y: { label: 'f_{out} [MHz]', min: 0, max: 25, step: 5 }, series: [{ data: [[0, 10], [20, 10], [20, v.n], [200, v.n]], c: 2, dash: 'dash', label: 'požadovaný kmitočet' }, { data: S.linspace(0, 200, 401).map(t => [t, 10 + (v.n - 10) * h(t - 20)]), c: 1, label: 'výstup VCO' }] });
      $('#plOut').innerHTML = `Po ustálení f<sub>out</sub> = ${nv(v.n, 0, { w: 2 })} MHz, za děličem N ${nv(1, 0)} MHz`;
    };
    const v = S.ui.controls(c, [{ id: 'n', label: 'Dělič N', min: 5, max: 20, step: 1, value: 16, int: true }], draw);
    draw();
  }
}

/* pulse generator: trigger → delay → width; trapezoidal pulse with its times */
{ const el = $('#puW');
  if (el) S.wave(el, { labelW: 110, cell: 30, alt: 'Pulzní generátor: spouštěcí impulz spustí zpoždění, jeho konec spustí výstupní impulz', signals: [{ name: 'spuštění', d: '010000001000' }, { name: 'zpoždění', d: '011000001100', c: 2 }, { name: 'výstup', d: '000111000011', c: 3 }] });
  const p = $('#puPlot');
  if (p) S.plot(p, { h: 260, tip: false, x: { label: 't [µs]', min: 0, max: 8, step: 1 }, y: { label: 'u [V]', min: 0, max: 6, step: 1 },
    series: [{ data: [[0, 0], [1, 0], [2, 5], [5, 5], [6.5, 0], [8, 0]], c: 1 }, { data: [[1.1, 0.5], [1.9, 0.5]], c: 2 }, { data: [[5.15, 0.5], [6.35, 0.5]], c: 2 }, { data: [[1.9, 0.5], [1.9, 4.5]], c: 2, dash: 'dot' }, { data: [[5.15, 0.5], [5.15, 4.5]], c: 2, dash: 'dot' }, { data: [[1.5, 2.5], [5.75, 2.5]], c: 3 }],
    marks: [{ x: 1.1, y: 0.5, shape: 'dot', c: 2 }, { x: 1.9, y: 4.5, shape: 'dot', c: 2 }, { x: 5.15, y: 4.5, shape: 'dot', c: 2 }, { x: 6.35, y: 0.5, shape: 'dot', c: 2 }],
    notes: [{ x: 1.9, y: 1, text: 'náběh', c: 2, anchor: 'start', dx: 8 }, { x: 5.15, y: 1, text: 'sestup', c: 2, anchor: 'end', dx: -8 }, { x: 3.6, y: 2.8, text: 'šířka', c: 3, anchor: 'middle' }] });
}

/* 4-bit shift register, feedback Q3 xor Q4 */
{ const c = $('#lrCtl');
  if (c) {
    const st = [[1, 0, 0, 0]];
    for (let i = 0; i < 18; i++) { const q = st[i]; st.push([q[2] ^ q[3], q[0], q[1], q[2]]); }
    const draw = () => {
      const q = st[v.k];
      S.wave($('#lrW'), { labelW: 80, cell: 26, tick: 'takt', every: 3, alt: 'Výstup posuvného registru po taktech', signals: [{ name: 'výstup', d: st.map((s, i) => i <= v.k ? s[3] : ' ').join('') }], marks: [{ at: 15, label: 'opakování' }] });
      $('#lrOut').innerHTML = `Stav Q<sub>1</sub>Q<sub>2</sub>Q<sub>3</sub>Q<sub>4</sub> = <b class="nv">${q.join('')}</b>, součet mod 2: ${nv(q[2], 0)} + ${nv(q[3], 0)} → ${nv(q[2] ^ q[3], 0)}, další stav <b class="nv">${st[v.k + 1].join('')}</b>`;
    };
    const v = S.ui.controls(c, [{ id: 'k', label: 'Takt', min: 0, max: 17, step: 1, value: 3, int: true }], draw);
    draw();
  }
}

/* hysteresis model: two shifted tanh branches that meet at ±Hm */
const hyst = (Hm, Hc, a) => { const B = 1.2, d = (Math.tanh((Hm + Hc) / a) - Math.tanh((Hm - Hc) / a)) / 2, dn = H => B * (Math.tanh((H + Hc) / a) - d); return { dn, up: H => -dn(-H), first: H => dn(Hm) * Math.tanh(H / a) / Math.tanh(Hm / a) }; };

/* tracing the initial curve and one full loop */
{ const c = $('#hyCtl');
  if (c) {
    const Hm = 400, m = hyst(Hm, 80, 150);
    const at = p => { const s = p / 20; if (s <= 1) return [Hm * s, m.first(Hm * s)]; if (s <= 3) { const H = Hm * (2 - s); return [H, m.dn(H)]; } const H = Hm * (s - 4); return [H, m.up(H)]; };
    let hc = 0; while (m.dn(-hc) > 0) hc += 0.1;
    const draw = () => {
      const [H, B] = at(v.p), P = S.linspace(0, v.p, Math.max(2, Math.ceil(v.p * 4)));
      S.plot($('#hyPlot'), { h: 300, legend: true, tip: false, x: { label: 'H [A/m]', min: -440, max: 440, step: 200 }, y: { label: 'B [T]', min: -1.5, max: 1.5, step: 0.5 },
        series: [{ data: P.filter(p => p <= 20).concat(v.p > 20 ? [20] : []).map(at), c: 3, label: 'prvotní magnetizace' }, { data: v.p > 20 ? [20].concat(P.filter(p => p > 20)).map(at) : [[0, 0], [0, 0]], c: 1, label: 'smyčka' }],
        marks: [{ x: 0, y: m.dn(0), shape: 'o', c: 4 }, { x: -hc, y: 0, shape: 'o', c: 4 }, { x: H, y: B, shape: 'dot', c: 2 }],
        notes: [{ x: 0, y: m.dn(0), text: 'B_r', c: 4, anchor: 'end', dx: -10, dy: -8 }, { x: -hc, y: 0, text: '−H_c', c: 4, anchor: 'end', dx: -8, dy: -8 }] });
      $('#hyOut').innerHTML = `H = ${nv(H, 0, { sign: true, w: 4 })} A/m, B = ${nv(B, 2, { sign: true })} T`;
    };
    const v = S.ui.controls(c, [{ id: 'p', label: 'Postup magnetování', min: 0, max: 100, step: 1, value: 40, unit: '%' }], draw);
    draw();
  }
  const loop = (id, Hc, a) => { const el = $(id); if (!el) return; const m = hyst(400, Hc, a), X = S.linspace(-400, 400, 201); S.plot(el, { h: 230, tip: false, x: { label: 'H [-]', min: -400, max: 400, ticks: [0] }, y: { label: 'B [T]', min: -1.5, max: 1.5, step: 0.5 }, series: [{ data: X.map(h => [h, m.dn(h)]).reverse().concat(X.map(h => [h, m.up(h)])), c: 1 }] }); };
  loop('#hyS', 15, 90); loop('#hyH', 220, 70);
}

/* ranges of the magnetic sensors */
{ const el = $('#mgR'), N = ['', 'AMR', 'Hall', 'fluxgate', 'cívka'];
  if (el) S.plot(el, { h: 230, left: 80, tip: false, x: { label: 'B [T]', log: true, min: 1e-10, max: 100 }, y: { min: 0.4, max: 4.6, ticks: [1, 2, 3, 4], fmt: y => N[y] },
    series: [[1e-6, 1e-2, 1], [1e-3, 30, 2], [1e-10, 2e-4, 3], [1e-7, 10, 4]].map(([a, b, y]) => ({ data: [[a, y], [b, y]], c: y })), marks: [[1e-6, 1e-2, 1], [1e-3, 30, 2], [1e-10, 2e-4, 3], [1e-7, 10, 4]].flatMap(([a, b, y]) => [{ x: a, y, shape: 'dot', c: y }, { x: b, y, shape: 'dot', c: y }]), lines: [{ x: 5e-5, c: 5 }] });
}

/* rotating coil: 300 turns, diameter 20 mm */
{ const c = $('#rcCtl');
  if (c) {
    const A = Math.PI * 0.02 ** 2 / 4;
    const draw = () => {
      const f = v.n / 60, U = 300 * 2 * Math.PI * f * A * v.b / 1000;
      S.plot($('#rcPlot'), { h: 250, tip: false, x: { label: 't [ms]', min: 0, max: 100, step: 20 }, y: { label: 'u [V]', min: -1.5, max: 1.5, step: 0.5 }, series: [{ data: S.linspace(0, 100, 801).map(t => [t, U * Math.sin(2 * Math.PI * f * t / 1000)]), c: 1 }] });
      $('#rcOut').innerHTML = `f = ${nv(f, 1, { w: 4 })} Hz, U<sub>max</sub> = ${nv(U, 2)} V, U<sub>ef</sub> = ${nv(U / Math.SQRT2, 2)} V`;
    };
    const v = S.ui.controls(c, [{ id: 'n', label: 'Otáčky', min: 900, max: 3000, step: 50, value: 1500, unit: 'ot/min', int: true }, { id: 'b', label: 'Indukce B', min: 20, max: 50, step: 1, value: 40, unit: 'mT' }], draw);
    draw();
  }
}

/* two-core fluxgate: tanh cores excited in opposition, common pick-up coil */
{ const c = $('#fxCtl');
  if (c) {
    const T = S.linspace(0, 2, 401), k = 1.5, h = t => 2 * Math.sin(2 * Math.PI * t), sech2 = x => 1 / Math.cosh(x) ** 2;
    const draw = () => {
      const a = t => Math.tanh(k * (v.h + h(t))), b = t => Math.tanh(k * (v.h - h(t))), u = t => -2 * k * Math.cos(2 * Math.PI * t) * (sech2(k * (v.h + h(t))) - sech2(k * (v.h - h(t)))), x = { min: 0, max: 2, step: 0.5 };
      S.plot($('#fxA'), { h: 230, left: 62, legend: true, tip: false, x, y: { label: 'tok [-]', min: -2, max: 2, step: 1 }, series: [{ data: T.map(t => [t, a(t)]), c: 1, dash: 'dash', label: 'jádro 1' }, { data: T.map(t => [t, b(t)]), c: 3, dash: 'dash', label: 'jádro 2' }, { data: T.map(t => [t, a(t) + b(t)]), c: 2, label: 'součet' }] });
      S.plot($('#fxB'), { h: 200, left: 62, tip: false, x: { ...x, label: 'čas [perioda buzení]' }, y: { label: 'napětí [-]', min: -3, max: 3, step: 1 }, series: [{ data: T.map(t => [t, u(t)]), c: 4 }] });
      $('#fxOut').innerHTML = `Vnější pole ${nv(v.h, 2, { sign: true })}, rozkmit napětí ${nv(2 * Math.max(...T.map(t => Math.abs(u(t)))), 2)}`;
    };
    const v = S.ui.controls(c, [{ id: 'h', label: 'Vnější pole', min: -0.6, max: 0.6, step: 0.05, value: 0.3 }], draw);
    draw();
  }
}

/* AMR: resistance over the angle between current and magnetisation */
{ const el = $('#amP');
  if (el) { const r = x => 3 * Math.cos(x * Math.PI / 180) ** 2;
    S.plot(el, { h: 240, tip: false, x: { label: 'θ [°]', min: -100, max: 100, ticks: [-90, -45, 0, 45, 90] }, y: { label: 'změna odporu [%]', min: 0, max: 4, step: 1 }, areas: [{ x0: 30, x1: 60, c: 2 }], series: [{ data: S.linspace(-100, 100, 201).map(x => [x, r(x)]), c: 1 }], marks: [{ x: 45, y: r(45), shape: 'dot', c: 2 }], notes: [{ x: 45, y: 3.4, text: 'přímková oblast', c: 2, anchor: 'middle' }] }); }
}
}
