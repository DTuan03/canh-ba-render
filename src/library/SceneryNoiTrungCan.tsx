import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { AnhSun, BatNuoc, BatTren, CocTien, GAM, GAM_D, LN, MatBaCu, Net, Tay, VANG, clampNT } from "./NoiTrungDo";
import { B, Doc, MamTien, MuaNT, Sang, T, VachVan } from "./SceneryNoiTrung";

/* Cận cảnh của tập "Cô đồng nói trúng cả chuyện chỉ hai vợ chồng biết" (15/12/2026). */

const DA_THOA = "#E0B48E", DA_VINH = "#C98F66", DA_LE = "#EBC8A6";
const useK = (a: number, b: number) => interpolate(useCurrentFrame(), [a, b], [0, 1], clampNT);

/* mặt bàn/nhung nền */
const Nhung: React.FC<{ id: string; c?: string[]; hoa?: string }> = ({ id, c = ["#8E1A2C", "#3A0A18"], hoa = "#B8404A" }) => (
  <g>
    <defs><radialGradient id={id} cx="50%" cy="42%" r="75%"><stop offset="0%" stopColor={c[0]} /><stop offset="100%" stopColor={c[1]} /></radialGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    {Array.from({ length: 40 }).map((_, i) => { const x = 60 + (i % 5) * 240 + (Math.floor(i / 5) % 2) * 120; const y = 110 + Math.floor(i / 5) * 240; return <g key={i} stroke={hoa} strokeWidth={5} fill="none" opacity={0.45}><circle cx={x} cy={y} r={44} /><path d={`M${x - 24} ${y - 14} h48 M${x - 24} ${y + 14} h48 M${x} ${y - 28} v56`} /></g>; })}
  </g>
);
const MatGo: React.FC<{ id: string; c?: string[]; van?: string }> = ({ id, c = ["#9A6A3E", "#5E3A1E"], van = "#4A2C16" }) => (
  <g><defs><Doc id={id} c={c} /></defs><rect width={W} height={H} fill={`url(#${id})`} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M-10 ${60 + i * 124} q270 ${(i % 3) * 22 - 20} 540 0 t560 0`} stroke={van} strokeWidth={i % 4 === 0 ? 8 : 4} fill="none" opacity={0.5} />)}</g>
);

/* 3a. Mua tin: dưới gầm bàn, bàn tay sơn móng hồng đưa mẩu giấy, tay áo gấm trả tiền */
const MuaTin: React.FC = () => {
  const k = useK(6, 34);
  return (
    <g>
      <Nhung id="nt-mtin" c={["#4A1428", "#180610"]} hoa="#6A2438" />
      {/* mép bàn phủ khăn gấm, tua */}
      <path d="M0 0 H1080 V360 Q540 440 0 360Z" fill={GAM_D} stroke={LN} strokeWidth={9} /><path d="M0 330 Q540 410 1080 330" stroke={VANG} strokeWidth={18} fill="none" />
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${30 + i * 60} ${366 + 36 * Math.sin((Math.PI * (30 + i * 60)) / 1080)} v86`} stroke={i % 2 ? VANG : "#C8963E"} strokeWidth={20} strokeLinecap="round" />)}
      <Sang x={540} y={1000} r={640} c="#FFB45A" k={0.5} />
      {/* tay Hằng từ trái: mẩu giấy; tay Lệ từ phải: tiền */}
      <g transform={`translate(${-190 * (1 - k)} 0)`}>
        <Tay k="camSau" x={340} y={1000} s={1.3} rot={84} da="#F0CBAA" />
        <g transform="rotate(-6 560 960)"><B x={430} y={860} w={300} h={190} c="#FFF8E2" sw={8} /><T x={606} y={930} s={38} w={800} c="#7A2230">8 năm trước</T><T x={606} y={996} s={38} w={800} c="#7A2230">cái túi, mưa</T></g>
        <Tay k="camTruoc" x={340} y={1000} s={1.3} rot={84} da="#F0CBAA" mong="#FF4F94" ao="#E86A9A" tu={120} />
      </g>
      <g transform={`translate(${190 * (1 - k)} 0)`}>
        <Tay k="camSau" x={790} y={1330} s={1.3} rot={-84} flip da={DA_LE} />
        <CocTien x={570} y={1310} s={1.15} rot={8} />
        <Tay k="camTruoc" x={790} y={1330} s={1.3} rot={-84} flip da={DA_LE} mong="#7A1A3A" ao={GAM} vien={VANG} tu={120} />
      </g>
    </g>
  );
};

