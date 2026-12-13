#!/bin/bash
# HANDOFF phiên: SessionStart in đường dẫn file HANDOFF (+ nội dung khi compact/resume),
# PreCompact in "### Compact instructions" và sao lưu HANDOFF. Không bao giờ chặn phiên: lỗi thì exit 0.

# File quy tắc chính của project (chứa mục "## HANDOFF phiên" và "### Compact instructions").
RULES_FILE="AGENTS.md"
# Câu nhắc khi chưa có HANDOFF sau compact/resume.
STATUS_HINT="đọc README.md mục «▶ Trạng thái hiện tại», dòng «Trạng thái:» trong plan.md của job đang làm, rồi chạy git log -5"

warn() {
    printf 'Cảnh báo HANDOFF: %s\n' "$1" >&2
}

event="${1:-}"
input=$(python3 -c '
import json
import re
import sys

event = sys.argv[1]
event_field = {"SessionStart": "source", "PreCompact": "trigger"}[event]
data = json.load(sys.stdin)
session_id, cwd, reason = (data[key] for key in ("session_id", "cwd", event_field))
if not re.fullmatch(r"[A-Za-z0-9_-]+", session_id):
    sys.exit(1)
if any(not value or any(char in value for char in "\r\n\0") for value in (cwd, reason)):
    sys.exit(1)
if not cwd.startswith("/"):
    sys.exit(1)
print(session_id, cwd, reason, sep="\n")
' "$event" 2>/dev/null) || {
    warn 'Không đọc được JSON đầu vào hoặc thiếu python3.'
    exit 0
}
{
    IFS= read -r session_id
    IFS= read -r cwd
    IFS= read -r reason
} <<< "$input"

# Giữ vị trí HANDOFF theo nơi mở phiên, kể cả khi cwd đổi.
root="${CLAUDE_PROJECT_DIR:-}"
if [[ -z "$root" ]]; then
    root=$(git -C "$cwd" rev-parse --show-toplevel 2>/dev/null) || {
        warn 'Không xác định được thư mục gốc repo.'
        exit 0
    }
fi
if [[ "$root" != /* || ! -d "$root" ]]; then
    warn 'Thư mục mở phiên không hợp lệ.'
    exit 0
fi
handoff="${root%/}/.claude/handoff/$session_id.md"

if [[ "$event" == SessionStart ]]; then
    printf 'File HANDOFF của phiên này: %s — viết đè theo quy tắc %s mục «HANDOFF phiên». Ghi đúng đường dẫn này dù cwd đổi.\n' "$handoff" "$RULES_FILE"
    case "$reason" in
        compact|resume) ;;
        *) exit 0 ;;
    esac
    if [[ ! -f "$handoff" ]]; then
        printf 'Cảnh báo: chưa có HANDOFF — %s.\n' "$STATUS_HINT"
        exit 0
    fi
    # stat -f '%m' chạy trên macOS; stat -c '%Y' là dự phòng cho Linux.
    # GNU stat hiểu -f là "filesystem" và vẫn in rác ra stdout, nên chỉ nhận kết quả là số.
    modified=$(stat -f '%m' "$handoff" 2>/dev/null)
    [[ "$modified" =~ ^[0-9]+$ ]] || modified=$(stat -c '%Y' "$handoff" 2>/dev/null)
    if [[ "$modified" =~ ^[0-9]+$ ]] &&
       now=$(date +%s 2>/dev/null); then
        printf 'Tuổi file HANDOFF: %d phút\n' "$(( (now - modified) / 60 ))"
    else
        warn 'Không tính được tuổi file.'
    fi
    if branch=$(git -C "$cwd" branch --show-current 2>/dev/null); then
        printf 'Nhánh tại cwd (%s): %s\n' "$cwd" "${branch:-HEAD tách rời}"
    else
        warn 'Không đọc được nhánh hiện tại.'
    fi
    printf 'Git status tại cwd (tối đa 20 dòng):\n'
    (set -o pipefail; GIT_OPTIONAL_LOCKS=0 git -C "$cwd" status --short | sed -n '1,20p') 2>/dev/null ||
        warn 'Không đọc được git status.'
    printf 'Nội dung HANDOFF (tối đa 120 dòng):\n'
    head -n 120 "$handoff" 2>/dev/null || warn 'Không đọc được file HANDOFF.'
    exit 0
fi

# Claude Code dùng stdout của PreCompact làm chỉ dẫn tóm tắt.
if [[ -r "$root/$RULES_FILE" ]]; then
    awk '/^### Compact instructions$/ { section = 1; next }
         section && /^#/ { exit }
         section && NF { print }' "$root/$RULES_FILE" 2>/dev/null ||
        warn "Không đọc được Compact instructions trong $RULES_FILE."
else
    warn "Không thấy $RULES_FILE."
fi

[[ -f "$handoff" ]] || exit 0
backup_dir="${handoff%/*}/bak"
umask 077
if ! timestamp=$(date +%Y%m%d-%H%M%S 2>/dev/null) ||
   ! mkdir -p "$backup_dir" 2>/dev/null ||
   ! cp "$handoff" "$backup_dir/$session_id-$timestamp.md" 2>/dev/null; then
    warn 'Không sao lưu được file HANDOFF.'
    exit 0
fi

# Tên thời gian sắp xếp được. Mẫu hậu tố cố định chỉ khớp bản sao của phiên này.
export LC_ALL=C
shopt -s nullglob
digit='[0-9]'
backups=("$backup_dir/$session_id-"$digit$digit$digit$digit$digit$digit$digit$digit-$digit$digit$digit$digit$digit$digit.md)
for (( index = 0; index < ${#backups[@]} - 10; index++ )); do
    rm -f -- "${backups[index]}" 2>/dev/null || warn 'Không xoá được bản sao HANDOFF cũ.'
done
exit 0
