import { Download, MapPin, MessageCircle, UserPlus } from 'lucide-react';
import { DEPARTMENTS } from '../data/catalog';
import { DepartmentId } from '../types/store';
import {
  buildWhatsAppUrl,
  STORE_ADDRESS,
  STORE_AUDIENCE_SLOGAN,
  STORE_LOCATION,
  STORE_LOGO_SRC,
  STORE_NAME,
  STORE_TAGLINE,
  STORE_WHATSAPP_DISPLAY,
} from '../utils/storeLogic';

interface FooterProps {
  isAppInstalled: boolean;
  onSelectDepartment: (dept: DepartmentId) => void;
  onInstallApp: () => void;
  onOpenInvite: () => void;
}

export function Footer({
  isAppInstalled,
  onSelectDepartment,
  onInstallApp,
  onOpenInvite,
}: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `السلام عليكم، أرغب في التواصل مع مبيعات ${STORE_NAME} (${STORE_ADDRESS}).`
  );

  return (
    <footer id="contact" className="bg-[#131921] text-[#D1D5DB]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={STORE_LOGO_SRC}
                alt={`شعار ${STORE_NAME}`}
                className="w-12 h-12 rounded-xl object-cover border border-[#F3C15C]/40 shrink-0"
              />
              <div>
                <div className="font-display text-2xl font-extrabold text-white">
                  {STORE_NAME}
                </div>
                <div className="text-xs font-semibold text-[#F3C15C]">
                  {STORE_TAGLINE} · {STORE_AUDIENCE_SLOGAN}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-md">
              معرض ومتجر متكامل في {STORE_LOCATION} لأدوات المطبخ، الأدوات
              المنزلية، والهدايا ومستلزمات الجهاز — يجمع عشرة أقسام بيعية بنظام
              أكواد واضح لسهولة الطلب عبر واتساب وتغليف هدايا مميز.
            </p>
          </div>

          {/* 10 Department Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-white">
              أقسام المعرض البيعية
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDepartment(dept.id)}
                    className="text-[#D1D5DB] hover:text-[#F3C15C] transition-colors cursor-pointer text-right"
                  >
                    {dept.nameAr}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct WhatsApp & Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold text-white">
              الطلب والتواصل المباشر
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#4ADE80] hover:text-[#86EFAC] font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums" dir="ltr">
                  {STORE_WHATSAPP_DISPLAY}
                </span>
              </a>
              <div className="flex items-start gap-2 text-[#9CA3AF]">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#F3C15C]" aria-hidden="true" />
                <span>{STORE_ADDRESS}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {!isAppInstalled && (
                  <button
                    type="button"
                    onClick={onInstallApp}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#F3C15C]/40 bg-white/5 hover:bg-white/15 text-[#F3C15C] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>تثبيت البرنامج</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenInvite}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>دعوة الأصدقاء</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9CA3AF]">
          <p>
            © {new Date().getFullYear()} {STORE_NAME} — {STORE_ADDRESS}. جميع
            الحقوق محفوظة.
          </p>
          <p className="font-mono tabular-nums">
            واتساب الطلبات: {STORE_WHATSAPP_DISPLAY}
          </p>
        </div>
      </div>
    </footer>
  );
}
