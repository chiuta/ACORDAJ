# ACORDAJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 3.1.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná; pôvod zoznamu názvov treba objasniť (súhlas autora nie je potvrdený) · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živá aplikácia / demo:** https://chiuta.github.io/ACORDAJ/

![ACORDAJ — snímka obrazovky](screenshot.en.png)

ACORDAJ: offline atlas v jedinom súbore HTML s 1134 duchovnými kurzami (zladenia, zasvätenia, varianty reiki…). Zdroje, hodnotenia a nástroje na rozlišovanie v 8 jazykoch. Bez servera, bez sledovania, trade-free.

Offline atlas 1134 duchovných kurzov (zladenia, zasvätenia, varianty reiki a ďalšie), zoskupených do 28 rodín. Jediný súbor HTML: otvoríte ho dvojitým kliknutím, bez inštalácie, bez účtu, bez internetu.

> **Poznámka:** informačný/vzdelávací obsah; nenahrádza lekárske, právne ani finančné poradenstvo. Reiki, zasvätenia, astrológia a numerológia nemajú vedecké overenie; aplikácia tieto témy posudzuje kriticky, ako kultúrne a historické témy.

## Zdroj údajov
Zoznam 1134 názvov (systémy, zasvätenia, zladenia) pochádza z cursurispirituale.webnode.ro a je zachovaný v poradí a číslovaní, aké sa nachádza tam; stránka uvádza iba názvy. Vysvetlenia v aplikácii sú napísané podľa rodín a tém a **nepopisujú skutočný obsah kurzov**. Práva k pôvodnému zoznamu neboli overené.

## Čo obsahuje
- Karta ku každému kurzu: odkiaľ pochádza, čo sľubuje, čo sa dá overiť
- Hodnotenia na úrovni rodín (28 rodín, 3–5 neutrálnych zdrojov ku každej: encyklopédie, NCCIH, Stanford atď.), napísané v rámci atlasu a nezávislé od stránok predajcov; nie sú to hodnotenia každého jednotlivého kurzu a nie všetky jednotlivé karty majú vlastné zdroje
- Dielňa: študijné nástroje, kritické rozlišovanie, tvorba a offline komunita
- Analýzy SWOT a TOWS pre každý kurz a každú kategóriu
- Rozhranie v 8 jazykoch: RO, EN, FR, ES, DE, IT, PT, HU
- Funguje na telefóne, tablete a počítači (iOS, Android)

## Zásady
- Bez hraníc: jeden súbor, bez servera, bez účtu
- Trade-free: bez reklám, bez sledovania, nič sa nepredáva
- Hodnotí, neodporúča

## Obmedzenia
- Hodnotenia sú rámce na premýšľanie, nie rozsudky o kurzoch alebo osobách.
- Rozhranie **aj obsah** (karty kurzov, legendy atlasu, časové osi, texty kouča/príbehu, slovník: takmer 477 000 znakov) sú k dispozícii v 8 jazykoch; nezmenené zostávajú iba vlastné mená a názvy kurzov zo zdroja, hudobné noty a dvojjazyčný blok práv ro+en. Preklady obsahu sú automatické, nie sú overené rodenými hovorcami a pasáže o zdraví, bezpečnosti a financiách (zladenia, kryštály, oheň/kundalíni, psychická chirurgia, „hojnosť“ atď.) **vyžadujú odbornú kontrolu**; aplikácia neposkytuje lekárske ani finančné poradenstvo.
- Hlavné fázy Mesiaca (nov/spln) sa počítajú podľa Meeusových vzorcov (hlavné členy) s presnosťou rádovo minút (overené na nove 10.10.2026 15:50 UTC a splne 26.10.2026 04:12 UTC); osvetlenie Mesiaca sa počíta zo skutočnej elongácie Slnko–Mesiac (rovnaké Meeusove vzorce, hlavné členy; odchýlka rádovo ~1 %) a vek Mesiaca je skutočný počet dní od posledného novu.
- Nie je to lekárske, právne ani finančné poradenstvo.

## Použitie
Stiahnite `index.html` z Releases a otvorte ho v prehliadači.
Kontrola integrity: `sha256sum index.html`

## Údaje a súkromie
Overené auditom: stránka má prísnu CSP (`connect-src 'none'`) a nevykonáva žiadne sieťové požiadavky; nastavenia a poznámky sa ukladajú v `localStorage`. Skript je chránený CSP s hašom (`script-src 'sha256-…'`, bez `'unsafe-inline'` pre skripty); inline obslužné rutiny udalostí už neexistujú. Existuje test pripojenia spúšťaný iba používateľom (tlačidlo v sekcii „Bez hraníc“), ktorý by mala CSP zablokovať.

**Zámerný autotest CSP.** Jediný kód, ktorý vyzerá ako sieťový, je tlačidlo v paneli transparentnosti, ktoré po stlačení skúsi jeden `fetch` na `https://example.com/`. Neodosiela žiadne údaje a spúšťa sa iba kliknutím; jeho účelom je ukázať, že CSP spojenie **blokuje**. Je zámerne deklarovaný v `fff.config.json` (`cspSelfTest`), takže záznam `example.com` na štítku transparentnosti je tento test, nie skutočná závislosť.

