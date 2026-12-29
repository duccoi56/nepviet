/*
 * Nếp Việt — Service Worker (PWA Cache & Auto-Update)
 * ---------------------------------------------------
 * HƯỚNG DẪN CẬP NHẬT:
 * Mỗi khi bạn thay đổi nội dung index.html hoặc tài nguyên,
 * chỉ cần tăng số phiên bản ở dòng CACHE_VERSION bên dưới
 * (ví dụ: 'nep-viet-v6.6.1' -> 'nep-viet-v6.6.2').
 * Trình duyệt sẽ tự động tải bản mới, xóa cache cũ (nhưng giữ lại cache ảnh & TTS offline)
 * và bật thông báo "Đã có phiên bản mới của Nếp Việt" cho người dùng bấm Cập nhật.
 */

const CACHE_VERSION = 'nep-viet-v6.8.0';
const CORE_CACHE = `${CACHE_VERSION}-core`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;
const PHOTO_CACHE = 'nep-viet-photos-v1';
const PERSISTENT_CACHES = new Set([PHOTO_CACHE, 'nep-viet-tts-audio-v1']);

// Chỉ precache app shell, dữ liệu lõi, icons & fonts (gọn nhẹ, tránh rớt 1 ảnh làm hỏng offline cache)
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles.min.css',
  './lucide-lite.js',
  './vn-map.js',
  './data/nepviet-data.js',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './fonts/be-vietnam-pro-latin-400.woff2',
  './fonts/be-vietnam-pro-latin-400-italic.woff2',
  './fonts/be-vietnam-pro-latin-500.woff2',
  './fonts/be-vietnam-pro-latin-600.woff2',
  './fonts/be-vietnam-pro-latin-700.woff2',
  './fonts/be-vietnam-pro-vietnamese-400.woff2',
  './fonts/be-vietnam-pro-vietnamese-400-italic.woff2',
  './fonts/be-vietnam-pro-vietnamese-500.woff2',
  './fonts/be-vietnam-pro-vietnamese-600.woff2',
  './fonts/be-vietnam-pro-vietnamese-700.woff2',
  './fonts/newsreader-latin-400.woff2',
  './fonts/newsreader-latin-400-italic.woff2',
  './fonts/newsreader-latin-500.woff2',
  './fonts/newsreader-latin-500-italic.woff2',
  './fonts/newsreader-latin-600.woff2',
  './fonts/newsreader-latin-700.woff2',
  './fonts/newsreader-vietnamese-400.woff2',
  './fonts/newsreader-vietnamese-400-italic.woff2',
  './fonts/newsreader-vietnamese-500.woff2',
  './fonts/newsreader-vietnamese-500-italic.woff2',
  './fonts/newsreader-vietnamese-600.woff2',
  './fonts/newsreader-vietnamese-700.woff2'
];

// Các host API động (TTS / Cloudflare Worker) luôn đi thẳng mạng, không lưu cache
const BYPASS_HOSTS = [
  'workers.dev',
  'api.vieneu.io'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CORE_CACHE).then(cache =>
      Promise.allSettled(
        CORE_ASSETS.map(url =>
          cache.add(url).catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k =>
            k.startsWith('nep-viet-') &&
            k !== CORE_CACHE &&
            k !== RUNTIME_CACHE &&
            !PERSISTENT_CACHES.has(k)
          )
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;

  // Không bao giờ cache request POST/PUT/DELETE hoặc non-http(s)
  if (req.method !== 'GET') return;
  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }
  if (!/^https?:$/.test(url.protocol)) return;

  // Bỏ qua các endpoint TTS / Worker động
  if (BYPASS_HOSTS.some(h => url.hostname.endsWith(h))) return;

  // 1. Trang HTML điều hướng: Network-First (luôn ưu tiên bản mới nhất, dự phòng cache khi ngoại tuyến)
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(resp => {
          if (resp && resp.ok) {
            const clone = resp.clone();
            caches.open(CORE_CACHE).then(cache => cache.put('./index.html', clone)).catch(() => {});
          }
          return resp;
        })
        .catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  // 2. Ảnh minh họa (/photos/*.webp): Cache-First & Lazy Runtime Cache trong kho bền vững PHOTO_CACHE
  if (url.origin === self.location.origin && url.pathname.includes('/photos/')) {
    event.respondWith(
      caches.open(PHOTO_CACHE).then(cache =>
        cache.match(req).then(cached => {
          if (cached) return cached;
          return fetch(req)
            .then(resp => {
              if (resp && resp.ok) {
                cache.put(req, resp.clone()).catch(() => {});
              }
              return resp;
            })
            .catch(() => cached);
        })
      )
    );
    return;
  }

  // 3. Tài nguyên tĩnh & CDN (icons, phông chữ, thư viện, bản đồ): Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then(cached => {
      const networkFetch = fetch(req)
        .then(resp => {
          if (resp && (resp.ok || resp.type === 'opaque')) {
            const clone = resp.clone();
            caches.open(RUNTIME_CACHE).then(cache => cache.put(req, clone)).catch(() => {});
          }
          return resp;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
