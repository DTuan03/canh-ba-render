import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bui, DenTreo, GO, GO2, GO3, LN, LonLa, Ng, NgamThen, Nr, Nui, Oi, P, Quang, R, r01, SanXi, Then, troi, VachThan, VachVan, W, useHas, useUid } from "./CongQuaChung";

/* PHÒNG TRỌ SAU QUÁN tập ba-nam-cong-qua: vách ván kín, không cửa sổ, hai giường tầng (congQuaPhong nhìn thẳng vách, congQuaGiuong nhìn ngang giường tầng dưới của Mây),
 * cửa sau có then sắt (congQuaCua từ trong, congQuaNgoaiCua từ ngoài đường núi). Số vạch: v1, v40, v300, kin = 1007. */
export const soVach = (has: (k: string) => boolean) => (has("kin") ? 1007 : has("v700") ? 700 : has("v300") ? 300 : has("v40") ? 43 : has("v1") ? 1 : 0);
/** giường tầng nhìn chéo ở sát mép, kho = màu chăn */
const GiuongTang: React.FC<{ lat?: boolean; chan: string; chan2: string }> = ({ lat, chan, chan2 }) => <g transform={lat ? "translate(1080 0) scale(-1 1)" : undefined}>
  {[[760, chan2], [1240, chan]].map(([y, c], i) => { const Y = y as number; return <g key={i}><P d={`M-300 ${Y + 60} L176 ${Y - 24} V${Y + 26} L-300 ${Y + 150}Z`} f={GO2} w={7} /><P d={`M-300 ${Y - 10} L176 ${Y - 66} V${Y - 24} L-300 ${Y + 62}Z`} f="#E8E0CC" w={6} /><P d={`M-300 ${Y - 40} L96 ${Y - 82} Q140 ${Y - 60} 128 ${Y - 14} L-300 ${Y + 58}Z`} f={c as string} w={6} /><path d={`M-120 ${Y - 40} L60 ${Y - 62} M-120 ${Y + 2} L90 ${Y - 32}`} stroke="#fff" strokeWidth={7} opacity={0.4} /></g>; })}
  <R x={150} y={330} w={44} h={1010} f={GO3} k={8} /><path d="M162 344 V1326" stroke="#D0A880" strokeWidth={6} /><R x={-10} y={330} w={36} h={1190} f={GO3} k={8} />
  {[900, 1020, 1130].map((y) => <P key={y} d={`M20 ${y + 24} L156 ${y} V${y + 24} L20 ${y + 52}Z`} f={GO3} w={6} />)}</g>;
