# Make Video

Video TikTok 9:16 dựng bằng AI cho 2 project: `tai-chinh-hq/` và `vikof-facebook/`.
Quy tắc cho agent (Claude Code + Codex): [AGENTS.md](AGENTS.md). Câu hỏi chờ user: [docs/QUESTIONS.md](docs/QUESTIONS.md).

## ▶ Trạng thái hiện tại

> Đọc đầu phiên. Cuối phiên CÓ SỬA FILE thì cập nhật: làm gì, nhánh nào, còn gì dở. Trạng thái chi tiết từng video
> nằm trong `<project>/jobs/<slug>/plan.md` (dòng `Trạng thái:` và `Đang giữ:`), không chép vào đây.

Cập nhật: 2026-12-13 · Claude Code

**Nhánh / worktree đang mở**
- `main` tại thư mục `Make Video/`, đã push lên `origin/main` ngày 2026-12-13.
- Không có worktree `claude/*` / `codex/*`. Nhánh `claude/sua-lint-manila` còn giữ (đã merge vào `main`). Nhánh cũ `video/manila-ca-cuoc` đã xoá (đã nằm trong `main`).

**Video (xem `plan.md` từng job)**
- `vikof-facebook/jobs/2026-12-10-goi-mang-han-quoc`: đã xuất.
- `vikof-facebook/jobs/2026-12-13-noel-sim-nhan-qua`: đã xuất final.mp4 phương án A (NoelSimA, 44,1 s, -14,3 LUFS) + bia.jpg, user chốt A 2026-12-13 ("Ổn, chốt A"), phương án B không làm. Composition `remotion/src/vikof-facebook/noel-sim/`, thêm prop `ngatCuoiCau` cho PhuDeTikTok, script giọng `noi_cau.py`/`chen_lang.py`/`loi_theo_giay.py` (chưa commit). Job đã xuất, không ai giữ.
- `tai-chinh-hq/jobs/2026-12-11-can-sa-jjimjilbang`: đã xuất.
- `tai-chinh-hq/jobs/2026-12-12-manila-ca-cuoc`: plan đã duyệt, đã có `final.mp4`.
- `tai-chinh-hq/jobs/2026-12-09-gme-e9pay`: không có `plan.md` (làm trước quy trình hiện tại; đã có `Ban_tinTC_9-12.mp4`, `bia.jpg`, `ban-giao.md`).

**Việc code / quy trình (docs/NN)**
- `docs/01-SUA-LINT-MANILA.md`: sửa lỗi lint S14 Manila — ĐẠT nghiệm thu, merge fast-forward vào `main` 2026-12-13
  (`a0752b0`), đã push, worktree đã gỡ. Đã đóng việc.
- 2026-12-13: cài HANDOFF phiên + quy trình làm chung Claude Code + Codex (`AGENTS.md`, skill `plan-implement-review`).
  Codex review R1–R3 đã ĐÓNG; đã commit + push. Cơ chế làm chung: ĐÃ DUYỆT 2026-12-13 (xem AGENTS.md).

**Lỗi đang biết:** không. `cd remotion && npm run lint` trên `main` → 0 lỗi (2026-12-13, sau docs/01).

**Còn chờ user:** không có N# mở.
