import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT } from "../Overlays";
import { N } from "./Nguoi";
import { em, nay } from "./nhip";

/** Bối cảnh và đồ vật chung của kênh kiến thức */
export const S = { stroke: N, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const Cam: React.FC<{ x?: number; y?: number; z?: number; children: React.ReactNode }> = ({ x = 540, y = 860, z = 1, children }) => <g transform={`translate(540 860) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
export const Chu: React.FC<{ x: number; y: number; s: number; c?: string; vien?: string; w?: number; children: React.ReactNode; xoay?: number }> = ({ x, y, s, c = N, vien, w = 900, children, xoay = 0 }) => (
  <text x={x} y={y} transform={xoay ? `rotate(${xoay} ${x} ${y})` : undefined} textAnchor="middle" fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} stroke={vien} strokeWidth={vien ? s * 0.2 : 0} strokeLinejoin="round" paintOrder="stroke fill">{children}</text>
);
/** Nhãn bật ra: bảng màu, chữ to */
export const Nhan: React.FC<{ x: number; y: number; t: string; at: number; bg?: string; c?: string; s?: number; xoay?: number }> = ({ x, y, t, at, bg = "#FFE27A", c = N, s = 54, xoay = 0 }) => {
  const f = useCurrentFrame(); const k = nay(f, at); const w = t.length * s * 0.64 + 60;
  return k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${k})`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={18} fill={bg} {...S} /><Chu x={0} y={s * 0.35} s={s} c={c}>{t}</Chu></g>;
};
export const MinhHoa: React.FC = () => <g><rect x={712} y={70} width={312} height={56} rx={28} fill="#1B1420" opacity={0.55} /><Chu x={868} y={109} s={32} c="#fff" w={700}>Hình minh họa</Chu></g>;
export const No: React.FC<{ x: number; y: number; at: number; r?: number; t?: string; c?: string }> = ({ x, y, at, r = 170, t, c = "#FFE27A" }) => {
  const f = useCurrentFrame(); if (f < at || f > at + 16) return null; const k = nay(f, at - 2, 8);
  const p = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, q = i % 2 ? r * 0.62 : r * (1 + (i % 4 ? 0.12 : 0)); return `${Math.cos(a) * q},${Math.sin(a) * q}`; }).join(" ");
  return <g transform={`translate(${x} ${y}) scale(${k}) rotate(-8)`} opacity={1 - em(f, at + 11, at + 16)}><polygon points={p} fill={c} {...S} />{t && <Chu x={0} y={r * 0.17} s={r * 0.52} c="#D8232A" vien="#fff">{t}</Chu>}</g>;
};
export const Bui: React.FC<{ x: number; y: number; at: number; s?: number }> = ({ x, y, at, s = 1 }) => {
  const f = useCurrentFrame(); const t = (f - at) / 24; if (t < 0 || t > 1) return null;
  return <g opacity={(1 - t) * 0.9} fill="#F3E4CC" stroke="#C9B08C" strokeWidth={5}>{[-1, -0.6, -0.2, 0.2, 0.6, 1].map((k) => <circle key={k} cx={x + k * (90 + t * 170) * s} cy={y - Math.sin((1 - Math.abs(k)) * 2) * 60 * t * s} r={(20 + 26 * (1 - Math.abs(k)) + t * 18) * s} />)}</g>;
};
export const MoHoi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); const t = (f % 40) / 40; return <path transform={`translate(${x} ${y + t * 46}) scale(${s})`} opacity={1 - t} d="M0 -26 Q18 0 0 12 Q-18 0 0 -26Z" fill="#8FD3F5" stroke={N} strokeWidth={5} />; };

