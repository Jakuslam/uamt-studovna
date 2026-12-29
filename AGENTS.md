# Pokyny pro AI agenty (Claude Code, Codex, Copilot, Cursor…)

Tenhle soubor čti jako první. Říká, co se v repozitáři dělá, co si zjistit od uživatele, co číst a co ne, a kdy je práce hotová. Cíl: každý předmět vypadá a funguje stejně, ať ho přidal kdokoli, a nic se nedělá dvakrát.

Podrobná pravidla jsou v [CONTRIBUTING.md](CONTRIBUTING.md) – ta jsou závazná. Tady je jen mapa a postup.

## Co je tohle za projekt

Statický web bez buildu (čisté HTML/CSS/JS, funguje z disku i na GitHub Pages). Rozcestník předmětů → u každého **příručka** (výklad, penzum, otázky ke zkoušce, kartičky, slovníček) a **drill** (náhodně generované otázky). Princip: **engine = jak to funguje (`engine/`), předmět = co se učí (`subjects/<id>/`)**.

```
index.html, subject.html      rozcestník, okno předmětu (příručka + drill)
engine/                       společný kód – NEMĚNIT kvůli jednomu předmětu
  components.html             živé ukázky komponent (vzorce, grafy, kód, simulace…)
  check.html?p=<id>           automatická kontrola předmětu
subjects/registry.js          seznam předmětů na rozcestníku
subjects/<id>/                subject.js, guide.html, guide.js, questions.js, glossary.js
templates/new-subject/        šablona předmětu
tools/new_subject.py          založí předmět ze šablony a zapíše ho do registru
tools/build_components.py     vygeneruje engine/components.html (ukázky komponent)
tools/pdf_to_text.py          převede PDF z materials/<id>/ na text (materials/<id>/text/)
tools/ui_sweep.js             projede posuvníky a volby v příručce a vypíše vizuální chyby
materials/                    podklady uživatele (git je ignoruje) – čti, nikdy necommituj
```

## Jazyk

Kód anglicky (soubory, složky, identifikátory, CSS třídy, klíče v datech, komentáře), obsah česky (texty na stránkách, otázky, slovníček, dokumentace). Výjimka: **kotvy** (`id` kapitol, např. `#pyramida`) a klíče témat v drillu jsou české bez diakritiky.

## Nový předmět

### 1. Zeptej se uživatele (z repozitáře se to nezjistí)
Zeptej se najednou, jen na to, co chybí:
- **kód a název** předmětu, **id** složky (malá písmena, číslice, pomlčky; po zveřejnění se nemění),
- **zkouška**: forma, body, minimum; **rozsah**: povinné penzum / přibližné okruhy / nic bližšího (`exam.scope`: `required` / `topics` / `summary`),
- **podklady**: kde jsou (ideálně `materials/<id>/`) – slajdy, skripta, vyhláška, zadání otázek,
- co pokrýt a do jaké hloubky; co je penzum,
- jestli chce zatím jen **kostru** (popis a zkouška, obsah později) – pak postup v CONTRIBUTING → Rozpracovaný předmět, v Postupu (oddíl 4) odpadají kroky 2–6,
- jestli chce **vlastní barvy** (oba akcenty, odstín, který nemá jiný předmět),
- jestli předmět potřebuje vzorce, grafy z teorie řízení, kód, schémata, simulace nebo 3D (podle toho načteš jen příslušné komponenty).

### 2. Co číst – v tomhle pořadí, nic víc
1. `CONTRIBUTING.md` – celé (pravidla, formáty dat, konvence obsahu).
2. `templates/new-subject/` – všech 5 souborů (krátké).
3. `engine/drill-api.js` – stavebnice otázek.
4. Jen když je potřeba: hlavičkový komentář `engine/content.js` (vzorce, kód, obrázky, schémata), `engine/plot.js` (grafy, teorie řízení), `engine/lti.js` (živé regulační grafy, sisotool, kreslení), `engine/phase.js` (stavové portréty), `engine/sim.js` (simulace, 3D) a odpovídající sekce `engine/components.html`.
5. `subjects/mpc-aup/` (jediný předmět s plným obsahem) **jen cíleně** (grep na konkrétní vzor: interaktivní prvek, typ otázky, struktura kapitoly).
6. Podklady v `materials/<id>/`: nejdřív `poznamky.md` a `zkouska/` (priority, penzum, otázky), pak **text** z `materials/<id>/text/` – PDF nečti přímo, viz Podklady níže.

