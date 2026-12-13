# Make Video — video TikTok dựng bằng AI

File quy tắc gốc cho mọi agent (Claude Code + Codex). `CLAUDE.md` chỉ nhập file này (`@AGENTS.md`) và thêm phần riêng
Claude. Sửa quy tắc chung thì sửa ở đây.

Người dùng viết plan cho từng video, agent kiểm và chốt thông tin, rồi dựng cảnh, lồng giọng,
ghép thành `final.mp4` 9:16. Người dùng tự đăng. Agent không đăng, không upload video lên đâu.

Repo chia 2 project, mỗi project có `AGENTS.md` riêng (spec giọng, logo, độ dài, nguồn) đọc kèm file này:
- `tai-chinh-hq/`: tin tức, tài chính, đời sống ở Hàn Quốc (GME/E9pay, Manila cá cược, cần sa jjimjilbang).
- `vikof-facebook/`: video có logo VIKOF Mobile, giọng clone của người dùng (gói mạng Hàn Quốc).
File này giữ phần chung: quy trình, chuẩn video, kiểm tra, quy ước. Spec project khác file này thì theo spec project.
Không rõ video thuộc project nào thì hỏi người dùng trước khi tạo job.

Repo cũ `/Users/hbm/Claude/Projects/whiteboard-video` (gọi tắt `WV`) giữ model và công cụ local: giọng clone OmniVoice,
mlx-whisper, sinh ảnh mflux, nhạc ACE-Step. Repo này gọi sang bằng `WV/.venv/bin/python`, không chép model, không sửa code `WV`.

## Quy trình mỗi video
1. **Plan**: người dùng tạo `<project>/jobs/<slug>/plan.md` từ `<project>/templates/plan.md` (hoặc dán nội dung, agent tạo file).
   `<slug>` dạng `yyyy-mm-dd-ten-ngan`, không dấu.
2. **Chốt thông tin**: agent đọc plan, kiểm số liệu/nguồn nếu có, chỉ ra chỗ thiếu hoặc mơ hồ, hỏi từng điểm
   (dùng `grill-me:grill-me` khi plan còn sơ sài). Lập bảng cảnh (shot list) theo `shot-director`. Ghi bản đã chốt
   vào `plan.md`, đổi `Trạng thái: đã duyệt`. **Không dựng khi chưa có chữ "đã duyệt" từ người dùng.**
3. **Giọng**: lời đọc → `kich-ban.txt` → giọng theo spec project → `giong/voice.wav`, `words.json`, `captions.json`.
   Gửi `voice.wav` cho người dùng nghe trước khi dựng.
4. **Tư liệu**: ảnh sinh local (`WV/.venv/bin/mflux-generate`, FLUX.2 Klein), footage/ảnh người dùng đưa,
   nhạc (`WV/models/ACE-Step-1.5` hoặc file người dùng đưa). Lưu vào `<project>/jobs/<slug>/assets/`; thứ dùng lại nhiều video để ở `chung/`.
   Ảnh tĩnh cần chuyển động thật thì dùng `still-to-film`.
   Trước khi tìm/sinh mới, xem thư viện `chung/README.md` (font, icon, SFX, nhạc, Lottie, overlay, brand kit).
5. **Dựng**: mặc định Remotion (project chung `remotion/`, mỗi video một composition ở `remotion/src/<project>/<ten>/`,
   tư liệu ở `remotion/public/<slug>/`). Dùng thành phần sẵn ở `remotion/src/chung/` (theme `taiChinhHQ` / `vikof`)
   trước khi viết mới; thấy phần lặp lại ở video thứ hai thì tách vào đó. Cảnh cần hiệu ứng HTML/GSAP, block có sẵn, hoặc làm theo
   video mẫu thì dùng HyperFrames (`hyperframes`, `hyperframes-registry`, `reverse-any-video`, `style-sampling`).
   Gửi vài khung hình (still) cho người dùng xem trước khi render cả video.
