import { Rug, CollectionItem, RoomCategory } from '../types/rug';

export const MOCK_RUGS: Rug[] = [
  {
    id: 'hhr-001',
    name: 'Hand-Knotted Turkish Oushak Wool Rug in Muted Sage & Ivory',
    sku: 'HHR-OU-001',
    collection: 'Turkish Oushak Heritage',
    category: 'Living Room',
    style: 'Traditional',
    weaveType: 'Hand-Knotted',
    material: '100% Handspun Wool on Cotton Warp',
    colors: ['Muted Sage', 'Ivory', 'Soft Tan', 'Olive'],
    sizes: [
      { sizeLabel: "5' x 8'", dimensionsFt: "5' x 8'", dimensionsCm: '152 x 244 cm', price: 48000, originalPrice: 96000, inStock: true },
      { sizeLabel: "6' x 9'", dimensionsFt: "6' x 9'", dimensionsCm: '183 x 274 cm', price: 68000, originalPrice: 136000, inStock: true },
      { sizeLabel: "8' x 10'", dimensionsFt: "8' x 10'", dimensionsCm: '244 x 305 cm', price: 98000, originalPrice: 196000, inStock: true },
      { sizeLabel: "9' x 12'", dimensionsFt: "9' x 12'", dimensionsCm: '274 x 366 cm', price: 138000, originalPrice: 276000, inStock: true },
      { sizeLabel: "10' x 14'", dimensionsFt: "10' x 14'", dimensionsCm: '305 x 427 cm', price: 185000, originalPrice: 370000, inStock: true }
    ],
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An authentic heirloom Turkish Oushak design, hand-knotted with masterfully spun wool. Features delicate palmette florals and oversized stylized vine borders in soothing, sun-washed sage and creamy ivory tones.',
    features: [
      'Authentic Turkish Oushak low-contrast floral motifs',
      '100% natural hand-sheared wool with organic botanical dyes',
      'Soft antique wash for a relaxed, timeless vintage character',
      'Heirloom durable construction suitable for high-traffic living rooms'
    ],
    specifications: {
      knotDensity: '160 knots per square inch',
      pileHeight: '8 - 10 mm plush antique pile',
      origin: 'Bhadohi & Jaipur Artisan Cluster, India',
      technique: 'Traditional Hand-Knotted Ghiordes/Turkish Knot',
      shape: 'Rectangular'
    },
    artisanStory: {
      name: 'Mohammad Rafiq',
      village: 'Bhadohi, Uttar Pradesh',
      experienceYears: 28,
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      quote: 'Oushak patterns have a serene rhythm. Every wool knot brings warmth and soul into a home.',
      story: 'Mohammad Rafiq heads a family atelier of master weavers specializing in antique-wash Turkish Oushak carpets for discerning clients globally.'
    },
    isReadyToShip: true,
    isBestseller: true,
    isNewArrival: false,
    rating: 4.95,
    reviewsCount: 48
  },
  {
    id: 'hhr-002',
    name: 'Pastel Blush Pink & Terracotta Vintage Floral Oushak Rug',
    sku: 'HHR-OU-002',
    collection: 'Pastel & Muted Wash',
    category: 'Living Room',
    style: 'Transitional',
    weaveType: 'Hand-Knotted',
    material: 'Pure Highland Wool with Antique Herbal Wash',
    colors: ['Blush Pink', 'Terracotta', 'Muted Gold', 'Warm Cream'],
    sizes: [
      { sizeLabel: "5' x 8'", dimensionsFt: "5' x 8'", dimensionsCm: '152 x 244 cm', price: 52000, originalPrice: 104000, inStock: true },
      { sizeLabel: "6' x 9'", dimensionsFt: "6' x 9'", dimensionsCm: '183 x 274 cm', price: 74000, originalPrice: 148000, inStock: true },
      { sizeLabel: "8' x 10'", dimensionsFt: "8' x 10'", dimensionsCm: '244 x 305 cm', price: 108000, originalPrice: 216000, inStock: true },
      { sizeLabel: "9' x 12'", dimensionsFt: "9' x 12'", dimensionsCm: '274 x 366 cm', price: 148000, originalPrice: 296000, inStock: true },
      { sizeLabel: "10' x 14'", dimensionsFt: "10' x 14'", dimensionsCm: '305 x 427 cm', price: 198000, originalPrice: 396000, inStock: false }
    ],
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A signature best-seller on Etsy. Hand-knotted with pure highland wool and finished with an herbal stone-wash process to achieve gentle muted blush pink and earthy terracotta hues.',
    features: [
      'Etsy Top Seller with over 50+ 5-star customer reviews',
      'Vegetable herbal wash gives an authentic vintage distressed look',
      'Thick, velvety hand feel that softens beautifully with age',
      'Custom sizing and custom colorways available upon request'
    ],
    specifications: {
      knotDensity: '175 knots per square inch',
      pileHeight: '9 mm medium plush pile',
      origin: 'Jaipur Loom Center, Rajasthan',
      technique: 'Double-Weft Hand Knotting',
      shape: 'Rectangular'
    },
    artisanStory: {
      name: 'Sunita Devi',
      village: 'Dausa, Rajasthan',
      experienceYears: 19,
      photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      quote: 'The soft pastel colors remind me of morning light touching the palace courtyards.',
      story: 'Sunita manages color-blending and knotting precision, ensuring each rug has subtle striations (abrash) that define authentic handmade carpets.'
    },
    isReadyToShip: true,
    isBestseller: true,
    isNewArrival: true,
    rating: 5.0,
    reviewsCount: 62
  },
  {
    id: 'hhr-003',
    name: 'Anatolian Vintage Medallion Wool Area Rug in Slate & Cream',
    sku: 'HHR-AN-003',
    collection: 'Turkish Oushak Heritage',
    category: 'Dining Room',
    style: 'Traditional',
    weaveType: 'Hand-Knotted',
    material: '100% Handspun Wool with Low Sheen Finish',
    colors: ['Slate Grey', 'Soft Blue', 'Warm Cream', 'Tan'],
    sizes: [
      { sizeLabel: "5' x 8'", dimensionsFt: "5' x 8'", dimensionsCm: '152 x 244 cm', price: 46000, originalPrice: 92000, inStock: true },
      { sizeLabel: "8' x 10'", dimensionsFt: "8' x 10'", dimensionsCm: '244 x 305 cm', price: 94000, originalPrice: 188000, inStock: true },
      { sizeLabel: "9' x 12'", dimensionsFt: "9' x 12'", dimensionsCm: '274 x 366 cm', price: 132000, originalPrice: 264000, inStock: true }
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef7?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Subtle grandeur. Central Anatolian floral medallion framed by palmette borders in muted grey-blue and warm sandstone. Naturally stain-resistant and durable under heavy dining furniture.',
    features: [
      'Naturally lanolin-rich wool repels spills and daily wear',
      'Timeless medallion design balances modern and antique interiors',
      'Low pile profile prevents chair obstruction in dining spaces',
      'Hand-finished fringe detailing on both ends'
    ],
    specifications: {
      knotDensity: '180 knots per square inch',
      pileHeight: '7 - 8 mm compact pile',
      origin: 'Bhadohi, Uttar Pradesh',
      technique: 'Traditional Hand-Knotted Pit Loom',
      shape: 'Rectangular'
    },
    isReadyToShip: true,
    isBestseller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewsCount: 39
  },
  {
    id: 'hhr-004',
    name: 'Modern Muted Geometric Tribal Wool Rug',
    sku: 'HHR-MG-004',
    collection: 'Geometric & Modern',
    category: 'Bedroom',
    style: 'Modern',
    weaveType: 'Hand-Tufted',
    material: '100% Pure Organic New Zealand Wool',
    colors: ['Oatmeal', 'Soft Charcoal', 'Warm Tan', 'Dove Grey'],
    sizes: [
      { sizeLabel: "5' x 8'", dimensionsFt: "5' x 8'", dimensionsCm: '152 x 244 cm', price: 32000, originalPrice: 64000, inStock: true },
      { sizeLabel: "8' x 10'", dimensionsFt: "8' x 10'", dimensionsCm: '244 x 305 cm', price: 68000, originalPrice: 136000, inStock: true },
      { sizeLabel: "9' x 12'", dimensionsFt: "9' x 12'", dimensionsCm: '274 x 366 cm', price: 98000, inStock: true }
    ],
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Clean architectural lines meet nomadic Moroccan lattice patterns. Hand-tufted with premium un-dyed wool for plush underfoot comfort in bedrooms and restful living spaces.',
    features: [
      'Plush, deep pile for luxurious underfoot coziness',
      'Subtle high-low carving adds tactile dimension',
      'Neutral Scandinavian aesthetic matches any color palette',
      'Durable organic cotton canvas backing'
    ],
    specifications: {
      knotDensity: 'High Density 4800 GSM Hand-Tufted',
      pileHeight: '12 - 14 mm deep plush pile',
      origin: 'Panipat, Haryana',
      technique: 'Precision Hand-Tufting with Carved Contours',
      shape: 'Rectangular'
    },
    isReadyToShip: true,
    isBestseller: false,
    isNewArrival: true,
    rating: 4.85,
    reviewsCount: 27
  },
  {
    id: 'hhr-005',
    name: 'Turkish Oushak Hand-Knotted Wool Runner in Terracotta & Blue',
    sku: 'HHR-RN-005',
    collection: 'Runners & Hallways',
    category: 'Hallway & Runners',
    style: 'Traditional',
    weaveType: 'Hand-Knotted',
    material: '100% Hand-Spun Wool on Cotton Warp',
    colors: ['Terracotta', 'Indigo Blue', 'Sandstone', 'Olive'],
    sizes: [
      { sizeLabel: "2.5' x 8' Runner", dimensionsFt: "2.5' x 8'", dimensionsCm: '76 x 244 cm', price: 24000, originalPrice: 48000, inStock: true },
      { sizeLabel: "2.5' x 10' Runner", dimensionsFt: "2.5' x 10'", dimensionsCm: '76 x 305 cm', price: 29000, originalPrice: 58000, inStock: true },
      { sizeLabel: "2.5' x 12' Runner", dimensionsFt: "2.5' x 12'", dimensionsCm: '76 x 366 cm', price: 34000, originalPrice: 68000, inStock: true },
      { sizeLabel: "3' x 14' Custom Runner", dimensionsFt: "3' x 14'", dimensionsCm: '91 x 427 cm', price: 44000, originalPrice: 88000, inStock: true }
    ],
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Designed specifically for entryways, kitchen galleries, and grand hallways. Continuous floral arabesque motifs hand-knotted with resilient mountain wool.',
    features: [
      'Etsy customer favorite for kitchen and entryway runners',
      'Heavyweight lay-flat construction that does not curl at edges',
      'Custom lengths up to 25 ft available upon order',
      'Natural botanical dyes that age with distinguished patina'
    ],
    specifications: {
      knotDensity: '170 knots per square inch',
      pileHeight: '8 mm low profile dense pile',
      origin: 'Jaipur Workshop, Rajasthan',
      technique: 'Hand-Knotted Runner Loom',
      shape: 'Runner'
    },
    isReadyToShip: true,
    isBestseller: true,
    isNewArrival: true,
    rating: 4.95,
    reviewsCount: 54
  },
  {
    id: 'hhr-006',
    name: 'Muted Gold & Celadon Green Antique Oushak Carpet',
    sku: 'HHR-OU-006',
    collection: 'Turkish Oushak Heritage',
    category: 'Luxury Silk',
    style: 'Transitional',
    weaveType: 'Hand-Knotted',
    material: 'Highland Wool with Lustrous Bamboo Silk Accents',
    colors: ['Muted Gold', 'Celadon Green', 'Champagne', 'Soft Rust'],
    sizes: [
      { sizeLabel: "6' x 9'", dimensionsFt: "6' x 9'", dimensionsCm: '183 x 274 cm', price: 78000, originalPrice: 156000, inStock: true },
      { sizeLabel: "8' x 10'", dimensionsFt: "8' x 10'", dimensionsCm: '244 x 305 cm', price: 118000, originalPrice: 236000, inStock: true },
      { sizeLabel: "9' x 12'", dimensionsFt: "9' x 12'", dimensionsCm: '274 x 366 cm', price: 168000, inStock: true },
      { sizeLabel: "10' x 14'", dimensionsFt: "10' x 14'", dimensionsCm: '305 x 427 cm', price: 220000, inStock: false }
    ],
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An ethereal combination of natural antique wool and silk highlights that shimmer softly in changing room light. Hand-knotted with oversized Turkish floral geometry.',
    features: [
      'Lustrous silk accents catch and reflect natural ambient sunlight',
      'Subtle abrash shading gives museum-quality depth',
      'Certificate of Authenticity and care kit included',
      'Complimentary home trial across India & express worldwide shipping'
    ],
    specifications: {
      knotDensity: '210 knots per square inch',
      pileHeight: '8 mm hand-sheared pile',
      origin: 'Bhadohi, India',
      technique: 'Silk & Wool Interlock Hand Knotting',
      shape: 'Rectangular'
    },
    isReadyToShip: true,
    isBestseller: true,
    isNewArrival: true,
    rating: 5.0,
    reviewsCount: 33
  },
  {
    id: 'hhr-007',
    name: 'Royal Indigo & Burnt Rust Jaipur Medallion Wool Rug',
    sku: 'HHR-RJ-007',
    collection: 'Turkish Oushak Heritage',
    category: 'Living Room',
    style: 'Traditional',
    weaveType: 'Hand-Knotted',
    material: '100% Pure Highland New Zealand Wool',
    colors: ['Indigo Blue', 'Burnt Rust', 'Warm Ivory', 'Ochre'],
    sizes: [
      { sizeLabel: "5' x 8'", dimensionsFt: "5' x 8'", dimensionsCm: '152 x 244 cm', price: 54000, originalPrice: 108000, inStock: true },
      { sizeLabel: "8' x 10'", dimensionsFt: "8' x 10'", dimensionsCm: '244 x 305 cm', price: 112000, originalPrice: 224000, inStock: true },
      { sizeLabel: "9' x 12'", dimensionsFt: "9' x 12'", dimensionsCm: '274 x 366 cm', price: 156000, originalPrice: 312000, inStock: true }
    ],
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Deep botanical indigo paired with sun-baked terracotta borders. Crafted on vertical looms using organic pomegranate and indigo plant extracts for rich, enduring warmth.',
    features: [
      'Deep natural indigo dye bathed 7 times for rich saturation',
      'Heavy-gauge plush wool absorbs room echo beautifully',
      'Hand-finished braided fringes and reinforced selvedge edges',
      'Ships globally within 5 business days'
    ],
    specifications: {
      knotDensity: '185 knots per square inch',
      pileHeight: '9 mm plush hand-sheared wool',
      origin: 'Jaipur Loom Cluster, Rajasthan',
      technique: 'Double-Knot Turkish Weave',
      shape: 'Rectangular'
    },
    isReadyToShip: true,
    isBestseller: false,
    isNewArrival: true,
    rating: 4.92,
    reviewsCount: 24
  },
  {
    id: 'hhr-008',
    name: 'Indus Handwoven Reversible Jute & Cotton Dhurrie',
    sku: 'HHR-FL-008',
    collection: 'Indus Flatweaves',
    category: 'Entryway',
    style: 'Bohemian',
    weaveType: 'Flatweave',
    material: '70% Golden Bengal Jute & 30% Organic Cotton',
    colors: ['Natural Sand', 'Charcoal', 'Terracotta'],
    sizes: [
      { sizeLabel: "4' x 6'", dimensionsFt: "4' x 6'", dimensionsCm: '122 x 183 cm', price: 16500, originalPrice: 33000, inStock: true },
      { sizeLabel: "5' x 8'", dimensionsFt: "5' x 8'", dimensionsCm: '152 x 244 cm', price: 24500, originalPrice: 49000, inStock: true },
      { sizeLabel: "8' x 10'", dimensionsFt: "8' x 10'", dimensionsCm: '244 x 305 cm', price: 48000, originalPrice: 96000, inStock: true }
    ],
    images: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Crisp minimalist geometric stripes woven on traditional Panja flat looms. Reversible construction gives double lifespan—ideal for foyers, sunrooms, and casual organic living.',
    features: [
      '100% reversible double-sided flatweave design',
      'Eco-conscious golden jute harvested sustainably',
      'Low 4 mm profile clears entry doors effortlessly',
      'Lightweight, breathable, and pet-friendly'
    ],
    specifications: {
      knotDensity: 'Tightly Interlocked Panja Weave',
      pileHeight: '4 mm flat profile',
      origin: 'Panipat Craft Collective',
      technique: 'Traditional Handloom Dhurrie',
      shape: 'Rectangular'
    },
    isReadyToShip: true,
    isBestseller: false,
    isNewArrival: false,
    rating: 4.8,
    reviewsCount: 31
  }
];

export const MOCK_COLLECTIONS: CollectionItem[] = [
  {
    id: 'turkish-oushak',
    name: 'Turkish Oushak Heritage',
    tagline: 'Hand-Knotted Muted Florals',
    description: 'Traditional Anatolian palmette and medallion designs hand-knotted in soft pastel and earth palettes.',
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
    itemCount: 42,
    link: '#catalog?collection=Turkish Oushak Heritage'
  },
  {
    id: 'pastel-wash',
    name: 'Pastel & Muted Wash',
    tagline: 'Blush Pink, Sage & Terracotta',
    description: 'Etsy top-selling vintage stone-washed wool carpets that bring serenity to modern interiors.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    itemCount: 28,
    link: '#catalog?collection=Pastel & Muted Wash'
  },
  {
    id: 'hallway-runners',
    name: 'Oushak Runners & Long Carpets',
    tagline: 'Entryways & Kitchen Galleries',
    description: 'Continuous Turkish floral borders engineered to lie flat with heavy-weight wool durability.',
    image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=800&q=80',
    itemCount: 24,
    link: '#catalog?weaveType=Runner'
  },
  {
    id: 'modern-geometric',
    name: 'Geometric & Tribal Wool',
    tagline: 'Nomadic Patterns & Minimalist Tones',
    description: 'High-low carved textures and neutral un-dyed wool for cozy architectural spaces.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    itemCount: 19,
    link: '#catalog?style=Modern'
  }
];

export const MOCK_ROOM_CATEGORIES: RoomCategory[] = [
  { name: 'Living Room', count: '65+ Rugs', image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80', key: 'Living Room' },
  { name: 'Bedroom', count: '45+ Rugs', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80', key: 'Bedroom' },
  { name: 'Dining Room', count: '35+ Rugs', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80', key: 'Dining Room' },
  { name: 'Hallways & Runners', count: '30+ Rugs', image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=600&q=80', key: 'Hallway & Runners' },
  { name: 'Luxury Silk & Wool', count: '20+ Rugs', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80', key: 'Luxury Silk' }
];
