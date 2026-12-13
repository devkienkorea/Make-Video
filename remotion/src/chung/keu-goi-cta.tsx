import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { vikof, type Theme } from "./theme";

export type KeuGoiCTAProps = {
  tieuDe: string;
  moTa?: string;
  hanhDong: string;
  theme?: Theme;
};

// Khung cuối video đưa hành động chính lên nền màu nhấn.
export const KeuGoiCTA = ({
  tieuDe,
  moTa,
  hanhDong,
  theme = vikof,
}: KeuGoiCTAProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame,
    fps,
    durationInFrames: Math.round(fps * 0.65),
    config: { damping: 16 },
  });

  return (
    <div
      style={{
        padding: "50px 42px",
        background: theme.the,
        color: theme.chu,
        borderRadius: 28,
        fontFamily: theme.fontFamily,
        transform: `translateY(${(1 - s) * 50}px)`,
        boxShadow: "0 12px 32px rgba(0,0,0,0.15)",
      }}
    >
      <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.1 }}>
        {tieuDe}
      </div>
      {moTa && (
        <div style={{ marginTop: 24, fontSize: 36, color: theme.chuPhu }}>
          {moTa}
        </div>
      )}
      <div
        style={{
          display: "inline-block",
          marginTop: 38,
          fontSize: 38,
          fontWeight: 900,
          padding: "16px 26px",
          background: theme.nhan,
          color: theme.trenNhan,
          borderRadius: 14,
        }}
      >
        {hanhDong}
      </div>
    </div>
  );
};
