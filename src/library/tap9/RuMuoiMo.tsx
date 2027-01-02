import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chun, clamp, DA_THUY, H, LN, P, Quang, r01, useHas, useUid, VANG, W } from "./RuMuoiChung";

/* GIẤC MƠ CÁI DỐC tập "Rủ đủ mười người": sườn dốc rừng xanh thẫm, Thùy cõng người lên, người áo xanh đứng trên đỉnh (ngược sáng, KHÔNG thấy mặt).
 * Những người trên lưng quay gáy ra ngoài, không vẽ mặt. */
const L4 = ["#0E3B34", "#14514A", "#1D6A58", "#0A2C2A"];
const AO = ["#B8567A", "#4E9A92", "#C8924A", "#6E78B8", "#7A9E5A", "#A86AA0", "#B07058", "#8FA2C4", "#5E7E9E", "#A890D8"];
const TOC = ["#2A2026", "#1D1820", "#3E2A24", "#2A2228", "#1D1820", "#241C22", "#4A4246", "#2A2226", "#1D1820", "#241A1E"];
/** lá cọ xòe */
const LaCo: React.FC<{ x: number; y: number; s: number; r?: number; c: string; i?: number }> = ({ x, y, s, r = 0, c, i = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(f / 26 + i) * 3}) scale(${s})`}>{[-70, -46, -23, 0, 23, 46, 70].map((a) => <path key={a} d="M-13 0 Q-26 -130 0 -240 Q26 -130 13 0Z" transform={`rotate(${a})`} fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />)}</g>; };
const Cay: React.FC<{ x: number; y: number; w: number; c: string }> = ({ x, y, w, c }) => <g><path d={`M${x - w * 0.9} ${y} Q${x - w * 0.4} ${y - 160} ${x - w * 0.5} ${y - 700} L${x - w * 0.36} -140 H${x + w * 0.36} L${x + w * 0.5} ${y - 700} Q${x + w * 0.4} ${y - 160} ${x + w * 1.1} ${y}Z`} fill={c} stroke={LN} strokeWidth={6} /><path d={`M${x - w * 0.12} ${y - 60} Q${x} ${y - 500} ${x - w * 0.1} -100`} stroke="#000" strokeOpacity={0.25} strokeWidth={9} fill="none" /></g>;

/** NGƯỜI ÁO XANH ngược sáng: áo dài xanh, khăn xanh, mặt chìm trong bóng, không nét. Gốc = chân, cao ~420. di = bước vào lá (0→1), gat = gật đầu */
export const AoXanh: React.FC<{ x: number; y: number; s?: number; mo?: number; gat?: number; quay?: boolean }> = ({ x, y, s = 1, mo = 1, gat = 0, quay }) => { const f = useCurrentFrame(), id = useUid(), g = Math.sin(f / 30) * 6; return (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={mo}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#38C088" /><stop offset="70%" stopColor="#1C8A66" /><stop offset="100%" stopColor="#0F5E4C" /></linearGradient></defs>
    <Quang x={0} y={-230} r={420} k={1.1} c="#8CF0B0" />
    <path d={`M-44 -292 Q0 -316 44 -292 Q66 -180 ${78 + g} 0 Q0 22 ${-78 + g} 0 Q-66 -180 -44 -292Z`} fill={`url(#${id})`} stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d={`M-42 -286 Q-86 -220 -62 -146 L-20 -150 M42 -286 Q86 -220 62 -146 L20 -150`} fill="#249A72" stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d="M-54 -186 H54 V-160 H-54Z" fill="#0F5E4C" stroke={LN} strokeWidth={5} /><path d={`M${-70 + g} -26 Q0 -6 ${70 + g} -26`} stroke="#F2D878" strokeWidth={7} fill="none" />
    <g transform={`translate(0 ${gat * 12}) rotate(${gat * 7})`}><path d="M-34 -346 Q-34 -302 0 -298 Q34 -302 34 -346Z" fill={quay ? "#1A1E20" : "#2C6A58"} stroke={LN} strokeWidth={5} /><path d="M-46 -344 Q-52 -410 0 -414 Q52 -410 46 -344 Q0 -366 -46 -344Z" fill="#1F9468" stroke={LN} strokeWidth={6} /><path d="M-44 -366 Q0 -390 44 -366" stroke="#F2D878" strokeWidth={6} fill="none" /><path d={`M40 -372 Q${72 + g} -320 ${60 + g} -240`} stroke={LN} strokeWidth={22} fill="none" /><path d={`M40 -372 Q${72 + g} -320 ${60 + g} -240`} stroke="#1F9468" strokeWidth={13} fill="none" /></g>
  </g>); };

