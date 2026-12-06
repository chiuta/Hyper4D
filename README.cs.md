# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.1 (předchozí: v2.2.6) · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** úplně (síť není potřeba)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivní průzkumník geometrie ve čtvrtém rozměru: řezy hypertělesy a projekce pravidelných polytopů.

**Živá aplikace:** https://chiuta.github.io/Hyper4D/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Hyper4D je jednosouborová aplikace (`index.html`, SVG + JavaScript, bez knihoven) pro deskriptivní geometrii „za hranicí třetího rozměru“ ve stylu modrého technického výkresu. Má dvě kategorie: **Řezy** (jak vypadá 4D těleso, když je protnuto 3D prostorem pohybujícím se podél čtvrté osy) a **Polytopy** (projekce 4D → 3D → 2D otáčené v reálném čase).

## Funkce

- **Řezy:** hypersféra, hyperkužel, hyperválec, dvojitý hyperkužel (bikužel), „STRING pyramida“, hyperválec (konstrukce), hyperelipsoid, šikmý tesserakt, rozvinutí (síť). Profil r(w) s bodem tažným myší, celé těleso s aktuálním řezem, „druhý řez“ (koule ∩ 2D = kružnice).
- Pro hypersféru pohledy: řez, „2 slepené koule“, „2 plné toroidy“, „2 červi (jablko)“ s volitelným počtem červů.
- Pro šikmý tesserakt: směry řezu stěna / hrana / vrchol.
- **Polytopy:** 5-článek, 8-článek, 16-článek, 24-článek, 600-článek, 120-článek; duoprismata (3,3), (3,5) a vlastní (P,Q); pyramidy nad krychlí, oktaedrem, dodekaedrem, ikosaedrem; „hvězdicová kostra“.
- Dvojitá 4D rotace (roviny XW a YZ), perspektivní nebo ortografická projekce, pauza/přehrávání, rychlost, „Plné stěny“.
- **Další polytopy a 4D tažení (v2.1.0):** šest nových tvarů v kategorii Polytopy — **hyperhranoly** (mnohostěn × úsečka) nad čtyřstěnem, osmistěnem, dvanáctistěnem a dvacetistěnem (8·16·14, 12·30·28, 40·80·54, 24·72·70 vrcholů·hran·stěn), dále **rektifikovaný 5-článek** (10·30·30) a **rektifikovaný tesserakt** (32·96·88; 64 trojúhelníků + 24 čtverců). Všechny mají jednotné délky hran a úspěšnou Eulerovu kontrolu (V − E + F − C = 0, s počty buněk 6, 10, 14, 22, 10, 24); informační texty existují v rumunštině a angličtině (ostatní jazyky zobrazují angličtinu). Nové tlačítko **„Tažení otáčí ve 4D“**: tažení pak mění úhly rotace XW (vodorovně) a YZ (svisle) místo 3D kamery; podržení klávesy **Shift** dělá totéž pro jedno tažení; při otevřeném tutoriálu pohybuje jeho posuvníky XW/YZ. Úvodní tutoriál pro nematematiky existuje už od v2.0.0 (níže). Tažení nemá ekvivalent na klávesnici; posuvníky tutoriálu ho mají.
- **Interaktivní 4D tutoriál (v2.0.0):** dimenzionální analogie s tabulkou počtů (od bodu k tesseraktu), šest posuvníků pro roviny rotace XY, XZ, YZ, XW, YW, ZW, automatická rotace v jedné rovině nebo dvojitá XW + YZ a přepínání mezi tesseraktem, 24-článkem a 120-článkem. Texty v 8 jazycích; didaktické hodnoty.
- **Přesný hyperobjem a 4D rotace z klávesnice (v2.2.0):** titulní blok nyní ukazuje přesné V₄ (poloměr opsané sféry 1) pro hyperhranoly, rektifikovaný 5-článek/tesserakt, hyperpyramidy a duoprismata (včetně vlastního P×Q), každé ověřené v testech proti nezávislému přesnému 4D objemu konvexního obalu. 4D rotace z klávesnice: Shift + ←/→ otáčí v rovině XW, Shift + ↑/↓ v rovině YZ (ovládá i posuvníky tutoriálu).
- Titulní blok s vypočtenými hodnotami (těleso, vrcholy·hrany·stěny — označené V·M·F, S·A·F, V·E·F atd. podle jazyka —, hyperobjem V₄, úhly ∠XW a ∠YZ).
- Eulerova kontrola pro polytopy: `vrcholy − hrany + stěny − buňky = 0`, kde se vrcholy a hrany počítají z vykreslené geometrie (i pro vlastní duoprisma P×Q); u duoprismat se počítají i mnohoúhelníkové stěny podstav, nejen čtvercové z titulního bloku. U hvězdicové kostry se nezobrazuje.
- Klávesové zkratky pro Polytopy: `P` nebo `Space` = pauza/přehrávání, `←` `→` = předchozí/další tvar (nápověda je zobrazena na stránce, v 8 jazycích).
- Rotace tažením myší, přiblížení kolečkem nebo dvěma prsty.
- Tlačítko „Uložit SVG“ (pro Polytopy a pro „Celé těleso + aktuální řez“): stáhne aktuální diagram jako samostatný soubor SVG (vypočtené styly se kopírují do atributů, s pozadím aplikace), pro články nebo prezentace; provádí se lokálně, bez sítě.
- Diagram polytopu má nyní textovou alternativu (`role="img"` s tělesem, V·M·F a odkazem na titulní blok), v 8 jazycích.
- Rozhraní v 8 jazycích: EN (výchozí), RO, FR, IT, ES, PT, DE, HU.
- Stav (jazyk, kategorie, tvar, pohled) se odráží v hashi URL, takže ho lze uložit do záložek nebo sdílet.

