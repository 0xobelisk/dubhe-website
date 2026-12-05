'use client';

import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { localeNames, localizedPath, routing } from '../i18n/routing';

const englishNames = new Intl.DisplayNames('en', { type: 'language' });
const languages = routing.locales.map(code => ({
  code,
  name: englishNames.of(code) ?? code,
  nativeName: localeNames[code],
}));

export default function LanguageSelector() {
  const [filter, setFilter] = useState('');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const details = useRef<HTMLDetailsElement>(null);
  const t = useTranslations('LocaleSwitcher');

  const filteredLanguages = useMemo(() => {
    const query = filter.toLowerCase();
    return languages.filter(({ name, nativeName }) =>
      name.toLowerCase().includes(query) || nativeName.toLowerCase().includes(query),
    );
  }, [filter]);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      const menu = details.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }
    function closeOnEscape(event: KeyboardEvent) {
      const menu = details.current;
      if (event.key !== 'Escape' || !menu?.open) return;
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  function selectLanguage(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (details.current) details.current.open = false;
    setFilter('');
    router.replace(href);
  }

  return (
    <details ref={details} className="relative" data-language-selector>
      <summary
        className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm font-medium text-gray-300 hover:bg-slate-700/50 hover:text-white focus-visible:outline-2 focus-visible:outline-purple-500 [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden="true">🌐</span>
        <span className="sr-only md:not-sr-only">{t('label')}</span>
        <span className="font-semibold text-purple-400">{locale.toUpperCase()}</span>
        <svg aria-hidden="true" className="hidden size-4 md:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="fixed inset-x-4 top-[4.25rem] z-[60] overflow-hidden rounded-lg border border-slate-700 bg-slate-800/95 shadow-xl backdrop-blur-md md:absolute md:inset-auto md:end-0 md:top-full md:mt-2 md:w-96">
        <div className="border-b border-slate-700 p-4">
          <h3 className="mb-2 text-sm font-medium text-slate-400">
            {t('filterCount', { count: filteredLanguages.length })}
          </h3>
          <input
            type="search"
            placeholder={t('filterPlaceholder')}
            aria-label={t('filterPlaceholder')}
            value={filter}
            onChange={event => setFilter(event.target.value)}
            className="w-full rounded-md border border-slate-600 bg-slate-900/50 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <ul className="max-h-[min(16rem,55dvh)] overflow-y-auto">
          {filteredLanguages.map(language => {
            const href = localizedPath(pathname, locale, language.code);
            return (
              <li key={language.code} className="border-b border-slate-700/50 last:border-b-0">
                <a
                  href={href}
                  hrefLang={language.code}
                  aria-current={language.code === locale ? 'true' : undefined}
                  onClick={event => selectLanguage(event, href)}
                  className="block px-4 py-3 text-start text-purple-400 hover:bg-slate-700/50 aria-[current=true]:bg-purple-900/30"
                >
                  <span lang={language.code} className="block text-sm font-medium">{language.nativeName}</span>
                  <span className="mt-1 block text-xs font-medium uppercase text-slate-400">{language.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </details>
  );
}
