// Video: "Sống đủ lâu ở Hàn để thấy… hút cần trong chim chi bang" — 2026-12-11-can-sa-jjimjilbang
// Tông: bản tin hóm hỉnh. Nền đêm xanh than, điểm nhấn vàng / đỏ / xanh cảnh sát.
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { loadFont } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadKR } from "@remotion/google-fonts/NotoSansKR";
import capsData from "../../../public/2026-12-11-can-sa-jjimjilbang/captions.json";

const { fontFamily: vn } = loadFont("normal", {
  weights: ["600", "800", "900"],
  subsets: ["vietnamese", "latin"],
});
const { fontFamily: kr } = loadKR("normal", { weights: ["900"] });
const fontFamily = `${vn}, ${kr}`;

const DIR = "2026-12-11-can-sa-jjimjilbang";
const f = (p: string) => staticFile(`${DIR}/${p}`);

export const FPS = 30;

// ---------- Mốc thời gian lấy từ phụ đề ----------
const CAPS = capsData as Caption[];
const toFrame = (ms: number) => Math.round((ms / 1000) * FPS);
// từ bắt đầu bằng `word` (có phân biệt hoa thường), lần xuất hiện thứ nth
const at = (word: string, nth = 1) => {
  let k = 0;
  for (const c of CAPS) {
    if (c.text.trim().startsWith(word) && ++k === nth) return toFrame(c.startMs);
  }
  throw new Error(`Không thấy từ "${word}" (lần ${nth}) trong captions.json`);
};
const S2 = at("Người", 1) - 4;
const S3 = at("Hai", 1) - 4;
const S4 = at("Có", 1) - 4;
const S5 = at("Cảnh", 1) - 4;
const S6 = at("Mà") - 4;
const S7 = at("Ở") - 4;
const S8 = at("Gần") - 4;
const S9 = at("Người", 2) - 4;
const S10 = at("Nên") - 4;
const S11 = at("Tag") - 4;
export const DURATION = toFrame(CAPS[CAPS.length - 1].endMs) + 45;

const C = {
  nen: "#12141C",
  nen2: "#1C2030",
  chu: "#FFFFFF",
  mo: "#A7ADBD",
  vang: "#FFD43B",
  do: "#FF3B3B",
  xanh: "#2F7BFF",
  la: "#2BC46B",
  den: "#0B0C10",
};

// Vùng an toàn TikTok: trên 150, dưới 420, phải 140
const L = 90;
const R = 170;
const W = 1080 - L - R; // 820

const useSp = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

const Title: React.FC<{ top?: number; line1?: string; line2?: string; delay?: number; color2?: string }> = ({
  top = 180,
  line1,
  line2,
  delay = 0,
  color2 = C.vang,
}) => {
  const s = useSp(delay);
  const s2 = useSp(delay + 6, 10);
  return (
    <div style={{ position: "absolute", top, left: L, width: W, textAlign: "center" }}>
      {line1 && (
        <div
          style={{
            fontSize: 60,
            fontWeight: 900,
            color: C.chu,
            lineHeight: 1.15,
            opacity: s,
            transform: `translateY(${(1 - s) * 30}px)`,
          }}
        >
          {line1}
        </div>
      )}
      {line2 && (
        <div
          style={{
            display: "inline-block",
            marginTop: 12,
            padding: "6px 22px",
            background: color2,
            color: C.den,
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.15,
            transform: `scale(${s2}) rotate(-2deg)`,
          }}
        >
          {line2}
        </div>
      )}
    </div>
  );
};

const PhotoCard: React.FC<{
  src: string;
  top: number;
  height: number;
  width?: number;
  delay?: number;
  rotate?: number;
  push?: number;
  children?: React.ReactNode;
}> = ({ src, top, height, width = W, delay = 0, rotate = 0, push = 0.08, children }) => {
  const frame = useCurrentFrame();
  const s = useSp(delay, 16);
  const zoom = interpolate(frame, [0, 180], [1.0, 1 + push], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L + (W - width) / 2,
        width,
        height,
        background: C.chu,
        padding: 12,
        boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
        transform: `scale(${0.9 + 0.1 * s}) rotate(${rotate}deg)`,
        opacity: s,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
        <Img
          src={src}
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }}
        />
        {children}
      </div>
    </div>
  );
};

