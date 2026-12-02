import { ArrowDownLeft, MapPin, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  STORE_ADDRESS,
  STORE_AUDIENCE_SLOGAN,
  STORE_BANNER_SRC,
  STORE_LOCATION,
  STORE_LOGO_SRC,
  STORE_NAME,
  STORE_TAGLINE,
} from '../utils/storeLogic';

interface HeroSectionProps {
  onBrowseCatalog: () => void;
  totalProducts: number;
}

export function HeroSection({
  onBrowseCatalog,
  totalProducts,
}: HeroSectionProps) {
  const generalWhatsAppUrl = buildWhatsAppUrl(
    `السلام عليكم، أستفسر عن منتجات وأسعار ${STORE_NAME} (${STORE_ADDRESS}).`
  );

  return (
    <section
      id="top"
      className="bg-white border-b border-[#E5E7EB]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Editorial Showroom Introduction */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-1">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={STORE_LOGO_SRC}
                  alt={`شعار ${STORE_NAME}`}
                  className="w-12 h-12 rounded-xl object-cover border border-[#E5E7EB] shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#131921]">
                    <span>{STORE_NAME}</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">·</span>
                    <span className="font-medium text-[#6B7280]">{STORE_LOCATION}</span>
                  </p>
                  <p className="text-xs font-semibold text-[#B47612]">
                    {STORE_TAGLINE} · {STORE_AUDIENCE_SLOGAN}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-[#111827] leading-[1.22] text-balance">
                لكل عروسة وست بيت — تجهيز متكامل بكود لكل منتج
              </h1>

              <p className="text-base text-[#4B5563] leading-relaxed max-w-xl">
                أدوات المطبخ، الأدوات المنزلية، والهدايا ومستلزمات الجهاز عبر
                عشرة أقسام متكاملة: أطقم مطبخ، نيش، زجاج، خزفيات، جاليري، مراتب،
                بلاستيك، رفايع مطبخ، معادن، ورفايع كهرباء — مع تغليف هدايا مميز
                وطلب مباشر عبر واتساب.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onBrowseCatalog}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#131921] hover:bg-[#1F2937] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A1E]"
                >
                  <span>تصفح الأقسام والمنتجات</span>
                  <ArrowDownLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#15803D] text-[#15803D] hover:bg-[#15803D] hover:text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>تواصل عبر واتساب</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#E5E7EB] grid grid-cols-3 gap-4 text-right">
                <div>
                  <div className="font-display text-lg font-extrabold text-[#111827] tabular-nums">
                    10 أقسام
                  </div>
                  <div className="text-xs text-[#6B7280] mt-0.5">
                    تنوع كبير في المنتجات
                  </div>
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-[#111827] tabular-nums">
                    {totalProducts} منتج
                  </div>
                  <div className="text-xs text-[#6B7280] mt-0.5">
                    منتجات منتقاة بعناية
                  </div>
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-[#111827]">
                    تلا، المنوفية
                  </div>
                  <div className="text-xs text-[#6B7280] mt-0.5">
                    طريق تلا طنوب
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Official Showroom Banner Showcase */}
          <div className="lg:col-span-7 space-y-3">
            <div className="rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#131921] shadow-sm">
              <img
                src={STORE_BANNER_SRC}
                alt={`${STORE_NAME} — ${STORE_TAGLINE}، ${STORE_AUDIENCE_SLOGAN}، ${STORE_ADDRESS}`}
                className="w-full h-auto block"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-xs sm:text-sm text-[#374151]">
              <div className="flex items-center gap-2 font-semibold text-[#111827]">
                <MapPin className="w-4 h-4 text-[#B47612] shrink-0" aria-hidden="true" />
                <span>{STORE_ADDRESS}</span>
              </div>
              <span className="text-xs text-[#6B7280]">
                توصيل لتلا ومراكز المنوفية — تُحدد القيمة عند التواصل
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
