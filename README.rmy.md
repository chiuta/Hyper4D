# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.1 (angleder: v2.2.6) · **Ultimo kerdini nevipen:** 2026-11-22

**Stari:** stabilo · **Offline:** kompleto (naj trebul rjetea)

Chhiba le interfaceski: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivo cherdipen le geometriake ki shtarto dimenzia: pharavipena le hipertruparenge thaj proiekcie le regulare politopenge.

**Aplikacia ando trajo:** https://chiuta.github.io/Hyper4D/

![Screenshot](screenshot.en.png)

## So si

Hyper4D si jekh aplikacia ando jekh file (`index.html`, SVG + JavaScript, bi biblioteki) vash i deskriptivo geometria "pashal i trito dimenzia", ando stilo le nilaje technikane crtezosko. Si late duj kategorie: **Pharavipena** (sar dikhel pe jekh 4D trup kana si pharado katar jekh 3D than, phirindoj pashal i shtarto os) thaj **Politopi** (4D → 3D → 2D proiekcie so phiren ando chacho cajt).

## Funkcie

- **Pharavipena:** hipersfera, hiperkonos, hiperciliindro, dujto hiperkonos (bikonos), "STRING Piramida", hiperciliindro (konstrukcia), hiperelipsoido, kozo tesserakto, lashardipen (plano). O profilo r(w) save punkto so si chido le muiesa, o savoro trup save akanutne pharavipnasa, o "dujto pharavipen" (sfera ∩ 2D = kruga).
- Vash i hipersfera, dikhipena: pharavipen, "2 ghelo-ando-jekh balle", "2 zorale tori", "2 chirmia (o phabaj)" save alosardo numero chirmienge.
- Vash o kozo tesserakto: pharavipnaske direkcie lica / muchi / verfo.
- **Politopi:** 5-celula, 8-celula, 16-celula, 24-celula, 600-celula, 120-celula; duoprizme (3,3), (3,5) thaj korkorro (P,Q); piramidi opral i kuba, o oktaedro, o dodekaedro, o ikosaedro; "sterno skeleto".
- Duplo 4D rotacia (e planuri XW thaj YZ), perspektiva vaj ortografiko proiekcia, pauza/play, lektiv, "Zorale lica".
- **Majbut politopi thaj 4D rotacia chibasa (v2.1.0):** shov nevi forme tela Politopi — **hiperprizme** (poliedro × sekmento) opral o tetraedro, o oktaedro, o dodekaedro thaj o ikosaedro (8·16·14, 12·30·28, 40·80·54, 24·72·70 verfa·muchi·lica), thaj o **rektifikuimo 5-celula** (10·30·30) thaj o **rektifikuimo tesserakto** (32·96·88; 64 trikuntura + 24 patratura). Sa si len jek mereta le muchenqi thaj chachuno Euler (V − E + F − C = 0, le numerosa le celulengo 6, 10, 14, 22, 10, 24); o lekhipena le informaciake si ande romani thaj anglikani chhib (le aver chhiba sikavena o anglikano). Neva buton **“Rotacia 4D chibasa”**: o chibalipen paluder paruvel le uglura le rotaciake XW (orizontalo) thaj YZ (vertikalo) ande than le 3D kameraki; te dikhes **Shift** kerel o isto vash jekh chibalipen; kana si putardo o tutorialo, sikavel pe lesko slajderi XW/YZ. O angluno tutorialo vash o manush so naj matematichi sas dija katar i versia v2.0.0 (tele). O chibalipen naj leske klaviatura, le slajderi le tutorialoske si.
- **Interaktivo 4D tutorialo (v2.0.0):** dimenzionalo analogia jekha tabelasa le numerenge (katar o punkto dži o tesserakto), shov slajderi vash le planuri le rotaciake XY, XZ, YZ, XW, YW, ZW, automatiko rotacia ando jekh plano vaj dupli XW + YZ, thaj paruvipen maskar o tesserakto, o 24-celula thaj o 120-celula. Lekhipena ande 8 chhiba; didaktika vrednosti.
- **Chacho hipervolumo thaj rotacia 4D katar i klaviatura (v2.2.0):** o bloko le anavesko akana sikavel o chacho V₄ (radiuso le trujalo 1) vash le hiperprizme, o rektifikuimo 5-celula/tesserakto, le hiperpiramidi thaj le duoprizme (vi o korkorro P×Q), sako dikhlo ando testuri jekha nezavisimo chachuno 4D konvekso-obvoj volumosa. Rotacia 4D katar i klaviatura: Shift + ←/→ phirel ando plano XW, Shift + ↑/↓ ando YZ (vi bashavel le slajderen le tutorialoske).
- Jekh bloko le anavesko le kalkulime vrednostenca (o trup, verfa·muchi·lica — akhardo V·M·F, S·A·F, V·E·F thaj aver, pe lesko chhib —, o hipervolumo V₄, o uglura ∠XW thaj ∠YZ).
- Euler dikhipen vash o politopi: `verfa − muchi + lica − celule = 0`, le verfa thaj le muchi genime katar i geometria so si crtime (vi vash o korkorro duoprizma P×Q); vash le duoprizme genen pe vi le poligonalo lica le bazenge, na numai le patratura katar o bloko le anavesko. Na sikavel pe vash o sterno skeleto.
- Klaviaturaki chhibalipena vash o Politopi: `P` vaj `Space` = pauza/play, `←` `→` = angluni/aglutni forma (ladzhavipen sikado ki pagina, ande 8 chhiba).
- Rotacia le chibalipnasa le muiesa, zum le rotasa vaj duje angushtenca.
- Buton "Garav SVG" (vash o Politopi thaj vash o "Savoro trup + akanutno pharavipen"): vazdel o akanutno diagrama sar jekh korkorro SVG file (le kalkulime stilura si kopirime ande atributi, le fonosa la aplikaciako), vash lila vaj prezentacie; kerel pe than-ande, bi rjetea.
- O diagrama le politopesko akana si les jekh lekhipnasko alternativo (`role="img"` le trupesa, V·M·F thaj jekh dikhipen ko bloko le anavesko), ande 8 chhiba.
- Interface ande 8 chhiba: EN (anglune), RO, FR, IT, ES, PT, DE, HU.
- O stari (chhib, kategoria, forma, dikhipen) sikavel pe ando hash le URL, vaj shaj ladzharel pe vaj del pe.

