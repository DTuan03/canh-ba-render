import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, FONT, Nen, Nen1, Oi, PhongBi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { DanNguyet } from "./DatGiaChung";
import { DienThoai } from "./TranVuChung";
import { XeTai } from "./QuyenTienChung";
import { XeMay } from "./MatTromChung";
import { Khoi } from "./ToSoChung";
import { CO, CO_D, DAT, DAT_D, DIEU, DIEU_D, GACH, GACH_D, GU, GU_D, HO, KEM, L, NGA, NGA_D, useUid, vach, type P2 } from "./DatVuongNguoi";

/* Đồ vật dùng chung tập "Thầy phán đất ấy vượng" (dat-vuong-tren-doi). Gốc tọa độ ghi ở từng món.
 * VIÊN GẠCH ĐẦU MÓNG: gạch đỏ đặc, tên SƠN TRẮNG trên mặt dài trước ("LÔ 7 · TIỀM"); bọc vải điều: vải lót dưới, bốn góc túm lên thắt nút trên đỉnh,
 *   mặt có tên để hở. Úp: thấy mặt gạch trơn, không chữ. · BAN ÔNG HOÀNG ở điện thầy Nhạ: ban gỗ gụ hai cấp, khám nhỏ trên cùng đặt KHĂN XẾP NGÀ và QUẠT
 *   (không tượng), yếm ban đỏ viền vàng che gầm ban; vén yếm thì thấy gạch Ông cất bên dưới. · Giấy tờ: hợp đồng ghi "HỢP ĐỒNG GÓP VỐN", sổ đỏ chụp xa,
 *   bản đồ địa chính một thửa (đất rừng sản xuất). Mọi giao diện điện thoại, máy tính tự vẽ, không logo. */
export { Chieu, Chu, DaiToi, DanNguyet, DienThoai, FONT, Khoi, Nen, Nen1, Oi, PhongBi, Quang, R, r01, Troi, useHas, XeMay, XeTai };

/** tên trên mười hai viên gạch (mười hai nhà mua đất); TEN[0] là nhà ông Tiềm, TEN[11] là nhà bà Trúc */
export const TEN = ["LÔ 7 · TIỀM", "LÔ 1 · HẢI", "LÔ 2 · BÌNH", "LÔ 5 · TÂM", "LÔ 6 · KHÁNH", "LÔ 8 · VINH", "LÔ 9 · LỢI", "LÔ 10 · HÒA", "LÔ 11 · SƠN", "LÔ 12 · THẮNG", "LÔ 13 · PHÚC", "LÔ 3, 4 · TRÚC"];

/* ---------- viên gạch ---------- */
/** gốc = giữa cạnh đáy mặt trước; mặt trước rộng 220, cao 70. boc = bọc vải điều · up = úp (mặt có tên xuống đất) · bac = vải bạc màu (cuối truyện) */
export const Gach: React.FC<{ x: number; y: number; s?: number; r?: number; ten?: string; boc?: boolean; up?: boolean; bac?: boolean; toi?: number }> = ({ x, y, s = 1, r = 0, ten = "", boc, up, bac, toi = 0 }) => {
  const v = bac ? "#B8706A" : DIEU, vd = bac ? "#8A5450" : DIEU_D, g = up ? "#A25034" : GACH;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={14} cy={6} rx={150} ry={16} fill="#000" opacity={0.25} />
    {boc && <path d="M-150 4 Q-170 -70 -120 -112 L-40 -128 Q0 -170 40 -128 L148 -104 Q178 -60 156 4Z" fill={vd} stroke={L} strokeWidth={4} />}
    <path d="M-110 -70 L-80 -98 H140 L110 -70Z" fill={up ? "#B8664A" : "#C87454"} stroke={L} strokeWidth={4} />
    <path d="M110 -70 L140 -98 V-28 L110 0Z" fill={GACH_D} stroke={L} strokeWidth={4} />
    <rect x={-110} y={-70} width={220} height={70} fill={g} stroke={L} strokeWidth={4} />
    {vach(7).map((_, i) => <circle key={i} cx={-96 + r01(i, 3) * 196} cy={-62 + r01(i, 4) * 56} r={2 + r01(i, 5) * 2.4} fill="#7A3422" opacity={0.5} />)}
    {!up && ten && <text x={0} y={-24} fontFamily={FONT} fontWeight={800} fontSize={30} fill="#FAF6EC" textAnchor="middle" textLength={Math.min(196, ten.length * 17)} lengthAdjust="spacingAndGlyphs">{ten}</text>}
    {up && <path d="M-80 -40 Q-20 -50 40 -36 M-60 -18 Q10 -26 70 -14" stroke="#7A3422" strokeWidth={3} fill="none" opacity={0.6} />}
    {boc && <g><path d="M-122 6 Q-130 -40 -112 -74 L-96 -66 Q-108 -30 -100 4Z" fill={v} stroke={L} strokeWidth={3.4} /><path d="M122 6 Q132 -36 140 -90 L150 -70 Q150 -30 140 4Z" fill={v} stroke={L} strokeWidth={3.4} />
      <path d="M-150 4 H156 L150 14 H-146Z" fill={v} stroke={L} strokeWidth={3.4} />
      <path d="M-20 -104 Q-40 -150 -6 -146 Q8 -128 0 -104 Q16 -150 40 -136 Q34 -116 14 -102Z" fill={v} stroke={L} strokeWidth={3.4} /><circle cx={4} cy={-104} r={9} fill={vd} stroke={L} strokeWidth={3} /></g>}
    {toi > 0 && <path d="M-160 14 L-130 -130 L170 -120 L170 14Z" fill="#0A0610" opacity={toi} />}
  </g>;
};
/** mảnh vải điều gấp vuông vức (nhìn chéo từ trên), gốc = tâm */
export const VaiGap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cx={6} cy={34} rx={130} ry={16} fill="#000" opacity={0.25} /><path d="M-120 20 L-70 -30 H130 L80 20Z" fill={DIEU} stroke={L} strokeWidth={4} /><path d="M-120 20 H80 V34 H-120Z" fill={DIEU_D} stroke={L} strokeWidth={4} /><path d="M80 20 L130 -30 V-16 L80 34Z" fill="#6A120E" stroke={L} strokeWidth={4} /><path d="M-95 -5 H105 M-20 -30 L-70 20" stroke="#A81C14" strokeWidth={3} /></g>;
/** mâm đồng tròn, n viên gạch bọc xếp ba hàng; gốc = tâm mâm. ten: lấy theo TEN */
export const MamGach: React.FC<{ x: number; y: number; s?: number; n?: number; bo?: number[] }> = ({ x, y, s = 1, n = 12, bo = [] }) => {
  const O: [number, number][] = []; [[-1, 4, -60], [0, 4, 0], [1, 4, 60]].forEach(([k, c, yy]) => vach(c).forEach((_, i) => O.push([(i - 1.5) * 150 + (k % 2 ? 40 : 0), yy])));
  const thu = [9, 10, 11, 8, 4, 5, 6, 7, 0, 1, 2, 3];
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={30} rx={360} ry={110} fill="#000" opacity={0.25} /><ellipse cy={10} rx={350} ry={104} fill="#A87A2A" stroke={L} strokeWidth={6} /><ellipse cy={0} rx={320} ry={88} fill="#D8A848" stroke={L} strokeWidth={4} /><ellipse cy={0} rx={300} ry={78} fill="none" stroke="#F0CC70" strokeWidth={4} />
    {thu.slice(12 - n).map((k) => (bo.includes(k) ? null : <Gach key={k} x={O[k][0]} y={O[k][1] + 30} s={0.5} ten={TEN[k]} boc />))}</g>;
};

