# Kawka — Między Innymi ☕

Strona internetowa kameralnej kawiarni **Kawka „Między Innymi"** w Łodzi.

> Polskiej Organizacji Wojskowej 17, 90-248 Łódź · 791 112 080
> Instagram: [@kawka_miedzyinnymi](https://www.instagram.com/kawka_miedzyinnymi/)
> Ocena: **4,9** / 5 (261 opinii w Google) · 20–40 zł / os.

Lekka, szybka i w pełni statyczna witryna typu *one-page* — bez frameworków,
bez kroku budowania. Wystarczy otworzyć `index.html`.

## ✨ Co zawiera

- **Hero** z animowanym kubkiem latte (SVG), oceną Google i CTA.
- **O nas** — historia miejsca + wyróżniki.
- **Menu** w eleganckich kartach z filtrowaniem kategorii:
  Kawka · Alternatywna kawka · Nie kawka · Herbata · Śniadanka — z pełnymi cenami.
- **Opinie** gości (Google).
- **Kontakt** — adres, telefon, Instagram, godziny otwarcia z live'owym statusem
  „teraz otwarte / zamknięte" (liczonym w czasie Europe/Warsaw) i podświetleniem
  dzisiejszego dnia.
- Responsywność (mobile-first), animacje *reveal on scroll*, dane strukturalne
  `schema.org` (LocalBusiness), Open Graph, favicon i pełna obsługa polskich znaków.

## 🗂 Struktura

```
.
├── index.html              # cała treść i sekcje
├── assets/
│   ├── css/styles.css      # design system + style sekcji
│   ├── js/main.js          # nawigacja, filtry menu, status otwarcia
│   └── img/favicon.svg     # logo / favicon
└── README.md
```

## 🎨 Marka

| Element        | Wartość                                   |
| -------------- | ----------------------------------------- |
| Pomarańcz      | `#cf4d1e`                                 |
| Atrament       | `#1c1512`                                 |
| Krem (tło)     | `#f7efe2`                                 |
| Nagłówki       | Fraunces (serif)                          |
| Tekst          | DM Sans                                   |
| „między innymi"| Caveat (pismo odręczne)                   |

## 🚀 Uruchomienie

Otwórz `index.html` w przeglądarce, albo wystartuj lokalny serwer:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 🌐 Publikacja

Repozytorium można wdrożyć jako stronę statyczną (GitHub Pages, Netlify, Vercel) —
katalogiem źródłowym jest root projektu.
