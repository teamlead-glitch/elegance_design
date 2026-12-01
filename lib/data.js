export const BRANDS = [
  { slug: 'elegance', image: '/images/brands/elegance.webp', imageAlt: 'Steel masala tin with turmeric, coriander and whole spices', name: 'Elegance', subtitle: 'Everyday curry powders & masalas', initial: 'E' },
  { slug: 'elegance-gold', image: '/images/brands/elegance-gold.webp', imageAlt: 'Cinnamon sticks, star anise and ground spices on wood', name: 'Elegance Gold', subtitle: 'Premium whole-spice blends', initial: 'G' },
  { slug: 'elegance-orchard', image: '/images/brands/elegance-orchard.webp', imageAlt: 'Jar of strawberry jam in a basket of fresh strawberries', name: 'Elegance Orchard', subtitle: 'Fruit squashes & jams', initial: 'O' },
];

export const CATEGORIES = [
  { slug: 'curry-powder', image: '/images/categories/curry-powder.webp', imageAlt: 'Trays of ground spices and masala powders', name: 'Curry Powder', icon: 'flame', tint: 'linear-gradient(180deg,#fdf2ed 0%,#f6ddd2 100%)', blurb: 'Chilli, sambar, rasam and masala blends.' },
  { slug: 'squash', image: '/images/categories/squash.webp', imageAlt: 'Glasses of chilled mango and lime squash', name: 'Squash', icon: 'cup', tint: 'linear-gradient(180deg,#fff6e2 0%,#fde4b4 100%)', blurb: 'Concentrated fruit squashes in 750 ml bottles.' },
  { slug: 'fruit-jams', image: '/images/categories/fruit-jams.webp', imageAlt: 'Rows of glass jars filled with fruit preserves', name: 'Fruit Jams', icon: 'cherry', tint: 'linear-gradient(180deg,#fcedf2 0%,#f3d2de 100%)', blurb: 'Mixed fruit, strawberry and pineapple jams.' },
];

export const TAGS = ['Bestseller', 'Spicy', 'Family pack', 'Festive'];

export const PRODUCTS = [
  { sku: 'CP-0142', slug: 'kashmiri-chilli-powder-200g', image: '/images/products/kashmiri-chilli-powder-200g.webp', gallery: ['spice-spoon-red', 'chilli-flakes'], name: 'Kashmiri Chilli Powder 200g', brand: 'elegance', category: 'curry-powder', price: 1240, stock: 58, pack: '24 × 200 g pouches', offer: { buy: 10, get: 2 }, tags: ['Bestseller', 'Spicy'], isNew: false },
  { sku: 'CP-0118', slug: 'sambar-powder-500g', image: '/images/products/sambar-powder-500g.webp', gallery: ['spice-spoons-light', 'spice-spoons-dark'], name: 'Sambar Powder 500g', brand: 'elegance', category: 'curry-powder', price: 1580, stock: 64, pack: '12 × 500 g pouches', offer: null, tags: ['Bestseller', 'Family pack'], isNew: false },
  { sku: 'CP-0207', slug: 'garam-masala-100g', image: '/images/products/garam-masala-100g.webp', gallery: ['spice-spoons-dark', 'spice-spoon-red'], name: 'Garam Masala 100g', brand: 'elegance-gold', category: 'curry-powder', price: 960, stock: 40, pack: '36 × 100 g cartons', offer: { buy: 12, get: 1 }, tags: ['Festive'], isNew: false },
  { sku: 'CP-0151', slug: 'rasam-powder-200g', image: '/images/products/rasam-powder-200g.webp', gallery: ['spice-spoons-light', 'spice-spoon-red'], name: 'Rasam Powder 200g', brand: 'elegance', category: 'curry-powder', price: 880, stock: 33, pack: '24 × 200 g pouches', offer: { buy: 15, get: 2 }, tags: ['Family pack'], isNew: false },
  { sku: 'CP-0220', slug: 'chicken-masala-200g', image: '/images/products/chicken-masala-200g.webp', gallery: ['chilli-flakes', 'spice-spoons-dark'], name: 'Chicken Masala 200g', brand: 'elegance-gold', category: 'curry-powder', price: 1120, stock: 8, pack: '24 × 200 g pouches', offer: null, tags: ['Spicy'], isNew: true },
  { sku: 'SQ-0031', slug: 'mango-squash-750ml', image: '/images/products/mango-squash-750ml.webp', gallery: ['mango-lime-juice', 'juice-glass'], name: 'Mango Squash 750ml', brand: 'elegance-orchard', category: 'squash', price: 1120, stock: 0, pack: '12 × 750 ml bottles', offer: { buy: 10, get: 1 }, tags: ['Bestseller'], isNew: false },
  { sku: 'SQ-0044', slug: 'lime-squash-750ml', image: '/images/products/lime-squash-750ml.webp', gallery: ['lemon-mint', 'mango-lime-juice'], name: 'Lime Squash 750ml', brand: 'elegance-orchard', category: 'squash', price: 980, stock: 45, pack: '12 × 750 ml bottles', offer: { buy: 10, get: 1 }, tags: ['Family pack'], isNew: true },
  { sku: 'SQ-0052', slug: 'pineapple-squash-750ml', image: '/images/products/pineapple-squash-750ml.webp', gallery: ['pineapple-pour', 'juice-glass'], name: 'Pineapple Squash 750ml', brand: 'elegance-orchard', category: 'squash', price: 1040, stock: 26, pack: '12 × 750 ml bottles', offer: null, tags: ['Festive'], isNew: true },
  { sku: 'FJ-0207', slug: 'mixed-fruit-jam-500g', image: '/images/products/mixed-fruit-jam-500g.webp', gallery: ['jam-jars-table', 'jam-toast'], name: 'Mixed Fruit Jam 500g', brand: 'elegance-orchard', category: 'fruit-jams', price: 1350, stock: 120, pack: '12 × 500 g jars', offer: null, tags: ['Bestseller', 'Family pack'], isNew: false },
  { sku: 'FJ-0215', slug: 'strawberry-jam-500g', image: '/images/products/strawberry-jam-500g.webp', gallery: ['jam-jar-kilner', 'jam-toast'], name: 'Strawberry Jam 500g', brand: 'elegance-orchard', category: 'fruit-jams', price: 1420, stock: 70, pack: '12 × 500 g jars', offer: { buy: 12, get: 1 }, tags: ['Festive'], isNew: true },
];

