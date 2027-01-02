import React from "react";
import { useCurrentFrame } from "remotion";
import { Chu, Quang, r01 } from "./ToSoChung";
import { L, len, useUid, vach } from "./ChuOngNguoi";

/* Tập "Chữ Ông Hoàng Chín viết lúc ngự": CHỮ VÀ ĐỒ VẬT CHỨNG.
 * Chữ Phúc 福, Lộc 祿, An 安 VẼ TAY bằng nét bút (không dùng font, để bỏ được đúng cái chấm trên đầu và để máy cloud vẽ y hệt).
 * Lối viết tay bộ Thị 礻: nét đầu là một CHẤM. Chữ An: bộ Miên 宀 (mái nhà), nét đầu là chấm.
 * thieu = true: thiếu đúng cái chấm trên đầu ấy (xấp chữ bán dưới khay). Không vẽ chữ Nhẫn.
 * Hệ tọa độ chữ: hộp 100 × 100, gốc góc trái trên. */

/** một nét bút: dãy điểm [x, y, bề dày]; vẽ thành dải thuôn đầu (đầu bút ấn, đuôi nhả) */
type Diem = [number, number, number];
const Net: React.FC<{ d: Diem[]; c: string }> = ({ d, c }) => (
  <g fill={c}>
    {d.map(([x, y, w], i) => <circle key={`c${i}`} cx={x} cy={y} r={w / 2} />)}
    {d.slice(1).map(([x2, y2, w2], i) => {
      const [x1, y1, w1] = d[i], dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
      return <path key={`s${i}`} d={`M${x1 + (nx * w1) / 2} ${y1 + (ny * w1) / 2} L${x2 + (nx * w2) / 2} ${y2 + (ny * w2) / 2} L${x2 - (nx * w2) / 2} ${y2 - (ny * w2) / 2} L${x1 - (nx * w1) / 2} ${y1 - (ny * w1) / 2}Z`} />;
    })}
  </g>
);
/** bộ Thị viết tay 礻 (bên trái, x 4–40). Phần tử đầu là CÁI CHẤM trên đầu */
const THI: Diem[][] = [
  [[19, 2, 9], [24, 8, 14], [27, 13, 11]],
  [[6, 27, 8], [22, 26, 8], [35, 24, 9], [37, 27, 9], [26, 44, 7], [10, 62, 3]],
  [[24, 44, 9], [24, 72, 9], [24, 97, 7]],
  [[28, 56, 5], [33, 61, 8], [36, 66, 7]],
];
/** 畐 (bên phải chữ Phúc) */
const PHUC_P: Diem[][] = [
  [[46, 12, 7], [70, 11, 7], [94, 10, 9]],
  [[54, 22, 7], [55, 40, 6]],
  [[54, 22, 7], [86, 21, 8], [87, 24, 8], [85, 40, 7]],
  [[56, 39, 6], [84, 39, 6]],
  [[50, 50, 8], [51, 96, 7]],
  [[50, 50, 8], [92, 49, 9], [93, 53, 9], [90, 96, 8]],
  [[71, 51, 7], [71, 95, 7]],
  [[52, 72, 6], [89, 72, 6]],
  [[52, 95, 6], [89, 95, 7]],
];
/** 彔 (bên phải chữ Lộc) */
const LOC_P: Diem[][] = [
  [[52, 9, 7], [86, 8, 8], [88, 11, 8], [86, 32, 7]],
  [[56, 21, 6], [85, 21, 6]],
  [[46, 33, 7], [70, 33, 7], [95, 32, 9]],
  [[70, 34, 8], [70, 66, 8], [70, 90, 8], [66, 92, 6], [60, 86, 4]],
  [[53, 45, 5], [58, 50, 8], [60, 54, 7]],
  [[47, 76, 7], [55, 70, 6], [63, 62, 3]],
  [[90, 44, 3], [84, 51, 7], [77, 57, 8]],
  [[76, 61, 6], [84, 72, 8], [95, 88, 11], [98, 90, 4]],
];
/** 安: phần tử đầu là CÁI CHẤM trên mái nhà */
const AN: Diem[][] = [
  [[46, 0, 9], [51, 6, 14], [54, 11, 11]],
  [[15, 18, 8], [14, 26, 8], [12, 33, 6]],
  [[15, 20, 8], [50, 19, 8], [84, 17, 9], [87, 20, 9], [84, 27, 7], [78, 33, 4]],
  [[46, 33, 8], [40, 47, 8], [31, 63, 8], [40, 70, 8], [58, 80, 9], [78, 92, 10], [82, 94, 4]],
  [[67, 40, 8], [65, 56, 8], [58, 72, 7], [44, 86, 5], [24, 95, 3]],
  [[10, 57, 7], [50, 56, 7], [91, 54, 9]],
];
export type ChuKieu = "phuc" | "loc" | "an";
const NET: Record<ChuKieu, Diem[][]> = { phuc: [...THI, ...PHUC_P], loc: [...THI, ...LOC_P], an: AN };
/** một chữ, gốc = góc trái trên, cạnh `s` px. thieu: không có cái chấm trên đầu. cham: 0..1 = chấm đang đặt xuống (to dần) */
export const ChuHan: React.FC<{ k: ChuKieu; x: number; y: number; s: number; c?: string; thieu?: boolean; cham?: number; r?: number }> = ({ k, x, y, s, c = "#16100E", thieu, cham, r = 0 }) => {
  const ds = NET[k], dau = ds[0], than = ds.slice(1), q = cham ?? (thieu ? 0 : 1);
  const [cx, cy] = dau[1];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r} ${s / 2} ${s / 2}) scale(${s / 100})`}>
      {than.map((d, i) => <Net key={i} d={d} c={c} />)}
      {q > 0 && <g transform={`translate(${cx} ${cy}) scale(${q}) translate(${-cx} ${-cy})`}><Net d={dau} c={c} /></g>}
    </g>
  );
};

/* ---------- tờ chữ giấy đỏ ---------- */
export const DO_GIAY = "#C21E26", DO_GIAY_D = "#8E1218", VANG_NHU = "#E8BE52";
/** tờ giấy đỏ hồng điều, chữ mực đen: gốc = tâm, rộng w (cao 1,35 w). kho: mực đã khô (xỉn, giấy cong) */
export const ToChu: React.FC<{ k?: ChuKieu | null; x: number; y: number; w: number; r?: number; thieu?: boolean; cham?: number; kho?: boolean; mep?: boolean; chamMuc?: boolean }> = ({ k, x, y, w, r = 0, thieu, cham, kho, mep = true, chamMuc }) => {
  const h = w * 1.35, cong = kho ? w * 0.04 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
      <path d={`M${-w / 2 + 6} ${-h / 2 + 8} H${w / 2 + 6} V${h / 2 + 8} H${-w / 2 + 6}Z`} fill="#000" opacity={0.25} />
      <path d={`M${-w / 2} ${-h / 2} Q0 ${-h / 2 + cong} ${w / 2} ${-h / 2} V${h / 2} Q0 ${h / 2 - cong} ${-w / 2} ${h / 2}Z`} fill={DO_GIAY} stroke={L} strokeWidth={Math.max(2, w * 0.012)} />
      {vach(14).map((_, i) => <circle key={i} cx={(r01(i, 3) - 0.5) * w * 0.9} cy={(r01(i, 5) - 0.5) * h * 0.9} r={w * 0.008 + r01(i, 7) * w * 0.006} fill={VANG_NHU} opacity={0.7} />)}
      {mep && <rect x={-w / 2 + w * 0.06} y={-h / 2 + w * 0.06} width={w * 0.88} height={h - w * 0.12} fill="none" stroke={VANG_NHU} strokeWidth={w * 0.01} opacity={0.75} />}
      {k && <ChuHan k={k} x={-w * 0.36} y={-w * 0.36} s={w * 0.72} thieu={thieu} cham={cham} c={kho ? "#1E1414" : "#0C0808"} />}
      {chamMuc && <g><circle cx={0} cy={0} r={w * 0.06} fill="#0C0808" /><circle cx={w * 0.02} cy={-w * 0.02} r={w * 0.015} fill="#3A2A2A" /></g>}
      {kho && <path d={`M${-w / 2} ${h / 2} Q0 ${h / 2 - cong * 2} ${w / 2} ${h / 2}`} stroke={DO_GIAY_D} strokeWidth={w * 0.03} fill="none" opacity={0.6} />}
    </g>
  );
};
/** tờ chữ lồng khung kính treo tường: gốc = tâm khung, rộng w. lech: tờ giấy trong khung trượt lệch (độ) · dinh: có đinh treo */
export const KhungKinh: React.FC<{ k: ChuKieu; x: number; y: number; w: number; lech?: number; thieu?: boolean; cham?: number; khungNg?: number; dinh?: boolean; sang?: number }> = ({ k, x, y, w, lech = 0, thieu = true, cham, khungNg = 0, dinh = true, sang = 0.5 }) => {
  const f = useCurrentFrame(), id = useUid(), h = w * 1.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${khungNg})`} strokeLinejoin="round">
      {dinh && <g><path d={`M${-w * 0.3} ${-h / 2} L0 ${-h / 2 - w * 0.28} L${w * 0.3} ${-h / 2}`} stroke="#3A2A1E" strokeWidth={w * 0.015} fill="none" /><circle cy={-h / 2 - w * 0.28} r={w * 0.03} fill="#8A8A90" stroke={L} strokeWidth={w * 0.01} /></g>}
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#5A2A14" stroke={L} strokeWidth={w * 0.02} />
      <rect x={-w / 2 + w * 0.06} y={-h / 2 + w * 0.06} width={w * 0.88} height={h - w * 0.12} fill="#3A1A10" stroke="#C8962E" strokeWidth={w * 0.012} />
      <clipPath id={id}><rect x={-w / 2 + w * 0.07} y={-h / 2 + w * 0.07} width={w * 0.86} height={h - w * 0.14} /></clipPath>
      <g clipPath={`url(#${id})`}><g transform={`rotate(${lech} ${-w * 0.3} ${-h * 0.42}) translate(${lech * w * 0.004} 0)`}><ToChu k={k} x={0} y={0} w={w * 0.78} thieu={thieu} cham={cham} /></g></g>
      {/* mặt kính: vệt phản sáng */}<path d={`M${-w * 0.3 + ((f * 2) % 40)} ${-h / 2 + w * 0.07} l${w * 0.18} 0 l${-w * 0.4} ${h - w * 0.14} l${-w * 0.18} 0Z`} fill="#FFF" opacity={0.12 * sang} /><path d={`M${w * 0.2} ${-h / 2 + w * 0.07} l${w * 0.08} 0 l${-w * 0.3} ${h * 0.6} l${-w * 0.08} 0Z`} fill="#FFF" opacity={0.1 * sang} />
    </g>
  );
};
/** đôi câu đối giấy đỏ dài, gấp đôi hoặc trải: gốc = tâm, cao h. Chữ đầu vế là chữ Phúc (rõ), các chữ khác mờ, không đọc được.
 *  chamPhuc: 0..1 chấm trên đầu chữ Phúc (0 = thiếu) · gap: gấp đôi */
