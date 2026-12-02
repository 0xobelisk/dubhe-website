import app from 'vinext/server/fetch-handler';
import { handleDownload } from '../lib/mediakit/download';

type WorkerEnvironment = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  SITE_DEPLOYMENT?: string;
};

export default {
  async fetch(
    request: Request,
    env: WorkerEnvironment,
    context: Parameters<typeof app.fetch>[2],
  ): Promise<Response> {
    const url = new URL(request.url);
    let response: Response;
    if (url.pathname === '/api/download' && (request.method === 'GET' || request.method === 'HEAD')) {
      response = await handleDownload(request, (path, method) => {
        const asset = new URL('/' + path.map(encodeURIComponent).join('/'), url);
        return env.ASSETS.fetch(new Request(asset, { method }));
      });
    } else {
      response = await app.fetch(request, env, context);
    }

    if (env.SITE_DEPLOYMENT !== 'preview') return response;
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, { status: response.status, headers });
  },
};
