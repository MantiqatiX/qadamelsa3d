import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, PackageSearch } from 'lucide-react';
import { DEPARTMENTS, PRODUCTS } from './data/catalog';
import {
  CartItem,
  DepartmentId,
  FilterState,
  Product,
  SortOption,
} from './types/store';
import {
  addItemToCart,
  buildWhatsAppUrl,
  countByDepartment,
  filterAndSortProducts,
  removeItemFromCart,
  STORE_ADDRESS,
  STORE_NAME,
  updateCartItemQuantity,
} from './utils/storeLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SearchAndDepartmentBar } from './components/SearchAndDepartmentBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { ShowroomInfoSection } from './components/ShowroomInfoSection';
import { Footer } from './components/Footer';
import { PWAInstallModal } from './components/PWAInstallModal';
import { InviteFriendsModal } from './components/InviteFriendsModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { usePWAInstall } from './hooks/usePWAInstall';

const CART_STORAGE_KEY = 'beit_beitak_cart_v1';
const FAVORITES_STORAGE_KEY = 'beit_beitak_favorites_v1';

interface StoredCartEntry {
  productId: string;
  variant: string;
  quantity: number;
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredCartEntry[];
    if (!Array.isArray(parsed)) return [];
    const result: CartItem[] = [];
    for (const entry of parsed) {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (product && entry.quantity > 0) {
        result.push({
          product,
          variant: entry.variant || product.variants[0] || 'الافتراضي',
          quantity: Math.floor(entry.quantity),
        });
      }
    }
    return result;
  } catch {
    return [];
  }
}

function loadInitialFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

const DEFAULT_FILTERS: FilterState = {
  department: 'all',
  searchQuery: '',
  sortBy: 'bestseller',
  favoritesOnly: false,
};

const INITIAL_VISIBLE_COUNT = 25;