### 3. Co nečíst
- `engine/vendor/` (KaTeX, highlight.js),
- vnitřek enginu: `core.js`, `drill.js`, `guide.js`, `glossary.js`, `search.js`, `*.css`, `check.html` – pro nový předmět se nemění,
- celé soubory MPC-AUP (`guide.html` má 120 kB, `questions.js` 80 kB) a celou `components.html`.

### Podklady a velký předmět
- **Kde:** `materials/<id>/` (git ji ignoruje, nic odtud necommituj). Soubory jsou tam volně, bez podsložek – nepřesouvej je ani netřiď, jen si je projdi. Případný `poznamky.md` = priority uživatele (co je penzum, co vyučující zdůrazňoval, co vynechat).
- **PDF převeď na text jednou, hned na začátku:** `python tools/pdf_to_text.py <id>` → `materials/<id>/text/…md` se značkami `=== strana N ===` (na strany se dá odkazovat). Dál pracuj **jen s textem**; PDF (obrázek strany) otevírej jen kvůli obrázku nebo schématu, které text nepopíše. Strany, které skript ohlásí „bez textu (sken?)“, uživateli vyjmenuj a zeptej se, jestli je potřeba je číst. Skript potřebuje `pdftotext` nebo `pip install pypdf`.
- **Velký předmět rozděl:** osnovu (kapitoly, kotvy, penzum, které podklady ke které kapitole) ulož do `materials/<id>/plan.md` a nech ji schválit. Pak **jedna kapitola = jedna konverzace**: přečti `plan.md`, podklady jen k té kapitole a příslušné místo v `guide.html`; po dokončení v `plan.md` odškrtni kapitolu a zapiš, co zbývá (otázky do drillu, slovníček, otevřené věci). Další agent tak naváže bez předchozí konverzace.
- Šetři kontext: nečti všechny podklady najednou, nečti znovu, co už je v textu příručky, a velké soubory prohledávej (grep), místo abys je četl celé.

### 4. Postup
1. **Založ předmět:** `python tools/new_subject.py <id> "<KÓD>" "<Název>"` (zkopíruje šablonu, doplní id/kód/název, zapíše do registru). Vyplň `subject.js` (`exam`, `description`, `group`, `study`, `tags`, případně `colors`). Do `study` dej jen to, co víš jistě (stupeň, ročník, semestr, povinnost, státnicový) – hodnoty viz CONTRIBUTING; neznámé vynech.
2. **Osnova – a schválení uživatelem, než začneš psát obsah.** Z podkladů navrhni kapitoly, jejich kotvy (`id`, ASCII, krátké) a co je penzum. Kotvy používá penzum, otázky ke zkoušce i drill – později se nemění.
3. **Příručka** `guide.html`: kapitolu po kapitole podle kostry v CONTRIBUTING (hlavní myšlenka, karty, detaily v `<details>`, zdroje). Seznam kapitol `nav.sec` se sám zobrazí v levém panelu studovny (spolu s „Úvodem“ z `<header id="top">`) – nic dalšího se nedoplňuje.
4. **Data** `guide.js`: `required` (penzum), `exam` (otázky ke zkoušce), `cardTopics` + `cards` – vše odkazuje na existující kotvy. Nemá-li předmět penzum, ale dává smysl zvýraznit jiný výběr (např. témata laboratoří), dej ho do `required` a pojmenuj v `subject.js` (`required:{name, tag, dotTitle}`, viz CONTRIBUTING). Slovo „penzum“ pak v příručce nepoužívej a netvrď nic o zkoušce, co v podkladech nestojí (třeba že se z laboratoří zkouší).
5. **Slovníček** `glossary.js`: zkratky a pojmy z textu (klíč = přesný tvar v textu, pro jiné pády další klíč).
6. **Drill** `questions.js`: `topics()`, `sections()` (názvy kotev) a generátory přes `add(téma, penzum, váha, kotva, fn)`.
7. **Ověř** (viz Hotovo) a uživateli shrň, co vzniklo a co je potřeba zkontrolovat věcně.

## Dobrá praxe (aby byly předměty konzistentní)

