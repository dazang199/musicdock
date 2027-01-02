/* 音乐坞随身版 Service Worker
   外壳离线可开；歌单 JSON 缓存兜底；音频直连不缓存。 */
const VERSION = "musicdock-poke-v50";
const SHELL = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "hls.min.js",
  "lg_data.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "icon-180.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.all(SHELL.map(async url => {
      try { await cache.add(new Request(url, { cache: "reload" })); } catch {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function isApi(url) {
  return url.hostname.includes("qijieya") || url.hostname.includes("injahow") || url.pathname.startsWith("/api/");
}

/* 播放直链：接口 302 到 CDN 音频流，路径不带 .mp3，必须整条放行，
   一旦被 respondWith 接管（clone/cache.put），媒体流会卡住不再前进 */
function isStream(url) {
  return url.searchParams.get("type") === "url";
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  // 所有音频元素请求（含无后缀、带签名的 Audius/CDN 流）一律直连，不进缓存
  if (req.destination === "audio") return;
  const url = new URL(req.url);

  // 音频流：完全放行，绝不缓存
  if (isStream(url)) return;
  if (/\.(mp3|flac|m4a|aac|wav|ogg)(\?|$)/i.test(url.pathname) || req.headers.get("range")) return;

  // 音源接口：网络优先，失败回缓存
  if (isApi(url)) {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok || res.status === 206) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      } catch (e) {
        const hit = await caches.match(req);
        if (hit) return hit;
        throw e;
      }
    })());
    return;
  }

  // 同源：导航 network-first，静态 stale-while-revalidate
  if (url.origin === location.origin) {
    if (req.mode === "navigate") {
      event.respondWith((async () => {
        try { return await fetch(req); }
        catch { return (await caches.match("index.html")) || (await caches.match("./")) || new Response("离线", { status: 503 }); }
      })());
      return;
    }
    event.respondWith((async () => {
      const cached = await caches.match(req);
      const network = fetch(req).then(res => {
        if (res.ok) caches.open(VERSION).then(c => c.put(req, res.clone())).catch(() => {});
        return res;
      }).catch(() => null);
      return cached || (await network) || new Response("", { status: 504 });
    })());
  }
});




