import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, DenDau, FONT, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { L, vach, type P2 } from "./NhaMaNguoi";

/* Đồ vật dùng chung tập "Nhà mã ba tầng đốt cho mẹ, tháng sau tôi gặp lại nó ở đám khác". Gốc tọa độ ghi ở từng món.
 * NHÀ MÃ BA TẦNG giấy màu (tường kem hồng, cột đỏ, mái ngói giấy đỏ cong, viền kim tuyến), CÁI MÁY KHÂU GIẤY trên ban công tầng hai,
 *   bánh đà tô bút đen nét run (dấu nhận ra). Ô TÔ GIẤY đen viền vàng, KÉT TIỀN GIẤY đỏ khóa số vàng.
 * LÒ HÓA gạch xây kín, cửa sắt đen tán đinh, ống khói gạch; khói đen kịt (lốp xe) khác khói trắng (rơm).
 * MÁY KHÂU CHÂN ĐẠP thật của mẹ (đầu máy đen chữ vàng, bánh đà bên hông, chân gang, bàn đạp lưới).
 * VÁCH 31 LÁ SỚ giấy vàng viền đỏ ghim thành hàng, góc lá nào cũng có số điện thoại bút đỏ (không đọc được đủ số).
 * Bảng màu tập: giấy mã đỏ son vàng kim, gạch lò nâu đỏ, khói đen; nhà Lượm đèn thờ đỏ trong đêm xanh; kho đèn tuýp xanh lạnh; canh hầu vàng nến. */
export { Chieu, Chu, DaiToi, DenDau, FONT, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas };

