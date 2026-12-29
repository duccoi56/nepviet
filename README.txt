NẾP VIỆT — GÓI TRIỂN KHAI PWA (v7.4.0)
======================================

Cấu trúc thư mục:
- index.html                      : Ứng dụng Nếp Việt hoàn chỉnh (72 phong tục, 7 danh mục & nhãn đa chiều, 48 nguồn học thuật & UNESCO, 144 câu ca dao – tục ngữ, 19 bài văn khấn cổ truyền, 100 thuật ngữ, 64 câu trắc nghiệm, 5 mâm cỗ 3 miền, Lịch Âm–Dương 2 chiều, Tìm nhanh Ctrl+K, Bản đồ hành chính – di sản 34 tỉnh mới (sau sáp nhập 2025) & 63 tỉnh cũ kèm 34 địa danh văn hóa).
- data/nepviet-data.js            : Dữ liệu JSON chuyên khảo, 72 ảnh WebP, 34 điểm bản đồ di sản và 144 câu ca dao – tục ngữ.
- photos/                         : 72 ảnh tư liệu WebP độ phân giải cao (960x640) được lưu đệm ngoại tuyến hoàn toàn.
- fonts/                          : 22 tệp phông chữ nội bộ (Newsreader & Be Vietnam Pro) chạy 100% không cần mạng.
- styles.min.css                  : CSS tối ưu tải tức thì.
- lucide-lite.js, vn-map.js       : Bộ biểu tượng nội bộ và bản đồ địa lý Việt Nam (WGS84, Hoàng Sa – Trường Sa).
- sw.js, manifest.webmanifest     : Service Worker (nep-viet-v7.4.0) lưu đệm 105 tài nguyên hoạt động 100% ngoại tuyến trên iOS Safari PWA & máy tính.

Hướng dẫn triển khai:
1. Giải nén toàn bộ thư mục này lên bất kỳ máy chủ tĩnh nào (Cloudflare Pages, GitHub Pages, Netlify, Vercel, Nginx).
2. Trên iPhone/iPad (Safari): mở đường dẫn -> chạm nút Chia sẻ -> "Thêm vào Màn hình chính" (Add to Home Screen).
