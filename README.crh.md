# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Nusha:** 2.3.1 (evelki: v2.2.6) · **Soñki yañartuv:** 2026 senesi 22 noyabr

**Vaziyet:** sabit · **Oflayn:** tam (ağ kerek degil)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Törtünci ölçümdeki geometriyanıñ interaktiv tedqiqatçısı: ğiperkesimlerniñ kesitleri ve doğru politoplarnıñ proyektsiyaları.

**Canlı ilova:** https://chiuta.github.io/Hyper4D/

![Ekran körüntisi](screenshot.en.png)

## Bu ne

Hyper4D — mavı tehnik resim üslübında, "üçünci ölçümniñ ötesindeki" tasvirlevci geometriya içün bir fayllı ilovadır (`index.html`, SVG + JavaScript, kütüphanesiz). İki kategoriyası bar: **Kesitler** (4B bir cisim, törtünci ok boyunca ilerleyen 3B fezağa kesilgende nasıl körüngeni) ve **Politoplar** (real vaqıtta aylandırılğan 4B → 3B → 2B proyektsiyalar).

## İmkânlar

- **Kesitler:** ğipersfera, ğiperkonus, ğipersilindr, çift ğiperkonus (bikonus), "STRING Piramidası", ğipersilindr (qurulış), ğiperellipsoid, eğri tesseract, açılış (tor). Sıçqan ile sürüklengen noqtalı r(w) profili, cari kesitli bütün cisim, "ekinci kesim" (sfera ∩ 2B = daire).
- Ğipersfera içün körünişler: kesit, "2 yapışqan top", "2 qattı simit", "2 qurt (alma)" qurt sayısı saylanıp.
- Eğri tesseract içün: yüz / qırğı / tepe kesim istikametleri.
- **Politoplar:** 5-ücre, 8-ücre, 16-ücre, 24-ücre, 600-ücre, 120-ücre; duoprizmalar (3,3), (3,5) ve ög (P,Q); küp, oktaedr, dodekaedr, ikosaedr üzerinde piramidalar; "yıldız iskelet".
- Çift 4B aylanuv (XW ve YZ tüzlükleri), perspektiv yaki ortografik proyektsiya, toqtat/oyna, sür'at, "Toldurılğan yüzler".
- **Daa çoq politop ve 4B sürüklev (v2.1.0):** Politoplar astında altı yañı şekil — tetraedr, oktaedr, dodekaedr ve ikosaedr üzerinde **ğiperprizmalar** (köpyüzlü × kesim) (8·16·14, 12·30·28, 40·80·54, 24·72·70 tepe·qırğı·yüz) ve **tüzetilgen 5-ücre** (10·30·30) ile **tüzetilgen tesseract** (32·96·88; 64 üçburçluq + 24 kvadrat). Olarnıñ ep qırğı uzunlıqları teñdir ve Euler teşkerüvinden keçe (V − E + F − C = 0; ücre sayıları 6, 10, 14, 22, 10, 24); malümat metinleri romen ve ingliz tillerinde bar (diger tillerde ingilizce kösterile). Yañı **“Sürüklev 4B'de aylandıra”** töymesi: sürüklev endi 3B kamera yerine XW (ufqiy) ve YZ (şaqulı) aylanuv burçlarını deñiştire; **Shift** basılı tutuv bir sürüklev içün oña oşağanını yapa; öğretici açıq olğanda onıñ XW/YZ sürgüçlerini oynata. Matematikçi olmağanlar içün kirişüv öğreticisi v2.0.0'dan berli bar edi (aşağıda). Sürükleviniñ klaviatura mukabili yoq; öğretici sürgüçleriniki bar.
- **İnteraktiv 4B öğretici (v2.0.0):** sayuv cedveli ile ölçüm analogiyası (noqtadan tesseract'qa qadar), XY, XZ, YZ, XW, YW, ZW aylanuv tüzlükleri içün altı sürgüç, avtomatik bir tüzlükli yaki çift XW + YZ aylanuv ve tesseract, 24-ücre ve 120-ücre arasında deñiştirüv. Metinler 8 tilde; didaktik qıymetler.
- **Tam ğipercim ve klaviatura ile 4B aylanuv (v2.2.0):** başlıq bloku endi ğiperprizmalar, tüzetilgen 5-ücre/tesseract, ğiperpiramidalar ve duoprizmalar (ög P×Q dahil) içün tam V₄ qıymetini (çevre yarıçapı 1) köstere; er biri testlerde mustaqil tam 4B qabarıq qabuq cimi ile teşkerilgen. Klaviaturadan 4B aylanuv: Shift + ←/→ XW tüzlüginde, Shift + ↑/↓ YZ tüzlüginde aylandıra (öğretici sürgüçlerini de yürgize).
- Esaplanğan qıymetli başlıq bloku (cisim, tepe·qırğı·yüz — tilge köre V·M·F, S·A·F, V·E·F ve ilâh. dep yazılğan —, ğipercim V₄, ∠XW ve ∠YZ burçları).
- Politoplar içün Euler teşkerüvi: `tepeler − qırğılar + yüzler − ücreler = 0`; tepeler ve qırğılar çizilgen geometriyadan sayıla (ög P×Q duoprizması içün de); duoprizmalarda başlıq blokundaki kvadratlar ğına degil, esaslarnıñ köpburçluq yüzleri de sayıla. Yıldız iskelet içün kösterilmey.
- Politoplar içün klaviatura qısqa yolları: `P` yaki `Space` = toqtat/oyna, `←` `→` = evelki/soñki şekil (ipucu sahifede kösterile, 8 tilde).
- Sıçqan ile sürüklep aylandıruv, tekerlek yaki eki barmaq ile yaqınlaştıruv.
- "SVG saqla" töymesi (Politoplar ve "Bütün cisim + cari kesit" içün): cari diagrammanı müstaqil SVG faylı olaraq yükleyip ala (esaplanğan üslüpler ilovanıñ fonu ile beraber atributlarğa kopiyalana); maqalelerde yaki prezentatsiyalarda qullanmaq içün, yerli yapıla, ağsız.
- Politop diagrammasınıñ endi metin alternativi bar (cisim, V·M·F ve başlıq blokuna işaret ile `role="img"`), 8 tilde.
- 8 tilde interfeys: EN (ög), RO, FR, IT, ES, PT, DE, HU.
- Alet (til, kategoriya, şekil, körünüş) URL hash'inde aks etilir, şuña köre onı yer işaretine qoşmaq yaki paylaşmaq mümkün.

## Yañı imkânlar (1.1.0)

**Politoplar** astında, diagramma altında, yañı töymeler sırası (ilovanıñ 7 tilinde):
- **OBJ eksport (3B)**: politopnıñ tepeleri basqan anda 4B → 3B proyektsiyada (cari çift aylanuv ve perspektiv/ortografik rejim) ve qırğılar `l` sızıqları olaraq. Blender, MeshLab ve ilâh. içinde açıla (neni eksport etkeniñizni añıqlıqnen bilmek içün aylanuvnı toqtatıñız). Yüzlerni eksport etmey: yalıñız sızıqlar (iskelet).
- **JSON eksport (4B)**: çevre yarıçapı 1'ge normallaştırılğan 4B koordinatlar (x, y, z, w), indeks olaraq (0'dan) qırğılar ve yüzler, ve de sayılar. Sınalğan: 8-ücre = 16/32/24, 600-ücre = 120/720, 120-ücre = 600/1200 ve ilâh.
- **QR kod**: kod ilovanıñ ğumumiy adresini (`https://chiuta.github.io/Hyper4D/`; sahife diger HTTPS serverinden berilse, o sahifeniñ adresi) ve cari alet hash'ini (til, kategoriya, şekil, körünüş) ihtiva ete. Telefonda aynı körünüşni añıqlıqnen açmaq içün faydalı. Adres de kopiyalanıp ola. Yerli yaratıla; yalıñız QR moduli faylda olsa körüne.
- **Basma**: "Bas" töymesi (yaki Ctrl+P) endi qağıt içün üslüp cedveli qullana: aq fon, qaranğı sızıqlar, sekmesiz, töymesiz ve saylağıçsız. Evelleri qaranğı tema basıla edi. Resimler ekrandaki kibi qala (toldurılğan yüzlerniñ añıq körüniş brauzerdekinden basqıç aletine köre farqlı ola bilir).

