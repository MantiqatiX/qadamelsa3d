import { resolveAssetUrl } from './assetUrl';
import {
  CartItem,
  CartSummary,
  CustomerOrderErrors,
  CustomerOrderInfo,
  DepartmentId,
  FilterState,
  Product,
} from '../types/store';

export const STORE_NAME = 'معرض قدم السعد';
export const STORE_SHORT_NAME = 'قدم السعد';
export const STORE_TAGLINE = 'لمسة السعد في كل بيت';
export const STORE_AUDIENCE_SLOGAN = 'لكل عروسة وست بيت';
export const STORE_LOGO_SRC = resolveAssetUrl(
  '/assets/aistudio/777260648_122118018213390883_1080704708304384421_n_06bc2ccb.jpg'
);
export const STORE_BANNER_SRC = resolveAssetUrl(
  '/assets/aistudio/780501143_122118191229390883_1094485105687436603_n_f2d2369a.jpg'
);
export const STORE_LOCATION = 'تلا، المنوفية';
export const STORE_ADDRESS = 'تلا - طريق تلا طنوب - بجوار مدرسة الثانوي بنات';
export const STORE_WHATSAPP_DISPLAY = '01011145124';
export const STORE_WHATSAPP_INTL = '201011145124';
export const DELIVERY_FEE_NOTICE = 'يتم تحديد قيمة التوصيل من خلال التواصل';
export const PRIVATE_PRICE_LABEL = 'السعر خاص عبر واتساب';

export function normalizeSearchText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\s+/g, ' ');
}

export function formatEGP(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) {
    return PRIVATE_PRICE_LABEL;
  }
  return `${Math.round(amount).toLocaleString('en-US')} ج.م`;
}

export function getDiscountPercent(product: Product): number | null {
  if (
    product.price === null ||
    !product.originalPrice ||
    product.originalPrice <= product.price
  ) {
    return null;
  }
  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
}

export function matchesProductQuery(product: Product, rawQuery: string): boolean {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return true;

  const compactQuery = normalizedQuery.replace(/[-\s]/g, '');
  const compactCode = product.code.toLowerCase().replace(/[-\s]/g, '');

  if (
    product.code.toLowerCase().includes(normalizedQuery) ||
    compactCode.includes(compactQuery)
  ) {
    return true;
  }

  const searchableHaystack = normalizeSearchText(
    `${product.name} ${product.brand} ${product.description} ${product.code} ${product.specs
      .map((s) => `${s.label} ${s.value}`)
      .join(' ')}`
  );

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  return tokens.every((token) => searchableHaystack.includes(token));
}

export function filterAndSortProducts(
  products: Product[],
  filters: FilterState,
  favoriteIds: string[] = []
): Product[] {
  const favoriteSet = new Set(favoriteIds);
  const isDirectCodeLookup = /^(?:qs|bb)-?[a-z]{2}/i.test(filters.searchQuery.trim());

  const filtered = products.filter((product) => {
    if (
      !isDirectCodeLookup &&
      filters.department !== 'all' &&
      product.department !== filters.department
    ) {
      return false;
    }
    if (filters.favoritesOnly && !favoriteSet.has(product.id)) {
      return false;
    }
    if (!matchesProductQuery(product, filters.searchQuery)) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
      break;
    case 'rating':
      sorted.sort(
        (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
      );
      break;
    case 'bestseller':
    default:
      sorted.sort((a, b) => {
        const bestDiff =
          Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller));
        if (bestDiff !== 0) return bestDiff;
        return b.reviewCount - a.reviewCount;
      });
      break;
  }

  return sorted;
}

export function countByDepartment(
  products: Product[]
): Record<DepartmentId | 'all', number> {
  const counts: Record<DepartmentId | 'all', number> = {
    all: products.length,
    'kitchen-sets': 0,
    nish: 0,
    glassware: 0,
    ceramics: 0,
    gallery: 0,
    mattresses: 0,
    plastics: 0,
    'kitchen-tools': 0,
    metals: 0,
    'small-appliances': 0,
  };
  for (const product of products) {
    counts[product.department] += 1;
  }
  return counts;
}

export function addItemToCart(
  cart: CartItem[],
  product: Product,
  variant: string,
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const selectedVariant = variant || product.variants[0] || 'الافتراضي';
  const existingIndex = cart.findIndex(
    (item) => item.product.id === product.id && item.variant === selectedVariant
  );

  if (existingIndex === -1) {
    return [...cart, { product, variant: selectedVariant, quantity: safeQty }];
  }

  return cart.map((item, idx) =>
    idx === existingIndex
      ? { ...item, quantity: item.quantity + safeQty }
      : item
  );
}