/* Lưng áo + bát: 7. Bát soi, 19a. Bát rung sôi (cận) */
const BatCan: React.FC<{ k: "rung" | "nut" | "nguoi" }> = ({ k }) => {
  const f = useCurrentFrame();
  const ng = interpolate(f, [20, 60], [0, -62], clampNT);
  return (
    <g>
      <Nhung id={`nt-bc${k}`} c={k === "nguoi" ? ["#2A2438", "#0A0812"] : undefined} hoa={k === "nguoi" ? "#3A3450" : undefined} />
      <path d="M0 1120 H1080 V1920 H0Z" fill={k === "nguoi" ? "#1E1410" : "#5A2A16"} stroke={LN} strokeWidth={9} /><path d="M0 1200 Q540 1170 1080 1206 M0 1320 Q540 1290 1080 1330 M0 1460 Q500 1430 1080 1470" stroke={k === "nguoi" ? "#33241C" : "#7A3E22"} strokeWidth={8} fill="none" />
      {k === "rung" && <g>{[150, 290, 800, 940].map((x, i) => <g key={x} transform={`translate(${x} ${1120 + (i % 2) * 40})`}>
        <rect x={-26} y={-240 - (i % 2) * 60} width={52} height={240 + (i % 2) * 60} fill="#C83A34" stroke={LN} strokeWidth={7} /><path d={`M-26 ${-236 - (i % 2) * 60} q10 60 20 16 q10 60 18 8 q8 40 14 -20Z`} fill="#F0857A" />
        <g transform={`translate(0 ${-240 - (i % 2) * 60}) rotate(${ng + Math.sin(f / 3 + i) * 4})`}><path d="M0 0 Q-34 -50 0 -150 Q34 -50 0 0Z" fill="#FFB23E" /><path d="M0 -4 Q-16 -34 0 -80 Q16 -34 0 -4Z" fill="#FFF3B8" /></g>
        <Sang x={ng * 1.4} y={-320} r={300} k={0.45} nhay /></g>)}
        <Sang x={540} y={900} r={620} c="#7FE6F6" k={interpolate(f, [30, 80], [0, 0.6], clampNT)} nhay />
        <BatNuoc x={540} y={980} s={1.5} rung={interpolate(f, [4, 40], [0.5, 2.4], clampNT)} soi={f > 34} sang={2} />
        {f > 34 && Array.from({ length: 9 }).map((_, i) => { const t = ((f + i * 12) % 60) / 60; return <ellipse key={i} cx={360 + i * 46 + Math.sin(f / 12 + i) * 24} cy={940 - t * 460} rx={34 + t * 60} ry={24 + t * 34} fill="#E6FBFF" opacity={0.24 * (1 - t)} />; })}
      </g>}
      {k === "nut" && <g>
        <Sang x={540} y={860} r={620} c="#FFC88A" k={0.35} />
        <BatNuoc x={540} y={900} s={1.75} can />
        {[[260, 1330], [420, 1370], [760, 1340], [840, 1400]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l34 -22 l20 30 l-30 16Z`} fill="#E6E2D6" stroke={LN} strokeWidth={6} />)}
        <g transform={`translate(0 ${interpolate(f, [0, 26], [-70, 0], clampNT)})`}><Tay k="up" x={890} y={1390} s={1.15} rot={62} da={DA_LE} mong="#7A1A3A" ao={GAM} vien={VANG} tu={110} /></g>
      </g>}
      {k === "nguoi" && <g>
        {/* cô Lệ chỉ còn hai bàn tay bịt quanh; bát lật ngửa có bóng người */}
        <Sang x={540} y={900} r={560} c="#8FB8FF" k={0.4} nhay />
        <BatNuoc x={540} y={960} s={1.5} rung={0.5} sang={2} />
      </g>}
    </g>
  );
};

/** mặt cô Lệ soi ngược trong nước: tâm (0,0), rộng ~300 */
const MatLeTo: React.FC<{ so?: number }> = ({ so = 0 }) => (
  <g>
    <path d="M-250 340 Q-230 186 -90 156 H90 Q230 186 250 340Z" fill={GAM} stroke={LN} strokeWidth={8} /><path d="M-84 160 L0 260 L84 160" stroke={VANG} strokeWidth={20} fill="none" />
    <path d="M-44 110 H44 V170 L0 214 L-44 170Z" fill={DA_LE} stroke={LN} strokeWidth={6} />
    <path d="M-132 -20 Q-136 150 0 164 Q136 150 132 -20 Q100 -130 0 -134 Q-100 -130 -132 -20Z" fill={DA_LE} stroke={LN} strokeWidth={8} />
    <path d="M-150 -10 Q-176 -186 0 -206 Q176 -186 150 -10 Q104 -92 0 -94 Q-104 -92 -150 -10Z" fill={GAM_D} stroke={LN} strokeWidth={8} /><path d="M-138 -50 Q-110 -160 0 -166 Q110 -160 138 -50 M-110 -80 Q0 -150 110 -80" stroke="#8A55A0" strokeWidth={9} fill="none" /><path d="M-22 -150 L0 -186 L22 -150 L0 -116Z" fill={VANG} stroke={LN} strokeWidth={6} />
    {[-58, 58].map((cx) => <g key={cx}><path d={`M${cx - 42} -10 Q${cx} ${-40} ${cx + 42} -12`} stroke="#7A3A86" strokeWidth={14} fill="none" opacity={0.6} strokeLinecap="round" /><ellipse cx={cx} cy={10} rx={30} ry={18 + so * 10} fill="#fff" stroke={LN} strokeWidth={6} /><circle cx={cx} cy={12} r={12 - so * 4} fill="#2A1418" /></g>)}
    <path d={`M-98 ${-40 - so * 10} Q-58 ${-62 - so * 12} -24 -44 M98 ${-40 - so * 10} Q58 ${-62 - so * 12} 24 -44`} stroke="#2A1418" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-6 20 Q-16 52 2 58" stroke="#A4705A" strokeWidth={6} fill="none" /><ellipse cx={0} cy={100} rx={34} ry={12 + so * 14} fill="#B8203A" stroke={LN} strokeWidth={6} /><circle cx={62} cy={88} r={7} fill="#3A1A1A" />
    {[-146, 146].map((cx) => <circle key={cx} cx={cx} cy={66} r={14} fill="#4FB98A" stroke={LN} strokeWidth={6} />)}
  </g>
);
/* 19c. Trong bát: mặt cô Lệ tan ra, hiện mặt bà cụ */
const BatMat: React.FC<{ san?: boolean }> = ({ san }) => {
  const f = useCurrentFrame();
  const t = san ? 1 : interpolate(f, [26, 74], [0, 1], clampNT);
  const lon = Math.sin(f / 6) * (6 + 26 * Math.sin(Math.PI * t));
  return (
    <g>
      <Nhung id="nt-bmat" c={["#6E1428", "#1C0610"]} />
      <Sang x={540} y={860} r={760} c="#7FE6F6" k={0.3 + 0.2 * t} nhay />
      <BatTren x={540} y={860} r={500} id="nt-bmatb" gon={0.5 + 1.2 * Math.sin(Math.PI * t)} nuoc={t > 0.5 ? ["#5A8A90", "#0B222C"] : ["#3E7A8C", "#0D2A38"]}>
        <g transform={`translate(0 ${30}) scale(1.32) skewX(${lon * 0.22})`} opacity={1 - t} style={{ filter: `blur(${t * 14}px)` }}><MatLeTo so={t} /></g>
        <g transform={`translate(0 ${34 + (1 - t) * 60}) scale(${1.24 + t * 0.1}) skewX(${-lon * 0.16})`} opacity={t} style={{ filter: `blur(${(1 - t) * 14}px)` }}><MatBaCu /></g>
        <rect x={-420} y={-420} width={840} height={840} fill="#0E4A5C" opacity={0.2} />
        {Array.from({ length: 16 }).map((_, i) => { const k = ((f + i * 9) % 48) / 48; const a = i * 2.4; const rr = 300 + (i % 4) * 26; return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr - k * 20} r={6 + k * 14} fill="none" stroke="#DDF6FA" strokeWidth={4} opacity={(1 - k) * 0.8} />; })}
      </BatTren>
      {/* hai bàn tay cô Lệ bấu mép bát */}
      <Tay k="camTruoc" x={70} y={1130} s={1.2} rot={46} da={DA_LE} mong="#7A1A3A" ao={GAM} vien={VANG} tu={200} />
      <Tay k="camTruoc" x={1010} y={1130} s={1.2} rot={-46} flip da={DA_LE} mong="#7A1A3A" ao={GAM} vien={VANG} tu={200} />
    </g>
  );
};
/* 29d. Trong bát: người xếp hàng chờ hỏi, dài hút vào tối */
const BatHang: React.FC = () => {
  const f = useCurrentFrame();
  const nguoi = (i: number) => {
    const t = i / 9;
    const k = 1.42 * Math.pow(0.8, 9 - i);
    const x = i === 9 ? -110 : Math.sin((9 - i) * 0.95 + 0.5) * 250 * (0.35 + 0.65 * t);
    const y = -270 + 430 * Math.pow(t, 1.6);
    const op = interpolate(f, [8 + (9 - i) * 8, 24 + (9 - i) * 8], [0, 1], clampNT);
    const c = ["#5A5466", "#4A5A66", "#6A5040", "#54604C", "#6A4A54"][i % 5];
    return (
      <g key={i} transform={`translate(${x} ${y}) scale(${k})`} opacity={op * (0.45 + 0.55 * t)}>
        <path d="M-92 260 Q-96 60 -60 34 Q0 12 60 34 Q96 60 92 260Z" fill={c} stroke={LN} strokeWidth={6} />
        {i % 3 === 0 ? <g><circle cy={-30} r={50} fill="#C8A68C" stroke={LN} strokeWidth={6} /><path d="M0 -130 L96 -44 Q0 -18 -96 -44Z" fill="#CDB684" stroke={LN} strokeWidth={6} /><path d="M-40 -34 Q0 60 40 -34" stroke="#C8342A" strokeWidth={5} fill="none" /></g>
          : i % 3 === 1 ? <g><circle cy={-30} r={52} fill="#C8A68C" stroke={LN} strokeWidth={6} /><path d="M-54 -26 Q-50 -92 0 -92 Q50 -92 54 -26 Q30 -60 0 -60 Q-30 -60 -54 -26Z" fill="#3A3640" stroke={LN} strokeWidth={6} /></g>
            : <g><circle cy={-30} r={52} fill="#C8A68C" stroke={LN} strokeWidth={6} /><path d="M-58 14 Q-76 -96 0 -98 Q76 -96 58 14 Q50 -50 0 -58 Q-50 -50 -58 14Z" fill="#8A8890" stroke={LN} strokeWidth={6} /></g>}
        <path d="M-26 -28 h12 M14 -28 h12" stroke={LN} strokeWidth={7} strokeLinecap="round" /><path d="M-10 -2 h20" stroke={LN} strokeWidth={5} />
        <path d="M-40 130 Q0 90 40 130" stroke="#C8A68C" strokeWidth={26} strokeLinecap="round" fill="none" />
      </g>
    );
  };
  return (
    <g>
      <rect width={W} height={H} fill="#120C18" />{[300, 620, 940, 1260, 1580].map((y) => <path key={y} d={`M0 ${y} q540 -30 1080 0`} stroke="#241A2C" strokeWidth={9} fill="none" />)}
      <Sang x={540} y={860} r={720} c="#8FB8FF" k={0.35} nhay />
      <BatTren x={540} y={860} r={500} id="nt-bhang" gon={0.5} nuoc={["#46606E", "#070F18"]}>
        <path d="M-60 -400 L-420 420 H420 L60 -400Z" fill="#8A9AA4" opacity={0.18} />
        {Array.from({ length: 10 }).map((_, i) => nguoi(i))}
      </BatTren>
    </g>
  );
};

/* 12a. Một trăm (một ngón) năm mươi (năm ngón) triệu */
const NamNgon: React.FC = () => {
  const f = useCurrentFrame();
  const a = useK(0, 14), b = useK(34, 50);
  return (
    <g>
      <Nhung id="nt-nn" c={["#A0203A", "#3A0818"]} hoa="#C84A58" />
      <Sang x={540} y={900} r={800} c="#FF9A4A" k={0.5} nhay />
      <path d="M190 1920 Q220 1330 540 1290 Q860 1330 890 1920Z" fill={GAM} stroke={LN} strokeWidth={10} />{[[400, 1560], [680, 1560], [540, 1700], [380, 1800], [700, 1800]].map(([x, y], i) => <g key={i} stroke={VANG} strokeWidth={8} fill="none"><circle cx={x} cy={y} r={50} /><path d={`M${x - 26} ${y - 16} h52 M${x - 26} ${y + 16} h52 M${x} ${y - 30} v60`} /></g>)}
      <path d="M400 1320 Q540 1560 680 1320" stroke="#4FB98A" strokeWidth={26} strokeDasharray="2 36" strokeLinecap="round" fill="none" />
      <g transform={`translate(0 ${(1 - a) * 900})`}><Tay k="mot" x={290} y={960} s={1.75} rot={-6 + Math.sin(f / 16) * 1.5} da={DA_LE} mong="#7A1A3A" ao={GAM} vien={VANG} tu={230} /></g>
      <g transform={`translate(0 ${(1 - b) * 900})`}><Tay k="xoe" x={790} y={960} s={1.75} rot={8 + Math.sin(f / 14) * 1.5} flip da={DA_LE} mong="#7A1A3A" ao={GAM} vien={VANG} tu={230} /></g>
    </g>
  );
};

/* 5b. Ba chuyện hỏng: ba dải ngang, hiện lần lượt */
const BaHong: React.FC = () => {
  const f = useCurrentFrame();
  const moc = [82, 146, 190]; // khớp chữ: xe khách cháy · rau đổ · gãy tay
  const op = (i: number) => interpolate(f, [moc[i], moc[i] + 10], [0.2, 1], clampNT);
  return (
    <g>
      <rect width={W} height={H} fill="#16121A" />
      {/* xe cháy */}
      <g opacity={op(0)}>
        <path d="M0 0 H1080 V560 L0 640Z" fill="#5A3A34" stroke={LN} strokeWidth={12} />
        <Sang x={560} y={330} r={520} c="#FF7A2A" k={0.75} nhay />
        <g transform="translate(540 470)"><circle cx={-190} r={84} fill="none" stroke={LN} strokeWidth={36} /><circle cx={200} r={84} fill="none" stroke={LN} strokeWidth={36} /><circle cx={-190} r={84} fill="none" stroke="#5A5E66" strokeWidth={12} /><circle cx={200} r={84} fill="none" stroke="#5A5E66" strokeWidth={12} /><path d="M-190 0 L-90 -150 H90 L200 0 L20 -20Z" fill="#8A2A24" stroke={LN} strokeWidth={10} /><path d="M-150 -172 Q-40 -206 80 -164" stroke={LN} strokeWidth={34} strokeLinecap="round" /><path d="M120 -150 L160 -270 L110 -286" stroke={LN} strokeWidth={18} fill="none" /></g>
        {Array.from({ length: 9 }).map((_, i) => { const h = 110 + (i % 3) * 60 + Math.sin(f / 2.6 + i * 2) * 26; const x = 340 + i * 30; return <g key={i}><path d={`M${x - 42} 440 Q${x - 52} ${440 - h * 0.5} ${x + Math.sin(f / 4 + i) * 16} ${440 - h} Q${x + 52} ${440 - h * 0.5} ${x + 42} 440Z`} fill={i % 2 ? "#FF8A2A" : "#E8482A"} /><path d={`M${x - 20} 440 Q${x - 24} ${440 - h * 0.3} ${x} ${440 - h * 0.6} Q${x + 24} ${440 - h * 0.3} ${x + 20} 440Z`} fill="#FFE27A" /></g>; })}
      </g>
      {/* rau đổ */}
      <g opacity={op(1)}>
        <path d="M0 660 L1080 580 V1150 L0 1240Z" fill="#A8A09A" stroke={LN} strokeWidth={12} />{[760, 880, 1010].map((y) => <path key={y} d={`M0 ${y + 20} L1080 ${y - 50}`} stroke="#8A827C" strokeWidth={7} />)}
        <path d="M60 800 Q300 720 520 860" stroke={LN} strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M60 800 Q300 720 520 860" stroke="#C8A04A" strokeWidth={17} fill="none" strokeLinecap="round" />
        <g transform="rotate(64 360 930)"><path d="M240 860 H480 L440 1010 H280Z" fill="#C89A50" stroke={LN} strokeWidth={10} /><path d="M252 900 h216 M264 944 h190" stroke="#8A6234" strokeWidth={9} /></g>
        {Array.from({ length: 17 }).map((_, i) => { const x = 450 + ((i * 83) % 560); const y = 850 + ((i * 59) % 230); return i % 4 === 0 ? <g key={i}><circle cx={x} cy={y} r={40} fill="#E8483A" stroke={LN} strokeWidth={8} /><path d={`M${x - 16} ${y - 36} l16 12 l16 -12`} stroke="#3E8A46" strokeWidth={10} fill="none" /></g> : <path key={i} d={`M${x} ${y + 30} q-60 -50 -20 -100 q50 -20 70 30 q0 50 -50 70Z`} fill={i % 2 ? "#5FA84A" : "#8AC45A"} stroke={LN} strokeWidth={8} transform={`rotate(${i * 47} ${x} ${y})`} />; })}
      </g>
      {/* tay bó bột: bàn tay và cánh tay nhỏ */}
      <g opacity={op(2)}>
        <path d="M0 1260 L1080 1170 V1920 H0Z" fill="#7AB4C4" stroke={LN} strokeWidth={12} />
        <path d="M560 1200 L300 1560 M700 1190 L860 1600" stroke={LN} strokeWidth={62} /><path d="M560 1200 L300 1560 M700 1190 L860 1600" stroke="#F4F1EA" strokeWidth={46} />
        <path d="M190 1500 Q180 1440 250 1436 L820 1420 Q880 1424 880 1490 V1570 Q870 1620 810 1620 L260 1640 Q196 1636 190 1570Z" fill="#FBFAF4" stroke={LN} strokeWidth={11} />{[300, 400, 500, 600, 700, 800].map((x, i) => <path key={x} d={`M${x} 1438 q${20 + (i % 2) * 14} 90 6 190`} stroke="#D0CCC0" strokeWidth={8} fill="none" />)}
        <Net doan={[["M900 1520 L960 1516", 100], ["M950 1490 L1020 1476", 34], ["M960 1520 L1034 1520", 34], ["M950 1552 L1020 1560", 34], ["M900 1480 L930 1426", 34]]} c="#F3D7BE" />
      </g>
    </g>
  );
};

/* 6b. Cận sơn móng tay: cọ đỏ hồng quét móng */
const SonMong: React.FC = () => {
  const f = useCurrentFrame();
  const q = Math.sin(f / 9);
  return (
    <g>
      <defs><Doc id="nt-sm" c={["#F7B4CC", "#D8608E"]} /></defs><rect width={W} height={H} fill="url(#nt-sm)" />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={70 + (i % 4) * 310 + (Math.floor(i / 4) % 2) * 150} cy={120 + Math.floor(i / 4) * 320} r={54} fill="#FFD3E2" opacity={0.6} />)}
      <path d="M0 1240 q135 -60 270 0 t270 0 t270 0 t270 0 V1920 H0Z" fill="#FFE3EC" stroke={LN} strokeWidth={10} />
      <g transform="translate(850 1230)"><B x={-88} y={-170} w={176} h={210} c="#FF4F94" r={26} sw={10} /><path d="M-60 -130 v110" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6} /><B x={-34} y={-226} w={68} h={60} c="#FFE3EC" r={8} sw={8} /></g>
      <Tay k="xoe" x={420} y={1080} s={1.9} rot={18} da="#F0CBAA" mong="#FF4F94" ao="#E86A9A" tu={240} />
      <g transform={`translate(${440 + q * 9} ${590 + q * 22}) rotate(38)`}><path d="M0 0 V-60" stroke="#D8347A" strokeWidth={24} strokeLinecap="round" /><path d="M0 -60 V-120" stroke="#C8CED4" strokeWidth={14} /><path d="M-24 -120 H24 L16 -380 H-16Z" fill="#241A24" stroke={LN} strokeWidth={8} /></g>
      <g transform={`translate(${q * 9} ${q * 22})`}><Tay k="camTruoc" x={790} y={360} s={1.25} rot={-118} da="#F0CBAA" mong="#FF4F94" ao="#E86A9A" tu={190} /></g>
      <Sang x={360} y={560} r={420} c="#FFFFFF" k={0.35} />
    </g>
  );
};

/* 8b. Túi vải đổ ra cọc tiền */
const TuiTien: React.FC = () => {
  const roi = [0, 1, 2, 3, 4].map((i) => useK(3 + i * 6, 14 + i * 6)); // số lượng cố định
  return (
    <g>
      <rect width={W} height={H} fill="#B8934E" />{Array.from({ length: 28 }).map((_, i) => <path key={i} d={`M-20 ${i * 72} H1100`} stroke="#94733A" strokeWidth={6} />)}{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${60 + i * 120} 0 V1920`} stroke="#C8342A" strokeWidth={i % 4 === 0 ? 12 : 0} opacity={0.5} />)}
      <rect width={W} height={H} fill="#2A1206" opacity={0.35} /><Sang x={560} y={900} r={880} c="#FFC060" k={0.75} nhay />
      <g><path d="M150 360 Q120 180 320 170 L760 190 Q950 210 910 400 L860 640 Q540 730 210 640Z" fill="#7A8660" stroke={LN} strokeWidth={11} /><path d="M210 640 Q540 730 860 640 Q820 760 540 770 Q260 760 210 640Z" fill="#33391F" stroke={LN} strokeWidth={10} /><path d="M260 190 Q330 40 500 170 M560 180 Q690 50 780 196" stroke={LN} strokeWidth={34} fill="none" /><path d="M260 190 Q330 40 500 170 M560 180 Q690 50 780 196" stroke="#56603F" strokeWidth={20} fill="none" /><path d="M190 430 Q540 510 890 430" stroke="#56603F" strokeWidth={12} strokeDasharray="30 16" fill="none" /></g>
      {[[320, 930, -14, "#8FB48A"], [720, 900, 10, "#C98A86"], [540, 1080, 3, "#7FA6C4"], [270, 1230, 8, "#C98A86"], [770, 1230, -9, "#8FB48A"]].map(([x, y, r, c], i) => <g key={i} transform={`translate(0 ${(roi[i] - 1) * 420})`} opacity={Math.min(1, roi[i] * 3)}><CocTien x={x as number} y={y as number} s={1.45} rot={r as number} c={c as string} /></g>)}
      {/* tay anh Vinh giữ miệng túi */}
      <Tay k="up" x={1010} y={470} s={1.2} rot={70} da={DA_VINH} ao="#3F5A78" tu={190} />
    </g>
  );
};

