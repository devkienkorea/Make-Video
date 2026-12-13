# tai-chinh-hq — tin tức, tài chính, đời sống ở Hàn Quốc

Đọc kèm `../AGENTS.md` (quy trình, chuẩn video, kiểm tra chung). File này chỉ ghi phần riêng.

Video tự dựng về tin có thật: sự cố tài chính, vụ án, quy định mới, chuyện đời sống người Việt ở Hàn.
Đã làm: `2026-12-09-gme-e9pay` (chép từ `WV/jobs/tin-chuyen-tien-2026-11`), `2026-12-11-can-sa-jjimjilbang`,
`2026-12-12-manila-ca-cuoc`.

## Spec
- **Logo**: không. Không logo VIKOF, không logo báo/đài, cảnh sát, nhà mạng.
- **Giọng**: mặc định VieNeu-TTS v3 Turbo, preset Ngọc Huyền, tempo 1,12× (như GME, Manila). Không dùng mẫu thu,
  voice profile hay `giong-toi` trừ khi người dùng chọn giọng clone cho video đó (như cần sa). Ghi giọng đã chọn vào dòng
  `Giọng:` đầu `plan.md`.
- **Độ dài**: bản tin dài 2–4 phút, theo khung 6 phần của video GME (`jobs/2026-12-09-gme-e9pay/kich-ban-quay.md`).
  Tin kể chuyện ngắn 40–60 giây.
- **Nguồn**: mỗi số liệu cần ít nhất 2 nguồn. Plan có mục "0. Kết quả review" (bản nháp → sửa thành → nguồn).
  Quy đổi tiền ghi tỷ giá tham khảo và ngày. Nguồn ghi ở cảnh cuối video.
- **Không làm**: không suy diễn liên hệ giữa các vụ khi chưa có kết luận công khai; không dùng ảnh/footage báo đài khi
  chưa có quyền; không vẽ mặt người thật; không trêu quốc tịch.

## Mẫu
- Plan: `templates/plan.md`.
- Composition Remotion: `../remotion/src/tai-chinh-hq/<ten>/`.
