import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Send,
  Share2,
  UserPlus,
  X,
} from 'lucide-react';
import {
  buildInviteMessage,
  buildMessengerInviteUrl,
  buildTelegramInviteUrl,
  buildTikTokInviteUrl,
  buildWhatsAppInviteUrl,
} from '../utils/shareLogic';
import { STORE_NAME } from '../utils/storeLogic';

interface InviteFriendsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

function MessengerIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.912 1.447 5.512 3.713 7.213V22l3.395-1.863c.905.251 1.864.386 2.892.386 5.523 0 10-4.145 10-9.28C22 6.145 17.523 2 12 2zm1.006 12.487l-2.546-2.716-4.968 2.716 5.465-5.802 2.61 2.716 4.904-2.716-5.465 5.802z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function InviteFriendsModal({
  isOpen,
  onClose,
  onNotify,
}: InviteFriendsModalProps) {
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [platformHint, setPlatformHint] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setPlatformHint(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const storeUrl =
    typeof window !== 'undefined' ? window.location.origin : '';
  const inviteMessage = buildInviteMessage(storeUrl);
  const whatsappInviteUrl = buildWhatsAppInviteUrl(storeUrl);
  const telegramInviteUrl = buildTelegramInviteUrl(storeUrl);
  const messengerInviteUrl = buildMessengerInviteUrl();
  const tiktokInviteUrl = buildTikTokInviteUrl();
  const canUseNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const copyInviteText = async (customNotice?: string) => {
    try {
      await navigator.clipboard.writeText(inviteMessage);
      setCopiedInvite(true);
      window.setTimeout(() => setCopiedInvite(false), 2200);
      if (customNotice) {
        setPlatformHint(customNotice);
        onNotify(customNotice);
      } else {
        onNotify('تم نسخ رسالة الدعوة والرابط بنجاح');
      }
    } catch {
      if (customNotice) {
        setPlatformHint(customNotice);
      }
    }
  };

  const handleNativeShare = async () => {
    if (!canUseNativeShare) return;
    try {
      await navigator.share({
        title: STORE_NAME,
        text: inviteMessage,
        url: storeUrl,
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="invite-friends-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#131921]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-testid="invite-friends-modal"
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#131921] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <UserPlus className="w-5 h-5 text-[#F3C15C] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="invite-friends-modal-title"
                className="font-display text-base sm:text-lg font-extrabold truncate"
              >
                دعوة الأصدقاء والعائلة
              </h2>
              <p className="text-xs text-[#D1D5DB] truncate">
                شارك متجر {STORE_NAME} عبر تطبيقك المفضل
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة دعوة الأصدقاء"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          {/* 4 Requested Platform Share Buttons */}
          <div className="grid grid-cols-2 gap-3">
            {/* WhatsApp */}
            <a
              href={whatsappInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="invite-whatsapp-link"
              className="flex items-center justify-center gap-2.5 px-4 py-3.5 min-h-[50px] rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>واتساب</span>
            </a>

            {/* Messenger */}
            <a
              href={messengerInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="invite-messenger-link"
              onClick={() =>
                copyInviteText(
                  'تم نسخ رسالة الدعوة — الصقها وأرسلها لأصدقائك في ماسنجر'
                )
              }
              className="flex items-center justify-center gap-2.5 px-4 py-3.5 min-h-[50px] rounded-xl bg-[#0084FF] hover:bg-[#0073E6] text-white text-sm font-bold transition-colors"
            >
              <MessengerIcon />
              <span>ماسنجر</span>
            </a>

            {/* Telegram */}
            <a
              href={telegramInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="invite-telegram-link"
              className="flex items-center justify-center gap-2.5 px-4 py-3.5 min-h-[50px] rounded-xl bg-[#229ED9] hover:bg-[#1C8BC0] text-white text-sm font-bold transition-colors"
            >
              <Send className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>تليجرام</span>
            </a>

            {/* TikTok */}
            <a
              href={tiktokInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="invite-tiktok-link"
              onClick={() =>
                copyInviteText(
                  'تم نسخ رسالة الدعوة والرابط — الصقها في رسائل تيك توك أو التعليقات'
                )
              }
              className="flex items-center justify-center gap-2.5 px-4 py-3.5 min-h-[50px] rounded-xl bg-[#111827] hover:bg-[#000000] text-white text-sm font-bold transition-colors"
            >
              <TikTokIcon />
              <span>تيك توك</span>
            </a>
          </div>

          {platformHint && (
            <div
              role="status"
              className="p-3 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-xs font-semibold text-[#166534]"
            >
              {platformHint}
            </div>
          )}

          {/* Invitation Preview Box */}
          <div className="space-y-1.5">
            <span className="block text-xs font-bold text-[#4B5563]">
              نص الدعوة الجاهز للإرسال:
            </span>
            <div className="p-3.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-xs text-[#374151] whitespace-pre-line leading-relaxed select-all">
              {inviteMessage}
            </div>
          </div>

          {/* Copy & Native Share Footer Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid="copy-invite-button"
              onClick={() => copyInviteText()}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#D1D5DB] hover:border-[#131921] text-[#111827] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedInvite ? (
                <>
                  <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span className="text-[#15803D]">تم نسخ رسالة الدعوة</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>نسخ الدعوة والرابط</span>
                </>
              )}
            </button>

            {canUseNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#C88A1E] hover:bg-[#B47612] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>مشاركة من الجهاز</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
