// Edit this file to update the store and every collection on the site.
// Use stable, unique IDs. Pages and images share a department, category and ID.
const shop = {
  name: 'Mote Lala Ji',
  address: 'Aggarwal Saree Emporium, C-54, C Block, Main Market, Jahangirpuri, Delhi, 110033',
  hours: '',
  phone: '919211670743', // Country code and digits only
  instagram: 'motelalajii',
  blouseSizes: [34, 36, 38, 40, 42],
  families: [
    // Each family shares its style, description and tags.
    // Each garment has its own id, name, card colour and coordinating blouse.
    {
      style: 'Kanchipuram',
      tags: ['Bridal', 'Wedding', 'Zari & brocade'],
      description: 'A structured silk drape with a wide gold border and temple motifs.',
      pieces: [
        { id: 'ruby', name: 'Temple Ruby', color: '#a1172d', blouse: 'kumkum', story: 'The wedding morning' },
        { id: 'emerald', name: 'Emerald Vow', color: '#006347', blouse: 'panna', story: 'Jasmine & jade' },
      ],
    },
    {
      style: 'Banarasi',
      tags: ['Bridal', 'Wedding', 'Zari & brocade'],
      description: 'Floral brocade winds across the pleats and into a richly woven pallu.',
      pieces: [
        { id: 'ivory', name: 'Ivory Bloom', color: '#edaa45', blouse: 'rose', story: 'In the folds' },
        { id: 'jamun', name: 'Jamun Gold', color: '#753690', blouse: 'violet', story: 'At the loom' },
      ],
    },
    {
      style: 'Paithani',
      tags: ['Bridal', 'Wedding', 'Festive'],
      description: 'A luminous silk body framed by a bright contrast border and a patterned pallu.',
      pieces: [
        { id: 'haldi', name: 'Haldi Glow', color: '#e58c08', blouse: 'panna', story: 'Golden hour' },
        { id: 'rani', name: 'Paithani Rani', color: '#bc1045', blouse: 'panna', story: 'A courtyard in bloom' },
      ],
    },
    {
      style: 'Mysore silk',
      tags: ['Festive'],
      description: 'A smooth, fluid drape with a narrow gold edge that follows every pleat.',
      pieces: [
        { id: 'mayur', name: 'Peacock Blue', color: '#087f87', blouse: 'sona' },
        { id: 'neel', name: 'Neel Zari', color: '#263e86', blouse: 'kumkum' },
      ],
    },
    {
      style: 'Chanderi',
      tags: ['Lightweight'],
      description: 'An airy weave with scattered motifs for daytime celebrations.',
      pieces: [
        { id: 'peach', name: 'Peach Blossom', color: '#e68d72', blouse: 'rose' },
        { id: 'pista', name: 'Pista Garden', color: '#829866', blouse: 'sona' },
      ],
    },
    {
      style: 'Tussar',
      tags: ['Lightweight'],
      description: 'A softly textured drape with botanical details and an understated sheen.',
      pieces: [
        { id: 'sand', name: 'Desert Bloom', color: '#be945d', blouse: 'kumkum' },
        { id: 'clay', name: 'Red Earth', color: '#b95435', blouse: 'sona' },
      ],
    },
    {
      style: 'Bandhani',
      tags: ['Festive'],
      description: 'A field of tiny dots set against saturated colour, finished with a gold edge.',
      pieces: [
        { id: 'sindoor', name: 'Sindoor Red', color: '#d53230', blouse: 'kumkum' },
        { id: 'night', name: 'Midnight Sky', color: '#25367d', blouse: 'rose' },
      ],
    },
    {
      style: 'Kanchi checks',
      tags: ['Checked sarees', 'Festive'],
      description: 'Two colours cross in a bold check, with a gold border at the hem.',
      pieces: [
        { id: 'palace', name: 'Palace Check', color: '#b51e3b', blouse: 'panna' },
        { id: 'honey', name: 'Honey Check', color: '#cd8723', blouse: 'neela' },
      ],
    },
    {
      style: 'Patola',
      tags: ['Festive'],
      description: 'Interlocking geometric motifs form a vivid repeat through the drape.',
      pieces: [
        { id: 'wine', name: 'Garnet Vine', color: '#731d42', blouse: 'panna' },
        { id: 'sun', name: 'Suraj Gold', color: '#e69921', blouse: 'kumkum' },
      ],
    },
    {
      style: 'Organza',
      tags: ['Lightweight'],
      description: 'Sheer layers and soft florals give these pleats a light, crisp silhouette.',
      pieces: [
        { id: 'lilac', name: 'Lilac Mist', color: '#956aaa', blouse: 'violet' },
        { id: 'blush', name: 'Rose Petal', color: '#cf7784', blouse: 'rose' },
      ],
    },
    {
      style: 'Half sarees',
      kind: 'Half sarees',
      tags: ['Festive'],
      description: 'A coordinated skirt, blouse and draped dupatta with contrasting borders.',
      pieces: [
        { id: 'teal', name: 'Lotus Pond', color: '#08746e' },
        { id: 'kesari', name: 'Kesari Silk', color: '#da671c' },
      ],
    },
    {
      style: 'Tissue silk',
      tags: ['Zari & brocade', 'Lightweight'],
      description: 'Fine metallic shimmer runs through the fabric and catches the light as you move.',
      pieces: [
        { id: 'champa', name: 'Champa Gold', color: '#c29447', blouse: 'sona' },
        { id: 'moon', name: 'Moon River', color: '#58799b', blouse: 'neela' },
      ],
    },
    {
      style: 'Half-sleeve blouses',
      kind: 'Blouses',
      tags: [],
      description: 'A fitted silk blouse with embroidered edging and elbow-length sleeves.',
      pieces: [
        { id: 'kumkum', name: 'Kumkum Blouse' },
        { id: 'panna', name: 'Panna Blouse' },
        { id: 'rose', name: 'Dusty Rose Blouse' },
      ],
    },
    {
      style: 'Full-sleeve blouses',
      kind: 'Blouses',
      tags: [],
      description: 'A long-sleeved blouse with gold detailing at the neckline and cuffs.',
      pieces: [
        { id: 'sona', name: 'Sona Brocade Blouse' },
        { id: 'neela', name: 'Neela Blouse' },
        { id: 'violet', name: 'Violet Zari Blouse' },
      ],
    },
    {
      department: 'Men',
      style: 'Two-piece suits',
      kind: 'Suits',
      description: 'A single-breasted jacket and matching trousers with a clean, straight leg.',
      tags: ['Formal', 'Wedding'],
      pieces: [
        { id: 'marine', name: 'Marine Two-Piece', color: '#213250', story: true },
        { id: 'fawn', name: 'Fawn Two-Piece', color: '#ad7149' },
      ],
    },
    {
      department: 'Men',
      style: 'Three-piece suits',
      kind: 'Suits',
      description: 'A full suit with a coordinated waistcoat, tailored jacket and matching trousers.',
      tags: ['Formal', 'Wedding'],
      pieces: [
        { id: 'graphite', name: 'Graphite Three-Piece', color: '#484951', story: true },
        { id: 'merlot', name: 'Merlot Three-Piece', color: '#762437' },
      ],
    },
    {
      department: 'Men',
      style: 'Blazers',
      kind: 'Blazers',
      description: 'A separate jacket to wear with a crisp shirt and contrasting trousers.',
      tags: ['Formal'],
      pieces: [
        { id: 'forest', name: 'Forest Velvet Blazer', color: '#174434', story: true, pair: 'oat' },
        { id: 'windowpane', name: 'Windowpane Blazer', color: '#8a745c', pair: 'olive' },
      ],
    },
    {
      department: 'Men',
      style: 'Kurta pyjama',
      kind: 'Kurta sets',
      description: 'A long embroidered kurta paired with light pyjamas for a family celebration.',
      tags: ['Festive'],
      pieces: [
        { id: 'saffron', name: 'Saffron Kurta Set', color: '#cc8114', story: true },
        { id: 'mist', name: 'Mist Kurta Set', color: '#4c7894' },
      ],
    },
    {
      department: 'Men',
      style: 'Linen trousers',
      kind: 'Trousers',
      description: 'Lightweight linen pants with an easy fit for warm days.',
      tags: ['Everyday', 'Linen'],
      pieces: [
        { id: 'oat', name: 'Oat Linen Trousers', color: '#98825b', story: true, pair: 'sage' },
        { id: 'olive', name: 'Olive Linen Trousers', color: '#565639', pair: 'stripe' },
      ],
    },
    {
      department: 'Men',
      style: 'Sherwanis',
      kind: 'Sherwanis',
      description: 'A long brocade sherwani with a stand collar, gold buttons and matching churidar.',
      tags: ['Groom', 'Wedding'],
      pieces: [
        { id: 'maharaja', name: 'Maharaja Ivory', color: '#ba8a47', story: true },
        { id: 'raj', name: 'Raj Maroon', color: '#731336', story: true },
      ],
    },
    {
      department: 'Men',
      style: 'Bandhgalas',
      kind: 'Bandhgalas',
      description: 'A closed-neck jacket with a row of polished buttons and coordinating trousers.',
      tags: ['Groom', 'Wedding', 'Formal'],
      pieces: [
        { id: 'onyx', name: 'Onyx Bandhgala', color: '#292731', story: true },
        { id: 'peacock', name: 'Peacock Bandhgala', color: '#14535b', story: true },
      ],
    },
    {
      department: 'Men',
      style: 'Shirts',
      kind: 'Shirts',
      description: 'A long-sleeved button-down to wear tucked into trousers or open at the collar.',
      tags: ['Everyday'],
      pieces: [
        { id: 'stripe', name: 'Indigo Stripe Shirt', color: '#325483', pair: 'olive' },
        { id: 'sage', name: 'Sage Linen Shirt', color: '#688069', pair: 'oat', extra: ['Linen'] },
      ],
    },
    {
      department: 'Women',
      style: 'Bridal lehengas',
      kind: 'Lehengas',
      description: 'An embroidered skirt, fitted blouse and sheer dupatta for the wedding ceremony.',
      tags: ['Bridal', 'Wedding'],
      pieces: [
        { id: 'dulhan', name: 'Dulhan Red', color: '#ae182d', story: true },
        { id: 'gulab', name: 'Gulab Pink', color: '#b66383', story: true },
      ],
    },
    {
      department: 'Women',
      style: 'Anarkali dresses',
      kind: 'Dresses',
      description: 'A fitted embroidered bodice opens into a full, floor-length skirt with a flowing dupatta.',
      tags: ['Festive'],
      pieces: [
        { id: 'lagoon', name: 'Lagoon Anarkali', color: '#00645f', story: true },
        { id: 'orchid', name: 'Orchid Anarkali', color: '#542a60' },
      ],
    },
    {
      department: 'Women',
      style: 'Sharara sets',
      kind: 'Suit sets',
      description: 'A short kurti, flared sharara trousers and light dupatta for the sangeet.',
      tags: ['Festive'],
      pieces: [
        { id: 'mehndi', name: 'Mehndi Sharara', color: '#167457' },
        { id: 'coral', name: 'Coral Sharara', color: '#cd5347' },
      ],
    },
    {
      department: 'Women',
      style: 'Salwar kameez',
      kind: 'Suit sets',
      description: 'A long kurta with coordinated trousers and a patterned dupatta.',
      tags: ['Everyday', 'Festive'],
      pieces: [
        { id: 'indigo', name: 'Indigo Garden', color: '#1d4980' },
        { id: 'marigold', name: 'Marigold Salwar', color: '#c98107' },
      ],
    },
  ],
  moods: [
    ['Suits', 'marine', 'Suits'],
    ['Lehengas', 'dulhan', 'Lehengas'],
    ['Kurta sets', 'saffron', 'Kurta sets'],
    ['Sarees', 'ruby', 'Silk sarees'],
    ['Sherwanis', 'maharaja', 'Sherwanis'],
    ['Dresses', 'lagoon', 'Dresses'],
  ],
};