## Neve funkcie (1.1.0)

Tela **Politopi**, tele le diagramatar, jekh nevi rinda butonenqi (ande 7 chhiba la aplikaciake):
- **OBJ eksporto (3D)**: o verfa le politopesko ande 4D → 3D proiekcia ando momento kana pe chhivel (i akanutni duplo rotacia thaj o perspektiva/ortografiko modo) thaj le muchi sar rindi `l`. Putrel pe ando Blender, MeshLab thaj aver (kher pauza la rotaciake te janes chachimasa so eksportines). Na eksportil lica: si numai le rindi (jekh skeleto).
- **JSON eksporto (4D)**: le 4D koordinati (x, y, z, w), normalizime ko radiuso le trujalo 1, le muchi thaj le lica sar indeksi (katar o 0), thaj le numera. Testime: 8-celula = 16/32/24, 600-celula = 120/720, 120-celula = 600/1200 thaj aver.
- **QR kodo**: o kodo si ande lesko i publiko adresa la aplikaciaki (`https://chiuta.github.io/Hyper4D/`; kana i pagina si dini katar aver HTTPS host, i adresa kale pagineki) thaj o akanutno stari hash (chhib, kategoria, forma, dikhipen). Hasnisardo te putres chachimasa o isto dikhipen pe telefono. I adresa shaj kopirinel pe vi. Kerdo than-ande; sikavel pe numai te si o QR modulo ando file.
- **Printisaripen**: o buton "Printisar" (vaj Ctrl+P) akana hasnil jekh stilo vash lil: parno fonos, tamnona rindi, bi tabi, butona vaj alosarde. Angleder printisardas pe o tamno tema. O crtezura si sar ando ekrano (o chacho dikhipen le zorale licengo shaj te si aver sar ando browseri, pala o printeri).

I chhiba la aplikaciake si EN, RO, FR, IT, ES, PT, DE, HU. O neve lekhipena ande FR/IT/ES/PT/DE/HU si automatike, **na dikhle katar manusha so duen e chhib sar dej**.

## O "fff-kit"

Moduli chhide ando `index.html`: `core`, `label`, `bundle`, `qr`. "Transparentsia" putrel pe katar i versia ando talpo (rjetea: 0 avrutne kerdipena; naj kilya ando `localStorage`, vaj o bekap si chucho). Bi o kit, i aplikacia kerel o isto, numai bi o QR buton.

## Testuri

`node tests/fff-r8.test.mjs` (Playwright, rjetea phanglo; 41 dikhipena): o OBJ eksporto si pashe-pashe dikhlo nezavisimo le 4D rotaciasa kalkulime katar o JSON lek ha le uglurendar ando bloko le anavesko (ortografiko thaj perspektiva), numera vash 5-celula…120-celula thaj duoprizme, i dilaki le tesserakteski, QR palpale dekodisardo, le anava ande 8 chhiba, o modo vash printisaripen (PDF), axe-core 0 gresheli (vi o dijalogo, duj kategorie), 360 px, bi o kit.

## Ghid le manushenge

