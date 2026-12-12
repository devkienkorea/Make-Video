import { Composition } from "remotion";
import { DURATION, FPS, GoiMang } from "./goi-mang/GoiMang";
import { CanSa, CanSaBia, DURATION as CS_DURATION } from "./can-sa/CanSa";
import { Manila, ManilaBia, DURATION as MN_DURATION } from "./manila/Manila";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GoiMangHanQuoc"
        component={GoiMang}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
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
    </>
  );
};
