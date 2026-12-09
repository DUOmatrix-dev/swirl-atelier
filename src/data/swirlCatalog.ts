import { BoxSizeOption, CarouselVariant, SwirlProduct } from '../types/swirl';

export const STAGE_IMAGES = {
  goldenRoll: '/src/assets/images/swirl_stage_golden_roll_1796376504661.jpg',
  vanillaGlaze: '/src/assets/images/swirl_stage_vanilla_glaze_1796376504843.jpg',
  keepsakeBox: '/src/assets/images/swirl_stage_keepsake_box_1796376505646.jpg',
  espressoCardamom: '/src/assets/images/swirl_flavor_espresso_cardamom_1796376505691.jpg',
  pistachioPraline: '/src/assets/images/swirl_flavor_pistachio_praline_1796376505599.jpg',
  craftAtelier: '/src/assets/images/swirl_craft_dough_atelier_1796376505865.jpg',
} as const;

export const BOX_SIZES: BoxSizeOption[] = [
  {
    id: 'box-4',
    label: 'Box of 4',
    count: 4,
    price: 28,
    servingNote: 'Intimate morning table · Keepsake linen ribbon',
  },
  {
    id: 'box-6',
    label: 'Box of 6',
    count: 6,
    price: 39,
    servingNote: 'Signature atelier presentation · Gold-trimmed box',
  },
  {
    id: 'box-12',
    label: 'Box of 12',
    count: 12,
    price: 72,
    servingNote: 'Grand salon gathering · Two-tier insulated crate',
  },
];

export const SWIRL_PRODUCTS: SwirlProduct[] = [
  {
    id: 'classic-korintje',
    name: 'The Classic Korintje Swirl',
    subtitle: 'Signature Glazed',
    category: 'Signature',
    tastingNotes: 'Cultured Normandy butter, high-oil Korintje cassia, warm Madagascar vanilla bean cream cheese glaze.',
    originTag: 'Sumatra · Normandy · Madagascar',
    basePriceDelta: 0,
    image: STAGE_IMAGES.vanillaGlaze,
    fallbackTone: 'from-[#E5D7C4] to-[#C8B296]',
    accentLabel: 'House Signature',
  },
  {
    id: 'caramel-pecan-reserve',
    name: 'Salted Caramel & Pecan Reserve',
    subtitle: 'Signature Glazed',
    category: 'Signature',
    tastingNotes: 'Amber burnt-sugar caramel, roasted Georgia pecan halves, fleur de sel, vanilla bean icing.',
    originTag: 'Georgia · Guérande · Madagascar',
    basePriceDelta: 4,
    image: STAGE_IMAGES.keepsakeBox,
    fallbackTone: 'from-[#2A211C] to-[#14110F]',
    accentLabel: 'Gift Box Edition',
  },
  {
    id: 'espresso-cardamom',
    name: 'Dark Roast Espresso & Cardamom',
    subtitle: 'Single-Origin',
    category: 'Single-Origin',
    tastingNotes: 'Freshly cracked green Guatemalan cardamom pods, espresso mascarpone glaze, crushed cacao nibs.',
    originTag: 'Guatemala · Ethiopia · Sicily',
    basePriceDelta: 3,
    image: STAGE_IMAGES.espressoCardamom,
    fallbackTone: 'from-[#D9C8B4] to-[#A68B72]',
  },
  {
    id: 'brown-butter-pistachio',
    name: 'Brown Butter & Bronte Pistachio',
    subtitle: 'Single-Origin',
    category: 'Single-Origin',
    tastingNotes: 'Toasted hazelnut-scented beurre noisette, Sicilian pistachio praline crunch, flaky Maldon sea salt.',
    originTag: 'Bronte · Normandy · Essex',
    basePriceDelta: 5,
    image: STAGE_IMAGES.pistachioPraline,
    fallbackTone: 'from-[#DDD7C8] to-[#B7B09C]',
    accentLabel: 'Small Batch',
  },
  {
    id: 'unfrosted-heritage-brioche',
    name: 'Bare Brioche & Cultured Butter',
    subtitle: 'Signature Glazed',
    category: 'Signature',
    tastingNotes: 'Pure 27-layer laminated brioche spiral brushed with browned honey butter and dark Korintje sugar.',
    originTag: 'Sumatra · Isigny-sur-Mer',
    basePriceDelta: -2,
    image: STAGE_IMAGES.goldenRoll,
    fallbackTone: 'from-[#FBF9F5] to-[#E5D7C4]',
  },
  {
    id: 'atelier-tasting-flight',
    name: 'The Atelier Tasting Flight',
    subtitle: 'Single-Origin',
    category: 'Single-Origin',
    tastingNotes: 'Curated assortment pairing Classic Korintje, Salted Caramel Pecan, Espresso Cardamom, and Pistachio.',
    originTag: 'All Four Seasonal Profiles',
    basePriceDelta: 4,
    image: STAGE_IMAGES.keepsakeBox,
    fallbackTone: 'from-[#221B17] to-[#14110F]',
    accentLabel: 'Curator Pick',
  },
];

export const STAGE_1_CAROUSEL: CarouselVariant[] = [
  {
    id: 'variant-1',
    title: '01 · Pure Laminated Brioche',
    note: '72-hour cold-fermented dough with 27 buttered Korintje cinnamon folds',
    image: STAGE_IMAGES.goldenRoll,
    productId: 'unfrosted-heritage-brioche',
  },
  {
    id: 'variant-2',
    title: '02 · Vanilla Bean Glazed',
    note: 'Madagascar Bourbon vanilla pods steeped into warm cultured cream cheese',
    image: STAGE_IMAGES.vanillaGlaze,
    productId: 'classic-korintje',
  },
  {
    id: 'variant-3',
    title: '03 · Espresso & Green Cardamom',
    note: 'Dark roast mascarpone glaze finished with roasted cacao nibs',
    image: STAGE_IMAGES.espressoCardamom,
    productId: 'espresso-cardamom',
  },
  {
    id: 'variant-4',
    title: '04 · Brown Butter Pistachio',
    note: 'Toasted beurre noisette spiral crowned with crushed Sicilian pistachios',
    image: STAGE_IMAGES.pistachioPraline,
    productId: 'brown-butter-pistachio',
  },
];

export const INGREDIENT_LEDGER = [
  {
    index: '01',
    name: 'Korintje Cassia Bark',
    origin: 'West Sumatra, Indonesia',
    detail: 'High-essential-oil Grade A inner bark milled cold each morning for warm, cedar-sweet spice without bitterness.',
  },
  {
    index: '02',
    name: '84% Cultured Butter',
    origin: 'Normandy, France',
    detail: 'Slow-cultured dairy fermented for 18 hours before lamination, yielding honeycomb crumb structure and toasted richness.',
  },
  {
    index: '03',
    name: 'Bourbon Vanilla Beans',
    origin: 'Sava Region, Madagascar',
    detail: 'Hand-split cured pods scraped directly into warm mascarpone and cream cheese icing for visible aromatic depth.',
  },
  {
    index: '04',
    name: 'Roasted Heirloom Pecans',
    origin: 'Albany, Georgia',
    detail: 'Small-orchard halves pan-toasted in clarified butter and finished with flaky Guérande sea salt over amber caramel.',
  },
];

export const DELIVERY_WINDOWS = [
  'Morning Bake · 08:00 – 10:30 AM',
  'Afternoon Tea · 01:30 – 04:00 PM',
  'Evening Salon · 05:30 – 08:00 PM',
];