/* ---------- ban Ông Hoàng ở điện thầy Nhạ ---------- */
/** gốc = giữa mép trước mặt ban, rộng 640·s; gầm cao 330·s xuống tới nền. gam = số viên gạch đã cất dưới gầm (yếm vén lên) · mam = mâm gạch trên ban trước bát hương · nen = nến cháy */
export const BanOng: React.FC<{ x: number; y: number; s?: number; gam?: number; mam?: number; nen?: boolean; vai?: boolean; toi?: boolean; bo?: number[] }> = ({ x, y, s = 1, gam = 0, mam = 0, nen = true, vai, toi, bo }) => {
  const f = useCurrentFrame(), ven = gam > 0 || vai;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* khám trên cùng: rèm vàng, khăn xếp ngà + quạt đặt trên giá (đồ thờ Ông Hoàng, không tượng) */}
    <g><path d="M-230 -520 H230 V-300 H-230Z" fill={GU} stroke={L} strokeWidth={7} /><path d="M-260 -540 Q0 -600 260 -540 L240 -510 H-240Z" fill="#B8301E" stroke={L} strokeWidth={6} /><path d="M-200 -500 H200 V-310 H-200Z" fill="#2A120C" />
      <path d="M-200 -500 Q-120 -440 -170 -310 H-200Z M200 -500 Q120 -440 170 -310 H200Z" fill="#D8A83A" stroke={L} strokeWidth={4} />
      <path d="M-90 -340 H90 L80 -316 H-80Z" fill="#8A4A2A" stroke={L} strokeWidth={4} />
      <g transform="translate(-10 -390) scale(0.9)"><path d="M-56 0 Q-66 -60 0 -70 Q66 -60 56 0 Q0 -16 -56 0Z" fill={NGA} stroke={L} strokeWidth={4} />{[0, 1, 2].map((i) => <path key={i} d={`M${-52 + i * 4} ${-12 - i * 16} Q0 ${-28 - i * 15} ${52 - i * 4} ${-12 - i * 16}`} stroke={NGA_D} strokeWidth={3} fill="none" />)}<circle cx={0} cy={-46} r={5} fill="#C8923A" /></g>
      <g transform="translate(70 -350) rotate(-20)"><path d="M0 0 L-44 -60 A74 74 0 0 1 44 -60Z" fill="#EFE6CC" stroke={L} strokeWidth={3} />{[-30, -10, 10, 30].map((a) => <path key={a} d={`M0 0 L${a} -68`} stroke={NGA_D} strokeWidth={2} />)}</g>
      <Quang x={0} y={-400} r={240} k={toi ? 0.5 : 0.3} c="#FFD890" /></g>
    {/* bậc giữa: hai cột đèn, bát hương đồng */}
    <path d="M-300 -300 H300 V-250 H-300Z" fill="#7A3A22" stroke={L} strokeWidth={6} />
    <path d="M-320 -250 H320 L330 0 H-330Z" fill={GU} stroke={L} strokeWidth={7} />
    <path d="M-330 -20 H330" stroke="#C8923A" strokeWidth={6} />
    {/* đồ trên mặt ban (vẽ trên mặt ban, y ~ -250) */}
    <g><path d="M-70 -250 Q-80 -330 0 -330 Q80 -330 70 -250Z" fill="#B88A3A" stroke={L} strokeWidth={5} /><path d="M-80 -336 H80" stroke={L} strokeWidth={8} />{vach(3).map((_, i) => <path key={i} d={`M${-20 + i * 20} -336 V-420`} stroke="#8A3A22" strokeWidth={4} />)}{vach(3).map((_, i) => <circle key={i} cx={-20 + i * 20} cy={-422} r={4} fill="#FF7A3A" />)}<Khoi x={0} y={-430} h={260} o={0.25} w={6} /></g>
    {[-220, 220].map((c, i) => <g key={c}><path d={`M${c - 14} -250 V-380 H${c + 14} V-250Z`} fill="#C8281E" stroke={L} strokeWidth={4} />{nen && <g><Quang x={c} y={-400} r={90} k={0.9} c="#FFB050" /><path d={`M${c} -384 Q${c - 10 + Math.sin(f / 3 + i) * 2} -404 ${c} -420 Q${c + 10} -404 ${c} -384Z`} fill="#FFD060" stroke="#E87020" strokeWidth={2} /></g>}<path d={`M${c - 30} -250 H${c + 30} L${c + 20} -236 H${c - 20}Z`} fill="#B88A3A" stroke={L} strokeWidth={3} /></g>)}
    <g><path d="M-160 -250 L-150 -300 H-110 L-100 -250Z" fill="#E8E0D0" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={-150 + (i % 3) * 20} cy={-312 - Math.floor(i / 3) * 18} r={12} fill="#F2C030" stroke={L} strokeWidth={2.4} />)}</g>
    <g><ellipse cx={130} cy={-256} rx={46} ry={10} fill="#D8C8A0" stroke={L} strokeWidth={3} />{vach(4).map((_, i) => <circle key={i} cx={112 + i * 12} cy={-268 - (i % 2) * 8} r={10} fill={["#E8A02A", "#C8302A", "#E8C84A", "#7AA84A"][i]} stroke={L} strokeWidth={2} />)}</g>
    {mam > 0 && <MamGach x={0} y={-230} s={0.52} n={mam} bo={bo} />}
    {/* gầm ban: yếm đỏ viền vàng; vén lên thì thấy gạch xếp bên trong */}
    <rect x={-310} y={0} width={620} height={330} fill="#1A0C08" stroke={L} strokeWidth={6} />
    {gam > 0 && <g>{vach(Math.min(gam, 12)).map((_, i) => { const hang = Math.floor(i / 4), cot = i % 4; return <Gach key={i} x={-180 + cot * 120 + (hang % 2) * 30} y={320 - hang * 62} s={0.5} ten={i === 0 ? TEN[0] : TEN[(i % 10) + 1]} boc toi={0.15 + hang * 0.1} />; })}<Quang x={0} y={260} r={260} k={0.25} c="#FFC080" /></g>}
    {ven ? <g><path d="M-320 0 H320 V40 Q160 70 0 46 Q-160 70 -320 40Z" fill="#B8221A" stroke={L} strokeWidth={5} /><path d="M-320 34 Q-160 64 0 40 Q160 64 320 34" stroke="#E8B83A" strokeWidth={6} fill="none" /><path d="M-320 0 Q-360 160 -330 330 H-290 Q-300 160 -270 40Z M320 0 Q360 160 330 330 H290 Q300 160 270 40Z" fill="#A81C14" stroke={L} strokeWidth={4} /></g>
      : <g><path d="M-320 0 H320 V320 Q0 340 -320 320Z" fill="#B8221A" stroke={L} strokeWidth={6} />{vach(7).map((_, i) => <path key={i} d={`M${-260 + i * 86} 20 Q${-250 + i * 86} 170 ${-262 + i * 86} 318`} stroke="#8E1812" strokeWidth={4} fill="none" />)}<path d="M-320 26 H320 M-320 300 Q0 322 320 300" stroke="#E8B83A" strokeWidth={8} fill="none" /><g transform="translate(0 150)"><circle r={46} fill="none" stroke="#E8B83A" strokeWidth={6} /><path d="M-30 0 H30 M0 -30 V30" stroke="#E8B83A" strokeWidth={6} /></g></g>}
  </g>;
};

