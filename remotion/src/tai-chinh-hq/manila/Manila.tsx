// Video: "Nghi phạm cầm đầu gốc Việt và 1.400 tỷ won tiền nạp" — 2026-12-12-manila-ca-cuoc
// Format theo video GME đầu tiên (Ban_tinTC_9-12): thanh BẢN TIN đỏ, dòng PHẦN n, nền navy, thẻ số liệu, số Hàn màu vàng.
// Mốc cảnh: moc-nghe.json (17 cảnh, cảnh 3 = "2b" trong plan). Phụ đề: phu-de.json (đã ngắt dòng, có chữ tô vàng).
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadKR } from "@remotion/google-fonts/NotoSansKR";
import mocData from "../../../public/2026-12-12-manila-ca-cuoc/moc-nghe.json";
import phuDeData from "../../../public/2026-12-12-manila-ca-cuoc/phu-de.json";

const { fontFamily: vn } = loadFont("normal", { weights: ["500", "700", "800", "900"], subsets: ["vietnamese", "latin"] });
const { fontFamily: kr } = loadKR("normal", { weights: ["700", "900"] });
const fontFamily = `${vn}, ${kr}`;

const DIR = "2026-12-12-manila-ca-cuoc";
export const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);

type Moc = { canh: number; bat_dau: number; ket_thuc: number; loi_doc: string };
type Khoi = { canh: number; start: number; end: number; dong: string[]; to_vang: string[] };
const MOC = (mocData as { canh: Moc[] }).canh;
const KHOI = phuDeData as Khoi[];

export const DURATION = fr(MOC[MOC.length - 1].ket_thuc) + 45;

// đầu cảnh (frame tuyệt đối): cảnh đầu từ 0, cảnh sau bắt đầu sớm 4 frame trước lời
const sceneStart = (i: number) => (i === 0 ? 0 : fr(MOC[i].bat_dau) - 4);
const sceneEnd = (i: number) => (i === MOC.length - 1 ? DURATION : sceneStart(i + 1));
// mốc khối phụ đề thứ k của cảnh c (1-based), tính tương đối với đầu cảnh
const blk = (c: number, k: number) => {
  const ks = KHOI.filter((b) => b.canh === c);
  return fr(ks[Math.min(k, ks.length) - 1].start) - sceneStart(c - 1);
};

const C = {
  nen: "#0B1630",
  nen2: "#13244A",
  the: "#1B3263",
  the2: "#22407A",
  chu: "#FFFFFF",
  mo: "#9FB0D0",
  vang: "#FFD43B",
  do: "#E5262E",
  xanh: "#3D8BFF",
  den: "#070D1C",
};

// Vùng an toàn TikTok: trên 150, dưới 420 (y ≤ 1500), phải 140
const L = 80;
const W = 1080 - L - 150; // 850
const SUB_BOTTOM = 1490;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const useSp = (delay = 0, damping = 16) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};
const pop = (s: number) => ({ opacity: s, transform: `translateY(${(1 - s) * 40}px) scale(${0.94 + 0.06 * s})` });

// ---------- Khung bản tin ----------
const PHAN: [number, string][] = [
  [1, "MỞ ĐẦU"], [1, "MỞ ĐẦU"], [1, "MỞ ĐẦU"], [1, "MỞ ĐẦU"], [1, "MỞ ĐẦU"],
  [2, "NGHI PHẠM"], [2, "NGHI PHẠM"],
  [3, "ĐƯỜNG DÂY"], [3, "ĐƯỜNG DÂY"], [3, "ĐƯỜNG DÂY"],
  [4, "ĐIỀU TRA"], [4, "ĐIỀU TRA"], [4, "ĐIỀU TRA"],
  [5, "ĐỐI CHIẾU DIỄN BIẾN"], [5, "ĐỐI CHIẾU DIỄN BIẾN"],
  [6, "KHUYẾN CÁO"], [6, "KHUYẾN CÁO"],
];

const Header: React.FC = () => (
  <div style={{ position: "absolute", top: 160, left: L, width: W }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ background: C.do, color: C.chu, fontWeight: 900, fontSize: 34, padding: "6px 16px", borderRadius: 4 }}>BẢN TIN</div>
      <div>
        <div style={{ color: C.chu, fontWeight: 800, fontSize: 32, letterSpacing: 1 }}>PHÁP LUẬT · HÀN QUỐC</div>
        <div style={{ color: C.mo, fontWeight: 500, fontSize: 22 }}>Cập nhật 12/12/2026</div>
      </div>
    </div>
    <div style={{ marginTop: 14, height: 5, background: C.do, width: 1080, marginLeft: -L }} />
  </div>
);

const Phan: React.FC<{ i: number }> = ({ i }) => {
  const [n, ten] = PHAN[i];
  return (
    <div style={{ position: "absolute", top: 268, left: L, display: "flex", gap: 16, fontSize: 28, fontWeight: 800 }}>
      <span style={{ color: C.do }}>PHẦN {n}</span>
      <span style={{ color: C.chu }}>{ten}</span>
    </div>
  );
};

