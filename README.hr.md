# ACORDAJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 3.1.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilno; podrijetlo popisa naslova treba razjasniti (pristanak autora nije potvrđen) · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Aplikacija uživo / demo:** https://chiuta.github.io/ACORDAJ/

![ACORDAJ — snimka zaslona](screenshot.en.png)

ACORDAJ: atlas izvan mreže, u jednoj HTML datoteci, s 1134 duhovna tečaja (ugađanja, inicijacije, varijante reikija…). Izvori, procjene i alati za razlučivanje, na 8 jezika. Bez poslužitelja, bez praćenja, bez trgovine (trade-free).

Atlas izvan mreže s 1134 duhovna tečaja (ugađanja, inicijacije, varijante reikija i drugo), razvrstanih u 28 obitelji. Jedna HTML datoteka: otvarate je dvostrukim klikom, bez instalacije, bez računa, bez interneta.

> **Napomena:** informativan/obrazovni sadržaj; ne zamjenjuje medicinski, pravni ili financijski savjet. Reiki, inicijacije, astrologija i numerologija nemaju znanstvenu potvrdu; aplikacija ove teme obrađuje kritički, kao kulturne i povijesne teme.

## Izvor podataka
Popis od 1134 naslova (sustavi, inicijacije, ugađanja) potječe s cursurispirituale.webnode.ro, zadržan u redoslijedu i numeraciji koje se tamo nalaze; stranica navodi samo naslove. Objašnjenja u aplikaciji napisana su po obitelji i temi i **ne opisuju stvarni sadržaj tečajeva**. Prava na izvorni popis nisu provjerena.

## Što sadrži
- List za svaki tečaj: odakle dolazi, što se obećava, što se može provjeriti
- Procjene na razini obitelji (28 obitelji, po 3–5 neutralnih izvora: enciklopedije, NCCIH, Stanford itd.), napisane unutar atlasa i neovisne o web-stranicama prodavača; to nisu procjene pojedinačnih tečajeva, a ne raspolažu svi pojedinačni listovi vlastitim izvorima
- Radionica: alati za učenje, kritičko razlučivanje, stvaranje i zajednica izvan mreže
- SWOT i TOWS analize za svaki tečaj i svaku kategoriju
- Sučelje na 8 jezika: RO, EN, FR, ES, DE, IT, PT, HU
- Radi na telefonu, tabletu i stolnom računalu (iOS, Android)

## Načela
- Bez granica: jedna datoteka, bez poslužitelja, bez računa
- Trade-free: bez oglasa, bez praćenja, ništa se ne prodaje
- Procjenjuje, ne preporučuje

## Ograničenja
- Procjene su okviri za razmišljanje, a ne presude o tečajevima ili osobama.
- Sučelje **i sadržaj** (listovi tečajeva, legende atlasa, vremenske crte, tekstovi trenera/priče, pojmovnik: gotovo 477 000 znakova) dostupni su na 8 jezika; samo vlastita imena i naslovi tečajeva iz izvora, glazbene note i dvojezični ro+en blok o pravima ostaju kakvi jesu. Prijevodi sadržaja su strojni, nisu ih provjerili izvorni govornici, a odlomci o zdravlju, sigurnosti i financijama (ugađanja, kristali, vatra/kundalini, psihička kirurgija, „obilje” itd.) **zahtijevaju stručnu provjeru**; aplikacija ne daje medicinske ni financijske savjete.
- Glavne mjesečeve mijene (mlađak/uštap) izračunavaju se Meeusovim formulama (glavni članovi), s točnošću reda veličine minuta (provjereno na mlađaku 10. 10. 2026. u 15:50 UTC i uštapu 26. 10. 2026. u 04:12 UTC); osvijetljenost Mjeseca izračunava se iz stvarne elongacije Sunce–Mjesec (iste Meeusove formule, glavni članovi; odstupanje reda veličine ~1 %), a starost Mjeseca je stvarni broj dana od posljednjeg mlađaka.
- Nije medicinski, pravni ni financijski savjet.

