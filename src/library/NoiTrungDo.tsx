import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/* Đồ dùng chung của tập "Cô đồng nói trúng cả chuyện chỉ hai vợ chồng biết" (loạt Buôn thần bán thánh, 15/12/2026):
 * bàn tay, bát nước, tấm ảnh bé răng sún, cọc tiền, nón quai đỏ, bà cụ đi tìm túi, áo gấm của cô Lệ, tay gập cho nhân vật.
 * Cô Lệ là nhân vật dựng, không vẽ theo ai có thật. */

export const LN = "#2B2233";
export const FONT_NT = "Be Vietnam Pro, sans-serif";
export const clampNT = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const ntId = (n: string, v = "") => `nt-${n}-${v.replace(/[^a-zA-Z0-9]+/g, "_")}`;
export const GAM = "#5B2A6E"; // gấm tím của cô Lệ
export const GAM_D = "#3C1A4C";
export const VANG = "#E5B64C";
const DA = "#E7BD98";

/* ---------- Nét ghép: vẽ viền trước, màu sau, nên các đoạn dính liền thành một hình ---------- */
type Doan = [d: string, w: number, c?: string];
export const Net: React.FC<{ doan: Doan[]; c: string; v?: number; line?: string }> = ({ doan, c, v = 9, line = LN }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    {doan.map(([d, w], i) => <path key={`o${i}`} d={d} stroke={line} strokeWidth={w + v} />)}
    {doan.map(([d, w, cc], i) => <path key={`f${i}`} d={d} stroke={cc ?? c} strokeWidth={w} />)}
  </g>
);

/* ---------- Bàn tay: gốc = giữa lòng bàn tay, ngón hướng lên; xoay bằng rot ---------- */
const NGON: Record<string, { d: Doan[]; mong: [number, number, number][]; nep: string }> = {
  xoe: {
    d: [["M4 60 L8 420", 104], ["M-32 24 L-30 -26 L32 -26 L36 24Z", 74], ["M-46 24 L-96 -20 L-136 -74", 44], ["M-44 -50 L-62 -128 L-70 -206", 41], ["M-12 -60 L-14 -150 L-14 -236", 43], ["M22 -56 L34 -144 L40 -220", 41], ["M52 -38 L76 -104 L92 -164", 35]],
    mong: [[-140, -82, -35], [-72, -214, -6], [-14, -245, 0], [41, -229, 4], [95, -172, 16]],
    nep: "M-66 -134 q14 -5 24 2 M-28 -150 q14 -6 28 0 M22 -144 q12 -5 24 -2 M64 -104 q10 -6 20 -6",
  },
  mot: {
    d: [["M4 60 L8 420", 104], ["M-32 24 L-30 -26 L32 -26 L36 24Z", 78], ["M-44 -50 L-54 -134 L-58 -222", 43], ["M-10 -64 L-8 -92 L4 -44", 42], ["M26 -60 L30 -84 L36 -38", 40], ["M54 -40 L60 -62 L62 -22", 36], ["M-48 30 L-64 -10 L-10 -24", 42]],
    mong: [[-58, -231, -2]],
    nep: "M-64 -140 q12 -6 22 0",
  },
  // cầm vật: ngón cái phía trước, bốn ngón vòng phía sau (vật vẽ giữa hai lớp: dùng camSau rồi camTruoc)
  camSau: { d: [["M-30 -20 L-20 -120", 40], ["M6 -24 L16 -134", 42], ["M40 -14 L52 -120", 40], ["M68 6 L86 -86", 34]], mong: [], nep: "" },
  camTruoc: { d: [["M20 70 L60 420", 108], ["M-16 30 L54 24", 82], ["M-34 30 L-70 -20 L-64 -86", 46]], mong: [[-63, -96, 4]], nep: "M-84 -24 q14 -8 24 0" },
  // úp, buông: ngón chỉ xuống dưới khi rot = 0
  up: {
    d: [["M0 -40 L0 -420", 106], ["M-32 -20 L-32 30 L32 30 L34 -20Z", 74], ["M-46 0 L-86 44 L-92 96", 42], ["M-44 52 L-56 120 L-50 176", 40], ["M-12 60 L-16 136 L-10 198", 42], ["M22 56 L28 130 L32 186", 40], ["M50 40 L66 98 L70 146", 34]],
    mong: [[-92, 104, 4], [-49, 184, -6], [-9, 206, -4], [33, 194, 0], [71, 154, 4]],
    nep: "M-62 118 q12 6 22 2 M-28 134 q14 6 26 0 M16 130 q12 5 24 0",
  },
};
export const Tay: React.FC<{ k: keyof typeof NGON; x: number; y: number; s?: number; rot?: number; flip?: boolean; da?: string; mong?: string; ao?: string; vien?: string; tu?: number; gia?: boolean }> = ({ k, x, y, s = 1, rot = 0, flip, da = DA, mong = "#F6D9C6", ao, vien, tu = 170, gia }) => {
  const n = NGON[k];
  const up = k === "up" ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      <Net doan={n.d} c={da} />
      {n.nep && <path d={n.nep} stroke={LN} strokeWidth={4} fill="none" opacity={0.4} strokeLinecap="round" />}
      {gia && <path d={k === "up" ? "M-26 -30 q10 34 4 60 M6 -30 q6 34 4 62 M34 -24 q-2 30 4 54" : "M-24 26 q4 -30 -6 -60 M4 30 q0 -34 -4 -66 M32 26 q0 -30 6 -56"} stroke="#7A4E36" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />}
      {n.mong.map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={13} ry={17} fill={mong} stroke={LN} strokeWidth={3} transform={`rotate(${r} ${cx} ${cy})`} />)}
      {ao && (
        <g>
          <path d={`M-76 ${up * tu} L84 ${up * tu} L126 ${up * 620} L-104 ${up * 620}Z`} fill={ao} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
          {vien && <path d={`M-76 ${up * (tu + 14)} L84 ${up * (tu + 14)}`} stroke={vien} strokeWidth={22} />}
        </g>
      )}
    </g>
  );
};