const Background: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${C.nen2}, ${C.nen} 72%)` }} />
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.035) 2px, transparent 2px)",
        backgroundSize: "60px 60px",
      }}
    />
  </>
);

const Nguon: React.FC<{ text: string; top?: number }> = ({ text, top = 1235 }) => (
  <div style={{ position: "absolute", top, left: L, width: W, color: C.mo, fontSize: 22, fontWeight: 500, lineHeight: 1.35 }}>{text}</div>
);

const Card: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div style={{ background: C.the, borderRadius: 18, padding: "26px 32px", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", ...style }}>{children}</div>
);

const NhanMinhHoa: React.FC<{ top: number; left?: number }> = ({ top, left = L }) => (
  <div style={{ position: "absolute", top, left, background: C.chu, color: C.den, fontSize: 22, fontWeight: 800, padding: "4px 12px", borderRadius: 4 }}>
    HÌNH ẢNH MINH HỌA
  </div>
);

// ---------- Hình vẽ ----------
const Silhouette: React.FC<{ size?: number; glow?: number }> = ({ size = 520, glow = 1 }) => (
  <svg width={size} height={size * 1.05} viewBox="0 0 200 210">
    <defs>
      <radialGradient id="sg" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor={C.do} stopOpacity={0.55 * glow} />
        <stop offset="100%" stopColor={C.do} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx="100" cy="95" r="98" fill="url(#sg)" />
    {/* tóc dài + đầu + vai */}
    <path d="M62 92 C58 40 142 40 138 92 C140 120 146 140 150 150 L50 150 C54 140 60 120 62 92 Z" fill="#050912" />
    <ellipse cx="100" cy="84" rx="30" ry="36" fill="#0A1222" />
    <path d="M20 210 C24 160 60 146 100 146 C140 146 176 160 180 210 Z" fill="#050912" />
    <text x="100" y="98" textAnchor="middle" fontSize="40" fontWeight="900" fill={C.do} fontFamily={fontFamily} opacity={0.9}>
      ?
    </text>
  </svg>
);

// tờ tiền 500.000đ (cách điệu, không phải hình tờ tiền thật)
const Bill: React.FC<{ w?: number; style?: React.CSSProperties }> = ({ w = 120, style }) => (
  <div
    style={{
      width: w,
      height: w * 0.43,
      background: "linear-gradient(135deg,#38B6C9,#1E7F9E)",
      borderRadius: 4,
      border: "2px solid rgba(255,255,255,0.6)",
      color: "white",
      fontSize: w * 0.17,
      fontWeight: 900,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ...style,
    }}
  >
    500.000
  </div>
);

// Sơ đồ vị trí (chiếu thẳng kinh/vĩ độ, không vẽ biên giới)
const MAP = { x: L, y: 360, w: 850, h: 820 };
const pt = (lat: number, lon: number) => ({
  x: ((lon - 101) / (132 - 101)) * MAP.w,
  y: ((40 - lat) / (40 - 9)) * MAP.h,
});
const DIEM = {
  han: { ...pt(35.6, 128.2), ten: "HÀN QUỐC" },
  manila: { ...pt(14.6, 121.0), ten: "MANILA" },
  vn: { ...pt(16.0, 106.5), ten: "VIỆT NAM" },
};
type DiemKey = keyof typeof DIEM;

const SoDo: React.FC<{
  noiBat?: DiemKey[];
  nhan?: Partial<Record<DiemKey, string>>;
  muiTen?: { tu: DiemKey; den: DiemKey; delay: number; nhan: string; netDut?: boolean };
  delay?: number;
}> = ({ noiBat = [], nhan = {}, muiTen, delay = 0 }) => {
  const frame = useCurrentFrame();
  const s = useSp(delay);
  const keys = Object.keys(DIEM) as DiemKey[];
  const veMui = muiTen ? interpolate(frame, [muiTen.delay, muiTen.delay + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0;
  return (
    <div style={{ position: "absolute", left: MAP.x, top: MAP.y, width: MAP.w, height: MAP.h, opacity: s }}>
      <svg width={MAP.w} height={MAP.h} style={{ position: "absolute", inset: 0 }}>
        {[10, 15, 20, 25, 30, 35].map((lat) => (
          <line key={lat} x1={0} x2={MAP.w} y1={pt(lat, 0).y} y2={pt(lat, 0).y} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
        ))}
        {[105, 110, 115, 120, 125, 130].map((lon) => (
          <line key={lon} y1={0} y2={MAP.h} x1={pt(0, lon).x} x2={pt(0, lon).x} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
        ))}
        {muiTen && (() => {
          const a = DIEM[muiTen.tu];
          const b = DIEM[muiTen.den];
          const mx = (a.x + b.x) / 2 + 120;
          const my = (a.y + b.y) / 2;
          const d = `M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`;
          return (
            <path
              d={d}
              fill="none"
              stroke={C.vang}
              strokeWidth={8}
              strokeLinecap="round"
              strokeDasharray={muiTen.netDut ? "18 16" : "2000"}
              strokeDashoffset={muiTen.netDut ? 0 : 2000 * (1 - veMui)}
              opacity={muiTen.netDut ? veMui : 1}
            />
          );
        })()}
      </svg>
      {keys.map((k) => {
        const p = DIEM[k];
        const on = noiBat.includes(k);
        const pulse = on ? 1 + 0.25 * Math.sin((frame / FPS) * Math.PI * 2) : 1;
        return (
          <div key={k} style={{ position: "absolute", left: p.x, top: p.y }}>
            <div
              style={{
                position: "absolute",
                left: -22 * pulse,
                top: -22 * pulse,
                width: 44 * pulse,
                height: 44 * pulse,
                borderRadius: "50%",
                background: on ? "rgba(229,38,46,0.35)" : "transparent",
              }}
            />
            <div style={{ position: "absolute", left: -12, top: -12, width: 24, height: 24, borderRadius: "50%", background: on ? C.do : C.mo, border: "4px solid white" }} />
            <div
              style={{
                position: "absolute",
                left: k === "han" ? -230 : 26,
                top: -24,
                width: 210,
                textAlign: k === "han" ? "right" : "left",
                color: on ? C.chu : C.mo,
                fontSize: on ? 34 : 26,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {p.ten}
              {nhan[k] && <div style={{ fontSize: 24, fontWeight: 700, color: C.vang, marginTop: 4 }}>{nhan[k]}</div>}
            </div>
          </div>
        );
      })}
      {muiTen && veMui > 0.6 && (
        <div
          style={{
            position: "absolute",
            left: (DIEM[muiTen.tu].x + DIEM[muiTen.den].x) / 2 + 40,
            top: (DIEM[muiTen.tu].y + DIEM[muiTen.den].y) / 2 - 30,
            background: C.vang,
            color: C.den,
            fontWeight: 900,
            fontSize: 28,
            padding: "6px 14px",
            borderRadius: 6,
            opacity: interpolate(veMui, [0.6, 1], [0, 1]),
          }}
        >
          {muiTen.nhan}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, bottom: -10, color: C.mo, fontSize: 20 }}>Sơ đồ vị trí minh họa, không theo biên giới</div>
    </div>
  );
};

// số lớn kiểu GME
const SoLon: React.FC<{ text: string; size?: number; color?: string }> = ({ text, size = 120, color = C.vang }) => (
  <div style={{ fontSize: size, fontWeight: 900, color, lineHeight: 1.05, textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>{text}</div>
);

const DongThe: React.FC<{ chu: string; phu?: string; delay: number; mau?: string }> = ({ chu, phu, delay, mau = C.do }) => {
  const s = useSp(delay);
  return (
    <div style={{ ...pop(s), display: "flex", gap: 20, alignItems: "stretch", marginBottom: 26 }}>
      <div style={{ width: 8, background: mau, borderRadius: 4 }} />
      <div>
        <div style={{ fontSize: 44, fontWeight: 800, color: C.chu, lineHeight: 1.2 }}>{chu}</div>
        {phu && <div style={{ fontSize: 28, fontWeight: 600, color: C.mo, marginTop: 4 }}>{phu}</div>}
      </div>
    </div>
  );
};

const CauHoi: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const s = useSp(delay);
  return (
    <Card style={{ ...pop(s), display: "flex", alignItems: "center", gap: 26, marginBottom: 28 }}>
      <div style={{ width: 76, height: 76, flex: "none", borderRadius: "50%", background: C.do, color: C.chu, fontSize: 52, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
        ?
      </div>
      <div style={{ fontSize: 44, fontWeight: 800, color: C.chu, lineHeight: 1.25 }}>{text}</div>
    </Card>
  );
};

// ---------- Cảnh ----------
// 1 · Hook (hiện đủ ngay khung đầu)
const S1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 360, left: L, width: W, textAlign: "center" }}>
        <div style={{ fontSize: 66, fontWeight: 900, color: C.chu, lineHeight: 1.15 }}>NGHI PHẠM CẦM ĐẦU GỐC VIỆT</div>
        <div style={{ display: "inline-block", marginTop: 22, background: C.vang, color: C.den, fontSize: 60, fontWeight: 900, padding: "6px 24px", borderRadius: 6, whiteSpace: "nowrap" }}>
          1.400 TỶ WON TIỀN NẠP
        </div>
      </div>
      <div style={{ position: "absolute", top: 700, left: (1080 - 560) / 2 - 30, scale: String(1 + frame * 0.0006) }}>
        <Silhouette size={560} />
      </div>
      <NhanMinhHoa top={720} left={L} />
    </AbsoluteFill>
  );
};

// 2 · Tổng tiền nạp
const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useSp(0);
  const t = interpolate(frame, [10, 55], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ty = Math.round(1400 * t);
  return (
    <AbsoluteFill>
      <Card style={{ position: "absolute", top: 380, left: L, width: W, ...pop(s) }}>
        <div style={{ fontSize: 34, fontWeight: 800, color: C.chu }}>TIỀN NGƯỜI CHƠI NẠP</div>
        <div style={{ fontSize: 26, color: C.mo, marginTop: 4 }}>01/2024 → 01/2026 · theo cảnh sát Busan</div>
        <div style={{ marginTop: 26 }}>
          <SoLon text="~1조4천억원" size={128} />
        </div>
        <div style={{ fontSize: 40, fontWeight: 800, color: C.chu, marginTop: 12 }}>= {ty.toLocaleString("de-DE")} tỷ won</div>
      </Card>
      <div style={{ position: "absolute", top: 860, left: L, width: W, height: 6, background: C.chu, opacity: 0.85 }} />
      <div style={{ position: "absolute", top: 900, left: L, width: W, textAlign: "center", ...pop(useSp(blk(2, 3) - 10)) }}>
        <div style={{ whiteSpace: "nowrap" }}><SoLon text="≈ 25.000 tỷ đồng*" size={84} /></div>
      </div>
      <Nguon text="*Ước tính, 1 won ≈ 18 đồng. Nguồn: Hankook Ilbo, Busan MBC, 10/12/2026." />
    </AbsoluteFill>
  );
};

// 3 (2b) · Căn nhà ngập tiền
const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useSp(0);
  const dang = interpolate(frame, [blk(3, 3), blk(3, 4) + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const H = 520; // khung nhà, trần 3 m → mực 1 m = H/3
  const muc = (H / 3) * dang;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 360, left: L, width: W, textAlign: "center", ...pop(s) }}>
        <SoLon text="≈ 50 TRIỆU TỜ" size={86} />
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 14, marginTop: 8 }}>
          <Bill w={150} />
          <span style={{ fontSize: 40, fontWeight: 800, color: C.chu }}>đồng</span>
        </div>
      </div>
      {/* mặt cắt căn nhà */}
      <div style={{ position: "absolute", top: 640, left: L + 75, width: 700, height: H + 80, opacity: useSp(blk(3, 2)) }}>
        <svg width={700} height={H + 80} style={{ position: "absolute", inset: 0 }}>
          <polygon points={`0,80 350,0 700,80`} fill={C.the2} />
          <rect x={10} y={80} width={680} height={H} fill="rgba(255,255,255,0.04)" stroke={C.chu} strokeWidth={6} />
          <rect x={13} y={80 + H - muc} width={674} height={muc} fill="url(#tien)" />
          <defs>
            <pattern id="tien" width="60" height="26" patternUnits="userSpaceOnUse">
              <rect width="60" height="26" fill="#1E7F9E" />
              <rect x="2" y="2" width="56" height="22" fill="#38B6C9" stroke="#E8FBFF" strokeWidth="2" />
            </pattern>
          </defs>
          {/* người lớn cao ~1,7 m */}
          <g transform={`translate(520, ${80 + H})`}>
            <circle cx={0} cy={-(H / 3) * 1.7 + 22} r={22} fill={C.chu} />
            <rect x={-20} y={-(H / 3) * 1.7 + 48} width={40} height={(H / 3) * 1.7 - 48} rx={14} fill={C.chu} />
          </g>
          <line x1={600} x2={690} y1={80 + H - H / 3} y2={80 + H - H / 3} stroke={C.vang} strokeWidth={5} strokeDasharray="10 8" />
        </svg>
        <div style={{ position: "absolute", left: 30, top: 100, color: C.chu, fontSize: 40, fontWeight: 900 }}>NHÀ 50 m²</div>
        <div style={{ position: "absolute", right: 20, top: 80 + H - H / 3 - 52, color: C.vang, fontSize: 34, fontWeight: 900, opacity: dang }}>~1 MÉT*</div>
      </div>
      <Nguon text="*Ước tính: tờ 152 × 65 mm, dày ~0,1 mm, xếp khít ≈ 45–50 m³." />
    </AbsoluteFill>
  );
};

// 4 · 221 / 22
const S4: React.FC = () => {
  const a = useSp(0);
  const b = useSp(18);
  const c = useSp(blk(4, 2));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 380, left: L, width: W, display: "flex", gap: 30 }}>
        <Card style={{ flex: 1, textAlign: "center", ...pop(a) }}>
          <SoLon text="221" size={150} />
          <div style={{ fontSize: 38, fontWeight: 800, color: C.chu }}>NGƯỜI</div>
          <div style={{ fontSize: 28, color: C.mo }}>bị lập hồ sơ</div>
        </Card>
        <Card style={{ flex: 1, textAlign: "center", ...pop(b) }}>
          <SoLon text="22" size={150} color={C.do} />
          <div style={{ fontSize: 38, fontWeight: 800, color: C.chu }}>NGƯỜI</div>
          <div style={{ fontSize: 28, color: C.mo }}>bị tạm giam</div>
        </Card>
      </div>
      <Card style={{ position: "absolute", top: 800, left: L, width: W, ...pop(c), background: C.do }}>
        <div style={{ fontSize: 44, fontWeight: 900, color: C.chu, textAlign: "center" }}>PHẦN LỚN LÀ NGƯỜI VIỆT</div>
        <div style={{ fontSize: 30, color: C.chu, textAlign: "center", marginTop: 6 }}>đang sống tại Hàn Quốc</div>
      </Card>
      <Nguon text="Nguồn: YTN 11/12/2026; Newsis 10/12/2026." />
    </AbsoluteFill>
  );
};

// 5 · Ba câu hỏi
const S5: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: "absolute", top: 400, left: L, width: W }}>
      <CauHoi text="Đường dây vận hành ra sao?" delay={0} />
      <CauHoi text="Người Việt ở Hàn dính vào thế nào?" delay={blk(5, 2)} />
      <CauHoi text="1.400 tỷ won có phải tiền lời?" delay={blk(5, 3)} />
    </div>
  </AbsoluteFill>
);

// 6 · Hồ sơ nghi phạm
const S6: React.FC = () => {
  const s = useSp(0);
  return (
    <AbsoluteFill>
      <Card style={{ position: "absolute", top: 370, left: L, width: W, ...pop(s), paddingTop: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 170, height: 178, borderRadius: 14, background: C.den, overflow: "hidden", flex: "none" }}>
            <Silhouette size={170} glow={0.6} />
          </div>
          <div>
            <div style={{ fontSize: 26, color: C.mo, fontWeight: 700 }}>NGHI PHẠM BỊ CÁO BUỘC CẦM ĐẦU</div>
            <div style={{ fontSize: 76, fontWeight: 900, color: C.chu }}>“A”</div>
            <div style={{ fontSize: 24, color: C.mo }}>Báo Hàn không công bố tên</div>
          </div>
        </div>
        <div style={{ marginTop: 36 }}>
          <DongThe chu="Nữ · ngoài 40 tuổi" delay={8} />
          <DongThe chu="Gốc Việt, kết hôn tại Hàn" delay={blk(6, 2)} />
          <DongThe chu="Quốc tịch Hàn từ 2019" delay={blk(6, 2) + 20} mau={C.vang} />
          <DongThe chu="Hai quốc tịch Việt – Hàn" delay={blk(6, 3)} mau={C.vang} />
        </div>
      </Card>
      <Nguon text="Nguồn: Newsis, Busan MBC, 10/12/2026. Hình bóng là minh họa." />
    </AbsoluteFill>
  );
};

// 7 · Văn phòng Manila
const S7: React.FC = () => (
  <AbsoluteFill>
    <SoDo noiBat={["manila"]} nhan={{ manila: "Văn phòng · từ 2018" }} />
    <Card style={{ position: "absolute", top: 1100, left: L, width: W, padding: "18px 28px", ...pop(useSp(blk(7, 3))) }}>
      <div style={{ fontSize: 32, fontWeight: 800, color: C.chu, lineHeight: 1.3 }}>Bà A + nhóm vận hành tại Manila quản lý toàn bộ trang cược</div>
    </Card>
    <Nguon text="Nguồn: SBS, Newsis, 10/12/2026." top={1262} />
  </AbsoluteFill>
);

// 8 · 99 tổng đại lý
const TinNhan: React.FC<{ text: string; delay: number; phai?: boolean }> = ({ text, delay, phai }) => {
  const s = useSp(delay);
  return (
    <div style={{ display: "flex", justifyContent: phai ? "flex-end" : "flex-start", marginBottom: 16, ...pop(s) }}>
      <div style={{ maxWidth: 560, background: phai ? C.xanh : C.the2, color: C.chu, fontSize: 32, fontWeight: 600, padding: "14px 22px", borderRadius: 22 }}>{text}</div>
    </div>
  );
};
const S8: React.FC = () => {
  const s = useSp(0);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 360, left: L, width: W, textAlign: "center", ...pop(s) }}>
        <div style={{ fontSize: 30, color: C.mo, fontWeight: 700 }}>TẠI HÀN QUỐC</div>
        <SoLon text="99" size={170} />
        <div style={{ fontSize: 46, fontWeight: 900, color: C.chu }}>
          TỔNG ĐẠI LÝ <span style={{ color: C.mo, fontSize: 36 }}>(총판)</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 760, left: L, width: W }}>
        <TinNhan text="Chơi game kiếm thêm, nạp rút nhanh 💸" delay={blk(8, 2) - 6} />
        <TinNhan text="Ai giới thiệu ạ?" delay={blk(8, 2) + 14} phai />
        <TinNhan text="Bạn cùng lớp mình đó 😉" delay={blk(8, 2) + 30} />
      </div>
      <div style={{ position: "absolute", top: 1100, left: L, width: W, textAlign: "center", ...pop(useSp(blk(8, 3))) }}>
        <span style={{ background: C.do, color: C.chu, fontSize: 32, fontWeight: 800, padding: "8px 18px", borderRadius: 8 }}>Nhiều người quốc tịch Việt Nam · có du học sinh</span>
      </div>
      <NhanMinhHoa top={720} />
      <Nguon text="Tin nhắn là minh họa. Nguồn: SBS, Newsis, Busan MBC." top={1190} />
    </AbsoluteFill>
  );
};

// 9 · Hoa hồng
const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useSp(0);
  const bar = interpolate(frame, [blk(9, 2), blk(9, 2) + 40], [0.01, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Card style={{ position: "absolute", top: 380, left: L, width: W, textAlign: "center", ...pop(s) }}>
        <div style={{ fontSize: 36, fontWeight: 800, color: C.chu }}>HOA HỒNG TỔNG ĐẠI LÝ</div>
        <SoLon text="0,8 – 1,4%" size={130} />
        <div style={{ fontSize: 30, color: C.mo }}>trên tiền cược của người chơi</div>
      </Card>
      <div style={{ position: "absolute", top: 840, left: L, width: W, opacity: useSp(blk(9, 2) - 5) }}>
        <div style={{ fontSize: 30, color: C.chu, fontWeight: 700, marginBottom: 14 }}>Mỗi người thu được</div>
        <div style={{ height: 70, background: C.the, borderRadius: 35, overflow: "hidden" }}>
          <div style={{ width: `${bar * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.vang}, #FF9F1C)` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 36, fontWeight: 900 }}>
          <span style={{ color: C.chu }}>10 triệu won</span>
          <span style={{ color: C.vang }}>1 tỷ won</span>
        </div>
      </div>
      <Nguon text="Nguồn: SBS, Newsis, 10/12/2026." />
    </AbsoluteFill>
  );
};