/* 9. Tấm ảnh: thấy ảnh, rồi bàn tay úp xuống */
const Anh: React.FC<{ k: "thay" | "up" }> = ({ k }) => {
  const f = useCurrentFrame();
  const lat = k === "up" ? interpolate(f, [24, 50], [0, 1], clampNT) : 0;
  const tay = k === "up" ? interpolate(f, [4, 24], [0, 1], clampNT) : 0;
  const goc = Math.cos(Math.PI * lat);
  const nhet = k === "up" ? interpolate(f, [80, 116], [0, -1150], clampNT) : 0; // nhét vào đáy túi
  return (
    <g>
      <rect width={W} height={H} fill="#7A8660" />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M-20 ${i * 100} q540 ${40 - (i % 3) * 30} 1120 0`} stroke="#66724E" strokeWidth={9} fill="none" />)}
      <path d="M0 0 H1080 V190 Q540 300 0 190Z" fill="#33391F" stroke={LN} strokeWidth={10} />
      <CocTien x={120} y={1420} s={1.4} rot={-16} /><CocTien x={970} y={1480} s={1.4} rot={14} c="#C98A86" /><CocTien x={1010} y={420} s={1.2} rot={-12} c="#7FA6C4" />
      <rect width={W} height={H} fill="#241004" opacity={0.3} /><Sang x={540} y={850} r={820} c="#FFC060" k={0.7} nhay />
      <g transform={`translate(0 ${nhet})`}>
      <g transform={`translate(540 ${860 + lat * 60}) scale(${Math.max(0.03, Math.abs(goc))} 1) translate(-540 -860)`}>
        {goc >= 0 ? <AnhSun x={540} y={860} s={2.25} rot={-4} /> : <g transform="rotate(4 540 860)"><B x={192} y={398} w={698} h={922} c="#EFE6CC" r={12} sw={12} /><path d="M250 520 h220 M250 570 h160" stroke="#C8BA94" strokeWidth={12} /><path d="M800 1180 q-60 -50 -110 10" stroke="#C8BA94" strokeWidth={9} fill="none" /></g>}
      </g>
      {k === "up" && <Tay k="xoe" x={1120 - tay * 440 - lat * 120} y={1440 - tay * 330} s={1.7} rot={-52 + lat * 18} flip da={DA_THOA} ao="#B88A96" tu={220} />}
      </g>
      <path d="M0 0 H1080 V120 Q540 230 0 120Z" fill="#7A8660" stroke={LN} strokeWidth={10} /><path d="M0 84 Q540 194 1080 84" stroke="#56603F" strokeWidth={12} strokeDasharray="34 18" fill="none" />
      {k === "thay" && <Tay k="camTruoc" x={930} y={1330} s={1.35} rot={-44} flip da={DA_THOA} ao="#B88A96" tu={200} />}
    </g>
  );
};
/* 28b. Anh Lộc cầm tấm ảnh cũ */
const AnhLoc: React.FC = () => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 5) * 0.7;
  const nuoc = interpolate(f, [34, 56], [0, 1], clampNT);
  return (
    <g>
      <MatGo id="nt-al" c={["#A8845A", "#6A4A2E"]} /><Sang x={540} y={760} r={860} c="#FFF0D0" k={0.5} />
      <g transform={`rotate(${r} 540 1200)`}>
        <Tay k="camSau" x={180} y={1270} s={1.6} rot={38} da="#C89A74" /><Tay k="camSau" x={900} y={1270} s={1.6} rot={-38} flip da="#C89A74" />
        <AnhSun x={540} y={830} s={2.3} rot={-2} cu />
        <Tay k="camTruoc" x={180} y={1270} s={1.6} rot={38} da="#C89A74" mong="#D8BCA0" ao="#8A8472" tu={200} gia /><Tay k="camTruoc" x={900} y={1270} s={1.6} rot={-38} flip da="#C89A74" mong="#D8BCA0" ao="#8A8472" tu={200} gia />
        {nuoc > 0 && <g><path d={`M690 ${470 + nuoc * 560} q-26 46 0 62 q26 -16 0 -62Z`} fill="#CDEBF6" stroke="#5E8CA0" strokeWidth={5} opacity={nuoc < 1 ? 1 : 0} />{nuoc >= 1 && <ellipse cx={690} cy={1060} rx={36} ry={20} fill="#CDEBF6" stroke="#5E8CA0" strokeWidth={5} opacity={0.85} />}</g>}
      </g>
    </g>
  );
};
/* 28d. Ảnh thờ bà cụ */
const BanThoBa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><Doc id="nt-bt" c={["#6E7860", "#A8AC88", "#6A7058"]} /></defs><rect width={W} height={H} fill="url(#nt-bt)" />
      <path d="M700 0 L1080 0 V900 L300 1500Z" fill="#FFF6D8" opacity={0.18} />
      <B x={240} y={330} w={600} h={770} c="#5A3018" r={8} sw={12} /><rect x={282} y={372} width={516} height={686} fill="#CFCDC6" stroke={LN} strokeWidth={8} />
      <svg x={286} y={376} width={508} height={678} viewBox="-250 -270 500 668"><rect x={-260} y={-280} width={520} height={690} fill="#CFCDC6" /><MatBaCu xam /></svg>
      <path d="M310 400 L560 372 L420 1058 H300Z" fill="#fff" opacity={0.14} />
      <B x={60} y={1200} w={960} h={60} c="#7A4020" sw={10} /><B x={100} y={1260} w={880} h={140} c="#5E2E16" sw={9} /><path d="M140 1330 q100 -60 200 0 t200 0 t200 0 t200 0" stroke="#A86A34" strokeWidth={12} fill="none" />
      <path d="M430 1200 q-30 -110 -10 -130 H660 q20 20 -10 130Z" fill="#D8CBA8" stroke={LN} strokeWidth={9} /><path d="M440 1120 q50 30 100 0 t100 0" stroke="#3C5FA8" strokeWidth={9} fill="none" />
      {[500, 540, 580].map((x, i) => <g key={x}><path d={`M${x} 1072 L${x + (i - 1) * 16} 850`} stroke="#A8302A" strokeWidth={11} /><circle cx={x + (i - 1) * 16} cy={846} r={11} fill="#FF9A3A" /><Sang x={x + (i - 1) * 16} y={846} r={70} c="#FF9A3A" k={0.7} /></g>)}
      {[0, 1].map((i) => <path key={i} d={`M${524 + i * 32} 830 q${40 * Math.sin(f / 18 + i)} -120 0 -240 q${-40 * Math.sin(f / 22 + i)} -130 10 -260`} stroke="#FFFFFF" strokeWidth={16} fill="none" opacity={0.28} strokeLinecap="round" />)}
      <ellipse cx={830} cy={1184} rx={110} ry={26} fill="#FBF6E6" stroke={LN} strokeWidth={8} />{[[780, 1150], [830, 1136], [880, 1150], [810, 1100], [856, 1098]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={34} fill="#E8A93A" stroke={LN} strokeWidth={7} />)}
      <path d="M180 1200 h70 l14 -110 h-98Z" fill="#E8F0F4" stroke={LN} strokeWidth={8} />
    </g>
  );
};

/* 10b. Cận nồi cơm cháy */
const NoiChay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><radialGradient id="nt-nc"><stop offset="0%" stopColor="#4A2A16" /><stop offset="62%" stopColor="#1E120E" /><stop offset="100%" stopColor="#0C0808" /></radialGradient></defs>
      <rect width={W} height={H} fill="#4E5A48" />{Array.from({ length: 24 }).map((_, i) => <rect key={i} x={(i % 4) * 280 - 10} y={Math.floor(i / 4) * 330} width={268} height={318} fill="#5E6A56" stroke="#3E4838" strokeWidth={8} />)}
      <circle cx={540} cy={900} r={470} fill="#8A9096" stroke={LN} strokeWidth={14} /><circle cx={540} cy={900} r={420} fill="url(#nt-nc)" stroke={LN} strokeWidth={10} />
      <path d="M20 860 h90 v90 h-90Z M970 860 h90 v90 h-90Z" fill="#2E323A" stroke={LN} strokeWidth={11} />
      {Array.from({ length: 90 }).map((_, i) => { const a = i * 2.4; const r = 18 * Math.sqrt(i) * 1.7; return <ellipse key={i} cx={540 + Math.cos(a) * r} cy={900 + Math.sin(a) * r} rx={20} ry={11} fill={r > 220 ? "#1A100C" : r > 140 ? "#5A341A" : ["#E8DCC0", "#D8B880", "#C89A5A"][i % 3]} stroke="#1A100C" strokeWidth={3} transform={`rotate(${i * 67} ${540 + Math.cos(a) * r} ${900 + Math.sin(a) * r})`} />; })}
      <g style={{ filter: "blur(12px)" }}>{Array.from({ length: 12 }).map((_, i) => { const t = ((f * 1.4 + i * 14) % 168) / 168; return <ellipse key={i} cx={420 + (i * 97) % 300 + Math.sin(f / 18 + i) * 60} cy={900 - t * 900} rx={90 + t * 150} ry={70 + t * 100} fill={i % 2 ? "#141012" : "#5A5450"} opacity={0.5 * (1 - t)} />; })}</g>
    </g>
  );
};

/* 11b. Điện thoại mới trên tay móng hồng: giao diện tự vẽ */
const DienThoai: React.FC<{ goi?: boolean }> = ({ goi }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#B83E72" />{Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${90 + (i % 3) * 360 + (Math.floor(i / 3) % 2) * 180} ${180 + Math.floor(i / 3) * 320} c-50 -70 -116 0 0 80 c116 -80 50 -150 0 -80Z`} fill="#D8608E" opacity={0.55} />)}
      <Sang x={540} y={820} r={860} c="#FFC2E0" k={0.6} />
      <g transform={`rotate(${4 + Math.sin(f / 20)} 540 1000)`}>
        <Tay k="camSau" x={560} y={1290} s={2.3} rot={4} da="#F0CBAA" />
        <B x={300} y={270} w={500} h={1010} c="#F4B8D0" r={64} sw={14} /><B x={326} y={298} w={448} h={954} c="#2A1438" r={44} sw={6} /><circle cx={550} cy={334} r={12} fill="#0A0410" />
        {goi ? <g><T x={550} y={520} s={58} c="#fff" w={800}>Cô Lệ</T><T x={550} y={592} s={38} c="#FFC2E0" w={600}>đang gọi đi</T><circle cx={550} cy={790} r={110} fill="#5B2A6E" /><T x={550} y={834} s={130} c={VANG} w={900}>L</T>{[0, 1].map((i) => <circle key={i} cx={550} cy={790} r={120 + ((f * 2 + i * 45) % 90)} fill="none" stroke="#FFC2E0" strokeWidth={6} opacity={1 - ((f * 2 + i * 45) % 90) / 90} />)}<circle cx={550} cy={1110} r={60} fill="#E8382E" /><path d="M516 1116 q34 -26 68 0" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" /></g>
          : <g><T x={550} y={500} s={110} c="#fff" w={800}>22:14</T>
            <rect x={352} y={570} width={396} height={150} rx={26} fill="#FFFFFF" /><T x={376} y={624} s={34} w={800} a="start">Cô Lệ</T><T x={376} y={680} s={32} w={600} a="start" c="#4A3A56">Nhà ấy hay cãi nhau à?</T>
            <g opacity={interpolate(f, [24, 36], [0, 1], clampNT)}><rect x={352} y={744} width={396} height={150} rx={26} fill="#FFFFFF" /><T x={376} y={798} s={34} w={800} a="start">Cô Lệ</T><T x={376} y={854} s={32} w={600} a="start" c="#4A3A56">Kể thêm cô nghe</T></g></g>}
        <path d="M330 320 L520 300 L360 1240 L330 1200Z" fill="#fff" opacity={0.12} />
        <path d="M706 330 l14 -34 l14 34 l34 14 l-34 14 l-14 34 l-14 -34 l-34 -14Z" fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 7)} />
        <Tay k="camTruoc" x={560} y={1290} s={2.3} rot={4} da="#F0CBAA" mong="#FF4F94" ao="#E86A9A" tu={150} />
      </g>
    </g>
  );
};

