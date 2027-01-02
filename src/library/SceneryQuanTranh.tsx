import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { HoPhu, LAM, LAM_D, LAM_L, RongTheu, VANG, VANG_D, VANG_L } from "./TrangPhucQuanTranh";
import { FONT } from "./Overlays";

/* "Một canh hầu, hai người cùng xưng là Quan" (15/12/2026). Nhà ba gian ven sông Tứ Kỳ (làng, người là dựng).
 * Màu: đêm chàm, lửa vàng ấm, LAM = Quan, đen xanh rêu = thuồng luồng, đỏ = dấu vân tay.
 * Hình tượng Quan Lớn Đệ Ngũ Tuần Tranh: áo lam thêu rồng, hổ phù trước ngực, đai lam, khăn lam, thanh long đao (docs/DINH-HUONG-KENH.md mục 4).
 * Con thuồng luồng: thân đen vảy bóng, vây lưng, mào quạt, râu cá, mang xòe; KHÔNG phải rắn (tích của Quan có chuyện rắn). */

export const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const rnd = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, "");

/** Quầng sáng màu bất kỳ */
export const Quang: React.FC<{ x: number; y: number; r: number; c?: string; k?: number; ry?: number }> = ({ x, y, r, c = "#FFC060", k = 0.6, ry }) => {
  const f = useCurrentFrame();
  const id = `qt${uid(c)}${Math.round(k * 100)}`;
  const fl = 1 + Math.sin(f / 3.7 + x) * 0.025 + Math.sin(f / 8.3 + y) * 0.03;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={k} /><stop offset="35%" stopColor={c} stopOpacity={k * 0.42} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={x} cy={y} rx={r * fl} ry={(ry ?? r) * fl} fill={`url(#${id})`} />
    </g>
  );
};
export const Nen: React.FC<{ x: number; y: number; h?: number; c?: string; lanh?: boolean; g?: boolean; tat?: number }> = ({ x, y, h = 80, c = "#B8281E", lanh, g = true, tat }) => {
  const f = useCurrentFrame();
  const k = Math.sin(f / 2.7 + x) * 3 + Math.sin(f / 5.1 + x) * 2;
  const s = lanh ? 0.72 : 1;
  const chay = tat === undefined || f < tat, sau = chay ? 0 : f - (tat ?? 0); // tat = khung nến tắt phụt, bốc một sợi hơi trắng
  return (
    <g>
      {g && chay && <Quang x={x} y={y - h - 22} r={lanh ? 90 : 130} c={lanh ? "#58D0C8" : "#FFC060"} k={0.5} />}
      <rect x={x - 9} y={y - h} width={18} height={h} fill={c} stroke={LINE} strokeWidth={2.5} />
      <rect x={x - 6} y={y - h} width={4} height={h} fill="#fff" opacity={0.2} />
      <path d={`M${x - 9} ${y - h} q4 14 2 22 M${x + 7} ${y - h} q-2 10 1 16`} stroke="#E8604A" strokeWidth={3} fill="none" />
      {chay && <g><path d={`M${x} ${y - h - 46 * s} Q${x + 13 + k} ${y - h - 18} ${x} ${y - h - 2} Q${x - 13 + k} ${y - h - 18} ${x} ${y - h - 46 * s}Z`} fill={lanh ? "#5CE0D0" : "#FFB030"} />
      <path d={`M${x} ${y - h - 26 * s} Q${x + 6} ${y - h - 10} ${x} ${y - h - 3} Q${x - 6} ${y - h - 10} ${x} ${y - h - 26 * s}Z`} fill={lanh ? "#E8FFF8" : "#FFF6D0"} /></g>}
      {!chay && (
        <g>
          <path d={`M${x} ${y - h} v-12`} stroke="#17131A" strokeWidth={5} strokeLinecap="round" /><circle cx={x} cy={y - h - 13} r={5} fill={sau < 16 ? "#FF8A50" : "#4A4448"} />
          {sau < 10 && [-1, 0, 1].map((q) => <path key={q} d={`M${x + q * 8} ${y - h - 14} l${q * (10 + sau * 4)} ${-12 - sau * 3}`} stroke="#E8F8FF" strokeWidth={5} opacity={1 - sau / 10} strokeLinecap="round" />)}
          {[0, 1].map((q) => { const l = Math.min(1, sau / 26) * h * 2.6, o = Math.max(0.16, 0.85 - sau / 120); return <path key={q} d={`M${x} ${y - h - 14} q${Math.sin(sau / 9 + q * 2) * 16} ${-l * 0.25} ${Math.sin(sau / 12 + q) * 8} ${-l * 0.5} t${Math.sin(sau / 10 + q) * 22} ${-l * 0.5}`} stroke="#F2FAFF" strokeWidth={q ? 12 : 5} fill="none" opacity={q ? o * 0.4 : o} strokeLinecap="round" />; })}
        </g>
      )}
    </g>
  );
};
export const Khoi: React.FC<{ x: number; y: number; h?: number; c?: string; o?: number }> = ({ x, y, h = 360, c = "#E8E0D8", o = 0.25 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const w = (k: number) => Math.sin(f / 17 + i * 2 + k) * 26;
        return <path key={i} d={`M${x + i * 8 - 8} ${y} C${x + w(0)} ${y - h * 0.3} ${x - 30 + w(1.4)} ${y - h * 0.6} ${x + w(2.5) * 1.8} ${y - h}`} stroke={c} strokeWidth={5 + i * 5} fill="none" opacity={o / (1 + i * 0.6)} strokeLinecap="round" />;
      })}
    </g>
  );
};
export const MatTrang: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => (
  <g>
    <Quang x={x} y={y} r={r * 5} c="#B8D0FF" k={0.4} />
    <circle cx={x} cy={y} r={r} fill="#F2EFD8" /><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.2} fill="#D8D4B8" /><circle cx={x + r * 0.3} cy={y + r * 0.3} r={r * 0.14} fill="#D8D4B8" />
  </g>
);
/** Mặt sông: từ y xuống hết khung (hoặc h) */
export const Song: React.FC<{ y: number; h?: number; c1?: string; c2?: string; vet?: string; x?: number; w?: number; n?: number; manh?: number }> = ({ y, h = H - y, c1 = "#1E4A66", c2 = "#071420", vet = "#8CC4E0", x = 0, w = W, n = 26, manh = 1 }) => {
  const f = useCurrentFrame();
  const id = `qts${uid(c1 + c2)}`;
  const top = Array.from({ length: 19 }).map((_, i) => `${i ? "L" : "M"}${x + (i * w) / 18} ${y + Math.sin(f / 13 + i * 1.1) * 6 * manh}`).join(" ");
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c1} /><stop offset="100%" stopColor={c2} /></linearGradient></defs>
      <path d={`${top} L${x + w} ${y + h} L${x} ${y + h}Z`} fill={`url(#${id})`} />
      {Array.from({ length: n }).map((_, i) => {
        const yy = y + 12 + Math.pow(i / n, 1.35) * (h - 20);
        const len = 40 + rnd(i) * 120 * (0.5 + i / n);
        const xx = x + ((rnd(i, 2) * w + f * (0.4 + rnd(i, 3) * 0.9) * manh) % (w + 160)) - 80;
        if (xx < x - 10 || xx + len > x + w + 10) return null;
        return <path key={i} d={`M${xx} ${yy} q${len / 4} ${-7 * manh} ${len / 2} 0 t${len / 2} 0`} stroke={vet} strokeWidth={2 + (i / n) * 3} fill="none" opacity={0.18 + 0.3 * rnd(i, 5)} strokeLinecap="round" />;
      })}
    </g>
  );
};
/** Dấu vân tay đỏ */
export const VanTay: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; o?: number }> = ({ x, y, s = 1, r = 0, c = "#C0221A", o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} fill="none" stroke={c} strokeLinecap="round">
    <ellipse rx={29} ry={40} fill={c} opacity={0.2} stroke="none" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-27 + i * 5} ${14 + i * 2} Q${-30 + i * 6} ${-36 + i * 7} 0 ${-38 + i * 7.5} Q${30 - i * 6} ${-36 + i * 7} ${27 - i * 5} ${12 + i * 2} Q${24 - i * 4} ${30 - i * 2} ${12 - i * 2} ${38 - i * 4}`} strokeWidth={3.4} strokeDasharray={i % 2 ? "26 4 40 3" : "48 4 18 5"} />)}
    <path d="M-20 26 Q-6 14 4 22 M-14 34 Q-2 24 6 30 M-4 -2 Q0 -8 4 -2 Q4 8 -2 14" strokeWidth={3.2} />
    {/* vết sẹo chéo: dấu riêng của ngón tay bố */}
    <path d="M-16 -18 L14 6" stroke="#F4EAD4" strokeWidth={4.5} /> 
  </g>
);

/* ================= THUỒNG LUỒNG ================= */
type Pt = [number, number];
/** Thân theo đường P(t), t 0→1 (0 = đuôi). w(t) = nửa bề rộng. */
export const ThanLuong: React.FC<{ P: (t: number) => Pt; w: (t: number) => number; n?: number; vay?: boolean; id: string }> = ({ P, w, n = 110, vay = true, id }) => {
  const S = Array.from({ length: n + 1 }).map((_, i) => {
    const t = i / n, [x, y] = P(t), [x2, y2] = P(Math.min(1, t + 0.004)), [x1, y1] = P(Math.max(0, t - 0.004));
    const a = Math.atan2(y2 - y1, x2 - x1);
    return { x, y, a, w: w(t), nx: -Math.sin(a), ny: Math.cos(a) };
  });
  const band = (k1: number, k2: number) => S.map((p, i) => `${i ? "L" : "M"}${(p.x + p.nx * p.w * k1).toFixed(1)} ${(p.y + p.ny * p.w * k1).toFixed(1)}`).join(" ") + " " + [...S].reverse().map((p) => `L${(p.x + p.nx * p.w * k2).toFixed(1)} ${(p.y + p.ny * p.w * k2).toFixed(1)}`).join(" ") + "Z";
  let scales = "", fins: React.ReactNode[] = [], belly = "";
  S.forEach((p, i) => {
    if (i < 2 || i >= n) return;
    for (let r = -2; r <= 1; r++) {
      const k = (r + (i % 2 ? 0.5 : 0)) * 0.36 - 0.02, q = p.w * 0.24;
      const cx = p.x + p.nx * p.w * k, cy = p.y + p.ny * p.w * k, c = Math.cos(p.a), s = Math.sin(p.a);
      scales += `M${(cx - p.nx * q).toFixed(1)} ${(cy - p.ny * q).toFixed(1)} Q${(cx + c * q * 1.5).toFixed(1)} ${(cy + s * q * 1.5).toFixed(1)} ${(cx + p.nx * q).toFixed(1)} ${(cy + p.ny * q).toFixed(1)}`;
    }
    belly += `M${(p.x + p.nx * p.w * 0.62).toFixed(1)} ${(p.y + p.ny * p.w * 0.62).toFixed(1)} L${(p.x + p.nx * p.w * 0.97).toFixed(1)} ${(p.y + p.ny * p.w * 0.97).toFixed(1)}`;
    if (vay && i % 3 === 0 && i < n - 4) {
      const q = S[Math.min(n, i + 3)], h = p.w * (0.65 + 0.25 * Math.sin(i));
      fins.push(<path key={i} d={`M${p.x - p.nx * p.w * 0.9} ${p.y - p.ny * p.w * 0.9} L${p.x - p.nx * (p.w + h) - Math.cos(p.a) * h * 0.8} ${p.y - p.ny * (p.w + h) - Math.sin(p.a) * h * 0.8} L${q.x - q.nx * q.w * 0.9} ${q.y - q.ny * q.w * 0.9}Z`} fill="#1C5A5E" stroke="#060A0C" strokeWidth={Math.max(2, p.w * 0.04)} strokeLinejoin="round" />);
    }
  });
  const wm = Math.max(...S.map((p) => p.w));
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#1E3238" /><stop offset="45%" stopColor="#0C161A" /><stop offset="100%" stopColor="#16282C" /></linearGradient></defs>
      {fins}
      <path d={band(-1, 1)} fill={`url(#${id})`} stroke="#04080A" strokeWidth={Math.max(3, wm * 0.06)} strokeLinejoin="round" />
      <path d={band(0.58, 0.98)} fill="#6E8478" opacity={0.75} /><path d={belly} stroke="#1E2E2C" strokeWidth={Math.max(1.5, wm * 0.035)} />
      <path d={scales} stroke="#3E6A70" strokeWidth={Math.max(1.4, wm * 0.04)} fill="none" opacity={0.85} />
      <path d={band(-0.74, -0.52)} fill="#A8ECE8" opacity={0.42} /><path d={band(-0.3, -0.22)} fill="#A8ECE8" opacity={0.16} />
    </g>
  );
};
/** Đầu thuồng luồng nhìn nghiêng, quay sang phải; gốc (0,0) = chỗ nối cổ; cao ~300 khi s=1 */
export const DauLuong: React.FC<{ x: number; y: number; s?: number; r?: number; flip?: boolean; ha?: number }> = ({ x, y, s = 1, r = 0, flip, ha = 1 }) => {
  const f = useCurrentFrame();
  const j = ha * (14 + Math.sin(f / 9) * 5), m = Math.sin(f / 8) * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} stroke="#04080A" strokeLinejoin="round">
      {/* mào quạt: nan vây và màng */}
      {[-158, -138, -118, -98, -78].map((a, i) => {
        const L = 190 - Math.abs(i - 1.6) * 24, A = ((a + m * 0.6) * Math.PI) / 180, A2 = ((a + 20 + m * 0.6) * Math.PI) / 180;
        return <path key={a} d={`M30 -60 L${30 + Math.cos(A) * L} ${-60 + Math.sin(A) * L} Q${30 + Math.cos((A + A2) / 2) * L * 0.72} ${-60 + Math.sin((A + A2) / 2) * L * 0.72} ${30 + Math.cos(A2) * L * 0.94} ${-60 + Math.sin(A2) * L * 0.94}Z`} fill={i % 2 ? "#8A2436" : "#A63044"} strokeWidth={4} />;
      })}
      {/* mang xòe sau má */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${20 - i * 8} ${-30 + i * 34} Q${-70 - i * 6 + m} ${-40 + i * 44} ${-104 + i * 10 + m} ${-4 + i * 46} Q${-50} ${0 + i * 38} ${16} ${4 + i * 30}Z`} fill={i % 2 ? "#1C5A5E" : "#24727A"} strokeWidth={4} />)}
      {/* hàm dưới */}
      <g transform={`rotate(${j} 40 40)`}>
        <path d="M-10 46 Q90 66 220 44 Q262 40 268 58 Q262 84 180 94 Q60 106 -20 76Z" fill="#22383C" strokeWidth={6} />
        <path d="M30 60 Q120 72 250 54" stroke="#7A2430" strokeWidth={12} fill="none" />
        {[70, 104, 138, 172, 206, 238].map((k, i) => <path key={k} d={`M${k - 8} ${62 - i} l8 -${22 + (i % 2) * 10} l9 20Z`} fill="#F0ECD0" strokeWidth={2.5} />)}
      </g>
      {/* hàm trên, sọ */}
      <path d="M-30 -56 Q10 -108 92 -98 Q140 -92 170 -62 Q220 -58 268 -34 Q300 -16 292 8 Q280 26 230 24 Q120 20 40 46 Q-14 60 -40 40Z" fill="#14242A" strokeWidth={6} />
      <path d="M-6 -62 Q40 -94 104 -84 Q140 -76 160 -56" stroke="#A8ECE8" strokeWidth={9} fill="none" opacity={0.45} />
      <path d="M180 -42 Q230 -36 266 -18" stroke="#A8ECE8" strokeWidth={6} fill="none" opacity={0.4} />
      {[[0, -30], [26, -10], [0, 10], [50, -24], [30, 20], [60, 6], [150, -30], [180, -14], [120, 4]].map(([a, b], i) => <path key={i} d={`M${a - 12} ${b - 8} q16 8 0 18`} stroke="#3E6A70" strokeWidth={4} fill="none" />)}
      {[86, 122, 158, 194, 228, 260].map((k, i) => <path key={k} d={`M${k - 9} ${22 - (i > 3 ? 2 : 0)} l9 ${26 + (i % 2) * 12} l10 -26Z`} fill="#F8F4DC" strokeWidth={2.5} />)}
      <path d="M262 -20 q14 -4 16 8" stroke="#04080A" strokeWidth={6} fill="none" />
      {/* mắt */}
      <ellipse cx={96} cy={-44} rx={44} ry={36} fill="#E8D848" opacity={0.25} stroke="none" />
      <path d="M62 -42 Q92 -78 134 -44 Q96 -20 62 -42Z" fill="#E8D040" strokeWidth={5} /><ellipse cx={99} cy={-46} rx={6} ry={19} fill="#0A0A06" stroke="none" /><circle cx={88} cy={-54} r={5} fill="#FFFCE0" stroke="none" />
      <path d="M52 -54 Q92 -94 146 -50" stroke="#04080A" strokeWidth={11} fill="none" />
      {/* râu cá */}
      <path d={`M256 10 Q320 ${40 + m * 2} 300 ${130 + m * 2} M236 18 Q270 ${90 - m} 236 ${160 - m * 2}`} stroke="#A63044" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ================= QUAN LỚN TUẦN TRANH (hiện hình) =================
 * (x,y) = chân; s=1 cao ~1180. pose: dung (chống đao) · chem (đao giơ chém) */
export const QuanTuanTranh: React.FC<{ x: number; y: number; s?: number; pose?: "dung" | "chem"; o?: number; noi?: number }> = ({ x, y, s = 1, pose = "dung", o = 1, noi }) => {
  const f = useCurrentFrame();
  const g1 = Math.sin(f / 18) * 14, g2 = Math.sin(f / 13 + 1) * 18;
  const a = noi != null ? interpolate(f, [0, noi], [0, 1], clamp) * o : o;
  const tay = "#F0D2B4";
  const LongDao = (
    <g>
      <ellipse cx={0} cy={-560} rx={170} ry={330} fill="#5CB8FF" opacity={0.28 + Math.sin(f / 6) * 0.06} />
      <rect x={-13} y={-420} width={26} height={1000} rx={9} fill="#A8261E" stroke={LINE} strokeWidth={5} />
      <rect x={-7} y={-416} width={6} height={990} fill="#E86A50" opacity={0.6} />
      {[-300, -140, 40, 220, 400].map((k) => <rect key={k} x={-17} y={k} width={34} height={22} rx={4} fill={VANG} stroke={LINE} strokeWidth={3} />)}
      {/* đầu rồng ngậm lưỡi đao */}
      <path d="M-40 -400 Q-58 -450 -24 -478 L30 -478 Q58 -448 38 -400 Q0 -380 -40 -400Z" fill={VANG} stroke={LINE} strokeWidth={5} />
      <circle cx={-14} cy={-440} r={8} fill="#C0392B" stroke={LINE} strokeWidth={3} /><path d="M-38 -420 l-26 14 M-36 -404 l-20 26 M30 -412 l26 12" stroke={VANG} strokeWidth={8} strokeLinecap="round" />
      <path d="M-26 -474 Q-52 -640 -20 -770 Q4 -860 86 -900 Q56 -836 62 -780 Q122 -640 34 -474Z" fill="#E6F4FC" stroke="#1E5AA8" strokeWidth={7} strokeLinejoin="round" />
      <path d="M-4 -486 Q-26 -640 2 -764 Q20 -826 56 -862" stroke="#6CC4FF" strokeWidth={11} fill="none" /><path d="M20 -500 Q54 -640 34 -750" stroke="#fff" strokeWidth={8} fill="none" opacity={0.9} />
      <path d="M-30 -560 l-40 -22 l34 -12Z M-34 -640 l-36 -26 l36 -8Z" fill={VANG} stroke={LINE} strokeWidth={4} />
      <path d={`M-20 -390 q${-50 + g2 * 0.4} 60 ${-34 + g2 * 0.5} 140 M6 -386 q${-20 + g2 * 0.4} 70 ${-2 + g2 * 0.4} 150`} stroke="#C0392B" strokeWidth={15} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g opacity={a}>
      <defs>
        <linearGradient id="qttAo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#5C9CF2" /><stop offset="35%" stopColor={LAM} /><stop offset="100%" stopColor="#0C2458" /></linearGradient>
        <linearGradient id="qttBao" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1B4A9C" /><stop offset="100%" stopColor="#081838" /></linearGradient>
        <linearGradient id="qttDa" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FBE6CE" /><stop offset="65%" stopColor="#EFCDAA" /><stop offset="100%" stopColor="#C89872" /></linearGradient>
        <clipPath id="qttTa"><path d="M-160 -640 Q-250 -320 -300 -20 Q0 40 300 -20 Q250 -320 160 -640Z" /></clipPath>
      </defs>
      <Quang x={x} y={y - 640 * s} r={860 * s} c="#5CA8FF" k={0.5} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {/* hào quang */}
        <circle cx={0} cy={-1030} r={215} fill="#BFE0FF" opacity={0.22} /><circle cx={0} cy={-1030} r={215} fill="none" stroke={VANG} strokeWidth={9} /><circle cx={0} cy={-1030} r={240} fill="none" stroke="#9AD4FF" strokeWidth={4} strokeDasharray="10 16" transform={`rotate(${f * 0.4} 0 -1030)`} />
        {Array.from({ length: 24 }).map((_, i) => { const A = (i * 15 * Math.PI) / 180; return <path key={i} d={`M${Math.cos(A) * 252} ${-1030 + Math.sin(A) * 252} L${Math.cos(A) * (i % 2 ? 282 : 306)} ${-1030 + Math.sin(A) * (i % 2 ? 282 : 306)}`} stroke={VANG} strokeWidth={5} opacity={0.75} strokeLinecap="round" />; })}
        {/* áo bào sau lưng bay */}
        <path d={`M-150 -880 Q${-380 + g1} -560 ${-470 + g2} -90 Q${-400 + g1} -130 ${-350 + g1} -40 Q${-290} -110 -230 0 L230 0 Q290 -110 ${350 + g1} -40 Q${410 + g1} -140 ${490 + g2} -110 Q${400 + g1} -560 150 -880Z`} fill="url(#qttBao)" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M-200 -760 Q${-350 + g1} -440 ${-400 + g2} -130 M200 -760 Q${350 + g1} -440 ${410 + g2} -140 M-230 -600 Q-300 -300 -290 -90 M230 -600 Q310 -300 300 -90`} stroke="#4C86DC" strokeWidth={6} fill="none" opacity={0.6} />
        {/* hia */}
        <path d="M-150 -40 L-40 -40 L-34 24 Q-110 44 -190 24 Q-190 0 -150 -8Z M150 -40 L40 -40 L34 24 Q110 44 190 24 Q190 0 150 -8Z" fill="#1A1622" stroke={LINE} strokeWidth={6} /><path d="M-188 24 Q-110 44 -34 24 M188 24 Q110 44 34 24" stroke="#F4F1EA" strokeWidth={9} fill="none" />
        {/* tà áo */}
        <path d="M-160 -640 Q-250 -320 -300 -20 Q0 40 300 -20 Q250 -320 160 -640Z" fill="url(#qttAo)" stroke={LINE} strokeWidth={7} />
        <g clipPath="url(#qttTa)">
          <g transform="translate(-20 -330)"><RongTheu s={3.4} /></g>
          <g transform="translate(180 -140)"><RongTheu s={1.4} flip /></g>
          {[[-210, -150], [120, -560], [-150, -560], [210, -330]].map(([a, b], i) => <path key={i} d={`M${a - 44} ${b} q-8 -34 26 -34 q12 -30 42 -8 q34 -10 34 24 q18 16 -8 26 h-84Z`} fill="none" stroke={VANG} strokeWidth={7} opacity={0.85} />)}
          {[["#F4F1EA", 0], [VANG, 20], ["#58C4E8", 40], ["#C0392B", 60]].map(([c, d], i) => <path key={i} d={Array.from({ length: 12 }).map((_, k) => `M${-330 + k * 58} ${-54 + Number(d)} q29 -40 58 0`).join(" ")} stroke={c as string} strokeWidth={12} fill="none" />)}
          <path d="M-90 -620 Q-130 -300 -150 0 M100 -620 Q140 -300 160 0" stroke="#08183C" strokeWidth={8} fill="none" opacity={0.4} />
        </g>
        {/* thân trên */}
        <path d="M-170 -640 Q-196 -800 -160 -890 Q0 -950 160 -890 Q196 -800 170 -640Z" fill="url(#qttAo)" stroke={LINE} strokeWidth={7} />
        {/* giáp vai, vân kiên */}
        <path d="M-214 -850 Q-190 -930 -70 -930 L-110 -770 Q-200 -760 -214 -850Z M214 -850 Q190 -930 70 -930 L110 -770 Q200 -760 214 -850Z" fill={LAM_D} stroke={VANG} strokeWidth={10} strokeLinejoin="round" />
        {[-1, 1].map((k) => <g key={k}><path d={`M${k * 196} -850 q${-k * 40} 40 ${-k * 88} 44`} stroke={VANG_L} strokeWidth={5} fill="none" /><circle cx={k * 150} cy={-866} r={20} fill={VANG} stroke={VANG_D} strokeWidth={5} /><circle cx={k * 150} cy={-866} r={8} fill="#58D0C0" /></g>)}
        {/* cổ áo */}
        <path d="M-74 -930 L0 -800 L74 -930" fill="#F8F4EA" stroke={LINE} strokeWidth={5} /><path d="M-96 -924 L0 -770 L96 -924" stroke={VANG} strokeWidth={22} fill="none" strokeLinejoin="round" /><path d="M-96 -924 L0 -770 L96 -924" stroke="#B02A22" strokeWidth={6} fill="none" strokeLinejoin="round" />
        <g transform="translate(0 -718)"><HoPhu s={3} /></g>
        {/* đai lam, mặt ngọc */}
        <rect x={-186} y={-662} width={372} height={54} rx={14} fill="#163C86" stroke={VANG} strokeWidth={8} />{[-140, -90, 90, 140].map((k) => <rect key={k} x={k - 16} y={-650} width={32} height={30} rx={6} fill="#58D0C0" stroke={VANG} strokeWidth={5} />)}
        <circle cx={0} cy={-634} r={38} fill={VANG} stroke={LINE} strokeWidth={5} /><circle cx={0} cy={-634} r={20} fill="#58D0C0" stroke={VANG_D} strokeWidth={4} />
        <path d={`M-40 -606 Q${-60 + g1 * 0.5} -440 ${-30 + g1} -330 M40 -606 Q${64 + g1 * 0.5} -440 ${44 + g1} -320`} stroke="#3A7EE0" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M${-30 + g1} -330 l-12 44 m12 -44 l2 48 m-2 -48 l16 42 M${44 + g1} -320 l-12 44 m12 -44 l2 48 m-2 -48 l16 42`} stroke={VANG} strokeWidth={6} />
        {/* đầu */}
        <path d="M-34 -960 L34 -960 L40 -900 Q0 -880 -40 -900Z" fill="#D8AE88" stroke={LINE} strokeWidth={5} />
        <path d="M-88 -1080 Q-92 -990 -56 -948 Q0 -908 56 -948 Q92 -990 88 -1080Z" fill="url(#qttDa)" stroke={LINE} strokeWidth={6} />
        <path d="M-92 -1050 q-18 -4 -16 22 q4 26 20 24 M92 -1050 q18 -4 16 22 q-4 26 -20 24" fill="#EFCDAA" stroke={LINE} strokeWidth={5} />
        {/* mày kiếm, mắt sáng */}
        <path d="M-74 -1062 L-18 -1044 Q-40 -1074 -78 -1080Z M74 -1062 L18 -1044 Q40 -1074 78 -1080Z" fill="#17131A" />
        {[-1, 1].map((k) => <g key={k}><ellipse cx={k * 42} cy={-1028} rx={34} ry={16} fill="#8CD4FF" opacity={0.4} /><path d={`M${k * 14} -1022 Q${k * 40} -1046 ${k * 70} -1034 Q${k * 46} -1012 ${k * 14} -1022Z`} fill="#fff" stroke={LINE} strokeWidth={4.5} /><circle cx={k * 41} cy={-1029} r={9.5} fill="#1E6CD0" /><circle cx={k * 41} cy={-1029} r={4.5} fill="#081838" /><circle cx={k * 41 - 3} cy={-1033} r={3} fill="#fff" /></g>)}
        <path d="M-6 -1030 Q-12 -1000 -14 -990 Q0 -982 14 -990" stroke="#A87450" strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* ria, chòm râu */}
        <path d="M0 -978 Q-26 -986 -58 -958 Q-30 -966 0 -966 Q30 -966 58 -958 Q26 -986 0 -978Z" fill="#17131A" /><path d="M-18 -956 Q0 -948 18 -956" stroke="#8A3A2E" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={`M-22 -938 Q0 -930 22 -938 Q22 -880 ${g1 * 0.4} -842 Q-22 -880 -22 -938Z`} fill="#17131A" stroke={LINE} strokeWidth={3} />
        <path d="M60 -1070 Q84 -1000 48 -950 Q80 -980 86 -1070Z" fill="#8A5A3A" opacity={0.3} />
        {/* khăn lam */}
        <path d="M-104 -1066 Q-124 -1170 -60 -1204 Q0 -1226 60 -1204 Q124 -1170 104 -1066 Q0 -1120 -104 -1066Z" fill="url(#qttAo)" stroke={LINE} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-106 + i * 8} ${-1086 - i * 22} Q0 ${-1136 - i * 18} ${106 - i * 8} ${-1086 - i * 22}`} stroke={i % 2 ? LAM_L : LAM_D} strokeWidth={6} fill="none" />)}
        <path d="M-104 -1068 Q0 -1122 104 -1068" stroke={VANG} strokeWidth={13} fill="none" />
        <path d="M0 -1200 L22 -1150 L0 -1104 L-22 -1150Z" fill={VANG} stroke={LINE} strokeWidth={4} /><circle cx={0} cy={-1150} r={10} fill="#C0392B" stroke={VANG_D} strokeWidth={3} />
        <path d="M-26 -1124 q-36 -8 -48 -40 M26 -1124 q36 -8 48 -40" stroke={VANG} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d={`M96 -1090 Q${180 + g1} -1040 ${170 + g2} -900 M104 -1104 Q${220 + g1} -1060 ${230 + g2} -950`} stroke={LAM_L} strokeWidth={17} fill="none" strokeLinecap="round" />
        {/* tay và đao */}
        {pose === "dung" ? (
          <g>
            <g transform="translate(280 -560)">{LongDao}</g>
            <path d="M150 -890 Q300 -820 330 -640 L318 -560 L190 -580 Q210 -700 130 -760Z" fill="url(#qttAo)" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /><path d="M186 -594 L324 -574" stroke={VANG} strokeWidth={22} /><path d="M188 -614 L326 -594" stroke="#B02A22" strokeWidth={7} />
            <path d="M246 -572 q34 -22 66 0 q14 26 -4 48 q-34 18 -62 -2 q-14 -24 0 -46Z" fill={tay} stroke={LINE} strokeWidth={5} /><path d="M250 -556 h56 M250 -540 h56" stroke={LINE} strokeWidth={4} />
            {/* tay trái chắp sau/đặt đai */}
            <path d="M-150 -890 Q-320 -800 -310 -640 Q-260 -560 -150 -590 L-140 -660 Q-210 -680 -130 -770Z" fill="url(#qttAo)" stroke={LINE} strokeWidth={7} strokeLinejoin="round" /><path d="M-172 -668 L-150 -578" stroke={VANG} strokeWidth={22} />
            <path d="M-146 -650 q42 -10 58 14 q4 28 -18 34 q-34 6 -44 -8Z" fill={tay} stroke={LINE} strokeWidth={5} />
            <path d="M-240 -800 q-40 60 -30 130" stroke={VANG} strokeWidth={8} fill="none" /><path d="M250 -790 q40 60 44 130" stroke={VANG} strokeWidth={8} fill="none" />
          </g>
        ) : (
          <g>
            <g transform={`translate(0 -1330) rotate(${interpolate(f, [0, 9], [-62, 118], clamp)})`}>{LongDao}</g>
            <path d="M-150 -870 Q-400 -1070 -170 -1372 L-44 -1330 Q-222 -1070 -84 -890Z" fill="url(#qttAo)" stroke={LINE} strokeWidth={7} /><path d="M150 -870 Q400 -1050 180 -1330 L56 -1280 Q222 -1070 84 -890Z" fill="url(#qttAo)" stroke={LINE} strokeWidth={7} />
            <path d="M-176 -1362 L-40 -1318 M186 -1322 L52 -1266" stroke={VANG} strokeWidth={20} /><circle cx={-84} cy={-1374} r={36} fill={tay} stroke={LINE} strokeWidth={5} /><circle cx={92} cy={-1294} r={36} fill={tay} stroke={LINE} strokeWidth={5} />
          </g>
        )}
      </g>
    </g>
  );
};
