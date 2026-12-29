# Jak přidat nebo upravit předmět

Hotový vzor se vším, co studovna umí, je `subjects/mpc-aup/`. Když si nevíš rady, podívej se, jak je to udělané tam.

Chybu nebo nápad nemusíš opravovat sám: tlačítko s bublinou a vykřičníkem (vedle ikony GitHubu) otevře na GitHubu formulář, ve kterém je už vyplněná stránka a kapitola (v drillu otázka), na kterou se zrovna díváš. Stačí vybrat, co hlásíš (chyba, oprava obsahu, nápad, ostatní), a dopsat, co je špatně – štítek se podle typu přidá sám (`.github/workflows/label-issue.yml`).

## Jazyk projektu

Kód je anglicky, obsah česky. Názvy souborů, složek, funkcí, proměnných, CSS tříd, klíčů v datech a komentáře v kódu piš **anglicky**. Česky je jen to, co čte student: texty na stránkách, otázky, slovníček a tahle dokumentace. Výjimkou jsou **kotvy** (`id` kapitol a podkapitol, např. `#pyramida`) a klíče témat v drillu – jsou vidět v adrese a odkazech, proto zůstávají česky (bez diakritiky).

## Nový předmět krok za krokem

1. **Založ předmět.** `python tools/new_subject.py <id> "<KÓD>" "<Název>"` zkopíruje `templates/new-subject/` do `subjects/<id>/`, doplní id, kód a název a zapíše předmět do registru (krok 7 pak odpadá). Ručně: zkopíruj šablonu a pokračuj podle kroků níže.
   `<id>` = krátký název složky: malá písmena, číslice, pomlčky (např. `bpc-sos`). Po zveřejnění ho neměň – podle něj se ukládá pokrok uživatelů.
2. **`subject.js`** – vyplň `id` (stejné jako složka), kód, název, popis, informace o zkoušce, štítky, případně barvy (viz níže).
3. **`guide.html`** – nastav `data-subject="<id>"` v `<html>`, hlavičku a napiš kapitoly (pravidla níže). Titulek stránky („UAMT studovna: název předmětu“) se doplní sám ze `subject.js`.
4. **`guide.js`** – penzum, otázky ke zkoušce a kartičky (data) + případné interaktivní prvky.
5. **`questions.js`** – otázky do drillu.
6. **`glossary.js`** – zkratky a pojmy.
7. **Zaregistruj předmět** – přidej `'<id>'` do `subjects/registry.js` (skript to udělá sám). Na pořadí v souboru nezáleží, rozcestník řadí předměty podle studia, ročníku, semestru a názvu ze `subject.js`.
8. **Zkontroluj** – otevři `engine/check.html?p=<id>` (přes lokální server, viz README). Všechno musí být zelené. Pak projdi příručku i drill ve studovně (`subject.html?p=<id>`), i na úzkém okně.
9. **Pošli pull request.** Změny v `engine/` dělej v samostatném PR – týkají se všech předmětů.

### Rozpracovaný předmět

Předmět jde na rozcestník přidat i dřív, než má obsah – třeba jen s popisem a informacemi o zkoušce. Stačí:

- `guide.html` – jen `<header id="top">` (název, popis, rámeček se zkouškou), prázdný `<nav class="sec">` a v řádku se zdroji poznámka, že obsah zatím není zpracovaný; sekce kapitol, penza, otázek a kartiček z šablony smaž,
- `guide.js` – prázdná data: `required:[]`, `exam:[]`, `cardTopics:{}`, `cards:[]`,
- `questions.js` – jen `topics({})` a `sections({})`, žádné `add(…)`,
- `glossary.js` – `Studovna.glossary={}`.

Engine to zvládne sám: levý panel ukáže jen „Úvod“, drill napíše, že otázky zatím nejsou, a slovníček se nezapne. `engine/check.html` projde (0 typů otázek). Obsah pak doplňuj postupně – kotvy nových kapitol už se nemění.

## Metadata předmětu (`subject.js`)

```js
Studovna.defineSubject({
  id:'bpc-sos', code:'BPC-SOS', name:'Název předmětu',
  status:'empty',                          // 'done' | 'wip' | 'empty'
  description:'Hlavní témata v jedné až dvou větách.',
  exam:{ scope:'topics', format:'písemná, 100 b, minimum 50 b', note:'Povolená kalkulačka.' },
  group:'control',                       // skupina, viz níže
  study:{ level:'bc', year:2, semester:'winter', kind:'required', state:true },   // nepovinné, viz níže
  tags:['regulace'],
  colors:{ acc:['#0a7d55','#2fbf8a'] },   // nepovinné
  updated:'2026-12'
});
```

