import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Ban, Bui, CHAM, CHAM2, Chieu, Cot, Cu, DO, DO2, Gan, Ghim, H, Hang, KhanRoi, Khung, len, LN, Nen, Ng, Nha, P, Quang, r01, Sen, SON, Toi, Tran, TRANG, Trum, Tuong_, useHas, useUid, VANG, W } from "./TungKhanChung";

/* ĐIỆN CỤ ĐÍNH: một gian điện cổ, sáu góc nhìn. Tường chàm in sen vàng, sơn then thếp vàng, nón công đồng treo xà, đôi rắn Ông Lốt, chiếu Hới in hoa.
 * tungKhanDien nhìn thẳng ban · tungKhanNgang nhìn ngang (ban bên trái) · tungKhanCua nhìn ngược ra cửa · tungKhanSau từ sau lưng người trùm khăn · tungKhanRem từ sau rèm · tungKhanMoi cận trước ban · tungKhanMo cái chiếu trong mơ */
const Cungvan: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => <Ng who="cv" x={x} y={y} size={size} p="sit" seed={2} />;

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), ngay = has("ngay"), dung = has("dung"), k = has("gan") ? 1.42 : 1;
  return <Khung><Gan k={k} cy={has("gan") ? 1000 : 1100}>
    <Tuong_ y={1290} c={ngay ? "#4F63B4" : CHAM} /><Cot x={-20} y={1300} h={1500} w={96} /><Cot x={1100} y={1300} h={1500} w={96} /><Tran y={has("gan") ? 60 : 130} />
    <Ban x={540} y={1280} s={0.86} dung={dung} khan={has("khanGap")} /><Nha y={1290} c={ngay ? "#B5694E" : undefined} />
    <Chieu a={215} b={865} c={1090} d={-10} y0={1350} y1={1850} />
    {has("nen") && [0, 1, 2, 3].map((i) => <g key={i}><Nen x={170 - i * 62} y={1430 + i * 112} s={0.8 + i * 0.13} dung={dung} /><Nen x={910 + i * 62} y={1430 + i * 112} s={0.8 + i * 0.13} dung={dung} /></g>)}
    {has("hd") && <g><Ng who="hd1" x={236} y={1500} size={500} p="sit" seed={1} /><Ng who="hd2" x={836} y={1500} size={500} p="sit" flip seed={3} /></g>}
    {has("trum") && <Trum x={540} y={1580} s={0.82} />}{has("khanRoi") && <KhanRoi x={540} y={1600} s={0.9} />}
    {has("cv") && <Cungvan x={930} y={1760} size={560} />}
    {has("lung") && <Hang y={2080} size={760} n={3} x0={40} x1={1040} seed={1} back p={["kneel"]} loc="brightness(0.72)" />}
    {ngay && <P d="M-240 -240 L300 -240 L-240 1300Z" f="#FFF0C0" s="none" o={0.16} />}</Gan>
    <Bui n={16} />{!ngay && <Toi k={0.5} />}</Khung>;
};

