import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextIntlClientProvider } from 'next-intl'
import { localeNames } from '../i18n/routing'
import english from '../messages/en.json'
import chinese from '../messages/zh-CN.json'
import french from '../messages/fr.json'
import NewHomePage from '../components/NewHomePage'
import { afterEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { act, render, screen, within } from '../test-utils'
import ChannelPage from '../app/[locale]/channel/page'
import IncubationPage from '../app/[locale]/incubation/page'
import ProposalPage from '../app/[locale]/proposal/page'
import GrantsPage from '../app/[locale]/grants/page'
import LabsPage from '../app/[locale]/labs/page'
import ModeratorsPage from '../app/[locale]/moderators/page'
import TokenPage from '../app/[locale]/token/page'
import AmbassadorPage from '../app/[locale]/ambassador/page'
import OSPage from '../app/[locale]/os/page'
import TeamPage from '../app/[locale]/team/page'
import EnginePage from '../app/[locale]/engine/page'
import WalletPage from '../app/[locale]/wallet/page'
import EventsPage from '../app/[locale]/events/page'
import FoundationPage from '../app/[locale]/foundation/page'
import PortalPage from '../app/[locale]/portal/page'
import TermsPage from '../app/[locale]/terms/page'
import PrivacyPage from '../app/[locale]/privacy/page'
import InvestorPage from '../app/[locale]/investor/page'
import Ecosystem from '../components/ecosystem'
import NetworkStats from '../components/network-stats'
import ProductSuiteSection from '../components/home/ProductSuiteSection'
import Page from '../app/[locale]/page'
import LanguageSelector from '../components/LanguageSelector'
import CosmicLoader from '../components/cosmic-loader'
import StarCanvas from '../components/hero/StarCanvas'
import type { MotionValue } from 'framer-motion'
import type { Metadata } from 'next'

const nextRouter = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn(), refresh: vi.fn() }))

vi.mock('next/navigation', () => ({
  useRouter: () => nextRouter,
  usePathname: () => '/en/wallet',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({ locale: 'en' }),
  redirect: vi.fn(),
  permanentRedirect: vi.fn(),
  notFound: vi.fn(),
}))
vi.mock('next/navigation.js', () => ({
  useRouter: () => nextRouter,
  usePathname: () => '/en/wallet',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({ locale: 'en' }),
  redirect: vi.fn(),
  permanentRedirect: vi.fn(),
  notFound: vi.fn(),
}))

// Keep real page content, links and state. Animation timing and image loading
// are browser integrations, so render their semantic DOM without those effects.
vi.mock('framer-motion', async () => {
  const React = await import('react')
  const components = new Map<string, React.ComponentType>()
  const animationProps = new Set([
    'initial', 'animate', 'exit', 'transition', 'variants', 'whileHover',
    'whileTap', 'whileInView', 'viewport', 'layout', 'layoutId', 'drag',
  ])
  return {
    get m() { return this.motion },
    LazyMotion: ({ children }: React.PropsWithChildren) => children,
    domAnimation: {},
    motion: new Proxy({}, {
      get: (_target, tag: string) => {
        if (!components.has(tag)) {
          components.set(tag, React.forwardRef(function MotionAdapter(props: Record<string, unknown>, ref) {
            const domProps = Object.fromEntries(Object.entries(props).filter(([key]) => !animationProps.has(key)))
            return React.createElement(tag, { ...domProps, ref })
          }))
        }
        return components.get(tag)
      },
    }),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useInView: () => true,
    useAnimation: () => ({ start: vi.fn(), stop: vi.fn(), set: vi.fn() }),
  }
})

