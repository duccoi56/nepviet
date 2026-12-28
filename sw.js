/*
 * Nếp Việt — Service Worker (PWA Cache & Auto-Update)
 * ---------------------------------------------------
 * HƯỚNG DẪN CẬP NHẬT:
 * Mỗi khi bạn thay đổi nội dung index.html hoặc tài nguyên,
 * chỉ cần tăng số phiên bản ở dòng CACHE_VERSION bên dưới
 * (ví dụ: 'nep-viet-v6.4.1' -> 'nep-viet-v6.4.1').
 * Trình duyệt sẽ tự động tải bản mới, xóa cache cũ và bật thông báo
 * "Đã có phiên bản mới của Nếp Việt" cho người dùng bấm Cập nhật.
 */

const CACHE_VERSION = 'nep-viet-v6.4.1';
const CORE_CACHE = `${CACHE_VERSION}-core`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles.min.css',
  './lucide.min.js',
  './vn-map.js',
  './data/nepviet-data.js',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './fonts/be-vietnam-pro-latin-400.woff2',
  './fonts/be-vietnam-pro-latin-500.woff2',
  './fonts/be-vietnam-pro-latin-600.woff2',
  './fonts/be-vietnam-pro-latin-700.woff2',
  './fonts/be-vietnam-pro-vietnamese-400.woff2',
  './fonts/be-vietnam-pro-vietnamese-500.woff2',
  './fonts/be-vietnam-pro-vietnamese-600.woff2',
  './fonts/be-vietnam-pro-vietnamese-700.woff2',
  './fonts/newsreader-latin-500.woff2',
  './fonts/newsreader-latin-600.woff2',
  './fonts/newsreader-latin-700.woff2',
  './fonts/newsreader-vietnamese-500.woff2',
  './fonts/newsreader-vietnamese-600.woff2',
  './fonts/newsreader-vietnamese-700.woff2',
  './photos/ca-hue-song-huong.webp',
  './photos/ca-tru-hat-a-dao.webp',
  './photos/cho-phien-cho-tet.webp',
  './photos/chol-chnam-thmay-khmer.webp',
  './photos/cong-chieng-tay-nguyen.webp',
  './photos/cuoi-hoi-truyen-thong.webp',
  './photos/don-ca-tai-tu-nam-bo.webp',
  './photos/dong-tho-nhap-trach.webp',
  './photos/gio-to-nghe-truyen-thong.webp',
  './photos/hat-xoan-phu-tho.webp',
  './photos/hoi-bai-choi-trung-bo.webp',
  './photos/khai-but-xin-chu.webp',
  './photos/le-bo-ma-po-thi-gia-rai-ba-na.webp',
  './photos/le-cap-sac-nguoi-dao.webp',
  './photos/le-cung-ben-nuoc-e-de.webp',
  './photos/le-cung-ong-ba-nam-bo.webp',
  './photos/le-hoi-ba-chua-xu-nui-sam.webp',
  './photos/le-hoi-cau-ngu-ca-ong.webp',
  './photos/le-hoi-cho-tinh-khau-vai.webp',
  './photos/le-hoi-dinh-lang.webp',
  './photos/le-hoi-dua-voi-buon-don.webp',
  './photos/le-hoi-gau-tao-nguoi-mong.webp',
  './photos/le-hoi-giong-phu-dong.webp',
  './photos/le-hoi-kate-nguoi-cham.webp',
  './photos/le-hoi-long-tong-tay-nung.webp',
  './photos/le-hoi-ok-om-bok-khmer.webp',
  './photos/le-khao-le-the-linh-hoang-sa.webp',
  './photos/le-mung-lua-moi-xo-dang.webp',
  './photos/le-vu-lan-ram-thang-bay.webp',
  './photos/mam-co-truyen-thong.webp',
  './photos/mua-roi-nuoc-bac-bo.webp',
  './photos/nghe-gom-bat-trang.webp',
  './photos/nghe-gom-bau-truc-cham.webp',
  './photos/nghe-thuat-uong-tra-viet.webp',
  './photos/nghe-thuat-xoe-thai.webp',
  './photos/nghi-le-tang-ma.webp',
  './photos/nha-nhac-cung-dinh-hue.webp',
  './photos/ong-cong-ong-tao.webp',
  './photos/quan-ho-bac-ninh.webp',
  './photos/sinh-con-day-thang-thoi-noi.webp',
  './photos/tet-doan-ngo.webp',
  './photos/tet-ha-nguyen-com-moi.webp',
  './photos/tet-han-thuc.webp',
  './photos/tet-khu-cu-te-ha-nhi.webp',
  './photos/tet-nguyen-dan.webp',
  './photos/tet-nguyen-tieu.webp',
  './photos/tet-thanh-minh.webp',
  './photos/tet-thuong-nguyen-cung-sao.webp',
  './photos/tet-trung-thu.webp',
  './photos/tho-cung-to-tien.webp',
  './photos/tho-thanh-hoang-ong-dia-than-tai.webp',
  './photos/thuc-hanh-then-tay-nung-thai.webp',
  './photos/tin-nguong-hung-vuong.webp',
  './photos/tin-nguong-tho-mau.webp',
  './photos/tranh-dan-gian-dong-ho.webp',
  './photos/tuc-ket-cha-lang-xa.webp',
  './photos/tuc-mung-tho.webp',
  './photos/tuc-nhuom-rang-den.webp',
  './photos/tuc-xong-dat-mung-tuoi.webp',
  './photos/van-hoa-trau-cau-giao-tiep.webp'
];

// Các host API động (TTS / Cloudflare Worker) luôn đi thẳng mạng, không lưu cache
const BYPASS_HOSTS = [
  'workers.dev',
  'api.vieneu.io'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then(cache => cache.addAll(CORE_ASSETS))
      .catch(() => {})
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k.startsWith('nep-viet-') && k !== CORE_CACHE && k !== RUNTIME_CACHE)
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

  // 2. Tài nguyên tĩnh & CDN (icons, phông chữ, thư viện, bản đồ): Stale-While-Revalidate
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
