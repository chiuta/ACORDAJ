# ACORDAJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 3.1.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní; původ seznamu názvů je třeba objasnit (souhlas autora nepotvrzen) · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živá aplikace / ukázka:** https://chiuta.github.io/ACORDAJ/

![ACORDAJ — snímek obrazovky](screenshot.en.png)

ACORDAJ: offline atlas v jediném souboru HTML s 1134 duchovními kurzy (naladění, zasvěcení, varianty reiki…). Zdroje, hodnocení a nástroje rozlišování, v 8 jazycích. Bez serveru, bez sledování, trade-free.

Offline atlas 1134 duchovních kurzů (naladění, zasvěcení, varianty reiki a další), seskupených do 28 rodin. Jediný soubor HTML: otevřete ho dvojklikem, bez instalace, bez účtu, bez internetu.

> **Poznámka:** informativní/vzdělávací obsah; nenahrazuje lékařskou, právní ani finanční radu. Reiki, zasvěcení, astrologie a numerologie nemají vědecké potvrzení; aplikace s těmito tématy nakládá kriticky, jako s kulturními a historickými tématy.

## Zdroj dat
Seznam 1134 názvů (systémy, zasvěcení, naladění) pochází z cursurispirituale.webnode.ro a je zachován v pořadí a číslování, jaké se tam nachází; web uvádí pouze názvy. Vysvětlení v aplikaci jsou psána podle rodiny a tématu a **nepopisují skutečný obsah kurzů**. Práva k původnímu seznamu nebyla ověřena.

## Co obsahuje
- Kartu ke každému kurzu: odkud pochází, co se slibuje, co lze ověřit
- Hodnocení na úrovni rodin (28 rodin, 3–5 neutrálních zdrojů u každé: encyklopedie, NCCIH, Stanford atd.), napsaná uvnitř atlasu a nezávislá na webech prodejců; nejsou to hodnocení jednotlivých kurzů a ne všechny jednotlivé karty mají vlastní zdroje
- Dílna: nástroje ke studiu, kritické rozlišování, tvorba a offline komunita
- Analýzy SWOT a TOWS pro každý kurz a každou kategorii
- Rozhraní v 8 jazycích: RO, EN, FR, ES, DE, IT, PT, HU
- Funguje na telefonu, tabletu i počítači (iOS, Android)

## Zásady
- Bez hranic: jeden soubor, žádný server, žádný účet
- Trade-free: žádné reklamy, žádné sledování, nic se neprodává
- Hodnotí, nedoporučuje

## Omezení
- Hodnocení jsou rámce k přemýšlení, nikoli verdikty o kurzech či osobách.
- Rozhraní **i obsah** (karty kurzů, legendy atlasu, časové osy, texty kouče/příběhu, slovníček: téměř 477 000 znaků) jsou k dispozici v 8 jazycích; jen vlastní jména a názvy kurzů ze zdroje, hudební noty a dvojjazyčný blok práv ro+en zůstávají beze změny. Překlady obsahu jsou automatické, rodilými mluvčími neověřené, a pasáže o zdraví, bezpečnosti a financích (naladění, krystaly, oheň/kundaliní, psychická chirurgie, „hojnost“ atd.) **vyžadují odbornou revizi**; aplikace neposkytuje lékařské ani finanční rady.
- Hlavní fáze Měsíce (nov/úplněk) se počítají Meeusovými vzorci (hlavní členy) s přesností řádu minut (ověřeno na novu 10. 10. 2026 15:50 UTC a úplňku 26. 10. 2026 04:12 UTC); osvětlení Měsíce se počítá ze skutečné elongace Slunce–Měsíc (stejné Meeusovy vzorce, hlavní členy; odchylka řádu ~1 %) a stáří Měsíce je skutečný počet dní od posledního novu.
- Není to lékařská, právní ani finanční rada.

## Použití
Stáhněte `index.html` z Releases a otevřete jej v prohlížeči.
Kontrola integrity: `sha256sum index.html`

## Data a soukromí
Ověřeno auditem: stránka má přísné CSP (`connect-src 'none'`) a neposílá žádné síťové požadavky; předvolby a poznámky se ukládají v `localStorage`. Skript je chráněn CSP s hashem (`script-src 'sha256-…'`, bez `'unsafe-inline'` pro skripty); inline obslužné rutiny událostí už neexistují. Existuje test konektivity spouštěný pouze uživatelem (tlačítko v sekci „Bez hranic“), který by CSP mělo zablokovat.

**Záměrný autotest CSP.** Jediný kód, který vypadá jako síťový, je tlačítko v panelu transparentnosti, které po stisknutí zkusí jeden `fetch` na `https://example.com/`. Neodesílá žádná data a spouští se jen kliknutím; jeho účelem je ukázat, že CSP spojení **blokuje**. Je záměrně deklarován v `fff.config.json` (`cspSelfTest`), takže položka `example.com` ve štítku transparentnosti je tento test, nikoli skutečná závislost.

