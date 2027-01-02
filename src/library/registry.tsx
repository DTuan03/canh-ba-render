import React from "react";
import { DinhInside, DinhOutside, H, PaperEnd, Spotlight, Vignette, W, Workshop } from "./Backgrounds";
import { CanhBaSky, Closeup, HomeYard, RiverBank, Underwater } from "./Scenery2";
import { BenhVien, Closeup3, DenInside, DenMau, Gieng, HauCung, TramXa } from "./Scenery3";
import { BepNha, Closeup4, CLOSEUP4, CLOSEUP4_LABELS, KhoThoc, NhaBaHo, TrongKho } from "./Scenery4";
import { BenLu, Closeup5, CLOSEUP5, CLOSEUP5_LABELS, DuoiNuoc, NhaBacTu } from "./Scenery5";
import { Closeup6, CLOSEUP6, CLOSEUP6_LABELS, DeSong, GianGiua, HangNuocChe, VuonChuoi } from "./Scenery6";
import { Closeup8, CLOSEUP8, CLOSEUP8_LABELS, DenGheThay, TiemAnh, VienTinh } from "./Scenery8";
import { Closeup9, CLOSEUP9, CLOSEUP9_LABELS, QuocLo } from "./Scenery9";
import { Closeup10, CLOSEUP10, CLOSEUP10_LABELS, DeXe, DongMuong } from "./Scenery10";
import { BaiThaMa, BoTre, CauTre, Closeup12, CLOSEUP12, CLOSEUP12_LABELS, NgoPhan, NhaEch, NhaVach } from "./Scenery12";
import { BuongNa, Closeup13, CLOSEUP13, CLOSEUP13_LABELS, NhaLang, NhaPhoLy, SanDinhXua } from "./Scenery13";
import { BuongCuoi, Closeup14, CLOSEUP14, CLOSEUP14_LABELS } from "./Scenery14";
import { BuongBaLanh, MoBacCua, Closeup15, CLOSEUP15, CLOSEUP15_LABELS } from "./Scenery15";
import { Closeup16, CLOSEUP16, CLOSEUP16_LABELS } from "./Scenery16";
import { Closeup17, CLOSEUP17, CLOSEUP17_LABELS } from "./Scenery17";
import { AoDinh, BanThu, BuongTranh, Closeup18, CLOSEUP18, CLOSEUP18_LABELS, NhaTranh } from "./Scenery18";
import { BeDuong, ChoVai, CloseupBCK, CLOSEUP_BCK, CLOSEUP_BCK_LABELS, DenBaKho, KhoVai, NhaNu, SanDenBaKho } from "./SceneryBaChuaKho";
import { BuongTho, Closeup19, CLOSEUP19, CLOSEUP19_LABELS, CuaBuong, HangDoCo, VuonVai, XeKhach } from "./Scenery19";
import { CloseupH2, CLOSEUP_H2, CLOSEUP_H2_LABELS, H2Dien, H2Vuon } from "./SceneryH2";
import { CloseupNNT, CLOSEUP_NNT, CLOSEUP_NNT_LABELS } from "./SceneryNNT";
import { CloseupYT, CLOSEUP_YT, CLOSEUP_YT_LABELS, YT_BACKGROUNDS } from "./SceneryYT";
import { CloseupYT2, CLOSEUP_YT2, CLOSEUP_YT2_LABELS, YT2_BACKGROUNDS } from "./SceneryYT2";
import { BuongDuyen, CLOSEUP_TT, CLOSEUP_TT_LABELS, CloseupTT, DienLua } from "./SceneryThanhTran";
import { CLOSEUP_CB, CLOSEUP_CB_LABELS, CloseupCB, DenNui, NhaBaTang, NhaSan, PhongMay, VucNui } from "./SceneryChauBe";
import { CLOSEUP_CBT, CLOSEUP_CBT_LABELS, CloseupCBT, DienLa, DienQue } from "./SceneryCoBe";
import { CLOSEUP_CT4, CLOSEUP_CT4_LABELS, CloseupCT4, ChauTuCong, ChauTuCua, ChauTuDen, ChauTuDong, ChauTuNha, ChauTuNhaTho, ChauTuSan, ChauTuSanNha, ChauTuTramXa } from "./SceneryChauTu";
import { QuanTranhBai, QuanTranhBan, QuanTranhBe, QuanTranhBen, QuanTranhCua, QuanTranhDen, QuanTranhDien, QuanTranhGian, QuanTranhNha, QuanTranhSong, QuanTranhVien, QuanTranhXa } from "./SceneryQuanTranhNen";
import { QUAN_TRANH_CAN, QuanTranhCan } from "./SceneryQuanTranhCan";
import { CLOSEUP_CN, CLOSEUP_CN_LABELS, ChauNamBan, ChauNamGieng, ChauNamNgo, ChauNamNha, ChauNamSan, ChauNamTang, ChauNamThem, ChauNamTrong, ChauNamVuon, ChauNamXuong, CloseupCN } from "./SceneryChauNam";
import { CLOSEUP_MGC, CLOSEUP_MGC_LABELS, CloseupMGC, CuaNhaCa, KhoTa, SanNhaCa } from "./SceneryMeGoiCua";
import { BaiSongDay, CLOSEUP_CBE, CLOSEUP_CBE_LABELS, CloseupCBE, DenBaMen as DenBaMenTrong, DenBaMenNgoai, DienKhang, DoiNgang } from "./SceneryCauBe";
import { CLOSEUP_TBO, CLOSEUP_TBO_LABELS, CloseupTBO, TBO_BACKGROUNDS } from "./SceneryThacBo";
import { CLOSEUP_HB, CLOSEUP_HB_LABELS, CloseupHB, HB_BACKGROUNDS } from "./SceneryHoangBo";
import { VV_BACKGROUNDS } from "./SceneryVotVongNha";
import { CHAU_LUC_BACKGROUNDS } from "./SceneryChauLuc";
import { CLOSEUP_CT, CLOSEUP_CT_LABELS, CloseupCT, CT_BACKGROUNDS } from "./SceneryCoTam";
import { CLOSEUP_LL, CLOSEUP_LL_LABELS, CloseupLL, LL_BACKGROUNDS } from "./SceneryLocLa";
import { BN_BACKGROUNDS } from "./SceneryBanNha";
import { HOANG_CHIN_BACKGROUNDS } from "./SceneryHoangChin";
import { NOI_TRUNG_BACKGROUNDS } from "./SceneryNoiTrung";
import { CLOSEUP_CV, CLOSEUP_CV_LABELS, CloseupCV, DenSongDay, KhucCuaDe, XuongXe } from "./SceneryCungVan";
import { BT_BACKGROUNDS } from "./SceneryBanThan";
import { TAP9_BACKGROUNDS } from "./tap9";
import { KT_BACKGROUNDS } from "./kt/CanhMu";
import { NK_BACKGROUNDS } from "./kt/CanhTienCoc";
import { NN_BACKGROUNDS } from "./kt/CanhNguoiThuNam";
import { HAM_BACKGROUNDS } from "./kt/CanhHam2";
import { DenMenSan } from "./SceneryBaMen";
import { MAM_CO_BACKGROUNDS } from "./SceneryMamCo";
import { HD_BACKGROUNDS } from "./SceneryHoangDoi3";
import { CBO_BACKGROUNDS, CLOSEUP_CBO, CLOSEUP_CBO_LABELS, CloseupCBO } from "./SceneryCoBo";
import { CLOSEUP_DC, CLOSEUP_DC_LABELS, CloseupDC, DienThue, PhongTroSv } from "./SceneryDoaCan";
import { CLOSEUP_CC, CLOSEUP_CC_LABELS, CloseupCC, NhaThayTu, PhoCho, SanGieng } from "./SceneryCoChin";
import { BenXeChe, CLOSEUP_SD, CLOSEUP_SD_LABELS, CloseupSD, DenBaMen, GianGiaoSon, HoiTuongNghe, NhaBaLai, PhongKhamMat, PhongTro, SanDenTaLoi } from "./SceneryOngMuoiSoDe";
import { BaiLau, CLOSEUP_OM, CLOSEUP_OM_LABELS, CloseupOM, MieuBaiLau, TrongMieu } from "./SceneryOngMuoi";
import { CLOSEUP_CS, CLOSEUP_CS_LABELS, CloseupCS, RungSonTrang, SuoiRung } from "./SceneryCoSau";
import { BenBaoHa, CLOSEUP_DH, CLOSEUP_DH_LABELS, CLOSEUP_OB, CLOSEUP_OB_LABELS, CloseupDH, CloseupOB, NhaBen, NhaNga } from "./SceneryOngBay";
import { CloseupDTM, CLOSEUP_DTM, CLOSEUP_DTM_LABELS, DenLang, DienTho, HienCau, KhoTuong, LangChiem, NhaLam, SanCong, XuongHan } from "./SceneryDienThoMe";
import { CloseupLH, CLOSEUP_LH, CLOSEUP_LH_LABELS, CongNha, CungPhu, DeSuong, HienPhu, NhaVB, PhuDay } from "./SceneryLieuHanh";
import { AoVuon, BepRom, CloseupBM, CLOSEUP_BM, CLOSEUP_BM_LABELS, LangVuThu, NhaCuong, SanNgoi } from "./SceneryBatMe";
import { CloseupTN, CLOSEUP_TN, CLOSEUP_TN_LABELS, DamCuoi, DenDoi, LangHuuLung, LanThuoc, NhaThien, RungKhe } from "./SceneryThuongNgan";
import { BaiGao, BenSongHong, BuongVoChong, CloseupMT, CLOSEUP_MT, CLOSEUP_MT_LABELS, DeDen, HienNha, LangDe, NhaHoa, XeBuyt } from "./SceneryMauThoai";
import { BaiCotDem, BepCot, ChuongGach, CloseupGD, CLOSEUP_GD, CLOSEUP_GD_LABELS, DinhLang, NenDinh, NgoKhoi } from "./SceneryGachDinh";
import { GdBepNgai, GdDinhNgai, SacPhong } from "./SceneryGachDinh2";
import { CloseupH1, CLOSEUP_H1, CLOSEUP_H1_LABELS, H1Bep, H1CongAn, H1CongLanh, H1DenLang, H1DienThay, H1VienPhoi } from "./SceneryH1";
import { H3_BACKGROUNDS } from "./SceneryH3";
import { KD_BACKGROUNDS } from "./SceneryKinhDi";
import { H3B_BACKGROUNDS } from "./SceneryH3b";
import { BuongHom, ChuongLon, CloseupNNC, CLOSEUP_NNC, CLOSEUP_NNC_LABELS, HienTam, NhaXay, RuongDo } from "./SceneryNoNguoiChet";
import { BuongKhai, ChuaTrong, CloseupTC, CLOSEUP_TC, CLOSEUP_TC_LABELS, DauNgo, LangChiem as LangChiemTC, NhaKhai, SanChua, SonDong, XuongTac } from "./SceneryTuongChua";
import { CloseupCV4, CLOSEUP_CV4, CLOSEUP_CV4_LABELS, DongTang, LopHoc } from "./SceneryChiVe4";
import { CloseupCV3, CLOSEUP_CV3, CLOSEUP_CV3_LABELS, GiuongTre, NgoSau, VachBong } from "./SceneryChiVe3";
import { BuongMe, CloseupCV2, CLOSEUP_CV2, CLOSEUP_CV2_LABELS, CongTre, LoGach, TruongLang } from "./SceneryChiVe2";
import { BuongDem, Closeup11, CLOSEUP11, CLOSEUP11_LABELS, DeLu, NgoKhiem } from "./Scenery11";
import { BepHomGao, Closeup7, CLOSEUP7, CLOSEUP7_LABELS, CongDenDem, DeMua, SanDot, SanNha, TrongDenDem } from "./Scenery7";
import { CLOSEUP_GT, CLOSEUP_GT_LABELS, CloseupGT, DenBaMenSong, DienKhoi, SapChu, TrongDenBaMen } from "./SceneryGheThay";
import { KHONG_THAY_BACKGROUNDS } from "./SceneryKhongThay";
import { CLOSEUP_AFF_LABELS, CloseupAff } from "./DoAff";
import { Fog, HomeInside, Market, NightOverlay, Pagoda, RiceField, River, VillageRoad } from "./Scenery";

type BgDef = {
  label: string;
  variants?: Record<string, string>;
  /** có tự phủ màn đêm khi variant chứa "night" không */
  outdoor?: boolean;
  render: (variant?: string) => React.ReactNode;
};

/**
 * DANH MỤC BỐI CẢNH. Muốn thêm bối cảnh: vẽ component rồi thêm một dòng ở đây.
 * Kịch bản dùng: "bg": "<id>", "variant": "<biến thể>".
 * Với bối cảnh ngoài trời (outdoor), thêm "night" vào variant để thành cảnh đêm có trăng.
 * Mọi bối cảnh: thêm "fog" vào variant để có sương mù trôi (ví dụ "variant": "night fog").
 */
