# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.1 (prior: v2.2.6) · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retiaculo:** plene (nullum retiaculum necessarium est)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Explorator interactivus geometriae in quarta dimensione: sectiones hypercorporum et proiectiones polytoporum regularium.

**Applicatio in rete:** https://chiuta.github.io/Hyper4D/

![Imago tabulae](screenshot.en.png)

## Quid sit

Hyper4D est applicatio unius fasciculi (`index.html`, SVG + JavaScript, sine bibliothecis) ad geometriam descriptivam «ultra tertiam dimensionem», in stilo descriptionis technicae caeruleae. Duas categorias habet: **Sectiones** (qualis appareat corpus 4D, cum spatio 3D secatur, per quartum axem progrediens) et **Polytopa** (proiectiones 4D → 3D → 2D tempore reali rotatae).

## Facultates

- **Sectiones:** hypersphaera, hyperconus, hypercylindrus, hyperconus duplex (biconus), «Pyramis STRING», hypercylindrus (constructio), hyperellipsoides, tesseractum obliquum, explicatio (retis). Figura r(w) cum puncto mure tracto, totum corpus cum sectione praesenti, «secunda sectio» (sphaera ∩ 2D = circulus).
- Pro hypersphaera, species: sectio, «2 pilae conglutinatae», «2 tori solidi», «2 vermes (malum)» cum numero vermium eligibili.
- Pro tesseracto obliquo: directiones sectionis facies / latus / vertex.
- **Polytopa:** 5-cellula, 8-cellula, 16-cellula, 24-cellula, 600-cellula, 120-cellula; duoprismata (3,3), (3,5) et arbitraria (P,Q); pyramides super cubum, octahedrum, dodecahedrum, icosahedrum; «sceleton stellatum».
- Rotatio duplex 4D (plana XW et YZ), proiectio perspectiva vel orthographica, intermissio/ludus, celeritas, «Facies solidae».
- **Plura polytopa et tractio 4D (v2.1.0):** sex novae formae sub Polytopis — **hyperprismata** (polyhedrum × segmentum) super tetrahedrum, octahedrum, dodecahedrum et icosahedrum (8·16·14, 12·30·28, 40·80·54, 24·72·70 vertices·latera·facies), et **5-cellula rectificata** (10·30·30) et **tesseractum rectificatum** (32·96·88; 64 trianguli + 24 quadrata). Omnia latera aequalia habent et probationem Euleri superant (V − E + F − C = 0, cum numeris cellularum 6, 10, 14, 22, 10, 24); textus informativi Romanice et Anglice exstant (aliae linguae Anglicum ostendunt). Novum bulla **«Tractio in 4D rotat»**: tractio tum angulos rotationis XW (horizontalem) et YZ (verticalem) mutat loco camerae 3D; **Shift** tenere idem facit pro una tractione; aperto tutorio, regulas eius XW/YZ movet. Tutorium introductorium pro non-mathematicis iam inde a v2.0.0 exstabat (infra). Tractio nullum correlativum clavium habet; regulae tutorii habent.
- **Tutorium interactivum 4D (v2.0.0):** analogia dimensionalis cum tabula numerationis (a puncto ad tesseractum), sex regulae pro planis rotationis XY, XZ, YZ, XW, YW, ZW, rotatio automatica in uno plano vel duplex XW + YZ, et mutatio inter tesseractum, 24-cellulam et 120-cellulam. Textus in 8 linguis; valores didactici.
- **Hypervolumen exactum et rotatio 4D clavibus (v2.2.0):** tabula tituli nunc V₄ exactum (radius circumscriptus 1) ostendit pro hyperprismatis, 5-cellula/tesseracto rectificatis, hyperpyramidibus et duoprismatis (etiam arbitrario P×Q), unoquoque in probationibus cum volumine 4D exacto involucri convexi independenti comparato. Rotatio 4D e claviatura: Shift + ←/→ in plano XW rotat, Shift + ↑/↓ in plano YZ (etiam regulas tutorii movet).
- Tabula tituli cum valoribus computatis (corpus, vertices·latera·facies — V·M·F, S·A·F, V·E·F etc. inscripta pro lingua —, hypervolumen V₄, anguli ∠XW et ∠YZ).
- Probatio Euleri pro polytopis: `vertices − latera + facies − cellulae = 0`, verticibus et lateribus e geometria depicta numeratis (etiam pro duoprismate arbitrario P×Q); pro duoprismatis facies polygonae basium quoque numerantur, non solum quadratae e tabula tituli. Pro sceleto stellato non ostenditur.
- Compendia clavium pro Polytopis: `P` vel `Space` = intermissio/ludus, `←` `→` = forma prior/sequens (monitum in pagina ostensum, in 8 linguis).
- Rotatio tractione muris, magnificatio rota vel duobus digitis.
- Bulla «Servare SVG» (pro Polytopis et pro «Toto corpore + sectione praesenti»): diagramma praesens ut fasciculum SVG per se stantem deponit (stili computati in attributa copiantur, cum fundo applicationis), pro commentationibus vel praesentationibus; localiter fit, sine retiaculo.
- Diagramma polytopi nunc alternativam textualem habet (`role="img"` cum corpore, V·M·F et indicio ad tabulam tituli), in 8 linguis.
- Interfacies in 8 linguis: EN (praeposita), RO, FR, IT, ES, PT, DE, HU.
- Status (lingua, categoria, forma, species) in URL-hash reflectitur, ita ut signari vel communicari possit.

