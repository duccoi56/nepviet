<<<<<<< HEAD
// Nếp Việt PWA Service Worker — v7.3.1 (Offline-First + 72 Customs)
const CACHE_NAME = 'nep-viet-v7.3.1';
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./styles.min.css",
  "./lucide-lite.js",
  "./vn-map.js",
  "./data/nepviet-data.js",
  "./fonts/be-vietnam-pro-latin-400-italic.woff2",
  "./fonts/be-vietnam-pro-latin-400.woff2",
  "./fonts/be-vietnam-pro-latin-500.woff2",
  "./fonts/be-vietnam-pro-latin-600.woff2",
  "./fonts/be-vietnam-pro-latin-700.woff2",
  "./fonts/be-vietnam-pro-vietnamese-400-italic.woff2",
  "./fonts/be-vietnam-pro-vietnamese-400.woff2",
  "./fonts/be-vietnam-pro-vietnamese-500.woff2",
  "./fonts/be-vietnam-pro-vietnamese-600.woff2",
  "./fonts/be-vietnam-pro-vietnamese-700.woff2",
  "./fonts/newsreader-latin-400-italic.woff2",
  "./fonts/newsreader-latin-400.woff2",
  "./fonts/newsreader-latin-500-italic.woff2",
  "./fonts/newsreader-latin-500.woff2",
  "./fonts/newsreader-latin-600.woff2",
  "./fonts/newsreader-latin-700.woff2",
  "./fonts/newsreader-vietnamese-400-italic.woff2",
  "./fonts/newsreader-vietnamese-400.woff2",
  "./fonts/newsreader-vietnamese-500-italic.woff2",
  "./fonts/newsreader-vietnamese-500.woff2",
  "./fonts/newsreader-vietnamese-600.woff2",
  "./fonts/newsreader-vietnamese-700.woff2",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./photos/ca-hue-song-huong.webp",
  "./photos/ca-tru-hat-a-dao.webp",
  "./photos/cho-phien-cho-tet.webp",
  "./photos/chol-chnam-thmay-khmer.webp",
  "./photos/cong-chieng-tay-nguyen.webp",
  "./photos/cuoi-hoi-truyen-thong.webp",
  "./photos/don-ca-tai-tu-nam-bo.webp",
  "./photos/dong-tho-nhap-trach.webp",
  "./photos/gio-to-nghe-truyen-thong.webp",
  "./photos/hat-xoan-phu-tho.webp",
  "./photos/hoi-bai-choi-trung-bo.webp",
  "./photos/khai-but-xin-chu.webp",
  "./photos/le-bo-ma-po-thi-gia-rai-ba-na.webp",
  "./photos/le-cap-sac-nguoi-dao.webp",
  "./photos/le-cung-ben-nuoc-e-de.webp",
  "./photos/le-cung-ong-ba-nam-bo.webp",
  "./photos/le-hoi-ba-chua-xu-nui-sam.webp",
  "./photos/le-hoi-cau-ngu-ca-ong.webp",
  "./photos/le-hoi-cho-tinh-khau-vai.webp",
  "./photos/le-hoi-dinh-lang.webp",
  "./photos/le-hoi-dua-voi-buon-don.webp",
  "./photos/le-hoi-gau-tao-nguoi-mong.webp",
  "./photos/le-hoi-giong-phu-dong.webp",
  "./photos/le-hoi-kate-nguoi-cham.webp",
  "./photos/le-hoi-long-tong-tay-nung.webp",
  "./photos/le-hoi-ok-om-bok-khmer.webp",
  "./photos/le-khao-le-the-linh-hoang-sa.webp",
  "./photos/le-mung-lua-moi-xo-dang.webp",
  "./photos/le-ta-dat-cuoi-nam.webp",
  "./photos/le-vu-lan-ram-thang-bay.webp",
  "./photos/mam-co-truyen-thong.webp",
  "./photos/mua-roi-nuoc-bac-bo.webp",
  "./photos/nghe-det-chieu-coi-dinh-yen.webp",
  "./photos/nghe-det-lua-van-phuc.webp",
  "./photos/nghe-duc-dong-dai-bai.webp",
  "./photos/nghe-giay-do-buoi.webp",
  "./photos/nghe-gom-bat-trang.webp",
  "./photos/nghe-gom-bau-truc-cham.webp",
  "./photos/nghe-non-la-bai-tho-hue.webp",
  "./photos/nghe-nuoc-mam-phu-quoc.webp",
  "./photos/nghe-son-mai-ha-thai.webp",
  "./photos/nghe-thuat-uong-tra-viet.webp",
  "./photos/nghe-thuat-xoe-thai.webp",
  "./photos/nghi-le-tang-ma.webp",
  "./photos/nha-nhac-cung-dinh-hue.webp",
  "./photos/ong-cong-ong-tao.webp",
  "./photos/quan-ho-bac-ninh.webp",
  "./photos/sinh-con-day-thang-thoi-noi.webp",
  "./photos/tet-doan-ngo.webp",
  "./photos/tet-ha-nguyen-com-moi.webp",
  "./photos/tet-han-thuc.webp",
  "./photos/tet-khu-cu-te-ha-nhi.webp",
  "./photos/tet-nguyen-dan.webp",
  "./photos/tet-nguyen-tieu.webp",
  "./photos/tet-thanh-minh.webp",
  "./photos/tet-trung-thu.webp",
  "./photos/tho-cung-to-tien.webp",
  "./photos/tho-thanh-hoang-ong-dia-than-tai.webp",
  "./photos/thuc-hanh-then-tay-nung-thai.webp",
  "./photos/tin-nguong-hung-vuong.webp",
  "./photos/tin-nguong-tho-mau.webp",
  "./photos/tranh-dan-gian-dong-ho.webp",
  "./photos/tuc-cai-tang-sang-cat.webp",
  "./photos/tuc-dat-ten-tranh-huy.webp",
  "./photos/tuc-giai-han-cau-an-dau-nam.webp",
  "./photos/tuc-ket-cha-lang-xa.webp",
  "./photos/tuc-khai-truong-mo-hang.webp",
  "./photos/tuc-le-truong-thanh-nhap-lang.webp",
  "./photos/tuc-mung-tho.webp",
  "./photos/tuc-nhuom-rang-den.webp",
  "./photos/tuc-xong-dat-mung-tuoi.webp",
  "./photos/van-hoa-trau-cau-giao-tiep.webp"
=======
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
>>>>>>> main
];

self.addEventListener('install', (event) => {
  event.waitUntil(
<<<<<<< HEAD
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
=======
    caches.open(CORE_CACHE).then(cache =>
      Promise.allSettled(
        CORE_ASSETS.map(url =>
          cache.add(url).catch(() => null)
        )
      )
    )
>>>>>>> main
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
<<<<<<< HEAD
          .filter((k) => k.startsWith('nep-viet-') && k !== CACHE_NAME && k !== 'nep-viet-tts-audio-v1')
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
=======
          .filter(k =>
            k.startsWith('nep-viet-') &&
            k !== CORE_CACHE &&
            k !== RUNTIME_CACHE &&
            !PERSISTENT_CACHES.has(k)
          )
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
>>>>>>> main
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return resp;
        })
        .catch(() => caches.match(req).then((m) => m || caches.match('./index.html')))
    );
    return;
  }

<<<<<<< HEAD
=======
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
>>>>>>> main
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return resp;
      });
    })
  );
});
