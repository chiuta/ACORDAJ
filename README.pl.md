# ACORDAJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 3.1.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna; pochodzenie listy tytułów wymaga wyjaśnienia (zgoda autora niepotwierdzona) · **Offline:** pełnie (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Aplikacja online / demo:** https://chiuta.github.io/ACORDAJ/

![ACORDAJ — zrzut ekranu](screenshot.en.png)

ACORDAJ: atlas offline, w jednym pliku HTML, obejmujący 1134 kursy duchowe (strojenia, inicjacje, odmiany reiki…). Źródła, oceny i narzędzia rozeznania, w 8 językach. Bez serwera, bez śledzenia, trade-free.

Atlas offline 1134 kursów duchowych (strojenia, inicjacje, odmiany reiki i inne), pogrupowanych w 28 rodzin. Jeden plik HTML: otwierasz go podwójnym kliknięciem, bez instalacji, bez konta, bez internetu.

> **Uwaga:** treść informacyjna/edukacyjna; nie zastępuje porady medycznej, prawnej ani finansowej. Reiki, inicjacje, astrologia i numerologia nie mają potwierdzenia naukowego; aplikacja traktuje te tematy krytycznie, jako tematy kulturowe i historyczne.

## Źródło danych
Lista 1134 tytułów (systemy, inicjacje, strojenia) pochodzi z cursurispirituale.webnode.ro i zachowuje kolejność oraz numerację, jakie tam występują; witryna podaje wyłącznie tytuły. Objaśnienia w aplikacji są pisane według rodziny i tematu i **nie opisują rzeczywistej zawartości kursów**. Prawa do oryginalnej listy nie zostały zweryfikowane.

## Co zawiera
- Kartę każdego kursu: skąd pochodzi, co obiecuje, co można zweryfikować
- Oceny na poziomie rodzin (28 rodzin, po 3–5 neutralnych źródeł: encyklopedie, NCCIH, Stanford itd.), napisane w obrębie atlasu i niezależne od witryn sprzedawców; nie są to oceny poszczególnych kursów, a nie wszystkie karty pojedynczych kursów mają własne źródła
- Warsztat: narzędzia do nauki, krytyczne rozeznanie, tworzenie i społeczność offline
- Analizy SWOT i TOWS dla każdego kursu i każdej kategorii
- Interfejs w 8 językach: RO, EN, FR, ES, DE, IT, PT, HU
- Działa na telefonie, tablecie i komputerze (iOS, Android)

## Zasady
- Bez granic: jeden plik, bez serwera, bez konta
- Trade-free: bez reklam, bez śledzenia, nic się nie sprzedaje
- Ocenia, nie poleca

## Ograniczenia
- Oceny są ramami do myślenia, a nie wyrokami o kursach czy osobach.
- Interfejs **i treść** (karty kursów, legendy atlasu, osie czasu, teksty trenera/opowieści, słowniczek: prawie 477 000 znaków) są dostępne w 8 językach; bez zmian pozostają tylko nazwy własne i tytuły kursów ze źródła, nuty muzyczne oraz dwujęzyczny blok praw ro+en. Tłumaczenia treści są automatyczne, niezweryfikowane przez rodzimych użytkowników języka, a fragmenty dotyczące zdrowia, bezpieczeństwa i finansów (strojenia, kryształy, ogień/kundalini, chirurgia psychiczna, „obfitość” itd.) **wymagają przeglądu specjalisty**; aplikacja nie udziela porad medycznych ani finansowych.
- Główne fazy Księżyca (nów/pełnia) są obliczane wzorami Meeusa (główne człony) z dokładnością rzędu minut (zweryfikowano na nowiu z 10.10.2026 15:50 UTC i pełni z 26.10.2026 04:12 UTC); oświetlenie Księżyca jest obliczane z rzeczywistej elongacji Słońce–Księżyc (te same wzory Meeusa, główne człony; odchylenie rzędu ~1%), a wiek Księżyca to rzeczywista liczba dni od ostatniego nowiu.
- To nie jest porada medyczna, prawna ani finansowa.

