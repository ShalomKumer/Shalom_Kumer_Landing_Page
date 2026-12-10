import { site } from '../data/site';
import { t, type Locale, type TranslationKey } from '../i18n/translate';

export interface ContactChannel {
  id: 'whatsapp' | 'phone' | 'email' | 'calendar';
  label: string;
  href: string;
  external: boolean;
}

/** Builds a WhatsApp chat link from a phone number in any format. */
export function whatsappUrl(number: string): string {
  return `https://wa.me/${number.replace(/\D/g, '')}`;
}

/** Builds a tel: link, keeping only digits and a leading plus. */
export function telUrl(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

/** Builds a mailto: link. */
export function mailUrl(email: string): string {
  return `mailto:${email}`;
}

/** Lists the contact channels that are configured, in display order. */
export function getContactChannels(locale: Locale): ContactChannel[] {
  const { whatsapp, phone, email, calendarUrl } = site.contact;
  const label = (id: ContactChannel['id']) => t(locale, `contact.${id}` as TranslationKey);
  const channels: (ContactChannel | false)[] = [
    !!whatsapp && { id: 'whatsapp', label: label('whatsapp'), href: whatsappUrl(whatsapp), external: true },
    !!phone && { id: 'phone', label: label('phone'), href: telUrl(phone), external: false },
    !!email && { id: 'email', label: label('email'), href: mailUrl(email), external: false },
    !!calendarUrl && { id: 'calendar', label: label('calendar'), href: calendarUrl, external: true },
  ];
  return channels.filter((channel): channel is ContactChannel => channel !== false);
}