/* 13c, 30d. Giường đôi hai gối: một bên trống */
const HaiGoi: React.FC<{ chin?: boolean }> = ({ chin }) => {
  const f = useCurrentFrame();
  const n = chin ? Math.min(9, Math.floor(interpolate(f, [6, 70], [0, 9.9], clampNT))) : 0;
  return (
    <g>
      <defs><Doc id={chin ? "nt-hg1" : "nt-hg0"} c={["#1E2C40", "#3A4C60"]} /></defs><rect width={W} height={H} fill={`url(#${chin ? "nt-hg1" : "nt-hg0"})`} />
      {/* vách đầu giường: cửa sổ trăng */}
      <B x={350} y={130} w={380} h={360} c="#0E1A30" sw={12} /><circle cx={620} cy={240} r={40} fill="#F2EFDC" /><path d="M540 130 v360 M350 310 h380" stroke={LN} strokeWidth={14} /><path d="M540 130 v360 M350 310 h380" stroke="#8A9AA8" strokeWidth={6} />
      {chin && Array.from({ length: n }).map((_, i) => <path key={i} d={`M${130 + (i % 5) * 34 + (i > 4 ? 0 : 0)} ${(i > 4 ? 400 : 260)} v90`} stroke="#E8E4D4" strokeWidth={9} strokeLinecap="round" />)}{chin && n >= 5 && <path d="M112 340 L286 268" stroke="#E8E4D4" strokeWidth={9} strokeLinecap="round" />}
      <path d="M40 620 Q540 520 1040 620 V1920 H40Z" fill="#5A3A24" stroke={LN} strokeWidth={12} />
      <path d="M90 700 H990 L1060 1920 H20Z" fill="#B8C4CC" stroke={LN} strokeWidth={10} />
      {[[310, "#E8DCD0", 1], [770, "#E8DCD0", 0]].map(([x, c, lom], i) => <g key={i}><path d={`M${(x as number) - 180} 770 Q${x} 716 ${(x as number) + 180} 770 Q${(x as number) + 206} 880 ${(x as number) + 176} 980 Q${x} 1030 ${(x as number) - 176} 980 Q${(x as number) - 206} 880 ${(x as number) - 180} 770Z`} fill={c as string} stroke={LN} strokeWidth={10} /><path d={`M${(x as number) - 130} 800 q10 80 0 150 M${(x as number) + 130} 800 q-10 80 0 150`} stroke="#B8A898" strokeWidth={8} fill="none" />{lom ? <ellipse cx={x as number} cy={880} rx={86} ry={56} fill="#C8B8A8" /> : null}</g>)}
      {/* chăn: bên trái lật, bên phải phẳng nguyên nếp */}
      <path d="M540 1110 H1010 L1060 1920 H540Z" fill="#7A5A78" stroke={LN} strokeWidth={10} /><path d="M540 1110 H1010 L1016 1210 H540Z" fill="#A88AA4" stroke={LN} strokeWidth={8} /><path d="M700 1220 V1920 M860 1220 L880 1920 M550 1500 H1040" stroke="#66486A" strokeWidth={8} />
      <path d="M70 1240 Q250 1160 540 1300 V1920 H20Z" fill="#7A5A78" stroke={LN} strokeWidth={10} /><path d="M70 1240 Q250 1160 540 1300 L520 1410 Q300 1280 60 1370Z" fill="#A88AA4" stroke={LN} strokeWidth={8} /><path d="M180 1400 Q260 1600 220 1920 M380 1430 Q420 1640 400 1920" stroke="#66486A" strokeWidth={9} fill="none" />
      <path d="M350 490 L730 490 L1010 1920 H420Z" fill="#CFE2FF" opacity={0.12} />{chin && <MuaNT n={30} op={0.12} />}
    </g>
  );
};

