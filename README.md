# Dakwerken Vanackere

Nederlandstalige website met diensten, realisaties en een offerteaanvraag voor Dakwerken Vanackere in Zulte.

## Lokaal ontwikkelen

Bewerk de pagina’s in `build.mjs`, de stijlen in `dist/style.css` en de interactieve onderdelen in `dist/site.js`. Foto’s, logo’s en lettertypes staan in `dist/assets`.

```sh
node build.mjs
python3 -m http.server 8080 --directory dist
```

Open [localhost:8080](http://localhost:8080/). De site gebruikt paden vanaf de hoofdmap van het domein.

## Publiceren

Cloudflare Pages bouwt de website vanaf `main` met `node build.mjs` en publiceert de map `dist`. Stel bij een domeinwijziging `SITE_URL` in op de nieuwe basis-URL zonder afsluitende slash, zodat de sitemap, deelvoorbeelden en canonieke links mee veranderen.

Het offerteformulier bereidt de aanvraag in de browser voor. De bezoeker verstuurt ze via het eigen mailprogramma.
