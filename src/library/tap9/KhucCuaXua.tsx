import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatSanh, Chu, DayNui, DienThoai, DinhNam, FONT, GachVo, Lop, Nen, Oi, Quang, r01, SoMo, TanSauSau, ThanSauSau, Troi, useHas, VachDa } from "./KhucCuaChung";
import { L, len, Roi, useNoi, useUid, vach } from "./KhucCuaNguoi";

/* HỒI TƯỞNG NĂM 1997 (khucCuaXua): công trường mở rộng đường đèo, máy ủi vàng, ngôi đền Cô nhỏ lợp ngói rêu, tường và nền gạch vồ hoa chanh, ở đúng bãi bằng khúc cua.
 *   Màu hồi tưởng: ngả vàng nâu, viền tối (không dùng filter: hạ màu thẳng). Đền cũ nhìn từ ngoài, không vẽ tượng.
 * ẢNH CẬN (khucCuaCan): vỏ bao thuốc vẽ sơ đồ, gạch chặn cửa, điện thoại tin nhắn con gái, mẩu giấy số bà Mến, đinh rải trên nhựa, sổ chia tiền, sổ vá xe.
 *   Tên người vẽ thêm trong hình: Đôn (sổ chia), "Con gái" (điện thoại), bà Mến (mẩu giấy). */

