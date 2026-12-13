# NN · <Tên việc>

> Quy trình: skill `plan-implement-review`. Nhánh `claude/<tên>` · worktree `../MakeVideo-<tên>`.
> Agent nhận lượt: đọc mục 0 trước, cập nhật mục 0 cuối lượt.
> Giữ nguyên dòng tiêu đề `## 2. Kế hoạch (Codex)` và `## 3. Duyệt plan (user)`: script `so-muc-2.sh` dựa vào chúng.
> File này cho việc code / quy trình. Nội dung và trạng thái video nằm ở `plan.md` của job (chỉ dẫn link, không chép).

## 0. Trạng thái

| Bước hiện tại | Lượt | SHA code / đầu vào đang xét | Người giữ lượt | Việc tiếp theo |
| --- | --- | --- | --- | --- |
| 1 · Mở việc | 0 | — | Codex | Rà yêu cầu |

SHA gốc (`git merge-base main HEAD`): … · SHA plan đã duyệt: … (ghi sau khi user duyệt; chưa thì ghi "chưa")

> Không ghi SHA của commit đang tạo vào file (không thể). SHA bàn giao mỗi lượt chỉ nằm trong khối báo cáo gửi user.

Job liên quan: [`<project>/jobs/<slug>/plan.md`](…) · Đang giữ: … (hoặc "không có job")

Câu hỏi chờ user: (N# trong `docs/QUESTIONS.md`, hoặc "không có")

## 1. Yêu cầu

**Lời gốc user (ngày):**
> …

**Codex rà yêu cầu:**
- Hiểu là: …
- Đã đối chiếu: file / AGENTS.md (gốc + project) / skill / `plan.md` …
- Chỗ mơ hồ / rủi ro: …
- Câu hỏi đã ghi `docs/QUESTIONS.md`: N…

## 2. Kế hoạch (Codex)

**Phạm vi:** …

**Ngoài phạm vi:** …

**Quyết định đã chốt** (kèm lời gốc user hoặc N#): …

**Thay đổi dự kiến**

| Loại | Chi tiết |
| --- | --- |
| File / composition | … (`remotion/src/<project>/<ten>/`, id composition) |
| Thành phần dùng chung | … (`remotion/src/chung/`, ảnh hưởng composition nào khác) |
| Skill / script | … |
| `package.json` / `package-lock.json` | Có / không. Có → worktree dùng `npm ci` riêng |
| Dữ liệu job / bước nặng | Có / không. Job nào, ai giữ, bước nặng nào (giữ khoá `.heavy-lock`) |
| Dịch vụ ngoài | Không (mặc định). Có → lời user đồng ý cho việc này |

**Rủi ro và cách chặn:** …

**Kiểm tra bắt buộc:** (a) `cd remotion && npm run lint` · (b) danh sách still dưới · (c) nếu render: điều 5 trong skill.

**Điều kiện nghiệm thu**

| Mã | Thử gì | Đạt khi |
| --- | --- | --- |
| NT-1 | `npm run lint` | 0 lỗi eslint, 0 lỗi tsc |
| NT-2 | Still: `<composition id>:<frame>`, `<composition id>:<frame>` … | Đúng nội dung, vùng an toàn, dấu tiếng Việt; ảnh Codex khớp ảnh Claude |
| NT-3 | (nếu render) `final.mp4`: ffprobe, ebur128, khung giây `<…>` + mốc phụ đề `<…>` | 1080x1920, H.264 + AAC, fps `<…>`; −14 LUFS ±1; true peak ≤ −1 dBTP; khung đạt vùng an toàn + dấu |
| NT-4 | … | … |

**Điểm dừng** (Claude báo rồi chờ): … (vd: gửi still cho user xem trước khi render cả video)

## 3. Duyệt plan (user)

- Ngày: … · **SHA plan được duyệt** (lấy từ khối báo cáo plan, ghi sau khi user duyệt): … · Lời gốc: > …
- Điều chỉnh khi duyệt: …
- Plan đổi sau khi duyệt → thêm dòng duyệt lại với SHA mới (không sửa dòng cũ).

## 4. Các lượt

### Lượt 1 · Claude bàn giao · SHA code đã kiểm @<sha>
- Đã làm: …
- Kiểm tra: (a) lệnh → đạt / bỏ qua — lý do / hỏng · (b) still `<id>:<frame>` … → ảnh `out/NN/claude/` · (c) …
- Bước nặng / khoá: …
- README trạng thái: đã cập nhật (commit) / lý do chưa
- Đề nghị đổi plan (nếu có): …
- Còn dở: …

### Lượt 1 · Codex review · SHA đầu vào đã review @<sha> · chạy kiểm @<sha>
- Diff đã xem: `<từ>..<đến>`
- Kiểm tra Codex chạy lại: (a) lệnh, kết quả · (b) still xuất lại `out/NN/codex/`, so với ảnh Claude (xem / SSIM)
- Lỗi mới / cập nhật: R1, R2 … (chi tiết ở mục 5)
- Đã xử lý ĐÃ SỬA / KHÔNG SỬA: R… ĐÓNG, R… mở lại
- Kết luận lượt (bảng "Chuyển bước sau review" trong skill): CẦN USER → phần phụ thuộc chờ user / còn CHẶN, NÊN SỬA MỞ → Claude sửa / còn lại → nghiệm thu
- Việc cần Claude làm: R… (ghi từng mã; khi có CẦN USER chỉ ghi R# độc lập)

## 5. Bảng lỗi review

| Mã | Mức | File:dòng | Mô tả + cách tái hiện | Trạng thái | Ghi chú lượt |
| --- | --- | --- | --- | --- | --- |
| R1 | CHẶN / NÊN SỬA / GÓP Ý | … | … | MỞ | … |

Trạng thái: MỞ · ĐÃ SỬA (commit, kiểm) · KHÔNG SỬA (lý do) · ĐÓNG (chỉ Codex) · HOÃN (user, ngày, lời gốc — chỉ NÊN SỬA; CHẶN chỉ kết thúc bằng ĐÓNG) · CẦN USER (N#)

## 6. Nghiệm thu (Codex) · @<sha>

| Mã | Kết quả | Bằng chứng |
| --- | --- | --- |
| NT-1 | ĐẠT / KHÔNG | … |

Kiểm thêm: bộ kiểm (a) + (b) Codex tự chạy đúng SHA (đạt / bỏ qua — lý do / hỏng); nếu render: ffprobe, ebur128, khung hình (lệnh + kết quả); README cập nhật; `plan.md` job đúng trạng thái; N# `docs/QUESTIONS.md` đúng trạng thái.

**Kết luận:** ĐẠT / CHƯA ĐẠT (lý do). ĐẠT = sẵn sàng để user quyết merge, chưa phải được merge / push.

## 7. Sau nghiệm thu (user)

- Merge: … · Push: … (ngày, lời gốc duyệt)
- Dọn: worktree, Studio, khoá — đã dọn / giữ (lý do)