## Użycie
Pobierz `index.html` z Releases i otwórz go w przeglądarce.
Sprawdzenie integralności: `sha256sum index.html`

## Dane i prywatność
Zweryfikowane audytem: strona ma rygorystyczne CSP (`connect-src 'none'`) i nie wysyła żądań sieciowych; preferencje i notatki są przechowywane w `localStorage`. Skrypt jest chroniony przez CSP z hashem (`script-src 'sha256-…'`, bez `'unsafe-inline'` dla skryptów); nie ma już inline'owych procedur obsługi zdarzeń. Istnieje test łączności uruchamiany wyłącznie przez użytkownika (przycisk w sekcji „Bez granic”), który CSP powinno zablokować.

**Celowy autotest CSP.** Jedyny kod wyglądający na sieciowy to przycisk w panelu przejrzystości, który po naciśnięciu próbuje jednego `fetch` do `https://example.com/`. Nie wysyła żadnych danych i uruchamia się tylko po kliknięciu; jego celem jest pokazanie, że CSP **blokuje** połączenie. Jest celowo zadeklarowany w `fff.config.json` (`cspSelfTest`), więc wpis `example.com` w etykiecie przejrzystości to ten test, a nie rzeczywista zależność.

## Prawa i atrybucja
- **Źródło listy:** 1134 tytuły pochodzą z [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), z zachowaniem kolejności i numeracji, jakie tam występują. Tytuły należą do źródła i ich właścicieli praw; prawa do oryginalnej listy nie zostały zweryfikowane.
- **Projekt niezależny:** ACORDAJ nie jest powiązany z witryną źródłową i nie jest przez nią zatwierdzony ani wspierany.
- **Część autora:** kod i struktura aplikacji, na licencji MIT (zob. `LICENSE`). Zadeklarowana licencja dotyczy WYŁĄCZNIE tej części. Licencja MIT **nie** obejmuje tytułów ani materiałów stron trzecich; prawa do nich należą do ich właścicieli.
- **Sprostowanie / usunięcie:** jeśli jesteś właścicielem praw lub osobą wspomnianą i chcesz sprostowania albo usunięcia, napisz na alexio@trom.tf; odpowiadamy w ciągu 7 dni.

*Prawa i atrybucja (PL).* 1134 tytuły kursów pochodzą z [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/), z zachowaniem kolejności i numeracji tej witryny; należą do źródła i ich właścicieli praw. ACORDAJ jest projektem niezależnym, niepowiązanym z tą witryną ani przez nią niewspieranym. Część autora (kod i struktura) jest na licencji MIT; licencja MIT nie obejmuje tytułów ani innych materiałów stron trzecich. Właściciele praw lub osoby wspomniane, które chcą sprostowania albo usunięcia: napiszcie na alexio@trom.tf; odpowiadamy w ciągu 7 dni.

## Pochodzenie listy tytułów i zgoda autora (2026-10-27)

1134 tytuły zostały przejęte z cursurispirituale.webnode.ro. Widoczny pasek pod nagłówkiem aplikacji (po rumuńsku i angielsku) teraz o tym informuje i stwierdza, że **zgoda autora tej listy nie została potwierdzona — do wyjaśnienia**. Aplikacja nie twierdzi, że zgoda istnieje. Nic nie zostało usunięte ani wycofane. Dotychczasowy blok „Prawa i atrybucja” (stopka) pozostaje bez zmian: ACORDAJ nie jest powiązany z witryną źródłową, licencja MIT obejmuje tylko kod i strukturę autora, a prośby o usunięcie należy kierować na alexio@trom.tf.

## Licencja
Licencja MIT dla kodu i struktury aplikacji — zob. `LICENSE`. Tytuły 1134 kursów pochodzą z cursurispirituale.webnode.ro i nie są objęte tą licencją (prawa do listy nie zostały zweryfikowane). Teksty na stronie zostały dostosowane do licencji MIT w audycie 2. rundy (wcześniej wspominały o „celach niekomercyjnych”).