const Phong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), id = useUid(), pin = has("pin"), n = soVach(has), f = useCurrentFrame(), px = 540 + Math.sin(f / 40) * 16;
  return <g><VachVan y1={1200} toi={pin ? 0.42 : 0.12} />
    <rect x={-300} y={-300} width={W + 600} height={480} fill="#3A2A26" /><path d="M-300 180 H1400" stroke={LN} strokeWidth={9} />{[-60, 200, 460, 720, 980].map((x) => <P key={x} d={`M${x} -300 H${x + 70} V214 H${x}Z`} f={GO2} w={8} />)}
    {n > 0 && (has("kin") ? <VachThan x={204} y={300} n={n} cot={14} cw={48} ch={52} k={5.4} /> : <VachThan x={214} y={420} n={n} cot={13} cw={50} ch={46} />)}
    {/* dây phơi khăn, tạp dề */}{!has("kin") && <g><path d="M190 372 Q540 420 890 372" stroke={LN} strokeWidth={6} fill="none" /><P d="M300 392 h110 l-8 150 q-46 20 -94 0Z" f="#E6E0D0" w={6} /><P d="M640 400 h84 v120 h-84Z" f="#8AC0A0" w={6} /><path d="M640 494 h84" stroke="#fff" strokeWidth={8} /></g>}
    <SanXi y0={1200} toi={pin ? 0.42 : 0.12} />
    {/* chiếu, thùng gỗ, lon lá, dép */}<P d="M300 1240 H780 L880 1560 H200Z" f="#CDB680" w={7} /><path d="M320 1256 H764 L852 1540 H232Z" fill="none" stroke="#B0603E" strokeWidth={8} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${356 + i * 53} 1244 L${286 + i * 73} 1554`} stroke="#A8925C" strokeWidth={4} />)}
    <P d="M716 1200 V1066 H866 V1200Z" f="#A87A4E" w={7} /><path d="M716 1110 H866 M716 1156 H866" stroke={GO2} strokeWidth={6} />{!has("chuaLa") && <LonLa x={792} y={1066} s={0.8} suong={has("suong")} />}
    <GiuongTang chan="#5E94C0" chan2="#C89A4E" /><GiuongTang lat chan="#A8607E" chan2="#6E9A6A" />
    <g transform="translate(236 1330)"><path d="M0 0 q34 -20 70 0 q-6 22 -36 22 t-34 -22Z M90 14 q34 -20 70 0 q-6 22 -36 22 t-34 -22Z" fill="#4E7AA8" stroke={LN} strokeWidth={5} /></g>
    {pin ? <g><defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={px} cy={690} r={640}><stop offset="0%" stopColor="#FFF0B0" stopOpacity={0.3} /><stop offset="56%" stopColor="#FFE090" stopOpacity={0.1} /><stop offset="70%" stopColor="#0A0816" stopOpacity={0.5} /><stop offset="100%" stopColor="#0A0816" stopOpacity={0.8} /></radialGradient></defs><rect x={-300} y={-300} width={W + 600} height={2600} fill={`url(#${id})`} /></g> : <DenTreo x={540} y={250} s={0.9} />}
    <Bui n={14} o={0.4} /><Oi k={0.42} /></g>;
};
/** NGANG GIƯỜNG TẦNG DƯỚI: nệm ở y≈1480, vách sát lưng, đáy giường trên ở y≈250 */
const Giuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), n = soVach(has), f = useCurrentFrame(), v = has("dang") ? troi(f, 20, 60) : 1;
  return <g transform={has("xoa") ? "scale(1.25) translate(-60 -330)" : undefined}><VachVan y0={-300} y1={1500} w={150} c="#A07A56" toi={dem ? 0.3 : 0.1} />
    {has("dang") ? <g><VachThan x={240} y={560} n={1} cot={1} cw={260} ch={230} k={16} o={v} /></g> : n > 0 && <VachThan x={40} y={330} n={Math.min(n, 1007)} cot={has("kin") ? 17 : 14} cw={has("kin") ? 59 : 70} ch={has("kin") ? 60 : 66} k={6} />}
    <P d="M-300 -300 H1400 V190 H-300Z" f={GO2} w={9} />{Array.from({ length: 9 }).map((_, i) => <P key={i} d={`M${-60 + i * 150} -300 H${10 + i * 150} V186 H${-60 + i * 150}Z`} f={GO3} w={6} />)}<P d="M-300 186 H1400 V262 H-300Z" f={GO} w={9} /><path d="M-300 206 H1400" stroke="#D0A880" strokeWidth={8} />
    <P d="M-300 1440 H1400 V1560 H-300Z" f="#E8E0CC" w={9} /><path d="M-300 1500 H1400" stroke="#C0B498" strokeWidth={6} strokeDasharray="60 26" /><P d="M-300 1560 H1400 V1680 H-300Z" f={GO3} w={9} /><path d="M-300 1586 H1400" stroke="#D0A880" strokeWidth={8} /><P d="M-300 1680 H1400 V2300 H-300Z" f="#3A2C2A" w={9} />
    {/* gối, chăn */}<P d="M-60 1440 Q-90 1330 20 1326 Q150 1306 190 1360 Q214 1430 170 1444Z" f="#F0E6D2" w={8} />{!has("trong") && <P d="M790 1444 Q770 1340 880 1330 Q980 1296 1140 1330 V1444Z" f={has("gam") ? "#A8607E" : "#5E94C0"} w={8} />}
    <g><R x={-40} y={186} w={62} h={1520} f={GO3} k={9} /><R x={1058} y={186} w={62} h={1520} f={GO3} k={9} /></g>
    {has("la") && <g><P d="M812 1010 H1060 V1040 H812Z" f={GO2} w={7} /><path d="M840 1040 l24 46 M1030 1040 l-20 46" stroke={LN} strokeWidth={10} /><LonLa x={930} y={1012} s={1.15} suong={has("suong")} /></g>}
    <Quang x={has("la") ? 420 : 800} y={420} r={760} k={dem ? 0.9 : 0.6} c="#FFC870" />
    {has("xoa") && <Xoa />}
    <Bui n={12} o={0.35} /><Oi k={dem ? 0.46 : 0.34} /></g>;
};
/** Mây nằm quay vào vách khóc, Gấm ngồi bên xoa lưng (vẽ sẵn) */
const Xoa: React.FC = () => { const f = useCurrentFrame(), a = Math.sin(f / 16) * 44; return <g>
  <g transform="translate(330 1400) rotate(-90)"><Ng who="may" x={0} y={560} size={900} back p="idle" /></g>
  <path d="M470 1440 Q470 1220 600 1226 Q860 1200 1100 1262 V1448Z" fill="#5E94C0" stroke={LN} strokeWidth={9} strokeLinejoin="round" /><path d="M560 1290 Q800 1260 1060 1310 M540 1370 Q800 1340 1060 1384" stroke="#fff" strokeWidth={9} opacity={0.4} fill="none" />
  <Nr who="gam" x={650} y={1560} s={2.15} e="sad" mat="diu" quy dau={-8} t={[470 + a, 1300]} p={[720, 1420]} gt={-1} dai={80} />
</g>; };

