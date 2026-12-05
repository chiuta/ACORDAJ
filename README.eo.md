# ACORDAJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 3.1.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila; la origino de la titolaro bezonas klarigon (konsento de la aŭtoro ne konfirmita) · **Senrete:** kompleta (neniu reta peto)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Viva apliko / demo:** https://chiuta.github.io/ACORDAJ/

![ACORDAJ — ekrankopio](screenshot.en.png)

ACORDAJ: senreta atlaso, en unu sola HTML-dosiero, de 1134 spiritaj kursoj (agordoj, iniciatoj, variaĵoj de Reiki…). Fontoj, taksoj kaj iloj de diskernado, en 8 lingvoj. Sen servilo, sen spurado, trade-free.

Senreta atlaso de la 1134 spiritaj kursoj (agordoj, iniciatoj, variaĵoj de Reiki kaj aliaj), grupigitaj en 28 familiojn. Unu sola HTML-dosiero: oni malfermas ĝin per duobla klako, sen instalo, sen konto, sen interreto.

> **Noto:** informa/eduka enhavo; ĝi ne anstataŭas medicinan, juran aŭ financan konsilon. Reiki, iniciatoj, astrologio kaj numerologio ne havas sciencan validigon; la apliko traktas tiujn temojn kritike, kiel kulturajn kaj historiajn temojn.

## Fonto de la datumoj
La listo de la 1134 titoloj (sistemoj, iniciatoj, agordoj) venas de cursurispirituale.webnode.ro, konservita laŭ la ordo kaj numerado trovitaj tie; la retejo listigas nur titolojn. La klarigoj en la apliko estas verkitaj laŭ familio kaj temo kaj **ne priskribas la realan enhavon de la kursoj**. La rajtoj super la originala listo ne estis kontrolitaj.

## Kion ĝi enhavas
- Folio por ĉiu kurso: de kie ĝi venas, kio estas promesata, kio povas esti kontrolata
- Taksoj je la nivelo de familioj (28 familioj, po 3–5 neŭtralaj fontoj: enciklopedioj, NCCIH, Stanford ktp.), verkitaj ene de la atlaso kaj sendependaj de la retejoj de la vendistoj; ili ne estas taksoj de ĉiu kurso aparte, kaj ne ĉiuj apartaj folioj havas proprajn fontojn
- Laborejo: studiloj, kritika diskernado, kreado kaj senreta komunumo
- SWOT- kaj TOWS-analizoj por ĉiu kurso kaj ĉiu kategorio
- Interfaco en 8 lingvoj: RO, EN, FR, ES, DE, IT, PT, HU
- Funkcias en telefono, tabulkomputilo kaj labortablo (iOS, Android)

## Principoj
- Sen limoj: unu dosiero, sen servilo, sen konto
- Trade-free: sen reklamoj, sen spurado, nenio estas vendata
- Ĝi taksas, ne rekomendas

## Limoj
- La taksoj estas kadroj por pensado, ne juĝoj pri kursoj aŭ personoj.
- La interfaco **kaj la enhavo** (kursofolioj, legendoj de la atlaso, templinioj, tekstoj de trejnisto/rakontoj, glosaro: preskaŭ 477 000 signoj) disponeblas en la 8 lingvoj; nur propraj nomoj kaj kurstitoloj el la fonto, muzikaj notoj kaj la dulingva ro+en bloko pri rajtoj restas senŝanĝaj. La tradukoj de la enhavo estas aŭtomataj, ne kontrolitaj de denaskaj parolantoj, kaj la pasaĵoj pri sano, sekureco kaj financoj (agordoj, kristaloj, fajro/kundalini, psika kirurgio, "abundo" ktp.) **bezonas fakan kontrolon**; la apliko ne donas medicinan nek financan konsilon.
- La ĉefaj fazoj de la Luno (nova/plena) estas komputataj per la formuloj de Meeus (ĉefaj termoj), kun precizeco de la ordo de minutoj (kontrolita per la nova luno de 10.10.2026 15:50 UTC kaj la plena luno de 26.10.2026 04:12 UTC); la lumigo de la Luno estas komputata el la reala elongacio Suno–Luno (samaj formuloj de Meeus, ĉefaj termoj; devio de la ordo de ~1%), kaj la aĝo de la Luno estas la reala nombro de tagoj ekde la lasta nova luno.
- Ĝi ne estas medicina, jura aŭ financa konsilo.