/** cửa sổ chấn song nhìn ra đêm */
const CuaSo: React.FC<{ x: number; y: number; w?: number; h?: number; ngay?: boolean }> = ({ x, y, w = 250, h = 380, ngay }) => <g><rect x={x} y={y} width={w} height={h} fill={ngay ? "#BFE0EC" : "#0E1440"} stroke={LN} strokeWidth={9} />{ngay ? <path d={`M${x + 6} ${y + h - 80} q${w * 0.25} -70 ${w * 0.5} -10 t${w * 0.45} -10 V${y + h - 6} H${x + 6}Z`} fill="#7FB86A" /> : <g><circle cx={x + w * 0.64} cy={y + 96} r={38} fill="#FFF3C4" /><circle cx={x + w * 0.24} cy={y + 180} r={4} fill="#fff" /><circle cx={x + w * 0.4} cy={y + 60} r={4} fill="#fff" /></g>}{[0.17, 0.33, 0.5, 0.67, 0.83].map((k) => <path key={k} d={`M${x + w * k} ${y} V${y + h}`} stroke={SON} strokeWidth={13} />)}<rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} fill="none" stroke={VANG} strokeWidth={9} /></g>;
const Ngang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), ngay = has("ngay"), dung = has("dung"), g = has("gan");
  const di = len(f, 0, 150, 860, 560);
  return <Khung><Gan k={g ? 1.5 : 1} cx={440} cy={1300} dx={g ? 60 : 0} dy={g ? 60 : 0}>
    <Tuong_ y={1250} c={ngay ? "#4F63B4" : CHAM} /><CuaSo x={470} y={480} ngay={ngay} /><CuaSo x={860} y={480} ngay={ngay} /><Cot x={410} y={1260} h={1500} w={70} /><Cot x={796} y={1260} h={1500} w={70} /><Tran y={110} ran={false} />
    <Nha y={1250} c={ngay ? "#B5694E" : undefined} vx={-200} />
    <g transform="translate(-150 1330) skewY(3)"><Ban x={0} y={0} s={0.9} dung={dung} /></g>
    <Chieu a={250} b={1500} c={1700} d={60} y0={1400} y1={1810} hoa={[[0.25, 0.4], [0.52, 0.55], [0.76, 0.35]]} />
    {has("nen") && [0, 1, 2, 3, 4].map((i) => <Nen key={i} x={330 + i * 170} y={1420} s={0.85} dung={dung} />)}
    {has("hd") && <Ng who="hd1" x={300} y={1560} size={540} p="sit" seed={1} />}{has("cv") && <Cungvan x={960} y={1510} size={500} />}
    {has("trum") && <Trum x={320} y={1720} s={0.98} />}
    {has("khanRoi") && <KhanRoi x={300} y={1760} s={0.72} />}
    {has("lay") && [[1000, 1560, 0.72, "#7FB0C8", "#6A6468"], [820, 1640, 0.88, "#D8743C", "#1D1820"], [1010, 1760, 1.02, "#8A6A9E", "#D6D2CC"], [730, 1800, 1.1, "#7A9A56", "#8A848A"]].map(([x, y, s, c, t], i) => <Lay key={i} x={x as number} y={y as number} s={s as number} ao={c as string} toc={t as string} i={i} />)}
    {has("khoc") && <Hang y={1700} size={560} n={4} x0={520} x1={1120} e={["cry", "cry", "sad"]} p={["sit"]} seed={2} flip />}
    {has("khach") && <Hang y={1500} size={480} n={4} x0={500} x1={1100} e={has("ngo") ? ["surprised"] : ["neutral", "happy"]} p={["sit"]} seed={5} flip />}
    {has("di") && <g transform={`translate(0 ${-Math.abs(Math.sin(f / 9)) * (f < 150 ? 10 : 0)})`}><Trum x={di} y={1440} s={1.02} dung /></g>}
    </Gan><Bui n={14} />{!ngay && <Toi k={0.45} />}</Khung>;
};
/** người khách lạy rạp, đầu quay về bên trái: gốc = giữa đáy */
export const Lay: React.FC<{ x: number; y: number; s?: number; ao: string; toc: string; i?: number }> = ({ x, y, s = 1, ao, toc, i = 0 }) => { const f = useCurrentFrame(), n = Math.max(0, Math.sin(f / 22 + i * 1.1)) * 9; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cx={0} cy={4} rx={170} ry={16} fill="#000" opacity={0.25} /><path d="M40 0 Q52 -56 128 -52 Q176 -40 170 0Z" fill="#3A3440" stroke={LN} strokeWidth={8} /><g transform={`rotate(${n} 130 -20)`}><path d="M150 -20 Q160 -120 70 -128 Q-24 -128 -58 -50 L-30 -16 Q40 -40 90 -14Z" fill={ao} stroke={LN} strokeWidth={8} /><path d="M-30 -60 Q-70 -20 -128 -14" stroke={LN} strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M-30 -60 Q-70 -20 -128 -14" stroke={ao} strokeWidth={27} fill="none" strokeLinecap="round" /><circle cx={-134} cy={-13} r={14} fill="#E2B892" stroke={LN} strokeWidth={6} /><circle cx={-74} cy={-62} r={45} fill={toc} stroke={LN} strokeWidth={8} /><circle cx={-54} cy={-100} r={17} fill={toc} stroke={LN} strokeWidth={6} /></g></g>; };

/** nhìn ngược ra cửa giữa. loan = khách đứng dậy chỉ trỏ · im = khách dạt hai bên lặng đi · ngoi = khách ngồi · xe = người dẫn đẩy xe lăn vào */
const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = has("gan");
  const v = has("lan") ? len(f, 0, 100, 0, 1) : 1, xy = 1360 + v * 330, xs = 1 + v * 0.75;
  return <Khung><Gan k={g ? 1.5 : 1} cx={540} cy={1250}>
    <Tuong_ y={1240} chan={190} /><Tran y={70} ran={false} />
    <rect x={318} y={470} width={444} height={770} fill="#0D1238" stroke={LN} strokeWidth={12} />{Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={340 + r01(i, 2) * 400} cy={490 + r01(i, 6) * 330} r={2 + r01(i, 4) * 3} fill="#E6ECFF" opacity={0.5 + 0.4 * Math.sin(f / 14 + i)} />)}<circle cx={650} cy={590} r={44} fill="#FFF3C4" />
    {[400, 690].map((a, i) => <g key={a}><path d={`M${a} 1130 V${760 + i * 40}`} stroke="#2A3050" strokeWidth={18} />{[-60, -28, 0, 28, 60].map((q) => <path key={q} d={`M${a} ${760 + i * 40} q${q} -40 ${q * 1.5} ${10 + Math.abs(q) * 0.5}`} stroke="#22402E" strokeWidth={15} fill="none" strokeLinecap="round" />)}</g>)}<path d="M324 1120 H756 V1234 H324Z" fill="#3A3E62" /><path d="M324 1120 H756" stroke={LN} strokeWidth={6} />
    {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 222} 0) scale(${k} 1)`}><path d="M0 460 L156 420 V1300 L0 1240Z" fill="#6A2E34" stroke={LN} strokeWidth={10} /><path d="M26 500 L130 474 V800 L26 812Z M26 850 L130 846 V1250 L26 1204Z" fill="#8A3E3E" stroke={VANG} strokeWidth={6} /><g transform="translate(78 700)"><Sen s={0.8} w={8} /></g></g>)}<rect x={288} y={420} width={504} height={56} fill={SON} stroke={LN} strokeWidth={9} /><path d="M310 448 H770" stroke={VANG} strokeWidth={8} strokeDasharray="30 16" />
    <Nha y={1240} /><Chieu a={330} b={750} c={1010} d={70} y0={1500} y1={1960} />
    {has("ngoi") && <g><Hang y={1500} size={470} n={2} x0={-20} x1={330} p={["sit"]} e={["happy", "neutral"]} seed={1} /><Hang y={1500} size={470} n={2} x0={750} x1={1100} p={["sit"]} e={["neutral", "happy"]} seed={4} /></g>}
    {has("loan") && <g><Hang y={1470} size={620} n={3} x0={-60} x1={420} p={["point", "wave", "point"]} e={["angry", "angry", "surprised"]} seed={1} /><Hang y={1470} size={620} n={3} x0={660} x1={1140} p={["wave", "point", "wave"]} e={["angry", "surprised", "angry"]} seed={3} /><Hang y={1830} size={740} n={2} x0={-60} x1={190} p={["point"]} e={["angry"]} seed={6} flip={false} /><Hang y={1830} size={740} n={2} x0={890} x1={1140} p={["wave", "point"]} e={["angry"]} seed={0} flip /></g>}
    {has("im") && <g><Hang y={1490} size={600} n={3} x0={-90} x1={330} e={["sad", "surprised", "sad"]} seed={1} flip={false} /><Hang y={1490} size={600} n={3} x0={750} x1={1170} e={["surprised", "sad", "sad"]} seed={3} flip /></g>}
    {has("xe") && <g transform={`translate(540 ${xy}) scale(${xs})`}><Ng who="toi" x={0} y={-16} size={430} p="hold" e="sad" /><Cu x={0} y={0} s={0.82} mat="mo" /></g>}
    {has("cu") && <Cu x={250} y={1800} s={1.95} mat="khoc" cui={13} />}
    {has("cuTrai") && <Cu x={270} y={1760} s={2} mat={has("chia") ? "khoc" : "mo"} nhin={2} tay={has("chia") ? [222, 190] : undefined} trongTay={has("chia") ? <KhanRoi x={6} y={26} s={0.24} ghim={false} /> : undefined} />}
    {has("khanRoi") && <KhanRoi x={560} y={1800} s={0.62} />}
    </Gan><Toi k={0.45} /></Khung>;
};

/** TỪ SAU LƯNG người trùm khăn: khăn trượt dần, nến thẳng tắp; Ánh và khách ở phía trước nhìn lên. truot = khăn trượt (khung 18 → 130) */
const Sau: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid(), t = has("truot") ? len(f, 18, 126, 0, 1) : 0, u = t * t * (3 - 2 * t), l = Math.sin(f / 26) * 4;
  const y0 = 640 + u * 830, w = 190 + u * 70, cao = 760 * (1 - u) + 170 * u, day = y0 + cao;
  return <Khung><Gan k={1.06} cy={1200}>
    <Tuong_ y={1050} chan={150} /><Tran y={30} ran={false} /><Cot x={60} y={1060} h={1300} w={76} /><Cot x={1020} y={1060} h={1300} w={76} /><Nha y={1050} /><Chieu a={330} b={750} c={1190} d={-110} y0={1120} y1={1900} hoa={[[0.12, 0.6], [0.88, 0.6]]} />
    <Hang y={1130} size={420} n={3} x0={90} x1={400} p={["sit"]} e={["surprised"]} seed={2} /><Hang y={1130} size={420} n={3} x0={680} x1={990} p={["sit"]} e={["surprised"]} seed={5} />
    <Ng who="anh" x={300} y={1400} size={640} p="kneel" e={u > 0.35 ? "surprised" : "neutral"} seed={2} />
    <Ng who="cuong" x={890} y={1370} size={760} e={u > 0.35 ? "surprised" : "angry"} flip seed={5} />
    {[0, 1, 2].map((i) => <g key={i}><Nen x={150 - i * 62} y={1420 + i * 170} s={1.15 + i * 0.3} dung h={120} /><Nen x={930 + i * 62} y={1420 + i * 170} s={1.15 + i * 0.3} dung h={120} /></g>)}
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4523E" /><stop offset="45%" stopColor={DO} /><stop offset="100%" stopColor={DO2} /></linearGradient></defs>
    {/* lưng Huyền: áo trắng, tóc dài */}
    <g strokeLinejoin="round"><ellipse cx={540} cy={1660} rx={330} ry={34} fill="#000" opacity={0.3} /><path d="M330 1100 Q540 1010 750 1100 Q800 1360 830 1640 Q540 1700 250 1640 Q280 1360 330 1100Z" fill={TRANG} stroke={LN} strokeWidth={12} /><path d="M420 1200 Q390 1420 370 1640 M660 1200 Q690 1420 710 1640" stroke="#D8CBB0" strokeWidth={10} fill="none" />
      <path d={`M540 690 Q706 690 704 860 Q712 1180 ${670 + l} 1400 Q540 1440 ${410 + l} 1400 Q368 1180 376 860 Q374 690 540 690Z`} fill="#1D1820" stroke={LN} strokeWidth={12} /><path d={`M540 700 V800 M470 740 Q430 1000 ${452 + l} 1380 M610 740 Q650 1000 ${628 + l} 1380 M540 860 V1400`} stroke="#4A3E58" strokeWidth={9} fill="none" /></g>
    {/* tấm khăn */}
    {u < 0.97 ? <g strokeLinejoin="round"><path d={`M540 ${y0} C${540 + w} ${y0} ${540 + w * 1.05} ${y0 + cao * 0.3} ${540 + w * 1.12} ${y0 + cao * 0.5} Q${540 + w * 1.3} ${day - 40} ${540 + w * 1.42} ${day} Q540 ${day + 60} ${540 - w * 1.42} ${day} Q${540 - w * 1.3} ${day - 40} ${540 - w * 1.12} ${y0 + cao * 0.5} C${540 - w * 1.05} ${y0 + cao * 0.3} ${540 - w} ${y0} 540 ${y0}Z`} fill={`url(#${id})`} stroke={LN} strokeWidth={12} />
      <path d={`M${540 - w * 0.6} ${y0 + 60} Q${540 - w * 0.9} ${y0 + cao * 0.6} ${540 - w} ${day - 10} M${540 + w * 0.6} ${y0 + 60} Q${540 + w * 0.9} ${y0 + cao * 0.6} ${540 + w} ${day - 10}`} stroke={DO2} strokeWidth={11} fill="none" opacity={0.7} /><path d={`M${540 - w * 1.36} ${day - 26} Q540 ${day + 32} ${540 + w * 1.36} ${day - 26}`} stroke={VANG} strokeWidth={14} fill="none" />{Array.from({ length: 13 }).map((_, i) => { const q = i / 12; return <path key={i} d={`M${540 - w * 1.38 + w * 2.76 * q} ${day - 2 + Math.sin(q * 3.14) * 30} v36`} stroke={VANG} strokeWidth={10} strokeLinecap="round" />; })}
      <g opacity={1 - u * 0.4} transform={`translate(540 ${y0 + cao * 0.62}) scale(1 ${1 - u * 0.7})`}><Sen s={2} w={6} /></g><Ghim x={540 - w * 0.98 - u * 90} y={y0 + 130 * (1 - u * 0.5)} r={-60} s={1.2} /><Ghim x={540 + w * 0.98 + u * 90} y={y0 + 130 * (1 - u * 0.5)} r={60} s={1.2} /></g> : <KhanRoi x={540} y={1690} s={1.3} />}
    {/* ánh sáng dịu nơi khăn trượt */}{t > 0 && <Quang x={540} y={y0 + 90} r={380} k={0.5 * (1 - u * 0.6)} c="#FFE7A8" />}
    </Gan><Toi k={0.4} /></Khung>;
};

