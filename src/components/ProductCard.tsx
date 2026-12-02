import { Check, Copy, Heart, MessageCircle, ShoppingCart } from 'lucide-react';
import { DEPARTMENTS } from '../data/catalog';
import { Product } from '../types/store';
import {
  buildDirectProductWhatsAppMessage,
  buildWhatsAppUrl,
  PRIVATE_PRICE_LABEL,
} from '../utils/storeLogic';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  copiedCode: string | null;
  onCopyCode: (code: string) => void;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  copiedCode,
  onCopyCode,
  onToggleFavorite,
  onAddToCart,
  onOpenDetails,
}: ProductCardProps) {
  const departmentName =
    DEPARTMENTS.find((d) => d.id === product.department)?.nameAr ?? '';
  const isCopied = copiedCode === product.code;
  const priceInquiryUrl = buildWhatsAppUrl(
    buildDirectProductWhatsAppMessage(
      product,
      product.variants[0] ?? 'الافتراضي',
      1
    )
  );

  return (
    <article
      data-testid={`product-card-${product.code}`}
      className="group bg-white border border-[#E5E7EB] hover:border-[#C88A1E]/60 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
    >
      {/* Clean Studio Product Showcase (1:1 uncropped original product) */}
      <div className="relative aspect-square w-full overflow-hidden bg-white border-b border-[#F1F2F4]">
        <button
          type="button"
          onClick={() => onOpenDetails(product)}
          aria-label={`عرض تفاصيل ${product.name} كود ${product.code}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C88A1E]"
        >
          <ProductImage
            image={product.image}
            code={product.code}
            className="w-full h-full"
          />
        </button>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFavorite
              ? `إزالة ${product.name} من المفضلة`
              : `إضافة ${product.name} إلى المفضلة`
          }
          aria-pressed={isFavorite}
          className={`absolute top-2.5 left-2.5 w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer border ${
            isFavorite
              ? 'bg-[#131921] border-[#131921] text-[#F3C15C]'
              : 'bg-white/95 border-[#E5E7EB] text-[#4B5563] hover:text-[#111827] hover:border-[#131921]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isFavorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Product Body (Uniform Field Order, tuned for 5-column desktop grid) */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2.5">
        <div className="space-y-1.5">
          {/* Metadata Line: Department · Code + Copy affordance */}
          <div className="flex items-center justify-between gap-1.5 text-[11px] text-[#6B7280]">
            <span className="font-semibold text-[#B47612] truncate">
              {departmentName}
            </span>

            <button
              type="button"
              onClick={() => onCopyCode(product.code)}
              aria-label={`نسخ كود المنتج ${product.code}`}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#131921] hover:text-[#B47612] transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
              title="اضغط لنسخ كود المنتج"
            >
              <span>{product.code}</span>
              {isCopied ? (
                <Check className="w-3 h-3 text-[#15803D]" aria-hidden="true" />
              ) : (
                <Copy className="w-3 h-3 text-[#9CA3AF]" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Product Title */}
          <h3 className="font-display text-sm font-bold text-[#111827] leading-snug line-clamp-2 min-h-[2.5rem]">
            <button
              type="button"
              onClick={() => onOpenDetails(product)}
              className="text-right hover:text-[#B47612] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {product.name}
            </button>
          </h3>
        </div>

        {/* Private WhatsApp Price Baseline & Actions */}
        <div className="pt-2.5 border-t border-[#F1F2F4] space-y-2.5">
          <div className="flex items-center justify-between gap-1.5 min-h-[1.5rem]">
            <a
              href={priceInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`السعر خاص عبر واتساب لمنتج ${product.name}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] hover:text-[#166534] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{PRIVATE_PRICE_LABEL}</span>
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              aria-label={`أضف ${product.name} إلى السلة`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 min-h-[38px] rounded-lg bg-[#131921] hover:bg-[#1F2937] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingCart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>أضف للطلب</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDetails(product)}
              aria-label={`معاينة وطلب ${product.name}`}
              className="px-2.5 py-2 min-h-[38px] rounded-lg border border-[#D1D5DB] hover:border-[#131921] text-[#111827] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              التفاصيل
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
