import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
// giây có tiếng gõ trong từng cảnh gọi tên (scripts/build-canh-hau-thac-bo.py đặt theo độ dài giọng thật)
import GO_TEN from "./thacBoTen.json";
import NHIP from "./thacBoNhip.json";

/* "Canh hầu trên thuyền, dưới đáy hồ có mười một tiếng gõ" (loạt Mười canh hầu, Chúa Thác Bờ; Cao Phong, Hòa Bình, dựng, 15/12/2026).
 * Hồ sông Đà: nước ĐỨNG, đảo đá vôi, xóm nhà sàn nguyên vẹn dưới đáy. Mọi khóa có tiền tố thacBo.
 * Nhịp gõ (giây, tính từ đầu cảnh) nằm ở thacBoNhip.json: hình và tiếng (scripts/tieng-go-thac-bo.py) đọc chung một chỗ nên số đếm luôn khớp tiếng. */

const FONT = '"Be Vietnam Pro", sans-serif';
const useHas = (variant?: string) => (k: string) => (variant ?? "").split(/\s+/).includes(k);
const useUid = () => `tb${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
const r01 = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

type Bo = keyof typeof NHIP;
/** Các khung hình có tiếng gõ của một bộ nhịp */
const khungGo = (bo: Bo) => NHIP[bo].t.map((t) => Math.round((NHIP[bo].at + t) * 30));

/* ---------- Số đếm theo tiếng gõ: số lớn nảy lên, hàng chấm sáng dần ---------- */
const DemSo: React.FC<{ bo: Bo; y: number; size?: number; cham?: boolean }> = ({ bo, y, size = 330, cham = true }) => {
  const f = useCurrentFrame();
  const ks = khungGo(bo);
  const n = ks.filter((k) => f >= k).length;
  if (!n) return null;
  const d = f - ks[n - 1];
  const s = interpolate(d, [0, 3, 9], [1.35, 1.12, 1], clamp);
  const rx = W / 2 - ((ks.length - 1) * 62) / 2;
  return (
    <g>
      <text x={W / 2} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill="#FFE9C2" stroke="#1A1016" strokeWidth={20} paintOrder="stroke" transform={`translate(${W / 2} ${y - size * 0.35}) scale(${s}) translate(${-W / 2} ${-(y - size * 0.35)})`}>
        {n}
      </text>
      {cham && ks.map((_, i) => (
        <circle key={i} cx={rx + i * 62} cy={y + 62} r={i < n ? 17 : 11} fill={i < n ? "#FFC95A" : "#3A3A4A"} stroke="#1A1016" strokeWidth={5} />
      ))}
    </g>
  );
};

/* ---------- Trời, trăng, đảo đá vôi ---------- */
type Gio = "dem" | "ngay" | "rang" | "chieu" | "dong";
const MAU: Record<Gio, { sky: string[]; nui: string[]; nuoc: string[]; vet: string }> = {
  dem: { sky: ["#070D22", "#15294C", "#2C4C70"], nui: ["#28456A", "#1A3150", "#0E1C34"], nuoc: ["#23446A", "#0E2240", "#060F22"], vet: "#BFD8F0" },
  ngay: { sky: ["#6FB4DE", "#B4DCEC", "#EAF4EC"], nui: ["#9AC0BE", "#6A9E86", "#3E7654"], nuoc: ["#8CC8C8", "#4C9C9C", "#2A7478"], vet: "#FFFFFF" },
  rang: { sky: ["#58679A", "#E2A094", "#FCE0B4"], nui: ["#B499AC", "#80748F", "#4A4C6A"], nuoc: ["#F0BEA6", "#A48698", "#505A78"], vet: "#FFF2DC" },
  chieu: { sky: ["#63416E", "#D6705A", "#F8C274"], nui: ["#A4687A", "#6A4864", "#3A2C48"], nuoc: ["#E6946A", "#8A566A", "#3E3050"], vet: "#FFE2AC" },
  dong: { sky: ["#8E9EAC", "#C2CCD0", "#E6E6E0"], nui: ["#B2BEC2", "#8A9AA2", "#5E7078"], nuoc: ["#C0CCCE", "#8A9CA4", "#54686F"], vet: "#FFFFFF" },
};
const gioOf = (has: (k: string) => boolean): Gio => (has("ngay") ? "ngay" : has("rang") ? "rang" : has("chieu") ? "chieu" : has("dong") ? "dong" : "dem");

/** dãy đảo đá vôi dốc đứng, đỉnh tròn; chân ở y0 */
const DayNui: React.FC<{ y0: number; h: number; n: number; seed: number; fill: string; soi?: boolean }> = ({ y0, h, n, seed, fill, soi }) => {
  const step = W / n;
  return (
    <g fill={fill}>
      {Array.from({ length: n + 1 }).map((_, i) => {
        const cx = i * step + (r01(i, seed) - 0.5) * step * 0.6;
        const w = step * (0.62 + r01(i, seed + 1) * 0.5);
        const hh = h * (0.45 + r01(i, seed + 2) * 0.55);
        return (
          <g key={i}>
            <path d={`M${cx - w} ${y0} Q${cx - w * 0.82} ${y0 - hh * 0.62} ${cx - w * 0.46} ${y0 - hh * 0.8} Q${cx - w * 0.2} ${y0 - hh * 1.06} ${cx + w * 0.08} ${y0 - hh} Q${cx + w * 0.42} ${y0 - hh * 0.9} ${cx + w * 0.56} ${y0 - hh * 0.56} Q${cx + w * 0.74} ${y0 - hh * 0.3} ${cx + w} ${y0}Z`} />
            {soi && <path d={`M${cx - w} ${y0} Q${cx - w * 0.6} ${y0 + hh * 0.4} ${cx} ${y0 + hh * 0.5} Q${cx + w * 0.6} ${y0 + hh * 0.3} ${cx + w} ${y0}Z`} opacity={0.35} />}
          </g>
        );
      })}
    </g>
  );
};

/** cảnh hồ đầy đủ: trời, trăng (dem), núi ba lớp, mặt nước từ yH xuống yD */
const CanhHo: React.FC<{ gio: Gio; yH: number; yD: number; sang?: number; trangX?: number }> = ({ gio, yH, yD, sang = 0, trangX = 770 }) => {
  const f = useCurrentFrame();
  const id = useUid();
  const m = MAU[gio];
  const trangY = yH * 0.34;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">{m.sky.map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient>
        <linearGradient id={`${id}n`} x1="0" y1="0" x2="0" y2="1">{m.nuoc.map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient>
        <radialGradient id={`${id}t`}><stop offset="0%" stopColor="#F4F2D8" stopOpacity={0.6} /><stop offset="35%" stopColor="#BFD4E8" stopOpacity={0.22} /><stop offset="100%" stopColor="#8AA8D0" stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}g`}><stop offset="0%" stopColor="#FFF0B0" stopOpacity={0.85} /><stop offset="45%" stopColor="#F0C870" stopOpacity={0.4} /><stop offset="100%" stopColor="#40B0A0" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={yH + 4} fill={`url(#${id}s)`} />
      {gio === "dem" && Array.from({ length: 46 }).map((_, i) => (
        <circle key={i} cx={r01(i, 3) * W} cy={r01(i, 4) * yH * 0.7} r={1.4 + r01(i, 5) * 2.2} fill="#F0F4FF" opacity={0.35 + 0.45 * Math.abs(Math.sin(f / 26 + i))} />
      ))}
      {gio === "dem" && <g><circle cx={trangX} cy={trangY} r={300} fill={`url(#${id}t)`} /><circle cx={trangX} cy={trangY} r={72} fill="#F8F4DA" /><circle cx={trangX - 20} cy={trangY - 14} r={13} fill="#E2DDBE" /><circle cx={trangX + 22} cy={trangY + 20} r={18} fill="#E6E1C4" /></g>}
      {(gio === "rang" || gio === "chieu") && <g><circle cx={trangX} cy={yH - 150} r={280} fill={`url(#${id}g)`} /><circle cx={trangX} cy={yH - 150} r={64} fill="#FFF0C4" /></g>}
      {[0, 1, 2].map((i) => {
        const x = ((i * 430 + f * (0.35 + i * 0.12)) % 1500) - 260;
        return <path key={i} d={`M${x} ${yH * (0.2 + i * 0.13)} q60 -40 130 -8 q70 -34 120 12 q60 -6 70 22 L${x - 30} ${yH * (0.2 + i * 0.13) + 26} Q${x - 40} ${yH * (0.2 + i * 0.13)} ${x} ${yH * (0.2 + i * 0.13)}Z`} fill={gio === "dem" ? "#3A5478" : "#FFFFFF"} opacity={gio === "dem" ? 0.35 : 0.5} />;
      })}
      <rect y={yH} width={W} height={yD - yH} fill={`url(#${id}n)`} />
      <DayNui y0={yH} h={yH * 0.44} n={4} seed={11} fill={m.nui[0]} soi />
      <rect x={0} y={yH - 70} width={W} height={80} fill={gio === "dem" ? "#6A8CB0" : "#FFFFFF"} opacity={0.14} />
      <DayNui y0={yH + 6} h={yH * 0.3} n={5} seed={27} fill={m.nui[1]} soi />
      {/* đảo gần hai bên, có cây bám */}
      {[-1, 1].map((k) => {
        const x = k < 0 ? -30 : W + 30;
        return (
          <g key={k}>
            <path d={`M${x} ${yH - 330} Q${x - k * 130} ${yH - 360} ${x - k * 180} ${yH - 210} Q${x - k * 250} ${yH - 120} ${x - k * 290} ${yH + 24} L${x} ${yH + 24}Z`} fill={m.nui[2]} />
            {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={x - k * (70 + i * 42)} cy={yH - 300 + i * 66} rx={48} ry={26} fill={m.nui[2]} stroke={m.nui[1]} strokeWidth={3} />)}
            <path d={`M${x} ${yH + 24} L${x - k * 290} ${yH + 24} Q${x - k * 170} ${yH + 150} ${x} ${yH + 190}Z`} fill={m.nui[2]} opacity={0.4} />
          </g>
        );
      })}
      {/* vệt trăng, vệt nước: ngắn, lặng, nước đứng */}
      {Array.from({ length: 22 }).map((_, i) => {
        const t = i / 21;
        const y = yH + 16 + t * t * (yD - yH - 30);
        const w = (18 + t * 90) * (0.7 + 0.3 * Math.sin(f / 18 + i * 1.7));
        return <rect key={i} x={trangX - w + Math.sin(f / 24 + i) * 8 * (1 + t)} y={y} width={w * 2} height={3 + t * 6} rx={4} fill={m.vet} opacity={0.5 - t * 0.2} />;
      })}
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={((r01(i, 8) * 1300 + f * 0.25) % 1250) - 120} y={yH + 30 + r01(i, 9) * (yD - yH - 50)} width={60 + r01(i, 10) * 120} height={3} rx={2} fill={m.vet} opacity={0.14} />
      ))}
      {sang > 0 && <ellipse cx={540} cy={(yH + yD) / 2 + 60} rx={760} ry={(yD - yH) * 0.62} fill={`url(#${id}g)`} opacity={sang * (0.92 + 0.08 * Math.sin(f / 18))} />}
    </g>
  );
};

/* ---------- Đèn nổi: ngọn đèn con trong đĩa, ánh vàng ---------- */
const DenNoi: React.FC<{ x: number; y: number; s?: number; i?: number }> = ({ x, y, s = 1, i = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 22 + i * 1.3) * 4;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <Glow x={0} y={-30} r={170 + i * 0.01} k={1.1} />
      <ellipse cx={0} cy={26} rx={86} ry={14} fill="#FFD070" opacity={0.3} />
      <path d="M-40 6 Q0 40 40 6 L32 -4 L-32 -4Z" fill="#8A5A34" stroke={LINE} strokeWidth={4} />
      <path d="M-24 -4 Q-30 -44 0 -60 Q30 -44 24 -4Z" fill="#FFE6A8" stroke={LINE} strokeWidth={3} />
      <path d={`M0 -${46 + Math.sin(f / 4 + i) * 4} Q13 -22 0 -8 Q-13 -22 0 -${46 + Math.sin(f / 4 + i) * 4}Z`} fill="#FF9A30" />
    </g>
  );
};

/* ---------- Thuyền gỗ lớn mái cong (chở canh hầu) ---------- */
const ThuyenHau: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 26) * 3}) scale(${s})`}>
      {!toi && <Glow x={0} y={-110} r={420} k={1} />}
      <path d="M-330 -40 Q-300 60 -220 74 L230 74 Q310 60 350 -50 L300 -30 L-270 -30Z" fill="#6A3E22" stroke={LINE} strokeWidth={6} />
      <path d="M-312 0 Q0 26 322 -6" stroke="#3A2012" strokeWidth={5} fill="none" /><path d="M-290 34 Q0 56 300 28" stroke="#3A2012" strokeWidth={4} fill="none" />
      <path d="M-300 -18 Q0 6 320 -24" stroke="#E0B040" strokeWidth={6} fill="none" />
      <rect x={-215} y={-180} width={430} height={150} fill={toi ? "#4A3020" : "#F0B860"} stroke={LINE} strokeWidth={5} />
      {[-215, -110, 0, 110, 215].map((px) => <rect key={px} x={px - 8} y={-190} width={16} height={162} fill="#8A2A20" stroke={LINE} strokeWidth={3} />)}
      {[-160, -54, 56, 162].map((px, i) => <path key={px} d={`M${px - 26} -30 L${px - 20} -96 Q${px} -112 ${px + 20} -96 L${px + 26} -30Z M${px - 15} -118 a15 17 0 1 0 30 0 a15 17 0 1 0 -30 0`} fill="#3A1E16" opacity={i === 1 ? 0.9 : 0.65} />)}
      <path d="M-290 -176 Q-250 -196 -210 -262 L210 -262 Q250 -196 296 -176 Q250 -172 -290 -176Z" fill="#7A3020" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-190 + i * 34} -258 L${-220 + i * 40} -182`} stroke="#4A1A12" strokeWidth={4} />)}
      {[-250, -80, 90, 255].map((px, i) => (
        <g key={px} transform={`translate(${px} ${-168 + Math.sin(f / 18 + i) * 3})`}>
          <ellipse cx={0} cy={24} rx={17} ry={22} fill="#E0402C" stroke={LINE} strokeWidth={3} /><path d="M0 46 v16" stroke="#E9B949" strokeWidth={5} />
          <circle cx={0} cy={24} r={44} fill="#FF8050" opacity={0.2} />
        </g>
      ))}
    </g>
  );
};

