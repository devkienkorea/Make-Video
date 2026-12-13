#!/bin/bash
# So mục 2 (Kế hoạch) của docs/NN tại SHA plan đã duyệt với bản đang đọc trong worktree (gồm cả thay đổi chưa commit).
# Dùng: bash .claude/skills/plan-implement-review/so-muc-2.sh <SHA plan duyệt> docs/NN-<TEN>.md
# Thoát: 0 = mục 2 không đổi · 1 = mục 2 đã đổi (in diff) · 2 = lỗi đầu vào / ranh giới mục 2 không hợp lệ.
# Ranh giới là NGUYÊN DÒNG tiêu đề theo MAU.md, không tính dòng nằm trong khối code (fence ``` hoặc ~~~ theo
# CommonMark). Mỗi bản phải có đúng 1 dòng mở mục 2 và đúng 1 dòng mở mục 3, mục 2 đứng trước. Sai → thoát 2: không so được thì không coi là "không đổi".

H2='## 2. Kế hoạch (Codex)'
H3='## 3. Duyệt plan (user)'

if [[ $# -ne 2 ]]; then
    echo "Dùng: $0 <SHA plan duyệt> docs/NN-<TEN>.md" >&2
    exit 2
fi
sha="$1"
file="$2"

muc2() {
    # $1: nhãn bản (để báo lỗi). Đọc stdin, in nội dung mục 2 (từ dòng H2 đến trước dòng H3).
    # Fence theo CommonMark: thụt 0–3 dấu cách, dải ≥ 3 dấu ` hoặc ~ (fence ` thì phần info không chứa `).
    # Dòng đóng: thụt 0–3 dấu cách, cùng ký tự, dài ≥ dòng mở, sau đó chỉ có khoảng trắng.
    # Viết tay, không dùng {n,m} trong regex để chạy được cả awk của macOS.
    awk -v h2="$H2" -v h3="$H3" -v nhan="$1" '
        function thut(s,   i) { i = 0; while (i < 4 && substr(s, i + 1, 1) == " ") i++; return i }
        function dai(s, c,   n) { n = 0; while (substr(s, n + 1, 1) == c) n++; return n }
        {
            k = thut($0); c = ""; n = 0; rest = ""
            if (k <= 3) {
                rest = substr($0, k + 1); c = substr(rest, 1, 1)
                if (c == "`" || c == "~") n = dai(rest, c)
            }
            if (!fence) {
                if (n >= 3 && !(c == "`" && index(substr(rest, n + 1), "`") > 0)) {
                    fence = 1; fc = c; fn = n
                    if (f) print
                    next
                }
            } else {
                if (c == fc && n >= fn && substr(rest, n + 1) ~ /^[ \t]*$/) fence = 0
                if (f) print
                next
            }
        }
        $0 == h2 { n2++; l2 = NR; f = 1 }
        $0 == h3 { n3++; l3 = NR; f = 0 }
        f { print }
        END {
            if (fence) { print "LỖI " nhan ": khối code (fence) chưa đóng" > "/dev/stderr"; exit 2 }
            if (n2 != 1 || n3 != 1 || l2 >= l3) {
                printf "LỖI %s: cần đúng 1 dòng \"%s\" và 1 dòng \"%s\" (ngoài khối code, mục 2 trước); thấy %d và %d\n", \
                    nhan, h2, h3, n2, n3 > "/dev/stderr"
                exit 2
            }
        }'
}

tmp=$(mktemp -d) || exit 2
trap 'rm -rf "$tmp"' EXIT

if ! git show "$sha:$file" > "$tmp/goc.md" 2>/dev/null; then
    echo "LỖI: không đọc được $file tại $sha" >&2
    exit 2
fi
if [[ ! -r "$file" ]]; then
    echo "LỖI: không đọc được $file trong worktree" >&2
    exit 2
fi
muc2 "tại $sha" < "$tmp/goc.md" > "$tmp/a" || exit 2
muc2 "bản đang đọc" < "$file" > "$tmp/b" || exit 2

if diff "$tmp/a" "$tmp/b"; then
    echo "MỤC 2 KHÔNG ĐỔI so với $sha"
    exit 0
fi
echo "MỤC 2 ĐÃ ĐỔI so với $sha → không code; báo user duyệt lại plan với SHA mới" >&2
exit 1
