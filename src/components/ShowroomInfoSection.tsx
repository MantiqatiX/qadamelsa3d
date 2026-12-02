import {
  Award,
  Gift,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ThumbsUp,
  Truck,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  STORE_ADDRESS,
  STORE_AUDIENCE_SLOGAN,
  STORE_LOCATION,
  STORE_NAME,
  STORE_WHATSAPP_DISPLAY,
} from '../utils/storeLogic';

export function ShowroomInfoSection() {
  const consultationUrl = buildWhatsAppUrl(
    `السلام عليكم، أحتاج مساعدة في اختيار جهاز العروسة أو الهدايا من ${STORE_NAME} (${STORE_ADDRESS}).`
  );

  return (
    <section
      id="showroom"
      className="bg-white border-y border-[#E5E7EB] py-14 sm:py-16"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#B47612]">
              {STORE_NAME} · {STORE_LOCATION} · {STORE_AUDIENCE_SLOGAN}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827] text-balance">
              أدوات المطبخ والأدوات المنزلية والهدايا ومستلزمات الجهاز في تلا
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              تصفح المنتجات أونلاين وتعرّف على الكود والمواصفات، ثم اسأل عن
              السعر الخاص واطلبها مباشرة عبر واتساب أو شرّفنا في المعرض على
              العنوان:{' '}
              <strong className="font-bold text-[#111827]">{STORE_ADDRESS}</strong>{' '}
              لمعاينة الخامات والاستفادة من خدمة تغليف الهدايا المميزة.
            </p>
          </div>

          <a
            href={consultationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>استشارة تجهيز عرائس عبر واتساب</span>
          </a>
        </div>

        {/* 5 Banner Value Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-2">
            <ThumbsUp className="w-5 h-5 text-[#B47612]" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-[#111827]">
              ثقة وجودة تستحقها كل بيت
            </h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              خامات أصلية ومعاينة مباشرة لجميع الأقسام العشرة تحت سقف واحد.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-2">
            <Truck className="w-5 h-5 text-[#B47612]" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-[#111827]">
              تنوع كبير في المنتجات
            </h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              توصيل منظم لتلا ومراكز المنوفية، وتُحدد قيمة التوصيل من خلال
              التواصل.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-2">
            <Gift className="w-5 h-5 text-[#B47612]" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-[#111827]">
              تغليف هدايا مميز
            </h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              تجهيز وتغليف فاخر للهدايا ومستلزمات جهاز العروسة بأعلى عناية.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-2">
            <Award className="w-5 h-5 text-[#B47612]" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-[#111827]">
              جودة عالية وأسعار تنافسية
            </h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              أفضل قيمة مقابل السعر مع فاتورة واضحة بكود كل منتج وضمان معتمد.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-2">
            <ShieldCheck className="w-5 h-5 text-[#B47612]" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-[#111827]">
              منتجات منتقاة بعناية
            </h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              اختيارات دقيقة لكل عروسة وست بيت وطلب سريع عبر واتساب{' '}
              <span className="font-mono font-semibold text-[#111827] tabular-nums">
                {STORE_WHATSAPP_DISPLAY}
              </span>
              .
            </p>
          </div>
        </div>

        {/* Bridal & Invoice Gift Tiers (سعدك مع قدم السعد — هدية كسب) */}
        <div className="p-5 sm:p-6 rounded-xl bg-[#FDFBF7] border border-[#E6D5B8] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Gift className="w-5 h-5 text-[#B47612] shrink-0" aria-hidden="true" />
              <h3 className="font-display text-lg font-extrabold text-[#111827]">
                سعدك مع قدم السعد — هدايا الفواتير والجهاز
              </h3>
            </div>
            <span className="text-xs font-bold text-[#B47612]">
              كل ما تشتري أكتر هديتك أكبر
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { amount: '5,000 ج.م', gift: 'طبق فاكهة هدية' },
              { amount: '10,000 ج.م', gift: 'طقم صواني خشب' },
              { amount: '15,000 ج.م', gift: 'طقم صواني استيل' },
              { amount: '25,000 ج.م', gift: 'طقم سكاكين على حامل' },
              { amount: '50,000 ج.م', gift: 'خلاط 600 وات' },
              { amount: '75,000 ج.م', gift: 'شنطة معالق 86 ق + ميزان' },
            ].map((tier) => (
              <div
                key={tier.amount}
                className="p-3 rounded-lg bg-white border border-[#E5E7EB] space-y-1 text-right"
              >
                <div className="text-[11px] font-semibold text-[#6B7280]">
                  فاتورة بقيمة
                </div>
                <div className="font-display text-sm font-extrabold text-[#131921] tabular-nums">
                  {tier.amount}
                </div>
                <div className="text-xs font-bold text-[#B47612] leading-snug pt-0.5">
                  {tier.gift}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Exact Showroom Location Strip */}
        <div className="p-5 rounded-xl bg-[#131921] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#F3C15C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="font-display text-base font-bold">
                عنوان المعرض: {STORE_ADDRESS}
              </div>
              <p className="text-xs sm:text-sm text-[#D1D5DB] mt-0.5">
                محافظة المنوفية · مواعيد العمل يومياً من 10 صباحاً حتى 11 مساءً
              </p>
            </div>
          </div>
          <div className="text-xs sm:text-sm font-mono font-bold text-[#F3C15C] tabular-nums" dir="ltr">
            {STORE_WHATSAPP_DISPLAY}
          </div>
        </div>
      </div>
    </section>
  );
}
