NẾP VIỆT — GÓI TRIỂN KHAI PWA (v9.3.0)
======================================

Cấu trúc thư mục:
- index.html                      : Ứng dụng Nếp Việt hoàn chỉnh (104 phong tục, 7 danh mục & nhãn đa chiều, 62 nguồn học thuật & UNESCO, 144 câu ca dao – tục ngữ, 30 bài văn khấn cổ truyền, 100 thuật ngữ, 64 câu trắc nghiệm, 10 mâm cỗ 3 miền, Sổ tay Ngày Giỗ Âm lịch xuất .ics, Lịch Âm–Dương 2 chiều, Tìm nhanh Ctrl+K, Bản đồ hành chính – di sản 34 tỉnh mới (sau sáp nhập 2025) & 63 tỉnh cũ kèm 34 địa danh văn hóa).
- data/nepviet-data.js            : Dữ liệu JSON chuyên khảo, 72 ảnh WebP, 34 điểm bản đồ di sản và 144 câu ca dao – tục ngữ.
- photos/                         : 72 ảnh tư liệu WebP độ phân giải cao (960x640) được lưu đệm ngoại tuyến hoàn toàn.
- fonts/                          : 22 tệp phông chữ nội bộ (Newsreader & Be Vietnam Pro) chạy 100% không cần mạng.
- styles.min.css                  : CSS tối ưu tải tức thì.
- lucide-lite.js, vn-map.js       : Bộ biểu tượng nội bộ và bản đồ địa lý Việt Nam (WGS84, Hoàng Sa – Trường Sa).
- sw.js, manifest.webmanifest     : Service Worker (nep-viet-v9.3.0) lưu đệm 105 tài nguyên hoạt động 100% ngoại tuyến trên iOS Safari PWA & máy tính.

Hướng dẫn triển khai:
1. Giải nén toàn bộ thư mục này lên bất kỳ máy chủ tĩnh nào (Cloudflare Pages, GitHub Pages, Netlify, Vercel, Nginx).
2. Trên iPhone/iPad (Safari): mở đường dẫn -> chạm nút Chia sẻ -> "Thêm vào Màn hình chính" (Add to Home Screen).

