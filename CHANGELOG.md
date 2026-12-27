# Jurnal de modificări — Hyper4D

## 2.4.2 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.7 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-10-27

Anterior: v2.1.0. Recenzie 2 (2026-10-27).

- Nou: **hipervolumul V₄ exact** (raza circumscrisă 1, ca la celelalte) pentru toate formele care aveau „—”: hiperprismele (tetraedru 0,3017; octaedru 0,8381; dodecaedru 1,5640; icosaedru 1,6368), 5-cell rectificat (275√5/864 ≈ 0,7117), teseract rectificat (46/27 ≈ 1,7037), hiperpiramidele (cub 0,2227; octaedru 0,1929; dodecaedru 0,3169; icosaedru 0,3669) și duoprismele (inclusiv cel personalizat P×Q; 4×4 = 1,0000 = teseractul). Formule în textul informativ al hiperprismelor și rectificatelor (RO/EN). Scheletul-stea (600v) rămâne „—” (nu are volum definit).
- Nou: **rotație 4D de la tastatură** — Shift + ←/→ = planul XW, Shift + ↑/↓ = planul YZ (pas 0,08 rad), și în tutorial (mișcă cursoarele); ←/→ simplu schimbă în continuare forma. Indiciul de taste actualizat (RO/EN).
- Corectat: pentru cele 6 forme din 2.1.0, textul informativ în română apărea în engleză; acum există texte românești.
- Teste noi: `tests/hipervolum-tastatura.test.mjs` (29 de verificări): fiecare V₄ afișat este comparat cu volumul înfășurătorii convexe 4D calculat INDEPENDENT (algoritm recursiv exact, din vârfurile exportate), plus formele închise, duoprismul personalizat și tastatura.
- Hash-urile CSP recalculate; versiunea aliniată (`app.json`, `fff-info`, `sw.js`, subsol).

Nu s-a implementat:
- Politopuri trunchiate/cantelate etc.: neadăugate (definiții simple și verificabile).
- Textele noi (taste, formule) sunt în română și engleză; celelalte 6 limbi arată engleza / textul vechi. README-urile FR/IT/ES/PT/DE/HU doar cu versiunea aliniată.

## 2.1.0 — 2026-10-27

Anterior: v2.0.0. Recenzie 2026-10-27.

- Nou: **6 politopuri** — hiperprisme peste tetraedru (8·16·14), octaedru (12·30·28), dodecaedru (40·80·54), icosaedru (24·72·70), **5-cell rectificat** (10·30·30), **teseract rectificat** (32·96·88; 64 triunghiuri + 24 pătrate). Vârfuri generate din definiții matematice simple (produs cu segment; mijloacele muchiilor); muchii și fețe calculate, verificate: numărători, lungimi de muchie egale, verificarea Euler V − E + F − C = 0 (6, 10, 14, 22, 10, 24 de celule), export JSON/OBJ funcțional.
- Nou: buton **„Tragerea rotește în 4D”** (și Shift + tragere): tragerea schimbă rotația XW/YZ în loc de camera 3D; în tutorial mișcă cursoarele XW și YZ. Anunț pentru cititoare de ecran.
- „Stare: stabil”, „Offline: complet” în README (EN/RO).
- Teste noi: `tests/politopuri-tragere4d.test.mjs` (51 de verificări). Rulate și `tutorial4d` (40) și `fff-r8` (41): trec.
- Hash-urile CSP recalculate; versiunea aliniată (`app.json`, `fff-info`, `sw.js`, subsol).

Nu s-a implementat / de reținut:
- Tutorialul introductiv pentru nematematicieni exista deja (v2.0.0, interactiv, 8 limbi); nu s-a adăugat altul.
- Hipervolumul V₄ în blocul de titlu pentru formele noi: afișat „—” (nu s-a calculat/verificat).
- Alte politopuri (trunchiate, cantelate, runcinate, 4D prisme peste solide arhimedice): nu s-au adăugat.
- Tragerea 4D nu are echivalent de tastatură (cursoarele tutorialului da).
- Textele noi: română și engleză; celelalte 6 limbi arată engleza (neverificat nativ). README FR/IT/ES/PT/DE/HU neactualizate.