/* ---------- Bát nước (nhìn ngang): tâm miệng bát (x, y), rộng 400 ở s=1 ---------- */
export const BatNuoc: React.FC<{ x: number; y: number; s?: number; rung?: number; soi?: boolean; can?: boolean; sang?: number }> = ({ x, y, s = 1, rung = 0, soi, can, sang = 0.5 }) => {
  const f = useCurrentFrame();
  const id = ntId("bat", `${Math.round(x)}_${Math.round(y)}`);
  const jx = rung ? Math.sin(f * 1.9) * 3 * rung : 0;
  return (
    <g transform={`translate(${x + jx} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#F7F4EA" /><stop offset="55%" stopColor="#E6E2D6" /><stop offset="100%" stopColor="#A9A4A8" /></linearGradient>
        <radialGradient id={`${id}n`}><stop offset="0%" stopColor="#E8FFFF" /><stop offset="60%" stopColor="#6FB8C8" /><stop offset="100%" stopColor="#2C6478" /></radialGradient>
        <radialGradient id={`${id}s`}><stop offset="0%" stopColor="#8FE4F4" /><stop offset="100%" stopColor="#8FE4F4" stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={0} cy={224} rx={190} ry={26} fill="#000" opacity={0.4} />
      <path d="M-76 186 L76 186 L66 222 L-66 222Z" fill="#D8D2C4" stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-204 0 Q-190 140 -76 190 L76 190 Q190 140 204 0Z" fill={`url(#${id})`} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
      {/* vân mây lam vẽ tay quanh thành bát */}
      <path d="M-190 52 Q0 108 190 52" stroke="#3C5FA8" strokeWidth={6} fill="none" />
      {[-130, -66, 0, 66, 130].map((cx) => <path key={cx} d={`M${cx - 26} ${112 - Math.abs(cx) * 0.18} q10 -26 26 -10 q18 -16 26 10 q-14 14 -26 4 q-14 10 -26 -4Z`} fill="none" stroke="#3C5FA8" strokeWidth={6} />)}
      <ellipse cx={0} cy={0} rx={204} ry={46} fill="#F4F0E4" stroke={LN} strokeWidth={8} />
      <ellipse cx={0} cy={4} rx={186} ry={37} fill={can ? "#CFC8B8" : "#24505F"} stroke="#3C5FA8" strokeWidth={5} />
      {can ? (
        <g>
          <ellipse cx={0} cy={14} rx={120} ry={20} fill="#B4AA98" />
          <path d="M-30 -14 L-12 4 L-26 16 L4 30 L-10 48 L14 92 L-4 128 L10 188" stroke={LN} strokeWidth={9} fill="none" strokeLinejoin="round" />
          <path d="M4 30 L60 22 M14 92 L58 116" stroke={LN} strokeWidth={5} fill="none" />
        </g>
      ) : (
        <g>
          <ellipse cx={0} cy={6} rx={178} ry={33} fill={`url(#${id}n)`} />
          {(rung > 0 || soi) && [0, 1, 2].map((i) => { const t = ((f + i * 10) % 30) / 30; return <ellipse key={i} cx={0} cy={6} rx={30 + t * 140} ry={5 + t * 26} fill="none" stroke="#F2FFFF" strokeWidth={4} opacity={1 - t} />; })}
          {soi && Array.from({ length: 15 }).map((_, i) => { const t = ((f * (1 + (i % 3) * 0.3) + i * 9) % 26) / 26; const bx = -150 + ((i * 71) % 300); return <circle key={i} cx={bx} cy={4 + ((i * 13) % 26) - 12 - t * 14} r={5 + t * 11} fill="#DDF6FA" stroke="#2C6478" strokeWidth={2.5} opacity={1 - t * 0.7} />; })}
        </g>
      )}
      {!can && <ellipse cx={0} cy={-10} rx={360} ry={190} fill={`url(#${id}s)`} opacity={0.34 * sang + 0.06 * Math.sin(f / 9)} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};

/* ---------- Bát nước nhìn từ trên xuống: con vẽ trong mặt nước (gốc 0 0, bán kính nước = r*0.8) ---------- */
export const BatTren: React.FC<{ x: number; y: number; r: number; id: string; gon?: number; nuoc?: [string, string]; children?: React.ReactNode }> = ({ x, y, r, id, gon = 1, nuoc = ["#3E7A8C", "#0D2A38"], children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <radialGradient id={`${id}w`}><stop offset="0%" stopColor={nuoc[0]} /><stop offset="100%" stopColor={nuoc[1]} /></radialGradient>
        <radialGradient id={`${id}v`}><stop offset="78%" stopColor="#C9C3B4" /><stop offset="88%" stopColor="#F4F0E4" /><stop offset="100%" stopColor="#D8D2C4" /></radialGradient>
        <clipPath id={`${id}c`}><circle r={r * 0.8} /></clipPath>
      </defs>
      <ellipse cx={20} cy={40} rx={r * 1.06} ry={r * 1.04} fill="#000" opacity={0.45} />
      <circle r={r} fill={`url(#${id}v)`} stroke={LN} strokeWidth={10} />
      <circle r={r * 0.9} fill="none" stroke="#3C5FA8" strokeWidth={9} />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M-16 ${-r * 0.945} q16 -16 32 0`} stroke="#3C5FA8" strokeWidth={6} fill="none" transform={`rotate(${(i * 360) / 22})`} />)}
      <g clipPath={`url(#${id}c)`}>
        <circle r={r * 0.8} fill={`url(#${id}w)`} />
        {children}
        {gon > 0 && [0, 1, 2, 3].map((i) => { const t = ((f + i * 15) % 60) / 60; return <circle key={i} r={r * (0.1 + t * 0.75)} fill="none" stroke="#DDF8FF" strokeWidth={7} opacity={(1 - t) * 0.45 * gon} />; })}
        <path d={`M${-r * 0.6} ${-r * 0.3} Q${-r * 0.5} ${-r * 0.62} ${-r * 0.16} ${-r * 0.7}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.4} />
      </g>
      <circle r={r * 0.8} fill="none" stroke={LN} strokeWidth={6} opacity={0.7} />
    </g>
  );
};

/* ---------- Tấm ảnh bé gái răng sún: tâm (x, y), 300×400 ở s=1 ---------- */
export const AnhSun: React.FC<{ x: number; y: number; s?: number; rot?: number; cu?: boolean }> = ({ x, y, s = 1, rot = 0, cu }) => {
  const id = ntId("anh", `${Math.round(x)}_${Math.round(y)}`);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={cu ? "#B9C7A8" : "#A9D4D8"} /><stop offset="100%" stopColor={cu ? "#D8CFA0" : "#CFE3A8"} /></linearGradient></defs>
      <rect x={-146} y={-192} width={306} height={400} rx={6} fill="#000" opacity={0.3} />
      <rect x={-155} y={-205} width={310} height={410} rx={6} fill="#FBF6E6" stroke={LN} strokeWidth={6} />
      <rect x={-135} y={-185} width={270} height={350} fill={`url(#${id})`} />
      {/* bờ tường hoa dâm bụt phía sau */}
      <path d="M-135 40 H135 V165 H-135Z" fill={cu ? "#A8A874" : "#86A85E"} />
      {[[-104, 10], [-70, 46], [96, 4], [118, 50], [70, 62]].map(([cx, cy], i) => <g key={i}><circle cx={cx} cy={cy} r={17} fill={cu ? "#C87A68" : "#E8584E"} /><circle cx={cx} cy={cy} r={5} fill="#F6D860" /></g>)}
      {/* áo, cổ */}
      <path d="M-92 165 Q-92 78 -30 72 L30 72 Q92 78 92 165Z" fill={cu ? "#D8A8A0" : "#F29AA8"} stroke={LN} strokeWidth={5} />
      <path d="M-34 74 Q0 112 34 74 L24 60 L-24 60Z" fill="#FFF6EC" stroke={LN} strokeWidth={4} />
      {/* hai bím tóc */}
      {[-1, 1].map((k) => <g key={k}><path d={`M${k * 72} -60 Q${k * 124} -40 ${k * 104} 44 Q${k * 92} 64 ${k * 80} 40 Q${k * 92} -6 ${k * 60} -20Z`} fill="#2A1D20" stroke={LN} strokeWidth={5} /><circle cx={k * 76} cy={-46} r={12} fill="#F4C84A" stroke={LN} strokeWidth={4} /></g>)}
      <circle cx={0} cy={-20} r={84} fill="#F2CDA8" stroke={LN} strokeWidth={5} />
      <path d="M-86 -22 Q-92 -116 0 -116 Q92 -116 86 -22 Q70 -74 6 -82 L0 -104 L-6 -82 Q-70 -74 -86 -22Z" fill="#2A1D20" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-50 -18 Q-34 -36 -18 -18 M18 -18 Q34 -36 50 -18" stroke={LN} strokeWidth={7} fill="none" strokeLinecap="round" />
      <circle cx={-52} cy={8} r={14} fill="#EE9A8C" opacity={0.7} /><circle cx={52} cy={8} r={14} fill="#EE9A8C" opacity={0.7} />
      {/* miệng cười rộng, khuyết răng cửa */}
      <path d="M-46 14 Q0 20 46 14 Q38 58 0 60 Q-38 58 -46 14Z" fill="#7A2230" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-40 17 L-16 19 L-17 33 L-35 30Z M16 19 L40 17 L35 30 L17 33Z" fill="#FFFDF4" stroke={LN} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M-20 52 Q0 42 20 52 Q10 60 0 60 Q-10 60 -20 52Z" fill="#E8707A" />
      {cu && <g><path d="M-155 60 L-40 -20 L155 -110" stroke="#FFFDF0" strokeWidth={5} opacity={0.75} fill="none" /><path d="M155 150 l-50 55 h50Z" fill="#D8C8A0" stroke={LN} strokeWidth={4} /><rect x={-135} y={-185} width={270} height={350} fill="#C89A50" opacity={0.16} /></g>}
    </g>
  );
};

/* ---------- Cọc tiền buộc chun (màu ước lệ, không chép tờ tiền thật) ---------- */
export const CocTien: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = "#8FB48A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-100 34 L100 34 L100 62 L-100 62Z" fill="#EFE8D2" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-98 43 H98 M-98 52 H98" stroke="#A89E80" strokeWidth={3} />
    <rect x={-100} y={-44} width={200} height={80} rx={4} fill={c} stroke={LN} strokeWidth={5} />
    <rect x={-86} y={-32} width={172} height={56} rx={3} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />
    <circle cx={46} cy={-4} r={19} fill="#fff" opacity={0.4} /><path d="M-72 -10 h62 M-72 6 h44" stroke="#fff" strokeWidth={6} opacity={0.55} />
    <path d="M-6 -46 V62 M2 -46 V62" stroke="#C8342A" strokeWidth={6} />
  </g>
);

/* ---------- Nón lá quai đỏ của bà cụ ---------- */
export const Non: React.FC<{ x: number; y: number; s?: number; rot?: number; bong?: string }> = ({ x, y, s = 1, rot = 0, bong }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {bong ? <path d="M0 -96 L120 20 Q0 46 -120 20Z" fill={bong} /> : (
      <g>
        <path d="M-60 24 Q0 120 60 24" stroke="#C8342A" strokeWidth={9} fill="none" />
        <path d="M0 -96 L120 20 Q0 50 -120 20Z" fill="#E4CC92" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
        {[0.28, 0.52, 0.76].map((t) => <path key={t} d={`M${-120 * t} ${-96 + 116 * t} Q0 ${-96 + 116 * t + 28 * t} ${120 * t} ${-96 + 116 * t}`} stroke="#B89A5A" strokeWidth={4} fill="none" />)}
        <path d="M0 -96 L-60 34 M0 -96 L10 40 M0 -96 L72 32" stroke="#B89A5A" strokeWidth={2.5} opacity={0.7} />
      </g>
    )}
  </g>
);

/* ---------- Bà cụ đi dọc đường: gốc = bàn chân, cao ~400 ở s=1, nhìn ngang, mặt quay sang phải ---------- */
const AO_NAU = "#7B5238";
export const BaCuDi: React.FC<{ x: number; y: number; s?: number; flip?: boolean; cui?: boolean; buoc?: boolean; op?: number }> = ({ x, y, s = 1, flip, cui, buoc = true, op = 1 }) => {
  const f = useCurrentFrame();
  const b = buoc ? Math.sin(f / 9) * 24 : 10;
  const [vx, vy] = cui ? [104, -226] : [20, -300];
  const [hx, hy] = cui ? [158, -226] : [34, -362];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={op}>
      <ellipse cx={40} cy={4} rx={130} ry={14} fill="#000" opacity={0.28} />
      <Net doan={[[`M0 -170 L${-b - 4} -84 L${-b * 1.3 - 8} -12`, 46], [`M0 -170 L${b + 8} -84 L${b * 1.3 + 6} -12`, 46]]} c="#2C2A32" v={8} />
      <Net doan={[[`M${-b * 1.3 - 6} -6 h26`, 18], [`M${b * 1.3 + 8} -6 h26`, 18]]} c="#A87A50" v={7} />
      {/* tay xa, gậy */}
      <path d={cui ? "M196 -118 L214 0" : "M86 -176 L96 0"} stroke="#8A6238" strokeWidth={10} strokeLinecap="round" />
      <Net doan={[[`M-2 -176 L${vx} ${vy}`, 96]]} c={AO_NAU} v={9} />
      <Net doan={[[cui ? `M${vx - 6} ${vy + 10} L150 -150 L192 -116` : `M${vx} ${vy + 16} L46 -220 L84 -180`, 32]]} c="#8C6044" v={8} />
      <circle cx={cui ? 196 : 88} cy={cui ? -114 : -178} r={15} fill="#D8A47C" stroke={LN} strokeWidth={5} />
      <circle cx={hx} cy={hy} r={40} fill="#D8A47C" stroke={LN} strokeWidth={6} />
      <path d={`M${hx - 40} ${hy - 6} Q${hx - 36} ${hy + 40} ${hx - 6} ${hy + 40} Q${hx - 18} ${hy + 10} ${hx - 8} ${hy - 30}Z`} fill="#2A2630" stroke={LN} strokeWidth={4} />
      {cui ? <path d={`M${hx + 12} ${hy + 12} q6 5 13 1`} stroke={LN} strokeWidth={4} fill="none" /> : <circle cx={hx + 20} cy={hy + 2} r={4} fill={LN} />}
      <Non x={hx + (cui ? 8 : 0)} y={hy - 30} s={0.86} rot={cui ? 24 : 0} />
    </g>
  );
};

/** Bà cụ nhìn từ sau lưng, thẳng người. Gốc = bàn chân, cao ~420 ở s=1 */
export const BaCuLung: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 8) * 7;
  return (
    <g transform={`translate(${x} ${y - Math.abs(b) * s}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={8} rx={96} ry={14} fill="#000" opacity={0.25} />
      <Net doan={[[`M-24 -170 L-24 ${-16 + b}`, 44], [`M24 -170 L24 ${-16 - b}`, 44]]} c="#2C2A32" v={8} />
      <Net doan={[[`M-66 -282 L${-84 + b} -190`, 30], [`M66 -282 L${84 + b} -190`, 30]]} c="#8C6044" v={8} />
      <path d="M-70 -300 Q0 -326 70 -300 L82 -140 Q0 -124 -82 -140Z" fill={AO_NAU} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      <path d="M0 -306 V-134" stroke="#5E3C28" strokeWidth={4} opacity={0.6} />
      <path d="M-34 -352 Q0 -270 34 -352Z" fill="#2A2630" stroke={LN} strokeWidth={6} />
      <Non x={0} y={-368} s={0.94} />
    </g>
  );
};

/* ---------- Mặt bà cụ, nhìn thẳng (ảnh thờ, hiện trong bát): tâm mặt (0,0), rộng ~300 ở s=1 ---------- */
export const MatBaCu: React.FC<{ x?: number; y?: number; s?: number; xam?: boolean; op?: number; cuoi?: boolean }> = ({ x = 0, y = 0, s = 1, xam, op = 1, cuoi }) => {
  const f = useCurrentFrame();
  const chop = (f + 50) % 110 < 5 ? 0.15 : 1;
  const da = xam ? "#C9C7C2" : "#D9AC86";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <path d="M-240 330 Q-226 176 -92 150 L92 150 Q226 176 240 330Z" fill={xam ? "#5E5C60" : AO_NAU} stroke={LN} strokeWidth={8} />
      <path d="M-50 152 L0 226 L50 152 L40 116 L-40 116Z" fill={da} stroke={LN} strokeWidth={6} />
      <path d="M-56 152 L0 240 L56 152" stroke={xam ? "#8A888C" : "#A4785A"} strokeWidth={14} fill="none" />
      {/* khăn mỏ quạ đen */}
      <path d="M-172 60 Q-196 -170 0 -206 Q196 -170 172 60 Q150 140 60 176 L-60 176 Q-150 140 -172 60Z" fill={xam ? "#2E2D32" : "#25222C"} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-128 -10 Q-132 148 0 160 Q132 148 128 -10 Q96 -96 0 -150 Q-96 -96 -128 -10Z" fill={da} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-104 -66 Q-50 -100 0 -134 Q50 -100 104 -66 Q50 -84 0 -112 Q-50 -84 -104 -66Z" fill="#D8D6D2" stroke={LN} strokeWidth={4} />
      {/* nếp nhăn */}
      <g stroke={xam ? "#7A7874" : "#8A5638"} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75}>
        <path d="M-50 -62 Q0 -76 50 -62 M-40 -44 Q0 -56 40 -44" />
        <path d="M-74 46 Q-70 92 -46 116 M74 46 Q70 92 46 116" />
        <path d="M-112 -2 l-12 -8 M-112 10 l-12 4 M112 -2 l12 -8 M112 10 l12 4" />
        <path d="M-78 34 q22 10 44 2 M78 34 q-22 10 -44 2" />
      </g>
      <path d="M-84 -24 Q-58 -40 -30 -22 M84 -24 Q58 -40 30 -22" stroke="#8E8A86" strokeWidth={9} fill="none" strokeLinecap="round" />
      {[-56, 56].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 30} 8 Q${cx} ${8 - 24 * chop} ${cx + 30} 8 Q${cx} ${8 + 18 * chop} ${cx - 30} 8Z`} fill="#F6F0E2" stroke={LN} strokeWidth={5} />
          {chop > 0.5 && <g><circle cx={cx} cy={4} r={11} fill="#2A1D18" /><circle cx={cx + 4} cy={0} r={4} fill="#fff" /></g>}
        </g>
      ))}
      <path d="M-6 8 Q-20 48 -14 58 Q0 68 16 58" stroke={xam ? "#7A7874" : "#8A5638"} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={cuoi ? "M-38 92 Q0 116 38 92" : "M-34 100 Q0 88 34 100"} stroke={xam ? "#5E5C5A" : "#8A2E2A"} strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ================= Phần vẽ thêm trên nhân vật (Character.tsx gọi sang, khung 200×400) ================= */

/** Áo gấm của cô Lệ: hoa chữ thọ ánh vàng, chuỗi hạt ngọc */
export const AoGam: React.FC<{ kneel: boolean; legH: number; back?: boolean }> = ({ kneel, legH, back }) => {
  const hoa = (cx: number, cy: number, r: number) => (
    <g key={`${cx}_${cy}`} stroke={VANG} fill="none" strokeWidth={1.8} opacity={0.9}>
      <circle cx={cx} cy={cy} r={r} /><path d={`M${cx - r * 0.55} ${cy - r * 0.35} h${r * 1.1} M${cx - r * 0.55} ${cy + r * 0.35} h${r * 1.1} M${cx} ${cy - r * 0.6} v${r * 1.2}`} />
    </g>
  );
  return (
    <g>
      {hoa(74, 178, 10)}{hoa(126, 178, 10)}{hoa(100, 206, 11)}{hoa(70, 236, 10)}{hoa(130, 236, 10)}
      {!kneel && [[76, 282], [124, 282], [100, 316], [72, 342], [128, 342]].filter(([, y]) => y < 240 + legH - 8).map(([x, y]) => hoa(x, y, 11))}
      {kneel && [[72, 276], [128, 276], [100, 288]].map(([x, y]) => hoa(x, y, 9))}
      {!back && <g><path d="M74 136 Q80 190 100 196 Q120 190 126 136" stroke="#2E7A58" strokeWidth={2} fill="none" />{Array.from({ length: 13 }).map((_, i) => { const t = i / 12; const a = Math.PI * t; return <circle key={i} cx={100 - Math.cos(a) * 26} cy={138 + Math.sin(a) * 56} r={4.2} fill="#4FB98A" stroke={LN} strokeWidth={1.2} />; })}</g>}
    </g>
  );
};
/** Khăn vấn nhung tím, trâm vàng, khuyên ngọc, nốt ruồi của cô Lệ */
export const KhanGam: React.FC<{ back?: boolean; lech?: boolean }> = ({ back, lech }) => (
  <g transform={lech ? "rotate(13 100 70) translate(6 4)" : undefined}>
    <path d="M44 76 Q36 14 100 8 Q164 14 156 76 Q134 48 100 47 Q66 48 44 76Z" fill={GAM_D} stroke={LN} strokeWidth={3} strokeLinejoin="round" />
    <path d="M48 62 Q52 30 100 24 Q148 30 152 62 M56 42 Q76 22 100 18 Q124 22 144 42" stroke="#8A55A0" strokeWidth={3} fill="none" />
    <path d="M62 60 Q96 36 150 40" stroke="#8A55A0" strokeWidth={2.5} fill="none" />
    {!back && <g><path d="M132 20 L158 2" stroke={VANG} strokeWidth={4} /><circle cx={158} cy={2} r={6} fill="#4FB98A" stroke={LN} strokeWidth={1.8} /><path d="M92 26 L100 14 L108 26 L100 38Z" fill={VANG} stroke={LN} strokeWidth={2} /></g>}
  </g>
);
export const MatLe: React.FC<{ nhap?: boolean }> = ({ nhap }) => (
  <g>
    {[-1, 1].map((k) => <g key={k}><path d={`M${100 + k * 50} 98 v8`} stroke={VANG} strokeWidth={2.5} /><circle cx={100 + k * 50} cy={112} r={6} fill="#4FB98A" stroke={LN} strokeWidth={2} /></g>)}
    {!nhap && <g><circle cx={122} cy={112} r={2.6} fill="#3A1A1A" /><path d="M74 79 Q85 71 95 79 M105 79 Q115 71 126 79" stroke="#7A3A86" strokeWidth={4.5} fill="none" opacity={0.55} strokeLinecap="round" /></g>}
  </g>
);

/** Tay bó bột, dây đeo trắng (đứa con) */
export const BoBot: React.FC = () => (
  <g>
    <path d="M84 134 L60 206 L128 202 L112 134" stroke="#F4F1EA" strokeWidth={9} fill="none" strokeLinejoin="round" />
    <Net doan={[["M60 152 L56 196", 20]]} c="#F0C050" v={5} />
    <Net doan={[["M58 204 L122 200", 25]]} c="#FBFAF4" v={5} />
    <path d="M74 192 l4 24 M90 191 l4 24 M106 190 l3 22" stroke="#C8C4B8" strokeWidth={2.5} />
    <circle cx={138} cy={199} r={9} fill="#F3D7BE" stroke={LN} strokeWidth={2.5} />
  </g>
);

export const TAY_GAP = ["vanVe", "doiDang", "chiRang", "omCo", "apTuong"] as const;
/** độ "thành bà cụ": doiDang đổi dần trong cảnh, vanVe là đã đổi xong */
export const doBaCu = (pose: string, frame: number) => (pose === "doiDang" ? interpolate(frame, [16, 62], [0, 1], clampNT) : pose === "vanVe" || pose === "chiRang" ? 1 : 0);
/** Tay gập khuỷu theo tư thế, vẽ đè lên thân. frame = khung của cảnh */
export const TayGap: React.FC<{ pose: string; shirt: string; skin: string; trim?: string; frame: number; phone?: boolean }> = ({ pose, shirt, skin, trim, frame, phone }) => {
  const t = doBaCu(pose, frame);
  const v = Math.sin(frame / 5) * 4;
  const L = (a: number, b: number) => a + (b - a) * t;
  const tay: [number, number][][] =
    pose === "omCo" ? [[[60, 150], [34, 178], [82 + v * 0.3, 136]], [[140, 150], [166, 178], [118 - v * 0.3, 136]]]
    : pose === "chiRang" ? [[[60, 152], [48, 212], [84, 240]], [[140, 152], [170, 196], [126, 152 + v * 0.4]]]
    : pose === "apTuong" ? [[[60, 150], [52, 214], [84, 226]], [[140, 148], [172, 140], [164, 92]]]
    : [[[60, 150], [L(44, 50), L(200, 214)], [L(46, 89 + v), L(246, 244 + v * 0.5)]], [[140, 150], [L(156, 150), L(200, 214)], [L(154, 110 - v), L(246, 246 - v * 0.5)]]];
  return (
    <g>
      {phone && <g transform="rotate(-12 84 206)"><rect x={72} y={184} width={26} height={44} rx={5} fill="#F4B8D0" stroke={LN} strokeWidth={3} /><rect x={76} y={189} width={18} height={33} rx={2} fill="#BFE8FF" /></g>}
      {t > 0.6 && pose !== "chiRang" && <path d={`M76 246 Q100 ${236 + v} 124 246 L130 270 Q100 262 70 270Z`} fill={shirt} stroke={LN} strokeWidth={2.5} strokeLinejoin="round" />}
      {tay.map(([a, b, c], i) => {
        const k = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
        const m = [c[0] - ((c[0] - b[0]) / k) * 15, c[1] - ((c[1] - b[1]) / k) * 15];
        return (
          <g key={i}>
            <Net doan={[[`M${a} L${b} L${m}`, 19]]} c={shirt} v={6} />
            {trim && <path d={`M${b[0] + (m[0] - b[0]) * 0.8} ${b[1] + (m[1] - b[1]) * 0.8} L${m}`} stroke={trim} strokeWidth={19} />}
            {pose === "chiRang" && i === 1
              ? <Net doan={[[`M${c[0] + 4} ${c[1] + 3} l0.1 0.1`, 17], [`M${c[0] - 2} ${c[1] - 2} L${c[0] - 13} ${c[1] - 14}`, 7], [`M${c[0] + 4} ${c[1] - 4} L${c[0] - 5} ${c[1] - 17}`, 7]]} c={skin} v={4.5} />
              : <circle cx={c[0]} cy={c[1]} r={10.5} fill={skin} stroke={LN} strokeWidth={2.5} />}
          </g>
        );
      })}
    </g>
  );
};

/** Nón lá cầm tay (bà Mến cầm nón đứng dậy) */
export const NonTay: React.FC = () => <Non x={8} y={16} s={0.5} rot={-14} />;
