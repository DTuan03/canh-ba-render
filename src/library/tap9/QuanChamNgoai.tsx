import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AoTrang, BaoXi, BUI, Chu, DongXi, DO_, gioOf, H, KIM, len, LN, Lua1, Ng, Oi, P, PhiLao, Quang, R, r01, Troi, useHas, VI, W, XeDap } from "./QuanChamChung";

/* NGOÀI TRỜI tập "Quan chấm con anh vào biên chế": ruộng, cổng nhà ông Dậu, sân giếng, hiên đêm, bậc đền đang sửa, trụ sở huyện, cổng điện thầy Chuyên. */
/** gạch sân: từ y xuống */
const Gach: React.FC<{ y: number; c?: string; toi?: number }> = ({ y, c = "#C87E5E", toi = 0 }) => <g><rect x={-140} y={y} width={W + 280} height={H - y + 160} fill={c} /><path d={`M-140 ${y} H1220`} stroke={LN} strokeWidth={8} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-140 ${y + 40 + i * 44 + i * i * 13} H1220`} stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${540 + (i - 6) * 110} ${y} L${540 + (i - 6) * 270} 2060`} stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}{toi > 0 && <rect x={-140} y={y} width={W + 280} height={H - y + 160} fill="#0E1436" opacity={toi} />}</g>;
/** cây cau: gốc = chân */
const Cau: React.FC<{ x: number; y: number; h?: number; toi?: boolean }> = ({ x, y, h = 760, toi }) => { const f = useCurrentFrame(), g = Math.sin(f / 36 + x) * 4; return <g><path d={`M${x} ${y} Q${x + 14} ${y - h * 0.5} ${x + g} ${y - h}`} stroke={LN} strokeWidth={36} fill="none" /><path d={`M${x} ${y} Q${x + 14} ${y - h * 0.5} ${x + g} ${y - h}`} stroke={toi ? "#4A4660" : "#A89A82"} strokeWidth={23} fill="none" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${x - 8} ${y - 60 - i * h * 0.095} h22`} stroke={toi ? "#2A2840" : "#74684E"} strokeWidth={5} />)}<g transform={`translate(${x + g} ${y - h}) rotate(${g})`}>{[-150, -118, -90, -62, -30, 8, 172].map((a) => <path key={a} d="M0 0 Q90 -70 220 -6 Q150 -14 118 10 Q80 -14 0 0Z" fill={toi ? "#1E3444" : a % 4 ? "#4E9A46" : "#3A7E3A"} stroke={LN} strokeWidth={6} transform={`rotate(${a})`} />)}</g></g>; };
const Nui: React.FC<{ y: number; c: string }> = ({ y, c }) => <path d={`M-140 ${y} V${y - 60} Q100 ${y - 150} 260 ${y - 80} Q420 ${y - 170} 620 ${y - 70} Q820 ${y - 130} 1220 ${y - 50} V${y}Z`} fill={c} />;

/** RUỘNG ông Dậu cạnh mương. Bờ ruộng ở y 1560–1760 */
const Ruong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has), cay = has("cay"), non = cay || has("non");
  return (
    <g><Troi g={g} y={760} mx={820} /><Nui y={770} c={g === "chieu" ? "#8A5E88" : "#A8CCD0"} /><PhiLao y={776} g={g} />
      <rect x={-140} y={770} width={W + 280} height={1300} fill={non ? "#9CCFCB" : "#E2B43E"} /><path d="M-140 772 H1220" stroke={LN} strokeWidth={6} />
      {non && <g opacity={0.6}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * W} ${830 + r01(i, 2) * 660} h${60 + r01(i, 3) * 120}`} stroke="#fff" strokeWidth={5} />)}</g>}
      {Array.from({ length: 170 }).map((_, i) => { const [x, y, s] = VI(i, 170, 800, 1560); return <Lua1 key={i} i={i} x={x} y={y} s={s * (non ? 0.85 : 1)} c={non ? ["#4EA83E", "#6CC24A"][i % 2] : ["#B8962A", "#D0A834"][i % 2]} bong={non ? undefined : ["#F6D458", "#E8B838"][i % 2]} />; })}
      {/* mương nước chéo bên phải */}
      <P d="M820 776 H900 L1240 1560 H1010Z" f="#5AA8C8" w={8} /><path d={`M880 ${860 + (f % 60)} l24 70 M960 ${1050 + (f % 60)} l34 90 M1050 ${1270 + (f % 50)} l40 100`} stroke="#DFF4FA" strokeWidth={7} strokeLinecap="round" /><path d="M820 776 L1010 1560" stroke="#7A5A34" strokeWidth={20} />
      {cay && <g>{[[190, 1130, 320], [430, 1170, 350], [660, 1120, 320]].map(([x, y, s], i) => <g key={i}><Ng who={["x3", "tho2", "x1"][i]} x={x} y={y} size={s} p="bow" seed={i * 7} them={{ headwear: "nonLa" }} /><ellipse cx={x} cy={y - 8} rx={60} ry={12} fill="#CDEBE6" stroke={LN} strokeWidth={4} /></g>)}</g>}
      {has("gat") && <g>{[[180, 1190, 0.7], [420, 1230, 0.8], [660, 1180, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-90 0 Q-60 -70 -30 -90 Q-110 -150 -120 -190 H120 Q110 -150 30 -90 Q60 -70 90 0Z" fill="#F0C848" stroke={LN} strokeWidth={8} /><path d="M-36 -92 H36" stroke="#A8481E" strokeWidth={18} />{[-90, -50, -10, 30, 70].map((a) => <path key={a} d={`M${a} -184 L${a * 0.3} -96`} stroke="#B8862A" strokeWidth={6} />)}</g>)}</g>}
      {/* bờ ruộng đất, cỏ */}
      <P d="M-140 1500 Q240 1466 560 1496 T1220 1480 V2080 H-140Z" f="#B0824A" w={9} /><P d="M-140 1500 Q240 1466 560 1496 T1220 1480 V1524 Q900 1540 560 1532 T-140 1540Z" f="#7CAE3E" w={7} />{Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * W} ${1600 + r01(i, 2) * 290} q24 -14 54 0`} stroke="#7A5428" strokeWidth={7} fill="none" strokeLinecap="round" />)}
      {has("ban") && <g transform="translate(270 1500)"><path d="M-110 40 V-330 M110 40 V-330" stroke={LN} strokeWidth={32} /><path d="M-110 40 V-330 M110 40 V-330" stroke="#A8763E" strokeWidth={18} /><P d="M-200 -520 H204 L198 -240 H-196Z" f="#FFF6DC" w={10} /><Chu x={0} y={-414} s={74} b={900} a="middle" c="#C8281E" w={340}>BÁN RUỘNG</Chu><Chu x={0} y={-340} s={40} b={800} a="middle" w={350}>2 sào, cạnh mương</Chu><Chu x={0} y={-280} s={38} b={700} a="middle" c="#4A4650">Hỏi ông Dậu</Chu></g>}
      {has("uoc") && <g transform={`translate(700 ${470 + Math.sin(f / 26) * 8})`}><circle cx={-190} cy={330} r={24} fill="#fff" stroke={LN} strokeWidth={6} /><circle cx={-130} cy={262} r={38} fill="#fff" stroke={LN} strokeWidth={7} /><P d="M-250 60 Q-330 -60 -210 -150 Q-170 -290 0 -260 Q170 -310 230 -160 Q340 -80 270 60 Q250 200 90 190 Q-20 250 -130 190 Q-250 190 -250 60Z" f="#FFFFFF" w={10} /><Quang x={0} y={-30} r={260} k={0.7} c="#FFE8A0" /><Ng who="viet" x={0} y={180} size={390} e="happy" p="hold" them={{ prop: "tap:quanChamCap" }} /></g>}
      <Oi k={0.22} /></g>
  );
};

/** CỔNG NHÀ ông Dậu. Mặc định nhìn từ nhà RA đường làng (hai trụ cổng hai bên, đường chạy ra đồng). vao = từ đường nhìn vào nhà */
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has), vao = has("vao"), di = len(f, 0, 200, 0, 1);
  const Tru: React.FC<{ x: number }> = ({ x }) => <g><P d={`M${x - 74} 1500 V640 H${x + 74} V1500Z`} f="#E8D2A0" w={10} /><P d={`M${x - 96} 640 H${x + 96} V590 H${x - 96}Z M${x - 60} 590 L${x} 500 L${x + 60} 590Z`} f="#B8543A" w={9} /><path d={`M${x - 74} 1330 H${x + 74}`} stroke={LN} strokeWidth={7} /><rect x={x - 70} y={1334} width={140} height={162} fill="#8E8A80" /><path d={`M${x - 46} 700 h92 v540 h-92Z`} fill="none" stroke="#C8A868" strokeWidth={7} /></g>;
  if (vao) return (
    <g><Troi g={g} y={820} mx={220} /><rect x={-140} y={818} width={W + 280} height={400} fill="#7DB85A" /><Cau x={150} y={1200} h={820} /><Cau x={960} y={1190} h={700} />
      {/* nhà ngói */}<P d="M210 640 L300 470 H800 L890 640Z" f="#B8543A" w={10} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${318 + i * 42} 476 L${240 + i * 56} 636`} stroke="#7E3424" strokeWidth={5} />)}<R x={250} y={640} w={600} h={520} f="#F2DCA8" k={9} /><R x={470} y={740} w={160} h={420} f="#6A3E22" k={8} /><path d="M550 740 V1160" stroke={LN} strokeWidth={6} />{[310, 690].map((x) => <g key={x}><R x={x} y={780} w={110} h={170} f="#4E8A8A" k={8} /><path d={`M${x + 55} 780 v170 M${x} 865 h110`} stroke={LN} strokeWidth={6} /></g>)}
      <Gach y={1150} c="#D8A070" />
      <P d="M-140 1500 V900 H150 V1500Z M930 1500 V900 H1220 V1500Z" f="#E0C890" w={9} />{[[40, 900], [1030, 900]].map(([x, y], k) => <g key={k}>{Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={x + (r01(i, k + 1) - 0.5) * 300} cy={y - 20 + (r01(i, k + 5) - 0.5) * 130} r={24 + r01(i, 3) * 16} fill={i % 3 ? "#4E9A46" : "#E84E8E"} stroke={LN} strokeWidth={4} />)}</g>)}
      <Tru x={200} /><Tru x={880} /><rect x={-140} y={1500} width={W + 280} height={600} fill="#D8C09A" /><path d="M-140 1500 H1220" stroke={LN} strokeWidth={9} />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * W} ${1540 + r01(i, 2) * 340} q30 -10 64 0`} stroke="#A8865A" strokeWidth={7} fill="none" />)}
      {has("dau") && <Ng who="dau" x={400} y={1470} size={600} p="wave" e="happy" />}
      {has("vietdi") && <g><Ng who="viet" x={730} y={1760} size={860} e="sad" p="idle" flip /><XeDap x={600} y={1790} s={1.05} lat lan /><g transform="translate(860 1520)"><P d="M-60 0 H60 V84 H-60Z" f="#33303C" w={7} /><path d="M-24 0 v-18 h48 v18" stroke={LN} strokeWidth={9} fill="none" /></g></g>}
      <Oi k={0.2} /></g>
  );
  const bh = has("bh"), xa = has("xa"), k = xa ? 0.62 : 1 - di * 0.12, vy = xa ? 1230 : 1320 - di * 40, vs = (xa ? 330 : 520) * k + (xa ? 80 : 0);
  return (
    <g><Troi g={g} y={800} mx={560} /><Nui y={806} c="#C8C8B0" /><PhiLao y={812} g={g} h={110} />
      <rect x={-140} y={806} width={W + 280} height={760} fill="#8CC24E" /><path d="M-140 808 H1220" stroke={LN} strokeWidth={6} />{Array.from({ length: 90 }).map((_, i) => { const [x, y, s] = VI(i, 90, 830, 1500); return <Lua1 key={i} i={i} x={x} y={y} s={s * 0.7} c={["#4EA83E", "#6CC24A"][i % 2]} />; })}
      <P d="M516 806 H584 Q700 1100 900 1560 H180 Q400 1100 516 806Z" f="#E2C698" w={8} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${440 + r01(i, 2) * 200} ${960 + i * 48} q24 -10 56 0`} stroke="#B08E5E" strokeWidth={6} fill="none" />)}
      {[[330, 1060, 0.5], [800, 1120, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V-330" stroke={LN} strokeWidth={24} />{[[-50, -330, 90], [60, -350, 96], [0, -430, 104]].map(([a, b, q], j) => <circle key={j} cx={a} cy={b} r={q} fill={["#4E9A46", "#62AE50", "#3E8A40"][j]} stroke={LN} strokeWidth={9} />)}</g>)}
      {has("di") && <g><Quang x={550} y={vy - vs * 0.6} r={260} k={0.5} c="#FFF0C0" /><Ng who={bh ? "vietBH" : "viet"} x={560} y={vy - vs * 0.12} size={vs} back p="idle" seed={3} /><g transform={`translate(560 ${vy}) scale(${vs / 520})`}><ellipse cy={2} rx={46} ry={10} fill="#000" opacity={0.25} /><rect x={-13} y={-150} width={26} height={150} rx={13} fill="#2A2630" stroke={LN} strokeWidth={6} /><P d="M-46 -166 Q0 -190 46 -166 L36 -146 H-36Z" f="#3A2A24" w={6} /><path d="M-90 -250 H-52 M52 -250 H90" stroke={LN} strokeWidth={14} strokeLinecap="round" /></g></g>}
      <Gach y={1500} c="#D8A070" /><Tru x={70} /><Tru x={1010} />
      {/* cánh cổng sắt mở */}{[[150, 1], [930, -1]].map(([x, k2]) => <g key={x} fill="none" stroke={LN}><path d={`M${x} 760 L${x + k2 * 90} 800 V1530 L${x} 1496`} strokeWidth={13} />{[0.33, 0.66].map((u) => <path key={u} d={`M${x + k2 * 90 * u} ${760 + 40 * u} V${1496 + 34 * u}`} strokeWidth={9} />)}</g>)}
      {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={1000 + (r01(i, 1) - 0.5) * 260} cy={470 + (r01(i, 5) - 0.5) * 190} r={26 + r01(i, 3) * 16} fill={i % 3 ? "#4E9A46" : "#E84E8E"} stroke={LN} strokeWidth={4} />)}
      {has("sang") && <path d="M516 806 L-100 2000 H1180 L584 806Z" fill="#FFF0B0" opacity={0.14} />}{has("chu") && <g opacity={len(f, 0, 20, 0.3, 1)}><defs><linearGradient id="quanChamDaiChu" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A1A3A" stopOpacity={0.55} /><stop offset="70%" stopColor="#2A1A3A" stopOpacity={0.72} /><stop offset="100%" stopColor="#2A1A3A" stopOpacity={0} /></linearGradient></defs><rect x={-140} y={-140} width={W + 280} height={1190} fill="url(#quanChamDaiChu)" /></g>}<Oi k={0.22} /></g>
  );
};

/** SÂN GIẾNG: giếng gạch, chậu nhôm, dây phơi. ô = ông Dậu ngồi giặt (vẽ sẵn, chậu trước mặt) */
const Gieng: React.FC = () => { const f = useCurrentFrame(); return (
  <g><Troi g="chieu" y={760} mx={210} /><Cau x={930} y={1140} h={700} /><rect x={-140} y={760} width={W + 280} height={420} fill="#D8B078" /><path d="M-140 762 H1220" stroke={LN} strokeWidth={8} />{Array.from({ length: 30 }).map((_, i) => <rect key={i} x={-120 + (i % 10) * 130 + (Math.floor(i / 10) % 2) * 60} y={800 + Math.floor(i / 10) * 110} width={112} height={90} fill="none" stroke="#A87A44" strokeWidth={5} />)}
    <Gach y={1160} c="#B87A5C" />
    <path d="M-40 470 Q540 560 1120 450" stroke={LN} strokeWidth={8} fill="none" />{[[250, 506, -2], [640, 516, 2]].map(([x, y, r], i) => <AoTrang key={i} x={x} y={y + 40} s={0.62} r={r + Math.sin(f / 22 + i) * 2} moc />)}
    {/* giếng */}<ellipse cx={850} cy={1440} rx={210} ry={44} fill="#000" opacity={0.2} /><P d="M660 1230 V1420 Q850 1480 1040 1420 V1230Z" f="#B8684A" w={10} />{[1290, 1350].map((y) => <path key={y} d={`M660 ${y} Q850 ${y + 56} 1040 ${y}`} stroke="#7A3E2A" strokeWidth={6} fill="none" />)}<ellipse cx={850} cy={1230} rx={190} ry={54} fill="#D88A66" stroke={LN} strokeWidth={10} /><ellipse cx={850} cy={1232} rx={150} ry={38} fill="#1E3040" stroke={LN} strokeWidth={7} /><g transform="translate(700 1470)"><P d="M-54 -90 H54 L42 0 H-42Z" f="#4A90C8" w={8} /><path d="M-54 -90 Q0 -170 54 -90" stroke={LN} strokeWidth={8} fill="none" /><ellipse cy={-90} rx={54} ry={14} fill="#BFE0F0" stroke={LN} strokeWidth={6} /></g>
    <Ng who="dau" x={380} y={1610} size={900} p="ngoiOm" e="neutral" />
    <g transform="translate(380 1580)"><ellipse cy={64} rx={270} ry={40} fill="#000" opacity={0.25} /><P d="M-250 -60 L-200 60 Q0 96 200 60 L250 -60Z" f="#B4BEC8" w={10} /><ellipse cy={-60} rx={250} ry={62} fill="#D8E0E6" stroke={LN} strokeWidth={10} /><ellipse cy={-54} rx={220} ry={48} fill="#D2CDC2" />{[0, 1].map((i) => { const u = ((f + i * 30) % 60) / 60; return <ellipse key={i} cx={-20} cy={-54} rx={40 + u * 170} ry={10 + u * 36} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - u} />; })}<P d={`M-120 -76 Q-60 -${130 + Math.sin(f / 7) * 12} 10 -84 Q70 -${120 - Math.sin(f / 7) * 12} 130 -66 Q40 -30 -120 -76Z`} f="#FBFBF6" w={8} />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-170 + r01(i, 2) * 340} cy={-60 + (r01(i, 3) - 0.5) * 50} r={8 + r01(i, 4) * 10} fill="#fff" opacity={0.8} stroke="#A8B4BE" strokeWidth={3} />)}</g>
    <Oi k={0.25} /></g>
); };

