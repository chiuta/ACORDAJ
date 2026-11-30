# ACORDAJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 3.1.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; başlık listesinin kaynağı açıklığa kavuşturulmalı (yazar izni doğrulanmadı) · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı uygulama / demo:** https://chiuta.github.io/ACORDAJ/

![ACORDAJ — ekran görüntüsü](screenshot.en.png)

ACORDAJ: tek bir HTML dosyasında, 1134 ruhani kursun (uyumlamalar, inisiyasyonlar, Reiki türleri…) çevrimdışı atlası. Kaynaklar, değerlendirmeler ve ayırt etme araçları, 8 dilde. Sunucu yok, izleme yok, ticaretsiz (trade-free).

28 aileye ayrılmış 1134 ruhani kursun (uyumlamalar, inisiyasyonlar, Reiki türleri ve diğerleri) çevrimdışı atlası. Tek bir HTML dosyası: çift tıklayarak açarsınız; kurulum, hesap ya da internet gerekmez.

> **Not:** bilgilendirici/eğitsel içerik; tıbbi, hukuki veya mali tavsiyenin yerini tutmaz. Reiki, inisiyasyonlar, astroloji ve numerolojinin bilimsel bir doğrulaması yoktur; uygulama bu konulara eleştirel yaklaşır ve onları kültürel ve tarihsel temalar olarak ele alır.

## Veri kaynağı
1134 başlıklık liste (sistemler, inisiyasyonlar, uyumlamalar) cursurispirituale.webnode.ro sitesinden gelir ve orada bulunduğu sıra ve numaralandırmayla korunmuştur; site yalnızca başlıkları listeler. Uygulamadaki açıklamalar aile ve tema bazında yazılmıştır ve **kursların gerçek içeriğini anlatmaz**. Özgün liste üzerindeki haklar doğrulanmamıştır.

## İçerik
- Her kurs için bir sayfa: nereden geldiği, ne vaat ettiği, nelerin doğrulanabileceği
- Aile düzeyinde değerlendirmeler (28 aile, her biri için 3–5 tarafsız kaynak: ansiklopediler, NCCIH, Stanford vb.); atlasın içinde yazılmıştır ve satıcıların sitelerinden bağımsızdır; tek tek her kursun değerlendirmesi değildir ve bütün bireysel sayfaların kendi kaynakları yoktur
- Atölye: çalışma araçları, eleştirel ayırt etme, yaratım ve çevrimdışı topluluk
- Her kurs ve her kategori için SWOT ve TOWS analizleri
- 8 dilde arayüz: RO, EN, FR, ES, DE, IT, PT, HU
- Telefonda, tablette ve masaüstünde çalışır (iOS, Android)

## İlkeler
- Sınırsız: tek dosya, sunucu yok, hesap yok
- Ticaretsiz (trade-free): reklam yok, izleme yok, hiçbir şey satılmaz
- Değerlendirir, tavsiye etmez

## Sınırlar
- Değerlendirmeler düşünmek için çerçevelerdir; kurslar veya kişiler hakkında hüküm değildir.
- Arayüz **ve içerik** (kurs sayfaları, atlas açıklamaları, zaman çizelgeleri, koç/hikâye metinleri, sözlük: yaklaşık 477.000 karakter) 8 dilde mevcuttur; yalnızca kaynaktaki özel adlar ve kurs başlıkları, müzik notaları ve iki dilli ro+en haklar bloğu olduğu gibi kalır. İçeriğin çevirileri otomatiktir, anadili konuşanlarca doğrulanmamıştır ve sağlık, güvenlik ve mali bölümler (uyumlamalar, kristaller, ateş/kundalini, psişik cerrahi, "bolluk" vb.) **uzman incelemesi gerektirir**; uygulama tıbbi veya mali tavsiye vermez.
- Ayın ana evreleri (yeni ay/dolunay) Meeus formülleriyle (ana terimler) hesaplanır ve dakika mertebesinde doğrudur (10.10.2026 15:50 UTC yeni ayında ve 26.10.2026 04:12 UTC dolunayında doğrulanmıştır); Ay'ın aydınlanması gerçek Güneş–Ay açısal uzaklığından hesaplanır (aynı Meeus formülleri, ana terimler; ~%1 mertebesinde sapma) ve Ay'ın yaşı son yeni aydan bu yana geçen gerçek gün sayısıdır.
- Tıbbi, hukuki veya mali tavsiye değildir.