1. Ale i chhib katar o alosaripen ko ungli le chakavko (EN / RO / FR / IT / ES / PT / DE / HU).
2. Ale i kategoria: **Pharavipena** vaj **Politopi**.
3. Vash o pharavipena: ale jekh trup (sar "Hipersfera") thaj chibal o punkto upral o profilo r(w) vaj chal o slajderi `w` te phires pashal i shtarto os; chibal o trup te rotirines les.
4. Lashar "Sikav o pharavipen ko 2D" (ande i chhib so ale) vash o dujto pharavipen; vash i hipersfera misho le dikhipena "2 ghelo-ando-jekh balle", "2 zorale tori", "2 chirmia".
5. Vash o politopi: ale jekh 4D poliedro, pale "Pauza"/"Play" vash i rotacia, o slajderi le lektivesko thaj "Zorale lica" vash zorale lica; paruv maskar perspektiva thaj ortografiko proiekcia.
6. Vash o korkorro duoprizma ale le vrednosti P thaj Q katar le rindi.
7. Kopirin i adresa katar o browseri te ladzhares chachimasa o akanutno stari (hash `#lang=…&cat=…&shape=…`).

## Privatnost thaj rjetea

- Ande o kodo na arakhlem nisavo lokalno garavipen (na vi ande 1.1.0: le eksporturi si file so ichal pe kana mangel pe) (`localStorage`, `IndexedDB`), cookies vaj kerdipena ki rjetea (`fetch`/XHR); na ichal pe avrutne skripturi, fontura vaj kipura.
- O stari le navigaciako garavol pe numai ando hash le URL (`replaceState`).
- I jekhutni adresa `http` ando file si o standardo SVG namespace (`www.w3.org`), bi jekh phanglipen.

## Chalipen lokalo / offline

Ichal tele o `index.html` thaj putr les ando browseri; kerel buti kompleto bi internetosko (ando talpo la aplikaciako si lekhimo: "Offline instrumento, bi avrutne zavisimosti").

## Istoria / Changelog

### 1.2.7 — 2026-10-23

- fff-kit 1.2.0 audito: o upozorenje vash i18n-parity si falshivo pozitivo (le kilya pherde pe ando chalipen); lekhardo sar jekh zakonosko iskluchenje ando `fff.config.json`. Naj funkcionalo paruvipen.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: le than vash o ungli thaj o minimo baripen le lekhipneskoro. Le than/lekhipen thode ando rakhipen ande i aplikacia.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 600.000 iteraciasa, arakhipen kontra clickjacking.

### 1.2.3 — 2026-10-22
- Mobilo: o lekhipen si le mimo 12 px thaj le butona thaj le than si le mai bare thana vash o ungli pe chhinde ekrani.
- O buton “Buy Me a Coffee” na ushtel tele upral o kontroli; si ando agor la paginako.

### 1.2.2 — 2026-10-22
- Dilaki le chhibaki: o lekhipen (thaj o anav) ando panelo le transparentsiako akana phiren pala i chhib le interfaceski.

### 1.2.1 — 2026-10-22
- O lekhipen le zonako le balle ghele-ando-jekh (poli, ekvatoro, ko A/B) akana si ande aver chhib thaj paruvel pe kana paruvel pe i chhib.

### 14 oktombri 2026 (v1.1.0)
- Neo tela Politopi: OBJ thaj JSON eksporto, QR kodo le stareske, stilo vash printisaripen; o prozoro "Transparentsia" (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: o hash le skripturesko kalkulimo palpale.

### 12 oktombri 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i versia thaj i data le ultimo nevipnasko sikavel pe ande i aplikacia

### 11 oktombri 2026 (trito lekhipen)
- SVG garavipen vash o diagrama le politopesko thaj vash o savoro trup + pharavipen.
- O diagrama le proiekciako so phirel na si pale `aria-hidden`: si les jekh lekhipnasko dikhipen (trup, V·M·F), kerdo nevo kana paruvel pe i forma vaj i chhib.

### 11 oktombri 2026 (dujto lekhipen)
- Euler dikhipen (V − E + F − C = 0) vash o konveksa politopi, klaviaturaki chhibalipena `P`/`Space` thaj `←`/`→`, o lekhipen V·M·F ando bloko le anavesko dino ande sa 7 chhiba (ande anglikani "M" na sas les nisavo ghuvo), neve lekhipena ande 7 chhiba.
- CSP politika: `script-src` jekha hashasa ande than le `'unsafe-inline'`.

### 11 oktombri 2026
- Akcesibilitato: o than le butiako si chhido ando <main>, i rinda le kategoriengi sas jekh `div` element le rolasa `tablist` (axe: 0 gresheli).
- Thodino jekh zuralo CSP (bi rjetea, bi avrutne resursi).

## Licenca

MIT vash o kodo thaj i struktura la aplikaciake — dikh o file `LICENSE`. Sa le biblioteki le trito rigake so si ando file ashavel len peskre licenci.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf.
