import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { LINE } from "../Character";
import { clamp, FONT, Quang, r01, useHas, useUid } from "../SceneryVotVong";
import { KiemLenh } from "./HanGanDo";
import { Khoi, LOOK, Nen, Nguoi, Oi } from "./HanGanDien";

/* Tập "le-han-gan": đền Tiên La (vẽ chung, không chép đền thật), tranh in ván kể tích Chầu, nhà chồng Ngân, nhà mẹ đẻ, trụ sở xã, đường làng, cổng từng nhà, nhà ông thầy xưa, gian ba giường. */

const Troi: React.FC<{ a: string; b: string; h?: number }> = ({ a, b, h = H }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></linearGradient></defs><rect width={W} height={h} fill={`url(#${id})`} /></g>; };
const May: React.FC<{ y: number; c?: string; n?: number }> = ({ y, c = "#FFF", n = 3 }) => { const f = useCurrentFrame(); return <g fill={c} opacity={0.8}>{Array.from({ length: n }).map((_, i) => { const x = ((i * 430 + f * 0.5) % 1500) - 200, yy = y + (i % 2) * 110; return <path key={i} d={`M${x} ${yy} q-10 -44 40 -44 q20 -46 74 -26 q50 -20 66 26 q48 0 40 44Z`} />; })}</g>; };
const Cay: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string; i?: number }> = ({ x, y, s = 1, c = "#5E9A48", c2 = "#78B258", i = 0 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 0 Q-10 -160 -30 -300 H30 Q12 -160 26 0Z" fill="#7A5638" stroke={LINE} strokeWidth={6} />{[[-90, -330], [80, -340], [-40, -430], [60, -450], [0, -360]].map(([a, b], k) => <ellipse key={k} cx={a + Math.sin(f / 24 + k + i) * 5} cy={b} rx={112} ry={84} fill={k % 2 ? c : c2} stroke={LINE} strokeWidth={5} />)}</g>; };
const Cau: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 700 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y})`}><path d={`M-14 0 L-9 ${-h} H9 L14 0Z`} fill="#A89A7A" stroke={LINE} strokeWidth={5} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-12 ${-h * (0.1 + i * 0.1)} h24`} stroke="#7A6C50" strokeWidth={4} />)}{[-76, -44, -14, 16, 46, 78].map((a, i) => <path key={a} d="M0 0 Q26 -120 0 -230 Q-26 -120 0 0Z" fill={i % 2 ? "#4E8A3E" : "#6AA850"} stroke={LINE} strokeWidth={4} transform={`translate(0 ${-h}) rotate(${a + Math.sin(f / 22 + i) * 3})`} />)}</g>; };
/** xe đạp nữ nhìn ngang, dựng chân chống */
export const XeDap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={LINE} strokeLinecap="round" strokeLinejoin="round">
    {[-150, 150].map((c) => <g key={c}><circle cx={c} cy={-92} r={88} strokeWidth={13} /><circle cx={c} cy={-92} r={76} stroke="#C8D0D4" strokeWidth={5} />{[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d={`M${c - 76 * Math.cos(a / 57.3)} ${-92 - 76 * Math.sin(a / 57.3)} L${c + 76 * Math.cos(a / 57.3)} ${-92 + 76 * Math.sin(a / 57.3)}`} stroke="#8A949A" strokeWidth={2.5} />)}</g>)}
    <path d="M-150 -92 L-10 -92 L-60 -236 M-10 -92 L112 -224 M-60 -200 Q40 -140 112 -224 L150 -92 M112 -224 L100 -286" strokeWidth={19} /><path d="M-150 -92 L-10 -92 L-60 -236 M-10 -92 L112 -224 M-60 -200 Q40 -140 112 -224 L150 -92 M112 -224 L100 -286" stroke="#3E8A7A" strokeWidth={11} />
    <path d="M100 -286 Q60 -296 48 -270" strokeWidth={12} /><path d="M-96 -250 Q-60 -272 -20 -246 L-60 -232Z" fill="#4A3228" strokeWidth={5} /><path d="M126 -282 H204 L192 -212 H138Z" fill="#C99A5B" strokeWidth={5} /><path d="M-196 -200 H-84" strokeWidth={9} /><circle cx={-10} cy={-92} r={20} fill="#8A949A" strokeWidth={5} /><path d="M-40 -92 L-70 -4" strokeWidth={8} />
  </g>
);
const NhaNgoi: React.FC<{ x: number; y: number; w: number; mai?: string; tuong?: string }> = ({ x, y, w, mai = "#B05A3E", tuong = "#E0CFA8" }) => <g><rect x={x} y={y - w * 0.36} width={w} height={w * 0.36} fill={tuong} stroke={LINE} strokeWidth={5} /><path d={`M${x - w * 0.08} ${y - w * 0.34} L${x + w * 0.1} ${y - w * 0.6} H${x + w * 0.9} L${x + w * 1.08} ${y - w * 0.34}Z`} fill={mai} stroke={LINE} strokeWidth={5} /><rect x={x + w * 0.42} y={y - w * 0.26} width={w * 0.16} height={w * 0.26} fill="#6E4226" stroke={LINE} strokeWidth={4} /><rect x={x + w * 0.12} y={y - w * 0.25} width={w * 0.16} height={w * 0.13} fill="#7FA6B0" stroke={LINE} strokeWidth={4} /><rect x={x + w * 0.72} y={y - w * 0.25} width={w * 0.16} height={w * 0.13} fill="#7FA6B0" stroke={LINE} strokeWidth={4} /></g>;

