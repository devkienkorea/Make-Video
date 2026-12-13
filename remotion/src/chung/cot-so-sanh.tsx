import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { taiChinhHQ, type Theme } from "./theme";

export type CotSoSanhProps = {
  cot: readonly { nhan: string; giaTri: number; mau?: string }[];
  donVi?: string;
  caoToiDa?: number;
  theme?: Theme;
};

// Các cột dùng chung thang đo và mọc lên từ cùng đường đáy.
export const CotSoSanh = ({
  cot,
  donVi,
  caoToiDa = 370,
  theme = taiChinhHQ,
}: CotSoSanhProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lonNhat = Math.max(0, ...cot.map(({ giaTri }) => giaTri)) || 1;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cot.length}, minmax(0, 1fr))`,
        columnGap: 26,
        fontFamily: theme.fontFamily,
        color: theme.chu,
      }}
    >
      {cot.map(({ nhan, giaTri, mau }, i) => {
        const s = interpolate(frame / fps, [i * 0.1, i * 0.1 + 0.7], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateRows: "subgrid",
              gridRow: "span 2",
              alignItems: "end",
              minWidth: 0,
              textAlign: "center",
              overflowWrap: "anywhere",
            }}
          >
            <div>
              <div style={{ fontSize: 42, fontWeight: 900, marginBottom: 12 }}>
                {giaTri.toLocaleString("vi-VN")}
                {donVi && ` ${donVi}`}
              </div>
              <div
                style={{
                  height: caoToiDa * (Math.max(0, giaTri) / lonNhat) * s,
                  background: mau ?? theme.nhan,
                  borderRadius: "16px 16px 0 0",
                }}
              />
            </div>
            <div
              style={{
                borderTop: `4px solid ${theme.chuPhu}`,
                paddingTop: 14,
                fontSize: 30,
                fontWeight: 700,
                alignSelf: "start",
              }}
            >
              {nhan}
            </div>
          </div>
        );
      })}
    </div>
  );
};
