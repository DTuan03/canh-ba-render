import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp, FONT, Quang, r01, useHas, useUid } from "../SceneryVotVong";
import { Gach, H, Khoi, KHACH, LINE, LK, Nen, Nguoi, Oi, Troi, uid, W } from "./ThanhCoChung";
import { Bat, MiengOng, OngTre, XANH, XANH2, XANH3 } from "./ThanhCoDo";

/* Điện thầy Bảo ở thị trấn (dựng): động đá giả bằng xốp sơn, đèn dây nhấp nháy, voan xanh; ở giữa là cái SẬP.
 * QUY ƯỚC: rèm nhung tím (chỗ bố ngồi) luôn ở BÊN TRÁI khung; gối xếp ở bên trái My; ban Cô Năm có bát nước ở bên phải.
 * Trong động chỉ có áo và khăn, không có mặt Thánh. */

const NHUNG = "#4A2A62", NHUNG2 = "#34194A", NHUNG3 = "#6E4A8A";
/** rèm nhung, mép phải lượn */
export const RemNhung: React.FC<{ x: number; w: number; y?: number; h?: number; he?: number }> = ({ x, w, y = 170, h = 1330, he = 0 }) => {
  const f = useCurrentFrame(), s = Math.sin(f / 28) * 5;
  const n = Math.max(3, Math.round(w / 46));
  return <g><path d={`M${x} ${y} H${x + w} Q${x + w - 16 + s - he} ${y + h * 0.5} ${x + w + s - he * 0.4} ${y + h} H${x}Z`} fill={NHUNG} stroke={LINE} strokeWidth={5} />{Array.from({ length: n }).map((_, i) => { const a = x + ((i + 0.6) * w) / n; return <path key={i} d={`M${a} ${y} Q${a - 14 + s - he * (i / n)} ${y + h * 0.5} ${a + s * 0.6 - he * 0.4 * (i / n)} ${y + h}`} stroke={i % 2 ? NHUNG3 : NHUNG2} strokeWidth={i % 2 ? 7 : 13} fill="none" opacity={0.8} />; })}<path d={`M${x} ${y + h - 22} H${x + w - 4 + s - he * 0.4}`} stroke="#D8B24A" strokeWidth={9} strokeDasharray="16 7" /><rect x={x - 6} y={y - 16} width={w + 22} height={20} rx={8} fill="#8A6A3A" stroke={LINE} strokeWidth={4} /></g>;
};
/** gối xếp đặt trên kỷ thấp; gốc = giữa chân kỷ. cat = bổ đôi thấy ống bên trong */
export const Goi: React.FC<{ x: number; y: number; s?: number; cat?: boolean; ong?: boolean }> = ({ x, y, s = 1, cat, ong = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-92 0 L-84 -66 H84 L92 0 H62 L56 -34 H-56 L-62 0Z" fill="#8E3A24" stroke={LINE} strokeWidth={5} strokeLinejoin="round" /><path d="M-70 -52 H70" stroke="#E8B84A" strokeWidth={5} strokeDasharray="14 8" />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${i % 2 ? 5 : -3} ${-66 - i * 40})`}><rect x={-78 + i * 3} y={-42} width={156 - i * 6} height={42} rx={13} fill={cat ? "#F2E6C4" : i % 2 ? "#E3B23C" : "#F0C95A"} stroke={LINE} strokeWidth={4.5} />{!cat && <><rect x={-78 + i * 3} y={-42} width={24} height={42} rx={11} fill={i % 2 ? "#2E8A6A" : "#C8443A"} stroke={LINE} strokeWidth={4} /><rect x={54 - i * 3} y={-42} width={24} height={42} rx={11} fill={i % 2 ? "#2E8A6A" : "#C8443A"} stroke={LINE} strokeWidth={4} /><path d="M-36 -21 q9 -11 18 0 t18 0 t18 0 t18 0" stroke="#B8801E" strokeWidth={3.4} fill="none" /></>}</g>)}
    {ong && !cat && <MiengOng x={64} y={-250} r={62} s={0.95} />}
  </g>
);
/** dây đèn nhấp nháy theo đường cong */
const DenDay: React.FC<{ pts: number[][]; on: boolean }> = ({ pts, on }) => { const f = useCurrentFrame(); return <g>{pts.map(([x, y], i) => { const k = on ? 0.45 + 0.55 * Math.max(0, Math.sin(f / 9 + i * 1.9)) : 0.35; const c = ["#8FE8FF", "#F6B0FF", "#FFF2A0"][i % 3]; return <g key={i}>{on && <circle cx={x} cy={y} r={24} fill={c} opacity={k * 0.24} />}<circle cx={x} cy={y} r={8} fill={c} opacity={0.4 + k * 0.6} stroke={LINE} strokeWidth={2} /></g>; })}</g>; };

const vom = (r: number, cy: number, n = 17) => Array.from({ length: n }).map((_, i) => { const a = Math.PI * (1 - i / (n - 1)); return [560 + Math.cos(a) * r, cy - Math.sin(a) * r * 1.12]; });

/** động đá giả, áo khăn xanh đặt trên ngai đá */
const Dong: React.FC<{ dem: boolean }> = ({ dem }) => {
  const f = useCurrentFrame(), id = uid("dg", useUid());
  return (
    <g>
      <defs><radialGradient id={id} cx="50%" cy="55%" r="60%"><stop offset="0%" stopColor={dem ? "#59C8D0" : "#9FE0DC"} /><stop offset="60%" stopColor={dem ? "#1E6A80" : "#4FA0A8"} /><stop offset="100%" stopColor={dem ? "#0E3048" : "#2E6E80"} /></radialGradient></defs>
      <path d="M196 1240 V700 Q210 330 560 300 Q910 330 924 700 V1240Z" fill={dem ? "#5A5E72" : "#98A0A6"} stroke={LINE} strokeWidth={6} />
      {[[250, 620, 74], [300, 470, 82], [420, 380, 78], [560, 344, 74], [700, 384, 80], [815, 480, 80], [872, 620, 72], [236, 800, 66], [884, 800, 64], [240, 980, 66], [880, 980, 70]].map(([x, y, r], i) => <g key={i}><path d={`M${x - r} ${y + r * 0.5} Q${x - r * 0.9} ${y - r * 0.8} ${x} ${y - r * 0.9} Q${x + r} ${y - r * 0.7} ${x + r} ${y + r * 0.5} Q${x} ${y + r * 0.9} ${x - r} ${y + r * 0.5}Z`} fill={dem ? ["#6E7288", "#646A80", "#767A8E"][i % 3] : ["#B4BABC", "#A4ACB0", "#C0C4C4"][i % 3]} stroke={LINE} strokeWidth={4} /><path d={`M${x - r * 0.5} ${y - r * 0.4} q${r * 0.5} ${-r * 0.3} ${r * 0.9} 0`} stroke="#FFF" strokeWidth={5} opacity={0.35} fill="none" /></g>)}
      <path d="M318 1240 V740 Q330 500 560 476 Q790 500 802 740 V1240Z" fill={`url(#${id})`} stroke={LINE} strokeWidth={6} />
      {[[370, 640, 70], [440, 540, 96], [520, 492, 60], [610, 494, 88], [690, 548, 74], [752, 650, 90]].map(([x, y, l], i) => <path key={i} d={`M${x - 20} ${y} Q${x} ${y + l * 0.6} ${x + 2} ${y + l} Q${x + 8} ${y + l * 0.5} ${x + 22} ${y}Z`} fill={dem ? "#646A80" : "#B4BABC"} stroke={LINE} strokeWidth={4} />)}
      {/* dòng suối giả bằng vải kim tuyến */}
      <path d={`M720 700 Q${700 + Math.sin(f / 14) * 5} 860 742 980 T716 1236 H784 Q800 1080 782 960 T764 706Z`} fill="#C8F2F6" stroke={LINE} strokeWidth={4} opacity={0.9} />{[0, 1, 2].map((i) => <path key={i} d={`M${734 + i * 12} ${720 + ((f * 5 + i * 160) % 440)} v60`} stroke="#6EC0D8" strokeWidth={5} strokeLinecap="round" />)}
      {/* áo xanh, khăn xanh trên ngai: không có mặt */}
      <path d="M440 1100 V760 Q450 680 560 664 Q670 680 680 760 V1100Z" fill="#7A4A30" stroke={LINE} strokeWidth={5} /><path d="M462 1090 V776 Q470 706 560 692 Q650 706 658 776 V1090Z" fill="#4E2A1C" />
      <path d="M484 1096 L498 842 Q512 804 560 800 Q608 804 622 842 L636 1096Z" fill={XANH} stroke={LINE} strokeWidth={5} /><path d="M498 850 L448 990 L488 1008 L514 920 M622 850 L672 990 L632 1008 L606 920" fill={XANH} stroke={LINE} strokeWidth={5} strokeLinejoin="round" /><path d="M536 804 L560 852 L584 804" fill="none" stroke={XANH2} strokeWidth={8} /><rect x={494} y={944} width={132} height={18} fill={XANH3} stroke={LINE} strokeWidth={3} /><path d="M506 1050 q14 -18 28 0 t28 0 t28 0 t26 0" stroke={XANH2} strokeWidth={5} fill="none" /><path d="M508 796 Q504 730 560 726 Q616 730 612 796 Q560 770 508 796Z" fill="#48BEB4" stroke={LINE} strokeWidth={5} /><circle cx={560} cy={752} r={8} fill="#F6EEC4" stroke={LINE} strokeWidth={3} />
      <DenDay on={dem} pts={vom(300, 760)} /><DenDay on={dem} pts={vom(394, 760, 21)} />
      {dem && <Quang x={560} y={860} r={440} k={0.5} c="#6FE0F0" />}
    </g>
  );
};
/** ban nhỏ thờ Cô Năm ở góc phải: bát nước suối */
const BanNho: React.FC<{ dem: boolean; gon: boolean }> = ({ dem, gon }) => {
  const f = useCurrentFrame(), t = (f % 40) / 40;
  return <g><path d="M880 1130 H1090 V1380 H896Z" fill="#7A3A24" stroke={LINE} strokeWidth={5} /><rect x={866} y={1108} width={230} height={28} fill="#9A5030" stroke={LINE} strokeWidth={5} /><path d="M884 1136 H1090 V1230 Q1040 1262 990 1230 Q940 1262 884 1230Z" fill={XANH} stroke={LINE} strokeWidth={4} /><path d="M890 1212 Q940 1246 990 1214 Q1040 1246 1090 1214" stroke={XANH2} strokeWidth={5} fill="none" />
    <g transform="translate(962 1078) scale(1.35)"><Bat />{gon && <g fill="none" stroke="#FFF"><ellipse cy={-8} rx={6 + t * 26} ry={2 + t * 6} strokeWidth={2.6} opacity={1 - t} /><ellipse cy={-8} rx={6 + ((t + 0.5) % 1) * 26} ry={2 + ((t + 0.5) % 1) * 6} strokeWidth={2.6} opacity={1 - ((t + 0.5) % 1)} /></g>}</g>
    <g transform="translate(1046 1108)"><path d="M-16 0 L-22 -50 H22 L16 0Z" fill="#E8EEF0" stroke={LINE} strokeWidth={4} />{[-26, 0, 24].map((d, i) => <g key={d}><path d={`M0 -46 L${d} ${-100 - (i % 2) * 24}`} stroke="#4E8A3E" strokeWidth={5} /><circle cx={d} cy={-106 - (i % 2) * 24} r={17} fill="#F6F2FF" stroke={LINE} strokeWidth={3.5} /><circle cx={d} cy={-106 - (i % 2) * 24} r={6} fill="#F0C850" /></g>)}</g><Nen x={894} y={1108} h={56} i={4} />{dem && <Quang x={894} y={1020} r={190} />}{gon && <Quang x={962} y={1060} r={170} k={0.8} c="#7FE8F4" />}</g>;
};
/** cái sập: mặt trước có diềm vải che kín gầm */
const Sap: React.FC<{ ho?: boolean }> = ({ ho }) => (
  <g>
    <path d="M250 1236 H870 L960 1322 H172Z" fill="#A8653A" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M276 1246 H846 L918 1312 H214Z" fill="#CFE6DA" stroke={LINE} strokeWidth={4} /><path d="M300 1256 H824 L880 1302 H252Z" fill="none" stroke={XANH} strokeWidth={7} />
    <rect x={166} y={1322} width={800} height={34} fill="#8A4A28" stroke={LINE} strokeWidth={6} /><path d="M190 1340 H942" stroke="#D89A5A" strokeWidth={5} strokeDasharray="30 14" />
    {ho ? <g><rect x={186} y={1356} width={760} height={124} fill="#140C14" /><OngTre p={[[150, 1440], [440, 1440], [440, 1360]]} w={26} /></g> : <path d="M182 1356 H950 V1470 Q900 1500 854 1470 Q806 1500 758 1470 Q710 1500 662 1470 Q614 1500 566 1470 Q518 1500 470 1470 Q422 1500 374 1470 Q326 1500 278 1470 Q230 1500 182 1470Z" fill="#B83A4A" stroke={LINE} strokeWidth={5} />}
    {!ho && <path d="M190 1450 Q230 1480 278 1450 Q326 1480 374 1450 Q422 1480 470 1450 Q518 1480 566 1450 Q614 1480 662 1450 Q710 1480 758 1450 Q806 1480 854 1450 Q900 1480 944 1450" stroke="#F2C85A" strokeWidth={7} fill="none" />}
    {[178, 910].map((x) => <path key={x} d={`M${x} 1356 h44 q10 70 -4 130 h-34 q-16 -60 -6 -130Z`} fill="#8A4A28" stroke={LINE} strokeWidth={5} />)}
  </g>
);
/** khách quỳ quay lưng ở mép dưới; bà khách nón lá ở hàng cuối bên phải */
const KhachLung: React.FC<{ cui: boolean; nua: boolean }> = ({ cui, nua }) => <g>{[[110, 1720, 0], [330, 1690, 1], [560, 1700, 2], [780, 1690, 3], [200, 1880, 4], [450, 1890, 5], [690, 1880, 6]].slice(0, nua ? 3 : 7).map(([x, y, i]) => <Nguoi key={i} look={KHACH[i]} x={x} y={y + (cui ? 50 : 0)} size={430} p={cui ? "bow" : "kneel"} back seed={i + 2} />)}{!nua && <Nguoi look={LK.khach} x={960} y={1890} size={450} p="kneel" back seed={11} />}</g>;

export const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), f = useCurrentFrame();
  const goc = has("goc1") ? "translate(-150 -900) scale(1.62)" : has("goc2") ? "translate(-660 -900) scale(1.66)" : undefined;
  return (
    <g transform={goc}>
      <Troi a={dem ? "#1E1838" : "#C9BEDA"} b={dem ? "#3A2E5A" : "#E4DCE8"} h={1400} />
      {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 90} 130 V1240`} stroke={dem ? "#140E28" : "#A89AC0"} strokeWidth={5} opacity={0.6} />)}
      <Dong dem={dem} />
      {/* trần, đèn, biển */}
      <path d="M0 0 H1080 V128 H0Z" fill={dem ? "#241A3A" : "#8A7AA8"} stroke={LINE} strokeWidth={5} /><path d={`M0 128 ${Array.from({ length: 12 }).map((_, i) => `Q${45 + i * 90} ${206 + Math.sin(f / 20 + i) * 5} ${90 + i * 90} 128`).join(" ")}Z`} fill="#7FD0CC" stroke={LINE} strokeWidth={4} opacity={0.92} />
      <g><rect x={262} y={176} width={596} height={98} rx={14} fill="#1E5E80" stroke="#F0D070" strokeWidth={8} /><text x={560} y={244} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={48} fill="#FFF3B8" textLength={530}>THÁNH CÔ SUỐI LÂN</text>{dem && <Quang x={560} y={226} r={360} k={0.4} c="#6FC0FF" />}</g>
      <BanNho dem={dem} gon={has("gon")} />
      <Gach y={1380} a={dem ? "#43304A" : "#A88AA0"} v={560} />
      <path d="M180 1500 H960 L1040 1920 H70Z" fill={dem ? "#6A2438" : "#A8485A"} stroke={LINE} strokeWidth={5} /><path d="M206 1520 H934 L1004 1896 H108Z" fill="none" stroke="#E8C25A" strokeWidth={7} />
      <Sap ho={has("ho")} />
      {!has("trongGoi") && <Goi x={384} y={1298} s={0.98} />}
      {has("le") && <g>{[[720, 1290], [790, 1300], [860, 1296]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-30 0 H30 L22 14 H-22Z" fill="#E8EEF0" stroke={LINE} strokeWidth={4} />{[[-16, -14], [16, -14], [0, -38]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={17} fill={["#E88A2E", "#D8483A", "#E9C63A"][(i + k) % 3]} stroke={LINE} strokeWidth={3.4} />)}</g>)}</g>}
      {has("hoa") && <g>{[[236, 1500, 0], [900, 1500, 1]].map(([x, y, i]) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-44 0 L-54 -130 H54 L44 0Z" fill="#E8D8B0" stroke={LINE} strokeWidth={5} />{Array.from({ length: 11 }).map((_, k) => <circle key={k} cx={Math.cos(k * 2.4) * (24 + (k % 4) * 22)} cy={-190 + Math.sin(k * 2.4) * (20 + (k % 4) * 20)} r={27} fill={["#F6F2FF", "#B8E0F0", "#F0B8D0"][k % 3]} stroke={LINE} strokeWidth={4} />)}</g>)}</g>}
      {has("bao") && <Nguoi look={LK.baoHau} x={790} y={1690} size={560} p="sit" seed={5} e="neutral" />}
      {has("boThoRa") && <Nguoi look={LK.khai} x={250} y={1520} size={640} e="surprised" p="wave" seed={4} xoay={9} />}
      <RemNhung x={-20} w={has("boThoRa") ? 216 : 222} h={1360} he={has("boThoRa") ? 60 : 0} />
      <Khoi x={940} y={1050} h={700} k={dem ? 0.3 : 0.18} />
      {has("hau") && <KhachLung cui={has("cui")} nua={has("nua")} />}
      {dem && <Oi k={0.55} />}
    </g>
  );
};

/** NHÌN TỪ SẬP RA CỬA: khách ngồi quay mặt về phía ta */
export const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), nhin = has("nhin"), f = useCurrentFrame();
  return (
    <g>
      <Troi a={dem ? "#261C44" : "#D8CEE4"} b={dem ? "#4A3A64" : "#EEE6EE"} h={1240} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 90} 0 V1200`} stroke={dem ? "#1A1230" : "#B0A2C8"} strokeWidth={5} opacity={0.6} />)}
      <rect x={300} y={360} width={480} height={820} fill={dem ? "#0C1530" : "#A8D8EC"} stroke={LINE} strokeWidth={8} />
      {dem ? <g><path d="M300 900 Q400 800 460 860 Q560 700 640 840 Q720 780 780 860 V1180 H300Z" fill="#16243A" /><circle cx={660} cy={500} r={40} fill="#F6EFCB" />{[[360, 460], [450, 560], [560, 470], [730, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#FFF" opacity={0.5 + 0.4 * Math.sin(f / 12 + i)} />)}</g> : <path d="M300 860 Q400 720 480 800 Q600 640 780 820 V1180 H300Z" fill="#7FAE8A" />}
      <path d="M300 1040 H780 V1180 H300Z" fill={dem ? "#38303E" : "#C8B8A4"} />
      {[-1, 1].map((k) => <g key={k} transform={`translate(540 0) scale(${k} 1)`}><path d="M240 350 L390 390 V1230 L240 1180Z" fill="#6A4A7A" stroke={LINE} strokeWidth={6} /><path d="M268 430 L364 452 V770 L268 752Z M268 830 L364 850 V1150 L268 1120Z" fill={dem ? "#3E5A8A" : "#BFE0EC"} stroke={LINE} strokeWidth={5} /></g>)}
      <rect x={240} y={210} width={600} height={104} rx={10} fill="#1E5E80" stroke="#F0D070" strokeWidth={7} /><text x={540} y={278} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#FFF3B8" textLength={530}>MỖI LƯỢT 500.000 đ</text>
      <path d={`M0 110 ${Array.from({ length: 12 }).map((_, i) => `Q${45 + i * 90} ${190 + Math.sin(f / 20 + i) * 5} ${90 + i * 90} 110`).join(" ")} V0 H0Z`} fill="#7FD0CC" stroke={LINE} strokeWidth={4} />
      {/* quạt cây, loa, bình hoa */}
      <g transform="translate(110 1180)"><path d="M0 0 V-300 M-50 0 H50" stroke={LINE} strokeWidth={14} /><circle cy={-360} r={78} fill="#DCE6EC" stroke={LINE} strokeWidth={6} /><g transform={`rotate(${f * 21} 0 -360)`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-396} rx={17} ry={34} fill="#6FA8C8" transform={`rotate(${a} 0 -360)`} />)}</g></g>
      <g transform="translate(970 1180)"><rect x={-58} y={-280} width={116} height={280} rx={8} fill="#26222E" stroke={LINE} strokeWidth={5} /><circle cy={-200} r={36} fill="#4A4656" stroke={LINE} strokeWidth={5} /><circle cy={-90} r={46} fill="#4A4656" stroke={LINE} strokeWidth={5} /></g>
      <Gach y={1180} a={dem ? "#4A3450" : "#B094A8"} />
      {dem && <><Quang x={540} y={260} r={420} k={0.5} c="#6FC0FF" /></>}
      {has("khach") && <g>{[[150, 1400, 4], [930, 1390, 5], [330, 1370, 2], [740, 1370, 1]].map(([x, y, i]) => <Nguoi key={i} look={{ ...KHACH[i], ngoeo: nhin ? (i % 2 ? -10 : 10) : 0 }} x={x} y={y} size={400} p="sit" seed={i} e={nhin ? "surprised" : i % 2 ? "sad" : "neutral"} />)}{!has("khongBa") && <Nguoi look={LK.khach} x={540} y={1370} size={410} p="sit" seed={9} />}{[[80, 1610, 0], [1000, 1610, 6]].map(([x, y, i]) => <Nguoi key={i} look={{ ...KHACH[i], ngoeo: nhin ? (i ? -10 : 10) : 0 }} x={x} y={y} size={470} p="sit" seed={i} e={nhin ? "surprised" : "neutral"} />)}</g>}
      {has("vang") && <g>{[[180, 1420, 12], [420, 1500, -20], [760, 1440, 30], [900, 1560, 8]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={70} ry={26} fill="#B83A4A" stroke={LINE} strokeWidth={4} /><ellipse rx={50} ry={15} fill="none" stroke="#F2C85A" strokeWidth={4} /></g>)}</g>}
      {dem && <Oi k={0.5} />}
    </g>
  );
};

