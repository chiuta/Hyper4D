# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.1 (predchádzajúca: v2.2.6) · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** úplne (nie je potrebná sieť)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktívny prieskumník geometrie vo štvrtom rozmere: rezy hypertelies a priemety pravidelných polytopov.

**Živá aplikácia:** https://chiuta.github.io/Hyper4D/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Hyper4D je jednosúborová aplikácia (`index.html`, SVG + JavaScript, bez knižníc) pre deskriptívnu geometriu „za hranicou tretieho rozmeru“ v štýle modrého technického výkresu. Má dve kategórie: **Rezy** (ako vyzerá 4D teleso rozrezané 3D priestorom, ktorý sa pohybuje pozdĺž štvrtej osi) a **Polytopy** (priemety 4D → 3D → 2D otáčané v reálnom čase).

## Funkcie

- **Rezy:** hypersféra, hyperkužeľ, hypervaľec, dvojitý hyperkužeľ (bikužeľ), „STRING pyramída“, hypervaľec (konštrukcia), hyperelipsoid, šikmý tesserakt, rozvinutie (sieť). Profil r(w) s bodom ťahaným myšou, celé teleso s aktuálnym rezom, „druhý rez“ (guľa ∩ 2D = kružnica).
- Pre hypersféru pohľady: rez, „2 zlepené gule“, „2 plné tory“, „2 červy (jablko)“ s voliteľným počtom červov.
- Pre šikmý tesserakt: smery rezu stena / hrana / vrchol.
- **Polytopy:** 5-bunka, 8-bunka, 16-bunka, 24-bunka, 600-bunka, 120-bunka; duohranoly (3,3), (3,5) a vlastný (P,Q); pyramídy nad kockou, oktaédrom, dodekaédrom, ikosaédrom; „hviezdicová kostra“.
- Dvojitá 4D rotácia (roviny XW a YZ), perspektívny alebo ortografický priemet, pauza/prehrávanie, rýchlosť, „Plné steny“.
- **Viac polytopov a 4D ťahanie (v2.1.0):** šesť nových útvarov v kategórii Polytopy — **hyperhranoly** (mnohosten × úsečka) nad štvorstenom, oktaédrom, dodekaédrom a ikosaédrom (8·16·14, 12·30·28, 40·80·54, 24·72·70 vrcholov·hrán·stien) a **rektifikovaná 5-bunka** (10·30·30) a **rektifikovaný tesserakt** (32·96·88; 64 trojuholníkov + 24 štvorcov). Všetky majú rovnakú dĺžku hrán a prejdú Eulerovou kontrolou (V − E + F − C = 0, s počtami buniek 6, 10, 14, 22, 10, 24); informačné texty existujú v rumunčine a angličtine (ostatné jazyky zobrazujú angličtinu). Nové tlačidlo **„Ťahanie otáča v 4D“**: ťahanie potom mení uhly rotácie XW (vodorovne) a YZ (zvisle) namiesto 3D kamery; podržanie klávesu **Shift** robí to isté pre jedno ťahanie; pri otvorenom návode posúva jeho posuvníky XW/YZ. Úvodný návod pre nematematikov existoval už od v2.0.0 (nižšie). Ťahanie nemá klávesový ekvivalent; posuvníky návodu ho majú.
- **Interaktívny 4D návod (v2.0.0):** rozmerová analógia s tabuľkou počtov (od bodu po tesserakt), šesť posuvníkov pre roviny rotácie XY, XZ, YZ, XW, YW, ZW, automatická rotácia v jednej rovine alebo dvojitá XW + YZ a prepínanie medzi tesseraktom, 24-bunkou a 120-bunkou. Texty v 8 jazykoch; didaktické hodnoty.
- **Presný hyperobjem a klávesová 4D rotácia (v2.2.0):** hlavičkový blok teraz zobrazuje presný V₄ (polomer opísanej sféry 1) pre hyperhranoly, rektifikovanú 5-bunku/tesserakt, hyperpyramídy a duohranoly (vrátane vlastného P×Q), pričom každý je v testoch overený nezávislým presným objemom 4D konvexného obalu. 4D rotácia z klávesnice: Shift + ←/→ otáča v rovine XW, Shift + ↑/↓ v rovine YZ (ovláda aj posuvníky návodu).
- Hlavičkový blok s vypočítanými hodnotami (teleso, vrcholy·hrany·steny — označené V·M·F, S·A·F, V·E·F atď. podľa jazyka —, hyperobjem V₄, uhly ∠XW a ∠YZ).
- Eulerova kontrola pre polytopy: `vrcholy − hrany + steny − bunky = 0`, pričom vrcholy a hrany sa počítajú z nakreslenej geometrie (aj pre vlastný duohranol P×Q); pri duohranoloch sa počítajú aj mnohouholníkové steny základní, nielen štvorcové z hlavičkového bloku. Pre hviezdicovú kostru sa nezobrazuje.
- Klávesové skratky pre Polytopy: `P` alebo `Space` = pauza/prehrávanie, `←` `→` = predchádzajúci/nasledujúci útvar (nápoveda sa zobrazuje na stránke, v 8 jazykoch).
- Otáčanie ťahaním myšou, približovanie kolieskom alebo dvoma prstami.
- Tlačidlo „Uložiť SVG“ (pre Polytopy a pre „Celé teleso + aktuálny rez“): stiahne aktuálny diagram ako samostatný súbor SVG (vypočítané štýly sa skopírujú do atribútov, s pozadím aplikácie), pre články alebo prezentácie; deje sa lokálne, bez siete.
- Diagram polytopu má teraz textovú alternatívu (`role="img"` s telesom, V·M·F a odkazom na hlavičkový blok), v 8 jazykoch.
- Rozhranie v 8 jazykoch: EN (predvolený), RO, FR, IT, ES, PT, DE, HU.
- Stav (jazyk, kategória, útvar, pohľad) sa odráža v hashi URL, takže ho možno uložiť do záložiek alebo zdieľať.