/** SAU RÈM: cụ Đính đứng sau tấm rèm nhìn ra chiếu. gan = cận mặt cụ, tối lại; khong = không vẽ cụ */
const Rem: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = has("gan"), l = Math.sin(f / 28) * 8;
  const toi = g ? len(f, 20, 120, 0.12, 0.42) : 0;
  return <Khung>
    <g transform={g ? "translate(520 -60) scale(.9)" : "translate(150 60) scale(1)"}><Tuong_ y={1200} chan={170} c="#5468BC" /><Tran y={90} ran={false} /><Nha y={1200} c="#B5694E" /><Chieu a={220} b={860} c={1080} d={0} y0={1300} y1={1720} />
      <Quang x={540} y={1100} r={620} k={0.9} c="#FFE0A0" />
      <Hang y={1290} size={400} n={2} x0={120} x1={400} p={["sit"]} e={["cry", "surprised"]} seed={2} /><Hang y={1290} size={400} n={2} x0={690} x1={960} p={["sit"]} e={["surprised", "cry"]} seed={5} />
      <Ng who="huyen17" x={540} y={1560} size={760} p="hold" e="happy" /></g>
    {/* rèm */}
    {[[-240, g ? 760 : 420], [g ? 1010 : 1000, 1340]].map(([a, b], j) => { const n = Math.round((b - a) / 90); return <g key={j}><path d={`M${a} -60 H${b} Q${b - 40 + l} 700 ${b + l} 2000 H${a}Z`} fill="#A8702A" stroke={LN} strokeWidth={12} />{Array.from({ length: n }).map((_, i) => <path key={i} d={`M${a + 50 + i * 90} -40 Q${a + 30 + i * 90 + l} 800 ${a + 56 + i * 90 + l} 2000`} stroke={i % 2 ? "#7A4C18" : "#D8A04A"} strokeWidth={i % 2 ? 14 : 9} fill="none" opacity={0.8} />)}<path d={`M${j ? a + 22 : b - 26} -40 Q${(j ? a - 6 : b - 62) + l} 700 ${(j ? a + 22 : b - 26) + l} 2000`} stroke={VANG} strokeWidth={12} fill="none" /></g>; })}
    <rect x={-60} y={-60} width={W + 120} height={180} fill={SON} stroke={LN} strokeWidth={10} /><path d="M-60 92 H1140" stroke={VANG} strokeWidth={9} strokeDasharray="34 18" />
    {!has("khong") && (g ? <g style={{ filter: `brightness(${1 - toi})` }}><Ng who="dinh" x={350} y={2130} size={1720} e="angry" /></g> : <g style={{ filter: "brightness(.78)" }}><Ng who="dinh" x={210} y={1900} size={1180} e="neutral" /></g>)}
    {g && <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#0C0A28" opacity={toi * 0.7} />}<Toi k={g ? 0.6 : 0.35} /></Khung>;
};

