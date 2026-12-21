import { localeNames, type Locale } from '@/i18n/routing'

export const isSpaceLocale = (locale: string): locale is Locale =>
  Object.prototype.hasOwnProperty.call(localeNames, locale)
