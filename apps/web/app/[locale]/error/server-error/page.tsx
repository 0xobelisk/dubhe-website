'use client'

import { useTranslations } from 'next-intl'
import { ErrorPage } from '@/components/error-pages'

export default function ServerErrorPage() {
  const t = useTranslations('errors')
  return (
    <ErrorPage
      statusCode={500}
      title={t('serverError.title')}
      description={t('serverError.description')}
      suggestion={t('serverError.suggestion')}
      showRetry={true}
      showHome={true}
      showContact={true}
      onRetry={() => window.location.reload()}
    />
  )
}