/* ---------- ban thờ gia tiên nhà ông Tiềm (treo tường, nhỏ) ---------- */
/** gốc = giữa mép trước mặt ban, rộng 520·s. gach: "boc" = viên gạch bọc vải đặt trên ban · "vai" = chỉ còn mảnh vải gấp vuông · không có = trống */
export const BanGiaTien: React.FC<{ x: number; y: number; s?: number; gach?: "boc" | "vai"; toi?: boolean; khoi?: boolean }> = ({ x, y, s = 1, gach, toi, khoi = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-200 -560 H200 V-300 H-200Z" fill="#8A2A1E" stroke={L} strokeWidth={6} /><path d="M-200 -560 H200 V-530 H-200Z" fill="#C8923A" />
  {[-90, 90].map((c, i) => <g key={c}><rect x={c - 58} y={-500} width={116} height={150} fill="#E8DCC0" stroke={L} strokeWidth={5} /><rect x={c - 46} y={-488} width={92} height={126} fill={i ? "#9A9488" : "#8A8478"} /><circle cx={c} cy={-450} r={22} fill={i ? "#C8C0B0" : "#BEB6A6"} /><path d={`M${c - 34} -362 Q${c} -420 ${c + 34} -362Z`} fill={i ? "#5A5A62" : "#4A4A52"} /></g>)}
  <path d="M-260 -300 H260 L280 -260 H-280Z" fill="#6A3420" stroke={L} strokeWidth={6} /><path d="M-280 -260 H280 V-240 H-280Z" fill="#4A2214" stroke={L} strokeWidth={5} />
  <path d="M-260 -240 L-230 -150 H-200 L-220 -240Z M260 -240 L230 -150 H200 L220 -240Z" fill="#4A2214" stroke={L} strokeWidth={4} />
  <g><path d="M-50 -300 Q-56 -350 0 -352 Q56 -350 50 -300Z" fill="#E8E2D0" stroke={L} strokeWidth={4} /><path d="M-30 -298 Q0 -306 30 -298" stroke="#3A5A9A" strokeWidth={4} fill="none" />{[-10, 0, 10].map((c) => <path key={c} d={`M${c} -352 V-410`} stroke="#8A3A22" strokeWidth={3} />)}{khoi && <Khoi x={0} y={-410} h={220} o={0.22} w={5} />}</g>
  <g><path d="M-170 -300 L-160 -360 H-130 L-120 -300Z" fill="#E8E0D0" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M${-150 + i * 4} -360 Q${-170 + i * 10} -410 ${-160 + i * 14} -430`} stroke="#5A8A3A" strokeWidth={3} fill="none" />)}{vach(4).map((_, i) => <circle key={i} cx={-168 + i * 14} cy={-430 + (i % 2) * 12} r={9} fill="#F0C830" stroke={L} strokeWidth={2} />)}</g>
  <g><ellipse cx={150} cy={-306} rx={50} ry={10} fill="#D8C8A0" stroke={L} strokeWidth={3} />{vach(3).map((_, i) => <circle key={i} cx={128 + i * 20} cy={-320} r={13} fill={["#E8A02A", "#7AA84A", "#E8C84A"][i]} stroke={L} strokeWidth={2} />)}</g>
  <g transform="translate(230 -300)"><path d="M-10 0 V-30 H10 V0Z" fill="#E8281E" stroke={L} strokeWidth={3} />{!toi && <circle cy={-36} r={5} fill="#FF5A3A" />}</g>
  {gach === "boc" && <Gach x={70} y={-296} s={0.42} ten={TEN[0]} boc />}
  {gach === "vai" && <VaiGap x={70} y={-318} s={0.42} />}
  {toi && <Quang x={230} y={-330} r={160} k={0.7} c="#FF5A3A" />}
</g>;

/* ---------- giấy tờ ---------- */
/** tờ hợp đồng A4: gốc = tâm, cao 420·s. gap = gấp đôi (chỉ còn nửa trên) */
export const HopDong: React.FC<{ x: number; y: number; s?: number; r?: number; gap?: boolean; chi?: boolean }> = ({ x, y, s = 1, r = 0, gap, chi }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <rect x={-150} y={-210} width={300} height={gap ? 210 : 420} fill="#FBF8F0" stroke={L} strokeWidth={4} />
  <Chu x={0} y={-176} s={13} a="middle" c="#2A2A30" b={700}>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</Chu><Chu x={0} y={-160} s={11} a="middle" c="#2A2A30" b={500}>Độc lập - Tự do - Hạnh phúc</Chu>
  <Chu x={0} y={-118} s={26} a="middle" c={chi ? "#B8221A" : "#1A1A22"} b={800}>HỢP ĐỒNG GÓP VỐN</Chu>
  {chi && <rect x={-136} y={-146} width={272} height={38} rx={6} fill="none" stroke="#E83A2A" strokeWidth={4} />}
  {vach(gap ? 4 : 11).map((_, i) => <path key={i} d={`M-124 ${-82 + i * 24} H${80 + r01(i, 3) * 44}`} stroke="#8A8A96" strokeWidth={4} />)}
  {!gap && <g><Chu x={-90} y={170} s={13} a="middle" c="#3A3A44">BÊN A</Chu><Chu x={90} y={170} s={13} a="middle" c="#3A3A44">BÊN B</Chu><path d="M-120 196 q20 -20 40 0 t30 -6 M60 196 q16 -24 34 -4 t36 -8" stroke="#2A4AA8" strokeWidth={3} fill="none" /></g>}
  {gap && <path d="M-150 0 H150" stroke="#C8C4B8" strokeWidth={4} />}
</g>;
/** sổ đỏ (giấy chứng nhận) bìa đỏ hồng, gốc = tâm */
export const SoDo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-110} y={-150} width={220} height={300} rx={6} fill="#C8424A" stroke={L} strokeWidth={5} /><rect x={-96} y={-136} width={192} height={272} fill="none" stroke="#E8B850" strokeWidth={3} /><circle cy={-50} r={34} fill="none" stroke="#E8B850" strokeWidth={4} /><Chu x={0} y={30} s={13} a="middle" c="#F6E0A0" b={700}>GIẤY CHỨNG NHẬN</Chu><Chu x={0} y={50} s={11} a="middle" c="#F6E0A0" b={600}>QUYỀN SỬ DỤNG ĐẤT</Chu></g>;
/** sổ tiết kiệm bìa xanh, gốc = tâm */
export const SoTK: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-100} y={-140} width={200} height={280} rx={8} fill="#2E6A9A" stroke={L} strokeWidth={5} /><rect x={-80} y={-60} width={160} height={40} fill="#F4F2E8" /><Chu x={0} y={-33} s={17} a="middle" c="#1E4A7A" b={800}>SỔ TIẾT KIỆM</Chu><path d="M-60 60 H60 M-60 84 H40" stroke="#8AB4D8" strokeWidth={5} /></g>;
/** giấy viết tay: kieu "vay" = "GIẤY VAY TIỀN" · "ruong" = "GIẤY CHUYỂN NHƯỢNG RUỘNG"; gốc = tâm */
export const GiayTay: React.FC<{ x: number; y: number; s?: number; r?: number; kieu: "vay" | "ruong" }> = ({ x, y, s = 1, r = 0, kieu }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-130} y={-170} width={260} height={340} fill={kieu === "vay" ? "#F2EEDC" : "#FBF8F0"} stroke={L} strokeWidth={4} />{kieu === "vay" && vach(12).map((_, i) => <path key={i} d={`M-130 ${-130 + i * 26} H130`} stroke="#B8C8E0" strokeWidth={2} />)}<Chu x={0} y={-130} s={kieu === "vay" ? 22 : 16} a="middle" c={kieu === "vay" ? "#2A3A8A" : "#1A1A22"} b={800}>{kieu === "vay" ? "GIẤY VAY TIỀN" : "GIẤY CHUYỂN NHƯỢNG"}</Chu>{kieu === "ruong" && <Chu x={0} y={-108} s={16} a="middle" c="#1A1A22" b={800}>ĐẤT RUỘNG</Chu>}{vach(8).map((_, i) => <path key={i} d={`M-104 ${-80 + i * 26} q${30 + r01(i, 2) * 20} -6 ${60 + r01(i, 3) * 40} 0 t${50 + r01(i, 4) * 60} -2`} stroke={kieu === "vay" ? "#2A3A8A" : "#6A6A76"} strokeWidth={3} fill="none" />)}{kieu === "vay" && <Chu x={0} y={150} s={18} a="middle" c="#2A3A8A" b={700}>300.000.000 đ</Chu>}</g>;
/** tờ giấy đỏ dán vách, chữ vàng: "CANH HẦU ĐỘNG THỔ · 12 NHÀ" (gốc = tâm) */
export const GiayDo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-170} y={-120} width={340} height={240} fill="#C8221A" stroke={L} strokeWidth={5} /><rect x={-154} y={-104} width={308} height={208} fill="none" stroke="#F2C84A" strokeWidth={3} /><Chu x={0} y={-42} s={38} a="middle" c="#F8D860" b={800}>CANH HẦU</Chu><Chu x={0} y={14} s={38} a="middle" c="#F8D860" b={800}>ĐỘNG THỔ</Chu><Chu x={0} y={74} s={34} a="middle" c="#FFF0B0" b={800}>12 NHÀ</Chu></g>;
/** túi vải bố đựng tiền (ông Tiềm ôm), gốc = đáy giữa */
export const TuiTien: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-90 0 Q-110 -90 -80 -150 H80 Q110 -90 90 0Z" fill="#7A7048" stroke={L} strokeWidth={5} /><path d="M-80 -150 Q-60 -190 -40 -150 M40 -150 Q60 -190 80 -150" stroke="#5A5030" strokeWidth={10} fill="none" /><path d="M-60 -150 H60 L50 -130 H-50Z" fill="#7FB8DC" stroke={L} strokeWidth={3} /><path d="M-70 -60 Q0 -40 70 -64" stroke="#5A5030" strokeWidth={3} fill="none" /></g>;
/** quạt giấy ngà của giá Ông: xoe 0 = gập · 1 = xòe; gốc = chuôi */
export const QuatNga: React.FC<{ x: number; y: number; s?: number; r?: number; xoe?: number }> = ({ x, y, s = 1, r = 0, xoe = 1 }) => { const a = 6 + 54 * xoe; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d={`M0 0 L${-Math.sin((a * Math.PI) / 180) * 90} ${-Math.cos((a * Math.PI) / 180) * 90} A90 90 0 0 1 ${Math.sin((a * Math.PI) / 180) * 90} ${-Math.cos((a * Math.PI) / 180) * 90}Z`} fill="#EFE6CC" stroke={L} strokeWidth={3} />{vach(7).map((_, i) => { const g = ((-a + (2 * a * i) / 6) * Math.PI) / 180; return <path key={i} d={`M0 0 L${Math.sin(g) * 86} ${-Math.cos(g) * 86}`} stroke={NGA_D} strokeWidth={1.8} />; })}<circle r={5} fill="#8A6A3A" stroke={L} strokeWidth={2} /></g>; };
/** khay ấm chén (ấm sứ trắng hoa lam, bốn chén) gốc = tâm khay */
export const AmChen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={150} ry={40} fill="#8A4A2A" stroke={L} strokeWidth={5} /><path d="M-70 -10 Q-80 -90 -30 -92 Q20 -90 10 -10Z" fill="#F2F0EA" stroke={L} strokeWidth={4} /><path d="M10 -60 q34 -6 40 -30" stroke={L} strokeWidth={6} fill="none" /><path d="M-60 -50 q30 -16 60 0" stroke="#3A5A9A" strokeWidth={4} fill="none" />{[50, 90, 70, 110].map((c, i) => <path key={i} d={`M${c - 16} ${-4 + (i > 1 ? 20 : 0)} L${c - 12} ${-28 + (i > 1 ? 20 : 0)} H${c + 12} L${c + 16} ${-4 + (i > 1 ? 20 : 0)}Z`} fill="#F4F2EA" stroke={L} strokeWidth={3} />)}</g>;

/* ---------- ngoài trời: đồi phân lô ---------- */
/** biển nhỏ cắm cọc "LÔ n", gốc = chân cọc */
export const BienLo: React.FC<{ x: number; y: number; s?: number; so?: string; r?: number }> = ({ x, y, s = 1, so = "7", r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-8 0 V-200 H8 V0Z" fill="#8A6A4A" stroke={L} strokeWidth={4} /><rect x={-80} y={-290} width={160} height={100} fill="#F4F2EA" stroke={L} strokeWidth={5} /><rect x={-70} y={-280} width={140} height={80} fill="none" stroke="#C8221A" strokeWidth={4} /><Chu x={0} y={-218} s={52} a="middle" c="#C8221A" b={900}>{`LÔ ${so}`}</Chu></g>;
/** pa nô to "ĐẤT NỀN VIEW HỒ" trên hai cột sắt; gốc = giữa chân */
export const BienDatNen: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-200 0 V-300 M200 0 V-300" stroke={L} strokeWidth={22} /><path d="M-200 0 V-300 M200 0 V-300" stroke="#8A8A92" strokeWidth={12} /><rect x={-300} y={-560} width={600} height={280} fill={toi ? "#1E3E6A" : "#1E5AA8"} stroke={L} strokeWidth={7} /><rect x={-300} y={-560} width={600} height={70} fill="#F2C030" stroke={L} strokeWidth={5} /><Chu x={0} y={-510} s={40} a="middle" c="#C8221A" b={900}>ĐẤT NỀN VIEW HỒ</Chu><Chu x={0} y={-430} s={34} a="middle" c="#FFF" b={800}>CHỈ TỪ 2,4 TRIỆU/M²</Chu><Chu x={0} y={-380} s={28} a="middle" c="#F8E070" b={700}>SỔ TỪNG LÔ · XÂY NGAY</Chu><Chu x={0} y={-322} s={26} a="middle" c="#FFF" b={700}>LH: 09xx.xxx.xxx</Chu></g>;
/** lưới B40 giữa các cọc bê tông, từ a đến b, cao h */
export const LuoiB40: React.FC<{ a: P2; b: P2; h?: number; n?: number; o?: number }> = ({ a, b, h = 140, n = 4, o = 0.85 }) => <g opacity={o}>{vach(n + 1).map((_, i) => { const u = i / n, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, hh = h * (0.6 + 0.4 * (y / Math.max(a[1], b[1]))); return <g key={i}><path d={`M${x - 7} ${y} V${y - hh} H${x + 7} V${y}Z`} fill="#C8C4B8" stroke={L} strokeWidth={3} /></g>; })}
  <path d={`M${a[0]} ${a[1] - h * 0.9} L${b[0]} ${b[1] - h * 0.9} M${a[0]} ${a[1] - 8} L${b[0]} ${b[1] - 8}`} stroke="#8A8E92" strokeWidth={3} />
  {vach(Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 22)).map((_, i, A) => { const u = i / A.length, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, hh = h * 0.85; return <path key={i} d={`M${x} ${y - 8} L${x + 22} ${y - 8 - hh} M${x + 22} ${y - 8} L${x} ${y - 8 - hh}`} stroke="#9AA0A4" strokeWidth={1.6} opacity={0.8} />; })}</g>;
/** đồi phân lô: quả đồi đất đỏ, cỏ tranh, đường đất ủi, cọc, lưới; hồ phía dưới; núi đá vôi xa. g = giờ */
export const Doi: React.FC<{ g: "ngay" | "som" | "dem" | "chieu"; y0?: number; nguoi?: boolean }> = ({ g, y0 = 900 }) => {
  const f = useCurrentFrame(), dem = g === "dem", k = (c: string, d: string) => (dem ? d : c);
  return <g>
    <Troi g={g === "som" ? "som" : g === "dem" ? "dem" : g === "chieu" ? "chieu" : "ngay"} y={y0 + 100} mx={dem ? 820 : 260} my={dem ? 220 : 300} />
    {/* núi đá vôi Lương Sơn xa */}<path d={`M-300 ${y0 - 40} L-180 ${y0 - 280} Q-150 ${y0 - 320} -110 ${y0 - 260} L-40 ${y0 - 200} L40 ${y0 - 380} Q70 ${y0 - 420} 110 ${y0 - 360} L190 ${y0 - 230} L280 ${y0 - 300} L380 ${y0 - 180} L520 ${y0 - 330} Q560 ${y0 - 370} 600 ${y0 - 310} L700 ${y0 - 160} L820 ${y0 - 260} L960 ${y0 - 120} L1080 ${y0 - 300} L1380 ${y0 - 60} V${y0} H-300Z`} fill={k(g === "som" ? "#A8B8C4" : "#8AA0B4", "#1E2640")} />
    <path d={`M-300 ${y0 + 10} Q200 ${y0 - 60} 600 ${y0 - 10} Q900 ${y0 - 50} 1380 ${y0} V${y0 + 120} H-300Z`} fill={k("#6E8A5A", "#1A2A26")} />
    {/* hồ */}<path d={`M-300 ${y0 + 60} Q400 ${y0 + 20} 1380 ${y0 + 70} V${y0 + 260} H-300Z`} fill={k(HO, "#1E2E3E")} />{vach(6).map((_, i) => <path key={i} d={`M${-100 + i * 220 + Math.sin(f / 30 + i) * 20} ${y0 + 110 + (i % 3) * 40} h${80 + (i % 2) * 40}`} stroke={k("#C8DCE0", "#4A6A8A")} strokeWidth={4} strokeLinecap="round" opacity={0.7} />)}
    {/* đồi đất đỏ */}<path d={`M-300 ${y0 + 300} Q100 ${y0 + 120} 540 ${y0 + 140} Q900 ${y0 + 150} 1380 ${y0 + 260} V2300 H-300Z`} fill={k(CO, "#3A3424")} />
    <path d={`M-300 2300 L200 ${y0 + 260} Q540 ${y0 + 200} 760 ${y0 + 240} L1380 2300Z`} fill={k(DAT, "#4A2418")} stroke={L} strokeWidth={6} />
    {vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 190} 2300 Q${300 + i * 70} ${y0 + 600} ${380 + i * 40} ${y0 + 280}`} stroke={k(DAT_D, "#2E160E")} strokeWidth={5} fill="none" opacity={0.5} />)}
    {vach(30).map((_, i) => { const x = r01(i, 2) * 1400 - 160, y = y0 + 260 + r01(i, 3) * 1100; return Math.abs(x - 540) < 260 * (y - y0) / 900 ? null : <path key={i} d={`M${x} ${y} q${-6 + Math.sin(f / 15 + i) * 4} -50 ${-14 + Math.sin(f / 12 + i) * 8} -86 M${x + 8} ${y} q4 -40 ${12 + Math.sin(f / 14 + i) * 6} -70 M${x - 8} ${y} q-8 -30 -20 -54`} stroke={k(CO_D, "#5A4E30")} strokeWidth={4} fill="none" />; })}
    {dem && <rect x={-300} y={-300} width={1680} height={2600} fill="#060818" opacity={0.25} />}
  </g>;
};
/** đất đỏ, gạch vỡ ở chân, dùng làm nền cận */
export const MatGo: React.FC<{ y: number; c?: string; v?: string }> = ({ y, c = "#7A4A2E", v = "#5A3420" }) => <g><rect x={-300} y={y} width={1680} height={2300 - y} fill={c} /><path d={`M-300 ${y} H1380`} stroke={L} strokeWidth={8} />{vach(6).map((_, i) => <path key={i} d={`M-300 ${y + 60 + i * 90} Q540 ${y + 40 + i * 90} 1380 ${y + 70 + i * 90}`} stroke={v} strokeWidth={4} fill="none" opacity={0.5} />)}</g>;

