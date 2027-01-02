import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, FONT, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { L, vach, type P2 } from "./XayMoNguoi";

/* Đồ vật dùng chung tập "Làm ăn lụi bại, thầy bảo tại mộ ông nội, cả họ góp hai trăm triệu xây lại" (xay-lai-mo-ong). Gốc tọa độ ghi ở từng món.
 * MỘ ÔNG: cũ là mộ xi măng quét vôi đã ngả xám, rêu xanh chân, bia nhỏ, trên gò đất cao giữa ruộng; đang đập (vỏ vỡ, lộ đất vàng khô nứt chân chim);
 *   móng mới gạch đỏ trát vữa; mộ mới ốp ĐÁ XANH bóng, mái chồng diêm hai tầng, bia đá đen (xoay hướng).
 * BAO XI MĂNG giấy xám xanh in chữ "XI MĂNG PCB40 · 50KG" (không thương hiệu); tấm bạt xanh dương buộc dây; thanh sắt dài thầy cắm.
 * Điện thoại tự vẽ (giao diện tin nhắn kiểu Zalo, không logo). Xe máy số, xe tải ben nhỏ.
 * Bảng màu tập: ruộng xanh non (tháng Bảy) / gốc rạ vàng xám (cuối năm), xi măng xám, đá xanh lam bóng; nhà thờ họ gỗ nâu đèn vàng; đền ban Thoải trắng bạc. */
export { Chieu, Chu, DaiToi, FONT, Nen, Nen1, Oi, Quang, R, r01, Troi, useHas };
/** trộn màu hex c với màu đêm #101428 theo tỉ lệ k (0..1 phần của c) — không dùng color-mix/filter cho chắc khi render */
export const tron = (c: string, k = 0.55, d = "#101428") => { const a = parseInt(c.slice(1, 7), 16), b = parseInt(d.slice(1, 7), 16); const m = (sh: number) => Math.round(((a >> sh) & 255) * k + ((b >> sh) & 255) * (1 - k)); return `rgb(${m(16)},${m(8)},${m(0)})`; };