// 10 · Tiền nạp ≠ tiền lời
const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const a = useSp(0);
  const b = useSp(blk(10, 3));
  const c = useSp(blk(10, 5));
  const h = interpolate(frame, [blk(10, 3), blk(10, 3) + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const H = 420;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 360, left: L, width: W, textAlign: "center", ...pop(a) }}>
        <div style={{ fontSize: 46, fontWeight: 900, color: C.chu }}>
          Hơn <span style={{ color: C.vang }}>100.000</span> thành viên
        </div>
        <div style={{ fontSize: 30, color: C.mo, marginTop: 6 }}>phần lớn người Việt · baccarat, máy xèng</div>
      </div>
      <div style={{ position: "absolute", top: 520, left: L, width: W, height: H + 200, display: "flex", gap: 40, alignItems: "flex-end" }}>
        <div style={{ flex: 1, textAlign: "center", ...pop(b) }}>
          <SoLon text="~1.400 tỷ won" size={54} />
          <div style={{ height: H * h, background: `linear-gradient(180deg, ${C.vang}, #C99A00)`, borderRadius: "14px 14px 0 0", marginTop: 14 }} />
          <div style={{ fontSize: 34, fontWeight: 900, color: C.chu, marginTop: 14 }}>TIỀN NẠP</div>
          <div style={{ fontSize: 24, color: C.mo }}>01/2024 – 01/2026</div>
        </div>
        <div style={{ flex: 1, textAlign: "center", ...pop(c) }}>
          <SoLon text="~50 tỷ won" size={54} color={C.do} />
          <div style={{ height: Math.max(8, H * (50 / 1400)) * c, background: C.do, borderRadius: "8px 8px 0 0", marginTop: 14 }} />
          <div style={{ fontSize: 34, fontWeight: 900, color: C.chu, marginTop: 14 }}>LỢI NHUẬN</div>
          <div style={{ fontSize: 24, color: C.mo }}>cảnh sát ước tính</div>
        </div>
      </div>
      <Nguon text="Nguồn: Hankook Ilbo, Newsis, 10/12/2026." />
    </AbsoluteFill>
  );
};

