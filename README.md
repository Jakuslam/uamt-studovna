# UAMT studovna

## O studovně

Interaktivní přehled a příprava ke zkouškám, předmět po předmětu. U každého předmětu je vidět, co se ke zkoušce chce (povinné penzum, přibližné okruhy, nebo souhrn látky), a k tomu:

- **příručku** – celý předmět na jedné stránce: hlavní myšlenka každého tématu, rozbalovací detaily, interaktivní diagramy, kalkulačky, penzum jako checklist, otázky ke zkoušce s odkazy na výklad, kartičky a slovníček zkratek po najetí myší;
- **drill** – vždy jedna náhodně vygenerovaná otázka (vyber jednu / více, přiřaď, seřaď, pravda–nepravda, výpočet), po odpovědi řešení, vysvětlení a odkaz přímo na místo v příručce;
- **studovnu** – obojí v jednom okně s levým panelem (kapitoly příručky, v drillu témata k procvičení; na mobilu v menu ☰), přepínání bez ztráty pozice a rozpracované otázky;
- **hledání** – Ctrl+K (⌘K) nebo „/“ prohledá celou příručku i slovníček, bez ohledu na diakritiku a koncovky.

Rozcestník má vlevo panel s hledáním a filtry (stav zpracování, Bc. / Ing., ročník, semestr, skupina, státnicové předměty); výchozí jsou vypracované a rozpracované předměty a volba se pamatuje. Pokrok (statistika drillu, penzum, pozice v příručce) se ukládá jen v prohlížeči uživatele. Vzhled drží barvy VUT / FEKT s namodrale černým tmavým režimem (výchozí); přepínač režimu a celá obrazovka jsou dole v levém panelu (na rozcestníku i v předmětu).

Jde o studentský projekt, nikoli o oficiální stránky ústavu.

## Přidání předmětu

S AI agentem (Claude Code, Codex…) stačí napsat, že chceš přidat předmět – agent si přečte `AGENTS.md`, zeptá se na potřebné údaje a postupuje podle něj.

**Doporučený první prompt** – ať agent hned na začátku shrne zásady a ty víš, podle čeho bude postupovat (a můžeš ho včas opravit):

```
Přečti si AGENTS.md a CONTRIBUTING.md a vypiš mi v bodech hlavní zásady,
podle kterých budeš předmět dělat: obsah příručky, otázky do drillu,
vzorce, grafy a schémata, kontroly a kdy je hotovo. Pak se mě zeptej
na údaje, které potřebuješ k předmětu.
```

Viz [CONTRIBUTING.md](CONTRIBUTING.md). Zkráceně: `python tools/new_subject.py <id> "<KÓD>" "<Název>"` (nebo zkopírovat `templates/new-subject` do `subjects/<id>`), vyplnit (klidně zatím jen popis, obsah se doplní později), přidat id do `subjects/registry.js` (skript to udělá sám), ověřit v `engine/check.html?p=<id>` a poslat pull request.

### Podklady pro agenta (slajdy, skripta, otázky)

Dej je do složky `materials/<id>/` v kořeni repozitáře, např. `materials/mpc-pov/` – stačí tam soubory nahrát, žádné podsložky nejsou potřeba. Git ji (i všechna PDF) ignoruje, takže se nikdy nedostane do commitu.

Nejvíc pomůžou otázky ke zkoušce a krátký `poznamky.md` s tvými prioritami (co je penzum, co vyučující zdůrazňoval, co vynechat) – podle nich agent ví, čemu dát váhu. PDF si agent sám jednou převede na text (`python tools/pdf_to_text.py <id>` → `materials/<id>/text/`) a dál čte jen ten, což šetří limity. Velký předmět dělá po kapitolách podle plánu v `materials/<id>/plan.md`.

## Spuštění

**Online** – Pro vlastní verzi zapni GitHub Pages přes *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`*. Adresa bude `https://<uživatel>.github.io/<název-repozitáře>/`. [Původní studovna](https://uamt-studenti.github.io/uamt-studovna/) běží samostatně.

**Lokálně:** stačí otevřít `index.html` v prohlížeči (funguje i z disku). Kontrola kotev v `engine/check.html` potřebuje lokální server:

```
python -m http.server 8000
```

a pak `http://localhost:8000/`.

Nic se nekompiluje, žádné závislosti – čisté HTML, CSS a JavaScript.

