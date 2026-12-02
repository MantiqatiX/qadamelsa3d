import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  CustomerOrderErrors,
  CustomerOrderInfo,
  OrderReceipt,
} from '../types/store';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartSummary,
  generateOrderReference,
  STORE_ADDRESS,
  STORE_NAME,
  STORE_WHATSAPP_DISPLAY,
  validateCustomerOrder,
} from '../utils/storeLogic';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, nextQty: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onClearCart: () => void;
}

const INITIAL_CUSTOMER: CustomerOrderInfo = {
  fullName: '',
  phone: '',
  address: '',
  deliveryMethod: 'delivery',
  notes: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customer, setCustomer] = useState<CustomerOrderInfo>(INITIAL_CUSTOMER);
  const [errors, setErrors] = useState<CustomerOrderErrors>({});
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const summary = calculateCartSummary(items, customer.deliveryMethod);

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateCustomerOrder(customer);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const reference = generateOrderReference();
    const messageText = buildWhatsAppOrderMessage(
      items,
      summary,
      customer,
      reference
    );
    const whatsappUrl = buildWhatsAppUrl(messageText);

    setReceipt({
      reference,
      createdAt: new Date().toLocaleString('ar-EG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      items: [...items],
      summary,
      customer: { ...customer },
      whatsappUrl,
      messageText,
    });
    onClearCart();
  };

  const handleCopyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedReceipt(true);
      setTimeout(() => setCopiedReceipt(false), 2000);
    } catch {
      setCopiedReceipt(false);
    }
  };

  const handleStartNewOrder = () => {
    setReceipt(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#131921]/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full flex flex-col shadow-2xl border-r border-[#E5E7EB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between gap-4 bg-[#131921] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F3C15C]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-lg font-bold"
            >
              {receipt
                ? 'تم تجهيز طلبك للإرسال'
                : `سلة المشتريات (${summary.itemCount})`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق سلة المشتريات"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {receipt ? (
            /* Post-Order Confirmation Receipt with Direct WhatsApp Link */
            <div data-testid="order-receipt" className="space-y-5">
              <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
                <div className="flex items-center gap-2 text-[#15803D] font-display font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>تم تجهيز الفاتورة برقم {receipt.reference}</span>
                </div>
                <p className="text-sm text-[#166534] leading-relaxed">
                  اضغط على زر واتساب بالأسفل لإرسال تفاصيل الطلب والأكواد مباشرة
                  إلى مبيعات {STORE_NAME} على الرقم{' '}
                  <span className="font-mono font-bold tabular-nums">
                    {STORE_WHATSAPP_DISPLAY}
                  </span>
                  .
                </p>
              </div>

              <a
                href={receipt.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="receipt-whatsapp-link"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>إرسال الطلب الآن عبر واتساب</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopyMessage(receipt.messageText)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#D1D5DB] hover:border-[#131921] text-[#111827] text-sm font-semibold transition-colors cursor-pointer"
              >
                {copiedReceipt ? (
                  <>
                    <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                    <span className="text-[#15803D]">تم نسخ نص الطلب</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>نسخ ملخص الطلب لإرساله يدوياً</span>
                  </>
                )}
              </button>

              <div className="border border-[#E5E7EB] rounded-xl p-4 space-y-3 text-sm">
                <div className="flex items-center justify-between text-xs text-[#6B7280] pb-2 border-b border-[#F1F2F4]">
                  <span>ملخص الفاتورة</span>
                  <span className="font-mono tabular-nums">{receipt.reference}</span>
                </div>
                <ul className="space-y-2.5">
                  {receipt.items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.variant}`}
                      className="flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-[#111827]">
                          {item.product.name}
                        </div>
                        <div className="text-xs text-[#6B7280]">
                          <span className="font-mono font-semibold text-[#131921]">
                            {item.product.code}
                          </span>
                          <span aria-hidden="true"> · </span>
                          <span>{item.variant}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums">× {item.quantity}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#15803D] whitespace-nowrap">
                        خاص عبر واتساب
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-[#E5E7EB] space-y-1.5">
                  <div className="flex justify-between text-[#4B5563]">
                    <span>إجمالي عدد القطع</span>
                    <span className="font-bold text-[#111827] tabular-nums">
                      {receipt.summary.itemCount} قطعة
                    </span>
                  </div>
                  <div className="flex justify-between text-[#4B5563]">
                    <span>الأسعار</span>
                    <span className="font-display text-sm font-extrabold text-[#15803D]">
                      خاصة وتُحدد عبر واتساب
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#6B7280]">
                    <span>
                      {receipt.customer.deliveryMethod === 'pickup'
                        ? 'الاستلام'
                        : 'قيمة التوصيل'}
                    </span>
                    <span className="font-semibold text-[#B47612]">
                      {receipt.customer.deliveryMethod === 'pickup'
                        ? 'استلام مباشر من المعرض'
                        : 'تُحدد عند التواصل'}
                    </span>
                  </div>
                  <div className="text-xs text-[#6B7280]">
                    العميل: {receipt.customer.fullName} · {receipt.customer.phone}
                  </div>
                  {receipt.customer.deliveryMethod === 'delivery' && (
                    <div className="text-xs text-[#6B7280]">
                      العنوان: {receipt.customer.address}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartNewOrder}
                className="w-full py-2.5 text-sm font-bold text-[#4B5563] hover:text-[#111827] cursor-pointer"
              >
                متابعة التسوق في المعرض
              </button>
            </div>
          ) : items.length === 0 ? (
            /* Empty Cart State */
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-xl bg-[#F3F4F6] flex items-center justify-center text-[#9CA3AF]">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-[#111827]">
                  السلة فارغة حالياً
                </h3>
                <p className="text-sm text-[#6B7280] max-w-xs mx-auto">
                  تصفح أقسام {STORE_NAME} وأضف المنتجات المطلوبة لإرسال طلبك
                  بأكوادها مباشرة عبر واتساب.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-[#131921] text-white text-sm font-bold hover:bg-[#1F2937] cursor-pointer"
              >
                تصفح المنتجات
              </button>
            </div>
          ) : (
            /* Active Cart Items + Validated WhatsApp Checkout Form */
            <>
              {/* Delivery Policy Note */}
              <div className="p-3.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-xs sm:text-sm text-[#374151]">
                {customer.deliveryMethod === 'pickup' ? (
                  <p className="font-medium text-[#111827]">
                    الاستلام المباشر متاح من {STORE_NAME} ({STORE_ADDRESS}) خلال مواعيد العمل اليومية.
                  </p>
                ) : (
                  <p className="font-medium text-[#374151]">
                    يتم تحديد قيمة التوصيل من خلال التواصل عبر واتساب حسب العنوان ومكونات الطلب.
                  </p>
                )}
              </div>

              {/* Cart Items List */}
              <ul className="divide-y divide-[#E5E7EB]">
                {items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.variant}`}
                    className="py-4 first:pt-0 flex gap-3.5"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden border border-[#E5E7EB] bg-white shrink-0">
                      <ProductImage
                        image={item.product.image}
                        code={item.product.code}
                        hoverZoom={false}
                        paddingClass="p-1.5"
                        className="w-full h-full"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-[#111827] leading-snug line-clamp-2">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            onRemoveItem(item.product.id, item.variant)
                          }
                          aria-label={`حذف ${item.product.name} من السلة`}
                          className="p-1.5 text-[#9CA3AF] hover:text-[#DC2626] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-xs text-[#6B7280] flex flex-wrap items-center gap-1.5">
                        <span className="font-mono font-semibold text-[#131921] tabular-nums">
                          {item.product.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.variant}</span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="inline-flex items-center border border-[#D1D5DB] rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.variant,
                                item.quantity - 1
                              )
                            }
                            aria-label={`تقليل كمية ${item.product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span
                            data-testid={`cart-qty-${item.product.code}`}
                            className="w-9 text-center font-mono text-xs font-bold text-[#111827] tabular-nums"
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.variant,
                                item.quantity + 1
                              )
                            }
                            aria-label={`زيادة كمية ${item.product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-xs font-bold text-[#15803D] whitespace-nowrap">
                          خاص عبر واتساب
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals Summary */}
              <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-2 text-sm">
                <div className="flex justify-between text-[#4B5563]">
                  <span>عدد القطع المطلوبة</span>
                  <span
                    data-testid="cart-subtotal"
                    className="font-bold text-[#111827] tabular-nums"
                  >
                    {summary.itemCount} قطعة
                  </span>
                </div>
                <div className="flex justify-between text-[#4B5563]">
                  <span>تسعير المنتجات</span>
                  <span
                    data-testid="cart-total"
                    className="font-bold text-[#15803D]"
                  >
                    خاص عبر واتساب
                  </span>
                </div>
                <div className="flex justify-between text-[#4B5563]">
                  <span>
                    {customer.deliveryMethod === 'pickup'
                      ? 'طريقة الاستلام'
                      : 'قيمة التوصيل'}
                  </span>
                  <span
                    data-testid="cart-delivery-label"
                    className="font-bold text-[#B47612]"
                  >
                    {customer.deliveryMethod === 'pickup'
                      ? 'استلام من المعرض'
                      : 'تُحدد عند التواصل'}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E5E7EB]">
                  <p className="text-xs text-[#6B7280]">
                    يتم إرسال أكواد المنتجات المطلوبة عبر واتساب لتوضيح الأسعار الخاصة وتأكيد{' '}
                    {customer.deliveryMethod === 'pickup'
                      ? 'موعد الاستلام من المعرض.'
                      : 'قيمة وموعد التوصيل.'}
                  </p>
                </div>
              </div>

              {/* Customer Details Form for WhatsApp Ordering */}
              <form
                id="whatsapp-checkout-form"
                onSubmit={handleConfirmOrder}
                noValidate
                className="space-y-4 border-t border-[#E5E7EB] pt-5"
              >
                <h3 className="font-display text-base font-bold text-[#111827]">
                  بيانات تأكيد الطلب عبر واتساب
                </h3>

                {/* Delivery Method Segmented Control */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#F3F4F6] rounded-lg">
                  <button
                    type="button"
                    onClick={() =>
                      setCustomer((prev) => ({
                        ...prev,
                        deliveryMethod: 'delivery',
                      }))
                    }
                    className={`py-2 px-3 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      customer.deliveryMethod === 'delivery'
                        ? 'bg-white text-[#111827] shadow-sm'
                        : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    توصيل للمنزل
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomer((prev) => ({
                        ...prev,
                        deliveryMethod: 'pickup',
                      }));
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    className={`py-2 px-3 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      customer.deliveryMethod === 'pickup'
                        ? 'bg-white text-[#111827] shadow-sm'
                        : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    استلام من المعرض
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-bold text-[#374151] mb-1.5"
                  >
                    الاسم بالكامل <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customer.fullName}
                    onChange={(e) => {
                      setCustomer((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }));
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="مثال: أحمد محمود محمد"
                    className={`w-full h-11 px-3.5 rounded-lg border text-sm text-[#111827] focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                        : 'border-[#D1D5DB] focus:border-[#C88A1E] focus:ring-[#C88A1E]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      role="alert"
                      className="text-xs text-[#DC2626] mt-1 font-medium"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-bold text-[#374151] mb-1.5"
                  >
                    رقم الموبايل (واتساب / اتصال){' '}
                    <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={customer.phone}
                    onChange={(e) => {
                      setCustomer((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="01XXXXXXXXX"
                    className={`w-full h-11 px-3.5 rounded-lg border text-sm text-right font-mono text-[#111827] focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                        : 'border-[#D1D5DB] focus:border-[#C88A1E] focus:ring-[#C88A1E]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      role="alert"
                      className="text-xs text-[#DC2626] mt-1 font-medium"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                {customer.deliveryMethod === 'delivery' && (
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-bold text-[#374151] mb-1.5"
                    >
                      العنوان بالتفصيل (تلا / المنوفية){' '}
                      <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      required
                      value={customer.address}
                      onChange={(e) => {
                        setCustomer((prev) => ({
                          ...prev,
                          address: e.target.value,
                        }));
                        if (errors.address) {
                          setErrors((prev) => ({ ...prev, address: undefined }));
                        }
                      }}
                      placeholder="مثال: تلا - طريق تلا طنوب - بجوار ..."
                      className={`w-full h-11 px-3.5 rounded-lg border text-sm text-[#111827] focus:outline-none focus:ring-2 ${
                        errors.address
                          ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                          : 'border-[#D1D5DB] focus:border-[#C88A1E] focus:ring-[#C88A1E]/20'
                      }`}
                    />
                    {errors.address && (
                      <p
                        role="alert"
                        className="text-xs text-[#DC2626] mt-1 font-medium"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-bold text-[#374151] mb-1.5"
                  >
                    ملاحظات إضافية (اختياري)
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={customer.notes}
                    onChange={(e) =>
                      setCustomer((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="موعد التسليم المفضل أو أي تفاصيل عن الألوان..."
                    className="w-full p-3 rounded-lg border border-[#D1D5DB] text-sm text-[#111827] focus:outline-none focus:border-[#C88A1E] focus:ring-2 focus:ring-[#C88A1E]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>تجهيز وإرسال الطلب عبر واتساب</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