/* ---------- CỬA SAU ---------- */
/** khung cảnh ngoài cửa: đường mòn lên núi */
const DuongNui: React.FC<{ dem?: boolean }> = ({ dem }) => <g><rect x={-300} y={-300} width={W + 600} height={2300} fill={dem ? "#1E3050" : "#C8DEDC"} />{dem && <g><Quang x={620} y={560} r={300} k={0.9} c="#EAF2FF" /><circle cx={620} cy={560} r={60} fill="#FBF4DC" />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={340 + r01(i, 3) * 460} cy={430 + r01(i, 5) * 260} r={3.4} fill="#fff" />)}</g>}<Nui y={1060} dem={dem} suong /><path d="M-300 1040 H1400 V1700 H-300Z" fill={dem ? "#22423A" : "#6FA868"} /><path d="M430 1700 Q470 1400 600 1290 Q700 1200 590 1130 Q540 1090 570 1040 H600 Q590 1090 660 1130 Q790 1210 700 1310 Q640 1400 780 1700Z" fill={dem ? "#8E9CA8" : "#E0CDA0"} stroke={LN} strokeWidth={6} />{[[360, 1200], [820, 1180], [400, 1360]].map(([x, y], i) => <path key={i} d={`M${x - 60} ${y} q10 -70 40 -70 q30 -60 60 0 q36 6 30 70Z`} fill={dem ? "#1A3A34" : "#4E8E52"} stroke={LN} strokeWidth={5} />)}</g>;
const Cua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), he = has("he"), toang = has("toang"), dem = has("dem"), mo = he || toang, id = useUid(), f = useCurrentFrame();
  const x0 = 330, x1 = 800, y0 = 430, y1 = 1330, m = toang ? 470 : 150, sang = toang ? "#CFE0FF" : "#E8F4F0";
  return <g><rect x={-300} y={-300} width={W + 600} height={1660} fill={dem ? "#7A8478" : "#A8B4A0"} /><path d="M-300 900 H1400 V1360 H-300Z" fill={dem ? "#4E6A5E" : "#6E9080"} /><path d="M-300 900 H1400" stroke={LN} strokeWidth={6} />{[[120, 520], [900, 420], [960, 760], [180, 800]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q30 -24 70 -6 q36 20 10 46 q-50 22 -76 -2Z`} fill="#8E8A78" opacity={0.6} />)}<rect x={-300} y={-300} width={W + 600} height={520} fill="#3A3230" /><path d="M-300 220 H1400" stroke={LN} strokeWidth={9} />{[0, 230, 460, 690, 920].map((x) => <P key={x} d={`M${x} -300 H${x + 60} V250 H${x}Z`} f={GO2} w={7} />)}
    <SanXi y0={1360} c="#9A8E80" toi={dem ? 0.3 : 0} />
    <defs><clipPath id={id}><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0 + 30} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{mo && <DuongNui dem={toang} />}</g>
    {/* cánh cửa */}{toang ? <g><P d={`M${x0} ${y0} L150 ${y0 - 60} V${y1 + 120} L${x0} ${y1 + 26}Z`} f="#8A6242" w={9} />{[196, 246, 290].map((x) => <path key={x} d={`M${x} ${y0 - 46} V${y1 + 90}`} stroke={GO2} strokeWidth={6} />)}<NgamThen x={236} y={880} s={1.1} /></g>
      : <g><P d={he ? `M${x0} ${y0} L${x1 - m} ${y0 - 26} V${y1 + 70} L${x0} ${y1 + 28}Z` : `M${x0} ${y0} H${x1} V${y1 + 28} H${x0}Z`} f="#8A6242" w={9} />{[0.25, 0.5, 0.75].map((u) => <path key={u} d={`M${x0 + (x1 - x0 - (he ? m : 0)) * u} ${y0} V${y1 + 28 + (he ? 30 * u : 0)}`} stroke={GO2} strokeWidth={7} />)}{[600, 1160].map((y) => <P key={y} d={`M${x0 + 10} ${y} H${x1 - 14 - (he ? m : 0)} V${y + 50} H${x0 + 10}Z`} f="#A87A52" w={6} />)}<NgamThen x={x0 + 60} y={880} s={1.15} /><NgamThen x={x1 - 70 - (he ? m : 0)} y={880} s={1.15} /></g>}
    <path d={`M${x0 - 30} ${y1 + 30} V${y0 - 34} H${x1 + 34} V${y1 + 30}`} fill="none" stroke={LN} strokeWidth={62} /><path d={`M${x0 - 30} ${y1 + 26} V${y0 - 34} H${x1 + 34} V${y1 + 26}`} fill="none" stroke={GO3} strokeWidth={44} />
    {!mo && <Then x={564} y={882} s={1.08} />}{mo && !has("khongThen") && <Then x={toang ? 700 : 470} y={toang ? 1560 : 1500} r={toang ? 14 : -7} s={0.86} />}
    {mo && <path d={toang ? `M${x0} ${y1 + 32} H${x1} L980 2200 H120Z` : `M${x1 - m} ${y1 + 32} H${x1} L960 2200 H560Z`} fill={sang} opacity={0.3 + 0.03 * Math.sin(f / 14)} />}{mo && <Quang x={toang ? 565 : 724} y={900} r={toang ? 760 : 480} k={0.7} c={sang} />}
    {/* đồ quanh cửa */}<g><P d="M20 1330 L50 1040 H190 L214 1330Z" f="#B0854E" w={7} />{[1100, 1160, 1220, 1280].map((y) => <path key={y} d={`M${44 - (y - 1040) * 0.1} ${y} H${194 + (y - 1040) * 0.07}`} stroke="#7A5630" strokeWidth={6} />)}<path d="M70 1040 q-10 -60 40 -60 q50 -30 70 60" fill="#6AB84A" stroke={LN} strokeWidth={6} /></g>
    <g transform="translate(960 1360)"><path d="M0 0 L-30 -520" stroke={LN} strokeWidth={24} /><path d="M0 0 L-30 -520" stroke="#C8A05A" strokeWidth={13} /><P d="M-22 -110 Q-60 -20 -54 30 H60 Q52 -30 18 -110Z" f="#D8B46A" w={7} /><path d="M-30 -60 V24 M0 -100 V26 M30 -50 V24" stroke="#94703A" strokeWidth={5} /></g>{!mo && <DenTreo x={940} y={420} s={0.62} />}
    <Bui n={12} o={0.35} /><Oi k={dem ? 0.46 : 0.34} /></g>;
};
/** TỪ NGOÀI ĐƯỜNG NÚI nhìn vào cửa sau, đêm trăng; Gấm đứng trong khung cửa ánh đèn (gam), chỗ Mây đứng x≈0.74 */
const NgoaiCua: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant); return <g><rect x={-300} y={-300} width={W + 600} height={2000} fill="#22365A" />{Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={r01(i, 2) * W} cy={r01(i, 3) * 460} r={2 + r01(i, 5) * 2.6} fill="#fff" opacity={0.8} />)}<Quang x={890} y={260} r={340} k={0.9} c="#EAF2FF" /><circle cx={890} cy={260} r={78} fill="#FBF4DC" stroke="#E0D4A8" strokeWidth={5} /><g transform="translate(560 0)"><Nui y={900} dem suong /></g>
  <path d="M-300 1200 H1400 V2300 H-300Z" fill="#2A4A40" /><path d="M160 1330 H560 Q760 1500 1400 1560 V2300 H-60Z" fill="#8E9A9C" stroke={LN} strokeWidth={7} />
  <VachVan x0={-300} x1={690} y0={330} y1={1300} c="#7A6456" toi={0.18} /><P d="M-300 340 L-300 130 L640 210 L780 372 H-300Z" f="#4E4A58" w={9} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-60 + i * 104} ${152 + i * 9} L${-60 + i * 116} 366`} stroke="#383444" strokeWidth={7} />)}<path d="M690 372 V1300" stroke={LN} strokeWidth={14} />
  <P d="M150 1300 V500 H540 V1300Z" f="#F0B860" w={18} /><path d="M190 1300 V760 H300 V1300" fill="#D8923E" opacity={0.5} /><path d="M410 540 V1000" stroke="#C88038" strokeWidth={12} opacity={0.5} /><P d="M150 500 L34 460 V1390 L150 1300Z" f="#8A6242" w={9} /><path d="M112 490 V1340 M74 476 V1362" stroke={GO2} strokeWidth={6} /><Quang x={345} y={900} r={620} k={0.9} c="#FFC060" /><path d="M150 1306 H540 L760 2100 H40Z" fill="#FFC870" opacity={0.28} />
  {has("gam") && <Ng who="gamLe" x={345} y={1330} size={800} e={has("khoc") ? "cry" : "sad"} p={has("omMinh") ? "hug" : "idle"} />}
  <g>{[[960, 1330, 1], [1060, 1460, 1.3], [-10, 1500, 1]].map(([x, y, s], i) => <path key={i} d="M-110 0 Q-130 -70 -70 -90 Q-40 -150 20 -110 Q90 -130 110 0Z" transform={`translate(${x} ${y}) scale(${s})`} fill="#1E4238" stroke={LN} strokeWidth={6} />)}</g><Bui n={14} c="#D8F0A8" o={0.7} /><Oi k={0.36} /></g>; };
