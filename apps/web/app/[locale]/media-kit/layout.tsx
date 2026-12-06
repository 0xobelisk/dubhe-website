import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { localizedAlternates } from '@/i18n/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'mediaKit.hero' });
  return {
    title: t('title1') + ' ' + t('title2'),
    description: t('subtitle'),
    alternates: localizedAlternates(locale, '/media-kit'),
  };
}

export default function MediaKitLayout({ children }: { children: React.ReactNode }) {
  return children;
}