/* ---------- Đò nhỏ của ông Lường ---------- */
const DoNho: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 24) * 3}) scale(${s})`}>
      <ellipse cx={0} cy={44} rx={430} ry={26} fill="#000" opacity={0.2} />
      <path d="M-430 -70 Q-360 40 -250 50 L260 50 Q370 40 440 -76 L380 -40 Q0 -8 -370 -36Z" fill="#7A4A28" stroke={LINE} strokeWidth={6} />
      <path d="M-400 -30 Q0 20 410 -36" stroke="#4A2A14" strokeWidth={5} fill="none" /><path d="M-350 14 Q0 44 360 8" stroke="#4A2A14" strokeWidth={4} fill="none" />
      <path d="M-370 -36 Q0 -8 380 -40 Q0 -34 -370 -36Z" fill="#3A2212" />
      <path d={`M300 -150 L${430 + Math.sin(f / 30) * 10} 70`} stroke={LINE} strokeWidth={18} strokeLinecap="round" /><path d={`M300 -150 L${430 + Math.sin(f / 30) * 10} 70`} stroke="#B07E48" strokeWidth={11} strokeLinecap="round" />
    </g>
  );
};

/* ---------- Nhà sàn xóm Bến ---------- */
const NhaSanBen: React.FC<{ x: number; y: number; s?: number; den?: boolean; toi?: number; i?: number }> = ({ x, y, s = 1, den, toi = 0, i = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-84, -30, 30, 84].map((px) => <rect key={px} x={px - 6} y={-52} width={12} height={54} fill="#5A3A22" stroke={LINE} strokeWidth={3} />)}
    <rect x={-100} y={-128} width={200} height={78} fill="#A87A46" stroke={LINE} strokeWidth={4} />
    {Array.from({ length: 9 }).map((_, k) => <line key={k} x1={-80 + k * 20} y1={-126} x2={-80 + k * 20} y2={-52} stroke="#7A5228" strokeWidth={2.5} />)}
    <path d="M-132 -116 Q-100 -150 -70 -206 L70 -206 Q100 -150 132 -116Z" fill={i % 2 ? "#8E7238" : "#7E6A3E"} stroke={LINE} strokeWidth={5} />
    {Array.from({ length: 8 }).map((_, k) => <path key={k} d={`M${-60 + k * 17} -202 L${-104 + k * 30} -120`} stroke="#5A4622" strokeWidth={3} />)}
    <path d="M-76 -206 L-52 -226 M76 -206 L52 -226" stroke={LINE} strokeWidth={6} />
    <rect x={-22} y={-118} width={44} height={66} fill={den ? "#FFE08A" : "#2A1A12"} stroke={LINE} strokeWidth={4} />
    <rect x={48} y={-106} width={28} height={28} fill={den ? "#FFD070" : "#2A1A12"} stroke={LINE} strokeWidth={3} />
    {/* cầu thang gỗ có bậc, tay vịn */}
    <path d="M-20 -52 L-40 4 L-8 4 L8 -52Z" fill="#8A6236" stroke={LINE} strokeWidth={3} />
    {[0, 1, 2].map((k) => <line key={k} x1={-25 - k * 6} y1={-38 + k * 15} x2={4 - k * 5} y2={-38 + k * 15} stroke={LINE} strokeWidth={3} />)}
    {toi > 0 && <path d="M-134 -114 L-72 -210 L72 -210 L134 -114 L104 -50 L92 4 L-92 4 L-104 -50Z" fill="#04101E" opacity={toi} />}
    {den && <Glow x={0} y={-86} r={190 + i} k={1.15} />}
  </g>
);

const CayDa: React.FC<{ x: number; y: number; s?: number; toi?: number; lay?: number }> = ({ x, y, s = 1, toi = 0, lay = 1 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 34) * 5 * lay;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70 6 Q-40 -60 -44 -190 L44 -190 Q36 -60 76 6 Q40 -8 20 4 Q0 -12 -18 4 Q-40 -8 -70 6Z" fill="#6A4A30" stroke={LINE} strokeWidth={5} />
      {[-30, -10, 14, 34].map((d, i) => <path key={i} d={`M${d} -190 Q${d + 6} -100 ${d * 1.7} 0`} stroke="#4A3020" strokeWidth={5} fill="none" />)}
      {[-150, -100, 96, 140].map((d, i) => <path key={i} d={`M${d} -230 Q${d + sw} -140 ${d * 0.86} -10`} stroke="#5A4230" strokeWidth={5} fill="none" />)}
      <g transform={`translate(${sw} 0)`}>
        {[[-130, -260, 92], [130, -262, 94], [-70, -340, 104], [72, -344, 106], [0, -280, 120], [0, -400, 86]].map(([cx, cy, r], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={r * 1.15} ry={r * 0.8} fill={i % 2 ? "#4E7E46" : "#3E6C3C"} stroke={LINE} strokeWidth={4} />
        ))}
        {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${-190 + r01(i, 2) * 380} ${-420 + r01(i, 3) * 220} q12 -14 24 0`} stroke="#7AA65C" strokeWidth={4} fill="none" />)}
      </g>
      {toi > 0 && <g fill="#04101E" opacity={toi}><ellipse cx={0} cy={-310} rx={246} ry={176} /><path d="M-72 6 L-46 -200 L46 -200 L78 6Z" /></g>}
    </g>
  );
};

/* Mười một nhà xóm Bến dưới đáy: [x, y chân nhà, tỉ lệ], xa trước gần sau. Nhà thứ 11 (cái Bông) nhỏ, đứng riêng cạnh cây đa */
const XOM: [number, number, number][] = [
  [210, 1560, 0.82], [440, 1500, 0.7], [640, 1480, 0.66], [850, 1500, 0.72],
  [120, 1700, 0.98], [380, 1680, 0.92], [660, 1650, 0.88], [980, 1640, 0.9],
  [240, 1850, 1.12], [540, 1840, 1.06], [800, 1790, 0.72],
];
const cuaY = (k: number) => XOM[k][1] - 86 * XOM[k][2];
/** Thứ tự đèn sáng không theo hàng cho tự nhiên, riêng người thứ mười một là nhà nhỏ cuối */
const THU_TU = [5, 0, 7, 2, 8, 3, 4, 6, 1, 9, 10];

/* ---------- Người đã khuất: nhỏ, áo chỉnh tề, mặt hiền ngước lên ---------- */
const NguoiXom: React.FC<{ x: number; y: number; s: number; i: number }> = ({ x, y, s, i }) => {
  const f = useCurrentFrame();
  const be = i === 10;
  const nu = [1, 3, 5, 7, 9, 10].includes(i);
  const ao = ["#EDE6D6", "#3E5A8A", "#6A4A34", "#C9A6B8", "#4A4A56", "#7A9A7A", "#EDE6D6", "#8A5A7A", "#5A6A4A", "#C8B070", "#E8788A"][i];
  const k = be ? 0.72 : 1;
  const vay = Math.sin(f / 7) * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      <ellipse cx={0} cy={-70} rx={78} ry={100} fill="#FFF0B8" opacity={0.28} />
      <path d={nu ? "M-26 0 L-22 -70 L22 -70 L26 0Z" : "M-22 0 L-18 -66 L18 -66 L22 0 L4 0 L0 -50 L-4 0Z"} fill={nu ? "#22202A" : "#34303A"} stroke={LINE} strokeWidth={3.5} />
      <path d="M-25 -58 L-22 -116 Q0 -126 22 -116 L25 -58Z" fill={ao} stroke={LINE} strokeWidth={3.5} />
      <path d="M-22 -112 L-34 -66" stroke={ao} strokeWidth={12} strokeLinecap="round" />
      <g transform={`rotate(${be ? -140 + vay : 0} 22 -112)`}><path d="M22 -112 L34 -66" stroke={ao} strokeWidth={12} strokeLinecap="round" /><circle cx={35} cy={-62} r={6} fill="#EBC6A4" stroke={LINE} strokeWidth={2} /></g>
      {nu && <rect x={-25} y={-66} width={50} height={10} fill={be ? "#FFF" : "#3E8A6A"} stroke={LINE} strokeWidth={2.5} />}
      <g transform="translate(0 -146) rotate(-4)">
        <circle r={27} fill="#EBC6A4" stroke={LINE} strokeWidth={3.5} />
        {nu ? <path d="M-28 -2 Q-28 -32 0 -32 Q28 -32 28 -2 Q14 -20 0 -19 Q-14 -20 -28 -2Z" fill={be ? "#2A1C18" : i === 7 ? "#EDEDE8" : "#241C22"} stroke={LINE} strokeWidth={3} /> : <path d="M-28 -4 Q-26 -33 0 -33 Q26 -33 28 -4 Q10 -16 -28 -4Z" fill={i % 4 === 0 ? "#D8D4CC" : "#241C22"} stroke={LINE} strokeWidth={3} />}
        {be && <g fill="#2A1C18" stroke={LINE} strokeWidth={2.5}><circle cx={-29} cy={-10} r={10} /><circle cx={29} cy={-10} r={10} /></g>}
        <circle cx={-9} cy={-3} r={3} fill={LINE} /><circle cx={9} cy={-3} r={3} fill={LINE} />
        <path d="M-7 10 Q0 15 7 10" stroke={LINE} strokeWidth={2.5} fill="none" />
      </g>
    </g>
  );
};

/* ---------- MẶT CẮT HỒ: thuyền trên, nước sâu, xóm Bến dưới đáy ---------- */
const TEN = ["Bùi Văn Khoang", "Bùi Thị Ún", "Đinh Văn Sòi", "Quách Thị Lịm", "Hà Văn Ngợi", "Bùi Thị Nhì", "Xa Văn Tểnh", "Đinh Thị Thoan", "Quách Văn Rộng", "Hà Thị Dậu", "Cái Bông, bốn tuổi"];

