import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { taiChinhHQ, type Theme } from "./theme";

export type TheSoProps = {
  giaTri: number;
  nhan: string;
  donVi?: string;
  nguon?: string;
  soLe?: number;
  theme?: Theme;
};

// Đếm lên trong một giây và định dạng số theo tiếng Việt.
export const TheSo = ({
  giaTri,
  nhan,
  donVi,
  nguon,
  soLe = 0,
  theme = taiChinhHQ,
}: TheSoProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const so = interpolate(frame, [0, fps], [0, giaTri], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        background: theme.the,
        color: theme.chu,
        fontFamily: theme.fontFamily,
        borderRadius: 24,
        padding: "34px 38px",
      }}
    >
      <div style={{ fontSize: 39, fontWeight: 700 }}>{nhan}</div>
      <div
        style={{
          color: theme.nhan,
          fontSize: 108,
          fontWeight: 900,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {so.toLocaleString("vi-VN", {
          minimumFractionDigits: soLe,
          maximumFractionDigits: soLe,
        })}
        {donVi && <span style={{ fontSize: 43, marginLeft: 14 }}>{donVi}</span>}
      </div>
      {nguon && (
        <div style={{ fontSize: 24, color: theme.chuPhu }}>Nguồn: {nguon}</div>
      )}
    </div>
  );
};