/* ---------- ruộng ---------- */
type Mua = "xanh" | "ra" | "cay";
/** ruộng trải tới chân trời: y0 = đường chân trời, y1 = mép dưới. mua: xanh (lúa con gái tháng Bảy) · ra (gốc rạ sau gặt, vũng nước) · cay (ruộng cày phơi ải). bo: vẽ các bờ ruộng */
export const Ruong: React.FC<{ y0: number; y1?: number; mua?: Mua; dem?: boolean; bo?: boolean; suong?: boolean }> = ({ y0, y1 = 2300, mua = "xanh", dem, bo = true, suong }) => {
  const f = useCurrentFrame();
  const nen = dem ? ["#1E2A30", "#2A3634"] : mua === "xanh" ? ["#8AB85A", "#4E8A34"] : mua === "ra" ? ["#B8A878", "#8A7A52"] : ["#8A6A4E", "#6A4E36"];
  return (
    <g strokeLinejoin="round">
      <path d={`M-300 ${y0} H1380 V${y1} H-300Z`} fill={nen[1]} />
      {vach(9).map((_, i) => { const a = y0 + Math.pow(i / 9, 1.8) * (y1 - y0), b = y0 + Math.pow((i + 1) / 9, 1.8) * (y1 - y0); return <path key={i} d={`M-300 ${a} H1380 V${b} H-300Z`} fill={i % 2 ? nen[0] : nen[1]} opacity={0.55} />; })}
      {mua === "xanh" && !dem && vach(70).map((_, i) => { const t = r01(i, 2), yy = y0 + Math.pow(t, 1.6) * (y1 - y0), xx = r01(i, 3) * 1500 - 200, h = 10 + t * 40, g = Math.sin(f / 16 + i) * (2 + t * 5); return <path key={i} d={`M${xx} ${yy} q${g} ${-h * 0.6} ${g * 2} ${-h} M${xx + 8} ${yy} q${g + 4} ${-h * 0.5} ${g * 2 + 8} ${-h * 0.85}`} stroke="#C8E28A" strokeWidth={1.6 + t * 2.4} fill="none" opacity={0.7} />; })}
      {mua === "ra" && vach(90).map((_, i) => { const t = r01(i, 4), yy = y0 + Math.pow(t, 1.6) * (y1 - y0), xx = r01(i, 5) * 1500 - 200, h = 4 + t * 18; return <path key={i} d={`M${xx} ${yy} l-3 ${-h} M${xx + 5} ${yy} l2 ${-h} M${xx + 10} ${yy} l5 ${-h * 0.8}`} stroke={dem ? "#5A5A4A" : "#E2D2A0"} strokeWidth={1.4 + t * 2} opacity={0.7} />; })}
      {mua === "ra" && vach(6).map((_, i) => { const t = r01(i, 8) * 0.8 + 0.1, yy = y0 + Math.pow(t, 1.6) * (y1 - y0); return <ellipse key={i} cx={r01(i, 9) * 1100} cy={yy} rx={60 + t * 160} ry={8 + t * 24} fill={dem ? "#3A4A5A" : "#C8DCE4"} opacity={0.55} />; })}
      {mua === "cay" && vach(14).map((_, i) => { const yy = y0 + Math.pow((i + 1) / 14, 1.7) * (y1 - y0); return <path key={i} d={`M-300 ${yy} Q540 ${yy - 6} 1380 ${yy}`} stroke="#5A3E28" strokeWidth={2 + i * 0.6} fill="none" opacity={0.5} />; })}
      {bo && [0.12, 0.3, 0.58].map((t, i) => { const yy = y0 + Math.pow(t, 1.5) * (y1 - y0); return <path key={i} d={`M-300 ${yy + (i % 2 ? 20 : -10)} Q${300 + i * 200} ${yy - 14} 1380 ${yy + (i % 2 ? -16 : 12)}`} stroke={dem ? "#2A3A2A" : "#6A8A3A"} strokeWidth={6 + t * 30} fill="none" opacity={0.85} />; })}
      {suong && vach(5).map((_, i) => <ellipse key={i} cx={((i * 340 + f * (0.6 + i * 0.15)) % 1700) - 300} cy={y0 + 40 + i * 70} rx={420} ry={50 + i * 10} fill="#F2F4F2" opacity={0.35} />)}
    </g>
  );
};
/** hàng tre, nóc nhà xóm xa ở chân trời: y = chân trời */
export const XomXa: React.FC<{ y: number; toi?: boolean; s?: number }> = ({ y, toi, s = 1 }) => (
  <g strokeLinejoin="round">
    {vach(14).map((_, i) => <ellipse key={i} cx={-200 + i * 110 + r01(i, 2) * 30} cy={y - 40 * s - r01(i, 3) * 40 * s} rx={70 * s} ry={(60 + r01(i, 4) * 40) * s} fill={toi ? "#16201E" : i % 2 ? "#5A7A4A" : "#4A6A3E"} />)}
    {[[60, 1.0], [380, 0.8], [720, 1.1], [980, 0.9]].map(([x, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k * s})`}><rect x={-46} y={-70} width={92} height={70} fill={toi ? "#2A2C34" : "#E8E0D0"} stroke={L} strokeWidth={3} /><path d="M-58 -66 L0 -108 L58 -66Z" fill={toi ? "#2A1A1A" : "#A8483A"} stroke={L} strokeWidth={3} />{toi && i % 2 === 0 && <rect x={-14} y={-44} width={22} height={20} fill="#FFD27A" />}</g>)}
    <path d={`M-300 ${y} H1380`} stroke={toi ? "#101614" : "#3E5A34"} strokeWidth={10} />
  </g>
);
/** cột điện bê tông, dây võng: gốc = chân cột */
export const CotDien: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-10 0 L-6 -520 H6 L10 0Z" fill={toi ? "#3A3A40" : "#B8B4AC"} stroke={L} strokeWidth={4} /><path d="M-60 -470 H60" stroke={L} strokeWidth={8} /><path d="M-60 -470 Q-400 -380 -900 -440 M60 -470 Q400 -400 900 -450" stroke={L} strokeWidth={2.4} fill="none" /></g>
);

/* ---------- mộ ---------- */
export type KieuMo = "cu" | "dap" | "mong" | "moi";
/** mộ ông trên gò: gốc = tâm chân mộ trên mặt gò, rộng ~520·s. kieu: cu (vôi xám rêu) · dap (vỏ vỡ, lộ đất vàng nứt) · mong (móng gạch trát vữa) · moi (ốp đá xanh bóng, mái hai tầng, bia đá đen).
 *  go: vẽ gò đất · huong: bát hương có khói · dem: tối */
export const MoOng: React.FC<{ x: number; y: number; s?: number; kieu?: KieuMo; go?: boolean; huong?: boolean; dem?: boolean; nghieng?: number }> = ({ x, y, s = 1, kieu = "cu", go = true, huong, dem, nghieng = 0 }) => {
  const f = useCurrentFrame(), k = dem ? 0.55 : 1, toi = (c: string) => (dem ? tron(c, 0.55) : c);
  const DA = toi("#6E848C"), DA_S = toi("#A2B4BA"), DA_D = toi("#46585F");
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) skewX(${nghieng})`} strokeLinejoin="round">
      {go && <g><path d="M-460 40 Q-380 -70 0 -84 Q380 -70 460 40 Q0 70 -460 40Z" fill={toi("#8A7A4A")} stroke={L} strokeWidth={5} /><path d="M-420 30 Q-300 -50 0 -60" stroke={toi("#A8985E")} strokeWidth={10} fill="none" opacity={0.6} />{vach(16).map((_, i) => <path key={i} d={`M${-400 + i * 52} ${20 - Math.sin((i / 15) * Math.PI) * 70} l-4 -14 M${-392 + i * 52} ${22 - Math.sin((i / 15) * Math.PI) * 70} l4 -12`} stroke={toi("#5A7A3A")} strokeWidth={3} />)}</g>}
      {kieu === "cu" && <g>
        <path d="M-230 -40 H230 V-190 H-230Z" fill={toi("#B8B4A4")} stroke={L} strokeWidth={6} /><path d="M-250 -190 H250 L210 -250 H-210Z" fill={toi("#C8C4B4")} stroke={L} strokeWidth={6} />
        <path d="M-230 -70 Q-120 -90 0 -66 Q120 -50 230 -76 V-40 H-230Z" fill={toi("#5A7A3E")} opacity={0.7} />{vach(10).map((_, i) => <ellipse key={i} cx={-210 + r01(i, 3) * 420} cy={-90 - r01(i, 4) * 90} rx={10 + r01(i, 5) * 20} ry={6 + r01(i, 6) * 10} fill={toi("#6A7A4A")} opacity={0.5} />)}
        <path d="M-180 -120 l40 30 M120 -170 l-20 40 l16 20" stroke={L} strokeWidth={2.4} opacity={0.5} fill="none" />
        <rect x={-60} y={-300} width={120} height={120} fill={toi("#9A968A")} stroke={L} strokeWidth={5} /><path d="M-70 -300 Q0 -340 70 -300Z" fill={toi("#A8A498")} stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <path key={i} d={`M-36 ${-276 + i * 22} H${36 - (i % 2) * 14}`} stroke={toi("#4A4A44")} strokeWidth={4} opacity={0.6} />)}
      </g>}
      {kieu === "dap" && <g>
        <path d="M-260 -40 Q-200 -120 -120 -110 L-60 -150 L20 -120 L90 -160 L160 -110 Q230 -100 260 -40Z" fill={toi("#D8B05A")} stroke={L} strokeWidth={5} />
        {vach(14).map((_, i) => { const x0 = -220 + r01(i, 2) * 440, y0 = -60 - r01(i, 3) * 70; return <path key={i} d={`M${x0} ${y0} l${10 + r01(i, 4) * 20} ${-8} l${-6} ${-14} M${x0 + 10} ${y0 - 8} l${14} ${6}`} stroke={toi("#8A6A2A")} strokeWidth={2.4} fill="none" />; })}
        {[[-300, -30, 1], [-250, 10, 0.8], [240, -20, 1.1], [300, 20, 0.7], [180, 30, 0.9]].map(([a, b, c], i) => <path key={i} d={`M${a - 40 * c} ${b} L${a - 20 * c} ${b - 50 * c} L${a + 30 * c} ${b - 40 * c} L${a + 44 * c} ${b}Z`} fill={toi("#B8B4A4")} stroke={L} strokeWidth={4} />)}
        <path d="M-120 -150 L-100 -230 L-20 -240 L-10 -160Z" fill={toi("#B8B4A4")} stroke={L} strokeWidth={4} /><path d="M60 -150 L90 -210 L150 -190 L140 -130Z" fill={toi("#9A968A")} stroke={L} strokeWidth={4} />
      </g>}
      {kieu === "mong" && <g>
        <path d="M-250 -30 H250 V-130 H-250Z" fill={toi("#B84A32")} stroke={L} strokeWidth={6} />{vach(3).map((_, r) => vach(8).map((_, c) => <rect key={`${r}-${c}`} x={-250 + c * 62 + (r % 2) * 31} y={-130 + r * 33} width={62} height={33} fill="none" stroke={toi("#E8DCC8")} strokeWidth={3} />))}
        <path d="M-260 -130 H260 L250 -150 H-250Z" fill={toi("#A8A49A")} stroke={L} strokeWidth={5} /><path d="M-180 -150 H180 V-210 H-180Z" fill={toi("#9A968C")} stroke={L} strokeWidth={5} />
      </g>}
      {kieu === "moi" && <g>
        <path d="M-270 -20 H270 V-70 H-270Z" fill={DA_D} stroke={L} strokeWidth={6} />
        <path d="M-240 -70 H240 V-210 H-240Z" fill={DA} stroke={L} strokeWidth={6} />{[-160, -80, 0, 80, 160].map((c) => <path key={c} d={`M${c} -74 V-206`} stroke={DA_D} strokeWidth={3} />)}<path d="M-240 -140 H240" stroke={DA_D} strokeWidth={3} />{vach(14).map((_, i) => <circle key={i} cx={-220 + r01(i, 6) * 440} cy={-90 - r01(i, 7) * 110} r={2 + r01(i, 8) * 3} fill={DA_S} opacity={0.6} />)}
        <path d="M-226 -200 L-200 -84" stroke={DA_S} strokeWidth={10} opacity={0.6} /><path d={`M${-180 + ((f * 3) % 420)} -200 l40 0 l-60 120 l-40 0Z`} fill="#FFF" opacity={dem ? 0.08 : 0.22} />
        <path d="M-270 -210 H270 L230 -262 H-230Z" fill={DA_D} stroke={L} strokeWidth={6} /><path d="M-200 -262 H200 V-300 H-200Z" fill={DA} stroke={L} strokeWidth={5} /><path d="M-230 -300 H230 L196 -340 H-196Z" fill={DA_D} stroke={L} strokeWidth={5} />
        {[-236, 236].map((c) => <path key={c} d={`M${c} -262 q${c > 0 ? 30 : -30} -10 ${c > 0 ? 44 : -44} -36`} stroke={DA_D} strokeWidth={12} fill="none" strokeLinecap="round" />)}
        <rect x={-70} y={-200} width={140} height={120} rx={6} fill={toi("#1E1E24")} stroke={L} strokeWidth={5} /><path d="M-60 -190 L-46 -96" stroke="#5A5A66" strokeWidth={5} opacity={0.6} />{vach(4).map((_, i) => <path key={i} d={`M-40 ${-176 + i * 24} H${40 - (i % 2) * 16}`} stroke={toi("#E8D48A")} strokeWidth={4} opacity={0.85} />)}
      </g>}
      {huong && <g transform={`translate(0 ${kieu === "dap" ? -40 : -24})`}><path d="M-34 0 Q-38 -40 0 -42 Q38 -40 34 0Z" fill={toi("#C8962E")} stroke={L} strokeWidth={4} />{[-12, 0, 12].map((c, i) => <g key={c}><path d={`M${c} -42 V-110`} stroke="#B8282A" strokeWidth={3.4} /><circle cx={c} cy={-112} r={3.6} fill="#FF7A3A" opacity={k} /><path d={`M${c} -116 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 10} -120`} stroke="#EEF0F2" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>}
    </g>
  );
};
/** mộ hàng xóm trong nghĩa trang: gốc = chân, rộng ~260·s; kieu 0 vôi trắng · 1 ốp gạch men đỏ · 2 vôi xám thấp */
export const MoKhac: React.FC<{ x: number; y: number; s?: number; k?: number; dem?: boolean }> = ({ x, y, s = 1, k = 0, dem }) => {
  const c = [["#E8E6DE", "#CFCBC0"], ["#B8463A", "#8A2E26"], ["#A8A498", "#8A8678"]][k % 3].map((m) => (dem ? tron(m, 0.5) : m));
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-130 0 H130 V-90 H-130Z" fill={c[0]} stroke={L} strokeWidth={5} /><path d="M-144 -90 H144 L118 -126 H-118Z" fill={c[1]} stroke={L} strokeWidth={5} /><rect x={-34} y={-170} width={68} height={70} fill={c[1]} stroke={L} strokeWidth={4} /><path d="M-130 -10 H130" stroke="#000" strokeOpacity={0.15} strokeWidth={8} /></g>;
};