export const BACKGROUNDS: Record<string, BgDef> = {
  ...MAM_CO_BACKGROUNDS,
  ...H3_BACKGROUNDS,
  ...KD_BACKGROUNDS,
  ...H3B_BACKGROUNDS,
  ...YT_BACKGROUNDS,
  ...YT2_BACKGROUNDS,
  ...TBO_BACKGROUNDS,
  ...VV_BACKGROUNDS,
  ...CT_BACKGROUNDS,
  ...BN_BACKGROUNDS,
  ...LL_BACKGROUNDS,
  ...CHAU_LUC_BACKGROUNDS,
  ...CBO_BACKGROUNDS,
  ...HB_BACKGROUNDS,
  ...NOI_TRUNG_BACKGROUNDS,
  ...HOANG_CHIN_BACKGROUNDS,
  /* ---- "Không có thầy nào cả" (nhóm trẻ giả thầy trên mạng, dựng): SceneryKhongThay.tsx ---- */
  ...KHONG_THAY_BACKGROUNDS,
  /* ---- Đồ vật tiếp thị liên kết đợt 2 (duyệt 28/12/2026, docs/AFF.md mục 2c): DoAff.tsx. Đặt vào cảnh thường qua front: denDau@y · amChen@y · chaiRuaBat@y · tatLen@y · mutLac@y (thêm L = góc trái) ---- */
  closeupAff: {
    label: "Cận cảnh ĐỒ VẬT LỒNG VÀO TRUYỆN (aff đợt 2): đèn dầu thủy tinh, bộ ấm chén, chai nước rửa bát, tất len, hộp mứt lạc; không nhãn hiệu (variant = tên món; muốn đặt nhỏ vào góc cảnh khác thì dùng front denDau@y, amChen@y, chaiRuaBat@y, tatLen@y, mutLac@y)",
    variants: CLOSEUP_AFF_LABELS,
    render: (v) => <CloseupAff item={v?.split(/\s+/)[0]} />,
  },
  spotlight: {
    label: "Nền tối có đèn rọi (mở đầu, cảnh cận cảm xúc)",
    variants: { cold: "ánh xanh lạnh (cảnh ma)" },
    render: (v) => <Spotlight cold={v?.includes("cold")} />,
  },
  paper: { label: "Nền giấy (màn kết, lời dặn)", render: () => <PaperEnd /> },
  villageRoad: { label: "Đường làng, cổng làng, lũy tre", outdoor: true, render: () => <VillageRoad /> },
  riceField: {
    label: "Cánh đồng lúa",
    outdoor: true,
    variants: { ripe: "lúa chín vàng" },
    render: (v) => <RiceField ripe={v?.includes("ripe")} />,
  },
  river: { label: "Bến sông, con đò", outdoor: true, render: () => <River /> },
  market: { label: "Chợ quê", outdoor: true, render: () => <Market /> },
  pagoda: { label: "Cổng chùa, cây bồ đề", outdoor: true, render: () => <Pagoda /> },
  dinhOutside: { label: "Sân đình, cây đa", outdoor: true, render: () => <DinhOutside /> },
  dinhInside: {
    label: "Trong đình: cột đỏ, ban thờ, đèn lồng, hoành phi",
    variants: { empty: "hoành phi trống", new: "hoành phi mới 'PHÚC ĐỨC'" },
    render: (v) => <DinhInside variant={v} />,
  },
  homeInside: {
    label: "Gian nhà quê: cửa sổ, bàn thờ treo, phản gỗ",
    variants: { night: "ban đêm, đèn dầu" },
    render: (v) => <HomeInside night={v?.includes("night")} />,
  },
  canhBa: {
    label: "Nền thương hiệu CANH BA: trời đêm, trăng khuyết, mái làng in bóng (mở đầu và kết video)",
    variants: { dawn: "trời hửng sáng (kết video, gà gáy)" },
    render: (v) => <CanhBaSky variant={v} />,
  },
  black: { label: "Màn đen (nhịp lặng, chuyển cảnh)", render: () => <rect width={1080} height={1920} fill="#050507" /> },
  riverBank: {
    label: "Bến sông có cây gạo già, bát hương, bậc đá",
    outdoor: true,
    variants: { flood: "nước tràn bậc đá", named: "có bài vị cạnh bát hương", nobowl: "không có bát hương" },
    render: (v) => <RiverBank variant={v} />,
  },
  underwater: { label: "Dưới nước: tối, tia sáng, bọt khí", render: () => <Underwater /> },
  homeYard: {
    label: "Sân nhà nhìn vào: tường, cửa, bậc cửa, sân gạch",
    outdoor: true,
    variants: { footprints: "vệt chân trần ướt lên bậc cửa rồi quay ra", bowl: "bát cơm cắm đũa + nén hương ở bậc cửa", open: "cửa mở" },
    render: (v) => <HomeYard variant={v} />,
  },
  closeup: {
    label: "Cận cảnh đồ vật, không có người (variant = tên đồ vật)",
    variants: {
      biVe: "viên bi ve trong lòng bàn tay",
      luoc: "chiếc lược sừng ướt",
      batCom: "bát cơm cắm đôi đũa",
      dauChan: "vệt chân trần ướt trên bậc cửa",
      batHuong: "bát hương không tên",
      batHuongTen: "bát hương có bài vị Nguyễn Thị Lụa",
      baiVi: "tấm bài vị gỗ khắc tên",
      radio: "đài bán dẫn rè",
      denChim: "đèn dầu chìm dưới nước",
      banTay: "bàn tay trắng vươn lên trong nước",
      khoaCaMo: "khóa đồng con cá treo lủng lẳng, chưa cài",
      khoaCaCai: "khóa đồng con cá đã cài",
      aoVa: "áo ngự đỏ bạc màu, miếng vá gần gấu",
      aoAm: "vạt áo ngự ẩm sương",
      aoLot: "bàn tay miết lớp lót áo ngự",
      bienNhan: "tờ biên nhận mực tím vàng ố",
      dep: "dép tổ ong, quai buộc dây chuối",
      dauDep: "dấu dép tổ ong trên lớp tro",
      comNam: "nắm cơm muối vừng gói lá chuối",
      phach: "cỗ phách nằm trong hòm khóa",
      nhan: "nhẫn cưới mòn vẹt trong lòng bàn tay",
      tayRun: "bàn tay gầy run, móng nhợt",
      tayChoi: "bàn tay bà nắm cán chổi",
      anhOng: "ảnh thờ cũ, mờ",
      napRuong: "nắp rương gỗ mít khắc chữ 'Hầu Mẫu là hầu cái tâm'",
      trangHat: "chuỗi tràng hạt to, hạt thứ bảy sứt (có vòng sáng)",
      trangHatRoi: "chuỗi tràng hạt rơi trên bậc đá",
      capLong: "cặp lồng cháo nhôm bốc khói",
      khanNhan: "khăn tay gói nhẫn cưới trong hai bàn tay",
      ...CLOSEUP4_LABELS,
      ...CLOSEUP5_LABELS,
      ...CLOSEUP6_LABELS,
      ...CLOSEUP7_LABELS,
      ...CLOSEUP8_LABELS,
      ...CLOSEUP9_LABELS,
      ...CLOSEUP10_LABELS,
      ...CLOSEUP11_LABELS,
      ...CLOSEUP12_LABELS,
      ...CLOSEUP13_LABELS,
      ...CLOSEUP14_LABELS,
      ...CLOSEUP15_LABELS,
      ...CLOSEUP16_LABELS,
      ...CLOSEUP17_LABELS,
      ...CLOSEUP18_LABELS,
      ...CLOSEUP19_LABELS,
      ...CLOSEUP_CV2_LABELS,
      ...CLOSEUP_CV3_LABELS,
      ...CLOSEUP_CV4_LABELS,
      ...CLOSEUP_MT_LABELS,
      ...CLOSEUP_LH_LABELS,
      ...CLOSEUP_DTM_LABELS,
      ...CLOSEUP_OB_LABELS,
      ...CLOSEUP_DH_LABELS,
      ...CLOSEUP_CS_LABELS,
      ...CLOSEUP_OM_LABELS,
      ...CLOSEUP_CC_LABELS,
      ...CLOSEUP_TT_LABELS,
      ...CLOSEUP_CB_LABELS,
      ...CLOSEUP_CBT_LABELS,
      ...CLOSEUP_MGC_LABELS,
      ...CLOSEUP_CBO_LABELS,
      ...CLOSEUP_CT4_LABELS,
      ...CLOSEUP_CN_LABELS,
      ...CLOSEUP_SD_LABELS,
      ...CLOSEUP_CBE_LABELS,
      ...CLOSEUP_TBO_LABELS,
      ...CLOSEUP_CT_LABELS,
      ...CLOSEUP_LL_LABELS,
      ...CLOSEUP_HB_LABELS,
      ...CLOSEUP_CV_LABELS,
      ...CLOSEUP_DC_LABELS,
      ...CLOSEUP_H2_LABELS,
      ...CLOSEUP_NNT_LABELS,
      ...CLOSEUP_YT_LABELS,
      ...CLOSEUP_YT2_LABELS,
      ...CLOSEUP_TN_LABELS,
      ...CLOSEUP_BM_LABELS,
      ...CLOSEUP_GD_LABELS,
      ...CLOSEUP_NNC_LABELS,
      ...CLOSEUP_H1_LABELS,
      ...CLOSEUP_BCK_LABELS,
      ...CLOSEUP_TC_LABELS,
      ...CLOSEUP_GT_LABELS,
    },
    render: (v) => {
      const item = (v ?? "").split(/\s+/)[0];
      if (CLOSEUP_GD.includes(item)) return <CloseupGD item={item} />;
      if (CLOSEUP_NNC.includes(item)) return <CloseupNNC item={item} />;
      if (CLOSEUP_H1.includes(item)) return <CloseupH1 item={item} />;
      if (CLOSEUP_TC.includes(item)) return <CloseupTC item={item} />;
      if (CLOSEUP_GT.includes(item)) return <CloseupGT item={item} />;
      if (CLOSEUP_MT.includes(item)) return <CloseupMT item={item} />;
      if (CLOSEUP_LH.includes(item)) return <CloseupLH item={item} />;
      if (CLOSEUP_DTM.includes(item)) return <CloseupDTM item={item} />;
      if (CLOSEUP_OB.includes(item)) return <CloseupOB item={item} />;
      if (CLOSEUP_DH.includes(item)) return <CloseupDH item={item} />;
      if (CLOSEUP_CS.includes(item)) return <CloseupCS item={item} />;
      if (CLOSEUP_OM.includes(item)) return <CloseupOM item={item} />;
      if (CLOSEUP_CC.includes(item)) return <CloseupCC item={item} />;
      if (CLOSEUP_TT.includes(item)) return <CloseupTT item={item} />;
      if (CLOSEUP_CB.includes(item)) return <CloseupCB item={item} />;
      if (CLOSEUP_CBT.includes(item)) return <CloseupCBT item={item} />;
      if (CLOSEUP_CBO.includes(item)) return <CloseupCBO item={item} />;
      if (CLOSEUP_CT4.includes(item)) return <CloseupCT4 item={item} />;
      if (CLOSEUP_MGC.includes(item)) return <CloseupMGC item={item} />;
      if (CLOSEUP_CN.includes(item)) return <CloseupCN item={item} />;
      if (CLOSEUP_SD.includes(item)) return <CloseupSD item={item} />;
      if (CLOSEUP_CBE.includes(item)) return <CloseupCBE item={item} />;
      if (CLOSEUP_TBO.includes(item)) return <CloseupTBO item={item} />;
      if (CLOSEUP_CT.includes(item)) return <CloseupCT item={item} />;
      if (CLOSEUP_LL.includes(item)) return <CloseupLL item={item} />;
      if (CLOSEUP_HB.includes(item)) return <CloseupHB item={item} />;
      if (CLOSEUP_CV.includes(item)) return <CloseupCV item={item} />;
      if (CLOSEUP_DC.includes(item)) return <CloseupDC item={item} />;
      if (CLOSEUP_H2.includes(item)) return <CloseupH2 item={item} />;
      if (CLOSEUP_NNT.includes(item)) return <CloseupNNT item={item} />;
      if (CLOSEUP_YT.includes(item)) return <CloseupYT item={item} />;
      if (CLOSEUP_YT2.includes(item)) return <CloseupYT2 item={item} />;
      if (CLOSEUP_TN.includes(item)) return <CloseupTN item={item} />;
      if (CLOSEUP_BM.includes(item)) return <CloseupBM item={item} />;
      if (CLOSEUP_BCK.includes(item)) return <CloseupBCK item={item} />;
      if (CLOSEUP4.includes(item)) return <Closeup4 item={item} />;
      if (CLOSEUP5.includes(item)) return <Closeup5 item={item} />;
      if (CLOSEUP6.includes(item)) return <Closeup6 item={item} />;
      if (CLOSEUP7.includes(item)) return <Closeup7 item={item} />;
      if (CLOSEUP8.includes(item)) return <Closeup8 item={item} />;
      if (CLOSEUP9.includes(item)) return <Closeup9 item={item} />;
      if (CLOSEUP10.includes(item)) return <Closeup10 item={item} />;
      if (CLOSEUP11.includes(item)) return <Closeup11 item={item} />;
      if (CLOSEUP12.includes(item)) return <Closeup12 item={item} />;
      if (CLOSEUP13.includes(item)) return <Closeup13 item={item} />;
      if (CLOSEUP14.includes(item)) return <Closeup14 item={item} />;
      if (CLOSEUP15.includes(item)) return <Closeup15 item={item} />;
      if (CLOSEUP16.includes(item)) return <Closeup16 item={item} />;
      if (CLOSEUP17.includes(item)) return <Closeup17 item={item} />;
      if (CLOSEUP18.includes(item)) return <Closeup18 item={item} />;
      if (CLOSEUP19.includes(item)) return <Closeup19 item={item} />;
      if (CLOSEUP_CV2.includes(item)) return <CloseupCV2 item={item} />;
      if (CLOSEUP_CV3.includes(item)) return <CloseupCV3 item={item} />;
      if (CLOSEUP_CV4.includes(item)) return <CloseupCV4 item={item} />;
      return CLOSEUP3.includes(item) ? <Closeup3 item={item} /> : <Closeup variant={v} />;
    },
  },
  denMau: {
    label: "Đền Mẫu nhìn từ sân: mái cong, hoành phi, cửa, cột hiên, bậc đền, cây đại",
    outdoor: true,
    variants: {
      robe: "áo ngự đỏ treo trên cột hiên, tay áo đung đưa",
      still: "lá cây đứng im (gió tắt)",
      petals: "hoa đại rụng",
      glow: "cửa khóa ngoài, khe cửa hắt ánh nến",
      ajar: "cửa khép hờ, bên trong sáng nến",
      ash: "tro bếp và dấu dép trên bậc đền",
      festival: "ngày giỗ: đèn lồng, cờ",
      co: "biển ghi ĐỀN CÔ",
    },
    render: (v) => <DenMau variant={v} />,
  },
  denInside: {
    label: "Trong đền Mẫu: ba khám thờ buông rèm (không vẽ tượng), ban thờ, hàng nến, chiếu cung văn",
    variants: { night: "ban đêm, chỉ ánh nến", bow: "nến rạp xuống lần lượt (đêm)", festival: "ngày giỗ, đèn lồng" },
    render: (v) => <DenInside variant={v} />,
  },
  hauCung: {
    label: "Hậu cung đền: tường ván, cửa sổ nhỏ, rương áo ngự khóa con cá",
    variants: { open: "rương mở, thấy áo đỏ", lockOpen: "khóa con cá bật ra", new: "rương mới bằng gỗ mít", night: "ban đêm" },
    render: (v) => <HauCung variant={v} />,
  },
  khoThoc: {
    label: "Kho thóc nhà bá hộ nhìn từ sân: nền đá ong, tường gỗ, mái rạ, cửa khóa đồng",
    outdoor: true,
    variants: {
      ajar: "cửa hé một khe sáng",
      open: "cửa mở, thấy đống thóc",
      glow: "cửa mở, vầng sáng ấm và dáng người đàn bà khăn vấn mờ (gợi Bà Chúa Kho)",
      empty: "cửa mở, kho trống",
      trail: "vệt thóc từ cửa kho ra cổng",
      grave: "nấm đất mới sau kho",
      thread: "sợi chỉ đỏ căng đo cửa kho",
      talisman: "lá bùa đỏ dán trên cửa",
    },
    render: (v) => <KhoThoc variant={v} />,
  },
  trongKho: {
    label: "Trong kho thóc: bồ thóc tre đan, đống thóc giữa nền",
    variants: { night: "tối, khe cửa hắt sáng", dawn: "vệt sáng sớm từ cửa", glow: "vầng sáng ấm và dáng người khăn vấn mờ", empty: "bồ trống, kho trống", talisman: "lá bùa đỏ mặt trong cửa" },
    render: (v) => <TrongKho variant={v} />,
  },
  bepNha: {
    label: "Bếp đất: xó bếp tối có ổ rơm, kiềng ba chân và nồi, bậu bếp",
    variants: { night: "đêm, than hồng", keys: "chùm chìa khóa trên bậu bếp", altar: "mâm cúng ông Táo: ba mũ, chậu cá chép", nofish: "(với altar) chậu không cá", smoke: "khói hương bay thẳng", bowl: "bát cơm úp đĩa trong xó bếp", dent: "ổ rơm lõm như có người nằm", home: "bếp nhà bà Nhàn (1997), vách sáng hơn" },
    render: (v) => <BepNha variant={v} />,
  },
  nhaBaHo: {
    label: "Gian giữa nhà bá hộ: cột lim, hoành phi PHÚ QUÝ, sập gụ, tủ chè, đèn treo",
    variants: { night: "ban đêm" },
    render: (v) => <NhaBaHo variant={v} />,
  },
  bepHomGao: {
    label: "Gian bếp quê (1985) có hòm gạo gỗ, nồi gang, gác bếp",
    variants: { night: "đêm, đèn dầu", open: "hòm mở: gạo gạt phẳng, khăn đỏ", empty: "hòm mở, đáy trống" },
    render: (v) => <BepHomGao variant={v} />,
  },
  deMua: {
    label: "Đường đê đêm mưa, lầy, tre hai bên",
    variants: { footprints: "một hàng dấu chân trần một chiều", lamp: "ánh đèn bão" },
    render: (v) => <DeMua variant={v} />,
  },
  sanNha: {
    label: "Sân nhà quê Bắc Bộ: cây cau, đống rơm, chum nước, dây phơi",
    variants: { night: "đêm", bike: "xe đạp dựng" },
    render: (v) => <SanNha variant={v} />,
  },
  sanDot: { label: "Sân nhà đêm năm 1970, đống lửa đốt khăn áo hầu", variants: { ash: "lửa tàn, tối hơn" }, render: (v) => <SanDot variant={v} /> },
  deLu: {
    label: "Đê đất sông Đuống mùa lũ tháng 8/1971: mặt đê chạy chéo vào xa, nước lũ đỏ ngầu bên trái, làng thấp bên phải, điếm canh đê có mõ (đêm tự vẽ; actor đứng trên mặt đê x≈0.1–0.7)",
    variants: {
      night: "đêm (tự vẽ)", rain: "mưa", storm: "mưa bão, chớp", sandbags: "hàng bao đất dọc mép sông", torches: "đuốc trên mặt đê",
      lamp: "đèn bão trong điếm", locked: "điếm khóa cửa", swing: "mõ tự đung đưa", altar: "bát hương tạm trước điếm", clip: "bát hương tạm có kẹp tóc đỏ",
      boil: "mạch sủi chân đê phía đồng", breach: "đê vỡ, nước đổ sang làng", flooded: "làng ngập chỉ còn nóc nhà", roof: "chị Dịu bế con trên nóc nhà giữa nước",
      ghost: "đàn bà bế con đứng trên đê quay ra sông", ghostFoot: "đàn bà bế con dưới chân đê, tóc che mặt", dry: "mùa khô, nước sông xa", kerb: "kè đá năm 1992",
      sacksRow: "hàng bao khô dưới chân điếm, kẹp đỏ", old: "điếm cũ",
    },
    render: (v) => <DeLu variant={v} />,
  },
  buongDem: {
    label: "Buồng nhà gạch năm 1971: giường gỗ mắc màn, đèn dầu, cửa sổ chấn song (người nằm là actor lie, x≈0.45, y≈1500)",
    variants: {
      night: "đêm", lampOut: "đèn tắt, tối hơn", ghost: "đàn bà bế con đứng cạnh giường cúi xuống", sacksRing: "bao đất vây quanh giường",
      sackFloor: "một bao đất ướt giữa buồng", sackDoor: "bao đất ở cửa buồng", sackBed: "bao đất sát chân giường", footprints: "vết chân bùn lớn nhỏ", calm: "ấm lại", fever: "cơn sốt",
    },
    render: (v) => <BuongDem variant={v} />,
  },
  ngoKhiem: {
    label: "Nhà gạch mái ngói ông Khiêm dưới chân đê, sân gạch, cây xoan đầu ngõ",
    variants: { night: "đêm", rain: "mưa", sacks: "bao đất xếp quanh nền nhà", sacksHide: "bao giấu dưới đống rơm", ghost: "đàn bà bế con dưới gốc xoan", flood: "nước lũ tới bậc", lamp: "đèn trong nhà" },
    render: (v) => <NgoKhiem variant={v} />,
  },
  ngoPhan: {
    label: "Ngõ làng xưa, tấm phản ngoài cổng có xác đắp chiếu cói, đèn dầu, bờ tre phía sau (anh Ếch ngồi: actor x≈0.8, y≈1600). Đêm tự vẽ",
    variants: {
      night: "đêm (tự vẽ)", dawn: "sáng sớm", rain: "mưa", lamp: "đèn dầu cháy đầu phản", lampLow: "đèn leo lét sắp cạn", lampOut: "đèn tắt, tối sâu",
      birds: "bờ tre đậu kín le le, bìm bịp", eyes: "mắt chim ánh lên trong đêm", cry: "chim há mỏ kêu",
      wind: "gió lật mép chiếu", foot: "bàn chân trắng thò ra cuối chiếu", hair: "tóc ướt lòi ra đầu phản", trail: "nước rỉ thành vệt về phía người ngồi",
      ring: "vòng dấu chân ướt quanh phản", noPhan: "không có phản (ngõ trống)", lit: "nhà sau cổng sáng đèn",
    },
    render: (v) => <NgoPhan variant={v} />,
  },
  nhaVach: {
    label: "Hai nhà tranh sát vách (anh Dầu trái, anh Ếch phải), giàn tre chữ Kim cho cà, lang, bí rợ leo",
    variants: { dusk: "chiều tà", night: "đêm (tự vẽ)", building: "nhà anh Dầu dựng lại: khung cột kèo, thang tre", funeral: "đám mẹ anh Ếch: rạp trắng, cờ phướn, quan tài đỏ", roof: "mái nhà anh Ếch vá rạ mới" },
    render: (v) => <NhaVach variant={v} />,
  },
  cauTre: {
    label: "Cầu tre đầu làng mùa nước, sông đục chảy xiết (người đi trên cầu: actor x≈0.45, y≈1330)",
    variants: { dusk: "chạng vạng", night: "đêm (tự vẽ)", rain: "mưa", flood: "nước ngập sát mặt cầu", spill: "thùng dầu đổ trôi, vòng xoáy, không người" },
    render: (v) => <CauTre variant={v} />,
  },
  boTre: {
    label: "Bờ tre đầu làng nhìn từ đường ngập, tre rủ vòm, cành ngang cho chim đậu",
    variants: { birds: "le le, bìm bịp đậu kín", cry: "chim đồng loạt kêu", eyes: "mắt chim ánh lên", fly: "chim bay theo", funeral: "đám ma lội nước đi xa, không cờ không kèn", flood: "đường ngập", night: "đêm (tự vẽ)", fog: "sương sớm", rain: "mưa" },
    render: (v) => <BoTre variant={v} />,
  },
  baiThaMa: {
    label: "Bãi tha ma giữa đồng đầu làng: mộ đất, bờ ruộng, lũy tre xa",
    variants: { grave: "mộ mới đắp, hương", dig: "huyệt đào, quan tài cạnh huyệt", birds: "chim đậu kín bờ ruộng", cry: "chim kêu", flood: "ruộng ngập", old: "mộ cũ có bia", lamp: "đèn dầu cháy trên mộ cũ", night: "đêm (tự vẽ)", moon: "trăng rằm", ken: "rạp nhỏ cho phường kèn bên mộ" },
    render: (v) => <BaiThaMa variant={v} />,
  },
  nhaEch: {
    label: "Trong nhà tranh anh Ếch: cửa liếp tre, bàn gỗ đèn dầu, giường tre (người nằm: actor lie x≈0.66, y≈1500)",
    variants: { night: "đêm", barred: "then cài ngang cửa", lamp: "đèn sáng", full: "sáng sớm, đèn đầy ắp dầu, nắng qua khe", shadow: "bóng người gánh đòn gánh hắt qua khe liếp" },
    render: (v) => <NhaEch variant={v} />,
  },
  sanDinhXua: {
    label: "Sân đình làng xưa: đình mái cong, cây đa, sân gạch, núc nác xa (đoàn rồng rắn vẽ bóng ngược sáng)",
    outdoor: true,
    variants: { day: "chiều nắng vàng", night: "đêm", chain8: "đoàn tám đứa (bóng)", chain9: "thêm đứa thứ chín quay lưng ở cuối, nhạt", side: "đứa thứ chín quay nghiêng, tóc che mặt", head: "đứa thừa đứng đầu hàng dang tay", still: "đoàn đứng im", scatter: "sân trống, một chiếc dép văng" },
    render: (v) => <SanDinhXua variant={v} />,
  },
  nhaPhoLy: {
    label: "Nhà ông phó lý: sân gạch, nhà ngói năm gian, cổng gạch, cây cau",
    outdoor: true,
    variants: { night: "đêm", moon: "đêm trăng", funeral: "gian giữa mở, bàn thờ sáng, khói hương", shut: "cửa đóng, lò đốt vàng giữa sân, khói", lit: "cửa hắt sáng", sandals: "đôi dép nhỏ lăn lóc", smoke: "khói vàng bay" },
    render: (v) => <NhaPhoLy variant={v} />,
  },
  buongBaLanh: {
    label: "Buồng bà Lành ban đêm (Thái Bình 1996): vách đất, phản gỗ, bàn thờ treo nhỏ, HÒM GỖ giữa nền, đèn dầu dưới đất, chùm chìa khóa (người quỳ trước hòm: actor kneel back, x≈0.36, y≈1640; hòm ở x 520–900)",
    variants: { open: "nắp hòm mở", knock: "hòm rung ba tiếng, đèn chao", door: "nhìn qua khe cửa khép hờ", dark: "đèn tắt" },
    render: (v) => <BuongBaLanh variant={v} />,
  },
  moBacCua: {
    label: "Giấc mơ: bậc cửa buồng dưới trăng, người đàn bà tóc dài áo đỏ ngồi quay lưng đung đưa ru",
    variants: { drip: "nước sẫm nhỏ tong tong xuống bậc", still: "ngừng đung đưa" },
    render: (v) => <MoBacCua variant={v} />,
  },
  choVai: {
    label: "Chợ vải Ninh Hiệp 1999: dãy sạp chất vải cuộn cao, bạt che, vải treo, đèn bóng tròn, đám đông xa, xe đạp thồ (mẹ trên sạp: x≈0.3 y≈1560; ngồi ghi sổ: sit x≈0.6 y≈1640)",
    variants: { busy: "đông (mặc định)", empty: "vắng, ế, ánh xám", neighbor: "sạp bên phải mở vải trắng", today: "bây giờ: bạt mới" },
    render: (v) => <ChoVai variant={v} />,
  },
  denBaKho: {
    label: "Đền Bà Chúa Kho nhìn từ chân bậc: sườn núi Kho, tam quan mái cong, bậc đá, cây cổ thụ, lư hương (đi trên bậc: y≈1700)",
    outdoor: true,
    variants: { festival: "rằm tháng Giêng: đông, cờ, người đội mâm lễ", quiet: "chiều tháng Chạp vắng, lá rụng", dawn: "sáng sớm, trời hồng (gà gáy)" },
    render: (v) => <DenBaKho variant={v} />,
  },
  sanDenBaKho: {
    label: "Sân đền Bà Chúa Kho nhìn vào tiền tế: cột đỏ, cửa võng, ánh nến, lư đồng khói, sân gạch, mâm lễ (quỳ: kneel x≈0.45 y≈1660 size 560)",
    variants: { festival: "đông, nhiều mâm", big: "mâm lễ to gấp đôi", quiet: "chiều tháng Chạp, lễ mọn: xôi, chuối, hương" },
    render: (v) => <SanDenBaKho variant={v} />,
  },
  khoVai: {
    label: "Gian kho vải (Từ Sơn 1999): tường vôi, song cửa trái, phản gỗ chất vải cuộn, GÓC TRÁI hàng cô Nụ, ban thờ nhỏ có gói lộc đỏ phải, đèn tuýp (quỳ: kneel x≈0.5 y≈1680 size 580; nằm phản: lie x≈0.5 y≈1380)",
    variants: { day: "ban ngày (mặc định)", bags: "bao tải vải hoa ở góc trái", mold: "nồm: mốc từ lõi, vải vứt nền", moldLeft: "chỉ góc trái mốc", rotten: "bao vải mục giữa nền", night: "đêm, đèn tắt, đèn đường qua song", lamp: "đêm, đèn tuýp chập chờn", dream: "giấc mơ: ánh vàng, BÓNG Bà ngồi quay lưng trên chồng vải", dawn: "bình minh qua song", incense: "sáng, nắng, khói trầm", faded: "gói lộc bạc màu", tidy: "vải xếp gọn", feast: "mâm lễ chất cao trước ban thờ", peek: "nhìn qua khe cửa (dùng với dream)" },
    render: (v) => <KhoVai variant={v} />,
  },
  beDuong: {
    label: "Đường tỉnh ven Từ Sơn: đường nhựa, cột điện, ruộng xa; mảnh đất cắm cọc / bãi hàng Lạng Sơn có xe tải / cổng nhà chạng vạng có xe Cub (đứng: y≈1700)",
    outdoor: true,
    variants: { plot: "mảnh đất cắm cọc (mặc định)", truck: "bãi hàng Lạng Sơn, xe tải chở bao vải, đồi xa", gate: "chạng vạng: cổng nhà, đèn đường, xe Cub dựng" },
    render: (v) => <BeDuong variant={v} />,
  },
  nhaNu: {
    label: "Nhà cô Nụ ở Lạng Giang: mái rạ thấp, tường đất, bậc thềm gạch vỡ, sân đất, đống rơm, chum, đồi trung du (ngồi bậc thềm: sit x≈0.36/0.6 y≈1560)",
    outdoor: true,
    variants: { dusk: "chiều muộn, trời cam tím, cửa hắt đèn" },
    render: (v) => <NhaNu variant={v} />,
  },
  buongTho: {
    label: "Buồng thờ nhà ngói của bà (Hải Dương 1996): ban thờ gỗ, ảnh bà khăn vấn, hoành phi, đèn dầu, cửa sổ song gỗ, CÁI TRÁP sơn son giữa chiếu, chuông đồng (ngồi trước tráp quay lưng: sit back x≈0.5 y≈1640 size 560)",
    variants: { day: "ban ngày, nắng xiên (mặc định)", night: "đêm, đèn dầu", out: "đèn tắt", open: "tráp mở nắp", items: "khăn áo màu bày quanh tráp", empty: "buồng trống, không còn ban thờ, nắng chiếu" },
    render: (v) => <BuongTho variant={v} />,
  },
  cuaBuong: {
    label: "Gian giữa nhà ngói nhìn vào CỬA BUỒNG THỜ gỗ đóng then, tủ chè, phích, cột, lịch; chiếu nằm tiền cảnh (nằm: lie x≈0.4 y≈1640 size 520)",
    variants: { crack: "khe cửa hắt sáng vàng", cold: "khe sáng lạnh, xanh", open: "cửa mở, thấy tráp mở trong buồng", khan: "khăn đỏ trải trên chiếu", tray: "mâm lễ trình đồng giữa nhà", day: "ban ngày" },
    render: (v) => <CuaBuong variant={v} />,
  },
  vuonVai: {
    label: "Vườn vải ven sông (Thanh Hà): sông, thuyền nan, cây vải tán thấp, mái ngói sau vườn, ngõ gạch, bờ cỏ (ngồi bờ quay lưng: sit back x≈0.45 y≈1560)",
    outdoor: true,
    variants: { dusk: "chập tối, trời tím cam", fog: "sương sớm" },
    render: (v) => <VuonVai variant={v} />,
  },
  hangDoCo: {
    label: "Hàng đồ cổ Hà Nội 1996: giá gỗ chất tượng, lư đồng, bình gốm, đèn tròn, quầy kính trái, cửa sắt kéo (ông chủ: x≈0.72)",
    variants: { khan: "vành khăn đặt trên quầy" },
    render: (v) => <HangDoCo variant={v} />,
  },
  xeKhach: {
    label: "Trong xe khách cũ: ghế giả da, cửa sổ nhìn quốc lộ bụi đỏ chạy lùi, giá đồ, bao tải, lồng gà (ngồi: sit x≈0.42/0.62 y≈1600)",
    render: (v) => <XeKhach variant={v} />,
  },
  nhaTranh: {
    label: "Gian giữa nhà tranh vách đất (Hà Nam Ninh 1987): bàn thờ gỗ mộc có ảnh cô gái, bát hương, đèn dầu, cửa buồng rèm xanh bên phải, chõng tre",
    variants: { day: "ban ngày (mặc định)", night: "đêm, đèn dầu", dim: "đèn vặn nhỏ, tối", tray: "mâm cơm giỗ", full: "bát cơm cúng đầy", half: "bát cơm cúng vơi nửa", puddle: "vũng nước dưới chân bàn thờ", le: "lễ tiễn vong: mâm cỗ, nến, hương kín bát, chiếu giữa nhà", smoke: "khói hương đặc cuộn về góc trái", out: "đèn tắt phụt: tối đen, chỉ còn đầu hương đỏ", anhBo: "bàn thờ thêm ảnh bố (quân phục) cạnh ảnh chị", anhMe: "thêm ảnh mẹ (khăn mỏ quạ)" },
    render: (v) => <NhaTranh variant={v} />,
  },
  buongTranh: {
    label: "Buồng nhà tranh nhìn ra BẬC CỬA: giường tre mắc màn bên trái, cửa buồng giữa khung nhìn ra gian ngoài và cửa ngõ sau (ngồi bậc cửa: sit back x≈0.62 y≈1560 size 600; nằm: lie x≈0.24 y≈1300)",
    variants: { night: "đêm (mặc định)", day: "sáng sớm", moon: "trăng hắt vào", wet: "bậc cửa ướt", trail: "vệt chân ướt ra ngõ sau", drip: "giọt nước rơi", dark: "tối hẳn", liep: "cửa liếp tre đóng, cài then gỗ", bedwet: "nền đất ướt một khoảng ngay chân giường (phía trong buồng)" },
    render: (v) => <BuongTranh variant={v} />,
  },
  aoDinh: {
    label: "Ao đình: cây gạo đầu ao, mái đình bên kia ao, bèo tây, BẬC ĐÁ RÊU xuống nước ở tiền cảnh phải (đứng ngập: x≈0.62 y≈1700 wade)",
    outdoor: true,
    variants: { ripple: "mặt ao gợn vòng không có gió", still: "mặt ao lặng phẳng", night: "đêm trăng", lamp: "đêm, người cầm đèn bão ra mò ao (KHÔNG thêm night)", dawn: "tảng sáng, sương trắng phủ mặt ao" },
    render: (v) => <AoDinh variant={v} />,
  },
  truongLang: {
    label: "Trường cấp I làng (1987): dãy lớp mái ngói đỏ tường vôi vàng, cột cờ, cây bàng, trống trường, sân đất (người đứng y≈1500)",
    outdoor: true,
    render: (v) => <TruongLang variant={v} />,
  },
  congTre: {
    label: "Ngõ nhỏ cổng tre nhà bà Thìn: rào râm bụt hoa đỏ, cây cau, nhà rạ, ngõ đất, chiều; ghế con và cơi trầu (ngồi cổng: sit x≈0.3 y≈1560)",
    outdoor: true,
    render: (v) => <CongTre variant={v} />,
  },
  loGach: {
    label: "Lò gạch đầu làng: lò đất có ống khói bốc khói, cửa lò đỏ lửa, hàng gạch mộc phơi, khuôn gạch, xe cút kít (người đứng y≈1560)",
    outdoor: true,
    render: (v) => <LoGach variant={v} />,
  },
  dongTang: {
    label: "Đám tang ngoài đồng rạ: nấm mộ mới đắp, vòng hoa giấy, hương khói, cờ phướn trắng, gò mộ cũ (người đứng: y≈1620)",
    outdoor: true,
    variants: { mo: "chỉ còn nấm mộ mới, người về dần xa xa" },
    render: (v) => <DongTang variant={v} />,
  },
  lopHoc: {
    label: "Lớp học cấp một những năm 1990: bảng đen chữ phấn, bàn gỗ dài, học trò áo trắng khăn quàng đỏ ngồi quay lưng (cô giáo: x≈0.74 y≈1300 size 640)",
    render: () => <LopHoc />,
  },
  vachBong: {
    label: "Vách đất giữa hai buồng nhìn từ giường Lan: đèn dầu bên kia hắt sáng qua kẽ vách, in BÓNG bố mẹ (nằm: lie x≈0.3 y≈1560)",
    variants: { me: "bóng mẹ đứng cầm bọc giấy", bo: "bóng bố ngồi bên bàn", slam: "bố giơ tay đập xuống bàn, bóng đèn nảy" },
    render: (v) => <VachBong variant={v} />,
  },
  giuongTre: {
    label: "Giường tre ba chỗ nằm nhìn chéo, chỗ trong cùng sát vách để trống (mẹ ngoài: lie y≈1640 · Lan giữa: lie y≈1500 · trống y≈1340)",
    variants: { night: "đêm (mặc định)", day: "sáng", keo: "cái kéo ló dưới gối", seep: "chỗ trống thẫm nước dần", wet: "vệt ướt hình người + sợi tóc dài", cold: "hơi lạnh xanh phía trong", empty: "chiếu cuộn, không gối" },
    render: (v) => <GiuongTre variant={v} />,
  },
  ngoSau: {
    label: "Sân sau và cổng ngõ sau đêm sương, lối đất ra ao đình, chum nước, bụi chuối (đứng chắn cổng: x≈0.5 y≈1380 size 600; giữa sân: y≈1760)",
    outdoor: true,
    variants: { fog: "sương dày", lamp: "đèn trong nhà vừa bật, ánh vàng hắt từ trái" },
    render: (v) => <NgoSau variant={v} />,
  },
  buongMe: {
    label: "Buồng mẹ nhà tranh: vách đất, cửa sổ nắng xiên, sào quần áo, giường tre, HÒM GỖ cũ góc phải (ngồi bên hòm: sit x≈0.62 y≈1560)",
    variants: { open: "nắp hòm mở" },
    render: (v) => <BuongMe variant={v} />,
  },
  banThu: {
    label: "Bàn viết thư năm 2026: đèn bàn, giấy viết tay, cốc trà, giá sách, cửa sổ đêm thị xã (người ngồi: sit x≈0.5 y≈1420 size 760)",
    variants: { anhCon: "ảnh màu cô con gái 16 tuổi tóc dài trên bàn" },
    render: (v) => <BanThu variant={v} />,
  },
  buongCuoi: {
    label: "Buồng cưới nhà ngói Thái Bình 1995: giường mắc màn, chăn hoa đỏ, giấy hồng điều, đồng hồ quả lắc, cửa sổ chấn song, HÒM GỖ LIM KHÓA ĐỒNG góc phải (nằm: lie x≈0.36 y≈1430; ngồi mép giường: sit y≈1600)",
    variants: { night: "đêm, trăng qua song", lamp: "đèn dầu thắp", lampOut: "đèn vừa tắt, tối hơn", lid: "nắp hòm nhích lên rồi hạ", knock: "hòm rung theo ba tiếng gõ", incense: "nén hương cắm khe gạch cạnh hòm", clock3: "đồng hồ gần 3 giờ", empty: "không còn hòm" },
    render: (v) => <BuongCuoi variant={v} />,
  },
  buongNa: {
    label: "Buồng trong nhà phó lý: vách ván, cửa sổ chấn song, phản chiếu (người nằm: actor lie), cửa buồng bên phải",
    variants: { night: "đêm", luoi: "lưới đánh cá treo cửa, bùa giấy vàng (không dùng chữ net: trùng màn)", lamp: "đèn dầu", pot: "nồi thuốc sắc bốc hơi", altar: "khói vàng mù", lit: "cửa hắt sáng" },
    render: (v) => <BuongNa variant={v} />,
  },
  nhaLang: {
    label: "Nhà ông lang dưới gốc núc nác cuối làng: nhà tranh, phên phơi lá thuốc, cối giã",
    outdoor: true,
    variants: { night: "đêm", lamp: "cửa mở hắt sáng đèn", moon: "trăng", road: "đường làng đêm trăng dẫn tới gốc núc nác xa" },
    render: (v) => <NhaLang variant={v} />,
  },
  dongMuong: {
    label: "Cánh đồng chiêm trũng Hải Hưng mùa đông 1977: cây đa cổ thụ, miếu gạch nhỏ dưới gốc, đường mương, lán tre đội thủy lợi (đêm tự vẽ, đèn và ma nằm trên lớp tối)",
    variants: {
      line: "dây vạch đường mương căng qua gốc đa",
      ditch: "mương đã đào, đất đổ dọc bờ",
      nomieu: "miếu đã dỡ, còn nền gạch vỡ",
      sunk: "đoạn mương qua gốc đa sụt lấp",
      lan: "lán tre đội thủy lợi bên bờ",
      lamp: "lán có đèn bão sáng",
      collapsed: "cành đa gãy đè sập lán xuống lòng mương",
      storm: "gió mùa mưa rét, tán đa vặn, chớp",
      rain: "mưa phùn",
      torches: "đuốc người làng ngoài đồng",
      building: "đang xây lại miếu, gạch xếp",
      newMieu: "miếu mới trên bờ mương, hai bát hương",
      spring: "mùa xuân: nước chảy trong mương, mạ xanh, miếu mới",
      y1997: "hai mươi năm sau: như spring",
      dusk: "chiều",
      ghost: "ông già ngồi bó gối quay lưng chỗ miếu cũ",
      ghostTurn: "ông già quay lại, mặt nhòe",
      ghostMud: "ông già lội dưới mương cúi mò bùn",
      ghostWalk: "ông già đi xa dần về phía làng",
      night: "đêm (tự vẽ)",
    },
    render: (v) => <DongMuong variant={v} />,
  },
  deXe: {
    label: "Đường đê ven sông có xe cải tiến (người ngồi xe là actor ở x≈0.55)",
    outdoor: true,
    variants: { night: "đêm" },
    render: (v) => <DeXe variant={v} />,
  },
  quocLo: {
    label: "Khúc cua quốc lộ 1 (Nam Hà 1991): đường nhựa cong, cột cây số PHỦ LÝ 12 KM, bát hương sứt dưới cỏ, cột điện, đồng rạ",
    outdoor: true,
    variants: {
      dusk: "chiều nhá nhem",
      dream: "sương trắng của giấc mơ",
      money: "tiền giấy rơi lả tả trên mặt đường",
      funeral: "đám ma đi qua: nhà táng đỏ, cờ trắng, người chít khăn tang",
      headlights: "đèn pha xe tải từ xa rọi tới",
      truck: "xe tải chở đá lao qua",
      shades: "bóng người mờ ngồi bó gối trong cỏ",
      mau: "Mẫu áo đỏ, khăn đỏ hiện dần, tay nắm tay đứa trẻ (actor ở x≈0.62) — mỗi tập tối đa một lần",
      offering: "nồi cháo, đĩa muối gạo, hương thắp ở các bát hương, cỏ đã nhổ",
      fresh: "bát hương mới sạch sẽ, có hương (hai mươi năm sau)",
    },
    render: (v) => <QuocLo variant={v} />,
  },
  tiemAnh: {
    label: "Tiệm ảnh chợ Rồng (1993): phông mây xanh, ảnh cưới treo tường, đèn chụp, máy Zenit, tủ kính, quầy gỗ, cửa ra chợ có nắng",
    variants: { night: "đêm, đèn dầu trên quầy", envelope: "phong bì trên quầy", gold: "hai chỉ vàng gói giấy hồng trên quầy" },
    render: (v) => <TiemAnh variant={v} />,
  },
  denGheThay: {
    label: "Trong đền Mẫu đêm có ghế gỗ chạm của đồng thầy (thêm vào trongDenDem)",
    variants: { scarf: "khăn đỏ vắt trên tay ghế", mo: "đêm mở phủ: thêm nến, khói hương", shadows: "bóng người mờ gảy đàn", lamp: "ánh đèn bão" },
    render: (v) => <DenGheThay variant={v} />,
  },
  vienTinh: {
    label: "Phòng bệnh viện tỉnh (1993): giường sắt, bình truyền, màn túm, cửa sổ chớp, quạt trần, phích, cặp lồng",
    variants: { night: "đêm, đèn tuýp chập chờn" },
    render: (v) => <VienTinh variant={v} />,
  },
  trongDenDem: {
    label: "Trong đền Mẫu ban đêm: nến, chiếu cung văn trống có cây đàn nguyệt",
    variants: { shadows: "bóng người mờ ngồi gảy đàn (hiện rồi nhạt)", lamp: "ánh đèn bão rọi" },
    render: (v) => <TrongDenDem variant={v} />,
  },
  congDenDem: {
    label: "Cổng đền Mẫu đêm mưa, cửa khóa ngoài khe sáng nến",
    variants: { torches: "đuốc ở cổng", open: "cửa mở" },
    render: (v) => <CongDenDem variant={v} />,
  },
  gianGiua: {
    label: "Gian giữa nhà ngói quê (1994): ban thờ mới, ảnh thờ, cái đài bán dẫn, chiếu",
    variants: { night: "đêm, đèn dầu", radioOn: "đài sáng đèn", noRadio: "không có đài trên ban thờ", radioFloor: "đài rơi dưới nền, nắp pin bật", lampOut: "đèn tắt, tối đen", feast: "mâm cỗ giỗ", clock: "đồng hồ treo tường" },
    render: (v) => <GianGiua variant={v} />,
  },
  vuonChuoi: {
    label: "Vườn chuối sau nhà, luống rau",
    outdoor: true,
    variants: { fallen: "rổ rau đổ, cái đài nằm trên cỏ", measure: "cọc và thước dây đo đất", night: "đêm" },
    render: (v) => <VuonChuoi variant={v} />,
  },
  deSong: {
    label: "Đường đê ven sông, nhà ngói, cổng ngõ",
    outdoor: true,
    variants: { funeral: "cổng có khăn tang, vòng hoa", night: "đêm" },
    render: (v) => <DeSong variant={v} />,
  },
  hangNuocChe: {
    label: "Hàng nước chè đầu chợ xã: phản, ấm tích, chén, mái lá",
    outdoor: true,
    variants: { money: "tiền đặt trên phản" },
    render: (v) => <HangNuocChe variant={v} />,
  },
  benLu: {
    label: "Bến sông Mây mùa lũ nhìn từ bờ: khúc nước xoáy, gốc gạo có vạch sơn đỏ, bậc đá",
    outdoor: true,
    variants: { storm: "đêm mưa bão, không trăng, có chớp", whirl: "khúc xoáy rõ", boatFar: "đò vòng xa", boatIn: "đò giữa xoáy", lit: "hương mũi đò cháy", glow: "vầng trắng dưới xoáy", high: "nước chạm vạch, ngập bậc đá", calm: "mặt sông lặng", rain: "mưa", nopole: "đò không sào" },
    render: (v) => <BenLu variant={v} />,
  },
  nhaBacTu: {
    label: "Nhà bác Tư lái đò nhìn từ ngõ: mái rạ, vách đất, cửa liếp",
    outdoor: true,
    variants: { storm: "đêm mưa bão, không trăng", roofPole: "cây sào cũ gác trên mái", poleDoor: "cây sào dựng ở cửa", rain: "mưa", shut: "cửa đóng, khe sáng đèn" },
    render: (v) => <NhaBacTu variant={v} />,
  },
  duoiNuoc: {
    label: "Dưới nước đêm lũ: đục, tối, bọt khí",
    variants: { murky: "tối hơn", glow: "vầng trắng", mau: "Mẫu Thoải hiện hình (áo ngự trắng, khăn vấn, hào quang) — mỗi tập tối đa một lần", calm: "lặng, vầng trắng chìm dần" },
    render: (v) => <DuoiNuoc variant={v} />,
  },
  benSongHong: {
    label: "Bến sông Hồng dưới chân đê nhìn ra sông: bậc đá, sương (ngồi bậc đá quay lưng: sit back x≈0.5 y≈1780 size 520)",
    outdoor: true,
    variants: { fog: "sương đặc tảng sáng", split: "sương tách một đường", glowFar: "vệt sáng trắng mờ xa", glow: "quầng sáng, vòng nước, sen trắng", mau: "Mẫu Thoải hiện trên sen (mỗi tập một lần)", dusk: "chiều, nén hương kẽ đá", sun: "sương tan, nắng sớm", summer: "trưa hè (hồi ức)" },
    render: (v) => <BenSongHong variant={v} />,
  },
  baiGao: {
    label: "Bãi ngô nhìn vào bờ: gốc gạo to mép bãi, thân đê và cổng đền xa (người nấp sau gốc gạo: x≈0.62 y≈1440 size 360)",
    outdoor: true,
    variants: { fog: "sương", nap: "bóng đàn ông nép sau gốc gạo", sun: "sương tan" },
    render: (v) => <BaiGao variant={v} />,
  },
  langDe: {
    label: "Làng ven đê Thường Tín 2015–2021: đường bê tông, nhà ống, nhà ngói cổng sắt, cột điện (đứng y≈1700)",
    variants: { night: "đêm, đèn đường", dawn: "sáng sớm, biển xe buýt" },
    render: (v) => <LangDe variant={v} />,
  },
  nhaHoa: {
    label: "Gian giữa nhà bà Hòa 2015–2021: ban thờ treo, ảnh cưới, ti vi, quạt cây, phản gỗ trái, nền gạch hoa (ngồi chiếu y≈1640)",
    variants: { meal: "mâm cơm trên chiếu", feast: "đám giỗ hai mâm cỗ", night: "đêm, đèn tuýp", smoke: "hương đang cháy", baby: "nôi em bé" },
    render: (v) => <NhaHoa variant={v} />,
  },
  buongVoChong: {
    label: "Buồng hai vợ chồng: giường chăn hoa, cửa sổ đèn đường, lịch tờ, mắc áo đứng góc phải (ngồi mép giường sit x≈0.42 y≈1600)",
    variants: { night: "đêm", ao: "bộ khăn áo trắng treo trên mắc như người đứng", lich: "lịch khoanh đỏ rồi gạch" },
    render: (v) => <BuongVoChong variant={v} />,
  },
  hienNha: { label: "Hiên nhà đêm, cửa hắt sáng vàng, bậc thềm (ngồi bậc: sit x≈0.4 y≈1640)", render: (v) => <HienNha variant={v} /> },
  deDen: {
    label: "Mặt đê có đường nhựa, cổng đền Mẫu ven đê đèn lồng đỏ, sông dưới chân đê (đi trên đê: y≈1620)",
    variants: { moon: "đêm rằm, trăng tròn", dawn4: "bốn giờ sáng, đền sáng nến, bóng người", day: "ban ngày" },
    render: (v) => <DeDen variant={v} />,
  },
  xeBuyt: { label: "Trong xe buýt chiều, cửa kính nhìn đường đê lùi lại (ngồi: sit y≈1600)", render: (v) => <XeBuyt variant={v} /> },
  /* ---- H1 "Lễ mở phủ ba trăm triệu" (đề hot Đạo Mẫu): SceneryH1.tsx ---- */
  h1DienThay: {
    label: "Điện phủ tư gia 2019 của thầy: khám Tam tòa viền led chạy, ghế thầy đỏ, mâm bồng tiền, điện thoại LIVE, cờ ngũ hành (thầy ngồi ghế sit x≈0.64 y≈1500 size 520; quỳ trước mâm kneel x≈0.3 y≈1800 size 600)",
    variants: { dong: "hàng người ngồi chờ, bóng lưng tiền cảnh", mophu: "ngày mở phủ: mâm lễ tầng tầng, khói nhiều, đông người", vang: "vắng", noLive: "bỏ điện thoại LIVE (chuyện trước 2010)" },
    render: (v) => <H1DienThay variant={v} />,
  },
  h1VienPhoi: {
    label: "Phòng bệnh viện Phổi tỉnh 2019: giường sắt trắng tiền cảnh trái, hai giường xa, cây truyền dịch, tủ đầu giường, cửa sổ chấn song (nằm lie x≈0.34 y≈1420 size 600; ngồi ghế sit x≈0.8 y≈1720; ngồi cuối giường sit x≈0.6 y≈1420 size 380)",
    variants: { night: "đêm, đèn trực xanh", day: "ban ngày", dent: "đệm cuối giường lõm một chỗ tròn" },
    render: (v) => <H1VienPhoi variant={v} />,
  },
  h1DenLang: {
    label: "Đền Mẫu nhỏ của làng: khám ba pho, ban thờ gỗ, đôi nến (quỳ giữa gian kneel x≈0.5 y≈1780)",
    variants: { mo: "giấc mơ: rực ánh nến đỏ, khói hương, Mẫu Liễu Hạnh ngồi giữa, cửa sau mở ra vùng sáng, hoa đại rơi", he: "hé: chưa thắp nến mà khám hắt ánh đỏ, khói trầm mỏng bay lên" },
    render: (v) => <H1DenLang variant={v} />,
  },
  h1Bep: { label: "Bếp nhà mái bằng 2019: bếp ga, xoong treo, chạn bát, NÓC CHẠN có bát hương nhỏ không ảnh (đứng thắp hương x≈0.62 y≈1760 back)", variants: { night: "đêm, bóng đèn vàng, hương cháy" }, render: (v) => <H1Bep variant={v} /> },
  h1CongLanh: { label: "Cổng gạch nhà ở làng, cánh sắt xanh khép khóa, râm bụt, đường bê tông nắng (quỳ ngoài cổng kneel x≈0.5 y≈1820 back)", outdoor: true, render: (v) => <H1CongLanh variant={v} /> },
  h1CongAn: { label: "Trụ sở công an huyện: nhà vàng hai tầng, biển CÔNG AN HUYỆN, cột cờ, xe ô tô (đứng sân y≈1760)", outdoor: true, render: (v) => <H1CongAn variant={v} /> },
  /* ---- Đề H2 "Mẹ tôi mất, ba anh em tranh điện thờ": SceneryH2.tsx ---- */
  h2Dien: {
    label: "H2 · Gian điện tư gia bà Đào: khám Tam tòa + ban lệch trái, cửa gỗ lim tường phải, máy điện thoại bàn, ghế hầu gỗ bên phải (đứng y≈1760 size 600; quỳ y≈1740; cạnh ghế x≈0.86)",
    variants: { night: "đêm, đèn dầu lạc", quay: "ghế hầu quay ra cửa, khăn đỏ vắt tựa", hau: "vấn hầu: nến, khói, sáng ấm", khan: "khăn phủ diện rơi dưới chân ghế", hom: "hòm công đức ở cửa", ring: "máy bàn đổ chuông", chieu: "chiếu, gối, sổ xanh", open: "cửa mở, nắng hắt" },
    render: (v) => <H2Dien variant={v} />,
  },
  h2Vuon: {
    label: "H2 · Vườn nhãn nhìn ra gian điện nhỏ mái ngói, cửa gỗ lim, câu đối, bậc gạch; góc nhà ba gian trái (trước cửa điện x≈0.62 y≈1760 size 620 back)",
    outdoor: true,
    variants: { tang: "rạp tang, khăn trắng, người đi lại xa", dem: "đêm, khe cửa sáng đèn dầu", locked: "ổ khóa đồng đã cài", rain: "mưa" },
    render: (v) => <H2Vuon variant={v} />,
  },
  /* ---- "Mẹ đem sổ đỏ đi cắt căn cho con" (Cậu Bé Đồi Ngang, bà Mến, dựng): SceneryCauBe.tsx ---- */
  denBaMenTrong: {
    label: "Đền bà Mến (trong) ven sông Đáy, dùng cho mọi tập có bà Mến: khám Mẫu buông rèm đỏ, BAN CẬU phải có ĐÔI HÈO đỏ, cửa trái nhìn ra sông và bến đò, chuông treo, chiếu cói (đứng y≈1760 size 600; ngồi chiếu sit y≈1720; nằm trước ban Cậu lie x≈0.56 y≈1600 size 420; quỳ kneel y≈1780)",
    variants: { dem: "đêm, nến", trong: "ban Cậu mất đôi hèo", heoChieu: "đôi hèo nằm trên chiếu", hai: "hai đôi hèo (đền + đôi cũ)", lech: "(với hai) đôi cũ đặt lệch", sang: "sáng sớm, nắng xiên" },
    render: (v) => <DenBaMenTrong variant={v} />,
  },
  denBaMenNgoai: {
    label: "Đền bà Mến (ngoài): đền nhỏ mái ngói rêu biển ĐỀN MẪU, cây gạo già trái, bến đò sông Đáy, núi đá vôi xa, lư hương đá (ngồi hiên sit x≈0.62 y≈1560 size 520; đứng sân y≈1780 size 600)",
    outdoor: true,
    variants: { chieu: "chạng vạng (mặc định)", sang: "sáng sớm sương", dem: "đêm trăng, đèn trong đền" },
    render: (v) => <DenBaMenNgoai variant={v} />,
  },
  dienKhang: {
    label: "Điện ông thầy (cắt căn, mở phủ lừa): ban đỏ ba tầng tượng mạ vàng, tiền lễ chất đống, đèn lồng đỏ, sập gụ phải có TRÁP SƠN SON KHÓA CON DƠI (thầy ngồi sập sit x≈0.8 y≈1440 size 480; người giữa vòng chỉ sit x≈0.42 y≈1640 size 420; quỳ kneel x≈0.62 y≈1820 size 560)",
    variants: { le: "lễ cắt căn: vòng chỉ đỏ, hình nhân cháy", nenTat: "nến tạt ngược, khói đứng", cauBe: "Cậu Bé đứng sau người ngồi giữa", hien: "Cậu hiện dần", go: "Cậu gõ hèo: chỉ đứt, tráp bật, sổ đỏ đổ", tung: "sau đó: tráp mở, sổ đỏ rải chiếu", ngay: "chưa lễ" },
    render: (v) => <DienKhang variant={v} />,
  },
  baiSongDay: {
    label: "Bãi sông Đáy đêm trăng: bãi cát, cọc lều mục mép nước, lau sậy, làng bên kia (đứng mép nước quay lưng x≈0.46 y≈1420 size 380 back; chạy tới x≈0.2 y≈1780 size 600)",
    outdoor: true,
    variants: { duoc: "người làng cầm đuốc tìm", leu: "hồi tưởng: lều tạm trên bãi, mưa", cauBe: "Cậu Bé dang hèo chắn giữa người và dòng nước", hien: "Cậu hiện dần", mat: "lá xanh bay, Cậu đã biến" },
    render: (v) => <BaiSongDay variant={v} />,
  },
  doiNgang: {
    label: "Giấc mơ: quả đồi nằm ngang dưới trăng, cậu bé áo xanh lá ngồi trên đồi đôi hèo trên gối (Cậu Bé Đồi Ngang), sương, cỏ lau, đom đóm",
    variants: { xa: "Cậu nhỏ, xa (mặc định)", gan: "Cậu gần hơn" },
    render: (v) => <DoiNgang variant={v} />,
  },
  /* ---- "Ba thầy phán căn nặng, mở phủ xong thì cái về không phải Thánh" (vong ông cung văn, bà Mến, dựng): SceneryCungVan.tsx ---- */
  denSongDay: {
    label: "Đền bà Mến ven sông Đáy, TRONG gian đền, bản có đàn nguyệt treo vách và cửa nhìn ra sông (tập vong ông cung văn; bản khác: denBaMenTrong, ngoài sân: denBaMen, denBaMenNgoai): gian đền nhỏ, khám buông rèm đỏ, hoành phi MẪU NGHI, đôi đèn dầu, đàn nguyệt cũ treo vách trái, cửa phải nhìn ra sông có thuyền, chiếu cói (ngồi chiếu đối nhau sit x≈0.32/0.68 y≈1640 size 540; quỳ trước ban kneel x≈0.5 y≈1760 back; đứng y≈1780 size 600)",
    variants: { dem: "đêm, đèn dầu, trăng ngoài cửa (mặc định)", ngay: "ban ngày, nắng xiên, sông sáng", khoi: "hương khói bay thẳng (lễ thành)", dong: "cửa đóng", danBan: "không treo đàn trên vách (đàn đang ở tay người)" },
    render: (v) => <DenSongDay variant={v} />,
  },
  xuongXe: {
    label: "Xưởng sửa xe máy chân đê (thời nay): cửa cuốn nhìn ra đê, bảng cờ lê, sổ nợ, gác xép ván có thang tre, xe máy dựng giữa trái, lốp chồng (đứng y≈1760 size 600; ngồi sit x≈0.72 y≈1640; nằm lie x≈0.36 y≈1640)",
    variants: { dem: "đêm, đèn tuýp lạnh", suaDan: "đêm, bàn thợ có cây đàn nguyệt đang sửa, đèn bàn (ngồi sửa sit x≈0.62 y≈1620 size 520)", vachDan: "sáng sớm, cây đàn nguyệt treo vách phải, nắng xiên bụi bay", gac: "máy nhìn trên gác xép: đồ khách bỏ quên, bao tải trong góc", mo: "(với gac) bao tải mở, cây đàn gãy cần", camCo: "ngoài xưởng: biển SỬA XE THÀNH, cửa cuốn đóng dán giấy ĐÃ CẦM CỐ (đứng sân y≈1760)" },
    render: (v) => <XuongXe variant={v} />,
  },
  khucCuaDe: {
    label: "Khúc cua đê đường nhựa, sông bên phải, ruộng trái, cột điện, biển cua, bát hương sứt dưới cỏ ở mép cua (ngồi giữa đường sit x≈0.46 y≈1560 size 480; đứng mép y≈1720 size 560; nằm lie x≈0.5 y≈1600)",
    variants: { dem: "đêm trăng (mặc định)", ngay: "ban ngày", mua: "đêm mưa", xeDo: "xe máy cũ đổ nghiêng", dan: "(với xeDo) cây đàn nguyệt gãy văng xuống cỏ", xeTai: "đèn pha xe tải từ xa rọi tới, chói dần" },
    render: (v) => <KhucCuaDe variant={v} />,
  },
  /* ---- Ông Hoàng Đôi, "Vay trăm triệu hầu cho bằng bạn": SceneryHoangDoi*.tsx ---- */
  ...KT_BACKGROUNDS, // kênh kiến thức (29/12/2026)
  ...HAM_BACKGROUNDS, // Ngăn Kéo Nhà Mình: bảy giờ về tới hầm (30/12/2026, đang thử)
  ...NN_BACKGROUNDS, // Ngăn Kéo Nhà Mình: tập người thứ năm (29/12/2026)
  ...NK_BACKGROUNDS, // Ngăn Kéo Nhà Mình: tập tiền cọc (29/12/2026)
  ...TAP9_BACKGROUNDS, // loạt "Mua thần bán thánh" (22/12/2026)
  ...BT_BACKGROUNDS, // "Người bán thần sông Tô Lịch" (15/12/2026)
  ...HD_BACKGROUNDS,
  /* ---- Đền bà Mến, bản vẽ của tập "Thầy trên mạng bảo tôi có căn" (sân cây gạo, bến đá, giấc mơ, ban Cô): SceneryBaMen.tsx. Còn hai bản khác: denBaMen (SceneryOngMuoiSoDe), denBaMenNgoai/Trong (SceneryCauBe) ---- */
  denMenSan: {
    label: "Đền bà Mến ven sông Đáy: sân gạch, đền ba gian mái cong trái, cây gạo già phải, bến đá xuống sông, đò neo, lư hương đá (đứng sân y≈1760 size 600; ngồi bậc đá sit x≈0.7 y≈1600 size 520; người lên bến x≈0.78 y≈1700) · trong: gian thờ ban Cô (quỳ kneel x≈0.5 y≈1760 size 600; ngồi chiếu sit x≈0.3 y≈1700)",
    outdoor: true,
    variants: { chieu: "chiều nắng cam", dem: "đêm trăng, đền sáng nến", ram: "(với dem) đêm rằm sáng trăng, sân không tối", xuan: "mùa xuân, hoa gạo đỏ rơi", mo: "giấc mơ: sương xanh, bóng bà cụ ngồi bậc đá phe phẩy quạt", moDung: "giấc mơ: bóng bà cụ đứng lắc đầu", trong: "trong đền: ban Cô Đôi (áo voan xanh lá gấp, vành khăn xanh, giỏ hoa), nến", lay: "(với trong) áo voan, rèm lay, ánh xanh lá dịu",
      mua: "(sân, với dem) mưa đêm", coBoMua: "SÂN ĐỀN đêm mưa nhìn ra sông, ánh bạc từ mặt sông, gạch ướt, hiên đèn lồng trái, cây gạo phải (đứng giữa x≈0.5 y≈1640 size 760–900; hai bên x≈0.16/0.84 y≈1800 size 700)", coBoSang: "(với coBoMua) ánh bạc mở ra, mưa thưa", coBoUotXa: "(với coBoMua) người đội nón sụp kín mặt, xa hơn, lệch phải (coBoUot: đứng giữa, gần)", coBoBoNon: "(với coBoMua) người ấy bỏ nón ra, lộ mặt cậu trai hiền", coBoKhongBien: "(với coBoHau) giấu biển THOẢI CUNG khi cảnh có chữ lớn", coBoHau: "TRONG ĐỀN đêm hầu giá Cô Bơ, nhìn thẳng ban: khám THOẢI CUNG rèm trắng bạc, lễ trắng, nến, chiếu hầu (hầu đứng x≈0.5 y≈1700 size 760; con nhang quỳ quay lưng y≈1900 size 480; cung văn sit x≈0.86 y≈1640 size 460)", coBoNuoc: "(với coBoHau) chiếu hóa mặt nước, sóng gợn", coBoLang: "(với coBoHau) đợi: nến thấp, tối, sáng giữa", coBoBac: "(với coBoHau) ánh bạc ngập", coBoCua: "TRONG ĐỀN nhìn ra cửa, sân đêm mưa (người đứng trước cửa x≈0.5 y≈1680 size 720; ngồi y≈1860 size 460)", coBoKhep: "(với coBoCua) cửa từ từ tự khép, nước rỉ qua khe", coBoKin: "(với coBoCua) cửa đóng kín", coBoDap: "(với coBoKin) cửa rung vì tiếng đập", coBoUot: "(với coBoCua) người đội nón sụp kín mặt đứng ngoài sân", coBoChop: "(với coBoCua) chớp lóe", coBoNon: "(với coBoCua) cái nón rơi dưới đất", coBoTanh: "(với coBoCua) mưa đã tạnh, trăng" },
    render: (v) => <DenMenSan variant={v} />,
  },
  /* ---- "Thầy trên mạng bảo tôi có căn" (Hà Nội, Kim Sơn ngày nay, dựng): SceneryDoaCan.tsx ---- */
  phongTroSv: {
    label: "Phòng trọ sinh viên ngày nay: giường tầng sắt trái, bàn học laptop phải, cửa sổ nhôm nhìn dây điện, quạt cây, lịch (ngồi giường dưới sit x≈0.3 y≈1560 size 520; đứng y≈1780 size 600; ngồi sàn sit x≈0.55 y≈1800)",
    variants: { dem: "đêm, ánh màn hình điện thoại hắt lên giường", ban: "bạn ngủ giường trên", la: "đêm, bóng lá rừng lay trên tường, lá xanh dưới chân giường", sang: "ban ngày", khac: "người thuê sau: đồ hồng, điện thoại sáng trên bàn", hanhLang: "hành lang khu trọ: dãy cửa sắt, đèn tuýp, lan can tiền cảnh (đứng y≈1560 size 560)" },
    render: (v) => <PhongTroSv variant={v} />,
  },
  dienThue: {
    label: "Điện thờ của \"thầy\" trong nhà thuê ngoại thành: khám Tam tòa viền led, mâm bồng, loa thùng, ghế đỏ, chiếu đỏ (thầy trùm khăn sit x≈0.5 y≈1500 size 520; người quỳ trước ban kneel x≈0.5 y≈1700; khách kneel y≈1840 size 440 back)",
    variants: { hau: "đêm hầu (mặc định)", rung: "điện thoại khách sáng rung trên chiếu", xanh: "led tắt, ánh xanh lá dịu, bóng lá trên khám", vang: "vắng, cửa cuốn kéo, tối" },
    render: (v) => <DienThue variant={v} />,
  },
  /* ---- "Đứa cháu không ghi sổ" (Chầu Đệ Tứ, Vụ Bản, dựng): SceneryChauTu.tsx ---- */
  chauTuDen: {
    label: "Gian thờ đền bà Vang (đền quê sơn son thếp vàng, TỨ PHỦ LINH TỪ): khám giữa, hương án ba tầng, cột rồng, phướn vàng, giá áo hầu phải, trống trái, chiếu cạp điều (người hầu x≈0.5 y≈1660 size 720; cung văn sit x≈0.86 y≈1560 size 420; quỳ dâng lễ kneel x≈0.25 y≈1800 size 620)",
    variants: { ngay: "ban ngày, nắng xiên", nghieng: "tất cả ngọn nến ngả dần về một phía", tat: "nến tắt dần từng ngọn, còn một", mot: "chỉ còn một ngọn nến", can: "máy đứng gần khám (cận người)", bong: "bóng vàng Chầu Đệ Tứ sau khám", chau: "CHẦU ĐỆ TỨ hiện dần, kiếm lệnh + cờ lệnh", so: "CHẦU ĐỆ TỨ hiện dần, mở cuốn sổ sáng", rang: "ánh vàng tràn đền" },
    render: (v) => <ChauTuDen variant={v} />,
  },
  chauTuCua: {
    label: "Từ trong đền nhìn ra cửa giữa: bậu cửa cao, ngoài sân trăng có gốc đa, giếng tròn (quỳ trước bậu kneel x≈0.3 y≈1840 size 600 back; đứng x≈0.82 y≈1800 size 600)",
    variants: { moDan: "hai cánh cửa mở dần", thoc: "BÉ THÓC 5 tuổi (áo cánh nâu vá) đứng ngoài bậu, ôm bát không", thocGan: "bé Thóc to, gần", cuoi: "(với thoc) cười", chia: "(với thoc) chìa bát", xoi: "(với thoc) bát có xôi", nhat: "(với thoc) tan dần như hơi nóng", trong: "không có ai" },
    render: (v) => <ChauTuCua variant={v} />,
  },
  chauTuCong: {
    label: "Cổng đền cổ rêu phong hai tầng mái, gốc đa rễ phụ bên phải, giếng tròn gạch bên trái, đồng chiêm xa (người đứng x≈0.55–0.75 y≈1760 size 640; trong cổng x≈0.4 y≈1400 size 380)",
    variants: { sang: "buổi sáng", chieu: "chiều vàng (mặc định)", dem: "đêm trăng, đèn lồng, đền sáng nến", mua: "đêm mưa", boc: "bọc chăn em bé đặt ở gốc đa, chân đi một chiếc tất vàng" },
    render: (v) => <ChauTuCong variant={v} />,
  },
  chauTuSan: {
    label: "Sân đền quê: đền ba gian mái cong có rồng, thềm đá, lư hương đồng giữa sân, giếng trái, cành đa phải (người x≈0.3/0.7 y≈1760 size 640; ngồi thềm sit x≈0.5 y≈1500)",
    variants: { sang: "sáng, nắng xiên", chieu: "chiều (mặc định)", dem: "đêm, đền sáng nến" },
    render: (v) => <ChauTuSan variant={v} />,
  },
  chauTuNhaTho: {
    label: "Nhà thờ họ: bảng gỗ sơn son CÁC ĐỜI TRƯỞNG chữ vàng (hàng cuối trống), câu đối, án thờ, nắng qua song (người lau bảng x≈0.74 y≈1780 size 760)",
    variants: { ngoai: "bên ngoài: làng đồng chiêm, mái ngói mới, cổng sắt sơn vàng", trong: "bên trong, ban ngày (mặc định)", dem: "bên trong ban đêm, không người", bong: "chữ vàng bong rơi từng mảng", het: "chữ vàng đã bong hết", hien: "hàng trống tự hiện GẠO, THÓC" },
    render: (v) => <ChauTuNhaTho variant={v} />,
  },
  chauTuNha: {
    label: "Nhà quê khá giả nhìn ra cửa: tủ chè, ảnh thờ, ti vi, lịch, quạt trần, nền gạch hoa (ngồi quanh mâm sit x≈0.17/0.83 y≈1690 size 560; sau mâm x≈0.5 y≈1560 size 520)",
    variants: { ngay: "ban ngày (mặc định)", dem: "đêm, đèn vàng", mua: "ngoài sân mưa", som: "rạng sáng", mam3: "mâm cơm ba bát", mam4: "mâm cơm bốn bát, bát thứ tư ở góc", hai: "mâm nhỏ hai bát, bát bên kia hơi nóng tự xoáy", chan: "dấu chân trẻ ướt từ cửa vào, hiện dần", muoi: "vệt muối ngang ngưỡng cửa", ban: "bàn gỗ có xấp tiền" },
    render: (v) => <ChauTuNha variant={v} />,
  },
  chauTuSanNha: {
    label: "Sân nhà quê: hiên và bậc thềm trái (ngồi sit x≈0.28 y≈1560 size 560), cổng sắt sơn vàng mở phải (đi ra x≈0.74 y≈1660), dây phơi, xe máy",
    variants: { chieu: "chiều tím cam (mặc định)", sang: "sáng", dem: "đêm, cửa sáng đèn", xua: "ngày xưa, không có xe máy" },
    render: (v) => <ChauTuSanNha variant={v} />,
  },
  chauTuTramXa: {
    label: "Trạm xá đêm mưa (chuyện nhiều năm trước): giường sắt trái (nằm lie x≈0.3 y≈1300 size 560), hành lang tối dẫn ra LỐI SAU bên phải (người bế bọc đi ra x≈0.8 y≈1600 size 560)",
    variants: { gan: "chỉ phòng bệnh, người ngồi đầu giường sit x≈0.76 y≈1640" },
    render: (v) => <ChauTuTramXa variant={v} />,
  },
  chauTuDong: {
    label: "Ngoài đồng: gò đất nhỏ, hương khói, chiều tím vàng (quỳ kneel x≈0.72 y≈1740 size 680)",
    variants: { go: "gò đất giữa đồng (mặc định)", mo: "giấc mơ: đồng sương, CHẦU ĐỆ TỨ ngồi lật sổ, mặt nhòa, cây đa, giếng sau lưng", song: "sông xưa: thuyền nan chở bé gái xa dần (người trên bờ y≈1800)", bo: "bờ sông vắng, sương" },
    render: (v) => <ChauTuDong variant={v} />,
  },
  /* ---- "Một canh hầu, hai người cùng xưng là Quan" (Quan Lớn Tuần Tranh, Tứ Kỳ, dựng): SceneryQuanTranh*.tsx ---- */
  quanTranhDien: {
    label: "Điện hầu dựng trong gian giữa nhà cũ: khám màn lam có ngai trống, ban ba tầng, sập son, long đao (người ngồi sập: sit y≈1430 size 620; đứng giữa chiếu y≈1700–1860)",
    variants: { mat: "hai phe sáng: trái vàng rực, phải lam lạnh (hai người đối mặt)", toi: "tối, làm nền cho mặt người gần", dong: "khách ngồi dọc vách giơ điện thoại", goc: "góc nhà: cửa sổ ra sông, bàn thờ vong bố, đồ mã", live: "đèn vòng, điện thoại quay trực tiếp", lanh: "nến chuyển xanh, lạnh (có thứ khác nhập)", uot: "chiếu đọng nước", khongDao: "giá đao trống", dao: "ánh đao lam từ bên phải", daoBay: "long đao lơ lửng sáng lam", tatMot: "ngọn nến gần nhất vụt tắt", tatDan: "nến quanh sập tắt lần lượt, bốc hơi trắng", motTat: "ngọn gần nhất đã tắt từ trước", nenTat: "nến đã tắt hết", thoat: "thuồng luồng vọt ra từ áo rồng rách", bia: "ảnh bìa: hai người xưng Quan đối nhau" },
    render: (v) => <QuanTranhDien variant={v} />,
  },
  quanTranhCua: {
    label: "Trong nhà nhìn qua cửa giữa ra hiên, bến sông, bảy cọc lim (người ở hiên: y≈1660–1700 size 820; ngồi hiên y≈1760)",
    variants: { hien: "đêm, cửa mở", mo: "cửa bật tung, ánh lam, nước tới thềm", luong: "thân thuồng luồng vắt từ nhà ra sông", sang: "rạng sáng" },
    render: (v) => <QuanTranhCua variant={v} />,
  },
  quanTranhNha: {
    label: "Nhà ba gian mái ngói ven khúc sông xoáy, bến đá, bảy cọc lim (toàn cảnh, không người)",
    variants: { ngay: "ban ngày", night: "đêm trăng, cửa sáng đèn", dang: "nước dâng tới thềm", nghieng: "nhà nghiêng, ngói rơi", luong: "thuồng luồng quấn cọc", sang: "rạng sáng, nước rút" },
    render: (v) => <QuanTranhNha variant={v} />,
  },
  quanTranhBen: {
    label: "Bến đá sát nước, bảy cọc lim buộc chỉ đỏ chạy ra sông (đứng trên bậc y≈1700–1760)",
    variants: { xua: "ngày xưa, nắng vàng", sang: "sáng trong" },
    render: (v) => <QuanTranhBen variant={v} />,
  },
  quanTranhSong: {
    label: "Sông đêm giông, Quan Lớn Tuần Tranh trên đầu sóng, mái nhà nhỏ dưới chân (toàn cảnh, không người)",
    variants: { song: "chỉ sóng dựng lên", hien: "Quan hiện dần", gan: "Quan gần, nửa người", chem: "đao chém sáng lam", re: "sông rẽ đôi đến đáy, thuồng luồng bị ghim", nhin: "Quan nhìn vào nhà qua cửa (người quỳ: y≈1860)" },
    render: (v) => <QuanTranhSong variant={v} />,
  },
  quanTranhGian: {
    label: "Gian nhà cũ ngày thường, cửa sổ nhìn ra sông (đứng y≈1700–1800)",
    variants: { om: "giường người ốm giữa gian (nằm: lie y≈1290 size 560)", bang: "bằng khen, giá sách", tang: "đám tang: quan tài sơn đỏ, nến", toi: "đêm tối" },
    render: (v) => <QuanTranhGian variant={v} />,
  },
  quanTranhVien: { label: "Phòng bệnh đêm nhìn từ hành lang qua cửa, rèm che mặt người nằm (trong phòng: y≈1430 size 560; ngoài hành lang sát ống kính x≈0.84)", variants: { cua: "mặc định" }, render: () => <QuanTranhVien /> },
  quanTranhBan: { label: "Phòng khách nhà giàu: ghế chạm, tủ rượu, bể cá, bàn trà (đứng/ngồi sau bàn y≈1760–1960)", variants: { khuya: "bàn làm việc khuya: đèn bàn, giá sách, lịch ôn thi" }, render: (v) => <QuanTranhBan variant={v} /> },
  quanTranhBai: { label: "Bãi vật liệu Khang Thịnh: xe ben, đống cát (đứng y≈1800)", variants: { xe: "mặc định", ben: "bến cát: sà lan, đống cát, xẻng" }, render: (v) => <QuanTranhBai variant={v} /> },
  quanTranhBe: { label: "Sân có bể nước, cửa nhôm in dấu tay đỏ (người sau bể: front quanTranhBeTruoc, y≈1760)", render: () => <QuanTranhBe /> },
  quanTranhDen: { label: "Sân đền nhỏ ven sông, cây đa, lá rụng, thùng máy quay cất xó (đứng y≈1760)", render: () => <QuanTranhDen /> },
  quanTranhXa: { label: "Phòng một cửa ở xã: tủ hồ sơ, đồng hồ, quạt trần (bàn cán bộ: front quanTranhBanXa; cán bộ x≈0.8 y≈1560)", render: () => <QuanTranhXa /> },
  quanTranhCan: { label: "Cận cảnh đồ vật của tập Hai người xưng Quan (variant = tên cận)", variants: QUAN_TRANH_CAN, render: (v) => <QuanTranhCan variant={v} /> },
  /* ---- Canh hầu Chầu Năm Suối Lân (Lục Nam, họ Vũ, dựng): SceneryChauNam.tsx ---- */
  chauNamTrong: {
    label: "Trong từ đường gỗ lim nhìn ra cửa chính, ngưỡng cửa gỗ (đứng ngay ngưỡng x≈0.5 y≈1500 size 640; người phía trong y≈1800–1880 size 560)",
    variants: { gang: "ngưỡng cao một gang (mặc định)", goi: "ngưỡng cao đến gối", bung: "ngang bụng", nguc: "ngang ngực", tuong: "dựng như bức tường", lun: "lún phẳng như nền", moc: "(kèm mức) ngưỡng mọc dần", tho: "ngưỡng nhấp nhô", ng: "cô em dâu đứng bên kia ngưỡng", tom: "đứa bé đã sang bên kia", dong: "cửa đóng, cài then", he: "cửa tự mở dần", then: "then tự rút, cối đá tự lăn", coi: "(với dong) cối đá chặn cửa", xanh: "ánh xanh ngoài cửa", quan: "quân ngàn sau mọi cánh cửa", chau: "Chầu Năm đứng ở cửa", hien: "Chầu hiện dần", chi: "(với chau) Chầu chỉ mồi lửa", long: "cửa mở ra đúng gian này, lồng vào nhau", ngay: "ban ngày", sang: "sớm mai", vang: "vắng, một ngọn đèn", rung: "ánh xanh chớp" },
    render: (v) => <ChauNamTrong variant={v} />,
  },
  chauNamBan: {
    label: "Trong từ đường nhìn vào ban thờ họ: bàn thờ Mẫu dựng tạm bên trái, tủ khóa bên phải, chiếu hoa (thầy đồng sit x≈0.28 y≈1700 size 540; họ ngồi y≈1850; đứng y≈1780 size 620)",
    variants: { khan: "khăn đỏ tung lên trần", tu: "tủ mở, xấp biên lai, khóa rơi", gio: "gió lùa, nến rạp, ánh xanh", tat: "tối lặng" },
    render: (v) => <ChauNamBan variant={v} />,
  },
  chauNamSan: {
    label: "Sân từ đường nhìn mặt tiền: năm gian cửa bức bàn, thềm đá, lư hương, cau (đứng sân y≈1760 size 600)",
    outdoor: true,
    variants: { hoi: "ngày giỗ, cờ hội", dem: "đêm, đèn lồng", mo: "cửa giữa mở", toi: "(với mo) trong nhà tối om", sang: "sớm mai", coi: "cối đá giữa sân" },
    render: (v) => <ChauNamSan variant={v} />,
  },
  chauNamThem: {
    label: "Thềm từ đường đêm, nhìn gần hai cánh cửa từ ngoài (đứng thềm y≈1640 size 640 back)",
    variants: { bui: "bụi bật lên như có vật nặng đặt xuống, không thấy gì", gui: "cái gùi trên thềm", he: "cửa hé ánh xanh", mo: "cửa mở rộng" },
    render: (v) => <ChauNamThem variant={v} />,
  },
  chauNamGieng: {
    label: "Sân giếng sau bếp: giếng đá, chậu nước giữa (x≈0.52), tường đá ong, giàn mướp (ngồi bên chậu sit x≈0.32/0.74 y≈1740 size 560)",
    outdoor: true,
    variants: { cao: "chồng bát cao quá đầu", dem: "đêm, bếp lửa", vo: "chồng bát đổ, mảnh sành" },
    render: (v) => <ChauNamGieng variant={v} />,
  },
  chauNamNha: {
    label: "Gian nhà ngang của cụ bà: giường màn, cửa sổ nhìn ra chỗ người rửa bát (ngồi giường sit x≈0.3 y≈1640 size 540; đứng x≈0.74 y≈1780 size 600)",
    render: (v) => <ChauNamNha variant={v} />,
  },
  chauNamVuon: {
    label: "Góc vườn chập tối, đốt một tờ giấy (đứng x≈0.34 y≈1760 size 640; lửa x≈0.66)",
    outdoor: true,
    render: (v) => <ChauNamVuon variant={v} />,
  },
  chauNamXuong: {
    label: "Xưởng gỗ bóc ban đêm: máy bóc, giá phơi ván, gỗ tròn (đứng x≈0.5 y≈1780 size 660)",
    render: (v) => <ChauNamXuong variant={v} />,
  },
  chauNamTang: {
    label: "Đám tang trong sân, rạp bạt, phông KÍNH VIẾNG, quan tài phủ vải đỏ (đứng x≈0.2 hoặc ≥0.7 y≈1760 size 580)",
    outdoor: true,
    render: (v) => <ChauNamTang variant={v} />,
  },
  chauNamNgo: {
    label: "Ngõ làng tường đá ong, cây vải, cổng làng (đứng đường y≈1740 size 600)",
    outdoor: true,
    variants: { som: "tờ mờ sáng, sương", chieu: "chiều", nha: "trước cửa một nhà, ngưỡng cửa thấp (cửa x≈0.68)" },
    render: (v) => <ChauNamNgo variant={v} />,
  },
  /* ---- "Mẹ gọi cửa" (Cô Chín, Ý Yên, dựng): SceneryMeGoiCua.tsx ---- */
  cuaNhaCa: {
    label: "Trong nhà nhìn ra cửa gỗ hai cánh ô kính mờ, then cài, cửa sổ trái (ngồi sau cửa sit x≈0.5 y≈1700 size 560; đứng trước cửa y≈1820 size 620; ở cửa sổ x≈0.2 y≈1760)",
    variants: { ngay: "ban ngày", rung: "cửa rung bần bật", bong: "bóng bà già in lên kính", nuoc: "nước đen loang dưới khe cửa", mo: "cửa bật tung, con tà khoác áo nâu đứng ngoài", vuon: "tà vươn tay vào", suong: "cửa mở, ngoài sương, trống", cuaSo: "cửa sổ: bà quay lưng mà mặt nhìn vào", lua: "ánh hồng hắt vào" },
    render: (v) => <CuaNhaCa variant={v} />,
  },
  sanNhaCa: {
    label: "Sân gạch đêm nhìn ra cổng sắt, cây chuối, đồng xa, trăng (người ở hiên x≈0.2/0.8 y≈1820 size 600; quỳ kneel y≈1840)",
    variants: { ta: "con tà áo nâu giữa sân", co: "Cô Chín giữa sân", hien: "Cô hiện dần", vung: "Cô vung quạt, gió, tà cháy ở xa", tro: "tiền cháy, tro bay", suong: "sương, trống", sang: "rạng sáng" },
    render: (v) => <SanNhaCa variant={v} />,
  },
  khoTa: {
    label: "Kho mái tôn của lái buôn: giá tượng bọc vải đen ba tầng, hàng bát hương dán giấy đỏ (đứng giữa kho y≈1800 size 600)",
    variants: { den: "đèn pin rọi", co: "tượng Cô Chín đã gỡ vải, ánh hồng", ngoai: "bên ngoài: kho ven bãi sông, xe tải không biển, đêm", baiMo: "sáng: bãi mộ hoang, điện thờ phơi sương" },
    render: (v) => <KhoTa variant={v} />,
  },
  /* ---- "Bảy năm hầu nhầm điện" (Cô Bé Thượng Ngàn, dựng): SceneryCoBe.tsx ---- */
  dienQue: {
    label: "Điện bà Quế ở thị trấn: ban thờ cao đèn led, mâm lễ chồng, gầm ban tối, chiếu hoa (hầu sit x≈0.5 y≈1560 size 520; múa dance x≈0.5 y≈1720 size 560; khách kneel y≈1860 back)",
    variants: { toi: "đêm hầu", moiDo: "bó mồi đỏ đục, khói đen ám trần", moiXanh: "lửa mồi đổi xanh", ta: "con tà bò ra", taDung: "con tà đứng", coBe: "Cô Bé hiện (phải)", hien: "Cô hiện dần", nem: "Cô ném mồi", chay: "tà cháy theo chỉ", tro: "tro xanh bay ra cửa", chi: "chỉ đỏ trên không đứt", gam: "gầm ban tối, hai đốm đỏ mờ", vang: "điện vắng ban đêm", dong: "ngoài: cửa khóa, led tắt", chum: "chum sành giữa điện", mo: "cửa bật, gió xanh" },
    render: (v) => <DienQue variant={v} />,
  },
  dienLa: {
    label: "Điện bà Lả trong bản: vách nứa, ban gỗ mộc, đèn dầu, cốm xanh, hoa rừng (hầu sit x≈0.5 y≈1560; múa dance x≈0.5 y≈1720 size 560; khách sit x≈0.2 y≈1760; cung văn sit x≈0.86 flip)",
    variants: { moi: "bó mồi xanh không khói", chim: "chim rừng ngoài cửa sổ", nho: "hồi ức mờ điện bà Quế", ngoai: "ngoài: nhà sàn, nương ngô", sang: "(với ngoai) sáng sớm sương" },
    render: (v) => <DienLa variant={v} />,
  },
  /* ---- "Gốc ngải trên núi Bắc Lệ" (Lạng Sơn 2002, dựng): SceneryChauBe.tsx ---- */
  vucNui: {
    label: "Mép vực núi Bắc Lệ đêm rằm: vách đá trái có hốc, mỏm đá giữa, vực phải (con bé trên mép x≈0.52 y≈1440 size 380 back; đứng gần y≈1800)",
    variants: { suong: "sương", be: "bé Mây quay lưng trên mép vực (vẽ sẵn, cần captionTop≈1560)", ma: "ma ngải sau lưng con bé", maQuat: "ma vung tay rễ", chay: "rễ cháy khói", chau: "Chầu Bé đứng trái", hien: "Chầu hiện dần", nho: "Chầu nhổ trầu", dao: "Chầu giơ dao, rễ đứt", chi: "Chầu chỉ trời, lốc cuốn ma về hốc", om: "Chầu bế con bé", da: "đá xanh lấp hốc", trau: "vệt trầu đỏ trên đá", ngay: "ban ngày" },
    render: (v) => <VucNui variant={v} />,
  },
  nhaBaTang: {
    label: "Nhà ba tầng ông Khải (ngoài): ban công tầng ba có chậu ngải, cửa cuốn, biển ĐẠI LÝ KHẢI (đứng ban công x≈0.5 y≈820 size 360; đứng sân y≈1800)",
    outdoor: true,
    variants: { re: "rễ bò xuống tường", trong: "chậu trống", ngay: "ban ngày, xe máy mới", mo: "cửa mở toang, gió" },
    render: (v) => <NhaBaTang variant={v} />,
  },
  phongMay: {
    label: "Phòng bé Mây: giường trái, cửa ban công phải thấy núi (ngồi giường sit x≈0.32 y≈1560 size 440; đứng y≈1780)",
    variants: { re: "rễ bò vào quấn chân giường", trong: "giường trống, cửa mở", nui: "đốm sáng xanh trên đỉnh núi", mo: "cửa mở, rèm bay", day: "ngày" },
    render: (v) => <PhongMay variant={v} />,
  },
  nhaSan: {
    label: "Nhà sàn lão Sáng ở bản heo hút: ngải khô treo, đường mòn (ngồi sàn sit x≈0.62 y≈1180 size 420; đứng dưới y≈1800)",
    outdoor: true,
    variants: { chieu: "chiều", bo: "bỏ hoang", re: "vết rễ hằn", bep: "trong bếp lửa, cửa sổ thấy vách núi (ngồi bếp sit x≈0.36 y≈1660)" },
    render: (v) => <NhaSan variant={v} />,
  },
  denNui: {
    label: "Đền nhỏ trên sườn núi thờ Chầu (dựng, không phải đền thật): ngoài (bậc đá, cờ xanh, sương; đứng bậc y≈1780) / trong (ban thờ, mâm oản; quỳ kneel x≈0.5 y≈1800)",
    variants: { trong: "bên trong", doOan: "(với trong) mâm oản tự đổ", ngay: "ban ngày", lua: "đốm lửa xanh trên đỉnh dốc" },
    render: (v) => <DenNui variant={v} />,
  },
  /* ---- "Đêm con tà ngồi giá Đức Ông" (đất Trần 2012, dựng): SceneryThanhTran.tsx ---- */
  dienLua: {
    label: "Điện bà Lụa (trong): ban thờ giữa sau, cờ Lục bộ, vách trái trống, trần dầm, chiếu (bà đồng sit x≈0.5 y≈1500 size 500; cung văn sit x≈0.86 y≈1760; sản phụ kneel x≈0.18 y≈1800)",
    variants: { sang: "đèn led sáng", toi: "chỉ nến", khoi: "khói hương", coRoi: "cờ rơi", nuoc: "bát vỡ, vũng nước", bong: "bóng cưỡi ngựa đen trên vách", bongDut: "bóng bị chém đứt", ta: "tà bò trên trần", taLao: "tà lao xuống khựng lại", taRoi: "tà rơi sàn", thanh: "hư ảnh Đức Thánh Trần", thanhChem: "Ngài vung gươm", hien: "Ngài hiện dần", chem: "vệt lửa chém", xich: "xích đỏ, lửa thiêu tà", tro: "tro bay ra cửa", an: "ánh đỏ của ấn góc phải", ngoai: "ngoài điện đêm, cửa đóng" },
    render: (v) => <DienLua variant={v} />,
  },
  buongDuyen: {
    label: "Buồng vợ chồng Duyên: giường trái, cửa sổ, nôi tre phải, cửa ra ngoài (ngồi giường sit x≈0.32 y≈1560 size 520; đứng y≈1780)",
    variants: { day: "ngày", ngua: "bóng cưỡi ngựa đen cuối giường", noi: "nôi tự đung đưa", dau: "tờ dấu đỏ đầu giường" },
    render: (v) => <BuongDuyen variant={v} />,
  },
  /* ---- "Quẻ thứ một nghìn của Cô Chín" (Đồng Giếng, xứ Thanh 1996, dựng): SceneryCoChin.tsx ---- */
  sanGieng: {
    label: "Sân sau nhà thầy Tư: hiên trái, giếng đá cũ giữa phải, bụi chuối phải (trên thành giếng x≈0.58 y≈1360 size 440; đứng sân y≈1780 size 600; quỳ hiên kneel x≈0.16 y≈1380 size 380)",
    variants: { day: "ngày", night: "đêm", trang: "trăng rằm", soi: "nước giếng sôi", quy: "quỷ giếng trồi lên", troi: "(với quy) quỷ bị kéo tụt", dung: "nước đứng im ánh hồng", co: "Cô Chín trên mái hiên", coKhep: "Cô khép quạt chỉ xuống", coVung: "Cô vung quạt", coDo: "Cô đứng sân đỡ cằm", hien: "Cô hiện dần", via: "đốm sáng hồng bay ra", to: "tơ hồng trói quỷ", lap: "giếng lấp", hon: "đốm sáng trắng bay đi", mieu: "mười năm sau: miếu nhỏ, giếng gạch nước trong", bong: "bóng áo hồng dưới nước", tay: "bàn tay trắng giơ khỏi giếng" },
    render: (v) => <SanGieng variant={v} />,
  },
  phoCho: {
    label: "Phố chợ Đồng Giếng 1996: nhà ống, mái bạt, xe đạp, hai manh chiếu (chiếu trái sit x≈0.28 y≈1660 size 540; chiếu phải sit x≈0.72; đứng giữa x≈0.5 y≈1800)",
    variants: { dong: "đám đông", nang: "nắng gắt", trap: "tráp đổ, lọn tóc chỉ đỏ", chay: "(với trap) tóc cháy", trong: "chiếu phải trống, quạt giấy", khongChieu: "không chiếu" },
    render: (v) => <PhoCho variant={v} />,
  },
  nhaThayTu: {
    label: "Gian nhà thầy Tư: tối, nến trên án thấp, tráp, ban thờ đỏ (thầy sit x≈0.5 y≈1600 size 560; khách sit x≈0.24 y≈1760 back)",
    variants: { toc: "tráp mở, lọn tóc", keo: "cái kéo trên án" },
    render: (v) => <NhaThayTu variant={v} />,
  },
  /* ---- "Ông Mười không ghi số đề" (Thanh Chương, Nghệ An, ngày nay, dựng): SceneryOngMuoiSoDe.tsx ---- */
  phongTro: {
    label: "Phòng trọ thợ sơn: tủ gỗ cao phải có ban thờ tự lập trên nóc (tranh in Ông Mười, bát hương, quạt giấy, bút lông), cửa giữa trái, cửa sổ chấn song trái, đệm sàn, quạt trần, thùng sơn (quỳ trước tủ kneel x≈0.74 y≈1820 size 520 back; nằm đệm lie x≈0.28 y≈1420; đứng y≈1800 size 600; ở cửa x≈0.39 y≈1760)",
    variants: { night: "đêm tối", lamp: "(với night) ánh hương, điện thoại ấm lên người", sang: "nắng sớm qua cửa sổ", khoi: "khói hương đứng thẳng", khep: "quạt trên ban tự khép", bong: "bóng áo vàng mờ ngồi trên nóc tủ", chay: "giấy số bốc cháy bay lên, tro vàng", tro: "tro vàng lả tả", vang: "ánh vàng bừng sau tranh, khói cuộn dáng người", ong: "Ông Hoàng Mười đứng giữa phòng cầm quạt", ongChi: "Ông chỉ quạt ra cửa sổ, xa xa hiên nhà bà mẹ", hien: "(với ong/ongChi) Ông hiện dần", trong: "ban thờ đã gỡ, gói vải vàng trên nóc tủ" },
    render: (v) => <PhongTro variant={v} />,
  },
  benXeChe: {
    label: "Quán nước chè dưới gốc bàng ở bến xe huyện miền núi: nhà BẾN XE THANH CHƯƠNG, xe khách đỗ, bàn gỗ thấp, ấm nhôm, phích, lọ kẹo lạc, ô đỏ (bà bán chè sit x≈0.56 y≈1640 size 520; khách sit x≈0.84 y≈1700 flip; đứng y≈1800)",
    outdoor: true,
    variants: { sang: "sáng sớm ấm", tran: "nước chè tràn ra bàn", anh: "ảnh bà cụ khung đen chữ NỢ dán khắp cột, tường (app đòi nợ)" },
    render: (v) => <BenXeChe variant={v} />,
  },
  nhaBaLai: {
    label: "Nhà quê bà cụ: hiên đêm, bóng đèn vàng treo, cột gỗ, cửa trong có ban thờ đèn đỏ, chum, xe đạp cũ (ngồi ghế đẩu khâu sit x≈0.42 y≈1600 size 520; đứng hiên y≈1760) / buồng (giường gỗ màn phải, cửa trái, ban thờ chồng)",
    outdoor: true,
    variants: { day: "(hiên) ban ngày", buong: "buồng ngủ: giường gỗ, màn, gầm giường (ngồi giường sit x≈0.62 y≈1400 size 480; nằm lie x≈0.66 y≈1240; ở cửa x≈0.16 y≈1760)", hop: "(với buong) hộp sắt tiền mở trên giường", ngu: "(với buong) đêm tối, trăng hắt cửa" },
    render: (v) => <NhaBaLai variant={v} />,
  },
  gianGiaoSon: {
    label: "Thợ sơn trên giàn giáo: nhà ống ba tầng nửa tường sơn vàng nửa xi măng, giàn ống sắt hai tầng ván (đứng ván trên y≈1060 size 440; ván dưới y≈1560 size 520), xe máy, bao xi măng",
    outdoor: true,
    variants: { chieu: "chiều cam", xong: "cả tường đã sơn vàng" },
    render: (v) => <GianGiaoSon variant={v} />,
  },
  phongKhamMat: {
    label: "Phòng khám mắt: bảng thị lực chữ E, máy soi đèn khe, tủ thuốc, quạt cây (bệnh nhân sit x≈0.36 y≈1600 size 520; bác sĩ đứng x≈0.74 y≈1800 flip) / giuong: giường bệnh viện mắt, cây truyền (nằm lie x≈0.34 y≈1340; ngồi cạnh kneel x≈0.7 y≈1800)",
    variants: { giuong: "bệnh viện: giường sắt, cây truyền" },
    render: (v) => <PhongKhamMat variant={v} />,
  },
  hoiTuongNghe: {
    label: "Hồi tưởng màu cũ: đất Nghệ xưa, núi, sông, ruộng khô, dân gánh nước, vị quan trẻ áo vàng (Ông Hoàng Mười) đi giữa đồng (cần captionTop≈1620 nếu chữ đè)",
    variants: { de: "dân đắp đê, cờ vàng, vị quan đứng trên đê chỉ quạt" },
    render: (v) => <HoiTuongNghe variant={v} />,
  },
  denBaMen: {
    label: "Đền Mẫu nhỏ của bà Mến ven sông Đáy, NGOÀI sân (dùng chung các tập bà Mến; trong gian đền: denSongDay): đền mái ngói rêu, hai trụ biểu, cây gạo trái, sông và thuyền nan sau, bát hương đá ngoài sân (bà ngồi hiên sit x≈0.66 y≈1360 size 520, captionTop≈1620; đứng sân y≈1800 size 600)",
    outdoor: true,
    variants: { night: "đêm, đèn trong đền", sang: "sáng sớm" },
    render: (v) => <DenBaMen variant={v} />,
  },
  sanDenTaLoi: {
    label: "Sân đền lớn nhìn vào nghi môn hai tầng mái (vẽ chung, không theo kiến trúc đền thật): cờ ngũ sắc, bậc đá, sân gạch đỏ, lư hương đá, cây cổ thụ (quỳ sân kneel x≈0.5 y≈1760 size 560 back; đứng y≈1800)",
    outdoor: true,
    variants: { goi: "gói vải vàng và nén hương dưới bậc" },
    render: (v) => <SanDenTaLoi variant={v} />,
  },
  /* ---- "Ông Hoàng Mười và con quỷ ngồi ngai Thánh" (sông Lam, dựng): SceneryOngMuoi.tsx ---- */
  baiLau: {
    label: "Bãi lau bờ sông Lam, rú Đá Đen bên kia sông (hang), quán nước lá bên phải (đứng bờ y≈1760 size 600; ngồi quán sit x≈0.74 y≈1640)",
    variants: { day: "ngày", dusk: "chiều", night: "đêm", storm: "giông", trang: "trăng tròn", may: "mây đen phủ rú", lu: "sóng đen dâng", khongQuan: "không quán", khach: "ông khách áo the vàng bên quán", khachDi: "ghế trống, chén khói, vệt vàng trên sông", thuyen: "thuyền rồng vàng", ong: "Ông Mười trên thuyền, quạt", ongChi: "Ông chỉ quạt", ongBut: "Ông giơ bút", ongGan: "Ông to, gần", amBinh: "âm binh cờ vàng", quy: "quỷ bị gió cuốn đập vào rú", tran: "trăn đá quấn rú", xich: "xích vàng trói", set: "sét", sup: "rú sụp lấp hang", hon: "ba đốm sáng bay lên", gio: "gió vàng", den: "đèn hoa trên sông", hien: "Ông hiện dần" },
    render: (v) => <BaiLau variant={v} />,
  },
  mieuBaiLau: {
    label: "Miếu cổ làng Bãi Lau (ngoài): cửa mở thấy rèm đỏ, ngai; cây đa; sân (đứng sân y≈1780 size 600; chắn cửa x≈0.5 y≈1560 size 460)",
    variants: { day: "ngày", night: "đêm", le: "kiệu hoa đỏ, cô dâu trùm khăn", duoc: "đuốc", mat: "mắt đỏ sau rèm", quy: "quỷ hiện cao hơn mái", quyLui: "(với quy) bị đẩy lùi", gio: "gió vàng", song: "sóng đen dựng sau miếu", songDung: "sóng khựng, ánh vàng", sang: "miếu sáng, quạt vàng trên ngai", kieuThat: "kiệu rước dâu thật ban ngày" },
    render: (v) => <MieuBaiLau variant={v} />,
  },
  trongMieu: {
    label: "Trong miếu: ngai trên bệ, rèm đỏ (quỳ kneel x≈0.3 y≈1780; ngồi đồng sit x≈0.5 y≈1720)",
    variants: { toi: "tối, đèn dầu", bong: "khối đen mắt đỏ trên ngai", tay: "bàn tay đen đưa vàng", dep: "ba đôi dép dưới gầm ngai", khe: "nhìn qua khe cửa", sang: "sáng, quạt vàng trên ngai" },
    render: (v) => <TrongMieu variant={v} />,
  },
  /* ---- "Đêm Cô Sáu dẫn lối qua rừng Sơn Trang" (Hữu Lũng, Lạng Sơn): SceneryCoSau.tsx ---- */
  rungSonTrang: {
    label: "Rừng núi đá: động đá thờ Cô Sáu (phải), cây nghiến cổ thụ trước động (trái), lối mòn giữa (đứng lối y≈1760 size 600; quỳ trước gốc kneel x≈0.36 y≈1780)",
    variants: { day: "ban ngày", dawn: "rạng sáng", rain: "mưa", goc: "cây đã bị cưa, nhựa đỏ rỉ", chot: "gốc đâm chồi non", do: "cây đang đổ, đuốc", go: "đống gỗ xẻ cạnh động", re: "rễ trồi cuốn chặt đống gỗ, đất rung", huong: "ba nén hương khói đứng thẳng ở gốc", duoc: "ba bó đuốc xa đi vòng", duocTat: "đuốc tắt", den: "đốm đèn xanh xa", co: "Cô Sáu đứng giữa lối cầm đèn", coGoc: "Cô Sáu đứng trên gốc cây giơ đèn, chim bay quanh", coGan: "Cô Sáu gần, to", cong: "bóng mẹ cõng con quay lưng", suong: "sương rẽ thành lối", tuong: "tượng Cô trong động sáng", denTat: "động tối", hien: "Cô/đèn hiện dần (chỉ cảnh đầu)", reMoc: "(với re) rễ đang mọc ra" },
    render: (v) => <RungSonTrang variant={v} />,
  },
  suoiRung: {
    label: "Suối rừng đêm chảy ngang giữa khung, bờ gần dưới (đứng y≈1780), bờ xa trên (y≈1080)",
    variants: { lu: "lũ gầm", rut: "nước rút trơ hàng đá", co: "Cô Sáu bờ xa", cong: "mẹ cõng con quay lưng bờ gần", lon: "bầy lợn rừng mắt đỏ chặn bờ xa", lonCui: "lợn cúi đầu lùi vào rừng", rain: "mưa", nga3: "ngã ba đá, không suối" },
    render: (v) => <SuoiRung variant={v} />,
  },
  /* ---- "Cái xác trôi về đền Ông Bảy" (Ông Hoàng Bảy, đền Bảo Hà, Lào Cai 1996): SceneryOngBay.tsx ---- */
  benBaoHa: {
    label: "Bến đò Bảo Hà dưới chân đền Ông Hoàng Bảy trên đồi, bậc đá xuống sông Hồng đỏ phù sa, đò gỗ, bãi đá (đứng bến y≈1760 size 600; ngồi bậc sit x≈0.32 y≈1700; trên đò x≈0.3 y≈1500 size 420)",
    variants: { day: "ban ngày", dusk: "chiều", night: "đêm, đèn đền", lu: "đêm lũ mưa, nước dâng", lamp: "đèn bão trên bến", xac: "rạng sáng, thân người áo xanh dạt vào bậc đá", nonTroi: "cái nón trôi giữa lũ", hoi: "hội đền: cờ ngũ sắc, người đi lễ", thuoc: "điếu thuốc cháy trên mũi đò", ve: "bóng áo lam mờ ở cổng đền", sang: "vệt sáng vàng trên mặt sông", ongBay: "Ông Hoàng Bảy hiện trên mũi đò (mỗi tập một lần)", ban: "đò có tấm bìa BÁN", thuyenLat: "thuyền lật úp giữa sông phẳng lặng", amBinh: "âm binh cờ lệnh đứng kín khúc sông", vong: "hàng trăm vong trắng đứng trên mặt nước", vongLen: "(với vong) vong từ dưới nước nhô lên", be: "bè tre đàn tà giữa sông: đèn xanh, bình sành dán bùa", beTat: "(với be) đèn xanh tắt", beVo: "(với be) bình sành nổ tung", vach: "nước sông dựng thành vách đỏ", denTroi: "đèn hoa đăng trôi kín sông", ongSong: "Ông Hoàng Bảy đứng trên sóng giữa sông, hào quang", ongGan: "(với ongSong) Ông to, gần", ongDung: "(với ongSong) Ông không chỉ tay", denSang: "đền trên đồi bừng sáng", nay: "bây giờ: đò máy, bậc bê tông", xa: "nhìn đền từ giữa sông" },
    render: (v) => <BenBaoHa variant={v} />,
  },
  nhaNga: {
    label: "Nhà bà Nga (Lào Cai 2005): tường vôi vàng, ban thờ liệt sĩ (ảnh lính mũ cối, Bằng Tổ quốc ghi công, đồng hồ trên đĩa), lịch, quạt cây, cửa sổ (đứng y≈1760 size 620; quỳ/ngồi chiếu y≈1780)",
    variants: { night: "đêm đèn dầu", day: "ban ngày", gia: "đồng hồ trên ban thờ là đồng hồ giả (kim giây chạy)", chieu: "chiếu trải, hai cái đồng hồ" },
    render: (v) => <NhaNga variant={v} />,
  },
  nhaBen: {
    label: "Gian nhà vách tre ven bến 1996: cửa mở nhìn ra sông và đền, chõng tre, đèn dầu (ngồi chõng sit x≈0.3 y≈1600 size 560; đứng y≈1760 size 620; cửa phải x≈0.78)",
    variants: { night: "đêm đèn dầu", day: "ban ngày", anh: "tấm ảnh trên chõng", ngoai: "ngoài hiên gian trọ: cửa gỗ, bậc, sân" },
    render: (v) => <NhaBen variant={v} />,
  },
  /* ---- "Tôi bán điện thờ của mẹ" (nhân quả báo ứng, đề E, Mẫu Liễu Hạnh): SceneryDienThoMe.tsx ---- */
  dienTho: {
    label: "Gian điện thờ Mẫu tư gia: khám ba pho Tam tòa (áo đỏ giữa), ngai, ban Công Đồng, đôi đèn, khánh treo, hòm áo (đứng y≈1760 size 620; ngồi/quỳ y≈1720; ở cửa phải x≈0.82)",
    variants: { day: "ban ngày", evening: "nắng chiều đỏ", night: "đêm (với empty: trăng qua song)", lamp: "đèn dầu (đi với night)", empty: "đã bán: vệt sơn chỗ khám, chỉ còn bát hương", torch: "gian trống, đèn pin, khói trầm", lit: "gian trống, hương đang cháy", glow: "ánh đỏ ấm từ chỗ xưa đặt ngai", vat: "vạt áo đỏ kim tuyến", mau: "Mẫu Liễu Hạnh ngồi ở chỗ xưa đặt ngai (mỗi tập một lần)", fade: "ánh đỏ tan, trời rạng", khac: "điện nhà bà đồng Thái Bình, hòm áo mở", bHom: "đã bán hòm áo và khánh (còn tượng, ngai)", bNgai: "đã bán hòm, khánh, ngai, đôi đèn (còn ba pho tượng)" },
    render: (v) => <DienTho variant={v} />,
  },
  sanCong: {
    label: "Sân gạch nhà Lâm nhìn từ hiên ra cổng sắt, cây cau, chum, dây phơi (ở cổng x≈0.5 y≈1380 size 480; giữa sân y≈1760 size 620; ngồi bậc sit x≈0.3 y≈1840)",
    outdoor: true,
    variants: { evening: "chiều đỏ", tang: "rạp tang, ban vong", thong: "xe thồ buộc ngai, bao tải tượng", tivi: "xe máy buộc ti vi, tủ lạnh ở sân", gate: "xe Wave dựng ở cổng" },
    render: (v) => <SanCong variant={v} />,
  },
  nhaLam: {
    label: "Gian nhà ở 2006: tủ ti vi, lịch, đồng hồ quả lắc, quạt cây, giường tre có màn, bàn nước, phích (nằm giường lie x≈0.24 y≈1320 size 520; ngồi mép giường sit x≈0.3 y≈1560; ngồi bàn sit x≈0.66 y≈1640)",
    variants: { om: "chiều tối mờ, mẹ ốm", night: "đêm, đèn tuýp", lich: "đêm, tờ lịch có phép cộng trên bàn", empty: "đồ đã bị khuân, vệt bụi", dawn: "trời rạng" },
    render: (v) => <NhaLam variant={v} />,
  },
  langChiem: {
    label: "Làng chiêm trũng Ý Yên: ruộng nước, tre, nhà ngói, đường bê tông vào xa, cột điện (đứng y≈1760 size 560)",
    outdoor: true,
    variants: { dawn: "sáng sớm sương", ruoc: "cờ ngũ sắc, đoàn rước kiệu phủ khăn đỏ ở xa" },
    render: (v) => <LangChiem variant={v} />,
  },
  hienCau: { label: "Hiên nhà ngói cũ buổi sáng, chõng tre, bậc thềm, cây cau, chum (ngồi chõng sit x≈0.3 y≈1600; ngồi bậc sit x≈0.68 y≈1800)", outdoor: true, render: (v) => <HienCau variant={v} /> },
  xuongHan: { label: "Xưởng hàn cửa sắt Hà Nội, tia lửa hàn giữa khung, cửa cuốn ra phố (thợ đứng x≈0.46 y≈1780 size 620)", render: (v) => <XuongHan variant={v} /> },
  khoTuong: {
    label: "Kho đồ thờ cũ tối (ngai + hai pho xanh, trắng phủ bụi) · shop: cửa hàng đồ thờ kệ nhiều tầng, pho áo đỏ trên cao (đứng y≈1780 size 600)",
    variants: { shop: "cửa hàng đồ thờ Hà Nội" },
    render: (v) => <KhoTuong variant={v} />,
  },
  denLang: {
    label: "Đền Mẫu nhỏ làng bên: khám ba pho Tam tòa, ngai, ban, bát hương, nến, cửa nhìn ra sông (quỳ kneel x≈0.5 y≈1760 size 600)",
    variants: { nay: "bây giờ: đèn điện, nhiều hoa" },
    render: (v) => <DenLang variant={v} />,
  },
  /* ---- "Gạch đình" (nhân quả báo ứng · đề F): SceneryGachDinh.tsx ---- */
  dinhLang: {
    label: "Đình làng nhìn từ sân: mái ngói mũi hài hai đao, hàng cột, cửa bức bàn, bậc đá, sân gạch, cây đa trái (đứng sân y≈1720 size 560)",
    variants: { kho: "1972 làm kho thóc, mái sụt, loa trên cây tre", do: "đang dỡ: nửa mái trơ rui, thang, gạch, cột hạ nằm", dung: "2004 khung gỗ mới, giàn giáo, cờ ngũ hành, công nông", le: "2004 lễ tạ: ban thờ tạm, mâm lễ, khói hương", xong: "đình mới xong, hai cột bên tả son đỏ, đèn lồng", rain: "mưa", dusk: "chiều" },
    render: (v) => <DinhLang variant={v} />,
  },
  baiCotDem: { label: "Bãi đất sau đình đêm mưa 1972: cột lim nằm trong bùn, gạch vồ, ngói vỡ, đèn bão (đứng y≈1700; cúi sờ cột x≈0.36)", render: (v) => <BaiCotDem variant={v} /> },
  bepCot: {
    label: "Bếp rạ có hai cột lim sơn son (cột đình), kiềng ba chân, nồi đất, gác bếp ngô, ổ rơm, chum, ghế con (ngồi ghế con: sit x≈0.36 y≈1680 size 560)",
    variants: { new: "1972 mới dựng, ban ngày", night: "đêm, lửa bếp", smoke: "khói sà thấp", burnt: "1988 cháy rụi, hai cột xém giữa tro" },
    render: (v) => <BepCot variant={v} />,
  },
  ngoKhoi: {
    label: "Ngõ nhà nhìn vào: cổng tre trái, sân, nhà chính, bếp rạ phải, ngõ chạy sang phải ra đường làng (đứng ngõ x≈0.2 y≈1760 size 600)",
    variants: { night: "đêm trăng", dusk: "chiều", gach: "nhà gạch ngói (sau 1975)", khoiSa: "khói bếp sà xuống bò ra ngõ", khoiThang: "khói bếp bay thẳng", tam: "2004 bếp tạm lợp tôn" },
    render: (v) => <NgoKhoi variant={v} />,
  },
  chuongGach: {
    label: "Chuồng lợn xây gạch vồ đỏ cạnh chuồng tre, bụi chuối, lũy tre (đứng trước chuồng x≈0.3 y≈1760 size 580)",
    variants: { lon: "hai lợn con", beo: "lợn béo chuồng tre", reu: "rêu phủ, bỏ không", do: "đang dỡ, gạch cạo vữa xếp chồng", night: "đêm rằm" },
    render: (v) => <ChuongGach variant={v} />,
  },
  nenDinh: { label: "Nền đình cũ: bãi cỏ, đá kê chân cột xếp hàng, ruộng, lũy tre (đứng y≈1720; quỳ bên đá trước kneel x≈0.42 y≈1700)", variants: { huong: "ba nén hương khe đá", dusk: "chiều" }, render: (v) => <NenDinh variant={v} /> },
  gdBepNgai: { label: "Gạch đình bản 2: bếp cột đình đêm, BÓNG Ngài áo thụng trong quầng sáng vàng cạnh cột (không mặt, không mũ)", render: () => <GdBepNgai /> },
  gdDinhNgai: { label: "Gạch đình bản 2: đình đã xong, ngày tế: ban thờ lễ ngoài sân, khói hương, BÓNG Ngài trước ban thờ (không mặt, không mũ)", variants: { ro: "rõ hơn", khong: "chỉ lễ, Ngài chưa hiện", dusk: "chiều" }, render: (v) => <GdDinhNgai variant={v} /> },
  gdSacPhong: { label: "Gạch đình bản 2: cận ống tre nứt, cuộn sắc phong giấy vàng rồng mây mở dần, dấu ấn đỏ, bàn tay già", render: () => <SacPhong /> },
  /* ---- "Pho tượng chùa làng" (nhân quả báo ứng, đề G): SceneryTuongChua.tsx ---- */
  langChiemTC: {
    label: "Làng lúa chiêm trũng Ứng Hòa 1995: ruộng nước, bờ chéo, lũy tre, mái chùa nhô (đứng bờ: y≈1640 size 560; cấy: bow y≈1760)",
    outdoor: true,
    variants: { rain: "mưa phùn, mạ non", dusk: "chiều vàng" },
    render: (v) => <LangChiemTC variant={v} />,
  },
  nhaKhai: {
    label: "Sân nhà cấp bốn mái ngói, hiên có chõng (ấm trà, điếu cày), chuồng lợn trái, cổng tre phải (đứng sân y≈1720 size 600; ngồi chõng sit x≈0.36 y≈1500 size 520)",
    outdoor: true,
    variants: { pig: "lợn trong chuồng", cub: "xe Cub giữa sân", empty: "sân trống vệt bánh xe, cổng cài then khóa", dream: "xe Dream ngoài ngõ", dusk: "chiều" },
    render: (v) => <NhaKhai variant={v} />,
  },
  buongKhai: {
    label: "Buồng ngủ nhà cấp bốn: giường mắc màn trái, gầm giường tối, bàn có đồng hồ con gà, đèn dầu (nằm: lie x≈0.34 y≈1240; ngồi mép giường: sit x≈0.4 y≈1500; quỳ nền: kneel x≈0.5 y≈1760)",
    variants: { lamp: "đèn dầu sáng", torch: "đèn pin rọi gầm giường, mặt tượng trong bao", bag: "bao tải dưới gầm", dawn: "tờ mờ sáng" },
    render: (v) => <BuongKhai variant={v} />,
  },
  dauNgo: { label: "Đầu ngõ tờ mờ sáng: lũy tre, xe khách nhỏ, hai bóng người khiêng bao tải", render: (v) => <DauNgo variant={v} /> },
  chuaTrong: {
    label: "Trong chùa làng: cột son, hoành phi, bệ giữa, hương án có mõ, chuông, nến (ngồi gõ mõ: sit x≈0.36 y≈1720; quỳ: kneel x≈0.5 y≈1760)",
    variants: { empty: "bệ trống in bụi hình đáy tượng", new: "pho tượng mới thếp vàng", old: "pho tượng cũ", dusk: "chiều, ánh nến" },
    render: (v) => <ChuaTrong variant={v} />,
  },
  sanChua: {
    label: "Sân chùa nhìn vào tòa chùa mái cong, gác chuông, cây đại, lư hương đá (đứng sân y≈1740; bậc thềm x≈0.5 y≈1380; cuối sân x≈0.86 y≈1820 size 640)",
    outdoor: true,
    variants: { crowd: "đông người", ruoc: "kiệu phủ đỏ có tượng mới, cờ phướn" },
    render: (v) => <SanChua variant={v} />,
  },
  sonDong: { label: "Ngõ làng nghề Sơn Đồng 1997: khúc gỗ mít chất, hàng tượng mộc, phoi bay (đứng ngõ y≈1720)", outdoor: true, render: (v) => <SonDong variant={v} /> },
  xuongTac: {
    label: "Xưởng tạc tượng mái tôn, nắng xiên, giá đục, nồi sơn, phoi gỗ (ngồi tạc: sit x≈0.36 y≈1660 pose carve; đứng sau: x≈0.74 y≈1640)",
    variants: { khuc: "khúc gỗ mít dựng giữa", rough: "pho tượng đang đẽo phôi", new: "pho tượng mới thếp vàng", home: "xưởng nhỏ ở nhà hôm nay", mai: "bàn mài tiền cảnh" },
    render: (v) => <XuongTac variant={v} />,
  },
  /* ---- "Năm tôi ba tuổi, mẹ bán khoán tôi cho Mẫu" (đề A, Mẫu Liễu Hạnh): SceneryLieuHanh.tsx ---- */
  phuDay: {
    label: "Phủ Dầy nhìn từ sân: nghi môn bốn trụ, tòa phủ mái cong, sân gạch, cây đại, lư hương đá (đứng sân: y≈1720 size 560; bên cột cổng: x≈0.2 y≈1640)",
    outdoor: true,
    variants: { festival: "hội tháng Ba: cờ ngũ sắc, đám đông, kiệu, khói hương", dusk: "chiều tối, đèn lồng đỏ, người vãn" },
    render: (v) => <PhuDay variant={v} />,
  },
  cungPhu: {
    label: "Trong cung phủ: khám thờ sơn son thếp vàng buông rèm đỏ (không vẽ tượng), ban thờ, nến, lư đồng, chiếu (quỳ: kneel y≈1720)",
    variants: { burn: "tờ sớ hồng đang cháy trong lư", dawn: "ánh sáng sớm" },
    render: (v) => <CungPhu variant={v} />,
  },
  hienPhu: {
    label: "Hiên phủ đêm nhìn dọc hiên: cửa cung hắt sáng, cột son, đèn lồng đỏ, nền gạch (ngồi bó gối: sit x≈0.28 y≈1720 size 420)",
    variants: { glow: "ánh đỏ ấm từ cửa cung chảy trên nền", vat: "vạt áo đỏ kim tuyến lướt qua", mau: "Mẫu Liễu Hạnh ngồi xếp bằng cạnh đứa trẻ, vuốt tóc (mỗi tập một lần)", fade: "ánh đỏ nhạt thành đêm xanh", dawn: "tảng sáng, sương, đèn lồng tắt" },
    render: (v) => <HienPhu variant={v} />,
  },
  nhaVB: {
    label: "Gian giữa nhà cấp bốn Vụ Bản 1996–2005: tường vôi vàng, ban thờ treo, cửa sổ song gỗ, giường gỗ trái, hòm gỗ, chõng tre phải (ngồi chiếu: sit y≈1660; nằm giường: lie x≈0.2 y≈1240)",
    variants: { night: "đêm, đèn tuýp", lamp: "mất điện, đèn dầu", meal: "mâm cơm gỗ dưới đất", le: "mâm lễ xôi gà trầu cau trên chõng", scatter: "cơm vãi trên chiếu" },
    render: (v) => <NhaVB variant={v} />,
  },
  congNha: {
    label: "Cổng tre nhà cấp bốn nhìn từ sân ra ngõ: rào râm bụt, cây cau, đường đê xa (ngoài cổng: x≈0.5 y≈1380 size 520; trong sân: y≈1780)",
    outdoor: true,
    variants: { open: "cánh cổng hé ra", dawn: "sáng sớm sương, câu đối đỏ (ra Tết)", day: "ban ngày" },
    render: (v) => <CongNha variant={v} />,
  },
  deSuong: {
    label: "Đường đê đồng bằng chạy vào xa, ruộng, bụi cây đầu đê trái (đêm sương; nấp bụi cây: x≈0.16 y≈1820)",
    variants: { far: "bóng đàn bà áo nâu đi xa trên đê rồi tan", gone: "chỉ còn sương", day: "ruộng lúa xuân, mái Phủ xa" },
    render: (v) => <DeSuong variant={v} />,
  },
  rungKhe: {
    label: "Rừng núi đá vôi Hữu Lũng, khe suối giữa hai vách, đá rêu, dương xỉ (người nằm dưới khe: lie x≈0.45 y≈1720 size 480; bò ven suối: lie x≈0.2 y≈1760)",
    variants: { rain: "đêm mưa", glowFar: "quầng sáng xanh trong tán", mist: "sương sau mưa (riêng cảnh này, không dùng fog chung)", back: "bóng áo xanh quay lưng trên tảng đá giữa suối", mau: "Mẫu Thượng Ngàn hiện trên tảng đá (chim, nai) — mỗi tập một lần", trail: "vệt sáng xanh xa cuối suối", day: "ban ngày", dawn: "rạng sáng", cong: "bóng ngược sáng: con cõng bố gãy chân đi dọc suối ra phía trước", sun: "nắng sớm xuyên tán" },
    render: (v) => <RungKhe variant={v} />,
  },
  lanThuoc: {
    label: "Lán hái thuốc khe Đá Mài: lán gỗ lợp lá cọ, giàn tre phơi thuốc (trái), bếp ba hòn đá có vết khắc, suối và bậc đá (phải dưới) (đứng y≈1640; nằm bậc đá: lie x≈0.66 y≈1800; ngồi bếp: sit x≈0.3 y≈1620)",
    variants: { night: "đêm, bếp lửa, cửa lán hắt sáng", dawn: "sáng sớm, sương", old: "bỏ hoang (hồi ức)" },
    render: (v) => <LanThuoc variant={v} />,
  },
  langHuuLung: {
    label: "Làng Hữu Lũng giữa đồi vải, núi đá vôi xa, đường bê tông, cột điện (đứng y≈1700)",
    variants: { dawn: "sương sớm", dusk: "chiều", night: "đêm, đèn đường", search: "đêm mưa, cả xóm đèn pin ở bìa rừng" },
    render: (v) => <LangHuuLung variant={v} />,
  },
  nhaThien: {
    label: "Gian giữa nhà Lạng Sơn 2008–2012: ban thờ có bát hương nhỏ không ảnh, ti vi, phích, ấm chè, ảnh bộ đội, mũ cối, lịch, quạt cây, sập gỗ (ngồi sit y≈1640, đứng y≈1720)",
    variants: { meal: "mâm cơm", night: "đêm, đèn tuýp", feast: "giỗ, hai mâm cỗ", anh: "bát hương nhỏ đã có ảnh chú Cửu" },
    render: (v) => <NhaThien variant={v} />,
  },
  denDoi: {
    label: "Đền trên đồi giữa rừng (đền Bắc Lệ vẽ chung): cổng tam quan, bậc đá, cờ ngũ sắc, lư hương (đứng sân y≈1760)",
    variants: { hoi: "hội tháng Giêng, đông người" },
    render: (v) => <DenDoi variant={v} />,
  },
  damCuoi: { label: "Đám cưới quê Tết 2011: rạp bạt sọc, phông LỄ THÀNH HÔN, hoa đào, loa thùng, mâm cỗ (ngồi mâm sit y≈1640)", render: (v) => <DamCuoi variant={v} /> },
  buongHom: {
    label: "Buồng nhà ngói 1989 (Lý Nhân): tường vôi vàng, giường tre mắc màn trái, HÒM GỖ góc phải, song cửa, bàn con đèn dầu (nằm: lie x≈0.26 y≈1340 size 480; đứng: x≈0.56 y≈1680)",
    variants: { night: "đêm, trăng qua song", lamp: "đèn dầu thắp", crack: "vết nứt dài ra sau hòm", crack2: "vết nứt đường cũ (đã trát)", smoke: "khói thuốc lào góc buồng", empty: "hòm đã bê đi", day: "ngày", old: "năm 2026: hòm sờn, vết nứt vẫn còn" },
    render: (v) => <BuongHom variant={v} />,
  },
  nhaXay: {
    label: "Nhà ba gian đang xây 1989: tường gạch mộc, giàn tre, đống cát, gạch xếp, rặng tre (đứng sân y≈1700; trên giàn x≈0.5 y≈1060 size 420)",
    outdoor: true,
    variants: { roof: "nhà đã lợp ngói đỏ", dusk: "chiều" },
    render: (v) => <NhaXay variant={v} />,
  },
  hienTam: {
    label: "Hiên nhà tạm 1989: cột tre, chõng tre (ấm tích), rổ lạc, điếu cày, sân đất có gà (ngồi chõng: sit x≈0.3 y≈1600; ngồi bậc: sit x≈0.68 y≈1700)",
    variants: { dusk: "chiều muộn", night: "đêm, cửa hắt sáng", smoke: "điếu có khói", spill: "điếu đổ" },
    render: (v) => <HienTam variant={v} />,
  },
  chuongLon: { label: "Chuồng lợn gạch: máng đá, rơm, lợn nái nằm", variants: { dead: "lợn chết cứng, ruồi" }, render: (v) => <ChuongLon variant={v} /> },
  ruongDo: { label: "Ruộng lúa chiêm đổ rạp, giông mưa (đứng: y≈1720)", outdoor: true, variants: { glean: "ruộng đã gặt, gốc rạ (mót lúa)" }, render: (v) => <RuongDo variant={v} /> },
  benhVien: { label: "Hành lang bệnh viện huyện ban đêm, cửa CẤP CỨU, ghế băng", render: () => <BenhVien /> },
  gieng: { label: "Giếng làng: thành giếng đá ong, gầu, cây cau, bờ tre", outdoor: true, render: () => <Gieng /> },
  tramXa: { label: "Trạm xá xã: giường sắt, cọc truyền dịch", render: () => <TramXa /> },
  /* ---- "Cái bát mẻ trên bàn thờ" (Vũ Thư, Thái Bình 1998) · SceneryBatMe.tsx ---- */
  nhaCuong: {
    label: "Gian giữa nhà ngói ba gian Thái Bình 1998: bàn thờ (ảnh ông, sau có ảnh bà), câu đối, ti vi trên tủ, lịch bloc, quạt tai voi, bóng điện (ngồi mâm sit y≈1640, đứng y≈1740, quỳ trước bàn thờ kneel back x≈0.5 y≈1640)",
    variants: { night: "đêm, bóng điện vàng", gio: "giỗ ông: chiếu, ba mâm cỗ", spill: "canh đổ tràn mâm trên (đi với gio)", anhBa: "đã có ảnh bà", batMe: "bát mẻ úp cạnh bát hương", batUot: "bát mẻ ướt dính bèo", batNgua: "bát mẻ ngửa trên bàn thờ", meal: "mâm cơm giữa nhà", gioDau: "giỗ đầu: bát mẻ giữa mâm trên", nay: "bây giờ 2026", dawn: "sáng sớm xanh nhạt" },
    render: (v) => <NhaCuong variant={v} />,
  },
  bepRom: {
    label: "Bếp rơm mái rạ: ổ rơm, kiềng nồi gang, chum, chạn bát, chõng tre với mâm nhôm nhỏ, cửa nhìn ra sân (ngồi chõng sit x≈0.62 y≈1600 size 600; ngồi ổ rơm sit x≈0.3 y≈1640; đứng cửa x≈0.86 y≈1700)",
    variants: { night: "đêm, lửa rơm", cold: "đêm rét, than tàn, sương lùa", bat: "bát mẻ có cơm trên mâm nhôm", dua: "bát mẻ nửa cơm, đũa gác ngang", day: "ban ngày", tv: "cửa hắt ánh ti vi xanh" },
    render: (v) => <BepRom variant={v} />,
  },
  sanNgoi: {
    label: "Sân gạch nhà ngói ba gian, hiên cột gỗ, chái bếp mái rạ, cây cau, chum tương (đứng sân y≈1720; hiên y≈1520)",
    variants: { summer: "nắng hè, xe đạp chở bao gạo", tang: "đám tang: rạp bạt, vòng hoa, quan tài", dusk: "nhá nhem", night: "đêm" },
    render: (v) => <SanNgoi variant={v} />,
  },
  langVuThu: {
    label: "Làng lúa Vũ Thư 1998: ruộng, đường gạch, tre, nhà ngói xen mái rạ, cột điện (đứng y≈1720)",
    variants: { dawn: "rạng sáng" },
    render: (v) => <LangVuThu variant={v} />,
  },
  aoVuon: {
    label: "Vườn sau, ao bèo, cầu ao gỗ, đống rác cuối vườn (đứng bờ ao x≈0.3 y≈1500)",
    variants: { night: "đêm trăng", rac: "đống rác có cái bát mẻ", splash: "vòng nước loang giữa ao", vot: "thằng bé lội giữa ao giơ cái bát mẻ" },
    render: (v) => <AoVuon variant={v} />,
  },
  workshop: {
    label: "Xưởng mộc ban ngày",
    variants: { plank: "tấm gỗ mới đục", cracked: "tấm gỗ nứt", carved: "tấm gỗ chạm xong" },
    render: (v) => <Workshop variant={v} />,
  },
  workshopNight: {
    label: "Xưởng mộc ban đêm, đèn dầu",
    variants: { plank: "tấm gỗ mới đục", cracked: "tấm gỗ nứt", carved: "tấm gỗ chạm xong" },
    render: (v) => <Workshop night variant={v} />,
  },
  /* ---- Bà Mến (người kể cố định loạt "người trong giới") + "Ghế thầy ba mươi lăm triệu": SceneryGheThay.tsx ---- */
  denBaMenSong: {
    label: "Đền nhỏ của BÀ MẾN (bản tập Ghế thầy) ven sông Đáy, nhìn từ sân: đền ba gian mái ngói rêu, cây gạo già trái, bát hương đá giữa sân, chum nước, cây đại, bậc đá xuống bến, sông và thuyền nan (đứng sân y≈1760 size 600; ngồi hiên sit x≈0.5 y≈1380 size 440; quỳ bậc kneel x≈0.62 y≈1800)",
    outdoor: true,
    variants: { day: "ngày (mặc định)", dusk: "chiều tà, mặt trời đỏ trên sông", dawn: "rạng sáng, sương trôi", night: "đêm, cửa đền hắt đèn dầu, trăng", hoa: "cây gạo nở hoa đỏ (tháng Ba)" },
    render: (v) => <DenBaMenSong variant={v} />,
  },
  trongDenBaMen: {
    label: "Gian thờ trong đền BÀ MẾN: khám buông rèm đỏ (không vẽ tượng), ban thờ gỗ mộc, đèn dầu, oản, huệ, khánh đồng, hòm gỗ đựng sớ phải, chiếu cói, cửa sổ chấn song nhìn ra sông, quạt nan (ngồi chiếu sit x≈0.3 y≈1620 size 520; quỳ trước ban kneel x≈0.6 y≈1780 size 600; múa hầu dance x≈0.5 y≈1700 size 560)",
    variants: { day: "ngày (mặc định)", night: "đêm, chỉ đèn dầu", hau: "canh hầu: cung văn phải, người xem bóng lưng, khói", hop: "hòm gỗ mở, tờ sớ" },
    render: (v) => <TrongDenBaMen variant={v} />,
  },
  dienKhoi: {
    label: "Điện tư gia tầng ba nhà thuê (ngày nay): khám có tượng áo vàng (Ông Hoàng Mười), đèn led chạy viền, ghế thầy chạm rồng, bảng giá dán tường, cửa sổ nhôm kính nhìn phố, bàn viết chữ (ngồi ghế thầy sit x≈0.62 y≈1500 size 520; múa dance x≈0.6 y≈1660; quỳ kneel x≈0.28 y≈1800 size 600)",
    variants: { ngay: "ban ngày", dem: "đêm", ram: "đêm rằm đông người giơ điện thoại quay, cung văn trái", khach: "khách áo the vàng nhạt (Ông giả người thường) đứng bên bàn viết", cuoi: "khách ngồi ghế cuối (tiền cảnh phải)", dung: "khách ở ghế cuối đứng dậy", tat: "đèn led tắt, chỉ nến, gió vàng", ong: "Ông Hoàng Mười hiện sau khói, mở quạt", hien: "(với ong) Ông hiện dần", trong: "ghế cuối trống, chén nước (thêm can: chén cạn)", cauThang: "khách đứng chân cầu thang, cửa trái", thao: "tháo dỡ: bảng giá rách, led cuộn, thùng các-tông", sch: "xấp tiền trên chiếu" },
    render: (v) => <DienKhoi variant={v} />,
  },
  sapChu: {
    label: "Sạp viết chữ (thư pháp) dưới mái tôn ở chợ: dây treo chữ đỏ, câu đối, bàn thấp, nghiên, giá bút, ghế nhựa, dãy sạp quần áo và xe máy phía xa, nắng qua khe mái (người viết sit x≈0.42 y≈1600 size 540; khách đứng x≈0.78 y≈1800 flip)",
    outdoor: true,
    variants: { tet: "Tết: đèn lồng, cành đào", chieu: "nắng chiều" },
    render: (v) => <SapChu variant={v} />,
  },
};

