import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BangRon, BatAnh, BongDen, Bui, Chu, DaiToi, DongHang, gioOf, Khoi, len, LN, Oi, P, Quang, R, r01, ThungMi, toiOf, Troi, useHas, XeTai, type Gio } from "./QuyenTienChung";
import { Ng, Roi, useNoi, useUid } from "./QuyenTienNguoi";

/* ---------- MẶT ĐỀN VẠN THỦY (gốc = giữa chân thềm): ba gian, tường vàng đất, mái ngói nâu cong, cột son ---------- */
export const MatDen: React.FC<{ x: number; y: number; s?: number; g: Gio }> = ({ x, y, s = 1, g }) => { const toi = toiOf(g), tuong = toi ? "#6A5440" : "#E2BE7A", mai = toi ? "#2A1E22" : "#7A4A36"; return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <R x={-480} y={-60} w={960} h={60} f={toi ? "#4A4048" : "#B8AE9E"} k={7} /><R x={-430} y={-400} w={860} h={340} f={tuong} k={7} />{[-290, 0, 290].map((a, i) => <g key={a}><R x={a - 110} y={-320} w={220} h={260} f={toi ? "#2A1410" : "#4A2A1E"} k={6} />{toi && <Quang x={a} y={-190} r={170} k={0.7} c="#FFC870" />}{i === 1 && <g><R x={a - 80} y={-280} w={160} h={210} f={toi ? "#B8702A" : "#8A3A22"} k={4} /><circle cx={a} cy={-200} r={30} fill="#F2C84A" opacity={0.7} /></g>}</g>)}
  {[-430, -145, 145, 430].map((a) => <R key={a} x={a - 18} y={-410} w={36} h={350} f={toi ? "#5A1418" : "#A82A22"} k={6} />)}
  <P d="M-550 -390 Q-490 -410 -450 -460 L-390 -550 H390 L450 -460 Q490 -410 550 -390 Q530 -430 470 -430 H-470 Q-530 -430 -550 -390Z" f={mai} w={7} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-360 + i * 51} -546 L${-400 + i * 57} -436`} stroke={toi ? "#140E10" : "#5A3424"} strokeWidth={4} />)}<P d="M-400 -550 H400 V-580 H-400Z" f={mai} w={6} /><path d="M-500 -590 Q-470 -630 -430 -610 M500 -590 Q470 -630 430 -610" stroke={LN} strokeWidth={12} fill="none" />
  <R x={-140} y={-470} w={280} h={44} f="#1E1410" k={5} r={4} /><Chu x={0} y={-438} s={28} c="#F2C84A" a="middle" b={800} w={240}>ĐỀN VẠN THỦY</Chu></g>; };

/* SÂN ĐỀN: tấm bạt ảnh trao quà treo giữa sân trên khung tre; người đứng sân y≈1760 size 700 */
const CSan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "ngay"), toi = toiOf(g), to = has("to");
  return <g><Troi g={g} y={820} mx={220} my={220} /><g>{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-100 + i * 300} 900 q60 -80 120 -10 q60 -90 140 0`} fill={toi ? "#1A1A30" : "#8AA07A"} stroke={LN} strokeWidth={4} />)}</g>
    <MatDen x={540} y={1060} s={0.72} g={g} /><R x={-300} y={1060} w={1680} h={1300} f={toi ? "#3A3448" : "#C8B4A0"} k={7} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${540 + (i - 6) * 90} 1060 L${540 + (i - 6) * 330} 2240`} stroke={toi ? "#2A2438" : "#A8907A"} strokeWidth={4} />)}{[1120, 1220, 1360, 1560, 1840].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#2A2438" : "#A8907A"} strokeWidth={4} />)}
    {/* cây bàng trái, lư hương */}<g><path d="M60 1100 Q40 800 90 600" stroke={LN} strokeWidth={34} fill="none" /><path d="M60 1100 Q40 800 90 600" stroke={toi ? "#2A2028" : "#6A4A36"} strokeWidth={24} fill="none" />{[[40, 560, 150], [170, 620, 130], [-40, 700, 120], [120, 480, 120]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={toi ? ["#1A2A30", "#22343A", "#1E3036"][i % 3] : ["#5A8A3A", "#74A048", "#4A7A32"][i % 3]} stroke={LN} strokeWidth={6} />)}</g>
    <g transform="translate(940 1150) scale(0.8)"><P d="M-60 0 H60 L50 -50 H-50Z" f="#8A8490" w={6} /><P d="M-70 -50 H70 L60 -110 H-60Z" f="#A8A2AC" w={6} />{[-20, 0, 20].map((a) => <path key={a} d={`M${a} -110 V-150`} stroke="#C83A2A" strokeWidth={5} />)}<Khoi x={0} y={-150} h={240} o={0.3} /></g>
    {toi && <g>{[[200, 700], [880, 700]].map(([x, y], i) => <BongDen key={i} x={x} y={y} day={100} i={i} />)}</g>}
    <BatAnh x={has("trai") ? 400 : 540} y={to ? 560 : 860} s={to ? 1.25 : 0.72} toi={false} />{toi && <Quang x={540} y={to ? 900 : 1040} r={460} k={0.4} c="#FFE0A0" />}
    {has("thang") && <g><path d="M860 1560 L760 700 M960 1560 L860 700" stroke={LN} strokeWidth={12} /><path d="M860 1560 L760 700 M960 1560 L860 700" stroke="#C8B86A" strokeWidth={6} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${850 - i * 12} ${1480 - i * 104} h100`} stroke="#C8B86A" strokeWidth={8} />)}</g>}
    {has("dan") && [[150, 1700, "k3", 640], [300, 1760, "k6", 700], [820, 1740, "k2", 680]].map(([x, y, w, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} back seed={i * 3} />)}
    {toi ? <Bui n={10} c="#FFE0A0" o={0.3} /> : <Bui n={12} />}<Oi k={toi ? 0.45 : 0.2} /></g>;
};