İlovanıñ tilleri EN, RO, FR, IT, ES, PT, DE, HU'dır. FR/IT/ES/PT/DE/HU içün yañı tercimeler avtomatikdir, **ana tili olğanlar tarafından teşkerilmegen**.

## "fff-kit"

`index.html` içine yapıştırılğan modullar: `core`, `label`, `bundle`, `qr`. "Şeffaflıq" altbilgidegi nushadan açıla (ağ: 0 haricî soraw; `localStorage` içinde açar yoq, şuña köre yedek boştır). Kitsiz ilova aynı çalışa, lâkin QR töymesi olmay.

## Testler

`node tests/fff-r8.test.mjs` (Playwright, ağ bloklanğan; 41 teşkerüv): OBJ eksport JSON malümatından ve başlıq blokundaki burçlardan esaplanğan 4B aylanuv ile (ortografik ve perspektiv) mustaqil mukayese etile; 5-ücre…120-ücre ve duoprizmalar içün sayılar, tesseract'nıñ qırğı uzunlığı, keri deşifrelengen QR, 8 tilde yaftalar, basma rejimi (PDF), axe-core 0 qaide bozuv (dialog ve eki kategoriya dahil), 360 px, kitsiz.

## Qullanıcı rehberi

1. Tilni başlıq köşesindeki saylağıçtan saylañız (EN / RO / FR / IT / ES / PT / DE / HU).
2. Kategoriyanı saylañız: **Kesitler** yaki **Politoplar**.
3. Kesitler içün: cisim saylañız (meselâ "Ğipersfera") ve törtünci ok boyunca yürmek içün r(w) profilindeki noqtanı sürüklep yaki `w` sürgüçini yürgizip, cismni aylandırmaq içün onı sürükleñiz.
4. Ekinci kesim içün "2B'ge doğru kesimni köster" qutusını işaretleñiz (saylanğan tilde); ğipersfera içün "2 yapışqan top", "2 qattı simit", "2 qurt" körünişlerini sınañız.
5. Politoplar içün: 4B köpyüzlü saylañız, soñra aylanuv içün "Toqtat"/"Oyna", sür'at sürgüçi ve toldurılğan yüzler içün "Toldurılğan yüzler"ni qullanıñız; perspektiv ve ortografik proyektsiya arasında deñiştiriñiz.
6. Ög duoprizma içün P ve Q qıymetlerini cedvellerden saylañız.
7. Cari alet tamamen paylaşmaq içün brauzerdeki adresni kopiyalañız (hash `#lang=…&cat=…&shape=…`).

