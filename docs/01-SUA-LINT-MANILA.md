# 01 · Sửa lỗi lint Manila

> Quy trình: skill `plan-implement-review`. Nhánh `claude/sua-lint-manila` · worktree `../MakeVideo-sua-lint-manila`.
> Agent nhận lượt: đọc mục 0 trước, cập nhật mục 0 cuối lượt.
> Giữ nguyên dòng tiêu đề `## 2. Kế hoạch (Codex)` và `## 3. Duyệt plan (user)`: script `so-muc-2.sh` dựa vào chúng.
> File này cho việc code / quy trình. Nội dung và trạng thái video nằm ở `plan.md` của job (chỉ dẫn link, không chép).

## 0. Trạng thái

| Bước hiện tại | Lượt | SHA code / đầu vào đang xét | Người giữ lượt | Việc tiếp theo |
| --- | --- | --- | --- | --- |
| 9 · Đã merge + push | 1 | merge fast-forward `a0752b0` vào `main` | — | Đã đóng việc |

SHA gốc (`git merge-base main HEAD`) · `83891f1c36f00b52d8f07cce62e714e69ae0894b`. SHA plan đã duyệt · `8deb56712054a151f7b4ebf967daa2e4a3ffa1b7` (2026-12-13).

Job liên quan · [plan.md của Manila](../../Make%20Video/tai-chinh-hq/jobs/2026-12-12-manila-ca-cuoc/plan.md). Đang giữ · không.

Kiểm gốc ở main · `npm run lint` tái hiện đúng 1 lỗi ESLint tại Manila.tsx:651:19 và 0 cảnh báo. Lệnh dừng trước tsc, nên chạy riêng `./node_modules/.bin/tsc --noEmit`, đạt 0 lỗi.

Câu hỏi N# · không có.

Môi trường · Worktree đã nối `remotion/node_modules` và public của Manila, Cần Sa, Gói Mạng về main. Hai symlink bổ sung giải quyết import JSON tĩnh của Remotion Root và bộ lint toàn dự án. Still thử `ManilaCaCuoc:0` xuất thành công bằng `npx --no-install remotion still ManilaCaCuoc ../out/01/codex/baseline/ManilaCaCuoc-0.png --frame=0 --log=warn` từ `remotion/` của worktree tại SHA gốc. Codex đã mở ảnh, thấy hook và phụ đề đầy đủ.

## 1. Yêu cầu

**Lời gốc user (2026-12-13)**

> "Sửa theo quy trình (Recommended)" — Mở docs/01 cho việc này: Codex viết plan và chọn still Manila cần so sánh,
> bạn duyệt, Claude sửa trên nhánh claude/sua-lint-manila, Codex review. Không làm đổi hình video Manila đã xuất.

**Codex rà yêu cầu**

- Đã đối chiếu AGENTS.md gốc, spec tài chính, skill, job plan, mã nguồn và dữ liệu mốc cảnh/phụ đề. `final.mp4` đã có.
- `Manila.tsx:651` gọi `useSp` trong `MOC_TL.map` của S14. Hook đọc frame cục bộ của Sequence và fps rồi tính spring. Các S2–S13 và S15–S17 có thêm lời gọi trực tiếp hoặc qua thành phần con. S1 là khung đối chứng đã xuất thử.
- ID bìa thực tế là `ManilaBia`. Bìa không chạy S14 hay `useSp`, nên nằm ngoài danh sách still bắt buộc với phạm vi sửa dưới đây.
- Không có N# cần ghi. Cổng duyệt mục 3 áp dụng trước khi triển khai.

## 2. Kế hoạch (Codex)