## Práva a uvedenie zdroja
- **Zdroj zoznamu:** 1134 názvov pochádza z [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/) a je zachovaných v poradí a číslovaní, aké sa nachádza tam. Názvy patria zdroju a ich držiteľom práv; práva k pôvodnému zoznamu neboli overené.
- **Nezávislý projekt:** ACORDAJ nie je prepojený so zdrojovou stránkou a nie je ňou schválený ani podporovaný.
- **Autorov podiel:** kód a štruktúra aplikácie, pod licenciou MIT (pozri `LICENSE`). Deklarovaná licencia sa vzťahuje IBA na túto časť. Licencia MIT sa **nevzťahuje** na názvy a materiály tretích strán; práva k nim patria ich držiteľom.
- **Oprava / odstránenie:** ak ste držiteľ práv alebo spomenutá osoba a chcete opravu alebo odstránenie, napíšte na alexio@trom.tf; odpovedáme do 7 dní.

*Práva a uvedenie zdroja (EN).* 1134 názvov kurzov pochádza z [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/) a je zachovaných v poradí a číslovaní tejto stránky; patria zdroju a ich držiteľom práv. ACORDAJ je nezávislý projekt, nie je prepojený s touto stránkou ani ňou schválený. Autorov podiel (kód a štruktúra) je pod licenciou MIT; licencia MIT sa nevzťahuje na názvy ani iný materiál tretích strán. Držitelia práv alebo spomenuté osoby, ktoré chcú opravu alebo odstránenie: napíšte na alexio@trom.tf; odpovedáme do 7 dní.

## Pôvod zoznamu názvov a súhlas autora (2026-10-27)

1134 názvov bolo prevzatých z cursurispirituale.webnode.ro. Viditeľný pás pod hlavičkou aplikácie (v rumunčine a angličtine) to teraz uvádza a konštatuje, že **súhlas autora tohto zoznamu nebol potvrdený — treba objasniť**. Aplikácia netvrdí, že súhlas existuje. Nič nebolo odstránené ani stiahnuté. Existujúci blok „Práva a uvedenie zdroja“ (päta) je nezmenený: ACORDAJ nie je prepojený so zdrojovou stránkou, licencia MIT pokrýva iba autorov kód a štruktúru a žiadosti o odstránenie sa posielajú na alexio@trom.tf.

## Licencia
Licencia MIT pre kód a štruktúru aplikácie — pozri `LICENSE`. Názvy 1134 kurzov pochádzajú z cursurispirituale.webnode.ro a nie sú súčasťou tejto licencie (práva k zoznamu neboli overené). Texty na stránke boli zosúladené s licenciou MIT pri audite 2. kola (predtým spomínali „nekomerčné účely“).

## Nové funkcie (v2.2.0)

- **Vyhľadávanie podľa témy v celom atlase** (tlačidlo 🔎 vedľa „Náhodne“, FFF.search): prehľadáva názov, rodiny, typ praxe, osobitosti a tematické poznámky 1134 kurzov, toleruje diakritiku, drobné chyby a tvary slov, s radenými výsledkami a priamym skokom na kartu. Lokálne, bez umelej inteligencie a bez siete. Neprehľadáva všeobecné vysvetlenia rodín a nepopisuje skutočný obsah kurzov (zdrojová stránka uvádza iba názvy). Existujúce vyhľadávanie v zozname zostáva nezmenené.
- **Štítok transparentnosti a kópia .fff.json** (spoločná súprava: core, label, bundle, search): kliknite na `v 2.2.0 · 2026-10-14` v päte; zobrazí sieť (0 požiadaviek), uložené kľúče a umožní export/import (voliteľne šifrovaný heslom) pokroku a obľúbených z `localStorage`. Existujúce mechanizmy zálohovania v „Údajoch“ zostávajú.
- Vložený súčet SHA-256 (kontrola integrity v Dielni) bol prepočítaný; nový kód je v samostatnom skripte a haše CSP boli prepočítané. `BUILD` = 2.2.0 / 2026-10-14.
- Nové texty sú v ro, en, fr, it, es, pt, hu, de; preklady fr/it/es/pt/hu/de sú automatické a neoverené rodenými hovorcami.
- Testy: `tests/fff-r8.test.mjs` (sieť zablokovaná, 1280 a 360 px, axe 0 porušení pri otvorenom dialógu, integrita, obľúbené v kópii).

## História / Zoznam zmien
- **2.3.10 — 2026-10-22:** Hmotnosť: stránka klesá z 8,2 MB na 1,9 MB. Slovník rozhrania (6 270 riadkov × 8 jazykov, 6,3 MB) bol presunutý do `i18n/keys.js` plus jeden súbor na jazyk, načítavané na požiadanie (rumunčina nenačíta nič; iný jazyk načíta kľúče + angličtinu + zvolený); service worker ich ukladá do cache a v kľude stránka načíta zvyšok na pozadí (cez značky script; vynechané pri Save-Data / pomalom pripojení), takže prepínanie jazyka funguje aj offline; ak balík nie je dostupný, zobrazí sa oznámenie a text zostane v rumunčine. CSP: pre tieto súbory pridané `script-src 'self'` (`connect-src` zostáva `'none'`). Vložený haš integrity (EMBED_SHA) bol prepočítaný a diagnostika už nepočíta balíky ako externé požiadavky. Nový test: `tests/lazy.test.mjs`.

