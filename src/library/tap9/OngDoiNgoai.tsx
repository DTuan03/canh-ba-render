import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, Chieu, Chu, Coc, CayNhan, DaiToi, De, DenOng, gioOf, GocNhan, Khoi, len, LN, MamLe, MayXuc, NhaNgu, Oi, Oto, P, Quang, R, r01, toiOf, Troi, TuongThap, useHas, VachVoi, type Gio } from "./OngDoiChung";
import { Ng, Roi, useNoi } from "./OngDoiNguoi";
import { XeMay } from "./OngDoiLang";

/* ---------- đất vườn phù sa: cỏ lơ thơ, lá rụng ---------- */
const DAT: Record<Gio, [string, string]> = { ngay: ["#A8744A", "#8E5E3A"], trua: ["#B07C50", "#946240"], chieu: ["#9A6A48", "#7A5038"], dem: ["#2A2232", "#221A2A"], som: ["#A07A62", "#86624E"] };
const DatVuon: React.FC<{ y: number; g: Gio; la?: number }> = ({ y, g, la = 30 }) => { const toi = toiOf(g), c = DAT[g]; return <g><rect x={-300} y={y} width={1680} height={2300 - y} fill={c[0]} /><path d={`M-300 ${y} H1380`} stroke={LN} strokeWidth={6} />{[60, 160, 300, 480, 700].map((k, i) => <path key={k} d={`M-300 ${y + k} Q540 ${y + k - 20 - i * 6} 1380 ${y + k}`} stroke={c[1]} strokeWidth={6} fill="none" opacity={0.6} />)}{Array.from({ length: 26 }).map((_, i) => { const x = r01(i, 11) * 1200 - 60, v = y + 30 + r01(i, 12) * (1900 - y), s = 0.6 + ((v - y) / (1900 - y)) * 1.2; return <path key={i} d={`M${x} ${v} l${-8 * s} ${-26 * s} M${x} ${v} l${2 * s} ${-32 * s} M${x} ${v} l${10 * s} ${-24 * s}`} stroke={toi ? "#3A4A3A" : "#6A8A3A"} strokeWidth={4} strokeLinecap="round" />; })}{Array.from({ length: la }).map((_, i) => { const x = r01(i, 13) * 1200 - 60, v = y + 20 + r01(i, 14) * (1900 - y); return <ellipse key={i} cx={x} cy={v} rx={12} ry={5} fill={toi ? "#3A3040" : ["#C8A048", "#8A6A30", "#A8B048"][i % 3]} transform={`rotate(${r01(i, 15) * 180} ${x} ${v})`} opacity={0.85} />; })}</g>; };
/** cành nhãn tiền cảnh rủ từ góc trên */
const CanhTruoc: React.FC<{ g: Gio; ben?: "t" | "p" }> = ({ g, ben = "t" }) => { const f = useCurrentFrame(), toi = toiOf(g), c = toi ? ["#0E1018", "#161A24"] : ["#2E4E22", "#3E6228"], l = Math.sin(f / 28) * 6; return <g transform={ben === "p" ? "translate(1080 0) scale(-1 1)" : undefined}><path d={`M-80 60 Q200 120 360 ${210 + l}`} stroke={toi ? "#0A080E" : "#3A2A1E"} strokeWidth={22} fill="none" strokeLinecap="round" />{[[40, 80, 120], [180, 140, 110], [300, 220 + l, 90], [100, 0, 130], [250, 60, 90]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={c[i % 2]} stroke={LN} strokeWidth={6} />)}{!toi && [[150, 250], [260, 300 + l]].map(([a, b], i) => <g key={i}>{[[-8, 0], [8, 0], [0, 12], [-12, 12], [12, 12]].map(([u, v], j) => <circle key={j} cx={a + u} cy={b + v} r={9} fill="#C8A052" stroke={LN} strokeWidth={2.4} />)}</g>)}</g>; };
/** gà mái mổ thóc (đầu gật lên xuống) */
const Ga: React.FC<{ x: number; y: number; s?: number; i?: number; flip?: boolean; c?: string }> = ({ x, y, s = 1, i = 0, flip, c = "#B8642A" }) => { const f = useCurrentFrame(), m = Math.max(0, Math.sin(f / 7 + i * 2)) * 26; return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round"><ellipse cx={0} cy={4} rx={44} ry={8} fill="#000" opacity={0.2} /><path d="M-6 -6 V6 M10 -6 V6" stroke="#D8A030" strokeWidth={5} /><P d="M-46 -40 Q-60 -80 -36 -70 Q-10 -60 0 -56 Q40 -70 44 -36 Q40 -4 0 -6 Q-36 -6 -46 -40Z" f={c} w={5} /><path d="M-20 -40 q16 10 30 0" stroke="#7A3A1A" strokeWidth={4} fill="none" /><g transform={`rotate(${m} 34 -46)`}><circle cx={44} cy={-62} r={14} fill={c} stroke={LN} strokeWidth={5} /><path d="M40 -78 q6 -10 12 0" fill="#D82A22" stroke={LN} strokeWidth={3} /><path d="M56 -62 l12 4 l-12 4Z" fill="#E8B030" stroke={LN} strokeWidth={2.4} /><circle cx={48} cy={-64} r={2.4} fill={LN} /></g></g>; };
const RomThang: React.FC<{ g: Gio }> = ({ g }) => { const toi = toiOf(g); return <g><g transform="translate(150 1330)"><ellipse cx={0} cy={6} rx={130} ry={20} fill="#000" opacity={0.2} /><P d="M-120 0 Q-110 -150 0 -170 Q110 -150 120 0Z" f={toi ? "#3A3428" : "#D8B860"} w={6} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-100 + i * 22} -10 q10 -60 ${i % 2 ? 20 : -10} -120`} stroke={toi ? "#2A2418" : "#B8963E"} strokeWidth={3} fill="none" />)}<path d="M0 -170 V-220" stroke={LN} strokeWidth={8} /></g><g transform="translate(470 1210) rotate(14)"><path d="M-30 0 L-10 -330 M30 0 L50 -330" stroke={LN} strokeWidth={12} /><path d="M-30 0 L-10 -330 M30 0 L50 -330" stroke={toi ? "#3A3020" : "#C8A060"} strokeWidth={6} />{[-40, -100, -160, -220, -280].map((y) => <path key={y} d={`M${-28 + (-y) * 0.06} ${y} H${32 + (-y) * 0.06}`} stroke={toi ? "#3A3020" : "#A8844A"} strokeWidth={7} />)}</g></g>; };
/** dụng cụ vườn: cuốc dựng, thúng, chum nước */
const DoVuon: React.FC<{ g: Gio; x?: number }> = ({ g, x = 950 }) => { const toi = toiOf(g); return <g><g transform={`translate(${x} 1640)`}><ellipse cx={0} cy={6} rx={90} ry={16} fill="#000" opacity={0.2} /><P d="M-70 0 Q-90 -70 -60 -130 H60 Q90 -70 70 0Z" f={toi ? "#2A2028" : "#7A4A30"} w={6} /><ellipse cx={0} cy={-130} rx={60} ry={14} fill={toi ? "#2A3048" : "#5A8AA0"} stroke={LN} strokeWidth={5} /><path d="M-60 -80 H60" stroke={toi ? "#3A2A30" : "#9A6A48"} strokeWidth={5} /></g><g transform={`translate(${x - 150} 1700)`}><P d="M-60 0 Q-70 -50 -50 -60 H50 Q70 -50 60 0Z" f={toi ? "#2A2A22" : "#C8A060"} w={5} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-56 + i * 22} -58 L${-50 + i * 20} 0`} stroke={toi ? "#1A1A14" : "#9A7840"} strokeWidth={3} />)}</g><g transform={`translate(${x + 60} 1560) rotate(12)`}><path d="M0 0 V-260" stroke={LN} strokeWidth={14} strokeLinecap="round" /><path d="M0 0 V-260" stroke={toi ? "#3A2A1E" : "#B88A50"} strokeWidth={8} strokeLinecap="round" /><P d="M-8 -250 L-70 -230 L-74 -200 L-6 -226Z" f={toi ? "#4A4A52" : "#8A8E96"} w={5} /></g></g>; };

