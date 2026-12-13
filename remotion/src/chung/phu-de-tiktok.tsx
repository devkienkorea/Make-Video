import { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";

export type PhuDeTikTokProps = {
  captions: Caption[];
  mauChu?: string;
  mauDangDoc?: string;
  mauNen?: string;
  coChu?: number;
  viTri?: { tren?: number; duoi?: number; trai?: number; phai?: number };
  gomTrongMs?: number;
  fontFamily?: string;
  /** Không ghép chữ đầu câu sau vào trang của câu trước (khi khoảng nghỉ giữa câu ngắn). */
  ngatCuoiCau?: boolean;
};

// Giữ khoảng trắng đầu từ theo định dạng Caption của Remotion.
export const PhuDeTikTok = ({
  captions,
  mauChu = "#FFFFFF",
  mauDangDoc = "#FFE14D",
  mauNen = "#1E1E1E",
  coChu = 58,
  viTri,
  gomTrongMs = 900,
  fontFamily,
  ngatCuoiCau = false,
}: PhuDeTikTokProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame * 1000) / fps;
  const pages = useMemo(() => {
    const nhom: Caption[][] = [[]];
    for (const c of captions) {
      nhom[nhom.length - 1].push(c);
      if (ngatCuoiCau && /[.!?]$/.test(c.text.trim()) && !c.text.trim().endsWith("...")) nhom.push([]);
    }
    return nhom
      .filter((n) => n.length)
      .flatMap(
        (n) =>
          createTikTokStyleCaptions({
            captions: n,
            combineTokensWithinMilliseconds: gomTrongMs,
            breakOnSilenceAfterMilliseconds: 350,
          }).pages,
      );
  }, [captions, gomTrongMs, ngatCuoiCau]);
  const page = pages.find(
    (p) =>
      ms >= p.startMs &&
      ms < p.startMs + p.durationMs &&
      ms < (p.tokens[p.tokens.length - 1]?.toMs ?? p.startMs),
  );
  if (!page) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: viTri?.tren ?? 150,
        bottom: viTri?.duoi ?? 440,
        left: viTri?.trai ?? 90,
        right: viTri?.phai ?? 140,
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: mauNen,
          borderRadius: 18,
          padding: "14px 28px",
          maxWidth: "100%",
          boxSizing: "border-box",
          fontFamily,
          fontSize: coChu,
          fontWeight: 800,
          textAlign: "center",
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
          lineHeight: 1.25,
        }}
      >
        {page.tokens.map((token, i) => (
          <span
            key={i}
            style={{
              color:
                ms >= token.fromMs && ms < token.toMs ? mauDangDoc : mauChu,
            }}
          >
            {token.text}
          </span>
        ))}
      </div>
    </div>
  );
};