/* VĂN PHÒNG ĐỀN: bàn gỗ, ấm chén, bằng khen, lịch tờ, quạt trần. Ông Hàm ngồi sau bàn (vẽ sẵn). go = gõ điện thoại · noi = nói, đẩy tờ giấy về phía Lộc (Lộc ngồi quay lưng tiền cảnh trái) */
const CPhong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Phong", variant), dem = has("dem");
  return <g><R x={-300} y={-300} w={1680} h={2600} f={dem ? "#3A3A4E" : "#C8D0C0"} k={0} />{!dem && <g><R x={700} y={300} w={300} h={420} f="#E8F0F4" k={8} /><path d="M850 300 V720 M700 510 H1000" stroke={LN} strokeWidth={7} /><Quang x={850} y={510} r={500} k={0.6} c="#FFF8D8" /></g>}{dem && <BongDen x={540} y={160} day={120} />}
    {/* bằng khen, lịch tờ, tủ kính */}<g>{[[80, 360], [250, 380]].map(([x, y], i) => <g key={i}><R x={x} y={y} w={140} h={110} f="#C8962A" k={5} /><R x={x + 12} y={y + 12} w={116} h={86} f="#FFF4D8" k={3} /><path d={`M${x + 24} ${y + 40} H${x + 116} M${x + 30} ${y + 60} H${x + 110}`} stroke="#B8281E" strokeWidth={4} /></g>)}<g transform="translate(560 420)"><R x={-60} y={-80} w={120} h={160} f="#FFFDF4" k={5} /><R x={-60} y={-80} w={120} h={40} f="#C81E1E" k={5} /><Chu x={0} y={-50} s={22} c="#FFF" a="middle" b={800}>THÁNG 6</Chu><Chu x={0} y={40} s={62} c="#C81E1E" a="middle" b={800}>18</Chu></g></g>
    <g transform={`translate(540 40) rotate(${(f * 9) % 360} 0 40)`}>{[0, 120, 240].map((r) => <ellipse key={r} transform={`rotate(${r} 0 40)`} cx={0} cy={-40} rx={16} ry={80} fill="#C8C0B0" stroke={LN} strokeWidth={3} opacity={0.75} />)}</g>
    <R x={-300} y={900} w={1680} h={1400} f={dem ? "#4A3A34" : "#A8907A"} k={6} />
    {/* ông Hàm ngồi sau bàn */}{has("go") ? <Roi who="hamDt" x={560} y={1290} s={1.6} ngoi e="neutral" nhin={2} dau={8} cui={6} t={[500, 1150]} p={[620, 1150]} gt={-1} gp={1} them={{ prop: undefined }} trong={<g transform="translate(560 1140)"><rect x={-40} y={-26} width={80} height={52} rx={8} fill="#16181E" stroke={LN} strokeWidth={4} /><rect x={-34} y={-20} width={68} height={40} rx={4} fill="#C8DCF4" /><Quang x={0} y={-60} r={140} k={0.5} c="#C8DCFF" /></g>} />
      : <Roi who="ham" x={600} y={1290} s={1.6} ngoi e="neutral" o={noi} t={[500, 1250]} gt={-1} p={[720, 1240]} gp={1} />}
    {/* bàn gỗ: tiền cảnh */}<P d="M-100 1230 H1180 L1240 1460 H-160Z" f={dem ? "#5A3424" : "#8A5230"} w={8} /><R x={-160} y={1460} w={1400} h={70} f={dem ? "#3A2016" : "#6A3A20"} k={7} />{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-120 ${1280 + i * 36} H1200`} stroke={dem ? "#4A2A1C" : "#7A4628"} strokeWidth={3} />)}
    <g transform="translate(860 1300)"><P d="M-40 0 Q-50 -50 0 -60 Q50 -50 40 0Z" f="#E8ECEE" w={5} /><path d="M40 -30 q30 -10 34 -30" stroke={LN} strokeWidth={6} fill="none" />{[-90, -140].map((a, i) => <g key={a}><P d={`M${a - 18} 0 L${a - 14} -26 H${a + 14} L${a + 18} 0Z`} f="#E8ECEE" w={4} /><ellipse cx={a} cy={-26} rx={14} ry={4} fill="#C8A04A" />{i === 0 && <Khoi x={a} y={-30} h={90} o={0.4} />}</g>)}</g>
    {has("noi") && <g transform="translate(470 1330) rotate(-4)"><R x={-90} y={-60} w={180} h={120} f="#FFFDF4" k={4} /><g transform="translate(-80 -52) scale(0.27)"><rect width={600} height={400} fill="#C8B488" /></g><path d="M-70 30 H70 M-70 44 H40" stroke="#8A7A6A" strokeWidth={4} /></g>}
    {has("noi") && <Roi who="loc" x={150} y={1900} s={1.6} ngoi back e="neutral" khongT khongP />}
    <Oi k={0.3} /></g>;
};

/* KHO SAU ĐỀN (ngoài): nhà kho mái tôn, cửa sắt kéo; chất hàng hay trống; xe tải lùi vào; đèn pin; hai ổ khóa */
const CKho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), toi = toiOf(g), mo = !has("khoa");
  return <g><Troi g={g} y={700} mx={860} my={220} /><g>{Array.from({ length: 4 }).map((_, i) => <circle key={i} cx={-60 + i * 380} cy={720} r={170} fill={toi ? "#151A2A" : "#6A8A5A"} stroke={LN} strokeWidth={5} />)}</g>
    {/* nhà kho */}<P d="M80 520 L540 360 L1000 520Z" f={toi ? "#3A4050" : "#A8B0B8"} w={8} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${130 + i * 92} ${505 - Math.abs(i - 4.5) * 18} V520`} stroke={toi ? "#2A3040" : "#8A9098"} strokeWidth={5} />)}<R x={100} y={520} w={880} h={620} f={toi ? "#5A4A44" : "#C88A6A"} k={8} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M100 ${560 + i * 50} H980`} stroke={toi ? "#4A3A34" : "#B0765A"} strokeWidth={3} />)}
    <R x={260} y={640} w={560} h={500} f={mo ? (toi ? "#0A0810" : "#2A2018") : "#7A8088"} k={8} />
    {mo && has("day") && <g><DongHang x={540} y={1130} s={0.82} n={5} toi={toi} /><Quang x={540} y={900} r={300} k={0.3} c="#FFE8B0" /></g>}
    {mo && !has("day") && <g>{[[360, 1130, 0, 1], [640, 1120, 14, 0], [740, 1135, -8, 1]].map(([x, y, r, v], i) => <ThungMi key={i} x={x} y={y} s={0.9} r={r} vo={!!v} toi={toi} />)}</g>}
    {!mo && <g>{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${270 + i * 40} 650 V1130`} stroke="#5A6068" strokeWidth={5} />)}<path d="M520 860 H560" stroke={LN} strokeWidth={10} />{[880, 960].map((y, i) => <g key={y} transform={`translate(540 ${y})`}><path d="M-16 0 Q-16 -30 0 -30 Q16 -30 16 0" stroke="#A8A8B0" strokeWidth={7} fill="none" /><R x={-22} y={0} w={44} h={40} f={i ? "#C8962A" : "#8A8E98"} k={4} r={4} /></g>)}</g>}
    {/* bãi đất trước kho */}<R x={-300} y={1140} w={1680} h={1200} f={toi ? "#2A2836" : "#C8B08A"} k={7} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * 1100} ${1200 + r01(i, 2) * 700} q30 -8 60 0`} stroke={toi ? "#1A1826" : "#A8906A"} strokeWidth={6} fill="none" />)}
    {toi && <BongDen x={540} y={560} day={40} tat={has("tat")} />}
    {has("xe") && <XeTai x={has("xeDi") ? 560 + len(f, 0, 200, 0, 500) : 760} y={1500} s={0.86} dao hang={has("hang")} bat={has("bat")} toi={toi} chay={has("xeDi")} />}
    {has("ham") && <Ng who="ham" x={940} y={1700} size={640} e="neutral" p="point" flip seed={2} />}
    <Oi k={toi ? 0.5 : 0.2} /></g>;
};

/* TRONG KHO, ĐÊM: tường gạch, vỏ thùng, cuộn băng dính; chùm đèn pin quét (quet); hơi thở trắng phả trong không khí (hoi) — không có ai */
const CKhoTrong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = useUid(), goc = has("quet") ? Math.sin(f / 26) * 32 : -8;
  return <g><R x={-300} y={-300} w={1680} h={2600} f="#100E1C" k={0} />{Array.from({ length: 22 }).map((_, k) => Array.from({ length: 9 }).map((_, i) => <rect key={`${k}${i}`} x={-260 + i * 170 + (k % 2) * 85} y={-200 + k * 70} width={160} height={62} fill="#241E2E" stroke="#18141F" strokeWidth={4} />))}
    <R x={-300} y={1300} w={1680} h={1000} f="#1E1A26" k={6} />
    {[[200, 1420, 0, 1], [420, 1380, -12, 1], [700, 1450, 8, 0], [880, 1360, 20, 1], [560, 1560, -4, 1], [120, 1640, 10, 1], [960, 1600, -16, 1]].map(([x, y, r, v], i) => <ThungMi key={i} x={x} y={y} s={1.3} r={r} vo={!!v} toi />)}
    <g transform="translate(560 1470)"><ellipse rx={64} ry={26} fill="#C8B888" stroke={LN} strokeWidth={6} /><ellipse rx={34} ry={13} fill="#1E1A26" stroke={LN} strokeWidth={4} /><path d="M-64 0 V26 Q0 52 64 26 V0" fill="#B8A878" stroke={LN} strokeWidth={6} /></g>
    {has("hoi") && <g>{Array.from({ length: 9 }).map((_, i) => { const t = (f + i * 23) % 90, x = 160 + r01(i, 4) * 760, y = 1200 + r01(i, 5) * 300 - t * 1.2, o = Math.sin((t / 90) * 3.14) * 0.55; return <g key={i} opacity={o}><ellipse cx={x + t * 0.4} cy={y} rx={30 + t * 0.6} ry={16 + t * 0.3} fill="#E8ECFF" /><ellipse cx={x + t * 0.6 + 20} cy={y - 12} rx={18 + t * 0.4} ry={10 + t * 0.2} fill="#F4F6FF" /></g>; })}</g>}
    {has("bang") && <g transform={`translate(420 1380) rotate(-12)`}><path d={`M-20 -40 L${-20 + len(f, 10, 30, 0, -70)} ${-40 + len(f, 10, 30, 0, -80)}`} stroke="#D8CC9A" strokeWidth={18} opacity={0.8} /><Quang x={0} y={-40} r={140} k={0.3} c="#E8ECFF" /></g>}
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF6C8" stopOpacity={0.6} /><stop offset="100%" stopColor="#FFF6C8" stopOpacity={0} /></linearGradient></defs><g transform={`translate(1180 700) rotate(${170 + goc})`}><path d="M0 -20 L1300 -300 L1300 300 L0 20Z" fill={`url(#${id})`} /></g></g>
    <Oi k={0.6} c="#04030A" /></g>;
};

