import type { ReactNode } from "react";
import type { Caption } from "@remotion/captions";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, staticFile } from "remotion";
import {
  AnhChuyenDong,
  CotSoSanh,
  DongThoiGian,
  KeuGoiCTA,
  LogoGoc,
  NhacNen,
  PhuDeTikTok,
  TheNguon,
  TheSo,
  TieuDeHook,
  taiChinhHQ,
  vikof,
  type Theme,
} from "./index";

const f = (ten: string) => staticFile(`2026-12-10-goi-mang-han-quoc/${ten}`);
const chuyenCanh = 16;
const doDai = [132, 180, 164, 172] as const;
export const THU_VIEN_FRAMES =
  doDai.reduce((tong, frame) => tong + frame, 0) - 3 * chuyenCanh;

const loiMau: Caption[] = [
  { text: "Một", startMs: 0, endMs: 260 },
  { text: " gói", startMs: 260, endMs: 550 },
  { text: " dùng", startMs: 550, endMs: 900 },
  { text: " cả", startMs: 900, endMs: 1200 },
  { text: " tháng?", startMs: 1200, endMs: 1650, pageBreakAfter: true },
  { text: "Cùng", startMs: 2000, endMs: 2450 },
  { text: " thử", startMs: 2450, endMs: 2850 },
  { text: " so", startMs: 2850, endMs: 3120 },
  { text: " sánh.", startMs: 3120, endMs: 3650 },
].map((tu) => ({ ...tu, timestampMs: null, confidence: null }));

const Canh = ({ theme, children }: { theme: Theme; children: ReactNode }) => (
  <AbsoluteFill
    style={{
      background: theme.nen,
      color: theme.chu,
      fontFamily: theme.fontFamily,
    }}
  >
    {children}
  </AbsoluteFill>
);

const NoiDung = ({ tren, children }: { tren: number; children: ReactNode }) => (
  <div style={{ position: "absolute", top: tren, left: 90, right: 140 }}>
    {children}
  </div>
);

// Demo dùng số liệu và ngày giả, cùng ảnh và logo VIKOF có sẵn.
export const ThuVienChung = () => (
  <AbsoluteFill>
    <NhacNen
      src={staticFile("nhac-demo-thu-vien.wav")}
      lap
      khoangCoLoi={[
        { tuFrame: 0, denFrame: 50 },
        { tuFrame: 60, denFrame: 110 },
      ]}
    />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={doDai[0]}>
        <Canh theme={vikof}>
          <LogoGoc src={f("logo.png")} alt="VIKOF Mobile" />
          <NoiDung tren={314}>
            <TieuDeHook
              tieuDe="Một gói dùng"
              dongNhan="cả tháng?"
              theme={vikof}
            />
            <AnhChuyenDong
              src={f("ban-hoc.png")}
              alt="Góc bàn học"
              huong="phai"
              zoom={1.25}
              style={{ marginTop: 42, height: 580, borderRadius: 26 }}
            />
          </NoiDung>
          <PhuDeTikTok
            captions={loiMau}
            gomTrongMs={1350}
            mauNen={vikof.phuDe}
            fontFamily={vikof.fontFamily}
          />
        </Canh>
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: chuyenCanh })}
      />

      <TransitionSeries.Sequence durationInFrames={doDai[1]}>
        <Canh theme={taiChinhHQ}>
          <NoiDung tren={270}>
            <TieuDeHook tieuDe="Chi phí mẫu" coChu={80} />
            <div style={{ marginTop: 52, marginBottom: 80 }}>
              <TheSo
                giaTri={1400}
                donVi="tỷ won"
                nhan="Tổng chi phí giả định"
                nguon="Dữ liệu minh họa"
              />
            </div>
            <CotSoSanh
              cot={[
                { nhan: "Phương án A", giaTri: 38000, mau: "#3D8BFF" },
                { nhan: "Phương án B", giaTri: 23000 },
              ]}
              donVi="₩"
              caoToiDa={300}
            />
          </NoiDung>
        </Canh>
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: chuyenCanh })}
      />

      <TransitionSeries.Sequence durationInFrames={doDai[2]}>
        <Canh theme={taiChinhHQ}>
          <NoiDung tren={260}>
            <TieuDeHook tieuDe="Lịch triển khai" coChu={78} />
            <div style={{ marginTop: 76 }}>
              <DongThoiGian
                moc={[
                  { ngay: "02/01", noiDung: "Công bố phương án", treFrame: 0 },
                  { ngay: "09/01", noiDung: "Bắt đầu thử nghiệm", treFrame: 8 },
                  { ngay: "23/01", noiDung: "Công bố kết quả", treFrame: 14 },
                ]}
              />
            </div>
          </NoiDung>
          <TheNguon nguon="Mốc thời gian giả định" hienCuoiFrame={76} />
        </Canh>
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: chuyenCanh })}
      />

      <TransitionSeries.Sequence durationInFrames={doDai[3]}>
        <Canh theme={vikof}>
          <LogoGoc src={f("logo.png")} alt="VIKOF Mobile" />
          <NoiDung tren={550}>
            <KeuGoiCTA
              tieuDe="Bạn đang dùng gói nào?"
              moTa="Chia sẻ giá gói mạng bạn đang dùng ở Hàn Quốc."
              hanhDong="Để lại bình luận"
            />
          </NoiDung>
        </Canh>
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
