# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.1 (antaŭa: v2.2.6) · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene (neniu reto necesas)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaga esplorilo de geometrio en la kvara dimensio: sekcoj de hiperkorpoj kaj projekcioj de regulaj hiperpoliedroj.

**Retmetita aplikaĵo:** https://chiuta.github.io/Hyper4D/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Hyper4D estas unudosiera aplikaĵo (`index.html`, SVG + JavaScript, sen bibliotekoj) por priskriba geometrio «preter la tria dimensio», laŭ stilo de blua teknika desegnaĵo. Ĝi havas du kategoriojn: **Sekcoj** (kiel aspektas 4D-korpo tranĉita de 3D-spaco, moviĝante laŭ la kvara akso) kaj **Hiperpoliedroj** (4D → 3D → 2D projekcioj rotaciantaj en reala tempo).

## Funkcioj

- **Sekcoj:** hipersfero, hiperkono, hipercilindro, duobla hiperkono (bikono), «STRING-piramido», hipercilindro (konstruo), hiperelipsoido, oblikva tesarakto, disfaldo (reto). La profilo r(w) kun punkto tirata per muso, la tuta korpo kun la nuna sekco, la «dua tranĉo» (sfero ∩ 2D = cirklo).
- Por la hipersfero, vidoj: sekco, «2 gluitaj pilkoj», «2 plenaj toroj», «2 vermoj (la pomo)» kun elektebla nombro de vermoj.
- Por la oblikva tesarakto: tranĉdirektoj vizaĝo / rando / verto.
- **Hiperpoliedroj:** 5-ĉelo, 8-ĉelo, 16-ĉelo, 24-ĉelo, 600-ĉelo, 120-ĉelo; duoprismoj (3,3), (3,5) kaj propra (P,Q); piramidoj super la kubo, okedro, dekduedro, dudekedro; «stela skeleto».
- Duobla 4D-rotacio (la ebenoj XW kaj YZ), perspektiva aŭ ortografia projekcio, paŭzo/ludo, rapideco, «Plenaj vizaĝoj».
- **Pliaj hiperpoliedroj kaj 4D-tirado (v2.1.0):** ses novaj formoj sub Hiperpoliedroj — **hiperprismoj** (plurfaco × segmento) super la tetraedro, okedro, dekduedro kaj dudekedro (8·16·14, 12·30·28, 40·80·54, 24·72·70 vertoj·randoj·vizaĝoj), kaj la **rektifita 5-ĉelo** (10·30·30) kaj **rektifita tesarakto** (32·96·88; 64 trianguloj + 24 kvadratoj). Ĉiuj havas unuformajn randlongojn kaj trapasas la kontrolon de Euler (V − E + F − C = 0, kun ĉelnombroj 6, 10, 14, 22, 10, 24); la informtekstoj ekzistas en la rumana kaj angla (aliaj lingvoj montras la anglan). Nova butono **«Tirado rotacias en 4D»**: tirado tiam ŝanĝas la rotaciajn angulojn XW (horizontale) kaj YZ (vertikale) anstataŭ la 3D-kameraon; teni **Shift** faras same por unu tirado; kiam la lernilo estas malfermita, ĝi movas ĝiajn ŝovilojn XW/YZ. La enkonduka lernilo por nematematikistoj jam ekzistis ekde v2.0.0 (sube). Tirado ne havas klavaran ekvivalenton; la ŝoviloj de la lernilo havas.
- **Interaga 4D-lernilo (v2.0.0):** dimensia analogio kun kalkultabelo (de punkto ĝis tesarakto), ses ŝovilojn por la rotaciaj ebenoj XY, XZ, YZ, XW, YW, ZW, aŭtomata rotacio en unu ebeno aŭ duobla XW + YZ, kaj ŝaltado inter la tesarakto, 24-ĉelo kaj 120-ĉelo. Tekstoj en 8 lingvoj; didaktikaj valoroj.
- **Preciza hipervolumeno kaj klavara 4D-rotacio (v2.2.0):** la titolbloko nun montras la precizan V₄ (ĉirkaŭcirkla radiuso 1) por la hiperprismoj, la rektifita 5-ĉelo/tesarakto, la hiperpiramidoj kaj la duoprismoj (inkluzive de la propra P×Q), ĉiu kontrolita en la testoj kontraŭ sendependa preciza 4D-volumeno de konveksa koverto. 4D-rotacio per klavaro: Shift + ←/→ rotacias en la ebeno XW, Shift + ↑/↓ en la ebeno YZ (ĝi ankaŭ stiras la ŝovilojn de la lernilo).
- Titolbloko kun kalkulitaj valoroj (korpo, vertoj·randoj·vizaĝoj — etikedita V·M·F, S·A·F, V·E·F ktp. laŭ la lingvo —, hipervolumeno V₄, la anguloj ∠XW kaj ∠YZ).
- Kontrolo de Euler por hiperpoliedroj: `vertoj − randoj + vizaĝoj − ĉeloj = 0`, kie vertoj kaj randoj estas kalkulitaj el la desegnita geometrio (ankaŭ por la propra duoprismo P×Q); por duoprismoj ankaŭ la plurlateraj vizaĝoj de la bazoj estas kalkulitaj, ne nur la kvadrataj el la titolbloko. Ĝi ne estas montrata por la stela skeleto.
- Klavarkombinoj por Hiperpoliedroj: `P` aŭ `Space` = paŭzo/ludo, `←` `→` = antaŭa/sekva formo (aludo montrata en la paĝo, en 8 lingvoj).
- Rotacio per tirado per la muso, zomo per la rado aŭ per du fingroj.
- Butono «Konservi SVG» (por Hiperpoliedroj kaj por «Tuta korpo + nuna sekco»): elŝutas la nunan diagramon kiel memstaran SVG-dosieron (la komputitaj stiloj estas kopiitaj en atributojn, kun la fono de la aplikaĵo), por artikoloj aŭ prezentoj; ĝi okazas loke, sen reto.
- La diagramo de la hiperpoliedro nun havas tekstan alternativon (`role="img"` kun la korpo, V·M·F kaj indiko al la titolbloko), en 8 lingvoj.
- Interfaco en 8 lingvoj: EN (defaŭlta), RO, FR, IT, ES, PT, DE, HU.
- La stato (lingvo, kategorio, formo, vido) estas reflektita en la URL-haketo, tiel ke ĝi povas esti legosignita aŭ komunigita.

