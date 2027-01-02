import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp, FONT, Quang, r01, useHas } from "../SceneryVotVong";
import { Cay, Gach, H, KHACH, LINE, LK, May, Nen, Nguoi, NuiDa, Oi, Troi, W, XeMay } from "./ThanhCoChung";
import { CanhLa, XANH, XANH2, XANH3 } from "./ThanhCoDo";

/* Ngoài trời tập "Thánh cô mười hai tuổi": vùng Hữu Lũng, Lạng Sơn, núi đá vôi. Đền, thị trấn, trường đều là dựng. */

const CoNgu: React.FC<{ x: number; y: number; h?: number; s?: number }> = ({ x, y, h = 420, s = 1 }) => { const f = useCurrentFrame(), w = Math.sin(f / 9 + x) * 10; return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-6} y={-h} width={12} height={h} fill="#8A5A34" stroke={LINE} strokeWidth={4} />{["#2E8A6A", "#F0C040", "#D8382E"].map((c, i) => <path key={c} d={`M6 ${-h + 8 + i * 16} Q${70 - i * 12} ${-h + 4 + i * 16 + w} ${140 - i * 24} ${-h + 20 + i * 14 + w} V${-h + 128 - i * 16 + w} Q${70 - i * 10} ${-h + 126 - i * 14} 6 ${-h + 130 - i * 14}Z`} fill={c} stroke={LINE} strokeWidth={4} />)}</g>; };
/** suối chảy bên sân đền */
const Suoi: React.FC<{ d: string; a?: string }> = ({ d, a = "#7FD0DC" }) => <g><path d={d} fill={a} stroke={LINE} strokeWidth={5} /></g>;

