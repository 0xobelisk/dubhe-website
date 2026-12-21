// Workers can ignore Content-Length on a generic ReadableStream. Use the
// platform's fixed-size stream when available, without requiring it in Node.
type FixedStream = new (size: number) => {
  readable: ReadableStream<Uint8Array>
  writable: WritableStream<Uint8Array>
}

function sliceStream(source: ReadableStream<Uint8Array>, skip: number, size: number) {
  const reader = source.getReader()
  let remaining = size
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (remaining > 0) {
        const { done, value } = await reader.read()
        if (done) throw new Error('Video ended before the requested range')
        if (value.byteLength <= skip) {
          skip -= value.byteLength
          continue
        }
        const piece = value.subarray(skip, skip + remaining)
        skip = 0
        remaining -= piece.byteLength
        controller.enqueue(piece)
        if (remaining === 0) {
          controller.close()
          void reader.cancel().catch(() => {})
        }
        return
      }
    },
    cancel(reason) { return reader.cancel(reason) },
  })
  const Fixed = (globalThis as typeof globalThis & { FixedLengthStream?: FixedStream }).FixedLengthStream
  if (!Fixed) return stream
  const fixed = new Fixed(size)
  // pipeTo forwards read errors to the response and cancellation to the asset.
  void stream.pipeTo(fixed.writable).catch(() => {})
  return fixed.readable
}

function matchesIfRange(condition: string | null, headers: Headers) {
  if (!condition) return true
  if (condition.startsWith('"')) return condition === headers.get('ETag')
  return !condition.startsWith('W/') && condition === headers.get('Last-Modified')
}

/** Serve a full, uncompressed MP4 from ASSETS as one HTTP byte range. */
export async function serveFilm(request: Request, asset: Response): Promise<Response> {
  if (asset.status !== 200 || !['GET', 'HEAD'].includes(request.method)) return asset

  const headers = new Headers(asset.headers)
  headers.set('Accept-Ranges', 'bytes')
  if (request.method === 'HEAD') {
    void asset.body?.cancel().catch(() => {})
    return new Response(null, { headers })
  }

  const range = request.headers.get('Range')
  // Ignore unsupported units and multiple ranges, sending the complete file.
  if (!range || !/^bytes=/i.test(range) || range.includes(',') ||
      !matchesIfRange(request.headers.get('If-Range'), headers) || !asset.body) {
    return new Response(asset.body, { headers })
  }

  const length = headers.get('Content-Length')
  let total = length && /^\d+$/.test(length) ? Number(length) : NaN
  let buffered: ArrayBuffer | undefined
  if (!Number.isSafeInteger(total)) {
    // A suffix and a precise Content-Range both require the actual size.
    // Only these two bounded local assets can reach this fallback.
    buffered = await asset.arrayBuffer()
    total = buffered.byteLength
  }

  const match = /^bytes=(\d*)-(\d*)$/i.exec(range)
  const start = match?.[1] ? Number(match[1]) : Math.max(0, total - Number(match?.[2]))
  const end = match?.[1] && match[2] ? Math.min(total - 1, Number(match[2])) : total - 1
  if (!match || start > end || start >= total) {
    if (!buffered) void asset.body.cancel().catch(() => {})
    headers.set('Content-Range', 'bytes */' + total)
    headers.set('Content-Length', '0')
    headers.set('Cache-Control', 'no-store')
    return new Response(null, { status: 416, headers })
  }

  const size = end - start + 1
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + total)
  headers.set('Content-Length', String(size))
  const body = buffered ? new Uint8Array(buffered, start, size)
    : size === total ? asset.body : sliceStream(asset.body, start, size)
  return new Response(body, { status: 206, headers })
}
