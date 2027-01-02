import React from "react";
import { useCurrentFrame } from "remotion";
import { Chu, DaiToi, FONT, Nen, Oi, Quang, r01, Troi, useHas } from "./KieuDungChung";
import { DanNguyet } from "./DatGiaChung";
import { DienThoai } from "./TranVuChung";
import { DO, DO_D, L, NA, NA_D, NAU, NAU_D, NGOC, NGOC_D, useUid, vach, VANG, VANG_D, VANG_S, type P2 } from "./ChuHuiNguoi";

/* Đồ vật dùng chung tập "Cô đồng làm chủ hụi" (co-dong-chu-hui). Gốc tọa độ ghi ở từng món.
 * SỔ HỤI: sổ bìa nâu kẻ ô (bìa giấy bồi, góc sờn, dán băng dính), trong kẻ ô: số chân, tên, ô đóng từng tháng; tên vẽ trong sổ (dựng): A. Hới, Bà Xôi, C. Ngoãn,
 *   C. Hiền, A. Toàn, C. Lý, Bà Tư, A. Sinh, C. Thoa, A. Quế. · BAN CHẦU MƯỜI (điện cô Thiềng): ban gỗ sơn vàng nghệ, khám rèm vàng (không vẽ tượng), đèn led đỏ viền,
 *   bát hương đồng, lọ cúc vàng, đĩa na, lá cờ vàng nhỏ cắm bình. · Chữ Tây trên điện thoại là chữ của sàn (tự dựng, không tên sàn thật). */
export { Chu, DaiToi, DanNguyet, DienThoai, FONT, Nen, Oi, Quang, r01, Troi, useHas };

/* ---------- sổ hụi ---------- */
export const TEN = ["A. Hới", "Bà Xôi", "C. Hiền", "A. Toàn", "C. Ngoãn", "C. Lý", "Bà Tư", "A. Sinh", "C. Thoa", "A. Quế"];
export const SO_TIEN = ["20.000.000", "100.000.000", "đã hốt", "45.000.000", "72.000.000", "đã hốt", "30.000.000", "đã hốt", "60.000.000", "đã hốt"];
/** sổ hụi bìa nâu kẻ ô. gốc = tâm; gập: 300×420 (s = 1); mở: hai trang 640×420. up = úp mặt xuống (thấy bìa sau, mép giấy) · dong: chỉ số dòng sáng lên (trang phải) · tien = cột số tiền còn thiếu */
export const SoHui: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean; up?: boolean; dong?: number; tien?: boolean; sx?: number; sang?: number }> = ({ x, y, s = 1, r = 0, mo, up, dong = -1, tien, sx = 1, sang = 0 }) => {
  const id = useUid();
  const Bia = <g><rect x={-150} y={-210} width={300} height={420} rx={10} fill={NAU} stroke={L} strokeWidth={6} /><rect x={-150} y={-210} width={34} height={420} fill={NAU_D} />{vach(14).map((_, i) => <path key={i} d={`M-150 ${-200 + i * 30} h34`} stroke="#3A2210" strokeWidth={2} />)}
    <path d="M150 -210 l-26 0 l26 26Z M150 210 l-30 0 l30 -30Z" fill="#A87A52" opacity={0.7} />{vach(10).map((_, i) => <circle key={i} cx={-100 + r01(i, 3) * 230} cy={-180 + r01(i, 4) * 360} r={4 + r01(i, 5) * 8} fill="#5A3418" opacity={0.25} />)}</g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} strokeLinejoin="round">
      <rect x={mo ? -326 : -152} y={-206} width={mo ? 660 : 310} height={430} rx={10} fill="#000" opacity={0.25} transform="translate(12 14)" />
      {!mo && (up ? <g>{Bia}<rect x={-118} y={-206} width={262} height={412} fill="none" stroke="#E8DEC4" strokeWidth={3} opacity={0.4} /><path d="M154 -200 V204" stroke="#EEE6D2" strokeWidth={8} /></g>
        : <g>{Bia}<rect x={-80} y={-120} width={190} height={110} rx={6} fill="#EDE2C6" stroke={L} strokeWidth={4} /><Chu x={15} y={-74} s={34} c="#2A2A6A" a="middle" b={800}>SỔ HỤI</Chu><Chu x={15} y={-34} s={22} c="#2A2A6A" a="middle" n>30 chân</Chu><rect x={-60} y={60} width={150} height={26} fill="#D8D0B8" opacity={0.7} transform="rotate(-8)" /></g>)}
      {mo && <g>
        <defs><linearGradient id={`${id}g`} x1="0" x2="1"><stop offset="0" stopColor="#E8DCC0" /><stop offset="0.45" stopColor="#F6EEDA" /><stop offset="0.5" stopColor="#D8CCAE" /><stop offset="0.55" stopColor="#F6EEDA" /><stop offset="1" stopColor="#E8DCC0" /></linearGradient></defs>
        <rect x={-334} y={-216} width={668} height={436} rx={12} fill={NAU} stroke={L} strokeWidth={6} />
        <path d="M-318 -204 H318 V204 H-318Z" fill={`url(#${id}g)`} stroke={L} strokeWidth={4} />
        {/* trang trái: bảng chân hụi (ô vuông tháng) */}
        {vach(11).map((_, i) => <path key={i} d={`M-306 ${-150 + i * 33} H-12`} stroke="#8AA0C8" strokeWidth={2} />)}
        {[-270, -170, -150, -130, -110, -90, -70, -50, -30].map((c) => <path key={c} d={`M${c} -180 V190`} stroke="#C86A6A" strokeWidth={c === -270 || c === -170 ? 2.6 : 1.4} />)}
        <Chu x={-300} y={-160} s={18} c="#2A2A6A" b={700}>TT</Chu><Chu x={-262} y={-160} s={18} c="#2A2A6A" b={700}>Tên</Chu><Chu x={-162} y={-160} s={15} c="#2A2A6A" b={700}>T7 T8 T9 T10 T11</Chu>
        {TEN.map((t, i) => <g key={i}><Chu x={-296} y={-125 + i * 33} s={17} c="#2A2A6A" n>{i + 1}</Chu><Chu x={-262} y={-125 + i * 33} s={19} c="#2A2A6A" n w={t.length > 6 ? 86 : undefined}>{t}</Chu>{vach(7).map((_, k) => (k + i) % 5 !== 3 ? <path key={k} d={`M${-164 + k * 20} ${-130 + i * 33} l5 6 l9 -12`} stroke="#2A2A6A" strokeWidth={2.4} fill="none" /> : <circle key={k} cx={-158 + k * 20} cy={-132 + i * 33} r={5} fill="none" stroke={DO} strokeWidth={2} />)}</g>)}
        {/* trang phải: còn thiếu, gửi lại */}
        {vach(11).map((_, i) => <path key={i} d={`M12 ${-150 + i * 33} H306`} stroke="#8AA0C8" strokeWidth={2} />)}<path d="M150 -180 V190" stroke="#C86A6A" strokeWidth={2.6} />
        <Chu x={24} y={-160} s={18} c="#2A2A6A" b={700}>Nhà</Chu><Chu x={160} y={-160} s={18} c="#2A2A6A" b={700}>Còn thiếu / gửi</Chu>
        {dong >= 0 && <rect x={14} y={-148 + dong * 33} width={290} height={31} fill="#FFE070" opacity={0.55} />}
        {TEN.map((t, i) => <g key={i}><Chu x={24} y={-125 + i * 33} s={19} c="#2A2A6A" n w={t.length > 6 ? 100 : undefined}>{t}</Chu>{tien !== false && <Chu x={160} y={-125 + i * 33} s={18} c={SO_TIEN[i] === "đã hốt" ? "#6A6A6A" : DO_D} n w={SO_TIEN[i].length > 9 ? 136 : undefined}>{SO_TIEN[i]}</Chu>}</g>)}
        <path d="M0 -204 V204" stroke="#B8A888" strokeWidth={4} />{sang > 0 && <Quang x={0} y={0} r={420} k={sang} c="#FFF0B0" />}
      </g>}
    </g>
  );
};