// 11 · Tố giác → 7 tháng → Việt Nam
const S11: React.FC = () => (
  <AbsoluteFill>
    <SoDo noiBat={["han", "vn"]} nhan={{ han: "03/2026 · tố giác", vn: "Nghi phạm ở đây" }} muiTen={{ tu: "han", den: "vn", delay: blk(11, 2), nhan: "~7 THÁNG TRUY VẾT", netDut: true }} />
    <Nguon text="Nguồn: Hankook Ilbo, Newsis, 10/12/2026." top={1250} />
  </AbsoluteFill>
);

// 12 · Vô hiệu hóa hộ chiếu, đưa về Hàn
const S12: React.FC = () => {
  const s = useSp(0);
  const x = useSp(12, 10);
  return (
    <AbsoluteFill>
      <SoDo noiBat={["vn", "han"]} muiTen={{ tu: "vn", den: "han", delay: blk(12, 2) - 6, nhan: "ĐƯA VỀ HÀN QUỐC" }} />
      <div style={{ position: "absolute", top: 380, left: L + 20, ...pop(s) }}>
        <div style={{ width: 170, height: 230, background: "#7A1E2A", borderRadius: 14, border: "4px solid #E9C46A", color: "#E9C46A", fontWeight: 900, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          HỘ
          <br />
          CHIẾU
        </div>
        <div style={{ position: "absolute", top: 70, left: -30, rotate: "-14deg", border: `6px solid ${C.do}`, color: C.do, background: "rgba(255,255,255,0.92)", fontSize: 30, fontWeight: 900, padding: "4px 12px", opacity: x, scale: String(1.6 - 0.6 * x), whiteSpace: "nowrap" }}>
          VÔ HIỆU HÓA
        </div>
      </div>
      <Nguon text="Nguồn: Newsis, Open News, 10/12/2026." top={1250} />
    </AbsoluteFill>
  );
};

// 13 · Tài sản
const VangThoi: React.FC = () => (
  <svg width={150} height={90} viewBox="0 0 150 90">
    <polygon points="20,80 130,80 112,20 38,20" fill="#F2C14E" stroke="#B8860B" strokeWidth={5} />
    <polygon points="38,20 112,20 104,34 46,34" fill="#FFE08A" />
  </svg>
);
const S13: React.FC = () => {
  const a = useSp(0);
  const b = useSp(blk(13, 2));
  return (
    <AbsoluteFill>
      <Card style={{ position: "absolute", top: 380, left: L, width: W, ...pop(a) }}>
        <div style={{ fontSize: 30, color: C.mo, fontWeight: 700 }}>BẢO TOÀN TÀI SẢN TRƯỚC KHI KHỞI TỐ</div>
        <SoLon text="100억원" size={110} />
        <div style={{ fontSize: 38, fontWeight: 800, color: C.chu }}>≈ 10 tỷ won · bất động sản và tài sản</div>
      </Card>
      <Card style={{ position: "absolute", top: 750, left: L, width: W, ...pop(b), display: "flex", alignItems: "center", gap: 26 }}>
        <VangThoi />
        <div>
          <div style={{ fontSize: 30, color: C.mo, fontWeight: 700 }}>THU GIỮ VÀNG THỎI, TIỀN MẶT</div>
          <SoLon text="2억원" size={96} />
          <div style={{ fontSize: 34, fontWeight: 800, color: C.chu }}>≈ 200 triệu won</div>
        </div>
      </Card>
      <Nguon text="Nguồn: SBS, Newsis, 10/12/2026." />
    </AbsoluteFill>
  );
};

// 14 · Dòng thời gian
const MOC_TL: [string, string, number][] = [
  ["2018", "Văn phòng Manila bắt đầu hoạt động", 1],
  ["01/2024 – 01/2026", "~1.400 tỷ won được nạp", 2],
  ["03/2026", "Cảnh sát Busan vào cuộc", 3],
  ["10/12/2026", "Công bố vụ việc", 4],
];
const S14: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const line = interpolate(frame, [0, blk(14, 4) + 10], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 390, left: L + 40, width: 6, height: 760 * line, background: C.mo, borderRadius: 3 }} />
      {MOC_TL.map(([ngay, viec, k], i) => {
        // Không gọi hook trong map: tính spring giống useSp(blk(14, k) - 4) với frame/fps lấy ở đầu S14.
        const s = spring({ frame: frame - (blk(14, k) - 4), fps, config: { damping: 16 } });
        return (
          <div key={i} style={{ position: "absolute", top: 380 + i * 200, left: L, width: W, display: "flex", gap: 34, alignItems: "flex-start", ...pop(s) }}>
            <div style={{ width: 86, flex: "none", display: "flex", justifyContent: "center", paddingTop: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: i === 3 ? C.do : C.vang, border: "5px solid white" }} />
            </div>
            <div>
              <div style={{ fontSize: 46, fontWeight: 900, color: C.vang }}>{ngay}</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: C.chu, marginTop: 4 }}>{viec}</div>
            </div>
          </div>
        );
      })}
      <Nguon text="Nguồn: Hankook Ilbo, SBS, Busan MBC." />
    </AbsoluteFill>
  );
};

