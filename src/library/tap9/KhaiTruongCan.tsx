import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatPho, Chieu, Chu, CuGung, DaiToi, DienThoai, Dua, LangHoa, LichTo, Nen, NoiNhom, Oi, Phieu, PhongBi, Quang, r01, TranhChau, useHas } from "./KhaiTruongChung";
import { DA_GUNG, DA_PHUOC, DA_SAN, L, len, Roi, vach } from "./KhaiTruongNguoi";

/* ẢNH CẬN tập "Thầy chọn ngày khai trương": củ gừng nướng thả vào nồi, ban Chầu nhìn nghiêng (đôi đũa quay vào tường / chỉ ra cửa), tờ phiếu thầy ký,
 * lịch khoanh đỏ, điện thoại gọi thầy, phong bì đặt lên sập, sổ chi tiêu và máy tính, thìa nước dùng có lát gừng nướng, dải băng lẵng hoa khô,
 * tấm ảnh cạnh tờ phiếu, đôi đũa trên chiếu chỉ về vợ thầy. Chữ tự viết tiếng Việt, không logo. */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** bàn tay từ mép khung vào: gốc = đầu ngón (chỗ cầm), r = góc cánh tay (0: tay từ dưới lên), ao = màu tay áo */
const TayCam: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, da = DA_SAN, ao = "#86A8BE", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-70 160 L-80 700 H80 L70 160Z" fill={ao} stroke={L} strokeWidth={7} />
    <path d="M-60 170 Q-80 60 -40 0 Q0 -20 30 0 Q70 60 60 170Z" fill={da} stroke={L} strokeWidth={7} />
    <path d="M-40 4 Q-50 -40 -20 -46 Q0 -40 0 -10 M0 -10 Q4 -60 30 -56 Q50 -40 30 0" fill={da} stroke={L} strokeWidth={6} />
    {children}
  </g>
);
/** dải băng đỏ chữ nhũ vàng (một vạt), gốc = giữa, rộng w */
const Bang: React.FC<{ x: number; y: number; w: number; r?: number; chu: string; s?: number; mo?: number }> = ({ x, y, w, r = 0, chu, s = 1, mo = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d={`M${-w / 2} -46 Q0 -60 ${w / 2} -46 L${w / 2 + 30} 0 L${w / 2} 46 Q0 34 ${-w / 2} 46 L${-w / 2 - 30} 0Z`} fill="#C8201E" stroke={L} strokeWidth={5} /><path d={`M${-w / 2} -34 Q0 -48 ${w / 2} -34 M${-w / 2} 34 Q0 22 ${w / 2} 34`} stroke="#E8B83A" strokeWidth={3} fill="none" /><Chu x={0} y={16} s={44} c="#F8D860" a="middle" b={800} w={w - 60} o={1 - mo * 0.3}>{chu}</Chu></g>;
/** ban Chầu nhìn nghiêng: tường bên phải, bát phở, đôi đũa (huong "trong": đầu đũa vào tường, "ra": chỉ ra cửa bên trái), anh: ánh sáng */
const BanNghieng: React.FC<{ huong: "trong" | "ra"; anh: "sang" | "dong" | "dem"; nguoi?: boolean }> = ({ huong, anh, nguoi = true }) => {
  const f = useCurrentFrame(), dem = anh === "dem";
  return <g strokeLinejoin="round">
    <Nen c={dem ? ["#1A0A0C", "#2A1214", "#1A0A0C"] : anh === "dong" ? ["#8A8478", "#A8A090", "#8A8478"] : ["#E8D8A8", "#F2E4B8", "#E0CC98"]} y={1920} />
    {/* xa bên trái: gian quán mờ, cửa cuốn có vệt sáng khe */}
    <g opacity={0.75}><rect x={-300} y={300} width={600} height={1100} fill={dem ? "#1E1416" : "#B8B0A0"} />{vach(20).map((_, i) => <path key={i} d={`M-300 ${320 + i * 52} H300`} stroke={dem ? "#2A2022" : "#9A9488"} strokeWidth={6} />)}<path d="M-300 1380 H300" stroke="#FFF6D0" strokeWidth={10} opacity={dem ? 0.2 : 0.8} />{!dem && <path d="M-300 1390 L-300 1700 L600 1700 L300 1390Z" fill="#FFF6D0" opacity={0.15} />}</g>
    {/* tường phải (vách ban) */}
    <path d="M760 -300 H1380 V2300 H760 L820 1500 V-300Z" fill={dem ? "#2A1616" : anh === "dong" ? "#B8AE96" : "#F4E2AC"} stroke={L} strokeWidth={6} />
    <g transform="translate(940 640) skewY(10) scale(0.9 1)"><TranhChau x={0} y={0} s={1.2} /></g>
    <g transform="translate(860 760)"><rect x={-14} y={-60} width={28} height={60} rx={8} fill="#E8302A" stroke={L} strokeWidth={3} /><Quang x={0} y={-30} r={260} k={dem ? 0.9 : 0.6} c="#FF3A2A" /></g>
    {/* mặt ban nhìn nghiêng: tấm gỗ từ trái vào tường */}
    <path d="M-60 1040 L800 980 L820 1050 L-40 1120Z" fill="#7A2A18" stroke={L} strokeWidth={6} /><path d="M-40 1120 L820 1050 L820 1090 L-40 1170Z" fill="#5A1E10" stroke={L} strokeWidth={5} />
    <g transform="translate(160 1010)"><path d="M-50 0 Q-56 -60 0 -62 Q56 -60 50 0Z" fill="#E8E6DE" stroke={L} strokeWidth={4} />{[-12, 10].map((c, i) => <g key={c}><path d={`M${c} -62 V-130`} stroke="#B8282A" strokeWidth={4} /><circle cx={c} cy={-132} r={4} fill={dem ? "#FF6A3A" : "#C8282A"} /><path d={`M${c} -136 q${Math.sin(f / 14 + i) * 16} -60 ${Math.sin(f / 20 + i) * 8} -140`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.3} /></g>)}</g>
    <BatPho x={470} y={950} s={1.25} khoi={anh === "sang" ? 0.8 : 0} />
    <Dua x={huong === "trong" ? 560 : 400} y={1040} g={huong === "trong" ? -4 : 176} dai={420} w={11} />
    {dem && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0414" opacity={0.25} />}
    {!dem && <rect x={-300} y={-300} width={1680} height={2600} fill="#FFF" opacity={0.03 + 0.02 * Math.sin(f / 30)} />}
  </g>;
};

const Can: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4c · tay bà Sắn gắp củ gừng nướng cháy sém thả vào nồi nước dùng đang sôi */}
      {has("gung") && (() => { const y = len(f, 10, 60, 600, 1060); return <g><Nen c={["#3A2A20", "#5A4030", "#3A2A20"]} y={1920} /><Quang x={540} y={1300} r={900} k={0.5} c="#FFB060" />
        <g transform="translate(540 1900) scale(2.6)"><path d="M-160 -260 H160 L150 0 H-150Z" fill="#B8BCC0" stroke={L} strokeWidth={4} /><ellipse cy={-262} rx={160} ry={40} fill="#C8CCD0" stroke={L} strokeWidth={4} /><ellipse cy={-258} rx={144} ry={32} fill="#A8622A" />{vach(12).map((_, i) => <circle key={i} cx={-110 + r01(i, 2) * 220} cy={-258 + (r01(i, 3) - 0.5) * 40} r={4 + Math.abs(Math.sin(f / 4 + i)) * 6} fill="#C8803A" stroke="#8A4A1A" strokeWidth={1} />)}</g>
        {vach(5).map((_, i) => <path key={i} d={`M${200 + i * 160} 1250 q${Math.sin(f / 15 + i) * 40} -200 0 -420`} stroke="#FFF" strokeWidth={30} fill="none" opacity={0.18} strokeLinecap="round" />)}
        <CuGung x={560} y={y} s={1.6} r={-10} /><TayCam x={600} y={y - 100} s={1.5} r={200} ao="#A8483A" /><Oi k={0.4} /></g>; })()}
      {/* 5b · ban Chầu nhìn nghiêng, sáng: bát phở đầu nồi, đôi đũa đặt dọc, đầu đũa quay vào tường */}
      {has("trong") && <g><BanNghieng huong="trong" anh="sang" /><Oi k={0.3} /></g>}
      {/* 13 · sáng ra: bát phở nguội nguyên, đôi đũa đã xoay, đầu đũa chỉ thẳng ra cửa cuốn */}
      {has("ra") && <g><BanNghieng huong="ra" anh="dong" /><Oi k={0.4} /></g>}
      {/* 12d · đêm, quán khóa kín: ban Chầu nhìn nghiêng trong quầng đèn đỏ, bát phở, đôi đũa còn quay vào tường (tiếng đũa gõ bát) */}
      {has("dem") && <g><BanNghieng huong="trong" anh="dem" /><Oi k={0.55} /></g>}
      {/* 28c · bây giờ, ban Chầu buổi sáng, đầu đũa nằm yên quay vào trong; gà gáy (dải tối sau chữ CANH BA) */}
      {has("cuoi") && <g><rect x={-300} y={-300} width={1680} height={800} fill="#E8D8A8" /><path d="M760 -300 H1380 V520 H760Z" fill="#F4E2AC" stroke={L} strokeWidth={6} /><g transform="translate(0 460)"><BanNghieng huong="trong" anh="sang" /></g><DaiToi y={360} h={760} k={0.55} /><Oi k={0.3} /></g>}
      {/* 7b · tờ phiếu trên mặt sập gụ, tay thầy cầm bút bi ký tên */}
      {has("phieu") && <g><Nen c={["#2A140C", "#3A2016", "#2A140C"]} y={1920} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${i * 200} Q540 ${i * 200 + 40} 1380 ${i * 200}`} stroke="#4A2A1A" strokeWidth={8} fill="none" />)}<Quang x={300} y={300} r={900} k={0.4} c="#FF5A3A" />
        <Phieu x={500} y={960} s={1.8} r={-3} bang={false} /><g transform={`translate(${720 + Math.sin(f / 3) * 10} ${1380})`}><path d="M0 0 L40 -200" stroke="#2A4AA8" strokeWidth={14} strokeLinecap="round" /></g><TayCam x={740} y={1400} s={1.5} r={-20} da={DA_PHUOC} ao="#6E4C30" /><Oi k={0.4} /></g>}
      {/* 9c · tay Gừng cầm bút dạ đỏ khoanh ngày 8 tháng Mười trên lịch tờ */}
      {has("lich") && (() => { const a = len(f, 10, 50, 0, 1); return <g><Nen c={["#E8D8A8", "#F2E4B8", "#E0CC98"]} y={1920} /><LichTo x={540} y={500} s={3.6} so="8" am="THÁNG MƯỜI" />
        <ellipse cx={540} cy={500 + 146 * 3.6} rx={74 * 3.6} ry={66 * 3.6} fill="none" stroke="#E0201C" strokeWidth={20} strokeDasharray={`${a * 1600} 2000`} transform={`rotate(-96 540 ${500 + 146 * 3.6})`} />
        <g transform={`translate(${540 + Math.cos(a * 6.28 - 1.7) * 266} ${1025 + Math.sin(a * 6.28 - 1.7) * 238})`}><path d="M0 0 L120 260" stroke="#C8201C" strokeWidth={22} strokeLinecap="round" /><TayCam x={110} y={250} s={0.9} r={-25} da={DA_GUNG} ao="#2E3A56" /></g>
        <Chu x={540} y={1760} s={60} c="#7A2A18" a="middle" b={800}>còn 90 ngày</Chu><Oi k={0.3} /></g>; })()}
      {/* 10b · điện thoại trong tay bà Sắn: đang gọi "Thầy Phước", nhật ký cuộc gọi đi dồn cả buổi sáng */}
      {has("goi") && (() => { const nk = f > 75; return <g><Nen c={["#6A6458", "#8A8070", "#6A6458"]} y={1920} />{vach(24).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 100} H1380`} stroke="#5A564C" strokeWidth={10} />)}<path d="M-300 1700 H1380" stroke="#FFF6D0" strokeWidth={14} opacity={0.8} />
        <DienThoai x={540} y={900} s={2.8} r={-4} man={nk ? "nhatky" : "goi"} /><TayCam x={560} y={1300} s={1.6} r={4} /><Oi k={0.35} /></g>; })()}
      {/* 11c · tay bà Sắn đặt thêm một phong bì lên mặt sập, cạnh xấp phong bì cũ */}
      {has("phongbi") && (() => { const y = len(f, 0, 30, -200, 0); return <g><Nen c={["#2A140C", "#3A2016", "#2A140C"]} y={1920} /><Quang x={900} y={200} r={1000} k={0.4} c="#FFC070" />{vach(12).map((_, i) => <path key={i} d={`M-300 ${i * 200} Q540 ${i * 200 + 40} 1380 ${i * 200}`} stroke="#4A2A1A" strokeWidth={8} fill="none" />)}
        {vach(4).map((_, i) => <PhongBi key={i} x={420 + i * 30} y={1060 - i * 10} s={2.2} r={-8 + i * 4} />)}<PhongBi x={600} y={980 + y} s={2.4} r={6} /><TayCam x={660} y={1060 + y} s={1.6} r={190} /><Oi k={0.4} /></g>; })()}
      {/* 15 · sổ chi tiêu mở, máy tính bỏ túi hiện 90.000.000, giấy báo lãi ngân hàng (tự vẽ, không logo) */}
      {has("so") && <g><Nen c={["#9A8A68", "#B8A880", "#9A8A68"]} y={1920} /><Quang x={540} y={300} r={1000} k={0.4} c="#FFE0A0" />
        <g transform="translate(470 860) rotate(-4)"><rect x={-430} y={-480} width={860} height={960} fill="#F4F0E4" stroke={L} strokeWidth={8} /><path d="M0 -480 V480" stroke="#C8BCA4" strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M-410 ${-420 + i * 64} H410`} stroke="#C8D4E0" strokeWidth={2} />)}
          {[["Tiền thuê ba tháng", "45.000.000"], ["(mười lăm triệu một tháng)", ""], ["Tiền lễ thầy Phước", "45.000.000"], ["(trấn mặt bằng, giữ ngày,", ""], ["giải xung, canh hầu tạ)", ""]].map(([a, b], i) => <g key={i}><Chu x={-390} y={-374 + i * 64} s={34} c="#1E3A8A" b={600} n>{a}</Chu><Chu x={390} y={-374 + i * 64} s={34} c="#1E3A8A" a="end" b={700} n>{b}</Chu></g>)}
          <path d="M60 80 H400" stroke="#1E3A8A" strokeWidth={4} /><Chu x={390} y={140} s={44} c="#C8201C" a="end" b={800} n>90.000.000</Chu></g>
        <g transform="translate(860 1500) rotate(8)"><rect x={-150} y={-220} width={300} height={440} rx={20} fill="#3A3A40" stroke={L} strokeWidth={6} /><rect x={-120} y={-190} width={240} height={90} fill="#B8C8A8" stroke={L} strokeWidth={3} /><Chu x={110} y={-128} s={44} c="#1E2A1E" a="end" b={700} w={220}>90000000</Chu>{vach(12).map((_, i) => <rect key={i} x={-120 + (i % 4) * 62} y={-70 + Math.floor(i / 4) * 80} width={50} height={60} rx={8} fill="#5A5A62" stroke={L} strokeWidth={2} />)}</g>
        <g transform="translate(220 1560) rotate(-10)"><rect x={-240} y={-160} width={480} height={320} fill="#FFFFFF" stroke={L} strokeWidth={5} /><Chu x={0} y={-100} s={34} c="#1E4A8A" a="middle" b={800}>THÔNG BÁO LÃI VAY</Chu>{vach(4).map((_, i) => <path key={i} d={`M-200 ${-40 + i * 44} H${160 - i * 30}`} stroke="#8A8A8A" strokeWidth={6} />)}<Chu x={200} y={130} s={30} c="#C8201C" a="end" b={800}>1.250.000đ</Chu></g>
        <Oi k={0.35} /></g>}
      {/* 16b · bát phở quán bên kia, thìa nước dùng nâng lên, lát gừng nướng nổi trong bát */}
      {has("thia") && (() => { const y = len(f, 10, 50, 1120, 900); return <g><Nen c={["#BFE4DA", "#D8EEE6", "#BFE4DA"]} y={1920} /><rect x={-300} y={1150} width={1680} height={1200} fill="#C8CCD0" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1180 + i * 120} H1380`} stroke="#B0B4B8" strokeWidth={4} />)}
        <BatPho x={540} y={1250} s={3.2} khoi={1} /><g transform={`translate(560 ${y}) rotate(24) scale(1.9)`}><path d="M0 0 L0 -300" stroke="#F0EEE8" strokeWidth={30} strokeLinecap="round" /><path d="M0 0 L0 -300" stroke={L} strokeWidth={4} fill="none" opacity={0.4} /><ellipse cy={40} rx={80} ry={56} fill="#F4F2EC" stroke={L} strokeWidth={5} /><ellipse cy={36} rx={64} ry={40} fill="#D8A050" /><ellipse cx={-10} cy={36} rx={24} ry={13} fill="#C89A4A" stroke="#6A3A1A" strokeWidth={3} /></g>
        <TayCam x={792} y={y - 520} s={1.4} r={156} da={DA_GUNG} ao="#2E3A56" /><Oi k={0.3} /></g>; })()}
      {/* 18 · cận dải băng đỏ chữ nhũ vàng vắt trên lẵng hoa khô: "Vợ chồng anh Phước, chị Nhót / mừng em khai trương hồng phát" */}
      {has("bang") && <g><Nen c={["#A8DCD0", "#C8ECE2", "#A8DCD0"]} y={1920} /><g transform="translate(540 1500) scale(2.4)"><LangHoa x={0} y={300} s={1} kho bang={false} /></g>
        <Bang x={540} y={560} w={980} r={-6} chu="Vợ chồng anh Phước, chị Nhót" /><Bang x={560} y={760} w={980} r={-3} chu="mừng em khai trương hồng phát" />
        {vach(10).map((_, i) => <path key={i} d={`M${200 + r01(i, 2) * 700} ${900 + r01(i, 3) * 700} q8 10 0 24`} stroke="#6A4A30" strokeWidth={6} fill="none" />)}<Oi k={0.3} /></g>}
      {/* 19b · trên quầy: tờ phiếu dán (Kiêng 1/8) cạnh điện thoại có ảnh dải băng; tối, đèn tuýp */}
      {has("hai") && <g><Nen c={["#6A4A2A", "#8A5A34", "#6A4A2A"]} y={1920} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${i * 220} Q540 ${i * 220 + 30} 1380 ${i * 220}`} stroke="#5A3A20" strokeWidth={6} fill="none" />)}<Quang x={540} y={200} r={1000} k={0.35} c="#F4FAFF" />
        <Phieu x={310} y={900} s={1.15} r={-3} /><ellipse cx={170} cy={900 - 26} rx={150} ry={40} fill="none" stroke="#E0201C" strokeWidth={8} opacity={len(f, 30, 40, 0, 1)} />
        <g transform="translate(790 920) rotate(4)"><rect x={-190} y={-380} width={380} height={760} rx={40} fill="#16181E" stroke={L} strokeWidth={7} /><rect x={-170} y={-350} width={340} height={690} rx={14} fill="#F4F2EC" /><rect x={-160} y={-330} width={320} height={460} fill="#A8DCD0" /><g transform="translate(0 -110) scale(0.36)"><Bang x={0} y={-100} w={820} r={-6} chu="Vợ chồng anh Phước, chị Nhót" /><Bang x={0} y={90} w={820} r={-3} chu="mừng em khai trương hồng phát" /></g><Chu x={0} y={200} s={30} c="#5A5A5A" a="middle" b={600}>Ảnh chụp sáng nay</Chu></g>
        <Oi k={0.35} /></g>}
      {/* 24 · trên chiếu: bát trống, đôi đũa đặt bên cạnh, đầu đũa chỉ thẳng về chị Nhót quỳ cúi gằm phía sau */}
      {has("nhot") && <g><Nen c={["#2A1410", "#3A1C14", "#2A1410"]} y={1920} /><Quang x={300} y={300} r={900} k={0.45} c="#FF6A3A" />
        <Chieu q={[[-300, 1050], [1380, 1050], [1380, 2300], [-300, 2300]]} n={20} v="#7A3A8A" c="#D84A3A" />
        <Roi who="nhotHau" x={250} y={1300} s={2.2} quy e="sad" mat="xuong" mieng="sad" dau={10} />
        <BatPho x={800} y={1440} s={1.5} day={false} /><Dua x={560} y={1600} g={-122} dai={420} w={12} /><Oi k={0.45} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  khaiTruongCan: {
    label: "Ảnh cận tập quán phở chờ ngày: củ gừng nướng thả vào nồi, ban Chầu nhìn nghiêng (đũa quay vào tường / chỉ ra cửa), tờ phiếu thầy ký 'Kiêng 1/8: ngày sát chủ', lịch khoanh đỏ, điện thoại gọi thầy, phong bì đặt lên sập, sổ chi tiêu 90 triệu, thìa nước dùng có lát gừng, dải băng lẵng hoa khô, ảnh cạnh tờ phiếu, đôi đũa trên chiếu chỉ về vợ thầy",
    variants: { gung: "thả củ gừng nướng vào nồi", dem: "đêm, ban Chầu trong quầng đèn đỏ", trong: "ban Chầu, đầu đũa quay vào tường", ra: "ban Chầu, đầu đũa chỉ ra cửa", cuoi: "ban Chầu buổi sáng, dải tối cho chữ gà gáy", phieu: "tờ phiếu thầy ký", lich: "khoanh đỏ ngày trên lịch",
      goi: "điện thoại gọi thầy, nhật ký cuộc gọi", phongbi: "đặt phong bì lên sập", so: "sổ chi tiêu, máy tính 90 triệu", thia: "thìa nước dùng có lát gừng", bang: "dải băng lẵng hoa khô", hai: "tờ phiếu cạnh ảnh trên điện thoại", nhot: "đôi đũa trên chiếu chỉ về vợ thầy" },
    render: (v) => <Can variant={v} />,
  },
};
export { interpolate, clamp, NoiNhom };
