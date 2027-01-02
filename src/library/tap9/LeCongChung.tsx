import React from "react";
import { useCurrentFrame } from "remotion";
import { Chieu, Chu, DaiToi, FONT, Nen, Oi, Quang, R, r01, Troi, useHas } from "./KieuDungChung";
import { CHUOI, CHUOI_D, CHUOI_S, L, NHU, NHU_D, XANH, XANH_D, XANH_S, len, useUid, vach, type P2 } from "./LeCongNguoi";

/* Đồ vật dùng chung tập "Lên đền phải mua lễ năm triệu ở cổng" (đền Khe Mây trên đồi, Lục Yên: dựng). Gốc tọa độ ghi ở từng món.
 * CỔNG ĐỀN: hai trụ bê tông vuông quét vôi vàng cũ, mũ trụ, xà ngang biển chữ "ĐỀN KHE MÂY"; trong là sân xi măng, đền mới đổ mái bê tông sơn đỏ.
 * QUẦY LỄ bà Đượm sát trụ trái: khung sắt, mái tôn xanh, kệ tầng xếp MÂM BỌC GIẤY BÓNG cao ngất, biển "MÂM LỄ CHẦU 5.000.000Đ", loa thùng.
 * BUỒNG CHUỐI TÂY XANH của bà cụ: vật chứng đi trọn một ngày (quang gánh tre, đầu sau hòn đá). SỔ CON bìa xanh nhạt, nét gạch năm nét bó một. */
export { Chieu, Chu, DaiToi, FONT, Nen, Oi, Quang, R, r01, Troi, useHas };
export type Gio = "som" | "ngay" | "chieu" | "toi" | "dem";
export const toiG = (g: Gio) => g === "toi" || g === "dem";