/* ---------- màn hình tự vẽ (khung 300 × 580, dùng trong DienThoai) ---------- */
const Dau: React.FC<{ t: string; gio?: string; c?: string }> = ({ t, gio = "21:14", c = "#2E7AD8" }) => <g><rect width={300} height={70} fill={c} /><path d="M16 44 l10 -10 m-10 10 l10 10" stroke="#FFF" strokeWidth={4} strokeLinecap="round" fill="none" /><Chu x={150} y={50} s={20} c="#FFF" a="middle" b={700}>{t}</Chu><Chu x={16} y={20} s={12} c="#E0ECFA" b={600}>{gio}</Chu></g>;
/** ảnh lô đất trong tin nhắn: đồi, lưới, giá đỏ */
const AnhDat: React.FC<{ x: number; y: number; w: number; h: number; gia: string; k?: number }> = ({ x, y, w, h, gia, k = 0 }) => { const id = useUid(); return <g transform={`translate(${x} ${y})`}><defs><clipPath id={id}><rect width={w} height={h} rx={8} /></clipPath></defs><g clipPath={`url(#${id})`}><rect width={w} height={h} fill="#9ACCE8" /><path d={`M0 ${h * 0.5} L${w * 0.3} ${h * 0.2} L${w * 0.5} ${h * 0.4} L${w * 0.8} ${h * 0.15} L${w} ${h * 0.4} V${h} H0Z`} fill="#8AA0B4" /><path d={`M0 ${h * 0.62} Q${w / 2} ${h * 0.55} ${w} ${h * 0.6} V${h} H0Z`} fill={HO} /><path d={`M0 ${h} Q${w * 0.4} ${h * 0.6 + k * 4} ${w} ${h * 0.72} V${h} Z`} fill={DAT} />{vach(4).map((_, i) => <path key={i} d={`M${w * 0.2 + i * w * 0.18} ${h * 0.95} V${h * 0.78}`} stroke="#E8E4D8" strokeWidth={3} />)}</g><rect width={w} height={h} rx={8} fill="none" stroke="#C8CCD4" strokeWidth={2} /><rect x={6} y={h - 30} width={w * 0.6} height={24} rx={4} fill="#E8281E" /><Chu x={12} y={h - 12} s={15} c="#FFF" b={800}>{gia}</Chu></g>; };
/** nhóm chat "Đất nền view hồ": ảnh đồi, giá đỏ */
export const ManNhom: React.FC = () => <g><rect width={300} height={580} fill="#E8EEF4" /><Dau t="Đất nền view hồ" /><Chu x={150} y={92} s={12} a="middle" c="#7A8490">248 thành viên</Chu>
  {[[106, "1,2 TỶ · LÔ 500M²", 0], [262, "CHỐT GẤP · 980 TR", 1], [418, "VIEW HỒ · SỔ RIÊNG", 2]].map(([y, g, k]) => <g key={k as number}><circle cx={26} cy={(y as number) + 18} r={14} fill={["#E8A02A", "#7AA84A", "#5A8AD8"][k as number]} /><rect x={48} y={y as number} width={230} height={144} rx={10} fill="#FFF" /><AnhDat x={56} y={(y as number) + 8} w={214} h={110} gia={g as string} k={k as number} /><Chu x={58} y={(y as number) + 136} s={12} c="#3A4450">{["Còn 3 lô cuối, ai nhanh thì được", "Hôm qua vừa có người lãi 400tr", "Qua rằm tăng giá anh chị nhé"][k as number]}</Chu></g>)}
