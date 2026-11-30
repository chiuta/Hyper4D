# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.1 (i mëparshmi: v2.2.6) · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Pa lidhje:** plotësisht (nuk nevojitet rrjet)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një eksplorues interaktiv i gjeometrisë në dimensionin e katërt: prerje tërthore të hipertrupave dhe projeksione të politopeve të rregullta.

**Aplikacioni në internet:** https://chiuta.github.io/Hyper4D/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Hyper4D është një aplikacion me një skedar të vetëm (`index.html`, SVG + JavaScript, pa biblioteka) për gjeometrinë përshkruese «përtej dimensionit të tretë», në stilin e një vizatimi teknik blu. Ka dy kategori: **Prerjet tërthore** (si duket një trup 4D kur pritet nga një hapësirë 3D, duke lëvizur përgjatë boshtit të katërt) dhe **Politopet** (projeksione 4D → 3D → 2D të rrotulluara në kohë reale).

## Funksionet

- **Prerjet tërthore:** hipersfera, hiperkoni, hipercilindri, hiperkoni i dyfishtë (bikon), «Piramida STRING», hipercilindri (ndërtim), hiperelipsoidi, tesserakti i pjerrët, shpalosja (rrjeti). Profili r(w) me një pikë që zvarritet me mausin, trupi i plotë me prerjen aktuale, «prerja e dytë» (sferë ∩ 2D = rreth).
- Për hipersferën, pamjet: prerje, «2 topa të ngjitur», «2 tore të plotë», «2 krimba (molla)» me numër të përzgjedhshëm krimbash.
- Për tesseraktin e pjerrët: drejtimet e prerjes faqe / brinjë / kulm.
- **Politopet:** 5-qelizori, 8-qelizori, 16-qelizori, 24-qelizori, 600-qelizori, 120-qelizori; duoprizmat (3,3), (3,5) dhe të personalizuar (P,Q); piramidat mbi kubin, oktaedrin, dodekaedrin, ikosaedrin; «skeleti yll».
- Rrotullim i dyfishtë 4D (planet XW dhe YZ), projeksion perspektiv ose ortografik, pauzë/luaj, shpejtësi, «Faqe të plota».
- **Më shumë politope dhe zvarritje 4D (v2.1.0):** gjashtë forma të reja te Politopet — **hiperprizmat** (shumëfaqësh × segment) mbi tetraedrin, oktaedrin, dodekaedrin dhe ikosaedrin (8·16·14, 12·30·28, 40·80·54, 24·72·70 kulme·brinjë·faqe), dhe **5-qelizori i rektifikuar** (10·30·30) dhe **tesserakti i rektifikuar** (32·96·88; 64 trekëndësha + 24 katrorë). Të gjitha kanë gjatësi të njëtrajtshme brinjësh dhe kalojnë kontrollin e Euler-it (V − E + F − C = 0, me numrat e qelizave 6, 10, 14, 22, 10, 24); tekstet informuese ekzistojnë në rumanisht dhe anglisht (gjuhët e tjera shfaqin anglishten). Buton i ri **“Zvarritja rrotullon në 4D”**: zvarritja atëherë ndryshon këndet e rrotullimit XW (horizontal) dhe YZ (vertikal) në vend të kamerës 3D; mbajtja e **Shift** bën të njëjtën gjë për një zvarritje; kur udhëzuesi është i hapur, lëviz rrëshqitësit e tij XW/YZ. Udhëzuesi hyrës për jomatematicientët ekzistonte tashmë që nga v2.0.0 (më poshtë). Zvarritja nuk ka ekuivalent me tastierë; rrëshqitësit e udhëzuesit e kanë.
- **Udhëzues interaktiv 4D (v2.0.0):** analogji dimensionale me një tabelë numërimi (nga pika te tesserakti), gjashtë rrëshqitës për planet e rrotullimit XY, XZ, YZ, XW, YW, ZW, rrotullim automatik në një plan të vetëm ose i dyfishtë XW + YZ, dhe kalim mes tesseraktit, 24-qelizorit dhe 120-qelizorit. Tekste në 8 gjuhë; vlera didaktike.
- **Hipervëllimi i saktë dhe rrotullimi 4D me tastierë (v2.2.0):** blloku i titullit tani shfaq V₄ të saktë (rrezja e rrethshkruar 1) për hiperprizmat, 5-qelizorin/tesseraktin e rektifikuar, hiperpiramidat dhe duoprizmat (përfshirë P×Q të personalizuarin), secili i verifikuar në teste kundrejt një vëllimi të saktë 4D të mbështjellësit konveks, të pavarur. Rrotullimi 4D nga tastiera: Shift + ←/→ rrotullon në planin XW, Shift + ↑/↓ në planin YZ (drejton edhe rrëshqitësit e udhëzuesit).
- Një bllok titulli me vlera të llogaritura (trupi, kulme·brinjë·faqe — me etiketën V·M·F, S·A·F, V·E·F etj. sipas gjuhës —, hipervëllimi V₄, këndet ∠XW dhe ∠YZ).
- Kontroll i Euler-it për politopet: `kulme − brinjë + faqe − qeliza = 0`, me kulmet dhe brinjët e numëruara nga gjeometria e vizatuar (përfshirë duoprizmën e personalizuar P×Q); për duoprizmat numërohen edhe faqet shumëkëndore të bazave, jo vetëm ato katrore nga blloku i titullit. Nuk shfaqet për skeletin yll.
- Shkurtore tastiere për Politopet: `P` ose `Space` = pauzë/luaj, `←` `→` = forma e mëparshme/tjetër (sugjerimi shfaqet në faqe, në 8 gjuhë).
- Rrotullim duke zvarritur me mausin, zmadhim me rrotëzën ose me dy gishta.
- Butoni «Ruaj SVG» (për Politopet dhe për «Trupin e plotë + prerjen aktuale»): shkarkon diagramin aktual si skedar SVG të pavarur (stilet e llogaritura kopjohen në atribute, me sfondin e aplikacionit), për punime shkencore ose prezantime; bëhet lokalisht, pa rrjet.
- Diagrama e politopit tani ka një alternativë teksti (`role="img"` me trupin, V·M·F dhe një referencë te blloku i titullit), në 8 gjuhë.
- Ndërfaqe në 8 gjuhë: EN (parazgjedhja), RO, FR, IT, ES, PT, DE, HU.
- Gjendja (gjuha, kategoria, forma, pamja) pasqyrohet në hash-in e URL-së, kështu që mund të ruhet si faqeshënues ose të ndahet.