vi.mock('next/image', () => ({
  default: ({ fill: _fill, priority: _priority, quality: _quality, placeholder: _placeholder, blurDataURL: _blur, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & Record<string, unknown>) => <img {...props} />,
}))

// Keep server translations in sync with the real catalogs used for first paint.
vi.mock('next-intl/server', async () => {
  const { createTranslator } = await import('next-intl')
  const catalogs = { en: english, 'zh-CN': chinese, fr: french }
  return {
    getTranslations: async ({ locale, namespace }: { locale: keyof typeof catalogs; namespace: string }) =>
      createTranslator({ locale, namespace, messages: catalogs[locale] }),
  }
})

const params = Promise.resolve({ locale: 'en' })

let restoreSpies: Array<() => void> = []
function trackSpy<T extends { mockRestore: () => void }>(spy: T): T {
  restoreSpies.push(() => spy.mockRestore())
  return spy
}

afterEach(() => {
  vi.useRealTimers()
  restoreSpies.reverse().forEach(restore => restore())
  restoreSpies = []
  vi.unstubAllGlobals()
})

function expectExternalLink(link: HTMLElement, href: string) {
  expect(link).toHaveAttribute('href', href)
  expect(link).toHaveAttribute('target', '_blank')
  expect(link.getAttribute('rel')?.split(/\s+/)).toContain('noopener')
  expect(link.getAttribute('rel')?.split(/\s+/)).toContain('noreferrer')
}

describe('public product routes', () => {
  it.each([
    ['Channel', <ChannelPage key="ChannelPage" />, /Real-Time P2P\s*Interaction Layer/, 'Join Network'],
    ['Engine', <EnginePage key="EnginePage" />, /Dubhe\s*Auto-Generation/, 'Start Building'],
    ['OS', <OSPage key="OSPage" />, /Cross-Chain\s*Move Ecosystem/, 'Join Ecosystem'],
  ])('%s explains the product and leads developers to technical documentation', (_name, page, heading, primaryCta) => {
    render(page as React.ReactElement)
    expect(screen.getByRole('heading', { level: 1, name: heading as RegExp })).toBeVisible()
    for (const link of screen.getAllByRole('link', { name: primaryCta as string })) {
      expectExternalLink(link, 'https://dubhe.mintlify.app')
    }
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(1)
  })

  it('Wallet explains how to connect and recover an existing account', async () => {
    render(await WalletPage({ params }))
    expect(screen.getByRole('heading', { level: 2, name: english.productOverview.wallet.workflow })).toBeVisible()
    expectExternalLink(screen.getByRole('link', { name: 'Open Dubhe Wallet' }), 'https://wallet.dubhe.obelisk.build')
    expect(screen.getByRole('link', { name: 'Recover access to a wallet' })).toHaveAttribute('href', '#wallet-recovery')
    expect(screen.getByRole('heading', { name: 'Check the account and network' })).toBeVisible()
    expectExternalLink(screen.getByRole('link', { name: 'Open NUMERON Messages' }), 'https://numeron.world/messages')
  })

  it('Wallet leaves the hero to the layout and keeps localized guidance', async () => {
    render(await WalletPage({ params: Promise.resolve({ locale: 'fr' }) }))
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: french.productOverview.wallet.workflow })).toBeVisible()
    expect(screen.getByRole('link', { name: french.productOverview.wallet.recoverTitle })).toHaveAttribute('href', '#wallet-recovery')
  })

  it('Labs identifies the independent labs and links to each published project', () => {
    const { container } = render(<LabsPage />)
    expect(screen.getByRole('heading', { level: 1, name: /Collaborative\s*Innovation Labs/ })).toBeVisible()
    for (const href of ['https://dubheos.org', 'https://obelisk.build', 'https://cyferio.com', 'https://numeron.obelisk.build']) {
      const link = container.querySelector(`a[href="${href}"]`)
      expect(link).not.toBeNull()
      expectExternalLink(link as HTMLElement, href)
    }
    expect(screen.getByRole('link', { name: 'Explore Labs' })).toHaveAttribute('href', '/contact')
    expect(screen.queryByText('Awaiting confirmation')).not.toBeInTheDocument()
  })
})

