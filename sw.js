// Nếp Việt PWA Service Worker — v13.5.0 (Offline-First · 120 Customs · 65 Prayers · 8 Life Events · 18 Feasts · 24 Comparisons · 200 Quizzes · 200 Glossary · 8 Podcasts · 140 Photos · 360 Proverbs)
const CACHE_NAME = 'nep-viet-v13.5.0';
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./styles.min.css",
  "./lucide-lite.js",
  "./vn-map.js",
  "./data/nepviet-data.js",
  "./js/nepviet-core.js",
  "./js/nepviet-heritage-tools.js",
  "./js/nepviet-gallery-ics.js",
  "./js/nepviet-features.js",
  "./js/nepviet-family-tree.js",
  "./js/nepviet-feast.js",
  "./js/nepviet-solar-terms.js",
  "./js/nepviet-audio-collections.js",
  "./js/nepviet-life-events.js",
  "./js/nepviet-proverbs-hub.js",
  "./js/nepviet-perf-cache.js",
  "./js/nepviet-a11y-polish.js",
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
  "./photos/van-hoa-trau-cau-giao-tiep.webp",
  "./photos/nha-go-ba-gian-nha-ruong.webp",
  "./photos/ao-dai-ngu-than-trang-phuc.webp",
  "./photos/dan-bau-nhac-cu-dan-toc.webp",
  "./photos/trong-dong-dong-son.webp",
  "./photos/mua-lan-su-rong.webp",
  "./photos/ruou-can-tay-nguyen.webp",
  "./photos/keo-co-truyen-thong.webp",
  "./photos/dau-vat-hoi-xuan.webp",
  "./photos/danh-du-hoi-xuan.webp",
  "./photos/o-an-quan-tro-choi.webp",
  "./photos/cho-noi-mien-tay.webp",
  "./photos/banh-chung-banh-day-truyen-thuyet.webp",
  "./photos/mam-ngu-qua-bac-trung-nam.webp",
  "./photos/ngoi-nha-rong-tay-nguyen.webp",
  "./photos/dinh-lang-cham-khac-go.webp",
  "./photos/hoa-van-trong-dong-ngoc-lu.webp",
  "./photos/am-tra-sen-ha-noi.webp",
  "./photos/goi-banh-chung-dem-giao-thua.webp",
  "./photos/mua-sap-tay-bac.webp",
  "./photos/hat-vi-giam-nghe-tinh.webp",
  "./photos/nghe-dan-may-tre-phu-vinh.webp",
  "./photos/lang-huong-thuy-xuan-hue.webp",
  "./photos/gom-chu-dau-hai-duong.webp",
  "./photos/nghe-lam-muoi-sa-huynh.webp",
  "./photos/com-lang-vong-ha-noi.webp",
  "./photos/van-hoa-pho-viet-nam.webp",
  "./photos/ca-phe-vot-sai-gon.webp",
  "./photos/nghe-dong-xuong-ghe-long-hau.webp",
  "./photos/cheo-co-dong-bang-bac-bo.webp",
  "./photos/det-tho-cam-vung-cao.webp",
  "./photos/hat-tuong-co-truyen.webp",
  "./photos/hat-xam-pho-co.webp",
  "./photos/nghe-thuat-cai-luong-nam-bo.webp",
  "./photos/le-hoi-dua-ghe-ngo-khmer.webp",
  "./photos/le-hoi-den-tran-khai-an.webp",
  "./photos/nghe-lam-tuong-ban-hung-yen.webp",
  "./photos/van-hoa-bun-bo-hue.webp",
  "./photos/le-hoi-chua-huong.webp",
  "./photos/le-cung-giao-thua.webp",
  "./photos/tuc-cung-ram-mung-mot.webp",
  "./photos/le-hoi-phu-day-nam-dinh.webp",
  "./photos/tuc-hai-loc-dau-xuan.webp",
  "./photos/tuc-lai-mat-sau-cuoi.webp",
  "./photos/tuc-nhap-hoc-le-khai-tam.webp",
  "./photos/tuc-thuong-luong-mung-nha-moi.webp",
  "./photos/le-hoi-yen-tu-quang-ninh.webp",
  "./photos/le-hoi-nghinh-ong-can-gio.webp",
  "./photos/van-hoa-banh-mi-viet-nam.webp",
  "./photos/van-hoa-com-tam-sai-gon.webp",
  "./photos/nghe-cham-bac-dong-xam.webp",
  "./photos/nghe-non-ngua-phu-gia.webp",
  "./photos/nghe-banh-tet-tra-cuon.webp",
  "./photos/mua-roi-can-dan-gian.webp",
  "./photos/ho-khoan-le-thuy.webp",
  "./photos/gom-bat-trang-men-lam-can-canh.webp",
  "./photos/cham-bac-dong-xam-can-canh.webp",
  "./photos/lua-van-phuc-hoa-van-can-canh.webp",
  "./photos/ao-dai-ngu-than-khuy-nut-can-canh.webp",
  "./photos/tra-sen-tay-ho-am-tu-sa-can-canh.webp",
  "./photos/tranh-dong-ho-ban-khac-go-can-canh.webp",
  "./photos/banh-mi-viet-nam-nhan-can-canh.webp",
  "./photos/mam-cung-giao-thua-can-canh.webp",
  "./photos/mung-tho-tra-dao-can-canh.webp",
  "./photos/doan-ngo-ruou-nep-banh-tro-can-canh.webp",
  "./photos/non-la-bai-tho-hue-can-canh.webp",
  "./photos/com-lang-vong-la-sen-can-canh.webp",
  "./photos/pho-ha-noi-nuoc-dung-can-canh.webp",
  "./photos/trung-thu-den-ong-sao-banh-nuong-can-canh.webp"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k.startsWith('nep-viet-') && k !== CACHE_NAME && k !== 'nep-viet-tts-audio-v1')
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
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

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});

self.addEventListener('message', (event) => {
  const data = event && event.data;
  if (!data || !data.type) return;
  if (data.type === 'WARM_CACHE') {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).catch(() => {})
    );
  } else if (data.type === 'PRUNE_OLD_CACHES') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('nep-viet-') && k !== CACHE_NAME).map((k) => caches.delete(k))
      )).catch(() => {})
    );
  }
});
