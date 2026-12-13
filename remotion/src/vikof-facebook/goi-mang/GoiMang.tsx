// Video: "Sang Hàn rồi còn đi xin wifi à?" — 2026-12-10-goi-mang-han-quoc
// Phong cách: nền xám ấm, thẻ trắng, điểm nhấn cam/vàng (theo video mẫu của người dùng)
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
import capsData from "../../../public/2026-12-10-goi-mang-han-quoc/captions.json";
import meta from "../../../public/2026-12-10-goi-mang-han-quoc/meta.json";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "800", "900"],
  subsets: ["vietnamese", "latin"],
});

const DIR = "2026-12-10-goi-mang-han-quoc";
const f = (p: string) => staticFile(`${DIR}/${p}`);

export const FPS = 30;

// ---------- Mốc thời gian lấy từ phụ đề (đọc lại giọng thì hình tự khớp) ----------
const CAPS = capsData as Caption[];
const toFrame = (ms: number) => Math.round((ms / 1000) * FPS);
// tìm từ (so khớp chính xác, có phân biệt hoa thường), lần xuất hiện thứ nth
const at = (word: string, nth = 1) => {
  let k = 0;
  for (const c of CAPS) {
    if (c.text.trim() === word && ++k === nth) return toFrame(c.startMs);
  }
  throw new Error(`Không thấy từ "${word}" (lần ${nth}) trong captions.json`);
};
const LAUGH_AT = toFrame(meta.laughAtMs);
const S2 = at("Bạn", 1) - 4;
const S3 = at("Nhưng") - 4;
const S6 = at("3Mbps") - 4; // đầu câu "3Mbps là đủ..."
const S7 = at("Không") - 4;
const S8 = at("Bạn", 2) - 4;
export const DURATION = toFrame(CAPS[CAPS.length - 1].endMs) + 45;

const C = {
  nen: "#EEEBE6",
  chu: "#1E1E1E",
  cam: "#F28C1B",
  vang: "#FFE14D",
  do: "#E5383B",
  xanh: "#2BA84A",
  trang: "#FFFFFF",
  xam: "#8A8580",
};

// Vùng an toàn TikTok: trên 150, dưới 420, phải 140
const L = 90;
const R = 170;
const W = 1080 - L - R; // 820

const useSpring = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

const Title: React.FC<{ top?: number; line1?: string; line2?: string; delay?: number }> = ({
  top = 180,
  line1,
  line2,
  delay = 0,
}) => {
  const s = useSpring(delay);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L,
        width: W,
        textAlign: "center",
        opacity: s,
        transform: `translateY(${(1 - s) * 30}px)`,
      }}
    >
      {line1 && (
        <div style={{ fontSize: 66, fontWeight: 900, color: C.chu, lineHeight: 1.15 }}>{line1}</div>
      )}
      {line2 && (
        <div
          style={{
            display: "inline-block",
            marginTop: 12,
            padding: "6px 22px",
            background: C.vang,
            color: C.cam,
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.15,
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
}> = ({ src, top, height, width = W, delay = 0, rotate = 0 }) => {
  const frame = useCurrentFrame();
  const s = useSpring(delay, 16);
  const zoom = interpolate(frame, [0, 200], [1.0, 1.08], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L + (W - width) / 2,
        width,
        height,
        background: C.trang,
        padding: 14,
        boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
        transform: `scale(${0.9 + 0.1 * s}) rotate(${rotate}deg)`,
        opacity: s,
      }}
    >
      <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
        <Img
          src={src}
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }}
        />
      </div>
    </div>
  );
};

const WifiIcon: React.FC<{ size: number; color: string; opacity?: number }> = ({
  size,
  color,
  opacity = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity }}>
    {[42, 28, 14].map((r, i) => (
      <path
        key={i}
        d={`M ${50 - r * 1.3} ${78 - r * 1.1} A ${r * 1.7} ${r * 1.7} 0 0 1 ${50 + r * 1.3} ${78 - r * 1.1}`}
        stroke={color}
        strokeWidth={9}
        fill="none"
        strokeLinecap="round"
      />
    ))}
    <circle cx={50} cy={80} r={7} fill={color} />
  </svg>
);

// ---------- Cảnh 1: hook + HAHAHA ----------

