export type BoxSizeId = 'box-4' | 'box-6' | 'box-12';

export interface BoxSizeOption {
  id: BoxSizeId;
  label: string;
  count: number;
  price: number;
  servingNote: string;
}

export type FlavorCategory = 'Signature' | 'Single-Origin';

export interface SwirlProduct {
  id: string;
  name: string;
  subtitle: string;
  category: FlavorCategory;
  tastingNotes: string;
  originTag: string;
  basePriceDelta: number;
  image: string;
  fallbackTone: string;
  accentLabel?: string;
}

export interface CarouselVariant {
  id: string;
  title: string;
  note: string;
  image: string;
  productId: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  productName: string;
  image: string;
  boxSize: BoxSizeOption;
  deliveryWindow: string;
  giftNote?: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  email: string;
  address: string;
  total: number;
  itemCount: number;
  deliveryWindow: string;
  placedAt: string;
}

export type ShowcaseTheme = 'ivory' | 'oat' | 'obsidian';
