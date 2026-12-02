import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInviteMessage,
  buildMessengerInviteUrl,
  buildTelegramInviteUrl,
  buildTikTokInviteUrl,
  buildWhatsAppInviteUrl,
} from './shareLogic';

test('invite message includes Qadam Al-Saad branding, Tala address, and store URL', () => {
  const url = 'https://qadam-alsaad.example.com';
  const msg = buildInviteMessage(url);

  assert.equal(msg.includes('معرض قدم السعد'), true);
  assert.equal(msg.includes('لمسة السعد في كل بيت'), true);
  assert.equal(msg.includes('تلا - طريق تلا طنوب'), true);
  assert.equal(msg.includes(url), true);
});

test('share URLs format correctly for WhatsApp, Telegram, Messenger, and TikTok', () => {
  const url = 'https://qadam-alsaad.example.com';

  const waUrl = buildWhatsAppInviteUrl(url);
  assert.equal(waUrl.startsWith('https://wa.me/?text='), true);
  assert.equal(decodeURIComponent(waUrl).includes(url), true);

  const tgUrl = buildTelegramInviteUrl(url);
  assert.equal(tgUrl.startsWith('https://t.me/share/url?url='), true);
  assert.equal(decodeURIComponent(tgUrl).includes(url), true);
  assert.equal(decodeURIComponent(tgUrl).includes('معرض قدم السعد'), true);

  assert.equal(buildMessengerInviteUrl(), 'https://www.messenger.com/');
  assert.equal(buildTikTokInviteUrl(), 'https://www.tiktok.com/');
});
