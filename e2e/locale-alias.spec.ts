import { expect, test, type Page } from '@playwright/test'

type Locale = 'en' | 'fr'

async function currentLanguageButton(page: Page, locale: Locale) {
  const selector = page.getByRole('navigation').locator('[data-language-selector]')
  const toggle = selector.locator('summary')
  await expect(toggle).toHaveCount(1)
  await expect(toggle).toBeVisible()
  await expect(toggle.getByText(locale.toUpperCase(), { exact: true })).toBeVisible()
  await expect(selector.locator('a[hreflang]')).toHaveCount(22)
  await expect(selector.locator('a[aria-current]')).toHaveAttribute('hreflang', locale)
  return toggle
}

async function selectLanguage(page: Page, current: Locale, target: Locale, expectedPath: string) {
  const toggle = await currentLanguageButton(page, current)
  await toggle.click()
  const selector = page.getByRole('navigation').locator('[data-language-selector]')
  if (current === 'fr') {
    // The translated navigation includes a search field alongside its native links.
    const filter = selector.getByRole('searchbox')
    await expect(filter).toBeVisible()
    await filter.fill('English')
    await expect(selector.locator('a[hreflang]:visible')).toHaveCount(1)
    await expect(selector.locator('a[hreflang=fr]')).toBeHidden()
  }
  const option = selector.locator('a[hreflang="' + target + '"]')
  await expect(option).toHaveCount(1)
  await expect(option).toBeVisible()
  await expect(option).toHaveAttribute('href', expectedPath)
  await expect(option).toContainText(target === 'fr' ? 'Français' : 'English')
  await option.click()
}

for (const { entry, french, english } of [
  { entry: '/', french: '/fr', english: '/en' },
  { entry: '/engine', french: '/fr/engine', english: '/en/engine' }
]) {
  test(`switches French and English from the unprefixed ${entry} entry`, async ({ page }) => {
    const response = await page.goto(entry)
    await page.waitForLoadState('networkidle')
    expect(response?.status()).toBe(200)
    await expect(page).toHaveURL(entry)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')

    await selectLanguage(page, 'en', 'fr', french)
    await expect(page).toHaveURL(french)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await currentLanguageButton(page, 'fr')

    await selectLanguage(page, 'fr', 'en', english)
    await expect(page).toHaveURL(english)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await currentLanguageButton(page, 'en')
  })
}
