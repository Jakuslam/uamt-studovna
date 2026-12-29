/* Glossary: key = exact form in the text. */
{
const G = {
  'mezosynchronní': 'Signál se stejným kmitočtem jako naše hodiny, ale s neznámým fázovým posunem.',
  'Mezosynchronní': 'Signál se stejným kmitočtem jako naše hodiny, ale s neznámým fázovým posunem.',
  'IEC': 'Mezinárodní elektrotechnická komise – její norma 60617 kreslí hradla jako obdélníky se symbolem (&, ≥1, =1).',
  'ANSI': 'Americký normalizační institut – značky hradel s různým tvarem těla.',
  'TTL': 'Transistor–transistor logic – logické obvody s bipolárními tranzistory, napájení 5 V.',
  'VHDL': 'VHSIC Hardware Description Language – jazyk pro popis číslicových obvodů.',
  'ÚDNF': 'Úplná disjunktní normální forma – součet mintermů z řádků, kde je funkce 1.',
  'ÚKNF': 'Úplná konjunktní normální forma – součin maxtermů z řádků, kde je funkce 0.',
  'SOP': 'Sum of products – součtový tvar (součet součinů).',
  'POS': 'Product of sums – součinový tvar (součin součtů).'
};
const same = (text, ...keys) => { for (const k of keys) G[k] = text };
same('Součin všech proměnných funkce (přímých nebo negovaných). Hodnotu 1 má v jediném řádku tabulky.', 'minterm', 'mintermu', 'mintermy', 'mintermů', 'Minterm');
same('Součet všech proměnných funkce (přímých nebo negovaných). Hodnotu 0 má v jediném řádku tabulky.', 'maxterm', 'maxtermu', 'maxtermy', 'maxtermů', 'Maxterm');
same('Pravidlo a + a = a a také a · a = a.', 'idempotence', 'idempotenci', 'Idempotence');
same('Číslo řádku pravdivostní tabulky: vstupy přečtené jako binární číslo.', 'stavový index', 'stavovým indexem');
same('Obvod bez paměti – výstup určují jen současné vstupy.', 'kombinační obvod', 'kombinačního obvodu', 'kombinačních obvodech');
same('Minimální disjunktní normální forma – nejkratší součtový tvar, v mapě smyčky jedniček.', 'MDNF');
same('Minimální konjunktní normální forma – nejkratší součinový tvar, v mapě smyčky nul.', 'MKNF');
same('Součin, který vznikl spojením mintermů a kterému chybí některé proměnné. Kde je 1, je i funkce 1.', 'implikant', 'implikantu', 'implikanty', 'implikantů');
same('Součet, který vznikl spojením maxtermů a kterému chybí některé proměnné. Kde je 0, je i funkce 0.', 'inhibent', 'inhibentu', 'inhibenty');
same('Kód, ve kterém se sousední hodnoty liší v jediném bitu: 00, 01, 11, 10.', 'Grayův kód', 'Grayově kódu', 'Grayova kódu');
same('Binárně kódovaná desítková číslice: 0 až 9 ve čtyřech bitech.', 'BCD');
same('Kód, ve kterém je aktivní nejvýš jeden z N vodičů (one-hot).', '1 z N', 'one-hot');
same('Multiplexor – číslicový přepínač, adresa vybírá datový vstup.', 'MUX', 'MX');
same('Demultiplexor – adresa vybírá výstup, na který jde datový vstup.', 'DMX', 'DX');
same('Povolovací vstup. Dokud není aktivní, jsou výstupy neaktivní.', 'enable');
same('Hodnota adresy určí, který datový vstup nebo výstup se vybere.', 'adresové vstupy', 'adresových vstupů');
same('Zápis záporných čísel, ve kterém má nejvyšší bit zápornou váhu. Opačné číslo: neguj bity a přičti 1.', 'dvojkový doplněk', 'Dvojkový doplněk', 'dvojkovém doplňku', 'dvojkovým doplňkem', 'dvojkového doplňku');
same('Výsledek se nevešel do rozsahu čísel se znaménkem. Pozná se podle rozdílu dvou nejvyšších přenosů.', 'přetečení', 'Přetečení');
same('Poloviční sčítačka (half adder) – sečte dva bity, přenos zdola nemá.', 'HA', 'poloviční sčítačka');
same('Úplná sčítačka (full adder) – sečte dva bity a přenos z nižšího řádu.', 'FA', 'úplná sčítačka', 'úplných sčítaček', 'Úplnou sčítačku');
same('Sčítačka s postupným přenosem: přenos prochází všemi stupni po řadě.', 'ripple-carry');
same('Carry look-ahead – generátor přenosů, počítá všechny přenosy přímo ze vstupů.', 'CLA');
same('Doplňkové tranzistory P-MOS a N-MOS: jedna síť táhne výstup k napájení, druhá k zemi, v ustáleném stavu nikdy obě (při přepínání krátce vedou obě).', 'CMOS');
same('Dioda a tranzistor – starší logické obvody, diody tvoří funkci a tranzistor neguje.', 'DTL');
same('Výstup se dvěma tranzistory nad sebou: horní dává 1, dolní 0.', 'totem-pole', 'Totem-pole', 'push-pull');
same('Výstup jen s dolním tranzistorem: umí 0, nebo vodič pustit. U MOS open drain.', 'otevřený kolektor', 'Otevřený kolektor', 'otevřeným kolektorem', 'otevřeného kolektoru', 'open collector', 'open drain');
same('Rezistor na napájení, který drží vodič v 1, když ho nikdo nestahuje k zemi.', 'pull-up', 'pull-up rezistor');
same('Logický součin vzniklý pouhým spojením výstupů s otevřeným kolektorem.', 'montážní součin', 'Montážní součin', 'wired-AND');
same('Výstup je odpojený a o napětí na vodiči nerozhoduje.', 'vysoké impedance', 'vysoká impedance');
same('Statická paměť s přímým adresováním, data drží bez obnovování.', 'SRAM');
same('Dvouvodičová sběrnice (data SDA, hodiny SCL) s otevřenými kolektory a pull-up rezistory.', 'I²C');
same('Potvrzení příjemce: v devátém taktu stáhne SDA na 0.', 'ACK');
same('Vstupně-výstupní buňka na vývodu FPGA.', 'IOB');
same('Krátký falešný impuls na výstupu, který vzniká během přechodu.', 'glitch', 'glitche', 'Glitch');
same('Vstupní změna, při které může na výstupu vzniknout falešný impuls.', 'hazard', 'hazardy', 'hazardu', 'hazardů');
same('Přidaný term A·B k výrazu x̄A + xB. Funkci nezmění, ale odstraní statický hazard při změně x.', 'konsensus', 'konsensem', 'konsensuální term', 'Konsensus');
same('Klopné obvody se společnými hodinami, které uloží hodnotu na hraně hodin.', 'registr', 'registru', 'Registr');
same('Vyhledávací tabulka v FPGA: malá paměť, ve které je uložená pravdivostní tabulka funkce.', 'LUT');
same('Programovatelný logický obvod, společný název pro PAL, PLA, GAL, CPLD a FPGA.', 'PLD');
same('Programmable Array Logic: programovatelné pole AND, pevné pole OR.', 'PAL');
same('Programmable Logic Array: programovatelná obě pole, zapojení určí výrobce.', 'PLA');
same('Field-Programmable Logic Array: PLA, kterou jednou naprogramuje uživatel.', 'FPLA');
same('Generic Array Logic: PAL s makrobuňkami, lze ho mazat a znovu programovat.', 'GAL');
same('Complex PLD: několik bloků podobných GAL kolem propojovací matice.', 'CPLD');
same('Field-Programmable Gate Array: programovatelné tabulky LUT, klopné obvody a spoje mezi nimi.', 'FPGA');
same('Zákaznický obvod vyrobený pro jednu aplikaci.', 'ASIC');
same('Klopný obvod a volba výstupu za polem AND–OR.', 'makrobuňka', 'makrobuňky', 'makrobuňkami', 'Makrobuňka');
same('Seznam obvodových prvků a jejich spojů, výsledek syntézy.', 'netlist', 'netlistu');
same('Posloupnost bitů, která nastaví celé FPGA.', 'bitstream', 'bitstreamu', 'Bitstream');
same('One-Time Programmable: naprogramovat jde jen jednou.', 'OTP');
same('Popis vývodů obvodu ve VHDL: jména, směry a typy portů.', 'entita', 'entity', 'Entita', 'entitu');
same('Popis vnitřku obvodu ve VHDL, patří k jedné entitě.', 'architektura', 'architektury', 'architektuře', 'Architektura');
same('Funkce, která z hodnot více zdrojů jednoho signálu určí jednu.', 'rozlišovací funkce', 'rozlišovací funkci', 'Rozlišovací funkce', 'rozlišovací funkcí');
same('Zápis hodnoty pole nebo záznamu výčtem prvků v závorce.', 'agregát', 'Agregát');
same('Entita vložená do jiného obvodu jako součástka, má vlastní jméno (návěští).', 'instance', 'instanci', 'instancí');
same('Entita bez portů, která v simulaci budí testovaný obvod a kontroluje jeho výstupy.', 'testbench', 'Testbench', 'testbenche', 'testbenchi');
same('Device Under Test: obvod, který testbench zkouší.', 'DUT');
same('Register Transfer Level: popis datových cest mezi registry.', 'RTL');
same('Záchytný registr řízený úrovní. Při nechtěném vzniku znamená, že výstup není určený pro všechny kombinace vstupů.', 'latch');
same('Stav, kdy výstup klopného obvodu visí mezi 0 a 1 a po neznámé době spadne náhodně na jednu z nich.', 'metastabilita', 'metastabilitu', 'metastability', 'metastabilní', 'metastabilitě');
same('Doba před hranou hodin, po kterou už musí být vstup ustálený (setup).', 'předstih', 'předstihu', 'Předstih');
same('Doba po hraně hodin, po kterou se vstup ještě nesmí změnit (hold).', 'přesah', 'přesahu', 'Přesah');
same('Dva klopné obvody za sebou na asynchronním vstupu, první má takt na ustálení.', 'dvojitý vzorkovač', 'Dvojitý vzorkovač', 'dvojitým vzorkovačem');
same('Zapojení ze dvou latchů s opačným řízením, ze kterého vznikne řízení hranou.', 'master–slave');
same('Seznam signálů za slovem PROCESS. Změna kteréhokoli z nich proces v simulaci spustí.', 'citlivostní seznam', 'citlivostním seznamu', 'citlivostního seznamu', 'Citlivostní seznam', 'citlivostním seznamem');
same('Nekonečně krátký krok simulace: naplánované hodnoty začnou platit, čas se ale neposune.', 'delta krok', 'delta kroky', 'delta krocích');
same('Signál, do kterého se nic nepřiřadilo, si nechá starou hodnotu. Obvod na to potřebuje latch nebo klopný obvod.', 'implicitní paměť', 'implicitní paměti', 'Implicitní paměť');
same('Linear-Feedback Shift Register: posuvný registr, do kterého se vrací XOR vybraných bitů.', 'LFSR');
same('Posuvný registr s negovaným posledním bitem na vstupu, N bitů dá 2N stavů.', 'Johnsonův čítač', 'Johnsonova čítače');
same('Posuvný registr, jehož poslední bit se vrací na vstup, takže obsah obíhá dokola.', 'kruhový registr', 'Kruhový registr');
same('Nepracovní stav je takový, do kterého se obvod při správné činnosti nedostane, jen poruchou nebo po zapnutí.', 'nepracovní stavy', 'nepracovní stav', 'Nepracovní stavy', 'nepracovních stavů');
same('Počet stavů, po kterých se cyklus čítače opakuje.', 'modulo', 'Modulo', 'modula');
same('Clock enable: povolení, bez něj obvod hranu hodin ignoruje.', 'CE');
same('Terminal count: čítač je na své nejvyšší hodnotě.', 'TC');
same('Clock enable output: čítač na příští hraně přeteče. Vede na CE dalšího řádu.', 'CEO');
same('Pulzně šířková modulace: stálý kmitočet, informaci nese šířka impulsu.', 'PWM');
same('Poměr doby zapnutí k celé periodě.', 'střída', 'střídy', 'střídu', 'Střída');
same('First In, First Out: fronta, ze které se čte ve stejném pořadí, v jakém se do ní zapsalo.', 'FIFO');
same('Automat, jehož výstup závisí jen na stavu.', 'Moore', 'Moora', 'Mooreův', 'Mooreova automatu', 'Mooreovu automatu');
same('Automat, jehož výstup závisí na stavu i na současném vstupu.', 'Mealy', 'Mealyho');
same('Automat bez vstupu, příští stav závisí jen na současném.', 'autonomní', 'Autonomní automat');
same('Signály na vstupech klopných obvodů (D, T, J, K), které určují příští stav.', 'budicí signály', 'budicí signál', 'budicích signálů', 'budicími signály');
same('Graf automatu: kroužky jsou stavy, šipky přechody.', 'stavový diagram', 'Stavový diagram', 'stavového diagramu');
same('Současná změna dvou stavových signálů, jejíž výsledek závisí na tom, který je rychlejší.', 'závod', 'race');
same('Stavy, které žádná vstupní posloupnost nerozliší podle výstupů, takže je jde sloučit.', 'ekvivalentní stavy', 'Ekvivalentní stavy', 'ekvivalentních stavů');
same('Shoda dvou stavů neúplně určeného automatu všude, kde jsou oba určené.', 'pseudoekvivalence', 'Pseudoekvivalence', 'pseudoekvivalentní');
same('Kód, ve kterém je v každém stavu právě jedna jednička.', '1 z N', 'one-hot');
same('Kód, ve kterém jsou v každém stavu právě dvě jedničky.', '2 z N', 'two-hot');
same('Vložení registru do cesty signálu, typicky na výstup automatu, aby se měnil jen na hraně.', 'pipelining', 'Pipelining');
same('Aritmeticko-logická jednotka: část procesoru, která počítá.', 'ALU');
Studovna.glossary = G;
}
