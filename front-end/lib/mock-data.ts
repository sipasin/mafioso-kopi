export interface CoffeeProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  originGroup: 'Sumatra' | 'West Java' | 'East Java' | 'Bali' | 'Other Origins';
  region: string;
  farm: string;
  producer: string;
  altitude: string;
  variety: string;
  process: 'Washed' | 'Natural' | 'Honey' | 'Anaerobic' | 'Wet Hulled';
  roastLevel?: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark';
  grade: string;
  moisture: string;
  density: string;
  screenSize: string;
  cupScore: number;
  tastingNotes: string[];
  price: number; // IDR per kg
  originalPrice?: number;
  stock: number; // kg
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival?: boolean;
  harvestDate: string;
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  flavorProfile: {
    acidity: number; // 1-10
    body: number; // 1-10
    sweetness: number; // 1-10
    aroma: number; // 1-10
    aftertaste: number; // 1-10
  };
}

export const COFFEE_PRODUCTS: CoffeeProduct[] = [
  {
    id: 'prod-01',
    slug: 'gayo-highland',
    name: 'Gayo Highland Washed',
    tagline: 'Refined Indonesian classic with sparkling citric acidity and deep dark chocolate notes.',
    originGroup: 'Sumatra',
    region: 'Aceh Tengah, Sumatra',
    farm: 'Pantang Musara Estate',
    producer: 'Koperasi Baithul Qiradh',
    altitude: '1,500 – 1,700 MASL',
    variety: 'Timtim, Bourbon, Ateng Super',
    process: 'Washed',
    roastLevel: 'Medium',
    grade: 'Grade 1 Specialty Triple Picked',
    moisture: '11.2%',
    density: '725 g/L',
    screenSize: '17/18',
    cupScore: 86.5,
    tastingNotes: ['Dark Chocolate', 'Mandarin Orange', 'Caramel', 'Black Tea'],
    price: 125000,
    originalPrice: 140000,
    stock: 850,
    stockStatus: 'In Stock',
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    harvestDate: 'May 2026',
    image: '/images/products/gayo.png',
    rating: 4.9,
    reviewCount: 120,
    description: 'Gayo Highland Washed comes from high-elevation family farms surrounding Lake Laut Tawar in Central Aceh. Expertly depulped and cold-fermented for 36 hours before being dried on raised parabolic beds. Remarkable balance with bright mandarin citrus and silky cocoa finish.',
    flavorProfile: {
      acidity: 8,
      body: 8,
      sweetness: 9,
      aroma: 9,
      aftertaste: 8,
    },
  },
  {
    id: 'prod-02',
    slug: 'mandheling-reserve',
    name: 'Mandheling Reserve',
    tagline: 'Iconic heavy body, earthy cedar nuances, and lush tobacco syrup sweetness.',
    originGroup: 'Sumatra',
    region: 'Lintong Nihuta, North Sumatra',
    farm: 'Dolok Sanggul Highland',
    producer: 'Pak Raja Nainggolan Lot',
    altitude: '1,400 – 1,600 MASL',
    variety: 'Sigarar Utang, Lasuna',
    process: 'Wet Hulled',
    roastLevel: 'Medium-Dark',
    grade: 'Grade 1 Double Picked',
    moisture: '11.8%',
    density: '710 g/L',
    screenSize: '16/18',
    cupScore: 85.0,
    tastingNotes: ['Earthy Spice', 'Dark Molasses', 'Cedar Wood', 'Cacao Nibs'],
    price: 135000,
    stock: 420,
    stockStatus: 'In Stock',
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    harvestDate: 'April 2026',
    image: '/images/products/mandheling.png',
    rating: 4.8,
    reviewCount: 94,
    description: 'Traditional Giling Basah (wet hulling) executed with surgical precision. Grown in mineral-dense volcanic soil on the shores of Lake Toba, this lot yields a syrupy mouthfeel and bold, warming spice profile.',
    flavorProfile: {
      acidity: 4,
      body: 10,
      sweetness: 7,
      aroma: 8,
      aftertaste: 9,
    },
  },
  {
    id: 'prod-03',
    slug: 'toraja-sapan',
    name: 'Toraja Sapan S795',
    tagline: 'High-altitude Sulawesi jewel boasting wild berries, aromatic herbal finish, and herbal spices.',
    originGroup: 'Other Origins',
    region: 'Toraja Utara, Sulawesi',
    farm: 'Sapan & Buntu Pepasan',
    producer: 'Sapan Farmer Cooperative',
    altitude: '1,700 – 2,000 MASL',
    variety: 'S795, Typica',
    process: 'Wet Hulled',
    roastLevel: 'Medium',
    grade: 'Grade 1 Micro-Lot',
    moisture: '10.9%',
    density: '740 g/L',
    screenSize: '18',
    cupScore: 87.25,
    tastingNotes: ['Wild Berry', 'Cardamom', 'Dark Honey', 'Grapefruit'],
    price: 140000,
    stock: 120,
    stockStatus: 'Low Stock',
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    harvestDate: 'June 2026',
    image: '/images/products/toraja.png',
    rating: 4.95,
    reviewCount: 78,
    description: 'Sapan is legendary among specialty coffee buyers worldwide. Grown at extreme elevations above 1,700 meters, these dense S795 cherries produce complex aromatic floral layers and intense berry notes.',
    flavorProfile: {
      acidity: 7,
      body: 8,
      sweetness: 9,
      aroma: 9,
      aftertaste: 9,
    },
  },
  {
    id: 'prod-04',
    slug: 'papua-wamena',
    name: 'Papua Wamena Wild Organic',
    tagline: 'Untamed Baliem Valley heirloom lot with sugarcane nectar and tropical fruit vibrancy.',
    originGroup: 'Other Origins',
    region: 'Jayawijaya, Baliem Valley, Papua',
    farm: 'Kurima Tribal Micro-farms',
    producer: 'Indigenous Dani Farmers',
    altitude: '1,600 – 2,100 MASL',
    variety: 'Ancient Typica Heirloom',
    process: 'Washed',
    roastLevel: 'Light',
    grade: 'Grade 1 Organic Specialty',
    moisture: '11.0%',
    density: '750 g/L',
    screenSize: '17/18',
    cupScore: 88.0,
    tastingNotes: ['Sugarcane', 'Ripe Papaya', 'Jasmine Flower', 'Honey Crisp'],
    price: 155000,
    stock: 95,
    stockStatus: 'Low Stock',
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    harvestDate: 'July 2026',
    image: '/images/products/papua.png',
    rating: 5.0,
    reviewCount: 42,
    description: '100% shade-grown without chemical fertilizers by Dani community farmers in the remote valleys of Papua. Ancient Typica lineages brought decades ago have adapted to create one of the cleanest, most exotic cup profiles in the archipelago.',
    flavorProfile: {
      acidity: 9,
      body: 7,
      sweetness: 10,
      aroma: 10,
      aftertaste: 9,
    },
  },
  {
    id: 'prod-05',
    slug: 'java-preanger-natural',
    name: 'Java Preanger Anaerobic Natural',
    tagline: 'Modern fermentation mastery with winey stonefruit and dark cocoa liquor complexity.',
    originGroup: 'West Java',
    region: 'Mount Puntang, West Java',
    farm: 'Puntang Heritage Lot',
    producer: 'Kang Wildan & Cooperative',
    altitude: '1,450 – 1,650 MASL',
    variety: 'Typica, Sigarar Utang',
    process: 'Anaerobic',
    roastLevel: 'Light',
    grade: 'Micro-Lot Competition Grade',
    moisture: '10.8%',
    density: '730 g/L',
    screenSize: '16/18',
    cupScore: 88.5,
    tastingNotes: ['Red Wine', 'Black Cherry', 'Dark Rum', 'Vanilla Bean'],
    price: 165000,
    stock: 210,
    stockStatus: 'In Stock',
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    harvestDate: 'June 2026',
    image: '/images/products/java.png',
    rating: 4.9,
    reviewCount: 65,
    description: 'Cherries are sealed in stainless steel tanks under low oxygen for 72 hours with controlled temperature before slow-drying under shaded African beds. Yields an intoxicating aroma reminiscent of aged port and ripe plums.',
    flavorProfile: {
      acidity: 8,
      body: 8,
      sweetness: 10,
      aroma: 10,
      aftertaste: 9,
    },
  },
  {
    id: 'prod-06',
    slug: 'bali-kintamani-honey',
    name: 'Bali Kintamani Citrus Honey',
    tagline: 'Shade-grown amidst orange groves, yielding bright tangerine brightness and sweet clover honey.',
    originGroup: 'Bali',
    region: 'Kintamani Highland, Bali',
    farm: 'Batur Caldera Slopes',
    producer: 'Subak Abian Cooperative',
    altitude: '1,300 – 1,500 MASL',
    variety: 'Kartika, Bourbon',
    process: 'Honey',
    roastLevel: 'Medium',
    grade: 'Grade 1 Specialty',
    moisture: '11.1%',
    density: '715 g/L',
    screenSize: '17',
    cupScore: 86.0,
    tastingNotes: ['Tangerine Citrus', 'Wild Honey', 'Almond Blossom', 'Milk Chocolate'],
    price: 130000,
    stock: 350,
    stockStatus: 'In Stock',
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    harvestDate: 'May 2026',
    image: '/images/products/bali.png',
    rating: 4.85,
    reviewCount: 88,
    description: 'Intercropped with citrus trees on the volcanic slopes of Mount Batur. The mucilage is partially retained during sun-drying, imparting a luscious honeyed mouthfeel with lingering floral citrus notes.',
    flavorProfile: {
      acidity: 8,
      body: 7,
      sweetness: 9,
      aroma: 8,
      aftertaste: 8,
    },
  },
  {
    id: 'prod-07',
    slug: 'ijen-lestari-natural',
    name: 'Ijen Lestari Natural Carbonic',
    tagline: 'Volcanic East Java natural with explosive tropical fruits, strawberry jam, and floral jasmine.',
    originGroup: 'East Java',
    region: 'Ijen Plateau, Banyuwangi, East Java',
    farm: 'Kebun Ijen Lestari',
    producer: 'Ijen Specialty Coffee Growers',
    altitude: '1,350 – 1,600 MASL',
    variety: 'USDA 762, S795',
    process: 'Natural',
    roastLevel: 'Light',
    grade: 'Specialty Micro-Lot',
    moisture: '10.5%',
    density: '728 g/L',
    screenSize: '17/18',
    cupScore: 87.5,
    tastingNotes: ['Strawberry Jam', 'Guava', 'Jasmine Flower', 'Golden Raisin'],
    price: 145000,
    stock: 180,
    stockStatus: 'In Stock',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    harvestDate: 'July 2026',
    image: '/images/products/ijen.png',
    rating: 4.9,
    reviewCount: 39,
    description: 'Full natural whole-cherry fermentation utilizing ambient volcanic yeasts on the slopes of Mount Ijen. Intensely sweet with a bouquet of red fruits and jasmine.',
    flavorProfile: {
      acidity: 8,
      body: 7,
      sweetness: 10,
      aroma: 9,
      aftertaste: 8,
    },
  },
  {
    id: 'prod-08',
    slug: 'mafioso-syndicate-blend',
    name: 'Mafioso Syndicate House Blend',
    tagline: 'Our signature roastery formulation uniting Gayo Washed, Mandheling, and Puntang Natural.',
    originGroup: 'Sumatra',
    region: 'Multi-Origin Indonesian Blend',
    farm: 'Curated Syndicate Estates',
    producer: 'Mafioso Master Roasters',
    altitude: '1,400 – 1,700 MASL',
    variety: 'Indonesian Specialty Lineage',
    process: 'Washed',
    roastLevel: 'Medium-Dark',
    grade: 'House Signature Blend',
    moisture: '11.0%',
    density: '725 g/L',
    screenSize: '16/18',
    cupScore: 86.0,
    tastingNotes: ['Hazelnut Praline', 'Dark Cocoa', 'Brown Sugar', 'Dried Fig'],
    price: 120000,
    stock: 1200,
    stockStatus: 'In Stock',
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    harvestDate: 'Continuous Fresh Batches',
    image: '/images/products/house-blend.png',
    rating: 4.95,
    reviewCount: 230,
    description: 'Formulated specifically for espresso machines and automated brewing setups. Balances the earthy spine of wet-hulled Lintong with the sparkling acidity of Gayo and the aromatics of West Java natural.',
    flavorProfile: {
      acidity: 6,
      body: 9,
      sweetness: 8,
      aroma: 9,
      aftertaste: 9,
    },
  }
];

