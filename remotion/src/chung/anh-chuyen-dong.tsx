import type { CSSProperties } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const goc = {
  tam: "center",
  trai: "left center",
  phai: "right center",
  len: "center top",
  xuong: "center bottom",
} as const;

export type AnhChuyenDongProps = {
  src: string;
  alt: string;
  huong?: keyof typeof goc;
  zoom?: number;
  soFrame?: number;
  style?: CSSProperties;
};

// Phóng ảnh về phía đã chọn, giữ ảnh phủ kín khung.
export const AnhChuyenDong = ({
  src,
  alt,
  huong = "tam",
  zoom = 1.12,
  soFrame,
  style,
}: AnhChuyenDongProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(
    frame,
    [0, Math.max(1, (soFrame ?? durationInFrames) - 1)],
    [1, Math.max(1, zoom)],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div
      style={{ width: "100%", height: "100%", ...style, overflow: "hidden" }}
    >
      <Img
        src={src}
        alt={alt}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "cover",
          transform: `scale(${scale})`,
          transformOrigin: goc[huong],
        }}
      />
    </div>
  );
};