## Uporaba
Preuzmite `index.html` iz Releases i otvorite ga u pregledniku.
Provjera cjelovitosti: `sha256sum index.html`

## Podaci i privatnost
Provjereno revizijom: stranica ima strogi CSP (`connect-src 'none'`) i ne šalje nikakve mrežne zahtjeve; postavke i bilješke čuvaju se u `localStorage`. Skripta je zaštićena CSP-om s hashom (`script-src 'sha256-…'`, bez `'unsafe-inline'` za skripte); više nema inline rukovatelja događajima. Postoji test povezivosti koji pokreće isključivo korisnik (gumb u odjeljku „Bez granica”), a CSP bi ga trebao blokirati.

**Namjerni CSP samotest.** Jedini kôd koji izgleda kao mrežni jest gumb u ploči transparentnosti koji pritiskom pokušava jedan `fetch` na `https://example.com/`. Ne šalje nikakve podatke i pokreće se samo klikom; njegova je svrha pokazati da CSP **blokira** vezu. Namjerno je deklariran u `fff.config.json` (`cspSelfTest`), pa je stavka `example.com` u oznaci transparentnosti taj test, a ne stvarna ovisnost.

## Prava i atribucija
- **Izvor popisa:** 1134 naslova potječe s [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), zadržanih u redoslijedu i numeraciji koje se tamo nalaze. Naslovi pripadaju izvoru i njihovim nositeljima prava; prava na izvorni popis nisu provjerena.
- **Neovisan projekt:** ACORDAJ nije povezan s izvornom stranicom niti ga ona odobrava ili podupire.
- **Autorov dio:** kôd i struktura aplikacije, pod licencijom MIT (vidi `LICENSE`). Navedena licencija vrijedi SAMO za taj dio. Licencija MIT **ne** obuhvaća naslove i materijale trećih strana; prava na njih pripadaju njihovim nositeljima.
- **Ispravak / uklanjanje:** ako ste nositelj prava ili spomenuta osoba i želite ispravak ili uklanjanje, pišite na alexio@trom.tf; odgovaramo u roku od 7 dana.

*Prava i atribucija (HR).* 1134 naslova tečajeva potječe s [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), zadržanih u redoslijedu i numeraciji te stranice; pripadaju izvoru i njihovim nositeljima prava. ACORDAJ je neovisan projekt, nije povezan s tom stranicom niti ga ona podupire. Autorov dio (kôd i struktura) je pod licencijom MIT; licencija MIT ne obuhvaća naslove ni drugi materijal trećih strana. Nositelji prava ili spomenute osobe koje žele ispravak ili uklanjanje: pišite na alexio@trom.tf; odgovaramo u roku od 7 dana.

## Podrijetlo popisa naslova i pristanak autora (2026-10-27)

1134 naslova preuzeta su s cursurispirituale.webnode.ro. Vidljiv pojas ispod zaglavlja aplikacije (na rumunjskom i engleskom) to sada navodi te kaže da **pristanak autora tog popisa nije potvrđen — treba ga razjasniti**. Aplikacija ne tvrdi da pristanak postoji. Ništa nije uklonjeno ni povučeno. Postojeći blok „Prava i atribucija” (podnožje) nepromijenjen je: ACORDAJ nije povezan s izvornom stranicom, licencija MIT obuhvaća samo autorov kôd i strukturu, a zahtjevi za uklanjanje šalju se na alexio@trom.tf.

## Licencija
Licencija MIT za kôd i strukturu aplikacije — vidi `LICENSE`. Naslovi 1134 tečaja potječu s cursurispirituale.webnode.ro i nisu dio ove licencije (prava na popis nisu provjerena). Tekstovi na stranici usklađeni su s licencijom MIT u reviziji 2. kruga (ranije su spominjali „nekomercijalne svrhe”).

