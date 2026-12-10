import { Composition } from "remotion";
import { DURATION, FPS, GoiMang } from "./goi-mang/GoiMang";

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
    </>
  );
};
