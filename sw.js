
const CACHE = 'reed-86baec9cf676';
const FILES = ["/","/index.html","/LICENSE","/manifest.webmanifest","/locales/vi/manifest.webmanifest","/locales/zh-Hans/manifest.webmanifest","/favicon-32.png","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/apple-touch-icon.png","/scorefolio-v3-192.png","/scorefolio-v3-512.png","/scorefolio-v3-180.png","/scorefolio-v3-32.png","/scorefolio-v3-maskable.png","/offline-assets.json","/assets/index-CeJoCfgI.js","/assets/ScoreView-BFqAAPJF.js","/assets/es-mIKuBDqn.js","/assets/esm-BV_g63Kj.js","/assets/esm-ByyHWahX.js","/assets/esm-Dd7BSEEc.js","/assets/esm-jdIGYUFa.js","/assets/ort.wasm.bundle.min-BCCUVe-_.js","/assets/paddleocr-CbpOsyvh.js","/assets/pdf-B3RWzmXx.js","/assets/render-export-DyQ5REXq.js","/assets/runtime-mQSXGKYI.js","/assets/runtime.browser-D_gS2CoV.js","/assets/slur-DPRchKVs.js","/assets/web-CUyPiEJC.js","/assets/web-D-MHT_fe.js","/assets/web-lJz4fAHY.js","/assets/dizi-67-a6QIjTXv.wav","/assets/dizi-68-25zHN7UJ.wav","/assets/dizi-69-CfbA5khQ.wav","/assets/dizi-70-CUn_xkDm.wav","/assets/dizi-71-Dpj2hV7R.wav","/assets/dizi-72-CAPpMKQ8.wav","/assets/dizi-73-DIp2RuwY.wav","/assets/dizi-74-Dd9rkUi2.wav","/assets/dizi-75-C3iG8zwf.wav","/assets/dizi-76-D7JhN43T.wav","/assets/dizi-77-BdSuUZpv.wav","/assets/dizi-78-BaXiK55q.wav","/assets/dizi-79-CCbeWJ2I.wav","/assets/dizi-80-BQojfGfx.wav","/assets/dizi-81-C37QmLgn.wav","/assets/dizi-82-DwnF0pj5.wav","/assets/dizi-83-rCQ1e-iB.wav","/assets/dizi-84-DQr-gZjx.wav","/assets/dizi-85-DahmnTeK.wav","/assets/dizi-86-DYev_t5v.wav","/assets/dizi-87-saBpQahA.wav","/assets/dizi-88-D0fI7HrB.wav","/assets/dizi-89-Cj9xqM9W.wav","/assets/dizi-90-CIPkiLmg.wav","/assets/dizi-91-D8ufWgok.wav","/assets/flute-reference-6mrKwr17.jpg","/assets/index-Ba9pAAOh.css","/assets/ort-wasm-simd-threaded-DN_1uOdW.mjs","/assets/pdf.worker.min-CIqJB0yW.mjs","/assets/scan.worker-D_O-NXux.js","/assets/jianpu-CJNiNI13.js","/assets/model-3u9V5YjB.js","/assets/notedata-cvg53f0K.js","/assets/ocr.worker-9pePQKRP.js","/assets/ort.wasm.bundle.min-BF1EzGo8.js","/assets/ort.wasm.bundle.min-_hLxWYQx.js","/assets/paddleocr-yJrYQy3E.js","/assets/rasterglyphs-0DewHil_.js","/assets/rasterglyphs-CDj7Ghuu.js","/assets/rasterpage-CNR9mcXB.js","/assets/recognize-DyC8qUCe.js","/assets/rolldown-runtime-CAoDHAWh.js","/assets/runtime-DoQsaq9q.js","/assets/runtime.browser-YePo7Fgb.js","/assets/score-CcHhj1Ke.js","/assets/toxml-BNhT-1gg.js"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('reed-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_UPDATE') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    // The installed shell and its hashed assets are one release. Do not wait for
    // a sleeping/unreachable LAN server before opening a cached Home Screen app.
    const path = new URL(event.request.url).pathname;
    if (path !== '/' && path !== '/index.html') return;
    event.respondWith(caches.open(CACHE).then(async cache => {
      const cached = await cache.match('/index.html', { ignoreVary: true });
      if(cached?.redirected){const headers=new Headers(cached.headers);headers.delete('content-encoding');headers.delete('content-length');return new Response(cached.body,{status:200,headers});}
      return cached || fetch(event.request);
    }));
  } else {
    // These are same-origin static build assets. Preview servers can add Vary: Origin,
    // while module fetches and precache requests carry different Origin headers.
    event.respondWith(caches.open(CACHE).then(async cache => {
      const path = new URL(event.request.url).pathname;
      const range = event.request.headers.get('Range');
      // Safari media playback needs byte ranges, including when the recording is offline.
      if (range && (path.startsWith('/redist/cbf/')||path.startsWith('/redist/technique-refs/'))) {
        let full = await cache.match(path, { ignoreVary: true });
        if (!full) { full = await fetch(path); if (!full.ok) return full; await cache.put(path, full.clone()); }
        const bytes = await full.arrayBuffer(), match = /^bytes=(\d*)-(\d*)$/.exec(range);
        if (!match || !match[1] && !match[2]) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + bytes.byteLength } });
        const start = match[1] ? Number(match[1]) : Math.max(0, bytes.byteLength - Number(match[2]));
        const end = Math.min(bytes.byteLength - 1, match[1] && match[2] ? Number(match[2]) : bytes.byteLength - 1);
        if (start > end || start >= bytes.byteLength) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + bytes.byteLength } });
        return new Response(bytes.slice(start, end + 1), { status: 206, headers: { 'Content-Type': full.headers.get('Content-Type') || 'audio/wav', 'Accept-Ranges': 'bytes', 'Content-Length': String(end - start + 1), 'Content-Range': 'bytes ' + start + '-' + end + '/' + bytes.byteLength } });
      }
      const cached = await cache.match(event.request, { ignoreVary: true });
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok && response.status !== 206 && !event.request.headers.has('X-Reed-Offline-Pack') && (path.startsWith('/redist/') || path.startsWith('/assets/'))) await cache.put(event.request, response.clone());
      return response;
    }));
  }
});
