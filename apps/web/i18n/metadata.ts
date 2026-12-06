import { routing } from './routing';

export function localizedAlternates(locale: string, path: string) {
  const url = (language: string) => '/' + language + path;
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map(language => [language, url(language)])
  );
  languages['x-default'] = url(routing.defaultLocale);
  return { canonical: url(locale), languages };
}