/** một người ngồi im trên lưng, gáy quay ra ngoài, không thấy mặt. Gốc = chỗ ngồi */
const Nguoi: React.FC<{ i: number; x: number; y: number; r?: number; s?: number; chun?: boolean }> = ({ i, x, y, r = 0, s = 1, chun }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-66 14 Q-84 -110 -30 -140 Q30 -160 58 -112 Q80 -40 66 18 Q0 40 -66 14Z" fill={AO[i % 10]} stroke={LN} strokeWidth={7} strokeLinejoin="round" /><path d="M-50 -20 Q-10 -6 30 -30 M-40 -96 Q-10 -80 20 -96" stroke="#000" strokeOpacity={0.2} strokeWidth={7} fill="none" /><path d="M40 -92 Q104 -72 116 -16" stroke={LN} strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M40 -92 Q104 -72 114 -20" stroke={AO[i % 10]} strokeWidth={24} fill="none" strokeLinecap="round" /><circle cx={118} cy={-8} r={15} fill="#C8A48A" stroke={LN} strokeWidth={5} />{chun && <Chun x={114} y={-34} a={42} s={0.46} r={-14} />}
    <circle cx={8} cy={-186} r={56} fill={TOC[i % 10]} stroke={LN} strokeWidth={7} />{i === 9 ? <path d="M-44 -196 Q-70 -120 -48 -50 Q-20 -40 4 -60 L10 -150Z" fill={TOC[9]} stroke={LN} strokeWidth={6} /> : i % 2 ? <circle cx={-26} cy={-228} r={22} fill={TOC[i % 10]} stroke={LN} strokeWidth={6} /> : null}<path d="M-24 -214 Q8 -236 36 -214" stroke="#fff" strokeOpacity={0.16} strokeWidth={8} fill="none" /></g>
);
/** đầu Thùy nhìn nghiêng sang phải */
const Dau: React.FC<{ x: number; y: number; r?: number; met?: number; nhe?: boolean }> = ({ x, y, r = 0, met = 0, nhe }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${r})`}><circle cx={-62} cy={-50} r={32} fill="#1D1820" stroke={LN} strokeWidth={7} /><circle r={74} fill={DA_THUY} stroke={LN} strokeWidth={8} /><path d="M-74 14 Q-86 -78 0 -80 Q70 -78 74 -14 Q40 -44 0 -36 Q-22 -26 -28 34 Q-48 58 -64 44Z" fill="#1D1820" stroke={LN} strokeWidth={7} strokeLinejoin="round" />{nhe ? <path d="M24 4 q12 -12 24 0 M34 34 q12 12 24 -2" stroke={LN} strokeWidth={7} fill="none" strokeLinecap="round" /> : <g><ellipse cx={38} cy={4} rx={7} ry={9} fill={LN} /><path d="M22 -16 L52 -10 M32 40 q12 -10 24 0" stroke={LN} strokeWidth={7} fill="none" strokeLinecap="round" /></g>}{Array.from({ length: Math.round(met * 3) }).map((_, i) => { const u = ((f + i * 17) % 46) / 46; return <path key={i} d="M0 0 q-10 17 0 23 q10 -6 0 -23Z" transform={`translate(${60 - i * 34} ${20 + u * 90})`} fill="#9FD8F0" stroke={LN} strokeWidth={4} opacity={1 - u} />; })}</g>; };
const VI: [number, number, number][] = [[0, 0, 0], [-112, -92, -10], [-64, -248, 4], [-216, -196, -16], [-170, -352, -4], [-56, -420, 8], [-300, -316, -20], [-262, -470, -8], [-146, -520, 3], [-20, -566, 12]];
/** THÙY CÕNG n NGƯỜI, đi về bên phải. Gốc = chân. dang: di = còng lưng bước · bo = bò bằng tay */
export const Cong: React.FC<{ x: number; y: number; s?: number; r?: number; n: number; bo?: boolean; lat?: boolean; nhe?: boolean }> = ({ x, y, s = 1, r = 0, n, bo, lat, nhe }) => {
  const f = useCurrentFrame(), b = Math.sin(f / 11), c = Math.max(0, b) * 14;
  const o = bo ? [-30, -190] : [-40, -330];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`}><ellipse cy={6} rx={bo ? 330 : 200} ry={26} fill="#000" opacity={0.35} />
      {bo ? <g>{/* chân, đùi */}<P d={`M-190 -150 Q-270 -90 -230 -10 L-330 ${-4} L-330 20 H-190 Q-150 -40 -110 -110Z`} f="#ECE6D8" w={8} /><P d={`M150 -150 Q190 -80 ${216 + b * 22} -8`} w={52} /><P d={`M150 -150 Q190 -80 ${216 + b * 22} -8`} s="#F8F5EC" w={38} /></g>
        : <g><P d={`M-60 -190 Q-120 -90 ${-96 - b * 34} 0`} w={62} /><P d={`M-60 -190 Q-120 -90 ${-96 - b * 34} 0`} s="#ECE6D8" w={47} /><P d={`M-20 -190 Q60 -110 ${60 + b * 34} ${-c}`} w={62} /><P d={`M-20 -190 Q60 -110 ${60 + b * 34} ${-c}`} s="#F8F5EC" w={47} />{[[-96 - b * 34, 0], [60 + b * 34, -c]].map(([a, d], i) => <ellipse key={i} cx={a + 18} cy={d} rx={42} ry={17} fill={DA_THUY} stroke={LN} strokeWidth={7} />)}</g>}
      <g transform={`translate(0 ${b * 5})`}>
        {VI.slice(0, n).map((v, i) => ({ v, i })).reverse().map(({ v, i }) => <Nguoi key={i} i={i} x={o[0] + v[0]} y={o[1] + v[1] + Math.sin(f / 15 + i) * 2} r={v[2]} chun={i === 9} />)}
        {bo ? <g><P d="M-200 -170 Q-120 -230 60 -216 Q170 -206 186 -150 Q120 -90 0 -96 Q-120 -90 -200 -110Z" f="#F8F5EC" w={9} /><P d={`M140 -170 Q200 -90 ${270 - b * 24} -6`} w={56} /><P d={`M140 -170 Q200 -90 ${270 - b * 24} -6`} s="#F8F5EC" w={41} />{[270 - b * 24, 216 + b * 22].map((a, i) => <g key={i}><ellipse cx={a + 8} cy={-2} rx={34} ry={18} fill={DA_THUY} stroke={LN} strokeWidth={6} /><path d={`M${a + 14} -8 l18 12 M${a} -6 l14 16`} stroke={LN} strokeWidth={4} /></g>)}<Dau x={250} y={-214} r={14} met={1} /></g>
          : <g><P d="M-104 -150 Q-120 -300 -30 -356 Q60 -390 110 -330 Q96 -240 34 -160 Q-30 -120 -104 -150Z" f="#F8F5EC" w={9} /><path d="M-60 -190 Q0 -170 40 -200" stroke="#B8AE9A" strokeWidth={7} fill="none" /><Dau x={146} y={-384 + b * 3} r={nhe ? 0 : 12} met={nhe ? 0 : Math.min(1, n / 6)} nhe={nhe} />{n > 0 ? <g><P d="M66 -300 Q90 -210 0 -190 L-60 -204" w={46} /><P d="M66 -300 Q90 -210 0 -190 L-60 -204" s="#F8F5EC" w={32} /></g> : <g><P d={`M56 -310 Q${70 + b * 30} -230 ${50 + b * 46} -170`} w={46} /><P d={`M56 -310 Q${70 + b * 30} -230 ${50 + b * 46} -170`} s="#F8F5EC" w={32} /></g>}</g>}
      </g>
    </g>
  );
};