- 2.3.9 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu
- 2.3.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- **2.3.7 (22. októbra 2026):** Sémantické (≈ podľa významu) vyhľadávanie už nezlyháva na slovách ako „constructor“; jeden H1 na stránku; skutočný service worker a manifest (funguje offline a dá sa nainštalovať cez https); prehliadačové alert/confirm/prompt nahradené vlastnými dialógmi preloženými do 8 jazykov; exporty CSV pridávajú apostrof pred bunky podobné vzorcom; text minimálne 12 px; meta popis.
- **2.3.6 (22. októbra 2026):** Karty kurzov už v iných jazykoch nezostávajú v rumunčine: tlačidlá (Čítať/Porovnať/Uložiť), „O téme“, „Grafické znázornenie“, popisky a všetok ostatný text rozhrania kariet sú teraz preložené do všetkých 8 jazykov (úplný slovník pre it/es/pt/hu plus šablónové reťazce). Názvy kurzov a obsah kurzov zostávajú v pôvodnom jazyku.
- **2.3.5 (22. októbra 2026):** Preložené zvyšné rumunské časti v iných jazykoch: päť nadpisov pojmov slovníka, odkazy „zdroj“, správa o prázdnom stave zobrazenia kurzov, dve aria-label a názov stránky teraz nasleduje jazyk rozhrania.

- **2.3.4 (19. októbra 2026):** obsah (karty kurzov, legendy atlasu a popisky SVG, časové osi, texty kouča/príbehu/doplnkov, slovník, poznámka o právach) je teraz preložený do en, fr, es, de, it, pt, hu (100 % identifikovaného textu); atlas sa pri zmene jazyka prekreslí. Automatické preklady, neoverené rodenými hovorcami; pasáže o zdraví/bezpečnosti/financiách vyžadujú odbornú kontrolu.

- **2.2.0 (14. októbra 2026):** vyhľadávanie podľa témy (FFF.search), štítok transparentnosti a kópia .fff.json (spoločná súprava), testy; vložený súčet SHA-256 prepočítaný.

- **2.1.4 (12. októbra 2026):** verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (päta); vložený súčet SHA-256 a haš CSP prepočítané.

- **2.1.3 (11. októbra 2026, rev. 3):** osvetlenie Mesiaca zo skutočnej elongácie (Meeus, hlavné členy) namiesto interpolácie medzi fázami (overené: ≈0,1 % pri nove 10.10.2026, ≈99,8 % pri splne 26.10.2026, ≈50 % pri prvej štvrti 15.04.2024); vek Mesiaca = skutočný počet dní od posledného novu; opravený text v Kalendári cyklov (ktorý ešte hovoril o „strednom synodickom výpočte“); súčet integrity a haš CSP prepočítané.
- **2.1.2 (11. októbra 2026, rev. 2):** CSP s hašom pre skript, bez `'unsafe-inline'` (posledná inline obslužná rutina, pole kódu na zdieľanie, bola nahradená); tlačidlo „Kopírovať kód“ pri zdieľaní zoznamov; fázy Mesiaca (nov/spln) podľa Meeusových vzorcov namiesto stredného cyklu (chyba až ~20 h); počiatočná téma sleduje systémové nastavenie (svetlá/tmavá), ak ste si žiadnu nevybrali, plus podpora `prefers-contrast` a vynútených farieb; opravený kontrast vo svetlej téme; správna hierarchia nadpisov v „Kategóriách“; posuvné tabuľky možno ovládať klávesnicou. Hlavná ponuka zostáva select pod 1500 px (17 položiek sa nezmestí do jedného riadka); select je ovládateľný klávesnicou.
- **2.1.1 (11. októbra 2026):** dialógy (uvítacie okno atď.) majú prístupný názov (`aria-label` z nadpisu), takže axe-core: 0 porušení pri 1280 a 360 px; nadpis ACORDAJ je teraz `<h1>` (stránka má vždy nadpis prvej úrovne).
- Hlavná ponuka: na obrazovkách s šírkou aspoň 1500 px sa zobrazujú tlačidlá (nielen select), na priamy prístup klávesnicou/automatizáciou; pod 1500 px zostáva select.
- Nápoveda „Prvá návšteva?“ sa už nezobrazuje nad uvítacím oknom a na telefóne už neprekrýva zoznam (zobrazí sa až po zatvorení uvítania, po 3,5 s). `screenshot.png` obnovený.
- Vložený súčet SHA-256 bol po zmenách prepočítaný (kontrola integrity v Dielni prejde). Verzia a dátum v `BUILD`: 2.1.1 / 2026-10-11. Súbor má ~2,1 MB; nevyriešené: veľkosť a práva k zdrojovému zoznamu (rozhodnutie autora).

Audit: 2026-10-10; kolá 2 a 3: 2026-10-11
