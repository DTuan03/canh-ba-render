import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhBo, BatHuong, Chu, DienThoai, DinhDao, DongGoi, GheMay, GiayKeO, HinhNhan, MamTran, Nen1, Oi, Quang, r01, Toi, useHas } from "./TrungTangChung";
import { DA_ME, L, len, Roi, vach } from "./TrungTangNguoi";

/* ẢNH CẬN tập trung-tang: bàn thờ tạm (ảnh bố, tờ giấy thầy), ba hình nhân, phiếu lương, màn hình 2:41, mẹ ôm Tèo, tờ giấy hạn,
 * mặt ghế mây ướt sương, mâm đồ trấn, tay mẹ cầm đinh, nhật ký cuộc gọi, điện thoại cạnh tờ giấy, bốn tờ giấy y nhau. */
const BV = "Be Vietnam Pro, sans-serif";
/** mặt bàn gỗ / chiếu làm nền ảnh cận */
const MatGo: React.FC<{ c?: string; toi?: boolean }> = ({ c = "#6A4428", toi }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill={c} />{vach(26).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 90 + r01(i, 2) * 30} Q540 ${-160 + i * 90} 1380 ${-200 + i * 90 + r01(i, 3) * 30}`} stroke="#000" strokeOpacity={0.12} strokeWidth={4 + r01(i, 4) * 6} fill="none" />)}{toi && <Toi k={0.35} />}</g>;
const MatChieu: React.FC = () => <g><rect x={-300} y={-300} width={1680} height={2600} fill="#D8C48A" />{vach(40).map((_, i) => <path key={i} d={`M${-300 + i * 44} -300 V2300`} stroke="#B8A26A" strokeWidth={4} />)}{vach(8).map((_, i) => <path key={`n${i}`} d={`M-300 ${-100 + i * 300} H1380`} stroke="#C8382A" strokeWidth={10} opacity={0.35} />)}</g>;
/** bàn tay vẽ cận (nắm hờ, ngón cái trên), gốc = cổ tay */
const BanTay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string }> = ({ x, y, s = 1, r = 0, da = DA_ME, ao = "#6A4A34" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-70 120 L-50 0 H50 L70 120Z" fill={ao} stroke={L} strokeWidth={5} /><path d="M-48 0 Q-60 -70 -40 -110 Q0 -130 40 -110 Q62 -70 48 0Z" fill={da} stroke={L} strokeWidth={5} />{[-30, -10, 10, 30].map((c, i) => <path key={c} d={`M${c} -108 Q${c + 4} -150 ${c + 2} ${-170 + Math.abs(i - 1.5) * 10}`} stroke={L} strokeWidth={24} fill="none" />)}{[-30, -10, 10, 30].map((c, i) => <path key={`d${c}`} d={`M${c} -108 Q${c + 4} -150 ${c + 2} ${-170 + Math.abs(i - 1.5) * 10}`} stroke={da} strokeWidth={17} fill="none" />)}<path d="M-46 -60 Q-80 -90 -66 -130" stroke={L} strokeWidth={26} fill="none" /><path d="M-46 -60 Q-80 -90 -66 -130" stroke={da} strokeWidth={19} fill="none" /><path d="M-30 -40 Q0 -30 30 -44" stroke="#000" strokeOpacity={0.15} strokeWidth={4} fill="none" /></g>
);

const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 2 · bàn thờ tạm: ảnh bố cười hiền, bát hương, tờ giấy kẻ ô "TRÙNG TANG LIÊN TÁNG" dựng trước bát hương */}
      {has("anh") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A2A26" /><rect x={-300} y={-300} width={1680} height={1400} fill="#5A1A18" />{vach(9).map((_, i) => <path key={i} d={`M${-260 + i * 180} -300 Q${-240 + i * 180} 500 ${-270 + i * 180} 1100`} stroke="#3A0E0C" strokeWidth={10} fill="none" />)}
        <Quang x={540} y={700} r={700} k={0.6} c="#FFC870" />
        <AnhBo x={540} y={980} s={2.1} />
        <rect x={-300} y={1080} width={1680} height={1300} fill="#F2F0EA" /><path d="M-300 1080 H1380" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 200} 1080 Q${-180 + i * 200} 1700 ${-210 + i * 200} 2300`} stroke="#D8D4C8" strokeWidth={6} fill="none" />)}
        <Nen1 x={130} y={1240} s={2.2} /><Nen1 x={950} y={1240} s={2.2} />
        <GiayKeO x={720} y={1180} s={0.78} r={4} dong={["TRÙNG TANG", "LIÊN TÁNG"]} gio="" />
        <BatHuong x={420} y={1330} s={2.4} khoi={0.7} />
        <Oi k={0.45} /></g>}
      {/* 2b · ba hình nhân giấy dựng hàng dưới bóng đèn vàng, bóng đổ dài lên vách */}
      {has("hinhNhan") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A2620" /><rect x={-300} y={1300} width={1680} height={1100} fill="#4A3E30" />
        <Quang x={540} y={200} r={900} k={0.55} c="#FFD890" /><path d="M540 -300 V140" stroke={L} strokeWidth={5} /><circle cx={540} cy={170} r={34} fill="#FFF2C0" stroke={L} strokeWidth={4} />
        {[-1, 0, 1].map((q) => <path key={q} d={`M${540 + q * 260} 1300 L${540 + q * 520} 300 L${540 + q * 560 + 120} 320 L${540 + q * 260 + 90} 1300Z`} fill="#000" opacity={0.25} />)}
        <HinhNhan x={260} y={1500} s={2.6} ao="#3A6AB8" r={-2} /><HinhNhan x={540} y={1460} s={2.7} ao="#C83A3A" /><HinhNhan x={820} y={1500} s={2.6} ao="#3A8A4A" r={2} />
        <Oi k={0.6} /></g>}
      {/* 4c · phiếu lương chưa ký trong tay Tèo; điện thoại: đổi sang chuyến cuối ngày */}
      {has("phieu") && <g><MatGo c="#8A8A86" /><Quang x={300} y={300} r={900} k={0.5} c="#FFE6B0" />
        <g transform="translate(330 900) rotate(-6)"><rect x={-250} y={-360} width={500} height={720} fill="#F8F6EE" stroke={L} strokeWidth={5} /><text x={0} y={-270} fontFamily={BV} fontWeight={800} fontSize={46} fill="#1A2A4A" textAnchor="middle">PHIẾU LƯƠNG</text><text x={0} y={-215} fontFamily={BV} fontWeight={600} fontSize={30} fill="#4A5060" textAnchor="middle">Tháng 11</text>
          {[["Ngày công", "26"], ["Tăng ca", "38 giờ"], ["Thực lĩnh", "7.840.000"]].map(([a, b], i) => <g key={a}><text x={-210} y={-120 + i * 80} fontFamily={BV} fontWeight={500} fontSize={30} fill="#2A2A3A">{a}</text><text x={210} y={-120 + i * 80} fontFamily={BV} fontWeight={700} fontSize={30} fill="#2A2A3A" textAnchor="end">{b}</text><path d={`M-210 ${-100 + i * 80} H210`} stroke="#D8D4C8" strokeWidth={2} /></g>)}
          <text x={0} y={180} fontFamily={BV} fontWeight={700} fontSize={30} fill="#C8282A" textAnchor="middle">Chi trả: chiều thứ Tư</text><rect x={-120} y={230} width={240} height={90} fill="none" stroke="#8A8478" strokeWidth={3} strokeDasharray="10 8" /><text x={0} y={286} fontFamily={BV} fontWeight={500} fontSize={24} fill="#8A8478" textAnchor="middle">Người nhận ký</text></g>
        <BanTay x={170} y={1420} s={1.3} r={-20} da="#C8946A" ao="#9CC2DC" />
        <DienThoai x={790} y={1150} s={0.95} r={8} nen="#F4F6FA"><rect x={-132} y={-262} width={264} height={80} fill="#2E6AB8" /><Chu x={0} y={-210} s={28} b={800} c="#FFF" a="middle">Đổi chuyến bay</Chu>
          <Chu x={0} y={-120} s={24} b={600} c="#5A6070" a="middle">Sài Gòn → Hà Nội</Chu><rect x={-110} y={-90} width={220} height={120} rx={12} fill="#EEF4FC" stroke="#9AB8E0" strokeWidth={3} /><Chu x={0} y={-48} s={24} b={700} c="#1A2A4A" a="middle">Thứ Tư</Chu><Chu x={0} y={4} s={26} b={800} c="#C8282A" a="middle">Chuyến cuối ngày</Chu>
          <rect x={-100} y={80} width={200} height={70} rx={35} fill="#2E6AB8" /><Chu x={0} y={126} s={26} b={800} c="#FFF" a="middle">Xác nhận</Chu></DienThoai>
        <Oi k={0.4} /></g>}
      {/* 6 · màn hình điện thoại Tèo lúc máy bay vừa hạ cánh: 2:41, thứ Năm */}
      {has("gio") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0E1426" />{vach(18).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 1900} r={30 + r01(i, 4) * 60} fill={["#F2C84A", "#E8F0FF", "#FF8A5A"][i % 3]} opacity={0.12} />)}
        <DienThoai x={540} y={930} s={2.3} nut={false} nen="#1A2A48"><rect x={-132} y={-262} width={264} height={524} fill="#22365A" /><Chu x={0} y={-150} s={22} b={600} c="#C8D8F0" a="middle">Thứ Năm</Chu><Chu x={0} y={-60} s={92} b={300} c="#FFFFFF" a="middle">2:41</Chu>
          <rect x={-116} y={20} width={232} height={70} rx={14} fill="#FFFFFF" opacity={0.9} /><Chu x={-96} y={50} s={16} b={800} c="#1A2A4A">Máy bay đã hạ cánh</Chu><Chu x={-96} y={74} s={14} b={500} c="#4A5470">Đã tắt chế độ máy bay</Chu></DienThoai>
        <BanTay x={700} y={1720} s={1.6} r={-12} da="#C8946A" ao="#2E323C" />
        <Oi k={0.45} /></g>}
      {/* 7b · mẹ ôm Tèo: mẹ tựa cằm lên vai con, hai tay ôm lưng; Tèo quay lưng */}
      {has("om") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#A8B8C8" /><Quang x={300} y={300} r={900} k={0.5} c="#FFD8B0" /><rect x={-300} y={-300} width={1680} height={2600} fill="#2A3040" opacity={0.25} />
        <g transform="translate(-80 -200) scale(0.9)"><rect x={100} y={300} width={900} height={1100} fill="#BCD8CC" opacity={0.6} /></g>
        <Roi who="me" x={440} y={2160} s={3.0} e="cry" mat="khoc" mieng="sad" dau={-8} khongT khongP them={{ tap: "trungTangAoCanh" }} />
        <Roi who="teoKhoac" x={640} y={2620} s={3.4} lung khongT khongP dau={6} />
        <Roi who="me" x={440} y={2160} s={3.0} chiTay t={[560, 1640]} p={[860, 1700]} them={{ tap: "trungTangAoCanh" }} />
        <Oi k={0.45} /></g>}
      {/* 9 · tờ giấy kẻ ô, tay thầy viết hạn: trấn xong trước giờ Mùi ngày 20 */}
      {has("giay") && <g><MatChieu /><Quang x={540} y={700} r={900} k={0.4} c="#FFF2C8" />
        <GiayKeO x={540} y={880} s={2.5} r={-3} dong={["Trùng tang liên táng", "Trấn xong trước", "giờ Mùi ngày 20"]} gio="Chưa trấn, chưa chôn" mo={1} />
        <g transform={`translate(${760 + Math.sin(f / 5) * 10} 1300) rotate(-30)`}><rect x={-10} y={-260} width={20} height={260} fill="#2E5AB8" stroke={L} strokeWidth={3} /><path d="M-10 -260 L0 -290 L10 -260Z" fill="#E8E8E0" stroke={L} strokeWidth={2} /></g>
        <BanTay x={860} y={1560} s={1.4} r={-40} da="#C89470" ao="#7A5230" />
        <Oi k={0.4} /></g>}
      {/* 12c · cận mặt ghế mây đẫm sương, riêng chỗ ngồi khô một khoảng */}
      {has("ghe") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#0E1828" /><rect x={-300} y={1100} width={1680} height={1300} fill="#3A2A2A" /><Quang x={800} y={200} r={900} k={0.4} c="#AEC8F0" />
        <GheMay x={540} y={1900} s={2.6} suong={1} kho toi />
        {vach(30).map((_, i) => <circle key={i} cx={r01(i, 7) * 1080} cy={(r01(i, 8) * 1900 + f * 0.6) % 1900} r={2} fill="#DCE8FF" opacity={0.25} />)}
        <Oi k={0.5} /></g>}
      {/* 14b · cận mâm đồ trấn: bảy đinh gỗ đào quấn chỉ đỏ, lá bùa vàng, ba hình nhân giấy */}
      {has("mam") && <g><MatChieu /><Quang x={540} y={800} r={900} k={0.45} c="#FFC878" /><MamTran x={540} y={1080} s={2.1} /><rect x={-300} y={-300} width={1680} height={2600} fill="#8A4A1A" opacity={0.12} /><Oi k={0.45} /></g>}
      {/* 15 · tay mẹ cầm một cái đinh lên, xoay xoay */}
      {has("dinh") && <g><MatChieu /><Quang x={540} y={700} r={900} k={0.4} c="#FFC878" /><MamTran x={540} y={1500} s={1.9} bot />
        <g transform={`translate(560 820) rotate(${Math.sin(f / 12) * 25})`}><DinhDao x={0} y={110} s={2.2} r={0} /></g>
        <BanTay x={560} y={1060} s={1.6} r={0} />
        <Oi k={0.45} /></g>}
      {/* 17 · nhật ký cuộc gọi trong máy mẹ: cuộc gọi đến "Tèo", 2:41, 38 giây */}
      {has("nhatKy") && <g><MatGo c="#4A3A2E" toi /><Quang x={540} y={900} r={700} k={0.5} c="#C8FFE0" />
        <DienThoai x={540} y={920} s={2.4}><rect x={-132} y={-262} width={264} height={60} fill="#E8ECF2" /><Chu x={0} y={-222} s={24} b={800} c="#1A1E2A" a="middle">Nhật ký cuộc gọi</Chu>
          <DongGoi y={-150} ten="Tèo" gio="2:41" dai="Cuộc gọi đến · 38 giây" dam /><DongGoi y={-74} ten="Viện huyện" gio="Thứ Hai" dai="Cuộc gọi đến · 2 phút" /><DongGoi y={2} ten="Tèo" gio="Thứ Hai" dai="Cuộc gọi đi · 4 phút" /><DongGoi y={78} ten="Con gái" gio="Chủ nhật" dai="Cuộc gọi nhỡ" nho /></DienThoai>
        <BanTay x={820} y={1720} s={1.4} r={-25} /><Oi k={0.45} /></g>}
      {/* 17b · điện thoại đặt cạnh tờ giấy của thầy: "giờ Sửu" */}
      {has("soSanh") && <g><MatChieu /><Toi k={0.3} /><Quang x={540} y={900} r={800} k={0.5} c="#FFE2A0" />
        <GiayKeO x={330} y={920} s={1.55} r={-6} khoanh />
        <DienThoai x={790} y={980} s={1.25} r={8}><rect x={-132} y={-262} width={264} height={60} fill="#E8ECF2" /><Chu x={0} y={-222} s={24} b={800} c="#1A1E2A" a="middle">Nhật ký cuộc gọi</Chu><DongGoi y={-150} ten="Tèo" gio="2:41" dai="Cuộc gọi đến · 38 giây" dam /></DienThoai>
        <Oi k={0.45} /></g>}
      {/* 24 · bốn tờ giấy kẻ ô xếp cạnh nhau trên chiếu: cùng nét chữ, chỉ khác giờ mất */}
      {has("bonTo") && <g><MatChieu /><Quang x={540} y={900} r={900} k={0.4} c="#FFF2C8" />
        {[["giờ Sửu", 280, 560, -5], ["giờ Ngọ", 800, 600, 4], ["giờ Dậu", 280, 1260, 3], ["giờ Thìn", 800, 1300, -4]].map(([g, x, y, r], i) => <GiayKeO key={i} x={x as number} y={y as number} s={1.18} r={r as number} gio={g as string} />)}
        <Oi k={0.4} /></g>}
      {/* 24b · cận cột giờ: bốn dòng giờ mất khác nhau dưới bốn dòng chữ giống hệt */}
      {has("soGio") && <g><MatChieu /><Toi k={0.2} />
        {["giờ Sửu", "giờ Ngọ", "giờ Dậu", "giờ Thìn"].map((g, i) => <g key={g} transform={`translate(${40 + (i % 2) * 20} ${150 + i * 400}) rotate(${(i % 2 ? 1 : -1) * 1.5})`}><rect x={0} y={0} width={1000} height={330} fill="#F6F2E6" stroke="#8A8478" strokeWidth={3} />{vach(8).map((_, k) => <path key={k} d={`M0 ${30 + k * 40} H1000`} stroke="#9AB0D8" strokeWidth={1.4} />)}
          <text x={40} y={110} fontFamily={BV} fontWeight={600} fontSize={54} fill="#1E2A6A" fontStyle="italic">Trùng tang liên táng · trấn 80 triệu</text><text x={40} y={190} fontFamily={BV} fontWeight={600} fontSize={50} fill="#1E2A6A" fontStyle="italic">ba người đi theo</text>
          <g opacity={len(f, 10 + i * 14, 22 + i * 14, 0.3, 1)}><rect x={30} y={220} width={330} height={90} rx={14} fill="#FFE070" opacity={0.5} /><text x={50} y={290} fontFamily={BV} fontWeight={800} fontSize={66} fill="#1E2A6A" fontStyle="italic">{g}</text></g></g>)}
        <Oi k={0.4} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  trungTangCan: {
    label: "Ảnh cận tập trùng tang: bàn thờ tạm, hình nhân, phiếu lương, màn hình điện thoại, mẹ ôm con, tờ giấy hạn, ghế mây ướt sương, mâm đinh trấn, tay cầm đinh, nhật ký cuộc gọi, bốn tờ giấy",
    variants: { anh: "bàn thờ tạm: ảnh ông cụ, bát hương, tờ giấy TRÙNG TANG LIÊN TÁNG", hinhNhan: "ba hình nhân giấy dưới bóng đèn", phieu: "phiếu lương + điện thoại đổi chuyến bay", gio: "màn hình khóa 2:41 thứ Năm", om: "mẹ ôm con (con quay lưng)",
      giay: "tờ giấy kẻ ô ghi hạn trấn, tay cầm bút", ghe: "mặt ghế mây ướt sương, chỗ ngồi khô", mam: "mâm đồ trấn", dinh: "tay cầm cái đinh gỗ đào", nhatKy: "nhật ký cuộc gọi 2:41", soSanh: "điện thoại cạnh tờ giấy 'giờ Sửu'", bonTo: "bốn tờ giấy y nhau trên chiếu", soGio: "cận bốn dòng giờ mất khác nhau" },
    render: (v) => <CanBg variant={v} />,
  },
};