const MatCat: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = useUid();
  const trong = has("trong") || has("nguoi") || has("noi") || has("xom");
  const mo = has("trong") ? interpolate(f, [8, 100], [0, 1], clamp) : trong ? 1 : 0;
  const n = Number((variant ?? "").match(/(?:^|\s)n(\d+)/)?.[1] ?? 0);
  // đèn thứ n sáng đúng tiếng gõ của cảnh ấy (tiếng gõ đặt sau câu gọi tên, GO_TEN giây)
  const goTen = Math.round(GO_TEN[n - 1] * 30) || 0;
  const sangDen = (k: number) => { const th = THU_TU.indexOf(k) + 1; return has("du") || th < n || (th === n && f >= goTen); };
  const mot = has("mot");
  const toi = 0.8 * (1 - mo);
  const noi = has("noi");
  return (
    <g transform={has("gan") ? "translate(-640 -1726) scale(1.9)" : undefined}>
      <defs>
        <linearGradient id={`${id}toi`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E4468" /><stop offset="40%" stopColor="#0A2038" /><stop offset="100%" stopColor="#030A14" /></linearGradient>
        <linearGradient id={`${id}tr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A8A96" /><stop offset="45%" stopColor="#5CB0A4" /><stop offset="80%" stopColor="#E0D088" /><stop offset="100%" stopColor="#C89C58" /></linearGradient>
      </defs>
      <CanhHo gio="dem" yH={400} yD={460} />
      <rect y={404} width={W} height={H - 404} fill={`url(#${id}toi)`} />
      <rect y={404} width={W} height={H - 404} fill={`url(#${id}tr)`} opacity={mo} />
      {/* tia sáng xiên */}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${120 + i * 210} 410 l70 0 L${20 + i * 220 + Math.sin(f / 40 + i) * 20} 1700 l-190 0Z`} fill="#E6FFF0" opacity={(0.04 + 0.09 * mo) * (0.7 + 0.3 * Math.sin(f / 22 + i * 2))} />)}
      {/* đáy hồ: đồi thoải, đường đất */}
      <path d="M0 1470 Q260 1380 520 1430 Q820 1370 1080 1450 L1080 1920 L0 1920Z" fill={mo ? "#8A9A58" : "#0E2230"} />
      <path d="M0 1470 Q260 1380 520 1430 Q820 1370 1080 1450 L1080 1920 L0 1920Z" fill="#04101C" opacity={toi * 0.85} />
      <path d="M500 1920 Q470 1760 520 1720 Q760 1700 740 1590 Q700 1520 540 1520 Q430 1500 470 1440" stroke={mo ? "#D8B478" : "#1A3444"} strokeWidth={44} fill="none" strokeLinecap="round" opacity={mo ? 0.4 + 0.6 * mo : 0.5} />
      <CayDa x={905} y={1800} s={0.82} toi={toi} lay={1.6} />
      {XOM.map(([x, y, s], k) => <NhaSanBen key={k} x={x} y={y} s={s} i={k} toi={toi} den={(mo > 0.6 && !noi) || sangDen(k) || (mot && k === 5)} />)}
      {/* giàn bầu, giếng, đống rơm khi hồ đã trong */}
      <g opacity={0.12 + 0.88 * mo}>
        <g transform="translate(560 1735)"><path d="M-60 0 V-70 M60 0 V-70 M-74 -70 H74" stroke="#7A5A30" strokeWidth={7} />{[-50, -18, 14, 46].map((d, i) => <g key={i}><ellipse cx={d} cy={-76} rx={26} ry={14} fill="#5E9A4A" stroke={LINE} strokeWidth={3} /><path d={`M${d} -66 q-8 16 0 34 q10 -16 0 -34Z`} fill="#B8D88A" stroke={LINE} strokeWidth={2.5} /></g>)}</g>
        <g transform="translate(90 1850)"><ellipse cx={0} cy={0} rx={50} ry={20} fill="#8A8A80" stroke={LINE} strokeWidth={4} /><ellipse cx={0} cy={-8} rx={34} ry={12} fill="#2A4A50" /></g>
      </g>
      {has("nguoi") && XOM.map(([x, y, s], k) => <NguoiXom key={k} x={x + 34 * s} y={y + 14 * s} s={s * 0.86} i={THU_TU.indexOf(k)} />)}
      {/* cá, bọt nước, bụi nước */}
      {[0, 1, 2, 3].map((i) => { const x = ((i * 380 + f * (1.1 + i * 0.3)) % 1400) - 150; return <path key={i} d={`M${x} ${820 + i * 130} q26 -16 52 0 l16 -11 l-3 22 l-13 -11 q-26 16 -52 0Z`} fill={mo > 0.5 ? "#F0B060" : "#1E4258"} opacity={0.8} />; })}
      {Array.from({ length: 26 }).map((_, i) => { const t = ((f * 0.7 + i * 41) % 400) / 400; return <circle key={i} cx={r01(i, 6) * W + Math.sin(f / 16 + i) * 8} cy={1800 - t * 1360} r={2 + r01(i, 7) * 5} fill="none" stroke="#CFEFF0" strokeWidth={2} opacity={0.32 * (1 - t)} />; })}
      {/* đáy thuyền lớn đè lên mặt nước, ánh đèn vàng loang xuống */}
      <path d="M300 430 L780 430 L940 900 L140 900Z" fill="#FFC870" opacity={0.07} />
      <ThuyenHau x={540} y={392} s={0.84} />
      <path d={`M0 ${446} ${Array.from({ length: 14 }).map((_, i) => `q20 ${Math.sin(f / 20 + i) * 8} 40 0 t40 0`).join(" ")}`} stroke="#CFE8F4" strokeWidth={5} fill="none" opacity={0.55} />
      {/* mười một ngọn đèn từ cửa nhà nổi lên quanh thuyền */}
      {noi && XOM.map(([x, , s], k) => {
        const th = THU_TU.indexOf(k);
        const t = interpolate(f, [14 + th * 5, 130 + th * 6], [0, 1], clamp);
        const e = 1 - (1 - t) * (1 - t);
        const tx = 70 + th * 94, ty = 470 + (th % 2) * 40;
        return <DenNoi key={k} x={x + (tx - x) * e + Math.sin(t * 8 + k) * 24 * (1 - t)} y={cuaY(k) + (ty - cuaY(k)) * e} s={s * 0.5 + (0.56 - s * 0.5) * e} i={th} />;
      })}
      {/* tên đã gọi: khắc dần trên nước */}
      {n > 0 && TEN.slice(0, n).map((t, i) => {
        const cur = i === n - 1;
        const o = cur ? interpolate(f, [2, 10], [0, 1], clamp) : 0.62;
        return (
          <text key={i} x={W / 2} y={588 + i * 74 + (cur && i ? 22 : 0)} textAnchor="middle" fontFamily={FONT} fontWeight={cur ? 900 : 700} fontSize={cur ? 72 : 46} fill={cur ? "#FFE2A0" : "#BFD6E2"} stroke="#04101C" strokeWidth={cur ? 14 : 8} paintOrder="stroke" opacity={o}>{t}</text>
        );
      })}
    </g>
  );
};

/* ---------- CHÚA THÁC BỜ hiện hình ----------
 * áo trắng, váy đen cạp thổ cẩm, đai xanh, khăn trắng, vòng bạc (nguồn: cuối stories/canh-hau-thac-bo/loi.md). (x, y) = chân. tay: dung | ha | nang */
export const ChuaThacBo: React.FC<{ x: number; y: number; s?: number; tay?: "dung" | "ha" | "nang" }> = ({ x, y, s = 1, tay = "dung" }) => {
  const f = useCurrentFrame();
  const id = useUid();
  const w = Math.sin(f / 26) * 9;
  const goc = tay === "nang" ? interpolate(f, [4, 60], [0, -112], clamp) : tay === "ha" ? interpolate(f, [4, 46], [-60, -18], clamp) : -6;
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 32) * 5}) scale(${s})`}>
      <defs>
        <radialGradient id={`${id}h`}><stop offset="0%" stopColor="#F4FFFA" stopOpacity={0.95} /><stop offset="36%" stopColor="#A8E4DC" stopOpacity={0.42} /><stop offset="100%" stopColor="#4AA0A8" stopOpacity={0} /></radialGradient>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#DCEAEC" /></linearGradient>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#26242E" /><stop offset="100%" stopColor="#121018" /></linearGradient>
      </defs>
      <ellipse cx={0} cy={-560} rx={560} ry={720} fill={`url(#${id}h)`} style={{ mixBlendMode: "screen" }} />
      <circle cx={0} cy={-868} r={172} fill="none" stroke="#EAFFF6" strokeWidth={5} opacity={0.65} />
      <circle cx={0} cy={-868} r={196} fill="none" stroke="#9ADCD0" strokeWidth={3} opacity={0.5} strokeDasharray="3 15" />
      {/* vòng sóng dưới chân */}
      {[0, 1, 2].map((i) => { const t = ((f + i * 30) % 90) / 90; return <ellipse key={i} cx={0} cy={6} rx={110 + t * 260} ry={(110 + t * 260) * 0.15} fill="none" stroke="#D8FFF4" strokeWidth={5} opacity={0.6 * (1 - t)} />; })}
      {/* khăn voan trắng sau lưng */}
      <path d={`M-70 -900 Q${-190 + w} -560 ${-210 + w * 2} -160 Q${-150 + w} -190 -110 -320 L110 -320 Q${150 - w} -190 ${210 - w * 2} -160 Q${190 - w} -560 70 -900Z`} fill="#EAF8F6" opacity={0.62} stroke="#9AC8C8" strokeWidth={3} />
      {/* váy đen dài, gấu viền xanh */}
      <path d={`M-92 -470 Q-128 -220 ${-150 + w} -6 Q0 26 ${150 + w} -6 Q128 -220 92 -470Z`} fill={`url(#${id}v)`} stroke={LINE} strokeWidth={5} />
      {[-60, -20, 22, 62].map((d, i) => <path key={i} d={`M${d} -420 Q${d * 1.4} -200 ${d * 1.9 + w} -14`} stroke="#3E3A4A" strokeWidth={4} fill="none" />)}
      <path d={`M${-146 + w} -40 Q0 -8 ${146 + w} -40`} stroke="#3FA88A" strokeWidth={12} fill="none" />
      <path d={`M${-143 + w} -62 Q0 -30 ${143 + w} -62`} stroke="#E8D9A0" strokeWidth={4} fill="none" />
      {/* cạp váy thổ cẩm Mường */}
      <path d="M-92 -500 L92 -500 L96 -410 Q0 -396 -96 -410Z" fill="#8A2430" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-80 + i * 22} -455 l10 -20 l10 20 l-10 20Z`} fill={i % 2 ? "#E9C25A" : "#EDEDE4"} stroke="#2A1A20" strokeWidth={2} />)}
      <path d="M-94 -488 H94 M-96 -420 Q0 -408 96 -420" stroke="#3FA88A" strokeWidth={6} fill="none" />
      {/* tay trái buông, cầm đầu dải đai */}
      <path d="M-84 -716 Q-150 -620 -126 -470" stroke={LINE} strokeWidth={62} fill="none" strokeLinecap="round" />
      <path d="M-84 -716 Q-150 -620 -126 -470" stroke="#F2FAFA" strokeWidth={52} fill="none" strokeLinecap="round" />
      <circle cx={-124} cy={-440} r={21} fill="#F4D8BE" stroke={LINE} strokeWidth={4} /><path d="M-148 -468 q24 12 46 -2" stroke="#D8E0E6" strokeWidth={9} fill="none" />
      {/* thân áo trắng, nẹp cổ */}
      <path d="M-92 -730 Q0 -776 92 -730 L104 -492 Q0 -474 -104 -492Z" fill={`url(#${id}a)`} stroke={LINE} strokeWidth={5} />
      <path d="M-30 -752 L0 -650 L30 -752" fill="#F4D8BE" stroke={LINE} strokeWidth={4} /><path d="M-34 -752 L0 -642 L34 -752 M0 -642 V-490" stroke="#BCD6DA" strokeWidth={7} fill="none" />
      <path d="M-40 -742 Q0 -668 40 -742" stroke="#E4EAF0" strokeWidth={13} fill="none" /><path d="M-44 -742 Q0 -654 44 -742" stroke={LINE} strokeWidth={3} fill="none" />
      <path d="M-52 -736 Q0 -628 52 -736" stroke="#DCE4EC" strokeWidth={9} fill="none" />
      {/* đai xanh, hai dải buông, xà tích bạc */}
      <path d="M-104 -528 Q0 -508 104 -528 L104 -486 Q0 -466 -104 -486Z" fill="#2F9A7E" stroke={LINE} strokeWidth={4} />
      {[-18, 22].map((d, i) => <path key={i} d={`M${d - 13} -486 Q${d + w * (i ? -1 : 1)} -340 ${d - 10 + w} -210 l28 0 Q${d + 20 + w} -340 ${d + 14} -486Z`} fill="#37AC8C" stroke={LINE} strokeWidth={3.5} />)}
      {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={72 + Math.sin(i * 0.5) * 8} cy={-476 + i * 17} r={6} fill="#E8EEF4" stroke={LINE} strokeWidth={2} />)}
      {/* tay phải */}
      <g transform={`rotate(${goc} 84 -716)`}>
        <path d="M84 -716 Q150 -620 130 -476" stroke={LINE} strokeWidth={62} fill="none" strokeLinecap="round" />
        <path d="M84 -716 Q150 -620 130 -476" stroke="#F2FAFA" strokeWidth={52} fill="none" strokeLinecap="round" />
        <path d="M104 -468 q26 14 50 0" stroke="#D8E0E6" strokeWidth={9} fill="none" />
        <path d="M112 -458 Q108 -410 124 -396 Q142 -388 152 -412 L150 -458Z" fill="#F4D8BE" stroke={LINE} strokeWidth={4} /><path d="M126 -428 v28 M138 -430 v30" stroke={LINE} strokeWidth={2.5} />
      </g>
      {/* đầu */}
      <rect x={-22} y={-790} width={44} height={56} fill="#EBCBB0" stroke={LINE} strokeWidth={4} />
      <path d="M-74 -900 Q-92 -800 -60 -742 L60 -742 Q92 -800 74 -900Z" fill="#1A1620" />
      <path d="M-62 -886 Q-66 -800 -30 -776 Q0 -758 30 -776 Q66 -800 62 -886 Q50 -950 0 -952 Q-50 -950 -62 -886Z" fill="#F8DFC8" stroke={LINE} strokeWidth={4} />
      <path d="M-64 -872 Q-58 -934 0 -938 Q58 -934 64 -872 Q44 -914 0 -918 Q-44 -914 -64 -872Z" fill="#1A1620" />
      {/* khăn trắng Mường vấn ngang, nút sau */}
      <path d="M-74 -896 Q-82 -984 0 -990 Q82 -984 74 -896 Q40 -934 0 -936 Q-40 -934 -74 -896Z" fill="#FFFFFF" stroke={LINE} strokeWidth={4.5} />
      <path d="M-66 -922 Q0 -966 66 -922 M-54 -950 Q0 -980 54 -950" stroke="#BED4D8" strokeWidth={4} fill="none" />
      <path d="M-70 -906 Q0 -952 70 -906" stroke="#3FA88A" strokeWidth={5} fill="none" />
      <g stroke={LINE} fill="none" strokeLinecap="round">
        <path d="M-42 -880 Q-27 -891 -12 -882 M12 -882 Q27 -891 42 -880" strokeWidth={4} />
        <path d="M-41 -857 Q-27 -868 -13 -857 M13 -857 Q27 -868 41 -857" strokeWidth={4.5} /><path d="M0 -852 Q5 -834 -3 -830" strokeWidth={2.5} />
      </g>
      <ellipse cx={-27} cy={-855} rx={6.5} ry={7} fill={LINE} /><ellipse cx={27} cy={-855} rx={6.5} ry={7} fill={LINE} /><circle cx={-25} cy={-858} r={2.2} fill="#FFF" /><circle cx={29} cy={-858} r={2.2} fill="#FFF" />
      <path d="M-15 -808 Q-7 -815 0 -811 Q7 -815 15 -808 Q0 -796 -15 -808Z" fill="#B8404A" stroke={LINE} strokeWidth={2.5} />
      <circle cx={-40} cy={-826} r={11} fill="#F0A8A0" opacity={0.5} /><circle cx={40} cy={-826} r={11} fill="#F0A8A0" opacity={0.5} />
      {[-1, 1].map((k) => <g key={k}><circle cx={k * 66} cy={-826} r={9} fill="none" stroke="#E8EEF4" strokeWidth={6} /><circle cx={k * 66} cy={-826} r={12} fill="none" stroke={LINE} strokeWidth={2} /></g>)}
    </g>
  );
};