/* ---------- nhà mã ---------- */
const GIAY = "#F4E2C4", GIAY_D = "#D8B88A", SON = "#C8282A", SON_D = "#8A1616", KIM = "#F2C84A", KIM_D = "#B8862A", NGOI = "#B8302A";
/** máy khâu giấy bé xíu (đặt trên ban công): gốc = giữa đáy chân, cao ~70·s. Bánh đà tô bút đen nét run */
export const MayKhauGiay: React.FC<{ x: number; y: number; s?: number; chay?: number }> = ({ x, y, s = 1, chay = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-34 0 L-30 -30 M30 0 L26 -30" stroke="#5A4A3A" strokeWidth={4} /><rect x={-40} y={-36} width={80} height={8} fill="#B88A5A" stroke={L} strokeWidth={2} />
    <path d="M-30 -36 V-58 Q-30 -66 -20 -66 H18 Q26 -66 26 -58 V-44 H10 V-36Z" fill="#2A2628" stroke={L} strokeWidth={2.4} /><path d="M-24 -60 H10" stroke={KIM} strokeWidth={2} />
    <g transform="translate(26 -52)"><path d="M-12 1 Q-11 -11 0 -12 Q12 -11 11 1 Q10 12 -1 11 Q-12 11 -12 1Z" fill="#E8DCC4" stroke="#1A1416" strokeWidth={2.6} /><path d="M-8 0 Q-7 -8 1 -8 Q8 -6 7 1 Q6 8 -1 7 Q-9 7 -8 0" stroke="#1A1416" strokeWidth={2.2} fill="none" /></g>
    {chay > 0 && <path d="M-30 -36 V-66 H26 V-36Z" fill="#2A1E18" opacity={chay * 0.7} />}
  </g>
);
type NhaMaP = { x: number; y: number; s?: number; so?: "me" | "chiem" | "none"; khoi?: boolean; may?: boolean; mayCo?: boolean; nghieng?: number; khongMay?: boolean };
/** NHÀ MÃ BA TẦNG: gốc = giữa đáy, rộng ~440·s, cao ~780·s. so: lá sớ dán cửa ("me" chữ viết tay, "chiem" sớ mới, cửa sơn lại, còn sót mẩu giấy trắng).
 *  khoi: ám khói. may: máy khâu giấy trên ban công tầng hai (mặc định có) */
export const NhaMa: React.FC<NhaMaP> = ({ x, y, s = 1, so = "none", khoi, may = true, nghieng = 0 }) => {
  const f = useCurrentFrame();
  const Mai: React.FC<{ y0: number; w: number }> = ({ y0, w }) => <g><path d={`M${-w / 2 - 34} ${y0} Q${-w / 2 - 50} ${y0 - 14} ${-w / 2 - 60} ${y0 - 34} L${-w / 2 + 10} ${y0 - 70} H${w / 2 - 10} L${w / 2 + 60} ${y0 - 34} Q${w / 2 + 50} ${y0 - 14} ${w / 2 + 34} ${y0}Z`} fill={NGOI} stroke={L} strokeWidth={4} />{vach(Math.round(w / 22)).map((_, i) => <path key={i} d={`M${-w / 2 + 4 + i * 22} ${y0 - 66} L${-w / 2 - 6 + i * 24} ${y0 - 4}`} stroke="#8A1C1C" strokeWidth={2.4} />)}<path d={`M${-w / 2 - 34} ${y0} H${w / 2 + 34}`} stroke={KIM} strokeWidth={5} /><path d={`M${-w / 2 + 10} ${y0 - 70} H${w / 2 - 10}`} stroke={KIM_D} strokeWidth={6} /></g>;
  const Cua: React.FC<{ x0: number; y0: number; w: number; h: number }> = ({ x0, y0, w, h }) => <g><rect x={x0 - w / 2} y={y0 - h} width={w} height={h} fill="#7AB4D8" stroke={L} strokeWidth={3} /><path d={`M${x0} ${y0 - h} V${y0} M${x0 - w / 2} ${y0 - h / 2} H${x0 + w / 2}`} stroke={KIM} strokeWidth={3} /><path d={`M${x0 - w / 2 + 4} ${y0 - h + 4} l${w * 0.3} ${h * 0.3}`} stroke="#E8F6FF" strokeWidth={3} opacity={0.8} /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${nghieng}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={260} ry={22} fill="#000" opacity={0.2} />
      {/* tầng một */}
      <rect x={-200} y={-250} width={400} height={250} fill={GIAY} stroke={L} strokeWidth={4} />
      {[-200, -120, 120, 200].map((c) => <g key={c}><rect x={c - 14} y={-250} width={28} height={250} fill={SON} stroke={L} strokeWidth={3} /><path d={`M${c - 14} -20 H${c + 14} M${c - 14} -232 H${c + 14}`} stroke={KIM} strokeWidth={4} /></g>)}
      <Cua x0={-160} y0={-80} w={56} h={100} /><Cua x0={160} y0={-80} w={56} h={100} />
      {/* cửa chính */}
      <rect x={-70} y={-200} width={140} height={200} fill={so === "chiem" ? "#E02A26" : "#B82A26"} stroke={L} strokeWidth={4} /><path d="M0 -200 V0" stroke={L} strokeWidth={3} />{[-46, 46].map((c) => <circle key={c} cx={c / 6} cy={-96} r={5} fill={KIM} stroke={L} strokeWidth={1.4} />)}
      {[-1, 1].map((k) => vach(3).map((_, i) => <rect key={`${k}${i}`} x={k > 0 ? 12 : -58} y={-186 + i * 60} width={46} height={44} fill="none" stroke={KIM_D} strokeWidth={2.4} />))}
      {so === "me" && <g transform="translate(0 -150)"><rect x={-26} y={-44} width={52} height={92} fill="#F6E6A8" stroke={SON_D} strokeWidth={3} />{vach(5).map((_, i) => <path key={i} d={`M-16 ${-30 + i * 16} q8 -3 16 0 t16 0`} stroke="#2A2A6A" strokeWidth={2} fill="none" />)}</g>}
      {so === "chiem" && <g transform="translate(0 -150)"><rect x={-28} y={-40} width={56} height={84} fill="#F8E8A8" stroke={SON_D} strokeWidth={3} />{vach(5).map((_, i) => <rect key={i} x={-18} y={-30 + i * 15} width={36} height={4} fill="#3A3A3A" />)}<path d="M-30 44 L-22 56 L-8 48 L4 58 L14 46" fill="#FFFFFF" stroke={L} strokeWidth={1.8} /></g>}
      {/* bậc */}<rect x={-110} y={-6} width={220} height={12} fill="#D8C8A8" stroke={L} strokeWidth={2.4} />
      <Mai y0={-250} w={420} />
      {/* tầng hai: ban công giữa */}
      <rect x={-170} y={-480} width={340} height={170} fill="#F2D4D0" stroke={L} strokeWidth={4} />
      {[-170, 170].map((c) => <rect key={c} x={c - 12} y={-480} width={24} height={170} fill={SON} stroke={L} strokeWidth={3} />)}
      <Cua x0={-110} y0={-340} w={60} h={104} /><Cua x0={110} y0={-340} w={60} h={104} /><rect x={-44} y={-460} width={88} height={130} fill="#8A2A26" stroke={L} strokeWidth={3} />
      {/* ban công nhô ra, máy khâu giấy đứng trên sàn ban công */}
      <path d="M-120 -320 H120 L132 -300 H-132Z" fill={GIAY_D} stroke={L} strokeWidth={3} />
      {may && <MayKhauGiay x={-50} y={-320} s={1} />}
      <path d="M-128 -300 V-360 H128 V-300" fill="none" stroke={KIM_D} strokeWidth={5} />{vach(13).map((_, i) => <path key={i} d={`M${-120 + i * 20} -302 V-356`} stroke={KIM} strokeWidth={3} />)}
      <Mai y0={-470} w={360} />
      {/* tầng ba */}
      <rect x={-120} y={-660} width={240} height={130} fill={GIAY} stroke={L} strokeWidth={4} />{[-120, 120].map((c) => <rect key={c} x={c - 10} y={-660} width={20} height={130} fill={SON} stroke={L} strokeWidth={3} />)}
      <Cua x0={0} y0={-560} w={70} h={80} />
      <Mai y0={-660} w={260} />
      <path d="M0 -730 V-790" stroke={KIM_D} strokeWidth={4} /><circle cx={0} cy={-796} r={12} fill={KIM} stroke={L} strokeWidth={2.4} />
      {/* nếp gấp giấy, ánh kim tuyến lấp lánh */}
      {vach(10).map((_, i) => <circle key={i} cx={-200 + r01(i, 3) * 400} cy={-700 + r01(i, 4) * 680} r={2 + Math.abs(Math.sin(f / 9 + i)) * 3} fill="#FFF8D0" opacity={0.7} />)}
      {khoi && <g fill="#1A1414" opacity={0.42}>{vach(9).map((_, i) => <ellipse key={i} cx={-200 + r01(i, 7) * 400} cy={-680 + r01(i, 8) * 660} rx={40 + r01(i, 9) * 50} ry={20 + r01(i, 6) * 30} />)}</g>}
    </g>
  );
};
/** Ô TÔ GIẤY (sedan đen viền vàng): gốc = giữa đáy bánh, rộng ~420·s */
export const OTo: React.FC<{ x: number; y: number; s?: number; khoi?: boolean; flip?: boolean }> = ({ x, y, s = 1, khoi, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={220} ry={16} fill="#000" opacity={0.2} />
    <path d="M-210 -40 Q-212 -100 -160 -104 L-100 -108 Q-70 -170 0 -172 Q80 -172 110 -108 L180 -100 Q214 -94 212 -40Z" fill="#1E1C22" stroke={L} strokeWidth={4} />
    <path d="M-86 -110 Q-62 -158 -6 -160 V-110Z M6 -110 V-160 Q66 -158 92 -110Z" fill="#9AC4DC" stroke={KIM} strokeWidth={3} />
    <path d="M-210 -70 H212" stroke={KIM} strokeWidth={4} /><rect x={180} y={-90} width={30} height={14} fill="#FFF4C0" stroke={L} strokeWidth={2} /><rect x={-212} y={-90} width={22} height={14} fill="#E02A26" stroke={L} strokeWidth={2} />
    {[-130, 130].map((c) => <g key={c}><circle cx={c} cy={-30} r={34} fill="#141216" stroke={L} strokeWidth={4} /><circle cx={c} cy={-30} r={16} fill={KIM} stroke={L} strokeWidth={2.4} /></g>)}
    {khoi && <g fill="#000" opacity={0.35}><ellipse cx={-60} cy={-120} rx={60} ry={24} /><ellipse cx={120} cy={-60} rx={50} ry={20} /></g>}
  </g>
);
/** KÉT TIỀN GIẤY đỏ, khóa số vàng: gốc = giữa đáy, rộng ~200·s */
export const KetTien: React.FC<{ x: number; y: number; s?: number; khoi?: boolean }> = ({ x, y, s = 1, khoi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={110} ry={10} fill="#000" opacity={0.2} /><rect x={-100} y={-210} width={200} height={210} rx={10} fill="#B8242A" stroke={L} strokeWidth={4} /><rect x={-82} y={-192} width={164} height={174} rx={6} fill="#D8302E" stroke={KIM} strokeWidth={4} />
    <circle cx={0} cy={-110} r={34} fill={KIM} stroke={L} strokeWidth={3} /><circle cx={0} cy={-110} r={20} fill={KIM_D} />{vach(12).map((_, i) => <path key={i} d="M0 -142 v8" stroke={L} strokeWidth={2} transform={`rotate(${i * 30} 0 -110)`} />)}
    <rect x={50} y={-140} width={14} height={60} rx={6} fill={KIM} stroke={L} strokeWidth={2} />{khoi && <rect x={-100} y={-210} width={200} height={110} fill="#000" opacity={0.3} />}
  </g>
);

/* ---------- lò hóa ---------- */
/** khói bốc từ (x,y): den = khói đen kịt (giấy sơn, lốp), trắng = rơm. k: độ đặc, h: chiều cao cột */
export const Khoi: React.FC<{ x: number; y: number; den?: boolean; k?: number; h?: number; s?: number; gio?: number }> = ({ x, y, den = true, k = 1, h = 900, s = 1, gio = 1 }) => {
  const f = useCurrentFrame();
  return <g>{vach(16).map((_, i) => { const t = ((f / 70 + i / 16) % 1), r = (40 + t * 220) * s; return <circle key={i} cx={x + Math.sin(i * 1.7 + f / 30) * 30 * t + t * t * 260 * gio} cy={y - t * h} r={r} fill={den ? (i % 3 ? "#1A1618" : "#2E2A2C") : (i % 3 ? "#E6E8EA" : "#C8CCD0")} opacity={k * (den ? 0.88 : 0.55) * (1 - t * 0.8)} />; })}</g>;
};
/** LÒ HÓA gạch xây kín: gốc = giữa đáy, rộng ~600·s, thân cao ~440·s, ống khói đến ~-1000·s (ong: chiều cao ống).
 *  sang: khe cửa sáng lửa · mo: cửa sắt mở (0..1) · khoi: "den" | "trang" | none · sau: nhìn từ phía SAU, cửa sau nhỏ (mo dùng cho cửa sau) · dap: bị đập dở */
export const Lo: React.FC<{ x: number; y: number; s?: number; sang?: number; mo?: number; khoi?: "den" | "trang"; ong?: number; sau?: boolean; dap?: number; kKhoi?: number }> = ({ x, y, s = 1, sang = 0, mo = 0, khoi, ong = 1000, sau, dap = 0, kKhoi = 1 }) => {
  const f = useCurrentFrame(), lua = 0.7 + 0.3 * Math.sin(f / 3) * Math.sin(f / 7);
  const gach = (x0: number, y0: number, w: number, h: number, key: string) => <g key={key}>{vach(Math.floor(h / 34)).map((_, i) => <path key={i} d={`M${x0} ${y0 + i * 34} H${x0 + w}`} stroke="#5A2A1A" strokeWidth={2.4} />)}{vach(Math.floor(h / 34)).map((_, i) => vach(Math.floor(w / 70)).map((__, j) => <path key={`${i}-${j}`} d={`M${x0 + j * 70 + (i % 2) * 35} ${y0 + i * 34} v34`} stroke="#5A2A1A" strokeWidth={2.4} />))}</g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {khoi && <Khoi x={sau ? -170 : 170} y={-ong + 20} den={khoi === "den"} k={kKhoi} h={1100} s={1.1} />}
      {/* ống khói */}<rect x={(sau ? -170 : 170) - 50} y={-ong} width={100} height={ong - 380} fill="#8A3E26" stroke={L} strokeWidth={5} />{gach((sau ? -170 : 170) - 50, -ong, 100, ong - 400, "o")}<rect x={(sau ? -170 : 170) - 62} y={-ong - 20} width={124} height={30} fill="#5A2A1A" stroke={L} strokeWidth={4} />
      <ellipse cy={6} rx={340} ry={24} fill="#000" opacity={0.3} />
      {/* thân lò: khối gạch mái vòm thấp */}
      <path d="M-300 0 V-340 Q-300 -440 0 -450 Q300 -440 300 -340 V0Z" fill="#A24A2C" stroke={L} strokeWidth={6} />
      <g clipPath="none">{gach(-296, -330, 592, 330, "t")}</g>
      <path d="M-300 -340 Q-300 -440 0 -450 Q300 -440 300 -340" stroke="#C8684A" strokeWidth={8} fill="none" opacity={0.6} />
      {vach(6).map((_, i) => <ellipse key={i} cx={-240 + r01(i, 2) * 480} cy={-300 + r01(i, 3) * 260} rx={50} ry={26} fill="#1A1010" opacity={0.25} />)}
      {!sau ? <g>
        {/* cửa sắt chính: vòm, tán đinh */}
        <path d="M-130 0 V-220 Q-130 -300 0 -304 Q130 -300 130 -220 V0Z" fill="#2A0E08" stroke={L} strokeWidth={6} />
        {(sang > 0 || mo > 0) && <g><Quang x={0} y={-140} r={360} k={Math.max(sang, mo) * lua} c="#FF8A2A" /><path d="M-120 0 V-220 Q-120 -290 0 -294 Q120 -290 120 -220 V0Z" fill="#FF7A1A" opacity={mo * lua} />{mo > 0.3 && vach(7).map((_, i) => <path key={i} d={`M${-100 + i * 32} 0 Q${-110 + i * 32 + Math.sin(f / 3 + i) * 20} -120 ${-96 + i * 32} ${-200 - (i % 3) * 30}`} stroke="#FFD24A" strokeWidth={14} fill="none" strokeLinecap="round" opacity={mo} />)}</g>}
        <g transform={`translate(-130 0) scale(${1 - mo * 0.85} 1)`}><path d="M0 0 V-220 Q0 -300 130 -304 V0Z" fill="#26201E" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <circle key={i} cx={20} cy={-30 - i * 50} r={6} fill="#5A5250" />)}<path d="M10 -150 H120" stroke="#3E3634" strokeWidth={10} /></g>
        <g transform={`translate(130 0) scale(${1 - mo * 0.85} 1)`}><path d="M0 0 V-220 Q0 -300 -130 -304 V0Z" fill="#2A2422" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <circle key={i} cx={-20} cy={-30 - i * 50} r={6} fill="#5A5250" />)}<path d="M-10 -150 H-120" stroke="#3E3634" strokeWidth={10} /><rect x={-30} y={-170} width={26} height={44} rx={4} fill="#6A625E" stroke={L} strokeWidth={2.4} /></g>
        {sang > 0 && mo < 0.1 && <g><path d="M-2 -300 V0" stroke="#FFB040" strokeWidth={6 * sang * lua} opacity={0.9} /><path d="M-130 -4 H130" stroke="#FF9A2A" strokeWidth={8 * sang * lua} opacity={0.9} /></g>}
      </g> : <g>
        {/* cửa sau nhỏ, vuông, có then cài */}
        <rect x={40} y={-200} width={170} height={170} fill="#1A0A06" stroke={L} strokeWidth={6} />
        {mo > 0 && <g><Quang x={125} y={-110} r={260} k={0.7 * lua} c="#FF8A2A" /><rect x={50} y={-190} width={150} height={150} fill="#E86A1A" opacity={0.75 * lua} />{vach(8).map((_, i) => <path key={i} d={`M${60 + i * 18} -42 l${8 + (i % 3) * 4} -${30 + (i % 4) * 12}`} stroke="#F6E07A" strokeWidth={5} strokeLinecap="round" />)}<path d="M60 -60 Q125 -90 190 -60 V-42 H60Z" fill="#C89A3A" opacity={0.85} /></g>}
        <g transform={`translate(40 -200) scale(${1 - mo * 0.9} 1)`}><rect width={170} height={170} fill="#2A2422" stroke={L} strokeWidth={5} /><path d="M20 85 H150" stroke="#5A5250" strokeWidth={12} />{vach(4).map((_, i) => <circle key={i} cx={14} cy={20 + i * 44} r={6} fill="#5A5250" />)}</g>
      </g>}
      {dap > 0 && <g><path d={`M-300 -340 Q-300 -440 0 -450 L40 ${-450 + dap * 200} L-60 ${-400 + dap * 260} L-180 ${-380 + dap * 220} L-300 ${-300 + dap * 160}Z`} fill="#3A2A24" stroke={L} strokeWidth={5} />{vach(14).map((_, i) => <rect key={i} x={-340 + r01(i, 5) * 500} y={-30 + r01(i, 6) * 40} width={40 + r01(i, 7) * 30} height={22} fill="#A24A2C" stroke={L} strokeWidth={3} transform={`rotate(${r01(i, 8) * 40 - 20} ${-320 + r01(i, 5) * 500} 0)`} />)}</g>}
    </g>
  );
};
/** sợi dây căng ngang sân (cọc tre hai đầu, dải vải trắng buộc): từ x0 tới x1 ở độ cao y */
export const DayCang: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 160 }) => (
  <g strokeLinejoin="round">{[x0, x1].map((c) => <g key={c}><path d={`M${c} ${y + h} V${y - 10}`} stroke={L} strokeWidth={16} /><path d={`M${c} ${y + h} V${y - 10}`} stroke="#C8A868" strokeWidth={10} /></g>)}<path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y + 30} ${x1} ${y}`} stroke="#3A2E24" strokeWidth={6} fill="none" />{vach(Math.floor((x1 - x0) / 120)).map((_, i) => { const t = (i + 0.5) / Math.floor((x1 - x0) / 120), xx = x0 + (x1 - x0) * t, yy = y + 30 * 4 * t * (1 - t); return <path key={i} d={`M${xx} ${yy} l-8 34 l16 0Z`} fill="#F2EEE4" stroke={L} strokeWidth={2} />; })}</g>
);
/** bó mồi đang cháy cầm tay (bó que tẩm, đầu lửa vàng cam): gốc = bàn tay, cán dài ~150·s đi xuống */
export const BoMoi: React.FC<{ x: number; y: number; s?: number; r?: number; k?: number }> = ({ x, y, s = 1, r = 0, k = 1 }) => {
  const f = useCurrentFrame(), a = Math.sin(f / 2.6) * 6;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Quang x={0} y={-90} r={240} k={0.75 * k} c="#FFA040" /><path d="M-10 90 L-6 -40 M0 90 V-44 M10 90 L6 -40" stroke="#6A4A2A" strokeWidth={6} /><path d="M-14 40 H14" stroke="#C8282A" strokeWidth={8} />
    <path d={`M-18 -40 Q${-24 + a} -100 ${a * 0.6} -150 Q${22 - a} -100 18 -40Z`} fill="#FF8A2A" /><path d={`M-9 -44 Q${-10 + a} -84 ${a * 0.4} -112 Q${10 - a} -84 9 -44Z`} fill="#FFE27A" />{vach(4).map((_, i) => { const t = (f / 24 + i / 4) % 1; return <circle key={i} cx={Math.sin(f / 5 + i * 2) * 20} cy={-120 - t * 120} r={3} fill="#FFD27A" opacity={1 - t} />; })}</g>;
};

/* ---------- nhà Lượm ---------- */
/** MÁY KHÂU CHÂN ĐẠP thật: gốc = giữa sàn dưới chân máy, rộng bàn ~380·s. khan: phủ khăn · quay: bánh đà bên hông quay (độ) · dap: bàn đạp nghiêng (độ) */
export const MayKhau: React.FC<{ x: number; y: number; s?: number; khan?: boolean; quay?: number; dap?: number; vai?: boolean }> = ({ x, y, s = 1, khan, quay = 0, dap = 0, vai = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={220} ry={16} fill="#000" opacity={0.25} />
    {/* chân gang hai bên, chữ X lượn */}
    {[-150, 150].map((c) => <g key={c}><path d={`M${c - 30} 0 Q${c} -120 ${c - 20} -250 M${c + 30} 0 Q${c} -120 ${c + 20} -250`} stroke={L} strokeWidth={14} fill="none" /><path d={`M${c - 30} 0 Q${c} -120 ${c - 20} -250 M${c + 30} 0 Q${c} -120 ${c + 20} -250`} stroke="#2A2628" strokeWidth={8} fill="none" /><circle cx={c} cy={-130} r={16} fill="none" stroke="#2A2628" strokeWidth={6} /></g>)}
    {/* bánh đà lớn dưới gầm (bên phải) và dây curoa */}
    <g transform={`translate(120 -130) rotate(${quay * 0.5})`}><circle r={64} fill="none" stroke={L} strokeWidth={12} /><circle r={64} fill="none" stroke="#2E2A2C" strokeWidth={7} />{[0, 60, 120].map((a) => <path key={a} d="M-60 0 H60" stroke="#2E2A2C" strokeWidth={6} transform={`rotate(${a})`} />)}<circle r={10} fill="#5A5254" /></g>
    {/* bàn đạp lưới */}
    <g transform={`translate(0 -40) rotate(${dap})`}><rect x={-120} y={-14} width={240} height={28} rx={4} fill="#2A2628" stroke={L} strokeWidth={4} />{vach(11).map((_, i) => <path key={i} d={`M${-110 + i * 22} -10 v20`} stroke="#5A5254" strokeWidth={3} />)}</g>
    <path d="M120 -190 L60 -330" stroke="#6A4A2A" strokeWidth={3} />
    {/* mặt bàn gỗ, hộc kéo */}
    <rect x={-190} y={-290} width={380} height={40} rx={4} fill="#7A4A26" stroke={L} strokeWidth={5} /><rect x={-180} y={-252} width={90} height={56} fill="#6A3E1E" stroke={L} strokeWidth={4} /><circle cx={-135} cy={-224} r={5} fill="#C8A040" />
    {khan ? <g>
      <path d="M-170 -290 Q-160 -470 -40 -486 Q120 -494 150 -420 Q176 -360 178 -290 L190 -200 Q100 -214 0 -196 Q-100 -214 -196 -200Z" fill="#D8C8A8" stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <path key={i} d={`M${-150 + i * 56} -206 Q${-140 + i * 56} -320 ${-120 + i * 50} -430`} stroke="#B8A888" strokeWidth={3} fill="none" />)}
      <g transform={`translate(176 -400) rotate(${quay})`}><circle r={40} fill="#3A3436" stroke={L} strokeWidth={5} /><circle r={26} fill="none" stroke="#7A7274" strokeWidth={4} /><path d="M-36 0 H36 M0 -36 V36" stroke="#7A7274" strokeWidth={6} /><circle cx={22} cy={-22} r={6} fill="#C8A040" /></g>
    </g> : <g>
      {/* đầu máy đen chữ vàng */}
      <path d="M-150 -290 V-400 Q-150 -440 -110 -440 H110 Q150 -440 150 -400 V-340 H80 V-290Z" fill="#1E1A1C" stroke={L} strokeWidth={5} />
      <path d="M-120 -420 H100" stroke={KIM} strokeWidth={4} /><path d="M-100 -404 Q-60 -396 -20 -404 Q20 -412 60 -404" stroke={KIM} strokeWidth={3} fill="none" /><path d="M-60 -370 q20 -14 40 0 t40 0 t40 0" stroke={KIM} strokeWidth={3} fill="none" />
      <rect x={-140} y={-344} width={24} height={60} fill="#2A2628" stroke={L} strokeWidth={3} /><path d="M-128 -284 V-262" stroke="#C8C8C8" strokeWidth={4} />
      <g transform={`translate(176 -394) rotate(${quay})`}><circle r={40} fill="#3A3436" stroke={L} strokeWidth={5} /><circle r={26} fill="none" stroke="#7A7274" strokeWidth={4} /><path d="M-36 0 H36 M0 -36 V36" stroke="#7A7274" strokeWidth={6} /><circle cx={22} cy={-22} r={6} fill="#C8A040" /></g>
      <path d="M-40 -440 V-470" stroke="#9A9A9A" strokeWidth={4} /><circle cx={-40} cy={-476} r={10} fill="#E8E2D2" stroke={L} strokeWidth={2.4} />
      {vai && <path d="M-180 -292 Q-120 -310 -60 -296 Q0 -306 60 -292 L40 -250 Q-60 -262 -170 -250Z" fill="#6A8AB8" stroke={L} strokeWidth={3} opacity={0.9} />}
    </g>}
  </g>
);
/** ẢNH THỜ bà Đậm: gốc = tâm khung, cao ~220·s. Ảnh đen trắng ngả vàng: bà cụ tóc búi, kính lão, cười hiền */
export const AnhTho: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-84} y={-110} width={168} height={220} fill="#5A2E18" stroke={L} strokeWidth={6} /><rect x={-70} y={-96} width={140} height={192} fill="#E2D6BC" />
    <path d="M-50 96 Q-48 30 0 24 Q48 30 50 96Z" fill="#6A5A62" /><circle cy={-14} r={34} fill="#D2C0A2" stroke="#5A4A3A" strokeWidth={2} /><path d="M-34 -24 Q-32 -54 0 -54 Q32 -54 34 -24 Q20 -40 0 -38 Q-20 -40 -34 -24Z" fill="#8A847E" stroke="#5A4A3A" strokeWidth={2} /><circle cy={-60} r={12} fill="#8A847E" stroke="#5A4A3A" strokeWidth={2} />
    <g stroke="#3A3230" strokeWidth={2} fill="none"><circle cx={-12} cy={-14} r={8} /><circle cx={12} cy={-14} r={8} /><path d="M-4 -14 H4 M-10 4 Q0 10 10 4" /></g>
    <path d="M-84 -110 L-50 -110 L-84 -76Z M84 -110 L50 -110 L84 -76Z" fill="#1A1A1A" /></g>
);
/** ban thờ mẹ mới lập: gốc = giữa mép trước mặt ban, rộng ~440·s. Ảnh thờ, bát hương, đèn thờ đỏ, mâm quả */
export const BanThoMe: React.FC<{ x: number; y: number; s?: number; denDo?: number }> = ({ x, y, s = 1, denDo = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {denDo > 0 && <Quang x={0} y={-160} r={520} k={0.7 * denDo} c="#FF3A2A" />}
    <AnhTho x={0} y={-250} s={0.9} />
    {[-150, 150].map((c) => <g key={c} transform={`translate(${c} 0)`}><rect x={-14} y={-130} width={28} height={130} fill="#B82A26" stroke={L} strokeWidth={3} /><ellipse cy={-136} rx={20} ry={14} fill={`rgba(255,${80 + Math.sin(f / 6) * 20},60,${0.9 * denDo})`} stroke={L} strokeWidth={3} /></g>)}
    <g transform="translate(0 -6)"><path d="M-40 0 Q-44 -46 0 -48 Q44 -46 40 0Z" fill="#C8962E" stroke={L} strokeWidth={4} />{[-10, 0, 10].map((c, i) => <g key={c}><path d={`M${c} -48 V-104`} stroke="#B8282A" strokeWidth={3} /><circle cx={c} cy={-105} r={3} fill="#FF9A3A" /><path d={`M${c} -110 q${Math.sin(f / 15 + i) * 12} -36 ${Math.sin(f / 20 + i) * 6} -80`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.35} /></g>)}</g>
    <g transform="translate(-90 -4)"><ellipse rx={36} ry={8} fill="#D8A84A" stroke={L} strokeWidth={3} />{vach(4).map((_, i) => <circle key={i} cx={-18 + i * 12} cy={-16 - (i % 2) * 8} r={12} fill={["#E8A020", "#5AA040", "#E8C030", "#D84A2A"][i]} stroke={L} strokeWidth={2.4} />)}</g>
    <rect x={-230} y={0} width={460} height={30} fill="#6A3A1E" stroke={L} strokeWidth={5} /><path d="M-210 30 V160 M210 30 V160" stroke="#4A2A14" strokeWidth={16} /><path d="M-220 30 H220 V80 Q0 100 -220 80Z" fill="#B8242A" stroke={L} strokeWidth={4} />
  </g>;
};
/** XE BA GÁC MÁY (đầu xe máy, thùng sau phẳng thành gỗ): gốc = giữa đáy, dài ~760·s, đầu xe bên PHẢI. den: đèn pha bật */
export const XeBaGac: React.FC<{ x: number; y: number; s?: number; den?: number; flip?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, den = 0, flip, children }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={400} ry={20} fill="#000" opacity={0.25} />
    {children}
    <rect x={-380} y={-150} width={460} height={34} fill="#6A4A2A" stroke={L} strokeWidth={5} />{[-380, -150, 80].map((c) => <rect key={c} x={c - 6} y={-230} width={12} height={84} fill="#5A3A1E" stroke={L} strokeWidth={3} />)}<path d="M-380 -200 H80" stroke="#5A3A1E" strokeWidth={8} />
    {[-300, -40].map((c) => <g key={c}><circle cx={c} cy={-50} r={50} fill="#1A1818" stroke={L} strokeWidth={5} /><circle cx={c} cy={-50} r={20} fill="#8A8A8A" stroke={L} strokeWidth={3} /></g>)}
    <path d="M80 -130 L200 -150 L280 -110 L300 -60 L240 -40 L140 -60Z" fill="#2A4A8A" stroke={L} strokeWidth={4} /><path d="M200 -150 L250 -260 M240 -262 H290" stroke="#3A3A3A" strokeWidth={10} strokeLinecap="round" />
    <circle cx={300} cy={-50} r={46} fill="#1A1818" stroke={L} strokeWidth={5} /><circle cx={300} cy={-50} r={18} fill="#8A8A8A" stroke={L} strokeWidth={3} />
    <circle cx={262} cy={-226} r={18} fill={den > 0 ? "#FFF8D0" : "#C8C8B8"} stroke={L} strokeWidth={3} />
    {den > 0 && <path d="M270 -240 L1400 -520 L1400 300 L270 -210Z" fill="#FFF6C8" opacity={0.22 * den} />}
  </g>
);

/* ---------- sớ ---------- */
/** một lá sớ (giấy vàng viền đỏ, chữ viết thành dòng, số điện thoại bút đỏ ở góc dưới): gốc = tâm, cỡ 120×190·s. tay: chữ viết tay nghiêng (lá của Lượm) */
export const LaSo: React.FC<{ x: number; y: number; s?: number; r?: number; tay?: boolean; so?: boolean; i?: number; mo?: number }> = ({ x, y, s = 1, r = 0, tay, so = true, i = 0, mo = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" opacity={mo}>
    <rect x={-60} y={-95} width={120} height={190} fill={tay ? "#F8EEC8" : "#F4E2A0"} stroke="#A8201C" strokeWidth={5} /><rect x={-50} y={-85} width={100} height={170} fill="none" stroke="#C8302A" strokeWidth={1.6} />
    {tay ? vach(7).map((_, k) => <path key={k} d={`M-38 ${-66 + k * 18} q10 -4 18 0 t18 0 t18 -2 t14 1`} stroke="#22305A" strokeWidth={2.6} fill="none" />)
      : vach(7).map((_, k) => <rect key={k} x={-38} y={-70 + k * 18} width={76 - r01(i * 7 + k, 4) * 26} height={5} fill="#3A3434" />)}
    {so && <g><path d={`M-40 72 q6 -5 12 0 t12 0 t12 -2 t12 1 t10 0`} stroke="#E0201C" strokeWidth={3.4} fill="none" /><circle cx={-50} cy={72} r={3} fill="#E0201C" /></g>}
    <circle cx={0} cy={-88} r={5} fill="#C8C8C8" stroke={L} strokeWidth={1.4} />
  </g>
);
/** VÁCH GHIM 31 LÁ SỚ: gốc = góc trên trái hàng sớ, 8 lá một hàng, 4 hàng (hàng cuối 7 lá), lá cuối là lá viết tay của Lượm. sang: lá cuối sáng nhẹ */
export const VachSo: React.FC<{ x: number; y: number; s?: number; sang?: number; den?: number; goTat?: number }> = ({ x, y, s = 1, sang = 0, goTat = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {vach(31).map((_, i) => { const hang = Math.floor(i / 8), cot = i % 8, cuoi = i === 30; const go = goTat > 0 && !cuoi && r01(i, 9) < goTat; return go ? <g key={i}><rect x={cot * 136 - 6} y={hang * 220 - 6} width={12} height={12} fill="#C8C8C8" /></g> : <g key={i}>{cuoi && sang > 0 && <Quang x={cot * 136 + 60} y={hang * 220 + 95} r={170} k={sang} c="#FFE8A0" />}<LaSo x={cot * 136 + 60} y={hang * 220 + 95} r={(r01(i, 2) - 0.5) * 6} tay={cuoi} i={i} /></g>; })}
  </g>
);
/** CHÌA KHÓA KHO (chìa đồng to, vòng sắt, thẻ nhựa đỏ): gốc = vòng, dài ~200·s đi xuống phải */
export const ChiaKhoa: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={34} fill="none" stroke={L} strokeWidth={10} /><circle r={34} fill="none" stroke="#9AA0A6" strokeWidth={6} />
    <g transform="translate(28 22) rotate(38)"><circle cx={30} r={30} fill="#C8962E" stroke={L} strokeWidth={4} /><circle cx={30} r={10} fill="#5A3A1A" /><rect x={58} y={-9} width={150} height={18} fill="#C8962E" stroke={L} strokeWidth={4} /><path d="M170 9 v22 h12 v-12 h10 v18 h14 V9" fill="#C8962E" stroke={L} strokeWidth={4} /></g>
    <g transform="translate(-26 28) rotate(-20)"><rect x={-22} y={0} width={44} height={70} rx={8} fill="#C8282A" stroke={L} strokeWidth={4} /><circle cy={12} r={6} fill="#1A1A1A" /></g></g>
);
/** lốp xe cũ: gốc = tâm, r ~90·s */
export const LopXe: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse rx={92} ry={92} fill="#1A1818" stroke={L} strokeWidth={6} /><ellipse rx={50} ry={50} fill="#0A0808" stroke="#3A3434" strokeWidth={4} />{vach(18).map((_, i) => <path key={i} d="M0 -92 v16" stroke="#3A3434" strokeWidth={6} transform={`rotate(${i * 20})`} />)}</g>
);
/** phong bì trắng viền (lễ giải oan, tiền công trả lại): gốc = tâm, rộng 160·s */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number; do_?: boolean }> = ({ x, y, s = 1, r = 0, do_ }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-80} y={-48} width={160} height={96} rx={4} fill={do_ ? "#D8282A" : "#F6F2E6"} stroke={L} strokeWidth={4} /><path d="M-80 -48 L0 8 L80 -48" fill="none" stroke={do_ ? "#F2C23C" : "#C8BC9E"} strokeWidth={4} /></g>
);
/** chậu nhôm hóa vàng ở sân (lửa nhỏ, tro bay): gốc = đáy chậu, rộng ~300·s. lua 0..1 */
export const ChauHoa: React.FC<{ x: number; y: number; s?: number; lua?: number; may?: boolean }> = ({ x, y, s = 1, lua = 1, may }) => {
  const f = useCurrentFrame(), a = Math.sin(f / 3) * 6;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={170} ry={18} fill="#000" opacity={0.25} />
    {lua > 0 && <Quang x={0} y={-120} r={420} k={0.8 * lua} c="#FFA040" />}
    <path d="M-150 -90 H150 L120 0 H-120Z" fill="#B8C4CC" stroke={L} strokeWidth={5} /><ellipse cy={-90} rx={150} ry={26} fill="#5A5A5E" stroke={L} strokeWidth={5} />
    {lua > 0 && <g><path d={`M-90 -96 Q${-80 + a} -200 -30 -${210 + a * 3} Q0 -150 20 -${250 - a * 2} Q60 -170 90 -96Z`} fill="#FF8A2A" opacity={lua} /><path d={`M-50 -98 Q${-40 + a} -160 -10 -${170 + a} Q20 -140 50 -98Z`} fill="#FFE27A" opacity={lua} />{may && <g opacity={lua}><MayKhauGiay x={30} y={-96} s={1.1} chay={0.6} /></g>}{vach(6).map((_, i) => { const t = (f / 50 + i / 6) % 1; return <rect key={i} x={-40 + i * 16 + Math.sin(f / 9 + i) * 30} y={-220 - t * 320} width={9} height={6} fill="#3A3030" opacity={(1 - t) * lua} />; })}</g>}
  </g>;
};
/** rạp bạt xanh đám tang (khung sắt, bạt xanh dương, viền trắng): phủ ngang trên đầu khung từ y0 lên. bên trong tối hơn */
export const RapBat: React.FC<{ y0: number; nghieng?: number }> = ({ y0, nghieng = 0 }) => (
  <g strokeLinejoin="round"><path d={`M-300 -300 H1380 V${y0 + nghieng} L-300 ${y0}Z`} fill="#2A5AA8" stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 L${-280 + i * 130} ${y0 + (nghieng * i) / 14}`} stroke="#1E4A90" strokeWidth={8} />)}<path d={`M-300 ${y0} L1380 ${y0 + nghieng}`} stroke="#E8ECF4" strokeWidth={18} />{vach(22).map((_, i) => <path key={i} d={`M${-300 + i * 80} ${y0 + (nghieng * i) / 22 + 8} q40 30 80 0`} stroke="#E8ECF4" strokeWidth={5} fill="none" />)}</g>
);
/** đèn pin: gốc = tay cầm, chùm sáng hướng theo góc r (0 = sang phải) */
export const DenPin: React.FC<{ x: number; y: number; r?: number; dai?: number; k?: number }> = ({ x, y, r = 0, dai = 600, k = 0.3 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M20 -10 L${dai} -${dai * 0.22} L${dai} ${dai * 0.22} L20 10Z`} fill="#FFF6D0" opacity={k} /><rect x={-30} y={-10} width={50} height={20} rx={4} fill="#2A2A2E" stroke={L} strokeWidth={3} /></g>
);
/** núi đá vôi Kim Bảng (khối đá xám xanh, vách dựng, cây bụi) làm hậu cảnh: chân ở y, toi: đêm */
export const NuiDa: React.FC<{ y: number; toi?: boolean; x?: number; s?: number }> = ({ y, toi, x = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-400 0 L-300 -380 L-200 -520 L-120 -460 L-40 -700 L60 -640 L140 -760 L260 -560 L360 -620 L460 -400 L560 -480 L700 -300 L820 -420 L960 -200 L1100 -340 L1300 0Z" fill={toi ? "#1E2430" : "#7E8A90"} stroke={L} strokeWidth={6} />
    {[[-60, -640, -100, -300], [140, -720, 100, -360], [460, -380, 420, -120], [820, -400, 780, -120], [260, -540, 230, -260]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} L${c} ${d}`} stroke={toi ? "#2E3644" : "#5E6A72"} strokeWidth={10} />)}
    {vach(12).map((_, i) => <ellipse key={i} cx={-300 + r01(i, 2) * 1500} cy={-80 - r01(i, 3) * 500} rx={30 + r01(i, 4) * 40} ry={16 + r01(i, 5) * 16} fill={toi ? "#1A2A22" : "#4A6A42"} stroke={L} strokeWidth={3} />)}
  </g>
);