## Nowości (v2.2.0)

- **Wyszukiwanie tematyczne w całym atlasie** (przycisk 🔎 obok „Losowo”, FFF.search): przeszukuje tytuł, rodziny, rodzaj praktyki, osobliwości i notatki tematyczne 1134 kursów, tolerując znaki diakrytyczne, drobne błędy i formy wyrazów, z uszeregowanymi wynikami i bezpośrednim przejściem do karty. Lokalnie, bez AI i bez sieci. Nie przeszukuje ogólnych objaśnień rodziny i nie opisuje rzeczywistej zawartości kursów (witryna źródłowa podaje tylko tytuły). Dotychczasowa wyszukiwarka na liście pozostaje bez zmian.
- **Etykieta przejrzystości i kopia .fff.json** (wspólny zestaw: core, label, bundle, search): kliknij `v 2.2.0 · 2026-10-14` w stopce; pokazuje sieć (0 żądań), zapisane klucze i pozwala eksportować/importować (opcjonalnie szyfrowane hasłem) postępy i ulubione z `localStorage`. Dotychczasowe mechanizmy kopii zapasowej w „Danych” pozostają.
- Wbudowana suma SHA-256 (sprawdzenie integralności w Warsztacie) została przeliczona; nowy kod znajduje się w osobnym skrypcie, a hashe CSP zostały przeliczone. `BUILD` = 2.2.0 / 2026-10-14.
- Nowe teksty są w ro, en, fr, it, es, pt, hu, de; tłumaczenia fr/it/es/pt/hu/de są automatyczne i niezweryfikowane przez rodzimych użytkowników języka.
- Testy: `tests/fff-r8.test.mjs` (sieć zablokowana, 1280 i 360 px, axe 0 naruszeń przy otwartym oknie dialogowym, integralność, ulubione w kopii).

## Historia / Dziennik zmian
- **2.3.10 — 2026-10-22:** Rozmiar: strona zmniejsza się z 8,2 MB do 1,9 MB. Słownik interfejsu (6 270 wierszy × 8 języków, 6,3 MB) został przeniesiony do `i18n/keys.js` oraz po jednym pliku na język, ładowanych na żądanie (rumuński nie ładuje niczego; inny język ładuje klucze + angielski + wybrany); service worker buforuje je, a w stanie bezczynności strona doładowuje resztę w tle (przez znaczniki script; pomijane przy Save-Data / wolnych połączeniach), dzięki czemu zmiana języka działa także offline; jeśli pakiet jest niedostępny, wyświetla się komunikat, a tekst pozostaje po rumuńsku. CSP: dodano `script-src 'self'` dla tych plików (`connect-src` pozostaje `'none'`). Wbudowany hash integralności (EMBED_SHA) został przeliczony, a diagnostyka nie liczy już pakietów jako żądań zewnętrznych. Nowy test: `tests/lazy.test.mjs`.

- 2.3.9 — 2026-10-22: fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu
- 2.3.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- **2.3.7 (22 października 2026):** Wyszukiwanie semantyczne (≈ znaczeniowe) nie zawodzi już na słowach takich jak „constructor”; jeden H1 na stronę; prawdziwy service worker i manifest (działa offline i można go zainstalować przez https); alert/confirm/prompt przeglądarki zastąpiono własnymi oknami dialogowymi przetłumaczonymi na 8 języków; eksporty CSV poprzedzają apostrofem komórki przypominające formuły; minimalny tekst 12 px; opis meta.
- **2.3.6 (22 października 2026):** Karty kursów nie zostają już po rumuńsku w innych językach: przyciski (Czytaj/Porównaj/Zapisz), „O temacie”, „Przedstawienie graficzne”, podpowiedzi i cały pozostały tekst interfejsu kart są teraz przetłumaczone na wszystkie 8 języków (pełny słownik dla it/es/pt/hu oraz łańcuchy szablonowe). Tytuły i treść kursów pozostają w języku oryginału.
- **2.3.5 (22 października 2026):** Przetłumaczono pozostałe rumuńskie fragmenty w innych językach: pięć tytułów haseł słowniczka, odnośniki „źródło”, komunikat pustego stanu widoku kursów, dwa aria-labels, a tytuł strony podąża teraz za językiem interfejsu.

