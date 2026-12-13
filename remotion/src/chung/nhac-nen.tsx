import { Audio } from "@remotion/media";
import { useVideoConfig } from "remotion";

export type NhacNenProps = {
  src: string;
  khoangCoLoi: readonly { tuFrame: number; denFrame: number }[];
  amLuong?: number;
  amLuongKhiCoLoi?: number;
  chuyenAmFrame?: number;
  lap?: boolean;
};

// Hạ nhạc trước lời và tăng dần sau lời, kể cả khi các khoảng chồng nhau.
export const NhacNen = ({
  src,
  khoangCoLoi,
  amLuong = 0.22,
  amLuongKhiCoLoi = 0.07,
  chuyenAmFrame,
  lap = false,
}: NhacNenProps) => {
  const { fps } = useVideoConfig();
  const fade = chuyenAmFrame ?? Math.round(fps * 0.15);

  return (
    <Audio
      src={src}
      loop={lap}
      loopVolumeCurveBehavior="extend"
      volume={(frame) => {
        const doGiam = khoangCoLoi.reduce((max, { tuFrame, denFrame }) => {
          if (denFrame <= tuFrame) return max;
          if (frame >= tuFrame && frame < denFrame) return 1;
          if (fade <= 0) return max;
          const cachLoi = Math.max(tuFrame - frame, frame - denFrame, 0);
          return Math.max(max, 1 - cachLoi / fade);
        }, 0);
        return (
          amLuong + (Math.min(amLuong, amLuongKhiCoLoi) - amLuong) * doGiam
        );
      }}
    />
  );
};
