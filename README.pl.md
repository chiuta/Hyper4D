# Hyper4D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.1 (poprzednia: v2.2.6) · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny (sieć nie jest potrzebna)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktywny eksplorator geometrii w czwartym wymiarze: przekroje hiperbrył i rzuty wielokomórek foremnych (polytopów).

**Aplikacja online:** https://chiuta.github.io/Hyper4D/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Hyper4D to aplikacja w jednym pliku (`index.html`, SVG + JavaScript, bez bibliotek) do geometrii wykreślnej „poza trzecim wymiarem”, w stylu niebieskiego rysunku technicznego. Ma dwie kategorie: **Przekroje** (jak wygląda ciało 4D przecięte przestrzenią 3D przesuwającą się wzdłuż czwartej osi) oraz **Polytopy** (rzuty 4D → 3D → 2D obracane w czasie rzeczywistym).

## Funkcje

- **Przekroje:** hipersfera, hiperstożek, hiperwalec, podwójny hiperstożek (bistożek), „piramida STRING”, hiperwalec (konstrukcja), hiperelipsoida, ukośny tesserakt, rozwinięcie (siatka). Profil r(w) z punktem przeciąganym myszą, całe ciało z bieżącym przekrojem, „drugie cięcie” (sfera ∩ 2D = okrąg).
- Dla hipersfery widoki: przekrój, „2 sklejone kule”, „2 pełne tory”, „2 robaki (jabłko)” z wybieralną liczbą robaków.
- Dla ukośnego tesseraktu: kierunki cięcia ściana / krawędź / wierzchołek.
- **Polytopy:** 5-komórka, 8-komórka, 16-komórka, 24-komórka, 600-komórka, 120-komórka; duopryzmaty (3,3), (3,5) i własne (P,Q); piramidy nad sześcianem, ośmiościanem, dwunastościanem, dwudziestościanem; „szkielet gwiazdowy”.
- Podwójny obrót 4D (płaszczyzny XW i YZ), rzut perspektywiczny lub ortograficzny, pauza/odtwarzanie, prędkość, „Pełne ściany”.
- **Więcej polytopów i przeciąganie 4D (v2.1.0):** sześć nowych kształtów w kategorii Polytopy — **hiperpryzmaty** (wielościan × odcinek) nad czworościanem, ośmiościanem, dwunastościanem i dwudziestościanem (8·16·14, 12·30·28, 40·80·54, 24·72·70 wierzchołków·krawędzi·ścian) oraz **wyprostowana 5-komórka** (10·30·30) i **wyprostowany tesserakt** (32·96·88; 64 trójkąty + 24 kwadraty). Wszystkie mają jednakowe długości krawędzi i pomyślną kontrolę Eulera (V − E + F − C = 0, z liczbą komórek 6, 10, 14, 22, 10, 24); teksty informacyjne istnieją po rumuńsku i angielsku (pozostałe języki pokazują angielski). Nowy przycisk **„Przeciąganie obraca w 4D”**: przeciąganie zmienia wtedy kąty obrotu XW (poziomo) i YZ (pionowo) zamiast kamery 3D; przytrzymanie **Shift** robi to samo dla jednego przeciągnięcia; przy otwartym samouczku porusza jego suwakami XW/YZ. Wstępny samouczek dla nie-matematyków istnieje już od v2.0.0 (poniżej). Przeciąganie nie ma odpowiednika klawiaturowego; suwaki samouczka mają.
- **Interaktywny samouczek 4D (v2.0.0):** analogia wymiarowa z tabelą zliczeń (od punktu do tesseraktu), sześć suwaków dla płaszczyzn obrotu XY, XZ, YZ, XW, YW, ZW, automatyczny obrót w jednej płaszczyźnie lub podwójny XW + YZ oraz przełączanie między tesseraktem, 24-komórką i 120-komórką. Teksty w 8 językach; wartości dydaktyczne.
- **Dokładna hiperobjętość i obrót 4D z klawiatury (v2.2.0):** blok tytułowy pokazuje teraz dokładne V₄ (promień sfery opisanej 1) dla hiperpryzmatów, wyprostowanej 5-komórki/tesseraktu, hiperpiramid i duopryzmatów (w tym własnego P×Q), każde sprawdzone w testach względem niezależnej dokładnej objętości 4D powłoki wypukłej. Obrót 4D z klawiatury: Shift + ←/→ obraca w płaszczyźnie XW, Shift + ↑/↓ w płaszczyźnie YZ (steruje też suwakami samouczka).
- Blok tytułowy z obliczonymi wartościami (ciało, wierzchołki·krawędzie·ściany — oznaczone V·M·F, S·A·F, V·E·F itd. zależnie od języka —, hiperobjętość V₄, kąty ∠XW i ∠YZ).
- Kontrola Eulera dla polytopów: `wierzchołki − krawędzie + ściany − komórki = 0`, przy czym wierzchołki i krawędzie liczy się z narysowanej geometrii (także dla własnego duopryzmatu P×Q); dla duopryzmatów liczy się też wielokątne ściany podstaw, a nie tylko kwadratowe z bloku tytułowego. Nie jest pokazywana dla szkieletu gwiazdowego.
- Skróty klawiszowe dla Polytopów: `P` lub `Space` = pauza/odtwarzanie, `←` `→` = poprzedni/następny kształt (podpowiedź wyświetlana na stronie, w 8 językach).
- Obrót przez przeciąganie myszą, powiększanie kółkiem lub dwoma palcami.
- Przycisk „Zapisz SVG” (dla Polytopów i dla „Całe ciało + bieżący przekrój”): pobiera bieżący diagram jako samodzielny plik SVG (obliczone style są kopiowane do atrybutów, z tłem aplikacji), do prac lub prezentacji; odbywa się to lokalnie, bez sieci.
- Diagram polytopu ma teraz alternatywę tekstową (`role="img"` z ciałem, V·M·F i odnośnikiem do bloku tytułowego), w 8 językach.
- Interfejs w 8 językach: EN (domyślny), RO, FR, IT, ES, PT, DE, HU.
- Stan (język, kategoria, kształt, widok) jest odzwierciedlany w haszu URL, więc można go dodać do zakładek lub udostępnić.

