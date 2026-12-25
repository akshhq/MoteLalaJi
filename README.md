# Mote Lala Ji · Aggarwal Saree Emporium

A responsive clothing catalogue for the Jahangirpuri showroom. Visitors can browse menswear and womenswear, rotate outfits, save a wishlist and enquire about pieces by phone, WhatsApp or [Instagram](https://www.instagram.com/motelalajii/?hl=en).

## Preview and hosting

Open the website through a local HTTP server so every page shares the same browser storage. With Python installed, run `python -m http.server 8080 --bind 127.0.0.1` and visit [the home page](http://127.0.0.1:8080/).

The committed HTML files are ready for static hosting at the root of a domain or in a subdirectory. Keep the root HTML files, app.js, frame.js, spin.js, catalog.js, reels.json, style.css, assets/ and products/ together. The home page is index.html. No build step is required on the server.

To package the public files from PowerShell, use

```powershell
Compress-Archive -Path *.html,app.js,frame.js,spin.js,catalog.js,reels.json,style.css,assets,products -DestinationPath Mote-Lala-Ji-hosting.zip -Force
```

## Pages

- [Home](index.html) features the campaign, [archive](archive.html), [hanger rail](index.html#rack), [wedding collection](bridal.html) and reels. The [full catalogue](rack.html) includes filters, search and the product grid. Share a filtered view such as [Sherwanis](rack.html?style=Sherwanis).
- [Men](men.html), [Women](women.html), [Try the Look](looks.html) and [Pick a Silk](silks.html) lead to individual product pages.
- [The Muse](muse.html), [Film](film.html) and [Reels](reels.html) feature the collection. Video and sound load on playback.
- The [wishlist](wishlist.html) stores IDs in this browser on this device. [Visit the Store](store.html) includes the address and directions.
- Every product has a permanent address such as [Temple Ruby](products/ruby.html). The reference code is the uppercase product ID. Instagram visitors can copy an enquiry, open the store profile and paste it into a message. Nothing is sent automatically.

## Updating the catalogue

Edit [catalog.js](catalog.js) as the single source of product and contact details. The site includes sample inventory and generated storefront and garment images. Confirm the descriptions, images, sizes and availability with the store before using them as actual inventory. See [credits](CREDITS.md) for the media sources.

1. Copy a piece in the appropriate family and give it a stable, unique ID using lowercase letters, digits and hyphens. Keep existing IDs unchanged to preserve shared links and wishlists. Each family shares a style, description and tags.
2. For a new family, specify `department` (Men or Women), `kind`, `style`, `tags` and `description`. Older saree families default to Women and Silk sarees. Use Wedding for the wedding gallery, plus Bridal or Groom for the respective shortcut. Set `story` to true to include the piece in the lookbook and, for wedding items, the carousel.
3. Add front and back WebPs in assets/products. An item called lotus needs lotus.webp and lotus-back.webp. For a styled item add lotus-look.webp and set `color` to the card colour. Use `blouse` for a silk saree's matching blouse and optional `pair` to suggest a separate garment.
4. Stories use assets/stories/lotus.webp and lotus-detail.webp. Each archive entry in `shop.moods` needs a label, product ID, filter and a corresponding lotus-arch.webp image with headroom. Adjust `railOrder` for featured placement. Remaining pieces follow automatically.
5. Run `node build-pages.cjs` from the repository root. This validates the catalogue and regenerates the product HTML and metadata. It requires only Node.js. Run `node check-catalog.cjs` for validation alone. Commit catalog.js, the generated pages and changed assets together.

## Updating Instagram reels

The homepage and [Reels](reels.html) both read [reels.json](reels.json). The included clips are samples. Your external automation can replace this file on the publishing branch without changing the catalogue or rebuilding product pages. Put the newest items first, with up to 24 entries. Use your own media and keep Instagram credentials outside this public repository.

Each item needs a cover and either an Instagram permalink or a video. The title and collection label are optional. For example, a sample local reel uses the following record.

```json
[
  {
    "title": "The groom edit",
    "collection": "Sherwanis",
    "cover": "assets/stories/maharaja.webp",
    "video": "assets/media/reel-6.mp4"
  }
]
```

For a link to a post, set `permalink` to its full HTTPS Instagram URL and omit `video`. If both fields are present, the reel plays on the site with a link to the original post. Covers and videos can be relative paths or public HTTPS URLs. Prefer small, durable WebP covers. If the feed is unavailable or empty, the Instagram profile link stays visible. No Instagram login is required by the website.

## Styled rotation

The heart on the photo and the wishlist button control the same saved item. Drag an outfit's Styled photo horizontally to rotate it. The view settles at 15° intervals, giving 24 stops per turn. Use the arrow buttons or keyboard arrows for a single step. Reduced motion disables momentum and easing.

Each viewer loads one WebP on interaction. With WebGL 2, spin.js measures the silhouette in eight views and projects the two nearest views onto curved cross sections to render intermediate angles. The shape is approximate. Fine patterns and poses may vary between the generated views. Browsers without WebGL 2 use the eight source views in 45° steps.

For a new outfit, optionally add assets/spins/lotus.webp before regenerating the pages. Use a transparent horizontal strip of eight equally sized frames (264 × 408 pixels each, 2112 × 408 total). Start facing forward, turn toward the right of the image, show the back in frame five and continue around to the left. Keep the scale and baseline fixed. The viewer uses the original styled photo at 0°. Without the strip, the gallery keeps its static photos.

Shared navigation, footer and contact links live in frame.js. Product markup is maintained in build-pages.cjs. Site interactions and responsive styling live in app.js, spin.js and style.css.
