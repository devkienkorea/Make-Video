import { Composition } from "remotion";
import { THU_VIEN_FRAMES, ThuVienChung } from "./chung/ThuVienChung";
import { DURATION, FPS, GoiMang } from "./vikof-facebook/goi-mang/GoiMang";
import { NoelSim, DURATION as NS_DURATION } from "./vikof-facebook/noel-sim/NoelSim";
import { CanSa, CanSaBia, DURATION as CS_DURATION } from "./tai-chinh-hq/can-sa/CanSa";
import { Manila, ManilaBia, DURATION as MN_DURATION } from "./tai-chinh-hq/manila/Manila";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Dự án vikof-facebook */}
      <Composition
        id="GoiMangHanQuoc"
        component={GoiMang}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />

      <Composition
        id="NoelSimA"
        component={NoelSim}
        defaultProps={{ phuongAn: "a" as const }}
        durationInFrames={NS_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="NoelSimB"
        component={NoelSim}
        defaultProps={{ phuongAn: "b" as const }}
        durationInFrames={NS_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />

      {/* Dự án tai-chinh-hq */}
      <Composition
        id="CanSaJjimjilbang"
        component={CanSa}
        durationInFrames={CS_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition id="CanSaBia" component={CanSaBia} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition
        id="ManilaCaCuoc"
        component={Manila}
        durationInFrames={MN_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition id="ManilaBia" component={ManilaBia} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition
        id="ThuVienChung"
        component={ThuVienChung}
        durationInFrames={THU_VIEN_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
