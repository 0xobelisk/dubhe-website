import { describe, expect, it } from 'vitest'
import { serveFilm } from './film-range'

const film = '0123456789'
const headers = { 'Content-Type': 'video/mp4', 'Content-Length': '10', ETag: '"v1"', 'Last-Modified': 'Sat, 01 Jan 2022 00:00:00 GMT' }
function request(range?: string, method = 'GET', ifRange?: string) {
  const r = new Request('https://example.org/sky.mp4', { method })
  const h = r.headers
  if (range) h.set('Range', range)
  if (ifRange) h.set('If-Range', ifRange)
  return r
}

describe('serveFilm', () => {
  it.each([
    ['bytes=0-1', '01', '0-1'],
    ['bytes=3-6', '3456', '3-6'],
    ['bytes=3-', '3456789', '3-9'],
    ['bytes=0-', film, '0-9'],
    ['bytes=-3', '789', '7-9'],
    ['bytes=-50', film, '0-9'],
    ['bytes=8-999', '89', '8-9'],
  ])('handles %s', async (range, expected, span) => {
    const response = await serveFilm(request(range), new Response(film, { headers }))
    expect(response.status).toBe(206)
    expect(response.headers.get('Content-Range')).toBe('bytes ' + span + '/10')
    expect(response.headers.get('Content-Length')).toBe(String(expected.length))
    expect(response.headers.get('Accept-Ranges')).toBe('bytes')
    expect(response.headers.get('Content-Type')).toBe('video/mp4')
    expect(response.headers.get('ETag')).toBe('"v1"')
    expect(await response.text()).toBe(expected)
  })

  it.each(['bytes=10-', 'bytes=4-0', 'bytes=-0', 'bytes=-', 'bytes=abc'])('rejects %s', async range => {
    const response = await serveFilm(request(range), new Response(film, { headers }))
    expect(response.status).toBe(416)
    expect(response.headers.get('Content-Range')).toBe('bytes */10')
    expect(response.headers.get('Content-Length')).toBe('0')
    expect(await response.text()).toBe('')
  })

  it.each([undefined, 'items=0-1', 'bytes=0-1,4-5'])('returns the whole asset for %s', async range => {
    const response = await serveFilm(request(range), new Response(film, { headers }))
    expect(response.status).toBe(200)
    expect(response.headers.get('Accept-Ranges')).toBe('bytes')
    expect(await response.text()).toBe(film)
  })

  it('ignores a Range on HEAD, preserving full response metadata', async () => {
    const response = await serveFilm(request('bytes=2-3', 'HEAD'), new Response(null, { headers }))
    expect(response.status).toBe(200)
    expect(response.body).toBeNull()
    expect(response.headers.get('Accept-Ranges')).toBe('bytes')
    expect(response.headers.get('Content-Length')).toBe('10')
    expect(response.headers.has('Content-Range')).toBe(false)
  })

  it('preserves upstream errors and existing partial responses', async () => {
    for (const status of [404, 206, 304]) {
      const asset = new Response(null, { status })
      expect(await serveFilm(request('bytes=0-1'), asset)).toBe(asset)
    }
  })

  it('honors If-Range validators', async () => {
    for (const tag of ['"v1"', headers['Last-Modified'], '"v2"', 'W/"v1"']) {
      const response = await serveFilm(request('bytes=3-', 'GET', tag), new Response(film, { headers }))
      expect(await response.text()).toBe(tag === '"v1"' || tag === headers['Last-Modified'] ? '3456789' : film)
    }
  })

  it('computes a suffix range even without a Content-Length header', async () => {
    const response = await serveFilm(request('bytes=-2'), new Response(film))
    expect(response.headers.get('Content-Range')).toBe('bytes 8-9/10')
    expect(await response.text()).toBe('89')
    const empty = await serveFilm(request('bytes=0-1'), new Response(''))
    expect(empty.status).toBe(416)
    expect(empty.headers.get('Content-Range')).toBe('bytes */0')
  })

  it('skips chunks and cancels the unread tail after a small probe', async () => {
    let reads = 0, cancelled = false
    const source = new ReadableStream<Uint8Array>({
      pull(controller) {
        if (reads >= 10) controller.close()
        else controller.enqueue(new Uint8Array([reads++, reads++]))
      },
      cancel() { cancelled = true },
    }, { highWaterMark: 0 })
    const response = await serveFilm(request('bytes=3-4'), new Response(source, { headers }))
    expect(Array.from(new Uint8Array(await response.arrayBuffer()))).toEqual([3, 4])
    expect(reads).toBe(6)
    expect(cancelled).toBe(true)
  })

  it('streams an open range without collecting the entire body', async () => {
    const source = new ReadableStream<Uint8Array>({
      start(controller) { controller.enqueue(new Uint8Array([1])) },
    })
    const response = await serveFilm(request('bytes=0-'), new Response(source, { headers }))
    const reader = response.body!.getReader()
    expect((await reader.read()).value).toEqual(new Uint8Array([1]))
    await reader.cancel()
  })
})
