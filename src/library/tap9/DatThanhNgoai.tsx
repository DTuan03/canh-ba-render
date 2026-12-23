import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bat, Bui, Chu, clamp, Co, Dam, Dat, Dep, type Dong, DongDat, Gay, type Gio, gioOf, GocMit, H, Ho, Khoi, LN, LuyTre, MauDia, MAU, Mit, Nap, Ng, NhaXa, P, PhuPhuc, Quang, R, r01, Troi, useHas, useUid, W, Xeng } from "./DatThanhChung";

/* NGOÀI TRỜI tập "Đất Thánh chọn": ruộng, bãi hoang, lễ động thổ, mép bãi, nhà mẹ có cây mít, phố mới, đầu làng, chợ đồ cũ, dãy trọ, nghĩa trang làng. */
const GO = "#8A5A34", GO2 = "#5E3A20", DO_ = "#C23A24", VG = "#E9B32E";
/** cờ đuôi nheo ngũ sắc trên cột tre */
const Co5: React.FC<{ x: number; y: number; h: number; c: string; s?: number }> = ({ x, y, h, c, s = 1 }) => { const f = useCurrentFrame(), w = Math.sin(f / 9 + x) * 12; return <g><path d={`M${x} ${y} V${y - h}`} stroke={LN} strokeWidth={14 * s} /><path d={`M${x} ${y} V${y - h}`} stroke="#C8A050" strokeWidth={8 * s} /><path d={`M${x} ${y - h} Q${x + 60 * s} ${y - h - 20 + w} ${x + 130 * s} ${y - h + 30 + w} Q${x + 70 * s} ${y - h + 40} ${x} ${y - h + 90 * s}Z`} fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" /></g>; };
/** bảng quy hoạch dựng ngoài bãi (hư cấu) */
const Bang: React.FC<{ x: number; y: number; s?: number; gia?: string }> = ({ x, y, s = 1, gia = "18 TRIỆU/M²" }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-170, 170].map((a) => <R key={a} x={a - 11} y={-160} w={22} h={330} f="#8E9AA2" k={6} />)}<R x={-240} y={-520} w={480} h={380} f="#FFF8E4" k={9} r={6} /><rect x={-240} y={-520} width={480} height={86} fill={DO_} stroke={LN} strokeWidth={7} /><Chu x={0} y={-458} s={50} b={900} c="#FFE9A0" a="middle" w={420}>ĐẤT THÁNH CHỌN</Chu>
  {Array.from({ length: 18 }).map((_, i) => <rect key={i} x={-214 + (i % 6) * 72} y={-414 + Math.floor(i / 6) * 58 + (i > 11 ? 18 : 0)} width={64} height={50} fill={["#F2B8A0", "#F8DC90", "#B8D8A0", "#A8D0E0"][(i * 7) % 4]} stroke={LN} strokeWidth={4} />)}<rect x={-240} y={-206} width={480} height={66} fill={VG} stroke={LN} strokeWidth={7} /><Chu x={0} y={-158} s={46} b={900} c="#7A1A10" a="middle">{gia}</Chu></g>;
/** rạp bạt vàng, đỉnh hồi nhọn; gốc = giữa chân, rộng 760 */
const Rap: React.FC<{ x: number; y: number; s?: number; chu?: boolean; ban?: boolean }> = ({ x, y, s = 1, chu = true, ban = true }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-350} y={-430} width={700} height={430} fill="#B8741E" stroke={LN} strokeWidth={6} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-350 + i * 70} -430 h70 v430 h-70Z`} fill={i % 2 ? "#E8A83A" : "#D08E28"} stroke={LN} strokeWidth={4} />)}
  {ban && <g><P d="M-190 -150 H190 V0 H-190Z" f={DO_} w={7} /><path d="M-190 -112 H190" stroke={VG} strokeWidth={9} />{[-120, -40, 40, 120].map((a) => <path key={a} d={`M${a - 24} -56 q12 -26 24 0 t24 0`} stroke={VG} strokeWidth={6} fill="none" />)}{[-140, 140].map((a) => <g key={a}><path d={`M${a - 34} -150 q34 34 68 0Z`} fill="#F4F0E4" stroke={LN} strokeWidth={5} />{[[-16, -164], [16, -164], [0, -188]].map(([p, q], i) => <circle key={i} cx={a + p} cy={q} r={18} fill={i % 2 ? "#F08A2C" : "#E8C03A"} stroke={LN} strokeWidth={4} />)}</g>)}<g transform="translate(0 -150)"><path d="M-30 0 L-38 -44 H38 L30 0Z" fill="#E8EEF0" stroke={LN} strokeWidth={5} />{[-12, 0, 12].map((a) => <path key={a} d={`M${a} -44 V-104`} stroke="#B8322A" strokeWidth={5} />)}<Khoi x={0} y={-108} h={170} o={0.4} w={6} /></g>{[-74, 74].map((a) => <g key={a}><path d={`M${a - 12} -150 l3 -46 h18 l3 46Z`} fill="#3E68B4" stroke={LN} strokeWidth={4} />{[-18, 0, 18].map((k) => <circle key={k} cx={a + k} cy={-214 - (k ? 0 : 14)} r={15} fill="#F2B0C0" stroke={LN} strokeWidth={4} />)}</g>)}</g>}
  {[-350, 350].map((a) => <R key={a} x={a - 13} y={-440} w={26} h={440} f="#D8DCE0" k={6} />)}
  <P d="M-420 -420 L-250 -600 H250 L420 -420Z" f="#F2C040" w={8} />{[-250, -125, 0, 125, 250].map((a) => <path key={a} d={`M${a} -596 L${a * 1.62} -424`} stroke="#B8781A" strokeWidth={6} />)}{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-420 + i * 70} -424 h70 l${-8 + Math.sin(f / 10 + i) * 3} 48 q-27 26 -54 0Z`} fill={i % 2 ? "#FFF2C8" : DO_} stroke={LN} strokeWidth={5} strokeLinejoin="round" />)}
  {chu && <g><R x={-250} y={-560} w={500} h={104} f={DO_} k={7} r={8} /><Chu x={0} y={-490} s={62} b={900} c="#FFE9A0" a="middle" w={440}>LỄ ĐỘNG THỔ</Chu></g>}</g>; };

