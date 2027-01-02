import React from "react";
import type { BgTap } from "./kieu";
import { Bai, BanCong, CuaPhong, GiuongCan, HanhLang, Kham, MatTien, Phong, SanBay, Sanh } from "./DiBienKS";
import { Bep, CanHo, Cong, GianTho, Goi, Hien, NhinRa, Vien } from "./DiBienNha";
import { Can } from "./DiBienCan";

/** Bối cảnh, ảnh cận riêng của tập "Tết này nhà tôi khóa cửa đi biển" (`tet-khoa-cua-di-bien`, loạt 10 tập 28/12/2026, C106). Khóa bắt đầu bằng "diBien".
 *  Dựng theo khung kênh mẫu: nền phẳng (mẫu `PhangCanh.tsx`), người đứng y≈1660, cỡ 560–680. Script dựng: scripts/build-tet-khoa-cua-di-bien.py
 *  File kèm: DiBienChung (đồ vật, người vẽ sẵn, ông Độ `BoDo`), DiBienKS (khách sạn, biển), DiBienNha (căn hộ, nhà quê, viện), DiBienCan (ảnh cận).
 *  Hình cốt: hành lang khách sạn mất điện, đèn thoát hiểm đỏ, bố áo bộ đội cũ giơ tay chỉ (diBienHanhLang bia/xa/vua/gan). */
const t = (variant?: string) => (variant ?? "").split(/\s+/).filter(Boolean);

