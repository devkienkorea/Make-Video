# Footage nền Pixabay

Thư viện clip nền dùng chung cho video dọc của `tai-chinh-hq` và `vikof-facebook`. Mở [danh-muc.csv](danh-muc.csv) để lọc theo chủ đề, hướng khung và thời lượng. Đường dẫn trong CSV tính từ thư mục `chung/footage/`. [NGUON.md](NGUON.md) ghi nguồn, tác giả, tên tệp gốc và codec từng clip.

## Crop 9:16 trong Remotion

1. Chọn clip trong danh mục và chép vào `remotion/public/<slug>/` của video đang dựng.
2. Dùng composition kích thước 1080 × 1920. Đặt clip trong khung phủ kín composition bằng `OffthreadVideo` và `objectFit: "cover"`. Ví dụ dưới đây dùng một biến `tenTep` lấy từ danh mục.

```tsx
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";

export const FootageNen = ({ slug, tenTep }: { slug: string; tenTep: string }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <OffthreadVideo
      src={staticFile(`${slug}/${tenTep}`)}
      muted
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "50% 50%",
      }}
    />
  </AbsoluteFill>
);
```

3. Xem trước cả đoạn định dùng. Clip ngang sẽ mất phần hai bên. Chỉnh `objectPosition` nếu chủ thể lệch tâm và kiểm tra vùng đặt phụ đề 420 px từ đáy cùng vùng nút 140 px mép phải.

## Nguồn và cách dùng

- Có thể dùng clip theo Pixabay Content License trong video biên tập thương mại. Giữ MP4 nguồn trong thư viện nội bộ và xuất bản video đã dựng theo điều khoản phân phối của Pixabay. [Tóm tắt giấy phép](https://pixabay.com/service/license-summary/) · [Điều khoản đầy đủ, mục 5](https://pixabay.com/service/terms/).
- Cảnh nội thất, tài chính, sân bay và đèn xe có thể chỉ mang tính minh họa. Dùng thông tin trên trang nguồn để kiểm tra địa điểm và bối cảnh trước khi gắn với một sự kiện cụ thể.
- `_cache/` chứa JSON tìm kiếm Pixabay để dùng lại trong ít nhất 24 giờ theo quy định API. `staticFile()` trỏ tới MP4 cục bộ. [Tài liệu Pixabay API](https://pixabay.com/api/docs/).