/* ---------- Đền Tiên La ---------- */
export const TienLa: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  if (has("trong"))
    return (
      <g>
        <rect width={W} height={H} fill="#3A1610" />{[60, 1020].map((x) => <g key={x}><rect x={x - 62} width={124} height={1500} fill="#9A2418" stroke={LINE} strokeWidth={6} /><path d={`M${x - 40} 200 q80 90 0 190 q-40 90 60 180 q40 90 -50 190 q-30 90 50 180`} stroke="#E9B43A" strokeWidth={14} fill="none" /></g>)}
        <path d="M122 0 H958 V210 Q540 330 122 210Z" fill="#6E1C12" stroke={LINE} strokeWidth={6} /><path d="M140 190 Q540 306 940 190" stroke="#E9B43A" strokeWidth={10} fill="none" strokeDasharray="30 14" />
        <Quang x={540} y={760} r={620} k={0.8} />
        {/* tượng nữ tướng: chỉ thấy bóng áo vàng, mặt khuất trong khói */}
        <path d="M330 1130 Q300 820 400 640 Q470 540 540 536 Q610 540 680 640 Q780 820 750 1130Z" fill="#B87A1C" stroke={LINE} strokeWidth={6} /><path d="M396 1130 Q400 860 470 700 H610 Q680 860 684 1130Z" fill="#E9B43A" stroke={LINE} strokeWidth={5} /><path d="M470 700 L540 800 L610 700" stroke="#B8281E" strokeWidth={16} fill="none" /><rect x={430} y={892} width={220} height={34} fill="#B8281E" stroke={LINE} strokeWidth={5} />
        <ellipse cx={540} cy={560} rx={78} ry={92} fill="#8A5A30" /><path d="M440 540 Q440 400 540 384 Q640 400 640 540 Q600 470 540 468 Q480 470 440 540Z" fill="#F0C04A" stroke={LINE} strokeWidth={6} /><circle cx={540} cy={430} r={14} fill="#B8281E" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={540 + Math.sin(f / 28 + i * 1.4) * 60} cy={470 + i * 52} rx={190 - i * 10} ry={64} fill="#EADCC0" opacity={0.42} style={{ filter: "blur(20px)" }} />)}
        <Khoi x={540} y={1240} h={1000} k={0.7} n={6} w={74} />
        {/* giá kiếm thờ */}
        <path d="M150 1180 H930 L960 1520 H120Z" fill="#8E2E1C" stroke={LINE} strokeWidth={6} /><path d="M200 1210 H880 L892 1420 Q540 1476 188 1420Z" fill="#E9B43A" stroke={LINE} strokeWidth={5} />
        <g><path d="M300 1180 V1090 M780 1180 V1090" stroke="#5A2414" strokeWidth={26} /><path d="M278 1090 q22 26 44 0 M758 1090 q22 26 44 0" stroke="#E9B43A" strokeWidth={10} fill="none" /><g transform="translate(330 1080) rotate(90) scale(2.7)"><KiemLenh r={0} /></g></g>
        <Nen x={210} y={1180} h={110} /><Nen x={880} y={1180} h={110} i={2} /><Quang x={210} y={1030} r={250} /><Quang x={880} y={1030} r={250} />
        <rect y={1520} width={W} height={400} fill="#7A3A2A" />{[1560, 1640, 1750].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.4} />)}<Oi k={0.55} />
      </g>
    );
  return (
    <g>
      <Troi a="#F0B870" b="#FBEBC8" h={1300} /><May y={300} c="#FFF6E2" /><path d="M0 1040 Q200 940 420 1010 Q700 920 1080 1010 V1300 H0Z" fill="#9AB06A" /><path d="M0 1120 H1080 V1320 H0Z" fill="#8FBCC0" /><path d={`M${((f * 0.8) % 1400) - 200} 1170 q60 -12 120 0`} stroke="#FFF" strokeWidth={5} fill="none" />
      <Cay x={90} y={1330} s={1.7} c="#5A7E3A" c2="#6E9648" /><Cay x={1010} y={1330} s={1.45} c="#5A7E3A" c2="#6E9648" i={3} />
      {/* nghi môn */}
      {[250, 420, 660, 830].map((x, i) => { const h = i === 0 || i === 3 ? 470 : 640; return <g key={x}><rect x={x - 34} y={1330 - h} width={68} height={h} fill="#E9D2A0" stroke={LINE} strokeWidth={6} /><rect x={x - 48} y={1330 - h - 22} width={96} height={30} fill="#C8A05A" stroke={LINE} strokeWidth={5} /><path d={`M${x} ${1330 - h - 100} q34 40 0 78 q-34 -38 0 -78Z`} fill="#C8382A" stroke={LINE} strokeWidth={5} /><path d={`M${x} ${1360 - h} V${1290}`} stroke="#B8382A" strokeWidth={9} strokeDasharray="30 20" /></g>; })}
      <path d="M372 800 Q540 740 708 800 L738 736 Q640 640 540 634 Q440 640 342 736Z" fill="#A8442E" stroke={LINE} strokeWidth={6} /><path d="M342 736 q-30 -20 -34 -56 M738 736 q30 -20 34 -56" stroke={LINE} strokeWidth={12} fill="none" strokeLinecap="round" /><rect x={420} y={806} width={240} height={76} fill="#8E1E16" stroke="#E9B43A" strokeWidth={6} /><text x={540} y={858} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={31} fill="#FFE08A" textLength={204}>ĐỀN TIÊN LA</text>
      <path d="M454 1330 V960 Q540 890 626 960 V1330Z" fill="#7A3A22" stroke={LINE} strokeWidth={6} /><Quang x={540} y={1160} r={190} k={0.8} />
      {[170, 910].map((x, i) => <g key={x}><path d={`M${x} 1330 V640`} stroke="#8A5A34" strokeWidth={12} />{["#D8402E", "#E9B43A", "#3E8A5A", "#F4F0E0", "#3E6E9A"].map((c, k) => <path key={c} d={`M${x} ${650 + k * 52} Q${x + 70} ${640 + k * 52 + Math.sin(f / 9 + i + k) * 12} ${x + 130 - k * 4} ${664 + k * 52} L${x + 130 - k * 4} ${716 + k * 52} Q${x + 70} ${692 + k * 52 + Math.sin(f / 9 + i + k) * 12} ${x} ${702 + k * 52}Z`} fill={c} stroke={LINE} strokeWidth={3} />)}</g>)}
      <path d="M0 1320 H1080 V1920 H0Z" fill="#CE8E68" />{[1370, 1440, 1530, 1650, 1790].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.3} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${540 + (i - 5) * 120} 1320 L${540 + (i - 5) * 220} 1920`} stroke={LINE} strokeWidth={3} opacity={0.25} />)}
      <g transform="translate(540 1420)"><path d="M-100 -70 H100 L76 20 H-76Z" fill="#9A9A90" stroke={LINE} strokeWidth={6} /><rect x={-50} y={20} width={100} height={50} fill="#84847A" stroke={LINE} strokeWidth={6} />{[-40, -14, 14, 40].map((d) => <path key={d} d={`M${d} -70 L${d * 1.3} -160`} stroke="#A8382A" strokeWidth={6} />)}</g><Khoi x={540} y={1270} h={460} k={0.5} />
    </g>
  );
};

/* ---------- Tranh in ván (giấy điệp) kể tích Chầu Bát: không vẽ rõ mặt ---------- */
export const Tranh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const N = "#2A1A14", D = "#C2402A", V = "#E0A02A", X = "#4E7E5A", t = interpolate(f, [0, 50], [0, 1], clamp);
  const Linh: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = X }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M46 60 V-250" stroke={N} strokeWidth={9} /><path d="M46 -300 l16 46 h-32Z" fill={V} stroke={N} strokeWidth={6} /><path d="M-40 60 L-30 -80 H34 L44 60Z" fill={c} stroke={N} strokeWidth={8} /><path d="M20 -66 L48 -10" stroke={N} strokeWidth={14} /><circle cy={-112} r={32} fill="#EBCDA4" stroke={N} strokeWidth={8} /><path d="M-52 -122 Q0 -196 52 -122Z" fill={V} stroke={N} strokeWidth={8} /></g>;
  return (
    <g>
      <rect width={W} height={H} fill="#F0DDB4" />{Array.from({ length: 90 }).map((_, i) => <circle key={i} cx={r01(i, 7) * 1080} cy={r01(i, 8) * 1920} r={2 + r01(i, 9) * 4} fill="#FFF8E4" opacity={0.8} />)}<rect x={40} y={210} width={1000} height={1340} fill="none" stroke={N} strokeWidth={12} /><rect x={62} y={232} width={956} height={1296} fill="none" stroke={D} strokeWidth={6} />
      {has("ep") ? (
        <g>
          <path d="M62 1200 Q300 1130 540 1190 Q800 1130 1018 1190 V1528 H62Z" fill="#C9B87A" stroke={N} strokeWidth={8} />
          {/* tướng giặc trên ngựa, quay lưng về phía người xem */}
          <g transform={`translate(${interpolate(f, [0, 60], [-40, 0], clamp)} 0)`}><path d="M130 1240 Q120 1040 200 990 H400 Q462 920 466 838 L478 790 L504 822 L596 876 Q606 912 572 918 L528 904 Q524 1040 450 1100 L460 1300 H424 L404 1130 H250 L230 1310 H192 L180 1140 Q150 1180 130 1240Z" fill="#5A4A44" stroke={N} strokeWidth={9} strokeLinejoin="round" /><path d="M474 850 Q430 900 420 984" stroke={N} strokeWidth={20} fill="none" /><path d="M226 1010 L250 770 H370 L400 1010 Q310 1050 226 1010Z" fill={D} stroke={N} strokeWidth={9} /><path d="M360 800 L520 740" stroke={N} strokeWidth={44} strokeLinecap="round" /><path d="M360 800 L520 740" stroke={D} strokeWidth={28} strokeLinecap="round" /><circle cx={540} cy={732} r={20} fill="#EBCDA4" stroke={N} strokeWidth={7} /><circle cx={310} cy={706} r={56} fill="#3A2A24" stroke={N} strokeWidth={8} /><path d="M236 690 Q310 590 384 690Z" fill="#8A7A6A" stroke={N} strokeWidth={9} /><path d="M310 620 V560 M310 566 q26 20 4 44" stroke={D} strokeWidth={12} fill="none" /></g>
          {/* hòm sính lễ */}
          {[[470, 1330], [610, 1360]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-62} y={-80} width={124} height={86} fill={D} stroke={N} strokeWidth={8} /><path d="M-62 -40 H62 M0 -80 V6" stroke={V} strokeWidth={10} /></g>)}
          {/* người con gái quay lưng bỏ đi */}
          <g transform={`translate(${interpolate(f, [10, 90], [0, 22], clamp)} 0)`}><path d="M730 1330 Q744 1080 776 940 H884 Q916 1080 930 1330 Q830 1370 730 1330Z" fill={V} stroke={N} strokeWidth={9} /><rect x={770} y={1040} width={120} height={24} fill={D} stroke={N} strokeWidth={6} /><path d="M784 950 L738 1100 M876 950 L922 1100" stroke={N} strokeWidth={42} strokeLinecap="round" /><path d="M784 950 L738 1100 M876 950 L922 1100" stroke={V} strokeWidth={26} strokeLinecap="round" /><circle cx={830} cy={862} r={62} fill={N} /><path d="M776 880 Q760 1080 800 1190 H862 Q900 1080 884 880Z" fill={N} /><path d="M774 838 Q830 780 886 838" stroke={D} strokeWidth={16} fill="none" /></g>
        </g>
      ) : (
        <g>
          <circle cx={540} cy={560} r={220} fill={D} opacity={0.9} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M0 -250 L12 -330 L-12 -330Z" fill={D} transform={`translate(540 560) rotate(${i * 22.5 + f * 0.12})`} />)}
          <path d="M62 1180 Q300 960 540 960 Q800 960 1018 1180 V1528 H62Z" fill={X} stroke={N} strokeWidth={9} /><path d="M120 1230 Q330 1050 540 1050 Q760 1050 960 1230" stroke="#C9B87A" strokeWidth={8} fill="none" />
          {/* nữ tướng nhìn từ sau, giơ kiếm, cờ */}
          <g transform={`translate(540 ${interpolate(t, [0, 1], [1010, 990])})`}><path d="M-96 0 Q-80 -240 -54 -330 H54 Q80 -240 96 0 Q0 40 -96 0Z" fill={V} stroke={N} strokeWidth={9} /><rect x={-64} y={-190} width={128} height={24} fill={D} stroke={N} strokeWidth={6} /><path d="M44 -316 L128 -440" stroke={N} strokeWidth={44} strokeLinecap="round" /><path d="M44 -316 L128 -440" stroke={V} strokeWidth={28} strokeLinecap="round" /><g transform="translate(134 -452) scale(1.7)"><KiemLenh r={10 + t * 4} /></g><path d="M-44 -316 L-126 -210" stroke={N} strokeWidth={44} strokeLinecap="round" /><path d="M-44 -316 L-126 -210" stroke={V} strokeWidth={28} strokeLinecap="round" /><path d="M-130 60 V-560" stroke={N} strokeWidth={13} /><path d={`M-130 -550 Q-230 ${-580 + Math.sin(f / 8) * 12} -330 ${-530 + Math.sin(f / 8 + 1) * 14} L-290 -470 L-330 ${-400 + Math.sin(f / 8 + 1) * 14} Q-230 ${-440 + Math.sin(f / 8) * 12} -130 -410Z`} fill={V} stroke={N} strokeWidth={9} /><circle cx={-222} cy={-486} r={26} fill={D} /><circle cy={-392} r={60} fill={N} /><path d="M-56 -400 Q0 -470 56 -400" stroke={D} strokeWidth={18} fill="none" /><path d="M-40 -370 Q-50 -240 -16 -190 H20 Q50 -240 40 -370Z" fill={N} /></g>
          {[[150, 1330, X], [310, 1380, "#9A5A3A"], [470, 1400, "#4E6A86"], [630, 1400, "#9A5A3A"], [790, 1380, "#4E6A86"], [940, 1330, "#9A5A3A"]].map(([x, y, c], i) => <Linh key={i} x={x as number} y={(y as number) + Math.sin(f / 10 + i) * 6} c={i ? (c as string) : "#4E6A86"} />)}
        </g>
      )}
    </g>
  );
};

/* ---------- Cổng nhà chồng Ngân ---------- */
export const CongChong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), chieu = has("chieu"), toi = has("toi"), f = useCurrentFrame();
  return (
    <g>
      <Troi a={toi ? "#1C2240" : chieu ? "#E88A5A" : "#58B4E4"} b={toi ? "#6A5470" : chieu ? "#FBE0A8" : "#F6F4DA"} />{!toi && <circle cx={890} cy={330} r={chieu ? 100 : 80} fill={chieu ? "#FFE2A0" : "#FFF9D0"} />}{!toi && <May y={420} />}
      {/* nhà ba tầng */}
      <rect x={330} y={430} width={420} height={900} fill={toi ? "#8A6A7A" : "#F0C6B4"} stroke={LINE} strokeWidth={6} /><path d="M300 430 H780 L740 360 H340Z" fill={toi ? "#5A3A44" : "#C8584A"} stroke={LINE} strokeWidth={6} />{[500, 780].map((y, i) => <g key={y}><rect x={400} y={y} width={280} height={190} fill={toi && i ? "#FFD27A" : toi ? "#2A3050" : "#8FC4D4"} stroke={LINE} strokeWidth={6} /><path d={`M540 ${y} V${y + 190}`} stroke={LINE} strokeWidth={6} /><path d={`M310 ${y + 214} H770 V${y + 240} H310Z`} fill="#F8EAD8" stroke={LINE} strokeWidth={5} />{Array.from({ length: 14 }).map((_, k) => <path key={k} d={`M${330 + k * 32} ${y + 214} V${y + 160}`} stroke="#E9E2D0" strokeWidth={9} />)}<path d={`M316 ${y + 158} H764`} stroke="#C8A040" strokeWidth={10} /></g>)}
      <Cau x={150} y={1340} h={760} />
      {/* tường, cổng sắt mạ vàng */}
      <path d="M0 1010 H236 V1420 H0Z M844 1010 H1080 V1420 H844Z" fill={toi ? "#6A5A64" : "#E8DCC8"} stroke={LINE} strokeWidth={6} /><path d="M0 1010 H236 M844 1010 H1080" stroke="#C8584A" strokeWidth={22} />
      {[236, 844].map((x) => <g key={x}><rect x={x - 46} y={900} width={92} height={520} fill={toi ? "#8A7A80" : "#F6EAD6"} stroke={LINE} strokeWidth={6} /><rect x={x - 60} y={876} width={120} height={32} fill="#C8584A" stroke={LINE} strokeWidth={5} /><circle cx={x} cy={842} r={34} fill={toi ? "#FFE08A" : "#F8F0DC"} stroke={LINE} strokeWidth={5} /></g>)}{toi && <><Quang x={236} y={842} r={220} /><Quang x={844} y={842} r={220} /></>}
      <g>{(has("mo") ? [[282, 0.42, 1], [798, 0.42, -1]] : [[282, 1, 1], [798, 1, -1]]).map(([x, k, d], i) => <g key={i} transform={`translate(${x} 0) scale(${(k as number) * (d as number)} 1)`}><path d="M0 960 Q130 920 256 1000 V1416 H0Z" fill={toi ? "#2A3040" : "#3E5A7A"} stroke={LINE} strokeWidth={7} />{[40, 88, 136, 184, 226].map((a) => <path key={a} d={`M${a} 990 V1400`} stroke="#E9B43A" strokeWidth={9} />)}<circle cx={130} cy={1190} r={44} fill="none" stroke="#E9B43A" strokeWidth={12} /></g>)}</g>
      <rect y={1416} width={W} height={504} fill={toi ? "#4A4450" : "#C9BEAE"} /><path d="M0 1450 H1080" stroke="#8A8278" strokeWidth={8} />{[1540, 1680].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#8A8278" strokeWidth={4} opacity={0.6} />)}
      {!toi && !chieu && [0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 380} ${1500 + Math.sin(f / 8 + i) * 4} q30 -18 60 0 t60 0 t60 0`} stroke="#FFF" strokeWidth={6} opacity={0.5} fill="none" />)}
      {toi && <Oi k={0.5} />}
    </g>
  );
};