export interface Article {
  id: string;
  slug: string;
  category: 'Processing' | 'Origins' | 'Guide' | 'Roasting' | 'Industry';
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  content?: string[];
}

export const JOURNAL_ARTICLES: Article[] = [
  {
    id: 'art-01',
    slug: 'washed-vs-natural-indonesian-perspective',
    category: 'Processing',
    title: 'Washed vs Natural: How Post-Harvest Fermentation Transforms Archipelago Beans',
    excerpt: 'Exploring how microclimate humidity and modern anaerobic fermentation methods are elevating Indonesian green beans to international cupping stages.',
    readTime: '12 min read',
    date: '19 Aug 2026',
    author: 'Don Vito R., Head of Quality Control',
    image: '/images/journal/processing.png',
  },
  {
    id: 'art-02',
    slug: 'inside-west-java-puntang-renaissance',
    category: 'Origins',
    title: 'Inside West Java: The Mount Puntang Renaissance & Legacy Typica Trees',
    excerpt: 'How historic Dutch colonial plantations in Priangan have evolved into modern farmer-led cooperatives winning world coffee championships.',
    readTime: '8 min read',
    date: '15 Aug 2026',
    author: 'Marco Silvestri, Green Bean Sourcing',
    image: '/images/journal/origins.png',
  },
  {
    id: 'art-03',
    slug: 'guide-evaluating-green-coffee-density-moisture',
    category: 'Guide',
    title: '5 Crucial Metrics Every Roaster Must Check in Green Coffee Lots',
    excerpt: 'A technical deep-dive into water activity, bean density, screen size sorting, and defect grading under SCA standard protocols.',
    readTime: '10 min read',
    date: '10 Aug 2026',
    author: 'Elena Rossi, Sensory Lab Lead',
    image: '/images/journal/guide.png',
  }
];