/** cận trước ban, đèn nến nhòe: nền cảnh 1 và cảnh nói tay đôi. bia = khăn trượt nửa mặt (nền bìa) */
const Moi: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(); return <Khung>
  <g style={{ filter: "blur(5px)" }}><Gan k={1.5} cx={540} cy={860}><Tuong_ y={1290} /><Ban x={540} y={1240} s={0.98} dung /></Gan></g><Nha y={1520} /><Chieu a={90} b={990} c={1330} d={-250} y0={1500} y1={2050} hoa={[[0.86, 0.3], [0.12, 0.3]]} />
  {Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={60 + r01(i, 2) * 960} cy={260 + r01(i, 3) * 980} r={20 + r01(i, 4) * 36} fill="#FFD27A" opacity={0.16 + 0.08 * Math.sin(f / 15 + i)} />)}
  {has("nen") && [[70, 1640], [1010, 1640], [190, 1530], [890, 1530]].map(([x, y], i) => <Nen key={i} x={x} y={y} s={i < 2 ? 1.7 : 1.15} dung h={130} />)}
  {has("bia") && <Bia />}{has("trum") && <Trum x={540} y={1500} s={1.5} />}
  <Toi k={0.5} /></Khung>; };
/** hình bìa: nửa khăn còn phủ, nửa mặt cô gái lộ ra */
const Bia: React.FC = () => <g transform="translate(560 1190) scale(0.84) translate(-540 -1190)"><Ng who="huyenTrang" x={540} y={1940} size={2050} e="sad" p="sit" /><g strokeLinejoin="round"><path d="M600 236 Q300 200 250 520 Q200 800 60 1240 Q300 1330 560 1290 Q610 1000 566 760 Q540 500 600 236Z" fill={DO} stroke={LN} strokeWidth={16} /><path d="M360 330 Q270 700 190 1230 M470 290 Q400 700 380 1280" stroke={DO2} strokeWidth={14} fill="none" /><path d="M330 330 Q290 420 280 540" stroke="#FF9A84" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M76 1206 Q310 1296 552 1254" stroke={VANG} strokeWidth={20} fill="none" />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${74 + i * 48} ${1246 + Math.sin(i / 3.4) * 48} v58`} stroke={VANG} strokeWidth={14} strokeLinecap="round" />)}<path d="M596 250 Q548 500 574 760 Q604 1000 556 1280" stroke={VANG} strokeWidth={16} fill="none" /><g transform="translate(420 860) rotate(6)"><Sen s={2} w={6} /></g><Ghim x={286} y={470} r={-60} s={2} /></g></g>;