6. **Xuất**: `<project>/jobs/<slug>/final.mp4` + ảnh bìa `bia.jpg`. Chạy kiểm tra ở mục dưới, báo kết quả.

## Chuẩn TikTok
- 1080×1920, 30 fps, H.264 `yuv420p`, AAC 48 kHz, `-movflags +faststart`.
- Âm lượng bản cuối -14 LUFS, đỉnh ≤ -1 dBTP. Nhạc nền giảm khi có lời (`sidechaincompress`).
- Vùng an toàn: chữ và chi tiết quan trọng tránh 150 px trên cùng, 420 px dưới cùng, 140 px mép phải (nút TikTok).
- Phụ đề xuyên suốt, chữ to, viền/nền đủ tương phản, đúng dấu tiếng Việt.
- 2 giây đầu phải có hook (hình + chữ), không mở bằng logo hay màn đen.

## Kiểm tra trước khi báo xong
- `ffprobe`: kích thước, fps, codec, thời lượng khớp plan.
- `ffmpeg -af ebur128`: tích hợp ≈ -14 LUFS.
- Trích khung hình đầu, giữa, cuối và ở vài mốc phụ đề; mở ảnh ra xem để kiểm chữ, dấu, vùng an toàn.
- Phụ đề khớp tiếng (so `words.json`), không chữ nào tràn khung.

## Cấu trúc
```
AGENTS.md                quy tắc gốc (file này); CLAUDE.md chỉ nhập @AGENTS.md
README.md                "▶ Trạng thái hiện tại": tiến độ chung, đọc đầu phiên
docs/                    QUESTIONS.md (câu hỏi N#), NN-<TEN>.md (plan việc code/quy trình), HANDOFF-TEMPLATE.md
chung/                   dùng chung mọi project
  bron/                  logo, font, màu (vikof-mobile/, tai-chinh-hq/, fonts/)
  source/                footage, ảnh dùng lại
  nhac_nen/              nhạc nền
  video_mau/             video mẫu tham khảo
  templates/plan.md      mẫu plan gốc
  research/              ý tưởng, tin hot
  thu-giong/             thử giọng clone
tai-chinh-hq/            AGENTS.md (+ CLAUDE.md nhập nó), templates/plan.md, jobs/<slug>/
vikof-facebook/          AGENTS.md (+ CLAUDE.md nhập nó), templates/plan.md, jobs/<slug>/
  jobs/<slug>/           plan.md, kich-ban.txt, giong/, assets/, final.mp4, bia.jpg  (không commit)
remotion/                project Remotion chung; src/chung, src/tai-chinh-hq, src/vikof-facebook
                         (node_modules, public/ không commit)
.claude/skills/          skill dùng chung (giong-toi, doc-tu-dac-biet, hyperframes*, shot-director, still-to-film,
                         plan-implement-review...); .agents/skills là symlink tới đây cho Codex
```

