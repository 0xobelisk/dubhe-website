import { defineRouting } from 'next-intl/routing';

export const localeNames = {
  "zh-CN": "简体中文",
  "en": "English",
  "id": "Bahasa Indonesia",
  "vi": "Tiếng Việt",
  "ko": "한국어",
  "zh-TW": "繁體中文",
  "ja": "日本語",
  "fr": "Français",
  "ru": "Русский",
  "hi": "हिन्दी",
  "ha": "Hausa",
  "ur": "اردو",
  "uk": "Українська",
  "tr": "Türkçe",
  "th": "ไทย",
  "pt": "Português",
  "bn": "বাংলা",
  "es": "Español",
  "de": "Deutsch",
  "ar": "العربية",
  "it": "Italiano",
  "ms": "Bahasa Melayu",
} as const;

export type Locale = keyof typeof localeNames;

export const routing = defineRouting({
  locales: Object.keys(localeNames) as Locale[],
  defaultLocale: 'en',
});

export function localeDirection(locale: string) {
  return locale === 'ar' || locale === 'ur' ? 'rtl' : 'ltr';
}

export function localizedPath(pathname: string, current: string, next: Locale) {
  const prefix = '/' + current;
  const path = pathname === prefix || pathname.startsWith(prefix + '/') ? pathname.slice(prefix.length) : pathname;
  return '/' + next + (path === '/' ? '' : path);
}
