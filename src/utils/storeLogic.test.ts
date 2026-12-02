import test from 'node:test';
import assert from 'node:assert/strict';
import { DEPARTMENTS, PRODUCTS } from '../data/catalog';
import {
  addItemToCart,
  buildDirectProductWhatsAppMessage,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartSummary,
  countByDepartment,
  DELIVERY_FEE_NOTICE,
  filterAndSortProducts,
  matchesProductQuery,
  removeItemFromCart,
  STORE_ADDRESS,
  STORE_LOCATION,
  STORE_WHATSAPP_INTL,
  updateCartItemQuantity,
  validateCustomerOrder,
} from './storeLogic';

test('catalog contains 10 departments, 153 real products, unique codes, and all private WhatsApp prices', () => {
  assert.equal(DEPARTMENTS.length, 10);
  assert.equal(PRODUCTS.length, 153);
  const counts = countByDepartment(PRODUCTS);
  assert.equal(counts['kitchen-sets'] > 0, true);
  assert.equal(counts.nish > 0, true);
  assert.equal(counts.glassware > 0, true);
  assert.equal(counts.ceramics > 0, true);
  assert.equal(counts.gallery > 0, true);
  assert.equal(counts.plastics > 0, true);
  assert.equal(counts['kitchen-tools'] > 0, true);
  assert.equal(counts.metals > 0, true);
  assert.equal(counts['small-appliances'] > 0, true);

  assert.equal(
    PRODUCTS.every((p) => p.price === null),
    true
  );

  const codes = new Set(PRODUCTS.map((p) => p.code));
  assert.equal(codes.size, PRODUCTS.length);
});

test('search matches exact product code, compact code without dashes, and normalized Arabic text', () => {
  const thermos = PRODUCTS.find((p) => p.code === 'QS-NS-202')!;
  assert.equal(matchesProductQuery(thermos, 'QS-NS-202'), true);
  assert.equal(matchesProductQuery(thermos, 'qsns202'), true);
  assert.equal(matchesProductQuery(thermos, 'ترمس نيش'), true);
  assert.equal(matchesProductQuery(thermos, 'هاند بلندر'), false);
});

test('filterAndSortProducts filters by department and supports direct code lookup across departments', () => {
  const appliances = filterAndSortProducts(PRODUCTS, {
    department: 'small-appliances',
    searchQuery: '',
    sortBy: 'name-asc',
    favoritesOnly: false,
  });

  assert.equal(appliances.length >= 10, true);
  assert.equal(
    appliances.every((p) => p.department === 'small-appliances'),
    true
  );

  // Direct product code lookup finds item even when another department is selected
  const crossDeptCode = filterAndSortProducts(PRODUCTS, {
    department: 'plastics',
    searchQuery: 'QS-NS-202',
    sortBy: 'bestseller',
    favoritesOnly: false,
  });
  assert.equal(crossDeptCode.length, 1);
  assert.equal(crossDeptCode[0].code, 'QS-NS-202');
});

test('cart operations merge same product+variant and track quantities with private WhatsApp pricing', () => {
  const thermos = PRODUCTS.find((p) => p.code === 'QS-NS-202')!;
  const candles = PRODUCTS.find((p) => p.code === 'QS-GR-501')!;

  let cart = addItemToCart([], thermos, thermos.variants[0], 2);
  cart = addItemToCart(cart, thermos, thermos.variants[0], 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);

  const deliverySummary = calculateCartSummary(cart, 'delivery');
  assert.equal(deliverySummary.subtotal, 0);
  assert.equal(deliverySummary.total, 0);
  assert.equal(deliverySummary.unpricedItemCount, 3);
  assert.equal(deliverySummary.deliveryLabel, DELIVERY_FEE_NOTICE);

  cart = addItemToCart(cart, candles, candles.variants[0], 1);
  const mixedSummary = calculateCartSummary(cart, 'delivery');
  assert.equal(mixedSummary.unpricedItemCount, 4);
  assert.equal(mixedSummary.itemCount, 4);

  const pickupSummary = calculateCartSummary(cart, 'pickup');
  assert.equal(pickupSummary.deliveryLabel, 'استلام من المعرض');

  cart = updateCartItemQuantity(cart, thermos.id, thermos.variants[0], 0);
  assert.equal(cart.length, 1);
  cart = removeItemFromCart(cart, candles.id, candles.variants[0]);
  assert.equal(cart.length, 0);
});

test('customer checkout validation catches empty/invalid fields and accepts valid Egyptian phone', () => {
  const invalidErrors = validateCustomerOrder({
    fullName: 'أ',
    phone: '12345',
    address: '',
    deliveryMethod: 'delivery',
    notes: '',
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.address);

  const validPickupErrors = validateCustomerOrder({
    fullName: 'أحمد محمود علي',
    phone: '01011145124',
    address: '',
    deliveryMethod: 'pickup',
    notes: '',
  });
  assert.deepEqual(validPickupErrors, {});
});

test('WhatsApp order message and URL keep all prices private via WhatsApp with product codes and Tala address', () => {
  const handBlender = PRODUCTS.find((p) => p.code === 'QS-EL-1005')!;
  const candles = PRODUCTS.find((p) => p.code === 'QS-GR-501')!;
  let cart = addItemToCart([], handBlender, handBlender.variants[0], 1);
  cart = addItemToCart(cart, candles, candles.variants[0], 1);
  const summary = calculateCartSummary(cart, 'delivery');
  const message = buildWhatsAppOrderMessage(
    cart,
    summary,
    {
      fullName: 'محمد حسن',
      phone: '01099887766',
      address: 'تلا - طريق تلا طنوب',
      deliveryMethod: 'delivery',
      notes: 'التسليم بعد الساعة 5 مساءً',
    },
    'QS-261202-1042'
  );

  assert.equal(STORE_LOCATION, 'تلا، المنوفية');
  assert.equal(STORE_ADDRESS, 'تلا - طريق تلا طنوب - بجوار مدرسة الثانوي بنات');
  assert.equal(message.includes('معرض قدم السعد'), true);
  assert.equal(message.includes('تلا، المنوفية'), true);
  assert.equal(message.includes('بركة السبع'), false);
  assert.equal(message.includes('QS-EL-1005'), true);
  assert.equal(message.includes('QS-GR-501'), true);
  assert.equal(message.includes('خاصة وتُحدد عبر واتساب'), true);
  assert.equal(message.includes('ج.م'), false);
  assert.equal(message.includes('QS-261202-1042'), true);
  assert.equal(message.includes(DELIVERY_FEE_NOTICE), true);
  assert.equal(message.includes('مجاني'), false);

  const pickupMessage = buildWhatsAppOrderMessage(
    cart,
    calculateCartSummary(cart, 'pickup'),
    {
      fullName: 'محمد حسن',
      phone: '01099887766',
      address: '',
      deliveryMethod: 'pickup',
      notes: '',
    },
    'QS-261202-1043'
  );
  assert.equal(pickupMessage.includes(STORE_ADDRESS), true);

  const url = buildWhatsAppUrl(message);
  assert.equal(STORE_WHATSAPP_INTL, '201011145124');
  assert.equal(url.startsWith('https://wa.me/201011145124?text='), true);

  const directMsg = buildDirectProductWhatsAppMessage(
    handBlender,
    handBlender.variants[0],
    1
  );
  assert.equal(directMsg.includes('QS-EL-1005'), true);
  assert.equal(directMsg.includes('السعر الخاص'), true);
  assert.equal(directMsg.includes('ج.م'), false);
});