/* ---------- xi măng, bạt, vật liệu ---------- */
/** một bao xi măng nằm (nhìn nghiêng ba phần tư): gốc = tâm đáy, rộng 200·s. moi: giấy mới sạch, chữ rõ */
export const Bao: React.FC<{ x: number; y: number; s?: number; r?: number; moi?: boolean; dem?: boolean }> = ({ x, y, s = 1, r = 0, moi = true, dem }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={4} cy={6} rx={104} ry={14} fill="#000" opacity={0.25} />
    <path d="M-100 0 Q-108 -40 -92 -76 H92 Q108 -40 100 0Z" fill={dem ? "#5A6266" : moi ? "#9AA6A8" : "#8A9294"} stroke={L} strokeWidth={5} />
    <path d="M-92 -76 Q0 -90 92 -76" stroke={dem ? "#7A8286" : "#C8D0D2"} strokeWidth={4} fill="none" />
    <rect x={-60} y={-60} width={120} height={40} rx={4} fill={dem ? "#4A5256" : "#E8ECEC"} opacity={0.9} />
    <text x={0} y={-43} fontFamily={FONT} fontSize={14} fontWeight={900} fill="#2A4A6A" textAnchor="middle">XI MĂNG</text>
    <text x={0} y={-27} fontFamily={FONT} fontSize={11} fontWeight={700} fill="#B8302A" textAnchor="middle">PCB40 · 50KG</text>
    {!moi && <path d="M-80 -10 q20 -6 40 2" stroke="#6A7274" strokeWidth={3} fill="none" />}
  </g>
);
/** chồng bao xi măng xếp lớp so le: gốc = tâm đáy chồng. n = số bao (1..100 xếp thành lớp 6 bao/lớp, tối đa 8 lớp vẽ) */
export const ChongBao: React.FC<{ x: number; y: number; s?: number; n?: number; dem?: boolean }> = ({ x, y, s = 1, n = 100, dem }) => {
  const lop = Math.min(9, Math.ceil(n / 7)), it: [number, number][] = [];
  for (let l = 0; l < lop; l++) { const m = Math.min(7 - (l % 2), n - it.length); for (let c = 0; c < m; c++) it.push([(c - (m - 1) / 2) * 176 + (l % 2 ? 0 : 0), -l * 66]); }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{it.map(([a, b], i) => <Bao key={i} x={a} y={b} s={0.9} moi dem={dem} />)}</g>;
};
/** tấm bạt xanh phủ chồng bao: gốc = tâm đáy, rộng w; lat: lật hở một góc trái; dong: phủ đống nhỏ (thấp, nhăn nhiều) */
export const Bat: React.FC<{ x: number; y: number; w?: number; h?: number; lat?: number; dem?: boolean }> = ({ x, y, w = 1300, h = 620, lat = 0, dem }) => {
  const f = useCurrentFrame(), g = Math.sin(f / 14) * 6;
  const c = dem ? "#1E3A6A" : "#2E6AC8", cd = dem ? "#14284A" : "#1E4A92";
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={`M${-w / 2} 10 Q${-w / 2 - 20} ${-h * 0.5} ${-w / 2 + 40 + lat} ${-h} Q0 ${-h - 30 + g} ${w / 2 - 40} ${-h} Q${w / 2 + 20} ${-h * 0.5} ${w / 2} 10Z`} fill={c} stroke={L} strokeWidth={6} />
      {vach(6).map((_, i) => <path key={i} d={`M${-w / 2 + 80 + i * (w - 160) / 5} ${-h + 10} Q${-w / 2 + 70 + i * (w - 160) / 5 + g} ${-h * 0.5} ${-w / 2 + 90 + i * (w - 160) / 5} 0`} stroke={cd} strokeWidth={5} fill="none" opacity={0.7} />)}
      <path d={`M${-w / 2} ${-h * 0.45} Q0 ${-h * 0.55} ${w / 2} ${-h * 0.45}`} stroke="#E8D8A8" strokeWidth={5} fill="none" />
      {[-w / 2 + 20, w / 2 - 20].map((c2) => <g key={c2}><path d={`M${c2} ${-h * 0.45} L${c2 + (c2 < 0 ? -60 : 60)} 20`} stroke="#E8D8A8" strokeWidth={4} /><rect x={c2 + (c2 < 0 ? -84 : 36)} y={4} width={48} height={30} fill="#9A9488" stroke={L} strokeWidth={3} /></g>)}
      {vach(4).map((_, i) => <circle key={i} cx={-w / 2 + 60 + i * (w - 120) / 3} cy={-h + 16} r={8} fill="#C8C8C8" stroke={L} strokeWidth={2} />)}
    </g>
  );
};
/** đống cát vàng: gốc = tâm đáy, rộng 400·s */
export const DongCat: React.FC<{ x: number; y: number; s?: number; dem?: boolean }> = ({ x, y, s = 1, dem }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-210 0 Q-120 -150 0 -170 Q120 -150 210 0Z" fill={dem ? "#6A5A3A" : "#E2C27A"} stroke={L} strokeWidth={5} />{vach(12).map((_, i) => <circle key={i} cx={-150 + r01(i, 3) * 300} cy={-20 - r01(i, 4) * 110} r={2.5} fill="#B8963A" />)}<path d="M-120 -90 Q-40 -150 40 -150" stroke="#F4DCA0" strokeWidth={8} fill="none" opacity={0.6} /></g>;
/** chồng gạch đỏ: gốc = tâm đáy, rộng 260·s */
export const ChongGach: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-130 0 V-160 H130 V0Z" fill="#B8503A" stroke={L} strokeWidth={5} />{vach(5).map((_, r) => <path key={r} d={`M-130 ${-32 * (r + 1)} H130`} stroke="#7A2E20" strokeWidth={3} />)}{vach(5).map((_, r) => vach(4).map((_, c) => <path key={`${r}${c}`} d={`M${-130 + c * 65 + (r % 2) * 32} ${-32 * r} v-32`} stroke="#7A2E20" strokeWidth={3} />))}</g>;
/** xô vữa, bay, xẻng: gốc = đáy xô */
export const XoVua: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 0 L-70 -90 H70 L60 0Z" fill="#2A2A30" stroke={L} strokeWidth={5} /><ellipse cy={-90} rx={70} ry={14} fill="#8A8A86" stroke={L} strokeWidth={4} /><path d="M20 -100 L70 -200" stroke="#7A5A3A" strokeWidth={10} strokeLinecap="round" /><path d="M10 -96 L40 -110 L30 -80Z" fill="#B8BCC0" stroke={L} strokeWidth={3} /></g>;
/** thanh sắt dài (thầy cắm thử nước): từ a (đầu cầm) tới b (đầu dưới); uot: đầu dưới ướt, nhỏ giọt */
export const ThanhSat: React.FC<{ a: P2; b: P2; uot?: boolean; w?: number }> = ({ a, b, uot, w = 14 }) => {
  const f = useCurrentFrame(), dx = b[0] - a[0], dy = b[1] - a[1], u = 0.72;
  const m: P2 = [a[0] + dx * u, a[1] + dy * u];
  return <g strokeLinecap="round"><path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke={L} strokeWidth={w + 6} /><path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke="#6A6A72" strokeWidth={w} /><path d={`M${a[0] - 3} ${a[1]} L${b[0] - 3} ${b[1]}`} stroke="#A8ACB4" strokeWidth={w * 0.3} />
    {uot && <g><path d={`M${m[0]} ${m[1]} L${b[0]} ${b[1]}`} stroke="#4A3826" strokeWidth={w + 6} /><path d={`M${m[0] - 3} ${m[1]} L${b[0] - 3} ${b[1]}`} stroke="#D8ECF8" strokeWidth={w * 0.35} opacity={0.8} />{[0, 1, 2].map((i) => { const t = ((f / 18 + i / 3) % 1); return <ellipse key={i} cx={b[0]} cy={b[1] + 10 + t * 120} rx={8} ry={13} fill="#BFE2F4" stroke={L} strokeWidth={1.6} opacity={1 - t} />; })}</g>}</g>;
};

/* ---------- xe ---------- */
/** xe máy số nhìn ngang: gốc = giữa hai bánh trên mặt đất, dài ~400·s; flip: đầu xe sang trái; den: đèn pha bật */
export const XeMay: React.FC<{ x: number; y: number; s?: number; flip?: boolean; mau?: string; den?: boolean }> = ({ x, y, s = 1, flip, mau = "#B8302A", den }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    {den && <path d="M190 -150 L560 -230 L560 -40Z" fill="#FFF4C0" opacity={0.25} />}
    {[-140, 140].map((c) => <g key={c}><circle cx={c} cy={-62} r={62} fill="#1E1E22" stroke={L} strokeWidth={5} /><circle cx={c} cy={-62} r={30} fill="#9A9AA2" stroke={L} strokeWidth={3} /></g>)}
    <path d="M-160 -120 Q-100 -190 20 -180 L80 -150 L160 -170 L190 -140 L140 -100 H-60 Q-120 -96 -160 -120Z" fill={mau} stroke={L} strokeWidth={5} />
    <path d="M-150 -170 Q-60 -200 30 -186 L24 -170 Q-60 -182 -146 -156Z" fill="#1E1E24" stroke={L} strokeWidth={4} />
    <path d="M140 -100 L170 -260 M130 -260 H200" stroke={L} strokeWidth={9} /><path d="M140 -100 L170 -260" stroke="#A8ACB4" strokeWidth={5} /><circle cx={196} cy={-214} r={18} fill={den ? "#FFF4C0" : "#E8E4D0"} stroke={L} strokeWidth={4} />
    <path d="M-60 -96 L-40 -40 H60 L80 -96" fill="#3A3A40" stroke={L} strokeWidth={4} />
  </g>
);
/** xe tải ben nhỏ nhìn ngang: gốc = giữa bánh trên mặt đất, dài ~760·s; ben: thùng nâng đổ hàng */
export const XeTai: React.FC<{ x: number; y: number; s?: number; flip?: boolean; dem?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, flip, dem, children }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    {[-240, -110, 250].map((c) => <g key={c}><circle cx={c} cy={-58} r={58} fill="#1A1A1E" stroke={L} strokeWidth={5} /><circle cx={c} cy={-58} r={24} fill="#8A8A92" /></g>)}
    <path d="M-380 -110 H170 V-330 H-380Z" fill={dem ? "#2A4A3A" : "#3A7A5A"} stroke={L} strokeWidth={6} />{[-280, -180, -80, 20, 120].map((c) => <path key={c} d={`M${c} -320 V-120`} stroke={dem ? "#1E3A2A" : "#2A5A42"} strokeWidth={6} />)}
    {children}
    <path d="M180 -110 H390 V-250 L340 -360 H180Z" fill={dem ? "#6A6A70" : "#E8E4D8"} stroke={L} strokeWidth={6} /><path d="M200 -250 V-340 H330 L370 -250Z" fill={dem ? "#2A3448" : "#8AB8D8"} stroke={L} strokeWidth={5} />
    <rect x={360} y={-170} width={40} height={30} fill={dem ? "#FFF4C0" : "#F2E8B0"} stroke={L} strokeWidth={3} /><path d="M-390 -110 H400" stroke={L} strokeWidth={10} />
  </g>
);

