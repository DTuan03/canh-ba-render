import React from "react";
import { useCurrentFrame } from "remotion";
import { BatHuong, CayDa, DauKhach, DayNui, DenDo, DO, DO2, FONT, H, Hom, KhoiBo, LINE, MAU, Na, Nen, Ng, Oi, Quang, r01, Troi, useHas, useUid, VANG, W } from "./DenMoiChung";

/* Trong nhà, tập "ngoi-den-moi-xay": gian thờ mới sơn đỏ chót (đèn nháy, na chất tháp, hòm công đức to như cái tủ), cửa đền nhìn ra gốc đa, phòng họp, mâm rượu. */

const Cot: React.FC<{ x: number; y0?: number; y1?: number; w?: number }> = ({ x, y0 = 0, y1 = 1290, w = 78 }) => {
  const id = useUid();
  return <g><clipPath id={id}><rect x={x - w / 2} y={y0} width={w} height={y1 - y0} /></clipPath><rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={DO} stroke={LINE} strokeWidth={6} /><g clipPath={`url(#${id})`}><path d={`M${x - w / 2} ${y0 + 60} ${Array.from({ length: 12 }).map((_, i) => `Q${x + (i % 2 ? -1 : 1) * w * 0.9} ${y0 + 110 + i * 110} ${x + (i % 2 ? -1 : 1) * w * 0.1} ${y0 + 160 + i * 110}`).join(" ")}`} stroke={LINE} strokeWidth={30} fill="none" /><path d={`M${x - w / 2} ${y0 + 60} ${Array.from({ length: 12 }).map((_, i) => `Q${x + (i % 2 ? -1 : 1) * w * 0.9} ${y0 + 110 + i * 110} ${x + (i % 2 ? -1 : 1) * w * 0.1} ${y0 + 160 + i * 110}`).join(" ")}`} stroke={VANG} strokeWidth={20} fill="none" /></g><path d={`M${x - w / 2 + 11} ${y0} V${y1}`} stroke="#FFF" strokeWidth={8} opacity={0.35} /><rect x={x - w / 2 - 12} y={y1 - 40} width={w + 24} height={40} fill="#F2EDE2" stroke={LINE} strokeWidth={6} /></g>;
};
const DenNhay: React.FC<{ d: [number, number][] }> = ({ d }) => { const f = useCurrentFrame(); return <g>{d.map(([x, y], i) => { const c = ["#FFE04A", "#5AF07A", "#FF6AC8", "#5AC8FF"][(i + Math.floor(f / 8)) % 4]; return <g key={i}><circle cx={x} cy={y} r={19} fill={c} opacity={0.3} /><circle cx={x} cy={y} r={9} fill={c} stroke={LINE} strokeWidth={2.5} /></g>; })}</g>; };
const ThapNa: React.FC<{ x: number; y: number; r?: number; chin?: boolean }> = ({ x, y, r = 30, chin }) => <g><path d={`M${x - r * 3.4} ${y} H${x + r * 3.4} L${x + r * 2.4} ${y + 24} H${x - r * 2.4}Z`} fill="#F4F6F6" stroke={LINE} strokeWidth={5} />{[[-2, 0], [-0.67, 0], [0.67, 0], [2, 0], [-1.33, 1], [0, 1], [1.33, 1], [-0.67, 2], [0.67, 2], [0, 3]].map(([a, b], i) => <Na key={i} x={x + a * r} y={y - r * 0.8 - b * r * 1.5} r={r} chin={chin && i === 5} cuong={i > 6} />)}</g>;
/** biển ngang */
const Bien: React.FC<{ x: number; y: number; w: number; chu: string; s?: number }> = ({ x, y, w, chu, s = 50 }) => <g><rect x={x - w / 2} y={y} width={w} height={s * 1.9} rx={8} fill={DO2} stroke={LINE} strokeWidth={12} /><rect x={x - w / 2} y={y} width={w} height={s * 1.9} rx={8} fill="none" stroke={VANG} strokeWidth={7} /><text x={x} y={y + s * 1.32} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={s} fill="#FFE27A" textLength={w * 0.86} lengthAdjust="spacingAndGlyphs">{chu}</text></g>;