## Novae facultates (1.1.0)

Sub **Polytopis**, infra diagramma, novus ordo bullarum (in 7 linguis applicationis):
- **Exportatio OBJ (3D)**: vertices polytopi in proiectione 4D → 3D momento pressionis (rotatio duplex praesens et modus perspectivus/orthographicus) et latera ut lineae `l`. Aperitur in Blender, MeshLab etc. (rotationem intermitte ut sciatur quid exportetur). Facies non exportat: solae lineae sunt (sceleton).
- **Exportatio JSON (4D)**: coordinatae 4D (x, y, z, w), ad radium circumscriptum 1 normatae, latera et facies ut indices (a 0), et numeri. Probatum: 8-cellula = 16/32/24, 600-cellula = 120/720, 120-cellula = 600/1200 etc.
- **Codex QR**: codex continet inscriptionem publicam applicationis (`https://chiuta.github.io/Hyper4D/`; cum pagina ab alio hospite HTTPS praebetur, inscriptionem illius paginae) et hash status praesentis (lingua, categoria, forma, species). Utilis ad eandem speciem in telephono aperiendam. Inscriptio etiam copiari potest. Localiter generatur; apparet tantum si modulus QR in fasciculo est.
- **Impressio**: bulla «Imprimere» (vel Ctrl+P) nunc stylorum tabula pro charta utitur: fundus albus, lineae obscurae, nullae paginae, bullae vel selectores. Antea thema obscurum imprimebatur. Delineationes eaedem manent quae in tabula sunt (species exacta facierum solidarum a navigatro differre potest, pro impressorio).

Linguae applicationis sunt EN, RO, FR, IT, ES, PT, DE, HU. Novae translationes in FR/IT/ES/PT/DE/HU automaticae sunt, **a loquentibus nativis non probatae**.

## «fff-kit»

Moduli in `index.html` inserti: `core`, `label`, `bundle`, `qr`. «Perspicuitas» e versione in pede paginae aperitur (retiaculum: 0 petitiones externae; nullae claves in `localStorage` sunt, itaque exemplar subsidiarium vacuum est). Sine kit, applicatio eodem modo operatur, sed sine bulla QR.

## Probationes

`node tests/fff-r8.test.mjs` (Playwright, retiaculo clauso; 41 probationes): exportatio OBJ independenter comparatur cum rotatione 4D e datis JSON et e angulis in tabula tituli computata (orthographica et perspectiva), numeri pro 5-cellula…120-cellula et duoprismatis, longitudo lateris tesseracti, QR retro decodatus, tituli in 8 linguis, modus impressionis (PDF), axe-core 0 violationes (etiam dialogus, ambae categoriae), 360 px, sine kit.

## Manuale usus