/* ---------- tiền ---------- */
/** xấp tiền polyme: gốc = tâm, 220×100 · m = màu tờ (xanh 500 nghìn, nâu cam 200 nghìn) · n = số tờ lệch */
export const XapTien: React.FC<{ x: number; y: number; s?: number; r?: number; m?: "xanh" | "cam" | "hong"; n?: number }> = ({ x, y, s = 1, r = 0, m = "xanh", n = 5 }) => {
  const c = m === "xanh" ? ["#5AA8C8", "#3A7A9A"] : m === "cam" ? ["#D08A4A", "#9A5A2A"] : ["#D87A9A", "#9A4A6A"];
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => <g key={i} transform={`translate(${(r01(i, 2) - 0.5) * 14} ${-i * 5}) rotate(${(r01(i, 3) - 0.5) * 6})`}><rect x={-110} y={-50} width={220} height={100} rx={6} fill={c[0]} stroke={L} strokeWidth={3} /><rect x={-96} y={-38} width={70} height={76} rx={4} fill={c[1]} opacity={0.6} /><circle cx={50} cy={0} r={26} fill="none" stroke={c[1]} strokeWidth={4} /><path d="M-10 -30 H90 M-10 30 H90" stroke={c[1]} strokeWidth={3} /></g>)}</g>;
};
/** phong bì trắng mỏng (bốn triệu) */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number; chu?: string }> = ({ x, y, s = 1, r = 0, chu }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-130} y={-70} width={260} height={140} rx={6} fill="#F4F2EC" stroke={L} strokeWidth={5} /><path d="M-130 -70 L0 10 L130 -70" stroke="#C8C4B8" strokeWidth={4} fill="none" />{chu && <Chu x={0} y={44} s={24} c="#2A2A6A" a="middle" n>{chu}</Chu>}</g>
);

/* ---------- quả na ---------- */
/** quả na Chi Lăng: tròn, mắt na nổi từng múi, xanh lá ngả vàng. gốc = tâm, bán kính 40·s */
export const Na: React.FC<{ x: number; y: number; s?: number; chin?: number }> = ({ x, y, s = 1, chin = 0 }) => {
  const c = chin > 0.5 ? ["#B8C86A", "#8A9A3A"] : [NA, NA_D];
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M0 -42 Q36 -40 40 0 Q38 42 0 44 Q-38 42 -40 0 Q-36 -40 0 -42Z" fill={c[0]} stroke={L} strokeWidth={4} />{[[-18, -22], [6, -28], [24, -10], [-26, 2], [0, -4], [22, 16], [-14, 24], [8, 28]].map(([a, b], i) => <path key={i} d={`M${a - 9} ${b} q9 -10 18 0 q-9 9 -18 0Z`} fill="none" stroke={c[1]} strokeWidth={2.6} />)}<path d="M0 -42 q-4 -12 4 -18" stroke="#5A3A1A" strokeWidth={4} fill="none" /><ellipse cx={-14} cy={-18} rx={8} ry={5} fill="#FFF" opacity={0.25} /></g>;
};
/** sọt tre đầy na. gốc = giữa đáy, rộng 260·s */
export const SotNa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-130 -150 H130 L110 0 H-110Z" fill="#B8925A" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M${-120 + i * 34} -150 L${-104 + i * 30} 0`} stroke="#8A6A3A" strokeWidth={4} />)}{[-110, -70, -30].map((yy) => <path key={yy} d={`M${-128 + (yy + 150) / 8} ${yy} H${128 - (yy + 150) / 8}`} stroke="#7A5A2A" strokeWidth={5} />)}
    {[[-90, -160], [-36, -170], [20, -166], [76, -160], [-62, -206], [-4, -214], [52, -206], [24, -250], [-34, -248]].map(([a, b], i) => <Na key={i} x={a} y={b} s={0.78} chin={r01(i, 2)} />)}
    <path d="M-140 -150 H140" stroke="#6A4A22" strokeWidth={10} strokeLinecap="round" />
  </g>
);
/** mẹt na trên sạp: mẹt tre tròn, lá lót, na xếp tháp. gốc = tâm mẹt */
export const MetNa: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={190} ry={56} fill="#C8A060" stroke={L} strokeWidth={6} /><ellipse rx={160} ry={42} fill="none" stroke="#9A7A3A" strokeWidth={4} />{[-120, -40, 40, 120].map((a) => <path key={a} d={`M${a} -20 q30 -30 60 0 q-30 20 -60 0Z`} fill="#4E7A2E" stroke={L} strokeWidth={2.4} />)}
    {[[-100, -30], [-34, -34], [34, -34], [100, -30], [-66, -74], [0, -80], [66, -74], [-32, -118], [32, -118]].slice(0, n).map(([a, b], i) => <Na key={i} x={a} y={b} s={0.85} chin={r01(i, 7)} />)}</g>
);