**Phạm vi** · Sửa lỗi `react-hooks/rules-of-hooks` ở S14 trong `remotion/src/tai-chinh-hq/manila/Manila.tsx`. Dùng `frame` cục bộ đang có ở đầu S14 và lấy `fps` bằng `useVideoConfig()` ở cấp cao nhất của S14. Trong callback chỉ gọi `spring` với `frame - (blk(14, k) - 4)`, fps hiện tại và damping 16, tương đương cấu hình đang dùng. Giữ nguyên thứ tự hàng, bố cục và style. Rà diff để bảo đảm logic spring của các cảnh khác giữ nguyên.

**Ngoài phạm vi** · Thay đổi trợ giúp dùng chung, caption, giọng, asset, nội dung, timing, bìa, dependency và cấu hình lint. Render hoặc ghi lại `final.mp4` chỉ khi user giao riêng. Claude cập nhật tiến độ README và file này theo skill khi bàn giao.

**Quyết định đã chốt** · “Không làm đổi hình video Manila đã xuất.” Đo bằng ảnh PNG gốc và ảnh sau sửa tại cùng frame, với cùng môi trường render. Nếu giải pháp cần đụng đường chạy của bìa hoặc mở rộng phạm vi, dừng và đề nghị duyệt lại plan.

| Loại | Chi tiết |
| --- | --- |
| File và composition | `Manila.tsx`, S14 của `ManilaCaCuoc` |
| Thành phần dùng chung, skill, script | Không có thay đổi |
| `package.json` và `package-lock.json` | Không đổi |
| Dữ liệu job và bước nặng | Chỉ đọc asset qua symlink. Xuất still không cần khóa. |
| Dịch vụ ngoài | Không dùng dịch vụ để xử lý hoặc gửi asset. |

**Rủi ro và cách chặn** · Dùng frame toàn composition thay frame trong Sequence hoặc bỏ độ lệch −4 sẽ đổi thời điểm hiện hàng. So từng hàng S14 trong lúc spring đang chuyển động, và so các cảnh còn lại sau khi lời gọi trễ nhất đã bắt đầu. Đối chiếu pixel để phát hiện chênh lệch nhỏ mà SSIM có thể làm tròn.

**Kiểm tra và nghiệm thu**

| Mã | Thử gì | Đạt khi |
| --- | --- | --- |
| NT-1 | Từ `remotion/`, chạy `npm run lint` | Mã thoát 0, ESLint 0 lỗi, TypeScript 0 lỗi. Claude và Codex ghi SHA đã kiểm. |
| NT-2 | 19 still theo bảng bên dưới, trước và sau sửa | 19/19 ảnh cùng kích thước và pixel RGB giống hệt. SSIM từng cặp `All:1.000000` và kết quả băm pixel RGB khớp. Mở ảnh để kiểm nội dung, dấu và vùng an toàn theo ảnh gốc. |
| NT-3 | Đối chiếu diff và video đã xuất | Diff sản phẩm chỉ thuộc S14. Đường chạy của `ManilaBia` giữ nguyên. `final.mp4` có SHA-256 giống trước lượt triển khai. (c) bỏ qua vì không render video. |

| Cảnh | Still bắt buộc | Đường chạy được đối chiếu |
| --- | --- | --- |
| 1 | ManilaCaCuoc:0 | Hook và khung đối chứng |
| 2 | ManilaCaCuoc:322 | Hai lời gọi S2, gồm nhãn trễ |
| 3 | ManilaCaCuoc:482 | Spring S3 và opacity đồ thị |
| 4 | ManilaCaCuoc:760 | Ba spring S4 |
| 5 | ManilaCaCuoc:917 | Ba `CauHoi` |
| 6 | ManilaCaCuoc:1146 | Hồ sơ và bốn `DongThe` |
| 7 | ManilaCaCuoc:1330 | `SoDo` và thẻ Manila |
| 8 | ManilaCaCuoc:1573 | Ba `TinNhan`, tổng số và nhãn trễ |
| 9 | ManilaCaCuoc:1755 | Hoa hồng và lớp opacity trễ |
| 10 | ManilaCaCuoc:2077 | Ba spring S10 |
| 11 | ManilaCaCuoc:2250 | `SoDo` truy vết |
| 12 | ManilaCaCuoc:2390 | Hộ chiếu, dấu và `SoDo` |
| 13 | ManilaCaCuoc:2512 | Hai spring tài sản |
| 14 | ManilaCaCuoc:2628, ManilaCaCuoc:2725, ManilaCaCuoc:2804, ManilaCaCuoc:2856 | Từng hàng timeline ở frame thứ 6 sau khi spring hàng đó bắt đầu |
| 15 | ManilaCaCuoc:3067 | Hai `CauHoi` và dấu |
| 16 | ManilaCaCuoc:3312 | Tiêu đề và hai `Muc` |
| 17 | ManilaCaCuoc:3447 | Kết và thẻ nguồn |

