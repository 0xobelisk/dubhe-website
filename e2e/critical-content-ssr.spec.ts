import { expect, test } from '@playwright/test'

const criticalContent = [
  {
    path: '/en/engine',
    headline: /^One schema\.\s*Two languages\.$/,
    description: 'Define your app’s data once. Dubhe Engine generates Move contracts and TypeScript types from the same schema.',
  },
  {
    path: '/en/channel',
    headline: /^Ephemeral Move\.\s*Instant settlement\.$/,
    description: 'Architecture Preview: run millisecond multiplayer rooms and AI agent loops on allowlisted Sui Move bytecode with session keys, then commit verifiable receipts back to Sui or Obelisk Chain.',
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
    path: '/en/privacy',
    headline: /^Your Privacy\s*Matters$/,
    description: 'Learn how Dubhe Foundation protects your privacy and handles your data with transparency and security.',
  },
  {
    path: '/en/terms',
    headline: /^Terms of\s*Service$/,
    description: 'These terms govern your use of Dubhe services, platforms, and blockchain infrastructure.',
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