## Nové funkcie (1.1.0)

V kategórii **Polytopy**, pod diagramom, nový rad tlačidiel (v 7 jazykoch aplikácie):
- **Export OBJ (3D)**: vrcholy polytopu v priemete 4D → 3D v okamihu stlačenia (aktuálna dvojitá rotácia a perspektívny/ortografický režim) a hrany ako riadky `l`. Otvorí sa v Blenderi, MeshLabe atď. (pozastavte rotáciu, aby ste presne vedeli, čo exportujete). Neexportuje steny: sú to iba čiary (kostra).
- **Export JSON (4D)**: 4D súradnice (x, y, z, w) normalizované na polomer opísanej sféry 1, hrany a steny ako indexy (od 0), plus počty. Otestované: 8-bunka = 16/32/24, 600-bunka = 120/720, 120-bunka = 600/1200 atď.
- **QR kód**: kód obsahuje verejnú adresu aplikácie (`https://chiuta.github.io/Hyper4D/`; ak sa stránka poskytuje z iného hostiteľa HTTPS, adresu tejto stránky) plus hash aktuálneho stavu (jazyk, kategória, útvar, pohľad). Užitočné na otvorenie presne rovnakého pohľadu v telefóne. Adresu možno aj skopírovať. Generuje sa lokálne; zobrazí sa iba vtedy, ak je modul QR v súbore.
- **Tlač**: tlačidlo „Tlačiť“ (alebo Ctrl+P) teraz používa štýlový list pre papier: biele pozadie, tmavé čiary, bez kariet, tlačidiel a výberov. Predtým sa tlačila tmavá téma. Kresby zostávajú tie z obrazovky (presný vzhľad plných stien sa môže líšiť od prehliadača v závislosti od tlačiarne).

Jazyky aplikácie sú EN, RO, FR, IT, ES, PT, DE, HU. Nové preklady do FR/IT/ES/PT/DE/HU sú automatické, **nekontrolované rodenými hovoriacimi**.

## „fff-kit“

Moduly vložené do `index.html`: `core`, `label`, `bundle`, `qr`. „Transparentnosť“ sa otvára z verzie v päte (sieť: 0 externých požiadaviek; v `localStorage` nie sú žiadne kľúče, takže záloha je prázdna). Bez kitu aplikácia funguje rovnako, ale bez tlačidla QR.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, sieť zablokovaná; 41 kontrol): export OBJ sa nezávisle porovnáva so 4D rotáciou vypočítanou z údajov JSON a z uhlov v hlavičkovom bloku (ortografický a perspektívny), počty pre 5-bunku…120-bunku a duohranoly, dĺžka hrany tesseraktu, QR dekódovaný späť, štítky v 8 jazykoch, režim tlače (PDF), axe-core 0 porušení (vrátane dialógu, oboch kategórií), 360 px, bez kitu.

