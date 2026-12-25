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

The homepage and [Reels](reels.html) share [reels.json](reels.json). The [Instagram workflow](https://github.com/akshhq/MoteLalaJi/actions/workflows/instagram.yml) checks every 15 minutes. GitHub can delay scheduled runs. The first successful import replaces the sample clips with the 12 newest reels, newest first. The site shows a short caption and a local WebP cover. Clicking the cover opens the original Instagram post. No videos, signed media links or login tokens are copied from Instagram into the repository.

1. In [Meta Apps](https://developers.facebook.com/apps/), select or [create an Instagram app](https://developers.facebook.com/documentation/instagram-platform/create-an-instagram-app). Choose Instagram API setup with Instagram Login, add the professional account @motelalajii and accept its tester invitation if prompted. This integration uses `instagram_business_basic`.
2. [Generate a long-lived Instagram user token](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started) for that account. Save it directly as the [GitHub Actions repository secret](https://github.com/akshhq/MoteLalaJi/settings/secrets/actions/new) `INSTAGRAM_ACCESS_TOKEN`. Never put it in the code, a chat, or a workflow input.
3. Run the workflow on main, or wait for the schedule. Without the secret the import is skipped. The workflow checks the username from catalog.js, ignores non-reel posts, and preserves the last feed if a request fails or returns no reels. Changed feeds trigger a Pages build. Pull the latest main before editing the website.

### Renewal

[Meta dashboard tokens last 60 days](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/business-login). Replace the secret before expiry, or opt into automatic renewal. For that option alone, put a fine-grained GitHub token restricted to this repository with [Secrets read and write](https://docs.github.com/en/rest/actions/secrets#create-or-update-a-repository-secret) in a second Actions secret named `INSTAGRAM_SECRET_WRITER`. This permission allows replacing any Actions secret in this repository. The weekly renewal job refreshes the Instagram token after 24 days and updates the secret via GitHub CLI. Renew the GitHub credential before its own expiry. If Instagram access is revoked, reconnect the account and replace the Instagram token manually.

Public repositories can have schedules [disabled after 60 days of inactivity](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule). Re-enable the workflow from Actions if needed.

### Feed format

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

For a link to a post, set `permalink` to its full HTTPS Instagram URL and omit `video`. If both fields are present, the reel plays on the site with a link to the original post. Covers and videos can be relative paths or public HTTPS URLs. If the feed is unavailable or empty, the Instagram profile link stays visible.

## Styled rotation

The heart on the photo and the wishlist button control the same saved item. Drag an outfit's Styled photo horizontally to rotate it. The view settles at 15° intervals, giving 24 stops per turn. Use the arrow buttons or keyboard arrows for a single step. Reduced motion disables momentum and easing.

Each viewer loads one WebP on interaction. With WebGL 2, spin.js measures the silhouette in eight views and projects the two nearest views onto curved cross sections to render intermediate angles. The shape is approximate. Fine patterns and poses may vary between the generated views. Browsers without WebGL 2 use the eight source views in 45° steps.

For a new outfit, optionally add assets/spins/lotus.webp before regenerating the pages. Use a transparent horizontal strip of eight equally sized frames (264 × 408 pixels each, 2112 × 408 total). Start facing forward, turn toward the right of the image, show the back in frame five and continue around to the left. Keep the scale and baseline fixed. The viewer uses the original styled photo at 0°. Without the strip, the gallery keeps its static photos.

Shared navigation, footer and contact links live in frame.js. Product markup is maintained in build-pages.cjs. Site interactions and responsive styling live in app.js, spin.js and style.css.