- Đợt F (v9.3.0): Chạm 34/63 tỉnh trên Bản đồ lọc & mở phong tục địa phương (kèm ca dao vùng miền), 6 Hành trình Di sản dẫn đọc theo chủ đề đồng bộ tiến độ đọc.
- Đợt G (v9.3.0): Bảng Đối chiếu Nếp sống 3 Miền Bắc – Trung – Nam (8 chủ đề cốt lõi), Xưởng Thẻ Ảnh Ca dao – Tục ngữ PNG 1080×1350 tạo ngoại tuyến (3 tông giấy cổ điển), và hoàn thiện hiển thị ca dao trên thẻ tỉnh Bản đồ.
- Đợt H (v9.3.0): Sơ đồ Xưng hô Họ hàng 3 Miền (24 quan hệ nội – ngoại), chế độ Đọc Văn khấn Tự cuộn rảnh tay (3 tốc độ + giữ sáng màn hình), và Ghi chú riêng từng bài đồng bộ sao lưu JSON.
- Đợt I (v9.3.0): Ô Tìm nhanh 34/63 tỉnh (cũ & mới) tự động phóng tới trên Bản đồ, tinh gọn đầu tab Khám phá thành lưới 2×2 và Thẻ Nhắc chuẩn bị Lễ tiết & Ngày Giỗ Âm lịch sắp tới.
- Đợt J (v9.3.0): Đại nâng cấp nội dung 72 → 104 phong tục (Kiến trúc nhà gỗ – nhà rường, Cổ phục 3 miền, Đàn bầu, Trống đồng Đông Sơn, Múa Lân – Sư – Rồng, Rượu cần Tây Nguyên, Kéo co UNESCO, Đấu vật, Đánh đu, Ô ăn quan, Chợ nổi Cái Răng, Bánh chưng – Bánh giầy) kèm 12 ảnh WebP mới, 168 ca dao, 62 nguồn học thuật, 90 câu trắc nghiệm và 7 Hành trình Di sản.
- Đợt K (v9.3.0): Làm đẹp mục Lịch theo thẩm mỹ Lịch Bloc Việt Nam (chuyển ngày Hôm qua / Hôm nay / Ngày mai, hiển thị Can Chi ngày–tháng–năm, 24 Tiết khí kèm tục ngữ mùa vụ, lưới lịch chú giải chấm màu và Xuất Tờ Lịch PNG 1080×1350 ngoại tuyến).
- Đợt L (v9.3.0): Ra mắt Thư viện Ảnh Di sản 90 ảnh WebP (bổ sung 6 ảnh cận cảnh chất lượng cao cho các phong tục trụ cột), bộ lọc vùng miền – tìm kiếm tức thì và Lightbox nâng cấp (chuyển Trước/Sau, đếm ảnh, nhảy thẳng vào bài đọc).
- Đợt M (v9.3.0): Nâng cấp Hộ chiếu Di sản với 6 Huy hiệu Di sản tự mở khóa và Tiến độ đọc theo 5 nhóm vùng miền; thêm Checklist Mâm cỗ Tùy biến (tự thêm/xóa món đi chợ lưu ngoại tuyến và đồng bộ trong bản sao lưu JSON).
- Đợt N (v9.3.0): Bổ sung Giờ Hoàng Đạo (6 khung giờ theo Ngọc Hạp Thông Thư) và Hướng Xuất Hành (Hỷ Thần – Tài Thần) trên Tờ Lịch Bloc, lưới lịch tháng và ảnh Tờ Lịch PNG; thêm nút xuất tệp lịch .ics 1 chạm (quy đổi tự động 3 năm dương lịch) cho từng ngày giỗ gia đình và tiết lễ lớn.
- Đợt O (v9.3.0): Mở rộng Bách khoa lên 104 phong tục (+12 chủ đề Múa Sạp Tây Bắc, Dân ca Ví Giặm UNESCO, Mây tre Phú Vinh, Làng hương Thủy Xuân, Gốm Chu Đậu, Nghề muối Sa Huỳnh, Cốm Làng Vòng, Văn hóa Phở, Cà phê vợt Sài Gòn, Đóng xuồng Long Hậu, Chèo cổ Bắc Bộ, Dệt thổ cẩm & vẽ sáp ong), nâng kho ảnh lên 102 ảnh WebP, 192 ca dao, 108 câu trắc nghiệm, 62 nguồn và 8 Hành trình Di sản.
- Đợt P (v9.3.0): Bổ sung nút Xuất Thẻ Tóm tắt Phong tục PNG (1080×1350) tích hợp ảnh minh họa, tóm lược & ca dao đại diện và nút In / Lưu PDF bài viết sạch (khổ A4 loại bỏ toàn bộ thanh điều hướng, tôn trọng chế độ ẩn/hiện trích dẫn).
- Đợt Q (v9.3.0): Cột mốc 104 phong tục (+8 chủ đề Hát Tuồng, Hát Xẩm phố cổ, Cải lương Nam Bộ, Đua ghe Ngo Khmer, Lễ hội Đền Trần Khai ấn, Tương Bần Hưng Yên, Bún bò Huế, Lễ hội Chùa Hương), nâng kho ảnh lên 110 ảnh WebP, 208 ca dao, 120 câu trắc nghiệm, 62 nguồn học thuật và nâng cấp Dòng thời gian Văn hóa Timeline 2.0 (5 lớp cắt lịch sử).
- Đợt R (v9.3.0): Nâng cấp Học tập & Đấu trí theo 7 chủ đề (chế độ Đấu trí 10 câu nhanh + lưu kỷ lục), Thẻ nhớ Flashcards 2.0 thêm bộ 104 Phong tục có ảnh minh họa + lọc 7 chủ đề, và xuất Chứng nhận Am hiểu Di sản PNG (1080x1350) 100% ngoại tuyến.
- Đợt S (v9.3.0): Ra mắt Bản đồ Lễ hội 4 Mùa (32 lễ hội tiêu biểu xuyên suốt 12 tháng Âm lịch, lọc theo 4 Mùa & vùng miền, biểu đồ phân bổ 3 miền, lưu lịch .ics 3 năm 1 chạm) và khối Gợi ý "Tháng này có gì?" tự động nhận diện tháng Âm lịch hiện tại ngay dưới Lịch Bloc.
- Đợt T (v9.3.0): Nâng cấp Tìm kiếm Toàn văn 2.0 trong ⌘K (lọc 6 phạm vi: Phong tục, Ca dao, Lễ hội 4 Mùa, Thuật ngữ, Nguồn học thuật & Lối tắt nhanh; trích đoạn khớp từ khóa tô sáng; lưu lịch sử tìm kiếm gần đây & gợi ý khám phá) và tổng kiểm định toàn hệ thống v9.
