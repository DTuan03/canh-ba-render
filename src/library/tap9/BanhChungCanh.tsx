import React from "react";
import type { BgTap } from "./kieu";
import { NenNoi } from "./BanhChungNguoi";
import { BEP } from "./BanhChungBep";
import { NHA } from "./BanhChungNha";

/** Bối cảnh, ảnh cận riêng của tập "Nồi bánh chưng mười hai tiếng không chín" (`noi-banh-chung-khong-chin`, loạt 10 tập 28/12/2026, C105). Khóa bắt đầu bằng "banhChung".
 *  Khung kênh mẫu: nền phẳng ít đồ; người vẽ SẴN trong nền bằng khung khớp (BanhChungNguoi.tsx) để đổi dáng (ngồi xổm, cúi thổi lửa, quay lưng, đi xe), nên cảnh dùng nền này để `actors: []`.
 *  BanhChungVat.tsx: nồi (ngang, từ trên, cắt đôi), lửa, bánh, cặp lạt đỏ, điện thoại · BanhChungBep.tsx: góc bếp, cảnh thiêng · BanhChungNha.tsx: sân, hồi ức bạc, buồng, đền, trọ, điện thoại.
 *  Miệng nhép theo `speaker` của cảnh: mỗi cảnh thêm mã c<số> vào cuối biến thể. Script dựng: scripts/build-noi-banh-chung-khong-chin.py */