## Novaj funkcioj (1.1.0)

Sub **Hiperpoliedroj**, sub la diagramo, nova vico de butonoj (en la 7 lingvoj de la aplikaĵo):
- **OBJ-eksporto (3D)**: la vertoj de la hiperpoliedro en la projekcio 4D → 3D en la momento de premo (la nuna duobla rotacio kaj perspektiva/ortografia reĝimo) kaj la randoj kiel linioj `l`. Ĝi malfermiĝas en Blender, MeshLab ktp. (paŭzigu la rotacion por scii precize, kion vi eksportas). Ĝi ne eksportas vizaĝojn: ĝi estas nur la linioj (skeleto).
- **JSON-eksporto (4D)**: la 4D-koordinatoj (x, y, z, w), normigitaj al ĉirkaŭcirkla radiuso 1, la randoj kaj vizaĝoj kiel indeksoj (de 0), plus la nombroj. Testita: 8-ĉelo = 16/32/24, 600-ĉelo = 120/720, 120-ĉelo = 600/1200 ktp.
- **QR-kodo**: la kodo enhavas la publikan adreson de la aplikaĵo (`https://chiuta.github.io/Hyper4D/`; kiam la paĝo estas servata de alia HTTPS-gastiganto, la adreson de tiu paĝo) plus la nunan staton-haketon (lingvo, kategorio, formo, vido). Utila por malfermi ĝuste la saman vidon en telefono. La adreso ankaŭ povas esti kopiita. Ĝi estas generata loke; ĝi aperas nur se la QR-modulo estas en la dosiero.
- **Presado**: la butono «Presi» (aŭ Ctrl+P) nun uzas stilfolion por papero: blanka fono, malhelaj linioj, neniuj langetoj, butonoj aŭ elektiloj. Antaŭe oni presis la malhelan etoson. La desegnaĵoj restas tiuj de la ekrano (la preciza aspekto de plenaj vizaĝoj povas diferenci de tiu de la foliumilo, laŭ la presilo).

La lingvoj de la aplikaĵo estas EN, RO, FR, IT, ES, PT, DE, HU. La novaj tradukoj en FR/IT/ES/PT/DE/HU estas aŭtomataj, **ne kontrolitaj de denaskaj parolantoj**.

## La «fff-kit»

Moduloj algluitaj en `index.html`: `core`, `label`, `bundle`, `qr`. «Travidebleco» malfermiĝas el la versio en la piedlinio (reto: 0 eksteraj petoj; ne ekzistas ŝlosiloj en `localStorage`, do la sekurkopio estas malplena). Sen la kit, la aplikaĵo funkcias same, sed sen la QR-butono.

## Testoj

`node tests/fff-r8.test.mjs` (Playwright, reto blokita; 41 kontroloj): la OBJ-eksporto estas komparata sendepende kun la 4D-rotacio komputita el la JSON-datumoj kaj el la anguloj en la titolbloko (ortografia kaj perspektiva), nombroj por 5-ĉelo…120-ĉelo kaj duoprismoj, la randlongo de la tesarakto, QR malkodita reen, etikedoj en 8 lingvoj, presa reĝimo (PDF), axe-core 0 malobservoj (inkluzive de la dialogo, ambaŭ kategorioj), 360 px, sen la kit.