/** SÂN ĐỀN SUỐI LÂN (dựng): mái đền nhỏ có hiên, cột gỗ, suối đá bên phải */
export const SanDen: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), tiec = has("tiec");
  return (
    <g transform={has("gan") ? "translate(-300 -700) scale(1.55)" : undefined}>
      <Troi a="#7CC8E8" b="#F2F4DC" h={1200} /><May x={160} y={250} s={1.1} /><May x={780} y={180} s={0.9} /><NuiDa y={960} />
      <rect y={960} width={W} height={400} fill="#7FB062" />
      <Cay x={960} y={1230} s={1.15} a="#6AAA50" />
      {/* đền: mái ngói cong, hiên có cột */}
      <path d="M30 640 Q90 610 130 520 H730 Q770 610 840 640 L812 690 H58Z" fill="#8E4A38" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />{[560, 596, 632, 664].map((y, i) => <path key={y} d={`M${112 - i * 20} ${y} H${750 + i * 22}`} stroke={LINE} strokeWidth={4} opacity={0.4} />)}<path d="M130 520 Q110 480 84 476 M730 520 Q752 480 780 476" stroke="#8E4A38" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M150 512 H712" stroke="#E8C25A" strokeWidth={12} />
      <rect x={96} y={690} width={680} height={520} fill="#E8DCC0" stroke={LINE} strokeWidth={6} />
      <rect x={302} y={780} width={268} height={430} fill="#3A2A2A" stroke={LINE} strokeWidth={6} /><path d="M340 1210 V1060 H532 V1210Z" fill="#A83A3A" stroke={LINE} strokeWidth={4} /><path d="M380 1060 V900 Q436 860 492 900 V1060Z" fill={XANH} stroke={LINE} strokeWidth={4} /><Nen x={360} y={1060} h={34} c="#D8402E" /><Nen x={512} y={1060} h={34} c="#D8402E" i={3} /><Quang x={436} y={1000} r={190} k={0.7} />
      {[[190, 860], [676, 860]].map(([x, y]) => <g key={x}><rect x={x - 52} y={y} width={104} height={170} fill="#8A5A34" stroke={LINE} strokeWidth={5} />{[-26, 0, 26].map((d) => <path key={d} d={`M${x + d} ${y} v170`} stroke="#4A2E1C" strokeWidth={6} />)}</g>)}
      <rect x={286} y={704} width={300} height={66} rx={6} fill="#1F6E74" stroke="#E8C25A" strokeWidth={6} /><text x={436} y={750} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={35} fill="#FFF0B0" textLength={256}>ĐỀN SUỐI LÂN</text>
      {[88, 250, 622, 784].map((x) => <g key={x}><rect x={x - 17} y={680} width={34} height={560} fill="#9A5E34" stroke={LINE} strokeWidth={5} /><rect x={x - 28} y={1216} width={56} height={34} fill="#A8A8A0" stroke={LINE} strokeWidth={5} /></g>)}
      <path d="M40 1236 H836 L870 1296 H8Z" fill="#C8B8A0" stroke={LINE} strokeWidth={5} /><path d="M8 1296 H870 V1322 H8Z" fill="#A89880" stroke={LINE} strokeWidth={4} />
      <path d="M0 1322 H1080 V1920 H0Z" fill="#D2A882" />{[1360, 1420, 1500, 1610, 1760].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.22} />)}{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${430 + (i - 5) * 120} 1322 L${430 + (i - 5) * 230} 1920`} stroke={LINE} strokeWidth={3} opacity={0.18} />)}
      {/* suối đá bên phải */}
      <Suoi d="M900 1210 Q960 1330 900 1440 Q860 1560 960 1680 Q1010 1780 990 1920 H1090 V1210Z" />{[0, 1, 2, 3].map((i) => { const t = ((f * 3 + i * 170) % 680); return <path key={i} d={`M${960 + Math.sin(t / 60) * 20} ${1230 + t} q20 -12 40 0 t40 0`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />; })}{[[900, 1300, 44], [880, 1470, 56], [930, 1640, 50], [960, 1800, 60]].map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y + r * 0.4} Q${x - r * 0.7} ${y - r * 0.7} ${x + r * 0.2} ${y - r * 0.6} Q${x + r} ${y - r * 0.3} ${x + r} ${y + r * 0.4}Z`} fill="#A8B0AA" stroke={LINE} strokeWidth={5} />)}
      {tiec && <><CoNgu x={48} y={1330} h={560} /><CoNgu x={850} y={1330} h={520} s={0.9} /><path d={`M88 646 ${[1, 2, 3, 4, 5, 6].map((i) => `Q${88 + i * 116 - 58} ${676 + Math.sin(f / 16 + i) * 4} ${88 + i * 116} 646`).join(" ")}`} stroke="#E8C25A" strokeWidth={5} fill="none" />{[1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${88 + i * 116} 648)`}><path d={`M-18 0 H18 L${Math.sin(f / 12 + i) * 5} 46Z`} fill={["#D8382E", "#F0C040", "#2E8A6A", "#E88AA8", "#3E7AC0"][i - 1]} stroke={LINE} strokeWidth={3.5} /></g>)}</>}
      {has("trongHau") && <Nguoi look={{ ...LK.dang, shirt: XANH, robe: XANH, headwear: "khanVan", hatColor: XANH3, hauDong: true, belt: XANH3, thread: "#F2E6B8", prop: "fan" }} x={436} y={1220} size={300} p="dance" back seed={3} />}
    </g>
  );
};

/** MẶT PHỐ TRƯỚC ĐIỆN THẦY BẢO: nhà ống, biển hộp đèn */
export const Pho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem"), dong = has("dong"), sang = has("sang"), e = has("e");
  const bien = !e;
  return (
    <g>
      <Troi a={dem ? "#0E1634" : sang ? "#A8C4DC" : "#7CC0E6"} b={dem ? "#3A3A6A" : sang ? "#F8E4CC" : "#F6F0D4"} h={1300} />{!dem && <May x={760} y={200} />}{dem && Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={r01(i) * 1080} cy={r01(i, 2) * 360} r={2 + r01(i, 3) * 3} fill="#FFF" opacity={0.4 + 0.4 * Math.sin(f / 14 + i)} />)}
      <NuiDa y={860} a={dem ? "#1C2440" : "#A0BCB8"} b={dem ? "#182036" : "#86A89A"} c={dem ? "#141C2C" : "#6E9478"} />
      {/* nhà hai bên */}
      <g><rect x={-20} y={620} width={230} height={680} fill={dem ? "#4A4258" : "#E8C8A0"} stroke={LINE} strokeWidth={6} /><rect x={20} y={700} width={140} height={130} fill={dem ? "#FFD27A" : "#A8D0E0"} stroke={LINE} strokeWidth={5} /><path d="M90 700 v130 M20 765 h140" stroke={LINE} strokeWidth={5} /><path d="M-20 920 H226 L250 990 H-20Z" fill="#3E8A6A" stroke={LINE} strokeWidth={5} /><rect x={10} y={990} width={180} height={310} fill={dem ? "#2A2438" : "#8A9AA4"} stroke={LINE} strokeWidth={5} />{[1030, 1070, 1110, 1150, 1190, 1230, 1270].map((y) => <path key={y} d={`M10 ${y} h180`} stroke={LINE} strokeWidth={3} opacity={0.5} />)}</g>
      <g><rect x={890} y={560} width={220} height={740} fill={dem ? "#3E4A5E" : "#B8D0C0"} stroke={LINE} strokeWidth={6} /><rect x={930} y={640} width={130} height={150} fill={dem ? "#2A3248" : "#E8F2F4"} stroke={LINE} strokeWidth={5} /><rect x={920} y={960} width={160} height={340} fill={dem ? "#FFCB70" : "#7A5A44"} stroke={LINE} strokeWidth={5} /><path d="M876 900 H1100 V960 H858Z" fill="#D86A4A" stroke={LINE} strokeWidth={5} /></g>
      {/* điện: nhà ống ba tầng, tầng trệt làm điện */}
      <rect x={206} y={330} width={688} height={970} fill={dem ? "#5E4A78" : "#C8B4D8"} stroke={LINE} strokeWidth={7} /><path d="M186 330 Q250 316 290 250 H810 Q850 316 914 330 L900 366 H200Z" fill={dem ? "#7A3E34" : "#B85A44"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
      {[300, 600].map((x) => <g key={x}><rect x={x} y={420} width={200} height={170} fill={dem ? "#8FD0E8" : "#A8D8E8"} stroke={LINE} strokeWidth={6} /><path d={`M${x + 100} 420 v170`} stroke={LINE} strokeWidth={5} /></g>)}<path d="M236 620 H864 M236 660 H864" stroke="#E8C25A" strokeWidth={9} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${246 + i * 41} 600 v66`} stroke="#E8C25A" strokeWidth={6} />)}
      {bien ? <g><rect x={226} y={690} width={648} height={170} rx={12} fill={dem ? "#1E6A9A" : "#2A7EA8"} stroke="#F0D070" strokeWidth={9} /><text x={550} y={764} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill="#FFF3B8" textLength={580}>THÁNH CÔ SUỐI LÂN</text><text x={550} y={830} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#FFF">xem một lượt 500.000 đ</text>{dem && <Quang x={550} y={776} r={560} k={0.7} c="#6FC0FF" />}</g>
        : <g><rect x={300} y={710} width={500} height={120} rx={8} fill="#7A2A5A" stroke="#D8B24A" strokeWidth={7} /><text x={550} y={786} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill="#F6E0A0" textLength={420}>ĐIỆN THẦY BẢO</text></g>}
      <rect x={330} y={900} width={440} height={400} fill={dem ? "#FFD890" : has("dongCua") ? "#6A7480" : "#3A2A44"} stroke={LINE} strokeWidth={7} />
      {has("dongCua") ? <g>{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M330 ${930 + i * 34} h440`} stroke={LINE} strokeWidth={5} opacity={0.6} />)}<g transform="translate(550 1090) rotate(-4)"><rect x={-150} y={-60} width={300} height={120} fill="#FBF7E8" stroke={LINE} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#C8281E">ĐÓNG CỬA</text></g></g>
        : <g><path d="M430 1300 V1130 H670 V1300Z" fill="#B83A4A" stroke={LINE} strokeWidth={4} /><path d="M470 1130 V990 Q550 940 630 990 V1130Z" fill={dem ? "#59C8D0" : "#4FA0A8"} stroke={LINE} strokeWidth={4} /><Nen x={450} y={1130} h={34} /><Nen x={650} y={1130} h={34} i={2} />{e && <path d="M340 930 q60 20 90 70 M340 950 q30 10 50 50 M344 1000 q14 -30 70 -64" stroke="#D8D4E0" strokeWidth={3} fill="none" />}</g>}
      {!has("dongCua") && [-1, 1].map((k) => <path key={k} d={`M${550 + k * 220} 900 L${550 + k * 300} 930 V1330 L${550 + k * 220} 1300Z`} fill="#7A4A8A" stroke={LINE} strokeWidth={5} />)}
      {!e && !has("dongCua") && [262, 838].map((x) => <g key={x} transform={`translate(${x} 920)`}><path d="M0 -40 V0" stroke={LINE} strokeWidth={5} /><ellipse cy={40} rx={34} ry={42} fill="#E85040" stroke={LINE} strokeWidth={5} /><path d="M-10 82 v30 M0 82 v34 M10 82 v30" stroke="#F0C040" strokeWidth={5} />{dem && <Quang x={0} y={40} r={170} />}</g>)}
      <Gach y={1300} a={dem ? "#3E3A50" : "#C4B4A4"} v={550} o={0.2} /><path d="M0 1560 H1080 V1920 H0Z" fill={dem ? "#2A2A38" : "#8A8A92"} /><path d="M0 1560 H1080" stroke={dem ? "#6A6A78" : "#D8D4CC"} strokeWidth={22} />{[40, 330, 620, 910].map((x) => <rect key={x} x={x} y={1790} width={150} height={16} fill="#F4F0E0" opacity={0.7} />)}
      {dong && <g><XeMay x={130} y={1420} c="#3E7AC0" /><XeMay x={960} y={1420} c="#D8A030" flip /><XeMay x={110} y={1520} c="#C8382A" />{[[350, 1390, 0], [450, 1400, 3], [560, 1400, 4], [660, 1390, 7]].map(([x, y, i]) => <Nguoi key={i} look={KHACH[i]} x={x} y={y} size={400} back={i !== 3} seed={i} e="sad" />)}<Nguoi look={{ ...KHACH[2], beCon: "#F0C050" }} x={770} y={1440} size={430} p="hug" seed={8} e="sad" /></g>}
      {e && <g><Nguoi look={LK.bao} x={550} y={1420} size={520} p="sit" e="sad" seed={3} /><path d={`M${860 - ((f * 1.6) % 700)} 1480 q20 -16 40 0 t40 4`} stroke="#A8844A" strokeWidth={7} fill="none" strokeLinecap="round" /></g>}
      {sang && <path d="M0 1300 H1080 V1920 H0Z" fill="#FFE8C0" opacity={0.18} />}
      {dem && <Oi k={0.45} />}
    </g>
  );
};

/** SÂN NHÀ MY: nhà cấp bốn mái ngói, cổng tre, chuồng lợn bỏ không */
export const SanNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem"), chieu = has("chieu");
  return (
    <g>
      <Troi a={dem ? "#101A38" : chieu ? "#F0B080" : "#8CCCE8"} b={dem ? "#3A4470" : chieu ? "#FBE8C0" : "#F4F2D8"} h={1200} />{dem ? <><circle cx={850} cy={260} r={64} fill="#F8F0CC" /><circle cx={878} cy={246} r={56} fill="#18224A" />{Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={r01(i, 5) * 1080} cy={r01(i, 6) * 480} r={3} fill="#FFF" opacity={0.4 + 0.4 * Math.sin(f / 13 + i)} />)}</> : <May x={300} y={230} />}
      <NuiDa y={900} a={dem ? "#222C4C" : "#9CBCB2"} b={dem ? "#1C2640" : "#7EA48E"} c={dem ? "#18223A" : "#5E8A62"} />
      <rect y={900} width={W} height={440} fill={dem ? "#1E3230" : "#84AE62"} />
      {[[1000, 1130, 1], [1060, 1160, 0.9]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>{[-70, -35, 0, 35, 70].map((a) => <path key={a} d={`M0 0 Q${a} -200 ${a * 2.2} ${-230 + Math.abs(a)}`} stroke={dem ? "#2A4A38" : "#5E9A40"} strokeWidth={34} fill="none" strokeLinecap="round" />)}</g>)}
      <rect x={90} y={780} width={760} height={480} fill={dem ? "#6A6250" : "#EADDB8"} stroke={LINE} strokeWidth={6} /><path d="M36 800 L150 560 H790 L904 800Z" fill={dem ? "#5A3630" : "#B0603E"} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />{[610, 660, 710, 760].map((y, i) => <path key={y} d={`M${126 - i * 24} ${y} H${814 + i * 24}`} stroke={LINE} strokeWidth={4} opacity={0.35} />)}
      <rect x={390} y={880} width={170} height={380} fill={dem ? "#FFCF7A" : "#5A3E30"} stroke={LINE} strokeWidth={6} />
      <rect x={150} y={900} width={170} height={170} fill={dem ? "#FFD88A" : "#8FB8C4"} stroke={LINE} strokeWidth={6} />{[190, 235, 280].map((x) => <path key={x} d={`M${x} 900 v170`} stroke="#6A4A30" strokeWidth={8} />)}
      <rect x={630} y={900} width={170} height={170} fill={dem ? "#5A5A60" : "#E88A98"} stroke={LINE} strokeWidth={6} opacity={0.95} /><path d="M640 900 q20 80 0 170 M700 900 q20 80 0 170 M760 900 q20 80 0 170" stroke="#B85A6A" strokeWidth={6} fill="none" />
      {dem && <><Quang x={235} y={990} r={330} /><Quang x={475} y={1080} r={360} /></>}
      {has("nghe") && <g><svg x={150} y={900} width={170} height={170} viewBox="0 0 170 170" overflow="hidden"><rect width={170} height={170} fill="#FFE2A0" /><Nguoi look={{ ...LK.khai }} x={116} y={226} size={270} e="happy" p="idle" seed={2} /><Nguoi look={LK.my} x={48} y={222} size={250} e="happy" talk p="wave" seed={1} /></svg><path d="M150 900 h170 v170 h-170Z M190 900 v170 M280 900 v170" fill="none" stroke="#6A4A30" strokeWidth={8} /></g>}
      <path d="M60 1240 H880 L910 1290 H30Z" fill={dem ? "#5A5054" : "#C8BCA8"} stroke={LINE} strokeWidth={5} />
      <rect y={1290} width={W} height={630} fill={dem ? "#3E3438" : chieu ? "#D8A070" : "#D8B688"} />{Array.from({ length: 34 }).map((_, i) => <ellipse key={i} cx={r01(i, 7) * 1080} cy={1310 + r01(i, 8) * 590} rx={10 + r01(i, 9) * 20} ry={5} fill="#000" opacity={0.08} />)}
      {/* dây phơi: áo trắng học sinh */}
      <path d="M700 1000 Q860 1050 1060 960" stroke={LINE} strokeWidth={4} fill="none" /><g transform={`translate(880 1026) rotate(${Math.sin(f / 15) * 4})`}><path d="M-50 0 H50 L84 50 L56 66 L46 50 V134 H-46 V50 L-56 66 L-84 50Z" fill="#FFF" stroke={LINE} strokeWidth={4} strokeLinejoin="round" /><path d="M-14 0 L0 30 L14 0" fill="none" stroke={LINE} strokeWidth={3} /></g>
      {/* xe đạp cũ, chum nước */}
      <g transform="translate(960 1380)"><path d="M-54 -8 Q-70 -120 -40 -140 H40 Q70 -120 54 -8 Q0 14 -54 -8Z" fill="#8A5A40" stroke={LINE} strokeWidth={5} /><ellipse cy={-140} rx={42} ry={12} fill="#4A9AB0" stroke={LINE} strokeWidth={5} /></g>
      {has("cong") && <g>{[70, 1010].map((x) => <rect key={x} x={x - 34} y={1000} width={68} height={640} fill="#C8A882" stroke={LINE} strokeWidth={6} />)}<g><path d="M104 1130 H500 V1600 H104Z M580 1130 H976 V1600 H580Z" fill="none" stroke="#8A6A3A" strokeWidth={20} />{Array.from({ length: 7 }).map((_, i) => <g key={i}><path d={`M${150 + i * 54} 1130 v470`} stroke="#B89A50" strokeWidth={17} /><path d={`M${626 + i * 54} 1130 v470`} stroke="#B89A50" strokeWidth={17} /></g>)}</g></g>}
      {has("ongBo") && <g><path d={`M330 1330 Q540 ${1352 + Math.sin(f / 5) * 6} 752 1330`} stroke="#F4F0E0" strokeWidth={6} fill="none" /></g>}
      {has("dem") && <Oi k={0.5} />}
    </g>
  );
};

/** CHUỒNG LỢN TRỐNG sau dịch: vôi bột, máng lật, biển cấm */
export const Chuong: React.FC = () => {
  const f = useCurrentFrame();
  return <g><Troi a="#A8B0B0" b="#DCD8C8" h={1200} /><NuiDa y={760} a="#A8B4B0" b="#94A49C" c="#7E9080" />
    <path d="M0 420 L1080 300 V430 L0 540Z" fill="#8A8E94" stroke={LINE} strokeWidth={6} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 80 + 20} ${418 - i * 9} v116`} stroke={LINE} strokeWidth={3} opacity={0.4} />)}
    {[60, 540, 1020].map((x) => <rect key={x} x={x - 22} y={470 - x * 0.1} width={44} height={900} fill="#9A8A78" stroke={LINE} strokeWidth={5} />)}
    <rect y={1330} width={W} height={590} fill="#B0A08E" /><rect y={1100} width={W} height={250} fill="#C0B0A0" stroke={LINE} strokeWidth={6} />{[0, 1, 2].map((r) => Array.from({ length: 9 }).map((_, c) => <rect key={`${r}${c}`} x={c * 134 - (r % 2) * 66} y={1106 + r * 80} width={128} height={74} fill="none" stroke="#8A7A6A" strokeWidth={4} />))}
    <g transform="translate(300 1220)"><rect x={-130} y={-150} width={260} height={280} fill="#8A6A4A" stroke={LINE} strokeWidth={6} />{[-70, 0, 70].map((x) => <path key={x} d={`M${x} -146 v270`} stroke={LINE} strokeWidth={5} />)}<path d="M-120 -120 L120 100" stroke="#6A4A30" strokeWidth={16} /></g>
    <g transform="translate(760 1190) rotate(4)"><rect x={-170} y={-120} width={340} height={210} rx={8} fill="#F6E04A" stroke={LINE} strokeWidth={7} /><text y={-34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill="#C8281E">Ổ DỊCH LỢN</text><text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#2A2228">cấm ra vào</text></g>
    {Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={1380 + r01(i, 4) * 500} rx={40 + r01(i, 5) * 80} ry={12 + r01(i, 6) * 12} fill="#F8F6F0" opacity={0.75} />)}
    <g transform="translate(860 1640) rotate(172)"><path d="M-150 -40 H150 L120 40 H-120Z" fill="#7A6A5E" stroke={LINE} strokeWidth={7} /></g>
    {[0, 1, 2].map((i) => { const t = f / 14 + i * 2; return <g key={i} transform={`translate(${520 + Math.sin(t) * 150 + i * 60} ${980 + Math.cos(t * 1.7) * 60})`}><ellipse rx={7} ry={5} fill={LINE} /><path d="M-3 -4 l-7 -8 M3 -4 l7 -8" stroke="#6A6A70" strokeWidth={3} /></g>; })}
    <Oi k={0.4} /></g>;
};

