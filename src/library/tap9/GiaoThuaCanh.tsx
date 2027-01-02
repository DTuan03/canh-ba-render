import React from "react";
import type { BgTap } from "./kieu";
import { Chay, Cong, CoTang, Guong, HaHuyet, Hien, Mo, Ngang, Ngo, NhaNgai, SanCu, SanDem, Song, ThoaVao } from "./GiaoThuaNgoai";
import { BanDem, BanTho, CuaNha, NhaCu, PhongKhach, Tang, Xuong } from "./GiaoThuaNha";
import { VAT } from "./GiaoThuaCan";

/** Bối cảnh, ảnh cận riêng của tập "Giao thừa, bố tôi đứng ngoài cổng nhà mình" (`giao-thua-bo-ngoai-cong`, loạt 10 tập 28/12/2026, C104). Khóa bắt đầu bằng "giaoThua".
 *  Chữ đầu của biến thể = nơi chốn, các chữ sau = kiểu. Người phần lớn vẽ sẵn trong nền (nhìn nghiêng, tay chạm cổng, giấy, xe). Script dựng: scripts/build-giao-thua-bo-ngoai-cong.py
 *  File con: GiaoThuaChung (người, cổng, đèn, ban thờ), GiaoThuaNgoai, GiaoThuaNha, GiaoThuaCan. */
const NOI: Record<string, [React.FC<{ v: string[] }>, string]> = {
  cong: [Cong, "cổng sắt nhìn từ sân ra ngõ (người trong sân y≈1700)"], song: [Song, "sát song cổng, mặt người sau song (chọn nha hoặc loi làm nền)"], ngo: [Ngo, "ngõ trước cổng nhìn ngang, nhà ông Ngãi sáng đèn cuối xóm (hình cốt, bìa)"],
  ngang: [Ngang, "cổng nhìn cạnh, trái là ngõ, phải là sân, hai người đối mặt"], chay: [Chay, "chạy chân đất trong ngõ đêm, cảnh trôi"], sanCu: [SanCu, "sân nhà cũ cấp bốn sáng mùng một"], thoaVao: [ThoaVao, "sáng mùng một, Thỏa dắt xe đạp cũ vào cổng mở"],
  sanDem: [SanDem, "sân đêm giao thừa có mâm cúng, nhà hai tầng, pháo hoa xa"], hien: [Hien, "hiên nhà đêm giao thừa, bậc thềm, cổng nhỏ ở xa"], coTang: [CoTang, "cuối xóm, nhà có cờ tang, người đi xe máy ngang qua"], guong: [Guong, "gương xe máy, trong gương là nhà có cờ tang"],
  haHuyet: [HaHuyet, "đám đưa ngoài đồng nhìn xa, ông già khuỵu được hai người đỡ"], nhaNgai: [NhaNgai, "cửa nhà nhỏ của ông Ngãi, đêm"], mo: [Mo, "mộ ông Ngãi ngoài đồng"], banTho: [BanTho, "ban thờ gia tiên nhà mới, ảnh ông Thược (người đứng y≈1720)"],
  phongKhach: [PhongKhach, "phòng khách ngày Tết, câu đối quốc ngữ, cây đào"], banDem: [BanDem, "bàn đêm, bóng đèn treo, vợ chồng ngồi đối diện"], nhaCu: [NhaCu, "nhà cũ cấp bốn mùng một: hai ông bạn già uống trà"], tang: [Tang, "đêm tang, ông Ngãi ngồi cạnh"], xuong: [Xuong, "xưởng mộc mái tôn"], cuaNha: [CuaNha, "từ trong nhà nhìn qua khung cửa ra cổng đêm, bé Mướp chỉ tay"],
};
const KIEU: Record<string, string> = {
  dem: "đêm giao thừa", ngay: "ban ngày", chieu: "buổi chiều", mo: "cổng mở", khoa: "cổng khóa xích, hoặc Tuyển đang khóa cổng (hien)", keo: "cổng đang được kéo mở", phao: "pháo hoa xa", dao: "chậu đào bên phải", daoT: "chậu đào bên trái", huong: "nén hương chưa thắp cắm ở cổng", giayRoi: "tờ giấy gấp tư rơi ở chân cổng",
  bo: "ông Thược đứng ngoài cổng", boXa: "ông Thược nhỏ ở cổng xa", boTan: "bóng ông Thược mờ dần trước ban thờ", ngai: "ông Ngãi", ngaiNho: "ông Ngãi và cái xe đạp ngoài cổng", thoa: "Thỏa", tuyen: "Tuyển", nhan: "người làng đi vào", nha: "nền là sân nhà nhìn từ ngõ", loi: "nền là ngõ nhìn từ sân", run: "hai tay run", gian: "mặt giận", gan: "phóng gần", can: "phóng gần",
  dua: "Thỏa đưa giấy qua khe cổng", doc: "Tuyển đọc giấy", cai: "hai người cãi nhau, cận", vao: "Thỏa bước qua cổng, ông Thược bước theo", muop: "bé Mướp reo ở sân", tNoi: "Tuyển đứng gần, quay mặt lại máy, lưng về phía cổng", tGan: "cận Tuyển", tKeo: "Tuyển nghiêng người kéo cổng", noi: "người vẽ sẵn đang nói", noiT: "Tuyển nói", noiD: "Duyên nói", noiPho: "ông Phổ nói", noiTuyen: "Tuyển nói", noiChuyen: "ông Ngãi nói nhỏ, Tuyển nghe điện thoại", ve: "ông Ngãi dắt xe về",
  duyenBe: "Duyên bế con", goi: "Duyên cầm điện thoại, bé Mướp nép", them: "Thỏa ngồi bậc thềm khóc, Tuyển ngồi cạnh", canTuyen: "cận Tuyển", canThoa: "cận Thỏa", canDuyen: "cận Duyên gật đầu", thoaBen: "có Thỏa ở mép trái", nhin: "Thỏa nhìn im lặng", tra: "chén trà (mộ), rót trà (phòng khách)", tat: "hương tắt", chay: "hương cháy, khói thẳng", nghieng: "ảnh thờ nghiêng về phía cổng", nghiengDong: "ảnh thờ đang nghiêng dần",
  giay: "tờ giấy dưới bát hương", gio: "mâm cơm giỗ", muc: "hộp mứt, bộ ấm chén", hoHang: "họ hàng xì xào", xem: "ông Phổ xem tuổi", pho: "cận ông Phổ", con: "bé Mướp ngủ", thap: "ông Ngãi thắp hương, quay lưng", lo: "Tuyển ngồi ôm đầu", khach: "xưởng có khách", xeTai: "xe tải bị lái đi", vat: "cận đồ vật, chữ sau là tên đồ",
};
const BG: React.FC<{ variant?: string }> = ({ variant = "ngo dem bo" }) => {
  const v = variant.split(/\s+/);
  const C = v[0] === "vat" ? VAT[v[1]] : NOI[v[0]]?.[0];
  if (!C) throw new Error("giaoThua: " + variant);
  return <C v={v.slice(1)} />;
};
export const CANH: Record<string, BgTap> = {
  giaoThua: {
    label: "Tết nhà Tuyển (Kiến Xương): cổng sắt, đèn đường vàng, đèn nháy, ban thờ, tờ giấy vay hai mặt (tập Giao thừa, bố tôi đứng ngoài cổng)",
    variants: { ...Object.fromEntries(Object.entries(NOI).map(([k, [, t]]) => [k, t])), ...Object.fromEntries(Object.keys(VAT).map((k) => [k, "cận: " + k])), ...KIEU },
    render: (variant) => <BG variant={variant} />,
  },
};