/* ---------- Nhà mẹ đẻ Ngân: hiên nhà ngói, giàn mướp ---------- */
export const NhaMe: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Troi a="#F6B48A" b="#FFF0CC" /><circle cx={210} cy={520} r={90} fill="#FFF3C0" /><Cau x={960} y={1300} h={860} /><Cay x={60} y={1300} s={1.1} />
      <rect x={180} y={760} width={760} height={560} fill="#F0E2BC" stroke={LINE} strokeWidth={6} /><path d="M110 780 L230 520 H890 L1010 780Z" fill="#B85E40" stroke={LINE} strokeWidth={6} />{[570, 625, 680, 735].map((y, i) => <path key={y} d={`M${206 - i * 25} ${y} H${914 + i * 25}`} stroke={LINE} strokeWidth={4} opacity={0.4} />)}
      <rect x={440} y={880} width={240} height={440} fill="#FFD890" stroke={LINE} strokeWidth={6} /><path d="M440 880 L372 908 V1346 L440 1320Z M680 880 L748 908 V1346 L680 1320Z" fill="#5E8A6A" stroke={LINE} strokeWidth={6} />{[240, 790].map((x) => <g key={x}><rect x={x} y={930} width={110} height={170} fill="#8FC4C4" stroke={LINE} strokeWidth={6} /><path d={`M${x + 55} 930 V1100`} stroke={LINE} strokeWidth={6} /></g>)}
      <path d="M150 800 H970" stroke="#7A5638" strokeWidth={14} />{Array.from({ length: 20 }).map((_, i) => <g key={i}><ellipse cx={170 + i * 42} cy={806 + r01(i) * 44} rx={34} ry={24} fill={i % 2 ? "#6AA850" : "#86C066"} stroke={LINE} strokeWidth={3} />{i % 5 === 2 && <circle cx={180 + i * 42} cy={850} r={15} fill="#F8D040" stroke={LINE} strokeWidth={3} />}{i % 6 === 4 && <path d={`M${170 + i * 42} 840 q${Math.sin(f / 20 + i) * 5} 60 0 110 q-20 -50 0 -110Z`} fill="#4E8A3E" stroke={LINE} strokeWidth={11} strokeLinejoin="round" />}</g>)}
      <path d="M130 1320 H990 V1370 H130Z" fill="#D8C8A8" stroke={LINE} strokeWidth={6} /><rect y={1370} width={W} height={550} fill="#D09A72" />{[1430, 1520, 1640, 1790].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.28} />)}
      {[0, 1, 2].map((i) => { const x = 130 + i * 60, p = Math.max(0, Math.sin(f / 9 + i * 2)) * 14; return <g key={i} transform={`translate(${x} ${1500 + i * 26})`}><ellipse rx={24} ry={18} fill="#F8E08A" stroke={LINE} strokeWidth={4} /><circle cx={22} cy={-16 + p} r={12} fill="#F8E08A" stroke={LINE} strokeWidth={4} /><path d={`M33 ${-16 + p} l10 4 l-10 4Z`} fill="#E88A3A" /></g>; })}
    </g>
  );
};