## Kullanım
`index.html` dosyasını Releases bölümünden indirin ve bir tarayıcıda açın.
Bütünlüğü denetleyin: `sha256sum index.html`

## Veri ve gizlilik
Denetimle doğrulanmıştır: sayfada sıkı bir CSP (`connect-src 'none'`) vardır ve ağ isteği yapmaz; tercihler ve notlar `localStorage` içinde tutulur. Betik, hash'li bir CSP ile korunur (`script-src 'sha256-…'`, betikler için `'unsafe-inline'` yok); artık satır içi olay işleyicileri yoktur. Yalnızca kullanıcı tarafından tetiklenen bir bağlantı testi vardır ("Sınırsız" bölümündeki düğme); bunun CSP tarafından engellenmesi gerekir.

**Kasıtlı CSP öz sınaması.** Ağ isteğine benzeyen tek kod, şeffaflık panelindeki düğmedir; bastığınızda `https://example.com/` adresine tek bir `fetch` dener. Hiçbir veri göndermez ve yalnızca tıklamada çalışır; amacı, CSP'nin bağlantıyı **engellediğini** göstermektir. `fff.config.json` içinde (`cspSelfTest`) bilinçli olarak bildirilmiştir; dolayısıyla şeffaflık etiketindeki `example.com` girdisi bu testtir, gerçek bir bağımlılık değildir.

## Haklar ve atıf
- **Listenin kaynağı:** 1134 başlık [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/) sitesinden gelir ve orada bulunduğu sıra ve numaralandırmayla korunmuştur. Başlıklar kaynağa ve hak sahiplerine aittir; özgün liste üzerindeki haklar doğrulanmamıştır.
- **Bağımsız proje:** ACORDAJ, kaynak siteyle bağlantılı değildir ve onun tarafından onaylanmamış veya desteklenmemiştir.
- **Yazarın payı:** uygulamanın kodu ve yapısı, MIT lisansı altındadır (bkz. `LICENSE`). Beyan edilen lisans YALNIZCA bu kısım için geçerlidir. MIT lisansı başlıkları ve üçüncü tarafların materyallerini **kapsamaz**; bunlar üzerindeki haklar sahiplerine aittir.
- **Düzeltme / kaldırma:** hak sahibiyseniz veya adı geçen bir kişiyseniz ve düzeltme ya da kaldırma istiyorsanız alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.