**Obsah**
- **Cíl je pochopení předmětu, ne nasprtaná zkouška.** Vysvětluj proč a jak, vlastními slovy a na vlastních příkladech; nekopíruj definice. Každý algoritmus nebo postup dostane interaktivní ukázku, kterou jde krokovat (aktuální stav zvýrazněný, u kroku vysvětlení, legenda barev).
- **Žádné ukázkové / zkušební testy** ani přepsané písemky a originální znění zkouškových otázek. Zvýrazněná sada (`required`) nesmí znamenat „bylo v ukázkové zkoušce“; když předmět žádný smysluplný výběr nemá, dej `required: false`.
- **Drill bez vlastního ovládání.** Témata jen přes `topics()` – zobrazí se v levém panelu jako u ostatních předmětů. Žádná tlačítka, záložky, režimy ani další skripty načítané do drillu.
- **Barvy předmětu** (`colors`) musí být odlišné od všech předmětů v `subjects/` – před volbou si projdi jejich `subject.js`.
- Nadpis kapitoly jako **tvrzení** („ISA-88 oddělí recepturu od zařízení“), ne jen název tématu.
- Každá kapitola začíná **hlavní myšlenkou** (2–4 věty: k čemu, proč, jak). Detaily do `<details>` – stránka se má dát přečíst „nahrubo“.
- **Nic dopředu.** Pojem, značka nebo metoda se vysvětlí dřív, než ji výklad nebo ukázka použije. Když pořadí jinak nejde, stačí jedna věta česky a odkaz na kapitolu, kde se vykládá. Souhrnné tabulky plné názvů patří na konec, ne na začátek. Nový příklad začni situací (co se děje, co měříš, co hledáš) a teprve pak rovnicí.
- **Ukaž, nevysvětluj.** Jedna ukázka = jedna myšlenka, kterou je vidět z grafu bez čtení. Před ni patří jedna až dvě věty (co se do soustavy pouští a co sledovat), za ni závěr. Srovnáváš-li varianty, dej je vedle sebe. Co myšlence neslouží (pomocné veličiny, tabulky, posuvníky, vedlejší jevy jako vychýlení), do ukázky nepatří.
- **Neproklikávat.** Náhodu neukazuj posuvníkem „číslo pokusu“, ale typickým průběhem a pásem z mnoha opakování. Když je pointa ve srovnání několika málo variant (metody, druhy šumu), ukaž je všechny najednou v malých grafech vedle sebe a pod každým verdikt. Přepínačem smí zůstat jedna podmínka, za které se srovnává (třeba typ šumu), ne to, co se srovnává. Verdikt nesmí záviset na jednom vylosovaném šumu.
- **Vlastními slovy.** Žádné kopírování textu, slajdů ani obrázků z podkladů (autorská práva). Zdroje uváděj jménem v řádku se zdroji; co je doplněné mimo podklady, označ.
- Penzum označuj vždy (`data-req="1"`, odznak `req`) – student podle toho třídí.
- Barvy: výchozí paleta je společná (červená VUT, modrá FEKT, namodrale černá). Předmět mění nanejvýš akcenty v `subject.js`, neutrální tóny ne.
- Vzorce, grafy, kód, obrázky, schémata, simulace **jen přes komponenty** z `engine/components.html` – průběhy funkcí přes `Studovna.plot`, krokování a simulace přes `Studovna.sim` / `Studovna.view3d`, ne ručně skládané SVG. Simulace má vyplnit šířku: dlouhé texty (stav, legenda) patří do HTML pod ni nebo do `A.side`, ne do plátna; čtvercový svět (rovina, shluky, hejno) dostane `side:true`, plochou křivku (krajina) dej do světa s poměrem stran ~2 : 1 a bez pevného `h`. Zkontroluj na šířce 1300 i 390 px. Ovládací prvek, který pro zvolenou metodu nic nedělá, nezobrazuj: v `S.ui.controls` mu dej `when: v => …` (např. práh jen u ruční metody). Žádné vlastní knihovny, žádné pevné barvy (`#hex`) v obsahu, jen tokeny (`var(--acc)`…).
- **3D tělesa:** renderer hloubkově testuje plochy, hrany, body i osy po pixelech. `g.box()` kreslí obrysy; nepřidávej přes ně koplanární čáry. Průhledné plochy skládá podle hloubky v každém pixelu; `bias` používej jen pro záměrné překrytí.
- **Animace musí jít zastavit.** Každá ukázka, která se hýbe sama (smyčka, přehrávání), má tlačítko Pozastavit / Spustit (pevná šířka, ať změna popisku nic neposune), ideálně i Krok. Běží jen, když je na obrazovce, a při `prefers-reduced-motion` startuje zastavená. Učit se z něčeho, co nejde zastavit, je těžké.
- **Interaktivní výpočty: text se nesmí rozhazovat ani posouvat.** Když uživatel hýbe posuvníkem, mění se jen hodnoty – slova, jejich pořadí, zalomení i poloha čísel zůstávají. Pravidla pro výsledkové řádky (`.out`, `.res`, cokoli s `aria-live`):
  - **každé číslo, které se mění s ovládáním, je hodnotový štítek** `S.nv(v, d, {sign, w})` (v předmětech `nv`) – číslo barvou předmětu na jemném podbarvení, pevná šířka číslic; řádek se pak přiřazuje přes `innerHTML` a slova v něm jsou neutrální. Hodnoty, které nejsou číslo (binární zápis, vektor, exponenciální tvar), obal stejně: `<b class="nv">…</b>`;
  - **verdikt stabilní / nestabilní** (a podobné „jde / nejde“) vypisuj přes `S.verdict(ok, text)`: `true` zeleně, `false` červeně, `null` oranžově (na mezi); póly uzavřené smyčky v rovině obarvi třídou `L.poleCls(r)`;
  - `nv` / `nf` (= `S.num`, totéž bez štítku – pro plátno, SVG a matice v `<pre>`/`.mx`) mají vždy stejný počet desetinných míst, českou čárku, pravé minus `−`, nikdy `−0`;
  - veličina, která může být kladná i záporná (úhel, odchylka, souřadnice, sklon), dostane `sign:true` → `+3,0` / `−3,0`;
  - číslo, které v rozumném rozsahu mění počet cifer (kroky, ot/min, mm, pixely), dostane `w` = počet znaků nejdelší hodnoty včetně znaménka → štítek má pořád stejnou šířku a text za ním stojí;
  - žádné části věty, které se objevují a mizí podle hodnoty – raději vždy stejná slova (`zmenšený` / `zvětšený`); dovětek, který platí jen někdy, patří do samostatného řádku nebo do textu pod widgetem; chybějící hodnotu (`–`) doplň na stejnou šířku jako číslo;
  - pořadí hodnot drž stejné jako v obrázku nebo vzorci a nepřidávej do řádku nové hodnoty podle stavu;
  - engine drží číslice, `+`, `−` i mezery doplnění stejně široké a výšku krátkého výsledku jen zvětšuje, takže zalomení stránkou nepohne – nespoléhej ale na to místo pevné struktury.
  Zkontroluj posunem každého posuvníku přes celý rozsah (s písmem Inter), že se štítky ani text za nimi nehýbou.