/* NHÀ LỘC: sân xi măng trước nhà ống nhỏ, cổng sắt xanh; xe tải đỗ (xe); ngõ đêm có hai người đập cửa (no); ngõ ngày hàng xóm thì thầm (xam); sân trống, vệt dầu, tờ lịch rơi (trong) */
const CNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), toi = toiOf(g);
  return <g><Troi g={g} y={620} mx={260} my={200} />
    {/* dãy nhà ống trong ngõ */}{[[-180, 420, "#C8B8A0"], [180, 360, "#B8C8B0"], [620, 380, "#D8C0A8"], [960, 340, "#C0B0C8"]].map(([x, y, c], i) => <g key={i}><R x={x as number} y={y as number} w={340} h={900} f={toi ? "#3A3448" : c as string} k={7} />{[0, 1, 2].map((k) => <R key={k} x={(x as number) + 60 + (k % 2) * 140} y={(y as number) + 60 + k * 170} w={90} h={110} f={toi ? (k === 1 && i === 2 ? "#F2C870" : "#1E1A2A") : "#7AA0B8"} k={5} />)}<P d={`M${(x as number) - 10} ${y} H${(x as number) + 350} V${(y as number) - 30} H${(x as number) - 10}Z`} f={toi ? "#2A2438" : "#8A7A6A"} w={5} /></g>)}
    {/* tường rào, cổng sắt xanh */}<R x={-300} y={1000} w={1680} h={200} f={toi ? "#4A4458" : "#D8D0C0"} k={7} /><R x={420} y={860} w={320} h={340} f={toi ? "#2A4A5A" : "#3A8AA8"} k={7} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${440 + i * 45} 870 V1190`} stroke={toi ? "#1A3040" : "#2A6A88"} strokeWidth={6} />)}{has("dap") && <g><Quang x={580} y={1000} r={200} k={0.5} c="#FFE0A0" /></g>}
    <R x={-300} y={1200} w={1680} h={1200} f={toi ? "#3A3846" : "#BDB8AE"} k={7} />{[1300, 1460, 1680].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#2A2836" : "#A8A298"} strokeWidth={4} />)}
    {has("xe") && <XeTai x={560} y={1640} s={0.86} toi={toi} />}
    {has("trong") && <g><ellipse cx={560} cy={1560} rx={360} ry={70} fill="#2A2A30" opacity={0.45} /><ellipse cx={640} cy={1580} rx={140} ry={30} fill="#4A3A5A" opacity={0.4} /><path d="M380 1540 q80 -20 160 4 q90 20 180 -6" stroke="#6A5A8A" strokeWidth={5} fill="none" opacity={0.5} /><g transform="translate(300 1720) rotate(-18)"><R x={-70} y={-56} w={140} h={112} f="#FFFDF4" k={4} />{Array.from({ length: 4 }).map((_, k) => Array.from({ length: 6 }).map((_, i) => <rect key={`${k}${i}`} x={-60 + i * 20} y={-30 + k * 20} width={14} height={12} fill="#B8B0A0" />))}<circle cx={46} cy={38} r={14} fill="none" stroke="#E01E1E" strokeWidth={4} /><R x={-70} y={-56} w={140} h={22} f="#C81E1E" k={4} /></g></g>}
    {has("no") && <g><Ng who="xam1" x={470} y={1420} size={700} e="angry" p="wave" seed={2} /><Ng who="xam2" x={680} y={1430} size={720} e="angry" p="point" flip seed={5} /><g transform={`translate(560 ${980 + (f % 12 < 6 ? -6 : 0)})`}><path d="M-60 0 l-20 -16 M60 0 l20 -16 M0 -30 v-24" stroke="#FFE0A0" strokeWidth={6} strokeLinecap="round" opacity={f % 12 < 6 ? 1 : 0.3} /></g>
      {[[200, 700, "k3"], [930, 640, "k2"]].map(([x, y, w], i) => <g key={i}><Ng who={w as string} x={x as number} y={(y as number) + 330} size={340} e="surprised" seed={i * 4} flip={i === 1} /><Quang x={x as number} y={(y as number) + 160} r={140} k={0.4} c="#FFE0A0" /></g>)}</g>}
    {has("xi") && <g><Ng who="k3" x={170} y={1700} size={760} e="neutral" p="point" seed={2} /><Ng who="k7" x={370} y={1740} size={780} e="surprised" seed={4} flip /><Ng who="k4" x={950} y={1720} size={760} e="neutral" p="wave" flip seed={6} /></g>}
    {has("locNgoi") && <Ng who="loc" x={600} y={1420} size={560} p="sit" e="sad" seed={3} />}
    {toi ? <Bui n={8} c="#FFE0A0" o={0.25} /> : <Bui n={10} />}<Oi k={toi ? 0.5 : 0.2} /></g>;
};

/* BÃI ĐẤT SAU ĐÊ, CHIỀU: mái đê cỏ úa, băng rôn trên hai cây tre, xe tải chất hàng; chup = người làng xếp hàng nhận thùng mì (dàn dựng); người đứng y≈1760 */
const CDe: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "chieu"), toi = toiOf(g);
  return <g><Troi g={g} y={780} mx={860} my={300} /><P d="M-300 760 Q200 600 540 640 Q900 680 1380 600 V1000 H-300Z" f={toi ? "#2A2638" : "#B8A060"} w={7} /><path d="M-300 720 Q200 560 540 600 Q900 640 1380 560" stroke={toi ? "#1A1828" : "#9A8248"} strokeWidth={10} fill="none" />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * 1400 - 160} ${640 + r01(i, 2) * 200} l6 -24 l6 24`} stroke="#8A7A3A" strokeWidth={4} fill="none" />)}
    <R x={-300} y={980} w={1680} h={1400} f={toi ? "#2E2A3A" : "#C8A878"} k={7} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${r01(i, 3) * 1100} ${1040 + r01(i, 4) * 800} q30 -8 60 0`} stroke="#A88A5A" strokeWidth={6} fill="none" />)}
    <BangRon x={540} y={700} s={0.9} w={760} />
    {has("hang") ? <XeTai x={820} y={1300} s={0.62} dao hang /> : <XeTai x={820} y={1300} s={0.62} dao />}
    {has("chup") && <g><DongHang x={330} y={1260} s={0.5} n={3} />{[["baTu", 360, 1420, 520, "bow"], ["k3", 480, 1430, 520, "idle"], ["k4", 590, 1440, 530, "idle"], ["k6", 700, 1450, 540, "idle"]].map(([w, x, y, s, p], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} e={i === 0 ? "sad" : "neutral"} p={p as "idle"} seed={i * 4} flip />)}<Ng who="locThung" x={1000} y={1480} size={560} e="happy" p="hold" flip seed={3} /></g>}
    {has("may") && <g transform="translate(160 1560)"><path d="M0 -300 L-60 0 M0 -300 L60 0 M0 -300 L0 0" stroke={LN} strokeWidth={8} /><R x={-50} y={-360} w={100} h={64} f="#26282E" k={6} r={8} /><circle cx={60} cy={-328} r={22} fill="#3A3E48" stroke={LN} strokeWidth={5} /></g>}
    <Oi k={0.25} /></g>;
};

/* ĐƯỜNG ĐÈO ĐÊM lên Khe Mạ: vách núi, đường ngoằn ngoèo, xe tải nhỏ bật đèn pha leo dốc; sương lam */
const CDeo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), sang = has("sang");
  return <g><Troi g={sang ? "sang" : "dem"} y={900} mx={820} my={260} />{[0, 1, 2].map((k) => <P key={k} d={`M-300 ${700 + k * 160} ${Array.from({ length: 8 }).map((_, i) => `L${-200 + i * 210} ${560 + k * 160 - r01(i, k + 2) * 300}`).join(" ")} L1380 ${800 + k * 160} V2300 H-300Z`} f={sang ? ["#8A88B8", "#6A6A9A", "#4A4A7A"][k] : ["#1C1A3A", "#16142E", "#100E24"][k]} w={k === 2 ? 6 : 0} />)}
    {/* đường đèo uốn khúc */}<P d="M1380 2100 Q600 1980 380 1760 Q200 1580 560 1440 Q900 1320 640 1180 Q420 1080 520 980" f="none" s={sang ? "#B8B0C8" : "#3A3858"} w={90} /><P d="M1380 2100 Q600 1980 380 1760 Q200 1580 560 1440 Q900 1320 640 1180 Q420 1080 520 980" f="none" s="#F2E8C8" w={4} o={0.5} />
    {Array.from({ length: 4 }).map((_, i) => <g key={i} opacity={0.35}><ellipse cx={((i * 380 + f * 0.6) % 1600) - 300} cy={1100 + i * 220} rx={420} ry={60} fill="#C8C8E8" /></g>)}
    <g transform={`translate(${520 + len(f, 0, 240, 0, -40)} ${1470 + len(f, 0, 240, 0, -30)}) rotate(-12)`}><XeTai x={0} y={0} s={0.34} hang bat den={!sang} toi={!sang} chay /></g>
    {[[80, 1900, 1.1], [1000, 1860, 1], [180, 1300, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V-300" stroke={LN} strokeWidth={14} /><path d="M0 -300 L-90 -100 H90Z M0 -380 L-70 -200 H70Z" fill={sang ? "#3A4A5A" : "#0A0E1A"} stroke={LN} strokeWidth={5} /></g>)}
    <Oi k={0.45} /></g>;
};

/* TRONG CABIN nhìn qua vai ra kính trước: vô lăng, tờ lịch trả góp trên kính; dem = đường đèo đêm phía trước (Lộc lái, ăn bánh mì, nói: noi) · tet = ngày, ông Hàm ghế phụ ôm túi nilon say xe */
const CCabin: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = !has("tet"), noi = useNoi("Cabin", variant), rung = Math.sin(f / 3) * 3;
  return <g transform={`translate(0 ${rung})`}><R x={-300} y={-300} w={1680} h={2600} f={dem ? "#0A0A18" : "#B8C0D0"} k={0} />
    {/* kính trước */}<P d="M-100 200 H1180 L1100 900 H-20Z" f={dem ? "#12142A" : "#C8DCEC"} w={10} />{dem ? <g><path d="M540 900 Q560 700 600 600" stroke="#F2E8C8" strokeWidth={6} strokeDasharray="30 30" opacity={0.6} /><path d="M120 900 Q400 640 560 560 M980 900 Q720 640 640 560" stroke="#3A3858" strokeWidth={12} /><Quang x={560} y={720} r={420} k={0.5} c="#FFF2B0" /><path d="M-20 400 Q300 300 560 360 Q800 300 1100 420" stroke="#1C1A36" strokeWidth={80} fill="none" /></g> : <g><path d="M-20 600 Q300 420 560 500 Q800 400 1100 560 V900 H-20Z" fill="#7A9A7A" /><path d="M520 900 Q560 700 600 560" stroke="#E8E0C8" strokeWidth={50} /></g>}
    <g transform="translate(860 330) rotate(-4)"><R x={-80} y={-60} w={160} h={130} f="#FFFDF4" k={4} />{Array.from({ length: 5 }).map((_, k) => Array.from({ length: 7 }).map((_, i) => <rect key={`${k}${i}`} x={-68 + i * 20} y={-30 + k * 18} width={14} height={11} fill="#B8B0A0" />))}<R x={-80} y={-60} w={160} h={22} f="#C81E1E" k={4} /><circle cx={52} cy={52} r={14} fill="none" stroke="#E01E1E" strokeWidth={4} /></g>
    <P d="M-300 880 H1380 V1100 H-300Z" f={dem ? "#1E1E28" : "#4A4E58"} w={8} />
    {/* người */}{dem ? <Roi who="loc" x={420} y={1500} s={2.2} ngoi e="neutral" o={noi} t={[300, 1330]} p={[500, 1150]} gt={-1} gp={1} nhin={3} trong={<g transform="translate(520 1120) rotate(-35)"><P d="M-60 -16 Q-66 6 -48 18 H60 Q72 4 60 -16Z" f="#E8B86A" w={5} /><path d="M-36 -12 l12 18 M0 -14 l12 18 M36 -12 l12 18" stroke="#B8823A" strokeWidth={5} /></g>} />
      : <g><Roi who="ham" x={780} y={1560} s={2.0} ngoi e="sad" mat="nham" dau={-8} t={[700, 1400]} p={[880, 1400]} gt={-1} gp={1} trong={<g transform="translate(790 1390)"><P d="M-90 -80 Q-100 50 -70 100 Q0 122 70 100 Q100 50 90 -80 Q46 -56 34 -112 Q0 -90 -34 -112 Q-46 -56 -90 -80Z" f="#F4F6F8" w={5} o={0.94} /><path d="M-50 0 Q0 18 50 0" stroke="#C8CCD4" strokeWidth={4} fill="none" /></g>} /><Roi who="loc" x={200} y={1560} s={2.0} ngoi e="neutral" t={[120, 1420]} p={[300, 1410]} gt={-1} gp={1} /></g>}
    {/* vô lăng */}<g transform={`translate(${dem ? 420 : 210} ${dem ? 1400 : 1480}) rotate(${Math.sin(f / 30) * 8})`}><circle r={220} fill="none" stroke={LN} strokeWidth={36} /><circle r={220} fill="none" stroke="#2A2A30" strokeWidth={26} /><path d="M-210 0 H210 M0 0 V210" stroke="#2A2A30" strokeWidth={30} /><circle r={50} fill="#3A3A44" stroke={LN} strokeWidth={6} /></g>
    {dem && <Oi k={0.5} />}</g>;
};

/* SÂN TRƯỜNG TRÊN NÚI (bản Khe Mạ): dãy lớp học một tầng tường xanh, núi sương lam tím; xe tải đỗ; trẻ con trùm chăn mới */
/** chăn trùm vai một đứa trẻ vẽ bằng Ng (child): x,y = chân, size như Ng */
const ChanTrum: React.FC<{ x: number; y: number; size: number; c: string }> = ({ x, y, size, c }) => { const k = size / 400, top = y - size + 160 * k; return <g><P d={`M${x - 56 * k} ${top} Q${x} ${top - 26 * k} ${x + 56 * k} ${top} L${x + 70 * k} ${top + 170 * k} Q${x} ${top + 186 * k} ${x - 70 * k} ${top + 170 * k}Z`} f={c} w={4} /><path d={`M${x - 40 * k} ${top + 40 * k} q${40 * k} ${16 * k} ${80 * k} 0 M${x - 50 * k} ${top + 110 * k} q${50 * k} ${16 * k} ${100 * k} 0`} stroke="#FFFFFF" strokeWidth={3} opacity={0.4} fill="none" /></g>; };
const TRE: [string, number, number, number, string][] = [["e1", 300, 1560, 420, "#6A8AD8"], ["e2", 420, 1600, 440, "#E88AA8"], ["e3", 560, 1580, 430, "#7AC8A8"], ["e4", 200, 1660, 460, "#E8C24A"], ["e2", 680, 1640, 450, "#6A8AD8"], ["e1", 820, 1600, 430, "#E88AA8"]];
const CTruong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "nui");
  return <g><Troi g={g} y={760} mx={240} my={260} />{[0, 1].map((k) => <P key={k} d={`M-300 ${760 + k * 80} ${Array.from({ length: 7 }).map((_, i) => `L${-200 + i * 240} ${520 + k * 120 - r01(i, k + 7) * 260}`).join(" ")} L1380 ${780 + k * 80} V1100 H-300Z`} f={["#7A78A8", "#5A6088"][k]} w={k ? 6 : 0} />)}{Array.from({ length: 3 }).map((_, i) => <ellipse key={i} cx={((i * 500 + f * 0.5) % 1600) - 300} cy={780 + i * 60} rx={500} ry={50} fill="#E8E4F4" opacity={0.4} />)}
    {/* lớp học */}<R x={-60} y={700} w={760} h={330} f="#7AB0C8" k={7} /><P d="M-90 700 L330 600 L740 700Z" f="#8A4A3A" w={7} />{[40, 230, 420, 610].map((x) => <R key={x} x={x} y={780} w={110} h={130} f="#2A3A4A" k={5} />)}<R x={120} y={720} w={420} h={40} f="#F4F0E4" k={4} /><Chu x={330} y={750} s={26} c="#2A4A6A" a="middle" b={800} w={380}>ĐIỂM TRƯỜNG KHE MẠ</Chu>
    {/* bùn khô vệt lũ trên tường */}<path d="M-60 930 H700" stroke="#8A7A5A" strokeWidth={30} opacity={0.4} />
    <R x={-300} y={1020} w={1680} h={1400} f="#9A8A7A" k={7} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${r01(i, 9) * 1100} ${1080 + r01(i, 8) * 800} q30 -8 60 0`} stroke="#7A6A5A" strokeWidth={6} fill="none" />)}
    {has("xe") && <XeTai x={has("cong") ? 840 + len(f, 0, 150, 520, 0) : 840} y={1420} s={0.7} dao hang={!has("tet") ? !has("vo") : "tet"} mau={has("tet") ? "#E8E4DC" : undefined} />}
    {has("tre") && <g>{TRE.map(([w, x, y, s, c], i) => <g key={i}><Ng who={w} x={x} y={y} size={s} e={i % 2 ? "happy" : "neutral"} p={i % 3 === 0 ? "hug" : "idle"} seed={i * 3} flip={i % 2 === 1} /><ChanTrum x={x} y={y} size={s} c={c} /></g>)}{[[330, 1330], [560, 1360]].map(([x, y], i) => <g key={i} opacity={0.5 + 0.4 * Math.sin(f / 10 + i)}><ellipse cx={x + 20} cy={y - 20} rx={22} ry={12} fill="#F4F6FF" /></g>)}</g>}
    {has("locNgoi") && <Ng who="loc" x={700} y={1520} size={520} p="sit" e="neutral" flip seed={4} />}
    {has("tet") && <g><Ng who="hamThung" x={560} y={1640} size={720} e="sad" p="hold" seed={2} />{[[200, 1560, "truong"], [320, 1600, "e2"], [400, 1620, "e1"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={w === "truong" ? 620 : 420} e="happy" seed={i * 5} />)}</g>}
    {has("ga") && <DaiToi y={380} h={640} k={0.82} />}<Bui n={10} c="#F4F0FF" o={0.4} /><Oi k={0.25} /></g>;
};

