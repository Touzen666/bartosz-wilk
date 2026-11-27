# Bartosz Wilk

Dwujęzyczna strona CV (polski i angielski) na Next.js. Gotowa do hostingu na Vercel.

- Polski: `/pl`
- Angielski: `/en`
- Adres główny wybiera język z nagłówka przeglądarki. Gdy go nie rozpozna, otwiera polską wersję.

Treść pochodzi z CV i siedzi w `src/content/pl.ts` oraz `src/content/en.ts`.

## Lokalnie

```bash
npm install
npm run dev
```

## Vercel

1. Zaimportuj repozytorium `Touzen666/bartosz-wilk`.
2. Framework zostanie wykryty jako Next.js. Build: `next build`.
3. Po podpięciu własnej domeny ustaw zmienną `NEXT_PUBLIC_SITE_URL` (na przykład `https://bartoszwilk.pl`), żeby kanoniczne adresy, sitemap i podgląd linku wskazywały domenę produkcyjną.

Bez tej zmiennej strona użyje adresu, który Vercel nadaje projektowi.

## SEO

Strona ma kanoniczne adresy, `hreflang` dla polskiego i angielskiego, mapę `sitemap.xml`, `robots.txt`, manifest, karty Open Graph ze zdjęciem oraz dane strukturalne `Person`, `ProfilePage` i `WebSite`.

Po podpięciu domeny dodaj usługę w Google Search Console i wskaż mapę `https://twoja-domena/sitemap.xml`. Wersje podglądowe Vercel nie są indeksowane.