// Đèn cảnh sát quét đỏ / xanh
const Siren: React.FC<{ strength?: number }> = ({ strength = 0.45 }) => {
  const frame = useCurrentFrame();
  const red = Math.floor(frame / 7) % 2 === 0;
  return (
    <AbsoluteFill
      style={{
        background: red
          ? `radial-gradient(circle at 15% 20%, rgba(255,40,40,${strength}), transparent 60%)`
          : `radial-gradient(circle at 85% 20%, rgba(40,110,255,${strength}), transparent 60%)`,
        mixBlendMode: "screen",
      }}
    />
  );
};

const Sign: React.FC<{ text: string; top: number; left: number; size?: number }> = ({
  text,
  top,
  left,
  size = 44,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left,
      padding: "8px 18px",
      background: "rgba(10,10,14,0.85)",
      border: `3px solid ${C.vang}`,
      color: C.vang,
      fontSize: size,
      fontWeight: 900,
      borderRadius: 10,
    }}
  >
    {text}
  </div>
);

const Stamp: React.FC<{ text: string; delay: number; color?: string; top: number; left: number; rotate?: number; size?: number }> = ({
  text,
  delay,
  color = C.do,
  top,
  left,
  rotate = -12,
  size = 70,
}) => {
  const frame = useCurrentFrame();
  const s = useSp(delay, 10);
  if (frame < delay) return null;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        padding: "8px 26px",
        border: `9px solid ${color}`,
        color,
        fontSize: size,
        fontWeight: 900,
        borderRadius: 14,
        background: "rgba(18,20,28,0.85)",
        whiteSpace: "nowrap",
        opacity: s,
        transform: `scale(${2.2 - 1.2 * s}) rotate(${rotate}deg)`,
      }}
    >
      {text}
    </div>
  );
};

// ---------- Cảnh 1: hook ----------
const JJ_HOOK = at("jjimjilbang", 1);
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = useSp(JJ_HOOK - 2, 9);
  const shake = frame >= JJ_HOOK && frame < JJ_HOOK + 12 ? Math.sin(frame * 3) * 7 : 0;
  return (
    <AbsoluteFill>
      <Title top={175} line1="SỐNG ĐỦ LÂU Ở HÀN" delay={-30} />
      <div
        style={{ position: "absolute", top: 255, left: L, width: W, textAlign: "center", fontSize: 60, fontWeight: 900, color: C.chu }}
      >
        ĐỂ THẤY…
      </div>
      <PhotoCard src={f("hanh-lang.png")} top={380} height={900} delay={-30} push={0.12}>
        <Siren strength={0.5} />
        <Sign text="흡연실" top={150} left={300} size={40} />
      </PhotoCard>
      <div
        style={{
          position: "absolute",
          top: 1000,
          left: L - 10,
          width: W + 20,
          textAlign: "center",
          opacity: frame >= JJ_HOOK - 2 ? 1 : 0,
          transform: `scale(${pop}) rotate(-5deg) translateX(${shake}px)`,
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: 70,
            fontWeight: 900,
            whiteSpace: "nowrap",
            color: C.den,
            background: C.vang,
            padding: "6px 24px",
            boxShadow: "0 12px 0 rgba(0,0,0,0.35)",
          }}
        >
          HÚT CẦN TRONG 찜질방?!
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 400,
          left: L + 24,
          padding: "6px 16px",
          background: C.do,
          color: C.chu,
          fontSize: 32,
          fontWeight: 900,
          borderRadius: 8,
        }}
      >
        TIN THẬT · 9/12
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cảnh 2 & 10: danh sách đi jjimjilbang ----------
const CheckRow: React.FC<{ top: number; text: string; ok: boolean; delay: number; strike?: number }> = ({
  top,
  text,
  ok,
  delay,
  strike,
}) => {
  const frame = useCurrentFrame();
  const s = useSp(delay, 12);
  const wob = !ok && frame > delay + 10 && strike === undefined ? Math.sin(frame * 0.8) * 3 : 0;
  const st = strike === undefined ? 0 : interpolate(frame, [strike, strike + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const color = ok ? C.la : C.do;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L + 20,
        width: W - 40,
        height: 118,
        display: "flex",
        alignItems: "center",
        background: C.nen2,
        borderLeft: `14px solid ${color}`,
        boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
        opacity: frame < delay - 1 ? 0 : s,
        transform: `translateX(${(1 - s) * 120}px) rotate(${wob}deg)`,
      }}
    >
      <div style={{ flex: 1, padding: "0 28px", fontSize: 52, fontWeight: 900, color: C.chu, position: "relative" }}>
        {text}
        {st > 0 && (
          <div
            style={{
              position: "absolute",
              left: 20,
              top: "50%",
              height: 10,
              width: `${st * 92}%`,
              background: C.do,
              borderRadius: 5,
            }}
          />
        )}
      </div>
      <div style={{ fontSize: 76, fontWeight: 900, color, paddingRight: 30 }}>{ok ? "✓" : "✕"}</div>
    </div>
  );
};