const CLOSEUP3 = ["trangHat", "trangHatRoi", "capLong", "khanNhan", "khoaCaMo", "khoaCaCai", "aoVa", "aoAm", "aoLot", "bienNhan", "dep", "dauDep", "comNam", "phach", "nhan", "tayRun", "tayChoi", "anhOng", "napRuong"];

/** Đêm không trăng (variant "moonless" trên bối cảnh ngoài trời): tối hơn, không có trăng. */
const MoonlessOverlay: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#2A3560" style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} fill="#02040C" opacity={0.6} />
  </g>
);

/** Màn (mùng) trắng mờ phủ lên giường — variant "net" trên bối cảnh trong nhà. */
const MosquitoNet: React.FC = () => (
  <g opacity={0.32}>
    <rect x={40} y={820} width={1000} height={1100} fill="#F4F1EA" />
    {Array.from({ length: 40 }).map((_, i) => (
      <line key={i} x1={40 + i * 25} x2={40 + i * 25} y1={820} y2={1920} stroke="#FFFFFF" strokeWidth={2} />
    ))}
    {Array.from({ length: 44 }).map((_, i) => (
      <line key={`h${i}`} x1={40} x2={1040} y1={820 + i * 25} y2={820 + i * 25} stroke="#FFFFFF" strokeWidth={2} />
    ))}
  </g>
);

