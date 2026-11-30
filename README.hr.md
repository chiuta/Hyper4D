# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.1 (prethodna: v2.2.6) · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilno · **Izvan mreže:** potpuno (mreža nije potrebna)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivni istraživač geometrije u četvrtoj dimenziji: presjeci hipertijela i projekcije pravilnih politopa.

**Aplikacija uživo:** https://chiuta.github.io/Hyper4D/

![Snimka zaslona](screenshot.en.png)

## Što je to

Hyper4D je jednodatotečna aplikacija (`index.html`, SVG + JavaScript, bez biblioteka) za nacrtnu geometriju „izvan treće dimenzije”, u stilu plavog tehničkog crteža. Ima dvije kategorije: **Presjeci** (kako izgleda 4D tijelo kad ga siječe 3D prostor koji se pomiče duž četvrte osi) i **Politopi** (4D → 3D → 2D projekcije koje se vrte u stvarnom vremenu).

## Značajke

- **Presjeci:** hipersfera, hiperstožac, hipercilindar, dvostruki hiperstožac (bikonus), „STRING piramida”, hipercilindar (konstrukcija), hiperelipsoid, kosi tesserakt, razvijanje (mreža). Profil r(w) s točkom koju miš povlači, cijelo tijelo s trenutnim presjekom, „drugi rez” (sfera ∩ 2D = kružnica).
- Za hipersferu, prikazi: presjek, „2 slijepljene kugle”, „2 puna torusa”, „2 crva (jabuka)” s odabirom broja crva.
- Za kosi tesserakt: smjerovi reza stranica / brid / vrh.
- **Politopi:** 5-ćelija, 8-ćelija, 16-ćelija, 24-ćelija, 600-ćelija, 120-ćelija; duoprizme (3,3), (3,5) i proizvoljne (P,Q); piramide nad kockom, oktaedrom, dodekaedrom, ikosaedrom; „zvjezdani kostur”.
- Dvostruka 4D rotacija (ravnine XW i YZ), perspektivna ili ortogonalna projekcija, pauza/reprodukcija, brzina, „Pune stranice”.
- **Više politopa i 4D povlačenje (v2.1.0):** šest novih oblika pod Politopi — **hiperprizme** (poliedar × dužina) nad tetraedrom, oktaedrom, dodekaedrom i ikosaedrom (8·16·14, 12·30·28, 40·80·54, 24·72·70 vrhova·bridova·stranica), te **rektificirana 5-ćelija** (10·30·30) i **rektificirani tesserakt** (32·96·88; 64 trokuta + 24 kvadrata). Svi imaju jednake duljine bridova i uspješnu Eulerovu provjeru (V − E + F − C = 0, s brojem ćelija 6, 10, 14, 22, 10, 24); informativni tekstovi postoje na rumunjskom i engleskom (ostali jezici prikazuju engleski). Novi gumb **„Povlačenje rotira u 4D”**: povlačenje tada mijenja kutove rotacije XW (vodoravno) i YZ (okomito) umjesto 3D kamere; držanje tipke **Shift** čini isto za jedno povlačenje; kad je otvoren vodič, pomiče njegove klizače XW/YZ. Uvodni vodič za nematematičare postoji još od v2.0.0 (dolje). Povlačenje nema ekvivalent na tipkovnici; klizači vodiča imaju.
- **Interaktivni 4D vodič (v2.0.0):** dimenzijska analogija s tablicom brojenja (od točke do tesserakta), šest klizača za ravnine rotacije XY, XZ, YZ, XW, YW, ZW, automatska rotacija u jednoj ravnini ili dvostruka XW + YZ, te prebacivanje između tesserakta, 24-ćelije i 120-ćelije. Tekstovi na 8 jezika; didaktičke vrijednosti.
- **Točan hiperobujam i 4D rotacija tipkovnicom (v2.2.0):** naslovni blok sada prikazuje točan V₄ (polumjer opisane sfere 1) za hiperprizme, rektificiranu 5-ćeliju/tesserakt, hiperpiramide i duoprizme (uključujući proizvoljnu P×Q), svaki provjeren u testovima prema neovisnom točnom 4D volumenu konveksne ljuske. 4D rotacija tipkovnicom: Shift + ←/→ rotira u ravnini XW, Shift + ↑/↓ u ravnini YZ (pokreće i klizače vodiča).
- Naslovni blok s izračunatim vrijednostima (tijelo, vrhovi·bridovi·stranice — oznake V·M·F, S·A·F, V·E·F itd. ovisno o jeziku —, hiperobujam V₄, kutovi ∠XW i ∠YZ).
- Eulerova provjera za politope: `vrhovi − bridovi + stranice − ćelije = 0`, pri čemu se vrhovi i bridovi broje iz nacrtane geometrije (i za proizvoljnu duoprizmu P×Q); za duoprizme se broje i poligonalne stranice baza, a ne samo kvadratne iz naslovnog bloka. Ne prikazuje se za zvjezdani kostur.
- Tipkovnički prečaci za Politope: `P` ili `Space` = pauza/reprodukcija, `←` `→` = prethodni/sljedeći oblik (savjet prikazan na stranici, na 8 jezika).
- Rotacija povlačenjem mišem, zumiranje kotačićem ili s dva prsta.
- Gumb „Spremi SVG” (za Politope i za „Cijelo tijelo + trenutni presjek”): preuzima trenutni dijagram kao samostalnu SVG datoteku (izračunati stilovi kopiraju se u atribute, s pozadinom aplikacije), za radove ili prezentacije; izvodi se lokalno, bez mreže.
- Dijagram politopa sada ima tekstualnu alternativu (`role="img"` s tijelom, V·M·F i uputom na naslovni blok), na 8 jezika.
- Sučelje na 8 jezika: EN (zadano), RO, FR, IT, ES, PT, DE, HU.
- Stanje (jezik, kategorija, oblik, prikaz) odražava se u hashu URL-a, pa se može označiti oznakom ili podijeliti.

