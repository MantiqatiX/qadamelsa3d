import {
  STORE_ADDRESS,
  STORE_AUDIENCE_SLOGAN,
  STORE_NAME,
  STORE_TAGLINE,
} from './storeLogic';

export function buildInviteTextOnly(): string {
  return [
    `أنصحك بتجربة متجر ${STORE_NAME} (${STORE_TAGLINE} — ${STORE_AUDIENCE_SLOGAN}) ✨`,
    'أدوات المطبخ، الأدوات المنزلية، الهدايا ومستلزمات جهاز العروسة عبر 10 أقسام متكاملة بكود خاص لكل منتج وتغليف هدايا مميز.',
    `العنوان: ${STORE_ADDRESS}`,
  ].join('\n');
}

export function buildInviteMessage(storeUrl: string): string {
  const cleanUrl = storeUrl.trim();
  const body = buildInviteTextOnly();
  return cleanUrl ? `${body}\n\nتصفح المتجر الآن:\n${cleanUrl}` : body;
}

export function buildWhatsAppInviteUrl(storeUrl: string): string {
  return `https://wa.me/?text=${encodeURIComponent(buildInviteMessage(storeUrl))}`;
}

export function buildTelegramInviteUrl(storeUrl: string): string {
  const cleanUrl = storeUrl.trim();
  const text = buildInviteTextOnly();
  return `https://t.me/share/url?url=${encodeURIComponent(cleanUrl)}&text=${encodeURIComponent(text)}`;
}

export function buildMessengerInviteUrl(): string {
  return 'https://www.messenger.com/';
}

export function buildTikTokInviteUrl(): string {
  return 'https://www.tiktok.com/';
}