## Uzogvidilo

1. Elektu la lingvon per la elektilo en la angulo de la kapo (EN / RO / FR / IT / ES / PT / DE / HU).
2. Elektu la kategorion: **Sekcoj** aŭ **Hiperpoliedroj**.
3. Por sekcoj: elektu korpon (ekzemple «Hipersfero») kaj tiru la punkton sur la profilo r(w) aŭ movu la ŝovilon `w` por vojaĝi laŭ la kvara akso; tiru la korpon por rotacii ĝin.
4. Marku «Montri la tranĉon al 2D» (en la elektita lingvo) por la dua tranĉo; por la hipersfero provu la vidojn «2 gluitaj pilkoj», «2 plenaj toroj», «2 vermoj».
5. Por hiperpoliedroj: elektu 4D-plurfacon, poste «Paŭzo»/«Ludo» por la rotacio, la rapidan ŝovilon kaj «Plenaj vizaĝoj» por plenaj vizaĝoj; ŝaltu inter perspektiva kaj ortografia projekcio.
6. Por la propra duoprismo elektu la valorojn P kaj Q el la listoj.
7. Kopiu la adreson el la foliumilo por komuniki precize la nunan staton (haketo `#lang=…&cat=…&shape=…`).

## Privateco kaj reto

- Mi trovis en la kodo nenian lokan konservon (eĉ ne en 1.1.0: la eksportoj estas dosieroj elŝutitaj laŭpete) (`localStorage`, `IndexedDB`), kuketojn aŭ retvokojn (`fetch`/XHR); neniuj eksteraj skriptoj, tiparoj aŭ bildoj estas ŝargataj.
- La navigada stato estas konservata nur en la URL-haketo (`replaceState`).
- La sola `http`-adreso en la dosiero estas la norma SVG-nomspaco (`www.w3.org`), sen konekto.

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin en foliumilo; ĝi funkcias plene sen interreto (la piedlinio de la aplikaĵo diras: «Senreta ilo, sen eksteraj dependecoj»).

## Historio / Ŝanĝolisto

### 1.2.7 — 2026-10-23

- Revizio de fff-kit 1.2.0: la averto pri i18n-egaleco estas falsa pozitivo (la ŝlosiloj estas kompletigitaj ĉe rulado); dokumentita kiel pravigita escepto en `fff.config.json`. Neniu funkcia ŝanĝo.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco. Tuŝcelaj areoj/teksto korektitaj en la aplikaĵo.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking.

### 1.2.3 — 2026-10-22
- Poŝtelefono: la teksto estas almenaŭ 12 px kaj butonoj kaj kampoj havas pli grandajn tuŝcelojn sur mallarĝaj ekranoj.
- La butono “Buy Me a Coffee” ne plu flosas super la regiloj; ĝi estas ĉe la fino de la paĝo.

### 1.2.2 — 2026-10-22
- Korekto de traduko: la priskribo (kaj nomo) en la travidebleca panelo nun sekvas la interfacan lingvon.

### 1.2.1 — 2026-10-22
- La etikedo de la zono de gluitaj pilkoj (poloj, ekvatoro, al A/B) nun estas tradukita kaj ĝisdatiĝas kiam la lingvo ŝanĝiĝas.

### 14 oktobro 2026 (v1.1.0)
- Nova sub Hiperpoliedroj: OBJ- kaj JSON-eksporto, QR-kodo de la stato, presa stilfolio; la fenestro «Travidebleco» (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: la haketo de la skripto rekalkulita.

### 12 oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026 (tria enskribo)
- SVG-konservo por la diagramo de la hiperpoliedro kaj por la tuta korpo + sekco.
- La diagramo de la rotacianta projekcio ne plu estas `aria-hidden`: ĝi havas tekstan priskribon (korpo, V·M·F), ĝisdatigatan kiam la formo aŭ la lingvo ŝanĝiĝas.

### 11 oktobro 2026 (dua enskribo)
- Kontrolo de Euler (V − E + F − C = 0) por konveksaj hiperpoliedroj, klavarkombinoj `P`/`Space` kaj `←`/`→`, la etikedo V·M·F de la titolbloko tradukita en ĉiujn 7 lingvojn (en la angla «M» ne havis sencon), novaj tradukoj en 7 lingvoj.
- CSP-politiko: `script-src` kun haketo anstataŭ `'unsafe-inline'`.

### 11 oktobro 2026
- Alirebleco: la labora areo estas envolvita en <main>, la kategoria breto fariĝis elemento `div` kun la rolo `tablist` (axe: 0 malobservoj).
- Aldonita strikta CSP (neniu reto, neniuj eksteraj rimedoj).

## Licenco

MIT por la kodo kaj strukturo de la aplikaĵo — vidu la dosieron `LICENSE`. Ĉiuj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf.
