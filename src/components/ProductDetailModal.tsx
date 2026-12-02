import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/catalog';
import { Product } from '../types/store';
import {
  buildDirectProductWhatsAppMessage,
  buildWhatsAppUrl,
  PRIVATE_PRICE_LABEL,
} from '../utils/storeLogic';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  isFavorite: boolean;
  copiedCode: string | null;
  onClose: () => void;
  onCopyCode: (code: string) => void;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, variant: string, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  isFavorite,
  copiedCode,
  onClose,
  onCopyCode,
  onToggleFavorite,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? 'الافتراضي');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const departmentName =
    DEPARTMENTS.find((d) => d.id === product.department)?.nameAr ?? '';
  const directMessage = buildDirectProductWhatsAppMessage(
    product,
    selectedVariant,
    quantity
  );
  const directWhatsAppUrl = buildWhatsAppUrl(directMessage);
  const isCopied = copiedCode === product.code;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#131921]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl border border-[#E5E7EB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-[#E5E7EB] px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#6B7280] min-w-0">
            <span className="font-semibold text-[#111827] whitespace-nowrap">
              {departmentName}
            </span>
            <span aria-hidden="true">/</span>
            <span className="font-mono font-semibold text-[#131921] tabular-nums whitespace-nowrap">
              كود {product.code}
            </span>
            <button
              type="button"
              onClick={() => onCopyCode(product.code)}
              aria-label={`نسخ كود المنتج ${product.code}`}
              className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] cursor-pointer whitespace-nowrap"
            >
              {isCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                  <span className="text-[#15803D]">تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>نسخ الكود</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل المنتج"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Two-Column Contiguous Purchase Module */}
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Visual & Specifications Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E5E7EB] bg-white">
              <ProductImage
                image={product.image}
                code={product.code}
                hoverZoom={false}
                paddingClass="p-5"
                className="w-full h-full"
              />
            </div>

            {/* Technical Specifications Table */}
            <div className="border-t border-[#E5E7EB] pt-4">
              <h3 className="font-display text-sm font-bold text-[#111827] mb-2">
                المواصفات الفنية
              </h3>
              <dl className="divide-y divide-[#F1F2F4] text-xs sm:text-sm">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2 flex items-start justify-between gap-4"
                  >
                    <dt className="text-[#6B7280] shrink-0">{spec.label}</dt>
                    <dd className="font-medium text-[#111827] text-left tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                  <span>{product.brand}</span>
                  <div className="flex items-center gap-1">
                    <Star
                      className="w-4 h-4 text-[#C88A1E] fill-[#C88A1E]"
                      aria-hidden="true"
                    />
                    <span className="font-bold text-[#111827] tabular-nums">
                      {product.rating.toFixed(1)}
                    </span>
                    <span className="tabular-nums">
                      ({product.reviewCount} تقييم)
                    </span>
                  </div>
                </div>

                <h2
                  id="pdp-modal-title"
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#111827] leading-snug"
                >
                  {product.name}
                </h2>
              </div>

              {/* Private Price Row */}
              <div className="py-3 border-y border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-[#15803D]">
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-display text-lg sm:text-xl font-extrabold">
                    {PRIVATE_PRICE_LABEL}
                  </span>
                </div>
                <div className="text-sm font-semibold text-[#15803D]">
                  {product.inStock ? 'متوفر بالمعرض' : 'غير متوفر حالياً'}
                </div>
              </div>

              <p className="text-sm text-[#4B5563] leading-relaxed">
                {product.description}
              </p>

              {/* Variant Selector */}
              <div className="space-y-2">
                <span className="block text-sm font-bold text-[#111827]">
                  المقاس / الاختيار:
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#131921] border-[#131921] text-white'
                            : 'bg-white border-[#D1D5DB] text-[#374151] hover:border-[#131921]'
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-bold text-[#111827]">الكمية:</span>
                <div className="inline-flex items-center border border-[#D1D5DB] rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="تقليل الكمية"
                    className="w-10 h-10 flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span
                    data-testid="pdp-quantity"
                    className="w-12 text-center font-mono text-sm font-bold text-[#111827] tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="زيادة الكمية"
                    className="w-10 h-10 flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Trust Notes */}
              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-3.5 space-y-2 text-xs sm:text-sm text-[#374151]">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="w-4 h-4 text-[#B47612] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{product.warranty}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck
                    className="w-4 h-4 text-[#B47612] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    توصيل سريع داخل تلا وجميع مراكز المنوفية أو استلام من المعرض
                  </span>
                </div>
              </div>
            </div>

            {/* Primary & Direct WhatsApp Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedVariant, quantity);
                    onClose();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#131921] hover:bg-[#1F2937] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{`أضف إلى قائمة الطلب (× ${quantity})`}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(product.id)}
                  aria-label={
                    isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'
                  }
                  aria-pressed={isFavorite}
                  className={`w-12 h-[46px] rounded-lg border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    isFavorite
                      ? 'bg-[#131921] border-[#131921] text-[#F3C15C]'
                      : 'border-[#D1D5DB] text-[#374151] hover:border-[#131921]'
                  }`}
                >
                  <Heart
                    className="w-5 h-5"
                    fill={isFavorite ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="pdp-direct-whatsapp"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>اسأل عن السعر واطلب عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
