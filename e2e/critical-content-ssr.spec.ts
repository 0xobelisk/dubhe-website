import { expect, test } from '@playwright/test'

const criticalContent = [
  {
    path: '/en/engine',
    headline: /^One schema\.\s*Two languages\.$/,
    description: 'Define your app’s data once. Dubhe Engine generates Move contracts and TypeScript types from the same schema.',
  },
  {
    path: '/en/os',
    headline: /^Many chains\.\s*One interface\.$/,
    description: 'Dubhe OS explores a shared interface for apps across Move networks. Each network keeps its own state.',
  },
  {
    path: '/en/channel',
    headline: /^Two players\.\s*One live world\.$/,
    description: 'Dubhe Channel connects players peer to peer, so movement and shared interactions can update as they happen.',
  },
  {
    path: '/en/wallet',
    headline: /^Your wallet\.\s*Your call\.$/,
    description: 'Connect to Sui apps with Dubhe Wallet. Review what an app can do, how long access lasts and when to end it.',
  },
  {
    path: '/en/contact',
    headline: /^Get in\s*Touch$/,
    description: "Have questions about Dubhe? Want to partner with us? We'd love to hear from you.",
  },
  {
    path: '/en/team',
    headline: /^Meet the\s*Dubhe Foundation Team$/,
    description: 'Our diverse, global team of engineers, researchers, and community builders is dedicated to advancing the Move ecosystem and empowering developers worldwide.',
  },
]

test.describe('Critical page content before hydration', () => {
  test.use({ javaScriptEnabled: false })

  test('renders the real English headline and body on six routes without client JavaScript', async ({ page }) => {
    for (const { path, headline, description } of criticalContent) {
      await test.step(path, async () => {
        const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
        expect(response?.status(), path).toBe(200)

        const heading = page.getByRole('heading', { level: 1 })
        const body = heading.locator('..').getByText(description, { exact: true })
        await expect(heading).toHaveText(headline)

        for (const content of [heading, body]) {
          await expect(content).toBeVisible()
          const effectiveOpacity = await content.evaluate(element => {
            let opacity = 1
            for (let ancestor: Element | null = element; ancestor; ancestor = ancestor.parentElement) {
              opacity *= Number(getComputedStyle(ancestor).opacity)
            }
            return opacity
          })
          expect(effectiveOpacity, `${path} critical text must not be hidden before hydration`).toBe(1)
        }
      })
    }
  })
})
