"""Tạo file lời đọc theo mốc giây từng câu, gửi kèm voice.wav để người dùng dò lỗi.

Chạy: python3 loi_theo_giay.py <thư mục giong> [--captions <captions đã đổi chữ số>]
Đầu ra: <thư mục giong>/loi-theo-giay.txt (Câu N [mm:ss.s – mm:ss.s], dòng "Đọc", dòng "Phụ đề" nếu khác).
"""
import argparse
import json
import re
from pathlib import Path


def t(s):
    return f"{int(s // 60):02d}:{s % 60:04.1f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("giong", help="thư mục có words.json")
    ap.add_argument("--captions", help="captions đã đổi chữ hiện (vd captions_hien.json)")
    a = ap.parse_args()
    d = Path(a.giong)
    w = json.loads((d / "words.json").read_text())
    w = w["words"] if isinstance(w, dict) else w
    caps = json.loads(Path(a.captions).read_text()) if a.captions else None
    out, cur = [], []
    for x in w:
        cur.append(x)
        # câu kết ở . ! ? nhưng không ở dấu "..." giữa câu; từ cuối cùng luôn kết câu
        if (re.search(r"[.!?]$", x["word"]) and not x["word"].endswith("...")) or x is w[-1]:
            s, e = cur[0]["start"], cur[-1]["end"]
            doc = " ".join(y["word"] for y in cur)
            line = f"Câu {len(out) + 1}  [{t(s)} – {t(e)}]\n  Đọc: {doc}"
            if caps:
                hien = " ".join(c["text"].strip() for c in caps if s * 1000 - 1 <= c["startMs"] < e * 1000)
                if hien != doc:
                    line += f"\n  Phụ đề: {hien}"
            out.append(line)
            cur = []
    head = (f"Lời đọc theo mốc giây — {d / 'voice.wav'}\n"
            "Báo lỗi theo số câu, vd: \"Câu 3: đọc sai chữ ...\" hoặc \"Câu 5: bị vang\"\n\n")
    (d / "loi-theo-giay.txt").write_text(head + "\n\n".join(out) + "\n")
    print((d / "loi-theo-giay.txt").read_text())


if __name__ == "__main__":
    main()
