---
name: plan-implement-review
description: Quy trình làm 1 việc code / quy trình (composition Remotion, thành phần remotion/src/chung, skill, script) theo vòng "Codex rà yêu cầu + lên plan → user duyệt → Claude code + kiểm tra → Codex review → Claude sửa + kiểm lại → Codex nghiệm thu". Dùng khi user nói "làm theo quy trình", "Codex lên plan", "Claude làm theo plan docs/NN", "Codex review lượt N", "nghiệm thu docs/NN", hoặc giao 1 việc cho 2 agent. Cả Claude Code và Codex đọc skill này (Codex qua .agents/skills).
---

# Quy trình Codex lên plan → Claude làm → Codex review và nghiệm thu

Hai agent không chung trí nhớ. **Mọi bàn giao nằm trong 1 file `docs/NN-<TEN>.md`** trên nhánh của việc, theo
mẫu `MAU.md` cạnh file này. Agent nhận lượt đọc mục 0 của file đó trước, làm phần của mình, cập nhật file, commit,
rồi kết thúc bằng **Báo cáo bàn giao** (mẫu cuối file này) để user chuyển cho agent kia.

**Phạm vi:** `docs/NN` dành cho việc code / quy trình (composition, `remotion/src/chung`, skill, script). Nội dung và
trạng thái từng video nằm ở `<project>/jobs/<slug>/plan.md`; `docs/NN` chỉ dẫn link tới đó, không chép lại.

**Điều kiện dùng:** ba ngoại lệ (Codex tạo nhánh `claude/<tên>`, Codex sửa `docs/NN`, commit local theo lượt) nằm ở
AGENTS.md mục "Làm chung Claude Code + Codex", chỉ có hiệu lực khi dòng "User duyệt cơ chế" ở đó có ngày + lời gốc.
Chưa có → làm theo quy tắc thường (hỏi user trước mỗi commit, không sửa nhánh agent kia).

## Vai trò

| Ai | Làm | Không làm |
| --- | --- | --- |
| User | Đưa yêu cầu, trả lời N#, **duyệt plan (theo SHA)**, quyết mục `CẦN USER`, cho hoãn NÊN SỬA, **duyệt merge / push** | — |
| Codex | Rà yêu cầu, viết plan, review code, đóng lỗi R#, **quyết định nghiệm thu**. Cập nhật mục 0 `docs/NN` mỗi lượt; ghi `docs/QUESTIONS.md` chỉ khi có N# mới / đổi trạng thái | Không sửa code, skill, script, README, `plan.md`, dữ liệu job. Chỉ sửa `docs/NN` + N# của việc này trong `docs/QUESTIONS.md` |
| Claude | Code + kiểm tra + xuất still theo plan, sửa theo review, ghi bàn giao từng lượt, **cập nhật README "▶ Trạng thái hiện tại" trên nhánh trước khi bàn giao**, cập nhật mục 0 | Không tự đổi phạm vi plan, không tự đóng R#, không tự ghi "đạt nghiệm thu", không tự hoãn NÊN SỬA |

## Các bước