/* ---------- điện thoại ---------- */
/** điện thoại cầm dọc: gốc = tâm, rộng 360·s, màn hình vẽ bằng children trong hộp (-160,-330)–(160,330) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; sang?: number }> = ({ x, y, s = 1, r = 0, children, sang = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <Quang x={0} y={0} r={460} k={0.35 * sang} c="#D8ECFF" />
    <rect x={-180} y={-360} width={360} height={720} rx={44} fill="#16181E" stroke={L} strokeWidth={8} />
    <rect x={-160} y={-330} width={320} height={660} rx={20} fill="#F2F4F6" />
    <g>{children}</g>
    <rect x={-40} y={-350} width={80} height={14} rx={7} fill="#2A2C34" />
  </g>
);
/** khung tin nhắn kiểu Zalo (tự vẽ, không logo): thanh trên xanh có tên, nội dung là children (y từ -230) */
export const KhungTin: React.FC<{ ten: string; children?: React.ReactNode }> = ({ ten, children }) => (
  <g><rect x={-160} y={-330} width={320} height={90} rx={20} fill="#1F7AE8" /><rect x={-160} y={-270} width={320} height={30} fill="#1F7AE8" /><path d="M-136 -286 l-14 12 l14 12" stroke="#FFF" strokeWidth={5} fill="none" /><circle cx={-100} cy={-274} r={20} fill="#E8EEF6" /><text x={-100} y={-266} fontFamily={FONT} fontSize={18} fontWeight={800} fill="#1F7AE8" textAnchor="middle">VL</text><text x={-70} y={-266} fontFamily={FONT} fontSize={19} fontWeight={800} fill="#FFF">{ten}</text>{children}</g>
);
/** thông báo trượt xuống trên màn hình khóa: gốc = tâm, rộng 300 */
export const ThongBao: React.FC<{ x: number; y: number; ten: string; noi: string }> = ({ x, y, ten, noi }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-150} y={-50} width={300} height={100} rx={22} fill="#FFFFFF" opacity={0.95} stroke="#C8CCD4" strokeWidth={2} /><rect x={-134} y={-34} width={40} height={40} rx={10} fill="#1F7AE8" /><text x={-114} y={-7} fontFamily={FONT} fontSize={15} fontWeight={900} fill="#FFF" textAnchor="middle">Tin</text><text x={-84} y={-14} fontFamily={FONT} fontSize={17} fontWeight={800} fill="#1A1C22">{ten}</text><text x={-84} y={18} fontFamily={FONT} fontSize={17} fill="#3A3E48">{noi}</text></g>
);

