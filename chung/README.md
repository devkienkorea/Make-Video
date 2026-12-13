# chung/ — tư liệu dùng chung cho mọi project

Mỗi thư mục có `NGUON.md` (nguồn, giấy phép) và/hoặc `danh-muc.csv` (tìm nhanh). File nặng không commit
(xem `.gitignore`); chỉ file mô tả nằm trong git. Máy khác cần tải lại theo `NGUON.md`.

| Thư mục | Có gì | Tìm thế nào |
|---|---|---|
| `bron/vikof-mobile/` | logo VIKOF, `mau.json`, `brand.md` | đọc `brand.md` |
| `bron/tai-chinh-hq/` | `mau.json`, `brand.md` phong cách bản tin | đọc `brand.md` |
| `bron/fonts/` | 14 font OFL có tiếng Việt + Noto Sans KR | `bron/fonts/README.md` |
| `icon/` | Lucide, Tabler (SVG), flag-icons (cờ) | `icon/README.md` |
| `sfx/<loai>/` | WAV 48 kHz: whoosh, pop, click, ding, tiền, riser, impact, cười, cảnh sát… | `sfx/danh-muc.csv` |
| `nhac_nen/ace-step/<mood>/` | nhạc tự sinh ACE-Step (không lo bản quyền) | `nhac_nen/ace-step/danh-muc.csv` |
| `nhac_nen/tai-ve/<mood>/` | nhạc Mixkit + CC0 | `nhac_nen/tai-ve/danh-muc.csv` |
| `animation/lottie/` | Noto Animated Emoji, Lottie hiệu ứng (check, confetti, mũi tên…) | `animation/README.md` |
| `animation/overlay/` | film grain, light leak, giấy nền 1080×1920 (tự tạo) | `animation/README.md` |
| `footage/<chu-de>/` | 57 clip nền Pixabay, 12 chủ đề (Seoul, metro, phòng trọ, cà phê, tiền, điện thoại, sân bay, cảnh sát, tuyết…) | `footage/danh-muc.csv` |
| `templates/plan.md` | mẫu plan gốc (mỗi project có mẫu riêng) | — |
| `research/` | ý tưởng, tin hot đã tìm | — |
| `cong-cu/` | `sinh_nhac_lo.py`: sinh thêm nhạc ACE-Step theo lô | docstring trong file |
| `source/`, `video_mau/`, `thu-giong/` | footage/ảnh dùng lại, video mẫu, thử giọng | — |

## Giấy phép cần nhớ khi dùng
- **Mixkit (nhạc)**: được dùng trong video mạng xã hội, quảng cáo online. Không remix thành bản nhạc riêng, không
  đăng ký Content ID, không dùng cho TV/radio.
- **Noto Animated Emoji**: CC BY 4.0, ghi "Noto Animated Emoji by Google, CC BY 4.0" trong caption khi dùng.
- **Pixabay (footage)**: Pixabay Content License, dùng thương mại không cần ghi công; không dùng cảnh có người/thương hiệu theo kiểu họ đứng ra quảng cáo. 12 clip là AI tạo (đánh dấu trong `footage/NGUON.md`).
  Khoá API ở `.env` (`PIXABAY_API_KEY`, không commit); API yêu cầu cache 24 giờ, không tải hàng loạt.
- **CC0, OFL, MIT, ISC**: dùng tự do; giữ file giấy phép đi kèm.
- Thứ cần ghi công: cột `can_ghi_cong` trong `danh-muc.csv` / `NGUON.md`. Ghi nguồn đã dùng vào `plan.md` của video.

## Dùng trong Remotion
Chép file cần dùng vào `remotion/public/<slug>/` rồi gọi `staticFile("<slug>/...")`. Thành phần dựng sẵn
(phụ đề, logo góc, thẻ số, cột so sánh, timeline, CTA, nhạc nền tự giảm khi có lời) ở `remotion/src/chung/`,
xem composition demo `ThuVienChung`.
