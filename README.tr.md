# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.1 (önceki: v2.2.6) · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** tam (ağ gerekmez)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Dördüncü boyuttaki geometrinin etkileşimli bir kâşifi: hipercisimlerin kesitleri ve düzgün politopların izdüşümleri.

**Canlı uygulama:** https://chiuta.github.io/Hyper4D/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Hyper4D, mavi teknik çizim tarzında, "üçüncü boyutun ötesindeki" betimleyici geometri için tek dosyalık bir uygulamadır (`index.html`, SVG + JavaScript, kütüphanesiz). İki kategorisi vardır: **Kesitler** (4B bir cismin, dördüncü eksen boyunca ilerleyen bir 3B uzayla kesildiğinde nasıl göründüğü) ve **Politoplar** (gerçek zamanlı döndürülen 4B → 3B → 2B izdüşümler).

## Özellikler

- **Kesitler:** hiperküre, hiperkoni, hipersilindir, çift hiperkoni (bikoni), "STRING Piramidi", hipersilindir (yapım), hiperelipsoit, eğik tesseract, açılım (ağ). Fareyle sürüklenen bir noktalı r(w) profili, geçerli kesitli tüm cisim, "ikinci kesit" (küre ∩ 2B = daire).
- Hiperküre için görünümler: kesit, "2 yapışık top", "2 katı simit", "2 solucan (elma)" (seçilebilir solucan sayısıyla).
- Eğik tesseract için: yüz / kenar / köşe kesme yönleri.
- **Politoplar:** 5-hücre, 8-hücre, 16-hücre, 24-hücre, 600-hücre, 120-hücre; düoprizmalar (3,3), (3,5) ve özel (P,Q); küp, oktahedron, dodekahedron, ikosahedron üzerinde piramitler; "yıldız iskelet".
- Çift 4B dönüş (XW ve YZ düzlemleri), perspektif veya ortografik izdüşüm, duraklat/oynat, hız, "Dolu yüzler".
- **Daha fazla politop ve 4B sürükleme (v2.1.0):** Politoplar altında altı yeni şekil — tetrahedron, oktahedron, dodekahedron ve ikosahedron üzerinde **hiperprizmalar** (çokyüzlü × doğru parçası) (8·16·14, 12·30·28, 40·80·54, 24·72·70 köşe·kenar·yüz) ile **düzeltilmiş 5-hücre** (10·30·30) ve **düzeltilmiş tesseract** (32·96·88; 64 üçgen + 24 kare). Hepsinin kenar uzunlukları eşittir ve Euler denetimini geçer (V − E + F − C = 0; hücre sayıları 6, 10, 14, 22, 10, 24); bilgi metinleri Rumence ve İngilizce olarak vardır (diğer diller İngilizce gösterir). Yeni **“Sürükleme 4B'de döndürür”** düğmesi: sürükleme artık 3B kamera yerine XW (yatay) ve YZ (dikey) dönüş açılarını değiştirir; **Shift** tuşuna basılı tutmak tek bir sürükleme için aynısını yapar; öğretici açıkken XW/YZ kaydırıcılarını hareket ettirir. Matematikçi olmayanlar için tanıtıcı öğretici v2.0.0'dan beri vardı (aşağıda). Sürüklemenin klavye karşılığı yoktur; öğretici kaydırıcılarınınki vardır.
- **Etkileşimli 4B öğretici (v2.0.0):** sayım tablosuyla (noktadan tesseract'a) boyutsal analoji, XY, XZ, YZ, XW, YW, ZW dönüş düzlemleri için altı kaydırıcı, otomatik tek düzlemli veya çift XW + YZ dönüşü ve tesseract, 24-hücre ile 120-hücre arasında geçiş. Metinler 8 dilde; didaktik değerler.
- **Tam hiperhacim ve klavyeyle 4B dönüş (v2.2.0):** başlık bloğu artık hiperprizmalar, düzeltilmiş 5-hücre/tesseract, hiperpiramitler ve düoprizmalar (özel P×Q dahil) için tam V₄ değerini (çevrel yarıçap 1) gösterir; her biri testlerde bağımsız bir tam 4B dışbükey zarf hacmiyle denetlenmiştir. Klavyeden 4B dönüş: Shift + ←/→ XW düzleminde, Shift + ↑/↓ YZ düzleminde döndürür (öğretici kaydırıcılarını da sürer).
- Hesaplanmış değerler içeren bir başlık bloğu (cisim, köşe·kenar·yüz — dile göre V·M·F, S·A·F, V·E·F vb. olarak etiketlenir —, hiperhacim V₄, ∠XW ve ∠YZ açıları).
- Politoplar için Euler denetimi: `köşeler − kenarlar + yüzler − hücreler = 0`; köşeler ve kenarlar çizilen geometriden sayılır (özel P×Q düoprizması için de); düoprizmalarda yalnızca başlık bloğundaki kareler değil, tabanların çokgen yüzleri de sayılır. Yıldız iskelet için gösterilmez.
- Politoplar için klavye kısayolları: `P` veya `Space` = duraklat/oynat, `←` `→` = önceki/sonraki şekil (ipucu sayfada gösterilir, 8 dilde).
- Fareyle sürükleyerek döndürme, tekerlekle veya iki parmakla yakınlaştırma.
- "SVG kaydet" düğmesi (Politoplar ve "Tüm cisim + geçerli kesit" için): geçerli diyagramı bağımsız bir SVG dosyası olarak indirir (hesaplanmış stiller, uygulamanın arka planıyla birlikte niteliklere kopyalanır); makaleler veya sunumlar içindir, yerel olarak yapılır, ağ kullanılmaz.
- Politop diyagramının artık bir metin alternatifi vardır (cismi, V·M·F'yi ve başlık bloğuna bir işaretçiyi içeren `role="img"`), 8 dilde.
- 8 dilde arayüz: EN (varsayılan), RO, FR, IT, ES, PT, DE, HU.
- Durum (dil, kategori, şekil, görünüm) URL karması (hash) içinde yansıtılır; böylece yer imi eklenebilir veya paylaşılabilir.

## Yeni özellikler (1.1.0)

**Politoplar** altında, diyagramın altında yeni bir düğme sırası (uygulamanın 7 dilinde):
- **OBJ dışa aktarma (3B)**: politopun köşeleri, düğmeye basıldığı andaki 4B → 3B izdüşümünde (geçerli çift dönüş ve perspektif/ortografik kip) ve kenarlar `l` satırları olarak. Blender, MeshLab vb. içinde açılır (neyi dışa aktardığınızı tam olarak bilmek için dönüşü duraklatın). Yüzleri dışa aktarmaz: yalnızca çizgilerdir (bir iskelet).
- **JSON dışa aktarma (4B)**: çevrel yarıçap 1'e normalleştirilmiş 4B koordinatlar (x, y, z, w), indeks olarak (0'dan başlayarak) kenarlar ve yüzler, ayrıca sayılar. Test edildi: 8-hücre = 16/32/24, 600-hücre = 120/720, 120-hücre = 600/1200 vb.
- **QR kodu**: kod, uygulamanın genel adresini (`https://chiuta.github.io/Hyper4D/`; sayfa başka bir HTTPS sunucusundan sunulduğunda o sayfanın adresi) ve geçerli durum karmasını (dil, kategori, şekil, görünüm) içerir. Aynı görünümü bir telefonda tam olarak açmak için yararlıdır. Adres kopyalanabilir de. Yerel olarak üretilir; yalnızca QR modülü dosyadaysa görünür.
- **Yazdırma**: "Yazdır" düğmesi (veya Ctrl+P) artık kâğıt için bir stil sayfası kullanır: beyaz arka plan, koyu çizgiler, sekme, düğme veya seçici yok. Önceden koyu tema yazdırılıyordu. Çizimler ekrandakilerle aynı kalır (dolu yüzlerin tam görünümü, yazıcıya bağlı olarak tarayıcıdakinden farklı olabilir).

Uygulamanın dilleri EN, RO, FR, IT, ES, PT, DE, HU'dur. FR/IT/ES/PT/DE/HU için yeni çeviriler otomatiktir, **anadili konuşanlarca denetlenmemiştir**.

## "fff-kit"

`index.html` içine yapıştırılan modüller: `core`, `label`, `bundle`, `qr`. "Şeffaflık" altbilgideki sürümden açılır (ağ: 0 dış istek; `localStorage` içinde anahtar yoktur, bu nedenle yedek boştur). Kit olmadan uygulama aynı şekilde çalışır, ancak QR düğmesi olmaz.

## Testler

`node tests/fff-r8.test.mjs` (Playwright, ağ engelli; 41 denetim): OBJ dışa aktarma, JSON verilerinden ve başlık bloğundaki açılardan hesaplanan 4B dönüşle (ortografik ve perspektif) bağımsız olarak karşılaştırılır; 5-hücre…120-hücre ve düoprizmalar için sayılar, tesseract'ın kenar uzunluğu, geri çözülen QR, 8 dilde etiketler, yazdırma kipi (PDF), axe-core 0 ihlal (iletişim kutusu, her iki kategori dahil), 360 px, kitsiz.

## Kullanım kılavuzu

1. Dili başlığın köşesindeki seçiciden seçin (EN / RO / FR / IT / ES / PT / DE / HU).
2. Kategoriyi seçin: **Kesitler** veya **Politoplar**.
3. Kesitler için: bir cisim seçin (örneğin "Hiperküre") ve dördüncü eksen boyunca ilerlemek için r(w) profilindeki noktayı sürükleyin veya `w` kaydırıcısını oynatın; döndürmek için cismi sürükleyin.
4. İkinci kesit için "2B'ye doğru kesiti göster" kutusunu işaretleyin (seçilen dilde); hiperküre için "2 yapışık top", "2 katı simit", "2 solucan" görünümlerini deneyin.
5. Politoplar için: bir 4B çokyüzlü seçin, ardından dönüş için "Duraklat"/"Oynat", hız kaydırıcısı ve dolu yüzler için "Dolu yüzler"i kullanın; perspektif ile ortografik izdüşüm arasında geçiş yapın.
6. Özel düoprizma için P ve Q değerlerini listelerden seçin.
7. Geçerli durumu tam olarak paylaşmak için tarayıcıdaki adresi kopyalayın (hash `#lang=…&cat=…&shape=…`).

## Gizlilik ve ağ

- Kodda yerel depolama (1.1.0'da bile yok: dışa aktarmalar istek üzerine indirilen dosyalardır) (`localStorage`, `IndexedDB`), çerez veya ağ çağrısı (`fetch`/XHR) bulmadım; hiçbir harici betik, yazı tipi veya görüntü yüklenmez.
- Gezinme durumu yalnızca URL karmasında tutulur (`replaceState`).
- Dosyadaki tek `http` adresi standart SVG ad alanıdır (`www.w3.org`); bağlantı kurulmaz.

## Yerelde / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan tamamen çalışır (uygulamanın altbilgisi şöyle der: "Çevrimdışı araç, harici bağımlılık yok").

## Geçmiş / Değişiklik günlüğü

### 1.2.7 — 2026-10-23

- fff-kit 1.2.0 denetimi: i18n-parity uyarısı yanlış pozitiftir (anahtarlar çalışma zamanında tamamlanır); `fff.config.json` içinde gerekçeli bir istisna olarak belgelenmiştir. İşlevsel değişiklik yok.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gasbına (clickjacking) karşı koruma.

### 1.2.3 — 2026-10-22
- Mobil: metin en az 12 px'tir ve dar ekranlarda düğmelerin ve alanların dokunma hedefleri daha büyüktür.
- “Buy Me a Coffee” düğmesi artık denetimlerin üzerinde yüzmez; sayfanın sonunda yer alır.

### 1.2.2 — 2026-10-22
- Çeviri düzeltmesi: şeffaflık panelindeki açıklama (ve ad) artık arayüz dilini izler.

### 1.2.1 — 2026-10-22
- Yapışık topların bölgesinin etiketi (kutuplar, ekvator, A/B'ye doğru) artık çevrilmiştir ve dil değiştiğinde güncellenir.

### 14 Ekim 2026 (v1.1.0)
- Politoplar altında yeni: OBJ ve JSON dışa aktarma, durumun QR kodu, yazdırma stil sayfası; "Şeffaflık" penceresi (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: betik karması yeniden hesaplandı.

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü kayıt)
- Politop diyagramı ve tüm cisim + kesit için SVG kaydetme.
- Dönen izdüşüm diyagramı artık `aria-hidden` değildir: bir metin açıklaması (cisim, V·M·F) vardır ve şekil veya dil değiştiğinde güncellenir.

### 11 Ekim 2026 (ikinci kayıt)
- Dışbükey politoplar için Euler denetimi (V − E + F − C = 0), `P`/`Space` ve `←`/`→` klavye kısayolları, başlık bloğundaki V·M·F etiketi 7 dilin hepsine çevrildi (İngilizcede "M" anlamsızdı), 7 dilde yeni çeviriler.
- CSP ilkesi: `'unsafe-inline'` yerine karmalı `script-src`.

### 11 Ekim 2026
- Erişilebilirlik: çalışma alanı <main> içine alındı, kategori çubuğu `tablist` rolüyle bir `div` öğesi oldu (axe: 0 ihlal).
- Katı bir CSP eklendi (ağ yok, harici kaynak yok).

## Lisans

Uygulamanın kodu ve yapısı için MIT — `LICENSE` dosyasına bakın. Dosyaya dahil edilen üçüncü taraf kütüphaneler kendi lisanslarını korur.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf.
