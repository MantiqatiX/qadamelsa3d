import { Download, ShoppingBag, UserPlus } from 'lucide-react';
import { STORE_LOGO_SRC, STORE_SHORT_NAME } from '../utils/storeLogic';

interface HeaderProps {
  cartCount: number;
  isAppInstalled: boolean;
  onOpenCart: () => void;
  onInstallApp: () => void;
  onOpenInvite: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectAllDepartments: () => void;
}

export function Header({
  cartCount,
  isAppInstalled,
  onOpenCart,
  onInstallApp,
  onOpenInvite,
  onNavigateSection,
  onSelectAllDepartments,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#131921] text-white border-b border-white/10">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand logo & wordmark (single line) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectAllDepartments();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white hover:text-[#F3C15C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C15C] rounded"
        >
          <img
            src={STORE_LOGO_SRC}
            alt={`شعار ${STORE_SHORT_NAME}`}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-cover border border-[#F3C15C]/40 shrink-0"
          />
          <span>{STORE_SHORT_NAME}</span>
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#E5E7EB]"
        >
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('catalog');
            }}
            className="py-1 border-b-2 border-transparent hover:border-[#F3C15C] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            الأقسام
          </a>
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              onSelectAllDepartments();
              onNavigateSection('catalog');
            }}
            className="py-1 border-b-2 border-transparent hover:border-[#F3C15C] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            المنتجات
          </a>
          <a
            href="#showroom"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('showroom');
            }}
            className="py-1 border-b-2 border-transparent hover:border-[#F3C15C] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            عن المعرض
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('contact');
            }}
            className="py-1 border-b-2 border-transparent hover:border-[#F3C15C] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            تواصل معنا
          </a>
        </nav>

        {/* Zone 3: Install App, Invite Friends & Primary Cart CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {!isAppInstalled && (
            <button
              type="button"
              onClick={onInstallApp}
              data-testid="header-install-btn"
              aria-label="تثبيت البرنامج على جهازك"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 min-h-[38px] sm:min-h-[40px] rounded-lg border border-[#F3C15C]/50 bg-white/5 hover:bg-white/15 text-[#F3C15C] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C15C]"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">تثبيت البرنامج</span>
              <span className="sm:hidden">تثبيت</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenInvite}
            data-testid="header-invite-btn"
            aria-label="دعوة الأصدقاء عبر واتساب وماسنجر وتليجرام وتيك توك"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 min-h-[38px] sm:min-h-[40px] rounded-lg border border-white/20 hover:border-white/45 bg-white/5 hover:bg-white/15 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <UserPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">دعوة الأصدقاء</span>
            <span className="sm:hidden">دعوة</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`فتح سلة المشتريات، تحتوي على ${cartCount} منتج`}
            className="inline-flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-4 py-2 min-h-[38px] sm:min-h-[40px] rounded-lg bg-[#C88A1E] hover:bg-[#B47612] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">السلة</span>
            <span
              data-testid="header-cart-count"
              className="font-mono text-xs tabular-nums bg-[#131921]/30 px-1.5 py-0.5 rounded"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