/** HIÊN NHÀ đêm: ba áo trắng phơi trên dây, ông Dậu ngồi bậc hiên (vẽ sẵn), Việt đứng trong cửa */
const Hien: React.FC = () => { const f = useCurrentFrame(); return (
  <g><rect x={-140} y={-140} width={W + 280} height={1500} fill="#38406E" /><P d="M-140 -140 H1220 V130 L-140 210Z" f="#4E2E36" w={9} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-100 + i * 96} -140 V${200 - i * 5}`} stroke="#2E1A26" strokeWidth={8} />)}
    <svg x={560} y={170} width={660} height={1000} viewBox="560 170 660 1000"><Troi g="dem" y={900} mx={900} /><PhiLao y={960} g="dem" /><rect x={500} y={940} width={760} height={300} fill="#232C52" /></svg><path d="M560 170 V1170" stroke={LN} strokeWidth={16} />
    {/* cửa vàng đèn, bóng Việt */}<R x={130} y={420} w={280} h={760} f="#FFC868" k={13} /><Ng who="viet" x={270} y={1176} size={640} e="sad" loc="brightness(.62)" /><path d="M130 420 H90 V1180 H130Z" fill="#6A3E2A" stroke={LN} strokeWidth={8} /><Quang x={270} y={760} r={460} k={0.8} c="#FFC050" />
    <Gach y={1170} c="#6E5468" toi={0.2} /><path d="M130 1184 H410 L640 2000 H60Z" fill="#FFC868" opacity={0.2} />
    <path d="M500 430 Q800 500 1220 400" stroke="#C8CCE0" strokeWidth={8} fill="none" />{[640, 830, 1020].map((x, i) => <AoTrang key={x} x={x} y={[506, 508, 490][i]} s={0.55} r={Math.sin(f / 26 + i * 1.3) * 4} moc toi />)}
    {[60, 500].map((x) => <P key={x} d={`M${x - 30} 170 H${x + 30} V1240 H${x - 30}Z`} f="#5A3638" w={8} />)}
    <P d="M480 1360 H1220 V1440 H480Z" f="#8A7A88" w={9} /><P d="M480 1440 H1220 V1660 H480Z" f="#6A5C70" w={9} /><Ng who="dau" x={760} y={1460} size={820} p="sit" e="sad" loc="brightness(.82)" /><Oi k={0.5} /></g>
); };

/** BẬC ĐỀN bà Mến đang sửa: đền trái, cây gạo phải có cành chìa ngang treo cái áo trắng, đống xi măng. ao = áo treo · tho = toán thợ · chieu */
const Bac: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has), gan = has("gan");
  return (
    <g><g transform={gan ? "translate(-620 -330) scale(1.5)" : undefined}><Troi g={g} y={800} mx={560} /><rect x={-140} y={760} width={W + 280} height={320} fill={g === "chieu" ? "#E8A878" : "#8EC4D4"} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${((i * 170 + f * 1.4) % 1300) - 120} ${830 + (i % 3) * 70} q40 -8 80 0`} stroke="#fff" strokeWidth={5} opacity={0.6} fill="none" />)}<PhiLao y={772} g={g} h={70} />
      <Gach y={1080} c="#BC7560" />
      {/* đền: tường vàng, cột đỏ, mái ngói cong như denMenSan */}
      <R x={-140} y={560} w={570} h={440} f="#D8C49A" k={9} /><P d="M-140 590 V400 H400 Q430 520 500 580 Q456 584 430 556 H-140Z" f="#7A3A2A" w={9} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-100 + i * 58} 410 V546`} stroke="#4A2018" strokeWidth={5} />)}{[60, 220, 400].map((x) => <R key={x} x={x - 18} y={590} w={36} h={410} f="#9A3A28" k={7} />)}<R x={96} y={690} w={92} h={310} f="#3A2414" k={7} /><R x={256} y={700} w={104} h={190} f="#5A3A22" k={6} /><path d="M282 700 v190 M308 700 v190 M334 700 v190" stroke="#2A1A10" strokeWidth={6} />{[140, 312].map((x) => <g key={x} transform={`translate(${x} ${620 + Math.sin(f / 22 + x) * 4})`}><ellipse cy={18} rx={24} ry={29} fill="#C83A2A" stroke={LN} strokeWidth={5} /></g>)}
      {/* bậc lên đền: ba bậc cũ, một bậc đang xây dở */}{[0, 1, 2].map((i) => <P key={i} d={`M-140 ${1000 + i * 66} H${440 + i * 50} V${1066 + i * 66} H-140Z`} f={["#C8C2B4", "#B8B2A4", "#A8A294"][i]} w={8} />)}{[0, 1, 2, 3].map((i) => <rect key={i} x={250 + i * 74} y={1138 + (i % 2) * 4} width={68} height={56} fill="#C8603E" stroke={LN} strokeWidth={6} />)}
      {/* cây gạo */}<path d="M860 2000 Q890 1500 880 1180 Q880 900 830 620 L960 590 Q1000 900 1010 1200 Q1020 1600 1090 2000Z" fill="#6A5240" stroke={LN} strokeWidth={9} />{[["M872 760 Q740 700 560 706", 34], ["M900 680 Q860 480 700 360", 34], ["M940 640 Q1040 500 1100 400", 32]].map(([d, w], i) => <g key={i} fill="none" strokeLinecap="round"><path d={d as string} stroke={LN} strokeWidth={(w as number) + 14} /><path d={d as string} stroke="#6A5240" strokeWidth={w as number} /></g>)}{[900, 1100, 1300, 1500].map((y) => <path key={y} d={`M${896 + (y - 900) * 0.02} ${y} l-18 -9 l18 -9 M960 ${y + 60} q24 14 38 0`} stroke={LN} strokeWidth={5} fill="#4A382A" />)}
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={620 + r01(i, 1) * 520} cy={300 + r01(i, 2) * 300} rx={62} ry={40} fill={["#5E9A4A", "#4E8A40", "#74B056"][i % 3]} stroke={LN} strokeWidth={5} />)}
      {has("ao") && <g><Quang x={620} y={860} r={250} k={0.5} c="#FFF4C8" /><AoTrang x={620} y={786} s={0.56} r={Math.sin(f / 24) * 3} moc /></g>}
      <DongXi x={690} y={1390} s={0.68} />
      {has("tho") && <g><Ng who="tho1" x={150} y={1420} size={520} e="determined" /><Ng who="tho2" x={330} y={1500} size={520} p="bow" /><g transform="translate(360 1470)"><P d="M-70 0 L-54 -40 H54 L70 0Z" f="#A8A294" w={6} /></g></g>}
      {has("xe") && <g><XeDap x={280} y={1470} s={0.62} /><P d="M196 1240 h70 v52 h-70Z" f="#33303C" w={6} /></g>}</g>
      {has("bui") && Array.from({ length: 26 }).map((_, i) => { const u = (r01(i, 2) + f / 160) % 1; return <circle key={i} cx={r01(i, 3) * W + u * 60} cy={1560 - u * 500} r={10 + u * 34} fill={BUI} opacity={0.22 * (1 - u)} />; })}
      <Oi k={0.22} /></g>
  );
};

/** GHẾ ĐÁ trước trụ sở huyện (không tên cơ quan). Việt ngồi ghế, vẽ sẵn, tờ giấy bên cạnh; trời ngả tối dần */
const Huyen: React.FC = () => { const f = useCurrentFrame(), t = len(f, 20, 150, 0, 1); return (
  <g><Troi g="chieu" y={900} mx={880} /><R x={140} y={420} w={800} h={620} f="#F0DCA8" k={10} /><P d="M100 420 H980 V360 H100Z" f="#C86A4A" w={9} />{[220, 400, 600, 780].map((x) => <g key={x}><R x={x} y={500} w={90} h={140} f="#5A8EA8" k={8} /><path d={`M${x + 45} 500 v140`} stroke={LN} strokeWidth={6} /></g>)}<R x={450} y={740} w={180} h={300} f="#6A4030" k={9} /><path d="M540 740 V1040" stroke={LN} strokeWidth={7} />{[250, 770].map((x) => <R key={x} x={x - 40} y={760} w={110} h={150} f="#5A8EA8" k={8} />)}
    <Gach y={1040} c="#C8A890" /><rect x={-140} y={-140} width={W + 280} height={H + 280} fill="#0E1640" opacity={0.18 + t * 0.46} />
    <g transform="translate(910 1300)"><path d="M0 0 V-560 Q0 -620 -70 -620" stroke={LN} strokeWidth={22} fill="none" /><P d="M-130 -630 H-60 L-44 -590 H-146Z" f="#3A4450" w={7} /><g opacity={t}><path d="M-146 -588 H-44 L190 60 H-420Z" fill="#FFE8A0" opacity={0.26} /><Quang x={-95} y={-580} r={260} k={1} c="#FFE090" /></g></g>
    <g transform="translate(480 1440)"><ellipse cy={150} rx={420} ry={34} fill="#000" opacity={0.3} /><P d="M-380 -300 H380 V-130 H-380Z" f="#B4B0A8" w={10} /></g><Ng who="viet" x={420} y={1500} size={860} p="sit" e="sad" loc={`brightness(${1 - t * 0.25})`} /><g transform="translate(480 1440)"><P d="M-400 -4 H400 V66 H-400Z" f="#C8C4BA" w={10} /><P d="M-330 66 H-220 V150 H-330Z M220 66 H330 V150 H220Z" f="#9A968E" w={9} /></g>
    <g transform="translate(720 1410) rotate(9)"><P d="M-80 -60 H80 V40 H-80Z" f="#FFFEF8" w={7} /><path d="M-56 -36 h110 M-56 -14 h110" stroke="#A8B0BA" strokeWidth={7} /><circle cx={34} cy={14} r={17} fill="none" stroke="#D8201A" strokeWidth={7} /></g><Oi k={0.45} /></g>
); };

/** CỔNG ĐIỆN thầy Chuyên. ngay: năm nhà theo ông Dậu tới · dem: hầu tạ, đèn vàng */
const DienCong: React.FC<{ variant?: string }> = ({ variant }) => { const has = useHas(variant), dem = has("dem"), f = useCurrentFrame(); return (
  <g><Troi g={dem ? "dem" : "ngay"} y={900} mx={170} /><PhiLao y={960} g={dem ? "dem" : "ngay"} h={120} /><rect x={-140} y={950} width={W + 280} height={220} fill={dem ? "#1A2A3A" : "#7DB85A"} /><Cau x={90} y={1130} h={640} toi={dem} />
    <P d="M200 520 L300 380 H900 L1000 520Z" f={dem ? "#7A4A2A" : "#D8902E"} w={10} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${316 + i * 47} 388 L${230 + i * 62} 514`} stroke="#8A5210" strokeWidth={6} />)}<R x={240} y={520} w={720} h={620} f={dem ? "#3E6A70" : "#5EA8A0"} k={10} />
    <R x={440} y={640} w={320} h={500} f={dem ? "#FFC84A" : "#6A2A1E"} k={12} />{dem && <g><path d="M440 640 Q500 860 452 1130 M760 640 Q700 860 748 1130" stroke="#F0A82A" strokeWidth={34} fill="none" /><Quang x={600} y={880} r={620} k={1.1} c="#FFC040" /></g>}{[290, 820].map((x) => <g key={x}><R x={x} y={700} w={94} h={170} f={dem ? "#FFD870" : "#CDEBEA"} k={8} /><path d={`M${x + 47} 700 v170 M${x} 784 h94`} stroke={LN} strokeWidth={6} /></g>)}
    <R x={360} y={550} w={480} h={76} f={DO_} k={8} r={6} /><Chu x={600} y={604} s={44} b={900} a="middle" c={KIM} w={420}>ĐIỆN QUAN ĐỆ TỨ</Chu>
    {[410, 790].map((x) => <g key={x} transform={`translate(${x} ${690 + Math.sin(f / 20 + x) * 5})`}>{dem && <Quang x={0} y={20} r={150} k={1} c="#FFB040" />}<path d="M0 -50 V-20" stroke={LN} strokeWidth={5} /><ellipse cy={18} rx={34} ry={42} fill="#F2B430" stroke={LN} strokeWidth={7} /><path d="M0 60 v34" stroke="#C8281E" strokeWidth={9} /></g>)}
    <Gach y={1130} c="#C8A088" toi={dem ? 0.45 : 0} />{dem && <path d="M440 1140 H760 L960 2000 H240Z" fill="#FFC850" opacity={0.25} />}
    {has("nam") && <g>{(["h1", "h2", "h3", "h4", "h5"] as const).map((w, i) => <Ng key={w} who={w} x={[170, 360, 545, 735, 925][i]} y={1500 + (i % 2) * 40} size={640} e={i % 2 ? "happy" : "neutral"} seed={i * 5} />)}</g>}
    <Oi k={dem ? 0.4 : 0.2} /></g>
); };