/* =================== HỒI TƯỞNG 1997 =================== */
const SEPIA = "#B8884A";
/** đền Cô cũ: gốc = giữa chân nền, rộng ~400·s. vo: đã đổ (đống gạch vụn) */
const DenCu: React.FC<{ x: number; y: number; s?: number; vo?: boolean; toi?: boolean }> = ({ x, y, s = 1, vo, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {vo ? <g><path d="M-260 0 Q-200 -120 -60 -150 Q60 -170 180 -110 Q260 -60 280 0Z" fill={toi ? "#3A2A22" : "#7A4A32"} stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <GachVo key={i} x={-200 + r01(i, 71) * 400} y={-30 - r01(i, 72) * 100} s={0.22} r={r01(i, 73) * 90 - 45} reu={i % 3 === 0} />)}{vach(6).map((_, i) => <path key={`n${i}`} d={`M${-180 + i * 70} ${-40 - (i % 3) * 30} l40 -10 l-10 24Z`} fill={toi ? "#4A3A30" : "#8A5A3A"} stroke={L} strokeWidth={3} />)}</g>
      : <g>
        <path d="M-200 0 H200 V-36 H-200Z" fill="#8A5A3A" stroke={L} strokeWidth={5} />{vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 50} -36 V0`} stroke="#5A3420" strokeWidth={3} />)}
        <rect x={-170} y={-250} width={340} height={214} fill="#9A5A3A" stroke={L} strokeWidth={6} />{vach(7).map((_, r) => vach(7).map((_, c) => <rect key={`${r}${c}`} x={-170 + c * 49 + (r % 2) * 24} y={-250 + r * 31} width={48} height={30} fill="none" stroke="#6A3A22" strokeWidth={2} />))}
        <path d="M-160 -60 q40 -30 90 -10 M60 -120 q30 -20 80 0" stroke="#5A7A3A" strokeWidth={10} fill="none" opacity={0.7} />
        <rect x={-60} y={-200} width={120} height={164} fill="#2A1A12" stroke={L} strokeWidth={5} /><Quang x={0} y={-120} r={90} k={0.4} c="#FFB060" />
        <path d="M-240 -240 Q0 -290 240 -240 L210 -330 Q0 -360 -210 -330Z" fill="#7A4A3A" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d={`M${-220 + i * 48} -246 L${-196 + i * 44} -330`} stroke="#5A3020" strokeWidth={5} />)}<path d="M-210 -330 Q0 -360 210 -330" stroke="#5A7A3A" strokeWidth={8} fill="none" />
        {[-240, 240].map((c) => <path key={c} d={`M${c} -240 q${c < 0 ? -16 : 16} -20 ${c < 0 ? -4 : 4} -44`} stroke="#7A4A3A" strokeWidth={10} fill="none" />)}
      </g>}
  </g>
);
/** máy ủi vàng nhìn nghiêng, lưỡi ủi bên TRÁI: gốc = giữa đáy xích, dài ~600·s */
const MayUi: React.FC<{ x: number; y: number; s?: number; toi?: boolean; cabin?: React.ReactNode }> = ({ x, y, s = 1, toi, cabin }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={320} ry={20} fill="#000" opacity={0.3} />
    <path d="M-220 -100 Q-260 -50 -220 0 H230 Q270 -50 230 -100Z" fill="#2A2A2E" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <circle key={i} cx={-180 + i * 52} cy={-50} r={18} fill="#4A4A50" stroke={L} strokeWidth={3} />)}
    <rect x={-180} y={-230} width={380} height={130} fill={toi ? "#8A6A1A" : "#E8B020"} stroke={L} strokeWidth={6} /><path d="M-170 -200 H190" stroke="#B8860A" strokeWidth={4} />
    <path d="M-40 -230 V-400 H180 V-230" fill={toi ? "#7A5A14" : "#E0A818"} stroke={L} strokeWidth={6} /><rect x={-20} y={-380} width={180} height={130} fill={toi ? "#1A2230" : "#9AC0D0"} stroke={L} strokeWidth={5} />
    {cabin}
    <path d="M-180 -160 L-300 -120 M-180 -90 L-290 -60" stroke={L} strokeWidth={22} /><path d="M-180 -160 L-300 -120 M-180 -90 L-290 -60" stroke={toi ? "#8A6A1A" : "#D8A018"} strokeWidth={12} />
    <path d="M-360 -220 Q-300 -120 -360 10 H-290 Q-270 -110 -300 -220Z" fill="#5A5A60" stroke={L} strokeWidth={6} /><rect x={140} y={-280} width={22} height={60} fill="#3A3A40" />
  </g>
);
/** nền công trường 1997 ở khúc cua: đường đất đỏ, vách đá mới phá mìn, cọc tiêu chưa có */
const NenXua: React.FC<{ dem?: boolean; den?: "con" | "vo" }> = ({ dem, den = "con" }) => <g>
  <Troi g={dem ? "dem" : "ngay"} y={1120} mx={820} my={300} />
  <DayNui y={1120} g={dem ? "dem" : "ngay"} />
  <path d="M-300 1090 Q400 1060 1380 1080 V1262 H-300Z" fill={dem ? "#2A2A20" : "#9A8A54"} stroke={L} strokeWidth={6} />
  <DenCu x={700} y={1190} s={0.85} vo={den === "vo"} toi={dem} />
  <VachDa d="M-300 1300 L-300 -200 L160 -200 Q240 200 190 560 Q270 860 230 1080 Q260 1200 330 1270Z" toi={dem} />
  <path d="M-300 1262 H1380 V2300 H-300Z" fill={dem ? "#2A1E18" : "#A8643A"} />{vach(30).map((_, i) => <ellipse key={i} cx={r01(i, 81) * 1100} cy={1300 + r01(i, 82) * 600} rx={20 + r01(i, 83) * 50} ry={6 + r01(i, 84) * 8} fill={dem ? "#1E1612" : "#8A4E2A"} />)}
  {!dem && vach(3).map((_, i) => <path key={i} d={`M${200 + i * 300} ${1500 + i * 80} q120 -20 240 10`} stroke="#7A4224" strokeWidth={30} fill="none" opacity={0.5} />)}
</g>;
/** lớp ngả màu hồi tưởng + viền tối */
const HoiTuong: React.FC = () => <g><rect x={-300} y={-300} width={1680} height={2600} fill={SEPIA} opacity={0.22} /><Oi k={0.6} c="#2A1A0A" /></g>;
const Xua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 23b · năm 1997: công trường mở rộng đường đèo, máy ủi vàng tiến vào khúc cua có ngôi đền nhỏ lợp ngói */}
      {has("cong") && <g><NenXua /><MayUi x={len(f, 0, 200, 140, 260)} y={1560} s={0.8} /><Roi who="ct1" x={900} y={1640} s={1.3} e="neutral" mieng="neutral" nhin={-5} /><Roi who="ct2" x={1010} y={1660} s={1.3} e="neutral" mieng="neutral" nhin={-5} /><HoiTuong /></g>}
      {/* 23c · bà Nhình năm mươi lăm tuổi dang tay đứng chắn cửa đền; hai người công trường khiêng bà ra */}
      {has("chan") && <g><g transform="translate(-700 -1040) scale(1.95)"><NenXua /></g><Roi who="ct1" x={300} y={1880} s={2.1} e="sad" mieng="neutral" nhin={6} p={[490, 1380]} gp={1} /><Roi who="ct2" x={800} y={1880} s={2.1} e="sad" mieng="neutral" nhin={-6} t={[610, 1390]} gt={-1} /><Roi who="nhinh97" x={len(f, 0, 160, 560, 500)} y={len(f, 0, 160, 1820, 1780)} s={2.2} e="angry" mieng="angry" nhin={0} t={[300, 1200]} p={[820, 1200]} gt={-1} gp={1} /><HoiTuong /></g>}
      {/* 23d · trong ca bin máy ủi: ông Sử bốn mươi tuổi, tay trên cần gạt, mặt thắt lại */}
      {has("cabin") && <g><g transform="translate(-300 -500) scale(1.5)"><NenXua /></g><MayUi x={288} y={2034} s={3.6} cabin={<g><defs><clipPath id="khucCuaCabin"><rect x={-20} y={-380} width={180} height={130} /></clipPath></defs><g clipPath="url(#khucCuaCabin)"><Roi who="su97" x={70} y={-150} s={0.6} e="sad" mieng="sad" mat="xuong" nhin={-5} p={[110, -270]} /></g></g>} /><HoiTuong /></g>}
      {/* 24 · đêm ấy dưới trăng: ông Sử trẻ quỳ bới đống gạch vụn, nhấc lên cái bát hương sành sứt miệng */}
      {has("boi") && (() => { const nhac = Math.min(1, Math.max(0, (f - 80) / 40)); return <g><g transform="translate(-700 -1040) scale(1.95)"><NenXua dem den="vo" /></g><Roi who="su97Dem" x={540} y={1900} s={2.4} quy e="sad" mieng="sad" mat="xuong" cui={10 - nhac * 10} nhin={0} t={[400, 1720 - nhac * 220]} p={[680, 1720 - nhac * 220]} /><BatSanh x={540} y={1760 - nhac * 240} s={0.9} toi /><Roi who="su97Dem" x={540} y={1900} s={2.4} quy chiTay t={[400, 1720 - nhac * 220]} p={[680, 1720 - nhac * 220]} /><Quang x={540} y={1500} r={400} k={0.25} c="#C8DCFF" /><HoiTuong /></g>; })()}
      {/* 24b · sáng ra: ông Sử trẻ dựng cái lán tôn nhỏ ngay dưới khúc cua, đóng tấm biển VÁ XE */}
      {has("dung") && <g><g transform="translate(-300 -500) scale(1.4)"><NenXua den="vo" /></g><g strokeLinejoin="round"><path d="M200 1800 V1300 H700 V1800" fill="#3A3632" stroke={L} strokeWidth={8} /><path d="M160 1310 L220 1200 H700 L740 1310Z" fill="#A8B0B4" stroke={L} strokeWidth={8} /><rect x={300} y={1340} width={260} height={90} fill="#E8E0C8" stroke={L} strokeWidth={5} transform="rotate(-3 430 1385)" /><text x={430} y={1408} fontFamily={FONT} fontWeight={800} fontSize={58} fill="#C8241E" textAnchor="middle" transform="rotate(-3 430 1385)">VÁ XE</text><Lop x={300} y={1740} r={70} /><Lop x={620} y={1760} r={60} /></g><Roi who="su97Dem" x={820} y={1860} s={2.2} e="sad" mieng="neutral" nhin={-6} t={[700, 1400]} p={[900, 1500]} /><HoiTuong /></g>}
      {/* 24c · đêm 1997: bà Nhình đứng trong quán tối nhìn lên taluy, bóng người ôm bát hương đặt dưới gốc sau sau */}
      {has("biet") && <g><Troi g="dem" y={1200} mx={700} my={260} /><VachDa d="M-300 1400 L-300 600 Q300 640 560 760 Q800 900 1380 1100 V1400Z" toi /><ThanSauSau x={300} y={820} w={110} h={700} toi /><TanSauSau x={300} y={240} r={420} toi /><Roi who="su97Dem" x={460} y={830} s={0.9} quy e="sad" mieng="neutral" t={[400, 760]} p={[480, 760]} /><BatSanh x={430} y={808} s={0.3} toi /><Quang x={430} y={760} r={200} k={0.3} c="#C8DCFF" /><path d="M-300 1400 H1380 V2300 H-300Z" fill="#14120E" /><g transform="translate(820 1960)"><rect x={-260} y={-560} width={20} height={560} fill="#2A2218" stroke={L} strokeWidth={5} /><path d="M-320 -520 L0 -660 L320 -520Z" fill="#2A2418" stroke={L} strokeWidth={6} /></g><Roi who="nhinh97" x={760} y={1980} s={2.3} e="sad" mieng="neutral" nhin={-6} dau={-8} /><HoiTuong /></g>}
    </g>
  );
};

/* =================== ẢNH CẬN =================== */
const MatBan: React.FC<{ toi?: boolean }> = ({ toi }) => <g><Nen c={toi ? ["#1A1410", "#2A2018", "#1A1410"] : ["#5A3A22", "#7A5234", "#5A3A22"]} y={2000} />{vach(14).map((_, i) => <path key={i} d={`M-300 ${100 + i * 140 + r01(i, 91) * 40} Q540 ${60 + i * 140} 1380 ${120 + i * 140}`} stroke={toi ? "#140E0A" : "#4A2E1A"} strokeWidth={4} fill="none" opacity={0.6} />)}</g>;
/** bàn tay đen dầu (cổ tay từ mép khung): gốc = lòng bàn tay, r = góc cổ tay */
const BanTay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string }> = ({ x, y, s = 1, r = 0, da = "#3A3430", ao = "#7A8690" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-60 40 L-80 600 H80 L60 40Z" fill={ao} stroke={L} strokeWidth={6} /><path d="M-70 -40 Q-80 60 -50 80 H50 Q80 60 70 -40 Q60 -90 0 -96 Q-60 -90 -70 -40Z" fill={da} stroke={L} strokeWidth={6} />{[-48, -18, 14, 44].map((c, i) => <path key={i} d={`M${c} -70 Q${c + 2} -150 ${c + 6} -170`} stroke={L} strokeWidth={34} /> )}{[-48, -18, 14, 44].map((c, i) => <path key={`b${i}`} d={`M${c} -70 Q${c + 2} -150 ${c + 6} -170`} stroke={da} strokeWidth={24} />)}<path d="M-70 -10 Q-130 -40 -140 -90" stroke={L} strokeWidth={34} fill="none" /><path d="M-70 -10 Q-130 -40 -140 -90" stroke={da} strokeWidth={24} fill="none" /><path d="M-40 10 q20 10 40 0 M-30 40 q30 8 50 -4" stroke="#1A1614" strokeWidth={3} fill="none" /></g>
);
const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid();
  return (
    <g>
      {/* 2c · đêm: bàn tay vãi đinh ba cạnh xuống nhựa đường, đinh nảy lăn */}
      {has("rai") && <g><Nen c={["#14151A", "#1E2026", "#14151A"]} y={2000} />{vach(60).map((_, i) => <circle key={i} cx={r01(i, 101) * 1080} cy={r01(i, 102) * 1920} r={2 + r01(i, 103) * 4} fill="#2E3038" />)}<path d="M-300 1100 L1380 900" stroke="#C8C4B0" strokeWidth={26} opacity={0.5} strokeDasharray="160 120" />
        {vach(26).map((_, i) => { const t0 = (i % 9) * 6, t = Math.min(1, Math.max(0, (f - t0) / 22)); return <DinhNam key={i} x={300 + r01(i, 104) * 600 + t * (r01(i, 105) - 0.5) * 200} y={420 + t * (700 + r01(i, 106) * 600)} s={1.3} r={r01(i, 107) * 360 + t * 200} lap={t >= 1 ? 0.5 + 0.5 * Math.sin(f / 4 + i) : 0} />; })}
        <BanTay x={520} y={330} s={1.3} r={180} da="#C48A62" ao="#6A5A44" /><Quang x={540} y={1300} r={700} k={0.2} c="#FFB060" /><Oi k={0.55} /></g>}
      {/* 4d · điện thoại trên bàn tay đen dầu: tin nhắn của con gái học dưới Hà Nội */}
      {has("dt") && <g><MatBan /><BanTay x={560} y={1500} s={1.5} r={0} /><DienThoai x={560} y={1050} s={1.35} r={-3}>
        <rect width={300} height={54} fill="#2A6AB8" /><text x={20} y={36} fontFamily={FONT} fontWeight={700} fontSize={22} fill="#FFF">‹  Con gái</text>
        <rect x={16} y={86} width={200} height={70} rx={16} fill="#E8ECF0" /><text x={30} y={118} fontFamily={FONT} fontSize={18} fill="#2A2A30">Bố ơi con đến hạn</text><text x={30} y={142} fontFamily={FONT} fontSize={18} fill="#2A2A30">đóng học phí rồi ạ</text>
        <rect x={16} y={170} width={220} height={70} rx={16} fill="#E8ECF0" /><text x={30} y={202} fontFamily={FONT} fontSize={18} fill="#2A2A30">Kỳ này 9.800.000đ</text><text x={30} y={226} fontFamily={FONT} fontSize={18} fill="#2A2A30">hạn cuối tháng ạ</text>
        <rect x={120} y={270} width={164} height={44} rx={16} fill="#2A6AB8" /><text x={136} y={299} fontFamily={FONT} fontSize={18} fill="#FFF">Ừ, để bố lo</text>
        <rect y={530} width={300} height={50} fill="#F0F2F4" /><rect x={14} y={540} width={230} height={30} rx={15} fill="#FFF" stroke="#C8CCD4" strokeWidth={2} /></DienThoai><Oi k={0.35} /></g>}
      {/* 6 · vỏ bao thuốc mở phẳng mặt trắng: bút bi vẽ con đường, khúc cua, ô vuông miếu, mấy dấu nhân trước miếu; tay thầy cầm bút */}
      {has("bao") && <g><MatBan /><g transform="translate(540 960) rotate(-6)"><rect x={-330} y={-230} width={660} height={460} fill="#F4F2EC" stroke={L} strokeWidth={6} /><path d="M-330 -230 L-290 -270 H290 L330 -230" fill="#C83A2A" stroke={L} strokeWidth={5} /><path d="M-330 -120 H330" stroke="#E0DCD0" strokeWidth={3} />
        <path d="M-280 160 Q-120 140 -60 40 Q0 -60 160 -90 Q260 -110 300 -180" stroke="#1E3A8A" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-260 210 Q-90 190 -10 80 Q60 -20 200 -40 Q280 -50 310 -110" stroke="#1E3A8A" strokeWidth={8} fill="none" strokeLinecap="round" />
        <rect x={100} y={30} width={80} height={70} fill="none" stroke="#1E3A8A" strokeWidth={7} /><path d="M100 30 L140 0 L180 30" stroke="#1E3A8A" strokeWidth={7} fill="none" />
        {[[-30, 20], [0, -10], [30, -30], [-10, 50], [60, -50]].map(([x, y], i) => f > 10 + i * 14 ? <path key={i} d={`M${x - 14} ${y - 14} L${x + 14} ${y + 14} M${x + 14} ${y - 14} L${x - 14} ${y + 14}`} stroke="#C8241E" strokeWidth={7} strokeLinecap="round" /> : null)}
        <path d="M-200 -60 h60 v-30" stroke="#1E3A8A" strokeWidth={6} fill="none" /><text x={-250} y={-100} fontFamily={FONT} fontWeight={700} fontSize={34} fill="#1E3A8A">tiệm</text><text x={110} y={140} fontFamily={FONT} fontWeight={700} fontSize={34} fill="#1E3A8A">miếu</text></g>
        <g transform={`translate(${720 + Math.sin(f / 5) * 10} ${980}) rotate(30)`}><path d="M0 0 L-12 -340 H12Z" fill="#E8E8EE" stroke={L} strokeWidth={4} /><path d="M-12 -340 H12 V-380 H-12Z" fill="#2A5ABA" stroke={L} strokeWidth={4} /></g><BanTay x={800} y={1100} s={1.2} r={-150} da="#D8A882" ao="#2E3A4A" /><Oi k={0.35} /></g>}
      {/* 7c · viên gạch vồ hoa chanh chặn cánh cửa tôn của tiệm */}
      {has("gach") && <g><Nen c={["#3A342E", "#4A443C", "#2A2622"]} y={2000} /><path d="M-300 -300 H560 V1500 H-300Z" fill="#7A6A5A" stroke={L} strokeWidth={10} />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 72} -300 V1500`} stroke="#5A4A3A" strokeWidth={10} />)}<path d="M-300 1400 H1380 V2300 H-300Z" fill="#5A564E" /><GachVo x={560} y={1380} s={2.2} r={-2} /><Quang x={760} y={1200} r={500} k={0.35} c="#FFE8C0" /><Oi k={0.4} /></g>}
      {/* 10c · mẩu giấy lịch xé ghi số điện thoại bà Mến, trong lòng bàn tay đen dầu */}
      {has("so") && <g><MatBan /><BanTay x={540} y={1300} s={1.8} r={0} /><g transform="translate(540 1100) rotate(-8)"><rect x={-230} y={-130} width={460} height={260} fill="#F6F0DE" stroke={L} strokeWidth={5} /><path d="M-230 -130 h460 v20 h-460Z" fill="#C8282E" /><text x={-190} y={-40} fontFamily={FONT} fontWeight={600} fontStyle="italic" fontSize={44} fill="#1E3A8A">Bà Mến · sông Đáy</text><text x={-190} y={50} fontFamily={FONT} fontWeight={600} fontStyle="italic" fontSize={50} fill="#1E3A8A">0912 ••• •••</text></g><Oi k={0.35} /></g>}
      {/* 16c · sổ chia tiền của thầy: cột mâm lễ, cột chia, dòng có tên Đôn tô vàng; ngón tay thầy gõ vào */}
      {has("chia") && <g><MatBan toi /><Quang x={540} y={900} r={700} k={0.4} c="#FF5A4A" /><SoMo x={540} y={980} s={2.2} r={-3} ten={2} dong={["SỔ CHIA LỄ", "Mâm 500: thầy 250", "Tiệm Đôn: 150", "Thà: 100", "Giải năm: 5.000.000", "", "", "", "", "Tháng 11: 84 mâm", "Tháng 12: 97 mâm", "Đôn đã nhận", "12.600.000"]} /><BanTay x={760} y={1260} s={1.1} r={-30} da="#D8A882" ao="#2E3A4A" /><Oi k={0.5} /></g>}
      {/* 26b · sổ vá xe của Đôn: ngày, biển số, vá mấy bánh; điện thoại bên cạnh đang gọi */}
      {has("vaXe") && <g><MatBan /><SoMo x={560} y={900} s={1.9} r={2} ten={1} dong={["SỔ VÁ XE", "12/11  24C-xxx  2 bánh", "13/11  20H-xxx  1 bánh", "13/11  29LD-xxx  2 bánh", "14/11  24C-xxx  1 bánh", "15/11  22B-xxx  2 bánh", "16/11  97C-xxx  1 bánh", "17/11  24H-xxx  2 bánh", "18/11  20C-xxx  1 bánh"]} /><BanTay x={260} y={1560} s={1.0} r={20} /><DienThoai x={820} y={1560} s={0.75} r={8}><rect width={300} height={580} fill="#1E2A3A" /><circle cx={150} cy={160} r={60} fill="#3A4A5A" /><text x={150} y={270} fontFamily={FONT} fontWeight={700} fontSize={26} fill="#FFF" textAnchor="middle">Đang gọi…</text><text x={150} y={310} fontFamily={FONT} fontSize={22} fill="#C8D0DA" textAnchor="middle">24C-xxx</text><circle cx={150} cy={480} r={36} fill="#E8302A" /></DienThoai><Oi k={0.35} /></g>}
      <g id={`${id}x`} />
    </g>
  );
};

