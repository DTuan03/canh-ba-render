import React from "react";
import type { BgTap } from "./kieu";
import { Can, CAN } from "./ThanhCoCan";
import { CatNgang, Cua, Dien, Rem, Rieng, SapCan } from "./ThanhCoDien";
import { Chuong, MoDa, Pho, SanDen, SanNha, SuoiSom, Truong } from "./ThanhCoNgoai";
import { CongAn, DenTrong, NhaMy } from "./ThanhCoTrong";

/* Bối cảnh, ảnh cận tập "thanh-co-12-tuoi" (loạt Mua thần bán thánh). Mọi khóa có tiền tố thanhCo. */
export const CANH: Record<string, BgTap> = {
  thanhCoDien: {
    label: "Điện thầy Bảo (thị trấn, dựng): cái sập giữa động đá giả, đèn dây, rèm nhung tím bên trái, gối xếp, ban Cô Năm có bát nước bên phải (My ngồi mép sập: sit x .55 y≈1330 size 620; đứng dưới đất y≈1700)",
    variants: { dem: "đêm, đèn dây sáng", hau: "khách quỳ quay lưng ở mép dưới, bà khách nón lá góc phải", cui: "(với hau) khách cúi lạy", nua: "(với hau) chỉ một hàng khách", gon: "bát nước gợn, sáng lên", ho: "vén diềm, thấy ống tre dưới gầm", le: "đĩa quả trên sập", hoa: "hai bình hoa lớn", bao: "thầy Bảo áo hầu ngồi dưới chiếu bên phải", boThoRa: "anh Khải thò đầu khỏi rèm, xua tay", trongGoi: "không có gối xếp", goc1: "máy gần, lệch trái (rèm, gối, sập)", goc2: "máy gần, lệch phải (sập, ban Cô Năm)" },
    render: (v) => <Dien variant={v} />,
  },
  thanhCoCua: { label: "Từ sập nhìn ra cửa điện: khách ngồi quay mặt lại, bà khách nón lá ngồi giữa hàng cuối (đứng y≈1720, size 700)", variants: { dem: "đêm", khach: "khách ngồi hai bên", nhin: "(với khach) ai cũng ngạc nhiên, nghiêng đầu", khongBa: "(với khach) không có bà khách nón lá", vang: "khách đã về, còn đệm ngồi" }, render: (v) => <Cua variant={v} /> },
  thanhCoRem: { label: "Xó sau rèm chỗ anh Khải ngồi nhắc: tường gạch thô, giấy ghi chuyện khách, khe sáng bên phải (ngồi sit x≈.4 y≈1720 size 800)", variants: { dem: "đêm, bóng đèn tròn", ong: "ống tre thò lên từ sàn bên trái", sang: "(với ong) miệng ống tỏa sóng sáng", ongNam: "ống tre nằm trên sàn chui dưới rèm" }, render: (v) => <Rem variant={v} /> },
  thanhCoCatNgang: { label: "HÌNH CẮT NGANG: bố sau rèm (trái), con trên sập (phải), ống tre chạy dưới gầm sập nối hai đầu; người vẽ sẵn", variants: { dem: "đêm", noi: "tiếng bố chạy trong ống", luon: "ống tre vẽ dần, My áo phông", ngay: "ban ngày, My áo phông", cuoi: "My cười", im: "bố ôm cổ, không ai nói vào ống", suoi: "sóng nước chạy trong ống tới tai My", nhan: "có nhãn BỐ / CON", bia: "bố cục ảnh bìa (dồn lên nửa trên)" }, render: (v) => <CatNgang variant={v} /> },
  thanhCoSapCan: { label: "Nền cho mặt gần của My: gối xếp to bên trái, miệng ống tre, đèn dây nhòe", variants: { ngay: "ban ngày", nghe: "sóng tiếng từ miệng ống" }, render: (v) => <SapCan variant={v} /> },
  thanhCoRieng: { label: "Gian xem riêng: rèm hoa buông kín, sau rèm hai bóng người, đồng hồ mười phút (đứng y≈1720)", variants: { trong: "bên trong: bàn thấp có vở, đèn cây (ngồi sit y≈1640 hai bên bàn)" }, render: (v) => <Rieng variant={v} /> },
  thanhCoSanDen: { label: "Sân đền Suối Lân (dựng): mái đền có hiên cột gỗ, núi đá vôi, suối đá bên phải (đứng sân y≈1500–1720 x .1–.75)", outdoor: true, variants: { tiec: "ngày tiệc: cờ ngũ sắc, cờ dây", trongHau: "trong đền có người đang hầu, quay lưng", gan: "máy gần hiên" }, render: (v) => <SanDen variant={v} /> },
  thanhCoDenTrong: { label: "Gian thờ đền Suối Lân: ban Cô Năm (áo khăn, không mặt), bát nước gợn, cửa trông ra suối bên trái (đứng y≈1660)", variants: { nuoc: "bàn nước giữa gian (ngồi sit y≈1620)", gan: "máy gần ban Cô Năm" }, render: (v) => <DenTrong variant={v} /> },
  thanhCoPho: { label: "Trước điện thầy Bảo: nhà ống, biển THÁNH CÔ SUỐI LÂN, núi đá vôi (đứng y≈1500–1750)", outdoor: true, variants: { e: "lúc còn ế: biển ĐIỆN THẦY BẢO, thầy ngồi một mình", dong: "khách xếp hàng, xe máy kín", dem: "đêm canh hầu", sang: "sáng sớm vắng tanh", dongCua: "cửa cuốn kéo xuống, ĐÓNG CỬA" }, render: (v) => <Pho variant={v} /> },
  thanhCoNhaMy: { label: "Trong nhà My: buồng mẹ sau rèm hoa (trái), giấy khen, bàn học dưới cửa sổ (phải) (ngồi sit y≈1640; đứng y≈1660)", variants: { ngay: "ban ngày", am: "kết: tối ấm", me: "rèm vén, mẹ nằm trong buồng", ban: "bàn nước giữa nhà", cuaNo: "hai người đòi nợ ngồi bên phải" }, render: (v) => <NhaMy variant={v} /> },
  thanhCoSanNha: { label: "Sân nhà My: nhà cấp bốn mái ngói, dây phơi áo trắng, núi đá vôi (đứng y≈1650–1750)", outdoor: true, variants: { dem: "đêm, cửa sổ sáng", nghe: "trong cửa sổ hai bố con nói chuyện", chieu: "chiều", cong: "cổng tre ở tiền cảnh", ongBo: "sợi dây ống bơ căng giữa sân" }, render: (v) => <SanNha variant={v} /> },
  thanhCoChuong: { label: "Chuồng lợn trống sau dịch, vôi bột, biển Ổ DỊCH LỢN (đứng y≈1720)", render: () => <Chuong /> },
  thanhCoTruong: { label: "Cổng trường THCS (dựng), phượng, cờ, núi đá vôi (đứng y≈1650)", outdoor: true, variants: { chieu: "chiều", xeDap: "xe đạp cũ bên trái" }, render: (v) => <Truong variant={v} /> },
  thanhCoMoDa: { label: "Mỏ đá vôi, máy xúc (đứng y≈1700, x .25–.45)", render: () => <MoDa /> },
  thanhCoCongAn: { label: "Trụ sở công an xã, anh Khải nộp tiền (người vẽ sẵn)", render: () => <CongAn /> },
  thanhCoSuoi: { label: "Suối sớm, sương, hai cành lá trôi", render: () => <SuoiSom /> },
  thanhCoCan: { label: "Ảnh cận tập Thánh cô mười hai tuổi", variants: CAN, render: (v) => <Can variant={v} /> },
};
