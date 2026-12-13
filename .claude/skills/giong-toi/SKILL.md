---
name: giong-toi
description: Dùng khi cần lời đọc bằng giọng clone của người dùng cho video TikTok, ví dụ "dùng giọng của tôi", "giọng clone", "lồng tiếng", hoặc khi dựng video Remotion/HyperFrames có lời đọc. Mặc định mọi video trong repo này đều đọc bằng giọng clone.
---

# Lồng tiếng bằng giọng clone của người dùng

Công cụ, model và giọng mẫu nằm ở repo cũ `/Users/hbm/Claude/Projects/whiteboard-video` (gọi tắt `WV`). Repo này **không chép model**, chỉ gọi sang.

- Engine: OmniVoice (người dùng chọn ngày 09/12/2026 vì giống giọng thật hơn VieNeu).
- Giọng mẫu: `WV/assets/voices/giong-toi.wav` + `giong-toi.txt` (7,5 giây). Bản thu gốc: `WV/assets/voices/goc/`.
- Không commit, upload hay gửi giọng mẫu, `voice.wav` ra dịch vụ ngoài (kể cả TTS/transcribe đám mây của skill `media-use`).

## 1. Chốt lời đọc
- Lời đọc lấy từ `plan.md` đã được người dùng duyệt. Lưu thành `jobs/<slug>/kich-ban.txt`.
- Mỗi câu kết thúc bằng `.`, `!` hoặc `?` vì OmniVoice đọc theo từng câu.
- Giữ số và ký hiệu như `15/12`, `2%`, `quý 1 năm 2027`: bộ chuẩn hoá đọc đúng, phụ đề vẫn hiện chữ gốc.
- Số tiền, đơn vị (GB, Mbps), viết tắt, tiếng cười, đuôi câu kéo dài: theo skill `doc-tu-dac-biet` (quy tắc người dùng đã chốt + script đổi phụ đề về chữ số).
- Viết tắt, tên nước ngoài đọc sai thì viết theo cách đọc (`GME` → `Gờ Mờ E`). Cách đọc này hiện luôn trên phụ đề; muốn hiện chữ gốc thì sửa `captions.json` sau bước 2.

## 2. Đọc
Chạy nền (Bash `run_in_background`), từ thư mục gốc repo Make Video:
```bash
HF_HUB_OFFLINE=1 /Users/hbm/Claude/Projects/whiteboard-video/.venv/bin/python \
  /Users/hbm/Claude/Projects/whiteboard-video/tools/giong_toi.py \
  "$PWD/jobs/<slug>/kich-ban.txt" --out "$PWD/jobs/<slug>/giong" \
  --voice /Users/hbm/Claude/Projects/whiteboard-video/assets/voices/giong-toi.wav
```
- Luôn dùng đường dẫn tuyệt đối cho cả 3 tham số.
- Tốc độ: ~2,3 giây chạy cho 1 giây audio + ~20 giây nạp model. Video 60 giây ≈ 2,5 phút.
- Đầu ra: `voice.wav` (48 kHz, -16 LUFS), `words.json` (mốc từng từ, giây), `subs.srt`, `captions.json` (Caption của `@remotion/captions`).
- Khớp dưới 90% → nghe lại `voice.wav`, tìm câu đọc sai/bỏ chữ, sửa lời rồi chạy lại.
- `--speed 1.1` cho giọng nhanh hơn (TikTok thường hợp 1.05–1.15).
- Gửi `voice.wav` cho người dùng nghe (SendUserFile) trước khi dựng, **luôn gửi kèm** `loi-theo-giay.txt`
  (lời từng câu đánh số + mốc giây, để người dùng dò lỗi và báo theo số câu; người dùng yêu cầu 2026-12-13):
  ```bash
  python3 .claude/skills/giong-toi/scripts/loi_theo_giay.py <job>/giong --captions <job>/giong/captions_hien.json
  ```
  Bỏ `--captions` nếu chưa đổi phụ đề. Dán luôn nội dung file vào câu trả lời.
- Người dùng muốn "nghỉ một chút" sau câu nào: không đọc lại, chèn khoảng lặng rồi chạy lại `loi_theo_giay.py`:
  `python3 .claude/skills/giong-toi/scripts/chen_lang.py <job>/giong --sau-cau 7 --giay 0.6`
  (giữ bản gốc `voice-goc.wav`, dời mốc `words.json` và mọi `captions*.json`; `subs.srt` không dời).
- **Luôn chạy sau mỗi lần đọc** (sau `chen_lang.py` nếu có): OmniVoice đọc từng câu rồi ghép, mỗi câu bị cắt cụt
  xuống im lặng số → tiếng "bíp/tách" nhẹ và câu rời rạc (người dùng báo 2026-12-13). Script vuốt mép + rút khoảng nối
  còn 0,2 s (giữ khoảng nghỉ ≥ 0,6 s), dời mốc theo:
  `/Users/hbm/Claude/Projects/whiteboard-video/.venv/bin/python .claude/skills/giong-toi/scripts/noi_cau.py <job>/giong`

## 3. Dựng
- **Remotion:** chép `voice.wav`, `captions.json` vào `public/`. Đọc skill `remotion:remotion-captions` trước khi làm phụ đề. `<Audio src={staticFile("voice.wav")} />`, gom từ bằng `createTikTokStyleCaptions`. `durationInFrames` theo độ dài `voice.wav`.
- **HyperFrames:** dùng skill `hyperframes` local, không dùng MCP `compose`. `voice.wav` làm track audio, mốc từ lấy từ `words.json`.
- Có footage người dùng nói trước camera: giữ tiếng thật ở đoạn lộ mặt (giọng clone không khớp khẩu hình); giọng clone dùng cho B-roll, đồ họa, câu bổ sung.
- Bản cuối chuẩn -14 LUFS. Có nhạc nền thì giảm nhạc khi có lời bằng `sidechaincompress` (mẫu: `WV/jobs/tin-chuyen-tien-2026-11/dung/dung.py`).

## Đổi giọng mẫu
Đặt `WV/assets/voices/<ten>.wav` (≤10 giây, sạch, một người nói) kèm `<ten>.txt` ghi đúng lời, rồi truyền `--voice` tới file đó.