export default function App() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [visibleLimit, setVisibleLimit] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [favorites, setFavorites] = useState<string[]>(loadInitialFavorites);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const {
    isInstallable,
    isInstalled,
    isIOS,
    install: installPWA,
  } = usePWAInstall();

  useEffect(() => {
    setVisibleLimit(INITIAL_VISIBLE_COUNT);
  }, [filters.department, filters.searchQuery, filters.favoritesOnly, filters.sortBy]);

  useEffect(() => {
    try {
      const serialized: StoredCartEntry[] = cart.map((item) => ({
        productId: item.product.id,
        variant: item.variant,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [favorites]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const departmentCounts = useMemo(() => countByDepartment(PRODUCTS), []);

  const visibleProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters, favorites),
    [filters, favorites]
  );

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const activeDepartmentInfo = useMemo(
    () =>
      filters.department === 'all'
        ? null
        : DEPARTMENTS.find((d) => d.id === filters.department) ?? null,
    [filters.department]
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (
    product: Product,
    variant = product.variants[0] ?? 'الافتراضي',
    quantity = 1
  ) => {
    setCart((prev) => addItemToCart(prev, product, variant, quantity));
    showToast(`تمت إضافة (${product.code}) إلى السلة`);
  };

  const handleUpdateCartQuantity = (
    productId: string,
    variant: string,
    nextQty: number
  ) => {
    setCart((prev) =>
      updateCartItemQuantity(prev, productId, variant, nextQty)
    );
  };

  const handleRemoveCartItem = (productId: string, variant: string) => {
    setCart((prev) => removeItemFromCart(prev, productId, variant));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
    setCopiedCode(code);
    showToast(`تم نسخ كود المنتج ${code}`);
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 1800);
  };

  const handleDepartmentChange = (dept: DepartmentId | 'all') => {
    setFilters((prev) => ({
      ...prev,
      department: dept,
      favoritesOnly: false,
    }));
  };

  const handleFooterDepartmentSelect = (dept: DepartmentId) => {
    handleDepartmentChange(dept);
    scrollToSection('catalog');
  };

  const handleInstallAppClick = async () => {
    if (isInstallable) {
      const accepted = await installPWA();
      if (accepted) {
        showToast('تم تثبيت برنامج معرض قدم السعد بنجاح');
        return;
      }
    }
    setIsInstallModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111827]">
      <Header
        cartCount={totalCartCount}
        isAppInstalled={isInstalled}
        onOpenCart={() => setIsCartOpen(true)}
        onInstallApp={handleInstallAppClick}
        onOpenInvite={() => setIsInviteModalOpen(true)}
        onNavigateSection={scrollToSection}
        onSelectAllDepartments={() => setFilters(DEFAULT_FILTERS)}
      />

      <main className="flex-1">
        {/* Section 1: Architectural Showroom Hero */}
        <HeroSection
          onBrowseCatalog={() => scrollToSection('catalog')}
          totalProducts={PRODUCTS.length}
        />

        {/* Section 2: Amazon-style Search, 7-Department Filter Bar & Product Grid */}
        <section
          id="catalog"
          aria-label="كتالوج منتجات معرض قدم السعد"
          className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
                {activeDepartmentInfo
                  ? `قسم ${activeDepartmentInfo.nameAr}`
                  : 'تسوق حسب القسم أو كود المنتج'}
              </h2>
              <p className="text-sm text-[#4B5563] mt-1">
                {activeDepartmentInfo
                  ? activeDepartmentInfo.descriptionAr
                  : 'اختر القسم المناسب أو ابحث مباشرة باسم المنتج أو الكود الخاص به.'}
              </p>
            </div>
            {activeDepartmentInfo && (
              <span className="font-mono text-xs text-[#6B7280] tabular-nums whitespace-nowrap">
                بادئة أكواد القسم: {activeDepartmentInfo.codePrefix}
              </span>
            )}
          </div>

          <SearchAndDepartmentBar
            filters={filters}
            departmentCounts={departmentCounts}
            resultCount={visibleProducts.length}
            favoritesCount={favorites.length}
            onChangeDepartment={handleDepartmentChange}
            onChangeSearch={(searchQuery) =>
              setFilters((prev) => ({ ...prev, searchQuery }))
            }
            onChangeSort={(sortBy: SortOption) =>
              setFilters((prev) => ({ ...prev, sortBy }))
            }
            onToggleFavoritesOnly={() =>
              setFilters((prev) => ({
                ...prev,
                favoritesOnly: !prev.favoritesOnly,
              }))
            }
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          />

          {visibleProducts.length === 0 ? (
            <div className="bg-white border border-[#E5E7EB] rounded-xl py-16 px-6 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#F3F4F6] flex items-center justify-center text-[#9CA3AF]">
                <PackageSearch className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-[#111827]">
                  {activeDepartmentInfo && !filters.searchQuery.trim()
                    ? `تواصل معنا لمعرفة أحدث موديلات قسم ${activeDepartmentInfo.nameAr}`
                    : 'لا توجد منتجات مطابقة لبحثك'}
                </h3>
                <p className="text-sm text-[#6B7280] max-w-md mx-auto">
                  {activeDepartmentInfo && !filters.searchQuery.trim()
                    ? 'جاري إضافة صور الموديلات الجديدة لهذا القسم — يمكنك الاستفسار مباشرة عن التوفر والأسعار عبر واتساب المعرض.'
                    : 'تأكد من كتابة اسم المنتج أو الكود بشكل صحيح (مثل QS-NS-202 أو QS-EL-1005)، أو أعد عرض جميع الأقسام.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {activeDepartmentInfo && !filters.searchQuery.trim() && (
                  <a
                    href={buildWhatsAppUrl(
                      `السلام عليكم، أستفسر عن موديلات وأسعار قسم ${activeDepartmentInfo.nameAr} في ${STORE_NAME} (${STORE_ADDRESS}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>استفسر عبر واتساب</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="px-5 py-2.5 rounded-lg bg-[#131921] text-white text-sm font-bold hover:bg-[#1F2937] cursor-pointer"
                >
                  عرض جميع المنتجات
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div
                data-testid="product-grid"
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-5"
              >
                {visibleProducts.slice(0, visibleLimit).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favorites.includes(product.id)}
                    copiedCode={copiedCode}
                    onCopyCode={handleCopyCode}
                    onToggleFavorite={handleToggleFavorite}
                    onAddToCart={(prod) => handleAddToCart(prod)}
                    onOpenDetails={setSelectedProduct}
                  />
                ))}
              </div>

              {visibleProducts.length > visibleLimit && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleLimit((prev) => prev + INITIAL_VISIBLE_COUNT)
                    }
                    className="px-6 py-3 min-h-[44px] rounded-lg bg-[#131921] hover:bg-[#1F2937] text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    عرض المزيد ({visibleProducts.length - visibleLimit} منتج متبقي)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleLimit(visibleProducts.length)}
                    className="px-5 py-3 min-h-[44px] rounded-lg border border-[#D1D5DB] hover:border-[#131921] bg-white text-[#111827] text-sm font-bold transition-colors cursor-pointer"
                  >
                    عرض الكل ({visibleProducts.length})
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Section 3: Showroom Trust & Berket El-Sabaa Branch Details */}
        <ShowroomInfoSection />
      </main>

      {/* Section 4: Footer */}
      <Footer
        isAppInstalled={isInstalled}
        onSelectDepartment={handleFooterDepartmentSelect}
        onInstallApp={handleInstallAppClick}
        onOpenInvite={() => setIsInviteModalOpen(true)}
      />

      {/* Product Detail Contiguous Purchase Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isFavorite={
          selectedProduct ? favorites.includes(selectedProduct.id) : false
        }
        copiedCode={copiedCode}
        onClose={() => setSelectedProduct(null)}
        onCopyCode={handleCopyCode}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart & WhatsApp Order Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* PWA Install Modal (Native prompt + Android/iOS/Desktop guidance) */}
      <PWAInstallModal
        isOpen={isInstallModalOpen}
        isIOS={isIOS}
        isInstallable={isInstallable}
        onInstallNative={installPWA}
        onClose={() => setIsInstallModalOpen(false)}
      />

      {/* Invite Friends Modal (WhatsApp, Messenger, Telegram, TikTok) */}
      <InviteFriendsModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onNotify={showToast}
      />

      {/* Offline Connectivity Indicator */}
      <OfflineIndicator />

      {/* Subtle Non-Blocking Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#131921] text-white text-sm font-medium px-4 py-3 rounded-lg shadow-lg border border-white/10"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