| Bước | Ai | Việc | Kết thúc khi |
| --- | --- | --- | --- |
| 1. Mở việc | Codex | Lấy số `NN` chưa dùng (lệnh ở dưới). Tạo worktree `../MakeVideo-<tên>`, nhánh `claude/<tên>` từ `main` mới nhất, nối `node_modules` / `public/<slug>` theo AGENTS.md. Chép `MAU.md` thành `docs/NN-<TEN>.md`, ghi **nguyên văn** yêu cầu user vào mục 1, ghi SHA gốc (`git merge-base main HEAD`) vào mục 0. | File có mục 0–1 |
| 2. Rà yêu cầu | Codex | Đối chiếu yêu cầu với code, AGENTS.md (gốc + project), skill liên quan (`giong-toi`, `doc-tu-dac-biet`, `shot-director`, `remotion:*`, `hyperframes*`…), `plan.md` của job liên quan. Ghi hiểu biết, chỗ mơ hồ, rủi ro. Câu cần user quyết → dòng `N#` trong `docs/QUESTIONS.md` (trên nhánh này) + liệt kê ở mục 1. | Hết câu hỏi chặn, hoặc đã hỏi user |
| 3. Plan | Codex | Viết mục 2: phạm vi / ngoài phạm vi, quyết định đã chốt (kèm lời gốc user), file / composition / thành phần dự kiến, job + `plan.md` liên quan, có đổi `package.json` không, có bước nặng không, rủi ro, kiểm tra bắt buộc, bảng **NT-#** (kèm danh sách still `<composition id>:<frame>` và mốc khung hình cần trích), điểm dừng. Commit `docs: plan NN`. SHA của commit này (**SHA plan**) chỉ ghi trong khối báo cáo gửi user, không ghi vào file. | Gửi user duyệt kèm SHA plan |
| 4. Duyệt plan | User | Đồng ý / sửa **plan tại SHA cụ thể**. Sau khi user duyệt, agent đang giữ lượt ghi ngày + lời gốc + SHA plan được duyệt vào mục 3 (và mục 0). Plan (mục 2) đổi sau SHA đó → phải duyệt lại với SHA mới. **Chưa có mục 3 khớp SHA plan hiện tại thì Claude không code.** | Mục 3 có lời duyệt + SHA |
| 5. Làm | Claude | Kiểm mục 2 đang đọc (kể cả thay đổi chưa commit) giống hệt mục 2 tại SHA plan duyệt: `bash .claude/skills/plan-implement-review/so-muc-2.sh <SHA plan duyệt> docs/NN-<TEN>.md` phải thoát 0 ("MỤC 2 KHÔNG ĐỔI"); thoát 1 (đã đổi) hoặc 2 (ranh giới lỗi) → không code, báo user. Code + chạy bộ kiểm (mục "Bộ kiểm") theo plan, đủ quy tắc AGENTS.md (chuẩn TikTok, vùng an toàn, khoá bước nặng, chỉ ghi job mình đang giữ). Cập nhật README trạng thái trên nhánh. Ghi "Lượt N · Claude bàn giao" kèm **SHA code đã kiểm**, cập nhật mục 0. Commit. **SHA bàn giao** (commit chứa chính ghi chép đó) chỉ ghi trong khối báo cáo. | Bàn giao có SHA + số kiểm |
| 6. Review | Codex | Ghi **SHA đầu vào đã review** (= SHA bàn giao lấy từ khối báo cáo của Claude). Review diff từ SHA đầu vào lượt trước (lượt 1: từ SHA gốc) tới SHA đó. Trước tiên xử lý mọi R# `ĐÃ SỬA` / `KHÔNG SỬA` → `ĐÓNG` hoặc mở lại `MỞ`; sau review không còn R# ở hai trạng thái này. Tự chạy lại bộ kiểm (a) + (b) trong worktree đó, đúng SHA, ảnh still ra thư mục riêng của Codex. Ghi "Lượt N · Codex review", cập nhật bảng lỗi mục 5 và mục 0. Commit chỉ file doc (+ N# `docs/QUESTIONS.md` nếu có). | Xem "Chuyển bước sau review" |
| 7. Sửa | Claude | Xử lý đúng các R# Codex giao trong "Việc cần Claude làm" (đang `MỞ`): `ĐÃ SỬA (commit, kiểm)` hoặc `KHÔNG SỬA (lý do)`. GÓP Ý: làm hoặc ghi `KHÔNG SỬA` tuỳ Claude, không bắt buộc. Chạy lại bộ kiểm, cập nhật README. Bàn giao lượt N+1 → bước 6. | — |
| 8. Nghiệm thu | Codex | Chấm từng NT-# ở mục 6 với bằng chứng, tại 1 SHA. Kết luận **ĐẠT** hoặc **CHƯA ĐẠT (lý do, R# mới)** → bước 7. | ĐẠT → báo user |
| 9. Sau nghiệm thu | User | Quyết merge / push. Agent được giao làm theo AGENTS.md (xem `git log main`, rebase main, chạy lại cả bộ kiểm). Sau merge, làm theo mục [Chốt và dọn môi trường](#chốt-và-dọn-môi-trường). | Đã ghi bằng chứng và chốt việc dọn |

## Chuyển bước sau review (bước 6)

Codex xử lý xong mọi `ĐÃ SỬA` / `KHÔNG SỬA` (thành `ĐÓNG` hoặc `MỞ`) rồi mới chọn bước kế:

| Bảng lỗi sau review | Bước kế |
| --- | --- |
| Có R# `CẦN USER` | Codex ghi N#, báo user. Phần phụ thuộc R# đó **giữ nguyên, chờ user quyết** (lời gốc ghi vào R#). Codex chỉ được giao Claude (bước 7) các R# `MỞ` **độc lập**, liệt kê từng mã trong "Việc cần Claude làm"; không ghi mã thì Claude không làm. Không sang bước 8 khi còn `CẦN USER`. |
| Còn CHẶN hoặc NÊN SỬA ở `MỞ` | Bước 7 |
| Mọi CHẶN là `ĐÓNG`; mọi NÊN SỬA là `ĐÓNG` hoặc `HOÃN (user duyệt)`; GÓP Ý `MỞ` không chặn | Bước 8 |

## Quyết định và việc tiếp theo sau review

- **Hỏi user ngay trong lượt phát hiện.** Đặt câu hỏi trực tiếp trong chat, trước khối bàn giao. Mỗi câu nêu việc cần quyết, các lựa chọn, phương án đề xuất nếu có và lý do ngắn. Nêu rõ bước nào chờ câu trả lời. Ghi N# theo AGENTS.md và dẫn mã trong chat. Tiếp tục việc độc lập đã được giao.
- **Mỗi lượt có việc tiếp theo.** Ghi ai làm, làm gì và điều kiện bắt đầu hoặc hoàn tất. Có lỗi mở thì giao từng R# cho agent triển khai. Đạt nghiệm thu thì báo user ngay để họ quyết merge hoặc chuyển sang plan tiếp theo. Nếu đã hết việc trong phạm vi, ghi rõ đã đóng và các mục còn theo dõi riêng.

## Chốt và dọn môi trường

1. Agent được giao merge ghi SHA đã merge vào `main`, kết quả bộ kiểm chạy lại sau rebase và việc còn mở vào mục 7 của
   `docs/NN`. Push vẫn theo quyền duyệt trong AGENTS.md (mỗi lần hỏi user).
2. Giữ bằng chứng ở commit có nhánh giữ hoặc trên `main` trước khi dọn worktree. Kiểm commit tài liệu còn truy cập được
   sau khi gỡ worktree. Giữ nhánh chứa commit chưa có trên `main`.
3. Mỗi agent kiểm kê và dọn đúng worktree, Remotion Studio (cổng trong dải của mình) và khoá bước nặng của chính mình
   thuộc việc vừa xong. Gỡ worktree theo AGENTS.md: xoá symlink trước (`find <worktree>/remotion -maxdepth 2 -type l -delete`),
   rồi `git worktree remove`. Không `rm -rf` qua symlink, không đụng dữ liệu job ở thư mục main. Gộp các thao tác cần duyệt
   vào một câu hỏi, liệt kê tên và đường dẫn cụ thể.
4. Báo mục nào đã dọn, mục nào được giữ và lý do.

## Quy tắc lượt

- **Theo lượt, 1 agent tại 1 thời điểm.** User chuyển lượt bằng khối báo cáo. Đầu lượt chạy `git status` trong
  worktree: chỉ được có thay đổi của mình; thấy thay đổi lạ → dừng, báo user.
- Codex chỉ sửa / commit `docs/NN-<TEN>.md` và N# của việc này trong `docs/QUESTIONS.md` (ngoại lệ 2 trong AGENTS.md).
- **Commit local cuối lượt** chỉ gồm file trong phạm vi lượt (ngoại lệ 3). Không commit `main`, không merge, không push.
- Dữ liệu job (`jobs/<slug>/`, `remotion/public/<slug>/`) không có trong Git: từ worktree chỉ đọc qua symlink. Bước ghi vào
  job (giọng, ảnh, nhạc, render `final.mp4`) chỉ do agent đang giữ job (`Đang giữ:` trong `plan.md`) và phải giữ khoá
  bước nặng. Plan nào cần bước ghi job thì nêu rõ ai làm, ở điểm dừng nào.
- SHA: file không chứa được SHA của commit chứa chính nó. Nên **trong file** chỉ ghi SHA đã có trước: Claude ghi
  **SHA code đã kiểm** (commit chứa code lúc chạy bộ kiểm); Codex ghi **SHA đầu vào đã review** và SHA đã chạy kiểm;
  SHA plan ghi vào mục 3 sau khi user duyệt. **SHA bàn giao** (commit ghi chép cuối lượt) chỉ nằm trong khối báo cáo
  gửi user, viết sau khi commit. Review không trỏ SHA thì không hợp lệ. Nếu giữa SHA code đã kiểm và SHA bàn giao có
  đổi file ngoài `docs/`, `README.md` → phải chạy lại bộ kiểm.
- Claude gặp chỗ plan sai / thiếu: không tự đổi phạm vi. Ghi "Đề nghị đổi plan" trong bàn giao, làm phần không bị
  ảnh hưởng. Codex sửa mục 2 → user duyệt lại với SHA plan mới.
- Câu hỏi mới cần user quyết (bất kỳ agent nào): dòng `N#` trong `docs/QUESTIONS.md`, ghi số N# vào doc, làm tiếp phần
  không phụ thuộc.

## Bảng lỗi review (mục 5)

Mức: **CHẶN** (video sai chuẩn TikTok / sai vùng an toàn / sai dấu tiếng Việt / hỏng composition khác / gửi dữ liệu user
ra ngoài / vi phạm AGENTS.md) · **NÊN SỬA** (lỗi thật nhưng không chặn) · **GÓP Ý** (không bắt buộc, không chặn nghiệm thu).

Trạng thái:
- `MỞ` → Claude ghi `ĐÃ SỬA (commit, kiểm)` hoặc `KHÔNG SỬA (lý do)` → **chỉ Codex** chuyển `ĐÓNG` hoặc mở lại.
- `HOÃN (user, ngày, lời gốc)`: **chỉ cho NÊN SỬA**, chỉ khi user đồng ý; agent nào cũng có thể ghi nhưng phải chép
  lời gốc. CHẶN không bao giờ được hoãn: chỉ kết thúc bằng `ĐÓNG` (đã sửa, hoặc Codex chấp nhận `KHÔNG SỬA`).
- `CẦN USER`: bất đồng 2 lượt liên tiếp trên cùng R#, hoặc cần user quyết → kèm dòng N#. User quyết xong →
  Codex chuyển về `MỞ` (phải sửa), `ĐÓNG` hoặc `HOÃN`.

Quá 4 lượt review mà vẫn còn CHẶN → dừng, báo user tóm tắt.

## Bộ kiểm

Mỗi mục ghi **đạt / bỏ qua — lý do / hỏng**. "Bỏ qua" không tính là đạt. Ghi lệnh đầy đủ, thư mục chạy, SHA.

| Mục | Khi nào | Lệnh | Đạt khi |
| --- | --- | --- | --- |
| (a) Lint + kiểu | Mọi việc đổi `remotion/` | `cd remotion && npm run lint` (`eslint src && tsc`; tsconfig `noEmit: true`) | 0 lỗi eslint, 0 lỗi tsc |
| (b) Still | Đổi composition / thành phần | Với từng `<composition id>:<frame>` ghi trong NT-#: `cd remotion && npx remotion still <id> ../out/NN/<agent>/<id>-<frame>.png --frame=<frame>` | Xuất đủ ảnh, mở ra xem: đúng nội dung plan, vùng an toàn, dấu tiếng Việt, không chữ tràn |
| (c) Video | Có render `final.mp4` | Xem "Điều kiện để Codex ghi ĐẠT" điều 5 | Như điều 5 |

- Ảnh still ở `out/NN/claude/` và `out/NN/codex/` (trong `.gitignore`). Codex xuất lại **đúng danh sách khung** trong
  NT-# và so với ảnh của Claude: mở cả hai ra xem; khi cần con số thì
  `ffmpeg -i out/NN/claude/<f>.png -i out/NN/codex/<f>.png -lavfi ssim -f null -` (SSIM ≈ 1 là giống nhau).
- `remotion still` không tính là bước nặng; render cả video là bước nặng (giữ khoá theo AGENTS.md).
- Nhánh đổi `package.json` / `package-lock.json`: worktree phải dùng `npm ci` riêng, không symlink `node_modules`.

## Điều kiện để Codex ghi ĐẠT

1. Mọi NT-# đạt, mỗi dòng có bằng chứng (lệnh + kết quả, đường dẫn ảnh still / khung hình, đầu ra ffprobe / ebur128).
2. Mọi CHẶN là `ĐÓNG`; mọi NÊN SỬA là `ĐÓNG` hoặc `HOÃN (user duyệt)`. Không còn `CẦN USER`, không còn R# ở
   `ĐÃ SỬA` / `KHÔNG SỬA` chưa xử lý.
3. Codex tự chạy lại bộ kiểm (a) + (b) đúng SHA nghiệm thu, ghi đạt / bỏ qua — lý do / hỏng cho từng mục.
4. Đổi composition / thành phần: có still của Claude đúng SHA code cho mọi khung trong NT-#. Codex xuất lại và đối chiếu,
   thiếu thì CHƯA ĐẠT.
5. Có render: `final.mp4` đạt, Codex tự chạy và ghi lệnh + kết quả từng mục:
   - `ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate -show_entries format=duration -of compact <final.mp4>`
     → 1080x1920, H.264 `yuv420p` + AAC, fps đúng như plan, thời lượng khớp plan.
   - `ffmpeg -nostats -i <final.mp4> -af ebur128=peak=true -f null - 2>&1 | tail -12` → Integrated −14 LUFS ±1,
     True peak ≤ −1 dBTP.
   - Trích khung đầu / giữa / cuối + từng mốc phụ đề ghi trong NT-#: `ffmpeg -ss <giây> -i <final.mp4> -frames:v 1 out/NN/codex/khung-<giây>.png`,
     tự mở ra xem: vùng an toàn (150 px trên, 420 px dưới, 140 px phải), dấu tiếng Việt, phụ đề không tràn.
6. README "▶ Trạng thái hiện tại" đã cập nhật trên nhánh; `plan.md` của job liên quan (nếu có) đúng trạng thái;
   N# của việc này trong `docs/QUESTIONS.md` đúng trạng thái (nếu có).

ĐẠT nghĩa là **sẵn sàng để user quyết merge**, không phải được phép merge / push.

## Lệnh hay dùng

Số docs chưa dùng: quét file trong mọi worktree (kể cả chưa commit) VÀ `docs/` trên mọi nhánh local (kể cả nhánh còn
giữ sau khi đã gỡ worktree). Lấy số lớn nhất + 1; chưa có file `NN-*` thì bắt đầu `01`:
```
{ git worktree list --porcelain | awk '/^worktree /{sub(/^worktree /,""); print}' |
    while IFS= read -r d; do ls "$d"/docs 2>/dev/null; done
  git for-each-ref --format='%(refname:short)' refs/heads |
    while IFS= read -r b; do git ls-tree --name-only "$b" docs/ 2>/dev/null | sed 's#^docs/##'; done
} | grep -E '^[0-9]{2}-' | sort -u | tail -3
```
- SHA gốc: `git merge-base main HEAD`.
- So mục 2 với SHA plan duyệt (bản đang đọc trong worktree, gồm cả thay đổi chưa commit):
  `bash .claude/skills/plan-implement-review/so-muc-2.sh <SHA plan duyệt> docs/NN-<TEN>.md` → thoát 0 = không đổi,
  1 = đã đổi (in diff), 2 = lỗi đầu vào / ranh giới. Ranh giới là nguyên dòng `## 2. Kế hoạch (Codex)` và
  `## 3. Duyệt plan (user)` ngoài khối code (fence ``` / ~~~ theo CommonMark: thụt 0–3 dấu cách, dài ≥ 3, đóng bằng
  cùng ký tự và dài ≥ dòng mở), mỗi dòng đúng 1 lần: không đổi tên hai tiêu đề này trong docs/NN.
- Diff lượt N: `git diff <SHA đầu vào đã review lượt trước>..<SHA bàn giao lượt N>` · lượt 1: `git diff <SHA gốc>..<SHA bàn giao>`.
- Bản chưa commit: `git diff HEAD -- <đường dẫn…>` + liệt kê file mới (`git status --short` dòng `??`; xem nội dung
  bằng `git diff --no-index /dev/null <file>`).
- Tạo worktree cho Claude (Codex làm ở bước 1, khi đã duyệt cơ chế):
  ```
  M="/Users/hbm/Claude/Projects/Make Video"; W="/Users/hbm/Claude/Projects/MakeVideo-<tên>"
  git -C "$M" worktree add -b claude/<tên> "$W" main
  ln -s "$M/remotion/node_modules" "$W/remotion/node_modules"
  mkdir -p "$W/remotion/public" && ln -s "$M/remotion/public/<slug>" "$W/remotion/public/<slug>"
  (cd "$W/remotion" && npx remotion still <id> ../out/thu.png --frame=0)   # thử bundler với symlink
  ```
- Remotion Studio: `cd remotion && npx remotion studio --port <cổng>` (Claude 3001–3004, Codex 3005–3008; kiểm `lsof -i :<cổng>` trước).

## Báo cáo bàn giao (bắt buộc cuối MỌI việc, kể cả ngoài quy trình này)

AGENTS.md yêu cầu: xong việc có sửa file, có kết quả review hoặc kết quả kiểm tra → 1–2 câu tóm tắt cho user +
**1 khối code dán sẵn** để user copy gửi agent kia. Rồi DỪNG, chờ user quyết. Mẫu (bỏ dòng không áp dụng, không
bỏ dòng Kiểm tra):

```
[Gửi <Codex|Claude> review] <tên việc> · <ngày>
Quy trình: docs/NN-<TEN>.md · bước <số> · lượt <N>        (bỏ dòng này nếu làm ngoài quy trình)
Nhánh / worktree: <nhánh> · <đường dẫn đầy đủ thư mục>
SHA: gốc <merge-base main> · code đã kiểm <sha> · bàn giao <sha — commit cuối lượt, chỉ ghi ở đây>
     (chưa commit: "HEAD <sha> + thay đổi chưa commit")
Diff cần xem: git diff <gốc|bàn giao lượt trước>..<bàn giao>
     (chưa commit: git diff HEAD -- <đường dẫn…> + file mới: <danh sách>)
Job liên quan: <project>/jobs/<slug>/plan.md · Đang giữ: <claude|codex|không>   (bỏ nếu không có)

Đã làm:
- <thay đổi 1 — file:dòng chính, vì sao>
- <thay đổi 2>
Không làm / ngoài phạm vi: <…>

Kiểm tra:
- (a) cd remotion && npm run lint @<sha> → <đạt: 0 lỗi | hỏng: N lỗi | bỏ qua — lý do>
- (b) still <id>:<frame>, … @<sha> → <đạt N/N | hỏng | bỏ qua — lý do> · ảnh: out/NN/<agent>/
- (c) final.mp4: ffprobe <kết quả> · ebur128 <LUFS / dBTP> · khung đã xem <giây…>   (hoặc "bỏ qua — không render")
- Bước nặng / khoá: <không | lệnh, giữ khoá lúc …, đã nhả>
- Bằng chứng: <đường dẫn ảnh / log>

Nhờ kiểm kỹ:
1. <chỗ rủi ro nhất / quyết định tự chọn khi plan không nói rõ>
2. <…>
Lỗi review đã xử lý: R1 ĐÃ SỬA (<commit>), R2 KHÔNG SỬA (<lý do>)   (nếu là lượt sửa)
Còn mở / câu hỏi user: <N# trong docs/QUESTIONS.md | R# CẦN USER | không có>
Việc tiếp theo: <người phụ trách · hành động · điều kiện bắt đầu/hoàn tất | đã đóng việc>
```

Quy tắc viết:
- Không viết "đã test", "đã kiểm", "chạy ổn" khi không kèm lệnh + số / ảnh cụ thể. Bước nào chưa làm thì ghi
  "CHƯA LÀM" kèm lý do.
- Ghi đường dẫn đầy đủ của worktree và SHA để agent kia không review nhầm bản.
- Báo cáo của Codex gửi Claude (plan, review, nghiệm thu) dùng cùng khung: thay "Đã làm" bằng "Kết luận" + danh sách
  R# / NT-# mới. Ghi việc Claude cần làm trong dòng "Việc tiếp theo", kèm mã R# khớp ô "Việc cần Claude làm" trong docs/NN khi giao sửa lỗi.
- Bước 4 (duyệt plan, kèm SHA plan) và bước 8 (nghiệm thu ĐẠT, kèm SHA): thêm dòng **"User cần quyết:"** ở đầu khối.
