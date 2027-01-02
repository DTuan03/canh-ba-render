import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { clamp, FONT, MuaRoi, Quang, r01, useHas, useUid } from "../SceneryVotVong";

import { DA_HOAI } from "./HauHoDo";
import { LN, Ng, Song, type GioSong } from "./HauHoNguoi";

/* NƠI CHỐN: đền bến sông (ngoài), con đê, mộ, phòng trọ, giường tầng, xưởng may, xưởng hàn, khu trọ, buồng cậu Lâm, bếp quê. */
const gioOf = (has: (k: string) => boolean): GioSong => (["dem", "xam", "chieu", "suong"] as GioSong[]).find((k) => has(k)) ?? "sang";

/** NGOÀI ĐỀN: đền nhỏ quay ra sông, bậc đá, cây sung già. cua = đứng sát cửa đền */
export const Den: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gio = gioOf(has), dem = gio === "dem", xam = gio === "xam";
  const tg = dem ? ["#3E4A5E", "#28324A"] : xam ? ["#C8BC9E", "#A89C82"] : gio === "chieu" ? ["#F0C08A", "#C88E68"] : ["#F6E2AE", "#DDBE84"];
  const ng = dem ? "#4A2A30" : xam ? "#8E4E3E" : "#C25A38", go = dem ? "#4A2A22" : "#8A4426";
  if (has("cua")) return (
    <g>
      <rect width={W} height={H} fill={tg[0]} /><rect y={0} width={W} height={150} fill={go} stroke={LN} strokeWidth={7} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 120} 150 q60 70 120 0`} fill="#D8A23C" stroke={LN} strokeWidth={5} />)}
      <rect x={210} y={260} width={660} height={1210} fill="#3A1E18" stroke={LN} strokeWidth={9} /><Quang x={540} y={800} r={620} k={0.7} />
      <svg x={240} y={290} width={600} height={1180} viewBox="240 290 600 1180"><rect x={240} y={290} width={600} height={1180} fill="#6E3226" /><path d="M380 1100 H700 V1300 H380Z" fill="#EEF4F6" stroke={LN} strokeWidth={6} /><path d="M400 1100 V640 Q540 520 680 640 V1100Z" fill="#8E1F1A" stroke={LN} strokeWidth={6} /><path d="M430 1100 V670 Q540 580 650 670 V1100Z" fill="#E2EEF4" stroke="#E9B949" strokeWidth={7} />{[470, 510, 550, 590].map((x) => <path key={x} d={`M${x} 660 q8 200 0 440`} stroke="#B4C8D4" strokeWidth={6} fill="none" />)}{[410, 670].map((x) => <g key={x}><rect x={x - 11} y={1000} width={22} height={100} fill="#F6F2E6" stroke={LN} strokeWidth={5} /><path d={`M${x} 996 q-18 -20 0 -54 q18 34 0 54`} fill="#FFB040" /></g>)}<path d="M240 1300 H840 V1470 H240Z" fill="#A86A4A" stroke={LN} strokeWidth={5} /></svg>
      {[[60, 0], [876, 1]].map(([x, k]) => <g key={x}><rect x={x} y={270} width={144} height={1200} fill="#A24A2C" stroke={LN} strokeWidth={7} /><rect x={x + 22} y={310} width={100} height={420} fill="#7A3420" stroke={LN} strokeWidth={5} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${x + 38 + j * 23} 316 V724`} stroke="#C88A4A" strokeWidth={6} />)}<rect x={x + 22} y={780} width={100} height={600} fill="#7A3420" stroke={LN} strokeWidth={5} /><path d={`M${x + 72} 900 q40 60 0 130 q-40 -70 0 -130 M${x + 72} 1080 v200`} stroke="#C88A4A" strokeWidth={6} fill="none" />{k === 9 && null}</g>)}
      <path d="M150 1470 H930 V1530 H150Z" fill="#8A5A3A" stroke={LN} strokeWidth={7} /><path d={`M-20 1530 H1100 V1640 H-20Z M-20 1640 H1100 V${H + 20} H-20Z`} fill={xam ? "#A8A498" : "#C8BCA0"} stroke={LN} strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${40 + i * 140} 1530 v110 M${100 + i * 150} 1640 l${(i - 4) * 40} 280`} stroke={LN} strokeWidth={4} opacity={0.35} />)}
      <g transform="translate(110 1700)"><path d="M-66 0 Q-80 -110 -50 -130 H50 Q80 -110 66 0Z" fill="#5E8AA0" stroke={LN} strokeWidth={6} /><path d="M0 -130 q-60 -90 -100 -60 M0 -130 q-10 -120 -30 -150 M0 -130 q50 -110 90 -90" stroke="#4E8A46" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
      {has("bang") && <g transform={`translate(540 236) rotate(${Math.sin(f / 34)})`}><path d="M-250 0 V-90 M250 0 V-90" stroke={LN} strokeWidth={8} /><rect x={-330} y={-10} width={660} height={230} rx={14} fill="#B8804A" stroke={LN} strokeWidth={9} /><path d="M-310 50 q200 -20 620 6 M-310 150 q300 20 620 -8" stroke="#8A5A30" strokeWidth={6} fill="none" /><text y={86} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill="#FFF6DC" stroke={LN} strokeWidth={10} paintOrder="stroke" textLength={560} lengthAdjust="spacingAndGlyphs">KHÔNG NHẬN</text><text y={176} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#FFF6DC" stroke={LN} strokeWidth={10} paintOrder="stroke" textLength={600} lengthAdjust="spacingAndGlyphs">HẦU HỘ QUA MẠNG</text></g>}
      {has("mua") && <MuaRoi n={46} />}{xam && <rect width={W} height={H} fill="#5E7080" opacity={0.18} />}
    </g>
  );
  return (
    <g>
      <Song gio={gio} yH={640} yD={1130} />
      {/* cây sung già bên phải */}
      <g><path d="M900 1420 Q930 1100 880 900 Q850 760 760 640 L800 620 Q880 720 930 820 Q960 640 1040 520 L1100 560 V1420Z" fill={dem ? "#22282E" : "#7A5A40"} stroke={LN} strokeWidth={7} />{Array.from({ length: 44 }).map((_, i) => { const a = r01(i, 3) * 6.28, r = Math.sqrt(r01(i, 5)); const x = 930 + Math.cos(a) * r * 270, y = 430 + Math.sin(a) * r * 250 + Math.sin(f / 22 + i) * 4; return <ellipse key={i} cx={x} cy={y} rx={56} ry={36} fill={dem ? (i % 2 ? "#1E3A38" : "#28504A") : xam ? (i % 2 ? "#5E7E62" : "#78967A") : i % 2 ? "#5EA04A" : "#86C25A"} stroke={LN} strokeWidth={3.5} transform={`rotate(${i * 37} ${x} ${y})`} />; })}</g>
      {/* đền một gian hai chái, mái ngói cong */}
      <g>
        {dem && <Quang x={360} y={1050} r={560} k={1.1} />}
        <rect x={70} y={760} width={620} height={520} fill={tg[0]} stroke={LN} strokeWidth={7} /><path d="M70 1200 H690 V1280 H70Z" fill={tg[1]} stroke={LN} strokeWidth={5} />
        <path d="M-20 780 Q60 740 120 600 H640 Q700 740 790 772 Q700 800 640 790 H120 Q50 806 -20 780Z" fill={ng} stroke={LN} strokeWidth={8} strokeLinejoin="round" />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${142 + i * 34} 610 Q${120 + i * 37} 700 ${96 + i * 41} 786`} stroke={LN} strokeWidth={4} opacity={0.45} fill="none" />)}
        <path d="M100 604 Q380 560 660 604 L650 566 Q380 530 110 566Z" fill={go} stroke={LN} strokeWidth={6} /><path d="M330 556 q50 -80 100 0 q-50 -26 -100 0" fill="#E9B949" stroke={LN} strokeWidth={5} /><circle cx={380} cy={510} r={20} fill="#E9B949" stroke={LN} strokeWidth={5} />
        <path d="M100 570 q-60 -10 -70 -60 q30 24 76 20 M660 570 q60 -10 70 -60 q-30 24 -76 20" fill="#E9B949" stroke={LN} strokeWidth={5} />
        <rect x={250} y={880} width={260} height={400} fill={dem ? "#F0A850" : "#5A2A1E"} stroke={LN} strokeWidth={7} />{dem ? <path d="M340 1280 V1060 Q380 1000 420 1060 V1280Z" fill="#FFF0C8" /> : <g><Quang x={380} y={1120} r={200} k={0.8} /><path d="M330 1280 V1080 Q380 1030 430 1080 V1280Z" fill="#8E3A24" stroke={LN} strokeWidth={4} /></g>}
        {[[176, 0], [510, 1]].map(([x]) => <g key={x}><rect x={x} y={880} width={74} height={400} fill={go} stroke={LN} strokeWidth={6} />{[0, 1, 2].map((j) => <path key={j} d={`M${x + 18 + j * 19} 900 V1060`} stroke="#D89A5A" strokeWidth={5} />)}</g>)}
        <rect x={236} y={810} width={288} height={60} fill="#8E1F1A" stroke={LN} strokeWidth={6} /><text x={380} y={856} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#F3CB62" textLength={250} lengthAdjust="spacingAndGlyphs">ĐỀN BẾN SÔNG</text>
        {[120, 640].map((x) => <g key={x}><rect x={x - 20} y={790} width={40} height={490} fill="#A24A2C" stroke={LN} strokeWidth={6} /><g transform={`translate(${x} 900)`}><path d="M-30 -40 Q-48 0 -30 40 H30 Q48 0 30 -40Z" fill="#F4EBD0" stroke={LN} strokeWidth={5} /><path d="M0 40 v30" stroke="#E9B949" strokeWidth={7} /></g>{dem && <Quang x={x} y={900} r={190} />}</g>)}
      </g>
      {/* sân gạch, bậc xuống bến */}
      <path d={`M-20 1280 H1100 V${H + 20} H-20Z`} fill={dem ? "#3A3E4A" : xam ? "#A89A8A" : gio === "chieu" ? "#C8947A" : "#DDB68C"} stroke={LN} strokeWidth={6} />{[1330, 1400, 1500, 1640, 1810].map((y) => <path key={y} d={`M0 ${y} H${W}`} stroke={LN} strokeWidth={3} opacity={0.28} />)}{Array.from({ length: 12 }).map((_, k) => <path key={k} d={`M${540 + (k - 5.5) * 110} 1280 L${540 + (k - 5.5) * 260} ${H}`} stroke={LN} strokeWidth={3} opacity={0.28} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${210 - i * 24} ${1240 + i * 30} H${550 + i * 24} V${1270 + i * 30} H${210 - i * 24}Z`} fill={dem ? "#4E5464" : "#C8C0B0"} stroke={LN} strokeWidth={5} />)}
      <path d="M760 1140 H900 V1280 H760Z M700 1130 H760 V1280 H700Z" fill="none" /><g>{[720, 800, 880].map((x) => <rect key={x} x={x} y={1130} width={26} height={150} fill={dem ? "#4E5464" : "#C8C0B0"} stroke={LN} strokeWidth={5} />)}<path d="M700 1120 H930 V1146 H700Z" fill={dem ? "#5E6474" : "#D8D0C0"} stroke={LN} strokeWidth={5} /></g>
      <g transform="translate(610 1390)"><path d="M-60 0 Q-74 -80 -44 -94 H44 Q74 -80 60 0Z" fill="#8A8E90" stroke={LN} strokeWidth={6} /><ellipse cy={-94} rx={46} ry={11} fill="#5A4E44" stroke={LN} strokeWidth={5} />{[-14, 0, 14].map((a) => <path key={a} d={`M${a} -94 l${a * 0.6} -80`} stroke="#B8322C" strokeWidth={5} />)}<path d={`M0 -178 q${Math.sin(f / 14) * 24} -60 0 -130`} stroke="#FFF" strokeWidth={7} opacity={0.35} fill="none" /></g>
      {!dem && Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${60 + r01(i, 8) * 980} ${1340 + r01(i, 9) * 480} q16 -18 34 0 q-16 14 -34 0`} fill={i % 2 ? "#C8963A" : "#8AA848"} stroke={LN} strokeWidth={2.5} />)}
      {[0, 1, 2].map((i) => { const u = ((f * 1.2 + i * 90) % 270) / 270; return dem ? null : <path key={i} d={`M${900 - u * 260 + Math.sin(u * 9 + i) * 50} ${560 + u * 1000} q14 -16 30 0 q-14 12 -30 0`} fill="#A8B048" stroke={LN} strokeWidth={2.5} />; })}
      {has("xe") && <g transform={`translate(${interpolate(f, [0, 150], [700, 860], clamp)} 1700)`}><XeMay /><Ng who="khach" x={60} y={26} size={620} e="neutral" p="hold" seed={3} /></g>}
      {has("bang") && <g transform="translate(880 1560)"><path d="M-10 0 V-250 H10 V0Z" fill="#6E4A2E" stroke={LN} strokeWidth={5} /><rect x={-150} y={-350} width={300} height={140} rx={8} fill="#B8804A" stroke={LN} strokeWidth={7} /><text y={-288} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#FFF6DC" textLength={240} lengthAdjust="spacingAndGlyphs">KHÔNG NHẬN</text><text y={-240} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFF6DC" textLength={264} lengthAdjust="spacingAndGlyphs">HẦU HỘ QUA MẠNG</text></g>}
      {has("mua") && <MuaRoi n={46} />}
    </g>
  );
};
const XeMay: React.FC = () => <g>{[-150, 150].map((x) => <g key={x}><circle cx={x} cy={-60} r={66} fill="#2A2C34" stroke={LN} strokeWidth={6} /><circle cx={x} cy={-60} r={40} fill="#B8C0C8" stroke={LN} strokeWidth={5} /><circle cx={x} cy={-60} r={10} fill="#2A2C34" /></g>)}<path d="M-190 -140 Q-120 -190 -40 -170 L30 -120 H90 L130 -250 L170 -240 L150 -70 L100 -50 H-90 Q-110 -120 -190 -140Z" fill="#3E7EB8" stroke={LN} strokeWidth={7} strokeLinejoin="round" /><path d="M-170 -176 Q-80 -214 20 -176 L10 -150 H-150Z" fill="#26242C" stroke={LN} strokeWidth={6} /><path d="M100 -262 H180 M112 -262 L96 -292" stroke={LN} strokeWidth={12} strokeLinecap="round" /><circle cx={170} cy={-220} r={22} fill="#FFF0C0" stroke={LN} strokeWidth={5} /></g>;

