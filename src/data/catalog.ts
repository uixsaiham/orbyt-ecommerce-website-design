export type CategorySlug =
  | 'audio'
  | 'phones'
  | 'laptops'
  | 'wearables'
  | 'cameras'
  | 'gaming'
  | 'deals'
  | 'all';

export interface ProductFinish {
  id: string;
  label: string;
  image: string;
  swatchHex: string;
}

export interface ProductModelOption {
  id: string;
  label: string;
  deltaEur: number;
  deltaLabel?: string;
  disabled?: boolean;
}

export interface ProductBundleOption {
  id: 'single' | 'bundle';
  title: string;
  description: string;
  deltaEur: number;
  image: string;
  saveBadge?: string;
}

export interface CatalogProduct {
  slug: string;
  name: string;
  subtitle: string;
  spec: string;
  category: 'audio' | 'phones' | 'laptops' | 'wearables' | 'cameras' | 'gaming';
  audioSubcat?: 'Over-ear' | 'In-ear' | 'Speakers' | 'Studio' | 'Accessories';
  homeTab: 'Audio' | 'Wearables' | 'Computing' | 'Cameras';
  priceEur: number;
  wasPriceEur?: number;
  image: string;
  gallery: string[];
  badgeText?: string;
  badgeTone?: 'Brand' | 'Ink' | 'Sale' | 'Success' | 'Warning' | 'Neutral';
  score: string;
  reviewCount: string;
  finishes: ProductFinish[];
  models: ProductModelOption[];
  bundles: ProductBundleOption[];
  carePriceEur: number;
  specs: { label: string; value: string }[];
  compareSpecs: {
    type: string;
    anc: string;
    battery: string;
    codecs: string;
    spatial: string;
    water: string;
    weight: string;
    multipoint: string;
    warranty: string;
  };
  filterTags: {
    colors: string[];
    anc: string[];
    connectivity: string[];
    batteryHours: number;
    inStock: boolean;
    ships48h: boolean;
  };
}