## Nowe funkcje (1.1.0)

W kategorii **Polytopy**, pod diagramem, nowy rząd przycisków (w 7 językach aplikacji):
- **Eksport OBJ (3D)**: wierzchołki polytopu w rzucie 4D → 3D w chwili naciśnięcia (bieżący podwójny obrót i tryb perspektywiczny/ortograficzny) oraz krawędzie jako linie `l`. Otwiera się w Blenderze, MeshLabie itp. (wstrzymaj obrót, aby dokładnie wiedzieć, co eksportujesz). Nie eksportuje ścian: to tylko linie (szkielet).
- **Eksport JSON (4D)**: współrzędne 4D (x, y, z, w), znormalizowane do promienia sfery opisanej 1, krawędzie i ściany jako indeksy (od 0), plus liczności. Przetestowano: 8-komórka = 16/32/24, 600-komórka = 120/720, 120-komórka = 600/1200 itd.
- **Kod QR**: kod zawiera publiczny adres aplikacji (`https://chiuta.github.io/Hyper4D/`; gdy strona jest serwowana z innego hosta HTTPS, adres tej strony) oraz hasz bieżącego stanu (język, kategoria, kształt, widok). Przydatne do otwarcia dokładnie tego samego widoku na telefonie. Adres można też skopiować. Generowany lokalnie; pojawia się tylko, jeśli moduł QR jest w pliku.
- **Drukowanie**: przycisk „Drukuj” (lub Ctrl+P) używa teraz arkusza stylów dla papieru: białe tło, ciemne linie, bez kart, przycisków i selektorów. Wcześniej drukowano ciemny motyw. Rysunki pozostają takie jak na ekranie (dokładny wygląd pełnych ścian może różnić się od przeglądarkowego, zależnie od drukarki).

Językami aplikacji są EN, RO, FR, IT, ES, PT, DE, HU. Nowe tłumaczenia na FR/IT/ES/PT/DE/HU są automatyczne, **niesprawdzone przez rodzimych użytkowników języka**.

## „fff-kit”

Moduły wklejone do `index.html`: `core`, `label`, `bundle`, `qr`. „Przejrzystość” otwiera się z wersji w stopce (sieć: 0 żądań zewnętrznych; w `localStorage` nie ma kluczy, więc kopia zapasowa jest pusta). Bez kitu aplikacja działa tak samo, ale bez przycisku QR.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, sieć zablokowana; 41 kontroli): eksport OBJ jest niezależnie porównywany z obrotem 4D obliczonym z danych JSON i z kątów w bloku tytułowym (ortograficznie i perspektywicznie), liczności dla 5-komórki…120-komórki i duopryzmatów, długość krawędzi tesseraktu, QR zdekodowany z powrotem, etykiety w 8 językach, tryb drukowania (PDF), axe-core 0 naruszeń (w tym dialog, obie kategorie), 360 px, bez kitu.