export const XUA_BG: Record<string, BgTap> = {
  khucCuaXua: {
    label: "Hồi tưởng năm 1997 (ngả vàng nâu): công trường mở đường đèo, đường đất đỏ, máy ủi vàng, ngôi đền nhỏ lợp ngói rêu, tường gạch vồ, ở bãi bằng khúc cua; người vẽ sẵn",
    outdoor: true,
    variants: { cong: "máy ủi tiến vào đền", chan: "bà cụ dang tay chắn cửa đền, hai người khiêng ra", cabin: "người lái trong ca bin", boi: "đêm trăng bới gạch vụn nhấc bát hương", dung: "sáng dựng lán tôn VÁ XE", biet: "đêm, bà đứng quán nhìn lên người đặt bát hương ở gốc cây" },
    render: (v) => <Xua variant={v} />,
  },
  khucCuaCan: {
    label: "Ảnh cận tập Khúc cua Cô quở: đinh rải trên nhựa, điện thoại tin nhắn con gái, vỏ bao thuốc vẽ sơ đồ, gạch vồ chặn cửa, mẩu giấy số điện thoại, sổ chia tiền lễ, sổ vá xe",
    variants: { rai: "đêm, tay vãi đinh xuống nhựa đường", dt: "điện thoại tin nhắn học phí", bao: "vỏ bao thuốc vẽ đường, miếu, dấu nhân", gach: "gạch vồ hoa chanh chặn cửa tôn", so: "mẩu giấy số điện thoại bà Mến", chia: "sổ chia tiền lễ có tên Đôn", vaXe: "sổ vá xe ghi biển số, điện thoại đang gọi" },
    render: (v) => <Can variant={v} />,
  },
};
export { Chu, useNoi };
