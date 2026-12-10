"""Đổi phụ đề từ cách đọc về chữ số / ký hiệu (captions.json của @remotion/captions).

Quy tắc (người dùng chốt, xem SKILL.md):
  - "mười tám cá" -> "18 cá"; "hai ba cá" -> "23 cá"; "hai mươi cá" -> "20 cá"
  - dạng đọc từng chữ số ("hai ba") chỉ đổi khi trong 4 từ tới có "cá" (tránh "hai ba ngày")
  - "mười lăm" -> 15, "hai mươi lăm" -> 25 (chưa hỗ trợ "hai mốt", "hai lăm")
  - "Bảy Gờ Bê" -> "7GB", "Gờ Bê" -> "GB" (đơn vị trong tu-dien.json)
Chạy: python3 phu_de_hien_so.py captions.json --out captions_hien.json [--tu-dien rieng.json]
"""
import argparse, json, re
from pathlib import Path

SO = {"không": 0, "một": 1, "hai": 2, "ba": 3, "bốn": 4, "năm": 5, "sáu": 6, "bảy": 7, "tám": 8, "chín": 9}
DAU = ",.:;!?…"
# hàng đơn vị sau "mươi"/"mười": mốt (1), tư (4), lăm (5)
DV = {**{k: v for k, v in SO.items() if v > 0}, "mốt": 1, "tư": 4, "lăm": 5}


def tach(text):
    """' chín,' -> (' ', 'chín', ',')"""
    lead = " " if text.startswith(" ") else ""
    t = text.strip()
    m = re.match(rf"^(.*?)([{re.escape(DAU)}]*)$", t)
    return lead, m.group(1), m.group(2)


def doc_so(words, i):
    """Thử đọc số 10–99 bắt đầu ở words[i]. Trả (giá trị, số từ, dạng_từng_chữ_số) hoặc None.
    Dừng nếu từ giữa có dấu câu (vd 'hai hai,' là một số riêng)."""
    w = [x.lower() for x in words[i:i + 3]]
    if len(w) >= 2 and w[0] == "mười" and w[1] in DV and w[1] not in ("mốt", "tư"):
        return 10 + DV[w[1]], 2, False
    if len(w) >= 2 and w[0] in SO and SO[w[0]] >= 2 and w[1] == "mươi":
        if len(w) >= 3 and w[2] in DV:
            return SO[w[0]] * 10 + DV[w[2]], 3, False
        return SO[w[0]] * 10, 2, False
    if len(w) >= 2 and w[0] in SO and SO[w[0]] >= 1 and w[1] in SO:
        return SO[w[0]] * 10 + SO[w[1]], 2, True
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("captions")
    ap.add_argument("--out", required=True)
    ap.add_argument("--tu-dien", help="từ điển riêng của video (cùng định dạng tu-dien.json)")
    a = ap.parse_args()

    td = json.loads((Path(__file__).resolve().parent.parent / "tu-dien.json").read_text())
    if a.tu_dien:
        rieng = json.loads(Path(a.tu_dien).read_text())
        for k in ("don_vi", "cum_tu"):
            td.setdefault(k, {}).update(rieng.get(k, {}))
    cum = {tuple(k.lower().split()): v for k, v in {**td.get("cum_tu", {}), **td.get("don_vi", {})}.items()}
    don_vi = {tuple(k.lower().split()) for k in td.get("don_vi", {})}

    caps = json.loads(Path(a.captions).read_text())
    parts = [tach(c["text"]) for c in caps]
    words = [p[1] for p in parts]

    def gop(i, n, hien):
        g = dict(caps[i])
        g["text"] = parts[i][0] + hien + parts[i + n - 1][2]
        g["endMs"] = caps[i + n - 1]["endMs"]
        g["timestampMs"] = (g["startMs"] + g["endMs"]) // 2
        return g

    def khop_cum(i):
        for k in sorted(cum, key=len, reverse=True):
            n = len(k)
            if tuple(x.lower() for x in words[i:i + n]) == k and all(not parts[j][2] for j in range(i, i + n - 1)):
                return n, cum[k], k in don_vi
        return None

    out, i = [], 0
    while i < len(caps):
        # số một chữ + đơn vị: "Bảy Gờ Bê" -> "7GB"
        if words[i].lower() in SO and not parts[i][2]:
            m = khop_cum(i + 1)
            if m and m[2]:
                out.append(gop(i, 1 + m[0], f"{SO[words[i].lower()]}{m[1]}")); i += 1 + m[0]; continue
        so = doc_so(words, i)
        if so:
            val, n, tung_chu = so
            if not any(parts[j][2] for j in range(i, i + n - 1)):
                sau = [x.lower() for x in words[i + n:i + n + 4]]
                if not tung_chu or "cá" in sau:
                    out.append(gop(i, n, str(val))); i += n; continue
        m = khop_cum(i)
        if m:
            out.append(gop(i, m[0], m[1])); i += m[0]; continue
        out.append(dict(caps[i])); i += 1

    Path(a.out).write_text(json.dumps(out, ensure_ascii=False, indent=1))
    print(" ".join(c["text"].strip() for c in out))


if __name__ == "__main__":
    main()
