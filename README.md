# Indukcja

Aplikacja do nauki medycyny (fiszki, lekcje, testy, kurs EKG) zbudowana w Astro i hostowana na GitHub Pages pod domeną **indukcjamed.pl**.

## Uruchomienie lokalne

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gotowa strona w dist/
```

## Struktura

- `src/pages/index.astro` – strona główna; wstawia gotowy dokument z `src/app/index.html`.
- `src/pages/kurs-ekg.astro` – cały kurs EKG pod adresem `/kurs-ekg` (ten sam dokument, inna nawigacja).
- `public/serce-ekg.html`, `public/serce-dane.js` – serce 3D, patologie i gra, wczytywane w ramce (model: BodyParts3D, CC BY-SA 2.1 JP).
- `public/` – skrypty aplikacji, dane (JSON), zdjęcia i plik `CNAME` z domeną.
- `.github/workflows/deploy.yml` – automatyczne budowanie i publikacja przy każdym pushu do `main`.

## Wdrożenie

1. Utwórz repozytorium na GitHubie i wypchnij do niego ten katalog (gałąź `main`).
2. W repozytorium: **Settings → Pages → Source: GitHub Actions**.
3. W **Settings → Pages → Custom domain** wpisz `indukcjamed.pl` i po weryfikacji DNS zaznacz **Enforce HTTPS**.

## DNS u rejestratora domeny

| Typ | Nazwa | Wartość |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | jbkonstant.github.io |

Zmiany DNS mogą potrzebować do 24–48 h. Warto też zweryfikować domenę na koncie GitHub (Settings → Pages → Verified domains), żeby nikt inny nie mógł jej podpiąć.

## Uwaga

Poza claude.ai nie działają funkcje oparte na platformie artefaktów: synchronizacja postępu między urządzeniami, logowanie i asystent AI. Postęp zapisuje się lokalnie w przeglądarce.