/* ---------- ban Chầu Mười ---------- */
/** ban thờ Chầu Mười trong điện cô Thiềng. gốc = giữa mép trước mặt ban, rộng 760·s. so: "ban" sổ hụi đặt giữa ban · "trong" chỗ đặt sổ trống (sáng hơn) · "khong"
 *  led: dải đèn led đỏ viền khám nhấp nháy · lec = lạnh (sáng sớm, đèn đã tắt) */
export const BanMuoi: React.FC<{ x: number; y: number; s?: number; so?: "ban" | "trong" | "khong"; khoi?: boolean; led?: boolean; toi?: boolean }> = ({ x, y, s = 1, so = "ban", khoi = true, led = true, toi }) => {
  const f = useCurrentFrame(), id = useUid();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <defs><linearGradient id={`${id}v`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F2C440" /><stop offset="1" stopColor="#C8901A" /></linearGradient></defs>
      {/* khám sơn vàng, mái cong nhỏ, rèm vàng khép hờ (không vẽ tượng) */}
      <rect x={-300} y={-700} width={600} height={540} fill={`url(#${id}v)`} stroke={L} strokeWidth={8} />
      <path d="M-330 -700 Q0 -790 330 -700 L360 -730 Q0 -830 -360 -730Z" fill={DO} stroke={L} strokeWidth={6} /><path d="M-360 -730 q-30 -10 -40 -40 M360 -730 q30 -10 40 -40" stroke={VANG} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M-260 -660 H260 V-180 H-260Z" fill="#5A1A10" />
      <path d="M-260 -660 Q-170 -420 -200 -180 H-260Z M260 -660 Q170 -420 200 -180 H260Z" fill={VANG} stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M${-250 + i * 10} -650 Q${-200 + i * 8 + Math.sin(f / 40 + i) * 3} -420 ${-250 + i * 10} -190`} stroke={VANG_D} strokeWidth={3} fill="none" />)}
      <path d="M-260 -660 Q0 -580 260 -660 V-620 Q0 -540 -260 -620Z" fill={VANG} stroke={L} strokeWidth={4} />{vach(9).map((_, i) => <path key={i} d={`M${-240 + i * 60} -604 v24`} stroke={DO} strokeWidth={5} />)}
      {/* trong khám: ngai nhỏ sơn đỏ phủ khăn vàng, cờ vàng nhỏ, kiếm gỗ dựng (đồ của Chầu Mười theo văn chầu: cờ vàng, kiếm) */}
      <path d="M-90 -180 V-360 Q0 -400 90 -360 V-180Z" fill={DO} stroke={L} strokeWidth={5} /><path d="M-70 -340 Q0 -370 70 -340 V-260 Q0 -240 -70 -260Z" fill={VANG} stroke={L} strokeWidth={3} />
      <g transform="translate(150 -180)"><path d="M0 0 V-300" stroke="#5A3A1A" strokeWidth={8} /><path d={`M0 -300 L${80 + Math.sin(f / 12) * 6} ${-280} L0 -230Z`} fill={VANG} stroke={L} strokeWidth={4} /></g>
      <g transform="translate(-160 -180) rotate(-8)"><path d="M0 0 V-260" stroke="#C8C8D0" strokeWidth={14} strokeLinecap="round" /><path d="M-24 -40 H24" stroke={VANG_D} strokeWidth={10} /></g>
      {led && <g>{vach(24).map((_, i) => { const t = i / 23, px = -296 + t * 592; const on = (Math.floor(f / 6) + i) % 3 !== 0; return <circle key={i} cx={px} cy={-694 + Math.sin(t * Math.PI) * -6} r={6} fill={on ? "#FF3A2A" : "#7A1A14"} />; })}{vach(16).map((_, i) => <circle key={`d${i}`} cx={-296} cy={-680 + i * 32} r={5} fill={(Math.floor(f / 6) + i) % 3 ? "#FF3A2A" : "#7A1A14"} />)}{vach(16).map((_, i) => <circle key={`p${i}`} cx={296} cy={-680 + i * 32} r={5} fill={(Math.floor(f / 6) + i) % 3 ? "#FF3A2A" : "#7A1A14"} />)}<Quang x={0} y={-420} r={420} k={toi ? 0.4 : 0.18} c="#FF6A4A" /></g>}
      {/* mặt ban, diềm vàng thêu đỏ */}
      <path d="M-380 -160 H380 L396 0 H-396Z" fill="#D8A02A" stroke={L} strokeWidth={7} />
      <path d="M-396 0 H396 V240 Q0 268 -396 240Z" fill={DO} stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <circle key={i} cx={-340 + i * 97} cy={130} r={26} fill="none" stroke={VANG} strokeWidth={6} />)}<path d="M-396 40 H396" stroke={VANG} strokeWidth={10} />
      {vach(26).map((_, i) => <path key={`t${i}`} d={`M${-386 + i * 30} ${244 + Math.sin(i) * 4} v26`} stroke={VANG} strokeWidth={4} />)}
      {/* đồ trên ban */}
      <g transform="translate(0 -150)"><path d="M-70 0 Q-80 -70 -60 -80 H60 Q80 -70 70 0Z" fill="#B8863A" stroke={L} strokeWidth={5} /><ellipse cy={-80} rx={62} ry={14} fill="#8A5A1A" stroke={L} strokeWidth={4} />{khoi && vach(3).map((_, i) => <g key={i}><path d={`M${-16 + i * 16} -84 V-150`} stroke="#C83A2A" strokeWidth={4} /><circle cx={-16 + i * 16} cy={-152} r={4} fill="#FF8A3A" /><path d={`M${-16 + i * 16} -156 Q${-6 + i * 16 + Math.sin(f / 9 + i) * 14} -230 ${-16 + i * 16} -320`} stroke="#E8E0D8" strokeWidth={5} fill="none" opacity={0.4} /></g>)}</g>
      {[-260, 260].map((c) => <g key={c} transform={`translate(${c} -150)`}><path d="M-18 0 L-12 -110 H12 L18 0Z" fill="#E8D8B8" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={-20 + r01(i + c, 2) * 40} cy={-130 - r01(i + c, 3) * 40} r={16} fill="#F2C430" stroke={L} strokeWidth={3} />)}</g>)}
      <g transform="translate(-150 -150)"><ellipse cy={-4} rx={66} ry={14} fill="#E8E2D2" stroke={L} strokeWidth={4} /><Na x={-30} y={-34} s={0.6} /><Na x={20} y={-34} s={0.6} /><Na x={-4} y={-70} s={0.6} chin={1} /></g>
      <g transform="translate(150 -150)"><path d="M-40 0 Q-50 -40 0 -46 Q50 -40 40 0Z" fill="#F4F0E4" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <circle key={i} cx={-24 + i * 16} cy={-50} r={11} fill="#F6EEDA" stroke={L} strokeWidth={2.4} />)}</g>
      {so === "trong" && <ellipse cx={0} cy={-56} rx={130} ry={30} fill="#FFF2C0" opacity={0.5} />}
      {so === "ban" && <g transform="translate(0 -62) scale(1 0.36)"><SoHui x={0} y={0} s={0.5} /></g>}
      {toi && <rect x={-420} y={-840} width={840} height={1120} fill="#0A0610" opacity={0.25} />}
    </g>
  );
};

/* ---------- vali ---------- */
/** vali nhựa kéo màu xám bạc: gốc = giữa đáy. mo = mở nắp nằm dưới đất (thấy trong): áo hầu vàng gấp vuông, sổ hụi, phong bì, vé xe */
export const Vali: React.FC<{ x: number; y: number; s?: number; mo?: boolean; r?: number; tay?: boolean }> = ({ x, y, s = 1, mo, r = 0, tay = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    {!mo ? <g><ellipse cx={0} cy={4} rx={130} ry={14} fill="#000" opacity={0.25} />{tay && <path d="M-40 -380 V-520 H40 V-380" stroke="#2A2A30" strokeWidth={14} fill="none" />}<rect x={-120} y={-380} width={240} height={370} rx={22} fill="#8A929E" stroke={L} strokeWidth={6} />{[-60, 0, 60].map((c) => <path key={c} d={`M${c} -366 V-24`} stroke="#6E7682" strokeWidth={8} />)}<rect x={-30} y={-372} width={60} height={14} rx={6} fill="#2A2A30" />{[-80, 80].map((c) => <circle key={c} cx={c} cy={-6} r={14} fill="#1A1A1E" />)}</g>
      : <g>
        <path d="M-260 -40 L-230 -260 H230 L260 -40Z" fill="#7A828E" stroke={L} strokeWidth={6} /><path d="M-220 -240 H220 L236 -60 H-236Z" fill="#3A3E48" />
        <rect x={-280} y={-40} width={560} height={240} rx={22} fill="#8A929E" stroke={L} strokeWidth={6} /><path d="M-256 -20 H256 V170 H-256Z" fill="#2E323A" stroke={L} strokeWidth={4} />
        {/* áo hầu vàng gấp vuông, viền đỏ kim tuyến */}
        <g transform="translate(-120 70)"><rect x={-110} y={-80} width={220} height={150} rx={8} fill={VANG} stroke={L} strokeWidth={5} /><path d="M-110 -40 H110" stroke={DO} strokeWidth={12} /><path d="M-110 -40 H110" stroke={VANG_S} strokeWidth={3} strokeDasharray="8 8" />{vach(4).map((_, i) => <circle key={i} cx={-70 + i * 46} cy={20} r={9} fill="none" stroke={DO} strokeWidth={3} />)}</g>
        <g transform="translate(110 40) rotate(-6) scale(0.42)"><SoHui x={0} y={0} /></g>
        <PhongBi x={150} y={150} s={0.5} r={8} />
        <g transform="translate(-10 150) rotate(-12)"><rect x={-60} y={-24} width={120} height={48} rx={4} fill="#F2E6B0" stroke={L} strokeWidth={3} /><Chu x={0} y={-2} s={14} c="#6A2A1A" a="middle" b={800}>VÉ XE</Chu><Chu x={0} y={16} s={12} c="#6A2A1A" a="middle">ĐI HÀ NỘI</Chu></g>
      </g>}
  </g>
);

/* ---------- xe máy ---------- */
/** xe máy số nhìn ngang, đầu xe bên phải (flip = đầu trái). gốc = giữa hai bánh sát đất · mau = màu yếm · sot = chở hai sọt na sau yên · den = đèn pha sáng · ga = xe tay ga mới (bóng, không logo) */
export const XeMay: React.FC<{ x: number; y: number; s?: number; flip?: boolean; mau?: string; sot?: boolean; den?: boolean; ga?: boolean; hau?: boolean }> = ({ x, y, s = 1, flip, mau = "#2A3A6A", sot, den, ga, hau }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={230} ry={16} fill="#000" opacity={0.25} />
    {den && <path d="M200 -170 L760 -320 L760 0Z" fill="#FFF6C8" opacity={0.18} />}
    {[-150, 150].map((c) => <g key={c}><circle cx={c} cy={-62} r={62} fill="#1A1A1E" stroke={L} strokeWidth={5} /><circle cx={c} cy={-62} r={34} fill="#9AA0A8" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M${c} -62 l${Math.cos(i) * 30} ${Math.sin(i) * 30}`} stroke="#6A7078" strokeWidth={3} />)}</g>)}
    {ga ? <path d="M-210 -110 Q-200 -200 -80 -200 H40 Q90 -200 110 -150 L170 -250 L200 -240 L170 -110 Q120 -70 -180 -80Z" fill={mau} stroke={L} strokeWidth={6} />
      : <g><path d="M-200 -110 L-120 -170 H20 L60 -110 Z" fill={mau} stroke={L} strokeWidth={6} /><path d="M60 -110 L150 -250 L180 -240 L150 -62" stroke={L} strokeWidth={14} fill="none" /><path d="M110 -230 Q150 -260 190 -230 L180 -160 Q140 -150 110 -170Z" fill={mau} stroke={L} strokeWidth={5} /><path d="M-40 -100 Q0 -60 60 -100" stroke="#6A6E78" strokeWidth={12} fill="none" /></g>}
    <path d="M-170 -200 Q-60 -220 40 -206 L40 -188 Q-60 -202 -170 -184Z" fill="#1A1618" stroke={L} strokeWidth={4} />
    {ga && <path d="M-120 -170 Q0 -190 80 -170" stroke="#FFF" strokeOpacity={0.4} strokeWidth={6} fill="none" />}
    <path d="M150 -250 L130 -290 M150 -250 L196 -286" stroke={L} strokeWidth={8} strokeLinecap="round" /><circle cx={196} cy={-232} r={18} fill={den ? "#FFF6C8" : "#D8D8C8"} stroke={L} strokeWidth={4} />
    {hau && <g><rect x={-238} y={-150} width={30} height={20} rx={4} fill="#FF3A2A" /><Quang x={-224} y={-140} r={120} k={0.6} c="#FF3A2A" /></g>}
    {sot && <g><SotNa x={-180} y={-150} s={0.6} /><SotNa x={-60} y={-160} s={0.55} /></g>}
  </g>
);