/* ---------- SÀN THUYỀN (nhìn ra mặt hồ) ---------- */
const Boong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = useUid();
  const gio = gioOf(has);
  const dem = gio === "dem";
  const sang = has("trong") || has("den") ? 1 : 0;
  const ks = has("go") ? khungGo("mo") : [];
  const dn = ks.filter((k) => f >= k).length;
  const d = dn ? f - ks[dn - 1] : 99;
  const nay = d < 6 ? (6 - d) * 2 : 0;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#5A3820" : "#A06A3C"} /><stop offset="100%" stopColor={dem ? "#2E1A10" : "#6E4424"} /></linearGradient>
      </defs>
      <CanhHo gio={gio} yH={720} yD={1130} sang={sang} trangX={has("trai") ? 270 : 770} />
      {has("den") && Array.from({ length: 11 }).map((_, i) => { const a = Math.PI * (1.04 + (i / 10) * 0.92); return <DenNoi key={i} x={540 + Math.cos(a) * 520} y={1000 + Math.sin(a) * 170} s={0.62 + 0.3 * (1 + Math.sin(a) + 0.2)} i={i} />; })}
      {has("chua") && <g opacity={interpolate(f, [4, 40], [0, 1], clamp)}><ChuaThacBo x={540} y={1040} s={0.8} /></g>}
      {has("chuaMo") && <g opacity={interpolate(f, [30, 150], [0.95, 0.1], clamp)}><ChuaThacBo x={540} y={1000} s={0.74} /></g>}
      {gio === "rang" && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 360 + f * 0.8) % 1500) - 200} cy={800 + i * 70} rx={340} ry={36} fill="#FFF4E6" opacity={0.3} />)}
      {/* lan can gỗ sơn đỏ */}
      <rect x={0} y={1030} width={W} height={26} fill={dem ? "#7A2A20" : "#A83C2C"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 88 + 12} 1056 q-9 22 0 42 q9 22 0 44 l16 0 q9 -22 0 -44 q-9 -20 0 -42Z`} fill={dem ? "#8A3426" : "#B84A36"} stroke={LINE} strokeWidth={3.5} />)}
      <rect x={0} y={1138} width={W} height={22} fill={dem ? "#5E2018" : "#8A3022"} stroke={LINE} strokeWidth={4} />
      {/* sàn ván hội tụ */}
      <rect x={0} y={1160} width={W} height={760} fill={`url(#${id}v)`} />
      {Array.from({ length: 15 }).map((_, i) => <line key={i} x1={540 + (i - 7) * 92} y1={1160} x2={540 + (i - 7) * 200} y2={1920} stroke="#1A0E08" strokeWidth={4} opacity={0.75} />)}
      {Array.from({ length: 16 }).map((_, i) => <line key={`m${i}`} x1={r01(i, 2) * W} y1={1200 + r01(i, 3) * 660} x2={r01(i, 2) * W + 60} y2={1200 + r01(i, 3) * 660} stroke="#1A0E08" strokeWidth={3} opacity={0.5} />)}
      {/* chiếu hầu cạp đỏ */}
      <g transform={`translate(0 ${-nay})`}>
        <path d="M230 1290 L850 1290 L1000 1720 L80 1720Z" fill={dem ? "#B89A5E" : "#E0C888"} stroke={LINE} strokeWidth={5} />
        <path d="M252 1306 L828 1306 L966 1702 L114 1702Z" fill="none" stroke="#A8302A" strokeWidth={12} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={240 - i * 17} y1={1330 + i * 44} x2={840 + i * 17} y2={1330 + i * 44} stroke="#8A6E3A" strokeWidth={3} opacity={0.5} />)}
        <g transform="translate(540 1500) scale(1 0.5)"><circle r={96} fill="none" stroke="#A8302A" strokeWidth={10} />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} transform={`rotate(${a})`} cx={0} cy={-52} rx={20} ry={38} fill="#C0403A" opacity={0.7} />)}</g>
      </g>
      {/* ban thờ nhỏ bên phải + khay lễ bên trái */}
      {!has("trong2") && !has("thoang") && (
        <g transform={`translate(0 ${-nay * 0.8})`}>
          <path d="M800 1010 L1080 1010 L1080 1260 L790 1260Z" fill="#A8241E" stroke={LINE} strokeWidth={5} />
          <path d="M800 1010 H1080 V1050 Q1010 1084 940 1050 Q870 1084 800 1050Z" fill="#E0B040" stroke={LINE} strokeWidth={4} />
          {[850, 930, 1010].map((x) => <circle key={x} cx={x} cy={1150} r={26} fill="none" stroke="#E0B040" strokeWidth={5} />)}
          <path d="M880 1004 L1000 1004 L984 930 L896 930Z" fill="#3E6A9A" stroke={LINE} strokeWidth={4} /><path d="M890 950 H990" stroke="#E8EEF4" strokeWidth={5} />
          {[-14, 0, 14].map((q, i) => <g key={i}><line x1={940 + q} y1={930} x2={940 + q * 1.5} y2={840} stroke="#B8322C" strokeWidth={5} /><circle cx={940 + q * 1.5} cy={838} r={5} fill="#FF8A3A" /><path d={`M${940 + q * 1.5} 830 q${12 + Math.sin(f / 13 + i) * 10} -50 -4 -110 q-14 -50 8 -110`} stroke="#E8ECF0" strokeWidth={5} fill="none" opacity={0.28} /></g>)}
          {[830, 1046].map((x, i) => <g key={x}><rect x={x - 13} y={924} width={26} height={80} fill="#F4EAD0" stroke={LINE} strokeWidth={3.5} /><path d={`M${x} ${880 + Math.sin(f / 3 + i) * 4} Q${x + 15} 910 ${x} 924 Q${x - 15} 910 ${x} ${880 + Math.sin(f / 3 + i) * 4}Z`} fill="#FFB43A" /><Glow x={x} y={900} r={230 + i} k={dem ? 0.9 : 0.3} /></g>)}
          <g transform="translate(120 1240)"><ellipse cx={0} cy={22} rx={108} ry={26} fill="#8A2A20" stroke={LINE} strokeWidth={4} />{[[-48, -6], [0, -14], [48, -6], [-24, -48], [24, -48], [0, -84]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={29} fill={i % 2 ? "#E8A03A" : "#D8503A"} stroke={LINE} strokeWidth={4} />)}</g>
        </g>
      )}
      {/* vòng sáng dưới ván khi có tiếng gõ */}
      {dn > 0 && d < 12 && [0, 1].map((i) => <ellipse key={i} cx={540} cy={1500} rx={120 + d * 34 + i * 90} ry={(120 + d * 34 + i * 90) * 0.42} fill="none" stroke="#9AF0E0" strokeWidth={14 - d} opacity={(1 - d / 12) * 0.85} />)}
      {/* mái thuyền, cột, đèn lồng: tiền cảnh trên */}
      {[22, 1058].map((x) => <g key={x}><rect x={x - 32} y={120} width={64} height={1080} fill="#8A2A20" stroke={LINE} strokeWidth={5} /><rect x={x - 14} y={120} width={10} height={1080} fill="#C8503A" opacity={0.6} /></g>)}
      <path d={`M0 0 H${W} V128 Q540 196 0 128Z`} fill="#5A2016" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M${i * 60} ${130 + Math.sin((i / 18) * Math.PI) * 32} q30 32 60 0`} fill="#E0B040" stroke={LINE} strokeWidth={3} />)}
      {[190, 890].map((x, i) => (
        <g key={x} transform={`translate(${x} 176) rotate(${Math.sin(f / 24 + i * 2) * 3 + nay * (i ? 1 : -1) * 0.8})`}>
          <line x1={0} y1={-20} x2={0} y2={46} stroke={LINE} strokeWidth={5} />
          <Glow x={0} y={110} r={300 + i} k={dem ? 1 : 0.3} />
          <ellipse cx={0} cy={112} rx={60} ry={70} fill="#E03A28" stroke={LINE} strokeWidth={5} />{[-30, 0, 30].map((q) => <path key={q} d={`M${q * 0.5} 44 Q${q * 2} 112 ${q * 0.5} 180`} stroke="#9A1E16" strokeWidth={4} fill="none" />)}
          <rect x={-26} y={36} width={52} height={14} fill="#E0B040" stroke={LINE} strokeWidth={3} /><rect x={-26} y={176} width={52} height={14} fill="#E0B040" stroke={LINE} strokeWidth={3} />
          {[-14, 0, 14].map((q) => <line key={q} x1={q} y1={190} x2={q} y2={240} stroke="#E0B040" strokeWidth={5} />)}
        </g>
      ))}
      {has("go") && <DemSo bo="mo" y={700} size={360} />}
    </g>
  );
};

/* ---------- VÁN THUYỀN nhìn từ trên xuống: mười một tiếng gõ ---------- */
const VanThuyen: React.FC = () => {
  const f = useCurrentFrame();
  const id = useUid();
  const ks = khungGo("van");
  const n = ks.filter((k) => f >= k).length;
  const d = n ? f - ks[n - 1] : 99;
  const p = Math.max(0, 1 - d / 13);
  const nay = p * 12;
  return (
    <g>
      <defs><radialGradient id={`${id}g`}><stop offset="0%" stopColor="#B8FFF0" stopOpacity={0.9} /><stop offset="50%" stopColor="#4AC8C0" stopOpacity={0.35} /><stop offset="100%" stopColor="#1A6070" stopOpacity={0} /></radialGradient></defs>
      <rect width={W} height={H} fill="#0C3A44" />
      <circle cx={540} cy={1180} r={720} fill={`url(#${id}g)`} opacity={0.25 + p * 0.75} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = i * 122 - 8;
        const gan = Math.max(0, 1 - Math.abs(x + 58 - 540) / 420);
        return (
          <g key={i} transform={`translate(0 ${-nay * gan})`}>
            <rect x={x + 5} y={-20} width={110} height={1960} fill={["#6A4226", "#5C3820", "#744A2A"][i % 3]} stroke="#1A0E08" strokeWidth={4} />
            {[0, 1, 2].map((k) => <path key={k} d={`M${x + 26 + k * 28} -20 Q${x + 16 + k * 30 + r01(i, k) * 18} ${500 + r01(i, k + 3) * 600} ${x + 28 + k * 28} 1940`} stroke="#3E2412" strokeWidth={3} fill="none" opacity={0.7} />)}
            <ellipse cx={x + 60} cy={300 + r01(i, 9) * 1300} rx={14} ry={26} fill="#3A2010" opacity={0.8} />
            {[90, 980, 1800].map((y) => <circle key={y} cx={x + 60} cy={y + r01(i, y) * 40} r={8} fill="#2A2A30" stroke="#8A8A90" strokeWidth={2} />)}
          </g>
        );
      })}
      {/* vòng sóng loang dưới ván */}
      {p > 0 && [0, 1, 2].map((i) => <circle key={i} cx={540} cy={1180} r={90 + d * 30 + i * 100} fill="none" stroke="#C8FFF4" strokeWidth={16 * p + 2} opacity={p * (0.85 - i * 0.22)} />)}
      {/* bụi ván bắn lên */}
      {p > 0 && Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={540 + Math.cos(a) * (120 + d * 20)} cy={1180 + Math.sin(a) * (90 + d * 14)} r={6 * p + 2} fill="#E0C090" opacity={p} />; })}
      {/* mép chiếu, nến, chén nước nảy theo */}
      <path d="M0 1660 Q540 1610 1080 1660 V1920 H0Z" fill="#B89A5E" stroke={LINE} strokeWidth={6} /><path d="M0 1690 Q540 1640 1080 1690" stroke="#A8302A" strokeWidth={16} fill="none" />
      {[[130, 1560], [950, 1560]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y - nay * 2.4}) rotate(${p * (i ? 7 : -7)})`}>
          <ellipse cx={0} cy={44} rx={70} ry={24} fill="#C89A3A" stroke={LINE} strokeWidth={5} /><rect x={-22} y={-76} width={44} height={116} fill="#F6ECD2" stroke={LINE} strokeWidth={4} />
          <path d={`M0 ${-150 + Math.sin(f / 3 + i) * 6} Q22 -100 0 -78 Q-22 -100 0 ${-150 + Math.sin(f / 3 + i) * 6}Z`} fill="#FFB43A" stroke="#E07A20" strokeWidth={3} /><Glow x={0} y={-110} r={340 + i} k={1} />
        </g>
      ))}
      {/* bàn tay, gấu áo người ngồi co lại ở hai mép */}
      <path d="M-20 900 Q110 930 120 1010 Q90 1060 -20 1070Z" fill="#7A5234" stroke={LINE} strokeWidth={5} /><path d="M1100 880 Q980 900 960 990 Q1000 1050 1100 1050Z" fill="#3E5A8A" stroke={LINE} strokeWidth={5} />
      <DemSo bo="van" y={640} size={430} />
    </g>
  );
};

/* ---------- Nhìn từ trên cao: đò một mình giữa hồ, mười hai vòng ---------- */
const TrenCao: React.FC<{ lang?: boolean }> = ({ lang }) => {
  const f = useCurrentFrame() + (lang ? 1000 : 0);
  const id = useUid();
  const ks = khungGo("tren");
  return (
    <g>
      <defs><radialGradient id={`${id}n`} cx="50%" cy="60%" r="75%"><stop offset="0%" stopColor="#1E4A6A" /><stop offset="60%" stopColor="#0C2440" /><stop offset="100%" stopColor="#040C1C" /></radialGradient></defs>
      <rect width={W} height={H} fill={`url(#${id}n)`} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * H} r={1.5 + r01(i, 3) * 2.5} fill="#DCE8FF" opacity={0.2 + 0.4 * Math.abs(Math.sin(f / 30 + i))} />)}
      <g opacity={0.9}><circle cx={240 + Math.sin(f / 30) * 5} cy={1620} r={64} fill="#F0ECCC" opacity={0.75} />{[0, 1, 2].map((i) => <rect key={i} x={170 + Math.sin(f / 16 + i) * 14} y={1600 + i * 24} width={140} height={5} fill="#0C2440" opacity={0.6} />)}</g>
      {/* ánh đèn rất sâu bên dưới */}
      {Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={220 + r01(i, 12) * 640} cy={860 + r01(i, 13) * 640} r={9} fill="#FFD070" opacity={0.34 + 0.12 * Math.sin(f / 20 + i)} />)}
      {ks.map((k, i) => {
        const d = f - k;
        if (d < 0 || d > 46) return null;
        const cx = i === 10 ? 470 : i === 11 ? 610 : 540;
        return <g key={i}>{[0, 1].map((j) => <circle key={j} cx={cx} cy={1160} r={70 + d * 9 - j * 40 > 0 ? 70 + d * 9 - j * 40 : 0} fill="none" stroke={i >= 10 ? "#FFDC90" : "#BDEFF0"} strokeWidth={10 - d / 6} opacity={(1 - d / 46) * 0.9} />)}</g>;
      })}
      {/* đò nhìn từ trên, ông Lường ngồi */}
      <g transform={`translate(540 1160) rotate(${14 + Math.sin(f / 40) * 2})`}>
        <path d="M0 -250 Q96 -130 88 40 Q80 180 0 250 Q-80 180 -88 40 Q-96 -130 0 -250Z" fill="#7A4A28" stroke={LINE} strokeWidth={7} /><path d="M0 -206 Q66 -110 62 36 Q56 150 0 206 Q-56 150 -62 36 Q-66 -110 0 -206Z" fill="#4A2A16" stroke={LINE} strokeWidth={4} />
        {[-90, 20, 120].map((y) => <rect key={y} x={-64} y={y} width={128} height={26} fill="#8A5A34" stroke={LINE} strokeWidth={4} />)}
        <path d="M96 -60 L190 150" stroke="#9A6A3C" strokeWidth={12} strokeLinecap="round" /><ellipse cx={200} cy={176} rx={20} ry={44} transform="rotate(-24 200 176)" fill="#9A6A3C" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={44} rx={50} ry={36} fill="#5A4636" stroke={LINE} strokeWidth={5} /><circle cx={0} cy={34} r={25} fill="#D8D4CC" stroke={LINE} strokeWidth={5} />
        <Glow x={0} y={-130} r={150} k={1} /><circle cx={0} cy={-130} r={13} fill="#FFD070" stroke={LINE} strokeWidth={4} />
      </g>
      {lang ? [0, 1, 2].map((i) => { const t = ((f + i * 40) % 120) / 120; return <g key={i} fill="none" stroke="#FFDC90" strokeWidth={6} opacity={0.75 * (1 - t)}><circle cx={455} cy={1160} r={150 + t * 260} /><circle cx={625} cy={1160} r={150 + t * 260} /></g>; }) : <DemSo bo="tren" y={560} size={400} />}
    </g>
  );
};

/* ---------- HỒ RỘNG ---------- */
const Ho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gio = gioOf(has);
  return (
    <g>
      <CanhHo gio={gio} yH={940} yD={H} />
      {has("thuyen") && <g><ThuyenHau x={has("xa") ? 560 : 540} y={has("xa") ? 1130 : 1290} s={has("xa") ? 0.62 : 1.15} /><path d={has("xa") ? "M330 1190 H800" : "M150 1390 H960"} stroke="#FFC870" strokeWidth={8} opacity={0.35} /></g>}
      {has("do") && <DoNho x={540} y={1560} s={1.06} />}
      {has("hoa") && Array.from({ length: 16 }).map((_, i) => <g key={i} transform={`translate(${130 + r01(i, 4) * 820 + Math.sin(f / 40 + i) * 10} ${1640 + r01(i, 5) * 220})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cx={0} cy={-12} rx={8} ry={13} fill="#FFFFFF" stroke="#8A9AA0" strokeWidth={1.5} />)}<circle r={5} fill="#F0D060" /></g>)}
      {(gio === "rang" || gio === "dong") && [0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={((i * 330 + f * 0.7) % 1600) - 250} cy={930 + i * 60} rx={380} ry={40} fill="#FFFFFF" opacity={0.3} />)}
      {/* tiền cảnh: cành cây, lau bờ đá */}
      {!has("do") && <g><path d="M0 1920 L0 1640 Q120 1660 190 1740 Q300 1780 340 1920Z" fill={gio === "dem" ? "#081424" : "#3A5A40"} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${20 + i * 32} 1760 Q${30 + i * 36 + Math.sin(f / 22 + i) * 10} 1620 ${60 + i * 42} ${1500 + r01(i, 2) * 80}`} stroke={gio === "dem" ? "#0C1C30" : "#4E7A48"} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>}
    </g>
  );
};

