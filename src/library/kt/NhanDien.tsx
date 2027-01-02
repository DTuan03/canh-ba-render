import React from "react";
import { FONT } from "../Overlays";

/* Nhận diện kênh NGĂN KÉO NHÀ MÌNH, chất áp phích như Canh Ba: tên to, một nguồn sáng, cảnh in bóng.
 * Hình chính: ngăn kéo mở, bên trong là cả một ngôi nhà đang sáng đèn. */
type Mau = "man" | "luc";
const MAU: Record<Mau, { troi: [string, string, string]; bong: string; xa: string }> = {
  man: { troi: ["#0E0716", "#35142F", "#6A2A2A"], bong: "#150A17", xa: "#2A1128" },
  luc: { troi: ["#03110F", "#0C3631", "#1F5546"], bong: "#04120F", xa: "#0B2A26" },
};
const Defs: React.FC<{ mau: Mau }> = ({ mau }) => (
  <defs>
    <linearGradient id="nkTroi" x1="0" y1="0" x2="0" y2="1">{MAU[mau].troi.map((c, i) => <stop key={i} offset={[0, 0.5, 1][i]} stopColor={c} />)}</linearGradient>
    <linearGradient id="nkTia" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFE08A" stopOpacity={0.95} /><stop offset="0.35" stopColor="#FFC65A" stopOpacity={0.5} /><stop offset="1" stopColor="#FFC65A" stopOpacity={0} /></linearGradient>
    <radialGradient id="nkQuang"><stop offset="0" stopColor="#FFF1BE" stopOpacity={1} /><stop offset="0.35" stopColor="#FFCB5E" stopOpacity={0.75} /><stop offset="1" stopColor="#FF9A3A" stopOpacity={0} /></radialGradient>
    <linearGradient id="nkGo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A5632F" /><stop offset="0.12" stopColor="#7A431F" /><stop offset="1" stopColor="#3A1C10" /></linearGradient>
    <linearGradient id="nkTrong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6D0" /><stop offset="1" stopColor="#FFBE45" /></linearGradient>
    <radialGradient id="nkNum" cx="0.35" cy="0.3"><stop offset="0" stopColor="#FFF0B8" /><stop offset="0.5" stopColor="#E3A93C" /><stop offset="1" stopColor="#7C4A12" /></radialGradient>
    <linearGradient id="nkChu1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFBEA" /><stop offset="1" stopColor="#FFE094" /></linearGradient>
    <linearGradient id="nkChu2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE08C" /><stop offset="1" stopColor="#E9962F" /></linearGradient>
    <filter id="nkBongChu" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="9" stdDeviation="9" floodColor="#000" floodOpacity="0.6" /></filter>
    <filter id="nkMem" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="13" /></filter>
    <filter id="nkMo" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="16" /></filter>
  </defs>
);
const CuaSo: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 34, h = 40 }) => (
  <g><rect x={x - 9} y={y - 9} width={w + 18} height={h + 18} fill="#FFC453" opacity={0.35} filter="url(#nkMo)" /><rect x={x} y={y} width={w} height={h} fill="#FFE187" /><path d={`M${x + w / 2} ${y} v${h} M${x} ${y + h / 2} h${w}`} stroke="#3A1A14" strokeWidth={4} /></g>
);
/** Nhà mái ngói, cau, dây phơi: gốc (0,0) là giữa chân nhà. */
const Nha: React.FC<{ c: string }> = ({ c }) => (
  <g>
    <g stroke={c} fill="none" strokeLinecap="round"><path d="M-196 0 Q-190 -90 -198 -168" strokeWidth={11} /><g strokeWidth={10}>{[-150, -118, -85, -58, -25, 8, 42].map((a, i) => <path key={i} d={`M-198 -168 q${Math.cos((a * Math.PI) / 180) * 32} ${Math.sin((a * Math.PI) / 180) * 32 - 11} ${Math.cos((a * Math.PI) / 180) * 60} ${Math.sin((a * Math.PI) / 180) * 44 + 10}`} />)}</g></g>
    <g fill={c}><path d="M-128 0 V-112 H112 V0Z" /><path d="M-164 -104 Q-132 -112 -104 -190 H88 Q116 -112 148 -104Z" /><rect x={42} y={-222} width={26} height={44} /><path d="M108 0 V-74 H198 V0Z" /><path d="M100 -68 L122 -112 H190 L214 -68Z" /></g>
    <path d="M55 -230 q-16 -20 2 -38 q18 -18 2 -40" fill="none" stroke="#FFE9B0" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
    <CuaSo x={-98} y={-82} /><CuaSo x={48} y={-82} /><CuaSo x={140} y={-52} w={28} h={28} />
    <rect x={-32} y={-86} width={52} height={86} fill="#FFD268" /><path d="M-6 -86 V0" stroke="#3A1A14" strokeWidth={4} />
    <g fill={c}><circle cx={-4} cy={-52} r={9} /><path d="M-18 0 Q-18 -42 -4 -42 Q10 -42 10 0Z" /></g>
  </g>
);
/** Ngăn kéo mở có nhà bên trong. Gốc (0,0): giữa mép trên mặt ngăn kéo. */
const NganKeo: React.FC<{ mau: Mau }> = ({ mau }) => (
  <g>
    <path d="M-236 -46 L-420 -620 H420 L236 -46Z" fill="url(#nkTia)" filter="url(#nkMem)" />
    <ellipse cx={0} cy={-90} rx={400} ry={270} fill="url(#nkQuang)" />
    <path d="M-222 -62 H222 L286 4 H-286Z" fill="url(#nkTrong)" />
    <g transform="translate(0 -26)"><Nha c={MAU[mau].bong} /></g>
    <path d="M-222 -62 L-286 4 V22 L-268 22 L-208 -62Z M222 -62 L286 4 V22 L268 22 L208 -62Z" fill="#5A2E17" />
    <rect x={-290} y={0} width={580} height={150} rx={10} fill="url(#nkGo)" /><rect x={-290} y={0} width={580} height={9} rx={4} fill="#FFD98A" opacity={0.9} />
    <rect x={-262} y={30} width={524} height={96} rx={6} fill="none" stroke="#2A130A" strokeWidth={5} opacity={0.75} /><path d="M-258 124 H258" stroke="#B87A43" strokeWidth={2.5} opacity={0.6} />
    <g stroke="#2A130A" strokeWidth={3} fill="none" opacity={0.4}><path d="M-240 58 q70 -12 150 0 M80 92 q80 12 160 -2 M-220 98 q50 8 100 0 M110 54 q50 8 110 0" /></g>
    <ellipse cx={0} cy={92} rx={32} ry={12} fill="#000" opacity={0.45} /><circle cx={0} cy={76} r={27} fill="url(#nkNum)" stroke="#2A130A" strokeWidth={4} />
  </g>
);
const Bui: React.FC<{ n: number; cx: number; cy: number; w: number; h: number }> = ({ n, cx, cy, w, h }) => (
  <g fill="#FFE9AE">{[...Array(n)].map((_, i) => { const u = ((i * 0.618) % 1) * 2 - 1, v = (i * 0.379) % 1; return <circle key={i} cx={cx + u * w * (0.35 + v * 0.65)} cy={cy - v * h} r={1.6 + ((i * 7) % 5) * 0.7} opacity={0.85 - v * 0.55} />; })}</g>
);
const Ten: React.FC<{ x: number; y: number; s: number; t: string; g: 1 | 2; gian?: number }> = ({ x, y, s, t, g, gian = 2 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} letterSpacing={gian} fill={`url(#nkChu${g})`} stroke="#24100A" strokeWidth={s * 0.15} strokeLinejoin="round" paintOrder="stroke" filter="url(#nkBongChu)">{t}</text>
);
export const NkAvatar: React.FC<{ mau?: Mau }> = ({ mau = "man" }) => (
  <svg viewBox="0 0 1000 1000" width="100%" height="100%"><Defs mau={mau} /><rect width={1000} height={1000} fill="url(#nkTroi)" />
    <Bui n={46} cx={500} cy={700} w={430} h={640} />
    <g transform="translate(500 756)"><NganKeo mau={mau} /></g>
    <Ten x={500} y={312} s={128} t="NGĂN KÉO" g={1} /><Ten x={500} y={452} s={124} t="NHÀ MÌNH" g={2} /></svg>
);
export const NkBia: React.FC<{ mau?: Mau }> = ({ mau = "man" }) => (
  <svg viewBox="0 0 1640 624" width="100%" height="100%"><Defs mau={mau} /><rect width={1640} height={624} fill="url(#nkTroi)" />
    <g fill={MAU[mau].xa}><rect y={560} width={1640} height={64} />{[...Array(18)].map((_, i) => { const w = 104 + ((i * 37) % 40), h = 46 + ((i * 53) % 74), x = i * 96 - 30; return <path key={i} d={`M${x} 624 V${564 - h} L${x + w / 2} ${532 - h} L${x + w} ${564 - h} V624Z`} />; })}</g>
    <g fill="#FFC45A" opacity={0.7}>{[...Array(18)].map((_, i) => (i % 3 === 1 ? null : <rect key={i} x={i * 96 + 8} y={592 - ((i * 53) % 74)} width={13} height={17} />))}</g>
    <Bui n={60} cx={1110} cy={430} w={420} h={400} />
    <g transform="translate(1118 446) scale(0.84)"><NganKeo mau={mau} /></g>
    <Ten x={580} y={236} s={106} t="NGĂN KÉO" g={1} gian={4} /><Ten x={580} y={354} s={106} t="NHÀ MÌNH" g={2} gian={4} />
    <text x={580} y={420} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontStyle="italic" fontSize={37} fill="#FFF1D6" stroke="#1A0C12" strokeWidth={6} paintOrder="stroke">Mỗi tập, mở một ngăn</text></svg>
);