/** ĐƯỜNG LÀNG: hàng nước, ông Dậu dừng lại khoe; hai người nghe vẽ sẵn */
const Duong: React.FC = () => <g><Troi g="ngay" y={820} mx={800} /><Nui y={826} c="#A8CCD0" /><PhiLao y={832} g="ngay" h={90} /><rect x={-140} y={826} width={W + 280} height={360} fill="#8CC24E" /><path d="M-140 828 H1220" stroke={LN} strokeWidth={6} />{Array.from({ length: 50 }).map((_, i) => { const [x, y, s] = VI(i, 50, 850, 1160); return <Lua1 key={i} i={i} x={x} y={y} s={s * 0.6} c={["#4EA83E", "#6CC24A"][i % 2]} />; })}
  <rect x={-140} y={1160} width={W + 280} height={900} fill="#DCC094" /><path d="M-140 1160 H1220" stroke={LN} strokeWidth={8} />{Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${r01(i, 1) * W} ${1210 + r01(i, 2) * 640} q30 -12 66 0`} stroke="#B08E5E" strokeWidth={7} fill="none" />)}
  {/* quán nước lá cọ */}<path d="M600 1300 V640 M1060 1300 V640" stroke={LN} strokeWidth={34} /><path d="M600 1300 V640 M1060 1300 V640" stroke="#A8763E" strokeWidth={20} /><P d="M500 680 L620 500 H1220 V700Z" f="#C8A050" w={10} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${640 + i * 46} 506 L${520 + i * 56} 676`} stroke="#8A6A2A" strokeWidth={7} />)}<R x={650} y={760} w={330} h={84} f="#FFF6DC" k={7} /><Chu x={815} y={820} s={50} b={900} a="middle" c="#C8281E">NƯỚC CHÈ</Chu>
  <Ng who="x1" x={930} y={1420} size={660} p="sit" e="happy" flip /><Ng who="x2" x={730} y={1400} size={680} p="sit" e="surprised" flip seed={4} /><P d="M600 1400 H1220 V1446 H600Z" f="#B87A44" w={9} /><path d="M650 1446 V1600 M1050 1446 V1600" stroke={LN} strokeWidth={28} /><g transform="translate(860 1396)"><P d="M-60 0 Q-76 -80 0 -88 Q76 -80 60 0Z" f="#8E5A3A" w={8} /><path d="M58 -56 l40 -20 M-40 -84 Q0 -140 40 -84" stroke={LN} strokeWidth={10} fill="none" /></g>{[680, 750, 990].map((x) => <P key={x} d={`M${x - 24} 1356 H${x + 24} L${x + 18} 1398 H${x - 18}Z`} f="#E8F0E0" w={6} />)}<Oi k={0.2} /></g>;