/** CON ĐÊ: mua = mẹ Hoài đi bộ dưới mưa phùn; ve = người đi xa về, bố đứng đón */
export const Duong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ve = has("ve"), di = interpolate(f, [0, 210], [0, 1], clamp);
  return (
    <g>
      <Song gio={ve ? "chieu" : "xam"} yH={700} yD={1010} />
      <path d="M-20 1000 Q300 900 620 930 T1100 900 V1940 H-20Z" fill={ve ? "#8AA04E" : "#7E9468"} stroke={LN} strokeWidth={6} /><path d="M640 930 Q700 1000 560 1140 Q320 1380 200 1940 H940 Q820 1400 800 1160 Q790 1010 720 926Z" fill={ve ? "#E2BE8A" : "#B8AC92"} stroke={LN} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${600 - i * 70 + i * i * 6} ${1130 + i * 150} q60 -14 130 ${4 + i * 4}`} stroke={LN} strokeWidth={4} opacity={0.25} fill="none" />)}
      {[[130, 1130, 1], [330, 1010, 0.6], [960, 1160, 1.1], [900, 990, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-12 0 Q-20 -260 -4 -420 H12 Q22 -240 16 0Z" fill="#8A6A4A" stroke={LN} strokeWidth={6} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0 0 Q60 -60 170 -10 Q80 6 0 0Z" fill={ve ? "#6AA04A" : "#5E8062"} stroke={LN} strokeWidth={4} transform={`translate(4 -420) rotate(${a + Math.sin(f / 24 + i) * 4})`} />)}</g>)}
      {Array.from({ length: 34 }).map((_, i) => { const x = r01(i, 2) < 0.5 ? r01(i, 4) * 220 : 900 + r01(i, 4) * 190, y = 1240 + r01(i, 6) * 640; return <path key={i} d={`M${x} ${y} q-12 -30 -26 -44 M${x} ${y} q0 -34 4 -56 M${x} ${y} q12 -28 28 -40`} stroke={ve ? "#5E8A34" : "#5A7850"} strokeWidth={7} fill="none" strokeLinecap="round" />; })}
      <g transform="translate(170 1440)"><path d="M-60 20 V-120 Q0 -170 60 -120 V20Z" fill="#D8D2C4" stroke={LN} strokeWidth={6} /><text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#B8322C">Km 6</text></g>
      {has("me") && <g transform={`translate(${-20 * di} ${70 * di}) `}><Ng who="meNon" x={560} y={1680 + Math.abs(Math.sin(f / 7)) * -8} size={900} e="neutral" p="idle" seed={2} /></g>}
      {ve && <g><Ng who="boTho" x={690} y={1640} size={800} e="cry" p="hug" flip seed={1} /><Ng who="tho" x={interpolate(f, [0, 60], [250, 440], clamp)} y={1660} size={880} e="happy" p={f > 58 ? "hug" : "idle"} seed={4} /><g transform="translate(250 1690)"><rect x={-80} y={-120} width={160} height={120} rx={18} fill="#4E5E86" stroke={LN} strokeWidth={7} /><path d="M-40 -120 q40 -60 80 0" stroke={LN} strokeWidth={12} fill="none" /></g></g>}
      {has("mua") && <MuaRoi n={60} />}
    </g>
  );
};

/** MỘ MẸ trên gò nhìn ra sông, sương sớm, nắm cơm */
export const Mo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Song gio="suong" yH={720} yD={1060} />
      <path d="M-20 1040 Q260 960 560 1000 T1100 980 V1940 H-20Z" fill="#8CB06A" stroke={LN} strokeWidth={6} />
      {[[880, 1060, 0.55], [120, 1060, 0.5]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.85}><path d="M-150 0 Q-130 -110 0 -120 Q130 -110 150 0Z" fill="#7E9E62" stroke={LN} strokeWidth={8} /><path d="M-44 -90 V-240 Q0 -290 44 -240 V-90Z" fill="#C8C8C0" stroke={LN} strokeWidth={8} /></g>)}
      <g transform="translate(660 1470)"><ellipse cy={30} rx={340} ry={50} fill="#000" opacity={0.18} /><path d="M-310 30 Q-280 -190 0 -210 Q280 -190 310 30 Q0 80 -310 30Z" fill="#9A7A52" stroke={LN} strokeWidth={8} />{Array.from({ length: 26 }).map((_, i) => { const a = -250 + i * 20, y = -20 - Math.sqrt(Math.max(0, 1 - (a / 290) ** 2)) * 150 * r01(i, 4); return <path key={i} d={`M${a} ${y} q-8 -22 -18 -30 M${a} ${y} q4 -26 12 -36`} stroke="#5E9A44" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        <path d="M-120 -150 V-430 Q0 -520 120 -430 V-150Z" fill="#DADAD2" stroke={LN} strokeWidth={8} /><path d="M-96 -160 V-416 Q0 -486 96 -416 V-160Z" fill="none" stroke="#A8A8A0" strokeWidth={5} /><text y={-390} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#5A3A2A">Mẹ</text><text y={-328} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#8E1F1A" textLength={180} lengthAdjust="spacingAndGlyphs">BÙI THỊ LỤA</text><path d="M-60 -290 H60" stroke="#8E1F1A" strokeWidth={5} />
        <g transform="translate(0 20)"><path d="M-170 0 H170 V44 H-170Z" fill="#C8C4B8" stroke={LN} strokeWidth={7} /><g transform="translate(-60 -8)"><path d="M-60 0 L-84 -20 L-20 -24 L70 -26 L84 0Z" fill="#5EA04A" stroke={LN} strokeWidth={5} /><path d="M-46 -14 Q-50 -80 0 -84 Q50 -80 46 -14Z" fill="#FFFFFF" stroke={LN} strokeWidth={6} />{[[-20, -50], [6, -66], [22, -38], [-4, -34]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={7} ry={4} fill="#DAD6C8" />)}</g><g transform="translate(80 -6)"><path d="M-34 0 Q-40 -40 -26 -46 H26 Q40 -40 34 0Z" fill="#F4F6F6" stroke={LN} strokeWidth={5} />{[-10, 0, 10].map((a) => <path key={a} d={`M${a} -46 l${a * 0.7} -80`} stroke="#B8322C" strokeWidth={5} />)}<path d={`M0 -130 q${Math.sin(f / 13) * 26} -70 0 -150`} stroke="#FFF" strokeWidth={8} opacity={0.5} fill="none" /></g></g></g>
      {Array.from({ length: 40 }).map((_, i) => { const x = r01(i, 2) * W, y = 1560 + r01(i, 6) * 340; return <g key={i}><path d={`M${x} ${y} q-12 -34 -28 -50 M${x} ${y} q2 -40 6 -64 M${x} ${y} q12 -30 30 -44`} stroke="#5E8E48" strokeWidth={8} fill="none" strokeLinecap="round" />{i % 4 === 0 && <circle cx={x + 6} cy={y - 70} r={11} fill={i % 8 ? "#F4F0F8" : "#E8A8C8"} stroke={LN} strokeWidth={3} />}</g>; })}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 420 + f * 0.9) % 1700) - 300} cy={1010 + i * 60} rx={360} ry={44} fill="#FFFFFF" opacity={0.3} />)}
    </g>
  );
};

const Giuong: React.FC<{ x: number; mau: string; tren?: React.ReactNode; duoi?: React.ReactNode; sang: boolean }> = ({ x, mau, tren, duoi, sang }) => (
  <g transform={`translate(${x} 0)`}><rect x={0} y={620} width={430} height={760} fill={sang ? "#5E6E88" : "#26304A"} opacity={0.6} />
    {tren}<path d="M-6 800 H436 V880 H-6Z" fill={mau} stroke={LN} strokeWidth={6} /><path d="M-6 870 H436 V900 H-6Z" fill="#8A94A8" stroke={LN} strokeWidth={6} />
    {duoi}<path d="M-6 1230 H436 V1330 H-6Z" fill={mau} stroke={LN} strokeWidth={6} /><path d="M-6 1316 H436 V1350 H-6Z" fill="#8A94A8" stroke={LN} strokeWidth={6} />
    {[-14, 424].map((a) => <rect key={a} x={a} y={560} width={22} height={880} fill="#A8B4C8" stroke={LN} strokeWidth={5} />)}<path d="M8 740 H424" stroke={LN} strokeWidth={14} /><path d="M8 740 H424" stroke="#A8B4C8" strokeWidth={7} />
  </g>
);
/** PHÒNG TRỌ hai giường tầng. sang = bật đèn; treo = Hoài thò đầu từ giường trên, Thu ngồi giường dưới; om = hai cô ngồi sát nhau */
export const Phong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = `hauHo-${useUid()}-`;
  const sang = has("sang");
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sang ? "#A8C0C4" : "#1E2A48"} /><stop offset="100%" stopColor={sang ? "#D8DCC8" : "#33426A"} /></linearGradient></defs>
      <rect width={W} height={1420} fill={`url(#${id})`} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${200 + i * 200} H${W}`} stroke={LN} strokeWidth={3} opacity={0.12} />)}
      {/* đèn tuýp, dây phơi */}
      <rect x={330} y={110} width={420} height={36} rx={12} fill={sang ? "#FFFFFF" : "#5A6A8A"} stroke={LN} strokeWidth={6} />{sang && <Quang x={540} y={130} r={760} k={1} c="#E8F6FF" />}
      <path d="M-20 300 Q540 400 1100 290" stroke={LN} strokeWidth={5} fill="none" />{[[120, "#5F8E88"], [270, "#F4F1EA"], [820, "#F0B23C"], [960, "#C8508A"]].map(([x, c], i) => <g key={x as number} transform={`translate(${x} ${326 + i * 3}) rotate(${Math.sin(f / 26 + i) * 3})`}><path d="M-60 10 L-22 -4 Q0 14 22 -4 L60 10 L48 50 L36 44 V150 H-36 V44 L-48 50Z" fill={c as string} stroke={LN} strokeWidth={5} opacity={sang ? 1 : 0.75} /></g>)}
      {/* cửa sổ: xưởng, đèn neon ngoài phố */}
      <rect x={452} y={440} width={180} height={420} fill="#0E1A34" stroke={LN} strokeWidth={9} />{Array.from({ length: 21 }).map((_, i) => <rect key={i} x={466 + (i % 3) * 54} y={560 + Math.floor(i / 3) * 42} width={36} height={24} fill={(i * 5) % 7 < 3 ? "#FFD27A" : "#24406A"} />)}<rect x={470} y={462} width={144} height={60} rx={10} fill="#14284A" stroke={Math.floor(f / 20) % 5 ? "#FF6A9A" : "#6A3A5A"} strokeWidth={7} /><path d="M490 492 h100" stroke={Math.floor(f / 20) % 5 ? "#6AE0F0" : "#2E5A70"} strokeWidth={9} strokeLinecap="round" /><path d="M542 440 V860 M452 660 H632" stroke={LN} strokeWidth={8} /><path d="M440 430 H486 Q484 640 446 850Z M644 430 H598 Q600 640 638 850Z" fill={sang ? "#E8A0A8" : "#6A4A70"} stroke={LN} strokeWidth={5} opacity={0.95} />
      <Giuong x={-14} mau="#C86A7A" sang={sang} tren={has("treo") ? <g><Quang x={260} y={740} r={200} k={0.6} c="#9AD8F0" /><svg x={0} y={400} width={430} height={410} viewBox="0 400 430 410"><Ng who="hoai" x={250} y={1230} size={760} e="surprised" seed={2} /></svg></g> : <path d="M20 800 Q40 700 150 720 Q300 690 420 800Z" fill="#E8D8C0" stroke={LN} strokeWidth={6} />} duoi={has("treo") ? <g><Quang x={210} y={1090} r={300} k={0.8} c="#9AD8F0" /><Ng who="thuMay" x={210} y={1380} size={620} p="kneel" e="happy" seed={5} /></g> : has("om") ? <g><Ng who="hoai" x={130} y={1376} size={620} p="kneel" e="sad" seed={2} /><Ng who="thu" x={300} y={1380} size={610} p="kneel" e="surprised" seed={5} /></g> : <path d="M20 1230 Q60 1130 180 1150 Q320 1120 420 1230Z" fill="#F0B23C" stroke={LN} strokeWidth={6} />} />
      <Giuong x={664} mau="#5E8AA8" sang={sang} tren={<path d="M20 800 Q60 700 190 730 Q320 700 420 800Z" fill="#8AA8C8" stroke={LN} strokeWidth={6} />} duoi={<g><rect x={40} y={1090} width={130} height={140} rx={14} fill="#8A5A4A" stroke={LN} strokeWidth={6} /><rect x={200} y={1130} width={180} height={100} rx={10} fill="#D8D0C0" stroke={LN} strokeWidth={6} /></g>} />
      {/* bàn con, nồi cơm, quạt, va li */}
      <path d={`M-20 1420 H1100 V${H + 20} H-20Z`} fill={sang ? "#B8A890" : "#2E3450"} stroke={LN} strokeWidth={6} />{Array.from({ length: 11 }).map((_, k) => <path key={k} d={`M${540 + (k - 5) * 130} 1420 L${540 + (k - 5) * 280} ${H}`} stroke={LN} strokeWidth={3} opacity={0.25} />)}{[1480, 1570, 1700].map((y) => <path key={y} d={`M0 ${y} H${W}`} stroke={LN} strokeWidth={3} opacity={0.25} />)}
      <g transform="translate(542 1420)"><rect x={-110} y={-150} width={220} height={22} fill="#C89A6A" stroke={LN} strokeWidth={5} /><path d="M-94 -128 V0 M94 -128 V0" stroke={LN} strokeWidth={14} /><path d="M-70 -150 V-210 Q-70 -230 0 -232 Q70 -230 70 -210 V-150Z" fill="#F0F0EC" stroke={LN} strokeWidth={6} /><path d="M-20 -232 q20 -20 40 0" stroke={LN} strokeWidth={8} fill="none" /><circle cx={0} cy={-180} r={8} fill="#E8503E" /></g>
      {has("vali") && <g transform="translate(860 1700)"><rect x={-130} y={-260} width={260} height={270} rx={24} fill="#C8485A" stroke={LN} strokeWidth={8} />{[-70, 0, 70].map((x) => <path key={x} d={`M${x} -240 V-10`} stroke="#8E2C3E" strokeWidth={9} />)}<path d="M-50 -260 V-330 H50 V-260" stroke={LN} strokeWidth={14} fill="none" /></g>}
      {!sang && <rect width={W} height={H} fill="#101A38" opacity={0.16} />}
    </g>
  );
};