/* 15. Bàn tay đặt lên tường gạch, vách ván cũ hiện mờ chồng lên, khe sáng, rồi con mắt trẻ con */
const TayTuong: React.FC<{ k?: "tay" | "van" | "mat" }> = ({ k = "van" }) => {
  const f = useCurrentFrame();
  const van = k === "tay" ? 0 : k === "mat" ? 0.94 : interpolate(f, [44, 104], [0, 0.9], clampNT);
  const mat = k === "mat" ? interpolate(f, [14, 34], [0, 1], clampNT) : 0;
  const chop = mat * (f % 80 > 74 ? 0.1 : 1);
  const id = `nt-tt-${k}`;
  const khe = 432;
  return (
    <g>
      {/* tường gạch quét vôi xanh, chỗ bong */}
      <defs><Doc id={`${id}w`} c={["#4E6E72", "#6E9088", "#3E585E"]} /><radialGradient id={`${id}m`}><stop offset="0%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#04060E" stopOpacity={0.75} /></radialGradient><clipPath id={`${id}k`}><rect x={khe - 46} y={640} width={92} height={300} /></clipPath></defs>
      <rect width={W} height={H} fill={`url(#${id}w)`} />
      <path d="M90 200 Q300 120 520 210 Q700 170 840 300 Q960 470 880 700 Q960 960 820 1120 Q560 1230 360 1130 Q140 1080 120 820 Q30 480 90 200Z" fill="#E0D0BC" stroke="#3E585E" strokeWidth={10} />
      <clipPath id={`${id}g`}><path d="M90 200 Q300 120 520 210 Q700 170 840 300 Q960 470 880 700 Q960 960 820 1120 Q560 1230 360 1130 Q140 1080 120 820 Q30 480 90 200Z" /></clipPath>
      <g clipPath={`url(#${id}g)`}>{Array.from({ length: 10 }).map((_, r) => Array.from({ length: 6 }).map((__, c) => <B key={`${r}${c}`} x={c * 220 - (r % 2) * 110 - 30} y={130 + r * 112} w={206} h={98} c={["#B8604A", "#A8523E", "#C46C54", "#9E4A38"][(r * 3 + c) % 4]} r={8} sw={6} />))}</g>
      {/* vách ván cũ hiện mờ */}
      {van > 0 && <g opacity={van}>
        <VachVan x={-40} y={-20} w={1180} h={1960} n={5} id={id} mauKhe={k === "mat" ? "#FFDE96" : "#FFC86A"} />
        {[...Array(6)].map((_, i) => <g key={i}><rect x={-44 + i * 236} y={0} width={14} height={H} fill="#FFE2A0" opacity={0.75 + 0.2 * Math.sin(f / 8 + i)} /><Sang x={-36 + i * 236} y={800 + (i % 2) * 260} r={300} c="#FFC25A" k={0.3 * van} /></g>)}
      </g>}
      {/* khe rộng giữa hai tấm ván, con mắt trẻ con */}
      {k !== "tay" && <g opacity={k === "mat" ? 1 : van}>
        <path d={`M${khe - 8} 560 Q${khe - 54} 790 ${khe - 10} 1030 H${khe + 12} Q${khe + 54} 790 ${khe + 8} 560Z`} fill={k === "mat" ? "#1A0E0A" : "#FFDC8C"} stroke={LN} strokeWidth={8} />
        {k === "mat" && <g>
          <clipPath id={`${id}h`}><path d={`M${khe - 8} 560 Q${khe - 54} 790 ${khe - 10} 1030 H${khe + 12} Q${khe + 54} 790 ${khe + 8} 560Z`} /></clipPath>
          <g clipPath={`url(#${id}h)`} opacity={mat}><rect x={khe - 60} y={600} width={120} height={420} fill="#C49A7C" /><path d={`M${khe - 60} 600 h120 v90 q-60 -30 -120 0Z`} fill="#1A1218" /><path d={`M${khe - 56} 742 q50 -28 110 -4`} stroke="#1A1218" strokeWidth={11} fill="none" /><path d={`M${khe - 60} 806 Q${khe} ${806 - 62 * chop} ${khe + 60} 806 Q${khe} ${806 + 46 * chop} ${khe - 60} 806Z`} fill="#FBF4E0" stroke={LN} strokeWidth={8} />{chop > 0.4 && <g><circle cx={khe + Math.sin(f / 20) * 7} cy={802} r={25} fill="#3A2218" /><circle cx={khe + Math.sin(f / 20) * 7} cy={802} r={12} fill="#0A0606" /><circle cx={khe + 10} cy={792} r={7} fill="#FFE9B0" /></g>}</g>
        </g>}
      </g>}
      {/* bàn tay anh Vinh đặt lên tường */}
      <g transform={`translate(0 ${k === "tay" ? interpolate(f, [0, 18], [500, 0], clampNT) : 0})`}><Tay k="xoe" x={k === "mat" ? 860 : 660} y={1120} s={2} rot={k === "mat" ? 14 : 6} flip da={DA_VINH} ao="#3F5A78" tu={230} /></g>
      <rect width={W} height={H} fill={`url(#${id}m)`} />
    </g>
  );
};

