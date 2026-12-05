'use client';

import { useState, useRef, useEffect, memo, useCallback, useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { localeNames, localizedPath, routing, type Locale } from '../i18n/routing';

const englishNames = new Intl.DisplayNames('en', { type: 'language' });

const languages = routing.locales.map(code => ({
  code,
  name: englishNames.of(code) ?? code,
  nativeName: localeNames[code],
}));

const LanguageSelector = memo(function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = useTranslations('LocaleSwitcher');


  const filteredLanguages = useMemo(() => {
    return languages.filter(lang =>
      lang.name.toLowerCase().includes(filter.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const onLanguageChange = useCallback((code: Locale) => {
    router.replace(localizedPath(pathname, locale, code));
    setIsOpen(false);
    setFilter('');
  }, [locale, pathname, router]);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Current Language Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-300 bg-slate-800/50 border border-slate-700 rounded-lg hover:bg-slate-700/50 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="mr-2">🌐</span>
        <span className="mr-2">{t('label')}</span>
        <span className="font-semibold text-purple-400">{locale.toUpperCase()}</span>
        <svg
          className={`ml-2 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute end-0 z-50 mt-2 w-96 max-w-[calc(100vw-2rem)] bg-slate-800/95 backdrop-blur-md rounded-lg shadow-xl border border-slate-700 max-h-96 overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-slate-700">
            <h3 className="text-sm font-medium text-slate-400 mb-2">
              {t('filterCount', { count: filteredLanguages.length })}
            </h3>
            <div className="relative">
              <input
                type="text"
                placeholder={t('filterPlaceholder')} aria-label={t('filterPlaceholder')}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900/50 border border-slate-600 rounded-md text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Language List */}
          <div className="max-h-64 overflow-y-auto">
            {filteredLanguages.map((language) => (
              <button
                key={language.code}
                onClick={() => onLanguageChange(language.code)}
                className={`w-full px-4 py-3 text-start hover:bg-slate-700/50 border-b border-slate-700/50 last:border-b-0 transition-colors duration-200 ${
                  language.code === locale ? 'bg-purple-900/30' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h4 lang={language.code} className="font-medium text-purple-400 text-sm">
                        {language.nativeName}
                      </h4>
                      {language.code === locale && (
                        <svg className="ml-2 h-4 w-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 uppercase font-medium mt-1">
                      {language.name}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

        </div>
      )}
    </div>
  );
})

export default LanguageSelector;