describe('historical program and community contracts', () => {
  it.each([
    ['Incubation', <IncubationPage key="incubation" />, /Build the Next Unicorn Startup/, 'Apply Now'],
    ['Grants', <GrantsPage key="grants" params={params} />, /Fund Your Innovation/, 'Apply for Grant'],
  ])('%s keeps contact entry points without internal review notes or unverified funding metrics', (_name, page, heading, primaryCta) => {
    render(page as React.ReactElement)
    expect(screen.getByRole('heading', { level: 1, name: heading as RegExp })).toBeVisible()
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    expect(screen.queryByText('Coming Soon')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: primaryCta as string })).toHaveAttribute('href', '/contact')
  })

  it('Grants keeps development tracks without publishing unverified awards or funding terms', () => {
    render(<GrantsPage params={params} />)
    expect(screen.getByRole('heading', { name: 'Infrastructure Grants' })).toBeVisible()
    expect(screen.queryByText('Numeron')).not.toBeInTheDocument()
    expect(screen.queryByText('Awaiting confirmation')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Grant Terms & Conditions' })).not.toBeInTheDocument()
    expect(screen.queryByText(/All grants are unconditional donations/)).not.toBeInTheDocument()
  })

  it('Proposal links specifically to the devnet explorer and referenda and labels its examples', () => {
    render(<ProposalPage />)
    const base = 'https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Fdubheos-node-devnet-wss.obelisk.build%2Fwss'
    expect(screen.getByRole('heading', { level: 1, name: /Shape the Future\s*Together/ })).toBeVisible()
    expectExternalLink(screen.getByRole('link', { name: 'DubheOS Devnet' }), `${base}#/explorer`)
    expectExternalLink(screen.getByRole('link', { name: 'View All Referenda' }), `${base}#/referenda`)
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Active Referenda' })).not.toBeInTheDocument()
    expect(screen.queryByText('Treasury Balance')).not.toBeInTheDocument()
  })

  it.each([
    ['Ambassador', <AmbassadorPage key="AmbassadorPage" />, /Become a\s*Dubhe Ambassador/, 'Apply Now', 'https://docs.google.com/forms/d/e/1FAIpQLSeDcEdrHgI-ATQWQ7_h1XdGXPaJYL5VWsnmUnMfHc3XRiaXvA/viewform', '#responsibilities'],
    ['Moderators', <ModeratorsPage key="ModeratorsPage" />, /Community\s*Moderators/, 'Apply to Moderate', 'https://docs.google.com/forms/d/e/1FAIpQLSei3iIf7wGYxlhPL0jeQ2dlYx0l4_GEMzaBicVBcKNX8G2DaA/viewform?usp=header', '#guidelines'],
  ])('%s retains the official application and in-page program information', (_name, page, heading, cta, application, anchor) => {
    const { container } = render(page as React.ReactElement)
    expect(screen.getByRole('heading', { level: 1, name: heading as RegExp })).toBeVisible()
    for (const link of screen.getAllByRole('link', { name: cta as string })) {
      expectExternalLink(link, application as string)
    }
    expect(container.querySelector(`a[href="${anchor}"]`)).not.toBeNull()
    expect(container.querySelector(anchor as string)).not.toBeNull()
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    expect(screen.queryByText('—')).not.toBeInTheDocument()
  })

  it('Team keeps named members while clearly withholding unverified roles', () => {
    render(<TeamPage params={params} />)
    expect(screen.getByRole('heading', { level: 1, name: /Meet the Dubhe Foundation Team/ })).toBeVisible()
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    for (const name of ['Jason', 'Joan', 'David', 'Bonnie', 'Liam McKenzie', 'Emily Smith']) {
      expect(screen.getByRole('heading', { name })).toBeVisible()
    }
    expect(screen.queryByText('Awaiting confirmation')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Join the Team' })).toHaveAttribute('href', '/contact')
  })

  it('Token omits unverified supplies, allocation and acquisition controls', () => {
    render(<TokenPage />)
    expect(screen.getByRole('heading', { level: 1, name: /DUBHE & STARS\s*Token Ecosystem/ })).toBeVisible()
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    for (const value of ['1B Supply', '1T', 'Awaiting confirmation', 'Get DUBHE', 'Start Trading']) {
      expect(screen.queryByText(value)).not.toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Documentation' })).toHaveAttribute('href', 'https://dubhe.mintlify.app')
  })

  it('Foundation provides the mission and routes team inquiries to contact', () => {
    render(<FoundationPage />)
    expect(screen.getByRole('heading', { level: 1, name: 'Supporting the growth of the Dubhe Ecosystem' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Join the team' })).toHaveAttribute('href', '/contact')
    for (const title of ['Developer Support', 'Ecosystem Growth', 'Decentralization']) {
      expect(screen.getByRole('heading', { name: title })).toBeVisible()
    }
  })

  it('Portal hides non-functional reward controls, mock addresses and unlock data', () => {
    render(<PortalPage />)
    expect(screen.getByRole('heading', { level: 1, name: 'Foundation Portal' })).toBeVisible()
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    expect(screen.queryByText(/0x553F/)).not.toBeInTheDocument()
    expect(screen.queryByText('Daily Unlock Progress')).not.toBeInTheDocument()
    expect(screen.queryByText('Completed')).not.toBeInTheDocument()
    expect(screen.queryByText('— DUBHE')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Claim/ })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Documentation' })).toHaveAttribute('href', 'https://dubhe.mintlify.app')
  })

})

describe('events and public information', () => {
  it('filters event names, locations and categories and recovers from an empty result', async () => {
    const user = userEvent.setup()
    render(<EventsPage />)
    expect(screen.getByRole('heading', { level: 1, name: 'Upcoming events' })).toBeVisible()
    const search = screen.getByPlaceholderText('Search')
    const category = screen.getAllByRole('combobox')[0]
    expect(screen.getByText('Dubhe Engine Developer Workshop')).toBeVisible()
    await user.selectOptions(category, 'workshop')
    expect(screen.getByText('Zero-Knowledge Privacy Solutions Workshop')).toBeVisible()
    expect(screen.queryByText('Move Ecosystem AMA with Dubhe Foundation')).not.toBeInTheDocument()
    await user.type(search, 'zero-knowledge')
    expect(screen.queryByText('Dubhe Engine Developer Workshop')).not.toBeInTheDocument()
    await user.clear(search)
    await user.selectOptions(category, 'all')
    await user.type(search, 'san francisco')
    expect(screen.getByText('Dubhe Community Meetup - San Francisco')).toBeVisible()
    expect(screen.queryByText('Zero-Knowledge Privacy Solutions Workshop')).not.toBeInTheDocument()
    await user.clear(search)
    await user.type(search, 'no such event')
    expect(screen.getByText('No events found matching your criteria.')).toBeVisible()
    await user.clear(search)
    expect(screen.getByText('Move Ecosystem AMA with Dubhe Foundation')).toBeVisible()
  })

  it.each([
    ['Terms', <TermsPage key="TermsPage" />, /Terms of\s*Service/, ['Acceptance of Terms', 'Use of Services', 'Intellectual Property']],
    ['Privacy', <PrivacyPage key="PrivacyPage" />, /Your Privacy\s*Matters/, ['Information We Collect', 'How We Use Information', 'Data Protection']],
  ])('%s exposes policy sections and a contact route', (_name, page, heading, sections) => {
    const { container } = render(page as React.ReactElement)
    expect(screen.getByRole('heading', { level: 1, name: heading as RegExp })).toBeVisible()
    for (const title of sections as string[]) {
      expect(screen.getByRole('heading', { name: title })).toBeVisible()
    }
    expect(container.querySelector('a[href^="mailto:"]')).not.toBeNull()
  })
})

describe('real home and investor sections', () => {
  it('serves the localized French home with the same stack and case study', async () => {
    const markup = renderToStaticMarkup(
      <NextIntlClientProvider locale="fr" messages={french} timeZone="UTC">
        {await Page({ params: Promise.resolve({ locale: 'fr' }) })}
      </NextIntlClientProvider>,
    )
    const { container } = render(<div dangerouslySetInnerHTML={{ __html: markup }} />)
    expect(container.querySelector('[data-space]')).toBeInTheDocument()
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent(french.space.home.title)
    expect(heading).toHaveTextContent(french.space.home.accent)
    expect(screen.getByRole('link', { name: french.space.home.start })).toHaveAttribute('href', 'https://dubhe.mintlify.app/quickstart')
    expect(screen.getByText(french.space.home.numeron)).toBeVisible()
    expect(screen.getByRole('region', { name: french.productOverview.home.caseTitle })).toBeVisible()
  })

  it('renders the existing home content as soon as the route is ready, with no decorative loader delay', async () => {
    render(<NewHomePage />)
    expect(await screen.findByRole('heading', { level: 1, name: /We make the Dubhe\.\s*You make it Move\./ })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Get Dubhe Stack' })).toHaveAttribute('href', 'https://github.com/0xobelisk/dubhe')
    expect(await screen.findByText('External players invited to playtest')).toBeVisible()
    const example = screen.getByRole('region', { name: 'Magic Brothers' })
    expect(within(example).getByText('dubhe-ip-test-20261202-v1')).toBeVisible()
    expect(within(example).getByRole('heading', { name: 'Test settlement receipts' })).toBeVisible()
    expectExternalLink(within(example).getByRole('link', { name: 'Ad settlement' }),
      'https://scan.obelisk.build/obelisk/tx/e4be296265c84d0b4ee23e467a2c8577ef7ed256281949b65ea16558046ef6f6')
    expectExternalLink(within(example).getByRole('link', { name: 'In-game purchase' }),
      'https://scan.obelisk.build/obelisk/tx/10f7f418d05472ccd5648706a69593be64779c6ba2e243a8424f4eb6e664de58')
    expect(screen.getByRole('heading', { name: 'Build and verify on Sui' })).toBeVisible()
  })

  it('Ecosystem preserves Numeron development and external-playtest context without presenting internal recharge tests as revenue', () => {
    render(<Ecosystem />)
    const title = screen.getByRole('heading', { name: 'Numeron' })
    const card = title.closest('a')
    expect(card).not.toBeNull()
    expect(card).toHaveAttribute('href', 'https://numeron.world')
    expect(within(card as HTMLElement).getByText('External players invited to playtest')).toBeVisible()
    expect(within(card as HTMLElement).getByText('Development began in May 2026.')).toBeVisible()
    expect(within(card as HTMLElement).getByText(/internal recharge tests do not represent revenue/)).toBeVisible()
    expect(within(card as HTMLElement).getByText(/different 2025 hackathon game/)).toBeVisible()
  })

  it('Network statistics omit unsourced values and internal review placeholders', () => {
    const { container } = render(<NetworkStats />)
    expect(container).toBeEmptyDOMElement()
  })

  it('the home product suite includes the three distinct infrastructure products', () => {
    render(<ProductSuiteSection />)
    for (const title of ['Dubhe Engine', 'Dubhe Channel', 'Dubhe OS']) {
      expect(screen.getByRole('heading', { name: title })).toBeVisible()
    }
    expect(screen.getByText('Schema Definition')).toBeVisible()
    const engineCard = screen.getByRole('heading', { name: 'Dubhe Engine' }).parentElement
    expect(within(engineCard as HTMLElement).getByText('Code Generation')).toBeVisible()
  })

  it('the investor page hides internal review placeholders and keeps product navigation and contact links', async () => {
    const user = userEvent.setup()
    const { container } = render(<InvestorPage />)
    expect(container.textContent).not.toMatch(/await(?:s|ing)? (?:confirmation|verification|verifiable)|withheld pending|being checked/i)
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    expect(screen.queryByText('—', { exact: true })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Try Live Demo' })).not.toBeInTheDocument()
    expect(screen.getByText('Henry', { exact: true })).toBeVisible()
    expect(container.querySelector('a[href="mailto:dubhe@obelisk.build"]')).not.toBeNull()
    expect(screen.getByRole('link', { name: 'View Investment Deck' })).toHaveAttribute('href', 'https://docsend.com/view/iqua3sqswib2jbnv')
    expect(screen.getByRole('link', { name: 'Schedule Meeting' })).toHaveAttribute('href', 'https://calendly.com/dubheengine/30min')
    expect(screen.getAllByRole('button', { name: /Dubhe (Engine|Channel|OS)/ }).length).toBeGreaterThanOrEqual(3)
    await user.click(screen.getByRole('button', { name: /Dubhe Channel/ }))
    expect(screen.getByText('Real-time programmable P2P interaction layer that makes blockchain feel like Web2')).toBeVisible()
    await user.click(screen.getByRole('button', { name: /Dubhe OS/ }))
    expect(screen.getByText('Blockchain operating system with native cross-chain support and developer incentive mechanisms')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Dubhe Solution', exact: true }))
    expect(screen.getByText('Schema-Based Code Generation')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Market Problems', exact: true }))
    expect(screen.getByText('Development Costs', { exact: true })).toBeVisible()
  })
})

describe('browser-facing community components', () => {
  it('filters supported languages by native name and preserves the current product route when switching', async () => {
    nextRouter.replace.mockClear()
    const user = userEvent.setup()
    const { container } = render(<LanguageSelector />)
    const menu = container.querySelector('details[data-language-selector]')!
    const toggle = menu.querySelector('summary')!
    expect(menu).not.toHaveAttribute('open')
    await user.click(toggle)
    expect(menu).toHaveAttribute('open')
    expect(screen.getByText('Filter list (22 languages)')).toBeVisible()
    expect(menu.querySelectorAll('a[hreflang]')).toHaveLength(22)
    await user.type(screen.getByPlaceholderText('Type to filter'), '日本語')
    expect(screen.getByText('Filter list (1 languages)')).toBeVisible()
    expect(screen.queryByRole('link', { name: /English/ })).not.toBeInTheDocument()
    const japanese = screen.getByRole('link', { name: /日本語/ })
    expect(japanese).toHaveAttribute('href', '/ja/wallet')
    expect(japanese).toHaveAttribute('hreflang', 'ja')
    expect(nextRouter.replace).not.toHaveBeenCalled()
    await user.keyboard('{Escape}')
    expect(menu).not.toHaveAttribute('open')
    expect(toggle).toHaveFocus()
    await user.click(toggle)
    expect(await screen.findByText('Filter list (22 languages)')).toBeVisible()
    await user.click(document.body)
    expect(menu).not.toHaveAttribute('open')
  })

  it('shows loading progress and constellation discovery, and clears its completion work on unmount', () => {
    vi.useFakeTimers()
    const complete = vi.fn()
    const { container, unmount } = render(<CosmicLoader duration={1000} onComplete={complete} />)
    expect(screen.getByText('Exploring the cosmos...')).toBeVisible()
    expect(screen.getByText('0%')).toBeVisible()
    act(() => { vi.advanceTimersByTime(700) })
    expect(screen.getByText('Big Dipper found...')).toBeVisible()
    expect(container.querySelectorAll('svg line')).toHaveLength(7)
    for (const name of ['Merak', 'Phecda', 'Megrez', 'Alioth', 'Mizar', 'Alkaid']) {
      expect(screen.getByText(name)).toBeVisible()
    }
    act(() => { vi.advanceTimersByTime(200) })
    expect(screen.getByText('Dubhe constellation locked!')).toBeVisible()
    act(() => { vi.advanceTimersByTime(1000) })
    expect(complete).toHaveBeenCalledTimes(1)
    unmount()
    act(() => { vi.advanceTimersByTime(5000) })
    expect(complete).toHaveBeenCalledTimes(1)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('does not call a loading completion handler after its owner unmounts', () => {
    vi.useFakeTimers()
    const complete = vi.fn()
    const { unmount } = render(<CosmicLoader duration={1000} onComplete={complete} />)
    unmount()
    act(() => { vi.advanceTimersByTime(2000) })
    expect(complete).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('draws finite constellation geometry, resizes the canvas, and removes the resize listener', () => {
    trackSpy(vi.spyOn(Math, 'random')).mockReturnValue(0.5)
    const gradient = { addColorStop: vi.fn() }
    const context = {
      clearRect: vi.fn(), beginPath: vi.fn(), arc: vi.fn(), fill: vi.fn(),
      save: vi.fn(), restore: vi.fn(), translate: vi.fn(), moveTo: vi.fn(),
      lineTo: vi.fn(), stroke: vi.fn(), quadraticCurveTo: vi.fn(),
      createRadialGradient: vi.fn(() => gradient),
    }
    trackSpy(vi.spyOn(HTMLCanvasElement.prototype, 'getContext')).mockReturnValue(context as unknown as CanvasRenderingContext2D)
    const frames: FrameRequestCallback[] = []
    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => frames.push(callback)))
    const removeListener = trackSpy(vi.spyOn(window, 'removeEventListener'))
    const { container, unmount } = render(<StarCanvas backgroundOpacity={1 as unknown as MotionValue<number>} />)
    const canvas = container.querySelector('canvas')!
    expect(canvas.width).toBe(window.innerWidth)
    expect(canvas.height).toBe(window.innerHeight)
    expect(context.clearRect).toHaveBeenCalledWith(0, 0, canvas.width, canvas.height)
    expect(context.quadraticCurveTo).toHaveBeenCalledTimes(7)
    expect(context.arc.mock.calls.every(args => args.every(Number.isFinite) && args[2] > 0)).toBe(true)
    vi.stubGlobal('innerWidth', 640)
    vi.stubGlobal('innerHeight', 480)
    act(() => { window.dispatchEvent(new Event('resize')); frames[0](16) })
    expect(canvas.width).toBe(640)
    expect(canvas.height).toBe(480)
    expect(context.clearRect).toHaveBeenLastCalledWith(0, 0, 640, 480)
    unmount()
    expect(removeListener).toHaveBeenCalledWith('resize', expect.any(Function))
  })

  it('allows a missing canvas renderer without starting an animation loop', () => {
    trackSpy(vi.spyOn(HTMLCanvasElement.prototype, 'getContext')).mockReturnValue(null)
    const frame = vi.fn()
    vi.stubGlobal('requestAnimationFrame', frame)
    const { container } = render(<StarCanvas backgroundOpacity={1 as unknown as MotionValue<number>} />)
    expect(container.querySelector('canvas')).toBeInTheDocument()
    expect(frame).not.toHaveBeenCalled()
  })
})

type PublicLayout = {
  default: (props: { children: React.ReactNode; params: Promise<{ locale: string }> }) => React.ReactNode | Promise<React.ReactNode>
  metadata?: Metadata
  generateMetadata?: (props: { params: Promise<{ locale: string }> }) => Promise<Metadata>
}

const publicLayouts: Array<{ route: string; schemaType: string; load: () => Promise<PublicLayout> }> = [
  { route: 'ambassador', schemaType: 'ProfessionalService', load: () => import('../app/[locale]/ambassador/layout') },
  { route: 'channel', schemaType: 'SoftwareApplication', load: () => import('../app/[locale]/channel/layout') },
  { route: 'contact', schemaType: 'ContactPage', load: () => import('../app/[locale]/contact/layout') },
  { route: 'engine', schemaType: 'SoftwareApplication', load: () => import('../app/[locale]/engine/layout') },
  { route: 'events', schemaType: 'EventSeries', load: () => import('../app/[locale]/events/layout') },
  { route: 'foundation', schemaType: 'Organization', load: () => import('../app/[locale]/foundation/layout') },
  { route: 'grants', schemaType: 'FinancialProduct', load: () => import('../app/[locale]/grants/layout') },
  { route: 'incubation', schemaType: 'EducationalOrganization', load: () => import('../app/[locale]/incubation/layout') },
  { route: 'investor', schemaType: 'Organization', load: () => import('../app/[locale]/investor/layout') },
  { route: 'labs', schemaType: 'ResearchOrganization', load: () => import('../app/[locale]/labs/layout') },
  { route: 'moderators', schemaType: 'Organization', load: () => import('../app/[locale]/moderators/layout') },
  { route: 'os', schemaType: 'SoftwareApplication', load: () => import('../app/[locale]/os/layout') },
  { route: 'portal', schemaType: 'SoftwareApplication', load: () => import('../app/[locale]/portal/layout') },
  { route: 'privacy', schemaType: 'WebPage', load: () => import('../app/[locale]/privacy/layout') },
  { route: 'proposal', schemaType: 'GovernmentService', load: () => import('../app/[locale]/proposal/layout') },
  { route: 'terms', schemaType: 'WebPage', load: () => import('../app/[locale]/terms/layout') },
  { route: 'token', schemaType: 'FinancialProduct', load: () => import('../app/[locale]/token/layout') },
  { route: 'wallet', schemaType: 'SoftwareApplication', load: () => import('../app/[locale]/wallet/layout') },
]

const productHeadings = {
  engine: { en: 'One schema. Two languages.', 'zh-CN': '定义一份模型， 生成两种代码。' },
  channel: { en: 'Ephemeral Move. Instant settlement.', 'zh-CN': '瞬时 Move 执行， 可验证链上结算。' },
  wallet: { en: 'Your wallet. Your call.', 'zh-CN': '你的钱包， 由你授权。' },
}

describe.each(['en', 'zh-CN'] as const)('deep-space first paint in %s', locale => {
  const messages = locale === 'en' ? english : chinese
  const params = Promise.resolve({ locale })

  // Verify the HTML available before the client interactions or video can load.
  function firstPaint(content: React.ReactNode, suffix: string, title: string) {
    const markup = renderToStaticMarkup(
      <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
        {content}
      </NextIntlClientProvider>,
    )
    // Mount static HTML under Testing Library's normal cleanup lifecycle.
    const { container: root } = render(<div dangerouslySetInnerHTML={{ __html: markup }} />)
    const page = within(root)
    expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(title)
    expect(root.querySelector('[data-rec="hero.section"] video#space')).toHaveAttribute('src', '/space/sky.mp4')
    expect(root.querySelector('video#space')).toHaveAttribute('poster', '/space/nebula.jpg')
    expect(root.querySelector('[data-rec="hero.constellation"]')).toBeInTheDocument()
    const nav = page.getByRole('navigation')
    expect(nav).toHaveAttribute('data-rec', 'nav.bar')
    expect(nav.querySelector('[data-rec="nav.brand"]')).toHaveAttribute('href', '/' + locale)
    expect(within(nav).getByRole('button', { name: locale === 'en' ? 'Products' : '产品' })).toBeVisible()
    const selector = nav.querySelector('details[data-language-selector]')!
    expect(selector.querySelector('summary')).toBeVisible()
    expect(selector.querySelectorAll('a[hreflang]')).toHaveLength(22)
    for (const [code, label] of Object.entries(localeNames)) {
      const link = selector.querySelector('a[hreflang="' + code + '"]')
      expect(link).toHaveAttribute('href', '/' + code + suffix)
      expect(link).toHaveTextContent(label)
    }
    const footer = within(page.getByRole('contentinfo'))
    expect(footer.getByRole('link', { name: locale === 'en' ? 'Privacy' : '隐私' })).toHaveAttribute('href', '/' + locale + '/privacy')
    expect(footer.getByRole('link', { name: locale === 'en' ? 'Terms' : '条款' })).toHaveAttribute('href', '/' + locale + '/terms')
    expect(footer.getByRole('link', { name: locale === 'en' ? 'Media kit' : '媒体资料' })).toHaveAttribute('href', '/' + locale + '/media-kit')
    return root
  }

  it('renders the localized home, product links and verifiable receipts', async () => {
    const root = firstPaint(await Page({ params }), '', locale === 'en' ? 'The real-time Move engine for AI agents' : '面向 AI 智能体的 实时 Move 引擎')
    const page = within(root)
    expectExternalLink(page.getByRole('link', { name: locale === 'en' ? 'Start building' : '快速入门' }), 'https://dubhe.mintlify.app/quickstart')
    for (const route of Object.keys(productHeadings)) {
      expect(root.querySelector('article#' + route + ' a')).toHaveAttribute('href', '/' + locale + '/' + route)
    }
    const example = page.getByRole('region', { name: messages.productOverview.home.caseTitle })
    expect(within(example).getByRole('heading', { name: messages.productOverview.home.receipts })).toBeVisible()
    expect(example.querySelectorAll('a[href^="https://scan.obelisk.build/obelisk/tx/"]')).toHaveLength(2)
  })

  it.each(Object.keys(productHeadings) as (keyof typeof productHeadings)[])('keeps %s localized with the correct structured data', async route => {
    const layout = await publicLayouts.find(item => item.route === route)!.load()
    const metadata = layout.generateMetadata ? await layout.generateMetadata({ params }) : layout.metadata!
    expect(metadata.alternates?.canonical).toBe('/' + route)
    expect(metadata.openGraph?.url).toBe('/' + route)
    const children = route === 'wallet' ? await WalletPage({ params }) : null
    const root = firstPaint(await layout.default({ params, children }), '/' + route, productHeadings[route][locale])
    expect(root.querySelector('.switcher a[aria-current="page"]')).toHaveAttribute('href', '/' + locale + '/' + route)
    expect(root.querySelector('#demo')).toBeVisible()
    const schema = root.querySelector('script[type="application/ld+json"]')!
    expect(JSON.parse(schema.textContent!)).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      url: 'https://dubhe.obelisk.build/' + route,
    })
    if (route === 'wallet') {
      expect(root.querySelector('#wallet-recovery')).toHaveTextContent(messages.productOverview.wallet.recoverTitle)
    }
  })
})

describe('public route layout and search metadata contracts', () => {
  const spaceShellRoutes = new Set(['contact', 'privacy', 'terms', 'media-kit'])

  it('redirects /os layout directly to /engine', async () => {
    const { permanentRedirect } = await import('next/navigation')
    const osLayout = await import('../app/[locale]/os/layout')
    await osLayout.default({ children: null, params: Promise.resolve({ locale: 'zh-CN' }) })
    expect(permanentRedirect).toHaveBeenCalledWith('/zh-CN/engine')
    expect(osLayout.metadata.robots).toEqual({ index: false, follow: false })
  })

  it('renders media-kit layout inside the deep-space shell', async () => {
    const mediaKitLayout = await import('../app/[locale]/media-kit/layout')
    const markup = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" messages={english} timeZone="UTC">
        {await mediaKitLayout.default({ children: <h1>Media Kit</h1>, params: Promise.resolve({ locale: 'en' }) })}
      </NextIntlClientProvider>,
    )
    const { container } = render(<div dangerouslySetInnerHTML={{ __html: markup }} />)
    expect(container.querySelector('[data-space]')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Media Kit' })).toBeVisible()
  })

  it('publishes only active public routes in sitemap.xml without retired legacy slugs', async () => {
    const sitemapMod = await import('../app/[locale]/sitemap')
    const entries = sitemapMod.default()
    const urls = entries.map((e) => e.url)
    expect(urls).toEqual([
      'https://dubhe.obelisk.build',
      'https://dubhe.obelisk.build/engine',
      'https://dubhe.obelisk.build/channel',
      'https://dubhe.obelisk.build/wallet',
      'https://dubhe.obelisk.build/media-kit',
      'https://dubhe.obelisk.build/privacy',
      'https://dubhe.obelisk.build/terms',
      'https://dubhe.obelisk.build/contact',
    ])
    for (const retired of ['/os', '/grants', '/token', '/foundation', '/labs']) {
      expect(urls.some((u) => u.endsWith(retired))).toBe(false)
    }
    expect(Object.keys(entries[0]!.alternates?.languages ?? {})).toHaveLength(22)
  })

  it('mounts SpaceShell navigation interactions cleanly without hero media elements', async () => {
    const { mountSpace } = await import('../components/deep-space/mount-space.js')
    const { SpaceShell } = await import('../components/deep-space/SpacePage')
    const markup = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" messages={english} timeZone="UTC">
        <SpaceShell locale="en" routePath="contact">
          <h1>Contact</h1>
        </SpaceShell>
      </NextIntlClientProvider>,
    )
    const { container } = render(<div dangerouslySetInnerHTML={{ __html: markup }} />)
    const root = container.querySelector('[data-space]')!
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })))
    const cleanup = mountSpace(root, 'subpage', english.space)
    const header = root.querySelector('header')!
    expect(header).toHaveClass('solid')
    const menuBtn = root.querySelector('#menu') as HTMLButtonElement
    const productsBtn = root.querySelector('.dropdown button') as HTMLButtonElement
    const pop = root.querySelector('.pop') as HTMLElement
    menuBtn.click()
    expect(header).toHaveClass('open')
    expect(menuBtn.getAttribute('aria-expanded')).toBe('true')
    productsBtn.click()
    expect(pop.hidden).toBe(false)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(pop.hidden).toBe(true)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(header).not.toHaveClass('open')
    const search = root.querySelector('[data-language-selector] input') as HTMLInputElement
    search.value = '日本語'
    search.dispatchEvent(new Event('input'))
    const visibleLangs = [...root.querySelectorAll('[data-language-selector] a[hreflang]')].filter((a) => !(a as HTMLElement).hidden)
    expect(visibleLangs).toHaveLength(1)
    expect(visibleLangs[0]!.getAttribute('href')).toBe('/ja/contact')
    cleanup()
  })

  it.each(publicLayouts.filter(item => item.route !== 'os'))('$route keeps its canonical URL, structured data, navigation and page content aligned', async ({ route, schemaType, load }) => {
    const product = route in productHeadings
    const usesSpaceNav = product || spaceShellRoutes.has(route)
    const locale = product ? 'fr' : 'en'
    const messages = product ? french : english
    const params = Promise.resolve({ locale })
    const routeModule = await load()
    const metadata = routeModule.generateMetadata ? await routeModule.generateMetadata({ params }) : routeModule.metadata!
    expect(metadata.alternates?.canonical).toBe(`/${route}`)
    expect(metadata.openGraph?.url).toBe(`/${route}`)

    const content = product ? (route === 'wallet' ? await WalletPage({ params }) : null) : <h1>{`${route} product and community information`}</h1>
    const markup = renderToStaticMarkup(
      <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
        {await routeModule.default({ children: content, params })}
      </NextIntlClientProvider>,
    )
    const { container } = render(<div dangerouslySetInnerHTML={{ __html: markup }} />)
    const main = screen.getByRole('main')
    const heading = product ? messages.space[route as keyof typeof productHeadings] : null
    expect(within(main).getByRole('heading', {
      level: 1,
      name: heading ? `${heading.title} ${heading.accent}` : `${route} product and community information`,
    })).toBeVisible()
    const nav = within(screen.getByRole('navigation'))
    expect(nav.getByRole('button', { name: usesSpaceNav ? messages.space.shared.products : messages.navigation.build, exact: true })).toBeVisible()
    const footer = within(screen.getByRole('contentinfo'))
    const links = usesSpaceNav ? messages.space.shared : messages.footer.links
    expect(footer.getByRole('link', { name: links.privacy })).toHaveAttribute('href', '/' + locale + '/privacy')
    expect(footer.getByRole('link', { name: links.terms })).toHaveAttribute('href', '/' + locale + '/terms')

    const schema = container.querySelector('script[type="application/ld+json"]')
    if (['grants', 'incubation', 'token', 'portal', 'proposal'].includes(route)) {
      expect(schema).toBeNull()
      expect(metadata.description).not.toMatch(/await confirmation|sample data|not a verified/)
      expect(metadata.openGraph?.description).toBe(metadata.description)
    } else {
      const structured = JSON.parse(schema!.textContent!)
      expect(structured['@context']).toBe('https://schema.org')
      expect(structured['@type']).toBe(schemaType)
      if (structured.url) {
        expect(new URL(structured.url).origin).toBe('https://dubhe.obelisk.build')
      }
    }
  })
})