## Quy ước
- Trả lời, comment, log bằng tiếng Việt.
- Bước nặng (giọng, sinh ảnh, nhạc, render) chạy nền; không chạy hai bước nặng cùng lúc (M1 Pro 32 GB), tính chung
  cả hai agent: phải giữ khoá ở mục [Khoá bước nặng](#khoá-bước-nặng).
- Không gửi giọng mẫu, `voice.wav` hay ảnh mặt người dùng ra dịch vụ ngoài. Ưu tiên công cụ local; dịch vụ trả phí
  (HeyGen, Kling, Veo…) chỉ dùng khi người dùng đồng ý cho từng video.
- Nhạc, ảnh, footage bên ngoài phải rõ nguồn và được phép dùng; ghi nguồn vào `plan.md`.

## Quy ước làm việc với user (áp dụng cho MỌI agent)
- Trả lời, báo cáo, hỏi user bằng **tiếng Việt**.
- **Không tự push.** Nhánh chính là `main`; push lên GitHub (`origin`) không tự deploy, nhưng mỗi lần push vẫn phải hỏi
  user, kể cả sửa gấp; "push X" chỉ cho X. Commit chỉ khi user đồng ý (ngoại lệ duy nhất: commit local theo lượt trong
  quy trình `plan-implement-review`, xem mục "Làm chung Claude Code + Codex").
- Không đăng video, không upload video / giọng / ảnh lên dịch vụ nào.
- Sửa composition / thành phần Remotion → xuất still đúng các khung bị ảnh hưởng, mở ảnh ra xem trước khi báo xong.
- Câu hỏi chờ user quyết → thêm dòng `N#` vào `docs/QUESTIONS.md`, làm tiếp phần không phụ thuộc, không dừng chờ.
  Câu hỏi về nội dung một video (số liệu, lời đọc, nhạc) thì hỏi và ghi trong `plan.md` của job đó.
- Nhánh đang mở cho một việc: sửa tiếp trên nhánh đó, gom rồi merge 1 lần khi user bảo.
- **Xong việc = báo cáo để chuyển cho agent kia review.** Cuối mỗi việc có sửa file, có kết quả review hoặc kết quả kiểm
  tra, agent kết thúc câu trả lời bằng 1–2 câu tóm tắt cho user + **1 khối code dán sẵn** để user copy gửi agent kia
  (Claude làm → gửi Codex; Codex làm → gửi Claude). Viết theo mẫu "Báo cáo bàn giao" trong
  `.claude/skills/plan-implement-review/SKILL.md`: nhánh / worktree / SHA (hoặc "chưa commit"), file đã đổi, việc đã
  làm, kiểm tra (lệnh + số đạt / bỏ qua / hỏng), still / khung hình đã xem, chỗ cần agent kia kiểm kỹ, còn mở / N#.
  Không được viết "đã test" mà không có lệnh + số. Gửi xong thì DỪNG, chờ user quyết bước tiếp.

## Làm chung Claude Code + Codex (tránh đụng nhau)
Hai agent dùng chung repo, nhưng **trí nhớ riêng KHÔNG chia sẻ** (Claude: `~/.claude/projects/…/memory`, Codex: bộ nhớ
riêng của Codex). Cái gì agent kia cần biết phải nằm trong repo:
- **Tiến độ chung**: mục "▶ Trạng thái hiện tại" trong `README.md` (đọc đầu phiên; cuối phiên CÓ SỬA FILE thì ghi: làm gì,
  nhánh nào, còn gì dở — phiên chỉ đọc/kiểm tra thì không cần ghi). Ngoại lệ trong quy trình `plan-implement-review`:
  Claude cập nhật README trên nhánh `claude/<tên>` trước mỗi lần bàn giao; Codex không sửa README, ghi tiến độ vào mục 0
  `docs/NN`.
- **Phân vai tài liệu**: `docs/NN-<TEN>.md` = việc code / quy trình (composition, `remotion/src/chung`, skill, script).
  `<project>/jobs/<slug>/plan.md` = nội dung và trạng thái từng video. `docs/NN` chỉ dẫn link tới `plan.md`, không chép
  lại trạng thái video.
- **Câu hỏi chờ user**: chỉ ghi 1 nơi là `docs/QUESTIONS.md` (dòng N#). README chỉ tóm tắt "còn chờ N#…", không chép lại.

**1 thư mục làm việc = 1 agent tại 1 thời điểm.**
- Thư mục gốc `Make Video/` giữ `main`, dữ liệu job và Remotion Studio cổng 3000. Chỉ agent mà user đang giao việc được sửa
  ở đây (việc nhỏ). Đầu phiên chạy `git status`, `git worktree list`, `git branch --list 'claude/*' 'codex/*'`:
  có thay đổi chưa commit mà không phải của mình → DỪNG, hỏi user, không sửa/xoá/stash/commit hộ.
- Việc code lớn / chạy song song → **git worktree riêng**, đặt cạnh thư mục `Make Video/`, tên nhánh có tiền tố agent:
  - Claude: nhánh `claude/<tên>`, thư mục `../MakeVideo-<tên>`, Remotion Studio cổng **3001** (thêm: 3002–3004).
  - Codex: nhánh `codex/<tên>`, thư mục `../MakeVideo-codex-<tên>`, Remotion Studio cổng **3005** (thêm: 3006–3008).
  - Luôn mở Studio với cổng rõ ràng: `npx remotion studio --port <cổng>` (Remotion tự nhảy cổng khi cổng bận, sẽ lấn
    sang dải của agent kia). Kiểm `lsof -i :<cổng>` trước; cổng bận thì lấy cổng kế tiếp trong dải của mình.
  - Không dùng cổng của agent kia. Không sửa file trong worktree / nhánh của agent kia; cần thì ghi lại cho user
    (ngoại lệ duy nhất: Codex sửa `docs/NN` và dòng N# của chính việc đó, trong quy trình `plan-implement-review`).
- **Chỉ code đi qua worktree và nhánh.** `jobs/`, `remotion/public/`, `remotion/node_modules` không có trong Git, nên
  worktree mới phải nối về bản ở thư mục main (đường dẫn tuyệt đối, không chép):
  - `remotion/node_modules`: mặc định symlink về `Make Video/remotion/node_modules`. Nếu nhánh đổi `package.json` hoặc
    `package-lock.json` → bỏ symlink, chạy `npm ci` riêng trong `remotion/` của worktree đó.
  - Ngay sau khi tạo symlink, thử 1 lần `npx remotion still <composition> <file.png> --frame=0` trong worktree. Hỏng → báo
    user, dùng `npm ci` thay symlink.
  - Remotion chỉ đọc `staticFile()` từ `remotion/public` của chính worktree → symlink từng `remotion/public/<slug>` (và
    `<project>/jobs/<slug>` nếu script cần) về bản ở main.
  - Từ worktree chỉ ĐỌC dữ liệu job. Ghi vào job (giọng, ảnh, nhạc, render `final.mp4`, `bia.jpg`) chỉ do agent đang giữ
    job đó: dòng `Đang giữ: claude|codex|không` trong `plan.md` của job. Đổi người giữ = sửa dòng này, kèm ngày.
  - Gỡ worktree: xoá các symlink trước (`find <worktree>/remotion -maxdepth 2 -type l -delete`), rồi `git worktree remove`.
    Không bao giờ `rm -rf` qua symlink.
- Trước khi merge vào `main`: xem `git log main` có commit mới của agent kia không → rebase + chạy lại cả bộ kiểm.
- Mỗi commit kết thúc bằng dòng ghi agent (Claude: `Co-Authored-By: Claude …`; Codex: `Co-Authored-By: Codex <noreply@openai.com>`)
  để biết ai sửa gì khi lần lại lịch sử.

### Khoá bước nặng
Bước nặng = tạo giọng (OmniVoice), sinh ảnh (mflux), sinh nhạc (ACE-Step), render video (Remotion / HyperFrames / ffmpeg
dài). Chỉ một bước nặng chạy tại một thời điểm, tính chung cả hai agent và mọi worktree.
- Khoá là thư mục `/Users/hbm/Claude/Projects/Make Video/.heavy-lock` (luôn đường dẫn tuyệt đối của thư mục main, kể cả
  khi đang ở worktree; nằm trong `.gitignore`). Tạo bằng `mkdir` (nguyên tử), rồi ghi file `info`: agent, lệnh, job, giờ bắt đầu.
- `mkdir` thất bại = đang có bước nặng → đọc `info`, chờ hoặc báo user, không chạy.
- Xong bước (kể cả lỗi) thì xoá khoá. Chạy bằng script thì dùng `trap`.
- **Chạy nền CẢ wrapper giữ khoá**, lệnh nặng chạy foreground bên trong wrapper. Không thêm `&` cho lệnh nặng bên trong
  và không giữ khoá trong một lệnh rồi chạy nền lệnh nặng ở lệnh khác: wrapper thoát sớm thì `trap EXIT` xoá khoá khi
  lệnh nặng vẫn đang chạy. Cách chạy nền: tuỳ chọn chạy nền của tool agent (vd `run_in_background`), hoặc
  `nohup bash <wrapper>.sh > <log> 2>&1 &`.
  ```bash
  # <wrapper>.sh — chạy nền cả file này; bên trong mọi lệnh chạy foreground
  LOCK="/Users/hbm/Claude/Projects/Make Video/.heavy-lock"
  mkdir "$LOCK" 2>/dev/null || { cat "$LOCK/info"; exit 1; }
  trap 'rm -rf "$LOCK"' EXIT
  printf 'agent: claude\npid: %s\nlệnh: %s\njob: %s\nbắt đầu: %s\n' "$$" "<lệnh>" "<slug>" "$(date '+%F %T')" > "$LOCK/info"
  <lệnh nặng>          # foreground, KHÔNG có `&`
  ```
- `pid` trong `info` là PID của wrapper: kiểm còn sống bằng `ps -p <pid>`.
- Khoá cũ hơn 2 giờ mà `ps -p <pid>` không còn tiến trình → báo user, không tự xoá.
- `ps aux | grep -iE 'mflux|omnivoice|ace-step|remotion (render|still)'` chỉ là kiểm phụ, không thay khoá.

### Quy trình Codex lên plan → Claude làm → Codex review và nghiệm thu
Khi user giao theo cách này, làm đúng skill `plan-implement-review`. Tóm tắt: Codex rà yêu cầu + viết plan vào
`docs/NN-<TEN>.md` trên nhánh `claude/<tên>` → user duyệt plan theo SHA → Claude code + kiểm tra → Codex review (bảng lỗi
R#, chỉ Codex đóng lỗi) → Claude sửa + kiểm lại → Codex nghiệm thu theo bảng NT-#. ĐẠT nghiệm thu chưa phải được merge / push.

Ba ngoại lệ so với quy tắc trên, **chỉ áp dụng cho việc user đã giao theo quy trình này** (lời gốc ghi ở mục 1
`docs/NN`), và chỉ có hiệu lực khi dòng "User duyệt cơ chế" dưới đây có ngày + lời gốc:
1. Codex tạo worktree `../MakeVideo-<tên>` và nhánh `claude/<tên>` (tiền tố `claude/` vì Claude giữ code).
2. Codex được sửa và commit **chỉ** `docs/NN-<TEN>.md` và dòng N# của chính việc đó trong `docs/QUESTIONS.md` trên nhánh
   này. Không sửa code, skill, script, README, `plan.md`.
3. Agent đang giữ lượt được **commit local** trên nhánh `claude/<tên>` ở cuối lượt, chỉ gồm file trong phạm vi lượt
   được giao (Claude: theo plan đã duyệt; Codex: như mục 2). Không commit lên `main`, không merge, không push.

User duyệt cơ chế: ĐÃ DUYỆT 2026-12-13 · lời gốc: user chọn "Duyệt cả 3 (Recommended)" cho câu hỏi "Cơ chế làm chung
Claude Code + Codex đang ở trạng thái CHƯA DUYỆT. Bạn có duyệt cả 3 ngoại lệ không: (a) Codex tạo worktree và nhánh
claude/<tên>; (b) Codex chỉ sửa và commit docs/NN cùng dòng N# của việc đó; (c) agent đang giữ lượt được commit local
trên nhánh đó (không commit main, không merge, không push)?" · nguồn: chat với Claude Code (hộp câu hỏi AskUserQuestion),
phiên setup quy trình làm chung Make Video, 2026-12-13.

Khi chưa duyệt, hai agent làm theo quy tắc thường: hỏi user trước mỗi commit, Codex ghi plan / review vào file riêng trên
nhánh `codex/*` hoặc gửi qua khối dán sẵn.
Cách ghi duyệt: chỉ ghi khi user duyệt **rõ cả ba ngoại lệ** trong chat (duyệt một phần, hoặc câu chung "ok làm đi"
không đủ — hỏi lại). Agent được user giao cập nhật AGENTS.md thay dòng trên bằng: ngày, lời gốc nguyên văn của user,
nguồn (chat với Claude Code / Codex, phiên nào). Không tự suy ra duyệt từ việc user giao việc theo quy trình. Nếu lời
duyệt bị gỡ, đổi dòng này về CHƯA DUYỆT.

**Skills dùng chung**: nguồn duy nhất `.claude/skills/<tên>/SKILL.md`; `.agents/skills` là symlink tương đối
(`../.claude/skills`) cho Codex. Thêm/sửa skill chỉ sửa trong `.claude/skills/`. Không tạo bản chép thứ hai. Đồng bộ
"tự nhập từ Claude" của Codex desktop phải TẮT (`external-agent-import-sync-enabled = false` trong `~/.codex/config.toml`)
để nó không chép đè AGENTS.md / skills. Kiểm: `grep -n external-agent-import-sync-enabled ~/.codex/config.toml`.

## HANDOFF phiên (chống mất ngữ cảnh khi compact)
- Phiên sửa file, chạy bước nặng hoặc lệnh đổi trạng thái thì giữ một file HANDOFF. Đọc [mẫu HANDOFF](docs/HANDOFF-TEMPLATE.md)
  trước lần ghi đầu. Viết đè toàn bộ, tối đa 70 dòng.
- Ghi ở cuối mỗi lượt có mốc: chốt thông tin plan, nhận lời user duyệt (plan, giọng, still), xong một bước quy trình,
  bật/tắt tiến trình nền (giọng, mflux, nhạc, render, Remotion studio), commit, tạo/gỡ worktree, hoặc chạy kiểm tra bản cuối.
  Phiên chỉ đọc/hỏi đáp có thể bỏ qua.
- Claude Code ghi đúng đường dẫn tuyệt đối mà hook SessionStart báo: `<thư mục mở phiên>/.claude/handoff/<session_id>.md`.
  Dùng đường dẫn đó dù sửa ở worktree nào và ghi worktree đang làm vào mục Môi trường.
- Codex dùng `.claude/handoff/codex-<tên-nhánh>.md` tại gốc worktree đang làm, thay dấu `/` trong tên nhánh bằng `-`.
- Sau compact hoặc mở lại phiên, đọc HANDOFF của mình trước khi làm tiếp. Đối chiếu nhánh ở dòng đầu với nhánh hiện tại
  và kiểm thời điểm ghi. Lệch nhánh thì coi file là cũ và báo user. Thiếu file thì đọc `README.md` mục
  «▶ Trạng thái hiện tại», dòng `Trạng thái:` trong `plan.md` của job đang làm và `git log -5`.
- HANDOFF nằm ngoài Git, là nháp riêng của phiên; tiến độ chính thức vẫn ghi vào README (chung) và `plan.md` (từng video).
  Không ghi mật khẩu, token, khoá `.env`, giọng mẫu hay dữ liệu cá nhân của user.
- Compact tay dùng `/compact`. Nếu vài lượt gần nhất có quyết định chưa ghi, bảo agent «ghi handoff» trước rồi mới compact.

### Compact instructions

Giữ trong bản tóm tắt: project và slug job đang làm, trạng thái duyệt plan, bước quy trình đang làm và bước kế tiếp,
tiến trình nền đang chạy (lệnh, PID, file log) và khoá bước nặng nếu đang giữ, nhánh, worktree, cổng Studio, commit cuối,
danh sách file chưa commit, lời user duyệt nguyên văn, N# đang mở, docs/NN và bước plan-implement-review nếu có,
kết quả kiểm tra cuối (lint, still, ffprobe, LUFS, khung hình đã xem) và đường dẫn HANDOFF của phiên.