Các mốc tính từ `moc-nghe.json` và `phu-de.json` ở 30 fps. Danh sách chỉ dùng frame tuyệt đối của composition.

**Cách chạy** · Claude xuất baseline trước khi chỉnh code, ở cây code tương đương SHA gốc. Mỗi agent lưu ảnh riêng để đối chiếu đúng SHA. Khi review, Codex có thể xuất baseline còn thiếu từ main nếu cây sản phẩm vẫn khớp SHA gốc, hoặc từ checkout chỉ đọc đúng SHA gốc. Từ `remotion/`, thay FRAME và AGENT trong lệnh sau theo bảng.

```bash
npx --no-install remotion still ManilaCaCuoc "../out/01/AGENT/baseline/ManilaCaCuoc-FRAME.png" --frame=FRAME
npx --no-install remotion still ManilaCaCuoc "../out/01/AGENT/ManilaCaCuoc-FRAME.png" --frame=FRAME
```

Cho mỗi cặp, đặt `BEFORE` và `AFTER` trỏ đúng ảnh. Ghi kết quả SSIM và băm pixel. Tạo ảnh sau tại SHA code bàn giao, dùng cùng asset, font, Chromium và cài đặt render. Codex tái xuất ảnh ở SHA review và đối chiếu với cả baseline lẫn ảnh Claude.

```bash
ffmpeg -i "$BEFORE" -i "$AFTER" -lavfi ssim -f null -
ffmpeg -v error -i "$BEFORE" -pix_fmt rgb24 -f hash -hash sha256 -
ffmpeg -v error -i "$AFTER" -pix_fmt rgb24 -f hash -hash sha256 -
shasum -a 256 "/Users/hbm/Claude/Projects/Make Video/tai-chinh-hq/jobs/2026-12-12-manila-ca-cuoc/final.mp4"
```

**Điểm dừng** · Chờ user duyệt SHA plan. Sau triển khai, Claude ghi kết quả kiểm và SHA code vào mục 4, bàn giao cho Codex review. Nếu SSIM hoặc băm pixel khác baseline, ghi frame và bằng chứng, giữ trạng thái chưa đạt để điều tra.

## 3. Duyệt plan (user)
- Ngày: 2026-12-13 · **SHA plan được duyệt**: `8deb56712054a151f7b4ebf967daa2e4a3ffa1b7` · Lời gốc (user chọn trong hộp câu hỏi của Claude Code):
  > "Duyệt SHA 8deb567 (Recommended)" — cho câu hỏi "Duyệt plan docs/01-SUA-LINT-MANILA.md tại SHA 8deb56712054a151f7b4ebf967daa2e4a3ffa1b7? …"
- Điều chỉnh khi duyệt: không.
- Plan đổi sau khi duyệt → thêm dòng duyệt lại với SHA mới (không sửa dòng cũ).

## 4. Các lượt