/** đường dốc: điểm (0, y0) lên (1080, y1) */
const Doc: React.FC<{ y0: number; y1: number; sang?: boolean }> = ({ y0, y1, sang }) => { const id = useUid(), c = sang ? ["#9CC46A", "#5E9A52", "#2E6A44"] : ["#2E7A5E", "#174A40", "#0B2826"], d = (y1 - y0) / 1080; return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${i * 50}%`} stopColor={k} />)}</linearGradient></defs><path d={`M-140 ${y0 - d * 140} Q300 ${y0 + d * 300 + 26} 560 ${y0 + d * 560} T1220 ${y1 + d * 140} V2080 H-140Z`} fill={`url(#${id})`} stroke={LN} strokeWidth={8} />
  {Array.from({ length: 34 }).map((_, i) => { const x = r01(i, 1) * 1080, y = y0 + d * x + 60 + r01(i, 2) * (1860 - (y0 + d * x)), k = 0.5 + ((y - y1) / 1900) * 0.9; return i % 4 === 0 ? <P key={i} d={`M${x - 46 * k} ${y} Q${x - 30 * k} ${y - 44 * k} ${x + 6 * k} ${y - 40 * k} Q${x + 50 * k} ${y - 30 * k} ${x + 48 * k} ${y}Z`} f={sang ? "#A8B09A" : "#2C4A48"} w={5} /> : <path key={i} d={`M${x} ${y} q${-20 * k} ${-50 * k} ${-34 * k} ${-60 * k} M${x} ${y} q${2 * k} ${-60 * k} 0 ${-78 * k} M${x} ${y} q${18 * k} ${-46 * k} ${36 * k} ${-56 * k}`} stroke={sang ? "#3E8A4E" : "#3E9070"} strokeWidth={9 * k} fill="none" strokeLinecap="round" />; })}</g>; };
const NenRung: React.FC<{ sang?: boolean; dx?: number; dy?: number }> = ({ sang, dx = 850, dy = 420 }) => { const id = useUid(), f = useCurrentFrame(), c = sang ? ["#F6F2C4", "#A8DCA0", "#4E9A78"] : ["#7CE0B0", "#1C6A5E", "#071E24"]; return <g><defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={dx} cy={dy} r={1250}>{c.map((k, i) => <stop key={i} offset={`${[0, 30, 100][i]}%`} stopColor={k} />)}</radialGradient></defs><rect x={-120} y={-120} width={W + 240} height={H + 240} fill={`url(#${id})`} />
  {[[90, 70], [300, 44], [520, 56], [1010, 60]].map(([x, w], i) => <Cay key={i} x={x} y={1500 - x * 0.5} w={w} c={sang ? ["#6AA47A", "#7CB48A", "#5E9A70", "#6AA47A"][i] : L4[i % 4]} />)}
  <g stroke="#E8FFE8" strokeLinecap="round" opacity={sang ? 0.35 : 0.14}>{[-28, -14, 2, 16].map((a, i) => <path key={a} d={`M${dx} ${dy} L${dx + Math.sin((a * Math.PI) / 180 - 0.5) * 1500} ${dy + 1300}`} strokeWidth={60 + Math.sin(f / 40 + i) * 14} />)}</g></g>; };
const TanLa: React.FC<{ sang?: boolean }> = ({ sang }) => <g>{[[-20, 60, 1.5, 120], [180, -40, 1.4, 165], [420, -70, 1.2, 185], [1100, 40, 1.6, 230], [900, -60, 1.1, 200], [-40, 420, 1.1, 80]].map(([x, y, s, r], i) => <LaCo key={i} x={x} y={y} s={s} r={r} c={sang ? ["#4E9A5A", "#6AB46A", "#3E8A50"][i % 3] : ["#0F4238", "#175A4A", "#0A302C"][i % 3]} i={i} />)}</g>;
const Suong: React.FC<{ o?: number }> = ({ o = 0.18 }) => { const f = useCurrentFrame(); return <g fill="#D8FFF0" opacity={o}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 380 + f * (0.7 + i * 0.2)) % 1600) - 260} cy={900 + i * 210} rx={330} ry={50} />)}</g>; };