/* TRỤ SỞ XÃ, BAN NGÀY: hội trường, bàn phủ khăn xanh, sao kê in dày, tấm bạt cuộn tròn dựng góc; người làng đứng xem */
const CXa: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return <g><R x={-300} y={-300} w={1680} h={2600} f="#E8E0C8" k={0} /><R x={-300} y={-300} w={1680} h={380} f="#C8B890" k={0} /><R x={200} y={160} w={680} h={110} f="#C81E1E" k={6} /><Chu x={540} y={236} s={58} c="#FFE24A" a="middle" b={800} w={600}>HỘI TRƯỜNG XÃ</Chu>
    {[[60, 380], [880, 380]].map(([x, y], i) => <g key={i}><R x={x} y={y} w={160} h={440} f="#F4F4EC" k={7} /><path d={`M${x + 80} ${y} V${y + 440} M${x} ${y + 220} H${x + 160}`} stroke={LN} strokeWidth={5} /><Quang x={x + 80} y={y + 220} r={260} k={0.5} c="#FFF8D8" /></g>)}
    <R x={-300} y={980} w={1680} h={1400} f="#B8A890" k={7} />{[1100, 1260, 1480].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#A09078" strokeWidth={4} />)}
    {has("dan") && [[100, 1000, "k1"], [220, 990, "k5"], [340, 1000, "k8"], [700, 1000, "k2"], [820, 990, "k6"], [960, 1000, "k3"], [460, 980, "baTu"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={(y as number) + 40} size={420} e="neutral" seed={i * 4} flip={(x as number) > 540} />)}
    <Roi who="ham" x={540} y={1170} s={1.3} ngoi e="sad" dau={10} cui={8} t={[460, 1170]} p={[620, 1170]} gt={-1} gp={1} />
    <P d="M100 1150 H980 L1040 1380 H40Z" f="#2E6A5A" w={7} /><path d="M60 1260 H1020" stroke="#245448" strokeWidth={4} />
    <g transform="translate(540 1200)">{Array.from({ length: 6 }).map((_, i) => <R key={i} x={-120} y={-30 - i * 10} w={240} h={50} f="#FFFDF4" k={3} />)}<Chu x={0} y={-60} s={22} c="#3A3A44" a="middle" b={800}>SAO KÊ</Chu></g>
    <g transform="translate(900 1360) rotate(-8)"><R x={-30} y={-420} w={60} h={420} f="#F4F2EA" k={5} r={26} /><path d="M-30 -380 H30 M-30 -300 H30" stroke="#C8C0B0" strokeWidth={4} /><ellipse cx={0} cy={-420} rx={30} ry={10} fill="#C8181E" stroke={LN} strokeWidth={4} /></g>
    <Oi k={0.2} /></g>;
};

/* CỔNG ĐỀN THÁNG CHẠP: cổng tam quan, xe tải trắng cam của anh Bính chất hàng Tết (đỏ, vàng), cành đào buộc đầu xe; trong cabin Lộc lái, ông Hàm ghế phụ ôm túi nilon */
const CCong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "sang");
  return <g><Troi g={g} y={760} mx={240} my={260} /><MatDen x={540} y={920} s={0.5} g={g} />
    {[300, 780].map((x) => <g key={x}><R x={x - 40} y={720} w={80} h={420} f="#E2C47A" k={7} /><P d={`M${x - 66} 720 L${x - 40} 670 H${x + 40} L${x + 66} 720Z`} f="#7A4A36" w={7} /></g>)}<P d="M340 760 H740 L766 720 H314Z" f="#7A4A36" w={7} /><R x={350} y={762} w={380} h={40} f="#1E1410" k={5} /><Chu x={540} y={792} s={26} c="#F2C84A" a="middle" b={800} w={300}>ĐỀN VẠN THỦY</Chu>
    <R x={-300} y={1130} w={1680} h={1300} f="#C8B8A0" k={7} />
    <XeTai x={560} y={1560} s={0.86} hang="tet" mau="#E8E4DC" lich={false} />
    {/* người trong cabin (nhìn qua cửa kính) */}<g transform="translate(560 1560) scale(0.86)"><circle cx={330} cy={-300} r={30} fill="#B98258" stroke={LN} strokeWidth={4} /><path d="M300 -320 Q330 -346 360 -320" stroke="#1A161A" strokeWidth={14} fill="none" /><circle cx={420} cy={-296} r={30} fill="#E2B48E" stroke={LN} strokeWidth={4} /><path d="M392 -320 Q420 -340 448 -320" stroke="#D8D4CE" strokeWidth={12} fill="none" /><path d="M400 -262 Q420 -240 440 -262" fill="#F4F6F8" stroke={LN} strokeWidth={3} /></g>
    <g transform="translate(1030 1250)">{[[-30, -80], [10, -120], [40, -60], [-10, -150]].map(([a, b], i) => <g key={i}><path d={`M0 0 L${a} ${b}`} stroke="#5A3A2A" strokeWidth={6} /><circle cx={a} cy={b} r={14} fill="#F48AB0" stroke={LN} strokeWidth={3} /></g>)}</g>
    {has("ga") && <DaiToi y={380} h={640} k={0.82} />}<Oi k={0.2} /></g>;
};