/** RUỘNG đi xem đất: ruộng nước, bờ, trâu. Người đứng y≈1690 */
const Ruong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), f = useCurrentFrame(), c = MAU[g];
  return (
    <g><Troi g={g} y={940} /><LuyTre g={g} y={944} x0={380} /><NhaXa x={170} y={952} s={1.1} /><NhaXa x={330} y={948} s={0.7} />
      <rect y={940} width={W} height={H} fill="#7FB850" /><path d="M0 942 H1080" stroke={LN} strokeWidth={5} />
      {/* thửa ruộng nước và ruộng lúa */}
      <P d="M-20 1010 H620 L700 1190 H-20Z" f="#A8D4D4" w={6} /><P d="M660 1010 H1100 V1190 H748Z" f="#8CC84E" w={6} /><P d="M-20 1230 H500 L470 1500 H-20Z" f="#8CC84E" w={6} /><P d="M560 1230 H1100 V1500 H560Z" f="#9CCFD2" w={6} />
      {Array.from({ length: 60 }).map((_, i) => { const a = i % 2, x = a ? 680 + r01(i, 1) * 400 : r01(i, 1) * 470, y = a ? 1040 + r01(i, 2) * 140 : 1260 + r01(i, 2) * 220, k = a ? 0.7 : 1.1; return <path key={i} d={`M${x} ${y} q${-10 + Math.sin(f / 18 + i) * 4} ${-22 * k} ${-14 * k} ${-36 * k} M${x} ${y} q4 ${-24 * k} ${2 + Math.sin(f / 18 + i) * 4} ${-42 * k} M${x} ${y} q10 ${-20 * k} ${16 * k} ${-32 * k}`} stroke="#4E8A2A" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {[[120, 1070], [380, 1130], [700, 1290], [900, 1400]].map(([x, y], i) => <path key={i} d={`M${x + Math.sin(f / 20 + i) * 10} ${y} h120 M${x + 40} ${y + 24} h70`} stroke="#E8F8F4" strokeWidth={6} strokeLinecap="round" />)}
      {/* trâu */}
      <g transform="translate(250 1150)"><P d="M-90 0 V-40 Q-110 -96 -40 -100 H40 Q84 -100 92 -60 L120 -74 L134 -50 L110 -24 L78 -34 V0 H58 V-30 H-56 V0Z" f="#5A5460" w={6} /><path d="M104 -70 q-14 -34 20 -44 M122 -70 q30 -14 26 -42" stroke={LN} strokeWidth={8} fill="none" /></g>
      <rect y={1500} width={W} height={440} fill={c.dat[1]} /><path d="M0 1500 Q300 1480 560 1502 T1080 1496" stroke={LN} strokeWidth={7} fill="none" /><path d="M0 1500 Q300 1480 560 1502 T1080 1496 V1540 Q700 1560 400 1538 T0 1548Z" fill="#7FA83E" />
      {Array.from({ length: 14 }).map((_, i) => <Co key={i} x={i * 84} y={1540 + (i % 3) * 12} s={0.34} c={c.co} seed={i} />)}{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={r01(i, 1) * W} cy={1620 + r01(i, 2) * 280} rx={24} ry={9} fill="#8A5E2E" />)}
      <Co x={40} y={1920} s={1.5} c={c.co} seed={3} hoa /><Co x={1040} y={1900} s={1.3} c={c.co} seed={9} />
      {has("nap") && <g><Ng who="hung" x={150} y={1960} size={1100} back /><Co x={-10} y={1930} s={2.2} c={c.co} seed={4} /><Co x={330} y={1950} s={1.8} c={c.co} seed={5} /></g>}
      {has("cong") && <g><P d="M-20 1500 V1180 H200 V1500Z" f="#E8D0A0" w={7} /><P d="M-40 1190 H226 L200 1130 H-20Z" f="#B8543E" w={7} /></g>}
    </g>
  );
};

/** BÃI HOANG cuối làng: cỏ lút gối, núi đá vôi. Người đứng y≈1700, dùng thêm front "grass". may = máy ủi san bia trong đêm */
const Bai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), f = useCurrentFrame(), c = MAU[g], dem = g === "dem";
  return (
    <g>{has("duong") ? <g><g transform="translate(1080 0) scale(-1 1)"><Troi g={g} y={960} /></g><rect y={700} width={W} height={280} fill="#D88A60" opacity={0.35} /><LuyTre g={g} y={880} x0={-40} x1={420} h={110} /><P d="M-20 980 V880 H1100 V980Z" f="#8A6A58" w={7} /><path d="M-20 886 H1100" stroke="#E8C0A0" strokeWidth={8} />{[130, 520, 910].map((x) => <g key={x}><path d={`M${x} 890 V430 M${x - 60} 470 h120`} stroke={LN} strokeWidth={17} /><path d={`M${x} 470 q200 70 390 0 M${x - 390} 470 q200 70 390 0`} stroke={LN} strokeWidth={5} fill="none" /></g>)}
        <g transform="translate(300 892) scale(.86)"><P d="M-190 -10 V-86 Q-180 -106 -120 -110 L-70 -178 H70 L124 -110 Q184 -102 194 -72 V-10Z" f="#F0EEE6" w={8} /><P d="M-96 -114 L-58 -160 H-8 V-114Z M8 -114 V-160 H60 L98 -114Z" f="#6A8A9A" w={6} />{[-116, 116].map((a) => <g key={a}><circle cx={a} cy={-10} r={38} fill="#1A1820" stroke={LN} strokeWidth={6} /><circle cx={a} cy={-10} r={16} fill="#B8C0C8" /></g>)}</g>
        <g transform="translate(700 1080) rotate(-4)"><R x={-9} y={-120} w={18} h={150} f={GO} k={5} /><R x={-130} y={-230} w={260} h={120} f="#FFF4D8" k={8} /><Chu x={0} y={-150} s={54} b={900} c="#C2281E" a="middle" w={220}>BÁN ĐẤT</Chu></g></g>
      : <g><Troi g={g} y={960} /><LuyTre g={g} y={966} h={150} /><NhaXa x={930} y={968} s={0.7} toi={dem} den={dem} /></g>}
      <Dat g={g} y={has("duong") ? 976 : 960} ram={has("may") ? 0.25 : has("thua") ? 0.5 : 1} cao={has("may") ? 0.5 : 1} />
      {/* cỏ mọc thành từng luống đều: người xem tinh mắt mới thấy */}
      {!has("may") && [1040, 1120, 1230].map((y, k) => <g key={y} opacity={0.5}>{Array.from({ length: 7 - k }).map((_, i) => <ellipse key={i} cx={90 + k * 26 + i * (150 + k * 30)} cy={y} rx={44 + k * 12} ry={9 + k * 3} fill={c.co[2]} />)}</g>)}
      {has("ho") && <g><DongDat x={860} y={1520} s={0.85} toi /><Ho x={600} y={1600} s={0.8} toi /><g transform="translate(300 1600)"><Quang x={0} y={-70} r={420} k={1.3} c="#FFB050" /><P d="M-34 0 H34 L28 -20 H-28Z M-24 -20 V-96 H24 V-20Z M-34 -96 H34 L18 -122 H-18Z" f="#5A6A70" w={6} /><rect x={-20} y={-92} width={40} height={68} fill="#FFD870" /><path d={`M0 -32 q-14 -20 ${Math.sin(f / 4) * 3} -44 q16 24 0 44Z`} fill="#FF8A2C" /><path d="M-26 -120 Q0 -190 26 -120" stroke={LN} strokeWidth={6} fill="none" /></g></g>}
      {has("may") && <g>
        <path d="M600 1170 L-60 980 V1580Z" fill="#FFE8A0" opacity={0.28} />
        {/* máy ủi */}
        <g transform={`translate(${730 + Math.sin(f / 3) * 2} 1340) scale(1.2)`}><P d="M-150 0 Q-190 -40 -150 -80 H170 Q210 -40 170 0Z" f="#2A2630" w={8} />{[-120, -50, 20, 90, 144].map((a) => <circle key={a} cx={a} cy={-40} r={25} fill="#6A6470" stroke={LN} strokeWidth={6} />)}<P d="M-140 -80 V-170 H-10 V-290 H130 V-80Z" f="#E8A020" w={8} /><R x={16} y={-268} w={88} h={90} f="#4A5A70" k={6} /><path d="M56 -200 q0 -30 22 -30 q22 0 22 30 v22 h-44Z" fill="#17131A" /><P d="M-130 -130 L-230 -60 M-130 -40 L-230 -30" w={16} /><P d="M-236 -170 Q-290 -90 -244 6 H-216 Q-250 -90 -206 -170Z" f="#8A94A0" w={8} /><circle cx={-120} cy={-150} r={17} fill="#FFF4B0" stroke={LN} strokeWidth={6} /><Quang x={-120} y={-150} r={260} k={1.5} c="#FFE080" /><P d="M100 -290 V-350" w={14} /><Khoi x={100} y={-350} h={260} o={0.35} w={16} /></g>
        {/* bia mộ nhỏ bị xô đổ, không có chữ */}
        {[[90, 1180, -14, 0.8], [240, 1130, 6, 0.6], [360, 1260, 64, 0.9], [180, 1380, -70, 1.1], [420, 1420, 82, 1.2], [60, 1500, 24, 1.2], [560, 1540, -78, 1.3], [300, 1580, 12, 1.4]].map(([x, y, r, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={6} rx={62} ry={15} fill="#4A3E36" stroke={LN} strokeWidth={4} /><g transform={`rotate(${r})`}><path d="M-30 0 V-70 Q0 -106 30 -70 V0Z" fill={i % 2 ? "#8A8E96" : "#A0A4A8"} stroke={LN} strokeWidth={6} /><path d="M-16 -62 V-14 M0 -66 V-14" stroke="#6A6E76" strokeWidth={5} /></g></g>)}
      </g>}
      {dem && <rect width={W} height={H} fill="#060818" opacity={has("may") ? 0.02 : 0.2} />}
      {!dem && <Bui n={12} />}
    </g>
  );
};

const DONG: Dong[] = [["k2", 90, 1300, 420, "happy", "idle"], ["k5", 210, 1290, 410, "happy", "hold"], ["k9", 330, 1305, 430, "neutral", "idle"], ["k3", 450, 1290, 400, "happy", "hold"], ["k7", 760, 1290, 410, "neutral", "idle", true], ["k1", 880, 1300, 420, "happy", "hold", true], ["k4", 1000, 1296, 420, "happy", "idle", true]];
const DONG2: Dong[] = [["k6", 60, 1430, 540, "happy", "hold"], ["k8", 200, 1420, 530, "neutral", "idle"], ["k2", 900, 1420, 530, "happy", "idle", true], ["k5", 1030, 1436, 540, "happy", "hold", true]];
const doi = (d: Dong[], e: Dong[4], p: Dong[5]): Dong[] => d.map(([w, x, y, s, , , l]) => [w, x, y, s, e, p, l]);
/** LỄ ĐỘNG THỔ ban ngày: rạp vàng, cờ, bảng quy hoạch, HỐ ĐÀO giữa (x≈540, y≈1500). Người quỳ, đứng bên hố y≈1700.
 * dong = khách đứng · dt = giơ điện thoại · quy = quỳ lạy · lui = lùi lại sợ · chan = chân đất, dép xếp quanh · tieu / tieu3 = lộ nắp tiểu · gan = phóng gần · tho = hai người thợ */
const Le: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g: Gio = has("chieu") ? "chieu" : "ngay", f = useCurrentFrame(), chan = has("chan");
  let d1 = DONG, d2 = DONG2;
  if (has("dt")) { d1 = doi(DONG, "surprised", "wave"); d2 = doi(DONG2, "surprised", "wave"); }
  if (has("quy")) { d1 = doi(DONG, "happy", "kneel"); d2 = doi(DONG2, "sad", "kneel"); }
  if (has("lui")) { d1 = doi(DONG, "surprised", "hug"); d2 = doi(DONG2, "surprised", "scared"); }
  if (chan) { d1 = doi(DONG, "sad", "bow"); d2 = doi(DONG2, "sad", "bow"); }
  return (
    <g transform={has("gan") ? "translate(-216 -560) scale(1.4)" : undefined}>
      <Troi g={g} y={960} /><LuyTre g={g} y={966} /><Dat g={g} y={960} ram={0.35} cao={0.5} />
      {[["#D8322A", -10, 640], ["#3E9A52", 90, 560], ["#F2F0E6", 1000, 640], ["#3E78C0", 930, 540]].map(([c, x, h], i) => <Co5 key={i} x={x as number} y={1180} h={h as number} c={c as string} s={0.9} />)}
      <Rap x={420} y={1200} s={0.92} /><Bang x={890} y={1180} s={0.66} />
      {/* dây cờ nhỏ */}
      <path d="M0 600 Q300 690 560 610 T1080 590" stroke={LN} strokeWidth={4} fill="none" />{Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M${i * 64 + 8} ${628 + Math.sin(i * 0.75) * 24} h36 l-18 ${46 + Math.sin(f / 8 + i) * 4}Z`} fill={["#D8322A", "#F2C040", "#3E9A52", "#3E78C0", "#F4F0E4"][i % 5]} stroke={LN} strokeWidth={4} strokeLinejoin="round" />)}
      {(has("dong") || has("dt") || has("quy") || has("lui") || chan) && <g><Dam ds={d1} chan={chan} /><Dam ds={d2} chan={chan} />{has("dt") && [...d1, ...d2].map(([, x, y, s, , , l], i) => { const k = l ? 1 : -1; return <g key={i} transform={`translate(${x - k * s * 0.175 * -1} ${y - s * 0.84}) scale(${s / 540})`}><rect x={-19} y={-34} width={38} height={66} rx={7} fill="#17131A" stroke={LN} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} fill="#BFE4F4" /></g>; })}</g>}
      {has("tho") && <g><Ng who="tho1" x={210} y={1610} size={600} p="hold" e="neutral" /><Ng who="tho2" x={880} y={1600} size={600} p="hold" flip seed={4} e={has("lui") ? "surprised" : "neutral"} /></g>}
      {has("dau") ? <g><path d="M470 1560 L610 1620 M610 1560 L470 1620" stroke={LN} strokeWidth={26} strokeLinecap="round" /><path d="M470 1560 L610 1620 M610 1560 L470 1620" stroke="#F4F0E4" strokeWidth={15} strokeLinecap="round" /></g>
        : !has("khong") && <g><DongDat x={850} y={1560} s={0.95} /><Ho x={530} y={1580} s={0.95}>{(has("tieu") || has("tieu3")) && <g><Nap x={0} y={24} s={0.48} dat />{has("tieu3") && <g><Nap x={-236} y={28} s={0.46} dat /><Nap x={236} y={20} s={0.46} dat /></g>}</g>}</Ho>{!has("tho") && !has("xengKhong") && <Xeng x={930} y={1530} s={0.8} r={14} />}</g>}
      {has("bat") && <Bat x={530} y={1745} s={0.62} tro huong={3} dai={has("tan") ? 0.3 : 0.62} dat />}
      {has("gayNam") && <Gay x={1010} y={1770} s={0.62} r={-83} />}
      {chan && <g>{[[90, 1500, "quai", "#3E6A9A"], [230, 1512, "to", ""], [860, 1500, "guoc", "#C23A24"], [1000, 1512, "giay", ""], [60, 1640, "tre", "#E86A8A"], [960, 1680, "quai", "#5A8A3E"]].map(([x, y, k, c], i) => <Dep key={i} x={x as number} y={y as number} s={0.46} k={k as "to"} c={c as string} r={(i % 3) * 8 - 8} />)}</g>}
      <Bui n={10} c="#FFF2C0" />
    </g>
  );
};

const NG1: Dong[] = [["k8", 70, 1290, 410, "neutral", "idle"], ["k6", 190, 1300, 420, "happy", "hold"], ["k4", 320, 1290, 420, "neutral", "idle"], ["k3", 700, 1290, 400, "happy", "hold", true], ["k5", 820, 1300, 420, "happy", "idle", true], ["k7", 930, 1292, 420, "neutral", "hold", true]];
const NG2: Dong[] = [["k1", 60, 1430, 540, "happy", "hold"], ["k9", 1010, 1430, 550, "neutral", "idle", true]];
/** LỄ ĐỘNG THỔ nhìn NGƯỢC: từ dưới rạp nhìn ra làng */
const Nguoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), chan = has("chan"), g: Gio = "ngay";
  const [e, p]: [Dong[4], Dong[5]] = has("quy") ? ["happy", "kneel"] : has("lui") ? ["surprised", "hug"] : chan ? ["sad", "bow"] : ["neutral", "idle"];
  const d = [...NG1, ...NG2].map((x) => (has("quy") || has("lui") || chan ? doi([x], e, p)[0] : x));
  return (
    <g><rect width={W} height={1000} fill="#F4E4B8" /><rect width={W} height={620} fill="#BFE0E4" />{[[180, 420, 1.1], [760, 520, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + Math.sin(f / 70 + i) * 14} ${y}) scale(${s})`} d="M-120 30 Q-150 -20 -90 -26 Q-70 -80 0 -62 Q50 -96 90 -40 Q150 -40 130 20 Q120 36 90 34 H-90 Q-112 38 -120 30Z" fill="#fff" opacity={0.8} />)}
      <LuyTre g={g} y={960} h={230} /><rect y={920} width={W} height={120} fill={MAU.ngay.tre[1]} />{[[90, 1000, 1.3], [330, 990, 1.1], [860, 996, 1.25], [1040, 1006, 1]].map(([x, y, s], i) => <NhaXa key={i} x={x} y={y} s={s} />)}
      <g transform="translate(590 1010) scale(.62)"><P d="M-130 0 V-300 H-60 V0Z M60 0 V-300 H130 V0Z" f="#D8A070" w={9} /><P d="M-160 -290 V-380 H160 V-290Z" f="#E8C48A" w={9} /><P d="M-180 -372 L-130 -440 H130 L180 -372Z" f="#A84A34" w={9} /></g>
      <Dat g={g} y={1000} ram={0.3} cao={0.5} />
      {[[150, "#C8D0D8"], [420, "#B8402E"], [880, "#34506E"]].map(([x, c], i) => <g key={i} transform={`translate(${x} 1110) scale(.62)`}><P d="M-190 -10 V-86 Q-180 -106 -120 -110 L-70 -178 H70 L124 -110 Q184 -102 194 -72 V-10Z" f={c as string} w={8} /><P d="M-96 -114 L-58 -160 H-8 V-114Z M8 -114 V-160 H60 L98 -114Z" f="#CFE4EC" w={6} />{[-116, 116].map((a) => <g key={a}><circle cx={a} cy={-10} r={38} fill="#1A1820" stroke={LN} strokeWidth={6} /><circle cx={a} cy={-10} r={16} fill="#B8C0C8" /></g>)}</g>)}
      {has("cu") && <Ng who="cu" x={600} y={1190} size={400} e="sad" p="hold" prop="tap:datThanhBaToong" />}
      {Array.from({ length: 15 }).map((_, i) => <g key={i}><path d={`M${i * 78 - 6} 1190 V1070`} stroke={LN} strokeWidth={19} /><path d={`M${i * 78 - 6} 1190 V1070`} stroke="#C8A050" strokeWidth={11} /></g>)}{[1100, 1150].map((y) => <g key={y}><path d={`M-10 ${y} H1090`} stroke={LN} strokeWidth={17} /><path d={`M-10 ${y} H1090`} stroke="#DDBB6A" strokeWidth={9} /></g>)}
      <Dam ds={d} chan={chan} />
      {has("tho") && <g><Ng who="tho1" x={250} y={1600} size={600} p="hold" seed={2} /><Ng who="tho2" x={890} y={1604} size={600} p="hold" flip seed={4} /></g>}
      <DongDat x={210} y={1570} s={0.9} /><Ho x={570} y={1580} s={0.95}>{(has("tieu") || has("tieu3")) && <g><Nap x={0} y={24} s={0.48} dat />{has("tieu3") && <g><Nap x={-236} y={28} s={0.46} dat /><Nap x={236} y={20} s={0.46} dat /></g>}</g>}</Ho>
      {has("bat") && <Bat x={760} y={1715} s={0.56} tro huong={3} dai={has("tan") ? 0.3 : 0.62} dat />}
      {has("gayNam") && <Gay x={1030} y={1790} s={0.66} r={-84} />}{has("lay") && <PhuPhuc x={300} y={1715} s={0.86} />}
      {/* mép rạp phía trên và cột rạp sát ống kính */}
      <P d="M-20 -20 H1100 V96 H-20Z" f="#F2C040" w={8} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 112 - 20} 92 h112 l${-10 + Math.sin(f / 10 + i) * 4} 74 q-46 40 -92 0Z`} fill={i % 2 ? "#FFF2C8" : DO_} stroke={LN} strokeWidth={7} strokeLinejoin="round" />)}<P d="M1010 90 H1056 V1940 H1010Z" f="#D8DCE0" w={8} /><path d="M1024 100 V1930" stroke="#fff" strokeWidth={8} />
      <Bui n={10} c="#FFF2C0" />
    </g>
  );
};

/** ĐÀN LỄ trong rạp vàng: giá Mẫu Địa trùm khăn phủ diện ngồi yên, hầu dâng hai bên, cung văn cạnh chiếu */
const Dan: React.FC = () => { const id = useUid(), f = useCurrentFrame(); return (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C87A1E" /><stop offset="100%" stopColor="#F2BC4A" /></linearGradient></defs><rect width={W} height={H} fill={`url(#${id})`} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 90 - 20} 0 q24 520 0 1120`} stroke="#A8641A" strokeWidth={9} fill="none" opacity={0.6} />)}
    <path d="M0 0 H1080 V150 Q940 250 810 150 Q670 250 540 150 Q400 250 270 150 Q130 250 0 150Z" fill={DO_} stroke={LN} strokeWidth={9} /><path d="M0 134 Q130 234 270 134 Q400 234 540 134 Q670 234 810 134 Q940 234 1080 134" stroke="#FFD860" strokeWidth={9} fill="none" />{[0, 270, 540, 810, 1080].map((x) => <g key={x}><path d={`M${x} 130 v${110 + Math.sin(f / 15 + x) * 6}`} stroke="#FFD860" strokeWidth={14} /><circle cx={x} cy={136} r={22} fill="#FFD860" stroke={LN} strokeWidth={6} /></g>)}
    {/* ban lễ sắc vàng */}
    <P d="M150 1010 V620 H930 V1010Z" f="#8E3A1E" w={9} />{[[250, 620, 580, 80], [200, 720, 680, 90]].map(([x, y, w, h], i) => <g key={i}><R x={x} y={y - 60} w={w} h={h} f={["#E8B83A", "#D89A28"][i]} k={7} /><path d={`M${x} ${y - 36} H${x + w}`} stroke="#FFF0B0" strokeWidth={6} /></g>)}<P d="M130 800 H950 V1040 H130Z" f="#C89028" w={9} /><path d="M130 846 H950" stroke="#FFF0B0" strokeWidth={9} />{[230, 385, 540, 695, 850].map((x) => <g key={x} transform={`translate(${x} 946)`}><circle r={40} fill="none" stroke="#FFF0B0" strokeWidth={6} /><path d="M-22 4 q11 -24 22 0 t22 0" stroke="#FFF0B0" strokeWidth={6} fill="none" /></g>)}
    <g transform="translate(540 560)"><path d="M-70 0 L-54 -170 Q0 -220 54 -170 L70 0Z" fill="#A8301E" stroke={LN} strokeWidth={8} /><path d="M-44 -14 L-34 -148 Q0 -180 34 -148 L44 -14Z" fill="#FFD860" stroke={LN} strokeWidth={5} /><path d="M-20 -110 h40 M-24 -76 h48 M-26 -42 h52" stroke="#A8301E" strokeWidth={7} /></g>
    {[260, 820].map((x) => <g key={x} transform={`translate(${x} 800)`}><path d="M-46 0 q46 44 92 0Z" fill="#F4F0E4" stroke={LN} strokeWidth={6} transform="translate(0 -30)" />{[[-28, -46], [28, -46], [0, -46], [-14, -82], [14, -82], [0, -114]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={22} fill={["#F2C03A", "#F08A2C", "#D8402E"][i % 3]} stroke={LN} strokeWidth={5} />)}</g>)}
    {[390, 690].map((x) => <g key={x}><R x={x - 11} y={690} w={22} h={110} f="#F4EEDC" k={5} /><Quang x={x} y={664} r={190} k={1.1} /><path d={`M${x} 690 q-17 -26 ${Math.sin(f / 4 + x) * 4} -56 q19 30 0 56Z`} fill="#FF9A2C" stroke={LN} strokeWidth={4} /></g>)}
    <Bat x={540} y={802} s={0.36} tro huong={0} /><Khoi x={540} y={690} h={420} o={0.32} w={12} />
    {/* chiếu */}
    <rect y={1040} width={W} height={H} fill="#B8803E" /><path d="M0 1040 H1080" stroke={LN} strokeWidth={8} /><P d="M150 1120 H930 L1050 1660 H30Z" f="#E8D08A" w={9} /><path d="M178 1144 H902 L1010 1632 H70Z" fill="none" stroke={DO_} strokeWidth={10} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${210 + i * 55} 1150 L${120 + i * 70} 1628`} stroke="#C8A85A" strokeWidth={5} />)}
    <MauDia x={540} y={1500} s={1.06} />
    <Ng who="hd1" x={210} y={1560} size={760} p="kneel" /><Ng who="hd2" x={866} y={1550} size={760} p="kneel" flip seed={3} />
    <Ng who="cv" x={90} y={1880} size={760} p="sit" e="neutral" seed={5} /><Ng who="cv2" x={330} y={1910} size={740} p="sit" e="neutral" seed={8} />
  </g>); };

/** MÉP BÃI: hàng rào tre, rạp vàng xa bên phải; cụ già đứng ngoài rào (cu). Người đứng y≈1700 */
const Mep: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g: Gio = "ngay";
  return (
    <g><Troi g={g} y={900} /><LuyTre g={g} y={906} /><Dat g={g} y={900} ram={0.6} cao={0.6} /><Rap x={700} y={1080} s={0.5} /><Bang x={970} y={1070} s={0.34} />{["#D8322A", "#3E9A52", "#3E78C0"].map((c, i) => <Co5 key={c} x={430 + i * 30 - 40} y={1070} h={300 - i * 40} c={c} s={0.5} />)}
      <Dam ds={[["k2", 460, 1130, 210], ["k5", 520, 1140, 210, "happy"], ["k9", 580, 1134, 216], ["k1", 830, 1140, 214, "happy"], ["k4", 890, 1130, 210], ["k6", 650, 1150, 220, "happy"], ["k8", 760, 1146, 214]]} />
      {/* lối mòn vào bãi và ranh cỏ */}
      <path d="M560 1140 H700 Q760 1400 1010 1940 H40 Q440 1400 560 1140Z" fill="#E8C47A" stroke={LN} strokeWidth={6} /><path d="M600 1150 Q560 1500 380 1900 M660 1150 Q720 1500 760 1900" stroke="#B88A44" strokeWidth={12} fill="none" opacity={0.6} />
      {/* rào tre bên trái */}
      <g>{Array.from({ length: 7 }).map((_, i) => { const x = -20 + i * 78, y = 1500 - i * 48, h = 330 - i * 26; return <g key={i}><path d={`M${x} ${y} V${y - h}`} stroke={LN} strokeWidth={27 - i * 2} /><path d={`M${x} ${y} V${y - h}`} stroke="#C8A050" strokeWidth={17 - i * 1.6} /></g>; })}{[90, 220].map((k) => <g key={k}><path d={`M-30 ${1510 - k} L470 ${1216 - k * 0.55}`} stroke={LN} strokeWidth={22} /><path d={`M-30 ${1510 - k} L470 ${1216 - k * 0.55}`} stroke="#DDBB6A" strokeWidth={13} /></g>)}</g>
      {has("cu") && <Ng who="cu" x={130} y={1500} size={640} e="sad" p="hold" prop="tap:datThanhBaToong" />}
      {has("dep") && <g><Dep x={330} y={1800} s={0.62} k="quai" c="#7A5234" r={-10} /><Dep x={520} y={1822} s={0.62} k="to" r={6} /></g>}
      <Bui n={12} />
    </g>
  );
};

/** NHÀ MẸ: nhà ngói ba gian, hiên gạch, CÂY MÍT bên phải (x≈860). Mẹ ngồi hiên x≈0,36 y≈1560. chat = thợ chặt mít · pha = nhà đã phá, còn GỐC MÍT CỤT (x≈0,5 y≈1500), tường mới đang xây */
const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), f = useCurrentFrame(), dem = g === "dem";
  const v = dem ? "#7A6A5E" : "#F2DCA8", n = dem ? "#5A2E30" : "#B8523A";
  if (has("sap")) return (
    <g><Troi g="chieu" y={980} /><LuyTre g="chieu" y={990} h={170} /><Dat g="chieu" y={986} ram={0.2} cao={0.5} />
      <P d="M-20 1360 V760 L70 720 L110 860 L210 820 L230 1010 L330 1040 L350 1360Z" f={v} w={9} /><R x={60} y={920} w={90} h={150} f="#8EC0C8" k={7} />{[0, 1, 2].map((k) => <path key={k} d={`M${82 + k * 22} 920 V1070`} stroke={GO2} strokeWidth={7} />)}<P d="M-40 780 L-20 560 L120 520 L200 700 L90 740Z" f={n} w={9} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-10 + i * 40} ${570 - i * 10} L${10 + i * 44} 740`} stroke="#000" strokeOpacity={0.25} strokeWidth={7} />)}
      <P d="M330 1360 L760 830 L792 856 L380 1370Z M480 1370 L560 720 L598 726 L530 1370Z M600 1370 L980 1010 L1004 1040 L650 1380Z" f={GO} w={8} />
      <P d="M150 1500 Q240 1300 420 1290 Q560 1190 720 1270 Q900 1260 1000 1400 Q1080 1440 1100 1520 Q700 1580 150 1500Z" f="#A8684A" w={9} />{Array.from({ length: 64 }).map((_, i) => { const u = r01(i, 1), x = 210 + u * 820, y = 1480 - r01(i, 2) * 190 * Math.sin(u * 3.0 + 0.1); return <g key={i} transform={`translate(${x} ${y}) rotate(${r01(i, 3) * 120 - 60})`}><path d="M-34 -14 Q0 -30 34 -14 V14 Q0 0 -34 14Z" fill={["#B8523A", "#D8704A", "#8E3A2A", "#F2DCA8"][i % 4]} stroke={LN} strokeWidth={5} /></g>; })}
      <g transform="translate(760 1330) rotate(-14)"><R x={-70} y={-200} w={140} h={250} f={GO} k={8} />{[0, 1, 2].map((k) => <path key={k} d={`M${-42 + k * 40} -184 V-40`} stroke={GO2} strokeWidth={8} />)}</g>
      {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={260 + i * 120 + Math.sin(f / 30 + i) * 26} cy={1240 - r01(i, 4) * 160 - ((f * 0.8 + i * 30) % 90)} r={70 + r01(i, 5) * 60} fill="#F0DCC0" opacity={0.16} />)}<Bui n={26} />
    </g>);
  if (has("pha")) return (
    <g><Troi g={g} y={1000} /><LuyTre g={g} y={1006} h={110} /><rect y={1000} width={W} height={200} fill={MAU[g].dat[1]} />
      {/* nhà mới của người ta: khung bê tông, giàn giáo */}
      <R x={500} y={420} w={620} h={760} f="#C8C4BC" k={9} />{[0, 1, 2].map((r) => <g key={r}><rect x={490} y={410 + r * 256} width={620} height={36} fill="#9A9690" stroke={LN} strokeWidth={6} />{[0, 1].map((k) => <R key={k} x={560 + k * 260} y={480 + r * 250} w={170} h={r === 2 ? 210 : 150} f="#5A5860" k={7} />)}</g>)}{Array.from({ length: 30 }).map((_, i) => <rect key={i} x={505 + (i % 10) * 60} y={1000 + Math.floor(i / 10) * 44} width={56} height={38} fill="#C8684A" stroke={LN} strokeWidth={4} opacity={i % 10 > 6 ? 1 : 0} />)}{[470, 660, 850, 1040].map((x) => <path key={x} d={`M${x} 1200 V360`} stroke={LN} strokeWidth={10} />)}{[540, 800, 1060].map((y) => <path key={y} d={`M460 ${y} H1080`} stroke="#C89850" strokeWidth={14} />)}<path d="M470 1060 L660 800 M850 800 L1040 540" stroke={LN} strokeWidth={8} />
      <Dat g={g} y={1180} ram={0.25} cao={0.5} />
      {/* tường rào mới */}
      <R x={-20} y={1010} w={430} h={210} f="#E8DCC4" k={8} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${20 + i * 104} 1010 v-70`} stroke={LN} strokeWidth={9} />)}<path d="M-20 950 H410" stroke={LN} strokeWidth={9} />
      <GocMit x={has("canh") ? 300 : 640} y={1580} s={1.15} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d="M-22 0 Q0 -17 22 0 Q0 17 -22 0Z" transform={`translate(${180 + r01(i, 1) * 800} ${1600 + r01(i, 2) * 220}) rotate(${r01(i, 3) * 180})`} fill={["#A8842E", "#7E6A2A", "#C89A3A"][i % 3]} stroke={LN} strokeWidth={3} />)}<Bui n={14} />
    </g>);
  const nga = has("chat") ? interpolate(f, [34, 78], [0, 24], clamp) : 0;
  return (
    <g><Troi g={g} y={980} /><LuyTre g={g} y={990} h={170} /><rect y={986} width={W} height={440} fill={MAU[g].dat[1]} />
      <P d="M30 1330 V760 H720 V1330Z" f={v} w={8} /><P d="M-40 780 L80 520 H670 L790 780Z" f={n} w={9} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${94 + i * 47} 526 L${-26 + i * 67} 776`} stroke="#000" strokeOpacity={0.2} strokeWidth={7} />)}{[600, 690].map((y, i) => <path key={y} d={`M${40 - i * 42} ${y} H${708 + i * 42}`} stroke="#000" strokeOpacity={0.15} strokeWidth={6} />)}<P d="M60 520 H690" s="#7A3426" w={24} />
      {/* cửa bức bàn, cửa sổ, đồ hiên */}
      <R x={250} y={880} w={260} h={450} f={dem ? "#F6B85A" : "#5A3420"} k={9} />{[190, 510].map((x) => <g key={x}><R x={x} y={880} w={62} h={450} f={GO} k={7} />{[0, 1, 2].map((k) => <path key={k} d={`M${x + 16 + k * 15} 900 V1080`} stroke={GO2} strokeWidth={6} />)}</g>)}{dem && <Quang x={380} y={1100} r={420} k={1.1} c="#FFC060" />}{!dem && <g><R x={300} y={1010} w={160} h={90} f="#8E3A24" k={6} /><path d="M330 1010 v-40 h100 v40" fill="none" stroke={VG} strokeWidth={7} /><circle cx={380} cy={1050} r={16} fill={VG} /></g>}
      <R x={74} y={920} w={88} h={150} f={dem ? "#F0A848" : "#8EC0C8"} k={7} />{[0, 1, 2].map((k) => <path key={k} d={`M${96 + k * 22} 920 V1070`} stroke={GO2} strokeWidth={7} />)}<g transform="translate(626 930)"><path d="M-54 60 Q0 -50 54 60Z" fill="#EBD59A" stroke={LN} strokeWidth={6} /><path d="M-30 40 Q0 -20 30 40" stroke="#B8985A" strokeWidth={4} fill="none" /></g><path d="M590 1040 h70 M600 1040 l-6 60 M650 1040 l6 60" stroke={LN} strokeWidth={6} />
      {[40, 236, 512, 700].map((x) => <R key={x} x={x - 14} y={770} w={28} h={560} f={dem ? "#4A3630" : GO} k={7} />)}
      <P d="M-20 1330 H780 V1400 H-20Z" f={dem ? "#5A4A48" : "#C87850"} w={8} /><Dat g={g} y={1400} ram={0.2} cao={0.5} />
      {/* chum nước, chổi, gà */}
      <g transform="translate(110 1450)"><P d="M-70 0 Q-110 -90 -56 -150 H56 Q110 -90 70 0Z" f="#7A4A2E" w={8} /><ellipse cy={-150} rx={58} ry={18} fill="#4A6A80" stroke={LN} strokeWidth={7} /><P d="M-20 -154 q20 -36 70 -22" s="#C8A050" w={10} /></g>
      {!has("chat") && !dem && [[600, 1560], [700, 1610]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${i ? -0.8 : 0.9} ${i ? 0.8 : 0.9})`}><P d="M-40 -10 Q-70 -50 -56 -76 Q-30 -40 10 -48 Q14 -90 40 -84 Q56 -76 44 -54 Q46 -4 0 4 Q-26 6 -40 -10Z" f={i ? "#F4E8D0" : "#C8682E"} w={5} /><path d="M54 -72 l16 8 l-16 6 M36 -84 q4 -18 14 -6 q10 -8 8 10" fill="#E8A020" stroke={LN} strokeWidth={4} /><path d="M-10 4 v22 M8 2 v24" stroke="#E8A020" strokeWidth={5} /></g>)}
      <Mit x={890} y={1520} s={1.06} toi={dem} nga={nga} />
      {has("chat") && <g><Ng who="k7" x={700} y={1640} size={700} p="wave" flip seed={2} /><g transform={`translate(${640 + Math.sin(f / 6) * 14} 1040) rotate(${Math.sin(f / 6) * 24})`}><P d="M-8 -20 V130 H8 V-20Z" f="#C08A50" w={5} /><P d="M-60 -46 Q-20 -30 26 -46 V-4 Q-20 -14 -60 0Z" f="#A8B4BC" w={6} /></g>{Array.from({ length: 12 }).map((_, i) => { const u = (r01(i, 2) + f / 60) % 1; return <path key={i} d="M-16 0 Q0 -13 16 0 Q0 13 -16 0Z" transform={`translate(${620 + r01(i, 1) * 440 + Math.sin(f / 10 + i) * 20} ${700 + u * 900}) rotate(${f * 4 + i * 50})`} fill={["#3F7A3E", "#C8A83A", "#558E44"][i % 3]} stroke={LN} strokeWidth={3} />; })}<P d="M836 1500 L880 1450 L846 1430Z" f="#E8A83A" w={5} /></g>}
      {dem && <rect width={W} height={H} fill="#0A0E24" opacity={0.18} />}
    </g>
  );
};

/** PHỐ ĐẤT MỚI: biệt thự, biển ĐÃ BÁN, ô tô. Người đứng nhìn (quay lưng) x≈0,3 y≈1720 */
const Pho: React.FC = () => { const f = useCurrentFrame(); return (
  <g><Troi g="chieu" y={960} /><LuyTre g="chieu" y={966} h={90} /><rect y={964} width={W} height={220} fill={MAU.chieu.tre[1]} />
    {[[430, 420, 330, "#F2E4C8"], [780, 330, 330, "#D8E0E4"]].map(([x, y, w, c], i) => <g key={i}><R x={x as number} y={y as number} w={w as number} h={1180 - (y as number)} f={c as string} k={9} /><P d={`M${(x as number) - 26} ${y} h${(w as number) + 52} v-40 h-${(w as number) + 52}Z`} f="#8A5A4A" />{[0, 1, 2].map((r) => <g key={r}>{[0, 1].map((k) => <R key={k} x={(x as number) + 36 + k * 150} y={(y as number) + 60 + r * 210} w={108} h={130} f={r === 1 ? "#FFD890" : "#7AA8C0"} k={7} />)}<path d={`M${(x as number) + 10} ${(y as number) + 210 + r * 210} h${(w as number) - 20}`} stroke={LN} strokeWidth={7} /></g>)}</g>)}
    <rect y={1170} width={W} height={H} fill="#A88468" /><P d="M-20 1300 H1100 V1560 H-20Z" f="#6A5E6A" w={8} /><path d="M0 1430 H1080" stroke="#F2E0B0" strokeWidth={11} strokeDasharray="90 60" /><rect y={1564} width={W} height={400} fill="#C89A74" /><path d="M0 1564 H1080" stroke={LN} strokeWidth={8} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 136} 1568 L${i * 190 - 200} 1920`} stroke="#000" strokeOpacity={0.12} strokeWidth={6} />)}
    <g transform={`translate(${780 + Math.sin(f / 30) * 6} 1460)`}><ellipse cy={6} rx={270} ry={22} fill="#000" opacity={0.25} /><P d="M-260 -10 V-80 Q-250 -110 -180 -116 L-110 -196 H90 L170 -116 Q250 -108 262 -70 V-10Z" f="#2A2E38" w={9} /><P d="M-150 -120 L-96 -178 H-16 V-120Z M6 -120 V-178 H78 L138 -120Z" f="#A8C8D8" w={6} />{[-160, 160].map((a) => <g key={a}><circle cx={a} cy={-10} r={50} fill="#1A1820" stroke={LN} strokeWidth={7} /><circle cx={a} cy={-10} r={23} fill="#B8C0C8" /></g>)}<path d="M-256 -70 h30" stroke="#FFE080" strokeWidth={15} /></g>
    <g transform="translate(560 1290)"><R x={-9} y={-150} w={18} h={160} f="#8E9AA2" k={5} /><g transform="rotate(-3)"><R x={-150} y={-290} w={300} h={150} f="#F4F0E0" k={8} r={6} /><Chu x={0} y={-222} s={56} b={900} c="#C2281E" a="middle">ĐÃ BÁN</Chu><Chu x={0} y={-168} s={38} b={800} a="middle">1 lô · 2,4 tỉ</Chu></g></g>
    <Gay x={404} y={1716} s={0.6} r={2} />
  </g>); };