- **`group`** – skupina předmětu: `'industrial-automation'` průmyslová automatizace, `'control'` řízení, `'vision'` počítačové vidění, `'measurement'` měření, `'robotics'` robotika (informatika a číslicové systémy patří pod počítačové vidění). Na dlaždici je to štítek za povinností a dá se podle ní hledat. Novou skupinu přidáš do `S.GROUPS` v `engine/core.js`.
- **`study`** – zařazení předmětu ve studiu. Každá položka je nepovinná, co nevíš, vynech:

  | Klíč | Hodnoty | Na dlaždici |
  |---|---|---|
  | `level` | `'bc'`, `'mgr'` | bakalářské / navazující magisterské studium (s ročníkem jako „Bc. 2. ročník“, „Ing. 1. ročník“ – navazující studium na FEKT končí titulem Ing.) |
  | `year` | `1`–`3` | 2. ročník |
  | `semester` | `'winter'`, `'summer'` | zimní / letní semestr |
  | `kind` | `'required'`, `'elective-required'`, `'elective'` | povinný / povinně volitelný / volitelný |
  | `state` | `true` | státnicový (zvýrazněný společnou červenou VUT) |

  Pořadí štítků na dlaždici: státnicový, stupeň a ročník (jeden štítek), povinnost, skupina, semestr a nakonec volné `tags`. Dá se podle nich hledat, i podle celého názvu stupně. `tags` jsou pro témata (regulace, databáze…), ne pro údaje ze `study` nebo `group`. Piš je malými písmeny – rozcestník každému štítku sám dá velké první písmeno. Neplatnou hodnotu ohlásí `engine/check.html`. Štítky na dlaždici zaberou nejvýš 2 řádky: moc dlouhý štítek skončí „…“, štítky, které se nevejdou, nahradí bublina „…“ a po najetí na ni (na mobilu po ťuknutí) se ukážou všechny pod sebou. Hledání na rozcestníku je najde všechny, i ty schované. Volných `tags` proto stačí pár hlavních témat.
- **Dlaždice na rozcestníku** má u všech předmětů stejnou kostru: kód, název, tlačítko, štítek rozsahu, text (pevně 7 řádků), řádek se statistikou drillu, štítky (`tags`) dole. Text = `exam.format`, `exam.note` a `description` pod sebou; co se do 7 řádků nevejde, skončí „…“. Piš je proto stručně: `format` = forma a body, `note` = jedna věc, kterou je dobré vědět (podmínky zápočtu a podobné detaily patří do příručky), `description` = jedna až dvě věty.
- **`exam.scope`** říká, co se ke zkoušce ví, a rozcestník podle toho ukáže štítek:
  - `'required'` – povinné minimum, penzum (kapitoly s penzem označ `data-req="1"` a vyplň `required` v `guide.js`);
  - `'topics'` – vyučující dal jen přibližné okruhy (sekci penza v příručce přejmenuj na „Okruhy ke zkoušce“, nebo ji vynech);
  - `'summary'` – rozsah není nijak určen, příručka je souhrn látky (sekci penza vynech, kapitoly označ `data-req="0"`).
- **`required: false`** – předmět nemá žádnou zvýrazněnou sadu (žádné penzum ani jiný smysluplný výběr): přepínač „Jen …“ v drillu, v kartičkách i v levém panelu zmizí a tečky u kapitol se nekreslí. Kapitoly pak mají `data-req="0"`. Zvýrazňovat „co bylo v ukázkové zkoušce“ nesmíš – viz Příručka.
- **`required`** (nepovinné) – název zvýrazněné sady témat (`required` v `guide.js`, kapitoly s `data-req="1"`). Výchozí je „Penzum“. Když předmět penzum nemá, ale chceš zvýraznit jiný výběr (třeba témata laboratoří), nech `exam.scope` podle skutečnosti a sadu pojmenuj tak, aby netvrdila víc, než vyučující řekli: `required: { name: 'Laboratoře', tag: 'laboratoř', dotTitle: 'téma z laboratoří' }`. `name` je nadpis a přepínač „Jen …“ v drillu i kartičkách, `tag` štítek u otázky a kartičky, `dotTitle` popisek tečky v seznamu kapitol. Vzor: `subjects/mpc-pov/subject.js`.
- **`colors`** jsou nepovinné a výchozí stav (bez nich) je doporučený: červená VUT (`--acc`, hlavní zvýraznění) a modrá FEKT (`--acc2`, odkazy a tlačítka). Barva je buď jedna (`'#e4002b'`), nebo dvojice `[světlý režim, tmavý režim]`. Klíče: `acc`, `acc2`, `onAcc`, `onAcc2` (barva textu na akcentu), `bg`, `ink`, `mut`, `pan`, `pan2`, `line` (neutrální tóny). Neutrální tóny (namodrale černá v tmavém režimu) jsou společné a předmět je běžně nemění. Chceš-li předmět odlišit, nastav **oba** akcenty (`acc` i `acc2`) – jen s `acc` zůstanou tlačítka a přepínač Příručka/Drill výchozí modré – a zvol odstíny, které nemá žádný jiný předmět v `subjects/`. Když je akcent v tmavém režimu světlý, nastav k němu tmavý text (`onAcc` / `onAcc2`, např. `['#ffffff', '#10191e']`). Vzory: `subjects/mpc-aup/subject.js`, `subjects/mpc-pov/subject.js`. Ověř, že je text v obou režimech čitelný.
- **`texMacros`** (nepovinné) – vlastní makra pro vzorce, např. `{ '\\Kp': 'K_\\mathrm{p}' }`.

## Vzhled a režimy