// 15 · Chưa rõ
const S15: React.FC = () => {
  const st = useSp(blk(15, 3) - 4, 9);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 400, left: L, width: W }}>
        <CauHoi text="Nhóm vận hành ở Philippines?" delay={0} />
        <CauHoi text="Người cấp trên?" delay={blk(15, 2)} />
      </div>
      <div style={{ position: "absolute", top: 900, left: L, width: W, textAlign: "center" }}>
        <span style={{ display: "inline-block", border: `7px solid ${C.do}`, color: C.do, fontSize: 60, fontWeight: 900, padding: "10px 28px", rotate: "-4deg", opacity: st, scale: String(1.5 - 0.5 * st), background: "rgba(11,22,48,0.6)" }}>
          CHƯA CÓ PHÁN QUYẾT
        </span>
      </div>
      <Nguon text="Nguồn: SBS 10/12/2026; YTN 11/12/2026. Nghi phạm mới bị cáo buộc." />
    </AbsoluteFill>
  );
};

// 16 · Khuyến cáo
const Muc: React.FC<{ so: number; text: string; delay: number }> = ({ so, text, delay }) => {
  const s = useSp(delay);
  return (
    <Card style={{ ...pop(s), display: "flex", alignItems: "center", gap: 24, marginBottom: 26 }}>
      <div style={{ width: 66, height: 66, flex: "none", borderRadius: "50%", background: C.do, color: C.chu, fontSize: 38, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{so}</div>
      <div style={{ fontSize: 42, fontWeight: 800, color: C.chu, lineHeight: 1.25 }}>{text}</div>
    </Card>
  );
};
const S16: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: "absolute", top: 370, left: L, width: W, ...pop(useSp(0)) }}>
      <div style={{ fontSize: 34, color: C.mo, fontWeight: 700 }}>NGƯỜI CHƠI CŨNG BỊ XỬ LÝ</div>
      <div style={{ fontSize: 56, fontWeight: 900, color: C.chu }}>
        <span style={{ color: C.vang }}>121</span> người chơi bị lập hồ sơ
      </div>
    </div>
    <div style={{ position: "absolute", top: 610, left: L, width: W }}>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.vang, marginBottom: 20 }}>BẢO VỆ BẢN THÂN</div>
      <Muc so={1} text="Không làm đại lý, không quảng cáo trang cược" delay={blk(16, 2)} />
      <Muc so={2} text="Không cho mượn tài khoản ngân hàng" delay={blk(16, 3)} />
    </div>
    <Nguon text="Nguồn: SBS, Newsis, 10/12/2026." />
  </AbsoluteFill>
);

