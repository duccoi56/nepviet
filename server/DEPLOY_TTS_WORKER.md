# Hướng dẫn nâng cấp Cloudflare Worker TTS đa tầng cho Nếp Việt (v6.4.2)

Tệp `cloudflare-tts-worker.js` chạy trọn bộ **3 tầng giọng AI Google Cloud** trên duy nhất 1 khóa `GOOGLE_TTS_API_KEY` (tổng **6.000.000 ký tự miễn phí/tháng**), kèm dự phòng VieNeu:

1. **Google Cloud Chirp 3: HD** (`vi-VN-Chirp3-HD-Achernar` nữ / `vi-VN-Chirp3-HD-Achird` nam — miễn phí **1.000.000 ký tự/tháng**)
2. **Google Cloud Neural2** (`vi-VN-Neural2-A` nữ / `vi-VN-Neural2-D` nam — miễn phí **1.000.000 ký tự/tháng**)
3. **Google Cloud WaveNet** (`vi-VN-Wavenet-A` nữ / `vi-VN-Wavenet-B` nam — miễn phí **4.000.000 ký tự/tháng**)
4. **VieNeu-TTS** (3 miền Bắc – Trung – Nam dự phòng)

## Bảo mật, giới hạn tần suất & lưu trữ cache (mới ở v6.4.2)

- **CORS Allowlist (bỏ `*`)**: Mặc định chỉ cho phép `https://duccoi56.github.io`, `https://nepviet.pages.dev`, `https://*.nepviet.pages.dev`, `http://localhost` và `http://127.0.0.1`. Có thể ghi đè bằng biến môi trường `ALLOWED_ORIGINS` (danh sách domain phân tách bởi dấu phẩy).
- **Chặn request không có `Origin`**: Để ngăn script quét spam làm cạn quota miễn phí, các request thiếu header `Origin` sẽ bị trả `403` (trừ khi gửi kèm `Authorization: Bearer <TTS_CLIENT_SECRET>` hoặc chủ động đặt `ALLOW_NO_ORIGIN=true`).
- **Rate limit theo IP (trong isolate)**: Tối đa `90` request/phút và `30` lượt sinh giọng mới (`MISS`)/phút trên mỗi IP (`429` kèm `Retry-After`).
- **Lưu ý quan trọng về `caches.default` trên `*.workers.dev`**: Cache API của Cloudflare **không lưu bền vững** trên subdomain mặc định `*.workers.dev`. Khi chưa gắn **Custom Domain** thuộc Cloudflare Zone hoặc **R2 Bucket (`TTS_BUCKET`)**, Worker sẽ trả thêm header `X-TTS-Cache-Note: edge-cache-requires-custom-domain-or-r2`. Khuyến nghị gắn **R2 Bucket (`TTS_BUCKET`)** hoặc **Custom Domain** để mỗi đoạn văn bản chỉ tốn đúng 1 lần gọi Google TTS.

## Biến môi trường & Secrets (Settings → Variables and Secrets)

| Biến / Binding | Bắt buộc | Mô tả |
|---|---|---|
| `GOOGLE_TTS_API_KEY` | Có | Khóa API Google Cloud Text-to-Speech (tổng 6M ký tự/tháng) |
| `ALLOWED_ORIGINS` | Khuyến nghị | Danh sách Origin được phép (VD: `https://duccoi56.github.io,https://nepviet.pages.dev`) |
| `TTS_BUCKET` (R2 Binding) | Rất khuyến nghị | R2 Bucket lưu vĩnh viễn file MP3 theo mã băm `SHA-256` |
| `TTS_CLIENT_SECRET` | Tùy chọn | Token Bearer cho phép gọi CLI/kiểm thử không có header `Origin` |
| `VIENEU_API_KEY` | Tùy chọn | Nếu dùng VieNeu Cloud trả phí |

## 2 bước cập nhật nhanh

1. Mở **Cloudflare Dashboard → Workers & Pages** → chọn Worker hiện có (`vieneu-proxy`) → bấm **Edit code**, dán toàn bộ nội dung tệp `cloudflare-tts-worker.js` và bấm **Deploy**.
2. Kiểm tra lại **Settings → Variables and Secrets** (`GOOGLE_TTS_API_KEY`, `ALLOWED_ORIGINS`), và gắn thêm **R2 Bucket** tên `TTS_BUCKET` (hoặc Custom Domain) để cache âm thanh hoạt động bền vững.

## Lệnh kiểm tra nhanh Chirp 3: HD

```bash
curl -i -X POST "https://vieneu-proxy.lolwildriftthail.workers.dev" \
  -H "Origin: https://duccoi56.github.io" \
  -H "Content-Type: application/json" \
  -d '{"input":"Nếp Việt xin kính chào quý độc giả.","voice":"vi-VN-Chirp3-HD-Achernar","provider":"google-chirp3"}' \
  --output test_chirp3.mp3
```

Header trả về `X-TTS-Provider: google-chirp3` và `Access-Control-Allow-Origin: https://duccoi56.github.io` là đã kích hoạt thành công.

## Chạy unit test cục bộ (Node 20+)

```bash
node --test server/cloudflare-tts-worker.test.mjs
```
