import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { taiChinhHQ, type Theme } from "./theme";

export type TieuDeHookProps = {
  tieuDe: string;
  dongNhan?: string;
  coChu?: number;
  theme?: Theme;
};

// Hiện chữ ngay đầu cảnh và bật nhẹ về kích cỡ đầy đủ.
export const TieuDeHook = ({
  tieuDe,
  dongNhan,
  coChu = 94,
  theme = taiChinhHQ,
}: TieuDeHookProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame,
    fps,
    durationInFrames: Math.round(fps * 0.65),
    config: { damping: 14 },
  });

  return (
    <div
      style={{
        color: theme.chu,
        fontFamily: theme.fontFamily,
        fontWeight: 900,
        fontSize: coChu,
        lineHeight: 1.12,
        opacity: Math.min(1, 0.4 + s),
        transform: `translateY(${36 * (1 - s)}px) scale(${0.92 + 0.08 * s})`,
        transformOrigin: "left center",
        overflowWrap: "anywhere",
      }}
    >
      <div>{tieuDe}</div>
      {dongNhan && (
        <div
          style={{
            display: "inline-block",
            marginTop: 18,
            padding: "8px 20px",
            borderRadius: 12,
            background: theme.nhan,
            color: theme.trenNhan,
          }}
        >
          {dongNhan}
        </div>
      )}
    </div>
  );
};