## Novosti (v2.2.0)

- **Pretraživanje po temi kroz cijeli atlas** (gumb 🔎 pokraj „Nasumično”, FFF.search): pretražuje naslov, obitelji, vrstu prakse, osobitosti i bilješke o temi 1134 tečaja, tolerantno prema dijakritičkim znakovima, sitnim pogreškama i oblicima riječi, s rangiranim rezultatima i izravnim skokom na list. Lokalno, bez umjetne inteligencije i bez mreže. Ne pretražuje opća objašnjenja obitelji i ne opisuje stvarni sadržaj tečajeva (izvorna stranica navodi samo naslove). Postojeće pretraživanje u popisu ostaje nepromijenjeno.
- **Oznaka transparentnosti i kopija .fff.json** (zajednički komplet: core, label, bundle, search): kliknite na `v 2.2.0 · 2026-10-14` u podnožju; prikazuje mrežu (0 zahtjeva), pohranjene ključeve i omogućuje izvoz/uvoz (po želji šifriran lozinkom) napretka i favorita iz `localStorage`. Postojeći mehanizmi sigurnosne kopije u „Podaci” ostaju.
- Ugrađeni SHA-256 zbroj (provjera cjelovitosti u Radionici) ponovno je izračunat; novi kôd nalazi se u zasebnoj skripti, a CSP hashevi ponovno su izračunati. `BUILD` = 2.2.0 / 2026-10-14.
- Novi su tekstovi na ro, en, fr, it, es, pt, hu, de; prijevodi na fr/it/es/pt/hu/de su strojni i nisu ih provjerili izvorni govornici.
- Testovi: `tests/fff-r8.test.mjs` (mreža blokirana, 1280 i 360 px, axe 0 povreda s otvorenim dijalogom, cjelovitost, favoriti u kopiji).

## Povijest / Dnevnik promjena
- **2.3.10 — 2026-10-22:** Težina: stranica se smanjuje s 8,2 MB na 1,9 MB. Rječnik sučelja (6 270 redaka × 8 jezika, 6,3 MB) premješten je u `i18n/keys.js` plus jednu datoteku po jeziku, učitavanu na zahtjev (rumunjski ne učitava ništa; drugi jezik učitava ključeve + engleski + odabrani); service worker ih sprema u predmemoriju, a kad miruje, stranica u pozadini učitava ostatak (putem script oznaka; preskače se uz Save-Data / spore veze), pa promjena jezika radi i izvan mreže; ako paket nije dostupan, prikazuje se obavijest, a tekst ostaje na rumunjskom. CSP: dodan `script-src 'self'` za te datoteke (`connect-src` ostaje `'none'`). Ugrađeni hash cjelovitosti (EMBED_SHA) ponovno je izračunat, a dijagnostika više ne broji pakete kao vanjske zahtjeve. Novi test: `tests/lazy.test.mjs`.

- 2.3.9 — 2026-10-22: fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta
- 2.3.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga
- **2.3.7 (22. listopada 2026.):** Semantičko (≈ značenjsko) pretraživanje više ne zakazuje na riječima poput „constructor”; jedan H1 po stranici; pravi service worker i manifest (radi izvan mreže i može se instalirati preko https-a); preglednikovi alert/confirm/prompt zamijenjeni vlastitim dijalozima prevedenima na 8 jezika; CSV izvozi ispred ćelija nalik formulama stavljaju apostrof; najmanji tekst 12 px; meta opis.
- **2.3.6 (22. listopada 2026.):** Listovi tečajeva više ne ostaju na rumunjskom u drugim jezicima: gumbi (Čitaj/Usporedi/Spremi), „O temi”, „Grafički prikaz”, opisi alata i sav ostali tekst sučelja lista sada su prevedeni na svih 8 jezika (potpun rječnik za it/es/pt/hu plus predlošci nizova). Naslovi i sadržaj tečajeva ostaju na izvornom jeziku.
- **2.3.5 (22. listopada 2026.):** Prevedeni preostali rumunjski dijelovi u drugim jezicima: pet naslova pojmova u pojmovniku, poveznice „izvor”, poruka praznog stanja prikaza tečajeva, dvije aria-labels oznake, a naslov stranice sada prati jezik sučelja.