/* ---------- NHÀ ÔNG LƯỜNG: buồng cụ Chắt / bàn nước / ban thờ ---------- */
const NhaLuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = useUid();
  const dem = has("dem");
  const tuong = dem ? "#4E5A56" : "#B8CCBC";
  return (
    <g>
      <defs><linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={tuong} /><stop offset="100%" stopColor={dem ? "#2E3836" : "#94AE9E"} /></linearGradient><clipPath id={`${id}c`}><rect x={600} y={420} width={390} height={430} /></clipPath></defs>
      <rect width={W} height={1280} fill={`url(#${id}t)`} />
      <rect y={1010} width={W} height={270} fill={dem ? "#33463E" : "#6E947C"} /><rect y={1002} width={W} height={12} fill={dem ? "#22302A" : "#4E7460"} />
      {/* trần gỗ */}
      <path d="M0 0 H1080 V150 H0Z" fill={dem ? "#3A2618" : "#7A5230"} />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 146} y={0} width={18} height={150} fill={dem ? "#22150C" : "#54361E"} />)}<rect y={146} width={W} height={18} fill={dem ? "#22150C" : "#54361E"} />
      {/* cửa sổ nhìn xuống hồ */}
      <g clipPath={`url(#${id}c)`}><g transform="translate(540 380) scale(0.5)"><CanhHo gio={dem ? "dem" : "ngay"} yH={560} yD={1000} trangX={480} /></g></g>
      <rect x={600} y={420} width={390} height={430} fill="none" stroke="#5A3A20" strokeWidth={24} /><rect x={600} y={420} width={390} height={430} fill="none" stroke={LINE} strokeWidth={4} /><path d="M795 420 V850 M600 630 H990" stroke="#5A3A20" strokeWidth={14} />
      <path d={`M570 400 Q600 620 ${590 + Math.sin(f / 30) * 8} 880 L660 880 Q690 620 700 400Z M1020 400 Q990 620 ${1000 + Math.sin(f / 30 + 1) * 8} 880 L930 880 Q900 620 890 400Z`} fill={dem ? "#7A6A5A" : "#E8D8B8"} stroke={LINE} strokeWidth={4} /><rect x={550} y={384} width={490} height={18} rx={8} fill="#5A3A20" stroke={LINE} strokeWidth={3} />
      {/* ban thờ treo tường bên trái: ảnh cụ ông, bát nước */}
      <g>
        <rect x={70} y={640} width={400} height={30} fill="#7A3A20" stroke={LINE} strokeWidth={5} /><path d="M100 670 L120 750 M440 670 L420 750" stroke="#5A2A16" strokeWidth={16} />
        <rect x={200} y={410} width={140} height={186} fill="#3A2414" stroke={LINE} strokeWidth={4} /><rect x={216} y={426} width={108} height={154} fill="#D8D0BE" /><circle cx={270} cy={488} r={31} fill="#B8AE9C" /><path d="M222 580 Q230 528 270 526 Q310 528 318 580Z" fill="#6A6A70" /><path d="M240 480 Q244 450 270 450 Q298 450 300 480 Q284 464 240 480Z" fill="#4A4448" /><circle cx={259} cy={489} r={3} fill="#2A2428" /><circle cx={281} cy={489} r={3} fill="#2A2428" /><path d="M260 503 Q270 509 280 503" stroke="#2A2428" strokeWidth={3} fill="none" />
        <path d="M372 636 L428 636 L420 590 L380 590Z" fill="#3E6A9A" stroke={LINE} strokeWidth={4} />{[-9, 0, 9].map((q, i) => <g key={i}><line x1={400 + q} y1={590} x2={400 + q * 1.4} y2={536} stroke="#B8322C" strokeWidth={4} /><circle cx={400 + q * 1.4} cy={534} r={4} fill="#FF8A3A" /></g>)}
        <path d="M98 600 L172 600 Q170 636 150 638 L120 638 Q100 636 98 600Z" fill="#F0F2EE" stroke={LINE} strokeWidth={4} /><ellipse cx={135} cy={600} rx={37} ry={9} fill="#9AC8D8" stroke={LINE} strokeWidth={3} />
        {dem && <g><ellipse cx={135} cy={600} rx={37 * ((f % 20) / 20)} ry={9 * ((f % 20) / 20)} fill="none" stroke="#FFF" strokeWidth={2.5} /><Glow x={400} y={560} r={260} k={0.8} /></g>}
        {[84, 460].map((x) => <g key={x}><path d={`M${x} 640 v-46`} stroke="#C8A040" strokeWidth={10} /><circle cx={x} cy={584} r={13} fill={dem ? "#FF7050" : "#D8503A"} stroke={LINE} strokeWidth={3} /></g>)}
      </g>
      {/* lịch, quạt treo */}
      <g transform="translate(508 470)"><rect x={-28} y={0} width={64} height={92} fill="#F4EEE0" stroke={LINE} strokeWidth={4} /><rect x={-28} y={0} width={64} height={24} fill="#C0302A" /><text x={4} y={76} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#C0302A">15</text></g>
      {/* sàn gạch hoa */}
      <rect y={1270} width={W} height={650} fill={dem ? "#4A3A34" : "#C09A7A"} />{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1276 + i * i * 11} y2={1276 + i * i * 11} stroke="#00000030" strokeWidth={4} />)}{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={540 + (i - 6) * 96} y1={1270} x2={540 + (i - 6) * 230} y2={1920} stroke="#00000030" strokeWidth={4} />)}
      {has("giuong") && (
        <g>
          <path d="M30 900 Q130 850 230 900 V1160 H30Z" fill="#7A4A28" stroke={LINE} strokeWidth={5} />{[66, 106, 146, 186].map((x) => <line key={x} x1={x} y1={912} x2={x} y2={1150} stroke="#4A2A14" strokeWidth={7} />)}
          <rect x={20} y={1150} width={690} height={130} fill="#E8DEC8" stroke={LINE} strokeWidth={5} /><path d="M250 1150 Q470 1110 710 1150 V1290 H250Z" fill="#B84A4A" stroke={LINE} strokeWidth={5} />{[320, 420, 520, 620].map((x) => <g key={x}><circle cx={x} cy={1206} r={21} fill="#E8B85A" opacity={0.85} /><circle cx={x} cy={1206} r={8} fill="#B84A4A" /></g>)}
          <rect x={20} y={1280} width={690} height={44} fill="#7A4A28" stroke={LINE} strokeWidth={5} /><rect x={40} y={1324} width={32} height={96} fill="#5A3418" stroke={LINE} strokeWidth={4} /><rect x={660} y={1324} width={32} height={96} fill="#5A3418" stroke={LINE} strokeWidth={4} />
          <ellipse cx={130} cy={1146} rx={94} ry={36} fill="#F4F0E6" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {has("ban") && (
        <g>
          <path d="M620 1360 H1060 L1080 1420 H600Z" fill="#8A5630" stroke={LINE} strokeWidth={5} /><path d="M620 1420 H1060 V1660 H620Z" fill="#6A3E20" stroke={LINE} strokeWidth={5} /><rect x={650} y={1450} width={180} height={170} fill="#7A4A28" stroke={LINE} strokeWidth={4} /><rect x={850} y={1450} width={180} height={170} fill="#7A4A28" stroke={LINE} strokeWidth={4} />
          <g transform="translate(960 1366)"><path d="M-44 0 Q-54 -64 0 -70 Q54 -64 44 0Z" fill="#B8503A" stroke={LINE} strokeWidth={4} /><path d="M44 -44 Q80 -54 84 -20" stroke={LINE} strokeWidth={9} fill="none" /><circle cx={0} cy={-78} r={9} fill="#E0B040" stroke={LINE} strokeWidth={3} /></g>
          <g transform="translate(1030 1372)"><rect x={-26} y={-190} width={52} height={190} rx={10} fill="#3E7AA0" stroke={LINE} strokeWidth={4} /><rect x={-20} y={-216} width={40} height={28} fill="#D8DCE0" stroke={LINE} strokeWidth={4} /></g>
          {[700, 780].map((x) => <g key={x}><path d={`M${x - 24} 1344 H${x + 24} L${x + 16} 1386 H${x - 16}Z`} fill="#F4F4EE" stroke={LINE} strokeWidth={4} /></g>)}
        </g>
      )}
      {/* tủ, nón, dép */}
      <g transform="translate(1010 1010)"><path d="M0 -130 L64 -24 Q0 4 -64 -24Z" fill="#E1C68A" stroke={LINE} strokeWidth={4} /></g>
      {dem && <g><line x1={540} y1={150} x2={540} y2={300} stroke={LINE} strokeWidth={5} /><path d="M500 330 L520 296 H560 L580 330Z" fill="#3A6A5A" stroke={LINE} strokeWidth={4} /><circle cx={540} cy={342} r={19} fill="#FFE8A0" stroke={LINE} strokeWidth={3} /><Glow x={540} y={350} r={760} k={1.1} /><rect width={W} height={H} fill="#0A1024" opacity={0.2} /></g>}
      {!dem && <path d="M610 850 L980 850 L760 1500 L250 1500Z" fill="#FFF6D0" opacity={0.16} />}
    </g>
  );
};

/* ---------- SÂN ĐÊM: thứ gì đựng nước cũng gợn ---------- */
const SanDem: React.FC = () => {
  const f = useCurrentFrame();
  const vong = (x: number, y: number, rx: number, lech: number) => [0, 1].map((i) => { const t = (((f + lech + i * 14) % 28) / 28); return <ellipse key={i} cx={x} cy={y} rx={rx * t} ry={rx * t * 0.28} fill="none" stroke="#E8FBFF" strokeWidth={4} opacity={1 - t * 0.6} />; });
  const rung = Math.sin(f * 1.7) * 2.2;
  return (
    <g>
      <CanhHo gio="dem" yH={640} yD={900} trangX={300} />
      {/* vách nhà, hiên bên phải */}
      <path d="M0 880 H1080 V1920 H0Z" fill="#3A3A40" />{Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} x2={W} y1={890 + i * i * 14} y2={890 + i * i * 14} stroke="#1E1E26" strokeWidth={4} />)}{Array.from({ length: 11 }).map((_, i) => <line key={i} x1={540 + (i - 5) * 110} y1={880} x2={540 + (i - 5) * 280} y2={1920} stroke="#1E1E26" strokeWidth={4} />)}
      <path d="M0 846 H700 V884 H0Z" fill="#4A4A50" stroke={LINE} strokeWidth={4} />{[40, 180, 320, 460, 600].map((x) => <rect key={x} x={x} y={770} width={26} height={110} fill="#54545C" stroke={LINE} strokeWidth={4} />)}<rect x={0} y={756} width={700} height={20} fill="#5E5E66" stroke={LINE} strokeWidth={4} />
      <rect x={720} y={300} width={360} height={700} fill="#54605A" stroke={LINE} strokeWidth={5} /><path d="M640 320 L760 180 H1080 V320Z" fill="#5A2E22" stroke={LINE} strokeWidth={5} /><rect x={800} y={520} width={200} height={480} fill="#E8A850" stroke={LINE} strokeWidth={6} /><path d="M800 520 H900 V1000 H800Z" fill="#6A4226" stroke={LINE} strokeWidth={5} /><Glow x={940} y={760} r={440} k={1} />
      {/* chum lớn */}
      <g transform={`translate(${330 + rung} 1480)`}>
        <ellipse cx={0} cy={180} rx={210} ry={40} fill="#000" opacity={0.35} /><path d="M-150 -190 Q-260 -20 -150 170 Q0 210 150 170 Q260 -20 150 -190Z" fill="#8A4A2C" stroke={LINE} strokeWidth={7} /><path d="M-196 -60 Q0 -20 196 -60 M-206 20 Q0 64 206 20" stroke="#5E2E1A" strokeWidth={7} fill="none" /><path d="M-150 -120 Q-190 -20 -150 70" stroke="#C07A50" strokeWidth={14} fill="none" opacity={0.6} />
        <ellipse cx={0} cy={-190} rx={152} ry={44} fill="#6A3820" stroke={LINE} strokeWidth={6} /><ellipse cx={0} cy={-184} rx={130} ry={34} fill="#2E5A78" /><g transform="translate(0 -184)">{vong(0, 0, 128, 0)}</g>
        <path d="M96 -196 L230 -270" stroke="#7A5A36" strokeWidth={14} strokeLinecap="round" /><path d="M50 -210 Q70 -160 116 -178 L104 -214Z" fill="#5A3A20" stroke={LINE} strokeWidth={4} />
      </g>
      {/* chậu nhôm, ấm, phích, xô */}
      <g transform={`translate(${700 - rung} 1640)`}><path d="M-170 -40 L-130 60 H130 L170 -40Z" fill="#AEB8BE" stroke={LINE} strokeWidth={6} /><ellipse cx={0} cy={-40} rx={170} ry={44} fill="#8A969E" stroke={LINE} strokeWidth={5} /><ellipse cx={0} cy={-36} rx={148} ry={34} fill="#34607A" /><g transform="translate(0 -36)">{vong(0, 0, 146, 9)}</g></g>
      <g transform={`translate(${900 + rung} 1410)`}><path d="M-70 -80 L-54 70 H54 L70 -80Z" fill="#3E6AA0" stroke={LINE} strokeWidth={5} /><ellipse cx={0} cy={-80} rx={70} ry={19} fill="#2E5A78" stroke={LINE} strokeWidth={4} /><path d="M-70 -80 Q0 -200 70 -80" stroke={LINE} strokeWidth={5} fill="none" /><g transform="translate(0 -80)">{vong(0, 0, 66, 18)}</g></g>
      <g transform={`translate(${560 + rung} 1240)`}><rect x={-34} y={-150} width={68} height={160} rx={12} fill="#B8403A" stroke={LINE} strokeWidth={5} /><rect x={-26} y={-182} width={52} height={34} fill="#DCE0E2" stroke={LINE} strokeWidth={4} />{[-110, -70].map((y) => <circle key={y} cx={0} cy={y} r={14} fill="#F0C0B0" />)}</g>
      {/* vạch rung quanh đồ */}
      {[[110, 1380], [560, 1360], [1010, 1560]].map(([x, y], i) => <g key={i} stroke="#BFEFF0" strokeWidth={6} opacity={0.4 + 0.4 * Math.sin(f / 4 + i)} strokeLinecap="round"><path d={`M${x - 14} ${y} l-16 -22 M${x + 6} ${y - 14} l0 -28 M${x + 26} ${y} l16 -22`} /></g>)}
      <path d="M1080 1920 V1500 Q1010 1560 1000 1680 Q960 1790 980 1920Z" fill="#16261E" />{[0, 1, 2].map((i) => <ellipse key={i} cx={1050 - i * 24} cy={1560 + i * 90} rx={64} ry={22} transform={`rotate(${-34 + i * 16} ${1050 - i * 24} ${1560 + i * 90})`} fill="#24402E" stroke={LINE} strokeWidth={3} />)}
    </g>
  );
};

/* ---------- Cây chuối con mọc chân mộ ---------- */
const ChuoiCon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 30 + x) * 2})`}>
      <path d="M-13 0 L-8 -96 H8 L13 0Z" fill="#A8C070" stroke={LINE} strokeWidth={4} />
      {[[-52, 1], [-18, 1], [24, 1], [58, 1]].map(([a], i) => <g key={i} transform={`translate(0 -92) rotate(${a})`}><path d="M0 0 Q-30 -70 0 -142 Q30 -70 0 0Z" fill={i % 2 ? "#6FA848" : "#86BE58"} stroke={LINE} strokeWidth={4} /><path d="M0 0 V-132" stroke="#D0E8A0" strokeWidth={4} /></g>)}
    </g>
  );
};

const NamMo: React.FC<{ x: number; y: number; s?: number; chuoi?: boolean; dem?: boolean; ho?: boolean; huong?: boolean }> = ({ x, y, s = 1, chuoi = true, dem, ho, huong = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {ho ? <g><ellipse cx={0} cy={0} rx={128} ry={40} fill="#140C0A" stroke={LINE} strokeWidth={5} /><path d="M-190 10 Q-150 -50 -110 0Z M110 4 Q160 -60 200 10Z" fill="#6A4430" stroke={LINE} strokeWidth={4} /></g> : (
      <g>
        <path d="M-150 10 Q-130 -96 0 -104 Q130 -96 150 10Z" fill={dem ? "#54402E" : "#9A6E48"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-124 + i * 24} ${-24 - Math.sin((i / 10) * Math.PI) * 62} q4 -22 12 -26`} stroke={dem ? "#4A6A40" : "#6FA04A"} strokeWidth={5} fill="none" />)}
        <path d="M-42 6 V-104 Q0 -142 42 -104 V6Z" fill={dem ? "#8A8C88" : "#CFCCC0"} stroke={LINE} strokeWidth={5} /><path d="M-24 -84 H24 M-24 -62 H24 M-18 -40 H18" stroke="#6A6A66" strokeWidth={5} />
        <path d="M-26 22 H26 L20 -6 H-20Z" fill="#B8603A" stroke={LINE} strokeWidth={4} />{huong && [-7, 0, 7].map((q) => <line key={q} x1={q} y1={-4} x2={q * 1.4} y2={-44} stroke="#C0382E" strokeWidth={4} />)}
        {chuoi && <ChuoiCon x={112} y={14} s={0.8} />}
      </g>
    )}
  </g>
);