*Haklar ve atıf (EN).* 1134 kurs başlığı [cursurispirituale.webnode.ro](https://cursurispirituale.webnode.ro/) sitesinden gelir ve o sitenin sırası ve numaralandırmasıyla korunmuştur; bunlar kaynağa ve hak sahiplerine aittir. ACORDAJ bağımsız bir projedir; o siteyle bağlantılı değildir ve onun tarafından onaylanmamıştır. Yazarın payı (kod ve yapı) MIT lisansı altındadır; MIT lisansı başlıkları veya diğer üçüncü taraf materyallerini kapsamaz. Düzeltme veya kaldırma isteyen hak sahipleri ya da adı geçen kişiler: alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.

## Başlık listesinin kaynağı ve yazar izni (2026-10-27)

1134 başlık cursurispirituale.webnode.ro sitesinden alınmıştır. Uygulamanın başlığının altındaki görünür bir bant (Romence ve İngilizce) artık bunu belirtmekte ve **o listenin yazarının izninin doğrulanmadığını — açıklığa kavuşturulacağını** bildirmektedir. Uygulama iznin var olduğunu ileri sürmez. Hiçbir şey kaldırılmadı veya geri çekilmedi. Mevcut "Haklar ve atıf" bloğu (alt bilgi) değişmedi: ACORDAJ kaynak siteyle bağlantılı değildir, MIT lisansı yalnızca yazarın kodunu ve yapısını kapsar ve kaldırma talepleri alexio@trom.tf adresine gönderilir.

## Lisans
Uygulamanın kodu ve yapısı için MIT lisansı — bkz. `LICENSE`. 1134 kursun başlıkları cursurispirituale.webnode.ro sitesinden gelir ve bu lisansın parçası değildir (liste üzerindeki haklar doğrulanmamıştır). Sayfadaki metinler, 2. tur denetimde MIT lisansıyla uyumlu hâle getirilmiştir (daha önce "ticari olmayan amaçlar"dan söz ediyorlardı).

## Yeni özellikler (v2.2.0)

- **Tüm atlasta temaya göre arama** ("Rastgele" yanındaki 🔎 düğmesi, FFF.search): 1134 kursun başlığında, ailelerinde, uygulama türünde, özelliklerinde ve tema notlarında arar; aksanlara, küçük hatalara ve sözcük biçimlerine toleranslıdır, sonuçları sıralar ve doğrudan sayfaya atlar. Yereldir, yapay zekâ ve ağ kullanmaz. Ailenin genel açıklamalarında aramaz ve kursların gerçek içeriğini anlatmaz (kaynak site yalnızca başlıkları listeler). Listedeki mevcut arama değişmeden kalır.
- **Şeffaflık etiketi ve .fff.json kopyası** (ortak kit: core, label, bundle, search): alt bilgideki `v 2.2.0 · 2026-10-14` üzerine tıklayın; ağı (0 istek), saklanan anahtarları gösterir ve ilerlemenin ve sık kullanılanların `localStorage` içinden dışa/içe aktarılmasına (isteğe bağlı olarak parolayla şifrelenmiş) olanak tanır. "Veri" bölümündeki mevcut yedekleme mekanizmaları kalır.
- Gömülü SHA-256 toplamı (Atölye'deki bütünlük denetimi) yeniden hesaplandı; yeni kod ayrı bir betikte yer alır ve CSP hash'leri yeniden hesaplandı. `BUILD` = 2.2.0 / 2026-10-14.
- Yeni metinler ro, en, fr, it, es, pt, hu, de dillerindedir; fr/it/es/pt/hu/de çevirileri otomatiktir ve anadili konuşanlarca doğrulanmamıştır.
- Testler: `tests/fff-r8.test.mjs` (ağ engelli, 1280 ve 360 px, diyalog açıkken axe 0 ihlal, bütünlük, kopyadaki sık kullanılanlar).

## Geçmiş / Değişiklik günlüğü
- **2.3.10 — 2026-10-22:** Ağırlık: sayfa 8,2 MB'tan 1,9 MB'a düşer. Arayüz sözlüğü (6.270 satır × 8 dil, 6,3 MB) `i18n/keys.js` ve dil başına bir dosyaya taşındı, isteğe bağlı yüklenir (Romence hiçbir şey yüklemez; başka bir dil anahtarları + İngilizceyi + seçilen dili yükler); service worker bunları önbelleğe alır ve boşta kalınca sayfa geri kalanını arka planda yükler (script etiketleriyle; Save-Data / yavaş bağlantılarda atlanır), böylece dil değiştirme çevrimdışı da çalışır; bir paket kullanılamazsa bir uyarı gösterilir ve metin Romence kalır. CSP: bu dosyalar için `script-src 'self'` eklendi (`connect-src` `'none'` olarak kalır). Gömülü bütünlük hash'i (EMBED_SHA) yeniden hesaplandı ve tanılama artık paketleri harici istek olarak saymıyor. Yeni test: `tests/lazy.test.mjs`.

- 2.3.9 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu
- 2.3.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma
- **2.3.7 (22 Ekim 2026):** Anlamsal (≈ anlam) arama artık "constructor" gibi sözcüklerde başarısız olmuyor; sayfa başına bir H1; gerçek service worker ve manifest (çevrimdışı çalışır ve https üzerinden yüklenebilir); tarayıcının alert/confirm/prompt pencereleri 8 dile çevrilmiş kendi diyaloglarımızla değiştirildi; CSV dışa aktarımları formül benzeri hücrelerin başına kesme işareti ekler; en az 12 px metin; meta açıklaması.
- **2.3.6 (22 Ekim 2026):** Kurs sayfaları artık diğer dillerde Romence kalmıyor: düğmeler (Oku/Karşılaştır/Kaydet), "Konu hakkında", "Grafik gösterim", araç ipuçları ve sayfanın diğer tüm arayüz metinleri artık 8 dilin hepsinde çevrildi (it/es/pt/hu için tam sözlük ve şablonlu dizeler). Kurs başlıkları ve kurs içeriği özgün dilde kalır.
- **2.3.5 (22 Ekim 2026):** Diğer dillerde kalan Romence parçalar çevrildi: beş sözlük terimi başlığı, "kaynak" bağlantıları, kurs görünümünün boş durum iletisi, iki aria-label ve sayfa başlığı artık arayüz dilini izliyor.

- **2.3.4 (19 Ekim 2026):** içerik (kurs sayfaları, atlas açıklamaları ve SVG etiketleri, zaman çizelgeleri, koç/hikâye/ek metinleri, sözlük, haklar notu) artık en, fr, es, de, it, pt, hu dillerine çevrildi (belirlenen metnin %100'ü); dil değiştiğinde atlas yeniden çizilir. Otomatik çeviriler, anadili konuşanlarca doğrulanmamıştır; sağlık/güvenlik/mali bölümler uzman incelemesi gerektirir.

- **2.2.0 (14 Ekim 2026):** temaya göre arama (FFF.search), şeffaflık etiketi ve .fff.json kopyası (ortak kit), testler; gömülü SHA-256 toplamı yeniden hesaplandı.

- **2.1.4 (12 Ekim 2026):** sürüm ve son güncelleme tarihi uygulamada (alt bilgi) görüntülenir; gömülü SHA-256 toplamı ve CSP hash'i yeniden hesaplandı.

- **2.1.3 (11 Ekim 2026, rev. 3):** Ay'ın aydınlanması, evreler arası interpolasyon yerine gerçek açısal uzaklıktan (Meeus, ana terimler) hesaplanır (doğrulandı: 10.10.2026 yeni ayında ≈%0,1, 26.10.2026 dolunayında ≈%99,8, 15.04.2024 ilk dördünde ≈%50); Ay yaşı = son yeni aydan bu yana geçen gerçek gün sayısı; Döngüler Takvimi'ndeki (hâlâ "ortalama sinodik hesap"tan söz eden) metin düzeltildi; bütünlük toplamı ve CSP hash'i yeniden hesaplandı.
- **2.1.2 (11 Ekim 2026, rev. 2):** betik için hash'li CSP, `'unsafe-inline'` olmadan (son satır içi işleyici, paylaşım kodu alanı, değiştirildi); listeleri paylaşırken "Kodu kopyala" düğmesi; Ay'ın evreleri (yeni ay/dolunay) ortalama döngü yerine Meeus formülleriyle (en çok ~20 saat hata); başlangıç teması, siz seçmediyseniz sistem tercihini (açık/koyu) izler, ayrıca `prefers-contrast` desteği ve zorlanmış renkler; açık temada kontrast düzeltildi; "Kategoriler"de doğru başlık hiyerarşisi; kaydırılabilir tablolarda klavyeyle gezinilebilir. Ana menü 1500 px'in altında bir select olarak kalır (17 girdi tek satıra sığmaz); select klavyeyle erişilebilirdir.
- **2.1.1 (11 Ekim 2026):** diyalogların (karşılama penceresi vb.) erişilebilir bir adı vardır (başlıktan `aria-label`), böylece axe-core: 1280 ve 360 px'te 0 ihlal; ACORDAJ başlığı artık `<h1>`'dir (sayfada her zaman birinci düzey bir başlık vardır).
- Ana menü: en az 1500 px genişliğindeki ekranlarda düğmeler gösterilir (yalnızca select değil), klavyeyle/otomasyonla doğrudan erişim için; 1500 px'in altında select kalır.
- "İlk ziyaret mi?" ipucu artık karşılama penceresinin üzerinde görünmüyor ve telefonda listeyi artık örtmüyor (karşılama kapatıldıktan sonra, 3,5 sn sonra görünür). `screenshot.png` yenilendi.
- Değişikliklerden sonra gömülü SHA-256 toplamı yeniden hesaplandı (Atölye'deki bütünlük denetimi geçer). `BUILD` içindeki sürüm ve tarih: 2.1.1 / 2026-10-11. Dosya ~2,1 MB'tır; çözülmemiş: boyut ve kaynak liste üzerindeki haklar (yazarın kararı).

Denetim: 2026-10-10; 2. ve 3. turlar: 2026-10-11