### Lượt 1 · Claude bàn giao · SHA code đã kiểm @6bda3905eb62758dfffcce3054fb61ed44c9ad86
- Đã làm: `Manila.tsx` S14 — thêm `const { fps } = useVideoConfig();` ở đầu S14 (dòng 646); trong `MOC_TL.map` thay
  `useSp(blk(14, k) - 4)` bằng `spring({ frame: frame - (blk(14, k) - 4), fps, config: { damping: 16 } })` (dòng 652–653).
  `useSp` (dòng 64) chỉ gồm `useCurrentFrame()` + `useVideoConfig()` + đúng lời gọi `spring` này, và `frame` ở S14 là
  frame cục bộ của cùng Sequence → kết quả tương đương. Không đổi file khác ngoài doc này và README.
- Kiểm tra:
  - (a) NT-1 · `cd remotion && npm run lint` @6bda390 → thoát 0; ESLint 0 lỗi, tsc 0 lỗi → **đạt**.
  - (b) NT-2 · baseline xuất @5c6f283 (code `remotion/` = SHA gốc 83891f1, kiểm bằng `git diff --quiet 83891f1 HEAD -- remotion`)
    vào `out/01/claude/baseline/`; ảnh sau sửa @6bda390 vào `out/01/claude/`. Cả 20 khung trong bảng
    (0, 322, 482, 760, 917, 1146, 1330, 1573, 1755, 2077, 2250, 2390, 2512, 2628, 2725, 2804, 2856, 3067, 3312, 3447):
    1080x1920, SSIM `All:1.000000`, băm `ffmpeg -pix_fmt rgb24 -f hash -hash sha256` trước = sau → **đạt 20/20**.
    Đã mở ảnh 2725 và 2856: hàng S14 đang giữa chuyển động (mờ, lệch), dấu tiếng Việt đúng, chữ trong vùng an toàn.
  - NT-3 · `git diff 83891f1 6bda390 -- remotion` chỉ đổi 2 chỗ trong S14 (dòng 646, 652–653). `ManilaBia`
    (dòng 819–850) không dùng S14 / `MOC_TL` / `useSp`. `shasum -a 256 final.mp4` trước và sau =
    `245ccf819ff97802264b720801d3fbc46889b07082e11135ce5c36d19a0f00d1` → **đạt**.
  - (c) bỏ qua — plan không render `final.mp4`.
- Bước nặng / khoá: không (chỉ xuất still).
- README trạng thái: đã cập nhật trên nhánh, cùng commit bàn giao.
- Đề nghị đổi plan: NT-2 ghi "19 still" nhưng bảng liệt kê 20 khung (cảnh 1–13: 13, cảnh 14: 4, cảnh 15–17: 3). Claude chạy
  đủ 20 khung. Đề nghị Codex sửa chữ "19" thành "20" khi tiện (không đổi phạm vi, đã chạy siêu tập).
- Còn dở: không.

### Lượt 1 · Codex review · SHA đầu vào và chạy kiểm @`92730169047ae61e96ec9df6eaac88b80ee7059f`

- Diff đã xem: `git diff 83891f1..9273016`. Diff `6bda390..9273016 -- remotion` rỗng. Thay đổi sản phẩm chỉ nằm ở S14. Hook đọc fps ở cấp component và callback tính spring với frame cục bộ cùng độ lệch, fps và damping như `useSp` cũ.
- `bash .claude/skills/plan-implement-review/so-muc-2.sh 8deb56712054a151f7b4ebf967daa2e4a3ffa1b7 docs/01-SUA-LINT-MANILA.md` thoát 0.
- (a) Từ `remotion/`, `npm run lint` thoát 0. ESLint và TypeScript đều 0 lỗi.
- (b) Từ `remotion/`, với FRAME theo bảng, chạy `npx --no-install remotion still ManilaCaCuoc ../out/01/codex/review-9273016/ManilaCaCuoc-FRAME.png --frame=FRAME --log=error`. Xuất độc lập 20/20, 1080×1920. Với từng ảnh, dùng `ffmpeg -i REF -i OUT -lavfi ssim -f null -` và `ffmpeg -v error -i IMG -pix_fmt rgb24 -f hash -hash sha256 -`. SSIM và băm khớp 20/20 so baseline và 20/20 so ảnh Claude. [Bảng đối chiếu](../out/01/codex/review-9273016/doi-chieu.tsv) nằm trong thư mục out ngoài Git.
- Codex mở tổng quan đủ 20 ảnh và xem bốn ảnh S14 ở kích thước gốc (2628, 2725, 2804, 2856). Những hàng timeline và phụ đề khớp baseline.
- (c) Bỏ qua vì lượt này chỉ xuất still. SHA-256 của `final.mp4` khớp bản ghi trước triển khai.
- Ghi chú NT-2: dòng mô tả ghi 19 still nhưng bảng có 20 frame. Codex kiểm đủ 20 theo bảng và giữ nội dung mục 2 tại SHA đã duyệt.
- Lỗi mới: không có. Lỗi ĐÃ SỬA / KHÔNG SỬA cần xử lý: không có. Việc cần Claude làm: không có. Chuyển bước 8.

