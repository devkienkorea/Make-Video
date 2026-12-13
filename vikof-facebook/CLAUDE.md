# vikof-facebook — video VIKOF Mobile

Đọc kèm `../CLAUDE.md` (quy trình, chuẩn video, kiểm tra chung). File này chỉ ghi phần riêng.

Video cho thương hiệu VIKOF Mobile: mẹo dùng mạng, sim, chi tiêu cho du học sinh và người Việt mới sang Hàn.
Đã làm: `2026-12-10-goi-mang-han-quoc`.

## Spec
- **Logo**: VIKOF Mobile góc trên trái suốt video, nằm trong vùng an toàn. File: `../chung/bron/vikof-mobile-logo.png`.
  2 giây đầu vẫn mở bằng hook, logo chỉ là lớp góc, không chiếm màn hình.
- **Giọng**: giọng clone của người dùng, skill `giong-toi`. Số tiền, GB, Mbps, viết tắt viết lời đọc theo
  `doc-tu-dac-biet`.
- **Độ dài**: 30–45 giây. Tông nói chuyện, nhanh, hơi trêu.
- **CTA**: mời comment (vd "Bạn đang dùng gói bao nhiêu? Comment cho mình biết nhé.").
- **Không làm**: không logo nhà mạng hay app khác (TikTok, Netflix…); mock UI dùng giao diện chung.

## Mẫu
- Plan: `templates/plan.md`.
- Composition Remotion: `../remotion/src/vikof-facebook/<ten>/`.