/** GIƯỜNG TẦNG TRÊN, cận: Hoài nằm nghiêng với cái điện thoại. go = soạn tin, chan = trùm chăn xem, khoc, cuoi */
export const NamGiuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const chan = has("chan"), tho = Math.sin(f / 26) * 6;
  const e = has("khoc") ? "cry" : has("cuoi") ? "happy" : "sad";
  return (
    <g>
      <rect width={W} height={H} fill="#141C36" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${90 + i * 120} H${W}`} stroke="#24305A" strokeWidth={10} />)}
      <rect x={640} y={110} width={330} height={420} fill="#0A1428" stroke="#3E4E7E" strokeWidth={12} />{Array.from({ length: 20 }).map((_, i) => <rect key={i} x={666 + (i % 5) * 58} y={220 + Math.floor(i / 5) * 72} width={34} height={40} fill={(i * 7) % 5 < 2 ? "#FFD27A" : "#1E3258"} />)}
      <g transform="translate(180 330)"><rect x={-90} y={-110} width={180} height={210} rx={8} fill="#F4EBD8" stroke={LN} strokeWidth={6} transform="rotate(-4)" /><svg x={-74} y={-92} width={148} height={170} viewBox="0 0 200 230"><rect width={200} height={230} fill="#BFD8C8" /><Ng who="me" x={72} y={440} size={420} e="happy" /><Ng who="hoai" x={138} y={450} size={400} e="happy" /></svg></g>
      <Quang x={690} y={1010} r={640} k={1.25} c="#9AD8F0" />
      {/* gối, đầu Hoài nằm nghiêng */}
      <path d="M40 1010 Q30 850 190 850 H520 Q640 860 630 1010 Q640 1190 500 1200 H170 Q30 1190 40 1010Z" fill="#E8DCE8" stroke={LN} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={110 + i * 150} cy={i % 2 ? 910 : 1140} r={18} fill="#E8A8BC" />)}
      <g transform={`translate(300 1010) rotate(${chan ? 8 : 16})`}><svg x={-420} y={-400} width={840} height={1680} viewBox="0 0 200 400" overflow="hidden"><g transform="translate(0 12)"><Ng who="hoai" x={100} y={400} size={400} e={e} seed={2} /></g></svg></g>
      {/* máy trong tay, chỉ thấy viền sáng */}
      <g transform={`translate(790 ${1000 + tho * 0.4}) rotate(14)`}><path d="M-60 -190 H34 Q56 -190 56 -168 V168 Q56 190 34 190 H-60Z" fill="#23252E" stroke={LN} strokeWidth={8} /><path d="M-60 -186 V186" stroke="#D8F2FF" strokeWidth={16} /><path d="M-66 -170 L-300 -240 V250 L-66 170Z" fill="#BFEAFF" opacity={0.2} /><circle cx={24} cy={-140} r={14} fill="#0E1016" stroke="#5A6478" strokeWidth={5} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-26} y={-20 + i * 48} width={104} height={42} rx={21} fill={DA_HOAI} stroke={LN} strokeWidth={6} />)}{has("go") && <ellipse cx={-70} cy={40 + Math.abs(Math.sin(f / 5)) * 30} rx={34} ry={22} fill={DA_HOAI} stroke={LN} strokeWidth={6} />}</g>
      {/* chăn */}
      <path d={`M-20 ${1290 + tho} Q240 ${1150 + tho} 520 ${1230 + tho} T1100 ${1130 + tho} V1940 H-20Z`} fill="#3E5EA0" stroke={LN} strokeWidth={8} />{Array.from({ length: 16 }).map((_, i) => <g key={i} transform={`translate(${60 + (i % 4) * 280 + (Math.floor(i / 4) % 2) * 110} ${1370 + Math.floor(i / 4) * 150})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-22} rx={14} ry={22} fill="#8AA4DC" transform={`rotate(${a})`} />)}<circle r={10} fill="#F0C0C8" /></g>)}
      {chan && <g><path d={`M-20 1320 V560 Q120 ${380 + tho} 480 ${400 + tho} Q900 ${380 + tho} 1100 640 V1320 L1040 1180 Q1030 760 820 640 Q520 520 220 640 Q60 760 50 1180Z`} fill="#34508C" stroke={LN} strokeWidth={9} /><path d={`M160 520 Q240 700 140 900 M900 560 Q880 700 990 900 M520 440 Q540 520 500 560`} stroke="#22386C" strokeWidth={13} fill="none" strokeLinecap="round" />{[[250, 500], [560, 470], [860, 560], [40, 760], [1040, 820]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-20} rx={13} ry={20} fill="#7A94CC" transform={`rotate(${a})`} />)}<circle r={9} fill="#E0B0B8" /></g>)}</g>}
    </g>
  );
};