/** ĐẦU LÀNG: quán nước chè dưới giàn mướp, cụ già ngồi chõng; cổng làng. Người đi ngang y≈1720 */
const Lang: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), f = useCurrentFrame(), g: Gio = "ngay"; return (
  <g><Troi g={g} y={960} /><LuyTre g={g} y={966} h={170} x1={560} /><Dat g={g} y={960} ram={0.3} cao={0.6} />
    {/* cổng làng gạch */}
    <P d="M590 1180 V600 H720 V1180Z M930 1180 V600 H1060 V1180Z" f="#D8A070" w={9} /><P d="M560 620 V480 H1090 V620Z" f="#E8C48A" w={9} /><P d="M540 490 L600 400 H1050 L1110 490Z" f="#A84A34" w={9} /><path d="M720 1180 V800 Q825 660 930 800 V1180" fill="#BFDCC8" stroke={LN} strokeWidth={9} /><NhaXa x={830} y={1120} s={0.8} /><R x={650} y={515} w={350} h={78} f="#8E2A1E" k={6} /><Chu x={825} y={573} s={50} b={900} c="#FFE9A0" a="middle">CỔNG LÀNG</Chu>
    <path d="M700 1180 H950 L1080 1940 H300Z" fill="#E8CC98" stroke={LN} strokeWidth={7} />
    {/* quán nước: giàn mướp, chõng, tích chè */}
    {[30, 480].map((x) => <R key={x} x={x - 11} y={800} w={22} h={720} f="#B8843E" k={6} />)}<P d="M-30 800 H540 V840 H-30Z" f="#C8984E" w={7} />{Array.from({ length: 26 }).map((_, i) => <path key={i} d="M0 -40 Q44 -44 46 -6 Q34 34 0 40 Q-34 34 -46 -6 Q-44 -44 0 -40Z" transform={`translate(${-20 + i * 22} ${790 + r01(i, 2) * 80}) rotate(${r01(i, 3) * 90 + Math.sin(f / 26 + i) * 4}) scale(${0.7 + r01(i, 4) * 0.5})`} fill={["#5E9E48", "#78B458", "#4A863A"][i % 3]} stroke={LN} strokeWidth={4} />)}{[90, 230, 400].map((x, i) => <g key={x}><path d={`M${x} 860 v${90 + i * 26} q0 50 20 50 q20 0 20 -50 v${-90 - i * 26}Z`} fill="#8CB85A" stroke={LN} strokeWidth={6} /></g>)}{[160, 330].map((x) => <circle key={x} cx={x} cy={850} r={20} fill="#F8D03A" stroke={LN} strokeWidth={5} />)}
    <Ng who="cu" x={190} y={1590} size={760} p="sit" e={has("nhin") ? "neutral" : "happy"} />
    <P d="M20 1560 H440 V1600 H20Z" f="#C8984E" w={7} /><path d="M50 1600 V1720 M410 1600 V1720" stroke={LN} strokeWidth={17} /><g transform="translate(360 1560)"><P d="M-54 0 V-90 Q0 -120 54 -90 V0Z" f="#3E68A0" w={6} /><P d="M54 -70 l36 -26" w={13} /><circle cy={-112} r={11} fill="#F4F0E4" stroke={LN} strokeWidth={5} /></g>{[60, 280].map((x) => <P key={x} d={`M${x} 1560 l-8 -36 h44 l-8 36Z`} f="#E8F0E8" w={5} />)}<Bui n={14} />
  </g>); };