/** CÁI CHIẾU TRONG MƠ: nền tối, một vệt sáng rọi xuống chiếu trống; Huyền đứng quay lưng ở mép */
const Mo: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(); return <Khung><rect x={-240} y={-240} width={W + 480} height={H + 480} fill="#171442" />{Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={r01(i, 1) * 1080} cy={r01(i, 2) * 1050} r={2 + r01(i, 3) * 4} fill="#C8D0FF" opacity={0.35 + 0.35 * Math.sin(f / 16 + i)} />)}
  <path d="M430 -240 H650 L1010 1420 H70Z" fill="#FFE9A8" opacity={0.2 + 0.03 * Math.sin(f / 12)} /><path d="M490 -240 H590 L820 1420 H260Z" fill="#FFF6D0" opacity={0.24} /><ellipse cx={540} cy={1300} rx={620} ry={220} fill="#5A5AA0" opacity={0.5} />
  <g transform={`translate(0 ${Math.sin(f / 24) * 9})`}><Chieu a={290} b={790} c={960} d={120} y0={1130} y1={1420} /><g transform="translate(0 0)">{!has("trong") && <KhanRoi x={540} y={1300} s={0.6} />}</g></g>
  <Ng who="huyen17" x={540} y={1800} size={760} back p="idle" /><Bui n={30} o={0.8} /><Toi k={0.5} c="#0A0826" /></Khung>; };
