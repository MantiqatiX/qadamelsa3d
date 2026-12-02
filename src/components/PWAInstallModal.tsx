import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Monitor,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import {
  STORE_LOGO_SRC,
  STORE_NAME,
  STORE_TAGLINE,
} from '../utils/storeLogic';

interface PWAInstallModalProps {
  isOpen: boolean;
  isIOS: boolean;
  isInstallable: boolean;
  onInstallNative: () => Promise<boolean>;
  onClose: () => void;
}

export function PWAInstallModal({
  isOpen,
  isIOS,
  isInstallable,
  onInstallNative,
  onClose,
}: PWAInstallModalProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#131921]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-testid="pwa-install-modal"
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#131921] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={STORE_LOGO_SRC}
              alt={`شعار ${STORE_NAME}`}
              className="w-10 h-10 rounded-lg object-cover border border-[#F3C15C]/40 shrink-0"
            />
            <div className="min-w-0">
              <h2
                id="pwa-install-modal-title"
                className="font-display text-base font-extrabold truncate"
              >
                تثبيت برنامج {STORE_NAME}
              </h2>
              <p className="text-xs text-[#F3C15C] truncate">{STORE_TAGLINE}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة التثبيت"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm text-[#374151]">
          <p className="leading-relaxed">
            ثبّت متجر {STORE_NAME} على شاشة هاتفك أو جهازك للوصول السريع إلى
            جميع الأقسام والمنتجات مثل أي تطبيق أصلي بدون الحاجة للمتصفح في كل
            مرة.
          </p>

          {isInstallable && (
            <button
              type="button"
              onClick={async () => {
                const accepted = await onInstallNative();
                if (accepted) onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#C88A1E] hover:bg-[#B47612] text-white font-bold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>تثبيت الآن بنقرة واحدة</span>
            </button>
          )}

          <div className="space-y-2.5">
            {isIOS ? (
              <div className="p-3.5 rounded-xl bg-[#FDFBF7] border border-[#E6D5B8] space-y-1.5">
                <div className="flex items-center gap-2 font-display font-bold text-[#111827]">
                  <Share className="w-4 h-4 text-[#B47612] shrink-0" aria-hidden="true" />
                  <span>التثبيت على آيفون وآيباد (Safari)</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-[#4B5563]">
                  <li>
                    اضغط على زر <strong>المشاركة (Share)</strong> أسفل متصفح
                    سفاري.
                  </li>
                  <li>
                    مرّر للأسفل واختر{' '}
                    <strong>إضافة إلى الشاشة الرئيسية (Add to Home Screen)</strong>.
                  </li>
                  <li>
                    اضغط <strong>إضافة</strong> ليظهر أيقونة قدم السعد مباشرة.
                  </li>
                </ol>
              </div>
            ) : (
              <>
                <div className="p-3.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-1.5">
                  <div className="flex items-center gap-2 font-display font-bold text-[#111827]">
                    <Smartphone className="w-4 h-4 text-[#B47612] shrink-0" aria-hidden="true" />
                    <span>على هواتف أندرويد (Chrome)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    اضغط على القائمة <strong>(⋮)</strong> أعلى المتصفح ثم اختر{' '}
                    <strong>تثبيت التطبيق</strong> أو{' '}
                    <strong>الإضافة إلى الشاشة الرئيسية</strong>.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-1.5">
                  <div className="flex items-center gap-2 font-display font-bold text-[#111827]">
                    <Share className="w-4 h-4 text-[#B47612] shrink-0" aria-hidden="true" />
                    <span>على هواتف آيفون (Safari)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    افتح الرابط في متصفح <strong>Safari</strong> ثم اضغط زر{' '}
                    <strong>المشاركة</strong> واختر{' '}
                    <strong>إضافة إلى الشاشة الرئيسية</strong>.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-1.5">
                  <div className="flex items-center gap-2 font-display font-bold text-[#111827]">
                    <Monitor className="w-4 h-4 text-[#B47612] shrink-0" aria-hidden="true" />
                    <span>على الكمبيوتر (Chrome / Edge)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    اضغط على أيقونة <strong>التثبيت</strong> في شريط العنوان أعلى
                    المتصفح لتثبيت البرنامج على سطح المكتب.
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#D1D5DB] hover:border-[#131921] text-[#111827] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span className="text-[#15803D]">تم نسخ رابط التطبيق</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>نسخ رابط التطبيق</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 min-h-[42px] rounded-lg bg-[#131921] hover:bg-[#1F2937] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              تم
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
