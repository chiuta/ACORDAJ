# ACORDAJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 3.1.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm; origjina e listës së titujve duhet sqaruar (pëlqimi i autorit nuk është konfirmuar) · **Offline:** i plotë (pa kërkesa në rrjet)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Aplikacioni live / demo:** https://chiuta.github.io/ACORDAJ/

![ACORDAJ — pamje ekrani](screenshot.en.png)

ACORDAJ: një atlas offline, në një skedar të vetëm HTML, me 1134 kurse shpirtërore (akordime, iniciime, variante të Reiki-t…). Burime, vlerësime dhe mjete për gjykim kritik, në 8 gjuhë. Pa server, pa gjurmim, trade-free.

Një atlas offline i 1134 kurseve shpirtërore (akordime, iniciime, variante të Reiki-t dhe të tjera), të grupuara në 28 familje. Një skedar i vetëm HTML: e hapni me dy klikime, pa instalim, pa llogari, pa internet.

> **Shënim:** përmbajtje informuese/arsimore; nuk zëvendëson këshillën mjekësore, juridike apo financiare. Reiki, iniciimet, astrologjia dhe numerologjia nuk kanë vlefshmëri shkencore; aplikacioni i trajton këto tema në mënyrë kritike, si tema kulturore dhe historike.

## Burimi i të dhënave
Lista e 1134 titujve (sisteme, iniciime, akordime) vjen nga cursurispirituale.webnode.ro, e ruajtur sipas rendit dhe numërimit që gjendet atje; faqja liston vetëm tituj. Shpjegimet në aplikacion janë shkruar sipas familjes dhe temës dhe **nuk përshkruajnë përmbajtjen reale të kurseve**. Të drejtat mbi listën origjinale nuk janë verifikuar.

## Çfarë përmban
- Një fletë për çdo kurs: nga vjen, çfarë premton, çfarë mund të verifikohet
- Vlerësime në nivel familjeje (28 familje, nga 3–5 burime neutrale secila: enciklopedi, NCCIH, Stanford etj.), të shkruara brenda atlasit dhe të pavarura nga faqet e shitësve; nuk janë vlerësime të secilit kurs më vete, dhe jo të gjitha fletët individuale kanë burimet e tyre
- Atelieja: mjete studimi, gjykim kritik, krijim dhe komunitet offline
- Analiza SWOT dhe TOWS për çdo kurs dhe çdo kategori
- Ndërfaqe në 8 gjuhë: RO, EN, FR, ES, DE, IT, PT, HU
- Funksionon në telefon, tabletë dhe kompjuter (iOS, Android)

## Parime
- Pa kufij: një skedar, pa server, pa llogari
- Trade-free: pa reklama, pa gjurmim, asgjë nuk shitet
- Vlerëson, nuk rekomandon

## Kufizime
- Vlerësimet janë korniza për të menduar, jo vendime mbi kurse apo persona.
- Ndërfaqja **dhe përmbajtja** (fletët e kurseve, legjendat e atlasit, boshtet kohore, tekstet e trajnerit/historive, fjalori: pothuajse 477 000 karaktere) ofrohen në 8 gjuhët; vetëm emrat e përveçëm dhe titujt e kurseve nga burimi, notat muzikore dhe blloku dygjuhësh ro+en i të drejtave mbeten siç janë. Përkthimet e përmbajtjes janë automatike, të paverifikuara nga folës amtarë, dhe pjesët mbi shëndetin, sigurinë dhe financat (akordime, kristale, zjarr/kundalini, kirurgji psikike, "bollëk" etj.) **kërkojnë rishikim nga specialistë**; aplikacioni nuk jep këshilla mjekësore apo financiare.
- Fazat kryesore të Hënës (e re/e plotë) llogariten me formulat e Meeus-it (termat kryesorë), me saktësi të rendit të minutave (verifikuar me hënën e re të 10.10.2026 15:50 UTC dhe hënën e plotë të 26.10.2026 04:12 UTC); ndriçimi i Hënës llogaritet nga elongacioni real Diell–Hënë (të njëjtat formula të Meeus-it, termat kryesorë; devijim i rendit ~1%), ndërsa mosha e Hënës është numri real i ditëve nga hëna e fundit e re.
- Nuk është këshillë mjekësore, juridike apo financiare.

