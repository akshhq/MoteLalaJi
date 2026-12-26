# Mote Lala Ji · Aggarwal Saree Emporium

A responsive clothing catalogue for the Jahangirpuri showroom. Visitors can browse menswear and womenswear, rotate outfits, save a wishlist and enquire about pieces by phone, WhatsApp or [Instagram](https://www.instagram.com/motelalajii/?hl=en).

[Live site](https://aksh.is-a.dev/MoteLalaJi/) · [Update the catalogue](docs/catalogue.md) · [Instagram setup](docs/instagram.md) · [Media credits](docs/CREDITS.md) · [Image prompts](docs/IMAGE-PROMPTS.md)

## Preview

The committed site runs on a static web server. Start one from the repository root with `python -m http.server 8080 --bind 127.0.0.1`, then open [localhost:8080](http://127.0.0.1:8080/). All sections use directory indexes. Serve the site over HTTP for navigation, reels and shared wishlist storage.

## Site map

| URL relative to home | Content |
| --- | --- |
| [index.html](index.html) | Homepage, showroom, archive, collection preview, wedding collection and reels |
| [collections/](collections/index.html) | Collections with search and filters |
| [collections/men/](collections/men/index.html) and [collections/women/](collections/women/index.html) | Image links to category galleries, featured looks and all pieces |
| [collections/weddings/](collections/weddings/index.html) | Bridal and groom collections |
| [collections/silks/](collections/silks/index.html) and [collections/archive/](collections/archive/index.html) | Silk selection and archive |
| [lookbook/](lookbook/index.html) | The Muse |
| [lookbook/looks/](lookbook/looks/index.html), [lookbook/film/](lookbook/film/index.html) | Try the Look and film |
| [products/men/suits/](products/men/suits/index.html) and [products/women/sarees/](products/women/sarees/index.html) | Category galleries generated from the catalogue |
| [products/women/sarees/ruby.html](products/women/sarees/ruby.html) | Example product page |
| [wishlist/](wishlist/index.html) and [store/](store/index.html) | Saved pieces, contact details, store map and directions |

## Where to edit

- [data/catalog.js](data/catalog.js) holds shop details, shared garment families and individual pieces. [data/reels.json](data/reels.json) supplies the [homepage Instagram section](index.html#muse).
- [data/routes.json](data/routes.json) maps page keys to folders. When moving a section, update its route, its static links and its asset paths. Page keys match the HTML `data-page` attribute.
- [src/js/](src/js/) and [src/css/](src/css/) group browser code by feature. Start with `frame` for navigation and the footer, `showroom` for the opening animation, `rail` for filters and hangers, and `product` for piece details. The rotation viewer lives in `src/js/spin.js`.
- [assets/images/products/](assets/images/products/) mirrors the department and category folders in `products/`, then groups photos by product ID. Brand images, showroom visuals and video posters each have a separate folder in `assets/images/`. Fonts, audio and videos live in `assets/fonts/`, `assets/audio/` and `assets/videos/`.
- [scripts/](scripts/) contains the build, validation and packaging tools. [scripts/instagram/](scripts/instagram/) contains the scheduled importer and its offline tests. The workflow lives in `.github/workflows/`.
- [docs/](docs/) contains maintenance guides and source references. Local originals and hosting packages stay out of Git in `originals/` and `dist/`.

## Build and publish

Run these commands from the repository root. The build uses Node.js 20+ built-ins and requires no dependency installation.

```sh
node scripts/build.cjs
node scripts/build.cjs --check
node --test scripts/instagram/sync.test.cjs
```

The build combines the feature files in the order listed in [scripts/build.cjs](scripts/build.cjs). All pages share one stylesheet and one site script. The catalogue loads separately, and only compatible product pages load the spin viewer. Register new source files in the build list.

Commit the generated `assets/build/`, `products/` and `redirects/` alongside their sources. Edit the [product template](scripts/build-pages.cjs) to change all product pages. The check command verifies generated files and local links without rewriting them.

GitHub Pages publishes from the root of `main`. Jekyll maps the redirects to the previous flat URLs, retaining query strings and anchors. Old product links redirect to their new categories. Wishlist IDs stay unchanged. The simple Python preview serves the new URLs directly and does not process Jekyll redirects.

For another static host, run `python scripts/package.py`. Upload the contents of `dist/Mote-Lala-Ji-hosting.zip` with `index.html` at the top level. The archive includes ordinary HTML redirects for hosts without Jekyll and excludes development files.
