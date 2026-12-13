# Make Video — video TikTok dựng bằng AI

Người dùng viết plan cho từng video, Claude kiểm và chốt thông tin, rồi dựng cảnh, lồng giọng,
ghép thành `final.mp4` 9:16. Người dùng tự đăng. Claude không đăng, không upload video lên đâu.

Repo chia 2 project, mỗi project có `CLAUDE.md` riêng (spec giọng, logo, độ dài, nguồn) đọc kèm file này:
- `tai-chinh-hq/`: tin tức, tài chính, đời sống ở Hàn Quốc (GME/E9pay, Manila cá cược, cần sa jjimjilbang).
- `vikof-facebook/`: video có logo VIKOF Mobile, giọng clone của người dùng (gói mạng Hàn Quốc).
File này giữ phần chung: quy trình, chuẩn video, kiểm tra, quy ước. Spec project khác file này thì theo spec project.
Không rõ video thuộc project nào thì hỏi người dùng trước khi tạo job.

Repo cũ `/Users/hbm/Claude/Projects/whiteboard-video` (gọi tắt `WV`) giữ model và công cụ local: giọng clone OmniVoice,
mlx-whisper, sinh ảnh mflux, nhạc ACE-Step. Repo này gọi sang bằng `WV/.venv/bin/python`, không chép model, không sửa code `WV`.

## Quy trình mỗi video
1. **Plan**: người dùng tạo `<project>/jobs/<slug>/plan.md` từ `<project>/templates/plan.md` (hoặc dán nội dung, Claude tạo file).
   `<slug>` dạng `yyyy-mm-dd-ten-ngan`, không dấu.
2. **Chốt thông tin**: Claude đọc plan, kiểm số liệu/nguồn nếu có, chỉ ra chỗ thiếu hoặc mơ hồ, hỏi từng điểm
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
- Trích khung hình đầu, giữa, cuối và ở vài mốc phụ đề; xem bằng Read để kiểm chữ, dấu, vùng an toàn.
- Phụ đề khớp tiếng (so `words.json`), không chữ nào tràn khung.

## Cấu trúc
```
chung/                   dùng chung mọi project
  bron/                  logo, font, màu (vikof-mobile/, tai-chinh-hq/, fonts/)
  source/                footage, ảnh dùng lại
  nhac_nen/              nhạc nền
  video_mau/             video mẫu tham khảo
  templates/plan.md      mẫu plan gốc
  research/              ý tưởng, tin hot
  thu-giong/             thử giọng clone
tai-chinh-hq/            CLAUDE.md, templates/plan.md, jobs/<slug>/
vikof-facebook/          CLAUDE.md, templates/plan.md, jobs/<slug>/
  jobs/<slug>/           plan.md, kich-ban.txt, giong/, assets/, final.mp4, bia.jpg  (không commit)
remotion/                project Remotion chung; src/chung, src/tai-chinh-hq, src/vikof-facebook
                         (node_modules, public/ không commit)
.claude/skills/          skill dùng chung (giong-toi, doc-tu-dac-biet, hyperframes*, shot-director, still-to-film...)
```

## Quy ước
- Trả lời, comment, log bằng tiếng Việt.
- Bước nặng (giọng, sinh ảnh, render) chạy nền; không chạy hai bước nặng cùng lúc (M1 Pro 32 GB).
- Không gửi giọng mẫu, `voice.wav` hay ảnh mặt người dùng ra dịch vụ ngoài. Ưu tiên công cụ local; dịch vụ trả phí
  (HeyGen, Kling, Veo…) chỉ dùng khi người dùng đồng ý cho từng video.
- Nhạc, ảnh, footage bên ngoài phải rõ nguồn và được phép dùng; ghi nguồn vào `plan.md`.
