import { useCurrentFrame, useVideoConfig } from "remotion";
import { taiChinhHQ, type Theme } from "./theme";

export type TheNguonProps = {
  nguon: string;
  duoi?: number;
  hienCuoiFrame?: number;
  theme?: Theme;
};

// Đặt trong Sequence của cảnh để tính số frame cuối cảnh.
export const TheNguon = ({
  nguon,
  duoi = 445,
  hienCuoiFrame = 60,
  theme = taiChinhHQ,
}: TheNguonProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  if (frame < durationInFrames - hienCuoiFrame) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: duoi,
        left: 90,
        right: 140,
        padding: "14px 24px",
        borderRadius: 12,
        borderLeft: `6px solid ${theme.nhan}`,
        background: theme.the,
        color: theme.chuPhu,
        fontFamily: theme.fontFamily,
        fontSize: 26,
        fontWeight: 700,
      }}
    >
      Nguồn: {nguon}
    </div>
  );
};