- **Spojitá veličina = spojitý posuvník.** `S.ui.controls` to dělá samo (`step` je jen krok šipek). Skokový je jen počet, řád, index, bity (`int:true`). Hodnotu z posuvníku proto nikdy nevypisuj syrovou, vždy přes `nv`/`nf`, a nepoužívej ji jako index pole bez zaokrouhlení.
- **Spojité hladce, diskrétní schody.** Průběh spojitý v čase nebo frekvenci kresli hladkou čarou. Posloupnost vzorků (vzorkovaný signál, diskrétní model, rekurzivní odhad) kresli jako schody: `step:true` u řady ve `Studovna.plot`. Autokorelace zůstává sloupcová.
- **Osy grafu se přizpůsobí datům.** Průběh musí být vidět při každém nastavení: měřítko počítej z dat, krátkou špičku ořízni a popiš, a co uživatel táhne, nesmí zmizet z obrazovky.
- **Méně slov.** Kapitola: jedna věta hlavní myšlenky, ukázka, postup v bodech, na konci „Co si odnést“ (`ul.take`). Odvození a výjimky do `<details>`.
- Typografie: desetinná čárka, jednotky kolmo s mezerou, osy grafů „veličina [jednotka]“.
- Řízení: obecný přenos **F(p)**, Laplaceova proměnná **p** (ne G(s)): `F(p) = Y(p)/U(p)`, frekvenční přenos F(jω), rovina p. Členy smyčky s indexem (F_R(p) regulátor, F_S(p) soustava). Engine (`ctrl.tex`, osy grafů) to dělá sám.
- Časy v řízení: **časová konstanta T** (T₁, T₂…, setrvačný člen \( \frac{K}{Tp+1} \)), **dopravní zpoždění τ** (\( \mathrm{e}^{-\tau p} \), u dopravníku τ = l/v). Časové konstanty regulátoru T_I, T_D. Písmeno τ nepoužívej pro jiný čas (doba letu, integrační proměnná → t, t′); výjimky jen tam, kde je τ oborově jiná veličina (moment v robotice, trajektorie v RL).