export { CHAM2 };

export const DIEN_BG: Record<string, BgTap> = {
  tungKhanDien: { label: "Điện cụ Đính nhìn thẳng ban Tam tòa (tường chàm in sen vàng, cửa võng vàng, ba tượng phủ khăn, nón công đồng, rắn Ông Lốt, chiếu Hới); ngồi chiếu x≈0.5 y≈1600, đứng bên y≈1720", variants: { ngay: "ban ngày", gan: "gần", trum: "người trùm khăn đỏ ngồi giữa chiếu", hd: "hai hầu dâng ngồi hai bên", cv: "cung văn ngồi cạnh chiếu", lung: "khách quỳ quay lưng ở mép dưới", nen: "hai hàng nến dưới đất", dung: "lửa nến đứng thẳng tắp", khanRoi: "khăn nằm trên chiếu", khanGap: "khăn gấp đặt trên ban" }, render: (v) => <Dien variant={v} /> },
  tungKhanNgang: { label: "Điện cụ Đính nhìn ngang, ban ở bên trái, chiếu chạy ngang; người ngồi y≈1720", variants: { ngay: "ban ngày", gan: "gần", trum: "người trùm khăn ngồi bên trái", di: "người trùm khăn bước ra chiếu", lay: "khách lạy rạp bên phải", khach: "hàng khách ngồi phía sau", ngo: "(với khach) ngỡ ngàng", khoc: "khách chảy nước mắt", hd: "hầu dâng", cv: "cung văn", nen: "hàng nến", dung: "lửa nến đứng thẳng", khanRoi: "khăn nằm trên chiếu" }, render: (v) => <Ngang variant={v} /> },
  tungKhanCua: { label: "Điện cụ Đính nhìn ngược ra cửa giữa, đêm trăng; người đứng y≈1750", variants: { gan: "gần", ngoi: "khách ngồi hai bên", loan: "khách đứng dậy chỉ trỏ, la ó", im: "khách dạt hai bên, lặng đi", xe: "người dẫn đẩy cụ Đính ngồi xe lăn", lan: "(với xe) xe đang lăn vào", cu: "cụ ngồi xe lăn bên trái, cúi đầu khóc", cuTrai: "cụ ngồi xe lăn bên trái, nhìn sang phải", chia: "(với cuTrai) cụ chìa tấm khăn đỏ", khanRoi: "khăn nằm trên chiếu" }, render: (v) => <Cua variant={v} /> },
  tungKhanSau: { label: "Từ sau lưng người trùm khăn nhìn ra: Ánh, Cường, khách; nến thẳng tắp (người vẽ sẵn)", variants: { truot: "khăn tự trượt chậm khỏi đầu, lộ mái tóc dài" }, render: (v) => <Sau variant={v} /> },
  tungKhanRem: { label: "Sau rèm: cụ Đính nhìn ra chiếu, Huyền 17 tuổi đứng giữa vầng sáng (người vẽ sẵn)", variants: { gan: "cận mặt cụ, tối dần", khong: "không có cụ" }, render: (v) => <Rem variant={v} /> },
  tungKhanMoi: { label: "Cận trước ban, nền nhòe đèn nến; người ngồi size 1300 y≈1720", variants: { nen: "bốn cây nến thẳng tắp", trum: "người trùm khăn to giữa khung", bia: "nền bìa: khăn trượt, lộ nửa mặt" }, render: (v) => <Moi variant={v} /> },
  tungKhanMo: { label: "Cái chiếu trong mơ: vệt sáng rọi xuống chiếu, Huyền đứng quay lưng", variants: { trong: "chiếu trống" }, render: (v) => <Mo variant={v} /> },
};