## Nove značajke (1.1.0)

Pod **Politopi**, ispod dijagrama, novi red gumba (na 7 jezika aplikacije):
- **OBJ izvoz (3D)**: vrhovi politopa u 4D → 3D projekciji u trenutku pritiska (trenutna dvostruka rotacija i perspektivni/ortogonalni način) te bridovi kao linije `l`. Otvara se u Blenderu, MeshLabu itd. (pauzirajte rotaciju kako biste točno znali što izvozite). Ne izvozi stranice: samo linije (kostur).
- **JSON izvoz (4D)**: 4D koordinate (x, y, z, w), normalizirane na polumjer opisane sfere 1, bridovi i stranice kao indeksi (od 0), plus brojevi. Testirano: 8-ćelija = 16/32/24, 600-ćelija = 120/720, 120-ćelija = 600/1200 itd.
- **QR kod**: kod sadrži javnu adresu aplikacije (`https://chiuta.github.io/Hyper4D/`; kad se stranica poslužuje s drugog HTTPS poslužitelja, adresu te stranice) plus hash trenutnog stanja (jezik, kategorija, oblik, prikaz). Korisno za otvaranje točno istog prikaza na telefonu. Adresa se može i kopirati. Generira se lokalno; pojavljuje se samo ako je QR modul u datoteci.
- **Ispis**: gumb „Ispis” (ili Ctrl+P) sada koristi stilski list za papir: bijela pozadina, tamne linije, bez kartica, gumba i birača. Ranije se ispisivala tamna tema. Crteži ostaju oni sa zaslona (točan izgled punih stranica može se razlikovati od preglednikova, ovisno o pisaču).

Jezici aplikacije su EN, RO, FR, IT, ES, PT, DE, HU. Novi prijevodi na FR/IT/ES/PT/DE/HU su automatski, **nisu provjereni od izvornih govornika**.

## „fff-kit”

Moduli zalijepljeni u `index.html`: `core`, `label`, `bundle`, `qr`. „Transparentnost” se otvara iz verzije u podnožju (mreža: 0 vanjskih zahtjeva; u `localStorage` nema ključeva, pa je sigurnosna kopija prazna). Bez kita aplikacija radi jednako, ali bez QR gumba.

## Testovi

`node tests/fff-r8.test.mjs` (Playwright, mreža blokirana; 41 provjera): OBJ izvoz neovisno se uspoređuje s 4D rotacijom izračunatom iz JSON podataka i iz kutova u naslovnom bloku (ortogonalno i perspektivno), brojevi za 5-ćeliju…120-ćeliju i duoprizme, duljina brida tesserakta, QR dekodiran natrag, oznake na 8 jezika, način ispisa (PDF), axe-core 0 povreda (uključujući dijalog, obje kategorije), 360 px, bez kita.