## Práva a uvedení původu
- **Zdroj seznamu:** 1134 názvů pochází z [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/) a je zachováno v pořadí a číslování, jaké se tam nachází. Názvy patří zdroji a jejich držitelům práv; práva k původnímu seznamu nebyla ověřena.
- **Nezávislý projekt:** ACORDAJ není spojen se zdrojovým webem a není jím schválen ani podporován.
- **Autorova část:** kód a struktura aplikace pod licencí MIT (viz `LICENSE`). Deklarovaná licence platí POUZE pro tuto část. Licence MIT se **nevztahuje** na názvy a materiály třetích stran; práva k nim náležejí jejich držitelům.
- **Oprava / odstranění:** pokud jste držitelem práv nebo zmíněnou osobou a přejete si opravu či odstranění, napište na alexio@trom.tf; odpovíme do 7 dnů.

*Práva a uvedení původu (CS).* 1134 názvů kurzů pochází z [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), je zachováno v pořadí a číslování tohoto webu; patří zdroji a jeho držitelům práv. ACORDAJ je nezávislý projekt, není spojen s tímto webem ani jím podporován. Autorova část (kód a struktura) je pod licencí MIT; licence MIT se nevztahuje na názvy ani na jiný materiál třetích stran. Držitelé práv nebo zmínění lidé, kteří si přejí opravu či odstranění: napište na alexio@trom.tf; odpovíme do 7 dnů.

## Původ seznamu názvů a souhlas autora (2026-10-27)

1134 názvů bylo převzato z cursurispirituale.webnode.ro. Viditelný pruh pod záhlavím aplikace (v rumunštině a angličtině) to nyní uvádí a sděluje, že **souhlas autora tohoto seznamu nebyl potvrzen — k objasnění**. Aplikace netvrdí, že souhlas existuje. Nic nebylo odstraněno ani staženo. Stávající blok „Práva a uvedení původu“ (zápatí) je beze změny: ACORDAJ není spojen se zdrojovým webem, licence MIT se vztahuje pouze na autorův kód a strukturu a žádosti o odstranění směřují na alexio@trom.tf.

## Licence
Licence MIT pro kód a strukturu aplikace — viz `LICENSE`. Názvy 1134 kurzů pocházejí z cursurispirituale.webnode.ro a nejsou součástí této licence (práva k seznamu nebyla ověřena). Texty na stránce byly sladěny s licencí MIT při auditu 2. kola (dříve zmiňovaly „nekomerční účely“).

## Novinky (v2.2.0)

- **Vyhledávání podle tématu v celém atlasu** (tlačítko 🔎 vedle „Náhodně“, FFF.search): prohledává název, rodiny, typ praxe, zvláštnosti a poznámky k tématu u 1134 kurzů, toleruje diakritiku, drobné chyby a tvary slov, s řazenými výsledky a přímým skokem na kartu. Lokálně, bez AI a bez sítě. Neprohledává obecná vysvětlení rodiny a nepopisuje skutečný obsah kurzů (zdrojový web uvádí pouze názvy). Stávající vyhledávání v seznamu zůstává beze změny.
- **Štítek transparentnosti a kopie .fff.json** (sdílená sada: core, label, bundle, search): klikněte na `v 2.2.0 · 2026-10-14` v zápatí; zobrazí síť (0 požadavků), uložené klíče a umožní export/import (volitelně šifrovaný heslem) postupu a oblíbených z `localStorage`. Stávající mechanismy zálohování v „Datech“ zůstávají.
- Vložený součet SHA-256 (kontrola integrity v Dílně) byl přepočítán; nový kód je v samostatném skriptu a hashe CSP byly přepočítány. `BUILD` = 2.2.0 / 2026-10-14.
- Nové texty jsou v ro, en, fr, it, es, pt, hu, de; překlady fr/it/es/pt/hu/de jsou automatické a rodilými mluvčími neověřené.
- Testy: `tests/fff-r8.test.mjs` (síť zablokována, 1280 a 360 px, axe 0 porušení s otevřeným dialogem, integrita, oblíbené v kopii).

## Historie / Seznam změn
- **2.3.10 — 2026-10-22:** Velikost: stránka klesá z 8,2 MB na 1,9 MB. Slovník rozhraní (6 270 řádků × 8 jazyků, 6,3 MB) byl přesunut do `i18n/keys.js` plus jednoho souboru na jazyk, načítaných na vyžádání (rumunština nenačítá nic; jiný jazyk načte klíče + angličtinu + zvolený jazyk); service worker je ukládá do mezipaměti a v nečinnosti stránka na pozadí načte zbytek (pomocí značek script; přeskočeno při Save-Data / pomalém připojení), takže přepnutí jazyka funguje i offline; pokud balíček není dostupný, zobrazí se upozornění a text zůstane v rumunštině. CSP: pro tyto soubory přidáno `script-src 'self'` (`connect-src` zůstává `'none'`). Vložený hash integrity (EMBED_SHA) byl přepočítán a diagnostika už balíčky nepočítá jako externí požadavky. Nový test: `tests/lazy.test.mjs`.