/** CHỢ ĐỒ CŨ: sạp bày bát điếu, đồng hồ, tượng nhỏ, đèn; BÁT HƯƠNG SÀNH ở giữa sạp. Thầy đứng x≈0,3 y≈1700 */
const Cho: React.FC = () => { const id = useUid(); return (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A4030" /><stop offset="100%" stopColor="#A87848" /></linearGradient></defs><rect width={W} height={1300} fill={`url(#${id})`} />
    <P d="M-20 120 H1100 V330 Q1020 390 940 330 Q860 390 780 330 Q700 390 620 330 Q540 390 460 330 Q380 390 300 330 Q220 390 140 330 Q60 390 -20 330Z" f="#3E7A7A" w={8} />{[140, 460, 780].map((x) => <path key={x} d={`M${x} 120 V330`} stroke="#A8D0C0" strokeWidth={40} opacity={0.7} />)}
    {/* kệ sau */}
    {[620, 850].map((y) => <P key={y} d={`M330 ${y} H1100 V${y + 26} H330Z`} f={GO} w={6} />)}
    <g transform="translate(450 620)"><R x={-56} y={-160} w={112} h={160} f="#8A5426" k={7} r={10} /><circle cy={-100} r={40} fill="#F8F0D8" stroke={LN} strokeWidth={6} /><path d="M0 -100 V-126 M0 -100 L20 -92" stroke={LN} strokeWidth={6} /><path d="M0 -50 V-20" stroke={VG} strokeWidth={7} /></g>{[590, 660].map((x, i) => <g key={x} transform={`translate(${x} 620)`}><P d={`M-24 0 Q-44 -60 -12 -100 V-130 H12 V-100 Q44 -60 24 0Z`} f={i ? "#D8E4EC" : "#4A8A70"} w={6} /></g>)}<g transform="translate(800 620)"><P d="M-60 0 H60 L46 -20 H-46Z M-10 -20 V-80 H10 V-20Z M-50 -80 Q0 -180 50 -80Z" f="#C8963A" w={6} /></g><g transform="translate(960 620)"><circle cy={-64} r={64} fill="#E8EEF4" stroke={LN} strokeWidth={7} /><path d="M-40 -56 q20 -36 40 0 t40 0" stroke="#3E68B4" strokeWidth={8} fill="none" /></g>
    <g transform="translate(430 850)">{[0, 1, 2].map((i) => <R key={i} x={-60 + i * 4} y={-34 - i * 32} w={120} h={30} f={["#8A3A2A", "#3A5A7A", "#7A6A3A"][i]} k={5} />)}</g><g transform="translate(640 850)"><P d="M-70 0 L-50 -60 H50 L70 0Z" f="#4A4048" w={6} /><circle cy={-100} r={48} fill="#2A2630" stroke={LN} strokeWidth={7} /><circle cy={-100} r={18} fill={VG} /></g><g transform="translate(870 850)"><P d="M-40 0 L-26 -100 H26 L40 0Z" f="#6A8A9A" w={6} /><path d="M-26 -100 V-150 H26 V-100Z" fill="#FFE8A0" stroke={LN} strokeWidth={6} /></g>
    <rect y={1290} width={W} height={640} fill="#8A6240" /><path d="M0 1290 H1080" stroke={LN} strokeWidth={7} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 130 - 30} 1296 L${i * 200 - 380} 1920`} stroke="#000" strokeOpacity={0.14} strokeWidth={6} />)}
    <Ng who="k8" x={920} y={1500} size={780} e="happy" p="point" flip />
    {/* sạp trước */}
    <P d="M400 1300 H1100 V1360 H380Z" f="#D8B070" w={8} /><P d="M396 1360 H1100 V1700 H396Z" f="#9A3A2C" w={8} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${450 + i * 120} 1366 V1696`} stroke="#6E241A" strokeWidth={9} />)}
    <Bat x={620} y={1326} s={0.72} /><g transform="translate(860 1320)"><R x={-70} y={-24} w={140} h={24} f="#4A8A70" k={5} /><P d="M-40 -24 Q-60 -90 0 -96 Q60 -90 40 -24Z" f="#5AA088" w={6} /></g><g transform="translate(1010 1322)"><P d="M-46 0 V-70 H46 V0Z" f="#C8A050" w={6} /><path d="M-30 -36 h60" stroke={LN} strokeWidth={5} /></g><g transform="translate(446 1322)"><P d="M-30 0 L-20 -60 H20 L30 0Z" f="#B8C4C8" w={5} /></g>
    <R x={540} y={1430} w={330} h={90} f="#F4ECD4" k={6} /><Chu x={705} y={1494} s={50} b={900} a="middle">ĐỒ CŨ</Chu><Bui n={24} o={0.45} />
  </g>); };

