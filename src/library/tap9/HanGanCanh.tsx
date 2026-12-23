import React from "react";
import type { BgTap } from "./kieu";
import { Can, CAN } from "./HanGanCan";
import { Cua, Dien, Goc, Ngoai, NganCocTay, Vach, VanKhoi } from "./HanGanDien";
import { CongChong, CongNha, Duong, GianBen, NhaMe, ThayXua, TienLa, Tranh, TruSo } from "./HanGanLang";

/* Bối cảnh, ảnh cận tập "le-han-gan" (loạt Mua thần bán thánh). Mọi khóa có tiền tố hanGan. */
export const CANH: Record<string, BgTap> = {
  hanGanDien: {
    label: "Điện Chầu Bát tư gia mái dột (Hưng Hà): khám màn vàng, trong khám chỉ có áo và khăn, tường vôi xanh rêu, giá áo hầu phải, chiếu cạp đỏ (ngồi chiếu sit/kneel y≈1640–1760 size 640–760; đứng y≈1720)",
    variants: { dem: "đêm nến", dot: "mái thủng, giọt rơi, chậu hứng", hau: "canh hầu: hầu dâng hai bên, hai họ ngồi hai bên chiếu", len: "(với hau) ai cũng ngẩng lên ngạc nhiên", ne: "(với hau) hai họ quay mặt, cúi xuống", khach: "đầu khách ở mép dưới", khoi: "khói hương dày", toi: "tối sau lưng, làm nền cho mặt gần", bong: "bóng người cầm kiếm, cờ cao dần trên tường", muoiMot: "mười một bóng người đàn bà ngồi quay lưng trên chiếu", goc1: "máy gần, lệch trái: cột, cửa sổ, nến (nền cho mặt gần)", goc2: "máy gần, lệch phải: hoa cúc, giá áo hầu", nganCoc: "Ngân áo cộc tay ngồi dưới chiếu bên trái" },
    render: (v) => <><Dien variant={v} />{v?.split(" ").includes("nganCoc") && <NganCocTay x={300} y={1830} size={760} />}</>,
  },
  hanGanVach: { label: "Góc bàn nước trong điện nhìn vào vách bên: rèm hoa sang gian bên, quạt cây, kệ oản, lịch (ngồi chiếu sit y≈1740 size 720; đứng y≈1740)", variants: { dot: "giọt dột rơi vào chậu giữa chiếu" }, render: (v) => <Vach variant={v} /> },
  hanGanCua: { label: "Trong điện nhìn ra cửa gỗ mở, dép khách ở bậu cửa (đứng chắn cửa x≈0.5 y≈1560 size 900; ngồi hai bên y≈1700)", variants: { dem: "đêm trăng, nến hai bên cửa", dep: "nhiều dép khách", hau: "hai họ ngồi hai bên", len: "(với hau) ai cũng ngạc nhiên", khach: "đầu khách mép dưới", bia: "ảnh bìa: cô đồng cờ kiếm dang tay chắn cửa, người vợ trẻ phía sau (không cần diễn viên)" }, render: (v) => <Cua variant={v} /> },
  hanGanNgoai: { label: "Ngoài điện: nhà ngói vá ni lông, biển ĐIỆN CHẦU BÁT, gian bên phải, cây khế, sân gạch (đứng sân y≈1720 size 640)", outdoor: true, variants: { dem: "đêm, cửa để ngỏ sáng đèn", rang: "rạng sáng" }, render: (v) => <Ngoai variant={v} /> },
  hanGanGoc: { label: "Góc cung văn cạnh chiếu hầu: mép khám trái, cửa sổ chấn song, phướn, trống cái phải (cung văn ngồi sit x≈0.5 y≈1640 size 760)", variants: { dem: "đêm nến", khoi: "khói tràn sang" }, render: (v) => <Goc variant={v} /> },
  hanGanVanKhoi: { label: "Khói hương thành hình người con gái đứng thẳng, gươm chĩa quanh không cúi (không có mặt; không cần diễn viên)", render: () => <VanKhoi /> },
  hanGanTienLa: { label: "Đền Tiên La (vẽ chung): nghi môn, cờ ngũ sắc, lư hương (đứng sân y≈1720 size 640)", outdoor: true, variants: { trong: "trong cung: tượng nữ tướng áo vàng khuất mặt sau khói, kiếm thờ trên giá" }, render: (v) => <TienLa variant={v} /> },
  hanGanTranh: { label: "Tranh in ván kể tích Bát Nàn: nữ tướng nhìn từ sau, kiếm và cờ, quân dưới đồi (không cần diễn viên)", variants: { ep: "tướng giặc đem sính lễ, người con gái quay lưng bỏ đi" }, render: (v) => <Tranh variant={v} /> },
  hanGanCongChong: { label: "Cổng nhà chồng: nhà ba tầng, cổng sắt mạ vàng (đứng ngoài cổng y≈1700 size 640)", outdoor: true, variants: { chieu: "chiều cam", toi: "chạng vạng, đèn cổng", mo: "cổng mở" }, render: (v) => <CongChong variant={v} /> },
  hanGanNhaMe: { label: "Hiên nhà mẹ đẻ, giàn mướp, gà con, nắng sớm (đứng sân y≈1700 size 680)", outdoor: true, render: (v) => <NhaMe variant={v} /> },
  hanGanTruSo: { label: "Phòng công an xã, anh công an vẽ sẵn sau bàn gỗ, đồng hồ (người bị gọi ngồi trước bàn: sit x≈0.28 y≈1900)", render: (v) => <TruSo variant={v} /> },
  hanGanDuong: { label: "Đường làng giữa lúa (đứng y≈1700)", outdoor: true, variants: { dap: "cô Quý đạp xe về phía người xem", chieu: "chiều hồng" }, render: (v) => <Duong variant={v} /> },
  hanGanCongNha: { label: "Cổng một nhà trong làng (đứng ngoài cổng y≈1720 size 640)", outdoor: true, variants: { dong: "cánh cổng gỗ khép dần", cuoi: "sân phơi quần áo", lua: "nhà bỏ không, cổng khóa xích, cỏ mọc", xe: "xe đạp dựng bên phải", chieu: "chiều tím" }, render: (v) => <CongNha variant={v} /> },
  hanGanThayXua: { label: "Nhà ông thầy hai mươi hai năm trước, cửa nhìn ra cổng (ngồi chiếu trái y≈1720; dùng với tone sepia)", variants: { nha: "gian nhà đêm có đài, cửa sổ chấn song" }, render: (v) => <ThayXua variant={v} /> },
  hanGanGianBen: { label: "Gian bên có ba cái giường, tờ giấy số trợ giúp (113; Ngôi nhà Bình yên 1900 969 680) trên tường (ngồi y≈1660)", variants: { dem: "đêm, đèn vàng" }, render: (v) => <GianBen variant={v} /> },
  hanGanCan: { label: "Ảnh cận tập Lễ hàn gắn", variants: CAN, render: (v) => <Can variant={v} /> },
};