/* ---------- gian thờ ---------- */
export const Trong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid(), toi = has("toi"), bienCo = !has("khongBien");
  const [px, py, z] = has("goc1") ? [330, 900, 1.6] : has("goc2") ? [1000, 1000, 1.6] : [540, 900, 1];
  return (
    <g transform={z > 1 ? `translate(${px * (1 - z)} ${py * (1 - z)}) scale(${z})` : undefined}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8E1410" /><stop offset="100%" stopColor="#D8402E" /></linearGradient></defs>
      <rect width={W} height={1280} fill={`url(#${id})`} />{Array.from({ length: 30 }).map((_, i) => <path key={i} transform={`translate(${(i % 6) * 200 + (Math.floor(i / 6) % 2) * 100} ${180 + Math.floor(i / 6) * 220})`} d="M0 -26 Q20 -20 20 0 Q20 20 0 26 Q-20 20 -20 0 Q-20 -20 0 -26Z" fill="none" stroke="#F5B921" strokeWidth={4} opacity={0.4} />)}
      {/* trần, đèn lồng nhựa */}
      <path d="M0 0 H1080 V96 H0Z" fill={VANG} stroke={LINE} strokeWidth={6} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 94} 0 l47 88 l47 -88`} fill={i % 2 ? "#3E9A5A" : "#2E7EC8"} stroke={LINE} strokeWidth={4} />)}
      {/* khám: rèm khép kín, ánh đèn vòng */}
      <rect x={270} y={250} width={540} height={610} fill={DO2} stroke={LINE} strokeWidth={7} /><path d="M236 262 Q300 190 400 200 Q540 120 680 200 Q780 190 844 262 L812 300 H268Z" fill={VANG} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
      <rect x={312} y={312} width={456} height={548} fill="#5A0E0A" stroke={LINE} strokeWidth={5} />
      {[-1, 1].map((k) => <g key={k} transform={`translate(540 0) scale(${k} 1)`}><path d={`M0 314 H228 V858 H${4 + Math.sin(f / 26) * 3}Z`} fill="#F2B52A" stroke={LINE} strokeWidth={5} />{[36, 80, 124, 168, 208].map((a) => <path key={a} d={`M${a} 316 q8 260 ${-4} 540`} stroke="#B87A12" strokeWidth={7} fill="none" />)}{[380, 520, 660, 790].map((b) => <circle key={b} cx={104} cy={b} r={22} fill="none" stroke={DO} strokeWidth={6} />)}</g>)}
      <path d="M312 312 H768 V350 Q740 384 711 350 Q683 384 654 350 Q626 384 597 350 Q568 384 540 350 Q512 384 483 350 Q454 384 426 350 Q398 384 369 350 Q340 384 312 350Z" fill={DO} stroke={LINE} strokeWidth={5} />
      <DenNhay d={Array.from({ length: 21 }).map((_, i) => { const a = Math.PI + (i / 20) * Math.PI; return [540 + Math.cos(a) * 292, 420 + Math.sin(a) * 262] as [number, number]; })} />
      {bienCo && <Bien x={540} y={214} w={470} chu="CÔ MƯỜI MỎ BA" s={46} />}
      <Cot x={150} y0={92} /><Cot x={930} y0={92} />
      {/* ban thờ */}
      <path d="M196 900 H884 L908 1286 H172Z" fill="#B81E16" stroke={LINE} strokeWidth={7} /><rect x={178} y={872} width={724} height={42} rx={7} fill={VANG} stroke={LINE} strokeWidth={6} /><path d="M240 960 H840 V1210 H240Z" fill="none" stroke={VANG} strokeWidth={9} /><path d="M330 1080 q50 -70 110 -10 q50 50 100 0 q50 -50 100 0 q60 60 110 10" stroke={VANG} strokeWidth={15} fill="none" strokeLinecap="round" />
      <ThapNa x={292} y={846} r={26} chin={has("chin")} /><ThapNa x={790} y={846} r={26} /><Nen x={400} y={872} h={90} /><Nen x={680} y={872} h={90} i={3} />
      <g transform="translate(200 872)"><path d="M-26 0 L-34 -84 H34 L26 0Z" fill="#F4F6F6" stroke={LINE} strokeWidth={5} />{[[-50, -170], [-16, -200], [22, -180], [54, -156]].map(([a, b], i) => <g key={a}><path d={`M0 -80 L${a} ${b}`} stroke="#4E8A3E" strokeWidth={6} /><circle cx={a} cy={b} r={24} fill={i % 2 ? "#FF7AA8" : "#F5D03A"} stroke={LINE} strokeWidth={4} /></g>)}</g>
      <BatHuong x={540} y={872} s={1.35} n={11} />
      {/* nền gạch bóng, chiếu */}
      <rect y={1280} width={W} height={640} fill="#EAD8C2" />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${1300 + i * i * 14 + i * 24} H1080`} stroke="#B89C80" strokeWidth={4} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 110} 1280 L${540 + (i - 5) * 220} 1920`} stroke="#B89C80" strokeWidth={4} />)}<path d="M0 1280 H1080" stroke={LINE} strokeWidth={6} />
      <path d="M250 1326 H830 L960 1920 H120Z" fill="#E03A2A" stroke={LINE} strokeWidth={6} /><path d="M276 1350 H804 L918 1890 H162Z" fill="none" stroke={VANG} strokeWidth={12} />
      {has("hom") && <Hom x={918} y={1500} s={1.06} mo={has("mo")} />}
      {has("tien") && <g>{Array.from({ length: 74 }).map((_, i) => { const a = r01(i, 51), b = r01(i, 52); return <g key={i} transform={`translate(${250 + a * 640 * (0.6 + b * 0.4)} ${1470 + b * 330}) rotate(${r01(i, 53) * 160 - 80})`}><rect x={-46} y={-21} width={92} height={42} fill={["#E08A9A", "#7AA8D8", "#8AC47A", "#E8C66A", "#C8A0D8"][i % 5]} stroke={LINE} strokeWidth={4} /><circle r={11} fill="#FFF" opacity={0.55} /></g>; })}</g>}
      {has("hau") && <g><Ng who="hd" x={300} y={1450} size={410} p="sit" seed={11} /><Ng who="hd" x={764} y={1450} size={410} p="sit" seed={12} /><Ng who="cv1" x={92} y={1560} size={480} p="sit" seed={3} />{!has("hom") && <Ng who="cv2" x={986} y={1560} size={480} p="sit" seed={4} />}</g>}
      {has("khach") && <DauKhach />}
      {has("khoi") && <><KhoiBo x0={540} y0={760} x1={300} y1={1240} k={0.9} day={36} cong={26} /><KhoiBo x0={540} y0={760} x1={760} y1={1240} k={0.7} day={34} cong={26} /><KhoiBo x0={860} y0={1350} x1={-60} y1={1560} k={0.9} day={66} /><KhoiBo x0={1000} y0={1600} x1={-80} y1={1790} k={0.7} day={74} cong={46} /></>}
      <Quang x={540} y={700} r={640} k={0.45} />{toi && <rect width={W} height={H} fill="#12060A" opacity={0.5} />}<Oi k={toi ? 0.6 : 0.36} />
    </g>
  );
};

/* ---------- cửa đền nhìn từ trong ra: gốc đa ngay ngoài cửa ---------- */
export const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), g = dem ? "dem" as const : "ngay" as const, m = MAU[g], id = useUid();
  const K: [string, number, number, number][] = [["k1", 70, 1500, 400], ["k5", 214, 1470, 380], ["k3", 60, 1690, 470], ["k7", 866, 1470, 380], ["k6", 1010, 1500, 400], ["k8", 1020, 1690, 470]];
  const z = has("gan") ? 1.4 : 1;
  const nhin = has("ngac") ? "surprised" as const : has("buon") ? "sad" as const : "neutral" as const;
  return (
    <g transform={z > 1 ? `translate(${540 * (1 - z)} ${1000 * (1 - z)}) scale(${z})` : undefined}>
      <clipPath id={id}><rect x={226} y={300} width={628} height={1030} /></clipPath>
      <rect width={W} height={1330} fill={dem ? "#8E1A14" : "#D8382A"} />
      <g clipPath={`url(#${id})`}><Troi g={g} /><DayNui g={g} y={1000} k={0.9} /><rect y={980} width={W} height={400} fill={m.dat[0]} /><CayDa x={560} y={1170} s={0.62} g={g} /><path d="M226 1230 H854 V1340 H226Z" fill={dem ? "#7A3426" : "#D8664A"} stroke={LINE} strokeWidth={5} />{has("khoi") && <><KhoiBo x0={540} y0={1330} x1={590} y1={1150} k={0.9} day={40} cong={26} /><KhoiBo x0={760} y0={1300} x1={620} y1={1170} k={0.7} day={34} /></>}</g>
      <path d="M0 0 H1080 V84 H0Z" fill={VANG} stroke={LINE} strokeWidth={6} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 94} 0 l47 76 l47 -76`} fill={i % 2 ? "#3E9A5A" : "#2E7EC8"} stroke={LINE} strokeWidth={4} />)}
      <path d="M196 1336 V268 H884 V1336 H846 V308 H234 V1336Z" fill="#F0B02A" stroke={LINE} strokeWidth={6} />
      {/* cánh cửa bức bàn gập hai bên */}
      {[-1, 1].map((k) => <g key={k} transform={`translate(540 0) scale(${k} 1)`}>{[0, 1].map((j) => <g key={j}><path d={`M${316 + j * 92} ${302 - j * 16} L${400 + j * 92} ${286 - j * 16} V${1362 + j * 26} L${316 + j * 92} ${1336 + j * 26}Z`} fill={DO2} stroke={LINE} strokeWidth={6} /><path d={`M${332 + j * 92} ${370 - j * 14} L${384 + j * 92} ${360 - j * 14} V${800} L${332 + j * 92} ${790}Z M${332 + j * 92} 850 L${384 + j * 92} 858 V${1280 + j * 20} L${332 + j * 92} ${1264 + j * 20}Z`} fill="none" stroke={VANG} strokeWidth={7} /></g>)}</g>)}
      {!has("bia") && <Bien x={540} y={142} w={560} chu="CÔNG ĐỨC VÔ LƯỢNG" s={44} />}
      <rect y={1336} width={W} height={584} fill={dem ? "#A88E78" : "#EAD8C2"} />{[1380, 1450, 1550, 1680, 1830].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#B89C80" strokeWidth={4} />)}<path d="M0 1336 H1080" stroke={LINE} strokeWidth={6} /><path d="M330 1376 H750 L880 1920 H200Z" fill="#E03A2A" stroke={LINE} strokeWidth={6} /><path d="M352 1398 H728 L842 1890 H238Z" fill="none" stroke={VANG} strokeWidth={11} />
      {has("khoi") && <><KhoiBo x0={120} y0={1840} x1={560} y1={1330} k={0.85} day={64} cong={44} /><KhoiBo x0={960} y0={1820} x1={600} y1={1330} k={0.85} day={64} cong={44} /></>}
      {has("khach") && <g>{K.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} p="sit" seed={i + 2} e={nhin} />)}{has("thau") && <Ng who="thau" x={300} y={1590} size={450} p="sit" seed={20} e={nhin} />}{has("cv") && <Ng who="cv1" x={800} y={1590} size={450} p="sit" seed={21} e={nhin} />}</g>}
      {has("khan") && <g transform="translate(540 1625) scale(.86)"><ellipse cy={36} rx={210} ry={30} fill="#000" opacity={0.25} /><path d="M-190 26 Q-200 -34 -120 -40 Q-60 -70 10 -46 Q110 -72 170 -30 Q214 10 180 34 Q60 56 -190 26Z" fill="#C81E18" stroke={LINE} strokeWidth={7} /><path d="M-150 10 Q-60 -20 30 8 T170 6 M-110 -20 Q-20 -40 80 -20" stroke={VANG} strokeWidth={7} fill="none" /></g>}
      {dem && <Quang x={540} y={700} r={620} c="#FF9A3C" k={0.6} />}<Oi k={dem ? 0.55 : 0.32} />
    </g>
  );
};

/* ---------- phòng họp đấu thầu hòm công đức ---------- */
export const Hop: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), gan = has("trong");
  return (
    <g>
      <rect width={W} height={1300} fill="#BFD2C4" /><rect y={0} width={W} height={90} fill="#E8E8DE" stroke={LINE} strokeWidth={5} /><path d="M0 980 H1080" stroke="#8AA894" strokeWidth={10} /><rect y={984} width={W} height={320} fill="#9CB8A6" />
      <g><rect x={90} y={230} width={430} height={430} fill="#BFE4EE" stroke={LINE} strokeWidth={9} /><path d="M94 560 Q180 420 260 520 Q360 400 516 560 V656 H94Z" fill="#8FAE9C" /><DenDo x={310} y={650} s={0.46} /><path d="M305 230 V660" stroke={LINE} strokeWidth={9} /><path d="M60 210 H550 V262 Q490 300 430 262 Q370 300 305 262 Q240 300 180 262 Q120 300 60 262Z" fill="#E8B84A" stroke={LINE} strokeWidth={6} /></g>
      <g transform="translate(790 170)"><rect x={-160} width={320} height={96} rx={12} fill="#FAFAF6" stroke={LINE} strokeWidth={6} /><path d="M-140 70 H140" stroke="#A8B0B0" strokeWidth={8} />{[0, 1, 2].map((i) => <path key={i} d={`M${-80 + i * 80} ${106 + Math.sin(f / 7 + i) * 4} q10 24 -4 46`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.7} />)}</g>
      <g transform="translate(800 400)"><rect x={-120} width={240} height={290} fill="#FFFDF4" stroke={LINE} strokeWidth={6} /><rect x={-120} width={240} height={64} fill={DO} stroke={LINE} strokeWidth={6} /><g fontFamily={FONT} fontWeight={800} textAnchor="middle"><text y={46} fontSize={36} fill="#FFF">THÁNG 10</text><text y={210} fontSize={130} fill={DO}>9</text><text y={264} fontSize={30} fill={LINE}>khai đàn</text></g></g>
      <rect y={1300} width={W} height={620} fill="#A88468" />{[1380, 1500, 1660].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.3} />)}
      {!gan && <><Ng who="thau2" x={210} y={1560} size={760} p="wave" seed={1} e="determined" them={{ prop: "phongBi" }} /><Ng who="thau" x={540} y={1540} size={820} p="wave" seed={2} e="happy" them={{ prop: "phongBi" }} /><Ng who="thau3" x={870} y={1560} size={760} p="wave" seed={3} e="angry" them={{ prop: "phongBi" }} /></>}
      <path d="M-20 1330 H1100 L1140 1470 H-60Z" fill="#8A4A26" stroke={LINE} strokeWidth={8} /><path d="M-60 1470 H1140 V1920 H-60Z" fill="#6E3818" stroke={LINE} strokeWidth={8} />{[180, 540, 900].map((x) => <rect key={x} x={x - 140} y={1530} width={280} height={300} fill="none" stroke="#4E260E" strokeWidth={9} />)}
      {[[130, 1410], [660, 1420], [980, 1406]].map(([x, y]) => <g key={x}><path d={`M${x - 30} ${y - 60} H${x + 30} L${x + 22} ${y} H${x - 22}Z`} fill="#F4F6F6" stroke={LINE} strokeWidth={5} /><ellipse cx={x} cy={y - 60} rx={30} ry={9} fill="#B87A2A" stroke={LINE} strokeWidth={4} /></g>)}{[[330, 1424, -8], [480, 1400, 5]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-76} y={-28} width={152} height={52} fill="#FFFDF4" stroke={LINE} strokeWidth={5} /><path d="M-56 -10 H50 M-56 6 H20" stroke="#8A8E98" strokeWidth={5} /></g>)}
      <Oi k={0.3} />
    </g>
  );
};

/* ---------- mâm rượu đêm, bàn chuyện dựng đền ---------- */
export const Ruou: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), sw = Math.sin(f / 28) * 8;
  return (
    <g>
      <Troi g="dem" /><DayNui g="dem" y={1000} k={0.8} /><rect y={980} width={W} height={940} fill="#4A3A34" /><CayDa x={880} y={1090} s={0.5} g="dem" />
      <path d="M0 0 H1080 V190 L0 240Z" fill="#26425A" stroke={LINE} strokeWidth={6} />{Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M${i * 60} 0 V${238 - i * 2.8}`} stroke="#182E40" strokeWidth={10} />)}
      <rect x={-20} y={240} width={330} height={960} fill="#6A5A4A" stroke={LINE} strokeWidth={6} /><g transform="translate(150 470)"><rect x={-110} width={220} height={280} fill="#4A3A2C" stroke={LINE} strokeWidth={6} />{[60, 140, 220].map((y, k) => <g key={y}><path d={`M-110 ${y + 30} H110`} stroke={LINE} strokeWidth={7} />{[-76, -34, 8, 50, 88].map((x, i) => <g key={x}><rect x={x - 13} y={y - 26} width={26} height={54} rx={5} fill={["#8AC47A", "#E8C66A", "#C8E0E8", "#E08A6A"][(i + k) % 4]} stroke={LINE} strokeWidth={4} /><rect x={x - 6} y={y - 42} width={12} height={18} fill="#D8D8D0" stroke={LINE} strokeWidth={3} /></g>)}</g>)}</g>
      <path d="M0 1200 H1080" stroke={LINE} strokeWidth={6} /><rect y={1200} width={W} height={720} fill="#7A5E4C" /><path d="M120 1330 H960 L1080 1920 H0Z" fill="#B89458" stroke={LINE} strokeWidth={6} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${160 + i * 76} 1334 L${40 + i * 100} 1916`} stroke="#8E6C38" strokeWidth={5} />)}
      <path d={`M540 210 L${540 + sw} 420`} stroke={LINE} strokeWidth={6} /><path d={`M${490 + sw} 440 Q${540 + sw} 380 ${590 + sw} 440Z`} fill="#3E8A6A" stroke={LINE} strokeWidth={6} /><circle cx={540 + sw} cy={452} r={27} fill="#FFF0B0" stroke={LINE} strokeWidth={5} />
      <Ng who="ban1" x={200} y={1600} size={840} p="sit" seed={1} e={has("cuoi") ? "happy" : "neutral"} /><Ng who="ban2" x={880} y={1600} size={840} p="sit" seed={3} e="happy" />
      <Ng who="thinh" x={540} y={1540} size={840} p="sit" seed={2} e={has("nghi") ? "determined" : "happy"} them={{ tap: "denMoiSay" }} />
      <g transform="translate(540 1640)"><ellipse cy={26} rx={330} ry={100} fill="#000" opacity={0.3} /><ellipse rx={330} ry={98} fill="#C8CED0" stroke={LINE} strokeWidth={8} /><ellipse cy={-6} rx={290} ry={80} fill="#E4E8E8" stroke={LINE} strokeWidth={4} />
        <g transform="translate(-10 -16) rotate(-5)"><path d="M-130 -46 H130 L150 44 H-150Z" fill="#FFFDF4" stroke={LINE} strokeWidth={5} /><path d="M-34 24 V-8 H34 V24 M-52 -8 Q0 -44 52 -8Z M-108 20 h40 v-20 h-40Z M70 22 h50 M74 8 h44 M78 -6 h36" stroke="#2E62A8" strokeWidth={5} fill="none" strokeLinejoin="round" /></g>
        <path d="M206 -20 V-96 Q206 -116 218 -122 V-160 H246 V-122 Q258 -116 258 -96 V-20Z" fill="#C8E8D8" stroke={LINE} strokeWidth={6} opacity={0.95} /><path d="M210 -20 V-72 H254 V-20Z" fill="#EAF6F0" opacity={0.8} />{[[-230, -10], [-170, 40], [150, 46]].map(([a, b]) => <g key={a}><path d={`M${a - 24} ${b - 40} H${a + 24} L${a + 16} ${b} H${a - 16}Z`} fill="#F4F8F8" stroke={LINE} strokeWidth={5} /></g>)}<ellipse cx={-40} cy={58} rx={78} ry={22} fill="#F4F6F6" stroke={LINE} strokeWidth={5} />{[-84, -52, -20, 6].map((a, i) => <path key={a} d={`M${a} 54 q14 -22 30 -2`} stroke={i % 2 ? "#C8783A" : "#A85A2A"} strokeWidth={13} fill="none" strokeLinecap="round" />)}</g>
      <Quang x={540 + sw} y={460} r={760} k={1.1} /><Oi k={0.6} />
    </g>
  );
};
