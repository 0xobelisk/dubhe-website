import type { ReactNode } from 'react'
import { routing } from '@/i18n/routing'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default function ErrorLayout({ children }: { children: ReactNode }) {
  return children
}
