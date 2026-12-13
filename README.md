# Make Video

Video TikTok 9:16 dựng bằng AI cho 2 project: `tai-chinh-hq/` và `vikof-facebook/`.
Quy tắc cho agent (Claude Code + Codex): [AGENTS.md](AGENTS.md). Câu hỏi chờ user: [docs/QUESTIONS.md](docs/QUESTIONS.md).

## ▶ Trạng thái hiện tại

> Đọc đầu phiên. Cuối phiên CÓ SỬA FILE thì cập nhật: làm gì, nhánh nào, còn gì dở. Trạng thái chi tiết từng video
> nằm trong `<project>/jobs/<slug>/plan.md` (dòng `Trạng thái:` và `Đang giữ:`), không chép vào đây.

Cập nhật: 2026-12-13 · Claude Code

**Nhánh / worktree đang mở**
- `main` tại thư mục `Make Video/`, đã push lên `origin/main` ngày 2026-12-13.
- `video/manila-ca-cuoc`: nhánh cũ, chưa merge.
- Chưa có worktree `claude/*` / `codex/*`.

**Video (xem `plan.md` từng job)**
- `vikof-facebook/jobs/2026-12-10-goi-mang-han-quoc`: đã xuất.
- `tai-chinh-hq/jobs/2026-12-11-can-sa-jjimjilbang`: đã xuất.
- `tai-chinh-hq/jobs/2026-12-12-manila-ca-cuoc`: plan đã duyệt, đã có `final.mp4`.
- `tai-chinh-hq/jobs/2026-12-09-gme-e9pay`: không có `plan.md` (làm trước quy trình hiện tại; đã có `Ban_tinTC_9-12.mp4`, `bia.jpg`, `ban-giao.md`).

**Việc code / quy trình (docs/NN)**
- Chưa có việc nào.
- 2026-12-13: cài HANDOFF phiên + quy trình làm chung Claude Code + Codex (`AGENTS.md`, skill `plan-implement-review`).
  Codex review R1–R3 đã ĐÓNG; đã commit + push. Dòng "User duyệt cơ chế" trong AGENTS.md: CHƯA DUYỆT.

**Lỗi đang biết:** `cd remotion && npm run lint` hỏng 1 lỗi có sẵn từ trước (2026-12-13, `HEAD` 11440a2):
`src/tai-chinh-hq/manila/Manila.tsx:651:19` — `react-hooks/rules-of-hooks` (`useSp` gọi trong callback). `tsc`: 0 lỗi.
Chưa sửa; bộ kiểm (a) của việc mới sẽ hỏng cho tới khi lỗi này được sửa.

**Còn chờ user:** không có N# mở.