**Obrázky a schémata** (vlastní SVG, generované diagramy, popisky v grafech a simulacích)
- **Text se vejde do tvaru.** Box nebo elipsu dimenzuj podle nejdelšího popisku (v generátoru z délky textu, např. `rx = max(84, délka·3,7 + 14)`), s okrajem aspoň 5 px; poslední řádek se nesmí dotýkat spodní hrany.
- **Popisek nikdy na čáře ani na šipce.** Popisky vztahů (1 : N, Start, e, +/−) dej vedle spojnice nebo nad ni. Mezi tvary, mezi kterými je popisek, nech aspoň 50–60 px. Vnořené rámečky po 20 px, ať má každý popisek vlastní pruh.
- **Nic mimo `viewBox`.** Raději zvětši `viewBox` (i do záporných souřadnic), než aby text vyčníval. Pozor na `text-anchor="middle"` u okraje.
- **Čáry navazují.** Konce čar počítej z geometrie tvaru (hrana obdélníku, kruhu), ne „od oka“. Složené symboly kresli tak, aby se části překrývaly (např. boky čepice začínají pod deskou a deska se kreslí přes ně), ne aby se jen dotýkaly v bodě.
- **Bloková schémata** (regulace, „Simulink“) jen přes `Studovna.blocks` s typy uzlů ze stránky komponent (`int`, `tf`, `gain`, `sat`…), ne ručně kreslené SVG. Rozvržení podle CONTRIBUTING: hlavní větev na jedné výšce, pravidelné rozestupy, zpětná vazba o řádek níž, odečítaný vstup = černá výseč, názvy signálů nad čarou. Text uvnitř bloků vždy stojatě, ne kurzivou.
- **Elektrická schémata** jen ze sdílené knihovny: `<svg class="sch">`, značky `<use href="#sch-…">`, třídy `sch-*` (viz CONTRIBUTING a stránka komponent). Žádné vlastní kreslení kontaktů ani lokální CSS v předmětu; chybějící značka patří do `engine/content.js`. **Zdroje a orientace:** zdroje jen značkami `sch-vsrc`, `sch-isrc`, `sch-acsrc` (nezávislé, kroužek) a `sch-dvsrc`, `sch-disrc` (řízené, kosočtverec), nikdy ručně kreslený kroužek. Polarita (+ −) a šipka proudu jsou ve značce, takže je vidět vždy. Každé pojmenované napětí (U zdroje, svorková napětí u₁, u₂, u_BE…) má vedle šipku od + k −, každý proud šipku na vodiči. Pneumatická schémata stejně – značky `pn-…` (válce, ventily, ovladače, škrcení) ze stejné knihovny.
- **Kapitoly příručky se oživují postupně** (`Studovna.heat`): každá kapitola je `section.band` s `id`; vlastní kreslení do canvasu v `guide.js` obal do `Studovna.whenHot(el, fn)`.
- **Režim světlý / tmavý** nepřekresluj: grafy, schémata i výstupy jsou v CSS proměnných. Na `studovna:theme` reaguj jen u vlastního kreslení do canvasu (`Studovna.color`).
- **Halo.** Popisek, který musí křížit čáru nebo křivku, dostane třídu `halo` (u `Studovna.plot`, blokových schémat a simulací je automaticky). Na jiném pozadí než `--bg` nastav `--halo`.
- **Velikost.** Písmo v obrázku aspoň 11 jednotek `viewBox`. Velká schémata (P&ID, elektro, stavové diagramy) mají `min-width` a na mobilu se posouvají, nezmenšují do nečitelna.
- **Chybí značka nebo blok?** Když schéma potřebuje značku, která v knihovně není (např. stykač se zhášením, frekvenční měnič, snímač; v blokovém schématu PID, Mux, diskrétní přenos), **doplň ji do knihovny**, ne do předmětu: značku do `SCH` v `engine/content.js` (svisle, vývody v 0 a 40, barvy jen z `<use>`), typ bloku do `Studovna.blocks` (rozměr v `box()`, kreslení, případně ikona v `ICON`). Pak ji přidej do přehledu na stránce komponent (`tools/build_components.py` → `python tools/build_components.py`) a do tabulky v CONTRIBUTING.
- **Úplně nový druh obrázku** (stavový automat, Petriho síť, ladder, logická hradla, P&ID, Gantt…): nejdřív zkontroluj stránku komponent, jestli ho nepokryje existující komponenta nebo její nová volba – rozšíření má přednost před novou komponentou. Pokud ne a jde o **ustálený druh zápisu**, který se bude hodit i jinde, udělej ho **obecně**: funkce `Studovna.<nazev>(host, spec)` s daty v objektu (a `data-<nazev>` s JSON pro použití bez skriptu), barvy jen z tokenů, oba režimy, halo u popisků, popis v hlavičkovém komentáři souboru, ukázka na stránce komponent, řádek v tabulce CONTRIBUTING. Jen čistě jednorázový obrázek patří jako SVG s třídami `dg-*` do předmětu.
- Změny enginu (nová značka, typ bloku, komponenta) dávej do **samostatného commitu** `engine: …`, odděleně od obsahu předmětu.
- Commit message: první řádek ideálně do **50 znaků**, nejvýš 72 (anglicky, `oblast: co`, např. `mpc-pov: fix lens diagram`). Podrobnosti až do těla po prázdném řádku.
- **Kontrola:** `engine/check.html` hlásí překrývající se a vyčnívající popisky (řádek „Obrázky“). Neodhalí ale popisek na čáře ani špatně navazující čáry – každý obrázek si prohlédni zvětšený, v obou režimech a v úzkém okně.