/** DÃY TRỌ công nhân: phòng thấp, dây phơi, xe máy, bếp ga nhỏ. Gia đình đứng y≈1700 */
const Tro: React.FC = () => { const f = useCurrentFrame(); return (
  <g><Troi g="chieu" y={700} /><P d="M-20 700 H1100 V1270 H-20Z" f="#A8C4B8" w={8} /><P d="M-20 560 H1100 V720 H-20Z" f="#8E9AA2" w={8} />{Array.from({ length: 28 }).map((_, i) => <path key={i} d={`M${i * 42 - 10} 566 V716`} stroke="#6A7680" strokeWidth={8} />)}
    {[60, 420, 780].map((x, i) => <g key={x}><R x={x} y={830} w={170} h={440} f={["#4A7AA0", "#5A8A6A", "#4A7AA0"][i]} k={8} /><circle cx={x + 146} cy={1060} r={9} fill={VG} stroke={LN} strokeWidth={4} /><R x={x + 40} y={770} w={90} h={48} f="#F4F0E0" k={5} /><Chu x={x + 85} y={808} s={36} b={800} a="middle">{["P.6", "P.7", "P.8"][i]}</Chu><R x={x + 200} y={880} w={110} h={150} f="#FFD890" k={7} />{[0, 1, 2].map((k) => <path key={k} d={`M${x + 226 + k * 28} 880 V1030`} stroke={LN} strokeWidth={5} />)}<path d={`M${x + 200} 950 H${x + 310} V1030 H${x + 200}Z`} fill="#E88A8A" opacity={0.7} /></g>)}
    <path d="M-10 740 Q540 830 1090 740" stroke={LN} strokeWidth={5} fill="none" />{[["#3E78B0", 250], ["#F0A0A8", 390], ["#F4F0E4", 610], ["#F2C84A", 720], ["#3E78B0", 980]].map(([c, x], i) => <g key={i} transform={`translate(${x} ${i === 2 || i === 3 ? 786 : 772}) rotate(${Math.sin(f / 18 + i) * 3})`}><P d="M-44 0 H44 L66 40 L44 54 V130 H-44 V54 L-66 40Z" f={c as string} w={5} /></g>)}
    <rect y={1270} width={W} height={660} fill="#B08E74" /><path d="M0 1270 H1080" stroke={LN} strokeWidth={7} />{[1340, 1450, 1610].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#000" strokeOpacity={0.1} strokeWidth={6} />)}{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 140} 1270 L${i * 210 - 280} 1920`} stroke="#000" strokeOpacity={0.1} strokeWidth={6} />)}
    <g transform="translate(910 1470)">{[-90, 96].map((k) => <g key={k}><circle cx={k} cy={-40} r={44} fill="#2A2630" stroke={LN} strokeWidth={6} /><circle cx={k} cy={-40} r={19} fill="#A8B0B8" /></g>)}<P d="M-110 -96 Q-60 -130 -10 -120 L10 -70 H56 L84 -168 L104 -160 L80 -52 H-90Z" f="#3A5A8A" /><P d="M-118 -104 Q-60 -134 0 -124 L-6 -106 H-110Z" f="#2A2630" w={5} /><P d="M78 -168 L62 -196 M90 -166 L116 -190" w={9} /></g><g transform="translate(110 1430)"><R x={-70} y={-60} w={140} h={60} f="#B8C0C4" k={6} /><P d="M-56 -60 Q-60 -120 0 -124 Q60 -120 56 -60Z" f="#D8DCE0" w={6} /><Khoi x={0} y={-130} h={180} o={0.35} /></g>
  </g>); };

/** NGHĨA TRANG LÀNG mới đắp: hàng mộ thấp ngay ngắn, bia trắng không tên, BÁT HƯƠNG sành ở giữa. som = sương sớm · gay = gậy tre cắm đứng (x≈0,62 y≈1660) · gan = gần bát hương */
const Mo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), f = useCurrentFrame(), c = MAU[g], som = g === "som", uid = useUid();
  const hang = [[1040, 0.3, 9], [1110, 0.42, 8], [1200, 0.58, 6], [1320, 0.8, 5]];
  return (
    <g transform={has("gan") ? "translate(-216 -620) scale(1.4)" : undefined}><Troi g={g} y={960} /><LuyTre g={g} y={968} h={130} /><rect y={960} width={W} height={H} fill={c.co[0]} /><path d="M0 962 H1080" stroke={LN} strokeWidth={5} /><rect y={960} width={W} height={H} fill={c.dat[0]} opacity={0.35} />
      {hang.map(([y, s, n], k) => <g key={k}>{Array.from({ length: n }).map((_, i) => { const x = 540 + (i - (n - 1) / 2) * (1080 / n) * 1.04; if (k === 3 && i === 2) return null; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={10} rx={122} ry={24} fill="#000" opacity={0.18} /><P d="M-116 8 Q-104 -58 0 -62 Q104 -58 116 8 Q0 30 -116 8Z" f={som ? "#A8B47A" : "#94B050"} w={7} /><path d="M-80 -20 q10 -20 22 -4 M-20 -40 q8 -20 20 -2 M46 -30 q8 -18 20 0" stroke={c.co[1]} strokeWidth={7} fill="none" /><path d="M-34 -40 V-104 Q0 -134 34 -104 V-40Z" fill="#F0ECE0" stroke={LN} strokeWidth={7} /><path d="M-16 -92 h32 M-16 -74 h32" stroke="#C8BEA8" strokeWidth={6} /></g>; })}</g>)}
      {/* lối gạch giữa, bệ, bát hương */}
      <path d="M470 1430 H610 L760 1940 H320Z" fill={som ? "#D8C4A4" : "#E0B07A"} stroke={LN} strokeWidth={7} />{[1480, 1550, 1640, 1760].map((y, i) => <path key={y} d={`M${460 - i * 34} ${y} H${620 + i * 34}`} stroke="#000" strokeOpacity={0.16} strokeWidth={7} />)}
      <P d="M400 1440 H680 L710 1490 H370Z" f="#D8CCB4" w={8} /><P d="M430 1360 H650 V1440 H430Z" f="#EAE0CA" w={8} /><Bat x={540} y={1362} s={0.56} tro huong={3} dai={0.7} />
      {[[40, 1560], [250, 1600], [840, 1590], [1020, 1560], [120, 1800], [960, 1820]].map(([x, y], i) => <Co key={i} x={x} y={y} s={0.5 + (i > 3 ? 0.5 : 0)} c={c.co} seed={i} hoa />)}
      {!som && Array.from({ length: 12 }).map((_, i) => <path key={i} d="M-18 0 Q0 -14 18 0 Q0 14 -18 0Z" transform={`translate(${r01(i, 1) * W} ${1540 + r01(i, 2) * 340}) rotate(${r01(i, 3) * 180})`} fill={["#C8963A", "#A86A2E", "#D8B04A"][i % 3]} stroke={LN} strokeWidth={3} />)}
      {has("gay") && <g><ellipse cx={800} cy={1702} rx={60} ry={13} fill="#000" opacity={0.25} /><P d="M752 1704 Q776 1676 800 1680 Q830 1674 850 1704Z" f="#B8803E" w={6} /><Gay x={800} y={1712} s={1} /></g>}
      {som && <g><defs><linearGradient id={uid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E1A36" stopOpacity={0.96} /><stop offset="70%" stopColor="#1E3054" stopOpacity={0.88} /><stop offset="100%" stopColor="#5A6A8A" stopOpacity={0} /></linearGradient></defs><rect width={W} height={1000} fill={`url(#${uid})`} /><rect y={900} width={W} height={H} fill="#24365A" opacity={0.2} />{[1030, 1180, 1360].map((y, i) => <ellipse key={y} cx={540 + Math.sin(f / 60 + i * 2) * 120} cy={y} rx={760} ry={54 + i * 10} fill="#FFFFFF" opacity={0.36} />)}</g>}
      {!som && <Bui n={14} />}
    </g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  datThanhRuong: { label: "Đồng ruộng Kim Bảng: ruộng nước, lúa, trâu, núi đá vôi xa (thầy xem đất đứng y≈1690)", outdoor: true, variants: { nap: "tiền cảnh có anh cò quay lưng đứng nhìn trộm bên trái", cong: "cổng nhà gạch bên trái" }, render: (v) => <Ruong variant={v} /> },
  datThanhBai: { label: "Bãi hoang cuối làng cỏ lút gối, núi đá vôi (đứng y≈1700, thêm front grass)", outdoor: true, variants: { chieu: "chiều vàng", dem: "đêm không trăng", ho: "hố nhỏ, đống đất, đèn bão", duong: "nhìn ra đường đê, ô tô, biển bán đất", may: "đêm, máy ủi san bia mộ", thua: "cỏ thưa" }, render: (v) => <Bai variant={v} /> },
  datThanhLe: { label: "Lễ động thổ bán đất: rạp vàng, cờ ngũ sắc, bảng quy hoạch, hố đào giữa (đứng, quỳ bên hố y≈1700)", outdoor: true, variants: { dong: "khách đứng xem", dt: "khách giơ điện thoại", quy: "khách quỳ lạy", lui: "khách lùi lại sợ", chan: "khách cúi đầu, bỏ dép", tho: "hai người thợ cầm xẻng", tieu: "lộ một nắp tiểu", tieu3: "lộ ba nắp tiểu", dau: "chưa đào, dấu chéo vôi trắng", khong: "không có hố", bat: "bát hương cháy ở mép hố", tan: "hương sắp tàn", gayNam: "gậy tre nằm cạnh hố", xengKhong: "bỏ xẻng cắm ở đống đất", chieu: "ngả chiều", gan: "phóng gần" }, render: (v) => <Le variant={v} /> },
  datThanhNguoc: { label: "Lễ động thổ nhìn ngược từ trong rạp ra làng: hàng rào tre, ô tô khách, cổng làng, hố đào giữa (đứng, quỳ bên hố y≈1700)", outdoor: true, variants: { dong: "khách đứng xem", quy: "khách quỳ lạy", lui: "khách lùi lại sợ", chan: "khách cúi đầu, chân đất", tho: "hai người thợ cầm xẻng", tieu: "lộ một nắp tiểu", tieu3: "lộ ba nắp tiểu", bat: "bát hương cháy ở mép hố", tan: "hương sắp tàn", lay: "thầy Toàn phủ phục, trán chạm đất (vẽ sẵn)", gayNam: "gậy tre nằm cạnh hố", cu: "cụ già đứng ngoài rào" }, render: (v) => <Nguoc variant={v} /> },
  datThanhDan: { label: "Đàn lễ trong rạp vàng: giá Mẫu Địa trùm khăn vàng phủ diện ngồi yên, hầu dâng hai bên, cung văn cạnh chiếu (vẽ sẵn cả người)", render: () => <Dan /> },
  datThanhMep: { label: "Mép bãi: hàng rào tre, lối mòn, rạp lễ xa (đứng y≈1700)", outdoor: true, variants: { cu: "cụ già râu bạc đứng ngoài rào bên trái", dep: "hai đôi dép để lại ở mép bãi" }, render: (v) => <Mep variant={v} /> },
  datThanhNha: { label: "Nhà ngói cũ của mẹ, hiên gạch, cây mít bên phải (ngồi hiên y≈1560, sân y≈1700)", outdoor: true, variants: { chieu: "chiều", dem: "đêm, đèn trong nhà", chat: "thợ chặt cây mít, cây ngả", sap: "nhà vừa bị phá: đống ngói vỡ, cột kèo gãy, bụi", pha: "nhà đã phá, còn gốc mít cụt, nhà mới đang xây", canh: "gốc mít dời sang trái" }, render: (v) => <Nha variant={v} /> },
  datThanhPho: { label: "Phố đất mới buổi chiều: biệt thự, biển ĐÃ BÁN, ô tô (đứng y≈1720)", outdoor: true, render: () => <Pho /> },
  datThanhLang: { label: "Cổng làng và quán nước chè giàn mướp, cụ già ngồi chõng bên trái (người đi ngang x≈0,72 y≈1720)", outdoor: true, variants: { nhin: "cụ già nhìn theo" }, render: (v) => <Lang variant={v} /> },
  datThanhCho: { label: "Chợ đồ cũ: sạp đồng hồ, lọ, chiêng, bát hương sành (đứng x≈0,2 y≈1700)", render: () => <Cho /> },
  datThanhTro: { label: "Dãy phòng trọ công nhân, dây phơi, xe máy (đứng y≈1700)", outdoor: true, render: () => <Tro /> },
  datThanhMo: { label: "Nghĩa trang làng: hàng mộ thấp ngay ngắn, bát hương sành trên bệ giữa (đứng y≈1720)", outdoor: true, variants: { som: "sương sớm", chieu: "chiều", gay: "gậy tre cắm đứng bên phải", gan: "phóng gần" }, render: (v) => <Mo variant={v} /> },
};