/* ---------- Sân ---------- */
const Cay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-16 0 Q-6 -300 10 -560 L36 -560 Q24 -300 22 0Z" fill="#B59A78" {...S} />{[...Array(8)].map((_, i) => <path key={i} d={`M-12 ${-60 - i * 62} q18 10 36 0`} fill="none" stroke="#8D7455" strokeWidth={5} />)}
    <g transform={`translate(22 -560) rotate(${Math.sin(f / 30) * 2.5})`}>{[-165, -140, -110, -70, -35, -10, 15].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 Q110 -46 230 26 Q110 20 0 0Z" fill={Math.abs(a + 75) < 40 ? "#6FAE4E" : "#4F9143"} {...S} strokeWidth={5} />)}</g></g>;
};
export const Tuong: React.FC<{ x: number; w: number; y: number; day: number }> = ({ x, w, y, day }) => (
  <g><rect x={x} y={y} width={w} height={day - y} fill="#D98A5F" {...S} />{[...Array(Math.ceil((day - y) / 52))].map((_, i) => <g key={i}><path d={`M${x} ${y + 52 * (i + 1)} h${w}`} stroke="#B96D45" strokeWidth={5} />{[...Array(Math.ceil(w / 110))].map((_, j) => { const q = x + j * 110 + (i % 2 ? 55 : 0); return q > x && q < x + w && y + 52 * i + 52 <= day ? <path key={j} d={`M${q} ${y + 52 * i} v52`} stroke="#B96D45" strokeWidth={5} /> : null; })}</g>)}<rect x={x - 14} y={y - 34} width={w + 28} height={38} rx={8} fill="#F0D9B8" {...S} /></g>
);
/** sân nhà ông Tư: tường gạch ngăn bên trái, mặt nhà có cửa bên phải. cua 0..1 = mở cửa */
export const San: React.FC<{ cua?: number; dem?: boolean; tuong?: boolean; san?: number }> = ({ cua = 0, dem, tuong = true, san = 1180 }) => (
  <g>
    <rect x={-400} y={-600} width={1900} height={1900} fill={dem ? "#1E2B52" : "#AEE0F2"} />
    {dem ? <g><circle cx={210} cy={330} r={70} fill="#FBF1C7" /><circle cx={240} cy={312} r={60} fill="#1E2B52" />{[[90, 200], [380, 180], [470, 420], [60, 520], [330, 560]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="#FBF1C7" />)}</g>
      : <g fill="#fff" opacity={0.85}><path d="M40 330 q20 -60 80 -40 q40 -60 100 -10 q60 -10 60 50Z" /><path d="M330 190 q16 -44 60 -30 q30 -44 74 -6 q44 -6 44 36Z" /></g>}
    <Cay x={120} y={san} s={1.25} /><Cay x={420} y={san} s={0.9} />
    {tuong && <Tuong x={-300} w={900} y={san - 330} day={san} />}
    <rect x={600} y={260} width={900} height={san - 260} fill={dem ? "#C9A75E" : "#F6D27A"} {...S} /><path d="M560 270 L1500 270 L1500 120 L620 120Z" fill="#C4573A" {...S} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${640 + i * 90} 124 L${600 + i * 90} 266`} stroke="#963C26" strokeWidth={6} />)}
    <rect x={600} y={san - 90} width={900} height={90} fill="#B98F4E" />
    <g transform={`translate(730 ${san})`}><rect x={-14} y={-564} width={308} height={564} fill="#7A4A2C" {...S} /><rect y={-550} width={280} height={550} fill={dem ? "#FFD98A" : "#4B3140"} /><path d={`M0 -550 L${280 * (1 - cua * 0.8)} ${-550 + cua * 26} L${280 * (1 - cua * 0.8)} ${cua * 22} L0 0Z`} fill="#3F9A7C" {...S} /><circle cx={280 * (1 - cua * 0.8) - 28} cy={-270} r={11} fill="#F4C542" {...S} strokeWidth={4} /></g>
    <rect x={-400} y={san} width={1900} height={1300} fill={dem ? "#7C86A8" : "#E3C79B"} /><path d={`M-400 ${san} H1500`} {...S} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-400 ${san + 90 + i * i * 34 + i * 60} H1500`} stroke={dem ? "#646F94" : "#CDAF80"} strokeWidth={5} />)}
    {[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + i * 170} ${san + 4} L${540 + i * 420} 1960`} stroke={dem ? "#646F94" : "#CDAF80"} strokeWidth={5} />)}
  </g>
);
export const Toi: React.FC<{ o?: number }> = ({ o = 0.5 }) => <rect x={-400} y={-400} width={1900} height={2800} fill="#0E1638" opacity={o} />;
export const Chau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-60, -30, 0, 30, 60].map((a) => <path key={a} transform={`translate(0 -110) rotate(${a})`} d="M0 0 Q-44 -90 0 -180 Q44 -90 0 0Z" fill={a % 60 ? "#4F9143" : "#6FAE4E"} {...S} />)}<path d="M-70 -120 H70 L52 0 H-52Z" fill="#C4573A" {...S} /><rect x={-80} y={-136} width={160} height={30} rx={8} fill="#D9714F" {...S} /></g>;
/** thùng rác: đồ bên trong vẽ giữa mép sau và thân trước */
export const Thung: React.FC<{ x: number; y: number; s?: number; lac?: number; children?: React.ReactNode }> = ({ x, y, s = 1, lac = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${lac}) scale(${s})`}><ellipse cx={0} cy={-250} rx={118} ry={26} fill="#24543F" {...S} />{children}<path d="M-118 -250 Q0 -206 118 -250 L96 0 H-96Z" fill="#3E9B6E" {...S} /><path d="M-122 -254 Q0 -204 122 -254 L118 -222 Q0 -176 -118 -222Z" fill="#54B585" {...S} /><path d="M-56 -170 L-46 -28 M0 -160 V-26 M56 -170 L46 -28" stroke="#2C7551" strokeWidth={9} strokeLinecap="round" /></g>
);
export const Keo: React.FC<{ mo: number }> = ({ mo }) => <g>{[1, -1].map((k) => <g key={k} transform={`rotate(${k * mo})`}><path d={`M10 0 L-118 ${k * -4} L-20 ${k * 15}Z`} fill="#DCE3EA" {...S} strokeWidth={5} /><path d={`M0 0 L52 ${k * 20}`} {...S} strokeWidth={13} stroke="#D8232A" /><ellipse cx={76} cy={k * 28} rx={30} ry={20} fill="none" stroke={N} strokeWidth={22} /><ellipse cx={76} cy={k * 28} rx={30} ry={20} fill="none" stroke="#E8453C" strokeWidth={12} /></g>)}<circle r={7} fill={N} /></g>;