/* ---------- ĐỒI NGHĨA ĐỊA nhìn xuống hồ ---------- */
const MO: [number, number, number][] = [[180, 1060, 0.46], [390, 1030, 0.42], [600, 1040, 0.42], [820, 1060, 0.46], [110, 1210, 0.62], [380, 1190, 0.6], [670, 1190, 0.6], [940, 1220, 0.64], [200, 1420, 0.86], [860, 1430, 0.88]];
const Doi: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("xua"), nam = has("nam");
  const gio: Gio = dem ? "dem" : has("chieu") ? "chieu" : "ngay";
  const co = dem ? "#22382C" : gio === "chieu" ? "#7A7044" : "#86AC5C";
  return (
    <g>
      <CanhHo gio={gio} yH={640} yD={1000} trangX={dem ? 820 : 300} />
      <path d="M0 960 Q300 880 560 930 Q840 880 1080 950 V1920 H0Z" fill={co} stroke={LINE} strokeWidth={5} />
      <path d="M0 1290 Q400 1230 1080 1310 V1920 H0Z" fill="#000" opacity={0.08} /><path d="M480 1920 Q440 1600 560 1400 Q620 1200 520 960" stroke={dem ? "#4A3828" : "#C8A070"} strokeWidth={70} fill="none" opacity={0.6} />
      {Array.from({ length: 60 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * W} ${980 + r01(i, 2) * 900} q4 -22 ${8 + Math.sin(f / 20 + i) * 3} -30`} stroke={dem ? "#34543E" : "#5E8A3E"} strokeWidth={5} fill="none" />)}
      {MO.map(([x, y, s], i) => <NamMo key={i} x={x} y={y} s={s} dem={dem} chuoi={!dem} ho={dem && !nam && i % 3 !== 0} huong={!dem} />)}
      <NamMo x={has("giua") ? 540 : 640} y={1640} s={has("giua") ? 1.35 : 1.3} dem={dem} chuoi={!dem} ho={dem && !nam} huong={!dem} />
      {dem && <g>
        {/* khúc thân chuối đã cắt, đèn bão */}
        {[[230, 1800, -8], [300, 1850, 6]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-170} y={-40} width={340} height={80} rx={34} fill="#B8C88A" stroke={LINE} strokeWidth={5} /><ellipse cx={170} cy={0} rx={22} ry={40} fill="#EDF0D0" stroke={LINE} strokeWidth={5} /><ellipse cx={170} cy={0} rx={11} ry={22} fill="none" stroke="#9AA870" strokeWidth={4} />{[-18, 6].map((q) => <path key={q} d={`M-150 ${q} H140`} stroke="#8AA060" strokeWidth={4} />)}</g>)}
        <g transform="translate(850 1800)"><Glow x={0} y={-50} r={520} k={1.3} /><rect x={-30} y={-10} width={60} height={30} fill="#5A6A70" stroke={LINE} strokeWidth={4} /><path d="M-26 -10 Q-34 -70 0 -80 Q34 -70 26 -10Z" fill="#FFE6A0" stroke={LINE} strokeWidth={4} /><path d="M0 -60 Q12 -34 0 -16 Q-12 -34 0 -60Z" fill="#FF9A30" /><path d="M-34 -10 Q-50 -120 0 -124 Q50 -120 34 -10" stroke={LINE} strokeWidth={5} fill="none" /></g>
        {Array.from({ length: 46 }).map((_, i) => { const t = (f * 22 + i * 173) % 2100; return <line key={i} x1={r01(i, 6) * W} y1={t - 100} x2={r01(i, 6) * W - 8} y2={t - 52} stroke="#BFD4E8" strokeWidth={2.5} opacity={0.35} />; })}
      </g>}
      {gio === "ngay" && <g transform={`translate(${((f * 1.2) % 1300) - 100} 420)`}><path d={`M0 0 Q18 ${-18 - Math.sin(f / 5) * 10} 36 0 Q54 ${-18 - Math.sin(f / 5) * 10} 72 0`} stroke="#3A4A4A" strokeWidth={6} fill="none" /></g>}
    </g>
  );
};

/* ---------- XÓM BẾN NGÀY XƯA (hồi tưởng): nhà sàn, sông, người gồng gánh lên đồi ---------- */
const XomXua: React.FC = () => {
  const f = useCurrentFrame();
  const nguoi = (x: number, y: number, s: number, ao: string, do_: "ganh" | "gui" | "tre") => (
    <g transform={`translate(${x} ${y + Math.abs(Math.sin(f / 8 + x)) * -5}) scale(${s})`}>
      <path d="M-16 0 L-11 -60 H11 L16 0" fill="#34303A" stroke={LINE} strokeWidth={4} /><path d="M-22 -54 L-19 -116 Q0 -126 19 -116 L22 -54Z" fill={ao} stroke={LINE} strokeWidth={4} /><circle cx={0} cy={-142} r={23} fill="#DDB08A" stroke={LINE} strokeWidth={4} /><path d="M0 -190 L44 -146 Q0 -134 -44 -146Z" fill="#E1C68A" stroke={LINE} strokeWidth={4} />
      {do_ === "ganh" && <g><path d="M-96 -112 Q0 -132 96 -112" stroke="#B89A5A" strokeWidth={9} fill="none" />{[-90, 90].map((d) => <g key={d}><path d={`M${d} -112 L${d - 24} -44 M${d} -112 L${d + 24} -44`} stroke="#6A5A3A" strokeWidth={3} /><path d={`M${d - 34} -48 H${d + 34} L${d + 24} -10 H${d - 24}Z`} fill="#C99A5B" stroke={LINE} strokeWidth={4} /></g>)}</g>}
      {do_ === "gui" && <path d="M-46 -120 L-22 -116 L-22 -62 L-40 -62Z" fill="#A87A46" stroke={LINE} strokeWidth={4} />}
    </g>
  );
  return (
    <g>
      <CanhHo gio="chieu" yH={560} yD={1120} trangX={720} />
      <path d="M0 1090 Q300 1040 620 1080 Q880 1060 1080 1100 V1920 H0Z" fill="#8A7A4A" stroke={LINE} strokeWidth={5} /><path d="M1080 700 Q900 760 860 940 Q800 1040 700 1084 H1080Z" fill="#6A6A40" stroke={LINE} strokeWidth={5} />
      <path d="M380 1920 Q360 1560 560 1400 Q780 1260 860 1080 Q920 940 1040 830" stroke="#C89C68" strokeWidth={62} fill="none" />
      {/* cọc mốc nước sơn trắng đỏ */}
      {[110, 260].map((x, i) => <g key={x} transform={`translate(${x} ${1100 + i * 10})`}>{[0, 1, 2, 3].map((k) => <rect key={k} x={-11} y={-160 + k * 40} width={22} height={40} fill={k % 2 ? "#E8E0D0" : "#C0403A"} stroke={LINE} strokeWidth={4} />)}</g>)}
      <NhaSanBen x={200} y={1340} s={1.3} i={1} /><NhaSanBen x={500} y={1240} s={0.96} /><NhaSanBen x={740} y={1200} s={0.74} i={3} /><CayDa x={960} y={1420} s={0.98} />
      {nguoi(880, 1080, 0.62, "#4A6A8A", "ganh")}{nguoi(950, 960, 0.5, "#8A5A7A", "gui")}{nguoi(760, 1290, 0.82, "#B08A5A", "ganh")}
      {/* đồ đạc chất ngoài sân */}
      <g transform="translate(150 1560)"><rect x={-90} y={-90} width={180} height={100} fill="#7A4A28" stroke={LINE} strokeWidth={5} /><path d="M-90 -50 H90" stroke={LINE} strokeWidth={4} /><circle cx={0} cy={-50} r={11} fill="#E0B040" stroke={LINE} strokeWidth={3} /><path d="M-60 -90 Q-50 -150 0 -152 Q50 -150 60 -90Z" fill="#A8B0A8" stroke={LINE} strokeWidth={5} /></g>
      {[0, 1, 2].map((i) => <circle key={i} cx={880 + i * 18 + Math.sin(f / 18 + i) * 12} cy={420 - i * 70} r={26 + i * 16} fill="#F0D8C0" opacity={0.18} />)}
    </g>
  );
};

/* ---------- CỬA NHÀ ĐÓNG ---------- */
const CuaDong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1300} fill="#B8A078" /><path d="M0 0 H1080 V230 Q540 290 0 230Z" fill="#5A4426" stroke={LINE} strokeWidth={6} />{Array.from({ length: 28 }).map((_, i) => <path key={i} d={`M${i * 40} 190 l-8 ${90 + r01(i, 3) * 40}`} stroke="#8A6E3C" strokeWidth={9} />)}
      {Array.from({ length: 14 }).map((_, i) => <g key={i}><rect x={i * 80} y={270} width={78} height={1030} fill={["#9A7246", "#8E683E", "#A67C4E"][i % 3]} stroke="#5A3E20" strokeWidth={4} /><path d={`M${i * 80 + 30} 280 Q${i * 80 + 48} 700 ${i * 80 + 26} 1290`} stroke="#6E4C28" strokeWidth={3} fill="none" /></g>)}
      <rect x={330} y={380} width={420} height={920} fill="#4A2E18" stroke={LINE} strokeWidth={7} /><rect x={350} y={400} width={188} height={890} fill="#7E5430" stroke={LINE} strokeWidth={5} /><rect x={542} y={400} width={188} height={890} fill="#7E5430" stroke={LINE} strokeWidth={5} />
      {[350, 542].map((x) => <g key={x}><rect x={x + 26} y={440} width={136} height={360} fill="#6E4626" stroke={LINE} strokeWidth={4} /><rect x={x + 26} y={840} width={136} height={400} fill="#6E4626" stroke={LINE} strokeWidth={4} /></g>)}
      <circle cx={518} cy={850} r={17} fill="none" stroke="#C8A040" strokeWidth={8} /><circle cx={562} cy={850} r={17} fill="none" stroke="#C8A040" strokeWidth={8} /><rect x={536} y={404} width={8} height={884} fill="#FFC860" opacity={0.55 + 0.2 * Math.sin(f / 9)} />
      {/* bậu cửa sổ bên: đèn lồng con cá bằng giấy, dép trẻ con (Bông) */}
      <rect x={810} y={560} width={210} height={250} fill="#3A2818" stroke={LINE} strokeWidth={7} />{[850, 890, 930, 970].map((x) => <rect key={x} x={x} y={560} width={12} height={250} fill="#7E5430" stroke={LINE} strokeWidth={3} />)}<rect x={790} y={806} width={250} height={26} fill="#7E5430" stroke={LINE} strokeWidth={5} />
      <g transform={`translate(912 880) rotate(${Math.sin(f / 26) * 4})`}><line x1={0} y1={-46} x2={0} y2={-10} stroke={LINE} strokeWidth={4} /><LongDenCa s={0.62} /></g>
      <g transform="translate(150 700)"><path d="M0 -60 L70 60 Q0 90 -70 60Z" fill="#E1C68A" stroke={LINE} strokeWidth={5} /></g>
      {[60, 110, 160, 210].map((x, i) => <g key={x} transform={`translate(${x} ${940 + (i % 2) * 14})`}><path d="M0 -30 V0" stroke="#8A6A3A" strokeWidth={5} /><path d="M-20 0 Q-26 80 0 120 Q26 80 20 0Z" fill="#E8B84A" stroke={LINE} strokeWidth={4} /></g>)}
      <path d="M0 1290 H1080 V1920 H0Z" fill="#8E6A44" /><path d="M240 1300 H840 V1360 H240Z" fill="#A8A498" stroke={LINE} strokeWidth={5} /><path d="M190 1360 H890 V1430 H190Z" fill="#98948A" stroke={LINE} strokeWidth={5} />{Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={r01(i, 1) * W} cy={1480 + r01(i, 2) * 420} rx={20} ry={7} fill="#6E4E30" opacity={0.6} />)}
      <path d="M0 270 H300 L0 1300Z" fill="#FFEBC0" opacity={0.14} />
    </g>
  );
};

/* Lồng đèn giấy hình con cá (của cái Bông) */
const LongDenCa: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-110 20 Q-60 -50 20 -46 Q84 -40 96 20 Q84 78 20 84 Q-60 88 -110 20Z" fill="#E8604A" stroke={LINE} strokeWidth={6} /><path d="M-100 20 L-170 -36 Q-146 20 -170 78Z" fill="#F0A040" stroke={LINE} strokeWidth={6} /><path d="M0 -46 Q20 -90 56 -80 L48 -38Z" fill="#F0A040" stroke={LINE} strokeWidth={5} />
    {[-60, -24, 12].map((x) => <path key={x} d={`M${x} -24 Q${x + 26} 18 ${x} 60`} stroke="#FFD890" strokeWidth={6} fill="none" />)}<circle cx={60} cy={6} r={14} fill="#FFF" stroke={LINE} strokeWidth={4} /><circle cx={63} cy={7} r={6} fill={LINE} />
  </g>
);

/* ---------- LỀU VEN HỒ của ông Lường ---------- */
const LeuHo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <CanhHo gio="dem" yH={720} yD={1180} trangX={760} />
      <g transform="translate(730 1010) scale(0.5)"><DoNho x={0} y={0} /></g>
      {/* khung lều: cửa mở rộng nhìn ra hồ */}
      <path d="M0 0 H1080 V210 Q540 270 0 210Z" fill="#3E2E1C" stroke={LINE} strokeWidth={6} />{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${i * 47} 190 l-6 ${70 + r01(i, 1) * 50}`} stroke="#6E5832" strokeWidth={8} />)}
      <path d="M0 200 H210 V1230 H0Z" fill="#5E4428" stroke={LINE} strokeWidth={6} />{[40, 90, 140, 186].map((x) => <line key={x} x1={x} y1={210} x2={x} y2={1226} stroke="#3A2814" strokeWidth={5} />)}<rect x={1010} y={200} width={70} height={1030} fill="#6E5030" stroke={LINE} strokeWidth={6} />
      <path d="M0 1220 H1080 V1920 H0Z" fill="#4A3420" />{Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1230 + i * 74} y2={1230 + i * 74} stroke="#2A1A0E" strokeWidth={5} />)}
      {/* đồ treo: lưới, mái chèo, nón, áo tơi */}
      <g transform="translate(104 420)"><path d="M0 -40 L72 70 Q0 96 -72 70Z" fill="#C8AE74" stroke={LINE} strokeWidth={5} /></g><path d="M40 620 Q110 690 180 620 L170 860 Q110 910 50 860Z" fill="none" stroke="#8A9A90" strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${46 + i * 4} ${660 + i * 50} Q110 ${720 + i * 50} ${176 - i * 3} ${660 + i * 50}`} stroke="#8A9A90" strokeWidth={3} fill="none" />)}
      <path d="M1040 260 V1160" stroke="#9A6A3C" strokeWidth={16} /><ellipse cx={1040} cy={1140} rx={24} ry={80} fill="#9A6A3C" stroke={LINE} strokeWidth={5} />
      {/* ảnh cụ ông cụ bà trên bàn nhỏ, đèn dầu, ấm */}
      <path d="M620 1440 H1060 L1080 1496 H600Z" fill="#7A5230" stroke={LINE} strokeWidth={5} /><path d="M630 1496 H1050 V1700 H630Z" fill="#5E3C20" stroke={LINE} strokeWidth={5} /><path d="M660 1530 H1020 V1660 H660Z" fill="#6E4826" stroke={LINE} strokeWidth={4} />
      <g transform="translate(985 1440)"><rect x={-58} y={-150} width={116} height={150} fill="#3A2414" stroke={LINE} strokeWidth={4} /><rect x={-46} y={-138} width={92} height={126} fill="#DAD2BE" />{[-21, 21].map((x, i) => <g key={x}><circle cx={x} cy={-86} r={17} fill="#BDB29C" /><path d={`M${x - 22} -12 Q${x - 18} -60 ${x} -62 Q${x + 18} -60 ${x + 22} -12Z`} fill={i ? "#7A5A4A" : "#5A5A62"} /></g>)}</g>
      <g transform="translate(870 1446)"><Glow x={0} y={-70} r={560} k={1.15} /><path d="M-30 0 H30 L22 -34 H-22Z" fill="#B88A3E" stroke={LINE} strokeWidth={4} /><path d="M-18 -34 Q-28 -86 0 -100 Q28 -86 18 -34Z" fill="#FFF0C0" stroke={LINE} strokeWidth={4} /><path d={`M0 ${-84 + Math.sin(f / 4) * 3} Q11 -58 0 -42 Q-11 -58 0 ${-84 + Math.sin(f / 4) * 3}Z`} fill="#FF9A30" /></g>
      <g transform="translate(690 1446)"><path d="M-30 -58 H30 L22 0 H-22Z" fill="#E4F2F4" opacity={0.85} stroke={LINE} strokeWidth={5} /><path d="M-27 -40 H27 L21 -4 H-21Z" fill="#7AB4C8" opacity={0.8} /></g>
    </g>
  );
};

/* ================= CẬN CẢNH ================= */
const NenGo: React.FC<{ a?: string; b?: string }> = ({ a = "#5A3820", b = "#2E1A10" }) => {
  const id = useUid();
  return (
    <g><defs><radialGradient id={`${id}`} cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${80 + i * 165} Q300 ${40 + i * 165 + r01(i, 2) * 70} 560 ${90 + i * 165} T1080 ${70 + i * 165}`} stroke="#1A0E08" strokeWidth={5} fill="none" opacity={0.4} />)}</g>
  );
};