/* ---------- xe khách ---------- */
/** xe khách 29 chỗ nhìn ngang, đầu bên phải. gốc = giữa hai trục sát đất, dài ~1100·s. bien = biển tên tuyến trên kính · may = nổ máy (khói ống xả, rung) · cua = cửa giữa mở */
export const XeKhach: React.FC<{ x: number; y: number; s?: number; may?: boolean; cua?: boolean; den?: boolean }> = ({ x, y, s = 1, may, cua, den = true }) => {
  const f = useCurrentFrame(), rung = may ? Math.sin(f * 2.2) * 1.5 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={0} cy={6} rx={600} ry={22} fill="#000" opacity={0.3} />
      {may && vach(4).map((_, i) => { const t = ((f * 0.8 + i * 25) % 100) / 100; return <circle key={i} cx={-560 - t * 160} cy={-40 - t * 60} r={20 + t * 50} fill="#B8C0C8" opacity={0.35 * (1 - t)} />; })}
      <g transform={`translate(0 ${rung})`}>
        <path d="M-560 -80 V-470 Q-560 -500 -530 -500 H470 Q540 -500 556 -440 L580 -200 V-80Z" fill="#F2F2EE" stroke={L} strokeWidth={7} />
        <path d="M-560 -170 H580 V-120 H-560Z" fill="#2A6AA8" /><path d="M-560 -200 H580" stroke="#E8A02A" strokeWidth={10} />
        {vach(7).map((_, i) => <rect key={i} x={-520 + i * 130} y={-440} width={110} height={170} rx={8} fill="#3A4A5E" stroke={L} strokeWidth={5} />)}
        {vach(7).map((_, i) => <path key={`k${i}`} d={`M${-510 + i * 130} -430 l40 0 l-60 150`} stroke="#FFF" strokeOpacity={0.2} strokeWidth={8} />)}
        <path d="M400 -440 H520 Q548 -440 556 -400 L574 -260 H400Z" fill="#4A5E72" stroke={L} strokeWidth={5} />
        <rect x={420} y={-430} width={120} height={36} fill="#1A1A1E" stroke={L} strokeWidth={3} /><Chu x={480} y={-404} s={24} c="#FFB43A" a="middle" b={800}>HÀ NỘI</Chu>
        {cua ? <path d="M250 -460 H360 V-80 H250Z" fill="#1A1E26" stroke={L} strokeWidth={5} /> : <path d="M250 -460 H360 V-80 H250Z" fill="#3A4A5E" stroke={L} strokeWidth={5} />}
        {den && <g><circle cx={566} cy={-150} r={20} fill="#FFF6C8" /><Quang x={600} y={-150} r={300} k={0.6} c="#FFF6C8" /></g>}
        <rect x={-570} y={-150} width={20} height={40} fill="#FF3A2A" />
      </g>
      {[-380, 380].map((c) => <g key={c}><circle cx={c} cy={-60} r={66} fill="#1A1A1E" stroke={L} strokeWidth={6} /><circle cx={c} cy={-60} r={30} fill="#8A9098" /></g>)}
    </g>
  );
};