export const CauDoi: React.FC<{ x: number; y: number; h: number; r?: number; chamPhuc?: number; gap?: boolean; mot?: boolean; nam?: boolean }> = ({ x, y, h, r = 0, chamPhuc = 0, gap, mot, nam }) => {
  const w = h * 0.2, vs = mot ? [0] : [-w * 0.65, w * 0.65];
  if (gap) return <g transform={`translate(${x} ${y}) rotate(${r})`}>{[0, 1].map((i) => <rect key={i} x={-w * 1.1 + i * 10} y={-h * 0.25 - i * 8} width={w * 2.2} height={h * 0.5} fill={i ? DO_GIAY : DO_GIAY_D} stroke={L} strokeWidth={4} />)}<ChuHan k="phuc" x={-w * 0.5 + 10} y={-h * 0.2} s={w} thieu /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})${nam ? " scale(1 0.62)" : ""}`} strokeLinejoin="round">
      {vs.map((dx, j) => <g key={j} transform={`translate(${dx} 0)`}>
        <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} fill="#000" opacity={0.25} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={DO_GIAY} stroke={L} strokeWidth={4} />
        {vach(10).map((_, i) => <circle key={i} cx={(r01(i + j * 9, 3) - 0.5) * w * 0.8} cy={(r01(i + j * 9, 5) - 0.5) * h * 0.95} r={2 + r01(i, 7) * 2} fill={VANG_NHU} opacity={0.7} />)}
        {j === 0 ? <ChuHan k="phuc" x={-w * 0.4} y={-h / 2 + w * 0.15} s={w * 0.8} cham={chamPhuc} /> : <ChuMo x={0} y={-h / 2 + w * 0.55} s={w * 0.7} i={40} />}
        {vach(6).map((_, i) => <ChuMo key={i} x={0} y={-h / 2 + w * (1.55 + i * 0.95)} s={w * 0.66} i={i + j * 7} />)}
      </g>)}
    </g>
  );
};
/** chữ mờ, nhòe (không đọc được): vài vệt mực */
export const ChuMo: React.FC<{ x: number; y: number; s: number; i?: number }> = ({ x, y, s, i = 0 }) => <g transform={`translate(${x} ${y}) scale(${s / 100})`} stroke="#140C0C" strokeLinecap="round" fill="none" opacity={0.32}>{vach(5).map((_, k) => <path key={k} d={`M${(r01(i * 5 + k, 2) - 0.5) * 70} ${(r01(i * 5 + k, 3) - 0.5) * 70} l${(r01(i * 5 + k, 4) - 0.5) * 60} ${(r01(i * 5 + k, 6) - 0.3) * 40}`} strokeWidth={8 + r01(k, 9) * 6} />)}</g>;
/** xấp chữ (tờ trên cùng rõ, các tờ dưới lệch mép): gốc = tâm tờ trên. kieu: thứ tự chữ */
export const XapChu: React.FC<{ x: number; y: number; w: number; n?: number; k?: ChuKieu; r?: number }> = ({ x, y, w, n = 8, k = "phuc", r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>{vach(n).map((_, i) => <g key={i} transform={`translate(${(r01(i, 2) - 0.5) * w * 0.12} ${(n - 1 - i) * w * 0.035}) rotate(${(r01(i, 4) - 0.5) * 6})`}><ToChu k={i === n - 1 ? k : null} x={0} y={0} w={w} thieu kho mep={false} /></g>)}</g>
);

/* ---------- khay sơn son, giấy phủ ---------- */
/** khay sơn son chữ nhật (nhìn chéo từ trên): gốc = tâm mặt khay, rộng w. phu: 0..1 tờ giấy phủ (1 = phủ kín, 0 = đã lật hẳn) · chamPhu: giấy phủ có chấm mực
 *  duoi: thứ nằm dưới giấy phủ (xấp chữ, câu đối) */
export const Khay: React.FC<{ x: number; y: number; w: number; phu?: number; chamPhu?: boolean; duoi?: boolean; doi?: boolean; n?: number }> = ({ x, y, w, phu = 1, chamPhu, duoi = true, doi, n = 6 }) => {
  const h = w * 0.42, lat = 1 - phu;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={h * 0.62} rx={w * 0.56} ry={h * 0.16} fill="#000" opacity={0.3} />
      <path d={`M${-w / 2} ${-h / 2} H${w / 2} L${w * 0.54} ${h / 2} H${-w * 0.54}Z`} fill="#9E1A14" stroke={L} strokeWidth={w * 0.012} />
      <path d={`M${-w * 0.54} ${h / 2} H${w * 0.54} V${h * 0.62} H${-w * 0.54}Z`} fill="#6A0E0A" stroke={L} strokeWidth={w * 0.012} />
      <path d={`M${-w * 0.45} ${-h * 0.4} H${w * 0.45} L${w * 0.48} ${h * 0.4} H${-w * 0.48}Z`} fill="#B82A1E" stroke="#E0A040" strokeWidth={w * 0.008} />
      <path d={`M${-w * 0.52} ${h * 0.56} H${w * 0.52}`} stroke="#E0A040" strokeWidth={w * 0.008} />
      {duoi && <g>{doi && <CauDoi x={w * 0.18} y={0} h={w * 0.52} gap r={-6} />}<g transform={`translate(${doi ? -w * 0.16 : 0} ${-h * 0.05}) scale(1 0.62)`}><XapChu x={0} y={0} w={w * 0.3} n={n} k="phuc" r={4} /></g></g>}
      {phu > 0.01 && <g transform={`translate(0 ${-h * 0.42}) scale(1 ${phu * 2 - 1}) translate(0 ${h * 0.42})`}>
        <path d={`M${-w * 0.47} ${-h * 0.42} H${w * 0.47} L${w * 0.5} ${h * 0.42} H${-w * 0.5}Z`} fill={phu > 0.5 ? DO_GIAY : "#E8D8C0"} stroke={L} strokeWidth={w * 0.008} />
        {phu > 0.5 && vach(12).map((_, i) => <circle key={i} cx={(r01(i, 3) - 0.5) * w * 0.85} cy={(r01(i, 5) - 0.5) * h * 0.7} r={w * 0.005 + 1} fill={VANG_NHU} opacity={0.7} />)}
        {phu > 0.5 && chamPhu && <ellipse cx={0} cy={0} rx={w * 0.035} ry={w * 0.03} fill="#0C0808" />}
      </g>}
      {lat > 0.5 && <g>{/* tờ phủ lật dựng lên phía sau */}<path d={`M${-w * 0.47} ${-h * 0.42} H${w * 0.47} L${w * 0.44} ${-h * 0.42 - h * 0.9 * (lat - 0.5) * 2} H${-w * 0.44}Z`} fill={DO_GIAY} stroke={L} strokeWidth={w * 0.008} />{chamPhu && <ellipse cx={0} cy={-h * 0.42 - h * 0.45 * (lat - 0.5) * 2} rx={w * 0.035} ry={w * 0.028 * (lat - 0.5) * 2} fill="#0C0808" />}</g>}
    </g>
  );
};

/* ---------- bút, nghiên, bát rượu, vở ---------- */
/** bút lông: gốc = đầu ngòi, dài 300 (s = 1), r = góc nghiêng (0 = thẳng đứng, ngòi xuống). muc: ngòi đẫm mực */
export const ButLong: React.FC<{ x: number; y: number; s?: number; r?: number; muc?: boolean }> = ({ x, y, s = 1, r = 0, muc = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 0 Q-14 -30 -13 -70 H13 Q14 -30 0 0Z" fill={muc ? "#141010" : "#E8E0CC"} stroke={L} strokeWidth={4} />
    <path d="M-15 -70 H15 V-86 H-15Z" fill="#2A2420" stroke={L} strokeWidth={4} />
    <path d="M-11 -86 H11 V-300 H-11Z" fill="#B88A4A" stroke={L} strokeWidth={4} />{[-130, -200, -260].map((yy) => <path key={yy} d={`M-11 ${yy} H11`} stroke="#8A5E2A" strokeWidth={4} />)}
    <path d="M-12 -300 H12 V-316 H-12Z" fill="#2A2420" stroke={L} strokeWidth={4} /><path d="M0 -316 Q-16 -336 0 -350" stroke="#C8202A" strokeWidth={5} fill="none" />
  </g>
);
/** nghiên mực đá: gốc = tâm */
export const Nghien: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={18} rx={90} ry={18} fill="#000" opacity={0.25} /><path d="M-90 -10 H90 V20 H-90Z" fill="#2E2A2C" stroke={L} strokeWidth={5} /><ellipse cy={-10} rx={90} ry={26} fill="#3E3A3C" stroke={L} strokeWidth={5} /><ellipse cx={-10} cy={-10} rx={56} ry={14} fill="#0A0808" /><ellipse cx={-24} cy={-14} rx={14} ry={3} fill="#5A5A6A" opacity={0.6} /></g>;
/** bát rượu sành (bát ăn cơm men nâu): gốc = tâm miệng bát, rộng 160 (s = 1). day: còn rượu */
export const BatRuou: React.FC<{ x: number; y: number; s?: number; r?: number; day?: boolean }> = ({ x, y, s = 1, r = 0, day = true }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-80 0 Q-74 70 0 76 Q74 70 80 0Z" fill="#7A4E2E" stroke={L} strokeWidth={5} /><path d="M-70 26 Q0 46 70 26" stroke="#5A3A1E" strokeWidth={5} fill="none" /><path d="M-30 74 H30 V86 H-30Z" fill="#5A3A1E" stroke={L} strokeWidth={4} /><ellipse rx={80} ry={16} fill="#9A6A40" stroke={L} strokeWidth={5} />{day && <ellipse rx={66} ry={11} fill="#E8D8A8" opacity={0.85} />}<path d="M-60 30 Q-56 50 -40 60" stroke="#B88A5A" strokeWidth={6} fill="none" opacity={0.6} /></g>;
/** ống bút tre cắm bút lông: gốc = đáy */
export const OngBut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{[-30, -10, 12, 30].map((d, i) => <g key={i} transform={`rotate(${d * 0.4})`}><path d={`M${d * 0.6} -120 V-300`} stroke="#B88A4A" strokeWidth={12} /><path d={`M${d * 0.6} -300 v-20`} stroke="#141010" strokeWidth={14} strokeLinecap="round" /></g>)}<path d="M-50 0 V-160 H50 V0Z" fill="#8A6A3A" stroke={L} strokeWidth={6} /><path d="M-50 -60 H50 M-50 -110 H50" stroke="#6A4A22" strokeWidth={5} /></g>;
/** cuốn vở học trò cũ mở: gốc = tâm gáy, rộng 1 trang w. Dòng "ngày · 20 tờ · 1.000.000đ" + chữ ký nguệch ngoạc */
const DONG = ["12/1", "26/1", "9/2", "23/2", "8/3", "22/3", "5/4", "19/4", "3/5", "17/5"];
export const CuonVo: React.FC<{ x: number; y: number; w: number; r?: number; gap?: boolean; ro?: boolean }> = ({ x, y, w, r = 0, gap, ro = true }) => {
  const h = w * 1.4, k = w / 400, f = useCurrentFrame();
  if (gap) return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} strokeLinejoin="round"><rect x={-190} y={-270} width={400} height={560} fill="#000" opacity={0.3} /><rect x={-200} y={-280} width={400} height={560} rx={6} fill="#3E6AA8" stroke={L} strokeWidth={6} /><rect x={-150} y={-200} width={300} height={120} rx={6} fill="#F2EEE2" stroke={L} strokeWidth={4} /><Chu x={0} y={-152} s={34} c="#2A3A6A" a="middle" b={800}>VỞ HỌC SINH</Chu><path d="M-120 -112 H120" stroke="#8A9AB8" strokeWidth={3} /><path d="M-200 -280 V280" stroke="#1E3A6A" strokeWidth={14} /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
      <rect x={-w - 10} y={-h / 2 + 14} width={w * 2 + 20} height={h} fill="#000" opacity={0.3} />
      {[-1, 1].map((q) => <g key={q}><path d={`M0 ${-h / 2} Q${q * w * 0.5} ${-h / 2 - 14 * k} ${q * w} ${-h / 2 + 4} V${h / 2} Q${q * w * 0.5} ${h / 2 - 12 * k} 0 ${h / 2}Z`} fill="#F4EEDC" stroke={L} strokeWidth={5 * k + 1} />
        {vach(12).map((_, i) => <path key={i} d={`M${q > 0 ? 20 * k : -w + 20 * k} ${-h / 2 + (60 + i * 46) * k} H${q > 0 ? w - 14 * k : -20 * k}`} stroke="#A8B8D8" strokeWidth={2 * k + 0.5} />)}
        <path d={`M${q > 0 ? 70 * k : -w + 70 * k} ${-h / 2 + 20 * k} V${h / 2 - 10 * k}`} stroke="#E0A0A8" strokeWidth={2 * k + 0.5} /></g>)}
      <path d={`M0 ${-h / 2} V${h / 2}`} stroke="#C8BCA0" strokeWidth={8 * k} />
      {ro && DONG.map((d, i) => { const yy = -h / 2 + (100 + (i % 5) * 54) * k, tr = i < 5 ? -w : 0, sang = len(f, 20 + i * 6, 30 + i * 6, 0, 1); return <g key={i} transform={`translate(${tr} 0)`} opacity={0.4 + sang * 0.6}>
        <Chu x={24 * k} y={yy} s={24 * k} c="#1E2A5A" b={600}>{d}</Chu><Chu x={94 * k} y={yy} s={24 * k} c="#1E2A5A" b={600} w={186 * k}>20 tờ · 1.000.000đ</Chu>
        <path d={`M${290 * k} ${yy - 4 * k} q${12 * k} ${-18 * k} ${20 * k} 0 t${18 * k} ${-4 * k} q${10 * k} ${-14 * k} ${24 * k} ${-2 * k} l${30 * k} ${-8 * k}`} stroke="#2A3A8A" strokeWidth={3 * k + 0.6} fill="none" strokeLinecap="round" /></g>; })}
    </g>
  );
};
/** phong bì đỏ: gốc = tâm, rộng 200 (s = 1) */
export const PhongBiDo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-100 -60 H100 V60 H-100Z" fill="#D02A2A" stroke={L} strokeWidth={6} /><path d="M-100 -60 L0 6 L100 -60" fill="none" stroke="#8A1414" strokeWidth={4} /><rect x={-30} y={14} width={60} height={30} fill={VANG_NHU} opacity={0.8} /></g>;
/** xấp tiền polime 500 nghìn (xanh lam) buộc dây: gốc = tâm, rộng 260 (s = 1) */
export const XapTien: React.FC<{ x: number; y: number; s?: number; n?: number; r?: number }> = ({ x, y, s = 1, n = 5, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{vach(n).map((_, i) => <g key={i} transform={`translate(${(r01(i, 3) - 0.5) * 20} ${-i * 22})`}><rect x={-130} y={-40} width={260} height={80} rx={6} fill="#3E7AB8" stroke={L} strokeWidth={5} /><rect x={-130} y={-12} width={260} height={8} fill="#2A5A90" /><circle cx={70} cy={0} r={22} fill="#6AA0D8" stroke="#2A5A90" strokeWidth={3} /><rect x={-20} y={-44} width={36} height={88} fill="#F2EEE0" stroke={L} strokeWidth={3} /></g>)}</g>;
/** nến đỏ trên đế đồng: gốc = đáy */
export const Nen2: React.FC<{ x: number; y: number; s?: number; tat?: boolean }> = ({ x, y, s = 1, tat }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-40 0 H40 L30 -20 H-30Z" fill="#C89A3A" stroke={L} strokeWidth={5} /><path d="M-5 -20 V-60 M-20 -60 H20" stroke="#C89A3A" strokeWidth={10} /><rect x={-16} y={-180} width={32} height={120} fill="#C8202A" stroke={L} strokeWidth={5} /><path d="M-10 -170 q4 30 0 60" stroke="#F06A5A" strokeWidth={5} fill="none" />{!tat && <g><Quang x={0} y={-210} r={160} k={0.85 + 0.15 * Math.sin(f / 4)} c="#FFB040" /><path d={`M0 ${-182} Q${-14 + Math.sin(f / 3) * 4} -205 0 ${-236 - Math.sin(f / 4) * 6} Q14 -205 0 -182Z`} fill="#FFD070" stroke="#E8781E" strokeWidth={3} /></g>}{tat && <path d={`M0 -182 q${8 + Math.sin(f / 9) * 6} -40 0 -80`} stroke="#CCC" strokeWidth={4} fill="none" opacity={0.4} />}</g>; };