</g>;
/** ảnh sổ đỏ Mạc gửi (chụp xa, chữ không đọc được) + sơ đồ đồi chia ô, ô 7 tô vàng. phong = phóng to (0..1) */
export const ManSo: React.FC<{ phong?: number }> = ({ phong = 0 }) => <g><rect width={300} height={580} fill="#F2F4F6" /><Dau t="Mạc đất nền" gio="20:02" c="#3A6A9A" />
  <g transform={`translate(150 ${200 + phong * 40}) scale(${1 + phong * 1.4})`}><rect x={-120} y={-100} width={240} height={190} rx={6} fill="#8A7A6A" /><rect x={-70} y={-80} width={150} height={156} fill="#E2C8C8" transform="rotate(-6)" /><rect x={-60} y={-70} width={130} height={136} fill="#F2E8E0" transform="rotate(-6)" />{vach(8).map((_, i) => <path key={i} d={`M${-50} ${-50 + i * 15} h${70 + r01(i, 3) * 40}`} stroke="#9A8A8A" strokeWidth={4} opacity={0.6} transform="rotate(-6)" />)}<rect x={-60} y={-70} width={130} height={136} fill="#F2E8E0" opacity={0.35} transform="rotate(-6)" /></g>
  {phong < 0.3 && <g transform="translate(20 330)"><rect width={260} height={220} rx={8} fill="#FFF" stroke="#C8CCD4" strokeWidth={2} /><path d="M20 200 Q40 40 130 26 Q220 40 240 200Z" fill="#E8D8C0" stroke="#8A6A4A" strokeWidth={3} />{vach(12).map((_, i) => { const c = i % 4, h = Math.floor(i / 4); return <g key={i}><rect x={44 + c * 44} y={70 + h * 42} width={40} height={38} fill={i === 6 ? "#F2C030" : "#F6F0E4"} stroke="#8A6A4A" strokeWidth={2} /><Chu x={64 + c * 44} y={95 + h * 42} s={14} a="middle" c="#5A4A3A" b={700}>{String(i + 1)}</Chu></g>; })}</g>}