export const NGOAI_BG: Record<string, BgTap> = {
  quanChamRuong: { label: "Ruộng lúa cạnh mương, Hậu Lộc: phi lao xa, bờ ruộng tiền cảnh (đứng, ngồi bờ y≈1660)", outdoor: true, variants: { gat: "lúa chín, đang gặt, có đụn lúa", ban: "biển BÁN RUỘNG bên trái", non: "ruộng nước lúa non", cay: "người khác đang cấy lúa", uoc: "bong bóng ước: con mặc áo trắng đi làm (phía trên phải)", chieu: "chiều" }, render: (v) => <Ruong variant={v} /> },
  quanChamCong: { label: "Cổng nhà ông Dậu: nhìn ra đường làng (đứng trong cổng y≈1740) hoặc vao = từ đường nhìn vào nhà", outdoor: true, variants: { chu: "dải tối phía trên cho chữ kết", som: "sáng sớm", sang: "vệt nắng qua cổng", di: "Việt đạp xe đi, nhìn lưng", bh: "(với di) mặc áo bảo hộ vá vai", xa: "(với di) đã đi xa", vao: "nhìn vào nhà ngói", dau: "(với vao) ông Dậu vẫy ở cổng", vietdi: "(với vao) Việt áo trắng dắt xe" }, render: (v) => <Cong variant={v} /> },
  quanChamGieng: { label: "Sân giếng chiều: ông Dậu ngồi giặt áo trắng (vẽ sẵn), chậu nước đục, áo phơi trên dây", outdoor: true, render: () => <Gieng /> },
  quanChamHien: { label: "Hiên nhà đêm: ông Dậu ngồi bậc hiên, Việt đứng trong cửa, ba áo trắng phơi (vẽ sẵn cả)", render: () => <Hien /> },
  quanChamBac: { label: "Bậc đền bà Mến đang sửa: đền trái, cây gạo phải, đống bao xi măng (đứng y≈1700; ngồi bậc y≈1640)", outdoor: true, variants: { ao: "áo sơ mi trắng treo trên cành", tho: "hai người thợ", xe: "xe đạp, cặp dựng góc", chieu: "chiều cam", gan: "khung gần cành cây treo áo", bui: "bụi xi măng bay" }, render: (v) => <Bac variant={v} /> },
  quanChamHuyen: { label: "Ghế đá trước trụ sở, chiều ngả tối: Việt áo trắng ngồi với tờ giấy (vẽ sẵn)", outdoor: true, render: () => <Huyen /> },
  quanChamDienCong: { label: "Cổng điện thầy Chuyên: tường xanh ngọc, biển ĐIỆN QUAN ĐỆ TỨ (đứng y≈1740)", outdoor: true, variants: { dem: "đêm hầu tạ, ánh vàng", nam: "năm nhà họ Đặng đứng hàng ngang" }, render: (v) => <DienCong variant={v} /> },
  quanChamDuong: { label: "Đường làng, quán nước chè bên phải có hai người nghe (người kể đứng x≈0.28 y≈1720)", outdoor: true, render: () => <Duong /> },
};