export interface OriginInfo {
  id: string;
  name: string;
  tagline: string;
  elevation: string;
  description: string;
  flavorProfile: string;
  soil: string;
  harvestMonths: string;
  varieties: string[];
  processes: string[];
}

export const ORIGIN_DATA: OriginInfo[] = [
  {
    id: 'sumatra',
    name: 'Sumatra',
    tagline: 'Deep Volcanic Terroirs & Heavy Bodied Herbaceous Classics',
    elevation: '1,300 – 1,700 MASL',
    description: 'Sumatra produces some of the most celebrated and full-bodied coffees in the world. From the volcanic caldera soils surrounding Lake Toba to the misty highlands of Gayo in Aceh Tengah, smallholder farming families cultivate heirloom Typica, Timtim, and Ateng Super varieties under shade canopies.',
    flavorProfile: 'Dark Cocoa, Cedar Wood, Sweet Tobacco, Mandarin Orange, and Herbal Spice.',
    soil: 'Andosol volcanic humus rich in minerals',
    harvestMonths: 'September – December & March – May',
    varieties: ['Timtim', 'Bourbon', 'Ateng Super', 'Typica'],
    processes: ['Wet Hulled (Giling Basah)', 'Washed', 'Anaerobic Natural'],
  },
  {
    id: 'west-java',
    name: 'West Java',
    tagline: 'Historic Java Preanger Terroirs with Sparkling Floral Clarity',
    elevation: '1,400 – 1,750 MASL',
    description: 'Once famous as the original source of the legendary "Java" coffee shipped globally in the 17th century, West Java is undergoing an artisan renaissance. High altitude estates on Mount Puntang and Malabar produce pristine, sweet lots with bright tropical and stone fruit acidity.',
    flavorProfile: 'Jasmine Floral, White Peach, Black Currant, Honey, and Crisp Red Apple.',
    soil: 'Rich volcanic ash and montane forest loam',
    harvestMonths: 'May – September',
    varieties: ['Typica', 'Sigarar Utang', 'Andungsari', 'P88'],
    processes: ['Fully Washed', 'Honey', 'Anaerobic Fermentation', 'Natural'],
  },
  {
    id: 'east-java',
    name: 'East Java',
    tagline: 'Ijen Caldera Volcanic Soil with Intensely Sweet Stone Fruit Acidity',
    elevation: '1,350 – 1,600 MASL',
    description: 'Surrounding the active Ijen volcano in Banyuwangi, volcanic sulfur and rich basaltic soils create dramatic diurnal temperature shifts. Green coffee grown on the Ijen Plateau develops high sugar density, yielding sparkling and fruit-forward flavor profiles.',
    flavorProfile: 'Strawberry Jam, Guava, Brown Sugar, Golden Raisin, and Dark Chocolate.',
    soil: 'Basaltic mineral-rich volcanic ash',
    harvestMonths: 'June – October',
    varieties: ['USDA 762', 'S795', 'Kartika'],
    processes: ['Natural Carbonic', 'Washed', 'Extended Yeast Maceration'],
  },
  {
    id: 'bali',
    name: 'Bali',
    tagline: 'Sacred Subak Irrigation Shaded Under Citrus & Cacao Orchards',
    elevation: '1,200 – 1,500 MASL',
    description: 'Grown on the fertile volcanic slopes of Mount Batur in Kintamani, coffee farming is governed by the ancient 1,000-year-old Subak Abian cooperative philosophy of Tri Hita Karana. Coffee trees are traditionally intercropped with sweet Valencia oranges and tangerine groves.',
    flavorProfile: 'Tangerine Citrus, Sweet Honeycomb, Almond Blossom, and Milk Chocolate.',
    soil: 'Volcanic andosol with organic mulch from citrus canopy',
    harvestMonths: 'May – August',
    varieties: ['Kartika', 'Bourbon', 'S795'],
    processes: ['Citrus Honey', 'Natural', 'Washed'],
  },
  {
    id: 'other-origins',
    name: 'Other Origins',
    tagline: 'Untamed Highlands of Sulawesi Toraja, Flores Bajawa, and Papua Wamena',
    elevation: '1,400 – 2,100 MASL',
    description: 'From the iron-rich soils of Sapan in Toraja to the ultra-high altitude, indigenous Dani tribal plots in Papua\'s Baliem Valley, these remote archipelagic microclimates produce some of the rarest, wildest heirloom coffees on earth.',
    flavorProfile: 'Sugarcane, Ripe Papaya, Wild Herbs, Grapefruit, and Warm Cinnamon.',
    soil: 'Untamed prehistoric rainforest loam & volcanic limestone',
    harvestMonths: 'May – November',
    varieties: ['Ancient Typica Heirloom', 'Toraja Sapan', 'Yellow Caturra'],
    processes: ['Traditional Washed', 'Semi-Washed', 'Sun-Dried Natural'],
  }
];

