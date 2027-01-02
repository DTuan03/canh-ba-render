import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { L, useUid, vach, type P2 } from "./BuaChuongNguoi";

/* Đồ vật dùng chung tập "Dịch tả lợn về xóm, thầy bán bùa dán chuồng" (bua-chuong-lon). Gốc tọa độ ghi ở từng món.
 * TỜ BÙA giấy vàng in chữ đỏ "LỆNH QUAN ĐI TUẦN", triện tròn đỏ; mặt sau số điện thoại viết bút bi xanh (số cũ đầu 0123, nay không còn cấp).
 * CHUỒNG LỢN xây gạch mái tôn, cửa gỗ thấp; LỢN hồng (khỏe: đứng ăn; ốm: nằm, tai tím, phủ bạt khi chết, không máu).
 * XE TẢI NHỎ bịt bạt xanh, thùng sơn trắng "THU MUA LỢN" và cùng dãy số. Vôi bột, bình phun, hố chôn rắc vôi trắng.
 * Bảng màu tập: xám xanh trời đông, xanh rêu, vàng bùa, trắng vôi; đêm đền vàng đèn, đỏ khăn. */
export { Chieu, Chu, DaiToi, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas };
export const SO = "0123 868 247";
export const FONT = "Be Vietnam Pro, sans-serif";
export const BUA = "#F2CC3A", BUA_D = "#C89A1E", DO = "#C8242A", VOI = "#F4F4EE", TON = "#8A9298", GACH = "#A8503A", GACH_D = "#7A3426";