export const Background: React.FC<{ id: string; variant?: string }> = ({ id, variant }) => {
  const def = BACKGROUNDS[id];
  if (!def) throw new Error(`Không có bối cảnh "${id}". Có: ${Object.keys(BACKGROUNDS).join(", ")}`);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      {def.render(variant)}
      {def.outdoor && variant?.includes("night") && !variant.includes("moonless") && <NightOverlay />}
      {def.outdoor && variant?.includes("moonless") && <MoonlessOverlay />}
      {variant?.includes("fog") && <Fog night={variant.includes("night")} />}
      {variant?.includes("net") && <MosquitoNet />}
      {/* "dark": đêm sâu cho cảnh rợn (mọi bối cảnh): tối thêm + viền đen dày, giữ quầng sáng giữa khung */}
      {variant?.split(/\s+/).includes("dark") && (
        <g>
          <defs>
            <radialGradient id="darkVig" cx="50%" cy="48%" r="62%">
              <stop offset="0%" stopColor="#02040C" stopOpacity={0.25} />
              <stop offset="70%" stopColor="#02040C" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#02040C" stopOpacity={0.92} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#darkVig)" />
        </g>
      )}
      {id !== "paper" && id !== "spotlight" && id !== "black" && !id.startsWith("nk") && <Vignette />}
    </svg>
  );
};