export const CATALOG: CatalogProduct[] = [
  {
    slug: 'halo-one',
    name: 'Halo One Wireless',
    subtitle: 'Over-ear headphones with adaptive noise cancelling',
    spec: 'ANC · 60H · LDAC',
    category: 'audio',
    audioSubcat: 'Over-ear',
    homeTab: 'Audio',
    priceEur: 329,
    image: '/assets/a9724.png',
    gallery: [
      '/assets/a9724.png',
      '/assets/eb0d5.png',
      '/assets/f270d.png',
      '/assets/c55bc.png',
      '/assets/308f5.png',
    ],
    badgeText: 'NEW',
    badgeTone: 'Brand',
    score: '4.8',
    reviewCount: '(2,184)',
    finishes: [
      { id: 'Graphite', label: 'Graphite', image: '/assets/a9724.png', swatchHex: '#1C1E22' },
      { id: 'Porcelain', label: 'Porcelain', image: '/assets/27ebc.png', swatchHex: '#ECEAE4' },
      { id: 'Signal', label: 'Signal', image: '/assets/96af7.png', swatchHex: '#FF4F1F' },
    ],
    models: [
      { id: 'Standard', label: 'Standard', deltaEur: 0, deltaLabel: 'Included' },
      { id: 'Studio', label: 'Studio', deltaEur: 60 },
      { id: 'Limited Sand', label: 'Limited Sand', deltaEur: 0, deltaLabel: 'Sold out', disabled: true },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Headphones only',
        description: 'Soft pouch + USB-C cable',
        deltaEur: 0,
        image: '/assets/a9724.png',
      },
      {
        id: 'bundle',
        title: 'Travel Bundle',
        description: 'Hard case + flight adapter + braided cable',
        deltaEur: 30,
        image: '/assets/f270d.png',
        saveBadge: 'SAVE 12%',
      },
    ],
    carePriceEur: 39,
    specs: [
      { label: 'DRIVER', value: '40 mm custom dynamic, beryllium coated' },
      { label: 'NOISE CANCELLING', value: 'Adaptive hybrid ANC, up to −32 dB' },
      { label: 'BATTERY', value: '60 h (ANC off) · 40 h (ANC on) · 10 min = 6 h' },
      { label: 'CODECS', value: 'LDAC, AAC, SBC · LE Audio ready' },
      { label: 'CONNECTIVITY', value: 'Bluetooth 5.4 · Multipoint · USB-C audio' },
      { label: 'WEIGHT', value: '250 g' },
      { label: 'IN THE BOX', value: 'Headphones, pouch, USB-C cable, flight adapter' },
      { label: 'WARRANTY', value: '2 years worldwide' },
    ],
    compareSpecs: {
      type: 'Over-ear',
      anc: 'Adaptive, −32 dB',
      battery: '60 h',
      codecs: 'LDAC',
      spatial: 'Yes',
      water: 'No',
      weight: '250 g',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Graphite', 'Porcelain', 'Signal'],
      anc: ['Adaptive ANC', 'Transparency mode'],
      connectivity: ['Bluetooth 5.4', 'LDAC / aptX HD', 'Multipoint', 'USB-C audio'],
      batteryHours: 60,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'halo-one-porcelain',
    name: 'Halo One Porcelain',
    subtitle: 'Over-ear headphones in matte ceramic finish',
    spec: 'ANC · 60H · LDAC',
    category: 'audio',
    audioSubcat: 'Over-ear',
    homeTab: 'Audio',
    priceEur: 329,
    image: '/assets/27ebc.png',
    gallery: [
      '/assets/27ebc.png',
      '/assets/a9724.png',
      '/assets/96af7.png',
      '/assets/eb0d5.png',
      '/assets/f270d.png',
    ],
    score: '4.9',
    reviewCount: '(942)',
    finishes: [
      { id: 'Porcelain', label: 'Porcelain', image: '/assets/27ebc.png', swatchHex: '#ECEAE4' },
      { id: 'Graphite', label: 'Graphite', image: '/assets/a9724.png', swatchHex: '#1C1E22' },
      { id: 'Signal', label: 'Signal', image: '/assets/96af7.png', swatchHex: '#FF4F1F' },
    ],
    models: [
      { id: 'Standard', label: 'Standard', deltaEur: 0, deltaLabel: 'Included' },
      { id: 'Studio', label: 'Studio', deltaEur: 60 },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Headphones only',
        description: 'Soft pouch + USB-C cable',
        deltaEur: 0,
        image: '/assets/27ebc.png',
      },
      {
        id: 'bundle',
        title: 'Travel Bundle',
        description: 'Hard case + flight adapter + braided cable',
        deltaEur: 30,
        image: '/assets/f270d.png',
        saveBadge: 'SAVE 12%',
      },
    ],
    carePriceEur: 39,
    specs: [
      { label: 'DRIVER', value: '40 mm custom dynamic, beryllium coated' },
      { label: 'NOISE CANCELLING', value: 'Adaptive hybrid ANC, up to −35 dB (Studio)' },
      { label: 'BATTERY', value: '60 h (ANC off) · 40 h (ANC on)' },
      { label: 'CODECS', value: 'LDAC + lossless USB-C' },
      { label: 'CONNECTIVITY', value: 'Bluetooth 5.4 · Multipoint · USB-C audio' },
      { label: 'WEIGHT', value: '265 g' },
      { label: 'IN THE BOX', value: 'Headphones, pouch, USB-C cable, 6.3 mm studio adapter' },
      { label: 'WARRANTY', value: '2 years worldwide' },
    ],
    compareSpecs: {
      type: 'Over-ear',
      anc: 'Adaptive, −35 dB',
      battery: '50 h',
      codecs: 'LDAC + lossless USB-C',
      spatial: 'Yes, with head tracking',
      water: 'No',
      weight: '265 g',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Porcelain', 'Graphite'],
      anc: ['Adaptive ANC', 'Transparency mode'],
      connectivity: ['Bluetooth 5.4', 'LDAC / aptX HD', 'Multipoint', 'USB-C audio'],
      batteryHours: 60,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'halo-one-signal',
    name: 'Halo One Signal',
    subtitle: 'Signature ORBYT Signal edition wireless headphones',
    spec: 'ANC · 60H · LDAC',
    category: 'audio',
    audioSubcat: 'Over-ear',
    homeTab: 'Audio',
    priceEur: 299,
    wasPriceEur: 329,
    image: '/assets/96af7.png',
    gallery: [
      '/assets/96af7.png',
      '/assets/e85a7.png',
      '/assets/a9724.png',
      '/assets/27ebc.png',
      '/assets/f270d.png',
    ],
    badgeText: '-10%',
    badgeTone: 'Sale',
    score: '4.8',
    reviewCount: '(614)',
    finishes: [
      { id: 'Signal', label: 'Signal', image: '/assets/96af7.png', swatchHex: '#FF4F1F' },
      { id: 'Graphite', label: 'Graphite', image: '/assets/a9724.png', swatchHex: '#1C1E22' },
      { id: 'Porcelain', label: 'Porcelain', image: '/assets/27ebc.png', swatchHex: '#ECEAE4' },
    ],
    models: [
      { id: 'Standard', label: 'Standard', deltaEur: 0, deltaLabel: 'Included' },
      { id: 'Studio', label: 'Studio', deltaEur: 60 },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Headphones only',
        description: 'Soft pouch + USB-C cable',
        deltaEur: 0,
        image: '/assets/96af7.png',
      },
      {
        id: 'bundle',
        title: 'Travel Bundle',
        description: 'Hard case + flight adapter + braided cable',
        deltaEur: 30,
        image: '/assets/f270d.png',
        saveBadge: 'SAVE 12%',
      },
    ],
    carePriceEur: 39,
    specs: [
      { label: 'DRIVER', value: '40 mm custom dynamic, beryllium coated' },
      { label: 'NOISE CANCELLING', value: 'Adaptive hybrid ANC, up to −32 dB' },
      { label: 'BATTERY', value: '60 h (ANC off) · 40 h (ANC on)' },
      { label: 'CODECS', value: 'LDAC, AAC, SBC' },
      { label: 'CONNECTIVITY', value: 'Bluetooth 5.4 · Multipoint · USB-C audio' },
      { label: 'WEIGHT', value: '250 g' },
      { label: 'IN THE BOX', value: 'Headphones, Signal pouch, braided USB-C cable' },
      { label: 'WARRANTY', value: '2 years worldwide' },
    ],
    compareSpecs: {
      type: 'Over-ear',
      anc: 'Adaptive, −32 dB',
      battery: '60 h',
      codecs: 'LDAC',
      spatial: 'Yes',
      water: 'No',
      weight: '250 g',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Signal', 'Graphite'],
      anc: ['Adaptive ANC', 'Transparency mode'],
      connectivity: ['Bluetooth 5.4', 'LDAC / aptX HD', 'Multipoint'],
      batteryHours: 60,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'pulse-buds-pro',
    name: 'Pulse Buds Pro',
    subtitle: 'Pocket-sized true wireless earbuds with adaptive ANC',
    spec: 'ANC · IP55 · 8H',
    category: 'audio',
    audioSubcat: 'In-ear',
    homeTab: 'Audio',
    priceEur: 169,
    wasPriceEur: 209,
    image: '/assets/fc2dd.png',
    gallery: [
      '/assets/fc2dd.png',
      '/assets/f270d.png',
      '/assets/c55bc.png',
      '/assets/a9724.png',
      '/assets/eb0d5.png',
    ],
    badgeText: 'BEST SELLER',
    badgeTone: 'Ink',
    score: '4.8',
    reviewCount: '(3,412)',
    finishes: [
      { id: 'Graphite', label: 'Graphite', image: '/assets/fc2dd.png', swatchHex: '#1C1E22' },
      { id: 'Porcelain', label: 'Porcelain', image: '/assets/27ebc.png', swatchHex: '#ECEAE4' },
      { id: 'Signal', label: 'Signal', image: '/assets/96af7.png', swatchHex: '#FF4F1F' },
    ],
    models: [
      { id: 'Standard', label: 'USB-C Case', deltaEur: 0, deltaLabel: 'Included' },
      { id: 'Wireless', label: 'Qi2 MagSafe Case', deltaEur: 25 },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Earbuds + charging case',
        description: '4 ear-tip sizes + USB-C cable',
        deltaEur: 0,
        image: '/assets/fc2dd.png',
      },
      {
        id: 'bundle',
        title: 'Commuter Bundle',
        description: 'Earbuds + memory foam tips + carabiner lanyard',
        deltaEur: 24,
        image: '/assets/eb0d5.png',
        saveBadge: 'SAVE 15%',
      },
    ],
    carePriceEur: 29,
    specs: [
      { label: 'DRIVER', value: '11 mm dual-magnet titanium dynamic' },
      { label: 'NOISE CANCELLING', value: 'Adaptive ANC up to −28 dB + wind reduction' },
      { label: 'BATTERY', value: '8 h buds · 40 h total with case' },
      { label: 'CODECS', value: 'AAC, SBC, LC3 LE Audio' },
      { label: 'WATER RESISTANCE', value: 'IP55 sweat and rain resistant' },
      { label: 'WEIGHT', value: '5.2 g per bud · 42 g case' },
      { label: 'IN THE BOX', value: 'Pulse Buds Pro, Qi case, XS/S/M/L tips, USB-C cable' },
      { label: 'WARRANTY', value: '2 years worldwide' },
    ],
    compareSpecs: {
      type: 'In-ear',
      anc: 'Adaptive, −28 dB',
      battery: '8 h (+32 h case)',
      codecs: 'AAC',
      spatial: 'Yes',
      water: 'IP55',
      weight: '5.2 g per bud',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Graphite', 'Signal', 'Porcelain'],
      anc: ['Adaptive ANC', 'Transparency mode'],
      connectivity: ['Bluetooth 5.4', 'Multipoint'],
      batteryHours: 40,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'echo-cylinder',
    name: 'Echo Cylinder',
    subtitle: '360-degree portable acoustic speaker with IP67 seal',
    spec: '360° · 24H · IP67',
    category: 'audio',
    audioSubcat: 'Speakers',
    homeTab: 'Audio',
    priceEur: 189,
    wasPriceEur: 209,
    image: '/assets/4528c.png',
    gallery: [
      '/assets/4528c.png',
      '/assets/27ebc.png',
      '/assets/a9724.png',
      '/assets/f270d.png',
      '/assets/c55bc.png',
    ],
    badgeText: 'ONLY 3 LEFT',
    badgeTone: 'Warning',
    score: '4.7',
    reviewCount: '(1,089)',
    finishes: [
      { id: 'Sandstone', label: 'Sandstone', image: '/assets/4528c.png', swatchHex: '#D8D4CA' },
      { id: 'Graphite', label: 'Graphite', image: '/assets/a9724.png', swatchHex: '#1C1E22' },
    ],
    models: [
      { id: 'Single', label: 'Single Speaker', deltaEur: 0, deltaLabel: 'Included' },
      { id: 'Stereo Pair', label: 'Stereo Pair (2×)', deltaEur: 159 },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Speaker only',
        description: 'Braided USB-C fast-charge cable',
        deltaEur: 0,
        image: '/assets/4528c.png',
      },
      {
        id: 'bundle',
        title: 'Dock Bundle',
        description: 'Speaker + magnetic charging coaster',
        deltaEur: 29,
        image: '/assets/f270d.png',
        saveBadge: 'SAVE 10%',
      },
    ],
    carePriceEur: 25,
    specs: [
      { label: 'ACOUSTICS', value: '360° omnidirectional woofer + dual passive radiators' },
      { label: 'BATTERY', value: '24 hours continuous playback' },
      { label: 'PROTECTION', value: 'IP67 dustproof and waterproof (1 m for 30 min)' },
      { label: 'CONNECTIVITY', value: 'Bluetooth 5.4 · AirPlay 2 · Stereo link' },
      { label: 'WEIGHT', value: '680 g' },
      { label: 'WARRANTY', value: '2 years worldwide' },
    ],
    compareSpecs: {
      type: 'Speaker',
      anc: 'Room-tuning DSP',
      battery: '24 h',
      codecs: 'AAC + Wi-Fi Lossless',
      spatial: '360° Stereo',
      water: 'IP67',
      weight: '680 g',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Porcelain', 'Olive', 'Graphite'],
      anc: ['Standard ANC'],
      connectivity: ['Bluetooth 5.4', 'Multipoint', 'USB-C audio'],
      batteryHours: 24,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'halo-travel-kit',
    name: 'Halo Travel Kit',
    subtitle: 'Moulded ballistic nylon case, flight adapter & braided cable',
    spec: 'CASE · CABLE · ADAPTER',
    category: 'audio',
    audioSubcat: 'Accessories',
    homeTab: 'Audio',
    priceEur: 49,
    image: '/assets/f270d.png',
    gallery: [
      '/assets/f270d.png',
      '/assets/eb0d5.png',
      '/assets/a9724.png',
      '/assets/27ebc.png',
      '/assets/96af7.png',
    ],
    score: '4.9',
    reviewCount: '(518)',
    finishes: [
      { id: 'Graphite', label: 'Graphite', image: '/assets/f270d.png', swatchHex: '#1C1E22' },
    ],
    models: [
      { id: 'Standard', label: 'Universal Halo Fit', deltaEur: 0, deltaLabel: 'Included' },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Travel Kit',
        description: 'Hard shell + dual-prong flight adapter + 1.2m cable',
        deltaEur: 0,
        image: '/assets/f270d.png',
      },
      {
        id: 'bundle',
        title: 'Kit + Extra Cushions',
        description: 'Travel Kit + 2 pairs memory foam ear cushions',
        deltaEur: 20,
        image: '/assets/eb0d5.png',
        saveBadge: 'SAVE 14%',
      },
    ],
    carePriceEur: 12,
    specs: [
      { label: 'SHELL', value: 'Compression-moulded recycled ballistic nylon' },
      { label: 'CABLE', value: '1.2 m Kevlar-braided USB-C to 3.5 mm + USB-C DAC' },
      { label: 'COMPATIBILITY', value: 'All Halo One models' },
      { label: 'WEIGHT', value: '165 g' },
    ],
    compareSpecs: {
      type: 'Accessory',
      anc: '—',
      battery: '—',
      codecs: 'USB-C DAC',
      spatial: '—',
      water: 'Splash resistant',
      weight: '165 g',
      multipoint: '—',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Graphite'],
      anc: [],
      connectivity: ['USB-C audio'],
      batteryHours: 0,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'halo-one-refurbished',
    name: 'Halo One Graphite',
    subtitle: 'Factory-certified Grade A refurbished with new cushions & battery',
    spec: 'REFURBISHED · GRADE A',
    category: 'audio',
    audioSubcat: 'Studio',
    homeTab: 'Audio',
    priceEur: 239,
    wasPriceEur: 329,
    image: '/assets/a9724.png',
    gallery: [
      '/assets/a9724.png',
      '/assets/eb0d5.png',
      '/assets/f270d.png',
      '/assets/308f5.png',
      '/assets/27ebc.png',
    ],
    badgeText: 'REFURBISHED',
    badgeTone: 'Neutral',
    score: '4.8',
    reviewCount: '(412)',
    finishes: [
      { id: 'Graphite', label: 'Graphite', image: '/assets/a9724.png', swatchHex: '#1C1E22' },
      { id: 'Porcelain', label: 'Porcelain', image: '/assets/27ebc.png', swatchHex: '#ECEAE4' },
    ],
    models: [
      { id: 'Grade A', label: 'Grade A Certified', deltaEur: 0, deltaLabel: 'Included' },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Certified Refurbished',
        description: 'New ear cushions + new battery + full 2-year warranty',
        deltaEur: 0,
        image: '/assets/a9724.png',
      },
      {
        id: 'bundle',
        title: 'With Travel Kit',
        description: 'Refurbished Halo One + hard travel case',
        deltaEur: 35,
        image: '/assets/f270d.png',
        saveBadge: 'SAVE 15%',
      },
    ],
    carePriceEur: 29,
    specs: [
      { label: 'INSPECTION', value: '42-point acoustic & battery certification in Rotterdam' },
      { label: 'NOISE CANCELLING', value: 'Adaptive hybrid ANC, up to −32 dB' },
      { label: 'BATTERY', value: '100% fresh cell · 60 h (ANC off)' },
      { label: 'WARRANTY', value: 'Full 2-year global warranty included' },
    ],
    compareSpecs: {
      type: 'Over-ear (Refurb)',
      anc: 'Adaptive, −32 dB',
      battery: '60 h',
      codecs: 'LDAC',
      spatial: 'Yes',
      water: 'No',
      weight: '250 g',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Graphite'],
      anc: ['Adaptive ANC', 'Transparency mode'],
      connectivity: ['Bluetooth 5.4', 'LDAC / aptX HD', 'Multipoint'],
      batteryHours: 60,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'cushion-set',
    name: 'Cushion Set',
    subtitle: 'Magnetic pressure-mapped memory foam ear cushions (2 pairs)',
    spec: 'MEMORY FOAM · 2 PAIRS',
    category: 'audio',
    audioSubcat: 'Accessories',
    homeTab: 'Audio',
    priceEur: 29,
    image: '/assets/eb0d5.png',
    gallery: [
      '/assets/eb0d5.png',
      '/assets/a9724.png',
      '/assets/27ebc.png',
      '/assets/96af7.png',
      '/assets/f270d.png',
    ],
    score: '4.9',
    reviewCount: '(730)',
    finishes: [
      { id: 'Porcelain', label: 'Stone / Graphite', image: '/assets/eb0d5.png', swatchHex: '#ECEAE4' },
    ],
    models: [
      { id: '2 Pairs', label: '2 Pairs Pack', deltaEur: 0, deltaLabel: 'Included' },
    ],
    bundles: [
      {
        id: 'single',
        title: '2 Pairs Cushion Set',
        description: 'Snap-on magnetic rings for instant swap',
        deltaEur: 0,
        image: '/assets/eb0d5.png',
      },
      {
        id: 'bundle',
        title: 'Studio Care Pack',
        description: 'Cushion Set + Travel Kit',
        deltaEur: 39,
        image: '/assets/f270d.png',
        saveBadge: 'SAVE 12%',
      },
    ],
    carePriceEur: 9,
    specs: [
      { label: 'MATERIAL', value: 'Slow-rebound acoustic memory foam + vegan protein leather' },
      { label: 'MOUNT', value: 'Self-aligning neodymium magnetic ring' },
      { label: 'IN THE BOX', value: '2 pairs (4 cushions) + microfiber wipe' },
    ],
    compareSpecs: {
      type: 'Accessory',
      anc: 'Passive seal',
      battery: '—',
      codecs: '—',
      spatial: '—',
      water: 'Sweat resistant',
      weight: '34 g',
      multipoint: '—',
      warranty: '1 year worldwide',
    },
    filterTags: {
      colors: ['Porcelain', 'Graphite'],
      anc: [],
      connectivity: [],
      batteryHours: 0,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'orbit-watch-2',
    name: 'Orbit Watch 2',
    subtitle: 'Titanium GPS smartwatch with sapphire AMOLED display',
    spec: 'GPS · AMOLED · 7 DAYS',
    category: 'wearables',
    homeTab: 'Wearables',
    priceEur: 279,
    image: '/assets/5bb79.png',
    gallery: [
      '/assets/5bb79.png',
      '/assets/c55bc.png',
      '/assets/fc2dd.png',
      '/assets/3ccda.png',
      '/assets/f270d.png',
    ],
    badgeText: 'NEW',
    badgeTone: 'Brand',
    score: '4.8',
    reviewCount: '(1,640)',
    finishes: [
      { id: 'Titanium', label: 'Titanium Black', image: '/assets/5bb79.png', swatchHex: '#1C1E22' },
    ],
    models: [
      { id: '42mm', label: '42 mm GPS', deltaEur: 0, deltaLabel: 'Included' },
      { id: '46mm LTE', label: '46 mm GPS + LTE', deltaEur: 60 },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Watch + Fluoroelastomer Band',
        description: 'Magnetic fast-charge puck included',
        deltaEur: 0,
        image: '/assets/5bb79.png',
      },
      {
        id: 'bundle',
        title: 'Athlete Bundle',
        description: 'Watch + woven trail loop + Pulse Buds Pro',
        deltaEur: 139,
        image: '/assets/fc2dd.png',
        saveBadge: 'SAVE 18%',
      },
    ],
    carePriceEur: 39,
    specs: [
      { label: 'CASE', value: 'Grade 5 brushed titanium · Sapphire crystal' },
      { label: 'DISPLAY', value: '1.5" LTPO AMOLED, 2,000 nits always-on' },
      { label: 'BATTERY', value: '7 days typical · 24 hours dual-band GPS' },
      { label: 'WATER RESISTANCE', value: '5 ATM + IP68 swimproof' },
      { label: 'SENSORS', value: 'ECG, SpO2, skin temp, dual-frequency L1+L5 GPS' },
    ],
    compareSpecs: {
      type: 'Wearable',
      anc: '—',
      battery: '168 h (7 days)',
      codecs: 'Bluetooth 5.4',
      spatial: '—',
      water: '5 ATM / IP68',
      weight: '38 g',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Graphite'],
      anc: [],
      connectivity: ['Bluetooth 5.4'],
      batteryHours: 168,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'nova-x-phone',
    name: 'Nova X Phone',
    subtitle: 'Minimalist flagship phone with 120Hz LTPO OLED & triple 50MP optics',
    spec: '6.3" OLED · 256 GB',
    category: 'phones',
    homeTab: 'Computing',
    priceEur: 849,
    image: '/assets/3ccda.png',
    gallery: [
      '/assets/3ccda.png',
      '/assets/fc2dd.png',
      '/assets/5bb79.png',
      '/assets/a9724.png',
      '/assets/c55bc.png',
    ],
    badgeText: 'BEST SELLER',
    badgeTone: 'Ink',
    score: '4.9',
    reviewCount: '(2,910)',
    finishes: [
      { id: 'Obsidian', label: 'Obsidian', image: '/assets/3ccda.png', swatchHex: '#1C1E22' },
    ],
    models: [
      { id: '256GB', label: '256 GB', deltaEur: 0, deltaLabel: 'Included' },
      { id: '512GB', label: '512 GB', deltaEur: 110 },
      { id: '1TB', label: '1 TB', deltaEur: 220 },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Phone only (Unlocked)',
        description: 'Dual eSIM + nano-SIM · braided USB-C cable',
        deltaEur: 0,
        image: '/assets/3ccda.png',
      },
      {
        id: 'bundle',
        title: 'Audio Pack',
        description: 'Nova X + Pulse Buds Pro',
        deltaEur: 129,
        image: '/assets/fc2dd.png',
        saveBadge: 'SAVE € 40',
      },
    ],
    carePriceEur: 89,
    specs: [
      { label: 'DISPLAY', value: '6.3" 1-120 Hz LTPO OLED · 2,600 nits peak' },
      { label: 'CAMERA', value: '50 MP main OIS + 50 MP 3.5× periscope + 50 MP ultrawide' },
      { label: 'BATTERY', value: '5,100 mAh silicon-carbon · 65W USB-C + 30W Qi2' },
      { label: 'UPDATES', value: '7 years of OS and security updates' },
    ],
    compareSpecs: {
      type: 'Smartphone',
      anc: '3-mic AI call isolation',
      battery: '36 h mixed use',
      codecs: 'LDAC, aptX Lossless',
      spatial: 'Dolby Atmos',
      water: 'IP68',
      weight: '186 g',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Graphite'],
      anc: [],
      connectivity: ['Bluetooth 5.4', 'LDAC / aptX HD', 'USB-C audio'],
      batteryHours: 36,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'aero-14-laptop',
    name: 'Aero 14 Laptop',
    subtitle: 'CNC-milled magnesium-aluminium ultrabook with 3K OLED display',
    spec: 'M-SERIES · 16 GB · 1 TB',
    category: 'laptops',
    homeTab: 'Computing',
    priceEur: 1199,
    image: '/assets/90a64.png',
    gallery: [
      '/assets/90a64.png',
      '/assets/dfa6d.png',
      '/assets/a9724.png',
      '/assets/34896.png',
      '/assets/f270d.png',
    ],
    badgeText: 'FREE SHIPPING',
    badgeTone: 'Neutral',
    score: '4.9',
    reviewCount: '(1,245)',
    finishes: [
      { id: 'Slate', label: 'Anodized Slate', image: '/assets/90a64.png', swatchHex: '#2E3138' },
    ],
    models: [
      { id: '16GB/1TB', label: '16 GB · 1 TB', deltaEur: 0, deltaLabel: 'Included' },
      { id: '32GB/2TB', label: '32 GB · 2 TB', deltaEur: 320 },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Aero 14 Laptop',
        description: '70W compact GaN USB-C adapter + braided cable',
        deltaEur: 0,
        image: '/assets/90a64.png',
      },
      {
        id: 'bundle',
        title: 'Desk Studio Bundle',
        description: 'Aero 14 + Key75 Wireless mechanical keyboard',
        deltaEur: 109,
        image: '/assets/dfa6d.png',
        saveBadge: 'SAVE € 30',
      },
    ],
    carePriceEur: 129,
    specs: [
      { label: 'DISPLAY', value: '14.2" 2880×1800 120 Hz OLED · 100% DCI-P3' },
      { label: 'MEMORY & STORAGE', value: '16 GB unified LPDDR5X · 1 TB PCIe Gen4 NVMe' },
      { label: 'BATTERY', value: 'Up to 19 hours video playback · 72 Wh' },
      { label: 'PORTS', value: '3× Thunderbolt 4, HDMI 2.1, SD UHS-II, 3.5 mm high-impedance' },
      { label: 'WEIGHT', value: '1.24 kg' },
    ],
    compareSpecs: {
      type: 'Laptop',
      anc: 'Studio 4-mic array',
      battery: '19 h',
      codecs: 'High-impedance DAC',
      spatial: '6-speaker spatial',
      water: 'Spill-resistant deck',
      weight: '1.24 kg',
      multipoint: 'Yes',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Graphite'],
      anc: [],
      connectivity: ['Bluetooth 5.4', 'USB-C audio'],
      batteryHours: 19,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'frame-z-camera',
    name: 'Frame Z Camera',
    subtitle: 'Full-frame mirrorless rangefinder body with 5-axis IBIS',
    spec: '24 MP · 4K60 · IBIS',
    category: 'cameras',
    homeTab: 'Cameras',
    priceEur: 979,
    image: '/assets/34896.png',
    gallery: [
      '/assets/34896.png',
      '/assets/90a64.png',
      '/assets/f270d.png',
      '/assets/c55bc.png',
      '/assets/a9724.png',
    ],
    score: '4.9',
    reviewCount: '(874)',
    finishes: [
      { id: 'GraphiteSilver', label: 'Silver / Black', image: '/assets/34896.png', swatchHex: '#1C1E22' },
    ],
    models: [
      { id: 'Body', label: 'Body Only', deltaEur: 0, deltaLabel: 'Included' },
      { id: '35mm Kit', label: '+ 35 mm f/2 Prime', deltaEur: 260 },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Camera Standard Box',
        description: 'Battery + rope strap + machined hot-shoe cover',
        deltaEur: 0,
        image: '/assets/34896.png',
      },
      {
        id: 'bundle',
        title: 'Creator Kit',
        description: 'Camera + extra battery + 128 GB UHS-II card',
        deltaEur: 69,
        image: '/assets/f270d.png',
        saveBadge: 'SAVE 15%',
      },
    ],
    carePriceEur: 99,
    specs: [
      { label: 'SENSOR', value: '24.5 MP back-illuminated full-frame CMOS' },
      { label: 'STABILIZATION', value: '7.0-stop 5-axis in-body image stabilization (IBIS)' },
      { label: 'VIDEO', value: '10-bit 4:2:2 4K60p internal · ProRes RAW HDMI' },
      { label: 'EVF', value: '3.69M-dot OLED viewfinder, 0.8× magnification' },
      { label: 'WEIGHT', value: '515 g magnesium alloy weather-sealed body' },
    ],
    compareSpecs: {
      type: 'Camera',
      anc: '—',
      battery: '540 shots',
      codecs: '10-bit H.265 / RAW',
      spatial: 'Stereo mic in',
      water: 'Weather-sealed',
      weight: '515 g',
      multipoint: 'Wi-Fi 6 + BT 5.4',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Graphite', 'Porcelain'],
      anc: [],
      connectivity: ['Bluetooth 5.4', 'USB-C audio'],
      batteryHours: 12,
      inStock: true,
      ships48h: true,
    },
  },
  {
    slug: 'key75-wireless',
    name: 'Key75 Wireless',
    subtitle: 'Gasket-mount CNC aluminium 75% mechanical keyboard',
    spec: 'HOT-SWAP · 3 MODES',
    category: 'gaming',
    homeTab: 'Computing',
    priceEur: 139,
    wasPriceEur: 165,
    image: '/assets/dfa6d.png',
    gallery: [
      '/assets/dfa6d.png',
      '/assets/90a64.png',
      '/assets/a9724.png',
      '/assets/4528c.png',
      '/assets/f270d.png',
    ],
    badgeText: '-15%',
    badgeTone: 'Sale',
    score: '4.8',
    reviewCount: '(1,532)',
    finishes: [
      { id: 'Stone', label: 'Warm Stone', image: '/assets/dfa6d.png', swatchHex: '#D8D4CA' },
    ],
    models: [
      { id: 'Linear', label: 'Linear Switches', deltaEur: 0, deltaLabel: 'Included' },
      { id: 'Tactile', label: 'Tactile Switches', deltaEur: 0, deltaLabel: 'Included' },
    ],
    bundles: [
      {
        id: 'single',
        title: 'Key75 Keyboard',
        description: '2.4 GHz 1000Hz dongle + coiled cable + keycap puller',
        deltaEur: 0,
        image: '/assets/dfa6d.png',
      },
      {
        id: 'bundle',
        title: 'Pro Desk Bundle',
        description: 'Key75 + acoustic felt desk mat + wrist rest',
        deltaEur: 34,
        image: '/assets/eb0d5.png',
        saveBadge: 'SAVE 15%',
      },
    ],
    carePriceEur: 19,
    specs: [
      { label: 'CHASSIS', value: '6063 CNC-machined aluminium · silicone gasket mount' },
      { label: 'CONNECTIVITY', value: '2.4 GHz 1000 Hz low-latency · Bluetooth 5.4 (3 devices) · USB-C' },
      { label: 'KEYCAPS', value: 'Double-shot PBT cherry profile · macOS & Windows legends' },
      { label: 'BATTERY', value: '4,000 mAh · up to 200 hours (backlight off)' },
    ],
    compareSpecs: {
      type: 'Keyboard',
      anc: 'Poron acoustic foam',
      battery: '200 h',
      codecs: '1000 Hz 2.4GHz',
      spatial: '—',
      water: '—',
      weight: '1,420 g',
      multipoint: 'Yes (3 devices)',
      warranty: '2 years worldwide',
    },
    filterTags: {
      colors: ['Porcelain', 'Graphite'],
      anc: [],
      connectivity: ['Bluetooth 5.4', 'Multipoint'],
      batteryHours: 200,
      inStock: true,
      ships48h: true,
    },
  },
];

export function getProductBySlug(slug?: string): CatalogProduct {
  return CATALOG.find((p) => p.slug === slug) || CATALOG[0];
}