// 17 · Kết
const S17: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: "absolute", top: 400, left: L, width: W, textAlign: "center", ...pop(useSp(0)) }}>
      <div style={{ fontSize: 120 }}>💬</div>
      <div style={{ fontSize: 58, fontWeight: 900, color: C.chu, lineHeight: 1.2 }}>Bạn từng thấy quảng cáo này?</div>
      <div style={{ fontSize: 38, fontWeight: 700, color: C.vang, marginTop: 16 }}>Chia sẻ ở phần bình luận</div>
    </div>
    <Card style={{ position: "absolute", top: 900, left: L, width: W, ...pop(useSp(blk(17, 3))) }}>
      <div style={{ fontSize: 26, color: C.mo, fontWeight: 700 }}>NGUỒN</div>
      <div style={{ fontSize: 30, color: C.chu, fontWeight: 600, lineHeight: 1.4, marginTop: 6 }}>Hankook Ilbo · Newsis · SBS · YTN · Busan MBC (10–11/12/2026)</div>
    </Card>
  </AbsoluteFill>
);

const SCENES: React.FC[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17];

const Fade: React.FC<{ len: number; children: React.ReactNode }> = ({ len, children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 6, len - 4, len], [0, 1, 1, 0.6], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

// ---------- Phụ đề ----------
const toVang = (dong: string, vang: string[]) => {
  const parts: React.ReactNode[] = [];
  let rest = dong;
  let key = 0;
  while (rest.length) {
    let best = -1;
    let hit = "";
    for (const v of vang) {
      const i = rest.indexOf(v);
      if (i >= 0 && (best < 0 || i < best)) {
        best = i;
        hit = v;
      }
    }
    if (best < 0) {
      parts.push(rest);
      break;
    }
    if (best > 0) parts.push(rest.slice(0, best));
    parts.push(
      <span key={key++} style={{ color: C.vang }}>
        {hit}
      </span>,
    );
    rest = rest.slice(best + hit.length);
  }
  return parts;
};

const PhuDe: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = KHOI.find((b) => t >= b.start && t < b.end);
  if (!k) return null;
  return (
    <div style={{ position: "absolute", left: L, width: W, bottom: 1920 - SUB_BOTTOM, textAlign: "center" }}>
      {k.dong.map((d, i) => (
        <div
          key={i}
          style={{
            fontSize: 58,
            fontWeight: 800,
            color: C.chu,
            lineHeight: 1.22,
            WebkitTextStroke: "10px rgba(0,0,0,0.85)",
            paintOrder: "stroke fill",
            textShadow: "0 4px 10px rgba(0,0,0,0.6)",
          }}
        >
          {toVang(d, k.to_vang)}
        </div>
      ))}
    </div>
  );
};