**Otázky do drillu**
- Generátor se volá pokaždé znovu – **losuj** položky, čísla i pořadí; nedávej pevné zadání, které jde naučit nazpaměť.
- Každá otázka má **vysvětlení** a **kotvu** na místo v příručce, kde se látka vykládá.
- Pokryj všechna témata; penzum s vyšší vahou. Mix typů (vyber jednu/více, přiřaď, seřaď, pravda–nepravda, výpočet).
- **Matice a masky jako matice**, ne `[−1 0 1; −2 0 2; …]` v textu: pojmenuj je (maska M, výřez F, matice A) a vysázej pod otázku přes `mtx()` z `drill-api.js` v blokové matematice – `\\[ M=${mtx(m)},\\qquad F=${mtx(f)} \\]`. Čísla jsou na středu buněk a minus je jen přidané vedle; v možnostech stačí `\\(${mtx(m)}\\)`.
- **Matice a vektory se znaménky**: obsah buněk vycentruj a zarovnávej minus i u zlomků a symbolů. Ve sloupci s členem začínajícím minusem dej `\phantom{-}` za každý člen a před každý nezáporný; `mtx()` to dělá automaticky pro číselné matice v drillu.
- **Žádné dosazovačky.** Výpočet, který je jen „vyděl dvě čísla ze zadání“ (správně 87 z 140 → přesnost?), nic nenaučí. Přidej k tématu další věrohodná čísla, ze kterých musí student vybrat ta správná (trénovací vs. testovací sada, obvod i plocha obalu, časy i délka objektu…), a ve vysvětlení řekni, proč se ostatní nepoužijí. Vzorec do zadání nepiš – stačí postrčení (název metody, nutná konstanta).
- **Počet:** aspoň **100 typů otázek** na předmět (počítá je `engine/check.html`), pokud je z čeho se ptát. Každá podkapitola příručky aspoň 2–3 typy ve dvou různých druzích, okruhy ke zkoušce (penzum, laboratoře) aspoň 3–5 typů. Každý typ přitom losuje desítky zadání.
- Špatné možnosti mají být věrohodné (ze stejného tématu), ne zjevně mimo.
- **Výběrové otázky s přebytkem možností:** správných i špatných možností dej víc, než se zobrazí, aby opakovaná otázka (i ta vrácená po chybě – generuje se znovu) vypadala pokaždé trochu jinak a nutila přemýšlet, ne si pamatovat. `M(…, {n:5})` ukáže 5 možností z poolů a některé správné může vynechat (`must:[…]` = ty, které jsou zásadní, se ukážou vždy); `S(…)` vylosuje špatné z poolu a jako správnou může dostat seznam rovnocenných odpovědí. Vynechat smíš jen správnou odpověď, která není to hlavní, co se otázka ptá.
- Matematika jde do textu, možností i vysvětlení; **ne** do pravé strany otázek „přiřaď“ (je v rozbalovacím seznamu).