/** XƯỞNG MAY ca đêm ở Đài Loan: dãy máy, đèn tuýp, đồng hồ. khuya = 2 giờ sáng, còn một mình */
export const Xuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const kh = has("khuya");
  const may = (x: number, y: number, s: number, i: number, c: string) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={0} width={340} height={26} fill="#D8C8A8" stroke={LN} strokeWidth={6} /><path d="M-140 26 V190 M140 26 V190" stroke={LN} strokeWidth={16} /><path d="M-90 0 V-30 H100 V-120 Q100 -140 80 -140 H-70 Q-96 -140 -96 -110 V-60 H-60 V-92 H46 V-30 H-90Z" fill="#E8ECEE" stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d={`M-78 -60 V${-24 + Math.sin(f * 1.4 + i) * 10}`} stroke="#8A94A0" strokeWidth={9} /><path d="M-160 -2 Q-60 -26 60 -4 L150 0 V30 Q40 60 -150 34Z" fill={c} stroke={LN} strokeWidth={5} /><circle cx={106} cy={-90} r={24} fill="#5E6E80" stroke={LN} strokeWidth={5} /><path d="M60 -140 V-190" stroke={LN} strokeWidth={6} /><path d="M46 -190 H74 L82 -150 H38Z" fill={c} stroke={LN} strokeWidth={4} /></g>;
  return (
    <g>
      <rect width={W} height={1000} fill={kh ? "#2E4654" : "#7E9EA4"} /><rect y={760} width={W} height={240} fill={kh ? "#22343E" : "#5E7E86"} />{[0, 1, 2].map((i) => <g key={i}><path d={`M${160 - i * 60} ${110 + i * 90} H${920 + i * 60} L${900 + i * 40} ${140 + i * 90} H${180 - i * 40}Z`} fill={kh && i !== 1 ? "#5A7080" : "#FFFFFF"} stroke={LN} strokeWidth={5} /></g>)}<Quang x={540} y={250} r={720} k={kh ? 0.7 : 1} c="#D8F4FF" />
      <g transform="translate(870 500)"><circle r={78} fill="#FFFFFF" stroke={LN} strokeWidth={9} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -66 V-54" stroke={LN} strokeWidth={5} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-40" stroke={LN} strokeWidth={11} strokeLinecap="round" transform={`rotate(${kh ? 78 : 345})`} /><path d="M0 0 V-58" stroke={LN} strokeWidth={7} strokeLinecap="round" transform={`rotate(${kh ? 216 : 180})`} /></g>
      <g transform="translate(200 500)"><rect x={-140} y={-80} width={280} height={150} fill="#F4F1EA" stroke={LN} strokeWidth={6} /><text y={-20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#2F7E96" textLength={244} lengthAdjust="spacingAndGlyphs">CHUYỀN MAY 7</text><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#5A5A60">ca đêm</text></g>
      {[[150, 800], [540, 780], [930, 800]].map(([x, y], i) => <g key={x}>{!kh && <Ng who={["k3", "k5", "k1"][i]} x={x} y={y + 110} size={330} p="kneel" seed={i * 4} />}{may(x, y, 0.62, i, ["#D8707A", "#E8B848", "#6AA88A"][i])}</g>)}
      <path d={`M-20 990 H1100 V${H + 20} H-20Z`} fill={kh ? "#3A5058" : "#A8B4AC"} stroke={LN} strokeWidth={6} />{Array.from({ length: 11 }).map((_, k) => <path key={k} d={`M${540 + (k - 5) * 120} 990 L${540 + (k - 5) * 290} ${H}`} stroke={LN} strokeWidth={3} opacity={0.22} />)}
      {[[120, 1150], [960, 1150]].map(([x, y], i) => <g key={x}>{!kh && <Ng who={["k6", "k4"][i]} x={x} y={y + 160} size={480} p="kneel" seed={i * 5} flip={i === 1} />}{may(x, y, 0.92, i + 3, ["#6A8AC8", "#D8707A"][i])}</g>)}
      <g transform="translate(150 1640)"><path d="M-150 -90 H150 L120 90 H-120Z" fill="#5E8AC0" stroke={LN} strokeWidth={7} />{[["#D8707A", -80], ["#E8B848", 0], ["#6AA88A", 80]].map(([c, x], i) => <path key={i} d={`M${(x as number) - 60} -80 Q${x} -170 ${(x as number) + 60} -80Z`} fill={c as string} stroke={LN} strokeWidth={6} />)}</g>
      {kh && <g transform="translate(900 1640)"><path d="M-110 -10 H110 L90 70 H-90Z" fill="#F4F1EA" stroke={LN} strokeWidth={7} /><path d="M-104 6 H104" stroke="#D8D0C0" strokeWidth={8} /><path d="M-60 -20 L90 -80 M-50 -8 L104 -58" stroke="#C8843E" strokeWidth={9} strokeLinecap="round" /></g>}
      {kh && <rect width={W} height={H} fill="#0E1C2A" opacity={0.18} />}
    </g>
  );
};