/* ---------- Trụ sở công an xã (anh công an vẽ sẵn sau bàn) ---------- */
export const TruSo: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1280} fill="#D8E2DC" /><rect y={820} width={W} height={460} fill="#8FB0A0" /><path d="M0 820 H1080" stroke={LINE} strokeWidth={5} />
      <rect x={250} y={190} width={580} height={110} fill="#B8281E" stroke={LINE} strokeWidth={6} /><text x={540} y={266} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill="#FFE08A" textLength={440}>CÔNG AN XÃ</text>
      <rect x={90} y={380} width={270} height={330} fill="#BCDCE8" stroke={LINE} strokeWidth={8} /><path d="M225 380 V710 M90 545 H360" stroke="#F4F0E4" strokeWidth={12} />
      <g transform="translate(800 520)"><circle r={90} fill="#FFF" stroke={LINE} strokeWidth={8} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -78 V-64" stroke={LINE} strokeWidth={6} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-54" stroke={LINE} strokeWidth={9} transform="rotate(20)" /><path d="M0 0 V-66" stroke={LINE} strokeWidth={6} transform={`rotate(${240 + f * 0.1})`} /><path d="M0 14 V-70" stroke="#C8382A" strokeWidth={3} transform={`rotate(${Math.floor(f / 30) * 6})`} /></g>
      <rect x={900} y={860} width={150} height={420} fill="#7A8A8E" stroke={LINE} strokeWidth={6} />{[900, 1000, 1100].map((y) => <rect key={y} x={918} y={y} width={114} height={84} fill="#94A4A8" stroke={LINE} strokeWidth={4} />)}
      <rect y={1280} width={W} height={640} fill="#B8A890" />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${1300 + i * i * 18 + i * 20} H1080 M${i * 216} 1280 L${540 + (i * 216 - 540) * 1.8} 1920`} stroke={LINE} strokeWidth={3} opacity={0.25} />)}
      <Nguoi look={{ hair: "short", hairColor: "#1F1A24", shirt: "#4E7A4A", pants: "#3E6A3E", skin: "#D6A680", vv: "congAn" }} x={690} y={1790} size={860} e="determined" /><g><path d="M130 1470 H950 V1530 H130Z" fill="#A8683E" stroke={LINE} strokeWidth={6} /><path d="M160 1530 H920 V1800 H160Z" fill="#8E5430" stroke={LINE} strokeWidth={6} /><rect x={430} y={1436} width={170} height={36} fill="#FFF" stroke={LINE} strokeWidth={4} transform="skewX(-20) translate(530 0)" /><path d="M440 1454 L540 1450" stroke="#3E6E9A" strokeWidth={6} /><path d="M760 1470 V1420 H826 V1470Z" fill="#E8EEF0" stroke={LINE} strokeWidth={5} /></g>
    </g>
  );
};

/* ---------- Đường làng buổi sáng: cô Quý đạp xe về phía người xem ---------- */
export const Duong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), chieu = has("chieu");
  const dap = Math.sin(f / 5);
  return (
    <g>
      <Troi a={chieu ? "#C8688A" : "#7CC8EA"} b={chieu ? "#FFD49A" : "#FFF4D0"} h={900} />{chieu ? <circle cx={540} cy={700} r={120} fill="#FFE6A8" /> : <circle cx={200} cy={420} r={76} fill="#FFF9D0" />}<May y={330} c={chieu ? "#FFD8C0" : "#FFF"} />
      <path d="M0 800 Q160 720 330 770 Q520 700 720 770 Q900 710 1080 780 V900 H0Z" fill={chieu ? "#7A6A5E" : "#6AA060"} /><NhaNgoi x={80} y={850} w={190} /><NhaNgoi x={790} y={846} w={210} mai="#A84A3A" />
      <path d="M0 850 H1080 V1920 H0Z" fill={chieu ? "#B8A04A" : "#A8CC5A"} />{Array.from({ length: 60 }).map((_, i) => { const y = 880 + Math.pow(r01(i, 4), 1.6) * 1000, k = (y - 780) / 700, x = r01(i, 5) * 1080; return <path key={i} d={`M${x} ${y} q${-8 * k + Math.sin(f / 14 + i) * 5} ${-40 * k} ${-14 * k} ${-60 * k} M${x} ${y} q${8 * k} ${-40 * k} ${16 * k} ${-54 * k} M${x} ${y} v${-66 * k}`} stroke={i % 3 ? "#6E9E3A" : "#D8C04A"} strokeWidth={5 * k + 1} fill="none" />; })}
      <path d="M500 850 H580 L980 1920 H100Z" fill={chieu ? "#C8A488" : "#E0CDAA"} stroke={LINE} strokeWidth={6} />{Array.from({ length: 7 }).map((_, i) => { const t = ((i / 7 + f / 160) % 1), y = 850 + t * t * 1070; return <path key={i} d={`M${540 - (y - 850) * 0.3} ${y} h${(y - 850) * 0.6}`} stroke="#B89E78" strokeWidth={2 + t * 7} opacity={0.6} />; })}
      {[0, 1, 2].map((i) => { const t = ((i / 3 + f / 240) % 1), s = 0.12 + t * t * 1.3; return <g key={i} opacity={Math.min(1, t * 6)}><Cay x={i % 2 ? 640 + t * t * 760 : 440 - t * t * 760} y={860 + t * t * 900} s={s} i={i} /></g>; })}
      {has("dap") && (
        <g transform={`translate(${540 + Math.sin(f / 26) * 22} 0) rotate(${Math.sin(f / 13) * 1.4} 0 1640)`}>
          <ellipse cx={0} cy={1668} rx={150} ry={22} fill="#000" opacity={0.25} />
          <Nguoi look={LOOK.quy} x={0} y={1570} size={780} e="determined" p="hold" />
          <g stroke={LINE} fill="none" strokeLinecap="round"><path d={`M-58 ${1520 + dap * 24} v70 M58 ${1520 - dap * 24} v70`} stroke={LINE} strokeWidth={48} /><path d={`M-58 ${1516 + dap * 24} v70 M58 ${1516 - dap * 24} v70`} stroke="#33303A" strokeWidth={36} /><ellipse cx={0} cy={1550} rx={24} ry={112} strokeWidth={26} fill="#C8D0D4" /><ellipse cx={0} cy={1550} rx={9} ry={92} stroke="#8A949A" strokeWidth={5} /><path d="M0 1440 V1290" strokeWidth={30} /><path d="M0 1440 V1290" stroke="#3E8A7A" strokeWidth={18} /><path d="M-176 1262 Q-110 1300 0 1288 Q110 1300 176 1262" strokeWidth={26} /><path d="M-176 1262 Q-110 1300 0 1288 Q110 1300 176 1262" stroke="#A8B2B8" strokeWidth={13} /><path d="M-96 1310 H96 L76 1420 H-76Z" fill="#C99A5B" strokeWidth={6} /><path d="M-88 1346 H88 M-82 1382 H82 M-50 1312 L-40 1418 M0 1312 V1418 M50 1312 L40 1418" stroke="#8A5E30" strokeWidth={5} /></g>
          <circle cx={-168} cy={1262} r={26} fill="#EBC6A6" stroke={LINE} strokeWidth={6} /><circle cx={168} cy={1262} r={26} fill="#EBC6A6" stroke={LINE} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/* ---------- Cổng từng nhà cô Quý tìm đến ---------- */
export const CongNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const lua = has("lua"), dong = has("dong"), cuoi = has("cuoi"), chieu = has("chieu");
  const tuong = lua ? "#A8A48E" : dong ? "#C8B8C8" : cuoi ? "#E8D8A8" : "#BCD4C4", canh = lua ? "#7A5A44" : dong ? "#8E5A34" : cuoi ? "#4E7AA0" : "#3E8A6A";
  const dg = dong ? interpolate(f, [14, 54], [0.34, 1], clamp) : lua ? 1 : 0.34;
  return (
    <g>
      <Troi a={chieu ? "#8A7AA8" : lua ? "#A8B8BC" : "#86CCEC"} b={chieu ? "#F6C49A" : lua ? "#E8E2CC" : "#FFF6D6"} /><May y={300} c={lua ? "#D8DCD8" : "#FFF"} />
      {lua ? <Cay x={920} y={1230} s={1.5} c="#6A7E4A" c2="#7E9058" /> : <Cau x={dong ? 170 : 930} y={1300} h={820} />}
      <NhaNgoi x={cuoi ? 200 : 260} y={1180} w={cuoi ? 640 : 560} mai={lua ? "#7E5A4C" : dong ? "#9A5A6A" : "#B85E40"} tuong={lua ? "#B8B09A" : "#F0E2BC"} />
      {lua && <path d="M380 910 l60 -30 l50 40 l-30 34 l-70 -8Z" fill="#3A2A26" stroke={LINE} strokeWidth={5} />}
      {/* sân trong */}
      <rect y={1180} width={W} height={260} fill={lua ? "#A89A72" : "#D8AE88"} />
      {cuoi && <g><path d="M300 1120 Q540 1160 800 1120" stroke={LINE} strokeWidth={5} fill="none" />{[["#E86A7A", 390], ["#F4F0E4", 500], ["#5E8AC0", 610], ["#F0C050", 710]].map(([c, x], i) => <path key={i} d={`M${(x as number) - 40} 1136 H${(x as number) + 40} L${(x as number) + 34 + Math.sin(f / 14 + i) * 6} 1256 H${(x as number) - 34}Z`} fill={c as string} stroke={LINE} strokeWidth={4} />)}</g>}
      {/* tường, trụ */}
      <path d="M0 1120 H300 V1450 H0Z M780 1120 H1080 V1450 H780Z" fill={tuong} stroke={LINE} strokeWidth={6} /><path d="M0 1120 H300 M780 1120 H1080" stroke={canh} strokeWidth={18} />{lua && [[60, 1200], [200, 1300], [860, 1180], [1000, 1330]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l26 30 l-14 24 l30 40`} stroke="#6E6A58" strokeWidth={5} fill="none" />)}
      {[300, 780].map((x) => <g key={x}><rect x={x - 42} y={980} width={84} height={470} fill={tuong} stroke={LINE} strokeWidth={6} /><rect x={x - 56} y={954} width={112} height={32} fill={canh} stroke={LINE} strokeWidth={5} /></g>)}
      {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 198} 0) scale(${-k * dg} 1)`}><rect x={0} y={1010} width={196} height={436} fill={canh} stroke={LINE} strokeWidth={7} />{dong ? <path d="M30 1050 H166 V1210 H30Z M30 1250 H166 V1410 H30Z" fill="none" stroke="#5E3818" strokeWidth={8} /> : [36, 78, 120, 162].map((a) => <path key={a} d={`M${a} 1024 V1436`} stroke={lua ? "#A87850" : "#E8F0E4"} strokeWidth={9} />)}</g>)}
      {lua && <g><path d="M470 1216 Q540 1280 610 1216 M476 1236 Q540 1196 604 1236" stroke="#3A3A40" strokeWidth={13} fill="none" strokeDasharray="17 6" /><path d="M512 1250 q0 -46 28 -46 q28 0 28 46" stroke="#5A5A60" strokeWidth={12} fill="none" /><rect x={496} y={1246} width={88} height={74} rx={9} fill="#C89A3A" stroke={LINE} strokeWidth={6} /><circle cx={540} cy={1278} r={9} fill={LINE} /></g>}
      <rect y={1446} width={W} height={474} fill={lua ? "#B8A888" : "#DCC8A4"} /><path d="M0 1450 H1080" stroke={LINE} strokeWidth={5} /><path d="M0 1560 Q540 1530 1080 1570 M0 1720 Q540 1690 1080 1730" stroke="#B89E78" strokeWidth={6} fill="none" />
      {lua && <g>{Array.from({ length: 46 }).map((_, i) => { const x = r01(i, 11) * 1080, h = 80 + r01(i, 12) * 150, b = 1450 + r01(i, 13) * 40, g = Math.sin(f / 18 + i) * 8; return <path key={i} d={`M${x} ${b} Q${x - 10 + g} ${b - h * 0.6} ${x - 26 + g * 2} ${b - h} M${x} ${b} Q${x + 12 + g} ${b - h * 0.5} ${x + 30 + g * 2} ${b - h * 0.8}`} stroke={i % 3 ? "#5E7A3A" : "#9A9A4A"} strokeWidth={9} fill="none" strokeLinecap="round" />; })}<g transform="translate(860 1440) rotate(-8)"><path d="M-30 0 Q0 -14 30 0 L26 12 H-26Z" fill="#E86A7A" stroke={LINE} strokeWidth={4} /></g></g>}
      {has("xe") && <XeDap x={lua ? 830 : 850} y={1680} s={1.05} />}
    </g>
  );
};

/* ---------- Nhà ông thầy hai mươi hai năm trước (dùng với tone sepia) ---------- */
export const ThayXua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  if (has("nha"))
    return (
      <g>
        <rect width={W} height={1300} fill="#4A5A6A" /><path d="M0 0 H1080 V120 H0Z" fill="#3A2A22" /><rect x={330} y={330} width={420} height={560} fill="#1A2440" stroke={LINE} strokeWidth={10} /><circle cx={640} cy={470} r={52} fill="#F2EBCB" /><path d="M330 780 Q440 700 560 770 Q660 710 750 780 V890 H330Z" fill="#101828" />{[400, 470, 540, 610, 680].map((x) => <rect key={x} x={x - 8} y={330} width={16} height={560} fill="#6E4A30" stroke={LINE} strokeWidth={3} />)}
        <rect x={60} y={520} width={190} height={250} fill="#C8B890" stroke={LINE} strokeWidth={6} /><text x={155} y={600} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#8E2E1C">THÁNG 6</text><text x={155} y={712} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={100} fill="#3A2A22">14</text>
        <rect y={1300} width={W} height={620} fill="#6A4A3A" /><path d="M90 1360 H990 L1060 1700 H20Z" fill="#A8824E" stroke={LINE} strokeWidth={6} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${130 + i * 74} 1364 L${70 + i * 86} 1696`} stroke="#7E5E34" strokeWidth={4} />)}<g transform="translate(890 1360)"><rect x={-90} y={-130} width={180} height={130} rx={10} fill="#5A4A44" stroke={LINE} strokeWidth={6} /><circle cx={-34} cy={-64} r={40} fill="#8A7A6A" stroke={LINE} strokeWidth={5} /><path d="M24 -100 H74 M24 -80 H74 M24 -60 H74" stroke={LINE} strokeWidth={5} /><path d="M70 -130 L120 -260" stroke="#B8C0C4" strokeWidth={6} /></g><Oi k={0.7} />
      </g>
    );
  return (
    <g>
      <rect width={W} height={1300} fill="#C8B48A" /><path d="M0 0 H1080 V110 H0Z" fill="#6A4426" stroke={LINE} strokeWidth={5} />{[160, 540, 920].map((x) => <rect key={x} x={x - 18} width={36} height={150} fill="#7E5432" stroke={LINE} strokeWidth={4} />)}
      <path d="M560 340 H1010 V1300 H560Z" fill="#FBE9B0" stroke={LINE} strokeWidth={10} /><circle cx={880} cy={480} r={60} fill="#FFFBE0" /><path d="M560 900 Q700 820 820 880 Q920 830 1010 880 V1300 H560Z" fill="#A8B46A" /><path d="M690 1300 L770 950 H820 L930 1300Z" fill="#E8CFA0" /><g>{[748, 842].map((x) => <rect key={x} x={x - 12} y={850} width={24} height={150} fill="#9A7A54" stroke={LINE} strokeWidth={4} />)}<path d="M726 850 H864" stroke="#9A7A54" strokeWidth={18} /></g><path d="M560 340 L500 380 V1360 L560 1300Z" fill="#8A5A34" stroke={LINE} strokeWidth={6} />
      <g><path d="M60 620 H420 V1300 H60Z" fill="#8A3A26" stroke={LINE} strokeWidth={6} /><path d="M50 600 H430 V640 H50Z" fill="#A8503A" stroke={LINE} strokeWidth={6} /><path d="M100 600 V360 H380 V600Z" fill="#6E2A1C" stroke={LINE} strokeWidth={6} /><rect x={150} y={400} width={180} height={150} fill="#D8A83A" stroke={LINE} strokeWidth={5} /><path d="M200 540 Q196 490 214 486 H266 Q284 490 280 540Z" fill="#8E2E1C" stroke={LINE} strokeWidth={4} /><path d="M226 486 L220 426 M240 486 V418 M254 486 L260 426" stroke="#8E2E1C" strokeWidth={5} /><Nen x={110} y={600} h={60} /><Nen x={370} y={600} h={60} i={2} /></g><Khoi x={240} y={600} h={460} k={0.35} />
      <rect y={1300} width={W} height={620} fill="#A8744E" />{[1350, 1430, 1540, 1690].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.3} />)}<path d="M80 1420 H700 L760 1860 H20Z" fill="#DDBE7A" stroke={LINE} strokeWidth={5} /><path d={`M560 1300 H1010 L1080 1500 V1700 H640Z`} fill="#FFF0B8" opacity={0.25 + Math.sin(f / 40) * 0.03} />
    </g>
  );
};