**Co neměnit**
- `engine/` jen kvůli jednomu předmětu (lokální výjimky, styly, hacky). Obecně použitelné doplnění – nová značka, typ bloku, druh obrázku – do enginu naopak patří (viz Obrázky a schémata a CONTRIBUTING → Změny v enginu), v samostatném commitu.
- `engine/components.html` ručně – generuje ho `tools/build_components.py`.
- Kotvy, id předmětu a klíče úložiště po zveřejnění (uživatelé by přišli o odkazy a pokrok).
- Jiné předměty, než na kterém pracuješ.

## Časté chyby (projdi před odevzdáním)

Tohle se v hotových předmětech opravdu objevilo a ladilo se to po jednom. `check.html` z toho hlásí jen překryvy popisků, vzorce a neexistující kotvy. Nehlas hotovo podle toho, že kód vypadá správně: **otevři stránku, hýbej s ní a dívej se na snímky.**

**Nejdřív spusť `tools/ui_sweep.js`** (návod je v hlavičce) na šířce 1300 a 390 px. Najde přečnívání, změny výšky, NaN a −0, nezarovnané grafy, nevysázené vzorce a znaky mimo písmo. Každý nález je jen upozornění, podívej se na místo. Změna výšky u posuvníku je chyba vždy, u výběrového pole jen tehdy, když se tím nemění sada ovládání.

Zbytek skript nepozná. Zkontroluj ho sám:

**Ukázky: krajní polohy a každá volba**
- [ ] **Bod sedí na křivce a je vidět** v celém rozsahu. Neořezávej jeho hodnotu na hranu grafu (`Math.min(y, max)`), místo toho roztáhni osu.
- [ ] **Skok je svislý** (samostatná čára), ne šikmá spojnice dvou vzorků, a text říká, proč vznikne.
- [ ] **Výpis nesmí být v rozporu sám se sebou** (čas kratší než „nejkratší možný“) ani s obrázkem, legendou nebo barvou.
- [ ] **Graf ukazuje, co se opravdu děje.** Hodnotu, která se rychle přepíná, nekresli jako stálou.
- [ ] **Prvek s `when` dej na konec**, ať se při schování nepřeskládají ostatní. Po resetu nezůstávají stopy předchozího běhu.
- [ ] **Výchozí stav ukazuje to hlavní** a příklad dokazuje, co text tvrdí. Když text slibuje, že něčím jde hýbat, musí to jít.
- [ ] **Jen posuvníky, které jsou k pochopení potřeba**, a každé písmeno na nich je vysvětlené nad ukázkou.

**Grafy vedle sebe a pod sebou**
- [ ] Rámy vedle sebe mají stejnou šířku, horní i dolní hranu. Pod sebou mají stejný levý okraj (`ml` u `Studovna.lti.LP` a `Studovna.phase`, `left` u `Studovna.plot`).
- [ ] Křivka vede přes celý graf a každá čára je v legendě.

**3D**
- [ ] Otoč každou scénou dokola, shora i zdola. Nic neproblikává, neprosvítá, není uříznuté a průhlednost ani barva se nemění skokem.
- [ ] Plochu z = f(x, y) kresli přes `g.surface`, ne z jednotlivých políček.