export function updateCartItemQuantity(
  cart: CartItem[],
  productId: string,
  variant: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return removeItemFromCart(cart, productId, variant);
  }
  return cart.map((item) =>
    item.product.id === productId && item.variant === variant
      ? { ...item, quantity: Math.floor(nextQuantity) }
      : item
  );
}

export function removeItemFromCart(
  cart: CartItem[],
  productId: string,
  variant: string
): CartItem[] {
  return cart.filter(
    (item) => !(item.product.id === productId && item.variant === variant)
  );
}

export function calculateCartSummary(
  cart: CartItem[],
  deliveryMethod: 'delivery' | 'pickup' = 'delivery'
): CartSummary {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.quantity,
    0
  );
  const unpricedItemCount = cart.reduce(
    (sum, item) => sum + (item.product.price === null ? item.quantity : 0),
    0
  );
  const deliveryLabel =
    deliveryMethod === 'pickup' ? 'استلام من المعرض' : DELIVERY_FEE_NOTICE;

  if (itemCount === 0) {
    return {
      itemCount: 0,
      subtotal: 0,
      unpricedItemCount: 0,
      deliveryMethod,
      deliveryLabel,
      total: 0,
    };
  }

  return {
    itemCount,
    subtotal,
    unpricedItemCount,
    deliveryMethod,
    deliveryLabel,
    total: subtotal,
  };
}

export function validateCustomerOrder(
  info: CustomerOrderInfo
): CustomerOrderErrors {
  const errors: CustomerOrderErrors = {};
  const trimmedName = info.fullName.trim();
  const cleanedPhone = info.phone.replace(/[\s\-()]/g, '');
  const trimmedAddress = info.address.trim();

  if (trimmedName.length < 3) {
    errors.fullName = 'يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).';
  }

  if (!/^(?:\+?20)?0?1[0125]\d{8}$/.test(cleanedPhone)) {
    errors.phone = 'يرجى إدخال رقم موبايل مصري صحيح (مثل 010 أو 012).';
  }

  if (info.deliveryMethod === 'delivery' && trimmedAddress.length < 5) {
    errors.address = 'يرجى إدخال عنوان التوصيل بالتفصيل (المدينة / القرية والشارع).';
  }

  return errors;
}

export function generateOrderReference(now = new Date()): string {
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const suffix = String(
    (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) % 9000 +
      1000
  );
  return `QS-${yy}${mm}${dd}-${suffix}`;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  summary: CartSummary,
  customer: CustomerOrderInfo,
  orderRef?: string
): string {
  const lines: string[] = [
    `السلام عليكم، طلب جديد من متجر ${STORE_NAME} (${STORE_LOCATION})`,
  ];

  if (orderRef) {
    lines.push(`رقم الطلب: ${orderRef}`);
  }

  lines.push('');
  lines.push('المنتجات المطلوبة:');

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}) [${item.product.code}] ${item.product.name} — (${item.variant}) × ${item.quantity}`
    );
  });

  lines.push('');
  lines.push(`إجمالي عدد القطع: ${summary.itemCount} قطعة`);
  lines.push('الأسعار: خاصة وتُحدد عبر واتساب (برجاء توضيح السعر والإجمالي)');
  lines.push(
    customer.deliveryMethod === 'pickup'
      ? `الاستلام: استلام مباشر من المعرض (${STORE_ADDRESS})`
      : `التوصيل: ${DELIVERY_FEE_NOTICE}`
  );

  lines.push('');
  lines.push('بيانات العميل:');
  lines.push(`الاسم: ${customer.fullName.trim()}`);
  lines.push(`الموبايل: ${customer.phone.trim()}`);
  if (customer.deliveryMethod === 'delivery' && customer.address.trim()) {
    lines.push(`العنوان: ${customer.address.trim()}`);
  }
  if (customer.notes.trim()) {
    lines.push(`ملاحظات: ${customer.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildDirectProductWhatsAppMessage(
  product: Product,
  variant: string,
  quantity = 1
): string {
  const safeQty = Math.max(1, Math.floor(quantity));
  const selectedVariant = variant || product.variants[0] || 'الافتراضي';

  return [
    `السلام عليكم، أرغب في معرفة السعر الخاص وطلب المنتج التالي من ${STORE_NAME} (${STORE_LOCATION}):`,
    `كود المنتج: ${product.code}`,
    `اسم المنتج: ${product.name}`,
    `المقاس / الاختيار: ${selectedVariant}`,
    `الكمية: ${safeQty}`,
    'برجاء توضيح السعر وتأكيد التوفر وتفاصيل التوصيل.',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}