/* ---------- mâm lễ tạ ---------- */
/** mâm lễ tạ Chầu bày sẵn bán ở góc điện: mâm đồng, oản, hoa cúc vàng, trầu cau, gói vàng mã, giấy giá dán. gốc = tâm mâm */
export const MamLe: React.FC<{ x: number; y: number; s?: number; gia?: boolean }> = ({ x, y, s = 1, gia = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={10} rx={260} ry={70} fill="#B8863A" stroke={L} strokeWidth={6} /><ellipse cy={0} rx={240} ry={58} fill="#D8A84A" stroke={L} strokeWidth={4} />
    {[[-150, -20], [-90, -40], [-120, 10]].map(([a, b], i) => <path key={i} d={`M${a - 30} ${b} Q${a} ${b - 60} ${a + 30} ${b}Z`} fill="#F4ECDA" stroke={L} strokeWidth={3} />)}
    <g transform="translate(20 -30)">{vach(6).map((_, i) => <circle key={i} cx={-40 + (i % 3) * 40} cy={-30 - Math.floor(i / 3) * 34} r={22} fill="#F2C430" stroke={L} strokeWidth={3} />)}</g>
    <rect x={110} y={-80} width={120} height={70} fill="#E8C030" stroke={L} strokeWidth={4} /><rect x={120} y={-70} width={100} height={50} fill={DO} opacity={0.7} />
    <g transform="translate(-30 20)"><ellipse rx={50} ry={14} fill="#2E6A2A" stroke={L} strokeWidth={3} /><ellipse cx={-10} cy={-10} rx={14} ry={10} fill="#D8B84A" stroke={L} strokeWidth={2.4} /></g>
    {gia && <g transform="translate(150 50) rotate(-4)"><rect x={-90} y={-26} width={180} height={52} fill="#FFF" stroke={L} strokeWidth={3} /><Chu x={0} y={10} s={30} c={DO} a="middle" b={800}>3.000.000đ</Chu></g>}
  </g>
);

/* ---------- núi đá vôi, sương ---------- */
/** dãy núi đá vôi Chi Lăng xa, chìm sương. y = chân núi */
export const NuiDa: React.FC<{ y: number; c?: string; c2?: string }> = ({ y, c = "#8A9A98", c2 = "#A8B6B2" }) => (
  <g><path d={`M-300 ${y} L-200 ${y - 300} Q-160 ${y - 380} -100 ${y - 320} L-20 ${y - 460} Q20 ${y - 520} 80 ${y - 430} L160 ${y - 260} L260 ${y - 360} Q300 ${y - 420} 360 ${y - 340} L420 ${y - 200} Z`} fill={c2} />
    <path d={`M300 ${y} L420 ${y - 380} Q470 ${y - 480} 540 ${y - 400} L620 ${y - 300} L720 ${y - 520} Q770 ${y - 600} 840 ${y - 500} L920 ${y - 320} L1020 ${y - 420} Q1080 ${y - 470} 1130 ${y - 380} L1400 ${y} Z`} fill={c} />
    <path d={`M-300 ${y} L1400 ${y} V${y + 40} H-300Z`} fill={c} /></g>
);
/** sương trôi ngang */
export const Suong: React.FC<{ y: number; k?: number; c?: string }> = ({ y, k = 0.5, c = "#E8EEF0" }) => {
  const f = useCurrentFrame();
  return <g opacity={k}>{vach(7).map((_, i) => { const x = ((i * 337 + f * (0.4 + i * 0.1)) % 1900) - 500, yy = y + (i % 3) * 120 - 120, w = 420 + r01(i, 9) * 300; return <ellipse key={i} cx={x} cy={yy} rx={w} ry={60 + r01(i, 4) * 40} fill={c} opacity={0.5} />; })}</g>;
};

/* ---------- màn hình điện thoại (con của DienThoai: khung 300×580) ---------- */
/** biểu đồ nến xanh đỏ nhảy loạn (sàn) */
export const ManNen: React.FC<{ f: number; sap?: boolean }> = ({ f, sap }) => (
  <g><rect width={300} height={580} fill="#10141C" /><Chu x={14} y={34} s={16} c="#C8D0DC" b={700}>COIN/USDT</Chu><Chu x={286} y={34} s={16} c={sap ? "#FF4A4A" : "#3AD88A"} a="end" b={800}>{sap ? "-87.4%" : "+12.6%"}</Chu>
    {vach(16).map((_, i) => { const k = Math.floor(f / 4); const up = sap ? i < 10 && r01(i + k * 0.1, 3) > 0.4 : r01(i + k, 3) > 0.42; const h = 30 + r01(i + k, 5) * 90; const base = sap ? 200 + i * 18 : 380 - i * 10 + Math.sin(i + f / 8) * 30; return <g key={i}><path d={`M${20 + i * 17} ${base - h - 14} V${base + 14}`} stroke={up ? "#3AD88A" : "#FF4A4A"} strokeWidth={2} /><rect x={14 + i * 17} y={base - h} width={12} height={h} fill={up ? "#3AD88A" : "#FF4A4A"} /></g>; })}
    {vach(4).map((_, i) => <path key={i} d={`M0 ${140 + i * 100} H300`} stroke="#2A3040" strokeWidth={1} />)}
    <rect x={20} y={500} width={120} height={50} rx={8} fill="#2AB86A" /><rect x={160} y={500} width={120} height={50} rx={8} fill="#D83A3A" /><Chu x={80} y={532} s={18} c="#FFF" a="middle" b={800}>MUA</Chu><Chu x={220} y={532} s={18} c="#FFF" a="middle" b={800}>BÁN</Chu></g>
);
/** màn hình báo khóa tài khoản: chữ Tây đỏ */
export const ManKhoa: React.FC = () => (
  <g><rect width={300} height={580} fill="#14161E" /><circle cx={150} cy={170} r={56} fill="none" stroke="#FF3A3A" strokeWidth={8} /><path d="M150 136 V182 M150 200 V206" stroke="#FF3A3A" strokeWidth={10} strokeLinecap="round" />
    <Chu x={150} y={280} s={24} c="#FF3A3A" a="middle" b={800}>ACCOUNT FROZEN</Chu><Chu x={150} y={316} s={15} c="#FF6A6A" a="middle" b={600}>Withdrawals suspended.</Chu><Chu x={150} y={340} s={15} c="#FF6A6A" a="middle" b={600}>Platform under review.</Chu>
    <Chu x={150} y={372} s={15} c="#FF6A6A" a="middle" b={600}>Balance: 0.00 USDT</Chu><rect x={40} y={460} width={220} height={50} rx={10} fill="#3A2226" stroke="#FF3A3A" strokeWidth={2} /><Chu x={150} y={492} s={18} c="#FF8A8A" a="middle" b={700}>CONTACT SUPPORT</Chu></g>
);
/** lịch sử chuyển khoản: dòng nào cũng "chuyển Chĩnh" (ngân hàng tự vẽ, không logo) */
export const ManChuyen: React.FC<{ cuon?: number }> = ({ cuon = 0 }) => {
  const D = ["03/12", "21/11", "09/11", "28/10", "15/10", "02/10", "19/09", "30/08", "12/08", "26/07", "08/07"], T = ["80.000.000", "45.000.000", "60.000.000", "38.000.000", "70.000.000", "52.000.000", "40.000.000", "65.000.000", "30.000.000", "25.000.000", "20.000.000"];
  return <g><rect width={300} height={580} fill="#F4F6F8" /><rect width={300} height={64} fill="#1E5A8A" /><Chu x={150} y={42} s={20} c="#FFF" a="middle" b={800}>Lịch sử giao dịch</Chu>
    <g transform={`translate(0 ${-cuon})`}>{D.map((d, i) => <g key={i} transform={`translate(0 ${76 + i * 70})`}><rect x={8} width={284} height={62} rx={8} fill={i === D.length - 1 ? "#FFF2C0" : "#FFF"} stroke="#D8DEE6" strokeWidth={2} /><Chu x={20} y={26} s={16} c="#1A2A3A" b={700}>chuyển Chĩnh</Chu><Chu x={20} y={50} s={13} c="#6A7A8A">{d}</Chu><Chu x={282} y={36} s={16} c="#D8302A" a="end" b={800}>-{T[i]}</Chu></g>)}</g></g>;
};
/** tin nhắn của Chĩnh (ứng dụng nhắn tin tự vẽ) */
export const ManTin: React.FC = () => (
  <g><rect width={300} height={580} fill="#E8EEF4" /><rect width={300} height={64} fill="#2A7ADA" /><circle cx={34} cy={32} r={18} fill="#C8D8E8" /><Chu x={62} y={40} s={20} c="#FFF" b={800}>Chĩnh</Chu>
    <g transform="translate(14 110)"><rect width={210} height={56} rx={14} fill="#FFF" /><Chu x={14} y={34} s={15} c="#1A2A3A">Mẹ ơi con sắp gỡ rồi</Chu></g>
    <g transform="translate(90 190)"><rect width={196} height={56} rx={14} fill="#CFE4FF" /><Chu x={14} y={34} s={15} c="#1A2A3A">Con nghe máy đi con</Chu></g>
    <g transform="translate(14 270)"><rect width={256} height={84} rx={14} fill="#FFF" stroke="#2A7ADA" strokeWidth={3} /><Chu x={14} y={34} s={16} c="#1A2A3A" b={700}>Mẹ chuyển nốt đợt này,</Chu><Chu x={14} y={64} s={16} c="#1A2A3A" b={700}>con gỡ được hết.</Chu></g>
    <Chu x={150} y={390} s={12} c="#8A9AAA" a="middle">03/12 · 23:47</Chu>
    <g transform="translate(70 430)"><rect width={216} height={56} rx={14} fill="#CFE4FF" /><Chu x={14} y={34} s={15} c="#1A2A3A">Chĩnh ơi, mẹ đây</Chu></g><Chu x={278} y={506} s={12} c="#D8302A" a="end">Chưa xem</Chu></g>
);
/** ảnh người ta tiễn con ở sân bay (mạng xã hội tự vẽ) */
export const ManSanBay: React.FC = () => (
  <g><rect width={300} height={580} fill="#F4F4F6" /><circle cx={30} cy={36} r={18} fill="#C8B8A8" /><Chu x={58} y={42} s={15} c="#1A1A2A" b={700}>Chị Hiền</Chu>
    <rect x={0} y={70} width={300} height={300} fill="#BCD8EE" /><path d="M0 300 H300 V370 H0Z" fill="#9AA4AE" /><path d="M40 200 L260 170 L250 186 L60 214Z" fill="#F4F6F8" stroke="#6A7A8A" strokeWidth={2} /><path d="M140 186 L120 140 L150 182Z M150 184 L200 230 L170 190Z" fill="#E8ECF0" stroke="#6A7A8A" strokeWidth={2} />
    {[[90, 300, "#C84A4A"], [130, 300, "#4A6A9A"], [170, 304, "#8A8A4A"]].map(([x, y, c], i) => <g key={i}><circle cx={x as number} cy={(y as number) - 64} r={13} fill="#E0B08A" /><rect x={(x as number) - 14} y={(y as number) - 50} width={28} height={50} rx={6} fill={c as string} /></g>)}
    <Chu x={14} y={402} s={15} c="#1A1A2A" b={700}>Tiễn con lên đường sang Hàn</Chu><Chu x={14} y={428} s={13} c="#6A6A7A">128 thích · 46 bình luận</Chu></g>
);

/* ---------- giấy hẹn ---------- */
/** giấy hẹn viết tay trên giấy học sinh kẻ ô li: "Hẹn anh Hới ... còn 20.000.000" */
export const GiayHen: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-200} y={-140} width={400} height={280} fill="#F6F4EE" stroke={L} strokeWidth={4} />{vach(9).map((_, i) => <path key={i} d={`M-190 ${-110 + i * 28} H190`} stroke="#9AB4D8" strokeWidth={1.6} />)}<path d="M-150 -140 V140" stroke="#D88A8A" strokeWidth={2} />
    <Chu x={0} y={-96} s={26} c="#1E2A6A" a="middle" b={800} n>GIẤY HẸN</Chu><Chu x={-140} y={-40} s={22} c="#1E2A6A" n>Hẹn anh Hới hụi tháng 10</Chu><Chu x={-140} y={-6} s={22} c="#1E2A6A" n>còn thiếu 20.000.000 đ</Chu><Chu x={-140} y={28} s={22} c="#1E2A6A" n>hẹn 15 tháng 11 trả đủ.</Chu><Chu x={170} y={96} s={24} c="#1E2A6A" a="end" n>Thiềng</Chu><path d="M70 104 q30 -20 60 0 t60 -6" stroke="#1E2A6A" strokeWidth={2.4} fill="none" />
  </g>
);