/* ---------- TỜ BÙA ---------- gốc = tâm tờ, 120 × 180 ở s=1. sau: mặt sau có số · gap: gấp đôi (nửa trên) · rach: 0 nguyên, >0 hai nửa tách xa */
export const ToBua: React.FC<{ x: number; y: number; s?: number; r?: number; sau?: boolean; gap?: boolean; rach?: number; to?: boolean; cu?: boolean }> = ({ x, y, s = 1, r = 0, sau, gap, rach = 0, to, cu }) => {
  const w = to ? 150 : 120, h = to ? 220 : 180, mau = cu ? "#E2C46A" : BUA, id = useUid();
  const mat = (k: number) => sau
    ? <g><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={cu ? "#E8D8A0" : "#F4E4A0"} stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M${-w / 2 + 8} ${-h / 2 + 30 + i * 30} q${w / 2} 4 ${w - 16} 0`} stroke="#000" strokeOpacity={0.05} strokeWidth={6} fill="none" />)}
        <Chu x={0} y={-h / 2 + 52} s={15} c="#1E3A9A" a="middle" b={500} n>người quen</Chu><Chu x={0} y={-h / 2 + 76} s={15} c="#1E3A9A" a="middle" b={500} n>giúp bà con</Chu>
        <Chu x={0} y={6} s={19} c="#1E3A9A" a="middle" b={700} n w={w - 18}>{SO}</Chu><path d={`M${-w / 2 + 14} 16 q${w / 2 - 10} 8 ${w - 28} -2`} stroke="#1E3A9A" strokeWidth={2.4} fill="none" />{k === 0 && <circle cx={w / 2 - 18} cy={h / 2 - 22} r={12} fill="#C8242A" opacity={0.25} />}</g>
    : <g><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={mau} stroke={L} strokeWidth={4} /><rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} fill="none" stroke={DO} strokeWidth={to ? 7 : 4} />
        <Chu x={0} y={-h / 2 + 40} s={to ? 26 : 21} c={DO} a="middle" b={900} w={w - 26}>LỆNH QUAN</Chu><Chu x={0} y={-h / 2 + 68} s={to ? 22 : 17} c={DO} a="middle" b={800} w={w - 34}>ĐI TUẦN</Chu>
        <path d={`M0 ${-h / 2 + 82} V${h / 2 - 56} M-${w / 4} ${-h / 2 + 96} q${w / 4} 20 ${w / 2} 0 M-${w / 4} ${-h / 2 + 122} q${w / 4} -16 ${w / 2} 0`} stroke={DO} strokeWidth={3.4} fill="none" />
        <circle cx={0} cy={h / 2 - 34} r={to ? 28 : 22} fill="none" stroke={DO} strokeWidth={4} /><circle cx={0} cy={h / 2 - 34} r={to ? 18 : 14} fill={DO} opacity={0.8} /></g>;
  if (rach > 0) return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <g transform={`translate(${-rach} ${rach * 0.3}) rotate(${-rach * 0.4})`}><clipPath id={`${id}a`}><path d={`M${-w} ${-h} H2 L-6 -40 L6 0 L-4 40 L4 ${h} H${-w}Z`} /></clipPath><g clipPath={`url(#${id}a)`}>{mat(0)}</g></g>
    <g transform={`translate(${rach} ${-rach * 0.2}) rotate(${rach * 0.5})`}><clipPath id={`${id}b`}><path d={`M${w} ${-h} H2 L-6 -40 L6 0 L-4 40 L4 ${h} H${w}Z`} /></clipPath><g clipPath={`url(#${id}b)`}>{mat(1)}</g></g>
  </g>;
  if (gap) return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><g transform={`scale(1 0.5) translate(0 ${-h / 2})`}>{mat(0)}</g><path d={`M${-w / 2} 0 H${w / 2}`} stroke={L} strokeWidth={5} /></g>;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{mat(0)}</g>;
};

/* ---------- LỢN ---------- gốc = giữa bụng chạm đất, dài ~260 ở s=1, nhìn ngang đầu sang phải. kieu: dung (đứng) · an (cúi ăn) · nam (nằm nghiêng, ốm) · con (lợn giống nhỏ) */
export const Lon: React.FC<{ x: number; y: number; s?: number; kieu?: "dung" | "an" | "nam"; tim?: boolean; flip?: boolean; i?: number; toi?: boolean }> = ({ x, y, s = 1, kieu = "dung", tim, flip, i = 0, toi }) => {
  const f = useCurrentFrame(), da = toi ? "#B88A8A" : "#F0B0A8", da2 = toi ? "#9A6E6E" : "#D89088", tai = tim ? "#6A3A7A" : da2;
  if (kieu === "nam") { const th = Math.sin(f / 22 + i) * 2; return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={140} ry={16} fill="#000" opacity={0.2} />
    <path d={`M-130 0 Q-140 ${-70 - th} -40 ${-82 - th} Q60 ${-88 - th} 110 -50 Q130 -20 120 0Z`} fill={da} stroke={L} strokeWidth={5} />
    {tim && <path d={`M-90 -6 Q-20 ${-30 - th} 70 -8`} stroke="#8A4A8A" strokeWidth={22} fill="none" opacity={0.45} strokeLinecap="round" />}
    {[-80, -30, 40, 90].map((c) => <path key={c} d={`M${c} -4 l${c > 0 ? 24 : -24} 10`} stroke={L} strokeWidth={14} strokeLinecap="round" />)}
    <g transform="translate(118 -30)"><ellipse rx={48} ry={36} fill={da} stroke={L} strokeWidth={5} /><path d="M-12 -30 L-30 -66 L12 -36Z" fill={tai} stroke={L} strokeWidth={4} /><ellipse cx={42} cy={8} rx={14} ry={18} fill={da2} stroke={L} strokeWidth={4} /><path d="M2 -6 q8 4 14 0" stroke={L} strokeWidth={4} fill="none" /></g>
  </g>; }
  const an = kieu === "an", bob = an ? Math.sin(f / 5 + i) * 4 : Math.sin(f / 14 + i) * 2;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={130} ry={14} fill="#000" opacity={0.2} />
    {[-80, -50, 60, 90].map((c) => <rect key={c} x={c - 11} y={-60} width={22} height={62} rx={8} fill={da2} stroke={L} strokeWidth={4} />)}
    <ellipse cx={0} cy={-90} rx={128} ry={62} fill={da} stroke={L} strokeWidth={5} />
    <path d="M-126 -100 q-24 -10 -16 -28 q10 8 2 18" stroke={L} strokeWidth={4} fill="none" />
    <g transform={`translate(${118} ${(an ? -50 : -100) + bob}) rotate(${an ? 30 : 0})`}><ellipse rx={50} ry={42} fill={da} stroke={L} strokeWidth={5} /><path d="M-14 -34 L-6 -76 L22 -38Z" fill={tai} stroke={L} strokeWidth={4} /><ellipse cx={46} cy={10} rx={16} ry={20} fill={da2} stroke={L} strokeWidth={4} /><circle cx={42} cy={6} r={3} fill={L} /><circle cx={50} cy={14} r={3} fill={L} /><circle cx={14} cy={-8} r={5} fill={L} /></g>
  </g>;
};

/* ---------- CHUỒNG LỢN ---------- gốc = giữa chân tường trước, rộng w. bua: none | dan | vet (vết hồ trống) | voi (cửa quét vôi trắng) · trong: con lợn trong chuồng */
export const Chuong: React.FC<{ x: number; y: number; w?: number; s?: number; bua?: "none" | "dan" | "vet" | "voi"; toi?: boolean; children?: React.ReactNode; tron?: boolean }> = ({ x, y, w = 700, s = 1, bua = "dan", toi, children, tron }) => {
  const g = toi ? "#6A3A30" : GACH, gd = toi ? "#4A2620" : GACH_D, cx = -w / 2 + 170;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* tường hậu, mái tôn dốc */}
    <rect x={-w / 2} y={-420} width={w} height={420} fill={toi ? "#3A2A26" : "#6A5448"} stroke={L} strokeWidth={6} />
    <path d={`M${-w / 2 - 40} -400 L${w / 2 + 40} -470 L${w / 2 + 40} -440 L${-w / 2 - 40} -370Z`} fill={toi ? "#5A6068" : TON} stroke={L} strokeWidth={6} />{vach(Math.floor(w / 40)).map((_, i) => <path key={i} d={`M${-w / 2 - 20 + i * 40} ${-398 - i * 40 * 70 / (w + 80)} v28`} stroke={toi ? "#3A4048" : "#6A7278"} strokeWidth={4} />)}
    {/* bên trong tối, lợn */}
    <rect x={-w / 2 + 20} y={-360} width={w - 40} height={250} fill={toi ? "#1E1612" : "#3A2A22"} />
    <g>{children}</g>
    {/* tường trước thấp xây gạch, trát dở */}
    <rect x={-w / 2} y={-110} width={w} height={110} fill={g} stroke={L} strokeWidth={6} />{vach(3).map((_, r) => vach(Math.ceil(w / 60)).map((_, c) => <rect key={`${r}-${c}`} x={-w / 2 + c * 60 - (r % 2) * 30} y={-110 + r * 37} width={60} height={37} fill="none" stroke={gd} strokeWidth={3} />))}
    <path d={`M${-w / 2} -110 H${w / 2} V-92 H${-w / 2}Z`} fill={toi ? "#7A7A74" : "#B8B4A8"} stroke={L} strokeWidth={4} />
    {/* cửa gỗ thấp */}
    <g transform={`translate(${cx} 0)`}><rect x={-90} y={-250} width={180} height={250} fill={bua === "voi" ? VOI : toi ? "#4A3420" : "#7A5A34"} stroke={L} strokeWidth={6} />{bua !== "voi" && vach(5).map((_, i) => <path key={i} d={`M${-72 + i * 36} -244 V-6`} stroke={toi ? "#3A2414" : "#5A3E22"} strokeWidth={4} />)}<path d="M-90 -170 H90 M-90 -70 H90" stroke={bua === "voi" ? "#D8D8D0" : toi ? "#2A1A10" : "#4A321C"} strokeWidth={8} /><rect x={66} y={-136} width={22} height={14} fill="#6A6A6A" stroke={L} strokeWidth={3} />
      {bua === "dan" && <ToBua x={0} y={-160} s={0.62} cu={tron} />}{bua === "vet" && <rect x={-36} y={-214} width={72} height={110} fill="none" stroke="#E8DEC0" strokeWidth={5} strokeDasharray="10 6" opacity={0.9} />}</g>
    {/* máng ăn, xô cám */}
    <rect x={cx + 130} y={-60} width={180} height={50} rx={10} fill="#8A8A84" stroke={L} strokeWidth={4} />
  </g>;
};