/** XƯỞNG HÀN bên Nhật: dầm thép, tia lửa */
export const Han: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1300} fill="#6E8494" /><path d="M0 0 H1080 V260 L540 120 L0 260Z" fill="#4A5C6A" stroke={LN} strokeWidth={7} />{[90, 380, 690, 990].map((x) => <g key={x}><rect x={x - 26} y={160} width={52} height={1140} fill="#5A6E7E" stroke={LN} strokeWidth={6} /><path d={`M${x - 26} 420 L${x + 26} 500 M${x - 26} 700 L${x + 26} 780`} stroke={LN} strokeWidth={5} /></g>)}
      <rect x={440} y={330} width={200} height={260} fill="#1E3250" stroke={LN} strokeWidth={8} /><circle cx={590} cy={390} r={22} fill="#F4ECC8" /><path d="M440 590 L500 480 L540 520 L590 440 L640 590Z" fill="#2E4A6A" />
      <path d="M-20 640 H1100 V710 H-20Z M-20 960 H1100 V1020 H-20Z" fill="#E8963A" stroke={LN} strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 130} 640 l70 70`} stroke={LN} strokeWidth={12} opacity={0.4} />)}
      <g transform="translate(880 1060)"><Quang x={0} y={0} r={380} k={1.2} c="#A8E0FF" />{Array.from({ length: 26 }).map((_, i) => { const u = ((f * 2.6 + i * 17) % 50) / 50, a = 2.4 + i * 0.35; return <circle key={i} cx={Math.cos(a) * u * 300} cy={Math.sin(a) * u * 160 + u * u * 260} r={10 * (1 - u)} fill={i % 2 ? "#FFE080" : "#FFB040"} />; })}<circle r={18} fill="#FFFFFF" /></g>
      <path d={`M-20 1290 H1100 V${H + 20} H-20Z`} fill="#8A8A86" stroke={LN} strokeWidth={6} />{[[120, "#C8483A"], [330, "#3E8A6A"], [960, "#3E6EA8"]].map(([x, c]) => <g key={x as number}><path d={`M${(x as number) - 44} 1440 V1160 Q${x} 1090 ${(x as number) + 44} 1160 V1440Z`} fill={c as string} stroke={LN} strokeWidth={7} /><rect x={(x as number) - 14} y={1090} width={28} height={36} fill="#8A94A0" stroke={LN} strokeWidth={5} /></g>)}<path d="M560 1500 H1080 V1560 H560Z M600 1560 V1660 M1040 1560 V1660" fill="#5A6E7E" stroke={LN} strokeWidth={8} />
    </g>
  );
};

/** KHU TRỌ về đêm: mỗi ô cửa một người đi xa ôm điện thoại. mot = một ô cận, người con im lặng */
export const KhuTro: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("mot")) return (
    <g><rect width={W} height={H} fill="#1A2238" />{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M0 ${i * 200} H${W}`} stroke="#2A3656" strokeWidth={8} />)}<rect x={130} y={230} width={820} height={1130} fill="#0C1428" stroke="#5A6A94" strokeWidth={26} /><rect x={160} y={260} width={760} height={1070} fill="#E8B468" /><Quang x={540} y={500} r={620} k={0.9} /><rect x={210} y={330} width={200} height={240} fill="#F4EBD8" stroke={LN} strokeWidth={7} /><svg x={222} y={342} width={176} height={216} viewBox="0 0 176 216"><rect width={176} height={216} fill="#C8D8C8" /><Ng who="k2" x={88} y={370} size={340} e="happy" /></svg><path d="M680 260 V400" stroke={LN} strokeWidth={6} /><path d="M640 400 H720 L740 450 H620Z" fill="#D8503E" stroke={LN} strokeWidth={6} />
      <svg x={160} y={260} width={760} height={1070} viewBox="160 260 760 1070"><Ng who="khachIm" x={560} y={2000} size={1500} e="cry" p="ngheMay" seed={3} /></svg><path d="M110 1330 H970 V1400 H110Z" fill="#6A7AA0" stroke={LN} strokeWidth={8} /><path d="M160 260 H260 Q300 700 180 1330 H160Z M920 260 H840 Q800 700 900 1330 H920Z" fill="#8A4A5A" stroke={LN} strokeWidth={7} /></g>
  );
  return (
    <g><rect width={W} height={H} fill="#121A30" />{Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * 240} r={3} fill="#FFF" opacity={0.6} />)}<path d="M40 170 H1040 V1940 H40Z" fill="#33405E" stroke={LN} strokeWidth={9} /><path d="M10 140 H1070 V190 H10Z" fill="#4A5878" stroke={LN} strokeWidth={8} />
      {Array.from({ length: 15 }).map((_, i) => { const x = 90 + (i % 3) * 312, y = 240 + Math.floor(i / 3) * 336, w = ["tho", "k6", "k5", "k3", "thu", "k1", "khach", "k2", "hoai"][i % 9], on = f > (i * 7) % 60; return <g key={i}><rect x={x} y={y} width={270} height={250} fill={on ? ["#F0B860", "#E8C890", "#A8D0D8"][i % 3] : "#1A2440"} stroke={LN} strokeWidth={9} />{on && <svg x={x + 5} y={y + 5} width={260} height={240} viewBox="0 0 260 240"><Ng who={w} x={130} y={470} size={460} e={i % 2 ? "sad" : "cry"} p="ngheMay" seed={i} /></svg>}<path d={`M${x - 16} ${y + 250} H${x + 286} V${y + 276} H${x - 16}Z`} fill="#6A7AA0" stroke={LN} strokeWidth={6} />{i % 4 === 1 && <path d={`M${x + 10} ${y + 276} v50 h50 v-50 M${x + 100} ${y + 276} v64 h44 v-64`} fill={i % 2 ? "#C8707A" : "#8AB0A0"} stroke={LN} strokeWidth={5} />}</g>; })}
    </g>
  );
};