/* ---------- ảnh ra đồng treo tường ---------- */
/** ảnh lồng khung: cô Thiềng trẻ ngày ra đồng (áo vàng, khăn vàng) đứng cạnh bà Mến, sau là cổng đền; ảnh cũ ngả màu. gốc = tâm, 300×380 */
export const AnhRaDong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-160} y={-200} width={320} height={400} fill="#6A3E1E" stroke={L} strokeWidth={6} /><rect x={-136} y={-176} width={272} height={352} fill="#D8C49A" />
    <path d="M-136 -60 H136 V176 H-136Z" fill="#B8A07A" /><path d="M-110 -60 V-150 Q0 -190 110 -150 V-60" fill="#A86A4A" stroke="#5A3A22" strokeWidth={4} /><rect x={-40} y={-120} width={80} height={60} fill="#5A3A22" />
    <g><circle cx={-50} cy={0} r={30} fill="#E8C4A0" /><path d="M-82 -4 Q-50 -44 -18 -4 Q-50 -20 -82 -4Z" fill={VANG} /><path d="M-90 40 Q-50 26 -10 40 L-4 176 H-96Z" fill={VANG} /><path d="M-70 40 L-50 70 L-30 40" stroke={DO} strokeWidth={5} fill="none" /><path d="M-62 4 q12 6 24 0" stroke="#7A4A3A" strokeWidth={2} fill="none" /></g>
    <g><circle cx={50} cy={6} r={28} fill="#E0BC98" /><path d="M22 -4 Q50 -34 78 -4 Q50 -16 22 -4Z" fill="#5A3A22" /><path d="M14 44 Q50 32 86 44 L92 176 H8Z" fill="#7A5234" /><path d="M40 10 q10 5 20 0" stroke="#6A3A2A" strokeWidth={2} fill="none" /></g>
    <rect x={-136} y={-176} width={272} height={352} fill="#C8A060" opacity={0.18} /><path d="M-136 -176 L-80 -176 L-136 -120Z" fill="#F6EED8" opacity={0.4} />
  </g>
);