## Uzo
Elŝutu `index.html` el Releases kaj malfermu ĝin en retumilo.
Kontrolu integrecon: `sha256sum index.html`

## Datumoj kaj privateco
Kontrolite per revizio: la paĝo havas striktan CSP (`connect-src 'none'`) kaj faras neniujn retajn petojn; preferoj kaj notoj estas konservataj en `localStorage`. La skripto estas protektita per CSP kun haŝo (`script-src 'sha256-…'`, sen `'unsafe-inline'` por skriptoj); ne plu ekzistas inline-traktiloj. Ekzistas konekta testo ekigata nur de la uzanto (la butono en la sekcio "Sen limoj"), kiun la CSP devus bloki.

**Intenca CSP-mem-testo.** La nura kodo aspektanta kiel reta estas la butono en la travidebla panelo, kiu provas unu `fetch` al `https://example.com/` kiam vi premas ĝin. Ĝi sendas neniujn datumojn kaj funkcias nur per klako; ĝia celo estas montri, ke la CSP **blokas** la konekton. Ĝi estas intence deklarita en `fff.config.json` (`cspSelfTest`), do la ero `example.com` en la travidebla etikedo estas tiu testo, ne reala dependeco.

## Rajtoj kaj atribuo
- **Fonto de la listo:** la 1134 titoloj venas de [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), konservitaj laŭ la ordo kaj numerado trovitaj tie. La titoloj apartenas al la fonto kaj al iliaj rajtoposedantoj; la rajtoj super la originala listo ne estis kontrolitaj.
- **Sendependa projekto:** ACORDAJ ne estas ligita kun la fontoretejo kaj ne estas aprobita nek subtenata de ĝi.
- **Parto de la aŭtoro:** la kodo kaj strukturo de la apliko, sub la licenco MIT (vidu `LICENSE`). La deklarita licenco validas NUR por tiu parto. La licenco MIT **ne kovras** la titolojn kaj trapartiajn materialojn; la rajtoj super ili apartenas al iliaj posedantoj.
- **Korekto / forigo:** se vi estas rajtoposedanto aŭ menciita persono kaj deziras korekton aŭ forigon, skribu al alexio@trom.tf; ni respondas ene de 7 tagoj.

*Rajtoj kaj atribuo (EN).* La 1134 kurstitoloj venas de [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), konservitaj laŭ la ordo kaj numerado de tiu retejo; ili apartenas al la fonto kaj al iliaj rajtoposedantoj. ACORDAJ estas sendependa projekto, nek ligita kun tiu retejo nek aprobita de ĝi. La parto de la aŭtoro (kodo kaj strukturo) estas sub la licenco MIT; la licenco MIT ne kovras la titolojn nek alian trapartian materialon. Rajtoposedantoj aŭ menciitaj personoj, kiuj deziras korekton aŭ forigon: skribu al alexio@trom.tf; ni respondas ene de 7 tagoj.

## Origino de la titolaro kaj konsento de la aŭtoro (2026-10-27)

La 1134 titoloj estis prenitaj el cursurispirituale.webnode.ro. Videbla bendo sub la kapo de la apliko (rumane kaj angle) nun tion diras kaj deklaras, ke **la konsento de la aŭtoro de tiu listo ne estas konfirmita — por klarigi**. La apliko ne asertas, ke konsento ekzistas. Nenio estis forigita nek retirita. La ekzistanta bloko "Rajtoj kaj atribuo" (piedo) restas senŝanĝa: ACORDAJ ne estas ligita kun la fontoretejo, la licenco MIT kovras nur la kodon kaj strukturon de la aŭtoro, kaj petoj pri forigo iras al alexio@trom.tf.

## Licenco
Licenco MIT por la kodo kaj strukturo de la apliko — vidu `LICENSE`. La titoloj de la 1134 kursoj venas de cursurispirituale.webnode.ro kaj ne estas parto de tiu ĉi licenco (la rajtoj super la listo ne estis kontrolitaj). La tekstoj en la paĝo estis akordigitaj kun la licenco MIT en la revizio de ronda 2 (antaŭe ili mencias "nekomercajn celojn").