## Struktura

```
index.html                 rozcestník předmětů (levý panel s filtry)
subject.html?p=<id>        studovna (příručka + drill, levý panel); z rozcestníku se otevírá jako index.html#<id>
engine/                    společný kód – stejný pro všechny předměty
  calculator.js, calculator.css, calculator-math.js   panel kalkulačky a vyhodnocení výrazů
  tokens.css               barvy VUT / FEKT, světlý a tmavý režim
  guide.css, guide.js      příručka: styly, penzum, otázky, kartičky, skoky na kotvy
  drill.html, drill.js     drill (engine)
  drill-api.js             stavebnice pro psaní otázek
  glossary.js              slovníček po najetí myší
  search.js                hledání v příručce (Ctrl+K)
  content.js, content.css  vzorce (KaTeX), kód, obrázky, boxy, blokové a časové diagramy
  plot.js                  grafy a teorie řízení (Bode, Nyquist, odezvy, póly, GMK)
  sim.js                   2D simulace, 3D zobrazení, ovládací prvky
  components.html          konvence obsahu a živé ukázky všech komponent
  vendor/                  KaTeX a highlight.js (načítají se jen tam, kde jsou potřeba)
  core.js                  úložiště podle předmětu, zprávy mezi oknem a stránkami, načítání
check.html?p=<id>          automatická kontrola otázek a kotev předmětu
subjects/
  registry.js              seznam předmětů v rozcestníku
  <id>/
    subject.js             název, kód, popis, informace o zkoušce
    guide.html             obsah příručky
    guide.js               data příručky (penzum, otázky, kartičky) + interaktivní prvky
    questions.js           otázky do drillu
    glossary.js            slovníček zkratek
templates/new-subject/     šablona pro nový předmět
tools/new_subject.py       založí předmět ze šablony a zapíše ho do registru
tools/build_components.py  vygeneruje stránku komponent engine/components.html
tools/pdf_to_text.py       převede PDF z materials/<id>/ na text pro agenta
AGENTS.md                  pokyny pro AI agenty (co číst, postup, kdy je hotovo)
```

Princip: **engine = jak to funguje, subjects = co se učí.** Předmět obsahuje jen svůj obsah; vzhled a chování jsou společné, takže všechny předměty vypadají a ovládají se stejně a oprava v enginu se projeví všude.

## Předměty

| Kód | Předmět | Stav |
|---|---|---|
| MPC-AUP | Automatizace procesů | příručka i drill |
| MPC-POV | Počítačové vidění | příručka i drill |
| BPC-PPA | Prostředky průmyslové automatizace | příručka i drill |
| BPC-UIN | Umělá inteligence | příručka i drill |
| BPC-RBM | Robotika a manipulátory | příručka i drill |
| BPC-NEO | Návrh elektronických obvodů | příručka i drill |

## Vědecká kalkulačka

V této verzi otevři **BPC-PPA → Drill → Kalkulačka** nebo stiskni **Alt+C**. Na telefonu klepni na ikonu kalkulačky nahoře. Otázka zůstane na obrazovce. Kalkulačku můžeš skrýt a znovu otevřít i v průběhu výpočtu. Funguje ve všech předmětech a také v příručce.

- Piš z klávesnice nebo použij tlačítka. Funguje desetinná čárka i tečka, `2e-5`, `2π`, závorky a mocniny. Procento dělí stem.
- **DEG** a **RAD** přepínají stupně a radiány. **2nd** nabídne další funkce včetně arkus funkcí a faktoriálu. Z klávesnice můžeš zadat také `sinh`, `cosh`, `tanh`, `round`, `floor` a `ceil`.
- **Převody** převedou celý výraz. Zadej třeba `6`, vyber **bar → Pa** a dostaneš `600000`. Šipkami **⇄** obrátíš směr. Pro sílu válce o průměru 40 mm při přetlaku 6 bar zadej `6×10^5×π×(40÷2000)^2`. Vyjde přibližně 753,98 N.
- **Enter** nebo **=** uloží výpočet do historie v otevřeném okně. **Ans** použije poslední výsledek. Klepnutím na řádek historie vrátíš výraz k úpravě.
- U číselných otázek přenese **Vložit do odpovědi** výsledek do políčka. Ještě ho můžeš upravit. Až **Zkontrolovat** odpověď vyhodnotí.