const SceneExpect: React.FC = () => {
  const t = (w: string, n = 1) => at(w, n) - S2;
  return (
    <AbsoluteFill>
      <Title top={175} line1="ĐI 찜질방 LÀ ĐỂ…" />
      <PhotoCard src={f("trung-sua.png")} top={300} height={420} width={640} rotate={2} />
      <CheckRow top={770} text="XÔNG HƠI" ok delay={t("xông", 2) - 4} />
      <CheckRow top={905} text="ĂN TRỨNG LUỘC" ok delay={t("trứng") - 4} />
      <CheckRow top={1040} text="UỐNG SỮA CHUỐI" ok delay={t("sữa") - 4} />
      <CheckRow top={1175} text='"XÔNG" KIỂU KHÁC' ok={false} delay={t("kiểu") - 6} />
    </AbsoluteFill>
  );
};

// ---------- Cảnh 3: hồ sơ ----------
const Flag: React.FC<{ stripes: string[]; thin?: string }> = ({ stripes, thin }) => (
  <div style={{ width: 96, height: 64, display: "flex", flexDirection: "column", border: "2px solid rgba(255,255,255,0.3)" }}>
    {stripes.map((c, i) => (
      <div key={i} style={{ flex: 1, background: c, borderTop: thin && i > 0 ? `3px solid ${thin}` : undefined }} />
    ))}
  </div>
);