/* ================= VƯỜN NHÃN (đứng trong vườn nhìn về tường đền) =================
 * hàng nhãn năm cây chạy dọc chân tường sân đền (y≈1150), cây ĐẦU HÀNG ở trái (x≈130). Cọc mốc năm cái y≈1430. */
const XN = [130, 365, 600, 835, 1070];
const XC: [number, number][] = [[80, 1440], [310, 1428], [540, 1420], [770, 1428], [1000, 1440]];
const CVuon: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has), toi = toiOf(g), gan = has("gan"), cua = has("cua") || has("goc") || has("rap");
  return <g><g transform={gan ? "translate(540 1300) scale(1.28) translate(-540 -1300)" : undefined}>
    <Troi g={g} y={820} mx={has("som") ? 860 : 820} my={240} /><De g={g} y={860} />
    <DenOng x={600} y={1110} s={0.62} g={g} bac={false} />
    <TuongThap x0={-200} x1={1280} y={1170} g={g} h={150} />
    {toi && <Quang x={600} y={980} r={520} k={0.7} c="#FF4A2A" />}
    <DatVuon y={1170} g={g} />
    {/* hàng nhãn: cây đầu hàng ở trái */}
    {XN.map((x, i) => (i === 0 && cua ? <GocNhan key={i} x={x} y={1200} s={0.8} g={g} nam={has("cua")} /> : <CayNhan key={i} x={x} y={1196} s={0.74} g={g} k={i} denDo={toi} />))}
    {has("cua") && <g><Ng who="tho1" x={300} y={1330} size={300} p="carve" seed={2} /><Ng who="tho2" x={40} y={1330} size={300} p="hold" seed={4} flip /></g>}
    {/* vạch vôi dọc chân tường (điềm 2) */}
    {has("vachTuong") && <g><VachVoi d="M-200 1214 L1280 1214" w={18} uot={toi} />{toi && <Quang x={540} y={1214} r={380} k={0.35} c="#F4FFF8" />}</g>}
    {/* cọc mốc + vạch nối */}
    {has("vach") && <VachVoi d={`M-200 1446 ${XC.map(([x, y]) => `L${x} ${y + 4}`).join(" ")} L1280 1446`} w={22} />}
    {has("coc") && XC.map(([x, y], i) => <Coc key={i} x={x} y={y} s={0.9} be={has("be")} />)}
    {has("cocTrong") && XC.map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={20} ry={6} fill="#4A3A2A" opacity={0.6} /></g>)}
    {has("thoCoc") && <g>{[[XC[1][0], XC[1][1], "tho1", 1], [XC[3][0], XC[3][1], "tho2", -1]].map(([cx, cy, w, d], i) => { const up = Math.sin(f / 9 + i * 1.6), hx = (cx as number) + (d as number) * 70, hy = (cy as number) - 300 - up * 90; return <g key={i}><Roi who={w as string} x={(cx as number) + (d as number) * 130} y={(cy as number) + 30} s={1.15} e="determined" t={[hx - 14, hy + 30]} p={[hx + 14, hy + 30]} gt={d as number} gp={-(d as number)} flip={(d as number) < 0} /><g transform={`translate(${hx} ${hy + 30}) rotate(${(d as number) * (-20 + up * 40)})`}><path d="M0 0 V-130" stroke={LN} strokeWidth={12} strokeLinecap="round" /><path d="M0 0 V-130" stroke="#B88A50" strokeWidth={6} strokeLinecap="round" /><R x={-36} y={-170} w={72} h={44} f="#5A5E66" k={5} r={6} /></g><Coc x={cx as number} y={cy as number} s={0.9} /></g>; })}<Coc x={XC[2][0]} y={XC[2][1]} s={0.9} /><Coc x={XC[4][0]} y={XC[4][1] + 20} s={0.9} nam huong={1} /></g>}
    {has("thoKe") && <g><Ng who="tho1" x={430} y={1470} size={420} p="hold" seed={3} /><g transform="translate(470 1460)"><P d="M-30 0 L-24 -52 H24 L30 0Z" f="#E8E6DC" w={5} /><ellipse cx={0} cy={-52} rx={24} ry={7} fill="#FFF" stroke={LN} strokeWidth={4} /></g><Ng who="tho2" x={800} y={1480} size={420} p="hold" seed={6} flip /></g>}
    {/* rạp lễ dựng trong vườn (nhìn từ trong vườn) */}
    {has("rap") && <g><Chieu x={560} y={1470} w={760} h={190} /><MamLe x={560} y={1560} s={0.9} />{[[160, 1520, "k3"], [260, 1560, "k4"], [860, 1520, "k8"], [960, 1560, "k7"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={330} p="sit" flip={(x as number) > 540} seed={i * 3} />)}</g>}
    {has("bui") && Array.from({ length: 18 }).map((_, i) => { const u = (r01(i, 41) + f / 160) % 1; return <circle key={i} cx={-60 + u * 1240} cy={1420 - Math.sin(u * 6 + i) * 60 - r01(i, 42) * 140} r={3 + r01(i, 43) * 5} fill="#FFFFF4" opacity={0.7 * Math.sin(u * 3.14)} />; })}
    {!has("rap") && <DoVuon g={g} />}
    {!has("rap") && !has("cua") && <RomThang g={g} />}
    {!toi && !has("rap") && !has("thoCoc") && !has("thoKe") && <g><Ga x={640} y={1580} s={1} i={0} /><Ga x={760} y={1620} s={1.05} i={1} flip c="#E8E0D0" /><Ga x={520} y={1660} s={0.95} i={2} c="#8A4A22" />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={560 + r01(i, 161) * 260} cy={1600 + r01(i, 162) * 70} r={3} fill="#F2D070" />)}</g>}
    <CanhTruoc g={g} ben={has("canhP") ? "p" : "t"} />
    {has("som") && <rect x={-300} y={1000} width={1680} height={500} fill="#FFF4EC" opacity={0.18 + 0.05 * Math.sin(f / 40)} />}
    </g>
    {has("rap") && <MaiRap />}
    {toi ? <Bui n={8} c="#FFC8B0" o={0.3} /> : <Bui n={12} c="#FFF4C8" o={0.45} />}<Oi k={toi ? 0.5 : 0.22} c={toi ? "#0A0614" : "#2A1A0A"} />{has("ga") && <DaiToi y={430} h={620} k={0.8} />}</g>;
};
/** mép mái rạp ở trên khung (đứng dưới rạp): bạt trắng viền đỏ, diềm lượn, cột tre */
const MaiRap: React.FC = () => { const f = useCurrentFrame(); return <g><P d="M-300 -300 H1380 V150 H-300Z" f="#F4F0E4" w={7} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-200 + i * 150} -300 L${-160 + i * 140} 150`} stroke="#E0D8C4" strokeWidth={5} />)}<path d={`M-300 150 ${Array.from({ length: 14 }).map((_, i) => `Q${-260 + i * 120} ${206 + Math.sin(f / 18 + i) * 4} ${-200 + i * 120} 150`).join(" ")}`} fill="#C8281C" stroke={LN} strokeWidth={5} />{[40, 1040].map((x) => <g key={x}><path d={`M${x} 150 V1900`} stroke={LN} strokeWidth={30} /><path d={`M${x} 150 V1900`} stroke="#C8A060" strokeWidth={20} />{[400, 800, 1200, 1600].map((y) => <path key={y} d={`M${x - 10} ${y} H${x + 10}`} stroke="#8A6A3A" strokeWidth={5} />)}</g>)}</g>; };

/* ================= SÂN ĐỀN (đứng giữa sân nhìn vào đền) =================
 * hàng nhãn chạy chéo bên phải (ranh sân với vườn), hàng gạch cuối viền đậm. Bậc cửa ba bậc, bậc trên y≈1086. */
const GACH: Record<Gio, [string, string]> = { ngay: ["#C8845E", "#A86A48"], trua: ["#D08C64", "#AE704C"], chieu: ["#BA7A5A", "#965C44"], dem: ["#3A2E3A", "#2A2230"], som: ["#C08A78", "#9A6A5E"] };
const SanGach: React.FC<{ g: Gio }> = ({ g }) => { const c = GACH[g]; return <g><rect x={-300} y={1060} width={1680} height={1200} fill={c[0]} /><path d="M-300 1060 H1380" stroke={LN} strokeWidth={8} /><g stroke={c[1]} strokeWidth={5}>{[40, 96, 170, 266, 390, 548, 740].map((k) => <path key={k} d={`M-300 ${1060 + k} H1380`} />)}{Array.from({ length: 23 }).map((_, i) => <path key={i} d={`M${480 + (i - 11) * 70} 1060 L${480 + (i - 11) * 300} 2300`} />)}</g></g>; };
const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "som"), toi = toiOf(g), gan = has("gan");
  const coc = has("cocBac") ? 5 : has("nho") ? 3 : 0;
  return <g><g transform={gan ? "translate(470 1150) scale(1.55) translate(-470 -1150)" : undefined}>
    <Troi g={g} y={720} mx={180} my={220} />
    <DenOng x={470} y={1180} s={0.78} g={g} />
    <SanGach g={g} />
    {/* bậc cửa: cọc nằm xếp hàng trên bậc trên cùng, đầu đỏ quay về phía vườn (phải) */}
    {Array.from({ length: coc }).map((_, i) => <Coc key={i} x={205 + i * 106} y={1088} s={0.58} nam huong={1} />)}
    {has("nho") && <g>{[0, 1].map((i) => <ellipse key={i} cx={570 + i * 106} cy={1094} rx={22} ry={5} fill="#000" opacity={0.15} />)}</g>}
    {/* lư hương đá, bia công đức, cây hương */}
    <g transform="translate(470 1330) scale(0.85)"><P d="M-60 0 H60 L50 -50 H-50Z" f={toi ? "#4A4A52" : "#8A9490"} w={6} /><P d="M-70 -50 H70 L60 -110 H-60Z" f={toi ? "#5A5A62" : "#A8B0AC"} w={6} />{[-20, 0, 20].map((a) => <path key={a} d={`M${a} -110 V-150`} stroke="#C83A2A" strokeWidth={5} />)}<Khoi x={0} y={-150} h={240} o={0.3} /></g>
    <g transform="translate(90 1160)"><P d="M-60 0 V-200 Q0 -240 60 -200 V0Z" f={toi ? "#3A3A44" : "#8A8E88"} w={6} />{[-160, -130, -100, -70].map((y) => <path key={y} d={`M-40 ${y} H40`} stroke={toi ? "#5A5A64" : "#5A5E58"} strokeWidth={4} />)}<Chu x={0} y={-176} s={18} c={toi ? "#8A8A9A" : "#3A3E38"} a="middle" b={800}>CÔNG ĐỨC</Chu></g>
    {/* hàng nhãn chéo bên phải, hàng gạch cuối */}
    <path d="M790 1060 L1400 1930" stroke={toi ? "#1A1420" : "#6A4030"} strokeWidth={14} /><path d="M790 1060 L1400 1930" stroke={toi ? "#4A3E4A" : "#E0B490"} strokeWidth={5} />
    <path d="M800 1060 L1500 1960 V2300 H1500Z" fill={DAT_SAN[g]} />
    {[[820, 1100, 0.42], [900, 1230, 0.6], [1010, 1430, 0.85], [1180, 1760, 1.25]].map(([x, y, s], i) => <CayNhan key={i} x={x} y={y} s={s} g={g} k={i} />)}
    {has("xe") && <g><Oto x={250} y={1300} s={0.62} c="#E8E4DC" /><Oto x={700} y={1290} s={0.6} c="#3A5A8A" flip /><Oto x={420} y={1520} s={0.9} c="#C8302A" /><Oto x={-40} y={1600} s={0.95} c="#F2F2F0" flip />{[[600, 1450, "k5"], [150, 1420, "k1"], [740, 1500, "k2"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={380} p={i ? "idle" : "wave"} seed={i * 5} flip={i === 2} />)}</g>}
    {has("hau") && <g>{[[70, 1330, "#2A4A8A"], [170, 1400, "#8A2A2A"], [60, 1500, "#3A3A40"], [190, 1600, "#2A6A4A"]].map(([x, y, c], i) => <XeMay key={i} x={x as number} y={y as number} s={0.55 + i * 0.08} c={c as string} />)}{[[420, 1250, "k2"], [520, 1240, "k6"], [600, 1270, "k5"], [480, 1380, "k1"], [640, 1400, "k2"], [380, 1460, "k6"], [700, 1560, "k5"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={(y as number) / 3.3} p="idle" back seed={i * 3} />)}<Quang x={470} y={900} r={600} k={0.8} c="#FF4A2A" /></g>}
    {has("quet") && <g>{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${300 + i * 50} ${1500 + (i % 3) * 40} q40 -8 80 0`} stroke={toi ? "#4A3E4A" : "#E8B898"} strokeWidth={4} fill="none" opacity={0.7} />)}<g transform="translate(620 1700)">{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={r01(i, 51) * 120 - 60} cy={r01(i, 52) * 30 - 15} rx={14} ry={6} fill={["#C8A048", "#8A6A30", "#A8B048"][i % 3]} transform={`rotate(${r01(i, 53) * 180})`} />)}</g></g>}
    {has("dan") && [[150, 1460, "k1"], [260, 1500, "k3"], [380, 1450, "k6"], [70, 1560, "k8"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={420} p="idle" seed={i * 4} e="sad" />)}
    {has("cocBac") && toi === false && has("som") && <rect x={-300} y={900} width={1680} height={400} fill="#FFF4EC" opacity={0.15} />}
    </g>
    <Bui n={10} c="#FFF4C8" o={0.4} /><Oi k={toi ? 0.5 : 0.22} c={toi ? "#0A0614" : "#2A1A0A"} />{has("ga") && <DaiToi y={430} h={620} k={0.8} />}{f < 0 && null}</g>;
};
const DAT_SAN: Record<Gio, string> = { ngay: "#8E6A3E", trua: "#94703F", chieu: "#7E5E3E", dem: "#221A2A", som: "#8A6A4E" };

