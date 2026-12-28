NẾP VIỆT — GÓI TRIỂN KHAI PWA (HOÀN CHỈNH)
==========================================

Cấu trúc thư mục:
- index.html               : Ứng dụng Nếp Việt hoàn chỉnh (29 phong tục, 22 nguồn, VieNeu-TTS + Worker).
- sw.js                    : Service Worker lưu cache ngoại tuyến, tự động kiểm tra bản mới và xóa cache cũ.
- manifest.webmanifest     : Cấu hình cài đặt ứng dụng lên Màn hình chính (iOS / Android / Desktop).
- icons/                   : Bộ biểu tượng Nếp Việt chuẩn 512px, 192px, 180px (Apple Touch) và 32px (Favicon).

Cách triển khai miễn phí trong 1 phút:
1. Giải nén file nep_viet_pwa.zip.
2. Kéo thả toàn bộ thư mục nep_viet_pwa lên Cloudflare Pages (Workers & Pages -> Create -> Pages -> Direct Upload),
   hoặc Netlify Drop / GitHub Pages (bắt buộc chạy qua HTTPS để Service Worker hoạt động).
3. Trên iPhone Safari: mở đường dẫn vừa xuất bản -> bấm nút Chia sẻ -> "Thêm vào Màn hình chính" (Add to Home Screen).

Cách đẩy bản cập nhật tự động sau này:
- Sau khi sửa index.html, mở file sw.js và tăng số phiên bản ở dòng:
    const CACHE_VERSION = 'nep-viet-v4.1.0';  -->  'nep-viet-v4.1.1'
- Khi người dùng mở lại ứng dụng, Nếp Việt sẽ tự tải bản mới ngầm, hiển thị thanh thông báo
  "Đã có phiên bản mới của Nếp Việt" kèm nút "Cập nhật" để tải lại và tự xóa cache cũ.