export const NGOAI_BG: Record<string, BgTap> = {
  quyenTienSan: { label: "Sân đền Vạn Thủy: tấm bạt ảnh trao quà cứu trợ treo giữa sân trên khung tre, mặt đền ba gian phía sau; người đứng sân y≈1760 size 700", outdoor: true, variants: { ngay: "ngày", sang: "sáng sớm", dem: "đêm", to: "bạt in to gấp đôi", thang: "thang tre dựng cạnh bạt", dan: "người làng đứng xem (quay lưng)" }, render: (v) => <CSan variant={v} /> },
  quyenTienPhong: { label: "Văn phòng đền: bàn gỗ tiền cảnh, ấm chén, bằng khen, lịch tờ tháng 6; ông Hàm ngồi sau bàn (vẽ sẵn)", variants: { go: "ông Hàm cúi gõ điện thoại", noi: "ông Hàm nói, đẩy tờ ảnh in về phía Lộc (Lộc ngồi quay lưng tiền cảnh)", dem: "buổi tối, đèn bàn" }, render: (v) => <CPhong variant={v} /> },
  quyenTienKho: { label: "Kho sau đền (bên ngoài): nhà kho mái tôn, cửa sắt; người đứng bãi y≈1700", outdoor: true, variants: { ngay: "ngày", dem: "đêm", day: "kho chất đầy hàng", khoa: "cửa đóng, hai ổ khóa", xe: "xe tải lùi vào", hang: "(xe) thùng chất hàng", bat: "(xe) phủ bạt", xeDi: "(xe) xe chạy đi, đèn hậu", ham: "ông Hàm chỉ trỏ", tat: "(đêm) bóng đèn tắt" }, render: (v) => <CKho variant={v} /> },
  quyenTienKhoTrong: { label: "Trong kho đêm: tường gạch, vỏ thùng mì, cuộn băng dính; không có ai", variants: { quet: "chùm đèn pin quét qua lại", hoi: "hơi thở trắng phả trong không khí", bang: "băng dính tự xé dài ra" }, render: (v) => <CKhoTrong variant={v} /> },
  quyenTienNha: { label: "Ngõ nhà Lộc: sân xi măng trước cổng sắt xanh, dãy nhà ống; người đứng y≈1700", outdoor: true, variants: { ngay: "ngày", chieu: "chiều", dem: "đêm", dap: "(đêm) ánh đèn hắt qua cổng khi bị đập", xe: "xe tải đỗ sân", no: "hai thanh niên xăm trổ đập cổng, hàng xóm ló đầu", xi: "hàng xóm đứng chỉ trỏ bàn tán", trong: "sân trống: vệt dầu chỗ xe đỗ, tờ lịch trả góp rơi", locNgoi: "Lộc ngồi một mình trước cổng" }, render: (v) => <CNha variant={v} /> },
  quyenTienDe: { label: "Bãi đất sau đê chiều: băng rôn ĐỀN VẠN THỦY HƯỚNG VỀ KHE MẠ trên hai cây tre, xe tải; người đứng y≈1760", outdoor: true, variants: { chieu: "chiều (mặc định)", ngay: "ngày", hang: "xe chất đầy hàng", chup: "người làng xếp hàng nhận thùng mì dàn dựng, Lộc cạnh thùng xe", may: "máy ảnh chân ba càng" }, render: (v) => <CDe variant={v} /> },
  quyenTienDeo: { label: "Đường đèo đêm lên Khe Mạ: xe tải phủ bạt bật đèn pha leo dốc, sương lam", outdoor: true, variants: { sang: "rạng sáng" }, render: (v) => <CDeo variant={v} /> },
  quyenTienCabin: { label: "Trong cabin xe tải nhìn ra kính trước (tờ lịch trả góp dán kính)", variants: { noi: "Lộc lái đêm, ăn bánh mì, nói", tet: "ban ngày: Lộc lái, ông Hàm ghế phụ ôm túi nilon say xe" }, render: (v) => <CCabin variant={v} /> },
  quyenTienTruong: { label: "Sân điểm trường trên núi Khe Mạ, sương lam tím; người đứng y≈1600", outdoor: true, variants: { nui: "ngày sương (mặc định)", sang: "rạng sáng", xe: "xe tải đỗ", cong: "(xe) xe đang vào", vo: "(xe) thùng không phủ hàng", tre: "trẻ con trùm chăn mới", locNgoi: "Lộc ngồi bệt cạnh bánh xe", tet: "xe hàng Tết, ông Hàm khuân thùng", ga: "dải tối sau chữ gà gáy" }, render: (v) => <CTruong variant={v} /> },
  quyenTienXa: { label: "Hội trường xã: bàn phủ khăn xanh, chồng sao kê, bạt cuộn; ông Hàm ngồi cúi (vẽ sẵn)", variants: { dan: "người làng đứng xem" }, render: (v) => <CXa variant={v} /> },
  quyenTienCong: { label: "Cổng đền tháng Chạp: xe tải trắng chất hàng Tết, cành đào; Lộc lái, ông Hàm ghế phụ", outdoor: true, variants: { sang: "sáng (mặc định)", ngay: "ngày", ga: "dải tối sau chữ gà gáy" }, render: (v) => <CCong variant={v} /> },
};