const Profile: React.FC<{ left: number; label: string; flag: React.ReactNode; delay: number }> = ({
  left,
  label,
  flag,
  delay,
}) => {
  const s = useSp(delay, 13);
  return (
    <div
      style={{
        position: "absolute",
        top: 330,
        left,
        width: 380,
        height: 470,
        background: C.nen2,
        borderRadius: 22,
        boxShadow: "0 16px 36px rgba(0,0,0,0.45)",
        opacity: s,
        transform: `translateY(${(1 - s) * 80}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 30,
      }}
    >
      <svg width={190} height={210} viewBox="0 0 100 110">
        <circle cx={50} cy={34} r={24} fill="#5A6075" />
        <path d="M8 110 C8 72 28 62 50 62 C72 62 92 72 92 110 Z" fill="#5A6075" />
        <text x={50} y={44} textAnchor="middle" fontSize={30} fontWeight={900} fill={C.nen2} fontFamily={fontFamily}>
          ?
        </text>
      </svg>
      <div style={{ marginTop: 18 }}>{flag}</div>
      <div style={{ marginTop: 16, fontSize: 46, fontWeight: 900, color: C.chu }}>{label}</div>
      <div style={{ marginTop: 6, fontSize: 34, fontWeight: 800, color: C.mo }}>NAM · TUỔI 30</div>
    </div>
  );
};

const InfoRow: React.FC<{ top: number; k: string; v: string; delay: number }> = ({ top, k, v, delay }) => {
  const s = useSp(delay, 12);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L + 20,
        width: W - 40,
        display: "flex",
        alignItems: "center",
        gap: 20,
        opacity: s,
        transform: `translateX(${(1 - s) * -100}px)`,
      }}
    >
      <div style={{ background: C.vang, color: C.den, fontSize: 40, fontWeight: 900, padding: "10px 18px", minWidth: 150, textAlign: "center" }}>
        {k}
      </div>
      <div style={{ fontSize: 46, fontWeight: 900, color: C.chu }}>{v}</div>
    </div>
  );
};

const SceneWho: React.FC = () => {
  const t = (w: string, n = 1) => at(w, n) - S3;
  return (
    <AbsoluteFill>
      <Title top={175} line1="HỒ SƠ VỤ ÁN" />
      <Profile left={L + 10} label="NGA" delay={t("Nga") - 6} flag={<Flag stripes={["#FFFFFF", "#1C57A7", "#D52B1E"]} />} />
      <Profile
        left={L + W - 390}
        label="UZBEKISTAN"
        delay={t("Uzbekistan") - 6}
        flag={<Flag stripes={["#1EB5E8", "#FFFFFF", "#1EB53A"]} thin="#CE1126" />}
      />
      <InfoRow top={860} k="LÚC" v="02:30 SÁNG · 9/12" delay={t("2h30") - 4} />
      <InfoRow top={1100} k="Ở ĐÂU" v="YEONSU, INCHEON" delay={t("Incheon") - 8} />
      <InfoRow top={980} k="CHỖ NÀO" v="PHÒNG HÚT THUỐC" delay={t("phòng", 1) - 4} />
    </AbsoluteFill>
  );
};

// ---------- Cảnh 4: mùi ----------
const SceneSmell: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (w: string, n = 1) => at(w, n) - S4;
  const call = t("Có", 2);
  const q = useSp(4, 12);
  const ph = useSp(call, 9);
  const ring = frame > call ? Math.sin(frame * 2.2) * 8 : 0;
  return (
    <AbsoluteFill>
      <Title top={175} line1="MÙI CẦN THÌ" line2="KHÔNG GIỮ BÍ MẬT" />
      <PhotoCard src={f("cua-khoi.png")} top={430} height={820} rotate={-1.5} push={0.1}>
        <Sign text="흡연실" top={330} left={300} size={46} />
      </PhotoCard>
      <div
        style={{
          position: "absolute",
          top: 520,
          left: L + 30,
          width: 560,
          padding: "22px 28px",
          background: C.chu,
          color: C.den,
          fontSize: 44,
          fontWeight: 900,
          borderRadius: 26,
          lineHeight: 1.2,
          opacity: q,
          transform: `scale(${q})`,
          transformOrigin: "left top",
          boxShadow: "0 12px 30px rgba(0,0,0,0.45)",
        }}
      >
        "Ngửi thấy mùi nghi là cần sa!"
      </div>
      {frame >= call - 1 && (
        <div
          style={{
            position: "absolute",
            top: 980,
            left: L + W - 330,
            width: 300,
            height: 220,
            background: C.do,
            borderRadius: 30,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: C.chu,
            transform: `scale(${ph}) rotate(${ring}deg)`,
            boxShadow: "0 16px 36px rgba(0,0,0,0.5)",
          }}
        >
          <div style={{ fontSize: 40, fontWeight: 800 }}>GỌI</div>
          <div style={{ fontSize: 110, fontWeight: 900, lineHeight: 1 }}>112</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Cảnh 5: que thử ----------
const TestKit: React.FC<{ left: number; delay: number; line: number }> = ({ left, delay, line }) => {
  const frame = useCurrentFrame();
  const s = useSp(delay, 13);
  const c = interpolate(frame, [line, line + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tl = interpolate(frame, [line + 8, line + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 360,
        left,
        width: 220,
        height: 620,
        background: "#F4F5F8",
        borderRadius: 30,
        boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
        opacity: s,
        transform: `translateY(${(1 - s) * 200}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 70,
      }}
    >
      <div style={{ width: 110, height: 260, background: "#E2E5EC", borderRadius: 14, position: "relative", border: "4px solid #C9CDD6" }}>
        <div style={{ position: "absolute", top: 60, left: 10, right: 10, height: 12, background: C.do, opacity: c }} />
        <div style={{ position: "absolute", top: 170, left: 10, right: 10, height: 12, background: C.do, opacity: tl }} />
        <div style={{ position: "absolute", top: 52, left: -50, fontSize: 30, fontWeight: 900, color: "#6B7080" }}>C</div>
        <div style={{ position: "absolute", top: 162, left: -50, fontSize: 30, fontWeight: 900, color: "#6B7080" }}>T</div>
      </div>
      <div style={{ marginTop: 50, width: 90, height: 90, borderRadius: 45, background: "#E2E5EC", border: "4px solid #C9CDD6" }} />
    </div>
  );
};

const SceneTest: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (w: string, n = 1) => at(w, n) - S5;
  const kq = t("Kết");
  const score = useSp(t("2/2") - 2, 9);
  return (
    <AbsoluteFill>
      <Siren strength={0.3} />
      <Title top={175} line1="CẢNH SÁT TỚI," line2="CHO THỬ NHANH" />
      <TestKit left={L + 110} delay={6} line={kq - 10} />
      <TestKit left={L + W - 330} delay={12} line={kq - 4} />
      {frame >= t("2/2") - 3 && (
        <div
          style={{
            position: "absolute",
            top: 1020,
            left: L,
            width: W,
            textAlign: "center",
            transform: `scale(${score})`,
          }}
        >
          <span style={{ fontSize: 120, fontWeight: 900, color: C.do }}>2/2</span>
          <span style={{ fontSize: 66, fontWeight: 900, color: C.chu, marginLeft: 20 }}>DƯƠNG TÍNH</span>
        </div>
      )}
      <Stamp text="BẮT QUẢ TANG" delay={t("Hai", 2)} top={640} left={L + 120} size={78} />
      {frame >= t("Hai", 2) && (
        <div style={{ position: "absolute", top: 1190, left: L, width: W, textAlign: "center", fontSize: 36, fontWeight: 800, color: C.mo }}>
          (vì nghi hút cần sa · mới thử nhanh, chờ giám định)
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Cảnh 6: hợp pháp ----------
const SceneLegal: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (w: string, n = 1) => at(w, n) - S6;
  const card = useSp(0, 14);
  const off = t("quyết");
  const bulb = interpolate(frame, [off, off + 3, off + 5, off + 8], [1, 0.2, 0.7, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <Title top={175} line1="Ở HÀN HỢP PHÁP" line2="ĐÀNG HOÀNG" color2={C.la} />
      <div
        style={{
          position: "absolute",
          top: 380,
          left: L + 70,
          width: W - 140,
          height: 400,
          background: "linear-gradient(135deg, #DDE6F5, #B9C8E6)",
          borderRadius: 26,
          boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
          opacity: card,
          transform: `rotate(-3deg) scale(${0.9 + 0.1 * card})`,
          padding: 34,
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 900, color: "#243457" }}>THẺ CƯ TRÚ</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: "#4A5A80" }}>RESIDENCE CARD</div>
        <div style={{ display: "flex", gap: 30, marginTop: 30 }}>
          <div style={{ width: 170, height: 210, background: "#8C97B3", borderRadius: 10 }} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 16 }}>
            {[1, 0.8, 0.9, 0.6].map((w, i) => (
              <div key={i} style={{ height: 22, width: `${w * 100}%`, background: "#8C97B3", borderRadius: 11 }} />
            ))}
          </div>
        </div>
      </div>
      <Stamp text="HỢP PHÁP ✓" delay={8} color={C.la} top={600} left={L + 300} size={64} />
      <CheckRow top={880} text="GIẤY TỜ" ok delay={t("Giấy") - 4} />
      <CheckRow top={1020} text="QUYẾT ĐỊNH" ok={false} delay={off - 4} />
      <div
        style={{
          position: "absolute",
          top: 1155,
          left: L + W / 2 - 60,
          fontSize: 110,
          opacity: frame >= off - 4 ? 1 : 0,
          filter: `grayscale(${1 - bulb}) brightness(${0.4 + 0.6 * bulb})`,
        }}
      >
        <svg width={120} height={150} viewBox="0 0 60 75">
          <circle cx={30} cy={28} r={22} fill={C.vang} opacity={0.25 + 0.75 * bulb} />
          <rect x={20} y={50} width={20} height={14} rx={3} fill="#8C97B3" />
          <rect x={22} y={66} width={16} height={6} rx={3} fill="#8C97B3" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cảnh 7: mức phạt ----------
const ScenePenalty: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (w: string, n = 1) => at(w, n) - S7;
  const a = t("5 năm");
  const b = t("50 triệu");
  const c = t("930");
  const years = 5;
  const won = Math.round(interpolate(frame, [b, b + 18], [0, 50], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const vnd = Math.round(interpolate(frame, [c, c + 18], [0, 930], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const sa = useSp(4, 12);
  const sb = useSp(b - 2, 12);
  const sc = useSp(c - 2, 12);
  const hit = (x: number) => (frame >= x + 12 && frame < x + 20 ? Math.sin(frame * 3) * 6 : 0);
  const box = (top: number, s: number, big: string, small: string, color: string, shake: number, size = 96) => (
    <div
      style={{
        position: "absolute",
        top,
        left: L + 20,
        width: W - 40,
        padding: "22px 30px",
        background: C.nen2,
        borderRadius: 22,
        borderLeft: `16px solid ${color}`,
        opacity: s,
        transform: `translateX(${(1 - s) * 120 + shake}px)`,
        boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
      }}
    >
      <div style={{ fontSize: 36, fontWeight: 800, color: C.mo }}>{small}</div>
      <div style={{ fontSize: size, fontWeight: 900, color, lineHeight: 1.1, whiteSpace: "nowrap" }}>{big}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Title top={175} line1="Ở HÀN, CẦN SA" line2="CÓ THỂ ĂN TỚI" color2={C.do} />
      {box(400, sa, `${years} NĂM TÙ`, "TÙ GIAM", C.do, hit(a))}
      {frame >= b - 3 && (
        <div style={{ position: "absolute", top: 640, left: L, width: W, textAlign: "center", fontSize: 50, fontWeight: 900, color: C.mo }}>
          HOẶC
        </div>
      )}
      {box(720, sb, `${won === 50 ? "50.000.000" : won + ".000.000"}₩`, "PHẠT TIỀN", C.vang, hit(b))}
      {box(980, sc, `≈ ${vnd} TRIỆU VNĐ`, "QUY ĐỔI", C.chu, hit(c), 78)}
    </AbsoluteFill>
  );
};

// ---------- Cảnh 8: vé đắt nhất lịch sử (dùng lại cho ảnh bìa) ----------
export const Ticket: React.FC<{ price: string; s?: number; top?: number }> = ({ price, s = 1, top = 520 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: L + 10,
      width: W - 20,
      height: 520,
      transform: `scale(${s}) rotate(-6deg)`,
      filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.6))",
    }}
  >
    <svg width="100%" height="100%" viewBox="0 0 800 520" preserveAspectRatio="none" style={{ position: "absolute" }}>
      <path
        d="M30 0 H770 a30 30 0 0 0 30 30 V200 a60 60 0 0 0 0 120 V490 a30 30 0 0 0 -30 30 H30 a30 30 0 0 0 -30 -30 V320 a60 60 0 0 0 0 -120 V30 a30 30 0 0 0 30 -30 Z"
        fill={C.vang}
      />
      <line x1={560} y1={40} x2={560} y2={480} stroke={C.den} strokeWidth={5} strokeDasharray="16 14" opacity={0.5} />
    </svg>
    <div style={{ position: "absolute", left: 60, top: 50, width: 470, color: C.den }}>
      <div style={{ fontSize: 44, fontWeight: 900 }}>VÉ VÀO CỬA</div>
      <div style={{ fontSize: 110, fontWeight: 900, lineHeight: 1.05 }}>찜질방</div>
      <div style={{ fontSize: 36, fontWeight: 800, marginTop: 10 }}>1 LẦN XÔNG HƠI</div>
      <div style={{ fontSize: 58, fontWeight: 900, color: C.do, marginTop: 28, whiteSpace: "nowrap" }}>{price}</div>
    </div>
    <div
      style={{
        position: "absolute",
        right: 10,
        top: 140,
        width: 180,
        textAlign: "center",
        fontSize: 40,
        fontWeight: 900,
        color: C.den,
        transform: "rotate(90deg) translateX(60px)",
        whiteSpace: "nowrap",
      }}
    >
      ADMIT ONE
    </div>
  </div>
);

const SceneTicket: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useSp(0, 10);
  const t = (w: string, n = 1) => at(w, n) - S8;
  const v = Math.round(interpolate(frame, [4, 30], [12000, 930000000], { extrapolateRight: "clamp", easing: (x) => x * x * x }));
  const shake = frame > 30 && frame < 40 ? Math.sin(frame * 3) * 8 : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
      <Title top={175} line1="GẦN 1 TỶ" line2="CHO 1 LẦN XÔNG HƠI" />
      <Ticket price={`${v.toLocaleString("de-DE")}đ`} s={0.85 + 0.15 * s} />
      <Stamp text="ĐẮT NHẤT LỊCH SỬ" delay={t("Vé")} top={1120} left={L + 60} size={72} rotate={-8} />
    </AbsoluteFill>
  );
};