/* ---------- đồi rừng ---------- */
const RUNG: Record<Gio, string[]> = { som: ["#8AA6A0", "#6E9488", "#557E6A", "#3E6A50"], ngay: ["#7EA890", "#5E9070", "#467A56", "#336A44"], chieu: ["#8E8A86", "#6E7A6A", "#56684E", "#42563C"], toi: ["#4A4A5E", "#3A4050", "#2E3842", "#243034"], dem: ["#1E2638", "#18202E", "#141A26", "#10161E"] };
/** đồi rừng nhiều lớp (tán cây tròn sát nhau), sương lưng chừng. y = chân lớp gần nhất */
export const DoiRung: React.FC<{ y: number; g?: Gio; suong?: number }> = ({ y, g = "ngay", suong = 0.4 }) => {
  const f = useCurrentFrame(), C = RUNG[g], toi = toiG(g);
  return <g>
    {[0, 1, 2, 3].map((k) => <g key={k}>
      <path d={`M-300 ${y - 520 + k * 120} ${vach(9).map((_, i) => `Q${-200 + i * 180} ${y - 640 + k * 120 - r01(i, k + 3) * 140} ${-110 + i * 180} ${y - 540 + k * 120 - r01(i, k + 7) * 50}`).join(" ")} V${y + 300} H-300Z`} fill={C[k]} />
      {k >= 2 && vach(16).map((_, i) => <circle key={i} cx={-260 + i * 100 + r01(i, k) * 40} cy={y - 560 + k * 120 + r01(i, k + 9) * 50} r={44 + r01(i, k + 4) * 26} fill={C[k]} stroke={toi ? "#0E141A" : "#2A4A34"} strokeWidth={3} opacity={0.95} />)}
    </g>)}
    {vach(4).map((_, i) => <ellipse key={i} cx={((i * 380 + f * (0.5 + i * 0.2)) % 1700) - 300} cy={y - 380 + i * 60} rx={380} ry={36} fill={toi ? "#3A4462" : "#F2F4F2"} opacity={suong} />)}
  </g>;
};
/** một con chim chích nhỏ đậu cành: gốc = chân. hot: đang hót (mỏ mở, nhún) · im: đứng im (không nhún, mỏ khép) */
export const Chim: React.FC<{ x: number; y: number; s?: number; hot?: boolean; i?: number; flip?: boolean; toi?: boolean }> = ({ x, y, s = 1, hot, i = 0, flip, toi }) => {
  const f = useCurrentFrame(), nhun = hot ? Math.abs(Math.sin(f / 4 + i)) * 6 : 0, mo = hot && Math.sin(f / 3 + i * 2) > 0;
  return <g transform={`translate(${x} ${y - nhun}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <path d="M-4 0 V-12 M4 0 V-12" stroke={L} strokeWidth={3} />
    <ellipse cx={0} cy={-26} rx={22} ry={16} fill={toi ? "#4A4A3A" : "#8A7A3A"} stroke={L} strokeWidth={3} /><path d="M-18 -24 L-40 -18 L-20 -16Z" fill={toi ? "#3A3A2E" : "#6A5A2A"} stroke={L} strokeWidth={2.4} />
    <circle cx={14} cy={-40} r={11} fill={toi ? "#5A5A44" : "#A89A4A"} stroke={L} strokeWidth={3} /><circle cx={18} cy={-42} r={2.4} fill={L} />
    <path d={mo ? "M24 -42 L36 -46 L24 -38 L34 -32Z" : "M24 -42 L36 -40 L24 -37Z"} fill="#E8A040" stroke={L} strokeWidth={1.6} />
    {mo && <path d="M42 -50 q6 -4 10 0 M44 -42 q6 -2 10 2" stroke={toi ? "#8A8A7A" : "#FFFFFF"} strokeWidth={2.4} fill="none" opacity={0.8} />}
  </g>;
};
/** cành cây chìa ngang có chim đậu: (x,y) gốc cành, dài w; n chim */
export const CanhChim: React.FC<{ x: number; y: number; w?: number; n?: number; hot?: boolean; s?: number; toi?: boolean; flip?: boolean }> = ({ x, y, w = 520, n = 5, hot, s = 1, toi, flip }) => {
  const k = flip ? -1 : 1, f = useCurrentFrame();
  return <g strokeLinecap="round">
    <path d={`M${x} ${y} Q${x + k * w * 0.5} ${y - 50} ${x + k * w} ${y - 20}`} stroke={L} strokeWidth={24 * s} fill="none" /><path d={`M${x} ${y} Q${x + k * w * 0.5} ${y - 50} ${x + k * w} ${y - 20}`} stroke={toi ? "#2E2620" : "#5A4430"} strokeWidth={16 * s} fill="none" />
    {vach(9).map((_, i) => { const t = i / 8, xx = x + k * w * t, yy = y - 40 * Math.sin(t * 3.1) - 10; return <ellipse key={i} cx={xx} cy={yy - 30 + Math.sin(f / 20 + i) * 3} rx={46 * s} ry={22 * s} transform={`rotate(${-30 + i * 9} ${xx} ${yy - 30})`} fill={toi ? "#1E2A22" : ["#3E7A3E", "#4E8A44", "#2E6A36"][i % 3]} stroke={L} strokeWidth={2.4} />; })}
    {vach(n).map((_, i) => { const t = 0.2 + (i / Math.max(1, n - 1)) * 0.7, xx = x + k * w * t, yy = y - 46 * Math.sin(t * 3.1) - 2; return <Chim key={i} x={xx} y={yy} s={0.9 * s} hot={hot} i={i} flip={i % 2 === 1} toi={toi} />; })}
  </g>;
};

/* ---------- bậc đá, cổng, đền ---------- */
/** dốc bậc đá ong xám ướt sương: từ đáy (x0,y0) rộng w0 lên đỉnh (x1,y1) rộng w1, n bậc */
export const BacDa: React.FC<{ x0: number; y0: number; w0: number; x1: number; y1: number; w1: number; n?: number; toi?: boolean; reu?: boolean }> = ({ x0, y0, w0, x1, y1, w1, n = 12, toi, reu = true }) => (
  <g strokeLinejoin="round">{vach(n).map((_, j) => { const i = n - 1 - j, t0 = i / n, t1 = (i + 1) / n, e = (t: number) => t * t * 0.4 + t * 0.6, a = e(t0), b = e(t1);
    const ya = y0 + (y1 - y0) * a, yb = y0 + (y1 - y0) * b, xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b, wa = w0 + (w1 - w0) * a, wb = w0 + (w1 - w0) * b, h = (ya - yb) * 0.45;
    return <g key={i}><path d={`M${xa - wa / 2} ${ya} H${xa + wa / 2} L${xb + wb / 2} ${yb + h} H${xb - wb / 2}Z`} fill={toi ? "#2E3036" : ["#8E8A80", "#9A968A", "#86827A"][i % 3]} stroke={L} strokeWidth={Math.max(2, 5 * (1 - a))} />
      <path d={`M${xb - wb / 2} ${yb + h} H${xb + wb / 2} V${yb} H${xb - wb / 2}Z`} fill={toi ? "#3A3C42" : "#B2AEA2"} stroke={L} strokeWidth={Math.max(2, 4 * (1 - a))} />
      {reu && <path d={`M${xa - wa / 2 + 10} ${ya - 4} q${wa * 0.1} -8 ${wa * 0.2} 0`} stroke={toi ? "#1E2A22" : "#5A7A3A"} strokeWidth={Math.max(2, 6 * (1 - a))} fill="none" opacity={0.8} />}</g>; })}</g>
);
/** trụ cổng vuông bê tông quét vôi vàng cũ, mũ trụ hai tầng: gốc = giữa chân, cao h */
export const TruCong: React.FC<{ x: number; y: number; h?: number; w?: number; toi?: boolean; den?: boolean }> = ({ x, y, h = 820, w = 120, toi, den }) => (
  <g strokeLinejoin="round">
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={toi ? "#6A6250" : "#D8C48A"} stroke={L} strokeWidth={7} />
    <rect x={x - w / 2} y={y - h} width={w * 0.28} height={h} fill="#000" opacity={0.1} />
    {vach(5).map((_, i) => <path key={i} d={`M${x - w / 2 + 8} ${y - 60 - i * 150} q${w * 0.3} ${8} ${w * 0.6} -4`} stroke={toi ? "#4A4436" : "#A8945E"} strokeWidth={3} fill="none" opacity={0.6} />)}
    <path d={`M${x - w / 2} ${y - 40} H${x + w / 2} V${y} H${x - w / 2}Z`} fill={toi ? "#3A3E38" : "#7A8A6A"} opacity={0.5} />
    <rect x={x - w / 2 - 22} y={y - h - 40} width={w + 44} height={40} fill={toi ? "#5A5244" : "#C8B070"} stroke={L} strokeWidth={6} />
    <path d={`M${x - w / 2 - 36} ${y - h - 40} L${x} ${y - h - 120} L${x + w / 2 + 36} ${y - h - 40}Z`} fill={toi ? "#5A2420" : "#B8342A"} stroke={L} strokeWidth={6} />
    <circle cx={x} cy={y - h - 132} r={14} fill={toi ? "#6A5A3A" : NHU} stroke={L} strokeWidth={4} />
    {den && <g><Quang x={x} y={y - h + 60} r={160} k={0.7} c="#FFC870" /><circle cx={x} cy={y - h + 60} r={16} fill="#FFF2C8" stroke={L} strokeWidth={3} /></g>}
  </g>
);
/** đền chính trên đồi: mái bê tông mới đổ sơn đỏ (đao cong bê tông), tường vàng chanh, ba cửa gỗ. gốc = giữa chân, rộng ~760·s */
export const DenChinh: React.FC<{ x: number; y: number; s?: number; toi?: boolean; den?: boolean }> = ({ x, y, s = 1, toi, den }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {den && <Quang x={0} y={-180} r={460} k={0.6} c="#FFB060" />}
    <path d="M-380 0 H380 V-40 H-380Z" fill={toi ? "#4A4844" : "#C8C4BA"} stroke={L} strokeWidth={6} />
    <rect x={-340} y={-300} width={680} height={260} fill={toi ? "#6A5E3A" : "#E8D07A"} stroke={L} strokeWidth={6} />
    {[-210, 0, 210].map((c) => <g key={c}><rect x={c - 62} y={-250} width={124} height={210} fill={den ? "#FFC870" : toi ? "#2A1E18" : "#6A3A22"} stroke={L} strokeWidth={5} />{!den && <path d={`M${c} -250 V-40`} stroke={L} strokeWidth={4} />}</g>)}
    {[-340, -110, 110, 340].map((c) => <rect key={c} x={c - 18} y={-300} width={36} height={260} fill={toi ? "#5A2420" : "#C03028"} stroke={L} strokeWidth={5} />)}
    <path d="M-430 -290 Q-300 -310 0 -312 Q300 -310 430 -290 L460 -330 Q420 -318 380 -380 H-380 Q-420 -318 -460 -330Z" fill={toi ? "#5A1E1A" : "#C8281E"} stroke={L} strokeWidth={7} />
    <path d="M-300 -380 Q-150 -396 0 -396 Q150 -396 300 -380 L320 -410 Q280 -404 250 -450 H-250 Q-280 -404 -320 -410Z" fill={toi ? "#6A2420" : "#D8322A"} stroke={L} strokeWidth={6} />
    <path d="M-240 -446 H240" stroke={toi ? "#7A6A3A" : NHU} strokeWidth={8} /><circle cy={-470} r={18} fill={toi ? "#7A6A3A" : NHU} stroke={L} strokeWidth={4} />
    {[-460, 460, -320, 320].map((c, i) => <path key={i} d={`M${c} ${i < 2 ? -330 : -410} q${c < 0 ? -18 : 18} -24 ${c < 0 ? -6 : 6} -46`} stroke={toi ? "#7A6A3A" : NHU} strokeWidth={9} fill="none" strokeLinecap="round" />)}
    <rect x={-120} y={-296} width={240} height={36} fill={toi ? "#6A5A2A" : "#F2D24A"} stroke={L} strokeWidth={4} /><Chu x={0} y={-269} s={24} c="#B81818" a="middle" b={800} w={200}>ĐỀN KHE MÂY</Chu>
  </g>
);

/* ---------- quầy lễ ---------- */
/** mâm lễ bọc giấy bóng kính: mâm nhựa đỏ, chồng hoa quả, hộp bánh, tiền vàng, hoa; giấy bóng túm đỉnh, nơ đỏ. gốc = giữa đáy, cao ~ 300·s·cao */
export const MamBong: React.FC<{ x: number; y: number; s?: number; cao?: number; toi?: boolean; i?: number; boc?: boolean }> = ({ x, y, s = 1, cao = 1, toi, i = 0, boc = true }) => {
  const f = useCurrentFrame(), lap = 0.4 + 0.4 * Math.max(0, Math.sin(f / 9 + i * 1.7)), H = 300 * cao;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={-10} rx={130} ry={24} fill={toi ? "#6A1A18" : "#D02A24"} stroke={L} strokeWidth={5} /><path d="M-130 -10 Q0 26 130 -10 V2 Q0 38 -130 2Z" fill={toi ? "#4A1210" : "#9A1A16"} stroke={L} strokeWidth={4} />
    {/* chồng đồ lễ */}
    <rect x={-96} y={-90} width={86} height={70} fill={toi ? "#7A5A1A" : "#F2B83A"} stroke={L} strokeWidth={4} /><Chu x={-53} y={-48} s={15} c="#B81818" a="middle" b={800}>BÁNH</Chu>
    <rect x={10} y={-80} width={80} height={60} fill={toi ? "#6A1E1E" : "#C8302A"} stroke={L} strokeWidth={4} /><path d="M20 -66 H80 M20 -40 H80" stroke={NHU} strokeWidth={3} />
    {[-60, 0, 60].map((c, k) => <circle key={k} cx={c} cy={-120 - (k % 2) * 10} r={34} fill={toi ? "#4A6A2A" : "#8AC04A"} stroke={L} strokeWidth={4} />)}
    {[-30, 30].map((c, k) => <circle key={k} cx={c} cy={-170} r={26} fill={toi ? "#6A1A1A" : "#E0342E"} stroke={L} strokeWidth={4} />)}
    <g transform={`translate(0 ${-160 - H * 0.2})`}>{vach(5).map((_, k) => <path key={k} d={`M${-40 + k * 18} 40 Q${-48 + k * 20} -10 ${-20 + k * 12} -30`} stroke={toi ? "#8A6A1A" : "#F2C83A"} strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>
    <g transform={`translate(0 ${-150 - H * 0.42})`}>{vach(6).map((_, k) => <circle key={k} cx={Math.cos(k) * 26} cy={Math.sin(k) * 18} r={16} fill={toi ? "#8A6A1A" : "#F6D23A"} stroke={L} strokeWidth={3} />)}<circle r={14} fill={toi ? "#6A1A1A" : "#E83A2A"} stroke={L} strokeWidth={3} /></g>
    <rect x={-40} y={-240 - H * 0.2} width={40} height={60} fill={toi ? "#7A5A1A" : NHU} stroke={L} strokeWidth={3} transform="rotate(-12)" /><rect x={10} y={-246 - H * 0.2} width={40} height={60} fill={toi ? "#6A1A1A" : "#D8302A"} stroke={L} strokeWidth={3} transform="rotate(10)" />
    {/* giấy bóng kính */}
    {boc && <g><path d={`M-128 -14 Q-150 ${-H * 0.6} -40 ${-H - 60} L-16 ${-H - 110} L16 ${-H - 110} L40 ${-H - 60} Q150 ${-H * 0.6} 128 -14`} fill="#E8F4FF" fillOpacity={0.16} stroke="#F4FAFF" strokeWidth={4} strokeOpacity={0.85} />
      <path d={`M-100 -40 Q-118 ${-H * 0.6} -30 ${-H - 40}`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={lap} strokeLinecap="round" /><path d={`M80 -60 Q100 ${-H * 0.5} 50 ${-H * 0.9}`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={lap * 0.7} strokeLinecap="round" />
      <path d={`M-22 ${-H - 70} q-30 -20 -36 6 q20 14 36 -6 q30 -20 36 6 q-20 14 -36 -6Z`} fill="#D8241E" stroke={L} strokeWidth={3} /><path d={`M-6 ${-H - 66} l-10 40 M6 ${-H - 66} l12 38`} stroke="#D8241E" strokeWidth={6} strokeLinecap="round" /></g>}
  </g>;
};
/** biển giá: "MÂM LỄ CHẦU / 5.000.000Đ" trên tấm alu trắng chữ đỏ: gốc = tâm */
export const BienGia: React.FC<{ x: number; y: number; s?: number; r?: number; toi?: boolean }> = ({ x, y, s = 1, r = 0, toi }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-170} y={-70} width={340} height={140} rx={8} fill={toi ? "#B8B4A8" : "#FBF8EE"} stroke={L} strokeWidth={5} /><rect x={-160} y={-60} width={320} height={120} rx={6} fill="none" stroke="#C8241E" strokeWidth={3} />
    <Chu x={0} y={-14} s={34} c="#C8241E" a="middle" b={800} w={300}>MÂM LỄ CHẦU</Chu><Chu x={0} y={42} s={44} c="#1E2A6A" a="middle" b={800} w={300}>5.000.000Đ</Chu></g>
);
/** loa thùng kẹp cột (phát bản văn thu sẵn): gốc = tâm */
export const LoaThung: React.FC<{ x: number; y: number; s?: number; keu?: boolean }> = ({ x, y, s = 1, keu }) => { const f = useCurrentFrame(); return (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-46} y={-60} width={92} height={120} rx={8} fill="#2A2A30" stroke={L} strokeWidth={5} /><circle cy={-18} r={30} fill="#3E3E46" stroke={L} strokeWidth={4} /><circle cy={-18} r={12 + (keu ? Math.abs(Math.sin(f / 2)) * 3 : 0)} fill="#1A1A1E" /><circle cy={38} r={12} fill="#3E3E46" stroke={L} strokeWidth={3} />
    {keu && [0, 1, 2].map((i) => <path key={i} d={`M${56 + i * 16} -40 q14 22 0 44`} stroke="#E8E4D8" strokeWidth={4} fill="none" opacity={0.4 + 0.4 * Math.sin(f / 4 - i)} />)}</g>
); };
/** quầy lễ của bà Đượm: khung sắt, mái tôn xanh, kệ ba tầng xếp mâm bọc giấy bóng, biển giá, loa, xấp vàng mã. gốc = giữa chân, rộng ~560·s.
 *  het: kệ trống (bán hết) · do: đang dỡ (giấy bóng xé, tôn nghiêng) · toi */
export const QuayLe: React.FC<{ x: number; y: number; s?: number; toi?: boolean; het?: boolean; do_?: boolean; loa?: boolean; bien?: boolean }> = ({ x, y, s = 1, toi, het, do_, loa = true, bien = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-280, 280].map((c) => <rect key={c} x={c - 10} y={-640} width={20} height={640} fill={toi ? "#3A3A40" : "#6A6E76"} stroke={L} strokeWidth={5} />)}
    <g transform={do_ ? "rotate(-7 -280 -640)" : undefined}><path d="M-330 -620 L330 -660 L340 -610 L-320 -570Z" fill={toi ? "#2A4A5A" : "#3A8AA8"} stroke={L} strokeWidth={6} />{vach(11).map((_, i) => <path key={i} d={`M${-310 + i * 60} ${-596 - i * 3.6} l6 -38`} stroke={toi ? "#1E3440" : "#2A6A84"} strokeWidth={4} />)}</g>
    {/* kệ ba tầng phủ khăn đỏ */}
    {[-120, -300, -460].map((yy, k) => <g key={k}><rect x={-270} y={yy} width={540} height={20} fill={toi ? "#4A1A18" : "#B8241E"} stroke={L} strokeWidth={4} /><path d={`M-270 ${yy + 20} H270`} stroke={NHU} strokeWidth={3} /></g>)}
    <rect x={-270} y={-120} width={540} height={120} fill={toi ? "#3A1412" : "#8A1A16"} stroke={L} strokeWidth={5} /><path d="M-270 -60 H270" stroke={NHU} strokeWidth={4} />
    {!het && !do_ && <g>{[-180, 0, 180].map((c, i) => <MamBong key={c} x={c} y={-120} s={0.6} cao={1.1} toi={toi} i={i} />)}{[-180, 0, 180].map((c, i) => <MamBong key={`b${c}`} x={c} y={-300} s={0.5} cao={0.9} toi={toi} i={i + 3} />)}{[-120, 120].map((c, i) => <MamBong key={`c${c}`} x={c} y={-460} s={0.42} cao={0.8} toi={toi} i={i + 6} />)}</g>}
    {het && <g>{[-200, 150].map((c) => <ellipse key={c} cx={c} cy={-126} rx={60} ry={10} fill={toi ? "#5A1A16" : "#D02A24"} stroke={L} strokeWidth={3} />)}<path d="M-60 -470 q30 -30 60 0" stroke="#F4FAFF" strokeWidth={3} fill="none" opacity={0.6} /></g>}
    {do_ && <g>{vach(6).map((_, i) => <path key={i} d={`M${-240 + i * 90} ${-130 - (i % 2) * 180} q20 -40 50 -10 q10 30 -30 40Z`} fill="#E8F4FF" fillOpacity={0.3} stroke="#F4FAFF" strokeWidth={3} />)}<MamBong x={160} y={-120} s={0.55} cao={0.9} toi={toi} boc={false} /></g>}
    {/* xấp vàng mã, nến, hương bó */}
    <g transform="translate(-200 -120)">{vach(3).map((_, i) => <rect key={i} x={-30 + i * 8} y={-24 - i * 8} width={60} height={24} fill={i % 2 ? "#F2C83A" : "#E83A2A"} stroke={L} strokeWidth={2} />)}</g>
    {bien && <BienGia x={0} y={-560} s={0.78} toi={toi} />}
    {loa && <LoaThung x={300} y={-520} s={0.7} keu={!toi} />}
  </g>
);

/* ---------- buồng chuối, gánh ---------- */
/** hình một quả chuối (mập, cong): gốc (0,0) = cuống, quả vươn lên trên rồi cong sang phải; dài ~86 */
const QUA = "M-9 2 C-12 -30 0 -62 30 -82 C40 -88 50 -82 46 -72 C26 -52 14 -26 11 4 Z";
/** một quả chuối tây rời: gốc = cuống, r = góc (0: quả dựng lên, cong sang phải). chin: vàng · boc: đã bóc nửa vỏ (ruột trắng) */
export const QuaChuoi: React.FC<{ x: number; y: number; s?: number; r?: number; chin?: boolean; toi?: boolean; boc?: boolean }> = ({ x, y, s = 1, r = 0, chin, toi, boc }) => {
  const c = toi ? "#3E6A2A" : chin ? "#F2D04A" : CHUOI, cs = chin ? "#FFF0A0" : CHUOI_S;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {boc ? <g><path d="M-6 0 C-8 -30 2 -60 26 -78 C36 -84 44 -78 40 -70 C22 -50 12 -26 8 2Z" fill="#FBF2D2" stroke={L} strokeWidth={3} /><path d="M-9 2 C-30 -10 -40 -26 -44 -40 C-30 -34 -16 -20 -6 -8Z M11 4 C30 -2 48 -10 60 -22 C44 -24 26 -16 8 -6Z" fill={c} stroke={L} strokeWidth={3} /></g>
      : <g><path d={QUA} fill={c} stroke={L} strokeWidth={3.4} /><path d="M-3 -10 C-2 -36 10 -58 30 -74" stroke={cs} strokeWidth={4} fill="none" opacity={0.8} /><path d="M42 -80 l6 -4" stroke={L} strokeWidth={6} /></g>}
    <path d="M-6 2 h14 v10 h-14Z" fill={toi ? "#4A4A2A" : "#8A8A4A"} stroke={L} strokeWidth={2.4} />
  </g>;
};
/** buồng chuối tây xanh: cuống buồng thẳng, sáu nải quả mập chĩa lên, nải trên to, nải dưới nhỏ. gốc = đầu cuống (chỗ cắt), buồng thòng xuống, dài ~380·s, rộng ~200·s.
 *  gay: số quả gãy văng (chỗ hở, cuống trắng) · mat1: nải đầu đã bẻ · toi */
export const BuongChuoi: React.FC<{ x: number; y: number; s?: number; r?: number; gay?: number; mat1?: boolean; toi?: boolean; lay?: number }> = ({ x, y, s = 1, r = 0, gay = 0, mat1, toi, lay = 0 }) => {
  const NAI = 6, c = toi ? "#3E6A2A" : CHUOI, cd = toi ? "#2A4A1E" : CHUOI_D, cs = toi ? "#5A7A3A" : CHUOI_S;
  const Qua: React.FC<{ a: number; k: number; dx: number; sau?: boolean; gayQ?: boolean }> = ({ a, k, dx, sau, gayQ }) => {
    const lat = a < 0;
    if (gayQ) return <path d={`M${dx} 0 l${lat ? -8 : 8} -10`} stroke="#F2EED8" strokeWidth={7} strokeLinecap="round" />;
    return <g transform={`translate(${dx} 0) rotate(${a}) scale(${(lat ? -1 : 1) * k} ${k})`}><path d={QUA} fill={sau ? cd : c} stroke={L} strokeWidth={3.6} />{!sau && <path d="M-3 -10 C-2 -36 10 -58 30 -74" stroke={cs} strokeWidth={4} fill="none" opacity={0.7} />}</g>;
  };
  return <g transform={`translate(${x} ${y}) rotate(${r + lay}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0 Q6 -30 2 -60" stroke={L} strokeWidth={26} fill="none" /><path d="M0 0 Q6 -30 2 -60" stroke={toi ? "#4A5A2E" : "#8A9A52"} strokeWidth={17} fill="none" /><ellipse cx={2} cy={-62} rx={13} ry={6} fill="#E8E2C0" stroke={L} strokeWidth={3} />
    <path d="M0 0 V350" stroke={L} strokeWidth={28} /><path d="M0 0 V350" stroke={toi ? "#4A5A2E" : "#8A9A52"} strokeWidth={19} />
    {vach(NAI).map((_, j) => { const i = j; if (mat1 && i === 0) return <path key={i} d="M-14 44 H14" stroke="#F2EED8" strokeWidth={8} />; const yy = 60 + i * 52, k = 1.15 - i * 0.09;
      const truoc = [-58, -36, -14, 10, 32, 54], sau = [-48, -22, 22, 48];
      return <g key={i} transform={`translate(0 ${yy})`}>
        {sau.map((a, q) => <Qua key={`s${q}`} a={a} k={k * 0.92} dx={a * 0.5} sau />)}
        {truoc.map((a, q) => <Qua key={q} a={a} k={k} dx={a * 0.55} gayQ={(i === 2 && q < Math.min(gay, 3)) || (i === 4 && q >= 6 - Math.max(0, gay - 3))} />)}
        <path d="M-40 4 Q0 14 40 4" stroke={cd} strokeWidth={8} fill="none" /></g>; }).reverse()}
    <path d="M0 350 Q16 380 2 418 Q-14 384 0 350Z" fill={toi ? "#3A1E2A" : "#6A3A3E"} stroke={L} strokeWidth={4} />
  </g>;
};
/** hòn đá cân gánh: gốc = tâm */
export const HonDa: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-70 30 Q-84 -20 -40 -50 Q10 -70 56 -40 Q86 -10 70 30 Q0 50 -70 30Z" fill={toi ? "#3A3C40" : "#8A8A84"} stroke={L} strokeWidth={5} /><path d="M-40 -30 q20 -14 46 -10" stroke={toi ? "#5A5C60" : "#B8B8B0"} strokeWidth={5} fill="none" /><path d="M10 10 l20 14" stroke={L} strokeWidth={3} opacity={0.5} /></g>
);
/** quang tre (cái giỏ dây treo đầu đòn): gốc = móc treo trên đòn; dài dây d. children: đồ trong quang (gốc ở đáy quang) */
export const QuangTre: React.FC<{ x: number; y: number; d?: number; s?: number; toi?: boolean; children?: React.ReactNode }> = ({ x, y, d = 240, s = 1, toi, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-50, -16, 16, 50].map((c) => <path key={c} d={`M0 0 L${c} ${d}`} stroke={toi ? "#5A4A2A" : "#A8884A"} strokeWidth={5} />)}
    <g transform={`translate(0 ${d})`}>{children}</g>
    <path d={`M-62 ${d} Q0 ${d + 40} 62 ${d} L54 ${d + 30} Q0 ${d + 56} -54 ${d + 30}Z`} fill={toi ? "#5A4A2A" : "#B8945A"} stroke={L} strokeWidth={4} />
    {vach(5).map((_, i) => <path key={i} d={`M${-50 + i * 25} ${d + 8} l-4 30`} stroke={toi ? "#3A2E1A" : "#8A6A3A"} strokeWidth={3} />)}
  </g>
);
/** đòn gánh tre từ a tới b (đầu trước chuối, đầu sau đá): treo quang ở hai đầu; ga = độ nhún */
export const GanhChuoi: React.FC<{ a: P2; b: P2; d?: number; s?: number; toi?: boolean; gay?: number; nhun?: number }> = ({ a, b, d = 200, s = 1, toi, gay = 0, nhun = 0 }) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + 12 + nhun;
  return <g>
    <QuangTre x={a[0]} y={a[1]} d={d * s} s={1} toi={toi}><g transform={`scale(${s * 0.7})`}><BuongChuoi x={0} y={-330} s={0.9} toi={toi} gay={gay} /></g></QuangTre>
    <QuangTre x={b[0]} y={b[1]} d={d * s} s={1} toi={toi}><HonDa x={0} y={-30 * s} s={0.8 * s} toi={toi} /></QuangTre>
    <path d={`M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`} stroke={L} strokeWidth={14 * s} fill="none" strokeLinecap="round" /><path d={`M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`} stroke={toi ? "#7A6A3A" : "#D2B064"} strokeWidth={8 * s} fill="none" strokeLinecap="round" />
  </g>;
};
/** làn mây đựng lễ nhà làm: đĩa xôi nếp nương, con gà trống luộc, cút rượu ngô. gốc = giữa đáy, rộng ~240·s */
export const LanLe: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-110 -120 Q0 -260 110 -120" stroke={L} strokeWidth={12} fill="none" /><path d="M-110 -120 Q0 -260 110 -120" stroke={toi ? "#6A5232" : "#B89058"} strokeWidth={7} fill="none" />
    <ellipse cy={-118} rx={116} ry={24} fill={toi ? "#4A3A22" : "#8A6A3A"} stroke={L} strokeWidth={4} />
    <ellipse cx={-40} cy={-130} rx={56} ry={22} fill={toi ? "#A8A090" : "#FBF4E0"} stroke={L} strokeWidth={3} /><ellipse cx={-40} cy={-138} rx={44} ry={18} fill={toi ? "#A89A70" : "#F6E6B0"} />{vach(9).map((_, i) => <circle key={i} cx={-70 + (i % 5) * 14} cy={-142 + Math.floor(i / 5) * 8} r={3} fill="#E8D490" />)}
    <g transform="translate(38 -128)"><ellipse rx={46} ry={28} fill={toi ? "#A8783A" : "#F2B850"} stroke={L} strokeWidth={4} /><path d="M30 -16 q20 -26 6 -40 q-10 10 -14 28" fill={toi ? "#A8783A" : "#F2B850"} stroke={L} strokeWidth={3} /><path d="M34 -50 l6 -8 l4 8" fill="#D83A2A" stroke={L} strokeWidth={2} /></g>
    <g transform="translate(90 -150)"><rect x={-10} y={-50} width={20} height={50} rx={6} fill="#E8F0E8" fillOpacity={0.7} stroke={L} strokeWidth={3} /><rect x={-6} y={-30} width={12} height={28} fill="#F2E8C0" /><rect x={-5} y={-62} width={10} height={14} fill="#B8302A" /></g>
    <path d="M-116 -118 Q-100 0 -70 0 H70 Q100 0 116 -118" fill={toi ? "#5A4428" : "#A8804A"} stroke={L} strokeWidth={5} />
    {vach(6).map((_, i) => <path key={i} d={`M-108 ${-100 + i * 16} Q0 ${-88 + i * 16} 108 ${-100 + i * 16}`} stroke={toi ? "#3A2C1A" : "#7A5A30"} strokeWidth={3} fill="none" />)}
  </g>
);
/** nắm cơm gói lá chuối, muối vừng: gốc = tâm */
export const NamCom: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 10 Q-40 -30 0 -34 Q40 -30 60 10 Q0 36 -60 10Z" fill="#5A8A3A" stroke={L} strokeWidth={4} /><path d="M-30 -2 Q0 -40 30 -2 Q0 12 -30 -2Z" fill="#FBF6E6" stroke={L} strokeWidth={3} />{vach(8).map((_, i) => <circle key={i} cx={-14 + (i % 4) * 9} cy={-14 + Math.floor(i / 4) * 8} r={2} fill="#5A4A3A" />)}</g>
);

