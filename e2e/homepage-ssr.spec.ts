import { expect, test } from '@playwright/test'

test.describe('Homepage content before hydration', () => {
  test.use({ javaScriptEnabled: false })

  test('renders the real headline and developer links without client JavaScript', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'domcontentloaded' })

    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^The real-time Move\s*engine for AI agents$/)
    const description = 'Build agents that act in real time and leave verifiable records of their key actions.'
    await expect(page.locator('.intro p')).toHaveText(description)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', description)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.getByRole('heading', { level: 1 }).evaluate(heading => {
      for (let element: Element | null = heading; element; element = element.parentElement) {
        if (Number(getComputedStyle(element).opacity) < 1) return false
      }
      return true
    })).toBe(true)
    await expect(page.getByRole('link', { name: 'Start building', exact: true })).toHaveAttribute('href', 'https://dubhe.mintlify.app/quickstart')
    await expect(page.getByRole('link', { name: 'View examples', exact: true })).toHaveAttribute('href', 'https://github.com/0xobelisk/dubhe/tree/main/examples')
    await expect(page.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/0xobelisk/dubhe')
    await expect(page.getByRole('link', { name: 'License', exact: true })).toHaveAttribute('href', 'https://github.com/0xobelisk/dubhe/blob/main/LICENSE')
    const languages = page.locator('[data-language-selector]')
    await languages.locator('summary').click()
    await expect(languages.locator('a[hreflang]')).toHaveCount(22)
    await languages.locator('a[hreflang="zh-CN"]').click()
    await expect(page).toHaveURL('/zh-CN')
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^面向 AI 智能体的\s*实时 Move 引擎$/)
  })

  test('serves the declared icons and service worker without locale redirects', async ({ request }) => {
    for (const path of ['/favicon-black.ico', '/favicon-white.ico', '/sw-cache.js']) {
      const response = await request.get(path, { maxRedirects: 0 })
      expect(response.status(), path).toBe(200)
      expect(response.headers()['content-type'], path).toMatch(path.endsWith('.js') ? /javascript/ : /image/)
    }
  })
})
