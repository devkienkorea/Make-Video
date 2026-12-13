"""Làm mượt chỗ nối câu của voice.wav do OmniVoice (đọc từng câu rồi ghép).

Lỗi gốc: mỗi câu bị cắt cụt (đang ở ~-26 dB rơi thẳng xuống im lặng số -180 dB), câu sau bật lên đột ngột
→ nghe tiếng "bíp/tách" nhẹ như lấy hơi, và khoảng im lặng chết làm các câu rời rạc (người dùng báo 2026-12-13).

Script:
- tìm các đoạn im lặng số (mẫu = 0) dài >= --min-run (chỗ ghép câu);
- vuốt nhỏ dần --fade-out giây trước đoạn im, vuốt lên --fade-in giây sau đoạn im (bỏ tiếng tách);
- đoạn im ngắn hơn --giu-tu (khoảng nghỉ cố ý, vd chèn bằng chen_lang.py) thì rút còn --max-lang giây;
- dời mốc words.json và mọi captions*.json theo.
Bản trước khi xử lý lưu thành voice-truoc-noi.wav (chỉ lần đầu).
Chạy bằng Python có numpy + soundfile (vd WV/.venv/bin/python):
  noi_cau.py <thư mục giong> [--max-lang 0.2] [--giu-tu 0.6]
"""
import argparse
import json
import shutil
from pathlib import Path

import numpy as np
import soundfile as sf


def zero_runs(a, sr, min_run):
    z = np.abs(a) < 1e-7
    runs, i, n = [], 0, len(a)
    while i < n:
        if z[i]:
            j = i
            while j < n and z[j]:
                j += 1
            if (j - i) / sr >= min_run and i > 0 and j < n:
                runs.append((i, j))
            i = j
        else:
            i += 1
    return runs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("giong")
    ap.add_argument("--min-run", type=float, default=0.08)
    ap.add_argument("--fade-out", type=float, default=0.06)
    ap.add_argument("--fade-in", type=float, default=0.012)
    ap.add_argument("--max-lang", type=float, default=0.2)
    ap.add_argument("--giu-tu", type=float, default=0.6)
    a = ap.parse_args()
    d = Path(a.giong)
    voice = d / "voice.wav"
    if not (d / "voice-truoc-noi.wav").exists():
        shutil.copy(voice, d / "voice-truoc-noi.wav")
    x, sr = sf.read(d / "voice-truoc-noi.wav")
    x = x.copy()
    runs = zero_runs(x, sr, a.min_run)
    fo, fi = int(a.fade_out * sr), int(a.fade_in * sr)
    keep = int(a.max_lang * sr)
    cuts = []  # (vị trí mẫu gốc bắt đầu bỏ, số mẫu bỏ)
    for s, e in runs:
        x[max(0, s - fo):s] *= np.linspace(1, 0, min(fo, s)) ** 2
        x[e:e + fi] *= np.linspace(0, 1, len(x[e:e + fi]))
        if (e - s) < a.giu_tu * sr and (e - s) > keep:
            cuts.append((s + keep // 2, (e - s) - keep))
    out, prev = [], 0
    for c, n in cuts:
        out.append(x[prev:c])
        prev = c + n
    out.append(x[prev:])
    y = np.concatenate(out)
    sf.write(voice, y, sr, subtype="PCM_16")

    def shift(t):
        return t - sum(n for c, n in cuts if c / sr < t) / sr

    raw = json.loads((d / "words.json").read_text())
    words = raw["words"] if isinstance(raw, dict) else raw
    for w in words:
        w["start"], w["end"] = round(shift(w["start"]), 3), round(shift(w["end"]), 3)
    (d / "words.json").write_text(json.dumps(raw, ensure_ascii=False, indent=1))
    for cf in d.glob("captions*.json"):
        caps = json.loads(cf.read_text())
        for c in caps:
            for k in ("startMs", "endMs", "timestampMs"):
                c[k] = round(shift(c[k] / 1000) * 1000)
        cf.write_text(json.dumps(caps, ensure_ascii=False, indent=1))
    print(f"{len(runs)} chỗ nối: vuốt mép; rút ngắn {len(cuts)} chỗ, bớt {sum(n for _, n in cuts) / sr:.2f}s; "
          f"{len(x) / sr:.2f}s → {len(y) / sr:.2f}s")


if __name__ == "__main__":
    main()
