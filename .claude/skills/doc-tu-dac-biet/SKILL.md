---
name: doc-tu-dac-biet
description: Quy tắc viết lời đọc cho giọng clone khi kịch bản có số tiền, số đếm, đơn vị (GB, Mbps), viết tắt, từ lóng du học sinh ("cá" = nghìn won), tiếng cười hay câu dễ bị TTS kéo dài đuôi. Dùng trước khi tạo kich-ban.txt cho skill giong-toi, khi người dùng báo "đọc sai số", "đọc sai chữ", "kéo dài đuôi", hoặc khi cần phụ đề hiện chữ số thay cho cách đọc.
---

# Đọc số và từ đặc biệt cho giọng clone

Hai lớp chữ, luôn tách rõ:
- **Lời đọc** (`kich-ban.txt`): viết đúng như người dùng muốn nghe. OmniVoice đọc đúng từng chữ.
- **Chữ hiện** (phụ đề, chữ trên màn hình): viết bằng chữ số, ký hiệu. Đổi bằng `scripts/phu_de_hien_so.py` sau bước giọng.

Quy tắc dưới là người dùng đã chốt (video `2026-12-10-goi-mang-han-quoc`). Gặp case mới thì hỏi người dùng, rồi ghi thêm vào bảng và `tu-dien.json`.

## 1. Tiền won: "nghìn won" đọc là "cá"

Du học sinh gọi 1.000₩ là "1 cá". Không đọc "nghìn won".

| Số (nghìn won) | Đọc | Quy tắc |
|---|---|---|
| 18, 19 (10–19) | mười tám cá, mười chín cá | Số 1x đọc "mười …" bình thường |
| 22, 23 (21–99, không tròn) | hai hai cá, hai ba cá | Đọc **từng chữ số**, không đọc "hai mươi ba" |
| 20, 40 (số tròn chục) | hai mươi cá, bốn mươi cá | Số tròn đọc "… mươi", không đọc "hai không" |
| Khoảng 19–20 | mười chín, hai mươi cá | Chỉ đặt "cá" ở số sau |
| Khoảng 22–23 | hai hai, hai ba cá | Như trên |

Chưa chốt (hỏi người dùng khi gặp): số ≥ 100 (vd 150 cá), số lẻ có trăm won (vd 22.500₩), số 21/31 ("hai mốt"?), số 25 ("hai lăm"?).

Chữ hiện: phụ đề "18 cá", "22, 23 cá:"; chữ trên màn hình ghi đủ "18.000₩", "22–23.000₩".

## 2. Đơn vị và viết tắt

| Chữ gốc | Đọc | Chữ hiện |
|---|---|---|
| 7GB | Bảy Gờ Bê | 7GB |
| 3Mbps | Ba Mờ Bê | 3Mbps |
| GB (chung) | Gờ Bê | GB |
| Mbps (chung) | Mờ Bê | Mbps |
| GME (ví dụ cũ của giong-toi) | Gờ Mờ E | GME |
| 인천 / Incheon | In chơn | Incheon |
| 찜질방 / jjimjilbang | chim chi bang | jjimjilbang (chữ trên màn hình: 찜질방) |
| Uzbekistan | U zơ bê | Uzbekistan |
| Tag (bạn bè) | Tác | Tag |

Tên riêng Hàn và từ tiếng Anh: viết theo âm Việt như bảng trên (người dùng chốt ở video `2026-12-11-can-sa-jjimjilbang`).

Viết hoa chữ đầu mỗi âm ("Bảy Gờ Bê") để dễ đọc lại và để script tìm ra.

## 3. Tiếng cười, cảm thán

- **Không** để giọng clone đọc "Ha ha ha": nghe giả. Bỏ khỏi lời đọc.
- Thay bằng: chữ "HAHAHA" nảy trên màn hình + tiếng cười SFX (vd "Laughter" của schots, CC0, freesound 452749).
- Chèn khoảng lặng ~1,3 s vào giọng ngay sau câu trước đó, dời phụ đề theo (mẫu: `jobs/2026-12-10-goi-mang-han-quoc/dung/chuan_bi.py`).
- Tiếng cười tải ngoài phải là CC0/CC BY, ghi nguồn vào `plan.md`.

## 4. Đuôi câu bị kéo dài, tiếng vọng

OmniVoice hay kéo dài chữ cuối câu cuối ("nhé é é") hoặc vọng âm sau từ mũi ("dùng ùng ùng").
- Người dùng muốn câu kết **dứt khoát**. Sau bước giọng: cắt voice ở `endMs` của chữ cuối + 0,04 s, `afade` ra 80 ms.
- Từ bị vọng: đọc lại cả kịch bản (mỗi lần sinh khác nhau), so độ dài từ trong `words.json` với lần trước; từ dài bất thường (> 0,3 s với từ một âm tiết) là dấu hiệu lỗi.
- Không tự nghe được: luôn báo người dùng nghe lại đoạn đó, không khẳng định đã hết lỗi.

## 5. Quy trình

1. Viết lời đọc từ plan, áp bảng ở mục 1–3. Liệt kê cho người dùng các chữ đã đổi cách đọc.
2. Chạy skill `giong-toi`.
3. Đổi phụ đề về chữ số:
   ```bash
   python3 .claude/skills/doc-tu-dac-biet/scripts/phu_de_hien_so.py \
     jobs/<slug>/giong/captions.json --out <đường dẫn captions đã đổi>
   ```
   Thêm `--tu-dien <file>` nếu video có từ riêng (cùng định dạng `tu-dien.json`). Script in câu sau khi đổi để kiểm.
4. Áp mục 4 nếu câu cuối kéo đuôi.
5. Người dùng báo cách đọc mới: sửa bảng ở đây + `tu-dien.json` ngay, để lần sau dùng lại.