/* ---------- Dưa ---------- */
export const Dua: React.FC<{ vo?: number; mat?: "vui" | "so" | "xoay" | "khong" }> = ({ vo = 0, mat = "vui" }) => {
  const f = useCurrentFrame();
  if (vo > 0) return <g>
    <path d={`M${-150 - vo * 60} 104 Q0 ${128 + vo * 14} ${150 + vo * 70} 104 Q0 ${88} ${-150 - vo * 60} 104Z`} fill="#E8404A" opacity={0.75} />
    {[-1, 1].map((k) => <g key={k} transform={`translate(${k * vo * 78} ${vo * 6}) rotate(${k * vo * 24} 0 90)`}><path d={`M0 -88 Q${k * 116} -88 ${k * 116} 0 Q${k * 116} 92 0 92 L${k * -10} 50 L${k * 12} 14 L${k * -10} -22 L${k * 12} -54Z`} fill="#4E9A4A" {...S} /><path d={`M0 -72 Q${k * 92} -70 ${k * 92} 0 Q${k * 92} 74 0 76 L${k * -10} 46 L${k * 12} 14 L${k * -10} -20 L${k * 12} -50Z`} fill="#F0525B" stroke="#F7E6D0" strokeWidth={8} />{[[30, -36], [58, -6], [34, 20], [60, 34], [24, 50]].map(([x, y]) => <ellipse key={x + y} cx={k * x} cy={y} rx={5} ry={9} fill={N} />)}</g>)}
  </g>;
  return <g><ellipse rx={116} ry={90} fill="#5FAE55" {...S} /><path d="M-84 -58 Q-56 0 -84 58 M-40 -82 Q-14 0 -40 82 M40 -82 Q14 0 40 82 M84 -58 Q56 0 84 58" fill="none" stroke="#2F7238" strokeWidth={15} strokeLinecap="round" />
    {mat !== "khong" && <g>{[-34, 34].map((x) => mat === "xoay" ? <path key={x} transform={`translate(${x} 4) rotate(${f * 14})`} d="M0 0 q8 -6 10 4 q-2 14 -16 10 q-14 -10 -4 -24 q16 -12 28 4" fill="none" stroke={N} strokeWidth={6} /> : <g key={x}><ellipse cx={x} cy={4} rx={18} ry={mat === "so" ? 24 : 18} fill="#fff" {...S} strokeWidth={5} /><circle cx={x} cy={mat === "so" ? 12 : 5} r={7} fill={N} /></g>)}<path d={mat === "vui" ? "M-20 36 Q0 56 20 36" : mat === "so" ? "M-20 48 q10 -12 20 0 q10 12 20 0" : "M-18 44 Q0 34 18 44"} fill="none" {...S} strokeWidth={6} /></g>}</g>;
};

