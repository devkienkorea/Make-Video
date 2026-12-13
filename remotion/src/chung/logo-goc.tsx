import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type LogoGocProps = {
  src: string;
  alt: string;
  tren?: number;
  trai?: number;
  cao?: number;
  mauNen?: string;
};

// Logo hiện dần trong nửa giây kể từ đầu cảnh.
export const LogoGoc = ({
  src,
  alt,
  tren = 160,
  trai = 90,
  cao = 70,
  mauNen = "#FFFFFF",
}: LogoGocProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame / fps, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: tren,
        left: trai,
        opacity,
        background: mauNen,
        padding: "13px 24px",
        borderRadius: 48,
        display: "flex",
        boxShadow: "0 6px 16px rgba(0,0,0,0.16)",
      }}
    >
      <Img src={src} alt={alt} style={{ height: cao, width: "auto" }} />
    </div>
  );
};
