import { test, expect } from '@playwright/test'

test.describe('首页 E2E 测试', () => {
  test('应该正确加载首页', async ({ page }) => {
    // 访问首页
    await page.goto('/')

    await expect(page.locator('#space')).toHaveAttribute('poster', '/space/nebula.jpg')

    // 验证页面标题
    await expect(page).toHaveTitle(/Dubhe/i)

    // 验证页面加载完成
    await expect(page.locator('body')).toBeVisible()
  })

  test('应该展示主要内容区块', async ({ page }) => {
    await page.goto('/')

    // The production homepage exposes its real heading as soon as content loads.
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 10000 })
    
    // 验证页面主要内容存在
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^The real-time Move\s*engine for AI agents$/)
  })

  test('导航栏链接功能正常', async ({ page }) => {
    await page.goto('/')

    const navigation = page.getByRole('navigation')
    await expect(navigation.locator('#menu svg')).toBeAttached()
    const menu = navigation.locator('#menu')
    if (await menu.isVisible()) await menu.click()
    await navigation.getByRole('button', { name: 'Products', exact: true }).click()
    await navigation.getByRole('link', { name: 'Dubhe Engine', exact: true }).click()
    await expect(page).toHaveURL('/en/engine')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^One schema\.\s*Two languages\.$/)

    await page.goto('/')
    await page.getByRole('contentinfo').getByRole('link', { name: 'Contact', exact: true }).click()
    await expect(page).toHaveURL('/en/contact')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^Get in\s*Touch$/)
  })

  test('响应式设计在移动端正常工作', async ({ page }) => {
    // 设置移动端视口
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    await expect(page.locator('body')).toBeVisible()
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByRole('navigation').locator('#menu')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  })

  test('页面滚动和交互正常', async ({ page }) => {
    await page.goto('/')
    const footer = page.getByRole('contentinfo')
    await footer.scrollIntoViewIfNeeded()
    await expect(footer).toBeInViewport()
    await footer.getByRole('link', { name: /Back to top/ }).click()
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
    await expect(page.getByRole('navigation')).toBeVisible()
  })
})
