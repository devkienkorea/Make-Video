"""Chèn khoảng lặng sau một câu của voice.wav, dời mốc words.json / captions*.json theo.

Dùng khi người dùng muốn "nghỉ một chút" sau câu nào đó mà không cần đọc lại.
Chạy: python3 chen_lang.py <thư mục giong> --sau-cau 7 --giay 0.6
- Câu đếm như loi_theo_giay.py (kết ở . ! ?, không tính "..." giữa câu).
- Khoảng lặng chèn ở giữa quãng trống giữa câu N và câu N+1 (không cắt vào tiếng).
- Lần đầu chạy, voice.wav gốc lưu thành voice-goc.wav; các lần sau vẫn đọc từ voice.wav hiện tại.
- Chạy lại loi_theo_giay.py sau đó để cập nhật mốc giây.
"""
import argparse
import json
import re
import shutil
import subprocess
from pathlib import Path


def sentence_ends(words):
    ends = []
    for i, x in enumerate(words):
        if re.search(r"[.!?]$", x["word"]) and not x["word"].endswith("..."):
            ends.append(i)
    return ends


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("giong")
    ap.add_argument("--sau-cau", type=int, required=True, help="số câu (đếm từ 1)")
    ap.add_argument("--giay", type=float, required=True, help="độ dài khoảng lặng thêm vào")
    a = ap.parse_args()
    d = Path(a.giong)
    raw = json.loads((d / "words.json").read_text())
    words = raw["words"] if isinstance(raw, dict) else raw
    ends = sentence_ends(words)
    i = ends[a.sau_cau - 1]
    if i + 1 >= len(words):
        raise SystemExit("Câu cuối: không có câu sau để chèn khoảng lặng")
    cut = round((words[i]["end"] + words[i + 1]["start"]) / 2, 3)
    print(f"Chèn {a.giay}s tại {cut}s, giữa \"{words[i]['word']}\" và \"{words[i + 1]['word']}\"")

    voice = d / "voice.wav"
    if not (d / "voice-goc.wav").exists():
        shutil.copy(voice, d / "voice-goc.wav")
    tmp = d / "voice.tmp.wav"
    ms = int(a.giay * 1000)
    # tách 2 nửa tại cut, chèn im lặng ở giữa (adelay trên nửa sau giữ đúng mẫu)
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(voice), "-filter_complex",
        f"[0]atrim=end={cut},asetpts=N/SR/TB[a];[0]atrim=start={cut},asetpts=N/SR/TB,adelay={ms}[b];"
        f"[a][b]concat=n=2:v=0:a=1[o]",
        "-map", "[o]", "-ar", "48000", "-ac", "1", str(tmp)], check=True)
    tmp.replace(voice)

    for x in words[i + 1:]:
        x["start"] = round(x["start"] + a.giay, 3)
        x["end"] = round(x["end"] + a.giay, 3)
    (d / "words.json").write_text(json.dumps(raw, ensure_ascii=False, indent=1))
    for cf in d.glob("captions*.json"):
        caps = json.loads(cf.read_text())
        for c in caps:
            if c["startMs"] >= cut * 1000:
                for k in ("startMs", "endMs", "timestampMs"):
                    c[k] += ms
        cf.write_text(json.dumps(caps, ensure_ascii=False, indent=1))
    print("Đã dời mốc:", "words.json", *[p.name for p in d.glob("captions*.json")])


if __name__ == "__main__":
    main()
