// Edit this file to update the store and every collection on the site.
// Use stable, unique IDs. Image paths follow the ID.
const shop = {
  name: 'Mote Lala Ji',
  address: 'Aggarwal Saree Emporium, C-54, C Block, Main Market, Jahangirpuri, Delhi, 110033',
  hours: '',
  phone: '919211670743', // Country code and digits only
  instagram: 'motelalajii',
  blouseSizes: [34, 36, 38, 40, 42],
  // The default accessories apply to every look. Choose another belt by blouse ID.
  styling: {
    necklace: 'choker', earrings: 'jhumka', bangles: 'bangles',
    belt: 'temple', beltByBlouse: {panna: 'jade', rose: 'pink'}
  },
  families: [
    // Each family shares its style, description and tags.
    // Each garment has its own id, name, card colour and coordinating blouse.
    {
      style: 'Kanchipuram', tags: ['Bridal', 'Zari & brocade'],
      description: 'A structured silk drape with a wide gold border and temple motifs.',
      pieces: [
        {id:'ruby', name:'Temple Ruby', color:'#a1172d', blouse:'kumkum', story:'The wedding morning'},
        {id:'emerald', name:'Emerald Vow', color:'#006347', blouse:'panna', story:'Jasmine & jade'}
      ]
    },
    {
      style: 'Banarasi', tags: ['Bridal', 'Zari & brocade'],
      description: 'Floral brocade winds across the pleats and into a richly woven pallu.',
      pieces: [
        {id:'ivory', name:'Ivory Bloom', color:'#edaa45', blouse:'rose', story:'In the folds'},
        {id:'jamun', name:'Jamun Gold', color:'#753690', blouse:'violet', story:'At the loom'}
      ]
    },
    {
      style: 'Paithani', tags: ['Bridal', 'Festive'],
      description: 'A luminous silk body framed by a bright contrast border and a patterned pallu.',
      pieces: [
        {id:'haldi', name:'Haldi Glow', color:'#e58c08', blouse:'panna', story:'Golden hour'},
        {id:'rani', name:'Paithani Rani', color:'#bc1045', blouse:'panna', story:'A courtyard in bloom'}
      ]
    },
    {
      style: 'Mysore silk', tags: ['Festive'],
      description: 'A smooth, fluid drape with a narrow gold edge that follows every pleat.',
      pieces: [
        {id:'mayur', name:'Peacock Blue', color:'#087f87', blouse:'sona'},
        {id:'neel', name:'Neel Zari', color:'#263e86', blouse:'kumkum'}
      ]
    },
    {
      style: 'Chanderi', tags: ['Lightweight'],
      description: 'An airy weave with scattered motifs for daytime celebrations.',
      pieces: [
        {id:'peach', name:'Peach Blossom', color:'#e68d72', blouse:'rose'},
        {id:'pista', name:'Pista Garden', color:'#829866', blouse:'sona'}
      ]
    },
    {
      style: 'Tussar', tags: ['Lightweight'],
      description: 'A softly textured drape with botanical details and an understated sheen.',
      pieces: [
        {id:'sand', name:'Desert Bloom', color:'#be945d', blouse:'kumkum'},
        {id:'clay', name:'Red Earth', color:'#b95435', blouse:'sona'}
      ]
    },
    {
      style: 'Bandhani', tags: ['Festive'],
      description: 'A field of tiny dots set against saturated colour, finished with a gold edge.',
      pieces: [
        {id:'sindoor', name:'Sindoor Red', color:'#d53230', blouse:'kumkum'},
        {id:'night', name:'Midnight Sky', color:'#25367d', blouse:'rose'}
      ]
    },
    {
      style: 'Kanchi checks', tags: ['Checked sarees', 'Festive'],
      description: 'Two colours cross in a bold check, with a gold border at the hem.',
      pieces: [
        {id:'palace', name:'Palace Check', color:'#b51e3b', blouse:'panna'},
        {id:'honey', name:'Honey Check', color:'#cd8723', blouse:'neela'}
      ]
    },
    {
      style: 'Patola', tags: ['Festive'],
      description: 'Interlocking geometric motifs form a vivid repeat through the drape.',
      pieces: [
        {id:'wine', name:'Garnet Vine', color:'#731d42', blouse:'panna'},
        {id:'sun', name:'Suraj Gold', color:'#e69921', blouse:'kumkum'}
      ]
    },
    {
      style: 'Organza', tags: ['Lightweight'],
      description: 'Sheer layers and soft florals give these pleats a light, crisp silhouette.',
      pieces: [
        {id:'lilac', name:'Lilac Mist', color:'#956aaa', blouse:'violet'},
        {id:'blush', name:'Rose Petal', color:'#cf7784', blouse:'rose'}
      ]
    },
    {
      style: 'Half sarees', kind: 'Half sarees', tags: ['Festive'],
      description: 'A coordinated skirt, blouse and draped dupatta with contrasting borders.',
      pieces: [
        {id:'teal', name:'Lotus Pond', color:'#08746e'},
        {id:'kesari', name:'Kesari Silk', color:'#da671c'}
      ]
    },
    {
      style: 'Tissue silk', tags: ['Zari & brocade', 'Lightweight'],
      description: 'Fine metallic shimmer runs through the fabric and catches the light as you move.',
      pieces: [
        {id:'champa', name:'Champa Gold', color:'#c29447', blouse:'sona'},
        {id:'moon', name:'Moon River', color:'#58799b', blouse:'neela'}
      ]
    },
    {
      style: 'Half-sleeve blouses', kind: 'Blouses', tags: [],
      description: 'A fitted silk blouse with embroidered edging and elbow-length sleeves.',
      pieces: [
        {id:'kumkum', name:'Kumkum Blouse'},
        {id:'panna', name:'Panna Blouse'},
        {id:'rose', name:'Dusty Rose Blouse'}
      ]
    },
    {
      style: 'Full-sleeve blouses', kind: 'Blouses', tags: [],
      description: 'A long-sleeved blouse with gold detailing at the neckline and cuffs.',
      pieces: [
        {id:'sona', name:'Sona Brocade Blouse'},
        {id:'neela', name:'Neela Blouse'},
        {id:'violet', name:'Violet Zari Blouse'}
      ]
    },
    {
      style: 'Jewellery', kind: 'Jewellery', tags: [],
      description: 'Gold-tone occasion jewellery to complement the zari in your saree.',
      pieces: [
        {id:'choker', name:'Temple Choker'},
        {id:'jhumka', name:'Jhumka Earrings'},
        {id:'bangles', name:'Gold Bangle Stack'},
        {id:'temple', name:'Temple Ottiyanam'},
        {id:'jade', name:'Jade Ottiyanam'},
        {id:'pink', name:'Rose Ottiyanam'}
      ]
    }
  ],
  // Each reel uses assets/media/reel-N.mp4 with a matching .webp cover.
  reels: [
    {id:1, title:'A scarlet drape', fabric:'Temple silk', setting:'The courtyard', seconds:8},
    {id:2, title:'Window light', fabric:'Festive silk', setting:'The garden room', seconds:5},
    {id:3, title:'The first vow', fabric:'Bridal silk', setting:'The ceremony', seconds:8},
    {id:4, title:'A string of jasmine', fabric:'Zari brocade', setting:'The bridal chamber', seconds:5},
    {id:5, title:'At the loom', fabric:'Banarasi silk', setting:'The weaving room', seconds:8}
  ],
  moods: [
    ['Wedding edit','ruby','Bridal'], ['Kanchi icons','emerald','Kanchipuram'],
    ['Banarasi heirlooms','ivory','Banarasi'], ['Zari signatures','jamun','Zari & brocade'],
    ['Festive radiance','haldi','Festive'], ['Paithani silks','rani','Paithani']
  ]
};

const products = shop.families.flatMap(({pieces, kind = 'Silk sarees', ...shared}) =>
  pieces.map(piece => ({...shared, kind, ...piece}))
);