/* ---------- cửa cuốn ---------- */
/** cửa cuốn tôn xám mặt tiền nhà ống. x0..x1 bề ngang, y0 đỉnh, y1 sàn, ha = phần kéo lên (0 đóng kín → 1 mở hết) */
export const CuaCuon: React.FC<{ x0: number; x1: number; y0: number; y1: number; ha?: number; toi?: boolean }> = ({ x0, x1, y0, y1, ha = 0, toi }) => {
  const yb = y0 + (y1 - y0) * (1 - ha);
  return <g strokeLinejoin="round"><rect x={x0 - 14} y={y0 - 50} width={x1 - x0 + 28} height={56} fill={toi ? "#3A3E46" : "#8A9098"} stroke={L} strokeWidth={5} /><path d={`M${x0} ${y0} H${x1} V${yb} H${x0}Z`} fill={toi ? "#4A5058" : "#A8AEB6"} stroke={L} strokeWidth={5} />{vach(Math.max(0, Math.floor((yb - y0) / 22))).map((_, i) => <path key={i} d={`M${x0} ${y0 + 12 + i * 22} H${x1}`} stroke={toi ? "#3A3E46" : "#8A9098"} strokeWidth={4} />)}<rect x={(x0 + x1) / 2 - 30} y={yb - 20} width={60} height={14} rx={4} fill="#2A2A30" /></g>;
};

