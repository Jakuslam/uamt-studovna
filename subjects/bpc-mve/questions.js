/* Drill questions of BPC-MVE. Building blocks: engine/drill-api.js, rules: CONTRIBUTING.md. */
{
const { R, pick, shuf, fmt, S, SA, M, MT, OR, NU, TB, cls, tfPool, add, topics, sections } = Studovna.drill;

topics({ zaklady: 'Základy měření', chyby: 'Chyby měření', nejistoty: 'Nejistoty měření', chybaMetody: 'Chyba metody', adPrevod: 'A/D a D/A převod', napeti: 'Voltmetry a multimetry', osciloskop: 'Osciloskop', sonda: 'Osciloskopická sonda', urovne: 'Úrovně v dB', spektrum: 'Spektrum a zkreslení', kmitocet: 'Měření kmitočtu', faze: 'Fázový posuv', proud: 'Měření proudu', vykon: 'Výkon', trojfaz: 'Trojfázový výkon', odpor: 'Měření odporu', impedance: 'Impedance', vzajemna: 'Vzájemná indukčnost', generatory: 'Zdroje a generátory', magneticka: 'Magnetická měření' });
sections({
  'magneticka-pole': 'Magnetická indukce a intenzita', 'magneticka-hystereze': 'Hysterezní smyčka', 'magneticka-problemy': 'Problémy magnetických měření', 'magneticka-prevodniky': 'Volba magnetického převodníku', 'magneticka-civka': 'Měřicí cívka', 'magneticka-rotujici': 'Rotující cívka', 'magneticka-rogowski': 'Rogowského–Chattockův potenciometr', 'magneticka-fluxgate': 'Fluxgate', 'magneticka-hall': 'Hallova sonda', 'magneticka-amr': 'Magnetorezistory', 'magneticka-vzorky': 'Uzavřené a otevřené vzorky', 'magneticka-smycka': 'Měření hysterezní smyčky', 'magneticka-ztraty': 'Ztráty ve feromagnetiku', 'magneticka-epstein': 'Epsteinův přístroj',
  'generatory': 'Zdroje a generátory', 'generatory-druhy': 'Druhy generátorů', 'generatory-vystup': 'Výstup 50 Ω a zátěž', 'generatory-parametry': 'Parametry generátorů', 'generatory-zdroj': 'Zdroj stejnosměrného napětí', 'generatory-nf': 'Nízkofrekvenční generátor', 'generatory-funkcni': 'Analogový funkční generátor', 'generatory-syntezatory': 'Kmitočtové syntezátory', 'generatory-dds': 'Přímá číslicová syntéza DDS', 'generatory-pll': 'Fázový závěs PLL', 'generatory-srovnani': 'Srovnání DDS a PLL', 'generatory-arbitrary': 'Arbitrary generátor', 'generatory-pulzni': 'Pulzní generátor', 'generatory-sum': 'Šumový generátor', 'generatory-registr': 'Posuvný registr se zpětnou vazbou',
  'odpor-prehled': 'Přehled metod měření odporu', 'odpor-ohmova': 'Ohmova metoda', 'odpor-srovnavaci': 'Srovnávací metoda', 'odpor-wheatstone': 'Wheatstoneův můstek', 'odpor-ctyrvodic': 'Dvouvodičové a čtyřvodičové připojení', 'odpor-thomson': 'Thomsonův můstek', 'impedance-pojmy': 'Impedance a reaktance', 'impedance-schemata': 'Náhradní schémata, D a Q', 'impedance-vlivy': 'Podmínky měření impedance', 'impedance-mustky': 'Střídavé můstky', 'impedance-rezonance': 'Rezonanční metoda', 'impedance-wattmetr': 'Impedance z U, I a P', 'impedance-lcr': 'LCR metr', 'vzajemna-indukcnost': 'Vzájemná indukčnost', 'vzajemna-indukcnost-prima': 'Přímá metoda', 'vzajemna-indukcnost-diferencni': 'Diferenční metoda', 'vzajemna-indukcnost-nakratko': 'Metoda naprázdno a nakrátko',
  'trifazovy-vykon-soustava': 'Fázové a sdružené napětí', 'trifazovy-vykon-vztahy': 'Výkon trojfázové zátěže', 'trifazovy-vykon-blondel': 'Blondelův teorém', 'trifazovy-vykon-jeden': 'Jeden wattmetr a umělá nula', 'trifazovy-vykon-tri': 'Tři wattmetry', 'trifazovy-vykon-aron': 'Aronovo zapojení', 'trifazovy-vykon-aron-udaje': 'Údaje v Aronově zapojení', 'trifazovy-vykon-nejistota': 'Nejistota trojfázového výkonu', 'trifazovy-vykon-jalovy': 'Jalový výkon v trojfázové síti',
  'proud-prehled': 'Způsoby měření proudu', 'proud-bocnik': 'Bočník', 'proud-mtp': 'Měřicí transformátor proudu', 'proud-kleste': 'Klešťový ampérmetr', 'proud-maly': 'Malé proudy', 'vykon-stridavy': 'Činný, jalový a zdánlivý výkon', 'vykon-ucinik': 'Účiník', 'vykon-nesinus': 'Výkon nesinusových průběhů', 'vykon-wattmetr': 'Princip wattmetru', 'vykon-zapojeni': 'Zapojení wattmetru', 'vykon-oprava': 'Oprava o spotřebu přístrojů', 'vykon-chyba': 'Rozsah a chyba wattmetru', 'vykon-jalovy': 'Jalový výkon', 'vykon-tri': 'Tři voltmetry a tři ampérmetry',
  'kmitocet-schema': 'Univerzální čítač', 'kmitocet-citani': 'Měření kmitočtu čítačem', 'kmitocet-perioda': 'Měření periody čítačem', 'kmitocet-interval': 'Časový interval', 'kmitocet-kvantovani': 'Kvantovací chyba čítače', 'kmitocet-chyby': 'Chyby čítače', 'kmitocet-metody': 'Metody měření kmitočtu', 'kmitocet-lissajous': 'Lissajousovy obrazce', 'faze-cas': 'Fázový posuv z času', 'faze-lissajous': 'Fázový posuv z elipsy', 'faze-citac': 'Fázový posuv čítačem', 'faze-metody': 'Metody měření fáze',
  'urovne-decibel': 'Decibel', 'urovne-absolutni': 'dBm, dBµ, dBV, dBmV', 'urovne-napeti': 'Z napětí na dBm', 'urovne-zpet': 'Z dBm na napětí', 'spektrum-rozliseni': 'Rozlišení FFT', 'spektrum-am': 'Amplitudová modulace', 'spektrum-fm': 'Kmitočtová modulace', 'spektrum-heterodyn': 'Heterodynní analyzátor', 'spektrum-fft': 'FFT analyzátor', 'spektrum-typy': 'Typy spektrálních analyzátorů', 'spektrum-nastaveni': 'Nastavení a parametry', 'spektrum-zkresleni': 'Zkreslení THD', 'spektrum-zkreslomer': 'Zkresloměr',
  'osciloskop-schema': 'Blokové schéma osciloskopu', 'osciloskop-odecitani': 'Odečítání z obrazovky', 'osciloskop-pasmo': 'Šířka pásma', 'osciloskop-vzorkovani': 'Vzorkování a paměť', 'osciloskop-typy-vzorkovani': 'Reálný a ekvivalentní čas', 'osciloskop-sber': 'Režimy sběru dat', 'osciloskop-spousteni': 'Spouštění', 'osciloskop-druhy': 'DSO, DPO a MSO', 'sonda-schema': 'Schéma sondy', 'sonda-vypocet': 'Výpočet sondy', 'sonda-kompenzace': 'Kompenzace sondy', 'sonda-typy': 'Typy sond',
  'napeti-voltmetr': 'Číslicový voltmetr', 'napeti-odpor': 'Vnitřní odpor voltmetru', 'napeti-rozsah': 'Předřadný odpor', 'napeti-mtn': 'Měřicí transformátor napětí', 'napeti-ac': 'Střídavé napětí a True RMS', 'napeti-ruseni': 'Sériové a souhlasné rušení', 'napeti-integrace': 'Integrační doba', 'napeti-guard': 'Plovoucí část přístroje', 'napeti-multimetr': 'Multimetr',
  'ad-prevod-kroky': 'Kroky A/D převodu', 'ad-prevod-vzorkovani': 'Vzorkování a aliasing', 'ad-prevod-kvantovani': 'Kvantování', 'ad-prevod-parametry': 'SNR, SINAD a ENOB', 'ad-prevod-chyby': 'Chyby A/D převodníku', 'ad-prevod-typy': 'Typy A/D převodníků', 'ad-prevod-flash': 'Paralelní převodník', 'ad-prevod-sar': 'Postupná aproximace', 'ad-prevod-dvoji': 'Dvojí integrace', 'ad-prevod-sigma': 'Sigma-delta', 'ad-prevod-da': 'D/A převodník',
  'chyba-metody-odpory': 'Vnitřní odpor voltmetru a ampérmetru', 'chyba-metody-zapojeni': 'Dvě zapojení', 'chyba-metody-odpor': 'Chyba metody u odporu', 'chyba-metody-volba': 'Volba zapojení', 'chyba-metody-vykon': 'Chyba metody u výkonu',
  'zaklady-metody': 'Měřicí metody', 'zaklady-pristroj': 'Bloky měřicího přístroje', 'zaklady-citlivost': 'Citlivost a rozlišení', 'zaklady-signal': 'Hodnoty signálu', 'zaklady-rms': 'Výpočet efektivní hodnoty',
  'nejistoty-postup': 'Postup výpočtu nejistoty', 'nejistoty-a': 'Nejistota typu A', 'nejistoty-b': 'Nejistota typu B', 'nejistoty-zdroje': 'Více zdrojů nejistoty', 'nejistoty-c': 'Kombinovaná a rozšířená nejistota',
  'nejistoty-pocet': 'Vliv počtu měření', 'nejistoty-priklad': 'Nejistota přímého měření', 'nejistoty-zapis': 'Zápis výsledku s nejistotou', 'nejistoty-neprime': 'Nejistota nepřímého měření',
  'nejistoty-bilance': 'Bilanční tabulka', 'nejistoty-kompatibilita': 'Kompatibilita měření',
  'chyby-druhy': 'Druhy chyb', 'chyby-absolutni': 'Absolutní a relativní chyba, korekce', 'chyby-korekce': 'Korekční křivka',
  'chyby-analog': 'Třída přesnosti', 'chyby-cislicovy': 'Chyba číslicového přístroje', 'chyby-rozsah': 'Volba rozsahu',
  'chyby-dosazeni': 'Co kam dosadit', 'chyby-nejistoty': 'Značení nejistot',
  'chyby-specifikace': 'Čtení specifikace', 'chyby-neprime': 'Chyby nepřímého měření', 'chyby-zapis': 'Zápis výsledku'
});

/* error rounded up by the course rule: 1 significant digit, 2 when it starts with 1 or 2 → [value, decimals] */
const roundErr = e => {
  const p = Math.floor(Math.log10(e) + 1e-12), n = Math.floor(e / 10 ** p + 1e-9) <= 2 ? 1 : 0, dec = n - p;
  const v = Math.ceil(e * 10 ** dec - 1e-7) / 10 ** dec;
  return [v, Math.max(0, dec - (n === 0 && v >= 10 ** (p + 1) * (1 - 1e-9) ? 1 : 0))];
};
console.assert([[0.0317, '0.04'], [0.0132, '0.014'], [0.93, '1'], [0.8, '0.8'], [0.02, '0.020'], [0.0817, '0.09']].every(([e, t]) => { const [v, d] = roundErr(e); return v.toFixed(d) === t }), 'roundErr');

const sgn = (x, d) => fmt(x, d).replace('-', '−');
/* worked solution as aligned KaTeX rows: tx(number, decimals), al('\\Delta_U &= …', …) */
const tx = (x, d) => fmt(x, d).replace(',', '{,}'), neg = (x, d) => x < 0 ? '(' + tx(x, d) + ')' : tx(x, d);
/* a long row continues on the next line, so it fits a phone */
const fold = r => { const i = r.lastIndexOf(' = '); return i > 0 && r.length > 60 && /frac|\^2 \+/.test(r) ? r.slice(0, i) + ' \\\\[10pt] &= ' + r.slice(i + 3) : r };
const al = (...rows) => '\\[ \\begin{aligned} ' + rows.map(fold).join(' \\\\[10pt] ') + ' \\end{aligned} \\]';
const DISP = [['3½', 2000], ['4½', 20000], ['3¾', 4000], ['4¾', 40000]];
/* random digital voltmeter with a reading: range, display, error in % of reading and in digits */
const meter = () => {
  const [name, D] = pick(DISP), XR = (D === 2000 || D === 20000 ? 2 : 4) * pick([1, 10, 100]), res = XR / D, dec = Math.round(-Math.log10(res));
  const X = +(XR * (0.2 + 0.7 * Math.random())).toFixed(Math.max(0, dec)), dM = D < 10000 ? pick([0.3, 0.5, 0.8]) : pick([0.02, 0.05, 0.1]), d = pick([1, 2, 3, 5]);
  return { name, D, XR, res, dec, X, dM, d, err: dM * X / 100 + d * res };
};
const mTxt = m => `Číslicový voltmetr s displejem ${m.name} místa má na rozsahu ${m.XR} V chybu ±(${fmt(m.dM, m.dM < 0.1 ? 2 : 1)} % z údaje + ${m.d} dgt) a ukazuje ${fmt(m.X, m.dec)} V.`;

/* ---- kinds of errors ---- */
add('chyby', 0, 2, 'chyby-druhy', () => cls([
  ['posunutá nula voltmetru', 'soustavná'], ['zesílení vstupního zesilovače větší o 1 %', 'soustavná'], ['vliv vnitřního odporu voltmetru na měřený obvod', 'soustavná'],
  ['tepelný šum', 'náhodná'], ['neznámé drobné kolísání teploty okolí', 'náhodná'], ['kolísání údaje vlivem nahodilého rušení', 'náhodná'],
  ['přehlédnutá desetinná čárka při zápisu', 'hrubá'], ['uvolněný přívod během jednoho odečtu', 'hrubá'], ['záměna rozsahu při odečtu', 'hrubá']
], ['soustavná', 'náhodná', 'hrubá'], x => `Jaký druh chyby způsobí: <i>${x}</i>?`, p => `${p[0]} → ${p[1]} chyba`, { keep: true, mq: 'Přiřaď příčině druh chyby.' }));

add('chyby', 0, 2, 'chyby-druhy', () => {
  const X = pick([5, 10, 12, 24]), off = pick([0, 1]) * pick([-1, 1]) * X * 0.05, sp = pick([0.002, 0.03]) * X;
  const e = shuf([1, 0.6, 0.2, -0.3, -0.6, -0.9]), data = e.map(k => fmt(X + off + sp * k, 2)).join('; ');
  const all = ['správné a přesné', 'nesprávné, ale přesné', 'správné, ale nepřesné', 'nesprávné a nepřesné'], small = sp < 0.01 * X;
  return SA(`Napětí s pravou hodnotou ${fmt(X, 2)} V bylo změřeno šestkrát [V]: ${data}. Správnost je blízkost průměru k pravé hodnotě, přesnost je shoda údajů mezi sebou. Jaké je měření?`,
    all[(off ? 1 : 0) + (small ? 0 : 2)], all, `Průměr je ${off ? 'zřetelně mimo pravou hodnotu (soustavná chyba)' : 'prakticky roven pravé hodnotě'}, rozptyl údajů je ${small ? 'malý' : 'velký (náhodná chyba)'}.`, { keep: true });
});

add('chyby', 0, 2, 'chyby-druhy', () => M('Co zmenší nebo odstraní <b>soustavnou</b> chybu?',
  ['kalibrace přístroje', 'přičtení korekce k údaji', 'výpočet chyby metody a její odečtení', 'vynulování přístroje před měřením'],
  ['průměr z většího počtu měření', 'delší řada opakovaných odečtů', 'vyřazení nejvíc vybočující hodnoty', 'zápis výsledku na více desetinných míst'],
  'Soustavná chyba má pokaždé stejnou velikost i znaménko, takže v průměru zůstane celá. Musí se zjistit a odečíst.', { n: 5 }));

add('chyby', 0, 1, 'chyby-absolutni', () => tfPool([
  ['Relativní chyba v procentech má stejnou jednotku jako měřená veličina.', 0, 'Jednotku měřené veličiny má absolutní chyba. Relativní je poměr.'],
  ['Korekce má stejnou velikost jako absolutní chyba, ale opačné znaménko.', 1, 'K = −Δ.'],
  ['Absolutní chyba přístroje s danou třídou přesnosti je na celé stupnici stejná.', 1, 'Počítá se z rozsahu, ne z údaje.'],
  ['Relativní chyba analogového přístroje je největší na konci stupnice.', 0, 'Na konci stupnice je nejmenší, protože se stejná absolutní chyba dělí největším údajem.'],
  ['Průměr z mnoha měření odstraní i chybu způsobenou posunutou nulou.', 0, 'Posun nuly je soustavná chyba a v průměru zůstane.'],
  ['Přepnutím číslicového voltmetru na větší rozsah se složka chyby v digitech zvětší.', 1, 'Jeden digit na větším rozsahu znamená větší napětí.'],
  ['Chyba výsledku se zaokrouhluje nahoru, i když by běžné zaokrouhlení vedlo dolů.', 1, 'Udaná mez nesmí být menší než vypočtená.']
]));

/* ---- absolute, relative error, correction ---- */
add('chyby', 0, 2, 'chyby-absolutni', () => {
  const XR = pick([10, 30, 100]), XP = +(XR * (0.3 + 0.6 * Math.random())).toFixed(2), D = +(pick([-1, 1]) * XR * (0.004 + 0.012 * Math.random())).toFixed(2), XM = XP + D, rel = 100 * D / XP;
  return TB(`Voltmetr s rozsahem ${XR} V ukazuje ${fmt(XM, 2)} V. Mnohem přesnější přístroj ukazuje ${fmt(XP, 2)} V. Doplň i se znaménkem.`, ['Veličina', 'Hodnota'],
    [['absolutní chyba [V]', { v: D, tol: 0.0051 }], ['relativní chyba [%]', { v: rel, tol: Math.abs(rel) * 0.03 + 0.005 }], ['korekce [V]', { v: -D, tol: 0.0051 }]],
    al(`\\Delta_U &= U_M - U_P = ${tx(XM, 2)} - ${tx(XP, 2)} = ${tx(D, 2)}\\unit{V}`, `\\delta_U &= \\frac{\\Delta_U}{U_P}\\cdot100 = \\frac{${tx(D, 2)}}{${tx(XP, 2)}}\\cdot100 = ${tx(rel, 2)}\\,\\%`, `K_U &= -\\Delta_U = ${tx(-D, 2)}\\unit{V}`) + 'Rozsah se nepoužije, chyba se počítá z obou údajů.');
});

add('chyby', 0, 2, 'chyby-korekce', () => {
  const x0 = 10 * (1 + R(6)), k = shuf([-0.6, -0.4, -0.2, 0.2, 0.4, 0.6]).slice(0, 3), x = x0 + 10 + pick([2.5, 5, 7.5]), K = k[1] + (k[2] - k[1]) * (x - x0 - 10) / 10;
  return NU(`Kalibrací voltmetru vyšly korekce: ${[0, 1, 2].map(i => `při údaji ${x0 + 10 * i} V je K = ${k[i] > 0 ? '+' : '−'}${fmt(Math.abs(k[i]), 1)} V`).join(', ')}. Mezi body je korekční křivka lineární. Přístroj ukazuje ${fmt(x, 1)} V. Jaká je opravená hodnota?`,
    x + K, 0.011, 'V', `Interpolace mezi ${x0 + 10} V a ${x0 + 20} V:` + al(`K &= ${tx(k[1], 1)} + \\frac{${tx(x, 1)} - ${x0 + 10}}{10}\\cdot\\bigl(${tx(k[2], 1)} - ${neg(k[1], 1)}\\bigr) = ${tx(K, 2)}\\unit{V}`, `U &= U_M + K = ${tx(x, 1)} + ${neg(K, 2)} = ${tx(x + K, 2)}\\unit{V}`) + `Krajní bod ${x0} V se nepoužije.`);
});

/* ---- accuracy class ---- */
const TP = [0.1, 0.2, 0.3, 0.5, 1, 1.5];
add('chyby', 0, 2, 'chyby-analog', () => {
  const XR = pick([50, 100, 200]), i = 1 + R(5), lo = TP[i - 1], hi = TP[i], max = +((lo + (hi - lo) * (0.25 + 0.6 * Math.random())) * XR / 100).toFixed(3);
  const xs = [0.2, 0.4, 0.6, 0.8, 1].map(q => q * XR), im = R(4), ds = xs.map((_, j) => (j === im ? 1 : 0.2 + 0.6 * Math.random()) * max * pick([-1, 1]));
  const f = d => (d < 0 ? '−' : '+') + fmt(Math.abs(d), 3);
  return SA(`Kalibrace analogového voltmetru s rozsahem ${XR} V dala tyto absolutní chyby: ${xs.map((x, j) => `${x} V: ${f(ds[j])} V`).join('; ')}. Do které nejpřesnější třídy přesnosti přístroj patří?`,
    fmt(hi, 1), TP.map(t => fmt(t, 1)), `Rozhoduje největší chyba:` + al(`\\frac{|\\Delta_U|_{\\max}}{U_R}\\cdot100 = \\frac{${tx(max, 3)}}{${XR}}\\cdot100 = ${tx(100 * max / XR, 2)}\\,\\%`) + `Nejbližší vyšší hodnota z řady je <b>${fmt(hi, 1)}</b>. Dělí se rozsahem, ne údajem v daném bodě.`, { keep: true });
});

add('chyby', 0, 2, 'chyby-analog', () => {
  const XR = pick([30, 60, 120, 300]), t = pick([0.5, 1, 1.5]), X = Math.round(XR * (0.2 + 0.7 * Math.random())), D = t * XR / 100, d = 100 * D / X;
  return NU(`Ampérmetr s třídou přesnosti ${fmt(t, 1)} má rozsah ${XR} mA a stupnici se ${XR} dílky. Ručka ukazuje ${X} mA. Jak velká může být relativní chyba údaje?`, d, d * 0.02, '%',
    al(`\\Delta_I &= \\frac{\\delta_{TP}\\cdot I_R}{100} = \\frac{${tx(t, 1)}\\cdot${XR}}{100} = ${tx(D, 2)}\\unit{mA}`, `\\delta_I &= \\frac{\\Delta_I}{I_M}\\cdot100 = \\frac{${tx(D, 2)}}{${X}}\\cdot100 = ${tx(d, 2)}\\,\\%`) + 'Třída přesnosti by byla relativní chybou jen na konci stupnice.');
});

/* ---- digital instrument ---- */
add('chyby', 0, 4, 'chyby-cislicovy', () => {
  const m = meter(), a = m.dM * m.X / 100, b = m.d * m.res, u = 1000;
  return TB(mTxt(m) + ' Doplň složky chyby.', ['Veličina', 'Hodnota'],
    [['rozlišení [mV]', { v: m.res * u, tol: m.res * u * 0.01 }], ['složka z údaje [mV]', { v: a * u, tol: a * u * 0.02 }], ['složka z digitů [mV]', { v: b * u, tol: b * u * 0.01 }], ['celková chyba [mV]', { v: m.err * u, tol: m.err * u * 0.02 }], ['relativní chyba [%]', { v: 100 * m.err / m.X, tol: 2 * m.err / m.X }]],
    `Displej ${m.name} místa má ${m.D} kroků.` + al(`\\text{rozlišení} &= \\frac{U_R}{D} = \\frac{${m.XR}\\unit{V}}{${m.D}} = ${tx(m.res * u, 1)}\\unit{mV}`, `\\frac{\\delta_M U_M}{100} &= \\frac{${tx(m.dM, m.dM < 0.1 ? 2 : 1)}\\cdot${tx(m.X, m.dec)}\\unit{V}}{100} = ${tx(a * u, 2)}\\unit{mV}`, `d\\cdot\\text{rozlišení} &= ${m.d}\\cdot${tx(m.res * u, 1)} = ${tx(b * u, 1)}\\unit{mV}`, `\\Delta_U &= ${tx(a * u, 2)} + ${tx(b * u, 1)} = ${tx(m.err * u, 2)}\\unit{mV}`, `\\delta_U &= \\frac{\\Delta_U}{U_M}\\cdot100 = ${tx(100 * m.err / m.X, 3)}\\,\\%`));
});

add('chyby', 0, 3, 'chyby-cislicovy', () => {
  const XR = pick([1, 10, 100]), X = +(XR * (0.15 + 0.8 * Math.random())).toFixed(3), a = pick([0.02, 0.05, 0.1]), b = pick([0.01, 0.02, 0.05]), D = (a * X + b * XR) / 100 * 1000;
  return NU(`Číslicový voltmetr má na rozsahu ${XR} V chybu ±(${fmt(a, 2)} % of reading + ${fmt(b, 2)} % of range). Ukazuje ${fmt(X, 3)} V. Jaká je největší absolutní chyba?`, D, D * 0.02, 'mV',
    al('\\Delta_U &= \\frac{\\delta_M U_M + \\delta_R U_R}{100}', `&= \\frac{${tx(a, 2)}\\cdot${tx(X, 3)} + ${tx(b, 2)}\\cdot${XR}}{100}\\unit{V}`, `&= ${tx(a * X * 10, 3)} + ${tx(b * XR * 10, 3)} = ${tx(D, 3)}\\unit{mV}`));
});

add('chyby', 0, 1, 'chyby-cislicovy', () => MT('Přiřaď displeji počet kroků.', shuf(DISP).slice(0, 3).map(([n, D]) => [`${n} místa`, String(D).replace(/(\d)(?=000$)/, '$1 ')]),
  'Zlomek popisuje první místo displeje: ½ znamená číslici 0 nebo 1, ¾ číslici 0 až 3. Displej 3½ tedy končí údajem 1999 (2 000 kroků), 3¾ údajem 3999 (4 000 kroků).', ['1 000', '10 000']));

add('chyby', 0, 1, 'chyby-cislicovy', () => OR('Seřaď postup výpočtu chyby číslicového voltmetru se zápisem ±(% z údaje + digity).',
  ['určit rozlišení z rozsahu a počtu kroků displeje', 'spočítat obě složky chyby', 'složky sečíst', 'součet zaokrouhlit nahoru', 'naměřenou hodnotu zaokrouhlit na stejný řád'],
  'Zaokrouhluje se až na konci, nejdřív chyba a podle ní hodnota.'));

add('chyby', 0, 3, 'chyby-rozsah', () => {
  const X = +(pick([1, 10]) * (0.4 + 1.4 * Math.random())).toFixed(2), dM = pick([0.3, 0.5, 0.8]), d = pick([1, 2, 3]);
  const e = XR => 100 * (dM * X / 100 + d * XR / 2000) / X, rs = [0.2, 2, 20, 200], best = rs.find(r => r > X);
  return SA(`Voltmetr s displejem 3½ místa má na všech rozsazích chybu ±(${fmt(dM, 1)} % z údaje + ${d} dgt). Měří se napětí asi ${fmt(X, 2)} V. Na kterém rozsahu bude chyba nejmenší?`,
    best + ' V', rs.map(r => (r < 1 ? '200 mV' : r + ' V')), `Hodnota se musí na rozsah vejít. Potom rozhoduje složka v digitech, která roste s rozsahem: ${rs.filter(r => r > X).map(r => `${r} V → ${fmt(e(r), 2)} %`).join(', ')}.`, { keep: true });
});

add('chyby', 0, 3, 'chyby-rozsah', () => {
  const X = pick([3, 5, 8, 12, 15]);let I, s;
  do {
    const XA = pick([20, 30, 60]), t = pick([0.5, 1, 1.5]), dM = pick([0.5, 0.8, 1]), d = pick([2, 3, 5]), XB = pick([20, 200]), c = pick([0.1, 0.2, 0.5]), r = pick([0.05, 0.1, 0.2]), XC = pick([50, 100]);
    I = [[`analogový, rozsah ${XA} V, třída přesnosti ${fmt(t, 1)}`, t * XA / 100], [`číslicový 3½ místa, rozsah ${XB} V, ±(${fmt(dM, 1)} % z údaje + ${d} dgt)`, dM * X / 100 + d * XB / 2000], [`číslicový, rozsah ${XC} V, ±(${fmt(c, 1)} % z údaje + ${fmt(r, 2)} % z rozsahu)`, (c * X + r * XC) / 100]];
    s = [...I].sort((a, b) => a[1] - b[1]);
  } while (s[1][1] < 1.15 * s[0][1]);
  return SA(`Který voltmetr změří napětí ${X} V s nejmenší chybou?`, s[0][0], I.map(x => x[0]), I.map(x => `${x[0]}: Δ = ${fmt(x[1] * 1000, 1)} mV`).join('<br>'));
});

add('chyby', 0, 1, 'chyby-specifikace', () => {
  const t0 = pick([20, 23]), w = pick([2, 5]), n = 3 + R(8), T = t0 + w + n, k = m => `teplotní koeficient krát ${m} °C`;
  return S(`Základní chyba přístroje platí pro ${t0} °C ± ${w} °C. Měří se při ${T} °C. Co se k základní chybě přičte?`,
    k(n), [k(n + w), k(T), k(n + 2 * w), 'nic, základní chyba platí při každé teplotě'],
    `Základní chyba platí až do ${t0 + w} °C. Přídavná chyba se počítá jen za stupně nad touto mezí: ${T} − ${t0 + w} = ${n} °C.`);
});

/* ---- symbols and units ---- */
add('chyby', 0, 2, 'chyby-nejistoty', () => {
  const q = shuf([['U', 'napětí', 'V'], ['I', 'proud', 'A'], ['R', 'odpor', 'Ω'], ['f', 'kmitočet', 'Hz'], ['P', 'výkon', 'W']]).slice(0, 3);
  const sym = [['absolutní chyba', x => `\\Delta_${x}`], ['nejistota typu A', x => `u_A(${x})`], ['nejistota typu B', x => `u_B(${x})`], ['rozšířená nejistota', x => `U(${x})`], ['korekce', x => `K_${x}`]];
  const rel = q.find(x => x[0] !== 'R'); // δ_R means the share of the range in this course
  const it = q.map(([x, n, u]) => { const [t, s] = pick(sym); return [`\\( ${s(x)} \\) (${t}, ${n})`, u] });
  return MT('Přiřaď značce základní jednotku, ve které vyjde.', [...it, [`\\( \\delta_${rel[0]} \\) (relativní chyba, ${rel[1]})`, '%']],
    'Absolutní chyba, korekce i všechny nejistoty mají jednotku měřené veličiny. Relativní chyba je v procentech.');
});

add('chyby', 0, 2, 'chyby-dosazeni', () => {
  const XR = pick([20, 200]), X = +(XR * (0.2 + 0.6 * Math.random())).toFixed(XR === 20 ? 2 : 1), dM = pick([0.3, 0.5, 0.8]), d = pick([2, 3, 5]), XP = +(X * 1.004).toFixed(2), dc = XR === 20 ? 2 : 1;
  const it = [['naměřená hodnota \\( X_M \\)', `${fmt(X, dc)} mA`], ['rozsah \\( X_R \\)', `${XR} mA`], ['chyba z údaje \\( \\delta_M \\)', `${fmt(dM, 1)} %`], ['chyba z rozsahu \\( \\delta_R \\)', `${fmt(d / 20, 2)} %`]];
  return MT(`Číslicový ampérmetr s displejem 3½ místa (2 000 kroků) má na rozsahu ${XR} mA chybu ±(${fmt(dM, 1)} % z údaje + ${d} dgt). Ukazuje ${fmt(X, dc)} mA, přesnější přístroj ${fmt(XP, 2)} mA. Co se dosadí do vzorce pro chybu přístroje?`, it,
    `Chyba přístroje se počítá z jeho údaje a rozsahu, údaj přesnějšího přístroje se nepoužije. Digity na procenta z rozsahu: ${d} / 2000 · 100 = ${fmt(d / 20, 2)} %.`, [`${fmt(XP, 2)} mA`, `${d} %`]);
});

/* ---- indirect measurement ---- */
add('chyby', 0, 3, 'chyby-neprime', () => {
  const U = pick([12, 24, 48]), I = pick([0.25, 0.5, 1.5, 2]), dU = pick([0.4, 0.6, 0.8]), dI = pick([0.9, 1.2, 1.5]), pw = Math.random() < 0.5, Y = pw ? U * I : U / I, d = dU + dI, D = Y * d / 100, un = pw ? 'W' : 'Ω';
  return NU(`Napětí ${U} V je změřené s relativní chybou ${fmt(dU, 1)} % a proud ${fmt(I, 2)} A s chybou ${fmt(dI, 1)} %. Jaká je největší <b>absolutní</b> chyba vypočteného ${pw ? 'výkonu P = U · I' : 'odporu R = U / I'}?`, D, D * 0.02, un,
    'U součinu i podílu se sčítají relativní chyby.' + al(pw ? `P &= U\\cdot I = ${U}\\cdot${tx(I, 2)} = ${tx(Y, 2)}\\unit{W}` : `R &= \\frac{U}{I} = \\frac{${U}}{${tx(I, 2)}} = ${tx(Y, 2)}\\unit{Ω}`, `\\delta_${pw ? 'P' : 'R'} &= \\delta_U + \\delta_I = ${tx(dU, 1)} + ${tx(dI, 1)} = ${tx(d, 1)}\\,\\%`, `\\Delta_${pw ? 'P' : 'R'} &= \\frac{${tx(d, 1)}\\cdot${tx(Y, 2)}}{100} = ${tx(D, 3)}\\unit{${un}}`));
});

add('chyby', 0, 2, 'chyby-neprime', () => {
  const U1 = pick([10, 20, 50]), dif = pick([0.5, 1, 2]), U2 = U1 - dif, d1 = pick([0.02, 0.05, 0.1]), d2 = pick([0.02, 0.05, 0.1]), r = 100 * (d1 + d2) / dif;
  return NU(`Úbytek napětí na vodiči se určí jako rozdíl napětí na začátku (${fmt(U1, 2)} ± ${fmt(d1, 2)}) V a na konci (${fmt(U2, 2)} ± ${fmt(d2, 2)}) V. Jaká je největší <b>relativní</b> chyba úbytku?`, r, r * 0.02, '%',
    'U rozdílu se sčítají absolutní chyby.' + al(`U &= U_1 - U_2 = ${tx(U1, 2)} - ${tx(U2, 2)} = ${tx(dif, 2)}\\unit{V}`, `\\Delta_U &= \\Delta_{U1} + \\Delta_{U2} = ${tx(d1, 2)} + ${tx(d2, 2)} = ${tx(d1 + d2, 2)}\\unit{V}`, `\\delta_U &= \\frac{\\Delta_U}{U}\\cdot100 = \\frac{${tx(d1 + d2, 2)}}{${tx(dif, 2)}}\\cdot100 = ${tx(r, 1)}\\,\\%`) + 'Rozdíl blízkých hodnot chybu výrazně zvětší.');
});

/* ---- rounding ---- */
add('chyby', 0, 3, 'chyby-zapis', () => {
  let x, e, v, d;
  do { const p = pick([-3, -2, -1]); e = +((1.1 + 8.3 * Math.random()) * 10 ** p).toPrecision(3); [v, d] = roundErr(e); x = 5 + 90 * Math.random() } while (d < 1 || Math.abs(+e.toFixed(d) - v) < 1e-9 || Math.abs(+x.toFixed(d) - +x.toFixed(d - 1)) < 1e-9);
  const n = 5, w = (a, b, k) => `(${fmt(a, k)} ± ${b}) V`;
  return SA(`Výpočet dal U = ${fmt(x, n)} V a největší chybu ${fmt(e, Math.max(2, 2 - Math.floor(Math.log10(e))))} V. Který zápis je správný?`, w(x, fmt(v, d), d),
    [w(x, fmt(v, d), d), w(x, fmt(e, d), d), w(x, fmt(v, d), d + 1), w(x, fmt(v, d), d - 1)],
    `Chyba se zaokrouhlí nahoru na 1 platnou číslici, a začíná-li 1 nebo 2, na 2 platné číslice: ${fmt(v, d)} V. Hodnota se zapíše na stejný počet desetinných míst (${d}).`);
});

/* ================= basics of measurement ================= */
add('zaklady', 0, 3, 'zaklady-metody', () => cls([
  ['odpor se vypočítá z napětí a proudu podle Ohmova zákona', 'základní'], ['výkon se vypočítá ze změřeného napětí a proudu podle P = U · I', 'základní'],
  ['úbytek napětí na neznámém rezistoru se porovná s úbytkem na známém', 'srovnávací'], ['stejným ampérmetrem se postupně změří proud známým a neznámým rezistorem a oba údaje se porovnají', 'srovnávací'],
  ['místo rezistoru se zapojí dekáda a nastaví se, aby ampérmetr ukazoval totéž', 'substituční'], ['místo kondenzátoru se zapojí nastavitelný normál a hledá se stejný údaj přístroje', 'substituční'],
  ['voltmetr měří jen odchylku zkoušeného zdroje od přesného zdroje 5 V', 'diferenční'], ['měří se jen odchylka proudu od známého proudu 20 mA', 'diferenční'],
  ['můstek se vyvažuje, dokud galvanometr neukáže nulu', 'nulová'], ['neznámé napětí se vyrovná stejně velkým opačným napětím, proud indikátorem je nulový', 'nulová']
], ['základní', 'srovnávací', 'substituční', 'diferenční', 'nulová'], x => `O jakou měřicí metodu jde: <i>${x}</i>?`, p => `${p[0]} → ${p[1]} metoda`, { keep: true, mq: 'Přiřaď postupu měřicí metodu.' }));

add('zaklady', 0, 2, 'zaklady-metody', () => tfPool([
  ['U diferenční metody se chyba voltmetru uplatní jen na malém rozdílu.', 1, 'Voltmetr měří jen rozdíl proti známé hodnotě. Hlavní vliv má přesnost známé hodnoty.'],
  ['U nulové metody musí mít indikátor přesně kalibrovanou stupnici.', 0, 'Indikátor jen musí spolehlivě ukázat nulu. Důležitá je jeho citlivost.'],
  ['Měření odporu z napětí a proudu je nepřímé měření.', 1, 'Výsledek se dopočítá z jiných naměřených veličin.'],
  ['Přímé měření znamená, že se výsledek vypočítá z definice veličiny.', 0, 'Přímé měření znamená, že se výsledek odečte z přístroje.'],
  ['U substituční metody se neznámá hodnota nahradí nastavitelným normálem.', 1, 'Normál se nastaví tak, aby přístroj ukázal stejný údaj.'],
  ['Přístroj se nesmí používat mimo referenční podmínky.', 0, 'Smí, pokud zůstanou splněné pracovní podmínky. Přibude ale přídavná chyba.'],
  ['Základní chyba přístroje platí za referenčních podmínek.', 1, 'Mimo ně se přičítá přídavná chyba.'],
  ['Dynamická chyba vzniká při měření rychle se měnícího signálu.', 1, 'Přístroj nestačí změnu sledovat.']
]));

add('zaklady', 0, 2, 'zaklady-metody', () => {
  const RN = pick([10, 100, 1000]), UN = +(0.8 + R(12) / 10).toFixed(1), k = 0.4 + R(12) / 10, UX = +(UN * k).toFixed(3), I = UN / RN, RX = RN * UX / UN, U = +(UN + UX + 1.5).toFixed(1);
  return NU(`Ke zdroji ${fmt(U, 1)} V jsou v sérii připojené známý odpor ${RN} Ω, neznámý odpor a předřadný rezistor. Na známém odporu je napětí ${fmt(UN, 1)} V, na neznámém ${fmt(UX, 3)} V. Jak velký je neznámý odpor?`, RX, RX * 0.01, 'Ω',
    'Oběma odpory teče stejný proud. Napětí zdroje se nepoužije, protože část je na předřadném rezistoru.' + al('\\frac{U_X}{R_X} &= \\frac{U_N}{R_N}', `R_X &= R_N\\cdot\\frac{U_X}{U_N} = ${RN}\\cdot\\frac{${tx(UX, 3)}}{${tx(UN, 1)}} = ${tx(RX, 1)}\\unit{Ω}`));
});

const CHAIN = ['měřicí převodník', 'A/D převodník', 'logický obvod', 'indikátor'];
add('zaklady', 0, 1, 'zaklady-pristroj', () => OR('Seřaď bloky číslicového měřicího přístroje od vstupu k výstupu.', CHAIN, 'Měřicí převodník upraví veličinu, A/D převodník ji převede na číslo, logický obvod ho zpracuje a indikátor zobrazí.'));
add('zaklady', 0, 2, 'zaklady-pristroj', () => {
  const i = R(4), dig = CHAIN.map((b, j) => (j === i ? '<b>?</b>' : b)).join(' → ');
  return S(`Který blok chybí ve schématu číslicového přístroje? ${dig}`, CHAIN[i], ['analogový obvod', 'generátor', 'kmitočtový filtr', 'D/A převodník', 'napájecí zdroj'],
    `Celý řetězec: ${CHAIN.join(' → ')}.`);
});
add('zaklady', 0, 2, 'zaklady-pristroj', () => cls([
  ['bočník', 'měřicí převodník'], ['předřadný odpor', 'měřicí převodník'], ['vstupní zesilovač', 'měřicí převodník'], ['měřicí transformátor', 'měřicí převodník'],
  ['stupnice s ručkou', 'indikátor'], ['displej', 'indikátor'], ['obrazovka', 'indikátor'],
  ['obvod, který přiřadí napětí číslo', 'A/D převodník'], ['obvod, který spojitou hodnotu rozdělí na konečný počet úrovní', 'A/D převodník']
], ['měřicí převodník', 'A/D převodník', 'indikátor'], x => `Do kterého bloku přístroje patří: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď část přístroje k bloku.' }));

add('zaklady', 0, 1, 'zaklady-citlivost', () => {
  const XR = pick([30, 60, 120, 300]), N = pick([60, 100, 120, 150]), al0 = Math.round(N * (0.3 + 0.5 * Math.random())), s = N / XR;
  return NU(`Analogový voltmetr má rozsah ${XR} V a stupnici se ${N} dílky. Ručka ukazuje ${al0} dílků. Jaká je citlivost přístroje?`, s, s * 0.01, 'dílku/V',
    al(`S &= \\frac{\\Delta\\alpha}{\\Delta U} = \\frac{${N}}{${XR}} = ${tx(s, 2)}\\unit{dílku/V}`) + 'Okamžitá výchylka se nepoužije, citlivost je na celé rovnoměrné stupnici stejná.');
});

add('zaklady', 0, 2, 'zaklady-signal', () => MT('Přiřaď význam hodnotě signálu.', shuf([
  ['průměr signálu za periodu', 'střední hodnota'], ['stejnosměrné napětí se stejným tepelným účinkem', 'efektivní hodnota'],
  ['rozdíl největší a nejmenší okamžité hodnoty', 'mezivrcholová hodnota'], ['největší okamžitá hodnota', 'maximální hodnota'], ['převrácená hodnota periody', 'kmitočet']]).slice(0, 4),
  'Střední hodnota je stejnosměrná složka, efektivní hodnota (RMS) určuje tepelný účinek, mezivrcholová hodnota je rozkmit.', ['střída']));

add('zaklady', 0, 3, 'zaklady-rms', () => {
  const Um = pick([5, 10, 12, 24]), T = pick([10, 20, 50]), s = pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.8]), t1 = +(s * T).toFixed(1), us = s * Um, ue = Um * Math.sqrt(s);
  return TB(`Napětí má tvar pulzů: ${fmt(t1, 1)} ms má hodnotu ${Um} V, zbytek periody ${T} ms je nulové. Doplň.`, ['Veličina', 'Hodnota'],
    [['střední hodnota [V]', { v: us, tol: us * 0.01 }], ['efektivní hodnota [V]', { v: ue, tol: ue * 0.01 }]],
    al(`s &= \\frac{t_1}{T} = \\frac{${tx(t1, 1)}}{${T}} = ${tx(s, 2)}`, `U_S &= s\\cdot U_m = ${tx(s, 2)}\\cdot${Um} = ${tx(us, 2)}\\unit{V}`, `U_{ef} &= U_m\\sqrt{s} = ${Um}\\cdot\\sqrt{${tx(s, 2)}} = ${tx(ue, 2)}\\unit{V}`));
});

add('zaklady', 0, 3, 'zaklady-rms', () => {
  const us = pick([2, 3, 5, 6]), A = pick([2, 4, 6, 8]), ac = A / Math.SQRT2, ue = Math.hypot(us, ac);
  return TB(`Sinusové napětí kolísá mezi ${fmt(us - A, 0).replace('-', '−')} V a ${us + A} V. Doplň.`, ['Veličina', 'Hodnota'],
    [['mezivrcholová hodnota [V]', { v: 2 * A, tol: 0.01 }], ['střední hodnota [V]', { v: us, tol: 0.01 }], ['efektivní hodnota střídavé složky [V]', { v: ac, tol: ac * 0.01 }], ['celková efektivní hodnota [V]', { v: ue, tol: ue * 0.01 }]],
    al(`U_{pp} &= ${us + A} - ${neg(us - A, 0)} = ${2 * A}\\unit{V}`, `U_S &= \\frac{${us + A} + ${neg(us - A, 0)}}{2} = ${us}\\unit{V}`, `U_{ef,AC} &= \\frac{U_{pp}}{2\\sqrt2} = \\frac{${2 * A}}{2\\sqrt2} = ${tx(ac, 2)}\\unit{V}`, `U_{ef} &= \\sqrt{${us}^2 + ${tx(ac, 2)}^2} = ${tx(ue, 2)}\\unit{V}`));
});

add('zaklady', 0, 2, 'zaklady-signal', () => {
  let I, s;
  do {
    const f = [['obdélník', 1, 'U_m'], ['sinus', Math.SQRT2, 'U_m/\\sqrt2'], ['trojúhelník', Math.sqrt(3), 'U_m/\\sqrt3']];
    I = f.map(([n, k, t]) => { const a = pick([6, 8, 10, 12, 15]); return [`${n}, amplituda ${a} V`, a / k, t] }); s = [...I].sort((a, b) => b[1] - a[1]);
  } while (s[1][1] > 0.93 * s[0][1] || s[0][0].startsWith('obdélník') && Math.random() < 0.6);
  return SA('Všechny signály jsou souměrné kolem nuly, obdélník má střídu 50 %. Který má největší tepelný účinek na stejném odporu?', s[0][0], I.map(x => x[0]),
    'Tepelný účinek určuje efektivní hodnota: ' + I.map(x => `${x[0]}: \\( ${x[2]} = ${tx(x[1], 2)}\\unit{V} \\)`).join('; ') + '.');
});

/* ================= uncertainties ================= */
const KS = { 2: 7, 3: 2.3, 4: 1.7, 5: 1.4, 6: 1.3, 7: 1.3, 8: 1.2, 9: 1.2 };
/* uncertainty rounded up to 2 significant digits → [value, decimals] */
const roundU = u => { const p = Math.floor(Math.log10(u) + 1e-12); let d = 1 - p; const v = Math.ceil(u * 10 ** d - 1e-7) / 10 ** d; if (v >= 10 ** (p + 1) * (1 - 1e-9)) d--; return [v, Math.max(0, d)] };
console.assert([[0.03172, '0.032'], [0.0108, '0.011'], [0.8, '0.80'], [0.0998, '0.10'], [3.41, '3.5']].every(([u, t]) => { const [v, d] = roundU(u); return v.toFixed(d) === t }), 'roundU');

add('nejistoty', 0, 2, 'nejistoty-b', () => cls([
  ['rozptyl deseti opakovaných odečtů napětí', 'typ A'], ['náhodné kolísání údaje při opakování', 'typ A'], ['směrodatná odchylka průměru z 20 měření', 'typ A'],
  ['chyba přístroje udaná výrobcem', 'typ B'], ['nejistota etalonu z kalibračního listu', 'typ B'], ['rozlišení displeje', 'typ B'], ['vlastní ohřev měřeného rezistoru', 'typ B'], ['nepřesná hodnota použité konstanty', 'typ B']
], ['typ A', 'typ B'], x => `Do které nejistoty patří: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď zdroj typu nejistoty.' }));

add('nejistoty', 0, 2, 'nejistoty-c', () => tfPool([
  ['Větším počtem měření jde kombinovanou nejistotu zmenšit pod nejistotu typu B.', 0, 'Klesá jen typ A. Typ B zůstane stejný a tvoří spodní mez.'],
  ['Kombinovaná nejistota je součtem nejistot typu A a typu B.', 0, 'Sčítají se jejich druhé mocniny a výsledek se odmocní.'],
  ['Když přístroj při opakování ukazuje stále stejnou hodnotu, je nejistota typu A nulová.', 1, 'Údaje nemají žádný rozptyl. Zbývá nejistota typu B.'],
  ['Rozšířená nejistota má stejnou jednotku jako měřená veličina.', 1, 'Koeficient rozšíření je bez jednotky.'],
  ['Koeficient rozšíření 2 odpovídá pravděpodobnosti asi 95 %.', 1, 'Koeficient 1 odpovídá 68 %, koeficient 3 odpovídá 99,7 %.'],
  ['Výsledky dvou měření jsou kompatibilní jen tehdy, když mají stejnou nejistotu.', 0, 'Stačí, když se jejich intervaly překrývají nebo dotýkají.'],
  ['Záporný koeficient citlivosti nejistotu výsledku zmenšuje.', 0, 'Koeficient se umocňuje na druhou, takže na znaménku nezáleží.'],
  ['Pro méně než 10 měření se nejistota typu A násobí koeficientem větším než 1.', 1, 'Z malého počtu měření je odhad rozptylu nespolehlivý.']
]));

add('nejistoty', 0, 4, 'nejistoty-a', () => {
  let x, m, s, n;
  do { n = 3 + R(4); const b = 200 + R(700); x = Array.from({ length: n }, () => b + R(13) - 6); m = x.reduce((a, c) => a + c, 0) / n; s = Math.sqrt(x.reduce((a, c) => a + (c - m) ** 2, 0) / n / (n - 1)) } while (m % 1 || s < 0.8);
  const q = x.reduce((a, c) => a + (c - m) ** 2, 0), u = KS[n] * s;
  return TB(`Napětí bylo změřeno ${n}krát [mV]: ${x.join('; ')}. Koeficient pro ${n} měření je k<sub>s</sub> = ${fmt(KS[n], 1)}. Doplň.`, ['Veličina', 'Hodnota'],
    [['průměr [mV]', { v: m, tol: 0.05 }], ['směrodatná odchylka průměru [mV]', { v: s, tol: s * 0.02 }], ['nejistota typu A [mV]', { v: u, tol: u * 0.03 }]],
    al(`\\bar{U} &= ${tx(m, 0)}\\unit{mV}`, `\\textstyle\\sum (U_i - \\bar{U})^2 &= ${q}\\unit{mV^2}`, `s_{\\bar{U}} &= \\sqrt{\\frac{${q}}{${n}\\cdot${n - 1}}} = ${tx(s, 2)}\\unit{mV}`, `u_A(U) &= k_s\\cdot s_{\\bar{U}} = ${tx(KS[n], 1)}\\cdot${tx(s, 2)} = ${tx(u, 2)}\\unit{mV}`) + `Odchylky od průměru: ${x.map(c => (c < m ? '−' : '') + Math.abs(c - m)).join('; ')} mV.`);
});

add('nejistoty', 0, 1, 'nejistoty-c', () => MT('Přiřaď koeficientu rozšíření pravděpodobnost.', [['1', '68 %'], ['2', '95 %'], ['2,58', '99 %'], ['3', '99,7 %']],
  'Čím větší koeficient, tím širší interval a tím větší pravděpodobnost, že v něm hodnota leží.', ['50 %']));

add('nejistoty', 0, 1, 'nejistoty-b', () => {
  const D = [['rovnoměrné', '√3', 'běžný číslicový multimetr'], ['normální', '2', 'etalon nebo velmi přesný přístroj'], ['trojúhelníkové', '√6', 'výrobek vyspělé technologie']];
  return Math.random() < 0.5 ? MT('Přiřaď rozdělení chyb koeficient χ, kterým se dělí největší chyba.', D.map(d => [d[0], d[1]]), 'Rovnoměrné rozdělení má v mezích všechny chyby stejně pravděpodobné, proto má nejmenší dělitel a největší nejistotu.', ['3'])
    : (d => SA(`Jakým koeficientem χ se dělí největší chyba, když jde o: <i>${d[2]}</i>?`, d[1], ['√3', '2', '√6', '3'], `Používá se ${d[0]} rozdělení, χ = ${d[1]}.`, { keep: true }))(pick(D));
});

add('nejistoty', 0, 4, 'nejistoty-b', () => {
  const m = meter(), u = 1000, uB = m.err / Math.sqrt(3);
  return NU(mTxt(m) + ' Jaká je standardní nejistota typu B?', uB * u, uB * u * 0.02, 'mV',
    al(`\\Delta_{max} &= \\frac{\\delta_M U_M}{100} + d\\cdot\\text{rozlišení}`, `&= ${tx(m.dM * m.X / 100 * u, 2)} + ${m.d}\\cdot${tx(m.res * u, 1)} = ${tx(m.err * u, 2)}\\unit{mV}`, `u_B(U) &= \\frac{\\Delta_{max}}{\\sqrt3} = \\frac{${tx(m.err * u, 2)}}{\\sqrt3} = ${tx(uB * u, 2)}\\unit{mV}`));
});

add('nejistoty', 0, 4, 'nejistoty-priklad', () => {
  const IR = pick([20, 200]), I = +(IR * (0.3 + 0.6 * Math.random())).toFixed(2), dM = pick([0.1, 0.2, 0.5]), dR = pick([0.02, 0.05, 0.1]), D = (dM * I + dR * IR) / 100, uB = D / Math.sqrt(3), uA = +(uB * (0.3 + 1.2 * Math.random())).toFixed(3), uC = Math.hypot(uA, uB);
  return TB(`Z 12 měření proudu vyšel průměr ${fmt(I, 2)} mA a nejistota typu A ${fmt(uA, 3)} mA. Ampérmetr má na rozsahu ${IR} mA chybu ±(${fmt(dM, 1)} % z údaje + ${fmt(dR, 2)} % z rozsahu). Doplň hodnoty, rozšířenou nejistotu pro pravděpodobnost 95 %.`, ['Veličina', 'Hodnota'],
    [['největší chyba přístroje [mA]', { v: D, tol: D * 0.02 }], ['nejistota typu B [mA]', { v: uB, tol: uB * 0.03 }], ['kombinovaná nejistota [mA]', { v: uC, tol: uC * 0.03 }], ['rozšířená nejistota [mA]', { v: 2 * uC, tol: 2 * uC * 0.03 }]],
    al('\\Delta_{max} &= \\frac{\\delta_M I_M + \\delta_R I_R}{100}', `&= \\frac{${tx(dM, 1)}\\cdot${tx(I, 2)} + ${tx(dR, 2)}\\cdot${IR}}{100} = ${tx(D, 4)}\\unit{mA}`, `u_B(I) &= \\frac{\\Delta_{max}}{\\sqrt3} = ${tx(uB, 4)}\\unit{mA}`, `u_C(I) &= \\sqrt{${tx(uA, 3)}^2 + ${tx(uB, 4)}^2} = ${tx(uC, 4)}\\unit{mA}`, `U(I) &= 2\\cdot${tx(uC, 4)} = ${tx(2 * uC, 4)}\\unit{mA}`) + 'Měření je 10 a víc, koeficient \\( k_s \\) se nepoužije.');
});

add('nejistoty', 0, 1, 'nejistoty-postup', () => OR('Seřaď postup určení nejistoty přímého měření.',
  ['spočítat průměr naměřených hodnot', 'určit nejistotu typu A z rozptylu a typu B z chyby přístroje', 'sloučit obě přes druhé mocniny', 'vynásobit koeficientem rozšíření', 'zaokrouhlit nejistotu a podle ní hodnotu'],
  'Zaokrouhluje se až na konci, nejdřív nejistota na 2 platné číslice, potom hodnota na stejný řád.'));

add('nejistoty', 0, 3, 'nejistoty-zapis', () => {
  let x, u, v, d;
  do { u = +((1.05 + 8.7 * Math.random()) * 10 ** pick([-2, -1])).toPrecision(3); [v, d] = roundU(u); x = 5 + 90 * Math.random() } while (d < 2 || Math.abs(u - v) < 1e-9 || +x.toFixed(d) === +x.toFixed(d - 1));
  const w = (a, b, k) => `(${fmt(a, k)} ± ${b}) V`, o1 = fmt(roundErr(u)[0], roundErr(u)[1]), t = fmt(v, d);
  const bad = [w(x, fmt(u, d + 1), d), w(x, t, d + 1), w(x, t, d - 1), w(x, fmt(u, d + 1), d + 1)];
  if (o1 !== t) bad.push(w(x, o1, d));
  return S(`Výpočet dal U = ${fmt(x, 5)} V a rozšířenou nejistotu ${fmt(u, d + 1)} V. Který zápis je správný?`, w(x, t, d), bad,
    `Nejistota se zaokrouhlí nahoru na 2 platné číslice: ${t} V. Hodnota se zapíše na stejný počet desetinných míst (${d}).`);
});

const LAW = [['P = U \\cdot I', [['napětí U', 'I'], ['proud I', 'U']]], ['R = U/I', [['napětí U', '1/I'], ['proud I', '−U/I²']]], ['P = R \\cdot I^2', [['odpor R', 'I²'], ['proud I', '2·R·I']]], ['P = U^2/R', [['napětí U', '2·U/R'], ['odpor R', '−U²/R²']]]];
add('nejistoty', 0, 3, 'nejistoty-neprime', () => {
  const [f, p] = pick(LAW), i = R(2);
  return S(`Výsledek se počítá podle \\( ${f} \\). Jaký je koeficient citlivosti pro ${p[i][0]}?`, p[i][1], [p[1 - i][1], ...LAW.flatMap(l => l[1].map(k => k[1]))],
    `Koeficient citlivosti je parciální derivace výsledku podle dané veličiny. Druhá veličina se bere jako konstanta: ${p[i][1]}.`);
});

add('nejistoty', 0, 4, 'nejistoty-neprime', () => {
  const pw = Math.random() < 0.5, U = pick([5, 10, 12, 24]), I = pick([0.1, 0.2, 0.25, 0.5]), uU = +(U * pick([0.001, 0.002, 0.004])).toFixed(3), uI = +(I * pick([0.002, 0.004, 0.008])).toFixed(4);
  const Y = pw ? U * I : U / I, a = pw ? I * uU : uU / I, b = pw ? U * uI : U / I / I * uI, uC = Math.hypot(a, b), un = pw ? 'W' : 'Ω', y = pw ? 'P' : 'R', d = pw ? 5 : 3;
  return TB(`Napětí U = ${U} V má kombinovanou nejistotu ${fmt(uU, 3)} V, proud I = ${fmt(I, 2)} A má ${fmt(uI, 4)} A. Urči ${pw ? 'výkon P = U · I' : 'odpor R = U / I'} a jeho nejistoty pro 95 %.`, ['Veličina', 'Hodnota'],
    [[`${pw ? 'výkon' : 'odpor'} [${un}]`, { v: Y, tol: Y * 0.002 }], [`kombinovaná nejistota [${un}]`, { v: uC, tol: uC * 0.03 }], [`rozšířená nejistota [${un}]`, { v: 2 * uC, tol: 2 * uC * 0.03 }]],
    al(pw ? `P &= U\\cdot I = ${tx(Y, 2)}\\unit{W}` : `R &= \\frac{U}{I} = ${tx(Y, 1)}\\unit{Ω}`,
      pw ? `A_U\\,u_C(U) &= I\\cdot u_C(U) = ${tx(a, d)}\\unit{W}` : `A_U\\,u_C(U) &= \\frac{u_C(U)}{I} = ${tx(a, d)}\\unit{Ω}`,
      pw ? `A_I\\,u_C(I) &= U\\cdot u_C(I) = ${tx(b, d)}\\unit{W}` : `A_I\\,u_C(I) &= \\frac{U}{I^2}\\,u_C(I) = ${tx(b, d)}\\unit{Ω}`,
      `u_C(${y}) &= \\sqrt{${tx(a, d)}^2 + ${tx(b, d)}^2}`, `&= ${tx(uC, d)}\\unit{${un}}`, `U(${y}) &= 2\\cdot u_C(${y}) = ${tx(2 * uC, d)}\\unit{${un}}`));
});

add('nejistoty', 0, 2, 'nejistoty-bilance', () => {
  const U = pick([5, 12, 24]), I = pick([0.2, 0.5, 2]);let ru, ri;
  do { ru = pick([0.05, 0.1, 0.2, 0.4, 0.8]); ri = pick([0.05, 0.1, 0.2, 0.4, 0.8]) } while (ru === ri);
  const a = U * I * ru / 100, b = U * I * ri / 100, r = ['přesnější voltmetr', 'přesnější ampérmetr'];
  return SA(`Výkon P = U · I se určuje z napětí ${U} V s nejistotou ${fmt(U * ru / 100 * 1000, 1)} mV a proudu ${fmt(I, 1)} A s nejistotou ${fmt(I * ri / 100 * 1000, 2)} mA. Co nejvíc zmenší nejistotu výkonu?`, r[ru > ri ? 0 : 1], [...r, 'obojí stejně'],
    'Porovnávají se příspěvky, ne samotné nejistoty.' + al(`A_U\\,u_C(U) &= I\\cdot u_C(U) = ${tx(a * 1000, 2)}\\unit{mW}`, `A_I\\,u_C(I) &= U\\cdot u_C(I) = ${tx(b * 1000, 2)}\\unit{mW}`), { keep: true });
});

add('nejistoty', 0, 3, 'nejistoty-kompatibilita', () => {
  const pr = [['A', 'B'], ['A', 'C'], ['B', 'C']];let D, ok;
  const f = () => { const b = 1000 * (1 + R(9)); return ['A', 'B', 'C'].map(n => [n, b + R(41) - 20, pick([3, 5, 8, 12, 20])]) };
  do { D = f(); ok = pr.filter(([a, b]) => { const p = D.find(d => d[0] === a), q = D.find(d => d[0] === b); return Math.abs(p[1] - q[1]) <= p[2] + q[2] }) } while (ok.length < 1 || ok.length > 2);
  const t = ([a, b]) => `${a} a ${b}`, g = x => fmt(x / 100, 2);
  return M(`Stejné napětí změřily tři voltmetry: ${D.map(d => `${d[0]}: (${g(d[1])} ± ${g(d[2])}) V`).join('; ')}. Které dvojice výsledků jsou kompatibilní?`, ok.map(t), pr.filter(p => !ok.includes(p)).map(t),
    'Intervaly: ' + D.map(d => `${d[0]}: ${g(d[1] - d[2])} až ${g(d[1] + d[2])} V`).join('; ') + '. Kompatibilní jsou ty, které se překrývají nebo dotýkají.');
});

add('nejistoty', 0, 1, 'nejistoty-zdroje', () => {
  const k = pick([2, 3]), u = pick([0.02, 0.05, 0.1, 0.4]), U = k * u, Rn = pick([10, 100, 1000]);
  return NU(`Certifikát normálu ${Rn} Ω uvádí rozšířenou nejistotu ${fmt(U, 2)} Ω pro k<sub>r</sub> = ${k}. Jakou standardní nejistotu dosadíš do zákona šíření nejistot?`, u, u * 0.01, 'Ω',
    al(`u_C(R) &= \\frac{U(R)}{k_r} = \\frac{${tx(U, 2)}}{${k}} = ${tx(u, 2)}\\unit{Ω}`) + 'Nedělí se \\( \\sqrt3 \\), protože nejde o největší chybu, ale o rozšířenou nejistotu.');
});

add('nejistoty', 0, 2, 'nejistoty-zdroje', () => {
  const D = pick([6, 9, 12, 15]), u2 = pick([2, 3, 4, 6]), u1 = D / Math.sqrt(3), u = Math.hypot(u1, u2);
  return NU(`Největší chyba voltmetru je ${D} mV. Vliv přívodů má standardní nejistotu ${u2} mV a je na chybě voltmetru nezávislý. Jaká je celková nejistota typu B?`, u, u * 0.02, 'mV',
    al(`u_{B1} &= \\frac{\\Delta_{max}}{\\sqrt3} = \\frac{${D}}{\\sqrt3} = ${tx(u1, 2)}\\unit{mV}`, `u_B(U) &= \\sqrt{u_{B1}^2 + u_{B2}^2}`, `&= \\sqrt{${tx(u1, 2)}^2 + ${u2}^2} = ${tx(u, 2)}\\unit{mV}`) + 'Nejistota přívodů už je standardní, znovu se nedělí.');
});

add('nejistoty', 0, 2, 'nejistoty-pocet', () => {
  const a = Math.random() < 0.5;
  return M(`Nejistota typu ${a ? 'A je mnohem větší než typu B' : 'B je mnohem větší než typu A'}. Co kombinovanou nejistotu výrazně zmenší?`,
    a ? ['víc opakovaných měření', 'omezení rušení, které údaj rozkmitává', 'průměr z delší série odečtů'] : ['přesnější přístroj', 'menší rozsah, do kterého se hodnota ještě vejde', 'přístroj s menší chybou z údaje'],
    a ? ['přesnější přístroj se stejným rozptylem údajů', 'větší koeficient rozšíření', 'zápis výsledku na víc míst'] : ['víc opakovaných měření', 'větší koeficient rozšíření', 'zápis výsledku na víc míst'],
    a ? 'Typ A klesá s počtem měření a s menším rozptylem údajů.' : 'Typ B závisí na chybě přístroje, opakování ho nezmění.', { n: 4 });
});

/* ================= method error ================= */
const VZ = 'voltmetr u zátěže', AZ = 'ampérmetr u zátěže';
/* measuring circuit without values: voltmeter at the load, or ammeter at the load */
const uiFig = vz => { const xv = vz ? 200 : 120, xa = vz ? 100 : 175;
  return `<svg class="sch" viewBox="10 14 310 160" width="300" role="img" aria-label="Zdroj, ampérmetr A, voltmetr V a měřený odpor"><path class="sch-w" d="M40 80V40H${xa}M${xa + 40} 40H290V80M290 120V160H40V120M${xv} 40V80M${xv} 120V160"/><use href="#sch-vsrc" x="40" y="80"/><use href="#sch-meter" x="${xa}" y="40" transform="rotate(-90 ${xa} 40)"/><text x="${xa + 20}" y="44" text-anchor="middle">A</text><use href="#sch-meter" x="${xv}" y="80"/><text x="${xv}" y="104" text-anchor="middle">V</text><use href="#sch-res" x="290" y="80"/><text class="sch-tag" x="270" y="104" text-anchor="end">R<tspan dy="3" font-size="11">X</tspan></text><g class="sch-n"><circle cx="${xv}" cy="40" r="2.6"/><circle cx="${xv}" cy="160" r="2.6"/></g></svg>` };
const ohm = r => r >= 1e6 ? fmt(r / 1e6, 0) + ' MΩ' : r >= 1000 ? fmt(r / 1000, r % 1000 ? 1 : 0) + ' kΩ' : fmt(r, r < 1 ? 2 : 0) + ' Ω';

add('chybaMetody', 0, 3, 'chyba-metody-zapojeni', () => {
  const vz = Math.random() < 0.5;
  const good = vz ? ['Ampérmetr měří i proud voltmetru.', 'Voltmetr měří přesně napětí na odporu.', 'Vypočtený odpor je menší než správný.', 'Zapojení se hodí pro malé odpory.', 'Ve vypočteném výkonu je i spotřeba voltmetru.']
    : ['Voltmetr měří i úbytek na ampérmetru.', 'Ampérmetr měří přesně proud odporem.', 'Vypočtený odpor je větší než správný.', 'Zapojení se hodí pro velké odpory.', 'Ve vypočteném výkonu je i spotřeba ampérmetru.'];
  const bad = vz ? ['Voltmetr měří i úbytek na ampérmetru.', 'Vypočtený odpor je větší než správný.', 'Zapojení se hodí pro velké odpory.', 'Vypočtený výkon je menší než správný.'] : ['Ampérmetr měří i proud voltmetru.', 'Vypočtený odpor je menší než správný.', 'Zapojení se hodí pro malé odpory.', 'Vypočtený výkon je menší než správný.'];
  return M(`Odpor a výkon se počítají přímo z údajů přístrojů. Co platí pro toto zapojení?<br>${uiFig(vz)}`, good, bad,
    vz ? 'Voltmetr je přímo u zátěže: \\( I_M = I_X + I_V \\), proto \\( R_M = U_M/I_M \\) vyjde menší.' : 'Ampérmetr je přímo u zátěže: \\( U_M = U_X + U_A \\), proto \\( R_M = U_M/I_M \\) vyjde větší.', { n: 5 });
});

add('chybaMetody', 0, 3, 'chyba-metody-volba', () => {
  const RA = pick([0.1, 1, 10]), RV = pick([1e5, 1e6, 1e7]), b = Math.sqrt(RA * RV), vz = Math.random() < 0.5, R0 = b * (vz ? pick([0.01, 0.03, 0.1]) : pick([10, 30, 100])), RX = +R0.toPrecision(1);
  const eV = 100 * RX / (RX + RV), eA = 100 * RA / RX, f = x => tx(x, x < 0.01 ? 5 : 3);
  return SA(`Měříš odpor přibližně ${ohm(RX)}. Ampérmetr má vnitřní odpor ${fmt(RA, RA < 1 ? 1 : 0)} Ω, voltmetr ${ohm(RV)}. Které zapojení má menší chybu metody?`, vz ? VZ : AZ, [VZ, AZ, 'obě stejnou'],
    'Velikosti chyb:' + al(`\\text{${VZ}: } & \\frac{R_X}{R_X + R_V}\\cdot100 = ${f(eV)}\\,\\%`, `\\text{${AZ}: } & \\frac{R_A}{R_X}\\cdot100 = ${f(eA)}\\,\\%`), { keep: true });
});

add('chybaMetody', 0, 4, 'chyba-metody-odpor', () => {
  const RV = pick([100, 200, 1000]), RX = RV * (0.03 + 0.12 * Math.random()), U = pick([5, 8, 10, 12]), I = +(U / RX + U / RV).toFixed(4), RM = U / I, X = U / (I - U / RV), D = RM - X, d = D / X * 100;
  return TB(`Voltmetr s vnitřním odporem ${ohm(RV * 1000)} je připojený přímo k měřenému odporu a ukazuje ${fmt(U, 2)} V. Ampérmetr před ním ukazuje ${fmt(I, 4)} mA. Doplň, chyby se znaménkem.`, ['Veličina', 'Hodnota'],
    [['odpor z údajů přístrojů [kΩ]', { v: RM, tol: RM * 0.003 }], ['správný odpor [kΩ]', { v: X, tol: X * 0.003 }], ['relativní chyba metody [%]', { v: d, tol: Math.abs(d) * 0.04 }]],
    al(`R_M &= \\frac{U_M}{I_M} = \\frac{${tx(U, 2)}}{${tx(I, 4)}} = ${tx(RM, 2)}\\unit{kΩ}`, `I_V &= \\frac{U_M}{R_V} = \\frac{${tx(U, 2)}}{${RV}} = ${tx(U / RV, 4)}\\unit{mA}`, `R_X &= \\frac{U_M}{I_M - I_V} = ${tx(X, 2)}\\unit{kΩ}`, `\\delta_M &= \\frac{R_M - R_X}{R_X}\\cdot100 = ${tx(d, 1)}\\,\\%`) + 'Napětí ve voltech a proud v miliampérech dají odpor v kiloohmech.');
});

add('chybaMetody', 0, 3, 'chyba-metody-odpor', () => {
  const RA = pick([0.5, 1, 2, 5]), RX = RA * (8 + R(40)), I = pick([0.05, 0.1, 0.2]), U = +((RX + RA) * I).toFixed(3), RM = U / I, d = RA / RX * 100;
  return TB(`Ampérmetr s vnitřním odporem ${fmt(RA, 1)} Ω je přímo v sérii s měřeným odporem a ukazuje ${fmt(I * 1000, 0)} mA. Voltmetr před nimi má vnitřní odpor 10 MΩ a ukazuje ${fmt(U, 3)} V. Doplň, chyby se znaménkem.`, ['Veličina', 'Hodnota'],
    [['odpor z údajů přístrojů [Ω]', { v: RM, tol: RM * 0.003 }], ['správný odpor [Ω]', { v: RX, tol: RX * 0.003 }], ['relativní chyba metody [%]', { v: d, tol: d * 0.04 }]],
    al(`R_M &= \\frac{U_M}{I_M} = \\frac{${tx(U, 3)}}{${tx(I, 2)}} = ${tx(RM, 1)}\\unit{Ω}`, `R_X &= R_M - R_A = ${tx(RM, 1)} - ${tx(RA, 1)} = ${tx(RX, 1)}\\unit{Ω}`, `\\delta_M &= \\frac{R_M - R_X}{R_X}\\cdot100 = +${tx(d, 2)}\\,\\%`) + 'Odpor voltmetru se nepoužije. Proud voltmetru ampérmetrem v tomto zapojení neteče.');
});

add('chybaMetody', 0, 4, 'chyba-metody-vykon', () => {
  const vz = Math.random() < 0.5, U = pick([12, 24, 48]), I = vz ? pick([0.02, 0.05, 0.1]) : pick([0.5, 1, 2]), RV = pick([10, 20, 50]) * 1000, RA = pick([0.05, 0.1, 0.2]), PM = U * I, D = vz ? U * U / RV : RA * I * I, P = PM - D, d = D / P * 100;
  return TB(`${uiFig(vz)}<br>Voltmetr ukazuje ${U} V a má vnitřní odpor ${ohm(RV)}. Ampérmetr ukazuje ${fmt(I, 2)} A a má vnitřní odpor ${fmt(RA, 2)} Ω. Urči výkon odporu a chybu metody.`, ['Veličina', 'Hodnota'],
    [['výkon z údajů přístrojů [W]', { v: PM, tol: PM * 0.002 }], ['absolutní chyba metody [W]', { v: D, tol: D * 0.03 }], ['relativní chyba metody [%]', { v: d, tol: d * 0.04 }]],
    al(`P_M &= U_M\\cdot I_M = ${U}\\cdot${tx(I, 2)} = ${tx(PM, 2)}\\unit{W}`, vz ? `\\Delta_M &= \\frac{U_M^2}{R_V} = \\frac{${U}^2}{${RV / 1000}\\cdot10^3} = ${tx(D, 4)}\\unit{W}` : `\\Delta_M &= R_A\\cdot I_M^2 = ${tx(RA, 2)}\\cdot${tx(I, 1)}^2 = ${tx(D, 4)}\\unit{W}`, `P_X &= P_M - \\Delta_M = ${tx(P, 3)}\\unit{W}`, `\\delta_M &= \\frac{\\Delta_M}{P_X}\\cdot100 = +${tx(d, 2)}\\,\\%`) + `Použije se jen odpor ${vz ? 'voltmetru' : 'ampérmetru'}, protože je přímo u zátěže.`);
});

add('chybaMetody', 0, 2, 'chyba-metody-zapojeni', () => cls([
  ['odpor, voltmetr u zátěže', 'záporná'], ['odpor, ampérmetr u zátěže', 'kladná'], ['výkon zátěže, voltmetr u zátěže', 'kladná'], ['výkon zátěže, ampérmetr u zátěže', 'kladná'], ['napětí zdroje s vnitřním odporem, měřené voltmetrem', 'záporná'], ['proud, do obvodu se zapojil ampérmetr', 'záporná']
], ['kladná', 'záporná'], x => `Jaké znaménko má chyba metody: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď měření znaménko chyby metody.' }));

add('chybaMetody', 0, 2, 'chyba-metody-odpory', () => tfPool([
  ['Ideální voltmetr má nulový vnitřní odpor.', 0, 'Má nekonečný vnitřní odpor, aby jím netekl proud.'],
  ['Ideální ampérmetr má nulový vnitřní odpor.', 1, 'Nevzniká na něm pak žádný úbytek napětí.'],
  ['Chyba metody zmizí, když použijeme přístroje s menší chybou údaje.', 0, 'Závisí na vnitřních odporech a zapojení, ne na přesnosti údaje.'],
  ['Chybu metody jde výpočtem odstranit, když známe vnitřní odpor přístroje.', 1, 'Je soustavná, takže se spočítá a odečte.'],
  ['Průměr z více měření chybu metody zmenší.', 0, 'Chyba metody je soustavná, v průměru zůstane celá.'],
  ['Výkon vypočtený z údajů přístrojů je bez opravy vždy větší než výkon zátěže.', 1, 'Obsahuje i spotřebu voltmetru nebo ampérmetru.'],
  ['Chyba metody se má započítat do nejistoty místo toho, aby se odečetla.', 0, 'Známá soustavná chyba se odečte, nejistota se počítá z opraveného výsledku.'],
  ['Větší vnitřní odpor voltmetru znamená menší chybu metody.', 1, 'Voltmetrem teče menší proud.']
]));

add('chybaMetody', 0, 2, 'chyba-metody-volba', () => {
  const [RA, RV] = pick([[1, 1e6], [0.1, 1e7], [10, 1e5], [4, 1e6], [0.4, 1e7], [10, 1e7], [1, 1e4]]), b = Math.sqrt(RA * RV);
  return NU(`Ampérmetr má vnitřní odpor ${fmt(RA, RA < 1 ? 1 : 0)} Ω a voltmetr ${ohm(RV)}. Při jakém měřeném odporu mají obě zapojení přibližně stejně velkou chybu metody?`, b, b * 0.02, 'Ω',
    al(`R_X &\\approx \\sqrt{R_A\\cdot R_V} = ${tx(b, 0)}\\unit{Ω}`) + 'Pro menší odpory je lepší voltmetr u zátěže, pro větší ampérmetr u zátěže.');
});

add('chybaMetody', 0, 3, 'chyba-metody-odpory', () => {
  const U0 = pick([5, 10, 12, 20]), Ri = pick([10, 20, 50, 100, 200]), RV = pick([200, 1000, 2000, 10000]), U = U0 * RV / (Ri + RV), d = (U / U0 - 1) * 100;
  return TB(`Zdroj má napětí naprázdno ${U0} V a vnitřní odpor ${Ri} kΩ. Měří se voltmetrem s vnitřním odporem ${ohm(RV * 1000)}. Co voltmetr ukáže a jaká je chyba metody se znaménkem?`, ['Veličina', 'Hodnota'],
    [['údaj voltmetru [V]', { v: U, tol: U * 0.002 }], ['relativní chyba metody [%]', { v: d, tol: Math.abs(d) * 0.05 }]],
    al(`U_M &= U_0\\cdot\\frac{R_V}{R_i + R_V} = ${U0}\\cdot\\frac{${RV}}{${Ri} + ${RV}} = ${tx(U, 3)}\\unit{V}`, `\\delta_M &= \\frac{U_M - U_0}{U_0}\\cdot100 = ${tx(d, 2)}\\,\\%`));
});

add('chybaMetody', 0, 2, 'chyba-metody-odpory', () => {
  const U = pick([1.5, 3, 5]), RZ = pick([10, 20, 47, 100]), RA = pick([0.5, 1, 2, 5]), I0 = U / RZ * 1000, I = U / (RZ + RA) * 1000;
  return NU(`Ke zdroji ${fmt(U, 1)} V se zanedbatelným vnitřním odporem je připojený rezistor ${RZ} Ω. Do obvodu se zapojí ampérmetr s vnitřním odporem ${fmt(RA, 1)} Ω. O kolik miliampér se údaj liší od původního proudu? Uveď znaménko.`, I - I0, Math.abs(I - I0) * 0.04, 'mA',
    al(`I_X &= \\frac{U}{R} = ${tx(I0, 2)}\\unit{mA}`, `I_M &= \\frac{U}{R + R_A} = ${tx(I, 2)}\\unit{mA}`, `\\Delta_M &= I_M - I_X = ${tx(I - I0, 2)}\\unit{mA}`));
});

add('chybaMetody', 0, 2, 'chyba-metody-zapojeni', () => MT('Přiřaď veličině, na čem závisí.', shuf([
  ['proud voltmetru', 'napětí a odpor voltmetru'], ['úbytek na ampérmetru', 'proud a odpor ampérmetru'], ['chyba výkonu s voltmetrem u zátěže', 'druhá mocnina napětí a odpor voltmetru'], ['chyba výkonu s ampérmetrem u zátěže', 'druhá mocnina proudu a odpor ampérmetru']]),
  'Platí \\( I_V = U/R_V \\), \\( U_A = R_A I \\), spotřeba voltmetru \\( U^2/R_V \\) a ampérmetru \\( R_A I^2 \\).', ['odpor voltmetru i ampérmetru']));

/* ================= A/D and D/A conversion ================= */
const ADT = ['paralelní', 'postupná aproximace', 'dvojí integrace', 'sigma-delta'];
const bin = (n, N) => n.toString(2).padStart(N, '0');

add('adPrevod', 0, 1, 'ad-prevod-kroky', () => OR('Seřaď kroky A/D převodu od vstupu k výstupu.', ['odstranění vysokých kmitočtů dolní propustí', 'odebrání vzorku a jeho podržení', 'zaokrouhlení na nejbližší úroveň', 'zápis čísla úrovně binárním kódem'],
  'Filtr musí být před vzorkováním, protože aliasing už potom nejde odstranit. Následuje vzorkování, kvantování a kódování.'));

add('adPrevod', 0, 2, 'ad-prevod-kroky', () => cls([
  ['vznikne aliasing', 'vzorkování'], ['odeberou se hodnoty v pravidelných okamžicích', 'vzorkování'], ['pracuje obvod sample & hold', 'vzorkování'],
  ['hodnota se zaokrouhlí na nejbližší úroveň', 'kvantování'], ['vznikne chyba nejvýš poloviny kroku', 'kvantování'], ['spojitá velikost napětí se rozdělí na konečný počet úrovní', 'kvantování'],
  ['číslo úrovně se zapíše jako binární slovo', 'kódování'], ['výsledkem jsou bity na výstupu', 'kódování']
], ['vzorkování', 'kvantování', 'kódování'], x => `Ke kterému kroku A/D převodu patří: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď popis kroku A/D převodu.' }));

add('adPrevod', 0, 3, 'ad-prevod-vzorkovani', () => {
  let fs, f, k, a;
  do { fs = pick([8, 10, 20, 48, 50, 100]); f = +(fs * (0.55 + 1.9 * Math.random())).toFixed(0); k = Math.round(f / fs); a = Math.abs(f - k * fs) } while (a < 0.05 * fs || a > 0.45 * fs);
  return NU(`Sinusový signál ${f} kHz se vzorkuje kmitočtem ${fs} kHz bez antialiasingového filtru. Jaký kmitočet se objeví ve vzorcích?`, a, 0.01, 'kHz',
    `Nejbližší násobek vzorkovacího kmitočtu je ${k} · ${fs} = ${k * fs} kHz.` + al(`f_a &= |f - k\\cdot f_{vz}| = |${f} - ${k * fs}| = ${a}\\unit{kHz}`));
});

add('adPrevod', 0, 2, 'ad-prevod-vzorkovani', () => {
  const f = pick([3, 4, 5, 8, 12, 20]), h = pick([3, 5]), m = f * h;
  return S(`Signál má základní kmitočet ${f} kHz a jeho nejvyšší harmonická je ${h}. Který vzorkovací kmitočet splní vzorkovací teorém?`, `${2 * m + pick([2, 5, 10])} kHz`, [`${2 * m} kHz`, `${m} kHz`, `${2 * f + 1} kHz`, `${Math.round(1.5 * m)} kHz`],
    `Rozhoduje nejvyšší kmitočet ${h} · ${f} = ${m} kHz. Vzorkovací kmitočet musí být <b>vyšší</b> než ${2 * m} kHz, rovnost nestačí.`);
});

add('adPrevod', 0, 2, 'ad-prevod-vzorkovani', () => M('Co pomůže proti aliasingu?', ['analogová dolní propust před vzorkovačem', 'vyšší vzorkovací kmitočet', 'omezení pásma signálu před převodem'],
  ['převodník s více bity', 'číslicová dolní propust až po vzorkování', 'menší rozsah vstupu', 'průměrování výsledných kódů', 'přesnější referenční napětí'], 'Aliasing vzniká při vzorkování. Po něm už falešný kmitočet nejde odlišit od skutečného a počet bitů na něj nemá vliv.', { n: 5 }));

add('adPrevod', 0, 3, 'ad-prevod-kvantovani', () => {
  const N = pick([8, 10, 12, 14, 16]), U = pick([1, 2, 5, 10]), fv = pick([10, 50, 100]), q = U / (2 ** N - 1) * 1000, d = q < 1 ? 4 : 2;
  return NU(`A/D převodník má ${N} bitů, rozsah 0 až ${U} V a vzorkovací kmitočet ${fv} kHz. Jaký je kvantizační krok?`, q, q * 0.01, 'mV',
    al(`q &= \\frac{U_{ADC}}{2^N - 1} = \\frac{${U}}{${2 ** N - 1}} = ${tx(q, d)}\\unit{mV}`) + 'Vzorkovací kmitočet na kvantizační krok nemá vliv.');
});

add('adPrevod', 0, 3, 'ad-prevod-kvantovani', () => {
  const N = pick([4, 5, 6, 8]), U = pick([5, 10]), L = 2 ** N - 1, q = U / L; let n, x;
  do { n = 1 + R(L - 1); x = +((n + 0.7 * (Math.random() - 0.5)) * q).toFixed(3) } while (Math.round(x / q) !== n);
  return TB(`${N}bitový A/D převodník má rozsah 0 až ${U} V a zaokrouhluje na nejbližší úroveň. Na vstupu je ${fmt(x, 3)} V. Doplň.`, ['Veličina', 'Hodnota'],
    [['kvantizační krok [mV]', { v: q * 1000, tol: q * 10 }], ['číslo úrovně (dekadicky)', { v: n, tol: 0.01 }], ['největší kvantizační chyba [mV]', { v: q * 500, tol: q * 5 }]],
    al(`q &= \\frac{${U}}{2^{${N}} - 1} = \\frac{${U}}{${L}} = ${tx(q * 1000, 2)}\\unit{mV}`, `n &= \\frac{U}{q} = ${tx(x / q, 2)} \\to ${n}`, `\\frac{q}{2} &= ${tx(q * 500, 2)}\\unit{mV}`) + `Výstupní kód je ${bin(n, N)}.`);
});

add('adPrevod', 0, 2, 'ad-prevod-kvantovani', () => {
  let U, r, N;
  do { U = pick([1, 2, 5, 10]); r = pick([0.1, 0.5, 1, 2, 5]); N = Math.ceil(Math.log2(U * 1000 / r + 1)) } while (N < 8 || N > 17);
  return NU(`Napětí v rozsahu 0 až ${U} V se má rozlišit po ${fmt(r, 1)} mV nebo jemněji. Kolik bitů musí převodník nejméně mít?`, N, 0.01, 'bitů',
    al(`2^N - 1 &\\ge \\frac{U_{ADC}}{q} = \\frac{${U * 1000}}{${tx(r, 1)}} = ${Math.round(U * 1000 / r)}`) + `Pro ${N - 1} bitů vyjde ${2 ** (N - 1) - 1} kroků, to je málo. Pro ${N} bitů ${2 ** N - 1}, to stačí.`);
});

add('adPrevod', 0, 3, 'ad-prevod-parametry', () => {
  const N = pick([12, 14, 16]), sn = +(6.02 * N + 1.76 - 2 - 8 * Math.random()).toFixed(1), si = +(sn - 1 - 6 * Math.random()).toFixed(1), e = (si - 1.76) / 6.02;
  return NU(`${N}bitový převodník má SNR ${fmt(sn, 1)} dB a SINAD ${fmt(si, 1)} dB. Jaký je jeho efektivní počet bitů?`, e, 0.06, 'bitů',
    al(`\\mathrm{ENOB} &= \\frac{\\mathrm{SINAD} - 1{,}76}{6{,}02} = \\frac{${tx(si, 1)} - 1{,}76}{6{,}02} = ${tx(e, 1)}`) + 'Dosazuje se SINAD, protože zahrnuje šum i zkreslení. SNR zkreslení nezahrnuje.');
});

add('adPrevod', 0, 2, 'ad-prevod-parametry', () => {
  const u = pick([0.5, 1, 2, 3]), n = pick([0.1, 0.2, 0.5, 1, 2]), s = 20 * Math.log10(u * 1000 / n);
  return NU(`Efektivní hodnota signálu je ${fmt(u, 1)} V, efektivní hodnota šumu ${fmt(n, 1)} mV. Jaký je odstup signálu od šumu?`, s, 0.3, 'dB',
    al(`\\mathrm{SNR} &= 20\\log\\frac{U_{sig}}{U_{\\check{s}um}} = 20\\log\\frac{${tx(u * 1000, 0)}}{${tx(n, 1)}} = ${tx(s, 1)}\\unit{dB}`) + 'Obě napětí musí být ve stejné jednotce. Pro napětí je násobitel 20, pro výkony 10.');
});

add('adPrevod', 0, 2, 'ad-prevod-chyby', () => cls([
  ['celá charakteristika je posunutá o stejnou hodnotu', 'chyba nuly'], ['i pro nulové napětí je na výstupu nenulový kód', 'chyba nuly'],
  ['charakteristika má jiný sklon než ideální', 'chyba zesílení'], ['chyba roste úměrně se vstupním napětím', 'chyba zesílení'],
  ['jeden kvantizační krok je širší než ostatní', 'DNL'], ['některý kód se na výstupu nikdy neobjeví', 'DNL'],
  ['charakteristika se prohne proti ideální přímce', 'INL'], ['odchylky jednotlivých kroků se nasčítají', 'INL']
], ['chyba nuly', 'chyba zesílení', 'DNL', 'INL'], x => `O jakou chybu A/D převodníku jde: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď popis chybě A/D převodníku.' }));

add('adPrevod', 0, 3, 'ad-prevod-typy', () => cls([
  ['všechny komparátory porovnávají současně', 'paralelní'], ['osciloskop se vzorkováním 2 GSa/s', 'paralelní'], ['8 bitů vyžaduje 255 komparátorů', 'paralelní'],
  ['určuje bity od nejvyššího po nejnižší', 'postupná aproximace'], ['převod N bitů trvá N taktů', 'postupná aproximace'], ['ve zpětné vazbě má vícebitový D/A převodník', 'postupná aproximace'],
  ['výsledek je poměr dvou dob', 'dvojí integrace'], ['přesný multimetr s dobou měření v násobcích 20 ms', 'dvojí integrace'], ['integruje střídavě měřené a referenční napětí', 'dvojí integrace'],
  ['výstup komparátoru je řada jednotlivých bitů s proměnnou hustotou jedniček', 'sigma-delta'], ['za smyčkou je decimační filtr', 'sigma-delta'], ['rozlišení až 24 bitů pro zvuk a snímače', 'sigma-delta']
], ADT, x => `Ke kterému typu A/D převodníku patří: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď popis typu A/D převodníku.' }));

add('adPrevod', 0, 2, 'ad-prevod-typy', () => {
  const by = pick([['rychlosti od nejrychlejšího', ['paralelní', 'postupná aproximace', 'dvojí integrace'], 'Paralelní převádí v jednom taktu, postupná aproximace v N taktech, dvojí integrace potřebuje desítky milisekund.'], ['obvyklého rozlišení od nejmenšího', ['paralelní', 'postupná aproximace', 'sigma-delta'], 'Paralelní mívá 6 až 8 bitů, postupná aproximace 8 až 18, sigma-delta 16 až 24.']]);
  return OR(`Seřaď A/D převodníky podle ${by[0]}.`, by[1], by[2]);
});

add('adPrevod', 0, 2, 'ad-prevod-flash', () => {
  const N = 3 + R(8), n = 2 ** N - 1;
  return NU(`Kolik komparátorů potřebuje ${N}bitový paralelní A/D převodník?`, n, 0.1, 'komparátorů', al(`2^N - 1 &= 2^{${N}} - 1 = ${n}`) + 'Každá hranice mezi dvěma úrovněmi má svůj komparátor.');
});

add('adPrevod', 0, 4, 'ad-prevod-sar', () => {
  const w = pick([0.5, 1, 2]), u = +((R(16) + 0.15 + 0.7 * Math.random()) * w).toFixed(1); let acc = 0; const s = [8, 4, 2, 1].map(k => { const t = acc + k * w, b = t <= u ? 1 : 0; acc += b * k * w; return { t, b } }), f = x => fmt(x, 1);
  return TB(`4bitový převodník s postupnou aproximací má váhy bitů ${[8, 4, 2, 1].map(k => f(k * w)).join('; ')} V. Měří ${f(u)} V. Doplň, jaké napětí se v každém kroku zkouší a jaký bit vyjde.`, ['Krok', 'Zkoušené napětí [V]', 'Bit'],
    s.map((r, i) => [String(i + 1), { v: r.t, tol: 0.01 }, { v: r.b, tol: 0.01 }]),
    s.map((r, i) => `${i + 1}. ${f(r.t)} V ${r.b ? '≤' : '&gt;'} ${f(u)} V, bit ${r.b}`).join('<br>') + `<br>Kód ${s.map(r => r.b).join('')} odpovídá ${f(acc)} V.`);
});

add('adPrevod', 0, 2, 'ad-prevod-sar', () => {
  const N = pick([8, 10, 12, 16]), f = pick([1, 2, 4, 5, 10]), t = N / f;
  return NU(`${N}bitový převodník s postupnou aproximací má hodinový kmitočet ${f} MHz a rozsah 5 V. Jak dlouho trvá jeden převod?`, t, t * 0.01, 'µs', al(`t &= \\frac{N}{f} = \\frac{${N}}{${f}\\cdot10^6} = ${tx(t, 2)}\\unit{\\mu s}`) + 'V každém taktu se určí jeden bit, rozsah dobu převodu neovlivní.');
});

add('adPrevod', 0, 3, 'ad-prevod-dvoji', () => {
  const N1 = pick([1000, 2000, 10000, 20000]), Ur = pick([1, 2, 10]), N2 = Math.round(N1 * (0.1 + 0.85 * Math.random())), U = Ur * N2 / N1, f = pick([50, 100, 500]);
  return NU(`Převodník s dvojí integrací má referenční napětí ${Ur} V a hodiny ${f} kHz. Měřené napětí integruje ${N1} impulzů, při referenčním napětí klesne integrátor na nulu za ${N2} impulzů. Jaké je měřené napětí?`, U, U * 0.005, 'V',
    al(`U_X &= U_{ref}\\cdot\\frac{N_2}{N_1} = ${Ur}\\cdot\\frac{${N2}}{${N1}} = ${tx(U, 3)}\\unit{V}`) + 'Kmitočet hodin se vykrátí, platí pro obě integrace.');
});

add('adPrevod', 0, 2, 'ad-prevod-dvoji', () => {
  const g = pick([20, 40, 60, 100, 200]);
  return S('Která doba první integrace potlačí rušení ze sítě 50 Hz?', `${g} ms`, ['10 ms', '15 ms', '25 ms', '30 ms', '50 ms', '70 ms'], `Perioda sítě je 1/50 = 20 ms. Doba ${g} ms je její celý násobek, takže integrál rušení je nulový.`);
});

add('adPrevod', 0, 2, 'ad-prevod-sigma', () => {
  const Ur = pick([1, 2, 5]), k = pick([-0.8, -0.6, -0.5, -0.2, 0.2, 0.4, 0.5, 0.6, 0.8]), u = +(k * Ur).toFixed(2), p = 50 * (1 + k);
  return NU(`Sigma-delta převodník má rozsah −${Ur} až +${Ur} V a na vstupu ${sgn(u, 1)} V. Kolik procent bitů z komparátoru jsou jedničky?`, p, 0.5, '%', al(`p &= \\frac{1}{2}\\left(1 + \\frac{U_X}{U_{ref}}\\right)\\cdot100 = ${tx(p, 0)}\\,\\%`) + 'Pro nulové napětí je jedniček 50 %.');
});

add('adPrevod', 0, 3, 'ad-prevod-da', () => {
  const N = pick([4, 6, 8]), n = 2 ** (N - 1 - R(2)) + 1 + R(2 ** (N - 2) - 1), Ur = pick([5, 10]), U = Ur * n / (2 ** N - 1), c = bin(n, N);
  return NU(`${N}bitový D/A převodník má referenční napětí ${Ur} V, které odpovídá samým jedničkám. Jaké napětí dá pro kód ${c}?`, U, U * 0.01, 'V',
    al(`n &= ${[...c].map((b, i) => b === '1' ? 2 ** (N - 1 - i) : 0).filter(Boolean).join(' + ')} = ${n}`, `U_{out} &= U_{ref}\\cdot\\frac{n}{2^N - 1} = ${Ur}\\cdot\\frac{${n}}{${2 ** N - 1}} = ${tx(U, 3)}\\unit{V}`));
});

add('adPrevod', 0, 2, 'ad-prevod-da', () => tfPool([
  ['Síť R-2R potřebuje jen dvě hodnoty odporu.', 1, 'Proto se snadno vyrábí přesně.'],
  ['U D/A převodníku s váhovými odpory mají všechny rezistory stejnou hodnotu.', 0, 'Každý bit má jiný odpor podle své váhy.'],
  ['Kvantizační chybu má i dokonalý převodník.', 1, 'Vzniká zaokrouhlením na konečný počet úrovní.'],
  ['SINAD může být větší než SNR.', 0, 'SINAD zahrnuje navíc zkreslení, takže je nejvýš roven SNR.'],
  ['Přesnost dvojí integrace závisí na přesné hodnotě R a C integrátoru.', 0, 'Obě integrace používají stejné R a C, takže se vykrátí.'],
  ['Převodník s postupnou aproximací potřebuje vzorkovač, který napětí podrží.', 1, 'Kdyby se napětí během převodu měnilo, vyšší a nižší bity by patřily jiným hodnotám.'],
  ['Sigma-delta převodník vzorkuje jen o málo rychleji, než žádá vzorkovací teorém.', 0, 'Vzorkuje mnohonásobně rychleji, výstupní rychlost pak sníží decimační filtr.']
]));

add('adPrevod', 0, 2, 'ad-prevod-sar', () => {
  const [name, ch] = pick([['s postupnou aproximací', ['komparátor', 'řídicí logika', 'D/A převodník']], ['sigma-delta', ['integrátor', 'komparátor', 'decimační filtr']], ['paralelního', ['odporový dělič', 'komparátory', 'kodér']]]), i = R(3);
  return S(`${name === 'paralelního' ? 'Paralelní A/D převodník' : 'A/D převodník ' + name} obsahuje bloky: ${ch.map((b, j) => j === i ? '<b>?</b>' : b).join(', ')}. Který hlavní blok chybí?`, ch[i], shuf(['měřicí transformátor', 'oscilátor řízený napětím', 'usměrňovač', 'výkonový zesilovač', 'hornopropustný filtr']).slice(0, 3),
    `Hlavní bloky jsou ${ch.join(', ')}.`);
});

/* ================= voltmeters and multimeters ================= */
add('napeti', 0, 3, 'napeti-rozsah', () => {
  const UV = pick([1, 3, 6, 10]), n = pick([5, 10, 20, 25, 50]), RV = pick([5, 10, 15, 20, 50]), UN = UV * n, RP = RV * (n - 1);
  return NU(`Voltmetr má rozsah ${UV} V a vnitřní odpor ${RV} kΩ. Jaký předřadný odpor ho rozšíří na ${UN} V?`, RP, RP * 0.005, 'kΩ',
    al(`n &= \\frac{U_N}{U_V} = \\frac{${UN}}{${UV}} = ${n}`, `R_P &= R_V\\,(n - 1) = ${RV}\\cdot${n - 1} = ${RP}\\unit{kΩ}`) + 'Odečítá se 1, protože část napětí zůstává na voltmetru.');
});

add('napeti', 0, 3, 'napeti-rozsah', () => {
  const RV = pick([10, 20, 50]), k = pick([4, 9, 19, 24]), RP = RV * k, UV = pick([3, 5, 10]), a = +(UV * (0.4 + 0.5 * Math.random())).toFixed(2), U = a * (k + 1);
  return NU(`Voltmetr s rozsahem ${UV} V a vnitřním odporem ${RV} kΩ má v sérii předřadný odpor ${RP} kΩ. Ukazuje ${fmt(a, 2)} V. Jaké je měřené napětí?`, U, U * 0.005, 'V',
    al(`n &= \\frac{R_P}{R_V} + 1 = \\frac{${RP}}{${RV}} + 1 = ${k + 1}`, `U &= n\\cdot U_V = ${k + 1}\\cdot${tx(a, 2)} = ${tx(U, 2)}\\unit{V}`) + 'Násobí se údaj, ne rozsah.');
});

add('napeti', 0, 2, 'napeti-voltmetr', () => {
  const s = pick([1, 2, 5, 10, 20]), XR = pick([3, 10, 30, 100]), a = +(XR * (0.3 + 0.5 * Math.random())).toFixed(1), R0 = s * XR;
  return NU(`Analogový voltmetr má údaj ${s} kΩ/V. Na rozsahu ${XR} V ukazuje ${fmt(a, 1)} V. Jaký má vnitřní odpor?`, R0, R0 * 0.005, 'kΩ', al(`R_V &= ${s}\\cdot${XR} = ${R0}\\unit{kΩ}`) + 'Násobí se nastaveným rozsahem, ne okamžitým údajem.');
});

add('napeti', 0, 2, 'napeti-odpor', () => {
  const RS = pick([0.5, 1, 2]), RV = pick([1, 2, 5, 10]), U1 = pick([5, 10, 12]), U2 = +(U1 * RV / (RS + RV)).toFixed(3), r = RS * U2 / (U1 - U2);
  return NU(`Voltmetr přímo na zdroji ukazuje ${fmt(U1, 3)} V, přes sériový rezistor ${fmt(RS, 1)} MΩ ukazuje ${fmt(U2, 3)} V. Vnitřní odpor zdroje je zanedbatelný. Jaký je vnitřní odpor voltmetru?`, r, r * 0.02, 'MΩ',
    al(`R_V &= R_S\\cdot\\frac{U_2}{U_1 - U_2}`, `&= ${tx(RS, 1)}\\cdot\\frac{${tx(U2, 3)}}{${tx(U1, 3)} - ${tx(U2, 3)}} = ${tx(r, 2)}\\unit{MΩ}`));
});

add('napeti', 0, 2, 'napeti-mtn', () => {
  const kv = pick([3, 6, 10, 22, 35]), U2 = +(88 + 15 * Math.random()).toFixed(1), p = kv * 10, U1 = p * U2 / 1000;
  return NU(`Měřicí transformátor napětí ${kv} kV / 100 V napájí voltmetr s rozsahem 150 V, který ukazuje ${fmt(U2, 1)} V. Jaké je napětí na primární straně?`, U1, U1 * 0.003, 'kV',
    al(`p_U &= \\frac{${kv * 1000}}{100} = ${p}`, `U_1 &= p_U\\cdot U_2 = ${p}\\cdot${tx(U2, 1)} = ${tx(U1, 2)}\\unit{kV}`) + 'Rozsah voltmetru se do převodu nezapočítává.');
});

add('napeti', 0, 2, 'napeti-mtn', () => M('Co platí pro měřicí transformátor napětí?',
  ['pracuje téměř naprázdno', 'sekundární vinutí se nesmí zkratovat', 'primární vinutí se připojuje paralelně', 'galvanicky oddělí přístroj od vysokého napětí', 'má chybu převodu a chybu úhlu', 'jmenovité sekundární napětí bývá 100 V'],
  ['sekundární vinutí se nesmí rozpojit', 'primární vinutí se zapojuje do série se zátěží', 'měří i stejnosměrné napětí', 'má větší spotřebu než předřadný odpor', 'pracuje téměř ve zkratu'],
  'Voltmetr má velký odpor, takže transformátor pracuje téměř naprázdno. Zkrat sekundáru by vyvolal velký proud. Stejnosměrné napětí transformátor nepřenese.', { n: 5 }));

const WAV = [['obdélník se střídou 50 %', 1, 1], ['trojúhelník', 0.5, 1 / Math.sqrt(3)], ['sinus', 2 / Math.PI, Math.SQRT1_2]];
add('napeti', 0, 4, 'napeti-ac', () => {
  const [w, sa, ef] = pick(WAV), Um = pick([2, 5, 8, 10, 20]), m = 1.1107 * sa * Um, e = ef * Um, d = +((m / e - 1) * 100).toFixed(1) + 0;
  return TB(`Souměrný průběh (${w}) má amplitudu ${Um} V a nulovou stejnosměrnou složku. Co ukáže levný přístroj, který násobí střední absolutní hodnotu konstantou 1,111, a co přístroj True RMS?`, ['Veličina', 'Hodnota'],
    [['levný přístroj [V]', { v: m, tol: m * 0.01 }], ['přístroj True RMS [V]', { v: e, tol: e * 0.01 }], ['chyba levného přístroje [%]', { v: d, tol: 0.4 }]],
    al(`U_{sa} &= ${tx(sa, 3)}\\cdot U_m = ${tx(sa * Um, 2)}\\unit{V}`, `U_M &= 1{,}111\\cdot U_{sa} = ${tx(m, 2)}\\unit{V}`, `U_{ef} &= ${tx(ef, 3)}\\cdot U_m = ${tx(e, 2)}\\unit{V}`, `\\delta_U &= \\frac{U_M - U_{ef}}{U_{ef}}\\cdot100 = ${tx(d, 1)}\\,\\%`));
});

add('napeti', 0, 2, 'napeti-ac', () => {
  const s = Array.from({ length: 4 }, () => R(9) - 4); if (s.every(x => x === 0)) s[0] = 3; const q = s.reduce((a, x) => a + x * x, 0), u = Math.sqrt(q / 4);
  return NU(`Přístroj True RMS vypočítá efektivní hodnotu ze čtyř vzorků [V]: ${s.map(x => sgn(x, 0)).join('; ')}. Co ukáže?`, u, Math.max(0.01, u * 0.01), 'V',
    al(`U_{ef} &= \\sqrt{\\frac{${s.map(x => neg(x, 0) + '^2').join(' + ')}}{4}}`, `&= \\sqrt{\\frac{${q}}{4}} = ${tx(u, 2)}\\unit{V}`) + 'Vzorky se nejdřív umocní, teprve pak se počítá průměr.');
});

add('napeti', 0, 2, 'napeti-ac', () => {
  const [a, b] = pick([[3, 4], [4, 3], [6, 8], [5, 12], [8, 6]]), c = Math.hypot(a, b);
  return NU(`Přístroj True RMS ukáže na stejnosměrném rozsahu ${a} V a na střídavém rozsahu ${b} V, střídavý rozsah odděluje stejnosměrnou složku. Jaká je celková efektivní hodnota napětí?`, c, 0.05, 'V', al(`U_{ef} &= \\sqrt{U_S^2 + U_{ef,AC}^2} = \\sqrt{${a}^2 + ${b}^2} = ${fmt(c, 0)}\\unit{V}`));
});

add('napeti', 0, 4, 'napeti-ruseni', () => {
  const ser = Math.random() < 0.6, U = ser ? pick([0.5, 1, 2, 5]) : pick([10, 50, 100, 230]), d = ser ? pick([0.5, 1, 2, 5, 10]) : pick([0.05, 0.1, 0.5, 1]), x = 20 * Math.log10(U * 1000 / d);
  return NU(`${ser ? 'Mezi signálové vodiče se indukuje rušení s mezivrcholovou hodnotou' : 'Na oba vodiče proti zemi působí rušení s mezivrcholovou hodnotou'} ${fmt(U, 1)} V. Údaj voltmetru kvůli němu kolísá v pásmu ${fmt(d, 2)} mV. Jaký je činitel potlačení?`, x, 0.4, 'dB',
    `Jde o ${ser ? 'sériové rušení, počítá se SMRR' : 'souhlasné rušení, počítá se CMRR'}.` + al(`\\mathrm{${ser ? 'SMRR' : 'CMRR'}} &= 20\\log\\frac{${tx(U * 1000, 0)}}{${tx(d, 2)}} = ${tx(x, 1)}\\unit{dB}`) + 'Obě hodnoty musí být ve stejné jednotce.');
});

add('napeti', 0, 3, 'napeti-ruseni', () => {
  const C = pick([60, 80, 100, 120]), U = pick([5, 10, 20, 50, 100]), D = U / 10 ** (C / 20) * 1e6;
  return NU(`Voltmetr má CMRR ${C} dB a SMRR 60 dB. Souhlasné rušivé napětí je ${U} V, sériové rušení nepůsobí. O kolik se nejvýš změní údaj?`, D, D * 0.02, 'µV',
    al(`\\Delta U &= \\frac{U_{CM}}{10^{\\mathrm{CMRR}/20}} = \\frac{${U}}{10^{${C / 20}}} = ${tx(D, D < 10 ? 1 : 0)}\\unit{\\mu V}`) + 'Pro souhlasné rušení se použije CMRR.');
});

add('napeti', 0, 3, 'napeti-ruseni', () => cls([
  ['přičítá se přímo k měřenému napětí mezi vodiči', 'sériové'], ['potlačí ho integrační doba 20 ms', 'sériové'], ['potlačí ho dolní propust na vstupu', 'sériové'], ['popisuje ho činitel SMRR', 'sériové'],
  ['působí na oba vodiče stejně proti zemi', 'souhlasné'], ['vzniká zemní smyčkou', 'souhlasné'], ['potlačí ho bateriové napájení multimetru', 'souhlasné'], ['potlačí ho stínění GUARD', 'souhlasné'], ['popisuje ho činitel CMRR', 'souhlasné']
], ['sériové', 'souhlasné'], x => `O které rušení jde: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď popis druhu rušení.' }));

add('napeti', 0, 2, 'napeti-integrace', () => {
  const n = pick([0.5, 1, 2, 5, 10, 100]), f = pick([50, 60]), t = n * 1000 / f;
  return NU(`Multimetr je nastavený na ${fmt(n, n < 1 ? 1 : 0)} PLC a pracuje v síti ${f} Hz. Jaká je integrační doba?`, t, t * 0.01, 'ms', al(`T_i &= \\frac{${tx(n, n < 1 ? 1 : 0)}}{${f}} = ${tx(t, 1)}\\unit{ms}`) + '1 PLC je jedna perioda síťového napětí.');
});

add('napeti', 0, 2, 'napeti-integrace', () => {
  const g = pick([20, 40, 80, 100]), all = [10, 25, 30, 50, 70, 90];
  return S('Na vedení se indukuje rušení 50 Hz. Při které integrační době bude údaj nejméně ovlivněný?', `${g} ms`, all.map(x => `${x} ms`), `Jen ${g} ms je celý násobek periody 20 ms. Průměr rušení za celý počet period je nula.`);
});

add('napeti', 0, 2, 'napeti-integrace', () => tfPool([
  ['Delší integrační doba dovolí víc platných míst, ale zpomalí měření.', 1, 'Přesný údaj vyžaduje delší průměrování.'],
  ['Integrační doba 30 ms potlačí rušení 50 Hz lépe než 20 ms.', 0, '30 ms je jeden a půl periody, takže se rušení nevyruší celé.'],
  ['Větší SMRR znamená horší potlačení rušení.', 0, 'Větší činitel znamená menší změnu údaje.'],
  ['CMRR 100 dB zmenší vliv souhlasného napětí stotisíckrát.', 1, '100 dB odpovídá poměru 100 000.'],
  ['Plovoucí část přístroje je spojená s ochranným vodičem.', 0, 'S ochranným vodičem je spojená neplovoucí část.'],
  ['Multimetr na baterie přeruší zemní smyčku.', 1, 'Nemá spojení se zemí přes síťový přívod.']
]));

add('napeti', 0, 2, 'napeti-guard', () => cls([
  ['A/D převodník', 'plovoucí'], ['vstupní dělič', 'plovoucí'], ['předzesilovač', 'plovoucí'], ['displej', 'neplovoucí'], ['síťový napájecí zdroj', 'neplovoucí'], ['komunikace s počítačem', 'neplovoucí'], ['hlavní procesor', 'neplovoucí']
], ['plovoucí', 'neplovoucí'], x => `Do které části přesného multimetru patří: <i>${x}</i>?`, p => `${p[0]} → ${p[1]} část`, { keep: true, mq: 'Přiřaď blok části multimetru.' }));

add('napeti', 0, 2, 'napeti-multimetr', () => MT('Přiřaď veličině způsob, jakým ji multimetr převede na napětí.', shuf([
  ['proud', 'úbytek na bočníku'], ['odpor', 'zdroj známého proudu'], ['střídavé napětí', 'výpočet efektivní hodnoty'], ['velké stejnosměrné napětí', 'odporový dělič'], ['teplota termočlánkem', 'přímo malé napětí snímače']]).slice(0, 4),
  'A/D převodník multimetru měří jen stejnosměrné napětí, ostatní veličiny se na něj převádějí.', ['měřicí transformátor']));

add('napeti', 0, 2, 'napeti-multimetr', () => M('Které vlastnosti jsou důležité pro A/D převodník v přesném multimetru?', ['velké rozlišení', 'přesnost', 'potlačení sériového rušení', 'dobrá linearita'],
  ['vzorkování v GSa/s', 'převod v jednom taktu', 'doba převodu v nanosekundách', 'velký počet paralelních komparátorů'], 'Multimetr stačí několik měření za sekundu. Proto se volí dvojí integrace, sigma-delta nebo postupná aproximace, ne paralelní převodník.', { n: 5 }));

add('napeti', 0, 1, 'napeti-voltmetr', () => OR('Seřaď bloky číslicového voltmetru pro střídavé napětí od vstupu.', ['vstupní dělič a zesilovač', 'převodník AC/DC', 'A/D převodník', 'logika a displej'], 'Napětí se upraví na rozsah, převede na stejnosměrné, pak na číslo a zobrazí.'));

add('napeti', 0, 2, 'napeti-rozsah', () => {
  const hi = Math.random() < 0.5;
  return SA(hi ? 'Voltmetrem s rozsahem 100 V se má trvale měřit síť 22 kV, 50 Hz. Co použiješ?' : 'Voltmetrem s rozsahem 10 V se má měřit stejnosměrné napětí do 60 V. Co použiješ?', hi ? 'měřicí transformátor napětí' : 'předřadný odpor', ['měřicí transformátor napětí', 'předřadný odpor', 'bočník', 'měřicí transformátor proudu'],
    hi ? 'Transformátor má malé ztráty a oddělí přístroj od vysokého napětí. Předřadník by měl velké ztráty a přístroj by neoddělil.' : 'Transformátor stejnosměrné napětí nepřenese. Bočník a transformátor proudu slouží k měření proudu.', { keep: true });
});

/* ================= oscilloscope ================= */
const dil = n => Math.abs(n) === 1 ? 'dílek' : Math.abs(n) < 5 ? 'dílky' : 'dílků';
/* screen 10 × 8 divisions; a trace is fn(x in divisions) → y in divisions, or a ready SVG path (26 px per division); fn2 is dashed */
const scr = (fn, fn2) => { const k = 26; let g = '';
  for (let i = 0; i <= 10; i++) g += `M${i * k} 0V${8 * k}`; for (let i = 0; i <= 8; i++) g += `M0 ${i * k}H${10 * k}`;
  const tr = f => { if (typeof f === 'string') return f; let p = ''; for (let i = 0; i <= 400; i++) p += (i ? 'L' : 'M') + (i / 40 * k).toFixed(1) + ' ' + ((4 - f(i / 40)) * k).toFixed(1); return p };
  const line = (f, c, x = '') => `<path d="${tr(f)}" fill="none" stroke="var(--c${c})" stroke-width="2.2" stroke-linejoin="round"${x}/>`;
  return `<svg viewBox="-2 -2 ${10 * k + 4} ${8 * k + 4}" width="${10 * k + 4}" style="max-width:100%" role="img" aria-label="Obrazovka osciloskopu, 10 krát 8 dílků"><path d="${g}" fill="none" stroke="var(--line)" stroke-width="1"/><path d="M0 ${4 * k}H${10 * k}M${5 * k} 0V${8 * k}" fill="none" stroke="var(--mut)" stroke-width="1.4"/>${line(fn, 1)}${fn2 ? line(fn2, 2, ' stroke-dasharray="7 4"') : ''}</svg>` };

add('osciloskop', 0, 4, 'osciloskop-odecitani', () => {
  const a = pick([1, 1.5, 2, 2.5, 3]), T = pick([2, 2.5, 4, 5]), s = pick([0.1, 0.2, 0.5, 1, 2, 5]), [t, un, m] = pick([[10, 'µs', 1000], [20, 'µs', 1000], [50, 'µs', 1000], [0.1, 'ms', 1], [0.2, 'ms', 1], [0.5, 'ms', 1], [2, 'ms', 1]]);
  const Upp = 2 * a * s, per = T * t, f = m / per;
  return TB(`Citlivost je ${fmt(s, 1)} V/dílek, časová základna ${fmt(t, t < 1 ? 1 : 0)} ${un}/dílek. Odečti z obrazovky.<br>${scr(x => a * Math.sin(2 * Math.PI * x / T))}`, ['Veličina', 'Hodnota'],
    [['mezivrcholová hodnota [V]', { v: Upp, tol: Upp * 0.04 }], [`perioda [${un}]`, { v: per, tol: per * 0.04 }], ['kmitočet [kHz]', { v: f, tol: f * 0.04 }]],
    al(`U_{pp} &= ${tx(2 * a, 0)}\\cdot${tx(s, 1)} = ${tx(Upp, 1)}\\unit{V}`, `T &= ${tx(T, 1)}\\cdot${tx(t, t < 1 ? 1 : 0)} = ${tx(per, per < 10 ? 2 : 0)}\\unit{${un === 'µs' ? '\\mu s' : 'ms'}}`, `f &= \\frac{1}{T} = ${tx(f, f < 1 ? 3 : 2)}\\unit{kHz}`));
});

add('osciloskop', 0, 3, 'osciloskop-odecitani', () => {
  const on = pick([1, 2, 3]), T = pick([4, 5]), h = pick([2, 3]), s = pick([0.5, 1, 2, 5]), z = pick([0, -1]), U = h * s, d = on / T * 100;
  return TB(`Vazba je DC, nula je ${z ? 'jeden dílek pod středem' : 'uprostřed'} obrazovky, citlivost ${fmt(s, 1)} V/dílek. Průběh má spodní úroveň v nule. Odečti horní úroveň a střídu a dopočítej střední hodnotu.<br>${scr(x => z + (x % T < on ? h : 0))}`, ['Veličina', 'Hodnota'],
    [['horní úroveň [V]', { v: U, tol: U * 0.04 }], ['střída [%]', { v: d, tol: 2 }], ['střední hodnota [V]', { v: U * on / T, tol: U * on / T * 0.05 }]],
    al(`U_m &= ${h}\\cdot${tx(s, 1)} = ${tx(U, 1)}\\unit{V}`, `s &= \\frac{${on}}{${T}} = ${tx(on / T, 2)}`, `U_S &= s\\cdot U_m = ${tx(U * on / T, 2)}\\unit{V}`));
});

add('osciloskop', 0, 2, 'osciloskop-odecitani', () => {
  const o = [1, 2, 5, 10, 20, 50, 100, 200, 500], i = 2 + R(5), s = o[i], U = +(s * (5 + 2.4 * Math.random())).toFixed(0);
  return SA(`Sinus má mezivrcholovou hodnotu ${U} mV, obrazovka má 8 dílků na výšku. Která citlivost je nejvhodnější?`, `${s} mV/dílek`, [o[i - 2], o[i - 1], s, o[i + 1]].map(x => `${x} mV/dílek`),
    `Průběh má vyplnit co největší část obrazovky a neořezat se. Při ${s} mV/dílek má výšku ${fmt(U / s, 1)} dílku, při ${o[i - 1]} mV/dílek by potřeboval ${fmt(U / o[i - 1], 1)} dílku.`, { keep: true });
});

add('osciloskop', 0, 3, 'osciloskop-vzorkovani', () => {
  const [N, nt] = pick([[1e4, '10 kSa'], [1e5, '100 kSa'], [1e6, '1 MSa'], [1e7, '10 MSa']]), t = pick([0.1, 0.5, 1, 2, 5, 10]), f = N / (t / 1000 * 10) / 1e6;
  return NU(`Osciloskop vzorkuje nejvýš 2 GSa/s, má paměť ${nt} a 10 dílků na šířku. Časová základna je ${fmt(t, 1)} ms/dílek. Jakým kmitočtem skutečně vzorkuje, má-li zaplnit paměť jedním záznamem?`, f, f * 0.01, 'MSa/s',
    al(`f_{vz} &= \\frac{N}{t\\cdot a} = \\frac{10^{${Math.log10(N)}}}{${tx(t, 1)}\\cdot10^{-3}\\cdot10} = ${tx(f, f < 1 ? 2 : 0)}\\unit{MSa/s}`) + 'Největší udávaný kmitočet by paměť zaplnil dřív, než skončí záznam.');
});

add('osciloskop', 0, 3, 'osciloskop-pasmo', () => {
  const f = pick([5, 10, 20, 50]), h = pick([3, 5, 7]), m = f * h, B = 5 * m, all = [f, m, 2 * m, B].map(x => `${x} MHz`);
  return SA(`Obdélníkový signál ${f} MHz se má zobrazit včetně ${h}. harmonické. Jakou nejmenší šířku pásma zvolíš podle pravidla pětinásobku?`, `${B} MHz`, all, `Nejvyšší harmonická má ${h} · ${f} = ${m} MHz, pětinásobek je ${B} MHz.`, { keep: true });
});

add('osciloskop', 0, 2, 'osciloskop-pasmo', () => {
  const B = pick([50, 100, 200, 500]), U = pick([1, 2, 5, 10]);
  return NU(`Sinus s amplitudou ${U} V má kmitočet ${B} MHz. Osciloskop má šířku pásma ${B} MHz. Jakou amplitudu přibližně ukáže?`, U * Math.SQRT1_2, U * 0.012, 'V', al(`U_M &= 0{,}707\\cdot${U} = ${tx(U * Math.SQRT1_2, 2)}\\unit{V}`) + 'Na hranici šířky pásma je pokles o 3 dB, tedy na 70,7 %.');
});

add('osciloskop', 0, 2, 'osciloskop-pasmo', () => {
  const B = pick([20, 50, 70, 100, 200, 350, 500]), t = 350 / B;
  return NU(`Jakou dobu náběhu má osciloskop se šířkou pásma ${B} MHz a vzorkováním 5 GSa/s?`, t, t * 0.02, 'ns', al(`t_r &= \\frac{0{,}35}{BW} = \\frac{0{,}35}{${B}\\cdot10^6} = ${tx(t, 2)}\\unit{ns}`));
});

add('osciloskop', 0, 3, 'osciloskop-typy-vzorkovani', () => cls([
  ['zachytí jednorázový děj', 'reálný čas'], ['všechny vzorky pocházejí z jednoho průběhu', 'reálný čas'], ['musí splnit vzorkovací teorém', 'reálný čas'],
  ['po každém spuštění jeden vzorek s rostoucím zpožděním', 'sekvenční'], ['vyžaduje periodický signál a neukáže děj před spuštěním', 'sekvenční'],
  ['vzorky jsou vůči spuštění náhodné a ukládá se i jejich poloha', 'náhodné'], ['ekvivalentní vzorkování, které ukáže i děj před spuštěním', 'náhodné']
], ['reálný čas', 'sekvenční', 'náhodné'], x => `O které vzorkování jde: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď popis způsobu vzorkování.' }));

add('osciloskop', 0, 4, 'osciloskop-sber', () => cls([
  ['ukládá jeden vzorek z každého intervalu, krátký impulz může ztratit', 'standardní'], ['má nejmenší výpočetní nároky', 'standardní'],
  ['ukládá minimum a maximum intervalu z jednoho záznamu', 'detekce špiček'], ['hledáš úzký impulz při pomalé časové základně', 'detekce špiček'],
  ['průměruje sousední vzorky jednoho záznamu', 'vysoké rozlišení'], ['má zmenšit šum jednorázového děje', 'vysoké rozlišení'], ['zmenší šum, ale omezí šířku pásma', 'vysoké rozlišení'],
  ['průměruje několik záznamů po sobě', 'průměrování'], ['má zmenšit šum periodického signálu bez omezení šířky pásma', 'průměrování'],
  ['ukazuje hranice, ve kterých se signál pohyboval během mnoha záznamů', 'obálka'], ['má ukázat dlouhodobé kolísání signálu', 'obálka']
], ['standardní', 'detekce špiček', 'vysoké rozlišení', 'průměrování', 'obálka'], x => `Který režim sběru dat: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď popis režimu sběru dat.' }));

add('osciloskop', 0, 3, 'osciloskop-spousteni', () => cls([
  ['jednou za několik minut přijde pulz, má se zachytit a zůstat na obrazovce', 'jednorázové'], ['po prvním průběhu se měření zastaví', 'jednorázové'],
  ['čára má být vidět i bez signálu', 'automatické'], ['zobrazuje i bez splněné podmínky', 'automatické'],
  ['překresluje jen po každém splnění podmínky', 'normální'], ['bez splněné podmínky nechá poslední průběh a čeká dál', 'normální']
], ['normální', 'automatické', 'jednorázové'], x => `Který způsob spouštění: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď popis způsobu spouštění.' }));

add('osciloskop', 0, 2, 'osciloskop-spousteni', () => {
  const l = pick([-2, -1, 1, 2]), up = Math.random() < 0.5, A = 3, a = Math.asin(l / A), f = (L, u) => { const b = Math.asin(L / A); return `úroveň ${L > 0 ? '+' : '−'}${Math.abs(L)} ${dil(L)}, ${u ? 'vzestupná' : 'sestupná'} hrana` };
  const ph = up ? a : Math.PI - a;
  return SA(`Spouštěcí okamžik je uprostřed obrazovky a nula také. Jak je nastavené spouštění?<br>${scr(x => A * Math.sin(2 * Math.PI * (x - 5) / 6 + ph))}`, f(l, up), [f(l, true), f(l, false), f(-l, true), f(-l, false)],
    `Uprostřed obrazovky má průběh hodnotu ${l > 0 ? '+' : '−'}${Math.abs(l)} ${dil(l)} a ${up ? 'roste' : 'klesá'}.`, { keep: true });
});

const OSC = ['vstupní obvody', 'A/D převodník', 'předzpracování', 'paměť', 'zpracování', 'displej'];
add('osciloskop', 0, 2, 'osciloskop-schema', () => OR('Seřaď bloky číslicového osciloskopu podle cesty signálu.', OSC, 'Signál se upraví, převede na čísla, vyberou se vzorky, uloží se, zpracují a zobrazí. Spouštění a časová základna tento řetězec řídí.'));
add('osciloskop', 0, 2, 'osciloskop-schema', () => { const i = R(5);
  return S(`Který blok číslicového osciloskopu chybí? ${OSC.map((b, j) => j === i ? '<b>?</b>' : b).join(' → ')}`, OSC[i], shuf(['D/A převodník', 'měřicí transformátor', 'usměrňovač', 'napěťově řízený oscilátor', 'směšovač']).slice(0, 3), `Celý řetězec: ${OSC.join(' → ')}.`) });

add('osciloskop', 0, 2, 'osciloskop-druhy', () => tfPool([
  ['Vazba AC odstraní stejnosměrnou složku signálu.', 1, 'Na vstupu se zařadí kondenzátor.'],
  ['Osciloskop měří napětí přesněji než čas.', 0, 'Napětí měří s chybou 1 až 3 %, čas s chybou 0,01 až 0,1 %.'],
  ['MSO má kromě analogových vstupů i číslicové.', 1, 'Spojuje osciloskop a logický analyzátor.'],
  ['DPO zpracovává data postupně, proto spíš přehlédne krátký impulz.', 0, 'DPO zpracovává data souběžně, postupně pracuje DSO.'],
  ['Interpolace sin(x)/x je správná i při nedodržení vzorkovacího teorému.', 0, 'Bez dodržení teorému vytvoří umělé překmity.'],
  ['Číslicový osciloskop dokáže ukázat děj před spuštěním.', 1, 'Vzorky ukládá do paměti stále, ne až po spuštění.'],
  ['Hold-off prodlouží dobu, po kterou osciloskop nereaguje na další spouštěcí podmínku.', 1, 'Hodí se pro skupiny pulzů.'],
  ['Osciloskop používá A/D převodník s dvojí integrací.', 0, 'Ten je příliš pomalý, používá se paralelní převodník.']
]));

/* ================= probe ================= */
add('sonda', 0, 4, 'sonda-vypocet', () => {
  const Ci = pick([10, 12, 15, 20, 25]), CK = pick([40, 50, 60, 80, 100]), n = pick([10, 10, 10, 100]), Ri = 1, R1 = n - 1, C1 = (Ci + CK) / R1;
  return TB(`Osciloskop má vstup 1 MΩ a ${Ci} pF, kabel sondy má kapacitu ${CK} pF. Navrhni kompenzovanou sondu 1 : ${n}.`, ['Prvek v sondě', 'Hodnota'],
    [['odpor [MΩ]', { v: R1, tol: 0.01 }], ['kapacita [pF]', { v: C1, tol: C1 * 0.015 }]],
    al(`R_1 &= (${n} - 1)\\cdot R_i = ${R1}\\unit{MΩ}`, `C_1 &= \\frac{R_i\\,(C_i + C_K)}{R_1} = \\frac{1\\cdot(${Ci} + ${CK})}{${R1}} = ${tx(C1, 2)}\\unit{pF}`));
});

add('sonda', 0, 3, 'sonda-schema', () => {
  const R1 = pick([4, 9, 9, 19]), C2 = pick([60, 80, 90, 100]), k = pick([0.6, 0.8, 1, 1.25, 1.5]), C1 = +(C2 / R1 * k).toFixed(1), r = C1 * R1 / C2, st = Math.abs(r - 1) < 0.02 ? 'správně kompenzovaná' : r > 1 ? 'překompenzovaná' : 'podkompenzovaná';
  return SA(`Sonda má R₁ = ${R1} MΩ a C₁ = ${fmt(C1, 1)} pF. Osciloskop má vstupní odpor 1 MΩ, kapacita kabelu a vstupu je dohromady ${C2} pF. V jakém je stavu?`.replace(/R₁/g, 'R<sub>1</sub>').replace(/C₁/g, 'C<sub>1</sub>'), st, ['podkompenzovaná', 'správně kompenzovaná', 'překompenzovaná'],
    `Porovnej obě strany podmínky:` + al(`R_1 C_1 &= ${R1}\\cdot${tx(C1, 1)} = ${tx(R1 * C1, 0)}\\unit{\\mu s}`, `R_i(C_i + C_K) &= 1\\cdot${C2} = ${C2}\\unit{\\mu s}`) + 'Větší levá strana znamená příliš velkou kapacitu v sondě, tedy překompenzovanou sondu.', { keep: true });
});

add('sonda', 0, 3, 'sonda-kompenzace', () => {
  const i = R(3), st = ['překompenzovaná', 'správně kompenzovaná', 'podkompenzovaná'], A = [0.7, 0, -0.8][i] * (0.8 + 0.4 * Math.random());
  return SA(`Sonda je připojená na kalibrační obdélník 1 kHz. V jakém je stavu?<br>${scr(x => (Math.floor(x / 2.5) % 2 ? -1 : 1) * (2 + 1.4 * A * Math.exp(-(x % 2.5) / 0.5)))}`, st[i], st,
    ['Za hranou je překmit, kapacita v sondě je příliš velká.', 'Obdélník je rovný, dělicí poměr je stejný pro všechny kmitočty.', 'Hrana je zaoblená, kapacita v sondě je příliš malá.'][i], { keep: true });
});

add('sonda', 0, 2, 'sonda-vypocet', () => {
  const s = pick([10, 20, 50, 100, 200, 500]), h = pick([2, 3, 4, 5, 6]), U = s * h * 10 / 1000;
  return NU(`Osciloskop je nastavený na sondu 1 : 1, připojená je ale sonda 1 : 10. Průběh má na obrazovce výšku ${h} ${dil(h)} při ${s} mV/dílek. Jaká je skutečná mezivrcholová hodnota?`, U, U * 0.01, 'V', al(`U_{pp} &= 10\\cdot${h}\\cdot${s} = ${tx(U * 1000, 0)}\\unit{mV} = ${tx(U, 2)}\\unit{V}`));
});

add('sonda', 0, 2, 'sonda-kompenzace', () => cls([
  ['překmit za hranou obdélníku', 'překompenzovaná'], ['kapacita v sondě je příliš velká', 'překompenzovaná'], ['sinus 1 MHz má větší amplitudu než skutečnou', 'překompenzovaná'],
  ['zaoblená hrana obdélníku', 'podkompenzovaná'], ['kapacita v sondě je příliš malá', 'podkompenzovaná'], ['sinus 1 MHz má menší amplitudu než skutečnou', 'podkompenzovaná']
], ['překompenzovaná', 'podkompenzovaná'], x => `Která sonda: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď projev stavu sondy.' }));

add('sonda', 0, 2, 'sonda-typy', () => cls([
  ['měří stejnosměrný proud do 100 kHz', 'aktivní proudová'], ['obsahuje Hallovu sondu ve zpětné vazbě', 'aktivní proudová'],
  ['malý transformátor proudu bez napájení', 'pasivní proudová'], ['měří proud 1 MHz, ale ne stejnosměrnou složku', 'pasivní proudová'],
  ['měří napětí mezi dvěma neuzemněnými body', 'diferenciální'], ['má vstupní kapacitu asi 2 pF a potřebuje napájení', 'aktivní napěťová'], ['kompenzovaný dělič bez napájení', 'pasivní napěťová']
], ['pasivní napěťová', 'aktivní napěťová', 'diferenciální', 'pasivní proudová', 'aktivní proudová'], x => `Kterou sondu popisuje: <i>${x}</i>?`, p => `${p[0]} → ${p[1]} sonda`, { keep: true, mq: 'Přiřaď popis sondě.' }));

add('sonda', 0, 2, 'sonda-schema', () => M('Proč se místo přímého kabelu používá pasivní sonda 1 : 10?', ['zvětší vstupní odpor', 'zmenší kapacitu, která zatěžuje obvod', 'dovolí měřit větší napětí'],
  ['zesílí malý signál', 'zvětší citlivost osciloskopu', 'odstraní potřebu kompenzace', 'galvanicky oddělí osciloskop od obvodu', 'umožní měřit proud'], 'Sonda je dělič: obvod zatěžuje 10 MΩ a menší kapacitou. Signál ale desetkrát zmenší a zem osciloskopu zůstává spojená s obvodem.', { n: 5 }));


/* ================= levels in dB ================= */
const lg = Math.log10, rms = Math.SQRT1_2;
add('urovne', 0, 3, 'urovne-decibel', () => {
  const p = Math.random() < 0.5, k = pick(p ? [2, 4, 5, 20, 50, 200, 0.5, 0.25, 0.05] : [2, 4, 5, 20, 50, 0.5, 0.2, 0.05]), a = pick([2, 3, 5, 8]), b = +(a * k).toFixed(2), A = (p ? 10 : 20) * lg(k), u = p ? 'mW' : 'mV', q = p ? 'P' : 'U';
  return NU(`${p ? 'Výkon' : 'Napětí'} se na odporu 50 Ω změní z ${a} ${u} na ${fmt(b, 2)} ${u}. O kolik decibelů?`, A, 0.06, 'dB', al(`A &= ${p ? 10 : 20}\\log\\frac{${q}_2}{${q}_1} = ${p ? 10 : 20}\\log\\frac{${tx(b, 2)}}{${a}} = ${tx(A, 2)}\\unit{dB}`) + (p ? 'Pro výkon je před logaritmem 10.' : 'Pro napětí je před logaritmem 20.'));
});
add('urovne', 0, 2, 'urovne-decibel', () => {
  const [d, p, u] = pick([[3, '2×', '1,41×'], [6, '4×', '2×'], [10, '10×', '3,16×'], [20, '100×', '10×'], [40, '10 000×', '100×']]), v = Math.random() < 0.5;
  return SA(`Kolikrát se zvětší ${v ? 'napětí' : 'výkon'} při zvětšení úrovně o ${d} dB?`, v ? u : p, [...new Set([p, u, `${d}×`, '1000×', '5×'])].slice(0, 5), `Pro ${v ? 'napětí' : 'výkon'} platí poměr 10 na ${d}/${v ? 20 : 10}, tedy ${v ? u : p}. ${v ? 'Výkon' : 'Napětí'} by vzrostl${v ? '' : 'o'} ${v ? p : u}.`);
});
add('urovne', 0, 3, 'urovne-decibel', () => {
  const g = pick([20, 26, 30, 34, 40]), a = -pick([3, 6, 10, 14]), h = pick([6, 10, 12]), A = g + a + h, U = pick([1, 2, 5]), V = U * 10 ** (A / 20);
  return NU(`Signál ${U} mV projde zesilovačem ${g} dB, útlumovým článkem ${neg(a, 0).replace(/[()]/g, '').replace('-', '−')} dB a zesilovačem ${h} dB. Jaké je napětí na výstupu?`, V, V * 0.015, 'mV', al(`A &= ${g} + (${a}) + ${h} = ${A}\\unit{dB}`, `U_2 &= ${U}\\cdot10^{${A}/20} = ${tx(V, V < 100 ? 1 : 0)}\\unit{mV}`));
});
add('urovne', 0, 4, 'urovne-napeti', () => {
  const Upp = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2, 3]), U = Upp / 2 * rms, P = U * U / 50 * 1000, m = 10 * lg(P), d = P < 1 ? 3 : 2;
  return TB(`Sinus s U<sub>pp</sub> = ${fmt(Upp, 1)} V je na odporu 50 Ω. Vypočítej úrovně.`, ['Úroveň', 'Hodnota'], [['dBm', { v: m, tol: 0.1 }], ['dBµ', { v: m + 30, tol: 0.1 }], ['dBmV', { v: 20 * lg(U * 1000), tol: 0.1 }]],
    al(`U &= \\frac{U_{pp}}{2\\sqrt2} = ${tx(U, 3)}\\unit{V}`, `P &= \\frac{U^2}{R} = ${tx(P, d)}\\unit{mW}`, `L &= 10\\log\\frac{${tx(P, d)}}{1} = ${tx(m, 2)}\\unit{dBm}`, `L &= ${tx(m, 2)} + 30 = ${tx(m + 30, 2)}\\unit{dB\\mu}`, `L &= 20\\log\\frac{${tx(U * 1000, 1)}}{1} = ${tx(20 * lg(U * 1000), 2)}\\unit{dBmV}`));
});
add('urovne', 0, 4, 'urovne-zpet', () => {
  const L = pick([-30, -26, -20, -16, -13, -7, -3, 3, 7, 10, 13]), P = 10 ** (L / 10), U = Math.sqrt(P * 0.05) * 1000, pp = Math.random() < 0.4, r = pp ? U * 2 * Math.SQRT2 : U;
  return NU(`Spektrální analyzátor se vstupem 50 Ω ukazuje sinusovou složku ${sgn(L, 0)} dBm. Jaká je ${pp ? 'mezivrcholová' : 'efektivní'} hodnota napětí?`, r, r * 0.015, 'mV', al(`P &= 10^{${L}/10}\\cdot1 = ${tx(P, P < 0.1 ? 4 : 3)}\\unit{mW}`, `U &= \\sqrt{P\\cdot R} = ${tx(U, 1)}\\unit{mV}`, ...(pp ? [`U_{pp} &= 2\\sqrt2\\cdot U = ${tx(r, 1)}\\unit{mV}`] : [])) + 'dBm je výkonová úroveň, proto nejde převést přímo přes 10<sup>L/20</sup>.');
});
add('urovne', 0, 2, 'urovne-absolutni', () => cls([['dBm', 'výkon vůči 1 mW'], ['dBµ', 'výkon vůči 1 µW'], ['dBV', 'napětí vůči 1 V'], ['dBmV', 'napětí vůči 1 mV'], ['dB', 'jen poměr dvou hodnot']],
  ['výkon vůči 1 mW', 'výkon vůči 1 µW', 'napětí vůči 1 V', 'napětí vůči 1 mV', 'jen poměr dvou hodnot'], x => `Co udává jednotka <b>${x}</b>?`, p => `${p[0]}: ${p[1]}`, { mq: 'Přiřaď jednotce význam.' }));
add('urovne', 0, 2, 'urovne-absolutni', () => {
  const [a, b, k] = pick([['dBm', 'dBµ', 30], ['dBµ', 'dBm', -30], ['dBV', 'dBmV', 60], ['dBmV', 'dBV', -60]]), L = k > 0 ? pick([-25, -12, -5, 4, 10]) : pick([8, 15, 27, 42]);
  return NU(`Převeď ${sgn(L, 0)} ${a} na ${b}.`, L + k, 0.01, b, `Vztažná hodnota je tisíckrát ${k > 0 ? 'menší' : 'větší'}, ${Math.abs(k) === 30 ? 'u výkonu to je 10 · log 1000 = 30 dB' : 'u napětí to je 20 · log 1000 = 60 dB'}: ${sgn(L, 0)} ${k > 0 ? '+' : '−'} ${Math.abs(k)} = ${sgn(L + k, 0)} ${b}.`);
});

/* ================= spectrum ================= */
/* line spectrum [[f, y]] with labelled axes */
const spc = (L, fs, y0, y1, dy, yl, xl) => { const X = f => 46 + (f - fs[0]) / (fs[1] - fs[0]) * 300, Y = v => 200 - (v - y0) / (y1 - y0) * 180, T = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" font-size="12" fill="var(--ink)" text-anchor="${a}">${s}</text>`; let g = '', t = '';
  for (let v = y0; v <= y1 + 1e-9; v += dy) { g += `M46 ${Y(v)}H346`; t += T(40, Y(v) + 4, sgn(v, dy < 1 ? 1 : 0), 'end') }
  for (let f = fs[0]; f <= fs[1] + 1e-9; f += fs[2]) t += T(X(f), 217, fmt(f, 0));
  return `<svg viewBox="0 0 370 240" width="370" style="max-width:100%" role="img" aria-label="Čárové spektrum"><path d="${g}M46 20V200" fill="none" stroke="var(--line)"/>${t}${T(46, 12, yl)}${T(196, 235, xl)}<path d="${L.map(([f, v]) => `M${X(f)} 200V${Y(v)}`).join('')}" stroke="var(--c1)" stroke-width="4" fill="none"/></svg>` };
/* RF signal on the oscilloscope screen: envelope e(x), x in divisions, only between a and b */
const rf = (e, a = 0, b = 10) => { let p = ''; for (let i = a * 40; i <= b * 40; i++) p += (p ? 'L' : 'M') + (i * 0.65).toFixed(1) + ' ' + (104 - (i % 2 ? -1 : 1) * e(i / 40) * 26).toFixed(1); return scr(p).replace('stroke-width="2.2"', 'stroke-width="1"') };

const amRow = (A, B, s) => al(`m &= \\frac{U_{max} - U_{min}}{U_{max} + U_{min}}\\cdot100 = \\frac{${tx(A * s, 2)} - ${tx(B * s, 2)}}{${tx(A * s, 2)} + ${tx(B * s, 2)}}\\cdot100 = ${tx((A - B) / (A + B) * 100, 1)}\\unit{\\%}`, `U_n &= \\frac{U_{max} + U_{min}}{2} = ${tx((A + B) / 2 * s, 2)}\\unit{V}`);
const AMP = [[3, 1], [3.5, 1.5], [3, 1.5], [3.5, 0.5], [2.5, 0.5], [3.5, 1], [3, 2]];
add('spektrum', 0, 4, 'spektrum-am', () => {
  const [A, B] = pick(AMP), s = pick([0.5, 1, 2]), m = (A - B) / (A + B) * 100, Un = (A + B) / 2 * s, trap = Math.random() < 0.5;
  return TB(`Na obrazovce je signál AM ${trap ? 'v režimu XY (lichoběžník)' : 'v čase'}, citlivost ${fmt(s, 1)} V/dílek. Urči hloubku modulace a amplitudu nosného signálu.<br>${trap ? rf(x => B + (A - B) * (x - 2) / 6, 2, 8) : rf(x => (A + B) / 2 + (A - B) / 2 * Math.sin(2 * Math.PI * x / 5))}`, ['Veličina', 'Hodnota'], [['hloubka modulace [%]', { v: m, tol: 2 }], ['amplituda nosné [V]', { v: Un, tol: Un * 0.03 }]], amRow(A, B, s));
});
add('spektrum', 0, 3, 'spektrum-am', () => {
  const fn = pick([100, 200, 500]), fm = pick([2, 3, 5, 10]), Un = pick([2, 4, 5, 10]), m = pick([20, 30, 40, 50, 60, 80]), U = m / 100 * Un / 2;
  return TB(`Signál AM má nosnou ${Un} V na ${fn} kHz, modulační kmitočet ${fm} kHz a hloubku modulace ${m} %. Popiš jeho spektrum.`, ['Čára', 'Hodnota'], [['nižší postranní kmitočet [kHz]', { v: fn - fm, tol: 0.01 }], ['vyšší postranní kmitočet [kHz]', { v: fn + fm, tol: 0.01 }], ['amplituda postranní čáry [V]', { v: U, tol: U * 0.015 }]],
    al(`f_n \\pm f_m &= ${fn} \\pm ${fm}\\unit{kHz}`, `U_{post} &= \\frac{m\\cdot U_n}{2} = \\frac{${tx(m / 100, 1)}\\cdot${Un}}{2} = ${tx(U, 2)}\\unit{V}`));
});
add('spektrum', 0, 3, 'spektrum-am', () => {
  const Un = pick([2, 4]), m = pick([0.4, 0.5, 0.6, 0.8]), fm = pick([2, 4, 5]), U = m * Un / 2;
  return TB(`Ve spektru jsou tři čáry s amplitudami ${fmt(U, 1)} V, ${Un} V a ${fmt(U, 1)} V. Urči hloubku modulace a modulační kmitočet.<br>${spc([[100 - fm, U], [100, Un], [100 + fm, U]], [90, 110, 2], 0, Un, Un / 4, 'U [V]', 'f [kHz]')}`, ['Veličina', 'Hodnota'], [['hloubka modulace [%]', { v: m * 100, tol: 1 }], ['modulační kmitočet [kHz]', { v: fm, tol: 0.3 }]],
    al(`m &= \\frac{2\\,U_{post}}{U_n}\\cdot100 = \\frac{2\\cdot${tx(U, 1)}}{${Un}}\\cdot100 = ${tx(m * 100, 0)}\\unit{\\%}`) + `Modulační kmitočet je vzdálenost postranní čáry od nosné, tedy ${fm} kHz.`);
});
add('spektrum', 0, 2, 'spektrum-fm', () => {
  const f = pick([1, 2, 3, 5, 15]), k = pick([2, 4, 5, 10]), D = f * k, n = pick([88, 95, 101]);
  return NU(`Signál FM má nosnou ${n} MHz, kmitočtový zdvih ${D} kHz a modulační kmitočet ${f} kHz. Jaký je modulační index?`, k, 0.02, '', al(`m_f &= \\frac{\\Delta F}{f_m} = \\frac{${D}}{${f}} = ${k}`) + 'Kmitočet nosné se nepoužije.');
});
add('spektrum', 0, 2, 'spektrum-fm', () => cls([['mění se amplituda nosného signálu', 'AM'], ['spektrum tvoří nosná a dvě postranní čáry', 'AM'], ['popisuje ji hloubka modulace v procentech', 'AM'], ['amplituda nosného signálu je stálá', 'FM'], ['mění se kmitočet nosného signálu', 'FM'], ['popisuje ji kmitočtový zdvih', 'FM']], ['AM', 'FM'], x => `Pro harmonický modulační signál platí: <i>${x}</i>. O kterou modulaci jde?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď vlastnost modulaci.' }));

add('spektrum', 0, 3, 'spektrum-rozliseni', () => {
  const f = pick([10, 20, 50, 100, 200]), N = pick([1000, 2000, 4000, 5000, 10000]), d = f * 1000 / N;
  return TB(`FFT analyzátor vzorkuje ${f} kHz a počítá z ${N} vzorků.`, ['Veličina', 'Hodnota'], [['krok kmitočtu [Hz]', { v: d, tol: d * 0.01 }], ['délka záznamu [ms]', { v: N / f, tol: N / f * 0.01 }], ['největší kmitočet [kHz]', { v: f / 2, tol: 0.01 }]],
    al(`\\Delta f &= \\frac{f_{vz}}{N} = \\frac{${f * 1000}}{${N}} = ${tx(d, d < 10 ? 1 : 0)}\\unit{Hz}`, `T_z &= \\frac{N}{f_{vz}} = ${tx(N / f, 0)}\\unit{ms}`, `f_{max} &= \\frac{f_{vz}}{2} = ${tx(f / 2, 0)}\\unit{kHz}`));
});
add('spektrum', 0, 2, 'spektrum-rozliseni', () => S('Co zlepší kmitočtové rozlišení FFT?', ['větší počet vzorků při stejném vzorkovacím kmitočtu', 'delší záznam signálu'], ['vyšší vzorkovací kmitočet při stejném počtu vzorků', 'více bitů A/D převodníku', 'větší amplituda signálu', 'kratší záznam signálu'], 'Rozlišení je f<sub>vz</sub>/N, tedy převrácená hodnota délky záznamu.'));

const HET = ['vstupní filtr', 'směšovač', 'mezifrekvenční filtr', 'detektor obálky', 'video filtr', 'displej'], FFA = ['antialiasing filtr', 'A/D převodník', 'paměť', 'výpočet FFT', 'displej'];
add('spektrum', 0, 3, 'spektrum-heterodyn', () => { const h = Math.random() < 0.6, C = h ? HET : FFA, i = R(C.length - 1);
  return S(`Který blok ${h ? 'heterodynního' : 'FFT'} spektrálního analyzátoru chybí? ${C.map((b, j) => j === i ? '<b>?</b>' : b).join(' → ')}`, C[i], ['D/A převodník', 'pásmová zádrž', 'čítač', 'fázový detektor', 'měřicí transformátor'], `Celý řetězec: ${C.join(' → ')}.${h ? ' Do směšovače vede i laditelný oscilátor.' : ''}`) });
add('spektrum', 0, 2, 'spektrum-heterodyn', () => OR('Seřaď bloky heterodynního spektrálního analyzátoru podle cesty signálu.', HET, 'Směšovač posune signál na mezifrekvenci, filtr vybere úzké pásmo, detektor určí velikost a video filtr ji vyhladí.'));
add('spektrum', 0, 3, 'spektrum-heterodyn', () => cls([['násobí vstup se signálem oscilátoru', 'směšovač'], ['vytváří součty a rozdíly kmitočtů', 'směšovač'], ['určuje šířku pásma RBW', 'mezifrekvenční filtr'], ['propouští jen úzké pásmo na pevném kmitočtu', 'mezifrekvenční filtr'], ['je dolní propust, která vyhladí šum na displeji', 'video filtr'], ['zjišťuje velikost složky', 'detektor obálky'], ['současně přelaďuje oscilátor a posouvá bod na displeji', 'generátor pily']],
  ['směšovač', 'mezifrekvenční filtr', 'video filtr', 'detektor obálky', 'generátor pily'], x => `Který blok heterodynního analyzátoru: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď činnost bloku heterodynního analyzátoru.' }));
add('spektrum', 0, 2, 'spektrum-heterodyn', () => {
  const m = pick([10.7, 21.4, 70]), f = pick([80, 100, 150, 200, 433]), img = Math.random() < 0.4, r = f + m * (img ? 2 : 1);
  return NU(`Heterodynní analyzátor má mezifrekvenci ${fmt(m, 1)} MHz a oscilátor nad měřeným kmitočtem. Zobrazuje složku ${f} MHz. ${img ? 'Který vyšší vstupní kmitočet by dal stejnou mezifrekvenci?' : 'Na jaký kmitočet je naladěný oscilátor?'}`, r, 0.06, 'MHz', al(`f_{LO} &= f_{sig} + f_{MF} = ${tx(f + m, 1)}\\unit{MHz}`, ...(img ? [`f &= f_{LO} + f_{MF} = ${tx(r, 1)}\\unit{MHz}`] : [])) + (img ? 'Tento kmitočet musí odstranit vstupní filtr.' : ''));
});
add('spektrum', 0, 2, 'spektrum-heterodyn', () => tfPool([
  ['Zmenšení RBW desetkrát sníží šumové pozadí o 10 dB.', 1, 'Filtrem projde desetkrát menší výkon šumu.'], ['Menší RBW měření zrychlí.', 0, 'Užší filtr se déle ustaluje, měření trvá déle.'], ['Menší RBW lépe oddělí dvě blízké složky.', 1, 'RBW je kmitočtové rozlišení.'],
  ['Heterodynní analyzátor měří amplitudu i fázi složek.', 0, 'Fázi neměří, umí ji FFT analyzátor.'], ['Heterodynní analyzátor může přehlédnout krátký jednorázový děj.', 1, 'Kmitočty prochází postupně.'], ['Video filtr určuje kmitočtové rozlišení.', 0, 'Rozlišení určuje mezifrekvenční filtr, video filtr jen vyhlazuje.'], ['Antialiasingový filtr patří za A/D převodník.', 0, 'Musí být před ním, po vzorkování už chybu odstranit nejde.']]));
add('spektrum', 0, 3, 'spektrum-typy', () => cls([['měření do desítek GHz', 'heterodynní'], ['používá směšovač a pevný filtr', 'heterodynní'], ['prochází kmitočty postupně', 'heterodynní'], ['měří i fázi složek', 'FFT'], ['zachytí jednorázový děj', 'FFT'], ['největší kmitočet je polovina vzorkovacího', 'FFT'], ['laditelná pásmová propust bez směšovače', 'bez přeměny kmitočtu'], ['selektivní voltmetr do 100 kHz', 'bez přeměny kmitočtu']],
  ['heterodynní', 'FFT', 'bez přeměny kmitočtu'], x => `Který spektrální analyzátor: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď vlastnost analyzátoru.' }));
add('spektrum', 0, 2, 'spektrum-nastaveni', () => {
  const c = pick([10, 50, 100, 433]), s = pick([1, 2, 4, 6]);
  return TB(`Analyzátor má CENTER ${c} MHz, SPAN ${s} MHz a RBW 10 kHz. Jaké kmitočty jsou na okrajích obrazu?`, ['Okraj', 'Hodnota'], [['START [MHz]', { v: c - s / 2, tol: 0.01 }], ['STOP [MHz]', { v: c + s / 2, tol: 0.01 }]], `Od středu je na každou stranu polovina SPAN: ${c} ± ${fmt(s / 2, 1)} MHz. RBW okraje neovlivní.`);
});
add('spektrum', 0, 2, 'spektrum-nastaveni', () => {
  const a = pick([0, -10]), h = [[2, a - pick([50, 60])], [3, a - pick([40, 45, 55, 65])], [5, a - pick([70, 75])]], w = Math.max(...h.map(x => x[1])), r = a - w;
  return NU(`Na vstupu je čistý sinus 1 MHz, ostatní čáry jsou rušivé. Odečti SFDR. Čáry mají úrovně ${sgn(a, 0)}, ${h.map(x => sgn(x[1], 0)).join(', ')} dBm.<br>${spc([[1, a], ...h], [0, 6, 1], -90, 0, 10, 'L [dBm]', 'f [MHz]')}`, r, 0.5, 'dB', `Nejvyšší rušivá složka má ${sgn(w, 0)} dBm: SFDR = ${sgn(a, 0)} − (${sgn(w, 0)}) = ${r} dB.`);
});
add('spektrum', 0, 4, 'spektrum-zkresleni', () => {
  const m = Math.random() < 0.5, a = m ? pick([-10, -6, 0, 4]) : pick([-6, 0, 6]), b = a - pick([20, 24, 26, 30]), c = a - pick([26, 30, 34, 40]), x = 10 ** ((b - a) / 20), y = 10 ** ((c - a) / 20), r = Math.hypot(x, y) * 100, u = m ? 'dBm' : 'dBV';
  return NU(`Spektrum signálu obsahuje 1. harmonickou ${sgn(a, 0)} ${u}, 2. harmonickou ${sgn(b, 0)} ${u} a 3. harmonickou ${sgn(c, 0)} ${u}. Vypočítej THD.`, r, r * 0.02, '%', al(`\\frac{U_2}{U_1} &= 10^{(${b} - ${a < 0 ? `(${a})` : a})/20} = ${tx(x, 4)}`, `\\frac{U_3}{U_1} &= 10^{(${c} - ${a < 0 ? `(${a})` : a})/20} = ${tx(y, 4)}`, `THD &= \\sqrt{${tx(x, 4)}^2 + ${tx(y, 4)}^2}\\cdot100`, `&= ${tx(r, 2)}\\unit{\\%}`) + 'Decibely se nesmí sčítat přímo, nejdřív se převedou na poměr napětí.');
});
add('spektrum', 0, 3, 'spektrum-zkresleni', () => {
  const U = pick([2, 5, 10]), a = +(U * pick([0.1, 0.2, 0.3])).toFixed(1), b = +(U * pick([0.1, 0.15, 0.4])).toFixed(2), h = Math.hypot(a, b), k1 = h / U * 100, k2 = h / Math.hypot(U, h) * 100;
  return TB(`Efektivní hodnoty harmonických jsou U<sub>1</sub> = ${U} V, U<sub>2</sub> = ${fmt(a, 2)} V, U<sub>3</sub> = ${fmt(b, 2)} V.`, ['Činitel', 'Hodnota'], [['k<sub>1</sub> = THD [%]', { v: k1, tol: k1 * 0.015 }], ['k<sub>2</sub> [%]', { v: k2, tol: k2 * 0.015 }]],
    al(`\\sqrt{U_2^2 + U_3^2} &= ${tx(h, 3)}\\unit{V}`, `k_1 &= \\frac{${tx(h, 3)}}{${U}}\\cdot100 = ${tx(k1, 1)}\\unit{\\%}`, `k_2 &= \\frac{${tx(h, 3)}}{\\sqrt{${U}^2 + ${tx(h, 3)}^2}}\\cdot100 = ${tx(k2, 1)}\\unit{\\%}`));
});
add('spektrum', 0, 2, 'spektrum-zkreslomer', () => S('Který blok je v zkresloměru mezi předzesilovačem a TRMS voltmetrem a co dělá?', 'pásmová zádrž, odstraní základní harmonickou', ['pásmová propust, vybere základní harmonickou', 'pásmová zádrž, odstraní vyšší harmonické', 'směšovač, posune signál na mezifrekvenci', 'dolní propust, odstraní vyšší harmonické'], 'Po odstranění základní harmonické zůstanou jen vyšší harmonické, které voltmetr porovná s celým signálem.'));
add('spektrum', 0, 2, 'spektrum-zkreslomer', () => {
  const a = pick([2, 5, 10]), k = pick([1.5, 2, 3.5, 5, 8]), b = a * k * 10;
  return NU(`Zkresloměr bez zádrže naměřil ${a} V, se zařazenou a naladěnou zádrží ${fmt(b, 0)} mV. Jaké zkreslení ukáže?`, k, k * 0.01, '%', al(`k_2 &= \\frac{${tx(b / 1000, 3)}}{${a}}\\cdot100 = ${tx(k, 1)}\\unit{\\%}`) + 'Bez zádrže měří celý signál, proto jde o k<sub>2</sub>. Pro takto malé zkreslení je prakticky rovný THD.');
});


/* ================= counter ================= */
const th = x => fmt(x, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'), txh = x => fmt(x, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const CNT = ['krystalový oscilátor', 'dělič kmitočtu', 'ovládání hradla', 'hradlo', 'čítač', 'displej'];
add('kmitocet', 0, 3, 'kmitocet-citani', () => {
  const [T, t] = pick([[0.001, '1 ms'], [0.01, '10 ms'], [0.1, '100 ms'], [1, '1 s'], [10, '10 s']]), N = 1200 + R(90000), f = N / T / 1000;
  return NU(`Čítač s oscilátorem 10 MHz měří kmitočet. Hradlo bylo otevřené ${t} a napočítalo se ${th(N)} impulzů. Jaký je kmitočet?`, f, f * 0.0005, 'kHz', al(`f_x &= \\frac{N}{T_H} = \\frac{${txh(N)}}{${tx(T, T < 1 ? Math.round(-lg(T)) : 0)}} = ${tx(f, f < 100 ? 3 : 1)}\\unit{kHz}`) + 'Kmitočet oscilátoru se nepoužije, z něj je odvozená doba hradla.');
});
add('kmitocet', 0, 3, 'kmitocet-perioda', () => {
  const f0 = pick([1, 10, 100]), N = 2000 + R(80000), T = N / f0 / 1000, f = 1000 / T;
  return TB(`Čítač v režimu perioda má oscilátor ${f0} MHz a nastavenou dobu hradla 1 s pro měření kmitočtu. Během jedné periody napočítal ${th(N)} impulzů.`, ['Veličina', 'Hodnota'], [['perioda [ms]', { v: T, tol: T * 0.002 }], ['kmitočet [Hz]', { v: f, tol: f * 0.002 }]],
    al(`T_x &= \\frac{N}{f_0} = \\frac{${txh(N)}}{${f0}\\cdot10^6} = ${tx(T, 4)}\\unit{ms}`, `f_x &= \\frac{1}{T_x} = ${tx(f, 2)}\\unit{Hz}`) + 'Doba hradla 1 s se při měření periody nepoužije.');
});
add('kmitocet', 0, 4, 'kmitocet-kvantovani', () => {
  const f = pick([20, 50, 100, 400]), T = pick([1, 10]), f0 = pick([1, 10]), N1 = f * T, N2 = f0 * 1e6 / f, a = 100 / N1, b = 100 / N2;
  return TB(`Signál má ${f} Hz, čítač dobu hradla ${T} s a oscilátor ${f0} MHz. Porovnej relativní kvantovací chybu obou způsobů.`, ['Způsob', 'Chyba [%]'], [['měření kmitočtu', { v: a, tol: a * 0.02 }], ['měření periody', { v: b, tol: b * 0.02 }]],
    al(`\\delta_f &= \\frac{100}{f_x\\cdot T_H} = \\frac{100}{${f}\\cdot${T}} = ${tx(a, a < 0.1 ? 3 : 2)}\\unit{\\%}`, `\\delta_T &= \\frac{100\\cdot f_x}{f_0} = \\frac{100\\cdot${f}}{${f0}\\cdot10^6} = ${tx(b, 5)}\\unit{\\%}`) + 'Nízký kmitočet je lepší měřit přes periodu.');
});
add('kmitocet', 0, 2, 'kmitocet-kvantovani', () => {
  const f0 = pick([1, 10, 100]), [T, t] = pick([[0.1, '100 ms'], [1, '1 s'], [10, '10 s']]), h = Math.sqrt(f0 * 1e6 / T), lo = Math.random() < 0.5, f = lo ? h / pick([5, 20, 50]) : h * pick([5, 20, 50]), r = Number(f.toPrecision(1)), ft = r >= 1000 ? th(r / 1000) + ' kHz' : th(r) + ' Hz';
  return SA(`Čítač má oscilátor ${f0} MHz a dobu hradla ${t}. Který způsob dá pro signál ${ft} menší kvantovací chybu?`, lo ? 'měření periody' : 'přímé měření kmitočtu', ['měření periody', 'přímé měření kmitočtu', 'oba stejnou'], al(`f_h &= \\sqrt{\\frac{f_0}{T_H}} = ${h >= 1000 ? tx(h / 1000, 2) + '\\unit{kHz}' : tx(h, 0) + '\\unit{Hz}'}`) + `Měřený kmitočet je ${lo ? 'pod' : 'nad'} hraničním, proto je lepší ${lo ? 'perioda' : 'přímé měření'}.`, { keep: true });
});
add('kmitocet', 0, 2, 'kmitocet-kvantovani', () => {
  const f = pick([5, 10, 20, 50, 100]), [d, n] = pick([[0.1, 1000], [0.01, 10000], [0.001, 100000]]), T = n / f;
  return NU(`Kmitočet kolem ${f} Hz se má přímo změřit s kvantovací chybou ${fmt(d, Math.round(-lg(d)))} %. Oscilátor má 10 MHz. Jak dlouho musí být otevřené hradlo?`, T, T * 0.01, 's', al(`N &= \\frac{100}{\\delta_k} = ${txh(n)}`, `T_H &= \\frac{N}{f_x} = \\frac{${txh(n)}}{${f}} = ${txh(T)}\\unit{s}`) + 'Proto se nízké kmitočty měří přes periodu.');
});
add('kmitocet', 0, 3, 'kmitocet-chyby', () => {
  const f = pick([1, 2, 5, 10, 20]), T = pick([0.1, 1, 10]), d = pick([0.5, 1, 2, 5]), a = d * f, b = 1 / T;
  return TB(`Čítač měří ${f} MHz s dobou hradla ${fmt(T, T < 1 ? 1 : 0)} s. Oscilátor má chybu ${fmt(d, 1)} · 10<sup>−6</sup>.`, ['Chyba', 'Hodnota'], [['časové základny [Hz]', { v: a, tol: a * 0.01 }], ['kvantovací [Hz]', { v: b, tol: b * 0.01 }], ['celková [Hz]', { v: a + b, tol: (a + b) * 0.01 }]],
    al(`\\Delta_0 &= ${tx(d, 1)}\\cdot10^{-6}\\cdot${f}\\cdot10^6 = ${tx(a, 1)}\\unit{Hz}`, `\\Delta_k &= \\frac{1}{T_H} = ${tx(b, 1)}\\unit{Hz}`, `\\Delta_f &= ${tx(a, 1)} + ${tx(b, 1)} = ${tx(a + b, 1)}\\unit{Hz}`));
});
add('kmitocet', 0, 2, 'kmitocet-chyby', () => cls([['nepřesnost krystalového oscilátoru', 'časové základny'], ['stárnutí a teplotní závislost krystalu', 'časové základny'], ['výsledek se může lišit o jeden impulz', 'kvantovací'], ['otevření hradla není sladěné s počítanými impulzy', 'kvantovací'], ['šum posune okamžik START', 'spouštění'], ['je náhodná a při měření kmitočtu se neuplatní', 'spouštění'], ['signály START a STOP mají různě dlouhé kabely', 'systematická']],
  ['časové základny', 'kvantovací', 'spouštění', 'systematická'], x => `O kterou chybu čítače jde: <i>${x}</i>?`, p => `${p[0]} → chyba ${p[1]}`, { keep: true, mq: 'Přiřaď příčině chybu čítače.' }));
add('kmitocet', 0, 3, 'kmitocet-schema', () => { const i = R(5);
  return S(`Který blok čítače chybí v řetězci, který při měření kmitočtu řídí a počítá impulzy? ${CNT.map((b, j) => j === i ? '<b>?</b>' : b).join(' → ')}`, CNT[i], ['směšovač', 'D/A převodník', 'pásmová zádrž', 'usměrňovač', 'fázový detektor'], `Oscilátor a dělič vytvoří přesnou dobu, po kterou hradlo propouští impulzy ze vstupních obvodů do čítače.`) });
add('kmitocet', 0, 2, 'kmitocet-schema', () => cls([['porovná signál s úrovní a vytvoří obdélník', 'komparátor ve vstupních obvodech'], ['z kmitočtu oscilátoru vytvoří dobu 1 s', 'dělič kmitočtu'], ['propouští impulzy mezi START a STOP', 'hradlo'], ['vytváří impulzy START a STOP', 'ovládání hradla'], ['je zdrojem přesného referenčního kmitočtu', 'krystalový oscilátor']],
  ['komparátor ve vstupních obvodech', 'dělič kmitočtu', 'hradlo', 'ovládání hradla', 'krystalový oscilátor'], x => `Který blok čítače: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { mq: 'Přiřaď činnost bloku čítače.' }));
add('kmitocet', 0, 2, 'kmitocet-perioda', () => { const k = Math.random() < 0.5; return SA(`Co prochází hradlem do čítače a co hradlo otevírá, když se měří <b>${k ? 'perioda' : 'kmitočet'}</b>?`, k ? 'procházejí impulzy oscilátoru, otevírá měřený signál' : 'prochází měřený signál, otevírá doba odvozená z oscilátoru',
  ['procházejí impulzy oscilátoru, otevírá měřený signál', 'prochází měřený signál, otevírá doba odvozená z oscilátoru', 'prochází měřený signál, otevírá měřený signál'], 'U kmitočtu je známá doba a počítají se periody signálu. U periody se počítají známé impulzy během jedné periody.') });
add('kmitocet', 0, 2, 'kmitocet-metody', () => tfPool([
  ['Lissajousova metoda je vhodná i pro obdélníkové signály.', 0, 'Použije se jen pro sinusové signály.'], ['Srovnávací metodu v režimu u(t) jde použít i pro nesinusové signály.', 1, 'Porovnávají se jen délky period.'],
  ['Časový interval jde měřit i jedním vstupem čítače.', 1, 'START a STOP se odvodí z hran nebo úrovní téhož signálu.'], ['Delší doba hradla zmenší chybu oscilátoru.', 0, 'Zmenší jen kvantovací chybu.'],
  ['Chyba spouštění se uplatní při měření periody.', 1, 'Šum posune okamžik otevření nebo zavření hradla.'], ['Převodník kmitočtu na napětí dá údaj bez ladění.', 1, 'Je to metoda s přímým údajem.']]));
add('kmitocet', 0, 3, 'kmitocet-lissajous', () => {
  const [a, b] = pick([[1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1]]), f = pick([100, 200, 300, 600, 1200]), r = f * b / a, p = a % 2 && b % 2 ? 0.5 : 0.35;
  let d = ''; for (let i = 0; i <= 500; i++) { const t = i / 500 * 2 * Math.PI; d += (i ? 'L' : 'M') + (130 + 78 * Math.sin(a * t)).toFixed(1) + ' ' + (104 - 78 * Math.sin(b * t + p)).toFixed(1) }
  return NU(`Na vodorovnou osu je přivedený signál ${f} Hz, na svislou neznámý kmitočet. Obrazec stojí. Jaký je neznámý kmitočet?<br>${scr(d)}`, r, r * 0.01, 'Hz', al(`f_Y &= f_X\\cdot\\frac{n_h}{n_b} = ${f}\\cdot\\frac{${b}}{${a}} = ${tx(r, 0)}\\unit{Hz}`) + `Doteky nahoře: ${b}, z boku: ${a}.`);
});

/* ================= phase ================= */
add('faze', 0, 4, 'faze-cas', () => {
  const T = pick([4, 5, 8]), d = pick([0.5, 1, 1.5]), t = pick([0.1, 0.2, 0.5, 1]), phi = d / T * 360, w = 2 * Math.PI / T;
  return TB(`Časová základna je ${fmt(t, 1)} ms/dílek. Urči zpoždění čárkovaného průběhu za plným.<br>${scr(x => 3 * Math.sin(w * x), x => 2 * Math.sin(w * (x - d)))}`, ['Veličina', 'Hodnota'], [['časový posun [ms]', { v: d * t, tol: 0.12 * t }], ['fázový posuv [°]', { v: phi, tol: 0.12 / T * 360 }]],
    al(`\\Delta t &= ${tx(d, 1)}\\cdot${tx(t, 1)} = ${tx(d * t, 2)}\\unit{ms}`, `T &= ${T}\\cdot${tx(t, 1)} = ${tx(T * t, 1)}\\unit{ms}`, `\\varphi &= \\frac{\\Delta t}{T}\\cdot360 = ${tx(phi, 1)}^\\circ`));
});
add('faze', 0, 3, 'faze-cas', () => {
  const f = pick([50, 100, 400, 1000, 5000]), p = pick([15, 30, 45, 60, 72, 90, 120]), us = p / 360 / f * 1e6, inv = Math.random() < 0.4;
  return inv ? NU(`Dva signály ${f} Hz mají fázový posuv ${p}°. Jaký je časový posun?`, us, us * 0.01, 'µs', al(`\\Delta t &= \\frac{\\varphi}{360}\\cdot\\frac{1}{f} = \\frac{${p}}{360\\cdot${f}} = ${tx(us, 1)}\\unit{\\mu s}`))
    : NU(`Dva signály ${f} Hz jsou posunuté o ${fmt(us, 1)} µs. Jaký je fázový posuv?`, p, p * 0.01, '°', al(`T &= \\frac{1}{f} = ${tx(1e6 / f, 0)}\\unit{\\mu s}`, `\\varphi &= \\frac{\\Delta t}{T}\\cdot360 = \\frac{${tx(us, 1)}}{${tx(1e6 / f, 0)}}\\cdot360 = ${p}^\\circ`));
});
add('faze', 0, 4, 'faze-lissajous', () => {
  const Y = pick([2, 3, 3.5]), y = Y === 2 ? pick([1, 1.5]) : pick([1, 1.5, 2, 2.5]), l = Math.random() < 0.5, a = Math.asin(y / Y), p = l ? Math.PI - a : a, g = p * 180 / Math.PI;
  let d = ''; for (let i = 0; i <= 300; i++) { const t = i / 300 * 2 * Math.PI; d += (i ? 'L' : 'M') + (130 + 78 * Math.sin(t)).toFixed(1) + ' ' + (104 - 26 * Y * Math.sin(t - p)).toFixed(1) }
  return NU(`Urči z obrazce velikost fázového posuvu (0° až 180°).<br>${scr(d)}`, g, 4, '°', al(`\\arcsin\\frac{Y_0}{Y_m} &= \\arcsin\\frac{${tx(y, 1)}}{${tx(Y, 1)}} = ${tx(a * 180 / Math.PI, 1)}^\\circ`) + (l ? `Elipsa je nakloněná doleva: 180° − ${fmt(a * 180 / Math.PI, 1)}° = ${fmt(g, 1)}°.` : 'Elipsa je nakloněná doprava, úhel je menší než 90°.'));
});
add('faze', 0, 3, 'faze-citac', () => {
  const f0 = pick([1, 10]), f = pick([50, 100, 200, 500]), n = f0 * 1e6 / f, k = Math.round(n * pick([0.05, 0.1, 0.125, 0.2, 0.31])), p = k / n * 360;
  return TB(`Číslicový fázoměr má oscilátor ${f0} MHz. Mezi START a STOP napočítal ${th(k)} impulzů, za celou periodu ${th(n)}.`, ['Veličina', 'Hodnota'], [['fázový posuv [°]', { v: p, tol: p * 0.01 }], ['časový posun [µs]', { v: k / f0, tol: k / f0 * 0.01 }]],
    al(`\\varphi &= \\frac{N_{\\Delta t}}{N_T}\\cdot360 = \\frac{${txh(k)}}{${txh(n)}}\\cdot360 = ${tx(p, 1)}^\\circ`, `\\Delta t &= \\frac{N_{\\Delta t}}{f_0} = ${txh(k / f0)}\\unit{\\mu s}`));
});
add('faze', 0, 2, 'faze-citac', () => {
  const f0 = pick([10, 100]), f = pick([1, 10, 50, 100, 200]), d = 360 * f / f0 / 1000;
  return NU(`Fázoměr s čítačem má oscilátor ${f0} MHz a měří signály ${f} kHz. Jakému úhlu odpovídá jeden impulz?`, d, d * 0.02, '°', al(`N_T &= \\frac{f_0}{f} = ${txh(f0 * 1000 / f)}`, `\\Delta\\varphi &= \\frac{360}{N_T} = ${tx(d, d < 0.1 ? 4 : 2)}^\\circ`) + 'S rostoucím kmitočtem signálu se rozlišení zhoršuje.');
});
add('faze', 0, 2, 'faze-lissajous', () => cls([['úsečka stoupající doprava', '0°'], ['kružnice při stejných výchylkách', '90°'], ['úsečka klesající doprava', '180°'], ['elipsa nakloněná doprava', 'mezi 0° a 90°'], ['elipsa nakloněná doleva', 'mezi 90° a 180°']],
  ['0°', 'mezi 0° a 90°', '90°', 'mezi 90° a 180°', '180°'], x => `Osciloskop v režimu XY, stejné kmitočty: <i>${x}</i>. Jaký je fázový posuv?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď obrazci fázový posuv.' }));
add('faze', 0, 2, 'faze-metody', () => M('Které metody měření fázového posuvu jde použít i pro nesinusové signály?', ['odečet Δt a T z osciloskopu', 'univerzální čítač'], ['Lissajousův obrazec', 'kompenzační metoda'], 'Lissajousův obrazec i kompenzace předpokládají sinus. Měření času potřebuje jen stejný kmitočet obou signálů.'));
add('faze', 0, 2, 'faze-metody', () => tfPool([
  ['Fázový posuv jde určit i mezi signály s různým kmitočtem.', 0, 'Oba signály musí mít stejný kmitočet, jinak se posun stále mění.'], ['Z elipsy poznáš, který ze signálů je zpožděný.', 0, 'Posuv +φ a −φ dá stejný obrazec.'],
  ['Číslicová metoda zachytí posuv v každé periodě.', 1, 'Měří se Δt i T jednotlivých period.'], ['Číslicová metoda je nejpřesnější na vysokých kmitočtech.', 0, 'Na vysokých kmitočtech se napočítá málo impulzů.'], ['U kompenzační metody je při vyrovnání rozdíl napětí nulový.', 1, 'Napětí mají stejnou velikost, fázi i kmitočet.'], ['Při posuvu 90° a stejných výchylkách je obrazcem kružnice.', 1, 'Elipsa přejde v kružnici.']]));


/* ================= current ================= */
add('proud', 0, 4, 'proud-bocnik', () => {
  const Ia = pick([0.1, 0.5, 1, 2, 5, 10]), Ra = pick([5, 10, 20, 50, 100, 200]), n = pick([10, 20, 50, 100, 200]), In = Ia * n, Rb = Ra / (n - 1), d = Rb < 1 ? 4 : 3;
  return TB(`Miliampérmetr s rozsahem ${fmt(Ia, 1)} mA a vnitřním odporem ${Ra} Ω má měřit do ${fmt(In, 0)} mA.`, ['Veličina', 'Hodnota'], [['odpor bočníku [Ω]', { v: Rb, tol: Rb * 0.01 }], ['úbytek při plném rozsahu [mV]', { v: Ra * Ia, tol: Ra * Ia * 0.01 }]],
    al(`n &= \\frac{I_N}{I_A} = \\frac{${tx(In, 0)}}{${tx(Ia, 1)}} = ${n}`, `R_B &= \\frac{R_A}{n - 1} = \\frac{${Ra}}{${n - 1}} = ${tx(Rb, d)}\\unit{Ω}`, `U &= R_A\\cdot I_A = ${Ra}\\cdot${tx(Ia, 1)} = ${tx(Ra * Ia, 0)}\\unit{mV}`));
});
add('proud', 0, 2, 'proud-bocnik', () => {
  const In = pick([50, 100, 200, 500, 1000]), Un = pick([60, 100, 150]), U = +(Un * (0.2 + 0.7 * Math.random())).toFixed(1), I = In * U / Un;
  return NU(`Bočník ${In} A / ${Un} mV je zapojený v obvodu. Milivoltmetr s rozsahem 200 mV na něm ukazuje ${fmt(U, 1)} mV. Jaký teče proud?`, I, I * 0.01, 'A', al(`I &= I_n\\cdot\\frac{U}{U_n} = ${In}\\cdot\\frac{${tx(U, 1)}}{${Un}} = ${tx(I, 1)}\\unit{A}`) + 'Rozsah milivoltmetru se do výpočtu nedosazuje.');
});
add('proud', 0, 3, 'proud-mtp', () => {
  const I1 = pick([50, 100, 200, 400, 600, 1000]), I2 = pick([1, 5]), i = +(I2 * (0.3 + 0.6 * Math.random())).toFixed(2), I = I1 / I2 * i;
  return NU(`Měřicí transformátor proudu ${I1} A / ${I2} A má na sekundáru ampérmetr s rozsahem 10 A, který ukazuje ${fmt(i, 2)} A. Jaký je primární proud?`, I, I * 0.005, 'A', al(`p_I &= \\frac{${I1}}{${I2}} = ${tx(I1 / I2, 0)}`, `I_1 &= p_I\\cdot I_2 = ${tx(I1 / I2, 0)}\\cdot${tx(i, 2)} = ${tx(I, 1)}\\unit{A}`));
});
add('proud', 0, 2, 'proud-mtp', () => {
  const N1 = pick([1, 2, 4, 5]), p = pick([20, 40, 80, 100, 200]);
  return NU(`Transformátor proudu má převod ${p * 5} A / 5 A a primár s ${N1} ${N1 === 1 ? 'závitem' : 'závity'}. Kolik závitů má sekundár?`, N1 * p, 0.5, 'závitů', al(`\\frac{I_1}{I_2} &= \\frac{N_2}{N_1} = ${p}`, `N_2 &= ${p}\\cdot${N1} = ${N1 * p}`) + 'Poměr závitů je opačný než u transformátoru napětí.');
});
add('proud', 0, 4, 'proud-mtp', () => cls([['primár je v sérii se zátěží', 'MTP'], ['sekundár se nesmí rozpojit', 'MTP'], ['pracuje téměř nakrátko', 'MTP'], ['jmenovitý sekundár 1 A nebo 5 A', 'MTP'], ['primár je paralelně k obvodu', 'MTN'], ['sekundár se nesmí zkratovat', 'MTN'], ['pracuje téměř naprázdno', 'MTN'], ['jmenovitý sekundár 100 V', 'MTN']],
  ['MTP', 'MTN'], x => `Měřicí transformátor proudu (MTP), nebo napětí (MTN): <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď vlastnost transformátoru proudu (MTP) nebo napětí (MTN).' }));
add('proud', 0, 2, 'proud-mtp', () => S('Co se stane, když se za provozu rozpojí sekundár transformátoru proudu?', 'jádro se přesytí a přehřeje a na svorkách vznikne nebezpečné napětí', ['nic, transformátor jen přestane měřit', 'primární proud klesne na nulu', 'sekundárem poteče nebezpečně velký proud', 'převod se zdvojnásobí a přístroj se zničí'], 'Primární proud určuje zátěž a nezmění se. Chybí ale sekundární proud, který by jeho magnetický účinek rušil. Proto se sekundár před odpojením přístroje zkratuje.'));
add('proud', 0, 3, 'proud-prehled', () => cls([['stejnosměrný proud 300 A bez rozpojení obvodu', 'kleště s Hallovou sondou'], ['stejnosměrný proud akumulátoru, který se nesmí odpojit', 'kleště s Hallovou sondou'], ['střídavý proud 400 A trvale v rozvaděči', 'transformátor proudu'], ['proud vysokonapěťového vedení 50 Hz', 'transformátor proudu'], ['proud 50 pA', 'převodník s operačním zesilovačem'], ['proud fotodiody 20 nA', 'převodník s operačním zesilovačem'], ['stejnosměrný proud 2 A v rozpojitelném obvodu, levně', 'bočník']],
  ['kleště s Hallovou sondou', 'transformátor proudu', 'převodník s operačním zesilovačem', 'bočník'], x => `Co zvolíš: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď úloze vhodný způsob měření proudu.' }));
add('proud', 0, 2, 'proud-maly', () => {
  const [Rf, r] = pick([[1e6, '1 MΩ'], [1e7, '10 MΩ'], [1e8, '100 MΩ'], [1e9, '1 GΩ']]), U = 5 + R(400), I = U / 1000 / Rf, [k, u] = I >= 1e-6 ? [1e6, 'µA'] : I >= 1e-9 ? [1e9, 'nA'] : [1e12, 'pA'];
  return NU(`Převodník proudu na napětí má ve zpětné vazbě ${r} a na výstupu −${U} mV. Jaký je vstupní proud?`, I * k, I * k * 0.01, u, al(`I_X &= -\\frac{U_2}{R} = \\frac{${tx(U / 1000, 3)}}{10^{${Math.round(lg(Rf))}}} = ${tx(I * k, 2)}\\unit{${u === 'µA' ? '\\mu A' : u}}`));
});
add('proud', 0, 2, 'proud-kleste', () => {
  const n = pick([2, 3, 4, 5, 10]), I = pick([0.3, 0.4, 0.8, 1.2, 1.5]), both = Math.random() < 0.3;
  return both ? NU(`Klešťový ampérmetr obepíná oba vodiče přívodu spotřebiče, který odebírá ${fmt(I * 5, 1)} A. Kolik přibližně ukáže?`, 0, 0.05, 'A', 'Proudy v obou vodičích jsou stejné a tečou opačně, jejich magnetická pole se odečtou. Do kleští patří jen jeden vodič.')
    : NU(`Vodič prochází kleštěmi ${n}krát a přístroj na rozsahu 20 A ukazuje ${fmt(I * n, 1)} A. Jaký proud teče vodičem?`, I, I * 0.01, 'A', al(`I &= \\frac{${tx(I * n, 1)}}{${n}} = ${tx(I, 2)}\\unit{A}`));
});
add('proud', 0, 2, 'proud-kleste', () => tfPool([
  ['Klešťový ampérmetr s transformátorem změří stejnosměrný proud.', 0, 'Transformátor přenáší jen střídavý proud, na stejnosměrný je potřeba Hallova sonda.'], ['Rogowského cívka má výstupní napětí přímo úměrné proudu.', 0, 'Napětí je úměrné změně proudu, musí se integrovat.'],
  ['Hallova sonda v kleštích měří magnetické pole ve vzduchové mezeře jádra.', 1, 'Pole je úměrné proudu ve vodiči.'], ['Bočník se zapojuje do série s ampérmetrem.', 0, 'Zapojuje se paralelně, část proudu teče mimo ampérmetr.'], ['Ampérmetr s převodníkem proudu na napětí má téměř nulový vstupní odpor.', 1, 'Operační zesilovač drží na vstupu téměř nulové napětí.'], ['Transformátor proudu galvanicky oddělí přístroj od měřeného obvodu.', 1, 'Vinutí spojuje jen magnetické pole.']]));

/* ================= power ================= */
add('vykon', 0, 4, 'vykon-stridavy', () => {
  const U = pick([24, 110, 230]), I = pick([0.5, 1.5, 2, 4, 6]), [c, s] = pick([[0.8, 0.6], [0.6, 0.8], [0.96, 0.28], [0.28, 0.96]]), ind = Math.random() < 0.5, V = U * I;
  return TB(`Voltmetr na zátěži ukazuje ${U} V, ampérmetr ${fmt(I, 1)} A. ${ind ? 'Induktivní' : 'Kapacitní'} zátěž má cos φ = ${fmt(c, 2)}. Vypočítej výkony, u jalového uveď znaménko.`, ['Výkon', 'Hodnota'], [['zdánlivý [VA]', { v: V, tol: V * 0.01 }], ['činný [W]', { v: V * c, tol: V * 0.01 }], ['jalový [var]', { v: V * s * (ind ? 1 : -1), tol: V * 0.01 }]],
    al(`S &= U\\cdot I = ${tx(V, 1)}\\unit{VA}`, `P &= S\\cos\\varphi = ${tx(V * c, 1)}\\unit{W}`, `|Q| &= \\sqrt{S^2 - P^2} = ${tx(V * s, 1)}\\unit{var}`) + `${ind ? 'Induktivní zátěž má jalový výkon kladný.' : 'Kapacitní zátěž má jalový výkon záporný.'}`);
});
add('vykon', 0, 3, 'vykon-ucinik', () => {
  const U = 230, I = pick([1.2, 2.5, 3.6, 5]), l = pick([0.45, 0.55, 0.65, 0.75, 0.85]), P = Math.round(U * I * l), r = P / (U * I);
  return TB(`Wattmetr ukazuje ${P} W, voltmetr ${U} V, ampérmetr ${fmt(I, 1)} A. Rozsah wattmetru je 2400 W.`, ['Veličina', 'Hodnota'], [['účiník [-]', { v: r, tol: 0.006 }], ['velikost jalového výkonu [var]', { v: U * I * Math.sqrt(1 - r * r), tol: U * I * 0.01 }]],
    al(`S &= ${U}\\cdot${tx(I, 1)} = ${tx(U * I, 0)}\\unit{VA}`, `\\lambda &= \\frac{P}{S} = \\frac{${P}}{${tx(U * I, 0)}} = ${tx(r, 2)}`, `|Q| &= \\sqrt{S^2 - P^2} = ${tx(U * I * Math.sqrt(1 - r * r), 0)}\\unit{var}`));
});
add('vykon', 0, 3, 'vykon-nesinus', () => {
  const U0 = pick([0, 5, 10]), I0 = pick([0, 0.5, 1]), U1 = pick([20, 50, 100]), I1 = pick([1, 2, 3]), f = pick([[60, 0.5], [0, 1]]), U3 = pick([5, 10]), I5 = pick([0.2, 0.5]), P = U0 * I0 + U1 * I1 * f[1];
  return NU(`Napětí má stejnosměrnou složku ${U0} V, 1. harmonickou ${U1} V a 3. harmonickou ${U3} V. Proud má stejnosměrnou složku ${fmt(I0, 1)} A, 1. harmonickou ${I1} A s posuvem ${f[0]}° a 5. harmonickou ${fmt(I5, 1)} A. Jaký je činný výkon?`, P, Math.max(P * 0.01, 0.1), 'W',
    al(`P &= U_0 I_0 + U_1 I_1\\cos\\varphi_1`, `&= ${U0}\\cdot${tx(I0, 1)} + ${U1}\\cdot${I1}\\cdot${tx(f[1], 1)} = ${tx(P, 1)}\\unit{W}`) + 'Třetí harmonická napětí a pátá harmonická proudu mají různý kmitočet, činný výkon nedávají.');
});
add('vykon', 0, 3, 'vykon-chyba', () => {
  const Ur = pick([50, 100, 250]), Ir = pick([1, 2, 5]), a = pick([0.1, 0.2, 0.5]), d = pick([5, 10, 20]), P = +(Ur * Ir * (0.2 + 0.4 * Math.random())).toFixed(1), e = a * P / 100 + d * 0.1;
  return TB(`Číslicový wattmetr na rozsazích ${Ur} V a ${Ir} A ukazuje ${fmt(P, 1)} W. Chyba je ±(${fmt(a, 1)} % z údaje + ${d} dgt).`, ['Veličina', 'Hodnota'], [['rozsah výkonu [W]', { v: Ur * Ir, tol: 0.1 }], ['chyba [W]', { v: e, tol: e * 0.02 }]],
    al(`P_R &= ${Ur}\\cdot${Ir} = ${Ur * Ir}\\unit{W}`, `\\Delta_P &= \\frac{${tx(a, 1)}}{100}\\cdot${tx(P, 1)} + ${d}\\cdot0{,}1 = ${tx(e, 2)}\\unit{W}`) + 'Procenta se počítají z údaje, ne z rozsahu. Jeden digit je 0,1 W.');
});
add('vykon', 0, 2, 'vykon-chyba', () => {
  const Ur = pick([60, 120, 240]), Ir = pick([0.5, 1, 5]), c = pick([1, 1, 0.5, 0.2]), m = pick([60, 120]), x = 20 + R(m - 25), C = Ur * Ir * c / m;
  return NU(`Analogový wattmetr má napěťový rozsah ${Ur} V, proudový ${fmt(Ir, 1)} A, ${c === 1 ? '' : `jmenovitý cos φ = ${fmt(c, 1)}, `}stupnici ${m} dílků a výchylku ${x} dílků. Jaký je výkon?`, C * x, C * x * 0.01, 'W', al(`C_W &= \\frac{U_R\\cdot I_R\\cdot\\cos\\varphi_R}{\\alpha_{max}} = \\frac{${Ur}\\cdot${tx(Ir, 1)}\\cdot${tx(c, 1)}}{${m}} = ${tx(C, 3)}\\unit{W/dílek}`, `P &= C_W\\cdot\\alpha = ${tx(C * x, 1)}\\unit{W}`));
});
add('vykon', 0, 3, 'vykon-oprava', () => {
  const load = Math.random() < 0.5;
  if (load) { const U = pick([120, 230]), Rw = pick([20, 30, 40, 50]), P = pick([20, 35, 50, 80]), d = U * U / Rw / 1000;
    return NU(`Wattmetr s napěťovou částí u zátěže ukazuje ${P} W při ${U} V a 1 A. Napěťová část má ${Rw} kΩ, proudová 0,05 Ω, voltmetr má zanedbatelnou spotřebu. Jaký je výkon zátěže?`, P - d, 0.06, 'W', al(`\\Delta_M &= \\frac{U^2}{R_{WU}} = \\frac{${U}^2}{${Rw}\\cdot10^3} = ${tx(d, 2)}\\unit{W}`, `P_X &= P_W - \\Delta_M = ${tx(P - d, 2)}\\unit{W}`) + 'V tomto zapojení se odečítá spotřeba napěťové části, odpor proudové části se nepoužije.') }
  const I = pick([2, 4, 5]), r = pick([0.05, 0.1]), ra = pick([0.02, 0.05]), P = pick([100, 150, 400]), d = (r + ra) * I * I;
  return NU(`Wattmetr s napěťovou částí u zdroje ukazuje ${P} W při 230 V a ${I} A. Proudová část má ${fmt(r, 2)} Ω, ampérmetr ${fmt(ra, 2)} Ω, napěťová část 40 kΩ. Jaký je výkon zátěže?`, P - d, 0.06, 'W', al(`\\Delta_M &= (R_{WI} + R_A)\\,I^2 = ${tx(r + ra, 2)}\\cdot${I}^2 = ${tx(d, 2)}\\unit{W}`, `P_X &= P_W - \\Delta_M = ${tx(P - d, 2)}\\unit{W}`) + 'V tomto zapojení se odečítá spotřeba proudové části a ampérmetru.');
});
add('vykon', 0, 3, 'vykon-tri', () => {
  const Rr = pick([10, 20, 50, 100]), a = pick([100, 120, 150]), b = pick([80, 110, 140]), c = pick([0.3, 0.5, 0.7, 0.9]), U = Math.round(Math.sqrt(a * a + b * b + 2 * a * b * c)), P = (U * U - a * a - b * b) / 2 / Rr;
  return NU(`Metoda tří voltmetrů: v sérii se zátěží je odpor ${Rr} Ω. Celkové napětí je ${U} V, na odporu ${a} V a na zátěži ${b} V. Jaký činný výkon má zátěž?`, P, P * 0.01, 'W', al(`P &= \\frac{U^2 - U_R^2 - U_Z^2}{2R} = \\frac{${U}^2 - ${a}^2 - ${b}^2}{2\\cdot${Rr}} = ${tx(P, 1)}\\unit{W}`));
});
const WAT = ['převodníky u a i', 'násobička', 'střední hodnota', 'displej'];
add('vykon', 0, 2, 'vykon-wattmetr', () => { const i = R(3);
  return S(`Který blok průchozího wattmetru chybí? ${WAT.map((b, j) => j === i ? '<b>?</b>' : b).join(' → ')}`, WAT[i], ['sčítačka', 'směšovač', 'fázový závěs', 'pásmová zádrž', 'čítač'], 'Činný výkon je střední hodnota součinu okamžitého napětí a proudu.') });
add('vykon', 0, 2, 'vykon-wattmetr', () => cls([['zapojuje se mezi zdroj a zátěž', 'průchozí'], ['hodí se pro energetiku a 50 Hz', 'průchozí'], ['výkon se spotřebuje v odporu wattmetru', 'pohlcovací'], ['určí výkon z oteplení zatěžovacího odporu', 'pohlcovací'], ['používá se na konci koaxiálního vedení', 'pohlcovací']], ['průchozí', 'pohlcovací'], x => `Který wattmetr: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď vlastnost wattmetru.' }));
add('vykon', 0, 2, 'vykon-zapojeni', () => S('Proč se k wattmetru připojuje i ampérmetr a voltmetr?', ['při malém účiníku není z údaje wattmetru vidět přetížení', 'proud nebo napětí může překročit rozsah, i když je výkon malý'], ['bez nich wattmetr neukáže činný výkon', 'aby se odstranila chyba metody', 'aby se zvětšil rozsah wattmetru', 'aby wattmetr měřil i jalový výkon'], 'Údaj wattmetru závisí i na cos φ. Obvody pro proud a napětí mají vlastní rozsahy, které se nesmějí překročit.'));
add('vykon', 0, 2, 'vykon-jalovy', () => tfPool([
  ['Jalový výkon se udává ve wattech.', 0, 'Jednotkou je var, watt patří činnému výkonu.'], ['Induktivní zátěž má kladný jalový výkon.', 1, 'Proud je zpožděný za napětím, φ je kladné.'], ['Wattmetr s napětím posunutým o 90° ukazuje jalový výkon.', 1, 'cos(φ − 90°) = sin φ.'],
  ['Z údajů wattmetru, voltmetru a ampérmetru jde určit i znaménko jalového výkonu.', 0, 'Výpočet dá jen velikost.'], ['Zdánlivý výkon se měří přímo wattmetrem.', 0, 'Počítá se z efektivního napětí a proudu.'], ['Čistě kapacitní zátěž má nulový činný výkon.', 1, 'φ = −90°, cos φ = 0.'], ['Účiník se rovná cos φ i pro nesinusový proud.', 0, 'Obecně je účiník P/S, cos φ platí jen pro sinusové napětí i proud.']]));


/* ================= three-phase power ================= */
const SQ3 = Math.sqrt(3), rad = Math.PI / 180, r10 = x => Math.round(x / 10) * 10;
/* symmetrical load on 400 V: readings of the two wattmeters, never zero */
const aron = fs => { const f = pick(fs), I = pick([2, 2.5, 3, 4]); return [r10(400 * I * Math.cos((f - 30) * rad)), r10(400 * I * Math.cos((f + 30) * rad))] };
/* limits and type B uncertainty of wattmeters read once; extra rows for the solution */
const wUnc = (Ns, a, b, PR) => {
  const D = Ns.map(n => (a * Math.abs(n) + b * PR) / 100), u = D.map(d => d / SQ3), uc = Math.hypot(...u), [U, d] = roundU(2 * uc);
  return { uc, U, d, rows: [...D.map((x, i) => `\\Delta_${i + 1} &= \\frac{${tx(a, 1)}}{100}\\cdot${Math.abs(Ns[i])} + \\frac{${tx(b, 1)}}{100}\\cdot${PR} = ${tx(x, 2)}\\unit{W}`), ...u.map((x, i) => `u_B(N_${i + 1}) &= \\frac{\\Delta_${i + 1}}{\\sqrt{3}} = ${tx(x, 3)}\\unit{W}`),
    `u_C(P) &= \\sqrt{${u.map((x, i) => `u_B(N_${i + 1})^2`).join(' + ')}} = ${tx(uc, 3)}\\unit{W}`, `U(P) &= 2\\cdot${tx(uc, 3)} \\rightarrow ${tx(U, d)}\\unit{W}`] };
};
add('trojfaz', 0, 2, 'trifazovy-vykon-soustava', () => {
  const Uf = pick([58, 115, 127, 230, 240, 400]), up = Math.random() < 0.5, Us = Uf * SQ3;
  return up ? NU(`Fázové napětí souměrné soustavy je ${Uf} V. Jaké je sdružené napětí?`, Us, Us * 0.01, 'V', al(`U_s &= \\sqrt{3}\\cdot U_f = \\sqrt{3}\\cdot${Uf} = ${tx(Us, 0)}\\unit{V}`))
    : NU(`Voltmetr mezi vodiči L1 a L2 souměrné soustavy ukazuje ${fmt(Us, 0)} V. Kolik ukáže mezi L1 a N?`, Uf, Uf * 0.01, 'V', al(`U_f &= \\frac{U_s}{\\sqrt{3}} = \\frac{${tx(Us, 0)}}{\\sqrt{3}} = ${Uf}\\unit{V}`));
});
add('trojfaz', 0, 4, 'trifazovy-vykon-vztahy', () => {
  const I = pick([2, 3.5, 5, 8, 12]), [c, s] = pick([[0.8, 0.6], [0.6, 0.8], [0.96, 0.28]]), V = SQ3 * 400 * I;
  return TB(`Trojfázový motor je připojený na síť 230 V / 400 V. Ampérmetr v přívodu L1 ukazuje ${fmt(I, 1)} A, cos φ = ${fmt(c, 2)}. Zátěž je souměrná.`, ['Výkon', 'Hodnota'], [['zdánlivý [VA]', { v: V, tol: V * 0.01 }], ['činný [W]', { v: V * c, tol: V * 0.01 }], ['jalový [var]', { v: V * s, tol: V * 0.01 }]],
    al(`S &= \\sqrt{3}\\,U_s I = \\sqrt{3}\\cdot400\\cdot${tx(I, 1)} = ${tx(V, 0)}\\unit{VA}`, `P &= S\\cos\\varphi = ${tx(V * c, 0)}\\unit{W}`, `Q &= S\\sin\\varphi = ${tx(V * s, 0)}\\unit{var}`) + 'Do vztahu s √3 patří sdružené napětí 400 V. S fázovým napětím 230 V se násobí třemi.');
});
add('trojfaz', 0, 3, 'trifazovy-vykon-blondel', () => cls([['tři vodiče, nesouměrná zátěž', '2'], ['tři vodiče, nesouměrné napětí i zátěž', '2'], ['L1, L2, L3 a N, jednofázové spotřebiče na různých fázích', '3'], ['čtyři vodiče, každou fází teče jiný proud', '3'], ['čtyři vodiče, souměrná síť i zátěž', '1'], ['trojfázový motor na souměrné síti', '1']],
  ['1', '2', '3'], x => `Kolik wattmetrů nejméně potřebuješ pro činný výkon: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}. Obecně n − 1 wattmetrů, při souměrné síti i zátěži stačí jeden.`, { keep: true, mq: 'Přiřaď nejmenší počet wattmetrů pro činný výkon.' }));
add('trojfaz', 0, 2, 'trifazovy-vykon-blondel', () => { const n = 3 + R(4);
  return NU(`Vícefázová síť má ${n - 1} ${n - 1 < 5 ? 'fázové vodiče' : 'fázových vodičů'} a jeden nulový. Zátěž je nesouměrná. Kolik wattmetrů je nejméně potřeba pro činný výkon?`, n - 1, 0.1, 'wattmetrů', al(`n &= ${n - 1} + 1 = ${n}`, `n - 1 &= ${n - 1}`) + 'Nulový vodič se do počtu vodičů započítá.') });
add('trojfaz', 0, 3, 'trifazovy-vykon-tri', () => {
  const N = [0, 0, 0].map(() => 200 + 10 * R(80)), Rw = pick([20, 30, 40]), d = 3 * 230 * 230 / Rw / 1000, P = N[0] + N[1] + N[2];
  return TB(`Čtyřvodičová síť, fázová napětí 230 V. Wattmetry ukazují ${N[0]} W, ${N[1]} W a ${N[2]} W. Jejich napěťové části jsou u zátěže a mají ${Rw} kΩ, proudové 0,02 Ω. Spotřeba voltmetrů je zanedbatelná.`, ['Veličina', 'Hodnota'], [['součet údajů [W]', { v: P, tol: 0.5 }], ['spotřeba napěťových částí [W]', { v: d, tol: d * 0.02 }], ['výkon zátěže [W]', { v: P - d, tol: 0.2 }]],
    al(`P &= N_1 + N_2 + N_3 = ${P}\\unit{W}`, `\\Delta_M &= 3\\cdot\\frac{U_f^2}{R_{WU}} = 3\\cdot\\frac{230^2}{${Rw}\\cdot10^3} = ${tx(d, 2)}\\unit{W}`, `P_X &= P - \\Delta_M = ${tx(P - d, 1)}\\unit{W}`) + 'Odpor proudových částí se v tomto zapojení nepoužije.');
});
add('trojfaz', 0, 2, 'trifazovy-vykon-jeden', () => { const N = 150 + 10 * R(100), Rw = pick([20, 30, 50]);
  return TB(`Souměrná třívodičová síť se souměrnou zátěží. Jeden wattmetr s umělou nulou ukazuje ${N} W, jeho napěťová část má ${Rw} kΩ a proudová 0,05 Ω.`, ['Veličina', 'Hodnota'], [['odpor každého rezistoru umělé nuly [kΩ]', { v: Rw, tol: 0.1 }], ['výkon zátěže [W], bez opravy', { v: 3 * N, tol: 0.5 }]], al(`R &= R_{WU} = ${Rw}\\unit{kΩ}`, `P &= 3\\cdot N_1 = 3\\cdot${N} = ${3 * N}\\unit{W}`)) });
add('trojfaz', 0, 2, 'trifazovy-vykon-jeden', () => S('Proč se v třívodičové síti vytváří umělá nula?', ['aby napěťová část wattmetru měla fázové napětí', 'chybí nulový vodič, ke kterému by se připojila napěťová část'], ['aby se vyrovnaly proudy fází', 'aby se snížila spotřeba wattmetru', 'aby stačil wattmetr s menším proudovým rozsahem', 'aby zátěž byla souměrná'], 'Tři stejné odpory zapojené do hvězdy vytvoří bod, který má při souměrné síti stejné napětí jako nulový vodič.'));
add('trojfaz', 0, 4, 'trifazovy-vykon-aron', () => {
  const [a, b] = aron([20, 35, 45, 53, 66, 70, 75]), P = a + b, Q = SQ3 * (a - b);
  return TB(`Aronovo zapojení, souměrná induktivní zátěž. Wattmetry ukazují N<sub>1</sub> = ${sgn(a, 0)} W a N<sub>2</sub> = ${sgn(b, 0)} W, platí Q = √3·(N<sub>1</sub> − N<sub>2</sub>).`, ['Veličina', 'Hodnota'], [['činný výkon [W]', { v: P, tol: 0.5 }], ['jalový výkon [var]', { v: Q, tol: Q * 0.01 }], ['účiník [-]', { v: P / Math.hypot(P, Q), tol: 0.01 }]],
    al(`P &= N_1 + N_2 = ${a} + ${neg(b, 0)} = ${P}\\unit{W}`, `Q &= \\sqrt{3}\\cdot(${a} - ${neg(b, 0)}) = ${tx(Q, 0)}\\unit{var}`, `\\lambda &= \\frac{P}{\\sqrt{P^2 + Q^2}} = ${tx(P / Math.hypot(P, Q), 2)}`));
});
add('trojfaz', 0, 3, 'trifazovy-vykon-aron-udaje', () => {
  const f = pick([-75, -45, -30, 0, 20, 30, 45, 75]), I = pick([2, 3, 5]), a = 400 * I * Math.cos((f - 30) * rad), b = 400 * I * Math.cos((f + 30) * rad);
  return TB(`Aronovo zapojení na síti se sdruženým napětím 400 V, proud ${I} A, souměrná zátěž, φ = ${sgn(f, 0)}°. Proud prvního wattmetru teče vodičem L1, druhého L2. Oba mají napětí proti L3, sled fází je L1, L2, L3. Urči jejich údaje.`, ['Wattmetr', 'Údaj'], [['první [W]', { v: a, tol: 8 }], ['druhý [W]', { v: b, tol: 8 }]],
    al(`N_1 &= U_s I\\cos(\\varphi - 30^\\circ) = ${400 * I}\\cdot\\cos(${f - 30}^\\circ) = ${tx(a, 0)}\\unit{W}`, `N_2 &= U_s I\\cos(\\varphi + 30^\\circ) = ${400 * I}\\cdot\\cos(${f + 30}^\\circ) = ${tx(b, 0)}\\unit{W}`));
});
add('trojfaz', 0, 3, 'trifazovy-vykon-aron-udaje', () => cls([['cos φ = 1', 'oba kladné'], ['cos φ = 0,9', 'oba kladné'], ['cos φ = 0,7', 'oba kladné'], ['cos φ = 0,5', 'jeden nulový'], ['posuv −60°', 'jeden nulový'], ['cos φ = 0,3', 'jeden záporný'], ['cos φ = 0,1', 'jeden záporný'], ['posuv 75°', 'jeden záporný']],
  ['oba kladné', 'jeden nulový', 'jeden záporný'], x => `Aronovo zapojení se souměrnou zátěží, <i>${x}</i>. Jaké jsou údaje wattmetrů?`, p => `${p[0]} → ${p[1]}. Hranice je |φ| = 60°, tedy cos φ = 0,5.`, { keep: true, mq: 'Aronovo zapojení, souměrná zátěž: přiřaď údaje wattmetrů.' }));
add('trojfaz', 0, 3, 'trifazovy-vykon-aron', () => {
  const C = pick([5, 10, 20]), x = 20 + R(35), y = 70 + R(45);
  return NU(`Aronovo zapojení s analogovými wattmetry, konstanta obou je ${C} W/dílek, stupnice 120 dílků. První ukazuje ${y} dílků. U druhého šla ručka pod nulu, po prohození svorek napěťové části ukazuje ${x} dílků. Jaký je činný výkon?`, C * (y - x), 0.5, 'W', al(`P &= C_W\\cdot(\\alpha_1 - \\alpha_2) = ${C}\\cdot(${y} - ${x}) = ${C * (y - x)}\\unit{W}`) + 'Údaj po prohození svorek se bere se znaménkem minus.');
});
add('trojfaz', 0, 4, 'trifazovy-vykon-nejistota', () => {
  const N = aron([45, 53, 66, 70, 75]), a = pick([0.2, 0.4, 0.5]), b = pick([0.1, 0.2]), Ir = pick([5, 10]), PR = 600 * Ir, w = wUnc(N, a, b, PR), P = N[0] + N[1];
  return TB(`Aronovo zapojení, wattmetry na rozsazích 600 V a ${Ir} A s chybou ±(${fmt(a, 1)} % z hodnoty + ${fmt(b, 1)} % z rozsahu). Údaje jsou ${sgn(N[0], 0)} W a ${sgn(N[1], 0)} W, každý odečtený jednou. Rozšířenou nejistotu (k<sub>r</sub> = 2) zaokrouhli nahoru na dvě platné číslice.`, ['Veličina', 'Hodnota'], [['výkon [W]', { v: P, tol: 0.5 }], ['kombinovaná nejistota [W]', { v: w.uc, tol: w.uc * 0.01 }], ['rozšířená nejistota [W]', { v: w.U, tol: 0.1 * 10 ** -w.d }]],
    al(`P &= ${N[0]} + ${neg(N[1], 0)} = ${P}\\unit{W}`, `P_R &= 600\\cdot${Ir} = ${PR}\\unit{W}`, ...w.rows) + 'Do chyby se dosazuje absolutní hodnota údaje.');
});
add('trojfaz', 0, 3, 'trifazovy-vykon-nejistota', () => {
  const N = [0, 0, 0].map(() => 250 + 10 * R(90)), a = pick([0.2, 0.5, 1]), b = pick([0.1, 0.2, 0.5]), Ir = pick([5, 10]), PR = 300 * Ir, w = wUnc(N, a, b, PR), P = N[0] + N[1] + N[2];
  return TB(`Čtyřvodičová síť, tři wattmetry na rozsazích 300 V a ${Ir} A s chybou ±(${fmt(a, 1)} % z hodnoty + ${fmt(b, 1)} % z rozsahu) ukazují ${N.join(' W, ')} W. Každý údaj je odečtený jednou. Rozšířenou nejistotu (k<sub>r</sub> = 2) zaokrouhli nahoru na dvě platné číslice.`, ['Veličina', 'Hodnota'], [['výkon [W]', { v: P, tol: 0.5 }], ['kombinovaná nejistota [W]', { v: w.uc, tol: w.uc * 0.01 }], ['rozšířená nejistota [W]', { v: w.U, tol: 0.1 * 10 ** -w.d }]],
    al(`P &= N_1 + N_2 + N_3 = ${P}\\unit{W}`, `P_R &= 300\\cdot${Ir} = ${PR}\\unit{W}`, ...w.rows));
});
add('trojfaz', 0, 3, 'trifazovy-vykon-jalovy', () => {
  const k = R(3), N = [0, 0, 0].map(() => 200 + 10 * R(60)), [t, Q, e] = [
    [`Souměrná zátěž, jeden wattmetr s proudem I<sub>1</sub> a napětím U<sub>23</sub> ukazuje ${N[0]} W.`, SQ3 * N[0], `Q &= 3\\cdot\\frac{N_1}{\\sqrt{3}} = \\sqrt{3}\\cdot${N[0]}`],
    [`Nesouměrná zátěž, čtyři vodiče. Tři wattmetry připojené na sdružená napětí ukazují ${N.join(' W, ')} W.`, (N[0] + N[1] + N[2]) / SQ3, `Q &= \\frac{N_1 + N_2 + N_3}{\\sqrt{3}} = \\frac{${N[0] + N[1] + N[2]}}{\\sqrt{3}}`],
    [`Nesouměrná zátěž, tři vodiče. Dva wattmetry s fázovým napětím z umělé nuly ukazují ${N[0]} W a ${N[1]} W.`, SQ3 * (N[0] + N[1]), `Q &= \\sqrt{3}\\cdot(N_1 + N_2) = \\sqrt{3}\\cdot${N[0] + N[1]}`]][k];
  return NU(t + ' Wattmetry jsou zapojené pro měření jalového výkonu, napětí jsou souměrná. Jaký je celkový jalový výkon?', Q, Q * 0.01, 'var', al(e + ` = ${tx(Q, 0)}\\unit{var}`) + (k === 2 ? 'Fázové napětí je √3krát menší než sdružené, které měří činný výkon.' : 'Sdružené napětí je √3krát větší než fázové, údaj jednoho wattmetru se proto dělí √3.'));
});
add('trojfaz', 0, 2, 'trifazovy-vykon-jalovy', () => { const i = R(3), v = ['U<sub>23</sub>', 'U<sub>31</sub>', 'U<sub>12</sub>'];
  return S(`Wattmetr má měřit jalový výkon fáze ${i + 1} v souměrné soustavě, sled fází je 1, 2, 3. Které napětí patří na napěťovou část?`, v[i], [...v.filter((_, j) => j !== i), `U<sub>${i + 1}</sub>`], `Sdružené napětí zbylých dvou fází je zpožděné o 90° za U<sub>${i + 1}</sub>.`) });
add('trojfaz', 0, 3, 'trifazovy-vykon-aron', () => tfPool([
  ['Aronovo zapojení měří správně i při nesouměrné zátěži.', 1, 'Podmínkou je jen chybějící nulový vodič, součet proudů musí být nulový.'], ['Aronovo zapojení měří správně i ve čtyřvodičové síti s nesouměrnou zátěží.', 0, 'Nulovým vodičem teče proud, potřeba jsou tři wattmetry.'],
  ['Údaj každého wattmetru v Aronově zapojení je výkon jedné fáze.', 0, 'Význam má jen součet obou údajů.'], ['Napěťové části wattmetrů v Aronově zapojení mají sdružená napětí.', 1, 'Obě jsou připojené proti vodiči bez wattmetru.'], ['Záporný údaj v Aronově zapojení znamená chybu zapojení.', 0, 'Při souměrné zátěži s cos φ pod 0,5 je záporný údaj správně.'],
  ['Zapojení pro jalový výkon se sdruženým napětím vyžaduje souměrná napětí.', 1, 'Jen v souměrné soustavě je sdružené napětí posunuté přesně o 90°.'], ['Nejistoty tří wattmetrů se sčítají přímo.', 0, 'Sčítají se jejich druhé mocniny a výsledek se odmocní.'], ['Souměrná zátěž odebírá v každé fázi stejně velký proud.', 1, 'Stejný je i fázový posuv.']]));

/* ================= resistance ================= */
add('odpor', 0, 3, 'odpor-srovnavaci', () => {
  const ser = Math.random() < 0.5, Rn = ser ? pick([0.01, 0.1, 1]) : pick([1, 10, 100]), a = +(20 + 60 * Math.random()).toFixed(1), b = +(20 + 60 * Math.random()).toFixed(1), Rx = Rn * b / a, d = ser ? 4 : 2;
  return ser ? NU(`Sériová srovnávací metoda s normálem ${fmt(Rn, 2)} Ω. Na normálu je ${fmt(a, 1)} mV, na měřeném rezistoru ${fmt(b, 1)} mV. Jaký je měřený odpor?`, Rx, Rx * 0.01, 'Ω', al(`R_X &= R_N\\cdot\\frac{U_X}{U_N} = ${tx(Rn, 2)}\\cdot\\frac{${tx(b, 1)}}{${tx(a, 1)}} = ${tx(Rx, d)}\\unit{Ω}`))
    : NU(`Paralelní srovnávací metoda s normálem ${Rn} MΩ. Normálem teče ${fmt(b, 1)} nA, měřeným rezistorem ${fmt(a, 1)} nA. Jaký je měřený odpor?`, Rx, Rx * 0.01, 'MΩ', al(`R_X &= R_N\\cdot\\frac{I_N}{I_X} = ${Rn}\\cdot\\frac{${tx(b, 1)}}{${tx(a, 1)}} = ${tx(Rx, d)}\\unit{MΩ}`) + 'Větším odporem teče menší proud, poměr je proto opačný.');
});
add('odpor', 0, 4, 'odpor-wheatstone', () => {
  const R3 = pick([100, 1000, 10000]), R4 = pick([100, 1000].filter(x => x !== R3)), R2 = +(100 + 800 * Math.random()).toFixed(1), U = pick([2, 5, 10]), Rx = R2 * R3 / R4;
  return NU(`Wheatstoneův můstek se zdrojem ${U} V je vyvážený. R<sub>X</sub> je proti R<sub>4</sub>, R<sub>2</sub> proti R<sub>3</sub>. R<sub>2</sub> = ${fmt(R2, 1)} Ω, R<sub>3</sub> = ${th(R3)} Ω, R<sub>4</sub> = ${th(R4)} Ω. Jaký je R<sub>X</sub>?`, Rx, Rx * 0.005, 'Ω', al(`R_X\\cdot R_4 &= R_2\\cdot R_3`, `R_X &= \\frac{${tx(R2, 1)}\\cdot${R3}}{${R4}} = ${tx(Rx, 1)}\\unit{Ω}`) + 'Na napětí zdroje výsledek nezávisí.');
});
add('odpor', 0, 4, 'odpor-wheatstone', () => {
  const R3 = pick([100, 1000]), R4 = pick([100, 1000]), R2 = 10 * (12 + R(80)), t = [pick([0.1, 0.2, 0.5]), pick([0.05, 0.1]), pick([0.05, 0.1])], Rx = R2 * R3 / R4, s = t[0] + t[1] + t[2], D = s * Rx / 100;
  return TB(`Vyvážený můstek, R<sub>X</sub>·R<sub>4</sub> = R<sub>2</sub>·R<sub>3</sub>. R<sub>2</sub> = ${R2} Ω ± ${fmt(t[0], 1)} %, R<sub>3</sub> = ${R3} Ω ± ${fmt(t[1], 2)} %, R<sub>4</sub> = ${R4} Ω ± ${fmt(t[2], 2)} %. V jakých mezích leží R<sub>X</sub> v nejhorším případě?`, ['Veličina', 'Hodnota'], [['největší chyba [%]', { v: s, tol: 0.004 }], ['dolní mez [Ω]', { v: Rx - D, tol: D * 0.05 }], ['horní mez [Ω]', { v: Rx + D, tol: D * 0.05 }]],
    al(`R_X &= \\frac{${R2}\\cdot${R3}}{${R4}} = ${tx(Rx, 1)}\\unit{Ω}`, `\\delta_{max} &= ${tx(t[0], 1)} + ${tx(t[1], 2)} + ${tx(t[2], 2)} = ${tx(s, 2)}\\unit{\\%}`, `\\Delta_{max} &= \\frac{${tx(s, 2)}}{100}\\cdot${tx(Rx, 1)} = ${tx(D, 3)}\\unit{Ω}`) + 'Relativní chyby se sčítají i u veličiny ve jmenovateli.');
});
add('odpor', 0, 3, 'odpor-ctyrvodic', () => {
  const Rx = pick([0.5, 1, 2, 5, 10, 47]), r = pick([0.05, 0.08, 0.1, 0.15]);
  return TB(`Rezistor ${fmt(Rx, 1)} Ω se měří multimetrem dvěma vodiči, každý má ${fmt(r, 2)} Ω. Měřicí proud je 1 mA.`, ['Veličina', 'Hodnota'], [['údaj multimetru [Ω]', { v: Rx + 2 * r, tol: 0.006 }], ['relativní chyba metody [%]', { v: 200 * r / Rx, tol: 2 * r / Rx * 2 }]],
    al(`R_{nam} &= R_X + 2R_p = ${tx(Rx, 1)} + 2\\cdot${tx(r, 2)} = ${tx(Rx + 2 * r, 2)}\\unit{Ω}`, `\\delta_M &= \\frac{2\\cdot${tx(r, 2)}}{${tx(Rx, 1)}}\\cdot100 = ${tx(200 * r / Rx, 2)}\\unit{\\%}`) + 'Měřicí proud se vykrátí, do výpočtu nepatří.');
});
add('odpor', 0, 2, 'odpor-ctyrvodic', () => S('Proč čtyřvodičové připojení odstraní vliv odporu přívodů?', ['přívody voltmetru téměř neteče proud, úbytek na nich je zanedbatelný', 'voltmetr je připojený přímo na rezistor a úbytek na proudových přívodech neměří'], ['dva vodiče vedle sebe mají poloviční odpor', 'proud se rozdělí do čtyř stejných částí', 'přístroj odpor přívodů odečte z tabulky', 'měřicí proud se zvětší na dvojnásobek'], 'Proud teče jednou dvojicí vodičů, napětí se snímá druhou.'));
add('odpor', 0, 2, 'odpor-thomson', () => {
  const Rn = pick([0.001, 0.01, 0.1]), R1 = +(100 + 800 * Math.random()).toFixed(0), R2 = 1000, Rx = Rn * R1 / R2 * 1000;
  return NU(`Thomsonův můstek je vyvážený, normál má ${fmt(Rn * 1000, 0)} mΩ, R<sub>1</sub> = R′<sub>1</sub> = ${R1} Ω, R<sub>2</sub> = R′<sub>2</sub> = 1000 Ω. Jaký je měřený odpor?`, Rx, Rx * 0.01, 'mΩ', al(`R_X &= R_N\\cdot\\frac{R_1}{R_2} = ${tx(Rn * 1000, 0)}\\cdot\\frac{${R1}}{1000} = ${tx(Rx, 3)}\\unit{mΩ}`));
});
add('odpor', 0, 3, 'odpor-prehled', () => cls([['vinutí transformátoru, 2 mΩ', 'Thomsonův můstek'], ['přechodový odpor kontaktu, 50 µΩ', 'Thomsonův můstek'], ['lineární rezistor 680 Ω s přesností 0,01 %', 'Wheatstoneův můstek'], ['rezistor 22 kΩ v laboratoři, nulovou metodou', 'Wheatstoneův můstek'], ['žárovka v pracovním bodě', 'Ohmova metoda'], ['dioda při proudu 10 mA', 'Ohmova metoda']],
  ['Thomsonův můstek', 'Wheatstoneův můstek', 'Ohmova metoda'], x => `Kterou metodu zvolíš: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď vhodnou metodu měření odporu.' }));
add('odpor', 0, 2, 'odpor-srovnavaci', () => cls([['oběma rezistory teče stejný proud', 'sériová'], ['porovnávají se napětí', 'sériová'], ['hodí se pro malé odpory', 'sériová'], ['na obou rezistorech je stejné napětí', 'paralelní'], ['porovnávají se proudy', 'paralelní'], ['hodí se pro velké odpory', 'paralelní']], ['sériová', 'paralelní'], x => `Srovnávací metoda: <i>${x}</i>. Která to je?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď vlastnost srovnávací metodě.' }));
add('odpor', 0, 3, 'odpor-wheatstone', () => tfPool([
  ['Výsledek vyváženého Wheatstoneova můstku závisí na napětí zdroje.', 0, 'V podmínce rovnováhy napětí zdroje není.'], ['V rovnováze neteče nulovým indikátorem proud.', 1, 'Oba středy můstku mají stejné napětí.'], ['Wheatstoneův můstek se napájí stejnosměrně.', 1, 'Střídavé napájení se používá pro měření impedancí.'],
  ['Wheatstoneův můstek je vhodný pro odpory kolem 10 µΩ.', 0, 'Vadil by odpor přívodů, používá se Thomsonův můstek.'], ['Funkce NULL odečte odpor měřicích přívodů.', 1, 'Přístroj ho změří při zkratovaných hrotech.'], ['Ohmova metoda se nehodí pro nelineární odpory.', 0, 'Je to jediná vhodná metoda, umožní nastavit pracovní bod.'], ['Substituční metoda používá odporovou dekádu.', 1, 'Dekáda nahradí měřený rezistor a nastaví se na stejný údaj.']]));

/* ================= impedance ================= */
/* number as entered, without padding zeros */
const raw = x => String(x).replace('.', ','), txr = x => raw(x).replace(',', '{,}');
const CAPS = [[1e-9, '1 nF'], [1e-8, '10 nF'], [4.7e-8, '47 nF'], [1e-7, '100 nF'], [1e-6, '1 µF']], INDS = [[1e-4, '100 µH'], [1e-3, '1 mH'], [4.7e-3, '4,7 mH'], [1e-2, '10 mH'], [0.1, '100 mH']], pw = (x, d) => { const n = Math.floor(lg(x) + 1e-9); return `${tx(x / 10 ** n, d)}\\cdot10^{${n}}` };
add('impedance', 0, 3, 'impedance-pojmy', () => {
  const f = pick([50, 100, 1000, 10000]), cap = Math.random() < 0.5, [v, t] = pick(cap ? CAPS : INDS), X = cap ? 1 / (2 * Math.PI * f * v) : 2 * Math.PI * f * v, d = X < 10 ? 3 : X < 1000 ? 1 : 0;
  return NU(`Jakou velikost reaktance má ${cap ? 'kondenzátor' : 'cívka'} ${t} na kmitočtu ${th(f)} Hz?`, X, X * 0.01, 'Ω', al(cap ? `X_C &= \\frac{1}{2\\pi f C} = \\frac{1}{2\\pi\\cdot${f}\\cdot${pw(v, 1)}} = ${tx(X, d)}\\unit{Ω}` : `X_L &= 2\\pi f L = 2\\pi\\cdot${f}\\cdot${pw(v, 1)} = ${tx(X, d)}\\unit{Ω}`));
});
add('impedance', 0, 2, 'impedance-pojmy', () => cls([['fáze +40°', 'induktivní'], ['proud je zpožděný za napětím', 'induktivní'], ['velikost roste s kmitočtem', 'induktivní'], ['reaktance +25 Ω', 'induktivní'], ['fáze −65°', 'kapacitní'], ['proud předbíhá napětí', 'kapacitní'], ['reaktance −120 Ω', 'kapacitní'], ['velikost klesá s kmitočtem', 'kapacitní']], ['induktivní', 'kapacitní'], x => `Jaký charakter má impedance: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď charakter impedance.' }));
add('impedance', 0, 3, 'impedance-schemata', () => {
  const f = pick([100, 1000, 10000]), w = 2 * Math.PI * f, ind = Math.random() < 0.5;
  if (ind) { const [L, t] = pick(INDS.slice(1)), Q0 = pick([5, 12, 30, 80]), r = +(w * L / Q0).toPrecision(2), Q = w * L / r;
    return TB(`LCR metr ukázal pro cívku na ${th(f)} Hz sériové hodnoty L<sub>S</sub> = ${t} a R<sub>S</sub> = ${raw(r)} Ω.`, ['Veličina', 'Hodnota'], [['činitel jakosti Q [-]', { v: Q, tol: Q * 0.01 }], ['ztrátový činitel D [-]', { v: 1 / Q, tol: 0.02 / Q }]], al(`Q &= \\frac{2\\pi f L_S}{R_S} = \\frac{2\\pi\\cdot${f}\\cdot${pw(L, 1)}}{${txr(r)}} = ${tx(Q, 1)}`, `D &= \\frac{1}{Q} = ${tx(1 / Q, 4)}`)) }
  const [C, t] = pick(CAPS.slice(1)), D0 = pick([0.002, 0.01, 0.05, 0.2]), r = +(D0 / w / C).toPrecision(2), D = w * r * C;
  return TB(`LCR metr ukázal pro kondenzátor na ${th(f)} Hz sériové hodnoty C<sub>S</sub> = ${t} a R<sub>S</sub> = ${raw(r)} Ω.`, ['Veličina', 'Hodnota'], [['ztrátový činitel D [-]', { v: D, tol: D * 0.02 }], ['činitel jakosti Q [-]', { v: 1 / D, tol: 0.02 / D }]], al(`D &= 2\\pi f R_S C_S = 2\\pi\\cdot${f}\\cdot${txr(r)}\\cdot${pw(C, 1)} = ${tx(D, 4)}`, `Q &= \\frac{1}{D} = ${tx(1 / D, 1)}`));
});
add('impedance', 0, 2, 'impedance-schemata', () => cls([['kondenzátor, sériové schéma', 'ωRC'], ['kondenzátor, paralelní schéma', '1/(ωRC)'], ['cívka, sériové schéma', 'R/(ωL)'], ['cívka, paralelní schéma', 'ωL/R']], ['ωRC', '1/(ωRC)', 'R/(ωL)', 'ωL/R'], x => `Čemu se rovná ztrátový činitel D: <i>${x}</i>?`, p => `${p[0]}: D = ${p[1]}. Činitel jakosti je převrácená hodnota.`, { keep: true, mq: 'Přiřaď vztah pro ztrátový činitel D.' }));
add('impedance', 0, 4, 'impedance-mustky', () => {
  const Z1 = pick([100, 200, 500]), Z4 = 10 * (8 + R(50)), Z2 = pick([50, 100, 250, 400].filter(x => x !== Z1)), Z3 = Z1 * Z4 / Z2, p1 = pick([0, 0, -10, 15]), p2 = 5 * (R(13) - 6), p4 = 5 * pick([-14, -11, -8, -5, -3, 3, 5, 8, 11, 14]), p3 = p4 + p1 - p2;
  return TB(`Střídavý můstek je vyvážený, Z<sub>1</sub> je proti Z<sub>4</sub>, Z<sub>2</sub> proti Z<sub>3</sub>. Z<sub>1</sub> = ${Z1} Ω ∠ ${sgn(p1, 0)}°, Z<sub>2</sub> = ${Z2} Ω ∠ ${sgn(p2, 0)}°, Z<sub>3</sub> = ${fmt(Z3, 1)} Ω ∠ ${sgn(p3, 0)}°. Urči Z<sub>4</sub>.`, ['Veličina', 'Hodnota'], [['velikost [Ω]', { v: Z4, tol: Z4 * 0.01 }], ['fáze [°]', { v: p4, tol: 0.5 }], ['reaktance [Ω]', { v: Z4 * Math.sin(p4 * rad), tol: Math.abs(Z4 * Math.sin(p4 * rad)) * 0.02 }]],
    al(`|Z_4| &= \\frac{|Z_2|\\cdot|Z_3|}{|Z_1|} = \\frac{${Z2}\\cdot${tx(Z3, 1)}}{${Z1}} = ${Z4}\\unit{Ω}`, `\\varphi_4 &= \\varphi_2 + \\varphi_3 - \\varphi_1 = ${p2} + ${neg(p3, 0)} - ${neg(p1, 0)} = ${p4}^\\circ`, `X_4 &= |Z_4|\\sin\\varphi_4 = ${tx(Z4 * Math.sin(p4 * rad), 1)}\\unit{Ω}`) + `Impedance je ${p4 > 0 ? 'induktivní' : 'kapacitní'}.`);
});
add('impedance', 0, 2, 'impedance-mustky', () => S('Proč střídavý můstek potřebuje nejméně dva vyvažovací prvky?', 'musí být splněná podmínka pro velikosti i pro fáze', ['jeden prvek vyvažuje zdroj a druhý indikátor', 'jeden prvek slouží jako záložní', 'dva prvky zvětší kmitočtový rozsah na dvojnásobek', 'jinak by indikátorem tekl stejnosměrný proud'], 'Rovnice \\( Z_1 Z_4 = Z_2 Z_3 \\) platí pro komplexní čísla, dává tedy dvě podmínky.'));
add('impedance', 0, 3, 'impedance-mustky', () => cls([['kapacita, jen orientačně', 'de Sautyho'], ['cívka s velkým činitelem jakosti', 'Hayův'], ['cívka s malým činitelem jakosti', 'Andersonův'], ['indukčnost v širokém rozsahu', 'Owenův']], ['de Sautyho', 'Hayův', 'Andersonův', 'Owenův'], x => `Který střídavý můstek se hodí: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď střídavý můstek.' }));
add('impedance', 0, 2, 'impedance-mustky', () => {
  const R2 = pick([100, 200, 500, 1000]), R3 = pick([100, 200, 500, 1000]), R4 = pick([1000, 2000, 5000, 10000]), C = pick([10, 47, 100]);
  return TB(`Maxwellův můstek je vyvážený: L<sub>X</sub> = R<sub>2</sub>·R<sub>3</sub>·C<sub>4</sub>, R<sub>X</sub> = R<sub>2</sub>·R<sub>3</sub>/R<sub>4</sub>. R<sub>2</sub> = ${R2} Ω, R<sub>3</sub> = ${R3} Ω, R<sub>4</sub> = ${th(R4)} Ω, C<sub>4</sub> = ${C} nF.`, ['Veličina', 'Hodnota'], [['indukčnost cívky [mH]', { v: R2 * R3 * C / 1e6, tol: R2 * R3 * C / 1e8 }], ['odpor cívky [Ω]', { v: R2 * R3 / R4, tol: R2 * R3 / R4 / 100 }]],
    al(`L_X &= ${R2}\\cdot${R3}\\cdot${C}\\cdot10^{-9}\\unit{H} = ${tx(R2 * R3 * C / 1e6, 2)}\\unit{mH}`, `R_X &= \\frac{${R2}\\cdot${R3}}{${R4}} = ${tx(R2 * R3 / R4, 1)}\\unit{Ω}`));
});
add('impedance', 0, 3, 'impedance-rezonance', () => {
  const L = pick([0.1, 0.5, 1, 2.2, 10]), f = pick([20, 30, 50, 80, 100]), C = 1e12 / (4 * Math.PI ** 2 * (f * 1e3) ** 2 * L * 1e-3), [k, u] = C >= 1000 ? [1e-3, 'nF'] : [1, 'pF'];
  return NU(`Kondenzátor je zapojený do série s cívkou ${fmt(L, 1)} mH, cívka má odpor 3 Ω. Proud je největší na kmitočtu ${f} kHz. Jaká je kapacita?`, C * k, C * k * 0.01, u, al(`C &= \\frac{1}{4\\pi^2 f_0^2 L} = \\frac{1}{4\\pi^2\\cdot(${f}\\cdot10^3)^2\\cdot${pw(L * 1e-3, 1)}} = ${tx(C * k, 2)}\\unit{${u}}`) + 'Odpor cívky ovlivní velikost proudu, ne rezonanční kmitočet.');
});
add('impedance', 0, 3, 'impedance-wattmetr', () => {
  const [r, x, z] = pick([[30, 40, 50], [40, 30, 50], [60, 80, 100], [24, 32, 40], [80, 60, 100], [12, 16, 20]]), I = pick([0.2, 0.5, 1, 2]), L = x / (2 * Math.PI * 50) * 1000;
  return TB(`Cívka na síti 50 Hz: voltmetr ${fmt(z * I, 1)} V, ampérmetr ${fmt(I, 1)} A, wattmetr ${fmt(r * I * I, 1)} W. Spotřeba přístrojů je zanedbatelná.`, ['Veličina', 'Hodnota'], [['velikost impedance [Ω]', { v: z, tol: z * 0.01 }], ['odpor [Ω]', { v: r, tol: r * 0.01 }], ['indukčnost [mH]', { v: L, tol: L * 0.01 }]],
    al(`|Z| &= \\frac{U}{I} = ${z}\\unit{Ω}`, `R &= \\frac{P}{I^2} = ${r}\\unit{Ω}`, `X_L &= \\sqrt{|Z|^2 - R^2} = ${x}\\unit{Ω}`, `L &= \\frac{X_L}{2\\pi f} = ${tx(L, 1)}\\unit{mH}`));
});
const LCRB = ['generátor sinusového signálu', 'měřená impedance', 'převodník proudu na napětí', 'fázový detektor', 'A/D převodník', 'procesor'];
add('impedance', 0, 3, 'impedance-lcr', () => { const i = pick([0, 2, 3, 4]);
  return S(`Který blok LCR metru chybí? ${LCRB.map((b, j) => j === i ? '<b>?</b>' : b).join(' → ')}`, LCRB[i], ['směšovač', 'hradlo a čítač', 'zdroj šumu', 'pásmová zádrž', 'časová základna'], 'Generátor budí součástku, z napětí a proudu se fázovým detektorem získají obě složky impedance.') });
add('impedance', 0, 2, 'impedance-vlivy', () => M('Co ovlivňuje výsledek měření kapacity nebo indukčnosti?', ['kmitočet měřicího signálu', 'amplituda měřicího signálu', 'zvolené náhradní schéma', 'teplota a vlhkost', 'přívody k součástce', 'stáří součástky'], ['barva pouzdra', 'jas displeje', 'počet míst v označení výrobce', 'pořadí měřených kusů'], 'S výsledkem se proto uvádí kmitočet, úroveň signálu a náhradní schéma.', { n: 5, must: ['kmitočet měřicího signálu', 'zvolené náhradní schéma'] }));
add('impedance', 0, 3, 'impedance-vlivy', () => tfPool([
  ['Skutečný kondenzátor se na dost vysokém kmitočtu chová jako cívka.', 1, 'Převládne indukčnost přívodů.'], ['Ztrátový činitel se udává v ohmech.', 0, 'D i Q jsou bez jednotky.'], ['Cívka s větším Q má menší ztráty.', 1, 'Q je poměr reaktance a ztrátového odporu.'], ['Admitance je převrácená hodnota impedance.', 1, 'Jednotkou je siemens.'],
  ['Náhradní schéma platí pro všechny kmitočty.', 0, 'Hodnoty prvků platí jen pro kmitočet, na kterém se měřilo.'], ['Nominální hodnota je přesná hodnota konkrétní součástky.', 0, 'Skutečná hodnota se liší v rámci tolerance.'], ['LCR metr určuje impedanci z napětí, proudu a jejich fázového posuvu.', 1, 'Ostatní veličiny z ní dopočítá.']]));

/* ================= mutual inductance ================= */
const mut = () => { const M = pick([2, 3, 4, 6]), L2 = pick([4, 5, 8, 10]), L1 = Math.ceil(M * M / L2) + 2 + R(12); return { M, L1, L2 } };
add('vzajemna', 0, 3, 'vzajemna-indukcnost-prima', () => {
  const M = pick([0.5, 1.2, 3, 4.5, 8]), f = pick([400, 1000, 2000, 5000]), I = pick([10, 20, 50]), U = 2 * Math.PI * f * M * I / 1e6, u = +U.toPrecision(4), m = u / (2 * Math.PI * f * I) * 1e6;
  return NU(`První cívkou teče ${I} mA s kmitočtem ${th(f)} Hz, na zdroji je 10 V. Voltmetr na druhé cívce ukazuje ${raw(u)} V. Jaká je vzájemná indukčnost?`, m, m * 0.01, 'mH', al(`M &= \\frac{U_2}{2\\pi f\\cdot I_1} = \\frac{${txr(u)}}{2\\pi\\cdot${f}\\cdot${tx(I / 1000, 2)}} = ${tx(m, 2)}\\cdot10^{-3}\\unit{H}`) + 'Napětí zdroje se nepoužije, rozhoduje proud první cívky.');
});
add('vzajemna', 0, 4, 'vzajemna-indukcnost-diferencni', () => { const { M, L1, L2 } = mut(), a = L1 + L2 + 2 * M, b = L1 + L2 - 2 * M;
  return NU(`Dvě cívky v sérii mají při souhlasném zapojení ${a} mH, po otočení druhé cívky ${b} mH. První cívka sama má ${L1} mH. Jaká je vzájemná indukčnost?`, M, M * 0.01, 'mH', al(`M &= \\frac{L_a - L_b}{4} = \\frac{${a} - ${b}}{4} = ${M}\\unit{mH}`) + 'Vlastní indukčnosti se odečtením vykrátí.') });
add('vzajemna', 0, 4, 'vzajemna-indukcnost-nakratko', () => { const { M, L1, L2 } = mut(), k = L1 - M * M / L2;
  return NU(`První cívka má při rozpojené druhé ${L1} mH a při zkratované druhé ${fmt(k, 2)} mH. Druhá cívka má při rozpojené první ${L2} mH. Jaká je vzájemná indukčnost?`, M, M * 0.01, 'mH', al(`M &= \\sqrt{L_2\\cdot(L_1 - L_{1k})} = \\sqrt{${L2}\\cdot(${L1} - ${tx(k, 2)})} = ${M}\\unit{mH}`)) });
add('vzajemna', 0, 3, 'vzajemna-indukcnost', () => cls([['měří se proud první a napětí druhé cívky', 'přímá'], ['voltmetr musí mít velký vnitřní odpor', 'přímá'], ['cívky se zapojí do série dvakrát, jednou obráceně', 'diferenční'], ['výsledek je čtvrtina rozdílu dvou indukčností', 'diferenční'], ['jedna cívka se při měření zkratuje', 'naprázdno a nakrátko'], ['stačí tři měření vlastní indukčnosti', 'naprázdno a nakrátko']], ['přímá', 'diferenční', 'naprázdno a nakrátko'], x => `Která metoda měření vzájemné indukčnosti: <i>${x}</i>?`, p => `${p[0]} → ${p[1]}`, { keep: true, mq: 'Přiřaď metodu měření vzájemné indukčnosti.' }));
add('vzajemna', 0, 2, 'vzajemna-indukcnost-diferencni', () => { const L1 = pick([2, 4, 9, 16]), L2 = pick([1, 4, 9]), k = pick([0.2, 0.5, 0.8]), g = Math.sqrt(L1 * L2), M = k * g;
  return TB(`Cívky mají ${L1} mH a ${L2} mH, činitel vazby je ${fmt(k, 1)}. Jaké indukčnosti naměříš v sérii?`, ['Veličina', 'Hodnota'], [['vzájemná indukčnost [mH]', { v: M, tol: M * 0.01 }], ['toky se sčítají [mH]', { v: L1 + L2 + 2 * M, tol: 0.05 }], ['toky se odečítají [mH]', { v: L1 + L2 - 2 * M, tol: 0.05 }]], al(`M &= k\\sqrt{L_1 L_2} = ${tx(k, 1)}\\cdot${g} = ${tx(M, 2)}\\unit{mH}`, `L_a &= L_1 + L_2 + 2M = ${tx(L1 + L2 + 2 * M, 2)}\\unit{mH}`, `L_b &= L_1 + L_2 - 2M = ${tx(L1 + L2 - 2 * M, 2)}\\unit{mH}`)) });



/* ================= signal generators ================= */
const chain = (q, B, wrong, expl) => { const i = R(B.length); return S(`${q} ${B.map((b, j) => j === i ? '<b>?</b>' : b).join(' → ')}`, B[i], wrong, expl) };
add('generatory', 0, 4, 'generatory-vystup', () => {
  const Un = pick([0.5, 1, 2, 3, 5]), Rz = pick([25, 75, 100, 150, 200, 450, 600]), U = 2 * Un * Rz / (Rz + 50);
  return NU(`Generátor s výstupní impedancí 50 Ω má na displeji nastaveno ${raw(Un)} V pro přizpůsobenou zátěž. Připojíš zátěž ${Rz} Ω. Jaké napětí na ní bude?`, U, U * 0.01, 'V', al(`U_0 &= 2\\cdot U_{nast} = 2\\cdot${txr(Un)} = ${txr(2 * Un)}\\unit{V}`, `U_2 &= U_0\\cdot\\frac{R_Z}{R_Z + 50} = ${txr(2 * Un)}\\cdot\\frac{${Rz}}{${Rz} + 50} = ${tx(U, 2)}\\unit{V}`));
});
add('generatory', 0, 3, 'generatory-vystup', () => {
  const U = pick([0.5, 1, 2, 3, 5]), hi = Math.random() < 0.6;
  return SA(`Generátor s výstupem 50 Ω má nastaveno ${raw(U)} V. Co ukáže osciloskop se vstupem ${hi ? '1 MΩ' : '50 Ω'}?`, raw(hi ? 2 * U : U) + ' V', [U / 2, U, 2 * U, 4 * U].map(x => raw(x) + ' V'), hi ? 'Na velké zátěži nevzniká úbytek na výstupní impedanci, zůstane celé vnitřní napětí, tedy dvojnásobek nastaveného.' : 'Zátěž je přizpůsobená, displej ukazuje právě napětí na 50 Ω.');
});
add('generatory', 0, 3, 'generatory-parametry', () => {
  const f = pick([1, 5, 10, 20, 50, 100]), d = pick([0.5, 1, 2, 5]), D = f * d;
  return NU(`Generátor má dlouhodobou stabilitu kmitočtu ${raw(d)}·10<sup>−6</sup> a kolísání amplitudy 1 %. Je nastavený na ${f} MHz. O kolik se může kmitočet nejvýš změnit?`, D, D * 0.01, 'Hz', al(`\\Delta f &= \\delta_f\\cdot f`, `&= ${txr(d)}\\cdot10^{-6}\\cdot${f}\\cdot10^6 = ${txr(D)}\\unit{Hz}`) + 'Kolísání amplitudy s kmitočtem nesouvisí.');
});
add('generatory', 0, 2, 'generatory-parametry', () => {
  const Um = pick([2, 4, 5, 10]), dU = pick([20, 30, 50, 80, 100]), NL = dU / Um / 10;
  return NU(`Trojúhelníkový signál má amplitudu ${Um} V a mezivrcholovou hodnotu ${2 * Um} V. Největší odchylka od přímky je ${dU} mV. Jaká je linearita?`, NL, NL * 0.01, '%', al(`NL &= \\frac{\\Delta U}{U_m}\\cdot100 = \\frac{${txr(dU / 1000)}}{${Um}}\\cdot100 = ${tx(NL, 2)}\\unit{\\%}`) + 'Vztahuje se k amplitudě, ne k mezivrcholové hodnotě.');
});
add('generatory', 0, 2, 'generatory-parametry', () => MT('Přiřaď parametr generátoru k jeho významu.', shuf([['fázový šum', 'náhodný posun průchodů nulou'], ['dlouhodobá stabilita', 'změna kmitočtu za čas delší než 1 s'], ['krátkodobá stabilita', 'změna kmitočtu za čas kratší než 1 s'], ['SFDR', 'odstup od nejvyšší rušivé složky'], ['THD', 'velikost vyšších harmonických'], ['střída', 'podíl impulzu na periodě'], ['doba náběhu', 'trvání hrany z 10 % na 90 %']]).slice(0, 4), 'Stabilita se dělí podle délky sledovaného času, hranice je 1 s.'));
add('generatory', 0, 4, 'generatory-zdroj', () => {
  let Us, Il, Rz; do { Us = pick([5, 9, 12, 15, 24]); Il = pick([0.5, 1, 1.5, 2]); Rz = pick([4, 5, 6, 8, 10, 15, 20, 30, 40]) } while (Math.abs(Us / Rz - Il) < 0.05);
  const I0 = Us / Rz, cc = I0 > Il, I = cc ? Il : I0, U = I * Rz;
  return TB(`Laboratorní zdroj je nastavený na ${Us} V s omezením proudu ${raw(Il)} A. Připojíš zátěž ${Rz} Ω. Co ukáže voltmetr a ampérmetr zdroje?`, ['Veličina', 'Údaj'], [['napětí [V]', { v: U, tol: U * 0.01 }], ['proud [A]', { v: I, tol: I * 0.015 }]],
    al(`I &= \\frac{${Us}}{${Rz}} = ${tx(I0, 2)}\\unit{A}`, ...(cc ? [`U &= I_{max}\\cdot R_Z = ${txr(Il)}\\cdot${Rz} = ${tx(U, 1)}\\unit{V}`] : [])) + (cc ? 'Zátěž by odebírala víc, než dovolí omezení. Zdroj pracuje jako zdroj proudu.' : 'Proud je menší než omezení, zdroj drží nastavené napětí.'));
});
add('generatory', 0, 3, 'generatory-zdroj', () => chain('Který blok stabilizovaného zdroje chybí?', ['transformátor', 'usměrňovač', 'filtr', 'stabilizátor'], ['fázový detektor', 'D/A převodník', 'tvarovač', 'směšovač', 'oscilátor'], 'Transformátor zmenší napětí, usměrňovač ho usměrní, filtr vyhladí a stabilizátor udrží stálé.'));
add('generatory', 0, 2, 'generatory-zdroj', () => {
  const U = pick([5, 12, 15]), I = pick([1, 2, 4]), d = pick([8, 10, 20, 30, 40]), Ri = d / I;
  return NU(`Zdroj s omezením proudu 5 A má naprázdno ${fmt(U, 3)} V, při odběru ${I} A ${fmt(U - d / 1000, 3)} V. Jaký je jeho vnitřní odpor?`, Ri, Ri * 0.02, 'mΩ', al(`R_i &= \\frac{\\Delta U}{\\Delta I} = \\frac{${tx(U, 3)} - ${tx(U - d / 1000, 3)}}{${I}} = ${tx(Ri / 1000, 4)}\\unit{Ω}`, `&= ${tx(Ri, 1)}\\unit{mΩ}`) + 'Omezení proudu se nepoužije, zdroj ho nedosáhl.');
});
add('generatory', 0, 2, 'generatory-nf', () => cls([['Colpittsův oscilátor', 'LC'], ['Hartleyův oscilátor', 'LC'], ['oscilátor s Wienovým členem', 'RC']], ['LC', 'RC', 'krystalový'], x => `Jakého typu je ${x}?`, p => `${p[0]}: ${p[1]}.`, { pm: 0 }));
add('generatory', 0, 3, 'generatory-funkcni', () => {
  const Rk = pick([1, 2.5, 5, 10, 20, 25, 50]), C = pick([1, 2, 5, 10, 20]), f = 1e3 / (4 * Rk * C);
  return NU(`Analogový funkční generátor má integrátor s odporem ${raw(Rk)} kΩ a kapacitou ${C} nF. Překlápěcí úrovně komparátoru jsou stejné jako amplituda obdélníku 5 V. Jaký je kmitočet?`, f, f * 0.01, 'kHz', al(`T &= 4\\cdot R_1\\cdot C_1`, `&= 4\\cdot${txr(Rk)}\\cdot10^3\\cdot${C}\\cdot10^{-9} = ${txr(+(4 * Rk * C / 1000).toFixed(4))}\\unit{ms}`, `f &= \\frac{1}{T} = ${tx(f, 2)}\\unit{kHz}`) + 'Amplituda se zkrátí, na kmitočet nemá vliv.');
});
add('generatory', 0, 3, 'generatory-funkcni', () => MT('Na výstupu kterého bloku analogového funkčního generátoru je daný průběh?', [['obdélník', 'komparátor'], ['trojúhelník', 'integrátor'], ['sinus', 'tvarovač']], 'Komparátor přepíná mezi dvěma úrovněmi, integrátor z nich vytvoří přímky a tvarovač zaoblí trojúhelník.', ['výstupní dělič']));
const DDSB = ['delta registr', 'fázový akumulátor', 'paměť průběhu', 'D/A převodník', 'dolní propust'];
add('generatory', 0, 4, 'generatory-dds', () => chain('Který blok generátoru DDS chybí?', DDSB, ['fázový detektor', 'napětím řízený oscilátor', 'A/D převodník', 'směšovač', 'usměrňovač'], 'Akumulátor přičítá číslo z delta registru, výsledek je adresa do paměti, vzorek převede D/A převodník a schody vyhladí dolní propust.'));
add('generatory', 0, 4, 'generatory-dds', () => {
  const n = pick([24, 28, 32]), fr = pick([10, 20, 50, 100]), K = Math.round(2 ** n * (0.002 + 0.1 * Math.random())), f = K / 2 ** n * fr * 1000;
  return NU(`Generátor DDS má ${n}bitový fázový akumulátor, 14bitový D/A převodník a hodiny ${fr} MHz. V delta registru je číslo ${th(K)}. Jaký je kmitočet výstupu?`, f, f * 0.005, 'kHz', al(`f_0 &= \\frac{\\Delta\\varphi}{2^n}\\cdot f_{ref}`, `&= \\frac{${txh(K)}}{2^{${n}}}\\cdot${fr}\\cdot10^6`, `&= ${tx(f, 1)}\\unit{kHz}`) + 'Počet bitů D/A převodníku ovlivní kvantizační šum, ne kmitočet.');
});
add('generatory', 0, 3, 'generatory-dds', () => {
  const n = pick([20, 24, 28, 32]), fr = pick([10, 25, 50, 100, 200]), d = fr * 1e6 / 2 ** n, dd = Math.max(2, 2 - Math.floor(lg(d)));
  return NU(`Generátor DDS má ${n}bitový fázový akumulátor, 12bitový D/A převodník a hodiny ${fr} MHz. Jaký je nejmenší krok ladění?`, d, d * 0.02, 'Hz', al(`\\Delta f &= \\frac{f_{ref}}{2^n} = \\frac{${fr}\\cdot10^6}{2^{${n}}} = ${tx(d, dd)}\\unit{Hz}`) + 'Rozhoduje počet bitů akumulátoru, ne převodníku.');
});
add('generatory', 0, 3, 'generatory-dds', () => {
  const n = pick([16, 20, 24]), fr = pick([10, 20, 50, 100]), f = pick([0.1, 0.2, 0.5, 1, 2]), K = f / fr * 2 ** n;
  return NU(`Generátor DDS má ${n}bitový fázový akumulátor a hodiny ${fr} MHz. Jaké číslo zapíšeš do delta registru pro kmitočet ${raw(f)} MHz?`, K, Math.max(1, K * 0.005), '', al(`\\Delta\\varphi &= \\frac{f_0}{f_{ref}}\\cdot2^n = \\frac{${txr(f)}}{${fr}}\\cdot2^{${n}}`, `&\\doteq ${txh(K)}`) + 'Registr obsahuje celé číslo, výsledek se zaokrouhlí.');
});
add('generatory', 0, 2, 'generatory-dds', () => {
  const s = pick([4, 5, 8, 10, 20, 25, 50]), f = pick([0.5, 1, 2, 4]), fr = s * f;
  return NU(`Generátor DDS s hodinami ${raw(fr)} MHz a 32bitovým akumulátorem vytváří sinus ${raw(f)} MHz. Z kolika vzorků se skládá jedna perioda na výstupu D/A převodníku?`, s, 0.05, '', al(`\\frac{f_{ref}}{f_0} &= \\frac{${txr(fr)}}{${txr(f)}} = ${s}`) + 'V každém taktu hodin vznikne jeden vzorek. Podle vzorkovacího teorému musí být na periodu víc než dva.');
});
add('generatory', 0, 2, 'generatory-dds', () => OR('Seřaď, co se v generátoru DDS stane po jednom taktu hodin.', ['k fázi se přičte hodnota delta registru', 'fáze se použije jako adresa paměti', 'z paměti se přečte vzorek', 'vzorek převede D/A převodník na napětí', 'dolní propust vyhladí schody'], 'Fáze určuje místo v periodě, paměť k němu dá hodnotu průběhu.'));
add('generatory', 0, 4, 'generatory-pll', () => {
  const B = ['fázový detektor', 'dolní propust', 'VCO', 'dělič N'], i = R(4), b = B.map((x, j) => j === i ? '<b>?</b>' : x);
  return S(`Který blok fázového závěsu chybí? f<sub>ref</sub> → ${b[0]} → ${b[1]} → ${b[2]} → f<sub>out</sub>, zpětná vazba z výstupu: ${b[3]} → druhý vstup prvního bloku.`, B[i], ['fázový akumulátor', 'paměť průběhu', 'D/A převodník', 'usměrňovač', 'komparátor'], 'Detektor porovná fázi, propust vyhladí jeho napětí a to řídí oscilátor. Dělič N vrací vydělený kmitočet k porovnání.');
});
add('generatory', 0, 4, 'generatory-pll', () => {
  const fr = pick([5, 10, 20]), Mx = pick([10, 20, 50, 100, 200]), N = 105 + R(900), f = N / Mx * fr;
  return NU(`Fázový závěs má referenční kmitočet ${fr} MHz, dělič referenčního kmitočtu M = ${Mx} a dělič ve zpětné vazbě N = ${N}. Jaký je výstupní kmitočet v ustáleném stavu?`, f, f * 0.003, 'MHz', al(`f_{out} &= \\frac{N}{M}\\cdot f_{ref} = \\frac{${N}}{${Mx}}\\cdot${fr} = ${tx(f, 2)}\\unit{MHz}`));
});
add('generatory', 0, 3, 'generatory-pll', () => {
  const [fr, Mx] = pick([[10, 100], [10, 50], [10, 200], [20, 100], [5, 100], [1, 10]]), k = fr / Mx, N = 200 + R(1800), f = +(N * k).toFixed(3);
  return TB(`Fázový závěs s referenčním kmitočtem ${fr} MHz a děličem M = ${Mx} má dát ${raw(f)} MHz.`, ['Veličina', 'Hodnota'], [['nejmenší krok ladění [kHz]', { v: k * 1000, tol: k * 5 }], ['dělič N [-]', { v: N, tol: 0.5 }]], al(`\\frac{f_{ref}}{M} &= \\frac{${fr}}{${Mx}} = ${txr(k)}\\unit{MHz}`, `N &= \\frac{${txr(f)}}{${txr(k)}} = ${N}`));
});
add('generatory', 0, 4, 'generatory-srovnani', () => cls([['velmi jemný krok ladění', 'DDS'], ['okamžité přeladění', 'DDS'], ['libovolný tvar signálu', 'DDS'], ['paměť s jednou periodou průběhu', 'DDS'], ['rušivé složky od D/A převodníku', 'DDS'], ['fázový akumulátor', 'DDS'], ['kmitočty až desítky GHz', 'PLL'], ['zpětnovazební smyčka', 'PLL'], ['napětím řízený oscilátor', 'PLL'], ['pomalejší přeladění', 'PLL'], ['vyšší fázový šum', 'PLL'], ['výstup jen podle tvaru oscilátoru', 'PLL']], ['DDS', 'PLL'], x => `Která syntéza kmitočtu se vyznačuje touto vlastností: ${x}?`, p => `${p[0]}: ${p[1]}. DDS počítá vzorky, PLL dolaďuje oscilátor smyčkou.`, { pm: 0 }));
add('generatory', 0, 3, 'generatory-srovnani', () => M('Co platí pro přímou číslicovou syntézu DDS?', ['přelaďuje bez skoku fáze', 'přesnost kmitočtu určuje referenční oscilátor', 'nejvyšší kmitočet omezuje vzorkovací teorém', 'umí vytvořit libovolný tvar', 'krok ladění závisí na počtu bitů akumulátoru'], ['potřebuje napětím řízený oscilátor', 'obsahuje fázový detektor', 'dosahuje desítek GHz', 'po změně kmitočtu se dlouho ustaluje', 'pracuje bez D/A převodníku'], 'Oscilátor řízený napětím, fázový detektor a dlouhé ustalování patří k PLL.', { n: 5 }));
add('generatory', 0, 2, 'generatory-syntezatory', () => MT('Přiřaď druh syntézy k tomu, čím kmitočet vytváří.', [['přímá analogová', 'násobiče, děliče a filtry'], ['přímá číslicová', 'paměť vzorků a D/A převodník'], ['nepřímá', 'oscilátor ve zpětnovazební smyčce']], 'Všechny odvozují kmitočet od přesného krystalového oscilátoru.', ['usměrňovač a stabilizátor']));
add('generatory', 0, 3, 'generatory-arbitrary', () => {
  const N = pick([200, 500, 1000, 2000, 4000]), fs = pick([0.1, 0.5, 1, 2, 10]), b = pick([12, 14, 16]), f = fs * 1000 / N;
  return NU(`Arbitrary generátor má v paměti jednu periodu průběhu, ${th(N)} vzorků po ${b} bitech. Čte je všechny postupně rychlostí ${raw(fs)} MSa/s. Jaký je kmitočet průběhu?`, f, f * 0.01, 'kHz', al(`f &= \\frac{f_s}{N} = \\frac{${txr(fs)}\\cdot10^6}{${txh(N)}} = ${txr(+f.toFixed(4))}\\unit{kHz}`) + 'Počet bitů určuje jemnost napětí, ne kmitočet.');
});
add('generatory', 0, 2, 'generatory-arbitrary', () => M('Jak může uživatel zadat průběh do arbitrary generátoru?', ['bod po bodu na přístroji', 'výběrem z průběhů od výrobce', 'nahráním souboru se vzorky'], ['změnou dělicího poměru N', 'výměnou krystalu', 'nastavením omezení proudu', 'změnou odporu zátěže'], 'Průběh je uložený v paměti vzorků, ta se plní ručně, z knihovny výrobce nebo ze souboru.', { n: 5 }));
add('generatory', 0, 3, 'generatory-druhy', () => cls([['napodobení signálu EKG', 'arbitrary generátor'], ['záznam skutečného rušení přehrávaný do obvodu', 'arbitrary generátor'], ['zkouška číslicového obvodu impulzy s nastavitelnou šířkou', 'pulzní generátor'], ['impulz s nastavitelným zpožděním po spuštění', 'pulzní generátor'], ['buzení obvodu všemi kmitočty najednou', 'šumový generátor'], ['naprogramovaná posloupnost na 16 výstupech sběrnice', 'generátor slov'], ['zkouška paralelní sběrnice kódy', 'generátor slov']], ['arbitrary generátor', 'pulzní generátor', 'šumový generátor', 'generátor slov'], x => `Který generátor je pro tento úkol určený: ${x}?`, p => `${p[0]}: ${p[1]}.`));
add('generatory', 0, 2, 'generatory-pulzni', () => {
  const a = pick([0.5, 1, 1.5, 2]), w = pick([3, 4, 5]), tr = 0.8 * a;
  return TB(`Lichoběžníkový impulz roste lineárně z 0 na plnou výšku ${raw(a)} µs, na ní zůstane ${w} µs a ${raw(a)} µs lineárně klesá. Urči jeho parametry.`, ['Parametr', 'Hodnota [µs]'], [['doba náběhu', { v: tr, tol: tr * 0.02 }], ['šířka impulzu', { v: w + a, tol: 0.03 }]], al(`t_r &= (0{,}9 - 0{,}1)\\cdot${txr(a)} = ${txr(+tr.toFixed(2))}\\unit{µs}`, `t_w &= ${w} + 2\\cdot\\frac{${txr(a)}}{2} = ${txr(w + a)}\\unit{µs}`) + 'Náběh se měří mezi 10 % a 90 %, šířka v polovině výšky.');
});
add('generatory', 0, 2, 'generatory-pulzni', () => chain('Který blok pulzního generátoru chybí?', ['zdroj spouštěcích impulzů', 'obvod zpoždění', 'obvod šířky impulzu', 'zesilovač'], ['fázový detektor', 'paměť průběhu', 'usměrňovač', 'směšovač', 'A/D převodník'], 'Konec zpoždění spustí obvod, který určí šířku impulzu.'));
add('generatory', 0, 2, 'generatory-sum', () => MT('Přiřaď zdroj šumu k principu.', [['tepelný', 'pohyb nábojů v rezistoru'], ['diodový', 'výstřelový jev'], ['výbojkový', 'výboj v plynu'], ['číslicový', 'výpočet pseudonáhodných čísel']], 'První tři jsou analogové a skutečně náhodné, číslicový šum se po čase opakuje.'));
add('generatory', 0, 3, 'generatory-registr', () => {
  const s = 1 + R(15), b = bin(s, 4), nx = (+b[2] ^ +b[3]) + b.slice(0, 3), all = [nx, (1 - nx[0]) + b.slice(0, 3), b.slice(1) + (+b[2] ^ +b[3]), b.slice(1) + b[0], b[3] + b.slice(0, 3), ...['0110', '1001', '1100', '0011', '1010']];
  return S(`Čtyřbitový registr se posouvá doprava, na první místo přichází součet modulo 2 třetího a čtvrtého bitu. Stav Q<sub>1</sub>Q<sub>2</sub>Q<sub>3</sub>Q<sub>4</sub> je ${b}. Jaký bude po jednom taktu?`, nx, all.slice(1).filter(x => x !== nx), `Zpětná vazba: ${b[2]} + ${b[3]} → ${nx[0]}. První tři bity ${b.slice(0, 3)} se posunou doprava, výsledek je ${nx}.`);
});
add('generatory', 0, 2, 'generatory-registr', () => {
  const n = 3 + R(8);
  return NU(`Generátor pseudonáhodného binárního šumu má ${n}stupňový posuvný registr se zpětnou vazbou nastavenou na nejdelší posloupnost. Po kolika taktech se začne opakovat?`, 2 ** n - 1, 0.5, 'taktů', al(`2^n - 1 &= 2^{${n}} - 1 = ${txh(2 ** n - 1)}`) + 'Stav samých nul se nepoužívá, registr by v něm zůstal.');
});
add('generatory', 0, 3, 'generatory', () => tfPool([
  ['Napětí na displeji generátoru platí pro zátěž 50 Ω.', true, 'Na jiné zátěži se mění podle děliče s výstupní impedancí.'],
  ['Generátor nastavený na 1 V dá do zátěže 1 MΩ přibližně 0,5 V.', false, 'Dá přibližně 2 V, na výstupní impedanci nevzniká úbytek.'],
  ['Laboratorní zdroj při omezení proudu sníží výstupní napětí.', true, 'Napětí klesne tak, aby zátěží tekl nastavený proud.'],
  ['Krystalový oscilátor lze plynule přelaďovat v širokém rozsahu.', false, 'Je stabilní, ale nepřeladitelný. Proto se používá syntéza.'],
  ['V generátoru DDS se kmitočet mění přepsáním čísla v delta registru.', true, 'Hodinový kmitočet zůstává stálý.'],
  ['Větší číslo v delta registru dá víc vzorků na periodu.', false, 'Kroky pamětí jsou delší, vzorků na periodu je méně.'],
  ['V ustáleném stavu PLL mají oba vstupy fázového detektoru stejný kmitočet.', true, 'Proto je výstup N-krát vyšší než porovnávaný kmitočet.'],
  ['Synchronní binární šum mění hodnotu jen v taktu hodin.', true, 'Asynchronní se může změnit kdykoli.'],
  ['Pseudonáhodný šum z posuvného registru se nikdy neopakuje.', false, 'Opakuje se nejpozději po 2<sup>n</sup> − 1 taktech.'],
  ['Tvarovač ve funkčním generátoru vytváří z trojúhelníku sinus.', true, 'Trojúhelník vzniká v integrátoru, obdélník v komparátoru.']
]));

/* ================= magnetic measurements ================= */
const MU0 = 4e-7 * Math.PI, areaMm = d => Math.PI * (d / 1000) ** 2 / 4, SROW = d => `S &= \\frac{\\pi d^2}{4} = \\frac{\\pi\\cdot${txr(d / 1000)}^2}{4} = ${pw(areaMm(d), 3)}\\unit{m^2}`;
add('magneticka', 0, 3, 'magneticka-pole', () => {
  const N = pick([50, 100, 200, 400]), I = pick([0.1, 0.2, 0.5, 0.8]), l = pick([10, 20, 25, 40]), mr = pick([1000, 2000]), H = N * I / l * 100, B = MU0 * mr * H;
  if (B > 1.6) return NU(`Toroid má ${N} závitů, střední délku siločáry ${l} cm a průřez 2 cm². Teče jím ${raw(I)} A. Jaká je intenzita magnetického pole?`, H, H * 0.01, 'A/m', al(`H &= \\frac{N\\cdot I}{l_s} = \\frac{${N}\\cdot${txr(I)}}{${txr(l / 100)}} = ${txr(+H.toFixed(1))}\\unit{A/m}`) + 'Průřez ovlivní magnetický tok, ne intenzitu.');
  return TB(`Toroid má ${N} závitů, střední délku siločáry ${l} cm, průřez 2 cm² a relativní permeabilitu ${mr}. Teče jím ${raw(I)} A.`, ['Veličina', 'Hodnota'], [['H [A/m]', { v: H, tol: H * 0.01 }], ['B [T]', { v: B, tol: B * 0.015 }]], al(`H &= \\frac{N\\cdot I}{l_s} = \\frac{${N}\\cdot${txr(I)}}{${txr(l / 100)}} = ${txr(+H.toFixed(1))}\\unit{A/m}`, `B &= \\mu_0\\cdot\\mu_r\\cdot H`, `&= 4\\pi\\cdot10^{-7}\\cdot${mr}\\cdot${txr(+H.toFixed(1))} = ${tx(B, 3)}\\unit{T}`) + 'Průřez ovlivní magnetický tok, ne intenzitu ani indukci.');
});
add('magneticka', 0, 2, 'magneticka-pole', () => cls([['měď', 'diamagnetická'], ['zlato', 'diamagnetická'], ['hliník', 'paramagnetická'], ['sodík', 'paramagnetická'], ['draslík', 'paramagnetická'], ['železo', 'feromagnetická'], ['kobalt', 'feromagnetická'], ['nikl', 'feromagnetická']], ['diamagnetická', 'paramagnetická', 'feromagnetická'], x => `Jaká látka z hlediska magnetismu je ${x}?`, p => `${p[0]}: ${p[1]}.`));
add('magneticka', 0, 3, 'magneticka-hystereze', () => cls([['úzká hysterezní smyčka', 'měkký'], ['malé hysterezní ztráty', 'měkký'], ['jádro transformátoru', 'měkký'], ['snadné přemagnetování', 'měkký'], ['velká koercitivní síla', 'tvrdý'], ['permanentní magnet', 'tvrdý'], ['široká hysterezní smyčka', 'tvrdý'], ['obtížné přemagnetování', 'tvrdý']], ['měkký', 'tvrdý'], x => `Ke kterému magnetickému materiálu patří: ${x}?`, p => `${p[0]}: magneticky ${p[1]} materiál.`, { pm: 0 }));
add('magneticka', 0, 3, 'magneticka-hystereze', () => MT('Přiřaď pojem k jeho významu.', shuf([['remanentní indukce', 'indukce při nulové intenzitě'], ['koercitivní síla', 'opačná intenzita, při které je indukce nulová'], ['nasycení', 'indukce s intenzitou téměř neroste'], ['křivka prvotní magnetizace', 'průběh z odmagnetovaného stavu'], ['komutační křivka', 'spojnice vrcholů smyček'], ['plocha smyčky', 'energie přeměněná v teplo']]).slice(0, 4), 'Smyčka protíná svislou osu v remanentní indukci a vodorovnou v koercitivní síle.'));
add('magneticka', 0, 2, 'magneticka-problemy', () => M('Co ztěžuje magnetická měření?', ['neznámá přesná dráha magnetického toku', 'nehomogenní magnetizace vzorku', 'závislost vlastností na teplotě', 'mechanické namáhání vzorku', 'cizí magnetická pole', 'vířivé proudy při střídavém magnetování'], ['kvantovací chyba časové základny čítače', 'nekompenzovaná napěťová sonda', 'nesymetrie trojfázové zátěže', 'aliasing při nízké střídě'], 'Magnetický tok není ohraničený jako proud ve vodiči a vlastnosti materiálu závisí na okolních podmínkách.', { n: 5 }));
add('magneticka', 0, 4, 'magneticka-civka', () => {
  const d = pick([10, 12, 15, 20, 25]), N = pick([100, 200, 500, 1000]), f = pick([50, 60, 100, 400]), U = pick([10, 20, 25, 50, 80]), B = U / (4.44 * f * N * areaMm(d));
  const [k, un] = B < 1 ? [1000, 'µT'] : [1, 'mT'];
  return NU(`Nehybná měřicí cívka má průměr ${d} mm, ${N} závitů a odpor vinutí 85 Ω. V sinusovém poli ${f} Hz ukazuje voltmetr s velkým vnitřním odporem efektivní hodnotu ${U} mV. Jaká je amplituda magnetické indukce?`, B * k, B * k * 0.015, un, al(SROW(d), `B_m &= \\frac{U_{ef}}{4{,}44\\cdot f\\cdot N\\cdot S}`, `&= \\frac{${txr(U / 1000)}}{4{,}44\\cdot${f}\\cdot${N}\\cdot${pw(areaMm(d), 3)}}`, `&= ${tx(B * k, 2)}\\unit{${un}}`) + 'Odpor vinutí se neprojeví, voltmetrem neteče téměř žádný proud.');
});
add('magneticka', 0, 4, 'magneticka-rotujici', () => {
  const d = pick([10, 15, 20, 30]), N = pick([200, 400, 500, 800]), n = pick([1200, 1500, 1800, 3000]), U = pick([0.1, 0.2, 0.3, 0.4, 0.6]), f = n / 60, B = U / (4.44 * f * N * areaMm(d)) * 1000;
  return NU(`Cívka s průměrem ${d} mm a ${N} závity se ve stejnosměrném magnetickém poli otáčí rychlostí ${n} ot/min. Efektivní hodnota napětí je ${raw(U)} V. Jaká je magnetická indukce?`, B, B * 0.015, 'mT', al(`f &= \\frac{n}{60} = \\frac{${n}}{60} = ${f}\\unit{Hz}`, SROW(d), `B &= \\frac{U_{ef}}{4{,}44\\cdot f\\cdot N\\cdot S}`, `&= \\frac{${txr(U)}}{4{,}44\\cdot${f}\\cdot${N}\\cdot${pw(areaMm(d), 3)}}`, `&= ${tx(B, 1)}\\unit{mT}`));
});
add('magneticka', 0, 3, 'magneticka-rotujici', () => {
  const d = pick([10, 20, 30]), N = pick([200, 300, 500]), n = pick([1500, 3000]), B = pick([20, 50, 100, 200]), Um = N * 2 * Math.PI * n / 60 * areaMm(d) * B / 1000;
  return TB(`Cívka s průměrem ${d} mm a ${N} závity se otáčí ${n} ot/min v poli s indukcí ${B} mT. Urči napětí na jejích kroužcích.`, ['Hodnota', 'Napětí [V]'], [['maximální', { v: Um, tol: Um * 0.015 }], ['efektivní', { v: Um / Math.SQRT2, tol: Um * 0.012 }], ['mezivrcholová', { v: 2 * Um, tol: Um * 0.03 }]], al(SROW(d), `U_{max} &= N\\cdot2\\pi\\frac{n}{60}\\cdot S\\cdot B = ${tx(Um, 3)}\\unit{V}`, `U_{ef} &= \\frac{U_{max}}{\\sqrt2} = ${tx(Um / Math.SQRT2, 3)}\\unit{V}`, `U_{pp} &= 2\\cdot U_{max} = ${tx(2 * Um, 3)}\\unit{V}`));
});
add('magneticka', 0, 3, 'magneticka-civka', () => tfPool([
  ['Nehybná měřicí cívka změří stejnosměrné magnetické pole.', false, 'Napětí vzniká jen při změně toku. Stejnosměrné pole změří cívka rotující.'],
  ['Rotující cívka potřebuje sběrací kroužky.', true, 'Napětí se musí odvést z pohybující se cívky.'],
  ['Dvojnásobné otáčky rotující cívky zdvojnásobí její napětí.', true, 'Napětí je úměrné rychlosti změny toku.'],
  ['Napětí měřicí cívky je úměrné okamžité hodnotě magnetické indukce.', false, 'Je úměrné její změně, proto se napětí integruje.'],
  ['Fluxmetr integruje napětí měřicí cívky.', true, 'Integrál napětí je úměrný změně magnetického toku.'],
  ['Drift fluxmetru způsobuje malé stejnosměrné napětí na vstupu integrátoru.', true, 'I malá odchylka se integruje a údaj postupně ujíždí.'],
  ['Rogowského cívka má železné jádro, aby byla citlivější.', false, 'Jádro nemá, proto se nepřesytí.']
]));
add('magneticka', 0, 2, 'magneticka-rogowski', () => S('K čemu slouží Rogowského–Chattockův potenciometr obepnutý kolem vodiče?', 'k měření střídavého proudu', ['k měření stejnosměrného proudu', 'k měření odporu vodiče', 'k měření pole Země', 'k měření ztrát v jádře', 'k plynulé změně odporu'], 'Je to měřicí cívka na nemagnetickém pásku. Reaguje na změnu proudu, stejnosměrný proud proto nezměří.'));
add('magneticka', 0, 4, 'magneticka-hall', () => {
  const RH = pick([1, 2, 4]), I = pick([10, 20, 50, 100]), d = pick([0.1, 0.2, 0.5]), B = pick([0.05, 0.1, 0.2, 0.4, 0.5, 0.8, 1.2]), U = RH * 1e-4 * I / 1000 * B / (d / 1000) * 1000;
  return NU(`Hallova sonda má konstantu ${RH}·10<sup>−4</sup> m³/C, šířku 3 mm a tloušťku ${raw(d)} mm. Napájecí proud je ${I} mA a naměřené napětí ${raw(+U.toFixed(3))} mV. Jaká je magnetická indukce kolmá na destičku?`, B, B * 0.015, 'T', al(`B &= \\frac{U_H\\cdot d}{R_H\\cdot I}`, `&= \\frac{${txr(+U.toFixed(3))}\\cdot10^{-3}\\cdot${txr(d)}\\cdot10^{-3}}{${RH}\\cdot10^{-4}\\cdot${txr(I / 1000)}}`, `&= ${txr(B)}\\unit{T}`) + 'Šířka destičky ve vztahu není, rozhoduje tloušťka ve směru pole.');
});
add('magneticka', 0, 2, 'magneticka-hall', () => S('Napájecí proud Hallovy sondy klesne na polovinu a magnetická indukce se zdvojnásobí. Jak se změní Hallovo napětí?', 'nezmění se', ['zdvojnásobí se', 'klesne na polovinu', 'vzroste čtyřikrát', 'klesne na čtvrtinu'], 'Napětí je úměrné součinu proudu a indukce, obě změny se vyruší.'));
add('magneticka', 0, 3, 'magneticka-hall', () => M('Co platí pro Hallovu sondu?', ['měří stejnosměrné i střídavé pole', 'má dobrou linearitu', 'je závislá na teplotě', 'měří složku pole kolmou na destičku', 'má rozměry v milimetrech', 'nepotřebuje feromagnetické části'], ['měří jen střídavé pole', 'pracuje bez napájecího proudu', 'potřebuje sběrací kroužky', 'je citlivější než fluxgate', 'mění s polem kapacitu'], 'Destičkou musí téct stálý proud, napětí vzniká i ve stálém poli.', { n: 5 }));
add('magneticka', 0, 4, 'magneticka-prevodniky', () => cls([['kolísání magnetického pole Země v nT', 'fluxgate'], ['letecký kompas pro pole menší než 100 µT s rozlišením 1 nT', 'fluxgate'], ['stejnosměrné pole 1,5 T ve vzduchové mezeře motoru', 'Hallova sonda'], ['stejnosměrné pole 20 T s přesností 0,1 %', 'Hallova sonda'], ['střídavé pole 50 Hz bez napájení snímače', 'nehybná měřicí cívka'], ['střídavé pole 0,1 T přímo z indukovaného napětí', 'nehybná měřicí cívka'], ['pole do 1 mT s kmitočtem 1 MHz, změna odporu', 'AMR'], ['snímač, který mění odpor podle směru magnetizace', 'AMR']], ['fluxgate', 'Hallova sonda', 'nehybná měřicí cívka', 'AMR'], x => `Který převodník se hodí: ${x}?`, p => `${p[0]} → ${p[1]}.`));
add('magneticka', 0, 3, 'magneticka-prevodniky', () => MT('Přiřaď převodník k principu.', [['měřicí cívka', 'indukované napětí'], ['Hallova sonda', 'vychýlení nosičů náboje v polovodiči'], ['fluxgate', 'nesouměrné přesycování jader'], ['magnetorezistor', 'změna odporu']], 'Podle principu se liší i rozsah: fluxgate pro slabá pole, Hallova sonda pro silná.'));
add('magneticka', 0, 3, 'magneticka-prevodniky', () => OR('Seřaď převodníky podle dolní meze měřicího rozsahu od nejcitlivějšího.', ['fluxgate', 'měřicí cívka', 'AMR', 'Hallova sonda'], 'Dolní meze jsou přibližně 100 pT, 0,1 µT, 1 µT a 1 mT.'));
add('magneticka', 0, 3, 'magneticka-fluxgate', () => tfPool([
  ['Bez vnějšího pole je na snímací cívce fluxgate se dvěma jádry nulové napětí.', true, 'Toky obou jader jsou stejně velké a opačné.'],
  ['Fluxgate měří stejnosměrné pole.', true, 'Měří od nuly do přibližně 1 kHz.'],
  ['Jádra fluxgate se nesmí přesytit.', false, 'Přesycování je základem principu, vnější pole ho dělá nesouměrným.'],
  ['Výstupní napětí fluxgate má dvojnásobný kmitočet proti buzení.', true, 'Jádra se přesytí dvakrát za periodu.'],
  ['Budicí vinutí obou jader fluxgate jsou zapojená proti sobě.', true, 'Budicí toky se tak ve snímací cívce odečtou.'],
  ['Fluxgate se hodí pro pole několik tesla.', false, 'Rozsah končí přibližně na 200 µT, silná pole měří Hallova sonda.']
]));
add('magneticka', 0, 3, 'magneticka-amr', () => {
  const R0 = pick([500, 800, 1000, 2000]), p = pick([2, 2.5, 3]), a = pick([0, 30, 45, 60, 90]), dR = R0 * p / 100, r = R0 + dR * Math.cos(a * rad) ** 2;
  return NU(`Magnetorezistor AMR má při magnetizaci kolmé na proud odpor ${R0} Ω, největší změna je ${raw(p)} %. Jaký odpor má, když magnetizace svírá s proudem ${a}°?`, r, dR * 0.03, 'Ω', al(`\\Delta R &= ${txr(p / 100)}\\cdot${R0} = ${txr(dR)}\\unit{Ω}`, `R &= R_0 + \\Delta R\\cdot\\cos^2\\theta`, `&= ${R0} + ${txr(dR)}\\cdot\\cos^2(${a}^\\circ) = ${tx(r, 2)}\\unit{Ω}`));
});
add('magneticka', 0, 2, 'magneticka-amr', () => S('Proč se na magnetorezistor AMR nanášejí šikmé hliníkové proužky (Barber poles)?', 'odkloní proud o 45° do přímkové části charakteristiky', ['zvětší magnetizaci permalloye', 'odvedou teplo ze snímače', 'potlačí vířivé proudy', 'vytvoří druhé vinutí snímače', 'odstíní pole Země'], 'Bez nich by snímač pracoval v plochém vrcholu křivky, kde malé pole odpor téměř nezmění.'));
add('magneticka', 0, 3, 'magneticka-vzorky', () => cls([['toroid bez vzduchové mezery', 'uzavřený'], ['intenzita se vypočítá z proudu a délky siločáry', 'uzavřený'], ['tok prochází jen feromagnetikem', 'uzavřený'], ['samostatná tyč', 'otevřený'], ['tok se vrací vzduchem', 'otevřený'], ['intenzitu je nutné měřit u povrchu', 'otevřený'], ['samostatný váleček', 'otevřený']], ['uzavřený', 'otevřený'], x => `O jaký vzorek nebo magnetický obvod jde: ${x}?`, p => `${p[0]}: ${p[1]} vzorek.`, { pm: 0 }));
add('magneticka', 0, 4, 'magneticka-smycka', () => {
  const N1 = pick([50, 100, 200]), N2 = pick([100, 200, 400]), ls = pick([10, 20, 25]), Sq = pick([1, 2]), RB = pick([0.5, 1, 2]), u1 = pick([0.1, 0.2, 0.4]), H = N1 * u1 / RB / ls * 100, B = pick([0.4, 0.6, 0.8, 1, 1.2]), uc = B * N2 * Sq * 1e-4 / 0.1;
  return TB(`Dynamická smyčka se měří na toroidu: N<sub>1</sub> = ${N1}, N<sub>2</sub> = ${N2}, délka siločáry ${ls} cm, průřez ${Sq} cm². Snímací rezistor má ${raw(RB)} Ω, integrační článek 100 kΩ a 1 µF. Na rezistoru je nejvýš ${raw(u1)} V, na kondenzátoru ${raw(+uc.toFixed(4))} V.`, ['Veličina', 'Hodnota'], [['H<sub>m</sub> [A/m]', { v: H, tol: H * 0.015 }], ['B<sub>m</sub> [T]', { v: B, tol: B * 0.015 }]], al(`H_m &= \\frac{N_1\\cdot u_1}{R_B\\cdot l_s} = \\frac{${N1}\\cdot${txr(u1)}}{${txr(RB)}\\cdot${txr(ls / 100)}}`, `&= ${txr(+H.toFixed(1))}\\unit{A/m}`, `B_m &= \\frac{R\\cdot C}{N_2\\cdot S}\\cdot u_C`, `&= \\frac{10^5\\cdot10^{-6}}{${N2}\\cdot${Sq}\\cdot10^{-4}}\\cdot${txr(+uc.toFixed(4))} = ${txr(B)}\\unit{T}`));
});
add('magneticka', 0, 3, 'magneticka-smycka', () => {
  const x = Math.random() < 0.5;
  return S(`Osciloskop v režimu XY zobrazuje hysterezní smyčku. Co se přivede na vstup ${x ? 'X' : 'Y'}?`, x ? 'napětí na rezistoru v magnetizačním obvodu' : 'integrované napětí měřicího vinutí', [x ? 'integrované napětí měřicího vinutí' : 'napětí na rezistoru v magnetizačním obvodu', 'neintegrované napětí měřicího vinutí', 'napětí zdroje', 'výstup wattmetru', 'časová základna'], x ? 'Magnetizační proud je úměrný intenzitě H, která je na vodorovné ose.' : 'Napětí vinutí je úměrné změně B, po integraci je úměrné přímo B.');
});
add('magneticka', 0, 2, 'magneticka-smycka', () => cls([['stejnosměrné magnetování', 'statická'], ['velmi pomalá změna proudu', 'statická'], ['střídavé magnetování', 'dynamická'], ['tvar ovlivněný vířivými proudy', 'dynamická'], ['magnetování sinusovým proudem 50 Hz', 'dynamická']], ['statická', 'dynamická'], x => `Které hysterezní smyčky se týká: ${x}?`, p => `${p[0]}: ${p[1]} smyčka.`, { pm: 0 }));
add('magneticka', 0, 2, 'magneticka-smycka', () => {
  const N = pick([100, 200, 500]), Sq = pick([1, 2, 4]), B = pick([0.5, 0.8, 1, 1.2, 1.5]), U = 4.44 * 50 * N * Sq * 1e-4 * B;
  return NU(`Měřicí vinutí s N<sub>2</sub> = ${N} je na jádře s průřezem ${Sq} cm², budicí vinutí má 300 závitů. Kmitočet je 50 Hz, indukce sinusová. Jaké efektivní napětí na měřicím vinutí odpovídá amplitudě indukce ${raw(B)} T?`, U, U * 0.01, 'V', al(`U_2 &= 4{,}44\\cdot f\\cdot N_2\\cdot S\\cdot B_m`, `&= 4{,}44\\cdot50\\cdot${N}\\cdot${Sq}\\cdot10^{-4}\\cdot${txr(B)}`, `&= ${tx(U, 2)}\\unit{V}`) + 'Závity budicího vinutí se nepoužijí.');
});
add('magneticka', 0, 4, 'magneticka-ztraty', () => {
  const [N1, N2] = pick([[200, 100], [100, 200], [300, 200], [150, 100], [400, 100]]), P = pick([1.5, 2, 2.4, 3, 4]), U = pick([20, 30, 40]), RV = pick([10, 20, 50]), RW = pick([5, 10, 20]), a = N1 / N2 * P, b = U * U / RV / 1000, c = U * U / RW / 1000, F = a - b - c;
  return NU(`Ztráty v jádře se měří wattmetrem. Proudová část je v budicím vinutí s ${N1} závity, napěťová na měřicím vinutí s ${N2} závity. Wattmetr ukazuje ${raw(P)} W, voltmetr na měřicím vinutí ${U} V. Voltmetr má odpor ${RV} kΩ, napěťová část wattmetru ${RW} kΩ. Jaké jsou ztráty v jádře?`, F, F * 0.01, 'W', al(`\\frac{N_1}{N_2}\\cdot P^* &= \\frac{${N1}}{${N2}}\\cdot${txr(P)} = ${txr(+a.toFixed(3))}\\unit{W}`, `\\frac{U_2^2}{R_V} &= \\frac{${U}^2}{${RV}\\cdot10^3} = ${tx(b, 3)}\\unit{W}`, `\\frac{U_2^2}{R_W} &= \\frac{${U}^2}{${RW}\\cdot10^3} = ${tx(c, 3)}\\unit{W}`, `P_{Fe} &= ${tx(a, 3)} - ${tx(b, 3)} - ${tx(c, 3)}`, `&= ${tx(F, 2)}\\unit{W}`));
});
add('magneticka', 0, 3, 'magneticka-ztraty', () => S('Proč se napěťová část wattmetru při měření ztrát v jádře připojuje na měřicí vinutí, a ne na budicí?', 'údaj pak neobsahuje ztráty v odporu budicího vinutí', ['wattmetr pak nemá žádnou vlastní spotřebu', 'údaj není potřeba násobit poměrem závitů', 'jádro se nemůže přesytit', 'wattmetr pak měří jen vířivé proudy', 'na měřicím vinutí je vždy menší napětí'], 'Na měřicím vinutí je jen indukované napětí. Přepočet závitů a oprava o spotřebu přístrojů zůstávají.'));
add('magneticka', 0, 3, 'magneticka-ztraty', () => cls([['jsou úměrné ploše hysterezní smyčky', 'hysterezní'], ['způsobuje je opakované přemagnetování materiálu', 'hysterezní'], ['zmenší se složením jádra z plechů', 'vířivými proudy'], ['klesají s rostoucí rezistivitou materiálu', 'vířivými proudy'], ['způsobují je proudy indukované v jádře', 'vířivými proudy']], ['hysterezní', 'vířivými proudy'], x => `O které ztráty v jádře jde: ${x}?`, p => `${p[0]}: ztráty ${p[1]}.`, { pm: 0 }));
add('magneticka', 0, 3, 'magneticka-epstein', () => M('Co platí pro Epsteinův přístroj?', ['měří ztráty ve feromagnetických pleších', 'vzorky se zasouvají do dutin čtyř cívek', 'plechy tvoří uzavřený magnetický obvod', 'má budicí a snímací vinutí', 'výkon se měří wattmetrem'], ['měří stejnosměrné pole Země', 'vzorkem je samostatný váleček', 'pracuje jen se stejnosměrným buzením', 'využívá Hallovo napětí', 'má rotující cívku'], 'Pásy plechu tvoří čtverec 25 × 25 cm, na každé straně je cívka s oběma vinutími.', { n: 5 }));
}