## Novaj funkcioj (v2.2.0)

- **Serĉo laŭ temo tra la tuta atlaso** (la butono 🔎 apud "Hazarde", FFF.search): serĉas en la titolo, familioj, speco de praktiko, apartaĵoj kaj la temaj notoj de la 1134 kursoj, toleranta al diakritaj signoj, etaj eraroj kaj vortformoj, kun rangigitaj rezultoj kaj rekta salto al la folio. Loka, sen AI kaj sen reto. Ĝi ne serĉas en la ĝeneralaj klarigoj de la familio kaj ne priskribas la realan enhavon de la kursoj (la fontoretejo listigas nur titolojn). La ekzistanta serĉo en la listo restas senŝanĝa.
- **Travidebla etikedo kaj kopio .fff.json** (komuna ilaro: core, label, bundle, search): klaku sur `v 2.2.0 · 2026-10-14` en la piedo; ĝi montras la reton (0 petoj), la konservitajn ŝlosilojn kaj permesas eksporton/importon (laŭvole ĉifritan per pasvorto) de progreso kaj ŝatolisto el `localStorage`. La ekzistantaj rezervkopiaj mekanismoj en "Datumoj" restas.
- La enkonstruita SHA-256-sumo (la kontrolo de integreco en la Laborejo) estis rekalkulita; la nova kodo troviĝas en aparta skripto, kaj la CSP-haŝoj estis rekalkulitaj. `BUILD` = 2.2.0 / 2026-10-14.
- La novaj tekstoj estas en ro, en, fr, it, es, pt, hu, de; la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.
- Testoj: `tests/fff-r8.test.mjs` (reto blokita, 1280 kaj 360 px, axe 0 malrespektoj kun la dialogo malfermita, integreco, ŝatolisto en la kopio).

## Historio / Changelog
- **2.3.10 — 2026-10-22:** Pezo: la paĝo falas de 8,2 MB al 1,9 MB. La interfaca vortaro (6 270 vicoj × 8 lingvoj, 6,3 MB) translokiĝis al `i18n/keys.js` plus unu dosiero por lingvo, ŝargitaj laŭbezone (la rumana ŝargas nenion; alia lingvo ŝargas keys + anglan + la elektitan); la service worker kaŝmemoras ilin kaj, kiam senokupa, la paĝo ŝargas la reston en la fono (per script-etikedoj; preterlasite kun Save-Data / malrapidaj konektoj), tiel ke lingvoŝanĝo funkcias ankaŭ senrete; se pako ne disponeblas, aperas sciigo kaj la teksto restas rumana. CSP: aldonita `script-src 'self'` por tiuj dosieroj (`connect-src` restas `'none'`). La enkonstruita haŝo de integreco (EMBED_SHA) estis rekalkulita kaj la diagnozo ne plu kalkulas la pakojn kiel eksterajn petojn. Nova testo: `tests/lazy.test.mjs`.

- 2.3.9 — 2026-10-22: fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando
- 2.3.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking
- **2.3.7 (22 oktobro 2026):** La semantika (≈ laŭ senco) serĉo ne plu malsukcesas ĉe vortoj kiel "constructor"; unu H1 por paĝo; reala service worker kaj manifesto (funkcias senrete kaj povas esti instalita per https); la alert/confirm/prompt de la retumilo anstataŭitaj per propraj dialogoj tradukitaj en la 8 lingvojn; CSV-eksportoj prefiksas per apostrofo ĉelojn similajn al formuloj; minimume 12 px teksto; meta description.
- **2.3.6 (22 oktobro 2026):** Kursofolioj ne plu restas rumanaj en aliaj lingvoj: butonoj (Legi/Kompari/Konservi), "Pri la temo", "Grafika prezento", ŝprucindikoj (tooltip) kaj ĉiu alia interfaca teksto de la folio nun estas tradukitaj en ĉiuj 8 lingvoj (kompleta vortaro por it/es/pt/hu plus ŝablonaj ĉenoj). Kurstitoloj kaj kursenhavo restas en la originala lingvo.
- **2.3.5 (22 oktobro 2026):** Tradukitaj la restantaj rumanaj pecoj en aliaj lingvoj: kvin glosaraj terminaj titoloj, la ligoj "fonto", la mesaĝo de malplena stato de la kurso-vido, du aria-label, kaj la paĝa titolo nun sekvas la interfacan lingvon.

