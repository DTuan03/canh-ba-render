import React from "react";
import { useCurrentFrame } from "remotion";
import { Chu, DaiToi, FONT, Nen, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { KIM, L, useUid, vach } from "./TrungTangNguoi";

/* Đồ vật dùng chung tập "Bố tôi mất giờ xấu, thầy phán trùng tang, đòi tám mươi triệu trấn" (trung-tang). Gốc tọa độ ghi ở từng món.
 * QUAN TÀI phủ vải đỏ viền kim tuyến kê trên hai mễ gỗ · HÒM LẠNH inox (máy nén, bảng số đỏ, khăn trắng phủ nắp, không thấy người bên trong)
 * LINH SÀNG: bàn phủ khăn trắng, ẢNH THỜ ông cụ gầy cười hiền (khung gỗ, nơ đen), bát hương, đôi nến, bát cơm quả trứng đôi đũa
 * GHẾ MÂY cũ của bố (lưng cong, tay vịn, nan đan): quay mặt hoặc quay lưng; sương đọng trên mặt ghế, chỗ ngồi khô
 * TỜ GIẤY KẺ Ô viết tay của thầy · ĐINH GỖ ĐÀO quấn chỉ đỏ · BÙA VÀNG · HÌNH NHÂN GIẤY · ĐIỆN THOẠI cũ của mẹ (vỏ nứt góc)
 * Bảng màu tập: tường vôi xanh ngọc nhạt, cửa gỗ sơn xanh lá sẫm, vải phủ đỏ, khăn tang trắng; đêm đèn tuýp trắng xanh đối đèn thờ đỏ; trưa hầu nắng vàng qua rạp bạt trắng viền tím. */
export { Chu, DaiToi, FONT, Nen, Oi, Quang, R, r01, Troi, useHas };
export const TUONG = "#BCD8CC", TUONG_D = "#8AB0A2", CUA = "#2E5A3A", CUA_D = "#1E3E28", GACH = "#B4563E", GACH_D = "#8E3E2A", DO_PHU = "#B01E22", DO_PHU_D = "#6E0E12";
const BV = "Be Vietnam Pro, sans-serif";

/** bóng tối đè cả khung (cảnh đêm), không dùng filter */
export const Toi: React.FC<{ k?: number; c?: string }> = ({ k = 0.4, c = "#0A0816" }) => <rect x={-400} y={-400} width={1880} height={2800} fill={c} opacity={k} />;

/* ---------- quan tài, hòm lạnh, linh sàng ---------- */
/** quan tài nhìn ngang phủ vải đỏ kim tuyến, kê trên hai mễ gỗ. gốc = giữa đáy chân mễ; dài 680·s */
export const QuanTai: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={380} ry={18} fill="#000" opacity={0.25} />
    {[-250, 250].map((c) => <g key={c}><path d={`M${c - 50} 0 L${c - 30} -150 M${c + 50} 0 L${c + 30} -150`} stroke={L} strokeWidth={22} /><path d={`M${c - 50} 0 L${c - 30} -150 M${c + 50} 0 L${c + 30} -150`} stroke="#6A4224" strokeWidth={15} /><rect x={c - 60} y={-170} width={120} height={22} fill="#7A4E2A" stroke={L} strokeWidth={5} /></g>)}
    <path d="M-340 -160 L-330 -330 Q-200 -372 0 -376 Q200 -372 330 -330 L340 -160Z" fill="#5A3018" stroke={L} strokeWidth={7} />
    <path d="M-352 -168 L-340 -340 Q-200 -386 0 -390 Q200 -386 340 -340 L352 -168 Q0 -150 -352 -168Z" fill={toi ? "#7A1216" : DO_PHU} stroke={L} strokeWidth={7} />
    <path d="M-346 -190 Q0 -172 346 -190" stroke={KIM} strokeWidth={10} fill="none" /><path d="M-338 -322 Q-200 -366 0 -370 Q200 -366 338 -322" stroke={KIM} strokeWidth={8} fill="none" />
    {vach(7).map((_, i) => <g key={i} transform={`translate(${-270 + i * 90} -260)`}><path d="M-22 0 Q0 -26 22 0 Q0 26 -22 0Z" fill="none" stroke={KIM} strokeWidth={4} /><circle r={5} fill={KIM} /></g>)}
    {vach(26).map((_, i) => <path key={i} d={`M${-344 + i * 26.5} ${-176 + Math.sin(i / 3) * 2} v20`} stroke={KIM} strokeWidth={4} />)}
    {!toi && <path d="M-300 -350 Q-100 -382 120 -378" stroke="#FFF" strokeWidth={8} opacity={0.22} fill="none" strokeLinecap="round" />}
  </g>
);
/** hòm lạnh inox nhìn chéo: nắp cong, khăn trắng phủ, máy nén một đầu có bảng số đỏ. gốc = giữa đáy; dài 640·s */
export const HomLanh: React.FC<{ x: number; y: number; s?: number; toi?: boolean; flip?: boolean }> = ({ x, y, s = 1, toi, flip }) => {
  const f = useCurrentFrame(), id = useUid();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      <defs><linearGradient id={`${id}i`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={toi ? "#B8C4D0" : "#E8EEF2"} /><stop offset="0.5" stopColor={toi ? "#7A8896" : "#A8B4BE"} /><stop offset="1" stopColor={toi ? "#4A5662" : "#6A7682"} /></linearGradient></defs>
      <ellipse cx={0} cy={6} rx={360} ry={20} fill="#000" opacity={0.28} />
      {[-280, -100, 100, 280].map((c) => <g key={c}><rect x={c - 8} y={-60} width={16} height={60} fill="#4A4E54" stroke={L} strokeWidth={3} /><circle cx={c} cy={-4} r={9} fill="#2A2C30" /></g>)}
      <path d="M-330 -60 V-250 H330 V-60Z" fill={`url(#${id}i)`} stroke={L} strokeWidth={6} />
      {vach(5).map((_, i) => <path key={i} d={`M${-300 + i * 120} -230 V-80`} stroke="#FFF" strokeOpacity={0.25} strokeWidth={6} />)}
      <path d="M-340 -250 Q-330 -320 -240 -330 H240 Q330 -320 340 -250Z" fill={`url(#${id}i)`} stroke={L} strokeWidth={6} />
      {/* khăn trắng phủ nắp, rủ hai bên */}
      <path d="M-240 -326 Q-40 -350 200 -330 L230 -250 Q240 -190 210 -150 Q0 -170 -210 -152 Q-250 -200 -240 -326Z" fill="#F6F4EE" stroke={L} strokeWidth={4} />
      <path d="M-180 -320 Q-170 -230 -190 -160 M-40 -334 Q-30 -240 -50 -166 M110 -330 Q120 -240 100 -162" stroke="#D8D2C6" strokeWidth={4} fill="none" />
      {/* máy nén đầu phải: lưới tản nhiệt, bảng số đỏ */}
      <rect x={250} y={-240} width={70} height={160} fill="#5A646E" stroke={L} strokeWidth={4} />{vach(8).map((_, i) => <path key={i} d={`M258 ${-226 + i * 16} H312`} stroke="#2A3036" strokeWidth={4} />)}
      <rect x={262} y={-300} width={54} height={28} rx={4} fill="#1A1416" stroke={L} strokeWidth={3} /><Chu x={289} y={-279} s={20} c={Math.floor(f / 45) % 2 ? "#FF4A3A" : "#FF6A4A"} a="middle" b={800}>-8°C</Chu>
      {toi && <Quang x={289} y={-286} r={60} k={0.5} c="#FF3A2A" />}
    </g>
  );
};
/** ảnh thờ ông cụ gầy cười hiền: khung gỗ chạm, nơ đen góc. gốc = giữa đáy khung; rộng 200·s */
export const AnhBo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-30 0 L-60 30 M30 0 L60 30" stroke="#4A2A14" strokeWidth={8} />
    <rect x={-100} y={-260} width={200} height={260} fill="#6A3A1C" stroke={L} strokeWidth={6} /><rect x={-82} y={-242} width={164} height={224} fill="#D8D4CC" stroke="#C8A050" strokeWidth={4} />
    <rect x={-80} y={-240} width={160} height={220} fill="#9AA6AE" />
    <g transform="translate(0 -128)">
      <path d="M-62 112 Q-60 52 0 46 Q60 52 62 112Z" fill="#3E3C44" stroke={L} strokeWidth={3} /><path d="M-16 50 L0 74 L16 50" fill="#F4F2EC" stroke={L} strokeWidth={2} />
      <rect x={-10} y={30} width={20} height={20} fill="#D2A47E" stroke={L} strokeWidth={2.4} />
      <ellipse cx={0} cy={-6} rx={38} ry={44} fill="#D6A880" stroke={L} strokeWidth={3} />
      <path d="M-38 -14 Q-40 -52 0 -54 Q40 -52 38 -14 Q30 -40 0 -40 Q-30 -40 -38 -14Z" fill="#E8E6E0" stroke={L} strokeWidth={2.6} />
      <ellipse cx={-40} cy={-2} rx={6} ry={10} fill="#D6A880" stroke={L} strokeWidth={2.4} /><ellipse cx={40} cy={-2} rx={6} ry={10} fill="#D6A880" stroke={L} strokeWidth={2.4} />
      <path d="M-20 -12 Q-14 -18 -8 -12 M8 -12 Q14 -18 20 -12" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M-14 16 Q0 26 14 16" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /><path d="M-26 0 l-6 -2 M26 0 l6 -2 M-18 26 Q-20 30 -16 34 M18 26 Q20 30 16 34" stroke={L} strokeWidth={1.8} opacity={0.5} fill="none" />
    </g>
    <path d="M60 -260 L100 -260 L100 -220Z" fill="#141216" /><path d="M78 -248 l-14 -14 M78 -248 l14 -6 M78 -248 l-4 14" stroke="#141216" strokeWidth={6} strokeLinecap="round" />
  </g>
);
/** tờ giấy kẻ ô học sinh, chữ viết tay của thầy. gốc = tâm; 300×400·s. dong: các dòng chữ; gio: dòng giờ mất (có thể khoanh) */
export const GiayKeO: React.FC<{ x: number; y: number; s?: number; r?: number; dong?: string[]; gio?: string; khoanh?: boolean; mo?: number; mau?: string }> = ({ x, y, s = 1, r = 0, dong = ["Trùng tang liên táng", "ba người đi theo", "trấn 80 triệu"], gio = "giờ Sửu", khoanh, mo = 1, mau = "#F6F2E6" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-146} y={-196} width={300} height={400} fill="#000" opacity={0.25} transform="translate(8 8)" />
    <path d="M-150 -200 H150 V200 H-150Z" fill={mau} stroke="#8A8478" strokeWidth={3} />
    {vach(19).map((_, i) => <path key={i} d={`M-150 ${-180 + i * 20} H150`} stroke="#9AB0D8" strokeWidth={i % 4 === 0 ? 1.8 : 0.9} opacity={0.8} />)}
    {vach(14).map((_, i) => <path key={`d${i}`} d={`M${-130 + i * 20} -200 V200`} stroke="#9AB0D8" strokeWidth={0.8} opacity={0.5} />)}
    <path d="M-110 -200 V200" stroke="#E07070" strokeWidth={2} />{vach(6).map((_, i) => <circle key={i} cx={-132} cy={-160 + i * 64} r={6} fill="#DDD6C6" stroke="#8A8478" strokeWidth={1.4} />)}
    <g opacity={mo}>
      {dong.map((t, i) => { const fs = i === 0 ? 30 : 27, dai = t.length * fs * 0.52 > 236; return <text key={i} x={-96} y={-130 + i * 54} fontFamily={BV} fontWeight={600} fontSize={fs} fill="#1E2A6A" fontStyle="italic" transform={`rotate(-1.5 -96 ${-130 + i * 54})`} {...(dai ? { textLength: 236, lengthAdjust: "spacingAndGlyphs" as const } : {})}>{t}</text>; })}
      <text x={-96} y={-130 + dong.length * 54 + 20} fontFamily={BV} fontWeight={700} fontSize={32} fill="#1E2A6A" fontStyle="italic">{gio}</text>
      {khoanh && <ellipse cx={-30} cy={-130 + dong.length * 54 + 9} rx={88} ry={30} fill="none" stroke="#D82A2A" strokeWidth={5} transform={`rotate(-4 -30 ${-130 + dong.length * 54 + 9})`} />}
      <path d="M40 170 Q60 150 80 170 Q100 190 120 160" stroke="#1E2A6A" strokeWidth={3} fill="none" />
    </g>
  </g>
);
/** đinh gỗ đào quấn chỉ đỏ: gốc = mũi đinh, dài 150·s, nằm theo góc r */
export const DinhDao: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 0 L-10 -40 V-150 H10 V-40Z" fill="#C88A5A" stroke={L} strokeWidth={3} /><rect x={-14} y={-162} width={28} height={16} rx={4} fill="#A86A3A" stroke={L} strokeWidth={3} />
    {vach(6).map((_, i) => <path key={i} d={`M-11 ${-128 + i * 8} L11 ${-122 + i * 8}`} stroke="#D82424" strokeWidth={3.4} />)}<path d="M8 -84 Q24 -70 18 -50" stroke="#D82424" strokeWidth={2.4} fill="none" />
  </g>
);
/** lá bùa giấy vàng chữ đỏ ngoằn ngoèo (không chữ Hán, chỉ nét). gốc = tâm */
export const Bua: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-50} y={-110} width={100} height={220} fill="#F2CE4A" stroke="#8A6A1A" strokeWidth={3} /><rect x={-42} y={-102} width={84} height={204} fill="none" stroke="#C8281E" strokeWidth={2.4} />
    <path d="M0 -90 V-60 M-20 -70 H20 M-24 -40 Q0 -54 24 -40 Q0 -20 -24 -10 Q0 4 24 14 M0 20 V80 M-22 40 Q0 30 22 44 M-18 66 Q0 90 18 66" stroke="#C8281E" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cy={92} r={8} fill="none" stroke="#C8281E" strokeWidth={3} /></g>
);
/** hình nhân giấy đứng: áo giấy màu, mặt vẽ mực đơn giản, cắm que tre. gốc = chân que, cao 300·s */
export const HinhNhan: React.FC<{ x: number; y: number; s?: number; ao?: string; r?: number }> = ({ x, y, s = 1, ao = "#3A6AB8", r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(f / 30 + x) * 1.2}) scale(${s})`} strokeLinejoin="round">
      <path d="M0 0 V-60" stroke="#B8A070" strokeWidth={6} />
      <path d="M-50 -60 L-40 -200 Q0 -214 40 -200 L50 -60Z" fill={ao} stroke={L} strokeWidth={4} /><path d="M-40 -200 L-76 -120 L-62 -112 L-34 -160 M40 -200 L76 -120 L62 -112 L34 -160" fill={ao} stroke={L} strokeWidth={4} />
      <path d="M-14 -204 L0 -180 L14 -204" stroke="#F2E2A0" strokeWidth={4} fill="none" /><path d="M-46 -110 H46" stroke="#F2C84A" strokeWidth={5} />
      <circle cy={-240} r={36} fill="#F6EEDC" stroke={L} strokeWidth={4} /><path d="M-36 -248 Q-34 -282 0 -282 Q34 -282 36 -248 Q20 -266 0 -266 Q-20 -266 -36 -248Z" fill="#1E1A20" />
      <path d="M-14 -240 h8 M6 -240 h8" stroke={L} strokeWidth={3} strokeLinecap="round" /><path d="M-6 -222 h12" stroke="#C83A3A" strokeWidth={3} strokeLinecap="round" /><circle cx={-20} cy={-228} r={5} fill="#F2A0A0" opacity={0.6} /><circle cx={20} cy={-228} r={5} fill="#F2A0A0" opacity={0.6} />
    </g>
  );
};
/** mâm đồng đồ trấn: bảy đinh đào, lá bùa, ba hình nhân nằm. gốc = tâm mâm; rộng 460·s (nhìn chếch từ trên) */
export const MamTran: React.FC<{ x: number; y: number; s?: number; bot?: boolean; hinh?: boolean }> = ({ x, y, s = 1, bot, hinh = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={14} rx={240} ry={70} fill="#000" opacity={0.25} /><ellipse cx={0} cy={0} rx={230} ry={64} fill="#B8862A" stroke={L} strokeWidth={5} /><ellipse cx={0} cy={-6} rx={200} ry={50} fill="#D8A848" stroke="#8A5A1A" strokeWidth={3} />
    {hinh && [-120, -60, 0].map((c, i) => <g key={c} transform={`translate(${c - 20} -14) rotate(-80) scale(0.22)`}><HinhNhan x={0} y={0} ao={["#3A6AB8", "#C83A3A", "#3A8A4A"][i]} /></g>)}
    <Bua x={110} y={-14} s={0.36} r={78} />
    {vach(bot ? 6 : 7).map((_, i) => <DinhDao key={i} x={-150 + i * 46} y={26 - (i % 2) * 6} s={0.42} r={-72} />)}
  </g>
);
/** ghế mây cũ: nhìn chính diện hoặc từ sau (lung). gốc = giữa đáy chân; cao ~420·s. suong: hạt sương đọng (0..1); kho: chỗ ngồi khô */
export const GheMay: React.FC<{ x: number; y: number; s?: number; lung?: boolean; suong?: number; kho?: boolean; toi?: boolean; r?: number }> = ({ x, y, s = 1, lung, suong = 0, kho, toi, r = 0 }) => {
  const M = toi ? "#8A7450" : "#C8A468", MD = toi ? "#5A4A32" : "#8E6E3E", MS = toi ? "#A8925E" : "#E6C88A";
  const nan = (d: string, k: number) => <path d={d} stroke={MD} strokeWidth={k} fill="none" opacity={0.8} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={4} rx={190} ry={18} fill="#000" opacity={0.25} />
      {/* chân cong */}{[-130, 130].map((c) => <path key={c} d={`M${c} 0 Q${c * 0.9} -80 ${c * 1.05} -170`} stroke={L} strokeWidth={22} fill="none" />)}{[-130, 130].map((c) => <path key={`m${c}`} d={`M${c} 0 Q${c * 0.9} -80 ${c * 1.05} -170`} stroke={M} strokeWidth={14} fill="none" />)}
      {lung ? <g>
        {/* lưng ghế nhìn từ sau: tấm đan cong, viền cuộn */}
        <path d="M-150 -170 Q-170 -380 0 -420 Q170 -380 150 -170Z" fill={M} stroke={L} strokeWidth={7} />
        {vach(9).map((_, i) => nan(`M${-140 + i * 35} -180 Q${-150 + i * 37} -300 ${-100 + i * 25} -390`, 3))}{vach(8).map((_, i) => nan(`M-150 ${-200 - i * 26} Q0 ${-216 - i * 26} 150 ${-200 - i * 26}`, 2.4))}
        <path d="M-150 -170 Q-170 -380 0 -420 Q170 -380 150 -170" stroke={MS} strokeWidth={6} fill="none" />
        {[-176, 176].map((c) => <path key={c} d={`M${c} -170 Q${c * 1.05} -230 ${c * 0.85} -250`} stroke={L} strokeWidth={20} fill="none" />)}{[-176, 176].map((c) => <path key={`v${c}`} d={`M${c} -170 Q${c * 1.05} -230 ${c * 0.85} -250`} stroke={M} strokeWidth={12} fill="none" />)}
      </g> : <g>
        {/* lưng ghế (sau), tay vịn, mặt ngồi */}
        <path d="M-140 -210 Q-160 -390 0 -420 Q160 -390 140 -210Z" fill={MD} stroke={L} strokeWidth={7} />
        {vach(8).map((_, i) => nan(`M-140 ${-230 - i * 22} Q0 ${-246 - i * 22} 140 ${-230 - i * 22}`, 2.4))}{vach(9).map((_, i) => <path key={i} d={`M${-128 + i * 32} -220 Q${-136 + i * 34} -320 ${-92 + i * 23} -398`} stroke={M} strokeWidth={4} fill="none" opacity={0.7} />)}
        <path d="M-170 -150 Q0 -120 170 -150 L150 -220 Q0 -244 -150 -220Z" fill={M} stroke={L} strokeWidth={7} />
        {vach(7).map((_, i) => nan(`M${-150 + i * 50} -224 L${-166 + i * 55} -148`, 2.6))}{vach(4).map((_, i) => nan(`M-158 ${-212 + i * 18} Q0 ${-234 + i * 26} 158 ${-212 + i * 18}`, 2))}
        {[-1, 1].map((q) => <g key={q}><path d={`M${q * 150} -220 Q${q * 196} -250 ${q * 186} -300 Q${q * 170} -320 ${q * 140} -300`} stroke={L} strokeWidth={22} fill="none" /><path d={`M${q * 150} -220 Q${q * 196} -250 ${q * 186} -300 Q${q * 170} -320 ${q * 140} -300`} stroke={MS} strokeWidth={13} fill="none" /></g>)}
        <path d="M-170 -150 Q0 -120 170 -150" stroke={MS} strokeWidth={8} fill="none" />
        {/* sương: mặt ghế ướt sẫm, hạt nước lấp lánh; chỗ ngồi khô là khoảng sáng giữa */}
        {suong > 0 && <g opacity={suong}>
          <path d="M-170 -150 Q0 -120 170 -150 L150 -220 Q0 -244 -150 -220Z" fill="#2A3A4A" opacity={0.42} /><path d="M-140 -210 Q-160 -390 0 -420 Q160 -390 140 -210Z" fill="#2A3A4A" opacity={0.32} />
          {kho && <ellipse cx={0} cy={-184} rx={92} ry={26} fill={MS} opacity={0.95} />}
          {vach(46).map((_, i) => { const a = r01(i, 3), b = r01(i, 4), px = -150 + a * 300, py = b < 0.5 ? -150 - b * 140 : -230 - (b - 0.5) * 360; const ngoai = !kho || Math.hypot((px) / 92, (py + 184) / 26) > 1.1; return ngoai ? <g key={i}><circle cx={px} cy={py} r={3 + r01(i, 5) * 3} fill="#E8F4FF" opacity={0.85} /><circle cx={px - 1} cy={py - 1} r={1.2} fill="#FFF" /></g> : null; })}
        </g>}
      </g>}
    </g>
  );
};
/** điện thoại cũ của mẹ (vỏ đen, nứt góc màn): gốc = tâm; 300×600·s. children vẽ trong màn hình (hệ tọa độ màn -130..130, -250..250) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; nut?: boolean; nen?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, nut = true, nen = "#F4F6FA", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-150} y={-300} width={300} height={600} rx={36} fill="#1E1E24" stroke={L} strokeWidth={6} /><rect x={-150} y={-300} width={300} height={600} rx={36} fill="none" stroke="#4A4A54" strokeWidth={3} />
    <rect x={-132} y={-262} width={264} height={524} rx={8} fill={nen} /><g>{children}</g>
    <circle cx={0} cy={-282} r={5} fill="#3A3A44" />{nut && <path d="M96 -262 L132 -210 M110 -262 L132 -232 M100 -236 L120 -246" stroke="#FFF" strokeWidth={2} opacity={0.75} />}
  </g>
);
/** dòng nhật ký cuộc gọi trong máy mẹ: tên, giờ, thời lượng (trong màn DienThoai) */
export const DongGoi: React.FC<{ y: number; ten: string; gio: string; dai: string; dam?: boolean; nho?: boolean }> = ({ y, ten, gio, dai, dam, nho }) => (
  <g>{dam && <rect x={-126} y={y - 40} width={252} height={76} fill="#FFF2C8" />}<circle cx={-96} cy={y - 2} r={20} fill={nho ? "#E85A4A" : "#4AA86A"} /><path d={nho ? `M-104 ${y - 8} L-88 ${y + 6} M-88 ${y - 8} L-104 ${y + 6}` : `M-104 ${y + 6} L-88 ${y - 10} M-88 ${y - 10} h-8 M-88 ${y - 10} v8`} stroke="#FFF" strokeWidth={3} fill="none" />
    <Chu x={-66} y={y - 6} s={22} b={dam ? 800 : 600} c="#1A1E2A">{ten}</Chu><Chu x={-66} y={y + 20} s={14} b={500} c="#5A6070">{dai}</Chu><Chu x={124} y={y - 6} s={dam ? 22 : 15} b={dam ? 800 : 500} c="#1A1E2A" a="end">{gio}</Chu><path d={`M-126 ${y + 38} H126`} stroke="#DDE0E6" strokeWidth={2} /></g>
);
/** rạp bạt trắng viền tím, cột sắt: phủ ngang khung ở độ cao y (mép dưới bạt) */
export const Rap: React.FC<{ y: number; toi?: boolean; nang?: boolean }> = ({ y, toi, nang }) => (
  <g strokeLinejoin="round">
    <path d={`M-300 ${y - 260} H1380 V${y} H-300Z`} fill={toi ? "#7A7E8E" : "#F2F0EA"} stroke={L} strokeWidth={6} />
    {vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 150} ${y - 260} Q${-225 + i * 150} ${y - 230} ${-150 + i * 150} ${y - 260}`} stroke="#000" strokeOpacity={0.08} strokeWidth={10} fill="none" />)}
    <path d={`M-300 ${y} ${vach(18).map((_, i) => `Q${-260 + i * 100} ${y + 40} ${-200 + i * 100} ${y}`).join(" ")}`} fill={toi ? "#4A3A6A" : "#6A4A9A"} stroke={L} strokeWidth={5} />
    {nang && <path d={`M-300 ${y} H1380 V${y + 900} H-300Z`} fill="#FFF6D0" opacity={0.12} />}
  </g>
);
/** đèn lồng tang trắng treo cổng, sáng mờ. gốc = móc treo */
export const DenTang: React.FC<{ x: number; y: number; s?: number; sang?: number }> = ({ x, y, s = 1, sang = 0.6 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 26) * 3}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 V40" stroke={L} strokeWidth={4} />{sang > 0 && <Quang x={0} y={110} r={200} k={sang} c="#FFF2D8" />}<rect x={-28} y={36} width={56} height={14} fill="#3A3438" stroke={L} strokeWidth={3} /><path d="M-60 110 Q-62 54 0 50 Q62 54 60 110 Q62 166 0 170 Q-62 166 -60 110Z" fill="#F8F4EA" stroke={L} strokeWidth={4} />{[-36, 0, 36].map((c) => <path key={c} d={`M${c} 52 Q${c * 1.5} 110 ${c} 168`} stroke="#D8D0C0" strokeWidth={3} fill="none" />)}<rect x={-28} y={168} width={56} height={14} fill="#3A3438" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <path key={i} d={`M${-20 + i * 10} 182 v34`} stroke="#F2EEE4" strokeWidth={3} />)}</g>;
};
/** vòng hoa tang trên giá ba chân: hoa trắng, cúc vàng, dải băng tím (chữ "Kính viếng"). gốc = chân giá */
export const VongHoa: React.FC<{ x: number; y: number; s?: number; bang?: string }> = ({ x, y, s = 1, bang = "#5A3A8A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M0 -230 L-80 0 M0 -230 L80 0 M0 -230 L0 0" stroke="#3A3438" strokeWidth={8} />
    <circle cx={0} cy={-330} r={120} fill="none" stroke="#3E6A3A" strokeWidth={46} />{vach(18).map((_, i) => { const a = (i / 18) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 120} cy={-330 + Math.sin(a) * 120} r={22} fill={i % 3 === 0 ? "#F2D24A" : "#F8F6F0"} stroke={L} strokeWidth={2.4} />; })}
    <path d="M-50 -250 L-70 -120 L-46 -128 L-30 -250Z M50 -250 L70 -120 L46 -128 L30 -250Z" fill={bang} stroke={L} strokeWidth={3} /><Chu x={0} y={-322} s={24} b={700} c={bang} a="middle">Kính viếng</Chu></g>
);
/** đàn nguyệt: gốc = giữa bầu đàn; cần đàn chéo lên trái */
export const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -50 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-9} y={-300} width={18} height={250} fill="#5A2E18" stroke={L} strokeWidth={3} />{vach(8).map((_, i) => <path key={i} d={`M-12 ${-270 + i * 26} h24`} stroke="#E8D8A8" strokeWidth={3} />)}<path d="M-14 -320 H14 L10 -300 H-10Z" fill="#3A1A0E" stroke={L} strokeWidth={3} /><circle r={70} fill="#8A4A22" stroke={L} strokeWidth={5} /><circle r={52} fill="none" stroke="#5A2E18" strokeWidth={4} /><path d="M-3 -300 V40 M3 -300 V40" stroke="#F2EAD0" strokeWidth={1.6} /><rect x={-18} y={30} width={36} height={10} fill="#3A1A0E" /></g>
);
/** bát hương sứ có ba nén hương cháy (khói lượn). gốc = đáy bát */
export const BatHuong: React.FC<{ x: number; y: number; s?: number; khoi?: number }> = ({ x, y, s = 1, khoi = 0.6 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-44 0 Q-54 -50 -40 -62 H40 Q54 -50 44 0Z" fill="#E8E2D2" stroke={L} strokeWidth={3} /><path d="M-40 -40 H40" stroke="#3A6AB8" strokeWidth={4} /><ellipse cy={-62} rx={42} ry={9} fill="#B8B0A0" stroke={L} strokeWidth={2.4} />{[-10, 0, 10].map((c, i) => <g key={c}><path d={`M${c} -62 L${c + (i - 1) * 6} -150`} stroke="#C8382A" strokeWidth={3.4} /><circle cx={c + (i - 1) * 6} cy={-151} r={3.4} fill="#FF7A3A" /></g>)}<g fill="none" stroke="#F2EEE6" strokeLinecap="round" opacity={khoi}>{[0, 1].map((i) => <path key={i} strokeWidth={4 - i} d={`M0 -154 ${vach(6).map((_, k) => `Q${Math.sin(f / 20 + k + i) * 26} ${-180 - k * 36} ${Math.sin(f / 26 + k * 1.4 + i) * 16} ${-196 - k * 36}`).join(" ")}`} />)}</g></g>;
};
/** nến trắng cháy: gốc = đáy */
export const Nen1: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-104} r={90} k={0.6} c="#FFD27A" /><rect x={-9} y={-80} width={18} height={80} fill="#F6F2E6" stroke={L} strokeWidth={2.4} /><path d={`M0 ${-84} Q${-9 + Math.sin(f / 5) * 2} -100 0 -118 Q9 -100 0 -84Z`} fill="#FFB43A" /><path d="M0 -88 Q-4 -96 0 -106 Q4 -96 0 -88Z" fill="#FFF2B0" /></g>; };
/** bát cơm quả trứng, đôi đũa cắm (trước linh sàng). gốc = đáy bát */
export const BatCom: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-36 0 Q-46 -30 -40 -36 H40 Q46 -30 36 0Z" fill="#F2F0EA" stroke={L} strokeWidth={3} /><path d="M-40 -36 Q0 -74 40 -36Z" fill="#FFFFFF" stroke={L} strokeWidth={2.4} /><ellipse cx={-6} cy={-58} rx={14} ry={18} fill="#F6EEDC" stroke={L} strokeWidth={2.4} /><path d="M6 -60 L18 -120 M14 -60 L26 -118" stroke="#C89A5A" strokeWidth={4} strokeLinecap="round" /></g>;
/** linh sàng tạm: bàn phủ khăn trắng, ảnh thờ, bát hương, nến, bát cơm, đĩa quả, có thể có tờ giấy của thầy dựng trước bát hương. gốc = giữa đáy chân bàn; rộng 520·s */
export const LinhSang: React.FC<{ x: number; y: number; s?: number; giay?: boolean; toi?: boolean }> = ({ x, y, s = 1, giay, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-240 0 V-200 M240 0 V-200" stroke={L} strokeWidth={20} /><path d="M-240 0 V-200 M240 0 V-200" stroke="#5A3218" strokeWidth={13} />
    <path d="M-270 -210 H270 V-140 Q240 -120 200 -138 Q160 -118 120 -138 Q80 -118 40 -138 Q0 -118 -40 -138 Q-80 -118 -120 -138 Q-160 -118 -200 -138 Q-240 -120 -270 -140Z" fill={toi ? "#C8CCD4" : "#F6F4EE"} stroke={L} strokeWidth={5} />
    <AnhBo x={0} y={-300} s={0.9} />
    <BatHuong x={0} y={-212} s={0.7} /><Nen1 x={-170} y={-212} /><Nen1 x={170} y={-212} /><BatCom x={-90} y={-212} />
    <g transform="translate(100 -212)"><ellipse cy={0} rx={50} ry={10} fill="#E8E0D0" stroke={L} strokeWidth={2.4} /><circle cx={-18} cy={-22} r={20} fill="#F2A43A" stroke={L} strokeWidth={2.4} /><circle cx={16} cy={-22} r={20} fill="#E8D04A" stroke={L} strokeWidth={2.4} /><circle cx={0} cy={-46} r={18} fill="#7AB84A" stroke={L} strokeWidth={2.4} /></g>
    {giay && <GiayKeO x={-210} y={-300} s={0.32} r={-6} dong={["TRÙNG TANG", "LIÊN TÁNG"]} gio="" />}
  </g>
);
/** chiếu cói hoa trải nền: hình thang phối cảnh, tâm (x,y), rộng trên w1 dưới w2, cao h */
export const Chieu: React.FC<{ x: number; y: number; w1?: number; w2?: number; h?: number; toi?: boolean }> = ({ x, y, w1 = 700, w2 = 1000, h = 300, toi }) => (
  <g strokeLinejoin="round"><path d={`M${x - w1 / 2} ${y} H${x + w1 / 2} L${x + w2 / 2} ${y + h} H${x - w2 / 2}Z`} fill={toi ? "#9A8A62" : "#D8C48A"} stroke={L} strokeWidth={5} />{vach(10).map((_, i) => <path key={i} d={`M${x - w1 / 2 + (i * w1) / 10} ${y} L${x - w2 / 2 + (i * w2) / 10} ${y + h}`} stroke="#B8A26A" strokeWidth={3} />)}<path d={`M${x - w1 / 2 + 30} ${y + 30} H${x + w1 / 2 - 30} L${x + w2 / 2 - 44} ${y + h - 30} H${x - w2 / 2 + 44}Z`} fill="none" stroke="#C8382A" strokeWidth={6} opacity={0.6} /></g>
);
/** xe khách 29 chỗ nhìn chếch (đầu ngõ, hồi ức Tết): gốc = giữa đáy bánh */
export const XeKhach: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-260} y={-230} width={520} height={200} rx={30} fill="#F2F0E8" stroke={L} strokeWidth={6} /><path d="M-260 -110 H260" stroke="#2E6AB8" strokeWidth={22} /><path d="M-260 -80 H260" stroke="#E0A02A" strokeWidth={10} />{vach(5).map((_, i) => <rect key={i} x={-230 + i * 92} y={-210} width={78} height={70} rx={6} fill="#5A7A9A" stroke={L} strokeWidth={4} />)}{[-170, 170].map((c) => <g key={c}><circle cx={c} cy={-30} r={34} fill="#2A2A2E" stroke={L} strokeWidth={5} /><circle cx={c} cy={-30} r={13} fill="#9A9AA0" /></g>)}</g>
);