/* ---------- Mũ lật ngửa, nhìn vào trong ---------- */
/** tâm = giữa miệng mũ. xop = có lớp xốp; vai 0..1 = vải lót bị lật lên; meo = con mèo nằm trong */
export const MuNgua: React.FC<{ mau?: string; xop?: boolean; vai?: number; khau?: boolean; children?: React.ReactNode; nong?: number }> = ({ mau = "#E0342B", xop = true, vai = 0, khau, children, nong = 70 }) => (
  <g>
    <path d="M-214 0 Q-300 90 -190 210" fill="none" stroke={N} strokeWidth={24} strokeLinecap="round" /><path d="M-214 0 Q-300 90 -190 210" fill="none" stroke="#3B4252" strokeWidth={13} strokeLinecap="round" />
    <ellipse rx={226} ry={nong} fill={mau} {...S} />
    <ellipse cy={3} rx={204} ry={nong * 0.86} fill={xop ? "#F8F6F0" : "#A9C4DE"} {...S} strokeWidth={5} />
    {xop ? <g fill="#DAD6CC">{[...Array(34)].map((_, i) => { const a = i * 0.185, q = 0.86 + (i % 3) * 0.045; return <circle key={i} cx={Math.cos(a) * 200 * q} cy={3 + Math.sin(a) * nong * 0.83 * q} r={4} />; })}</g> : <path d={`M-150 ${nong * 0.3} Q0 ${nong * 0.75} 150 ${nong * 0.3} M-110 ${nong * 0.05} Q0 ${nong * 0.35} 110 ${nong * 0.05}`} fill="none" stroke="#D5E4F1" strokeWidth={7} strokeLinecap="round" />}
    {!children && <ellipse cy={6} rx={xop ? 150 : 190} ry={nong * (xop ? 0.6 : 0.78)} fill={xop ? "#CFC9BC" : "none"} stroke={xop ? "#A8A192" : "none"} strokeWidth={4} />}
    {vai < 1 && !children && <path d={`M-168 8 Q-168 ${-nong * 0.7} 0 ${-nong * 0.72} Q168 ${-nong * 0.7} 168 8 Q168 ${nong * 0.78 - vai * (nong * 1.5 + 190)} 0 ${nong * 0.8 - vai * (nong * 1.5 + 250)} Q-168 ${nong * 0.78 - vai * (nong * 1.5 + 190)} -168 8Z`} fill="#4A5570" {...S} strokeWidth={5} />}
    {children}
    <path d={`M-226 4 Q-216 ${nong * 1.02} 0 ${nong * 1.04} Q216 ${nong * 1.02} 226 4 Q226 236 0 240 Q-226 236 -226 4Z`} fill={mau} {...S} /><path d="M-176 90 Q-160 176 -84 202" fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.8} />
    <path d={`M-226 4 Q-216 ${nong * 1.02} 0 ${nong * 1.04} Q216 ${nong * 1.02} 226 4 L226 24 Q214 ${nong * 1.3} 0 ${nong * 1.33} Q-214 ${nong * 1.3} -226 24Z`} fill="#33303F" {...S} strokeWidth={5} />
    <path d="M214 10 Q296 90 220 226" fill="none" stroke={N} strokeWidth={24} strokeLinecap="round" /><path d="M214 10 Q296 90 220 226" fill="none" stroke="#3B4252" strokeWidth={13} strokeLinecap="round" />
    {khau && <g stroke="#FF5FA8" strokeWidth={8} strokeLinecap="round"><path d="M240 84 l42 14 M238 104 l44 14 M236 124 l42 14" /><path d="M280 96 q30 -4 34 24" fill="none" strokeWidth={5} /></g>}
  </g>
);