1. Linguam elige e selectore in angulo capitis (EN / RO / FR / IT / ES / PT / DE / HU).
2. Categoriam elige: **Sectiones** vel **Polytopa**.
3. Pro sectionibus: corpus elige (exempli gratia «Hypersphaera») et punctum in figura r(w) trahe vel regulam `w` move ut per quartum axem iter facias; corpus trahe ut rotetur.
4. Signa «Ostende sectionem ad 2D» (in lingua electa) pro secunda sectione; pro hypersphaera species «2 pilae conglutinatae», «2 tori solidi», «2 vermes» tenta.
5. Pro polytopis: polyhedrum 4D elige, deinde «Intermissio»/«Ludus» pro rotatione, regulam celeritatis et «Facies solidae» pro faciebus solidis; inter proiectionem perspectivam et orthographicam muta.
6. Pro duoprismate arbitrario valores P et Q e indicibus elige.
7. Inscriptionem e navigatro copia ut status praesens exacte communicetur (hash `#lang=…&cat=…&shape=…`).

## Secretum et retiaculum

- In codice nullam memoriam localem inveni (ne in 1.1.0 quidem: exportationes sunt fasciculi ad petitionem deponendi) (`localStorage`, `IndexedDB`), neque crustula neque vocationes retiaculi (`fetch`/XHR); nulla scripta, litterae vel imagines externae onerantur.
- Status navigationis in solo URL-hash servatur (`replaceState`).
- Sola inscriptio `http` in fasciculo est spatium nominum SVG normale (`www.w3.org`), sine nexu.

## Usus localis / sine retiaculo

`index.html` depone et in navigatro aperi; sine interrete plene operatur (pes applicationis dicit: «Instrumentum sine retiaculo, sine dependentiis externis»).

## Historia / Index mutationum

### 1.2.7 — 2026-10-23

- Recognitio fff-kit 1.2.0: monitum de paritate i18n falsum positivum est (claves tempore operationis complentur); ut exceptio iustificata in `fff.config.json` documentatum. Nulla mutatio functionalis.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: scopi tactus et magnitudo minima textus. Scopi tactus/textus in applicatione correcti.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, defensio contra clickjacking.

### 1.2.3 — 2026-10-22
- Telephonum mobile: textus saltem 12 px est et bullae et campi scopos tactus maiores in tabulis angustis habent.
- Bulla “Buy Me a Coffee” iam non super moderamina fluitat; in fine paginae sita est.

### 1.2.2 — 2026-10-22
- Correctio translationis: descriptio (et nomen) in tabula perspicuitatis nunc linguam interfaciei sequuntur.

### 1.2.1 — 2026-10-22
- Titulus zonae pilarum conglutinatarum (poli, aequator, ad A/B) nunc translatus est et linguā mutatā renovatur.

### 14 Octobris 2026 (v1.1.0)
- Novum sub Polytopis: exportatio OBJ et JSON, codex QR status, stylorum tabula impressionis; fenestra «Perspicuitas» (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash scripti recomputatum.

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (tertia inscriptio)
- Servatio SVG pro diagrammate polytopi et pro toto corpore + sectione.
- Diagramma proiectionis rotantis iam non est `aria-hidden`: descriptionem textualem habet (corpus, V·M·F), quae forma vel lingua mutata renovatur.

### 11 Octobris 2026 (secunda inscriptio)
- Probatio Euleri (V − E + F − C = 0) pro polytopis convexis, compendia clavium `P`/`Space` et `←`/`→`, titulus V·M·F tabulae tituli in omnes 7 linguas translatus (Anglice «M» sensu carebat), novae translationes in 7 linguis.
- Norma CSP: `script-src` cum hash loco `'unsafe-inline'`.

### 11 Octobris 2026
- Accessibilitas: area operis in <main> involuta est, series categoriarum elementum `div` cum munere `tablist` facta est (axe: 0 violationes).
- CSP stricta addita (nullum retiaculum, nullae res externae).

## Licentia

MIT pro codice et structura applicationis — vide fasciculum `LICENSE`. Omnes bibliothecae tertiae partis in fasciculo inclusae suas licentias servant.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf.