/* ---------- đồ trong nhà ---------- */
/** phản gỗ (giường tre gỗ ván) nhìn ba phần tư: gốc = giữa mép trước mặt phản, rộng w */
export const Phan: React.FC<{ x: number; y: number; w?: number; toi?: boolean }> = ({ x, y, w = 900, toi }) => (
  <g strokeLinejoin="round"><path d={`M${x - w / 2} ${y} L${x - w / 2 + 90} ${y - 140} H${x + w / 2 - 50} L${x + w / 2} ${y}Z`} fill={toi ? "#3A2618" : "#8A5A34"} stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${x - w / 2 + 15 * (6 - i) + (i * w) / 6} ${y - 2} L${x - w / 2 + 90 + (i * (w - 140)) / 6} ${y - 138}`} stroke={toi ? "#2A1A10" : "#6A4224"} strokeWidth={3} />)}<rect x={x - w / 2} y={y} width={w} height={40} fill={toi ? "#2A1A10" : "#6A4224"} stroke={L} strokeWidth={6} />{[x - w / 2 + 30, x + w / 2 - 30].map((c) => <rect key={c} x={c - 16} y={y + 40} width={32} height={90} fill={toi ? "#2A1A10" : "#5A3A1E"} stroke={L} strokeWidth={5} />)}</g>
);
/** ảnh thờ ông (ảnh đen trắng ông cụ đội khăn xếp, khung gỗ): gốc = tâm, rộng 200·s */
export const AnhOng: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-100} y={-130} width={200} height={260} fill="#4A2A16" stroke={L} strokeWidth={6} /><rect x={-82} y={-112} width={164} height={224} fill="#CFC8B8" /><path d="M-72 112 Q-72 40 0 30 Q72 40 72 112Z" fill="#3A3A3E" /><circle cy={-14} r={44} fill="#B8AE9E" stroke="#4A4440" strokeWidth={3} /><path d="M-48 -26 Q-50 -76 0 -80 Q50 -76 48 -26 Q0 -48 -48 -26Z" fill="#2A2A2E" /><path d="M-18 -14 q6 -4 12 0 M6 -14 q6 -4 12 0 M-12 14 Q0 20 12 14" stroke="#3A3430" strokeWidth={3} fill="none" /></g>
);
/** ban thờ gia tiên nhà thờ họ: gốc = giữa mép trước mặt ban, rộng 640·s; ảnh ông, bát hương, đèn đỏ, lọ hoa */
export const BanTho: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-320} y={0} width={640} height={300} fill={toi ? "#3A1A10" : "#6A2A16"} stroke={L} strokeWidth={6} /><path d="M-300 30 H300" stroke="#C8962E" strokeWidth={6} />
    <rect x={-340} y={-20} width={680} height={24} fill={toi ? "#4A2414" : "#8A3A1E"} stroke={L} strokeWidth={5} />
    <AnhOng x={0} y={-200} s={0.9} />
    <g transform="translate(0 -22)"><path d="M-46 0 Q-52 -56 0 -58 Q52 -56 46 0Z" fill="#C8962E" stroke={L} strokeWidth={4} />{[-14, 0, 14].map((c, i) => <g key={c}><path d={`M${c} -58 V-120`} stroke="#B8282A" strokeWidth={3.4} /><path d={`M${c} -124 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 10} -110`} stroke="#EEF0F2" strokeWidth={4} fill="none" opacity={0.3} /></g>)}</g>
    {[-230, 230].map((c) => <g key={c}><Quang x={c} y={-70} r={120} k={0.7} c="#FF3A2A" /><path d={`M${c - 16} -20 L${c - 10} -46 H${c + 10} L${c + 16} -20Z`} fill="#C8A040" stroke={L} strokeWidth={4} /><path d={`M${c} -46 Q${c - 26} -74 ${c} -110 Q${c + 26} -74 ${c} -46Z`} fill="#FF4A3A" stroke={L} strokeWidth={4} /></g>)}
    <g transform="translate(-130 -22)"><path d="M-22 0 L-16 -70 H16 L22 0Z" fill="#E8E2D2" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <circle key={i} cx={-18 + i * 12} cy={-86 - (i % 2) * 12} r={12} fill={["#F2D23A", "#E85A4A", "#F4F0E0", "#E8A020"][i]} stroke={L} strokeWidth={2} />)}</g>
    <g transform="translate(130 -22)"><ellipse rx={56} ry={14} fill="#C8962E" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={-30 + (i % 3) * 30} cy={-22 - Math.floor(i / 3) * 24} r={18} fill={["#E8A020", "#5AA040", "#F2D23A"][i % 3]} stroke={L} strokeWidth={2.4} />)}</g>
  </g>;
};
/** mâm lễ tạ mộ (gà luộc, xôi, hoa cúc, chè, vàng mã): gốc = tâm mâm, rộng 500·s */
export const MamLe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={18} rx={260} ry={60} fill="#000" opacity={0.25} /><ellipse rx={250} ry={58} fill="#C8862E" stroke={L} strokeWidth={6} /><ellipse rx={222} ry={46} fill="#A86A22" />
    <g transform="translate(-110 -10)"><ellipse rx={80} ry={22} fill="#F2F2EE" stroke={L} strokeWidth={4} /><path d="M-56 -4 Q-46 -56 8 -52 Q56 -46 56 -8 Q0 8 -56 -4Z" fill="#F2C060" stroke={L} strokeWidth={4} /><path d="M46 -36 q18 -18 12 -36" stroke={L} strokeWidth={7} fill="none" /><path d="M46 -36 q18 -18 12 -36" stroke="#F2C060" strokeWidth={3.4} fill="none" /></g>
    <g transform="translate(40 -18)"><ellipse rx={64} ry={18} fill="#F2F2EE" stroke={L} strokeWidth={4} /><path d="M-48 -2 Q0 -52 48 -2Z" fill="#F2E28A" stroke={L} strokeWidth={4} /></g>
    <g transform="translate(160 -8)"><path d="M-18 0 L-12 -60 H12 L18 0Z" fill="#E8E2D2" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <circle key={i} cx={-20 + (i % 3) * 20} cy={-76 - Math.floor(i / 3) * 18} r={13} fill="#F2D23A" stroke={L} strokeWidth={2} />)}</g>
    <g transform="translate(-10 30)">{vach(3).map((_, i) => <rect key={i} x={-60 + i * 10} y={-14 - i * 8} width={110} height={20} fill={["#F2C84A", "#D8302A", "#E8A030"][i]} stroke={L} strokeWidth={2.4} />)}</g>
  </g>
);
/** chiếu cói nhà thờ họ hình thang: dùng Chieu với màu cói */
export const ChieuCoi: React.FC<{ q: [P2, P2, P2, P2] }> = ({ q }) => <Chieu q={q} n={18} v="#B8302A" c="#D8C084" />;
/** tờ giấy tờ chữ viết tay nhỏ đặt giữa chiếu (không đọc được): gốc = tâm, rộng 200·s */
export const ToGiay: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-100} y={-70} width={200} height={140} fill="#F4F0E4" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M-80 ${-48 + i * 22} H${70 - (i % 2) * 30}`} stroke="#2A3A7A" strokeWidth={3.4} opacity={0.7} />)}<path d="M-80 52 H60" stroke="#B8241E" strokeWidth={5} /></g>;
/** sương sớm trôi ngang: y = cao độ dải */
export const Suong: React.FC<{ y: number; k?: number; n?: number }> = ({ y, k = 0.4, n = 6 }) => { const f = useCurrentFrame(); return <g>{vach(n).map((_, i) => <ellipse key={i} cx={((i * 300 + f * (0.5 + i * 0.12)) % 1800) - 360} cy={y + (i % 3) * 120 - 120} rx={520} ry={70 + (i % 2) * 40} fill="#F4F6F4" opacity={k * (0.6 + 0.4 * Math.sin(i))} />)}</g>; };
/** bụi bay lơ lửng trong luồng sáng */
export const BuiSang: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; n?: number }> = ({ x, y, w = 600, h = 800, c = "#FFF2C8", n = 30 }) => { const f = useCurrentFrame(); return <g>{vach(n).map((_, i) => { const u = (r01(i, 2) + f / (300 + r01(i, 3) * 200)) % 1; return <circle key={i} cx={x + (r01(i, 4) - 0.5) * w + Math.sin(f / 24 + i) * 18} cy={y + h / 2 - u * h} r={2 + r01(i, 5) * 3.4} fill={c} opacity={0.6 * Math.sin(u * Math.PI)} />; })}</g>; };
