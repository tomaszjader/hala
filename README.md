# HALA. — Zostań pasterzem w Tatrach

Słoneczny landing page o pasterstwie na Podhalu. Dwa filmy sterowane przewijaniem, osobne kadrowanie mobilne i statyczne obrazy przy ograniczeniu ruchu.

**Strona:** https://tomaszjader.github.io/hala/

## Lokalnie

Wymagany Bun 1.4.4 lub nowszy oraz Node.js zgodny z Vite 8.

```sh
cd app
bun install
bun run dev
```

## Sprawdzenie wersji GitHub Pages

```sh
cd app
SITE_BASE_PATH=/hala/ bun run build
SITE_BASE_PATH=/hala/ bun run preview
```

W PowerShell ustaw wcześniej `$env:SITE_BASE_PATH = '/hala/'`, a następnie uruchom `bun run build` i `bun run preview`. Podgląd otwórz pod `/hala/`.

Push do `main` uruchamia workflow `.github/workflows/pages.yml`, który buduje i publikuje stronę. GitHub Pages korzysta ze źródła **GitHub Actions**. Nie potrzeba serwera, Cloudflare ani kluczy API.

## Edycja

- Treści i sekcje: `app/src/routes/index.tsx`
- Wygląd: `app/src/routes/index.css`
- Scena otwierająca: `app/src/scroll-scrub-scenes.ts`
- Silnik przewijania: `app/src/components/scroll-scrub/`
- Aktualne obrazy i filmy: `app/public/assets/`
- Pochodzenie mediów: `app/media-manifest.json`

Adresy mediów przechodzą przez helper `assetUrl`, dzięki czemu działają zarówno lokalnie, jak i w podkatalogu `/hala/`.

## Materiały i formularz

Obrazy wygenerowano przez Higgsfield modelem GPT Image 2.6, a filmy modelem Kling 4.0. Mają fotograficzny charakter, ale są wizualizacjami AI i nie dokumentują konkretnych osób lub miejsc.

To strona koncepcyjna, nie oficjalna rekrutacja. Formularz przygotowuje szkic e-maila w programie pocztowym. Nie zapisuje danych i nie wysyła wiadomości automatycznie.

Oryginały robocze, dawne generacje, zrzuty ekranu i zależności lokalne nie są publikowane w repozytorium.
## Wersja angielska na Netlify

`/en` i `/en/` otwierają angielską wersję strony. Parametr `?lang=en` również wymusza angielski, a `?lang=pl` polski. Bez wyboru języka strona główna pozostaje po polsku. Przekierowania w `netlify.toml` obsługują bezpośrednie wejście i odświeżanie `/en`.

## Wersja francuska

Francuski jest dostępny pod `/fr/` i przez `?lang=fr`. Stopka pozwala przełączać PL / EN / FR. Budowanie tworzy osobne dokumenty `en/index.html` i `fr/index.html`, aby bezpośrednie wejścia działały także na GitHub Pages. Francuska wersja obejmuje treści, etykiety, błędy formularza, szkic e-maila i metadane. Formularz nadal jedynie przygotowuje wiadomość do samodzielnego wysłania.

## Wersja chińska

Chiński uproszczony (`zh-Hans`) jest dostępny pod `/zh/` oraz przez `?lang=zh`. Stopka łączy PL / EN / FR / 简体中文. Budowanie tworzy `zh/index.html` z chińskimi metadanymi dla bezpośrednich wejść i odświeżeń na GitHub Pages i Netlify. Przetłumaczono treści, etykiety, komunikaty formularza oraz szkic e-maila.

## Wersja hiszpańska

Hiszpański jest dostępny pod `/es/` oraz przez `?lang=es`. Stopka łączy pięć języków. Budowanie tworzy `es/index.html` z hiszpańskimi metadanymi dla bezpośrednich wejść i odświeżeń na GitHub Pages i Netlify. Przetłumaczono treści, etykiety, komunikaty formularza oraz szkic e-maila.

## Wersja portugalska

Portugalski europejski (`pt-PT`) jest dostępny pod `/pt/` oraz przez `?lang=pt`. Budowanie tworzy `pt/index.html` z portugalskimi metadanymi dla bezpośrednich wejść i odświeżeń na GitHub Pages i Netlify. Przetłumaczono treści, etykiety, komunikaty formularza oraz szkic e-maila.

## Wersja rosyjska

Rosyjski (`ru`) jest dostępny pod `/ru/` oraz przez `?lang=ru`. Budowanie tworzy `ru/index.html` z rosyjskimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja niemiecka

Niemiecki (`de`) jest dostępny pod `/de/` oraz przez `?lang=de`. Budowanie tworzy `de/index.html` z niemieckimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja duńska

Duński (`da`) jest dostępny pod `/da/` oraz przez `?lang=da`. Budowanie tworzy `da/index.html` z duńskimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja szwedzka

Szwedzki (`sv`) jest dostępny pod `/sv/` oraz przez `?lang=sv`. Budowanie tworzy `sv/index.html` ze szwedzkimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja fińska

Fiński (`fi`) jest dostępny pod `/fi/` oraz przez `?lang=fi`. Budowanie tworzy `fi/index.html` z fińskimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja litewska

Litewski (`lt`) jest dostępny pod `/lt/` oraz przez `?lang=lt`. Budowanie tworzy `lt/index.html` z litewskimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja węgierska

Węgierski (`hu`) jest dostępny pod `/hu/` oraz przez `?lang=hu`. Budowanie tworzy `hu/index.html` z węgierskimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja czeska

Czeski (`cs`) jest dostępny pod `/cs/` oraz przez `?lang=cs`. Budowanie tworzy `cs/index.html` z czeskimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja rumuńska

Rumuński (`ro`) jest dostępny pod `/ro/` oraz przez `?lang=ro`. Budowanie tworzy `ro/index.html` z rumuńskimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.

## Wersja chorwacka

Chorwacki (`hr`) jest dostępny pod `/hr/` oraz przez `?lang=hr`. Budowanie tworzy `hr/index.html` z chorwackimi metadanymi dla GitHub Pages i Netlify. Wersja obejmuje treść strony, formularz i szkic e-maila.
