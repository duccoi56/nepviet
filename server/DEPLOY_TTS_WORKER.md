# Hướng dẫn nâng cấp Cloudflare Worker TTS đa tầng cho Nếp Việt (v6.4.0)

Tệp `cloudflare-tts-worker.js` thay thế tầng dự phòng trình duyệt bằng chuỗi giọng đọc AI tiếng Việt tự nhiên:
1. **VieNeu-TTS** (3 miền Bắc – Trung – Nam)
2. **Azure AI Speech Neural** (`vi-VN-HoaiMyNeural`, `vi-VN-NamMinhNeural` — gói Free F0 miễn phí **500.000 ký tự/tháng**)
3. **Google Cloud TTS Neural2** (`vi-VN-Neural2-A`, `vi-VN-Neural2-D` — miễn phí **1.000.000 ký tự/tháng**)

Mọi đoạn âm thanh sau khi sinh đều được lưu cache theo mã băm `SHA-256` trên **Cloudflare Edge Cache** (và tùy chọn **Cloudflare R2**), đồng thời trình duyệt/PWA cũng tự lưu bản sao vào `Cache Storage` để nghe ngoại tuyến tức thì.

## 3 bước triển khai nhanh (khoảng 3 phút)

1. Mở **Cloudflare Dashboard → Workers & Pages** → chọn Worker hiện có (`vieneu-proxy`) → bấm **Edit code**, dán toàn bộ nội dung tệp `cloudflare-tts-worker.js` và bấm **Deploy**.
2. Vào **Settings → Variables and Secrets** của Worker, thêm ít nhất 1 cặp khóa miễn phí:
   - **Azure Speech (Khuyên dùng)**: thêm Secret `AZURE_SPEECH_KEY` và biến `AZURE_SPEECH_REGION` (ví dụ `southeastasia`).
   - **Google Cloud TTS (Dự phòng)**: thêm Secret `GOOGLE_TTS_API_KEY`.
3. *(Tùy chọn)* Để lưu vĩnh viễn toàn bộ audio của 60 bài không bao giờ phải sinh lại: tạo 1 **R2 Bucket** miễn phí (gói Free 10 GB) và gắn Binding tên `TTS_BUCKET` vào Worker.

Sau khi Deploy, mở **Nếp Việt → Cài đặt → Giọng đọc mẫu**, bạn có thể chọn ngay **Hoài My (Azure Neural)**, **Nam Minh (Azure Neural)**, **Google Neural2** hoặc để chế độ **Tự động đa tầng**.