/* ---------- sổ, tiền ---------- */
/** cuốn sổ con bìa xanh nhạt. mo: mở hai trang kín nét gạch (n nét, năm nét bó một) · gach: nét đang gạch thêm (0..1) · so: số viết góc trang */
export const SoGach: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean; n?: number; gach?: number; so?: string }> = ({ x, y, s = 1, r = 0, mo = true, n = 60, gach = 0, so }) => {
  const nhom = Math.floor(n / 5), du = n % 5;
  const Bo: React.FC<{ cx: number; cy: number; k?: number }> = ({ cx, cy, k = 5 }) => <g stroke="#2A3A7A" strokeWidth={3.4} strokeLinecap="round">{vach(Math.min(4, k)).map((_, i) => <path key={i} d={`M${cx + i * 9} ${cy} v-26`} />)}{k >= 5 && <path d={`M${cx - 4} ${cy - 4} L${cx + 32} ${cy - 22}`} />}</g>;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    {mo ? <g><path d="M-250 -170 H250 V170 H-250Z" fill="#9AC4C8" stroke={L} strokeWidth={5} /><path d="M-240 -160 H-4 V160 H-240Z M4 -160 H240 V160 H4Z" fill="#F6F2E2" stroke={L} strokeWidth={3} /><path d="M0 -160 V160" stroke={L} strokeWidth={4} />
      {vach(10).map((_, i) => <path key={i} d={`M-232 ${-130 + i * 30} H-12 M12 ${-130 + i * 30} H232`} stroke="#C8D2DC" strokeWidth={1.6} />)}
      {vach(nhom).map((_, i) => { const trang = Math.floor(i / 25), o = i % 25, cx = (trang ? 24 : -224) + (o % 5) * 44, cy = -110 + Math.floor(o / 5) * 54; return trang < 2 ? <Bo key={i} cx={cx} cy={cy} /> : null; })}
      {du > 0 && nhom < 50 && <Bo cx={(Math.floor(nhom / 25) ? 24 : -224) + ((nhom % 25) % 5) * 44} cy={-110 + Math.floor((nhom % 25) / 5) * 54} k={du} />}
      {gach > 0 && <path d={`M${-224 + 0} ${-110 + 5 * 54} v${-26 * gach}`} stroke="#C8241E" strokeWidth={4} strokeLinecap="round" />}
      {so && <Chu x={226} y={-136} s={22} c="#C8241E" a="end" b={800}>{so}</Chu>}</g>
      : <g><rect x={-110} y={-150} width={220} height={300} rx={8} fill="#9AC4C8" stroke={L} strokeWidth={5} /><rect x={-80} y={-110} width={160} height={50} fill="#F6F2E2" stroke={L} strokeWidth={3} /><Chu x={0} y={-76} s={26} c="#2A3A7A" a="middle" b={700}>VỞ</Chu><path d="M-110 -150 V150" stroke="#6A9AA0" strokeWidth={10} /></g>}
  </g>;
};
/** xấp tiền polyme (tờ năm trăm nghìn xanh lơ): gốc = tâm */
export const XapTien: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => <g key={i} transform={`rotate(${(i - n / 2) * 6})`}><rect x={-70} y={-30} width={140} height={60} rx={4} fill="#6ABCC8" stroke={L} strokeWidth={3} /><rect x={-62} y={-22} width={124} height={44} rx={3} fill="none" stroke="#2A7A8A" strokeWidth={2} /><circle cx={34} cy={0} r={12} fill="#2A8A9A" opacity={0.6} /></g>)}</g>
);

