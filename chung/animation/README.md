# Animation dùng chung cho video dọc

## Dùng trong Remotion

Từ thư mục gốc repo, chép các tệp cần dùng vào `remotion/public/chung/` để tái sử dụng hoặc vào `remotion/public/<slug>/` để dùng riêng cho một video. Ví dụ dưới đây giữ cấu trúc thư mục trong `public/chung/animation/`.

```sh
mkdir -p remotion/public/chung/animation/lottie/noto-emoji
cp chung/animation/lottie/noto-emoji/cuoi-lan.json remotion/public/chung/animation/lottie/noto-emoji/
cd remotion
npm install --save-exact @remotion/lottie@4.0.549
```

Phiên bản `4.0.549` khớp với Remotion đang dùng trong repo. `staticFile()` nhận đường dẫn tính từ `public/`. Ví dụ dưới dùng `calculateMetadata` để đợi JSON tải xong trước khi dựng khung hình.

```tsx
import {Lottie} from "@remotion/lottie";
import type {ComponentProps} from "react";
import {Composition, staticFile} from "remotion";

type Props = {
  animationData: ComponentProps<typeof Lottie>["animationData"] | null;
};

const Emoji = ({animationData}: Props) =>
  animationData ? (
    <Lottie
      animationData={animationData}
      loop
      style={{position: "absolute", top: 280, left: 360, width: 360, height: 360}}
    />
  ) : null;

export const AnimationCompositions = () => (
  <Composition
    id="EmojiMau"
    component={Emoji}
    defaultProps={{animationData: null} as Props}
    fps={30}
    width={1080}
    height={1920}
    durationInFrames={90}
    calculateMetadata={async ({abortSignal}) => {
      const src = staticFile("chung/animation/lottie/noto-emoji/cuoi-lan.json");
      const response = await fetch(src, {signal: abortSignal});
      if (!response.ok) {
        throw new Error(`Không tải được Lottie (${response.status})`);
      }
      const animationData = await response.json();
      return {props: {animationData}};
    }}
  />
);
```

Gắn `<AnimationCompositions />` vào root để xem composition mẫu. Khi ghép vào composition của một video, truyền dữ liệu đã tải vào `<Lottie>` và bọc bằng `<Sequence from={...} durationInFrames={...}>` để đặt thời điểm xuất hiện. Dùng `loop` cho hiệu ứng lặp và bỏ prop này cho hiệu ứng một lần. Nếu chép vào `public/<slug>/`, đổi tiền tố trong `staticFile()` theo đúng nơi chép. [Tài liệu Lottie của Remotion](https://www.remotion.dev/docs/lottie/lottie)

## Ghép overlay

Chép các tệp overlay cần dùng vào `public/chung/animation/overlay/` hoặc thư mục của video. Đặt lớp video bên trên footage và nền giấy bên dưới chữ hoặc hình.

| Tệp | Thông số | Cách ghép |
| --- | --- | --- |
| `film-grain.mp4` | 1080×1920 · H.264 · 30 fps · 10 giây | Dùng `<Video loop muted>` từ `@remotion/media`. Đặt CSS `mixBlendMode: "soft-light"`, bắt đầu với `opacity: 0.35`. |
| `light-leak.mp4` | 1080×1920 · H.264 · 30 fps · 8 giây | Dùng `<Video muted>`, CSS `mixBlendMode: "screen"` và `opacity: 0.35`. |
| `giay-nen.png` | PNG tĩnh 1080×1920 | Dùng `<Img src={staticFile("chung/animation/overlay/giay-nen.png")} />` làm nền. |

Cả hai MP4 đều có nền phẳng để hòa trộn bằng CSS. Có thể đặt CSS hòa trộn trên `<AbsoluteFill>` bọc lớp video và dùng `isolation: "isolate"` trên khung chứa footage cùng các overlay.

## Danh sách tệp và ghi công

Khi dùng Noto, ghi `Noto Animated Emoji by Google, CC BY 4.0` trong caption hoặc phần credit và kèm [liên kết giấy phép](https://creativecommons.org/licenses/by/4.0/). Ghi rõ thay đổi nếu chỉnh sửa hoạt ảnh. Giữ bản `LICENSE` đi kèm khi chia sẻ tệp Lottie gốc hoặc đã chỉnh sửa. Xem [bảng nguồn tổng hợp](NGUON.md).

### Noto Animated Emoji · 70 tệp

[Bảng nguồn theo từng tệp](lottie/noto-emoji/NGUON.md)

`bap-rang.json`, `bi-mat.json`, `bieu-do-giam.json`, `bieu-do-tang.json`, `bong-bong-chat.json`, `bong-den.json`, `bong-ma.json`

`canh-bao.json`, `cau-nguyen.json`, `chi-sang-phai.json`, `chi-xuong.json`, `choang.json`, `chuong.json`, `co-bap.json`

`cuoi-he-rang.json`, `cuoi-lan.json`, `cuoi-lem.json`, `cuoi-mat-kinh.json`, `cuoi-ra-nuoc-mat.json`, `dau-no.json`, `dau-tich.json`

`dau-x.json`, `den-canh-sat.json`, `dong-ho-cat.json`, `dong-xu.json`, `dong-y.json`, `gian.json`, `hoang.json`

`hoi-cham.json`, `hon-gio.json`, `khoc-lon.json`, `khoc.json`, `khong-loi.json`, `kim-cuong.json`, `lap-lanh.json`

`mat-dau-lau.json`, `mat-he.json`, `mat-khong-tin.json`, `mat-lan-mat.json`, `mat-long-lanh.json`, `mat-ngoi-sao.json`, `mat-tan-chay.json`

`mat-tien.json`, `mat-tim.json`, `mat-to.json`, `mat.json`, `may-bay.json`, `ngac-nhien.json`, `ngon-lua.json`

`ngu.json`, `nha.json`, `nheo-mat.json`, `nhip-tim.json`, `om.json`, `phao-giay.json`, `qua-dia-cau.json`

`qua-tang.json`, `robot.json`, `soc.json`, `suy-nghi.json`, `ten-lua.json`, `than-cham.json`, `thich.json`

`tien-bay.json`, `tim-do.json`, `tim-vo.json`, `tram-diem.json`, `tuc-gian.json`, `vay-tay.json`, `vo-tay.json`

### Lottie khác · 13 tệp

[Bảng nguồn theo từng tệp](lottie/khac/NGUON.md)

`bieu-do-giam.json`, `bieu-do-tang.json`, `bong-bong-chat.json`, `dang-tai.json`, `dau-tich.json`, `dien-thoai.json`, `dong-xu.json`

`gach-chan.json`, `mui-ten-chi-xuong.json`, `phao-giay.json`, `trung-nut-vo.json`, `tui-tien.json`, `vong-tron-khoanh.json`