## Nové funkce (1.1.0)

V kategorii **Polytopy**, pod diagramem, nová řada tlačítek (v 7 jazycích aplikace):
- **Export OBJ (3D)**: vrcholy polytopu v projekci 4D → 3D v okamžiku stisknutí (aktuální dvojitá rotace a perspektivní/ortografický režim) a hrany jako čáry `l`. Otevře se v Blenderu, MeshLabu atd. (pozastavte rotaci, abyste přesně věděli, co exportujete). Neexportuje stěny: jsou to jen čáry (kostra).
- **Export JSON (4D)**: 4D souřadnice (x, y, z, w) normalizované na poloměr opsané sféry 1, hrany a stěny jako indexy (od 0), plus počty. Otestováno: 8-článek = 16/32/24, 600-článek = 120/720, 120-článek = 600/1200 atd.
- **QR kód**: kód obsahuje veřejnou adresu aplikace (`https://chiuta.github.io/Hyper4D/`; pokud je stránka servírována z jiného HTTPS hostitele, adresu této stránky) plus hash aktuálního stavu (jazyk, kategorie, tvar, pohled). Užitečné pro otevření přesně stejného pohledu v telefonu. Adresu lze také zkopírovat. Generuje se lokálně; objeví se, jen pokud je modul QR v souboru.
- **Tisk**: tlačítko „Tisk“ (nebo Ctrl+P) nyní používá stylopis pro papír: bílé pozadí, tmavé čáry, bez karet, tlačítek a výběrů. Dříve se tiskl tmavý motiv. Kresby zůstávají ty z obrazovky (přesný vzhled plných stěn se může lišit od prohlížeče, podle tiskárny).

Jazyky aplikace jsou EN, RO, FR, IT, ES, PT, DE, HU. Nové překlady do FR/IT/ES/PT/DE/HU jsou automatické, **nekontrolované rodilými mluvčími**.

## „fff-kit“

Moduly vložené do `index.html`: `core`, `label`, `bundle`, `qr`. „Transparentnost“ se otevírá z verze v patičce (síť: 0 externích požadavků; v `localStorage` nejsou žádné klíče, takže záloha je prázdná). Bez kitu aplikace funguje stejně, jen bez tlačítka QR.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, síť zablokována; 41 kontrol): export OBJ se nezávisle porovnává s 4D rotací vypočtenou z dat JSON a z úhlů v titulním bloku (ortograficky i perspektivně), počty pro 5-článek…120-článek a duoprismata, délka hrany tesseraktu, zpětně dekódovaný QR, popisky v 8 jazycích, režim tisku (PDF), axe-core 0 porušení (včetně dialogu, obě kategorie), 360 px, bez kitu.

