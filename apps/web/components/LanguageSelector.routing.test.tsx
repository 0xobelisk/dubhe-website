import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NextIntlClientProvider } from 'next-intl'
import LanguageSelector from './LanguageSelector'
import { routing } from '../i18n/routing'
import englishMessages from '../messages/en.json'

const navigation = vi.hoisted(() => ({
  pathname: '/',
}))

vi.mock('next/navigation', () => ({
  usePathname: () => navigation.pathname,
}))

function renderSelector(locale: string, pathname: string) {
  navigation.pathname = pathname
  return render(
    <NextIntlClientProvider
      locale={locale}
      timeZone="UTC"
      messages={{ LocaleSwitcher: englishMessages.LocaleSwitcher }}
    >
      <LanguageSelector />
    </NextIntlClientProvider>,
  )
}

function languageToggle() {
  return document.querySelector('[data-language-selector] > summary') as HTMLElement
}

async function checkLanguageLink(nativeName: string, href: string) {
  const user = userEvent.setup()
  await user.click(languageToggle())
  const option = screen.getByRole('link', { name: new RegExp(nativeName) })
  expect(option).toHaveAttribute('href', href)
}

beforeEach(() => {
  navigation.pathname = '/'
  window.history.replaceState(null, '', '/')
})

describe('LanguageSelector route changes through its actual controls', () => {
  it.each([
    { pathname: '/', locale: 'en', target: 'Français', expected: '/fr' },
    { pathname: '/en', locale: 'en', target: 'Français', expected: '/fr' },
    { pathname: '/engine', locale: 'en', target: 'Français', expected: '/fr/engine' },
    { pathname: '/en/engine', locale: 'en', target: 'Français', expected: '/fr/engine' },
    { pathname: '/fr/engine', locale: 'fr', target: 'English', expected: '/en/engine' },
    { pathname: '/engineer', locale: 'en', target: 'Français', expected: '/fr/engineer' },
    { pathname: '/channel/en/engine', locale: 'en', target: 'Français', expected: '/fr/channel/en/engine' },
  ])('navigates $pathname to $expected', async ({ pathname, locale, target, expected }) => {
    renderSelector(locale, pathname)

    await checkLanguageLink(target, expected)
  })

  it.each(routing.locales)('preserves existing %s-prefixed home and nested routes', async locale => {
    const target = locale === 'fr' ? 'English' : 'Français'
    const expectedHome = locale === 'fr' ? '/en' : '/fr'
    const expectedNested = locale === 'fr' ? '/en/engine' : '/fr/engine'

    for (const [pathname, expected] of [
      [`/${locale}`, expectedHome],
      [`/${locale}/engine`, expectedNested],
    ]) {
      const view = renderSelector(locale, pathname)

      await checkLanguageLink(target, expected)
      view.unmount()
    }
  })

  it('keeps the existing pathname-only behavior when the current URL has a query', async () => {
    window.history.replaceState(null, '', '/engine?source=campaign')
    renderSelector('en', '/engine')

    await checkLanguageLink('Français', '/fr/engine')

    expect(window.location.search).toBe('?source=campaign')
  })

  it('still closes the menu and clears its filter when dismissed with Escape', async () => {
    const user = userEvent.setup()
    renderSelector('en', '/engine')
    const toggle = languageToggle()
    await user.click(toggle)
    await user.type(screen.getByPlaceholderText('Type to filter'), 'Français')
    expect(screen.getByText('Filter list (1 languages)')).toBeVisible()

    await user.keyboard('{Escape}')
    expect(toggle.parentElement).not.toHaveAttribute('open')
    expect(screen.getByPlaceholderText('Type to filter')).not.toBeVisible()
    await user.click(toggle)
    expect(screen.getByPlaceholderText('Type to filter')).toHaveValue('')
    expect(screen.getByText('Filter list (22 languages)')).toBeVisible()
  })
})
