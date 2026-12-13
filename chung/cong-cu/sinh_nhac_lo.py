"""Sinh nhạc nền không lời theo lô bằng ACE-Step 1.5 turbo (MIT), nạp model một lần.

Chạy trong môi trường của ACE-Step (repo WV):
  cd /Users/hbm/Claude/Projects/whiteboard-video/models/ACE-Step-1.5 && \
  uv run python "/Users/hbm/Claude/Projects/Make Video/chung/cong-cu/sinh_nhac_lo.py" [ten-bai ...]

Không truyền tên thì sinh tất cả bài trong DANH_SACH còn thiếu file. Bài đã có file thì bỏ qua.
Kết quả: chung/nhac_nen/ace-step/<mood>/<ten>.wav và dòng mới trong danh-muc.csv.
Muốn thêm bài: thêm một dòng vào DANH_SACH (caption tiếng Anh mô tả nhạc, luôn có "instrumental").
"""
import csv
import shutil
import sys
import time
from pathlib import Path

from acestep.handler import AceStepHandler
from acestep.inference import GenerationConfig, GenerationParams, generate_music

GOC = Path("/Users/hbm/Claude/Projects/Make Video/chung/nhac_nen/ace-step")
DANH_MUC = GOC / "danh-muc.csv"

# (mood, tên, giây, bpm, seed, caption)
DANH_SACH = [
    ("noel-vui", "noel-chuong-pop-vui", 60, 118, 41,
     "cheerful Christmas pop instrumental, jingle bells, sleigh bells, glockenspiel, pizzicato strings, bouncy bass, "
     "playful comedic holiday advertising background music"),
    ("noel-vui", "noel-ukulele-tinh-nghich", 60, 105, 42,
     "playful Christmas instrumental, ukulele, jingle bells, celesta, light claps, whimsical funny holiday mood, "
     "tiktok background music"),
    ("lofi-vui", "lofi-ukulele-tung-tang", 60, 100, 21,
     "playful upbeat lo-fi pop instrumental, plucky ukulele, light claps, bouncy bass, cheerful, tiktok background music"),
    ("lofi-vui", "lofi-piano-am", 60, 85, 22,
     "warm lo-fi hip hop instrumental, soft rhodes piano, vinyl crackle, mellow drums, cozy, background music"),
    ("upbeat-quang-cao", "upbeat-pop-sang", 45, 120, 31,
     "bright upbeat pop instrumental, punchy drums, synth plucks, claps, energetic, commercial advertising background"),
    ("upbeat-quang-cao", "funk-vui-nhon", 45, 110, 32,
     "funky groovy instrumental, slap bass, wah guitar, tight drums, fun, confident, product advert background"),
    ("hai-huoc-pha-an", "pha-an-pizzicato", 60, 104, 41,
     "playful comedic detective instrumental, sneaky pizzicato strings, plucky bass, light snaps and woodblock, mischievous"),
    ("tin-tuc-trung-tinh", "tin-tuc-synth-deu", 120, 96, 51,
     "neutral modern news background instrumental, steady soft synth pulse, light percussion, clean, informative, no melody hooks"),
    ("tin-tuc-trung-tinh", "tin-tuc-tai-chinh", 120, 100, 52,
     "corporate financial news instrumental, subtle piano arpeggios, soft strings, light electronic beat, trustworthy, calm"),
    ("cang-thang-dieu-tra", "dieu-tra-tram", 120, 90, 61,
     "dark investigative documentary instrumental, low pulsing synth bass, ticking clock percussion, tense ambient pads"),
    ("cam-xuc-nhe", "cam-xuc-piano", 60, 72, 71,
     "gentle emotional piano instrumental, soft strings, hopeful, warm, slow, background music"),
    ("kpop-hien-dai", "kpop-khong-loi", 60, 118, 81,
     "modern k-pop style instrumental, glossy synths, punchy trap drums, catchy synth lead, bright, no vocals"),
    ("ngan-intro-outro", "jingle-ngan-vui", 12, 120, 91,
     "short cheerful jingle instrumental, xylophone and claps, bright ending hit, logo sting"),
    ("ngan-intro-outro", "sting-tin-tuc", 10, 100, 92,
     "short news intro sting instrumental, bold synth brass hit, rising whoosh, dramatic, broadcast opener"),
]


def main() -> None:
    chon = set(sys.argv[1:])
    viec = [d for d in DANH_SACH if (not chon or d[1] in chon) and not (GOC / d[0] / f"{d[1]}.wav").exists()]
    if not viec:
        print("Không còn bài nào cần sinh.")
        return

    t0 = time.time()
    dit = AceStepHandler()
    status, ok = dit.initialize_service(project_root=str(Path.cwd()), config_path="acestep-v15-turbo", device="auto")
    print(f"Nạp model: {time.time() - t0:.0f}s — {status}", flush=True)
    if not ok:
        sys.exit(1)

    moi = not DANH_MUC.exists()
    with DANH_MUC.open("a", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        if moi:
            w.writerow(["duong_dan", "mood", "thoi_luong_giay", "bpm", "seed", "caption", "nguon", "giay_phep"])
        for mood, ten, giay, bpm, seed, caption in viec:
            thu_muc = GOC / mood
            tam = thu_muc / "_tam"
            thu_muc.mkdir(parents=True, exist_ok=True)
            params = GenerationParams(
                task_type="text2music", caption=caption, lyrics="[Instrumental]", instrumental=True,
                duration=giay, bpm=bpm, seed=seed, inference_steps=8, shift=3.0, infer_method="ode",
                thinking=False, use_cot_metas=False, use_cot_caption=False, use_cot_language=False,
            )
            cfg = GenerationConfig(batch_size=1, use_random_seed=False, audio_format="wav")
            t1 = time.time()
            kq = generate_music(dit, None, params, cfg, save_dir=str(tam))
            if not kq.success:
                print(f"Lỗi {ten}: {kq.error}", flush=True)
                continue
            dich = thu_muc / f"{ten}.wav"
            shutil.move(kq.audios[0]["path"], dich)
            shutil.rmtree(tam, ignore_errors=True)
            w.writerow([str(dich.relative_to(GOC)), mood, giay, bpm, seed, caption,
                        "tự sinh ACE-Step 1.5 turbo (local)", "MIT (model), nhạc tự sinh"])
            fh.flush()
            print(f"Xong {ten}: {time.time() - t1:.0f}s → {dich}", flush=True)


if __name__ == "__main__":
    main()