// ---------- Cảnh 9: trục xuất ----------
const SceneDeport: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const t = (w: string, n = 1) => at(w, n) - S9;
  const fly = t("Xông");
  const p = useSp(0, 14);
  const plane = interpolate(frame, [fly, fly + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Title top={175} line1="NGƯỜI NƯỚC NGOÀI" line2="CÒN CÓ THỂ BỊ" color2={C.do} />
      <div
        style={{
          position: "absolute",
          top: 430,
          left: L + 180,
          width: 460,
          height: 620,
          background: "#5B1A2A",
          borderRadius: 26,
          boxShadow: "0 18px 40px rgba(0,0,0,0.55)",
          opacity: p,
          transform: `rotate(4deg) scale(${0.9 + 0.1 * p})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#E6C77A",
        }}
      >
        <div style={{ width: 150, height: 150, borderRadius: 75, border: "8px solid #E6C77A", marginBottom: 40 }} />
        <div style={{ fontSize: 58, fontWeight: 900, letterSpacing: 6 }}>PASSPORT</div>
      </div>
      <Stamp text="TRỤC XUẤT" delay={t("trục") - 2} top={560} left={L + 150} size={84} />
      <Stamp text="CẤM NHẬP CẢNH" delay={t("cấm") - 2} top={800} left={L + 90} size={66} rotate={8} />
      {frame >= fly && (
        <div
          style={{
            position: "absolute",
            left: interpolate(plane, [0, 1], [L, L + W - 100]),
            top: interpolate(plane, [0, 1], [1250, -200]) + (height - 1920),
            transform: "rotate(-40deg)",
          }}
        >
          <svg width={200} height={200} viewBox="0 0 100 100">
            <path d="M50 5 L56 40 L92 58 L92 66 L56 56 L54 82 L66 92 L66 96 L50 91 L34 96 L34 92 L46 82 L44 56 L8 66 L8 58 L44 40 Z" fill={C.chu} />
          </svg>
        </div>
      )}
      {frame >= fly && (
        <div style={{ position: "absolute", top: 1180, left: L, width: W, textAlign: "center", fontSize: 64, fontWeight: 900, color: C.vang }}>
          XÔNG XONG LÀ… BAY LUÔN
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Cảnh 10: lời khuyên (gọi lại cảnh 2) ----------
const SceneAdvice: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (w: string, n = 1) => at(w, n) - S10;
  const no = t("Ai");
  const s = useSp(no, 9);
  return (
    <AbsoluteFill>
      <Title top={175} line1="Ở HÀN: CẦN SA = MA TÚY" />
      <CheckRow top={330} text="XÔNG HƠI" ok delay={t("xông", 1) - 4} />
      <CheckRow top={465} text="ĂN TRỨNG" ok delay={t("trứng") - 4} />
      <CheckRow top={600} text="UỐNG SỮA CHUỐI" ok delay={t("sữa") - 4} />
      <CheckRow top={735} text="AI MỜI “HƠI LẠ”" ok={false} delay={no - 6} strike={no + 6} />
      {frame >= no && (
        <div
          style={{
            position: "absolute",
            top: 930,
            left: L,
            width: W,
            textAlign: "center",
            transform: `scale(${s}) rotate(-3deg)`,
          }}
        >
          <span style={{ display: "inline-block", background: C.do, color: C.chu, fontSize: 84, fontWeight: 900, padding: "10px 30px" }}>
            LẮC ĐẦU!
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Cảnh 11: CTA ----------
const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useSp(6, 7);
  const bob = Math.sin(frame / 6) * 10;
  return (
    <AbsoluteFill>
      <Title top={175} line1="TAG NGAY ĐỨA HAY RỦ" line2="BẠN ĐI 찜질방" />
      <div
        style={{
          position: "absolute",
          top: 520,
          left: L + W / 2 - 190,
          width: 380,
          height: 380,
          borderRadius: 190,
          background: C.vang,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${b}) translateY(${bob}px)`,
          boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
        }}
      >
        <span style={{ fontSize: 260, fontWeight: 900, color: C.den, lineHeight: 1 }}>@</span>
      </div>
      <div style={{ position: "absolute", top: 1080, left: L, width: W, textAlign: "center", fontSize: 32, fontWeight: 700, color: C.mo }}>
        Nguồn: SBS, YTN 9/12/2026
      </div>
    </AbsoluteFill>
  );
};