export const Manila: React.FC = () => (
  <AbsoluteFill style={{ fontFamily }}>
    <Background />
    {SCENES.map((S, i) => (
      <Sequence key={i} from={sceneStart(i)} durationInFrames={sceneEnd(i) - sceneStart(i)}>
        <Phan i={i} />
        {i === 0 ? (
          <S />
        ) : (
          <Fade len={sceneEnd(i) - sceneStart(i)}>
            <S />
          </Fade>
        )}
      </Sequence>
    ))}
    <Header />
    <PhuDe />
    <Audio src={staticFile(`${DIR}/voice.wav`)} />
  </AbsoluteFill>
);

// ---------- Ảnh bìa ----------
export const ManilaBia: React.FC = () => (
  <AbsoluteFill style={{ fontFamily }}>
    <Background />
    <Header />
    <div style={{ position: "absolute", top: 330, left: L, width: W, textAlign: "center" }}>
      <div style={{ fontSize: 80, fontWeight: 900, color: C.chu, lineHeight: 1.1 }}>NGHI PHẠM CẦM ĐẦU GỐC VIỆT</div>
      <div style={{ display: "inline-block", marginTop: 26, background: C.vang, color: C.den, fontSize: 60, fontWeight: 900, padding: "8px 26px", borderRadius: 8, whiteSpace: "nowrap" }}>
        1.400 TỶ WON TIỀN NẠP
      </div>
    </div>
    <div style={{ position: "absolute", top: 800, left: (1080 - 560) / 2 - 30 }}>
      <Silhouette size={560} />
    </div>
    <NhanMinhHoa top={820} />
    <div style={{ position: "absolute", top: 1360, left: L, width: W, textAlign: "center" }}>
      <span style={{ background: C.do, color: C.chu, fontSize: 40, fontWeight: 900, padding: "8px 22px", borderRadius: 8 }}>CẢNH SÁT BUSAN · 10/12</span>
    </div>
  </AbsoluteFill>
);