## Përdorimi
Shkarkoni `index.html` nga Releases dhe hapeni në një shfletues.
Kontrolloni integritetin: `sha256sum index.html`

## Të dhënat dhe privatësia
Verifikuar me auditim: faqja ka një CSP të rreptë (`connect-src 'none'`) dhe nuk bën kërkesa në rrjet; preferencat dhe shënimet ruhen në `localStorage`. Skripti mbrohet nga një CSP me hash (`script-src 'sha256-…'`, pa `'unsafe-inline'` për skriptet); nuk ka më trajtues inline. Ekziston një test lidhjeje që aktivizohet vetëm nga përdoruesi (butoni në seksionin "Pa kufij"), të cilin CSP duhet ta bllokojë.

**Vetë-test i qëllimshëm i CSP-së.** I vetmi kod që duket si rrjet është butoni në panelin e transparencës, që provon një `fetch` të vetëm drejt `https://example.com/` kur e shtypni. Nuk dërgon asnjë të dhënë dhe ekzekutohet vetëm me klikim; qëllimi i tij është të tregojë që CSP-ja **e bllokon** lidhjen. Është deklaruar me qëllim në `fff.config.json` (`cspSelfTest`), prandaj hyrja `example.com` në etiketën e transparencës është ai test, jo një varësi reale.

## Të drejtat dhe atribuimi
- **Burimi i listës:** 1134 titujt vijnë nga [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), të ruajtur sipas rendit dhe numërimit që gjendet atje. Titujt i përkasin burimit dhe mbajtësve të të drejtave; të drejtat mbi listën origjinale nuk janë verifikuar.
- **Projekt i pavarur:** ACORDAJ nuk është i lidhur me faqen burim dhe nuk është miratuar apo mbështetur prej saj.
- **Pjesa e autorit:** kodi dhe struktura e aplikacionit, nën licencën MIT (shih `LICENSE`). Licenca e deklaruar vlen VETËM për këtë pjesë. Licenca MIT **nuk mbulon** titujt dhe materialet e palëve të treta; të drejtat mbi to u përkasin mbajtësve të tyre.
- **Korrigjim / heqje:** nëse jeni mbajtës i të drejtave ose person i përmendur dhe dëshironi korrigjim apo heqje, shkruani te alexio@trom.tf; përgjigjemi brenda 7 ditëve.

*Të drejtat dhe atribuimi (EN).* 1134 titujt e kurseve vijnë nga [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), të ruajtur sipas rendit dhe numërimit të asaj faqeje; ato i përkasin burimit dhe mbajtësve të të drejtave. ACORDAJ është projekt i pavarur, i palidhur me atë faqe dhe i pamiratuar prej saj. Pjesa e autorit (kodi dhe struktura) është nën licencën MIT; licenca MIT nuk mbulon titujt apo materiale të tjera të palëve të treta. Mbajtësit e të drejtave ose personat e përmendur që dëshirojnë korrigjim apo heqje: shkruani te alexio@trom.tf; përgjigjemi brenda 7 ditëve.

## Origjina e listës së titujve dhe pëlqimi i autorit (2026-10-27)

1134 titujt u morën nga cursurispirituale.webnode.ro. Një brez i dukshëm nën kokën e aplikacionit (rumanisht dhe anglisht) tani e thotë këtë dhe pohon se **pëlqimi i autorit të asaj liste nuk është konfirmuar — për t'u sqaruar**. Aplikacioni nuk pretendon se ekziston pëlqim. Asgjë nuk u hoq apo u tërhoq. Blloku ekzistues "Të drejtat dhe atribuimi" (në fund) nuk ndryshon: ACORDAJ nuk është i lidhur me faqen burim, licenca MIT mbulon vetëm kodin dhe strukturën e autorit, dhe kërkesat për heqje drejtohen te alexio@trom.tf.

## Licenca
Licencë MIT për kodin dhe strukturën e aplikacionit — shih `LICENSE`. Titujt e 1134 kurseve vijnë nga cursurispirituale.webnode.ro dhe nuk janë pjesë e kësaj licence (të drejtat mbi listën nuk janë verifikuar). Tekstet në faqe u përafruan me licencën MIT në auditimin e raundit 2 (më parë përmendnin "qëllime jo-komerciale").