export const SHOP = {
  name: 'Phitany',
  initials: 'SR', // avatar initials of the contact person
  contact: 'Sherin Reynold',
  mobile: '+91 830108270',
  email: 'teamlead@phitany.com',
  address: 'Kochi',
  town: 'Thrissur',
  pin: '680001',
};

export const COMPANY = { phone: '+91 487 200 0000', email: 'orders@elegancefoods.in', address: 'Elegance Foods, Industrial Estate, Kerala – 680000' };

// Sample photography for UI review — swap the files in /public/images for real pack shots.
// Gallery = main photo + two close-ups + carton shot (see /public/images/products/gallery).
const GALLERY_ALT = {
  'spice-spoon-red': 'Spoonful of red chilli powder', 'spice-spoons-dark': 'Spoons of ground spices', 'spice-spoons-light': 'Measuring spoons of spice powders',
  'chilli-flakes': 'Crushed chilli and whole red chillies', 'mango-lime-juice': 'Glass of chilled mango drink', 'juice-glass': 'Tall glass of fruit squash',
  'pineapple-pour': 'Pineapple drink being poured', 'lemon-mint': 'Lime and mint cooler', 'jam-jar-kilner': 'Glass jar of berry jam',
  'jam-toast': 'Toast spread with strawberry jam', 'jam-jars-table': 'Jars of fruit preserves', 'carton-stock': 'Cartons of stock on warehouse racks',
};
export const productGallery = (p) => [
  { src: p.image, alt: p.name },
  ...p.gallery.map((g) => ({ src: '/images/products/gallery/' + g + '.webp', alt: GALLERY_ALT[g] })),
  { src: '/images/products/gallery/carton-stock.webp', alt: GALLERY_ALT['carton-stock'] },
];

export const formatINR = (n) => n.toLocaleString('en-IN');
export const brandOf = (p) => BRANDS.find((b) => b.slug === p.brand);
export const categoryOf = (p) => CATEGORIES.find((c) => c.slug === p.category);
export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);
export const getProductBySku = (sku) => PRODUCTS.find((p) => p.sku === sku);
export const freeBoxes = (p, qty) => (p.offer ? Math.floor(qty / p.offer.buy) * p.offer.get : 0);
export const offerLabel = (p) => (p.offer ? 'Buy ' + p.offer.buy + ' get ' + p.offer.get + ' free' : '');
export const stockState = (p) => (p.stock === 0 ? 'out' : p.stock <= 10 ? 'low' : 'in');