## Uživatelská příručka

1. Vyberte jazyk ve výběru v rohu záhlaví (EN / RO / FR / IT / ES / PT / DE / HU).
2. Vyberte kategorii: **Řezy** nebo **Polytopy**.
3. Pro řezy: vyberte těleso (například „Hypersféra“) a táhněte bod na profilu r(w) nebo posuňte posuvník `w`, abyste putovali podél čtvrté osy; tažením tělesa jej otáčejte.
4. Zaškrtněte „Zobrazit řez do 2D“ (ve zvoleném jazyce) pro druhý řez; u hypersféry vyzkoušejte pohledy „2 slepené koule“, „2 plné toroidy“, „2 červi“.
5. Pro polytopy: vyberte 4D mnohostěn, poté „Pauza“/„Přehrát“ pro rotaci, posuvník rychlosti a „Plné stěny“ pro plné stěny; přepínejte mezi perspektivní a ortografickou projekcí.
6. Pro vlastní duoprisma vyberte hodnoty P a Q ze seznamů.
7. Zkopírujte adresu z prohlížeče, abyste sdíleli přesně aktuální stav (hash `#lang=…&cat=…&shape=…`).

## Soukromí a síť

- V kódu jsem nenašel žádné lokální úložiště (ani v 1.1.0: exporty jsou soubory stahované na požádání) (`localStorage`, `IndexedDB`), cookies ani síťová volání (`fetch`/XHR); nenačítají se žádné externí skripty, písma ani obrázky.
- Stav navigace se uchovává pouze v hashi URL (`replaceState`).
- Jediná adresa `http` v souboru je standardní jmenný prostor SVG (`www.w3.org`), bez připojení.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje plně bez internetu (patička aplikace říká: „Offline nástroj, bez externích závislostí“).

## Historie / Seznam změn

### 1.2.7 — 2026-10-23

- Audit fff-kit 1.2.0: varování o paritě i18n je falešně pozitivní (klíče se doplňují za běhu); zdokumentováno jako odůvodněná výjimka v `fff.config.json`. Žádná funkční změna.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.2.3 — 2026-10-22
- Mobily: text má alespoň 12 px a tlačítka a pole mají na úzkých obrazovkách větší dotykové cíle.
- Tlačítko „Buy Me a Coffee“ již nepluje nad ovládacími prvky; je na konci stránky.

### 1.2.2 — 2026-10-22
- Oprava překladu: popis (a název) v panelu transparentnosti nyní následují jazyk rozhraní.

### 1.2.1 — 2026-10-22
- Popisek zóny slepených koulí (póly, rovník, k A/B) je nyní přeložen a aktualizuje se při změně jazyka.

### 14. října 2026 (v1.1.0)
- Nové v Polytopech: export OBJ a JSON, QR kód stavu, tiskový stylopis; okno „Transparentnost“ (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash skriptu přepočítán.

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (třetí záznam)
- Ukládání SVG pro diagram polytopu a pro celé těleso + řez.
- Rotující projekční diagram již není `aria-hidden`: má textový popis (těleso, V·M·F), který se aktualizuje při změně tvaru nebo jazyka.

### 11. října 2026 (druhý záznam)
- Eulerova kontrola (V − E + F − C = 0) pro konvexní polytopy, klávesové zkratky `P`/`Space` a `←`/`→`, označení titulního bloku V·M·F přeloženo do všech 7 jazyků (v angličtině „M“ nedávalo smysl), nové překlady v 7 jazycích.
- Politika CSP: `script-src` s hashem místo `'unsafe-inline'`.

### 11. října 2026
- Přístupnost: pracovní oblast je zabalena do <main>, lišta kategorií se stala prvkem `div` s rolí `tablist` (axe: 0 porušení).
- Přidáno přísné CSP (bez sítě, bez externích zdrojů).

## Licence

MIT pro kód a strukturu aplikace — viz soubor `LICENSE`. Případné knihovny třetích stran zahrnuté v souboru si ponechávají své vlastní licence.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.
