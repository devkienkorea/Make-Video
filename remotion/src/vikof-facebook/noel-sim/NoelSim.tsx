// Video: "Noel đừng tặng nồi cơm điện!" — vikof-facebook/jobs/2026-12-13-noel-sim-nhan-qua
// Hài vợ chồng: tặng nồi cơm → sim dùng qua 8 tháng inbox em Kiên nhận quà trang điểm hàng hiệu.
// 2 phương án hình: "a" = ảnh AI hoạt hình 3D, "b" = ảnh/footage của người dùng (cùng tên file, thư mục b/).
import React from "react";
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
import type { Caption } from "@remotion/captions";
import { loadFont } from "@remotion/google-fonts/BeVietnamPro";
import { AnhChuyenDong, LogoGoc, PhuDeTikTok } from "../../chung";
import capsData from "../../../public/2026-12-13-noel-sim-nhan-qua/captions.json";

const { fontFamily } = loadFont("normal", {
  weights: ["700", "800", "900"],
  subsets: ["vietnamese", "latin"],
});

const DIR = "2026-12-13-noel-sim-nhan-qua";
const f = (p: string) => staticFile(`${DIR}/${p}`);
export const FPS = 30;

// ---------- Mốc thời gian lấy từ phụ đề (đọc lại giọng thì hình tự khớp) ----------
const CAPS = capsData as Caption[];
const toFrame = (ms: number) => Math.round((ms / 1000) * FPS);
const at = (word: string, nth = 1) => {
  let k = 0;
  for (const c of CAPS) if (c.text.trim() === word && ++k === nth) return toFrame(c.startMs);
  throw new Error(`Không thấy từ "${word}" (lần ${nth}) trong captions.json`);
};
const S2 = at("Năm", 1) - 3; // Năm ngoái…
const S3 = at("Năm", 2) - 3; // Năm nay thì khỏi lo
const S4 = at("Mà") - 3;
const S5 = at("Một") - 3;
const S6 = at("Anh", 2) - 3; // Anh nào còn bí quà
export const DURATION = toFrame(CAPS[CAPS.length - 1].endMs) + 50;

const C = {
  hong: "#E8467C",
  hongDam: "#C2185B",
  hongNhat: "#FFE3EC",
  kem: "#FFF7F2",
  chu: "#2A1A22",
  vang: "#FFE14D",
  do: "#E5383B",
  xanh: "#2BA84A",
  trang: "#FFFFFF",
  logoXanh: "#1F3F99",
  logoCam: "#F28C1B",
};

// Vùng an toàn TikTok: trên 150, dưới 420, phải 140
const L = 70;
const R = 150;

const useSp = (delay = 0, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

// ---------- Khối dùng chung ----------
const Tuyet: React.FC<{ n?: number; mau?: string }> = ({ n = 36, mau = "rgba(255,255,255,0.85)" }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const x = (i * 137.5) % 1080;
        const sp = 1.2 + ((i * 7) % 5) * 0.4;
        const y = ((i * 211 + frame * sp * 2) % 2100) - 100;
        const s = 6 + ((i * 13) % 4) * 4;
        const dx = Math.sin((frame + i * 20) / 25) * 14;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + dx,
              top: y,
              width: s,
              height: s,
              borderRadius: s,
              background: mau,
              filter: "blur(1px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const NenHong: React.FC = () => (
  <AbsoluteFill
    style={{ background: `radial-gradient(circle at 50% 30%, #FFF0F5 0%, ${C.hongNhat} 45%, #F7B6CC 100%)` }}
  >
    <Tuyet />
  </AbsoluteFill>
);

const AnhNen: React.FC<{ src: string; huong?: "tam" | "trai" | "phai" | "len" | "xuong"; zoom?: number }> = ({
  src,
  huong = "tam",
  zoom = 1.12,
}) => (
  <AbsoluteFill>
    <AnhChuyenDong src={src} alt="" huong={huong} zoom={zoom} />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.55) 100%)",
      }}
    />
  </AbsoluteFill>
);