/* ---------- xe chợ, đồ chợ ---------- */
/** thùng giấy in chữ: gốc = giữa đáy */
export const ThungGiay: React.FC<{ x: number; y: number; s?: number; chu?: string; r?: number; toi?: boolean }> = ({ x, y, s = 1, chu = "CHUỐI", r = 0, toi }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-80 0 V-110 H80 V0Z" fill={toi ? "#7A6040" : "#C8A06A"} stroke={L} strokeWidth={5} /><path d="M-80 -110 L-60 -136 H100 L80 -110Z" fill={toi ? "#8A7050" : "#D8B47E"} stroke={L} strokeWidth={4} /><path d="M80 0 V-110 L100 -136 V-26Z" fill={toi ? "#5A4630" : "#A8844E"} stroke={L} strokeWidth={4} /><path d="M-80 -60 H80" stroke="#A88454" strokeWidth={8} opacity={0.6} /><Chu x={0} y={-48} s={26} c="#2A3A2A" a="middle" b={800} w={140}>{chu}</Chu></g>
);
/** hộp xôi xốp đóng sẵn (nắp trong): gốc = giữa đáy */
export const HopXoi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-50 0 L-56 -40 H56 L50 0Z" fill="#F4F2EC" stroke={L} strokeWidth={3} /><ellipse cy={-44} rx={52} ry={12} fill="#F2E2A0" stroke={L} strokeWidth={2} /><path d="M-56 -40 Q0 -70 56 -40" fill="#E8F4FF" fillOpacity={0.4} stroke="#F4FAFF" strokeWidth={3} /></g>
);
/** gà luộc bọc túi nilon trong (buộc chun): gốc = giữa đáy */
export const GaNilon: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><ellipse cy={-36} rx={56} ry={34} fill="#F2B850" stroke={L} strokeWidth={4} /><path d="M40 -50 q22 -28 6 -44 q-12 12 -16 30" fill="#F2B850" stroke={L} strokeWidth={3} /><path d="M-70 0 Q-80 -80 -20 -86 L0 -110 L20 -86 Q80 -80 70 0Z" fill="#F0F6FF" fillOpacity={0.25} stroke="#F4FAFF" strokeWidth={3} /><path d="M-8 -104 H8" stroke="#E83A6A" strokeWidth={5} /></g>
);
/** xe tải nhỏ thùng lửng mui bạt, nhìn đuôi xe chếch (cửa thùng sau hạ xuống): gốc = giữa đáy, rộng ~460·s. day: thùng còn đầy đồ */
export const XeChoDuoi: React.FC<{ x: number; y: number; s?: number; toi?: boolean; day?: boolean }> = ({ x, y, s = 1, toi, day = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={8} rx={260} ry={20} fill="#000" opacity={0.3} />
    {/* cabin phía sau (xa) */}<path d="M-170 -420 H170 V-560 Q160 -600 120 -600 H-120 Q-160 -600 -170 -560Z" fill={toi ? "#5A6A7A" : "#D8E0E8"} stroke={L} strokeWidth={6} /><rect x={-140} y={-580} width={280} height={110} rx={8} fill={toi ? "#2A3442" : "#7A9AB8"} stroke={L} strokeWidth={4} />
    {/* thùng lửng, mui bạt xanh */}<path d="M-230 -130 V-470 Q0 -520 230 -470 V-130Z" fill={toi ? "#2A4A6A" : "#3A6AA8"} stroke={L} strokeWidth={6} /><path d="M-230 -470 Q0 -520 230 -470" stroke={toi ? "#1E3650" : "#2A5088"} strokeWidth={10} fill="none" />
    <rect x={-210} y={-440} width={420} height={310} fill={toi ? "#14181E" : "#2A2420"} />
    {day && <g><ThungGiay x={-120} y={-130} s={0.9} toi={toi} /><ThungGiay x={50} y={-130} s={0.9} chu="XÔI" toi={toi} /><ThungGiay x={-40} y={-240} s={0.8} toi={toi} /><g transform="translate(140 -250)"><GaNilon x={0} y={0} s={0.7} /></g></g>}
    {/* cửa thùng hạ */}<path d="M-232 -130 H232 L250 -60 H-250Z" fill={toi ? "#4A5A6A" : "#B8C4CC"} stroke={L} strokeWidth={6} /><path d="M-200 -100 H200" stroke={toi ? "#3A4A5A" : "#8A98A4"} strokeWidth={5} />
    {[-190, 190].map((c) => <g key={c}><rect x={c - 34} y={-64} width={68} height={70} rx={10} fill="#1E1E24" stroke={L} strokeWidth={5} /><rect x={c - 26} y={-134} width={30} height={22} fill={toi ? "#FF5A3A" : "#D8302A"} stroke={L} strokeWidth={3} /></g>)}
    <rect x={-60} y={-40} width={120} height={36} fill="#F4F2E6" stroke={L} strokeWidth={3} /><Chu x={0} y={-14} s={20} c="#1E1E24" a="middle" b={800}>21C-3…</Chu>
  </g>
);

/* ---------- trong đền ---------- */
/** cây nến xanh trên chân đồng: gốc = đáy */
export const NenXanh: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => { const f = useCurrentFrame(), a = Math.sin(f / 3 + x) * 3; return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-130} r={150} k={0.8 * k} c="#FFC870" /><path d="M-30 0 H30 L20 -24 H-20Z" fill="#C8923A" stroke={L} strokeWidth={4} /><rect x={-11} y={-100} width={22} height={76} fill={XANH} stroke={L} strokeWidth={4} /><path d={`M0 -104 q${-9 + a} -22 0 -46 q${9 - a} 22 0 46Z`} fill="#FFD27A" stroke="#E8A040" strokeWidth={2} /></g>; };
/** ban Chầu: khám gỗ, rèm xanh lá vén, bát hương sứ, đôi nến xanh, lọ hoa, đĩa quả, cờ đuôi nheo xanh. gốc = giữa chân bệ, rộng ~700·s. Không vẽ tượng rõ mặt. */
export const BanChau: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi = true }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <Quang x={0} y={-420} r={420} k={0.5} c="#FFB860" />
    {/* bệ xây ốp gạch men đỏ */}<path d="M-340 0 H340 V-300 H-340Z" fill="#8A2A22" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M-340 ${-75 * i} H340`} stroke="#6A1E18" strokeWidth={3} />)}
    <rect x={-360} y={-320} width={720} height={26} fill="#5A3A22" stroke={L} strokeWidth={5} />
    {/* khám thờ gỗ, trong tối, rèm xanh vén hai bên (không tượng rõ mặt) */}
    <path d="M-200 -320 V-720 Q0 -800 200 -720 V-320Z" fill="#6A3A1E" stroke={L} strokeWidth={6} /><path d="M-170 -330 V-700 Q0 -770 170 -700 V-330Z" fill="#1E120E" />
    <Quang x={0} y={-520} r={160} k={0.35} c="#7AE0A0" />
    <path d="M-60 -330 Q-66 -470 0 -480 Q66 -470 60 -330Z" fill="#1E3A26" opacity={0.85} />
    {[-1, 1].map((q) => <path key={q} d={`M${q * 170} -700 Q${q * 70} -560 ${q * 150} -330 L${q * 172} -330 Z`} fill={XANH} stroke={L} strokeWidth={4} />)}
    <path d="M-200 -720 Q0 -800 200 -720" stroke={NHU} strokeWidth={8} fill="none" /><path d="M-210 -690 H210" stroke={XANH_S} strokeWidth={5} opacity={0.6} />
    {/* bát hương, nến, hoa, đĩa quả */}
    <g transform="translate(0 -324)"><path d="M-60 0 Q-64 -54 0 -56 Q64 -54 60 0Z" fill="#F4F2EC" stroke={L} strokeWidth={4} /><path d="M-50 -30 H50" stroke={XANH} strokeWidth={5} />{[-14, 0, 14].map((c, i) => <g key={c}><path d={`M${c} -56 l${(i - 1) * 5} -90`} stroke="#B8282A" strokeWidth={4} /><circle cx={c + (i - 1) * 5} cy={-147} r={4} fill="#FF8A3A" /><path d={`M${c + (i - 1) * 5} -152 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 19 + i) * 6} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.3} /></g>)}</g>
    <NenXanh x={-150} y={-322} s={0.9} /><NenXanh x={150} y={-322} s={0.9} />
    <g transform="translate(-270 -322)"><path d="M-22 0 L-28 -70 H28 L22 0Z" fill="#E8E2D2" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <circle key={i} cx={-20 + i * 10} cy={-90 - (i % 2) * 14} r={12} fill="#F2C83A" stroke={L} strokeWidth={2} />)}</g>
    <g transform="translate(270 -322)"><ellipse cy={-6} rx={50} ry={10} fill="#C8923A" stroke={L} strokeWidth={3} /><circle cx={-16} cy={-28} r={20} fill="#8AC04A" stroke={L} strokeWidth={3} /><circle cx={16} cy={-30} r={18} fill="#E8342E" stroke={L} strokeWidth={3} /></g>
    {/* cờ đuôi nheo xanh hai bên khám */}{[-260, 260].map((c, i) => <g key={c}><path d={`M${c} -330 V-780`} stroke={L} strokeWidth={7} /><path d={`M${c} -780 l${c < 0 ? 70 : -70} ${20 + Math.sin(f / 9 + i) * 6} l${c < 0 ? -70 : 70} 20Z`} fill={XANH_S} stroke={L} strokeWidth={3} /></g>)}
    {/* khăn hoa thêu trải bệ */}<path d="M-300 -294 H300 L280 -200 H-280Z" fill={XANH_D} stroke={L} strokeWidth={4} /><path d="M-280 -214 H280" stroke={NHU} strokeWidth={5} />{vach(6).map((_, i) => <circle key={i} cx={-220 + i * 88} cy={-250} r={10} fill={NHU} opacity={0.8} />)}
    {!toi && null}
  </g>;
};
/** quạt giấy xanh: gốc = chỗ cầm (đầu nan). xoe 0..1: khép → xòe; r: góc (độ, 0 = cán chúc xuống, xòe hướng lên) */
export const QuatXanh: React.FC<{ x: number; y: number; s?: number; r?: number; xoe?: number }> = ({ x, y, s = 1, r = 0, xoe = 1 }) => {
  const g = 11 + xoe * 59;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d={`M0 0 L${Math.sin((-g * Math.PI) / 180) * 200} ${-Math.cos((-g * Math.PI) / 180) * 200} A200 200 0 0 1 ${Math.sin((g * Math.PI) / 180) * 200} ${-Math.cos((g * Math.PI) / 180) * 200}Z`} fill="#D8F0DC" stroke={L} strokeWidth={6} />
    <path d={`M${Math.sin((-g * Math.PI) / 180) * 120} ${-Math.cos((-g * Math.PI) / 180) * 120} A120 120 0 0 1 ${Math.sin((g * Math.PI) / 180) * 120} ${-Math.cos((g * Math.PI) / 180) * 120}`} stroke={NHU} strokeWidth={5} fill="none" />
    {vach(9).map((_, i) => { const a = ((-g + (i * 2 * g) / 8) * Math.PI) / 180; return <path key={i} d={`M0 0 L${Math.sin(a) * 196} ${-Math.cos(a) * 196}`} stroke={XANH_D} strokeWidth={2.6} />; })}
    <path d="M0 0 V30" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M0 0 V30" stroke="#C8A060" strokeWidth={8} strokeLinecap="round" /><circle r={7} fill={NHU} stroke={L} strokeWidth={2} />
  </g>;
};
/** khăn phủ diện đỏ trùm kín đầu người ngồi: gốc = đỉnh đầu (x,y), cỡ s (khớp Roi cùng s) */
export const KhanTrum: React.FC<{ x: number; y: number; s?: number; c?: string; vien?: string }> = ({ x, y, s = 1, c = "#C8242A", vien = "#F2C23C" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-58 26 Q-60 -12 0 -16 Q60 -12 58 26 L76 150 Q0 168 -76 150Z" fill={c} stroke={L} strokeWidth={4} /><path d="M-40 14 Q0 -4 40 14" stroke={vien} strokeWidth={3} fill="none" /><path d="M-72 146 Q0 162 72 146" stroke={vien} strokeWidth={4} fill="none" />{vach(4).map((_, i) => <path key={i} d={`M${-40 + i * 26} 40 q${i % 2 ? 6 : -6} 50 ${(i - 1.5) * 8} 100`} stroke="#000" strokeOpacity={0.15} strokeWidth={3} fill="none" />)}</g>
);
/** điếu cày tre: gốc = miệng điếu (chỗ ngậm), thân chúc xuống */
export const DieuCay: React.FC<{ x: number; y: number; s?: number; r?: number; khoi?: boolean }> = ({ x, y, s = 1, r = 0, khoi }) => { const f = useCurrentFrame(); return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><path d="M0 0 V300" stroke={L} strokeWidth={40} /><path d="M0 0 V300" stroke="#C8A866" strokeWidth={32} />{[80, 170, 250].map((yy) => <path key={yy} d={`M-16 ${yy} H16`} stroke="#8A6A3A" strokeWidth={5} />)}<path d="M14 200 L50 180" stroke={L} strokeWidth={12} /><circle cx={54} cy={178} r={9} fill="#6A4A2A" stroke={L} strokeWidth={3} />
    {khoi && <path d={`M0 -10 q${Math.sin(f / 12) * 20} -50 ${Math.sin(f / 17) * 10} -120`} stroke="#E8ECF0" strokeWidth={8} fill="none" opacity={0.35} />}</g>
); };
/** bóng đèn tròn treo dây (lên đèn): gốc = điểm treo */
export const BongDen: React.FC<{ x: number; y: number; d?: number; k?: number }> = ({ x, y, d = 80, k = 1 }) => (
  <g><path d={`M${x} ${y} V${y + d}`} stroke={L} strokeWidth={3} /><Quang x={x} y={y + d + 16} r={240} k={0.65 * k} c="#FFD080" /><circle cx={x} cy={y + d + 16} r={16} fill="#FFF4C8" stroke={L} strokeWidth={3} /></g>
);
export { len, vach, XANH, XANH_D, XANH_S, NHU, NHU_D, CHUOI, CHUOI_D };
