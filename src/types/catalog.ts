export type CollectionSlug =
  | 'all'
  | 'table-linens'
  | 'cushions'
  | 'resin-wood-decor'
  | 'coasters'
  | 'lighting';

export interface ProductImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  annotated?: boolean;
}

export interface ProductVariant {
  id: string;
  title: string;
  priceInr: number | null;
  available: boolean;
  note?: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  collection: Exclude<CollectionSlug, 'all'>;
  categoryLabel: string;
  priceInr: number | null; // null strictly when missing from supplied Excel
  priceNote?: string;
  stockQuantity: number | null; // null strictly when blank in supplied Excel
  available: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  descriptionParagraphs: string[];
  highlights: string[];
  dimensions?: string; // omitted if not supplied
  materials?: string; // only where confirmed by supplied docs
  careGroup: 'textiles' | 'wood-resin';
  dispatchNote: string;
  images: ProductImage[];
  variants: ProductVariant[];
  missingDataNotes?: string[];
  shopifyVariantId?: string;
}

export interface CollectionMeta {
  slug: CollectionSlug;
  title: string;
  eyebrow: string;
  description: string;
  bannerImage: string;
  accentColor: 'pink' | 'orange' | 'yellow' | 'peach';
  isProposedGrouping?: boolean;
}

export interface CartItem {
  key: string; // `${productId}::${variantId}`
  productId: string;
  handle: string;
  title: string;
  variantId: string;
  variantTitle: string;
  priceInr: number;
  quantity: number;
  image: string;
  shopifyVariantId?: string;
}