/** DỐC. Biến thể: xa = chỉ có dốc và người áo xanh; mot/tam/muoi = Thùy cõng 1, 8 (bò), 10; can1 = gần, một người; dinh = nhìn lên đỉnh; xuong = đi xuống, sáng; tut = từng người tự đi; chao = áo xanh gật rồi vào lá */
const CaiDoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const di = interpolate(f, [0, 220], [0, 1], clamp);
  if (has("dinh") || has("xa")) { const g = has("dinh"); return <g><NenRung dx={560} dy={g ? 520 : 470} /><path d="M-140 1500 Q200 1240 380 900 Q470 760 560 740 Q650 760 720 900 Q880 1240 1220 1480 V2080 H-140Z" fill="#174A40" stroke={LN} strokeWidth={8} /><path d="M300 2000 Q360 1500 520 1100 Q560 900 556 752 L572 752 Q610 900 650 1100 Q800 1500 900 2000Z" fill="#2E7A5E" />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 - i * 20 - i * i * 1.2} ${820 + i * 92} q${20 + i * 14} ${-16 - i} ${46 + i * 40 + i * i * 2} 0`} stroke="#0F3A34" strokeWidth={6 + i} fill="none" strokeLinecap="round" />)}
    <AoXanh x={562} y={762} s={g ? 1.15 : 0.62} />{[[120, 1500, 1.1, -20], [930, 1460, 1.2, 16], [260, 1180, 0.6, -14], [830, 1130, 0.6, 18], [60, 1760, 1.4, 30], [1040, 1780, 1.4, -26]].map(([x, y, s, r], i) => <LaCo key={i} x={x} y={y} s={s} r={r} c={["#1D6A58", "#14514A", "#2A8068"][i % 3]} i={i} />)}<TanLa /><Suong /></g>; }
  if (has("chao")) { const q = f > 78, u = interpolate(f, [84, 150], [0, 1], clamp), g = interpolate(f, [34, 46, 58, 70], [0, 1, 1, 0], clamp); return <g><NenRung sang dx={560} dy={560} /><path d="M-140 1560 Q200 1340 380 1160 Q560 1080 740 1160 Q900 1340 1220 1540 V2080 H-140Z" fill="#5E9A52" stroke={LN} strokeWidth={8} /><AoXanh x={560 + u * 60} y={1180 - u * 20} s={1.35 - u * 0.25} mo={1 - u * 0.9} gat={g} quay={q} />
    {[[250, 1230, 1.3, -10], [430, 1280, 1.0, -6], [700, 1290, 1.1, 10], [880, 1240, 1.4, 14], [560, 1360, 0.9, 0], [90, 1420, 1.4, -24], [1020, 1420, 1.4, 22]].map(([x, y, s, r], i) => <LaCo key={i} x={x + (i > 1 && i < 5 ? 0 : 0)} y={y} s={s} r={r + (q ? Math.sin(f / 5 + i) * 3 : 0)} c={["#4E9A5A", "#6AB46A", "#3E8A50", "#82C46E"][i % 4]} i={i} />)}<TanLa sang /></g>; }
  if (has("xuong") || has("tut")) { const t = has("tut"), con = t ? Math.max(0, 5 - Math.floor(f / 26)) : 10; return <g><NenRung sang dx={230} dy={360} /><Doc y0={1150} y1={1610} sang />
    <AoXanh x={150} y={1190} s={0.5} />
    {t && [0, 1, 2, 3, 4].map((i) => { const a = i * 26 + 4, u = f - a; if (u < 0) return null; const x = 470 - 70 - Math.min(u, 14) * 12 - i * 34 + Math.max(0, u - 14) * (0.5 + i * 0.25), y = 1360 + (x - 470) * 0.42 - (u < 14 ? 220 * (1 - u / 14) : 0); return <g key={i} transform={`translate(${x} ${y}) scale(.74)`}><P d={`M-24 -130 L${-30 + Math.sin(u / 5) * 26} 0 M24 -130 L${30 - Math.sin(u / 5) * 26} 0`} w={46} /><P d={`M-24 -130 L${-30 + Math.sin(u / 5) * 26} 0 M24 -130 L${30 - Math.sin(u / 5) * 26} 0`} s="#3A3A4A" w={32} /><g transform="translate(0 -120)"><Nguoi i={i + 2} x={0} y={0} /></g></g>; })}
    <Cong x={t ? 660 : 500} y={t ? 1470 : 1400} s={t ? 1.05 : 1.02} r={t ? 10 : 12} n={con} nhe />{t && <g>{[["#6A78C8", 940, 1640, 1], ["#C86AA8", 1040, 1700, 3]].map(([, x, y, i]) => <g key={i as number} transform={`translate(${x} ${y}) scale(.8)`}><P d="M-24 -130 L-34 0 M24 -130 L36 0" w={46} /><P d="M-24 -130 L-34 0 M24 -130 L36 0" s="#3A3A4A" w={32} /><g transform="translate(0 -120)"><Nguoi i={(i as number) + 5} x={0} y={0} /></g></g>)}</g>}<TanLa sang /></g>; }
  const n = has("muoi") ? 10 : has("tam") ? 8 : 1, bo = has("tam"), c1 = has("can1");
  return (
    <g><NenRung dx={870} dy={has("muoi") ? 560 : 400} /><AoXanh x={has("muoi") ? 880 : 900} y={has("muoi") ? 1010 : 780} s={has("muoi") ? 0.82 : 0.5} /><Doc y0={c1 ? 1640 : 1600} y1={has("muoi") ? 960 : c1 ? 1100 : 720} />
      <Cong x={(c1 ? 400 : has("muoi") ? 480 : bo ? 430 : 330) + di * 50} y={(c1 ? 1590 : has("muoi") ? 1330 : bo ? 1290 : 1370) - di * (c1 ? 20 : 34)} s={c1 ? 1.6 : bo ? 1.04 : 1} r={c1 ? -8 : has("muoi") ? -10 : bo ? -30 : -14} n={n} bo={bo} />
      <LaCo x={60} y={1840} s={1.5} r={24} c="#14514A" /><LaCo x={1020} y={1860} s={1.5} r={-20} c="#1D6A58" i={2} /><TanLa /><Suong /></g>
  );
};

/* ---------- Ảnh cận trong mơ ---------- */
const MoCan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), b = Math.sin(f / 14);
  if (has("bo")) return <g>{/* hai bàn tay bấu đất dốc, mặt cúi */}<NenRung dx={860} dy={260} /><Doc y0={1330} y1={900} /><g transform={`translate(${b * 6} ${b * 5})`}><P d="M-140 720 Q120 560 420 640 Q600 700 640 860 Q500 1060 260 1080 Q0 1130 -140 1240Z" f="#F8F5EC" w={11} />{[4, 5, 6, 7].map((i, k) => <Nguoi key={i} i={i} x={60 + k * 116} y={690 - (k % 2) * 60} s={1.5} r={-8 + k * 5} />)}<P d="M520 800 Q700 960 760 1150" w={104} /><P d="M520 800 Q700 960 760 1150" s="#F8F5EC" w={84} /><P d="M260 960 Q360 1160 330 1340" w={110} /><P d="M260 960 Q360 1160 330 1340" s="#F8F5EC" w={90} /><g transform="translate(700 760) scale(2.3)"><Dau x={0} y={0} r={16} met={1} /></g></g>
    {[[770, 1180, -20], [330, 1376, -12]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse cx={30} cy={26} rx={130} ry={24} fill="#000" opacity={0.3} />{[-34, 0, 34, 64].map((a, k) => <g key={a}><path d={`M${a * 0.7} 0 q${40 + k * 6} -10 ${64 + k * 8} ${32 - k * 4}`} stroke={LN} strokeWidth={42} fill="none" strokeLinecap="round" /><path d={`M${a * 0.7} 0 q${40 + k * 6} -10 ${64 + k * 8} ${32 - k * 4}`} stroke={DA_THUY} strokeWidth={29} fill="none" strokeLinecap="round" /></g>)}<ellipse rx={66} ry={44} fill={DA_THUY} stroke={LN} strokeWidth={8} /><path d="M40 40 q50 16 100 0 M10 60 q40 14 90 6" stroke="#0A2422" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}</g>;
  /* hai cánh tay từ sau quàng quanh cổ Thùy, cổ tay phải đeo dây chun vàng */
  const co = has("co");
  return <g><NenRung dx={840} dy={300} /><TanLa />
    <g transform={co ? "translate(0 0)" : "translate(-560 -1000) scale(1.85)"}>
      <g transform={`translate(0 ${b * 5})`}>{co && <g><circle cx={320} cy={640} r={190} fill="#241A1E" stroke={LN} strokeWidth={11} /><path d="M160 560 Q60 860 150 1180 Q280 1260 420 1160 L440 700Z" fill="#241A1E" stroke={LN} strokeWidth={10} /><path d="M210 540 Q320 470 420 550" stroke="#fff" strokeOpacity={0.16} strokeWidth={16} fill="none" /></g>}
        <P d="M120 2050 Q100 1500 330 1330 Q540 1240 760 1330 Q980 1500 980 2050Z" f="#F8F5EC" w={12} /><rect x={486} y={1090} width={150} height={260} fill={DA_THUY} stroke={LN} strokeWidth={11} />
        {/* đầu Thùy hơi quay */}<circle cx={580} cy={860} r={270} fill={DA_THUY} stroke={LN} strokeWidth={12} /><circle cx={740} cy={600} r={92} fill="#1D1820" stroke={LN} strokeWidth={11} /><path d="M312 880 Q290 590 580 588 Q862 590 850 880 Q770 720 590 730 Q400 730 312 880Z" fill="#1D1820" stroke={LN} strokeWidth={11} strokeLinejoin="round" /><g stroke={LN} strokeWidth={14} fill="none" strokeLinecap="round"><path d="M450 880 q36 -20 72 0 M640 880 q36 -20 72 0" /><path d="M440 800 L520 786 M720 800 L640 786 M548 1010 q34 -14 66 0" strokeWidth={13} /></g><circle cx={420} cy={960} r={44} fill="#E9A3A0" opacity={0.5} /><circle cx={742} cy={960} r={44} fill="#E9A3A0" opacity={0.5} />
        {/* tay trái người thứ mười */}<P d="M250 1290 Q440 1420 690 1330" w={128} /><P d="M250 1290 Q440 1420 690 1330" s="#8F78C4" w={104} /><P d="M640 1346 Q720 1326 790 1296" w={100} /><P d="M640 1346 Q720 1326 790 1296" s="#F6D6BC" w={78} />
        {/* tay phải: cổ tay có dây chun */}<P d="M960 1240 Q800 1450 590 1420" w={128} /><P d="M960 1240 Q800 1450 620 1428" s="#8F78C4" w={104} /><P d="M660 1430 Q560 1430 440 1370" w={104} /><P d="M670 1430 Q560 1430 440 1370" s="#F6D6BC" w={82} /><ellipse cx={420} cy={1362} rx={74} ry={56} transform="rotate(20 420 1362)" fill="#F6D6BC" stroke={LN} strokeWidth={11} /><path d="M366 1346 L330 1330 M372 1374 L334 1366 M390 1400 L354 1400" stroke={LN} strokeWidth={9} strokeLinecap="round" /><Chun x={560} y={1420} a={52} r={96} s={1.25} /></g>
      {!co && <Quang x={560} y={1420} r={200} k={0.8} c={VANG} />}
    </g></g>;
};

export const MO_BG: Record<string, BgTap> = {
  ruMuoiDoc: {
    label: "GIẤC MƠ cái dốc rừng xanh thẫm: Thùy áo trắng cõng người lên dốc (vẽ sẵn), người áo xanh đứng trên đỉnh ngược sáng, không thấy mặt; không cần thêm nhân vật",
    variants: { xa: "chỉ có dốc và người áo xanh nhỏ trên đỉnh", dinh: "nhìn lên đỉnh, người áo xanh gần hơn", mot: "cõng một người (mặc định)", can1: "(với mot) máy gần", tam: "cõng tám người, bò bằng tay", muoi: "cõng mười người, gần tới đỉnh, người trên cùng đeo dây chun vàng", xuong: "sáng, đi xuống dốc", tut: "từng người tụt khỏi lưng, tự đi", chao: "người áo xanh gật đầu rồi đi vào lá" },
    render: (v) => <CaiDoc variant={v} />,
  },
  ruMuoiMoCan: {
    label: "ẢNH CẬN trong mơ: hai cánh tay từ sau quàng cổ Thùy, cổ tay đeo dây chun vàng (không cần thêm nhân vật)",
    variants: { co: "thấy cả đầu Thùy và gáy người trên lưng", tay: "sát cổ tay có dây chun vàng (mặc định)", bo: "hai bàn tay bấu đất, bò lên dốc" },
    render: (v) => <MoCan variant={v} />,
  },
};