/** BUỒNG cậu Lâm: bàn, máy tính, sớ chất đống, lịch. ngay = ban ngày; mic = micro; so = sổ nợ mở */
export const Buong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ng = has("ngay");
  return (
    <g>
      <rect width={W} height={1240} fill={ng ? "#D8C498" : "#3E3440"} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 84} 0 V1240`} stroke={LN} strokeWidth={4} opacity={0.14} />)}<rect y={0} width={W} height={90} fill="#6A4028" stroke={LN} strokeWidth={6} />
      <rect x={640} y={190} width={340} height={430} fill={ng ? "#C8E4E4" : "#0E1C30"} stroke={LN} strokeWidth={9} /><svg x={646} y={196} width={328} height={418} viewBox="300 300 480 612"><Song gio={ng ? "xam" : "dem"} x={300} w={480} y0={300} yH={600} yD={912} /></svg><path d="M810 190 V620 M640 400 H980" stroke={LN} strokeWidth={9} />
      <g transform="translate(330 330)"><rect x={-150} y={-160} width={300} height={360} fill="#FFFDF4" stroke={LN} strokeWidth={7} /><rect x={-150} y={-160} width={300} height={80} fill="#C0321E" stroke={LN} strokeWidth={7} /><text y={-104} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#FFF">LỊCH HẦU</text>{Array.from({ length: 28 }).map((_, i) => <g key={i}><rect x={-132 + (i % 7) * 38} y={-60 + Math.floor(i / 7) * 60} width={32} height={48} fill="#EEE6D4" />{(i * 5) % 7 < 5 && <circle cx={-116 + (i % 7) * 38} cy={-36 + Math.floor(i / 7) * 60} r={18} fill="none" stroke="#D8402E" strokeWidth={5} />}</g>)}</g>
      <g transform="translate(150 760)"><path d="M-130 0 H150 V20 H-130Z" fill="#8A5A36" stroke={LN} strokeWidth={6} />{["#8E1F1A", "#F6D95E", "#F4F1EA", "#F6D95E", "#3A7AA8"].map((c, i) => <rect key={i} x={-110 + i * 46} y={-120 + (i % 2) * 14} width={38} height={120 - (i % 2) * 14} fill={c} stroke={LN} strokeWidth={5} />)}</g>
      <path d={`M-20 1230 H1100 V${H + 20} H-20Z`} fill={ng ? "#A8785A" : "#4A3230"} stroke={LN} strokeWidth={6} />
      {has("treo") && <g transform="translate(900 700)"><path d="M-70 0 H70" stroke={LN} strokeWidth={9} /><path d="M-60 10 L-20 -6 Q0 14 20 -6 L60 10 L90 330 H-90Z" fill="#F2F6F8" stroke={LN} strokeWidth={6} /></g>}
      {/* bàn và máy tính ở tiền cảnh trái, người ngồi bên phải sau bàn: actor y≈1560, size≈900, x≈0.68 */}
      {has("lam") && <Ng who={has("so") ? "lam" : "lam"} x={700} y={1720} size={1080} e={has("tham") ? "sad" : has("cuoi") ? "neutral" : "neutral"} seed={3} talk={has("noi")} p={has("goi") ? "ngheMay" : "idle"} flip={!has("goi")} />}
      {has("lam") && !ng && <Quang x={420} y={1180} r={560} k={0.8} c="#8ED8F0" />}
      <path d={`M-20 1440 H1100 V1500 H-20Z`} fill="#A86A3E" stroke={LN} strokeWidth={8} /><path d={`M-20 1500 H1100 V${H + 20} H-20Z`} fill="#7A4628" stroke={LN} strokeWidth={7} /><path d="M60 1550 H480 V1800 H60Z M600 1550 H1020 V1800 H600Z" fill="#8E5632" stroke={LN} strokeWidth={6} /><circle cx={270} cy={1590} r={15} fill="#E9B949" stroke={LN} strokeWidth={5} /><circle cx={810} cy={1590} r={15} fill="#E9B949" stroke={LN} strokeWidth={5} />
      <g transform="translate(270 1440)"><path d="M-200 0 L-230 -330 H150 L170 0Z" fill="#4A505E" stroke={LN} strokeWidth={8} /><path d="M-180 -16 L-206 -308 H130 L148 -16Z" fill="#8A93A4" /><circle cx={-30} cy={-170} r={30} fill="#5A6272" /><path d="M-220 0 H280 L300 24 H-230Z" fill="#6A7284" stroke={LN} strokeWidth={7} />{!ng && <path d="M150 -330 L170 0" stroke="#CDEFFF" strokeWidth={12} />}</g>
      {has("mic") && <g transform="translate(560 1440)"><path d="M-60 0 H60 L40 -22 H-40Z" fill="#3A3F4C" stroke={LN} strokeWidth={6} /><path d="M0 -20 V-150 L50 -250" stroke={LN} strokeWidth={16} fill="none" /><path d="M0 -20 V-150 L50 -250" stroke="#8A94A4" strokeWidth={7} fill="none" /><g transform="translate(60 -290) rotate(24)"><rect x={-34} y={-70} width={68} height={120} rx={34} fill="#5A6272" stroke={LN} strokeWidth={7} /><path d="M-32 -30 H32 M-32 -8 H32 M-32 14 H32" stroke={LN} strokeWidth={5} /></g></g>}
      {has("bon") && <g transform="translate(860 1440)">{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-150 + (i % 3) * 14} y={-26 - i * 22} width={290} height={26} fill={i % 3 ? "#F6D95E" : "#F0E4C8"} stroke={LN} strokeWidth={5} transform={`rotate(${(i % 4) - 1.5} 0 ${-20 * i})`} />)}</g>}
      {has("so") && <g transform="translate(830 1440)"><path d="M-190 0 L-150 -70 Q-60 -100 0 -66 Q60 -100 150 -70 L190 0Z" fill="#FFFDF4" stroke={LN} strokeWidth={7} /><path d="M0 -66 V0 M-140 -50 Q-70 -76 -20 -50 M-150 -26 Q-80 -50 -16 -28 M20 -50 Q70 -76 140 -50 M16 -28 Q80 -50 150 -26" stroke="#5A6A94" strokeWidth={5} fill="none" /></g>}
      {has("lam") && <g transform="translate(0 0)">{null}</g>}
      {!ng && <rect width={W} height={H} fill="#140C1C" opacity={0.2} />}
      {f < 0 && null}
    </g>
  );
};

/** BẾP QUÊ trong trí nhớ: mẹ ngồi bên bếp lửa, xoa tay */
export const Bep: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1320} fill="#8A5A38" />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 72} 0 q10 600 0 1320`} stroke="#5E3A22" strokeWidth={9} fill="none" opacity={0.6} />)}<path d="M-20 0 H1100 V150 Q540 260 -20 150Z" fill="#4A2C1C" stroke={LN} strokeWidth={7} />{Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${i * 52} 150 l${(i % 3) * 8 - 8} ${70 + (i % 4) * 18}`} stroke="#C89A58" strokeWidth={11} strokeLinecap="round" />)}
      <rect x={70} y={420} width={260} height={320} fill="#F6D8A0" stroke={LN} strokeWidth={9} /><path d="M74 640 Q160 560 326 620 V736 H74Z" fill="#8AAE5A" />{[134, 200, 266].map((x) => <path key={x} d={`M${x} 420 V740`} stroke={LN} strokeWidth={12} />)}
      <path d="M620 560 H1040 V590 H620Z" fill="#6A4026" stroke={LN} strokeWidth={6} />{[[680, "#B8603A", 60], [790, "#4E7A8A", 46], [900, "#8A5A3A", 62], [990, "#D8B060", 40]].map(([x, c, r]) => <path key={x as number} d={`M${(x as number) - (r as number) * 0.7} 560 Q${(x as number) - (r as number)} ${560 - (r as number) * 1.8} ${x} ${560 - (r as number) * 2} Q${(x as number) + (r as number)} ${560 - (r as number) * 1.8} ${(x as number) + (r as number) * 0.7} 560Z`} fill={c as string} stroke={LN} strokeWidth={6} />)}<path d="M700 590 V700 M860 590 V680" stroke={LN} strokeWidth={5} /><path d="M660 700 q40 60 80 0Z M820 680 q40 50 80 0Z" fill="#C89A58" stroke={LN} strokeWidth={6} />
      <path d={`M-20 1310 H1100 V${H + 20} H-20Z`} fill="#6E4630" stroke={LN} strokeWidth={7} />
      <Quang x={800} y={1360} r={760} k={1.4} />
      <g transform="translate(800 1520)"><path d="M-170 20 L-110 -170 M170 20 L110 -170 M0 30 V-160" stroke={LN} strokeWidth={26} strokeLinecap="round" /><path d="M-120 -180 Q-150 -330 -80 -350 H80 Q150 -330 120 -180 Q0 -130 -120 -180Z" fill="#2E2A30" stroke={LN} strokeWidth={8} /><path d="M-94 -352 H94 L70 -386 H-70Z" fill="#4A444C" stroke={LN} strokeWidth={7} />{[0, 1, 2].map((i) => <path key={i} d={`M${-50 + i * 50} -400 q${Math.sin(f / 9 + i) * 30} -70 0 -150 t0 -120`} stroke="#FFF" strokeWidth={15} opacity={0.24} fill="none" strokeLinecap="round" />)}{[-90, -30, 30, 90].map((x, i) => { const a = Math.sin(f / 3 + i) * 14; return <g key={x}><path d={`M${x - 40} 20 Q${x - 50} -60 ${x + a} -140 Q${x + 54} -50 ${x + 40} 20Z`} fill="#F0702A" /><path d={`M${x - 20} 20 Q${x - 24} -30 ${x + a * 0.6} -80 Q${x + 26} -20 ${x + 20} 20Z`} fill="#FFD060" /></g>; })}<path d="M-190 40 L150 0 M190 40 L-140 4" stroke={LN} strokeWidth={40} strokeLinecap="round" /><path d="M-190 40 L150 0 M190 40 L-140 4" stroke="#8A5A36" strokeWidth={26} strokeLinecap="round" /></g>
      <Ng who="me" x={370} y={1640} size={1100} p="kneel" e="happy" seed={2} />
      <rect x={250} y={1610} width={240} height={40} rx={12} fill="#A8743E" stroke={LN} strokeWidth={6} opacity={0} />
      <rect width={W} height={H} fill="#FFB860" opacity={0.08} />
    </g>
  );
};