## 5. Bảng lỗi review

| Mã | Mức | File:dòng | Mô tả + cách tái hiện | Trạng thái | Ghi chú lượt |
| --- | --- | --- | --- | --- | --- |
| — | — | — | Không phát hiện lỗi review | — | Lượt 1 |

Trạng thái: MỞ · ĐÃ SỬA (commit, kiểm) · KHÔNG SỬA (lý do) · ĐÓNG (chỉ Codex) · HOÃN (user, ngày, lời gốc — chỉ NÊN SỬA; CHẶN chỉ kết thúc bằng ĐÓNG) · CẦN USER (N#)

## 6. Nghiệm thu (Codex) · @`92730169047ae61e96ec9df6eaac88b80ee7059f`

| Mã | Kết quả | Bằng chứng |
| --- | --- | --- |
| NT-1 | ĐẠT | `npm run lint` trả 0 tại SHA nghiệm thu, ESLint và TypeScript 0 lỗi. |
| NT-2 | ĐẠT | Tự xuất 20/20 frame trong bảng. Mỗi ảnh 1080×1920, SSIM `All:1.000000` và băm RGB24 khớp cả baseline lẫn ảnh Claude. |
| NT-3 | ĐẠT | Diff sản phẩm chỉ đổi S14, đường chạy `ManilaBia` ngoài diff. `shasum -a 256` của `final.mp4` khớp bản ghi trước triển khai: `245ccf819ff97802264b720801d3fbc46889b07082e11135ce5c36d19a0f00d1`. |

README đã cập nhật trên nhánh. Job plan vẫn ghi `Đang giữ: không`. Không có N# của việc này và không phát sinh lỗi review. Kiểm (c) bỏ qua vì không render video.

**Kết luận: ĐẠT.** Chờ user quyết merge / push.

## 7. Sau nghiệm thu (user)

- Ngày 2026-12-13 · lời gốc (user chọn trong hộp câu hỏi của Claude Code): merge "Merge fast-forward (Recommended)" ·
  push "Push main (Recommended)" · dọn "Gỡ worktree (Recommended)" (không chọn xoá nhánh, không chọn chép ảnh still).
- Merge: `git merge --ff-only claude/sua-lint-manila` tại `Make Video/` → `main` = `a0752b0` (trước đó `83891f1`,
  `origin/main` không có commit mới). Chạy lại trên `main` @a0752b0: `cd remotion && npm run lint` → thoát 0 (ESLint 0, tsc 0).
- Push: `main` lên `origin` cùng commit ghi mục này (SHA trong báo cáo cuối của Claude).
- Dọn: gỡ worktree `../MakeVideo-sua-lint-manila` (xoá symlink trước, rồi `git worktree remove`); ảnh still trong
  `out/01/` của worktree mất theo, kết quả đã ghi ở mục 4 và 6. Giữ nhánh `claude/sua-lint-manila` (user không chọn xoá;
  đã nằm trong `main`). Không có Studio hay khoá bước nặng nào đang mở. `final.mp4` không đổi.
