/* Drill questions. add(topic, state-exam topic 0/1, weight, guide anchor, generator) – see CONTRIBUTING.md. */
{
const { R, pick, shuf, sample, S, SA, M, MT, NU, OR, tfPool, svg, add, topics, sections } = Studovna.drill;

topics({ funkce: 'Logické funkce', minimalizace: 'Minimalizace', hazardy: 'Hazardy', bloky: 'Kombinační bloky', aritmetika: 'Aritmetika', sbernice: 'Výstupy a sběrnice', pld: 'Programovatelné obvody', vhdl: 'Základy VHDL', popis: 'Popis obvodů ve VHDL', klopne: 'Klopné obvody', procesy: 'Procesy ve VHDL', registry: 'Posuvné registry', citace: 'Čítače', automaty: 'Konečné automaty', upravy: 'Úpravy automatů' });
sections({
  'funkce-urovne': 'Pásma napětí, druhy obvodů', 'funkce-hradla': 'Logická funkce a hradla', 'funkce-algebra': 'Booleova algebra', 'funkce-kontakty': 'Kontaktní schéma',
  'funkce-zapis': 'Zápis funkce', 'funkce-udnf': 'Úplné normální formy', 'funkce-nand': 'Převod na NAND a NOR',
  'minimalizace-algebra': 'Princip minimalizace', 'minimalizace-mapa': 'Karnaughova mapa', 'minimalizace-smycky': 'Smyčky v mapě', 'minimalizace-dc': 'Neurčené stavy', 'minimalizace-qm': 'Quine–McCluskey',
  'hazardy-zpozdeni': 'Zpoždění a délka cesty', 'hazardy-setrvacne': 'Setrvačné a dopravní zpoždění', 'hazardy-glitch': 'Vznik falešného impulsu', 'hazardy-druhy': 'Druhy hazardů', 'hazardy-dynamicky': 'Dynamický hazard', 'hazardy-mapa': 'Statický hazard v mapě', 'hazardy-konsensus': 'Rozklad a konsensus', 'hazardy-potlaceni': 'Potlačení hazardů',
  'bloky-dekoder': 'Dekodér', 'bloky-mux': 'Multiplexor a demultiplexor', 'bloky-funkce': 'Funkce multiplexorem a dekodérem', 'bloky-posouvac': 'Posouvač', 'bloky-koder': 'Prioritní kodér', 'bloky-komparator': 'Komparátor', 'bloky-prevodnik': 'Převodník kódu a displej',
  'aritmetika-doplnek': 'Dvojkový doplněk', 'aritmetika-preteceni': 'Přenos a přetečení', 'aritmetika-scitacka': 'Sčítačka', 'aritmetika-odcitacka': 'Sčítačka a odčítačka', 'aritmetika-cla': 'Generátor přenosů', 'aritmetika-nasobeni': 'Násobení',
  'sbernice-cmos': 'Hradla CMOS', 'sbernice-dtl': 'DTL a TTL', 'sbernice-kolektor': 'Otevřený kolektor', 'sbernice-pullup': 'Pull-up rezistor', 'sbernice-tristav': 'Třístavový výstup', 'sbernice-pripojeni': 'Připojení na sběrnici', 'sbernice-sram': 'Čtení a zápis SRAM', 'sbernice-i2c': 'Sběrnice I²C', 'sbernice-iob': 'Vstupně-výstupní buňka',
  'pld-vyvoj': 'Druhy obvodů', 'pld-pole': 'PROM, PAL a PLA', 'pld-fpga': 'CPLD a FPGA', 'pld-lut': 'LUT', 'pld-navrh': 'Postup návrhu', 'pld-simulace': 'Simulace a soubor .xdc', 'pld-xdc': 'Soubor .xdc',
  'vhdl-stavba': 'Entita, architektura, objekty', 'vhdl-zapis': 'Jména a literály', 'vhdl-typy': 'Datové typy', 'vhdl-logic': 'Hodnoty std_logic', 'vhdl-operatory': 'Operátory a vektory', 'vhdl-konverze': 'Převody typů', 'vhdl-atributy': 'Atributy',
  'popis-soubezne': 'Souběžné příkazy', 'popis-styly': 'Styly popisu', 'popis-hierarchie': 'Hierarchie a PORT MAP', 'popis-generic': 'GENERIC a GENERATE', 'popis-testbench': 'Testbench',
  'klopne-rs': 'Klopný obvod RS', 'klopne-hladinove': 'Latch', 'klopne-hranove': 'Řízení hranou', 'klopne-reset': 'Asynchronní a synchronní vstupy', 'klopne-jkt': 'JK a T', 'klopne-budici': 'Budicí tabulky a rovnice', 'klopne-metastabilita': 'Předstih a přesah', 'klopne-fmax': 'Nejvyšší kmitočet hodin', 'klopne-vzorkovac': 'Metastabilita a vzorkovač', 'klopne-hrany': 'Detekce hrany',
  'procesy-proces': 'Proces a citlivostní seznam', 'procesy-prirazeni': 'Odložené a okamžité přiřazení', 'procesy-prikazy': 'Sekvenční příkazy', 'procesy-peti': 'Jeden obvod pěti zápisy', 'procesy-latch': 'Implicitní paměť', 'procesy-sablony': 'Šablony klopných obvodů', 'procesy-vzorkovac': 'Klopné obvody z přiřazení', 'procesy-funkce': 'Funkce a procedura', 'procesy-baliky': 'Balík',
  'registry-posuvny': 'Posuvný registr', 'registry-cas': 'Časové podmínky registru', 'registry-varianty': 'Registr ve VHDL', 'registry-zpetna': 'Registry se zpětnou vazbou', 'registry-johnson': 'Johnsonův čítač', 'registry-lfsr': 'LFSR', 'registry-galois': 'Fibonacci a Galois',
  'citace-druhy': 'Modulo a počet klopných obvodů', 'citace-asynchronni': 'Asynchronní čítač', 'citace-mezistavy': 'Mezistavy a zpoždění', 'citace-synchronni': 'Návrh synchronního čítače', 'citace-modulo': 'Zkrácení cyklu', 'citace-kaskada': 'Kaskáda čítačů', 'citace-delicka': 'Dělička kmitočtu', 'citace-vratny': 'Vratný čítač', 'citace-gray': 'Grayův čítač', 'citace-pwm': 'PWM',
  'automaty-pojmy': 'Pojmy a druhy automatů', 'automaty-huffman': 'Huffmanův model', 'automaty-funkce': 'Funkce automatu', 'automaty-typy': 'Moore a Mealy', 'automaty-diagram': 'Stavový diagram', 'automaty-dve': 'Dvě posloupnosti', 'automaty-tabulky': 'Tabulky a rovnice', 'automaty-navrh': 'Návrh automatu', 'automaty-vhdl': 'Automat ve VHDL',
  'upravy-ekvivalence': 'Ekvivalentní stavy', 'upravy-k': 'Dělení stavů do skupin', 'upravy-pseudo': 'Pseudoekvivalence', 'upravy-prevody': 'Převody Moore a Mealy', 'upravy-kodovani': 'Kódování stavů', 'upravy-pipeline': 'Registr na výstupu', 'upravy-citac': 'Priorita řídicích vstupů', 'upravy-nula': 'Vstupy aktivní v nule'
});

/* ---------- helpers ---------- */
/* Czech plural: 1 bit, 2 bity, 5 bitů */
const pl = (n, one, few, many) => `${n} ${n === 1 ? one : n > 1 && n < 5 ? few : many}`;
const plB = n => pl(n, 'bit', 'bity', 'bitů'), plK = n => pl(n, 'klopný obvod', 'klopné obvody', 'klopných obvodů'), plS = n => pl(n, 'stav', 'stavy', 'stavů');
const T = s => `\\(${s}\\)`, N = (s, n) => n ? `\\overline{${s}}` : s;
const bits = (s, n) => [...Array(n)].map((_, i) => s >> (n - 1 - i) & 1);
const odd = a => a.filter(Boolean).length % 2 === 1;
const GATE = { and: a => a.every(Boolean), or: a => a.some(Boolean), xor: odd, nand: a => !a.every(Boolean), nor: a => !a.some(Boolean), xnor: a => !odd(a) };
const RULE = { and: 'všechny vstupy 1', or: 'aspoň jeden vstup 1', nand: 'aspoň jeden vstup 0', nor: 'všechny vstupy 0', xor: 'lichý počet jedniček', xnor: 'sudý počet jedniček' };
const gateFig = (g, n = 2, iec = true) => svg(`<use href="#sch-${g}${n > 2 ? n : ''}${iec ? '-iec' : ''}" x="0" y="0"/>`, '-10 -36 80 72', 150).replace('<svg ', '<svg class="sch" ');
const truth = (names, y) => `<table class="truth"><thead><tr>${names.map(x => `<th>${T(x)}</th>`).join('')}<th class="sep">y</th></tr></thead><tbody>${y.map((v, s) => `<tr>${bits(s, names.length).map(b => `<td>${b}</td>`).join('')}<td class="sep">${v}</td></tr>`).join('')}</tbody></table>`;
const X3 = ['x_2', 'x_1', 'x_0'];
const minterm = (s, n) => bits(s, n).map((b, i) => N('x_' + (n - 1 - i), !b)).join('\\cdot ');
const maxterm = (s, n) => bits(s, n).map((b, i) => N('x_' + (n - 1 - i), b)).join('+');

/* 1 – gate output */
add('funkce', 1, 3, 'funkce-hradla', () => { const g = pick(Object.keys(GATE)), n = pick([2, 3]), all = [...Array(2 ** n)].map((_, s) => bits(s, n)), str = b => b.join(''), yes = [], no = [];
  for (const b of all) (GATE[g](b) ? yes : no).push(str(b));
  return M(`Pro které kombinace vstupů dá hradlo na obrázku výstup 1?`, yes, no, `Hradlo ${g.toUpperCase()} dává 1, když platí: ${RULE[g]}. Tedy pro ${yes.join(', ')}.`, { n: 4, fig: gateFig(g, n) }) });

/* 2 – recognise a gate from its symbol or table */
add('funkce', 1, 2, 'funkce-hradla', () => { const g = pick(Object.keys(GATE)), all = Object.keys(GATE).map(x => x.toUpperCase()), k = R(3);
  const fig = k === 0 ? truth(['a', 'b'], [0, 1, 2, 3].map(s => +GATE[g](bits(s, 2)))) : gateFig(g, 2, k === 1);
  return S(`Které hradlo popisuje ${['tabulka', 'značka podle IEC', 'značka podle ANSI'][k]}?`, g.toUpperCase(), all, `${g.toUpperCase()} dává 1, když platí: ${RULE[g]}. Kroužek na výstupu značky znamená negaci.`, { fig }) });

/* 3 – number of states and functions */
add('funkce', 1, 2, 'funkce-hradla', () => { const k = R(3);
  if (k === 0) { const n = 3 + R(5); return NU(`Kombinační obvod: počet vstupů ${n}, počet výstupů ${2 + R(3)}. Kolik řádků má jeho pravdivostní tabulka?`, 2 ** n, 0.01, '', `Počet řádků určují jen vstupy: 2<sup>${n}</sup> = <b>${2 ** n}</b>. Výstupy přidávají sloupce, ne řádky.`) }
  if (k === 1) { const n = 1 + R(4); return NU(`Kolik různých logických funkcí lze definovat pro ${n === 1 ? '1 proměnnou' : n + ' proměnné'}?`, 2 ** 2 ** n, 0.01, '', `Tabulka má 2<sup>${n}</sup> = ${pl(2 ** n, 'řádek', 'řádky', 'řádků')} a každý může mít výstup 0 nebo 1: 2<sup>${2 ** n}</sup> = <b>${2 ** 2 ** n}</b>.`) }
  const n = 3 + R(2), d = 2 + R(4); return NU(`Funkce ${n} proměnných je neúplně zadaná, neurčených stavů je ${d}. Kolik různých úplně zadaných funkcí zadání vyhoví?`, 2 ** d, 0.01, '', `Volit lze jen hodnoty v neurčených stavech, ostatní řádky (${2 ** n - d}) jsou dané: 2<sup>${d}</sup> = <b>${2 ** d}</b>.`) });

/* 4 – laws */
const LAWS = [['a+a\\cdot b', 'a', ['b', 'a+b', 'a\\cdot b', '1'], 'absorpce'], ['a\\cdot(a+b)', 'a', ['b', 'a+b', 'a\\cdot b', '0'], 'absorpce'],
  ['a+\\overline{a}\\cdot b', 'a+b', ['a', 'b', 'a\\cdot b', '1'], 'absorpce negace'], ['a\\cdot(\\overline{a}+b)', 'a\\cdot b', ['a', 'b', 'a+b', '0'], 'absorpce negace'],
  ['a+a', 'a', ['1', '0', '\\overline{a}'], 'idempotence'], ['a\\cdot a', 'a', ['1', '0', '\\overline{a}'], 'idempotence'], ['a+1', '1', ['a', '0', '\\overline{a}'], 'agresivita jedničky'], ['a\\cdot 0', '0', ['a', '1', '\\overline{a}'], 'agresivita nuly'],
  ['a+\\overline{a}', '1', ['a', '0', '\\overline{a}'], 'komplement'], ['a\\cdot\\overline{a}', '0', ['a', '1', '\\overline{a}'], 'komplement'], ['a+0', 'a', ['1', '0', '\\overline{a}'], 'neutralita nuly'],
  ['(a+b)\\cdot(a+c)', 'a+b\\cdot c', ['a\\cdot(b+c)', 'a+b+c', 'b+c', 'a\\cdot b+c'], 'distributivnost'], ['a\\cdot b+\\overline{a}\\cdot c+b\\cdot c', 'a\\cdot b+\\overline{a}\\cdot c', ['a\\cdot b+b\\cdot c', '\\overline{a}\\cdot c+b\\cdot c', 'b+c', 'a\\cdot b'], 'konsensus']];
add('funkce', 1, 3, 'funkce-algebra', () => { const [l, r, w, name] = pick(LAWS), v = shuf(['a', 'b', 'c']), ren = s => s.replace(/\\[a-z]+|[abc]/g, m => m[0] === '\\' ? m : v['abc'.indexOf(m)]);
  if (R(3) === 0) return S(`Který zákon říká, že ${T(ren(l) + '=' + ren(r))}?`, name, ['absorpce', 'absorpce negace', 'idempotence', 'agresivita nuly', 'agresivita jedničky', 'komplement', 'distributivnost', 'konsensus', 'neutralita nuly', 'De Morganův zákon'], `Je to ${name}.`);
  return S(`Čemu se rovná ${T(ren(l))}?`, T(ren(r)), w.map(x => T(ren(x))), `${T(ren(l) + '=' + ren(r))} (${name}).`) });

/* 5 – De Morgan on a nested expression */
add('funkce', 1, 4, 'funkce-algebra', () => { const n = [R(2), R(2), R(2)], L = ['a', 'b', 'c'], o = R(2);
  /* o = 0: x + y·z, o = 1: x·(y + z); f1/f2 = negate the first / inner literals, s1/s2 = swap the outer / inner operator */
  const ex = (f1, f2, s1, s2) => { const l = L.map((x, i) => N(x, n[i] ^ (i ? f2 : f1))), op1 = (o === 0) !== !!s1 ? '+' : '\\cdot ', op2 = (o === 0) !== !!s2 ? '\\cdot ' : '+';
    const inn = l[1] + op2 + l[2]; return l[0] + op1 + (op2 === '+' && op1 !== '+' ? `(${inn})` : inn) };
  const q = ex(0, 0, 0, 0);
  return S(`Odstraň společnou negaci: ${T(`y=\\overline{${q}}`)}`, T('y=' + ex(1, 1, 1, 1)), [ex(1, 1, 0, 0), ex(0, 0, 1, 1), ex(1, 0, 1, 1), ex(1, 1, 1, 0), ex(1, 1, 0, 1)].map(x => T('y=' + x)),
    `De Morgan: zneguj každou proměnnou a zaměň <b>každý</b> součet za součin a naopak. Závorky drží původní pořadí operací. ${T(`\\overline{${q}}=${ex(1, 1, 1, 1)}`)}`) });

/* 6, 7 – canonical forms from a table; wrong options = typical misreadings, drawn as other sets of rows */
const forms = ones => { const n = 2 + R(2), all = [...Array(8).keys()], set = sample(all, n).sort((a, b) => a - b), key = a => [...a].sort((p, q) => p - q).join();
  const wrong = [set.map(s => 7 - s), set.map(s => bits(s, 3).reverse().reduce((p, b) => 2 * p + b, 0)), set.map(s => s ^ 1)], seen = new Set([key(set)]), W = [];
  while (W.length < 3) { const c = (wrong.shift() || sample(all, n)).slice().sort((a, b) => a - b); if (!seen.has(key(c))) { seen.add(key(c)); W.push(c) } }
  return { set, W, y: all.map(s => +(set.includes(s) === ones)) } };
add('funkce', 1, 4, 'funkce-udnf', () => { const { set, W, y } = forms(true), f = a => T(a.map(s => minterm(s, 3).replace(/\\cdot /g, '\\,')).join('+'));
  return S('Která ÚDNF odpovídá tabulce?', f(set), W.map(f), `Jedničky jsou v řádcích ${set.join(', ')}. V mintermu se neguje proměnná, která má v řádku hodnotu 0.`, { fig: truth(X3, y) }) });
add('funkce', 1, 4, 'funkce-udnf', () => { const { set, W, y } = forms(false), f = a => T(a.map(s => `(${maxterm(s, 3)})`).join(''));
  return S('Která ÚKNF odpovídá tabulce?', f(set), W.map(f), `Nuly jsou v řádcích ${set.join(', ')}. V maxtermu se neguje proměnná, která má v řádku hodnotu 1.`, { fig: truth(X3, y) }) });

/* 8 – minterm / maxterm of one row */
add('funkce', 1, 2, 'funkce-udnf', () => { const n = pick([3, 4]), s = R(2 ** n), mi = R(2), f = mi ? minterm : maxterm, nm = mi ? 'minterm' : 'maxterm';
  if (R(2)) return NU(`Ve kterém řádku tabulky (index s, ${T('x_0')} je nejnižší řád) má ${nm} ${T(f(s, n))} hodnotu ${mi}?`, s, 0.01, '', `${mi ? 'Součin je 1, jen když jsou všechny činitele 1' : 'Součet je 0, jen když jsou všechny sčítance 0'}: ${T(`${[...Array(n)].map((_, i) => 'x_' + (n - 1 - i)).join('')}=${bits(s, n).join('')}`)}, tedy s = <b>${s}</b>.`);
  const oth = sample([...Array(2 ** n).keys()].filter(x => x !== s && x !== 2 ** n - 1 - s), 2);
  return S(`Který ${nm} patří řádku s = ${s} funkce ${n} proměnných?`, T(f(s, n)), [T(f(2 ** n - 1 - s, n)), ...oth.map(x => T(f(x, n)))], `s = ${s} je binárně ${bits(s, n).join('')}. V ${nm}u se neguje proměnná s hodnotou ${mi ? 0 : 1}.`) });

/* 9 – conversion to NAND only / NOR only */
add('funkce', 1, 3, 'funkce-nand', () => { const nand = R(2), v = shuf(['a', 'b', 'c', 'd']), l = v.map(x => N(x, R(3) === 0)), op = nand ? '\\cdot ' : '+', p = l[0] + op + l[1], q = l[2] + op + l[3], g = nand ? 'NAND' : 'NOR';
  const src = nand ? `${p}+${q}` : `(${p})\\cdot(${q})`, br = x => nand ? x : `(${x})`, ot = nand ? '+' : '\\cdot ';
  const good = `\\overline{\\overline{${p}}${op}\\overline{${q}}}`;
  return S(`Funkci ${T('y=' + src)} chceš zapojit jen z hradel ${g}. Který zápis je správný převod?`, T('y=' + good),
    [`\\overline{\\overline{${p}}${ot}\\overline{${q}}}`, `\\overline{${p}}${op}\\overline{${q}}`, `\\overline{${br(p)}${ot}${br(q)}}`].map(x => T('y=' + x)),
    `Dvojí negace celého výrazu a De Morganův zákon: ${T(`y=\\overline{\\overline{${src}}}=${good}`)}. Každá zbylá negace zakrývá jeden ${nand ? 'součin' : 'součet'}, tedy jedno hradlo ${g}. Případnou negaci samotné proměnné udělá ${g} se spojenými vstupy.`) });

/* 10 – levels, kinds of circuits, terms */
const PT = [
  ['Výstup kombinačního obvodu v ustáleném stavu závisí jen na současných hodnotách vstupů.', 1, 'Kombinační obvod nemá paměť.'],
  ['Stejná kombinace vstupů dá u sekvenčního obvodu vždy stejný výstup.', 0, 'Sekvenční obvod má paměť, výstup závisí i na minulých vstupech.'],
  ['Obvod asynchronní vůči signálu clk mění stav jen na hraně clk.', 0, 'To by byl vůči clk synchronní. Asynchronní na daný signál nečeká a může se změnit kdykoli. Vztahuje se to ke kterémukoli signálu, nejen k hodinám.'],
  ['V negativní logice odpovídá nižšímu napětí hodnota 1.', 1, 'Přiřazení je proti pozitivní logice obrácené.'],
  ['V pozitivní logice odpovídá nižšímu napětí hodnota 1.', 0, 'V pozitivní logice je nižší napětí 0.'],
  ['Výstup hradla musí mít přísnější meze pásem než vstup.', 1, 'Rozdíl mezi mezemi výstupu a vstupu je rezerva proti rušení.'],
  ['Nejvyšší výstupní napětí pro L smí být větší než nejvyšší vstupní napětí, které se bere jako L.', 0, 'Bylo by to obráceně: další obvod by takovou úroveň nemusel poznat jako 0.'],
  ['Signál může v zakázaném pásmu trvale zůstat, vstup si vybere bližší hodnotu.', 0, 'Pásmem má jen projít při přepnutí. Jinak se další obvod může chovat nepředvídaně a rozkmitat se.'],
  ['Třívstupový XOR dá pro samé jedničky výstup 1.', 1, 'Tři jedničky jsou lichý počet.'],
  ['XNOR dvou proměnných je ekvivalence.', 1, 'Dává 1, když jsou oba vstupy stejné.'],
  ['V neurčeném stavu skutečný obvod nemá na výstupu žádnou hodnotu.', 0, 'Nějakou hodnotu dá vždy, jen na ní nezáleží.'],
  ['Funkce AND a OR tvoří bez negace úplný soubor.', 0, 'Negaci z nich nesložíš. Pro samé jedničky na vstupu dají vždy 1.'],
  ['Samotný NOR je úplný soubor logických funkcí.', 1, 'Složíš z něj NOT, OR i AND.'],
  ['Term, ve kterém chybí některá proměnná, je pořád minterm.', 0, 'Minterm obsahuje všechny proměnné funkce.']
];
add('funkce', 1, 2, 'funkce-urovne', () => tfPool(PT));

/* ==================== 2. minimalizace ==================== */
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

const XS = n => ['x₄', 'x₃', 'x₂', 'x₁', 'x₀'].slice(5 - n), all16 = [...Array(16).keys()], num = (a, b) => a - b;
const mapFig = o => `<div data-kmap='${JSON.stringify({ vars: XS(4), idx: true, ...o })}'></div>`;
const cube = (n, k) => { const d = sample([...Array(n).keys()], k).reduce((a, b) => a | 1 << b, 0); return { d, v: R(1 << n) & ~d } };
/* random 4-variable function whose minimal form is unique; ones = union of 2–3 loops */
const uniqueFn = (knf, withDc) => { for (;;) { const on = new Set(); for (let i = 0; i < 2 + R(2); i++) cellsOf(cube(4, pick([1, 2, 2])), 4).forEach(m => on.add(m));
  const dc = withDc ? sample(all16.filter(m => !on.has(m)), 3) : [], ones = [...on].sort(num), P = primesOf(ones, dc, 4), sol = coversOf(ones, P, 4);
  if (sol.length !== 1 || sol[0].length < 2 || sol[0].length > 3 || ones.length > 11) continue;
  const bad = [], A = sol[0], key = s => s.map(c => c.d + ',' + c.v).sort().join(';'), put = s => { if (key(s) !== key(A) && !bad.some(b => key(b) === key(s))) bad.push(s) };
  if (withDc) { const w = coversOf(ones, primesOf(ones, [], 4), 4)[0], full = [...ones, ...dc].sort(num); if (key(w) === key(A)) continue; put(w); put(coversOf(full, primesOf(full, [], 4), 4)[0]) }
  for (const i of shuf([...A.keys()])) { const c = A[i], b = pick([0, 1, 2, 3].filter(x => !(c.d >> x & 1))), f = [0, 1, 2, 3].filter(x => c.d >> x & 1), rep = q => A.map((x, j) => j === i ? q : x);
    put(rep({ d: c.d, v: c.v ^ 1 << b })); if (f.length) put(rep({ d: c.d & ~(1 << f[0]), v: c.v | R(2) << f[0] })); if (pc(c.d) < 3) put(rep({ d: c.d | 1 << b, v: c.v & ~(1 << b) })) }
  if (bad.length < 3) continue;
  const values = all16.map(m => dc.includes(m) ? 'x' : (on.has(m) !== !!knf) ? '1' : '0').join('');
  return { A, bad: withDc ? [...bad.slice(0, 2), ...sample(bad.slice(2), 2)] : bad, values, ones, dc } } };
const sol = (s, knf) => T('y=' + formTex(s, 4, knf));
const loopsTxt = (s, knf) => s.map(c => `${cellsOf(c, 4).join(', ')} → ${T(termTex(c, 4, knf))}`).join('; ');

/* 1 – neighbouring cells */
add('minimalizace', 1, 2, 'minimalizace-mapa', () => { const n = pick([4, 5]), m = R(1 << n), nb = [...Array(n).keys()].map(b => m ^ 1 << b), near = [m + 1, m - 1, m + 2, m - 2, m + 5, m - 5, m + 3, m - 3, m ^ 3, m ^ 5, m ^ 6, m ^ 10].filter(x => x >= 0 && x < 1 << n && !nb.includes(x) && x !== m);
  return M(`Mapa má proměnné v počtu ${n}. Která její pole sousedí s polem ${m}?`, nb.map(String), [...new Set(near)].map(String), `Sousední pole se liší v jediném bitu. ${m} = ${bits(m, n).join('')}, sousedé jsou ${nb.sort(num).join(', ')}. Sousedí i protější okraje mapy.`, { n: 5, fig: mapFig({ vars: XS(n), values: '0'.repeat(1 << n) }) }) });

/* 2 – valid loops */
add('minimalizace', 1, 3, 'minimalizace-smycky', () => { const good = cellsOf(cube(4, pick([1, 2, 2, 3])), 4), isCube = a => { const d = a.reduce((x, m) => x | (m ^ a[0]), 0); return 1 << pc(d) === a.length }, bad = [], str = a => [...a].sort(num).join(', ');
  const base = shuf([good, cellsOf(cube(4, 2), 4), cellsOf(cube(4, 2), 4), cellsOf(cube(4, 3), 4)]);
  for (let i = 0; bad.length < 5; i++) { const b = base[i % 4], c = i % 2 ? b.slice(0, 3) : b.map((m, j) => j ? m : m ^ (1 << R(4) | 1 << R(4))), u = [...new Set(c)]; if (u.length > 2 && !isCube(u) && !bad.includes(str(u))) bad.push(str(u)); else if (i > 40) { const r = sample(all16, 4); if (!isCube(r) && !bad.includes(str(r))) bad.push(str(r)) } }
  return S('Všechna pole mapy mají hodnotu 1. Která skupina polí tvoří platnou smyčku?', str(good), bad, `Smyčka má 2ᵏ polí a tvoří obdélník, případně přes okraj mapy. Skupina ${str(good)} má společné ${n4(good)}, ostatní proměnné projdou všechny kombinace.`, { fig: mapFig({ values: '1'.repeat(16) }) }) });
const n4 = a => { const d = a.reduce((x, m) => x | (m ^ a[0]), 0); return XS(4).map((x, i) => d >> (3 - i) & 1 ? null : `${x} = ${a[0] >> (3 - i) & 1}`).filter(Boolean).join(', ') };

/* 3 – size of a loop × number of variables */
add('minimalizace', 1, 1, 'minimalizace-smycky', () => { const n = 4 + R(3), k = 1 + R(n - 1), z = n - k;
  return R(2) ? NU(`Funkce má ${pl(n, 'proměnnou', 'proměnné', 'proměnných')}. V mapě jsou dvě smyčky a větší z nich má ${pl(1 << k, 'pole', 'pole', 'polí')}. Kolik proměnných zůstane v jejím termu?`, z, 0.01, '', `${1 << k} = 2<sup>${k}</sup> polí vyloučí proměnné v počtu ${k}, celkem jich je ${n}, zbude <b>${z}</b>. Druhá smyčka na to nemá vliv.`)
    : NU(`Term funkce ${n} proměnných obsahuje právě ${z} z nich. Kolik polí mapy pokrývá jeho smyčka?`, 1 << k, 0.01, '', `Chybějících proměnných je ${n} − ${z} = ${k} a každá smyčku zdvojnásobí: 2<sup>${k}</sup> = <b>${1 << k}</b>.`) });

/* 4 – term of a drawn loop */
add('minimalizace', 1, 4, 'minimalizace-smycky', () => { const knf = R(2), c = cube(4, pick([1, 2, 2])), cs = cellsOf(c, 4), fx = [0, 1, 2, 3].filter(b => !(c.d >> b & 1)), b = pick(fx), f = [0, 1, 2, 3].find(x => c.d >> x & 1), t = (q, k = knf) => T(termTex(q, 4, k)), full = 15 & ~c.d;
  return S(`Jaký ${knf ? 'součet (inhibent)' : 'součin (implikant)'} patří vyznačené smyčce ${knf ? 'nul' : 'jedniček'}?`, t(c), [t({ d: c.d, v: c.v ^ full }), t({ d: c.d, v: c.v ^ 1 << b }), t({ d: c.d & ~(1 << f), v: c.v }), t(c, 1 - knf), t({ d: c.d | 1 << b, v: c.v & ~(1 << b) })],
    `Stálé jsou ${n4(cs)}, ostatní proměnné vypadnou. ${knf ? 'U nul se neguje proměnná s hodnotou 1 a členy se sčítají.' : 'U jedniček se neguje proměnná s hodnotou 0 a členy se násobí.'}`, { fig: mapFig({ values: all16.map(m => cs.includes(m) !== !!knf ? '1' : '0').join(''), groups: [{ cells: cs }] }) }) });

/* 5, 6 – minimal forms from a map */
add('minimalizace', 1, 5, 'minimalizace-smycky', () => { const f = uniqueFn(0); return S('Která MDNF odpovídá mapě?', sol(f.A, 0), f.bad.map(s => sol(s, 0)), `Největší smyčky jedniček: ${loopsTxt(f.A, 0)}. Ostatní možnosti nepopisují stejnou funkci, nebo mají zbytečně malou smyčku.`, { fig: mapFig({ f: 'y', values: f.values }) }) });
add('minimalizace', 1, 4, 'minimalizace-smycky', () => { const f = uniqueFn(1); return S('Která MKNF odpovídá mapě?', sol(f.A, 1), f.bad.map(s => sol(s, 1)), `Největší smyčky nul: ${loopsTxt(f.A, 1)}. Proměnná se stálou hodnotou 1 se neguje.`, { fig: mapFig({ f: 'y', values: f.values }) }) });

/* 7 – don't cares */
add('minimalizace', 1, 4, 'minimalizace-dc', () => { const f = uniqueFn(0, true), used = f.dc.filter(m => f.A.some(c => has(c, m))), no = f.dc.filter(m => !used.includes(m));
  return S('Pole X jsou neurčené stavy. Která MDNF je minimální?', sol(f.A, 0), f.bad.map(s => sol(s, 0)), `Smyčky: ${loopsTxt(f.A, 0)}. Jako 1 se vyplatí vzít X v poli ${used.join(', ')}.${no.length ? ` X v poli ${no.join(', ')} zůstane nepokryté.` : ''}`, { fig: mapFig({ f: 'y', values: f.values }) }) });

/* 8 – one merging step */
add('minimalizace', 1, 2, 'minimalizace-qm', () => { const c = cube(5, 1 + R(2)), str = q => `<code>${cubeStr(q, 5)}</code>`, fx = shuf([0, 1, 2, 3, 4].filter(b => !(c.d >> b & 1))), a = { d: c.d, v: c.v & ~(1 << fx[0]) }, hi = { d: c.d, v: a.v | 1 << fx[0] };
  if (R(2)) return S(`Co vznikne sloučením řádků ${str(a)} a ${str(hi)}?`, str({ d: c.d | 1 << fx[0], v: a.v }), [str({ d: 1 << fx[0], v: a.v }), str({ d: c.d | 1 << fx[1], v: a.v & ~(1 << fx[1]) }), str({ d: c.d | 1 << fx[0] | 1 << fx[1], v: a.v & ~(1 << fx[1]) }), 'sloučit je nelze'], 'Pomlčky musí být na stejných místech a lišit se smí jediný bit. Ten se změní na pomlčku.');
  const moved = { d: c.d & (c.d - 1) | 1 << fx[1], v: a.v & ~(1 << fx[1]) };
  return S(`Se kterým řádkem lze sloučit ${str(a)}?`, str(hi), [str({ d: c.d, v: a.v ^ 1 << fx[0] ^ 1 << fx[1] }), str({ d: c.d, v: a.v ^ 1 << fx[1] ^ 1 << fx[2] }), str(moved), str({ d: c.d, v: a.v ^ 1 << fx[0] ^ 1 << fx[2] })], 'Sloučit jdou jen řádky s pomlčkami na stejných místech, které se liší v jediném bitu.') });

/* 9 – essential prime implicants in a cover table */
add('minimalizace', 1, 3, 'minimalizace-qm', () => { for (;;) { const on = sample(all16, 7 + R(3)).sort(num), P = shuf(primesOf(on, [], 4)); if (P.length < 4 || P.length > 7) continue; const single = on.filter(m => P.filter(p => has(p, m)).length === 1), ess = P.filter(p => single.some(m => has(p, m))); if (!ess.length || ess.length === P.length) continue;
  const L = p => 'ABCDEFG'[P.indexOf(p)];
  return M('Které přímé implikanty v tabulce pokrytí jsou nesporné?', ess.map(L), P.filter(p => !ess.includes(p)).map(L), `Sloupce s jedinou značkou: ${single.map(m => `${m} (${L(P.find(p => has(p, m)))})`).join(', ')}. Implikant, který takový sloupec pokrývá, ve výsledku být musí.`,
    { fig: `<div style="overflow-x:auto"><table class="truth"><thead><tr><th></th>${on.map((m, i) => `<th${i ? '' : ' class="sep"'}>${m}</th>`).join('')}</tr></thead><tbody>${P.map(p => `<tr><td><b>${L(p)}</b></td>${on.map((m, i) => `<td${i ? '' : ' class="sep"'}>${has(p, m) ? '●' : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` }) } });

/* 10 – order of the algorithm, rules */
const PM = [
  ['Pole, která se v mapě dotýkají jen rohem, lze spojit do smyčky dvou polí.', 0, 'Liší se ve dvou proměnných.'],
  ['Čtyři rohová pole mapy 4 × 4 tvoří platnou smyčku.', 1, 'Protější okraje mapy sousedí.'],
  ['Smyčky se v mapě smějí překrývat.', 1, 'Mintermy lze díky idempotenci použít víckrát.'],
  ['Smyčka šesti polí je v pořádku, pokud tvoří obdélník.', 0, 'Počet polí musí být mocnina dvou.'],
  ['Každý neurčený stav musí být v některé smyčce.', 0, 'Neurčený stav se použije, jen když smyčku zvětší.'],
  ['Funkce může mít několik různých minimálních tvarů.', 1, 'Stejně krátkých pokrytí může být víc.'],
  ['Větší implikant obsahuje víc proměnných.', 0, 'Větší implikant pokrývá víc polí, a proto má proměnných méně.'],
  ['Nesporný přímý implikant musí být v každém minimálním tvaru.', 1, 'Některou jedničku pokrývá jako jediný z přímých implikantů.'],
  ['V tabulce pokrytí mají neurčené stavy vlastní sloupce.', 0, 'Pokrýt se musí jen mintermy, kde je funkce 1.'],
  ['Neurčené stavy se v metodě Quine–McCluskey účastní slučování.', 1, 'Pomáhají vytvořit větší implikanty.'],
  ['MKNF se v mapě získá pokrytím nul.', 1, 'Smyčky nul dají součty, které se vynásobí.'],
  ['V mapě, kde jedničky tvoří šachovnici, lze udělat smyčky po dvou polích.', 0, 'Žádné dvě jedničky nesousedí. Jde o XOR nebo XNOR.']
];
const QM = ['seřadit mintermy do skupin podle počtu jedniček', 'opakovaně slučovat řádky, které se liší v jednom bitu', 'sestavit tabulku pokrytí z přímých implikantů', 'vybrat nesporné přímé implikanty', 'zmenšit tabulku dominancí a dokrýt zbytek'];
add('minimalizace', 1, 2, 'minimalizace-algebra', () => R(3) ? tfPool(PM) : OR('Seřaď kroky metody Quine–McCluskey.', QM, 'Seřazení, slučování, tabulka pokrytí, nesporné implikanty, dokrytí zbytku.'));

/* ==================== 3. combinational blocks ==================== */
const b2 = (v, n) => bits(v, n).join('');

/* 1 – which block */
const BL = [['dekodér', ['aktivuje jediný výstup, jehož číslo má na vstupu', 'vybere jedno ze čtyř zařízení podle dvoubitové adresy', 'převede binární kód na kód 1 z N'], 'dekoder'], ['multiplexor', ['podle adresy připojí jeden z osmi datových vstupů na jediný výstup', 'nechá po jednom vodiči střídavě posílat data z několika zdrojů'], 'mux'], ['demultiplexor', ['pošle jeden datový vstup na výstup určený adresou', 'rozdělí data z jednoho vodiče mezi několik příjemců podle adresy'], 'mux'],
  ['prioritní kodér', ['z několika současných žádostí vydá číslo té nejdůležitější', 'má výstup, který hlásí, že je aktivní aspoň jeden vstup'], 'koder'], ['komparátor', ['zjistí, jestli dvě binární čísla mají stejnou hodnotu', 'pozná, které ze dvou čísel je větší'], 'komparator'], ['řízený invertor', ['podle řídicího vstupu data buď kopíruje, nebo neguje'], 'dekoder'], ['spínač (AND)', ['podle řídicího vstupu data buď kopíruje, nebo dává 0'], 'dekoder'], ['převodník kódu', ['z číslice BCD vytvoří signály pro segmenty displeje'], 'prevodnik']];
add('bloky', 1, 2, 'bloky', () => { const b = pick(BL); return S(`Který blok ${pick(b[1])}?`, b[0], BL.filter(x => x !== b).map(x => x[0]), `Je to ${b[0]}. Stejně tak platí, že ${b[1].join('; ')}.`, { n: 4 }) });

/* 2 – decoder outputs */
add('bloky', 1, 3, 'bloky-dekoder', () => { const x = R(4), low = R(2), E = +(R(4) > 0), out = (i, l) => b2(l ? 15 ^ (i < 0 ? 0 : 1 << i) : i < 0 ? 0 : 1 << i, 4), k = E ? x : -1;
  return S(`Dekodér 1 ze 4 má výstupy aktivní v ${low ? 'nule' : 'jedničce'}, povolovací vstup E je aktivní v jedničce. Na vstupu je x₁x₀ = ${b2(x, 2)}, E = ${E}. Jaké jsou výstupy y₃y₂y₁y₀?`, out(k, low), [out(k, 1 - low), out(E ? 3 - x : x, low), out(E ? -1 : x, 1 - low), out(E ? -1 : 3 - x, low), out(x ^ 1, low)],
    E ? `Aktivní je výstup s číslem ${x}, má hodnotu ${1 - low}, ostatní ${low}.` : `E není aktivní, takže jsou neaktivní všechny výstupy, tedy samé ${low ? 'jedničky' : 'nuly'}. Na x₁x₀ nezáleží.`, { n: 4 }) });

/* 3 – multiplexer: addresses with output 1 */
add('bloky', 1, 2, 'bloky-mux', () => { const d = pick([...Array(256).keys()].filter(v => pc(v) > 2 && pc(v) < 6)), A = [...Array(8).keys()], on = A.filter(i => d >> i & 1), off = A.filter(i => !on.includes(i));
  return M(`Na datových vstupech multiplexoru 8 : 1 je D₇…D₀ = ${b2(d, 8)}. Pro které adresy A₂A₁A₀ je výstup 1?`, on.map(i => b2(i, 3)), off.map(i => b2(i, 3)), `D₀ je úplně vpravo. Jedničky jsou na vstupech ${on.join(', ')}, tedy na adresách ${on.map(i => b2(i, 3)).join(', ')}.`, { n: 5 }) });

/* 4 – sizes */
add('bloky', 1, 2, 'bloky-mux', () => { const k = 2 + R(3), N = 1 << k, w = pick([4, 8, 16]), n = 4 + R(3);
  return pick([
    () => NU(`Skupinový multiplexor vybírá z ${N} zdrojů, každý má ${plB(w)}. Kolik má datových vstupních vodičů?`, N * w, 0.01, '', `${N} zdrojů po ${w} vodičích: <b>${N * w}</b>. Adresové vodiče (${k}) mezi datové nepatří.`),
    () => NU(`Skupinový multiplexor vybírá z ${N} zdrojů, každý má ${plB(w)}. Kolik adresových vodičů potřebuje?`, k, 0.01, '', `Vybírá se z ${N} = 2<sup>${k}</sup> zdrojů, stačí <b>${k}</b> adresy. Šířka dat (${w}) je nemění, všechny bity mají adresu společnou.`),
    () => NU(`Dekodér 1 z ${N} je povolený. Kolik jeho výstupů je neaktivních?`, N - 1, 0.01, '', `Aktivní je právě jeden z ${N} výstupů, neaktivních je <b>${N - 1}</b>.`),
    () => NU(`Funkci ${n} proměnných máš realizovat jedním multiplexorem a k dispozici je i negace jedné proměnné. Kolik datových vstupů musí mít nejmenší MUX, který stačí pro každou takovou funkci?`, 1 << n - 1, 0.01, '', `Na adresy půjdou všechny kromě jedné, tedy ${n - 1}, zbylá se připojí na data: 2<sup>${n - 1}</sup> = <b>${1 << n - 1}</b>.`),
    () => NU(`Prioritní kodér má ${pl(N, 'vstup', 'vstupy', 'vstupů')}. Kolik má výstupů i s výstupem platnosti?`, k + 1, 0.01, '', `Číslo vstupu má ${plB(k)} a k tomu jeden výstup platnosti: <b>${k + 1}</b>.`)
  ])() });

/* 5 – priority encoder */
add('bloky', 1, 3, 'bloky-koder', () => { const x = 1 + R(15), hi = 31 - Math.clz32(x), lo = 31 - Math.clz32(x & -x), o = (i, z) => `y₁y₀ = ${b2(i, 2)}, z = ${z}`;
  return S(`Prioritní kodér, nejvyšší prioritu má x₃. Na vstupu je x₃x₂x₁x₀ = ${b2(x, 4)}. Jaký je výstup? (z = platnost)`, o(hi, 1), [o(lo, 1), o(3 - hi, 1), o(hi, 0), o(hi ^ 1, 1), o(hi ^ 2, 1)], `Aktivní vstup s nejvyšším indexem je x${'₀₁₂₃'[hi]}, jeho číslo je ${b2(hi, 2)}. Něco aktivní je, proto z = 1.`) });

/* 6 – statements */
const PB = [
  ['Výstup platnosti prioritního kodéru rozliší „aktivní je x₀“ od „není aktivní nic“.', 1, 'V obou případech může být na y₁y₀ hodnota 00.'],
  ['Když je platnost prioritního kodéru 0, je na výstupu vždy číslo nejnižšího vstupu.', 0, 'Při z = 0 nemají ostatní výstupy žádný význam.'],
  ['Prostý kodér funguje správně, i když je aktivních víc vstupů.', 0, 'Předpokládá právě jeden aktivní vstup, jinak je potřeba prioritní kodér.'],
  ['Číslicovým multiplexorem lze přenášet data i z výstupu na vstup.', 0, 'Přenáší jen ze vstupu na výstup. Oběma směry umí analogový multiplexor.'],
  ['Analogový multiplexor přenáší signál oběma směry.', 1, 'Vývody spojují spínače CMOS.'],
  ['Demultiplexor lze udělat z dekodéru s povolovacím vstupem.', 1, 'Data se přivedou na vstup E.'],
  ['Bity skupinového multiplexoru mají každý vlastní adresu.', 0, 'Adresa je společná, proto se přepne celá skupina.'],
  ['Hradlo XOR lze použít jako řízenou negaci.', 1, 'D ⊕ 0 = D a D ⊕ 1 je negace D.'],
  ['Hradlo XOR lze použít jako spínač, který při řídicím vstupu 0 dává na výstupu 0.', 0, 'To dělá AND. XOR při řídicím vstupu 0 data kopíruje.'],
  ['Výstup dekodéru s aktivní jedničkou odpovídá jednomu mintermu vstupů.', 1, 'Je 1 jen pro jedinou kombinaci vstupů.'],
  ['Jeden dekodér může posloužit k realizaci několika funkcí stejných proměnných.', 1, 'Vyrábí všechny mintermy, každá funkce přidá jen své hradlo.'],
  ['Dekodér s neaktivním vstupem E má aktivní výstup číslo 0.', 0, 'Neaktivní jsou všechny výstupy.']
];
add('bloky', 1, 2, 'bloky-koder', () => tfPool(PB));

/* 7 – function on a multiplexer */
add('bloky', 1, 4, 'bloky-funkce', () => { let y; do y = bits(R(256), 8); while (new Set([0, 1, 2, 3].map(i => '' + y[2 * i] + y[2 * i + 1])).size < 3);
  const code = [0, 1, 2, 3].map(i => 2 * y[2 * i] + y[2 * i + 1]), nm = ['0', 'x_0', '\\overline{x_0}', '1'], str = c => T(c.map((v, i) => `D_${i}=${nm[v]}`).join(',\\;')), ch = (i, f) => code.map((v, j) => j === i ? f(v) : v), i = R(4), j = (i + 1 + R(3)) % 4;
  return S('Funkci z tabulky realizuj multiplexorem 4 : 1 s adresou A₁A₀ = x₂x₁. Co přijde na datové vstupy?', str(code), [str(code.map(v => v === 1 ? 2 : v === 2 ? 1 : v)), str([...code].reverse()), str(ch(i, v => 3 - v)), str(ch(j, v => (v + 1) % 4)), str(ch(i, v => (v + 2) % 4))],
    `Adresa vybírá dvojici řádků: D₀ řádky 0 a 1, D₁ řádky 2 a 3 atd. Hodnoty 0, 0 → 0; 1, 1 → 1; 0, 1 → ${T('x_0')}; 1, 0 → ${T('\\overline{x_0}')}.`, { fig: truth(X3, y) }) });

/* 8 – function on a decoder */
add('bloky', 1, 3, 'bloky-funkce', () => { const on = sample([...Array(8).keys()], 3).sort(num), off = [...Array(8).keys()].filter(m => !on.includes(m)), low = R(2), L = a => a.join(', '), o = (g, a) => `${g} z výstupů ${L(a)}`;
  return S(`Funkci ${T(`y=\\sum(${on.join(',')})`)} realizuj dekodérem 1 z 8, jehož výstupy jsou aktivní v ${low ? 'nule' : 'jedničce'}. Které hradlo a které výstupy?`, low ? [o('NAND', on), o('AND', off)] : [o('OR', on), o('NOR', off)], low ? [o('OR', on), o('AND', on), o('NAND', off), o('NOR', on)] : [o('AND', on), o('NOR', on), o('OR', off), o('NAND', on)],
    low ? `Výstupy jsou negované mintermy. NAND dá 1, jakmile je některý z výstupů ${L(on)} v nule. Stejně poslouží AND výstupů ${L(off)}: dá 0, když nastane některý z nulových řádků.` : `Výstupy jsou mintermy, sečte je OR. Stejně poslouží NOR výstupů ${L(off)}, kde je funkce nulová.`) });

/* 9 – comparator */
add('bloky', 1, 2, 'bloky-komparator', () => { const a = R(16), eq = !R(5), d = R(4), b = eq ? a : a ^ 1 << d ^ R(1 << d), o = (r, i) => `${r}, rozhodl bit ${i}`, hi = [3, 2, 1, 0].find(i => (a ^ b) >> i & 1), r = a > b ? 'A > B' : 'A < B', other = a > b ? 'A < B' : 'A > B', all = ['A = B, shodují se všechny bity', ...[0, 1, 2, 3].flatMap(i => [o('A > B', i), o('A < B', i)])];
  if (eq) return S(`Komparátor porovnává A = ${b2(a, 4)} a B = ${b2(b, 4)}. Co vyhodnotí?`, all[0], all.slice(1), 'Všechny čtyři XNOR dávají 1, čísla jsou stejná.');
  return S(`Komparátor porovnává A = ${b2(a, 4)} a B = ${b2(b, 4)}. Co vyhodnotí a který bit rozhodl? (bit 0 je vpravo)`, o(r, hi), [o(other, hi), all[0], ...[0, 1, 2, 3].filter(i => i !== hi).flatMap(i => [o(r, i), o(other, i)])], `Od nejvyššího bitu se čísla poprvé liší v bitu ${hi}. Jedničku v něm má ${a > b ? 'A' : 'B'}, proto ${r}. Na nižších bitech nezáleží.`) });

/* 10 – seven segments */
const SEG = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
const segFig = svg([['a', 42, 24, 50, 10, 67, 18], ['b', 94, 36, 10, 44, 114, 62], ['c', 94, 92, 10, 44, 114, 118], ['d', 42, 138, 50, 10, 67, 162], ['e', 30, 92, 10, 44, 20, 118], ['f', 30, 36, 10, 44, 20, 62], ['g', 42, 81, 50, 10, 67, 76]].map(([k, x, y, w, h, tx, ty]) => `<rect class="dg-blk" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><text class="dg-lbl" x="${tx}" y="${ty}" text-anchor="middle">${k}</text>`).join(''), '0 0 134 170', 150);
add('bloky', 1, 2, 'bloky-prevodnik', () => { const d = pick([0, 1, 2, 3, 4, 5, 6, 7, 9]), an = R(2), v = (n, k) => [...'abcdefg'].map(s => +(SEG[n].includes(s) !== !!k)).join('');
  return S(`Displej má společnou ${an ? 'anodu' : 'katodu'}. Jaké úrovně na vývodech abcdefg zobrazí číslici ${d}?`, v(d, an), [v(d, 1 - an), ...sample([0, 1, 2, 3, 4, 5, 6, 7, 9].filter(x => x !== d), 4).map((x, i) => v(x, i === 3 ? 1 - an : an))], `Svítit mají segmenty ${[...SEG[d]].join(', ')}. U společné ${an ? 'anody svítí segment při 0' : 'katody svítí segment při 1'}.`, { n: 4, fig: segFig }) });

/* ==================== 4. binary arithmetic ==================== */
const bn = (v, n) => b2(v & (1 << n) - 1, n), sg = (v, n) => (v &= (1 << n) - 1) >> (n - 1) ? v - (1 << n) : v, mi = v => String(v).replace('-', '−');
/* carries C1…Cn of a + b + c0, bit i−1 = Ci */
const carr = (a, b, c0, n) => { let c = c0, r = 0; for (let i = 0; i < n; i++) { c = (a >> i & 1) + (b >> i & 1) + c >> 1; r |= c << i } return r };
/* extra wrong bit strings: the right one with one or two bits changed */
const flips = (v, n) => shuf([...Array(n).keys()]).flatMap(i => [bn(v ^ 1 << i, n), bn(v ^ 1 << i ^ 1 << (i + 1) % n, n)]);
/* most typical mistakes first, topped up by flips to three different ones */
const wrong3 = (ok, typ, v, n) => [...new Set([...typ, ...flips(v, n)])].filter(x => x !== ok).slice(0, 4);

/* 1 – number → two's complement and back */
const toC = () => { const n = pick([4, 5, 6, 8]), v = 2 + R((1 << n - 1) - 2), ok = bn(-v, n);
  return S(`Zapiš číslo −${v} v dvojkovém doplňku na ${plB(n)}.`, ok, wrong3(ok, [bn(~v, n), bn(v | 1 << n - 1, n), bn(v, n)], -v, n), `${v} = ${bn(v, n)}, po negaci ${bn(~v, n)}, po přičtení jedničky <b>${ok}</b>. Jen negace nestačí a pouhé nastavení znaménkového bitu dává jiné číslo.`) };
const fromC = () => { const n = pick([4, 5, 6]), v = (1 << n - 1) + 1 + R((1 << n - 1) - 2), w = sg(v, n), un = R(4) === 0, all = [v, w, -w, -(v - (1 << n - 1)), w + 1, w - 1];
  return S(`Jakou hodnotu má ${b2(v, n)}, když je to ${n}bitové číslo ${un ? 'bez znaménka' : 'v dvojkovém doplňku'}?`, mi(un ? v : w), all.map(mi), un ? `Všechny váhy jsou kladné: <b>${v}</b>. V dvojkovém doplňku by to bylo ${mi(w)}.` : `Nejvyšší bit má váhu −${1 << n - 1}, zbytek dá ${v - (1 << n - 1)}: −${1 << n - 1} + ${v - (1 << n - 1)} = <b>${mi(w)}</b>.`) };
add('aritmetika', 1, 4, 'aritmetika-doplnek', () => pick([toC, fromC])());

/* 2 – range */
add('aritmetika', 1, 2, 'aritmetika-doplnek', () => { const n = 4 + R(7), h = 1 << n - 1;
  if (R(2)) return S(`Jaký je rozsah ${n}bitových čísel v dvojkovém doplňku?`, `−${h} až ${h - 1}`, [`−${h - 1} až ${h}`, `−${h - 1} až ${h - 1}`, `−${h} až ${h}`, `0 až ${2 * h - 1}`, `−${2 * h} až ${2 * h - 1}`], `Znaménkový bit má váhu −${h}, ostatní dají nejvýš ${h - 1}. Záporných čísel je o jedno víc než kladných.`);
  const neg = R(2), v = neg ? pick([-h, -h - 1]) : pick([h - 1, h]), need = v === -h || v === h - 1 ? n : n + 1;
  return NU(`Kolik bitů nejméně potřebuje číslo ${mi(v)} v dvojkovém doplňku?`, need, 0.01, '', `S ${need} bity je rozsah −${1 << need - 1} až ${(1 << need - 1) - 1}, s ${need - 1} bity jen −${1 << need - 2} až ${(1 << need - 2) - 1}. Je potřeba <b>${need}</b>.`) });

/* 3 – sign extension */
add('aritmetika', 1, 2, 'aritmetika-doplnek', () => { const v = R(16), u = R(3) === 0, x = u ? v : sg(v, 4), f = y => bn(y, 8).replace(/(.{4})/, '$1 ');
  return S(`Čtyřbitové číslo ${b2(v, 4)} je ${u ? 'bez znaménka' : 'v dvojkovém doplňku'}. Jak se zapíše na 8 bitů, aby mělo stejnou hodnotu?`, f(x), [f(v), f(v | 240), f(v << 4), f(v | 128), f(v ^ 255)], u ? 'Číslo bez znaménka se vlevo doplní nulami.' : `Vlevo se zopakuje znaménkový bit ${v >> 3}. Hodnota zůstane ${mi(x)}.`) });

/* 4 – carry and overflow */
const PV = [
  ['Přetečení čísel se znaménkem může nastat i při sčítání kladného a záporného čísla.', 0, 'Výsledek leží mezi oběma sčítanci nebo na nich, takže se vždy vejde.'],
  ['Při odčítání čísel bez znaménka přes doplněk znamená Cₙ = 0, že A < B.', 1, 'Přenos 0 odpovídá výpůjčce.'],
  ['Sčítačka potřebuje jiné zapojení pro čísla se znaménkem a bez něj.', 0, 'Bity výsledku jsou stejné, liší se jen vyhodnocení rozsahu.'],
  ['V dvojkovém doplňku má nula dva zápisy, kladný a záporný.', 0, 'Nula má jediný zápis, samé nuly.']
];
add('aritmetika', 1, 4, 'aritmetika-preteceni', () => { if (R(4) === 0) return tfPool(PV); const want = R(4), o = k => `C₄ = ${k >> 1}, přetečení V = ${k & 1}`; let a, b, c, k; do { a = R(16); b = R(16); c = carr(a, b, 0, 4); k = (c >> 3) * 2 + (c >> 3 ^ c >> 2 & 1) } while (k !== want);
  return SA(`Čtyřbitová sčítačka sčítá ${b2(a, 4)} + ${b2(b, 4)}, C₀ = 0. Jaký je přenos z nejvyššího řádu a přetečení čísel se znaménkem?`, o(k), [0, 1, 2, 3].map(o), `Výsledek je ${bn(a + b, 4)}. Bez znaménka ${a} + ${b} = ${a + b}, proto C₄ = ${k >> 1}. Se znaménkem ${mi(sg(a, 4))} + ${b > 7 ? `(${mi(sg(b, 4))})` : b} = ${mi(sg(a, 4) + sg(b, 4))}, do rozsahu −8 až 7 se to ${k & 1 ? 'nevejde, V = 1' : 'vejde, V = 0'}.`, { keep: true }) });

/* 5 – carries inside a ripple-carry adder */
add('aritmetika', 1, 3, 'aritmetika-scitacka', () => { const a = 1 + R(15), b = 1 + R(15), c0 = R(2), c = carr(a, b, c0, 4), ok = b2(c, 4);
  return S(`Do sčítačky s postupným přenosem vstupuje A = ${b2(a, 4)}, B = ${b2(b, 4)}, C₀ = ${c0}. Jaké jsou přenosy C₄C₃C₂C₁?`, ok, wrong3(ok, [b2(a & b, 4), bn(a + b + c0, 4), b2(carr(a, b, 1 - c0, 4), 4)], c, 4), `Přenos vznikne ve stupni, kde jsou aspoň dva ze tří vstupů 1. Od nejnižšího: ${[0, 1, 2, 3].map(i => `C${'₁₂₃₄'[i]} = ${c >> i & 1}`).join(', ')}.`) });

/* 6 – equations of the adders */
add('aritmetika', 1, 2, 'aritmetika-scitacka', () => { const Q = [['součet S úplné sčítačky', ['A\\oplus B\\oplus C'], ['A+B+C', 'A\\oplus B', 'AB+C(A\\oplus B)', '(A+B)\\oplus C']], ['výstupní přenos úplné sčítačky', ['AB+C(A\\oplus B)', 'AB+C(A+B)', 'AB+AC+BC'], ['A\\oplus B\\oplus C', 'ABC', 'A+B+C', 'AB+C', '(A\\oplus B)\\,C']], ['součet S poloviční sčítačky', ['A\\oplus B', 'A\\overline{B}+\\overline{A}B'], ['A+B', 'AB', '\\overline{A\\oplus B}', '\\overline{A}\\,\\overline{B}+AB']], ['výstupní přenos poloviční sčítačky', ['AB'], ['A+B', 'A\\oplus B', '\\overline{AB}', 'A\\overline{B}']]], [n, ok, bad] = pick(Q);
  return S(`Vstupy jsou bity A, B a případný přenos zdola C. Která funkce dává ${n}?`, ok.map(T), bad.map(T), 'Součet je 1 při lichém počtu jedniček na vstupech, proto XOR. Přenos je 1, když jsou jedničky aspoň dvě.') });

/* 7 – subtractor */
add('aritmetika', 1, 4, 'aritmetika-odcitacka', () => { let a, b; do { a = R(16); b = 1 + R(15) } while (a === b); const r = a - b, ok = bn(r, 4), nb = bn(~b, 4);
  if (R(3) === 0) return S(`Sčítačka/odčítačka počítá A − B, B = ${b2(b, 4)}. Co přichází na vstupy B úplných sčítaček a na C₀?`, `${nb}, C₀ = 1`, [`${nb}, C₀ = 0`, `${b2(b, 4)}, C₀ = 1`, `${bn(-b, 4)}, C₀ = 1`, `${b2(b, 4)}, C₀ = 0`], `Hradla XOR bity B negují a jedničku přičte C₀. Dohromady ${T('\\overline{B}+1=-B')}.`);
  return S(`Sčítačka/odčítačka počítá A − B, A = ${b2(a, 4)}, B = ${b2(b, 4)}. Co je na výstupech S₃S₂S₁S₀?`, ok, wrong3(ok, [bn(r - 1, 4), bn(-r, 4), bn(a + b, 4)], r, 4), `Přičte se negované B a jednička: ${b2(a, 4)} + ${nb} + 1 = <b>${ok}</b> (přenos ze čtvrtého bitu se do výsledku nepíše).`) });

/* 8 – delay of a ripple-carry adder */
add('aritmetika', 1, 2, 'aritmetika-scitacka', () => { const n = pick([3, 5, 6, 10, 12, 16]), d = pick([0.4, 0.5, 0.6, 0.8]), ty = d - pick([0.1, 0.2]), g = 2 * n + 1, f = x => x.toFixed(1).replace('.', ',');
  return NU(`Sčítačka s postupným přenosem, počet bitů ${n}. Úplná sčítačka jsou dvě poloviční a OR. Hradlo má zpoždění typicky ${f(ty)} ns, nejvýše ${f(d)} ns. Za jak dlouho po změně vstupů A, B je zaručeně platný výstupní přenos nejvyššího stupně?`, g * d, 0.051, 'ns', `První stupeň: XOR, AND, OR = 3 hradla. Každý další jen AND a OR = 2 hradla. Celkem 3 + 2 · ${n - 1} = ${g} hradel. Zaručený čas se počítá z nejvyššího zpoždění: ${g} · ${f(d)} = <b>${f(g * d)} ns</b>.`) });

/* 9 – carry look-ahead */
const PC = [
  ['Generátor přenosů zkracuje zpoždění za cenu většího počtu hradel.', 1, 'Každý přenos má vlastní dvoustupňovou funkci vstupů.'],
  ['Zpoždění sčítačky s postupným přenosem roste s počtem bitů lineárně.', 1, 'Každý stupeň přidá dvě hradla.']
];
add('aritmetika', 1, 3, 'aritmetika-cla', () => { const k = R(5) && 1 + R(2);
  if (k === 0) return tfPool(PC);
  if (k === 1) { let a, b, G, P; do { a = R(16); b = R(16); G = a & b; P = a ^ b } while (!G || !P || G === 15); const z = R(2), v = z ? P : G, L = f => [0, 1, 2, 3].filter(i => (v >> i & 1) === f).map(i => 'bit ' + i);
    return M(`A = ${b2(a, 4)}, B = ${b2(b, 4)}, bit 0 je vpravo. Které bity přenos ${z ? 'propouštějí (P = 1, P = A ⊕ B)' : 'generují (G = 1)'}?`, L(1), L(0), z ? 'Přenos propouští bit, kde je právě jeden ze vstupů 1: vytvoří ho, jen když přišel zdola.' : 'Přenos generuje bit, kde jsou A i B rovny 1. Vznikne bez ohledu na přenos zdola.') }
  const Q = [['C_2', 'G_1+P_1G_0+P_1P_0C_0', ['G_1+P_1C_0', 'P_1+G_1P_0+G_1G_0C_0', 'G_1+G_0+P_1P_0C_0', 'G_1G_0+P_1P_0C_0', 'G_1+P_0G_0+P_1P_0C_0']], ['C_3', 'G_2+P_2G_1+P_2P_1G_0+P_2P_1P_0C_0', ['G_2+P_2C_0', 'G_2+P_2G_1+P_1G_0+P_0C_0', 'P_2+G_2P_1+G_2G_1P_0+G_2G_1G_0C_0', 'G_2+G_1+G_0+P_2P_1P_0C_0', 'G_2G_1G_0+P_2P_1P_0C_0']]], [c, ok, bad] = pick(Q);
  return S(`Jak generátor přenosů počítá ${T(c)}?`, T(ok), bad.map(T), 'Přenos vytvořil některý bit (G) a všechny bity nad ním ho propustily (P), nebo prošel až od C₀.') });

/* 10 – multiplication */
add('aritmetika', 1, 2, 'aritmetika-nasobeni', () => { const a = 3 + R(5), b = pick([3, 5, 6, 7]), k = R(3);
  if (k === 0) { const m = 3 + R(6), n = 3 + R(6); return NU(`Násobí se čísla bez znaménka o ${m} a ${n} bitech. Kolik bitů musí mít výsledek, aby se do něj vešel každý součin?`, m + n, 0.01, '', `Součin čísel o m a n bitech potřebuje m + n bitů: ${m} + ${n} = <b>${m + n}</b>. Šířka delšího čísla ani o bit víc nestačí.`) }
  if (k === 1) { const p = [0, 1, 2].filter(i => b >> i & 1).map(i => bn(a << i, 6)), all = [0, 1, 2, 3].map(i => bn(a << i, 6)).concat(bn(b, 6), bn(b << 1, 6), bn(b << 2, 6)); return M(`Písemně se násobí ${b2(a, 3)} · ${b2(b, 3)}, druhé číslo je násobitel. Které nenulové částečné součiny se sečtou?`, p, [...new Set(all)].filter(x => !p.includes(x)), `Za každou jedničku násobitele ${b2(b, 3)} se přičte ${b2(a, 3)} posunuté o pozici té jedničky: ${p.join(', ')}.`, { n: 5, must: p }) }
  const ok = bn(a * b, 6); return S(`Kolik je ${b2(a, 3)} · ${b2(b, 3)} (čísla bez znaménka)?`, ok, wrong3(ok, [bn(a + b, 6), bn(a * (b ^ 2), 6)], a * b, 6), `${a} · ${b} = ${a * b}, tedy <b>${ok}</b>. Sečtou se posunuté násobence: ${[0, 1, 2].filter(i => b >> i & 1).map(i => a << i).join(' + ')}.`) });

/* ==================== 5. outputs and buses ==================== */
/* 1 – conducting transistors of a CMOS gate */
add('sbernice', 1, 3, 'sbernice-cmos', () => { const g = pick(['nand', 'nor']), a = R(2), b = R(2), y = +GATE[g]([a, b]), G2 = g.toUpperCase(), t = (p, n) => `${p ? 'P' : 'N'}-MOS řízený vstupem ${n}`, all = [[1, 'a', a], [1, 'b', b], [0, 'a', a], [0, 'b', b]], on = all.filter(q => q[0] !== q[2]);
  if (R(3) === 0) { const net = pick([0, 1]), ser = (g === 'nand') !== !!net; return S(`Jak jsou v hradle ${G2} (CMOS, dva vstupy) zapojené tranzistory ${net ? 'P-MOS' : 'N-MOS'}?`, `${ser ? 'v sérii' : 'paralelně'} mezi výstupem a ${net ? 'napájením' : 'zemí'}`, ['v sérii', 'paralelně'].flatMap(s => ['napájením', 'zemí'].map(k => `${s} mezi výstupem a ${k}`)), `P-MOS dávají jedničku, N-MOS nulu. ${G2} je ${net ? (ser ? '1 jen při obou nulách' : '1, už když je jeden vstup 0') : (ser ? '0 jen při obou jedničkách' : '0, už když je jeden vstup 1')}, proto ${ser ? 'sériové' : 'paralelní'} zapojení.`) }
  return M(`Hradlo ${G2} v technologii CMOS má na vstupech a = ${a}, b = ${b}. Které tranzistory vedou?`, on.map(q => t(q[0], q[1])), all.filter(q => !on.includes(q)).map(q => t(q[0], q[1])), `P-MOS vede při 0, N-MOS při 1. Výstup je ${y}, takže je celá cesta otevřená jen ${y ? 'k napájení' : 'k zemi'}.`) });

/* 2 – technologies */
const TEC = [['Klidový odběr je téměř nulový, spotřeba roste s frekvencí přepínání.', 'CMOS'], ['Nezapojený vstup nemá určené napětí a musí se připojit na 0 nebo 1.', 'CMOS'], ['Výstup spínají doplňkové tranzistory P-MOS a N-MOS.', 'CMOS'], ['Logickou funkci tvoří diody, tranzistor ji jen zneguje.', 'DTL'], ['Jedničku na výstupu drží jen rezistor uvnitř hradla, takže je náběžná hrana pomalá.', 'DTL'], ['Vstupní tranzistor má více emitorů.', 'TTL'], ['Výstup totem-pole tvoří dva bipolární tranzistory NPN nad sebou.', 'TTL'], ['Jednička na výstupu je výrazně pod napájením 5 V, přibližně 3,6 V.', 'TTL']];
add('sbernice', 1, 2, 'sbernice-dtl', () => { if (R(4) === 0) { const k = pick([[5, 2.5, 4], [3.3, 1.1, 9], [5, 1, 25], [3.6, 1.8, 4]]), f = pick([1, 2]), c = x => String(x).replace('.', ','); return NU(`Obvod CMOS s napájením ${c(k[0])} V se přepracuje na ${c(k[1])} V. Frekvence přepínání se ${f === 1 ? 'nezmění' : 'zdvojnásobí'}, spínané kapacity zůstanou. Kolikrát klesne spotřeba způsobená přepínáním?`, k[2] / f, 0.05, '', `Spotřeba je úměrná frekvenci a druhé mocnině napětí: (${c(k[0])} / ${c(k[1])})² = ${k[2]}${f === 2 ? `, dvojnásobná frekvence polovinu úspory ubere` : ''}. Klesne <b>${c(k[2] / f)}krát</b>.`) }
  const p = pick(TEC); return SA(`Pro kterou technologii platí: ${p[0]}`, p[1], ['DTL', 'TTL', 'CMOS'], `Je to ${p[1]}. DTL: diody a tranzistor s rezistorem. TTL: bipolární tranzistory s dvojicí na výstupu. CMOS: doplňkové P-MOS a N-MOS.`, { keep: true }) });

/* 3 – outputs that may share a wire */
add('sbernice', 1, 3, 'sbernice-tristav', () => { const ok = ['několik výstupů s otevřeným kolektorem a pull-up rezistor', 'dva třístavové výstupy, povolení vybírá dekodér', 'několik výstupů open drain a pull-up rezistor', 'jeden výstup totem-pole a několik vstupů hradel', 'třístavový výstup a několik odpojených třístavových výstupů'], bad = ['dva výstupy totem-pole s různými daty', 'výstup CMOS a výstup totem-pole', 'dva současně povolené třístavové výstupy s různými daty', 'dva běžné výstupy CMOS a pull-up rezistor', 'výstup totem-pole a povolený třístavový výstup'];
  return M('Které výstupy a vstupy lze bezpečně připojit na jeden vodič?', ok, bad, 'Vodič smí tvrdě budit nejvýš jeden výstup. Spojovat se smějí výstupy, které umějí jen stáhnout k zemi, nebo se umějí odpojit. Pull-up konflikt dvou běžných výstupů neodstraní.', { n: 5 }) });

/* 4 – value on a tri-state line */
add('sbernice', 1, 4, 'sbernice-tristav', () => { const want = R(4), all = ['0', '1', 'Z (vodič nikdo nebudí)', 'konflikt, hrozí zkrat']; let e, d, k, v; do { e = [0, 1, 2].map(() => R(2)); d = [0, 1, 2].map(() => R(2)); v = d.filter((_, i) => e[i]); k = !v.length ? 2 : v.every(x => x === v[0]) ? v[0] : 3 } while (k !== want);
  const low = R(2); return SA(`Na společném vodiči jsou tři třístavové budiče s povolením aktivním v ${low ? 'nule' : 'jedničce'}. Co je na vodiči?`, all[k], all, `Povolené jsou budiče: ${v.length ? [1, 2, 3].filter(i => e[i - 1]).join(', ') : 'žádný'}. ${['Jejich data jsou 0.', 'Jejich data jsou 1.', 'Vodič bez pull-up rezistoru plave a nesmí se číst.', 'Dávají různé hodnoty, z napájení na zem vede cesta přes dva otevřené tranzistory.'][k]}`,
    { keep: true, fig: `<table class="truth"><thead><tr><th>budič</th><th class="sep">povolení</th><th>data</th></tr></thead><tbody>${[0, 1, 2].map(i => `<tr><td>${i + 1}</td><td class="sep">${low ? 1 - e[i] : e[i]}</td><td>${d[i]}</td></tr>`).join('')}</tbody></table>` }) });

/* 5 – pull-up resistor */
add('sbernice', 1, 3, 'sbernice-pullup', () => { const f = (x, d = 1) => x.toFixed(d).replace('.', ',');
  if (R(2)) { const u = pick([3.3, 5]), ol = 0.4, i = pick([2, 3, 4, 8]), n = 3 + R(4), c = 50 * (1 + R(4)), r = (u - ol) / i; return NU(`Počet výstupů s otevřeným kolektorem na společném vodiči je ${n}. Napájení je ${f(u)} V. Každý výstup zaručuje při proudu ${i} mA napětí nejvýš ${f(ol)} V. Kapacita vodiče je ${c} pF. Jaký nejmenší pull-up rezistor lze použít? (vstupní proudy zanedbej)`, r, 0.02 * r + 0.01, 'kΩ', `Nulu musí udržet i jediný výstup, na počtu tedy nezáleží. Na rezistoru je ${f(u)} − ${f(ol)} = ${f(u - ol)} V: ${f(u - ol)} V / ${i} mA = <b>${f(r, 2)} kΩ</b>. Kapacita omezuje rezistor shora, ne zdola.`) }
  const up = R(2); return M(`Pull-up rezistor na vodiči s otevřenými kolektory ${up ? 'zvětšíš' : 'zmenšíš'}. Co se stane?`, up ? ['náběžná hrana se zpomalí', 'proud při nule klesne', 'klesne nejvyšší použitelná frekvence'] : ['náběžná hrana se zrychlí', 'proud při nule vzroste', 'tranzistor musí při nule unést víc proudu'], up ? ['náběžná hrana se zrychlí', 'proud při nule vzroste', 'sestupná hrana se výrazně zpomalí', 'vodič bude v klidu v nule'] : ['náběžná hrana se zpomalí', 'proud při nule klesne', 'vodič bude v klidu v nule', 'výstupy se začnou navzájem zkratovat'], 'Náběžnou hranu určuje nabíjení kapacity vodiče přes rezistor, sestupnou otevřený tranzistor. Proud při nule je napájení dělené odporem.', { n: 4 }) });

/* 6 – wired AND */
add('sbernice', 1, 3, 'sbernice-kolektor', () => { if (R(2)) { const n = pick([['ab', 'cd'], ['ab', 'c'], ['abc', 'd']]), [p, q] = n, F = s => s.length > 1 ? `NAND se vstupy ${[...s].join(', ')}` : `invertor se vstupem ${s}`;
    return S(`Na jeden vodič s pull-up rezistorem jsou spojené výstupy s otevřeným kolektorem: ${F(p)} a ${F(q)}. Jaká funkce je na vodiči?`, [T(`\\overline{${p}+${q}}`), T(`\\overline{${p}}\\cdot\\overline{${q}}`)], [T(`\\overline{${p}}+\\overline{${q}}`), T(`${p}+${q}`), T(`\\overline{${p}\\cdot ${q}}`), T(`${p}\\cdot ${q}`)], `Montážní součin: ${T(`\\overline{${p}}\\cdot\\overline{${q}}=\\overline{${p}+${q}}`)}.`) }
  const g = pick(['NAND', 'NOR']), zero = R(2), fn = x => +GATE[g.toLowerCase()](x); let x; do { x = [0, 1, 2].map(() => [R(2), R(2)]) } while (x.some(q => !fn(q)) !== !!zero); const o = x.map(fn);
  return SA(`Tři hradla ${g} s otevřeným kolektorem mají spojené výstupy a společný pull-up. Vstupy jsou ${x.map(q => q.join('')).join(', ')}. Co je na vodiči?`, zero ? '0' : '1', ['0', '1', 'Z', 'konflikt'], `Samostatně by hradla dala ${o.join(', ')}. Vodič je součin: stačí jedna nula a je 0. ${zero ? '' : 'Tady ho pustila všechna, jedničku dodal rezistor. '}Konflikt nehrozí, nikdo nebudí jedničku.`, { keep: true }) });

/* 7 – sharing a bus */
const PBUS = [
  ['Na třístavové sběrnici smí být v každém okamžiku povolený nejvýš jeden budič.', 1, 'Dva povolené s různými daty tvoří zkrat.'],
  ['Stav Z je třetí logická hodnota s napětím uprostřed mezi 0 a 1.', 0, 'Znamená odpojený výstup. Napětí na vodiči určí někdo jiný.'],
  ['Adresový dekodér zaručí, že v ustáleném stavu nejsou povolené dva budiče.', 1, 'Aktivní je nejvýš jeden jeho výstup.'],
  ['Při čtení z paměti budí datové vodiče procesor.', 0, 'Při čtení je budí paměť, procesor jen poslouchá.'],
  ['Pull-up rezistor na třístavové sběrnici zajistí určenou hodnotu, když nebudí nikdo.', 1, 'Vodič pak neplave, klidová hodnota je 1.'],
  ['Na výstupech s otevřeným kolektorem hrozí zkrat, když se ozvou dvě zařízení najednou.', 0, 'Obě umějí jen stáhnout vodič k zemi, proud omezuje rezistor.'],
  ['Vnitřní sběrnice v dnešních FPGA se obvykle realizuje multiplexorem.', 1, 'Třístavové budiče mají jen vývody pouzdra.']
];
add('sbernice', 1, 3, 'sbernice-pripojeni', () => { if (R(2)) return tfPool(PBUS); const a = R(4), e = R(4) ? 1 : 0, d = [0, 1, 2].map(() => R(2)), k = e && a < 3 ? d[a] : 2;
  return SA(`Dekodér 1 ze 4 s povolením E řídí třístavové budiče zařízení 0, 1 a 2, výstup 3 je volný. Data zařízení jsou d₀ = ${d[0]}, d₁ = ${d[1]}, d₂ = ${d[2]}. Adresa je ${b2(a, 2)}, E = ${e}. Co je na společném vodiči?`, ['0', '1', 'Z'][k], ['0', '1', 'Z', 'konflikt'], !e ? 'E = 0, dekodér nemá aktivní žádný výstup a všechny budiče jsou odpojené.' : a === 3 ? 'Adresa 11 vybírá volný výstup, žádný budič není povolený.' : `Adresa ${b2(a, 2)} povolí zařízení ${a}, na vodiči jsou jeho data ${d[a]}.`, { keep: true }) });

/* 8 – SRAM transfer */
add('sbernice', 1, 3, 'sbernice-sram', () => { const k = R(3);
  if (k === 0) return OR('Seřaď kroky čtení z paměti SRAM.', ['procesor vystaví adresu', 'procesor nastaví /CS a potom /OE do 0', 'uplyne přístupová doba a data platí', 'procesor data převezme', 'procesor vrátí /OE do 1 a paměť vodiče pustí'], 'Data se smějí převzít až po přístupové době a dřív, než paměť vodiče pustí.');
  if (k === 1) return OR('Seřaď kroky zápisu do paměti SRAM.', ['procesor vystaví adresu a potom nastaví /CS do 0', 'procesor začne budit datové vodiče', 'procesor nastaví /WE do 0', 'procesor vrátí /WE do 1 a paměť data uloží', 'procesor pustí datové vodiče'], 'Adresa musí být stálá před pulzem /WE i během něj. Data musí být stálá kolem jeho konce.');
  const rd = R(2), o = (cs, oe, we, w) => `/CS = ${cs}, /OE = ${oe}, /WE = ${we}, data budí ${w}`; return S(`Který stav odpovídá ${rd ? 'čtení z paměti' : 'zápisu do paměti'} SRAM?`, rd ? o(0, 0, 1, 'paměť') : o(0, 1, 0, 'procesor'), [o(0, 0, 1, 'procesor'), o(0, 1, 0, 'paměť'), o(1, 0, 1, 'paměť'), o(1, 1, 0, 'procesor'), rd ? o(0, 1, 0, 'procesor') : o(0, 0, 1, 'paměť')], 'Signály jsou aktivní v nule. Paměť musí být vybraná (/CS = 0). Při čtení je aktivní /OE a budí paměť, při zápisu /WE a budí procesor.') });

/* 9 – I2C */
add('sbernice', 1, 3, 'sbernice-i2c', () => { const k = R(3);
  if (k === 0) { const pre = R(4), n = 7, a = [...Array(n)].map(() => R(2)), b = a.map((q, i) => i < pre ? q : i === pre ? 1 - q : R(2)), first = a[pre] === 0; return S(`Dvě řídicí zařízení začnou na I²C vysílat současně. A posílá ${a.join('')}, B posílá ${b.join('')} (první bit vlevo). Kdo sběrnici získá a kolikátý bit rozhodl?`, `${first ? 'A' : 'B'}, rozhodl ${pre + 1}. bit`, ['A', 'B'].flatMap(z => [0, 1, 2, 3, 4].map(i => `${z}, rozhodl ${i + 1}. bit`)), `Zařízení se poprvé liší v ${pre + 1}. bitu. Nula je dominantní, takže na SDA zůstane 0. Kdo pustil vodič a přečetl nulu, odmlčí se.`) }
  if (k === 1) return MT('Přiřaď dění na vodičích I²C k významu.', shuf([['sestupná hrana SDA při SCL = 1', 'START'], ['náběžná hrana SDA při SCL = 1', 'STOP'], ['změna SDA při SCL = 0', 'příprava dalšího bitu'], ['SDA = 0 v devátém taktu', 'potvrzení ACK'], ['SDA = 1 v devátém taktu', 'nikdo nepotvrdil']]).slice(0, 4), 'Během SCL = 1 se SDA nesmí měnit, proto změny při SCL = 1 slouží jako značky začátku a konce.');
  return M('Co platí pro úrovně na sběrnici I²C?', ['dominantní úroveň je 0', 'recesivní úroveň je 1', 'jedničku dodává pull-up rezistor', 'nulu může nastavit kterékoli zařízení', 'jednička je na vodiči, jen když ho pustila všechna zařízení'], ['dominantní úroveň je 1', 'jedničku budí horní tranzistor vysílače', 'při rozdílných datech vznikne zkrat', 'nulu smí nastavit jen řídicí zařízení', 'recesivní úroveň přebije dominantní'], 'Výstupy jsou s otevřeným kolektorem: umějí jen nulu, a ta proto vyhrává.', { n: 5 }) });

/* 10 – I/O buffer */
add('sbernice', 1, 2, 'sbernice-iob', () => { const k = R(3);
  if (k === 0) return S('Který zápis ve VHDL udělá z vývodu SDA výstup s otevřeným kolektorem řízený signálem q?', "<code>SDA &lt;= '0' WHEN q = '0' ELSE 'Z';</code>", ["<code>SDA &lt;= '1' WHEN q = '1' ELSE 'Z';</code>", "<code>SDA &lt;= '0' WHEN q = '0' ELSE '1';</code>", '<code>SDA &lt;= q;</code>', "<code>SDA &lt;= 'Z' WHEN q = '0' ELSE '0';</code>"], 'Otevřený kolektor umí jen nulu, nebo vodič pustit. Jedničku nikdy nebudí.');
  if (k === 1) return M('Vývod FPGA je připojený přes buffer IOBUF (I, T, O, IO). Co platí?', ['při T = 1 je výstupní budič odpojený', 'při T = 0 je na vývodu hodnota I', 'O ukazuje skutečnou hodnotu na vývodu', 'port má ve VHDL režim INOUT', 'při T = 1 může vývod budit jiné zařízení'], ['při T = 1 je na vývodu hodnota I', 'O funguje jen při T = 1', 'port má ve VHDL režim OUT', 'při T = 0 může vývod bez rizika budit i jiné zařízení', 'O je vždy rovno I'], 'T řídí třístavový výstup a je aktivní v nule. Vstupní cesta čte vývod stále.', { n: 5 });
  const t = R(2), i = R(2), x = R(2), v = t ? x : i; return SA(`IOBUF má T = ${t}, I = ${i}. Druhé zařízení na vodiči má třístavový výstup s daty ${x}, ${t ? 'povolený' : 'odpojený'}. Co je na O?`, String(v), ['0', '1', 'Z', 'konflikt'], t ? `T = 1 odpojí vlastní budič, vývod budí druhé zařízení: ${x}.` : `T = 0, vývod budí buňka hodnotou I = ${i} a tutéž hodnotu čte na O.`, { keep: true }) });

/* ==================== 6. hazardy ==================== */
/* neighbouring cells of the set that no single loop of the cover A holds together (same as in guide.js) */
const hazPairs = (A, set, n) => set.flatMap(m => [...Array(n).keys()].filter(b => !(m >> b & 1) && set.includes(m | 1 << b)).map(b => [m, m | 1 << b])).filter(([p, q]) => !A.some(c => has(c, p) && has(c, q)));
const setOf = A => all16.filter(m => A.some(c => has(c, m)));
const waveFig = (signals, o = {}) => `<div style="overflow-x:auto"><div data-wave='${JSON.stringify({ cell: 22, labelW: 40, ...o, signals })}'></div></div>`;
/* consensus of two cubes that oppose each other in exactly one variable, otherwise null */
const consOf = (p, q) => { const o = ~p.d & ~q.d & (p.v ^ q.v) & 15; return pc(o) === 1 ? { d: p.d & q.d | o, v: (p.v | q.v) & ~o, b: Math.log2(o) } : null };
/* random irredundant cover of 2–3 loops, with (haz) or without a static hazard; no hazard = the loops still use some variable both ways */
const hazFn = haz => { for (;;) { const A = [...Array(haz ? 2 + R(2) : 3)].map(() => cube(4, pick([1, 2, 2]))), on = setOf(A); if (on.length > 12) continue;
  if (A.some((c, i) => A.some((e, j) => j !== i && cellsOf(c, 4).every(m => has(e, m))))) continue; if (!A.some((c, i) => A.some((e, j) => j > i && consOf(c, e)))) continue;
  const h = hazPairs(A, on, 4); if (!!h.length === !!haz) return { A, on, h } } };
const X = b => T('x_' + b), HK = ['souběhový hazard', 'statický hazard', 'dynamický hazard', 'žádný hazard'];

/* 1 – kind of hazard from a waveform */
add('hazardy', 1, 3, 'hazardy-druhy', () => { const k = R(4), at = 4 + R(4), n = 16, a0 = R(2), y0 = R(2), w = 1 + R(2), dl = 1 + R(2), step = (v, t) => [...Array(n).keys()].map(i => i < t ? v : 1 - v).join('');
  const pulse = (v, end) => [...Array(n).keys()].map(i => { const u = i - at - dl; return u < 0 ? v : u < w ? 1 - v : u < 2 * w ? v : end }).join(''), b = R(2);
  const y = k === 0 || k === 1 ? pulse(y0, y0) : k === 2 ? pulse(y0, 1 - y0) : step(y0, at + dl);
  return SA('Na průběhu jsou vstupy a, b a výstup y kombinačního obvodu. Co ukazuje?', HK[k], HK, ['Mění se oba vstupy současně. Výstup prošel hodnotou mezistavu.', 'Mění se jediný vstup, výstup měl zůstat stejný, a přesto udělal impuls.', 'Mění se jediný vstup a výstup se měl změnit jednou. Změnil se třikrát.', 'Výstup se změnil jednou, jen se zpožděním. To je normální chování.'][k],
    { keep: true, fig: waveFig([{ name: 'a', d: step(a0, at), c: 1 }, { name: 'b', d: k === 0 ? step(b, at) : String(b).repeat(n), c: 3 }, { name: 'y', d: y, c: 2 }]) }) });

/* 2 – delay of a path */
add('hazardy', 1, 3, 'hazardy-zpozdeni', () => { const k = 3 + R(3), hl = 5 + R(6), lh = hl + 1 + R(4), up = R(2), nHL = up ? Math.ceil(k / 2) : Math.floor(k / 2), nLH = k - nHL, val = nHL * hl + nLH * lh;
  return NU(`Signál a vede na výstup přes hradla NAND zapojená za sebou, jejich počet je ${k}. Jejich ostatní vstupy jsou trvale 1. Vstup d je připojený až na poslední z nich. Každé hradlo má t<sub>pLH</sub> = ${lh} ns a t<sub>pHL</sub> = ${hl} ns. Za jak dlouho se na výstupu projeví ${up ? 'vzestupná' : 'sestupná'} hrana signálu a?`, val, 0.01, 'ns',
    `Rozhoduje hrana na výstupu každého hradla a NAND ji pokaždé otočí. První výstup jde ${up ? 'dolů' : 'nahoru'}, další se střídají: ${nHL} × t<sub>pHL</sub> + ${nLH} × t<sub>pLH</sub> = ${nHL} · ${hl} + ${nLH} · ${lh} = <b>${val} ns</b>. Vstup d se nemění, jeho kratší cesta nehraje roli.`) });

/* 3 – inertial × transport */
add('hazardy', 1, 2, 'hazardy-setrvacne', () => { const d = 3 + R(5), tr = R(3) === 0, ws = sample([...Array(12).keys()].map(i => i + 1).filter(w => w !== d), 6), ok = ws.filter(w => w > d), no = ws.filter(w => w < d), ns = w => `${w} ns`;
  if (R(3) === 0) return S(`Co udělá ${tr ? 'dopravní' : 'setrvačné'} zpoždění ${d} ns s impulsem dlouhým ${d - 1 - R(d - 2)} ns?`, tr ? 'posune ho a délku zachová' : 'pohltí ho, na výstupu se nic nestane', ['posune ho a délku zachová', 'pohltí ho, na výstupu se nic nestane', `prodlouží ho na ${d} ns`, 'zkrátí ho o délku zpoždění', 'propustí ho bez posunutí'], 'Dopravní zpoždění průběh jen posouvá. Setrvačné navíc pohltí impulsy kratší než zpoždění.');
  if (!ok.length || !no.length) return tfPool(PH.slice(0, 3));
  return M(`Hradlo má setrvačné zpoždění ${d} ns. Které impulsy na vstupu se objeví i na výstupu?`, ok.map(ns), no.map(ns), `Projdou jen impulsy, které nejsou kratší než zpoždění ${d} ns. Dopravní zpoždění by propustilo všechny.`, { n: 5 }) });

/* 4 – expression with a static hazard */
add('hazardy', 1, 4, 'hazardy-konsensus', () => { const g = hazFn(1), ok = [hazFn(0), hazFn(0), hazFn(0)], [p, q] = g.h[0], t = A => T('y=' + formTex(A, 4, 0));
  return S('Který výraz realizovaný jako AND–OR má statický hazard?', t(g.A), ok.map(o => t(o.A)), `Pole ${p} a ${q} jsou obě 1 a liší se jen v ${X(Math.log2(p ^ q))}, ale žádný term je nepokrývá společně. V ostatních výrazech každou takovou dvojici drží jeden společný term.`) });

/* 5 – hazard in a map */
add('hazardy', 1, 4, 'hazardy-mapa', () => { for (;;) { const knf = R(2), g = hazFn(1), near = [], str = ([p, q]) => `${p} a ${q}`;
  for (const m of g.on) for (const b of [1, 2, 4, 8]) if (!(m & b) && g.on.includes(m | b) && !g.h.some(h => h[0] === m && h[1] === (m | b))) near.push([m, m | b]);
  if (near.length < 3) continue; const h = pick(g.h);
  return S(`Mapa má vyznačené smyčky ${knf ? 'nul (tvar OR–AND)' : 'jedniček (tvar AND–OR)'}. Mezi kterými poli může při změně jedné proměnné vzniknout glitch?`, g.h.map(str), near.map(str), `Hazard je mezi sousedními poli, která nemají společnou smyčku: ${g.h.map(str).join('; ')}. Uvnitř jedné smyčky drží výstup stále stejné hradlo.`,
    { fig: mapFig({ f: 'y', values: all16.map(m => g.on.includes(m) !== !!knf ? '1' : '0').join(''), groups: g.A.map(c => ({ cells: cellsOf(c, 4) })) }) }) } });

/* 6 – consensus term */
add('hazardy', 1, 5, 'hazardy-konsensus', () => { for (;;) { const p = cube(4, pick([1, 2])), q = cube(4, 2), c = consOf(p, q), knf = R(3) === 0; if (!c) continue; const g = [p, q], t = z => T(termTex(z, 4, knf)), fx = [0, 1, 2, 3].filter(b => !(c.d >> b & 1)); if (!hazPairs(g, setOf(g), 4).length || !fx.length) continue;
  const f = pick(fx), bad = [{ d: c.d, v: c.v ^ 1 << f }, { d: c.d & ~(1 << c.b), v: c.v }, { d: c.d & ~(1 << c.b), v: c.v | 1 << c.b }, { d: c.d, v: c.v ^ (15 & ~c.d) }, ...(fx.length > 1 ? [{ d: c.d | 1 << f, v: c.v & ~(1 << f) }] : []), p, q].map(t).filter(s => s !== t(c));
  return S(`Který ${knf ? 'činitel' : 'term'} odstraní statický hazard funkce ${T('y=' + formTex(g, 4, knf))}?`, t(c), bad, `Přímo i negovaně je tu ${X(c.b)}. Konsensus je ${knf ? 'součet' : 'součin'} toho, co zbude z obou ${knf ? 'činitelů' : 'termů'} po jejím vynechání. Hodnotu funkce nezmění a na ${X(c.b)} nezávisí.`) } });

/* 7 – which change triggers the glitch */
add('hazardy', 1, 3, 'hazardy-glitch', () => { const [x, a, b] = shuf(['a', 'b', 'c', 'd']), pos = R(2), sw = R(2), l = sw ? N(x, 1) : x, r = sw ? x : N(x, 1), f = pos ? `(${l}+${a})(${r}+${b})` : `${l}\\,${a}+${r}\\,${b}`, k = pos ? 0 : 1, o = (z, v, e, g) => `${T(`${z}=${v}`)}, ${T(x)} ${e ? 'roste' : 'klesá'}, impuls ${g ? '0→1→0' : '1→0→1'}`, z = `${a}=${b}`;
  return S(`Funkce ${T('y=' + f)} je zapojená jako ${pos ? 'OR–AND' : 'AND–OR'}. Všechna hradla mají stejné zpoždění, negaci ${T(x)} vyrábí invertor. Kdy vznikne glitch?`, o(z, k, pos, pos), [o(z, k, !pos, pos), o(z, 1 - k, pos, pos), o(z, k, pos, !pos), o(z, 1 - k, !pos, !pos)],
    `Při ${T(`${z}=${k}`)} zbude ${T(pos ? `${x}\\cdot\\overline{${x}}` : `${x}+\\overline{${x}}`)}. Invertor je pozadu, takže ${pos ? `po vzestupné hraně jsou chvíli oba signály 1` : `po sestupné hraně jsou chvíli oba signály 0`}. Na opačné hraně mají chvíli také stejnou hodnotu, ale tu, která výstup nezmění.`) });

/* 8 – assumptions and scope of the method */
add('hazardy', 1, 2, 'hazardy-mapa', () => { if (R(2)) return M('Za jakých předpokladů lze statický hazard odstranit přidáním termu nalezeného v mapě?', ['v jednom okamžiku se mění jediná vstupní proměnná', 'obvod má dvoustupňovou strukturu', 'zapojení odpovídá smyčkám v mapě, například NAND–NAND'], ['všechna hradla mají stejné zpoždění', 'výraz je minimální', 'funkce nemá neurčené stavy', 'na výstupu je registr', 'mění se nejvýš dvě proměnné současně', 'funkce má nejvýš tři proměnné'], 'Metoda předpokládá změnu jediné proměnné a dvoustupňovou strukturu. Na konkrétních zpožděních nezáleží, přidaný term drží výstup při každém z nich.', { n: 5 });
  return MT('Přiřaď přechod k druhu hazardu.', shuf([['mění se dva vstupy, výstup projde hodnotou mezistavu', 'souběhový'], ['mění se jeden vstup, výstup 1→0→1', 'statický'], ['mění se jeden vstup, výstup 0→1→0→1', 'dynamický'], ['mění se jeden vstup, výstup 0→1', 'bez hazardu']]), 'Rozhoduje, kolik vstupů se mění a kolikrát se výstup měl změnit.') });

/* 9 – where a glitch matters, how to suppress it */
add('hazardy', 1, 3, 'hazardy-potlaceni', () => { const k = R(3);
  if (k === 0) { const bad = ['hodinový vstup čítače', 'asynchronní reset registru', 'asynchronní nastavení (Preset) klopného obvodu', 'zápisový signál /WE asynchronní paměti'], ok = ['datový vstup D registru řízeného stejnými hodinami', 'LED na přípravku', 'vstup sčítačky, za kterou je registr', 'synchronní reset registru se stejnými hodinami']; return M('Kam nesmí vést výstup kombinačního obvodu, který dělá glitche?', bad, ok, 'Nebezpečné jsou vstupy, které reagují okamžitě na hranu nebo úroveň. Synchronní vstupy se čtou až na hraně hodin, kdy je signál ustálený.', { n: 5 }) }
  if (k === 1) { const s = 6 + R(15), g = 1 + R(4), T0 = [s - 1 - R(4), s + 3 + R(8)], good = R(2); return S(`Kombinační obvod se ustálí nejpozději ${s} ns po náběžné hraně hodin, poslední glitch trvá ${g} ns. Registr na výstupu čte další náběžnou hranou, perioda je ${T0[good]} ns. Co se uloží? (předstih zanedbej)`, good ? 'vždy ustálená hodnota' : 'může se uložit falešná hodnota', ['vždy ustálená hodnota', 'může se uložit falešná hodnota', 'registr každý glitch pohltí bez ohledu na periodu', 'glitch registr překlopí mimo hranu hodin'], `Rozhoduje doba ustálení proti periodě: ${s} ns a ${T0[good]} ns. Délka glitche sama nerozhoduje a mimo hranu se registr nemění.`) }
  return MT('Přiřaď způsob potlačení k jeho vlastnosti.', shuf([['konsensuální term', 'odstraní jen statický hazard při změně jednoho vstupu'], ['filtr na výstupu', 'nouzové řešení, zpomalí i správné hrany'], ['registr na výstupu', 'účinný na všechny druhy, výstup zpozdí o takt'], ['Grayův kód na vstupech', 'zabrání současné změně více vstupů']]), 'Konsensus mění kombinační obvod, filtr a registr řeší až jeho výstup, Grayův kód vstupy.') });

/* 10 – statements */
const PH = [
  ['Setrvačné zpoždění pohltí impulsy kratší, než je samo.', 1, 'Proto se jím modelují hradla.'],
  ['Dopravní zpoždění propustí i velmi krátký impuls.', 1, 'Průběh jen posune, jako vodič.'],
  ['Ve VHDL je zpoždění AFTER bez dalšího slova dopravní.', 0, 'Bez uvedení je setrvačné, dopravní se píše se slovem TRANSPORT.'],
  ['Hodnota t_pLH se vybírá podle hrany na vstupu hradla.', 0, 'Rozhoduje hrana na výstupu.'],
  ['Konsensuální term změní pravdivostní tabulku funkce.', 0, 'V ustáleném stavu je nadbytečný, jen drží výstup během přechodu.'],
  ['Obvod bez statických hazardů bývá větší než minimální.', 1, 'Přidaná smyčka je z pohledu minimalizace zbytečná.'],
  ['Souběhový hazard se odstraní přidáním smyčky do mapy.', 0, 'Mezistav je pole s jinou hodnotou. Smyčka by změnila funkci.'],
  ['Algebraická úprava výrazu může změnit zpoždění i hazardy obvodu.', 1, 'Ustálené hodnoty zůstanou, cesty signálů ne.'],
  ['Dynamický hazard se projeví sudým počtem změn výstupu.', 0, 'Výstup končí v opačné hodnotě, počet změn je tedy lichý, aspoň tři.'],
  ['Dvě smyčky, které se dotýkají jen přes okraj mapy, hazard způsobit nemohou.', 0, 'Pole na protějších okrajích sousedí stejně jako kterákoli jiná.'],
  ['Pravidlo a + ā = 1 platí i během přechodu.', 0, 'Zpožděná negace má chvíli stejnou hodnotu jako a.'],
  ['Registr na výstupu odstraní vliv všech druhů hazardů, pokud se logika ustálí před hranou hodin.', 1, 'Čte se až ustálená hodnota.']
];
add('hazardy', 1, 2, 'hazardy-glitch', () => tfPool(PH));

/* 11, 12 – expansion for every variable, 4–5 variables: condition of the hazard and the complete repair.
   conds: [variable, cube of the condition]; the repair terms are the same cubes */
const hzAll = (A, n) => { const on = [...Array(1 << n).keys()].filter(m => A.some(c => has(c, m))), H = hazPairs(A, on, n); return [...Array(n).keys()].flatMap(b => { const set = H.filter(([p, q]) => (p ^ q) === 1 << b).flat(); return set.length ? coversOf(set, primesOf(set, [], n), n)[0].map(c => [b, c]) : [] }) };
const hzRnd = want => { for (;;) { const n = pick([4, 5]), A = [...Array(3)].map(() => cube(n, n - 2 - R(2)));
  if (A.some((c, i) => A.some((e, j) => j !== i && cellsOf(c, n).every(m => has(e, m)))) || A.reduce((u, c) => u | ((1 << n) - 1 & ~c.d), 0) !== (1 << n) - 1) continue;
  const h = hzAll(A, n), fix = [...new Map(h.map(([, c]) => [c.d + ',' + c.v, c])).values()]; if (h.length !== want || fix.length !== want) continue;
  const clean = F => { const C = [...A, ...F], f = m => A.some(c => has(c, m)); return F.every(c => cellsOf(c, n).every(f)) && !hzAll(C, n).length };
  if (clean(fix) && fix.every(c => !clean(fix.filter(x => x !== c)))) return { n, A, h, fix, clean } } };
const hzTex = (b, c, n) => T([...Array(n).keys()].reverse().map(i => i === b ? `x_${i}{\\updownarrow}` : c.d >> i & 1 ? `\\tilde{x}_${i}` : N('x_' + i, !(c.v >> i & 1))).join('\\,'));
const flipV = (c, b) => ({ d: c.d, v: c.v ^ 1 << b }), freeV = (c, b) => ({ d: c.d | 1 << b, v: c.v & ~(1 << b) }), fixV = (c, b, x) => ({ d: c.d & ~(1 << b), v: c.v | x << b });
const litsOf = (c, n) => [...Array(n).keys()].filter(b => !(c.d >> b & 1));
add('hazardy', 1, 4, 'hazardy-konsensus', () => { for (;;) { const { n, A, h } = hzRnd(1 + R(2)), [b, c] = pick(h), on = m => A.some(q => has(q, m)), isH = (x, q) => q.d >> x & 1 && cellsOf(q, n).every(m => on(m) && !A.some(t => has(t, m) && has(t, m ^ 1 << x)));
  const L = litsOf(c, n), W = [...L.map(x => [b, flipV(c, x)]), ...L.map(x => [b, freeV(c, x)]), ...L.map(x => [x, freeV(fixV(c, b, R(2)), x)])].filter(([x, q]) => !isH(x, q)), w = [...new Set(W.map(([x, q]) => hzTex(x, q, n)))]; if (w.length < 3) continue;
  return S(`Funkce ${T('y=' + formTex(A, n, 0))} je zapojená jako AND–OR. Která podmínka popisuje vznik statického hazardu? (↕ = mění se, vlnovka = nezáleží)`, hzTex(b, c, n), w, `Rozklad podle ${X(b)}: po vynechání ${X(b)} musí být 1 zbytek termu s negací i zbytek termu bez ní a žádný jiný term výstup nedrží. To platí pro ${hzTex(b, c, n)}.${h.length > 1 ? ' Funkce má ještě druhý hazard: ' + h.filter(x => x[1] !== c).map(([x, q]) => hzTex(x, q, n)).join(', ') + '.' : ''}`) } });
add('hazardy', 1, 4, 'hazardy-konsensus', () => { for (;;) { const { n, A, h, fix, clean } = hzRnd(R(4) ? 2 : 1), str = F => F.map(c => T(termTex(c, n, 0))).sort().join(' a '), all = fix.flatMap((c, i) => { const rep = q => fix.map((x, j) => j === i ? q : x); return [...litsOf(c, n).map(x => rep(flipV(c, x))), ...litsOf(c, n).filter(() => litsOf(c, n).length > 1).map(x => rep(freeV(c, x)))] });
  const w = [...new Set([...shuf(all).filter(F => !clean(F)).map(str)])], one = fix.length > 1 ? 'jen ' + str([pick(fix)]) : null; if (w.length < 3) continue; const ok = str(fix), o = shuf([ok, ...(one ? [one, ...w.slice(0, 2)] : w.slice(0, 3))]);
  return SA(`Funkce ${T('y=' + formTex(A, n, 0))} je zapojená jako AND–OR. Co musíš přidat, aby neměla žádný statický hazard?`, ok, o, `Projdi všechny proměnné, které jsou ve výrazu přímo i negovaně. ${h.map(([b, c]) => `Při změně ${X(b)} vznikne hazard ${hzTex(b, c, n)}, opraví ho ${T(termTex(c, n, 0))}`).join('. ')}. Opravný term nesmí změnit funkci.`) } });

/* ==================== 7. programovatelné obvody ==================== */
/* 1 – which array is programmable */
add('pld', 0, 3, 'pld-pole', () => { const D = { PROM: ['pevné', 'programovatelné'], PAL: ['programovatelné', 'pevné'], FPLA: ['programovatelné', 'programovatelné'] }, k = R(3), n = pick(Object.keys(D)), o = ([a, b]) => `pole AND ${a}, pole OR ${b}`, all = [...Object.values(D), ['pevné', 'pevné']].map(o);
  if (k === 0) return SA(`Která pole programuje uživatel v obvodu ${n}?`, o(D[n]), all, 'PROM má v poli AND pevně všechny mintermy. PAL má pevné pole OR. FPLA má programovatelná obě pole.');
  if (k === 1) return MT('Přiřaď obvod k tomu, kdo a kolikrát ho programuje.', shuf([['PAL', 'uživatel, jednou'], ['PLA', 'výrobce při výrobě čipu'], ['GAL', 'uživatel, opakovaně (EEPROM)'], ['FPGA s pamětí SRAM', 'uživatel, po každém zapnutí znovu']]), 'PLA je dané výrobou, FPLA je její verze pro uživatele. GAL lze smazat. FPGA se SRAM ztratí konfiguraci bez napájení.');
  const s = 1 + R(2), a = s + 1 + R(2), b = s + 1 + R(2), pal = R(2); return NU(`Dvě funkce v minimálním součtovém tvaru mají ${a} a ${b} termy, z toho společných je ${s}. Kolik termů celkem se vytvoří v obvodu ${pal ? 'PAL' : 'FPLA'}?`, pal ? a + b : a + b - s, 0.01, '', pal ? `PAL má pevné pole OR, každý výstup má vlastní termy: ${a} + ${b} = <b>${a + b}</b>. Společné termy se vytvoří dvakrát.` : `FPLA má programovatelné i pole OR, společný term se vytvoří jednou: ${a} + ${b} − ${s} = <b>${a + b - s}</b>.`) });

/* 2 – recognise the kind of circuit */
const DEV = [['ASIC', ['je navržený a vyrobený pro jednu aplikaci jednoho zákazníka', 'má drahou přípravu výroby, ale ve velké sérii nejlevnější kus']], ['ASSP', ['má pevnou funkci pro běžnou úlohu a prodává se více zákazníkům']], ['SoC', ['má na jednom čipu procesor, paměti a periferie, ale žádnou programovatelnou logiku']], ['SoC FPGA', ['má na jednom čipu procesor i programovatelnou logiku']], ['CPLD', ['má několik bloků AND–OR s makrobuňkami kolem centrální propojovací matice', 'má konfiguraci v EEPROM nebo flash a pracuje hned po zapnutí']], ['FPGA', ['tvoří funkce v tabulkách LUT rozložených po celém čipu', 'má konfiguraci obvykle v SRAM a po zapnutí ji načítá']], ['GAL', ['má programovatelné pole AND, výstupní makrobuňky a lze ho opakovaně mazat']]];
add('pld', 0, 2, 'pld-vyvoj', () => { const d = pick(DEV); return S(`Který obvod ${pick(d[1])}?`, d[0], DEV.map(x => x[0]), `${d[0]}: ${d[1].join('; ')}.`) });

/* 3 – CPLD × FPGA */
add('pld', 0, 3, 'pld-fpga', () => { const f = R(2), C = ['má centrální propojovací matici', 'drží konfiguraci i bez napájení', 'má předem dobře známé zpoždění', 'tvoří funkce v poli AND–OR', 'pracuje ihned po zapnutí'], F = ['tvoří funkce v tabulkách LUT', 'má spoje rozložené po celém čipu', 'po zapnutí načítá konfiguraci', 'obsahuje bloky RAM a násobičky', 'má zpoždění závislé na rozmístění a propojení'];
  return M(`Co je typické pro ${f ? 'FPGA s konfigurací v SRAM' : 'CPLD'}?`, f ? F : C, f ? C : F, 'CPLD: pole AND–OR, centrální matice, trvalá konfigurace. FPGA: LUT, rozložené spoje, konfigurace v SRAM, hotové bloky.', { n: 5 }) });

/* 4 – contents and size of a LUT */
const LF = [['x_2x_1+x_0', (c, b, a) => c & b | a], ['x_2\\oplus x_0', (c, b, a) => c ^ a], ['x_2(x_1+x_0)', (c, b, a) => c & (b | a)], ['\\overline{x_2}\\,x_1+x_0', (c, b, a) => (1 - c) & b | a], ['x_2\\oplus x_1\\oplus x_0', (c, b, a) => c ^ b ^ a], ['\\overline{x_1x_0}', (c, b, a) => 1 - (b & a)], ['x_1x_0+\\overline{x_2}', (c, b, a) => b & a | 1 - c]];
add('pld', 0, 3, 'pld-lut', () => { const k = R(4);
  if (k < 2) { const str = f => [...Array(8).keys()].map(m => f(m >> 2 & 1, m >> 1 & 1, m & 1)).join(''), [t, f] = pick(LF), ok = str(f), c = s => `<code>${s}</code>`, inv = [...ok].map(q => 1 - q).join(''), rev = [...ok].reverse().join('');
    return S(`Jaké bity se uloží do LUT pro funkci ${T('y=' + t)}? Adresa je ${T('x_2x_1x_0')}, bity jsou zapsané od adresy 0 (vlevo) do 7.`, c(ok), [inv, rev, ...LF.map(q => str(q[1]))].filter(s => s !== ok).map(c), `LUT je uložená pravdivostní tabulka: pro adresy 000 až 111 vyjde ${c(ok)}.`) }
  if (k === 2) { const n = 3 + R(4), q = 2 + R(6); return NU(`Logický blok FPGA má ${q} ${q < 5 ? 'tabulky' : 'tabulek'} LUT s ${n} vstupy a ${plK(2 * q)}. Kolik konfiguračních bitů zabere obsah těchto LUT?`, q * 2 ** n, 0.01, 'bitů', `Jedna LUT má 2<sup>${n}</sup> = ${2 ** n} bitů, celkem ${q} · ${2 ** n} = <b>${q * 2 ** n}</b>. Klopné obvody do obsahu tabulek nepatří.`) }
  const a = 4 + R(6), m = pick([4, 8]); return NU(`Paměť PROM: počet adresových vstupů ${a}, počet datových výstupů ${m}. Realizuje kombinační obvod. O kolik bitů bude větší, když obvodu přidáš jeden vstup?`, 2 ** a * m, 0.01, 'bitů', `Původně 2<sup>${a}</sup> · ${m} = ${2 ** a * m} bitů. Každý vstup navíc velikost zdvojnásobí, přibude tedy dalších <b>${2 ** a * m}</b>.`) });

/* 5 – order of the design flow, products of the steps */
add('pld', 0, 3, 'pld-navrh', () => R(2) ? OR('Seřaď kroky návrhu pro FPGA.', ['popis obvodu ve VHDL', 'funkční simulace', 'syntéza', 'implementace', 'časová simulace', 'vytvoření bitstreamu a konfigurace'], 'Logika se ověří dřív, než se syntetizuje. Skutečná zpoždění jsou známá až po implementaci.')
  : MT('Přiřaď krok k tomu, co v něm vznikne.', shuf([['syntéza', 'netlist z LUT a klopných obvodů'], ['implementace', 'rozmístění prvků na čipu a jejich spoje'], ['konfigurace', 'obvod v čipu začne pracovat'], ['funkční simulace', 'průběhy signálů bez zpoždění']]), 'Syntéza určí, z jakých prvků obvod bude. Implementace jim dá konkrétní místa a propojí je.'));

/* 6 – which step or file solves it */
const PF = [
  ['Funkční simulace odhalí, že se signál nestihne ustálit během periody hodin.', 0, 'Zpoždění nezná. Ukáže ho až časová simulace nebo analýza po implementaci.'],
  ['Časová simulace závisí na zvoleném čipu.', 1, 'Používá skutečná zpoždění jeho prvků a spojů.'],
  ['Soubor .xdc popisuje, jakou logickou funkci má obvod.', 0, 'Obsahuje omezení: vývody, napěťové standardy, periodu hodin. Funkci popisuje VHDL.'],
  ['Výsledkem syntézy je posloupnost instrukcí pro procesor ve FPGA.', 0, 'Výsledkem je zapojení, tedy netlist.'],
  ['Úspěšná syntéza zaručuje, že obvod dělá, co má.', 0, 'Zaručuje jen, že popis jde převést na zapojení. Chování ověří simulace.'],
  ['Syntéza může odstranit nadbytečnou logiku.', 1, 'Optimalizace je její součást. Odstraní třeba i konsensuální term.']
];
add('pld', 0, 3, 'pld-simulace', () => { if (R(3) === 0) return tfPool(PF); if (R(2)) return M('Co patří do souboru .xdc?', ['přiřazení portu k vývodu pouzdra', 'napěťový standard vývodu', 'perioda hodinového signálu'], ['popis entity a architektury', 'testovací průběhy vstupů', 'obsahy tabulek LUT', 'seznam klopných obvodů po syntéze', 'pravdivostní tabulka obvodu'], 'Soubor .xdc doplňuje to, co VHDL neříká: vývody, elektrické vlastnosti a požadavky na čas.', { n: 5 });
  const Q = [['V podmínce je místo AND napsané OR.', 'funkční simulace'], ['Cesta mezi dvěma registry je delší než perioda hodin.', 'časová analýza po implementaci'], ['Dlouhý spoj mezi vzdálenými bloky zpozdí signál.', 'časová analýza po implementaci'], ['Čítač se vrací na nulu o jeden krok dřív.', 'funkční simulace'], ['Prioritní kodér dává přednost nesprávnému vstupu.', 'funkční simulace']], q = pick(Q);
  return SA(`${q[0]} Který krok tuto chybu odhalí jako první?`, q[1], ['funkční simulace', 'syntéza', 'časová analýza po implementaci', 'konfigurace'], 'Chyby v logice ukáže už funkční simulace. Zpoždění spojů jsou známá až po rozmístění a propojení. Syntéza chování neposuzuje.', { keep: true }) });

/* ==================== 8. VHDL: typy ==================== */
const cd = s => `<code>${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`, V9 = [...'UX01ZWLH-'], q1 = c => cd(`'${c}'`), q2 = s => cd(`"${s}"`);
const RES = ['UUUUUUUUU', 'UXXXXXXXX', 'UX0X0000X', 'UXX11111X', 'UX01ZWLHX', 'UX01WWWWX', 'UX01LWLWX', 'UX01HWWHX', 'UXXXXXXXX'], res = (a, b) => RES[V9.indexOf(a)][V9.indexOf(b)];

/* 1 – values of std_logic: meaning, resolved value */
const MEAN = [['U', 'neinicializovaný signál'], ['X', 'konflikt silných hodnot'], ['Z', 'odpojený výstup'], ['W', 'konflikt slabých hodnot'], ['L', 'slabá nula, například pull-down'], ['H', 'slabá jednička, například pull-up'], ['-', 'na hodnotě nezáleží'], ['1', 'silná jednička z výstupu hradla']];
const PV8 = [
  ["Porovnání 'H' = '1' je pravda.", 0, 'Operátor = porovnává doslovně, jsou to dvě různé hodnoty.'],
  ["Pomlčka '-' v běžném porovnání = znamená libovolnou hodnotu.", 0, "Porovnává se doslovně se znakem '-'. K porovnání s libovolnou hodnotou slouží std_match nebo ?=."],
  ['Typ std_ulogic má jinou sadu hodnot než std_logic.', 0, 'Hodnoty jsou stejné, chybí mu rozlišovací funkce.'],
  ['Hodnota U v simulaci znamená, že signálu ještě nikdo nic nepřiřadil.', 1, 'Je to počáteční hodnota typu std_logic.'],
  ['Dva zdroje jednoho signálu typu std_ulogic ohlásí chybou nejpozději elaborace.', 1, 'Typ nemá rozlišovací funkci, takže signál smí mít jen jeden zdroj. Kolik jich opravdu je, se s jistotou ví až při sestavení celého návrhu, tedy při elaboraci.']
];
add('vhdl', 0, 3, 'vhdl-logic', () => { const k = R(5);
  if (k === 0) { const m = sample(MEAN, 4); return MT('Přiřaď hodnotě typu std_logic její význam.', m.map(([c, t]) => [q1(c), t]), m.map(([c, t]) => `${q1(c)}: ${t}`).join('<br>')) }
  if (k === 1) return tfPool(PV8);
  const n = 2 + R(2), pool = shuf([...'01ZLHZWX01HL']), d = pool.slice(0, n), r = d.reduce(res), bad = ['0', '1', 'X', 'Z', 'W', 'L', 'H'].filter(c => c !== r);
  return S(`Do signálu typu std_logic přiřazují současně zdroje s hodnotami ${d.map(q1).join(', ')}. Jakou hodnotu bude mít?`, q1(r), bad.map(q1), `Silné hodnoty (0, 1, X) přebijí slabé (L, H, W) a ty přebijí Z. Neshoda stejně silných dá X, u slabých W. Výsledek je ${q1(r)}.`) });

/* 2 – entity, objects, identifiers */
add('vhdl', 0, 2, 'vhdl-zapis', () => { const ok = ['q_i', 'Mux4', 'load_L', 'a1b2', 'State_t', 'data_in_2', 'x', 'CLK_100MHz'], bad = ['2data', '_reset', 'sum_', 'my__sig', 'data-in', 'signal', 'x.1', 'entity', 'out', 'a b'];
  if (R(3)) return M('Které zápisy jsou platné základní identifikátory ve VHDL?', ok.map(cd), bad.map(cd), 'Začíná písmenem, obsahuje písmena, číslice a podtržítka. Podtržítko nesmí být poslední ani dvakrát za sebou a nesmí jít o klíčové slovo (signal, entity, out).', { n: 6 });
  return S(`Který zápis označuje jiný objekt než ${cd('Reset')}?`, cd('Reset_n'), ['RESET', 'reset', 'ReSeT'].map(cd), 'VHDL v základních identifikátorech nerozlišuje velikost písmen.') });

add('vhdl', 0, 3, 'vhdl-stavba', () => { const k = R(3);
  if (k === 0) return MT('Přiřaď část popisu k tomu, co obsahuje.', shuf([['ENTITY', 'jména, směry a typy portů'], ['ARCHITECTURE před BEGIN', 'deklarace vnitřních signálů'], ['ARCHITECTURE za BEGIN', 'souběžné příkazy'], ['USE', 'zpřístupnění balíku']]), 'Entita je pohled zvenku, architektura vnitřek. Před BEGIN se deklaruje, za ním jsou příkazy.');
  if (k === 1) return M('Co platí pro signál, proměnnou a konstantu?', [`do signálu se přiřazuje ${cd('<=')}`, `do proměnné se přiřazuje ${cd(':=')}`, `počáteční hodnota signálu se píše ${cd(':=')}`, 'proměnná se změní okamžitě', 'signál se deklaruje v architektuře před BEGIN', 'přiřazení do signálu se projeví odloženě'], [`do signálu se přiřazuje ${cd(':=')}`, 'signál se změní v okamžiku zápisu', 'konstantu lze během simulace přepsat', `počáteční hodnota signálu se píše ${cd('<=')}`, 'port IN lze uvnitř architektury přepsat'], 'Signál je vodič s odloženým přiřazením, proměnná se mění hned. Inicializace se u všech píše :=.', { n: 5 });
  const e = pick([['t &lt;= a AND b;', 'y &lt;= t OR c;', 'y=ab+c'], ['t &lt;= a NOR b;', 'y &lt;= t NAND c;', 'y=\\overline{\\overline{a+b}\\cdot c}'], ['t &lt;= NOT a;', 'y &lt;= t AND (b OR c);', 'y=\\overline{a}\\,(b+c)']]);
  return S(`V architektuře jsou souběžné příkazy<pre><code style="font-variant-ligatures:none">${e[1]}\n${e[0]}</code></pre>Co obvod realizuje?`, T(e[2]), ['výstup je trvale U, t se čte dřív, než dostane hodnotu', 'výstup je o jeden takt hodin opožděný', 'překladač ohlásí chybu, t musí být přiřazené dřív'], 'Souběžné příkazy jsou hradla, která pracují současně. Na jejich pořadí v textu nezáleží.') });

/* 4 – conversions and widths */
const CV = [['v', 'i', 'u', 'to_integer(unsigned(v))'], ['v', 'i', 's', 'to_integer(signed(v))'], ['i', 'v', 'u', 'std_logic_vector(to_unsigned(i, 8))'], ['i', 'v', 's', 'std_logic_vector(to_signed(i, 8))']];
const PCV = [
  ['Přetypování unsigned(v) změní bity vektoru v.', 0, 'Bity zůstanou, změní se jen jejich výklad.'],
  ['Balík std_logic_arith je součástí standardu IEEE.', 0, 'Standardní je numeric_std.'],
  ['Funkce resize doplní u typu signed zleva znaménkový bit.', 1, 'Hodnota čísla se proto nezmění.'],
  ['Mezi dvěma typy vytvořenými pomocí TYPE se stejným rozsahem lze volně přiřazovat.', 0, 'Jsou to různé typy, potřebují převod. Volně lze jen mezi typem a jeho podtypem (SUBTYPE).'],
  ['Pro std_logic_vector je v balíku std_logic_1164 definované sčítání.', 0, 'Není jasné, jestli jde o čísla se znaménkem. Použij unsigned nebo signed z numeric_std.']
];
add('vhdl', 0, 4, 'vhdl-konverze', () => { const k = R(4);
  if (k === 0) return tfPool(PCV);
  if (k === 1) { const c = pick(CV), sg = c[2] === 's', nm = { v: 'std_logic_vector(7 DOWNTO 0)', i: 'integer' }; return S(`Signál ${cd(c[0])} je typu ${cd(nm[c[0]])}, signál ${cd(c[1])} typu ${cd(nm[c[1]])}. Jak se hodnota převede, když jsou to čísla ${sg ? 'se znaménkem' : 'bez znaménka'}?`, cd(`${c[1]} <= ${c[3]};`), [...CV.filter(x => x[0] === c[0] && x !== c).map(x => x[3]), ...(c[0] === 'v' ? ['to_integer(v)', 'integer(v)', 'to_unsigned(v, 8)'] : ['std_logic_vector(i)', 'to_std_logic_vector(unsigned(i))', 'unsigned(to_integer(i), 8)'])].map(x => cd(`${c[1]} <= ${x};`)), 'Mezi vektorem a integer vede cesta přes unsigned nebo signed. Mezikrok určí výklad bitů. Převod z integer potřebuje šířku.') }
  if (k === 2) { const m = 4 + R(5), n = m + 1 + R(4), mul = R(2); return NU(`Signál a je ${cd(`unsigned(${m - 1} DOWNTO 0)`)}, b je ${cd(`unsigned(${n - 1} DOWNTO 0)`)}. Kolik bitů má výsledek výrazu ${cd(mul ? 'a * b' : 'a + b')}?`, mul ? m + n : n, 0.01, 'bitů', mul ? `Součin má šířku součtu obou šířek: ${m} + ${n} = <b>${m + n}</b>.` : `Součet má šířku delšího operandu, tedy <b>${n}</b>. Přenos se ztratí, pokud operandy předem nerozšíříš pomocí resize.`) }
  const a = 8 + R(8), b = 1 + R(15), sg = R(2), v = q => sg && q > 7 ? q - 16 : q, r = (a + b) & 15; return NU(`${cd('a')} = ${q2(bits(a, 4).join(''))}, ${cd('b')} = ${q2(bits(b, 4).join(''))}, oba ${cd('std_logic_vector(3 DOWNTO 0)')}. Jakou hodnotu má ${cd(`to_integer(${sg ? 'signed' : 'unsigned'}(a) + ${sg ? 'signed' : 'unsigned'}(b))`)}?`, v(r), 0.01, '', `Součet má jen 4 bity: ${q2(bits(r, 4).join(''))}. Jako ${sg ? 'signed' : 'unsigned'} je to <b>${String(v(r)).replace('-', '−')}</b>. Vyšší přenos vypadl.`) });

/* 5 – attributes */
add('vhdl', 0, 2, 'vhdl-atributy', () => { const lo = R(5), n = 4 + R(9), hi = lo + n - 1, up = R(2), A = { left: up ? lo : hi, right: up ? hi : lo, low: lo, high: hi, length: n }, a = pick(Object.keys(A));
  return NU(`Deklarace: ${cd(`SIGNAL d: std_logic_vector(${up ? `${lo} TO ${hi}` : `${hi} DOWNTO ${lo}`});`)} Jakou hodnotu má ${cd(`d'${a}`)}?`, A[a], 0.01, '', `'left a 'right jsou meze v pořadí, jak jsou napsané, 'low a 'high nejmenší a největší index, 'length počet prvků. ${cd(`d'${a}`)} = <b>${A[a]}</b>.`) });

/* 6 – slices, concatenation, aggregates, shifts */
add('vhdl', 0, 4, 'vhdl-operatory', () => { let s; do s = bits(R(256), 8).join(''); while (new Set(s).size < 2 || s === s.slice(4) + s.slice(0, 4)); const k = R(4), sl = (h, l) => s.slice(7 - h, 8 - l), flip = (x, i) => x.slice(0, i) + (1 - x[i]) + x.slice(i + 1);
  const ask = (q, ok, bad, ex) => { const w = [...new Set([...bad, flip(ok, 0), flip(ok, ok.length - 1), flip(ok, 1), flip(ok, 2)])].filter(x => x !== ok); return S(q, q2(ok), w.slice(0, 4).map(q2), ex) }, dv = `${cd(`v`)} je ${cd('std_logic_vector(7 DOWNTO 0)')} s hodnotou ${q2(s)}.`;
  if (k === 0) return ask(`${dv} Co je ${cd('v(3 DOWNTO 0) & v(7 DOWNTO 4)')}?`, sl(3, 0) + sl(7, 4), [s, [...s].reverse().join('')], 'Operátor & spojí výřezy v uvedeném pořadí. Horní a dolní polovina se prohodí, bity uvnitř ne.');
  if (k === 1) { const h = 4 + R(3), l = h - 3; return ask(`${dv} Co je ${cd(`v(${h} DOWNTO ${l})`)}?`, sl(h, l), [s.slice(l, h + 1), [...sl(h, l)].reverse().join('')], `Bit 7 je vlevo, bit 0 vpravo. Výřez má bity ${h} až ${l}.`) }
  if (k === 2) { const a = 5 + R(3), b = 2 + R(2), c = b - 1 - R(b - 1), val = R(2), f = i => i === a || i <= b && i >= c ? val : 1 - val, o = [7, 6, 5, 4, 3, 2, 1, 0]; return ask(`Jakou hodnotu dostane osmibitový vektor (7 DOWNTO 0) přiřazením ${cd(`(${a} => '${val}', ${b} DOWNTO ${c} => '${val}', OTHERS => '${1 - val}')`)}?`, o.map(f).join(''), [o.map(i => f(7 - i)).join(''), o.map(i => 1 - f(i)).join('')], `Indexy ${a} a ${b} až ${c} dostanou ${val}, ostatní ${1 - val}. Index 7 je vlevo.`) }
  const n = 1 + R(3), o = pick(['SLL', 'SRL', 'SRA', 'ROL', 'ROR']), F = { SLL: x => x.slice(n) + '0'.repeat(n), SRL: x => '0'.repeat(n) + x.slice(0, -n), SRA: x => x[0].repeat(n) + x.slice(0, -n), ROL: x => x.slice(n) + x.slice(0, n), ROR: x => x.slice(-n) + x.slice(0, -n) }; return ask(`Vektor ${q2(s)}, operace ${cd(`${o} ${n}`)}. Jaký je výsledek?`, F[o](s), shuf(Object.keys(F)).map(q => F[q](s)), 'Druhé písmeno je směr (L doleva, R doprava). Logický posun doplní nuly, aritmetický doprava znaménkový bit, rotace vypadlé bity.') });

/* ==================== 9. Popis obvodů ve VHDL ==================== */
const cb = s => `<pre><code style="font-variant-ligatures:none">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`;

/* 1 – from code to circuit */
const K2C = [
  ["y <= a WHEN s = '1' ELSE b;", 'multiplexor 2 : 1'], ["y <= a WHEN oe = '1' ELSE 'Z';", 'třístavový budič'], ["y <= a WHEN en = '1';", 'záchytný registr (latch)'],
  ["y <= '1' WHEN a = b ELSE '0';", 'komparátor na shodu'], ['s <= a XOR b;\nc <= a AND b;', 'půlsčítačka'], ['WITH a SELECT\n  y <= "0001" WHEN "00",\n       "0010" WHEN "01",\n       "0100" WHEN "10",\n       "1000" WHEN OTHERS;', 'dekodér 1 ze 4'],
  ['y <= "10" WHEN d(2) = \'1\' ELSE\n     "01" WHEN d(1) = \'1\' ELSE\n     "00";', 'prioritní kodér'], ['y <= XOR d;', 'generátor parity']
];
add('popis', 0, 4, 'popis-soubezne', () => { if (R(2)) { const c = pick(K2C); return S(`Jaký obvod popisuje tento kód?${cb(c[0])}`, c[1], K2C.filter(x => x !== c).map(x => x[1]), 'Hledej, co kód vybírá a jestli je výstup určený pro každou kombinaci vstupů. Když chybí ELSE, obvod si musí hodnotu pamatovat.') }
  const s = shuf([3, 2, 1, 0]), v = shuf(['a', 'b', 'c', 'd']); let x; do x = R(16); while (s.filter(i => x >> i & 1).length < 2 && R(4)); const k = s.slice(0, 3).findIndex(i => x >> i & 1), ok = k < 0 ? v[3] : v[k];
  return S(`Signál ${cd('s')} má hodnotu ${q2(bits(x, 4).join(''))} (3 DOWNTO 0). Co bude na výstupu?${cb(`y <= ${s.slice(0, 3).map((i, j) => `${v[j]} WHEN s(${i}) = '1' ELSE`).join('\n     ')}\n     ${v[3]};`)}`, cd(ok), ['a', 'b', 'c', 'd'].filter(q => q !== ok).map(cd), `Platí první splněná podmínka shora. ${k < 0 ? 'Tady není splněná žádná, použije se hodnota za posledním ELSE.' : `Tady je to s(${s[k]}), další podmínky už nerozhodují.`}`) });

/* 2 – WHEN–ELSE or WITH–SELECT */
const PSEL = [
  ['Podmínky ve WHEN–ELSE se vyhodnocují s prioritou shora.', 1, 'Použije se první splněná.'],
  ['Pořadí řádků ve WITH–SELECT ovlivní prioritu.', 0, 'Hodnoty se nesmí překrývat, na pořadí proto nezáleží. Jen OTHERS musí být poslední.'],
  ['Ve WITH–SELECT stačí u dvoubitového vektoru std_logic vypsat čtyři hodnoty bez OTHERS.', 0, 'Každý bit má devět možných hodnot, kombinací je 81. Zbytek pokryje OTHERS.'],
  ['Podmínky ve WHEN–ELSE mohou testovat různé signály.', 1, 'Proto se hodí na prioritu a povolovací vstupy.'],
  ['V obyčejném WITH–SELECT znamená vzor "1--" libovolné hodnoty na místě pomlček.', 0, 'Porovnává se doslovně. Libovolnou hodnotu znamená až v SELECT? z VHDL-2008.'],
  ['Změna pořadí dvou souběžných přiřazení změní výsledný obvod.', 0, 'Souběžné příkazy pracují současně.'],
  ['ALIAS vytvoří nový signál a obvod se zvětší.', 0, 'Je to jen druhé jméno pro existující objekt nebo jeho část.']
];
add('popis', 0, 3, 'popis-soubezne', () => R(2) ? tfPool(PSEL) : M('Co platí pro WITH–SELECT, a ne pro WHEN–ELSE?', ['vybírá podle hodnoty jednoho výrazu', 'musí pokrýt všechny hodnoty výběrového výrazu', 'na pořadí řádků nezáleží', 'víc hodnot jednoho řádku spojuje svislá čára |'], ['platí první splněná podmínka', 'každá podmínka může testovat jiný signál', 'je to sekvenční příkaz, patří jen do procesu', 'chybějící ELSE vytvoří latch', 'přímo popisuje řetěz s prioritou'], 'WITH–SELECT je tabulka podle jednoho výrazu, WHEN–ELSE řetěz podmínek s prioritou.', { n: 5 }));

/* 3 – style of description */
const STY = { 'behaviorální': ['s <= unsigned(a) + unsigned(b);', 'max <= a WHEN unsigned(a) > unsigned(b) ELSE b;', 'p <= unsigned(a) * unsigned(b);'], 'dataflow (rovnice)': ['s <= a XOR b XOR c;', 'y <= (a AND s) OR (b AND NOT s);', 'cout <= (a AND b) OR (cin AND (a XOR b));'], 'strukturální': ['g1: ENTITY work.And_gate PORT MAP (a, b, y);', 'h1: Half_adder PORT MAP (a => x, b => y, sum => s, cout => c);', 'u0: Mux2 GENERIC MAP (BITS => 8) PORT MAP (a, b, sel, y);'] };
add('popis', 0, 2, 'popis-styly', () => { const e = shuf(Object.entries(STY)); if (R(2)) return MT('Přiřaď kód ke stylu popisu.', e.map(([k, c]) => [cd(pick(c)), k]), 'Chování a aritmetika = behaviorální, logické rovnice = dataflow, součástky s PORT MAP = strukturální.');
  return S(`Kterým stylem je napsaný tento kód?${cb(pick(e[0][1]))}`, e[0][0], [e[1][0], e[2][0], 'testbench'], 'Rozhoduje obsah, ne jméno architektury: aritmetika a chování, logické rovnice, nebo zapojení součástek.') });

/* 4 – PORT MAP */
const PPM = [
  ['V zápisu PORT MAP (x => y) je x port vkládané součástky.', 1, 'Vlevo je vždy port součástky, vpravo signál, na který se připojí.'],
  ['U výstupního portu se strany šipky => prohodí.', 0, 'Vlevo je port i u výstupů. Šipka neukazuje směr dat.'],
  ['Instance musí mít návěští.', 1, 'Je to jméno součástky v obvodu, například h1.'],
  ['Přímé vložení ENTITY work.X potřebuje předem deklaraci COMPONENT.', 0, 'Právě ta u přímého vložení odpadá.'],
  ['Nepoužitý výstup součástky lze označit slovem OPEN.', 1, 'Vstup bez implicitní hodnoty ale připojený být musí.']
];
add('popis', 0, 3, 'popis-hierarchie', () => { if (R(3) === 0) return tfPool(PPM);
  const [i1, i2] = pick([['a', 'b'], ['d0', 'd1'], ['x1', 'x2']]), o = pick(['y', 'q', 'res']), [s1, s2, s3] = sample(['left', 'right', 'sel_i', 'm_i', 'net1', 'data'], 3), nm = pick(['Gate2', 'Cell', 'Mix']);
  return S(`Entita ${cd(nm)} má porty ${cd(`${i1}, ${i2}: IN std_logic; ${o}: OUT std_logic`)}. Její vstupy mají být připojené na ${cd(s1)} a ${cd(s2)}, výstup na ${cd(s3)}. Který zápis je správně?`,
    [`u1: ${nm} PORT MAP (${o} => ${s3}, ${i2} => ${s2}, ${i1} => ${s1});`, `u1: ${nm} PORT MAP (${s1}, ${s2}, ${s3});`, `u1: ${nm} PORT MAP (${i1} => ${s1}, ${i2} => ${s2}, ${o} => ${s3});`].map(cd),
    [`u1: ${nm} PORT MAP (${s1} => ${i1}, ${s2} => ${i2}, ${s3} => ${o});`, `u1: ${nm} PORT MAP (${s3}, ${s1}, ${s2});`, `${nm} PORT MAP (${i1} => ${s1}, ${i2} => ${s2}, ${o} => ${s3});`, `u1: ${nm} PORT MAP (${i1} => ${s1}, ${i2} => ${s2}, ${s3} => ${o});`, `u1: ${nm} PORT MAP (${i1} <= ${s1}, ${i2} <= ${s2}, ${o} <= ${s3});`].map(cd),
    'Vlevo od => je port součástky, vpravo signál, i u výstupu. U jmenného připojení nezáleží na pořadí, poziční musí dodržet pořadí portů. Instance potřebuje návěští.') });

/* 5 – unrolling GENERATE */
add('popis', 0, 3, 'popis-generic', () => { const op = pick(['XOR', 'AND', 'OR']), n = 4 + R(9), a = 1 + R(2), k = a + R(n - a), dn = R(2), hdr = `g: FOR i IN ${dn ? `BITS - 1 DOWNTO ${a}` : `${a} TO BITS - 1`} GENERATE`, body = `  t(i) <= t(i - 1) ${op} d(i);`, c = cb(`${hdr}\n${body}\nEND GENERATE g;`);
  if (R(2)) return NU(`Kolik hradel ${op} vznikne pro ${cd('BITS')} = ${n}?${c}`, n - a, 0.01, '', `Index i jde od ${a} do ${n - 1}, to je ${n - 1} − ${a} + 1 = <b>${n - a}</b> průchodů a každý přidá jedno hradlo.`);
  return S(`Který příkaz vznikne rozbalením pro ${cd('BITS')} = ${n} a ${cd('i')} = ${k}?${c}`, cd(`t(${k}) <= t(${k - 1}) ${op} d(${k});`), [`t(${k}) <= t(${k - 1}) ${op} d(${k - 1});`, `t(${k + 1}) <= t(${k}) ${op} d(${k});`, `t(${k}) <= t(${k + 1}) ${op} d(${k});`, `t(${k - 1}) <= t(${k}) ${op} d(${k});`].map(cd), 'Za i se všude dosadí stejné číslo. Cyklus proběhne při syntéze, v obvodu zůstanou jen hradla.') });

/* 6 – testbench and what cannot be synthesized */
add('popis', 0, 3, 'popis-testbench', () => { const k = R(3);
  if (k === 0) return M('Které zápisy patří jen do simulace a skutečný obvod z nich nevznikne?', ['WAIT FOR 10 ns;', 'clk <= NOT clk AFTER 5 ns;', 'ASSERT y = \'1\' REPORT "chyba";', 'WAIT;', 'REPORT "hotovo";'].map(cd), ["y <= a WHEN s = '1' ELSE b;", 'u1: Half_adder PORT MAP (a, b, s, c);', 'g: FOR i IN 0 TO 3 GENERATE', 'y <= a NAND b;', "y <= 'Z' WHEN oe = '0' ELSE d;", 'WITH s SELECT'].map(cd), 'Čas, čekání a výpisy zpráv v hardwaru neexistují. GENERATE se rozbalí při syntéze, třístavový výstup má skutečný budič.', { n: 6 });
  if (k === 1) return tfPool([['Testbench obvykle nemá žádné porty.', 1, 'Buzení si vytváří sám uvnitř.'], ['ASSERT vypíše zprávu, když je jeho podmínka splněná.', 0, 'Vypíše ji, když podmínka neplatí.'], ['Bez závěrečného WAIT začne proces s buzením znovu od začátku.', 1, 'Proces je nekonečná smyčka, WAIT ji zastaví.'], ['Když test proběhne bez chyby, je obvod určitě správně.', 0, 'Ověřené jsou jen zkoušené kombinace.'], ["Příkaz clk <= NOT clk AFTER 5 ns funguje i bez počáteční hodnoty signálu clk.", 0, "Signál začne na 'U' a NOT 'U' je zase 'U'."]]);
  const w = [0, 1, 2, 3].map(() => 5 * (1 + R(5))), at = 1 + R(3), T = w.slice(0, at + 1).reduce((a, b) => a + b); return NU(`Proces začne v čase 0. V kolika nanosekundách se provede ${cd('ASSERT')}?${cb(w.map((t, i) => `a <= '${i & 1}'; b <= '${i >> 1}';\nWAIT FOR ${t} ns;${i === at ? "\nASSERT y = '1';" : ''}`).join('\n') + '\nWAIT;')}`, T, 0.01, 'ns', `Čas posouvá jen WAIT FOR, přiřazení ne. Sečtou se čekání před ASSERT: ${w.slice(0, at + 1).join(' + ')} = <b>${T}</b> ns.`) });

/* ==================== 10. Klopné obvody ==================== */
/* half period = 3 cells; an edge at cell i samples the data of cell i − 1, outputs follow one cell later (same model as in guide.js) */
const kC = n => [...Array(n * 6).keys()].map(i => +(i % 6 >= 3));
const kQ = (D, C, mode, { clr, sclr } = {}) => { let q = 0; const out = [0]; for (let i = 0; i < C.length - 1; i++) { const p = i ? C[i - 1] : 0; if (mode === 'latch') { if (C[i]) q = D[i] } else if (mode === 'rise' ? C[i] && !p : !C[i] && p) q = sclr && sclr[i - 1] ? 0 : D[i - 1]; if (clr && clr[i]) q = 0; out.push(q) } return out };
/* random D: changes never one cell around a clock edge */
const kD = n => { let q = R(2); return [...Array(n * 6).keys()].map(i => { if (i % 3 === 1 && R(2)) q = 1 - q; return q }) };
const KM = ['latch', 'rise', 'fall'], KN = { latch: 'latch D průhledný při C = 1', rise: 'klopný obvod D řízený náběžnou hranou', fall: 'klopný obvod D řízený sestupnou hranou' };
const kAsk = mode => { let D, C, Q, at; do { D = kD(4); C = kC(4); Q = KM.map(m => kQ(D, C, m)); at = [1, 2, 3, 4].map(k => pick([5, 8]) + 6 * (k - 1) - (k === 4 ? 0 : 0)).map(a => Math.min(a, 23)) } while (new Set(at).size < 4 || new Set(Q.map(q => at.map(a => q[a]).join(''))).size < 3);
  const s = q => at.map(a => q[a]).join(' '), ok = s(Q[KM.indexOf(mode)]), inp = at.map(a => D[a]).join(' '), flip = ok.replace(/\d$/, c => 1 - c);
  return S(`Na obrázku je vstup D a hodiny C. Jaké hodnoty má výstup Q v označených okamžicích, když jde o ${KN[mode]}? Na začátku je Q = 0.`, ok, [...new Set([...Q.map(s), inp, flip, ok.replace(/^\d/, c => 1 - c)])].filter(x => x !== ok).slice(0, 3),
    mode === 'latch' ? 'Dokud je C = 1, výstup sleduje D. Při C = 0 drží hodnotu, kterou měl D při sestupu C.' : `Rozhoduje jen hodnota D těsně před ${mode === 'rise' ? 'náběžnou' : 'sestupnou'} hranou. Mezi hranami se Q nemění.`,
    { fig: waveFig([{ name: 'C', d: C.join(''), c: 1 }, { name: 'D', d: D.join(''), c: 2 }], { cell: 18, marks: at.map((a, i) => ({ at: a + .5, c: 3, label: String(i + 1) })) }) }) };

/* 1 – RS latch */
add('klopne', 1, 3, 'klopne-rs', () => { if (R(3) === 0) return M('Proč je u klopného obvodu RS kombinace S = R = 1 zakázaná?', ['výstupy Q a Q* nejsou navzájem opačné', 'po současném uvolnění obou vstupů nejde určit výsledný stav', 'může vzniknout metastabilní děj neznámé délky'], ['obvod se zničí zkratem', 'výstup přejde do stavu vysoké impedance', 'obvod se překlopí na opačnou hodnotu', 'obvod čeká na hranu hodin'], 'Obě hradla dávají stejnou hodnotu a po současném uvolnění začne závod, který rozhodne náhoda.', { n: 5 });
  const nor = R(2), seq = [...Array(4)].map(() => pick(['S', 'R', '-'])); seq[0] = pick(['S', 'R']); if (!seq.includes('-')) seq[1 + R(3)] = '-'; const act = c => nor ? { S: '1 0', R: '0 1', '-': '0 0' }[c] : { S: '0 1', R: '1 0', '-': '1 1' }[c]; let q = 0; seq.forEach(c => { if (c !== '-') q = +(c === 'S') }); const nm = nor ? 'S R' : '/S /R';
  return S(`Na klopný obvod RS z hradel ${nor ? 'NOR' : 'NAND'} přijdou postupně vstupy ${nm} = ${seq.map(act).join(' → ')}. Jaký je na konci stav?`, `Q = ${q}`, [`Q = ${1 - q}`, 'nejde určit, je to zakázaná kombinace', 'nejde určit bez hodinového signálu'], `${nor ? 'U hradel NOR jsou vstupy aktivní v 1.' : 'U hradel NAND jsou vstupy aktivní v 0.'} Rozhoduje poslední set nebo reset, klidová kombinace jen drží stav.`) });

/* 2, 3 – output of a latch and of an edge-triggered D */
add('klopne', 1, 3, 'klopne-hladinove', () => kAsk('latch'));
add('klopne', 1, 4, 'klopne-hranove', () => kAsk(pick(['rise', 'fall'])));

/* 4 – clock input mark */
const KMK = [['E', 'úrovní 1'], ['!E', 'úrovní 0'], ['>E', 'náběžnou hranou'], ['>!E', 'sestupnou hranou']];
add('klopne', 1, 2, 'klopne-hranove', () => { const m = pick(KMK), all = KMK.map(x => x[1]); return SA('Čím je řízený klopný obvod s touto značkou?', m[1], all, KMK.map(x => (x[0].includes('>') ? 'Trojúhelník znamená řízení hranou.' : 'Bez trojúhelníku jde o řízení úrovní.') + (x[0].includes('!') ? ' Kroužek obrací aktivní úroveň nebo hranu.' : ' Bez kroužku je aktivní 1, nebo náběžná hrana.'))[KMK.indexOf(m)],
  { fig: `<div data-logic='${JSON.stringify({ w: 190, h: 90, style: 'iec', alt: 'Značka klopného obvodu', nodes: { k: { t: 'box', x: 60, y: 12, w: 70, h: 60, l: ['D', m[0]], r: ['Q'] } }, wires: [] })}'></div>` }) });

/* 5 – asynchronous and synchronous inputs */
const PAS = [['Asynchronní Clear čeká na nejbližší hranu hodin.', 0, 'Působí okamžitě, bez ohledu na hodiny.'], ['Synchronní reset kratší než perioda může obvod přehlédnout.', 1, 'Čte se jen na hraně. Když skončí před ní, nic se nestane.'], ['Vstupy J a K jsou synchronní.', 1, 'Čtou se jen na hraně hodin, stejně jako D a T.'], ['Asynchronní Preset má přednost před vstupem D.', 1, 'Nastaví Q = 1 hned a drží ho, dokud je aktivní.'], ['Konec asynchronního resetu může přijít kdykoli, na hodiny se ohlížet nemusí.', 0, 'Těsně u hrany hodin hrozí metastabilita, proto se uvolňuje synchronně.']];
add('klopne', 1, 3, 'klopne-reset', () => { if (R(3) === 0) return tfPool(PAS); const C = kC(4); let st, w; do { st = 5 + R(8); w = 2 + R(4) } while (st % 6 === 3 || (st + w) % 6 === 3); /* never ends or starts on a rising edge */ const Rr = C.map((_, i) => +(i >= st && i < st + w)), one = C.map(() => 1), as = R(2), Y = kQ(one, C, 'rise', { sclr: Rr }), ch = Y.slice(5).includes(0);
  return S(`Vstup D je trvale 1, obvod reaguje na náběžnou hranu a před resetem je Q = 1. Co udělá ${as ? 'asynchronní' : 'synchronní'} reset R na obrázku?`, as ? 'vynuluje Q hned a po skončení resetu se Q vrátí na 1 při náběžné hraně' : ch ? 'vynuluje Q až při náběžné hraně, která ho zastihne' : 'nic, reset skončí mezi náběžnými hranami', ['vynuluje Q hned a po skončení resetu se Q vrátí na 1 při náběžné hraně', 'vynuluje Q až při náběžné hraně, která ho zastihne', 'nic, reset skončí mezi náběžnými hranami', 'vynuluje Q při nejbližší sestupné hraně', 'překlopí Q na opačnou hodnotu'].filter(x => x !== (as ? 'vynuluje Q hned a po skončení resetu se Q vrátí na 1 při náběžné hraně' : ch ? 'vynuluje Q až při náběžné hraně, která ho zastihne' : 'nic, reset skončí mezi náběžnými hranami')),
    as ? 'Asynchronní vstup na hodiny nečeká. Jednička z D se ale zapíše zase až na hraně.' : 'Synchronní reset se čte jen na náběžné hraně, stejně jako D.', { fig: waveFig([{ name: 'C', d: C.join(''), c: 1 }, { name: 'R', d: Rr.join(''), c: 2 }], { cell: 18 }) }) });

/* 6 – next state of JK and T */
add('klopne', 1, 3, 'klopne-jkt', () => { const isT = R(3) === 0, q0 = R(2); let q = q0; const n = 4, U = [...Array(n)].map(() => isT ? [R(2)] : [R(2), R(2)]); if (!U.some(u => u.every(Boolean))) U[R(n)] = isT ? [1] : [1, 1]; const seq = U.map(u => q = isT ? q ^ u[0] : u[0] && u[1] ? 1 - q : u[0] ? 1 : u[1] ? 0 : q), ok = seq.join(' '), w = new Set([U.map(u => u[0]).join(' '), seq.map(x => 1 - x).join(' '), [q0, ...seq.slice(0, 3)].join(' ')]); for (let i = 0; i < 4; i++) w.add(seq.map((x, j) => j === i ? 1 - x : x).join(' ')); w.delete(ok);
  return S(`Klopný obvod ${isT ? 'T' : 'JK'} má na začátku Q = ${q0}. Při čtyřech aktivních hranách je na vstupech ${isT ? 'T' : 'JK'} postupně ${U.map(u => u.join('')).join(', ')}. Jaké hodnoty bude mít Q po jednotlivých hranách?`, ok, [...w].slice(0, 3), isT ? 'T = 1 stav otočí, T = 0 ho nechá.' : 'JK: 00 drží, 01 nuluje, 10 nastaví, 11 otočí.') });

/* 7 – excitation table and characteristic equations */
const EXC = { D: ['0', '1', '0', '1'], T: ['0', '1', '1', '0'], JK: ['0 –', '1 –', '– 1', '– 0'], SR: ['0 –', '1 0', '0 1', '– 0'] };
const KEQ = [['D', 'Q_t=D'], ['T', 'Q_t=T\\oplus Q_{t-1}'], ['JK', 'Q_t=J\\,\\overline{Q_{t-1}}+\\overline{K}\\,Q_{t-1}'], ['RS', 'Q_t=S+\\overline{R}\\,Q_{t-1}'], ['latch D', 'Q_t=E\\,D+\\overline{E}\\,Q_{t-1}']];
add('klopne', 1, 4, 'klopne-budici', () => { const k = R(3);
  if (k === 0) { const e = pick(KEQ); return S(`Která charakteristická rovnice patří klopnému obvodu ${e[0]}?`, T(e[1]), KEQ.filter(x => x !== e).map(x => T(x[1])), 'Rovnice říká, jaký bude stav, když platí daný vstup: D ukládá, T otáčí, JK nastaví přes J z nuly a drží jedničku, dokud K = 0. RS navíc vyžaduje S · R = 0.') }
  if (k === 1) { const to = pick(['T', 'JK']); return S(`Jak zapojíš vstup D, aby se obvod choval jako ${to}?`, T(to === 'T' ? 'D=T\\oplus Q' : 'D=J\\,\\overline{Q}+\\overline{K}\\,Q'), ['D=T\\cdot Q', 'D=\\overline{T\\oplus Q}', 'D=J\\,Q+\\overline{K}\\,\\overline{Q}', 'D=J+\\overline{K}'].map(T), 'Příští stav obvodu D je přímo D, stačí tedy na D přivést charakteristickou rovnici požadovaného typu.') }
  const t = pick(['JK', 'JK', 'SR', 'T', 'D']), i = R(4), ok = EXC[t][i], nm = t === 'SR' ? 'S R' : t === 'JK' ? 'J K' : t; return S(`Klopný obvod ${t === 'SR' ? 'RS' : t} má přejít ze stavu ${i >> 1} do stavu ${i & 1}. Co musí být na vstupu ${nm}? (– = nezáleží)`, ok, t.length === 1 ? [ok === '1' ? '0' : '1', 'nezáleží', 'tento přechod nejde provést'] : ['0 –', '1 –', '– 1', '– 0', '1 0', '0 1'].filter(x => x !== ok && !({ 0: ['0 1'], 1: ['1 0'], 2: ['0 1'], 3: ['1 0'] }[i].includes(x))),
    t === 'JK' ? 'Při Q = 0 rozhoduje jen J, při Q = 1 jen K.' : t === 'SR' ? 'Přechod vyžaduje set nebo reset. Udržení nuly snese R libovolné, udržení jedničky S libovolné.' : t === 'T' ? 'T = 1 právě tehdy, když se stav mění.' : 'D je přímo příští stav.') });

/* 8 – setup and hold */
const PSH = [['Předstih je doba po hraně, po kterou se D nesmí změnit.', 0, 'To je přesah (hold). Předstih (setup) je před hranou.'], ['Nesplněný přesah spraví pomalejší hodiny.', 0, 'V podmínce pro přesah perioda není. Pomůže jen delší cesta.'], ['Nesplněný předstih spraví pomalejší hodiny.', 1, 'Data dostanou víc času, než přijde další hrana.'], ['Předstih a přesah platí i pro latch.', 1, 'Vztahují se k hraně, kterou se latch zavírá.']];
add('klopne', 1, 3, 'klopne-metastabilita', () => { if (R(3) === 0) return tfPool(PSH); const su = 3 + R(4), h = 1 + R(2), k = R(3), x = k === 0 ? -su - 1 - R(4) : k === 1 ? h + 1 + R(4) : pick([-su + 1, -1, -2]), up = R(2), nw = String(+up), old = String(1 - up), all = [`uloží se nová hodnota ${nw}`, `uloží se stará hodnota ${old}`, 'nejde určit, hrozí metastabilita'];
  return SA(`Klopný obvod D má předstih ${su} ns a přesah ${h} ns. Vstup D se změní z ${old} na ${nw} ${x < 0 ? `${-x} ns před` : `${x} ns po`} aktivní hraně. Co se stane?`.replace('před aktivní hraně', 'před aktivní hranou'), all[k], all, `Zakázané okno začíná ${su} ns před hranou a končí ${h} ns po ní. ${['Změna přišla dřív, předstih je dodržený.', 'Změna přišla až po něm, hrana ještě viděla starou hodnotu.', 'Změna padla dovnitř.'][k]}`) });

/* 9 – maximum clock frequency */
add('klopne', 1, 3, 'klopne-fmax', () => { const pd = 1 + R(4), su = 1 + R(3), h = 1; let a, b; do { a = 2 + R(12); b = 2 + R(12) } while (a === b || ![1, 2, 4, 5, 8].some(d => (1000 / (pd + Math.max(a, b) + su)) * d % 1 === 0)); const m = Math.max(a, b), s = pd + m + su;
  return NU(`Mezi registry se společnými hodinami vedou dvě cesty kombinační logikou, jedna trvá ${a} ns a druhá ${b} ns. Klopné obvody mají zpoždění ${pd} ns, předstih ${su} ns a přesah ${h} ns. Jaký je nejvyšší kmitočet hodin?`, 1000 / s, 0.05, 'MHz', `Rozhoduje nejdelší cesta: ${pd} + ${m} + ${su} = ${s} ns, f<sub>max</sub> = 1000/${s} = <b>${String(+(1000 / s).toFixed(2)).replace('.', ',')} MHz</b>. Kratší cesta kmitočet neomezuje a přesah v podmínce pro periodu není.`) });

/* 10 – metastability and synchronizer */
const PMS = [['Dvojitý vzorkovač metastabilitu zcela vyloučí.', 0, 'Jen výrazně sníží pravděpodobnost, že se dostane dál.'], ['Osmibitovou sběrnici z jiných hodin bezpečně přeneseš osmi dvojitými vzorkovači.', 0, 'Bity by mohly přijít v různých taktech. Patří tam potvrzování, u čítačů Grayův kód.'], ['Mezi oba obvody vzorkovače se vyplatí vložit logiku.', 0, 'Ubrala by čas, ve kterém se má první obvod ustálit.'], ['Výstup dvojitého vzorkovače může přijít o takt později, než bys čekal.', 1, 'První obvod se může ustálit na staré hodnotě a novou přečte až na další hraně.'], ['Impuls kratší než perioda hodin může vzorkovač úplně přehlédnout.', 1, 'Může celý proběhnout mezi dvěma hranami.']];
add('klopne', 1, 3, 'klopne-vzorkovac', () => { const k = R(3); if (k === 0) return tfPool(PMS);
  if (k === 1) return M('Co platí pro metastabilní stav?', ['vzniká změnou vstupu v okně předstihu a přesahu', 'jeho délka nemá pevnou horní mez', 'skončí náhodně v 0 nebo 1', 'hrozí u každého vstupu, který není synchronní s hodinami'], ['skončí vždy na nové hodnotě vstupu', 'trvá přesně jednu periodu hodin', 'vzniká jen u klopných obvodů JK', 'odstraní ho pomalejší změna vstupu', 'je to trvalé poškození obvodu'], 'Vnitřní smyčka zůstane poblíž nestabilní rovnováhy a o výsledku rozhodne náhoda.', { n: 5 });
  const E3 = [['náběžnou hranu', 'Q_1\\cdot\\overline{Q_2}'], ['sestupnou hranu', '\\overline{Q_1}\\cdot Q_2'], ['obě hrany', 'Q_1\\oplus Q_2']], e = pick(E3); return S(`Signál prošel dvojitým vzorkovačem na výstup Q₁, další klopný obvod ho zpozdí o takt na Q₂. Který výraz označí ${e[0]}?`, T(e[1]), [...E3.filter(x => x !== e).map(x => T(x[1])), T('Q_1\\cdot Q_2')], 'Q₁ je novější vzorek, Q₂ starší. Náběžná hrana znamená nově 1 a předtím 0.') });

/* 11, 12 – latch from four NAND gates; inv = inverter in front of E, rs = the lower gate has its own input R */
const nandFig = (inv, rs) => `<div style="overflow-x:auto"><div style="min-width:480px" data-logic='${JSON.stringify({ w: 560, h: 190, style: 'iec', alt: 'Obvod ze čtyř hradel NAND, vnitřní signály n1 a n2', nodes: { D: { t: 'in', x: 50, y: 40, label: rs ? 'S' : 'D' }, E: { t: 'in', x: inv ? 30 : 50, y: 140 }, ...(inv ? { i: { t: 'not', x: 45, y: 140 } } : {}), ...(rs ? { R: { t: 'in', x: 155, y: 178, label: 'R' } } : {}), e: { t: 'pt', x: 125, y: 140 }, g1: { t: 'nand', x: 190, y: 50 }, g2: { t: 'nand', x: 190, y: rs ? 150 : 130 }, ...(rs ? {} : { s: { t: 'pt', x: 275, y: 50 } }), g3: { t: 'nand', x: 350, y: 60 }, g4: { t: 'nand', x: 350, y: 120 }, q: { t: 'pt', x: 440, y: 60 }, p: { t: 'pt', x: 440, y: 120 }, Q: { t: 'out', x: 490, y: 60 }, 'Q*': { t: 'out', x: 490, y: 120 } },
  wires: [['D', 'g1.0'], ...(inv ? [['E', 'i.0'], ['i', 'e']] : [['E', 'e']]), ['e', 'g1.1', { via: [[125, 60]] }], ...(rs ? [['e', 'g2.0'], ['R', 'g2.1', { via: [[172, 178], [172, 160]] }], ['g1', 'g3.0', { label: 'n1' }], ['g2', 'g4.1', { via: [[275, 150], [275, 130]], label: 'n2' }]] : [['e', 'g2.1'], ['g1', 's'], ['s', 'g3.0', { label: 'n1' }], ['s', 'g2.0', { via: [[275, 90], [160, 90], [160, 120]] }], ['g2', 'g4.1', { label: 'n2' }]]), ['g3', 'q'], ['g4', 'p'], ['q', 'Q'], ['p', 'Q*'], ['q', 'g4.0', { via: [[440, 78], [325, 102], [325, 110]] }], ['p', 'g3.1', { via: [[440, 102], [325, 78], [325, 70]] }]] })}'></div></div>`;
add('klopne', 1, 4, 'klopne-hladinove', () => { const inv = R(2), D = R(2), E = R(3) ? 1 - inv : inv, on = E !== inv, k = pick(['n1', 'n2', 'Q', 'Q*']), n1 = on ? 1 - D : 1, n2 = on ? D : 1, val = { n1: String(n1), n2: String(n2), Q: on ? String(D) : 'předchozí hodnota Q', 'Q*': on ? String(1 - D) : 'opak předchozí hodnoty Q' }[k];
  return SA(`Na vstupech je D = ${D} a E = ${E}, obvod je ustálený. Jaká hodnota je na ${k}?`, val, ['0', '1', 'předchozí hodnota Q', 'opak předchozí hodnoty Q'], `${inv ? `Za invertorem je povolení ${1 - E}. ` : ''}n1 = NAND(D, povolení) = ${n1}, n2 = NAND(n1, povolení) = ${n2}. ${on ? `Obvod je průhledný: Q = D = ${D}, Q* = ${1 - D}.` : 'Oba signály jsou v klidu, pravá dvojice drží předchozí hodnotu.'}`, { keep: true, fig: nandFig(inv, 0) }) });
add('klopne', 1, 3, 'klopne-hladinove', () => { const inv = R(2), rs = R(2), nm = (r, i) => `${r ? 'hladinový RS' : 'latch D'}, vstupy působí při E = ${i ? 0 : 1}`;
  return S('Co dělá obvod na schématu?', nm(rs, inv), [nm(rs, 1 - inv), nm(1 - rs, inv), 'klopný obvod D řízený náběžnou hranou E', 'multiplexor bez paměti', 'klopný obvod T řízený úrovní E'], `Pravá dvojice hradel je paměť, levá pouští vstupy jen při povolení${inv ? ', které je kvůli invertoru aktivní v nule' : ''}. ${rs ? 'Dolní hradlo má vlastní vstup, S a R jsou na sobě nezávislé.' : 'Dolní hradlo bere výstup horního, tedy opak D. Zakázaná kombinace proto v klidu nenastane.'}`, { fig: nandFig(inv, rs) }) });

/* 13 – two latches in series: which edge, value of the inner signal */
add('klopne', 1, 4, 'klopne-hranove', () => { const a = R(2), b = R(4) ? 1 - a : a, en = x => x ? '!E' : 'E', box = (x, t, i) => ({ t: 'box', x, y: 20, w: 80, title: t, l: ['D', en(i)], r: ['Q'] });
  const fig = `<div style="overflow-x:auto"><div style="min-width:440px" data-logic='${JSON.stringify({ w: 500, h: 140, style: 'iec', alt: 'Dva latche D za sebou se společným řídicím signálem', nodes: { D: { t: 'in', x: 40, y: 48 }, clk: { t: 'in', x: 40, y: 120 }, p: { t: 'pt', x: 90, y: 120 }, m: box(130, 'latch 1', a), s: box(300, 'latch 2', b), Q: { t: 'out', x: 440, y: 48 } }, wires: [['D', 'm.D'], ['clk', 'p'], ['p', 'm.E', { via: [[90, 68]] }], ['p', 's.E', { via: [[265, 120], [265, 68]] }], ['m.Q', 's.D', { label: 'q' }], ['s.Q', 'Q']] })}'></div></div>`;
  if (a !== b && R(2)) { const c = R(2), D = R(2), open = c !== a; return SA(`Je clk = ${c} a D = ${D}, obvod je ustálený. Co je na vnitřním signálu q?`, open ? String(D) : 'předchozí hodnota q', ['0', '1', 'předchozí hodnota q', 'předchozí hodnota Q'], open ? `Latch 1 je při clk = ${c} průhledný, takže q = D = ${D}. Výstup Q se tím nezmění, latch 2 je zavřený.` : `Latch 1 je při clk = ${c} zavřený a drží vlastní předchozí hodnotu. Latch 2 ji zrovna opisuje na Q.`, { keep: true, fig }) }
  const O = ['klopný obvod D řízený náběžnou hranou', 'klopný obvod D řízený sestupnou hranou', 'latch průhledný při clk = 1', 'latch průhledný při clk = 0'];
  return SA('Jak se celý obvod chová navenek?', a === b ? O[2 + a] : O[a ? 0 : 1], O, a === b ? `Oba latche se otevírají současně při clk = ${a ? 0 : 1}. D projde oběma, takže jde o obyčejný latch.` : `Latch 1 je průhledný při clk = ${a ? 0 : 1}, latch 2 při opačné hodnotě. Hodnota projde na výstup, když se první zavře a druhý otevře, tedy při ${a ? 'náběžné' : 'sestupné'} hraně.`, { keep: true, fig }) });

/* ==================== 11. Procesy ==================== */
/* 1 – concurrent × sequential statements */
const PRS = [
  ['Příkazem IF v procesu nejde popsat kombinační obvod.', 0, 'Sekvenční příkaz neznamená sekvenční obvod. Stačí, aby byl výstup určený v každé větvi.'],
  ['Dva procesy v jedné architektuře běží souběžně.', 1, 'Celý proces je navenek jeden souběžný příkaz.'],
  ['Na pořadí procesů v architektuře nezáleží.', 1, 'Procesy jsou souběžné, pořadí rozhoduje jen u příkazů uvnitř.'],
  ['Proces s citlivostním seznamem může obsahovat WAIT FOR.', 0, 'Buď seznam, nebo WAIT. Obojí naráz jazyk nedovolí.'],
  ['Proces bez citlivostního seznamu a bez WAIT v simulaci nikdy neskončí.', 1, 'Po posledním řádku začne hned znovu a čas se neposune.'],
  ['Každý proces se jednou provede na začátku simulace.', 1, 'Pak čeká na změnu signálu ze seznamu nebo na splnění WAIT.'],
  ['Signál lze deklarovat uvnitř procesu mezi PROCESS a BEGIN.', 0, 'Tam patří proměnné a konstanty. Signály se deklarují v architektuře.']
];
add('procesy', 1, 3, 'procesy-proces', () => { if (R(3) === 0) return tfPool(PRS); const sq = R(2), Q = ['IF–ELSIF–ELSE', 'CASE–WHEN', 'FOR–LOOP', 'přiřazení do proměnné :=', 'NULL', 'EXIT'], C = ['FOR–GENERATE', 'PORT MAP', 'celý PROCESS', 'WITH–SELECT ve VHDL-93', 'WHEN–ELSE ve VHDL-93'];
  return M(`Které příkazy jsou jen ${sq ? 'sekvenční a patří dovnitř procesu, funkce nebo procedury' : 'souběžné a patří přímo do architektury'}?`, sq ? Q : C, [...(sq ? C : Q), 'ASSERT', 'prosté přiřazení do signálu <='].map(x => x.replace('<=', '&lt;=')), 'IF, CASE, LOOP, NULL a přiřazení do proměnné jsou sekvenční. PORT MAP, GENERATE a proces jako celek jsou souběžné. ASSERT a prosté přiřazení do signálu smí být na obou místech.', { n: 5 }) });

/* 2 – counterparts */
const PPR = [['IF–ELSIF–ELSE', 'WHEN–ELSE', 'podmínky s prioritou shora'], ['CASE–WHEN', 'WITH–SELECT', 'výběr podle jednoho výrazu'], ['FOR–LOOP', 'FOR–GENERATE', 'opakování s konstantními mezemi'], ['NULL', 'UNAFFECTED', 'nic neměnit']];
add('procesy', 1, 2, 'procesy-prikazy', () => { const why = PPR.map(p => `${p[0]} ↔ ${p[1]}: ${p[2]}`).join('<br>'); if (R(2)) return MT('Přiřaď sekvenčnímu příkazu souběžný protějšek.', PPR.map(p => [p[0], p[1]]), why, ['PORT MAP']);
  const f = R(2), p = pick(PPR); return S(`Který ${f ? 'sekvenční' : 'souběžný'} příkaz odpovídá příkazu ${p[f]}?`, p[1 - f], [...PPR.filter(x => x !== p).map(x => x[1 - f]), f ? 'WAIT UNTIL' : 'PORT MAP'], why) });

/* 3, 4 – values after one run: signals (scheduled) × variables (immediate) */
const prGen = isV => { const nm = pick([['p', 'q', 'r'], ['a', 'b', 'c'], ['x', 'y', 'z']]), op = isV ? ':=' : '<='; let i0, st, sg, vr, k;
  do { i0 = nm.map(() => 1 + R(6)); const n = 3 + R(2); st = [...Array(n)].map(() => { const d = R(3); return [d, (d + 1 + R(2)) % 3, R(3) ? 1 + R(4) : 0] }); vr = [...i0]; sg = [...i0]; st.forEach(([d, s, c]) => { vr[d] = vr[s] + c; sg[d] = i0[s] + c }); k = R(3) } while (sg[k] === vr[k] || !st.some(s => s[0] === k));
  const val = isV ? vr : sg, last = st.findLast(s => s[0] === k), code = cb(`IF rising_edge(clk) THEN\n${st.map(([d, s, c]) => `    ${nm[d]} ${op} ${nm[s]}${c ? ' + ' + c : ''};`).join('\n')}\nEND IF;`);
  let t = [...i0]; const tr = st.map(([d, s, c]) => { t[d] = t[s] + c; return `${nm[d]} = ${t[d]}` }).join(', ');
  return NU(`${isV ? 'Proměnné' : 'Signály'} typu integer mají před hranou hodnoty ${nm.map((x, i) => `${x} = ${i0[i]}`).join(', ')}. Jakou hodnotu bude mít ${cd(nm[k])} po jednom průchodu procesem?${code}`, val[k], 0.01, '', isV ? `Proměnná se mění hned, každý řádek čte aktuální hodnoty. Postupně: ${tr}. Na konci ${nm[k]} = <b>${val[k]}</b>.` : `Signály se do konce procesu nemění, všechny pravé strany čtou staré hodnoty. Pro ${nm[k]} platí poslední přiřazení: ${i0[last[1]]}${last[2] ? ' + ' + last[2] : ''} = <b>${val[k]}</b>.`) };
add('procesy', 1, 5, 'procesy-prirazeni', () => prGen(false));
add('procesy', 1, 4, 'procesy-prirazeni', () => prGen(true));

/* 5 – sensitivity list */
add('procesy', 1, 3, 'procesy-proces', () => { const [s, a, b, c, y] = pick([['sel', 'a', 'b', 'c', 'y'], ['en', 'd0', 'd1', 'd2', 'q'], ['m', 'u', 'v', 'w', 'z']]), k = R(4), op = pick(['AND', 'OR', 'XOR']);
  if (k === 0) return S(`Kombinační proces má v seznamu všechny čtené signály kromě ${cd(a)}. Co se stane?`, 'simulace na změnu tohoto signálu nezareaguje, syntéza ale vytvoří úplný obvod', ['obvod v čipu bude tento signál ignorovat', 'překladač proces vždy odmítne jako chybu', 'vznikne klopný obvod řízený hranou tohoto signálu', 'nic, seznam je jen poznámka pro čtenáře'], 'Seznam řídí spouštění procesu v simulaci. Syntéza vychází z těla procesu a jen vypíše varování, takže se simulace a čip liší.');
  if (k === 1) return M(`Které signály musí být v citlivostním seznamu tohoto kombinačního procesu?${cb(`IF ${s} = '1' THEN\n    ${y} <= ${a} ${op} ${b};\nELSE\n    ${y} <= NOT ${c};\nEND IF;`)}`, [s, a, b, c].map(cd), [y, 'clk'].map(cd), 'Patří tam vše, co proces čte: podmínka i pravé strany. Výstup, který se jen přiřazuje, ne.');
  const ar = R(2), lt = k === 2, L = lt ? `IF ${s} = '1' THEN\n    ${y} <= ${a};\nEND IF;` : `IF ${ar ? "arst = '1' THEN\n    " + y + " <= '0';\nELSIF " : ''}rising_edge(clk) THEN\n    ${y} <= ${a};\nEND IF;`, ok = lt ? `${s}, ${a}` : ar ? 'clk, arst' : 'clk';
  return S(`Které signály do seznamu patří a stačí?${cb(L)}`, cd(ok), [lt ? s : `clk, ${a}`, lt ? a : ar ? 'clk' : a, `${ok}, ${y}`, lt ? `clk, ${s}` : ar ? `arst, ${a}` : `${a}, ${y}`].map(cd), lt ? 'Latch je při povolení průhledný, musí tedy reagovat i na data.' : `Data se čtou jen na hraně, jejich změna proces spouštět nemusí.${ar ? ' Asynchronní reset ale působí i mimo hranu.' : ''}`) });

/* 6 – what a process infers */
const PLA = [
  ["IF e = '1' THEN y <= a; END IF;", 1], ["IF s = '1' THEN y <= a; ELSE y <= b; END IF;", 0], ["y <= '0';\nIF s = '1' THEN y <= a; END IF;", 0], ['IF rising_edge(clk) THEN y <= a; END IF;', 2], ["IF rising_edge(clk) THEN\n    IF e = '1' THEN y <= a; END IF;\nEND IF;", 2],
  ['CASE s IS\n    WHEN "00" => y <= a;\n    WHEN "01" => y <= b;\n    WHEN OTHERS => NULL;\nEND CASE;', 1], ['CASE s IS\n    WHEN "00" => y <= a;\n    WHEN "01" => y <= b;\n    WHEN OTHERS => y <= \'0\';\nEND CASE;', 0], ['y <= b;\nCASE s IS\n    WHEN "11" => y <= a;\n    WHEN OTHERS => NULL;\nEND CASE;', 0], ['IF s = "00" THEN y <= a;\nELSIF s = "01" THEN y <= b;\nEND IF;', 1], ["IF falling_edge(clk) THEN y <= a XOR b; END IF;", 2]
];
const PLK = ['kombinační obvod', 'latch', 'klopný obvod řízený hranou'];
add('procesy', 1, 4, 'procesy-latch', () => { if (R(4) === 0) return M('Co zabrání nechtěnému latchi v kombinačním procesu?', ['výchozí hodnota výstupu na začátku procesu', 'přiřazení výstupu ve všech větvích včetně ELSE', 'větev OTHERS, která výstupu přiřadí hodnotu'], ['doplnění všech signálů do citlivostního seznamu', 'větev OTHERS s příkazem NULL', 'přejmenování procesu', 'záměna IF za CASE bez dalších úprav'], 'Výstup musí dostat hodnotu při každém průchodu. Citlivostní seznam ovlivní jen simulaci a NULL nic nepřiřadí.', { n: 5 });
  const kind = R(3), [c, r] = pick(PLA.filter(x => x[1] === kind)); return SA(`Jaký obvod vznikne pro výstup ${cd('y')}? Seznam procesu je úplný.${cb(c)}`, PLK[r], PLK, r === 1 ? 'Existuje průchod, při kterém se do y nic nepřiřadí, a není v tom hrana hodin. Hodnotu drží latch.' : r ? 'Přiřazení je podmíněné hranou hodin, chybějící ELSE je tu v pořádku.' : 'Výstup dostane hodnotu při každém průchodu, žádná paměť není potřeba.') });

/* 7 – template to flip-flop */
const pTpl = { arst: (e, r) => `IF rst = '${r}' THEN\n    q <= '0';\nELSIF ${e}(clk) THEN\n    q <= d;\nEND IF;`, srst: (e, r) => `IF ${e}(clk) THEN\n    IF rst = '${r}' THEN\n        q <= '0';\n    ELSE\n        q <= d;\n    END IF;\nEND IF;`, ce: e => `IF ${e}(clk) THEN\n    IF ce = '1' THEN\n        q <= d;\n    END IF;\nEND IF;`, tog: e => `IF ${e}(clk) THEN\n    IF t = '1' THEN\n        q <= NOT q;\n    END IF;\nEND IF;` };
const PTN = { arst: 's asynchronním resetem', srst: 'se synchronním resetem', ce: 's povolovacím vstupem', tog: 'typu T' };
add('procesy', 1, 4, 'procesy-sablony', () => { const k = pick(Object.keys(pTpl)), up = R(2), nm = (x, u) => `${x === 'tog' ? 'klopný obvod' : 'registr D'} ${PTN[x]}, ${u ? 'náběžná' : 'sestupná'} hrana`;
  return S(`Co popisuje tělo procesu?${cb(pTpl[k](up ? 'rising_edge' : 'falling_edge', R(2)))}`, nm(k, up), [nm(k, !up), ...Object.keys(pTpl).filter(x => x !== k).map(x => nm(x, up)), 'latch s resetem'], 'Podmínka před hranou působí asynchronně, podmínka uvnitř hrany synchronně. Funkce rising_edge znamená náběžnou, falling_edge sestupnou hranu.') });

/* 8 – when the reset acts */
add('procesy', 1, 3, 'procesy-sablony', () => { const as = R(3) === 0, up = R(2), o = 6 * (1 + R(2)), s = o + 4 + R(2), e = o + 10 + R(2), C = kC(5), Rr = C.map((_, i) => +(i >= s && i < e)), mk = [s, o + 6, o + 9, e], ok = as ? 0 : up ? 2 : 1;
  return S(`Před resetem je q = 1 a d je trvale 1. Ve kterém okamžiku se ${cd('q')} vynuluje?${cb(pTpl[as ? 'arst' : 'srst'](up ? 'rising_edge' : 'falling_edge', 1))}`, `v okamžiku ${ok + 1}`, [0, 1, 2, 3].filter(i => i !== ok).map(i => `v okamžiku ${i + 1}`), as ? 'Reset se testuje před hranou, působí tedy hned a na hodiny nečeká.' : `Reset je až uvnitř podmínky s hranou, uplatní se proto na nejbližší ${up ? 'náběžné' : 'sestupné'} hraně.`,
    { fig: waveFig([{ name: 'clk', d: C.join(''), c: 1 }, { name: 'rst', d: Rr.join(''), c: 2 }], { cell: 18, marks: mk.map((at, i) => ({ at, c: 3, label: String(i + 1) })) }) }) });

/* 9 – flip-flops from two assignments */
add('procesy', 1, 3, 'procesy-vzorkovac', () => { const n = 2 + R(3), isV = R(2), rev = R(2), N = i => i === 0 ? 'd' : i === n ? 'q' : isV ? `t${i}_v` : `t${i}`, L = [...Array(n)].map((_, i) => `    ${N(i + 1)} ${isV && i + 1 < n ? ':=' : '<='} ${N(i)};`); if (rev) L.reverse(); const v = isV && !rev ? 1 : n;
  return NU(`Kolik klopných obvodů vznikne? ${isV ? 'Jména končící _v jsou proměnné procesu, ostatní signály.' : 'Všechna jména jsou signály.'}${cb(`IF rising_edge(clk) THEN\n${L.join('\n')}\nEND IF;`)}`, v, 0.01, '', isV ? rev ? `Každá proměnná se čte dřív, než se do ní zapíše, takže si musí pamatovat hodnotu z minulé hrany. S výstupem q je to <b>${n}</b>.` : 'Proměnné se změní hned, vstup d projde až do q v jednom průchodu. Pamatuje si jen signál q, tedy <b>1</b>.' : `Každý signál přiřazený na hraně je klopný obvod, na pořadí řádků nezáleží: <b>${n}</b>.`) });

/* 10 – function × procedure */
const PFN = ['vrací právě jednu hodnotu', 'volá se jako součást výrazu', 'končí příkazem RETURN s hodnotou', 'parametry jsou jen vstupní'], PPC = ['může mít víc výstupních parametrů', 'volá se jako samostatný příkaz', 'smí obsahovat WAIT', 'smí mít parametr INOUT'];
add('procesy', 1, 2, 'procesy-funkce', () => { const f = R(2), both = ['uvnitř jsou sekvenční příkazy', 'tělo může být v PACKAGE BODY'], k = R(3);
  if (k === 0) return tfPool([['Funkce PURE vrátí pro stejné parametry vždy stejný výsledek.', 1, 'Závisí jen na parametrech a nemá vedlejší účinky.'], ['Dvě volání téže funkce sdílejí v obvodu jeden blok.', 0, 'Každé volání se rozbalí zvlášť.'], ['Proměnná ve funkci si pamatuje hodnotu z minulého volání.', 0, 'Zakládá se při každém volání znovu. Mezi spuštěními si hodnotu drží jen proměnná procesu.'], ['Funkce smí obsahovat WAIT.', 0, 'Čekat smí jen procedura nebo proces bez citlivostního seznamu.']]);
  if (k === 1) return M(`Co platí pro ${f ? 'funkci, a ne pro proceduru' : 'proceduru, a ne pro funkci'}?`, f ? PFN : PPC, [...(f ? PPC : PFN), ...both], 'Funkce počítá jednu hodnotu do výrazu, procedura je příkaz s libovolnými výstupy. Sekvenční příkazy mají uvnitř obě.', { n: 5 });
  const t = pick([['spočítat paritu vektoru a použít ji přímo ve výrazu', 1], ['převést číslici na kód displeje', 1], ['v testbenchi nastavit vstupy a počkat na hranu hodin', 0], ['najednou spočítat příští stav čítače i příznak přetečení do dvou signálů', 0]]); return SA(`Co použiješ, když potřebuješ ${t[0]}?`, t[1] ? 'funkci' : 'proceduru', ['funkci', 'proceduru'], t[1] ? 'Jde o jednu hodnotu závislou jen na vstupech, tedy funkce.' : 'Je potřeba čekání nebo víc výstupů, a to umí jen procedura.') });

/* 11 – package */
add('procesy', 1, 2, 'procesy-baliky', () => { const D = ['hlavička funkce', 'konstanta pro celý projekt', 'společný datový typ', 'deklarace komponenty'], B = ['tělo funkce', 'tělo procedury', 'pomocná konstanta, která zvenku nemá být vidět'], why = 'PACKAGE říká, co balík nabízí: typy, konstanty a hlavičky. PACKAGE BODY obsahuje těla a vnitřní pomocné věci.', b = R(2);
  if (R(3) === 0) { const p = pick(['pkg_utils', 'pkg_bus', 'pkg_math']); return S(`Jak zpřístupníš obsah balíku ${cd(p)} ze svého projektu?`, cd(`USE work.${p}.ALL;`), [`USE ieee.${p}.ALL;`, `LIBRARY ${p};`, `PORT MAP (${p});`, `PACKAGE BODY ${p};`].map(cd), 'Knihovna work je aktuální projekt, za tečkou je balík a ALL zpřístupní všechno, co je v části PACKAGE.') }
  return M(`Co patří do ${b ? 'PACKAGE BODY' : 'PACKAGE'}?`, b ? B : D, [...(b ? D : B), 'proces', 'souběžné přiřazení do signálu'], why, { n: 5 }) });

/* ==================== 12. Registry ==================== */
const rB = (s, n) => s.toString(2).padStart(n, '0'), rPar = s => { let p = 0; for (; s; s &= s - 1) p ^= 1; return p }, rMask = n => (1 << n) - 1;
const rJ = (s, n) => (s << 1 | 1 - (s >> n - 1)) & rMask(n), rL = (s, n, t) => (s << 1 | rPar(s & t)) & rMask(n), rIt = (f, s, k) => { while (k--) s = f(s); return s };
/* wrong states: given candidates first, then random one- or two-bit changes */
const rBad = (ok, n, c) => { const w = new Set(c.filter(x => x !== ok)); while (w.size < 4) { const x = ok ^ 1 << R(n) ^ (R(2) << R(n)); if (x !== ok) w.add(x) } return [...w].slice(0, 4).map(x => cd(rB(x, n))) };
const rPoly = (n, t) => [...Array(n).keys()].reverse().filter(i => t >> i & 1).map(i => i ? `x^{${i + 1}}` : 'x').join('+') + '+1';
/* taps with the maximal period (mask, bit k − 1 = exponent k) */
const RMAX = { 3: [6, 5], 4: [12, 9], 5: [20, 18], 6: [48], 7: [96, 68] };

/* 1 – contents after k edges */
add('registry', 1, 4, 'registry-posuvny', () => { const n = pick([4, 5, 6]), k = 2 + R(2), l = R(2), q = R(1 << n), sd = [...Array(k)].map(() => R(2)), f = (s, b, left) => left ? (s << 1 | b) & rMask(n) : b << n - 1 | s >> 1, run = (left, d) => d.reduce((s, b) => f(s, b, left), q), ok = run(l, sd);
  return S(`Registr ${cd(`q_i(${n - 1} DOWNTO 0)`)} má obsah ${cd(rB(q, n))}. Na každé hraně se provede ${cd(l ? `q_i <= q_i(${n - 2} DOWNTO 0) & sd;` : `q_i <= sd & q_i(${n - 1} DOWNTO 1);`)} Vstup ${cd('sd')} je na po sobě jdoucích hranách ${sd.join(', ')}. Jaký je obsah potom?`, cd(rB(ok, n)), rBad(ok, n, [run(!l, sd), run(l, [...sd].reverse()), run(l, sd.slice(0, -1))]), `Posun ${l ? 'doleva: sd přichází na nejnižší bit a nejvyšší vypadává' : 'doprava: sd přichází na nejvyšší bit a nejnižší vypadává'}. Postupně ${sd.map((_, i) => rB(run(l, sd.slice(0, i + 1)), n)).join(', ')}.`) });

/* 2 – highest clock frequency */
add('registry', 1, 3, 'registry-cas', () => { let pd, su, h; do { pd = 2 + R(7); su = 1 + R(4); h = 1 + R(2) } while (h > pd || 1000 % (pd + su)); const n = pick([4, 8, 16, 32]); return NU(`Posuvný registr má ${plK(n)}. Každý má zpoždění ${pd} ns, předstih ${su} ns a přesah ${h} ns. Jaký nejvyšší kmitočet hodin snese?`, 1000 / (pd + su), 0.6, 'MHz', `Perioda musí pokrýt zpoždění a předstih: ${pd} + ${su} = ${pd + su} ns, tedy <b>${1000 / (pd + su)}</b> MHz. Přesah na periodě nezávisí a délka registru nerozhoduje, protože každý bit jde za takt jen k sousedovi.`) });

/* 3 – hold condition */
add('registry', 1, 2, 'registry-cas', () => { if (R(2)) return tfPool([['Dvakrát delší posuvný registr musí mít dvakrát pomalejší hodiny.', 0, 'Bit jde za takt jen do sousedního obvodu, délka nerozhoduje.'], ['Posuvný registr lze složit z latchů D se společným povolením.', 0, 'Všechny by byly naráz průhledné a bit by proběhl až na konec.'], ['Když je zpoždění klopného obvodu kratší než přesah, pomůže snížit kmitočet hodin.', 0, 'V podmínce pro přesah perioda není.'], ['Druhý klopný obvod v řadě uloží hodnotu, kterou měl první těsně před hranou.', 1, 'První ji přepíše až po svém zpoždění a to je delší než přesah.']]);
  const h = 2 + R(4), ok = h + 1 + R(3), bad = h - 1; return S(`Klopné obvody mají přesah ${h} ns a předstih 3 ns. Kdy se posuvný registr z nich složený chová správně?`, `zpoždění ${ok} ns, perioda 20 ns`, [`zpoždění ${bad} ns, perioda 20 ns`, `zpoždění ${bad} ns, perioda 200 ns`, `zpoždění ${ok} ns, perioda ${ok + 1} ns`], 'Zpoždění musí být aspoň tak dlouhé jako přesah a perioda aspoň zpoždění + předstih. Příliš krátké zpoždění delší perioda nespraví.') });

/* 4 – number of states and flip-flops */
add('registry', 1, 4, 'registry-zpetna', () => { const n = 3 + R(6), T3 = [['Kruhový registr s jedinou obíhající jedničkou', x => x, 'N'], ['Johnsonův čítač', x => 2 * x, '2N'], ['LFSR s největší možnou periodou', x => 2 ** x - 1, '2<sup>N</sup> − 1']], k = R(3), [nm, f, t] = T3[k];
  if (R(2)) return NU(`${nm} má ${plK(n)}. Kolik stavů má jeho pracovní cyklus?`, f(n), 0.01, '', `Počet stavů je ${t}, tedy <b>${f(n)}</b>. Kruhový má N, Johnsonův 2N, LFSR 2<sup>N</sup> − 1.`);
  if (R(2)) return NU(`${nm} má ${plK(n)}. Kolik je nepracovních stavů?`, 2 ** n - f(n), 0.01, '', `Všech stavů je 2<sup>${n}</sup> = ${2 ** n}, v pracovním cyklu ${f(n)}. Zbývá <b>${2 ** n - f(n)}</b>.`);
  const m = [6, 8, 10, 12, 14][R(5)]; return NU(`Kolik klopných obvodů potřebuje ${k === 1 ? 'Johnsonův čítač' : 'kruhový registr s jednou obíhající jedničkou'}, který má ${plS(m)}?`, k === 1 ? m / 2 : m, 0.01, '', `Kruhový registr má N stavů, Johnsonův 2N. Potřeba je <b>${k === 1 ? m / 2 : m}</b>.`) });

/* 5 – Johnson counter and ring: next states */
add('registry', 1, 3, 'registry-johnson', () => { const n = pick([3, 4, 5]), s = rIt(x => rJ(x, n), 0, R(2 * n)), k = 1 + R(3), j = x => rJ(x, n), r = x => (x << 1 | x >> n - 1) & rMask(n), ok = rIt(j, s, k);
  return S(`Johnsonův čítač posouvá doleva a na nejnižší bit jde negace nejvyššího. Teď má stav ${cd(rB(s, n))}. Jaký bude po ${k === 1 ? '1 hraně' : k + ' hranách'} hodin?`, cd(rB(ok, n)), rBad(ok, n, [rIt(r, s, k), rIt(j, s, k + 1), rIt(j, s, k - 1)]), `Postupně ${[...Array(k + 1).keys()].map(i => rB(rIt(j, s, i), n)).join(' → ')}. Registr se plní jedničkami a pak nulami.`) });

/* 6 – working states of the Johnson counter */
add('registry', 1, 3, 'registry-johnson', () => { if (R(4) === 0) return M('Co platí pro Johnsonův čítač, a ne pro kruhový registr s jednou obíhající jedničkou?', ['při každém kroku se mění jediný bit', 'startuje ze samých nul', 'má 2N stavů', 've zpětné vazbě je negace'], ['výstup je přímo kód 1 z N', 'má N stavů', 'počáteční jedničku je nutné načíst', 've zpětné vazbě je XOR'], 'Kruhový registr jen obíhá vložený vzor a po vynulování stojí. Johnsonův má negovanou vazbu, proto se z nul rozběhne sám.', { n: 5 });
  const n = pick([4, 5]), W = [...Array(2 * n).keys()].map(i => rIt(x => rJ(x, n), 0, i)), B = [...Array(1 << n).keys()].filter(x => !W.includes(x)), w = R(2), c = a => a.map(x => cd(rB(x, n))); return M(`Které stavy ${n}bitového Johnsonova čítače jsou ${w ? 'pracovní' : 'nepracovní'}? Čítač začíná ze samých nul.`, c(w ? W : B), c(w ? B : W), 'V pracovním stavu je nejvýš jedno rozhraní mezi jedničkami a nulami: jedničky tvoří souvislý blok u některého kraje.', { n: 5 }) });

/* 7 – LFSR: next state */
add('registry', 1, 4, 'registry-lfsr', () => { const n = pick([4, 5]), t = pick(RMAX[n]), s = 1 + R(rMask(n)), k = 1 + R(2), f = x => rL(x, n, t), ok = rIt(f, s, k), T1 = [...Array(n).keys()].reverse().filter(i => t >> i & 1);
  return S(`LFSR typu Fibonacci s polynomem ${T(rPoly(n, t))} posouvá doleva, tedy k vyšším bitům. Stav ${T(`q_{${n - 1}}\\ldots q_0`)} je ${cd(rB(s, n))}. Jaký bude po ${k === 1 ? '1 hraně' : '2 hranách'}?`, cd(rB(ok, n)), rBad(ok, n, [rIt(f, s, k) ^ 1, rIt(x => (x << 1 | x >> n - 1) & rMask(n), s, k), rIt(f, s, k + 1)]), `Exponent k je bit q s indexem k − 1, na vstup jde ${T1.map(i => 'q' + i).join(' ⊕ ')}. Postupně ${[...Array(k + 1).keys()].map(i => rB(rIt(f, s, i), n)).join(' → ')}.`) });

/* 8 – LFSR: polynomial, zero state, properties */
add('registry', 1, 3, 'registry-lfsr', () => { const k = R(3); if (k === 0) return tfPool([['LFSR s hradly XOR lze po zapnutí vynulovat jako každý jiný registr.', 0, 'Ze samých nul se nedostane. Reset musí nastavit nenulový stav.'], ['LFSR o N bitech může projít všech 2ᴺ stavů.', 0, 'Samé nuly přejdou samy do sebe, zbývá nejvýš 2ᴺ − 1.'], ['Kdo zná stav a odbočky LFSR, předpoví všechny další bity.', 1, 'Posloupnost je deterministická, jen vypadá náhodně.'], ['Libovolné odbočky dají největší možnou periodu.', 0, 'Jen některé polynomy. Ostatní rozdělí stavy do několika kratších cyklů.'], ['Pro každou délku registru existují odbočky s periodou 2ᴺ − 1.', 1, 'Vždy aspoň jedna taková kombinace existuje.']]);
  if (k === 1) return M('Kde se LFSR hodí?', ['generátor testovacích dat', 'rozptýlení dlouhých řad stejných bitů při přenosu', 'základ proudové šifry', 'rychlý čítač, u kterého nezáleží na pořadí stavů'], ['zdroj skutečně náhodných čísel', 'čítač, jehož stav se přímo zobrazí jako číslo', 'odstranění metastability na vstupu', 'převod sériových dat na paralelní beze změny'], 'Posloupnost je pseudonáhodná a předvídatelná, stavy nejdou v číselném pořadí.', { n: 5 });
  const n = pick([5, 6, 7, 8]), a = sample([...Array(n - 1).keys()], pick([1, 3])).sort((x, y) => y - x), tx = b => T('d=' + b.map(i => 'q_{' + i + '}').join('\\oplus ')), t = [n - 1, ...a].reduce((m, i) => m | 1 << i, 0), up = [n - 1, ...a].map(i => i + 1), other = [...Array(n - 1).keys()].filter(i => !a.includes(i)); return S(`Které zapojení zpětné vazby odpovídá polynomu ${T(rPoly(n, t))}? Bity registru jsou ${T(`q_0`)} až ${T(`q_{${n - 1}}`)}, data vstupují do ${T('q_0')}.`, tx([n - 1, ...a]), [tx(up), tx([...a, ...(a.includes(0) ? [] : [0])]), tx([n - 1, pick(other), ...a.slice(1)])], 'Exponent k znamená odbočku za k-tým klopným obvodem, tedy bit s indexem k − 1. Jednička na konci polynomu je vstup registru, ne odbočka.') });

/* 9 – Fibonacci × Galois */
const RFI = ['hradla XOR jsou za sebou ve zpětné vazbě', 'na vstup jde parita několika bitů', 'zpoždění logiky roste s počtem odboček'], RGA = ['hradla XOR jsou mezi klopnými obvody', 'jeden vysunutý bit působí na několik míst', 'mezi klopnými obvody je nejvýš jedno dvouvstupové hradlo', 'v programu stačí posun a jeden XOR s maskou'];
add('registry', 1, 2, 'registry-galois', () => { if (R(3) === 0) return tfPool([['Fibonacciho a Galoisův LFSR mohou mít stejnou výstupní posloupnost.', 1, 'Potřebují k tomu odpovídající odbočky a různé počáteční stavy.'], ['Galoisův LFSR má při stejném polynomu dvojnásobnou periodu.', 0, 'Perioda je stejná, liší se jen umístění hradel.'], ['Ve stejném taktu mají oba typy vždy stejný vnitřní stav.', 0, 'Shodný může být výstup, vnitřní stavy se liší.']]); const g = R(2); return M(`Co platí pro LFSR typu ${g ? 'Galois' : 'Fibonacci'}, a ne pro druhý typ?`, g ? RGA : RFI, [...(g ? RFI : RGA), 'samé nuly jsou zakázaný stav', 'perioda je nejvýš 2ᴺ − 1'], 'Fibonacci sečte odbočky do jednoho bitu na vstupu. Galois vloží XOR mezi klopné obvody. Zakázaný stav i největší periodu mají stejné.', { n: 5 }) });

/* 10 – code to register */
add('registry', 1, 4, 'registry-varianty', () => { const n = 4 + R(5), h = n - 1, C = [[`q_i <= q_i(${h - 1} DOWNTO 0) & sd;`, 'posuvný registr doleva'], [`q_i <= sd & q_i(${h} DOWNTO 1);`, 'posuvný registr doprava'], [`q_i <= q_i(${h - 1} DOWNTO 0) & q_i(${h});`, 'kruhový registr'], [`q_i <= q_i(${h - 1} DOWNTO 0) & NOT q_i(${h});`, 'Johnsonův čítač'], [`q_i <= q_i(${h - 1} DOWNTO 0) & (q_i(${h}) XOR q_i(${h - 1}));`, 'LFSR typu Fibonacci'], ['q_i <= d;', 'registr s paralelním zápisem']];
  if (R(4) === 0) { const x = sample(C.slice(0, 5), 4); return MT('Přiřaď příkazu na hraně hodin obvod, který popisuje.', x.map(([c, t]) => [cd(c), t]), 'Rozhoduje, co přichází na volné místo: vnější bit, vlastní krajní bit, jeho negace, nebo XOR bitů.') }
  const c = pick(C), rev = R(2) && c[1] === 'kruhový registr' ? `q_i <= q_i(0) & q_i(${h} DOWNTO 1);` : c[0]; return S(`Jaký obvod vznikne, když se na každé náběžné hraně provede tento příkaz?${cb(rev)}`, c[1], C.filter(x => x !== c).map(x => x[1]), 'Rozhoduje, co přichází na volné místo: vnější bit, vlastní krajní bit, jeho negace, nebo XOR bitů. Vektor q_i má bity ' + h + ' až 0.') });

/* 11–14 – one converter in several notations. v = outputs for s = 0 … 3 */
const VF = { w: 'WHEN–ELSE', s: 'WITH–SELECT', i: 'IF–ELSIF–ELSE', c: 'CASE' }, vq = x => `"${x}"`;
const vCode = (z, v, [s, y], od) => { const b = k => vq(rB(k, 2)), a = od.slice(0, 3), l = od[3];
  if (z === 'w') return [...a.map((k, i) => `${i ? ' '.repeat(y.length + 4) : y + ' <= '}${vq(v[k])} WHEN ${s} = ${b(k)} ELSE`), `${' '.repeat(y.length + 4)}${vq(v[l])};`];
  if (z === 's') return [`WITH ${s} SELECT`, ...a.map((k, i) => `  ${i ? ' '.repeat(y.length + 4) : y + ' <= '}${vq(v[k])} WHEN ${b(k)},`), `  ${' '.repeat(y.length + 4)}${vq(v[l])} WHEN OTHERS;`];
  const p = L => ['PROCESS(ALL)', 'BEGIN', ...L.map(x => '  ' + x), 'END PROCESS;'];
  if (z === 'i') return p([...a.map((k, i) => `${i ? 'ELSIF' : 'IF'} ${s} = ${b(k)} THEN ${y} <= ${vq(v[k])};`), `ELSE ${y} <= ${vq(v[l])};`, 'END IF;']);
  return p([`CASE ${s} IS`, ...a.map(k => `  WHEN ${b(k)} => ${y} <= ${vq(v[k])};`), `  WHEN OTHERS => ${y} <= ${vq(v[l])};`, 'END CASE;']) };
const vRnd = () => { const n = pick([2, 3]); let v; do { v = [0, 1, 2, 3].map(() => rB(R(1 << n), n)) } while (new Set(v).size < 3); return { n, v, nm: pick([['sel', 'y'], ['mode', 'q'], ['kod', 'led'], ['s', 'out_o']]) } };
const vGrid = a => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:0 14px">${a.map((l, i) => `<div style="min-width:0"><b>${'ABCD'[i]}</b>${cb(l.join('\n'))}</div>`).join('')}</div>`;
const vTab = (v, [s, y]) => `<table class="truth"><thead><tr><th>${s}</th><th class="sep">${y}</th></tr></thead><tbody>${v.map((x, k) => `<tr><td>${rB(k, 2)}</td><td class="sep">${x}</td></tr>`).join('')}</tbody></table>`;
add('procesy', 1, 4, 'procesy-peti', () => { const { v, nm } = vRnd(), Z = shuf(Object.keys(VF)), bad = R(4); let w; do { const [i, j] = sample([0, 1, 2, 3], 2); w = [...v]; [w[i], w[j]] = [w[j], w[i]] } while (w.join() === v.join());
  const df = [0, 1, 2, 3].filter(k => w[k] !== v[k]);
  return SA(`Tři zápisy popisují stejný obvod, jeden jiný. Který?${vGrid(Z.map((z, i) => vCode(z, i === bad ? w : v, nm, shuf([0, 1, 2, 3]))))}`, 'ABCD'[bad], ['A', 'B', 'C', 'D'], `Ke každému zápisu si napiš tabulku pro ${nm[0]} = 00, 01, 10, 11. Tři dají ${v.join(', ')}, zápis ${'ABCD'[bad]} dá ${w.join(', ')}. Liší se pro ${nm[0]} = ${df.map(k => rB(k, 2)).join(' a ')}. Pořadí větví nerozhoduje, protože se podmínky nepřekrývají.`, { keep: true }) });

const VBAD = [['i', 'IF je sekvenční příkaz a stojí přímo v architektuře. Musí být v PROCESS.', L => L.slice(2, -1).map(x => x.slice(2))], ['c', 'CASE je sekvenční příkaz a stojí přímo v architektuře. Musí být v PROCESS.', L => L.slice(2, -1).map(x => x.slice(2))],
  ['c', 'V CASE chybí WHEN OTHERS. Zbylé kombinace, i ty s hodnotami jako X nebo Z, nejsou pokryté.', L => L.filter(x => !/OTHERS/.test(x))], ['s', 'Ve WITH–SELECT chybí WHEN OTHERS, výběr nepokrývá všechny hodnoty std_logic.', L => [...L.slice(0, -2), L.at(-2).replace(/,$/, ';')]],
  ['w', 'Do signálu se přiřazuje <=. Samotné = je porovnání.', L => [L[0].replace('<=', '= '), ...L.slice(1)]], ['i', 'Do signálu se přiřazuje <=. Samotné = je porovnání.', L => L.map(x => /ELSE/.test(x) ? x.replace('<=', '=') : x)]];
add('procesy', 1, 3, 'procesy-peti', () => { const { v, nm } = vRnd(), [z, why, f] = pick(VBAD), Z = shuf([z, ...Object.keys(VF).filter(x => x !== z)]), i = Z.indexOf(z);
  return SA(`Úryvky stojí mezi BEGIN a END architektury. Signály jsou typu std_logic_vector, ${cd(nm[0])} má dva bity. Který se nepřeloží?${vGrid(Z.map(x => { const L = vCode(x, v, nm, shuf([0, 1, 2, 3])); return x === z ? f(L) : L }))}`, 'ABCD'[i], ['A', 'B', 'C', 'D'], why.replace('<=', '&lt;='), { keep: true }) });

add('procesy', 1, 3, 'procesy-peti', () => { const { v, nm: [s, y] } = vRnd(), z = pick(Object.keys(VF)), od = shuf([0, 1, 2, 3]), L = vCode(z, v, [s, y], od), k = od[1], at = { w: 1, s: 2, i: 3, c: 4 }[z], val = pick(v.filter(x => x !== v[k])), b = vq(rB(k, 2)), V = vq(v[k]);
  const ln = { w: `${V} WHEN ${s} = ${b} ELSE`, s: `${V} WHEN ${b},`, i: `ELSIF ${s} = ${b} THEN ${y} <= ${V};`, c: `WHEN ${b} => ${y} <= ${V};` }, alt = { w: `${V} WHEN ${s} <= ${b};`, s: `${b} WHEN ${V},`, i: `ELSE IF ${s} <= ${b} THEN ${y} = ${V};`, c: `WHEN ${b} <= ${y} => ${V};` };
  return S(`Obvod má splnit tabulku. Který řádek patří na místo otazníků?${cb(L.map((x, i) => i === at ? x.match(/^ */)[0] + '???' : x).join('\n'))}`, cd(ln[z]), [cd(ln[z].replace(V, vq(val))), cd(alt[z]), ...Object.keys(ln).filter(x => x !== z).map(x => cd(ln[x]))], `Chybí řádek pro ${s} = ${rB(k, 2)}, výstup má být ${v[k]}. Zápis ${VF[z]} má tvar ${cd(ln[z])}.`, { fig: vTab(v, [s, y]) }) });

const VER = [['ve WHEN–ELSE chybí poslední ELSE', 'přeloží se, ale vznikne latch'], ['ve WITH–SELECT je vzor "1-"', 'přeloží se, ale větev se nikdy nevybere'], ['CASE bez OTHERS vyjmenuje jen kombinace nul a jedniček', 'překlad skončí chybou, výběr není úplný'], ['IF stojí mimo PROCESS', 'překlad skončí chybou, příkaz tam nesmí být'], ['v seznamu procesu chybí čtený signál', 'přeloží se, ale simulace se liší od obvodu']];
add('procesy', 1, 2, 'procesy-peti', () => MT('Kombinační obvod je zapsaný s chybou. Přiřaď chybě následek.', sample(VER, 4), 'Horší jsou chyby, které překladač pustí: latch, pomlčka v obyčejném SELECT a neúplný citlivostní seznam. Poznáš je z varování syntézy a ze simulace.'));

/* ==================== 13. Čítače ==================== */
const cRip = (s, n) => { const o = [s]; for (let b = 0; b < n; b++) { s ^= 1 << b; o.push(s); if (s >> b & 1) break } return o }, cG = x => x ^ x >> 1, cSeq = (a, n) => a.map(x => rB(x, n)).join(' → '), cNum = x => String(+x.toFixed(2)).replace('.', ',');

/* 1 – asynchronous × synchronous */
const CAS = ['další klopný obvod taktuje výstup předchozího', 'při změně projde krátkými mezistavy', 'zpoždění výstupu roste s počtem bitů', 'nepotřebuje žádnou logiku mezi klopnými obvody'], CSY = ['všechny klopné obvody mají společné hodiny', 'příští stav připraví kombinační logika před hranou', 'bity se změní téměř naráz', 'nejvyšší kmitočet omezuje cesta z registru přes logiku zpět do registru'];
add('citace', 1, 3, 'citace-asynchronni', () => { const k = R(3); if (k === 0) return tfPool([['Asynchronní čítač je složený z klopných obvodů řízených úrovní.', 0, 'Obvody jsou řízené hranou. Asynchronní je proto, že nemají společné hodiny.'], ['V asynchronním čítači musí jen první klopný obvod zvládnout plný kmitočet hodin.', 1, 'Každý další dostává hodiny s polovičním kmitočtem.'], ['Synchronní čítač potřebuje méně hradel než asynchronní.', 0, 'Naopak, má navíc logiku pro příští stav. Asynchronnímu stačí samotné klopné obvody.'], ['Dekodér připojený na asynchronní čítač může dávat falešné impulsy.', 1, 'Vidí mezistavy, kterými čítač projde.']]);
  if (k === 1) { const inv = R(2), fall = R(2), up = inv !== fall; return SA(`Klopné obvody D řízené ${fall ? 'sestupnou' : 'náběžnou'} hranou mají D spojené s vlastním ${T('\\overline{Q}')}. Hodiny dalšího stupně bere čítač z výstupu ${T(inv ? '\\overline{Q}' : 'Q')} předchozího. Co to je?`, `asynchronní čítač ${up ? 'vpřed' : 'vzad'}`, ['asynchronní čítač vpřed', 'asynchronní čítač vzad', 'synchronní čítač vpřed', 'Johnsonův čítač'], `Vyšší bit se tu překlopí, když nižší jde z ${up ? '1 na 0, což je přenos' : '0 na 1, což je výpůjčka'}. Společné hodiny obvody nemají.`) }
  const a = R(2); return M(`Co platí pro ${a ? 'asynchronní' : 'synchronní'} čítač, a ne pro druhý typ?`, a ? CAS : CSY, [...(a ? CSY : CAS), 'po M impulsech se cyklus opakuje', 'je složený z klopných obvodů řízených hranou'], 'Rozhoduje rozvod hodin. V asynchronním se překlápění šíří stupeň po stupni, v synchronním přijde jedna hrana všem.', { n: 5 }) });

/* 2 – delay and clock frequency */
add('citace', 1, 3, 'citace-mezistavy', () => { const n = pick([4, 5, 6, 8, 10]), pd = 2 + R(4), su = 1 + R(2); if (R(2)) { const as = R(3) > 0; return NU(`${n}bitový ${as ? 'asynchronní' : 'synchronní'} čítač má klopné obvody se zpožděním ${pd} ns a předstihem ${su} ns. Za jak dlouho po hraně hodin je nejpozději platný celý výstup?`, as ? n * pd : pd, 0.01, 'ns', as ? `V nejhorším případě se postupně překlopí všechny stupně: ${n} · ${pd} = <b>${n * pd} ns</b>. Předstih se týká až dalšího čtení, ne výstupu.` : `Všechny obvody dostanou hranu naráz, stačí jedno zpoždění: <b>${pd} ns</b>. Počet bitů prodlužuje jen logiku před další hranou.`) }
  const s = n * pd + su; return NU(`Hodnotu ${n}bitového asynchronního čítače čte na následující hraně registr se stejnými hodinami. Všechny klopné obvody mají zpoždění ${pd} ns, předstih ${su} ns a přesah 1 ns. Jaká je nejkratší perioda hodin?`, s, 0.01, 'ns', `Překlopení projde všemi stupni a výsledek musí být připravený s předstihem: ${n} · ${pd} + ${su} = <b>${s} ns</b>. Přesah periodu neurčuje.`) });

/* 3 – intermediate states */
add('citace', 1, 4, 'citace-mezistavy', () => { const n = pick([3, 4]); let s; do { s = R(1 << n) } while (cRip(s, n).length < 3); const w = cRip(s, n), e = w.at(-1), m = [s]; let x = s; for (const b of [...Array(n).keys()].reverse()) if ((s ^ e) >> b & 1) m.push(x ^= 1 << b);
  const inc = [...Array(3).keys()].map(i => s ^ (1 << i + 1) - 1), ok = cSeq(w, n), bad = [cSeq([s, e], n), cSeq(m, n), cSeq([s, w[1], e], n), cSeq([s, ...inc.slice(1).filter(v => v !== e && v < 1 << n).slice(0, 1), e], n), cSeq([s, 0, (1 << n) - 1, e], n)];
  return S(`Asynchronní čítač vpřed má stav ${cd(rB(s, n))} a přijde impuls. Jakými stavy projde?`, ok, bad.filter(b => b !== ok), 'Překlápění jde od nejnižšího bitu. Jednička se překlopí na nulu a tím spustí další stupeň, první nula se změní na jedničku a překlápění skončí.') });

/* 4 – next-state logic; candidates are compared on the working states only */
const CD = [['\\overline{q_0}', s => ~s & 1], ['q_1\\oplus q_0', s => (s >> 1 ^ s) & 1], ['q_2\\oplus(q_1q_0)', s => (s >> 2 ^ (s >> 1 & s)) & 1], ['q_2\\oplus q_1\\oplus q_0', s => (s >> 2 ^ s >> 1 ^ s) & 1], ['q_2\\oplus(q_1+q_0)', s => (s >> 2 ^ (s >> 1 | s)) & 1], ['q_1\\,q_0', s => s >> 1 & s & 1], ['\\overline{q_2}\\,\\overline{q_0}', s => ~(s >> 2) & ~s & 1], ['q_1\\overline{q_0}+\\overline{q_2}\\,\\overline{q_1}\\,q_0', s => (s >> 1 & ~s | ~(s >> 2) & ~(s >> 1) & s) & 1], ['q_1q_0+q_2\\overline{q_0}', s => (s >> 1 & s | s >> 2 & ~s) & 1], ['\\overline{q_1\\oplus q_0}', s => ~(s >> 1 ^ s) & 1], ['q_2+q_1q_0', s => (s >> 2 | s >> 1 & s) & 1]];
add('citace', 1, 4, 'citace-synchronni', () => { const M0 = pick([8, 8, 6, 5]), b = R(3), same = f => [...Array(M0).keys()].every(s => f(s) === ((s + 1) % M0 >> b & 1)), ok = CD.filter(c => same(c[1])), bad = CD.filter(c => !same(c[1]));
  return S(`Synchronní čítač vpřed modulo ${M0} ze tří klopných obvodů D počítá 0 až ${M0 - 1}. Čím se budí vstup ${T('D_' + b)}?${M0 < 8 ? ' Nepracovní stavy jsou neurčené.' : ''}`, T(ok[0][0]), bad.map(c => T(c[0])), `Příští hodnoty ${T('q_' + b)} pro stavy 0 až ${M0 - 1} jsou ${[...Array(M0).keys()].map(s => (s + 1) % M0 >> b & 1).join(', ')}. ${M0 === 8 ? 'Bit se překlopí, když jsou všechny nižší bity 1.' : 'Poslední stav vede na nulu a zbytek mapy je neurčený.'}`) });

/* 5 – number of flip-flops */
add('citace', 1, 3, 'citace-druhy', () => { const bl = m => Math.ceil(Math.log2(m)); if (R(2)) { const m = 5 + R(120); return NU(`Kolik klopných obvodů nejméně potřebuje binární čítač modulo ${m}?`, bl(m), 0.01, '', `Musí platit 2<sup>N</sup> ≥ ${m}: 2<sup>${bl(m) - 1}</sup> = ${2 ** (bl(m) - 1)} nestačí, 2<sup>${bl(m)}</sup> = ${2 ** bl(m)} ano. Tedy <b>${bl(m)}</b>.`) }
  const [f, u, g, w] = pick([[50, 'MHz', 1, 'kHz'], [12, 'MHz', 4, 'kHz'], [20, 'MHz', 50, 'kHz'], [8, 'MHz', 100, 'Hz'], [24, 'MHz', 2, 'kHz'], [1, 'MHz', 5, 'Hz']]), m = f * 1e6 / (g * (w === 'kHz' ? 1e3 : 1)); return NU(`Hodiny mají ${f} ${u}. Binární čítač má dávat na CEO jeden impuls za cyklus s kmitočtem ${g} ${w}. Kolik klopných obvodů nejméně potřebuje?`, bl(m), 0.01, '', `Modulo je poměr kmitočtů: ${m.toLocaleString('cs-CZ')}. 2<sup>${bl(m) - 1}</sup> = ${(2 ** (bl(m) - 1)).toLocaleString('cs-CZ')} nestačí, 2<sup>${bl(m)}</sup> = ${(2 ** bl(m)).toLocaleString('cs-CZ')} ano. Potřeba je <b>${bl(m)}</b>.`) });

/* 6 – dividing ratio of a cascade, terminal value */
add('citace', 1, 3, 'citace-delicka', () => { const a = pick([4, 5, 8, 10]), b = pick([5, 6, 10, 12].filter(x => x !== a)), f = pick([1, 2, 5]); if (R(2)) return NU(`Dva synchronní čítače jsou v kaskádě přes CEO a CE. První počítá 0 až ${a - 1}, druhý 0 až ${b - 1}. Hodiny mají ${f} MHz a CE prvního je trvale 1. Jaký kmitočet mají impulsy na CEO druhého?`, f * 1000 / (a * b), 0.06, 'kHz', `Modula jsou ${a} a ${b}, v kaskádě se násobí: ${a} · ${b} = ${a * b}. ${f * 1000} kHz / ${a * b} = <b>${cNum(f * 1000 / (a * b))} kHz</b>.`);
  const half = R(2), m = pick([20, 50, 100, 250]), fi = f * 1000; return NU(`Čítač se na povolené hraně zvýší, dokud ${cd('cnt_i < MAX')}, jinak se vynuluje. Hodiny mají ${fi} kHz a CE je ${half ? 'aktivní v každém druhém taktu' : 'trvale 1'}. Jaké MAX dá na CEO impulsy s kmitočtem ${cNum(fi / m / (half ? 2 : 1))} kHz?`, m - 1, 0.01, '', `${half ? 'Povolených taktů je jen polovina, ' + fi / 2 + ' kHz. ' : ''}Poměr je ${m}, tolik stavů má cyklus 0 až MAX. Proto MAX = <b>${m - 1}</b>.`) });

/* 7 – TC and CEO */
add('citace', 1, 4, 'citace-kaskada', () => { const mx = pick([3, 5, 9]), q = pick([mx, mx, mx - 1, 0]), ce = R(2), o = (t, c) => `TC = ${t}, CEO = ${c}`, tc = +(q === mx); if (R(4) === 0) return tfPool([['TC závisí jen na stavu čítače, na CE ne.', 1, 'TC hlásí, že je čítač na nejvyšší hodnotě, i když právě nepočítá.'], ['Signál CEO hlásí, že čítač právě přetekl.', 0, 'Hlásí, že přeteče na příští hraně. Proto se další řád posune zároveň s ním.'], ['Když je CE trvale 1, jsou TC a CEO stejné.', 1, 'CEO = TC · CE.'], ['Falešný impuls na CEO vadí i obvodu se stejnými hodinami.', 0, 'Čte ho až na další hraně, kdy je dávno ustálený.']]);
  return SA(`Čítač počítá 0 až ${mx}, právě má stav ${q} a na vstupu je CE = ${ce}. Jaké jsou jeho výstupy?`, o(tc, tc & ce), [o(0, 0), o(0, 1), o(1, 0), o(1, 1)], `TC = 1 jen ve stavu ${mx}. CEO = TC · CE, protože bez povolení čítač na příští hraně nepřeteče.`) });

/* 8 – faults in a cascade */
const CER = [['Druhý řád se posune víckrát během jednoho cyklu prvního. Stává se to jen tehdy, když první nepočítá v každém taktu.', 'na CE druhého je přivedený TC místo CEO'], ['Druhý řád se zvýší už ve chvíli, kdy první dosáhne nejvyšší hodnoty, ne až při jeho přetečení.', 'TC prvního slouží druhému jako hodiny'], ['Druhý řád se posouvá na každé hraně hodin.', 'CE druhého je trvale 1'], ['Druhý řád se posune až o takt po přetečení prvního.', 'mezi CEO a CE je navíc registr']];
add('citace', 1, 3, 'citace-kaskada', () => { if (R(3) === 0) return MT('Dva synchronní čítače v kaskádě nepočítají správně. Přiřaď projevu příčinu.', sample(CER, 3), 'Druhý řád má počítat na stejné hraně, na které první přetéká. To zajistí společné hodiny a CEO přivedené na CE.', [pick(CER)[1]]);
  const c = pick(CER); return S(`Dva synchronní čítače v kaskádě. ${c[0]} Co je příčina?`, c[1], [...CER.filter(x => x !== c).map(x => x[1]), 'první čítač má synchronní reset', 'čítače mají různé modulo'], 'Správně mají oba společné hodiny a CEO prvního vede na CE druhého. CEO je aktivní jediný takt, těsně před přetečením.') });

/* 9 – Gray counter */
add('citace', 1, 3, 'citace-gray', () => { const k = R(3); if (k === 0) return M('Proč se poloha ve frontě FIFO mezi dvěma hodinovými doménami předává v Grayově kódu?', ['při každém kroku se mění jediný bit', 'přečtená hodnota je vždy buď stará, nebo nová'], ['přenos pak nepotřebuje vzorkovač', 'metastabilita nemůže vzniknout', 'Grayův čítač má méně hradel než binární', 'kód potřebuje méně bitů než binární'], 'Jediný měněný bit se přečte starý, nebo nový, obojí je platná hodnota. Metastabilita hrozí dál, proto zůstává i dvojitý vzorkovač.');
  const n = pick([3, 4]), v = R((1 << n) - 1); if (k === 1) { const g = cG(v), ok = cG(v + 1); return S(`Čítač v Grayově kódu jde vpřed a má stav ${cd(rB(g, n))}. Jaký bude další?`, cd(rB(ok, n)), rBad(ok, n, [(g + 1) % (1 << n), ...(v ? [cG(v - 1)] : []), ...[...Array(n).keys()].map(i => g ^ 1 << i)]).slice(0, 3), `Stav odpovídá číslu ${v} (binárně ${rB(v, n)}). Další je ${v + 1}, binárně ${rB(v + 1, n)}, a XOR sousedních bitů dá ${rB(ok, n)}.`) }
  const bin = R(2), w = bin ? v ^ v + 1 : cG(v) ^ cG(v + 1), c = w.toString(2).replace(/0/g, '').length; return NU(`${n}bitový ${bin ? 'binární' : 'Grayův'} čítač přechází z čísla ${v} na ${v + 1}. Obvod s cizími hodinami čte přímo během změny. Kolik různých hodnot může dostat?`, 2 ** c, 0.01, '', `Mění se ${c === 1 ? 'jediný bit' : 'bity, počet: ' + c}. Každý se přečte starý, nebo nový, tedy 2<sup>${c}</sup> = <b>${2 ** c}</b>.`) });

/* 10 – PWM */
add('citace', 1, 3, 'citace-pwm', () => { const k = R(4); if (k === 0) return tfPool([['Větší modulo čítače zvýší kmitočet PWM.', 0, 'Kmitočet je f_clk / M, takže klesne. Zjemní se krok střídy.'], ['Registr za komparátorem změní střídu.', 0, 'Jen posune celý průběh o jeden takt a odstraní falešné impulsy.'], ['Čítač počítá 0 až 255 a výstup je 1, dokud je stav menší než d. Osmibitové d dokáže nastavit trvalou jedničku.', 0, 'Největší d je 255, takže ve stavu 255 je výstup 0. Střída je nejvýš 255/256.'], ['Když se d změní uprostřed periody, může v ní vzniknout druhý impuls.', 1, 'Proto se nové d přebírá záchytným registrem až na začátku periody.']]);
  if (k === 1) { const n = 4 + R(5), f = pick([16, 32, 64]); return NU(`PWM používá volně běžící ${n}bitový čítač s hodinami ${f} MHz. Vstup d má právě hodnotu ${1 + R(2 ** n - 1)}. Jaký je kmitočet výstupu?`, f * 1000 / 2 ** n, 0.6, 'kHz', `Perioda je celý cyklus čítače, na d nezávisí: ${f * 1000} kHz / 2<sup>${n}</sup> = <b>${cNum(f * 1000 / 2 ** n)} kHz</b>.`) }
  const m = pick([5, 8, 10, 20, 25]), d = 1 + R(m - 1); return NU(`Čítač PWM počítá 0 až ${m - 1}. Výstup je 1, dokud je stav čítače ${k === 2 ? 'menší než' : 'menší nebo roven'} ${d - (k === 2 ? 0 : 1)}. Jaká je střída?`, 100 * d / m, 0.06, '%', `Perioda trvá takty v počtu ${m}. Podmínku splní stavy 0 až ${d - 1}, tedy ${d}. Střída = ${d}/${m} = <b>${cNum(100 * d / m)} %</b>.`) });

/* 11, 12 – excitation functions of T and JK for a given order of states; single-bit (Gray) cycles are skipped */
const cExc = { D: (q, n) => n, T: (q, n) => q ^ n, J: (q, n) => q ? null : n, K: (q, n) => q ? 1 - n : null };
const cOrd = () => { let s; do { const M = 5 + R(4), a = R(3) ? sample([...Array(8).keys()], M) : [...Array(M).keys()], z = a.indexOf(Math.min(...a)); s = [...a.slice(z), ...a.slice(0, z)] } while (s.every((x, i) => rB(x ^ s[(i + 1) % s.length], 3).replace(/0/g, '').length === 1)); return s };
const cFn = (seq, b, L) => { const val = {}; seq.forEach((s, i) => { const y = cExc[L](s >> b & 1, seq[(i + 1) % seq.length] >> b & 1); if (y !== null) val[s] = y }); const all = [...Array(8).keys()], on = all.filter(s => val[s] === 1), dc = all.filter(s => !(s in val)); return { val, sol: coversOf(on, primesOf(on, dc, 3), 3)[0] } };
const cAsk = L => { for (;;) { const seq = cOrd(), b = R(3), f = cFn(seq, b, L), tx = s => T(formTex(s, 3, 0).replace(/x_/g, 'q_')), bad = s => Object.entries(f.val).some(([m, y]) => +s.some(c => has(c, +m)) !== y);
  if (!f.sol.length || f.sol.some(c => c.d === 7) && R(4)) continue; const oth = [...['D', 'T', 'J', 'K'].flatMap(l => [0, 1, 2].map(x => cFn(seq, x, l).sol)), ...f.sol.map((c, i) => f.sol.map((x, j) => j === i ? { d: c.d, v: c.v ^ (7 & ~c.d) } : x))], w = [...new Set(shuf(oth.filter(bad)).map(tx))]; if (w.length < 3) continue;
  const nm = L === 'T' ? 'T' : 'JK', rows = seq.map((s, i) => `${rB(s, 3)}: ${f.val[s] ?? '–'}`).join(', '), dc = seq.length < 8;
  return S(`Synchronní čítač z klopných obvodů ${nm} prochází stavy ${T('q_2q_1q_0')} v pořadí ${seq.map(s => rB(s, 3)).join(' → ')} a zpět na začátek. Čím se budí vstup ${T(`${L}_${b}`)}?${dc ? ' Ostatní stavy jsou neurčené.' : ''}`, tx(f.sol), w, `${L === 'T' ? `T je 1 tam, kde se ${T('q_' + b)} mění.` : L === 'J' ? `J rozhoduje jen při ${T(`q_${b}=0`)} a je 1, když má bit přejít na 1. Jinde je neurčený.` : `K rozhoduje jen při ${T(`q_${b}=1`)} a je 1, když má bit přejít na 0. Jinde je neurčený.`} Hodnoty ve stavech: ${rows}. Z mapy vyjde ${tx(f.sol)}.`) } };
add('citace', 1, 4, 'citace-synchronni', () => cAsk('T'));
add('citace', 1, 4, 'citace-synchronni', () => cAsk(pick(['J', 'K'])));

/* ==================== 14. Konečné automaty ==================== */
/* random automaton with 3 states and one input: nx[state][x]; out = by state (Moore) or by state and x (Mealy) */
const aGen = me => { for (;;) { const nx = [0, 1, 2].map(() => [R(3), R(3)]), out = me ? [0, 1, 2].map(() => [R(2), R(2)]) : [0, 1, 2].map(() => R(2)), f = out.flat(), seen = new Set([0]);
  for (let i = 0; i < 3; i++) for (const s of [...seen]) nx[s].forEach(q => seen.add(q));
  if (seen.size === 3 && nx.every((r, s) => r.some(q => q !== s)) && new Set(f).size > 1 && nx.filter(r => r[0] !== r[1]).length > 1 && (!me || out.some(o => o[0] !== o[1]))) return { nx, out, me } } };
const aS = s => 'S' + '₀₁₂₃'[s], aW = n => { let w; do w = [...Array(n)].map(() => R(2)); while (new Set(w).size < 2); return w }, aRun = (A, w) => w.reduce((p, x) => [...p, A.nx[p.at(-1)][x]], [0]);
const aFig = A => { const pos = [[90, 160], [270, 45], [270, 275]], L = ['top', 'right', 'right'], edges = A.nx.flatMap((r, s) => { const t = x => A.me ? `${x}/${A.out[s][x]}` : String(x), e = (q, l) => [aS(s), aS(q), l, q === s ? { loop: L[s] } : {}]; return r[0] === r[1] ? [e(r[0], t(0) + ', ' + t(1))] : [e(r[0], t(0)), e(r[1], t(1))] });
  return `<div style="overflow-x:auto"><div data-fsm='${JSON.stringify({ w: 430, h: 320, init: aS(0), states: Object.fromEntries(pos.map(([x, y], s) => [aS(s), { x, y, ...(A.me ? {} : { out: String(A.out[s]) }) }])), edges })}'></div></div>` };
const aLeg = A => A.me ? 'Popisek šipky je vstup/výstup.' : 'Pod názvem stavu je výstup, u šipky vstup.';

/* 1 – blocks of the Huffman model */
const AHB = [['paměťová část', ['uloží nový stav na hraně hodin', 'drží současný stav až do další hrany', 'je složená z klopných obvodů']], ['logika příštího stavu', ['ze stavu a vstupů spočítá budicí signály', 'má výstupy připojené na vstupy klopných obvodů']], ['výstupní logika Mooreova automatu', ['z výstupů klopných obvodů a z ničeho jiného spočítá Y']], ['výstupní logika Mealyho automatu', ['spočítá Y ze stavu a současných vstupů', 'dovolí, aby se Y změnilo i bez hodin']]];
add('automaty', 1, 3, 'automaty-huffman', () => { const k = R(3); if (k === 0) return MT('Přiřaď části automatu, co dělá.', sample(AHB, 3).map(b => [b[0], pick(b[1])]), 'Logika příštího stavu připraví budicí signály, paměť je na hraně převezme a výstupní logika ze stavu (u Mealyho i ze vstupu) určí Y.');
  if (k === 1) { const b = pick(AHB), t = pick(b[1]); return SA(`Která část automatu ${t}?`, b[0], AHB.map(x => x[0]), 'Paměť jen ukládá stav. Příští stav a výstup počítá kombinační logika.') }
  return tfPool([['V Huffmanově modelu vede výstup paměťové části zpět na vstup kombinační části.', 1, 'Bez této zpětné vazby by příští stav nezávisel na současném a obvod by si nic nepamatoval.'], ['Budicí signály jsou výstupem klopných obvodů.', 0, 'Jsou to jejich vstupy. Výstupem klopných obvodů je stav.'], ['V asynchronním automatu dělí dva po sobě jdoucí stavy jen zpoždění obvodů.', 1, 'Nemá hodiny, stav se mění hned po změně vstupu.'], ['Synchronní automat může změnit stav hned po změně vstupu.', 0, 'Změna vstupu jen připraví příští stav, uloží se až na hraně.'], ['Když má automat dva vstupní vodiče, má jeho vstupní abeceda dva symboly.', 0, 'Symbol je kombinace hodnot, dva vodiče dávají čtyři symboly.'], ['Automat si v registru pamatuje všechny dosavadní vstupní symboly.', 0, 'Pamatuje si jen současný stav, ten shrnuje to podstatné z minulosti.']]) });

/* 2 – transition, output and excitation function */
const AFN = [['přechodová funkce δ', ['určuje příští stav ze současného stavu a vstupu', 'popisuje šipky stavového diagramu', 'odpovídá tabulce, ve které jsou v polích názvy stavů']], ['výstupní funkce λ', ['určuje, co je teď na výstupu', 'u Mooreova automatu má jediný argument, stav']], ['budicí funkce γ', ['určuje hodnoty na vstupech klopných obvodů', 'změní se, když místo obvodů D použiješ JK', 'u obvodů T je jiná než příští stav']]];
add('automaty', 1, 3, 'automaty-funkce', () => { if (R(3) === 0) return MT('Přiřaď funkci automatu její popis.', AFN.map(f => [f[0], pick(f[1])]), 'δ a λ popisují chování. γ popisuje zapojení, závisí na kódování stavů a typu klopných obvodů.');
  if (R(3) === 0) return S('Kdy je budicí funkce totožná se zakódovanou přechodovou funkcí?', 'když jsou použité klopné obvody D', ['když jsou použité klopné obvody JK', 'když jsou použité klopné obvody T', 'když jde o autonomní automat', 'když jde o Mooreův automat', 'vždy'], 'Obvod D uloží přesně to, co má na vstupu, takže D je přímo příští stav.');
  const f = pick(AFN); return SA(`Která funkce automatu ${pick(f[1])}?`, f[0], AFN.map(x => x[0]), 'δ: kam půjdu. λ: co ukazuju. γ: co mám dát na vstupy klopných obvodů.') });

/* 3 – Moore × Mealy */
const AMO = ['výstup závisí jen na stavu', 'výstup se mění jen po hraně hodin', 'výstup je v diagramu napsaný u stavu', 'tabulka výstupů má jediný sloupec', 'na změnu vstupu reaguje výstup až po přechodu do nového stavu'], AME = ['výstup závisí na stavu i na vstupu', 'výstup se může změnit i mezi hranami', 'výstup je v diagramu napsaný u šipky', 'na vstup reaguje výstup ještě v témže taktu', 'pro stejnou úlohu mu často stačí méně stavů'];
add('automaty', 1, 4, 'automaty-typy', () => { const me = R(2), k = R(3), nm = me ? 'Mealyho' : 'Mooreův'; if (k === 0) return M(`Co platí pro ${nm} automat?`, me ? AME : AMO, me ? AMO : AME, 'Moore: Y = λ(Q). Mealy: Y = λ(Q, X). Z toho plynou všechny ostatní rozdíly.', { n: 5 });
  if (k === 1) { const b = R(2); return SA(`${nm} automat je v ustáleném stavu a ${b ? 'vstup se mezi dvěma hranami krátce změní a vrátí zpět' : 'vstup se změní dlouho před příští hranou a takový už zůstane'}. Co se může stát ještě před příští hranou?`, me ? 'změní se výstup, stav ne' : 'nezmění se výstup ani stav', ['změní se výstup, stav ne', 'nezmění se výstup ani stav', 'změní se stav, výstup ne', 'změní se výstup i stav'], me ? 'Vstup vede přímo do výstupní logiky. Stav se mění jen na hraně.' : 'Výstup závisí jen na stavu a ten se mění jen na hraně.') }
  const e = pick([['y <= \'1\' WHEN state = S2 ELSE \'0\';', 0], ['y <= \'1\' WHEN state = S2 AND x = \'1\' ELSE \'0\';', 1], ['y <= x WHEN state = S1 ELSE \'0\';', 1], ['y <= \'1\' WHEN state = S1 OR state = S3 ELSE \'0\';', 0], ['y <= x XOR q_i(0);', 1], ['y <= q_i(1) AND NOT q_i(0);', 0]]);
  return SA(`Výstup automatu popisuje souběžný příkaz ${cd(e[0])}, kde ${cd('x')} je vstup. O jaký automat jde?`, e[1] ? 'Mealyho' : 'Mooreův', ['Mealyho', 'Mooreův'], e[1] ? 'Ve výrazu pro výstup je vstup x.' : 'Výraz pro výstup obsahuje jen stav.', { keep: true }) });

/* 4 – final state after an input word */
add('automaty', 1, 4, 'automaty-diagram', () => { const A = aGen(R(2)), w = aW(4 + R(2)), st = aRun(A, w); return SA(`Automat začíná ve stavu S₀ a na vstup přijde postupně ${w.join(', ')}. Ve kterém stavu skončí?`, aS(st.at(-1)), [0, 1, 2].map(aS), `Průchod: ${st.map(aS).join(' → ')}.`, { keep: true, fig: aFig(A) }) });

/* 5 – output sequence */
add('automaty', 1, 4, 'automaty-diagram', () => { let A, w, st, y; do { A = aGen(R(2)); w = aW(4); st = aRun(A, w); y = w.map((x, i) => A.me ? A.out[st[i]][x] : A.out[st[i + 1]]) } while (new Set(y).size < 2);
  const ok = y.join(''), late = A.me ? null : st.slice(0, 4).map(s => A.out[s]).join(''), all = [late, y.map(b => 1 - b).join(''), ...shuf([0, 1, 2, 3]).map(i => y.map((b, j) => i === j ? 1 - b : b).join(''))].filter(q => q && q !== ok);
  return S(`Automat začíná v S₀, na vstup přijde ${w.join(', ')}. ${aLeg(A)} ${A.me ? 'Jaké výstupy dá postupně při těchto čtyřech vstupech?' : 'Jaké výstupy ukáže postupně po každé ze čtyř hran?'}`, cd(ok), [...new Set(all)].slice(0, 3).map(cd), `Průchod: ${st.map(aS).join(' → ')}. ${A.me ? 'Výstup se čte na šipce, po které automat jde.' : 'Výstup patří ke stavu, do kterého automat hranou přešel. Výstup počátečního stavu se nepočítá.'}`, { fig: aFig(A) }) });

/* 6 – transition table × diagram */
add('automaty', 1, 4, 'automaty-tabulky', () => { const A = aGen(R(2)), d = (s, x) => T(`\\delta(S_${s},${x})`); if (R(3) === 0) { const s = R(3), x = R(2), ok = A.nx[s][x], eq = q => T(`\\delta(S_${s},${x})=S_${q}`); return SA('Která rovnice odpovídá diagramu?', eq(ok), [0, 1, 2].map(eq), `Ze stavu ${aS(s)} vede šipka se vstupem ${x} do ${aS(ok)}.`, { fig: aFig(A) }) }
  const s = R(3), x = R(2), bad = pick([0, 1, 2].filter(q => q !== A.nx[s][x])), cell = (a, b) => a === s && b === x ? bad : A.nx[a][b];
  const tab = `<table class="truth"><thead><tr><th>stav</th><th class="sep">x = 0</th><th>x = 1</th></tr></thead><tbody>${[0, 1, 2].map(a => `<tr><td>${aS(a)}</td><td class="sep">${aS(cell(a, 0))}</td><td>${aS(cell(a, 1))}</td></tr>`).join('')}</tbody></table>`;
  return S('Tabulka přechodů má vůči diagramu jednu chybu. Ve kterém poli?', d(s, x), [0, 1, 2].flatMap(a => [0, 1].filter(b => a !== s || b !== x).map(b => d(a, b))), `V tabulce je ${aS(bad)}, ale šipka z ${aS(s)} se vstupem ${x} vede do ${aS(A.nx[s][x])}.`, { fig: aFig(A) + tab }) });

/* 7 – excitation for one transition */
add('automaty', 1, 4, 'automaty-navrh', () => { const k = pick(['D', 'T', 'JK']), code = shuf([0, 1, 2, 3]), a = R(4), b = pick([0, 1, 2, 3].filter(q => q !== a)), name = i => k === 'JK' ? `J${'₀₁'[i]}K${'₀₁'[i]}` : k + '₀₁'[i], val = (p, q) => [1, 0].map(i => `${name(i)} = ${EXC[k][2 * (p >> i & 1) + (q >> i & 1)]}`).join(', ');
  const p = code[a], q = code[b], ok = val(p, q), bad = [...new Set([0, 1, 2, 3].flatMap(c => [val(p, c), val(c, q), val(q, c)]))].filter(z => z !== ok);
  return S(`Stavy jsou kódované v pořadí q₁q₀: ${[0, 1, 2, 3].map(i => `${aS(i)} = ${b2(code[i], 2)}`).join(', ')}. Automat má klopné obvody ${k} a má přejít z ${aS(a)} do ${aS(b)}. Jaké jsou budicí signály?`, ok, bad, `Přechod kódu je ${b2(p, 2)} → ${b2(q, 2)}. ${{ D: 'D je přímo příští stav.', T: 'T je 1 u bitu, který se mění.', JK: 'Při q = 0 rozhoduje jen J, při q = 1 jen K.' }[k]}`) });

/* 8 – size of the design */
add('automaty', 1, 3, 'automaty-navrh', () => { const m = pick([3, 5, 6, 7, 9, 10, 12, 17, 20]), i = 1 + R(3), y = 1 + R(4), n = Math.ceil(Math.log2(m)), k = R(3), txt = `Automat má ${plS(m)}, vstupní signály: ${i}, výstupní signály: ${y}. Stavy jsou kódované binárně s nejmenším počtem bitů.`;
  if (k === 0) return NU(`${txt} Kolik klopných obvodů potřebuje?`, n, 0.01, '', `Rozhoduje jen počet stavů: 2<sup>${n - 1}</sup> = ${2 ** (n - 1)} nestačí, 2<sup>${n}</sup> = ${2 ** n} ano. Vstupy ani výstupy se do stavu neukládají.`);
  if (k === 1) return NU(`${txt} Kolik řádků má úplná návrhová tabulka?`, 2 ** (n + i), 0.01, '', `Vlevo jsou všechny kombinace bitů stavu (${n}) a vstupů (${i}), tedy 2<sup>${n + i}</sup> = ${2 ** (n + i)}. Výstupy jsou jen další sloupce.`);
  return NU(`${txt} Kolik kódů stavového registru zůstane nevyužitých?`, 2 ** n - m, 0.01, '', `Počet bitů registru je ${n}, tedy ${2 ** n} kódů. Nevyužitých je ${2 ** n} − ${m} = ${2 ** n - m}. V mapách jsou to neurčené stavy.`) });

/* 9 – kinds of automata, theory */
const AKI = [['prostý čítač bez povolení a bez volby směru', 1], ['LFSR, který jen běží', 1], ['Johnsonův čítač bez vstupu CE', 1], ['čítač s povolením CE', 0], ['čítač s volbou směru', 0], ['detektor posloupnosti na sériovém vstupu', 0], ['posuvný registr se sériovým vstupem', 0], ['řízení semaforu s tlačítkem pro chodce', 0], ['řízení semaforu s pevným cyklem', 1]];
add('automaty', 1, 3, 'automaty-pojmy', () => { const k = R(3); if (k === 0) return { ...M('Které obvody jsou autonomní automaty? Hodiny se jako vstup nepočítají.', AKI.filter(x => x[1]).map(x => x[0]), AKI.filter(x => !x[1]).map(x => x[0]), 'Autonomní automat nemá vstup, příští stav závisí jen na současném.', { n: 5 }) };
  if (k === 1) return MT('Přiřaď pojem z teorie automatů k příkladu.', sample([['symbol', 'jedna kombinace hodnot vstupů'], ['abeceda', 'množina {0, 1}'], ['slovo', 'posloupnost 1011'], ['jazyk', 'všechny posloupnosti se sudým počtem jedniček']], 3), 'Ze symbolů abecedy se skládají slova, množina slov je jazyk.');
  return tfPool([['Rozpoznávací automat přijme slovo, když kdykoli během čtení projde koncovým stavem.', 0, 'Rozhoduje stav po posledním symbolu.'], ['Překladový automat má výstupní abecedu a výstupní funkci.', 1, 'Na posloupnost vstupů odpovídá posloupností výstupů.'], ['Konečný automat dokáže přijímat i nekonečný jazyk.', 1, 'Konečný je počet stavů. Slov, která končí na 101, je nekonečně mnoho a stačí na ně čtyři stavy.'], ['Abeceda může být nekonečná.', 0, 'Je to konečná neprázdná množina.'], ['Prvek q₀ v definici automatu je počáteční stav.', 1, 'Obvod se do něj dostane resetem.'], ['Slovo nad abecedou {0, 1} musí obsahovat obě číslice.', 0, 'Je to libovolná konečná posloupnost, třeba 000.']]) });

/* 10 – automaton in VHDL */
const AVP = [['p_next', 'next_state <= S1;', 'příští stav'], ['p_reg', 'state <= next_state;', 'registr'], ['p_out', "y <= '1';", 'výstup']];
const AVT = [['Bez řádku next_state <= state; může v procesu příštího stavu vzniknout latch.', 1, 'Vznikne, když některá větev do next_state nic nepřiřadí. Výchozí hodnota to vyřeší.'], ['Asynchronní reset automatu patří do procesu, který počítá příští stav.', 0, 'Patří do registru, ten je jediná paměť automatu.'], ['Když se výstup přiřadí ve větvi s rising_edge(clk), vznikne na něm klopný obvod.', 1, 'Výstup se tím proti samotnému stavu zpozdí o takt.'], ['Ve dvouprocesovém zápisu chybí registr.', 0, 'Chybí proces pro výstup, nahradí ho souběžný příkaz.'], ['Typ se jmény stavů předepisuje jejich binární kód.', 0, 'Kódování vybere syntéza, dokud ho neurčíš jinak.'], ['Jednoprocesový zápis nepotřebuje signál next_state.', 1, 'Příští stav se přiřadí rovnou do stavového signálu ve větvi s hranou.']];
add('automaty', 1, 4, 'automaty-vhdl', () => { const k = R(4), me = R(2); if (k === 0) return tfPool(AVT.map(([a, b, c]) => [a.replace(/next_state <= state;|rising_edge\(clk\)/, cd), b, c]));
  if (k === 1) return MT('Automat je popsaný třemi procesy. Přiřaď příkazu proces, do kterého patří.', AVP.map(p => [cd(p[1]), p[2]]), 'Registr na hraně převezme next_state. Zbylé dva procesy jsou kombinační.');
  const L = { next: 'state, x', reg: 'clk, clr', out: me ? 'state, x' : 'state' }, w = pick(['next', 'reg', 'out', 'out']), all = ['state, x', 'clk, clr', 'state', 'clk, state, x', 'x'];
  if (k === 2) return S(`${me ? 'Mealyho' : 'Mooreův'} automat má tři procesy, vstup ${cd('x')} a asynchronní reset ${cd('clr')}. Co musí být v citlivostním seznamu procesu, který ${{ next: 'počítá příští stav', reg: 'tvoří registr', out: 'počítá výstup' }[w]}?`, cd(L[w]), all.map(cd), w === 'reg' ? 'Registr reaguje na hranu a na asynchronní reset. Příští stav v seznamu být nemusí, čte se jen na hraně.' : `Kombinační proces musí mít v seznamu všechny signály, které čte.${w === 'out' ? (me ? ' Mealyho výstup čte i vstup.' : ' Mooreův výstup čte jen stav.') : ''}`);
  const A = aGen(0), s = R(3), [a, b] = A.nx[s], br = (p, q) => `WHEN S${s} =>\n    IF x = '1' THEN\n        next_state <= S${q};\n    ELSE\n        next_state <= S${p};\n    END IF;`, wr = [[b, a], [a, (b + 1) % 3], [(a + 1) % 3, b], [(a + 2) % 3, b], [a, (b + 2) % 3]].filter(([p, q]) => p !== a || q !== b).map(([p, q]) => cb(br(p, q)));
  return S(`Která větev příkazu CASE popisuje přechody ze stavu ${aS(s)}?`, cb(br(a, b)), wr, `Pro x = 1 vede šipka do ${aS(b)}, pro x = 0 do ${aS(a)}.`, { fig: aFig(A) }) });

/* ==================== 15. Úpravy automatů ==================== */
/* final groups of equivalent states and all intermediate partitions (the first subgroup keeps its label) */
const uPart = (nx, out) => { const nr = k => { const m = [...new Set(k)]; return k.map(q => m.indexOf(q)) }; let g = nr(out.map(o => o.join())); const H = [g]; for (;;) { const h = nr(g.map((q, s) => q + ':' + nx[s].map(t => g[t]))); if (new Set(h).size === new Set(g).size) return H; H.push(g = h) } };
const uL = s => 'ABCDEF'[s], uPairs = n => [...Array(n).keys()].flatMap(a => [...Array(n).keys()].filter(b => b > a).map(b => [a, b])), uP = ([a, b]) => `${uL(a)} a ${uL(b)}`;
const uTab = (nx, out, g) => `<table class="truth"><thead><tr><th>stav</th><th class="sep">x = 0</th><th>x = 1</th>${g ? '<th class="sep">skupina</th>' : ''}</tr></thead><tbody>${nx.map((r, s) => `<tr><td>${uL(s)}</td>${r.map((q, x) => `<td${x ? '' : ' class="sep"'}>${q === '–' ? q : uL(q)}/${out[s][x]}</td>`).join('')}${g ? `<td class="sep">${'abcdef'[g[s]]}</td>` : ''}</tr>`).join('')}</tbody></table>`;
const uRnd = n => ({ nx: [...Array(n)].map(() => [R(n), R(n)]), out: [...Array(n)].map(() => pick([[0, 0], [0, 1], [1, 0]])) });
const uGrp = g => [...new Set(g)].map(c => '{' + g.flatMap((q, s) => q === c ? [uL(s)] : []).join(', ') + '}').join(', ');

/* 1 – the only pair of equivalent states */
add('upravy', 0, 4, 'upravy-ekvivalence', () => { let A, H, g, same; do { const n = 4, B = uRnd(n), t = R(n), p = shuf([0, 1, 2, 3, 4]), nx = [...B.nx, B.nx[t]].map(r => r.map(q => q === t && R(2) ? n : q)), out = [...B.out, B.out[t]]; A = { nx: [], out: [] }; nx.forEach((r, s) => { A.nx[p[s]] = r.map(q => p[q]); A.out[p[s]] = out[s] }); H = uPart(A.nx, A.out); g = H.at(-1); same = uPairs(5).filter(([a, b]) => g[a] === g[b]) } while (same.length !== 1);
  const [a, b] = same[0], eq = A.nx[a].join() === A.nx[b].join(); return S('V tabulce je příští stav / výstup. Které dva stavy jsou ekvivalentní?', uP(same[0]), uPairs(5).filter(q => q !== same[0]).sort((p, q) => (H[0][q[0]] === H[0][q[1]]) - (H[0][p[0]] === H[0][p[1]])).slice(0, 5).map(uP), `Výsledné skupiny: ${uGrp(g)}. ${eq ? 'Řádky obou stavů jsou stejné, jde o prostou ekvivalenci.' : 'Řádky se neshodují úplně, ale na rozdílných místech vedou zase jen do dvojice ' + uP([a, b]) + '.'}`, { fig: uTab(A.nx, A.out) }) });

/* 2 – one step of the splitting */
add('upravy', 0, 4, 'upravy-k', () => { const one = R(2); let A, H, big, off; do { A = uRnd(5); H = uPart(A.nx, A.out); big = H[0].findIndex((q, s) => H[0].filter(z => z === q).length > 2); if (big < 0 || H.length < 2) continue; const m = [0, 1, 2, 3, 4].filter(s => H[0][s] === H[0][big]), cnt = s => m.filter(t => H[1][t] === H[1][s]).length; off = m.filter(s => cnt(s) === 1); if (one && !(off.length === 1 && new Set(H[1]).size === new Set(H[0]).size + 1)) off = null; else off ??= [] } while (big < 0 || H.length < 2 || !off || one && !off.length);
  const fig = { fig: uTab(A.nx, A.out, H[0]) }, why = `Ke každému příštímu stavu připiš jeho skupinu a porovnej řádky uvnitř skupin. Po kroku vyjde ${uGrp(H[1])}.`;
  return one ? SA('Stavy jsou rozdělené do skupin podle výstupů. Který stav se v příštím kroku oddělí od své skupiny?', uL(off[0]), [0, 1, 2, 3, 4].map(uL), why, { keep: true, ...fig }) : NU('Stavy jsou rozdělené do skupin podle výstupů. Kolik skupin bude po jednom dalším kroku dělení?', new Set(H[1]).size, 0.01, '', why, fig) });

/* 3 – pseudoequivalence and theory */
const uComp = (p, q) => p === '–' || q === '–' || p === q;
add('upravy', 0, 3, 'upravy-pseudo', () => { if (R(3) === 0) return tfPool([['Je-li P pseudoekvivalentní s Q a Q s R, jsou vždy pseudoekvivalentní i P a R.', 0, 'Pomlčka v Q se s každým z nich doplní jinak. P a R si mohou odporovat.'], ['Dva stavy s různým určeným výstupem pro stejný vstup mohou být ekvivalentní.', 0, 'Rozdílný výstup je rozliší hned.'], ['Pseudoekvivalence má smysl jen u neúplně určených automatů.', 1, 'Bez pomlček splývá s prostou ekvivalencí.'], ['Dva stavy s různými příštími stavy nemohou být ekvivalentní.', 0, 'Mohou, když jsou ty příští stavy samy ekvivalentní.'], ['Stavy, které zůstaly ve stejné skupině i po posledním dělení, jde sloučit.', 1, 'Žádná vstupní posloupnost je nerozliší.'], ['Sloučením ekvivalentních stavů se vždy ušetří klopný obvod.', 0, 'Při binárním kódu jen tehdy, když počet stavů klesne na nižší mocninu dvou nebo pod ni.']]);
  let nx, out, ok; do { nx = [0, 1, 2, 3].map(() => [0, 1].map(() => R(4) ? R(4) : '–')); out = nx.map(() => [0, 1].map(() => R(4) ? R(2) : '–')); let C = uPairs(4).filter(([a, b]) => [0, 1].every(x => uComp(out[a][x], out[b][x]))); const row = ([a, b]) => [0, 1].every(x => uComp(nx[a][x], nx[b][x]));
    for (let ch = true; ch;) { const D = C.filter(([a, b]) => [0, 1].every(x => { const p = nx[a][x], q = nx[b][x]; return uComp(p, q) || C.some(([c, d]) => c === Math.min(p, q) && d === Math.max(p, q)) })); ch = D.length < C.length; C = D } ok = C.length === 1 && row(C[0]) && [0, 1].some(x => nx[C[0][0]][x] !== nx[C[0][1]][x] || out[C[0][0]][x] !== out[C[0][1]][x]) ? C[0] : null } while (!ok);
  return S('Neúplně určený automat má v poli příští stav / výstup, pomlčka znamená neurčeno. Které dva stavy jsou pseudoekvivalentní?', uP(ok), uPairs(4).filter(q => q.join() !== ok.join()).map(uP), `Řádky ${uP(ok)} se shodují všude, kde jsou oba určené. Ostatní dvojice si v některém poli odporují.`, { fig: uTab(nx, out) }) });

/* 4 – Moore to Mealy: outputs on the arrows */
add('upravy', 0, 4, 'upravy-prevody', () => { let A, s; do { A = aGen(0); s = R(3) } while (A.nx[s].every(q => A.out[q] === A.out[s])); const [a, b] = A.nx[s], f = (p, q) => `0/${p} a 1/${q}`;
  return SA(`Mooreův automat z obrázku převedeš na Mealyho. Jaké popisky (vstup/výstup) dostanou šipky ze stavu ${aS(s)}?`, f(A.out[a], A.out[b]), [f(0, 0), f(0, 1), f(1, 0), f(1, 1)], `Šipka dostane výstup stavu, do kterého vede. Pro 0 je to ${aS(a)} s výstupem ${A.out[a]}, pro 1 ${aS(b)} s výstupem ${A.out[b]}. Výstup samotného ${aS(s)} se nepoužije.`, { keep: true, fig: aFig(A) }) });

/* 5 – Mealy to Moore: splitting of states */
add('upravy', 0, 4, 'upravy-prevody', () => { let A, I; do { A = aGen(1); I = [0, 1, 2].map(q => [...new Set(A.nx.flatMap((r, s) => r.flatMap((t, x) => t === q ? [A.out[s][x]] : [])))].sort()) } while (I.some(i => !i.length) || I.every(i => i.length === 1)); const n = I.flat().length, why = `Výstupy příchozích šipek: ${I.map((i, q) => `${aS(q)}: ${i.join(', ')}`).join('; ')}. Kam přichází 0 i 1, tam se stav rozštěpí na dva. `;
  if (R(2)) return NU('Mealyho automat z obrázku převedeš na Mooreův. Kolik stavů bude mít?', n, 0.01, '', why + `Celkem <b>${n}</b>.`, { fig: aFig(A) });
  const L = I.flatMap((i, q) => i.length > 1 ? [aS(q)] : []).join(', '); return S('Mealyho automat z obrázku převádíš na Mooreův. Které stavy se musí rozštěpit?', L, ['S₀', 'S₁', 'S₂', 'S₀, S₁', 'S₀, S₂', 'S₁, S₂', 'S₀, S₁, S₂'].filter(q => q !== L), why, { fig: aFig(A) }) });

/* 6 – number of flip-flops for a code */
add('upravy', 0, 3, 'upravy-kodovani', () => { const m = pick([5, 6, 7, 9, 10, 11, 12, 14]), y = 2 + R(3), k = pick(['bin', 'gray', 'hot', 'hot', 'two', 'two']), lg = Math.ceil(Math.log2(m)); let t = 2; while (t * (t - 1) / 2 < m) t++; const n = { bin: lg, gray: lg, hot: m, two: t }[k], nm = { bin: 'binárně', gray: 'Grayovým kódem', hot: 'kódem 1 z N', two: 'kódem 2 z N' }[k], why = { bin: `Rozhoduje 2<sup>n</sup> ≥ ${m}.`, gray: `Grayův kód je stejně dlouhý jako binární, 2<sup>n</sup> ≥ ${m}.`, hot: 'Každý stav má svůj klopný obvod.', two: `Dvojic z n bitů je n(n − 1)/2. Pro ${t - 1} je to ${(t - 1) * (t - 2) / 2}, pro ${t} už ${t * (t - 1) / 2}.` }[k];
  const txt = `Automat má ${plS(m)} a ${y} výstupní signály. Stavy zakóduješ ${nm} s nejmenším možným počtem bitů.`; return R(3) ? NU(`${txt} Kolik klopných obvodů potřebuje stavový registr?`, n, 0.01, '', `${why} Vychází <b>${n}</b>, výstupy se nepočítají.`) : NU(`${txt} Kolik kombinací registru zůstane nepracovních?`, 2 ** n - m, 0.01, '', `${why} Registr má ${plB(n)}, tedy ${2 ** n} kombinací. Nepracovních je ${2 ** n} − ${m} = <b>${2 ** n - m}</b>.`) });

/* 7 – properties of the codes */
const UKO = [['binární', ['"00 01 10 11"'], ['vystačí s nejmenším počtem klopných obvodů a stavy čísluje popořadě']], ['Grayův', ['"00 01 11 10"'], ['mezi sousedními stavy mění jediný bit']], ['1 z N', ['"0001 0010 0100 1000"', '"1000 0100 0010 0001"'], ['potřebuje klopný obvod na každý stav', 'pozná stav z jediného bitu']], ['2 z N', ['"0011 0101 0110 1001"', '"1100 1010 1001 0110"'], ['má v každém stavu právě dvě jedničky']]];
add('upravy', 0, 3, 'upravy-kodovani', () => { const k = R(4), why = '1 z N má jednu jedničku, 2 z N dvě, u Grayova kódu se sousedé liší v jednom bitu, binární jde popořadě.'; if (k === 0) { const u = pick(UKO); return SA(`Atribut ${cd('enum_encoding')} čtyř stavů má hodnotu ${cd(pick(u[1]))}. Jaký je to kód?`, u[0], UKO.map(x => x[0]), why) }
  if (k === 1) return MT('Přiřaď kódu stavů jeho vlastnost.', sample(UKO, 3).map(u => [u[0], pick(u[2])]), why);
  if (k === 2) { const u = pick([['Automat je v FPGA, má 12 stavů a záleží hlavně na rychlosti. Klopných obvodů je dost.', '1 z N'], ['Automat jen prochází dokola osmi stavy a jeho stav čte obvod s jinými hodinami.', 'Grayův'], ['Automat má jediný výstup a ten nesmí mít falešné impulsy ani zpoždění navíc.', 'podle výstupů'], ['Automat má 16 stavů a v obvodu zbývají jen čtyři volné klopné obvody. Přechody vedou libovolně.', 'binární']]); return SA(`${u[0]} Které kódování stavů je nejvhodnější?`, u[1], ['1 z N', 'Grayův', 'podle výstupů', 'binární'], '1 z N: krátká logika za cenu klopných obvodů. Grayův: jediná změna bitu mezi sousedy. Podle výstupů: výstup je přímo bit registru. Binární: nejméně bitů.') }
  return tfPool([['Změna kódování stavů změní chování automatu.', 0, 'Změní se jen budicí a výstupní logika, odpověď na vstupy je stejná.'], ['Grayův kód zaručí, že se v každém automatu mění při přechodu jediný bit.', 0, 'Jen při přechodech mezi sousedy. Tři stavy s přechody každý s každým tak zakódovat nejde.'], ['Kódování 1 z N má mnoho nepracovních stavů.', 1, 'Z 2<sup>N</sup> kombinací se jich používá jen N.'], ['Výčtový typ ve VHDL sám určuje, že stavy budou zakódované binárně.', 0, 'Kód vybere syntéza, dokud ho nepředepíše atribut.'], ['Při kódování podle výstupů může být výstup přímo bitem stavového registru.', 1, 'Odpadne výstupní logika i její hazardy.'], ['Tři bity stačí na zakódování čtyř stavů kódem 2 z N.', 0, 'Ze tří bitů jsou jen tři dvojice.']]) });

/* 8 – output register */
const UPI = [['Mooreův automat bez výstupního registru', 1, 0], ['Mooreův automat s registrem na výstupu', 2, 0], ['Mealyho automat bez výstupního registru', 0, 1], ['Mealyho automat s registrem na výstupu', 1, 1]];
add('upravy', 0, 4, 'upravy-pipeline', () => { if (R(3) === 0) return tfPool([['Výstup čte jen obvod se stejnými hodinami. Registr kvůli hazardům není potřeba.', 1, 'Čte se až na další hraně, kdy je logika ustálená.'], ['Registr na výstupu Mooreova automatu ho zpozdí o takt.', 1, 'Výstup se spočítá až z nového stavu a registr ho vezme na další hraně.'], ['Mealyho automat s výstupním registrem je o takt pomalejší než Mooreův bez registru.', 0, 'Oba ukážou odpověď po stejné hraně. Mealyho výstup je hotový už před ní.'], ['Mooreův výstup nemůže mít falešné impulsy, protože nezávisí na vstupu.', 0, 'Může. Při změně víc stavových bitů projde výstupní logika mezistavem.'], ['Registr na výstupu Mealyho automatu potlačí krátké zakolísání vstupu mezi hranami.', 1, 'Vzorkuje jen na hraně.'], ['S výstupním registrem na synchronizaci asynchronního vstupu nezáleží.', 0, 'Vstup vede i do stavového registru. Bez předstihu a přesahu hrozí metastabilita.']]);
  const e = 3 + R(20), [nm, d, me] = pick(UPI), o = [`ještě před hranou ${e}`, `po hraně ${e}`, `po hraně ${e + 1}`, `po hraně ${e + 2}`];
  return SA(`Detektor posloupnosti je ${nm}. Poslední hledaný symbol je na vstupu ustálený před hranou číslo ${e}. Kdy se poprvé objeví platná odpověď na výstupu?`, o[d], o, `${me ? 'Mealyho výstup reaguje na vstup hned.' : `Mooreův automat přejde do nového stavu na hraně ${e} a teprve pak změní výstup.`}${nm.includes(' s ') ? ` Registr hodnotu převezme na hraně ${me ? e : e + 1}.` : ''}`, { keep: true }) });

/* ---------- one wrong line among four: pool of [true version, false version, why] ---------- */
const wrongLine = (topic, req, pool) => add(topic, req, 3, topic, () => { const it = sample(pool, 4).map(p => typeof p === 'function' ? p() : p), k = R(4), L = ['A', 'B', 'C', 'D'];
  return SA(`Spolužák si zapsal čtyři tvrzení. Jedno je chybně. Které?<br>${it.map((p, i) => `<br><b>${L[i]}.</b> ${p[i === k ? 1 : 0]}`).join('')}`, L[k], L, `${it[k][2]} Správně: ${it[k][0]}`, { keep: true }) });
const b4 = n => bits(n & 15, 4).join('');
wrongLine('funkce', 1, [
  () => { const n = 2 + R(3); return [`Tabulka funkce ${n} proměnných má ${2 ** n} řádků.`, `Tabulka funkce ${n} proměnných má ${2 * n + (n === 2 ? 1 : 0)} řádků.`, 'Každá proměnná počet řádků zdvojnásobí.'] },
  [T('\\overline{a+b}=\\overline{a}\\cdot\\overline{b}'), T('\\overline{a+b}=\\overline{a}+\\overline{b}'), 'Při rozdělení negace se součet mění na součin.'],
  [T('a+a\\cdot b=a'), T('a+a\\cdot b=b'), 'Je to absorpce: když je a = 0, je nula i součin.'],
  [T('a+\\overline{a}\\cdot b=a+b'), T('a+\\overline{a}\\cdot b=a'), 'Pro a = 0, b = 1 vyjde vlevo 1.'],
  () => { const s = 1 + R(6), x = minterm(s, 3), y = maxterm(s, 3); return [`Minterm řádku ${s} je ${T(x)}.`, `Minterm řádku ${s} je ${T(minterm(7 - s, 3))}.`, 'V mintermu se neguje proměnná, která má v řádku hodnotu 0.'] },
  ['ÚKNF se sestavuje z řádků, kde je funkce 0.', 'ÚKNF se sestavuje z řádků, kde je funkce 1.', 'Každý maxterm je 0 v jediném řádku tabulky.'],
  ['Pro převod na samé NAND se začíná součtovým tvarem.', 'Pro převod na samé NAND se začíná součinovým tvarem.', 'Součinový tvar je výchozí pro NOR.']]);
wrongLine('minimalizace', 1, [
  () => { const k = 1 + R(3); return [`Smyčka o velikosti ${2 ** k} vyloučí proměnné v počtu ${k}.`, `Smyčka o velikosti ${2 ** k} vyloučí proměnné v počtu ${k + 1}.`, `${2 ** k} = 2<sup>${k}</sup>.`] },
  () => { const m = pick([0, 2, 8, 10]), o = { 0: [2, 8], 2: [0, 10], 8: [0, 10], 10: [2, 8] }[m]; return [`V mapě 4 × 4 sousedí pole ${m} s polem ${pick(o)}.`, `V mapě 4 × 4 sousedí pole ${m} s polem ${10 - m}.`, 'Sousedé se liší v jediném bitu, protilehlé rohy ve dvou.'] },
  ['Smyčky se smějí překrývat.', 'Smyčky se nesmějí překrývat.', 'Překrytí dovoluje idempotence a často smyčku zvětší.'],
  ['Neurčené pole se do smyčky bere, jen když ji zvětší.', 'Každé neurčené pole musí být v některé smyčce.', 'Pokrýt se musí jen zadané jedničky (u MKNF nuly).'],
  ['U smyčky z nul se neguje proměnná se stálou hodnotou 1.', 'U smyčky z nul se neguje proměnná se stálou hodnotou 0.', 'Součet musí být ve všech polích smyčky 0.'],
  ['Nesporný implikant pokrývá aspoň jednu jedničku, kterou nepokrývá žádný jiný přímý implikant.', 'Nesporný implikant je ten, který pokrývá nejvíc jedniček.', 'Nerozhoduje velikost, ale to, že ho nejde nahradit.'],
  ['V tabulce pokrytí metody Quine–McCluskey nejsou sloupce pro neurčené stavy.', 'V tabulce pokrytí metody Quine–McCluskey mají sloupec i neurčené stavy.', 'Neurčené stavy pomáhají jen při slučování, pokrývat se nemusí.']]);
wrongLine('bloky', 1, [
  () => { const k = 2 + R(3); return [`Multiplexor s ${2 ** k} datovými vstupy má adresové vstupy v počtu ${k}.`, `Multiplexor s ${2 ** k} datovými vstupy má adresové vstupy v počtu ${2 ** (k - 1) + (k === 2 ? 1 : 0)}.`, `${2 ** k} = 2<sup>${k}</sup>.`] },
  ['Z dekodéru je demultiplexor, když data přivedeš na povolovací vstup E.', 'Z dekodéru je demultiplexor, když data přivedeš na adresové vstupy.', 'Adresa vybírá výstup, data na něj pustí E.'],
  ['Funkci lze složit hradlem OR z výstupů dekodéru aktivních v jedničce.', 'Funkci lze složit hradlem OR z výstupů dekodéru aktivních v nule.', 'U výstupů aktivních v nule patří místo OR hradlo NAND.'],
  () => { const x = 1 + R(7), k = Math.floor(Math.log2(x)); return [`Prioritní kodér se vstupy x₃x₂x₁x₀ = ${b4(x)} dá číslo ${k}.`, `Prioritní kodér se vstupy x₃x₂x₁x₀ = ${b4(x)} dá číslo ${k + 1}.`, 'Vyhrává aktivní vstup s nejvyšším indexem.'] },
  () => { const a = 9 + R(6), b = a - 8; return [`Při porovnání ${b4(a)} a ${b4(b)} rozhodne nejvyšší bit.`, `Při porovnání ${b4(a)} a ${b4(b)} rozhodne nejnižší bit.`, 'Rozhoduje první rozdílný bit zleva.'] },
  ['Segment displeje se společnou anodou svítí při 0 na katodě.', 'Segment displeje se společnou anodou svítí při 1 na katodě.', 'Anoda je na napájení, proud teče jen při nízké úrovni na katodě.'],
  ['Analogový multiplexor přenáší signál oběma směry.', 'Číslicový multiplexor přenáší signál oběma směry.', 'Obousměrný je jen spínač v analogovém multiplexoru.']]);
wrongLine('aritmetika', 1, [
  () => { const v = 1 + R(7); return [`−${v} je ve čtyřech bitech ${b4(-v)}.`, `−${v} je ve čtyřech bitech ${b4(~v)}.`, 'Po negaci bitů se ještě přičítá 1.'] },
  () => { const n = 4 + R(5); return [`Rozsah dvojkového doplňku pro ${plB(n)} začíná číslem −${2 ** (n - 1)}.`, `Rozsah dvojkového doplňku pro ${plB(n)} začíná číslem −${2 ** (n - 1) - 1}.`, 'Záporných čísel je o jedno víc než kladných.'] },
  ['Při sčítání čísel s různými znaménky přetečení nenastane.', 'Při sčítání čísel s různými znaménky může nastat přetečení.', 'Výsledek leží mezi oběma čísly, do rozsahu se vejde.'],
  ['Přetečení je XOR posledních dvou přenosů.', 'Přetečení je totéž co přenos z nejvyššího řádu.', 'Přenos se týká čísel bez znaménka, přetečení čísel se znaménkem.'],
  ['Při odčítání znamená C<sub>n</sub> = 0 výpůjčku.', 'Při odčítání znamená C<sub>n</sub> = 1 výpůjčku.', 'Pro A ≥ B vyjde přenos 1.'],
  () => { const n = pick([4, 8, 16]); return [`Přenos v ${n}bitové sčítačce s postupným přenosem projde nejdelší cestou přes ${2 * n + 1} hradel.`, `Přenos v ${n}bitové sčítačce s postupným přenosem projde nejdelší cestou přes ${pl(n, 'hradlo', 'hradla', 'hradel')}.`, 'První stupeň mají 3 hradla, každý další 2.'] },
  ['V generátoru přenosů znamená P = 1, že bit přenos zdola pustí dál.', 'V generátoru přenosů znamená P = 1, že bit přenos sám vyrobí.', 'Přenos vyrábí G = A · B.']]);
wrongLine('sbernice', 1, [
  ['V hradle CMOS vede P-MOS při 0 na svém vstupu.', 'V hradle CMOS vede P-MOS při 1 na svém vstupu.', 'Při 1 vede N-MOS a táhne výstup k zemi.'],
  ['NAND v CMOS má tranzistory N-MOS v sérii.', 'NAND v CMOS má tranzistory N-MOS paralelně.', 'Výstup má být 0 jen při obou jedničkách, cesta k zemi je proto sériová.'],
  ['Výstupy s otevřeným kolektorem se spojit smějí.', 'Běžné výstupy CMOS se spojit smějí, když mají stejné napájení.', 'Při různých hodnotách by vznikla cesta z napájení na zem.'],
  ['Menší pull-up rezistor zrychlí náběžnou hranu.', 'Větší pull-up rezistor zrychlí náběžnou hranu.', 'Kapacita vodiče se přes větší rezistor nabíjí pomaleji.'],
  ['Stav Z znamená, že výstup je od vodiče odpojený.', 'Stav Z znamená napětí uprostřed mezi 0 a 1.', 'O napětí rozhodne jiný budič nebo pull-up.'],
  ['Na sběrnici I²C je dominantní úroveň 0.', 'Na sběrnici I²C je dominantní úroveň 1.', 'Nulu stáhne jediné zařízení, jedničku musí pustit všechna.'],
  ['START na I²C je sestupná hrana SDA při SCL = 1.', 'START na I²C je sestupná hrana SDA při SCL = 0.', 'Při SCL = 0 se SDA mění běžně kvůli datům.']]);
wrongLine('hazardy', 1, [
  ['Statický hazard vzniká při změně jediného vstupu.', 'Statický hazard vzniká při současné změně dvou vstupů.', 'Současná změna víc vstupů je souběhový hazard.'],
  ['Při dynamickém hazardu se výstup místo jednou změní aspoň třikrát.', 'Při dynamickém hazardu se výstup místo jednou změní dvakrát.', 'Po sudém počtu změn by výstup skončil na původní hodnotě.'],
  ['Přidaný konsensuální term nemění pravdivostní tabulku.', 'Přidaný konsensuální term změní jeden řádek pravdivostní tabulky.', 'Term pokrývá jen pole, kde už jednička je.'],
  ['Statický hazard v mapě hrozí mezi sousedními jedničkami, které nemají společnou smyčku.', 'Statický hazard v mapě hrozí tam, kde se dvě smyčky překrývají.', 'V překrytí drží výstup aspoň jedno hradlo.'],
  ['Setrvačné zpoždění pohltí impuls kratší než je samo.', 'Dopravní zpoždění pohltí impuls kratší než je samo.', 'Dopravní zpoždění průběh jen posune.'],
  ['Souběhový hazard odstraní registr na výstupu.', 'Souběhový hazard odstraní konsensuální term.', 'Mezistav je skutečný řádek tabulky, term by změnil funkci.'],
  ['Glitch na datovém vstupu registru nevadí, když se do hrany ustálí.', 'Glitch na asynchronním resetu nevadí, když se do hrany ustálí.', 'Asynchronní reset působí hned, na hranu nečeká.']]);
wrongLine('pld', 0, [
  ['PAL má programovatelné pole AND a pevné pole OR.', 'PAL má pevné pole AND a programovatelné pole OR.', 'Pevné AND a programovatelné OR má PROM.'],
  ['V PLA mohou dva výstupy sdílet jeden term.', 'V PAL mohou dva výstupy sdílet jeden term.', 'PAL má pole OR pevné, každý výstup má vlastní termy.'],
  () => { const k = 3 + R(4); return [`LUT s ${k} vstupy uchovává ${2 ** k} bitů.`, `LUT s ${k} vstupy uchovává ${2 * k + (k === 3 ? 1 : 0)} bitů.`, 'Pro každou kombinaci vstupů jeden bit.'] },
  ['Zpoždění LUT nezávisí na tom, jak složitou funkci počítá.', 'Zpoždění LUT roste s počtem jedniček v její tabulce.', 'Je to vždy jediné čtení z paměti.'],
  ['FPGA s konfigurací v SRAM se musí po zapnutí znovu nakonfigurovat.', 'CPLD se musí po zapnutí znovu nakonfigurovat.', 'CPLD má konfiguraci v paměti, která zůstává i bez napájení.'],
  ['Časová simulace zná skutečná zpoždění čipu.', 'Funkční simulace zná skutečná zpoždění čipu.', 'Zpoždění jsou známá až po implementaci.'],
  ['Přiřazení portu k vývodu pouzdra patří do souboru .xdc.', 'Přiřazení portu k vývodu pouzdra patří do entity.', 'Entita určuje jen jméno, směr a typ portu.']]);
wrongLine('vhdl', 0, [
  () => { const n = 4 + R(5); return [`Vektor ${cd(`(${n - 1} DOWNTO 0)`)} má ${plB(n)}.`, `Vektor ${cd(`(${n - 1} DOWNTO 0)`)} má ${plB(n - 1)}.`, 'Počítá se i index 0.'] },
  [`${cd('a AND b OR c')} bez závorek překladač odmítne.`, `${cd('a AND b OR c')} se vyhodnotí jako ${cd('(a AND b) OR c')}.`, 'AND a OR mají ve VHDL stejnou prioritu.'],
  [`${cd("'Z'")} je vysoká impedance.`, `${cd("'X'")} je vysoká impedance.`, "'X' je neznámá hodnota, třeba při konfliktu."],
  [`Signály ${cd('Clk')} a ${cd('CLK')} jsou totéž.`, `Signály ${cd('Clk')} a ${cd('CLK')} jsou dva různé.`, 'Velikost písmen se v základních jménech nerozlišuje.'],
  [`Mezi ${cd('integer')} a ${cd('std_logic_vector')} vede převod přes ${cd('unsigned')} nebo ${cd('signed')}.`, `Mezi ${cd('integer')} a ${cd('std_logic_vector')} převádí přímo ${cd('to_integer')}.`, 'Vektor bitů nemá číselný význam, musí ho dodat unsigned nebo signed.'],
  [`Součet dvou ${cd('unsigned')} po 4 bitech má 4 bity.`, `Součet dvou ${cd('unsigned')} po 4 bitech má 5 bitů.`, 'Přenos se ztratí, operandy je potřeba předem rozšířit.'],
  [`Operátor ${cd('&')} spojuje vektory.`, `Operátor ${cd('&')} je logický součin.`, 'Logický součin je AND.']]);
wrongLine('popis', 0, [
  ['Na pořadí souběžných příkazů nezáleží.', 'Souběžné příkazy se provádějí shora dolů.', 'Každý z nich je kus obvodu, který pracuje pořád.'],
  ['WHEN–ELSE vybírá podle první splněné podmínky.', 'WITH–SELECT vybírá podle první splněné podmínky.', 'WITH–SELECT je tabulka podle jednoho výrazu, bez priority.'],
  ['V PORT MAP je vlevo od šipky port součástky.', 'V PORT MAP je vlevo od šipky signál obvodu.', 'Vpravo je to, na co se port připojí.'],
  ['Meze cyklu FOR–GENERATE musí být známé při syntéze.', 'Meze cyklu FOR–GENERATE může určit signál.', 'Cyklus se rozbalí na hradla dřív, než obvod vůbec pracuje.'],
  ['Testbench nemá žádné porty.', 'Testbench má stejné porty jako testovaný obvod.', 'Signály si vytváří sám uvnitř.'],
  () => { const n = 4 + R(5); return [`${cd(`FOR i IN 1 TO ${n} GENERATE`)} vytvoří ${n} kopií.`, `${cd(`FOR i IN 0 TO ${n} GENERATE`)} vytvoří ${n} kopií.`, `Od nuly je kopií o jednu víc.`].map((s, i) => i < 2 && n < 5 ? s.replace('kopií', 'kopie') : s) },
  [`Přiřazení ${cd("y <= a WHEN en = '1';")} bez ELSE vytvoří paměť.`, `Přiřazení ${cd("y <= a WHEN en = '1';")} bez ELSE dá při en = 0 nulu.`, 'Co se nepřiřadí, to si obvod pamatuje.']]);
wrongLine('klopne', 1, [
  ['Latch D je při aktivním povolení průhledný.', 'Registr D je při hodinách v jedničce průhledný.', 'Registr čte vstup jen na hraně.'],
  ['JK s oběma vstupy v 1 se na hraně překlopí.', 'JK s oběma vstupy v 1 je v zakázaném stavu.', 'Zakázanou kombinaci má jen RS.'],
  ['Předstih je doba před hranou, po kterou už musí být D stálé.', 'Přesah je doba před hranou, po kterou už musí být D stálé.', 'Přesah je až po hraně.'],
  ['Nesplněný přesah zpomalení hodin neopraví.', 'Nesplněný předstih zpomalení hodin neopraví.', 'Předstih na periodě závisí, přesah ne.'],
  ['Trojúhelník u hodin ve značce znamená řízení hranou.', 'Kroužek u hodin ve značce sám o sobě znamená řízení hranou.', 'Kroužek jen obrací aktivní úroveň nebo hranu.'],
  () => { const q = R(2), n = R(2); return [`Pro přechod ${q} → ${n} musí být T = ${q ^ n}.`, `Pro přechod ${q} → ${n} musí být T = ${1 - (q ^ n)}.`, 'T je 1, jen když se stav mění.'] },
  ['Dvojitý vzorkovač pravděpodobnost metastability na výstupu jen zmenší.', 'Dvojitý vzorkovač metastabilitu na výstupu vyloučí.', 'Doba ustálení nemá pevnou horní mez.']]);
wrongLine('procesy', 1, [
  ['Signál se po přiřazení změní, až když se proces zastaví.', 'Proměnná se po přiřazení změní, až když se proces zastaví.', 'Proměnná se mění okamžitě.'],
  ['Když proces do signálu přiřadí dvakrát, platí poslední přiřazení.', 'Když proces do signálu přiřadí dvakrát, vznikne konflikt.', 'Konflikt udělají až dva různé procesy.'],
  ['V citlivostním seznamu registru se synchronním resetem stačí hodiny.', 'V citlivostním seznamu registru s asynchronním resetem stačí hodiny.', 'Asynchronní reset musí proces spustit i bez hrany.'],
  ['Kombinační proces musí každému výstupu přiřadit hodnotu při každém průchodu.', 'Registr musí mít u podmínky s hranou větev ELSE.', 'U registru je pamatování záměr, větev ELSE tam nepatří.'],
  ['Cyklus s osmi průchody vytvoří osm kopií logiky.', 'Cyklus s osmi průchody trvá osm taktů.', 'Cyklus se rozbalí v prostoru, ne v čase.'],
  ['Funkce vrací jedinou hodnotu a nesmí obsahovat WAIT.', 'Procedura vrací jedinou hodnotu příkazem RETURN.', 'Procedura předává výsledky přes parametry OUT a INOUT.'],
  () => { const n = 2 + R(4); return [`Na hraně se přiřazuje do jednobitových signálů, je jich ${n}. Vznikne stejný počet klopných obvodů: ${n}.`, `Na hraně se přiřazuje do jednobitových signálů, je jich ${n}. Klopný obvod vznikne jen pro poslední z nich.`, 'Každý signál přiřazený na hraně je klopný obvod.'] }]);
wrongLine('registry', 1, [
  () => { const n = 3 + R(4); return [`Johnsonův čítač délky ${n} má ${2 * n} pracovních stavů.`, `Kruhový registr délky ${n} s jedinou jedničkou má ${2 * n} pracovních stavů.`, 'Kruhový registr má tolik stavů, kolik má bitů.'] },
  () => { const n = 3 + R(4); return [`LFSR délky ${n} má nejvýš ${2 ** n - 1} stavů v cyklu.`, `LFSR délky ${n} má nejvýš ${2 ** n} stavů v cyklu.`, 'Samé nuly do cyklu nepatří.'] },
  ['Johnsonův čítač může začít ze samých nul.', 'Kruhový registr s jedinou jedničkou může začít ze samých nul.', 'Ze samých nul by obíhaly jen nuly.'],
  ['Nejvyšší kmitočet posuvného registru nezávisí na jeho délce.', 'Nejvyšší kmitočet posuvného registru klesá s jeho délkou.', 'Za takt jde každý bit jen k sousedovi.'],
  ['Posun o jedno místo k vyšším bitům násobí dvěma.', 'Posun o jedno místo k vyšším bitům dělí dvěma.', 'Každý bit dostane dvojnásobnou váhu.'],
  ['LFSR typu Galois má hradla XOR mezi klopnými obvody.', 'LFSR typu Fibonacci má hradla XOR mezi klopnými obvody.', 'Fibonacci je má ve zpětné vazbě.'],
  ['V Johnsonově čítači se při každém kroku mění jediný bit.', 'V kruhovém registru s jedinou jedničkou se při každém kroku mění jediný bit.', 'Jednička z jednoho místa zmizí a na jiném se objeví, mění se dva bity.']]);
wrongLine('citace', 1, [
  () => { const m = pick([5, 6, 7, 9, 10, 12, 20, 60]), n = Math.ceil(Math.log2(m)); return [`Čítač modulo ${m} potřebuje klopné obvody v počtu aspoň ${n}.`, `Čítač modulo ${m} potřebuje klopné obvody v počtu aspoň ${n - 1}.`, `2<sup>${n - 1}</sup> = ${2 ** (n - 1)} nestačí.`] },
  ['V asynchronním čítači se bity mění postupně.', 'V synchronním čítači se bity mění postupně od nejnižšího.', 'Synchronní čítač má společné hodiny, bity se mění téměř naráz.'],
  ['TC závisí jen na stavu čítače.', 'CEO závisí jen na stavu čítače.', 'CEO = TC · CE.'],
  ['V kaskádě mají oba čítače stejné hodiny.', 'V kaskádě je hodinami druhého čítače CEO prvního.', 'CEO se připojuje na povolení CE.'],
  () => { const m = pick([10, 16, 50]); return [`Pro dělení ${m} čítá čítač od 0 do ${m - 1}.`, `Pro dělení ${m} čítá čítač od 0 do ${m}.`, 'Nula je také stav.'] },
  ['Cyklus se zkracuje synchronně, nulou na vstupech D.', 'Cyklus se nejspolehlivěji zkracuje asynchronním resetem z dekódovaného stavu.', 'Stav by se na chvíli objevil a délka nulovacího impulsu by závisela na zpožděních.'],
  ['Grayův čítač mění v každém kroku jediný bit.', 'Synchronní binární čítač mění v každém kroku jediný bit.', 'Třeba při 011 → 100 se mění všechny tři.']]);
wrongLine('automaty', 1, [
  ['Výstup Mooreova automatu závisí jen na stavu.', 'Výstup Mealyho automatu závisí jen na stavu.', 'Mealy k výstupu používá i vstup.'],
  ['Z každého stavu vede pro každý vstupní symbol právě jeden přechod.', 'Do každého stavu vede pro každý vstupní symbol právě jeden přechod.', 'Příchozích šipek může být libovolný počet.'],
  ['U obvodů D je budicí funkce totožná se zakódovanou přechodovou.', 'U obvodů T je budicí funkce totožná se zakódovanou přechodovou.', 'T říká, jestli se bit má změnit, ne jakou má mít hodnotu.'],
  () => { const m = pick([5, 6, 7, 9, 12]), n = Math.ceil(Math.log2(m)); return [`Automat s počtem stavů ${m} potřebuje při binárním kódu ${n} klopné obvody.`, `Automat s počtem stavů ${m} potřebuje při binárním kódu ${m} klopných obvodů.`, 'Tolik jich potřebuje kód 1 z N.'] },
  ['Autonomní automat nemá vstupy, hodiny se nepočítají.', 'Autonomní automat nemá hodiny.', 'Bez hodin by to byl asynchronní automat.'],
  [`V citlivostním seznamu procesu pro příští stav je stav i vstup.`, 'V citlivostním seznamu procesu pro příští stav jsou jen hodiny.', 'Je to kombinační logika, hodiny patří do registru.'],
  ['Se dvěma vstupními vodiči má abeceda čtyři symboly.', 'Se dvěma vstupními vodiči má abeceda dva symboly.', 'Symbol je kombinace hodnot všech vstupů.']]);
wrongLine('upravy', 0, [
  ['Stavy s různým výstupem ekvivalentní nejsou.', 'Stavy se stejnými příštími stavy jsou ekvivalentní vždy.', 'Musí se shodovat i výstupy.'],
  ['Při převodu Moore → Mealy dostane šipka výstup stavu, do kterého vede.', 'Při převodu Moore → Mealy dostane šipka výstup stavu, ze kterého vychází.', 'Mealyho odpověď odpovídá stavu, do kterého se automat dostane.'],
  ['Stav Mealyho automatu se štěpí, když do něj vedou šipky s různými výstupy.', 'Stav Mealyho automatu se štěpí, když z něj vedou šipky s různými výstupy.', 'Moorův výstup patří stavu, rozhodují proto příchozí šipky.'],
  () => { const n = 4 + R(9); return [`Pro ${plS(n)} (kód 1 z N) je počet klopných obvodů ${n}.`, `Pro ${plS(n)} (kód 1 z N) je počet klopných obvodů ${Math.ceil(Math.log2(n))}.`, 'Tolik stačí binárnímu kódu.'] },
  ['Kódování stavů nemění chování automatu.', 'Kódování stavů mění počet stavů automatu.', 'Mění se jen kódy a s nimi logika.'],
  ['Registr na výstupu zpozdí odpověď o takt.', 'Registr na výstupu zmenší počet stavů automatu.', 'Registr jen odstraní falešné impulsy a posune výstup na hranu.'],
  ['Pseudoekvivalence se mezi stavy nepřenáší.', 'Když je P pseudoekvivalentní s Q a Q s R, je vždy i P s R.', 'Pomlčka se s každým stavem doplní jinak.']]);

/* ==================== additions to earlier chapters ==================== */
/* ---------- contacts: two branches of two contacts; a contact is [variable, negated] ---------- */
const kLit = ([x, n]) => N(x, n), kOn = ([x, n], v) => v[x] !== n;
const kFig = B => { const con = ([x, n], cx, y) => `<use href="#sch-${n ? 'nc' : 'no'}" x="${cx}" y="${y}"/><text class="sch-tag" x="${cx + 16}" y="${y + 25}">${x}</text>`;
  return `<svg class="sch" viewBox="0 0 220 230" width="220" role="img" aria-label="Kontaktní schéma se žárovkou"><path class="sch-w" d="M100,8V22M55,42V22H145V42M55,82V112M145,82V112M55,152V172H145V152M100,172V182"/><circle class="sch-n" cx="100" cy="22" r="3"/><circle class="sch-n" cx="100" cy="172" r="3"/>${B.map((b, i) => con(b[0], 55 + 90 * i, 42) + con(b[1], 55 + 90 * i, 112)).join('')}<use href="#sch-lamp" x="100" y="182"/></svg>` };
const kTex = B => T(B.map(b => b.map(kLit).join('\\,')).join('+')), KNOTE = 'Písmeno u kontaktu je jméno ovládače. Schéma je v klidové poloze, nakreslený sepnutý kontakt je rozpínací.';
/* the upper contacts belong to one changeover switch; the lower ones differ, otherwise some wrong options would be equivalent */
const kRnd = () => { const [a, b, c] = shuf(['a', 'b', 'c']), n = !R(2); return [[[a, n], [b, !R(2)]], [[a, !n], [c, !R(2)]]] };
add('funkce', 1, 3, 'funkce-kontakty', () => { const B = kRnd(), flip = (i, j) => B.map((b, k) => b.map((c, l) => k === i && l === j ? [c[0], !c[1]] : c)), dual = T(B.map(b => '(' + b.map(kLit).join('+') + ')').join('\\,'));
  return S('Kdy svítí žárovka v tomto schématu? ' + KNOTE, kTex(B), [dual, kTex(flip(0, 1)), kTex(flip(1, 1)), kTex(B.map(b => b.map(([x, n]) => [x, !n]))), kTex(B.map((b, i) => [B[1 - i][0], b[1]]))].filter(t => t !== kTex(B)), `Kontakty za sebou tvoří součin, dvě větve vedle sebe součet. Rozpínací kontakt je negovaná proměnná. Levá větev: ${T(B[0].map(kLit).join('\\,'))}, pravá: ${T(B[1].map(kLit).join('\\,'))}.`, { fig: kFig(B) }) });
add('funkce', 1, 3, 'funkce-kontakty', () => { const x = R(2), B = shuf([[['a', true], ['b', !!x]], [['a', false], ['b', !x]]]), all = [0, 1, 2, 3].map(s => ({ s, on: B.some(b => b.every(c => kOn(c, { a: !!(s & 2), b: !!(s & 1) }))) })), t = o => `a = ${o.s >> 1}, b = ${o.s & 1}`;
  return M('Světlo ovládají dva přepínače a, b. Při kterých polohách svítí? ' + KNOTE, all.filter(o => o.on).map(t), all.filter(o => !o.on).map(t), `Každá cesta je součin svých kontaktů: ${kTex(B)}. To je ${x ? 'XNOR, svítí při stejných polohách' : 'XOR, svítí při různých polohách'}. Přepnutí kteréhokoli vypínače světlo změní.`, { fig: kFig(B) }) });
add('funkce', 1, 2, 'funkce-kontakty', () => tfPool([['Přepínací kontakt může v jedné poloze propojit obě své větve.', 0, 'Vede vždy jen jedna: v klidu rozpínací, po stisku spínací.'], ['Cesta, ve které je za sebou spínací a rozpínací kontakt téhož ovládače, nikdy nevede.', 1, 'Je to součin proměnné a její negace, tedy 0.'], ['Dvě paralelní větve, jedna se spínacím a druhá s rozpínacím kontaktem téhož ovládače, vedou vždy.', 1, 'Je to součet proměnné a její negace, tedy 1.'], ['Kontakty se ve schématu kreslí v poloze, kdy obvod svítí.', 0, 'Kreslí se v klidové poloze.'], ['U schodišťového zapojení záleží na tom, který vypínač se přepne jako první.', 0, 'Funkce je XOR nebo XNOR a ta se změní při změně kteréhokoli vstupu.']]));

/* ---------- barrel shifter ---------- */
const sra = (d, s) => (d << 24 >> 24 >> s) & 255;
add('bloky', 1, 4, 'bloky-posouvac', () => { let d, s, w; do { d = R(256); s = 1 + R(7); w = [d >> s, sra(d, s - 1), d << s & 255, (d >> s | d << 8 - s) & 255, sra(d, s ^ 1)].filter(x => x !== sra(d, s)) } while (new Set(w).size < 3 || d >> 7 === 0 && R(3));
  const st = [0, 1, 2].filter(j => s >> j & 1); let x = d; const steps = st.map(j => (x = sra(x, 1 << j), `o ${1 << j}: ${rB(x, 8)}`));
  return S(`Posouvač ze tří stupňů posouvá osmibitové číslo doprava a doplňuje znaménko. Na vstupu je ${rB(d, 8)}, řízení s₂s₁s₀ = ${rB(s, 3)}. Co je na výstupu?`, rB(sra(d, s), 8), w.map(v => rB(v, 8)), `Posun je o ${pl(s, 'místo', 'místa', 'míst')}, zleva se doplňuje bit 7, tedy ${d >> 7}. Aktivní stupně: ${steps.join(', ')}.`) });
add('bloky', 1, 3, 'bloky-posouvac', () => { const j = R(3), k = 1 << j, b = R(8), z = b + k > 7, ok = Math.min(7, b + k); return S(`Osmibitový posouvač doprava s doplněním znaménka. Stupeň posouvá o ${pl(k, 'místo', 'místa', 'míst')}. Který bit předchozího stupně vede na vstup 1 multiplexoru pro výstupní bit ${b}?`, `bit ${ok}`, [b - k, b, b + 1, b + 2, b + 4, 7 - b, 7].filter(v => v >= 0 && v < 8 && v !== ok).map(v => `bit ${v}`), z ? `Bit ${b} + ${k} neexistuje, na uvolněné místo patří znaménko, tedy bit 7.` : `Při posunu doprava dostane každý bit hodnotu bitu o ${k} vyššího: ${b} + ${k} = ${ok}.`) });
add('bloky', 1, 3, 'bloky-posouvac', () => { if (R(2)) return tfPool([['Posun o pevný počet míst potřebuje pro každý bit jedno hradlo.', 0, 'Stačí jinak zapojené vodiče.'], ['U posouvače z multiplexorů nezáleží na pořadí stupňů.', 1, 'Posuny se sčítají, výsledek je stejný v jakémkoli pořadí.'], ['Aritmetický posun doprava doplňuje vždy jedničky.', 0, 'Doplňuje znaménko, u nezáporného čísla tedy nuly.'], ['Posun záporného čísla doprava s doplněním znaménka zaokrouhluje dolů.', 1, 'Například −5 posunuté o 1 místo dá −3.'], ['Logický a aritmetický posun doprava dají u nezáporného čísla stejný výsledek.', 1, 'Znaménko je 0, takže oba doplňují nuly.']]);
  const k = pick([3, 4, 5]), n = 1 << k; return NU(`Posouvač má posunout ${n}bitové slovo o 0 až ${n - 1} míst. Skládá se ze stupňů s multiplexory 2 : 1. Kolik těchto multiplexorů potřebuje?`, n * k, 0.01, '', `Stupně posouvají o 1, 2, 4… míst, je jich ${k}, protože 2<sup>${k}</sup> = ${n}. Každý má multiplexor pro každý bit: ${k} · ${n} = <b>${n * k}</b>.`) });

/* ---------- edge detection and length of a press ---------- */
add('klopne', 1, 3, 'klopne-hrany', () => { const T0 = pick([8, 10, 20]); let a, b; do { a = T0 + 1 + R(2 * T0); b = a + T0 + R(4 * T0) } while (a % T0 === 0 || b % T0 === 0 || Math.floor(b / T0) - Math.floor(a / T0) === Math.round((b - a) / T0) && R(3)); const n = Math.floor(b / T0) - Math.floor(a / T0), f = (Math.floor(a / T0) + 1) * T0;
  return NU(`Náběžné hrany hodin přicházejí v časech ${T0}, ${2 * T0}, ${3 * T0} ns a tak dál. Tlačítko je stisknuté od ${a} do ${b} ns, jde přes dvojitý vzorkovač a čítač počítá takty, ve kterých je Q₂ = 1. Kolik naměří?`, n, 0.01, '', `Rozhoduje počet hran, při kterých je tlačítko stisknuté. První je v ${f} ns, poslední v ${f + (n - 1) * T0} ns, celkem <b>${n}</b>. Stisk trval ${b - a} ns, tedy ${Studovna.drill.fmt((b - a) / T0, 2)} periody. Vzorkovač posune začátek i konec stejně.`) });
add('klopne', 1, 3, 'klopne-hrany', () => { const D = [['náběžnou hranu', 'Q_2\\cdot\\overline{Q_3}', (p, q) => p && !q], ['sestupnou hranu', '\\overline{Q_2}\\cdot Q_3', (p, q) => !p && q], ['obě hrany', 'Q_2\\oplus Q_3', (p, q) => p !== q]], d = pick(D), a = 1 + R(2), l = 2 + R(3), q2 = [...Array(9).keys()].map(i => +(i >= a && i < a + l)), q3 = [0, ...q2.slice(0, 8)];
  return SA('Q₂ a Q₃ jsou výstupy druhého a třetího klopného obvodu za sebou. Která funkce dává signál y?', T(d[1]), [...D.map(x => T(x[1])), T('Q_2\\cdot Q_3')], `Signál y je 1 v taktech, které označují ${d[0]}. Q₃ je Q₂ zpožděný o takt, takže impuls trvá jeden takt.`, { fig: waveFig([{ name: 'Q₂', d: q2.join(''), c: 2 }, { name: 'Q₃', d: q3.join(''), c: 3 }, { name: 'y', d: q2.map((p, i) => +!!d[2](p, q3[i])).join(''), c: 4 }], { cell: 34 }) }) });

/* ---------- Fibonacci → Galois ---------- */
/* mask = taps read backwards; start: each output bit corrected by the bits shifted out earlier */
const gMask = (t, n) => parseInt(rB(t, n).split('').reverse().join(''), 2), gStart = (s, m, n) => { let g = 0; for (let i = 0; i < n; i++) { let b = s >> n - 1 - i & 1; for (let j = 1; j <= i; j++) b ^= m >> n - j & s >> n - 1 - (i - j) & 1; g |= b << n - 1 - i } return g };
add('registry', 1, 3, 'registry-galois', () => { let n, t, m; do { n = pick([4, 5, 6]); t = 1 << n - 1 | 1 + R((1 << n - 1) - 1); m = gMask(t, n) } while (m === t);
  return S(`${n}bitový LFSR podle Fibonacciho posouvá k vyšším bitům a výstup je ${T('q_' + (n - 1))}. Zpětná vazba je ${T('d=' + bits(t, n).flatMap((b, i) => b ? ['q_' + (n - 1 - i)] : []).join('\\oplus '))}. Jakou masku má Galoisův registr se stejnou výstupní posloupností?`, cd(rB(m, n)), rBad(m, n, [t, rMask(n) ^ t, m ^ 1 << n - 1]), `Odbočky zapsané od ${T('q_' + (n - 1))} po ${T('q_0')} jsou ${rB(t, n)}. Galois čísluje bity z opačného konce, maska je proto ${rB(m, n)}.`) });
add('registry', 1, 3, 'registry-galois', () => { for (;;) { const n = pick([4, 5]), t = pick(RMAX[n]), s = 1 + R(rMask(n)), m = gMask(t, n), g = gStart(s, m, n); if (g === s) continue;
  return S(`${n}bitový LFSR podle Fibonacciho posouvá k vyšším bitům, výstup je ${T('q_' + (n - 1))} a zpětná vazba ${T('d=' + bits(t, n).flatMap((b, i) => b ? ['q_' + (n - 1 - i)] : []).join('\\oplus '))}. Začíná ze stavu ${cd(rB(s, n))}. Z jakého stavu musí začít Galoisův registr s maskou ${cd(rB(m, n))}, aby měl stejný výstup?`, cd(rB(g, n)), rBad(g, n, [s, gMask(s, n), gStart(s, t, n), g ^ 1]).slice(0, 4), `Fibonacciho registr vysune nejdřív svůj stav, tedy ${rB(s, n)}. Galois musí dát totéž, ale k jeho bitům se cestou přičtou vysunuté bity podle masky. Po opravě vyjde ${cd(rB(g, n))}.`) } });

/* ---------- reversible counter ---------- */
const DIRQ = u => u ? 'nahoru' : 'dolů';
add('citace', 1, 4, 'citace-vratny', () => { const m = pick([5, 6, 7, 10, 12]), u = R(2), q = R(3) ? pick([0, m - 1]) : 1 + R(m - 2), nx = (d, x) => (x + (d ? 1 : m - 1)) % m, o = (x, t) => `příště ${x}, TC = ${t}`, tc = (d, x) => +(x === (d ? m - 1 : 0));
  return SA(`Vratný čítač modulo ${m} počítá při dir = 1 nahoru a při dir = 0 dolů. Právě má stav ${q} a dir = ${u}. Jaký bude příští stav a jaké je teď TC?`, o(nx(u, q), tc(u, q)), [0, 1].flatMap(d => [0, 1].map(t => o(nx(d, q), t))), `Počítá ${DIRQ(u)}, po stavu ${q} přijde ${nx(u, q)}. TC je v tomto směru 1 jen při stavu ${u ? m - 1 : 0}.`) });
add('citace', 1, 4, 'citace-vratny', () => { for (;;) { const m = pick([5, 6, 7]), w = pick(['D0', 'D1', 'D2', 'TC']), st = [...Array(m).keys()], nx = (u, q) => (q + (u ? 1 : m - 1)) % m, dc = [0, 1].flatMap(u => [...Array(8 - m).keys()].map(i => 8 * u + m + i));
  const f = (n, u, q) => n === 'TC' ? +(q === (u ? m - 1 : 0)) : nx(u, q) >> n[1] & 1, on = n => [0, 1].flatMap(u => st.filter(q => f(n, u, q)).map(q => 8 * u + q)), cov = O => coversOf(O, primesOf(O, dc, 4), 4)[0], tx = s => T(formTex(s, 4, 0).replace(/x_3/g, 'dir').replace(/x_/g, 'q_'));
  const O = on(w), sol = cov(O), same = s => [0, 1].every(u => st.every(q => +s.some(c => has(c, 8 * u + q)) === f(w, u, q))), sw = s => s.map(c => c.d & 8 ? c : { d: c.d, v: c.v ^ 8 }), wr = [sw(sol), ...['D0', 'D1', 'D2', 'TC'].map(n => cov(on(n))), ...sol.map((c, i) => sol.filter((_, j) => j !== i)), ...sol.map((c, i) => sol.map((x, j) => j === i ? { d: c.d, v: c.v ^ (c.d & 1 ? c.d & 2 ? 4 : 2 : 1) } : x))].filter(s => s.length && !same(s)).map(tx), W = [...new Set(wr)]; if (sol.length > 4 || W.length < 3) continue;
  return S(`Synchronní vratný čítač z klopných obvodů D počítá modulo ${m}, při dir = 1 nahoru, při dir = 0 dolů. Která funkce popisuje ${w === 'TC' ? 'signál TC' : 'vstup ' + T('D_' + w[1])}? Nepracovní stavy jsou neurčené.`, tx(sol), W, `Hodnota je 1 ve stavech: nahoru ${st.filter(q => f(w, 1, q)).join(', ') || 'žádný'}, dolů ${st.filter(q => f(w, 0, q)).join(', ') || 'žádný'}. Z mapy pro čtyři proměnné vyjde ${tx(sol)}.`) } });
add('citace', 1, 2, 'citace-vratny', () => tfPool([['Vratný čítač potřebuje jeden klopný obvod navíc, který si pamatuje směr.', 0, 'Směr je vstup, čítač ho jen použije při výpočtu příštího stavu.'], ['TC vratného čítače se může změnit i mezi hranami hodin.', 1, 'Závisí na vstupu směru, stačí ho změnit.'], ['Vratný čítač v kaskádě může mít TC, které hlásí jen nejvyšší stav.', 0, 'Při počítání dolů přetéká ze stavu 0, tam musí být TC také 1.'], ['U vratného čítače modulo 8 je D₀ stejné pro oba směry.', 1, 'Nejnižší bit se při každém kroku mění, ať jdeš nahoru, nebo dolů.'], ['Směr vratného čítače se smí měnit jen ve stavu 0.', 0, 'Smí se změnit v každém stavu, jen musí být ustálený před hranou.']]));

/* ---------- two sequences ---------- */
const DV = [['011', '110'], ['001', '110'], ['011', '101'], ['001', '100'], ['110', '101'], ['000', '011'], ['111', '010'], ['001', '010']], dvHits = (w, P, ov) => { const h = []; let from = 0; for (let i = 2; i < w.length; i++) if (i - 2 >= from && P.includes(w.slice(i - 2, i + 1))) { h.push(i + 1); if (!ov) from = i + 1 } return h };
add('automaty', 1, 4, 'automaty-dve', () => { const P = pick(DV), ov = +(R(3) === 0); let w; do w = [...Array(9)].map(() => R(2)).join(''); while (dvHits(w, P, 0).length < 1 || dvHits(w, P, 0).length === dvHits(w, P, 1).length); const a = dvHits(w, P, ov), b = dvHits(w, P, 1 - ov);
  return NU(`Detektor hledá posloupnosti ${P[0]} a ${P[1]} ${ov ? 's překryvem' : 'bez překryvu'}. Na vstup přijde zleva ${cd(w)}. Kolikrát ohlásí nález?`, a.length, 0.01, '', `Nálezy končí symbolem číslo ${a.join(', ')}, celkem <b>${a.length}</b>. ${ov ? 'Bez překryvu' : 'S překryvem'} by jich bylo ${b.length}, protože ${ov ? 'se použité symboly nesmějí počítat znovu' : 'by se symboly z nálezu směly použít znovu'}.`) });
add('automaty', 1, 4, 'automaty-dve', () => { const P = pick(DV), pre = ['', ...new Set(P.flatMap(p => [p[0], p.slice(0, 2)]))], nm = s => s || 'nic', hit = R(2), ov = R(2), x = String(R(2)); const cur = hit ? pick(P) : pick(pre.slice(1)), hist = hit && !ov ? x : cur + x, last = hist.slice(-3), full = P.includes(last);
  const t = [2, 1, 0].map(k => hist.length >= k ? hist.slice(hist.length - k) : null).find(s => s !== null && pre.includes(s)), ok = full ? 'nalezeno' : nm(t);
  return SA(`Mooreův detektor hledá ${P[0]} a ${P[1]} ${ov ? 's překryvem' : 'bez překryvu'}. Stavy odpovídají začátkům posloupností. ${hit ? `Právě našel ${cur}` : `Pamatuje si začátek ${cur}`} a na vstup přijde ${x}. Který stav bude další?`, ok, [...pre.map(nm), 'nalezeno'], full ? `Poslední tři symboly jsou ${last}, to je hledaná posloupnost.` : `${hit && !ov ? 'Bez překryvu se po nálezu začíná znovu, počítá se jen nový symbol.' : `Konec vstupu je ${hist}.`} Nejdelší konec, který je zároveň začátkem některé posloupnosti: ${ok}.`, { keep: true }) });

/* ---------- control inputs active low ---------- */
add('upravy', 0, 4, 'upravy-nula', () => { const L = [1, 1, 1, 1], C = [...Array(4)].map(() => R(2)), i = R(3), q0 = 6 + R(4), d = R(10); L[i] = 0; const run = f => [0, 1, 2, 3].reduce((q, k) => f(q, L[k], C[k]), q0), inc = q => q === 9 ? 0 : q + 1, ok = run((q, l, c) => !l ? d : !c ? inc(q) : q);
  return NU(`Čítač BCD (0 až 9) má synchronní vstupy load_L a ce_L, oba aktivní v nule, load_L má přednost. Stav je ${q0}, na vstupu d je ${d}. Jaký bude stav po čtyřech hranách?<br><table class="truth"><thead><tr><th>hrana</th>${L.map((_, k) => `<th>${k + 1}</th>`).join('')}</tr></thead><tbody><tr><td>load_L</td>${L.map(v => `<td>${v}</td>`).join('')}</tr><tr><td>ce_L</td>${C.map(v => `<td>${v}</td>`).join('')}</tr></tbody></table>`, ok, 0.01, '', `Na hraně ${i + 1} je load_L = 0, čítač načte ${d}, ať je ce_L jakékoli. Předchozí stav je tím zapomenutý. Pak přičítá jen na hranách, kde je ce_L = 0. Výsledek je <b>${ok}</b>.`) });
add('upravy', 0, 3, 'upravy-nula', () => { if (R(2)) return tfPool([['V kombinačním procesu čítače stačí do citlivostního seznamu napsat hodiny.', 0, 'Patří tam všechny signály, které se v něm čtou. Hodiny patří do procesu s registrem.'], ['Bez výchozí hodnoty next_q na začátku kombinačního procesu může vzniknout latch.', 1, 'Stane se to, když některá větev next_q nic nepřiřadí.'], ['Vstup aktivní v nule má vždy vyšší prioritu než vstup aktivní v jedničce.', 0, 'Prioritu určuje pořadí podmínek, ne aktivní úroveň.'], ['Je-li ce_L trvale 0, čítač počítá na každé hraně, pokud nenačítá.', 1, 'Nula znamená povoleno.']]);
  const lf = R(2), l = R(2), c = R(4) ? 0 : 1, q = 1 + R(7), d = pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== q && x !== q + 1)), ld = cd("load_L = '0'"), ce = cd("ce_L = '0'"), res = lf ? (!l ? d : !c ? q + 1 : q) : (!c ? q + 1 : !l ? d : q);
  return SA(`Kombinační proces čítače začíná řádkem ${cd('next_q <= q_i;')}. Podmínka IF je ${lf ? ld : ce}, podmínka ELSIF je ${lf ? ce : ld}. První větev ${lf ? 'načte d' : 'přičte jedničku'}, druhá ${lf ? 'přičte jedničku' : 'načte d'}. Stav je ${q}, d = ${d}, load_L = ${l}, ce_L = ${c}. Jaký bude stav po hraně?`, String(res), [q, q + 1, d, (d + 1) % 10].filter((x, i, a) => a.indexOf(x) === i).map(String), `Rozhodne první splněná podmínka. ${l && c ? 'Tady není splněná žádná, platí výchozí hodnota a stav zůstane.' : !l && !c ? `Splněné jsou obě, přednost má podmínka u IF: ${lf ? 'načtení' : 'přičtení'}.` : `Splněná je jen ${!l ? 'load_L = 0' : 'ce_L = 0'}.`} Stav bude ${res}.`) });

/* ==================== VHDL: types, operators, entity, description ==================== */
add('vhdl', 0, 3, 'vhdl-typy', () => { if (R(3) === 0) return tfPool([['Výčtový typ má hodnoty uspořádané podle pořadí v deklaraci.', 1, 'Proto lze psát například state < Done.'], ['Podtyp (SUBTYPE) nejde přiřadit do signálu svého základního typu.', 0, 'Podtyp je stejný typ s omezeným rozsahem, přiřadit ho lze. Nový typ vytváří až TYPE.'], ['Záznam (RECORD) smí obsahovat prvky různých typů.', 1, 'V poli (ARRAY) mají všechny prvky stejný typ.'], ['Hodnoty typu natural začínají jedničkou.', 0, 'Od jedničky začíná positive, natural začíná nulou.'], ['Signál typu integer bez udaného rozsahu zabere v obvodu zbytečně mnoho bitů.', 1, 'Syntéza počítá s 32 bity, proto se rozsah omezuje.']]);
  const n = pick([3, 4, 5, 6, 7]), top = pick([(1 << n) - 1, 1 << n - 1, (1 << n - 1) + 1 + R((1 << n - 1) - 2)]), init = R(1 << n - 2), k = 1 + R(9);
  return NU(`Deklarace: ${cd(`SIGNAL n_i: integer RANGE 0 TO ${top} := ${init};`)} Signál se v procesu s náběžnou hranou zvětšuje o ${k}. Kolik klopných obvodů syntéza potřebuje?`, n, 0.01, '', `Rozhoduje jen rozsah, ne počáteční hodnota ani velikost kroku. Číslo ${top} se vejde do <b>${n}</b> bitů, protože 2<sup>${n - 1}</sup> = ${1 << n - 1} ≤ ${top} < 2<sup>${n}</sup> = ${1 << n}.`) });
add('vhdl', 0, 3, 'vhdl-typy', () => M(`Platí tyto deklarace:${cb('TYPE    level_t IS (Low, Mid, High);\nSUBTYPE digit_t IS integer RANGE 0 TO 9;\nTYPE    ram_t   IS ARRAY (0 TO 7) OF std_logic_vector(3 DOWNTO 0);\nSIGNAL  n: integer;    SIGNAL d: digit_t;\nSIGNAL  l: level_t;    SIGNAL r: ram_t;\nSIGNAL  v: std_logic_vector(3 DOWNTO 0);')}Která přiřazení mají správné typy?`,
  ['n <= d;', 'd <= 7;', 'l <= Mid;', 'r(2) <= v;', "r(2)(0) <= '1';", 'v <= r(5);', "v <= (OTHERS => '0');", 'v <= X"A";'].map(cd), ['l <= 1;', "l <= '1';", 'v <= 7;', 'n <= v;', 'r <= v;', "r(2) <= '1';", "d <= '7';", 'v <= n;'].map(cd), 'Podtyp digit_t patří k typu integer, proto se s ním dá přiřazovat. Výčet přijme jen svá jména, r(2) je celý čtyřbitový vektor a r(2)(0) jeden bit. Mezi vektorem a celým číslem je nutný převod.', { n: 6, minGood: 2 }));
add('vhdl', 0, 3, 'vhdl-operatory', () => { const [a, b, c] = sample(['a', 'b', 'c', 'en', 'sel'], 3); return M(`Signály ${cd(a)}, ${cd(b)}, ${cd(c)} a ${cd('y')} jsou typu std_logic. Které příkazy jdou přeložit?`,
  [`y <= (${a} AND ${b}) OR ${c};`, `y <= ${a} AND ${b} AND ${c};`, `y <= NOT ${a} AND ${b};`, `y <= ${a} XOR ${b} XOR ${c};`, `y <= ${a} AND NOT ${b};`, `y <= ${a} NAND ${b};`, `y <= '1' WHEN ${a} = ${b} ELSE '0';`].map(cd),
  [`y <= ${a} AND ${b} OR ${c};`, `y <= ${a} NAND ${b} NAND ${c};`, `y <= ${a} OR ${b} XOR ${c};`, `y <= ${a} NOR ${b} NOR ${c};`, `y <= ${a} = ${b};`, `y <= ${a} + ${b};`].map(cd), 'Dvojmístné logické operátory mají stejnou prioritu, různé se proto musí uzávorkovat. Jen NOT má prioritu vyšší. Bez závorek jde řetězit AND, OR, XOR a XNOR, ne NAND a NOR. Výsledek porovnání je boolean a sčítání pro std_logic definované není.', { n: 6, minGood: 2 }) });
const ENT = [
  ['za posledním portem je středník', L => { L[4] = L[4].replace(/\s*$/, ';') }, 'Středník porty odděluje, za posledním nepatří.'],
  ['přiřazuje se do vstupního portu', L => { L[10] = '    d <= t_i AND en;' }, 'Port v režimu IN lze uvnitř jen číst.'],
  ['hodnota bitu je v uvozovkách místo v apostrofech', L => { L[9] = '    t_i <= d WHEN en = "1" ELSE \'0\';' }, 'Jeden bit je v apostrofech, v uvozovkách je vektor.'],
  ['do signálu se přiřazuje pomocí :=', L => { L[10] = '    y := NOT t_i;' }, 'Znak := patří proměnným a počátečním hodnotám.'],
  ['chybí připojení balíku std_logic_1164', L => { L[0] = ''; L[1] = '' }, 'Bez řádků LIBRARY a USE překladač typ std_logic nezná.'],
  ['vnitřní signál je deklarovaný až za BEGIN', L => { [L[7], L[8]] = [L[8], L[7]] }, 'Signály se deklarují mezi řádkem ARCHITECTURE a slovem BEGIN.']
];
add('vhdl', 0, 4, 'vhdl-stavba', () => { const e = pick(ENT), nm = pick(['Gate_en', 'Mask1', 'Blank']), L = ['LIBRARY ieee;', 'USE ieee.std_logic_1164.ALL;', `ENTITY ${nm} IS`, '    PORT(d, en: IN  std_logic;', '         y:     OUT std_logic', `    ); END ${nm};`, `ARCHITECTURE Dataflow OF ${nm} IS`, '    SIGNAL t_i: std_logic;', 'BEGIN', "    t_i <= d WHEN en = '1' ELSE '0';", '    y <= NOT t_i;', 'END Dataflow;']; e[1](L);
  return S(`Překladač tento kód odmítne. Proč?${cb(L.filter(Boolean).join('\n'))}`, e[0], ENT.filter(x => x !== e).map(x => x[0]), e[2]) });

add('popis', 0, 3, 'popis-soubezne', () => { const g = pick(Object.keys(GATE)), o = pick([[0, 1, 2, 3], [3, 2, 1, 0], [1, 0, 3, 2]]), f = s => +GATE[g](bits(s, 2)), maj = +(o.filter(f).length > 2 || (o.filter(f).length === 2 && R(2))), rows = o.filter(s => f(s) !== maj), nm = x => `${cd('a')} ${x.toUpperCase()} ${cd('b')}`;
  return S(`Signál ${cd('s')} je ${cd('a & b')}. Které hradlo popisuje tento kód?${cb(`WITH s SELECT\n    y <= '${1 - maj}' WHEN ${rows.map(s => `"${bits(s, 2).join('')}"`).join(' | ')},\n         '${maj}' WHEN OTHERS;`)}`, nm(g), Object.keys(GATE).filter(x => x !== g).map(nm), `Rozepiš tabulku. Pro ab = 00, 01, 10, 11 je y = ${[0, 1, 2, 3].map(f).join(', ')}, to je ${g.toUpperCase()}. Svislá čára spojuje víc hodnot jednoho řádku.`) });
add('popis', 0, 4, 'popis-soubezne', () => M(`Ze kterých příkazů vznikne latch? Signál ${cd('s')} má dva bity, ostatní jeden.`,
  ["y <= a WHEN en = '1';", "y <= a WHEN en = '1' ELSE y;", "y <= a WHEN en = '1' ELSE UNAFFECTED;", 'y <= a WHEN s = "00" ELSE b WHEN s = "01";', "y <= '1' WHEN a = '1' ELSE '0' WHEN b = '1';"].map(cd),
  ["y <= a WHEN en = '1' ELSE '0';", "y <= a WHEN en = '1' ELSE 'Z';", 'y <= a WHEN s = "00" ELSE b WHEN s = "01" ELSE c;', 'y <= a AND en;', "y <= '1' WHEN a = '1' ELSE b;", "y <= a WHEN en = '1' ELSE NOT a;"].map(cd), 'Latch vznikne, když pro některou kombinaci vstupů není určená nová hodnota a výstup si musí pamatovat starou. Stejně působí ELSE y a ELSE UNAFFECTED. Hodnota Z je určená, je to odpojený výstup.', { n: 6 }));
add('popis', 0, 3, 'popis-testbench', () => { const n = 3 + R(2), t = [0]; while (t.length <= n) t.push(t.at(-1) + 5 * (1 + R(6))); const v = R(2), end = t[n] + 5 * (1 + R(4)), val = i => (v + i) % 2, sum = [...Array(n + 1).keys()].filter(i => val(i)).map(i => [t[i], i < n ? t[i + 1] : end]), r = sum.reduce((q, [a, b]) => q + b - a, 0);
  return NU(`Příkaz se spustí v čase 0 a už se neopakuje:${cb(`x <= ${t.map((q, i) => `'${val(i)}'${i ? ` AFTER ${q} ns` : ''}`).join(',\n     ')};`)}Kolik nanosekund z prvních ${end} ns je signál ${cd('x')} v jedničce?`, r, 0.01, 'ns', `Všechny časy se počítají od začátku příkazu, nesčítají se. Jednička trvá ${sum.map(([a, b]) => `od ${a} do ${b} ns`).join(' a ')}, dohromady <b>${r}</b> ns.`) });
const HG = { And2: 'and', Or2: 'or', Xor2: 'xor', Nand2: 'nand', Nor2: 'nor' }, hTx = (g, a, b) => ({ and: `(${a}\\cdot ${b})`, or: `(${a}+${b})`, xor: `(${a}\\oplus ${b})`, nand: `\\overline{${a}\\cdot ${b}}`, nor: `\\overline{${a}+${b}}` })[HG[g]];
add('popis', 0, 4, 'popis-hierarchie', () => { for (;;) { const [g, h] = sample(Object.keys(HG), 2), [p, q, r] = shuf(['a', 'b', 'c']), mk = (g, h, p, q, r) => ({ tx: T('y=' + hTx(h, hTx(g, p, q), r).replace(/^\((.*)\)$/, '$1')), f: [...Array(8).keys()].map(s => { const v = { a: s >> 2 & 1, b: s >> 1 & 1, c: s & 1 }; return +GATE[HG[h]]([+GATE[HG[g]]([v[p], v[q]]), v[r]]) }).join('') });
  const ok = mk(g, h, p, q, r), bad = [mk(h, g, p, q, r), mk(g, h, p, r, q), mk(g, h, q, r, p), mk(h, g, p, r, q)], W = bad.filter((x, i) => x.f !== ok.f && bad.findIndex(y => y.f === x.f) === i); if (W.length < 3) continue;
  return S(`Entity ${cd(g)} a ${cd(h)} jsou dvouvstupová hradla podle svého jména, vstupy se jmenují i1, i2 a výstup o. Co je na výstupu y?${cb(shuf([`u1: ${g} PORT MAP (i1 => ${p}, o => t, i2 => ${q});`, `u2: ${h} PORT MAP (o => y, i1 => ${r}, i2 => t);`]).join('\n'))}`, ok.tx, W.map(x => x.tx), `Vodič t spojuje výstup u1 se vstupem u2. První hradlo má vstupy ${p} a ${q}, druhé ${r} a t. Pořadí instancí ani portů při jmenném připojení nerozhoduje.`) } });

/* ==================== anchors without their own questions ==================== */
add('hazardy', 1, 3, 'hazardy-dynamicky', () => { if (R(3) === 0) return tfPool([['Dynamický hazard může nastat, i když se výstup má změnit jen jednou.', 1, 'Právě tak je definovaný: místo jedné změny jich proběhne víc, vždy lichý počet.'], ['K dynamickému hazardu stačí dvě různě dlouhé cesty jednoho signálu.', 0, 'Ty stačí na statický hazard. Dynamický potřebuje aspoň tři.'], ['Při dynamickém hazardu skončí výstup na špatné hodnotě.', 0, 'Ustálená hodnota je správná, chybné je jen přechodné zakmitání.'], ['Dvoustupňový obvod AND–OR bez statických hazardů nemá při změně jednoho vstupu ani dynamický hazard.', 1, 'Pokud žádný součin neobsahuje proměnnou i její negaci, chybí třetí cesta.']]);
  let i, s; do { i = 1 + R(6); s = 1 + R(9) } while (i === s); const up = R(3) > 0, c = up && s > i ? 3 : 1;
  return SA(`Obvod počítá ${T("y=a\\cdot\\overline{a}+a")}. Zpoždění mají jen invertor (${i} ns) a samostatná větev, kterou jde a přímo do OR (${s} ns). Vstup a se po ustálení změní z ${up ? '0 na 1' : '1 na 0'}. Kolikrát se změní výstup?`, String(c), ['1', '2', '3', '4'], up ? `Součin ${T('a\\cdot\\overline{a}')} je 1 od 0 do ${i} ns, než zareaguje invertor. Samostatná větev přijde v ${s} ns. ${c === 3 ? 'Do té doby výstup stihne spadnout, takže se změní třikrát: dynamický hazard.' : 'To je dřív, než součin skončí, takže výstup zůstane na 1.'}` : `Součin při sestupné hraně zůstane 0, protože a je 0 hned a ${T('\\overline{a}')} byla 0 už předtím. Výstup sleduje jen samostatnou větev a změní se jednou, v ${s} ns.`, { keep: true }) });
add('citace', 1, 3, 'citace-modulo', () => { const m = 5 + R(8), s = m + 1 + R(15 - m), lt = R(2); return NU(`Čtyřbitový čítač má na každé hraně provést:${cb(lt ? `IF q_i < ${m - 1} THEN q_i <= q_i + 1;\nELSE q_i <= "0000";\nEND IF;` : `IF q_i = ${m - 1} THEN q_i <= "0000";\nELSE q_i <= q_i + 1;\nEND IF;`)}Porucha ho přepne do stavu ${s}. Za kolik hran bude ve stavu 0?`, lt ? 1 : 16 - s, 0.01, '', lt ? `${s} není menší než ${m - 1}, takže se čítač vynuluje hned na další hraně: <b>1</b>.` : `Rovnost s ${m - 1} neplatí, čítač přičítá dál až do 15 a pak přeteče: 16 − ${s} = <b>${16 - s}</b>.`) });
add('citace', 1, 3, 'citace-modulo', () => { if (R(3) === 0) return tfPool([['Při zkrácení cyklu asynchronním nulováním se nadbytečný stav na chvíli objeví na výstupu.', 1, 'Teprve jeho rozpoznáním vznikne nulovací impuls.'], ['Synchronní nulování čítače modulo M se spouští stavem M.', 0, 'Spouští ho stav M − 1, nula se zapíše na další hraně.'], ['Falešný impuls na výstupu hradla může vynulovat čítač s asynchronním nulováním.', 1, 'Asynchronní vstup reaguje kdykoli, ne jen na hraně.'], ['Čítač modulo 10 ze čtyř klopných obvodů má šest nepracovních stavů.', 1, '16 − 10 = 6.']]);
  const m = pick([5, 6, 7, 9, 10, 11, 12, 13]), sy = R(2); return SA(`Čtyřbitový čítač má počítat 0 až ${m - 1}. Zkracuje se ${sy ? 'synchronním nulováním: hradlo rozpozná stav a na další hraně se zapíše nula' : 'asynchronním nulováním: hradlo rozpozná stav a hned vynuluje klopné obvody'}. Který stav má hradlo rozpoznat?`, cd(rB(sy ? m - 1 : m, 4)), [m - 2, m - 1, m, m + 1].map(x => cd(rB(x, 4))), sy ? `Poslední platný stav ${m - 1} musí trvat celý takt a nula přijde až na hraně. Hradlo tedy rozpozná ${m - 1}.` : `Nulování působí hned. Kdyby hradlo rozpoznalo ${m - 1}, tento stav by nevydržel celý takt. Rozpoznává se proto až ${m} a ten se na okamžik opravdu objeví, což je nevýhoda tohoto zapojení.`, { keep: true }) });
add('pld', 0, 2, 'pld-xdc', () => R(2) ? M('Co patří do souboru .xdc?', ['číslo vývodu pouzdra pro port', 'napěťový standard vývodu', 'perioda vnějších hodin'], ['směr portu (IN, OUT)', 'šířka sběrnice v entitě', 'zkušební hodnoty pro simulaci', 'logická funkce výstupu', 'počáteční stav automatu'], 'Soubor omezení popisuje desku a časové požadavky. Chování, směr a šířka portů patří do VHDL, zkušební hodnoty do testbenche.', { n: 5 })
  : tfPool([['Bez příkazu create_clock nástroj neví, jak rychlé hodiny má splnit.', 1, 'Periodu z VHDL nepozná, bere ji z omezení.'], ['Příkaz create_clock v souboru .xdc vyrobí v obvodu hodinový signál.', 0, 'Jen oznámí periodu hodin, které do portu přicházejí zvenku.'], ['Při přenosu návrhu na jinou desku se obvykle mění .xdc, a ne VHDL.', 1, 'Jiné jsou vývody a hodiny, funkce zůstává.'], ['Kratší perioda v create_clock obvod zrychlí bez ohledu na jeho zapojení.', 0, 'Zpřísní požadavek. Když ho nejde splnit, časová analýza ohlásí chybu.']]));
add('pld', 0, 3, 'pld-xdc', () => { const P = sample([['clk', 'clock'], ['rst', 'reset'], ['start', 'start_btn'], ['done', 'done_led'], ['tx', 'tx_out']], 4), k = R(4), pins = sample(['W5', 'U18', 'T17', 'U16', 'A18', 'E19'], 4), ok = R(5) === 0, L = P.map((p, i) => `set_property PACKAGE_PIN ${pins[i]} [get_ports ${!ok && i === k ? p[1] : p[0]}]`), all = [...pins.map(p => 'řádek s vývodem ' + p), 'všechny řádky sedí'];
  return SA(`Entita má porty ${P.map(p => cd(p[0])).join(', ')}. Který řádek souboru .xdc je chybně?${cb(L.join('\n'))}`, ok ? all[4] : all[k], all, ok ? 'Všechna jména v get_ports se shodují s porty entity.' : `Port ${P[k][1]} v entitě není, jmenuje se ${P[k][0]}. Jméno v get_ports musí odpovídat přesně, jinak zůstane vývod nepřiřazený.`, { keep: true }) });
add('upravy', 0, 4, 'upravy-citac', () => { const q = pick([0, 9, 1 + R(8)]), d = R(10), v = { srst: +(R(4) === 0), load: +(R(3) === 0), ce: +(R(4) > 0), dir: R(2) }, up = (q + 1) % 10, dn = (q + 9) % 10, k = v.srst ? 0 : v.load ? 1 : !v.ce ? 2 : v.dir ? 3 : 4, ok = [0, d, q, up, dn][k], W = [...new Set([0, d, q, up, dn, (q + 2) % 10, (q + 8) % 10])].filter(x => x !== ok);
  return S(`Čítač BCD má synchronní vstupy s prioritou srst, load, ce, dir (1 = nahoru), všechny aktivní v jedničce. Stav je ${q}, d = ${d}, ${Object.entries(v).map(([a, b]) => `${a} = ${b}`).join(', ')}. Jaký bude stav po hraně?`, String(ok), W.map(String), `Rozhoduje první podmínka, která platí: ${['srst = 1, čítač se vynuluje', 'load = 1, načte se d', 'ce = 0, stav zůstane', `dir = 1, čítač přičte${q === 9 ? ' a z 9 přejde na 0' : ''}`, `dir = 0, čítač odečte${q === 0 ? ' a z 0 přejde na 9' : ''}`][k]}. Příští stav je ${ok}.`) });
}