/* bát nước trên ban thờ: mỗi tiếng gõ một vòng, đúng mười một vòng */
const BatNuoc: React.FC = () => {
  const f = useCurrentFrame();
  const ks = khungGo("bat");
  return (
    <g>
      <NenGo a="#7A2E20" b="#2A0E0C" />
      <path d="M0 1180 H1080 V1920 H0Z" fill="#8A2A1E" stroke={LINE} strokeWidth={6} /><path d="M0 1180 H1080 V1240 Q940 1300 810 1240 Q680 1300 540 1240 Q400 1300 270 1240 Q140 1300 0 1240Z" fill="#D8A83A" stroke={LINE} strokeWidth={5} />
      {/* khung ảnh mờ, bát hương, nến phía sau */}
      <rect x={90} y={300} width={300} height={400} fill="#3A2014" stroke={LINE} strokeWidth={6} /><rect x={120} y={330} width={240} height={340} fill="#CFC6B2" /><circle cx={240} cy={470} r={66} fill="#ADA28E" /><path d="M140 670 Q150 560 240 554 Q330 560 340 670Z" fill="#5E5E66" /><path d="M176 458 Q180 396 240 394 Q304 396 306 460 Q270 420 176 458Z" fill="#3E383C" />
      <path d="M680 820 H960 L926 640 H714Z" fill="#35608E" stroke={LINE} strokeWidth={6} /><path d="M700 690 H944" stroke="#E8EEF4" strokeWidth={9} />{[-26, 0, 26].map((q, i) => <g key={i}><line x1={820 + q} y1={640} x2={820 + q * 1.6} y2={440} stroke="#B8322C" strokeWidth={9} /><circle cx={820 + q * 1.6} cy={436} r={9} fill="#FF8A3A" /><path d={`M${820 + q * 1.6} 420 q${16 + Math.sin(f / 14 + i) * 14} -70 -6 -160 q-18 -60 10 -150`} stroke="#F0E8E0" strokeWidth={7} fill="none" opacity={0.25} /></g>)}
      <Glow x={820} y={440} r={640} k={1.1} /><path d="M0 820 H1080 V860 H0Z" fill="#5A1A12" opacity={0.6} />
      {/* bát sứ */}
      <ellipse cx={540} cy={1450} rx={330} ry={60} fill="#000" opacity={0.35} />
      <path d="M170 1060 Q180 1400 430 1440 H650 Q900 1400 910 1060Z" fill="#EEF2F0" stroke={LINE} strokeWidth={9} /><path d="M196 1160 Q540 1260 884 1160" stroke="#3A6AA8" strokeWidth={11} fill="none" /><path d="M214 1210 Q540 1310 866 1210" stroke="#3A6AA8" strokeWidth={5} fill="none" />{[330, 540, 750].map((x) => <path key={x} d={`M${x - 50} ${x === 540 ? 1340 : 1310} q25 -50 50 0 q25 -50 50 0 q-50 44 -100 0Z`} fill="none" stroke="#3A6AA8" strokeWidth={6} />)}
      <ellipse cx={540} cy={1060} rx={370} ry={120} fill="#DDE4E4" stroke={LINE} strokeWidth={9} /><ellipse cx={540} cy={1070} rx={334} ry={98} fill="#5E9CB4" /><ellipse cx={640} cy={1046} rx={90} ry={20} fill="#FFD890" opacity={0.4} />
      {ks.map((k, i) => { const d = f - k; if (d < 0 || d > 40) return null; const r = 20 + d * 8; return r < 332 ? <ellipse key={i} cx={540} cy={1070} rx={r} ry={r * 0.293} fill="none" stroke="#F4FFFF" strokeWidth={9 - d / 8} opacity={1 - d / 48} /> : null; })}
      <DemSo bo="bat" y={860} size={250} />
    </g>
  );
};

/* màn hình máy dò cá: mái nhà, cây đa, ô cửa có đèn; "di" = đèn đi về phía thuyền */
const MayDo: React.FC<{ di?: boolean }> = ({ di }) => {
  const f = useCurrentFrame();
  const g = "#5AF08A";
  const nha = (x: number, y: number, s: number, den = false) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={g} strokeWidth={5 / s} fill="none"><path d="M-84 0 V-44 M-30 0 V-44 M30 0 V-44 M84 0 V-44 M-100 -44 H100 V-110 H-100Z M-128 -104 L-70 -186 H70 L128 -104Z" fill="#0A3A22" /><rect x={-20} y={-104} width={40} height={58} fill={den ? "#FFD860" : "#062414"} stroke={den ? "#FFE8A0" : g} /></g>
  );
  const t = di ? interpolate(f, [20, 190], [0, 1], clamp) : 0;
  // đường làng: từ cửa nhà thứ hai ra giữa, rồi lên thẳng dưới thuyền
  const P: [number, number][] = [[650, 1196], [650, 1250], [560, 1262], [505, 1200], [500, 1010], [520, 800]];
  const seg = t * (P.length - 1), i0 = Math.min(P.length - 2, Math.floor(seg)), u = seg - i0;
  const dx = P[i0][0] + (P[i0 + 1][0] - P[i0][0]) * u, dy = P[i0][1] + (P[i0 + 1][1] - P[i0][1]) * u;
  return (
    <g>
      <NenGo a="#3A2A20" b="#120C0A" />
      {/* hai bàn tay cầm máy */}
      <path d="M-20 1500 Q40 1180 130 1080 Q210 1060 200 1160 L190 1440 Q120 1640 -20 1720Z" fill="#E8BE98" stroke={LINE} strokeWidth={7} /><path d="M1100 1500 Q1040 1180 950 1080 Q870 1060 880 1160 L890 1440 Q960 1640 1100 1720Z" fill="#E8BE98" stroke={LINE} strokeWidth={7} />
      <rect x={110} y={420} width={860} height={1080} rx={60} fill="#2E3A44" stroke={LINE} strokeWidth={10} /><rect x={140} y={450} width={800} height={1020} rx={44} fill="#3E4C58" />
      <rect x={180} y={500} width={720} height={800} rx={16} fill="#03160C" stroke="#0A0A0A" strokeWidth={10} />
      <clipPath id="thacBoMayDoClip"><rect x={186} y={506} width={708} height={788} /></clipPath>
      <g clipPath="url(#thacBoMayDoClip)">
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={186} x2={894} y1={580 + i * 84} y2={580 + i * 84} stroke="#12502C" strokeWidth={3} />)}{Array.from({ length: 8 }).map((_, i) => <line key={i} y1={506} y2={1294} x1={260 + i * 90} x2={260 + i * 90} stroke="#12502C" strokeWidth={3} />)}
        <path d={`M186 620 ${Array.from({ length: 18 }).map((_, i) => `q20 ${Math.sin(f / 10 + i) * 6} 40 0`).join(" ")}`} stroke="#8AFFC0" strokeWidth={5} fill="none" />
        <path d="M440 596 Q460 644 520 646 Q590 644 612 594 L580 604 H470Z M480 600 V560 H566 V600" fill="#0A3A22" stroke="#B8FFD8" strokeWidth={5} />
        <path d="M186 1240 Q360 1200 520 1230 Q700 1200 894 1236 V1300 H186Z" fill="#0C4426" stroke={g} strokeWidth={6} />
        {nha(290, 1226, 0.72)}{nha(440, 1218, 0.6)}{nha(650, 1216, 0.86, !di || t < 0.08)}
        <g stroke={g} strokeWidth={6} fill="#0A3A22"><path d="M806 1230 V1120 M830 1230 V1120" /><ellipse cx={818} cy={1060} rx={74} ry={66} /><path d="M762 1080 V1150 M874 1080 V1150" /></g>
        {di && t >= 0.06 && <g><circle cx={dx} cy={dy} r={52} fill="#FFD860" opacity={0.25 + 0.1 * Math.sin(f / 5)} /><circle cx={dx} cy={dy} r={17} fill="#FFE890" />{P.slice(0, i0 + 1).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#FFD860" opacity={0.5} />)}</g>}
        {!di && <circle cx={650} cy={1150} r={70 + Math.sin(f / 6) * 8} fill="#FFD860" opacity={0.22} />}
        <rect x={186} y={506 + ((f * 9) % 800)} width={708} height={16} fill="#9AFFC8" opacity={0.2} />
        <text x={216} y={566} fontFamily={FONT} fontWeight={800} fontSize={38} fill="#8AFFC0">SÂU 48 m</text><text x={866} y={566} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={38} fill={di ? "#FFD860" : "#8AFFC0"}>{di ? "CÓ VẬT ĐI" : "ĐÁY"}</text>
      </g>
      {[270, 400].map((x) => <circle key={x} cx={x} cy={1386} r={38} fill="#26313A" stroke={LINE} strokeWidth={6} />)}<rect x={560} y={1350} width={300} height={70} rx={20} fill="#26313A" stroke={LINE} strokeWidth={6} /><circle cx={620} cy={1385} r={14} fill="#FF5040" opacity={0.6 + 0.4 * Math.sin(f / 5)} />
      <rect width={W} height={H} fill="#2AE07A" opacity={0.05} />
    </g>
  );
};

/* nhẫn cưới đặt vào túi vải */
const NhanCuoi: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [10, 60], [-70, 0], clamp);
  return (
    <g>
      <NenGo a="#8A6440" b="#3E2814" />
      <Glow x={560} y={900} r={820} k={0.9} />
      <path d="M180 1180 Q160 1560 360 1660 H740 Q930 1560 900 1180 Q540 1300 180 1180Z" fill="#7A2E2A" stroke={LINE} strokeWidth={9} /><path d="M180 1180 Q540 1060 900 1180 Q540 1310 180 1180Z" fill="#4A1816" stroke={LINE} strokeWidth={8} />{[260, 420, 660, 820].map((x) => <path key={x} d={`M${x} 1260 Q${x + 10} 1440 ${x + (x < 540 ? 40 : -40)} 1620`} stroke="#5A1E1C" strokeWidth={7} fill="none" />)}
      {[[430, 1180], [520, 1206], [620, 1184], [570, 1160]].map(([x, yy], i) => <g key={i}><ellipse cx={x} cy={yy} rx={46} ry={20} fill="#F0C040" stroke={LINE} strokeWidth={5} /><ellipse cx={x} cy={yy - 2} rx={26} ry={10} fill="none" stroke="#B88418" strokeWidth={4} /></g>)}
      {/* bàn tay người vợ thả nhẫn */}
      <g transform={`translate(0 ${y})`}>
        <path d="M1100 380 Q880 420 760 560 Q660 640 610 760 Q600 830 640 830 Q670 820 700 750 L700 760 Q640 860 660 900 Q700 920 740 850 L770 800 Q760 900 790 910 Q830 900 850 800 Q900 760 940 760 Q1020 800 1100 780Z" fill="#E2B48C" stroke={LINE} strokeWidth={8} /><path d="M1100 300 Q980 340 930 440 L1000 820 H1100Z" fill="#5A4A6A" stroke={LINE} strokeWidth={8} /><path d="M760 640 Q740 680 742 720 M830 660 Q812 700 820 750" stroke={LINE} strokeWidth={4} fill="none" opacity={0.6} />
        <ellipse cx={628} cy={886} rx={48} ry={54} fill="none" stroke={LINE} strokeWidth={26} /><ellipse cx={628} cy={886} rx={48} ry={54} fill="none" stroke="#F6C840" strokeWidth={16} /><path d="M596 850 Q606 836 624 834" stroke="#FFF6C8" strokeWidth={7} fill="none" />
      </g>
      {/* vệt trắng nơi ngón tay từng đeo nhẫn: bàn tay con trai ngửa đỡ túi */}
      <path d="M-20 1500 Q120 1500 220 1600 Q300 1680 420 1720 Q300 1860 120 1920 H-20Z" fill="#C88E62" stroke={LINE} strokeWidth={8} /><path d="M1100 1560 Q960 1560 880 1650 Q780 1730 680 1750 Q780 1880 960 1920 H1100Z" fill="#C88E62" stroke={LINE} strokeWidth={8} />
    </g>
  );
};

