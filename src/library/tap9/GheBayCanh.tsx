import type { BgTap } from "./kieu";
import { Can, CAN } from "./GheBayCan";
import { Chieu, Kham, NgoaiDien } from "./GheBayDien";
import { Ben, Bia, Cho, CuaXe, DenChau, Deo, Gara, Quan, Tram } from "./GheBayNgoai";
import { Lai, LongXe } from "./GheBayXe";

/* Bối cảnh, ảnh cận tập "ghe-muoi-bay" (loạt Mua thần bán thánh). Mọi khóa có tiền tố gheBay. */
export const CANH: Record<string, BgTap> = {
  gheBayXe: {
    label: "Lòng xe khách 30 chỗ nhìn từ đầu xe xuống, ghế đánh số, cửa sổ bên trái (mặc định: hàng gần là ghế 16 cửa sổ x≈0.23, ghế 15 x≈0.63, ghế 17 ngay sau lưng ghế 16; ngồi sit y≈1585 size 980)",
    variants: { h17: "máy tiến lên một hàng: hàng gần là ghế 17 (x≈0.31) và 18 (x≈0.71)", gan: "phóng gần vào ghế 17", khach: "khách ngồi các hàng sau", noi: "(với khach) khách chuyện trò, người khóc người cười", nhin: "(với khach) ai cũng ngạc nhiên", dem: "đêm trong xe", den: "(với dem) đèn trần còn sáng", deo: "ngoài kính là núi đá Chi Lăng", chieu: "ngoài kính chiều vàng", rang: "rạng sáng, sương", dung: "xe đang đỗ", tui: "túi bạt của Dũng trên ghế 17", hong: "tờ giấy GHẾ HỎNG dán ghế 17", goi: "gối thêu và gói kẹo gừng trên ghế 17", may: "máy ghi âm đỏ dưới gầm ghế 16, 17", cai: "dây an toàn ghế 17 tự kéo ra, cài tách (khung 62)", som: "(với cai) cài sớm hơn (khung 26)", khoa: "dây an toàn ghế 17 đã cài, căng nhẹ, nệm lún", thap: "(với gan) ghế nằm thấp, chừa chỗ cho chữ ở trên", mayNem: "máy ghi âm 17 đặt trên nệm ghế 17", khongDay: "không vẽ dây an toàn (khi có người ngồi ghế 17)", bui: "bụi trong nắng" },
    render: (v) => <LongXe variant={v} />,
  },
  gheBayLai: { label: "Ghế lái nhìn từ kính trước: Dũng ôm vô lăng liếc gương, khách trò chuyện phía sau (không cần diễn viên)", variants: { deo: "ngoài kính là núi đá" }, render: (v) => <Lai variant={v} /> },
  gheBayBen: { label: "Bến xe tỉnh lẻ sáng sớm, xe khách băng rôn HÀNH HƯƠNG XỨ LẠNG, cửa xe mở bên phải (đứng y≈1690 size 620)", outdoor: true, variants: { nay: "ban ngày, không băng rôn, vắng khách, biển nhỏ 28 Tết" }, render: (v) => <Ben variant={v} /> },
  gheBayTram: { label: "Trạm nghỉ chân ven quốc lộ, xe đỗ xa, bàn nước (đứng y≈1690 size 600)", outdoor: true, render: () => <Tram /> },
  gheBayDeo: { label: "Đường đèo Chi Lăng giữa vách đá vôi, biển chỉ đường (không cần diễn viên)", outdoor: true, variants: { xe: "xe khách đang chạy", tran: "(với xe) xe không băng rôn", dem: "đêm trăng", chieu: "chiều cuối năm", som: "gần sáng, sương" }, render: (v) => <Deo variant={v} /> },
  gheBayQuan: { label: "Quán nước chân đèo: vách gỗ, mái cọ, chõng tre, nhiệt kế (đứng y≈1720 size 640; ngồi chõng sit x≈0.38 y≈1520 size 680)", outdoor: true, variants: { tet: "chiều 28 Tết đang bán hàng, cành đào", xe: "xe khách đỗ bên phải", dem: "đêm, cửa đóng, một bóng đèn", me: "mẹ Dũng ngồi chõng ôm túi (vẽ sẵn)", cu: "bây giờ: quán bỏ không, bát hương, áo khoác trên ghế, sương" }, render: (v) => <Quan variant={v} /> },
  gheBayCuaXe: { label: "Cửa xe khách mở, nhìn gần từ ngoài: bậc lên xuống giữa khung (đứng y≈1720 size 700, chừa x≈0.6 là cửa)", outdoor: true, variants: { dem: "đêm, đèn trong xe hắt ra", rang: "rạng sáng, núi đá, sương", khach: "khách ngồi trong cửa kính", buon: "(với khach) khách buồn", bien: "biển HAI MƯƠI TÁM TẾT NGƯỜI GIÀ ĐI KHÔNG LẤY TIỀN", doan: "cả đoàn đứng quanh chùi mắt", tuyet: "sương dày sát đất" }, render: (v) => <CuaXe variant={v} /> },
  gheBayGara: { label: "Gara xe ban đêm: ghế tháo ra, thùng máy ghi âm, bóng đèn dây (quỳ kneel x≈0.6 y≈1500 size 680)", render: () => <Gara /> },
  gheBayBia: { label: "Quán bia hơi chiều tối, bàn nhựa giữa (hai người ngồi hai bên: sit x≈0.17 và 0.84 y≈1740 size 760)", outdoor: true, variants: { phongBi: "phong bì đẩy qua bàn" }, render: (v) => <Bia variant={v} /> },
  gheBayDenChau: { label: "Đền Chầu Mười, Đồng Mỏ (vẽ chung, giản dị): thềm đá, cờ vàng, lư hương, núi đá (đứng sân y≈1730 size 600)", outdoor: true, variants: { chieu: "chiều" }, render: (v) => <DenChau variant={v} /> },
  gheBayCho: { label: "Chợ: sạp rau quả, hai bà xì xào sau sạp bên phải (đứng x≈0.28 y≈1760 size 760)", outdoor: true, render: () => <Cho /> },
  gheBayDien: { label: "Điện thầy Lộc lòe loẹt đèn LED, hoa nhựa, chữ chạy (thầy ngồi sập sit x≈0.5 y≈1350 size 700; khách ngồi chiếu sit y≈1780 size 640)", variants: { khach: "khách ngồi hai bên", soc: "(với khach) ai cũng sửng sốt", dang: "hai hầu dâng áo tím", vang: "khách chán, đứng dậy về", gan: "máy gần, nền cho mặt gần", sang: "vòng LED sáng rực", khongBien: "bỏ bảng chữ chạy (khi có chữ lớn ở trên)" }, render: (v) => <Kham variant={v} /> },
  gheBayChieu: { label: "Từ sập nhìn ra cửa điện thầy Lộc: cả chiếu khách ngồi hai bên, giữa trống (đứng giữa x≈0.5 y≈1700)", variants: { khoc: "khách khóc", nhan: "nhãn GHẾ 3, GHẾ 8 trên đầu hai bà", cuoi: "người cười, người ngớ", gian: "khách nhìn nhau, giận", bot: "bớt hai bà ghế 3, ghế 8 (khi họ là diễn viên)", quay: "khách ngoái ra cửa", dung: "Dũng mặt tái đứng ở cửa (vẽ sẵn)", dem: "ngoài cửa đã tối", trong: "chiếu trống" }, render: (v) => <Chieu variant={v} /> },
  gheBayNgoaiDien: { label: "Ngoài điện thầy Lộc: nhà ốp nhôm, biển LED (đứng sân y≈1740 size 620)", outdoor: true, variants: { dem: "đêm, LED rực", dong: "đóng cửa cuốn, đèn tắt, giấy TẠM NGHỈ", xe: "xe khách đỗ trước sân" }, render: (v) => <NgoaiDien variant={v} /> },
  gheBayCan: { label: "Ảnh cận tập Ghế mười bảy", variants: CAN, render: (v) => <Can variant={v} /> },
};