/* 25a. Bàn tay bà cụ (trong tay áo gấm) vuốt tóc chị Thoa */
const VuotToc: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [4, 96], [0, 1], clampNT);
  return (
    <g>
      <Nhung id="nt-vt2" c={["#8A3A2A", "#2A0C10"]} /><Sang x={420} y={700} r={860} c="#FFC88A" k={0.6} nhay />
      {/* đầu chị Thoa cúi, nhìn từ bên, tóc búi sau */}
      <path d="M150 1920 Q160 1440 420 1330 Q760 1330 930 1920Z" fill="#5E8C7A" stroke={LN} strokeWidth={12} />
      <path d="M420 1360 Q520 1440 660 1390 L640 1230 H440Z" fill="#CFA07C" stroke={LN} strokeWidth={10} />
      <circle cx={840} cy={960} r={140} fill="#241A1E" stroke={LN} strokeWidth={12} /><path d="M760 900 Q840 860 920 930 M750 970 Q840 920 940 1000" stroke="#4A3A40" strokeWidth={10} fill="none" />
      <path d="M250 900 Q230 1220 420 1290 Q640 1330 740 1150 Q800 900 660 760 Q420 640 290 780Z" fill={DA_THOA} stroke={LN} strokeWidth={12} />
      <path d="M262 900 Q200 610 520 570 Q840 590 826 960 Q820 1170 700 1230 Q720 1010 600 900 Q440 800 262 900Z" fill="#241A1E" stroke={LN} strokeWidth={12} /><path d="M360 720 Q600 620 770 900 M330 800 Q600 700 740 1050 M480 620 Q740 660 800 900" stroke="#4A3A40" strokeWidth={10} fill="none" />
      <path d="M330 1010 q44 24 84 0" stroke={LN} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M318 958 q40 -26 90 -8" stroke="#241A1E" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M330 1180 q30 -18 62 0" stroke="#8A2E2A" strokeWidth={11} fill="none" strokeLinecap="round" /><ellipse cx={640} cy={1080} rx={34} ry={50} fill={DA_THOA} stroke={LN} strokeWidth={9} />
      {[0, 1].map((i) => { const k = ((f + i * 30) % 60) / 60; return <path key={i} d={`M${350 + i * 22} ${1040 + k * 190} q-16 30 0 42 q16 -12 0 -42Z`} fill="#BFE6F4" stroke="#5E8CA0" strokeWidth={4} opacity={1 - k * 0.6} />; })}
      <Tay k="up" x={560 + t * 170} y={560 + t * 120} s={1.6} rot={-38 + t * 16} da={DA_LE} mong="#7A1A3A" ao={GAM} vien={VANG} tu={200} gia />
    </g>
  );
};