// ---------- Phụ đề ----------
const CAP_BOTTOM = 1920 - 440;

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions: CAPS, combineTokensWithinMilliseconds: 900 }),
    [],
  );
  const ms = (frame / fps) * 1000;
  const page = pages.find((p) => ms >= p.startMs && ms < p.startMs + p.durationMs);
  if (!page) return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 1920 - CAP_BOTTOM,
        left: L,
        width: W,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: C.chu,
          borderRadius: 18,
          padding: "14px 28px",
          maxWidth: W,
          textAlign: "center",
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.25,
          whiteSpace: "pre-wrap",
          boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
        }}
      >
        {page.tokens.map((t) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={t.fromMs} style={{ color: on ? C.do : C.den }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- Ghép ----------
const SCENES: [number, number, React.FC][] = [
  [0, S2, SceneHook],
  [S2, S3, SceneExpect],
  [S3, S4, SceneWho],
  [S4, S5, SceneSmell],
  [S5, S6, SceneTest],
  [S6, S7, SceneLegal],
  [S7, S8, ScenePenalty],
  [S8, S9, SceneTicket],
  [S9, S10, SceneDeport],
  [S10, S11, SceneAdvice],
  [S11, DURATION, SceneCTA],
];

const Fade: React.FC<{ children: React.ReactNode; len: number }> = ({ children, len }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 5, len - 4, len], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const Background: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, ${C.nen2}, ${C.nen} 70%)` }} />
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 2px, transparent 2px)",
        backgroundSize: "36px 36px",
      }}
    />
  </>
);

export const CanSa: React.FC = () => (
  <AbsoluteFill style={{ fontFamily }}>
    <Background />
    {SCENES.map(([from, to, S], i) => (
      <Sequence key={i} from={from} durationInFrames={to - from}>
        {i === 0 ? (
          <S />
        ) : (
          <Fade len={to - from}>
            <S />
          </Fade>
        )}
      </Sequence>
    ))}
    <Captions />
    <Audio src={f("voice.wav")} />
  </AbsoluteFill>
);

// ---------- Ảnh bìa ----------
export const CanSaBia: React.FC = () => (
  <AbsoluteFill style={{ fontFamily }}>
    <Background />
    <AbsoluteFill style={{ opacity: 0.35 }}>
      <Img src={f("hanh-lang.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
    <Siren strength={0.35} />
    <div style={{ position: "absolute", top: 200, left: L, width: W, textAlign: "center" }}>
      <div style={{ fontSize: 72, fontWeight: 900, color: C.chu, lineHeight: 1.1 }}>VÉ CHIM CHI BANG</div>
      <div
        style={{
          display: "inline-block",
          marginTop: 14,
          padding: "6px 22px",
          background: C.vang,
          color: C.den,
          fontSize: 64,
          fontWeight: 900,
          whiteSpace: "nowrap",
          transform: "rotate(-2deg)",
        }}
      >
        ĐẮT NHẤT HÀN QUỐC
      </div>
    </div>
    <Ticket price="1.000.000.000đ" top={560} />
    <div style={{ position: "absolute", top: 1130, left: L - 20, width: W + 40, textAlign: "center", transform: "rotate(-4deg)" }}>
      <span
        style={{
          fontSize: 150,
          whiteSpace: "nowrap",
          fontWeight: 900,
          color: C.do,
          WebkitTextStroke: `12px ${C.chu}`,
          paintOrder: "stroke fill",
          textShadow: "0 14px 0 rgba(0,0,0,0.4)",
        }}
      >
        1 TỶYYYY
      </span>
    </div>
    <div
      style={{
        position: "absolute",
        top: 1450,
        left: L,
        width: W,
        textAlign: "center",
      }}
    >
      <span style={{ background: C.do, color: C.chu, fontSize: 38, fontWeight: 900, padding: "6px 18px", borderRadius: 8 }}>
        TIN THẬT · 9/12
      </span>
    </div>
  </AbsoluteFill>
);
