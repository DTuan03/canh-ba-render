import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import type { Expression, Pose } from "../Character";
import { Bat, Bong, Bui, Chai, Chu, Dat, DaiToi, DayDen, DenLong, gioOf, HONG, HONG2, LN, Ng, Nhan, Oi, P, Quang, QuayKinh, R, r01, ThapChai, Troi, useHas, VANG, W, type Gio } from "./NuocGiengChung";

/* ĐỀN GIẾNG CHẦU (dựng, làng Mai Xá): tường vôi vàng chanh, cột son, mái ngói đỏ nâu đầu đao cong, biển hồng. Khác đền đá ong mái rêu của tập Giả ma.
 * Cổng đêm tiệc (nuocGiengCong) · sân có quầy kính (nuocGiengSan) · điện thờ đêm tiệc (nuocGiengDien) · kho sau quầy (nuocGiengKho) · bìa (nuocGiengBia). */
type DenP = { x: number; y: number; s?: number; g: Gio; mo?: boolean };
/** MẶT ĐỀN: ba gian, gốc = giữa chân thềm, rộng ~900, cao ~760. mo = cửa giữa mở thấy ban thờ sáng nến */
export const DenGieng: React.FC<DenP> = ({ x, y, s = 1, g, mo }) => {
  const f = useCurrentFrame(), dem = g === "dem" || g === "tiec", tg = dem ? "#8A7A5A" : "#F2D27A", tg2 = dem ? "#6E6048" : "#D8B45A", mai = dem ? "#4A2A2A" : "#A8503A", mai2 = dem ? "#3A1E20" : "#843A2A", cot = dem ? "#7A2A22" : "#C8342A";
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <P d="M-480 0 H480 L456 -36 H-456Z" f={dem ? "#5A5A62" : "#D8CDB8"} w={9} /><P d="M-456 -36 H456 L436 -66 H-436Z" f={dem ? "#6A6A72" : "#E8DEC8"} w={9} />
    <R x={-410} y={-440} w={820} h={376} f={tg} k={10} />{[-330, 330].map((a) => <g key={a}><rect x={a - 50} y={-380} width={100} height={110} fill={dem ? "#3A3020" : "#5A3A22"} stroke={LN} strokeWidth={7} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${a - 38 + k * 25} -376 v102`} stroke={tg2} strokeWidth={8} />)}</g>)}
    <rect x={-240} y={-400} width={480} height={336} fill={mo ? "#6A1E1A" : "#2A1418"} stroke={LN} strokeWidth={10} />
    {mo && <g><Quang x={0} y={-230} r={340} k={1.3} c="#FFA850" /><R x={-130} y={-200} w={260} h={120} f={HONG2} k={7} /><P d="M-80 -200 Q-80 -300 0 -324 Q80 -300 80 -200Z" f="#F2C230" w={7} /><path d="M-110 -330 Q0 -380 110 -330 V-200 H-110Z" fill={HONG} opacity={0.55} />{[-100, 100].map((a, i) => <g key={a}><rect x={a - 6} y={-250} width={12} height={50} fill="#FFF2D0" stroke={LN} strokeWidth={4} /><ellipse cx={a} cy={-260 + Math.sin(f / 4 + i)} rx={8} ry={13} fill="#FFC040" /></g>)}</g>}
    {[-240, -160, -80, 0, 80, 160].map((a, i) => mo && (i === 2 || i === 3) ? null : <g key={a}><R x={a} y={-400} w={80} h={336} f={i % 2 ? cot : "#A82A22"} k={7} /><rect x={a + 12} y={-384} width={56} height={110} fill="none" stroke={dem ? "#A86A3A" : "#F0B848"} strokeWidth={5} /><rect x={a + 12} y={-250} width={56} height={160} fill="none" stroke={LN} strokeOpacity={0.4} strokeWidth={5} /></g>)}
    {[-420, -260, 260, 420].map((a) => <g key={a}><R x={a - 17} y={-460} w={34} h={396} f={cot} k={8} /><R x={a - 26} y={-84} w={52} h={22} f={dem ? "#6A6A72" : "#D8CDB8"} k={7} /></g>)}
    <P d="M-540 -430 Q-500 -460 -456 -548 L-390 -670 H390 L456 -548 Q500 -460 540 -430 Q586 -442 600 -494 Q586 -400 524 -398 H-524 Q-586 -400 -600 -494 Q-586 -442 -540 -430Z" f={mai} w={12} />{Array.from({ length: 5 }).map((_, j) => <path key={j} d={`M${-402 - j * 26} ${-638 + j * 46} ${Array.from({ length: 13 }).map(() => `q${30 + j * 2} 22 ${62 + j * 4} 0`).join(" ")}`} stroke={mai2} strokeWidth={9} fill="none" />)}
    <P d="M-420 -704 H420 V-664 H-420Z" f={dem ? "#6A5A4A" : "#F0D8A0"} w={9} />{[-1, 1].map((k) => <path key={k} transform={`scale(${k} 1)`} d="M420 -670 Q520 -690 500 -770 Q486 -812 446 -786 Q480 -756 432 -726 L392 -704Z" fill={dem ? "#6A5A4A" : "#F0D8A0"} stroke={LN} strokeWidth={9} />)}<circle cy={-740} r={36} fill={dem ? "#8A7A5A" : "#F2C230"} stroke={LN} strokeWidth={8} /><path d="M-36 -724 Q-86 -770 -124 -720 M36 -724 Q86 -770 124 -720" stroke={LN} strokeWidth={20} fill="none" /><path d="M-36 -724 Q-86 -770 -124 -720 M36 -724 Q86 -770 124 -720" stroke={dem ? "#8A7A5A" : "#F2C230"} strokeWidth={9} fill="none" />
    <R x={-160} y={-470} w={320} h={62} f={HONG2} k={7} r={6} /><text x={0} y={-427} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={34} fill="#FFF0C8" textAnchor="middle" textLength={280} lengthAdjust="spacingAndGlyphs">ĐỀN GIẾNG CHẦU</text>
  </g>;
};

/* ---------- Cổng đền đêm tiệc ---------- */
const DAM: [string, number, number, number, boolean][] = [["d1", 40, 1360, 520, false], ["d6", 170, 1330, 500, false], ["d5", 900, 1340, 510, true], ["d3", 1040, 1360, 520, true]];
/** cổng tam quan nhìn từ ngoài vào, trong sân sáng đèn. Người đứng y≈1700 */
const CCong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), gan = has("gan"), e: Expression = has("ngac") ? "surprised" : has("cuoi") ? "happy" : "neutral";
  return <g><g transform={gan ? "translate(540 1180) scale(1.25) translate(-540 -1180)" : undefined}><Troi g="tiec" y={1000} />
    {/* trong sân: mái đền, ánh đèn */}<g transform="translate(540 980) scale(0.62)"><DenGieng x={0} y={0} g="tiec" mo /></g><Quang x={540} y={900} r={560} k={1.1} c="#FF9A50" />
    {Array.from({ length: 9 }).map((_, i) => <Ng key={i} who={["d2", "d4", "d7", "d8", "d1", "d5", "d6", "d3", "be"][i]} x={300 + i * 60} y={1080 + (i % 2) * 14} size={i === 8 ? 220 : 300} back seed={i * 3} />)}
    {/* tường bao, cổng tam quan */}<rect x={-300} y={760} width={W + 600} height={420} fill="#7A6A4E" stroke={LN} strokeWidth={9} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-260 + i * 140} y={800} width={110} height={70} fill="none" stroke="#5E5038" strokeWidth={6} />)}
    <rect x={330} y={620} width={420} height={560} fill="none" />{[300, 780].map((x) => <g key={x}><R x={x - 50} y={460} w={100} h={720} f="#8A2A22" k={11} /><P d={`M${x - 84} 460 L${x - 50} 396 H${x + 50} L${x + 84} 460Z`} f="#4A2A2A" w={9} /><path d={`M${x} 396 Q${x - 44} 356 ${x} 300 Q${x + 44} 356 ${x} 396Z`} fill="#F2C230" stroke={LN} strokeWidth={8} /><R x={x - 26} y={560} w={52} h={360} f="#6E1E1A" k={6} /><path d={`M${x - 14} 600 v300 M${x + 14} 600 v300`} stroke="#F2C230" strokeWidth={4} opacity={0.6} /></g>)}
    <P d="M200 520 Q260 480 300 430 H780 Q820 480 880 520 Q900 540 870 560 H210 Q180 540 200 520Z" f="#4A2A2A" w={10} /><R x={400} y={480} w={280} h={64} f={HONG2} k={7} r={6} /><text x={540} y={525} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={34} fill="#FFF0C8" textAnchor="middle" textLength={240} lengthAdjust="spacingAndGlyphs">ĐỀN GIẾNG CHẦU</text>
    {[-80, 1160].map((x) => <g key={x}><R x={x - 120} y={560} w={240} h={620} f="#7A6A4E" k={9} /><P d={`M${x - 150} 570 L${x - 120} 520 H${x + 120} L${x + 150} 570Z`} f="#4A2A2A" w={8} /></g>)}
    <DayDen x0={-60} y0={540} x1={1140} y1={540} n={6} s={0.62} /><DenLong x={300} y={600} s={0.7} i={2} /><DenLong x={780} y={600} s={0.7} i={5} />
    {/* sân ngoài cổng */}<rect x={-300} y={1180} width={W + 600} height={900} fill="#4A3E40" stroke={LN} strokeWidth={9} />{[1230, 1300, 1400, 1540, 1720].map((v) => <path key={v} d={`M-300 ${v} H1380`} stroke="#3A2E32" strokeWidth={6} />)}{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${540 + (i - 7) * 70} 1180 L${540 + (i - 7) * 260} 2200`} stroke="#3A2E32" strokeWidth={5} />)}
    <Quang x={540} y={1250} r={460} k={0.7} c="#FF7A40" />
    {has("dong") && DAM.map(([w, x, y, s, l], i) => <g key={i}><Bong x={x} y={y} w={90} /><Ng who={w} x={x} y={y} size={s} e={e} p={i % 2 ? "point" : "idle"} flip={l} seed={i * 5} /></g>)}
    {has("tn") && <g><Ng who="tn" x={1000} y={1380} size={520} p="hold" flip seed={4} /></g>}
    {Array.from({ length: 14 }).map((_, i) => { const u = (r01(i, 3) + f / 140) % 1; return <circle key={i} cx={r01(i, 4) * 1080 + Math.sin(f / 13 + i) * 20} cy={1200 - u * 900} r={3 + r01(i, 5) * 3} fill="#FFB060" opacity={(1 - u) * 0.7} />; })}</g>
    <Oi k={0.5} /></g>;
};