</g>;
/** nhật ký cuộc gọi đi "Bố (7)" và tin nhắn bố: "đang ở điện thầy, tối nói" */
export const ManTin: React.FC<{ hien?: number }> = ({ hien = 1 }) => <g><rect width={300} height={580} fill="#F4F6F8" /><Dau t="Bố" gio="18:41" c="#4A8A5A" />
  {vach(7).map((_, i) => <g key={i} opacity={Math.min(1, Math.max(0, hien * 9 - i))}><rect x={70} y={90 + i * 40} width={210} height={32} rx={14} fill="#DDEEDD" /><path d={`M88 ${100 + i * 40} q6 10 14 8`} stroke="#C8221A" strokeWidth={3} fill="none" /><Chu x={110} y={112 + i * 40} s={13} c="#3A4A3A">{`Cuộc gọi đi · không trả lời`}</Chu></g>)}
  {hien > 0.85 && <g><rect x={14} y={384} width={230} height={70} rx={16} fill="#FFF" stroke="#C8CCD4" strokeWidth={2} /><Chu x={28} y={412} s={17} c="#1A1A22" b={600}>đang ở điện thầy,</Chu><Chu x={28} y={438} s={17} c="#1A1A22" b={600}>tối nói</Chu><Chu x={28} y={472} s={11} c="#8A9098">18:44</Chu></g>}