export const CANH: Record<string, BgTap> = {
  diBienHanhLang: {
    label: "Hành lang khách sạn phối cảnh sâu: thảm đỏ hoa văn thoi, cửa phòng hai bên, đèn tường, cuối hành lang là cửa thoát hiểm có hộp chữ LỐI THOÁT (người đứng gần y≈1660 cỡ 600; ngồi sụp trên thảm sit x≈0.4 y≈1640)",
    variants: { sang: "đèn sáng, hành lang trống (mặc định)", do: "mất điện, chỉ còn đèn thoát hiểm đỏ", tat: "đèn tắt lần lượt từ gần ra xa trong 1 giây rồi đỏ", bat: "đèn nháy rồi bật sáng, trống", mo: "cửa phòng mở, mép trái khung (người ngó ra x≈0.25)", bia: "ẢNH BÌA, cảnh 1: bố áo bộ đội cũ đứng dưới đèn đỏ giơ tay chỉ, vai và gáy Long sát ống kính góc phải", xa: "CẢNH THIÊNG 1: bố hiện dần, đứng nhỏ cuối hành lang", vua: "CẢNH THIÊNG 2: máy gần hơn, bố giơ tay lên chỉ sang trái", gan: "CẢNH THIÊNG 3: cận mặt bố, tay vẫn chỉ, hé miệng nói một chữ (khung 28–52)" },
    render: (v) => <HanhLang v={t(v)} />,
  },
  diBienPhong: {
    label: "Phòng khách sạn: cửa ra hành lang trái, bàn nhỏ có chén nước giữa, cửa sổ nhìn biển và giường phải (ngồi mép giường: sit x≈0.68 y≈1560 cỡ 600; đứng x≈0.25 y≈1660)",
    variants: { dem: "đêm, đèn vàng", bay: "tầng bảy: lật gương (giường trái, cửa phải), tường xanh xám, trăng", phao: "pháo hoa ngoài cửa sổ", day: "chén đầy", nua: "chén vơi nửa", can: "chén cạn", vet: "vệt nước từ bàn kéo ra cửa", vung: "bé Vừng ngủ trên giường", sot: "(vung) má đỏ, khăn đắp trán", noi: "(vung) mấp máy môi" },
    render: (v) => <Phong v={t(v)} />,
  },
  diBienGiuong: { label: "Cận giường khách sạn đêm: mặt bé Vừng trên gối giữa khung (người ngồi cạnh: actor cỡ lớn, x≈0.1 hoặc 0.9)", variants: { sot: "sốt, khăn đắp trán", noi: "nói mê" }, render: (v) => <GiuongCan v={t(v)} /> },
  diBienCua: {
    label: "Cánh cửa phòng khách sạn nhìn từ trong ra: mắt thần, xích, biển XIN ĐỪNG LÀM PHIỀN, khe sáng dưới cửa",
    variants: { go: "ba tiếng gõ chậm đều (khung 5, 33, 62; đi với sfx goCoc)", don: "gõ dồn sáu tiếng, hai lượt", phao: "ánh pháo hoa hắt vào", mo: "cửa mở: hành lang trống, thảm sạch, phòng 306 đối diện (người đứng x≈0.3 back)" },
    render: (v) => <CuaPhong v={t(v)} />,
  },
  diBienMatTien: {
    label: "Khách sạn bảy tầng ven biển, đêm: dừa, sóng, một ô sáng ở tầng ba có bóng Long ở ban công (không cần diễn viên)",
    variants: { phao: "pháo hoa", ba: "hai ô đỏ sáng lần lượt ở tầng một, tầng hai, gần dần ô của Long", len: "ô sáng tắt ở tầng ba, sáng ở tầng bảy (đổi phòng)" },
    render: (v) => <MatTien v={t(v)} />,
  },
  diBienBanCong: { label: "Nền cận người ở ban công (actor cỡ 1300–1500, y≈2150): đêm biển đen", variants: { pho: "ban công chung cư Hà Nội ban ngày, nhà cao tầng", phao: "pháo hoa" }, render: (v) => <BanCong v={t(v)} /> },
  diBienSanh: { label: "Sảnh khách sạn chiều: quầy LỄ TÂN trái, vách kính nhìn biển hoàng hôn, cành đào, ghế bành đỏ trống góc phải x≈0.79 (người đứng x≈0.2–0.5 y≈1660)", variants: { ghe: "máy gần cái ghế trống", ong: "ông nội áo nâu hiện mờ, ngồi trên ghế (chỉ bé Vừng thấy)" }, render: (v) => <Sanh v={t(v)} /> },
  diBienBai: { label: "Bãi biển Phú Quốc sáng mùng một: nắng, sóng, dừa, dù đỏ, lâu đài cát x≈0.42 y≈1580 (bé quỳ nghịch cát kneel x≈0.62 y≈1680 cỡ 400)", variants: { gan: "bỏ dù và lâu đài cát, để người ngồi sát ống kính" }, outdoor: true, render: (v) => <Bai v={t(v)} /> },
  diBienKham: { label: "Phòng khám tư trên đảo, đêm, nhìn từ ngoài qua cửa kính: bác sĩ, Đan bế Vừng bên trong (người đứng ngoài: back x≈0.85 cỡ 700)", variants: { pho: "lùi ra vỉa hè, đèn đường" }, render: (v) => <Kham v={t(v)} /> },
  diBienSanBay: { label: "Sân bay: vách kính, máy bay trơn không hãng, bảng giờ PHÚ QUỐC 10:25, hàng ghế chờ (người đứng y≈1660)", variants: { som: "rạng sáng mùng ba, máy bay cất cánh, bảng HẢI PHÒNG 06:05" }, render: (v) => <SanBay v={t(v)} /> },
  diBienCanHo: { label: "Căn hộ chung cư Hà Nội: cửa kính ban công phải, ghế sofa trái, chậu quất", variants: { vali: "vali đỏ mở giữa nhà (x≈0.5 y≈1500; bé ngồi trên vali sit x≈0.5 y≈1530 cỡ 380)", toi: "tối, khóa cửa, không ai", thang: "tháng sau: ban thờ mới lập bên trái có đèn dầu, mẹ ngồi xe lăn bên cửa sổ, Vừng ngồi lòng bà (người thắp hương x≈0.22 y≈1700)" }, render: (v) => <CanHo v={t(v)} /> },
  diBienNhinRa: { label: "Cửa giữa nhà quê nhìn từ trong nhà tối ra sân, ngõ mưa phùn (bà mẹ ngồi bậc cửa quay lưng: sit back x≈0.5 y≈1470 cỡ 640)", render: (v) => <NhinRa v={t(v)} /> },
  diBienHien: { label: "Hiên nhà quê: mái ngói, cửa sổ chấn song, ớt treo, nón, cành đào (người cỡ 1100 y≈2050)", render: (v) => <Hien v={t(v)} /> },
  diBienGianTho: {
    label: "Gian thờ nhà quê ngày Tết: ban thờ hai ảnh (ông nội áo the, bố áo bộ đội) và đèn dầu bên phải, cửa sổ trái, bàn Tết sát ống kính: hộp mứt lạc còn đậy, ấm chén úp trên khay, cành đào",
    variants: { thap: "chiều hai tám, đèn dầu cháy, hương khói (mặc định)", can: "sáng mùng ba lạnh, đèn cạn dầu tắt, hoa đào rụng, mứt chén còn nguyên", me: "mẹ đứng sau bàn bày Tết", long: "Long đứng sau bàn", ban: "máy gần ban thờ, bỏ bàn Tết (người thắp đèn x≈0.8 back)" },
    render: (v) => <GianTho v={t(v)} />,
  },
  diBienBep: {
    label: "Bếp nhà quê: chạn bát trái có gầm tối, bếp củi giữa, bậc bếp ra sân phải, mâm cúng giao thừa đổ nghiêng ở bậc",
    variants: { sang: "sáng mùng ba, vắng", nga: "đêm: mẹ nằm nghiêng trên nền bếp", cu: "(nga) ông nội và bố ngồi, đứng canh bên mẹ, hiện mờ", nam: "(nga) sáng mùng hai, bà Năm đẩy cửa bếp thấy" },
    render: (v) => <Bep v={t(v)} />,
  },
  diBienCong: { label: "Hồi ức: cổng nhà quê nhìn từ ngoài ngõ, hàng rào dâm bụt, bố (trẻ hơn, áo bộ đội) đứng cổng giơ tay (con đi học: actor x≈0.8 y≈1900 cỡ 760)", variants: { gan: "máy gần bố" }, outdoor: true, render: (v) => <Cong v={t(v)} /> },
  diBienVien: { label: "Phòng bệnh viện huyện: mẹ tựa gối trên giường phải, chân bó nẹp; Đan bế Vừng đứng ở cửa trái (Long ngồi cạnh: sit x≈0.36 y≈1640 cỡ 600)", variants: { gan: "máy gần mặt mẹ", noi: "mẹ nói", vang: "không có Đan ở cửa" }, render: (v) => <Vien v={t(v)} /> },
  diBienGoi: { label: "Khung chia đôi cuộc gọi: trên Long ở hành lang tầng bảy, dưới bà Năm trước phòng CẤP CỨU viện huyện", variants: { nam: "bà Năm nói", long: "Long nói" }, render: (v) => <Goi v={t(v)} /> },
  diBienCan: {
    label: "Ảnh cận của tập (không cần diễn viên): màn hình điện thoại tự vẽ, chén nước, khóa cửa, vali có hương, gầm chạn, đèn cạn dầu, tay mẹ",
    variants: { ve: "màn hình vé Tết HÀ NỘI → PHÚ QUỐC", tin: "tin nhắn của mẹ", tra: "Long gõ trả lời tin mẹ", khoa: "tay vặn chìa khóa cửa căn hộ", goi: "Mẹ, đang gọi rồi Không trả lời", vali: "vali có bó hương, nắp sập xuống", nho1: "Mẹ, 1 cuộc gọi nhỡ, 04:12", tat: "giữ nút nguồn, màn hình tắt", may: "điện thoại tắt đen cạnh chén nước đầy", chenNua: "chén vơi nửa, vệt nước kéo ra cửa", chenCan: "chén cạn trước giường con sốt", nho23: "Bà Năm, 23 cuộc gọi nhỡ (nhảy số)", gamChan: "tay già với điện thoại trong gầm chạn", denCan: "đèn dầu cạn, tắt trên ban thờ", anhDang: "tay mẹ xem ảnh gia đình đi biển", tay: "tay mẹ vỗ lên tay con", anhOng: "ảnh thờ ông nội áo the đen" },
    render: (v) => <Can item={t(v)[0] ?? "nho1"} />,
  },
};