- **2.3.4 (19 października 2026):** treść (karty kursów, legendy atlasu i etykiety SVG, osie czasu, teksty trenera/opowieści/dodatków, słowniczek, nota o prawach) jest teraz przetłumaczona na en, fr, es, de, it, pt, hu (100% zidentyfikowanego tekstu); atlas jest rysowany ponownie przy zmianie języka. Tłumaczenia automatyczne, niezweryfikowane przez rodzimych użytkowników języka; fragmenty dotyczące zdrowia/bezpieczeństwa/finansów wymagają przeglądu specjalisty.

- **2.2.0 (14 października 2026):** wyszukiwanie tematyczne (FFF.search), etykieta przejrzystości i kopia .fff.json (wspólny zestaw), testy; wbudowana suma SHA-256 przeliczona.

- **2.1.4 (12 października 2026):** wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka); wbudowana suma SHA-256 i hash CSP zostały przeliczone.

- **2.1.3 (11 października 2026, wer. 3):** oświetlenie Księżyca z rzeczywistej elongacji (Meeus, główne człony) zamiast interpolacji między fazami (zweryfikowano: ≈0,1% w nowiu 10.10.2026, ≈99,8% w pełni 26.10.2026, ≈50% w pierwszej kwadrze 15.04.2024); wiek Księżyca = rzeczywiste dni od ostatniego nowiu; poprawiono tekst w Kalendarzu Cykli (który wciąż mówił o „obliczeniu średniego miesiąca synodycznego”); suma integralności i hash CSP przeliczone.
- **2.1.2 (11 października 2026, wer. 2):** CSP z hashem dla skryptu, bez `'unsafe-inline'` (ostatnia inline'owa procedura obsługi, pole kodu udostępniania, została zastąpiona); przycisk „Kopiuj kod” przy udostępnianiu list; fazy Księżyca (nów/pełnia) wzorami Meeusa zamiast cyklu średniego (błąd do ~20 h); motyw początkowy podąża za preferencją systemu (jasny/ciemny), gdy nie wybrano żadnego, plus obsługa `prefers-contrast` i wymuszonych kolorów; poprawiono kontrast w motywie jasnym; poprawna hierarchia nagłówków w „Kategoriach”; po przewijanych tabelach można nawigować klawiaturą. Menu główne pozostaje elementem select poniżej 1500 px (17 pozycji nie mieści się w jednym wierszu); select jest dostępny z klawiatury.
- **2.1.1 (11 października 2026):** okna dialogowe (okno powitalne itd.) mają dostępną nazwę (`aria-label` z tytułu), więc axe-core: 0 naruszeń przy 1280 i 360 px; tytuł ACORDAJ jest teraz `<h1>` (strona zawsze ma nagłówek pierwszego poziomu).
- Menu główne: na ekranach o szerokości co najmniej 1500 px wyświetlane są przyciski (nie tylko select), dla bezpośredniego dostępu z klawiatury/automatyzacji; poniżej 1500 px pozostaje select.
- Podpowiedź „Pierwsza wizyta?” nie pojawia się już nad oknem powitalnym i nie zasłania już listy na telefonie (pojawia się dopiero po zamknięciu powitania, 3,5 s). `screenshot.png` odnowiony.
- Wbudowana suma SHA-256 została przeliczona po zmianach (sprawdzenie integralności w Warsztacie przechodzi). Wersja i data w `BUILD`: 2.1.1 / 2026-10-11. Plik ma ~2,1 MB; nierozwiązane: rozmiar i prawa do listy źródłowej (decyzja autora).

Audyt: 2026-10-10; rundy 2 i 3: 2026-10-11