## Veçori të reja (v2.2.0)

- **Kërkim sipas temës në të gjithë atlasin** (butoni 🔎 pranë "Rastësisht", FFF.search): kërkon në titull, familje, lloj praktike, veçori dhe shënimet e temave të 1134 kurseve, tolerant ndaj diakritikëve, gabimeve të vogla dhe formave të fjalëve, me rezultate të renditura dhe kalim të drejtpërdrejtë te fleta. Lokal, pa AI dhe pa rrjet. Nuk kërkon në shpjegimet e përgjithshme të familjes dhe nuk përshkruan përmbajtjen reale të kurseve (faqja burim liston vetëm tituj). Kërkimi ekzistues në listë mbetet i pandryshuar.
- **Etiketa e transparencës dhe kopja .fff.json** (kit i përbashkët: core, label, bundle, search): klikoni mbi `v 2.2.0 · 2026-10-14` në fund; shfaq rrjetin (0 kërkesa), çelësat e ruajtur dhe lejon eksportin/importin (opsionalisht të enkriptuar me fjalëkalim) të progresit dhe të të preferuarve nga `localStorage`. Mekanizmat ekzistues të kopjeve rezervë te "Të dhënat" mbeten.
- Shuma e ngulitur SHA-256 (kontrolli i integritetit në Atelie) u rillogarit; kodi i ri ndodhet në një skript të veçantë, dhe hash-et e CSP-së u rillogaritën. `BUILD` = 2.2.0 / 2026-10-14.
- Tekstet e reja janë në ro, en, fr, it, es, pt, hu, de; përkthimet fr/it/es/pt/hu/de janë automatike dhe të paverifikuara nga folës amtarë.
- Teste: `tests/fff-r8.test.mjs` (rrjeti i bllokuar, 1280 dhe 360 px, axe 0 shkelje me dialogun hapur, integriteti, të preferuarit në kopje).

## Historiku / Changelog
- **2.3.10 — 2026-10-22:** Pesha: faqja bie nga 8,2 MB në 1,9 MB. Fjalori i ndërfaqes (6 270 rreshta × 8 gjuhë, 6,3 MB) u zhvendos te `i18n/keys.js` plus një skedar për gjuhë, i ngarkuar sipas kërkesës (rumanishtja nuk ngarkon asgjë; një gjuhë tjetër ngarkon keys + anglishten + atë të zgjedhurën); service worker i ruan dhe, kur është i lirë, faqja ngarkon pjesën tjetër në sfond (përmes etiketave script; anashkalohet me Save-Data / lidhje të ngadalta), kështu ndërrimi i gjuhës funksionon edhe offline; nëse një paketë nuk është e disponueshme shfaqet një njoftim dhe teksti mbetet rumanisht. CSP: u shtua `script-src 'self'` për këto skedarë (`connect-src` mbetet `'none'`). Hash-i i ngulitur i integritetit (EMBED_SHA) u rillogarit dhe diagnostikimi nuk i numëron më paketat si kërkesa të jashtme. Test i ri: `tests/lazy.test.mjs`.

- 2.3.9 — 2026-10-22: fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit
- 2.3.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking
- **2.3.7 (22 tetor 2026):** Kërkimi semantik (≈ sipas kuptimit) nuk dështon më me fjalë si "constructor"; një H1 për faqe; service worker dhe manifest real (funksionon offline dhe mund të instalohet përmes https); alert/confirm/prompt të shfletuesit u zëvendësuan me dialogë të vet të përkthyer në 8 gjuhë; eksportet CSV vendosin apostrof para qelizave që duken si formula; tekst minimal 12 px; meta description.
- **2.3.6 (22 tetor 2026):** Fletët e kurseve nuk mbeten më rumanisht në gjuhë të tjera: butonat (Lexo/Krahaso/Ruaj), "Rreth temës", "Paraqitja grafike", këshillat (tooltip) dhe i gjithë teksti tjetër i ndërfaqes së fletës tani përkthehen në të 8 gjuhët (fjalor i plotë për it/es/pt/hu plus vargje me shabllon). Titujt dhe përmbajtja e kurseve mbeten në gjuhën origjinale.
- **2.3.5 (22 tetor 2026):** U përkthyen pjesët e mbetura rumanisht në gjuhë të tjera: pesë tituj termash të fjalorit, lidhjet "burimi", mesazhi i gjendjes boshe të pamjes së kurseve, dy aria-label, dhe titulli i faqes tani ndjek gjuhën e ndërfaqes.