- **2.3.4 (19 oktobro 2026):** la enhavo (kursofolioj, legendoj de la atlaso kaj SVG-etikedoj, templinioj, tekstoj de trejnisto/rakonto/aldonoj, glosaro, noto pri rajtoj) nun estas tradukita en en, fr, es, de, it, pt, hu (100% de la identigita teksto); la atlaso estas replotita kiam la lingvo ŝanĝiĝas. Aŭtomataj tradukoj, ne kontrolitaj de denaskaj parolantoj; la pasaĵoj pri sano/sekureco/financoj bezonas fakan kontrolon.

- **2.2.0 (14 oktobro 2026):** serĉo laŭ temo (FFF.search), travidebla etikedo kaj kopio .fff.json (komuna ilaro), testoj; la enkonstruita SHA-256-sumo rekalkulita.

- **2.1.4 (12 oktobro 2026):** la versio kaj dato de la lasta ĝisdatigo estas montrataj en la apliko (piedo); la enkonstruita SHA-256-sumo kaj la CSP-haŝo rekalkulitaj.

- **2.1.3 (11 oktobro 2026, rev. 3):** la lumigo de la Luno el la reala elongacio (Meeus, ĉefaj termoj) anstataŭ interpolado inter fazoj (kontrolite: ≈0,1% ĉe la nova luno de 10.10.2026, ≈99,8% ĉe la plena luno de 26.10.2026, ≈50% ĉe la unua kvaronluno de 15.04.2024); aĝo de la Luno = realaj tagoj ekde la lasta nova luno; la teksto en la Kalendaro de Cikloj (kiu ankoraŭ parolis pri "meza-sinoda kalkulo") korektita; la integreca sumo kaj la CSP-haŝo rekalkulitaj.
- **2.1.2 (11 oktobro 2026, rev. 2):** CSP kun haŝo por la skripto, sen `'unsafe-inline'` (la lasta inline-traktilo, la kampo de la komunig-kodo, estis anstataŭita); butono "Kopii kodon" dum komunigo de listoj; la fazoj de la Luno (nova/plena) per la formuloj de Meeus, anstataŭ la meza ciklo (eraro ĝis ~20 h); la komenca temo sekvas la sisteman preferon (hela/malhela) kiam vi ne elektis, plus subteno de `prefers-contrast` kaj perfortaj koloroj; kontrasto korektita en la hela temo; ĝusta hierarkio de titoloj en "Kategorioj"; ŝovaj tabeloj povas esti navigataj per klavaro. La ĉefa menuo restas select sub 1500 px (17 eroj ne sufiĉe enmetiĝas en unu vicon); la select estas atingebla per klavaro.
- **2.1.1 (11 oktobro 2026):** la dialogoj (bonvena fenestro ktp.) havas alireblan nomon (`aria-label` el la titolo), tiel ke axe-core: 0 malrespektoj ĉe 1280 kaj 360 px; la titolo ACORDAJ nun estas `<h1>` (la paĝo ĉiam havas titolon de nivelo 1).
- Ĉefa menuo: sur ekranoj de almenaŭ 1500 px la butonoj estas montrataj (ne nur la select), por rekta aliro per klavaro/aŭtomatigo; sub 1500 px restas la select.
- La sugesto "Unua vizito?" ne plu aperas super la bonvena fenestro kaj ne plu kovras la liston en la telefono (ĝi aperas nur post kiam la bonveno estis fermita, 3,5 s). `screenshot.png` renovigita.
- La enkonstruita SHA-256-sumo estis rekalkulita post la ŝanĝoj (la kontrolo de integreco en la Laborejo sukcesas). Versio kaj dato en `BUILD`: 2.1.1 / 2026-10-11. La dosiero estas ~2,1 MB; nesolvite: la grando kaj la rajtoj super la fonta listo (decido de la aŭtoro).

Revizio: 2026-10-10; rondoj 2 kaj 3: 2026-10-11
