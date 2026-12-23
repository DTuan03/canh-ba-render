import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT, Quang, useHas } from "../SceneryVotVong";
import { Gach, H, Khoi, KHACH, LINE, LK, Nen, Nguoi, NuiDa, Oi, Troi, W } from "./ThanhCoChung";
import { Bat, XANH, XANH2, XANH3 } from "./ThanhCoDo";

/* Trong nhà tập "Thánh cô mười hai tuổi": nhà My, gian thờ đền Suối Lân, trụ sở công an xã. */

/** NHÀ MY: gian giữa, bàn học của My góc phải, buồng mẹ sau rèm hoa bên trái. am = kết: ấm, sáng */
export const NhaMy: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), ngay = has("ngay"), am = has("am");
  return <g>
    <Troi a={ngay ? "#D8CCA8" : am ? "#C89A5E" : "#6E6250"} b={ngay ? "#EEE4C4" : am ? "#EAC88A" : "#94805E"} h={1300} />
    <path d="M0 0 H1080 V90 L540 30 L0 90Z" fill="#5A3A28" /><path d="M0 96 L540 34 L1080 96 V130 L540 68 L0 130Z" fill="#7A5236" stroke={LINE} strokeWidth={5} />
    {[[380, 260, 70], [820, 900, 50], [300, 1080, 60]].map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y} q${r * 0.4} ${-r} ${r * 1.2} ${-r * 0.7} q${r} ${r * 0.3} ${r * 0.6} ${r * 1.1} q${-r} ${r * 0.7} ${-r * 1.8} ${-r * 0.4}Z`} fill="#000" opacity={0.07} />)}
    {/* buồng mẹ */}
    <rect x={20} y={420} width={300} height={880} fill={am ? "#8A5A3A" : "#3E342E"} stroke={LINE} strokeWidth={6} />{has("me") && <g><rect x={20} y={1120} width={300} height={60} fill="#8A6A44" stroke={LINE} strokeWidth={5} /><path d="M30 1120 Q60 1040 170 1050 Q280 1050 316 1120Z" fill="#5A7AA0" stroke={LINE} strokeWidth={5} /><circle cx={92} cy={1052} r={44} fill="#EBCBB0" stroke={LINE} strokeWidth={5} /><path d="M50 1050 Q46 1000 96 1004 Q140 1008 136 1040 Q100 1026 50 1050Z" fill="#2A2226" /><path d="M78 1060 q8 6 16 0 M106 1062 q8 6 16 0 M94 1080 q8 -6 14 0" stroke={LINE} strokeWidth={4} fill="none" /><rect x={250} y={990} width={40} height={50} rx={5} fill="#F4F6F2" stroke={LINE} strokeWidth={4} /></g>}
    <path d={`M14 412 H${has("me") ? 130 : 330} Q${(has("me") ? 104 : 316) + Math.sin(f / 24) * 5} 860 ${has("me") ? 76 : 326} 1300 H14Z`} fill="#E89AA0" stroke={LINE} strokeWidth={5} />{[60, 100, ...(has("me") ? [] : [170, 230, 290])].map((x) => <path key={x} d={`M${x} 420 Q${x - 8} 860 ${x - (has("me") ? 24 : 4)} 1296`} stroke="#B8606A" strokeWidth={6} fill="none" opacity={0.6} />)}
    {/* bàn thờ nhỏ, giấy khen, lịch */}
    <rect x={410} y={470} width={260} height={24} fill="#8A4A2A" stroke={LINE} strokeWidth={5} /><path d="M430 494 L446 540 M650 494 L634 540" stroke={LINE} strokeWidth={8} /><path d="M514 470 L508 424 H572 L566 470Z" fill="#E8EEF0" stroke={LINE} strokeWidth={4} /><path d="M530 424 v-40 M540 424 v-48 M550 424 v-40" stroke="#A8482E" strokeWidth={4} /><rect x={440} y={400} width={46} height={70} fill="#D8C49A" stroke={LINE} strokeWidth={4} />
    {[[760, 330, 3], [910, 370, -4]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-66} y={-48} width={132} height={96} fill="#FFF8DC" stroke="#D84A3A" strokeWidth={7} /><text y={-8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={19} fill="#C8281E">GIẤY KHEN</text><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill="#2A2A40">Hoàng Hà My</text></g>)}
    {/* cửa sổ + bàn học */}
    <rect x={740} y={560} width={280} height={290} fill={ngay ? "#A8DCEC" : "#141E40"} stroke={LINE} strokeWidth={8} />{ngay ? <path d="M744 760 Q820 660 880 720 Q940 620 1016 740 V846 H744Z" fill="#7FAE8A" /> : <circle cx={950} cy={640} r={26} fill="#F6EFCB" />}{[810, 880, 950].map((x) => <path key={x} d={`M${x} 560 v290`} stroke="#6A4A30" strokeWidth={9} />)}
    <g><path d="M700 1100 H1080 V1136 H700Z" fill="#A8703E" stroke={LINE} strokeWidth={6} /><path d="M730 1136 V1330 M1050 1136 V1330" stroke={LINE} strokeWidth={24} />{[["#3E8AC0", 0], ["#D8604A", 1], ["#5AA06A", 2]].map(([c, i]) => <rect key={i} x={950 + (i as number) * 28} y={990} width={27} height={110} fill={c as string} stroke={LINE} strokeWidth={4} />)}<g transform="translate(748 1100)"><path d="M0 0 V-80 L44 -130" stroke={LINE} strokeWidth={10} fill="none" /><path d="M20 -150 L78 -120 L58 -86 L6 -118Z" fill="#3E9A7A" stroke={LINE} strokeWidth={5} /><ellipse rx={34} ry={9} fill="#3E9A7A" stroke={LINE} strokeWidth={4} /></g>{!ngay && <Quang x={800} y={1010} r={am ? 420 : 300} k={1} />}</g>
    <path d="M540 60 V250" stroke={LINE} strokeWidth={5} /><circle cx={540} cy={280} r={30} fill={ngay ? "#F4EEDC" : "#FFD880"} stroke={LINE} strokeWidth={5} />{!ngay && <Quang x={540} y={280} r={am ? 760 : 520} k={am ? 1 : 0.7} />}
    <Gach y={1300} a={ngay ? "#B0826A" : am ? "#A8704E" : "#6A4A3E"} o={0.22} />
    {has("ban") && <g transform="translate(470 1600)"><ellipse cy={96} rx={270} ry={36} fill="#000" opacity={0.18} /><path d="M-250 0 H250 L280 34 H-280Z" fill="#B87A48" stroke={LINE} strokeWidth={6} /><path d="M-220 34 V110 M220 34 V110" stroke={LINE} strokeWidth={20} /><g transform="translate(-60 -6)"><path d="M-36 -40 Q-40 0 0 2 Q40 0 36 -40Z" fill="#8A4A34" stroke={LINE} strokeWidth={4} /><path d="M36 -30 q30 -10 26 -34" stroke={LINE} strokeWidth={8} fill="none" /></g>{[40, 100].map((x) => <path key={x} d={`M${x - 16} -30 H${x + 16} L${x + 12} 0 H${x - 12}Z`} fill="#F4F6F2" stroke={LINE} strokeWidth={4} />)}<path d="M130 6 L220 2 L236 24 L146 28Z" fill="#FBF3D8" stroke={LINE} strokeWidth={4} /></g>}
    {has("cuaNo") && <g>{[[910, 1680, 6], [730, 1600, 1]].map(([x, y, i]) => <Nguoi key={i} look={KHACH[i]} x={x} y={y} size={560} p="sit" e="angry" seed={i} />)}</g>}
    {!am && <Oi k={ngay ? 0.3 : 0.55} />}{am && <Oi k={0.3} />}
  </g>;
};

/** GIAN THỜ ĐỀN SUỐI LÂN: gỗ mộc, cửa trông ra suối, ban Cô Năm có bát nước. nuoc = bàn nước bên trái */
export const DenTrong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), t = (f % 44) / 44;
  return <g transform={has("gan") ? "translate(-420 -560) scale(1.5)" : undefined}>
    <Troi a="#E0D0AC" b="#F0E6CA" h={1300} />
    <path d="M0 0 H1080 V110 H0Z" fill="#6E4A30" stroke={LINE} strokeWidth={5} />{[60, 300, 540, 780, 1020].map((x) => <rect key={x} x={x - 14} y={0} width={28} height={140} fill="#8A6040" stroke={LINE} strokeWidth={4} />)}
    {/* cửa trông ra suối */}
    <rect x={40} y={360} width={330} height={760} fill="#BFE6F0" stroke={LINE} strokeWidth={8} /><g transform="translate(40 -90) scale(.31 1)"><NuiDa y={1000} /></g><path d="M44 910 H366 V1116 H44Z" fill="#8ABA6A" /><path d="M200 910 Q240 980 190 1040 T220 1116 H330 Q300 1050 320 990 T270 910Z" fill="#8FD8E4" stroke={LINE} strokeWidth={4} />{[0, 1, 2].map((i) => <path key={i} d={`M${232 + i * 14} ${920 + ((f * 2 + i * 60) % 180)} q10 -6 20 0`} stroke="#FFF" strokeWidth={5} fill="none" />)}<path d="M205 360 V1120" stroke="#6E4A30" strokeWidth={12} />
    {/* ban Cô Năm */}
    <path d="M470 330 H1010 L1040 400 H440Z" fill={XANH3} stroke="#E8C25A" strokeWidth={6} /><text x={740} y={382} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#FFF0B0">BAN CÔ NĂM</text>
    <rect x={480} y={400} width={520} height={520} fill="#7A4A2E" stroke={LINE} strokeWidth={6} /><rect x={520} y={440} width={440} height={480} fill="#2E6E74" stroke={LINE} strokeWidth={5} />
    <path d="M660 900 L672 680 Q684 640 740 636 Q796 640 808 680 L820 900Z" fill={XANH} stroke={LINE} strokeWidth={5} /><path d="M714 640 L740 688 L766 640" fill="none" stroke={XANH2} strokeWidth={8} /><rect x={668} y={780} width={144} height={18} fill={XANH3} stroke={LINE} strokeWidth={3} /><path d="M690 632 Q686 566 740 562 Q794 566 790 632 Q740 606 690 632Z" fill="#48BEB4" stroke={LINE} strokeWidth={5} /><path d="M684 866 q14 -18 28 0 t28 0 t28 0 t28 0" stroke={XANH2} strokeWidth={5} fill="none" />
    {[-1, 1].map((k) => <path key={k} d={`M${740 + k * 224} 440 Q${740 + k * 120} 600 ${740 + k * 176} 920 H${740 + k * 224}Z`} fill="#A8DCD0" stroke={LINE} strokeWidth={5} />)}
    <path d="M430 920 H1050 L1066 1250 H414Z" fill="#9A5E38" stroke={LINE} strokeWidth={6} /><rect x={416} y={904} width={648} height={30} fill="#B87A4A" stroke={LINE} strokeWidth={5} /><path d="M470 990 H1010 V1190 H470Z" fill="none" stroke="#6E3E20" strokeWidth={8} /><path d="M560 1090 q30 -40 60 0 t60 0 t60 0 t60 0 t60 0" stroke="#E8C25A" strokeWidth={8} fill="none" />
    <g transform="translate(740 868) scale(1.7)"><Bat /><g fill="none" stroke="#FFF" strokeWidth={2.4}><ellipse cy={-8} rx={5 + t * 26} ry={1.6 + t * 6} opacity={1 - t} /></g></g><Quang x={740} y={840} r={170} k={0.7} c="#9FF0F4" />
    <path d="M596 904 Q590 846 606 842 H664 Q680 846 674 904Z" fill="#E8EEF0" stroke={LINE} strokeWidth={5} />{[-16, 0, 16].map((d) => <path key={d} d={`M${635 + d} 842 L${635 + d * 1.6} 768`} stroke="#A8482E" strokeWidth={5} />)}<Khoi x={635} y={770} h={420} k={0.28} />
    <g transform="translate(880 904)"><path d="M-22 0 L-28 -66 H28 L22 0Z" fill="#3E7A8A" stroke={LINE} strokeWidth={4} />{[-36, -10, 16, 40].map((d, i) => <g key={d}><path d={`M0 -60 L${d} ${-130 - (i % 2) * 24}`} stroke="#4E8A3E" strokeWidth={5} /><circle cx={d} cy={-136 - (i % 2) * 24} r={19} fill="#FFF" stroke={LINE} strokeWidth={4} /><circle cx={d} cy={-136 - (i % 2) * 24} r={7} fill="#F0C850" /></g>)}</g><Nen x={500} y={904} h={70} c="#D8402E" /><Nen x={980} y={904} h={70} c="#D8402E" i={3} />
    {[404, 1066].map((x) => <rect key={x} x={x - 20} y={110} width={40} height={1190} fill="#8A5A38" stroke={LINE} strokeWidth={5} />)}
    <Gach y={1290} a="#B8745A" />
    <path d="M44 1300 L366 1300 L560 1560 L160 1560Z" fill="#FFF6D0" opacity={0.3} />
    {has("nuoc") && <g transform="translate(540 1610)"><ellipse cy={110} rx={300} ry={40} fill="#000" opacity={0.16} /><path d="M-260 0 H260 L292 36 H-292Z" fill="#A8703E" stroke={LINE} strokeWidth={6} /><path d="M-230 36 V120 M230 36 V120" stroke={LINE} strokeWidth={20} /><path d="M-46 -50 Q-54 0 0 2 Q54 0 46 -50 Q0 -66 -46 -50Z" fill="#4E7A6A" stroke={LINE} strokeWidth={5} />{[-150, -100, 110, 164].map((x) => <path key={x} d={`M${x - 18} -32 H${x + 18} L${x + 13} 2 H${x - 13}Z`} fill="#F4F6F2" stroke={LINE} strokeWidth={4} />)}</g>}
  </g>;
};

/** TRỤ SỞ CÔNG AN XÃ */
export const CongAn: React.FC = () => {
  const f = useCurrentFrame();
  return <g><Troi a="#CFE0DC" b="#EAF0E4" h={1280} /><rect y={900} width={W} height={380} fill="#7FA890" /><path d="M0 900 H1080" stroke={LINE} strokeWidth={5} />
    <rect x={270} y={190} width={540} height={100} rx={6} fill="#C8281E" stroke={LINE} strokeWidth={6} /><text x={540} y={258} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill="#FFE04A">CÔNG AN XÃ</text>
    <rect x={70} y={380} width={260} height={360} fill="#A8D8EC" stroke={LINE} strokeWidth={8} /><path d="M200 380 V740 M70 560 H330" stroke={LINE} strokeWidth={8} /><path d="M78 700 Q140 600 194 680 Q260 560 322 680 V734 H78Z" fill="#7FAE72" opacity={0.8} />
    <g transform="translate(910 420)"><circle r={74} fill="#FFF" stroke={LINE} strokeWidth={7} /><path d="M0 0 V-44 M0 0 L30 16" stroke={LINE} strokeWidth={8} strokeLinecap="round" /><path d="M0 0 V-56" stroke="#C8281E" strokeWidth={4} transform={`rotate(${f * 6})`} /></g>
    <g><rect x={800} y={600} width={240} height={680} fill="#7A8A94" stroke={LINE} strokeWidth={6} />{[0, 1, 2].map((i) => <g key={i}><rect x={822} y={624 + i * 214} width={196} height={190} fill="#94A4AE" stroke={LINE} strokeWidth={5} /><rect x={890} y={700 + i * 214} width={60} height={16} rx={6} fill={LINE} /></g>)}</g>
    <rect x={420} y={420} width={300} height={220} fill="#FBF7E8" stroke={LINE} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M446 ${466 + i * 36} H${690 - (i % 3) * 40}`} stroke="#8A8A90" strokeWidth={6} />)}
    <Gach y={1280} a="#C0B4A0" />
    <Nguoi look={{ hair: "short", hairColor: "#1C181E", shirt: "#4E7A4A", pants: "#3E6A3E", skin: "#D6A680", vv: "congAn" }} x={710} y={1500} size={680} p="sit" seed={6} />
    <Nguoi look={{ ...LK.khai }} x={290} y={1500} size={680} p="sit" e="sad" seed={2} />
    <g transform="translate(540 1440)"><path d="M-430 0 H430 L480 60 H-480Z" fill="#A8703E" stroke={LINE} strokeWidth={7} /><path d="M-470 60 H470 V330 H-470Z" fill="#8A5630" stroke={LINE} strokeWidth={7} /><path d="M-430 96 H430 V300 H-430Z" fill="none" stroke="#5E3818" strokeWidth={7} />
      <g transform="translate(-60 6)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 14 - 20} ${-i * 26}) rotate(${i * 4 - 4})`}><rect x={-90} y={-30} width={180} height={46} rx={4} fill="#F2E2B8" stroke={LINE} strokeWidth={5} /><rect x={-22} y={-30} width={44} height={46} fill="#7CC6D8" stroke={LINE} strokeWidth={3} /></g>)}</g>
      <g transform="translate(240 20)"><path d="M-90 -20 H70 L96 20 H-80Z" fill="#FFF" stroke={LINE} strokeWidth={5} /><path d="M-64 -8 H50 M-60 4 H60" stroke="#3E6EC0" strokeWidth={4} /></g></g>
    <Oi k={0.25} /></g>;
};
export { H };
