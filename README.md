# Cosibella — Lista produktów

Aplikacja frontendowa wyświetlająca listę produktów pobieranych dynamicznie z API.
Umożliwia filtrowanie, paginację oraz podgląd szczegółów produktu, a stan widoku
(filtry i numer strony) jest zapisywany w adresie URL.

Dane pobierane są z endpointu:
`https://s5.cosibella.pl/api/test/products`

## Funkcje

- **Lista produktów** w formie responsywnej siatki kart (ID, nazwa, kategoria, cena).
- **Filtrowanie po kategorii** za pomocą elementu `<select>` (opcje generowane dynamicznie z danych).
- **Filtrowanie po cenie** za pomocą autorskiego suwaka zakresu (min–max) napisanego od zera.
- **Paginacja** wyników po stronie klienta.
- **Zachowanie stanu w URL** — wybrane filtry i strona przetrwają odświeżenie strony
  oraz skopiowanie i ponowne otwarcie linku (parametry `category`, `min`, `max`, `page`).
- **Modal ze szczegółami** — kliknięcie produktu otwiera okno z wszystkimi danymi
  zwracanymi przez API (w tym dostępność, tagi i opis).
- **Obsługa stanów UX**:
  - wskaźnik ładowania podczas pobierania danych,
  - czytelny komunikat o błędzie z możliwością ponowienia próby,
  - komunikat, gdy żaden produkt nie pasuje do wybranych filtrów.
- **Dostępność**: obsługa klawiatury, pułapka focusa w modalu, atrybuty ARIA,
  poszanowanie `prefers-reduced-motion`.

## Stack technologiczny

- **Vanilla JavaScript (ES Modules)** — bez frameworków i bibliotek UI.
- **SCSS (Dart Sass)** jako preprocesor CSS, architektura w stylu 7-1.
- **pnpm** jako menedżer pakietów.
- `http-server` i `sass` jako narzędzia deweloperskie (kompilacja stylów + serwer statyczny).

## Wymagania

- [Node.js](https://nodejs.org/) (zalecane LTS)
- [pnpm](https://pnpm.io/) — `npm install -g pnpm`

## Uruchomienie

```bash
# 1. Instalacja zależności deweloperskich
pnpm install

# 2. Uruchomienie aplikacji (kompiluje SCSS, startuje serwer i otwiera przeglądarkę)
pnpm dev
```

Aplikacja zostanie otwarta pod adresem `http://localhost:8080`.

> Serwer HTTP jest wymagany, ponieważ aplikacja korzysta z modułów ES oraz `fetch`,
> które nie działają po otwarciu pliku bezpośrednio przez `file://`.

### Pozostałe skrypty

```bash
pnpm build      # jednorazowa kompilacja SCSS -> dist/css/main.css
pnpm watch:css  # kompilacja SCSS w trybie watch
pnpm serve      # tylko serwer statyczny
```

## Struktura projektu

```
.
├── index.html              # szkielet strony i punkt montowania
├── src
│   ├── js
│   │   ├── main.js         # kontroler aplikacji (stan, orkiestracja)
│   │   ├── api.js          # pobieranie danych z API
│   │   ├── render.js       # renderowanie siatki produktów
│   │   ├── filters.js      # logika filtrowania + select kategorii
│   │   ├── slider.js       # autorski suwak zakresu ceny
│   │   ├── pagination.js   # paginacja po stronie klienta
│   │   ├── state.js        # synchronizacja stanu z URL
│   │   ├── modal.js        # modal ze szczegółami produktu
│   │   ├── status.js       # stany: ładowanie / błąd / brak wyników
│   │   └── format.js       # formatowanie ceny
│   └── scss
│       ├── abstracts       # zmienne (paleta) i miksiny
│       ├── base            # reset i typografia
│       ├── layout          # układ strony
│       ├── components       # komponenty UI
│       └── main.scss       # plik wejściowy stylów
└── dist/css/main.css       # skompilowany CSS (generowany)
```

## Autor

Bartosz Hryniewicz