/* 27b. Sổ trả nợ của anh Lộc: sáu năm gạch dần */
const SoNo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <MatGo id="nt-so" c={["#7A5A3E", "#4A3020"]} /><Sang x={540} y={800} r={820} c="#FFE9C0" k={0.45} />
      <g transform="rotate(-3 540 840)"><B x={130} y={270} w={820} h={1120} c="#FFF9E6" r={10} sw={12} /><path d="M236 280 V1386" stroke="#E8A0A0" strokeWidth={6} />{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M140 ${420 + i * 88} H940`} stroke="#B8CCE0" strokeWidth={5} />)}
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={130} cy={330 + i * 110} r={16} fill="#4A3020" stroke={LN} strokeWidth={6} />)}
        <T x={580} y={380} s={62} w={900} c="#8A2A24">TRẢ NỢ CHỦ</T>
        {["Năm 1: mười triệu", "Năm 2: mười triệu", "Năm 3: mười triệu", "Năm 4: mười triệu", "Năm 5: mười triệu", "Năm 6: mười triệu"].map((s, i) => { const t = interpolate(f, [8 + i * 13, 18 + i * 13], [0, 1], clampNT); return <g key={i}><T x={280} y={496 + i * 132} s={50} w={700} a="start" c="#2E3A5A">{s}</T><path d={`M272 ${480 + i * 132} L${272 + 520 * t} ${476 + i * 132 + (i % 2) * 8}`} stroke="#C8342A" strokeWidth={9} strokeLinecap="round" opacity={t > 0 ? 1 : 0} /></g>; })}
        <g opacity={interpolate(f, [90, 100], [0, 1], clampNT)}><T x={560} y={1310} s={74} w={900} c="#C8342A" rot={-6}>HẾT NỢ</T><path d="M380 1334 L760 1296" stroke="#C8342A" strokeWidth={10} strokeLinecap="round" /></g></g>
      <g transform="rotate(32 900 1500)"><B x={880} y={1280} w={44} h={330} c="#2E5AA8" r={10} sw={9} /><path d="M880 1610 h44 l-22 60Z" fill="#E8DCC0" stroke={LN} strokeWidth={8} /></g>
    </g>
  );
};

/* 2b, 25b. Mâm tiền cận */
const MamCan: React.FC = () => (
  <g>
    <Nhung id="nt-mam" c={["#A0203A", "#34081A"]} hoa="#C84A58" /><Sang x={540} y={760} r={820} c="#FFB45A" k={0.65} nhay />
    <path d="M0 1120 H1080 V1920 H0Z" fill="#5A1A16" stroke={LN} strokeWidth={10} /><path d="M0 1170 H1080" stroke={VANG} strokeWidth={14} strokeDasharray="50 22" />
    <MamTien x={540} y={1040} s={2} />
    {[110, 970].map((x) => <g key={x}><rect x={x - 30} y={700} width={60} height={420} fill="#C83A34" stroke={LN} strokeWidth={8} /><path d={`M${x} 700 Q${x - 40} 630 ${x} 520 Q${x + 40} 630 ${x} 700Z`} fill="#FFB23E" /><path d={`M${x} 696 Q${x - 18} 650 ${x} 600 Q${x + 18} 650 ${x} 696Z`} fill="#FFF3B8" /><Sang x={x} y={620} r={320} k={0.5} nhay /></g>)}
  </g>
);

export const NOI_TRUNG_CAN: Record<string, string> = {
  muaTin: "Dưới gầm bàn: tay móng hồng đưa mẩu giấy tin, tay áo gấm trả cọc tiền", batRung: "bát nước rung rồi sôi, nến ngả", batMat: "trong bát: mặt cô đồng tan, hiện mặt bà cụ", batMatSan: "mặt bà cụ có sẵn", batNut: "bát cạn khô, nứt đôi, bàn tay buông", batNguoi: "bát nước trong phòng tối", batHang: "trong bát: hàng người chờ hỏi",
  namNgon: "một tay một ngón, một tay năm ngón", baHong: "ba dải: xe cháy, rau đổ, tay bó bột (hiện lần lượt)", sonMong: "sơn móng tay hồng", tuiTien: "túi vải đổ ra cọc tiền", anhSun: "tấm ảnh bé gái răng sún trong túi tiền", anhUp: "bàn tay úp tấm ảnh xuống", anhLoc: "hai bàn tay run cầm tấm ảnh cũ", banThoBa: "ảnh thờ bà cụ khăn mỏ quạ",
  noiChay: "nồi cơm cháy", dienThoai: "điện thoại mới, tin nhắn", dienThoaiGoi: "điện thoại đang gọi", haiGoi: "giường hai gối, một bên trống", haiGoiChin: "như trên, chín vạch đếm ngày trên vách", tayTuong: "bàn tay đặt lên tường gạch", vanHien: "vách ván cũ hiện mờ chồng lên tường gạch", matKhe: "con mắt trẻ con sau khe ván", vuotToc: "bàn tay áo gấm vuốt tóc người đang khóc", soNo: "sổ trả nợ sáu năm", mamTien: "mâm tiền lễ giữa hai cây nến",
};
export const NoiTrungCan: React.FC<{ variant?: string }> = ({ variant }) => {
  switch (variant) {
    case "batRung": return <BatCan k="rung" />;
    case "batNut": return <BatCan k="nut" />;
    case "batNguoi": return <BatCan k="nguoi" />;
    case "batMat": return <BatMat />;
    case "batMatSan": return <BatMat san />;
    case "batHang": return <BatHang />;
    case "namNgon": return <NamNgon />;
    case "baHong": return <BaHong />;
    case "sonMong": return <SonMong />;
    case "tuiTien": return <TuiTien />;
    case "anhSun": return <Anh k="thay" />;
    case "anhUp": return <Anh k="up" />;
    case "anhLoc": return <AnhLoc />;
    case "banThoBa": return <BanThoBa />;
    case "noiChay": return <NoiChay />;
    case "dienThoai": return <DienThoai />;
    case "dienThoaiGoi": return <DienThoai goi />;
    case "haiGoi": return <HaiGoi />;
    case "haiGoiChin": return <HaiGoi chin />;
    case "tayTuong": return <TayTuong k="tay" />;
    case "vanHien": return <TayTuong k="van" />;
    case "matKhe": return <TayTuong k="mat" />;
    case "vuotToc": return <VuotToc />;
    case "soNo": return <SoNo />;
    case "mamTien": return <MamCan />;
    default: return <MuaTin />;
  }
};
