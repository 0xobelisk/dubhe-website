import { describe, expect, it } from 'vitest'
import { GET, HEAD } from '../app/llms.txt/route'

describe('/llms.txt route handler', () => {
  it('serves plain-text UTF-8 llms.txt with canonical Dubhe & Obelisk links', async () => {
    const response = await GET()
    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe('text/plain; charset=utf-8')
    expect(response.headers.get('Cache-Control')).toBe('public, max-age=3600, s-maxage=86400')

    const body = await response.text()
    expect(body).not.toContain('\r')
    expect(body.startsWith('# Dubhe Engine\n')).toBe(true)
    expect(body).toContain('https://dubhe.obelisk.build')
    expect(body).toContain('https://dubhe.obelisk.build/en/engine')
    expect(body).toContain('https://dubhe.obelisk.build/en/channel')
    expect(body).not.toContain('https://dubhe.obelisk.build/en/os')
    expect(body).toContain('https://dubhe.obelisk.build/en/wallet')
    expect(body).toContain('https://wallet.dubhe.obelisk.build')
    expect(body).toContain('https://dubhe.mintlify.app/')
    expect(body).toContain('https://obelisk.build')
    expect(body).toContain('https://scan.obelisk.build')
    expect(body).toContain('https://github.com/0xobelisk/dubhe')
    expect(body).toContain('https://dubhe.obelisk.build/sitemap.xml')
    expect(body).not.toContain('dubhe-scan.obelisk.build')
  })

  it('responds to HEAD with 200 and matching plain-text headers', async () => {
    const response = await HEAD()
    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe('text/plain; charset=utf-8')
    expect(response.headers.get('Cache-Control')).toBe('public, max-age=3600, s-maxage=86400')
    expect(await response.text()).toBe('')
  })
})
