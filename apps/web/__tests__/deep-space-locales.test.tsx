import { NextIntlClientProvider } from 'next-intl'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { SpacePage, isSpaceLocale } from '../components/deep-space/SpacePage'
import { routing } from '../i18n/routing'
import type { SpaceCopy } from '../components/deep-space/copy'

it.each(routing.locales)('renders all five pages before hydration in %s', async (locale) => {
  expect(isSpaceLocale(locale)).toBe(true)
  const messages = (await import(`../messages/${locale}.json`)).default
  const copy: SpaceCopy = messages.space
  expect(copy.home.title + ' ' + copy.home.accent).toContain('Move')
  expect(copy.demo.viewTab).toContain('{tab}')
  expect(copy.demo.inventory).toContain('{network}')

  for (const page of ['home', 'engine', 'channel', 'os', 'wallet'] as const) {
    const root = document.createElement('div')
    root.innerHTML = renderToStaticMarkup(
      <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
        <SpacePage locale={locale} page={page} />
      </NextIntlClientProvider>,
    )
    expect(root.querySelectorAll('h1')).toHaveLength(1)
    expect(root.querySelector('h1')).toHaveTextContent(copy[page].title)
    expect(root.querySelector('h1')).toHaveTextContent(copy[page].accent)
    expect(root.querySelector('.hero p')).toHaveTextContent(copy[page].description)
    expect(root.querySelector('nav .dropdown button')).toHaveTextContent(copy.shared.products)
    expect(root.querySelectorAll('[data-language-selector] a')).toHaveLength(routing.locales.length)
    expect(root.querySelector('[data-language-selector] a[aria-current]')).toHaveAttribute(
      'href',
      '/' + locale + (page === 'home' ? '' : '/' + page),
    )
    if (page === 'channel') expect(root.querySelector('.ch-note')).toHaveTextContent(copy.demo.dragHint)
    if (page === 'wallet') expect(root.querySelector('.wa-primary')).toHaveTextContent(copy.demo.approve)
  }
})