- 2.3.9 — 2026-10-22: fff-kit 1.1.4: dotykové cíle a minimální velikost textu
- 2.3.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- **2.3.7 (22. října 2026):** Sémantické (≈ významové) vyhledávání už neselhává na slovech jako „constructor“; jeden H1 na stránku; skutečný service worker a manifest (funguje offline a lze jej nainstalovat přes https); alert/confirm/prompt prohlížeče nahrazeny vlastními dialogy přeloženými do 8 jazyků; exporty CSV předřazují apostrof buňkám podobným vzorcům; minimální text 12 px; meta popis.
- **2.3.6 (22. října 2026):** Karty kurzů už v jiných jazycích nezůstávají v rumunštině: tlačítka (Číst/Porovnat/Uložit), „O tématu“, „Grafické znázornění“, popisky a veškerý další text rozhraní karet jsou nyní přeloženy do všech 8 jazyků (úplný slovník pro it/es/pt/hu plus šablonované řetězce). Názvy a obsah kurzů zůstávají v původním jazyce.
- **2.3.5 (22. října 2026):** Přeloženy zbývající rumunské části v jiných jazycích: pět názvů hesel slovníčku, odkazy „zdroj“, zpráva prázdného stavu zobrazení kurzů, dva aria-labels a titulek stránky nyní sleduje jazyk rozhraní.

- **2.3.4 (19. října 2026):** obsah (karty kurzů, legendy atlasu a popisky SVG, časové osy, texty kouče/příběhu/doplňků, slovníček, poznámka o právech) je nyní přeložen do en, fr, es, de, it, pt, hu (100 % zjištěného textu); atlas se při změně jazyka překreslí. Automatické překlady, rodilými mluvčími neověřené; pasáže o zdraví/bezpečnosti/financích vyžadují odbornou revizi.

- **2.2.0 (14. října 2026):** vyhledávání podle tématu (FFF.search), štítek transparentnosti a kopie .fff.json (sdílená sada), testy; vložený součet SHA-256 přepočítán.

- **2.1.4 (12. října 2026):** verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí); vložený součet SHA-256 a hash CSP byly přepočítány.

- **2.1.3 (11. října 2026, rev. 3):** osvětlení Měsíce ze skutečné elongace (Meeus, hlavní členy) místo interpolace mezi fázemi (ověřeno: ≈0,1 % při novu 10. 10. 2026, ≈99,8 % při úplňku 26. 10. 2026, ≈50 % při první čtvrti 15. 4. 2024); stáří Měsíce = skutečné dny od posledního novu; opraven text v Kalendáři cyklů (který stále hovořil o „výpočtu středního synodického měsíce“); součet integrity a hash CSP přepočítány.
- **2.1.2 (11. října 2026, rev. 2):** CSP s hashem pro skript, bez `'unsafe-inline'` (poslední inline obslužná rutina, pole sdíleného kódu, byla nahrazena); tlačítko „Kopírovat kód“ při sdílení seznamů; fáze Měsíce (nov/úplněk) Meeusovými vzorci místo středního cyklu (chyba až ~20 h); počáteční motiv sleduje systémovou předvolbu (světlý/tmavý), pokud jste žádný nezvolili, plus podpora `prefers-contrast` a vynucených barev; opraven kontrast ve světlém motivu; správná hierarchie nadpisů v „Kategoriích“; posuvné tabulky lze ovládat klávesnicí. Hlavní nabídka zůstává select pod 1500 px (17 položek se nevejde na jeden řádek); select je přístupný z klávesnice.
- **2.1.1 (11. října 2026):** dialogy (uvítací okno atd.) mají přístupný název (`aria-label` z titulku), takže axe-core: 0 porušení při 1280 a 360 px; nadpis ACORDAJ je nyní `<h1>` (stránka má vždy nadpis první úrovně).
- Hlavní nabídka: na obrazovkách o šířce alespoň 1500 px se zobrazují tlačítka (nejen select) pro přímý přístup klávesnicí/automatizací; pod 1500 px zůstává select.
- Nápověda „První návštěva?“ se už nezobrazuje přes uvítací okno a už nezakrývá seznam na telefonu (zobrazí se až po zavření uvítání, 3,5 s). `screenshot.png` obnoven.
- Vložený součet SHA-256 byl po změnách přepočítán (kontrola integrity v Dílně projde). Verze a datum v `BUILD`: 2.1.1 / 2026-10-11. Soubor má ~2,1 MB; nevyřešeno: velikost a práva k zdrojovému seznamu (rozhodnutí autora).

Audit: 2026-10-10; 2. a 3. kolo: 2026-10-11