/** SAU RÈM: xó chật, tối, chỗ anh Khải ngồi. Mặt trái của rèm, đầu ống tre thò lên từ sàn */
export const Rem: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), f = useCurrentFrame(), id = uid("rm", useUid());
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFE2A0" stopOpacity={0.75} /><stop offset="100%" stopColor="#FFE2A0" stopOpacity={0} /></linearGradient></defs>
      <rect width={W} height={H} fill={dem ? "#2C2434" : "#6A5E66"} />
      {/* tường gạch chưa trát */}
      {Array.from({ length: 13 }).map((_, r) => Array.from({ length: 6 }).map((_, c) => <rect key={`${r}-${c}`} x={-60 + c * 134 + (r % 2) * 66} y={120 + r * 88} width={126} height={78} rx={5} fill={dem ? ["#54343A", "#4A2E36", "#5C3C3E"][(r * 3 + c) % 3] : ["#A8685A", "#9A5E52", "#B47668"][(r * 3 + c) % 3]} stroke={dem ? "#1E1620" : "#6A4A44"} strokeWidth={4} />))}
      {/* mặt trái rèm bên phải, khe sáng */}
      <g transform="translate(1080 0) scale(-1 1)"><RemNhung x={-30} w={330} y={90} h={1460} /></g>
      <path d={`M746 110 Q${764 + Math.sin(f / 28) * 6} 800 748 1540 L720 1540 Q${738 + Math.sin(f / 28) * 6} 800 722 110Z`} fill={dem ? "#FFE2A0" : "#FFF6D8"} opacity={0.9} /><path d="M740 110 L340 420 V1500 L740 1540Z" fill={`url(#${id})`} opacity={dem ? 0.22 : 0.3} transform="translate(1080 0) scale(-1 1)" />
      {/* bóng đèn tròn, kệ đồ, phích, giấy thầy Bảo đưa vào ghim đầy tường */}
      <path d="M250 0 V210" stroke={LINE} strokeWidth={6} /><circle cx={250} cy={240} r={32} fill={dem ? "#FFD070" : "#F4ECD0"} stroke={LINE} strokeWidth={5} />{dem && <Quang x={250} y={240} r={460} k={0.9} />}
      <rect x={30} y={640} width={250} height={22} fill="#7A5434" stroke={LINE} strokeWidth={5} /><g transform="translate(90 640)"><rect x={-28} y={-116} width={56} height={116} rx={10} fill="#C8443A" stroke={LINE} strokeWidth={5} /><rect x={-20} y={-142} width={40} height={28} rx={6} fill="#E8EEF0" stroke={LINE} strokeWidth={4} /></g><g transform="translate(170 640)"><rect x={-24} y={-60} width={48} height={60} rx={5} fill="#8FC0A0" stroke={LINE} strokeWidth={4} /><text y={-22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={15} fill="#22443A">TRỊ HO</text></g><g transform="translate(234 640)"><path d="M-20 -44 H20 L15 0 H-15Z" fill="#F4F6F2" stroke={LINE} strokeWidth={4} /></g>
      {[[110, 760, -5, "con trai đi xa"], [330, 520, 4, "chồng ốm"], [560, 620, -3, "bán đất"], [100, 930, 6, "đau lưng"], [520, 420, 5, "xin con"], [360, 760, -6, "nợ 80 triệu"]].map(([x, y, r, t], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(r as number) + Math.sin(f / 22 + i) * 1.4})`}><rect x={-86} y={-46} width={172} height={104} fill="#FBF3D8" stroke={LINE} strokeWidth={4} /><circle cy={-38} r={8} fill="#C8382A" stroke={LINE} strokeWidth={3} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={25} fill="#2E4A8A">{t}</text><path d="M-56 34 H52" stroke="#2E4A8A" strokeWidth={3} opacity={0.5} /></g>)}
      <Gach y={1500} a={dem ? "#3A2C36" : "#8A7274"} v={420} />
      {/* ống tre: chạy trên sàn sang phải, chui dưới rèm */}
      {has("ong") && <g><OngTre p={[[330, 1230], [330, 1640], [1120, 1640]]} w={40} /><MiengOng x={330} y={1222} s={2} />{has("sang") && <><Quang x={330} y={1200} r={260} k={1} c="#7FE8F4" />{[0, 1, 2].map((i) => { const t = ((f / 50 + i / 3) % 1); return <ellipse key={i} cx={330} cy={1210 - t * 170} rx={30 + t * 90} ry={10 + t * 28} fill="none" stroke="#BFF6FA" strokeWidth={7} opacity={(1 - t) * 0.9} />; })}</>}</g>}
      {has("ongNam") && <OngTre p={[[300, 1700], [620, 1660], [1120, 1650]]} w={34} />}
      <g transform="translate(140 1560)"><path d="M-70 0 H70 L58 -28 H-58Z M-46 0 L-54 90 M46 0 L54 90" fill="#3E6EA8" stroke={LINE} strokeWidth={8} /></g>
      <Oi k={dem ? 0.62 : 0.35} />
    </g>
  );
};

/** HÌNH CẮT NGANG: bên trái là bố sau rèm, bên phải là My trên sập; ống tre chạy dưới gầm sập nối hai đầu.
 *  noi = tiếng bố chạy trong ống · luon = ống vẽ dần · im = bố ôm cổ, đầu ống bỏ không · suoi = sóng nước từ giữa ống chạy lên tai My · bia = bố cục bìa */
export const CatNgang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), im = has("im"), luon = has("luon"), f = useCurrentFrame(), id = uid("cn", useUid());
  const P = [[226, 1176], [226, 1580], [560, 1580], [560, 1090], [640, 1040]];
  const L = P.slice(1).map((b, i) => Math.hypot(b[0] - P[i][0], b[1] - P[i][1])), tong = L.reduce((a, b) => a + b, 0);
  const at = (t: number) => { let s = t * tong; for (let i = 0; i < L.length; i++) { if (s <= L[i]) return [P[i][0] + ((P[i + 1][0] - P[i][0]) * s) / L[i], P[i][1] + ((P[i + 1][1] - P[i][1]) * s) / L[i]]; s -= L[i]; } return P[P.length - 1]; };
  const ve = luon ? interpolate(f, [6, 85], [0.02, 1], clamp) : 1;
  const Pv = luon ? (() => { const out = [P[0]]; let s = ve * tong; for (let i = 0; i < L.length; i++) { if (s >= L[i]) { out.push(P[i + 1]); s -= L[i]; } else { out.push(at(ve)); break; } } return out; })() : P;
  return (
    <g transform={has("bia") ? "translate(0 -460)" : undefined}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#241C46" : "#CFC4E0"} /><stop offset="100%" stopColor={dem ? "#4A3C74" : "#EDE4EE"} /></linearGradient></defs>
      <rect y={-10} width={W} height={1420} fill={`url(#${id})`} /><rect y={300} x={370} width={W - 370} height={1110} fill={dem ? "#1E6A80" : "#8FCFD0"} opacity={0.55} />
      {/* động đá mờ phía sau My */}
      <path d="M480 1380 V760 Q500 420 790 400 Q1060 420 1090 760 V1380Z" fill={dem ? "#5E6480" : "#B4BCC0"} stroke={LINE} strokeWidth={5} /><path d="M580 1380 V800 Q600 560 790 540 Q980 560 1000 800 V1380Z" fill={dem ? "#2E8498" : "#A8E0DE"} stroke={LINE} strokeWidth={5} /><DenDay on={dem} pts={Array.from({ length: 13 }).map((_, i) => { const a = Math.PI * (1 - i / 12); return [790 + Math.cos(a) * 250, 790 - Math.sin(a) * 330]; })} />{dem && <Quang x={800} y={900} r={460} k={0.6} c="#6FE0F0" />}
      {/* xó của bố: gạch thô, bóng đèn */}
      <rect x={-10} y={0} width={370} height={1400} fill={dem ? "#3E2A34" : "#A87A6C"} />{Array.from({ length: 15 }).map((_, r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-70 + c * 134 + (r % 2) * 66} y={30 + r * 92} width={126} height={82} rx={5} fill="none" stroke={dem ? "#241820" : "#7A564C"} strokeWidth={4} />))}
      <path d="M180 0 V420" stroke={LINE} strokeWidth={6} /><circle cx={180} cy={446} r={28} fill="#FFD070" stroke={LINE} strokeWidth={5} /><Quang x={180} y={446} r={360} k={dem ? 0.9 : 0.35} />
      {/* rèm bổ dọc */}
      <RemNhung x={330} w={74} y={200} h={1190} />
      {/* sàn cắt ngang */}
      <rect y={1650} width={W} height={270} fill={dem ? "#2A1E2C" : "#8A6E70"} /><path d="M0 1650 H1080" stroke={LINE} strokeWidth={9} />{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={r01(i) * 1080} cy={1680 + r01(i, 2) * 220} r={6 + r01(i, 3) * 12} fill={dem ? "#3E2E3E" : "#A88A88"} />)}
      <rect y={1390} width={420} height={260} fill={dem ? "#2C2028" : "#94706A"} />
      {/* bố */}
      <g>
        <path d="M60 1640 L70 1500 H250 L262 1640" fill="none" stroke={LINE} strokeWidth={22} /><path d="M60 1640 L70 1500 H250 L262 1640" fill="none" stroke="#3E6EA8" strokeWidth={12} />
        <Nguoi look={{ ...LK.khai, ngoeo: im ? -8 : 14 }} x={im ? 150 : 148} y={im ? 1640 : 1530} size={640} p={im ? "omCo" : "sit"} e={im ? "surprised" : "neutral"} talk={has("noi")} seed={2} />
      </g>
      {/* sập bổ đôi */}
      <rect x={424} y={1400} width={680} height={44} fill="#C98A52" stroke={LINE} strokeWidth={7} /><path d="M430 1416 H1080 M430 1430 H1080" stroke="#8A5228" strokeWidth={3} /><rect x={424} y={1444} width={680} height={206} fill={dem ? "#160E1A" : "#4A343C"} stroke={LINE} strokeWidth={6} />{[440, 1020].map((x) => <rect key={x} x={x} y={1444} width={42} height={206} fill="#A8683A" stroke={LINE} strokeWidth={6} />)}
      {/* gối bổ đôi */}
      <Goi x={572} y={1402} s={1.24} cat ong={false} />
      <OngTre p={Pv} w={34} dot={120} />{ve >= 1 && <MiengOng x={646} y={1036} r={58} s={1.6} />}<MiengOng x={226} y={1172} r={4} s={1.6} />
      {/* My */}
      <Nguoi look={{ ...(has("ngay") || luon ? { ...LK.my, tap: undefined } : LK.myCo), ngoeo: -13 }} x={800} y={1428} size={680} p="sit" e={has("cuoi") ? "happy" : im && !has("bia") ? "neutral" : "neutral"} seed={6} />
      {/* tiếng chạy trong ống */}
      {has("noi") && [0, 0.17, 0.34, 0.51, 0.68, 0.85].map((o) => { const [x, y] = at((f / 95 + o) % 1); return <g key={o}><circle cx={x} cy={y} r={24} fill="#FFD860" opacity={0.35} /><circle cx={x} cy={y} r={11} fill="#FFF0A8" stroke="#C88A1E" strokeWidth={4} /></g>; })}
      {has("suoi") && <g>{Array.from({ length: 8 }).map((_, i) => { const [x, y] = at(0.42 + (((f / 90 + i / 8) % 1) * 0.58)); return <g key={i}><circle cx={x} cy={y} r={27} fill="#7FE8F4" opacity={0.4} /><path d={`M${x - 18} ${y} q9 -12 18 0 t18 0`} stroke="#E8FEFF" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}{[0, 1, 2].map((i) => { const t = (f / 48 + i / 3) % 1; return <path key={i} d={`M${654 + t * 34} ${1000 - t * 40} q${26 + t * 26} ${34} ${6} ${76 + t * 50}`} stroke="#D8FCFF" strokeWidth={8} fill="none" opacity={1 - t} strokeLinecap="round" />; })}<Quang x={646} y={1040} r={300} k={1} c="#7FE8F4" /></g>}
      {has("nhan") && <g fontFamily={FONT} fontWeight={800} fontSize={36} textAnchor="middle">{[[206, 640, "BỐ, SAU RÈM", 270], [800, 640, "CON, TRÊN SẬP", 310]].map(([x, y, t, w]) => <g key={t as string}><rect x={(x as number) - (w as number) / 2} y={(y as number) - 44} width={w as number} height={62} rx={10} fill="#FBF3D8" stroke={LINE} strokeWidth={5} /><text x={x as number} y={y as number} fill="#5A2440">{t}</text></g>)}</g>}
      {dem && <Oi k={0.5} />}
      {has("bia") && <rect y={1900} width={W} height={520} fill="#1A1220" />}
    </g>
  );
};

/** nền cho mặt My thật gần: gối xếp to bên trái, miệng ống tre hướng vào tai, đèn dây nhòe */
export const SapCan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = !has("ngay"), f = useCurrentFrame();
  return (
    <g>
      <Troi a={dem ? "#1A1A40" : "#A8D8DC"} b={dem ? "#2E7488" : "#E8F2EC"} />
      <g style={{ filter: "blur(9px)" }}><path d="M250 1920 V760 Q290 300 700 280 Q1100 300 1120 760 V1920Z" fill={dem ? "#3E4462" : "#B8C4C6"} /><path d="M400 1920 V820 Q440 480 700 460 Q980 480 1000 820 V1920Z" fill={dem ? "#2A8496" : "#C6EEEA"} />{Array.from({ length: 16 }).map((_, i) => { const a = Math.PI * (1 - i / 15); return <circle key={i} cx={700 + Math.cos(a) * 380} cy={800 - Math.sin(a) * 440} r={24} fill={["#8FE8FF", "#F6B0FF", "#FFF2A0"][i % 3]} opacity={dem ? 0.45 + 0.5 * Math.max(0, Math.sin(f / 9 + i * 1.9)) : 0.5} />; })}</g>
      {dem && <Quang x={760} y={760} r={620} k={0.6} c="#6FE0F0" />}
      <Goi x={190} y={2010} s={2.75} />
      {has("nghe") && <g>{[0, 1, 2].map((i) => { const t = (f / 46 + i / 3) % 1; return <path key={i} d={`M${380 + t * 70} ${1250 - t * 40} q${30 + t * 30} 40 4 ${100 + t * 60}`} stroke="#D8FCFF" strokeWidth={11} fill="none" opacity={(1 - t) * 0.9} strokeLinecap="round" />; })}<Quang x={370} y={1300} r={300} k={0.9} c="#7FE8F4" /></g>}
      {dem && <Oi k={0.45} />}
    </g>
  );
};