/** CỔNG TRƯỜNG */
export const Truong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), chieu = has("chieu");
  return <g><Troi a={chieu ? "#F0A878" : "#86CCEC"} b={chieu ? "#FBE6BC" : "#FAF4D4"} h={1200} /><May x={200} y={210} /><May x={820} y={300} s={0.8} /><NuiDa y={820} />
    <rect y={820} width={W} height={600} fill="#8AB868" />
    <rect x={150} y={640} width={780} height={420} fill="#F6E2A0" stroke={LINE} strokeWidth={6} /><path d="M120 650 L170 560 H910 L960 650Z" fill="#C05A40" stroke={LINE} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={190 + i * 146} y={700} width={110} height={120} fill="#A8D8E8" stroke={LINE} strokeWidth={5} /><path d={`M${245 + i * 146} 700 v120`} stroke={LINE} strokeWidth={4} /><rect x={190 + i * 146} y={880} width={110} height={180} fill={i % 2 ? "#5A8AA8" : "#A8D8E8"} stroke={LINE} strokeWidth={5} /></g>)}
    <path d="M540 1060 V470" stroke="#C8C8C8" strokeWidth={9} /><path d={`M544 474 Q600 ${466 + Math.sin(f / 8) * 8} 660 ${480 + Math.sin(f / 8 + 1) * 8} V${560 + Math.sin(f / 8 + 1) * 8} Q600 ${548 + Math.sin(f / 8) * 8} 544 556Z`} fill="#D8281E" stroke={LINE} strokeWidth={4} /><path d="M602 492 l7 16 l17 2 l-13 11 l4 17 l-15 -9 l-15 9 l4 -17 l-13 -11 l17 -2Z" fill="#FFE04A" />
    <Cay x={70} y={1180} s={0.95} /><g transform="translate(1000 1180)"><path d="M-16 0 V-260 H16 V0Z" fill="#7A5434" stroke={LINE} strokeWidth={5} /><circle cy={-330} r={120} fill="#5E9A48" stroke={LINE} strokeWidth={5} />{Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (20 + (i % 4) * 26)} cy={-330 + Math.sin(i * 2.4) * (20 + (i % 4) * 24)} r={13} fill="#E8382E" />)}</g>
    <path d="M430 1060 H650 L820 1420 H260Z" fill="#D8C4A0" />
    {[190, 890].map((x) => <g key={x}><rect x={x - 46} y={900} width={92} height={500} fill="#E8A060" stroke={LINE} strokeWidth={6} /><path d={`M${x - 60} 900 H${x + 60} L${x} 850Z`} fill="#C05A40" stroke={LINE} strokeWidth={6} /></g>)}
    <path d="M144 760 H936 V872 H144Z" fill="#2E66B0" stroke={LINE} strokeWidth={7} /><path d="M190 872 V900 M890 872 V900" stroke={LINE} strokeWidth={30} /><text x={540} y={834} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill="#FFF" textLength={680}>TRƯỜNG THCS SUỐI ĐÁ</text>
    {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 304} 0) scale(${k} 1)`}>{[0, 34, 68, 102].map((x) => <path key={x} d={`M${-x} ${960 + x * 0.3} V${1390 + x * 0.3}`} stroke="#3E7AA8" strokeWidth={11} />)}<path d="M0 990 L-110 1024 M0 1360 L-110 1394" stroke="#3E7AA8" strokeWidth={13} /></g>)}
    <rect y={1400} width={W} height={520} fill="#C8B494" />{Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={r01(i, 11) * 1080} cy={1420 + r01(i, 12) * 480} rx={9 + r01(i, 13) * 15} ry={5} fill={i % 5 ? "#A8906E" : "#E8604A"} opacity={0.5} />)}
    {has("xeDap") && <g transform="translate(150 1640) scale(1.5)">{[-70, 74].map((a) => <g key={a}><circle cx={a} cy={-46} r={46} fill="none" stroke={LINE} strokeWidth={8} /><circle cx={a} cy={-46} r={46} fill="none" stroke="#8A8A92" strokeWidth={3} />{[0, 60, 120].map((r) => <path key={r} d={`M${a} -92 V0`} stroke="#8A8A92" strokeWidth={1.8} transform={`rotate(${r} ${a} -46)`} />)}</g>)}<path d="M-70 -46 L-24 -120 H46 L4 -50 H-70 M-24 -120 L4 -50 M46 -120 L74 -46 M46 -120 L38 -152 H64" fill="none" stroke={LINE} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" /><path d="M-70 -46 L-24 -120 H46 L4 -50 H-70 M-24 -120 L4 -50 M46 -120 L74 -46 M46 -120 L38 -152 H64" fill="none" stroke="#3E8A7A" strokeWidth={7} strokeLinejoin="round" /><path d="M-46 -132 H-6" stroke={LINE} strokeWidth={14} strokeLinecap="round" /><path d="M-116 -104 H-40" stroke={LINE} strokeWidth={9} /></g>}
  </g>;
};

/** MỎ ĐÁ: núi bị gọt nham nhở, máy xúc */
export const MoDa: React.FC = () => {
  const f = useCurrentFrame(), a = Math.sin(f / 30) * 6;
  return <g><Troi a="#9CB8C8" b="#EADCC0" h={1300} /><NuiDa y={900} a="#A4B4B0" b="#90A498" c="#8A9A84" />
    <path d="M200 1300 V700 Q260 480 420 430 L470 520 L560 500 L600 640 L720 620 L760 800 L900 790 L940 980 L1080 970 V1300Z" fill="#E4DCCB" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M200 700 Q260 480 420 430 L440 470 Q330 560 320 760 L200 900Z" fill="#6E9A62" stroke={LINE} strokeWidth={5} />{[[470, 520, 480, 900], [600, 640, 590, 1000], [760, 800, 770, 1100], [360, 800, 380, 1200], [930, 980, 940, 1240]].map(([x, y, x2, y2], i) => <path key={i} d={`M${x} ${y} L${x2 - 14} ${(y + y2) / 2} L${x2} ${y2}`} stroke="#B8AC94" strokeWidth={9} fill="none" />)}<path d="M320 900 H1080 M300 1080 H1080" stroke="#C8BCA4" strokeWidth={14} />
    <rect y={1290} width={W} height={630} fill="#CDBB9C" />{Array.from({ length: 26 }).map((_, i) => { const x = r01(i, 21) * 1080, y = 1320 + r01(i, 22) * 560, r = 14 + r01(i, 23) * 34; return <path key={i} d={`M${x - r} ${y} L${x - r * 0.5} ${y - r * 0.8} L${x + r * 0.5} ${y - r * 0.7} L${x + r} ${y}Z`} fill="#EDE6D8" stroke={LINE} strokeWidth={4} />; })}
    <g transform="translate(800 1330) scale(1.15)"><rect x={-130} y={-46} width={250} height={50} rx={25} fill="#3A3640" stroke={LINE} strokeWidth={6} /><path d="M-110 -50 V-150 H-10 L20 -190 H90 V-50Z" fill="#F0A828" stroke={LINE} strokeWidth={6} /><rect x={24} y={-176} width={54} height={62} fill="#BFE4F0" stroke={LINE} strokeWidth={5} /><g transform={`rotate(${a} -90 -130)`}><path d="M-90 -130 L-220 -270 L-320 -130" stroke={LINE} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d="M-90 -130 L-220 -270 L-320 -130" stroke="#F0A828" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d="M-350 -140 H-290 L-280 -70 Q-330 -50 -356 -90Z" fill="#5A5660" stroke={LINE} strokeWidth={6} /></g></g>
    {[0, 1, 2].map((i) => { const t = (f / 80 + i / 3) % 1; return <ellipse key={i} cx={430 + t * 160} cy={1290 - t * 130} rx={60 + t * 120} ry={26 + t * 50} fill="#EFE6D2" opacity={(1 - t) * 0.6} />; })}
  </g>;
};

/** SUỐI SỚM, sương, hai cành lá trôi (cảnh gà gáy) */
export const SuoiSom: React.FC = () => {
  const f = useCurrentFrame(), t = interpolate(f, [0, 190], [0, 1], clamp);
  return <g><Troi a="#54689A" b="#F8D0A8" h={1100} /><circle cx={760} cy={640} r={86} fill="#FFE9B8" /><Quang x={760} y={640} r={460} k={0.8} c="#FFC890" /><NuiDa y={940} a="#8A94B0" b="#66789A" c="#4A6478" />
    <path d="M0 940 Q300 900 540 950 Q800 990 1080 930 V1920 H0Z" fill="#4E7460" />
    <path d="M470 950 Q560 1080 420 1240 Q250 1440 330 1650 Q380 1800 260 1920 H960 Q1000 1700 860 1520 Q720 1320 770 1160 Q800 1040 640 950Z" fill="#9CCFD8" stroke={LINE} strokeWidth={6} /><path d="M520 960 Q600 1080 500 1250 Q360 1460 430 1660 Q470 1800 400 1920 H640 Q700 1700 620 1520 Q540 1340 640 1160 Q680 1040 600 956Z" fill="#CDEBEA" opacity={0.7} />
    {Array.from({ length: 12 }).map((_, i) => { const u = ((f * 1.9 + i * 82) % 960), y = 960 + u, x = 590 + Math.sin(u / 150 + 2.6) * 70 + (r01(i) - 0.5) * (80 + u * 0.36); return <path key={i} d={`M${x - 30} ${y} q15 -10 30 0 t30 0`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.75} strokeLinecap="round" />; })}
    {[[330, 1210, 70], [860, 1190, 80], [240, 1540, 110], [960, 1600, 120], [820, 1390, 60], [200, 1800, 110]].map(([x, y, r], i) => <g key={i}><path d={`M${x - r} ${y + r * 0.35} Q${x - r * 0.8} ${y - r * 0.7} ${x} ${y - r * 0.62} Q${x + r} ${y - r * 0.4} ${x + r} ${y + r * 0.35} Q${x} ${y + r * 0.6} ${x - r} ${y + r * 0.35}Z`} fill={i % 2 ? "#7E8A92" : "#8E9AA0"} stroke={LINE} strokeWidth={6} /><path d={`M${x - r * 0.6} ${y - r * 0.2} q${r * 0.5} ${-r * 0.36} ${r} 0`} stroke="#6EA05A" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" /></g>)}
    {[[0, 0], [70, -96]].map(([dx, dy], i) => <g key={i} transform={`translate(${560 + dx + Math.sin(f / 22 + i * 2) * 22} ${1330 + dy + t * 300}) rotate(${70 + i * 40 + Math.sin(f / 26 + i) * 12})`}><ellipse cx={6} cy={-40} rx={56} ry={104} fill="#FFF" opacity={0.2} /><CanhLa s={1.5} /></g>)}
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((f * (1.1 + i * 0.3) + i * 380) % 1700) - 300} cy={930 + i * 120} rx={380} ry={50} fill="#FFF" opacity={0.28} style={{ filter: "blur(22px)" }} />)}
  </g>;
};
export { XANH2 };