- Celá studovna drží barvy VUT / FEKT a namodrale černé neutrální tóny z `engine/tokens.css`. Oficiální logo do repozitáře nedávej – jde o studentský projekt.
- První návštěva převezme **režim z prohlížeče** (`prefers-color-scheme`), po prvním kliknutí na přepínač platí volba návštěvníka. Přepínač (sluníčko / měsíc) a celá obrazovka jsou na rozcestníku vlevo dole, v okně předmětu a na stránce komponent dole v levém panelu. Volba režimu platí pro všechny předměty a stránky (`localStorage` klíč `studovna:theme`).
- **Výběr akcentů** v levém panelu nabízí původní barvy předmětu, 12 společných palet a vlastní dvojici akcentů se samostatnými odstíny pro světlý a tmavý režim. Volba se ukládá v prohlížeči a platí pro celou studovnu. Barvy datových řad a neutrální tóny zůstávají společné.
- Osm fakultních palet používá barvu fakulty a červenou VUT. Světlé odstíny vycházejí z [manuálu vizuální identity VUT, kapitola 02.02](https://arc.fce.vutbr.cz/wp-content/uploads/sites/28/2023/07/manual_JVS_VUT.pdf#page=5); vybrané tmavé varianty jsou zesvětlené kvůli kontrastu a zachovávají původní odstín.
- Palety CEITEC, ÚSI a CESA používají zelenou CEITEC, fialovou ÚSI a tyrkysovou CESA s červenou VUT. Tmavá fialová ÚSI má pro tmavý režim světlejší odstín; červená VUT zůstává stejná v obou režimech. Paleta VUT kombinuje červenou VUT s modrou `#0066CC`, která je v tmavém režimu světlejší.
- Výběr začíná původními barvami a paletou VUT. Následují fakulty, CESA, ÚSI, CEITEC a vlastní barvy.
- **Přepnutí režimu nic nepřekresluje.** Grafy (`Studovna.plot`), schémata a výstupy ukázek mají barvy z CSS proměnných, takže se přebarví samy. Posluchač události `studovna:theme` piš jen pro kreslení do canvasu (`Studovna.color`); `Studovna.sim` to řeší sám a canvas mimo obrazovku překreslí, až k němu čtenář doscrolluje. Překreslování všech ukázek dlouhé příručky při kliknutí přepnutí viditelně zdržovalo.
- Tlačítko kamkoli stačí označit `data-theme-toggle` (režim) nebo `data-fs-toggle` (celá obrazovka) – ikonku a funkci doplní `engine/core.js`. Stránka bez přepínače si ho vytvoří sama vpravo dole.
- Předmět se z rozcestníku otevírá na stejné stránce (`index.html#<id>`), aby celá obrazovka vydržela návrat na výběr; `subject.html?p=<id>` funguje i samostatně.
- Levý panel (okno předmětu, stránka komponent) a vodorovná lišta (samostatná příručka) se plní ze seznamu kapitol `nav.sec` – ručně se nic nepíše.
- Typ stránky určuje `<html data-page="hub|shell|guide|drill|check|components">` – podle něj se skládá titulek.

## Konvence obsahu: vzorce, grafy, kód, obrázky, simulace

**Závazný vzor je stránka [`engine/components.html`](engine/components.html)** – živé ukázky všech komponent a kód ke zkopírování. Nepiš vlastní řešení toho, co tam už je (vlastní knihovny na grafy, jiné zvýrazňování kódu, obrázky vzorců…), ať všechny předměty vypadají a fungují stejně.

| Potřebuju | Použij |
|---|---|
| vzorec | `\( … \)` v řádku, `\[ … \]` samostatně (KaTeX); jednodolarové `$` ne |
| definice, věta, příklad, upozornění | `<div class="box def" data-t="…">` (dále `theorem`, `example`, `warning`, `tip`, `note`) |
| odvození | `<details class="deriv">` + `<ol class="steps">` |
| tabulka vzorců | `<table class="formulas">` |
| kód | `<pre><code class="language-python" data-file="…">` (c, cpp, csharp, matlab, st…) |
| fotka, obrázek | `<figure class="fig">` + `<figcaption>` se zdrojem; soubory v `subjects/<id>/img/` |
| regulační smyčka, toky signálů, schéma jako v Simulinku | `Studovna.blocks` (nebo `data-blocks`): blok, součet, rozbočení + integrátor, derivace, přenos, zesílení, saturace, necitlivost, relé, skok, konstanta, osciloskop, násobení, zpoždění, ZOH, převodník A/D a D/A |
| logické signály, PLC, hodiny, třetí stav | `Studovna.wave` (nebo `data-wave`): `0`/`1`/`x`/`z`, sběrnice `=`, hodiny `p`/`n`, svislé značky `marks` |
| logická hradla | `<svg class="sch">` + `<use href="#sch-nand">` (ANSI) nebo `#sch-nand-iec` (IEC), stejné vývody; 3 a 4 vstupy `sch-and3`…, negovaný vstup `sch-neg` |
| kombinační a sekvenční logické schéma (hradla, MUX, klopné obvody) | `Studovna.logic` (nebo `data-logic`), `style: 'ansi'` / `'iec'` – stejné zadání v obou stylech ; `sim: true` = simulace řízená událostmi (klikací vstupy, zpoždění hradel `d`, Krok / Spustit / Reset, hodinový vstup `clk` s impulsem, průběhy `trace`, zastavení kmitajícího obvodu) |
| Karnaughova mapa (2–5 proměnných, smyčky, don't care) | `Studovna.kmap` (nebo `data-kmap`) |
| stavový diagram (Mooreův, Mealyho automat) | `Studovna.fsm` (nebo `data-fsm`) |
| pravdivostní, přechodová, budicí tabulka | `<table class="truth">`, `th/td class="sep"` = čára mezi vstupy a výstupy, `tr.hi` zvýraznění |
| elektrické schéma (silové, ovládací, PLC) | `<svg class="sch">` + značky `<use href="#sch-no" x y>`, třídy `sch-*` |
| měřicí zapojení (voltmetr, ampérmetr, wattmetr, osciloskop, můstky) | `<svg class="sch">` + `sch-meter`, `sch-watt`, `sch-osc`, `sch-var`; vzory na stránce komponent |
| pneumatické schéma (válce, ventily, škrcení) | `<svg class="sch">` + značky `<use href="#pn-v52" x y>` (ISO 1219-1), vedení `sch-w` |
| P&ID, mechanika, ostatní | vlastní inline SVG s třídami `dg-*` |
| Bode, Nyquist, odezva, póly/nuly, GMK | `<div class="ctrl" data-plot="…">` nebo `Studovna.ctrl` |
| živé regulační grafy v časových konstantách (Bode s obrácenou osou fáze, Nyquist, hodograf, přechodovka), tažení nul a pólů | `Studovna.lti.plot` / `<div data-lti='{…}'>`, interaktivně `Studovna.sisotool` (obojí `engine/lti.js`) |
| stavový / fázový portrét systému 2. řádu, tažení počátečního stavu, časové průběhy vedle | `Studovna.phase` / `<div data-phase='{…}'>` (`engine/phase.js`, načti za `lti.js` a `sim.js`), v drillu `phaseFig({…})` |
| student má něco nakreslit a zkontrolovat (Bode, Nyquist, přechodovka, hodograf, body) | `Studovna.sketch`, v drillu otázka `DR(…)` |
| jiný graf (průběh funkce, body, model) | `Studovna.plot` – ne ručně kreslené SVG křivky |
| čárové (amplitudové) spektrum | `Studovna.plot`, každá čára je řada o dvou bodech (vzor na stránce komponent) |
| 2D simulace, robotika v rovině, krokování algoritmů (graf, mřížka, populace, hejno, shluky) | `Studovna.sim` (stav v proměnných, `A.paint()` po kroku; čtvercový svět s `side:true` = kresba vlevo, ovládání a texty vpravo v `A.side`) |
| 3D, manipulátory, souřadné systémy | `Studovna.view3d` + `Studovna.m3` (DH), plocha z = f(x, y) přes `g.surface` (hladké obarvení, vrstevnice) |
| posuvníky a kalkulačky | `Studovna.ui.controls`, čísla ve výsledcích jako hodnotový štítek `Studovna.nv(v, d, {sign, w})` (pevný počet míst a šířka, nic neodskakuje), v plátně a SVG `Studovna.num`, jinde `Studovna.fmt`. Posuvník spojité veličiny jede **spojitě** sám (`step` je jen krok šipek na klávesnici); počet, řád nebo index dostane `int: true`, spojitá veličina s celočíselným krokem a bez jednotky `int: false` |
| vědecká kalkulačka vedle příručky a drillu | Okno předmětu používá `Studovna.calculator`. Pro číselné otázky stačí běžné `NU(…)`. Tlačítko pro přenos výsledku se zobrazí samo a odpověď zkontroluje až student. |

Typografie: desetinná čárka (ve vzorci `0{,}5`), jednotky kolmo s mezerou (`\unit{rad/s}`), osy grafů „veličina [jednotka]“, vektory `\vb{x}`, matice `\mat{A}`, imaginární jednotka `\j`. Barvy jen přes tokeny (`var(--ink)`, `var(--c1)`…`var(--c6)`), souřadné osy x/y/z = červená/zelená/modrá. Obrázky jen vlastní nebo s vhodnou licencí, vždy `alt` a zdroj. Animace se spouští tlačítkem, nikdy sama.

**Řízení:** obecný přenos značíme `F(p)` s Laplaceovou proměnnou `p` (ne `G(s)`): `F(p) = Y(p)/U(p)`, frekvenční přenos `F(jω)`, póly a nuly v rovině `p`. Členy smyčky rozliš indexem – `F_R(p)` regulátor, `F_S(p)` soustava. `Studovna.ctrl.tex()` i osy grafů (Bode, Nyquist, póly a nuly) to dodrží samy; u `tf` v Pythonu a MATLABu pojmenuj proměnnou `F`.

**Časy v řízení:** časová konstanta `T` (`T₁`, `T₂`…, setrvačný člen `K/(Tp + 1)`), dopravní zpoždění `τ` (`e^(−τp)`, u dopravníku `τ = l/v`), časové konstanty regulátoru `T_I`, `T_D`. Písmeno `τ` jinak pro čas nepoužívej (doba letu, integrační proměnná → `t`, `t′`); výjimkou je jiná veličina téhož písmene v oboru (moment v robotice, trajektorie v RL).

`engine/check.html` hlásí i chybné vzorce (v otázkách i v příručce), obrázky bez `alt`, kód bez jazyka a popisky v obrázcích, které se překrývají nebo vyčnívají z `viewBox`.

**Elektrická schémata** kresli vždy ze sdílené knihovny (přehled značek je na stránce komponent v části Schémata), ne vlastními čarami a lokálním CSS: `<svg class="sch">`, vodiče `sch-w` (PE `sch-w pe`), uzly `sch-n`, přístroje a karty PLC `sch-f`, značky `<use href="#sch-…" x y>` – každá svisle, horní vývod v `x, y`, spodní o 40 níž. Označení podle EN 81346 (`-KM1`, `-F2`) třídou `sch-tag` vpravo od značky, svorky `sch-note`, křížové odkazy `sch-ref`, čísla sloupců `sch-col`. Napájení nahoře, návrat dole, kontakty v klidovém stavu. **Zdroje:** nezávislé `sch-vsrc` (+ a − uvnitř), `sch-isrc` (šipka uvnitř), `sch-acsrc` (~), řízené `sch-dvsrc` a `sch-disrc` (kosočtverec). + a šipka míří k vývodu `x, y`, směr nastavíš otočením (svisle `rotate(180)`); vodorovně použij varianty `sch-vsrc-h`, `sch-acsrc-h`, `sch-dvsrc-h` s `rotate(±90)`, aby se − a ~ nepřetočily. **Polovodiče a OZ:** `sch-diode`, `sch-zener`, `sch-schottky`, `sch-varicap`, `sch-tvs`, `sch-tvs-bi` (obousměrná), `sch-led`, `sch-photodiode` (anoda nahoře), `sch-scr` (tyristor, anoda nahoře) a `sch-triac` (A2 nahoře, A1 dole) s hradlem v `(−20, 35)`, `sch-diac`, `sch-npn`, `sch-pnp` (kotva na středu báze, vývody B `(−30, 0)`, C a E `(22, ∓40)`, u PNP E nahoře), `sch-phototr` (NPN bez vývodu báze), `sch-igbt` (G `(−30, 0)`, C a E `(22, ∓40)`), `sch-njfet`, `sch-nmos` (indukovaný kanál), `sch-nmos-dep` (trvalý kanál; kotva na středu kanálu, G `(−30, 0)`, D a S `(22, ∓40)`), `sch-pjfet`, `sch-pmos` (S nahoře, D dole), `sch-opamp` (− nahoře) a `sch-opamp-p` (+ nahoře; kotva uprostřed levé strany, vstupy `(0, ∓15)`, výstup `(52, 0)`); cívka (indukčnost) je `sch-ind`, `sch-coil` je cívka relé. **Pasivní:** `sch-pot` (běžec `(−20, 20)`), `sch-varistor`, `sch-crystal`, `sch-xfmr` (primár `(0, 0)` a `(0, 40)`, sekundár `(30, 0)` a `(30, 40)`). **Měřidla:** `sch-meter` (písmeno V, A₁, Ω, G jako `<text>` uprostřed kroužku), `sch-osc` (osciloskop), `sch-watt` (vodorovný: proudová cívka `(0, 0)` až `(40, 0)`, napěťová `(20, −20)` až `(20, 20)`, hvězdičky u začátků cívek, písmeno W jako `<text>`); `sch-var` je šikmá šipka „nastavitelný“, klade se přes `sch-res`, `sch-cap` nebo `sch-ind` do stejného bodu. Ke každému pojmenovanému napětí (zdroj, vstup, výstup, brána) patří šipka od + k − se jménem vedle, k proudu šipka na vodiči. Chybějící značku přidej do `SCH` v `engine/content.js`, ne do předmětu.

**Logická hradla** jsou ve dvou sadách se stejnými vývody: ANSI/IEEE 91 (`sch-and`, `sch-or`, `sch-nand`, `sch-nor`, `sch-xor`, `sch-xnor`, `sch-not`, `sch-buf`, `sch-tri`) a IEC 60617 (totéž s příponou `-iec`, obdélník se symbolem `&`, `≥1`, `=1`, `1`; XOR s více vstupy `2k+1`). Kotva je vlevo na ose prostředního vstupu, vstupy na *x* = 0 po 20 (2 vstupy ∓10), výstup (60, 0), povolení třístavového budiče (30, −30); varianty se 3 a 4 vstupy `sch-and3`, `sch-and4-iec`… Negace je v obou sadách kroužek. V jednom předmětu používej jednu sadu – celé schéma kresli přes `Studovna.logic`, kde se sada volí jen `style`.

**Pneumatická schémata** se kreslí stejně: do `<svg class="sch">` značkami `pn-…` (válce `pn-cyl1`, `pn-cyl2`, ventily `pn-v32`, `pn-v52`, ovladače `pn-sol`, `pn-spring`, `pn-btn`, `pn-roller`, dále `pn-src`, `pn-exh`, `pn-throttle`). Nejsou svislé jako elektrické – kotvy a vývody jsou popsané na stránce komponent. Ventil se kreslí v klidové poloze (přípoje u čtverce s pružinou), ovladač na pravé straně se zrcadlí `transform="scale(-1 1)"`. Vývody podle ISO 5599: 1 tlak, 2 a 4 výstupy, 3 a 5 odfuky.

**Bloková schémata** (`Studovna.blocks`) kresli jako v přednáškách FEKT (např. Teorie dynamických systémů, bloková algebra):
- **Jedna osa, pravidelné rozestupy.** Hlavní větev leží na jedné výšce `y`. Mezery mezi bloky jsou stejné a musí se do nich vejít popisek signálu. Bloky jednoho schématu mají automaticky stejnou velikost, takže je stačí rozmístit na pravidelnou mřížku.
- **Text uvnitř bloků stojatě.** Názvy, přenosové funkce i parametry uvnitř bloků piš bez kurzivy.
- **Zpětná vazba pod hlavní větví,** o jeden řádek níž (typicky +80 až +90), s blokem pod některým blokem hlavní větve nebo uprostřed smyčky. Vedení jsou jen vodorovná a svislá (`via`), rozbočení je tečka (`pt`).
- **Součtový člen** je ⊗. Odečítaný vstup má černou výseč na své straně, přičítaný nic (`sign: '−'` / `'+'`). Na schématech s více vstupy z různých stran to drží přehled bez znamének u šipek.
- **Názvy signálů** (`label` hrany) jsou nad čarou uprostřed úseku, s časem nebo bez něj, ale jednotně v celém schématu: `u(t)`, `y(t)`, nebo `u`, `y`. Vstup a výstup (`io`) mají název nad svou šipkou. Šipka vstupu začíná u levého okraje, výstup končí u pravého.
- **Symetrie:** smyčka je souměrná kolem hlavní větve, levý a pravý okraj mají stejnou rezervu a nic nepřečnívá z `viewBox`.

**Popisky v obrázcích:** text se vejde do svého tvaru s okrajem, neleží na čáře ani na šipce a nevyčnívá z `viewBox` (raději ho zvětši). Čáry končí přesně na hraně tvaru. Popisek, který musí křížit čáru nebo křivku, dostane třídu `halo` (u grafů, blokových schémat a simulací je automaticky; na jiném pozadí než `--bg` nastav proměnnou `--halo`). Překryv s čarou kontrola nepozná – obrázek si prohlédni zvětšený.

**3D tělesa:** renderer hloubkově testuje plochy, hrany, body i osy po pixelech; hrany válce se tak skryjí za tělesem nezávisle na natočení. `g.box()` vykresluje obrysy samo (`c`, `w`), proto nekresli přes jeho hrany další koplanární čáry. Průhledné boxy vykreslují všechny stěny, včetně zadních, a jejich úrovně skládají podle hloubky v každém pixelu. `bias` použij jen pro záměrné překrytí (záporné hodnoty kreslí navrch), ne jako náhradu správné geometrie.

## Příručka (`guide.html`)

Každá kapitola má stejnou kostru (viz šablona):

- `<section id="…" class="band" data-req="1|0">` – `data-req="1"` když kapitola obsahuje penzum;
- řádek s odznakem `<span class="req">Penzum</span>` (nebo `noreq` pro „mimo penzum“) a **zdroji**;
- úvodní hlavička `<header id="top">` – v panelu se z ní sama stane položka „Úvod“;
- seznam kapitol `nav.sec` (odkazy na `id` sekcí, `class="reql"` = kapitola s penzem) se ve studovně sám přenese do levého panelu a zvýrazňuje kapitolu, ve které čtenář právě je; v samostatně otevřené příručce je to vodorovná lišta;
- `<h2>` jako tvrzení („ISA-88: dávkové řízení oddělí recepturu od zařízení“), ne jen název tématu;
- blok **Hlavní myšlenka** (`.big`) – 2 až 4 věty: k čemu, proč, jak to funguje. U delší kapitoly raději `.big idea`: jedna věta a pod ní `<dl>` s dvojicemi Problém / Nápad / Cena;
- karty **Z čeho se skládá / Proč / Výhody a nevýhody** (`.g3 .card`, seznamy `.pros` a `.cons` – engine k nim sám dá zelené „+“ a červené „−“ nezávisle na barvě předmětu; znaménka nepiš ručně a každý seznam výhod/nevýhod tak označ);
- detaily, definice a odvození do `<details>` – stránka má jít přečíst „nahrubo“ a rozkliknout jen to potřebné;
- na konci volitelně **Co si odnést** (`<ul class="take">`, 2 až 4 krátké body; nadpis doplní engine).

Pravidla:

- **Příručka je hlavně pro pochopení učiva.** Vysvětluj vlastními slovy, proč a jak věci fungují, na vlastních příkladech. Nekopíruj definice ze slajdů. Každý **algoritmus nebo postup** (prohledávání, učení, filtr, optimalizace, transformace…) dostane **interaktivní ukázku**, kterou jde krokovat nebo měnit posuvníky (`Studovna.sim`, `Studovna.view3d`, `Studovna.plot`).
- **Interaktivní ukázka musí být názorná a aktuální:** zvýrazni aktuální stav (právě zpracovaný prvek, aktivní uzel, otevřené / uzavřené), u kroku napiš, co se změnilo a proč, legendou vysvětli barvy a po každé změně ovládání překresli i text. Výchozí stav musí dávat smysl ještě před prvním klepnutím.
- **Žádné ukázkové ani zkušební testy.** Do předmětu nepatří přepsané písemky, „ukázková zkouška“, originální znění zkouškových otázek ani režim „zkušební test“ – je to cizí autorský obsah a vede k učení nazpaměť. Ke zkoušce stačí věcné informace (forma, body) a oficiální okruhy; procvičování obstarává drill.
- **Kotvy jsou API.** `id` sekcí, podnadpisů a `<details>` používají odkazy z drillu, penza i otázek ke zkoušce. Piš je ASCII bez diakritiky (`id="fyz"`), unikátní a po zveřejnění je neměň. Odkaz na `<details>` ho sám rozbalí.
- Text, který se nemá podtrhávat slovníčkem, označ `data-no-gloss`; co nemá být v hledání (Ctrl+K), označ `data-no-search`. Hledání najde všechno ostatní samo – stačí, aby nadpisy a rozbalovací bloky měly `id`.
- Styly piš jen pro to, co je opravdu specifické pro předmět (`<style>` přímo před sekcí). Barvy vždy přes proměnné (`var(--acc)`, `var(--acc2)`, `var(--pan)`…), aby fungoval světlý i tmavý režim. Starší názvy `--red` a `--sl` dál fungují.
- Široké tabulky a schémata obal do `.scroll` / `.dia`, tabulky pro mobil dej třídu `stack`.
- Interaktivní prvky (kalkulačky, klikací schémata) piš do `guide.js` předmětu, do bloku `{ … }`.
- **Příručka se oživuje po kapitolách.** Hned po otevření se vysází kapitola, kterou čtenář čte (vzorce, slovníček, grafy, simulace), a studovna se ukáže; kapitoly poblíž obrazovky a zbytek se dopočítají na pozadí, když prohlížeč nemá co dělat (`Studovna.heat`, `engine/content.js`). Vlastní kreslení do canvasu nebo měření rozměrů v `guide.js` obal do `Studovna.whenHot(prvek, () => …)`. Místo čtení se ukládá jako kapitola + posun, proto musí mít každá kapitola `id`.

**Animace musí jít zastavit:** ukázka, která se hýbe sama (smyčka, přehrávání), má tlačítko Pozastavit / Spustit s pevnou šířkou a ideálně i Krok. Běží jen, když je na obrazovce, a při `prefers-reduced-motion` startuje zastavená.

## Data příručky (`guide.js`)

```js
Studovna.guide={
  required:[ ['Skupina',[['Co musí student umět','kotva'], …]], … ],
  exam:[ ['Okruh',[['Znění otázky','kotva'], …]], … ],
  cardTopics:{ tema:'Název tématu' },
  cards:[ ['tema', 1 /*required*/, 'Otázka', 'Odpověď'], … ]
};
```

Sekce `#penzum`, `#otazky` a `#kviz` v `guide.html` se z těchto dat vykreslí samy.

## Otázky do drillu (`questions.js`)

Vzorce a grafy fungují i v otázkách: matematika v textu otázky, možností i vysvětlení (v JS řetězci zdvojená zpětná lomítka nebo ``String.raw`…` ``), čísla do vzorců přes `texn(x)`, graf k otázce přes `{ fig: plotFig('pz', '1', '1 2 5') }`. Výjimka: pravá strana otázek „přiřaď“ je v rozbalovacím seznamu, tam matematika nejde.

```js
add(téma, penzum 0/1, váha, 'kotva', ()=>otázka)
```

- **téma** – klíč z `topics({...})`; ve studovně se témata zobrazí **v levém panelu** jako u ostatních předmětů. Drill nemá žádné vlastní ovládání: nepřidávej do stránky drillu další tlačítka, záložky, režimy ani skripty (`Studovna.load` v `questions.js`) – vše jde přes `add(...)`;
- **váha** – jak často se typ objevuje (1 málo … 5 často); drill navíc sám tlumí opakování stejného typu krátce po sobě;
- **kotva** – kam vede odkaz „Výklad v příručce“, její název doplň do `sections({...})`;
- generátor se volá pokaždé znovu – **losuj** položky, čísla i pořadí.

Stavebnice (`engine/drill-api.js`):

| Funkce | Typ otázky |
|---|---|
| `S(otázka, správně, [špatné…], vysvětlení)` | vyber jednu, vylosuje 3 špatné; `správně` může být i seznam rovnocenných odpovědí (ukáže se jedna) |
| `SA(otázka, správně, [všechny možnosti], vysvětlení, {keep:true})` | vyber jednu ze všech možností (`keep` = neměnit pořadí) |
| `M(otázka, [správné], [špatné], vysvětlení, {n:5, must:[…]})` | vyber více; s `n` ukáže jen n možností z poolů (některé správné může vynechat, `must` = vždy ukázat) |
| `TF(tvrzení, true/false, vysvětlení)`, `tfPool([[tvrzení, 1/0, vysvětlení], …])` | pravda / nepravda |
| `MT(otázka, [[levá, pravá], …], vysvětlení, [navíc])` | přiřaď |
| `OR(otázka, [položky ve správném pořadí], vysvětlení)` | seřaď |
| `NU(otázka, výsledek, tolerance, jednotka, postup)` | výpočet; běžné chyby (znaménko, radiány, dB, řád) pozná drill sám |
| `TB(otázka, [hlavička…], [[popisek, {v, tol}, …], …], postup)` | tabulka k doplnění – víc souvisejících čísel najednou (body Bodeho grafu, všechny konstanty regulátoru); text místo `{v, tol}` je zadaná buňka |
| `DR(zadání, sketch, vysvětlení)` | nakresli do grafu – `sketch` je specifikace `Studovna.sketch` (osy, zadané křivky, `target` s tolerancí a klíčovými body); hodnotí se tvar, ne přesnost na decibel; `mode:'poly'` = lomená čára z naklikaných bodů (asymptoty) |
| `cls(pool, kategorie, otázka(x), vysvětlení(p))` | zařazení do kategorií – střídá „vyber“ a „přiřaď“ |

Pomocné funkce: `mtx(matice, desetinná místa)` vysází matici (KaTeX, čísla na středu buněk, minus je jen přidané vedle a nic neposune) – použij ji v matematice: `` `…výřez F?\\[ M=${mtx(m)},\\qquad F=${mtx(f)} \\]` ``, `R(n)` náhodné celé 0…n-1, `pick`, `shuf`, `sample(pole, n)`, `uniq`, `fmt(číslo, desetinná místa)` (česká čárka), `esc` (escapování textu), `svg(vnitřek, viewBox, šířka)` pro obrázek k otázce (předává se jako `{fig: …}` v posledním parametru), `ltiFig(spec)` pro graf z `Studovna.lti` (např. Bode, ze kterého se odečítá fázová bezpečnost).

Zásady dobrých otázek:

- **Variabilita**: jeden typ otázky by měl umět desítky různých zadání. Pool položek, náhodná čísla, náhodný výběr špatných odpovědí.
- **Přebytek možností**: u výběrových otázek dej správných i špatných možností víc, než se zobrazí. Opakovaná otázka (i ta, která se po chybě vrací – generuje se znovu) pak vypadá pokaždé trochu jinak a nutí přemýšlet, ne si pamatovat. Klidně ať se občas nějaká správná neukáže, pokud není to hlavní, na co se otázka ptá.
- **Matice a masky jako matice**, ne `[−1 0 1; −2 0 2; …]` v textu: pojmenuj je (maska M, výřez F) a vysázej pod otázku přes `mtx()`.
- **V buňkách drž obsah vycentrovaný a zarovnávej znaménka** (příručka i drill). V každém sloupci, kde některý člen začíná záporným znaménkem, přidej za každý člen neviditelné `\phantom{-}`; před nezáporné členy přidej další `\phantom{-}`. Platí pro čísla, zlomky i symboly, např. `\begin{bmatrix}\phantom{-}\frac{a}{b}\phantom{-}\\-\frac{b}{c}\phantom{-}\end{bmatrix}` nebo `\begin{bmatrix}\phantom{-}\cos\alpha\phantom{-}\\-\cos\alpha\phantom{-}\end{bmatrix}`. V drillu to pro číselné matice a vektory dělá `mtx()` sama; u symbolických členů doplň `\phantom{-}` ručně.
- **Žádné dosazovačky**: výpočet typu „správně 87 z 140, jaká je přesnost?“ nic nenaučí. Přidej k tématu další věrohodná čísla, ze kterých musí student vybrat ta správná (trénovací vs. testovací sada, obvod i plocha obalu, časy i délka objektu…), a ve vysvětlení řekni, proč se ostatní nepoužijí. Vzorec do zadání nepiš, stačí postrčení (název metody, nutná konstanta).
- **Počet**: aspoň **100 typů otázek** na předmět (číslo ukáže `engine/check.html`), pokud je z čeho se ptát. Každá podkapitola příručky aspoň 2–3 typy ve dvou různých druzích (např. vyber + výpočet), okruhy ke zkoušce aspoň 3–5 typů.
- **Celý výpočet místo jednoho vzorce**: když spolu čísla souvisí, dej je do jedné tabulky (`TB`), ne do tří otázek na jedno dosazení. Rozpoznávací otázky (pravda / nepravda, přiřaď) dostanou menší váhu než výpočty.
- **Otázka si vystačí sama**: vyřeší ji i někdo, kdo obor zná, ale tenhle předmět nestudoval. Žádné „jako v přednášce“; zvláštní značení, orientaci os nebo název metody buď popiš v zadání, nebo ukaž na obrázku.
- **Vysvětlení** u každé otázky – drill je k učení, ne k testování.
- Špatné odpovědi mají být věrohodné (stejný druh jako správná).
- U výpočtů rozumná tolerance a v postupu celý výpočet.

## Slovníček (`glossary.js`)

```js
Studovna.glossary={ 'ERP':'Enterprise Resource Planning – …', … };
```

Klíč je přesný tvar v textu (rozlišují se velká písmena). Pro jiné pády přidej další klíč (`'procesní buňka'`, `'procesní buňky'`).

## Autorská práva

Do repozitáře **nedávej** skripta, slajdy ani jiné cizí materiály (PDF, kopírované texty, obrázky). Vlastní podklady si můžeš nechat ve složce `materials/` v kořeni repozitáře – git ji (i všechna PDF) ignoruje. Piš výtahy vlastními slovy a vlastní otázky; zdroje uváděj jménem. U kapitol doplněných mimo oficiální podklady to napiš do řádku se zdroji.

## Změny v enginu

Engine se má rozrůstat o to, co se hodí víc předmětům: chybějící značka do knihovny elektrotechnických značek (`SCH` v `engine/content.js`), nový typ bloku do `Studovna.blocks`, nový druh obrázku jako obecná komponenta `Studovna.<nazev>(host, spec)`. Ke každému doplnění patří ukázka na stránce komponent – ta se generuje z `tools/build_components.py` (`python tools/build_components.py`), `engine/components.html` ručně neupravuj.

- Musí fungovat pro všechny předměty – po změně projdi `engine/check.html` a studovnu každého předmětu.
- Neměň klíče úložiště (`studovna:<id>:…`) a tvar uložených dat bez převodu starých dat – uživatelé by přišli o pokrok.
- Neměň zprávy mezi studovnou a stránkami (`studovna: 'goto' | 'open' | 'search' | 'theme' | 'toc' | 'tocActive' | 'topics' | 'topic'`, mezi rozcestníkem a předmětem `'home' | 'title' | 'fs' | 'fsState'`) bez úpravy obou stran.