## Korisnički vodič

1. Odaberite jezik u biraču u kutu zaglavlja (EN / RO / FR / IT / ES / PT / DE / HU).
2. Odaberite kategoriju: **Presjeci** ili **Politopi**.
3. Za presjeke: odaberite tijelo (na primjer „Hipersfera”) i povucite točku na profilu r(w) ili pomaknite klizač `w` da putujete duž četvrte osi; povucite tijelo da ga zakrenete.
4. Označite „Prikaži rez prema 2D” (na odabranom jeziku) za drugi rez; za hipersferu isprobajte prikaze „2 slijepljene kugle”, „2 puna torusa”, „2 crva”.
5. Za politope: odaberite 4D poliedar, zatim „Pauza”/„Reprodukcija” za rotaciju, klizač brzine i „Pune stranice” za pune stranice; prebacujte se između perspektivne i ortogonalne projekcije.
6. Za proizvoljnu duoprizmu odaberite vrijednosti P i Q s popisa.
7. Kopirajte adresu iz preglednika da biste podijelili točno trenutno stanje (hash `#lang=…&cat=…&shape=…`).

## Privatnost i mreža

- U kodu nisam pronašao lokalnu pohranu (čak ni u 1.1.0: izvozi su datoteke preuzete na zahtjev) (`localStorage`, `IndexedDB`), kolačiće ni mrežne pozive (`fetch`/XHR); ne učitavaju se vanjske skripte, fontovi ni slike.
- Stanje navigacije čuva se samo u hashu URL-a (`replaceState`).
- Jedina `http` adresa u datoteci je standardni SVG imenski prostor (`www.w3.org`), bez povezivanja.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi potpuno bez interneta (podnožje aplikacije kaže: „Alat izvan mreže, bez vanjskih ovisnosti”).

## Povijest / Dnevnik promjena

### 1.2.7 — 2026-10-23

- Revizija fff-kit 1.2.0: upozorenje o paritetu i18n je lažno pozitivno (ključevi se dopunjuju u vrijeme izvođenja); dokumentirano kao opravdana iznimka u `fff.config.json`. Bez funkcionalne promjene.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta. Dodirne površine/tekst ispravljeni u aplikaciji.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.3 — 2026-10-22
- Mobilni uređaji: tekst je najmanje 12 px, a gumbi i polja imaju veće dodirne površine na uskim zaslonima.
- Gumb „Buy Me a Coffee” više ne lebdi nad kontrolama; nalazi se na kraju stranice.

### 1.2.2 — 2026-10-22
- Ispravak prijevoda: opis (i naziv) u ploči transparentnosti sada prate jezik sučelja.

### 1.2.1 — 2026-10-22
- Oznaka zone slijepljenih kugli (polovi, ekvator, prema A/B) sada je prevedena i ažurira se pri promjeni jezika.

### 14. listopada 2026. (v1.1.0)
- Novo pod Politopi: OBJ i JSON izvoz, QR kod stanja, stilski list za ispis; prozor „Transparentnost” (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash skripte ponovno izračunat.

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći unos)
- Spremanje SVG-a za dijagram politopa i za cijelo tijelo + presjek.
- Rotirajući projekcijski dijagram više nije `aria-hidden`: ima tekstualni opis (tijelo, V·M·F), koji se ažurira pri promjeni oblika ili jezika.

### 11. listopada 2026. (drugi unos)
- Eulerova provjera (V − E + F − C = 0) za konveksne politope, tipkovnički prečaci `P`/`Space` i `←`/`→`, oznaka naslovnog bloka V·M·F prevedena na svih 7 jezika (na engleskom „M” nije imalo smisla), novi prijevodi na 7 jezika.
- CSP politika: `script-src` s hashom umjesto `'unsafe-inline'`.

### 11. listopada 2026.
- Pristupačnost: radno područje je omotano u <main>, traka kategorija postala je element `div` s ulogom `tablist` (axe: 0 povreda).
- Dodana stroga CSP (bez mreže, bez vanjskih resursa).

## Licenca

MIT za kod i strukturu aplikacije — vidi datoteku `LICENSE`. Sve biblioteke trećih strana uključene u datoteku zadržavaju vlastite licence.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.