/* ================= HIÊN NHÀ BÀ NGƯ (đứng trong hiên nhìn ra sân, vườn, xa xa là đền và đê) ================= */
const CHien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has), toi = toiOf(g), noi = useNoi("Hien", variant);
  return <g>
    <Troi g={g} y={980} mx={760} my={330} /><De g={g} y={1000} />
    <DenOng x={200} y={1060} s={0.34} g={g} bac={false} /><TuongThap x0={-100} x1={420} y={1080} g={g} h={60} />
    {[[460, 1080, 0.4], [620, 1084, 0.4], [780, 1088, 0.4]].map(([x, y, s], i) => <CayNhan key={i} x={x} y={y} s={s} g={g} k={i} />)}
    {has("le") && <g><P d="M320 1010 L380 950 H760 L820 1010Z" f="#F4F0E4" w={5} /><path d="M320 1010 Q570 1030 820 1010" stroke="#C8281C" strokeWidth={8} fill="none" />{[340, 800].map((x) => <path key={x} d={`M${x} 1010 V1100`} stroke={LN} strokeWidth={6} />)}{[400, 460, 520, 600, 660, 740].map((x, i) => <Ng key={i} who={["k1", "k3", "k4", "k7", "k8", "k2"][i]} x={x} y={1104} size={120} p="sit" seed={i} />)}<MayXuc x={980} y={1090} s={0.28} flip khoi /></g>}
    {/* sân đất nhà + rổ nhãn sấy */}
    <rect x={-300} y={1080} width={1680} height={600} fill={toi ? "#2A2230" : "#C8A07A"} /><path d="M-300 1080 H1380" stroke={LN} strokeWidth={5} />
    {[[260, 1240], [470, 1270], [700, 1250]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={90} ry={26} fill={toi ? "#2A2A22" : "#C8A060"} stroke={LN} strokeWidth={5} /><ellipse rx={76} ry={18} fill={toi ? "#3A2A22" : "#8A5A2E"} />{!toi && Array.from({ length: 9 }).map((_, j) => <circle key={j} cx={-56 + j * 14} cy={-4 + (j % 2) * 6} r={7} fill="#6A3E1E" />)}</g>)}
    {/* nền hiên gạch đỏ, mép thềm */}
    <rect x={-300} y={1560} width={1680} height={800} fill={toi ? "#3A2028" : "#B85A3E"} /><path d="M-300 1560 H1380" stroke={LN} strokeWidth={10} /><R x={-300} y={1540} w={1680} h={30} f={toi ? "#4A4048" : "#9A9088"} k={6} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-120 + i * 160} 1570 L${-400 + i * 230} 1920`} stroke={toi ? "#2A161E" : "#9A4632"} strokeWidth={5} />)}{[1680, 1820].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#2A161E" : "#9A4632"} strokeWidth={5} />)}
    {/* đồ hiên: chõng tre, ấm chén, chum, nón treo cột */}
    <g transform="translate(820 1760)"><P d="M-200 0 H200 V-30 H-200Z" f={toi ? "#4A4030" : "#D8B870"} w={6} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-190 + i * 34} -30 V0`} stroke={toi ? "#3A3020" : "#A88A48"} strokeWidth={3} />)}{[-180, 180].map((a) => <path key={a} d={`M${a} 0 V110`} stroke={LN} strokeWidth={12} />)}<g transform="translate(-60 -30)"><P d="M-30 0 Q-36 -50 0 -54 Q36 -50 30 0Z" f={toi ? "#4A5A5A" : "#5A9A8A"} w={5} /><path d="M30 -30 q24 -4 26 -24" stroke={LN} strokeWidth={5} fill="none" />{[50, 80].map((a) => <R key={a} x={a} y={-24} w={22} h={24} f="#F4F0E6" k={4} r={3} />)}</g></g>
    <g transform="translate(130 1720)"><ellipse cx={0} cy={4} rx={100} ry={16} fill="#000" opacity={0.2} /><P d="M-80 0 Q-104 -90 -60 -150 H60 Q104 -90 80 0Z" f={toi ? "#2A2028" : "#7A4A30"} w={6} /><ellipse cx={0} cy={-150} rx={60} ry={14} fill={toi ? "#2A3048" : "#4A6A80"} stroke={LN} strokeWidth={5} /><R x={-14} y={-196} w={28} h={40} f={toi ? "#3A3040" : "#C89060"} k={4} r={4} /></g>
    {/* bóng đèn tròn treo hiên (đêm) */}
    {toi && <g><path d="M540 260 V420" stroke={LN} strokeWidth={4} /><circle cx={540} cy={440} r={24} fill="#FFE8A0" stroke={LN} strokeWidth={4} /><Quang x={540} y={440} r={520} k={1} c="#FFB050" /></g>}
    {/* người vẽ sẵn: giá Ông đặt quạt vào tay bà Ngư (cảnh 30). Hai bàn tay chung một điểm. */}
    {has("quat") && <g><Roi who="giaOng" x={340} y={1640} s={2.3} e="neutral" o={noi} t={[560, 1300]} p={[600, 1290]} gt={-1} gp={1} nhin={3} /><Roi who="baNgu" x={780} y={1660} s={2.0} e="sad" mat={has("khoc") ? "khoc" : "mo"} nhin={-3} t={[612, 1300]} p={[640, 1310]} gt={1} gp={-1} flip /><g transform="translate(606 1292) rotate(-10)"><path d="M0 0 L-70 -120 A140 140 0 0 1 70 -120Z" fill="#F8F6EE" stroke={LN} strokeWidth={4} strokeLinejoin="round" />{[-50, -25, 0, 25, 50].map((a) => <path key={a} d={`M0 0 L${a} -128`} stroke="#D8D0BC" strokeWidth={2.4} />)}<path d="M-70 -120 A140 140 0 0 1 70 -120" stroke="#C8A040" strokeWidth={6} fill="none" /></g></g>}
    {/* mái hiên, cột gỗ khung hai bên (tiền cảnh) */}
    <P d="M-300 -300 H1380 V250 L-300 300Z" f={toi ? "#1E141A" : "#5A3A28"} w={8} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-200 + i * 110} 250 L${-260 + i * 120} -300`} stroke={toi ? "#120A10" : "#3E2618"} strokeWidth={10} />)}<path d="M-300 270 H1380" stroke={toi ? "#2A1E24" : "#7A5236"} strokeWidth={30} />
    {[30, 1050].map((x, i) => <g key={x}><R x={x - 30} y={250} w={60} h={1340} f={toi ? "#1A1014" : "#5A3A26"} k={7} /><R x={x - 44} y={1560} w={88} h={40} f="#8A8478" k={6} />{i === 1 && <g transform={`translate(${x - 70} 760) rotate(${Math.sin(f / 30) * 3})`}><path d="M60 -40 V0" stroke={LN} strokeWidth={3} /><P d="M-50 40 L60 -10 L170 40 Q60 70 -50 40Z" f={toi ? "#4A4030" : "#E8D49A"} w={5} /></g>}</g>)}
    <Oi k={toi ? 0.45 : 0.2} c={toi ? "#0A0614" : "#2A1A0A"} /></g>;
};

/* ================= BÃI SÔNG HỒNG (chiều; xua = năm 1986 đền cũ lở xuống sông, màu nâu cũ) ================= */
const CSong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), xua = has("xua"), g = gioOf(has, "chieu"), toi = toiOf(g);
  const nuoc = xua ? ["#8A6A4A", "#A88A62"] : toi ? ["#2A2232", "#3A3046"] : ["#B8704A", "#D09060"];
  return <g><Troi g={xua ? "ngay" : g} y={900} mx={800} my={380} />
    <path d="M-300 900 Q300 870 1380 900 V960 H-300Z" fill={xua ? "#9A8A6A" : "#6A7A5A"} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-40 + i * 100} 900 q-6 -40 10 -70`} stroke={xua ? "#6A5A40" : "#3E5A2E"} strokeWidth={5} fill="none" />)}
    <rect x={-300} y={950} width={1680} height={700} fill={nuoc[0]} />{Array.from({ length: 14 }).map((_, i) => { const y = 980 + i * 46, x = ((f * (1 + (i % 3)) * 0.8 + i * 140) % 1500) - 200; return <path key={i} d={`M${x} ${y} q40 -10 80 0 q40 10 80 0`} stroke={nuoc[1]} strokeWidth={5} fill="none" opacity={0.7} />; })}
    {xua ? <g>
      {/* đền cũ nghiêng đổ bên mép bãi lở */}
      <g transform="translate(560 1300) rotate(9)"><DenOng x={0} y={0} s={0.5} g="ngay" bac={false} cua="dong" /></g>
      <P d="M-300 1300 Q120 1260 300 1340 Q420 1400 560 1330 Q760 1280 1380 1320 V2300 H-300Z" f="#A8885E" w={8} />{[[380, 1380], [600, 1360], [820, 1340]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l-30 60 l40 20 l-20 50`} stroke={LN} strokeWidth={5} fill="none" />)}
      {Array.from({ length: 6 }).map((_, i) => <R key={i} x={420 + i * 60} y={1420 + (i % 2) * 30} w={44} h={22} f="#A86A4A" k={4} />)}
      {[[160, 1600, "x1"], [280, 1640, "x2"], [860, 1620, "x1"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={420} p={i === 1 ? "scared" : "point"} e="surprised" seed={i * 4} flip={i === 2} />)}
      <rect x={-300} y={-300} width={1680} height={2600} fill="#C8A070" opacity={0.22} /><Oi k={0.55} c="#3A2410" /></g>
      : <g>
      <P d="M-300 1500 Q300 1450 1380 1520 V2300 H-300Z" f={toi ? "#2A2230" : "#9A7A58"} w={8} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-40 + i * 150} 1600 q-10 -80 20 -150 M${-30 + i * 150} 1600 q20 -60 50 -100`} stroke={toi ? "#2A3A2A" : "#7A9A4A"} strokeWidth={6} fill="none" />)}
      {/* thuyền nan không người, lưới vắt cọc */}
      <g transform={`translate(640 ${1380 + Math.sin(f / 20) * 6}) rotate(${Math.sin(f / 26) * 2})`}><P d="M-200 0 Q0 60 200 0 L170 -40 H-170Z" f={toi ? "#2A2028" : "#5A4A3A"} w={7} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-150 + i * 42} -36 L${-160 + i * 44} 16`} stroke={toi ? "#3A3040" : "#7A6A50"} strokeWidth={3} />)}<path d="M-120 -40 L-40 -150" stroke={LN} strokeWidth={8} /></g>
      <g transform="translate(240 1520)"><path d="M0 0 V-300" stroke={LN} strokeWidth={14} /><path d="M0 0 V-300" stroke="#8A6A40" strokeWidth={8} /><path d="M0 -290 Q-80 -200 -60 -60 M0 -290 Q60 -180 40 -40 M-60 -60 Q-10 -40 40 -40" stroke={toi ? "#4A4458" : "#C8C0A8"} strokeWidth={3} fill="none" />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-70 + i * 22} ${-260 + i * 10} L${-60 + i * 20} -50`} stroke={toi ? "#4A4458" : "#C8C0A8"} strokeWidth={2} />)}</g>
      <Bui n={10} c="#FFE8C0" o={0.4} /><Oi k={toi ? 0.5 : 0.25} c="#2A1408" /></g>}</g>;
};