/** GIAN XEM RIÊNG: che = tấm rèm hoa buông kín, chỉ thấy hai bóng người · trong = bên trong, bàn thấp, cây đèn */
export const Rieng: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  if (has("trong")) return (
    <g>
      <Troi a="#4A3A2E" b="#8A6A4A" h={1300} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 135} 0 V1300`} stroke="#3A2A20" strokeWidth={6} opacity={0.6} />)}
      <g opacity={0.95}><path d="M690 120 H1090 V1420 H720 Q760 800 690 120Z" fill="#C86A7A" stroke={LINE} strokeWidth={6} />{Array.from({ length: 18 }).map((_, i) => <g key={i} transform={`translate(${780 + (i % 3) * 110} ${220 + Math.floor(i / 3) * 190})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 17} cy={Math.sin((a * Math.PI) / 180) * 17} r={12} fill="#F6C8D0" />)}<circle r={9} fill="#F0D060" /></g>)}</g>
      <rect x={90} y={330} width={330} height={250} rx={6} fill="#F0E4C4" stroke={LINE} strokeWidth={6} /><path d="M110 520 Q180 400 240 480 Q300 380 400 520Z" fill="#7FAE8A" /><circle cx={340} cy={390} r={24} fill="#F0A050" />
      <g transform="translate(560 1240)"><path d="M0 0 V-190" stroke={LINE} strokeWidth={14} /><path d="M-66 -190 L-36 -290 H36 L66 -190Z" fill="#FFE6A0" stroke={LINE} strokeWidth={5} /><ellipse rx={48} ry={13} fill="#8A5A34" stroke={LINE} strokeWidth={5} /></g><Quang x={560} y={1010} r={560} k={1} />
      <Gach y={1300} a="#7A5440" /><ellipse cx={540} cy={1700} rx={520} ry={170} fill="#C8A060" stroke={LINE} strokeWidth={5} /><ellipse cx={540} cy={1700} rx={470} ry={142} fill="none" stroke="#A83A3A" strokeWidth={9} />
      <g transform="translate(540 1560)"><path d="M-210 0 H210 L250 70 H-250Z" fill="#B87444" stroke={LINE} strokeWidth={6} /><path d="M-240 70 V140 M240 70 V140" stroke={LINE} strokeWidth={20} /><path d="M-90 18 L0 8 L90 18 L112 52 L0 42 L-112 52Z" fill="#FFF" stroke={LINE} strokeWidth={4} /><path d="M-66 24 L-12 18 M-72 34 L-10 28 M14 18 L66 24 M12 28 L74 34" stroke="#3E6EC0" strokeWidth={3} /></g>
      <Oi k={0.5} />
    </g>
  );
  return (
    <g>
      <Troi a="#C9BEDA" b="#E8E0EA" h={1400} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 90} 0 V1320`} stroke="#A89AC0" strokeWidth={5} opacity={0.5} />)}
      <rect x={210} y={250} width={680} height={1110} fill="#FFE8B0" stroke={LINE} strokeWidth={10} />
      <g fill="#7A4A5A"><path d="M330 1340 Q320 1080 400 1030 Q470 1010 530 1050 Q580 1100 570 1340Z" /><circle cx={450} cy={940} r={76} /><path d="M330 920 Q450 960 570 920 L460 810 Q450 804 440 810Z" /><path d="M620 1340 Q620 1130 690 1100 Q750 1100 780 1150 Q800 1220 796 1340Z" /><circle cx={704} cy={1030} r={62} /><circle cx={634} cy={1040} r={20} /><circle cx={776} cy={1040} r={20} /><path d="M540 1140 L650 1190 L640 1214 L528 1172Z" /></g>
      <g opacity={0.72}><path d={`M200 262 H900 Q${884 + Math.sin(f / 26) * 6} 800 896 1352 H206 Q${216 + Math.sin(f / 26) * 6} 800 200 262Z`} fill="#E88A98" stroke={LINE} strokeWidth={6} />{Array.from({ length: 24 }).map((_, i) => <g key={i} transform={`translate(${280 + (i % 4) * 176} ${360 + Math.floor(i / 4) * 170})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 17} cy={Math.sin((a * Math.PI) / 180) * 17} r={12} fill="#FBE0E4" />)}<circle r={9} fill="#F0D060" /></g>)}{[330, 480, 620, 770].map((x) => <path key={x} d={`M${x} 262 Q${x + Math.sin(f / 26) * 8} 800 ${x + 8} 1350`} stroke="#B85A6A" strokeWidth={8} fill="none" opacity={0.6} />)}</g>
      <rect x={180} y={232} width={740} height={26} rx={12} fill="#8A6A3A" stroke={LINE} strokeWidth={5} />
      <g transform="translate(985 620) scale(.86)"><circle r={78} fill="#F8F4E8" stroke={LINE} strokeWidth={7} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -62 V-52" stroke={LINE} strokeWidth={5} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-40" stroke={LINE} strokeWidth={8} strokeLinecap="round" /><path d="M0 0 V-54" stroke="#C8382A" strokeWidth={5} strokeLinecap="round" transform={`rotate(${f * 1.1})`} /><path d="M0 0 V-58 A58 58 0 0 1 50 -29Z" fill="#F0A050" opacity={0.5} /></g><g transform="translate(988 770) scale(.86)"><rect x={-80} y={-32} width={160} height={58} rx={8} fill="#C8382A" stroke={LINE} strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={33} fill="#FFF3B8">10 PHÚT</text></g>
      <Gach y={1350} a="#A88AA0" />
      <g transform="translate(110 1350)"><path d="M-44 0 L-54 -120 H54 L44 0Z" fill="#3E7AA8" stroke={LINE} strokeWidth={5} /><path d="M0 -120 Q-60 -260 -90 -300 M0 -120 Q0 -280 -10 -360 M0 -120 Q50 -260 84 -290" stroke="#4E8A3E" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
      <Oi k={0.3} />
    </g>
  );
};
