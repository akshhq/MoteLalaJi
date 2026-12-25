# Mote Lala Ji · Aggarwal Saree Emporium

A responsive, static saree catalogue for the Jahangirpuri showroom. Visitors can browse by weave, explore a coordinated look, compare silks, keep a wishlist and enquire about individual pieces by phone, WhatsApp or [Instagram](https://www.instagram.com/motelalajii/?hl=en).

## Preview and hosting

Open the website through a local HTTP server so every page shares the same browser storage. With Python installed, run `python -m http.server 8080 --bind 127.0.0.1` and visit [the home page](http://127.0.0.1:8080/).

The committed HTML files are ready for static hosting at the root of a domain or in a subdirectory. Keep the root HTML files, app.js, frame.js, spin.js, catalog.js, style.css, assets/ and products/ together. The home page is index.html. No build step is required on the server.

To package the public files from PowerShell, use

```powershell
Compress-Archive -Path *.html,app.js,frame.js,spin.js,catalog.js,style.css,assets,products -DestinationPath Mote-Lala-Ji-hosting.zip -Force
```

## Pages

- [Home](index.html) includes the [full rack](index.html#rack) with the same search, filters and product grid as [The Rack](rack.html). Both use the template in frame.js. [Six Moods](archive.html) introduces the collections.
- [Try the Look](looks.html), [Pick a Silk](silks.html), [The Rack](rack.html) and [Bridal](bridal.html) lead to individual product pages. A filtered catalogue can be shared with a link such as [Kanchipuram](rack.html?style=Kanchipuram).
- [The Muse](muse.html), [Film](film.html) and [Reels](reels.html) feature the visual stories. Video and the separate soundtrack load on playback.
- [The Weave](weave.html) compares up to three silks. The [wishlist](wishlist.html) stores product IDs in this browser on this device. [Visit the Store](store.html) includes the address and directions.
- Every product has a permanent address such as [Temple Ruby](products/ruby.html). The reference code is the uppercase product ID. Instagram visitors can copy an enquiry, open the store profile and paste it into a message. Nothing is sent automatically.

## Updating the catalogue

Edit [catalog.js](catalog.js) as the single source of product and contact details. The site includes sample inventory and generated storefront and garment images. Confirm the descriptions, images, sizes and availability with the store before using them as actual inventory. See [credits](CREDITS.md) for the media sources.

1. Copy a piece in the appropriate family and give it a stable, unique ID using lowercase letters, digits and hyphens. Keep existing IDs unchanged to preserve shared links and wishlists. Each family shares a style, description and tags.
2. Add WebP cutouts under assets/products. An item called lotus needs lotus.webp for the front, lotus-back.webp for the reverse and lotus-look.webp for a styled saree. Blouses omit the styled photo. Jewellery only needs a front image.
3. For a saree, set color to the card colour and blouse to the ID of a coordinating blouse. A half saree includes its own top. Set shared jewellery in shop.styling. The Bridal tag includes a piece in the bridal carousel.
4. A story title adds a product to the Muse edit. Include matching portrait files in assets/stories named lotus.webp and lotus-detail.webp. Each mood in shop.moods uses a label, a portrait ID and a style or tag. The shop.reels entries correspond to numbered MP4 clips and WebP covers in assets/media.
5. Run `node build-pages.cjs` from the repository root. This validates the catalogue and regenerates the product HTML and metadata. It requires only Node.js. Run `node check-catalog.cjs` for validation alone. Commit catalog.js, the generated pages and changed assets together.

## Styled rotation

The heart on the photo and the wishlist button control the same saved item. Drag a saree's Styled photo horizontally to rotate it. The view settles at 15° intervals, giving 24 stops per turn. Use the arrow buttons or keyboard arrows for a single step. Reduced motion disables momentum and easing.

Each viewer loads one WebP on interaction. With WebGL 2, spin.js measures the silhouette in eight views and projects the two nearest views onto curved cross sections to render intermediate angles. The shape is approximate. Fine patterns and poses may vary between the generated views. Browsers without WebGL 2 use the eight source views in 45° steps.

For a new saree, optionally add assets/spins/lotus.webp before regenerating the pages. Use a transparent horizontal strip of eight equally sized frames (264 × 408 pixels each, 2112 × 408 total). Start facing forward, turn toward the right of the image, show the back in frame five and continue around to the left. Keep the scale and baseline fixed. The viewer uses the original styled photo at 0°. Without the strip, the gallery keeps its static photos.

Shared navigation, footer and contact links live in frame.js. Product markup is maintained in build-pages.cjs. Site interactions and responsive styling live in app.js, spin.js and style.css.