export const NGOAI_BG: Record<string, BgTap> = {
  ongDoiVuon: { label: "Vườn nhãn nhà bà Ngư (đứng trong vườn nhìn về tường sân đền Ông): hàng nhãn năm cây dọc chân tường, cây đầu hàng bên trái; người đứng y≈1500–1750 size 700–950", outdoor: true,
    variants: { ngay: "ngày (mặc định)", som: "sáng sớm sương", chieu: "chiều", dem: "đêm, đền hắt đèn đỏ", coc: "năm cọc mốc sơn đỏ xuyên vườn (y≈1430)", be: "(với coc) chân cọc đổ bê tông", vach: "vạch vôi nối năm cọc", vachTuong: "vạch vôi nằm dọc chân tường đền (điềm 2), vườn sạch", cocTrong: "chỉ còn vết lỗ cọc", thoCoc: "thợ đang đóng cọc", thoKe: "thợ kẻ vạch vôi", cua: "cây đầu hàng bị cưa đổ, thợ cưa", goc: "gốc nhãn đầu hàng (đã dọn)", rap: "rạp lễ trong vườn: mép mái rạp trên khung, chiếu, mâm lễ, khách ngồi", bui: "gió thổi bụi vôi", canhP: "cành tiền cảnh bên phải", gan: "gần", ga: "dải tối cho chữ gà gáy" }, render: (v) => <CVuon variant={v} /> },
  ongDoiSan: { label: "Sân đền Ông (đứng giữa sân nhìn vào đền): bậc cửa ba bậc, lư hương, bia công đức; hàng nhãn chạy chéo bên phải là ranh với vườn; người đứng y≈1500–1800", outdoor: true,
    variants: { som: "sáng sớm (mặc định)", ngay: "ngày", chieu: "chiều", dem: "đêm", cocBac: "năm cọc nằm xếp hàng trên bậc cửa, đầu đỏ quay về vườn (điềm 1)", nho: "ba cọc đã xếp lại trên bậc (ông Đường đang vác)", xe: "ô tô khách đỗ chật sân", hau: "(đêm) người làng kéo vào canh hầu, xe máy dựng bên trái", quet: "vệt chổi, đống lá đã quét", dan: "người làng đứng xem bên trái", gan: "gần bậc cửa", ga: "dải tối cho chữ gà gáy" }, render: (v) => <CSan variant={v} /> },
  ongDoiHien: { label: "Hiên nhà bà Ngư nhìn ra sân phơi nhãn, vườn, xa là đền Ông và đê; cột gỗ, mái hiên, chõng tre, chum; người đứng y≈1750 size 800–1000", outdoor: true,
    variants: { ngay: "ngày (mặc định)", chieu: "chiều", dem: "đêm, bóng đèn hiên", le: "xa xa rạp lễ động thổ trong vườn, máy xúc ngoài ngõ", quat: "giá Ông đặt quạt vào tay bà Ngư (vẽ sẵn; noi: Ông nói)", khoc: "(với quat) bà khóc", noi: "người vẽ sẵn nói theo giọng cảnh" }, render: (v) => <CHien variant={v} /> },
  ongDoiSong: { label: "Bãi sông Hồng: nước đỏ nâu, thuyền nan không người, lưới vắt cọc; xua = năm 1986 đền cũ nghiêng đổ bên mép bãi lở (màu cũ)", outdoor: true,
    variants: { chieu: "chiều (mặc định)", dem: "đêm", xua: "hồi ức 1986: đền cũ lở xuống sông, người làng hoảng" }, render: (v) => <CSong variant={v} /> },
};