- **2.3.4 (19. listopada 2026.):** sadržaj (listovi tečajeva, legende atlasa i SVG oznake, vremenske crte, tekstovi trenera/priče/dodataka, pojmovnik, napomena o pravima) sada je preveden na en, fr, es, de, it, pt, hu (100 % utvrđenog teksta); atlas se ponovno crta pri promjeni jezika. Strojni prijevodi, nisu ih provjerili izvorni govornici; odlomci o zdravlju/sigurnosti/financijama zahtijevaju stručnu provjeru.

- **2.2.0 (14. listopada 2026.):** pretraživanje po temi (FFF.search), oznaka transparentnosti i kopija .fff.json (zajednički komplet), testovi; ugrađeni SHA-256 zbroj ponovno izračunat.

- **2.1.4 (12. listopada 2026.):** verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (podnožje); ugrađeni SHA-256 zbroj i CSP hash ponovno su izračunati.

- **2.1.3 (11. listopada 2026., rev. 3):** osvijetljenost Mjeseca iz stvarne elongacije (Meeus, glavni članovi) umjesto interpolacije između mijena (provjereno: ≈0,1 % pri mlađaku 10. 10. 2026., ≈99,8 % pri uštapu 26. 10. 2026., ≈50 % pri prvoj četvrti 15. 4. 2024.); starost Mjeseca = stvarni dani od posljednjeg mlađaka; ispravljen tekst u Kalendaru ciklusa (koji je još govorio o „srednjem sinodičkom izračunu”); zbroj cjelovitosti i CSP hash ponovno izračunati.
- **2.1.2 (11. listopada 2026., rev. 2):** CSP s hashom za skriptu, bez `'unsafe-inline'` (posljednji inline rukovatelj, polje koda za dijeljenje, zamijenjen je); gumb „Kopiraj kôd” pri dijeljenju popisa; mjesečeve mijene (mlađak/uštap) Meeusovim formulama umjesto srednjeg ciklusa (pogreška do ~20 h); početna tema prati postavku sustava (svijetla/tamna) kad niste odabrali nijednu, uz podršku za `prefers-contrast` i prisilne boje; ispravljen kontrast u svijetloj temi; ispravna hijerarhija naslova u „Kategorijama”; pomične tablice mogu se kretati tipkovnicom. Glavni izbornik ostaje select ispod 1500 px (17 stavki ne stane u jedan red); select je dostupan tipkovnicom.
- **2.1.1 (11. listopada 2026.):** dijalozi (uvodni prozor itd.) imaju pristupačan naziv (`aria-label` iz naslova), pa axe-core: 0 povreda pri 1280 i 360 px; naslov ACORDAJ sada je `<h1>` (stranica uvijek ima naslov prve razine).
- Glavni izbornik: na zaslonima od najmanje 1500 px prikazuju se gumbi (ne samo select), za izravan pristup tipkovnicom/automatizacijom; ispod 1500 px ostaje select.
- Savjet „Prvi posjet?” više se ne pojavljuje preko uvodnog prozora i više ne prekriva popis na telefonu (pojavljuje se tek nakon zatvaranja uvoda, 3,5 s). `screenshot.png` obnovljen.
- Ugrađeni SHA-256 zbroj ponovno je izračunat nakon promjena (provjera cjelovitosti u Radionici prolazi). Verzija i datum u `BUILD`: 2.1.1 / 2026-10-11. Datoteka ima ~2,1 MB; neriješeno: veličina i prava na izvorni popis (autorova odluka).

Revizija: 2026-10-10; 2. i 3. krug: 2026-10-11
