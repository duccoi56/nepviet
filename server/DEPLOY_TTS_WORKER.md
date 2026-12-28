# Hướng dẫn nâng cấp Cloudflare Worker TTS đa tầng cho Nếp Việt (v6.4.1)

Tệp `cloudflare-tts-worker.js` chạy trọn bộ **3 tầng giọng AI Google Cloud** trên duy nhất 1 khóa `GOOGLE_TTS_API_KEY` (tổng **6.000.000 ký tự miễn phí/tháng**), kèm dự phòng VieNeu:

1. **Google Cloud Chirp 3: HD** (`vi-VN-Chirp3-HD-Achernar` nữ / `vi-VN-Chirp3-HD-Achird` nam — miễn phí **1.000.000 ký tự/tháng**)
2. **Google Cloud Neural2** (`vi-VN-Neural2-A` nữ / `vi-VN-Neural2-D` nam — miễn phí **1.000.000 ký tự/tháng**)
3. **Google Cloud WaveNet** (`vi-VN-Wavenet-A` nữ / `vi-VN-Wavenet-B` nam — miễn phí **4.000.000 ký tự/tháng**)
4. **VieNeu-TTS** (3 miền Bắc – Trung – Nam dự phòng)

Mọi đoạn âm thanh sau khi sinh đều được lưu cache theo mã băm `SHA-256` trên **Cloudflare Edge Cache** (và tùy chọn **Cloudflare R2**), đồng thời ứng dụng PWA cũng lưu bản sao vào `Cache Storage` để nghe ngoại tuyến tức thì (`0 ms`).

## 2 bước cập nhật nhanh (khoảng 1 phút)

1. Mở **Cloudflare Dashboard → Workers & Pages** → chọn Worker hiện có (`vieneu-proxy`) → bấm **Edit code**, dán toàn bộ nội dung tệp `cloudflare-tts-worker.js` này và bấm **Deploy**.
2. Kiểm tra lại mục **Settings → Variables and Secrets** đã có sẵn Secret `GOOGLE_TTS_API_KEY` (không cần thêm khóa Azure). *(Tùy chọn)* Gắn thêm R2 Bucket tên `TTS_BUCKET` để lưu vĩnh viễn kho âm thanh.

## Lệnh kiểm tra nhanh Chirp 3: HD

```bash
curl -i -X POST "https://vieneu-proxy.lolwildriftthail.workers.dev" \
  -H "Content-Type: application/json" \
  -d '{"input":"Nếp Việt xin kính chào quý độc giả.","voice":"vi-VN-Chirp3-HD-Achernar","provider":"google-chirp3"}' \
  --output test_chirp3.mp3
```

Header trả về `X-TTS-Provider: google-chirp3` là đã kích hoạt thành công.
