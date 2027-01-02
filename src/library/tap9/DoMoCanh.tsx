import React from "react";
import type { BgTap } from "./kieu";
import { Ao, Dong, Duong, Goc, Ho, Huyet } from "./DoMoNgoai";
import { Bep, Buong, Cua, Manh, Nha, San, Tu, Vang } from "./DoMoTrong";
import { VAT_NHAN, Vat } from "./DoMoCan";

/** Bối cảnh, ảnh cận riêng của tập "Tôi bán đồ trong mộ dưới ruộng nhà" (`ban-do-trong-mo`, loạt 10 tập 28/12/2026, C103). Khóa bắt đầu bằng "doMo".
 *  Dựng theo khung kênh mẫu: nền phẳng (mẫu `PhangCanh.tsx`), người đứng y≈1660, cỡ 560–680. Script dựng: scripts/build-ban-do-trong-mo.py
 *  Đồ vật, cụ tổ, gốc gạo: DoMoVat · ngoài đồng: DoMoNgoai · trong nhà: DoMoTrong · ảnh cận: DoMoCan */
const c = (O: React.FC<{ v: string[] }>): BgTap["render"] => (variant = "") => <O v={variant.split(/\s+/)} />;
const BUOI = { sang: "sáng sương", chieu: "chiều nắng cam", dem: "đêm trăng", xam: "ngày xám mùa đông" };
export const CANH: Record<string, BgTap> = {
  doMoDong: { label: "Ruộng sau nhà vùng đồng bằng (1993): gốc rạ, bờ ruộng có gốc gạo cháy đen bên phải, làng xa (đứng y≈1660 cỡ 560–680; đứng dưới hố ao y≈1600)", outdoor: true, variants: { ...BUOI, ao: "hố ao đang đào giữa ruộng", vom: "(với ao) lộ hàng gạch vòm", dao: "nhiều người đào đồ cổ khắp đồng", xe: "xe máy lái buôn dựng bên trái", den: "đèn dầu trên bờ phải", cuMo: "bóng cụ áo the ngồi bờ ruộng xa, không rõ mặt", mo: "mộ mới đắp có bia nhỏ, bát hương trên bờ", suong: "sương" }, render: c(Dong) },
  doMoHuyet: { label: "Đêm cải táng ở bờ ruộng: huyệt mới giữa khung, bốn đèn dầu thủy tinh bốn góc, gốc gạo và cụ tổ áo the trên bờ (người đứng sau huyệt y≈1460 cỡ 420–520)", outdoor: true, variants: { ban: "chàng trai quỳ sau huyệt vẽ sẵn", noi: "(với ban) đang nói", guong: "(với ban) nâng gương đồng", hu: "(với ban) nâng hũ sành", tieu: "tiểu sành trong huyệt", dat: "gương đã đặt trong huyệt", dat2: "(với dat) thêm hũ", cuMo: "cụ ngồi xa, mặt khuất", cu: "cụ hiện rõ dần", cuRo: "cụ rõ mặt", gat: "(với cu, cuRo) cụ gật", rong: "đông người: mẹ ngồi chõng đi tất len, hai thợ", nhu: "vợ ôm bụng khóc bên phải", bia: "khung bìa" }, render: c(Huyet) },
  doMoGoc: { label: "Góc thấp sát gốc gạo cháy to bên trái, ruộng trải ra sau (người x≥.55 y≈1680)", outdoor: true, variants: { ...BUOI, vang: "bờ trống, quầng sáng chỗ người vừa ngồi", suong: "sương" }, render: c(Goc) },
  doMoHo: { label: "Từ dưới hố đất nhìn lên trời đêm: vòm gạch mộ và ba món cổ dưới đáy phải (người trên miệng hố y≈905 cỡ 430, dưới hố x≤.4 y≈1700)", outdoor: true, variants: { denXa: "đèn dầu đặt trên bờ trái", cam: "không vẽ đèn (người trên bờ cầm đèn)", het: "ba món đã lấy đi" }, render: c(Ho) },
  doMoDuong: { label: "Đường đất trên đê ra chợ, lũy tre hai bên (đi bộ y≈1680)", outdoor: true, variants: { ...BUOI, xeKhach: "xe khách cũ chở đồ trên nóc, bà mẹ ngồi cửa sổ" }, render: c(Duong) },
  doMoAo: { label: "Bờ ao cá ngày nay, mộ xây gạch bên gốc gạo cháy phía sau, sen (đứng bờ gần y≈1720)", outdoor: true, variants: { chieu: "chiều", conTrai: "người con trai thắp hương trước mộ, xa" }, render: c(Ao) },
  doMoSan: { label: "Sân trước nhà tranh vách đất 1993, mái rạ dày, cây chuối, chum nước (đứng sân y≈1680, ngồi bậc hè sit y≈1440)", outdoor: true, variants: { chieu: "chiều", dem: "đêm", den: "trong nhà sáng đèn", cuoi: "rạp cưới nghèo: cờ giấy, biển TÂN HÔN, bàn nước" }, render: c(San) },
  doMoNha: { label: "Gian nhà tranh vách đất 1993: ban thờ giá tre trái có gia phả bọc vải đỏ, cửa liếp phải nhìn ra ruộng (đứng y≈1680)", variants: { dem: "đêm", chieu: "chiều", den: "đèn dầu ban thờ thắp", khoi: "hương cháy", guong: "gương soi khung đỏ treo vách", khongSach: "gia phả đã lấy xuống" }, render: c(Nha) },
  doMoCua: { label: "Từ trong nhà tranh nhìn ra cửa rộng, ruộng và gốc gạo ngoài xa (ngồi bậc cửa quay lưng back sit y≈1560, đứng bậc cửa y≈1470)", variants: { chieu: "chiều", dem: "đêm", den: "đèn dầu ở bậc cửa" }, render: c(Cua) },
  doMoBuong: { label: "Buồng nhà quê: giường tre, chiếu, chăn chiên đỏ, màn vén, cửa sổ chấn song tre sáng sớm (ngồi giường sit y≈1520)", variants: { dem: "đêm" }, render: c(Buong) },
  doMoBep: { label: "Bếp rạ có kiềng, nồi, hũ gạo sành lớn mở nắp bên phải x≈.7 (đứng x .2–.5 y≈1680)", render: () => <Bep /> },
  doMoManh: { label: "Nhìn sát nền nhà đêm: mảnh gương vỡ to ở tiền cảnh, đinh và dây treo còn nguyên trên vách (người đứng xa y≈1400 cỡ 600)", variants: { roi: "gương đang rơi rồi vỡ", soi: "mảnh to soi mặt bà mẹ" }, render: c(Manh) },
  doMoVang: { label: "Hiệu vàng chợ huyện 1993: tủ kính nhẫn, gương soi, biển VÀNG BẠC (đứng trước quầy y≈1700)", render: () => <Vang /> },
  doMoTu: { label: "Nhà lái buôn đồ cổ: tủ gỗ mở cánh bày bình, bát, gương đồng, hũ sành, một ô nhung để trống (đứng y≈1700)", variants: { het: "gương và hũ đã lấy khỏi tủ" }, render: c(Tu) },
  doMoVat: { label: "Cận đồ vật tập bán đồ trong mộ (chữ đầu là tên đồ)", variants: { ...VAT_NHAN, ngon: "(với giaPhaMo) ngón tay lần chữ", trong: "(với baMon) ba hõm trống", gat: "(với cu) gật", lac: "(với cu) lắc", nhin: "(với cu) nhìn sang trái" }, render: c(Vat) },
};