const VE = { ...BEP, ...NHA };
const Bg: React.FC<{ variant?: string }> = ({ variant = "ngoi" }) => {
  const v = variant.split(/\s+/), C = VE[v[0]];
  if (!C) throw new Error("banhChung: " + variant);
  return <NenNoi bg="banhChung" variant={variant}><C v={v} /></NenNoi>;
};
export const CANH: Record<string, BgTap> = {
  banhChung: {
    label: "Bếp nồi bánh chưng ba mươi Tết và nhà anh Thiệu (người vẽ sẵn trong nền, để trống nhân vật; phụ đề y≈1560)",
    // chữ đầu = góc máy; chữ sau = kiểu
    variants: {
      mo1: "bếp đêm, nồi to lửa đỏ, Thiệu cúi nhúng tay rụt lại", bia: "(sau mo1) khung bìa, lửa nâng cao", matGan: "cận mặt Thiệu, nắp nồi hé sau vai", nhom: "sáng, cúi rạp thổi lửa, khói", lo: "nhìn từ miệng bếp ra, lửa tiền cảnh", bepKhanh: "Khanh cầm thanh củi khô cạnh đống củi", bung: "lửa liếm cả thành nồi, Thiệu che mặt",
      haiBoCon: "hai bố con ngồi ghế dài quay lưng nhìn nồi", quat: "Thiệu quát, chỉ ra cửa, Củ đứng quay lưng", cat: "nồi cắt đôi: nước lạnh trên, lửa đỏ dưới", cap: "(sau cat) có cặp lạt đỏ nổi, tay chạm", trenChieu: "nhìn thẳng xuống nồi, bọt lăn tăn", tat: "(sau trenChieu) bọt tắt dần", trenGiu: "bóng bàn tay già giữ dưới nước", trenNhung: "tay Thiệu nhúng vào nước", trenGieng: "nồi như miệng giếng, hơi lạnh, bóng trăng", trenCap: "cặp lạt đỏ nổi lên bốc khói",
      men: "bà Mến đứng nhìn nồi, cả nhà đứng một bên", quay: "(sau men) Thiệu quay phắt, Khanh kéo con", menGan: "cận bà Mến nhìn nồi", dan: "(sau menGan) đổi bên", hang: "Thiệu ngồi xổm quay mặt đi", cuThua: "bé Củ ló sau lưng mẹ", cuaBep: "Khanh đứng cửa bếp, điện thoại giấu sau lưng (nhìn từ sân)", dtLung: "cận điện thoại sau lưng Khanh có tin của Ổi",
      ngoi: "khuya, Thiệu ngồi ghế một mình, tất len, đèn dầu", doiMat: "nồi choán tiền cảnh, mặt Thiệu tì tay", napNhac: "nắp nồi tự nhấc, hơi lạnh, chậu bát rung", thieng: "ông Đạc ngồi trên miệng nồi quay lưng, cửa mở ra cổng trăng, Thiệu quỳ", thiengLung: "cận lưng ông Đạc", thiengTay: "cận tay ông đẩy cặp bánh về phía cổng", thiengHet: "ông tan đi, Thiệu gục", bongXa: "bóng bố trên nồi nhìn từ ngoài cổng", bepSoi: "nồi sôi, hơi mù gian bếp", latChay: "nắm lạt đỏ rơi vào lửa",
      sanBao: "sân nhà ngói hai gian, Thiệu bào gỗ, đào chưa nở", hienDoc: "Thiệu ngồi hiên đọc tin, Khanh rửa bát trong bếp", hienQuay: "Thiệu quay lưng với vợ (vo: nét ở Khanh)", vo: "(sau hienQuay) nét ở Khanh", tho: "ban thờ ông Đạc, Thiệu quay lưng cầm điện thoại", thoGan: "ban thờ gần, Thiệu cúi nhìn điện thoại", thoOi: "Ổi quỳ trước ban thờ, Thiệu đứng sau", sanLa: "sân lá dong, bé Củ giơ nắm lạt đỏ", sanGat: "Thiệu bỏ đi, Củ ngồi lại", sanVang: "sân chiều vắng người, lá dong, ống lạt", vatLat: "cận ống lạt có sợi đỏ",
      bacGoi: "hồi ức bạc: ông Đạc buộc cặp lạt đỏ, Ổi bé ngồi xem", bacDi: "hồi ức bạc: Ổi xách túi đi, bố đứng", bacCong: "hồi ức bạc: bố cầm cặp bánh đứng cổng", bacHien: "hồi ức bạc: Thiệu nấp cột hiên nhìn bố", bacChao: "hồi ức bạc: bón cháo bố liệt", bacDt: "hồi ức bạc: điện thoại Ổi gọi, Thiệu ngoảnh đi", goi: "ba người gói bánh dưới bóng đèn", goiCan: "cận Thiệu gói bánh", muoiTam: "mười tám cái bánh, ngón tay bé đếm", rao: "bờ rào, nồi nhà bên sôi", ban: "bàn Tết, Thiệu ở cửa bếp nhìn điện thoại", banThieu: "cận Thiệu mặt lấm ở cửa",
      ngo: "ngõ đêm, bà Mến cầm đèn đi về", den: "đền đêm, bà Mến và người dẫn ngồi bàn nước", denRot: "cận bà Mến rót nước", denSang: "hiên đền sáng mùng một", sanDem: "sân đêm, chỉ bếp sáng", sanChay: "Thiệu ôm bánh chạy qua sân", buong: "Thiệu vào buồng, Khanh ngồi dậy", buongKhanh: "cận Khanh khóc chìa điện thoại", buongDoc: "cận Thiệu đọc tin", nen: "hai vợ chồng ngồi bệt nền buồng", nenGan: "như nen, gần", congNho: "nhìn ra cổng, bóng bố trong trí nhớ", matKe: "cận Thiệu bên cửa, Khanh ngẩng lên",
      xeCong: "buộc bánh lên xe ở cổng, Khanh cầm đèn", xeDem: "đi xe máy đường đêm", tro: "cửa phòng trọ, Ổi bụng bầu mở cửa", troOi: "cận Ổi ở cửa", troThieu: "cận Thiệu cúi đầu chìa bánh", troTay: "cận hai bàn tay trao bánh", troVe: "dãy trọ, Ổi ngồi bậc cửa, Thiệu dắt xe đi", vot: "vớt bánh sáng mùng một", dat: "đóng cọc căng dây chia đất", mam: "mâm Tết ba người, một chỗ trống",
      dtTin: "điện thoại: tin Ổi xin về", dtGo: "điện thoại: gõ, xóa, gõ lại", dtGui: "điện thoại: đã gửi Bố không cho", dtGoi: "điện thoại: Ổi đang gọi", dtChan: "điện thoại: đã chặn", dtChi: "điện thoại: tin gửi chị dâu", sau: "(sau dtChi) đoạn cuối tin", dtDoi: "điện thoại: chữ Bố bị gạch, thành ANH",
    },
    render: (variant) => <Bg variant={variant} />,
  },
};