/* ---------- Chợ, đường, xe ---------- */
export const KhachCho: React.FC<{ x: number; y: number; s?: number; ao: string; ngac?: boolean; flip?: boolean }> = ({ x, y, s = 1, ao, ngac, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M-80 0 Q-90 -190 0 -200 Q90 -190 80 0Z" fill={ao} {...S} /><circle cy={-250} r={66} fill="#EFC6A0" {...S} /><circle cx={4} cy={-244} r={ngac ? 10 : 6} fill={N} /><circle cx={42} cy={-244} r={ngac ? 10 : 6} fill={N} />{ngac ? <ellipse cx={24} cy={-212} rx={9} ry={12} fill="#6B1F2B" /> : <path d="M10 -216 q14 10 28 0" fill="none" {...S} strokeWidth={5} />}<path d="M-118 -270 L0 -366 L118 -270 Q0 -240 -118 -270Z" fill="#EBD49A" {...S} /><path d="M-80 -276 L0 -350 L80 -276" fill="none" stroke="#C9AC68" strokeWidth={5} /></g>;
export const Cho: React.FC<{ troi?: number; ngac?: boolean }> = ({ troi = 0, ngac }) => {
  const o = (((-troi % 1040) + 1040) % 1040) - 1040;
  return <g><rect x={-400} y={-600} width={1900} height={1800} fill="#BFE6EE" /><rect x={-400} y={430} width={1900} height={760} fill="#E9CFA6" />
    {[0, 1, 2].map((q) => <g key={q} transform={`translate(${o + q * 1040} 0)`}>
      {[["#E0574B", "#4C8F6A", 0], ["#3E8FC4", "#B7683F", 520]].map(([a, b, x], i) => <g key={i} transform={`translate(${x} 0)`}>
        <KhachCho x={260} y={1010} ao={b as string} ngac={ngac} flip={i === 1} s={1.05} />
        <path d="M40 560 V1180 M480 560 V1180" stroke={N} strokeWidth={22} /><path d="M40 560 V1180 M480 560 V1180" stroke="#A87B4F" strokeWidth={11} />
        <path d="M10 420 H510 L540 560 H-20Z" fill={a as string} {...S} />{[0, 2, 4].map((k) => <path key={k} d={`M${10 + (k + 0.5) * 100} 420 h100 l12 140 h-100Z`} fill="#FFF4E0" opacity={0.9} />)}<path d="M-20 560 q28 40 56 0 q28 40 56 0 q28 40 56 0 q28 40 56 0 q28 40 56 0 q28 40 56 0 q28 40 56 0 q28 40 56 0 q28 40 56 0 q28 40 56 0" fill={a as string} {...S} strokeWidth={5} />
        {i === 0 ? [...Array(7)].map((_, k) => <circle key={k} cx={90 + k * 57} cy={962 - (k % 2) * 34} r={37} fill={k % 3 ? "#EE7B3A" : "#E0342B"} {...S} strokeWidth={5} />) : [...Array(6)].map((_, k) => <path key={k} d={`M${90 + k * 64} 990 q-46 -70 -6 -120 q14 26 22 0 q48 44 6 120Z`} fill={k % 2 ? "#6FAE4E" : "#4F9143"} {...S} strokeWidth={5} />)}
        <path d="M24 980 H496 L476 1184 H44Z" fill="#B98657" {...S} /><path d="M34 1050 H486 M40 1118 H480" stroke="#8D6138" strokeWidth={6} />
      </g>)}</g>)}
    <rect x={-400} y={1184} width={1900} height={1200} fill="#C9B79C" /><path d="M-400 1184 H1500" {...S} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <ellipse key={i} cx={((i * 260 - troi) % 2080 + 2080) % 2080 - 300} cy={1300 + (i % 3) * 130} rx={54} ry={9} fill="#B09D80" />)}</g>;
};
export const Mua: React.FC = () => { const f = useCurrentFrame(); return <g stroke="#D7ECFA" strokeWidth={6} strokeLinecap="round" opacity={0.6}>{[...Array(46)].map((_, i) => { const x = (i * 197) % 1300 - 60, y = ((i * 331 + f * 62) % 2100) - 100; return <path key={i} d={`M${x} ${y} l-20 74`} />; })}</g>; };
/** đường phố, vỉa hè phía sau (mép y=1120), lòng đường phía trước */
export const Duong: React.FC<{ troi?: number; mua?: boolean }> = ({ troi = 0, mua }) => {
  const o = ((-troi % 900) + 900) % 900 - 900;
  return <g><rect x={-400} y={-600} width={1900} height={1800} fill={mua ? "#7E93AE" : "#AEE0F2"} />
    {[0, 1, 2, 3].map((q) => <g key={q} transform={`translate(${o + q * 900} 0)`}>{[["#D9B36A", 0, 300], ["#8FB59A", 320, 250], ["#D08F78", 590, 290]].map(([c, x, w], i) => <g key={i}><rect x={x as number} y={300 + i * 70} width={w as number} height={740 - i * 70} fill={c as string} {...S} /><rect x={(x as number) + 40} y={420 + i * 60} width={80} height={110} fill={mua ? "#FFE29A" : "#7FB4C9"} {...S} strokeWidth={5} /><rect x={(x as number) + (w as number) - 120} y={420 + i * 60} width={80} height={110} fill="#5F7F96" {...S} strokeWidth={5} /><rect x={(x as number) + 40} y={790} width={(w as number) - 80} height={250} fill="#6B4C5A" {...S} strokeWidth={5} /></g>)}</g>)}
    <rect x={-400} y={1036} width={1900} height={100} fill="#C9C3BB" {...S} /><rect x={-400} y={1130} width={1900} height={46} fill="#A39C95" {...S} />
    <rect x={-400} y={1176} width={1900} height={1200} fill={mua ? "#4D5668" : "#6B7280"} />
    {[...Array(9)].map((_, i) => <rect key={i} x={(((i * 260 - troi) % 2340) + 2340) % 2340 - 400} y={1420} width={150} height={18} rx={6} fill="#E8E3D8" opacity={0.75} />)}</g>;
};
/** xe máy số, quay sang phải; gốc = giữa hai bánh, mặt đất */
export const Xe: React.FC<{ x: number; y: number; s?: number; mau?: string; xoay?: number; flip?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, mau = "#2F6FB5", xoay = 0, flip, children }) => {
  const f = useCurrentFrame();
  const Banh = (cx: number) => <g transform={`translate(${cx} -78)`}><circle r={76} fill={N} /><circle r={52} fill="#C9CED6" /><g transform={`rotate(${f * 24})`} stroke="#6B7280" strokeWidth={6}>{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M-50 0 H50" />)}</g><circle r={14} fill={N} /></g>;
  return <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${flip ? -s : s} ${s})`}>
    {Banh(-170)}{Banh(190)}
    <path d="M190 -78 L140 -330 L108 -372" fill="none" {...S} strokeWidth={24} /><path d="M190 -78 L140 -330 L108 -372" fill="none" stroke="#9AA3B0" strokeWidth={12} />
    {children}
    <path d="M-250 -196 Q-230 -262 -120 -262 L30 -256 Q48 -220 10 -200 L-90 -170 L-230 -166Z" fill={mau} {...S} /><path d="M-206 -262 Q-120 -300 34 -268 L30 -244 H-196Z" fill="#3A3140" {...S} />
    <path d="M66 -120 L-60 -120 L-40 -180 L40 -190 L92 -330 Q150 -346 160 -300 L136 -130Z" fill={mau} {...S} /><path d="M110 -290 L84 -170" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} />
    <circle cx={150} cy={-330} r={34} fill="#FFF2B8" {...S} /><path d="M-60 -96 H90" {...S} strokeWidth={20} /><path d="M-250 -110 L-120 -110" {...S} strokeWidth={24} /><path d="M-250 -110 L-120 -110" stroke="#C9CED6" strokeWidth={12} strokeLinecap="round" />
  </g>;
};