/* nén hương: tắt nửa chừng ở mộ / cháy hết ở mũi đò */
const NenHuongCan: React.FC<{ het?: boolean }> = ({ het }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {het ? (
        <g><CanhHo gio="rang" yH={800} yD={1500} trangX={760} /><path d="M0 1500 Q540 1330 1080 1500 V1920 H0Z" fill="#7A4A28" stroke={LINE} strokeWidth={9} /><path d="M0 1580 Q540 1420 1080 1580 M0 1700 Q540 1560 1080 1700" stroke="#4A2A14" strokeWidth={8} fill="none" /></g>
      ) : (
        <g><rect width={W} height={H} fill="#A8C488" /><path d="M0 0 H1080 V760 Q540 660 0 760Z" fill="#CFE4D8" /><path d="M0 720 Q300 620 620 700 Q860 650 1080 730 V1100 H0Z" fill="#7EA65A" stroke={LINE} strokeWidth={5} /><path d="M-20 1560 Q60 1000 480 980 Q940 1000 1100 1560Z" fill="#94683F" stroke={LINE} strokeWidth={8} /><path d="M0 1480 H1080 V1920 H0Z" fill="#7E5A36" />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * W} ${1200 + r01(i, 2) * 640} q6 -40 ${18 + Math.sin(f / 18 + i) * 5} -56`} stroke="#5E8E3E" strokeWidth={8} fill="none" />)}
          <path d="M120 1400 V820 Q250 700 380 820 V1400Z" fill="#CFCCC0" stroke={LINE} strokeWidth={8} /><path d="M170 900 H330 M170 970 H330 M190 1040 H310" stroke="#7A7A74" strokeWidth={10} /><ChuoiCon x={860} y={1500} s={2.5} /></g>
      )}
      <path d="M390 1500 H690 L650 1720 H430Z" fill={het ? "#35608E" : "#B05A34"} stroke={LINE} strokeWidth={9} /><ellipse cx={540} cy={1500} rx={150} ry={34} fill="#B8AE9C" stroke={LINE} strokeWidth={8} />
      {het
        ? [-46, 0, 46].map((q, i) => {
          const x = 540 + q * 1.1, d = `M${x} 1420 C${x - 4} 1300 ${x + 6} 1190 ${x + 22} 1110 C${x + 40} 1030 ${x + 96} 1020 ${x + 104} 1090`;
          return <g key={i}><line x1={540 + q} y1={1500} x2={x} y2={1420} stroke="#C0382E" strokeWidth={16} /><path d={d} stroke={LINE} strokeWidth={25} fill="none" strokeLinecap="round" /><path d={d} stroke="#B9B4AE" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={d} stroke="#E6E2DC" strokeWidth={5} fill="none" strokeDasharray="10 22" /><circle cx={x} cy={1418} r={12} fill="#FF7A30" /><Glow x={x} y={1418} r={150 + i} k={1} /><path d={`M${x + 104} 1080 q${14 + Math.sin(f / 13 + i) * 12} -70 -6 -150`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.35} /></g>;
        })
        : [-46, 0, 46].map((q, i) => <g key={i}><line x1={540 + q} y1={1500} x2={540 + q * 1.5} y2={1140} stroke="#C0382E" strokeWidth={14} /><line x1={540 + q * 1.4} y1={1210} x2={540 + q * 1.5} y2={1130} stroke="#2A2224" strokeWidth={15} /><path d={`M${540 + q * 1.5} 1120 q${18 * Math.sin(f / 12 + i)} -40 0 -80`} stroke="#E8E8E4" strokeWidth={7} fill="none" opacity={Math.max(0, 0.6 - f / 60)} /></g>)}
    </g>
  );
};

/* cốc nước trong tay ông Lường gợn vòng, nhà đóng kín cửa */
const CocNuoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#3E4A46" /><rect x={120} y={200} width={840} height={620} fill="#5A3A20" stroke={LINE} strokeWidth={8} /><rect x={160} y={240} width={370} height={540} fill="#7A5230" stroke={LINE} strokeWidth={6} /><rect x={550} y={240} width={370} height={540} fill="#7A5230" stroke={LINE} strokeWidth={6} />{[200, 590].map((x) => <g key={x}>{[0, 1, 2, 3].map((i) => <rect key={i} x={x} y={290 + i * 116} width={290} height={84} fill="#6A4426" stroke={LINE} strokeWidth={4} />)}</g>)}<rect x={440} y={486} width={200} height={34} rx={10} fill="#A89060" stroke={LINE} strokeWidth={6} />
      <Glow x={820} y={260} r={760} k={1} />
      <path d="M0 1420 H1080 V1920 H0Z" fill="#7A4A28" stroke={LINE} strokeWidth={7} />{[1520, 1640, 1780].map((y) => <path key={y} d={`M0 ${y} Q540 ${y - 24} 1080 ${y + 6}`} stroke="#4A2A14" strokeWidth={5} fill="none" />)}
      <g transform={`translate(${Math.sin(f * 1.9) * 2} 0)`}>
        <path d="M330 900 H750 L700 1430 H380Z" fill="#DDF0F2" opacity={0.5} stroke={LINE} strokeWidth={9} /><path d="M342 1010 H738 L700 1418 H380Z" fill="#6AA8C0" opacity={0.8} /><ellipse cx={540} cy={900} rx={210} ry={44} fill="none" stroke={LINE} strokeWidth={9} /><ellipse cx={540} cy={1010} rx={198} ry={42} fill="#9ACDDC" stroke="#3A6A80" strokeWidth={4} />
        {[0, 1, 2].map((i) => { const t = ((f + i * 12) % 36) / 36; return <ellipse key={i} cx={540} cy={1010} rx={190 * t} ry={40 * t} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={1 - t * 0.6} />; })}
        <path d="M380 930 L412 1380" stroke="#FFF" strokeWidth={13} opacity={0.6} />
        {/* bàn tay già cầm cốc */}
        <path d="M-20 1340 Q160 1180 300 1120 Q380 1096 400 1130 Q396 1160 330 1180 Q420 1180 428 1216 Q420 1246 340 1250 Q424 1256 424 1292 Q414 1322 334 1318 Q404 1330 398 1360 Q380 1386 300 1384 Q160 1440 -20 1620Z" fill="#C08E66" stroke={LINE} strokeWidth={8} /><path d="M-20 1300 Q60 1240 120 1210 L180 1430 Q80 1500 -20 1600Z" fill="#6A5238" stroke={LINE} strokeWidth={8} />{[[230, 1190], [260, 1270], [240, 1340]].map(([x, y]) => <path key={y} d={`M${x} ${y} q24 -8 44 2`} stroke="#7A5232" strokeWidth={5} fill="none" />)}
      </g>
    </g>
  );
};

/* ngọn đèn dừng trước mặt cụ Chắt: bàn tay già chìa ra mép thuyền */
const DenCu: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <CanhHo gio="dem" yH={560} yD={H} sang={1} trangX={250} />
      {[[120, 800], [330, 740], [560, 720], [800, 750], [980, 820]].map(([x, y], i) => <DenNoi key={i} x={x} y={y} s={0.62} i={i} />)}
      <DenNoi x={540} y={1160} s={2.7} i={2} />
      {[0, 1, 2].map((i) => { const t = ((f + i * 34) % 102) / 102; return <ellipse key={i} cx={540} cy={1240} rx={150 + t * 330} ry={(150 + t * 330) * 0.22} fill="none" stroke="#FFEBB8" strokeWidth={6} opacity={0.7 * (1 - t)} />; })}
      <path d="M0 1480 H1080 V1560 H0Z" fill="#8A3426" stroke={LINE} strokeWidth={7} /><path d="M0 1560 H1080 V1920 H0Z" fill="#5A3820" stroke={LINE} strokeWidth={6} /><path d="M0 1500 H1080" stroke="#E0B040" strokeWidth={7} />
      {/* hai bàn tay cụ chụm bên đèn */}
      <g transform={`translate(0 ${Math.sin(f / 24) * 5})`}>{[-1, 1].map((k) => (
        <g key={k} transform={`translate(540 0) scale(${k} 1)`}>
          <path d="M560 1700 Q420 1600 330 1440 Q250 1380 214 1280 Q200 1214 224 1200 Q246 1200 262 1262 Q250 1180 274 1164 Q300 1164 306 1250 Q306 1180 330 1172 Q354 1182 350 1270 Q362 1220 382 1226 Q402 1246 388 1330 Q420 1420 560 1500Z" fill="#DDB592" stroke={LINE} strokeWidth={8} /><path d="M420 1500 Q500 1440 600 1450 V1760 Q480 1720 420 1640Z" fill="#7A5A86" stroke={LINE} strokeWidth={8} />
          {[[300, 1330], [336, 1380]].map(([x, y]) => <path key={y} d={`M${x} ${y} q22 -10 40 4`} stroke="#A87C5A" strokeWidth={5} fill="none" />)}
        </g>
      ))}</g>
    </g>
  );
};

/* khúc thân chuối nằm dưới hố, xẻng đất phủ lên, đèn bão, mưa */
const ThanChuoi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#22301F" />{Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * W} ${r01(i, 2) * H} q8 -46 ${20 + Math.sin(f / 18 + i) * 6} -64`} stroke="#3C5634" strokeWidth={9} fill="none" />)}
      <path d="M90 560 Q300 440 560 470 Q880 440 1000 620 Q1060 1000 980 1300 Q760 1460 480 1430 Q160 1420 90 1200 Q30 860 90 560Z" fill="#5A3C28" stroke={LINE} strokeWidth={9} />
      <path d="M190 650 Q380 560 580 580 Q820 560 900 700 Q950 980 880 1220 Q700 1330 490 1310 Q270 1300 200 1160 Q150 880 190 650Z" fill="#1C100A" stroke={LINE} strokeWidth={8} />
      <g transform="translate(545 950) rotate(-32)">
        <rect x={-330} y={-105} width={660} height={210} rx={90} fill="#B4C684" stroke={LINE} strokeWidth={10} /><path d="M-300 -50 Q0 -74 300 -48 M-310 0 Q0 -14 300 4 M-296 52 Q0 66 300 54" stroke="#86A05C" strokeWidth={9} fill="none" /><path d="M-200 -104 Q-170 0 -206 104" stroke="#7E9656" strokeWidth={10} fill="none" />
        <ellipse cx={322} cy={0} rx={56} ry={106} fill="#F0F3D6" stroke={LINE} strokeWidth={10} />{[0.72, 0.46, 0.2].map((k) => <ellipse key={k} cx={322} cy={0} rx={56 * k} ry={106 * k} fill="none" stroke="#A4B47A" strokeWidth={7} />)}
      </g>
      {/* đất rơi từ xẻng */}
      {Array.from({ length: 24 }).map((_, i) => { const t = ((f * 1.4 + i * 9) % 60) / 60; return <circle key={i} cx={300 + r01(i, 4) * 420 - t * 60} cy={420 + t * (420 + r01(i, 5) * 260)} r={10 + r01(i, 6) * 18} fill={i % 2 ? "#6E4A30" : "#54361F"} opacity={t < 0.94 ? 1 : 0} />; })}
      <path d="M430 1230 Q560 1150 720 1190 Q860 1160 890 1240 Q700 1330 490 1310 Q440 1290 430 1230Z" fill="#6A4630" stroke={LINE} strokeWidth={6} />
      <g transform={`rotate(${Math.sin(f / 10) * 5} 900 100)`}><path d="M980 -40 L690 330" stroke="#9A6A3C" strokeWidth={34} strokeLinecap="round" /><path d="M740 290 L560 330 L520 470 Q640 520 770 400Z" fill="#8A9298" stroke={LINE} strokeWidth={9} /><path d="M560 380 Q640 330 740 360 Q680 450 560 450Z" fill="#6A4630" /></g>
      <Glow x={140} y={1440} r={820} k={1.2} /><g transform="translate(150 1500) scale(1.9)"><rect x={-30} y={-10} width={60} height={30} fill="#5A6A70" stroke={LINE} strokeWidth={4} /><path d="M-26 -10 Q-34 -70 0 -80 Q34 -70 26 -10Z" fill="#FFE6A0" stroke={LINE} strokeWidth={4} /><path d="M0 -60 Q12 -34 0 -16 Q-12 -34 0 -60Z" fill="#FF9A30" /><path d="M-34 -10 Q-50 -120 0 -124 Q50 -120 34 -10" stroke={LINE} strokeWidth={5} fill="none" /></g>
      {Array.from({ length: 46 }).map((_, i) => { const t = (f * 24 + i * 173) % 2100; return <line key={i} x1={r01(i, 6) * W} y1={t - 100} x2={r01(i, 6) * W - 10} y2={t - 44} stroke="#BFD4E8" strokeWidth={3} opacity={0.3} />; })}
    </g>
  );
};

/* cận mặt Chúa Thác Bờ */
const ChuaGan: React.FC = () => {
  const f = useCurrentFrame();
  return <g><CanhHo gio="dem" yH={1000} yD={H} sang={1} trangX={860} />{Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={60 + i * 98} cy={1500 + Math.sin(f / 20 + i) * 12 + (i % 2) * 90} r={14} fill="#FFE08A" opacity={0.55} />)}<ChuaThacBo x={540} y={2250} s={1.85} /></g>;
};

const CLOSEUP_TBO_LIST: Record<string, [string, React.FC]> = {
  thacBoBatNuoc: ["(Thác Bờ) bát nước trên ban thờ gợn đúng mười một vòng, số đếm theo tiếng gõ", BatNuoc],
  thacBoMayDo: ["(Thác Bờ) màn hình máy dò cá: dãy mái nhà, cây đa dưới đáy hồ, một ô cửa có đèn", () => <MayDo />],
  thacBoMayDoDi: ["(Thác Bờ) màn hình máy dò cá: đèn ra khỏi cửa, đi theo đường làng về phía thuyền", () => <MayDo di />],
  thacBoNhan: ["(Thác Bờ) bàn tay người vợ thả nhẫn cưới vào túi vải đựng vàng", NhanCuoi],
  thacBoHuong: ["(Thác Bờ) hương cắm ở mộ tắt đúng nửa nén, cây chuối con ở chân mộ", () => <NenHuongCan />],
  thacBoHuongHet: ["(Thác Bờ) hương ở mũi đò cháy đến tận chân, tàn cong nguyên, rạng sáng", () => <NenHuongCan het />],
  thacBoThanChuoi: ["(Thác Bờ) khúc thân chuối nằm dưới hố, xẻng đất phủ lên, đèn bão, mưa đêm", ThanChuoi],
  thacBoCoc: ["(Thác Bờ) cốc nước trong bàn tay ông già gợn vòng, cửa sau lưng cài then kín", CocNuoc],
  thacBoDenCu: ["(Thác Bờ) ngọn đèn nổi dừng sát mạn thuyền giữa hai bàn tay cụ già", DenCu],
  thacBoChuaGan: ["(Thác Bờ) cận gương mặt Chúa Thác Bờ: khăn trắng, áo trắng, vòng bạc, ánh trăng", ChuaGan],
};
export const CLOSEUP_TBO = Object.keys(CLOSEUP_TBO_LIST);
export const CLOSEUP_TBO_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_TBO_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupTBO: React.FC<{ item: string }> = ({ item }) => { const C = CLOSEUP_TBO_LIST[item]?.[1]; return C ? <C /> : null; };

type TBDef = { label: string; variants?: Record<string, string>; outdoor?: boolean; render: (v?: string) => React.ReactNode };
export const TBO_BACKGROUNDS: Record<string, TBDef> = {
  thacBoBoong: {
    label: "(Thác Bờ) Sàn thuyền gỗ canh hầu giữa hồ: chiếu hầu, ban thờ phải, lan can đỏ, đèn lồng, trăng và đảo đá vôi (đứng trên chiếu y≈1640 size 560; quỳ, ngồi y≈1760)",
    variants: { dem: "đêm trăng (mặc định)", rang: "rạng đông, sương hồng", trai: "trăng bên trái", go: "mười một tiếng gõ, số đếm (nhịp 'mo')", trong: "mặt hồ sáng vàng từ dưới lên", den: "mười một ngọn đèn nổi vòng quanh thuyền", chua: "Chúa Thác Bờ hiện trên mặt nước ngoài lan can", chuaMo: "Chúa mờ dần vào sương", thoang: "bỏ ban thờ, mâm quả" },
    render: (v) => <Boong variant={v} />,
  },
  thacBoVan: { label: "(Thác Bờ) Ván sàn thuyền nhìn từ trên xuống: mười một tiếng gõ từ dưới, số đếm lớn (nhịp 'van')", render: () => <VanThuyen /> },
  thacBoTren: { label: "(Thác Bờ) Đò nhỏ giữa hồ đêm nhìn từ trên cao: mười hai vòng sóng, hai vòng cuối cạnh nhau (nhịp 'tren')", variants: { lang: "không đếm, hai vòng sóng lồng vào nhau" }, render: (v) => <TrenCao lang={v === "lang"} /> },
  thacBoHo: {
    label: "(Thác Bờ) Hồ sông Đà mênh mông, đảo đá vôi dốc đứng, nước phẳng (người trên đò: ngồi sit y≈1560 size 460)",
    variants: { dem: "đêm trăng (mặc định)", ngay: "ngày", rang: "rạng sáng", chieu: "hoàng hôn", dong: "sáng đông, sương xám", thuyen: "thuyền canh hầu mái cong, đèn lồng", xa: "thuyền ở xa, nhỏ", do: "đò nhỏ ở giữa", hoa: "hoa trắng trôi trên nước" },
    render: (v) => <Ho variant={v} />,
  },
  thacBoCat: {
    label: "(Thác Bờ) Mặt cắt hồ: thuyền trên mặt nước, xóm nhà sàn mười một nhà và cây đa dưới đáy sâu (không đặt người)",
    variants: { toi: "nước đen (mặc định)", mot: "một ô cửa có đèn", du: "đủ mười một ô đèn", trong: "nước trong dần tới đáy, xóm cũ nguyên vẹn", xom: "nước đã trong sẵn, xóm cũ nguyên vẹn", nguoi: "mười một người đứng trước cửa, ngước lên", gan: "đi kèm nguoi: lại gần xóm, thấy rõ từng người", noi: "mười một ngọn đèn rời cửa nổi lên quanh thuyền", ...Object.fromEntries(Array.from({ length: 11 }).map((_, i) => [`n${i + 1}`, `gọi tên người thứ ${i + 1}, ô đèn thứ ${i + 1} sáng`])) },
    render: (v) => <MatCat variant={v} />,
  },
  thacBoNha: {
    label: "(Thác Bờ) Nhà trên sườn đồi: ban thờ trái có ảnh cụ ông và bát nước, cửa sổ nhìn xuống hồ (đứng y≈1760; ngồi giường sit x≈0.28 y≈1290 size 470)",
    variants: { ngay: "ngày", dem: "đêm, bóng điện vàng", giuong: "giường gỗ, chăn hoa bên trái", ban: "bàn nước bên phải" },
    render: (v) => <NhaLuong variant={v} />,
  },
  thacBoSan: { label: "(Thác Bờ) Sân nhà đêm trăng: chum, chậu, xô, phích đều gợn vòng nước (không đặt người)", render: () => <SanDem /> },
  thacBoDoi: {
    label: "(Thác Bờ) Đồi nghĩa địa nhìn xuống hồ, mười một nấm mộ, chân nấm nào cũng có cây chuối con (đứng y≈1780; ngồi cạnh mộ lớn sit x≈0.3 y≈1780)",
    variants: { ngay: "nắng (mặc định)", chieu: "hoàng hôn", xua: "hồi tưởng đêm mưa: hố đào sẵn, khúc thân chuối, đèn bão", nam: "đi kèm xua: đủ mười một nấm đã đắp xong", giua: "mộ lớn ở chính giữa" },
    render: (v) => <Doi variant={v} />,
  },
  thacBoXom: { label: "(Thác Bờ) Xóm Bến ngày xưa, chiều: nhà sàn ven sông, cây đa, cọc mốc nước, người gồng gánh lên đồi (đứng y≈1780)", render: () => <XomXua /> },
  thacBoCua: { label: "(Thác Bờ) Cửa nhà gỗ đóng chặt, lồng đèn giấy con cá treo cạnh cửa sổ (đứng trước cửa y≈1700)", render: () => <CuaDong /> },
  thacBoLeu: { label: "(Thác Bờ) Lều ven hồ đêm: bàn gỗ phải có cốc nước, đèn dầu, ảnh hai cụ; đò neo ngoài (ngồi sit x≈0.36 y≈1720)", render: () => <LeuHo /> },
};
