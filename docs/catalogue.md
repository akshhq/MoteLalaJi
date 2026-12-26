# Updating the catalogue

Edit [data/catalog.js](../data/catalog.js) as the single source of product and contact details. The site includes sample inventory and generated storefront and garment images. Confirm the descriptions, images, sizes and availability with the store before using them as actual inventory. See [credits](CREDITS.md) for the media sources.

## Adding a product

1. Copy a piece in the appropriate family and give it a stable, unique ID using lowercase letters, digits and hyphens. Reserve `index` for category galleries. Keep existing IDs unchanged to preserve shared links and wishlists. Each family shares a style, description and tags.
2. For a new family, specify `department` (Men or Women), `kind`, `style`, `tags` and `description`. Older saree families default to Women and Silk sarees. Use Wedding for the wedding gallery, plus Bridal or Groom for the respective shortcut. Set `story` to true to include the piece in the lookbook and, for wedding items, the carousel.
3. Create `assets/images/products/<department>/<category>/<id>/`. For a new silk saree called `lotus`, put the front photo at `assets/images/products/women/sarees/lotus/front.webp`.
4. Add images according to the table below. Use `blouse` for a matching blouse ID and `pair` for another suggested garment ID. Each entry in `shop.moods` needs a label, a story product ID and a filter. Adjust `railOrder` for featured placement. Remaining pieces follow automatically.
5. Run `node scripts/build.cjs` to validate the catalogue and regenerate the product pages, category galleries and redirects. Preview the piece, then commit the data, images, generated pages and redirects together.

## Folder names

Each family uses its `kind` as the category by default. Silk sarees and half sarees share the Sarees category. To group other kinds together, give those families the same `category` label. Folder names are lowercase, with spaces replaced by hyphens. The build creates new category galleries automatically. Each category appears once at the top of its department page. The first piece with a story portrait supplies the cover. If no portrait is available, the page uses a styled image or a front view. The order follows the collection rail.

| Department | Current category folders |
| --- | --- |
| Men | `suits`, `blazers`, `shirts`, `trousers`, `kurta-sets`, `bandhgalas`, `sherwanis` |
| Women | `sarees`, `blouses`, `lehengas`, `dresses`, `suit-sets` |

For example, a new item with ID `navy` in the Two-piece suits family uses `assets/images/products/men/suits/navy/`. The build writes `products/men/suits/navy.html` and includes it in `products/men/suits/index.html`. Keep department, category and ID stable once an item has been shared.

## Images

| Filename | Used for |
| --- | --- |
| `front.webp`, `back.webp` | Required for every garment |
| `styled.webp` | Styled view and gallery card when `color` is set |
| `spin.webp` | Optional 360° view for styled items |
| `story.webp`, `detail.webp` | Lookbook and film when `story` is true |
| `arch.webp` | Archive items in `shop.moods`, with extra room above the subject |

## Styled rotation

The heart on the photo and the wishlist button control the same saved item. Drag an outfit's Styled photo horizontally to rotate it. The view settles at 15° intervals, giving 24 stops per turn. Use the arrow buttons or keyboard arrows for a single step. Reduced motion disables momentum and easing.

Each viewer loads one WebP on interaction. With WebGL 2, [spin.js](../src/js/spin.js) measures the silhouette in eight views and projects the two nearest views onto curved cross sections to render intermediate angles. The shape is approximate. Fine patterns and poses may vary between the generated views. Browsers without WebGL 2 use the eight source views in 45° steps.

For a new outfit, optionally add `assets/images/products/women/sarees/lotus/spin.webp` before regenerating the pages. Use a transparent horizontal strip of eight equally sized frames (264 × 408 pixels each, 2112 × 408 total). Start facing forward, turn toward the right of the image, show the back in frame five and continue around to the left. Keep the scale and baseline fixed. The viewer uses the original styled photo at 0°. Without the strip, the gallery keeps its static photos.
