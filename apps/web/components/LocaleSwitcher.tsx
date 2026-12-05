'use client';

import {useLocale, useTranslations} from 'next-intl';
import {usePathname, useRouter} from 'next/navigation';
import {localeNames, localizedPath, routing, type Locale} from '../i18n/routing';

export default function LocaleSwitcher() {
  const t = useTranslations('LocaleSwitcher');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function onSelectChange(nextLocale: Locale) {
    router.replace(localizedPath(pathname, locale, nextLocale));
  }

  return (
    <label className="border-2 rounded">
      <p className="sr-only">{t('label')}</p>
      <select
        className="inline-flex appearance-none bg-transparent py-3 pl-2 pr-6"
        defaultValue={locale}
        onChange={(e) => onSelectChange(e.target.value as Locale)}
      >
        {routing.locales.map((code) => <option key={code} value={code} lang={code}>{localeNames[code]}</option>)}
      </select>
    </label>
  );
}