/* ---------- Gian bên: ba cái giường cho người chạy đến ---------- */
const Giuong: React.FC<{ x: number; y: number; s: number; c: string; c2: string }> = ({ x, y, s, c, c2 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-170 -150 H170 V20 H-170Z" fill="#A8683E" stroke={LINE} strokeWidth={7} /><path d="M-178 -60 H178 L206 60 H-206Z" fill={c} stroke={LINE} strokeWidth={7} /><path d="M-206 60 H206 V96 H-206Z" fill="#8E5430" stroke={LINE} strokeWidth={7} /><path d="M-190 96 V160 M190 96 V160" stroke="#8E5430" strokeWidth={22} /><rect x={-150} y={-96} width={130} height={48} rx={20} fill="#FFF8EA" stroke={LINE} strokeWidth={5} />{[[-100, 14], [-30, -18], [40, 26], [110, -8], [150, 36]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-9} rx={6} ry={9} fill={c2} transform={`rotate(${r})`} />)}<circle r={5} fill="#FFF3B0" /></g>)}</g>;
export const GianBen: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1240} fill={dem ? "#A8845A" : "#F2DDB8"} /><path d="M0 0 H1080 V100 H0Z" fill="#6E4226" stroke={LINE} strokeWidth={5} />
      <rect x={90} y={290} width={300} height={360} fill={dem ? "#1C2846" : "#A8DCEC"} stroke={LINE} strokeWidth={8} /><path d="M240 290 V650 M90 470 H390" stroke="#F8F0E0" strokeWidth={12} />{dem && <circle cx={320} cy={370} r={32} fill="#F6EFCB" />}<path d="M66 270 H200 Q190 470 76 640Z M414 270 H280 Q290 470 404 640Z" fill="#E88A8A" stroke={LINE} strokeWidth={5} />
      {/* tờ giấy số trợ giúp dán tường */}
      <g transform="rotate(-1.5 740 460)"><rect x={500} y={270} width={490} height={400} fill="#FFFDF2" stroke={LINE} strokeWidth={6} /><path d="M710 262 h70 v30 h-70Z" fill="#E9C46A" opacity={0.9} /><g fontFamily={FONT} fontWeight={800} textAnchor="middle"><text x={745} y={358} fontSize={50} fill="#2B2233" textLength={390}>GỌI CÔNG AN</text><text x={745} y={466} fontSize={112} fill="#C8281E">113</text><path d="M540 498 H950" stroke="#C9B88A" strokeWidth={5} /><text x={745} y={562} fontSize={37} fill="#2B2233" textLength={330}>Ngôi nhà Bình yên</text><text x={745} y={636} fontSize={62} fill="#1E6E5A" textLength={410}>1900 969 680</text></g></g>
      <path d={`M540 100 V${190}`} stroke={LINE} strokeWidth={6} /><path d="M490 230 Q540 160 590 230Z" fill="#E8E2D0" stroke={LINE} strokeWidth={5} /><circle cx={540} cy={240} r={22} fill="#FFF0A8" stroke={LINE} strokeWidth={4} /><Quang x={540} y={240} r={dem ? 520 : 200} k={dem ? 0.9 : 0.5} />
      <rect y={1240} width={W} height={680} fill={dem ? "#7E4A34" : "#C07A58"} />{[1290, 1370, 1480, 1630, 1800].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.3} />)}
      <Giuong x={190} y={1060} s={0.88} c="#7FB0C8" c2="#F4F8FA" /><Giuong x={545} y={1050} s={0.84} c="#E8A0A8" c2="#C8405A" /><Giuong x={900} y={1060} s={0.88} c="#A8C880" c2="#F8F0B0" />
      {!dem && <g><g transform={`translate(860 1700) rotate(${Math.sin(f / 10) * 4})`}><rect x={-40} y={-40} width={80} height={80} fill="#E9B43A" stroke={LINE} strokeWidth={5} /></g><rect x={740} y={1690} width={70} height={60} fill="#5E8AC0" stroke={LINE} strokeWidth={5} /><circle cx={960} cy={1760} r={42} fill="#C8382A" stroke={LINE} strokeWidth={5} /><path d="M922 1744 Q960 1776 998 1744" stroke="#FFF" strokeWidth={9} fill="none" /></g>}
      {dem && <Oi k={0.5} />}
    </g>
  );
};
