export type DepartmentId =
  | 'kitchen-sets'
  | 'nish'
  | 'glassware'
  | 'ceramics'
  | 'gallery'
  | 'mattresses'
  | 'plastics'
  | 'kitchen-tools'
  | 'metals'
  | 'small-appliances';

export interface DepartmentInfo {
  id: DepartmentId;
  nameAr: string;
  shortNameAr: string;
  codePrefix: string;
  descriptionAr: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductImageConfig {
  src: string;
  alt: string;
  objectPosition: string;
  scale?: number;
}

export interface Product {
  id: string;
  code: string;
  department: DepartmentId;
  name: string;
  brand: string;
  price: number | null;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isBestseller?: boolean;
  shortTag?: string;
  description: string;
  warranty: string;
  variants: string[];
  specs: ProductSpec[];
  image: ProductImageConfig;
}

export interface CartItem {
  product: Product;
  variant: string;
  quantity: number;
}

export type SortOption = 'bestseller' | 'rating' | 'name-asc';

export interface FilterState {
  department: DepartmentId | 'all';
  searchQuery: string;
  sortBy: SortOption;
  favoritesOnly: boolean;
}

export type DeliveryMethod = 'delivery' | 'pickup';

export interface CustomerOrderInfo {
  fullName: string;
  phone: string;
  address: string;
  deliveryMethod: DeliveryMethod;
  notes: string;
}

export interface CustomerOrderErrors {
  fullName?: string;
  phone?: string;
  address?: string;
}

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  unpricedItemCount: number;
  deliveryMethod: DeliveryMethod;
  deliveryLabel: string;
  total: number;
}

export interface OrderReceipt {
  reference: string;
  createdAt: string;
  items: CartItem[];
  summary: CartSummary;
  customer: CustomerOrderInfo;
  whatsappUrl: string;
  messageText: string;
}
