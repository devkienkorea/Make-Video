import { interpolate, useCurrentFrame } from "remotion";
import { taiChinhHQ, type Theme } from "./theme";

export type DongThoiGianProps = {
  moc: readonly { ngay: string; noiDung: string; treFrame?: number }[];
  theme?: Theme;
};

// Mỗi mốc hiện lần lượt theo thứ tự hoặc frame được chỉ định.
export const DongThoiGian = ({
  moc,
  theme = taiChinhHQ,
}: DongThoiGianProps) => {
  const frame = useCurrentFrame();
  return (
    <ol
      style={{
        margin: 0,
        padding: 0,
        listStyle: "none",
        color: theme.chu,
        fontFamily: theme.fontFamily,
      }}
    >
      {moc.map(({ ngay, noiDung, treFrame }, i) => {
        const s = interpolate(frame - (treFrame ?? i * 10), [0, 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <li key={i} style={{ display: "flex", gap: 25, opacity: s }}>
            <div style={{ width: 32, flexShrink: 0, position: "relative" }}>
              {i < moc.length - 1 && (
                <div
                  style={{
                    position: "absolute",
                    background: theme.chuPhu,
                    width: 4,
                    left: 14,
                    top: 26,
                    bottom: -26,
                  }}
                />
              )}
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: theme.nhan,
                }}
              />
            </div>
            <div style={{ paddingBottom: i < moc.length - 1 ? 38 : 0 }}>
              <div style={{ color: theme.nhan, fontSize: 42, fontWeight: 900 }}>
                {ngay}
              </div>
              <div style={{ fontSize: 35, fontWeight: 700, marginTop: 4 }}>
                {noiDung}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
