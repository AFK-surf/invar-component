// What invar.style's Worker does before its static files: the app's .wasm goes out as `pack.mjs` packed it, a good fifth
// smaller than what the edge packs as it sends. Nothing else comes through here (`run_worker_first` in `wrangler.jsonc`).
export default {
  async fetch(request, env) {
    // (the edge rewrites Accept-Encoding; what the browser itself said is in `cf`)
    const takes = request.cf?.clientAcceptEncoding ?? request.headers.get('Accept-Encoding') ?? '';
    const asks = request.method === 'GET' || request.method === 'HEAD';
    if (asks && /\bbr\b(?!\s*;\s*q=0(\.0*)?\s*(,|$))/i.test(takes) && !request.headers.has('Range')) {
      const url = new URL(request.url);
      url.pathname += '.br';
      const packed = await env.ASSETS.fetch(url, { method: request.method });
      if (packed.status === 200) {
        const headers = new Headers({
          'Content-Type': 'application/wasm',
          'Content-Encoding': 'br',
          'Vary': 'Accept-Encoding',
          'Cache-Control': 'public, max-age=31536000, immutable, no-transform',
          'X-Content-Type-Options': 'nosniff',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        });
        for (const name of ['Content-Length', 'ETag']) if (packed.headers.has(name)) headers.set(name, packed.headers.get(name));
        return new Response(packed.body, { encodeBody: 'manual', headers });
      }
      await packed.body?.cancel();
    }
    return env.ASSETS.fetch(request);
  },
};
