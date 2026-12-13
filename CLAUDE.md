# Hướng dẫn cho Claude Code trong repo này

Quy tắc dự án dùng chung với Codex nằm ở `AGENTS.md` (file gốc). Sửa quy tắc chung thì sửa ở `AGENTS.md`, không ở đây.

@AGENTS.md

## Riêng Claude Code
- Skills dự án: `.claude/skills/` (nguồn gốc; Codex đọc qua symlink `.agents/skills`).
- Nhánh worktree của Claude: tiền tố `claude/`, thư mục `../MakeVideo-<tên>`, Remotion Studio cổng 3001–3004
  (xem mục "Làm chung Claude Code + Codex" trong AGENTS.md).
- Xem ảnh still / khung hình bằng tool Read.
- File HANDOFF: đường dẫn do hook SessionStart in ra (`.claude/hooks/handoff.sh`, đăng ký trong `.claude/settings.json`).
- Khi chép quyết định / tiến độ từ trí nhớ riêng sang repo: thứ gì Codex cũng cần biết → ghi vào README / docs /
  `plan.md`, không chỉ ghi vào memory.