export interface MockOrderItem {
  productName: string;
  weight: string;
  quantity: number;
  price: number;
}

export interface MockOrder {
  id: string;
  date: string;
  status: 'Delivered' | 'Shipped' | 'Processing' | 'In Preparation';
  paymentMethod: string;
  total: number;
  trackingCode: string;
  items: MockOrderItem[];
}

export const MOCK_ORDERS: MockOrder[] = [
  {
    id: 'ORD-2026-0814-001',
    date: '14 Aug 2026',
    status: 'Delivered',
    paymentMethod: 'BCA Virtual Account',
    total: 1980000,
    trackingCode: 'JNE-CRG-9928174',
    items: [
      { productName: 'Gayo Highland Washed', weight: '5kg Bag', quantity: 2, price: 675000 },
      { productName: 'Java Preanger Anaerobic Natural', weight: '5kg Bag', quantity: 1, price: 765000 },
    ],
  },
  {
    id: 'ORD-2026-0810-042',
    date: '10 Aug 2026',
    status: 'Delivered',
    paymentMethod: 'Mandiri Corporate Transfer (Net-30)',
    total: 9000000,
    trackingCode: 'KALOG-EXP-883192',
    items: [
      { productName: 'Toraja Sapan Superior Micro-Lot', weight: '60kg GrainPro Sack', quantity: 1, price: 9000000 },
    ],
  },
  {
    id: 'ORD-2026-0802-019',
    date: '02 Aug 2026',
    status: 'Delivered',
    paymentMethod: 'QRIS Instant Settle',
    total: 395000,
    trackingCode: 'SICEPAT-88129304',
    items: [
      { productName: 'Bali Kintamani Citrus Honey', weight: '1kg Bag', quantity: 2, price: 260000 },
      { productName: 'Papua Wamena Wild Organic', weight: '1kg Bag', quantity: 1, price: 155000 },
    ],
  }
];