/* ---------- Sân đền có quầy kính ---------- */
const HANG: [string, number, number, number][] = [["d1", 180, 1380, 430], ["d6", 280, 1390, 440], ["d3", 380, 1384, 420], ["d7", 480, 1396, 440], ["d2", 580, 1390, 430], ["be", 650, 1396, 300]];
/** sân đền nhìn chéo: mặt đền bên trái, quầy kính nhãn hồng giữa phải trên chỗ giếng cũ. Người đứng y≈1720 */
const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "dem"), dem = g === "dem" || g === "tiec", gan = has("gan");
  return <g><g transform={gan ? "translate(700 1200) scale(1.3) translate(-700 -1200)" : undefined}><Troi g={g} y={1000} mx={220} my={240} />
    <g transform="translate(150 1060) scale(0.7)"><DenGieng x={0} y={0} g={g} /></g>
    {/* cây đa sau đền */}<g opacity={0.95}>{[[860, 520, 220], [1000, 640, 200], [760, 660, 170]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={dem ? "#1E3E3A" : "#5E8E46"} stroke={LN} strokeWidth={7} />)}</g>
    <rect x={-300} y={1060} width={W + 600} height={1000} fill={dem ? "#3A4450" : "#D8C8A8"} stroke={LN} strokeWidth={9} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-300 ${1080 + i * i * 12} H1380`} stroke={dem ? "#2E3640" : "#BCA888"} strokeWidth={5} />)}
    <QuayKinh x={720} y={1300} s={0.92} sang gia={!has("khongGia")} />
    <ThapChai x={300} y={1290} s={0.42} tang={5} />{dem && <Quang x={300} y={1180} r={260} k={0.8} c="#FFC0DA" />}
    {has("hang") && HANG.map(([w, x, y, s], i) => <g key={i}><Bong x={x + 300} y={y} w={70} /><Ng who={w} x={x + 300} y={y} size={s} p={i === 0 ? "hold" : "idle"} flip seed={i * 4} them={i === 0 ? { prop: "tap:nuocGiengChaiTay" } : undefined} /></g>)}
    {/* tiền cảnh: lan can đá, chậu cây */}<rect x={-300} y={1760} width={W + 600} height={60} fill={dem ? "#5A5A66" : "#C8BCA4"} stroke={LN} strokeWidth={9} />{[60, 1020].map((x) => <g key={x}><path d={`M${x - 70} 1760 L${x - 54} 1640 H${x + 54} L${x + 70} 1760Z`} fill="#9A4A2E" stroke={LN} strokeWidth={8} />{[-40, 0, 40].map((a) => <path key={a} d={`M${x + a} 1640 Q${x + a * 2} 1520 ${x + a * 2.6} 1460`} stroke="#3E7A3E" strokeWidth={22} fill="none" strokeLinecap="round" />)}</g>)}
    {dem ? <Bui n={14} c="#FFD0E8" o={0.4} /> : <Bui n={16} />}</g><Oi k={dem ? 0.45 : 0.22} /></g>;
};

/* ---------- Điện thờ đêm tiệc ---------- */
/** hàng khách ngồi quay lưng mép dưới */
const Khach: React.FC<{ y: number; e?: Expression }> = ({ y }) => <g>{["d2", "d5", "d8", "d3", "d6", "d1", "d4"].map((w, i) => <Ng key={i} who={w} x={-40 + i * 190} y={y + (i % 2) * 20} size={520} back seed={i * 7} />)}</g>;
/** BAN THỜ CHẦU CHÍN: khám rèm hồng buông (không vẽ tượng), bát hương, đôi nến, lọ hoa, quạt giấy hồng cắm. Gốc = giữa chân, rộng 640 */
const BanChau: React.FC<{ x: number; y: number; s?: number; khay?: "tro" | "nhan" }> = ({ x, y, s = 1, khay }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <Quang x={0} y={-500} r={520} k={1.2} c="#FFB070" /><R x={-300} y={-760} w={600} h={460} f="#8E2A2A" k={10} /><path d="M-300 -760 Q0 -830 300 -760 L320 -740 H-320Z" fill="#F2C230" stroke={LN} strokeWidth={8} />
  <path d={`M-260 -720 Q${-160 + Math.sin(f / 30) * 6} -520 -180 -320 H-20 Q-60 -540 -20 -720Z M260 -720 Q${160 + Math.sin(f / 33) * 6} -520 180 -320 H20 Q60 -540 20 -720Z`} fill={HONG} stroke={LN} strokeWidth={7} /><path d="M-200 -680 Q-150 -520 -150 -340 M200 -680 Q150 -520 150 -340" stroke={HONG2} strokeWidth={6} fill="none" /><rect x={-20} y={-720} width={40} height={400} fill="#3A0E10" />
  <R x={-340} y={-320} w={680} h={60} f="#B8342A" k={9} /><path d="M-300 -260 V0 M300 -260 V0" stroke={LN} strokeWidth={30} /><path d="M-300 -260 V0 M300 -260 V0" stroke="#8E2A22" strokeWidth={18} /><R x={-320} y={-260} w={640} h={60} f="#A82A22" k={8} /><path d="M-280 -230 q40 -24 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke={VANG} strokeWidth={6} fill="none" />
  <P d="M-60 -320 L-70 -400 H70 L60 -320Z" f="#C89A3A" w={7} /><R x={-80} y={-410} w={160} h={20} f="#E8B03A" k={6} />{[-30, 0, 30].map((a, i) => <g key={a}><path d={`M${a} -410 L${a + i - 1} -480`} stroke="#C8281E" strokeWidth={5} /><circle cx={a + i - 1} cy={-482} r={4} fill="#FF8A30" /><path d={`M${a} -490 q${Math.sin(f / 15 + i) * 14} -40 0 -80`} stroke="#fff" strokeOpacity={0.4} strokeWidth={5} fill="none" /></g>)}
  {[-240, 240].map((a, i) => <g key={a}><R x={a - 12} y={-420} w={24} h={100} f="#F4E6C8" k={5} /><ellipse cx={a} cy={-436 + Math.sin(f / 4 + i) * 2} rx={10} ry={18} fill="#FFC040" /><Quang x={a} y={-440} r={110} k={0.9} c="#FFB040" /></g>)}
  {[-150, 150].map((a) => <g key={a}><path d={`M${a - 22} -320 Q${a - 30} -380 ${a} -390 Q${a + 30} -380 ${a + 22} -320Z`} fill="#E8E0F0" stroke={LN} strokeWidth={5} />{[-20, 0, 20].map((b, i) => <circle key={b} cx={a + b} cy={-410 - (i % 2) * 20} r={15} fill={["#F48AB0", "#FFF0F4", "#F2C230"][i]} stroke={LN} strokeWidth={4} />)}</g>)}
  {khay && <g transform="translate(110 -320)"><path d="M-80 0 H80 L70 12 H-70Z" fill="#D8DEE4" stroke={LN} strokeWidth={5} />{[-54, -18, 18, 54].map((a) => <Chai key={a} x={a} y={0} s={0.3} nhan={khay === "tro" ? "khong" : "vang"} />)}</g>}
</g>; };
/** điện thờ nhìn từ khách vào: ban thờ Chầu sau cùng, chiếu đỏ giữa, hầu dâng hai bên chiếu, cung văn bên trái; người trên chiếu y≈1560 */
const CDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), e: Expression = has("ngac") ? "surprised" : "neutral", gan = has("gan");
  if (has("cong")) return <CDienCong variant={variant} />;
  return <g><g transform={gan ? "translate(540 1300) scale(1.24) translate(-540 -1300)" : undefined}>
    <rect x={-300} y={-300} width={W + 600} height={1500} fill="#4A1A22" /><path d="M-300 -300 H1380 V180 H-300Z" fill="#2E0E16" />{[0, 1, 2].map((i) => <path key={i} d={`M-300 ${120 + i * 50} Q540 ${60 + i * 50} 1380 ${120 + i * 50}`} stroke="#6A2A2A" strokeWidth={22} fill="none" />)}
    {[110, 970].map((x) => <g key={x}><R x={x - 40} y={100} w={80} h={1120} f="#9A2A22" k={10} /><path d={`M${x - 20} 160 V1180`} stroke="#C8504A" strokeWidth={8} opacity={0.5} /><R x={x - 70} y={300} w={140} h={500} f="#D8B45A" k={0} o={0.12} />{[360, 560].map((v, k) => <path key={v} d={`M${x - 32} ${v} q32 ${k ? 40 : -40} 64 0`} stroke={VANG} strokeWidth={6} fill="none" />)}</g>)}
    <DayDen x0={110} y0={160} x1={970} y1={160} n={4} s={0.5} />
    <BanChau x={540} y={1040} s={0.92} khay={has("khayTro") ? "tro" : has("khay") ? "nhan" : undefined} />
    {/* nền gạch, chiếu đỏ */}<rect x={-300} y={1040} width={W + 600} height={1100} fill="#7A4A3A" stroke={LN} strokeWidth={9} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-300 ${1070 + i * i * 14} H1380`} stroke="#5E3628" strokeWidth={5} />)}
    <P d="M260 1240 H820 L940 1700 H140Z" f="#C8342A" w={9} /><path d="M260 1240 H820 L940 1700 H140Z" fill="none" stroke={VANG} strokeWidth={8} strokeDasharray="20 14" transform="translate(540 1470) scale(0.92) translate(-540 -1470)" />{[1300, 1380, 1480, 1590].map((v, i) => <path key={v} d={`M${260 - i * 30} ${v} H${820 + i * 30}`} stroke="#A82A22" strokeWidth={5} />)}
    {/* hầu dâng ngồi hai bên chiếu, cung văn bên trái ngoài chiếu */}<Ng who="hd1" x={210} y={1560} size={420} p="sit" seed={3} e={e} /><Ng who="hd2" x={880} y={1560} size={420} p="sit" flip seed={5} e={e} /><Ng who="cv" x={60} y={1500} size={420} p="sit" seed={8} />
    {/* thanh niên quay điện thoại */}{has("dt") && <g><Ng who="tn" x={1010} y={1360} size={480} p="hold" flip seed={2} e={e} /><Ng who="tn2" x={880} y={1330} size={440} p="hold" flip seed={6} e={e} />{[0, 1].map((i) => <circle key={i} cx={[930, 820][i]} cy={[1110, 1100][i]} r={6} fill="#FF3A3A" opacity={f % 30 < 15 ? 1 : 0.2} />)}</g>}
    {/* mâm lễ, khay trầu ở mép chiếu */}<g transform="translate(380 1660)"><ellipse rx={80} ry={20} fill="#E8B03A" stroke={LN} strokeWidth={6} />{[-40, 0, 40].map((a, i) => <circle key={a} cx={a} cy={-14} r={18} fill={["#E8503A", "#7AB848", "#F2C230"][i]} stroke={LN} strokeWidth={4} />)}</g>
    <Bui n={18} c="#FFC890" o={0.45} />{[300, 780].map((x, i) => <path key={x} d={`M${x} 1000 q${Math.sin(f / 20 + i) * 30} -200 0 -400 t0 -400`} stroke="#fff" strokeOpacity={0.12} strokeWidth={40} fill="none" />)}</g>
    {!has("khongKhach") && <Khach y={2000} />}<Oi k={0.45} c="#1A0408" /></g>;
};
/** từ chiếu nhìn ra cổng: cửa đền mở ra sân tối om, khách ngồi hai bên quay mặt vào. Người đứng y≈1700 */
const CDienCong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), e: Expression = has("ngac") ? "surprised" : "neutral";
  return <g><rect x={-300} y={-300} width={W + 600} height={2600} fill="#3E1620" />
    <rect x={300} y={360} width={480} height={860} fill="#04080E" stroke={LN} strokeWidth={14} /><Quang x={540} y={700} r={260} k={0.25} c="#6A8AA0" />{Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={340 + r01(i, 2) * 400} cy={420 + r01(i, 3) * 300} r={3} fill="#DDE8F0" opacity={0.3 + 0.3 * Math.sin(f / 9 + i)} />)}
    <DenLong x={300} y={340} s={0.7} i={1} /><DenLong x={780} y={340} s={0.7} i={4} />
    {[200, 880].map((x) => <g key={x}><R x={x - 50} y={200} w={100} h={1060} f="#9A2A22" k={10} /><path d={`M${x - 26} 240 V1220`} stroke="#C8504A" strokeWidth={8} opacity={0.5} /></g>)}
    <rect x={-300} y={1220} width={W + 600} height={900} fill="#7A4A3A" stroke={LN} strokeWidth={9} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-300 ${1250 + i * i * 14} H1380`} stroke="#5E3628" strokeWidth={5} />)}
    {[["d1", 60, 1420, 460, false], ["d6", 200, 1440, 480, false], ["d3", 880, 1440, 480, true], ["d8", 1020, 1420, 460, true], ["d2", -20, 1640, 620, false], ["d5", 1100, 1640, 620, true]].map(([w, x, y, s, l], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} p="sit" e={e} flip={l as boolean} seed={i * 4} />)}
    <Bui n={12} c="#FFC890" o={0.4} /><Oi k={0.55} c="#14040A" /></g>;
};

/* ---------- Kho sau quầy ---------- */
/** TÉC NHỰA XANH 1000 lít, vòi nước máy chảy vào. Gốc = giữa chân */
const Tec: React.FC<{ x: number; y: number; s?: number; chay?: boolean }> = ({ x, y, s = 1, chay = true }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={6} rx={200} ry={26} fill="#000" opacity={0.3} /><path d="M-170 0 V-430 Q-170 -490 0 -500 Q170 -490 170 -430 V0Z" fill="#2E7EC0" stroke={LN} strokeWidth={10} />{[-380, -260, -140].map((v) => <path key={v} d={`M-170 ${v} Q0 ${v + 24} 170 ${v}`} stroke="#1E5E98" strokeWidth={10} fill="none" />)}<path d="M-120 -460 Q-140 -200 -120 -20" stroke="#7AB8E8" strokeWidth={16} opacity={0.6} fill="none" /><ellipse cy={-500} rx={70} ry={18} fill="#1E5E98" stroke={LN} strokeWidth={7} />
  <path d="M260 -900 V-620 Q260 -580 220 -580 H60 V-540" stroke={LN} strokeWidth={30} fill="none" /><path d="M260 -900 V-620 Q260 -580 220 -580 H60 V-540" stroke="#C8D0D8" strokeWidth={18} fill="none" /><R x={190} y={-640} w={40} h={30} f="#E8B03A" k={5} /><path d="M210 -640 v-24" stroke={LN} strokeWidth={8} />
  {chay && <g>{[0, 1, 2].map((i) => <path key={i} d={`M${54 + i * 6} -536 Q${56 + Math.sin(f / 2 + i) * 3} -520 ${58 + i * 4} -500`} stroke="#BFE8F8" strokeWidth={8 - i * 2} fill="none" />)}{[0, 1, 2].map((i) => <ellipse key={i} cx={60} cy={-500} rx={10 + ((f + i * 10) % 30)} ry={(10 + ((f + i * 10) % 30)) * 0.3} fill="none" stroke="#BFE8F8" strokeWidth={3} opacity={1 - ((f + i * 10) % 30) / 30} />)}</g>}
  <R x={-80} y={-330} w={160} h={90} f="#F4F4F0" k={6} /><text x={0} y={-292} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={26} fill="#1E5E98" textAnchor="middle">1000 LÍT</text><text x={0} y={-258} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={600} fontSize={20} fill="#1E5E98" textAnchor="middle">nước sạch xã</text></g>; };
/** KHO: tường gạch tô dở, kệ sắt đầy chai, téc xanh, vòi nước máy, đèn tuýp, bàn dán nhãn, thùng vỏ chai, bao tải. Người ngồi y≈1660, đứng y≈1720. Vệt tròn giếng cũ ở giữa nền */
const CKho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem"), nhapNhay = dem && f % 97 < 3 ? 0.5 : 1, vang = has("vang");
  return <g><g transform={has("gan") ? "translate(600 1500) scale(1.3) translate(-600 -1500)" : undefined}><rect x={-300} y={-300} width={W + 600} height={1600} fill={dem ? "#4E5A58" : "#A8B4A8"} />{Array.from({ length: 14 }).map((_, j) => Array.from({ length: 10 }).map((_, i) => (i + j) % 3 === 0 ? <rect key={`${i}${j}`} x={-260 + i * 150 + (j % 2) * 70} y={-200 + j * 70} width={136} height={60} fill="none" stroke={dem ? "#3E4846" : "#8A968A"} strokeWidth={5} /> : null))}
    {/* cửa sổ song sắt, đèn tuýp */}{!dem && <g><R x={880} y={180} w={170} h={260} f="#FFF0C0" k={10} />{[920, 965, 1010].map((x) => <path key={x} d={`M${x} 180 V440`} stroke={LN} strokeWidth={8} />)}<path d="M880 440 L700 1300 H1200 L1050 440Z" fill="#FFF0C0" opacity={0.18} /></g>}
    {dem && <g><R x={880} y={180} w={170} h={260} f="#142024" k={10} />{[920, 965, 1010].map((x) => <path key={x} d={`M${x} 180 V440`} stroke={LN} strokeWidth={8} />)}</g>}
    <g opacity={nhapNhay}><R x={300} y={90} w={480} h={30} f="#F4FFF8" k={7} r={14} /><Quang x={540} y={160} r={dem ? 700 : 400} k={dem ? 1.3 : 0.6} c="#E8FFF0" /></g><path d="M330 90 V40 M750 90 V40" stroke={LN} strokeWidth={5} />
    {dem && Array.from({ length: 4 }).map((_, i) => <circle key={i} cx={540 + Math.sin(f / 7 + i * 2) * 120} cy={140 + Math.cos(f / 5 + i) * 40} r={5} fill="#E8E0C0" />)}
    {/* lịch tờ, bảng chấm công */}<R x={80} y={200} w={150} h={200} f="#F4F0E4" k={6} /><R x={80} y={200} w={150} h={50} f="#C8281E" k={6} /><text x={155} y={236} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={28} fill="#fff" textAnchor="middle">THÁNG 11</text><text x={155} y={350} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={90} fill="#2A2A2A" textAnchor="middle">23</text>
    {/* kệ sắt chai */}<g>{[440, 640, 840].map((v) => <g key={v}><path d={`M380 ${v} H840`} stroke={LN} strokeWidth={14} /><path d={`M380 ${v} H840`} stroke="#9AA4AA" strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <Chai key={i} x={410 + i * 50} y={v - 4} s={0.38} nhan={has("nhan") ? (i % 3 === 0 ? "hong" : "khong") : vang && v === 440 ? "vang" : "hong"} />)}</g>)}<path d="M380 300 V1000 M840 300 V1000" stroke={LN} strokeWidth={12} /></g>
    <Tec x={130} y={1240} s={0.78} chay={!has("khongChay")} />
    {/* nền xi măng */}<rect x={-300} y={1160} width={W + 600} height={1000} fill={dem ? "#6A706C" : "#B8B8B0"} stroke={LN} strokeWidth={9} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * 1000} ${1200 + r01(i, 2) * 500} l${40 + r01(i, 3) * 80} ${10 + r01(i, 4) * 30}`} stroke={dem ? "#555A56" : "#9A9A92"} strokeWidth={4} />)}
    {/* vệt tròn chỗ giếng cũ */}<g><ellipse cx={600} cy={1440} rx={250} ry={70} fill="none" stroke={dem ? "#4E5450" : "#9A9A92"} strokeWidth={has("vet") ? 14 : 8} /><ellipse cx={600} cy={1440} rx={226} ry={60} fill={dem ? "#626864" : "#ACACA4"} opacity={0.8} />{has("vet") && <path d="M380 1430 q30 -10 60 4 M700 1460 q40 6 80 -6" stroke="#4A4E4A" strokeWidth={5} fill="none" />}</g>
    {/* thùng vỏ chai, bao tải, cuộn nhãn */}<g transform="translate(960 1250)"><R x={-120} y={-160} w={240} h={160} f="#C8A070" k={8} /><text x={0} y={-80} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={30} fill="#5A3A1A" textAnchor="middle">VỎ CHAI</text>{[-80, -30, 20, 70].map((a) => <Chai key={a} x={a} y={-150} s={0.3} nhan="khong" r={a / 10} />)}</g>
    <g transform="translate(830 1180)"><path d="M-50 0 Q-60 -120 0 -140 Q60 -120 50 0Z" fill="#E8D8B0" stroke={LN} strokeWidth={6} /><path d="M-30 -60 h60 M-34 -30 h68" stroke="#A89070" strokeWidth={4} /></g>
    {/* bàn dán nhãn tiền cảnh: chai, cuộn nhãn */}<g><R x={-300} y={1690} w={520} h={300} f="#8A6A4A" k={9} />{[-120, -40, 40, 120].map((a, i) => <Chai key={a} x={a} y={1700} s={0.62} nhan={has("nhan") && i % 2 ? "khong" : vang ? "vang" : "hong"} />)}{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-210 + i * 90} ${1700})`}><ellipse cx={0} cy={-34} rx={36} ry={36} fill={vang ? VANG : HONG} stroke={LN} strokeWidth={6} /><circle cy={-34} r={12} fill="#F4F0E4" stroke={LN} strokeWidth={4} /></g>)}</g>
    {has("nhan") && Array.from({ length: 34 }).map((_, i) => <Nhan key={i} x={300 + r01(i, 1) * 760} y={1240 + r01(i, 2) * 440} r={r01(i, 3) * 360} s={0.5} chu={false} />)}
    {!dem && <Bui n={14} c="#FFF4D0" o={0.4} />}</g><Oi k={dem ? 0.5 : 0.25} c="#0A1412" /></g>;
};

/* ---------- Bìa ---------- */
/** Bìa: cổng đền đêm, ông Phồn áo vest chỉ ra cổng, ông Khởi gầy ôm cái bát sứt; chữ dồn nửa dưới (bo: duoi) */
const CBia: React.FC = () => <g><CCong variant="dong" /><g transform="translate(540 1130) scale(1.18) translate(-540 -1130)"><Bong x={330} y={1250} w={150} o={0.4} /><Ng who="phon" x={330} y={1250} size={820} e="angry" p="point" them={{ tap: "nuocGiengVest nuocGiengMiengPhon" }} /><Bong x={800} y={1270} w={130} o={0.4} /><Ng who="khoi" x={800} y={1270} size={760} e="sad" p="hug" flip them={{ tap: "nuocGiengRau nuocGiengBatOm" }} /></g><DaiToi y={1180} h={900} k={0.84} /></g>;

export const DEN_BG: Record<string, BgTap> = {
  nuocGiengCong: { label: "Cổng tam quan Đền Giếng Chầu đêm tiệc, đèn lồng đỏ giăng, trong sân sáng đèn đông người; người đứng y≈1700", outdoor: true, variants: { dong: "thêm người làng đứng hai bên", ngac: "(dong) người làng sững sờ", tn: "thanh niên giơ điện thoại bên phải", gan: "máy gần" }, render: (v) => <CCong variant={v} /> },
  nuocGiengSan: { label: "Sân đền nhìn chéo: mặt đền trái, quầy kính NƯỚC GIẾNG CHẦU sáng đèn giữa phải, tháp chai nhãn hồng; người đứng y≈1720", outdoor: true, variants: { dem: "đêm (mặc định)", ngay: "ban ngày", hang: "khách xếp hàng mua", gan: "máy gần quầy", khongGia: "bỏ biển giá" }, render: (v) => <CSan variant={v} /> },
  nuocGiengDien: { label: "Điện thờ đêm tiệc: ban thờ Chầu Chín rèm hồng (không tượng), chiếu đỏ, hầu dâng hai bên, cung văn bên trái, khách quay lưng mép dưới; thanh đồng ngồi trên chiếu y≈1560", variants: { khay: "khay chai nhãn vàng trên ban", khayTro: "khay chai trơ không nhãn trên ban", dt: "hai thanh niên giơ điện thoại quay", ngac: "người trong điện sững sờ", gan: "máy gần", khongKhach: "bỏ hàng khách mép dưới", cong: "nhìn ngược ra cửa: sân tối om, khách hai bên" }, render: (v) => <CDien variant={v} /> },
  nuocGiengKho: { label: "Kho sau quầy: kệ chai nhãn hồng, téc nhựa xanh nối vòi nước máy, đèn tuýp, bàn dán nhãn tiền cảnh trái, vệt tròn giếng cũ giữa nền; người ngồi y≈1660", variants: { dem: "đêm, chỉ đèn tuýp, thiêu thân", nhan: "nhãn bong rơi đầy sàn, chai trơ", vang: "lô nhãn viền vàng", vet: "vệt tròn giếng cũ rõ", khongChay: "vòi khóa", gan: "máy gần" }, render: (v) => <CKho variant={v} /> },
  nuocGiengBia: { label: "Bìa: cổng đền đêm, ông Phồn chỉ ra cổng, ông Khởi ôm bát sứt", outdoor: true, render: () => <CBia /> },
};
export { BanChau, Tec };