const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 8) % 2 === 0;
  const ha = useSpring(LAUGH_AT, 9);
  const shake = frame >= LAUGH_AT ? Math.sin(frame * 1.7) * 6 : 0;
  return (
    <AbsoluteFill>
      <Title top={175} line1="SANG HÀN RỒI" line2="VẪN ĐI XIN WIFI?" delay={-30} />
      <PhotoCard src={f("quan-cafe.png")} top={430} height={800} delay={-30} />
      <div
        style={{
          position: "absolute",
          top: 470,
          left: L + W - 210,
          width: 170,
          height: 170,
          borderRadius: 85,
          background: "rgba(255,255,255,0.92)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        }}
      >
        <WifiIcon size={120} color={C.do} opacity={blink ? 1 : 0.25} />
        <div
          style={{
            position: "absolute",
            width: 150,
            height: 10,
            background: C.do,
            borderRadius: 5,
            transform: "rotate(-40deg)",
          }}
        />
      </div>
      {frame >= LAUGH_AT && (
        <div
          style={{
            position: "absolute",
            top: 700,
            left: L,
            width: W,
            textAlign: "center",
            transform: `scale(${ha * 1.0}) rotate(${-8 + shake * 0.3}deg) translateX(${shake}px)`,
          }}
        >
          <span
            style={{
              fontSize: 170,
              fontWeight: 900,
              color: C.vang,
              WebkitTextStroke: `10px ${C.chu}`,
              paintOrder: "stroke fill",
              letterSpacing: 4,
              textShadow: "0 12px 0 rgba(0,0,0,0.25)",
            }}
          >
            HAHAHA
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Cảnh 2: gói 18.000₩ ----------
const ScenePrice: React.FC = () => {
  const drop = useSpring(0, 11);
  const stamp = useSpring(24, 10);
  const frame = useCurrentFrame();
  const q = frame > 40 ? Math.sin(frame * 0.9) * 6 : 0;
  return (
    <AbsoluteFill>
      <Title top={175} line1="BẠN NGHĨ GÓI NÀY" line2="RẺ NHẤT RỒI Á?" />
      <div
        style={{
          position: "absolute",
          top: 520,
          left: L + 90,
          width: W - 180,
          height: 520,
          background: C.trang,
          borderRadius: 28,
          boxShadow: "0 24px 50px rgba(0,0,0,0.18)",
          transform: `translateY(${(1 - drop) * -900}px) rotate(-4deg)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          borderTop: `22px solid ${C.cam}`,
        }}
      >
        <div style={{ fontSize: 48, fontWeight: 800, color: C.xam }}>GÓI MẠNG</div>
        <div style={{ fontSize: 150, fontWeight: 900, color: C.cam, lineHeight: 1.1 }}>18.000₩</div>
        <div style={{ fontSize: 44, fontWeight: 600, color: C.xam }}>/ tháng</div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 930,
          left: L + 300,
          padding: "10px 30px",
          border: `10px solid ${C.do}`,
          color: C.do,
          fontSize: 76,
          fontWeight: 900,
          borderRadius: 14,
          background: "rgba(255,255,255,0.85)",
          opacity: stamp,
          transform: `scale(${2.2 - 1.2 * stamp}) rotate(${-12 + q * 0.2}deg)`,
        }}
      >
        RẺ NHẤT?
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cảnh 3–5: biểu đồ cột ----------
const BASE = 1175; // đáy cột
const K = 12; // px mỗi nghìn won
const BAR_W = 270;
const COL_A = L + 60;
const COL_B = L + 60 + BAR_W + 120;

const Bar: React.FC<{
  x: number;
  bottom: number;
  h: number;
  color: string;
  label?: string;
  labelColor?: string;
  sub?: string;
  opacity?: number;
}> = ({ x, bottom, h, color, label, labelColor = C.chu, sub, opacity = 1 }) => (
  <div style={{ position: "absolute", left: x, top: bottom - h, width: BAR_W, height: h, opacity }}>
    <div
      style={{
        width: "100%",
        height: "100%",
        background: color,
        borderRadius: "16px 16px 0 0",
        boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
      }}
    />
    {label && (
      <div
        style={{
          position: "absolute",
          bottom: h + 12,
          width: "100%",
          textAlign: "center",
          lineHeight: 1.1,
        }}
      >
        {sub && <div style={{ fontSize: 34, fontWeight: 700, color: C.xam }}>{sub}</div>}
        <div style={{ fontSize: 48, fontWeight: 900, color: labelColor, whiteSpace: "nowrap", marginLeft: -40, marginRight: -40 }}>{label}</div>
      </div>
    )}
  </div>
);

const Chip: React.FC<{ top: number; text: string; strong: string; delay: number }> = ({
  top,
  text,
  strong,
  delay,
}) => {
  const s = useSpring(delay, 12);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L + 20,
        width: W - 40,
        display: "flex",
        alignItems: "center",
        background: C.trang,
        boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
        opacity: s,
        transform: `translateX(${(1 - s) * -80}px)`,
      }}
    >
      <div
        style={{
          background: C.xanh,
          color: C.trang,
          fontSize: 52,
          fontWeight: 900,
          padding: "16px 24px",
          minWidth: 190,
          textAlign: "center",
        }}
      >
        {strong}
      </div>
      <div style={{ fontSize: 44, fontWeight: 800, color: C.chu, padding: "0 24px" }}>{text}</div>
    </div>
  );
};

// mốc trong cảnh (frame tính từ đầu cảnh S3)
const WIFI_IN = at("nhà.") - S3;
const MERGE = at("Cộng") - S3;
const NEW_IN = at("Trong") - S3;
const CHIP1 = at("7GB") - S3;
const CHIP2 = at("3Mbps.") - S3;

const SceneChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (d: number, damping = 14) => spring({ frame: frame - d, fps, config: { damping } });

  const aIn = sp(0);
  const bIn = sp(WIFI_IN);
  const merge = sp(MERGE, 16);
  const newIn = sp(NEW_IN);

  const hA = 18 * K * aIn;
  const hB = 20 * K * bIn;
  // khi gộp: cột wifi bay sang chồng lên cột A
  const bX = interpolate(merge, [0, 1], [COL_B, COL_A]);
  const bBottom = interpolate(merge, [0, 1], [BASE, BASE - 18 * K]);
  const total = Math.round(interpolate(frame, [MERGE, MERGE + 25], [18, 38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
  const merged = frame >= MERGE;
  const photo = interpolate(frame, [MERGE - 10, MERGE], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mergedShake = frame >= MERGE + 20 && frame < MERGE + 32 ? Math.sin(frame * 3) * 8 : 0;

  const title =
    frame < MERGE
      ? { line1: "NHƯNG CÒN PHẢI", line2: "+ WIFI NHÀ" }
      : frame < NEW_IN
        ? { line1: "CỘNG LẠI", line2: "≈ 38.000₩ / THÁNG" }
        : { line1: "TRONG KHI CHỈ CẦN", line2: "22–23.000₩" };
  const titleKey = frame < MERGE ? 0 : frame < NEW_IN ? MERGE : NEW_IN;

  return (
    <AbsoluteFill style={{ transform: `translateX(${mergedShake}px)` }}>
      <Sequence from={titleKey} layout="none" key={titleKey}>
        <Title top={175} {...title} />
      </Sequence>
      {photo > 0 && (
        <div style={{ opacity: photo }}>
          <PhotoCard src={f("phong-tro.png")} top={400} height={330} width={600} delay={WIFI_IN - 6} rotate={2} />
        </div>
      )}
      {/* cột gói 18.000 */}
      <Bar
        x={COL_A}
        bottom={BASE}
        h={hA}
        color={C.cam}
        sub={merged ? undefined : "Gói mạng"}
        label={merged ? undefined : "18.000₩"}
      />
      {/* cột wifi nhà */}
      <Bar
        x={bX}
        bottom={bBottom}
        h={hB}
        color={merged ? "#F6B15E" : C.do}
        sub={merged ? undefined : "Wifi nhà"}
        label={merged ? (frame >= NEW_IN ? "≈38.000₩" : `≈${total}.000₩`) : "~20.000₩"}
        labelColor={merged ? C.do : C.chu}
        opacity={bIn > 0.01 ? 1 : 0}
      />
      {merged && frame >= NEW_IN && (
        <div
          style={{
            position: "absolute",
            left: COL_A,
            top: BASE + 14,
            width: BAR_W,
            textAlign: "center",
            fontSize: 36,
            fontWeight: 800,
            color: C.xam,
          }}
        >
          18K + wifi
        </div>
      )}
      {/* cột gói mới 22–23.000 */}
      {frame >= NEW_IN && (
        <>
          <Bar x={COL_B} bottom={BASE} h={23 * K * newIn} color={C.xanh} label="22–23.000₩" labelColor={C.xanh} />
          <div
            style={{
              position: "absolute",
              left: COL_B,
              top: BASE + 14,
              width: BAR_W,
              textAlign: "center",
              fontSize: 36,
              fontWeight: 800,
              color: C.xanh,
            }}
          >
            1 gói là đủ
          </div>
        </>
      )}
      {frame >= CHIP1 - 2 && <Chip top={380} strong="7GB" text="tốc độ cao" delay={CHIP1} />}
      {frame >= CHIP2 - 2 && <Chip top={500} strong="3Mbps" text="không giới hạn" delay={CHIP2} />}
    </AbsoluteFill>
  );
};

// ---------- Cảnh 6: 3Mbps làm được gì ----------
const NumberCard: React.FC<{ n: number; text: string; note?: string; top: number; delay: number }> = ({
  n,
  text,
  note,
  top,
  delay,
}) => {
  const s = useSpring(delay, 12);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L + 20,
        width: W - 40,
        height: 150,
        display: "flex",
        alignItems: "center",
        background: C.trang,
        boxShadow: "0 12px 26px rgba(0,0,0,0.12)",
        opacity: s,
        transform: `translateX(${(1 - s) * 120}px)`,
      }}
    >
      <div
        style={{
          width: 120,
          height: "100%",
          background: C.cam,
          color: C.trang,
          fontSize: 76,
          fontWeight: 900,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {n}
      </div>
      <div style={{ flex: 1, padding: "0 30px" }}>
        <div style={{ fontSize: 56, fontWeight: 900, color: C.chu }}>{text}</div>
        {note && <div style={{ fontSize: 36, fontWeight: 700, color: C.xam }}>{note}</div>}
      </div>
      <div style={{ fontSize: 76, fontWeight: 900, color: C.xanh, paddingRight: 30 }}>✓</div>
    </div>
  );
};

const SceneUse: React.FC = () => (
  <AbsoluteFill>
    <Title top={175} line1="3Mbps LÀM ĐƯỢC GÌ?" />
    <div style={{ position: "absolute", top: 300, left: L, width: W, textAlign: "center" }}>
      <WifiIcon size={170} color={C.xanh} />
    </div>
    <NumberCard n={1} text="LƯỚT WEB" top={540} delay={at("web,") - S6 - 4} />
    <NumberCard n={2} text="LƯỚT TIKTOK" top={730} delay={at("TikTok,") - S6 - 4} />
    <NumberCard n={3} text="XEM PHIM" note="chất lượng vừa vẫn ổn" top={920} delay={at("xem") - S6 - 4} />
  </AbsoluteFill>
);

// ---------- Cảnh 7: vừa đủ cho học sinh ----------
const Gauge: React.FC<{ top: number }> = ({ top }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 10, fps, config: { damping: 8, mass: 1.2 } });
  const angle = interpolate(s, [0, 1], [-90, 0]); // 0 = giữa
  const R0 = 250;
  const cx = L + W / 2;
  const seg = (a0: number, a1: number, color: string) => {
    const p = (a: number) => {
      const r = ((a - 90) * Math.PI) / 180;
      return `${R0 * Math.cos(r)} ${R0 * Math.sin(r)}`;
    };
    return <path d={`M ${p(a0)} A ${R0} ${R0} 0 0 1 ${p(a1)}`} stroke={color} strokeWidth={46} fill="none" />;
  };
  return (
    <svg
      width={W}
      height={R0 + 180}
      viewBox={`${-W / 2} ${-R0 - 100} ${W} ${R0 + 180}`}
      style={{ position: "absolute", top, left: cx - W / 2 }}
    >
      {seg(-90, -30, C.do)}
      {seg(-30, 30, C.xanh)}
      {seg(30, 90, C.cam)}
      <g transform={`rotate(${angle})`}>
        <path d={`M -14 0 L 0 ${-R0 + 30} L 14 0 Z`} fill={C.chu} />
      </g>
      <circle r={26} fill={C.chu} />
      <text x={-R0} y={70} fontSize={38} fontWeight={800} fill={C.do} textAnchor="middle" fontFamily={fontFamily}>
        CHẬM
      </text>
      <text x={0} y={-R0 - 0} dy={-36} fontSize={44} fontWeight={900} fill={C.xanh} textAnchor="middle" fontFamily={fontFamily}>
        VỪA
      </text>
      <text x={R0} y={70} fontSize={38} fontWeight={800} fill={C.cam} textAnchor="middle" fontFamily={fontFamily}>
        KHỎE
      </text>
    </svg>
  );
};

const SceneStudent: React.FC = () => (
  <AbsoluteFill>
    <Title top={175} line1="VỪA ĐỦ CHO" line2="HỌC SINH NHƯ MÌNH" />
    <PhotoCard src={f("ban-hoc.png")} top={420} height={430} width={720} delay={4} rotate={-2} />
    <Gauge top={830} />
  </AbsoluteFill>
);

// ---------- Cảnh 8: CTA ----------
const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const a = useSpring(0);
  const b = useSpring(10);
  const bubble = useSpring(40, 7);
  const bob = Math.sin(frame / 6) * 10;
  const card = (top: number, s: number, label: string, price: string, color: string, ok: boolean) => (
    <div
      style={{
        position: "absolute",
        top,
        left: L + 20,
        width: W - 40,
        height: 170,
        background: C.trang,
        display: "flex",
        alignItems: "center",
        boxShadow: "0 12px 26px rgba(0,0,0,0.12)",
        opacity: s,
        transform: `translateY(${(1 - s) * 40}px)`,
      }}
    >
      <div style={{ width: 22, height: "100%", background: color }} />
      <div style={{ flex: 1, padding: "0 28px" }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: C.xam }}>{label}</div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color,
            textDecoration: ok ? "none" : "line-through",
            textDecorationThickness: 8,
          }}
        >
          {price}
        </div>
      </div>
      <div style={{ fontSize: 90, fontWeight: 900, color, paddingRight: 30 }}>{ok ? "✓" : "✕"}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Title top={175} line1="BẠN ĐANG DÙNG" line2="GÓI NÀO?" />
      {card(430, a, "Gói 18K + wifi nhà", "≈38.000₩", C.do, false)}
      {card(630, b, "1 gói 7GB + 3Mbps", "22–23.000₩", C.xanh, true)}
      <div
        style={{
          position: "absolute",
          top: 880,
          left: L + W / 2 - 150,
          width: 300,
          height: 220,
          transform: `scale(${bubble}) translateY(${bob}px)`,
        }}
      >
        <svg width={300} height={240} viewBox="0 0 300 240">
          <path d="M30 20 H270 a20 20 0 0 1 20 20 V150 a20 20 0 0 1 -20 20 H120 L70 220 V170 H30 a20 20 0 0 1 -20 -20 V40 a20 20 0 0 1 20 -20 Z" fill={C.cam} />
          <circle cx={95} cy={95} r={16} fill={C.trang} />
          <circle cx={150} cy={95} r={16} fill={C.trang} />
          <circle cx={205} cy={95} r={16} fill={C.trang} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Logo VIKOF Mobile: góc trên trái, suốt video ----------
const LOGO_SPACE = 95;
const Logo: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 160,
      left: L,
      height: 96,
      padding: "13px 24px",
      background: C.trang,
      borderRadius: 48,
      boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
      display: "flex",
      alignItems: "center",
    }}
  >
    <Img src={f("logo.png")} style={{ height: 70 }} />
  </div>
);

// ---------- Phụ đề ----------
const CAP_BOTTOM = 1920 - 440;

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: capsData as Caption[],
        combineTokensWithinMilliseconds: 900,
      }),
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
          padding: "16px 28px",
          maxWidth: W,
          textAlign: "center",
          fontSize: 60,
          fontWeight: 800,
          lineHeight: 1.25,
          whiteSpace: "pre-wrap",
        }}
      >
        {page.tokens.map((t) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={t.fromMs} style={{ color: on ? C.vang : C.trang }}>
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
  [S2, S3, ScenePrice],
  [S3, S6, SceneChart],
  [S6, S7, SceneUse],
  [S7, S8, SceneStudent],
  [S8, DURATION, SceneCTA],
];

const Fade: React.FC<{ children: React.ReactNode; len: number }> = ({ children, len }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 6, len - 5, len], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const GoiMang: React.FC = () => (
  <AbsoluteFill style={{ background: C.nen, fontFamily }}>
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(rgba(0,0,0,0.07) 2px, transparent 2px)",
        backgroundSize: "36px 36px",
      }}
    />
    <AbsoluteFill style={{ transform: `translateY(${LOGO_SPACE}px)` }}>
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
    </AbsoluteFill>
    <Logo />
    <Captions />
    <Audio src={f("voice.wav")} />
    <Sequence from={LAUGH_AT}>
      <Audio src={f("cuoi.mp3")} volume={0.9} />
    </Sequence>
  </AbsoluteFill>
);