const garments = shop.families.flatMap(({ pieces, department = 'Women', kind = 'Silk sarees', ...shared }) =>
  pieces.map(({ extra = [], ...piece }) => ({
    ...shared,
    department,
    kind,
    ...piece,
    tags: [...shared.tags, ...extra],
  })),
);
// Interleave the departments and styles on shared rails, retaining stable IDs and links.
const departments = ['Men', 'Women'];
function mixCollections(items) {
  const rows = departments.map((d) => items.filter((p) => p.department === d));
  return Array.from({ length: Math.max(...rows.map((row) => row.length)) }, (_, i) =>
    rows.map((row) => row[i]).filter(Boolean),
  ).flat();
}
// Bring a variety of clothing to the first screen of Collections.
const railOrder = [
  'marine',
  'dulhan',
  'maharaja',
  'ruby',
  'saffron',
  'lagoon',
  'forest',
  'mehndi',
  'oat',
  'indigo',
  'graphite',
  'gulab',
  'stripe',
  'emerald',
  'onyx',
  'blush',
];
const products = [
  ...railOrder.map((id) => garments.find((p) => p.id === id)).filter(Boolean),
  ...mixCollections(garments.filter((p) => !railOrder.includes(p.id))),
];

// A family may set category to group several garment kinds under one folder.
const categoryName = (p) => p.category || (['Silk sarees', 'Half sarees'].includes(p.kind) ? 'Sarees' : p.kind);
const categoryPath = (p) => {
  const slug = categoryName(p)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return p.department.toLowerCase() + '/' + slug;
};
const productPagePath = (p) => `products/${categoryPath(p)}/${p.id}.html`;
const productImagePath = (p, view) => `assets/images/products/${categoryPath(p)}/${p.id}/${view}.webp`;