// Chữ to nảy lên, viền đậm
const ChuNay: React.FC<{
  dong: string[];
  top: number;
  delay?: number;
  co?: number;
  mau?: string;
  vien?: string;
  nen?: string;
  xoay?: number;
  rung?: boolean;
}> = ({ dong, top, delay = 0, co = 92, mau = C.trang, vien = C.chu, nen, xoay = 0, rung = false }) => {
  const frame = useCurrentFrame();
  const s = useSp(delay, 10);
  if (frame < delay) return null;
  const shake = rung ? Math.sin((frame - delay) * 2.2) * Math.max(0, 10 - (frame - delay)) : 0;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L,
        right: R,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${interpolate(s, [0, 1], [0.4, 1])}) rotate(${xoay}deg) translateX(${shake}px)`,
        opacity: interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      {dong.map((d, i) => (
        <div
          key={i}
          style={{
            fontFamily,
            fontWeight: 900,
            fontSize: co,
            lineHeight: 1.08,
            color: mau,
            textAlign: "center",
            WebkitTextStroke: nen ? undefined : `10px ${vien}`,
            paintOrder: "stroke fill",
            background: nen,
            padding: nen ? "8px 26px" : undefined,
            borderRadius: nen ? 22 : undefined,
            marginTop: i ? 10 : 0,
          }}
        >
          {d}
        </div>
      ))}
    </div>
  );
};

// Nhãn nhỏ dạng sticker
const Nhan: React.FC<{
  text: string;
  top: number;
  left?: number;
  delay?: number;
  nen?: string;
  mau?: string;
  co?: number;
  xoay?: number;
}> = ({ text, top, left = L, delay = 0, nen = C.trang, mau = C.chu, co = 54, xoay = -3 }) => {
  const frame = useCurrentFrame();
  const s = useSp(delay, 9);
  if (frame < delay) return null;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        fontFamily,
        fontWeight: 900,
        fontSize: co,
        color: mau,
        background: nen,
        padding: "14px 30px",
        borderRadius: 28,
        boxShadow: "0 10px 24px rgba(0,0,0,0.25)",
        transform: `scale(${s}) rotate(${xoay}deg)`,
        transformOrigin: "left center",
      }}
    >
      {text}
    </div>
  );
};

const Dem: React.FC<{ den: number; delay: number; dai?: number }> = ({ den, delay, dai = 24 }) => {
  const frame = useCurrentFrame();
  return <>{Math.round(interpolate(frame, [delay, delay + dai], [0, den], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))}</>;
};

// ---------- Cảnh ----------
// S1: hook — quà Noel = nồi cơm điện?!
const Canh1: React.FC<{ anh: (p: string) => string }> = ({ anh }) => {
  const noi = at("nồi");
  return (
    <AbsoluteFill>
      <AnhNen src={anh("s1-noi-com.png")} huong="tam" zoom={1.18} />
      <Sequence durationInFrames={noi} layout="none">
        <ChuNay dong={["NOEL NÀY", "TẶNG CHỊ NHÀ GÌ?"]} top={280} co={80} />
      </Sequence>
      <Sequence from={noi} layout="none">
        <ChuNay dong={["QUÀ NOEL", "= NỒI CƠM ĐIỆN?!"]} top={280} co={84} mau={C.vang} vien={C.do} rung />
      </Sequence>
    </AbsoluteFill>
  );
};

// S2: năm ngoái — cười 1 lần, im lặng 37 ngày
const Canh2: React.FC<{ anh: (p: string) => string }> = ({ anh }) => {
  const mot = at("một") - S2;
  const roi = at("Rồi", 1) - S2;
  return (
    <AbsoluteFill>
      <AnhNen src={anh("s2-quay-lung.png")} huong="phai" zoom={1.14} />
      <ChuNay dong={["NĂM NGOÁI…"]} top={280} co={88} />
      <Nhan text="😐 Cười: 1 lần" top={420} delay={mot} />
      <Sequence from={roi} layout="none">
        <div style={{ position: "absolute", top: 560, left: L }}>
          <ImLang delay={0} />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
const ImLang: React.FC<{ delay: number }> = ({ delay }) => {
  const s = useSp(delay, 9);
  return (
    <div
      style={{
        fontFamily,
        fontWeight: 900,
        fontSize: 58,
        color: C.trang,
        background: C.do,
        padding: "14px 30px",
        borderRadius: 28,
        boxShadow: "0 10px 24px rgba(0,0,0,0.3)",
        transform: `scale(${s}) rotate(2deg)`,
        transformOrigin: "left center",
      }}
    >
      🤐 Im lặng: <Dem den={37} delay={delay} /> ngày
    </div>
  );
};

// 8 ô tháng đánh dấu lần lượt
const TamThang: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 600,
        left: L,
        right: R,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 22,
      }}
    >
      {Array.from({ length: 8 }, (_, i) => {
        const on = frame >= delay + i * 3;
        const s = spring({ frame: frame - delay - i * 3, fps: FPS, config: { damping: 10 } });
        return (
          <div
            key={i}
            style={{
              height: 170,
              borderRadius: 26,
              background: on ? C.hong : C.trang,
              color: on ? C.trang : C.hongDam,
              boxShadow: "0 8px 18px rgba(194,24,91,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              fontFamily,
              fontWeight: 900,
              transform: `scale(${on ? 0.85 + s * 0.15 : 0.85})`,
            }}
          >
            <div style={{ fontSize: 34 }}>THÁNG</div>
            <div style={{ fontSize: 64, lineHeight: 1 }}>{on ? "✓" : i + 1}</div>
          </div>
        );
      })}
    </div>
  );
};

// S3: năm nay khỏi lo — sim dùng qua 8 tháng → inbox nhận quà
const Canh3: React.FC = () => {
  const sim = at("Sim") - S3;
  const inbox = at("inbox", 1) - S3;
  const son = at("son", 1) - S3;
  const s = useSp(son, 13);
  const frame = useCurrentFrame();
  const lap = Math.sin(frame / 6) * 0.5 + 0.5;
  return (
    <AbsoluteFill>
      <NenHong />
      <Sequence durationInFrames={sim} layout="none">
        <ChuNay dong={["NĂM NAY", "KHỎI LO! 😎"]} top={420} co={120} mau={C.hong} vien={C.trang} />
      </Sequence>
      <Sequence from={sim} layout="none">
        <ChuNay dong={["SIM DÙNG QUA", "8 THÁNG?"]} top={270} co={92} mau={C.hongDam} vien={C.trang} />
      </Sequence>
      <Sequence from={sim} durationInFrames={son - sim} layout="none">
        <TamThang delay={4} />
      </Sequence>
      <Sequence from={inbox} layout="none">
        <ChuNay dong={["→ INBOX NHẬN QUÀ 🎁"]} top={490} co={60} mau={C.trang} nen={C.hong} />
      </Sequence>
      {frame >= son ? (
        <div
          style={{
            position: "absolute",
            top: 620,
            left: L + 10,
            right: R - 10,
            borderRadius: 36,
            overflow: "hidden",
            border: `8px solid ${C.trang}`,
            boxShadow: `0 20px 50px rgba(194,24,91,${0.3 + lap * 0.2})`,
            transform: `translateY(${interpolate(s, [0, 1], [500, 0])}px) scale(${interpolate(s, [0, 1], [0.7, 1])})`,
          }}
        >
          <Img src={f("san-pham.png")} style={{ width: "100%", display: "block" }} />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              padding: "14px 0",
              textAlign: "center",
              fontFamily,
              fontWeight: 900,
              fontSize: 44,
              color: C.trang,
              background: "linear-gradient(90deg, #C2185B, #E8467C)",
            }}
          >
            ✨ QUÀ HÀNG HIỆU ✨
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// S4: sim làm ở đâu cũng được — mọi quán đều chạy về em Kiên
const Quan: React.FC<{ ten: string; top: number; delay: number }> = ({ ten, top, delay }) => {
  const s = useSp(delay, 12);
  const frame = useCurrentFrame();
  if (frame < delay) return null;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: L,
        width: 330,
        padding: "22px 0",
        borderRadius: 26,
        background: C.trang,
        boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        fontFamily,
        fontWeight: 800,
        fontSize: 46,
        color: C.chu,
        textAlign: "center",
        transform: `translateX(${interpolate(s, [0, 1], [-420, 0])}px)`,
      }}
    >
      🏪 {ten}
    </div>
  );
};
const MuiTen: React.FC<{ y1: number; delay: number }> = ({ y1, delay }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x1 = L + 340;
  const x2 = 640;
  const y2 = 880;
  const len = Math.hypot(x2 - x1, y2 - y1);
  return (
    <svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920}>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={C.hong}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
      />
    </svg>
  );
};
const Canh4: React.FC = () => {
  const quan = at("quán") - S4;
  const qua3 = at("qua", 3) - S4;
  const coQua = at("có", 1) - S4; // "là có quà hết!" (câu 9)
  const sK = useSp(qua3, 11);
  const sTem = useSp(coQua, 8);
  const frame = useCurrentFrame();
  const ys = [640, 840, 1040];
  return (
    <AbsoluteFill style={{ background: C.kem }}>
      <Tuyet n={20} mau="rgba(232,70,124,0.25)" />
      <ChuNay dong={["SIM LÀM Ở ĐÂU", "CŨNG ĐƯỢC ✅"]} top={280} co={90} mau={C.hong} vien={C.trang} />
      {["Quán A", "Quán B", "Quán C"].map((t, i) => (
        <Quan key={t} ten={t} top={ys[i]} delay={quan + i * 5} />
      ))}
      {ys.map((y, i) => (
        <MuiTen key={i} y1={y + 50} delay={qua3 - 8 + i * 3} />
      ))}
      {frame >= qua3 ? (
        <div
          style={{
            position: "absolute",
            top: 740,
            left: 600,
            width: 320,
            height: 280,
            borderRadius: 40,
            background: `linear-gradient(160deg, ${C.hong}, ${C.hongDam})`,
            boxShadow: "0 16px 40px rgba(194,24,91,0.4)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily,
            fontWeight: 900,
            color: C.trang,
            transform: `scale(${sK})`,
          }}
        >
          <div style={{ fontSize: 90 }}>🎁</div>
          <div style={{ fontSize: 50 }}>EM KIÊN</div>
        </div>
      ) : null}
      {frame >= coQua ? (
        <div
          style={{
            position: "absolute",
            top: 1130,
            left: 330,
            fontFamily,
            fontWeight: 900,
            fontSize: 70,
            color: C.do,
            border: `8px solid ${C.do}`,
            borderRadius: 18,
            padding: "6px 24px",
            background: "rgba(255,255,255,0.9)",
            transform: `rotate(-10deg) scale(${interpolate(sTem, [0, 1], [2.4, 1])})`,
            opacity: interpolate(sTem, [0, 0.2], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          CÓ QUÀ HẾT!
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// S5: 1 người nhận quà = 2 người vui (+ mẹ vợ)
const Polaroid: React.FC<{ src: string; delay: number; top: number; left: number; w: number; xoay: number; chu: string }> = ({
  src,
  delay,
  top,
  left,
  w,
  xoay,
  chu,
}) => {
  const s = useSp(delay, 11);
  const frame = useCurrentFrame();
  if (frame < delay) return null;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        width: w,
        background: C.trang,
        padding: "14px 14px 0",
        borderRadius: 12,
        boxShadow: "0 16px 36px rgba(0,0,0,0.25)",
        transform: `rotate(${xoay}deg) scale(${s})`,
      }}
    >
      <Img src={src} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 6, display: "block" }} />
      <div style={{ fontFamily, fontWeight: 800, fontSize: 38, color: C.chu, textAlign: "center", padding: "10px 0 12px" }}>
        {chu}
      </div>
    </div>
  );
};
const Canh5: React.FC<{ anh: (p: string) => string }> = ({ anh }) => {
  const hai = at("hai") - S5;
  const gia = at("gia") - S5;
  const anhDuoc = at("Anh", 1) - S5;
  const chi = at("chị", 3) - S5;
  const me = at("mẹ") - S5;
  return (
    <AbsoluteFill>
      <NenHong />
      <Sequence durationInFrames={anhDuoc} layout="none">
        <ChuNay dong={["1 NGƯỜI NHẬN QUÀ"]} top={330} co={84} mau={C.hongDam} vien={C.trang} />
        <ChuNay dong={["= 2 NGƯỜI VUI 😍"]} top={470} co={84} mau={C.trang} nen={C.hong} delay={hai} />
        <ChuNay dong={["GIA ĐÌNH HẠNH PHÚC ❤️"]} top={640} co={64} mau={C.hongDam} vien={C.trang} delay={gia} />
      </Sequence>
      <Polaroid src={anh("s5-anh-dien-thoai.png")} delay={anhDuoc} top={250} left={L} w={380} xoay={-4} chu="Anh: +1 điểm" />
      <Polaroid src={anh("s5-chi-to-son.png")} delay={chi} top={290} left={490} w={380} xoay={4} chu="Chị: có son 💄" />
      <Polaroid src={anh("s5-me-vo.png")} delay={me} top={860} left={300} w={340} xoay={-2} chu="Mẹ vợ: 👍" />
    </AbsoluteFill>
  );
};

// S6: CTA — inbox em Kiên, tag anh nhà
const Canh6: React.FC<{ anh: (p: string) => string }> = ({ anh }) => {
  const inbox = at("inbox", 2) - S6;
  const con = at("Còn") - S6;
  const s = useSp(inbox, 12);
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AnhNen src={anh("s6-tang-qua.png")} huong="len" zoom={1.12} />
      <Tuyet n={28} />
      {frame >= inbox ? (
        <div
          style={{
            position: "absolute",
            top: 250,
            left: L,
            right: R,
            background: C.trang,
            borderRadius: 36,
            padding: "26px 20px 30px",
            textAlign: "center",
            fontFamily,
            boxShadow: "0 16px 40px rgba(0,0,0,0.3)",
            transform: `translateY(${interpolate(s, [0, 1], [-300, 0])}px)`,
          }}
        >
          <div style={{ fontWeight: 900, fontSize: 76, color: C.hong }}>INBOX EM KIÊN 💬</div>
          <div style={{ fontWeight: 800, fontSize: 44, color: C.chu, marginTop: 6 }}>tư vấn quà Noel cho chị nhà</div>
          <div
            style={{
              marginTop: 18,
              display: "inline-block",
              fontWeight: 900,
              fontSize: 66,
              color: C.trang,
              background: C.logoXanh,
              borderRadius: 20,
              padding: "6px 28px",
            }}
          >
            📞 010-5531-1997
          </div>
        </div>
      ) : null}
      <Sequence from={con} layout="none">
        <ChuNay dong={["CÁC CHỊ ƠI, TAG ANH NHÀ", "VÀO ĐÂY 👇"]} top={1110} co={54} mau={C.trang} nen={C.hong} xoay={-2} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------- Âm thanh phụ ----------
const SFX: React.FC<{ at: number; src: string; vol?: number }> = ({ at: from, src, vol = 0.6 }) => (
  <Sequence from={Math.max(0, from)} layout="none">
    <Audio src={f(`sfx/${src}`)} volume={vol} />
  </Sequence>
);

export type NoelSimProps = { phuongAn: "a" | "b" };

export const NoelSim: React.FC<NoelSimProps> = ({ phuongAn }) => {
  const anh = (p: string) => f(`${phuongAn}/${p}`);
  return (
    <AbsoluteFill style={{ background: C.kem, fontFamily }}>
      <Sequence durationInFrames={S2}>
        <Canh1 anh={anh} />
      </Sequence>
      <Sequence from={S2} durationInFrames={S3 - S2}>
        <Canh2 anh={anh} />
      </Sequence>
      <Sequence from={S3} durationInFrames={S4 - S3}>
        <Canh3 />
      </Sequence>
      <Sequence from={S4} durationInFrames={S5 - S4}>
        <Canh4 />
      </Sequence>
      <Sequence from={S5} durationInFrames={S6 - S5}>
        <Canh5 anh={anh} />
      </Sequence>
      <Sequence from={S6}>
        <Canh6 anh={anh} />
      </Sequence>

      <LogoGoc src={f("logo.png")} alt="VIKOF Mobile" />
      <PhuDeTikTok
        captions={CAPS}
        fontFamily={fontFamily}
        coChu={60}
        mauDangDoc={C.vang}
        mauNen="rgba(42,26,34,0.88)"
        ngatCuoiCau
      />

      <Audio src={f("voice.wav")} />
      <SFX at={at("nồi") - 2} src="scratch.wav" vol={0.7} />
      {[S2, S3, S4, S5, S6].map((s) => (
        <SFX key={s} at={s - 4} src="whoosh.wav" vol={0.45} />
      ))}
      <SFX at={at("một")} src="pop.wav" />
      <SFX at={at("Rồi", 1)} src="buzzer.wav" vol={0.35} />
      <SFX at={at("son", 1)} src="long-lanh.wav" vol={0.6} />
      <SFX at={at("quán")} src="pop.wav" />
      <SFX at={at("có", 1)} src="tem.wav" vol={0.6} />
      <SFX at={at("hai")} src="long-lanh.wav" vol={0.4} />
      <SFX at={at("mẹ")} src="pop.wav" />
      <SFX at={at("inbox", 2)} src="ding.wav" vol={0.45} />
    </AbsoluteFill>
  );
};
