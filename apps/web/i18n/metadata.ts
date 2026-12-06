import { routing } from './routing';

export function localizedAlternates(locale: string, path: string) {
  const url = (language: string) => language === routing.defaultLocale ? path : '/' + language + path;
  return {
    canonical: url(locale),
    languages: {
      ...Object.fromEntries(routing.locales.map(language => [language, url(language)])),
      'x-default': url(routing.defaultLocale),
    },
  };
}