## Používateľská príručka

1. Vyberte jazyk vo výbere v rohu hlavičky (EN / RO / FR / IT / ES / PT / DE / HU).
2. Vyberte kategóriu: **Rezy** alebo **Polytopy**.
3. Pre rezy: vyberte teleso (napríklad „Hypersféra“) a potiahnite bod na profile r(w) alebo pohybujte posuvníkom `w`, aby ste cestovali pozdĺž štvrtej osi; ťahaním telesa ho otáčajte.
4. Pre druhý rez zaškrtnite „Zobraziť rez smerom k 2D“ (vo zvolenom jazyku); pri hypersfére vyskúšajte pohľady „2 zlepené gule“, „2 plné tory“, „2 červy“.
5. Pre polytopy: vyberte 4D mnohosten, potom „Pauza“/„Prehrať“ pre rotáciu, posuvník rýchlosti a „Plné steny“ pre plné steny; prepínajte medzi perspektívnym a ortografickým priemetom.
6. Pre vlastný duohranol vyberte hodnoty P a Q zo zoznamov.
7. Skopírujte adresu z prehliadača, aby ste zdieľali presne aktuálny stav (hash `#lang=…&cat=…&shape=…`).

## Súkromie a sieť

- V kóde som nenašiel žiadne lokálne úložisko (ani v 1.1.0: exporty sú súbory sťahované na požiadanie) (`localStorage`, `IndexedDB`), cookies ani sieťové volania (`fetch`/XHR); nenačítavajú sa žiadne externé skripty, písma ani obrázky.
- Stav navigácie sa uchováva iba v hashi URL (`replaceState`).
- Jediná adresa `http` v súbore je štandardný menný priestor SVG (`www.w3.org`), bez pripojenia.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; funguje úplne bez internetu (päta aplikácie hovorí: „Offline nástroj, bez externých závislostí“).

## História / Zoznam zmien

### 1.2.7 — 2026-10-23

- Audit fff-kit 1.2.0: upozornenie i18n-parity je falošne pozitívne (kľúče sa dopĺňajú za behu); zdokumentované ako odôvodnená výnimka v `fff.config.json`. Žiadna funkčná zmena.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.3 — 2026-10-22
- Mobil: text má aspoň 12 px a tlačidlá a polia majú na úzkych obrazovkách väčšie dotykové plochy.
- Tlačidlo „Buy Me a Coffee“ už nepláva nad ovládacími prvkami; je na konci stránky.

### 1.2.2 — 2026-10-22
- Oprava prekladu: popis (a názov) v paneli transparentnosti teraz sledujú jazyk rozhrania.

### 1.2.1 — 2026-10-22
- Popisok zóny zlepených gúľ (póly, rovník, smerom k A/B) je teraz preložený a aktualizuje sa pri zmene jazyka.

### 14. október 2026 (v1.1.0)
- Nové v kategórii Polytopy: export OBJ a JSON, QR kód stavu, štýlový list pre tlač; okno „Transparentnosť“ (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash skriptu prepočítaný.

### 12. október 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. október 2026 (tretí záznam)
- Ukladanie SVG pre diagram polytopu a pre celé teleso + rez.
- Rotujúci diagram priemetu už nie je `aria-hidden`: má textový popis (teleso, V·M·F), ktorý sa aktualizuje pri zmene útvaru alebo jazyka.

### 11. október 2026 (druhý záznam)
- Eulerova kontrola (V − E + F − C = 0) pre konvexné polytopy, klávesové skratky `P`/`Space` a `←`/`→`, štítok V·M·F v hlavičkovom bloku preložený do všetkých 7 jazykov (v angličtine „M“ nedávalo zmysel), nové preklady v 7 jazykoch.
- Politika CSP: `script-src` s hashom namiesto `'unsafe-inline'`.

### 11. október 2026
- Prístupnosť: pracovná plocha je zabalená v <main>, lišta kategórií sa stala prvkom `div` s rolou `tablist` (axe: 0 porušení).
- Pridaná prísna CSP (žiadna sieť, žiadne externé zdroje).

## Licencia

MIT pre kód a štruktúru aplikácie — pozri súbor `LICENSE`. Všetky knižnice tretích strán zahrnuté v súbore si ponechávajú vlastné licencie.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.