export const PHONG_BG: Record<string, BgTap> = {
  congQuaPhong: { label: "Phòng trọ sau quán cơm: vách ván kín không cửa sổ, hai giường tầng hai bên, chiếu giữa, lon lá trên thùng gỗ (đứng y≈1560–1720)", variants: { pin: "tối, ánh đèn pin rọi vách", v1: "một vạch than", v40: "vài chục vạch", v300: "ba trăm vạch", v700: "bảy trăm vạch", kin: "kín vách đúng 1007 vạch", suong: "lá đọng sương", chuaLa: "chưa có lon lá" }, render: (v) => <Phong variant={v} /> },
  congQuaGiuong: { label: "Ngang giường tầng dưới: vách ván sát lưng, đáy giường trên ở đỉnh khung (ngồi trên nệm y≈1560)", variants: { dem: "đêm, đèn vàng", dang: "đang vạch vạch đầu tiên (hiện dần)", v40: "vài chục vạch", v300: "ba trăm vạch", v700: "bảy trăm vạch", kin: "kín 1007 vạch", la: "kệ nhỏ có lon lá bên phải", suong: "lá đọng sương", gam: "chăn của Gấm", trong: "bỏ chăn bên phải", xoa: "Gấm ngồi xoa lưng Mây nằm khóc (vẽ sẵn)" }, render: (v) => <Giuong variant={v} /> },
  congQuaCua: { label: "Cửa sau quán, then sắt to, nhìn từ trong (đứng y≈1600–1720)", variants: { dem: "đêm", he: "cửa hé một người lọt, then rơi, đường núi mờ sương", toang: "cửa mở toang, đường núi sáng trăng", khongThen: "then không ở dưới đất" }, render: (v) => <Cua variant={v} /> },
  congQuaNgoaiCua: { label: "Ngoài cửa sau, đêm trăng, nhìn vào khung cửa sáng đèn (đứng x≈0.74, y≈1700)", variants: { gam: "Gấm áo nâu đứng trong khung cửa", khoc: "Gấm khóc", omMinh: "Gấm ôm lấy mình" }, render: (v) => <NgoaiCua variant={v} /> },
};