/* ---------- điện thoại cầm tay nhỏ (trong cảnh rộng) ---------- */
export const DtNho: React.FC<{ x: number; y: number; s?: number; r?: number; mau?: string }> = ({ x, y, s = 1, r = 0, mau = "#9ACBFF" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Quang x={0} y={0} r={90} k={0.5} c={mau} /><rect x={-16} y={-30} width={32} height={60} rx={5} fill="#1A1A1E" stroke={L} strokeWidth={2.4} /><rect x={-12} y={-25} width={24} height={50} rx={3} fill={mau} /></g>
);

/* ---------- gạch hoa nền ---------- */
/** nền gạch hoa xi măng (điện, nhà ống): từ y0 xuống; toi = đêm */
export const GachHoa: React.FC<{ y0: number; toi?: boolean; c?: [string, string] }> = ({ y0, toi, c = ["#C8B89A", "#9A6A4A"] }) => {
  const a = toi ? "#5A5042" : c[0], b = toi ? "#3E3026" : c[1];
  return <g><path d={`M-300 ${y0} H1380 V2300 H-300Z`} fill={a} />{vach(14).map((_, i) => <path key={i} d={`M${-900 + i * 200} 2300 L${300 + i * 50} ${y0}`} stroke={b} strokeWidth={3} opacity={0.6} />)}{[0, 60, 150, 280, 460, 700].map((d) => <path key={d} d={`M-300 ${y0 + d} H1380`} stroke={b} strokeWidth={3} opacity={0.6} />)}
    {vach(12).map((_, i) => <circle key={`h${i}`} cx={-200 + (i % 6) * 280 + (i > 5 ? 140 : 0)} cy={y0 + (i > 5 ? 520 : 210)} r={i > 5 ? 50 : 30} fill="none" stroke={b} strokeWidth={4} opacity={0.5} />)}</g>;
};
/** chiếu cói hoa đỏ trải nền điện (tứ giác) */
export const ChieuHoa: React.FC<{ q: [P2, P2, P2, P2] }> = ({ q }) => {
  const [a, b, c, d] = q;
  return <g strokeLinejoin="round"><path d={`M${a.join(" ")} L${b.join(" ")} L${c.join(" ")} L${d.join(" ")}Z`} fill="#E2C884" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => { const u = (i + 0.5) / 10; return <path key={i} d={`M${a[0] + (b[0] - a[0]) * u} ${a[1] + (b[1] - a[1]) * u} L${d[0] + (c[0] - d[0]) * u} ${d[1] + (c[1] - d[1]) * u}`} stroke="#C8AA66" strokeWidth={3} />; })}
    {[0.12, 0.88].map((w) => <path key={w} d={`M${a[0] + (d[0] - a[0]) * w} ${a[1] + (d[1] - a[1]) * w} L${b[0] + (c[0] - b[0]) * w} ${b[1] + (c[1] - b[1]) * w}`} stroke={DO} strokeWidth={14} />)}
    {vach(6).map((_, i) => { const u = 0.2 + (i % 3) * 0.3, w = i < 3 ? 0.35 : 0.7, px = a[0] + (b[0] - a[0]) * u + (d[0] - a[0]) * w + ((c[0] - d[0]) - (b[0] - a[0])) * u * w, py = a[1] + (d[1] - a[1]) * w; return <g key={i} transform={`translate(${px} ${py}) scale(1 0.45)`} opacity={0.55}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-16} rx={8} ry={16} fill={DO} transform={`rotate(${r})`} />)}<circle r={6} fill="#E8B030" /></g>; })}</g>;
};
export const TUONG = [NGOC, NGOC_D] as const;
export { VANG, VANG_D, VANG_S, DO, DO_D };