// ── Product descriptions ────────────────────────────────────────────────
// Rich text (HTML) as saved by the admin editor. Sample copy until the CMS/API
// supplies `description` — sanitize it server-side before it reaches the page.
const DESCRIPTIONS = {
  'kashmiri-chilli-powder-200g': `<p>Made from sun-dried Kashmiri chillies, ground fine for a deep red colour with gentle, rounded heat. A steady seller for curries, tandoori marinades and chutneys.</p><h3>Why shops stock it</h3><ul><li>Bright natural colour — no added colourants</li><li>Mild heat that suits most households</li><li>Resealable 200 g pouch keeps the aroma in</li></ul><h3>Storage</h3><p>Keep in a cool, dry place away from sunlight. Best before 12 months from packing.</p>`,
  'sambar-powder-500g': `<p>A traditional Kerala-style blend of roasted coriander, red chilli, fenugreek, cumin and curry leaves — balanced for everyday sambar.</p><h3>Why shops stock it</h3><ul><li>Large 500 g family pack — fast mover in households and canteens</li><li>Roasted in small batches for consistent taste</li><li>No preservatives</li></ul><h3>How to use</h3><p>Add 2 tablespoons for every 4 servings of dal and vegetables; simmer for 5 minutes.</p>`,
  'garam-masala-100g': `<p>A premium whole-spice blend of cinnamon, cardamom, cloves, star anise and black pepper, slow-roasted and ground in small batches for a rich, warm aroma.</p><h3>Why shops stock it</h3><ul><li>Elegance Gold premium range — higher margin</li><li>Popular during festive and wedding seasons</li><li>Compact 100 g carton fits standard shelf strips</li></ul><h3>Storage</h3><p>Close the carton tightly after use. Best before 12 months from packing.</p>`,
  'rasam-powder-200g': `<p>Peppery, tangy rasam blend with black pepper, cumin, coriander and red chilli — ready to stir into tamarind or tomato water.</p><ul><li>Quick to cook — ready in 10 minutes</li><li>No added colour or preservatives</li><li>200 g pouch, 24 per box</li></ul>`,
  'chicken-masala-200g': `<p>A bold, spicy masala for chicken curry, fry and roast, blended with chilli, coriander, fennel and whole spices.</p><h3>Why shops stock it</h3><ul><li>New in the Elegance Gold range</li><li>Strong repeat purchase in non-veg households</li><li>Works for mutton and egg curries too</li></ul>`,
  'mango-squash-750ml': `<p>Made with Alphonso and Totapuri mango pulp. Dilute 1 part squash with 4 parts chilled water for a refreshing drink.</p><ul><li>Makes up to 18 glasses per bottle</li><li>Top seller in summer months</li><li>Shelf-stable PET bottle, 12 per box</li></ul><h3>Storage</h3><p>Refrigerate after opening and use within 30 days.</p>`,
  'lime-squash-750ml': `<p>Zesty lime squash made from real lime juice — a classic cooler for homes, juice counters and events.</p><ul><li>Makes up to 18 glasses per bottle</li><li>Also great as a base for lime soda and mocktails</li><li>12 bottles per box</li></ul><h3>Storage</h3><p>Refrigerate after opening and use within 30 days.</p>`,
  'pineapple-squash-750ml': `<p>Sweet and tangy pineapple squash made with real fruit pulp. Popular for parties and festive season gifting hampers.</p><ul><li>Makes up to 18 glasses per bottle</li><li>No artificial sweeteners</li><li>12 bottles per box</li></ul>`,
  'mixed-fruit-jam-500g': `<p>A family favourite made with mango, pineapple, papaya, apple and grape. Smooth, spreadable and full of fruit.</p><h3>Why shops stock it</h3><ul><li>Best-selling jam across all Elegance ranges</li><li>500 g glass jar with tamper-proof lid</li><li>Popular for school tiffin and breakfast</li></ul><h3>Storage</h3><p>Refrigerate after opening. Best before 18 months from packing.</p>`,
  'strawberry-jam-500g': `<p>Made with whole strawberries for a bright colour and real fruit bits in every spoon.</p><ul><li>500 g glass jar, 12 per box</li><li>Festive favourite for cakes and desserts</li><li>No artificial colour</li></ul><h3>Storage</h3><p>Refrigerate after opening. Best before 18 months from packing.</p>`,
};
PRODUCTS.forEach((p) => { if (!p.description) p.description = DESCRIPTIONS[p.slug] || ''; });