</g>;
/** bản đồ địa chính: cả quả đồi MỘT thửa tô xanh, chữ RSX (đất rừng sản xuất). w×h, gốc góc trái trên */
export const BanDo: React.FC<{ w: number; h: number; nhan?: boolean }> = ({ w, h, nhan = true }) => <g><rect width={w} height={h} fill="#F4F2EA" />{vach(9).map((_, i) => <path key={i} d={`M${-20 + i * w / 8} 0 L${i * w / 8 + 30} ${h}`} stroke="#C8C4B8" strokeWidth={2} />)}{vach(6).map((_, i) => <path key={i} d={`M0 ${i * h / 5} L${w} ${i * h / 5 + 20}`} stroke="#C8C4B8" strokeWidth={2} />)}
  <path d={`M${w * 0.12} ${h * 0.7} Q${w * 0.1} ${h * 0.2} ${w * 0.45} ${h * 0.14} Q${w * 0.86} ${h * 0.1} ${w * 0.9} ${h * 0.5} Q${w * 0.88} ${h * 0.88} ${w * 0.5} ${h * 0.9} Q${w * 0.16} ${h * 0.9} ${w * 0.12} ${h * 0.7}Z`} fill="#9CD08A" stroke="#C8221A" strokeWidth={Math.max(3, w / 90)} />
  <path d={`M0 ${h * 0.95} Q${w * 0.5} ${h * 0.86} ${w} ${h * 0.98}`} stroke="#6AA8D8" strokeWidth={w / 30} fill="none" />
  {nhan && <g><Chu x={w * 0.5} y={h * 0.46} s={w / 7} a="middle" c="#1E5A2A" b={900}>RSX</Chu><Chu x={w * 0.5} y={h * 0.6} s={w / 16} a="middle" c="#1E5A2A" b={700}>THỬA 214 · 1 SỔ</Chu></g>}