/* ---------- HỐ CHÔN RẮC VÔI ---------- gốc = tâm miệng hố, rộng w */
export const HoVoi: React.FC<{ x: number; y: number; w?: number; lap?: boolean; s?: number }> = ({ x, y, w = 520, lap, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <ellipse rx={w / 2 + 40} ry={w / 7 + 16} fill="#6A4A32" stroke={L} strokeWidth={5} />
  {!lap && <ellipse rx={w / 2} ry={w / 7} fill="#2A1A12" />}
  {lap ? <ellipse rx={w / 2} ry={w / 7} fill="#7A5A3E" /> : null}
  {vach(40).map((_, i) => <circle key={i} cx={(r01(i, 7) - 0.5) * w * 1.02} cy={(r01(i, 8) - 0.5) * w / 3.6} r={6 + r01(i, 9) * 14} fill={VOI} opacity={0.9} />)}
  <path d={`M${-w / 2 + 20} 0 Q0 ${w / 10} ${w / 2 - 20} 0`} fill={VOI} opacity={0.75} />
  {/* đất đắp bờ */}
  <path d={`M${-w / 2 - 60} 10 Q${-w / 2 - 20} -60 ${-w / 4} -40 Q${-w / 6} -70 0 -50`} fill="#8A6444" stroke={L} strokeWidth={4} />
</g>;

/* ---------- BAO VÔI BỘT ---------- gốc = đáy giữa, n bao chồng */
export const BaoVoi: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 3 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {vach(n).map((_, i) => { const bx = (i % 2) * 90 - 45 * (n > 1 ? 1 : 0), by = -Math.floor(i / 2) * 70; return <g key={i} transform={`translate(${bx} ${by})`}><path d="M-80 0 Q-90 -40 -76 -76 H76 Q90 -40 80 0Z" fill="#ECEAE0" stroke={L} strokeWidth={4} /><Chu x={0} y={-30} s={19} c="#2A6A3A" a="middle" b={900} w={120}>VÔI BỘT</Chu><path d="M-60 -74 v-8 M60 -74 v-8" stroke={L} strokeWidth={4} /></g>; })}
  {vach(8).map((_, i) => <circle key={i} cx={-100 + r01(i, 3) * 200} cy={6} r={6 + r01(i, 4) * 6} fill={VOI} opacity={0.8} />)}
</g>;

/* ---------- BÌNH PHUN ĐEO VAI ---------- gốc = đáy */
export const BinhPhun: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-50 0 V-150 Q-50 -180 0 -180 Q50 -180 50 -150 V0Z" fill="#E8E4D8" stroke={L} strokeWidth={4} /><rect x={-50} y={-100} width={100} height={30} fill="#2A6AA8" /><rect x={-16} y={-200} width={32} height={22} rx={6} fill="#C83A2A" stroke={L} strokeWidth={3} /><path d="M50 -60 Q90 -60 100 -140 L130 -200" stroke={L} strokeWidth={6} fill="none" /></g>;

/* ---------- XE TẢI NHỎ CHỞ LỢN ---------- gốc = giữa hai bánh chạm đất, dài ~760; đầu xe bên phải (flip: bên trái). den: bật đèn pha · toi: đêm */
export const XeTai: React.FC<{ x: number; y: number; s?: number; den?: boolean; toi?: boolean; flip?: boolean; chu?: boolean; uot?: boolean }> = ({ x, y, s = 1, den, toi, flip, chu = true, uot }) => {
  const than = toi ? "#2E3A4A" : "#3A5A7A", bat = toi ? "#1E4A5A" : "#2E7A8A";
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={400} ry={22} fill="#000" opacity={0.3} />
    {den && <path d="M380 -120 L1100 -300 L1100 120 Z" fill="#FFF4C8" opacity={0.18} />}
    {/* thùng bịt bạt */}
    <rect x={-380} y={-380} width={500} height={250} fill={bat} stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${-340 + i * 80} -376 Q${-330 + i * 80} -250 ${-340 + i * 80} -134`} stroke={toi ? "#123A44" : "#1E5A68"} strokeWidth={5} fill="none" />)}
    <rect x={-390} y={-160} width={520} height={90} fill={than} stroke={L} strokeWidth={6} />
    {chu && <g transform={flip ? "translate(-260 0) scale(-1 1)" : undefined}><Chu x={-130} y={-122} s={34} c="#F4F4EE" a="middle" b={900} w={420}>THU MUA LỢN</Chu><Chu x={-130} y={-82} s={30} c="#F4F4EE" a="middle" b={800} w={300}>{SO}</Chu></g>}
    {uot && vach(10).map((_, i) => <path key={i} d={`M${-370 + i * 50} -70 v${20 + r01(i, 2) * 50}`} stroke="#B87A6A" strokeWidth={5} opacity={0.6} />)}
    {/* cabin */}
    <path d="M130 -70 V-300 H290 Q340 -300 370 -200 L380 -70Z" fill={toi ? "#B8B8B0" : "#E8E6DE"} stroke={L} strokeWidth={6} /><path d="M160 -280 H280 Q320 -280 344 -200 H160Z" fill={toi ? "#2A3440" : "#9AC2D8"} stroke={L} strokeWidth={5} />
    <rect x={370} y={-130} width={24} height={34} fill={den ? "#FFF6C8" : "#D8D2B8"} stroke={L} strokeWidth={3} />{den && <Quang x={386} y={-112} r={140} k={0.9} c="#FFF2C0" />}
    {[-260, 260].map((c) => <g key={c}><circle cx={c} cy={-40} r={46} fill="#1A1A1E" stroke={L} strokeWidth={5} /><circle cx={c} cy={-40} r={18} fill="#8A8A90" /></g>)}
  </g>;
};

/* ---------- XE MÁY ---------- gốc = giữa hai bánh chạm đất, đầu xe bên phải */
export const XeMay: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c?: string }> = ({ x, y, s = 1, flip, c = "#2A3A6A" }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
  <ellipse cx={0} cy={4} rx={200} ry={14} fill="#000" opacity={0.25} />{[-130, 130].map((k) => <g key={k}><circle cx={k} cy={-50} r={50} fill="#1E1E22" stroke={L} strokeWidth={5} /><circle cx={k} cy={-50} r={20} fill="#9A9AA0" /></g>)}
  <path d="M-150 -80 Q-120 -150 -20 -150 H60 L120 -100 L130 -50 H-60Z" fill={c} stroke={L} strokeWidth={5} /><path d="M-130 -150 Q-60 -176 40 -156" stroke="#1E1E1E" strokeWidth={22} strokeLinecap="round" /><path d="M110 -100 L140 -210 M120 -206 h50" stroke={L} strokeWidth={8} strokeLinecap="round" /><rect x={150} y={-220} width={30} height={26} rx={6} fill="#F2EECC" stroke={L} strokeWidth={3} />
</g>;

/* ---------- XE ĐẠP ---------- gốc = giữa hai bánh chạm đất */
export const XeDap: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" fill="none" stroke={L}>
  {[-120, 120].map((k) => <circle key={k} cx={k} cy={-80} r={78} strokeWidth={7} />)}<path d="M-120 -80 L-30 -80 L40 -190 L-50 -190 Z M-30 -80 L-60 -210 M120 -80 L90 -230 M70 -230 h50 M-80 -214 h50" strokeWidth={9} stroke="#3A4A6A" /><path d="M-120 -80 L-30 -80 L40 -190 L-50 -190 Z" strokeWidth={3} />
</g>;

/* ---------- ĐIỆN THOẠI ---------- gốc = tâm, cao ~h. children vẽ trong màn hình (tọa độ tâm màn hình) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; h?: number; children?: React.ReactNode; sang?: boolean }> = ({ x, y, s = 1, r = 0, h = 300, children, sang = true }) => { const w = h * 0.5; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  {sang && <Quang x={0} y={0} r={h * 0.9} k={0.35} c="#BFDFFF" />}<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.14} fill="#14161C" stroke={L} strokeWidth={5} /><rect x={-w / 2 + 8} y={-h / 2 + 14} width={w - 16} height={h - 28} rx={w * 0.08} fill={sang ? "#20283A" : "#0E1014"} />
  <g>{children}</g></g>; };

/* ---------- CỌC RÀO TRE ---------- gốc = chân cọc, cao h. bua: tờ bùa gấp đôi cài ngang cọc */
export const CocRao: React.FC<{ x: number; y: number; h?: number; s?: number; bua?: boolean; r?: number }> = ({ x, y, h = 360, s = 1, bua, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <rect x={-16} y={-h} width={32} height={h} fill="#A89060" stroke={L} strokeWidth={5} />{vach(Math.floor(h / 90)).map((_, i) => <path key={i} d={`M-16 ${-h + 70 + i * 90} H16`} stroke="#6A5A34" strokeWidth={5} />)}<path d={`M-16 ${-h} L0 ${-h - 22} L16 ${-h}Z`} fill="#A89060" stroke={L} strokeWidth={4} />
  {bua && <g><ToBua x={0} y={-h + 110} s={0.62} gap r={-6} /><path d={`M-40 ${-h + 96} H40`} stroke="#6A5A34" strokeWidth={4} opacity={0.5} /></g>}
</g>;

/** hàng rào tre (nhiều cọc, hai nẹp ngang). gốc = chân cọc đầu, đi tới x1 */
export const RaoTre: React.FC<{ x0: number; x1: number; y: number; h?: number; toi?: boolean }> = ({ x0, x1, y, h = 260, toi }) => { const n = Math.max(2, Math.floor((x1 - x0) / 60)); return <g strokeLinejoin="round">{vach(n + 1).map((_, i) => <rect key={i} x={x0 + i * (x1 - x0) / n - 9} y={y - h - (i % 2) * 14} width={18} height={h + (i % 2) * 14} fill={toi ? "#5A4E3A" : "#B8A070"} stroke={L} strokeWidth={4} />)}{[0.3, 0.7].map((k) => <path key={k} d={`M${x0 - 20} ${y - h * k} L${x1 + 20} ${y - h * k - 6}`} stroke={toi ? "#4A3E2A" : "#8A7448"} strokeWidth={10} />)}</g>; };

/* ---------- CÂN TREO ---------- gốc = móc treo trên */
export const CanTreo: React.FC<{ x: number; y: number; s?: number; lac?: number }> = ({ x, y, s = 1, lac = 0 }) => <g transform={`translate(${x} ${y}) rotate(${lac}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 V30" stroke={L} strokeWidth={6} /><circle cy={90} r={62} fill="#E8E4D8" stroke={L} strokeWidth={6} /><circle cy={90} r={50} fill="#F8F6EE" />{vach(12).map((_, i) => <path key={i} d={`M${Math.sin(i * 0.52) * 44} ${90 - Math.cos(i * 0.52) * 44} L${Math.sin(i * 0.52) * 36} ${90 - Math.cos(i * 0.52) * 36}`} stroke={L} strokeWidth={3} />)}<path d="M0 90 L26 64" stroke="#C8242A" strokeWidth={4} /><path d="M0 152 V190 Q0 214 -20 214 Q-34 214 -34 200" stroke={L} strokeWidth={7} fill="none" /></g>;

/* ---------- TIỀN MẶT (xấp polymer) ---------- gốc = tâm */
export const XapTien: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 4 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => <g key={i} transform={`translate(${i * 8 - n * 4} ${-i * 4}) rotate(${(i % 2 ? 6 : -4)})`}><rect x={-80} y={-36} width={160} height={72} rx={6} fill={["#2E8A7A", "#3A7AB8", "#B85A8A", "#8AA03A"][i % 4]} stroke={L} strokeWidth={3} /><circle cx={40} cy={0} r={18} fill="#FFF" opacity={0.3} /></g>)}</g>;

/* ---------- XÔ CÁM ---------- */
export const XoCam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-46 -90 L-38 0 H38 L46 -90Z" fill="#2E6AA8" stroke={L} strokeWidth={4} /><ellipse cy={-90} rx={46} ry={12} fill="#C8A060" stroke={L} strokeWidth={3} /><path d="M-46 -90 Q0 -150 46 -90" stroke={L} strokeWidth={4} fill="none" /></g>;

/* ---------- BẠT XANH PHỦ ---------- gốc = giữa đáy, rộng w */
export const BatPhu: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string }> = ({ x, y, w = 300, h = 90, c = "#2E6A9A" }) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><path d={`M${-w / 2} 0 Q${-w / 2 + 20} ${-h} ${-w / 6} ${-h * 0.9} Q0 ${-h * 1.1} ${w / 6} ${-h * 0.86} Q${w / 2 - 20} ${-h * 0.9} ${w / 2} 0Z`} fill={c} stroke={L} strokeWidth={5} /><path d={`M${-w / 3} -10 Q${-w / 4} ${-h * 0.6} ${-w / 8} ${-h * 0.8} M${w / 5} -6 Q${w / 4} ${-h * 0.5} ${w / 8} ${-h * 0.8}`} stroke="#1E4A70" strokeWidth={4} fill="none" /></g>;

/* ---------- NHÀ ỐNG XÓM (dãy mặt tiền) ---------- gốc = chân dãy nhà, từ x0; toi = chiều tối có đèn cửa sổ */
const MAU_NHA = ["#E8D8B0", "#C8DCD0", "#F0E0C8", "#D8C8D8", "#E4E0D0", "#F2D8A8", "#CFDCE4"];
export const DayNha: React.FC<{ x0: number; y: number; n?: number; s?: number; toi?: boolean; seed?: number }> = ({ x0, y, n = 6, s = 1, toi, seed = 0 }) => <g transform={`translate(${x0} ${y}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => { const w = 170 + r01(i + seed, 2) * 60, h = 360 + r01(i + seed, 3) * 260, x = vach(i).reduce<number>((a, _2, k) => a + 170 + r01(k + seed, 2) * 60, 0), c = MAU_NHA[(i + seed) % MAU_NHA.length];
  return <g key={i}><rect x={x} y={-h} width={w} height={h} fill={toi ? "#4A4450" : c} stroke={L} strokeWidth={5} /><rect x={x - 6} y={-h - 16} width={w + 12} height={18} fill={toi ? "#3A3440" : "#B8A888"} stroke={L} strokeWidth={4} />
    {vach(Math.floor(h / 170)).map((_, k) => <g key={k}><rect x={x + 26} y={-h + 50 + k * 170} width={w - 52} height={80} fill={toi ? (r01(i + k + seed, 6) > 0.4 ? "#FFD27A" : "#2A2630") : "#6A8AA0"} stroke={L} strokeWidth={4} />{k === 0 && <path d={`M${x + 16} ${-h + 140} H${x + w - 16}`} stroke={L} strokeWidth={6} />}</g>)}
    <rect x={x + 18} y={-170} width={w - 36} height={170} fill={toi ? "#2A2630" : "#8A9098"} stroke={L} strokeWidth={4} />{vach(8).map((_, k) => <path key={k} d={`M${x + 18} ${-160 + k * 20} H${x + w - 18}`} stroke={toi ? "#1E1A22" : "#6A7078"} strokeWidth={3} />)}</g>; })}</g>;

/* ---------- CÂY CHUỐI ---------- */
export const CayChuoi: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-18 0 Q-24 -200 -10 -380 H14 Q24 -200 18 0Z" fill={toi ? "#3A4A2A" : "#7A9A4A"} stroke={L} strokeWidth={5} />{[-60, -20, 25, 70, 110].map((a, i) => <path key={i} transform={`rotate(${a + Math.sin(f / 30 + i) * 3} 0 -380)`} d="M0 -380 Q60 -470 200 -440 Q120 -410 0 -380Z" fill={toi ? "#2E4A22" : i % 2 ? "#5A9A3A" : "#6AAA44"} stroke={L} strokeWidth={4} />)}</g>; };

/* ---------- KHÓI, SƯƠNG ---------- */
export const Suong: React.FC<{ y: number; k?: number; c?: string }> = ({ y, k = 0.5, c = "#E8ECEE" }) => { const f = useCurrentFrame(); return <g opacity={k}>{vach(5).map((_, i) => <ellipse key={i} cx={((i * 340 + f * (0.4 + i * 0.1)) % 1700) - 300} cy={y + (i % 3) * 60} rx={420} ry={70} fill={c} opacity={0.6} />)}</g>; };

/* ---------- BÓNG ĐÈN TRÒN TREO ---------- */
export const BongDen: React.FC<{ x: number; y: number; s?: number; k?: number; day?: number }> = ({ x, y, s = 1, k = 1, day = 80 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 ${-day} V0`} stroke={L} strokeWidth={4} /><Quang x={0} y={20} r={300} k={0.8 * k} c="#FFE0A0" /><circle cy={22} r={20} fill="#FFF6D0" stroke={L} strokeWidth={3} /></g>;

/* ---------- GÀ TRỐNG (cảnh gà gáy) ---------- */
export const GaTrong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), n = Math.max(0, Math.sin(f / 16)) * 10; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-60 0 L-70 60 M-20 0 L-14 60" stroke="#C8962E" strokeWidth={8} /><path d="M-130 -60 Q-200 -170 -150 -230 Q-120 -150 -90 -120 Q-130 -200 -60 -230 Q-80 -150 -50 -110Z" fill="#2A5A3A" stroke={L} strokeWidth={4} />
  <ellipse cx={-40} cy={-60} rx={90} ry={66} fill="#B8461E" stroke={L} strokeWidth={5} /><path d="M-90 -60 Q-40 -20 10 -60" stroke="#E8A040" strokeWidth={6} fill="none" />
  <g transform={`rotate(${-n} 30 -100)`}><path d="M10 -90 Q20 -170 60 -180 Q90 -180 90 -150 L80 -100Z" fill="#D8742A" stroke={L} strokeWidth={5} /><path d="M50 -182 q6 -26 18 -10 q10 -22 18 0 q12 -16 12 8" fill="#D8242A" stroke={L} strokeWidth={4} /><path d="M88 -156 L114 -150 L88 -140Z" fill="#E8B83A" stroke={L} strokeWidth={3} /><circle cx={72} cy={-158} r={4} fill={L} /><path d="M82 -136 q6 16 -4 22" fill="#D8242A" stroke={L} strokeWidth={3} /></g>
</g>; };

/** đất ruộng, bờ đê xa (hậu cảnh làng quê đồng bằng) */
export const DongXa: React.FC<{ y: number; toi?: boolean; dong?: boolean }> = ({ y, toi }) => <g strokeLinejoin="round"><path d={`M-300 ${y} Q200 ${y - 40} 600 ${y - 20} Q900 ${y - 40} 1400 ${y - 10} V${y + 200} H-300Z`} fill={toi ? "#2E3A2E" : "#8AA070"} stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M-300 ${y + 40 + i * 26} Q540 ${y + 20 + i * 26} 1400 ${y + 40 + i * 28}`} stroke={toi ? "#263026" : "#7A9060"} strokeWidth={3} fill="none" />)}{vach(7).map((_, i) => <g key={i} transform={`translate(${-100 + i * 220} ${y - 20})`}><path d="M0 0 Q-30 -60 0 -100 Q30 -60 0 0Z" fill={toi ? "#1E2A1E" : "#4A6A3A"} /></g>)}</g>;

export type { P2 };