## Funksione të reja (1.1.0)

Te **Politopet**, nën diagramë, një rresht i ri butonash (në 7 gjuhët e aplikacionit):
- **Eksport OBJ (3D)**: kulmet e politopit në projeksionin 4D → 3D në çastin e shtypjes (rrotullimi i dyfishtë aktual dhe mënyra perspektive/ortografike) dhe brinjët si vija `l`. Hapet në Blender, MeshLab etj. (ndale rrotullimin që të dish saktësisht çfarë eksporton). Nuk eksporton faqe: janë vetëm vijat (një skelet).
- **Eksport JSON (4D)**: koordinatat 4D (x, y, z, w), të normalizuara me rreze të rrethshkruar 1, brinjët dhe faqet si indekse (nga 0), plus numrat. Testuar: 8-qelizori = 16/32/24, 600-qelizori = 120/720, 120-qelizori = 600/1200 etj.
- **Kodi QR**: kodi përmban adresën publike të aplikacionit (`https://chiuta.github.io/Hyper4D/`; kur faqja shërbehet nga një host tjetër HTTPS, adresën e asaj faqeje) plus hash-in e gjendjes aktuale (gjuha, kategoria, forma, pamja). I dobishëm për të hapur saktësisht të njëjtën pamje në telefon. Adresa mund të kopjohet gjithashtu. Gjenerohet lokalisht; shfaqet vetëm nëse moduli QR është në skedar.
- **Printimi**: butoni «Printo» (ose Ctrl+P) tani përdor një fletë stilesh për letër: sfond i bardhë, vija të errëta, pa skeda, butona apo përzgjedhës. Më parë printohej tema e errët. Vizatimet mbeten ato të ekranit (pamja e saktë e faqeve të plota mund të ndryshojë nga ajo e shfletuesit, sipas printerit).

Gjuhët e aplikacionit janë EN, RO, FR, IT, ES, PT, DE, HU. Përkthimet e reja në FR/IT/ES/PT/DE/HU janë automatike, **jo të verifikuara nga folës amtarë**.

## «fff-kit»

Module të ngjitura në `index.html`: `core`, `label`, `bundle`, `qr`. «Transparenca» hapet nga versioni në fund të faqes (rrjeti: 0 kërkesa të jashtme; nuk ka çelësa në `localStorage`, ndaj kopja rezervë është bosh). Pa kit-in, aplikacioni punon njësoj, por pa butonin QR.

## Testet

`node tests/fff-r8.test.mjs` (Playwright, rrjeti i bllokuar; 41 kontrolle): eksporti OBJ krahasohet në mënyrë të pavarur me rrotullimin 4D të llogaritur nga të dhënat JSON dhe nga këndet në bllokun e titullit (ortografik dhe perspektiv), numrat për 5-qelizorin…120-qelizorin dhe duoprizmat, gjatësia e brinjës së tesseraktit, QR i dekoduar mbrapsht, etiketat në 8 gjuhë, mënyra e printimit (PDF), axe-core 0 shkelje (përfshirë dialogun, të dyja kategoritë), 360 px, pa kit-in.

