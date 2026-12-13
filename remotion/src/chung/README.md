# Thư viện thành phần Remotion

Import các thành phần và kiểu props từ `src/chung/index.ts`. Hai theme `taiChinhHQ` và `vikof` lấy kiểu chữ và bảng màu từ video Manila và Gói Mạng. Nạp Be Vietnam Pro và Noto Sans KR ở composition nếu cần dùng các font này.

| Thành phần | Props chính | Ví dụ dùng |
| --- | --- | --- |
| `PhuDeTikTok` | `captions` (Caption[]), `mauChu`, `mauDangDoc`, `mauNen`, `viTri`, `coChu`, `gomTrongMs` | `<PhuDeTikTok captions={captions} mauDangDoc="#FFD43B" coChu={58} />` |
| `LogoGoc` | `src`, `alt`, `tren`, `trai`, `cao`, `mauNen` | `<LogoGoc src={staticFile("logo.png")} alt="VIKOF Mobile" />` |
| `TieuDeHook` | `tieuDe`, `dongNhan`, `coChu`, `theme` | `<TieuDeHook tieuDe="Chi phí mỗi tháng" dongNhan="Bao nhiêu?" theme={vikof} />` |
| `TheSo` | `giaTri`, `nhan`, `donVi`, `nguon`, `soLe`, `theme` | `<TheSo giaTri={1400} nhan="Tổng chi phí" donVi="tỷ won" nguon="Dữ liệu mẫu" />` |
| `CotSoSanh` | `cot` (nhãn, giá trị không âm, màu), `donVi`, `caoToiDa`, `theme` | `<CotSoSanh cot={[{ nhan: "Gói A", giaTri: 38000 }, { nhan: "Gói B", giaTri: 23000 }]} donVi="₩" />` |
| `DongThoiGian` | `moc` (ngày, nội dung, frame trễ), `theme` | `<DongThoiGian moc={[{ ngay: "02/01", noiDung: "Công bố", treFrame: 10 }]} />` |
| `TheNguon` | `nguon`, `duoi`, `hienCuoiFrame`, `theme` | `<TheNguon nguon="Dữ liệu mẫu" hienCuoiFrame={45} />` |
| `AnhChuyenDong` | `src`, `alt`, `huong`, `zoom`, `soFrame`, `style` | `<AnhChuyenDong src={staticFile("anh.png")} alt="Góc bàn học" huong="phai" zoom={1.2} />` |
| `KeuGoiCTA` | `tieuDe`, `moTa`, `hanhDong`, `theme` | `<KeuGoiCTA tieuDe="Bạn dùng gói nào?" hanhDong="Để lại bình luận" />` |
| `NhacNen` | `src`, `khoangCoLoi`, `amLuong`, `amLuongKhiCoLoi`, `chuyenAmFrame`, `lap` | `<NhacNen src={staticFile("nhac.wav")} khoangCoLoi={[{ tuFrame: 30, denFrame: 90 }]} lap />` |
| `theme.ts` | `taiChinhHQ`, `vikof`, kiểu `Theme` | `<TheSo giaTri={30} nhan="Số ngày" theme={vikof} />` |

- Với phụ đề, dùng thời gian mili giây theo cảnh và giữ khoảng trắng đầu từ sau từ đầu câu. Vị trí mặc định chừa 150 px phía trên, 440 px phía dưới và 140 px bên phải.
- Đặt `TheNguon` trong `Sequence` có thời lượng cảnh. Chừa chỗ riêng nếu cảnh có cả phụ đề và dải nguồn.
- `AnhChuyenDong` nhận một trong các hướng `tam`, `trai`, `phai`, `len`, `xuong`. Mặc định ảnh chuyển động đến cuối cảnh.
- Khoảng có lời của `NhacNen` tính từ đầu đoạn nhạc, gồm `tuFrame` và kết thúc trước `denFrame`. Nếu cần chuyển mức âm ngay, đặt `chuyenAmFrame={0}`.
- Demo `ThuVienChung` dài 20 giây, dùng dữ liệu giả, ảnh và logo Gói Mạng có sẵn cùng vòng nhạc tổng hợp `public/nhac-demo-thu-vien.wav`. Các khoảng có lời trong demo mô phỏng thời điểm đọc phụ đề.