**Vzorce a text**
- [ ] Horní a dolní indexy patří do vzorce, případně `<sup>`/`<sub>`. Znaky ᵀ, ₑ, ᵢ se kreslí cizím písmem. Bývají ve shrnutích, kartičkách a popiscích os.
- [ ] Značky `<sub>` a vzorce fungují jen tam, kde se text vkládá jako HTML. Do `textContent`, `<option>`, `data-*` a tvrzení v drillu `<sub>` nepiš, zobrazí se jako kód.
- [ ] Minus v matici neposouvá čísla (`\phantom{-}`) a související matice pod sebou mají zarovnané sloupce.
- [ ] Zlomky se nedotýkají zlomků na sousedním řádku.

**Mobil (360 a 390 px)**
- [ ] **Přečnívání není vidět**, protože ho `body` ořízne. Vzorec nesmí končit uprostřed. Dlouhý zlomek rozepiš na čitatele a jmenovatele, dlouhý řádek tabulky rozděl.
- [ ] **Tažení zkoušej dotykem, ne myší.** Bod se chytí napoprvé, stránka se přitom neposouvá a mimo bod se přes graf posouvat dá.
- [ ] **Při tažení nevyměňuj prvek, na kterém leží prst** (`replaceChildren`, `innerHTML`), jen mu měň atributy. Prohlížeč jinak tažení ukončí a začne posouvat stránku.
- [ ] Safari se chová jinak než Chrome. Když ho nemáš, napiš uživateli, co má na telefonu ověřit.

**Drill**
- [ ] Vylosuj každý typ aspoň desetkrát: žádná nulová zadání, dvě stejné možnosti ani „1x“.
- [ ] Zadání neprozrazuje odpověď a kreslení není jen obkreslení popisu.
- [ ] U kreslení vyzkoušej, že správná kresba projde a typická chyba (třeba obkreslené zadání) neprojde.

**Slovníček a odkazy**
- [ ] Jedna zkratka nemá dva významy (PD = regulátor i pozitivně definitní). Výjimku obal do `<span data-no-gloss>`.
- [ ] Po každé větší úpravě textu doplň nové pojmy a vyhoď ty, které už v textu nejsou.
- [ ] Každý odkaz proklikni, i ten do zavřeného `<details>`.

**Po změně enginu** spusť `check.html` i u ostatních hotových předmětů a porovnej, že se jejich obrázky nezměnily.

## Hotovo = všechno tohle platí
- [ ] `python -m http.server 8000` → `http://localhost:8000/engine/check.html?p=<id>`: **všechno zelené** (otázky, kotvy, vzorce, obrázky, kód, popisky v obrázcích).
- [ ] Studovna `subject.html?p=<id>`: příručka i drill fungují, odkaz z drillu „Výklad v příručce“ vede na správné místo, hledání (Ctrl+K) najde kapitoly, levý panel ukazuje kapitoly (v drillu témata).
- [ ] Světlý i tmavý režim čitelné, úzké okno (mobil) použitelné.
- [ ] Projitý seznam **Časté chyby**, `tools/ui_sweep.js` na 1300 i 390 px bez nevysvětleného nálezu.
- [ ] Každý algoritmus má interaktivní ukázku; každá ukázka prokrokovaná (výchozí stav, několik kroků, reset) a stav i text odpovídají tomu, co je vidět.
- [ ] Žádná ukázková / zkušební zkouška, drill bez vlastního ovládání, témata drillu v levém panelu.
- [ ] Každý obrázek a graf prohlédnutý zvětšený: text v tvarech, nic na čarách, čáry navazují (viz Obrázky a schémata).
- [ ] Předmět je na rozcestníku se správným štítkem rozsahu zkoušky; vlastní barvy (pokud jsou) se neshodují s jiným předmětem.
- [ ] U rozpracovaného předmětu: panel ukazuje „Úvod“, drill hlásí, že otázky zatím nejsou, v řádku se zdroji je poznámka o nezpracovaném obsahu.
- [ ] Žádné soubory z `materials/`, PDF ani cizí obrázky v commitu.

## Git
Necommituj a nepushuj, pokud o to uživatel výslovně nepožádá. Nový předmět = vlastní větev a pull request; změny enginu v samostatném PR.

## Úprava existujícího předmětu
Přečti CONTRIBUTING.md a jen ty soubory předmětu, kterých se změna týká (v `guide.html` vyhledej konkrétní kapitolu, nečti celou). Kotvy neměň; nové kotvy přidávej. Po změně znovu `engine/check.html?p=<id>`.