## Podręcznik użytkownika

1. Wybierz język w selektorze w rogu nagłówka (EN / RO / FR / IT / ES / PT / DE / HU).
2. Wybierz kategorię: **Przekroje** lub **Polytopy**.
3. Dla przekrojów: wybierz ciało (na przykład „Hipersfera”) i przeciągnij punkt na profilu r(w) lub przesuń suwak `w`, aby podróżować wzdłuż czwartej osi; przeciągnij ciało, aby je obracać.
4. Zaznacz „Pokaż cięcie do 2D” (w wybranym języku), aby uzyskać drugie cięcie; dla hipersfery wypróbuj widoki „2 sklejone kule”, „2 pełne tory”, „2 robaki”.
5. Dla polytopów: wybierz wielościan 4D, następnie „Pauza”/„Odtwarzaj” dla obrotu, suwak prędkości i „Pełne ściany” dla pełnych ścian; przełączaj między rzutem perspektywicznym a ortograficznym.
6. Dla własnego duopryzmatu wybierz wartości P i Q z list.
7. Skopiuj adres z przeglądarki, aby udostępnić dokładnie bieżący stan (hasz `#lang=…&cat=…&shape=…`).

## Prywatność i sieć

- W kodzie nie znalazłem żadnej pamięci lokalnej (nawet w 1.1.0: eksporty to pliki pobierane na żądanie) (`localStorage`, `IndexedDB`), plików cookie ani wywołań sieciowych (`fetch`/XHR); nie są ładowane żadne zewnętrzne skrypty, czcionki ani obrazy.
- Stan nawigacji jest przechowywany wyłącznie w haszu URL (`replaceState`).
- Jedynym adresem `http` w pliku jest standardowa przestrzeń nazw SVG (`www.w3.org`), bez połączenia.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa w pełni bez internetu (stopka aplikacji mówi: „Narzędzie offline, bez zewnętrznych zależności”).

## Historia / Dziennik zmian

### 1.2.7 — 2026-10-23

- Audyt fff-kit 1.2.0: ostrzeżenie o parytecie i18n jest fałszywie pozytywne (klucze są uzupełniane w czasie działania); udokumentowano je jako uzasadniony wyjątek w `fff.config.json`. Bez zmian funkcjonalnych.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.3 — 2026-10-22
- Urządzenia mobilne: tekst ma co najmniej 12 px, a przyciski i pola mają większe cele dotykowe na wąskich ekranach.
- Przycisk „Buy Me a Coffee” nie unosi się już nad kontrolkami; znajduje się na końcu strony.

### 1.2.2 — 2026-10-22
- Poprawka tłumaczenia: opis (i nazwa) w panelu przejrzystości podążają teraz za językiem interfejsu.

### 1.2.1 — 2026-10-22
- Etykieta strefy sklejonych kul (bieguny, równik, ku A/B) jest teraz przetłumaczona i aktualizuje się przy zmianie języka.

### 14 października 2026 (v1.1.0)
- Nowość w Polytopach: eksport OBJ i JSON, kod QR stanu, arkusz stylów do druku; okno „Przejrzystość” (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hasz skryptu przeliczony.

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są pokazywane w aplikacji

### 11 października 2026 (trzeci wpis)
- Zapis SVG dla diagramu polytopu i dla całego ciała + przekroju.
- Obracający się diagram rzutu nie jest już `aria-hidden`: ma opis tekstowy (ciało, V·M·F), aktualizowany przy zmianie kształtu lub języka.

### 11 października 2026 (drugi wpis)
- Kontrola Eulera (V − E + F − C = 0) dla polytopów wypukłych, skróty klawiszowe `P`/`Space` i `←`/`→`, etykieta bloku tytułowego V·M·F przetłumaczona na wszystkie 7 języków (po angielsku „M” nie miało sensu), nowe tłumaczenia w 7 językach.
- Polityka CSP: `script-src` z haszem zamiast `'unsafe-inline'`.

### 11 października 2026
- Dostępność: obszar roboczy opakowany w <main>, pasek kategorii stał się elementem `div` z rolą `tablist` (axe: 0 naruszeń).
- Dodano rygorystyczne CSP (bez sieci, bez zasobów zewnętrznych).

## Licencja

MIT dla kodu i struktury aplikacji — zobacz plik `LICENSE`. Wszelkie biblioteki firm trzecich dołączone do pliku zachowują własne licencje.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.