</g>;
/** máy tính để bàn (màn quay chéo), gốc = chân đế; màn rộng 360·s */
export const MayTinhBan: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => { const id = useUid(); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 H60 L40 -20 H-40Z M-12 -20 V-60 H12 V-20Z" fill="#2A2A30" stroke={L} strokeWidth={4} /><rect x={-190} y={-300} width={380} height={250} rx={10} fill="#1A1A20" stroke={L} strokeWidth={6} /><defs><clipPath id={id}><rect x={-176} y={-286} width={352} height={210} /></clipPath></defs><g clipPath={`url(#${id})`}><g transform="translate(-176 -286)">{children ?? <rect width={352} height={210} fill="#3A6AA8" />}</g></g><Quang x={0} y={-180} r={260} k={0.25} c="#CDE6FF" /></g>; };
/** tủ hồ sơ sắt sơn ghi, gốc = chân giữa */
export const TuHoSo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-130} y={-520} width={260} height={520} fill="#A8B0B4" stroke={L} strokeWidth={6} /><path d="M0 -520 V0" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <g key={i}><rect x={-118} y={-500 + i * 30} width={110} height={24} fill={["#E8D8B0", "#D8C8A0", "#F0E4C4", "#C8B890"][i]} stroke={L} strokeWidth={2} /><rect x={8} y={-500 + i * 30} width={110} height={24} fill={["#C8B890", "#E8D8B0", "#D8C8A0", "#F0E4C4"][i]} stroke={L} strokeWidth={2} /></g>)}<path d="M-20 -260 V-220 M20 -260 V-220" stroke={L} strokeWidth={6} /></g>;
/** đèn tuýp trần, gốc = giữa */
export const DenTuyp: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 0.5 }) => <g><Quang x={x} y={y + 40} r={460} k={k} c="#F2FAFF" /><rect x={x - 180} y={y - 10} width={360} height={20} rx={10} fill="#F8FCFF" stroke={L} strokeWidth={4} /></g>;
/** quạt trần, gốc = trục */
export const QuatTran: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -200 V-10" stroke={L} strokeWidth={8} /><g transform={`scale(1 0.22) rotate(${f * 9})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0 L180 -26 Q200 0 180 26Z" fill="#E8E4DA" stroke={L} strokeWidth={10} transform={`rotate(${a})`} />)}</g><circle r={22} fill="#C8C4BA" stroke={L} strokeWidth={5} /></g>; };
/** cổng sắt xếp + tường rào; gốc = chân cổng trái, rộng w */
export const ChauCay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-50 0 L-60 -90 H60 L50 0Z" fill="#B8603A" stroke={L} strokeWidth={5} />{vach(7).map((_, i) => <path key={i} d={`M0 -90 Q${-60 + i * 20} -170 ${-80 + i * 26} -${200 + (i % 3) * 30}`} stroke="#3E7A3A" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>;