## Mahremiyet ve ağ

- Kodda yerli saqlav (1.1.0'da da yoq: eksportlar talap üzerine yüklenip alınğan fayllardır) (`localStorage`, `IndexedDB`), cookie yaki ağ çağırışları (`fetch`/XHR) tapmadım; hiç bir haricî skript, şrift yaki resim yüklenmey.
- Navigatsiya aleti yalıñız URL hash'inde saqlana (`replaceState`).
- Fayldaki yekâne `http` adresi standart SVG isim fezasıdır (`www.w3.org`), baylanış yoq.

## Yerli / oflayn çalıştıruv

`index.html` faylını yükleñiz ve brauzerde açıñız; internetsiz tam çalışa (ilovanıñ altbilgisi şöyle der: "Oflayn alet, haricî bağlılıqlar yoq").

## Tarih / Deñişiklikler jurnalı

### 1.2.7 — 2026-10-23

- fff-kit 1.2.0 audit: i18n-parity ihtarı yalan müsbettir (açarlar çalışuv vaqtında tamamlana); `fff.config.json` içinde esaslı istisna olaraq belgelengen. Fonktsional deñişiklik yoq.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tokunuv nişanları ve eñ kiçik metin ölçüsi. Tokunuv nişanları/metin ilovada tüzetildi.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600 000 iteratsiyalı PBKDF2, clickjacking'ge qarşı qorçalav.

### 1.2.3 — 2026-10-22
- Mobil: metin eñ az 12 px'tir ve dar ekranlarda töymeler ile alanlar tokunuv nişanları büyükleridir.
- “Buy Me a Coffee” töymesi endi idare elementleri üzerinde yüzmey; sahife soñunda yerleşe.

### 1.2.2 — 2026-10-22
- Tercime tüzetüvi: şeffaflıq panelindeki tasvir (ve isim) endi interfeys tilini ardınca bara.

### 1.2.1 — 2026-10-22
- Yapışqan toplar bölgesiniñ yaftası (qutuplar, ekvator, A/B tarafqa) endi tercime etilgen ve til deñişkende yañara.

### 2026 senesi 14 oktyabr (v1.1.0)
- Politoplar astında yañılıq: OBJ ve JSON eksport, aletniñ QR kodu, basma üslüp cedveli; "Şeffaflıq" penceresi (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: skript hash'i yañıdan esaplandı.

### 2026 senesi 12 oktyabr (v1.0.0)
- 1.0.0 — 2026-10-12: nusha ve soñki yañartuv tarihı ilovada kösterile

### 2026 senesi 11 oktyabr (üçünci yazma)
- Politop diagrammasını ve bütün cisim + kesitni SVG olaraq saqlav.
- Aylanğan proyektsiya diagramması endi `aria-hidden` degil: metin tasviri (cisim, V·M·F) bar, şekil yaki til deñişkende yañara.

### 2026 senesi 11 oktyabr (ekinci yazma)
- Qabarıq politoplar içün Euler teşkerüvi (V − E + F − C = 0), `P`/`Space` ve `←`/`→` klaviatura qısqa yolları, başlıq blokundaki V·M·F yaftası yeti tilniñ barısına tercime etildi (ingilizcede "M" manasız edi), 7 tilde yañı tercimeler.
- CSP siyaseti: `'unsafe-inline'` yerine hash'li `script-src`.

### 2026 senesi 11 oktyabr
- Irişilebilirlik: çalışma alanı <main> içine alındı, kategoriya çubuğı `tablist` rolü ile `div` elementi oldı (axe: 0 qaide bozuv).
- Qatı CSP ilâve etildi (ağsız, haricî resurssız).

## Lisenziya

İlovanıñ kodu ve strukturası içün MIT — `LICENSE` faylına baqıñız. Faylğa kirsetilgen üçünci taraf kütüphaneleri öz lisenziyalarını saqlay.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlanış: alexio@trom.tf.