## Udhëzues përdorimi

1. Zgjidh gjuhën nga përzgjedhësi në cep të kokës (EN / RO / FR / IT / ES / PT / DE / HU).
2. Zgjidh kategorinë: **Prerjet tërthore** ose **Politopet**.
3. Për prerjet: zgjidh një trup (për shembull «Hipersfera») dhe zvarrit pikën në profilin r(w) ose lëviz rrëshqitësin `w` për të udhëtuar përgjatë boshtit të katërt; zvarrit trupin për ta rrotulluar.
4. Shëno «Shfaq prerjen drejt 2D» (në gjuhën e zgjedhur) për prerjen e dytë; për hipersferën provo pamjet «2 topa të ngjitur», «2 tore të plotë», «2 krimba».
5. Për politopet: zgjidh një shumëfaqësh 4D, pastaj «Pauzë»/«Luaj» për rrotullimin, rrëshqitësin e shpejtësisë dhe «Faqe të plota» për faqe të plota; kalo mes projeksionit perspektiv dhe ortografik.
6. Për duoprizmën e personalizuar zgjidh vlerat P dhe Q nga listat.
7. Kopjo adresën nga shfletuesi për të ndarë saktësisht gjendjen aktuale (hash `#lang=…&cat=…&shape=…`).

## Privatësia dhe rrjeti

- Në kod nuk gjeta ruajtje lokale (as në 1.1.0: eksportet janë skedarë të shkarkuar me kërkesë) (`localStorage`, `IndexedDB`), cookies ose thirrje rrjeti (`fetch`/XHR); nuk ngarkohen skripte, shkronja apo imazhe të jashtme.
- Gjendja e navigimit ruhet vetëm në hash-in e URL-së (`replaceState`).
- E vetmja adresë `http` në skedar është hapësira standarde e emrave SVG (`www.w3.org`), pa lidhje.

## Ekzekutimi lokal / pa lidhje

Shkarko `index.html` dhe hape në një shfletues; punon plotësisht pa internet (në fund të aplikacionit shkruhet: «Mjet pa lidhje, pa varësi të jashtme»).

## Historiku / Ndryshimet

### 1.2.7 — 2026-10-23

- Auditimi i fff-kit 1.2.0: paralajmërimi i barazisë i18n është pozitiv i rremë (çelësat plotësohen gjatë ekzekutimit); dokumentuar si përjashtim i justifikuar në `fff.config.json`. Pa ndryshim funksional.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u rregulluan në aplikacion.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.2.3 — 2026-10-22
- Celulari: teksti është të paktën 12 px dhe butonat e fushat kanë objektiva prekjeje më të mëdhenj në ekrane të ngushta.
- Butoni “Buy Me a Coffee” nuk pluskon më mbi kontrollet; ndodhet në fund të faqes.

### 1.2.2 — 2026-10-22
- Korrigjim përkthimi: përshkrimi (dhe emri) në panelin e transparencës tani ndjekin gjuhën e ndërfaqes.

### 1.2.1 — 2026-10-22
- Etiketa e zonës së topave të ngjitur (polet, ekuatori, drejt A/B) tani është e përkthyer dhe përditësohet kur ndryshon gjuha.

### 14 tetor 2026 (v1.1.0)
- E re te Politopet: eksport OBJ dhe JSON, kod QR i gjendjes, fletë stilesh për printim; dritarja «Transparenca» (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash-i i skriptit u rillogarit.

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (hyrja e tretë)
- Ruajtje SVG për diagramën e politopit dhe për trupin e plotë + prerjen.
- Diagrama e projeksionit rrotullues nuk është më `aria-hidden`: ka një përshkrim teksti (trupi, V·M·F), që përditësohet kur ndryshon forma ose gjuha.

### 11 tetor 2026 (hyrja e dytë)
- Kontroll i Euler-it (V − E + F − C = 0) për politopet konvekse, shkurtoret e tastierës `P`/`Space` dhe `←`/`→`, etiketa V·M·F e bllokut të titullit e përkthyer në të 7 gjuhët (në anglisht «M» s'kishte kuptim), përkthime të reja në 7 gjuhë.
- Politika CSP: `script-src` me hash në vend të `'unsafe-inline'`.

### 11 tetor 2026
- Qasshmëria: zona e punës është e mbështjellë në <main>, shiriti i kategorive u bë element `div` me rolin `tablist` (axe: 0 shkelje).
- U shtua një CSP e rreptë (pa rrjet, pa burime të jashtme).

## Licenca

MIT për kodin dhe strukturën e aplikacionit — shih skedarin `LICENSE`. Çdo bibliotekë e palës së tretë e përfshirë në skedar ruan licencat e veta.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.
