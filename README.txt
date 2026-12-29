<<<<<<< HEAD
NẾP VIỆT — GÓI TRIỂN KHAI PWA (v7.3.1)
======================================

Cấu trúc thư mục:
- index.html                      : Ứng dụng Nếp Việt hoàn chỉnh (72 phong tục, 7 danh mục & nhãn đa chiều, 48 nguồn học thuật & UNESCO, 144 câu ca dao – tục ngữ, 19 bài văn khấn cổ truyền, 100 thuật ngữ, 64 câu trắc nghiệm, 5 mâm cỗ 3 miền, Lịch Âm–Dương 2 chiều, Tìm nhanh Ctrl+K, Bản đồ di sản 34 địa danh hỗ trợ phóng to/thu nhỏ).
- data/nepviet-data.js            : Dữ liệu JSON chuyên khảo, 72 ảnh WebP, 34 điểm bản đồ di sản và 144 câu ca dao – tục ngữ.
- photos/                         : 72 ảnh tư liệu WebP độ phân giải cao (960x640) được lưu đệm ngoại tuyến hoàn toàn.
- fonts/                          : 22 tệp phông chữ nội bộ (Newsreader & Be Vietnam Pro) chạy 100% không cần mạng.
- styles.min.css                  : CSS tối ưu tải tức thì.
- lucide-lite.js, vn-map.js       : Bộ biểu tượng nội bộ và bản đồ địa lý Việt Nam (WGS84, Hoàng Sa – Trường Sa).
- sw.js, manifest.webmanifest     : Service Worker (nep-viet-v7.3.1) lưu đệm 105 tài nguyên hoạt động 100% ngoại tuyến trên iOS Safari PWA & máy tính.

Hướng dẫn triển khai:
1. Giải nén toàn bộ thư mục này lên bất kỳ máy chủ tĩnh nào (Cloudflare Pages, GitHub Pages, Netlify, Vercel, Nginx).
2. Trên iPhone/iPad (Safari): mở đường dẫn -> chạm nút Chia sẻ -> "Thêm vào Màn hình chính" (Add to Home Screen).
=======
NẾP VIỆT — GÓI TRIỂN KHAI PWA (v6.8.0)
======================================

Cấu trúc thư mục:
- index.html                      : Ứng dụng Nếp Việt hoàn chỉnh (60 phong tục, 7 danh mục & nhãn đa chiều, 42 nguồn học thuật & UNESCO, Lịch Âm tháng + dải lễ sắp tới + đổi ngày 2 chiều, Tìm nhanh Ctrl+K, Bản đồ tách nhãn leader-line, Thẻ trích dẫn PNG 4 mẫu, xem trước trích dẫn tại chỗ, chế độ đọc văn khấn khi hành lễ, Ôn tập hỗ trợ vuốt/phím tắt, Sao lưu JSON, TTS đa tầng).
- data/nepviet-data.js            : Dữ liệu 60 phong tục (đã dọn trường image thừa, bổ sung tags đa chiều), 42 nguồn tham khảo, 92 thuật ngữ, 56 câu trắc nghiệm (gắn liên kết bài), 16 bài văn khấn và 23 điểm bản đồ văn hóa (60/60 phong tục).
- vn-map.js                       : Dữ liệu bản đồ vector Việt Nam (đầy đủ quần đảo Hoàng Sa & Trường Sa).
- photos/                         : 60 ảnh minh họa WebP (cache lười theo nhu cầu trong kho bền vững).
- fonts/                          : Bộ phông chữ Be Vietnam Pro (400–700 + italic) & Newsreader (400–700 + italic) tự lưu trữ ngoại tuyến.
- icons/                          : Bộ biểu tượng Nếp Việt chuẩn 512px, 192px, 180px (Apple Touch) và 32px (Favicon).
- styles.min.css, lucide-lite.js  : CSS nền & bộ biểu tượng tối giản đóng gói sẵn (90 icon, ~20 KB).
- sw.js                           : Service Worker lưu cache ngoại tuyến (tách kho ảnh & âm thanh TTS bền vững), tự động kiểm tra bản mới.
- manifest.webmanifest            : Cấu hình cài đặt ứng dụng PWA lên Màn hình chính (iOS / Android / Desktop).
- server/cloudflare-tts-worker.js : Cloudflare Worker TTS đa tầng (Chirp 3 HD → Neural2 → WaveNet → VieNeu) kèm CORS allowlist & rate limit.
- server/DEPLOY_TTS_WORKER.md     : Hướng dẫn triển khai & cấu hình bảo mật Worker TTS.

Cách triển khai miễn phí trong 1 phút:
1. Đưa toàn bộ thư mục dự án lên Cloudflare Pages (Workers & Pages -> Create -> Pages),
   hoặc Netlify / GitHub Pages (bắt buộc chạy qua HTTPS để Service Worker hoạt động).
2. Trên iPhone Safari: mở đường dẫn vừa xuất bản -> bấm nút Chia sẻ -> "Thêm vào Màn hình chính" (Add to Home Screen).

Cách đẩy bản cập nhật tự động sau này:
- Sau khi sửa index.html hoặc dữ liệu, mở file sw.js và tăng số phiên bản ở dòng:
    const CACHE_VERSION = 'nep-viet-v6.6.1';  -->  'nep-viet-v6.6.2'
- Khi người dùng mở lại ứng dụng, Nếp Việt sẽ tự tải bản mới ngầm, hiển thị thanh thông báo
  "Đã có phiên bản mới của Nếp Việt" kèm nút "Cập nhật" để tải lại và tự xóa cache cũ
  (vẫn giữ nguyên cache ảnh và âm thanh TTS ngoại tuyến).
>>>>>>> main