- **2.3.4 (19 tetor 2026):** përmbajtja (fletët e kurseve, legjendat e atlasit dhe etiketat SVG, boshtet kohore, tekstet e trajnerit/historive/shtesave, fjalori, shënimi i të drejtave) tani përkthehet në en, fr, es, de, it, pt, hu (100% e tekstit të identifikuar); atlasi ripikturohet kur ndryshon gjuha. Përkthime automatike, të paverifikuara nga folës amtarë; pjesët mbi shëndetin/sigurinë/financat kërkojnë rishikim nga specialistë.

- **2.2.0 (14 tetor 2026):** kërkim sipas temës (FFF.search), etiketa e transparencës dhe kopja .fff.json (kit i përbashkët), teste; shuma e ngulitur SHA-256 u rillogarit.

- **2.1.4 (12 tetor 2026):** versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fundi i faqes); shuma e ngulitur SHA-256 dhe hash-i i CSP-së u rillogaritën.

- **2.1.3 (11 tetor 2026, rev. 3):** ndriçimi i Hënës nga elongacioni real (Meeus, termat kryesorë) në vend të interpolimit mes fazave (verifikuar: ≈0,1% në hënën e re të 10.10.2026, ≈99,8% në hënën e plotë të 26.10.2026, ≈50% në çerekun e parë të 15.04.2024); mosha e Hënës = ditët reale nga hëna e fundit e re; teksti në Kalendarin e Cikleve (që fliste ende për "llogaritje mesatare-sinodike") u korrigjua; shuma e integritetit dhe hash-i i CSP-së u rillogaritën.
- **2.1.2 (11 tetor 2026, rev. 2):** CSP me hash për skriptin, pa `'unsafe-inline'` (trajtuesi i fundit inline, fusha e kodit të ndarjes, u zëvendësua); butoni "Kopjo kodin" kur ndahen lista; fazat e Hënës (e re/e plotë) me formulat e Meeus-it, në vend të ciklit mesatar (gabim deri në ~20 orë); tema fillestare ndjek preferencën e sistemit (e çelët/e errët) kur nuk keni zgjedhur një, plus mbështetje për `prefers-contrast` dhe ngjyra të detyruara; kontrasti u rregullua në temën e çelët; hierarki e saktë e titujve te "Kategoritë"; tabelat me rrëshqitje mund të navigohen me tastierë. Menuja kryesore mbetet select nën 1500 px (17 zëra nuk hyjnë në një rresht); select-i është i aksesueshëm me tastierë.
- **2.1.1 (11 tetor 2026):** dialogët (dritarja e mirëseardhjes etj.) kanë emër të aksesueshëm (`aria-label` nga titulli), kështu axe-core: 0 shkelje në 1280 dhe 360 px; titulli ACORDAJ tani është `<h1>` (faqja ka gjithmonë një titull të nivelit 1).
- Menuja kryesore: në ekrane prej të paktën 1500 px shfaqen butonat (jo vetëm select-i), për akses të drejtpërdrejtë me tastierë/automatizim; nën 1500 px mbetet select-i.
- Sugjerimi "Vizita e parë?" nuk shfaqet më mbi dritaren e mirëseardhjes dhe nuk mbulon më listën në telefon (shfaqet vetëm pasi mirëseardhja është mbyllur, 3,5 s). `screenshot.png` u rinovua.
- Shuma e ngulitur SHA-256 u rillogarit pas ndryshimeve (kontrolli i integritetit në Atelie kalon). Versioni dhe data te `BUILD`: 2.1.1 / 2026-10-11. Skedari është ~2,1 MB; e pazgjidhur: madhësia dhe të drejtat mbi listën burim (vendim i autorit).

Auditim: 2026-10-10; raundet 2 dhe 3: 2026-10-11
