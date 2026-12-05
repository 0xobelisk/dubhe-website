import { expect, test } from '@playwright/test'

test.describe('Language switch on the home and Wallet pages', () => {
  test.use({ javaScriptEnabled: false })

  test('preserves both pages and renders Arabic direction before hydration', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/ar')
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    const showcase = page.locator('#magic-brothers')
    await expect(showcase.getByRole('heading', { level: 2 })).toBeVisible()
    await expect(showcase.locator('a[href*="dubhe-scan.obelisk.build/commonware/tx/"]')).toHaveCount(2)

    const selector = page.locator('[data-language-selector]')
    await selector.locator('summary').click()
    await expect(selector.locator('a[hreflang]')).toHaveCount(22)
    await selector.locator('a[hreflang="ms"]').click()
    await expect(page).toHaveURL(/\/ms$/)

    await page.goto('/ar/wallet')
    await expect(page.locator('#wallet-recovery')).toBeAttached()
    await selector.locator('summary').click()
    await selector.locator('a[hreflang="ms"]').click()
    await expect(page).toHaveURL(/\/ms\/wallet$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'ms')
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
    await expect(page.locator('#wallet-recovery')).toBeAttached()
  })
})
